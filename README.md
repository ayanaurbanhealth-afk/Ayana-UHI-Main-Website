# Ayana Urban Health Initiative website

Astro + Tailwind CSS landing page. Fonts (Fraunces, Inter) are self-hosted, so there are no outside font requests.

## Run locally

    npm install
    npm run dev       # http://localhost:4321
    npm run build     # outputs the finished site to dist/

## Edit content

All text is in `src/data/site.ts`. Logo and partner logos are in `public/images/`.
Replace the logo with a high-resolution version from Ayana when you get it.

## Before going live

- Set the real domain in `astro.config.mjs` (`site:`).
- Replace the LinkedIn link in `src/data/site.ts` with Ayana's actual page URL.
- Add an email address to the contact section once Ayana has one on their domain.

## Deploy to WhoGoHost

**Quick (tomorrow):** run `npm run build`, then upload everything inside `dist/` to `public_html` with cPanel File Manager or FTP.

**Automatic:** push this project to GitHub and add the secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.
`.github/workflows/deploy.yml` will then build and upload on every push to `main`.
