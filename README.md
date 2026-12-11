# MIDNIGHT IN BLUE

A small, static birthday world made for Mateo. It uses only HTML, CSS, browser JavaScript, Canvas 2D, and an optional audio file selected locally by the visitor. No build step, backend, database, external API, or API key is required.

## Run locally

Open `index.html` directly, or serve this folder with any static file server. For example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. The project has no package installation step.

## Explore

- **Rainy night:** the background rain is drawn on Canvas and can be switched off. It also respects the operating system's reduced-motion preference.
- **Little game:** collect three treats and find the lily. Use arrow keys or WASD, or the touch controls. There is no timer.
- **Art gallery:** empty frames are intentional until Mateo's artwork is selected and approved for sharing.
- **Music corner:** choose an audio file from your device; it is played locally and is not uploaded. The Deftones link points to the official site.
- **Birthday gift:** open and close the illustrated gift box.
- **Secret room:** enter `midnight`. This is a playful interaction only, not a security feature.
- **Birthday letter:** a short birthday note to Mateo.

## Customize safely

Use the existing sections in `index.html`, styles in `styles/main.css`, and focused scripts in `scripts/`. Keep artwork and audio rights in mind. Do not add personal or sensitive details without permission, and never put credentials or API keys in frontend files.

## GitHub Pages

This is a root-based static site. In the repository's **Settings → Pages**, choose the branch and `/ (root)` folder that contain `index.html`. The page and asset links use relative paths, so they also work when hosted under a repository path. After publishing, open the Pages URL and check the intro, rain toggle, keyboard and touch game controls, artwork placeholders, and audio picker on a phone-sized and desktop-sized viewport. No workflow or repository setting is changed by this project.
