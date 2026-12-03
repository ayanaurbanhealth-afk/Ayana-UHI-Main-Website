# Ayana UHI design system

The rules every visual decision follows. When something isn't covered, decide, then record it here.
Tokens live in the `@theme` block of `src/styles/global.css`; components use the token names, never raw values.

## Colour

Navy leads; sky and gold are accents. All three come from the Ayana logo (Brief 01, 3 Dec 2026).

| Role (Tailwind name) | Hex       | Use                                                         |
| -------------------- | --------- | ----------------------------------------------------------- |
| `primary`            | `#1D2D5C` | Headings, buttons, nav, links, dark surfaces                |
| `primary-strong`     | `#142044` | Hover and pressed states of primary elements                |
| `accent`             | `#58A4C4` | Decoration only (rings, glows). Never text or control edges |
| `accent-tint`        | `#EEF5F9` | Tinted cards and sections, the hero wash                    |
| `highlight`          | `#E8B93C` | Underlines, rules, small labels on navy, icon chips         |
| `highlight-tint`     | `#FBF1D6` | Highlight-tinted cards (Mission)                            |
| `highlight-strong`   | `#B98614` | Decorative icons on white                                   |
| `paper`              | `#FBFAF6` | Page background                                             |
| `body`               | `#28364B` | Body text                                                   |
| `muted`              | `#5B6678` | Captions, credentials, footer text                          |
| `white`              | `#FFFFFF` | Text and icons on dark surfaces                             |
| `success`            | `#0F6B3C` | Labelled success states only (e.g. "Message sent")          |

### Contrast (WCAG 2.x)

| Pair                                                  | Ratio                        |
| ----------------------------------------------------- | ---------------------------- |
| White on primary                                      | 13.27:1                      |
| Primary on paper / on accent-tint                     | 12.71:1 / 12.05:1            |
| Body on paper / on white                              | 11.69:1 / 12.21:1            |
| Muted on paper / white / accent-tint / highlight-tint | 5.56 / 5.81 / 5.27 / 5.16 :1 |
| Highlight on primary                                  | 7.23:1                       |
| White at 75% on primary                               | 8.14:1                       |
| Accent on white                                       | 2.79:1 (decoration only)     |

Rules that follow from these numbers:

- **No gold text on light surfaces.** Gold on paper is 1.76:1, and even `highlight-strong` is only 3.10:1. Light-surface eyebrows are navy with a short gold rule in front.
- **No text below 75% white on navy.** Smaller alphas fail 4.5:1 on the translucent cards inside navy panels.
- **No opacity-faded text on light surfaces.** Use `body` or `muted` instead of `text-…/60`-style fades.

## Interaction states

- **Primary button:** `primary` fill, white text; hover and pressed use `primary-strong`.
- **Secondary button:** white fill, `primary` text, 1px `primary` border; hover and pressed use `accent-tint`.
- **Nav links:** `primary`; hover turns `primary-strong` and underlined.
- **Inline links:** any link inside a `<p>` is underlined (global rule), so meaning never relies on colour alone.
- **Keyboard focus:** a 2px solid outline with a 3px offset, on every focusable element. It is `primary` on light surfaces and white inside `.surface-dark`. Add `.surface-dark` to any navy section or panel that contains focusable elements.
