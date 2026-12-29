"""Compare the verses on the pages with the Golden Document, The Verses, which holds their wording.

    python3 tools/verses.py    say what differs (exit 1 if anything does)

It reads section 5 of the Golden Document. For each verse it checks that the
script and the IAST agree, then that every page named under "Where" carries the
same words. It also names any verse that stands on a page and not in the
document. It changes nothing.
"""
import html
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SISTER = {'https://mother-spirit.com/': ROOT.parent / 'mother-spirit-webpage' / 'docs'}
SKIP = ('archive/', 'node_modules/', '_site/')

CONS = dict(zip('क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह'.split(),
                'k kh g gh ṅ c ch j jh ñ ṭ ṭh ḍ ḍh ṇ t th d dh n p ph b bh m y r l v ś ṣ s h'.split()))
VOWELS = dict(zip('अ आ इ ई उ ऊ ऋ ए ऐ ओ औ'.split(), 'a ā i ī u ū ṛ e ai o au'.split()))
SIGNS = dict(zip('ा ि ी ु ू ृ े ै ो ौ'.split(), 'ā i ī u ū ṛ e ai o au'.split()))
MARKS = {'ं': 'ṃ', 'ः': 'ḥ'}


def sung(script):
    """The script, letter by letter, in IAST."""
    out = ''
    for i, c in enumerate(script):
        after = script[i + 1:i + 2]
        if c in CONS:
            out += CONS[c] + ('' if after == '्' or after in SIGNS and after else 'a')
        else:
            out += VOWELS.get(c) or SIGNS.get(c) or MARKS.get(c, '')
    return out


def letters(text):
    """Only the letters: line breaks, spacing, hyphens and quotation marks may differ."""
    text = unicodedata.normalize('NFC', html.unescape(re.sub(r'<[^>]+>', '', text))).lower()
    return ''.join(c for c in text if c.isalpha() or unicodedata.category(c).startswith('M'))


def golden():
    text = (ROOT.parent / 'the-vessel/golden/verses.md').read_text().split('\n## 5. ')[1].split('\n## 6. ')[0]
    for book in text.split('\n### ')[1:]:
        for entry in book.split('\n#### ')[1:]:
            quote = re.search(r'(?:^>.*\n?)+', entry, re.M)[0]
            parts = re.split(r'^>\s*$', quote, flags=re.M)
            script, iast, english = (re.sub(r'^> ?', '', p, flags=re.M).replace('*', '') for p in parts)
            close = re.search(r'^\*Close to the Sanskrit:\* (.*)$', entry, re.M)
            where = re.search(r'^\*\*Where:\*\* (.*)$', entry, re.M)[1]
            yield (book.split('\n')[0] + ', ' + entry.split('\n')[0], script, iast, english,
                   close and close[1].replace('*', ''), re.findall(r'\]\(([^)]*)\)( \(told[^)]*\))?', where))


def page(url):
    for site, folder in SISTER.items():
        if url.startswith(site):
            path = folder / url[len(site):]
            break
    else:
        path = ROOT / url.lstrip('/')
    path = path / 'index.html' if url.endswith('/') else path
    return path.read_text() if path.exists() else None


def main():
    said, known = [], set()
    for name, script, iast, english, close, places in golden():
        known.add(letters(script))
        if letters(sung(script)) != letters(iast):
            said.append(f'{name}: the script and the IAST do not agree')
        for url, told in places:
            text = page(url)
            if text is None:
                said.append(f'{name}: no page at {url}')
                continue
            text = letters(text)
            if letters(iast) not in text:
                said.append(f'{name}: the IAST differs on {url}')
            if letters(script) not in text and re.search(r'verse--dev', page(url)):
                said.append(f'{name}: the script differs on {url}')
            if not told and letters(english) not in text:
                said.append(f'{name}: the English differs on {url}')
            if close and 'Close to the Sanskrit' in page(url) and letters(close) not in text:
                said.append(f'{name}: the close version differs, or is missing, on {url}')
    for path in sorted(ROOT.rglob('*.html')):
        rel = path.relative_to(ROOT).as_posix()
        if rel.startswith(SKIP):
            continue
        for verse in re.findall(r'<p class="verse verse--dev"[^>]*>(.*?)</p>', path.read_text(), re.S):
            if letters(verse) not in known:
                said.append(f'{rel}: a verse not in the Golden Document: {html.unescape(re.sub("<[^>]+>", " ", verse))[:50]}')
    print('\n'.join(said) or f'All {len(known)} verses agree on every page.')
    return bool(said)


if __name__ == '__main__':
    sys.exit(main())
