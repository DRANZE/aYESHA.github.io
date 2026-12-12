# Perspective by Ayesha

A four-page portfolio site (Intro, Why me, Services, Kind words) built with plain HTML, CSS and JavaScript. No build step and no dependencies.

## Files

- `index.html`: all four pages. Each page is a section the menu switches between (#intro, #why-me, #services, #proof).
- `css/style.css`: colours, type, layout and animation. The colours are variables at the top (`--bg`, `--fg`, `--sun`).
- `js/main.js`: the opening title card, page transitions, the changing role line, services, quotes and the BRIEF button.
- `assets/ayesha.webp`: the illustration of Ayesha.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.

## Deploy on GitHub Pages

1. Create a new repository on GitHub, for example `perspective`.
2. Upload everything in this folder to the repository root (keep the `css`, `js` and `assets` folders).
3. Go to Settings > Pages. Under "Build and deployment" choose "Deploy from a branch", pick `main` and `/ (root)`, then Save.
4. After about a minute the site is live at `https://YOUR-USERNAME.github.io/perspective/`.

To use `https://YOUR-USERNAME.github.io/`, name the repository `YOUR-USERNAME.github.io` instead.

## Things to edit

- **Testimonials**: the three quotes are placeholders. Replace them in `js/main.js` (the `qs` array) with real client words.
- **Contact**: the BRIEF button copies the word "BRIEF". To link to Instagram instead, change the button in `index.html` to an `<a href="https://instagram.com/YOUR-HANDLE">`.
- **Services and add-ons**: edit the `svc` array in `js/main.js` and the add-on chips in `index.html`.
- **Colours**: change the variables at the top of `css/style.css`.

The Google Fonts (Cormorant Garamond and Jost) load from the internet, so the site needs a connection to show them.
