# Refactor Audit: Ayana UHI website

Phase 1 audit only. Nothing in `src/` has been edited.

## 1. What the codebase is

A single-page **Astro 7 + Tailwind CSS 4** static marketing site. It has no backend, database, API or CLI. The "public contract" is the HTML that `npm run build` writes to `dist/`, plus the deploy workflow.

| File                           | Lines  | Role                                                                                                  |
| ------------------------------ | ------ | ----------------------------------------------------------------------------------------------------- |
| `src/pages/index.astro`        | 265    | The only page. Contains the header, 7 sections, the footer, nav data, a helper and 9 inline SVG icons |
| `src/layouts/Layout.astro`     | 67     | `<head>`/SEO/JSON-LD, plus one client script for reveal animation, sticky header and mobile menu      |
| `src/data/site.ts`             | 103    | Content arrays (stats, focus areas, services, experience, partners, team)                             |
| `src/styles/global.css`        | 46     | Tailwind import, brand tokens, reveal animation, grain texture                                        |
| `astro.config.mjs`             | 10     | Site URL, inline CSS, Tailwind plugin                                                                 |
| `.github/workflows/deploy.yml` | 26     | Build, then FTP upload to WhoGoHost cPanel                                                            |
| `public/images/**`             | 4 PNGs | Logo and 3 partner logos                                                                              |

**Data flow:** `site.ts` → imported by `index.astro` and `Layout.astro` → rendered once at build time → static HTML. The browser runs only the one inline script in `Layout.astro`.

**Dependencies:** astro, tailwindcss, @tailwindcss/vite, and two self-hosted fonts. There are no dev dependencies.

**Things I checked and did not find:** circular imports, `any` types, secrets in code (FTP credentials correctly live in GitHub Secrets), N+1 or async problems (there is no runtime I/O), and commented-out code blocks.

---

## 2. Findings

### Critical: blocks a safe refactor or a correct launch

| #   | Where                                                 | Problem                                                                                                                                                                                                                                                   | Fix                                                                                                                                                     |
| --- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C1  | this machine                                          | `npm run build` **fails locally**. The native Markdown binding `@bruits/satteri-win32-x64-msvc` needs `VCRUNTIME140.dll`, and the Microsoft Visual C++ Redistributable is not installed. Until this is fixed I cannot build, so I cannot verify anything. | Install the "Microsoft Visual C++ 2015–2022 Redistributable (x64)" from Microsoft (your action), then re-run `npm run build`.                           |
| C2  | project root                                          | **No version control.** The folder is not a git repo, so there are no per-step commits and no way to revert.                                                                                                                                              | `git init` and make a baseline commit of the unzipped project before any change.                                                                        |
| C3  | `package.json:7`                                      | **No tests.** `npm test` is the npm placeholder that always exits 1.                                                                                                                                                                                      | Add a characterization test with Node's built-in `node:test` (no new dependency): build, then compare `dist/index.html` to a committed golden snapshot. |
| C4  | `astro.config.mjs:7` → `Layout.astro:7-8,17,24-25,36` | `site: 'https://www.example.org'` is a placeholder, so the production build ships `canonical`, `og:url`, `og:image` and JSON-LD `url`/`logo` pointing to **example.org**. Search engines will treat example.org as the real page.                         | Needs the real domain from Ayana. This changes output, so it is logged as bug B1 and not part of the refactor.                                          |

### High

| #   | Where                                                                                         | Problem                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Fix                                                                                                                                                                                                                                         |
| --- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| H1  | `src/pages/index.astro:1-265`                                                                 | **God file.** One template holds the header, mobile menu, hero, about, work, experience, partners, team, contact, footer, nav data, the `initials` helper and every icon.                                                                                                                                                                                                                                                                                                                                                                                             | Split into one component per section (see §4). `index.astro` then only composes sections.                                                                                                                                                   |
| H2  | `index.astro:49-53, 70, 85, 95-96, 124-125, 139-140, 159-162, 179, 197-198, 216-217, 229-230` | **Docs that lie.** The README (`README.md:11`) says "All text is in `src/data/site.ts`" and `site.ts:1-2` says the file will be swapped for Sanity. But the hero, every section heading and eyebrow, the governance text, the contact CTA and the "Headquartered in Abuja" badge are hard-coded in markup. Editors (and the future Sanity swap) would miss about half the copy.                                                                                                                                                                                       | Move all copy into the content module, with typed section objects. The HTML output stays identical.                                                                                                                                         |
| H3  | several (see list)                                                                            | **Duplicated facts that will drift:**<br>• Staff numbers in `stats` (`site.ts:18-20`) are repeated as prose in `index.astro:140`.<br>• The hero "Featured engagement" (`index.astro:70`) restates `experience[0]` (`site.ts:49-55`).<br>• `phone` and `phoneHref` are typed twice (`site.ts:10-11`).<br>• "Abuja" appears in `site.ts:13`, `Layout.astro:35` and `index.astro:85`.<br>• "Ayana UHI" is hard-coded at `index.astro:21` although `site.short` exists.<br>• `theme-color #0b5330` (`Layout.astro:19`) duplicates `--color-forest-800` (`global.css:14`). | Keep one source for each fact and derive the rest, e.g. `phoneHref = toTelHref(phone)`, and build the prose and the featured card from `stats` and `experience`. Output must stay byte-identical (the snapshot test will prove it).         |
| H4  | no `tsconfig.json`                                                                            | **No type checking.** Only `astro.config.mjs` has `// @ts-check`. `site.ts` exports untyped literals, so there is no contract for the coming Sanity data (e.g. `partners[].logo` is optional only by accident).                                                                                                                                                                                                                                                                                                                                                       | Add `tsconfig.json` extending `astro/tsconfigs/strict` (no dependency), plus explicit `Partner`, `TeamMember`, etc. types. Running `astro check` needs `@astrojs/check` and `typescript`, which are **new devDeps and need your approval**. |
| H5  | `package.json`                                                                                | **No formatter or linter.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Prettier with `prettier-plugin-astro` and `prettier-plugin-tailwindcss` (also sorts classes). ESLint is optional for a site this small. **New devDeps, need approval.**                                                                     |
| H6  | `.github/workflows/deploy.yml:20-26`                                                          | FTP-Deploy-Action defaults to **plain FTP**, so the cPanel password and files travel unencrypted.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Set `protocol: ftps` if WhoGoHost supports it. This is an infrastructure change, so it **needs approval**.                                                                                                                                  |

### Medium

| #   | Where                                                               | Problem                                                                                                                                                                                                                                 | Fix                                                                                                                                                               |
| --- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M1  | `index.astro` (×8 container, ×5 eyebrow, ×4 h2, ×5 section padding) | Long Tailwind class strings are copy-pasted: `mx-auto max-w-7xl px-5 sm:px-8`, `text-sm font-semibold uppercase tracking-[.18em]`, the section `h2` style, and `py-20 sm:py-28`.                                                        | Add `<Container>` and `<SectionHeading eyebrow title tone="light\|dark">` components.                                                                             |
| M2  | `index.astro:166-172`                                               | `e.highlight ? … : …` is repeated 5 times in one card.                                                                                                                                                                                  | Use one `variant` class map, e.g. `cardStyles.highlight.title`.                                                                                                   |
| M3  | `index.astro:30, 58, 66, 83, 105, 112, 235, 241, 246`               | 9 inline SVGs make the markup hard to scan.                                                                                                                                                                                             | Add `Icon.astro` with named paths (`menu`, `arrow`, `pin`, `phone`, `linkedin`…).                                                                                 |
| M4  | `index.astro:5-10, 25-35`                                           | Nav data lives in the page. The desktop and mobile menus render the same links and the same "Partner with us" CTA separately.                                                                                                           | Move `nav` and `primaryCta` into content and render both menus from them.                                                                                         |
| M5  | `Layout.astro:8,18` · `index.astro:19,184,259` · `site.ts:77-79`    | **Three different ways to build asset URLs:** an absolute `/images/…` for the favicon, `new URL(…, Astro.site)` for OG, and `${base}images/…` in the page. Partner logo paths omit the base. It works today only because `base` is `/`. | Add one `asset(path)` helper in `src/lib/`.                                                                                                                       |
| M6  | `Layout.astro:43-65`                                                | One script does three unrelated jobs: reveal-on-scroll, the header shadow and the mobile menu.                                                                                                                                          | Split into `src/scripts/reveal.ts`, `stickyHeader.ts` and `mobileMenu.ts`, each imported by the component that owns the markup. Astro bundles them the same way.  |
| M7  | `site.ts:12` · `deploy.yml:8-9` · `site.ts:1-2`                     | **Stale placeholders and flags.** The LinkedIn URL is a _search results_ page. `repository_dispatch: sanity-publish` triggers on an integration that does not exist yet. The header comment describes Sanity as if it were present.     | Keep the behaviour, but list them under a README "Before going live / Planned" section and reword the comment. Removing the dispatch trigger needs your decision. |
| M8  | `index.astro:184` · `public/images/partners/ecews.png` (70 KB)      | Partner logos are raw PNGs with no `width`/`height` (causing layout shift), no `loading="lazy"` and no optimisation.                                                                                                                    | Use Astro's built-in `<Image>` (`astro:assets`, no new dependency). This **changes the HTML**, so it is deferred and needs approval.                              |
| M9  | `package.json:4-7`                                                  | npm-init boilerplate: `"main": "index.js"`, an empty description, a failing `test` script, and no `engines` field even though Astro 7 requires Node ≥ 22.23.4.                                                                          | Clean up the fields and add `engines` plus `check`, `format` and `test` scripts. The existing `dev`/`build`/`preview` stay.                                       |

### Low

| #   | Where                                                                    | Problem                                                                                                                     | Fix                                                                                                             |
| --- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| L1  | `site.ts:7` · `index.astro:166`                                          | **Dead code:** `site.tagline` is never used, and `md:row-span-1` does nothing (the default is already a span of 1).         | Delete both. The class removal changes the class attribute only; the snapshot will show this one intended diff. |
| L2  | `index.astro:11, 26, 72, 128, 143, 165, 181, 201` · `Layout.astro:44-45` | **Vague names:** single-letter callbacks (`l s f e p m n`), `io`, `base`, and a generic `text` field on every content type. | Use `link`, `stat`, `area`, `service`, `item`, `partner`, `member`, `revealObserver`, `summary`.                |
| L3  | `index.astro:11`                                                         | `initials` is a dense 6-call chain with a hard-coded honorific regex, and it has no test.                                   | Move it to `src/lib/initials.ts` with a unit test that pins down the current output (see B3).                   |
| L4  | `index.astro:64, 110, 129, 166, 202`                                     | Ad-hoc `transition-delay` values (.07, .08, .1, .15) are written inline.                                                    | Add a `revealDelay(index, step)` helper with named constants.                                                   |
| L5  | `global.css:30` · `index.astro:17` · `Layout.astro:46,50`                | Magic numbers: the 5rem scroll padding is tied to the h-18 header, plus a 24px scroll threshold and a -8% reveal margin.    | Use named constants or CSS variables with a one-line "why".                                                     |
| L6  | `index.astro:15, 40, 91, 120…`                                           | `<!-- Header -->`-style comments only narrate.                                                                              | They disappear when the sections become named components.                                                       |
| L7  | `.gitignore`                                                             | `npm-debug.log*`, `.DS_Store` and editor folders are not ignored.                                                           | Add them.                                                                                                       |

---

## 3. Suspected bugs: logged, **not** fixed (fixing them changes behaviour)

| #   | Where                                   | Suspected bug                                                                                                                                                                           |
| --- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1  | `astro.config.mjs:7`                    | The canonical URL, OG tags and JSON-LD all point to `https://www.example.org` in production (see C4).                                                                                   |
| B2  | `index.astro:74-76`                     | In the stats list, each label is rendered twice: a hidden `<dt>` plus a visible `<dd>`. Screen readers announce every label twice, and the value/label order inside `<dl>` is inverted. |
| B3  | `index.astro:11`                        | `initials` takes the _first two_ names, not first + last: "Dr Nwokedi Austin Ndulue" → **NA**, "Dr Kenechukwu Michael Dibor" → **KM**. This is probably meant to be NN / KD.            |
| B4  | `index.astro:260`                       | The footer © year is fixed at build time, so it goes stale until the next deploy.                                                                                                       |
| B5  | `Layout.astro:39` vs `:44`              | The `js` class is added before the observer exists. If `IntersectionObserver` is missing or the script throws, every `.reveal` block stays at `opacity: 0`, which hides the page.       |
| B6  | `index.astro:29` · `Layout.astro:54-64` | Mobile menu: the `aria-label` stays "Open menu" while the menu is open, Escape does not close it, and it stays flagged open after resizing to desktop.                                  |
| B7  | `index.astro:130`                       | `0{i + 1}` gives "010" once there are 10+ focus areas. This is latent today, since there are only 4.                                                                                    |
| B8  | `site.ts:12`                            | The "Follow us on LinkedIn" link opens a LinkedIn search page, not Ayana's profile.                                                                                                     |

---

## 4. Proposed target structure

```
ayana-uhi-site/
├─ src/
│  ├─ pages/index.astro            # ~25 lines: Layout + sections in order
│  ├─ layouts/Layout.astro         # <head>, SEO, JSON-LD only
│  ├─ sections/                    # one file per page section
│  │  ├─ Hero.astro  About.astro  Work.astro  Experience.astro
│  │  └─ Partners.astro  Team.astro  Contact.astro
│  ├─ components/
│  │  ├─ layout/  Header.astro  Footer.astro
│  │  └─ ui/      Container.astro  SectionHeading.astro  Icon.astro
│  ├─ content/
│  │  ├─ site.ts                   # all copy + facts (the future Sanity seam)
│  │  └─ types.ts                  # typed contract for that content
│  ├─ lib/       asset.ts  initials.ts  phone.ts  reveal-delay.ts
│  ├─ scripts/   reveal.ts  sticky-header.ts  mobile-menu.ts
│  └─ styles/global.css
├─ tests/
│  ├─ snapshot.test.mjs            # build output == golden HTML
│  ├─ __snapshots__/index.html
│  └─ lib.test.mjs                 # initials, phone, asset
├─ tsconfig.json  .prettierrc  .gitignore
└─ README.md                       # + "Project structure" section
```

## 5. Baseline metrics (for the Phase 3 before/after)

- Source files (excluding images and lockfile): 8
- Largest unit: `index.astro` at 265 lines. The longest script block is 22 lines (`Layout.astro:43-65`).
- Duplicated class strings: 8 container, 5 eyebrow, 4 heading. Duplicated ternary: 5×. Inline SVGs: 9.
- Tests: 0. Coverage: 0%. Formatter, linter, type check: none.

## 6. Decisions needed before Phase 2

1. **You:** install the VC++ Redistributable (C1), so I can build and snapshot.
2. OK to `git init` with a baseline commit (C2)?
3. OK to add devDeps: `prettier`, `prettier-plugin-astro`, `prettier-plugin-tailwindcss`, `@astrojs/check`, `typescript`? Tests use built-in `node:test`, so they need nothing.
4. Deferred until you approve them as behaviour changes: H6 (FTPS), M8 (`<Image>`), L1's class removal, and bugs B1–B8.

---

## 7. Status after Phase 2 (2026-12-03)

| Item                                        | Status                                                                                                                                                  |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C1 local build                              | Worked around on the dev machine. Install the VC++ Redistributable for a permanent fix (see README).                                                    |
| C2 version control                          | Done: git repo with one commit per concern                                                                                                              |
| C3 tests                                    | Done: built-page snapshot (`tests/characterization`) and `src/lib` unit tests                                                                           |
| C4 / B1 example.org domain                  | Fixed: `site` is https://ayanaurbanhealth.com                                                                                                           |
| H1 god file                                 | Done: `index.astro` is 18 lines; sections live in `src/components/home`                                                                                 |
| H2 copy in markup                           | Done: all copy is in `src/data/*.ts`                                                                                                                    |
| H3 duplicated facts                         | Done: phone link, address, team-size sentence, asset URLs and theme colour are each defined once (the theme colour is noted as mirroring the CSS token) |
| H4 type checking                            | Done: `tsconfig` (strict), content types, `npm run check`                                                                                               |
| H5 formatter                                | Done: Prettier + Astro + Tailwind plugins, `npm run format`                                                                                             |
| H6 plain FTP                                | **Open**: needs approval and confirmation that WhoGoHost supports FTPS                                                                                  |
| M1–M4 repeated markup, ternaries, SVGs, nav | Done: `Container`, `Section`, `SectionHeading`, `Icon`, `cardStyles`, `mainNav`/`primaryCta`                                                            |
| M5 asset URLs                               | Done: one `assetUrl()` helper                                                                                                                           |
| M6 client script                            | Done: `src/scripts/*`, one module per behaviour                                                                                                         |
| M7 placeholders                             | Partly done: marked with TODOs and listed in the README. The `sanity-publish` trigger is kept (harmless).                                               |
| M8 image optimisation                       | **Open**: changes the HTML, so it needs approval                                                                                                        |
| M9 package.json                             | Done: also adds a CI step that runs format, type and snapshot checks before deploying                                                                   |
| L1 dead code                                | `site.tagline` removed. `md:row-span-1` is **kept**, because removing it changes the generated CSS; it needs approval.                                  |
| L2–L7                                       | Done (L7: `.gitignore` extended)                                                                                                                        |
| B2–B7 suspected bugs                        | Fixed after approval (one commit each) and checked in a browser                                                                                         |
| B8 LinkedIn search URL                      | **Open**: needs Ayana's LinkedIn page URL                                                                                                               |
