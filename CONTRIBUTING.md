# Contributing to Floris UI

Thank you for helping grow **Floris UI**!

## Important: Asset & Copyright Hygiene

- **Never commit third-party reference images** (such as `.webp`, `.jpg`, `.png`, etc.).
- `.gitignore` automatically ignores raster image files in the workspace. Please do not force-add (`git add -f`) any reference images.
- All palette previews in `assets/palettes/*.svg` are generated automatically from hex values in `tokens/palettes.json`.

## How to Add a New Palette

1. Open `tokens/palettes.json` and append a new object to the `palettes` array:
   - `id`: kebab-case identifier (e.g. `camellia-ink-mist`)
   - `name` / `nameZh`: English & Chinese titles
   - `mood` / `moodZh`: 3 short mood keywords
   - `useCases` / `useCasesZh`: 3 recommended UI scenarios
   - `description` / `descriptionZh`: 1-sentence color analysis
   - `swatches`: 7 raw color swatches (`key`, `name`, `nameZh`, `hex`, `role`)
   - `modes.light` & `modes.dark`: 18 semantic UI tokens
2. **Accessibility Check**:
   - Ensure `fg` on `bg` achieves at least **7:1 (WCAG AAA)**.
   - Ensure `primaryFg` on `primary` achieves at least **4.5:1 (WCAG AA)**.
3. Run the generator:
   ```bash
   npm run build
   ```
4. Preview your new palette in the live playground:
   ```bash
   npm run dev
   ```
5. Verify `git status` shows only code, JSON, CSS, Markdown, and generated `.svg` files — no raster reference images.
