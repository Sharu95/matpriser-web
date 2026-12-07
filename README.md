# matpriser-web

Marketing site for the [Matpriser](https://www.matpriser.io) app. Static [Astro](https://astro.build) site, deployed to GitHub Pages.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:4321/matpriser-web
pnpm build      # tokens → type check → static build in dist/
pnpm preview
```

## Structure

```
tokens/tokens.json        design tokens (DTCG) – source of truth, see DESIGN.md
scripts/build-tokens.mjs  generates src/styles/tokens.css
src/i18n/                 all copy (nb + en) and FAQ
src/content/              privacy policy (markdown, nb + en)
src/components/           shared and home-page sections
src/views/                page views shared by both languages
src/pages/                routes: / /hjelp /personvern /en/ /en/help /en/privacy
```

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`. Repo settings → Pages → Source must be **GitHub Actions**.

The site is served under `https://sharanankulam.com/matpriser-web` by default (`base: /matpriser-web`).

To move it to `www.matpriser.io`:

1. Set the repository variables `SITE_URL=https://www.matpriser.io` and `BASE_PATH=/`.
2. Add `public/CNAME` with `www.matpriser.io`, and set the custom domain in the Pages settings.
3. Point DNS away from Squarespace: a `CNAME` record from `www` to `sharu95.github.io`.

Keep the `/hjelp` and `/personvern` paths. The App Store and Google Play listings link to them.
