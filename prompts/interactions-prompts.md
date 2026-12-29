# Floris UI — Per-Interaction Motion Prompts Library

Every interactive component in Floris UI comes with its own copy-ready engineering prompt:

1. **Circular Ripple Theme Switch (View Transitions API)** — `document.startViewTransition()` + pointer-origin radial `clip-path: circle(0 -> maxRadius)` over `650ms cubic-bezier(0.22, 1, 0.36, 1)`.
2. **Draggable 3D Card Stack** — Pointer-capture drag with `rotate(dx * 0.08deg)`, `75px` flick threshold, and spring depth cascade (`scale = 1 - depth * 0.055`).
3. **3D Layered Specular Tilt Card** — `perspective: 1100px`, `preserve-3d`, `translateZ(24px / 32px / 42px)` depth layers, and pointer-tracked radial glare.
4. **WebGL GLSL Shader Studio** — Zero-dependency WebGL1 fragment shader supporting **Silk Fluid** (4-octave fBM domain warp), **Liquid Chrome** (specular wave distortion), and **MetaBalls** (`r²/d²` viscous merging) with 1-click PNG wallpaper export.
5. **macOS Physics Magnification Dock** — Single-row scrollable dock with cosine distance falloff (`scale = 1 + cos((1 - factor) * π/2) * 0.52`).
6. **iOS 26 Liquid Glass & Gooey Metaball Tab Bar** — SVG `feDisplacementMap` optical refraction + frosted glass + SVG `feColorMatrix(22 -9)` gooey dual-blob viscous tab switching + Dynamic Island + iOS Bottom Sheet.

> Open the live showcase (`docs/index.html`) and click **`✦ 提示词`** on any card to copy its prompt pre-filled with the exact hex tokens of any of the 23 palettes!
