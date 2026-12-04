## 2026-12-04 — Homepage photography

- Starting point: the community preview used Gombe in the hero and an Abuja aerial in a narrow About column. Update the two photos and check responsive layout on feature/photo-slots.
- Changed: Kelly aerial in the hero and Gombe landscape in About; both keep source metadata and show only the photograph. Updated DESIGN.md and the homepage snapshot. Hero motion respects reduced motion.
- Verified: production images and HTML, type checks, and browser layout at 390 and 1280 px. Both figures had no caption or horizontal overflow. Changes are local for review.
- Follow-up: set the aerial behind the hero copy with a navy gradient. Kept the figures on the paper below. Verified both actions were visible at 390 and 1280 px.

## 2026-12-04 — Contact email and team portraits

- Enabled the existing email address in the homepage contact section, contact page and footer. Removed empty portrait frames from People. Completed portraits display as a set.

- Verified: the running homepage and contact page both expose the mailto link. The People section has no empty frames and the LOCATE preview slot remains available. Mailbox delivery was not tested.
- Added the supplied LinkedIn profile URL to both contact sections and the shared footer. Verified the link targets on the running homepage and contact page. Updated README and DESIGN.md.

## 2026-12-04 — Partners logo scroll

- The existing Partners grid becomes a looping strip with a pause control and a static reduced-motion layout.
- Verified in the local browser at 390 and 1280 px: keyboard pause and resume work, and the strip stays within the page width.
- Follow-up: removed the visible pause control and tile borders, blended white-backed artwork into the page, and softened the edges of the loop.
- Reordered the five partners to interleave name-only entries with logos. Used semibold Public Sans for the names to match their visual weight to the marks.
- Confirmed the new name order and Public Sans in the local preview at 390 and 1280 px. No horizontal page overflow.

## 2026-12-04 — Contact and LOCATE content cleanup

- Removed the Office row from the homepage and Contact page, and the expandable source entry from LOCATE HIV. Kept the project summary, funder facts and short evidence sentence.

## 2026-12-04 — Homepage header over aerial

- Starting point: the sticky paper header sat above the aerial as a separate band. Reuse the existing scroll state for a homepage-only overlay.
- Implemented the homepage-only header overlay using the existing scroll state. The aerial extends beneath the header and desktop navigation uses a top gradient for contrast.
- Verified at 390 and 1280 px in the local preview. Opening the mobile menu kept the hero in place, and using Explore our work switched the header to paper on scroll. Contact started with paper.

## 2026-12-04 — Hide the empty LOCATE photo card

- The LOCATE feature showed a photo placeholder. Render the figure when a photo is supplied so it can be added later.
- Verified in the local homepage response that LOCATE keeps its funding details and renders without an empty figure.

## 2026-12-04 — Full engagement descriptions

- Starting point: Other engagements showed shortened descriptions. Page 3 of the Ayana organisational profile supplies the full text for all three rows.
- Verified the three descriptions in the running homepage against the source PDF, word for word. Updated the design notes and homepage snapshot.
