# Génère lib/logements-insee.ts à partir des relevés de l'API publique Melodi de l'Insee (DS_RP_LOGEMENT_PRINC, 2023).
# Usage : python3 maquettes/outils/logements-insee.py <log.json> <codes2.json>
import json,re,sys
L=json.load(open(sys.argv[1])); C=dict(re.findall(r'"([a-z0-9-]+)": "(\d{5})"',open('lib/codes-insee.ts').read())); C.update(json.load(open(sys.argv[2])))
def ligne(k,d,code):
    g=lambda *a: round(d.get('|'.join(a)) or 0)
    P='DW_MAIN|_T|'; dates=round(d.get(P+'Y_LT2021') or 0); av=round((d.get(P+'Y_LT1919') or 0)+(d.get(P+'Y1919T1945') or 0)); ap=round((d.get(P+'Y1991T2005') or 0)+(d.get(P+'Y2006TAAAA') or 0))
    t,m,a,v=g('_T','_T','_T'),g('_T','1','_T'),g('_T','2','_T'),g('DW_VAC','_T','_T')
    if not(t and dates and av+ap<=dates and m+a<=t+2 and v<t): print('REJET',k,t,m,a,v,dates,av,ap); return
    return f"  '{k}': {{ code: '{code}', total: {t}, maisons: {m}, appartements: {a}, vacants: {v}, dates: {dates}, avant1946: {av}, depuis1991: {ap} }},"
V=[ligne(k,d,C[k]) for k,d in sorted(L.items()) if not k.startswith('dep-')]; D=[ligne(k[4:],d,k[4:]) for k,d in sorted(L.items()) if k.startswith('dep-')]
open('lib/logements-insee.ts','w').write("""// Fichier généré par maquettes/outils/logements-insee.py, ne pas corriger à la main.
// Source : Insee, recensement de la population 2023, « Logements, principaux indicateurs » (API publique Melodi).
// dates = résidences principales dont l'année de construction est connue (achevées avant 2021).
export type Logements = { code: string; total: number; maisons: number; appartements: number; vacants: number; dates: number; avant1946: number; depuis1991: number }
export const LOGEMENTS: Record<string, Logements> = {
"""+'\n'.join(filter(None,V))+"\n}\nexport const LOGEMENTS_DEP: Record<string, Logements> = {\n"+'\n'.join(filter(None,D))+"\n}\n"); print(len([v for v in V if v]),'villes',len([v for v in D if v]),'départements')
