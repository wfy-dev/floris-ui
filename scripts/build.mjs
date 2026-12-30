/**
 * Floris UI — Design Token & Asset Generator
 * -----------------------------------------------------------------------------
 * Single source of truth: tokens/palettes.json
 * Run `npm run build` (or `node scripts/build.mjs`) whenever you add a new
 * palette to tokens/palettes.json. It automatically generates:
 *   1. themes/css/floris-themes.css      (All themes × light/dark CSS vars)
 *   2. themes/css/<id>.css               (Individual theme CSS files)
 *   3. themes/tailwind/floris-v4.css     (Tailwind CSS v4 @theme integration)
 *   4. themes/shadcn/floris-shadcn.css   (shadcn/ui compatible CSS variables)
 *   5. themes/figma/floris-variables.json (Figma Variables JSON)
 *   6. assets/palettes/<id>.svg          (100% original vector swatch cards)
 *   7. docs/data/palettes.js             (ES module consumed by the showcase)
 *   8. Auto-synced palette gallery tables in README.md & README.zh-CN.md
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const dataPath = path.join(ROOT, 'tokens', 'palettes.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const { meta, palettes } = data;

// --- Color Math Helpers ------------------------------------------------------

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbToHsl({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn: h = (gn - bn) / d + (gn < bn ? 6 : 0); break;
      case gn: h = (bn - rn) / d + 2; break;
      case bn: h = (rn - gn) / d + 4; break;
    }
    h /= 6;
  }

  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// --- 1. CSS Variables --------------------------------------------------------

function modeVarsBlock(tokens, indent = '  ') {
  const map = {
    '--floris-bg': tokens.bg,
    '--floris-surface': tokens.surface,
    '--floris-surface-alt': tokens.surfaceAlt,
    '--floris-surface-tint': tokens.surfaceTint,
    '--floris-fg': tokens.fg,
    '--floris-fg-muted': tokens.fgMuted,
    '--floris-primary': tokens.primary,
    '--floris-primary-fg': tokens.primaryFg,
    '--floris-secondary': tokens.secondary,
    '--floris-secondary-fg': tokens.secondaryFg,
    '--floris-accent': tokens.accent,
    '--floris-accent-soft': tokens.accentSoft,
    '--floris-accent-fg': tokens.accentFg,
    '--floris-border': tokens.border,
    '--floris-ring': tokens.ring,
    '--floris-success': tokens.success,
    '--floris-warning': tokens.warning,
    '--floris-danger': tokens.danger,
  };
  return Object.entries(map)
    .map(([k, v]) => `${indent}${k}: ${v};`)
    .join('\n');
}

function swatchVarsBlock(swatches, indent = '  ') {
  return swatches
    .map((s) => `${indent}--floris-swatch-${s.key}: ${s.hex};`)
    .join('\n');
}

function buildCssFiles() {
  const outDir = path.join(ROOT, 'themes', 'css');
  ensureDir(outDir);

  const header = `/* ============================================================================
 * ${meta.name} v${meta.version} — Botanical Editorial CSS Variables
 * Generated automatically from tokens/palettes.json. Do not edit by hand.
 * ============================================================================ */\n\n`;

  let combined = header;

  palettes.forEach((p, idx) => {
    const isDefault = idx === 0;
    const lightSelector = isDefault
      ? `:root,\n[data-theme="${p.id}"],\n[data-theme="${p.id}"][data-mode="light"]`
      : `[data-theme="${p.id}"],\n[data-theme="${p.id}"][data-mode="light"]`;
    const darkSelector = isDefault
      ? `:root[data-mode="dark"],\n[data-theme="${p.id}"][data-mode="dark"]`
      : `[data-theme="${p.id}"][data-mode="dark"]`;

    const block =
      `/* --- ${p.name} (${p.nameZh}) --- */\n` +
      `${lightSelector} {\n` +
      `  color-scheme: light;\n` +
      `${modeVarsBlock(p.modes.light)}\n` +
      `${swatchVarsBlock(p.swatches)}\n` +
      `}\n\n` +
      `${darkSelector} {\n` +
      `  color-scheme: dark;\n` +
      `${modeVarsBlock(p.modes.dark)}\n` +
      `${swatchVarsBlock(p.swatches)}\n` +
      `}\n\n`;

    combined += block;
    fs.writeFileSync(path.join(outDir, `${p.id}.css`), header + block, 'utf8');
  });

  fs.writeFileSync(path.join(outDir, 'floris-themes.css'), combined, 'utf8');
  ensureDir(path.join(ROOT, 'docs'));
  fs.writeFileSync(path.join(ROOT, 'docs', 'floris-themes.css'), combined, 'utf8');
}

// --- 2. Tailwind CSS v4 @theme ----------------------------------------------

function buildTailwindFile() {
  const outDir = path.join(ROOT, 'themes', 'tailwind');
  ensureDir(outDir);

  const content = `/* ============================================================================
 * ${meta.name} v${meta.version} — Tailwind CSS v4 @theme Integration
 * Usage:
 *   @import "tailwindcss";
 *   @import "./themes/css/floris-themes.css";
 *   @import "./themes/tailwind/floris-v4.css";
 * ============================================================================ */

@theme inline {
  --color-background: var(--floris-bg);
  --color-surface: var(--floris-surface);
  --color-surface-alt: var(--floris-surface-alt);
  --color-surface-tint: var(--floris-surface-tint);
  --color-foreground: var(--floris-fg);
  --color-muted-foreground: var(--floris-fg-muted);

  --color-primary: var(--floris-primary);
  --color-primary-foreground: var(--floris-primary-fg);
  --color-secondary: var(--floris-secondary);
  --color-secondary-foreground: var(--floris-secondary-fg);
  --color-accent: var(--floris-accent);
  --color-accent-soft: var(--floris-accent-soft);
  --color-accent-foreground: var(--floris-accent-fg);

  --color-border: var(--floris-border);
  --color-ring: var(--floris-ring);
  --color-success: var(--floris-success);
  --color-warning: var(--floris-warning);
  --color-destructive: var(--floris-danger);

  --font-serif: "Cormorant Garamond", "Noto Serif SC", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", "Noto Sans SC", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}
`;

  fs.writeFileSync(path.join(outDir, 'floris-v4.css'), content, 'utf8');
}

// --- 3. shadcn/ui Theme Variables -------------------------------------------

function shadcnBlock(t) {
  const toHsl = (hex) => rgbToHsl(hexToRgb(hex));
  return [
    `  --background: ${toHsl(t.bg)};`,
    `  --foreground: ${toHsl(t.fg)};`,
    `  --card: ${toHsl(t.surface)};`,
    `  --card-foreground: ${toHsl(t.fg)};`,
    `  --popover: ${toHsl(t.surface)};`,
    `  --popover-foreground: ${toHsl(t.fg)};`,
    `  --primary: ${toHsl(t.primary)};`,
    `  --primary-foreground: ${toHsl(t.primaryFg)};`,
    `  --secondary: ${toHsl(t.secondary)};`,
    `  --secondary-foreground: ${toHsl(t.secondaryFg)};`,
    `  --muted: ${toHsl(t.surfaceAlt)};`,
    `  --muted-foreground: ${toHsl(t.fgMuted)};`,
    `  --accent: ${toHsl(t.accent)};`,
    `  --accent-foreground: ${toHsl(t.accentFg)};`,
    `  --destructive: ${toHsl(t.danger)};`,
    `  --destructive-foreground: 0 0% 100%;`,
    `  --border: ${toHsl(t.border)};`,
    `  --input: ${toHsl(t.border)};`,
    `  --ring: ${toHsl(t.ring)};`,
    `  --radius: 0.75rem;`,
  ].join('\n');
}

function buildShadcnFile() {
  const outDir = path.join(ROOT, 'themes', 'shadcn');
  ensureDir(outDir);

  let out = `/* ============================================================================
 * ${meta.name} v${meta.version} — shadcn/ui Compatible HSL Variables
 * Drop into your globals.css and toggle with data-theme="<id>" + .dark
 * ============================================================================ */\n\n`;

  palettes.forEach((p, idx) => {
    const lightSel = idx === 0 ? `:root,\n[data-theme="${p.id}"]` : `[data-theme="${p.id}"]`;
    const darkSel = idx === 0 ? `.dark,\n.dark[data-theme="${p.id}"]` : `.dark[data-theme="${p.id}"]`;
    out += `/* ${p.name} */\n${lightSel} {\n${shadcnBlock(p.modes.light)}\n}\n\n`;
    out += `${darkSel} {\n${shadcnBlock(p.modes.dark)}\n}\n\n`;
  });

  fs.writeFileSync(path.join(outDir, 'floris-shadcn.css'), out, 'utf8');
}

// --- 4. Figma Variables JSON -------------------------------------------------

function buildFigmaFile() {
  const outDir = path.join(ROOT, 'themes', 'figma');
  ensureDir(outDir);

  const collections = palettes.map((p) => ({
    name: `Floris / ${p.name}`,
    modes: ['Light', 'Dark'],
    variables: Object.keys(p.modes.light).map((tokenKey) => ({
      name: `semantic/${tokenKey}`,
      type: 'COLOR',
      valuesByMode: {
        Light: p.modes.light[tokenKey],
        Dark: p.modes.dark[tokenKey],
      },
    })),
    rawSwatches: p.swatches.map((s) => ({
      name: `swatch/${s.key}`,
      type: 'COLOR',
      role: s.role,
      value: s.hex,
    })),
  }));

  fs.writeFileSync(
    path.join(outDir, 'floris-variables.json'),
    JSON.stringify({ meta, collections }, null, 2),
    'utf8'
  );
}

// --- 5. Original Vector SVG Swatch Cards (for README, zero third-party photos)

function buildSvgCards() {
  const outDir = path.join(ROOT, 'assets', 'palettes');
  ensureDir(outDir);

  palettes.forEach((p) => {
    const width = 840;
    const height = 168;
    const padX = 24;
    const swatchGap = 10;
    const count = p.swatches.length;
    const swatchW = Math.floor((width - padX * 2 - swatchGap * (count - 1)) / count);
    const swatchH = 66;
    const swatchY = 66;

    const bg = p.modes.light.bg;
    const fg = p.modes.light.fg;
    const muted = p.modes.light.fgMuted;
    const border = p.modes.light.border;

    const swatchesSvg = p.swatches
      .map((s, i) => {
        const x = padX + i * (swatchW + swatchGap);
        const textOnSwatch = contrastRatio(s.hex, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#1E1C1A';
        return `
  <g transform="translate(${x}, ${swatchY})">
    <rect width="${swatchW}" height="${swatchH}" rx="10" fill="${s.hex}" stroke="${border}" stroke-opacity="0.45" />
    <text x="10" y="${swatchH - 12}" fill="${textOnSwatch}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="600">${s.hex}</text>
    <text x="2" y="${swatchH + 17}" fill="${fg}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" font-weight="600">${escapeXml(s.name)}</text>
    <text x="2" y="${swatchH + 31}" fill="${muted}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="10">${escapeXml(s.role)}</text>
  </g>`;
      })
      .join('');

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(p.name)} color palette">
  <rect width="${width}" height="${height}" rx="16" fill="${bg}" stroke="${border}" stroke-width="1.2" />
  <text x="${padX}" y="33" fill="${fg}" font-family="Georgia, 'Times New Roman', serif" font-size="20" font-weight="700">${escapeXml(p.name)}</text>
  <text x="${padX}" y="52" fill="${muted}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="12">${escapeXml(p.mood)}</text>
  <rect x="${width - padX - 108}" y="19" width="108" height="24" rx="12" fill="${p.modes.light.primary}" />
  <text x="${width - padX - 54}" y="35" text-anchor="middle" fill="${p.modes.light.primaryFg}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600">${p.swatches.length} Swatches</text>
  ${swatchesSvg}
</svg>
`;
    fs.writeFileSync(path.join(outDir, `${p.id}.svg`), svg, 'utf8');
  });
}

// --- 6. Showcase Data Module -------------------------------------------------

function buildShowcaseData() {
  const outDir = path.join(ROOT, 'docs', 'data');
  ensureDir(outDir);

  const enriched = palettes.map((p) => ({
    ...p,
    wcag: {
      lightPrimary: contrastRatio(p.modes.light.primary, p.modes.light.primaryFg),
      lightBody: contrastRatio(p.modes.light.fg, p.modes.light.bg),
      darkPrimary: contrastRatio(p.modes.dark.primary, p.modes.dark.primaryFg),
      darkBody: contrastRatio(p.modes.dark.fg, p.modes.dark.bg),
    },
  }));

  const js = `// Auto-generated from tokens/palettes.json by scripts/build.mjs
export const META = ${JSON.stringify(meta, null, 2)};
export const PALETTES = ${JSON.stringify(enriched, null, 2)};
`;
  fs.writeFileSync(path.join(outDir, 'palettes.js'), js, 'utf8');
}

// --- 7. Auto-generate AI Prompts Kit (prompts/) -----------------------------

function buildPromptsKit() {
  const outDir = path.join(ROOT, 'prompts');
  ensureDir(outDir);

  const tableEn = palettes
    .map((p) => {
      const l = p.modes.light;
      const d = p.modes.dark;
      return `| **${p.name}** (\`${p.id}\`) | \`${l.bg}\` / \`${l.primary}\` / \`${l.accent}\` | \`${d.bg}\` / \`${d.primary}\` / \`${d.accent}\` |`;
    })
    .join('\n');

  const webPrompt = `# Floris UI — Production Web UI/UX & Motion Prompt

Copy and paste the prompt below into Cursor, Antigravity, v0, Bolt, or Claude. Replace \`<THEME_NAME>\` with any Floris UI palette from the reference table below.

\`\`\`markdown
Act as a principal frontend engineer and interaction designer. Build this web application strictly following these **Floris UI — <THEME_NAME>** color tokens, typography rules, and concrete motion specifications:

1. Semantic Color Tokens (Light & Dark):
   - Never hardcode pure #000000, sterile #FFFFFF canvases, or default neon gradients.
   - Map all UI colors to CSS custom properties: --floris-bg, --floris-surface, --floris-surface-alt, --floris-fg, --floris-fg-muted, --floris-primary, --floris-primary-fg, --floris-secondary, --floris-accent, --floris-accent-soft, --floris-border, --floris-ring.
   - Keep body text contrast >= 7:1 (WCAG AAA) and interactive buttons >= 4.5:1 (WCAG AA). Never use pastel hues as text on light canvases.

2. Typography & Metrics:
   - Display serif (Cormorant Garamond / Noto Serif SC) + geometric sans (Plus Jakarta Sans / Noto Sans SC) + JetBrains Mono with \`font-variant-numeric: tabular-nums\`.

3. Concrete Micro-Interaction Specifications:
   - Spring Physics: Standardize transitions on \`cubic-bezier(0.22, 1, 0.36, 1)\` (or Framer Motion \`type: "spring", stiffness: 380, damping: 30\`).
   - Theme Ripple: Trigger \`document.startViewTransition()\` with a radial \`clip-path: circle(0px -> maxRadius at x y)\` over 650ms from the pointer click origin.
   - Tactile Cards: Track \`pointermove\` to render a \`360px\` radial spotlight tinted with \`--floris-accent-soft\`; apply a \`1.5px\` rotating \`conic-gradient\` border beam on hero/featured containers; use \`perspective: 1000px\` with max \`±12deg\` 3D tilt on showcase cards.
   - Navigation & Scroll: Animate active tab indicators via sliding pill geometry (\`offsetLeft\` / \`offsetWidth\`); reveal sections with \`IntersectionObserver\` (\`opacity: 0; filter: blur(8px); translateY(16px)\` -> clear, 60ms stagger) respecting \`prefers-reduced-motion\`.

4. Guardrails:
   - Zero horizontal overflow down to 360px viewport width; visible focus rings (--floris-ring) on all keyboard-focusable controls.
\`\`\`

## Palette Quick Reference

| Theme | Light (bg / primary / accent) | Dark (bg / primary / accent) |
| :--- | :--- | :--- |
${tableEn}
`;

  const mobilePrompt = `# Floris UI — Mobile App UI/UX Prompt (SwiftUI / Flutter / React Native / UniApp)

\`\`\`markdown
Design and implement a native-feeling mobile app interface strictly following **Floris UI — <THEME_NAME>**:

1. Mobile Semantic Tokens:
   - Support both Light Mode (warm daylight canvas) and OLED-friendly Dark Mode (low-glare grounded dark).
   - Never hardcode pure #000000 or pure #FFFFFF backgrounds.

2. Native Mobile Ergonomics & Motion Specs:
   - Touch Targets & Geometry: Minimum \`44×44pt\` touch targets, \`18–22pt\` card radii, full top/bottom safe-area insets.
   - Floating Glass Navigation: Frosted-glass bottom tab bar (\`backdrop-filter: blur(20px)\`) with active \`primary\` pill highlight and smooth \`280ms\` screen cross-fade.
   - Bottom Sheets & Alerts: Present detail views and quick actions in spring-animated Bottom Sheets (38×4pt grab handle + dimmed blur backdrop + \`cubic-bezier(0.22, 1, 0.36, 1)\`); surface status updates via expandable top pill banners (auto-dismiss after 2.2s).
   - Tactile Press: Apply \`active: scale(0.97)\` press damping on all interactive cards and buttons.
\`\`\`

## Palette Quick Reference

| Theme | Light (bg / primary / accent) | Dark (bg / primary / accent) |
| :--- | :--- | :--- |
${tableEn}
`;

  const cursorRules = `# .cursorrules / AGENTS.md — Floris UI Design System Rules

Drop this file into your project root so AI coding agents automatically follow Floris UI tokens and UX standards:

\`\`\`markdown
# Floris UI Design Rules
- Always use semantic CSS variables from \`themes/css/floris-themes.css\` (or Tailwind v4 tokens from \`themes/tailwind/floris-v4.css\`).
- Never use pure #000000 or uncalibrated pastel text on light backgrounds; keep body text >= 7:1 (WCAG AAA) and buttons >= 4.5:1 (WCAG AA).
- Every screen must support both \`data-mode="light"\` and \`data-mode="dark"\`.
- Use spring easing \`cubic-bezier(0.22, 1, 0.36, 1)\` for interactive transitions and ensure mobile viewports have >= 44px touch targets.
\`\`\`
`;

  const interactionsMd = `# Floris UI — Per-Interaction Motion Prompts Library

Every interactive component in Floris UI comes with its own copy-ready engineering prompt:

1. **Circular Ripple Theme Switch (View Transitions API)** — \`document.startViewTransition()\` + pointer-origin radial \`clip-path: circle(0 -> maxRadius)\` over \`650ms cubic-bezier(0.22, 1, 0.36, 1)\`.
2. **Draggable 3D Card Stack** — Pointer-capture drag with \`rotate(dx * 0.08deg)\`, \`75px\` flick threshold, and spring depth cascade (\`scale = 1 - depth * 0.055\`).
3. **3D Layered Specular Tilt Card** — \`perspective: 1100px\`, \`preserve-3d\`, \`translateZ(24px / 32px / 42px)\` depth layers, and pointer-tracked radial glare.
4. **WebGL GLSL Shader Studio** — Zero-dependency WebGL1 fragment shader supporting **Silk Fluid** (4-octave fBM domain warp), **Liquid Chrome** (specular wave distortion), and **MetaBalls** (\`r²/d²\` viscous merging) with 1-click PNG wallpaper export.
5. **macOS Physics Magnification Dock** — Single-row scrollable dock with cosine distance falloff (\`scale = 1 + cos((1 - factor) * π/2) * 0.52\`).
6. **iOS 26 Liquid Glass & Gooey Metaball Tab Bar** — SVG \`feDisplacementMap\` optical refraction + frosted glass + SVG \`feColorMatrix(22 -9)\` gooey dual-blob viscous tab switching + Dynamic Island + iOS Bottom Sheet.
7. **Magnetic & Liquid Morph CTA Buttons** — Dual-layer parallax magnetic pull, diagonal specular shimmer sweep, rotating \`conic-gradient\` border beam, and cursor-origin radial liquid fill.
8. **Kinetic Typography Trio (Scramble / Wave / Aurora)** — \`requestAnimationFrame\` cipher scramble decoder, staggered per-character spring wave with hover lift, and multi-stop theme aurora gradient flow.
9. **Constellation Gravity Particle Network** — DPR-aware 60fps Canvas 2D particle mesh with proximity links, cursor gravitational pull, and radial click shockwaves.
10. **Elastic Switch, Velocity-Tilt Slider & Hold-to-Confirm Ring** — Overshoot-spring squish toggle, drag-velocity-tilted floating slider bubble, and 800ms circular SVG hold-to-confirm ring.
11. **Proximity Border-Glow Bento Grid** — Linear/Fluent-style shared-coordinate radial border illumination across adjacent cards.
12. **3D Perspective Double-Sided Flip Card** — \`perspective: 1100px\` + \`rotateY(180deg)\` + Z-axis floating layers (\`translateZ\`) showcasing palette specs.
13. **Physics Gravity Theme Confetti Cannon** — 3D tumbling canvas confetti (\`scale(1, cos(tilt))\`) with Burst, Fountain, and Rain modes synced to active swatches.
14. **Light / Dark Split Curtain Reveal** — Zero-reflow \`clip-path: inset()\` pointer-captured before/after slider comparing Light & Dark modes live.

> Open the live showcase (\`docs/index.html\`) and click **\`✦ 提示词\`** on any of the 14 interactive cards to copy its reusable engineering prompt pre-filled with the exact hex tokens of any of the ${palettes.length} palettes!
`;

  const indexMd = `# Floris UI — AI Prompts Kit

Ready-to-paste prompts for **Cursor**, **Antigravity**, **v0**, **Bolt**, **Lovable**, and **Claude**:

- [Web UI Prompt](./web-ui-prompt.md) — Generate editorial websites, landing pages, and SaaS dashboards
- [Mobile App Prompt](./mobile-ui-prompt.md) — Generate iOS / Android / SwiftUI / Flutter / Mini-Program interfaces
- [Per-Interaction Prompts](./interactions-prompts.md) — Individual prompts for Liquid Glass, Gooey Tab Bar, WebGL Shaders, 3D Stack & Dock
- [Cursor / AGENTS.md Rules](./cursor-rules.md) — Persistent AI rules for any repository

> Tip: Open the interactive showcase (\`docs/index.html\`) and click **\`✦ 提示词\`** on any interactive card to copy prompts pre-filled with the exact hex tokens of your currently selected theme!
`;

  fs.writeFileSync(path.join(outDir, 'README.md'), indexMd, 'utf8');
  fs.writeFileSync(path.join(outDir, 'web-ui-prompt.md'), webPrompt, 'utf8');
  fs.writeFileSync(path.join(outDir, 'mobile-ui-prompt.md'), mobilePrompt, 'utf8');
  fs.writeFileSync(path.join(outDir, 'interactions-prompts.md'), interactionsMd, 'utf8');
  fs.writeFileSync(path.join(outDir, 'cursor-rules.md'), cursorRules, 'utf8');
}

// --- 8. Sync README Palette Sections (if markers exist) ----------------------

function buildReadmeGallery(lang) {
  const isZh = lang === 'zh';
  const rows = palettes.map((p) => {
    const title = isZh ? `### ${p.nameZh} · ${p.name}` : `### ${p.name}`;
    const mood = isZh ? `> ${p.moodZh} — ${p.descriptionZh}` : `> ${p.mood} — ${p.description}`;
    const hexList = p.swatches.map((s) => `\`${s.hex}\``).join(' · ');
    const wcagLight = contrastRatio(p.modes.light.fg, p.modes.light.bg);
    const wcagDark = contrastRatio(p.modes.dark.fg, p.modes.dark.bg);
    const metaLine = isZh
      ? `- **适用场景**：${p.useCasesZh.join(' / ')}　|　**正文对比度**：亮色 \`${wcagLight}:1\` · 暗色 \`${wcagDark}:1\` (WCAG AAA)`
      : `- **Best for**: ${p.useCases.join(' / ')} | **Body Contrast**: Light \`${wcagLight}:1\` · Dark \`${wcagDark}:1\` (WCAG AAA)`;
    return `${title}\n\n${mood}\n\n![${p.name}](./assets/palettes/${p.id}.svg)\n\n${metaLine}\n- **Tokens**: ${hexList}\n`;
  });
  return rows.join('\n');
}

function syncReadme(filePath, lang) {
  if (!fs.existsSync(filePath)) return;
  const startMarker = '<!-- FLORIS:PALETTES:START -->';
  const endMarker = '<!-- FLORIS:PALETTES:END -->';
  const content = fs.readFileSync(filePath, 'utf8');
  const startIdx = content.indexOf(startMarker);
  const endIdx = content.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1) return;

  const updated =
    content.slice(0, startIdx + startMarker.length) +
    '\n\n' +
    buildReadmeGallery(lang) +
    '\n' +
    content.slice(endIdx);
  fs.writeFileSync(filePath, updated, 'utf8');
}

// --- Execute Pipeline --------------------------------------------------------

buildCssFiles();
buildTailwindFile();
buildShadcnFile();
buildFigmaFile();
buildSvgCards();
buildShowcaseData();
buildPromptsKit();
syncReadme(path.join(ROOT, 'README.md'), 'en');
syncReadme(path.join(ROOT, 'README.zh-CN.md'), 'zh');

console.log(`✓ Built Floris UI tokens & assets for ${palettes.length} palettes.`);
