<div align="center">

# Floris UI

**Botanical Editorial Color System & Interactive UI/UX Kit**

*Curated natural palettes engineered into WCAG-verified Light & Dark design tokens for modern web interfaces.*

[English](./README.md) · [简体中文](./README.zh-CN.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-4A392E.svg?style=flat-square)](./LICENSE)
[![Themes](https://img.shields.io/badge/Themes-27%20Palettes%20×%20Light%2FDark-C96B85.svg?style=flat-square)](#palette-gallery)
[![WCAG](https://img.shields.io/badge/Accessibility-WCAG%20AA%2FAAA-2B5421.svg?style=flat-square)](#design-architecture)
[![Zero Dependencies](https://img.shields.io/badge/Build-Zero%20Dependencies-0F38B8.svg?style=flat-square)](#adding-new-palettes)

</div>

---

## Why Floris UI?

Most open-source color systems lean toward neon gradients or sterile corporate blues. **Floris UI** brings refined, low-fatigue natural palettes into production-ready **Web & Mobile UI/UX** engineering:

- **Editorial Harmony, Engineered for UI**: Every palette pairs warm ivory/paper canvases with grounded deep neutrals (espresso, rosewood, glazed charcoal) instead of harsh `#000000` / `#FFFFFF`.
- **WCAG AA / AAA Calibrated**: Pastel dominant hues are separated from interactive text tokens so buttons, body copy, and focus rings pass contrast checks in both **Light** and **Dark** modes.
- **Multi-Ecosystem Ready**: Generate **CSS Variables**, **Tailwind CSS v4 (`@theme`)**, **shadcn/ui HSL variables**, and **Figma Variables JSON** from a single JSON source of truth.
- **Interactive Web & Mobile UI Playground**: Preview every theme live across **Web Editorial**, **SaaS Web Dashboard**, **Mobile App UI** (iOS/Android mockups), and **Component Lab** templates with subtle micro-interactions inspired by *React Bits*, *Magic UI*, *Motion Primitives*, and *Codrops*.
- **100% Original Vector Assets**: All palette previews and showcase artwork are generated as clean, lightweight SVGs — **no third-party stock or reference photographs are included in this repository**.

---

## Palette Gallery

> All swatch cards below are auto-generated vector SVGs from [`tokens/palettes.json`](./tokens/palettes.json).

<!-- FLORIS:PALETTES:START -->

### Peony Blush & Ivory

> French Editorial · Romantic · Poised — Soft peony petals paired with warm cream ivory and grounded by deep walnut brown and espresso.

![Peony Blush & Ivory](./assets/palettes/peony-blush-ivory.svg)

- **Best for**: Editorial Magazine / Beauty & Fragrance / Personal Blog | **Body Contrast**: Light `15.31:1` · Dark `15.83:1` (WCAG AAA)
- **Tokens**: `#E99CB0` · `#F3F2E8` · `#F1D2DA` · `#C5C6C4` · `#CFC6B1` · `#4A392E` · `#201E1F`

### Celadon & Spring Blossom

> Eastern Zen · Serene · Botanical — Low-saturation celadon mist and spring lime balanced with orchid ivory, sakura blush, and deep branch moss.

![Celadon & Spring Blossom](./assets/palettes/celadon-spring-blossom.svg)

- **Best for**: Wellness App / Tea & Lifestyle / Calm Workspace | **Body Contrast**: Light `13.82:1` · Dark `15.81:1` (WCAG AAA)
- **Tokens**: `#B8D67C` · `#A6CCBA` · `#F5F4EE` · `#F0D3CE` · `#A89F6B` · `#5D6136` · `#E4BA57`

### Floral Blue & Lily

> Gallery Modern · High Contrast · Artistic — Electric cobalt blue and rust orange punctuation set against crisp lily ivory and dark espresso.

![Floral Blue & Lily](./assets/palettes/floral-blue-lily.svg)

- **Best for**: Creative SaaS / Design Portfolio / Modern Gallery | **Body Contrast**: Light `15.48:1` · Dark `16.67:1` (WCAG AAA)
- **Tokens**: `#0F38B8` · `#8FA7E5` · `#F6F4EE` · `#B73D19` · `#E6DCBF` · `#C4C5C8` · `#1F1B1E`

### Peony & Periwinkle Blue

> Dreamy · Editorial Chic · Bold Contrast — Romantic peony pink and periwinkle blue anchored by high-gloss glazed black and vintage paper.

![Peony & Periwinkle Blue](./assets/palettes/peony-periwinkle-blue.svg)

- **Best for**: Podcast & Audio / Creative Community / Indie Store | **Body Contrast**: Light `16.35:1` · Dark `16.62:1` (WCAG AAA)
- **Tokens**: `#EE99AF` · `#798CDC` · `#F7BAC7` · `#E2B7CE` · `#1A1719` · `#D6CDAE` · `#C7C5C2`

### Golden Sunflowers & Warm Earth

> Autumnal · Artisanal · Warmth — Sun-drenched golden yellow and amber ochre grounded by dark chocolate and tactile sage gray.

![Golden Sunflowers & Warm Earth](./assets/palettes/golden-sunflowers-earth.svg)

- **Best for**: Bakery & Cafe / Artisan Crafts / Knowledge Reader | **Body Contrast**: Light `15.42:1` · Dark `16.37:1` (WCAG AAA)
- **Tokens**: `#E89E14` · `#451508` · `#855219` · `#697835` · `#F5F4EE` · `#939B93` · `#1D1C1D`

### Lavender & White Blossom

> Poetic · Minimalist · Ethereal — Ethereal lavender violet and pure white petals set against warm olive walls and muted celadon.

![Lavender & White Blossom](./assets/palettes/lavender-white-blossom.svg)

- **Best for**: Minimal Writing / Art Exhibition / Fragrance Brand | **Body Contrast**: Light `14.01:1` · Dark `16.78:1` (WCAG AAA)
- **Tokens**: `#A692C6` · `#FAF8F4` · `#8C9384` · `#A8B89C` · `#D4C992` · `#687A38` · `#43372B`

### Sunlit Gold & Tangerine Lily

> Vibrant · Energetic · Retro Pop — Luminous sunny gold and tangerine orange lifted by periwinkle blue and grounded by speckled umber.

![Sunlit Gold & Tangerine Lily](./assets/palettes/sunlit-gold-tangerine.svg)

- **Best for**: Event Landing / Social Product / Data Visualization | **Body Contrast**: Light `14.17:1` · Dark `16.75:1` (WCAG AAA)
- **Tokens**: `#F2B818` · `#E86310` · `#F7F7F5` · `#8294DC` · `#698330` · `#453935` · `#EAE4D2`

### Oriental Chrysanthemum & Pine

> Neo-Chinese · Regal · Classical Zen — Crisp chrysanthemum green and pine emerald juxtaposed with winterberry red and rosewood black.

![Oriental Chrysanthemum & Pine](./assets/palettes/oriental-chrysanthemum-pine.svg)

- **Best for**: Cultural Commerce / Tea & Spirits / Heritage Brand | **Body Contrast**: Light `15.75:1` · Dark `17.08:1` (WCAG AAA)
- **Tokens**: `#D2E89F` · `#C8221B` · `#2B5421` · `#F6F8EF` · `#241B17` · `#9E8C76` · `#B8551E`

### Poppy Vermilion & Cobalt Blue

> Bold Editorial · Warm & Cool · Expressive — Vibrant poppy vermilion and tangerine paired with deep frosted cobalt and dark emerald grounding.

![Poppy Vermilion & Cobalt Blue](./assets/palettes/poppy-vermilion-cobalt.svg)

- **Best for**: Creative Agency / Editorial Cover / Brand Campaign | **Body Contrast**: Light `16.03:1` · Dark `16.58:1` (WCAG AAA)
- **Tokens**: `#D93616` · `#E86315` · `#FAF7EE` · `#1D3E6B` · `#E29882` · `#657D29` · `#101E1A`

### Blue Peony & Ink Wash

> Ink Wash · Scholarly · Refined — Ultramarine and mineral blue layered over warm xuan paper with focal ink black and stamen gold.

![Blue Peony & Ink Wash](./assets/palettes/blue-peony-ink-wash.svg)

- **Best for**: Reading App / Design System / Minimal SaaS | **Body Contrast**: Light `14.08:1` · Dark `15.45:1` (WCAG AAA)
- **Tokens**: `#2E538E` · `#6892C5` · `#B5C7DB` · `#E2DEC9` · `#222320` · `#7F807A` · `#D9B63E`

### Bougainvillea & White Wall

> Poetic · Jiangnan Ink · Vivid Accent — Vibrant magenta bougainvillea blooming against warm xuan white and architectural tile gray.

![Bougainvillea & White Wall](./assets/palettes/bougainvillea-white-wall.svg)

- **Best for**: Fashion Store / Lifestyle Media / Social App | **Body Contrast**: Light `13.58:1` · Dark `15.03:1` (WCAG AAA)
- **Tokens**: `#C23062` · `#D8638C` · `#EFECE5` · `#565654` · `#2B2A28` · `#8B8579` · `#BD5A60`

### Magpie & Red Plum

> Neo-Chinese · Festive · Crisp Ink — Cinnabar red plum and coral vermilion balanced with charcoal ink on warm xuan paper.

![Magpie & Red Plum](./assets/palettes/magpie-red-plum.svg)

- **Best for**: Cultural Brand / Editorial App / Luxury Retail | **Body Contrast**: Light `14.09:1` · Dark `15.84:1` (WCAG AAA)
- **Tokens**: `#C93B2B` · `#E36F56` · `#F1CFC4` · `#F4F0E4` · `#23211E` · `#6B6862` · `#C7954B`

### A Thousand Li of Rivers

> Song Dynasty · Mineral Jewel · Grand — Mineral azurite blue and malachite green layered over aged silk gold and pine smoke ink.

![A Thousand Li of Rivers](./assets/palettes/thousand-li-rivers.svg)

- **Best for**: Museum & Art / Data Dashboard / Premium Web | **Body Contrast**: Light `14.17:1` · Dark `15.55:1` (WCAG AAA)
- **Tokens**: `#0B91C4` · `#2CA87E` · `#C5A05B` · `#728B45` · `#8A6436` · `#1B9FA0` · `#21211C`

### Coastal Sunset & Lighthouse

> Impressionist · Romantic · Sun-Kissed — Warm sunset coral and golden glow meeting serene coastal teal and twilight mauve.

![Coastal Sunset & Lighthouse](./assets/palettes/coastal-sunset-lighthouse.svg)

- **Best for**: Travel App / Creator Portfolio / Wellness | **Body Contrast**: Light `14.4:1` · Dark `15.76:1` (WCAG AAA)
- **Tokens**: `#F48C59` · `#FCE28B` · `#E85A4F` · `#49959E` · `#8E7BA3` · `#F5EFE4` · `#4A332D`

### Golden Moonfall & Cobalt Night

> Cinematic · Dreamy · High Contrast — Luminous golden moon and amber cascade pouring into deep cobalt night and starry black.

![Golden Moonfall & Cobalt Night](./assets/palettes/golden-moonfall-cobalt.svg)

- **Best for**: Music & Media / AI Product / Dark-First App | **Body Contrast**: Light `16.84:1` · Dark `17.23:1` (WCAG AAA)
- **Tokens**: `#F8C81E` · `#EF840B` · `#103784` · `#3E90DC` · `#FEF0A6` · `#091944` · `#0B0D0F`

### Coastal Sailboat & Seafoam

> Calm Ocean · Breezy · Clean SaaS — Deep ocean teal and slate blue softened by seafoam aqua, impasto cream, and warm hull umber.

![Coastal Sailboat & Seafoam](./assets/palettes/coastal-sailboat-seafoam.svg)

- **Best for**: Fintech & SaaS / Weather & Health / Productivity | **Body Contrast**: Light `13.77:1` · Dark `15.51:1` (WCAG AAA)
- **Tokens**: `#1A6470` · `#3E688A` · `#5F9991` · `#E8E4D8` · `#8FA2A9` · `#8A7C67` · `#5E3328`

### Impression, Sunrise

> Monet Mist · Poetic · Atmospheric — Low-saturation misty cerulean and harbor slate sparked by luminous sunrise vermilion.

![Impression, Sunrise](./assets/palettes/impression-sunrise.svg)

- **Best for**: Editorial Blog / Design Studio / Mobile Journal | **Body Contrast**: Light `12.02:1` · Dark `15.28:1` (WCAG AAA)
- **Tokens**: `#E9613D` · `#638BA7` · `#E0A07A` · `#426884` · `#94A9A4` · `#C0AB92` · `#1E3140`

### Golden Dance & Midnight Blue

> Luxury · Dramatic · Romantic — Radiant sunlit gold and amber reflections glowing against midnight Prussian and abyssal navy.

![Golden Dance & Midnight Blue](./assets/palettes/golden-dance-midnight.svg)

- **Best for**: Luxury App / Event Keynote / Streaming UI | **Body Contrast**: Light `16.4:1` · Dark `16.84:1` (WCAG AAA)
- **Tokens**: `#F6C844` · `#D68E22` · `#0D2C4A` · `#1E5580` · `#FBE8A6` · `#3F7694` · `#081829`

### Lakeside Serenity at Dusk

> Pastoral · Healing · Soft Oil — Gentle sunset gold and lakeside blue harmonized with meadow olive and reed umber.

![Lakeside Serenity at Dusk](./assets/palettes/lakeside-serenity-dusk.svg)

- **Best for**: Habit & Notes / Family App / Calm Reader | **Body Contrast**: Light `13.07:1` · Dark `14.78:1` (WCAG AAA)
- **Tokens**: `#F0C67F` · `#8FA6C7` · `#7B8854` · `#EFEAE0` · `#686E89` · `#E39458` · `#4B4236`

### Blue Forest & White Egrets

> Watercolor · Ethereal · Fresh — Deep forest ultramarine and misty cerulean balanced with wetland moss, egret ivory, and firefly gold.

![Blue Forest & White Egrets](./assets/palettes/blue-forest-egrets.svg)

- **Best for**: Mindfulness App / Cloud SaaS / Education | **Body Contrast**: Light `14.23:1` · Dark `16.42:1` (WCAG AAA)
- **Tokens**: `#235296` · `#5F8EC9` · `#C4D7EC` · `#5F9268` · `#9CC69A` · `#F5F6F2` · `#E9D47C`

### Antique Gold & Rust Rose

> Baroque Oil · Rich · Timeless — Rich rust rose and antique gold illuminated by turquoise gem and grounded in dark umber.

![Antique Gold & Rust Rose](./assets/palettes/antique-gold-rust-rose.svg)

- **Best for**: Art & Collectibles / Editorial Magazine / Craft Brand | **Body Contrast**: Light `14.5:1` · Dark `15.82:1` (WCAG AAA)
- **Tokens**: `#9C3D22` · `#C58E2B` · `#74311E` · `#DFB38A` · `#3F5B67` · `#289690` · `#2B1D16`

### Clematis & Cobalt Blue

> Velvet Noir · Painterly · Regal — Deep plum violet, burgundy wine, and royal cobalt lifted by butter yellow and lilac mist.

![Clematis & Cobalt Blue](./assets/palettes/clematis-cobalt-blue.svg)

- **Best for**: Podcast & Audio / Boutique Studio / Night Reader | **Body Contrast**: Light `16.16:1` · Dark `16.76:1` (WCAG AAA)
- **Tokens**: `#4A195A` · `#58111A` · `#1341A4` · `#ECCD61` · `#9477A8` · `#8A9FA9` · `#C4C7C8`

### Golden Trumpet & Plumbago

> Modern Pop · Crisp Contrast · Chic — Vibrant golden yellow and soft periwinkle blue grounded by denim slate and obsidian glazed black.

![Golden Trumpet & Plumbago](./assets/palettes/golden-trumpet-plumbago.svg)

- **Best for**: Consumer App / Product Launch / Interactive Dashboard | **Body Contrast**: Light `16.98:1` · Dark `16.84:1` (WCAG AAA)
- **Tokens**: `#F8C60C` · `#8391DC` · `#466275` · `#A59E94` · `#5D3F31` · `#C5C8C7` · `#151414`

### Blue Chrysanthemum & Porcelain

> Eastern Elegance · Porcelain · Warm Wood — Crisp porcelain blue and frost sky blooms paired with pine needle green, warm wall peach, and rich walnut wood.

![Blue Chrysanthemum & Porcelain](./assets/palettes/blue-chrysanthemum-porcelain.svg)

- **Best for**: Cultural Brand / Tea & Ceramics / Editorial Portfolio | **Body Contrast**: Light `15.5:1` · Dark `16.21:1` (WCAG AAA)
- **Tokens**: `#3D6FA6` · `#7BA5CE` · `#234224` · `#E8C9AE` · `#F0EBE1` · `#6B472E` · `#332118`

### Crimson Dahlia & White Plum

> Dramatic Oriental · Velvet · Poised — Deep velvet burgundy and crimson chrysanthemum blossoms poised over silk ivory, white plum, gnarled bark, and aged bronze.

![Crimson Dahlia & White Plum](./assets/palettes/crimson-dahlia-white-plum.svg)

- **Best for**: Luxury Fashion / Art Exhibition / Wine & Culinary | **Body Contrast**: Light `14.41:1` · Dark `15.9:1` (WCAG AAA)
- **Tokens**: `#4A0E17` · `#8F1D2C` · `#B23A48` · `#F3EFE0` · `#E6E3DC` · `#4E3C2D` · `#242220`

### Butterfly Ranunculus & Pond Vase

> Monet Spring · Luminous · Airy — Luminous petal white and butter yellow ranunculus paired with sky glaze, cobalt ripple, stem green, and stamen gold.

![Butterfly Ranunculus & Pond Vase](./assets/palettes/butterfly-ranunculus-pond.svg)

- **Best for**: Lifestyle App / Botanical Studio / Creative Blog | **Body Contrast**: Light `13.83:1` · Dark `16.39:1` (WCAG AAA)
- **Tokens**: `#F7F7EB` · `#F2EA86` · `#6EBEDB` · `#3A6DC2` · `#87B0E0` · `#89B35C` · `#E8C138`

### Jinse · Fifty Strings

> Tang Poetry · Ethereal · Refined — Inspired by Li Shangyin's classic poem 'Jinse', blending mist blue and moon white with jade celadon, warm gold, dusk violet, and cuckoo crimson.

![Jinse · Fifty Strings](./assets/palettes/jinse-fifty-strings.svg)

- **Best for**: Music & Audio / Reading App / Cultural Museum | **Body Contrast**: Light `14.27:1` · Dark `15.53:1` (WCAG AAA)
- **Tokens**: `#6F8FA8` · `#E8EEF0` · `#A8C3B5` · `#C9A45C` · `#7A6B86` · `#8E3F45`

<!-- FLORIS:PALETTES:END -->

---

## Quick Start

### 1. Vanilla CSS / HTML

Include [`themes/css/floris-themes.css`](./themes/css/floris-themes.css) (or a single theme file from `themes/css/<id>.css`), then toggle themes with `data-theme` and `data-mode`:

```html
<html data-theme="floral-blue-lily" data-mode="light">
  <head>
    <link rel="stylesheet" href="./themes/css/floris-themes.css" />
  </head>
  <body style="background: var(--floris-bg); color: var(--floris-fg);">
    <button style="background: var(--floris-primary); color: var(--floris-primary-fg);">
      Explore Floris UI
    </button>
  </body>
</html>
```

### 2. Tailwind CSS v4

Import the base variables and the Tailwind v4 `@theme inline` bridge in your main CSS file:

```css
@import "tailwindcss";
@import "./themes/css/floris-themes.css";
@import "./themes/tailwind/floris-v4.css";
```

Then use semantic utilities anywhere: `bg-background text-foreground bg-primary text-primary-foreground border-border`.

### 3. shadcn/ui

Copy any theme block from [`themes/shadcn/floris-shadcn.css`](./themes/shadcn/floris-shadcn.css) directly into your `app/globals.css`. Both `:root` (light) and `.dark` (dark) HSL tokens are pre-computed.

### 4. Figma Variables

Import [`themes/figma/floris-variables.json`](./themes/figma/floris-variables.json) into Figma Variables to sync all Light/Dark semantic collections and raw swatches with your design files.

---

## AI Prompts (Cursor / Antigravity / v0 / Claude)

Want AI to build an entire Web or Mobile app using Floris UI in one shot? Use our ready-made prompt kit in [`prompts/`](./prompts/README.md) — or open the interactive showcase and click **03 · AI Prompt Studio** to copy prompts auto-hydrated with your selected theme's exact hex values:

- [`prompts/web-ui-prompt.md`](./prompts/web-ui-prompt.md) — Web apps, landing pages & SaaS dashboards
- [`prompts/mobile-ui-prompt.md`](./prompts/mobile-ui-prompt.md) — iOS, Android, SwiftUI, Flutter & Mini-Programs
- [`prompts/cursor-rules.md`](./prompts/cursor-rules.md) — Drop-in `.cursorrules` / `AGENTS.md` design rules

---

## Live Preview (Local, Docker & GitHub Pages)

Run the zero-dependency preview server locally (requires Node.js 18+):

```bash
npm run build
npm run dev
# Opens at http://127.0.0.1:4173
```

Or deploy with **Docker**:

```bash
docker compose up -d --build
# Opens at http://127.0.0.1:8088
```

To publish on **GitHub Pages**, push this repository to GitHub and enable **Settings → Pages → Source: GitHub Actions** (the included [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) deploys `docs/` automatically).

---

## Adding New Palettes

Floris UI is designed as a living collection. When you want to add a new color palette:

1. **Keep reference images local**: Any `.webp`, `.jpg`, or `.png` inspiration photos placed in this workspace are automatically excluded by [`.gitignore`](./.gitignore) so third-party photos never leak into Git.
2. **Add an entry to [`tokens/palettes.json`](./tokens/palettes.json)**: Define the palette `id`, bilingual metadata, 7 raw `swatches`, and `light` / `dark` semantic tokens.
3. **Run the build pipeline**:
   ```bash
   npm run build
   ```
   This single zero-dependency command automatically regenerates:
   - `themes/css/*.css`
   - `themes/tailwind/floris-v4.css`
   - `themes/shadcn/floris-shadcn.css`
   - `themes/figma/floris-variables.json`
   - `assets/palettes/<id>.svg` (vector swatch card)
   - `docs/data/palettes.js` & `docs/floris-themes.css`
   - The Palette Gallery tables in both `README.md` and `README.zh-CN.md`!

See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for the exact token schema and contrast guidelines.

---

## Design Architecture

Every theme maps its 7 raw botanical swatches into **18 semantic UI tokens**:

| Layer | Tokens | UX Purpose |
| :--- | :--- | :--- |
| **Canvas & Surface** | `--floris-bg`, `--floris-surface`, `--floris-surface-alt`, `--floris-surface-tint` | Warm low-glare reading canvas and layered cards |
| **Typography** | `--floris-fg`, `--floris-fg-muted` | Grounded dark inks & high-legibility secondary copy (AAA) |
| **Interactive** | `--floris-primary`, `--floris-primary-fg`, `--floris-secondary`, `--floris-secondary-fg` | Accessible buttons, active tabs, and chips |
| **Accent & Focus** | `--floris-accent`, `--floris-accent-soft`, `--floris-accent-fg`, `--floris-border`, `--floris-ring` | Editorial highlights, ambient glows, borders, and focus rings |
| **Feedback** | `--floris-success`, `--floris-warning`, `--floris-danger` | Theme-harmonized semantic alert states |

---

## Project Structure

```text
floris-ui/
├── tokens/
│   └── palettes.json           # Single source of truth for all palettes
├── scripts/
│   ├── build.mjs               # Zero-dependency token, SVG & README generator
│   └── serve.mjs               # Local preview server for docs/
├── themes/
│   ├── css/                    # Combined & per-theme CSS Variables
│   ├── tailwind/               # Tailwind CSS v4 @theme preset
│   ├── shadcn/                 # shadcn/ui HSL variable definitions
│   └── figma/                  # Figma Variables JSON
├── assets/
│   └── palettes/               # Auto-generated original SVG swatch cards
├── docs/                       # Interactive UI/UX Showcase (GitHub Pages root)
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── data/palettes.js
├── .github/workflows/pages.yml # Automated GitHub Pages deployment
├── README.md
├── README.zh-CN.md
├── CONTRIBUTING.md
└── LICENSE
```

---

## UI & Motion Inspirations

The interactive showcase in `docs/` draws interaction design inspiration from these outstanding open-source communities:

- [React Bits](https://github.com/DavidHDev/react-bits) — Spotlight hover cards & 3D perspective interactions
- [Magic UI](https://github.com/magicuidesign/magicui) — Conic border beams, shimmer CTAs, number tickers & marquees
- [Motion Primitives](https://github.com/ibelick/motion-primitives) — Spring-eased sliding tab pills & blur-to-sharp text reveals
- [shadcn/ui](https://github.com/shadcn-ui/ui) — Semantic token-first component architecture
- [Codrops](https://github.com/codrops) — Editorial typography & tactile visual rhythm

---

## License

Released under the [MIT License](./LICENSE). Free for personal and commercial projects.
