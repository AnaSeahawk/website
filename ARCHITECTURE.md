# Architecture

## Purpose
Public-facing archive for Ana Seahawk.

## Lanes
- `index.html`: Home on three doors (Gather: The Living Year · Read: The Writing · Talk: Conversations), the Soli Lunar Guide sign-up, sister sites.
- `README.md`: repository index.
- `About/`: The Life Behind the Work, with Foundations linked beneath it.
- `Shivambu/`: reader entry for introductory writing, workshops, private conversations and the Sovereign Biophysics research archive.
- `Ways-of-Living/`: The Body as Home and Home & Habitat, including Urbaculture, A Room for Living, and Place Readings under `Ways-of-Living/home-and-habitat/`. The Shivambu introduction retains its original address here and returns to the Shivambu entry.
- `Writing/`: the writing in rooms, each with one piece to begin with. `Map/` now forwards here.
- `Ayurveda/`: Āyurveda, a room of two works. `index.html` is the doorway; `pathways.html` is The Language of Life (the introduction and five pathways, each pathway at its own address) with its drawings in `assets/`; `the-art-of-making-space/` holds The Art of Making Space (an introduction and seven essays) with its drawings in its own `assets/`. Built from the private drafts in the-vessel (`in-development/ayurveda/site/build.py --release`, then `in-development/making-space/site/build.py --release`); change the drafts there, then rebuild, never these pages by hand.
- `conversations/`: one-to-one conversations, subjects and booking. `work-with-ana/` and `Consultations/` forward here, anchors kept.
- `Foundations/`: existing lineage article, reached through About; its address is preserved. Other source material remains subject to review.
- `The-Living-Year/`: the year, its calendar, the Circles in the seasons, the True Time Circle (`keeping-the-year/`) and the guide. The whole Soli Lunar Guide is at `guide/`: its words in `guide/guide.md`, its drawings and tables in `guide/parts/`, rendered in the site's own style by `tools/soli-lunar-guide/build.py`; `guide-v1.css` draws only the parts and the A5 print. Circle pages live beneath it (`shivambu-beginning/`, `somatic-awareness/`); their old `work-with-ana/` addresses forward. The True Calendar is at `true-calendar/`, built from `tools/true-calendar/` (`build.py`), the same source as its claude.ai artifact; its first address, `timeless-calendar/`, forwards.
- `The-Vessel/`: legacy companion archive retained at its existing paths; removed from homepage and Map navigation. This release opens only the reviewed story under About.
- `archive/`: draft generated living-map pilot. It uses metadata to show entries chronologically and by thread without moving the source files or replacing the reader paths.
- `ACCESS_BOUNDARIES.md`: operational meaning of `public`, `community`, and
  `private` before publishing or paid-access work.
- `Relationship/`: plant relationship notes.
- `sovereign-biophysics-distillation/`: bounded research layer.
- `tools/`: local helpers for generated website indexes and archive views.

## Public/Private Split
- Public repo keeps bounded summaries and orientation.
- Sensitive operational detail is migrated to private repo: `the-vessel`.
- Frontmatter visibility is not access control; see `ACCESS_BOUNDARIES.md`.
- Public navigation is **The Living Year / Writing / Conversations / About**. Group gatherings are Circles; one-to-ones are conversations. `sky-v1.js` writes today's Sun and Moon into any `[data-sky]` element from a Swiss Ephemeris table running to April 2028; `shape-v1.css` holds the doors, threshold and season styles. The private source container remains The Vessel.
- `site-menu-v1.css`, `navigation-v2.css` and `navigation-v2.js` provide the shared menu. The mobile menu opens with a button, closes with Escape, and leaves links available when JavaScript is disabled.

## Workflow
1. Draft and clean.
2. Add metadata (`status`, `visibility`, `claim_tier`).
3. Validate with `PUBLISH_CHECKLIST.md`.
4. Update `REVIEW_QUEUE.md`.
5. Publish in small batches.

## Guardrails
- No medical claims.
- No instruction-like operational detail in public lane.
- Preserve raw data context and chronology.
- Keep generated views subordinate to the source entries and reader paths.
