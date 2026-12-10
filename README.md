# Elias Frey portfolio

Live site: https://elias-frey.github.io/portfolio/

A plain HTML/CSS/JavaScript site hosted on GitHub Pages. No build step and nothing to install: every change pushed to `main` goes live within a minute or two.

## What lives where

| File | What it does |
| --- | --- |
| `index.html` | Home page: intro, about, project cards, contact |
| `webshop.html`, `houseprice.html`, `londonbike.html` | One page per project |
| `project-template.html` | Starter page to copy for a new project |
| `js/projects.js` | **The list of projects.** Home page cards and "next project" links are built from it |
| `js/site.js` | Navigation bar, footer, contact details, copy-email button, image viewer |
| `css/site.css` | All styling. Colours are the variables at the top of the file |
| `images/` | All pictures |
| `cv_EliasFrey.pdf` | The CV linked from the site |

## Add a new project in 4 steps

1. **Images:** put the project's pictures in `images/`. For the card on the home page, a wide image works best (about 1050 × 550 px).
2. **Page:** copy `project-template.html`, give it a short name such as `sales-forecast.html`, and replace every `CHANGE:` text. Delete the `noindex` line near the top.
3. **List it:** open `js/projects.js` and copy one of the `{ ... }` blocks. Fill in `id`, `title`, `category`, `summary`, `image`, `tools` and `url` (the file name from step 2).
4. **Connect them:** in your new page, set `<body data-project="...">` to the same `id` you used in step 3.

That's it. The card appears on the home page, and the new page gets the navigation bar, footer and previous/next links automatically.

## Change things everywhere at once

- **E-mail, LinkedIn or CV file:** edit the `SITE` block at the top of `js/site.js` (and the contact section in `index.html`).
- **Menu links:** in `js/site.js`, under "Navigation bar".
- **Colours, fonts, spacing:** the variables at the top of `css/site.css`. The site also switches to a dark theme automatically when the visitor's device uses dark mode; those colours are just below.

## Preview on your computer

Double-click `index.html` to open it in a browser. Everything works without a web server.
