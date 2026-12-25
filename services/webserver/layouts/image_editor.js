(() => {
    const root = document.getElementById("image-editor-root");
    if (!root) return;

    const canvas = document.getElementById("editor-canvas");
    const dropZone = document.getElementById("editor-drop-zone");
    const status = document.getElementById("editor-status");
    const pasteButton = document.getElementById("editor-paste");
    const fileInput = document.getElementById("editor-file");
    const undoButton = document.getElementById("editor-undo");
    const clearButton = document.getElementById("editor-clear");
    const copyButton = document.getElementById("editor-copy");
    const copyLabel = document.getElementById("editor-copy-label");
    const downloadButton = document.getElementById("editor-download");
    const backdropButton = document.getElementById("editor-backdrop");
    const layerList = document.getElementById("editor-layer-list");
    const layerCount = document.getElementById("editor-layer-count");
    const stickerList = document.getElementById("editor-sticker-list");
    const stickerCount = document.getElementById("editor-sticker-count");
    const dockLayersTab = document.getElementById("editor-tab-layers");
    const dockStickersTab = document.getElementById("editor-tab-stickers");
    const layersPane = document.getElementById("editor-layers-pane");
    const stickersPane = document.getElementById("editor-stickers-pane");
    const dockHintLayers = document.getElementById("editor-dock-hint-layers");
    const dockHintStickers = document.getElementById(
        "editor-dock-hint-stickers",
    );
    const layerActionsGroup = document.getElementById("editor-layer-actions");
    const layerPanel = document.getElementById("editor-layers");
    const layerBackdrop = document.getElementById("editor-layer-backdrop");
    const layerCloseButton = document.getElementById("editor-layer-close");
    const layerRowTemplate = document.getElementById(
        "editor-layer-row-template",
    );
    const layerEmptyTemplate = document.getElementById(
        "editor-layer-empty-template",
    );
    const stickerCardTemplate = document.getElementById(
        "editor-sticker-card-template",
    );
    const stickerEmptyTemplate = document.getElementById(
        "editor-sticker-empty-template",
    );
    const layerBackwardButton = document.getElementById(
        "editor-layer-backward",
    );
    const layerForwardButton = document.getElementById("editor-layer-forward");
    const layerNewButton = document.getElementById("editor-layer-new");
    const layerDuplicateButton = document.getElementById(
        "editor-layer-duplicate",
    );
    const layerDeleteButton = document.getElementById("editor-layer-delete");
    const fillButton = document.getElementById("editor-fill");
    const clearSelectionButton = document.getElementById(
        "editor-clear-selection",
    );
    const colorInput = document.getElementById("editor-color");
    const colorControl = document.getElementById("editor-color-control");
    const colorToggle = document.getElementById("editor-color-toggle");
    const colorPopover = document.getElementById("editor-color-popover");
    const colorDone = document.getElementById("editor-color-done");
    const colorSwatch = document.getElementById("editor-color-swatch");
    const colorSwatchContext = colorSwatch.getContext("2d");
    const colorPlane = document.getElementById("editor-color-plane");
    const colorPlaneContext = colorPlane.getContext("2d");
    const colorHue = document.getElementById("editor-color-hue");
    const colorHueContext = colorHue.getContext("2d");
    const colorHex = document.getElementById("editor-color-hex");
    const colorPresets = Array.from(
        root.querySelectorAll("[data-editor-color]"),
    );
    const widthInput = document.getElementById("editor-width");
    const widthValue = document.getElementById("editor-width-value");
    const toleranceInput = document.getElementById("editor-tolerance");
    const toleranceValue = document.getElementById("editor-tolerance-value");
    const contiguousInput = document.getElementById("editor-contiguous");
    const modeReadout = document.getElementById("editor-mode-readout");
    const frameReadout = document.getElementById("editor-frame-readout");
    const layerReadout = document.getElementById("editor-layer-readout");
    const cursorReadout = document.getElementById("editor-cursor-readout");
    const historyReadout = document.getElementById("editor-history-readout");
    const zoomOutButton = document.getElementById("editor-zoom-out");
    const zoomResetButton = document.getElementById("editor-zoom-reset");
    const zoomInButton = document.getElementById("editor-zoom-in");
    const engineReadout = document.getElementById("editor-engine-readout");
    const statusDot = document.getElementById("editor-status-dot");
    const cutoutProgress = document.getElementById("editor-cutout-progress");
    const cutoutProgressFill = document.getElementById(
        "editor-cutout-progress-fill",
    );
    const mobileAddButton = document.getElementById("editor-mobile-add");
    const emptyState = document.getElementById("editor-empty-state");
    const emptyAddButton = document.getElementById("editor-empty-add");
    const mobileLayersButton = document.getElementById("editor-mobile-layers");
    const mobileCopyButton = document.getElementById("editor-mobile-copy");
    const mobileLayerCount = document.getElementById(
        "editor-mobile-layer-count",
    );
    const mobileMode = document.getElementById("editor-mobile-mode");
    const mobileLayer = document.getElementById("editor-mobile-layer");
    const mobileSaveState = document.getElementById("editor-mobile-save-state");
    const saveDot = document.getElementById("editor-save-dot");
    const saveStateReadout = document.getElementById("editor-save-state");
    const selectGroup = document.getElementById("editor-select-group");
    const selectSummary = document.getElementById("editor-select-summary");
    const selectCutoutButton = document.getElementById("editor-select-cutout");
    const selectStyleButton = document.getElementById("editor-select-style");
    const selectSaveStickerButton = document.getElementById(
        "editor-select-save-sticker",
    );
    const selectXInput = document.getElementById("editor-select-x");
    const selectYInput = document.getElementById("editor-select-y");
    const selectWidthInput = document.getElementById("editor-select-width");
    const selectHeightInput = document.getElementById("editor-select-height");
    const selectRotationInput = document.getElementById(
        "editor-select-rotation",
    );
    const selectOpacityInput = document.getElementById("editor-select-opacity");
    const selectOpacityValue = document.getElementById(
        "editor-select-opacity-value",
    );
    const selectAspectButton = document.getElementById("editor-select-aspect");
    const selectCenterButton = document.getElementById("editor-select-center");
    const selectFitButton = document.getElementById("editor-select-fit");
    const selectFlipHorizontalButton = document.getElementById(
        "editor-select-flip-horizontal",
    );
    const selectFlipVerticalButton = document.getElementById(
        "editor-select-flip-vertical",
    );
    const selectResetAspectButton = document.getElementById(
        "editor-select-reset-aspect",
    );
    const cutoutGroup = document.getElementById("editor-cutout-group");
    const cutoutModeButtons = Array.from(
        root.querySelectorAll("[data-cutout-mode]"),
    );
    const cutoutPolarityButtons = Array.from(
        root.querySelectorAll("[data-cutout-polarity]"),
    );
    const cutoutScopeButtons = Array.from(
        root.querySelectorAll("[data-cutout-scope]"),
    );
    const cutoutAutoButton = document.getElementById("editor-cutout-auto");
    const cutoutRefineToggle = document.getElementById(
        "editor-cutout-refine-toggle",
    );
    const cutoutRefinePopover = document.getElementById(
        "editor-cutout-refine-popover",
    );
    const cutoutRefineDone = document.getElementById(
        "editor-cutout-refine-done",
    );
    const cutoutFeatherInput = document.getElementById("editor-cutout-feather");
    const cutoutFeatherValue = document.getElementById(
        "editor-cutout-feather-value",
    );
    const cutoutShiftInput = document.getElementById("editor-cutout-shift");
    const cutoutShiftValue = document.getElementById(
        "editor-cutout-shift-value",
    );
    const cutoutBrushSizeInput = document.getElementById(
        "editor-cutout-brush-size",
    );
    const cutoutBrushSizeValue = document.getElementById(
        "editor-cutout-brush-size-value",
    );
    const cutoutHoverInput = document.getElementById("editor-cutout-hover");
    const cutoutInvertButton = document.getElementById("editor-cutout-invert");
    const cutoutUndoPointButton = document.getElementById(
        "editor-cutout-undo-point",
    );
    const cutoutClearMaskButton = document.getElementById(
        "editor-cutout-clear-mask",
    );
    const cutoutStyleToggle = document.getElementById(
        "editor-cutout-style-toggle",
    );
    const cutoutFocusButton = document.getElementById("editor-cutout-focus");
    const cutoutResetButton = document.getElementById("editor-cutout-reset");
    const cutoutLiftButton = document.getElementById("editor-cutout-lift");
    const cutoutKeepButton = document.getElementById("editor-cutout-keep");
    const cutoutEraseButton = document.getElementById("editor-cutout-erase");
    const cutoutCopyButton = document.getElementById("editor-cutout-copy");
    const cutoutSaveButton = document.getElementById("editor-cutout-save");
    const stylePopover = document.getElementById("editor-style-popover");
    const styleDoneButton = document.getElementById("editor-style-done");
    const styleOutlineWidthInput = document.getElementById(
        "editor-style-outline-width",
    );
    const styleOutlineWidthValue = document.getElementById(
        "editor-style-outline-width-value",
    );
    const styleOutlinePresets = Array.from(
        root.querySelectorAll("[data-style-outline-preset]"),
    );
    const styleOutlineColors = Array.from(
        root.querySelectorAll("[data-style-outline-color]"),
    );
    const styleShadowInput = document.getElementById("editor-style-shadow");
    const inkGroup = document.getElementById("editor-ink-group");
    const scanGroup = document.getElementById("editor-scan-group");
    const toolButtons = Array.from(root.querySelectorAll("[data-editor-tool]"));

    const state = {
        board: null,
        draftStroke: null,
        imageInteraction: null,
        panInteraction: null,
        spacePressed: false,
        view: { scale: 1, offsetX: 0, offsetY: 0 },
        loadId: 0,
        pastePoint: null,
        selectionRequestId: 0,
        selectionWorker: null,
        cutoutWorker: null,
        cutoutRequestId: 0,
        cutoutEngineLabel: "",
        cutoutDevice: "",
        cutoutBusy: false,
        cutout: null,
        cutoutPrefs: {
            mode: "sniper",
            polarity: "add",
            scope: "auto",
            feather: 1,
            edgeShift: 0,
            brushSize: 18,
            liveHover: true,
            outlineWidth: 0,
            outlineColor: "#ffffff",
            shadow: false,
        },
        dockTab: "layers",
        stickers: [],
        selectAspectLocked: true,
        opacityEditBefore: null,
        persistenceReady: false,
        saveQueue: Promise.resolve(),
        saveState: "unsaved",
        saveTimer: null,
        tool: "select",
        ready: false,
    };

    const DEFAULT_CANVAS_WIDTH = 1280;
    const DEFAULT_CANVAS_HEIGHT = 720;
    const PORTRAIT_CANVAS_HEIGHT = 1440;
    const PORTRAIT_ASPECT_MIN = 0.62;
    const PORTRAIT_ASPECT_MAX = 0.9;
    const PASTE_OFFSET_PIXELS = 16;
    const TILE_SIZE = 256;
    const HISTORY_BYTES_MAX = 64 * 1024 * 1024;
    const HISTORY_ENTRY_MAX = 256;
    const PENCIL_POINTS_MAX = 8192;
    const IMAGE_MIN_SIZE = 24;
    const IMAGE_MIN_VISIBLE = 24;
    const IMAGE_HANDLE_SIZE_CSS = 10;
    const IMAGE_HANDLE_HIT_CSS = 20;
    const ROTATE_HANDLE_OFFSET_CSS = 26;
    const VIEW_SCALE_MIN = 0.5;
    const VIEW_SCALE_MAX = 4;
    const ALPHA_PROBE_MAX_EDGE = 256;
    const CUTOUT_UNDO_MAX = 24;
    const HOVER_DECODE_INTERVAL_MS = 90;
    const STICKERS_MAX = 64;
    const SESSION_DATABASE_NAME = "ethanthoma-image-editor";
    const SESSION_DATABASE_VERSION = 2;
    const SESSION_KEY = "active-board";
    const SESSION_STORE = "sessions";
    const STICKER_STORE = "stickers";
    const SESSION_VERSION = 1;
    const SAVE_DEBOUNCE_MS = 700;
    const BACKDROP_ORDER = ["white", "transparent", "dark"];
    const VALID_TOOLS = ["select", "cutout", "pencil", "line", "wand"];
    const IMAGE_HANDLE_CURSORS = {
        nw: "nwse-resize",
        n: "ns-resize",
        ne: "nesw-resize",
        e: "ew-resize",
        se: "nwse-resize",
        s: "ns-resize",
        sw: "nesw-resize",
        w: "ew-resize",
    };
    let initialization = null;
    let pickerHsv = null;
    let colorPlanePointerId = null;
    let colorHuePointerId = null;
    let sessionDatabasePromise = null;
    const bitmapBlobCache = new WeakMap();

    function capturePointer(element, pointerId) {
        try {
            element.setPointerCapture(pointerId);
        } catch {}
    }

    function setStatus(message) {
        status.textContent = message;
    }

    function setLayerSheetOpen(open) {
        layerPanel.dataset.sheetOpen = String(open);
        layerBackdrop.hidden = !open;
        mobileLayersButton.setAttribute("aria-expanded", String(open));
        if (open) setColorPickerOpen(false);
    }

    function toolLabel(tool) {
        if (tool === "wand") return "Magic wand";
        if (tool === "cutout") return "Cutout";
        return tool.charAt(0).toUpperCase() + tool.slice(1);
    }

    function setCutoutProgress(percent) {
        if (percent === null || percent === undefined) {
            cutoutProgress.hidden = true;
            cutoutProgressFill.style.width = "0%";
            return;
        }
        cutoutProgress.hidden = false;
        cutoutProgressFill.style.width = `${Math.max(2, Math.min(100, percent))}%`;
    }

    function setBusyIndicator(busy) {
        state.cutoutBusy = Boolean(busy);
        statusDot.dataset.state = busy
            ? "busy"
            : state.cutoutEngineLabel
              ? "ready"
              : "";
    }

    function setDockTab(tab) {
        const nextTab = tab === "stickers" ? "stickers" : "layers";
        state.dockTab = nextTab;
        layerPanel.dataset.dockTab = nextTab;
        const showingLayers = nextTab === "layers";
        dockLayersTab.setAttribute("aria-selected", String(showingLayers));
        dockStickersTab.setAttribute("aria-selected", String(!showingLayers));
        layersPane.hidden = !showingLayers;
        stickersPane.hidden = showingLayers;
        dockHintLayers.hidden = !showingLayers;
        dockHintStickers.hidden = showingLayers;
        layerActionsGroup.hidden = !showingLayers;
    }

    function closeAllPopovers(except = null) {
        if (except !== "color") setColorPickerOpen(false);
        if (except !== "refine") setRefinePopoverOpen(false);
        if (except !== "style") setStylePopoverOpen(false);
    }

    function setRefinePopoverOpen(open) {
        if (open) {
            closeAllPopovers("refine");
            setLayerSheetOpen(false);
        }
        cutoutRefinePopover.hidden = !open;
        cutoutRefineToggle.setAttribute("aria-expanded", String(open));
    }

    function setStylePopoverOpen(open) {
        if (open) {
            closeAllPopovers("style");
            setLayerSheetOpen(false);
            syncStylePopoverInputs();
        }
        stylePopover.hidden = !open;
        selectStyleButton.setAttribute("aria-expanded", String(open));
        cutoutStyleToggle.setAttribute("aria-expanded", String(open));
    }

    function activeBoard() {
        return state.board;
    }

    function layerById(board, layerId) {
        if (!board || layerId === null) return null;
        return board.layers.find((layer) => layer.id === layerId) || null;
    }

    function activeLayer() {
        const board = activeBoard();
        if (!board) return null;
        return layerById(board, board.activeLayerId);
    }

    function targetImage() {
        const layer = activeLayer();
        return layer?.kind === "image" ? layer : null;
    }

    function createCanvas(width, height) {
        if (typeof OffscreenCanvas === "function")
            return new OffscreenCanvas(width, height);

        const surface = document.createElement("canvas");
        surface.width = width;
        surface.height = height;
        return surface;
    }

    function createRaster(width, height, fillWhite) {
        assertRasterSize(width, height);
        const surface = createCanvas(width, height);
        const context = surface.getContext("2d", { willReadFrequently: true });
        if (!context) throw new Error("2D canvas unavailable");

        if (fillWhite) {
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, width, height);
        }
        return { surface, context };
    }

    function assertRasterSize(width, height) {
        if (!Number.isInteger(width))
            throw new Error("Raster width must be an integer");
        if (!Number.isInteger(height))
            throw new Error("Raster height must be an integer");
        if (width <= 0) throw new Error("Raster width must be positive");
        if (height <= 0) throw new Error("Raster height must be positive");
    }

    function createBoard(width, height) {
        const background = createRaster(width, height, true);
        return {
            width,
            height,
            backdrop: "white",
            background: background.surface,
            backgroundContext: background.context,
            layers: [],
            selection: null,
            activeLayerId: null,
            history: [],
            historyBytes: 0,
            nextLayerId: 1,
            nextImageNumber: 1,
            nextStickerNumber: 1,
            nextInkNumber: 1,
        };
    }

    function createInkSurface(width, height) {
        return createRaster(width, height, false);
    }

    function createImageLayer(board, bitmap, placement, options = {}) {
        const ink = createInkSurface(bitmap.width, bitmap.height);
        const isSticker = Boolean(options.isSticker);
        const name =
            options.name ||
            (isSticker
                ? `Sticker ${board.nextStickerNumber++}`
                : `Image ${board.nextImageNumber++}`);
        return {
            id: board.nextLayerId++,
            kind: "image",
            name,
            isSticker,
            bitmap,
            bitmapVersion: 1,
            x: placement.x,
            y: placement.y,
            width: placement.width,
            height: placement.height,
            rotation: Number.isFinite(options.rotation) ? options.rotation : 0,
            opacity: Number.isFinite(options.opacity)
                ? clampUnit(options.opacity)
                : 1,
            flipX: Boolean(options.flipX),
            flipY: Boolean(options.flipY),
            outlineWidth: Number.isFinite(options.outlineWidth)
                ? Math.max(0, Math.min(24, Math.round(options.outlineWidth)))
                : 0,
            outlineColor: normalizeHex(options.outlineColor || "") || "#ffffff",
            shadow: Boolean(options.shadow),
            styledCache: null,
            alphaProbe: null,
            contentWidth: bitmap.width,
            contentHeight: bitmap.height,
            ink: ink.surface,
            inkContext: ink.context,
            inkOps: 0,
            visible: true,
        };
    }

    function createInkLayer(board) {
        const ink = createInkSurface(board.width, board.height);
        return {
            id: board.nextLayerId++,
            kind: "ink",
            name: `Ink ${board.nextInkNumber++}`,
            isSticker: false,
            bitmap: null,
            bitmapVersion: 0,
            x: 0,
            y: 0,
            width: board.width,
            height: board.height,
            rotation: 0,
            opacity: 1,
            flipX: false,
            flipY: false,
            outlineWidth: 0,
            outlineColor: "#ffffff",
            shadow: false,
            styledCache: null,
            alphaProbe: null,
            contentWidth: board.width,
            contentHeight: board.height,
            ink: ink.surface,
            inkContext: ink.context,
            inkOps: 0,
            visible: true,
        };
    }

    function invalidateLayerCaches(layer) {
        if (!layer) return;
        layer.styledCache = null;
        layer.alphaProbe = null;
        bitmapBlobCache.delete(layer);
    }

    function layerImageKey(layer) {
        return `${layer.id}:${layer.bitmapVersion}`;
    }

    function blankBoard() {
        const dimensions = initialBoardDimensions();
        return createBoard(dimensions.width, dimensions.height);
    }

    function initialBoardDimensions() {
        const clientAspect = window.innerWidth / window.innerHeight;
        if (clientAspect >= 1) {
            return {
                width: DEFAULT_CANVAS_WIDTH,
                height: DEFAULT_CANVAS_HEIGHT,
            };
        }

        const aspect = Math.min(
            PORTRAIT_ASPECT_MAX,
            Math.max(PORTRAIT_ASPECT_MIN, clientAspect),
        );
        return {
            width: Math.round((PORTRAIT_CANVAS_HEIGHT * aspect) / 2) * 2,
            height: PORTRAIT_CANVAS_HEIGHT,
        };
    }

    function setSaveState(nextState) {
        state.saveState = nextState;
        const desktopText = {
            saved: "Saved locally",
            saving: "Saving locally…",
            unavailable: "Local save unavailable",
            unsaved: "Not saved",
        }[nextState];
        const mobileText = {
            saved: "Saved",
            saving: "Saving",
            unavailable: "No save",
            unsaved: "Unsaved",
        }[nextState];
        saveStateReadout.textContent = desktopText;
        mobileSaveState.textContent = mobileText;
        saveDot.dataset.state = nextState;
    }

    function sessionDatabase() {
        if (!("indexedDB" in window)) {
            return Promise.reject(new Error("IndexedDB unavailable"));
        }
        if (sessionDatabasePromise) return sessionDatabasePromise;

        sessionDatabasePromise = new Promise((resolve, reject) => {
            const request = indexedDB.open(
                SESSION_DATABASE_NAME,
                SESSION_DATABASE_VERSION,
            );
            request.onupgradeneeded = () => {
                const database = request.result;
                if (!database.objectStoreNames.contains(SESSION_STORE)) {
                    database.createObjectStore(SESSION_STORE);
                }
                if (!database.objectStoreNames.contains(STICKER_STORE)) {
                    database.createObjectStore(STICKER_STORE, {
                        keyPath: "id",
                    });
                }
            };
            request.onsuccess = () => {
                const database = request.result;
                database.onversionchange = () => database.close();
                resolve(database);
            };
            request.onerror = () => {
                sessionDatabasePromise = null;
                reject(
                    request.error ??
                        new Error("Could not open the local session database"),
                );
            };
        });
        return sessionDatabasePromise;
    }

    async function sessionStore(mode, action) {
        const database = await sessionDatabase();
        return new Promise((resolve, reject) => {
            const transaction = database.transaction(SESSION_STORE, mode);
            const request = action(transaction.objectStore(SESSION_STORE));
            transaction.oncomplete = () => resolve(request?.result);
            transaction.onerror = () =>
                reject(
                    transaction.error ??
                        new Error("Could not access the local session"),
                );
            transaction.onabort = () =>
                reject(
                    transaction.error ??
                        new Error("Local session access was aborted"),
                );
        });
    }

    function readSavedSession() {
        return sessionStore("readonly", (store) => store.get(SESSION_KEY));
    }

    function writeSavedSession(snapshot) {
        return sessionStore("readwrite", (store) =>
            store.put(snapshot, SESSION_KEY),
        );
    }

    function deleteSavedSession() {
        return sessionStore("readwrite", (store) => store.delete(SESSION_KEY));
    }

    async function stickerStore(mode, action) {
        const database = await sessionDatabase();
        return new Promise((resolve, reject) => {
            const transaction = database.transaction(STICKER_STORE, mode);
            const request = action(transaction.objectStore(STICKER_STORE));
            transaction.oncomplete = () => resolve(request?.result);
            transaction.onerror = () =>
                reject(
                    transaction.error ??
                        new Error("Could not access the local sticker tray"),
                );
            transaction.onabort = () =>
                reject(
                    transaction.error ??
                        new Error("Local sticker tray access was aborted"),
                );
        });
    }

    function readAllStickers() {
        return stickerStore("readonly", (store) => store.getAll());
    }

    function writeStickerRecord(record) {
        return stickerStore("readwrite", (store) => store.put(record));
    }

    function deleteStickerRecord(id) {
        return stickerStore("readwrite", (store) => store.delete(id));
    }

    function surfaceBlob(surface) {
        if (typeof surface.convertToBlob === "function") {
            return surface.convertToBlob({ type: "image/png" });
        }
        return new Promise((resolve, reject) => {
            surface.toBlob((blob) => {
                if (blob) resolve(blob);
                else reject(new Error("PNG encoding failed"));
            }, "image/png");
        });
    }

    function layerBitmapBlob(layer) {
        if (!layer.bitmap) return Promise.resolve(null);
        if (bitmapBlobCache.has(layer)) return bitmapBlobCache.get(layer);

        const surface = createCanvas(layer.bitmap.width, layer.bitmap.height);
        const context = surface.getContext("2d");
        if (!context) throw new Error("2D canvas unavailable");
        context.drawImage(layer.bitmap, 0, 0);
        const blob = surfaceBlob(surface).catch((error) => {
            bitmapBlobCache.delete(layer);
            throw error;
        });
        bitmapBlobCache.set(layer, blob);
        return blob;
    }

    async function serializeLayer(layer) {
        return {
            id: layer.id,
            kind: layer.kind,
            name: layer.name,
            isSticker: Boolean(layer.isSticker),
            bitmap: await layerBitmapBlob(layer),
            x: layer.x,
            y: layer.y,
            width: layer.width,
            height: layer.height,
            rotation: layer.rotation || 0,
            opacity: layer.opacity ?? 1,
            flipX: layer.flipX,
            flipY: layer.flipY,
            outlineWidth: layer.outlineWidth || 0,
            outlineColor: layer.outlineColor || "#ffffff",
            shadow: Boolean(layer.shadow),
            contentWidth: layer.contentWidth,
            contentHeight: layer.contentHeight,
            ink: await surfaceBlob(layer.ink),
            inkOps: layer.inkOps,
            visible: layer.visible,
        };
    }

    async function serializeBoard(board) {
        const layers = [];
        for (const layer of board.layers) {
            layers.push(await serializeLayer(layer));
        }
        return {
            version: SESSION_VERSION,
            savedAt: Date.now(),
            width: board.width,
            height: board.height,
            backdrop: board.backdrop || "white",
            layers,
            activeLayerId: board.activeLayerId,
            tool: state.tool === "cutout" ? "select" : state.tool,
            selectAspectLocked: state.selectAspectLocked,
            nextLayerId: board.nextLayerId,
            nextImageNumber: board.nextImageNumber,
            nextStickerNumber: board.nextStickerNumber,
            nextInkNumber: board.nextInkNumber,
            settings: {
                inkColor: colorInput.value,
                width: Number(widthInput.value),
                tolerance: Number(toleranceInput.value),
                contiguous: contiguousInput.checked,
            },
        };
    }

    async function restoreSavedLayer(board, stored) {
        if (!stored || typeof stored !== "object") return null;
        if (stored.kind !== "image" && stored.kind !== "ink") return null;

        const contentWidth = Number.isInteger(stored.contentWidth)
            ? stored.contentWidth
            : board.width;
        const contentHeight = Number.isInteger(stored.contentHeight)
            ? stored.contentHeight
            : board.height;
        assertRasterSize(contentWidth, contentHeight);

        let bitmap = null;
        if (stored.kind === "image") {
            if (!(stored.bitmap instanceof Blob)) return null;
            bitmap = await createImageBitmap(stored.bitmap);
        }

        const ink = createInkSurface(contentWidth, contentHeight);
        if (stored.ink instanceof Blob) {
            const inkBitmap = await createImageBitmap(stored.ink);
            try {
                ink.context.drawImage(inkBitmap, 0, 0);
            } finally {
                inkBitmap.close();
            }
        }

        const id =
            Number.isInteger(stored.id) && stored.id > 0
                ? stored.id
                : board.nextLayerId++;
        board.nextLayerId = Math.max(board.nextLayerId, id + 1);
        const name =
            typeof stored.name === "string" && stored.name.trim().length > 0
                ? stored.name
                : `${stored.kind === "image" ? "Image" : "Ink"} ${id}`;
        return {
            id,
            kind: stored.kind,
            name,
            isSticker: Boolean(stored.isSticker),
            bitmap,
            bitmapVersion: 1,
            x: Number.isFinite(stored.x) ? stored.x : 0,
            y: Number.isFinite(stored.y) ? stored.y : 0,
            width: Number.isFinite(stored.width) ? stored.width : contentWidth,
            height: Number.isFinite(stored.height)
                ? stored.height
                : contentHeight,
            rotation: Number.isFinite(stored.rotation)
                ? normalizeRotation(stored.rotation)
                : 0,
            opacity: Number.isFinite(stored.opacity)
                ? clampUnit(stored.opacity)
                : 1,
            flipX: Boolean(stored.flipX),
            flipY: Boolean(stored.flipY),
            outlineWidth: Number.isFinite(stored.outlineWidth)
                ? Math.max(0, Math.min(24, Math.round(stored.outlineWidth)))
                : 0,
            outlineColor: normalizeHex(stored.outlineColor || "") || "#ffffff",
            shadow: Boolean(stored.shadow),
            styledCache: null,
            alphaProbe: null,
            contentWidth,
            contentHeight,
            ink: ink.surface,
            inkContext: ink.context,
            inkOps: Number.isInteger(stored.inkOps) ? stored.inkOps : 0,
            visible: stored.visible !== false,
        };
    }

    function applySavedSettings(settings) {
        if (!settings || typeof settings !== "object") return;
        if (Number.isFinite(settings.width)) {
            widthInput.value = String(
                Math.min(24, Math.max(1, Math.round(settings.width))),
            );
            updateWidthLabel();
        }
        if (Number.isFinite(settings.tolerance)) {
            toleranceInput.value = String(
                Math.min(100, Math.max(0, Math.round(settings.tolerance))),
            );
            updateToleranceLabel();
        }
        if (typeof settings.contiguous === "boolean") {
            contiguousInput.checked = settings.contiguous;
        }
        if (typeof settings.inkColor === "string") {
            setInkColor(settings.inkColor);
        }
    }

    async function restoreSavedSession() {
        const snapshot = await readSavedSession();
        if (!snapshot) return null;
        if (snapshot.version !== SESSION_VERSION) {
            await deleteSavedSession();
            return null;
        }

        const width = Number(snapshot.width);
        const height = Number(snapshot.height);
        assertRasterSize(width, height);
        const board = createBoard(width, height);
        const storedLayers = Array.isArray(snapshot.layers)
            ? snapshot.layers
            : [];
        for (const stored of storedLayers) {
            try {
                const layer = await restoreSavedLayer(board, stored);
                if (layer) board.layers.push(layer);
            } catch {}
        }
        if (board.layers.length === 0) {
            await deleteSavedSession();
            return null;
        }

        board.backdrop = BACKDROP_ORDER.includes(snapshot.backdrop)
            ? snapshot.backdrop
            : "white";
        board.activeLayerId =
            Number.isInteger(snapshot.activeLayerId) &&
            board.layers.some((layer) => layer.id === snapshot.activeLayerId)
                ? snapshot.activeLayerId
                : null;
        board.nextLayerId = Math.max(
            board.nextLayerId,
            Number.isInteger(snapshot.nextLayerId) ? snapshot.nextLayerId : 1,
        );
        board.nextImageNumber = Math.max(
            1,
            Number.isInteger(snapshot.nextImageNumber)
                ? snapshot.nextImageNumber
                : 1,
        );
        board.nextStickerNumber = Math.max(
            1,
            Number.isInteger(snapshot.nextStickerNumber)
                ? snapshot.nextStickerNumber
                : 1,
        );
        board.nextInkNumber = Math.max(
            1,
            Number.isInteger(snapshot.nextInkNumber)
                ? snapshot.nextInkNumber
                : 1,
        );
        state.tool = VALID_TOOLS.includes(snapshot.tool)
            ? snapshot.tool === "cutout"
                ? "select"
                : snapshot.tool
            : "select";
        state.selectAspectLocked =
            typeof snapshot.selectAspectLocked === "boolean"
                ? snapshot.selectAspectLocked
                : true;
        applySavedSettings(snapshot.settings);
        return board;
    }

    async function saveCurrentSession() {
        const board = activeBoard();
        if (!board) return;
        try {
            if (board.layers.length === 0) {
                await deleteSavedSession();
                setSaveState("unsaved");
                return;
            }
            const snapshot = await serializeBoard(board);
            await writeSavedSession(snapshot);
            setSaveState("saved");
        } catch {
            setSaveState("unavailable");
        }
    }

    function queueSave() {
        if (!state.persistenceReady || !state.ready) return;
        setSaveState("saving");
        state.saveQueue = state.saveQueue.then(
            saveCurrentSession,
            saveCurrentSession,
        );
    }

    function scheduleSave() {
        if (!state.persistenceReady || !state.ready) return;
        if (state.draftStroke || state.imageInteraction) return;
        if (
            activeBoard()?.layers.length === 0 &&
            state.saveState === "unsaved"
        ) {
            return;
        }
        if (state.saveTimer !== null) clearTimeout(state.saveTimer);
        state.saveTimer = window.setTimeout(() => {
            state.saveTimer = null;
            queueSave();
        }, SAVE_DEBOUNCE_MS);
    }

    function flushSave() {
        if (!state.persistenceReady || !state.ready) return;
        if (state.saveTimer !== null) {
            clearTimeout(state.saveTimer);
            state.saveTimer = null;
        }
        queueSave();
    }

    function normalizeRotation(degrees) {
        if (!Number.isFinite(degrees)) return 0;
        let normalized = ((((degrees + 180) % 360) + 360) % 360) - 180;
        if (Object.is(normalized, -0) || Math.abs(normalized) < 0.05) {
            normalized = 0;
        }
        return Math.round(normalized * 10) / 10;
    }

    function syncBackdropUI(board) {
        const mode = board?.backdrop || "white";
        dropZone.dataset.backdrop = mode;
        const label =
            mode === "transparent"
                ? "Canvas background: transparent (checkerboard)"
                : mode === "dark"
                  ? "Canvas background: dark"
                  : "Canvas background: white";
        backdropButton.setAttribute("aria-label", label);
        backdropButton.title = `${label} — click to cycle`;
    }

    function syncZoomUI() {
        const percent = Math.round(state.view.scale * 100);
        zoomResetButton.textContent = `${percent}%`;
        cutoutFocusButton.setAttribute(
            "aria-pressed",
            String(state.view.scale > 1.02),
        );
    }

    function currentStyleTarget() {
        if (state.tool === "cutout") return state.cutoutPrefs;
        const selected = targetImage();
        return selected || state.cutoutPrefs;
    }

    function syncStylePopoverInputs() {
        const target = currentStyleTarget();
        const width = Math.max(
            0,
            Math.min(24, Math.round(target.outlineWidth || 0)),
        );
        const color = normalizeHex(target.outlineColor || "") || "#ffffff";
        const shadow = Boolean(target.shadow);
        styleOutlineWidthInput.value = String(width);
        styleOutlineWidthValue.textContent = `${width} px`;
        styleShadowInput.checked = shadow;
        for (const button of styleOutlinePresets) {
            button.setAttribute(
                "aria-pressed",
                String(Number(button.dataset.styleOutlinePreset) === width),
            );
        }
        for (const button of styleOutlineColors) {
            button.setAttribute(
                "aria-pressed",
                String(button.dataset.styleOutlineColor === color),
            );
        }
    }

    function syncToolContext() {
        const usesSelect = state.tool === "select";
        const usesCutout = state.tool === "cutout";
        const usesInk = state.tool === "pencil" || state.tool === "line";
        const usesScan = state.tool === "wand";
        selectGroup.dataset.active = String(usesSelect);
        cutoutGroup.dataset.active = String(usesCutout);
        inkGroup.dataset.active = String(usesInk);
        scanGroup.dataset.active = String(usesScan);
    }

    function updateSelectGeometry(image, layer) {
        const fields = [
            selectXInput,
            selectYInput,
            selectWidthInput,
            selectHeightInput,
            selectRotationInput,
        ];
        for (const field of fields) field.disabled = !image;
        selectCutoutButton.disabled = !image?.visible;
        selectStyleButton.disabled = !image;
        selectSaveStickerButton.disabled = !image?.visible;
        selectAspectButton.disabled = !image;
        selectAspectButton.setAttribute(
            "aria-pressed",
            String(state.selectAspectLocked),
        );
        selectAspectButton.title = state.selectAspectLocked
            ? "Unlock aspect ratio (Shift while dragging temporarily toggles)"
            : "Lock aspect ratio";
        selectAspectButton.setAttribute("aria-label", selectAspectButton.title);
        selectCenterButton.disabled = !image;
        selectFitButton.disabled = !image;
        selectFlipHorizontalButton.disabled = !image;
        selectFlipVerticalButton.disabled = !image;
        selectResetAspectButton.disabled = !image;
        const opacityPercent = layer
            ? Math.round(clampUnit(layer.opacity ?? 1) * 100)
            : 100;
        selectOpacityInput.disabled = !layer;
        selectOpacityInput.value = String(opacityPercent);
        selectOpacityValue.textContent = `${opacityPercent}%`;
        if (!image) {
            for (const field of fields) field.value = "";
            return;
        }
        selectXInput.value = String(Math.round(image.x));
        selectYInput.value = String(Math.round(image.y));
        selectWidthInput.value = String(Math.round(image.width));
        selectHeightInput.value = String(Math.round(image.height));
        selectRotationInput.value = String(Math.round(image.rotation || 0));
    }

    function cutoutHasActiveMask() {
        return Boolean(
            state.cutout &&
                state.cutout.finalAlpha &&
                state.cutout.maskPixelCount > 0,
        );
    }

    function updateCutoutControls() {
        const session = state.cutout;
        const layer = session
            ? layerById(activeBoard(), session.layerId)
            : targetImage();
        const hasLayer = Boolean(layer?.kind === "image" && layer.visible);
        const hasMask = cutoutHasActiveMask();
        const hasAi = Boolean(session?.aiMasks);
        const hasAnyInput = Boolean(
            session &&
                (session.points.length > 0 ||
                    session.box !== null ||
                    session.hasManualEdits ||
                    session.polygonPoints.length > 0 ||
                    session.inverted),
        );

        for (const button of cutoutModeButtons) {
            button.disabled = !hasLayer;
            button.setAttribute(
                "aria-pressed",
                String(button.dataset.cutoutMode === state.cutoutPrefs.mode),
            );
        }
        for (const button of cutoutPolarityButtons) {
            button.disabled = !hasLayer;
            button.setAttribute(
                "aria-pressed",
                String(
                    button.dataset.cutoutPolarity ===
                        state.cutoutPrefs.polarity,
                ),
            );
        }
        for (const button of cutoutScopeButtons) {
            button.disabled = !hasAi;
            button.setAttribute(
                "aria-pressed",
                String(button.dataset.cutoutScope === state.cutoutPrefs.scope),
            );
        }

        cutoutAutoButton.disabled = !hasLayer || state.cutoutBusy;
        cutoutRefineToggle.disabled = !hasLayer;
        cutoutStyleToggle.disabled = !hasLayer;
        cutoutFocusButton.disabled = !hasLayer;
        cutoutResetButton.disabled = !hasAnyInput;
        cutoutInvertButton.disabled = !hasMask && !session?.inverted;
        cutoutUndoPointButton.disabled = !(
            session &&
            (session.undoStack.length > 0 || session.polygonPoints.length > 0)
        );
        cutoutClearMaskButton.disabled = !hasAnyInput;
        cutoutLiftButton.disabled = !hasMask;
        cutoutKeepButton.disabled = !hasMask;
        cutoutEraseButton.disabled = !hasMask;
        cutoutCopyButton.disabled = !hasMask;
        cutoutSaveButton.disabled = !hasMask;

        cutoutFeatherInput.value = String(state.cutoutPrefs.feather);
        cutoutFeatherValue.textContent = `${state.cutoutPrefs.feather} px`;
        cutoutShiftInput.value = String(state.cutoutPrefs.edgeShift);
        cutoutShiftValue.textContent =
            state.cutoutPrefs.edgeShift > 0
                ? `+${state.cutoutPrefs.edgeShift} px`
                : `${state.cutoutPrefs.edgeShift} px`;
        cutoutBrushSizeInput.value = String(state.cutoutPrefs.brushSize);
        cutoutBrushSizeValue.textContent = `${state.cutoutPrefs.brushSize} px`;
        cutoutHoverInput.checked = state.cutoutPrefs.liveHover;

        if (state.cutoutEngineLabel) {
            engineReadout.hidden = false;
            engineReadout.textContent = state.cutoutEngineLabel;
        }
    }

    function updateControls() {
        const board = activeBoard();
        if (!board) return;

        const layer = activeLayer();
        const selectedImage = targetImage();
        const hasInk = Boolean(layer && layer.inkOps > 0);
        const hasSelection = Boolean(
            board.selection && board.selection.count > 0,
        );
        const cutoutReadyCopy =
            state.tool === "cutout" && cutoutHasActiveMask();

        undoButton.disabled = board.history.length === 0;
        clearButton.disabled = !hasInk;
        copyButton.disabled = !state.ready;
        downloadButton.disabled = !state.ready;
        mobileCopyButton.disabled = !state.ready;
        selectSummary.textContent = selectedImage
            ? `${selectedImage.name} · ${Math.round(selectedImage.width)} × ${Math.round(selectedImage.height)} · drag to move`
            : layer
              ? `${layer.name} · full canvas · draw directly onto this layer`
              : "Paste an image or draw to create a layer.";
        updateSelectGeometry(selectedImage, layer);
        updateCutoutControls();
        syncBackdropUI(board);
        syncZoomUI();

        const copyTarget = selectedImage?.visible ? selectedImage : null;
        const copyLabelText = cutoutReadyCopy
            ? "Copy sticker"
            : copyTarget
              ? copyTarget.isSticker
                  ? "Copy sticker"
                  : "Copy layer"
              : "Copy canvas";
        copyLabel.textContent = copyLabelText;
        copyButton.setAttribute("aria-label", copyLabelText);
        copyButton.title = `${copyLabelText} (Ctrl/Cmd+C)`;
        mobileCopyButton.setAttribute("aria-label", copyLabelText);
        mobileCopyButton.title = copyLabelText;
        downloadButton.title = cutoutReadyCopy
            ? "Download sticker PNG"
            : copyTarget
              ? "Download layer PNG (transparent)"
              : "Download canvas PNG";

        fillButton.disabled = !hasSelection || !layer?.visible;
        clearSelectionButton.disabled = !hasSelection;
        const selectedIndex = layer ? board.layers.indexOf(layer) : -1;
        layerBackwardButton.disabled = selectedIndex <= 0;
        layerForwardButton.disabled =
            selectedIndex < 0 || selectedIndex === board.layers.length - 1;
        layerDuplicateButton.disabled = !layer;
        layerDeleteButton.disabled = !layer;
        emptyState.hidden = board.layers.length > 0 || state.tool !== "select";
        mobileLayerCount.hidden =
            board.layers.length === 0 && state.stickers.length === 0;
        mobileLayersButton.setAttribute(
            "aria-label",
            `Open layers and stickers (${board.layers.length} layers, ${state.stickers.length} stickers)`,
        );
        modeReadout.textContent = state.tool.toUpperCase();
        mobileMode.textContent = toolLabel(state.tool);
        frameReadout.textContent = `${board.width} × ${board.height}`;
        layerReadout.textContent = layer ? layer.name : "—";
        layerReadout.title = layer ? layer.name : "No active layer";
        mobileLayer.textContent = layer ? layer.name : "No layer";
        mobileLayer.title = layer ? layer.name : "No active layer";
        historyReadout.textContent = String(board.history.length).padStart(
            2,
            "0",
        );
        syncToolContext();
        renderLayerPanel(board);
        renderStickerPanel();

        if (state.spacePressed) canvas.style.cursor = "grab";
        else if (state.tool === "wand") canvas.style.cursor = "cell";
        else if (state.tool === "select") canvas.style.cursor = "default";
        else if (state.tool === "cutout") {
            canvas.style.cursor =
                state.cutoutPrefs.mode === "brush" ? "none" : "crosshair";
        } else canvas.style.cursor = "crosshair";

        for (const button of toolButtons) {
            button.setAttribute(
                "aria-pressed",
                String(button.dataset.editorTool === state.tool),
            );
        }
        if (!stylePopover.hidden) syncStylePopoverInputs();
        scheduleSave();
    }

    function updateCursorReadout(event) {
        const point = canvasPoint(event);
        const text = `${String(point.x).padStart(4, "0")} / ${String(point.y).padStart(4, "0")}`;
        cursorReadout.textContent = text;
    }

    function blankStatus(board) {
        return `Blank ${board.width} × ${board.height}`;
    }

    function updateWidthLabel() {
        widthValue.value = `${widthInput.value} px`;
        widthValue.textContent = `${widthInput.value} px`;
    }

    function clampUnit(value) {
        return Math.min(1, Math.max(0, value));
    }

    function normalizeHex(value) {
        const match = /^#?([0-9a-f]{6})$/i.exec(value.trim());
        return match ? `#${match[1].toLowerCase()}` : null;
    }

    function hsvFromHex(value) {
        const normalized = normalizeHex(value);
        if (!normalized) return null;

        const packed = Number.parseInt(normalized.slice(1), 16);
        const red = ((packed >> 16) & 255) / 255;
        const green = ((packed >> 8) & 255) / 255;
        const blue = (packed & 255) / 255;
        const maximum = Math.max(red, green, blue);
        const minimum = Math.min(red, green, blue);
        const delta = maximum - minimum;
        let hue = 0;

        if (delta > 0) {
            if (maximum === red) hue = ((green - blue) / delta) % 6;
            else if (maximum === green) hue = (blue - red) / delta + 2;
            else hue = (red - green) / delta + 4;
            hue *= 60;
            if (hue < 0) hue += 360;
        }

        return {
            h: hue,
            s: maximum === 0 ? 0 : delta / maximum,
            v: maximum,
        };
    }

    function hsvToHex(hsv) {
        const hue = ((hsv.h % 360) + 360) % 360;
        const saturation = clampUnit(hsv.s);
        const value = clampUnit(hsv.v);
        const chroma = value * saturation;
        const section = hue / 60;
        const intermediate = chroma * (1 - Math.abs((section % 2) - 1));
        let red = 0;
        let green = 0;
        let blue = 0;

        if (section < 1) {
            red = chroma;
            green = intermediate;
        } else if (section < 2) {
            red = intermediate;
            green = chroma;
        } else if (section < 3) {
            green = chroma;
            blue = intermediate;
        } else if (section < 4) {
            green = intermediate;
            blue = chroma;
        } else if (section < 5) {
            red = intermediate;
            blue = chroma;
        } else {
            red = chroma;
            blue = intermediate;
        }

        const offset = value - chroma;
        const channelHex = (channel) =>
            Math.round((channel + offset) * 255)
                .toString(16)
                .padStart(2, "0");
        return `#${channelHex(red)}${channelHex(green)}${channelHex(blue)}`;
    }

    function updateColorSwatch() {
        if (!colorSwatchContext) return;
        colorSwatchContext.fillStyle = colorInput.value;
        colorSwatchContext.fillRect(
            0,
            0,
            colorSwatch.width,
            colorSwatch.height,
        );
    }

    function updateColorPresets() {
        for (const preset of colorPresets) {
            preset.setAttribute(
                "aria-pressed",
                String(preset.dataset.editorColor === colorInput.value),
            );
        }
    }

    function drawColorPlane() {
        if (!colorPlaneContext || !pickerHsv) return;
        const width = colorPlane.width;
        const height = colorPlane.height;
        colorPlaneContext.fillStyle = `hsl(${pickerHsv.h}, 100%, 50%)`;
        colorPlaneContext.fillRect(0, 0, width, height);

        const white = colorPlaneContext.createLinearGradient(0, 0, width, 0);
        white.addColorStop(0, "rgba(255, 255, 255, 1)");
        white.addColorStop(1, "rgba(255, 255, 255, 0)");
        colorPlaneContext.fillStyle = white;
        colorPlaneContext.fillRect(0, 0, width, height);

        const black = colorPlaneContext.createLinearGradient(0, 0, 0, height);
        black.addColorStop(0, "rgba(0, 0, 0, 0)");
        black.addColorStop(1, "rgba(0, 0, 0, 1)");
        colorPlaneContext.fillStyle = black;
        colorPlaneContext.fillRect(0, 0, width, height);

        const x = clampUnit(pickerHsv.s) * width;
        const y = (1 - clampUnit(pickerHsv.v)) * height;
        colorPlaneContext.beginPath();
        colorPlaneContext.arc(x, y, 5, 0, Math.PI * 2);
        colorPlaneContext.lineWidth = 3;
        colorPlaneContext.strokeStyle = "#141413";
        colorPlaneContext.stroke();
        colorPlaneContext.beginPath();
        colorPlaneContext.arc(x, y, 3, 0, Math.PI * 2);
        colorPlaneContext.lineWidth = 1;
        colorPlaneContext.strokeStyle = "#fbf8ef";
        colorPlaneContext.stroke();
        colorPlane.setAttribute(
            "aria-label",
            `Saturation ${Math.round(pickerHsv.s * 100)}%, brightness ${Math.round(pickerHsv.v * 100)}%. Use the arrow keys to adjust.`,
        );
    }

    function drawColorHue() {
        if (!colorHueContext || !pickerHsv) return;
        const width = colorHue.width;
        const height = colorHue.height;
        const gradient = colorHueContext.createLinearGradient(0, 0, width, 0);
        for (const [offset, colour] of [
            [0, "#ff0000"],
            [1 / 6, "#ffff00"],
            [2 / 6, "#00ff00"],
            [3 / 6, "#00ffff"],
            [4 / 6, "#0000ff"],
            [5 / 6, "#ff00ff"],
            [1, "#ff0000"],
        ]) {
            gradient.addColorStop(offset, colour);
        }
        colorHueContext.fillStyle = gradient;
        colorHueContext.fillRect(0, 0, width, height);

        const x = (pickerHsv.h / 360) * width;
        for (const [strokeStyle, lineWidth] of [
            ["#141413", 4],
            ["#fbf8ef", 2],
        ]) {
            colorHueContext.beginPath();
            colorHueContext.moveTo(x, 0);
            colorHueContext.lineTo(x, height);
            colorHueContext.lineWidth = lineWidth;
            colorHueContext.strokeStyle = strokeStyle;
            colorHueContext.stroke();
        }
        colorHue.setAttribute("aria-valuenow", String(Math.round(pickerHsv.h)));
    }

    function drawColorPicker() {
        drawColorPlane();
        drawColorHue();
    }

    function setInkColor(value, hsv = hsvFromHex(value)) {
        const normalized = normalizeHex(value);
        if (!normalized || !hsv) return;
        colorInput.value = normalized;
        pickerHsv = hsv;
        colorHex.value = normalized.toUpperCase();
        colorHex.removeAttribute("aria-invalid");
        updateColorSwatch();
        updateColorPresets();
        drawColorPicker();
        scheduleSave();
    }

    function setColorPickerOpen(open) {
        if (open) {
            closeAllPopovers("color");
            setLayerSheetOpen(false);
        }
        colorPopover.hidden = !open;
        colorToggle.setAttribute("aria-expanded", String(open));
        if (open) drawColorPicker();
    }

    function pointerFraction(event, element) {
        const rect = element.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return null;
        return {
            x: clampUnit((event.clientX - rect.left) / rect.width),
            y: clampUnit((event.clientY - rect.top) / rect.height),
        };
    }

    function updatePlaneFromPointer(event) {
        if (!pickerHsv) return;
        const point = pointerFraction(event, colorPlane);
        if (!point) return;
        const hsv = { h: pickerHsv.h, s: point.x, v: 1 - point.y };
        setInkColor(hsvToHex(hsv), hsv);
    }

    function updateHueFromPointer(event) {
        if (!pickerHsv) return;
        const point = pointerFraction(event, colorHue);
        if (!point) return;
        const hsv = {
            ...pickerHsv,
            h: Math.min(359.999, point.x * 360),
        };
        setInkColor(hsvToHex(hsv), hsv);
    }

    function applyHexInput() {
        const value = normalizeHex(colorHex.value);
        if (!value) {
            colorHex.setAttribute("aria-invalid", "true");
            return;
        }
        setInkColor(value);
    }

    function restoreHexInput() {
        if (normalizeHex(colorHex.value)) {
            applyHexInput();
            return;
        }
        colorHex.value = colorInput.value.toUpperCase();
        colorHex.removeAttribute("aria-invalid");
    }

    function updateToleranceLabel() {
        toleranceValue.value = `${toleranceInput.value}%`;
        toleranceValue.textContent = `${toleranceInput.value}%`;
    }

    async function decodeImage(blob, maxWidth, maxHeight) {
        const bitmap = await createImageBitmap(blob, {
            imageOrientation: "from-image",
        });
        const scale = Math.min(
            1,
            maxWidth / bitmap.width,
            maxHeight / bitmap.height,
        );
        if (scale >= 1) return bitmap;

        try {
            return await createImageBitmap(bitmap, {
                resizeWidth: Math.max(1, Math.round(bitmap.width * scale)),
                resizeHeight: Math.max(1, Math.round(bitmap.height * scale)),
                resizeQuality: "high",
            });
        } finally {
            bitmap.close();
        }
    }

    function closeBitmaps(bitmaps) {
        for (const bitmap of bitmaps) bitmap.close();
    }

    function pasteOrigin(bitmap, index) {
        const board = activeBoard();
        const width = board.width;
        const height = board.height;
        const anchor = state.pastePoint || {
            x: width / 2,
            y: height / 2,
        };
        const offset = index * PASTE_OFFSET_PIXELS;
        return {
            x: Math.max(
                0,
                Math.min(
                    width - bitmap.width,
                    Math.round(anchor.x - bitmap.width / 2 + offset),
                ),
            ),
            y: Math.max(
                0,
                Math.min(
                    height - bitmap.height,
                    Math.round(anchor.y - bitmap.height / 2 + offset),
                ),
            ),
            width: bitmap.width,
            height: bitmap.height,
        };
    }

    async function loadImages(blobs) {
        const images = Array.from(blobs || []).filter(
            (blob) => blob instanceof Blob && blob.type.startsWith("image/"),
        );
        if (images.length === 0) {
            setStatus("No images found. Use the Paste or Add images buttons.");
            return;
        }

        const loadId = ++state.loadId;
        setStatus(
            images.length === 1
                ? "Decoding image…"
                : `Decoding ${images.length} images…`,
        );
        await initialization;
        if (!state.ready) return;
        if (loadId !== state.loadId) return;

        const board = activeBoard();
        const width = board.width;
        const height = board.height;
        const loaded = [];
        for (const blob of images) {
            let bitmap;
            try {
                bitmap = await decodeImage(blob, width, height);
            } catch {
                continue;
            }
            if (loadId !== state.loadId) {
                bitmap.close();
                closeBitmaps(loaded);
                return;
            }
            loaded.push(bitmap);
        }

        if (loaded.length === 0) {
            setStatus("Could not paste those images. They may be unsupported.");
            return;
        }

        const placements = loaded.map((bitmap, index) => {
            return { bitmap, ...pasteOrigin(bitmap, index) };
        });
        const pastedLayers = placements.map((placement) =>
            createImageLayer(board, placement.bitmap, placement),
        );
        board.layers.push(...pastedLayers);
        state.selectionRequestId += 1;
        board.selection = null;
        board.activeLayerId = pastedLayers.at(-1).id;
        state.tool = "select";
        const bytes = pastedLayers.reduce((total, image) => {
            return total + image.width * image.height * 4;
        }, 0);
        addHistory(board, {
            type: "add-images",
            layers: pastedLayers,
            bytes,
        });
        updateControls();
        render();
        if (placements.length === 1) {
            setStatus(
                "Pasted photo. Drag to arrange, or press K / click Cut out to snip stickers.",
            );
        } else {
            setStatus(
                `Pasted ${placements.length} images. Drag to arrange, or click Cut out to extract stickers.`,
            );
        }
    }

    function clampViewTransform() {
        const board = activeBoard();
        if (!board) return;
        state.view.scale = Math.max(
            VIEW_SCALE_MIN,
            Math.min(VIEW_SCALE_MAX, state.view.scale),
        );
        if (Math.abs(state.view.scale - 1) < 0.01) {
            state.view.scale = 1;
            state.view.offsetX = 0;
            state.view.offsetY = 0;
            return;
        }
        const scaledW = board.width * state.view.scale;
        const scaledH = board.height * state.view.scale;
        const marginX = Math.max(80, board.width * 0.25);
        const marginY = Math.max(80, board.height * 0.25);
        state.view.offsetX = Math.max(
            board.width - scaledW - marginX,
            Math.min(marginX, state.view.offsetX),
        );
        state.view.offsetY = Math.max(
            board.height - scaledH - marginY,
            Math.min(marginY, state.view.offsetY),
        );
    }

    function resetView() {
        state.view.scale = 1;
        state.view.offsetX = 0;
        state.view.offsetY = 0;
        syncZoomUI();
        render();
    }

    function zoomAt(nextScale, anchorBoardPoint = null) {
        const board = activeBoard();
        if (!board) return;
        const clamped = Math.max(
            VIEW_SCALE_MIN,
            Math.min(VIEW_SCALE_MAX, nextScale),
        );
        const anchor = anchorBoardPoint || {
            x: board.width / 2,
            y: board.height / 2,
        };
        const screenX = anchor.x * state.view.scale + state.view.offsetX;
        const screenY = anchor.y * state.view.scale + state.view.offsetY;
        state.view.scale = clamped;
        state.view.offsetX = screenX - anchor.x * clamped;
        state.view.offsetY = screenY - anchor.y * clamped;
        clampViewTransform();
        syncZoomUI();
        render();
    }

    function focusLayerInView(layer) {
        const board = activeBoard();
        if (!board || !layer) return;
        const pad = 1.16;
        const fitScale = Math.min(
            board.width / Math.max(64, layer.width * pad),
            board.height / Math.max(64, layer.height * pad),
        );
        const scale = Math.max(1, Math.min(VIEW_SCALE_MAX, fitScale));
        const cx = layer.x + layer.width / 2;
        const cy = layer.y + layer.height / 2;
        state.view.scale = scale;
        state.view.offsetX = board.width / 2 - cx * scale;
        state.view.offsetY = board.height / 2 - cy * scale;
        clampViewTransform();
        syncZoomUI();
        render();
    }

    function rawCanvasPosition(event) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: ((event.clientX - rect.left) * canvas.width) / rect.width,
            y: ((event.clientY - rect.top) * canvas.height) / rect.height,
        };
    }

    function pointerPosition(event) {
        const raw = rawCanvasPosition(event);
        return {
            x: (raw.x - state.view.offsetX) / state.view.scale,
            y: (raw.y - state.view.offsetY) / state.view.scale,
        };
    }

    function canvasPoint(event) {
        const point = pointerPosition(event);
        return {
            x: Math.max(0, Math.min(canvas.width - 1, Math.floor(point.x))),
            y: Math.max(0, Math.min(canvas.height - 1, Math.floor(point.y))),
        };
    }

    function rotatePoint(px, py, cx, cy, radians) {
        if (!radians) return { x: px, y: py };
        const cos = Math.cos(radians);
        const sin = Math.sin(radians);
        const dx = px - cx;
        const dy = py - cy;
        return {
            x: cx + dx * cos - dy * sin,
            y: cy + dx * sin + dy * cos,
        };
    }

    function layerCenter(layer) {
        return {
            x: layer.x + layer.width / 2,
            y: layer.y + layer.height / 2,
        };
    }

    function layerRadians(layer) {
        return ((layer.rotation || 0) * Math.PI) / 180;
    }

    function boardPointToLayerUnrotated(layer, point) {
        const center = layerCenter(layer);
        return rotatePoint(
            point.x,
            point.y,
            center.x,
            center.y,
            -layerRadians(layer),
        );
    }

    function imageLineWidth() {
        return Math.max(1, Number(widthInput.value) * displayScale());
    }

    function pointInsideLayer(layer, point) {
        const unrotated = boardPointToLayerUnrotated(layer, point);
        return (
            unrotated.x >= layer.x &&
            unrotated.x <= layer.x + layer.width &&
            unrotated.y >= layer.y &&
            unrotated.y <= layer.y + layer.height
        );
    }

    function layerPoint(layer, point) {
        const unrotated = boardPointToLayerUnrotated(layer, point);
        const localX =
            ((unrotated.x - layer.x) * layer.contentWidth) / layer.width;
        const localY =
            ((unrotated.y - layer.y) * layer.contentHeight) / layer.height;
        return {
            x: layer.flipX ? layer.contentWidth - localX : localX,
            y: layer.flipY ? layer.contentHeight - localY : localY,
        };
    }

    function layerPointOnCanvas(layer, point) {
        const localX = layer.flipX ? layer.contentWidth - point.x : point.x;
        const localY = layer.flipY ? layer.contentHeight - point.y : point.y;
        const boardX = layer.x + (localX * layer.width) / layer.contentWidth;
        const boardY = layer.y + (localY * layer.height) / layer.contentHeight;
        const center = layerCenter(layer);
        return rotatePoint(
            boardX,
            boardY,
            center.x,
            center.y,
            layerRadians(layer),
        );
    }

    function layerLineWidth(layer) {
        return imageLineWidth() * (layer.contentWidth / layer.width);
    }

    function ensureStrokeLayer() {
        const current = activeLayer();
        if (current) return { layer: current, createdLayerId: null };
        const board = activeBoard();
        const layer = createInkLayer(board);
        board.layers.push(layer);
        board.activeLayerId = layer.id;
        return { layer, createdLayerId: layer.id };
    }

    function beginStroke(event) {
        if (!state.ready || event.button !== 0) return;
        if (state.tool !== "pencil" && state.tool !== "line") return;

        event.preventDefault();
        const board = activeBoard();
        const point = pointerPosition(event);
        const current = activeLayer();
        if (current && !current.visible) {
            setStatus("Show the active layer before drawing on it.");
            return;
        }
        if (current && !pointInsideLayer(current, point)) {
            setStatus("Start the stroke inside the active image layer.");
            return;
        }

        capturePointer(canvas, event.pointerId);
        const { layer, createdLayerId } = ensureStrokeLayer();
        board.selection = null;
        state.selectionRequestId += 1;
        state.imageInteraction = null;
        state.draftStroke = {
            layerId: layer.id,
            createdLayerId,
            tool: state.tool,
            points: [layerPoint(layer, point)],
            color: colorInput.value,
            width: layerLineWidth(layer),
        };
        updateControls();
        render();
    }

    function appendStrokePoint(point) {
        const stroke = state.draftStroke;
        if (!stroke) return;
        if (stroke.tool === "line") {
            stroke.points[1] = point;
            return;
        }

        const last = stroke.points.at(-1);
        if (Math.hypot(point.x - last.x, point.y - last.y) < 1) return;
        if (stroke.points.length >= PENCIL_POINTS_MAX) return;
        stroke.points.push(point);
    }

    function moveStroke(event) {
        if (!state.draftStroke) return;
        event.preventDefault();
        const layer = layerById(activeBoard(), state.draftStroke.layerId);
        if (!layer) return;
        appendStrokePoint(layerPoint(layer, pointerPosition(event)));
        render();
    }

    function strokeHasLength(stroke) {
        if (stroke.points.length < 2) return false;
        const first = stroke.points[0];
        const last = stroke.points.at(-1);
        return Math.hypot(last.x - first.x, last.y - first.y) >= 2;
    }

    function finishStroke(event) {
        if (!state.draftStroke) return;
        event.preventDefault();
        const stroke = state.draftStroke;
        state.draftStroke = null;
        if (!strokeHasLength(stroke)) {
            if (stroke.createdLayerId !== null) {
                const index = activeBoard().layers.findIndex(
                    (layer) => layer.id === stroke.createdLayerId,
                );
                if (index >= 0) activeBoard().layers.splice(index, 1);
                activeBoard().activeLayerId = null;
            }
            updateControls();
            render();
            return;
        }

        const board = activeBoard();
        const layer = layerById(board, stroke.layerId);
        if (!layer) {
            render();
            return;
        }
        const keys = strokeTileKeys(layer, stroke);
        const saved = captureLayerTiles(layer, keys);
        const inkOpsBefore = layer.inkOps;
        layer.inkContext.save();
        layer.inkContext.lineCap = "round";
        layer.inkContext.lineJoin = "round";
        drawStroke(layer.inkContext, stroke);
        layer.inkContext.restore();
        layer.inkOps += 1;
        addHistory(board, {
            type: "paint-layer",
            layerId: layer.id,
            createdLayerId: stroke.createdLayerId,
            tiles: saved.tiles,
            inkOpsBefore,
            bytes: saved.bytes,
        });
        setStatus(
            stroke.tool === "pencil"
                ? `Pencil stroke added to ${layer.name}.`
                : `Line added to ${layer.name}.`,
        );
        updateControls();
        render();
    }

    function cancelStroke() {
        if (!state.draftStroke) return;
        const board = activeBoard();
        const createdLayerId = state.draftStroke.createdLayerId;
        state.draftStroke = null;
        if (createdLayerId !== null) {
            const index = board.layers.findIndex(
                (layer) => layer.id === createdLayerId,
            );
            if (index >= 0 && board.layers[index].inkOps === 0) {
                board.layers.splice(index, 1);
                board.activeLayerId = null;
                updateControls();
            }
        }
        render();
    }

    function drawStroke(context, stroke) {
        const points = stroke.points;
        if (points.length === 0) return;

        context.beginPath();
        context.moveTo(points[0].x, points[0].y);
        if (stroke.tool === "pencil" && points.length > 2) {
            for (let index = 1; index < points.length - 1; index += 1) {
                const point = points[index];
                const next = points[index + 1];
                context.quadraticCurveTo(
                    point.x,
                    point.y,
                    (point.x + next.x) / 2,
                    (point.y + next.y) / 2,
                );
            }
            const last = points.at(-1);
            context.lineTo(last.x, last.y);
        } else {
            const last = points.at(-1);
            context.lineTo(last.x, last.y);
        }
        context.strokeStyle = stroke.color;
        context.lineWidth = stroke.width;
        context.stroke();
    }

    function draftStrokeOnCanvas(layer, stroke) {
        return {
            tool: stroke.tool,
            points: stroke.points.map((point) =>
                layerPointOnCanvas(layer, point),
            ),
            color: stroke.color,
            width: stroke.width * (layer.width / layer.contentWidth),
        };
    }

    function buildStyledLayerSurface(layer) {
        const outlinePx = Math.max(
            0,
            Math.min(24, Math.round(layer.outlineWidth || 0)),
        );
        const shadow = Boolean(layer.shadow);
        if (outlinePx === 0 && !shadow) return null;

        const cacheKey = `${layer.bitmapVersion}:${layer.inkOps}:${outlinePx}:${layer.outlineColor}:${shadow ? 1 : 0}`;
        if (layer.styledCache && layer.styledCache.key === cacheKey) {
            return layer.styledCache;
        }

        const w = layer.contentWidth;
        const h = layer.contentHeight;
        const shadowPad = shadow ? 18 : 0;
        const pad = outlinePx + shadowPad;

        const source = createCanvas(w, h);
        const sourceCtx = source.getContext("2d");
        if (!sourceCtx) return null;
        if (layer.kind === "image" && layer.bitmap) {
            sourceCtx.drawImage(layer.bitmap, 0, 0, w, h);
        }
        if (layer.inkOps > 0) {
            sourceCtx.drawImage(layer.ink, 0, 0, w, h);
        }

        const surface = createCanvas(w + pad * 2, h + pad * 2);
        const ctx = surface.getContext("2d");
        if (!ctx) return null;

        if (outlinePx > 0) {
            const silhouette = createCanvas(w, h);
            const silCtx = silhouette.getContext("2d");
            if (silCtx) {
                silCtx.drawImage(source, 0, 0);
                silCtx.globalCompositeOperation = "source-in";
                silCtx.fillStyle = layer.outlineColor || "#ffffff";
                silCtx.fillRect(0, 0, w, h);

                const ring = createCanvas(w + pad * 2, h + pad * 2);
                const ringCtx = ring.getContext("2d");
                if (ringCtx) {
                    const steps = Math.max(16, Math.ceil(outlinePx * 2.5));
                    for (let index = 0; index < steps; index += 1) {
                        const angle = (index / steps) * Math.PI * 2;
                        ringCtx.drawImage(
                            silhouette,
                            pad + Math.cos(angle) * outlinePx,
                            pad + Math.sin(angle) * outlinePx,
                        );
                    }
                    if (outlinePx > 7) {
                        const innerRadius = outlinePx * 0.52;
                        const innerSteps = 12;
                        for (let index = 0; index < innerSteps; index += 1) {
                            const angle = (index / innerSteps) * Math.PI * 2;
                            ringCtx.drawImage(
                                silhouette,
                                pad + Math.cos(angle) * innerRadius,
                                pad + Math.sin(angle) * innerRadius,
                            );
                        }
                    }
                    ringCtx.drawImage(silhouette, pad, pad);

                    if (shadow) {
                        ctx.save();
                        ctx.shadowColor = "rgba(20, 20, 19, 0.34)";
                        ctx.shadowBlur = 14;
                        ctx.shadowOffsetX = 0;
                        ctx.shadowOffsetY = 6;
                        ctx.drawImage(ring, 0, 0);
                        ctx.restore();
                    }
                    ctx.drawImage(ring, 0, 0);
                }
            }
            ctx.drawImage(source, pad, pad);
        } else if (shadow) {
            ctx.save();
            ctx.shadowColor = "rgba(20, 20, 19, 0.34)";
            ctx.shadowBlur = 14;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 6;
            ctx.drawImage(source, pad, pad);
            ctx.restore();
        }

        layer.styledCache = { key: cacheKey, surface, pad };
        return layer.styledCache;
    }

    function drawLayerContents(
        context,
        layer,
        x,
        y,
        width,
        height,
        options = {},
    ) {
        const skipRotation = Boolean(options.skipRotation);
        const skipOpacity = Boolean(options.skipOpacity);
        context.save();
        if (!skipOpacity) {
            context.globalAlpha *= clampUnit(layer.opacity ?? 1);
        }
        const cx = x + width / 2;
        const cy = y + height / 2;
        context.translate(cx, cy);
        if (!skipRotation && layer.rotation) {
            context.rotate(layerRadians(layer));
        }
        context.scale(layer.flipX ? -1 : 1, layer.flipY ? -1 : 1);

        const styled =
            layer.kind === "image" ? buildStyledLayerSurface(layer) : null;
        if (styled) {
            const scaleX = width / layer.contentWidth;
            const scaleY = height / layer.contentHeight;
            const padX = styled.pad * scaleX;
            const padY = styled.pad * scaleY;
            context.drawImage(
                styled.surface,
                -width / 2 - padX,
                -height / 2 - padY,
                width + padX * 2,
                height + padY * 2,
            );
        } else {
            if (layer.kind === "image" && layer.bitmap) {
                context.drawImage(
                    layer.bitmap,
                    -width / 2,
                    -height / 2,
                    width,
                    height,
                );
            }
            context.drawImage(
                layer.ink,
                -width / 2,
                -height / 2,
                width,
                height,
            );
        }
        context.restore();
    }

    function drawCheckerboard(context, width, height, tile = 10) {
        for (let y = 0; y < height; y += tile) {
            for (let x = 0; x < width; x += tile) {
                context.fillStyle =
                    (Math.floor(x / tile) + Math.floor(y / tile)) % 2 === 0
                        ? "#fbf8ef"
                        : "#e7e1d3";
                context.fillRect(x, y, tile, tile);
            }
        }
    }

    function renderBoard(context, board, options = {}) {
        const forExport = Boolean(options.forExport);
        context.clearRect(0, 0, board.width, board.height);
        const backdrop = board.backdrop || "white";
        if (backdrop === "white") {
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, board.width, board.height);
        } else if (backdrop === "dark") {
            context.fillStyle = "#141413";
            context.fillRect(0, 0, board.width, board.height);
        } else if (!forExport) {
            drawCheckerboard(context, board.width, board.height, 16);
        }
        for (const layer of board.layers) {
            if (!layer.visible) continue;
            drawLayerContents(
                context,
                layer,
                layer.x,
                layer.y,
                layer.width,
                layer.height,
            );
        }
    }

    function drawLayerThumbnail(thumbnail, layer) {
        const context = thumbnail.getContext("2d");
        if (!context) return;
        context.clearRect(0, 0, thumbnail.width, thumbnail.height);
        drawCheckerboard(context, thumbnail.width, thumbnail.height, 6);
        const margin = layer.outlineWidth > 0 || layer.shadow ? 4 : 1;
        const availW = Math.max(8, thumbnail.width - margin * 2);
        const availH = Math.max(8, thumbnail.height - margin * 2);
        const scale = Math.min(availW / layer.width, availH / layer.height);
        const width = layer.width * scale;
        const height = layer.height * scale;
        const x = (thumbnail.width - width) / 2;
        const y = (thumbnail.height - height) / 2;
        drawLayerContents(context, layer, x, y, width, height, {
            skipRotation: true,
        });
    }

    function drawStickerThumbnail(thumbnail, bitmap) {
        const context = thumbnail.getContext("2d");
        if (!context) return;
        context.clearRect(0, 0, thumbnail.width, thumbnail.height);
        drawCheckerboard(context, thumbnail.width, thumbnail.height, 6);
        if (!bitmap) return;
        const pad = 3;
        const availW = thumbnail.width - pad * 2;
        const availH = thumbnail.height - pad * 2;
        const scale = Math.min(availW / bitmap.width, availH / bitmap.height);
        const w = bitmap.width * scale;
        const h = bitmap.height * scale;
        context.drawImage(
            bitmap,
            (thumbnail.width - w) / 2,
            (thumbnail.height - h) / 2,
            w,
            h,
        );
    }

    function renderStickerPanel() {
        stickerCount.textContent = String(state.stickers.length).padStart(
            2,
            "0",
        );
        const scrollLeft = stickerList.scrollLeft;
        const scrollTop = stickerList.scrollTop;
        const fragment = document.createDocumentFragment();

        for (const sticker of state.stickers) {
            const card =
                stickerCardTemplate.content.firstElementChild.cloneNode(true);
            const stampButton = card.querySelector(
                '[data-sticker-action="stamp"]',
            );
            const copyBtn = card.querySelector('[data-sticker-action="copy"]');
            const deleteBtn = card.querySelector(
                '[data-sticker-action="delete"]',
            );
            const thumbnail = card.querySelector("[data-sticker-thumbnail]");
            const name = card.querySelector("[data-sticker-name]");
            const meta = card.querySelector("[data-sticker-meta]");

            stampButton.dataset.stickerId = sticker.id;
            copyBtn.dataset.stickerId = sticker.id;
            deleteBtn.dataset.stickerId = sticker.id;
            name.textContent = sticker.name;
            meta.textContent = `${sticker.width} × ${sticker.height} · stamp`;
            drawStickerThumbnail(thumbnail, sticker.previewBitmap);
            fragment.append(card);
        }

        if (state.stickers.length === 0) {
            fragment.append(
                stickerEmptyTemplate.content.firstElementChild.cloneNode(true),
            );
        }
        stickerList.replaceChildren(fragment);
        stickerList.scrollLeft = scrollLeft;
        stickerList.scrollTop = scrollTop;
    }

    function renderLayerPanel(board) {
        const scrollLeft = layerList.scrollLeft;
        const scrollTop = layerList.scrollTop;
        const focusedAction =
            layerList.contains(document.activeElement) &&
            document.activeElement.dataset.layerAction &&
            document.activeElement.dataset.layerId
                ? {
                      action: document.activeElement.dataset.layerAction,
                      id: document.activeElement.dataset.layerId,
                  }
                : null;
        const rows = document.createDocumentFragment();
        for (const layer of board.layers.toReversed()) {
            const row =
                layerRowTemplate.content.firstElementChild.cloneNode(true);
            const visibilityButton = row.querySelector(
                '[data-layer-action="visibility"]',
            );
            const selectButton = row.querySelector(
                '[data-layer-action="select"]',
            );
            const visibilityOn = row.querySelector(
                "[data-layer-visibility-on]",
            );
            const visibilityOff = row.querySelector(
                "[data-layer-visibility-off]",
            );
            const thumbnail = row.querySelector("[data-layer-thumbnail]");
            const name = row.querySelector("[data-layer-name]");
            const meta = row.querySelector("[data-layer-meta]");
            const selected = board.activeLayerId === layer.id;

            row.dataset.selected = String(selected);
            visibilityButton.dataset.layerId = String(layer.id);
            visibilityButton.setAttribute(
                "aria-pressed",
                String(layer.visible),
            );
            visibilityButton.setAttribute(
                "aria-label",
                `${layer.visible ? "Hide" : "Show"} ${layer.name}`,
            );
            visibilityButton.title =
                visibilityButton.getAttribute("aria-label");
            visibilityOn.hidden = !layer.visible;
            visibilityOff.hidden = layer.visible;
            selectButton.dataset.layerId = String(layer.id);
            selectButton.setAttribute("aria-pressed", String(selected));
            selectButton.setAttribute("aria-label", `Select ${layer.name}`);
            name.textContent = layer.name;
            const opacityTag =
                (layer.opacity ?? 1) < 0.99
                    ? ` · ${Math.round(layer.opacity * 100)}%`
                    : "";
            const kindTag = layer.isSticker ? "sticker" : "image";
            meta.textContent =
                layer.kind === "image"
                    ? `${Math.round(layer.width)} × ${Math.round(layer.height)} · ${kindTag}${opacityTag}`
                    : `Ink · full canvas${opacityTag}`;
            drawLayerThumbnail(thumbnail, layer);
            rows.append(row);
        }

        layerCount.textContent = String(board.layers.length).padStart(2, "0");
        mobileLayerCount.textContent = String(board.layers.length);
        if (board.layers.length === 0) {
            rows.append(
                layerEmptyTemplate.content.firstElementChild.cloneNode(true),
            );
        }
        layerList.replaceChildren(rows);
        layerList.scrollLeft = scrollLeft;
        layerList.scrollTop = scrollTop;
        if (focusedAction) {
            layerList
                .querySelector(
                    `[data-layer-action="${focusedAction.action}"][data-layer-id="${focusedAction.id}"]`,
                )
                ?.focus();
        }
    }

    function ensureAlphaProbe(layer) {
        if (!layer || layer.kind !== "image" || !layer.bitmap) return null;
        if (layer.alphaProbe) return layer.alphaProbe;
        const longest = Math.max(layer.contentWidth, layer.contentHeight);
        const scale = Math.min(1, ALPHA_PROBE_MAX_EDGE / longest);
        const width = Math.max(1, Math.round(layer.contentWidth * scale));
        const height = Math.max(1, Math.round(layer.contentHeight * scale));
        const surface = createCanvas(width, height);
        const context = surface.getContext("2d", { willReadFrequently: true });
        if (!context) return null;
        context.drawImage(layer.bitmap, 0, 0, width, height);
        const data = context.getImageData(0, 0, width, height).data;
        layer.alphaProbe = { width, height, data };
        return layer.alphaProbe;
    }

    function layerHasOpaquePixelNear(layer, point) {
        const probe = ensureAlphaProbe(layer);
        if (!probe) return true;
        const local = layerPoint(layer, point);
        const px = Math.floor((local.x / layer.contentWidth) * probe.width);
        const py = Math.floor((local.y / layer.contentHeight) * probe.height);
        const radius = layer.outlineWidth > 0 ? 4 : 2;
        for (let dy = -radius; dy <= radius; dy += 1) {
            const sy = py + dy;
            if (sy < 0 || sy >= probe.height) continue;
            for (let dx = -radius; dx <= radius; dx += 1) {
                const sx = px + dx;
                if (sx < 0 || sx >= probe.width) continue;
                if (probe.data[(sy * probe.width + sx) * 4 + 3] > 16) {
                    return true;
                }
            }
        }
        return false;
    }

    function imageAtPoint(point) {
        const board = activeBoard();
        let boundingFallback = null;
        for (let index = board.layers.length - 1; index >= 0; index -= 1) {
            const image = board.layers[index];
            if (image.kind !== "image") continue;
            if (!image.visible) continue;
            if (!pointInsideLayer(image, point)) continue;
            if (layerHasOpaquePixelNear(image, point)) return image;
            if (!boundingFallback && board.activeLayerId === image.id) {
                boundingFallback = image;
            }
        }
        return boundingFallback;
    }

    function imageHandlePoints(image) {
        const left = image.x;
        const right = image.x + image.width;
        const top = image.y;
        const bottom = image.y + image.height;
        const centreX = left + image.width / 2;
        const centreY = top + image.height / 2;
        const rotateOffset = ROTATE_HANDLE_OFFSET_CSS * displayScale();
        const radians = layerRadians(image);
        const raw = [
            { name: "nw", x: left, y: top },
            { name: "n", x: centreX, y: top },
            { name: "ne", x: right, y: top },
            { name: "e", x: right, y: centreY },
            { name: "se", x: right, y: bottom },
            { name: "s", x: centreX, y: bottom },
            { name: "sw", x: left, y: bottom },
            { name: "w", x: left, y: centreY },
            { name: "rotate", x: centreX, y: top - rotateOffset },
        ];
        return raw.map((handle) => {
            const rotated = rotatePoint(
                handle.x,
                handle.y,
                centreX,
                centreY,
                radians,
            );
            return { name: handle.name, x: rotated.x, y: rotated.y };
        });
    }

    function displayScale() {
        const rect = canvas.getBoundingClientRect();
        const base = rect.width > 0 ? canvas.width / rect.width : 1;
        return base / state.view.scale;
    }

    function imageHandleAtPoint(image, point) {
        if (!image) return null;
        const hitRadius = IMAGE_HANDLE_HIT_CSS * displayScale();
        for (const handle of imageHandlePoints(image)) {
            if (
                Math.hypot(point.x - handle.x, point.y - handle.y) <= hitRadius
            ) {
                return handle;
            }
        }
        return null;
    }

    function imageBounds(image) {
        return {
            x: image.x,
            y: image.y,
            width: image.width,
            height: image.height,
            rotation: image.rotation || 0,
        };
    }

    function clampImagePosition(image) {
        const board = activeBoard();
        image.x = Math.max(
            IMAGE_MIN_VISIBLE - image.width,
            Math.min(board.width - IMAGE_MIN_VISIBLE, image.x),
        );
        image.y = Math.max(
            IMAGE_MIN_VISIBLE - image.height,
            Math.min(board.height - IMAGE_MIN_VISIBLE, image.y),
        );
    }

    function drawImageSelection(context, image) {
        if (!image) return;
        const scale = displayScale();
        const handleSize = IMAGE_HANDLE_SIZE_CSS * scale;
        const rotateOffset = ROTATE_HANDLE_OFFSET_CSS * scale;
        const center = layerCenter(image);
        context.save();
        context.translate(center.x, center.y);
        if (image.rotation) context.rotate(layerRadians(image));
        context.strokeStyle = "#0064e6";
        context.lineWidth = Math.max(1, 1.5 * scale);
        context.strokeRect(
            -image.width / 2,
            -image.height / 2,
            image.width,
            image.height,
        );
        // Rotation stem + circular knob above top-center edge.
        context.beginPath();
        context.moveTo(0, -image.height / 2);
        context.lineTo(0, -image.height / 2 - rotateOffset);
        context.stroke();
        context.beginPath();
        context.arc(
            0,
            -image.height / 2 - rotateOffset,
            handleSize * 0.58,
            0,
            Math.PI * 2,
        );
        context.fillStyle = "#ffffff";
        context.fill();
        context.stroke();

        const localHandles = [
            [-image.width / 2, -image.height / 2],
            [0, -image.height / 2],
            [image.width / 2, -image.height / 2],
            [image.width / 2, 0],
            [image.width / 2, image.height / 2],
            [0, image.height / 2],
            [-image.width / 2, image.height / 2],
            [-image.width / 2, 0],
        ];
        for (const [hx, hy] of localHandles) {
            context.fillStyle = "#ffffff";
            context.fillRect(
                hx - handleSize / 2,
                hy - handleSize / 2,
                handleSize,
                handleSize,
            );
            context.strokeRect(
                hx - handleSize / 2,
                hy - handleSize / 2,
                handleSize,
                handleSize,
            );
        }
        context.restore();
    }

    function beginImageInteraction(event) {
        if (!state.ready || state.tool !== "select" || event.button !== 0)
            return;

        event.preventDefault();
        const board = activeBoard();
        const point = pointerPosition(event);
        const chosen = targetImage();
        const handle = imageHandleAtPoint(chosen, point);
        if (handle) {
            capturePointer(canvas, event.pointerId);
            board.selection = null;
            state.selectionRequestId += 1;
            const center = layerCenter(chosen);
            state.imageInteraction = {
                type: handle.name === "rotate" ? "rotate" : "resize",
                handle: handle.name,
                image: chosen,
                start: point,
                startAngle: Math.atan2(point.y - center.y, point.x - center.x),
                before: imageBounds(chosen),
            };
            render();
            return;
        }

        const image = imageAtPoint(point);
        if (!image) {
            board.activeLayerId = null;
            state.imageInteraction = null;
            updateControls();
            render();
            setStatus("No layer selected; Copy uses the canvas.");
            return;
        }

        capturePointer(canvas, event.pointerId);
        board.activeLayerId = image.id;
        board.selection = null;
        state.selectionRequestId += 1;
        state.imageInteraction = {
            type: "move",
            image,
            start: point,
            before: imageBounds(image),
        };
        updateControls();
        render();
        setStatus(
            `${image.name} selected. Drag to move, handles to resize/rotate, or click Cut out.`,
        );
    }

    function resizeImage(image, interaction, point, shiftKey) {
        const before = interaction.before;
        const radians = ((before.rotation || 0) * Math.PI) / 180;
        const beforeCenter = {
            x: before.x + before.width / 2,
            y: before.y + before.height / 2,
        };
        const localStart = rotatePoint(
            interaction.start.x,
            interaction.start.y,
            beforeCenter.x,
            beforeCenter.y,
            -radians,
        );
        const localPoint = rotatePoint(
            point.x,
            point.y,
            beforeCenter.x,
            beforeCenter.y,
            -radians,
        );
        const deltaX = localPoint.x - localStart.x;
        const deltaY = localPoint.y - localStart.y;
        let left = before.x;
        let right = before.x + before.width;
        let top = before.y;
        let bottom = before.y + before.height;

        if (interaction.handle.includes("w")) {
            left = Math.min(before.x + deltaX, right - IMAGE_MIN_SIZE);
        }
        if (interaction.handle.includes("e")) {
            right = Math.max(
                before.x + before.width + deltaX,
                left + IMAGE_MIN_SIZE,
            );
        }
        if (interaction.handle.includes("n")) {
            top = Math.min(before.y + deltaY, bottom - IMAGE_MIN_SIZE);
        }
        if (interaction.handle.includes("s")) {
            bottom = Math.max(
                before.y + before.height + deltaY,
                top + IMAGE_MIN_SIZE,
            );
        }

        const isCorner = interaction.handle.length === 2;
        // Corners preserve aspect ratio by default; Shift temporarily toggles lock.
        const preserveAspect = isCorner
            ? Boolean(state.selectAspectLocked) !== Boolean(shiftKey)
            : Boolean(shiftKey);

        if (preserveAspect) {
            const ratio = before.width / before.height;
            if (isCorner) {
                const widthScale = (right - left) / before.width;
                const heightScale = (bottom - top) / before.height;
                const scale =
                    Math.abs(widthScale - 1) >= Math.abs(heightScale - 1)
                        ? widthScale
                        : heightScale;
                const minimumWidth = Math.max(
                    IMAGE_MIN_SIZE,
                    IMAGE_MIN_SIZE * ratio,
                );
                const width = Math.max(minimumWidth, before.width * scale);
                const height = width / ratio;
                if (interaction.handle.includes("w")) left = right - width;
                else right = left + width;
                if (interaction.handle.includes("n")) top = bottom - height;
                else bottom = top + height;
            } else if (
                interaction.handle === "e" ||
                interaction.handle === "w"
            ) {
                const minimumWidth = Math.max(
                    IMAGE_MIN_SIZE,
                    IMAGE_MIN_SIZE * ratio,
                );
                const width = Math.max(minimumWidth, right - left);
                const height = width / ratio;
                top = beforeCenter.y - height / 2;
                bottom = top + height;
                if (interaction.handle === "w") left = right - width;
                else right = left + width;
            } else {
                const minimumHeight = Math.max(
                    IMAGE_MIN_SIZE,
                    IMAGE_MIN_SIZE / ratio,
                );
                const height = Math.max(minimumHeight, bottom - top);
                const width = height * ratio;
                left = beforeCenter.x - width / 2;
                right = left + width;
                if (interaction.handle === "n") top = bottom - height;
                else bottom = top + height;
            }
        }

        const nextWidth = right - left;
        const nextHeight = bottom - top;
        const localNextCenterX = left + nextWidth / 2;
        const localNextCenterY = top + nextHeight / 2;
        const worldCenter = rotatePoint(
            localNextCenterX,
            localNextCenterY,
            beforeCenter.x,
            beforeCenter.y,
            radians,
        );
        image.x = worldCenter.x - nextWidth / 2;
        image.y = worldCenter.y - nextHeight / 2;
        image.width = nextWidth;
        image.height = nextHeight;
    }

    function rotateImageInteraction(image, interaction, point, shiftKey) {
        const before = interaction.before;
        const center = {
            x: before.x + before.width / 2,
            y: before.y + before.height / 2,
        };
        const currentAngle = Math.atan2(point.y - center.y, point.x - center.x);
        const deltaDeg =
            ((currentAngle - interaction.startAngle) * 180) / Math.PI;
        let next = normalizeRotation((before.rotation || 0) + deltaDeg);
        if (shiftKey) {
            next = normalizeRotation(Math.round(next / 15) * 15);
        }
        image.rotation = next;
        selectRotationInput.value = String(Math.round(next));
    }

    function moveImageInteraction(event) {
        if (!state.imageInteraction) return;
        event.preventDefault();
        const interaction = state.imageInteraction;
        const point = pointerPosition(event);
        if (interaction.type === "move") {
            interaction.image.x =
                interaction.before.x + point.x - interaction.start.x;
            interaction.image.y =
                interaction.before.y + point.y - interaction.start.y;
            clampImagePosition(interaction.image);
        } else if (interaction.type === "rotate") {
            rotateImageInteraction(
                interaction.image,
                interaction,
                point,
                event.shiftKey,
            );
        } else {
            resizeImage(interaction.image, interaction, point, event.shiftKey);
        }
        render();
    }

    function finishImageInteraction(event) {
        if (!state.imageInteraction) return;
        event.preventDefault();
        const board = activeBoard();
        const interaction = state.imageInteraction;
        const after = imageBounds(interaction.image);
        const changed =
            after.x !== interaction.before.x ||
            after.y !== interaction.before.y ||
            after.width !== interaction.before.width ||
            after.height !== interaction.before.height ||
            after.rotation !== interaction.before.rotation;
        if (changed) {
            addHistory(board, {
                type: "transform-image",
                layerId: interaction.image.id,
                before: interaction.before,
            });
            setStatus(
                interaction.type === "move"
                    ? `Moved ${interaction.image.name}.`
                    : interaction.type === "rotate"
                      ? `Rotated ${interaction.image.name} to ${Math.round(interaction.image.rotation)}°.`
                      : `Resized ${interaction.image.name}.`,
            );
        }
        state.imageInteraction = null;
        updateControls();
        render();
    }

    function cancelImageInteraction() {
        if (!state.imageInteraction) return;
        Object.assign(
            state.imageInteraction.image,
            state.imageInteraction.before,
        );
        state.imageInteraction = null;
        updateControls();
        render();
    }

    function updateHoverCursor(event) {
        if (!state.ready) return;
        if (state.spacePressed) {
            canvas.style.cursor = state.panInteraction ? "grabbing" : "grab";
            return;
        }
        if (state.tool !== "select") return;
        const point = pointerPosition(event);
        const handle = imageHandleAtPoint(targetImage(), point);
        if (handle) {
            canvas.style.cursor =
                handle.name === "rotate"
                    ? "grab"
                    : IMAGE_HANDLE_CURSORS[handle.name];
        } else if (imageAtPoint(point)) {
            canvas.style.cursor = "grab";
        } else {
            canvas.style.cursor = "default";
        }
    }

    function render() {
        if (!state.ready) return;
        const context = canvas.getContext("2d");
        if (!context) return;

        const board = activeBoard();
        context.save();
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.clearRect(0, 0, canvas.width, canvas.height);
        if (
            state.view.scale !== 1 ||
            state.view.offsetX !== 0 ||
            state.view.offsetY !== 0
        ) {
            context.fillStyle = "#e7e1d3";
            context.fillRect(0, 0, canvas.width, canvas.height);
        }
        context.translate(state.view.offsetX, state.view.offsetY);
        context.scale(state.view.scale, state.view.scale);

        renderBoard(context, board);
        if (board.selection) {
            context.drawImage(
                board.selection.overlay,
                board.selection.bounds.minX,
                board.selection.bounds.minY,
            );
        }
        if (state.draftStroke) {
            const layer = layerById(board, state.draftStroke.layerId);
            if (layer?.visible) {
                drawStroke(
                    context,
                    draftStrokeOnCanvas(layer, state.draftStroke),
                );
            }
        }
        if (state.tool === "cutout") {
            drawCutoutOverlay(context);
        }
        if (state.tool === "select") {
            const selectedImage = targetImage();
            if (selectedImage?.visible)
                drawImageSelection(context, selectedImage);
        }
        context.restore();
    }

    function selectionHasPixel(mask, width, height, x, y) {
        if (x < 0 || x >= width) return false;
        if (y < 0 || y >= height) return false;
        return mask[y * width + x] !== 0;
    }

    function createSelectionOverlay(mask, width, height, bounds) {
        const overlayWidth = bounds.maxX - bounds.minX + 1;
        const overlayHeight = bounds.maxY - bounds.minY + 1;
        const overlay = createCanvas(overlayWidth, overlayHeight);
        const context = overlay.getContext("2d");
        if (!context) throw new Error("Selection overlay canvas unavailable");

        const image = context.createImageData(overlayWidth, overlayHeight);
        const data = image.data;
        for (let y = 0; y < overlayHeight; y += 1) {
            const globalY = bounds.minY + y;
            for (let x = 0; x < overlayWidth; x += 1) {
                const globalX = bounds.minX + x;
                if (!selectionHasPixel(mask, width, height, globalX, globalY))
                    continue;

                const boundary =
                    x === 0 ||
                    x === overlayWidth - 1 ||
                    y === 0 ||
                    y === overlayHeight - 1 ||
                    !selectionHasPixel(
                        mask,
                        width,
                        height,
                        globalX - 1,
                        globalY,
                    ) ||
                    !selectionHasPixel(
                        mask,
                        width,
                        height,
                        globalX + 1,
                        globalY,
                    ) ||
                    !selectionHasPixel(
                        mask,
                        width,
                        height,
                        globalX,
                        globalY - 1,
                    ) ||
                    !selectionHasPixel(
                        mask,
                        width,
                        height,
                        globalX,
                        globalY + 1,
                    );
                const offset = (y * overlayWidth + x) * 4;
                data[offset] = 0;
                data[offset + 1] = 100;
                data[offset + 2] = 230;
                data[offset + 3] = boundary ? 176 : 56;
            }
        }

        context.putImageData(image, 0, 0);
        return overlay;
    }

    function createSelection(board, mask, bounds, count) {
        const width = board.width;
        const height = board.height;
        if (mask.length !== width * height)
            throw new Error(
                "Selection mask dimensions do not match the raster",
            );
        const overlay = createSelectionOverlay(mask, width, height, bounds);
        board.selection = { mask, bounds, count, overlay };
    }

    function ensureSelectionWorker() {
        if (state.selectionWorker) return state.selectionWorker;
        const workerUrl = root.dataset.workerUrl;
        if (!workerUrl) {
            setStatus("Selection worker URL is missing.");
            return null;
        }

        try {
            const worker = new Worker(workerUrl);
            worker.addEventListener("message", handleSelectionResult);
            worker.addEventListener("error", () => {
                state.selectionRequestId += 1;
                worker.terminate();
                state.selectionWorker = null;
                setStatus(
                    "The selection worker could not load. Try refreshing the page.",
                );
            });
            state.selectionWorker = worker;
            return worker;
        } catch {
            setStatus("Could not start the selection worker in this browser.");
            return null;
        }
    }

    function handleSelectionResult(event) {
        const message = event.data;
        if (!message || message.requestId !== state.selectionRequestId) return;
        if (message.error) {
            setStatus(message.error);
            return;
        }

        const board = activeBoard();
        if (!board) return;
        if (!(message.mask instanceof ArrayBuffer)) {
            setStatus("The selection worker returned an invalid mask.");
            return;
        }

        const mask = new Uint8Array(message.mask);
        const width = board.width;
        const height = board.height;
        if (mask.length !== width * height) {
            setStatus("The selection worker returned a mismatched mask.");
            return;
        }
        if (!Number.isInteger(message.count) || message.count < 0) {
            setStatus("The selection worker returned an invalid pixel count.");
            return;
        }
        if (message.count === 0) {
            board.selection = null;
            updateControls();
            render();
            setStatus(
                "No matching pixels found. Try raising the tolerance or turning off Contiguous.",
            );
            return;
        }

        const bounds = message.bounds;
        const validBounds =
            bounds &&
            Number.isInteger(bounds.minX) &&
            Number.isInteger(bounds.minY) &&
            Number.isInteger(bounds.maxX) &&
            Number.isInteger(bounds.maxY) &&
            bounds.minX >= 0 &&
            bounds.minY >= 0 &&
            bounds.maxX >= bounds.minX &&
            bounds.maxY >= bounds.minY &&
            bounds.maxX < width &&
            bounds.maxY < height;
        if (!validBounds) {
            setStatus("The selection worker returned invalid bounds.");
            return;
        }

        createSelection(board, mask, bounds, message.count);
        updateControls();
        render();
        setStatus(
            `Selected ${message.count.toLocaleString()} pixels. Use Fill selection or click elsewhere with the wand.`,
        );
    }

    function selectAt(event) {
        if (!state.ready || state.tool !== "wand" || event.button !== 0) return;
        const worker = ensureSelectionWorker();
        if (!worker) return;

        event.preventDefault();
        const board = activeBoard();
        const point = canvasPoint(event);
        const width = board.width;
        const height = board.height;
        let imageData;
        try {
            const source = createCanvas(width, height);
            const sourceContext = source.getContext("2d", {
                willReadFrequently: true,
            });
            if (!sourceContext) throw new Error("2D canvas unavailable");
            renderBoard(sourceContext, board);
            imageData = sourceContext.getImageData(0, 0, width, height);
        } catch {
            setStatus("Could not read the canvas pixels for selection.");
            return;
        }

        const requestId = ++state.selectionRequestId;
        const tolerance = Math.round(
            (Math.max(0, Math.min(100, Number(toleranceInput.value))) * 255) /
                100,
        );
        setStatus("Selecting connected pixels…");
        try {
            worker.postMessage(
                {
                    requestId,
                    pixels: imageData.data.buffer,
                    width,
                    height,
                    seedX: point.x,
                    seedY: point.y,
                    tolerance,
                    contiguous: contiguousInput.checked,
                },
                [imageData.data.buffer],
            );
        } catch {
            state.selectionRequestId += 1;
            setStatus("Could not send pixels to the selection worker.");
        }
    }

    function evictCutoutEmbedding(imageKey) {
        if (!state.cutoutWorker || !imageKey) return;
        try {
            state.cutoutWorker.postMessage({ type: "evict", imageKey });
        } catch {}
    }

    function ensureCutoutWorker() {
        if (state.cutoutWorker) return state.cutoutWorker;
        const workerUrl = root.dataset.cutoutWorkerUrl;
        if (!workerUrl) {
            setStatus("Smart cutout worker URL is missing.");
            return null;
        }
        try {
            const worker = new Worker(workerUrl, { type: "module" });
            worker.addEventListener("message", handleCutoutWorkerMessage);
            worker.addEventListener("error", () => {
                state.cutoutWorker = null;
                setBusyIndicator(false);
                setCutoutProgress(null);
                setStatus(
                    "Smart cutout worker failed to load. Straight, Rect, and Brush cuts still work locally.",
                );
            });
            state.cutoutWorker = worker;
            return worker;
        } catch {
            setStatus(
                "Module workers are unavailable in this browser. Use Straight, Rect, or Brush cuts.",
            );
            return null;
        }
    }

    function createCutoutSession(layer) {
        return {
            layerId: layer.id,
            imageKey: layerImageKey(layer),
            width: layer.contentWidth,
            height: layer.contentHeight,
            encoded: false,
            encoding: false,
            points: [],
            box: null,
            aiMasks: null,
            hoverMasks: null,
            manualMask: null,
            hasManualEdits: false,
            inverted: false,
            finalAlpha: null,
            maskPixelCount: 0,
            maskBounds: null,
            previewOverlay: null,
            hoverOverlay: null,
            polygonPoints: [],
            polygonCursor: null,
            brushCursor: null,
            draftGesture: null,
            lastHoverAt: 0,
            undoStack: [],
        };
    }

    function ensureCutoutSessionForLayer(layer, startEncode = true) {
        if (!layer || layer.kind !== "image" || !layer.visible) {
            state.cutout = null;
            return null;
        }
        const key = layerImageKey(layer);
        if (
            !state.cutout ||
            state.cutout.layerId !== layer.id ||
            state.cutout.imageKey !== key
        ) {
            state.cutout = createCutoutSession(layer);
        }
        if (startEncode && !state.cutout.encoded && !state.cutout.encoding) {
            encodeLayerForCutout(layer);
        }
        return state.cutout;
    }

    function encodeLayerForCutout(layer) {
        const worker = ensureCutoutWorker();
        if (!worker || !layer || layer.kind !== "image" || !layer.bitmap) {
            return;
        }
        const session = state.cutout;
        if (!session || session.layerId !== layer.id) return;

        let imageData;
        try {
            const surface = createCanvas(
                layer.contentWidth,
                layer.contentHeight,
            );
            const ctx = surface.getContext("2d", { willReadFrequently: true });
            if (!ctx) throw new Error("2D canvas unavailable");
            ctx.drawImage(layer.bitmap, 0, 0);
            if (layer.inkOps > 0) ctx.drawImage(layer.ink, 0, 0);
            imageData = ctx.getImageData(
                0,
                0,
                layer.contentWidth,
                layer.contentHeight,
            );
        } catch {
            setStatus("Could not read pixels from this image layer.");
            return;
        }

        const requestId = ++state.cutoutRequestId;
        session.encoding = true;
        session.encodeRequestId = requestId;
        setBusyIndicator(true);
        if (!state.cutoutEngineLabel) {
            setCutoutProgress(6);
            setStatus(
                "Preparing local smart cutout model (downloaded once, cached in browser)…",
            );
        } else {
            setStatus(`Analyzing ${layer.name} locally…`);
        }

        try {
            worker.postMessage(
                {
                    type: "encode",
                    requestId,
                    imageKey: session.imageKey,
                    width: layer.contentWidth,
                    height: layer.contentHeight,
                    pixels: imageData.data.buffer,
                },
                [imageData.data.buffer],
            );
        } catch {
            session.encoding = false;
            setBusyIndicator(false);
            setCutoutProgress(null);
            setStatus("Could not send image to the smart cutout worker.");
        }
    }

    function requestCutoutDecode(preview = false, previewPoint = null) {
        const session = state.cutout;
        if (!session || !session.encoded) return;
        const worker = ensureCutoutWorker();
        if (!worker) return;

        const points = preview
            ? [{ x: previewPoint.x, y: previewPoint.y, label: 1 }]
            : session.points;
        const box = preview ? null : session.box;
        if (points.length === 0 && !box) {
            session.aiMasks = null;
            rebuildCutoutMask(session);
            updateControls();
            render();
            return;
        }

        const requestId = ++state.cutoutRequestId;
        if (preview) {
            session.hoverRequestId = requestId;
        } else {
            session.decodeRequestId = requestId;
            setBusyIndicator(true);
        }
        worker.postMessage({
            type: "decode",
            requestId,
            imageKey: session.imageKey,
            points,
            box,
            preview,
        });
    }

    function runAutoSubjectCutout() {
        const layer = targetImage();
        if (!layer || !layer.visible) {
            setStatus("Select a visible photo layer first.");
            return;
        }
        const session = ensureCutoutSessionForLayer(layer, false);
        if (!session) return;
        if (!session.encoded) {
            session.pendingAutoSubject = true;
            encodeLayerForCutout(layer);
            updateControls();
            return;
        }
        const worker = ensureCutoutWorker();
        if (!worker) return;
        pushCutoutUndo(session);
        const requestId = ++state.cutoutRequestId;
        session.decodeRequestId = requestId;
        session.hoverMasks = null;
        session.hoverOverlay = null;
        setBusyIndicator(true);
        setStatus("Finding main subject locally…");
        worker.postMessage({
            type: "auto-subject",
            requestId,
            imageKey: session.imageKey,
        });
        updateControls();
    }

    function handleCutoutWorkerMessage(event) {
        const message = event.data;
        if (!message || typeof message !== "object") return;

        if (message.type === "progress") {
            setCutoutProgress(message.percent);
            const mb = message.totalBytes
                ? ` (${Math.round(message.totalBytes / 1048576)} MB)`
                : "";
            setStatus(
                `Loading ${message.modelLabel || "smart cutout"}${mb} · ${message.percent}% · cached locally after first run`,
            );
            return;
        }

        if (message.type === "status") {
            if (message.modelLabel) {
                state.cutoutEngineLabel = message.modelLabel;
            }
            if (message.message) setStatus(message.message);
            updateCutoutControls();
            return;
        }

        if (message.type === "ready") {
            state.cutoutEngineLabel = message.modelLabel || "Local SAM";
            state.cutoutDevice = message.device || "";
            setCutoutProgress(null);
            updateCutoutControls();
            return;
        }

        if (message.type === "encoded") {
            setCutoutProgress(null);
            setBusyIndicator(false);
            if (message.modelLabel) {
                state.cutoutEngineLabel = message.modelLabel;
            }
            const session = state.cutout;
            if (!session || session.imageKey !== message.imageKey) return;
            session.encoded = true;
            session.encoding = false;
            if (session.pendingAutoSubject) {
                session.pendingAutoSubject = false;
                runAutoSubjectCutout();
                return;
            }
            if (session.points.length > 0 || session.box) {
                requestCutoutDecode(false);
                return;
            }
            updateControls();
            setStatus(
                message.cached
                    ? "Ready — hover & click an object, drag a box, or click Auto."
                    : `Analyzed in ${(message.elapsedMs / 1000).toFixed(1)}s (${state.cutoutEngineLabel}). Click any object or drag a box to snip.`,
            );
            return;
        }

        if (message.type === "decoded") {
            const session = state.cutout;
            if (!session || session.imageKey !== message.imageKey) return;
            if (!(message.masks instanceof ArrayBuffer)) return;
            const packed = new Uint8Array(message.masks);
            const bundle = {
                packed,
                width: message.width,
                height: message.height,
                numMasks: message.numMasks,
                scores: message.scores || [],
                areas: message.areas || [],
                scopeOrder: message.scopeOrder || [0, 1, 2],
                bestIndex: message.bestIndex || 0,
            };

            if (message.preview) {
                if (
                    message.requestId !== session.hoverRequestId ||
                    session.points.length > 0 ||
                    session.box ||
                    session.hasManualEdits
                ) {
                    return;
                }
                session.hoverMasks = bundle;
                session.hoverOverlay = buildHoverOverlay(bundle);
                render();
                return;
            }

            setBusyIndicator(false);
            if (message.requestId !== session.decodeRequestId) return;
            session.hoverMasks = null;
            session.hoverOverlay = null;
            session.aiMasks = bundle;
            if (message.autoSubject) {
                session.points = Array.isArray(message.promptPoints)
                    ? message.promptPoints
                    : [];
                session.box = Array.isArray(message.promptBox)
                    ? message.promptBox
                    : null;
            }
            rebuildCutoutMask(session);
            updateControls();
            render();
            if (session.maskPixelCount > 0) {
                setStatus(
                    `Snipped object (${session.maskBounds.width} × ${session.maskBounds.height}) in ${message.elapsedMs}ms. Press Enter to lift, or click +/- to refine.`,
                );
            } else {
                setStatus(
                    "Empty mask — click inside an object or try Part / Obj / Whole.",
                );
            }
            return;
        }

        if (message.type === "fallback-reencode") {
            const session = state.cutout;
            if (!session || session.imageKey !== message.imageKey) return;
            const layer = layerById(activeBoard(), session.layerId);
            if (!layer) return;
            session.encoded = false;
            session.encoding = false;
            setStatus("Switching local cutout engine to CPU fallback…");
            encodeLayerForCutout(layer);
            return;
        }

        if (message.type === "error") {
            setCutoutProgress(null);
            setBusyIndicator(false);
            if (state.cutout) {
                state.cutout.encoding = false;
                state.cutout.pendingAutoSubject = false;
            }
            if (!message.preview) {
                setStatus(
                    message.error ||
                        "Smart cutout failed. Straight, Rect, and Brush cuts still work.",
                );
                updateControls();
            }
        }
    }

    function selectedScopeChannel(bundle, scope) {
        if (!bundle || bundle.numMasks <= 0) return 0;
        if (scope === "part") return bundle.scopeOrder[0] ?? 0;
        if (scope === "object") {
            return (
                bundle.scopeOrder[Math.min(1, bundle.numMasks - 1)] ??
                bundle.bestIndex
            );
        }
        if (scope === "whole") {
            return bundle.scopeOrder[bundle.numMasks - 1] ?? bundle.bestIndex;
        }
        return bundle.bestIndex;
    }

    function morph1D(
        input,
        output,
        width,
        height,
        radius,
        isDilate,
        horizontal,
    ) {
        const deque = new Int32Array(Math.max(width, height));
        if (horizontal) {
            for (let y = 0; y < height; y += 1) {
                const row = y * width;
                let head = 0;
                let tail = 0;
                let right = 0;
                for (let x = 0; x < width; x += 1) {
                    const winEnd = Math.min(width - 1, x + radius);
                    while (right <= winEnd) {
                        const val = input[row + right];
                        while (
                            tail > head &&
                            (isDilate
                                ? input[row + deque[tail - 1]] <= val
                                : input[row + deque[tail - 1]] >= val)
                        ) {
                            tail -= 1;
                        }
                        deque[tail++] = right;
                        right += 1;
                    }
                    const winStart = x - radius;
                    while (head < tail && deque[head] < winStart) head += 1;
                    output[row + x] = input[row + deque[head]];
                }
            }
        } else {
            for (let x = 0; x < width; x += 1) {
                let head = 0;
                let tail = 0;
                let bottom = 0;
                for (let y = 0; y < height; y += 1) {
                    const winEnd = Math.min(height - 1, y + radius);
                    while (bottom <= winEnd) {
                        const val = input[bottom * width + x];
                        while (
                            tail > head &&
                            (isDilate
                                ? input[deque[tail - 1] * width + x] <= val
                                : input[deque[tail - 1] * width + x] >= val)
                        ) {
                            tail -= 1;
                        }
                        deque[tail++] = bottom;
                        bottom += 1;
                    }
                    const winStart = y - radius;
                    while (head < tail && deque[head] < winStart) head += 1;
                    output[y * width + x] = input[deque[head] * width + x];
                }
            }
        }
    }

    function boxBlurSeparable(input, temp, output, width, height, radius) {
        const inv = 1 / (radius * 2 + 1);
        for (let y = 0; y < height; y += 1) {
            const row = y * width;
            let sum = 0;
            for (let k = -radius; k <= radius; k += 1) {
                const sx = k < 0 ? 0 : k >= width ? width - 1 : k;
                sum += input[row + sx];
            }
            for (let x = 0; x < width; x += 1) {
                temp[row + x] = Math.round(sum * inv);
                const removeX = Math.max(0, x - radius);
                const addX = Math.min(width - 1, x + radius + 1);
                sum += input[row + addX] - input[row + removeX];
            }
        }
        for (let x = 0; x < width; x += 1) {
            let sum = 0;
            for (let k = -radius; k <= radius; k += 1) {
                const sy = k < 0 ? 0 : k >= height ? height - 1 : k;
                sum += temp[sy * width + x];
            }
            for (let y = 0; y < height; y += 1) {
                output[y * width + x] = Math.round(sum * inv);
                const removeY = Math.max(0, y - radius);
                const addY = Math.min(height - 1, y + radius + 1);
                sum += temp[addY * width + x] - temp[removeY * width + x];
            }
        }
    }

    function rebuildCutoutMask(session) {
        if (!session) return;
        const w = session.width;
        const h = session.height;
        const plane = w * h;
        const hasAi = Boolean(session.aiMasks);
        const hasManual = Boolean(session.manualMask && session.hasManualEdits);

        if (!hasAi && !hasManual && !session.inverted) {
            session.finalAlpha = null;
            session.maskPixelCount = 0;
            session.maskBounds = null;
            session.previewOverlay = null;
            return;
        }

        const alpha = new Uint8Array(plane);
        const feather = state.cutoutPrefs.feather;
        const shift = Math.round(state.cutoutPrefs.edgeShift);

        if (hasAi) {
            const channel = selectedScopeChannel(
                session.aiMasks,
                state.cutoutPrefs.scope,
            );
            const baseOffset = channel * plane;
            const packed = session.aiMasks.packed;
            // Convert packed logits (128 = boundary, +/-16 per logit unit) into crisp anti-aliased alpha.
            const ramp = feather > 0 ? 18 : 6;
            const low = 128 - ramp;
            const span = ramp * 2;
            for (let i = 0; i < plane; i += 1) {
                const v = packed[baseOffset + i];
                if (v <= low) alpha[i] = 0;
                else if (v >= low + span) alpha[i] = 255;
                else alpha[i] = Math.round(((v - low) / span) * 255);
            }
        }

        if (hasManual) {
            const manual = session.manualMask;
            for (let i = 0; i < plane; i += 1) {
                const override = manual[i];
                if (override > 0) alpha[i] = 255;
                else if (override < 0) alpha[i] = 0;
            }
        }

        if (session.inverted) {
            for (let i = 0; i < plane; i += 1) {
                alpha[i] = 255 - alpha[i];
            }
        }

        let current = alpha;
        if (shift !== 0) {
            const radius = Math.min(8, Math.abs(shift));
            const temp = new Uint8Array(plane);
            const next = new Uint8Array(plane);
            morph1D(current, temp, w, h, radius, shift > 0, true);
            morph1D(temp, next, w, h, radius, shift > 0, false);
            current = next;
        }

        if (feather > 0.25) {
            const radius = Math.max(1, Math.min(8, Math.round(feather)));
            const temp = new Uint8Array(plane);
            const blurred = new Uint8Array(plane);
            boxBlurSeparable(current, temp, blurred, w, h, radius);
            current = blurred;
        } else if (!hasAi) {
            for (let i = 0; i < plane; i += 1) {
                current[i] = current[i] >= 128 ? 255 : 0;
            }
        }

        let count = 0;
        let minX = w;
        let minY = h;
        let maxX = -1;
        let maxY = -1;
        for (let y = 0; y < h; y += 1) {
            const row = y * w;
            for (let x = 0; x < w; x += 1) {
                if (current[row + x] >= 8) {
                    count += 1;
                    if (x < minX) minX = x;
                    if (x > maxX) maxX = x;
                    if (y < minY) minY = y;
                    if (y > maxY) maxY = y;
                }
            }
        }

        session.finalAlpha = current;
        session.maskPixelCount = count;
        session.maskBounds =
            count > 0
                ? {
                      minX,
                      minY,
                      maxX,
                      maxY,
                      width: maxX - minX + 1,
                      height: maxY - minY + 1,
                  }
                : null;
        session.previewOverlay = buildCutoutPreviewOverlay(current, w, h);
    }

    function buildCutoutPreviewOverlay(alpha, width, height) {
        const surface = createCanvas(width, height);
        const context = surface.getContext("2d");
        if (!context) return null;
        const imageData = context.createImageData(width, height);
        const data = imageData.data;

        for (let y = 0; y < height; y += 1) {
            const row = y * width;
            for (let x = 0; x < width; x += 1) {
                const idx = row + x;
                const a = alpha[idx];
                const offset = idx * 4;
                if (a >= 128) {
                    const isEdge =
                        x === 0 ||
                        x === width - 1 ||
                        y === 0 ||
                        y === height - 1 ||
                        alpha[idx - 1] < 128 ||
                        alpha[idx + 1] < 128 ||
                        alpha[idx - width] < 128 ||
                        alpha[idx + width] < 128;
                    if (isEdge) {
                        data[offset] = 0;
                        data[offset + 1] = 100;
                        data[offset + 2] = 230;
                        data[offset + 3] = 240;
                    }
                } else {
                    // Dim unselected regions so the extracted subject pops cleanly.
                    data[offset] = 20;
                    data[offset + 1] = 20;
                    data[offset + 2] = 19;
                    data[offset + 3] = Math.round(((128 - a) / 128) * 124);
                }
            }
        }
        context.putImageData(imageData, 0, 0);

        const outlinePx = Math.max(
            0,
            Math.min(24, Math.round(state.cutoutPrefs.outlineWidth || 0)),
        );
        if (outlinePx > 0) {
            // Preview the die-cut sticker outline live around the active mask.
            const sil = createCanvas(width, height);
            const silCtx = sil.getContext("2d");
            if (silCtx) {
                const silData = silCtx.createImageData(width, height);
                const sd = silData.data;
                const rgb = hexToRgb(state.cutoutPrefs.outlineColor) || [
                    255, 255, 255,
                ];
                for (let i = 0; i < width * height; i += 1) {
                    if (alpha[i] >= 128) {
                        const off = i * 4;
                        sd[off] = rgb[0];
                        sd[off + 1] = rgb[1];
                        sd[off + 2] = rgb[2];
                        sd[off + 3] = 255;
                    }
                }
                silCtx.putImageData(silData, 0, 0);

                const ring = createCanvas(width, height);
                const ringCtx = ring.getContext("2d");
                if (ringCtx) {
                    const steps = Math.max(14, Math.ceil(outlinePx * 2));
                    for (let i = 0; i < steps; i += 1) {
                        const angle = (i / steps) * Math.PI * 2;
                        ringCtx.drawImage(
                            sil,
                            Math.cos(angle) * outlinePx,
                            Math.sin(angle) * outlinePx,
                        );
                    }
                    ringCtx.globalCompositeOperation = "destination-out";
                    ringCtx.drawImage(sil, 0, 0);
                    context.drawImage(ring, 0, 0);
                }
            }
        }
        return surface;
    }

    function hexToRgb(value) {
        const normalized = normalizeHex(value || "");
        if (!normalized) return null;
        const packed = Number.parseInt(normalized.slice(1), 16);
        return [(packed >> 16) & 255, (packed >> 8) & 255, packed & 255];
    }

    function buildHoverOverlay(bundle) {
        const w = bundle.width;
        const h = bundle.height;
        const plane = w * h;
        const channel = selectedScopeChannel(bundle, state.cutoutPrefs.scope);
        const baseOffset = channel * plane;
        const packed = bundle.packed;
        const surface = createCanvas(w, h);
        const context = surface.getContext("2d");
        if (!context) return null;
        const imageData = context.createImageData(w, h);
        const data = imageData.data;

        for (let y = 0; y < h; y += 1) {
            const row = y * w;
            for (let x = 0; x < w; x += 1) {
                const idx = row + x;
                if (packed[baseOffset + idx] <= 128) continue;
                const isEdge =
                    x === 0 ||
                    x === w - 1 ||
                    y === 0 ||
                    y === h - 1 ||
                    packed[baseOffset + idx - 1] <= 128 ||
                    packed[baseOffset + idx + 1] <= 128 ||
                    packed[baseOffset + idx - w] <= 128 ||
                    packed[baseOffset + idx + w] <= 128;
                const offset = idx * 4;
                data[offset] = 0;
                data[offset + 1] = 100;
                data[offset + 2] = 230;
                data[offset + 3] = isEdge ? 225 : 64;
            }
        }
        context.putImageData(imageData, 0, 0);
        return surface;
    }

    function ensureManualMask(session) {
        if (!session.manualMask) {
            session.manualMask = new Int8Array(session.width * session.height);
        }
        return session.manualMask;
    }

    function pushCutoutUndo(session) {
        if (!session) return;
        const snapshot = {
            points: session.points.map((point) => ({ ...point })),
            box: session.box ? [...session.box] : null,
            manualMask: session.manualMask
                ? new Int8Array(session.manualMask)
                : null,
            hasManualEdits: session.hasManualEdits,
            inverted: session.inverted,
        };
        session.undoStack.push(snapshot);
        if (session.undoStack.length > CUTOUT_UNDO_MAX) {
            session.undoStack.shift();
        }
    }

    function undoCutoutStep() {
        const session = state.cutout;
        if (!session) return;
        if (session.polygonPoints.length > 0) {
            session.polygonPoints.pop();
            updateControls();
            render();
            return;
        }
        const prev = session.undoStack.pop();
        if (!prev) return;
        const aiChanged =
            JSON.stringify(prev.points) !== JSON.stringify(session.points) ||
            JSON.stringify(prev.box) !== JSON.stringify(session.box);
        session.points = prev.points;
        session.box = prev.box;
        session.manualMask = prev.manualMask;
        session.hasManualEdits = prev.hasManualEdits;
        session.inverted = prev.inverted;
        if (aiChanged) {
            if (session.points.length > 0 || session.box) {
                requestCutoutDecode(false);
            } else {
                session.aiMasks = null;
                rebuildCutoutMask(session);
            }
        } else {
            rebuildCutoutMask(session);
        }
        updateControls();
        render();
        setStatus("Undid last cutout step.");
    }

    function resetCutoutMask(keepMessage = false) {
        const session = state.cutout;
        if (!session) return;
        session.points = [];
        session.box = null;
        session.aiMasks = null;
        session.hoverMasks = null;
        session.hoverOverlay = null;
        session.manualMask = null;
        session.hasManualEdits = false;
        session.inverted = false;
        session.finalAlpha = null;
        session.maskPixelCount = 0;
        session.maskBounds = null;
        session.previewOverlay = null;
        session.polygonPoints = [];
        session.polygonCursor = null;
        session.draftGesture = null;
        session.undoStack = [];
        updateControls();
        render();
        if (!keepMessage) setStatus("Cutout cleared. Click or trace to snip.");
    }

    function paintManualCircle(manual, width, height, cx, cy, radius, value) {
        const minX = Math.max(0, Math.floor(cx - radius));
        const maxX = Math.min(width - 1, Math.ceil(cx + radius));
        const minY = Math.max(0, Math.floor(cy - radius));
        const maxY = Math.min(height - 1, Math.ceil(cy + radius));
        const r2 = radius * radius;
        for (let y = minY; y <= maxY; y += 1) {
            const dy = y - cy;
            const row = y * width;
            for (let x = minX; x <= maxX; x += 1) {
                const dx = x - cx;
                if (dx * dx + dy * dy <= r2) {
                    manual[row + x] = value;
                }
            }
        }
    }

    function paintManualSegment(session, from, to, radius, value) {
        const manual = ensureManualMask(session);
        const dist = Math.hypot(to.x - from.x, to.y - from.y);
        const steps = Math.max(1, Math.ceil(dist / Math.max(1, radius * 0.35)));
        for (let step = 0; step <= steps; step += 1) {
            const t = step / steps;
            paintManualCircle(
                manual,
                session.width,
                session.height,
                from.x + (to.x - from.x) * t,
                from.y + (to.y - from.y) * t,
                radius,
                value,
            );
        }
        session.hasManualEdits = true;
    }

    function rasterizePolygonToManualMask(session, points, value) {
        if (points.length < 3) return;
        const surface = createCanvas(session.width, session.height);
        const ctx = surface.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i += 1) {
            ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.closePath();
        ctx.fill();
        const data = ctx.getImageData(0, 0, session.width, session.height).data;
        const manual = ensureManualMask(session);
        const plane = session.width * session.height;
        for (let i = 0; i < plane; i += 1) {
            if (data[i * 4 + 3] >= 128) manual[i] = value;
        }
        session.hasManualEdits = true;
    }

    function applyRectToManualMask(session, x1, y1, x2, y2, value) {
        const minX = Math.max(0, Math.floor(Math.min(x1, x2)));
        const maxX = Math.min(session.width - 1, Math.ceil(Math.max(x1, x2)));
        const minY = Math.max(0, Math.floor(Math.min(y1, y2)));
        const maxY = Math.min(session.height - 1, Math.ceil(Math.max(y1, y2)));
        if (maxX <= minX || maxY <= minY) return;
        const manual = ensureManualMask(session);
        for (let y = minY; y <= maxY; y += 1) {
            const row = y * session.width;
            for (let x = minX; x <= maxX; x += 1) {
                manual[row + x] = value;
            }
        }
        session.hasManualEdits = true;
    }

    function commitPolygonCut(subtract = false) {
        const session = state.cutout;
        if (!session || session.polygonPoints.length < 3) return false;
        pushCutoutUndo(session);
        const polarityValue =
            subtract || state.cutoutPrefs.polarity === "sub" ? -1 : 1;
        rasterizePolygonToManualMask(
            session,
            session.polygonPoints,
            polarityValue,
        );
        session.polygonPoints = [];
        session.polygonCursor = null;
        rebuildCutoutMask(session);
        updateControls();
        render();
        setStatus(
            polarityValue > 0
                ? "Straight-edge region added. Press Enter to lift sticker or keep refining."
                : "Straight-edge region cut away from mask.",
        );
        return true;
    }

    function clampLocalToLayer(layer, local) {
        return {
            x: Math.max(0, Math.min(layer.contentWidth - 1, local.x)),
            y: Math.max(0, Math.min(layer.contentHeight - 1, local.y)),
        };
    }

    function findPinNear(session, layer, boardPoint) {
        const hitRadius = 14 * displayScale();
        for (let index = session.points.length - 1; index >= 0; index -= 1) {
            const pinBoard = layerPointOnCanvas(layer, session.points[index]);
            if (
                Math.hypot(
                    boardPoint.x - pinBoard.x,
                    boardPoint.y - pinBoard.y,
                ) <= hitRadius
            ) {
                return index;
            }
        }
        return -1;
    }

    function beginCutoutInteraction(event) {
        if (!state.ready || state.tool !== "cutout") return;
        if (event.button !== 0 && event.button !== 2) return;
        event.preventDefault();

        const board = activeBoard();
        const point = pointerPosition(event);
        let layer = targetImage();
        if (!layer || !layer.visible) {
            const hit = imageAtPoint(point);
            if (hit) {
                board.activeLayerId = hit.id;
                layer = hit;
            }
        }
        if (!layer || layer.kind !== "image" || !layer.visible) {
            setStatus("Paste or select a visible photo layer to cut out.");
            return;
        }

        const session = ensureCutoutSessionForLayer(
            layer,
            state.cutoutPrefs.mode === "sniper",
        );
        if (!session) return;

        const isAltSub = event.button === 2 || event.altKey;
        const polaritySub = isAltSub
            ? true
            : state.cutoutPrefs.polarity === "sub";
        const mode = state.cutoutPrefs.mode;

        if (mode === "polygon") {
            const local = clampLocalToLayer(layer, layerPoint(layer, point));
            if (session.polygonPoints.length >= 3) {
                const firstBoard = layerPointOnCanvas(
                    layer,
                    session.polygonPoints[0],
                );
                if (
                    Math.hypot(
                        point.x - firstBoard.x,
                        point.y - firstBoard.y,
                    ) <=
                    16 * displayScale()
                ) {
                    commitPolygonCut(isAltSub);
                    return;
                }
            }
            if (event.button === 2 && session.polygonPoints.length >= 3) {
                commitPolygonCut(false);
                return;
            }
            session.polygonPoints.push(local);
            session.polygonCursor = local;
            updateControls();
            render();
            setStatus(
                session.polygonPoints.length < 3
                    ? `Straight cut: corner ${session.polygonPoints.length} placed. Click more corners.`
                    : "Straight cut: click first corner, double-click, or press Enter to close.",
            );
            return;
        }

        if (!pointInsideLayer(layer, point) && mode === "sniper") {
            const hitOther = imageAtPoint(point);
            if (hitOther && hitOther.id !== layer.id) {
                board.activeLayerId = hitOther.id;
                ensureCutoutSessionForLayer(hitOther, true);
                updateControls();
                render();
                setStatus(`Switched cutout target to ${hitOther.name}.`);
            }
            return;
        }

        const local = clampLocalToLayer(layer, layerPoint(layer, point));

        if (mode === "sniper") {
            const existingPin = findPinNear(session, layer, point);
            if (existingPin >= 0 && event.button === 0 && !event.altKey) {
                pushCutoutUndo(session);
                session.points.splice(existingPin, 1);
                requestCutoutDecode(false);
                updateControls();
                render();
                setStatus("Removed pin.");
                return;
            }
            capturePointer(canvas, event.pointerId);
            session.draftGesture = {
                type: "sniper",
                startBoard: point,
                startLocal: local,
                currentLocal: local,
                label: polaritySub ? 0 : 1,
                dragged: false,
            };
            render();
            return;
        }

        if (mode === "rect") {
            capturePointer(canvas, event.pointerId);
            session.draftGesture = {
                type: "rect",
                startLocal: local,
                currentLocal: local,
                value: polaritySub ? -1 : 1,
            };
            render();
            return;
        }

        if (mode === "brush") {
            capturePointer(canvas, event.pointerId);
            pushCutoutUndo(session);
            const radius = Math.max(
                2,
                (state.cutoutPrefs.brushSize * layer.contentWidth) /
                    layer.width,
            );
            const value = polaritySub ? -1 : 1;
            paintManualSegment(session, local, local, radius, value);
            session.draftGesture = {
                type: "brush",
                lastLocal: local,
                radius,
                value,
            };
            session.brushCursor = local;
            rebuildCutoutMask(session);
            render();
        }
    }

    function moveCutoutInteraction(event) {
        const session = state.cutout;
        const layer = session
            ? layerById(activeBoard(), session.layerId)
            : targetImage();
        if (!session || !layer) return;

        const point = pointerPosition(event);
        const local = clampLocalToLayer(layer, layerPoint(layer, point));

        if (state.cutoutPrefs.mode === "brush") {
            session.brushCursor = pointInsideLayer(layer, point) ? local : null;
        } else {
            session.brushCursor = null;
        }

        if (
            state.cutoutPrefs.mode === "polygon" &&
            session.polygonPoints.length > 0
        ) {
            session.polygonCursor = local;
            render();
            return;
        }

        const gesture = session.draftGesture;
        if (gesture) {
            event.preventDefault();
            if (gesture.type === "sniper") {
                gesture.currentLocal = local;
                if (
                    Math.hypot(
                        point.x - gesture.startBoard.x,
                        point.y - gesture.startBoard.y,
                    ) >
                    8 * displayScale()
                ) {
                    gesture.dragged = true;
                }
                render();
                return;
            }
            if (gesture.type === "rect") {
                gesture.currentLocal = local;
                render();
                return;
            }
            if (gesture.type === "brush") {
                paintManualSegment(
                    session,
                    gesture.lastLocal,
                    local,
                    gesture.radius,
                    gesture.value,
                );
                gesture.lastLocal = local;
                rebuildCutoutMask(session);
                render();
                return;
            }
        }

        // Live hover preview in Sniper mode on mouse pointers before any pins are placed.
        if (
            state.cutoutPrefs.mode === "sniper" &&
            state.cutoutPrefs.liveHover &&
            event.pointerType === "mouse" &&
            session.encoded &&
            session.points.length === 0 &&
            !session.box &&
            !session.hasManualEdits
        ) {
            if (!pointInsideLayer(layer, point)) {
                if (session.hoverOverlay) {
                    session.hoverOverlay = null;
                    session.hoverMasks = null;
                    render();
                }
                return;
            }
            const now = performance.now();
            if (now - session.lastHoverAt >= HOVER_DECODE_INTERVAL_MS) {
                session.lastHoverAt = now;
                requestCutoutDecode(true, {
                    x: Math.round(local.x),
                    y: Math.round(local.y),
                });
            }
        } else if (state.cutoutPrefs.mode === "brush") {
            render();
        }
    }

    function finishCutoutInteraction(event) {
        const session = state.cutout;
        if (!session || !session.draftGesture) return;
        event.preventDefault();
        const gesture = session.draftGesture;
        session.draftGesture = null;

        if (gesture.type === "sniper") {
            if (!session.encoded) {
                const layer = layerById(activeBoard(), session.layerId);
                if (layer && !session.encoding) encodeLayerForCutout(layer);
            }
            pushCutoutUndo(session);
            if (gesture.dragged) {
                const x1 = Math.round(
                    Math.min(gesture.startLocal.x, gesture.currentLocal.x),
                );
                const y1 = Math.round(
                    Math.min(gesture.startLocal.y, gesture.currentLocal.y),
                );
                const x2 = Math.round(
                    Math.max(gesture.startLocal.x, gesture.currentLocal.x),
                );
                const y2 = Math.round(
                    Math.max(gesture.startLocal.y, gesture.currentLocal.y),
                );
                if (x2 - x1 >= 6 && y2 - y1 >= 6) {
                    session.box = [x1, y1, x2, y2];
                    if (!event.shiftKey) session.points = [];
                    if (session.encoded) requestCutoutDecode(false);
                }
            } else {
                session.points.push({
                    x: Math.round(gesture.startLocal.x),
                    y: Math.round(gesture.startLocal.y),
                    label: gesture.label,
                });
                if (session.encoded) requestCutoutDecode(false);
            }
            updateControls();
            render();
            return;
        }

        if (gesture.type === "rect") {
            const w = Math.abs(gesture.currentLocal.x - gesture.startLocal.x);
            const h = Math.abs(gesture.currentLocal.y - gesture.startLocal.y);
            if (w >= 4 && h >= 4) {
                pushCutoutUndo(session);
                applyRectToManualMask(
                    session,
                    gesture.startLocal.x,
                    gesture.startLocal.y,
                    gesture.currentLocal.x,
                    gesture.currentLocal.y,
                    gesture.value,
                );
                rebuildCutoutMask(session);
                setStatus(
                    gesture.value > 0
                        ? "Rectangle added to cutout. Press Enter to lift."
                        : "Rectangle subtracted from cutout.",
                );
            }
            updateControls();
            render();
            return;
        }

        if (gesture.type === "brush") {
            updateControls();
            render();
        }
    }

    function drawCutoutOverlay(context) {
        const session = state.cutout;
        if (!session) return;
        const layer = layerById(activeBoard(), session.layerId);
        if (!layer || !layer.visible) return;

        const scale = displayScale();
        const center = layerCenter(layer);

        // Draw mask or hover overlay in the layer's exact transformed frame.
        const overlay = session.previewOverlay || session.hoverOverlay;
        context.save();
        context.translate(center.x, center.y);
        if (layer.rotation) context.rotate(layerRadians(layer));
        context.scale(layer.flipX ? -1 : 1, layer.flipY ? -1 : 1);
        if (overlay) {
            context.drawImage(
                overlay,
                -layer.width / 2,
                -layer.height / 2,
                layer.width,
                layer.height,
            );
        }
        // Subtle dashed border showing active cutout target bounds.
        context.strokeStyle = "rgba(0, 100, 230, 0.55)";
        context.lineWidth = Math.max(1, scale);
        context.setLineDash([6 * scale, 4 * scale]);
        context.strokeRect(
            -layer.width / 2,
            -layer.height / 2,
            layer.width,
            layer.height,
        );
        context.setLineDash([]);
        context.restore();

        // Active AI box or in-progress box / rect drag.
        const drawBoxLocal = (x1, y1, x2, y2, strokeColor) => {
            const corners = [
                layerPointOnCanvas(layer, { x: x1, y: y1 }),
                layerPointOnCanvas(layer, { x: x2, y: y1 }),
                layerPointOnCanvas(layer, { x: x2, y: y2 }),
                layerPointOnCanvas(layer, { x: x1, y: y2 }),
            ];
            context.save();
            context.beginPath();
            context.moveTo(corners[0].x, corners[0].y);
            for (let i = 1; i < 4; i += 1) {
                context.lineTo(corners[i].x, corners[i].y);
            }
            context.closePath();
            context.strokeStyle = strokeColor;
            context.lineWidth = Math.max(1.5, 2 * scale);
            context.setLineDash([5 * scale, 4 * scale]);
            context.stroke();
            context.restore();
        };

        if (session.box) {
            drawBoxLocal(
                session.box[0],
                session.box[1],
                session.box[2],
                session.box[3],
                "#0064e6",
            );
        }
        if (
            session.draftGesture &&
            ((session.draftGesture.type === "sniper" &&
                session.draftGesture.dragged) ||
                session.draftGesture.type === "rect")
        ) {
            const g = session.draftGesture;
            const color =
                g.type === "rect" && g.value < 0 ? "#f96b06" : "#0064e6";
            drawBoxLocal(
                g.startLocal.x,
                g.startLocal.y,
                g.currentLocal.x,
                g.currentLocal.y,
                color,
            );
        }

        // In-progress straight-edge polygon path.
        if (session.polygonPoints.length > 0) {
            const pts = session.polygonPoints.map((pt) =>
                layerPointOnCanvas(layer, pt),
            );
            context.save();
            context.beginPath();
            context.moveTo(pts[0].x, pts[0].y);
            for (let i = 1; i < pts.length; i += 1) {
                context.lineTo(pts[i].x, pts[i].y);
            }
            if (session.polygonCursor) {
                const cursorBoard = layerPointOnCanvas(
                    layer,
                    session.polygonCursor,
                );
                context.lineTo(cursorBoard.x, cursorBoard.y);
            }
            context.strokeStyle =
                state.cutoutPrefs.polarity === "sub" ? "#f96b06" : "#0064e6";
            context.lineWidth = Math.max(1.5, 2 * scale);
            context.stroke();

            const vertexRadius = 4.5 * scale;
            for (let i = 0; i < pts.length; i += 1) {
                context.fillStyle = i === 0 ? "#fab505" : "#ffffff";
                context.strokeStyle = "#141413";
                context.lineWidth = Math.max(1, 1.5 * scale);
                context.fillRect(
                    pts[i].x - vertexRadius,
                    pts[i].y - vertexRadius,
                    vertexRadius * 2,
                    vertexRadius * 2,
                );
                context.strokeRect(
                    pts[i].x - vertexRadius,
                    pts[i].y - vertexRadius,
                    vertexRadius * 2,
                    vertexRadius * 2,
                );
            }
            context.restore();
        }

        // Sniper pins (+ include in blue, - exclude in orange).
        const pinRadius = 7 * scale;
        for (const pin of session.points) {
            const pt = layerPointOnCanvas(layer, pin);
            context.save();
            context.beginPath();
            context.arc(pt.x, pt.y, pinRadius, 0, Math.PI * 2);
            context.fillStyle = pin.label ? "#0064e6" : "#f96b06";
            context.fill();
            context.lineWidth = Math.max(1.5, 2 * scale);
            context.strokeStyle = "#ffffff";
            context.stroke();

            const arm = pinRadius * 0.48;
            context.beginPath();
            context.moveTo(pt.x - arm, pt.y);
            context.lineTo(pt.x + arm, pt.y);
            if (pin.label) {
                context.moveTo(pt.x, pt.y - arm);
                context.lineTo(pt.x, pt.y + arm);
            }
            context.lineWidth = Math.max(1.5, 1.75 * scale);
            context.strokeStyle = "#ffffff";
            context.stroke();
            context.restore();
        }

        // Brush cursor ring.
        if (state.cutoutPrefs.mode === "brush" && session.brushCursor) {
            const pt = layerPointOnCanvas(layer, session.brushCursor);
            const r = state.cutoutPrefs.brushSize;
            context.save();
            context.beginPath();
            context.arc(pt.x, pt.y, r, 0, Math.PI * 2);
            context.strokeStyle =
                state.cutoutPrefs.polarity === "sub" ? "#f96b06" : "#0064e6";
            context.lineWidth = Math.max(1.5, 1.5 * scale);
            context.stroke();
            context.restore();
        }
    }

    async function extractCutoutCanvas(layer, session, applyStyle = false) {
        if (!layer || !session || !session.finalAlpha || !session.maskBounds) {
            return null;
        }
        const { minX, minY, width: cropW, height: cropH } = session.maskBounds;
        const w = session.width;
        const alpha = session.finalAlpha;

        const source = createCanvas(cropW, cropH);
        const sourceCtx = source.getContext("2d", { willReadFrequently: true });
        if (!sourceCtx) throw new Error("2D canvas unavailable");
        sourceCtx.drawImage(layer.bitmap, -minX, -minY);
        if (layer.inkOps > 0) sourceCtx.drawImage(layer.ink, -minX, -minY);

        const imageData = sourceCtx.getImageData(0, 0, cropW, cropH);
        const pixels = imageData.data;
        for (let y = 0; y < cropH; y += 1) {
            const srcRow = (minY + y) * w + minX;
            const dstRow = y * cropW;
            for (let x = 0; x < cropW; x += 1) {
                const m = alpha[srcRow + x];
                const offset = (dstRow + x) * 4 + 3;
                pixels[offset] = Math.round((pixels[offset] * m) / 255);
            }
        }
        sourceCtx.putImageData(imageData, 0, 0);

        const localCenter = {
            x: minX + cropW / 2,
            y: minY + cropH / 2,
        };
        const worldCenter = layerPointOnCanvas(layer, localCenter);
        const outWidth = (cropW / layer.contentWidth) * layer.width;
        const outHeight = (cropH / layer.contentHeight) * layer.height;
        const placement = {
            x: worldCenter.x - outWidth / 2,
            y: worldCenter.y - outHeight / 2,
            width: outWidth,
            height: outHeight,
        };

        if (!applyStyle) {
            return { surface: source, width: cropW, height: cropH, placement };
        }

        const bitmap = await createImageBitmap(source);
        try {
            const tempLayer = {
                kind: "image",
                bitmap,
                bitmapVersion: 1,
                ink: createInkSurface(cropW, cropH).surface,
                inkOps: 0,
                contentWidth: cropW,
                contentHeight: cropH,
                outlineWidth: state.cutoutPrefs.outlineWidth,
                outlineColor: state.cutoutPrefs.outlineColor,
                shadow: state.cutoutPrefs.shadow,
                styledCache: null,
            };
            const styled = buildStyledLayerSurface(tempLayer);
            if (styled) {
                return {
                    surface: styled.surface,
                    width: styled.surface.width,
                    height: styled.surface.height,
                    placement,
                };
            }
            return { surface: source, width: cropW, height: cropH, placement };
        } finally {
            bitmap.close();
        }
    }

    async function liftCutoutAsSticker() {
        const board = activeBoard();
        const session = state.cutout;
        const layer = session ? layerById(board, session.layerId) : null;
        if (!layer || !cutoutHasActiveMask()) {
            setStatus("Snip an object first before lifting a sticker.");
            return;
        }
        try {
            const extracted = await extractCutoutCanvas(layer, session, false);
            if (!extracted) return;
            const bitmap = await createImageBitmap(extracted.surface);
            const sticker = createImageLayer(
                board,
                bitmap,
                extracted.placement,
                {
                    isSticker: true,
                    rotation: layer.rotation,
                    opacity: layer.opacity,
                    flipX: layer.flipX,
                    flipY: layer.flipY,
                    outlineWidth: state.cutoutPrefs.outlineWidth,
                    outlineColor: state.cutoutPrefs.outlineColor,
                    shadow: state.cutoutPrefs.shadow,
                },
            );
            const insertIndex = board.layers.indexOf(layer) + 1;
            board.layers.splice(insertIndex, 0, sticker);
            addHistory(board, {
                type: "add-images",
                layers: [sticker],
                previousActiveLayerId: layer.id,
                bytes: sticker.contentWidth * sticker.contentHeight * 4,
            });
            // Keep Cutout active on the source photo so extracting multiple stickers is zero-friction.
            resetCutoutMask(true);
            updateControls();
            render();
            setStatus(
                `Lifted ${sticker.name} (${sticker.contentWidth} × ${sticker.contentHeight}). Click another object to keep snipping, or press V to arrange.`,
            );
        } catch {
            setStatus("Could not lift sticker from this selection.");
        }
    }

    function pushLayerBitmapHistory(board, layer, beforeInk) {
        addHistory(board, {
            type: "replace-layer-bitmap",
            layerId: layer.id,
            beforeBitmap: layer.bitmap,
            beforeInk,
            beforeInkOps: layer.inkOps,
            beforeState: {
                x: layer.x,
                y: layer.y,
                width: layer.width,
                height: layer.height,
                contentWidth: layer.contentWidth,
                contentHeight: layer.contentHeight,
                outlineWidth: layer.outlineWidth,
                outlineColor: layer.outlineColor,
                shadow: layer.shadow,
                isSticker: layer.isSticker,
            },
            bytes:
                layer.contentWidth * layer.contentHeight * 4 +
                beforeInk.data.length,
        });
    }

    async function keepCutoutInPlace() {
        const board = activeBoard();
        const session = state.cutout;
        const layer = session ? layerById(board, session.layerId) : null;
        if (!layer || !cutoutHasActiveMask()) {
            setStatus("Snip an object first.");
            return;
        }
        try {
            const extracted = await extractCutoutCanvas(layer, session, false);
            if (!extracted) return;
            const nextBitmap = await createImageBitmap(extracted.surface);
            const beforeInk = layer.inkContext.getImageData(
                0,
                0,
                layer.contentWidth,
                layer.contentHeight,
            );
            const oldKey = layerImageKey(layer);
            pushLayerBitmapHistory(board, layer, beforeInk);

            const freshInk = createInkSurface(
                nextBitmap.width,
                nextBitmap.height,
            );
            layer.bitmap = nextBitmap;
            layer.bitmapVersion += 1;
            layer.x = extracted.placement.x;
            layer.y = extracted.placement.y;
            layer.width = extracted.placement.width;
            layer.height = extracted.placement.height;
            layer.contentWidth = nextBitmap.width;
            layer.contentHeight = nextBitmap.height;
            layer.ink = freshInk.surface;
            layer.inkContext = freshInk.context;
            layer.inkOps = 0;
            layer.outlineWidth = state.cutoutPrefs.outlineWidth;
            layer.outlineColor = state.cutoutPrefs.outlineColor;
            layer.shadow = state.cutoutPrefs.shadow;
            layer.isSticker = true;
            invalidateLayerCaches(layer);
            evictCutoutEmbedding(oldKey);

            state.cutout = null;
            state.tool = "select";
            board.activeLayerId = layer.id;
            resetView();
            updateControls();
            render();
            setStatus(
                `Removed background on ${layer.name} (${nextBitmap.width} × ${nextBitmap.height}). Drag to move or rotate.`,
            );
        } catch {
            setStatus("Could not replace layer with cutout.");
        }
    }

    async function eraseCutoutFromLayer() {
        const board = activeBoard();
        const session = state.cutout;
        const layer = session ? layerById(board, session.layerId) : null;
        if (!layer || !cutoutHasActiveMask()) {
            setStatus("Snip a region first to erase it.");
            return;
        }
        try {
            const w = layer.contentWidth;
            const h = layer.contentHeight;
            const alpha = session.finalAlpha;
            const surface = createCanvas(w, h);
            const ctx = surface.getContext("2d", { willReadFrequently: true });
            if (!ctx) throw new Error("2D canvas unavailable");
            ctx.drawImage(layer.bitmap, 0, 0);
            if (layer.inkOps > 0) ctx.drawImage(layer.ink, 0, 0);
            const imageData = ctx.getImageData(0, 0, w, h);
            const pixels = imageData.data;
            for (let i = 0; i < w * h; i += 1) {
                const keep = 255 - alpha[i];
                const offset = i * 4 + 3;
                pixels[offset] = Math.round((pixels[offset] * keep) / 255);
            }
            ctx.putImageData(imageData, 0, 0);
            const nextBitmap = await createImageBitmap(surface);
            const beforeInk = layer.inkContext.getImageData(0, 0, w, h);
            const oldKey = layerImageKey(layer);
            pushLayerBitmapHistory(board, layer, beforeInk);

            const freshInk = createInkSurface(w, h);
            layer.bitmap = nextBitmap;
            layer.bitmapVersion += 1;
            layer.ink = freshInk.surface;
            layer.inkContext = freshInk.context;
            layer.inkOps = 0;
            invalidateLayerCaches(layer);
            evictCutoutEmbedding(oldKey);

            state.cutout = createCutoutSession(layer);
            encodeLayerForCutout(layer);
            updateControls();
            render();
            setStatus(`Erased selection from ${layer.name}.`);
        } catch {
            setStatus("Could not erase the selected area.");
        }
    }

    async function saveSurfaceToStickerTray(surface, name) {
        const blob = await surfaceBlob(surface);
        const previewBitmap = await createImageBitmap(blob);
        const record = {
            id: `stk-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name,
            width: surface.width,
            height: surface.height,
            blob,
            createdAt: Date.now(),
        };
        try {
            await writeStickerRecord(record);
        } catch {
            previewBitmap.close();
            setStatus("Could not save sticker to local browser storage.");
            return null;
        }
        state.stickers.unshift({ ...record, previewBitmap });
        while (state.stickers.length > STICKERS_MAX) {
            const removed = state.stickers.pop();
            removed.previewBitmap?.close();
            void deleteStickerRecord(removed.id).catch(() => {});
        }
        renderStickerPanel();
        updateControls();
        return record;
    }

    async function saveCutoutToStickerTray() {
        const session = state.cutout;
        const layer = session
            ? layerById(activeBoard(), session.layerId)
            : null;
        if (!layer || !cutoutHasActiveMask()) {
            setStatus("Snip an object first to save it to your sticker tray.");
            return;
        }
        try {
            const extracted = await extractCutoutCanvas(layer, session, true);
            if (!extracted) return;
            const board = activeBoard();
            const record = await saveSurfaceToStickerTray(
                extracted.surface,
                `Sticker ${board.nextStickerNumber++}`,
            );
            if (record) {
                setDockTab("stickers");
                setStatus(
                    `Saved ${record.name} (${record.width} × ${record.height}) to your local sticker tray.`,
                );
            }
        } catch {
            setStatus("Could not save sticker.");
        }
    }

    async function saveActiveLayerToStickerTray() {
        const layer = targetImage();
        if (!layer || !layer.visible) {
            setStatus("Select a visible image or sticker layer first.");
            return;
        }
        try {
            const exported = renderLayerForExport(layer);
            const record = await saveSurfaceToStickerTray(exported, layer.name);
            if (record) {
                setDockTab("stickers");
                setStatus(
                    `Saved ${record.name} (${record.width} × ${record.height}) to your local sticker tray.`,
                );
            }
        } catch {
            setStatus("Could not save this layer to the sticker tray.");
        }
    }

    async function loadSavedStickers() {
        try {
            const records = await readAllStickers();
            if (!Array.isArray(records)) return;
            records.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
            const loaded = [];
            for (const record of records.slice(0, STICKERS_MAX)) {
                if (!(record?.blob instanceof Blob)) continue;
                try {
                    const previewBitmap = await createImageBitmap(record.blob);
                    loaded.push({ ...record, previewBitmap });
                } catch {}
            }
            state.stickers = loaded;
            renderStickerPanel();
        } catch {}
    }

    async function stampSavedSticker(stickerId) {
        const sticker = state.stickers.find((item) => item.id === stickerId);
        const board = activeBoard();
        if (!sticker || !board) return;
        try {
            const bitmap = await decodeImage(
                sticker.blob,
                board.width,
                board.height,
            );
            const placement = pasteOrigin(bitmap, 0);
            const layer = createImageLayer(board, bitmap, placement, {
                isSticker: true,
                name: sticker.name,
            });
            board.layers.push(layer);
            board.activeLayerId = layer.id;
            state.tool = "select";
            state.cutout = null;
            addHistory(board, {
                type: "add-images",
                layers: [layer],
                bytes: bitmap.width * bitmap.height * 4,
            });
            setLayerSheetOpen(false);
            updateControls();
            render();
            setStatus(
                `Stamped ${layer.name} onto the canvas. Drag to position or rotate.`,
            );
        } catch {
            setStatus("Could not stamp that saved sticker.");
        }
    }

    async function copySavedSticker(stickerId) {
        const sticker = state.stickers.find((item) => item.id === stickerId);
        if (!sticker) return;
        if (!navigator.clipboard?.write || !window.ClipboardItem) {
            setStatus("Copying images is unavailable in this browser.");
            return;
        }
        try {
            await navigator.clipboard.write([
                new ClipboardItem({ "image/png": sticker.blob }),
            ]);
            setStatus(
                `Copied ${sticker.name} (${sticker.width} × ${sticker.height}) as transparent PNG.`,
            );
        } catch {
            setStatus(
                "Could not copy sticker. Check clipboard permissions and try again.",
            );
        }
    }

    async function deleteSavedSticker(stickerId) {
        const index = state.stickers.findIndex((item) => item.id === stickerId);
        if (index < 0) return;
        const [removed] = state.stickers.splice(index, 1);
        removed.previewBitmap?.close();
        try {
            await deleteStickerRecord(stickerId);
        } catch {}
        renderStickerPanel();
        updateControls();
        setStatus(`Removed ${removed.name} from sticker tray.`);
    }

    function setTool(tool) {
        if (!VALID_TOOLS.includes(tool)) return;
        if (state.draftStroke) cancelStroke();
        closeAllPopovers();
        const prevTool = state.tool;
        state.tool = tool;
        state.imageInteraction = null;

        const board = activeBoard();
        if (tool === "cutout") {
            let layer = targetImage();
            if (!layer || !layer.visible) {
                layer =
                    board?.layers
                        .toReversed()
                        .find(
                            (candidate) =>
                                candidate.kind === "image" && candidate.visible,
                        ) || null;
                if (layer && board) board.activeLayerId = layer.id;
            }
            if (layer) {
                ensureCutoutSessionForLayer(
                    layer,
                    state.cutoutPrefs.mode === "sniper",
                );
            } else {
                state.cutout = null;
            }
        } else if (prevTool === "cutout") {
            state.cutout = null;
        }

        updateControls();
        render();
        if (tool === "select") {
            setStatus(
                "Select: drag to move, corners to scale, top knob to rotate, or click Cut out.",
            );
        } else if (tool === "cutout") {
            const layer = targetImage();
            if (!layer) {
                setStatus(
                    "Paste or add a photo first, then click objects or trace straight edges to snip stickers.",
                );
            } else if (state.cutout?.encoded) {
                setStatus(
                    "Cutout ready — click any object, drag a box, or switch to Straight / Rect / Brush.",
                );
            }
        } else if (tool === "pencil") {
            setStatus("Pencil selected. Drag on the canvas to draw freehand.");
        } else if (tool === "line") {
            setStatus("Line selected. Drag on the canvas to draw.");
        } else {
            setStatus(
                "Magic wand selected. Click a colour region to select it.",
            );
        }
    }

    function disposeHistoryEntry(entry) {
        if (!entry) return;
        if (entry.type === "replace-layer-bitmap" && entry.beforeBitmap) {
            try {
                entry.beforeBitmap.close();
            } catch {}
        } else if (entry.type === "delete-layer" && entry.layer?.bitmap) {
            try {
                entry.layer.bitmap.close();
            } catch {}
        }
    }

    function addHistory(board, entry) {
        const bytes = entry.bytes || 0;
        if (bytes > HISTORY_BYTES_MAX) {
            for (const old of board.history) disposeHistoryEntry(old);
            board.history = [];
            board.historyBytes = 0;
            disposeHistoryEntry(entry);
            return false;
        }

        while (
            board.history.length > 0 &&
            (board.history.length >= HISTORY_ENTRY_MAX ||
                board.historyBytes + bytes > HISTORY_BYTES_MAX)
        ) {
            const removed = board.history.shift();
            board.historyBytes -= removed.bytes || 0;
            disposeHistoryEntry(removed);
        }
        board.history.push(entry);
        board.historyBytes += bytes;
        return true;
    }

    function tileKeysForBounds(width, height, bounds) {
        const columns = Math.ceil(width / TILE_SIZE);
        const rows = Math.ceil(height / TILE_SIZE);
        const minTileX = Math.max(0, Math.floor(bounds.minX / TILE_SIZE));
        const minTileY = Math.max(0, Math.floor(bounds.minY / TILE_SIZE));
        const maxTileX = Math.min(
            columns - 1,
            Math.floor(bounds.maxX / TILE_SIZE),
        );
        const maxTileY = Math.min(
            rows - 1,
            Math.floor(bounds.maxY / TILE_SIZE),
        );
        const keys = new Set();
        for (let tileY = minTileY; tileY <= maxTileY; tileY += 1) {
            for (let tileX = minTileX; tileX <= maxTileX; tileX += 1)
                keys.add(tileY * columns + tileX);
        }
        return Array.from(keys).sort((left, right) => left - right);
    }

    function selectedLayerTileKeys(board, layer) {
        const { mask, bounds } = board.selection;
        const keys = new Set();
        const columns = Math.ceil(layer.contentWidth / TILE_SIZE);
        const scaleX = layer.contentWidth / layer.width;
        const scaleY = layer.contentHeight / layer.height;
        for (let y = bounds.minY; y <= bounds.maxY; y += 1) {
            const row = y * board.width;
            const localY = Math.floor((y + 0.5 - layer.y) * scaleY);
            if (localY < 0 || localY >= layer.contentHeight) continue;
            for (let x = bounds.minX; x <= bounds.maxX; x += 1) {
                if (mask[row + x] === 0) continue;
                const localX = Math.floor((x + 0.5 - layer.x) * scaleX);
                if (localX < 0 || localX >= layer.contentWidth) continue;
                keys.add(
                    Math.floor(localY / TILE_SIZE) * columns +
                        Math.floor(localX / TILE_SIZE),
                );
            }
        }
        return Array.from(keys).sort((left, right) => left - right);
    }

    function captureLayerTiles(layer, keys) {
        const width = layer.contentWidth;
        const height = layer.contentHeight;
        const columns = Math.ceil(width / TILE_SIZE);
        const tiles = [];
        let bytes = 0;
        for (const key of keys) {
            const x = (key % columns) * TILE_SIZE;
            const y = Math.floor(key / columns) * TILE_SIZE;
            const tileWidth = Math.min(TILE_SIZE, width - x);
            const tileHeight = Math.min(TILE_SIZE, height - y);
            const imageData = layer.inkContext.getImageData(
                x,
                y,
                tileWidth,
                tileHeight,
            );
            tiles.push({ x, y, imageData });
            bytes += imageData.data.length;
        }
        return { tiles, bytes };
    }

    function strokeTileKeys(layer, stroke) {
        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;
        for (const point of stroke.points) {
            minX = Math.min(minX, point.x);
            minY = Math.min(minY, point.y);
            maxX = Math.max(maxX, point.x);
            maxY = Math.max(maxY, point.y);
        }
        const padding = stroke.width / 2 + 2;
        return tileKeysForBounds(layer.contentWidth, layer.contentHeight, {
            minX: Math.max(0, Math.floor(minX - padding)),
            minY: Math.max(0, Math.floor(minY - padding)),
            maxX: Math.min(layer.contentWidth - 1, Math.ceil(maxX + padding)),
            maxY: Math.min(layer.contentHeight - 1, Math.ceil(maxY + padding)),
        });
    }

    function selectedColour() {
        const match = /^#([0-9a-f]{6})$/i.exec(colorInput.value);
        if (!match) return null;
        const packed = Number.parseInt(match[1], 16);
        return [(packed >> 16) & 255, (packed >> 8) & 255, packed & 255];
    }

    function fillSelection() {
        const board = activeBoard();
        if (!board.selection || board.selection.count === 0) {
            setStatus("Use the magic wand to select an area first.");
            return;
        }
        const colour = selectedColour();
        if (!colour) {
            setStatus("Choose a valid fill colour.");
            return;
        }
        let layer = activeLayer();
        let createdLayerId = null;
        if (!layer) {
            layer = createInkLayer(board);
            board.layers.push(layer);
            board.activeLayerId = layer.id;
            createdLayerId = layer.id;
        }
        if (!layer.visible) {
            setStatus("Show the active layer before filling it.");
            return;
        }

        const width = layer.contentWidth;
        const height = layer.contentHeight;
        const { mask, bounds, count } = board.selection;
        let imageData;
        let saved;
        try {
            imageData = layer.inkContext.getImageData(0, 0, width, height);
            saved = captureLayerTiles(
                layer,
                selectedLayerTileKeys(board, layer),
            );
        } catch {
            setStatus("Could not read the canvas pixels for filling.");
            return;
        }

        const inkOpsBefore = layer.inkOps;
        const undoable = addHistory(board, {
            type: "paint-layer",
            layerId: layer.id,
            createdLayerId,
            tiles: saved.tiles,
            inkOpsBefore,
            bytes: saved.bytes,
        });

        const data = imageData.data;
        const scaleX = width / layer.width;
        const scaleY = height / layer.height;
        for (let y = bounds.minY; y <= bounds.maxY; y += 1) {
            const row = y * board.width;
            const localY = Math.floor((y + 0.5 - layer.y) * scaleY);
            if (localY < 0 || localY >= height) continue;
            for (let x = bounds.minX; x <= bounds.maxX; x += 1) {
                if (mask[row + x] === 0) continue;
                const localX = Math.floor((x + 0.5 - layer.x) * scaleX);
                if (localX < 0 || localX >= width) continue;
                const offset = (localY * width + localX) * 4;
                data[offset] = colour[0];
                data[offset + 1] = colour[1];
                data[offset + 2] = colour[2];
                data[offset + 3] = 255;
            }
        }

        layer.inkContext.putImageData(imageData, 0, 0);
        layer.inkOps += 1;
        updateControls();
        render();
        const undoNote = undoable
            ? ""
            : " This fill was too large to undo; history was cleared.";
        setStatus(
            `Filled ${count.toLocaleString()} selected pixels on ${layer.name}.${undoNote}`,
        );
    }

    function clearSelection() {
        const board = activeBoard();
        if (!board?.selection) return;
        board.selection = null;
        state.selectionRequestId += 1;
        updateControls();
        render();
        setStatus("Selection cleared. Choose a tool or click with the wand.");
    }

    function selectLayer(layerId) {
        const board = activeBoard();
        const layer = layerById(board, layerId);
        if (!layer) return;
        board.activeLayerId = layer.id;
        state.draftStroke = null;
        state.imageInteraction = null;
        setLayerSheetOpen(false);
        if (state.tool === "cutout") {
            if (layer.kind === "image" && layer.visible) {
                ensureCutoutSessionForLayer(
                    layer,
                    state.cutoutPrefs.mode === "sniper",
                );
            } else {
                state.cutout = null;
            }
        }
        updateControls();
        render();
        setStatus(
            layer.visible
                ? layer.kind === "image"
                    ? `Selected ${layer.name}. Drag to arrange or click Cut out.`
                    : `Selected ${layer.name}. Drawing tools paint onto this full-canvas layer.`
                : `Selected ${layer.name}, which is hidden. Show it to edit or copy it.`,
        );
    }

    function commitImageTransform(image, next, message) {
        const before = imageBounds(image);
        const nextRotation =
            next.rotation !== undefined
                ? normalizeRotation(next.rotation)
                : before.rotation;
        if (
            before.x === next.x &&
            before.y === next.y &&
            before.width === next.width &&
            before.height === next.height &&
            before.rotation === nextRotation
        )
            return;
        Object.assign(image, { ...next, rotation: nextRotation });
        clampImagePosition(image);
        addHistory(activeBoard(), {
            type: "transform-image",
            layerId: image.id,
            before,
        });
        updateControls();
        render();
        setStatus(message);
    }

    function applySelectGeometry(sourceInput) {
        const image = targetImage();
        if (!image) return;
        const x = Number(selectXInput.value);
        const y = Number(selectYInput.value);
        let width = Number(selectWidthInput.value);
        let height = Number(selectHeightInput.value);
        const rotation = Number(selectRotationInput.value);
        if (state.selectAspectLocked) {
            const ratio = image.width / image.height;
            if (sourceInput === selectWidthInput) {
                width = Math.max(IMAGE_MIN_SIZE, IMAGE_MIN_SIZE * ratio, width);
                height = width / ratio;
            } else if (sourceInput === selectHeightInput) {
                height = Math.max(
                    IMAGE_MIN_SIZE,
                    IMAGE_MIN_SIZE / ratio,
                    height,
                );
                width = height * ratio;
            }
        }
        if (
            !Number.isFinite(x) ||
            !Number.isFinite(y) ||
            !Number.isFinite(width) ||
            !Number.isFinite(height) ||
            !Number.isFinite(rotation) ||
            width < IMAGE_MIN_SIZE ||
            height < IMAGE_MIN_SIZE
        ) {
            updateSelectGeometry(image, activeLayer());
            setStatus(
                "Enter a valid position, rotation, and size of at least 24 px.",
            );
            return;
        }
        commitImageTransform(
            image,
            {
                x: Math.round(x),
                y: Math.round(y),
                width: Math.round(width),
                height: Math.round(height),
                rotation: normalizeRotation(rotation),
            },
            `Updated ${image.name}'s transform.`,
        );
    }

    function applyActiveLayerOpacity(percent, commit = false) {
        const layer = activeLayer();
        if (!layer) return;
        const clamped = Math.max(0, Math.min(100, Math.round(percent)));
        if (state.opacityEditBefore === null) {
            state.opacityEditBefore = layer.opacity ?? 1;
        }
        layer.opacity = clamped / 100;
        selectOpacityValue.textContent = `${clamped}%`;
        render();
        if (commit) {
            const before = state.opacityEditBefore;
            state.opacityEditBefore = null;
            if (Math.abs(before - layer.opacity) > 0.001) {
                addHistory(activeBoard(), {
                    type: "layer-opacity",
                    layerId: layer.id,
                    before,
                });
                updateControls();
                setStatus(`Set ${layer.name} opacity to ${clamped}%.`);
            }
        }
    }

    function applyStickerStylePatch(patch, commitHistory = true) {
        if (state.tool === "cutout") {
            Object.assign(state.cutoutPrefs, patch);
            if (state.cutout?.finalAlpha) {
                state.cutout.previewOverlay = buildCutoutPreviewOverlay(
                    state.cutout.finalAlpha,
                    state.cutout.width,
                    state.cutout.height,
                );
            }
            syncStylePopoverInputs();
            render();
            return;
        }
        const image = targetImage();
        if (!image) {
            Object.assign(state.cutoutPrefs, patch);
            syncStylePopoverInputs();
            return;
        }
        const before = {
            outlineWidth: image.outlineWidth || 0,
            outlineColor: image.outlineColor || "#ffffff",
            shadow: Boolean(image.shadow),
        };
        Object.assign(image, patch);
        Object.assign(state.cutoutPrefs, {
            outlineWidth: image.outlineWidth,
            outlineColor: image.outlineColor,
            shadow: image.shadow,
        });
        invalidateLayerCaches(image);
        const changed =
            before.outlineWidth !== image.outlineWidth ||
            before.outlineColor !== image.outlineColor ||
            before.shadow !== image.shadow;
        if (changed && commitHistory) {
            addHistory(activeBoard(), {
                type: "layer-style",
                layerId: image.id,
                before,
            });
        }
        syncStylePopoverInputs();
        updateControls();
        render();
    }

    function cycleBackdrop() {
        const board = activeBoard();
        if (!board) return;
        const currentIndex = BACKDROP_ORDER.indexOf(board.backdrop || "white");
        board.backdrop =
            BACKDROP_ORDER[(currentIndex + 1) % BACKDROP_ORDER.length];
        syncBackdropUI(board);
        render();
        scheduleSave();
        setStatus(
            board.backdrop === "transparent"
                ? "Canvas background set to transparent (exports transparent PNG)."
                : board.backdrop === "dark"
                  ? "Canvas background set to dark."
                  : "Canvas background set to white.",
        );
    }

    function toggleSelectAspectLock() {
        if (!targetImage()) return;
        state.selectAspectLocked = !state.selectAspectLocked;
        updateControls();
        setStatus(
            state.selectAspectLocked
                ? "Aspect ratio locked. Width and height now change together."
                : "Aspect ratio unlocked.",
        );
    }

    function flipSelectedImage(axis) {
        const image = targetImage();
        if (!image) return;
        const board = activeBoard();
        const key = axis === "horizontal" ? "flipX" : "flipY";
        const before = image[key];
        image[key] = !before;
        state.imageInteraction = null;
        addHistory(board, {
            type: "flip-layer",
            layerId: image.id,
            key,
            before,
        });
        updateControls();
        render();
        setStatus(`Flipped ${image.name} ${axis}ly.`);
    }

    function resetSelectedImageAspect() {
        const image = targetImage();
        if (!image) return;
        const ratio = image.contentWidth / image.contentHeight;
        const width = Math.max(IMAGE_MIN_SIZE, Math.round(image.width));
        const height = Math.max(IMAGE_MIN_SIZE, Math.round(width / ratio));
        const centerY = image.y + image.height / 2;
        commitImageTransform(
            image,
            {
                x: image.x,
                y: Math.round(centerY - height / 2),
                width,
                height,
                rotation: 0,
            },
            `Restored ${image.name}'s source ratio and reset rotation.`,
        );
    }

    function centerSelectedImage() {
        const image = targetImage();
        if (!image) return;
        const board = activeBoard();
        commitImageTransform(
            image,
            {
                x: Math.round((board.width - image.width) / 2),
                y: Math.round((board.height - image.height) / 2),
                width: image.width,
                height: image.height,
            },
            `Centred ${image.name} on the canvas.`,
        );
    }

    function fitSelectedImage() {
        const image = targetImage();
        if (!image) return;
        const board = activeBoard();
        const scale = Math.min(
            board.width / image.width,
            board.height / image.height,
        );
        const width = Math.max(IMAGE_MIN_SIZE, Math.round(image.width * scale));
        const height = Math.max(
            IMAGE_MIN_SIZE,
            Math.round(image.height * scale),
        );
        commitImageTransform(
            image,
            {
                x: Math.round((board.width - width) / 2),
                y: Math.round((board.height - height) / 2),
                width,
                height,
            },
            `Fit ${image.name} to the canvas.`,
        );
    }

    function toggleLayerVisibility(layerId) {
        const board = activeBoard();
        const layer = layerById(board, layerId);
        if (!layer) return;
        if (state.draftStroke?.layerId === layer.id) cancelStroke();
        const before = layer.visible;
        layer.visible = !before;
        state.imageInteraction = null;
        addHistory(board, {
            type: "layer-visibility",
            layerId: layer.id,
            before,
        });
        updateControls();
        render();
        setStatus(`${layer.visible ? "Showed" : "Hid"} ${layer.name}.`);
    }

    function addInkLayer() {
        const board = activeBoard();
        const layer = createInkLayer(board);
        board.layers.push(layer);
        board.activeLayerId = layer.id;
        addHistory(board, {
            type: "add-layer",
            layer,
            bytes: board.width * board.height * 4,
        });
        updateControls();
        render();
        setStatus(`${layer.name} added above the current layer.`);
    }

    function moveLayer(direction) {
        const board = activeBoard();
        const layer = activeLayer();
        if (!layer) return;
        const fromIndex = board.layers.indexOf(layer);
        const toIndex = fromIndex + direction;
        if (toIndex < 0) return;
        if (toIndex >= board.layers.length) return;
        board.layers.splice(fromIndex, 1);
        board.layers.splice(toIndex, 0, layer);
        addHistory(board, {
            type: "move-layer",
            layerId: layer.id,
            fromIndex,
        });
        updateControls();
        render();
        setStatus(
            direction > 0
                ? `Brought ${layer.name} forward.`
                : `Sent ${layer.name} backward.`,
        );
    }

    async function duplicateLayer() {
        const board = activeBoard();
        const source = activeLayer();
        if (!source) return;
        let duplicate;
        if (source.kind === "image") {
            let bitmap;
            try {
                bitmap = await createImageBitmap(source.bitmap);
            } catch {
                setStatus("Could not duplicate that image layer.");
                return;
            }
            duplicate = createImageLayer(
                board,
                bitmap,
                {
                    x: source.x + PASTE_OFFSET_PIXELS,
                    y: source.y + PASTE_OFFSET_PIXELS,
                    width: source.width,
                    height: source.height,
                },
                {
                    isSticker: source.isSticker,
                    rotation: source.rotation,
                    opacity: source.opacity,
                    flipX: source.flipX,
                    flipY: source.flipY,
                    outlineWidth: source.outlineWidth,
                    outlineColor: source.outlineColor,
                    shadow: source.shadow,
                },
            );
            clampImagePosition(duplicate);
        } else {
            duplicate = createInkLayer(board);
            duplicate.opacity = source.opacity;
        }
        if (activeBoard() !== board || !board.layers.includes(source)) {
            if (duplicate.bitmap) duplicate.bitmap.close();
            return;
        }

        duplicate.inkContext.drawImage(source.ink, 0, 0);
        duplicate.inkOps = source.inkOps;
        duplicate.visible = source.visible;
        duplicate.flipX = source.flipX;
        duplicate.flipY = source.flipY;
        board.layers.splice(board.layers.indexOf(source) + 1, 0, duplicate);
        board.activeLayerId = duplicate.id;
        addHistory(board, {
            type: "duplicate-layer",
            layer: duplicate,
            sourceLayerId: source.id,
            bytes:
                duplicate.contentWidth * duplicate.contentHeight * 4 +
                (duplicate.bitmap
                    ? duplicate.bitmap.width * duplicate.bitmap.height * 4
                    : 0),
        });
        updateControls();
        render();
        setStatus(`Duplicated ${source.name} as ${duplicate.name}.`);
    }

    function deleteActiveLayer() {
        const board = activeBoard();
        const layer = activeLayer();
        if (!layer) return;
        const index = board.layers.indexOf(layer);
        if (index < 0) return;
        if (state.cutout?.layerId === layer.id) {
            state.cutout = null;
        }
        addHistory(board, { type: "delete-layer", layer, index });
        board.layers.splice(index, 1);
        board.activeLayerId =
            board.layers[Math.min(index, board.layers.length - 1)]?.id ?? null;
        state.imageInteraction = null;
        updateControls();
        render();
        setStatus(`Deleted ${layer.name}.`);
    }

    function undo() {
        const board = activeBoard();
        if (!board) return;
        const entry = board.history.pop();
        if (!entry) return;
        board.historyBytes -= entry.bytes || 0;

        if (entry.type === "paint-layer") {
            const layer = layerById(board, entry.layerId);
            if (layer) {
                for (const tile of entry.tiles) {
                    layer.inkContext.putImageData(
                        tile.imageData,
                        tile.x,
                        tile.y,
                    );
                }
                layer.inkOps = entry.inkOpsBefore;
                invalidateLayerCaches(layer);
                if (entry.createdLayerId !== null) {
                    const index = board.layers.findIndex(
                        (value) => value.id === entry.createdLayerId,
                    );
                    if (index >= 0) board.layers.splice(index, 1);
                    board.activeLayerId = null;
                }
            }
            setStatus("Undid the last paint stroke or fill.");
        } else if (entry.type === "clear-layer-ink") {
            const layer = layerById(board, entry.layerId);
            if (layer) {
                layer.inkContext.putImageData(entry.imageData, 0, 0);
                layer.inkOps = entry.inkOpsBefore;
                invalidateLayerCaches(layer);
            }
            setStatus("Restored the cleared ink.");
        } else if (entry.type === "add-images") {
            const ids = new Set(entry.layers.map((layer) => layer.id));
            for (const layer of entry.layers) {
                evictCutoutEmbedding(layerImageKey(layer));
                layer.bitmap.close();
            }
            board.layers = board.layers.filter((layer) => !ids.has(layer.id));
            board.activeLayerId =
                entry.previousActiveLayerId &&
                board.layers.some(
                    (layer) => layer.id === entry.previousActiveLayerId,
                )
                    ? entry.previousActiveLayerId
                    : null;
            setStatus("Undid the last added image or sticker.");
        } else if (entry.type === "replace-layer-bitmap") {
            const layer = layerById(board, entry.layerId);
            if (layer) {
                const oldKey = layerImageKey(layer);
                const replaced = layer.bitmap;
                layer.bitmap = entry.beforeBitmap;
                layer.bitmapVersion += 1;
                Object.assign(layer, entry.beforeState);
                const restoredInk = createInkSurface(
                    layer.contentWidth,
                    layer.contentHeight,
                );
                restoredInk.context.putImageData(entry.beforeInk, 0, 0);
                layer.ink = restoredInk.surface;
                layer.inkContext = restoredInk.context;
                layer.inkOps = entry.beforeInkOps;
                invalidateLayerCaches(layer);
                evictCutoutEmbedding(oldKey);
                if (replaced) {
                    try {
                        replaced.close();
                    } catch {}
                }
                if (state.cutout?.layerId === layer.id) {
                    state.cutout = createCutoutSession(layer);
                    encodeLayerForCutout(layer);
                }
            }
            setStatus("Restored the layer before cutout.");
        } else if (entry.type === "transform-image") {
            const image = layerById(board, entry.layerId);
            if (image) Object.assign(image, entry.before);
            setStatus("Undid the image transform.");
        } else if (entry.type === "layer-opacity") {
            const layer = layerById(board, entry.layerId);
            if (layer) layer.opacity = entry.before;
            setStatus("Restored the layer opacity.");
        } else if (entry.type === "layer-style") {
            const layer = layerById(board, entry.layerId);
            if (layer) {
                Object.assign(layer, entry.before);
                invalidateLayerCaches(layer);
            }
            setStatus("Restored the sticker finish.");
        } else if (entry.type === "flip-layer") {
            const layer = layerById(board, entry.layerId);
            if (layer) layer[entry.key] = entry.before;
            setStatus("Undid the image flip.");
        } else if (entry.type === "layer-visibility") {
            const layer = layerById(board, entry.layerId);
            if (layer) layer.visible = entry.before;
            setStatus("Restored the layer visibility.");
        } else if (entry.type === "move-layer") {
            const layer = layerById(board, entry.layerId);
            if (layer) {
                board.layers.splice(board.layers.indexOf(layer), 1);
                board.layers.splice(entry.fromIndex, 0, layer);
            }
            setStatus("Restored the layer order.");
        } else if (entry.type === "duplicate-layer") {
            const index = board.layers.findIndex(
                (layer) => layer.id === entry.layer.id,
            );
            if (index >= 0) board.layers.splice(index, 1);
            if (board.activeLayerId === entry.layer.id) {
                board.activeLayerId = board.layers.some(
                    (layer) => layer.id === entry.sourceLayerId,
                )
                    ? entry.sourceLayerId
                    : null;
            }
            if (entry.layer.bitmap) entry.layer.bitmap.close();
            setStatus("Removed the duplicated layer.");
        } else if (entry.type === "delete-layer") {
            board.layers.splice(
                Math.min(entry.index, board.layers.length),
                0,
                entry.layer,
            );
            board.activeLayerId = entry.layer.id;
            setStatus(`Restored ${entry.layer.name}.`);
        } else if (entry.type === "add-layer") {
            const index = board.layers.findIndex(
                (layer) => layer.id === entry.layer.id,
            );
            if (index >= 0) board.layers.splice(index, 1);
            if (board.activeLayerId === entry.layer.id)
                board.activeLayerId = null;
            setStatus("Removed the new layer.");
        }

        board.selection = null;
        state.selectionRequestId += 1;
        updateControls();
        render();
    }

    function clearDrawing() {
        const board = activeBoard();
        const layer = activeLayer();
        if (!layer || layer.inkOps === 0) return;
        let imageData;
        try {
            imageData = layer.inkContext.getImageData(
                0,
                0,
                layer.contentWidth,
                layer.contentHeight,
            );
        } catch {
            setStatus("Could not read this layer's ink.");
            return;
        }
        addHistory(board, {
            type: "clear-layer-ink",
            layerId: layer.id,
            imageData,
            inkOpsBefore: layer.inkOps,
            bytes: imageData.data.length,
        });
        layer.inkContext.clearRect(
            0,
            0,
            layer.contentWidth,
            layer.contentHeight,
        );
        layer.inkOps = 0;
        updateControls();
        render();
        setStatus(`Ink cleared from ${layer.name}.`);
    }

    function imageFiles(list) {
        return Array.from(list || []).filter(
            (file) => file instanceof Blob && file.type.startsWith("image/"),
        );
    }

    function clipboardImageFiles(event) {
        const itemFiles = imageFiles(
            Array.from(event.clipboardData?.items || []).map((item) =>
                item.getAsFile(),
            ),
        );
        return itemFiles.length > 0
            ? itemFiles
            : imageFiles(event.clipboardData?.files);
    }

    async function pasteFromClipboard() {
        if (!navigator.clipboard?.read) {
            setStatus(
                "Clipboard access is unavailable. Use Ctrl/Cmd+V instead.",
            );
            return;
        }
        try {
            const items = await navigator.clipboard.read();
            const images = [];
            for (const item of items) {
                const type = item.types.find((value) =>
                    value.startsWith("image/"),
                );
                if (type) images.push(await item.getType(type));
            }
            if (images.length > 0) {
                await loadImages(images);
            } else {
                setStatus("No images found on the clipboard.");
            }
        } catch {
            setStatus("Clipboard access was blocked. Use Ctrl/Cmd+V instead.");
        }
    }

    function renderLayerForExport(layer) {
        const styled = buildStyledLayerSurface(layer);
        const pad = styled ? styled.pad : 0;
        const baseW = Math.max(1, Math.round(layer.width));
        const baseH = Math.max(1, Math.round(layer.height));
        const padX = Math.ceil((pad * layer.width) / layer.contentWidth);
        const padY = Math.ceil((pad * layer.height) / layer.contentHeight);
        const fullW = baseW + padX * 2;
        const fullH = baseH + padY * 2;
        const radians = layerRadians(layer);
        const cos = Math.abs(Math.cos(radians));
        const sin = Math.abs(Math.sin(radians));
        const outW = Math.max(1, Math.ceil(fullW * cos + fullH * sin));
        const outH = Math.max(1, Math.ceil(fullW * sin + fullH * cos));

        const output = document.createElement("canvas");
        output.width = outW;
        output.height = outH;
        const context = output.getContext("2d");
        if (!context) throw new Error("2D canvas unavailable");
        drawLayerContents(
            context,
            layer,
            (outW - baseW) / 2,
            (outH - baseH) / 2,
            baseW,
            baseH,
        );
        return output;
    }

    async function buildExportArtifact() {
        const board = activeBoard();
        if (!board) return null;

        if (state.tool === "cutout" && cutoutHasActiveMask()) {
            const session = state.cutout;
            const layer = layerById(board, session.layerId);
            if (layer) {
                const extracted = await extractCutoutCanvas(
                    layer,
                    session,
                    true,
                );
                if (extracted) {
                    const blob = await surfaceBlob(extracted.surface);
                    return {
                        blob,
                        kind: "sticker",
                        filename: "sticker.png",
                        width: extracted.width,
                        height: extracted.height,
                    };
                }
            }
        }

        const selectedImage = targetImage();
        if (selectedImage?.visible) {
            const output = renderLayerForExport(selectedImage);
            const blob = await surfaceBlob(output);
            const slug = selectedImage.name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "");
            return {
                blob,
                kind: selectedImage.isSticker ? "sticker" : "layer",
                filename: `${slug || "layer"}.png`,
                width: output.width,
                height: output.height,
            };
        }

        const output = document.createElement("canvas");
        output.width = board.width;
        output.height = board.height;
        const context = output.getContext("2d");
        if (!context) throw new Error("2D canvas unavailable");
        renderBoard(context, board, { forExport: true });
        const blob = await surfaceBlob(output);
        return {
            blob,
            kind: "canvas",
            filename: "canvas.png",
            width: board.width,
            height: board.height,
        };
    }

    async function copyImage() {
        const board = activeBoard();
        if (!board) return;
        if (!navigator.clipboard?.write || !window.ClipboardItem) {
            setStatus("Copying images is unavailable in this browser.");
            return;
        }

        setStatus("Preparing transparent PNG…");
        try {
            // Build ClipboardItem with a Promise synchronously so Firefox & Safari
            // keep transient user activation while the PNG encodes asynchronously.
            let artifactMeta = null;
            const blobPromise = buildExportArtifact().then((artifact) => {
                if (!artifact?.blob) throw new Error("PNG encoding failed");
                artifactMeta = artifact;
                return artifact.blob;
            });
            await navigator.clipboard.write([
                new ClipboardItem({ "image/png": blobPromise }),
            ]);
            if (artifactMeta) {
                setStatus(
                    `Copied ${artifactMeta.kind} PNG · ${artifactMeta.width} × ${artifactMeta.height}.`,
                );
            } else {
                setStatus("Copied transparent PNG.");
            }
        } catch {
            setStatus(
                "Could not copy. Check clipboard permissions or use Download PNG.",
            );
        }
    }

    async function downloadImage() {
        const board = activeBoard();
        if (!board) return;
        setStatus("Preparing PNG download…");
        try {
            const artifact = await buildExportArtifact();
            if (!artifact) return;
            const url = URL.createObjectURL(artifact.blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = artifact.filename;
            document.body.append(link);
            link.click();
            link.remove();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
            setStatus(
                `Downloaded ${artifact.filename} · ${artifact.width} × ${artifact.height}.`,
            );
        } catch {
            setStatus("Could not download PNG.");
        }
    }

    async function initializeEditor() {
        try {
            let restored = false;
            try {
                const savedBoard = await restoreSavedSession();
                if (savedBoard) {
                    state.board = savedBoard;
                    restored = true;
                }
            } catch {
                state.board = null;
                try {
                    await deleteSavedSession();
                } catch {}
            }
            if (!state.board) state.board = blankBoard();

            const board = activeBoard();
            canvas.width = board.width;
            canvas.height = board.height;
            dropZone.style.aspectRatio = `${board.width} / ${board.height}`;
            dropZone.style.setProperty(
                "--canvas-aspect",
                String(board.width / board.height),
            );
            state.ready = true;
            await loadSavedStickers();
            updateControls();
            render();
            setStatus(
                restored
                    ? "Restored saved work from this browser."
                    : `${blankStatus(board)} · Paste a photo (Ctrl/Cmd+V) and press K to snip stickers.`,
            );
            setSaveState(restored ? "saved" : "unsaved");
            state.persistenceReady = true;
        } catch {
            setStatus(
                "This browser could not initialize a 2D canvas for the editor.",
            );
        }
    }

    window.addEventListener("paste", (event) => {
        const images = clipboardImageFiles(event);
        if (images.length === 0) return;
        event.preventDefault();
        void loadImages(images);
    });

    pasteButton.addEventListener("click", () => void pasteFromClipboard());
    fileInput.addEventListener("change", () => {
        const images = imageFiles(fileInput.files);
        fileInput.value = "";
        if (images.length > 0) void loadImages(images);
    });
    backdropButton.addEventListener("click", cycleBackdrop);
    downloadButton.addEventListener("click", () => void downloadImage());
    zoomOutButton.addEventListener("click", () =>
        zoomAt(state.view.scale / 1.25),
    );
    zoomInButton.addEventListener("click", () =>
        zoomAt(state.view.scale * 1.25),
    );
    zoomResetButton.addEventListener("click", resetView);

    canvas.addEventListener(
        "wheel",
        (event) => {
            if (!(event.ctrlKey || event.metaKey)) return;
            event.preventDefault();
            const factor = event.deltaY < 0 ? 1.15 : 1 / 1.15;
            zoomAt(state.view.scale * factor, pointerPosition(event));
        },
        { passive: false },
    );
    canvas.addEventListener("contextmenu", (event) => {
        if (state.tool === "cutout") event.preventDefault();
    });
    canvas.addEventListener("dblclick", (event) => {
        if (
            state.tool === "cutout" &&
            state.cutoutPrefs.mode === "polygon" &&
            state.cutout?.polygonPoints.length >= 3
        ) {
            event.preventDefault();
            commitPolygonCut(event.altKey);
        }
    });
    canvas.addEventListener("pointerdown", (event) => {
        state.pastePoint = canvasPoint(event);
        updateCursorReadout(event);
        if (event.button === 1 || (state.spacePressed && event.button === 0)) {
            event.preventDefault();
            capturePointer(canvas, event.pointerId);
            const raw = rawCanvasPosition(event);
            state.panInteraction = {
                startRaw: raw,
                startOffsetX: state.view.offsetX,
                startOffsetY: state.view.offsetY,
            };
            canvas.style.cursor = "grabbing";
            return;
        }
        if (state.tool === "cutout") {
            beginCutoutInteraction(event);
            return;
        }
        if (state.tool === "wand") {
            selectAt(event);
            return;
        }
        if (state.tool === "select") {
            beginImageInteraction(event);
            return;
        }
        beginStroke(event);
    });
    canvas.addEventListener("pointermove", (event) => {
        state.pastePoint = canvasPoint(event);
        updateCursorReadout(event);
        if (state.panInteraction) {
            event.preventDefault();
            const raw = rawCanvasPosition(event);
            state.view.offsetX =
                state.panInteraction.startOffsetX +
                (raw.x - state.panInteraction.startRaw.x);
            state.view.offsetY =
                state.panInteraction.startOffsetY +
                (raw.y - state.panInteraction.startRaw.y);
            clampViewTransform();
            render();
            return;
        }
        if (state.tool === "cutout") {
            moveCutoutInteraction(event);
            return;
        }
        if (state.imageInteraction) {
            moveImageInteraction(event);
        } else if (state.draftStroke) {
            moveStroke(event);
        } else {
            updateHoverCursor(event);
        }
    });
    canvas.addEventListener("pointerleave", () => {
        state.pastePoint = null;
        cursorReadout.textContent = "---- / ----";
        if (state.cutout) {
            let changed = false;
            if (state.cutout.hoverOverlay) {
                state.cutout.hoverOverlay = null;
                state.cutout.hoverMasks = null;
                changed = true;
            }
            if (state.cutout.brushCursor) {
                state.cutout.brushCursor = null;
                changed = true;
            }
            if (changed) render();
        }
    });
    canvas.addEventListener("pointerup", (event) => {
        if (state.panInteraction) {
            state.panInteraction = null;
            updateControls();
            return;
        }
        if (state.tool === "cutout") {
            finishCutoutInteraction(event);
            return;
        }
        if (state.draftStroke) {
            finishStroke(event);
        } else {
            finishImageInteraction(event);
        }
    });
    canvas.addEventListener("pointercancel", () => {
        state.panInteraction = null;
        if (state.cutout) state.cutout.draftGesture = null;
        cancelStroke();
        cancelImageInteraction();
    });
    undoButton.addEventListener("click", undo);
    clearButton.addEventListener("click", clearDrawing);
    copyButton.addEventListener("click", () => void copyImage());
    mobileAddButton.addEventListener("click", () => fileInput.click());
    emptyAddButton.addEventListener("click", () => fileInput.click());
    mobileCopyButton.addEventListener("click", () => void copyImage());
    mobileLayersButton.addEventListener("click", () => {
        setLayerSheetOpen(layerPanel.dataset.sheetOpen !== "true");
    });
    layerBackdrop.addEventListener("click", () => setLayerSheetOpen(false));
    layerCloseButton.addEventListener("click", () => setLayerSheetOpen(false));
    dockLayersTab.addEventListener("click", () => setDockTab("layers"));
    dockStickersTab.addEventListener("click", () => setDockTab("stickers"));
    fillButton.addEventListener("click", fillSelection);
    clearSelectionButton.addEventListener("click", clearSelection);
    layerList.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const button = target.closest("button[data-layer-action]");
        if (!button || !layerList.contains(button)) return;
        const layerId = Number(button.dataset.layerId);
        if (!Number.isInteger(layerId)) return;
        if (button.dataset.layerAction === "select") {
            selectLayer(layerId);
        } else if (button.dataset.layerAction === "visibility") {
            toggleLayerVisibility(layerId);
        }
    });
    stickerList.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const button = target.closest("button[data-sticker-action]");
        if (!button || !stickerList.contains(button)) return;
        const stickerId = button.dataset.stickerId;
        if (!stickerId) return;
        if (button.dataset.stickerAction === "stamp") {
            void stampSavedSticker(stickerId);
        } else if (button.dataset.stickerAction === "copy") {
            void copySavedSticker(stickerId);
        } else if (button.dataset.stickerAction === "delete") {
            void deleteSavedSticker(stickerId);
        }
    });
    layerNewButton.addEventListener("click", addInkLayer);
    layerBackwardButton.addEventListener("click", () => moveLayer(-1));
    layerForwardButton.addEventListener("click", () => moveLayer(1));
    layerDuplicateButton.addEventListener("click", () => void duplicateLayer());
    layerDeleteButton.addEventListener("click", deleteActiveLayer);
    selectCutoutButton.addEventListener("click", () => setTool("cutout"));
    selectStyleButton.addEventListener("click", () => {
        setStylePopoverOpen(stylePopover.hidden);
    });
    selectSaveStickerButton.addEventListener(
        "click",
        () => void saveActiveLayerToStickerTray(),
    );
    selectOpacityInput.addEventListener("input", () => {
        applyActiveLayerOpacity(Number(selectOpacityInput.value), false);
    });
    selectOpacityInput.addEventListener("change", () => {
        applyActiveLayerOpacity(Number(selectOpacityInput.value), true);
    });
    selectAspectButton.addEventListener("click", toggleSelectAspectLock);
    selectCenterButton.addEventListener("click", centerSelectedImage);
    selectFitButton.addEventListener("click", fitSelectedImage);
    selectFlipHorizontalButton.addEventListener("click", () =>
        flipSelectedImage("horizontal"),
    );
    selectFlipVerticalButton.addEventListener("click", () =>
        flipSelectedImage("vertical"),
    );
    selectResetAspectButton.addEventListener("click", resetSelectedImageAspect);
    for (const input of [
        selectXInput,
        selectYInput,
        selectWidthInput,
        selectHeightInput,
        selectRotationInput,
    ]) {
        input.addEventListener("change", () => applySelectGeometry(input));
        input.addEventListener("keydown", (event) => {
            if (event.key !== "Enter") return;
            event.preventDefault();
            applySelectGeometry(input);
            input.blur();
        });
    }

    for (const button of cutoutModeButtons) {
        button.addEventListener("click", () => {
            const nextMode = button.dataset.cutoutMode;
            if (!nextMode) return;
            state.cutoutPrefs.mode = nextMode;
            if (state.cutout) {
                state.cutout.polygonPoints = [];
                state.cutout.polygonCursor = null;
                state.cutout.hoverOverlay = null;
                if (nextMode === "sniper") {
                    const layer = layerById(
                        activeBoard(),
                        state.cutout.layerId,
                    );
                    if (
                        layer &&
                        !state.cutout.encoded &&
                        !state.cutout.encoding
                    ) {
                        encodeLayerForCutout(layer);
                    }
                }
            }
            updateControls();
            render();
            const hints = {
                sniper: "Sniper mode: left-click to include, right-click/Alt to exclude, drag to box.",
                polygon:
                    "Straight-edge mode: click corners around your cutout, then click start or press Enter.",
                rect: "Rectangle mode: drag a box to add or subtract a crisp rectangular cutout.",
                brush: "Brush mode: drag to paint or erase mask edges manually.",
            };
            setStatus(hints[nextMode] || "Cutout mode updated.");
        });
    }
    for (const button of cutoutPolarityButtons) {
        button.addEventListener("click", () => {
            const next = button.dataset.cutoutPolarity;
            if (next !== "add" && next !== "sub") return;
            state.cutoutPrefs.polarity = next;
            updateControls();
            render();
        });
    }
    for (const button of cutoutScopeButtons) {
        button.addEventListener("click", () => {
            const next = button.dataset.cutoutScope;
            if (!next) return;
            state.cutoutPrefs.scope = next;
            if (state.cutout) {
                rebuildCutoutMask(state.cutout);
                render();
            }
            updateControls();
        });
    }
    cutoutAutoButton.addEventListener("click", runAutoSubjectCutout);
    cutoutRefineToggle.addEventListener("click", () => {
        setRefinePopoverOpen(cutoutRefinePopover.hidden);
    });
    cutoutRefineDone.addEventListener("click", () => {
        setRefinePopoverOpen(false);
        cutoutRefineToggle.focus();
    });
    cutoutStyleToggle.addEventListener("click", () => {
        setStylePopoverOpen(stylePopover.hidden);
    });
    styleDoneButton.addEventListener("click", () => {
        setStylePopoverOpen(false);
    });
    cutoutFocusButton.addEventListener("click", () => {
        if (state.view.scale > 1.02) {
            resetView();
        } else {
            const layer = targetImage();
            if (layer) focusLayerInView(layer);
        }
    });
    cutoutResetButton.addEventListener("click", () => resetCutoutMask(false));
    cutoutClearMaskButton.addEventListener("click", () =>
        resetCutoutMask(false),
    );
    cutoutUndoPointButton.addEventListener("click", undoCutoutStep);
    cutoutInvertButton.addEventListener("click", () => {
        const session = state.cutout;
        if (!session) return;
        pushCutoutUndo(session);
        session.inverted = !session.inverted;
        rebuildCutoutMask(session);
        updateControls();
        render();
        setStatus("Inverted cutout mask.");
    });
    cutoutFeatherInput.addEventListener("input", () => {
        state.cutoutPrefs.feather = Number(cutoutFeatherInput.value);
        if (state.cutout) {
            rebuildCutoutMask(state.cutout);
            render();
        }
        updateCutoutControls();
    });
    cutoutShiftInput.addEventListener("input", () => {
        state.cutoutPrefs.edgeShift = Number(cutoutShiftInput.value);
        if (state.cutout) {
            rebuildCutoutMask(state.cutout);
            render();
        }
        updateCutoutControls();
    });
    cutoutBrushSizeInput.addEventListener("input", () => {
        state.cutoutPrefs.brushSize = Number(cutoutBrushSizeInput.value);
        updateCutoutControls();
        render();
    });
    cutoutHoverInput.addEventListener("change", () => {
        state.cutoutPrefs.liveHover = cutoutHoverInput.checked;
        if (!cutoutHoverInput.checked && state.cutout) {
            state.cutout.hoverOverlay = null;
            state.cutout.hoverMasks = null;
            render();
        }
    });
    cutoutLiftButton.addEventListener(
        "click",
        () => void liftCutoutAsSticker(),
    );
    cutoutKeepButton.addEventListener("click", () => void keepCutoutInPlace());
    cutoutEraseButton.addEventListener(
        "click",
        () => void eraseCutoutFromLayer(),
    );
    cutoutCopyButton.addEventListener("click", () => void copyImage());
    cutoutSaveButton.addEventListener(
        "click",
        () => void saveCutoutToStickerTray(),
    );

    styleOutlineWidthInput.addEventListener("input", () => {
        applyStickerStylePatch(
            { outlineWidth: Number(styleOutlineWidthInput.value) },
            false,
        );
    });
    styleOutlineWidthInput.addEventListener("change", () => {
        applyStickerStylePatch(
            { outlineWidth: Number(styleOutlineWidthInput.value) },
            true,
        );
    });
    for (const button of styleOutlinePresets) {
        button.addEventListener("click", () => {
            applyStickerStylePatch(
                { outlineWidth: Number(button.dataset.styleOutlinePreset) },
                true,
            );
        });
    }
    for (const button of styleOutlineColors) {
        button.addEventListener("click", () => {
            applyStickerStylePatch(
                { outlineColor: button.dataset.styleOutlineColor },
                true,
            );
        });
    }
    styleShadowInput.addEventListener("change", () => {
        applyStickerStylePatch({ shadow: styleShadowInput.checked }, true);
    });
    widthInput.addEventListener("input", () => {
        updateWidthLabel();
        scheduleSave();
    });
    toleranceInput.addEventListener("input", () => {
        updateToleranceLabel();
        scheduleSave();
    });
    contiguousInput.addEventListener("change", scheduleSave);
    colorToggle.addEventListener("click", () => {
        setColorPickerOpen(colorPopover.hidden);
    });
    colorDone.addEventListener("click", () => {
        setColorPickerOpen(false);
        colorToggle.focus();
    });
    colorPlane.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        colorPlanePointerId = event.pointerId;
        capturePointer(colorPlane, event.pointerId);
        updatePlaneFromPointer(event);
    });
    colorPlane.addEventListener("pointermove", (event) => {
        if (event.pointerId !== colorPlanePointerId) return;
        updatePlaneFromPointer(event);
    });
    colorPlane.addEventListener("pointerup", (event) => {
        if (event.pointerId !== colorPlanePointerId) return;
        colorPlanePointerId = null;
        if (colorPlane.hasPointerCapture(event.pointerId)) {
            colorPlane.releasePointerCapture(event.pointerId);
        }
    });
    colorPlane.addEventListener("pointercancel", (event) => {
        if (event.pointerId !== colorPlanePointerId) return;
        colorPlanePointerId = null;
    });
    colorPlane.addEventListener("keydown", (event) => {
        if (!pickerHsv) return;
        const step = event.shiftKey ? 0.05 : 0.01;
        let saturation = pickerHsv.s;
        let value = pickerHsv.v;
        if (event.key === "ArrowLeft") saturation -= step;
        else if (event.key === "ArrowRight") saturation += step;
        else if (event.key === "ArrowUp") value += step;
        else if (event.key === "ArrowDown") value -= step;
        else return;
        event.preventDefault();
        const hsv = {
            h: pickerHsv.h,
            s: clampUnit(saturation),
            v: clampUnit(value),
        };
        setInkColor(hsvToHex(hsv), hsv);
    });
    colorHue.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        colorHuePointerId = event.pointerId;
        capturePointer(colorHue, event.pointerId);
        updateHueFromPointer(event);
    });
    colorHue.addEventListener("pointermove", (event) => {
        if (event.pointerId !== colorHuePointerId) return;
        updateHueFromPointer(event);
    });
    colorHue.addEventListener("pointerup", (event) => {
        if (event.pointerId !== colorHuePointerId) return;
        colorHuePointerId = null;
        if (colorHue.hasPointerCapture(event.pointerId)) {
            colorHue.releasePointerCapture(event.pointerId);
        }
    });
    colorHue.addEventListener("pointercancel", (event) => {
        if (event.pointerId !== colorHuePointerId) return;
        colorHuePointerId = null;
    });
    colorHue.addEventListener("keydown", (event) => {
        if (!pickerHsv) return;
        const step = event.shiftKey ? 10 : 1;
        let hue = pickerHsv.h;
        if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
            hue = (hue - step + 360) % 360;
        } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
            hue = (hue + step) % 360;
        } else if (event.key === "Home") {
            hue = 0;
        } else if (event.key === "End") {
            hue = 359.999;
        } else {
            return;
        }
        event.preventDefault();
        const hsv = { ...pickerHsv, h: hue };
        setInkColor(hsvToHex(hsv), hsv);
    });
    colorHex.addEventListener("input", () => {
        if (normalizeHex(colorHex.value)) {
            applyHexInput();
        } else {
            colorHex.setAttribute("aria-invalid", "true");
        }
    });
    colorHex.addEventListener("blur", restoreHexInput);
    colorHex.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        applyHexInput();
        colorHex.select();
    });
    for (const preset of colorPresets) {
        preset.addEventListener("click", () =>
            setInkColor(preset.dataset.editorColor),
        );
    }
    for (const button of toolButtons) {
        button.addEventListener("click", () =>
            setTool(button.dataset.editorTool),
        );
    }

    document.addEventListener("pointerdown", (event) => {
        if (!(event.target instanceof Node)) return;
        if (!colorPopover.hidden && !colorControl.contains(event.target)) {
            setColorPickerOpen(false);
        }
        if (
            !cutoutRefinePopover.hidden &&
            !cutoutRefinePopover.contains(event.target) &&
            !cutoutRefineToggle.contains(event.target)
        ) {
            setRefinePopoverOpen(false);
        }
        if (
            !stylePopover.hidden &&
            !stylePopover.contains(event.target) &&
            !selectStyleButton.contains(event.target) &&
            !cutoutStyleToggle.contains(event.target)
        ) {
            setStylePopoverOpen(false);
        }
    });

    dropZone.addEventListener("dragover", (event) => {
        event.preventDefault();
        dropZone.style.borderColor = "#0064e6";
        setStatus("Drop the images to paste them onto the canvas.");
    });
    dropZone.addEventListener("dragleave", () => {
        dropZone.style.borderColor = "";
    });
    dropZone.addEventListener("drop", (event) => {
        event.preventDefault();
        dropZone.style.borderColor = "";
        state.pastePoint = canvasPoint(event);
        const images = imageFiles(event.dataTransfer?.files);
        if (images.length > 0) {
            void loadImages(images);
        } else {
            setStatus("Drop image files to paste them.");
        }
    });

    window.addEventListener("keyup", (event) => {
        if (event.code === "Space" && state.spacePressed) {
            state.spacePressed = false;
            if (!state.panInteraction) updateControls();
        }
    });

    window.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            if (!colorPopover.hidden) {
                event.preventDefault();
                setColorPickerOpen(false);
                colorToggle.focus();
                return;
            }
            if (!cutoutRefinePopover.hidden) {
                event.preventDefault();
                setRefinePopoverOpen(false);
                cutoutRefineToggle.focus();
                return;
            }
            if (!stylePopover.hidden) {
                event.preventDefault();
                setStylePopoverOpen(false);
                return;
            }
        }
        const target = event.target;
        const editing =
            target instanceof HTMLElement &&
            (target.isContentEditable ||
                target instanceof HTMLInputElement ||
                target instanceof HTMLTextAreaElement ||
                target instanceof HTMLSelectElement);
        if (editing) return;

        if (event.code === "Space" && !event.repeat) {
            event.preventDefault();
            state.spacePressed = true;
            canvas.style.cursor = "grab";
            return;
        }

        if (event.key === "Escape" && layerPanel.dataset.sheetOpen === "true") {
            event.preventDefault();
            setLayerSheetOpen(false);
            return;
        }

        if (event.key === "Escape") {
            const board = activeBoard();
            if (state.tool === "cutout" && state.cutout) {
                if (state.cutout.polygonPoints.length > 0) {
                    event.preventDefault();
                    state.cutout.polygonPoints = [];
                    state.cutout.polygonCursor = null;
                    updateControls();
                    render();
                    setStatus("Cancelled straight-edge path.");
                    return;
                }
                if (
                    state.cutout.points.length > 0 ||
                    state.cutout.box ||
                    state.cutout.hasManualEdits ||
                    state.cutout.inverted
                ) {
                    event.preventDefault();
                    resetCutoutMask(false);
                    return;
                }
                event.preventDefault();
                setTool("select");
                return;
            }
            if (board?.selection) {
                event.preventDefault();
                clearSelection();
            } else if (board?.activeLayerId !== null) {
                event.preventDefault();
                board.activeLayerId = null;
                updateControls();
                render();
                setStatus("Layer deselected; Copy uses the canvas.");
            }
            return;
        }

        if (event.key === "Enter" && state.tool === "cutout") {
            if (state.cutout?.polygonPoints.length >= 3) {
                event.preventDefault();
                commitPolygonCut(event.altKey);
                return;
            }
            if (cutoutHasActiveMask()) {
                event.preventDefault();
                void liftCutoutAsSticker();
                return;
            }
        }

        if (
            (event.key === "Delete" || event.key === "Backspace") &&
            state.tool === "cutout" &&
            state.cutout &&
            (state.cutout.polygonPoints.length > 0 ||
                state.cutout.undoStack.length > 0)
        ) {
            event.preventDefault();
            undoCutoutStep();
            return;
        }

        if (
            (event.key === "Delete" || event.key === "Backspace") &&
            activeLayer()
        ) {
            event.preventDefault();
            deleteActiveLayer();
            return;
        }

        const modifier = event.metaKey || event.ctrlKey;
        const lower = event.key.toLowerCase();

        if (!modifier) {
            if (lower === "v") {
                event.preventDefault();
                setTool("select");
                return;
            }
            if (lower === "k") {
                event.preventDefault();
                setTool("cutout");
                return;
            }
            if (lower === "p") {
                event.preventDefault();
                setTool("pencil");
                return;
            }
            if (lower === "l") {
                event.preventDefault();
                setTool("line");
                return;
            }
            if (lower === "w") {
                event.preventDefault();
                setTool("wand");
                return;
            }
            if (event.key === "0") {
                event.preventDefault();
                resetView();
                return;
            }
            if (event.key === "[" || event.key === "]") {
                const dir = event.key === "]" ? 1 : -1;
                if (state.tool === "cutout" && state.cutout?.aiMasks) {
                    event.preventDefault();
                    const scopes = ["part", "object", "whole"];
                    const idx = scopes.indexOf(state.cutoutPrefs.scope);
                    const nextIdx =
                        idx < 0
                            ? dir > 0
                                ? 1
                                : 0
                            : (idx + dir + scopes.length) % scopes.length;
                    state.cutoutPrefs.scope = scopes[nextIdx];
                    rebuildCutoutMask(state.cutout);
                    updateControls();
                    render();
                    return;
                }
                if (activeLayer()) {
                    event.preventDefault();
                    moveLayer(dir);
                    return;
                }
            }
            if (
                state.tool === "select" &&
                targetImage() &&
                ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(
                    event.key,
                )
            ) {
                event.preventDefault();
                const image = targetImage();
                const step = event.shiftKey ? 10 : 1;
                const dx =
                    event.key === "ArrowLeft"
                        ? -step
                        : event.key === "ArrowRight"
                          ? step
                          : 0;
                const dy =
                    event.key === "ArrowUp"
                        ? -step
                        : event.key === "ArrowDown"
                          ? step
                          : 0;
                commitImageTransform(
                    image,
                    {
                        x: Math.round(image.x + dx),
                        y: Math.round(image.y + dy),
                        width: image.width,
                        height: image.height,
                        rotation: image.rotation,
                    },
                    `Nudged ${image.name}.`,
                );
                return;
            }
            return;
        }

        if (lower === "z" && !event.shiftKey) {
            event.preventDefault();
            if (
                state.tool === "cutout" &&
                state.cutout &&
                (state.cutout.polygonPoints.length > 0 ||
                    state.cutout.undoStack.length > 0)
            ) {
                undoCutoutStep();
            } else {
                undo();
            }
        }
        if (lower === "c" && !window.getSelection()?.toString()) {
            event.preventDefault();
            void copyImage();
        }
        if (lower === "d" && !event.shiftKey) {
            event.preventDefault();
            void duplicateLayer();
        }
    });

    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") flushSave();
    });
    window.addEventListener("pagehide", flushSave);

    updateWidthLabel();
    updateToleranceLabel();
    setInkColor(colorInput.value);
    initialization = initializeEditor();
    void initialization;
})();
