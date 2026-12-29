# .cursorrules / AGENTS.md — Floris UI Design System Rules

Drop this file into your project root so AI coding agents automatically follow Floris UI tokens and UX standards:

```markdown
# Floris UI Design Rules
- Always use semantic CSS variables from `themes/css/floris-themes.css` (or Tailwind v4 tokens from `themes/tailwind/floris-v4.css`).
- Never use pure #000000 or uncalibrated pastel text on light backgrounds; keep body text >= 7:1 (WCAG AAA) and buttons >= 4.5:1 (WCAG AA).
- Every screen must support both `data-mode="light"` and `data-mode="dark"`.
- Use spring easing `cubic-bezier(0.22, 1, 0.36, 1)` for interactive transitions and ensure mobile viewports have >= 44px touch targets.
```
