# Portfolio and content dashboard

This React/Vite portfolio keeps its published website content in [`public/portfolio.json`](./public/portfolio.json). It does not use a database. The site reads that file at runtime, and the admin dashboard can commit changes through GitHub's Contents API.

## Open the dashboard

1. Run `npm install` and `npm run dev`, or open the deployed portfolio.
2. Skip the intro video if it is playing.
3. Double-click or double-tap the portfolio logo in the navigation bar.
4. Sign in with a GitHub fine-grained personal access token that has **Contents: Read and write** permission for this repository. The default repository fields are `Professor134/demoresume` on the `main` branch.
5. Edit Home, About, Skills, Projects, Certificates, Contact, Footer, Navigation, Resume, or Brand and design. Click a component in its preview and choose **Edit** for text and appearance controls; drag components to reposition and use their corner handle to resize. Skills are repositioned and resized in the preview rather than with numeric coordinate fields. Section appearance applies to the inner content panel. Projects, skills, and certificates can be included in or excluded from the resume.
6. On **Overview**, save named drafts, preview them, apply them, or edit and update them. Drafts are stored in this browser's IndexedDB; download a draft as its own JSON file when you need an external backup. Publishing is also on Overview: enter an optional commit comment and select **Publish changes**. Uploaded media files are committed into categorized `public/media/` folders first, then `public/portfolio.json` is committed with their paths. Wait for the hosting provider's deployment to finish.

The portfolio's **Resume** navigation button opens a concise, ATS-friendly resume page that stays in light mode. **Download resume PDF** uses the browser's print dialog; select **Save as PDF**. A QR code linking to the portfolio is generated for the footer and resume; an optional QR image can replace it from the Resume dashboard section.

Create a repository-scoped token at [GitHub fine-grained personal access tokens](https://github.com/settings/personal-access-tokens/new). The dashboard checks that the account can write to the selected repository. GitHub token permissions should be limited to this repository.

## Images, drafts, and access

- Media fields accept a URL, a path to a file in `public/`, or uploaded files. Images are limited to 2 MB; video, audio, and Rive uploads are limited to 10 MB. Uploads stay in the local draft for preview and are written to categorized folders under `public/media/` when published. Existing public media is grouped in the same folders.
- The working draft and named drafts stay in that browser's IndexedDB. Export current content or an individual named draft as JSON for backups. These are browser-stored drafts, not server-side JSON files, until you publish or download them.
- The token is held only in dashboard memory for the active page and is not included in local drafts or portfolio JSON. Sign in again after closing or reloading the page; do not use a shared or untrusted browser.
- Since this is a static website, GitHub is the source of truth for content shared with visitors. Editing a local draft alone does not publish it.
- Media files and `portfolio.json` use the custom commit comment. The GitHub Contents API commits each file separately, so a failed publish can leave unused media files on the branch; the portfolio JSON is updated only after all media uploads succeed.

## Development

- `npm run dev` — start the local Vite development server.
- `npm run build` — create the production build.
- `npm run lint` — run ESLint.
