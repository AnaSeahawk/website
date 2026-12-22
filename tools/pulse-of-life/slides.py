#!/usr/bin/env python3
"""The slides of The Pulse of Life Circle, one 16:9 page each.

The drawings are the programme's and the guide's own parts, so the slides and
the pages never drift apart. The order follows the running order.

    python3 tools/pulse-of-life/slides.py      # writes The-Living-Year/pulse-of-life/slides/index.html
    node tools/pulse-of-life/slides-png.cjs    # one PNG per slide, numbered
"""
import html
import re
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent.parent
PULSE = SITE / "The-Living-Year" / "pulse-of-life" / "parts"
GUIDE = SITE / "The-Living-Year" / "guide" / "parts"
OUT = SITE / "The-Living-Year" / "pulse-of-life" / "slides" / "index.html"


def part(name, where=PULSE, cls=""):
    body = (where / f"{name}.html").read_text(encoding="utf-8").strip()
    return f'<div class="guide-part {cls}">{body}</div>'


def g(name, cls=""):
    return part(name, GUIDE, cls)


DL_DAY = '5920 · ☉︎ 1º ♑︎ – ☽︎ 30º ♉︎ · <svg class="sky-moon" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="currentColor" opacity="0.28"/><path d="M7 1 A6 6 0 0 1 7 13 A5.16 6 0 0 1 7 1 Z" fill="currentColor"/><circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" stroke-width="0.8"/></svg> 150º gibbous'
DL_BIRTH = '5868 · ☉︎ 10º ♏︎ – ☽︎ 13º ♊︎ · <svg class="sky-moon" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="currentColor" opacity="0.28"/><path d="M7 1 A6 6 0 0 0 7 13 A5.05 6 0 0 0 7 1 Z" fill="currentColor"/><circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" stroke-width="0.8"/></svg> 213º full'

# (time · act, title, subtitle, layout, body)
S = []


def slide(when, title="", sub="", layout="figure", body=""):
    S.append((when, title, sub, layout, body))


# Overture
slide("14:30 · Overture", "The Pulse of Life", "A Circle of The Living Year", "cover",
      f'<img src="/assets/pulse-of-life/cover.webp" alt="">'
      f'<p class="dl">{DL_DAY}</p><p class="cal">Monday 21 December 2026</p>')
slide("14:30 · Overture", "The Circle", "The hosts, and the open seat beside them; all around, the circle, listening.", "figure",
      part("the-two-rings"))
slide("14:30 · Overture", "The evening", "A little presenting, then the floor opens, then back to the slides.", "table",
      part("table-order"))
slide("14:30 · Overture", "", "", "words",
      '<p class="big">Time, a living rhythm<br>we take part in.</p><p class="small">The sky is our timekeeper.</p>')

# Act I
slide("14:40 · Act I", "The Sun enters Capricorn", "The lowest point of its yearly wave", "figure",
      re.sub(r'<text x="400" y="330".*?</text>', "", part("year-as-a-wave"), flags=re.S))
slide("14:40 · Act I", "The analemma", "One clock hour, through a whole year", "pair",
      part("the-analemma") + '<p class="side">1º ♑︎ is its southern tip, the bottom of the loop, where the Sun turns back north.</p>')
slide("14:40 · Act I", "", "", "moment",
      f'<p class="cal">14:50 CST · 20:50 UT</p><p class="big">The Sun enters Capricorn</p><p class="dl">{DL_DAY}</p>')
slide("14:52 · Interval I", "", "", "ask",
      '<p class="big">What has been taking form,<br>out of sight?</p><p class="small">The open seat</p>')

# Act II
slide("15:06 · Act II", "The Moon nearly full", "Two zodiacs: one of position, one of relationship", "figure",
      part("two-zodiacs-at-capricorn"))
PHASES = [("New", "1º–45º", "the seed"), ("Crescent", "46º–90º", "emergence"),
          ("First quarter", "91º–135º", "action"), ("Gibbous", "136º–180º", "ripening"),
          ("Full", "181º–225º", "illumination"), ("Disseminating", "226º–270º", "sharing"),
          ("Last quarter", "271º–315º", "reorientation"), ("Balsamic", "316º–360º", "distillation")]


def phase_list():
    rows = []
    for k, (name, span, word) in enumerate(PHASES, 1):
        icon = (GUIDE / f"phase-{k}.svg").read_text(encoding="utf-8").strip()
        now = ' class="now"' if name == "Gibbous" else ""
        rows.append(f'<li{now}><span class="ic">{icon}</span><b>{name}</b><span class="sp">{span}</span><i>{word}</i></li>')
    return '<ol class="phases">' + "".join(rows) + "</ol>"


slide("15:06 · Act II", "The eight phases", "The gibbous phase: ripening before fullness", "pair",
      part("the-eight-phases") + phase_list())
slide("15:06 · Act II", "Today's sky, worked", "From the chart's numbers to the date line", "work",
      f"""<table class="calc">
<tr><th>☉︎ The Sun</th><td>0°00′ ♑︎</td><td>→</td><td><b>1º ♑︎</b></td></tr>
<tr><th>☽︎ The Moon</th><td>29°00′ ♉︎</td><td>→</td><td><b>30º ♉︎</b></td></tr>
<tr><th>The year</th><td>2026 + 3894</td><td>→</td><td><b>5920</b></td></tr>
<tr><th>Sun to Moon</th><td>59°00′ − 270°00′ + 360°</td><td>→</td><td><b>149°00′ · 150º</b> gibbous</td></tr>
</table><p class="dl">{DL_DAY}</p>""")

# Act II · the teaching series: a birthday in the sky
slide("15:06 · Act II", "A birthday in the sky", "Ana’s: 2 November 1974, 10:34 am, written by the Sun and the Moon", "words",
      f"""<ol class="four">
<li><b>The year</b><span>of the world</span><p class="v">1974 + 3894<br><b>5868</b></p></li>
<li><b>☉︎ The Sun</b><span>the day</span><p class="v">9°52′ ♏︎<br><b>10º ♏︎</b></p></li>
<li><b>☽︎ The Moon</b><span>the hour</span><p class="v">12°32′ ♊︎<br><b>13º ♊︎</b></p></li>
<li><b>The place</b><span>where it happened</span><p class="v">52°27′ N<br>109°10′ W</p></li></ol>
<p class="dl">{DL_BIRTH}</p>""")
slide("15:06 · Act II", "Where the numbers come from", "astro-charts.com/chart-of-moment", "work",
      """<ol class="steps">
<li>Under <b>When · Where</b>, set the birth date, time and place.</li>
<li>Under <b>Now in the sky</b>, read the Sun and the Moon, in degrees and minutes.</li></ol>
<table class="calc ex">
<tr><th>Ana, born</th><td colspan="3">2 November 1974 · 10:34 am · 52°27′ N · 109°10′ W</td></tr>
<tr><th>☉︎ The Sun</th><td colspan="3">9°52′ ♏︎</td></tr>
<tr><th>☽︎ The Moon</th><td colspan="3">12°32′ ♊︎</td></tr></table>""")
slide("15:06 · Act II", "From the chart to the journal", "The chart measures the lines; the journal counts the spaces", "figure",
      g("the-degree-and-the-place-in-the-year", "wide") +
      '<p class="under">Leave the minutes and add one: 9°52′ ♏︎ is in the 10th degree, <b>10º ♏︎</b>. The Moon, 12°32′ ♊︎, is <b>13º ♊︎</b>.</p>')
slide("15:06 · Act II", "The year of the world", "It begins when the Sun enters Aries", "work",
      """<table class="calc">
<tr><th>Sun entered Aries to 31 December</th><td>common year + 3894</td></tr>
<tr><th>1 January until the Sun enters Aries</th><td>common year + 3893</td></tr></table>
<p class="under">2 November 1974 falls after Aries: 1974 + 3894 = <b>5868</b></p>""")
slide("15:06 · Act II", "The place in the year", "Counted from 1º ♈︎", "figure",
      g("the-degree-and-the-place-in-the-year-2", "wide") +
      '<p class="under">☉︎ Seven signs before ♏︎, then 10 more: <b>220º</b>. ☽︎ Two signs before ♊︎, then 13 more: <b>73º</b>.</p>')
slide("15:06 · Act II", "The phase of the Moon", "From the Sun on to the Moon", "pair",
      g("the-phase-of-the-moon") +
      '<p class="side">73 − 220 = −147<br>−147 + 360 = <b>213º</b><br><br>A full Moon.</p>')
slide("15:06 · Act II", "The working", "Ana’s birthday, every step; the same steps for any birthday", "table",
      g("an-example-entry-2"))
slide("15:06 · Act II", "The date line", "Ana’s birthday: the year, the Sun, the Moon, and the phase", "moment",
      f'<p class="dl huge">{DL_BIRTH}</p><p class="small">The year of the world 5868; the Sun in the 10th degree of Scorpio; the Moon in the 13th degree of Gemini; the Moon 213º from the Sun, full.</p>')
slide("15:06 · Act II", "The Timepiece", "Read the line backwards: one moment answers", "work",
      """<div class="twin">
<div><p class="cap">The hands</p><table class="calc">
<tr><th>☉︎ 1º</th><td>a day</td></tr>
<tr><th>☉︎ 1′</th><td>24 minutes</td></tr>
<tr><th>☽︎ 1º</th><td>2 hours</td></tr>
<tr><th>☽︎ 1′</th><td>2 minutes</td></tr>
<tr><th>☽︎ 1″</th><td>2 seconds</td></tr></table></div>
<div><p class="cap">Ana’s line, read back</p><table class="calc">
<tr><th>5868</th><td>1974</td></tr>
<tr><th>☉︎ 10º ♏︎</th><td>2 November</td></tr>
<tr><th>☽︎ 13º ♊︎</th><td>9:36 to 11:21 am</td></tr>
<tr><th>☉︎ 9°52′ ♏︎</th><td>10:23 to 10:47 am</td></tr>
<tr><th>☽︎ 12°32′ ♊︎</th><td><b>10:32 to 10:34 am</b></td></tr></table></div></div>
<p class="under">The same sky for the whole Earth. A date that keeps forever.</p>""")
slide("15:30 · Interval II", "", "", "ask",
      '<p class="big">What is coming into view in this cycle,<br>before it reaches its height?</p><p class="small">The open seat</p>')

# The sky during the Circle
slide("15:30 · Overhead", "The sky during the Circle", "Rising, at the highest, setting, at the lowest", "figure",
      part("the-four-directions") + f'<p class="dl dl-under">{DL_DAY}</p>')
slide("15:41 · Overhead", "The afternoon", "The Moon rises: both lights in the sky at once, on opposite sides", "figure",
      part("the-afternoon"))

# Act III
slide("15:48 · Act III", "Renewal and revelation", "The Day-force and the Night-force, after Dane Rudhyar", "figure",
      part("the-two-forces"))
slide("15:48 · Act III", "", "", "moment",
      '<p class="cal">16:27 CST</p><p class="big">♉︎ Taurus → ♊︎ Gemini</p>'
      '<p class="small">From what can be held and tasted, to what can be named and shared.</p>'
      '<p class="dl">5920 · ☉︎ 1º ♑︎ – ☽︎ 1º ♊︎ · <svg class="sky-moon" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="currentColor" opacity="0.28"/><path d="M7 1 A6 6 0 0 1 7 13 A5.16 6 0 0 1 7 1 Z" fill="currentColor"/><circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" stroke-width="0.8"/></svg> 150º gibbous</p>')
slide("16:00 · Interval III", "", "", "ask",
      '<p class="big">When did the Moon come into view<br>where you are?</p><p class="small">The open seat</p>')
slide("16:20 · Curtain", "", "", "words",
      '<p class="big verse">As the night comes, all that has shown itself<br>returns to the unseen.<br>As the day comes, it rises again.</p>'
      '<p class="iast">avyaktād vyaktayaḥ sarvāḥ prabhavanty ahar-āgame<br>rātry-āgame pralīyante tatraivāvyakta-saṃjñake</p>'
      '<p class="iast">bhūta-grāmaḥ sa evāyaṃ bhūtvā bhūtvā pralīyate<br>rātry-āgame ’vaśaḥ pārtha prabhavaty ahar-āgame</p>'
      '<p class="cite">Bhagavad Gītā 8.18–19</p>')
slide("16:20 · Curtain", "", "", "series",
      '<div class="fp-mark"><img src="/assets/from-plant-to-body/emblem.webp" alt=""></div>'
      '<div class="fp-text">'
      '<p class="cal">The next Circles · a series</p>'
      '<p class="big">From Plant to Body</p>'
      '<p class="small">Five Alchemical Movements, held in nine Circles</p>'
      '<ol class="fp-moves"><li><b>I</b><span class="t">The Sky as Conductor</span><span class="ks"><span class="k k-learn">◯ Interactive Learning</span><span class="k k-share">◇ Sharing</span></span></li>'
      '<li><b>II</b><span class="t">The Women Before Us</span><span class="ks"><span class="k k-learn">◯ Interactive Learning</span><span class="k k-share">◇ Sharing</span></span></li>'
      '<li><b>III</b><span class="t">Plant Waters</span><span class="ks"><span class="k k-learn">◯ Interactive Learning</span><span class="k k-share">◇ Sharing</span></span></li>'
      '<li><b>IV</b><span class="t">The Living Waters</span><span class="ks"><span class="k k-learn">◯ Interactive Learning</span><span class="k k-share">◇ Sharing</span></span></li>'
      '<li><b>V</b><span class="t">What Returns</span><span class="ks"><span class="k k-share">◇ Sharing</span></span></li></ol>'
      '<p class="cal fp-dates">30 December – 4 March · Free to Book</p>'
      '<p class="fp-first">First: <b>A Page at the Turn</b> · 30 December · 18:00 UT · 12:00 CST</p>'
      '<p class="dl">5920 · ☉︎ 10º ♑︎ – ☽︎ 9º ♎︎ · <svg class="sky-moon" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="currentColor" opacity="0.28"/><path d="M7 1 A6 6 0 0 0 7 13 A0.05 6 0 0 0 7 1 Z" fill="currentColor"/><circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" stroke-width="0.8"/></svg> 270º disseminating</p>'
      '<p class="fp-url">anaseahawk.com/The-Living-Year/from-plant-to-body</p>'
      '<p class="gift">Gifts welcome · paypal.me/vivarium · wise.com/pay/me/joannel78</p>'
      '</div>')


def render(i, s):
    when, title, sub, layout, body = s
    head = ""
    if title:
        head = f'<h1>{html.escape(title)}</h1>'
        if sub:
            head += f'<p class="sub">{html.escape(sub)}</p>'
    return f"""<section class="slide l-{layout}{' s-wide' if title == 'The evening' else ''}{' s-working' if title == 'The working' else ''}" id="s{i}">
  <header class="bar"><span>The Living Year · The Pulse of Life</span><span>{html.escape(when)}</span></header>
  {head}
  <div class="stage">{body}</div>
  <footer class="bar"><span></span><span>{i}</span></footer>
</section>"""


page = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>The Pulse of Life · slides</title>
  <link rel="stylesheet" href="/theme-system-v1.css">
  <link rel="stylesheet" href="/sovereign-biophysics-distillation/chapter-v1.css">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500&display=swap">
  <link rel="stylesheet" href="/The-Living-Year/guide/guide-v1.css?v=20261210c">
  <link rel="stylesheet" href="/The-Living-Year/pulse-of-life/programme-v1.css?v=20261213a">
  <link rel="stylesheet" href="slides-v1.css?v=20261221h">
</head>
<body class="slides">
<div class="guide-text programme-text deck">
{chr(10).join(render(i + 1, s) for i, s in enumerate(S))}
</div>
<script>
// Scroll to read every slide; press P (or open ?present) to show one at a time.
// In present mode: → space PageDown next, ← PageUp back, Home first, F full screen, Esc out.
const deck = document.querySelector('.deck'), slides = [...document.querySelectorAll('.slide')];
let at = 0;
function fit() {{
  const p = document.body.classList.contains('present');
  deck.style.zoom = p ? 1 : Math.min((innerWidth - 32) / 1920, (innerHeight - 24) / 1080);
  document.body.style.setProperty('--k', Math.min(innerWidth / 1920, innerHeight / 1080));
}}
function show(i) {{
  at = Math.max(0, Math.min(slides.length - 1, i));
  slides.forEach((s, k) => s.classList.toggle('on', k === at));
  history.replaceState(null, '', '#s' + (at + 1));
}}
function present(on) {{
  document.body.classList.toggle('present', on);
  if (on) {{
    const h = location.hash.match(/^#s(\\d+)/);
    show(h ? +h[1] - 1 : slides.findIndex(s => s.getBoundingClientRect().bottom > 80));
  }}
  fit();
  if (!on) slides[at].scrollIntoView();
}}
if (location.search.includes('png')) document.body.classList.add('png');
else {{
  fit(); addEventListener('resize', fit);
  if (location.search.includes('present')) present(true);
  addEventListener('keydown', e => {{
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const p = document.body.classList.contains('present');
    if (e.key === 'p' || e.key === 'P') present(!p);
    else if (!p) return;
    else if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(e.key)) show(at + 1);
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) show(at - 1);
    else if (e.key === 'Home') show(0);
    else if (e.key === 'End') show(slides.length - 1);
    else if (e.key === 'f' || e.key === 'F') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    else if (e.key === 'Escape' && !document.fullscreenElement) present(false);
    else return;
    e.preventDefault();
  }});
  addEventListener('click', e => {{ if (document.body.classList.contains('present')) show(at + (e.clientX < innerWidth / 3 ? -1 : 1)); }});
}}
</script>
</body>
</html>
"""

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(page, encoding="utf-8")
print(OUT, len(S), "slides")
