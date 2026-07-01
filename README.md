# reschip-website

Personal portfolio and technical blog of Andres Cruz Chipol. Built with Astro and deployed to [andreschipol.com](https://www.andreschipol.com).

## Stack

- **Framework** — Astro 5
- **Styling** — Vanilla CSS with a custom design system
- **Math rendering** — KaTeX via remark-math and rehype-katex
- **Syntax highlighting** — Shiki (built into Astro)
- **Analytics** — Google Tag Manager
- **Deployment** — GitHub Pages via GitHub Actions
- **Sitemap** — @astrojs/sitemap

## Project structure

```
src/
  components/   Reusable Astro components
  content/      Blog posts written in Markdown/MDX
  layouts/      Page shell (Layout.astro)
  pages/        File-based routes
  styles/       Global CSS and design tokens
public/         Static assets (images, robots.txt, etc.)
```

## Local development

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:4321`.

## Build

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

## Content

Blog posts live in `src/content/` as Markdown files. Each post requires the following frontmatter:

```yaml
---
title: "Post title"
description: "Short description for SEO and previews"
publishedDate: 2025-01-01
author: "Andres Cruz Chipol"
---
```

## License

Source code is MIT. Written content is copyright Andres Cruz Chipol.
<!-- rebuild trigger -->
