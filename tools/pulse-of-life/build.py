#!/usr/bin/env python3
"""Render the programme of The Pulse of Life Circle from its Markdown.

The words live in The-Living-Year/pulse-of-life/programme.md; the drawings and
tables live beside it in parts/, placed as [[part: name]], and [[contents]]
places the list of sections. The page wears the site's own style: the guide's
guide-v1.css draws the figures, programme-v1.css the rest.

    python3 tools/pulse-of-life/build.py
"""
import html
import re
import subprocess
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent.parent
GUIDE = SITE / "The-Living-Year" / "pulse-of-life"
PARTS = GUIDE / "parts"

text = (GUIDE / "programme.md").read_text(encoding="utf-8")
meta = {}
m = re.match(r"---\n(.*?)\n---\n", text, re.S)
if m:
    for line in m.group(1).splitlines():
        k, _, v = line.partition(":")
        meta[k.strip()] = v.strip().strip('"')

body = subprocess.run(
    ["pandoc", "-f", "markdown", "-t", "html5", "--wrap=none"],
    input=text, capture_output=True, text=True, check=True,
).stdout

toc = "".join(
    f'<li><a href="#{i}">{t}</a></li>'
    for i, t in re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', body)
)
body = body.replace(
    "<p>[[contents]]</p>",
    f'<nav class="guide-contents-nav" aria-label="The programme"><ol class="guide-contents">{toc}</ol></nav>',
)


def part(mo):
    return '<div class="guide-part">' + (PARTS / f"{mo.group(1)}.html").read_text(encoding="utf-8").strip() + "</div>"


def phase(mo):
    return '<span class="phase" aria-hidden="true">' + (PARTS / f"phase-{mo.group(1)}.svg").read_text(encoding="utf-8").strip() + "</span>"


body = re.sub(r"<p>\[\[part: ([\w-]+)\]\]</p>", part, body)
body = re.sub(r"\[\[phase (\d)\]\]\s*", phase, body)
left = re.findall(r"\[\[[^\]]*\]\]", body)
assert not left, f"unplaced: {left}"

title = meta.get("title", "The Pulse of Life")
deck = meta.get("deck", "")
words = title.rsplit(" ", 1)

page = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="{html.escape(meta.get('description', ''))}">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#eee9dd">
  <title>{html.escape(title)} · A Circle of The Living Year · Ana Seahawk</title>
  <link rel="icon" href="/assets/ana-seahawk-emblem.jpg">
  <script src="/theme-init-v1.js"></script>
  <link rel="stylesheet" href="/theme-system-v1.css">
  <link rel="stylesheet" href="/sovereign-biophysics-distillation/chapter-v1.css">
  <link rel="stylesheet" href="/sovereign-biophysics-distillation/editorial-copy-v1.css">
  <link rel="stylesheet" href="/site-menu-v1.css">
  <link rel="stylesheet" href="/navigation-v2.css">
  <link rel="stylesheet" href="/shape-v1.css?v=20261210a">
  <link rel="stylesheet" href="/The-Living-Year/circle-hero-v1.css">
  <link rel="stylesheet" href="/motion-v1.css?v=3">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500&display=swap">
  <link rel="stylesheet" href="/The-Living-Year/guide/guide-v1.css?v=20261210c">
  <link rel="stylesheet" href="/sources-v1.css">
  <link rel="stylesheet" href="/The-Living-Year/pulse-of-life/programme-v1.css?v=20261213a">
</head>
<body>
  <a class="skip-link" href="#main">Skip to the programme</a>

  <header class="book-masthead">
    <nav class="shell site-nav" aria-label="Primary navigation">
      <div class="site-brand"><a class="wordmark" href="/">Ana Seahawk</a></div>
      <div class="nav-context site-menu" id="primary-menu"><a href="/The-Living-Year/" aria-current="page">The Living Year</a><a href="/Writing/">Writing</a><a href="/conversations/">Conversations &amp; Circles</a><a href="/The-Sanctuary/">The Sanctuary</a><a href="/About/">About</a></div>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-menu">Menu <span aria-hidden="true">☰</span></button><button class="theme-toggle" type="button" aria-label="Switch to dark theme" aria-pressed="false">
          <span class="theme-toggle__track" aria-hidden="true">
            <span class="theme-toggle__sun">✦</span>
            <span class="theme-toggle__moon">☾</span>
            <span class="theme-toggle__knob"></span>
          </span>
          <span class="visually-hidden theme-toggle__label">Switch to dark theme</span>
        </button></nav>
  </header>

  <main id="main">
    <header class="chapter-hero page-hero">
      <div class="shell circle-hero">
        <div class="hero-copy">
          <p class="sky-line page-sky" data-sky hidden><b>Today</b> <span data-sky-text></span></p>
          <p class="eyebrow"><a href="/The-Living-Year/">The Living Year</a> · {html.escape(meta.get("eyebrow", ""))}</p>
          <h1><span class="editorial-line">{html.escape(title)}</span></h1>
          <p class="hero-deck"><span class="editorial-line">{html.escape(deck)}</span></p>
        </div>
        <figure class="work-photo">
          <img class="programme-cover" src="/assets/pulse-of-life/cover.webp" alt="Watercolour: a nearly full Moon above the low Sun rising over violet hills, snowy pine branches in front, framed by a ring of crescents and gold stars.">
        </figure>
      </div>
    </header>

    <section class="chapter-section">
      <div class="reading-shell guide-text programme-text">
{body}
      </div>
    </section>

    <section class="chapter-section programme-after">
      <div class="reading-shell">
        <nav class="threshold" aria-label="Where next">
          <a class="t-gather" href="/The-Living-Year/guide/"><span>Read</span><b>The Soli Lunar Guide →</b></a>
          <a class="t-gather" href="/The-Living-Year/"><span>The year</span><b>The Living Year →</b></a>
        </nav>
      </div>
    </section>
  </main>

  <footer class="shell site-footer">
    <div class="footer-heart"><span class="emblem-live footer-emblem" aria-hidden="true"><img src="/assets/home/emblem-480.webp" width="480" height="480" alt=""><span class="emblem-live__heart"></span><span class="emblem-live__rise"></span><span class="emblem-live__star"></span></span><div>
      <p class="closing">What matters most is the path of Heart.</p>
      <p>© Ana Seahawk</p>
    </div></div>
    <nav aria-label="Footer"><a href="/">Home</a><a href="/The-Living-Year/">The Living Year</a><a href="/Writing/">Writing</a><a href="/conversations/">Conversations &amp; Circles</a><a href="/The-Sanctuary/">The Sanctuary</a><a href="/About/">About</a></nav>
  </footer>
  <script src="/theme-v1.js" defer></script>
  <script src="/navigation-v2.js" defer></script>
  <script src="/sky-v1.js?v=20261201a" defer></script>
  <script src="/circle-turn-v1.js" defer></script>
</body>
</html>
"""

(GUIDE / "index.html").write_text(page, encoding="utf-8")
print(f"The-Living-Year/pulse-of-life/index.html: {len(page):,} bytes, {toc.count('<li>')} sections")
