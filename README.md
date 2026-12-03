# Ashrafun Nahar Tisha — Portfolio

A responsive static portfolio built with HTML, CSS and vanilla JavaScript. No npm dependencies, API, external fonts or build step. The supplied portrait is included locally.

## Preview locally

Open `public/index.html` directly, or run `python -m http.server 8000 --directory public` from this folder and visit `http://localhost:8000`.

## Deploy on Vercel

1. Extract this ZIP and upload the contents of the `tisha-portfolio` folder into a new GitHub repository (including `public/` and `vercel.json`).
2. Go to https://vercel.com/new and import the repository.
3. Set Framework Preset to Other, keep Build Command blank, and set Output Directory to `public` (already configured in `vercel.json`). Select the folder containing `vercel.json` as Root Directory if needed.
4. Click Deploy. No environment variables are required.

Alternatively, from this project folder with Node.js installed, run `npx vercel` to preview, then `npx vercel --prod` to deploy to production. Follow the login/link prompts. See https://vercel.com/docs/builds/configure-a-build.

## Customize

- `public/index.html`: personal summary, education, teaching experience and skills.
- `public/styles.css`: responsive layout and exact palette: #1B365D, #005A9C, #60C1E5, #A0E0EF.
- `public/site-config.js`: optional approved public phone or email. Leave blank to avoid disclosing them. The site shows links automatically when valid values are added; no form or backend is included.
- `public/assets/portrait.webp`: supplied portrait.

## Review before publishing

Confirm Tisha approves publishing her portrait, name and professional information. The original résumé scans are NOT included, and national ID, exact addresses, birth date, family details and other private biodata are omitted. The résumé contact number is not published by default. B.Sc. completion status, graduation date and teaching dates/duties were not supplied, so they have not been invented. Add these if confirmed. The school names and GPA values follow the provided résumé and the teaching institution name follows the request.
