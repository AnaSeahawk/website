"""Draw "One clock, two hands": the zodiac as a clock dial, the Sun the short
hand and the Moon the long one, set as the Sun enters Capricorn (21 December 2026).

    python3 tools/soli-lunar-guide/draw_clock.py

Writes The-Living-Year/guide/parts/one-clock-two-hands.html. The dial follows
the guide's other wheels: 1º Aries at the left, the signs counted on
anticlockwise, so 1º Capricorn, where the Sun enters Capricorn, stands at the top.
"""
from math import cos, sin, radians
from pathlib import Path

OUT = Path(__file__).resolve().parents[2] / "The-Living-Year/guide/parts/one-clock-two-hands.html"
C = 160
SUN, MOON = 270.0, 59.0003  # 0°00′00″ ♑︎ and 29°00′01″ ♉︎
GLYPHS = "♈♉♊♋♌♍♎♏♐♑♒♓"
ELEMENT = ["fi", "ea", "ai", "wa"]  # fire, earth, air, water, from Aries


def pt(lon, r):
    a = radians(lon)
    return C - r * cos(a), C + r * sin(a)


def f(v):
    return f"{v:.1f}"


def band(l0, l1, r0, r1, cls):
    pts = [pt(l0 + (l1 - l0) * i / 16, r1) for i in range(17)]
    pts += [pt(l1 - (l1 - l0) * i / 16, r0) for i in range(17)]
    d = "M" + "L".join(f"{f(x)} {f(y)}" for x, y in pts) + "Z"
    return f'<path class="{cls}" d="{d}"></path>'


def arc(l0, l1, r, cls):
    n = max(2, int(abs(l1 - l0) / 2))
    pts = [pt(l0 + (l1 - l0) * i / n, r) for i in range(n + 1)]
    return f'<path class="{cls}" d="M' + "L".join(f"{f(x)} {f(y)}" for x, y in pts) + '"></path>'


s = []
# the ring of signs, each in its element
for i in range(12):
    s.append(band(i * 30, i * 30 + 30, 124, 150, f"tint e-{ELEMENT[i % 4]}"))
s.append(f'<circle class="ln" cx="{C}" cy="{C}" r="150"></circle>')
s.append(f'<circle class="ln" cx="{C}" cy="{C}" r="124"></circle>')
for i in range(12):
    x0, y0 = pt(i * 30, 124)
    x1, y1 = pt(i * 30, 150)
    s.append(f'<line class="ln" x1="{f(x0)}" y1="{f(y0)}" x2="{f(x1)}" y2="{f(y1)}"></line>')
    gx, gy = pt(i * 30 + 15, 137)
    s.append(f'<text class="gl" x="{f(gx)}" y="{f(gy + 5)}" font-size="15" text-anchor="middle">{GLYPHS[i]}︎</text>')
# the face: a tick for every degree, longer every five and every ten
for d in range(360):
    if d % 30 == 0:
        continue
    r0 = 116 if d % 10 == 0 else 119 if d % 5 == 0 else 121
    x0, y0 = pt(d, r0)
    x1, y1 = pt(d, 124)
    s.append(f'<line class="{"ln" if d % 5 == 0 else "soft"}" x1="{f(x0)}" y1="{f(y0)}" x2="{f(x1)}" y2="{f(y1)}"></line>')
# the lunation: from the Sun on to the Moon
s.append(arc(SUN, MOON + 360, 96, "gold"))
lx, ly = pt((SUN + MOON + 360) / 2, 58)
s.append(f'<text class="lab" x="{f(lx)}" y="{f(ly - 4)}" font-size="9" text-anchor="middle">LUNATION</text>')
s.append(f'<text x="{f(lx)}" y="{f(ly + 11)}" font-size="15" text-anchor="middle" font-weight="500">150º</text>')
# the hands
sx, sy = pt(SUN, 62)
mx, my = pt(MOON, 108)
s.append(f'<line class="hand sun" x1="{C}" y1="{C}" x2="{f(sx)}" y2="{f(sy)}"></line>')
s.append(f'<line class="hand moon" x1="{C}" y1="{C}" x2="{f(mx)}" y2="{f(my)}"></line>')
s.append(f'<circle class="dot" cx="{C}" cy="{C}" r="4"></circle>')
tx, ty = pt(SUN, 76)
s.append(f'<text class="gl" x="{f(tx)}" y="{f(ty + 6)}" font-size="17" text-anchor="middle">☉︎</text>')
ux, uy = pt(MOON + 8, 100)
s.append(f'<text class="gl" x="{f(ux)}" y="{f(uy + 6)}" font-size="17" text-anchor="middle">☽︎</text>')

label = ("A clock face whose dial is the zodiac, its twelve signs coloured by element, Aries at the left "
         "and Capricorn at the top. Two hands: the short hand, the Sun, points straight up at the first "
         "degree of Capricorn; the long hand, the Moon, points to the last degree of Taurus. "
         "A gold arc runs from the Sun on to the Moon: 150 degrees, the lunation.")
svg = f'<svg viewBox="0 0 320 320" role="img" aria-label="{label}">' + "".join(s) + "</svg>"
cap = ('The clock as the Sun enters Capricorn, 21 December 2026. The short hand, the Sun, stands at 1º <span class="g">♑︎</span>, '
       'the top of the year; it moves one degree a day. The long hand, the Moon, stands at 30º <span class="g">♉︎</span>; '
       'it moves about thirteen. The gold arc from the Sun on to the Moon is the lunation: <b>150º, gibbous</b>. '
       'The hands turn counter-clockwise, the way the signs run on every chart.')
OUT.write_text(f'<figure class="fig">\n        {svg}\n        <figcaption>{cap}</figcaption>\n      </figure>\n', encoding="utf-8")
print(OUT)
