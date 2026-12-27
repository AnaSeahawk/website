#!/usr/bin/env python3
"""Draw The Zodiac of the Lunation, the wheel in the guide's section on the
twelve signs of the lunation: the signs, a mark for every degree, and the
eight phases as a ring with their Moons. Writes the guide's part; then build.py.

    python3 tools/soli-lunar-guide/lunation_wheel.py
"""
import math
from pathlib import Path
G=Path(__file__).resolve().parent.parent.parent/"The-Living-Year/guide"
cx=cy=365; R0,R1,A0,A1=95,290,313,355
S=[("♈","Aries","fi"),("♉","Taurus","ea"),("♊","Gemini","ai"),("♋","Cancer","wa"),("♌","Leo","fi"),("♍","Virgo","ea"),("♎","Libra","ai"),("♏","Scorpio","wa"),("♐","Sagittarius","fi"),("♑","Capricorn","ea"),("♒","Aquarius","ai"),("♓","Pisces","wa")]
V=dict(fi="fire",ea="earth",ai="air",wa="water")
N=["New Moon","Crescent","First quarter","Gibbous","Full Moon","Disseminating","Last quarter","Balsamic"]
D="#3d3428"; SOFT='style="fill:var(--g-ink)"'
def P(d,r):
    a=math.radians(180+d); return f"{cx+r*math.cos(a):.1f} {cy-r*math.sin(a):.1f}"
def XY(d,r): return map(float,P(d,r).split())
def seg(a,b,r,q): return f"M{P(a,r)}L{P(a,q)}A{q} {q} 0 0 0 {P(b,q)}L{P(b,r)}A{r} {r} 0 0 1 {P(a,r)}Z"
o=[]
for i,(g,n,e) in enumerate(S):
    a,b=i*30,i*30+30
    o.append(f'<path class="tint e-{e}" d="{seg(a,b,R0,R1)}"/>')
    x,y=XY(a+15,208)
    o.append(f'<text class="gl" x="{x:.1f}" y="{y-14:.1f}" text-anchor="middle" font-size="34" style="fill:var(--g-{V[e]})">{g}\ufe0e</text><text x="{x:.1f}" y="{y+8:.1f}" text-anchor="middle" font-size="17" font-weight="600">{n}</text><text x="{x:.1f}" y="{y+29:.1f}" text-anchor="middle" font-size="16" {SOFT}>{a+1}º–{b}º</text>')
for i in range(12): o.append(f'<path d="M{P(i*30,R0)}L{P(i*30,R1)}" stroke="{D}" stroke-width="{1.8 if i%3==0 else .8}"/>')
for r in (R0,R1): o.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{D}" stroke-width=".8"/>')
for w,ds in ((1.3,[d for d in range(360) if d%10==0]),(.8,[d for d in range(360) if d%10])):
    L="".join(f"M{P(d,R1)}L{P(d,R1+(16 if d%30==0 else 13 if d%10==0 else 10 if d%5==0 else 7))}" for d in ds)
    o.append(f'<path d="{L}" stroke="{D}" stroke-width="{w}"/>')
mid=(A0+A1)/2
for i,n in enumerate(N):
    a,b=i*45,i*45+45; low=i<4; r=mid+(6 if low else -6); p,q=(a,b) if low else (b,a)
    o.append(f'<path d="{seg(a,b,A0,A1)}" fill="{"#f5e7c4" if low else "#e4d9e8"}" stroke="{D}" stroke-width=".8"/><path id="zl{i}" d="M{P(p,r)}A{r} {r} 0 0 {0 if low else 1} {P(q,r)}" fill="none"/><text font-size="16" text-anchor="middle"><textPath href="#zl{i}" startOffset="50%"><tspan font-weight="600">{n}</tspan><tspan dx="7" font-size="14" {SOFT}>{a+1}º–{b}º</tspan></textPath></text>')
for i in range(8):
    d=i*45; x,y=XY(d,mid); r=16
    o.append(f'<circle cx="{x}" cy="{y}" r="{r}" class="mn-d"/>')
    if d:
        rx=abs(math.cos(math.radians(d)))*r; wax=d<=180; big=90<d<270
        o.append(f'<path class="mn-l" d="M{x} {y-r:.1f}A{r} {r} 0 0 {int(wax)} {x} {y+r:.1f}A{rx:.2f} {r} 0 0 {int(big==wax)} {x} {y-r:.1f}Z"/>')
    o.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{D}" stroke-width="1"/>')
o.append(f'<text x="{cx}" y="{cy-6}" text-anchor="middle" font-size="15" {SOFT}>from the</text><text x="{cx}" y="{cy+14}" text-anchor="middle" font-size="15" {SOFT}>New Moon</text><path d="M{P(8,72)}A72 72 0 0 0 {P(82,72)}" fill="none" stroke="#7a6039" stroke-width="1.4" marker-end="url(#zl-ar)"/>')
label="The Zodiac of the Lunation, drawn as a circle that runs counter-clockwise from the New Moon at the left. Inside, the twelve signs of the lunation, 30 degrees each, with a mark for every degree: Aries opens at the New Moon on the left, Cancer at the first quarter at the bottom, Libra at the Full Moon on the right, Capricorn at the last quarter at the top. Around them, a ring of the eight phases, 45 degrees each, with a Moon where each phase begins."
fig=f'''<figure class="fig lunation-wheel">
        <svg viewBox="0 0 730 730" role="img" aria-label="{label}"><defs><marker id="zl-ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L8 5L1 9" fill="none" stroke="#7a6039" stroke-width="1.6"/></marker></defs>{"".join(o)}</svg>
        <figcaption><b>The Zodiac of the Lunation.</b> The lunation read through the signs: the same twelve, begun again at each New Moon, one sign for every 30º from the Sun on to the Moon. The quarters fall on the cardinal signs, as the Sun's four turns do in the year: the New Moon at 1º ♈︎, the first quarter at 1º ♋︎, the Full Moon at 1º ♎︎, the last quarter at 1º ♑︎. Each small mark is one degree. The outer ring is the eight phases, with a Moon where each one begins. The circle is laid out as a chart wheel: counter-clockwise from the left. <a href="#the-eight-phases">→ the eight phases</a></figcaption>
      </figure>
'''
(G/"parts/the-twelve-signs-of-the-lunation.html").write_text(fig)
