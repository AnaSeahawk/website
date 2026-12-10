"""Build A Timeless Calendar from its sources.

    python3 tools/timeless-calendar/build.py            the site page, /The-Living-Year/timeless-calendar/
    python3 tools/timeless-calendar/build.py out.html   also a one-file copy, for the claude.ai artifact

ephem.js works out the Sun and the Moon; script.js draws the wheel and reads the day;
calendar.css styles everything under .tc; body.html is the calendar itself;
site.html and artifact.html are the two pages that hold it.
"""
import hashlib
import sys
from pathlib import Path

here = Path(__file__).resolve().parent
site = here.parent.parent
eph = (here / 'ephem.js').read_text().replace("if (typeof module !== 'undefined') module.exports = EPH;\n", '')
script = (here / 'script.js').read_text().replace('__EPHEM__', eph.strip()).strip() + '\n'
css = (here / 'calendar.css').read_text()
body = (here / 'body.html').read_text()
v = hashlib.sha256((css + script).encode()).hexdigest()[:10]  # changes whenever the calendar does, so no stale copy is served

out = site / 'The-Living-Year' / 'timeless-calendar'
out.mkdir(exist_ok=True)
(out / 'timeless-calendar-v1.css').write_text(css)
(out / 'timeless-calendar-v1.js').write_text(script)
page = (here / 'site.html').read_text().replace('__V__', v).replace('__BODY__', body.replace('__GUIDE__', '/The-Living-Year/guide/'))
(out / 'index.html').write_text(page)
print(out / 'index.html', len(page), 'bytes')

if len(sys.argv) > 1:
    one = (here / 'artifact.html').read_text().replace('__CSS__', css).replace('__BODY__', body.replace('__GUIDE__', 'https://anaseahawk.com/The-Living-Year/guide/')).replace('__SCRIPT__', script.strip())
    Path(sys.argv[1]).write_text(one)
    print(sys.argv[1], len(one), 'bytes')
