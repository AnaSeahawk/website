# Ana Seahawk

Living as Art.

[anaseahawk.com](https://anaseahawk.com/)

- [The Living Year](https://anaseahawk.com/The-Living-Year/): the year kept by the Sun and Moon, with its guide, calendar, journal and Circles.
- [Writing](https://anaseahawk.com/Writing/): the essays in rooms, among them [Śivāmbu](https://anaseahawk.com/Shivambu/), [Āyurveda](https://anaseahawk.com/Ayurveda/), [Urbaculture](https://anaseahawk.com/Urbaculture/) and [Sovereign Biophysics](https://anaseahawk.com/sovereign-biophysics-distillation/).
- [Conversations & Circles](https://anaseahawk.com/conversations/): one to one, and in company.
- [The Sanctuary](https://anaseahawk.com/The-Sanctuary/): a home for the study of Śivāmbu.
- [About](https://anaseahawk.com/About/): The Life Behind the Work.

## Keeping the site

GitHub Pages serves the HTML from `main`. Page addresses are kept: when a page
moves, its old address forwards. `_config.yml` lists what stays in the
repository without being served; the repository itself is public.

| File | Holds |
|---|---|
| `ARCHITECTURE.md` | the map of the rooms, and which pages are built from a source |
| `golden/` | the Golden Documents: one source for each wording that repeats |
| `ACCESS_BOUNDARIES.md` | what public, community and private mean here |
| `PUBLISH_CHECKLIST.md` | the look before each publish |
| `REVIEW_QUEUE.md`, `PUBLISH_BATCH_*.md` | the record of what was released, and when |

Nothing is published without Ana's approval.

## Navigation checks

Install the test dependency with `npm ci --prefix tests`, serve this directory
on localhost port 18770, then run `node tests/navigation.mjs`.
`ANA_TEST_BASE_URL` can point to another local server or the live site;
`ANA_TEST_CHROME` selects an installed Chromium executable.
`ANA_PLAYWRIGHT_MODULE` can select an existing Playwright module when using
shared tooling.
