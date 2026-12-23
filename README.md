<img src="https://raw.githubusercontent.com/xena-studios/brand/main/github/website-banner.png" alt="XENA STUDIOS // WEBSITE: xenastudios.co. The studio's website. Astro, served by Cloudflare.">

# Xena Studios website

xenastudios.co: one page with what we make and where to find it. Astro, built to
static files, no client JavaScript, served by a Cloudflare Worker.

## Working on it

Node 24 and pnpm (`corepack enable`).

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm check     # Biome and astro check
pnpm build     # to dist/
```

| What                                                          | Where                                                                                                                                                                                                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The projects and links the page lists                         | [src/data/links.ts](src/data/links.ts)                                                                                                                                                                                                      |
| The pages                                                     | [src/pages/index.astro](src/pages/index.astro) and [src/pages/404.astro](src/pages/404.astro), on [src/layouts/Page.astro](src/layouts/Page.astro) (the head, the sky and the footer), styled by [src/styles/site.css](src/styles/site.css) |
| The logo                                                      | [src/components/XenaLogo.astro](src/components/XenaLogo.astro), from the [brand repository](https://github.com/xena-studios/brand)                                                                                                          |
| Favicon, iOS icon and link preview                            | [public/](public/), copied unchanged from the brand repository                                                                                                                                                                              |
| Security headers (a strict CSP: no scripts, no inline styles) | [public/_headers](public/_headers)                                                                                                                                                                                                          |

Add a project to `projects` in `links.ts`. The first one is lit; one that isn't out yet
has a `status` ("not released", "in the works") beside its name. `more` is the row of its
other sites. Colours, type and the horizon follow the
[brand](https://github.com/xena-studios/brand#the-studio).

## Deploying

A push to `main` deploys once CI passes (`.github/workflows/deploy.yml`), to the
`xena-website` Worker (`wrangler.jsonc`; studio Workers are named `xena-…`), with
`xenastudios.co` attached to it in Cloudflare. It needs, in the repository's `production`
environment: the secret `CLOUDFLARE_API_TOKEN` (the Xena Studios account token
`gh-website-deploy-2`: Workers Editor on that account, nothing else) and the variable
`CLOUDFLARE_ACCOUNT_ID`. Until they're set, a deploy only warns. Redeploy by hand from
Actions → Deploy → Run workflow.

## Changes

`main` takes changes through pull requests, squash-merged once CI passes, as in the other
repositories. Commit style, the sign-off and the two-week rule for dependencies are in the
organisation's [CONTRIBUTING.md](https://github.com/xena-studios/.github/blob/main/CONTRIBUTING.md);
security reports go privately, as its [SECURITY.md](https://github.com/xena-studios/.github/blob/main/SECURITY.md)
says.

## Licence

© Xena Studios, all rights reserved ([LICENSE](LICENSE)). The fonts are under their own
licences (JetBrains Mono: SIL Open Font License 1.1).
