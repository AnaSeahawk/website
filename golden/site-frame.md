---
title: "Site Frame: a Golden Document"
status: working master
updated: 2026-12-23
serves:
  - anaseahawk.com: all 60 full pages
---

# Site Frame

One of the Golden Documents (see `golden/README.md`). The parts every page
shares: the menu at the top, the footer at the bottom, the name in the browser
tab, and the picture and words that show when someone shares a link. When one
of them changes, it changes here first, then on every page. A new page starts
from this one.

What each room is called, and how it is described, belongs to **Names &
Doorways**, which comes next.

---

## 1. The menu

**Ana Seahawk** on the left, leading home. Then, in this order:

> The Living Year · Writing · Conversations & Circles · The Sanctuary · About

Then the button for the light or dark theme. On a phone the five fold under
**Menu**.

Inside a room, its name may stand beside Ana's, as a way back: *Ana Seahawk ·
Sovereign Biophysics*.

## 2. The top line

The small gold line above a title leads one step back: from an essay to its
room, from the room to Writing, from Writing to home. Its words belong to Names
& Doorways.

## 3. The footer

> What matters most is the path of Heart.
> © Ana Seahawk · Privacy

*Heart* has a capital. Beside it, the emblem. Below it, the same five names as
the menu, with Home first. The home page leaves out that row.

**Chapters keep their own last line.** Most of Sovereign Biophysics, and
Freedom Is Love, close with a line written for that page, such as "The hands
remain in the work." A page there without one closes with the path of Heart.

**Privacy** is on every page.

## 4. The name in the browser tab

> The page · its room, when that helps · Ana Seahawk

Ana's name is always there, last, because search results show this line too.
Only the home page puts it first.

## 5. When a link is shared

A shared link shows a picture, a title and a sentence.

- **The title** is the page's own name.
- **The sentence** is the page's short description. Every page has one already.
- **The picture** is wide, 1200 by 630, and never carries a date, a price or the
  name of one event.

**One picture for each room**, shared by every page in it, so people know where a
link leads before they open it:

| Room | Picture |
|---|---|
| Home, About, Writing, Conversations, Privacy, and anything not listed | Ana's emblem, the heart-shaped flask |
| The Living Year, its guide, calendar and Circles | The Living Year roundel |
| From Plant to Body | The Wild rose, its own emblem |
| Sovereign Biophysics | Its gold and silver emblem |
| Śivāmbu, and *Beginning with the Body's Own Waters* | The egg of waters |
| Urbaculture | The Urbaculture roundel |
| Āyurveda | Ana's emblem, until it has one of its own |
| The Sanctuary | Its painting of the vine dome |

A new room gets its picture when it opens.

## 6. Behind the page

For the agents. `python3 tools/site_frame.py` sets the link preview, the true
address, the theme colour and the style stamps on every page; `--check` only says
what differs. Run it after making a page, and after any builder has rewritten one.

- The menu: `/site-menu-v1.css`, `/navigation-v2.css`, `/navigation-v2.js`.
  The theme: `/theme-system-v1.css`, `theme-init-v1.js` (in the head),
  `theme-v1.js`. Shapes and movement: `/shape-v1.css`, `/motion-v1.css`.
- A shared style file carries the same stamp (`?v=…`) on every page. When the
  file changes, its stamp changes in `tools/site_frame.py`, which carries it to
  every page; otherwise a returning visitor may see the old styling.
- The small tab picture: `/assets/ana-seahawk-emblem.jpg`. Theme colour
  `#eee9dd`. Every page names its language and its one true address
  (`rel="canonical"`).
- Link previews: `og:type`, `og:site_name`, `og:url`, `og:title`,
  `og:description`, `og:image` with its width, height and alt text, and
  `twitter:card` as `summary_large_image`. The room pictures live in
  `/assets/share/`; the emblem is `/assets/ana-seahawk-share.jpg`.
- Pages that only forward to another address have no frame.

---

## Decisions

- **23 Dec 2026.** One picture for each room. Ana: people know where
  they are going, and those who return to the site will recognise the room before
  they get there. Chapters keep their own closing lines: "we'll
  have a variation." Ana's name ends every tab title. All 60 pages brought into
  step the same day.
- **6 Dec 2026.** Ana's emblem is the picture for the home page's link.
- **22 Dec 2026.** Link pictures stay general, never one event's poster (Ana, for
  Mother Spirit).
