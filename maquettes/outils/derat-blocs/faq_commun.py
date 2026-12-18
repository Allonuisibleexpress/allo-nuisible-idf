#!/usr/bin/env python3
# Part de texte commun des réponses de FAQ des pages dératisation (lib/blocs-deratisation/*.json).
# Une suite de 8 mots est « commune » si elle apparaît dans les FAQ d'au moins 10 pages.
# Usage : faq_commun.py                 -> bilan global + pages les plus touchées
#         faq_commun.py <slug> [...]    -> détail réponse par réponse, avec les passages communs
#         faq_commun.py --liste 0.30    -> pour chaque page, les numéros des réponses au-dessus du seuil
import json,glob,re,sys,collections,os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../lib/blocs-deratisation')
def mots(t):
    t=re.sub(r'\]\([^)]*\)','',t).replace('[','').replace('**','')
    return re.findall(r"[\wàâäéèêëîïôöùûüçœ’'-]+|\d+",t.lower())
def sh(w): return [tuple(w[i:i+8]) for i in range(len(w)-7)]
F={}
for f in sorted(glob.glob(D+'/*.json')):
    s=os.path.basename(f)[:-5]
    if s=='index': continue
    try: d=json.load(open(f,encoding='utf-8'))
    except Exception: continue
    if 'faq' in d: F[s]=d['faq']
freq=collections.Counter()
for s,faq in F.items():
    for x in set(x for q in faq for x in sh(mots(q['a']))): freq[x]+=1
def part(a):
    s=sh(mots(a)); return (sum(1 for x in s if freq[x]>=10)/len(s)) if s else 0
args=sys.argv[1:]
if args[:1]==['--liste']:
    seuil=float(args[1]) if len(args)>1 else 0.30
    for s,faq in F.items():
        idx=[i for i,q in enumerate(faq) if part(q['a'])>=seuil]
        print(s,len(idx),' '.join(map(str,idx)))
elif args:
    for s in args:
        faq=F[s]; tw=tc=0
        print('=====',s)
        for i,q in enumerate(faq):
            w=mots(q['a']); ss=sh(w); c=[x for x in ss if freq[x]>=10]
            tw+=len(ss); tc+=len(c)
            print(f"[{i:2}] {len(c)/max(1,len(ss)):4.0%}  {q['q'][:90]}")
            if len(c)/max(1,len(ss))>=0.30:
                vus=set(); out=[]
                for x in c:
                    t=' '.join(x)
                    if not any(t[:20] in v for v in vus): vus.add(t); out.append(t)
                print('       passages communs :',' | '.join(out[:6]))
        print(f'TOTAL FAQ {tc/max(1,tw):.0%}')
else:
    tot=tc=0; pages=[]
    for s,faq in F.items():
        ss=[x for q in faq for x in sh(mots(q['a']))]; c=sum(1 for x in ss if freq[x]>=10)
        tot+=len(ss); tc+=c; pages.append((c/max(1,len(ss)),s))
    pages.sort()
    print(f'{len(F)} pages, FAQ commune {tc/tot:.0%} ; médiane {pages[len(pages)//2][0]:.0%}')
    n30=sum(1 for s,faq in F.items() for q in faq if part(q['a'])>=0.30); nt=sum(len(f) for f in F.values())
    print(f'réponses >= 30 % communes : {n30} sur {nt}')
    for p,s in pages[-8:]: print(f'  {p:.0%} {s}')
