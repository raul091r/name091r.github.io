# Raul's portfolio

A small, multi-page portfolio built with plain HTML, CSS, and JavaScript. It is
set up to publish as a GitHub Pages project site.

## Pages

- `index.html` — home
- `pages/about.html` — background, education, skills, and activities
- `pages/projects.html` — Logic Gates, Hour of Code, and Robotics
- `pages/contact.html` — contact details

## Personalize the site

Search the pages for `[PLACEHOLDER:` and replace each note with your own
details. In particular, add your email address and fill in the qualifications,
skills, activities, and project specifics that are accurate for you.

Replace the sample SVGs in `assets/images/profile/` and
`assets/images/projects/` with your own photos or screenshots. Keep the image
filenames or update the matching paths and alt text in `pages/projects.html`.
The SVG files are labeled placeholders and can also be edited as temporary
stand-ins.

## Publish with GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages** for the repository.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open the published URL shown in the Pages settings.

All page links use relative paths so the site works from the repository's
GitHub Pages URL as well as a local web server.

## Local preview

From the repository root, run `python3 -m http.server 8000`, then open
`http://localhost:8000`.
