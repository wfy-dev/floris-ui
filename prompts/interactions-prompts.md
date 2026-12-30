# Floris UI — Per-Interaction Motion Prompts Library

Every interactive component in Floris UI comes with its own copy-ready engineering prompt:

1. **Circular Ripple Theme Switch (View Transitions API)** — `document.startViewTransition()` + pointer-origin radial `clip-path: circle(0 -> maxRadius)` over `650ms cubic-bezier(0.22, 1, 0.36, 1)`.
2. **Draggable 3D Card Stack** — Pointer-capture drag with `rotate(dx * 0.08deg)`, `75px` flick threshold, and spring depth cascade (`scale = 1 - depth * 0.055`).
3. **3D Layered Specular Tilt Card** — `perspective: 1100px`, `preserve-3d`, `translateZ(24px / 32px / 42px)` depth layers, and pointer-tracked radial glare.
4. **WebGL GLSL Shader Studio** — Zero-dependency WebGL1 fragment shader supporting **Silk Fluid** (4-octave fBM domain warp), **Liquid Chrome** (specular wave distortion), and **MetaBalls** (`r²/d²` viscous merging) with 1-click PNG wallpaper export.
5. **macOS Physics Magnification Dock** — Single-row scrollable dock with cosine distance falloff (`scale = 1 + cos((1 - factor) * π/2) * 0.52`).
6. **iOS 26 Liquid Glass & Gooey Metaball Tab Bar** — SVG `feDisplacementMap` optical refraction + frosted glass + SVG `feColorMatrix(22 -9)` gooey dual-blob viscous tab switching + Dynamic Island + iOS Bottom Sheet.
7. **Magnetic & Liquid Morph CTA Buttons** — Dual-layer parallax magnetic pull, diagonal specular shimmer sweep, rotating `conic-gradient` border beam, and cursor-origin radial liquid fill.
8. **Kinetic Typography Trio (Scramble / Wave / Aurora)** — `requestAnimationFrame` cipher scramble decoder, staggered per-character spring wave with hover lift, and multi-stop theme aurora gradient flow.
9. **Constellation Gravity Particle Network** — DPR-aware 60fps Canvas 2D particle mesh with proximity links, cursor gravitational pull, and radial click shockwaves.
10. **Elastic Switch, Velocity-Tilt Slider & Hold-to-Confirm Ring** — Overshoot-spring squish toggle, drag-velocity-tilted floating slider bubble, and 800ms circular SVG hold-to-confirm ring.
11. **Proximity Border-Glow Bento Grid** — Linear/Fluent-style shared-coordinate radial border illumination across adjacent cards.
12. **3D Perspective Double-Sided Flip Card** — `perspective: 1100px` + `rotateY(180deg)` + Z-axis floating layers (`translateZ`) showcasing palette specs.
13. **Physics Gravity Theme Confetti Cannon** — 3D tumbling canvas confetti (`scale(1, cos(tilt))`) with Burst, Fountain, and Rain modes synced to active swatches.
14. **Light / Dark Split Curtain Reveal** — Zero-reflow `clip-path: inset()` pointer-captured before/after slider comparing Light & Dark modes live.

> Open the live showcase (`docs/index.html`) and click **`✦ 提示词`** on any of the 14 interactive cards to copy its reusable engineering prompt pre-filled with the exact hex tokens of any of the 27 palettes!
