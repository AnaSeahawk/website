import sys, re
src, out, root = sys.argv[1], sys.argv[2], sys.argv[3]
extra = sys.argv[4] if len(sys.argv) > 4 else ''
h = open(src, encoding='utf-8').read()
css = f"""<style id="a5">
@page {{ size: 148mm 210mm; margin: 0; }}
html {{ font-size: {root}px; }}
html, body {{ background:#f5f0e8 !important; padding:0 !important; margin:0 !important; }}
.wrap, .sheets {{ display:block !important; max-width:none !important; gap:0 !important; }}
.note {{ display:none !important; }}
.sheet {{ width:148mm !important; height:210mm !important; min-height:0 !important; box-sizing:border-box; padding:11mm 12mm 8mm !important; border:0 !important; box-shadow:none !important; break-after:page; overflow:hidden; margin:0 !important; gap:0.7rem !important; }}
#wheel {{ max-width:72mm; margin-inline:auto; }}
.yr td {{ padding-block:0.06rem !important; }}
{extra}
</style>"""
for lab in ["An example entry","A worksheet","One clock, two hands","Finding the moment","Days worth an entry","The turning sky"]:
    h = re.sub(r'class="sheet( ws)?" aria-label="' + re.escape(lab) + '"', lambda m: f'class="sheet flow{m.group(1) or ""}" aria-label="{lab}"', h)
i = h.index('<div class="wrap">')
h = h[:i] + css + h[i:]
open(out, 'w', encoding='utf-8').write(h)
