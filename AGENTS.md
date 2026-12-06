# Wonderfully Made Labs website: instructions for AI coding agents

This repository is the source of wonderfullymadelabs.com. Read this file before changing anything.

## How this site works

- Plain static site. There is no build step. Vercel serves the files as they are.
- Vercel publishes the `main` branch to the live site automatically. A push or merge to `main` is a public release.
- `index.html` loads `app.js` (React from `vendor/`, no bundler). Other `*.js` files in the root are content and data modules.
- `styles.css` is cache-busted with a `?v=` value in `index.html`. Change that value whenever you change `styles.css`.
- `vercel.json` sets no-cache headers on HTML files.
- `api/seek.js` is a serverless function. Its keys are stored in the Vercel project settings as environment variables, not in this repository.

## Rules

1. Never push or merge to `main`. Work on a new branch, open a pull request, and stop. David reviews the Vercel preview link and merges it himself.
2. One pull request per request. Describe in plain language what changed and which pages to look at.
3. This repository is public. Never commit passwords, keys, tokens, email addresses, or private notes.
4. Do not rebuild or restyle the `/prayer` page. It is finished.
5. Do not delete or rename existing pages, PDFs, or images unless David asked for exactly that. Other sites link to them.
6. Make the smallest change that does the job. Match the existing style and structure. Do not add frameworks, build tools, or new dependencies.

## Content rules

- Public identity: the author is "David" or "Wonderfully Made Labs"; the artist is "Cher L." Leave out surnames, family details, places, employers, and contact details. "Molecular pathologist" is allowed.
- Scripture: World English Bible Updated (WEBU) only, matching the official eBible.org text exactly, including capitalization and punctuation.
- Science: every claim needs a source. Leave out anything unsupported.
- Voice: wonder first, faith stated plainly. Never frame illness as fault or punishment. Sign-off: "To God be the glory."
- Art: Cher L.'s characters never have horns; soft pointed ears are fine. Do not generate replacement character art.
- Colors: navy #2B4F72, gold #C8922A, green #6A9E7F, cream #FCF8F2. Wordmark in Lora SemiBold.

## Before you open a pull request

- Open every page you touched and confirm it loads without console errors.
- Check the page on a phone-width screen.
- Confirm every link and download you added returns the right file.
- List anything you could not verify.
