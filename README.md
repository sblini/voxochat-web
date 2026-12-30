# Voxo Chat website

The public website for voxochat.com, built with [Astro](https://astro.build) and hosted on Cloudflare.

## Where things are

- `src/sections/`: the text and layout of each page, one file per page, in English
- `src/sections/timeline.html`: the What's new page, newest day first. For a new day, copy a day's block to the top and add the translations
- `src/i18n/`: the French, Arabic and Spanish text. Each line is "English": "translation". If you change an English sentence in a page, change it here too, or that sentence shows in English
- `src/site.config.js`: the Windows and Android download links (empty means the button says "Coming soon") and the wallet address (empty hides every login and buy button)
- `src/app.js`: prices, gifts, plans and the interactive parts
- `src/lib/pages.js`: page addresses and the menu
- `src/styles.css`: colours, fonts and shared looks
- `public/m/`: gifts, stickers and films

Addresses: `/rooms/` is English, `/fr/rooms/`, `/ar/rooms/` and `/es/rooms/` are the others.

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

- Everything in the sample rooms (names, messages, reels) is made up, never real user content.
- The people on the sample cameras, in the battle, reels, posts and stories are models from Pexels (free licence, pexels.com/license), never real members, and their names are made up. Files in `public/m/people/`. Always say so near them (the footer says it on every page).
- `src/battle.js` plays the sample gift battle: the same fire and ice as the app (decision 0101 in the app repo). It only runs while it is on screen, and stands still for visitors who ask for less movement.
- Still to add before launch: download links, final room prices, Privacy policy and Terms.
