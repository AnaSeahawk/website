#!/usr/bin/env python3
"""Render The Living Year, A Soli Lunar Guide, from its Markdown.

The guide's words live in The-Living-Year/guide/guide.md. Its drawings, the
two forms and the season tables live beside it in parts/, named in the
Markdown as [[part: name]]; [[phase n]] places a small Moon, and [[contents]]
the list of pages. The page wears the site's own style; guide-v1.css only
draws the parts. Printing the page gives the A5 edition.

    python3 tools/soli-lunar-guide/build.py
"""
import html
import re
import subprocess
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent.parent
GUIDE = SITE / "The-Living-Year" / "guide"
PARTS = GUIDE / "parts"

text = (GUIDE / "guide.md").read_text(encoding="utf-8")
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
    f'<nav class="guide-contents-nav" aria-label="The pages of the guide"><ol class="guide-contents">{toc}</ol></nav>',
)


def part(mo):
    return '<div class="guide-part">' + (PARTS / f"{mo.group(1)}.html").read_text(encoding="utf-8").strip() + "</div>"


def phase(mo):
    return '<span class="phase" aria-hidden="true">' + (PARTS / f"phase-{mo.group(1)}.svg").read_text(encoding="utf-8").strip() + "</span>"


body = re.sub(r"<p>\[\[part: ([\w-]+)\]\]</p>", part, body)
body = re.sub(r"\[\[phase (\d)\]\]\s*", phase, body)
left = re.findall(r"\[\[[^\]]*\]\]", body)
assert not left, f"unplaced: {left}"

title = meta.get("title", "A Soli Lunar Guide")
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
  <title>{html.escape(title)} · The Living Year · Ana Seahawk</title>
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
  <link rel="stylesheet" href="/The-Living-Year/guide/guide-v1.css?v=20261226a">
  <style>
    .guide-mark {{ width: min(15rem, 60vw); height: auto; display: block; margin: 0 auto; }}
    .guide-after .formkit-form {{ width: 100% !important; max-width: none !important; margin: 1.1rem 0 0 !important; padding: 0 !important; background: transparent !important; border: 0 !important; }}
    .guide-after .formkit-fields {{ display: grid !important; grid-template-columns: 1fr 1fr auto !important; gap: .55rem !important; margin: 0 !important; }}
    .guide-after .formkit-field {{ margin: 0 !important; }}
    .guide-after .formkit-input {{ width: 100% !important; min-height: 48px !important; margin: 0 !important; padding: .7rem .9rem !important; color: var(--ink) !important; background: transparent !important; border: 1px solid var(--line) !important; border-radius: 0 !important; box-shadow: none !important; font: inherit !important; }}
    .guide-after .formkit-input:focus {{ outline: 2px solid var(--gold) !important; outline-offset: 2px !important; }}
    .guide-after .formkit-submit {{ min-height: 48px !important; margin: 0 !important; padding: .65rem 1.2rem !important; color: var(--on-gold) !important; background: var(--gold-bright) !important; border: 0 !important; border-radius: 0 !important; font-family: var(--display) !important; font-size: 1rem !important; font-weight: 600 !important; cursor: pointer !important; }}
    .guide-after .formkit-spinner, .guide-after .formkit-guarantee, .guide-after .formkit-powered-by-convertkit-container {{ display: none !important; }}
    .guide-after .formkit-alert {{ margin: 0 0 .75rem !important; padding: 0 !important; list-style: none !important; font-size: .85rem !important; }}
    @media (max-width: 40rem) {{ .guide-after .formkit-fields {{ grid-template-columns: 1fr !important; }} }}
  </style>
</head>
<body>
  <a class="skip-link" href="#main">Skip to the guide</a>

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
          <p class="eyebrow"><a href="/The-Living-Year/">The Living Year</a> · The guide</p>
          <h1><span class="editorial-line">{html.escape(words[0])}</span><span class="editorial-line">{html.escape(words[1])}</span></h1>
          <p class="hero-deck"><span class="editorial-line">{html.escape(deck)}</span></p>
          <p class="guide-version"><b>Version {html.escape(meta["version"])}</b> · {html.escape(meta["version-date"])}</p>
          <p class="sky-line sky-at" data-sky-at="{html.escape(meta["version-at"])}" hidden></p>
        </div>
        <figure class="work-photo">
          <img class="guide-mark" src="/assets/living-year-roundel-360.webp" srcset="/assets/living-year-roundel-360.webp 351w, /assets/living-year-roundel.webp 703w" sizes="15rem" width="351" height="360" alt="">
        </figure>
      </div>
    </header>

    <section class="chapter-section">
      <div class="reading-shell guide-text">
{body}
      </div>
    </section>

    <section class="chapter-section guide-after" id="receive">
      <div class="reading-shell">
        <h2>The guide to keep</h2>
        <p>Leave an email, and the guide arrives as a welcome: one click in the first email confirms the address and opens the A5 edition, a PDF to print and keep, with a link back to this page. A letter follows at each New Moon, with word of new Circles and writing, and between New Moons a short note whenever a Circle or call is set at short notice. Unsubscribe at any time.</p>
        <script src="https://f.convertkit.com/ckjs/ck.5.js"></script>
        <form action="https://app.kit.com/forms/10224590/subscriptions" class="seva-form formkit-form" method="post" data-sv-form="10224590" data-uid="78f97b8f73" data-format="inline" data-version="5" min-width="400 500 600 700 800">
          <div data-style="clean">
            <ul class="formkit-alert formkit-alert-error" data-element="errors" data-group="alert"></ul>
            <div data-element="fields" class="seva-fields formkit-fields">
              <div class="formkit-field">
                <label class="visually-hidden" for="field-email">Email address</label>
                <input id="field-email" class="formkit-input" name="email_address" placeholder="your email" type="email" required="">
              </div>
              <div class="formkit-field">
                <label class="visually-hidden" for="field-name">First name</label>
                <input id="field-name" class="formkit-input" name="fields[first_name]" placeholder="first name" type="text">
              </div>
              <button data-element="submit" class="formkit-submit" type="submit">
                <span class="formkit-spinner" aria-hidden="true"><span></span><span></span><span></span></span>
                <span>Receive the guide</span>
              </button>
            </div>
          </div>
        </form>
        <nav class="threshold" aria-label="Where next">
          <a class="t-gather" href="/The-Living-Year/keeping-the-year/"><span>Gather</span><b>True Time, the Circle →</b></a>
          <a class="t-gather" href="/The-Living-Year/"><span>The year</span><b>The Living Year →</b></a>
        </nav>
      </div>
    </section>
  </main>

  <footer class="shell site-footer">
    <div class="footer-heart"><span class="emblem-live footer-emblem" aria-hidden="true"><img src="/assets/home/emblem-480.webp" width="480" height="480" alt=""><span class="emblem-live__heart"></span><span class="emblem-live__rise"></span><span class="emblem-live__star"></span></span><div>
      <p class="closing">What matters most is the path of Heart.</p>
      <p>© Ana Seahawk · <a href="/privacy/">Privacy</a></p>
    </div></div>
    <nav aria-label="Footer"><a href="/">Home</a><a href="/The-Living-Year/">The Living Year</a><a href="/Writing/">Writing</a><a href="/conversations/">Conversations &amp; Circles</a><a href="/The-Sanctuary/">The Sanctuary</a><a href="/About/">About</a></nav>
  </footer>
  <script src="/theme-v1.js" defer></script>
  <script src="/navigation-v2.js" defer></script>
  <script src="/sky-v1.js?v=20261201a" defer></script>
</body>
</html>
"""

(GUIDE / "index.html").write_text(page, encoding="utf-8")
print(f"The-Living-Year/guide/index.html: {len(page):,} bytes, {toc.count('<li>')} pages")
