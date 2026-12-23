# Changelog

All notable changes are listed here, newest first, following
[Conventional Commits](https://www.conventionalcommits.org).

## [Unreleased]

### Removed

- **EffectDupe** is off the page and its description: it's no longer in development.
- **The row of links under each project** (docs, cloud, source): each project links to its site
  only.

### Changed

- **The quietest grey** is a little lighter, so small text keeps a contrast of at least 4.5:1
  over the glow and the horizon.
- **Swoop** is the Minecraft client's name on the page and in its description. It isn't
  released yet, and says so beside its name, but now links to swoopclient.com.
- **The 404 page** is the home page's: the logo leads home, "404" in Ion Blue beside the
  line, then the way back as a link with its hover arrow, the footer, the sky
  and the arrival. Both pages share one layout (`src/layouts/Page.astro`).
- **Build files** go in `/assets`, as on Raptr's and Swoop's sites (it was `/_astro`), cached
  for good by `public/_headers`. The footer's links and copyright share a baseline.
- **Footer:** the copyright is in mono upper case, as the brand's footer rule says.
- **The Worker is `xena-website`**, as the studio's Workers are named (it was
  `xenastudios-website`); renamed in place, so xenastudios.co stayed attached.
- **Tagline:** "tools for hosting and playing games" (it was "game servers, and the tools
  to run them"), on the page, in its description and in the link preview from the brand
  repository.
- **Size:** the page scales with the window: 15px type on a phone, about 16.5px on a 13-inch
  laptop, 17px at most, with the column, logo and spacing in step.
- **Motion:** the page arrives once in order: the glow, the horizon rising, then the logo,
  the tagline, each project and the footer 60ms apart, and the footer's rule drawing in.
  Raptr's dot has a slow halo; a live project shows ↗ on hover and focus; footer links grow
  an underline. Only transform and opacity, a strong ease-out, hover only on real pointers,
  and fades with nothing moving for reduced motion.
- **The projects:** Raptr and the studio's Minecraft client (not released yet). One that
  isn't out shows its status beside its name.

### Added

- **InfusionMC**, the studio's Minecraft survival server, is on the page and in its
  description, in the works, with a link to infusionmc.net.
- **xenastudios.co, rebuilt** after the 2026-12-12 reset: one page with the studio, Raptr
  (the app, Raptr Cloud and its docs) and the brand repository, and links to GitHub and
  email. JetBrains Mono, Ion Blue on deep space, the brand's horizon; no client JavaScript
  and a strict CSP. Deploys to the same Worker as before.
