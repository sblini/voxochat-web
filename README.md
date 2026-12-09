# Voxo Chat website

The public website for voxochat.com, built with [Astro](https://astro.build) and hosted on Cloudflare Pages.

## Pages

- `src/pages/index.astro`: the landing page
- `src/layouts/Base.astro`: shared page head (title, description, fonts, global styles)
- `public/`: files served as they are (favicon, security headers in `_headers`)

## Run it on your PC

Needs Node.js 22 or newer.

```
npm install
npm run dev
```

Then open http://localhost:4321.

## Publish

Every push to the `main` branch is built and published by Cloudflare Pages automatically.

Cloudflare Pages settings:

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION` = `22` |

## Notes

- The waitlist form does not save anything yet. Connect it to Brevo or Mailchimp (double opt-in) before launch.
- Everything in the hero room (people, names, messages) is an illustration, never real user content.
