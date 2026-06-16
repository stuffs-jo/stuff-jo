---
name: R3F WebGL in headless/screenshot env
description: Why R3F Canvas crashes in the screenshot tool and how to degrade gracefully
---

The Replit `screenshot` (app_preview) headless browser CANNOT create a WebGL context — `THREE.WebGLRenderer` throws "Error creating WebGL context", which trips Vite's dev runtime-error overlay and looks like a real crash. Real user browsers are fine.

**Rule:** Any React Three Fiber `<Canvas>` should degrade gracefully so the page never hard-crashes when WebGL is unavailable.

**How to apply:**
- Pre-detect support before mounting: create a throwaway `<canvas>` and check `getContext('webgl')`; render a non-3D fallback when it fails.
- ALSO wrap the `<Canvas>` in a React error boundary (getDerivedStateFromError → fallback) for renderer-init failures that slip past detection.
- The dev-only Vite overlay may still flash in the headless screenshot tool even when handled; that does NOT appear in production or real browsers. Judge real success by clean browser console logs + the fallback rendering, not the overlay.

**Why:** Saw the overlay repeatedly during screenshots; an error boundary alone did not suppress it (Vite HMR intercepts window errors), so pre-detection is what actually shows the fallback in headless.
