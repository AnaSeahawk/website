---
title: "Site Frame: a Golden Document"
status: draft, for Ana's review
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

**Sovereign Biophysics and Freedom Is Love** close with a line of their own,
such as "The history is not the only door." *(To decide: keep these.)*

**Privacy** is on every page.

## 4. The name in the browser tab

> The page · its room, when that helps · Ana Seahawk

*(To decide: five Sovereign Biophysics pages leave out Ana's name.)*

## 5. When a link is shared

A shared link shows a picture, a title and a sentence.

- **The title** is the page's own name.
- **The sentence** is the page's short description. Every page has one already.
- **The picture** is wide, 1200 by 630, and never carries a date, a price or the
  name of one event.

*(To decide.)* **One picture for each room**, shared by every page in it:

| Room | Picture |
|---|---|
| Home, About, Writing, Conversations, Privacy, and anything not listed | Ana's emblem, the heart-shaped flask |
| The Living Year, its guide, calendar and Circles | The Living Year roundel |
| From Plant to Body | The Wild rose, its own emblem |
| Sovereign Biophysics | Its gold and silver emblem |
| Śivāmbu | The egg of waters |
| Urbaculture | The Urbaculture roundel |
| Āyurveda | Ana's emblem, until it has one of its own |
| The Sanctuary | Its own photograph, as now |

## 6. Behind the page

For the agents.

- The menu: `/site-menu-v1.css`, `/navigation-v2.css`, `/navigation-v2.js`.
  The theme: `/theme-system-v1.css`, `theme-init-v1.js` (in the head),
  `theme-v1.js`. Shapes and movement: `/shape-v1.css`, `/motion-v1.css`.
- A shared style file carries the same stamp (`?v=…`) on every page. When the
  file changes, the stamp changes everywhere on the same day; otherwise a
  returning visitor may see the old styling.
- The small tab picture: `/assets/ana-seahawk-emblem.jpg`. Theme colour
  `#eee9dd`. Every page names its language and its one true address
  (`rel="canonical"`).
- Link previews: `og:type`, `og:site_name`, `og:url`, `og:title`,
  `og:description`, `og:image` with its width, height and alt text, and
  `twitter:card` as `summary_large_image`. Home is the model. Pictures live in
  `/assets/share/`.
- Pages that only forward to another address have no frame.

---

## What does not match yet

Counted on 23 December 2026, over 60 full pages.

- **Link previews:** 3 pages have a picture; 57 do not.
- **Privacy:** missing from two footers, *Agni* and *June 2026*.
- **Theme colour:** missing from those two and *The Phoenix*.
- **True address:** 12 pages name it; 48 do not.
- **Stamps:** `shape-v1.css` carries eight different ones.

This list goes when the work is done.

## Decisions

- **6 Dec 2026.** Ana's emblem is the picture for the home page's link.
- **22 Dec 2026.** Link pictures stay general, never one event's poster (Ana, for
  Mother Spirit).
