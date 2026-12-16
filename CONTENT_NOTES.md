# Content notes

Background notes on the content in `content/`: where things come from, decisions behind them and what still needs doing. They used to sit as `#` comments inside the content files, but Pages CMS deletes every comment in a file when someone saves it, so they live here instead. Notes that editors need while editing are in the form's help text (`.pages.yml`).

Keep this file up to date when content changes for a reason worth remembering. Staff guide: [CONTENT_GUIDE.md](CONTENT_GUIDE.md).

## Home page (`content/pages/home.yml`)

- **Rule:** every claim must be something Ayana can back up; no adjectives doing a fact's job.
- **Sections that show text kept in another page's file**, so it always matches:
  - About us → text and photo from `about.yml` (hero)
  - What we do → heading, sentence, photo and services from `what-we-do.yml`
  - Selected engagements → heading, photo and engagements from `our-work.yml`
  - Our people → the portraits, by name, from `people.yml` (team first, then the board)
  - Contact (end of the page) → `contact.yml`
- **Search title:** the home page's `seo.title` is the full browser-tab and search-result title. The description search engines show is `site_description` in `content/settings.yml`.
- **Top of the page:** owner direction, 4 December 2026: one plain headline, one short sentence, one solid action and one secondary link. The headline is in three parts; the middle part is shown in gold. The second link, `#work`, jumps to the Selected engagements section. Both links are read-only in Pages CMS.
- **Main photo:** a temporary stand-in (Pexels, photographer Kelly, https://www.pexels.com/photo/3030272/), not Ayana's own. Replace it with Ayana's own photo when the owner approves one. Shown with no text over or under it (owner request, 4 Dec 2026). Its credit and link stay in the file but aren't shown in the form.
- **Figures:** the four figures under the headline. The last three also show on the About page (How we work).
- **Partner logos:** about 240 px on the long side. `dark_background` keeps the logo's own dark background instead of blending it into the page.
  - Entre-Nous Connect: logo from the client, 13 Dec 2026, the EN Connect mark cropped from the photo they sent.
  - CLAP: logo from the client, 13 Dec 2026, the round CLAP emblem cropped from the logo they sent.
- **Latest news:** the three newest stories, shown once there are at least three.
