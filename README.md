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
public/images/       Logos (brand/ holds the official logo files and icons) and partner logos, served as-is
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

   To open the page like the other inner pages, start it with `PageHero` (`src/components/layout/PageHero.astro`: heading, intro and an optional photo, shown behind a navy wash) and pass `overlayHeader` to `Layout`.

4. Add the page to `mainNav` in `src/data/site.ts`. Once there is more than one page, change the existing in-page links such as `#about` to `/#about`, so they still work from other pages.
5. Run `npm test`. The home page snapshot should still pass.

## Adding a section to the home page

Create `src/components/home/<Name>.astro`, put its copy in `src/data/home.ts`, and add `<Name />` to `src/pages/index.astro` in the right position. Then review the snapshot diff and run `npm run test:update-snapshots`.

## Editing What we do

The [homepage index](src/components/home/Practice.astro) lists the five services, with each row linking to its section on the [What we do page](src/pages/what-we-do.astro). The dedicated page also shows the four fields of practice and how Ayana staffs its work. The main navigation opens the dedicated page. Existing `/#practice` links still reach the homepage index.

Edit titles, descriptions, and optional links to related work (`example`) in the `practice` section of [home.ts](src/data/home.ts). Keep each service ID stable so shared links continue to open the right section. `exampleLeadIn` holds optional words shown above every example link; leave it `undefined` until Ayana supplies the exact wording.

Run `npm run dev`, open `/#practice`, and follow each service link. Check that its heading is visible below the main navigation and carries the gold highlight. On screens 1024px and wider, check that the jump list beside the services works with the keyboard; phones show only the "How we help" label, without the list.

## Editing Our work

The [homepage preview](src/components/home/Record.astro) links to the featured project and three other engagements on the [Our work page](src/pages/our-work.astro). The dedicated page shows the complete project facts and engagement descriptions. The main navigation opens the dedicated page, and `/#work` still opens the homepage preview.

Edit the `record` section in [home.ts](src/data/home.ts) to change an engagement. Keep its ID stable so shared links still work. An engagement's optional `story` links to its news story; use the story's exact title as the label. `storyLeadIn` holds optional words shown above every story link, and `intro.summary` an optional introduction under the page title; leave both `undefined` until Ayana supplies the exact wording.

Run `npm run dev` and follow each homepage link to check that it opens the matching engagement and that its title carries the gold highlight. On screens 1024px and wider, check that the jump list under "Featured" works with the keyboard; phones don't show it.

## Adding a date to a news story or article

Open the story's `src/content/news/<slug>/index.md` file. Add one of these lines between the opening and closing `---` above the story text:

```yaml
date: '2026-03' # Displays as March 2026
```

```yaml
date: '2026-03-18' # Displays as 18 March 2026
```

Use the month-only format when the exact day is unknown. Omit the field when no date is available. The same date appears on the story and its cards. Dated stories sort newest first. Within a month, exact dates appear before month-only entries, and `order` breaks ties and sorts undated stories at the end. The featured story is still selected separately.

The first image in `photos` is the cover. For portraits or posters that need to stay fully visible on news cards, add `uncroppedCover: true` alongside `photos`.

Run `npm run dev` and check the story and `/news/`. Review the expected page changes before refreshing the snapshots with `npm run test:update-snapshots`.

## Before going live

- Add an email address to the contact section once Ayana has one on their domain.

Open issues and suspected bugs are listed in `REFACTOR_AUDIT.md`.

## Deploy to WhoGoHost

The host runs DirectAdmin. The website folder is `domains/ayanaurbanhealth.com/public_html/` inside
the account's home folder.

**Automatic (normal route):** `.github/workflows/deploy.yml` checks, builds and uploads the site on
every push to `main`. It can also be started by hand: **Actions → Deploy to WhoGoHost → Run
workflow**. It needs, in GitHub **Settings → Secrets and variables → Actions**:

| Name             | Kind     | Value                                                                        |
| ---------------- | -------- | ---------------------------------------------------------------------------- |
| `FTP_SERVER`     | Secret   | The FTP hostname or IP address, without `ftp://`                             |
| `FTP_USERNAME`   | Secret   | An FTP login from DirectAdmin (**Account Manager → FTP Management**)         |
| `FTP_PASSWORD`   | Secret   | That login's password                                                        |
| `FTP_SERVER_DIR` | Variable | Optional. The website folder as the FTP login sees it, ending in `/`         |
| `FTP_PROTOCOL`   | Variable | Optional. `ftps` (default, encrypted) or `ftp` if the host ever refuses FTPS |

`FTP_SERVER_DIR` defaults to `domains/ayanaurbanhealth.com/public_html/`, which is right for the
main account login. To check it for another login, connect with an FTP client such as FileZilla:
if you land where `public_html` is listed, set it to `public_html/`; if you land inside the website
folder itself, set it to `./`. With a wrong folder the upload still succeeds, but the files land
in the wrong place and the live site doesn't change.

Only files the workflow uploaded are tracked. The first time, delete the host's starter page from
the website folder by hand.

**Manual (fallback):** run `npm run build`, then upload everything inside `dist/` (not the folder
itself) into the website folder with DirectAdmin's **File Manager** or an FTP client.
