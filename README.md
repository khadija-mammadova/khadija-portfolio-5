# Khadija Mammadova's Portfolio

Personal portfolio for Khadija Mammadova, a freshman Mathematics student at ADA University. This static website was created for the individual SITE 1101 — Principles of Information Systems project.

## Pages

- **Home** (`index.html`) — introduction, current interests, and portfolio links.
- **About** (`about.html`) — academic interests, cinema, and creative building.
- **Projects** (`projects.html`) — Logic Gates, Hour of Code, and Robotics project work.
- **Memories** (`memories.html`) — campus photo journal with an accessible image lightbox.
- **Game** (`game.html`) — *Khadija's Multiverse: Beyond the Screen*, a three-dimension, eleven-mission interactive experience.

## Multiverse experience

Choose Mathematics, Physics, or Chemistry missions inspired by familiar screen stories. Interactive challenges include probability, deductive logic, symmetry, wave speed, kinetic energy, pH classification, dilution, rhythm, expected value, and exponential growth. First-time mission completion awards 100 XP; progress, ranks, and unlocked learning cards are saved in browser local storage when available. The game uses original CSS-based space visuals and optional, user-enabled tones; it does not use film clips, posters, or music.

Story premises are identified as fictional, and educational explanations distinguish them from real science and mathematics. The Hour of Code activity details are marked for confirmation because the supplied project materials do not verify the exact activity or personal learning outcomes.

## Technology

- HTML5, CSS3, and vanilla JavaScript
- Browser local storage for optional game progress persistence
- Google Fonts: Playfair Display and DM Sans
- No build step, backend, API key, or third-party game framework

## Project structure

```text
.
├── index.html
├── about.html
├── projects.html
├── memories.html
├── game.html
├── style.css
├── script.js
├── game.css
├── game.js
├── game-data.js
├── README.md
├── .gitignore
└── images/
```

Images are kept in `images/` and referenced with relative paths so the site works from the GitHub Pages repository subdirectory.

## Run locally

1. Open this folder in VS Code.
2. Either open `index.html` in a browser, or start a local static server from this folder:

   ```powershell
   python -m http.server 8000
   ```

3. Visit `http://localhost:8000/`.

The VS Code Live Server extension is another option.

## Publish with GitHub Pages

The intended repository and public site are:

- Repository: <https://github.com/khadija-mammadova/khadija-portfolio-5>
- GitHub Pages: <https://khadija-mammadova.github.io/khadija-portfolio-5/>

To publish after the new repository exists:

1. Create `khadija-portfolio-5` under the `khadija-mammadova` account.
2. Push the `main` branch to that new repository.
3. In the repository, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for the Pages deployment to finish and open the URL above.

This project does not modify the existing `khadija-mammadova.github.io` repository.

## AI assistance

AI assistance was used during development for code implementation, drafting, and test planning. The site owner supplied the personal and project information; AI assistance is not evidence that an activity was completed or that a result was achieved. Details explicitly marked for confirmation should be checked and updated by Khadija before submission.
