# Protofolio

My personal portfolio site: **[nesma-h.github.io/Protofolio](https://nesma-h.github.io/Protofolio/)**

A single-page site in plain HTML, CSS and JavaScript, published with GitHub Pages. It introduces me, shows the projects I have built, and links to my CV, email, GitHub and LinkedIn.

## Sections

- **Home** - intro, GPA and expected graduation year, and buttons for projects, CV download and contact.
- **About** - my background as a Computer Science student (AI track, Benha University) and how I approach front-end work.
- **Skills** - the front-end and AI tools I use.
- **Projects** - project cards in three groups (Web Development & Frontend Engineering; AI & Data Science Applications; Games, Robotics & Desktop Systems), each with a description, tags and a link to the repo or a live demo.
- **Experience** - internships and activities.
- **Contact** - email, GitHub and LinkedIn.

## Features

- Dark and light theme; the choice is kept in `localStorage` (`portfolio-theme`).
- English and Arabic: the **عربي** button switches the text and flips the page to right-to-left; the choice is kept in `localStorage` (`portfolio-language`).
- Responsive layout with a mobile menu.
- Typewriter effect in the hero and scroll-reveal animations through `IntersectionObserver`.
- CV download link in the nav and in the hero (`assets/cv/Nesma-Hesham-CV.pdf`).

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Markup for every section and the project cards |
| `style.css` | Layout, theme colours, animations |
| `script.js` | Theme and language toggles, mobile menu, typewriter and reveal effects |
| `assets/` | Photos, icons, project screenshots and the CV |

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

then visit <http://localhost:8000>.

## Deploy

The live site is published with GitHub Pages from the `main` branch, so a push to `main` updates it after a minute or two.
