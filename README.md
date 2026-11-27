# ivaylo.xyz

Personal website and data-science blog of Ivaylo Sakelariev, built with **Astro + MDX** in a Vintage Pen-Plotter / Scientific Lab aesthetic.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Writing a New Post with Visualizations

Create a new `.mdx` file in `src/content/posts/` (e.g. `2026-12-01-my-analysis.mdx`):

```mdx
---
title: "Заглавие на статията"
description: "Кратко резюме"
date: 2026-12-01
tags: ["python", "статистика"]
readingTime: "6 мин"
codeId: "POST // 05"
---

import PlotterFrame from '../../components/PlotterFrame.astro';
import Figure from '../../components/Figure.astro';
import HtmlEmbed from '../../components/HtmlEmbed.astro';
import Callout from '../../components/Callout.astro';
```

- **Math (KaTeX):** Use inline `$E = mc^2$` or block `$$...$$` formulas.
- **Standalone Plotly / Altair / Marimo HTML embeds:** Place exported `.html` files in `public/embeds/` and embed them with `<HtmlEmbed src="/embeds/my-chart.html" figId="FIG. 01" title="..." />` (supports optional `previewImage` for click-to-load on heavy charts).
- **Custom interactive SVG / JS widgets:** Create a component in `src/components/charts/` wrapped in `<PlotterFrame wide={true}>` so it breaks out wider than the prose column and inherits light/dark pen-plotter CSS tokens automatically (`--pen-teal`, `--pen-rust`, `--pen-amber`, `--pen-blue`).
- **Drafts:** Set `draft: true` in frontmatter to keep a post hidden from production builds.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages on push to `master`. In **GitHub → Settings → Pages**, set **Source** to **GitHub Actions** (the custom domain `ivaylo.xyz` is preserved via `public/CNAME`).
