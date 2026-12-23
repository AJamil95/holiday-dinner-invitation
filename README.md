# Holiday Dinner Invitation

A simple, one-page Christmas dinner invitation built with Nuxt 4 and Vue.

## Requirements

- Node.js
- pnpm

## Getting started

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Nuxt to view the invitation.

## Customize the invitation

Edit the date, time, and address in `app/pages/index.vue`. The page is intentionally kept to one simple card; its layout and colors are in `app/assets/css/main.css`.

The invitation includes a small animated Santa decoration in the card corner. To replace it with a Santa or reindeer image/GIF, place the file in `public/images/` and set `decorationSrc` near the top of `app/pages/index.vue` to its public path, for example `/images/santa.gif`. The falling snow and sticker animations respect reduced-motion preferences.

Add a song you have permission to use at `public/music/navidad.mp3`. The page attempts autoplay on load; if the browser blocks it, visitors can start playback with the music button.

## Production

```bash
pnpm build
```
