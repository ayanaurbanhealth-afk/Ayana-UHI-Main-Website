# Content notes

Background notes on the content in `content/`: where things come from, decisions behind them and what still needs doing. They used to sit as `#` comments inside the content files, but Pages CMS deletes every comment in a file when someone saves it, so they live here instead. Notes that editors need while editing are in the form's help text (`.pages.yml`).

**Shown in every form:** the photo boxes show only file, description, caption, crop position and hide caption. A photo's `credit`, `credit_link`, `licence`, `licence_link` and `cropped` values stay in the file (Pages CMS keeps values its form doesn't show) and are edited by hand. Boxes marked "⚙️ Technical" affect search results, layout or matching.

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

## About page (`content/pages/about.yml`)

- **Rule:** every block names its source; no new copy for Ayana.
- **Shared with the home page:** the opening text and photo are also the home page's "About us" section. Under the page are the home page's partner logos (`home.yml`) and the contact section (`contact.yml`).
- **Search:** the browser tab shows "<title> | <site name>". The description is the organisational profile, p.1 ("About us"), first sentence.
- **Introduction:** Ayana's own introduction, word for word (Stories of Change document, 4 Dec 2026).
- **Photo:** supplied by Ayana with its introduction text (4 Dec 2026). Shown without a caption at the owner's request. **To do:** ask Ayana for the place, date and photographer.
- **Who we are:** organisational profile, p.1 ("About us"), word for word.
- **Mission and vision:** word for word from the organisational profile. Each has an icon (owner request, 7 Dec 2026).
- **Our values:** Ayana's "Value Proposition" document ("Our Values"), 7 Dec 2026, word for word.
- **How we work:** organisational profile, p.2 ("Experience and Capability"), word for word. The team-size figures under it are the home page's figures, without the first one (20+ years describes individual experience).
- **Why partner with us:** Ayana's "Value Proposition" document, 7 Dec 2026, word for word. It replaced the older profile p.4 wording, which also named the Gates Foundation.
- **Governance:** the sentence under it is the Board of Trustees introduction (`people.yml`), and the people come from there too. The "Our core team" heading is from the organisational profile, p.4 ("Our Core Team"), owner's request 7 Dec 2026.
- **Partners:** organisational profile, p.2 ("Partnerships and Networks"), word for word.

## What we do page (`content/pages/what-we-do.yml`)

- **Shared with the home page:** the heading, sentence, photo and services are also the home page's "What we do" section. The services heading ("How we help") is also the heading of that home section.
- **Search:** the browser tab shows "<title> | <site name>". With no search description, the search-engine description is the sentence at the top of the page.
- **Photo:** the owner's choice (10 Dec 2026), also shown whole (3:2) and large on the home page. **To do:** ask Ayana for the place and date.
- **`photo_brief`:** what the photo should show. It appears in an empty frame on the home page if the photo is removed. Hidden in the Pages CMS form; edit it by hand.
- **Example links:** `example_lead_in` is shown above each service's example link; use Ayana's exact words, leave empty until supplied. `example_text` / `example_link` are an optional link to an example of the work.
- **Service ids:** `id` is the service's web address name (`/what-we-do/#id`). Never change it once live.
- **How we work:** the sentence repeats the home page's team figures. The button under it is the menu button from `content/settings.yml` ("Partner with us").
