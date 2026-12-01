# Portfolio and content dashboard

This React/Vite portfolio keeps its published website content in [`public/portfolio.json`](./public/portfolio.json). It does not use a database. The site reads that file at runtime, and the admin dashboard can commit changes to it through GitHub's Contents API.

## Open the dashboard

1. Run `npm install` and `npm run dev`, or open the deployed portfolio.
2. Skip the intro video if it is playing.
3. Double-click or double-tap the portfolio logo in the navigation bar.
4. Sign in with a GitHub fine-grained personal access token that has **Contents: Read and write** permission for this repository. The default repository fields are `Professor134/demoresume` on the `main` branch.
5. Edit Home, About, Skills, Projects, Certificates, Contact, Footer, Navigation, Resume, or Brand and design. Section previews let you select and drag components, resize them from the corner handle, and use arrow keys for precise placement. Text controls include font, size, color, transparency, width, border, and corner radius. Section backgrounds accept a color, image, or video one at a time; media paths offer folder suggestions. The main background video can either scrub with page scrolling or play normally. Drag skill badges in their preview and use the per-skill appearance controls; drag handles and arrow buttons reorder repeatable entries. Projects, skills, and certificates can be included in or excluded from the resume. Edits are saved as a draft in that browser.
6. To publish for other visitors, open **Publishing**, enter an optional commit comment, and select **Publish changes**. Uploaded media files are committed into categorized `public/media/` folders first, then `public/portfolio.json` is committed with their paths. Wait for the hosting provider's deployment to finish.

The portfolio's **Resume** navigation button opens a concise, ATS-friendly resume page that stays in light mode. **Download resume PDF** uses the browser's print dialog; select **Save as PDF**. A QR code linking to the portfolio is generated for the footer and resume; an optional QR image can replace it from the Resume dashboard section.

Create a repository-scoped token at [GitHub fine-grained personal access tokens](https://github.com/settings/personal-access-tokens/new). The dashboard checks that the account can write to the selected repository. GitHub token permissions should be limited to this repository.

## Images, drafts, and access

- Media fields accept a URL, a path to a file in `public/`, or uploaded files. Images are limited to 2 MB; video, audio, and Rive uploads are limited to 10 MB. Uploads stay in the local draft for preview and are written to `public/media/images/`, `public/media/videos/`, `public/media/audio/`, `public/media/rive/`, or `public/media/certificates/` when published. Existing public media is grouped in the same folders.
- Drafts stay in that browser's IndexedDB after editing and publishing. Use **Export current content** or **Export JSON** to download a backup.
- The token is held only in dashboard memory for the active page and is not included in local drafts or portfolio JSON. Sign in again after closing or reloading the page; do not use a shared or untrusted browser.
- Since this is a static website, GitHub is the source of truth for content shared with visitors. Editing a local draft alone does not publish it.
- Media files and `portfolio.json` use the custom commit comment. The GitHub Contents API commits each file separately, so a failed publish can leave unused media files on the branch; the portfolio JSON is updated only after all media uploads succeed.

## Development

- `npm run dev` — start the local Vite development server.
- `npm run build` — create the production build.
- `npm run lint` — run ESLint.
