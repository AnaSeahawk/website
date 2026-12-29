# Architecture

The map of anaseahawk.com. Last made true on 22 December 2026.

The menu on every page: **The Living Year · Writing · Conversations & Circles ·
The Sanctuary · About**. Group gatherings are Circles; one-to-ones are
conversations. Wording that repeats across pages and sites is kept in the
Golden Documents, which are private since 28 December 2026, and changes there first.

## The rooms

| Room | Holds | Reached from |
|---|---|---|
| `index.html` | Home: the doors, the guide sign-up, sister sites, giving | |
| `The-Living-Year/` | The year, its guide, calendar and journal, and the Circles. See below | menu |
| `Writing/` | The writing in rooms, each with one piece to begin with | menu |
| `conversations/` | One-to-one conversations, Circles and booking; *A Website of One's Own* | menu |
| `The-Sanctuary/` | The Sanctuary, and *El Santuario* in `es/` | menu |
| `About/` | The Life Behind the Work | menu |
| `Shivambu/` | The doorway to Śivāmbu | home, Writing |
| `Ayurveda/` | The doorway; `pathways.html` and the five pathways of *The Language of Life*; `the-art-of-making-space/`; `the-art-of-inhabiting/` with Somatic Awareness | home, Writing |
| `Urbaculture/` | Living with What Is Here, A Room for Living, Place Readings, Home as a Relationship, Eco Enzyme & Homemade Vinegar | home, Writing |
| `sovereign-biophysics-distillation/` | The research archive. See below | Śivāmbu, Writing |
| `Foundations/` | *Freedom Is Love* | About, Writing |
| `Ways-of-Living/` | One living page, *Beginning with the Body's Own Waters*, at its first address. Everything else here forwards | Śivāmbu, Writing |
| `privacy/` | Privacy | the footer |

### The Living Year

| Folder | Page |
|---|---|
| `guide/` | A Soli Lunar Guide |
| `true-calendar/` | The True Calendar |
| `journal/` | The Soli Lunar Journal |
| `phoenix/` | The Phoenix |
| `from-plant-to-body/` | From Plant to Body, the series |
| `pulse-of-life/` | The Pulse of Life, held 21 December 2026, with its slides |
| `keeping-the-year/` | True Time, a Circle |
| `living-waters/` | The Living Waters, a Circle |
| `shivambu-beginning/` | First Waters, a Circle |
| `somatic-awareness/` | Edges and Play, a Circle |

### Sovereign Biophysics

`index.html` opens the chapters in `00-orientation/`, then Method
(`10-method/`), Experiments (`20-experiments/`), Analysis (`30-analysis/`),
Synthesis (`40-synthesis/`) and the `Dictionary/`. Only the designed HTML pages
are served. The Markdown beside them is source, and opens to readers when a
piece has been reviewed and given its page.

## Pages built from a source

Change the source and rebuild. Never edit these pages by hand.

| Pages | Source | Build |
|---|---|---|
| `Ayurveda/`, the doorway and *The Language of Life* | the-vessel `in-development/ayurveda/drafts/` | the-vessel `in-development/ayurveda/site/build.py --release` |
| `Ayurveda/the-art-of-making-space/` | the-vessel `in-development/making-space/drafts/` | the-vessel `in-development/making-space/site/build.py --release`, after the one above |
| `The-Living-Year/guide/` | `guide/guide.md`, with drawings and tables in `guide/parts/` | `tools/soli-lunar-guide/build.py` |
| `The-Living-Year/true-calendar/` | `tools/true-calendar/` | `tools/true-calendar/build.py` |
| `The-Living-Year/pulse-of-life/` | `pulse-of-life/programme.md` and `parts/` | `tools/pulse-of-life/build.py`; `journal_entry.py` then made it a held entry |
| `The-Living-Year/from-plant-to-body/` | the-vessel `in-development/from-plant-to-body/` | `website-page/series_page.py` in that folder |
| `The-Sanctuary/` | the-vessel `in-development/sanctuary/proposal/` | `tools/sanctuary/build.py` |

## Forwarding addresses

Kept so that old links arrive.

| Address | Goes to |
|---|---|
| `Map/` | `/Writing/` |
| `work-with-ana/`, `Consultations/` | `/conversations/` |
| `work-with-ana/shivambu-beginning/`, `work-with-ana/somatic-awareness/` | the same Circles under `/The-Living-Year/` |
| `The-Living-Year/timeless-calendar/` | `/The-Living-Year/true-calendar/` |
| `Ways-of-Living/` and `home-and-habitat/` | `/Urbaculture/` |
| `Ways-of-Living/the-body-as-home/somatic-awareness.html` | `/Ayurveda/the-art-of-inhabiting/somatic-awareness.html` |
| `Foundations/` and `freedom-is-love-lineage-of-record.html` | `Foundations/freedom-is-love.html` |
| `sovereign-biophysics-distillation/00-orientation/manifesto-clear-mirror.html` | *The Jar Held to the Light*, at its Clear Mirror |
| `give/` | the giving section on home |
| `calendar/` | the True Calendar, `The-Living-Year/true-calendar/` |

## In the repository, not served

`_config.yml` keeps these off the site. The repository is public, so anyone can
still read them on GitHub.

- `tools/`, `tests/`: the builders and the navigation checks.
- `The-Vessel/`: the earlier companion archive, once called The Living Record.
- `Relationship/`: plant relationship notes.
- `living-ferments/`: ferment notes and photographs.
- `archive/`: the generated-archive pilot of June, built by
  `tools/build_archive_views`.

The last four are resting. Their place is to be decided with Ana.

## Shared styles and scripts

- `tools/site_frame.py`: keeps the shared frame (link previews, addresses, style
  stamps) the same on every page. The rules are in the Golden Document *Site Frame*.
- `styles.css`, `shape-v1.css` (doors, thresholds, seasons), and the
  `theme-*` files for light and dark.
- `site-menu-v1.css`, `navigation-v2.css`, `navigation-v2.js`: the menu. On a
  phone it opens with a button and closes with Escape; the links still work
  without JavaScript.
- `sky-v1.js`: writes today's Sun and Moon into any `[data-sky]` element, from
  a Swiss Ephemeris table that runs to April 2028.
  Today's line ends with the sign of the lunation, counted from the Sun on to
  the Moon; the lines beside other dates don't carry it.
- `circle-turn-v2.js`: the drawing of the open seat, where hands go up and the
  ring turns to bring each one to speak. `circle-turn-v1.js`, with a single
  hand, serves the earlier Circle drawings.
- `sources-v1.css`, `sources-v1.js`: the sources drop-down, which opens itself
  when a link points inside it.

## Public and private

- The public site carries bounded summaries and finished pieces. Sensitive and
  operational detail lives in the private repository, `the-vessel`.
- Frontmatter visibility is not access control; see `ACCESS_BOUNDARIES.md`.

## How a page is published

1. Draft, and set `status`, `visibility` and `claim_tier`.
2. Check the wording that repeats against the Golden Documents.
3. Go through `PUBLISH_CHECKLIST.md`.
4. Preview, and publish with Ana's approval.
5. Add its entry to the release log, and check the live page.

## Guardrails

- No medical claims, and no instruction-like operational detail.
- Raw data keeps its context and its dates.
- A new room gets its line here on the day it opens.
