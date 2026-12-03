# Ayana Urban Health Initiative website

A static site built with [Astro](https://astro.build) and Tailwind CSS. The fonts (Newsreader and Public Sans) are self-hosted, so the site makes no outside font requests.

## Run locally

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the finished site to dist/
```

| Command                         | What it does                                                                                          |
| ------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `npm test`                      | Builds the site, then checks the page against the saved snapshot and runs the unit tests              |
| `npm run check`                 | Type-checks all `.astro` and `.ts` files                                                              |
| `npm run format`                | Formats every file with Prettier (Tailwind classes get sorted too)                                    |
| `npm run test:update-snapshots` | Re-records the page snapshot. Run it only after you have reviewed the diff and the change is intended |

> **Windows:** if `npm run build` fails with `Cannot find module …satteri…win32-x64-msvc.node`, install the
> _Microsoft Visual C++ 2015–2022 Redistributable (x64)_ from Microsoft and run `npm ci` again.

## Project structure

```
src/
├─ pages/            One file per URL. index.astro = "/", contact/index.astro = "/contact/".
├─ layouts/          Layout.astro: <head>/SEO, header, <main>, footer and the client scripts. Used by every page.
├─ components/
│  ├─ layout/        Header and Footer (site-wide)
│  ├─ home/          The home page sections: Hero, About, Practice, Record, Partners, Team, Contact
│  └─ ui/            Reusable building blocks: Container, Section, Sidenote, Button, Field, Icon (+ icons.ts)
├─ data/             ALL text and facts. Components read from here; never type copy into markup.
│  ├─ site.ts        Organisation facts (name, phone, address, logo), main nav, primary CTA
│  ├─ home.ts        Home page copy, in page order
│  ├─ contact.ts     Contact page copy and form messages
│  └─ types.ts       The shape of the content (the contract a future CMS must match)
├─ lib/              Small pure helpers (phone links, asset URLs, enquiry-form validation)
├─ scripts/          Browser behaviour: sticky header, mobile menu, enquiry form, footer year
└─ styles/global.css Design tokens (Tailwind @theme). Rules in DESIGN.md
public/images/       Logos (brand/ holds the vector logo) and partner logos, served as-is
tests/
├─ characterization/ Snapshots of the built pages: catch any unintended visible change
└─ unit/             Tests for src/lib
```

**Where do I…**

- **change text?** Edit `src/data/home.ts` (page copy) or `src/data/site.ts` (phone, address, nav).
- **change a colour or font?** Edit the `@theme` block in `src/styles/global.css`.
- **add an icon?** Add an entry to `src/components/ui/icons.ts`, then use `<Icon name="…" size={20} />`.

## Adding a page

1. Create the copy in `src/data/<page>.ts`, using the types in `src/data/types.ts` (add new types there if needed).
2. Create the sections in `src/components/<page>/`. Build them from `Section`, `Container` and `Sidenote`, following DESIGN.md.
3. Create `src/pages/<page>.astro`:

   ```astro
   ---
   import Layout from '../layouts/Layout.astro';
   import Intro from '../components/about/Intro.astro';
   ---

   <Layout title="About | Ayana Urban Health Initiative" description="…">
     <Intro />
   </Layout>
   ```

   The header, footer, SEO tags and scripts come from `Layout` automatically.

4. Add the page to `mainNav` in `src/data/site.ts`. Once there is more than one page, change the existing in-page links such as `#about` to `/#about`, so they still work from other pages.
5. Run `npm test`. The home page snapshot should still pass.

## Adding a section to the home page

Create `src/components/home/<Name>.astro`, put its copy in `src/data/home.ts`, and add `<Name />` to `src/pages/index.astro` in the right position. Then review the snapshot diff and run `npm run test:update-snapshots`.

## Before going live

- Replace the LinkedIn search URL in `src/data/site.ts` with Ayana's actual page.
- Add an email address to the contact section once Ayana has one on their domain.

Open issues and suspected bugs are listed in `REFACTOR_AUDIT.md`.

## Deploy to WhoGoHost

**Manual:** run `npm run build`, then upload everything inside `dist/` to `public_html` using cPanel File Manager or FTP.

**Automatic:** in GitHub, add the secrets `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`. After that, `.github/workflows/deploy.yml` checks, builds and uploads the site on every push to `main`.
