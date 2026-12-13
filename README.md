# Bhaktapur Homestay

A static HTML, CSS and JavaScript website for a family-run Newari homestay in Bhaktapur, Nepal.

## Run locally

1. Extract the project folder.
2. Open the folder in VS Code.
3. Start `index.html` with Live Server (recommended), or run a local static server:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

No database, build step or package installation is required.

## Project structure

- `index.html` — all page sections and semantic markup.
- `css/style.css` — original design system, hero, loader, navigation, frames and core layout.
- `css/overrides.css` — editorial sections, responsive corrections and stability rules.
- `js/main.js` — loader-to-hero reveal, image map, navigation, gallery, lightbox, room carousel and page motion.
- `js/animations.js` — supporting photo reveals, family story scroll sequence and restrained parallax.
- `js/gsap.min.js` — locally bundled GSAP used by the existing loader transition.
- `assets/images/` — website photographs and visual assets.
- `assets/extra/` — original source photographs retained in the project.

## Important implementation notes

- The hero section and its existing loading/curtain transition are intentionally preserved.
- The full gallery is a JavaScript overlay opened through `#photos`; it is not a separate page section.
- Images referenced by `data-img` are mapped in `js/main.js`. When adding one, add its key and exact local path to `IMG`.
- The family storytelling section uses a single scroll controller in `js/animations.js`. Keep its three `data-family-step` and `data-family-image` items in sync.
- `css/responsive.css`, `css/animations.css` and `js/loader.js` were removed because they belonged to an older page structure and were not loaded by the current HTML.
- Use local image paths. Do not replace the existing photographs with remote stock images.

## Validation

The source is intended to run as a static site. Check the browser console, image Network requests and desktop/mobile layouts after making changes. Test at 1440px, 1280px, 768px, 390px and 360px widths. Also test with reduced motion enabled.
