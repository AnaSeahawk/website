# The Soli Lunar Guide

The guide is Markdown, rendered into the site's own style.

- Words: `The-Living-Year/guide/guide.md`. Change the guide here.
- Drawings, the two forms and the season tables: `The-Living-Year/guide/parts/`,
  placed in the Markdown as `[[part: name]]`. `[[phase n]]` places a small Moon;
  `[[contents]]` the list of pages. `lunation_wheel.py` draws the Zodiac of the
  Lunation. The Pulse of Life page and slides also use some of these parts.
- Style: the site's own. `The-Living-Year/guide/guide-v1.css` only draws the
  parts, in the site's colours (season colours mean season), and sets the A5 print.

## The version

The guide carries its version under the title, on the page and on the printed
cover, with the Sun and Moon of the day it was made. Three lines at the top of
`guide.md` hold it: `version`, `version-date` and `version-at` (the moment, in
Universal Time, from which the page reads the sky).

- Something added, or a change in meaning: the next whole number.
- A small mend: a point number, 3.1.

Each version is printed again and noted in the release log.

- **Version 1**, 5 December 2026: the whole guide, first on the site.
- **Version 2**, 15 December 2026: the year's turns named by their signs, and the
  birthday example read mark by mark.
- **Version 3**, 24 December 2026: the two cycles that drift, the degree, minute
  and second written out, and where the year begins.
- **Version 4**, 26 December 2026: the Zodiac of the Lunation, one wheel for the
  twelve signs and the eight phases.

## Building it

Render the page:

    python3 tools/soli-lunar-guide/build.py

The A5 edition is the page printed by the browser:

    node tools/soli-lunar-guide/print.cjs http://localhost:8765/The-Living-Year/guide/ guide.pdf

Read anywhere before it goes live: `python3 tools/soli-lunar-guide/standalone.py out.html`, then publish out.html to the guide artifact.
