# Kathleen Carrasco portfolio

Static React + TypeScript + Vite. Use Node 22.12+ and npm ci. Run npm run dev locally and npm run build before deployment. The build type-checks and outputs dist for Netlify.

- Edit src/content.ts for copy, links, experience and projects. Keep the original résumé outside public and ignored. Only publish a phone-free PDF. Require permission before including employer screenshots or code links. Use Amario publicly for Friends Closet on the résumé. Hide missing links and unfinished content. Keep absent links undefined and never guess metrics or dates.
- Add compressed project images to public/work with meaningful alt text in the images array. Public files ship as-is. Review personal data before publishing.
- src/main.tsx holds section components. Keep semantic landmarks, keyboard-accessible details and visible focus. Check narrow and wide layouts after layout changes.
- src/style.css defines cream, charcoal, olive and sage tokens in :root. Preserve editorial serif titles, sans-serif body copy, whitespace and reduced motion. Artwork and favicon are local SVGs.
- Update index.html for search and sharing metadata. Keep dependencies minimal. No backend, secrets, tracking or remote fonts.
