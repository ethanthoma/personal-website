package main

import (
	"bufio"
	"bytes"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"fmt"
	"net"
	"net/http"
	"strings"

	"personal-website/services/webserver/highlight"
	"personal-website/services/webserver/layouts"
)

type responseWriter struct {
	http.ResponseWriter
	status int
	body   bytes.Buffer
}

func (rw *responseWriter) WriteHeader(code int) {
	rw.status = code
	// Defer the status line so middlewareCache can add ETag or short-circuit to 304.
}

func (rw *responseWriter) Write(b []byte) (int, error) {
	return rw.body.Write(b)
}

func (rw *responseWriter) Hijack() (net.Conn, *bufio.ReadWriter, error) {
	h, ok := rw.ResponseWriter.(http.Hijacker)
	if !ok {
		return nil, nil, fmt.Errorf("http.Hijacker is not implemented by the underlying http.ResponseWriter")
	}

	return h.Hijack()
}

// script-src needs 'unsafe-inline' (Cloudflare's edge-injected beacon rotates, can't hash)
// and 'unsafe-eval' (datastar evals data-on:* via new Function()). style-src is hash-only.
// HSTS is omitted because Cloudflare sets it at the edge.
//
// /tools/image-editor gets a route-scoped CSP + COOP/COEP so its lazy-loaded smart cutout
// worker can fetch Transformers.js + ONNX weights locally (user images never leave the browser)
// and use multi-threaded WASM SIMD when WebGPU is unavailable.
var (
	csp            = buildCSP(false)
	imageEditorCSP = buildCSP(true)
)

const (
	cfBeaconScriptOrigin = "https://static.cloudflareinsights.com"
	cfBeaconReportOrigin = "https://cloudflareinsights.com"
	jsdelivrOrigin       = "https://cdn.jsdelivr.net"
	hfOrigin             = "https://huggingface.co"
	hfCdnWildcard        = "https://*.hf.co"
)

func buildCSP(allowImageEditorML bool) string {
	styleHashes := cspHash(layouts.FontFacesInnerCSS) + " " + cspHash(highlight.CSS)
	scriptSrc := "'self' 'unsafe-inline' 'unsafe-eval' " + cfBeaconScriptOrigin
	imgSrc := "'self' data:"
	connectSrc := "'self' " + cfBeaconReportOrigin
	workerDirective := ""
	if allowImageEditorML {
		scriptSrc += " 'wasm-unsafe-eval' blob: " + jsdelivrOrigin
		imgSrc += " blob:"
		connectSrc += " blob: " + jsdelivrOrigin + " " + hfOrigin + " " + hfCdnWildcard
		// child-src mirrors worker-src for Firefox's nested pthread worker checks.
		workerDirective = "worker-src 'self' blob:; child-src 'self' blob:; "
	}
	return "default-src 'self'; " +
		"script-src " + scriptSrc + "; " +
		workerDirective +
		"style-src 'self' " + styleHashes + "; " +
		"img-src " + imgSrc + "; " +
		"font-src 'self'; " +
		"connect-src " + connectSrc + "; " +
		"frame-ancestors 'none'; " +
		"base-uri 'self'; " +
		"form-action 'self'; " +
		"object-src 'none'; " +
		"upgrade-insecure-requests"
}

func cspHash(content string) string {
	sum := sha256.Sum256([]byte(content))
	return "'sha256-" + base64.StdEncoding.EncodeToString(sum[:]) + "'"
}

const permissionsPolicy = "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()"

func isImageEditorRequest(path string) bool {
	return path == "/tools/image-editor" ||
		strings.HasSuffix(path, "/js/image-editor-cutout-worker.js") ||
		strings.HasSuffix(path, "/js/image-editor-selection-worker.js")
}

func middlewareSecurity(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		h := w.Header()
		if isImageEditorRequest(r.URL.Path) {
			h.Set("Content-Security-Policy", imageEditorCSP)
			// credentialless lets cross-origin CDN/HF fetches work without credentials while
			// enabling SharedArrayBuffer for multi-threaded WASM fallback on Chrome/Firefox.
			// Applied to both the page and its workers so module workers inherit the same policy.
			h.Set("Cross-Origin-Opener-Policy", "same-origin")
			h.Set("Cross-Origin-Embedder-Policy", "credentialless")
			h.Set("Cross-Origin-Resource-Policy", "same-origin")
		} else {
			h.Set("Content-Security-Policy", csp)
		}
		h.Set("Permissions-Policy", permissionsPolicy)
		h.Set("Referrer-Policy", "strict-origin-when-cross-origin")
		h.Set("X-Content-Type-Options", "nosniff")
		h.Set("X-Frame-Options", "DENY")
		next.ServeHTTP(w, r)
	})
}

func middlewareCache(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet {
			next.ServeHTTP(w, r)
			return
		}

		// ServeContent owns static validators (strong ETag, ranges); buffering would re-hash them and break ranges.
		if strings.HasPrefix(r.URL.Path, "/public/") || r.URL.Path == "/cv.pdf" {
			next.ServeHTTP(w, r)
			return
		}

		crw := &responseWriter{ResponseWriter: w, status: http.StatusOK}

		next.ServeHTTP(crw, r)

		bodyBytes := crw.body.Bytes()
		tag := eTag(bodyBytes)

		if etagMatch(r.Header.Get("If-None-Match"), tag) {
			w.WriteHeader(http.StatusNotModified)
			return
		}

		w.Header().Set("ETag", tag)
		w.WriteHeader(crw.status)
		w.Write(bodyBytes)
	})
}

func eTag(content []byte) string {
	hasher := sha256.New()
	hasher.Write(content)
	hash := hex.EncodeToString(hasher.Sum(nil))
	return fmt.Sprintf("W/\"%s\"", hash)
}

// Weak comparison per RFC 7232 2.3.2: match opaque-tag bodies, ignoring the W/ prefix.
func etagMatch(ifNoneMatch, serverTag string) bool {
	if ifNoneMatch == "" {
		return false
	}
	if strings.TrimSpace(ifNoneMatch) == "*" {
		return true
	}
	server := strings.TrimPrefix(serverTag, "W/")
	for _, candidate := range strings.Split(ifNoneMatch, ",") {
		candidate = strings.TrimSpace(candidate)
		candidate = strings.TrimPrefix(candidate, "W/")
		if candidate == server {
			return true
		}
	}
	return false
}
