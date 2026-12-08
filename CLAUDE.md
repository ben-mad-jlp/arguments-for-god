# Arguments for God

A three-night, teacher-led study for high-school students: the cosmological (Kalam), fine-tuning and moral arguments. Built on the same deck framework as `../thess-1` (the 1 Thessalonians study).

## How it's used
- Shown by the teacher on a **TV, not a projector**, once per night, from the packaged Electron app. Not a shared or public app.
- Each night shows a video after the hook (screen 3); the deck covers everything after it. The videos are Reasonable Faith's animations (YouTube channel drcraigvideos: Kalam 6CulBuMCLg0, Fine-Tuning EE76nwimuT0, Moral OxiAikEk2vU), downloaded for this private, one-time class use and bundled as `app/assets/video/nightN.mp4` so no internet is needed. That folder is gitignored; re-download with yt-dlp (H.264 + AAC MP4) if it's missing. Playback is in `wireVideos()` in deck.js (`<section data-video>`).

## Layout
- `app/deck.css`, `app/deck.js`: shared framework (1600×1000 stage, `.step` reveals, components). Night files add only their own screens.
- `app/night1.html` … `night3.html`: one deck per night. The ☰ menu switches nights.
- Each night has its own look in `app/theme-nightN.css`, loaded after `deck.css` (overrides only): Night 1 "Ember" (warm charcoal, light burst, Fraunces + Inter), Night 2 modern astronomy (night sky, hairlines, Sora; cyan accents, gold only for "life"), Night 3 black/white/red (Archivo condensed caps, Source Serif for examples). Fonts are bundled in `app/assets/fonts/`; the chosen mockups are in `mockups/`.
- `electron/main.js`: opens `AFG_NIGHT` (default `night1`); `AFG_DEBUG=1` for a window with reload.
- `docs/Source_Outline.md` is the original outline; `docs/NightN_Teacher_Guide.md` is what the teacher teaches from.
- `tools/shoot.js`: `npx electron tools/shoot.js app/night1.html .shots/n1 [0-based indexes]` screenshots each screen fully revealed. `.shots/` is gitignored.

## Style rules the user has asked for (carried over from thess-1)
- Questions are big (`h1.ask`; a follow-up is `h1.ask.alt`, in that night's accent color). **No highlighted words inside question headings.**
- No "Discussion" label above "Talk It Over".
- Keep wording short enough that no line leaves one word alone; check screenshots after every change.
- When the teacher guide changes, keep it in sync with the screens (screen numbers, questions, order).

## Building
`npm run pack`, then copy `dist/mac-arm64/Arguments for God.app` to `/Applications`. Check the app isn't running first (`pgrep -f "Arguments for God.app"`); replacing it while open leaves the old version on screen.
