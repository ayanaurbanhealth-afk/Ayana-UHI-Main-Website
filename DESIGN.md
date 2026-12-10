# Ayana UHI design system: "The Brief"

The site reads like a well-made technical brief: quiet, dense with facts, and every claim backed up.
Our readers are programme officers, procurement leads and ministry staff deciding whether to trust
us with a programme, so the design earns trust through evidence, not decoration.

Tokens live in the `@theme` block of `src/styles/global.css`. Tailwind's default colours, radii,
shadows and blurs are switched off there, so `bg-blue-500`, `rounded-2xl` or `shadow-xl` won't
build. Use the token names below, never raw values.

## The idea in one line

**Evidence beside the claim.** The LOCATE HIV feature credits Ayana’s organisational profile in a short sentence beside the project summary.

The Other engagements table uses the full descriptions from page 3 of Ayana’s organisational profile. Keep the service heading separate from the description so readers can scan each row.

## The homepage answers three questions

Owner direction, 4 December 2026. A first-time visitor should get these without reading the whole
page:

1. **What does Ayana do?** One plain headline and one short sentence.
2. **Where can I see its work?** "Explore our work" goes to the Our work section, which opens
   with LOCATE HIV.
3. **How do I start a conversation?** "Partner with us" (a solid button, visible on the first
   screen at 360–390 px) goes to the contact page, where the phone number comes first.

## Typography

| Role             | Font        | Token / class                  |
| ---------------- | ----------- | ------------------------------ |
| Display, quotes  | Newsreader  | `font-display` (optical sizes) |
| Body, UI, labels | Public Sans | `font-sans` (default)          |

Scale (ratio 1.25, base 17px): `text-caption` 13 · `text-small` 15 · `text-body` 17 ·
`text-lede` 21 · `text-h4` 22 · `text-h3` 24→30 · `text-h2` 32→48 · `text-h1` 40→80 ·
`text-figure` 36→52. Each step carries its own line height.

- Headings use Newsreader at **regular weight (400)**. Hierarchy comes from size, not boldness.
- Running text is capped at `max-w-measure` (40rem ≈ 68 characters). The hero lede uses `max-w-lede`.
- `.label` is the only uppercase style: section names, table heads and small captions. Never for
  headings or buttons.
- Numbers in figures and tables use `tabular-nums`.

## Colour

One accent, gold, used as a **fill behind ink**: the highlighter stroke (`.highlight`, once per
page), the arrival highlight on What we do and Our work, the source-entry rule, the featured-engagement rule and text selection. It is never text on paper.

| Token         | Hex       | Use                                  | Contrast                    |
| ------------- | --------- | ------------------------------------ | --------------------------- |
| `ink`         | `#121C3B` | Headings, body, primary button       | 15.10 paper · 13.57 sunk    |
| `ink-strong`  | `#0A1129` | Hover/pressed on ink fills           |                             |
| `ink-soft`    | `#4A5368` | Secondary text                       | 6.95 paper · 6.24 sunk      |
| `paper`       | `#F6F3EC` | Page background                      |                             |
| `paper-sunk`  | `#ECE7DC` | Alternate band (What we do, Contact) |                             |
| `surface`     | `#FFFFFF` | Form fields, status boxes            |                             |
| `rule`        | `#D5D0C4` | Decorative hairlines only            | 1.39 (never a control edge) |
| `field`       | `#6B7183` | Form-field borders                   | 4.87 on surface             |
| `gold`        | `#F2B523` | The accent (see above)               | ink on gold 9.09            |
| `link`        | `#1F5F82` | Inline links                         | 6.28 paper · 5.64 sunk      |
| `on-ink`      | `#F6F3EC` | Text on ink                          | 15.10                       |
| `on-ink-soft` | `#B8BED0` | Secondary text on ink                | 9.02                        |
| `rule-on-ink` | `#2E3858` | Hairlines on ink                     |                             |
| `danger`      | `#A42A1D` | Errors                               | 7.17 surface · 6.47 paper   |
| `success`     | `#1E6B3E` | Confirmations                        | 6.51 surface · 5.87 paper   |

Measured on 3 Dec 2026: the lowest text contrast on the home page is 6.24:1.

**Phones and tablets (below 1024px):** `paper` becomes white `#FFFFFF` and `paper-sunk` a light grey
`#F3F4F6` (owner request, 4 Dec 2026: the cream read as off-white on phones). Desktop keeps the warm
paper. Text colours are unchanged and contrast goes up: ink 16.73 white · 15.21 grey, ink-soft
7.70 · 6.99, link 6.96 · 6.32, success 6.51 · 5.91. The browser bar (`themeColor`) is white.

## Layout

- A 12-column grid inside `Container` (max `80rem`; 20/32/48px side padding).
- **Sections** (`Section.astro`) put a plain name ("What we do", "Our work", "Our people") in the
  left margin (columns 1–3) and the title and content in columns 4–12. No numbers, nothing pinned.
  Content can use a 9-column sub-grid.
- Rules, not boxes: content is separated by a 1px ink rule at the top of a group and `rule`
  hairlines between items.
- The services list is compact; the LOCATE HIV feature gets generous space around it so the two
  read differently.
- Section rhythm: `py-section` (64→128px), with `py-section-tight` for short bands. Bands alternate
  paper → sunk → ink so the page has a pulse. **One** ink band in the body (Our work), plus
  the footer.
- Spacing is Tailwind's 4px scale. Avoid arbitrary values; if you need one, add a token.

## Components

| Component   | States                                                                                                                                                          |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`    | primary (ink fill) / quiet (underlined text + arrow). Hover, active (1px press), focus ring, disabled, loading (`aria-busy`, label swaps to "Sending…")         |
| `Field`     | default, hover (border → ink), focus ring, invalid (`aria-invalid`: 2px danger border + message above the control), disabled. Optional fields say "(optional)". |
| `Sidenote`  | plain margin note (team facts, contact page); paper or ink tone. No numbered notes on the homepage.                                                             |
| Nav links   | hover underline; `aria-current="page"` gets a 2px underline                                                                                                     |
| Form status | hidden (empty) · error (`role="alert"`) · success (`role="status"`); takes focus after a submit                                                                 |

- **Inner-page hero (`PageHero`, owner direction 10 Dec 2026):** About, What we do, Our work,
  Contact and Our people open with the same navy band, header overlaid (`Layout overlayHeader`),
  `--spacing-page-hero` (38rem) tall from 1024px. No label above the title: the h1 comes first,
  then the intro, top-aligned on the left. With a page photo (About, What we do, Our work) the
  photo fills the band behind the homepage hero's navy wash (`.hero-background`, `.hero-photo`
  zoom-in), the one other sanctioned use of text on a photo; text measured at 7:1 or more over
  the real photos. Our people shows its portraits on the right half of a plain navy band;
  Contact is plain navy with the official logo symbol in full colour on the right (desktop only). Straight bottom edge. News and stories keep `PageHeader`. The earlier
  photo-beside-text version is kept on the `hero-split` branch.
- **Focus:** a 2px outline with a 3px offset on everything focusable, ink on light, paper on
  `.surface-ink`. Never remove it.
- **Motion:** colour and position transitions only, 180ms, `ease-out` (`cubic-bezier(.22,1,.36,1)`).
  Arrow nudges on hover; buttons press 1px. Smooth scrolling only when reduced motion is off.
- **Entrance and reveals (owner request, 4 Dec 2026).** Motion should feel slow and calm, never
  busy: `--ease-reveal` (`cubic-bezier(.16,1,.3,1)`), `--reveal-duration` 1.2s, `--reveal-travel`
  24px, transform and opacity only, all in `global.css`. Off when reduced motion is on.
  - _Homepage opening:_ on load the hero photo settles from an 8% zoom (2.8s) while the headline,
    sentence, buttons and team figures rise in 180ms apart (`.hero-photo`, `.hero-rise`,
    `--rise-order`).
  - _Sections:_ blocks rise in once as they scroll into view, 140ms apart when several enter
    together. `data-reveal` marks one block, `data-reveal-group` marks its direct children.
    `Section.astro` sets both, so new sections get it automatically. `scripts/reveal.ts` runs
    it; without JavaScript, or in print, everything simply shows.
- **Links** in running text, the footer and the contact details are always underlined.
- **Touch targets** are at least 44 × 44 px (`min-h-11`, `min-w-11` where a label is short).

## Copy

- Say what Ayana does, for whom, with what evidence. Name funders, places and years.
- Every claim must be one Ayana can back up. If a number or outcome isn't in the source documents,
  don't write it.
- Mission and vision are quoted word for word from the organisational profile.
- Use plain verbs. No "innovative", "seamless", "cutting-edge", "empower", "leverage" or "unlock".
- **Hero order** (owner direction, 4 Dec 2026): headline, one short sentence, "Partner with us"
  and "Explore our work", then the photo (if any) and the team figures. Individual experience
  belongs in the person's bio, not the hero.

## Photos

Photos are figures in a report: few, real, captioned with place, date and photographer
(`Figure.astro`). Every spot is a `PhotoSlot` in `src/data/home.ts`, with a `brief` saying what the
photo should show.

Captions carry no figure numbers.

| Slot                      | Where                                                                   | Ratio            |
| ------------------------- | ----------------------------------------------------------------------- | ---------------- |
| `hero.figure`             | Full-width background behind the opening copy and actions               | Responsive cover |
| `about.figure`            | About, between paragraphs or beside them on desktop                     | 3:2              |
| `record.featured.figure`  | Our work, under LOCATE HIV when a photo is supplied                     | 3:2              |
| `practice.figure`         | Homepage What we do, left half of a split (see below)                   | 3:2              |
| `record.bandFigure`       | Homepage Selected engagements, left half of a split (see below)         | 3:2              |
| `team.members[].portrait` | Core team portraits, used by Our People, About and the homepage preview | 4:5              |

- **To add a photo:** put the file in `src/assets/photos/`, import it at the top of `home.ts`, and
  add `photo: { src, alt, caption, credit }` to the slot. Astro makes WebP versions in four sizes.
  The caption reads "{caption} Photograph by {credit}."; for outside photos also add `sourceUrl`
  (the credit links to it), `licence` and, if the frame crops it, `cropped: true`.
- **Empty slots** show a dashed "photo to come" frame while `site.showPhotoPlaceholders` is `true`
  (`src/data/site.ts`). Set it to `false` before launch: empty slots then render nothing.
- **Margin figures:** a sharp, unfaded photo under a section's label in columns 1–3
  (`Section`'s `margin` slot), 32px below the label, square corners, no border, shadow or tint.
  It shows from 1024px (`hidden lg:block`); on phones and tablets a 3:2 copy sits in the main
  column before the list. Text never sits on these photos. `focus: 'right'` keeps the right-hand
  side of a photo when the 4:5 frame crops it.
- **Homepage splits (What we do, Selected engagements):** owner direction, 10 Dec 2026. From
  1024px the band is two halves: the photo whole (3:2, uncropped, never mirrored) in one
  six-column half and the label, heading, list and button in the other, centred vertically.
  What we do has the photo on the left; Selected engagements has it on the right. On
  phones the photo sits between the heading (or sentence) and the list. Lists in these two
  sections have no hairlines between rows; space separates them.
- **Photo behind text** is limited to the homepage hero, the inner-page heroes (`PageHero`) and
  the homepage About band (`.photo-band`).
- **To remove a spot for good,** delete its `<Figure … />` line in the section component and its
  `figure` entry in `home.ts`.
- **Portraits are all or nothing.** They show only when every team member has one. Until then, the People section shows text bios.
- **Consent:** written consent from anyone identifiable. In HIV and maternal health settings, never
  show patients' faces. Credit the photographer.
- **Stand-in photos (temporary):** until the client sends real photos, credited outside photos
  (Pexels, Wikimedia Commons) may fill the hero and About slots, for review. They live in
  `src/data/photo-mockups.ts` and `src/assets/photos/mockup/`; the `photoMockup` switch there
  picks a layout (`neighbourhood` by default, or `community`, `street` and `none`). Replace them with the client's photos before
  launch, and never caption a stand-in as Ayana's own work.
- **Stand-ins show with no text under them** (`hideCaption: true`, owner request 4 Dec 2026).
  Pexels photos need no credit. Any other licence (the CC BY-SA Abuja aerial) is credited in one
  line in the footer, generated from `mockupCredits`. Because a visitor will read an uncaptioned
  photo as Ayana's own work, uncaptioned stand-ins are for review only and must not go live.
  Real photos keep their captions.
- **Never:** overlays, tints, text on images, rounded corners (portraits excepted, see below), stand-ins for the team portraits,
  or a generic photo in the LOCATE HIV slot. Only a photo from that work belongs there.

## Don't

- No gradients, glows, blurred blobs, glass effects, grain or drop shadows.
- No rounded cards. Corners are square (`rounded-xs` = 2px on buttons and fields at most). The one
  exception is portraits: a 4:5 rectangle with softened 8px corners (`rounded-portrait`), owner
  choice 7 Dec 2026, so faces don't sit in hard-edged blocks.
- No decorative icons. The only icons are menu, close and arrows, plus the thin-line target and eye
  that mark Mission and Vision and the scale, linked circles, bulb and star that mark the four values
  on the About page (owner requests, 7 Dec 2026).
- Partner logos and names scroll on the page background in a 40-second loop with soft edges. Hovering pauses the strip. Reduced motion shows a static layout. Organisations without logos use semibold Public Sans and sit between logos in the loop.
- No motion beyond the entrance and reveals above: no bouncing, parallax, looping effects or
  animated numbers. The partner strip is the one loop.
- No gold text on paper, and no second accent colour. One exception: the About page icons are
  `orange` (#CC7410, Ayana's logo orange deepened to 3.12:1 on paper; owner request, 7 Dec 2026).
  Never use it for text: it is too pale to read.
- Real photos of the team and the work come first. Credited stand-ins are allowed for now (see
  Photos), never presented as Ayana's own.
- No centred section layouts. Text aligns to the grid's left edge.
- No new uppercase styles beyond `.label`.
- No section numbers, datelines, "Fig." prefixes or numbered footnotes on the homepage.

## Switches (`src/data/site.ts`)

- `emailConfirmed`: `false` hides the email address everywhere (contact section, contact page,
  footer, search-engine data). Turn it on once the mailbox is confirmed to receive mail.
- `formEnabled`: `false` hides the enquiry form; the contact page leads with the phone number and shows the email when enabled.
  Turn it on once `contact.php` is on the host and a test message arrives.

## Open items

- `contact.php` (the enquiry handler on the host) is not written yet, so the form is switched off.
- The mailbox for info@ayanaurbanhealth.com is not confirmed yet, so the email is switched off.
- The official logo is a compressed JPEG. Ask for the vector original (AI, EPS, SVG or PDF) for print
  and for sharper web files.
- Update Ayana’s LinkedIn profile link in `src/data/site.ts`. It appears in the homepage contact section, on the contact page and in the footer.

## Logo

The official logo the client sent on 4 Dec 2026 replaces the redrawn vector version. Its symbol and
text were separated (originals in `brand/ayana-official`, outside the repo) and rebuilt as a
horizontal lockup: symbol on the left, two lines of text on the right.

- `ayana-logo-horizontal.png`: full-colour text, for paper and white.
- `ayana-logo-horizontal-reverse.png`: the same with white text, for the hero photo and the ink
  footer. The official blue text is hard to read on navy, so dark backgrounds always get white text.
  The symbol keeps its colours.
- Icons: 32 px and 192 px symbol, a 180 px iPhone icon on white, and a 1200 x 630 link preview.
- The globe's baked-in drop shadow is removed everywhere. Don't add shadows, outlines or effects.

## Homepage header

The homepage starts with light navigation and the reverse logo over the aerial. The header becomes solid paper after 24 px of scrolling or when the mobile menu opens. The contact page starts with the paper header. Reduced motion disables the header colour transition.

## News

News supports trust; it never leads. On the homepage it sits near the end, before Contact.

- **Details line** on story pages: type (Milestone, Partnership, Engagement, Perspective, Article) · partner ·
  place · date (only when known). Type, partner and place come from the story;
  never add a place the story doesn't state.
- **Pulled quote:** one per story, copied word for word from the story (a test checks this), set in
  Newsreader italic with a 2px gold rule. Shown on the story page only. A quote starting
  mid-sentence gets a leading "…".
- **One focus at a time.** On the news page, only the latest story gets the featured treatment: a navy panel with
  a small gold dash and label, the title, a short summary and a type/place/date line on the
  left, the photo on the right (photo on top on phones). Every other story is a plain card:
  photo, type (with a grey dash that echoes the featured label), title and date when known. No
  summaries or quotes in lists.
- **Homepage:** kept compact: the three newest stories as equal cards in a grid (two on tablets,
  so no card sits alone), then a solid "All news" button to the news page. No featured panel
  here. Hidden when there are fewer than three stories.
- **Featured story:** the news page features the story marked `featured: true` in its details (currently TA Connect), or the newest story if none is marked.
- **News page:** a "News and articles" label with a full-width rule on top (the menu says "News and articles" too; owner request, 7 Dec 2026), then the title and Ayana's intro below (stacked on every screen size), the featured panel, then "All stories" as a grid of
  cards with quiet filter tabs (blue underline when active). Filters appear only with JavaScript.
- **Articles** (owner request, 7 Dec 2026): longer thought pieces, type `Article`, with their own "Articles"
  filter tab. They may have no photo: then the card shows a navy cover (the white Ayana logo filling most of it, then a short excerpt of the pulled
  quote in italic serif) where the photo would be, the story page shows the Ayana logo on a white panel in the cover photo's place, and link previews use
  the logo card. Every other story still needs at least one photo.
- **Story page:** "At a glance" facts (type, partner, place, date; no reading time or photo
  count) and the quote in the left margin (sticky on desktop; under the title on phones). Share
  links sit in that margin on desktop; on phones and tablets they come after the story and its
  photos. Drop cap on the first paragraph. The main photo sits above the text; the other photos
  are spread between paragraphs (never before the first or after the last). A story with two
  or more photos ends with a photo strip (all photos, swipe or arrows) for readers who just want
  to look through them. Any photo opens a full-screen viewer (arrows, swipe, Esc). A 3px gold
  reading-progress line runs across the top.
- **Titles are the links** and cover the whole card. No "Read more", no carousels, no coloured
  badges. Hover: a thin blue line draws under the title (link blue on paper, a lighter blue on
  the navy panel) and the photo lifts slightly (off with reduced motion). Blue is on trial;
  gold was the earlier choice.

- **Story extras (optional):** `figures` in a story's details shows a row of headline figures under the title (e.g. 2 days · 11 participants · 4 methods). Section headings (`##`) and bullet lists in the story text are styled. At most one photo sits after each paragraph or list; the rest appear only in the photo strip. Tall phone photos in the text are capped at 75% of the screen height. Set bodyPhotos to none in the story metadata to place the cover above the text and every image in the gallery below.

- For the ECEWS strategic communications story, three landscape photos appear in the body, beginning after the first paragraph under “Our Approach to Strategic Communications Training”. The eight-photo gallery includes the cover and all four portraits. In the story's front matter, bodyPhotos: landscape filters the body images and firstBodyPhotoAfterBlock: 5 sets the first position. Count top-level rendered blocks from one, including headings and each whole list, and recheck the placement if the opening text is restructured.

## What we do page

`/what-we-do/` reads like the scope section of a report, in the order its title promises.

- **Order:** the opening (`PageHero`: h1 and lede over the office photo), then Fields of practice, then How we help
  (the five services), then How we work with the page's one solid button.
- **Block names:** each block's name is an `h2` set as `.label` over a 2px ink rule in the margin
  (columns 1–3). Its content hangs from column 4 under a 1px ink rule, with `rule` hairlines
  between items. Nothing but the opening spans from column 1. Service titles are `h3` at
  `text-h3` and field titles `h3` at `text-h4`, so the services read as the main content.
- **Jump list:** beside the services from 1024px, sticky. On phones only the block's label shows.
- **Example links:** under a service, an underlined ink text link (15px semibold, 16px arrow that
  follows the last word, 44px tap target), quieter than a `Button`. Set in
  `practice.services[].example`. An optional lead-in (`practice.exampleLeadIn`) shows above each
  link as a label, only once Ayana supplies the words.
- **Arrival highlight:** opening `/what-we-do/#<service id>` (as the homepage rows do) draws the
  gold `.highlight` stroke behind that service's title, using `:target`. No motion, no JavaScript.
  A sanctioned use of the highlight, and the only one on the page.
- **Homepage section:** a plain `paper-sunk` band laid out as a split (see Photos): the office
  photo on the left, and on the right the five service titles only (descriptions live on this
  page), with no lines between rows. Hover or keyboard focus on a row draws the news
  card's blue line under the service title and nudges the arrow; focus uses the standard ring
  outside the row. It ends with a solid "Explore all services" button with no arrow.

## Our work page

`/our-work/` reads like the record of engagements in a capability statement, with the same frame
as What we do.

- **Order:** the opening (`PageHero`: h1 over the clinic photo; an introduction only once Ayana supplies
  `record.intro.summary`), then Featured (LOCATE HIV), then Other engagements, then the page's one
  solid button, aligned to column 4 with block-sized space above it.
- **Block names:** "Featured" and "Other engagements" are `h2`s set as `.label` over a 2px ink
  rule in the margin (columns 1–3); content hangs from column 4. The featured title is an `h3` at
  `text-h2`, the other engagements `h3`s at `text-h3`.
- **Featured rule:** the 2px gold rule replaces the 1px ink rule on top of the featured project.
- **Jump list:** under the "Featured" label from 1024px, not sticky. Hidden on phones.
- **Story links:** an engagement with a news story shows an underlined ink link with the story's
  exact title, styled like What we do's example links. Set in `record.items[].story`; an optional
  lead-in (`record.storyLeadIn`) shows only once Ayana supplies the words.
- **Arrival highlight:** opening `/our-work/#<engagement id>` draws the gold `.highlight` stroke
  behind that engagement's title, using `:target`. No motion, no JavaScript.
- **Homepage section (Selected engagements):** a plain navy band laid out as a split (see Photos): the
  clinic HIV-testing photo whole on the right, the engagements on the left (organisation over
  service, no lines between rows). It ends with a solid "View all engagements" button with no arrow. The
  homepage Our people band's "Meet the whole team" button also has no arrow.

## Our people page

`/people/` holds the whole team, in sections. The sections and people live in
`src/data/people.ts`: add a person to a section's `members`, or add a new section (id, title,
optional intro, members) and it appears on the page with its own jump link (`/people/#id`).

- **Hero:** the shared `PageHero` (see Components): the title on the left, and in the right half `PeoplePortraits`, three staggered capsule portraits (Dr Kenechukwu Michael Dibor, the founding partner and Chioma Nwuba, from shared profile data) whose lower edges fade into the navy. Straight bottom edge like the other heroes. The introduction and section links sit below the hero on paper.
- **Portrait accordion:** the grid uses two columns on phones, three from 768px and five from 1024px. Each portrait has a gold plus sign and its name over a soft navy gradient rising from the bottom left. On larger screens, hover or keyboard focus sweeps a translucent navy mist diagonally across the portrait over 460ms and brings the name and role into the upper left. The portrait stays visible with a 3px blur. Reduced motion shows the same states without the transition. Select a portrait to open a navy biography panel in its row. The portrait and nearby tiles animate in place over 330ms, with a short biography fade on close. The row keeps its scroll position as it rearranges. Reduced motion uses the native disclosure without those effects. The other rows stay available, and the focused portrait can close the panel with Escape. On phones, a smaller portrait and the person's role sit above the full-width biography.
- **Profile links:** each person has a section-specific anchor. A direct link opens that person's panel automatically. The native disclosure still works with JavaScript disabled, and reduced motion skips the panel entrance.
- **No photo:** use the person's initials on a navy tile.

- **Homepage preview:** an edge-to-edge navy band with up to four core-team portraits and one trustee portrait.
  On phones and tablets, the label, heading and "Meet the whole team" link are centered above
  the staggered capsule portraits. From 1024px, the copy aligns to the page's text margin
  and the portraits sit to its right. The band adds 40px of top and bottom padding on phones, 56px on tablets and 72px on desktop. The portraits fade up once as they enter the viewport,
  using a 520ms transition and the site's 140ms stagger. Hover or keyboard focus shows the
  person's name and raises the photo 4px. Selecting the portrait opens that person's row on
  Our People. Reduced motion turns off the entrance and lift while keeping the names and links.
  Full bios and governance details live on Our People and About. The preview uses the
  same portrait data and can render with just the heading and link if photos are unavailable.
- **Copy:** bios are the organisation's own words; only titles and punctuation around names
  are tidied. Never invent a bio line or a board role.
