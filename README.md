# PORTFOLIOWEBSITE

Personal portfolio of Aryan Sinha: quant research, engineering projects,
research writing, resume and contact links.

Live: https://portfoliowebsite-aryan-sinhas-projects-9f543562.vercel.app/

## What's here

The site was rebuilt from six hand-written HTML pages into a 3D, game-style
portfolio. There are two pieces in the repo:

- `game.html` - the current landing experience. A standalone three.js
  voxel world (three loaded from unpkg via an import map, no build step)
  where portfolio sections (projects, research, resume, contact) open as
  overlays. `index.html` redirects here.
- `src/` - a Vite + React + TypeScript version built with
  `@react-three/fiber`, `drei`, `postprocessing` and `framer-motion`:
  a scroll-driven "cycling" scene (`CyclingGame.tsx`) plus landing, about,
  projects, research, resume and contact pages. Project data lives in
  `src/data/projects.ts`.

Static assets used by both live in `public/` (`documents/` for the resume
and research PDFs, `images/projects/` for project thumbnails).

The previous static pages (`home.html`, `projects.html`, `research.html`,
`resume.html`, `contact.html`) were removed; the root-level images, videos
and PDFs they used are still in the repo.

## Stack

- three.js (standalone page) and React 18 + @react-three/fiber (Vite app)
- Vite 6, TypeScript 5
- framer-motion, react-router-dom
- Deployed on Vercel

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173 -> redirects to /game.html
```

`game.html` also works from any static server at the repo root, since it
pulls three.js from a CDN:

```bash
python3 -m http.server 8000   # http://localhost:8000
```

Build:

```bash
npm run build      # tsc -b && vite build -> dist/
```

Note: `vite build` only bundles `index.html` and copies `public/`.
`game.html` is not a Vite entry, so a deploy that serves `dist/` needs it
added as an input (or served from the repo root as a static site).

No environment variables are needed.

## Layout

```
index.html              Redirect to game.html
game.html               Standalone three.js portfolio world
public/documents/       Resume and research PDFs
public/images/          Headshot and project thumbnails
src/main.tsx            React entry
src/App.tsx             Renders the CyclingGame scene
src/pages/              Cycling scene and section pages
src/components/         Navbar, three.js scene manager
src/data/               Project list and navigation
src/layouts/            Root layout and page transitions
vite.config.ts          Vite + React plugin
```

## Contact

Aryan Sinha - [LinkedIn](https://www.linkedin.com/in/aryan-sinha-a0b294242/) - sinha.arya@northeastern.edu
