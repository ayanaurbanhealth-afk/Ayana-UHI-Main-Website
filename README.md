# Ayana Urban Health Initiative website

A static site built with [Astro](https://astro.build) and Tailwind CSS. The fonts (Newsreader and Public Sans) are self-hosted, so the site makes no outside font requests.

## Where is what

**Working on the code?** Read [DEVELOPING.md](DEVELOPING.md) first: the rules, the patterns and step-by-step recipes for this codebase. Design rules: [DESIGN.md](DESIGN.md).

Every word and photo on the site lives in `content/` (words) and `media/` (photos and logos). Components in `src/` only lay them out. Staff edit the content in Pages CMS (`.pages.yml`) or by hand: see [CONTENT_GUIDE.md](CONTENT_GUIDE.md). Background notes on the content (sources, decisions, to-dos) are in [CONTENT_NOTES.md](CONTENT_NOTES.md), because Pages CMS deletes comments in content files when it saves them.

| Site area                                         | Content file (section)                                                                                | Rendered by                                                                         |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Header, menu, footer, contact details, site name  | `content/settings.yml`                                                                                | `src/components/layout/Header.astro`, `Footer.astro`, `src/layouts/Layout.astro`    |
| Home: top of the page                             | `content/pages/home.yml` (`hero`)                                                                     | `src/components/home/Hero.astro`                                                    |
| Home: the team in figures                         | `content/pages/home.yml` (`figures`)                                                                  | `src/components/home/Hero.astro`                                                    |
| Home: About us                                    | `home.yml` (`about`) + text and photo from `about.yml` (`hero`)                                       | `src/components/home/About.astro`                                                   |
| Home: What we do                                  | `home.yml` (`what_we_do`) + heading, photo, services from `what-we-do.yml`                            | `src/components/home/WhatWeDo.astro`                                                |
| Home: Selected engagements                        | `home.yml` (`our_work`) + heading, photo, engagements from `our-work.yml`                             | `src/components/home/OurWork.astro`                                                 |
| Home and About: partner logos                     | `home.yml` (`partners`)                                                                               | `src/components/home/Partners.astro`                                                |
| Home: Our people                                  | `home.yml` (`our_people`) + people from `people.yml`                                                  | `src/components/home/OurPeople.astro`                                               |
| Home: Latest news                                 | `home.yml` (`latest_news`) + stories from `content/news/`                                             | `src/components/home/LatestNews.astro`                                              |
| Home and About: contact section                   | `content/pages/contact.yml`                                                                           | `src/components/home/Contact.astro`                                                 |
| About page                                        | `content/pages/about.yml` (figures from `home.yml`, people and governance sentence from `people.yml`) | `src/pages/about.astro`                                                             |
| What we do page                                   | `content/pages/what-we-do.yml`                                                                        | `src/pages/what-we-do.astro`                                                        |
| Our work page                                     | `content/pages/our-work.yml`                                                                          | `src/pages/our-work.astro`                                                          |
| Our people page                                   | `content/pages/people.yml`                                                                            | `src/pages/people.astro`, `src/components/people/`                                  |
| News and articles page, words on every story page | `content/pages/news.yml`                                                                              | `src/pages/news/index.astro`, `src/pages/news/[slug].astro`, `src/components/news/` |
| A news story or article                           | `content/news/<address>.md`, photos in `media/news/<address>/`                                        | `src/pages/news/[slug].astro`, `src/components/news/`                               |
| Contact page and enquiry form                     | `content/pages/contact.yml`                                                                           | `src/pages/contact/index.astro`                                                     |
| Page not found                                    | `content/pages/not-found.yml`                                                                         | `src/pages/404.astro`                                                               |
| Inner page tops (heading, intro, photo)           | the page's file (`hero`)                                                                              | `src/components/layout/PageHero.astro`                                              |
| Photo captions and empty photo frames             | the photo's entry + `settings.yml` (`photo_labels`)                                                   | `src/components/ui/Figure.astro`                                                    |

**How a content file reaches the page:** each file is an Astro content collection, with its rules in `src/content.config.ts` (a file that breaks them stops the build with the field's name). A component reads its file in one line: `await getPage('homePage')` or `await getSettings()` (`src/lib/content.ts`). Section names match: `hero:` in `home.yml` is `components/home/Hero.astro`.

**Photos** sit in `media/` and are referenced as `../../media/…` from `content/pages/` and `content/news/`, so Astro compresses them. To swap a photo, replace the file (same name) or change its path.

### What is not in `content/` (and why)

| What                                                                                                                                    | Where                                                                          | Why                                                                                                               |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Brand logos, browser icons, link-preview card                                                                                           | `public/images/brand/`, paths in `src/config.ts`                               | Browsers and search engines need them at fixed web addresses                                                      |
| Switches: form on/off, email shown, empty photo frames                                                                                  | `src/config.ts`                                                                | Behaviour, not words                                                                                              |
| Page addresses (`/about/`…), section and person link names (`#values`, `#board-ms-chioma-nwuba`)                                        | page files in `src/pages/`; person links made from names (`src/lib/people.ts`) | A published address must never change                                                                             |
| Month names in dates ("June 2026")                                                                                                      | `src/lib/news.ts`                                                              | Written by the browser's date formatting                                                                          |
| The five kinds of story (Milestone, Partnership, Engagement, Perspective, Article)                                                      | `src/content.config.ts`                                                        | The news filters depend on them; their button names are in `news.yml`                                             |
| " \| Ayana Urban Health Initiative" after each tab title, "©" and the year                                                              | `src/lib/page-title.ts`, `Footer.astro`                                        | Put together from the site name; the year is calculated                                                           |
| How many stories the home page shows (3)                                                                                                | `src/components/home/LatestNews.astro`                                         | Layout                                                                                                            |
| Form topics and messages, repeated in `public/contact.php` (phone and email are read from `contact-settings.php`, written by the build) | `public/contact.php`                                                           | PHP can't read the content files. `tests/unit/contact-php.test.mjs` stops the deploy if they differ from the site |
| Colours, fonts, layout, icons                                                                                                           | `src/styles/global.css`, `src/components/`                                     | Design, not content (see DESIGN.md)                                                                               |

## Run locally

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the finished site to dist/
```

| Command                         | What it does                                                                                         |
| ------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `npm test`                      | Builds the site, then runs the unit tests and the sitemap check (the deploy runs this)               |
| `npm run test:snapshots`        | Builds the site and compares the main pages with saved copies. Developers: run it after code changes |
| `npm run check`                 | Type-checks all `.astro` and `.ts` files                                                             |
| `npm run format`                | Formats every file with Prettier (Tailwind classes get sorted too)                                   |
| `npm run test:update-snapshots` | Re-records the saved copies. Run it only after you have reviewed the diff and the change is intended |

> **Windows:** if `npm run build` fails with `Cannot find module …satteri…win32-x64-msvc.node`, install the
> _Microsoft Visual C++ 2015–2022 Redistributable (x64)_ from Microsoft and run `npm ci` again.

## Project structure

```
content/             Every word on the site (see "Where is what" above)
├─ settings.yml      Site name, contact details, menu, header and footer words
├─ pages/            One file per page, sections in page order: home, about, what-we-do, our-work,
│                    people, news (News page and story-page words), contact, not-found
└─ news/             One Markdown file per story; the file name is its address (/news/<name>/)
media/               Every photo and logo staff can change: photos/, people/, partners/, brand/, news/<story>/
src/
├─ pages/            One file per URL. index.astro = "/", contact/index.astro = "/contact/".
├─ layouts/          Layout.astro: <head>/SEO, header, <main>, footer and the client scripts. Used by every page.
├─ components/
│  ├─ layout/        Header, Footer, PageHero (inner page tops), PageHeader (News page top)
│  ├─ home/          The home page sections: Hero, About, WhatWeDo, OurWork, Partners, OurPeople, LatestNews, Contact
│  ├─ news/          News cards and the parts of a story page
│  ├─ people/        Person rows, portrait grids and the Our people hero portraits
│  └─ ui/            Reusable building blocks: Container, Section, Sidenote, Button, Field, Figure, Icon (+ icons.ts)
├─ content.config.ts The rules for every content file
├─ config.ts         Switches and brand logo paths (not content)
├─ lib/              Small helpers: reading content (content.ts), news sorting, people links, form rules
├─ scripts/          Browser behaviour: sticky header, mobile menu, news filters, story page, enquiry form, footer year
└─ styles/global.css Design tokens (Tailwind @theme). Rules in DESIGN.md
public/              Brand logos and icons (images/brand/), contact.php (the form's mailer), .htaccess, robots.txt
tests/
├─ snapshots/        Saved copies of the main pages: catch any unintended change after code edits (developers)
├─ site/             Every page is in sitemap.xml
└─ unit/             Helpers in src/lib, and contact.php in step with the Contact page
.pages.yml           Pages CMS settings: which files staff can edit and the form for each
```

**Where do I…**

- **change text or a photo?** Find the page in the "Where is what" table and edit its file in `content/`. Staff: see CONTENT_GUIDE.md.
- **change a colour or font?** Edit the `@theme` block in `src/styles/global.css`.
- **add an icon?** Add an entry to `src/components/ui/icons.ts`, then use `<Icon name="…" size={20} />`. To offer it on the About page, add it to the icon lists in `.pages.yml`.

**Careful with code comments in `src/`:** Tailwind reads every file in `src/` for class names, so a word in a comment such as "contents" or "table" can add an unused style rule. Run `npm run test:snapshots` after code changes.

## Adding a page

1. Create its content file, `content/pages/<page>.yml`, with its sections in page order and a `seo` section.
2. Add its rules to `src/content.config.ts` (a collection named `<page>Page` with `loader: pageFile('<page>')`), and add it to `collections`.
3. Create the sections in `src/components/<page>/` if it needs its own. Build them from `Section`, `Container` and `Sidenote`, following DESIGN.md.
4. Create `src/pages/<page>.astro`:

   ```astro
   ---
   import Layout from '../layouts/Layout.astro';
   import { getPage, getSettings } from '../lib/content';
   import { pageTitle } from '../lib/page-title';

   const page = await getPage('examplePage');
   const { site_name } = await getSettings();
   ---

   <Layout title={pageTitle(page.seo.title, site_name)} description={page.seo.description}>
     …
   </Layout>
   ```

   The header, footer, SEO tags and scripts come from `Layout` automatically. To open the page like the other inner pages, start it with `PageHero` (`src/components/layout/PageHero.astro`) and pass `overlayHeader` to `Layout`.

5. Add the page to `menu` in `content/settings.yml` (the sitemap follows the menu), and add the file to `.pages.yml`.
6. Run `npm test` and `npm run test:snapshots`.

## Adding a section to the home page

Add the section to `content/pages/home.yml` (and its rules to `homePage` in `src/content.config.ts` and its fields to `.pages.yml`), create `src/components/home/<Name>.astro` reading it with `(await getPage('homePage')).<section>`, and add `<Name />` to `src/pages/index.astro` in the right position. Then review the snapshot diff and run `npm run test:update-snapshots`.

## Editing What we do

The [homepage index](src/components/home/WhatWeDo.astro) lists the five services, with each row linking to its section on the [What we do page](src/pages/what-we-do.astro). The dedicated page also shows the four fields of practice and how Ayana staffs its work. The main navigation opens the dedicated page. Existing `/#practice` links still reach the homepage index.

Edit titles, descriptions, and optional links to related work (`example_story`, a news story picked from a list; or `example_text` and `example_link` for a link that isn't a story) in `services` in [what-we-do.yml](content/pages/what-we-do.yml). Keep each service `id` stable so shared links continue to open the right section. `example_lead_in` holds optional words shown above every example link; leave it empty until Ayana supplies the exact wording.

Run `npm run dev`, open `/#practice`, and follow each service link. Check that its heading is visible below the main navigation and carries the gold highlight. On screens 1024px and wider, check that the jump list beside the services works with the keyboard; phones show only the "How we help" label, without the list.

## Editing Our work

The [homepage preview](src/components/home/OurWork.astro) links to the featured project and the other engagements on the [Our work page](src/pages/our-work.astro). The dedicated page shows the complete project facts and engagement descriptions. The main navigation opens the dedicated page, and `/#work` still opens the homepage preview.

Edit `featured` and `other_engagements` in [our-work.yml](content/pages/our-work.yml) to change an engagement. Keep its `id` stable so shared links still work. An engagement's optional `story` links to its news story (picked from a list in Pages CMS; the link text is the story's title). The older `story_text` and `story_link` still work but are no longer used. `story_lead_in` holds optional words shown above every story link, and `hero.text` an optional introduction under the page title; leave them empty until Ayana supplies the exact wording.

Run `npm run dev` and follow each homepage link to check that it opens the matching engagement and that its title carries the gold highlight. On screens 1024px and wider, check that the jump list under "Featured" works with the keyboard; phones don't show it.

## Adding a date to a news story or article

Open the story's `content/news/<address>.md` file. Add one of these lines between the opening and closing `---` above the story text:

```yaml
date: '2026-03' # Displays as March 2026
```

```yaml
date: '2026-03-18' # Displays as 18 March 2026
```

Use the month-only format when the exact day is unknown. Omit the field when no date is available. The same date appears on the story and its cards. Dated stories sort newest first. Within a month, exact dates appear before month-only entries, and `order` breaks ties and sorts undated stories at the end. The featured story is still selected separately.

The first image in `photos` is the cover. For portraits or posters that need to stay fully visible on news cards, add `uncropped_cover: true` alongside `photos`.

Run `npm run dev` and check the story and `/news/`. Review the expected page changes before refreshing the snapshots with `npm run test:update-snapshots`.

## Before going live

- Add an email address to the contact section once Ayana has one on their domain.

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
