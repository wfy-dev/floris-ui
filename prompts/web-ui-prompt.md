# Floris UI — Production Web UI/UX & Motion Prompt

Copy and paste the prompt below into Cursor, Antigravity, v0, Bolt, or Claude. Replace `<THEME_NAME>` with any Floris UI palette from the reference table below.

```markdown
Act as a principal frontend engineer and interaction designer. Build this web application strictly following these **Floris UI — <THEME_NAME>** color tokens, typography rules, and concrete motion specifications:

1. Semantic Color Tokens (Light & Dark):
   - Never hardcode pure #000000, sterile #FFFFFF canvases, or default neon gradients.
   - Map all UI colors to CSS custom properties: --floris-bg, --floris-surface, --floris-surface-alt, --floris-fg, --floris-fg-muted, --floris-primary, --floris-primary-fg, --floris-secondary, --floris-accent, --floris-accent-soft, --floris-border, --floris-ring.
   - Keep body text contrast >= 7:1 (WCAG AAA) and interactive buttons >= 4.5:1 (WCAG AA). Never use pastel hues as text on light canvases.

2. Typography & Metrics:
   - Display serif (Cormorant Garamond / Noto Serif SC) + geometric sans (Plus Jakarta Sans / Noto Sans SC) + JetBrains Mono with `font-variant-numeric: tabular-nums`.

3. Concrete Micro-Interaction Specifications:
   - Spring Physics: Standardize transitions on `cubic-bezier(0.22, 1, 0.36, 1)` (or Framer Motion `type: "spring", stiffness: 380, damping: 30`).
   - Theme Ripple: Trigger `document.startViewTransition()` with a radial `clip-path: circle(0px -> maxRadius at x y)` over 650ms from the pointer click origin.
   - Tactile Cards: Track `pointermove` to render a `360px` radial spotlight tinted with `--floris-accent-soft`; apply a `1.5px` rotating `conic-gradient` border beam on hero/featured containers; use `perspective: 1000px` with max `±12deg` 3D tilt on showcase cards.
   - Navigation & Scroll: Animate active tab indicators via sliding pill geometry (`offsetLeft` / `offsetWidth`); reveal sections with `IntersectionObserver` (`opacity: 0; filter: blur(8px); translateY(16px)` -> clear, 60ms stagger) respecting `prefers-reduced-motion`.

4. Guardrails:
   - Zero horizontal overflow down to 360px viewport width; visible focus rings (--floris-ring) on all keyboard-focusable controls.
```

## Palette Quick Reference

| Theme | Light (bg / primary / accent) | Dark (bg / primary / accent) |
| :--- | :--- | :--- |
| **Peony Blush & Ivory** (`peony-blush-ivory`) | `#F7F6F0` / `#4A392E` / `#C96B85` | `#1A1718` / `#E99CB0` / `#F1D2DA` |
| **Celadon & Spring Blossom** (`celadon-spring-blossom`) | `#F5F4EE` / `#4A512A` / `#5D6136` | `#181B14` / `#B8D67C` / `#E4BA57` |
| **Floral Blue & Lily** (`floral-blue-lily`) | `#F6F4EE` / `#0F38B8` / `#B73D19` | `#151418` / `#8FA7E5` / `#E66B45` |
| **Peony & Periwinkle Blue** (`peony-periwinkle-blue`) | `#F7F5F2` / `#4A5CB8` / `#C75A7B` | `#151316` / `#93A4EB` / `#EE99AF` |
| **Golden Sunflowers & Warm Earth** (`golden-sunflowers-earth`) | `#F5F4EE` / `#855219` / `#451508` | `#181615` / `#E89E14` / `#D88930` |
| **Lavender & White Blossom** (`lavender-white-blossom`) | `#FAF8F4` / `#6E5A94` / `#687A38` | `#19171B` / `#B8A5D8` / `#D4C992` |
| **Sunlit Gold & Tangerine Lily** (`sunlit-gold-tangerine`) | `#F7F7F5` / `#C94F08` / `#698330` | `#1A1614` / `#F2B818` / `#F27B30` |
| **Oriental Chrysanthemum & Pine** (`oriental-chrysanthemum-pine`) | `#F6F8EF` / `#2B5421` / `#C8221B` | `#181411` / `#D2E89F` / `#E34B44` |
| **Poppy Vermilion & Cobalt Blue** (`poppy-vermilion-cobalt`) | `#FAF7EE` / `#1D3E6B` / `#C42F12` | `#101A17` / `#F07549` / `#E86315` |
| **Blue Peony & Ink Wash** (`blue-peony-ink-wash`) | `#F4F2E8` / `#2E538E` / `#9B7C14` | `#16181A` / `#7EA7DA` / `#D9B63E` |
| **Bougainvillea & White Wall** (`bougainvillea-white-wall`) | `#F4F1EB` / `#B02756` / `#BD5A60` | `#191817` / `#EB789F` / `#E07980` |
| **Magpie & Red Plum** (`magpie-red-plum`) | `#F4F0E4` / `#B83324` / `#996D2A` | `#181614` / `#F07F68` / `#DDA95B` |
| **A Thousand Li of Rivers** (`thousand-li-rivers`) | `#F4F0E2` / `#09739C` / `#8A6436` | `#151816` / `#3FC4B8` / `#D9B56F` |
| **Coastal Sunset & Lighthouse** (`coastal-sunset-lighthouse`) | `#F7F2E9` / `#2F767F` / `#CC4338` | `#1B1514` / `#F49A6E` / `#FCE28B` |
| **Golden Moonfall & Cobalt Night** (`golden-moonfall-cobalt`) | `#F5F6FA` / `#103784` / `#C46404` | `#0B101D` / `#F8C81E` / `#EF840B` |
| **Coastal Sailboat & Seafoam** (`coastal-sailboat-seafoam`) | `#F3F2EC` / `#1A6470` / `#5E3328` | `#111A1D` / `#6EC2B7` / `#D69F7E` |
| **Impression, Sunrise** (`impression-sunrise`) | `#F2F3F0` / `#3A5E78` / `#CC4825` | `#131C24` / `#F07B5B` / `#E0A07A` |
| **Golden Dance & Midnight Blue** (`golden-dance-midnight`) | `#F6F5F0` / `#0D2C4A` / `#A66A0F` | `#081421` / `#F6C844` / `#FBE8A6` |
| **Lakeside Serenity at Dusk** (`lakeside-serenity-dusk`) | `#F4F1E8` / `#4D5A78` / `#B8662B` | `#1A1815` / `#F0C67F` / `#E39458` |
| **Blue Forest & White Egrets** (`blue-forest-egrets`) | `#F5F6F2` / `#235296` / `#3F784B` | `#101824` / `#7EAEEC` / `#E9D47C` |
| **Antique Gold & Rust Rose** (`antique-gold-rust-rose`) | `#F7F1E8` / `#9C3D22` / `#1E7A75` | `#1A1310` / `#E0A948` / `#3EC2BA` |
| **Clematis & Cobalt Blue** (`clematis-cobalt-blue`) | `#F4F3F6` / `#4A195A` / `#1341A4` | `#141018` / `#ECCD61` / `#8FAFF5` |
| **Golden Trumpet & Plumbago** (`golden-trumpet-plumbago`) | `#F6F6F3` / `#3A5263` / `#5D3F31` | `#141416` / `#F8C60C` / `#99A6EB` |
| **Blue Chrysanthemum & Porcelain** (`blue-chrysanthemum-porcelain`) | `#F6F2EB` / `#3D6FA6` / `#234224` | `#17120F` / `#7BA5CE` / `#E8C9AE` |
| **Crimson Dahlia & White Plum** (`crimson-dahlia-white-plum`) | `#F7F4EA` / `#8F1D2C` / `#4A0E17` | `#171414` / `#E06B79` / `#F3EFE0` |
| **Butterfly Ranunculus & Pond Vase** (`butterfly-ranunculus-pond`) | `#F7F7EB` / `#3A6DC2` / `#4E732B` | `#121820` / `#6EBEDB` / `#F2EA86` |
| **Jinse · Fifty Strings** (`jinse-fifty-strings`) | `#F3F6F7` / `#4B6982` / `#8E3F45` | `#15191E` / `#8FB0C9` / `#C9A45C` |
