# Kathleen Carrasco portfolio handoff

## Goal

Give internship recruiters a quick way to understand Kathleen’s engineering, AI, product, research and leadership work. Keep the site personal through the About story and photography. The current design and copy have been approved. Preserve the cream and olive palette, serif headlines, orbital artwork, responsive collage and understated captions.

## Current state

- Repository: [kathleenscarrasco/kathleen-portfolio](https://github.com/kathleenscarrasco/kathleen-portfolio). At handoff, `main` and the local `origin/main` reference both point to `32883ac`.
- Production: [kathleencarrasco.com](https://kathleencarrasco.com/). The existing Netlify site is `kathleen-carrasco`. Pushes to `main` trigger production builds. The last live check confirmed `32883ac` and both replacement photos at 1440 and 390 px. HTTPS and www-to-apex redirects passed at launch. Current remote settings are unverified in this handoff.
- The root-level `Kathleen_Carrasco_Portfolio.pdf` is a private local file ignored by Git. Leave it alone and stage files by name. It is outside the deployment directory.
- The last PDF export was four letter-size pages with five expanded technical notes, the full camera roll, and the domain in the bottom-right corner of each page. The local export helper is in ignored `.local-only/tmp/pdfs/print-portfolio.cjs`. It depends on local tools and a preview at port 4173. The root PDF is identical to the export in `.local-only/output/pdf/`. The helper also uses the Playwright copy in Codex’s local cache, so it stops working if that cache is removed. Its availability on another machine is unverified.

## Where to edit

| File | Purpose |
| --- | --- |
| `src/content.ts` | Profile, contact links, projects, experience, leadership, toolkit, photo order, alt text and captions. |
| `src/main.tsx` | Hero, selected work, timeline, toolkit, About, photo rendering and contact. Native details and summary elements provide keyboard-accessible expansion. |
| `src/style.css` | Design tokens, responsive rules and reduced motion. Collage placement depends on figure order and the presence of a sixth figure. |
| `public/photos/`, `public/work/` | Approved WebP pairs and project artwork. Everything in public ships as-is. |
| `index.html` | Title, canonical URL, sharing metadata and lead portrait URL. |
| `vite.config.ts`, `netlify.toml` | Development file restrictions, production build, Node version, publish directory and security headers. |

## Recent changes

- `32883ac` replaced the guitar and running images with optimized pairs named `guitar-window` and `running-palo-alto`. Their original collage positions and captions are preserved.
- `3f4ddd2` removed the résumé button and public PDF at Kathleen’s request. The former PDF path returned 404 after deployment. Older Git history may contain the previously public phone-free PDF.
- `05d9886` published the cleared gallery, custom-domain metadata and site security policy. The AKPsi photo’s name tags and partial QR code were obscured.
- Earlier changes made Amario the lead story, exposed project results above the expandable notes, added the technical toolkit and revised the biography. The camera roll has 11 photos in desktop rows of 4, 3 and 4. The portrait and main collage add seven more.

## Decisions to preserve

- Use static React 19, TypeScript and Vite. Local artwork and system fonts keep hosting simple. No backend, tracking, remote fonts, or application secrets are needed.
- Use **Amario** publicly. The phone screens are labeled illustrations. Keep the private-beta label on its link. Only include approved employer assets and code links. Leave missing links undefined. Verify dates, metrics and claims before changing them.
- Keep both résumé versions private unless Kathleen explicitly approves republication. Keep originals in ignored `portfolio pics/` and previews in ignored `photo-preview/`. Publish only explicitly approved, metadata-free WebPs, with consent for groups. Use 400 and 800 px widths, or 400 and 1200 for the lead portrait.
- `Photograph` builds paths from the optional filename or the IMG_ prefix and ID. The lead width depends on ID `7473`. Update that check and sharing metadata together if replacing the lead. The journal’s second row is landscape. Preserve the row order and 3:4 portrait / 4:3 landscape framing.
- Read `AGENTS.md` before editing. Check status and identity, preserve unrelated changes, review staged paths and run `git diff --cached --check`. Commit validated milestones. Verify the approved remote and branch and obtain push authorization before triggering a release.

## Install, run and test

Run from the repository root with Node.js 22.12+ and npm. Netlify uses Node 22. No environment variables are required.

```sh
git status -sb
git var GIT_AUTHOR_IDENT
git var GIT_COMMITTER_IDENT
node --version
npm ci
npm run dev
```

Open the URL printed by Vite, normally http://localhost:5173/. Stop the server with Ctrl+C. For a focused TypeScript check use the following command.

```sh
npm run typecheck
```

For release validation, use the following commands. The build already runs the type-check and writes `dist/`. Preview normally serves http://localhost:4173/.

```sh
npm run build
npm run preview
```

There is no `npm test` script or committed automated browser suite. Use these focused browser checks after UI changes.

1. Check 390 px and 1440 px widths at normal zoom. Confirm the hero, project text and photo captions fit without horizontal scrolling.
2. Tab to the skip link, section links and five Technical notes summaries. Check visible focus and toggle each disclosure with Enter or Space.
3. Open About → More from my camera roll. Verify 18 photos load in total, the gallery expands and closes, and each image has useful alt text. Check the guitar and running photos after asset changes.
4. Check contact, social and project links. Confirm the résumé is absent and the build contains only intended public files. After an authorized push, verify the published Netlify commit matches GitHub main and check the live domain.

## Open tasks and known issues

- No confirmed release-blocking bug was outstanding at the last live check. New launch work is unverified until requested. Preserve the current release by default.
- Netlify’s badge was visible at launch. The Free team’s badge setting was locked. Whether that has since changed is unverified. Keep the existing plan.
- LinkedIn previously blocked automated requests while the profile opened normally in a signed-in browser. Verify manually if that check fails again. Current external service availability is unverified.
- The former résumé link opened a document service for the owner. That behavior could not be reproduced in a clean browser. Extension involvement is unverified. The link has since been removed.
- The optional next content milestone is replacing the illustrated Amario preview with cleared screenshots if Kathleen supplies and approves them. No further publication permission is implied.
