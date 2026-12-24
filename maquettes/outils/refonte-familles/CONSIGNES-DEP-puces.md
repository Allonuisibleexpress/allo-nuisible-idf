# Consignes : pages « Puces + département » (24/12/2026)
Lis d’abord `CONSIGNES-23-12.md` (prioritaire) puis `CONSIGNES-puces.md` en entier : **toutes leurs règles s’appliquent**. Un fichier par département,
Les ajouts du 24/12 pour les puces (fin de CONSIGNES-23-12.md) sont prioritaires. `maj: '2026-12-24'`.
`lib/refonte-puces-dep/<dep>.ts`, type `RefontePun`, mêmes champs que les pages ville, avec ces différences :
- imports depuis `./commun` (inseeDep, photoVille, PH_*, sources) et `RefontePun` depuis '@/lib/refonte-punaises' ; `export default fiche`.
- `quartiers.zones` : **6 à 8 secteurs du département**, qui regroupent ses villes selon une logique propre au département ; chacun avec sa photo
  (villes différentes) et des liens vers les pages puces des villes. **Chaque page puces de ville du département est liée au moins une fois.**
  Une ville sans page puces est citée sans lien (ou, avec mesure, vers une autre page existante de la ville si cela aide le lecteur).
- `faq` : 20 à 22 questions que l'on se pose à l'échelle du département (zones desservies, délais, gestionnaires de plusieurs sites, différences entre villes…),
  pas celles d'une ville. `chiffres` : 4, dont 3 au moins de l'Insee départemental ou d'une comparaison entre deux villes du tableau.
- 5 000 mots écrits au moins (viser 5 200 à 5 600), recopie 6 % au plus (comparée aux pages ville puces, aux pages département souris et cafards et aux autres départements).
- La page ne doit pas voler le sujet des pages ville : elle compare, oriente et renvoie, elle ne détaille pas un quartier.
- Le nombre de communes et la population affichés viennent de l'Insee. Ne dis pas « nous connaissons toutes les villes » ni combien d'interventions nous y avons faites.
- Équipe basée à Saint-Maurice (94) : n'annonce aucun délai chiffré ni temps de trajet.
Données : `python3 maquettes/outils/refonte-familles/infos_dep_puces.py <dep>` (Insee, villes comparées, accroches, photos, liens). Autres faits : dossiers `maquettes/outils/derat-blocs/dossiers/<ville>.txt`.
Contrôle : `python3 maquettes/outils/refonte-familles/verif_dep_puces.py <dep>` : OK, puis syntaxe.js. Ne touche pas à index.ts. Ni git, ni build, ni serveur.
