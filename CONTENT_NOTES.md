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
  - EntreNous Connect: logo from the client, 13 Dec 2026, the EN Connect mark cropped from the photo they sent.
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
- **Example links:** `example_lead_in` is shown above each service's example link; use Ayana's exact words, leave empty until supplied. `example_story` is an optional link to a news story about the work, picked from a list in Pages CMS (the link text is the story's title). `example_text` / `example_link` are the older typed form, kept only for links that aren't news stories (the LOCATE HIV example points to /our-work/#ecews-locate-hiv). The two story links were moved to `example_story` on 18 Dec 2026 so editors see them in the picker.
- **Service ids:** `id` is the service's web address name (`/what-we-do/#id`). Never change it once live.
- **How we work:** the sentence repeats the home page's team figures. The button under it is the menu button from `content/settings.yml` ("Partner with us").

## Our work page (`content/pages/our-work.yml`)

- Our work page (/our-work/), in the order visitors see it. The heading, photo and engagements are also the "Selected engagements" section of the home page.
- `seo.title`: Browser tab: "<title> | <site name>". The search-engine description is the featured summary.
- `hero.text`: Optional introduction under the heading. Use Ayana's exact words.
- `hero.photo`: Owner's choice (10 Dec 2026, replacing the ambulance photo): also shown whole (3:2) and large on the home page. Ask Ayana for the place, date and consent.
- `hero.mirror_photo`: Show the photo mirrored at the top of this page, so the health worker is in the clear part.
- `hero.photo_brief`: What the photo should show. Shown in an empty frame on the home page if the photo is removed.
- `jump_label`: Read by screen readers for the list of engagements beside the featured one.
- `featured.id`: The engagement's web address name (/our-work/#id). Never change it once live.
- `featured.service`: Shown under the name in the home page's list.
- `featured.photo_brief`: Only a photo from the LOCATE HIV work itself. Never show patients' faces. Without a photo, nothing shows here.
- `other_engagements.story_lead_in`: Optional words shown above each story link. Use Ayana's exact words; leave empty until supplied.
- `other_engagements.items.id` (item "ecews"): id: the engagement's web address name (/our-work/#id). Never change it once live. story: optional link to the news story about it, picked from a list in Pages CMS (moved from the older story_text / story_link on 18 Dec 2026 for ECEWS, NM House and EntreNous Connect, so editors see them in the picker).
- `other_engagements.items.id` (item "entre-nous-connect"): Added 13 Dec 2026, write-up and location word for word as sent by the client. Name spelled "EntreNous Connect" everywhere on the site (owner's choice, 17 Dec 2026; it was "Entre-Nous Connect" from 15 Dec). The id stays entre-nous-connect so the /our-work/#entre-nous-connect address keeps working.
- `other_engagements.items.id` (item "clap"): Added 13 Dec 2026, write-up and location word for word as sent by the client. Name as in the CLAP logo and the partner strip ("Project"; the write-up said "Program"), owner's choice.
- The button at the end of the page is the menu button from content/settings.yml.

## Our people page (`content/pages/people.yml`)

- Our people page (/people/), in the order visitors see it. The team and the Board of Trustees are also shown on the home page (portraits) and the About page (Governance). Each person: name, credentials (optional), position, bio (a blank line starts a new paragraph), note (optional, one key fact), photo (optional; without one, the person's initials show) and photo_position (which part of a tall photo to keep, as "across% down%": 50% 15% keeps the head). A person's link (/people/#team-dr-… or #board-…) is made from their name: renaming a person changes it. Board source: Ayana's "Board of Trustees List" document, December 2026. Owner request, 7 Dec 2026: each trustee follows the team's format, a one-line bio and a short note, condensed from their full bio (only facts it states). The full bios are kept outside the site (AyanaUrban/content/source/board-bios-full-v1-7dec.txt). Trustees are in the document's order. Which photo belongs to which trustee still needs Ayana's confirmation for Ifesi, Eyo and Ndulue.
- `seo.title`: Browser tab: "<title> | <site name>".
- `hero.portraits`: The three portraits beside the heading, left to right, by name (from the lists below).
- `jump_label`: Read by screen readers for the links to the sections below.
- `team.members.photo`: Also a trustee (confirmed by the owner, 5 Dec 2026): same photo.
- `team.members.name` (item "Mr. Dino Nsima"): Added 5 Dec 2026. Part of the management team. Bio and note summarised from his own profile.
- `team.members.photo`: Photo supplied by the owner, 7 Dec 2026.
- `team.members.name` (item "Ms. Favour Onyeche Adams"): Added 7 Dec 2026. Bio and note word for word as supplied by the owner (second version, same day).
- `team.members.photo`: Photo supplied by the owner, 10 Dec 2026.
- `board.intro`: Also the Governance text on the home page and the About page.
- `board.members.photo`: Cropped to a head-and-shoulders portrait (owner, 10 Dec 2026).

## Contact page (`content/pages/contact.yml`)

- Contact page (/contact/), in the order visitors see it. The heading, text, label and button below are also the contact section at the end of the home page and the About page.
- `seo.title`: Browser tab: "<title> | <site name>".
- `hero.heading`: Owner request, 7 Dec 2026: every contact section uses the exact same heading and text.
- `hero.side_image`: Ayana's logo symbol, on the right of the heading on wide screens (the official mark sent on 4 Dec 2026).
- `section_label`: The small label above the heading in the home and About contact sections.
- `form_button_text`: The button in the home and About contact sections (it opens this page).
- `phone_label`: Labels beside the phone number and email address.
- `form.topic_label`, `form.topic_hint`, `form.topics`, `form.closing_text`: New wording sent by the owner on 17 Dec 2026 ("How Can We Work Together?"), word for word. The first line of the list as sent ran two choices together ("Partnership and Collaboration Programme Design and Implementation"); the owner confirmed they are two choices. "Please select the nature of your enquiry:" is the hint under the question and "We look forward to hearing from you…" the line above the send button (owner's choice).
- `form.topics`: The choices in the "How Can We Work Together?" list. The code is what the form sends; public/contact.php repeats these, so a developer must change it too. Codes kept where a choice was renamed (proposal, programme, evaluation, capacity, other); partnership and research added 17 Dec 2026.
- `form.optional_text`: Added after the label of a field people may leave empty.
- `form.spam_trap_label`: A hidden field that only spam robots fill in.
- `form.messages`: Messages the form shows. public/contact.php repeats the sent, failed and field messages (word for word): change them only together with a developer.
- `form.messages.several_problems`: {count} becomes the number of answers.
- `prefer_to_call`: The note beside the form, above the email address, phone number and city.

## News page words (`content/pages/news.yml`)

- The News and articles page (/news/) and the fixed words on every story page. The stories themselves are in content/news/, one file each. Heading and introduction: Ayana's own words (Stories of Change, Dec 2026).
- `seo.title`: Browser tab: "<title> | <site name>".
- `label`: Top of the News and articles page.
- `featured_label`: The large story at the top of the page.
- `list_heading`: The list of all stories and its filter buttons (the buttons need JavaScript).
- `filter_names`: The name of each kind of story on its filter button. The kinds themselves are fixed.
- `filter_status_all`: Read out by screen readers after a filter is chosen. {count} becomes the number of stories, {filter} the filter's name in small letters.
- `story`: Words on every story page.
- `story.view_photo_label`: {number}, {total} and {description} are filled in for each photo.

## Page not found (`content/pages/not-found.yml`)

- The "Page not found" page, shown when an address doesn't exist (kept out of search results). Wording proposed 13 Dec 2026, minimal and awaiting Ayana's OK. The links under the heading are "Home" and then the menu from content/settings.yml.
- `seo.title`: Browser tab: "<title> | <site name>".

## Site settings (`content/settings.yml`)

- Site-wide settings, used on every page: the organisation's name and contact details, the menu, the header and the footer.
- `site_name`: The organisation's full name: header logo, footer, browser tabs ("About | …") and search engines.
- `short_name`: The short name search engines also know Ayana by.
- `other_names`: Other names people search for. Search engines read them from the home page. (Confirmed by the owner, 14 Dec 2026.)
- `site_description`: One-sentence description of Ayana: the home page's search-engine description, and the organisation description search engines read on every page.
- `contact.phone`: (Until 16 Dec 2026, public/contact.php repeated the phone number and email address. The build now writes them to contact-settings.php for the mailer, so editors can change them here.)
- `contact.city`: Office address (footer, Contact page, search engines). Ayana is described as working from "Nigeria", not only the city: international readers may not know Abuja.
- `contact.country_code`: Two-letter country code for search engines.
- `menu`: The menu at the top of every page and in the footer. Change the text only: a page's address (link) must never change once it is live.
- `menu_button`: The button at the end of the menu.
- `header`: Words in the header that only screen readers and keyboard users meet.
- `footer.links_label`: Read by screen readers for the footer's list of links.
- `footer.statement`: Follows "© <year> <site name>." on the last line.
- `photo_labels`: Words added under photos that show a caption, and in empty photo frames.

## News stories (`content/news/`)

Notes that sat in each story's details (front matter).

### advancing-nutrition-in-nigeria

- `title`: Title changed 11 Dec 2026 at the client's request (Dr Ndulue); the page address stays the same.

### amplifying-local-voices

- `title`: Sent by the owner on 15 Dec 2026 as "Communicating stories of impact- Entre Nous Connect Nov 2019.docx"; text word for word, with two owner corrections: "November 2029" → November 2019 (the file name's date), and the name spelled "Entre-Nous Connect" as everywhere else on the site (the document had "EntreNous Connect"). On 17 Dec 2026 the owner changed it to "EntreNous Connect" everywhere on the site, as in the document; the web address stays amplifying-local-voices. The document's opening line "Yaoundé, Cameroon | November 2019" is the place and date below. Photo 1 is the cover, as the document asks. Photos by Fahrenheit Pictures (marked).
- `type`: Story type, shown in the details line and used by the news page filters.

### beyond-capacity-building

- `order`: 1 = most recent. Added 7 Dec 2026 behind all the earlier stories (owner request: not first, not featured). From Ayana's document "Leading for Growth- NGO Executive story" (Blog 2), word for word.
- `type`: Story type, shown in the details line and used by the news page filters.
- `quote`: Pulled quote: a sentence (or part of one) copied word for word from the story below.

### beyond-the-16-days

- `title`: Sent by the owner on 13 Dec 2026 as "Beyond the 16 Days - GBV NN.docx"; text word for word. The summary is the document's "Suggested website excerpt". No exact publishing day was given, so the date is the month of the 2026 16 Days of Activism.

### building-healthy-cities

- `order`: 1 = most recent. Ayana sent the stories in this order (Stories of Change, Dec 2026) but no dates.
- `type`: Story type, shown in the details line and used by the news page filters.
- `place`: Only what the story itself says.
- `quote`: Pulled quote: a sentence (or part of one) copied word for word from the story below.

### ecews-25-years

- `order`: 1 = most recent. Ayana sent the stories in this order (Stories of Change, Dec 2026) but no dates.
- `type`: Story type, shown in the details line and used by the news page filters.
- `place`: Only what the story itself says.
- `quote`: Pulled quote: a sentence (or part of one) copied word for word from the story below.

### ecews-storytelling-training

- `title`: Sent by the owner on 17 Dec 2026 as "Telling Stories That Matter-ECEWS August 2024 (2).docx"; text word for word. A separate, earlier engagement from ecews-strategic-communications (December 2025). The document's opening line "August 2024 | Uyo, Nigeria" is the date and place; the italic line under the title is the story's first paragraph. The summary is the document's "Suggested excerpt for the website news listing". Its "Suggested website category" (News & Stories | Organisational Capacity Strengthening) is not a story kind on the site, so the kind is Engagement, like the other ECEWS training. Photo 1 is the cover, as the document asks ("use this photo as cover page"); the other eight follow in the document's order.

- `order`: 1 = most recent. Sent by Ayana on 5 Dec 2026; text replaced with Ayana's revised document on 6 Dec 2026 (Our Approach to Strategic Communications Training); the title stays as before (owner's choice). Text replaced again on 7 Dec 2026 with Ayana's fuller version (opening paragraph and key results added before the approach section), word for word; title, photos and quote unchanged. The photos are from Ayana's strategic communications training with ECEWS.
- `type`: Story type, shown in the details line and used by the news page filters.
- `quote`: No place: the story doesn't state one. Pulled quote: a sentence (or part of one) copied word for word from the story below.
- `first_body_photo_after_block`: Count top-level content blocks through the first paragraph under “Our Approach”.
- `photos.file` (item "../../media/news/ecews-strategic-communications/participants-reading-reviews.jpg"): Added 10 Dec 2026 at the owner's request (tall, so it shows in the photo strip at the end).

### international-womens-day-2026

- `title`: Sent by the owner on 17 Dec 2026 as "IWD 2026 article FINAL.docx"; text word for word. The document's line "International Women's Day 2026 | March 8th" is kept as the italic first line, as in beyond-the-16-days; the date is International Women's Day 2026 (8 March). The line "Opinion | 3-minute read" is left out: the kind Perspective says it is an opinion piece, and the site shows no reading times. The poster is the cover, shown whole (uncropped_cover).

### leading-for-growth

- `order`: 1 = most recent. Added 7 Dec 2026 behind all the earlier stories (owner request: not first, not featured). From Ayana's document "Leading for Growth- NGO Executive story" (Blog 1), word for word.
- `type`: Story type, shown in the details line and used by the news page filters.
- `quote`: Pulled quote: a sentence (or part of one) copied word for word from the story below.

### nm-house-growing-local-leaders

- `photos.file` (item "../../media/news/nm-house-growing-local-leaders/fellowship-event.png"): Cover chosen by the owner, 11 Dec 2026: the fellowship event photo (original file).

### nm-house-partnership-cameroon

- `order`: 1 = most recent. Ayana sent the stories in this order (Stories of Change, Dec 2026) but no dates.
- `type`: Story type, shown in the details line and used by the news page filters.
- `place`: Only what the story itself says.
- `quote`: Pulled quote: a sentence (or part of one) copied word for word from the story below.

### renewable-energy-and-health

- `order`: 1 = most recent. Sent by Ayana on 5 Dec 2026 with the ECEWS communications story; no date given.
- `type`: Story type, shown in the details line and used by the news page filters.
- `place`: Only what the story itself says.
- `quote`: Pulled quote: a sentence (or part of one) copied word for word from the story below.
- `photos`: Text word for word from Ayana's document, except one typo fixed for Ayana to confirm: "accelerate hee renewable energy transition" is written as "accelerate her renewable energy transition".

### responding-locally-to-global-health-threats

- `order`: 1 = most recent. Added 7 Dec 2026 behind all the earlier stories (owner request: not first, not featured).
- `type`: Story type, shown in the details line and used by the news page filters.
- `place`: Only what the story itself says.
- `summary`: The story's subtitle, word for word: used as its summary (featured panel and link previews).
- `quote`: Pulled quote: a sentence (or part of one) copied word for word from the story below.

### ta-connect-five-years

- `order`: 1 = most recent. Ayana sent the stories in this order (Stories of Change, Dec 2026) but no dates.
- `featured`: Featured at the top of the news page (owner's choice, 5 Dec 2026).
- `type`: Story type, shown in the details line and used by the news page filters.
- `place`: Only what the story itself says.
- `quote`: Pulled quote: a sentence (or part of one) copied word for word from the story below.

### taking-african-health-innovation-global-stage

- `order`: 1 = most recent. Added 7 Dec 2026 behind all the earlier stories (owner request: not first, not featured).
- `type`: Story type, shown in the details line and used by the news page filters.
- `summary`: The story's subtitle, word for word: used as its summary (featured panel and link previews).
- `quote`: Pulled quote: a sentence (or part of one) copied word for word from the story below. Ayana's suggested pull quote ("Strong organisations are built not only by the opportunities they win…") is not in the story text, so this is the closest sentence from the story itself.

### waste-is-a-public-health-challenge

- `order`: 1 = most recent. Ayana sent the stories in this order (Stories of Change, Dec 2026) but no dates.
- `type`: Story type, shown in the details line and used by the news page filters.
- `place`: Only what the story itself says.
- `quote`: Pulled quote: a sentence (or part of one) copied word for word from the story below.
