# A Timeless Calendar

The year as a wheel drawn by the Sun and the Moon, at `/The-Living-Year/timeless-calendar/`.
The page works out the Sun and the Moon itself, for any year of the world from 5700 to 6290,
so it never runs out.

- `ephem.js`: the Sun (Meeus' abridged VSOP87), the Moon (Meeus ch. 47), eclipses (ch. 54),
  ΔT from the Swiss Ephemeris table. Checked against the Swiss Ephemeris: Sun within 1″,
  Moon within 12.5″, New and Full Moons within 14 seconds.
- `script.js`: draws the wheel, the lunation ring and the lunation circle, and reads the day.
- `calendar.css`: everything under `.tc`; the page around it gives `--paper`, `--ink`,
  `--ink-soft`, `--gold`, `--line`, `--display` and `--body`.
- `body.html`: the calendar. `site.html` and `artifact.html` hold it.

Build:

    python3 tools/timeless-calendar/build.py             # the site page
    python3 tools/timeless-calendar/build.py out.html    # and a one-file copy for the artifact

Settled with Ana (Dec 2026): the Sun's degree is the date, large at the centre; the lunation
ring is lit at the sign the Moon has reached; no season names and no "gates"; the common
calendar only small, in the table and at the foot of the day card. Circles run counter-clockwise
from Aries at the left.
