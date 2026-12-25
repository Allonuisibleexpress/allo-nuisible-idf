# Consignes : pages « Mites + département » (25/12/2026)
Lis d’abord `CONSIGNES-mites.md` en entier : **toutes ses règles s’appliquent** (faits autorisés, entreprise, mots interdits, originalité, aucun autre prix que 120 €). Lis aussi, pour la
structure d’une page département, `lib/refonte-puces-dep/val-de-marne.ts`, **sans en reprendre une phrase**. Un fichier par département : `lib/refonte-mites-dep/<dep>.ts`, type
`RefontePun`, `maj: '2026-12-25'`, `faqComplete: true`, `export default fiche`, avec ces différences :
- imports depuis `./commun` (inseeDep, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, sources) et `RefontePun` depuis '@/lib/refonte-punaises'.
- `quartiers.zones` : **6 à 8 secteurs du département**, qui regroupent ses villes selon une logique propre au département ; chacun avec sa photo (villes différentes) et des
  liens vers les pages mites des villes. **Chaque page mites de ville du département est liée au moins une fois** (liste dans la fiche, même si le fichier n’est pas encore écrit).
- `especes` : 4 items (PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS) réécrits à l’échelle du département.
- `faq` : 20 à 22 questions que l’on se pose à l’échelle du département (zones desservies, gestionnaires de plusieurs sites, différences entre villes, appartement ou maison…),
  pas celles d’une ville. `chiffres` : 4, dont 3 au moins de l’Insee départemental ou d’une comparaison entre deux villes du tableau (ils mesurent des logements, jamais des mites).
- 5 000 mots écrits au moins (viser 5 200 à 5 600), recopie 6 % au plus.
- La page ne doit pas voler le sujet des pages ville : elle compare, oriente et renvoie, elle ne détaille pas un quartier.
- Ne dis pas « nous connaissons toutes les villes » ni combien d’interventions nous y avons faites. Aucun délai chiffré ni temps de trajet. Pas de « coulisses » (dossier, fiche, tableau).
- Droit : prudent, seulement `LOI_89`, `SP_DECENT`, `CHARGES_F947`.
Données : `python3 maquettes/outils/refonte-familles/infos_dep_mites.py <dep>` (Insee, villes comparées, accroches, photos, liens). Autres faits : `maquettes/outils/derat-blocs/dossiers/<ville>.txt`.
Contrôle : `python3 maquettes/outils/refonte-familles/verif_dep_mites.py <dep>` : OK, puis `syntaxe.js lib/refonte-mites-dep`, puis `tsc` filtré sur refonte-mites-dep. Ne touche ni à index.ts ni à liste.ts. Ni git, ni build, ni serveur.
