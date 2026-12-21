# Kathleen Carrasco

[View my portfolio](https://kathleen-carrasco.netlify.app)

My portfolio brings together software engineering, AI, product development, and computational network science projects from my time at the University of Illinois Urbana-Champaign and beyond.

The site uses React, TypeScript, and Vite. It builds to static files, with no backend, API keys, or runtime services.

## Local development

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run typecheck` for a quick check or `npm run build` to type-check and generate `dist/`. Use `npm run preview` to inspect the production build.

## Updating the site

- Edit profile links, project details, and experience in `src/content.ts`.
- Section components live in `src/main.tsx`. Typography, colors, spacing, and responsive rules live in `src/style.css`.
- Update search and social metadata in `index.html`.
- Keep only publication-approved assets in `public/`. Use descriptive alt text for project screenshots and a phone-free PDF for the résumé.

Check mobile and desktop layouts, keyboard navigation, download links, and expanded project descriptions before release.

## Netlify

Import the GitHub repository and select `main` as the production branch. Netlify reads `netlify.toml` for the Node version, build command (`npm run build`), and publish directory (`dist`). No environment variables are required.
