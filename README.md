# Our Story 2027

A Vite site built with browser-native JavaScript. The three scrapbook sections, cassette player, slideshow, animations, shayaris, and letter are served as static project assets.

## Add or remove photographs

Put image files (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, or `.gif`) in `public/images/memories/` and keep their names in `public/images/memories/manifest.json`. The slideshow loads this manifest and builds photo URLs from Vite's base path. No slideshow code changes are needed when the manifest is updated.

The current project contains 27 photograph files, and all 27 are listed in the manifest. The audio player uses `public/audio/our-song.mp3`.

## Edit the words

- Shayaris: `src/content/shayaris.js`
- Letter: `src/content/letter.js`

## Local preview

```sh
pnpm install --frozen-lockfile
pnpm dev:local
```

Open `http://127.0.0.1:4173/`. The local preview is static and does not require environment variables or authentication.

To run Vite directly, use `pnpm dev`. To build the production site, use `pnpm run build`; the output is written to `dist/`.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds on Ubuntu with Node.js 22 and pnpm 11.25.0, then publishes `dist/` with GitHub Pages Actions. In GitHub, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Push to `main` or run the workflow manually.

GitHub Pages serves static files, so no login or server-side API is used by this deployment. Photo URLs on the deployed site are public.

## Server files

Existing Vercel-specific files remain in the repository, but this GitHub Pages workflow does not build or use them.
