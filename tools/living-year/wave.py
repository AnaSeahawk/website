"""The Living Year wave: the Sun's year as a wave, from Aries to Aries, with its
New Moons (each with the Sun's place) and the Circles pinned where the Sun
stands on their day.

Run:  python3 tools/living-year/wave.py 5920
(The wave came off The Living Year on 27 December 2026; this still draws it when a page
needs one.)
It prints the <div class="wavebox">…</div> and the quarters-and-new-moons fold,
for The-Living-Year/index.html. The Sun and Moon come from
tools/true-calendar/ephem.js, the site's own ephemeris.
"""
import json
import math
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
EPH = HERE.parent / "true-calendar" / "ephem.js"
FE = "︎"
SIGNS = "♈♉♊♋♌♍♎♏♐♑♒♓"
NAMES = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio",
         "Sagittarius", "Capricorn", "Aquarius", "Pisces"]
ELEMENTS = ["fire", "earth", "air", "water"]

# The Circles of this Sun-year: (start in UT, title, kind, page)
CIRCLES = [
    ("2026-12-21T20:30Z", "The Pulse of Life", "learn", "/The-Living-Year/pulse-of-life/"),
    ("2026-12-30T16:30Z", "A Page at the Turn", "learn", "/The-Living-Year/from-plant-to-body/#c-2026-12-30"),
    ("2027-01-07T16:30Z", "One Page Under the New Moon", "share", "/The-Living-Year/from-plant-to-body/#c-2027-01-07"),
    ("2027-01-15T16:30Z", "The Women Before Us", "learn", "/The-Living-Year/from-plant-to-body/#c-2027-01-15"),
    ("2027-01-23T16:30Z", "What Was Handed Down", "share", "/The-Living-Year/from-plant-to-body/#c-2027-01-23"),
    ("2027-01-29T16:30Z", "Plant Waters", "learn", "/The-Living-Year/from-plant-to-body/#c-2027-01-29"),
    ("2027-02-06T16:30Z", "What the Jar Holds", "share", "/The-Living-Year/from-plant-to-body/#c-2027-02-06"),
    ("2027-02-19T16:30Z", "The Living Waters", "learn", "/The-Living-Year/from-plant-to-body/#c-2027-02-19"),
    ("2027-02-26T16:30Z", "A Long Tide", "share", "/The-Living-Year/from-plant-to-body/#c-2027-02-26"),
    ("2027-03-04T16:30Z", "What Returns", "share", "/The-Living-Year/from-plant-to-body/#c-2027-03-04"),
]
SERIES = ("From Plant to Body", "/The-Living-Year/from-plant-to-body/", 1)  # index of its first Circle


def ephem(am):
    times = [c[0] for c in CIRCLES]
    js = f"""
const E=require({json.dumps(str(EPH))});
const y=E.year({am});
const ms={json.dumps(times)}.map(s=>Date.parse(s));
console.log(JSON.stringify({{t0:y.t0,t1:y.t1,
  gates:y.gates.map(g=>({{deg:g.deg,t:g.t}})),
  news:y.phases.filter(p=>p.k===0).map(p=>({{t:p.t,sun:p.sun,ecl:p.ecl||null}})),
  circles:ms.map(t=>E.sun(t))}}));"""
    return json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout)


def utc(ms):
    return datetime.fromtimestamp(ms / 1000, tz=timezone.utc)


def place(lon):
    """'☉︎ 28º ♈︎': ordinal degree, as on every date line."""
    s = int(lon // 30) % 12
    return f"☉{FE} {int(lon % 30) + 1}º {SIGNS[s]}{FE}"


def X(lon): return 50 + lon / 360 * 660
def Y(lon): return 210 - 120 * math.sin(math.radians(lon))


def svg(d, am):
    out = [f'<svg class="wave" viewBox="0 0 760 490" role="img" aria-label="The Sun\'s year {am}, from Aries in March 2026 to Aries in March 2027, drawn as a wave: the Sun travels north to Cancer, crosses the equator southbound at Libra, and reaches its furthest south at Capricorn. Twelve New Moons are marked along it, each with the Sun\'s place, and the Circles of the year are pinned where the Sun stands on their day: The Pulse of Life as the Sun enters Capricorn, and the nine Circles of From Plant to Body from Capricorn into Pisces.">']
    for i in range(12):
        a, b = i * 30, i * 30 + 30
        pts = [(X(l), Y(l)) for l in [a + k * 2 for k in range(16)]]
        el = ELEMENTS[i % 4]
        poly = f"{X(a):.1f},210 " + " ".join(f"{x:.1f},{y:.1f}" for x, y in pts) + f" {X(b):.1f},210"
        out.append(f'<polygon class="s-{el}" points="{poly}"/>')
    for i in range(12):
        a = i * 30
        pts = [(X(l), Y(l)) for l in [a + k * 2 for k in range(16)]]
        out.append(f'<polyline class="w-edge e-{ELEMENTS[i % 4]}" points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}"/>')
    for i in range(12):
        mx = X(i * 30 + 15)
        gy = 203 if i < 6 else 231
        out.append(f'<text class="w-glyph e-{ELEMENTS[i % 4]}" x="{mx:.1f}" y="{gy}" text-anchor="middle"><title>{NAMES[i]}</title>{SIGNS[i]}{FE}</text>')
        if i and i % 3:
            out.append(f'<line class="w-div" x1="{X(i*30):.1f}" y1="210" x2="{X(i*30):.1f}" y2="{Y(i*30):.1f}"/>')
    out.append('<line class="v-axis" x1="50" y1="210" x2="710" y2="210"/>')
    for g in [0, 90, 180, 270, 360]:
        x, y = X(g), Y(g)
        y0, y1 = (min(y, 210) - 16 if g in (0, 180, 360) else min(y, 210) - 12), (max(y, 210) + 16 if g in (0, 180, 360) else max(y, 210) + 12)
        out.append(f'<line class="w-gate" x1="{x:.1f}" y1="{y0:.1f}" x2="{x:.1f}" y2="{y1:.1f}"/>')
    # New Moons, each with its date and the Sun's place
    for n in d["news"]:
        lon = n["sun"]
        x, y = X(lon), Y(lon)
        t = utc(n["t"])
        tip = f'<title>New Moon {t.day} {t.strftime("%B")} · {place(lon)}{" · " + n["ecl"] + " eclipse" if n["ecl"] else ""}</title>'
        if n["ecl"]:
            out.append(f'<circle class="v-ecl" cx="{x:.1f}" cy="{y:.1f}" r="9"/>')
        out.append(f'<circle class="v-moon" cx="{x:.1f}" cy="{y:.1f}" r="5.5">{tip}</circle>')
        north = 0 < lon < 180
        rising = lon < 90 or lon > 270
        anchor = "end" if (rising and north) or (not rising and not north) else "start"
        dx = -10 if anchor == "end" else 10
        ly = y - 17 if north else y + 19
        if lon > 270:
            anchor, dx = "start", 9
        ecl = ""
        out.append(f'<text class="w-date" x="{x + dx:.1f}" y="{ly:.1f}" text-anchor="{anchor}">{t.day} {t.strftime("%b")}</text>'
                   f'<text class="w-sp" x="{x + dx:.1f}" y="{ly + 14:.1f}" text-anchor="{anchor}">{place(lon)}{ecl}</text>')
    # the quarters
    g = {x["deg"]: utc(x["t"]) for x in d["gates"]}
    t0, t1 = utc(d["t0"]), utc(d["t1"])
    def gate(x, y, anchor, when, sign, words):
        a = f' text-anchor="{anchor}"' if anchor != "start" else ""
        i = NAMES.index(sign)
        out.append(f'<text class="w-gd" x="{x:.1f}" y="{y}"{a}>{when}</text>'
                   f'<text class="w-gp" x="{x:.1f}" y="{y + 17}"{a}>☉{FE} 1º {SIGNS[i]}{FE} · the Sun enters {sign}</text>'
                   f'<text class="w-gt" x="{x:.1f}" y="{y + 33}"{a}>{words}</text>')
    gate(50, 248, "start", f"{t0.day} {t0.strftime('%b %Y')}", "Aries", "northbound")
    gate(X(90), 10, "middle", f"{g[90].day} {g[90].strftime('%b')}", "Cancer", "furthest north")
    gate(X(180) + 50, 116, "start", f"{g[180].day} {g[180].strftime('%b')}", "Libra", "southbound")
    gate(X(270) - 8, 398, "end", f"{g[270].day} {g[270].strftime('%b')}", "Capricorn", "furthest south")
    gate(710, 70, "end", f"{t1.day} {t1.strftime('%b %Y')}", "Aries", "the year begins again")
    # the Circles, pinned where the Sun stands: ring for a Learning Circle,
    # diamond for a Sharing Circle, the dot in the element of the Sun's sign
    for (when, title, kind, href), lon in zip(CIRCLES, d["circles"]):
        x, y = X(lon), Y(lon)
        el = ELEMENTS[int(lon // 30) % 4]
        ring = (f'<circle class="ring k-{kind}" cx="{x:.1f}" cy="{y:.1f}" r="7.5"/>' if kind == "learn" else
                f'<rect class="ring k-{kind}" x="{x - 6:.1f}" y="{y - 6:.1f}" width="12" height="12" transform="rotate(45 {x:.1f} {y:.1f})"/>')
        out.append(f'<a href="{href}"><title>{title}, {datetime.fromisoformat(when.replace("Z", "+00:00")).strftime("%-d %B")} · {place(lon)}</title>{ring}<circle class="pin e-{el}" cx="{x:.1f}" cy="{y:.1f}" r="3.4"/></a>')
    # the Pulse of Life, and the series, named below
    px = X(d["circles"][0])
    out.append(f'<a href="{CIRCLES[0][3]}"><text class="w-circ" x="{px - 8:.1f}" y="462" text-anchor="end"><tspan class="k-learn">◯</tspan> The Pulse of Life</text></a>')
    s0, s1 = X(d["circles"][1]), X(d["circles"][-1])
    out.append(f'<path class="w-bracket" d="M{s0:.1f},440 v6 H{s1:.1f} v-6"/>')
    out.append(f'<a href="{SERIES[1]}"><text class="w-circ" x="{s0:.1f}" y="462" text-anchor="start">{SERIES[0]} →</text></a>')
    out.append(f'<text class="w-gt" x="{s0:.1f}" y="478" text-anchor="start">nine Circles</text>')
    out.append("</svg>")
    return "\n".join(out)


def table(d):
    g = {x["deg"]: x["t"] for x in d["gates"]}
    names = {0: "Aries", 90: "Cancer", 180: "Libra", 270: "Capricorn"}
    ends = [g[0], g[90], g[180], g[270], d["t1"]]
    rows = []
    for i, deg in enumerate([0, 90, 180, 270]):
        t = utc(ends[i])
        news = [n for n in d["news"] if ends[i] <= n["t"] < ends[i + 1]]
        cells = "<br>".join(
            f'{utc(n["t"]).day} {utc(n["t"]).strftime("%B")}{" " + str(utc(n["t"]).year) if utc(n["t"]).year != t.year else ""}, '
            f'{utc(n["t"]).strftime("%H:%M")} · {place(n["sun"])}{" · " + n["ecl"] + " eclipse" if n["ecl"] else ""}'
            f'<span class="sky-nm" data-sky-at="{utc(n["t"]).strftime("%Y-%m-%dT%H:%M:%SZ")}" data-sky-form="new" hidden></span>'
            for n in news)
        rows.append(f'<tr><th scope="row">From {names[deg]}</th><td>{t.day} {t.strftime("%B %Y")}, {t.strftime("%H:%M")}'
                    f'<small>Sun enters {names[deg]}</small><span class="sky-line sky-at" data-sky-at="{t.strftime("%Y-%m-%dT%H:%M:%SZ")}" hidden></span></td><td>{cells}</td></tr>')
    t1 = utc(d["t1"])
    return ('<details class="sources-fold">\n<summary>The quarters and New Moons, in Universal Time</summary>\n<div class="sources-fold__body">\n'
            '<div class="year-table-box"><table class="year-table">\n<thead><tr><th scope="col">Quarter</th><th scope="col">Opens</th><th scope="col">New Moons</th></tr></thead>\n<tbody>\n'
            + "\n".join(rows) + "\n</tbody></table></div>\n"
            f'<p class="wave-caption">The Sun returns to Aries on {t1.day} {t1.strftime("%B %Y")}, at {t1.strftime("%H:%M")}. Dates and times are in Universal Time. Ana travels, and the Circles come from wherever the year finds her, so no single place sets the clock. Each Circle is listed in Universal Time and in the reader’s own time.</p>\n'
            "</div>\n</details>")


if __name__ == "__main__":
    am = int(sys.argv[1]) if len(sys.argv) > 1 else 5920
    d = ephem(am)
    print('<div class="wavebox">' + svg(d, am) + "</div>")
    print('<p class="wave-key"><span><span class="km km-moon">●</span> New Moon, with its date and the Sun’s place</span>'
          '<span><span class="km km-ecl">◌</span> An eclipse at the New Moon</span>'
          '<span class="k-learn"><span class="km">◯</span> Interactive Learning Circle</span>'
          '<span class="k-share"><span class="km">◇</span> Sharing Circle</span>'
          '<span class="wave-key-el">A Circle’s dot wears the element of the Sun’s sign.</span></p>')
    print(table(d))
