import re, hashlib, html, json, collections, sys
d=json.load(open('crawl.json')); pages=d['pages']
FAM=sys.argv[1]; cibles=sys.argv[2:]
def main(p):
    t=open(f'html/{hashlib.md5(p.encode()).hexdigest()}.html').read()
    b=re.sub(r'<(script|style|noscript)[^>]*>.*?</\1>',' ',t,flags=re.S); m=re.search(r'<main.*?</main>',b,re.S); return m.group(0) if m else b
def mots(h): return html.unescape(re.sub(r'<[^>]+>',' ',h)).lower().split()
def sh(w): return [tuple(w[i:i+8]) for i in range(len(w)-7)]
l=[p for p in pages if p.startswith(FAM) and pages[p]['ct'].startswith('text/html')]
freq=collections.Counter()
for p in l:
    for s in set(sh(mots(main(p)))): freq[s]+=1
N=len(l)
for c in cibles:
    m=main(FAM+c); parts=re.split(r'(<h2[^>]*>.*?</h2>)',m,flags=re.S)
    print(f'===== {FAM}{c}  ({N} pages dans la famille)'); tot=0; totc=0
    titre='(avant le premier H2)'
    for i,part in enumerate(parts):
        if part.startswith('<h2'): titre=html.unescape(re.sub(r'<[^>]+>','',part)).strip(); continue
        w=mots(part); s=sh(w)
        if len(w)<15: continue
        com=sum(1 for x in s if freq[x]>=10); tres=sum(1 for x in s if freq[x]>=N*0.5)
        tot+=len(w); totc+=com
        print(f'{len(w):5} mots | commun à ≥10 pages {com/max(1,len(s)):4.0%} | à ≥50 % des pages {tres/max(1,len(s)):4.0%} | {titre[:95]}')
    print(f'TOTAL {tot} mots, part commune (≥10 pages) {totc/max(1,tot):.0%}')
