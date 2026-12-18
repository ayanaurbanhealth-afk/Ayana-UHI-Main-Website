# How to change the website

This guide is for Ayana staff. It explains how to change words and photos on the website and how to add a news story, without touching any code.

There are two ways to make a change:

- **Pages CMS** (recommended): a website with simple forms, at [app.pagescms.org](https://app.pagescms.org).
- **Editing the files directly** on GitHub, for people comfortable with that.

Both change the same files, so use whichever you prefer.

## Before you start: three rules

1. **Every photo needs a description.** Describe what the photo shows in one sentence, for people who can't see it. The website won't publish a photo without one.
2. **Use Ayana's own words.** Type or paste the text exactly as Ayana approved it.
3. **Never change a page's address.** Addresses are things like `/about/` or `/news/ecews-25-years/`. Other websites and search engines link to them. The forms lock the menu addresses for you.

## What happens after you save

1. Your change is saved and the website checks it automatically.
2. If everything is fine, the change appears on the live website **3 to 5 minutes later**. Refresh the page to see it.
3. If something is wrong (for example, a photo has no description), **nothing changes on the live website**. The person who looks after the website's GitHub account gets an email saying what to fix. Fix it and save again.

Every change is recorded, so any mistake can be undone.

## Where everything is

Everything you can change is in two folders:

- **`content`**: all the words, one file per page.
- **`media`**: all the photos and logos.

| On the website                                       | In Pages CMS                           | File                                 |
| ---------------------------------------------------- | -------------------------------------- | ------------------------------------ |
| Menu, footer, phone, email, address, LinkedIn        | Site settings                          | `content/settings.yml`               |
| Home page                                            | Pages → Home page                      | `content/pages/home.yml`             |
| About page                                           | Pages → About page                     | `content/pages/about.yml`            |
| What we do page (and the services on the home page)  | Pages → What we do page                | `content/pages/what-we-do.yml`       |
| Our work page (and the engagements on the home page) | Pages → Our work page                  | `content/pages/our-work.yml`         |
| Our people page (team, Board of Trustees)            | Pages → Our people page                | `content/pages/people.yml`           |
| News and articles page                               | Pages → News page and story page words | `content/pages/news.yml`             |
| A news story or article                              | News and articles                      | `content/news/` (one file per story) |
| Contact page and form                                | Pages → Contact page                   | `content/pages/contact.yml`          |
| "Page not found" page                                | Pages → Page not found                 | `content/pages/not-found.yml`        |

**Some text appears on two pages but is kept in one place**, so both always match. The form tells you when this is the case. For example:

- The services on the home page are edited on the **What we do page** form.
- The engagements on the home page are edited on the **Our work page** form.
- The contact section at the end of the home and About pages is edited on the **Contact page** form.

## Using Pages CMS

### Signing in

1. Go to [app.pagescms.org](https://app.pagescms.org).
2. Sign in with the email address you were invited with. You'll get a sign-in code by email.
3. Open the **Ayana website** project.

On the left you'll see **Site settings**, **Pages**, **News and articles** and **Media**.

### Changing text

1. On the left, open the page you want, for example **Pages → About page**.
2. Find the section. The sections are in the same order as on the website.
3. Click into the box and change the words.
4. Press **Save**. Your change goes live in 3 to 5 minutes.

### Changing a photo

1. Open the page and find the photo, for example **Top of the page → Photo**.
2. Click the photo, then choose **Upload** and pick the new photo from your computer. You can also choose a photo you uploaded before.
3. Update **Photo description (alt text)** so it describes the new photo.
4. Press **Save**.

Each photo you upload gets its own new file name, so uploading never replaces a photo used somewhere else. Use a clear photo at least 1600 pixels wide (portraits: at least 600 pixels wide). The website makes it smaller and faster by itself. Only use photos Ayana has permission to publish, and never show patients' faces.

### Adding a news story or article

1. On the left, open **News and articles**.
2. Press the button to add a new entry.
3. Fill in the form:
   - **Title**.
   - **Web address**: 2 to 5 words, like `world aids day 2026`. It becomes the story's address, `/news/world-aids-day-2026/`: Pages CMS turns the words into lower case with hyphens. Set it once: changing it after the story is created does not move the story.
   - **Date**: year and month like `2026-06`, or with the day like `2026-06-15`.
   - **Kind of story**: Milestone, Partnership, Engagement, Perspective or Article.
   - **Partner organisation** and **Place** (only if the story mentions them).
   - **Photos**: add each photo with its description. The first photo is the main one. Every story except an article needs at least one photo.
   - **Story text**: paste the text. Use the toolbar for headings, bold text and lists.
   - **Short summary** is optional. Stories are listed newest first by date.
4. Press **Save**. The story appears on the News page, the home page and in search engines' list of pages within 3 to 5 minutes.

### Adding or changing a person

Open **Pages → Our people page**. Under **Our team** or **Board of Trustees**, open a person to change them, or press **Add** at the end of the list to add someone. Leave a blank line in the **Bio** to start a new paragraph. Without a portrait, the person's initials show.

The people shown on the home page are listed by name (**Home page → Our people section → Portraits shown, by name**). Write names exactly as they appear in the lists; a name that doesn't match is left out.

### Adding a project or a service

- **A project:** open **Pages → Our work page**, go to **Other engagements → Engagements** and press **Add**. Fill in the organisation, place, service and description. To link it to a news story, pick the story under **Related story**.
- **A service:** open **Pages → What we do page**, go to **Services** and press **Add**. Fill in the service and its summary, and pick a **Related story** if there is one.

In the **Related story** list each story starts with its date. Type a word from the title to find it quickly.

The website makes each new project's and service's web address from its name.

## Editing the files directly (on GitHub)

1. Go to the website's page on GitHub and open the `content` folder.
2. Open the file you need (see the table above) and click the pencil icon (**Edit this file**).
3. Change only the words after the colon (`:`), and keep the spaces at the start of each line exactly as they are. For example:

   ```yaml
   hero:
     heading: About Ayana
   ```

4. If your text contains a colon followed by a space (`: `), put the whole text in single quotes: `title: 'Amplifying Local Voices: Ayana UHI Partners…'`. To write an apostrophe inside single quotes, type it twice (`''`).
5. Click **Commit changes**. The change goes live in 3 to 5 minutes, after the automatic checks.

**To swap a photo by hand:** upload the new photo to the same folder in `media` with **exactly the same file name** as the old one, replacing it. Then update its description in the content file.

**To add a story by hand:** copy an existing story file in `content/news/`, give the copy a new name (its address), and change everything in it, including `web_address`, which must be the new name without `.md`. Put its photos in a new folder, `media/news/<the same name>/`, and list them under `photos:` as `../../media/news/<the same name>/<photo file name>`.

## Things that need a developer

- **The enquiry form's topic choices and messages.** The enquiry form's mailer repeats them, so a developer must change both together. The form doesn't show them.

The **phone number and email address** are changed in **Site settings → Contact details**: the website and the enquiry form both follow. Enquiries are sent to the email address you enter there.

- **A new page, a page's address, the design, colours or layout.**

If you're unsure, ask before saving. Every change can be undone, but it's quicker not to need to.
