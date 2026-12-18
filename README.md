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
src/i18n/                 all copy (nb + en), FAQ and feature landing pages (topics.ts)
src/content/              privacy policy (markdown, nb + en)
src/components/           shared and home-page sections
src/views/                page views shared by both languages
src/seo/                  schema.org JSON-LD and llms.txt generators
src/pages/                routes: / /hjelp /personvern, feature pages via [topic].astro,
                          the same under /en/, plus sitemap.xml, robots.txt, llms.txt, llms-full.txt
```

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`. Repo settings → Pages → Source must be **GitHub Actions**.

The site builds for `https://www.matpriser.io` by default (`base: /`, `public/CNAME`). Before the first deploy with these defaults:

1. Set the custom domain `www.matpriser.io` in Settings → Pages.
2. Point DNS away from Squarespace: a `CNAME` record from `www` to `sharu95.github.io`.
3. Remove the repository variables `SITE_URL` and `BASE_PATH`, or set them to the production values.

For a preview under a sub-path, set `SITE_URL=https://sharanankulam.com` and `BASE_PATH=/matpriser-web`.

Keep the `/hjelp` and `/personvern` paths. The App Store and Google Play listings link to them.

After launch, submit `https://www.matpriser.io/sitemap.xml` in Google Search Console and Bing Webmaster Tools. Bing also feeds ChatGPT search and Copilot.
