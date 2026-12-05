#!/usr/bin/env python3
"""Build The-Living-Year/guide/ from the Soli Lunar Guide source.

The source is the guide exactly as it stands in its artifact (source.html).
Change the guide there, copy it in, then run:

    python3 tools/soli-lunar-guide/build.py

The page keeps every sheet of the guide, scopes its styles under .slg so they
never touch the rest of the site, and moves the cover roundel into an asset.
"""
import base64
import html
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SITE = HERE.parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE / "source.html"
OUT = SITE / "The-Living-Year" / "guide" / "index.html"
COVER = SITE / "assets" / "living-year" / "guide-cover-roundel.webp"

src = SRC.read_text(encoding="utf-8")

# ---- styles: the guide's own sheet, every rule scoped under .slg ----
css = re.search(r"<link rel=\"stylesheet\" href=\"https://fonts[^>]+>\s*<style>(.*?)</style>", src, re.S).group(1)
css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)


def scope_selector(sel):
    sel = sel.strip()
    if sel in (":root", "body", "html"):
        return ".slg"
    return ".slg " + sel


def scope(block):
    out, i = [], 0
    while i < len(block):
        j = block.find("{", i)
        if j < 0:
            break
        head = block[i:j].strip()
        depth, k = 1, j + 1
        while depth:
            depth += {"{": 1, "}": -1}.get(block[k], 0)
            k += 1
        body = block[j + 1:k - 1]
        if head.startswith("@media"):
            out.append(head + " {\n" + scope(body) + "}\n")
        else:
            sels = ", ".join(scope_selector(s) for s in head.split(","))
            out.append(sels + " {" + body + "}\n")
        i = k
    return "".join(out)


css = scope(css)

# ---- sheets ----
sheets = re.search(r"<div class=\"sheets\">(.*)</div>\s*</div>\s*<script>", src, re.S).group(1)

m = re.search(r"src=\"data:image/webp;base64,([^\"]+)\"", sheets)
COVER.write_bytes(base64.b64decode(m.group(1)))
sheets = sheets.replace(m.group(0), 'src="/assets/living-year/guide-cover-roundel.webp" width="640" height="638"')

contents = []


def slug(label):
    return re.sub(r"[^a-z0-9]+", "-", label.lower().replace("’", "")).strip("-")


def add_id(mo):
    label = html.unescape(mo.group(2))
    sid = slug(label.split(":")[0] if label.startswith("The example, drawn") else label)
    n = 2
    base = sid
    while sid in [c[0] for c in contents]:
        sid = f"{base}-{n}"; n += 1
    contents.append((sid, label))
    return f'<section id="{sid}" class="{mo.group(1)}" aria-label="{mo.group(2)}"'


sheets = re.sub(r"<section class=\"([^\"]*)\" aria-label=\"([^\"]*)\"", add_id, sheets)
sheets = sheets.replace('href="https://anaseahawk.com/The-Living-Year/"', 'href="/The-Living-Year/"')
sheets = sheets.replace('href="https://anaseahawk.com"', 'href="/"')

script = re.search(r"<script>(.*?)</script>", src, re.S).group(1)

# the page lists the numbered pages; cover, opening and closing frame them
toc = "\n".join(
    f'          <li><a href="#{sid}">{html.escape(label)}</a></li>'
    for sid, label in contents if label not in ("Cover", "Opening", "Closing")
)

page = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="The Living Year, A Soli Lunar Guide: how to date any notebook by the Sun and the Moon. The whole guide, free to read, with the A5 edition by email.">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#eee9dd">
  <title>A Soli Lunar Guide · The Living Year · Ana Seahawk</title>
  <link rel="icon" href="/assets/ana-seahawk-emblem.jpg">
  <script src="/theme-init-v1.js"></script>
  <link rel="stylesheet" href="/theme-system-v1.css">
  <link rel="stylesheet" href="/sovereign-biophysics-distillation/chapter-v1.css">
  <link rel="stylesheet" href="/sovereign-biophysics-distillation/editorial-copy-v1.css">
  <link rel="stylesheet" href="/site-menu-v1.css">
  <link rel="stylesheet" href="/navigation-v2.css">
  <link rel="stylesheet" href="/shape-v1.css?v=20261201a">
  <link rel="stylesheet" href="/The-Living-Year/circle-hero-v1.css">
  <link rel="stylesheet" href="/motion-v1.css?v=3">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Cormorant+SC:wght@500;600&family=IBM+Plex+Sans:wght@400;500&display=swap">
  <style>
/* Built by tools/soli-lunar-guide/build.py from the guide itself. Do not edit by hand. */
{css}
/* on the site: the desk is a band across the page, and the sheets keep their parchment in either theme */
.slg {{ padding-block: clamp(1.5rem, 4vw, 3rem); }}
.slg .sheet {{ scroll-margin-top: 1rem; }}
:root[data-theme='dark'] .slg {{ --desk: #2b2721; }}
@media (prefers-color-scheme: dark) {{ :root:not([data-theme]) .slg {{ --desk: #2b2721; }} }}
.slg-hero-mark {{ width: min(15rem, 60vw); height: auto; display: block; margin: 0 auto; }}
.slg-toc {{ columns: 2 16rem; column-gap: 2rem; margin: 1rem 0 0; padding-left: 1.4rem; }}
.slg-toc li {{ margin: 0 0 .3rem; break-inside: avoid; }}
.slg-toc a {{ color: inherit; }}
.slg-pdf {{ display: grid; grid-template-columns: 90px 1fr; gap: 1.2rem; align-items: start; }}
.slg-pdf img {{ width: 90px; height: auto; border: 1px solid var(--line); box-shadow: 0 2px 8px rgba(0,0,0,.12); transform: rotate(-2deg); }}
.slg-form {{ margin-top: 1.1rem; }}
.slg-form .formkit-form {{ width: 100% !important; max-width: none !important; margin: 0 !important; padding: 0 !important; background: transparent !important; border: 0 !important; }}
.slg-form .formkit-fields {{ display: grid !important; grid-template-columns: 1fr 1fr auto !important; gap: .55rem !important; margin: 0 !important; }}
.slg-form .formkit-field {{ margin: 0 !important; }}
.slg-form .formkit-input {{ width: 100% !important; min-height: 48px !important; margin: 0 !important; padding: .7rem .9rem !important; color: var(--ink) !important; background: transparent !important; border: 1px solid var(--line) !important; border-radius: 0 !important; box-shadow: none !important; font: inherit !important; }}
.slg-form .formkit-input:focus {{ outline: 2px solid var(--gold) !important; outline-offset: 2px !important; }}
.slg-form .formkit-submit {{ min-height: 48px !important; margin: 0 !important; padding: .65rem 1.2rem !important; color: #2b2721 !important; background: var(--gold-bright, #c4a97d) !important; border: 0 !important; border-radius: 0 !important; font-family: var(--display) !important; font-size: 1rem !important; font-weight: 600 !important; cursor: pointer !important; }}
.slg-form .formkit-spinner, .slg-form .formkit-guarantee, .slg-form .formkit-powered-by-convertkit-container {{ display: none !important; }}
.slg-form .formkit-alert {{ margin: 0 0 .75rem !important; padding: 0 !important; list-style: none !important; font-size: .85rem !important; }}
@media (max-width: 34rem) {{ .slg .cols {{ grid-template-columns: 1fr; }} }}
@media (max-width: 40rem) {{ .slg-form .formkit-fields {{ grid-template-columns: 1fr !important; }} .slg-pdf {{ grid-template-columns: 70px 1fr; }} .slg-pdf img {{ width: 70px; }} }}
@media print {{ .book-masthead, .chapter-hero, .slg-intro, .slg-after, .site-footer, .skip-link {{ display: none !important; }} }}
  </style>
</head>
<body>
  <a class="skip-link" href="#main">Skip to the guide</a>

  <header class="book-masthead">
    <nav class="shell site-nav" aria-label="Primary navigation">
      <div class="site-brand"><a class="wordmark" href="/">Ana Seahawk</a></div>
      <div class="nav-context site-menu" id="primary-menu"><a href="/The-Living-Year/" aria-current="page">The Living Year</a><a href="/Writing/">Writing</a><a href="/conversations/">Conversations &amp; Circles</a><a href="/About/">About</a></div>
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
          <h1><span class="editorial-line">A Soli Lunar</span><span class="editorial-line">Guide</span></h1>
          <p class="hero-deck"><span class="editorial-line">Any notebook, dated by the Sun and the Moon.</span></p>
        </div>
        <figure class="work-photo">
          <img class="slg-hero-mark" src="/assets/living-year-roundel-360.webp" srcset="/assets/living-year-roundel-360.webp 351w, /assets/living-year-roundel.webp 703w" sizes="15rem" width="351" height="360" alt="">
        </figure>
      </div>
    </header>

    <section class="chapter-section slg-intro">
      <div class="reading-shell">
        <p>A short guide to dating any notebook by the sky: where the Sun stands in its year, the phase of the Moon, and the place on Earth where the page was written. The whole guide is here, page by page, to read and return to.</p>
        <p>The A5 edition, to print and keep beside the notebook, comes by email: <a href="#receive">receive it below</a>.</p>
        <nav aria-label="The pages of the guide">
          <ol class="slg-toc">
{toc}
          </ol>
        </nav>
      </div>
    </section>

    <div class="slg">
      <div class="wrap">
        <div class="sheets">{sheets}</div>
      </div>
    </div>

    <section class="chapter-section slg-after" id="receive">
      <div class="reading-shell">
        <div class="slg-pdf"><img src="/assets/keeping-the-year/guide-cover-240.webp" width="240" height="340" loading="lazy" alt="The cover of A Soli Lunar Guide"><div>
          <h2>The guide to keep</h2>
          <p>Leave an email, and the A5 edition arrives at the new moon of 9 December, ready to print and keep. One click in the first email confirms the address. A short letter follows at each new moon, with word of new Circles and writing. Unsubscribe at any time.</p>
          <div class="slg-form">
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
          </div>
        </div></div>
      </div>
    </section>

    <section class="chapter-section slg-after">
      <div class="reading-shell">
        <nav class="threshold" aria-label="Where next">
          <a class="t-gather" href="/The-Living-Year/keeping-the-year/"><span>Gather</span><b>Keeping the Year, the Circle →</b></a>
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
    <nav aria-label="Footer"><a href="/">Home</a><a href="/The-Living-Year/">The Living Year</a><a href="/Writing/">Writing</a><a href="/conversations/">Conversations &amp; Circles</a><a href="/About/">About</a></nav>
  </footer>
  <script>{script}</script>
  <script src="/theme-v1.js" defer></script>
  <script src="/navigation-v2.js" defer></script>
  <script src="/sky-v1.js?v=20261201a" defer></script>
</body>
</html>
"""

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(page, encoding="utf-8")
print(f"{OUT.relative_to(SITE)}: {len(page):,} bytes, {len(contents)} sheets; cover {COVER.stat().st_size:,} bytes")
