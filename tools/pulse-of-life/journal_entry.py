import re,html,sys
root=sys.argv[1]
P=root+'/The-Living-Year/pulse-of-life/index.html'
s=open(P,encoding='utf-8').read()
def rep(old,new,count=1):
    global s
    assert s.count(old)==count, (old[:80], s.count(old))
    s=s.replace(old,new,1)

# top line leads back to the Journal
rep('<a href="/The-Living-Year/">The Living Year</a> · ',
    '<a href="/The-Living-Year/">The Living Year</a> · <a href="/The-Living-Year/journal/">The Soli Lunar Journal</a> · ')
rep('The whole programme, free to read.','Held that afternoon; the whole programme and the slides, free to read.')
rep('<span class="cal">A Circle · Monday 21 December 2026','<span class="cal">Held · Monday 21 December 2026')

def rep2(old,new):
    global s
    assert old in s
    s=s.replace(old,new,1)
# first card: no register, held
rep('<p><span class="ev-kicker">The Circle</span></p>','<p><span class="ev-kicker">Held</span></p>')
rep('<p><strong>Monday 21 December 2026 · 14:30–16:30 CST · 20:30–22:30 UT</strong> · by video, hosted by Ana Seahawk</p>',
    '<p><strong>Held on Monday 21 December 2026 · 14:30–16:30 CST · 20:30–22:30 UT</strong> · by video, hosted by Ana Seahawk</p>')
rep2('<p>Our first Living Year Circle, offered free.</p>\n<p><a href="https://cal.com/anaseahawk/pulse-of-life-2026-12-21" class="ev-book">Register for a seat · <del>US$5</del> free</a></p>',
    '<p>The first Living Year Circle: an Interactive Learning Circle, offered free.</p>')

# the wheel and its caption go
s,n=re.subn(r'<div class="guide-part"><figure class="fig"><svg class="pl-rings".*?</figure></div>\n<p>The hosts, and the open seat beside them;.*?</p>\n','',s,count=1,flags=re.S)
assert n==1
s=s.replace('  <script src="/circle-turn-v1.js" defer></script>\n','')

# every "Read more" opens out
out=[];i=0
start='<details class="sources-fold">\n<summary>\nRead more\n</summary>\n<div class="sources-fold__body">'
while True:
    j=s.find(start,i)
    if j<0: out.append(s[i:]); break
    out.append(s[i:j]); k=j+len(start); depth=1; m=k
    while depth:
        a=s.find('<details',m); b=s.find('</details>',m)
        if a!=-1 and a<b: depth+=1; m=a+8
        else: depth-=1; m=b+10
    inner=s[k:m-10].rstrip()
    assert inner.endswith('</div>'); inner=inner[:-6]
    out.append('<div class="unfolded">'+inner+'</div>'); i=m
s=''.join(out)
assert 'Read more' not in s

# the closing register card becomes the slides
slides=open(root+'/The-Living-Year/pulse-of-life/slides/index.html',encoding='utf-8').read()
secs=re.findall(r'<section class="slide[^"]*"[^>]*>(.*?)</section>',slides,re.S)
figs=[]
for n,x in enumerate(secs,1):
    bar=re.search(r'<header class="bar"><span>.*?</span><span>(.*?)</span>',x).group(1)
    h=re.search(r'<h1[^>]*>(.*?)</h1>',x,re.S)
    t=' '.join(html.unescape(re.sub('<[^>]+>','',h.group(1))).split()) if h else ''
    alt=f'Slide {n} · {bar}' + (f' · {t}' if t else '')
    nn=f'{n:02d}'
    figs.append(f'<figure class="slide-shot"><img src="/assets/pulse-of-life/slides/{nn}-800.webp" srcset="/assets/pulse-of-life/slides/{nn}-800.webp 800w, /assets/pulse-of-life/slides/{nn}.webp 1600w" sizes="(min-width: 60rem) 46rem, 100vw" width="1600" height="900" loading="lazy" alt="{html.escape(alt)}"></figure>')
block=f'''<h2 id="the-slides">The slides</h2>
<p>The {len(secs)} slides shared on screen through the afternoon, from the overture to the curtain.</p>
<details class="sources-fold slides-fold">
<summary>
Show the slides
</summary>
<div class="sources-fold__body">
{chr(10).join(figs)}
<p><a href="/The-Living-Year/pulse-of-life/slides/?present" class="ev-more">Open the slides full screen →</a></p>
</div>
</details>
'''
s,n=re.subn(r'<div class="evening">\n<p><span class="ev-kicker">Join the Circle</span></p>.*?</div>\n',lambda m:block,s,count=1,flags=re.S)
assert n==1
assert 'cal.com' not in s and 'ev-book' not in s

# leads onward: the Journal first
rep('<a class="t-gather" href="/The-Living-Year/guide/"><span>Read</span><b>The Soli Lunar Guide →</b></a>',
    '<a class="t-gather" href="/The-Living-Year/journal/"><span>Held</span><b>The Soli Lunar Journal →</b></a>\n          <a class="t-gather" href="/The-Living-Year/guide/"><span>Read</span><b>The Soli Lunar Guide →</b></a>')
s=s.replace('programme-v1.css?v=20261213a','programme-v1.css?v=20261221a')
open(P,'w',encoding='utf-8').write(s)
print('ok',len(s))
