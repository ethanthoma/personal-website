const TRANSFORMERS_CDN_URL =
    "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";
const SAM2_MODEL_ID = "onnx-community/sam2.1-hiera-tiny-ONNX";
const SLIMSAM_MODEL_ID = "Xenova/slimsam-77-uniform";
const MAX_CACHED_IMAGES_WEBGPU = 4;
const MAX_CACHED_IMAGES_WASM = 3;
const LOGIT_SCALE = 16;

let transformersLib = null;
let runtime = null;
let loadPromise = null;
let webgpuDisabled = false;
let latestPreviewRequestId = 0;
let activeInference = false;
const inferenceQueue = [];
let queuedPreviewMessage = null;

// Bounded LRU cache of encoded image embeddings keyed by imageKey.
const embeddingCache = new Map();

function disposeTensorMap(map) {
    if (!map || typeof map !== "object") return;
    for (const value of Object.values(map)) {
        if (value && typeof value.dispose === "function") {
            try {
                value.dispose();
            } catch {}
        }
    }
}

function disposeTensor(tensor) {
    if (tensor && typeof tensor.dispose === "function") {
        try {
            tensor.dispose();
        } catch {}
    }
}

function evictCachedImage(imageKey) {
    const entry = embeddingCache.get(imageKey);
    if (!entry) return;
    embeddingCache.delete(imageKey);
    disposeTensorMap(entry.embeddings);
}

function maxCachedImages() {
    return runtime?.device === "webgpu"
        ? MAX_CACHED_IMAGES_WEBGPU
        : MAX_CACHED_IMAGES_WASM;
}

function clearEmbeddingCache() {
    for (const key of Array.from(embeddingCache.keys())) {
        evictCachedImage(key);
    }
}

function putCachedImage(imageKey, entry) {
    if (embeddingCache.has(imageKey)) {
        evictCachedImage(imageKey);
    }
    const limit = maxCachedImages();
    while (embeddingCache.size >= limit) {
        const oldestKey = embeddingCache.keys().next().value;
        evictCachedImage(oldestKey);
    }
    embeddingCache.set(imageKey, entry);
}

function getCachedImage(imageKey) {
    const entry = embeddingCache.get(imageKey);
    if (!entry) return null;
    embeddingCache.delete(imageKey);
    embeddingCache.set(imageKey, entry);
    return entry;
}

async function probeWebGPU() {
    if (webgpuDisabled || !self.navigator?.gpu) {
        return { supported: false, hasF16: false };
    }
    try {
        const adapter = await self.navigator.gpu.requestAdapter();
        if (!adapter) return { supported: false, hasF16: false };
        const hasF16 = Boolean(adapter.features?.has("shader-f16"));
        // Verify device creation too: Firefox can expose an adapter on platforms where device init fails.
        const requiredFeatures = hasF16 ? ["shader-f16"] : [];
        let device = null;
        try {
            device = await adapter.requestDevice({ requiredFeatures });
        } catch {
            if (hasF16) {
                device = await adapter.requestDevice();
                device?.destroy?.();
                return { supported: Boolean(device), hasF16: false };
            }
            return { supported: false, hasF16: false };
        }
        device?.destroy?.();
        return { supported: Boolean(device), hasF16 };
    } catch {
        return { supported: false, hasF16: false };
    }
}

function createProgressReporter(label) {
    const fileTotals = new Map();
    let lastPercent = -1;

    return (event) => {
        if (!event || typeof event !== "object") return;
        const fileKey = event.file || event.name || "model";
        if (Number.isFinite(event.total) && event.total > 0) {
            fileTotals.set(fileKey, {
                loaded: Math.min(event.total, Math.max(0, event.loaded || 0)),
                total: event.total,
            });
        } else if (event.status === "done" && fileTotals.has(fileKey)) {
            const current = fileTotals.get(fileKey);
            fileTotals.set(fileKey, {
                loaded: current.total,
                total: current.total,
            });
        }

        let loadedBytes = 0;
        let totalBytes = 0;
        for (const item of fileTotals.values()) {
            loadedBytes += item.loaded;
            totalBytes += item.total;
        }
        if (totalBytes <= 0) return;

        const percent = Math.min(
            99,
            Math.max(0, Math.round((loadedBytes / totalBytes) * 100)),
        );
        if (percent === lastPercent) return;
        lastPercent = percent;
        self.postMessage({
            type: "progress",
            percent,
            loadedBytes,
            totalBytes,
            modelLabel: label,
        });
    };
}

async function loadCandidate(lib, candidate) {
    const onnxWasm = lib.env?.backends?.onnx?.wasm;
    if (onnxWasm && candidate.device === "wasm") {
        if (candidate.numThreads !== undefined) {
            onnxWasm.numThreads = candidate.numThreads;
        } else if (
            self.crossOriginIsolated &&
            typeof SharedArrayBuffer === "function"
        ) {
            const cores = self.navigator?.hardwareConcurrency || 4;
            onnxWasm.numThreads = Math.max(1, Math.min(4, cores));
        } else {
            onnxWasm.numThreads = 1;
        }
    }
    const ModelClass = candidate.kind === "sam2" ? lib.Sam2Model : lib.SamModel;
    const progress_callback = createProgressReporter(candidate.label);
    const [model, processor] = await Promise.all([
        ModelClass.from_pretrained(candidate.modelId, {
            device: candidate.device,
            dtype: candidate.dtype,
            progress_callback,
        }),
        lib.AutoProcessor.from_pretrained(candidate.modelId, {
            progress_callback,
        }),
    ]);
    return {
        kind: candidate.kind,
        modelId: candidate.modelId,
        device: candidate.device,
        label: candidate.label,
        supportsNativeBox: candidate.kind === "sam2",
        model,
        processor,
    };
}

async function resetToWasmFallback() {
    webgpuDisabled = true;
    clearEmbeddingCache();
    const oldModel = runtime?.model;
    runtime = null;
    loadPromise = null;
    if (oldModel && typeof oldModel.dispose === "function") {
        try {
            await oldModel.dispose();
        } catch {}
    }
    return ensureRuntime();
}

async function ensureRuntime() {
    if (runtime) return runtime;
    if (loadPromise) return loadPromise;

    loadPromise = (async () => {
        self.postMessage({
            type: "status",
            stage: "runtime",
            message: "Loading local cutout engine…",
        });

        if (!transformersLib) {
            transformersLib = await import(TRANSFORMERS_CDN_URL);
        }
        const gpu = await probeWebGPU();

        // Pick SAM 2.1 on f16-capable WebGPU for crispest high-res cutouts and native box prompts,
        // and fall back cleanly through multi-threaded and single-threaded SlimSAM WASM (Firefox/Safari safe).
        const candidates = [];
        if (gpu.supported && gpu.hasF16) {
            candidates.push({
                kind: "sam2",
                modelId: SAM2_MODEL_ID,
                device: "webgpu",
                dtype: {
                    vision_encoder: "q4f16",
                    prompt_encoder_mask_decoder: "fp16",
                },
                label: "SAM 2.1 · WebGPU",
            });
        } else if (gpu.supported) {
            candidates.push({
                kind: "sam",
                modelId: SLIMSAM_MODEL_ID,
                device: "webgpu",
                dtype: "fp32",
                label: "SlimSAM · WebGPU",
            });
        }
        if (
            self.crossOriginIsolated &&
            typeof SharedArrayBuffer === "function"
        ) {
            candidates.push({
                kind: "sam",
                modelId: SLIMSAM_MODEL_ID,
                device: "wasm",
                dtype: "q8",
                label: "SlimSAM · CPU",
            });
        }
        candidates.push({
            kind: "sam",
            modelId: SLIMSAM_MODEL_ID,
            device: "wasm",
            dtype: "q8",
            numThreads: 1,
            label: "SlimSAM · CPU",
        });

        let lastError = null;
        for (const candidate of candidates) {
            try {
                self.postMessage({
                    type: "status",
                    stage: "download",
                    modelLabel: candidate.label,
                    message: `Loading ${candidate.label} (cached locally)…`,
                });
                runtime = await loadCandidate(transformersLib, candidate);
                self.postMessage({
                    type: "ready",
                    modelLabel: runtime.label,
                    device: runtime.device,
                    supportsNativeBox: runtime.supportsNativeBox,
                });
                return runtime;
            } catch (error) {
                lastError = error;
            }
        }

        throw (
            lastError || new Error("Could not initialize local cutout model.")
        );
    })().catch((error) => {
        loadPromise = null;
        throw error;
    });

    return loadPromise;
}

async function encodeImage(imageKey, width, height, pixelBuffer) {
    let activeRuntime = await ensureRuntime();
    const cached = getCachedImage(imageKey);
    if (cached && cached.width === width && cached.height === height) {
        return { cached: true, runtime: activeRuntime, entry: cached };
    }

    const rgba = new Uint8ClampedArray(pixelBuffer);
    const runEncode = async (rt) => {
        const rawImage = new transformersLib.RawImage(
            rgba,
            width,
            height,
            4,
        ).rgb();
        const processed = await rt.processor(rawImage);
        let embeddings;
        try {
            embeddings = await rt.model.get_image_embeddings(processed);
        } finally {
            disposeTensor(processed.pixel_values);
        }
        return {
            width,
            height,
            embeddings,
            originalSizes: processed.original_sizes,
            reshapedSizes: processed.reshaped_input_sizes,
        };
    };

    let entry;
    try {
        entry = await runEncode(activeRuntime);
    } catch (error) {
        // Firefox/driver WebGPU shaders can fail lazily on first dispatch; recover on WASM automatically.
        if (activeRuntime.device !== "webgpu") throw error;
        activeRuntime = await resetToWasmFallback();
        entry = await runEncode(activeRuntime);
    }
    putCachedImage(imageKey, entry);
    return { cached: false, runtime: activeRuntime, entry };
}

function synthesizeBoxPoints(box, width, height) {
    const [x1, y1, x2, y2] = box;
    const minX = Math.max(0, Math.min(x1, x2));
    const maxX = Math.min(width - 1, Math.max(x1, x2));
    const minY = Math.max(0, Math.min(y1, y2));
    const maxY = Math.min(height - 1, Math.max(y1, y2));
    const boxWidth = Math.max(1, maxX - minX);
    const boxHeight = Math.max(1, maxY - minY);
    const marginX = Math.max(4, Math.min(24, boxWidth * 0.08));
    const marginY = Math.max(4, Math.min(24, boxHeight * 0.08));
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;

    const points = [{ x: centerX, y: centerY, label: 1 }];
    const outsideCorners = [
        [Math.max(0, minX - marginX), Math.max(0, minY - marginY)],
        [Math.min(width - 1, maxX + marginX), Math.max(0, minY - marginY)],
        [Math.max(0, minX - marginX), Math.min(height - 1, maxY + marginY)],
        [
            Math.min(width - 1, maxX + marginX),
            Math.min(height - 1, maxY + marginY),
        ],
    ];
    for (const [x, y] of outsideCorners) {
        points.push({ x, y, label: 0 });
    }
    return points;
}

function packSoftMasks(floatData, width, height, numMasks) {
    const planeSize = width * height;
    const packed = new Uint8Array(numMasks * planeSize);
    const areas = Array.from({ length: numMasks }, () => 0);

    for (let channel = 0; channel < numMasks; channel += 1) {
        const base = channel * planeSize;
        let area = 0;
        for (let index = 0; index < planeSize; index += 1) {
            const logit = floatData[base + index];
            if (logit > 0) area += 1;
            const scaled = Math.round(128 + logit * LOGIT_SCALE);
            packed[base + index] =
                scaled <= 0 ? 0 : scaled >= 255 ? 255 : scaled;
        }
        areas[channel] = area;
    }

    return { packed, areas };
}

async function decodePrompt(entry, points, box) {
    const activeRuntime = runtime;
    const promptInputs = {};
    const validPoints = Array.isArray(points) ? points : [];
    const hasBox = Array.isArray(box) && box.length === 4;

    if (activeRuntime.supportsNativeBox) {
        if (hasBox) {
            promptInputs.input_boxes =
                activeRuntime.processor.reshape_input_points(
                    [[box]],
                    entry.originalSizes,
                    entry.reshapedSizes,
                    true,
                );
        }
        if (validPoints.length > 0) {
            promptInputs.input_points =
                activeRuntime.processor.reshape_input_points(
                    [[validPoints.map((point) => [point.x, point.y])]],
                    entry.originalSizes,
                    entry.reshapedSizes,
                );
            promptInputs.input_labels = new transformersLib.Tensor(
                "int64",
                BigInt64Array.from(
                    validPoints.map((point) => BigInt(point.label ? 1 : 0)),
                ),
                [1, 1, validPoints.length],
            );
        }
    } else {
        const mergedPoints =
            hasBox && validPoints.length === 0
                ? synthesizeBoxPoints(box, entry.width, entry.height)
                : hasBox
                  ? [
                        ...synthesizeBoxPoints(
                            box,
                            entry.width,
                            entry.height,
                        ).filter((point) => point.label === 0),
                        ...validPoints,
                    ]
                  : validPoints;
        if (mergedPoints.length === 0) {
            throw new Error("At least one point or box is required.");
        }
        promptInputs.input_points =
            activeRuntime.processor.reshape_input_points(
                [[mergedPoints.map((point) => [point.x, point.y])]],
                entry.originalSizes,
                entry.reshapedSizes,
            );
        promptInputs.input_labels = new transformersLib.Tensor(
            "int64",
            BigInt64Array.from(
                mergedPoints.map((point) => BigInt(point.label ? 1 : 0)),
            ),
            [1, 1, mergedPoints.length],
        );
    }

    let outputs = null;
    let masks = null;
    try {
        outputs = await activeRuntime.model({
            ...entry.embeddings,
            ...promptInputs,
        });
        masks = await activeRuntime.processor.post_process_masks(
            outputs.pred_masks,
            entry.originalSizes,
            entry.reshapedSizes,
            { binarize: false },
        );

        const maskTensor = masks[0];
        const numMasks = maskTensor.dims[1];
        const scores = Array.from(outputs.iou_scores.data).slice(0, numMasks);
        const { packed, areas } = packSoftMasks(
            maskTensor.data,
            entry.width,
            entry.height,
            numMasks,
        );

        let bestIndex = 0;
        for (let index = 1; index < scores.length; index += 1) {
            if (scores[index] > scores[bestIndex]) bestIndex = index;
        }
        const scopeOrder = Array.from(
            { length: numMasks },
            (_, index) => index,
        ).sort((left, right) => areas[left] - areas[right]);

        return {
            packed,
            width: entry.width,
            height: entry.height,
            numMasks,
            scores,
            areas,
            scopeOrder,
            bestIndex,
        };
    } finally {
        disposeTensor(promptInputs.input_points);
        disposeTensor(promptInputs.input_labels);
        disposeTensor(promptInputs.input_boxes);
        if (outputs) {
            disposeTensor(outputs.pred_masks);
            disposeTensor(outputs.iou_scores);
            disposeTensor(outputs.object_score_logits);
        }
        if (Array.isArray(masks)) {
            for (const mask of masks) disposeTensor(mask);
        }
    }
}

async function decodeAutoSubject(entry) {
    const w = entry.width;
    const h = entry.height;
    const totalPixels = w * h;
    const cornerNegatives = [
        { x: Math.round(w * 0.04), y: Math.round(h * 0.04), label: 0 },
        { x: Math.round(w * 0.96), y: Math.round(h * 0.04), label: 0 },
        { x: Math.round(w * 0.04), y: Math.round(h * 0.96), label: 0 },
        { x: Math.round(w * 0.96), y: Math.round(h * 0.96), label: 0 },
    ];
    const centerPrompt = [
        { x: Math.round(w * 0.5), y: Math.round(h * 0.5), label: 1 },
        ...cornerNegatives,
    ];
    const portraitPrompt = [
        { x: Math.round(w * 0.5), y: Math.round(h * 0.38), label: 1 },
        ...cornerNegatives,
    ];

    const attempts = [
        { points: centerPrompt, box: null },
        { points: portraitPrompt, box: null },
    ];
    if (runtime?.supportsNativeBox) {
        attempts.unshift({
            points: [],
            box: [
                Math.round(w * 0.08),
                Math.round(h * 0.08),
                Math.round(w * 0.92),
                Math.round(h * 0.92),
            ],
        });
    }

    let bestResult = null;
    let bestPrompt = null;
    let bestRank = -Infinity;

    for (const attempt of attempts) {
        const result = await decodePrompt(entry, attempt.points, attempt.box);
        for (let index = 0; index < result.numMasks; index += 1) {
            const fraction = result.areas[index] / totalPixels;
            const plausible = fraction >= 0.03 && fraction <= 0.88;
            const score = result.scores[index] || 0;
            const rank = score + (plausible ? 0.5 : -0.5);
            if (rank > bestRank) {
                bestRank = rank;
                bestResult = { ...result, bestIndex: index };
                bestPrompt = attempt;
            }
        }
        // Fast path: if first attempt already yielded a strong plausible subject, stop early.
        const bestFraction =
            bestResult.areas[bestResult.bestIndex] / totalPixels;
        if (
            bestFraction >= 0.06 &&
            bestFraction <= 0.84 &&
            bestResult.scores[bestResult.bestIndex] >= 0.82
        ) {
            break;
        }
    }

    return { result: bestResult, prompt: bestPrompt };
}

async function processMessage(message) {
    const { type, requestId } = message;

    if (type === "init") {
        try {
            await ensureRuntime();
        } catch (error) {
            self.postMessage({
                type: "error",
                requestId,
                error:
                    error?.message ||
                    "Could not load the local smart cutout model.",
            });
        }
        return;
    }

    if (type === "encode") {
        try {
            const { imageKey, width, height, pixels } = message;
            if (!(pixels instanceof ArrayBuffer)) {
                throw new Error("Cutout encode request missing pixel buffer.");
            }
            const started = performance.now();
            const outcome = await encodeImage(imageKey, width, height, pixels);
            self.postMessage({
                type: "encoded",
                requestId,
                imageKey,
                cached: outcome.cached,
                elapsedMs: Math.round(performance.now() - started),
                modelLabel: outcome.runtime.label,
                device: outcome.runtime.device,
                supportsNativeBox: outcome.runtime.supportsNativeBox,
            });
        } catch (error) {
            self.postMessage({
                type: "error",
                requestId,
                error:
                    error?.message || "Could not analyze this image locally.",
            });
        }
        return;
    }

    if (type === "decode") {
        try {
            const entry = getCachedImage(message.imageKey);
            if (!entry) {
                throw new Error("Image embedding expired; re-encoding needed.");
            }
            if (message.preview && requestId !== latestPreviewRequestId) {
                return;
            }
            const started = performance.now();
            const result = await decodePrompt(
                entry,
                message.points,
                message.box,
            );
            if (message.preview && requestId !== latestPreviewRequestId) {
                return;
            }
            self.postMessage(
                {
                    type: "decoded",
                    requestId,
                    imageKey: message.imageKey,
                    preview: Boolean(message.preview),
                    elapsedMs: Math.round(performance.now() - started),
                    masks: result.packed.buffer,
                    width: result.width,
                    height: result.height,
                    numMasks: result.numMasks,
                    scores: result.scores,
                    areas: result.areas,
                    scopeOrder: result.scopeOrder,
                    bestIndex: result.bestIndex,
                },
                [result.packed.buffer],
            );
        } catch (error) {
            if (runtime?.device === "webgpu") {
                try {
                    await resetToWasmFallback();
                    self.postMessage({
                        type: "fallback-reencode",
                        imageKey: message.imageKey,
                    });
                    return;
                } catch {}
            }
            self.postMessage({
                type: "error",
                requestId,
                preview: Boolean(message.preview),
                error: error?.message || "Could not compute cutout mask.",
            });
        }
        return;
    }

    if (type === "auto-subject") {
        try {
            const entry = getCachedImage(message.imageKey);
            if (!entry) {
                throw new Error("Image embedding expired; re-encoding needed.");
            }
            const started = performance.now();
            const { result, prompt } = await decodeAutoSubject(entry);
            self.postMessage(
                {
                    type: "decoded",
                    requestId,
                    imageKey: message.imageKey,
                    preview: false,
                    autoSubject: true,
                    promptPoints: prompt?.points || [],
                    promptBox: prompt?.box || null,
                    elapsedMs: Math.round(performance.now() - started),
                    masks: result.packed.buffer,
                    width: result.width,
                    height: result.height,
                    numMasks: result.numMasks,
                    scores: result.scores,
                    areas: result.areas,
                    scopeOrder: result.scopeOrder,
                    bestIndex: result.bestIndex,
                },
                [result.packed.buffer],
            );
        } catch (error) {
            self.postMessage({
                type: "error",
                requestId,
                error:
                    error?.message ||
                    "Could not auto-detect a subject in this image.",
            });
        }
    }
}

async function drainInferenceQueue() {
    if (activeInference) return;
    activeInference = true;
    try {
        while (inferenceQueue.length > 0 || queuedPreviewMessage !== null) {
            // Committed user actions always preempt hover previews.
            const next =
                inferenceQueue.length > 0
                    ? inferenceQueue.shift()
                    : (() => {
                          const preview = queuedPreviewMessage;
                          queuedPreviewMessage = null;
                          return preview;
                      })();
            await processMessage(next);
        }
    } finally {
        activeInference = false;
    }
}

self.onmessage = (event) => {
    const message = event.data;
    if (!message || typeof message !== "object") return;

    if (message.type === "evict") {
        if (typeof message.imageKey === "string") {
            evictCachedImage(message.imageKey);
        }
        return;
    }

    // ONNX Runtime Web rejects concurrent session.run calls, so serialize all inference
    // and coalesce hover previews to latest-wins.
    if (message.type === "decode" && message.preview) {
        latestPreviewRequestId = message.requestId;
        queuedPreviewMessage = message;
    } else {
        if (message.type === "encode") {
            for (
                let index = inferenceQueue.length - 1;
                index >= 0;
                index -= 1
            ) {
                if (inferenceQueue[index].type === "encode") {
                    inferenceQueue.splice(index, 1);
                }
            }
        }
        if (message.type === "decode" || message.type === "auto-subject") {
            queuedPreviewMessage = null;
            latestPreviewRequestId += 1;
            for (
                let index = inferenceQueue.length - 1;
                index >= 0;
                index -= 1
            ) {
                if (
                    inferenceQueue[index].type === "decode" ||
                    inferenceQueue[index].type === "auto-subject"
                ) {
                    inferenceQueue.splice(index, 1);
                }
            }
        }
        inferenceQueue.push(message);
    }

    void drainInferenceQueue();
};
