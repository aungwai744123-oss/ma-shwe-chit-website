# Ma Shwe Chit — Website

Static website (HTML, CSS, vanilla JS). No build step.

## Run locally (Mac)

Option 1 — just open the file:

    open index.html

Option 2 — local server (recommended):

    python3 -m http.server 8000
    # then open http://localhost:8000

or

    npx serve .

## Edit contact details

All contact buttons (Phone, Viber, Telegram, KakaoTalk, TikTok, Facebook, Email) come from one file:
`contact-config.js`. Any value left as `''` is hidden automatically.

## Files

- `index.html` — page content (services, schools, requirements, FAQ)
- `styles.css` — styles
- `main.js` — contact buttons, school detail popup, mobile contact button
- `contact-config.js` — contact details
- `assets/` — images and icons

## Deploy

Hosted on GitHub Pages from the `main` branch (root).
