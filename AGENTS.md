# Kathleen Carrasco portfolio

Static React + TypeScript + Vite. Use Node 22.12+ and npm ci. Run npm run dev locally and npm run build before deployment. The build type-checks and outputs dist for Netlify.

- Edit src/content.ts for copy, links, experience and projects. Keep the original résumé outside public and ignored. Keep the phone-free PDF private unless Kathleen explicitly approves publishing it again. Require permission before including employer screenshots or code links. Use Amario publicly for Friends Closet on the résumé. Hide missing links and unfinished content. Keep absent links undefined and never guess metrics or dates.
- Add compressed project images to public/work with meaningful alt text in the images array. Public files ship as-is. Review personal data before publishing.
- src/main.tsx holds section components. Keep semantic landmarks, keyboard-accessible details and visible focus. Check narrow and wide layouts after layout changes.
- src/style.css defines cream, charcoal, olive and sage tokens in :root. Preserve editorial serif titles, sans-serif body copy, whitespace and reduced motion. Artwork and favicon are local SVGs.
- Update index.html for search and sharing metadata. Keep dependencies minimal. No backend, secrets, tracking or remote fonts.

## Git workflow

- Start with `git status -sb`. Preserve unrelated changes and stage only intended files.
- Check author and committer with `git var GIT_AUTHOR_IDENT` and `git var GIT_COMMITTER_IDENT`. This portfolio uses Kathleen Carrasco <255940999+kathleenscarrasco@users.noreply.github.com> locally.
- Use focused checks for small edits and a production build at release milestones. Reuse valid results. Avoid redundant audits, repeated tests, and micro-commits.
- Review staged files and `git diff --cached --check`. Never commit credentials, private data, unpublished assets, temporary files, or build output.
- Commit completed, validated milestones with descriptive messages. Push validated changes only when authorized for the approved personal repository. Verify the remote and branch first. Never rewrite shared history or push employer code.

## Photo review

Keep originals in ignored `portfolio pics/`. Use metadata-free WebP pairs in ignored `photo-preview/` for local review only, named IMG_####-400.webp and IMG_####-800.webp (1200 for the lead portrait). Preserve 3:4 or 4:3 framing. No group shots without consent. The gallery in public/photos is live. Kathleen must explicitly approve each new or replacement image before publication. Then copy only its cleared derivatives to public/photos and update the photo entries in src/content.ts, plus src/main.tsx if the lead portrait or layout changes.
