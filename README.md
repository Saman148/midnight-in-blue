# MIDNIGHT IN BLUE

A static birthday experience for Mateo, built with vanilla HTML, CSS, JavaScript, and Canvas 2D. No build step, backend, database, external API, or API key is required.

## Run locally

Open `index.html` directly or serve this folder with a static server, for example:

```sh
python3 -m http.server 8000
```

## Experience

- A romantic yes/no opening and three sequential puzzles.
- A pixel cat game with keyboard and touch controls.
- A birthday letter from Harold, with the supplied Galician message and birthday audio.
- Local rain animation with a motion toggle and reduced-motion support.
- Two ambient tracks that rotate during the opening and puzzle stages; the birthday track takes over at the letter.

## GitHub Pages

This is a root-based static site. In **Settings → Pages**, select the `main` branch and `/ (root)`. The relative asset paths support the repository URL. Keep the included audio files in `assets/audio/` when publishing.
