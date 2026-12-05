# The Soli Lunar Guide

The guide is Markdown, rendered into the site's own style.

- Words: `The-Living-Year/guide/guide.md`. Change the guide here.
- Drawings, the two forms and the season tables: `The-Living-Year/guide/parts/`,
  placed in the Markdown as `[[part: name]]`. `[[phase n]]` places a small Moon;
  `[[contents]]` the list of pages.
- Style: the site's own. `The-Living-Year/guide/guide-v1.css` only draws the
  parts, in the site's colours (season colours mean season), and sets the A5 print.

Render the page:

    python3 tools/soli-lunar-guide/build.py

The A5 edition is the page printed by the browser:

    node tools/soli-lunar-guide/print.cjs http://localhost:8765/The-Living-Year/guide/ guide.pdf

Read anywhere before it goes live: `python3 tools/soli-lunar-guide/standalone.py out.html`, then publish out.html to the guide artifact.
