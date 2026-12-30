# The True Calendar

The year as a wheel drawn by the Sun and the Moon, at `/The-Living-Year/true-calendar/`.
The page works out the Sun and the Moon itself, for any year of the world from 5700 to 6290,
so it never runs out. Named the true calendar by Ana (Dec 2026): it is about time, and true to the sky;
it was first called A Timeless Calendar, and the old address forwards here.

- `ephem.js`: the Sun (Meeus' abridged VSOP87), the Moon (Meeus ch. 47), eclipses (ch. 54),
  ΔT from the Swiss Ephemeris table. Checked against the Swiss Ephemeris: Sun within 1″,
  Moon within 12.5″, New and Full Moons within 14 seconds.
- `script.js`: draws the wheel, the lunation ring and the lunation circle, and reads the day. A touch
  moves the Sun (a day a degree) or the Moon (about two hours a degree). Below the wheel, "By the clock"
  reads the moment by the clock of a place, Greenwich (UTC) unless another is chosen, and takes a date
  and time to find on the wheel; the place is kept in `localStorage` as `true-calendar-place`. The list is `ZONES`: under 60
  time zones, by country or region with their large cities (Ana, 27 Dec 2026), the reader's own clock first. The
  table follows it. "Keep a day of your own" takes a name and an ordinary date (a time, if
  known, with its own place from the same list; otherwise noon), finds the Sun's degree, and sets a gold star there.
  The stars stand outside the ring, clear of the Sun's track, so they can be picked; days close together move apart, and with the
  planets on they stand outside those too. The form and the list of days each fold away. No star is ever ready-made (Ana, 30 Dec 2026).
  Adding a star, or touching it in the list or on the wheel, opens the wheel on the day itself, in its own year and by its own
  place's clock; the Sun's return is a second line under it, always in the present year, and "Back to now" gives the reader's clock back (Ana,
  27 Dec 2026). Each star keeps the date as it was given, the Sun's exact place and the clock of its own place, so the
  date reads back unchanged and the return is the Sun's own, by that clock, a day to either side at most (27 Dec 2026). The stars stay on the device, under their old key, `timeless-marks`.
  The year's New and Full Moons are folded at the foot (both Ana, 27 Dec 2026).
  Under the line beside the wheel stands the ordinary calendar's day, smaller, so people can see it turn over as the Sun moves (Ana, 30 Dec 2026).
- `parts.js` (live 28 Dec 2026, Ana's yes): the ring of the 36 decans on the wheel, which can be put away with *The 12 signs*;
  the key to the twelve signs, with their elements by the alchemical triangles; one moment in four sizes of time; the eight
  phases by picture, name and degrees, as in *Astrology*, section 9; and *What comes back*, the spiral of days. A day on the
  spiral is also a gold star on the wheel: one list. The same word gathers the days, and where they gather most turns gold.
  Night jasmine, a clear dream and rain are an example, and give way to the first day of one's own. Printed, only the wheel remains.
- `sky.js` (the same day): a day found from its Sun and Moon, in both forms. The degree alone is enough, counted from 1, and gives
  the time to within about two hours; with minutes it is written as a chart has it, from 0, and gives it to about two minutes, with
  seconds to about one. Without a year, the days since 1900 with that sky are offered. If the degrees meet but the minutes don't, the
  day is still offered. 330 random skies found their own moment. Such a star keeps `sky`, so its time reads "about".
- `dec.js` and `heights.js` (live 28 Dec 2026, Ana's yes): *North and south*, the declinations of the Sun and the Moon, by the year
  and by the Moon's 18½ years, with the common year under each year of the world (Ana). A touch on the year takes the wheel to that
  day; a kept day shows its Sun as a star, and its own Moon above or below. The Moon's latitude is Meeus' (ch. 47, table B). Against
  NASA's: the Sun within 2″ and the Moon within 8″ from 2015 to 2035, both within 2′ from 1810 to 2390. Not printed.
- `nodes.js` (live 29 Dec 2026, Ana's yes): Rāhu and Ketu, by a switch under the wheel. The page always opens on the Sun and the
  Moon alone; the choice is not kept. The true place, not the mean one (they can differ by about 1¾º), taken from the Moon's own
  motion. Against NASA's Moon, 1810 to 2389: within about 3′. Not printed. In the Moon's 18½ years they add one sentence.
- `planets.js` (live 29 Dec 2026, Ana's yes): Mercury, Venus, Mars, Jupiter and Saturn, by a switch of their own under the wheel; the
  choice is not kept. They stand on a thin ring outside the rim, so the wheel draws in a little while they are shown. The dot is the true
  place; gathered signs move apart, with a fine line back. One too close to the Sun to be seen is fainter. The card gives degree, sign,
  where to look (broadly, from the distance to the Sun, for no particular place) and whether it is going back. It is a
  calendar, not an astrology app: it shows where the planets stand and never says what they mean (Ana, 29 Dec 2026). The places come from short series fitted to the Swiss Ephemeris, 1805 to 2398. Against NASA's: within 1′ to 2100, within
  2½′ to 2396. Uranus, Neptune and Pluto are left out. Not printed.
- *Clear all my days* (29 Dec 2026; end of `parts.js`): under the spiral, only when there are days to clear. It asks once more,
  since the days are kept only on the device.
- The order (Ana, 28 Dec 2026): the charts together, then what explains them. The wheel, *What comes back*, *North and south*,
  then *The signs and the phases* (the signs, the four sizes of time, the phases), then *Reading the wheel*. A touch on a phase
  brings the wheel into view; a touch on a sign stays, so its words can be read. Only the wheel is printed.
- The first and the last day: 21 March 1806 and 19 March 2397, 5700 to 6290 whole. The date boxes hold them, and *By the clock*
  says them when a date falls outside. A year still being typed moves nothing. The year box takes a common year too: 1974 goes to 5868.
- `calendar.css`: everything under `.tc`; the page around it gives `--paper`, `--ink`,
  `--ink-soft`, `--gold`, `--line`, `--display` and `--body`.
- `body.html`: the calendar. `site.html` and `artifact.html` hold it.

Build:

    python3 tools/true-calendar/build.py             # the site page
    python3 tools/true-calendar/build.py out.html    # and a one-file copy for the artifact

Settled with Ana (Dec 2026): the Sun's degree is the date, large at the centre; the lunation
ring is lit at the sign the Moon has reached; no season names and no "gates"; the common
calendar only below the wheel, by the clock, and small in the table. Circles run counter-clockwise
from Aries at the left.
