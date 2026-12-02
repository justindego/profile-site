# Profile site

Justin De Gois's interactive CV. Angular 20, standalone components, signals, zoneless change detection. No backend.

## Run it

```powershell
npm install
npm start          # http://localhost:4200
npm test           # unit tests (Karma)
npm run build      # output in dist/profile-site/browser
```

## Deployment

Every push to `main` runs `.github/workflows/deploy-pages.yml`: install, unit tests, build with
`--base-href /profile-site/`, then deploy to GitHub Pages at https://justindego.github.io/profile-site/.
A failing test stops the deploy. You can also run it by hand from the Actions tab (Run workflow).

One-time setup: Settings → Pages → Build and deployment → Source: **GitHub Actions**.

If the repo is ever renamed, or a custom domain is added, update `build:pages` in `package.json`
(use `--base-href /` for a custom domain or a `justindego.github.io` repo).

## Where things live

```
src/
  index.html               Page title, meta description, Google Fonts
  styles.css               Colour tokens (light + dark) and shared classes (.wrap, .tag, .btn, ...)
  app/
    app.ts / app.html      The page: sections stacked top to bottom
    models/                Interfaces and enums (Project, Pedal, TimelineEntry, ...)
    services/
      profile.service.ts   ALL the content. Edit this file to change the CV.
      project-filter.service.ts   Which pedals are on, and which projects that leaves
      theme.service.ts     Light / dark toggle, remembered in localStorage
    sections/              One folder per page section (hero, projects, receipt-demo, ...)
    shared-components/     Reusable pieces: pedal, project-card
```

Each component has its own `.ts`, `.html` and `.css` file.

## Common edits

- **Add a project:** add an entry to `projects` in `profile.service.ts`. Pick its `stack` from the pedal ids
  (`angular`, `dotnet`, `sql`, `mobile`, `cpp`, `ai`) so the filter finds it. Keep `details` empty for work projects:
  employer and client IP stays high level.
- **Add a pedal:** add the id to `StackId` in `models/pedal.model.ts`, then add the pedal to `pedals` in `profile.service.ts`.
- **Change colours:** edit the tokens at the top of `styles.css`. Both dark blocks must stay the same.

## Brand

The mark is a stomp-box pedal with a JD monogram: J in off-white, D in signal blue, red LED on.

- `public/brand/mark.svg`: full mark (knobs, LED, monogram). Use at 64px and up.
- `public/favicon.svg`: simplified mark for small sizes (no knobs). Also used as the header logo.
- `public/favicon.ico`: 16, 32 and 48px PNGs packed into one file, for older browsers.
- `public/apple-touch-icon.png`: 180px, for iOS home screens.
- `public/brand/github-avatar.svg` / `.png`: the mark on a blue field, 1024px, for GitHub and other profile pictures.

Colours: pedal `#20242b`, ink `#eef0ea`, signal blue `#8ea2ff` (field `#2443c9`), LED `#ff4a3d`.
`og:image` in `index.html` is relative; change it to a full URL once the site has a domain.

The receipt demo uses made-up sample data (`sampleReceipt` in `profile.service.ts`). It never calls a server.
