"""Keep the shared frame the same on every page. The wording is in the Golden Document, Site Frame.

    python3 tools/site_frame.py            put it right
    python3 tools/site_frame.py --check    only say which pages differ (exit 1 if any)

Run it after making a page, and after any builder has rewritten one. It sets the
link preview, the page's true address, the theme colour and the style stamps, and
writes the Talk and Gather cards from tools/talk-and-gather.html. It
does not write menus or footers; it reports a page that lacks the Privacy link.
"""
import html
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://anaseahawk.com'
SB = 'sovereign-biophysics-distillation/'

# When one of these files changes, change its stamp here and run this again.
STAMPS = {
    '/shape-v1.css': '20261227a',
    '/work-with-ana/work-with-ana-v1.css': '20261223a',
    '/sky-v1.js': '20261226a',
}

EMBLEM = ('/assets/ana-seahawk-share.jpg', 'A heart-shaped glass vessel marked with the letter A, a gold sphere at its centre and a rising thread of light ending in a star.')
# The first that matches the start of the page's path wins.
ROOMS = [
    ('The-Living-Year/from-plant-to-body/', '/assets/share/from-plant-to-body.jpg', 'A wild rose rooted in luminous amber water inside a round glass flask, ringed in gold.'),
    ('The-Living-Year/', '/assets/share/the-living-year.jpg', 'A gold star held in a silver crescent Moon, in a round emblem of leaves, flowers and grain.'),
    ('The-Sanctuary/', '/assets/share/the-sanctuary.jpg', 'A dome covered in vines in a dry, golden landscape, with white cave houses and a cow grazing.'),
    ('Shivambu/', '/assets/share/shivambu.jpg', 'A luminous glass egg half filled with water, with the phases of the Moon in an arc around it.'),
    ('Ways-of-Living/the-body-as-home/beginning-with-the-bodys-own-waters', '/assets/share/shivambu.jpg', 'A luminous glass egg half filled with water, with the phases of the Moon in an arc around it.'),
    ('Urbaculture/', '/assets/share/urbaculture.jpg', 'A round emblem of a city garden: the Sun, a compost box, greens, a wren and a rain barrel.'),
    (SB, '/assets/share/sovereign-biophysics.jpg', 'A gold and silver serpent holding its tail, with a gold star and a silver crescent Moon inside the circle.'),
]
# The two cards, Talk and Gather, from one source. A page holds the two comments,
# and whatever stands between them is written from this file.
CARDS = '<!-- talk and gather -->\n' + (ROOT / 'tools/talk-and-gather.html').read_text(encoding='utf-8') + '<!-- /talk and gather -->'
SKIP = ('tools/', 'tests/', 'archive/')


def pages():
    out = subprocess.run(['git', '-C', str(ROOT), 'ls-files', '--cached', '--others', '--exclude-standard', '*.html'],
                         capture_output=True, text=True, check=True).stdout.split('\n')
    for f in filter(None, out):
        if f.startswith(SKIP) or '/parts/' in f or '/slides/' in f:
            continue
        s = (ROOT / f).read_text(encoding='utf-8')
        if re.search(r'http-equiv="refresh"', s, re.I) or '</head>' not in s:
            continue
        yield f, s


def framed(f, s):
    cut = s.index('</head>')
    head, rest = s[:cut], s[cut:]
    url = SITE + '/' + re.sub(r'(^|/)index\.html$', r'\1', f)
    title = html.unescape(re.search(r'(?s)<title>(.*?)</title>', head).group(1)).strip()
    name = re.sub(r' · Ana Seahawk$', '', title)
    desc_tag = re.search(r'<meta\s+name="description"\s+content="([^"]*)"\s*/?>', head)
    if not desc_tag:
        raise SystemExit(f'{f}: no description')
    pic, alt = next(((p, a) for start, p, a in ROOMS if f.startswith(start)), EMBLEM)
    q = lambda t: html.escape(html.unescape(t), quote=True).replace('&#x27;', "'")
    lang = re.search(r'<html[^>]*lang="([^"]*)"', head)

    # Take away whatever was there, then write it once.
    head = re.sub(r'\n?[ \t]*<!-- link preview -->.*?<!-- /link preview -->', '', head, flags=re.S)
    head = re.sub(r'\n?[ \t]*<meta\s+(?:property="og:|name="twitter:)[^>]*>', '', head)
    lines = [
        '<!-- link preview -->',
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="Ana Seahawk">',
        f'<meta property="og:url" content="{url}">',
        f'<meta property="og:title" content="{q(name)}">',
        f'<meta property="og:description" content="{q(desc_tag.group(1))}">',
        f'<meta property="og:image" content="{SITE}{pic}">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        f'<meta property="og:image:alt" content="{q(alt)}">',
        '<meta name="twitter:card" content="summary_large_image">',
    ]
    if lang and lang.group(1) == 'es':
        lines.insert(3, '<meta property="og:locale" content="es_ES">')
    lines.append('<!-- /link preview -->')
    if 'rel="canonical"' not in head:
        lines.append(f'<link rel="canonical" href="{url}">')
    if 'name="theme-color"' not in head:
        lines.append('<meta name="theme-color" content="#eee9dd">')
    tag = re.search(r'<meta\s+name="description"\s+content="[^"]*"\s*/?>', head)
    head = head[:tag.end()] + ''.join('\n  ' + x for x in lines) + head[tag.end():]
    s = head + rest
    for path, stamp in STAMPS.items():
        s = re.sub(r'((?:href|src)="' + re.escape(path) + r')(?:\?v=[^"]*)?"', rf'\1?v={stamp}"', s)
    return s


def main():
    check = '--check' in sys.argv
    changed, total = [], 0
    for f, s in pages():
        total += 1
        n = framed(f, s)
        n = re.sub(r'(?s)<!-- talk and gather -->.*?<!-- /talk and gather -->', lambda m: CARDS, n)
        if '/privacy/' not in n and f != 'privacy/index.html':
            print('no Privacy link:', f)
        if n != s:
            changed.append(f)
            if not check:
                (ROOT / f).write_text(n, encoding='utf-8')
    print(f'{total} pages;', ('differ: ' if check else 'changed: ') + str(len(changed)))
    if check:
        print('\n'.join(changed))
        sys.exit(bool(changed))


if __name__ == '__main__':
    main()
