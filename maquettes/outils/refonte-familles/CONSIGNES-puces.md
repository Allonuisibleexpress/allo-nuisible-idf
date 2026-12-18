# Consignes : pages « Puces à [ville] » refondues (18/12/2026)

Le propriétaire du site (Allo Nuisible IDF, entreprise de dératisation et de désinsectisation basée à Saint-Maurice, 94)
trouve que les pages puces par ville se ressemblent trop (33 à 39 % de texte commun). Chaque page doit devenir
**originale pour sa ville**, longue, sourcée et utile, et meilleure que celles des concurrents.

Le modèle de structure est la page **cafards de Créteil**, validée par le propriétaire : entrée `creteil` dans
`lib/refonte-cafards.ts`. Lis-la en entier pour la structure, la longueur et le ton, puis lis une page cafards d'une autre
ville (`lib/refonte-cafards-villes/vitry-sur-seine.ts`). **Tu n'en reprends aucune phrase** : seulement la structure.
Lis aussi la page souris refondue de Créteil (`lib/refonte-souris-villes/creteil.ts`) et, si elle existe, la page puces de Créteil (`lib/refonte-puces-villes/creteil.ts`), qui est le modèle puces.

## Ce que tu produis
Un fichier par ville : `lib/refonte-puces-villes/<slug>.ts`, même structure que l'entrée cafards de Créteil (type
`RefontePun`, avec `especes` et `blocs`). Squelette :

```ts
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94028', 'Créteil')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: '…',
  societe: { titre: 'Société de désinsectisation à Créteil (94000) : …', paras: [3 paragraphes] },
  chiffres: [4 × { valeur, texte, source }],          // dont 1 ou 2 chiffres de la ville (geo.api, Wikipédia)
  quartiers: { titre, intro, zones: [5 × { nom, texte, photo: photoVille('creteil', 'fichier.jpg', alt, legende, credit, licence, 'https://commons.wikimedia.org/wiki/File:…') }] },
  especes: { titre, intro, items: [4 × { nom, texte, photo: { ...PH_PUCE, legende: '…' } }] },
  local: { titre, paras: [4 paragraphes] },
  intervention: { titre: 'Traitement contre les puces à … (CP) : …', etapes: [4 × { t, x }] },
  cas: { titre: 'Exterminateur de puces à … (CP) : …', cas: [5 × { t, x }] },
  quiPaie: { titre, paras: [3 paragraphes] },
  faq: [20 × { q, a }],
  faqComplete: true,
  sources: [GEO, wiki('Créteil', '…'), WIKI_FELIS, …],
  blocs: { essentiel: { titre, points: [7] }, barometre, interventionNote, methodes: { titre, intro, items: [5] },
           pourquoi: { titre, items: [6] }, attente: { titre, faire: [5], eviter: [5], note }, tarifsIntro,
           garantie: { titre, paras: [2] }, pros: { titre, intro, items: [4] }, prevention: { titre, items: [5] },
           urgence: { titre, paras: [2] }, mairieNote },
}
export default fiche
```
La forme exacte de chaque champ (et de `barometre`) est celle de l'entrée cafards de Créteil : copie la forme, pas le texte.
`especes` contient **4 items dans cet ordre** : la puce adulte (`PH_PUCE`), la larve (`PH_LARVE`), les cocons le long
d'une plinthe (`PH_COCONS`), les piqûres (`PH_PIQURES`), chacun avec une **légende écrite pour la ville**.
Écris `photoVille('<slug>', …)` avec le slug **en toutes lettres**. Chaînes entre apostrophes droites `'…'`, apostrophes
typographiques `’` dans le texte (jamais `\'`). Gras `**…**`, liens `[texte](/chemin)`.

## Données (rien d'autre)
1. `python3 maquettes/outils/refonte-familles/infos.py puces <slug>` (depuis la racine du projet) : code Insee, population,
   surface, densité, page département puces, pages existantes de la ville, pages puces existantes, **photos de la ville
   avec crédit et licence**.
2. Le dossier sourcé `maquettes/outils/derat-blocs/dossiers/<slug>.txt` : géographie, quartiers, bâti, transports,
   communes limitrophes, extraits Wikipédia. **Tout fait sur la ville vient de là ou de infos.py.**
3. Faits sur les puces autorisés (sources dans `lib/refonte-puces-commun.ts`, à mettre dans `sources` si tu les cites) :
   - Environ 95 % des puces d'un foyer infesté vivent dans l'habitat (œufs, larves, cocons) et 5 % sur l'animal ; une femelle
     de puce du chat pond environ 25 œufs par jour, 1 000 à 2 000 au cours de sa vie ; cycle complet de 12 à 174 jours selon
     la température et l'humidité ; l'aspiration retire environ 90 % des œufs d'une moquette mais seulement 15 à 27 % des
     larves. Source : `WIKI_FELIS`.
   - Répartition d'une population : 50 % d'œufs, 35 % de larves, 10 % de cocons, 5 % d'adultes ; saut de 18 cm de haut et
     33 cm de long (d'où les piqûres aux chevilles). Source : `WIKI_FLEA`.
   - Plus de 90 % des puces trouvées sur les chiens et les chats sont des puces du chat. Source : `WIKI_CATFLEA`.
   - Une puce formée peut attendre jusqu'à 12 mois dans son cocon quand il fait frais ; des puces émergent pendant environ
     deux semaines après un traitement avec régulateur de croissance ; aspirer tous les jours ou tous les deux jours.
     Source : `UC_IPM_PUCES`.
   - Il est normal de voir encore quelques puces quelques semaines ; au-delà de 4 semaines, un nouveau traitement peut être
     nécessaire ; les fumigènes ne sont pas recommandés contre les puces ; dans un logement resté vide, l'émergence des
     adultes peut être retardée jusqu'à l'arrivée d'occupants. Source : `KENTUCKY_602`.
   - Puce adulte de 1 à 3 mm, brun foncé, aplatie sur les côtés, sans ailes ; rongeurs et animaux sauvages peuvent apporter
     des puces ; le soleil dessèche les jeunes puces (pelouse ensoleillée peu favorable, coins ombragés et humides oui).
     Source : `NPIC_PUCES`.
   - Le ténia Dipylidium caninum se transmet à l'animal (rarement à l'enfant) par l'ingestion d'une puce. Source : `WIKI_DIPY`.
   - Loi du 6 juillet 1989, article 6 : logement exempt de toute infestation d'espèces nuisibles et parasites (`LOI_89`) ;
     logement décent sans animaux nuisibles (`SP_DECENT`) ; désinsectisation des parties communes = charge récupérable
     (`CHARGES_F947`).
4. L'entreprise (faits confirmés, rien de plus) : base à Saint-Maurice, 7j/7 soirs et week-ends, techniciens
   **Certibiocide**, devis gratuit sur photo (WhatsApp) ou au 07 68 07 72 19, **dès 120 € TTC pour un appartement**
   (maison, professionnels : sur devis), garantie 1 an, véhicule discret (banalisé) sur demande, attestation pour bailleur
   ou syndic. Méthode : questions sur l'historique (animal, ancien occupant, vacances, emménagement), inspection (couchage
   de l'animal, fentes du parquet, plinthes, tapis, textiles, caves et combles), insecticide professionnel avec régulateur de
   croissance sur les sols et les textiles, vapeur sèche sur les textiles, en lien avec le traitement de l'animal chez le
   vétérinaire (nous ne traitons pas l'animal), consignes de préparation (aspiration complète, sac jeté dehors, lavage à
   60 °C du couchage), aspiration quotidienne après le passage, second passage « si besoin » (jamais « inclus »), recherche
   de l'origine sans animal (rongeurs, ancien occupant, chat errant, meuble d'occasion), lien avec la dératisation si des
   rongeurs sont en cause.

## Règles absolues
- **Original** : aucune phrase reprise de la page cafards de Créteil, d'une autre page refondue (cafards, souris ou puces) ni de
  la page service puces. Pas de canevas où l'on change le nom : chaque section part de la ville (son bâti, ses quartiers,
  ses commerces, ses marchés, ses transports, son fleuve, ses bois, ses jardins). Les titres (H2) aussi sont reformulés
  d'une ville à l'autre, mais gardent le mot-clé « puces » + la ville, et le code postal là où le modèle l'a.
- **Aucun fait inventé** : pas de chiffre, de nom de résidence, de rue, de commerce ou d'événement absent du dossier.
  Pas de chantier fictif (« nous avons traité tel immeuble »). Pas de nombre de clients, pas de délai chiffré.
  Si un fait du dossier est douteux ou « à sourcer », ne l'utilise pas.
- **Aucune société, aucun média, aucune personne nommés** (concurrent, fournisseur, bailleur social nommé, journal…).
  Les crédits photo Wikimedia sont la seule exception. Universités et organismes publics permis.
  Aucun concurrent évoqué, même sans le nommer.
- Pas de tiret long « — » ni « – » : virgules, deux-points ou parenthèses. Pas d'emoji.
- **Mots interdits** (contrôlés) : naturel, non toxique, sans danger, inoffensif, sans risque, écologique, bio,
  « jour même », « 100 % », « tenue de ville », « prix ferme », « pas un euro de plus », « éradication définitive »,
  « passage(s) inclus », et aussi : **souvent, la plupart, nombreux/nombreuses, beaucoup, fréquent(e)(s)/fréquemment,
  majorité/majoritaire, presque toujours, volontiers, et toute suite de lettres « tant d »** (donc ni « autant de »,
  ni « montant de », ni « pourtant de », ni « tant de », ni « important de », ni « distant de », ni « constant d’ »). Aucun autre prix que « dès 120 € TTC » ; sinon « sur devis ».
- Mots-clés à placer naturellement : **urgence** (3 fois au moins), **traitement** (15 au moins), **société de
  désinsectisation** (2 au moins), **exterminateur** (2 au moins, dont le titre de `cas`), et aussi « se débarrasser des
  puces », « traitement anti-puces », « élimination ».
- FAQ : **20 questions écrites pour la ville**, dont au moins 8 propres à la ville (quartiers, type de logement, commerces,
  marchés, gare, cours d'eau, maisons anciennes, caves, jardins…), puis des générales sans redite. Ne reprends pas les
  questions de la page service puces (lib/faq-services.ts clé puces, lib/service-plus/puces.ts). Une question vers la
  fin : villes voisines avec liens `/puces/<voisine>` **réellement limitrophes** (dossier) et existantes, + la page
  département puces donnée par infos.py.
- Liens : uniquement vers des pages listées par infos.py (pages de la ville, pages puces, page département), le blog
  puces (`/blog/puces-tout-savoir`, `/blog/cycle-de-vie-puce`, `/blog/puces-maison-sans-animal`,
  `/blog/puces-retour-de-vacances-logement-vide`, `/blog/piqures-punaise-puce-ou-moustique-difference`,
  `/blog/nuisibles-location-copropriete-qui-paie`), `/services/puces`, `/tarifs/puces`, `/identifier-nuisible`.
  Varie les articles cités d'une ville
  à l'autre. Lie `/deratisation/<slug>` ou `/souris/<slug>` (si la page existe) quand les rongeurs sont la source des puces.
- Photos de quartier : 5 photos **différentes**, choisies dans la liste infos.py (jamais une photo « CRÉDIT INTROUVABLE »),
  avec un `alt` descriptif (tu peux reprendre l'alt d'origine) et une **légende écrite pour les puces**.
  Les 5 zones couvrent des secteurs réellement différents de la ville. S'il y a moins de 5 photos, signale-le.
- Petites communes pavillonnaires : adapte (maisons, jardins, niches, terrasses, abris de jardin, chats du voisinage,
  caves et sous-sols) ; n'invente pas de grands ensembles qui n'existent pas.
- Longueur : 4 500 mots écrits au moins par ville, 3 800 pour une très petite commune.

## Contrôle (obligatoire, avant de rendre)
`python3 maquettes/outils/refonte-familles/verif.py puces <slug1> <slug2> <slug3>` : tout doit être **OK** (0 erreur),
recopie sous 10 %. Puis :
`/Users/khloe/.local/node-v22.23.3-darwin-arm64/bin/node maquettes/outils/refonte-familles/syntaxe.js lib/refonte-puces-villes`
qui doit afficher « syntaxe OK » (aucune chaîne entre apostrophes droites ne doit contenir de retour à la ligne).
Relis ensuite tous les titres et le texte (orthographe, accords, doublons, phrases bancales).
Ne lance **ni build, ni git, ni serveur**, ne touche à **aucun autre fichier** que tes `lib/refonte-puces-villes/<slug>.ts`
(pas même index.ts).

## Compte rendu
Pour chaque ville : nombre de mots, recopie, les 5 photos choisies, et tout fait du dossier que tu as écarté par prudence.
