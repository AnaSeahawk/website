"""Build /The-Sanctuary/ from the Sanctuary page kept in the-vessel.

Source: Components/the-vessel/in-development/sanctuary/proposal/index.html (+ img/).
Run from the website folder:  python3 tools/sanctuary/build.py
"""
import re, shutil, pathlib
web = pathlib.Path(__file__).resolve().parents[2]
src = web.parent / 'the-vessel/in-development/sanctuary/proposal'
out = web / 'The-Sanctuary'
PAGES = [
    ('index.html', out / 'index.html', 'en', 'The Sanctuary', 'https://anaseahawk.com/The-Sanctuary/', 'Skip to the page',
     'The Sanctuary: a home for the study of Śivāmbu in the dry south of Spain. An apothecary studio in the hill, '
     'domes of vines, dry toilets and living soil, birds, and the Cosmos Cafe, its kitchen open to the public.'),
    ('es/index.html', out / 'es' / 'index.html', 'es', 'El Santuario', 'https://anaseahawk.com/The-Sanctuary/es/', 'Ir a la página',
     'El Santuario: una casa para el estudio del Śivāmbu en el sur seco de España. Un estudio de botica en la colina, '
     'cúpulas de parras, inodoros secos y suelo vivo, aves, y el Cosmos Cafe, su cocina abierta al público.'),
]
for srcname, dest, lang, title, url, skip, desc in PAGES:
    s = (src / srcname).read_text()
    s = s.replace('href="es/index.html"', 'href="/The-Sanctuary/es/"').replace('href="../index.html"', 'href="/The-Sanctuary/"')

    style = re.search(r'<style>(.*?)</style>', s, re.S).group(1)
    style = style.replace(':root{color-scheme:light dark;', ':root{', 1)
    body = re.search(r'<body[^>]*>(.*)</body>', s, re.S).group(1)
    fonts = '\n'.join(re.findall(r'<link rel="(?:preconnect|stylesheet)" href="https://fonts[^>]*>', s))

    MENU = ('<a href="/The-Living-Year/">The Living Year</a><a href="/Writing/">Writing</a>'
            '<a href="/conversations/">Conversations &amp; Circles</a>'
            '<a href="/The-Sanctuary/" aria-current="page">The Sanctuary</a><a href="/About/">About</a>')
    FOOT = ('<a href="/">Home</a><a href="/The-Living-Year/">The Living Year</a><a href="/Writing/">Writing</a>'
            '<a href="/conversations/">Conversations &amp; Circles</a><a href="/The-Sanctuary/">The Sanctuary</a><a href="/About/">About</a>')

    page = f'''<!DOCTYPE html><html lang="{lang}"><head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="{desc}">
    <meta name="color-scheme" content="light dark">
    <meta name="theme-color" content="#eee9dd">
    <title>{title} · Ana Seahawk</title>
    <meta property="og:title" content="{title}">
    <meta property="og:description" content="{desc}">
    <meta property="og:image" content="https://anaseahawk.com/The-Sanctuary/img/hero.jpg">
    <meta property="og:url" content="{url}">
    <link rel="canonical" href="{url}">
    <link rel="alternate" hreflang="en" href="https://anaseahawk.com/The-Sanctuary/">
    <link rel="alternate" hreflang="es" href="https://anaseahawk.com/The-Sanctuary/es/">
    <link rel="icon" href="/assets/ana-seahawk-emblem.jpg">
    <script src="/theme-init-v1.js"></script>
    <link rel="stylesheet" href="/theme-system-v1.css">
    <link rel="stylesheet" href="/sovereign-biophysics-distillation/chapter-v1.css">
    <link rel="stylesheet" href="/site-menu-v1.css">
    <link rel="stylesheet" href="/navigation-v2.css">
    <link rel="stylesheet" href="/shape-v1.css?v=20261210c">
    <link rel="stylesheet" href="/motion-v1.css?v=3">
    <meta name="status" content="published"><meta name="visibility" content="public"><meta name="claim_tier" content="anumana">
    {fonts}
    <style>{style}
    .book-masthead{{position:relative;z-index:5;background:var(--bg)}}
    .book-masthead a{{text-decoration:none}}
    .site-footer{{margin-top:0}}
    .site-footer *{{min-width:auto}}
    .site-footer img{{max-width:none}}
    </style>
    </head>
    <body>
    <a class="skip-link" href="#work">{skip}</a>
    <header class="book-masthead">
    <nav class="shell site-nav" aria-label="Primary navigation">
    <div class="site-brand"><a class="wordmark" href="/">Ana Seahawk</a></div>
    <div class="nav-context site-menu" id="primary-menu">{MENU}</div>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-menu">Menu <span aria-hidden="true">☰</span></button><button class="theme-toggle" type="button" aria-label="Switch to dark theme" aria-pressed="false"><span class="theme-toggle__track" aria-hidden="true"><span class="theme-toggle__sun">✦</span><span class="theme-toggle__moon">☾</span><span class="theme-toggle__knob"></span></span><span class="visually-hidden theme-toggle__label">Switch to dark theme</span></button></nav>
    </header>
    {body}
    <footer class="shell site-footer"><div class="footer-heart"><span class="emblem-live footer-emblem" aria-hidden="true"><img src="/assets/home/emblem-480.webp" width="480" height="480" alt=""><span class="emblem-live__heart"></span><span class="emblem-live__rise"></span><span class="emblem-live__star"></span></span><div><p class="closing">What matters most is the path of Heart.</p><p>© Ana Seahawk</p></div></div><nav aria-label="Footer">{FOOT}</nav></footer>
    <script src="/letters-signup-v1.js?v=2" defer></script>
    <script src="/theme-v1.js" defer></script>
    <script src="/navigation-v2.js" defer></script>
    </body></html>
    '''
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(page)
out.mkdir(exist_ok=True)
(out / 'img').mkdir(exist_ok=True)
for f in (src / 'img').iterdir():
    if f.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp'):
        shutil.copy2(f, out / 'img' / f.name)
print('built', out / 'index.html')
