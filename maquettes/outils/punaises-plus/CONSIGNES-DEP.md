# Consignes : pages « Punaises de lit + département » (23/12/2026)

Lis d'abord `CONSIGNES.md` (même dossier) : **toutes ses règles s'appliquent** (originalité, mots interdits, données, faits
sur l'entreprise, écriture). Page modèle : l'entrée `paris` de `lib/refonte-punaises-departements.ts` (structure, longueur, ton :
lis-la en entier, n'en reprends aucune phrase). Tu écris **deux fichiers par département** :

1. `lib/refonte-punaises-dep/<dep>.ts` (4 500 à 5 200 mots), type `RefontePun`, mêmes champs que `paris` :
```ts
import type { RefontePun } from '@/lib/refonte-punaises'
import { ANSES_AVIS, STOP_PUNAISES, EPA, KENTUCKY, LOI_89, inseeDep, photo } from './commun'
const INSEE = inseeDep('78', 'Yvelines')
const fiche: RefontePun = { maj: '2026-12-23', accroche, societe (4 paragraphes), chiffres (4), quartiers { titre, intro, zones: 6 à 8 secteurs
  du département, chacun avec 3 à 6 liens vers les pages ville et `photo: photo('versailles', 'fichier.jpg', alt, légende écrite pour les punaises, crédit, licence, 'https://commons…')` },
  local (10 paragraphes), intervention, cas, quiPaie, faqComplete: true, faq (20 à 22), sources: [INSEE, …], blocs: { … } }
export default fiche
```
   `cas` = situations types, jamais de faux chantier. Chaque page ville du département est liée au moins une fois (quartiers ou local).
2. `lib/punaises-plus/dep-<dep>.ts` (3 200 à 3 700 mots), type `PunPlus` selon CONSIGNES.md, avec `code: 'DEP-78'`. Dans `chiffres`,
   mets 9 ou 10 lignes, dont des comparaisons entre villes du département (tableau VILLES d'infos_dep.py). Le guide parle du
   département (pavillons et chambres d'amis, grands ensembles, villes étudiantes, aéroport ou parcs, trajets…), sans redire le fichier 1.

Données : `python3 maquettes/outils/punaises-plus/infos_dep.py <dep>` (Insee, villes comparées, photos, faits locaux, page actuelle, liens).
Tout fait local vient de là ou du dossier `maquettes/outils/derat-blocs/dossiers/<ville>.txt`. Le titre et le H1 de la page ne sont pas dans ces fichiers.
Si la fiche Insee du département manque, attends 2 minutes et relance infos_dep.py ; en dernier recours, cite les villes.

Contrôle : `python3 maquettes/outils/punaises-plus/verif_dep.py <dep>` et `python3 maquettes/outils/punaises-plus/verif.py dep-<dep>` : **OK**,
puis syntaxe.js sur `lib/refonte-punaises-dep` et `lib/punaises-plus`. Ne touche pas aux fichiers index.ts.
