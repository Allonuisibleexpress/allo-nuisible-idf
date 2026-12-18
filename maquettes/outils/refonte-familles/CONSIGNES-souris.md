# Consignes : pages « Souris à [ville] » refondues (18/12/2026)

Le propriétaire du site (Allo Nuisible IDF, entreprise de dératisation et de désinsectisation basée à Saint-Maurice, 94)
trouve que les pages souris par ville se ressemblent trop (33 à 39 % de texte commun). Chaque page doit devenir
**originale pour sa ville**, longue, sourcée et utile, et meilleure que celles des concurrents.

Le modèle de structure est la page **cafards de Créteil**, validée par le propriétaire : entrée `creteil` dans
`lib/refonte-cafards.ts`. Lis-la en entier pour la structure, la longueur et le ton, puis lis une page cafards d'une autre
ville (`lib/refonte-cafards-villes/vitry-sur-seine.ts`). **Tu n'en reprends aucune phrase** : seulement la structure.
Si la page souris de Créteil existe déjà (`lib/refonte-souris-villes/creteil.ts`), c'est le modèle souris : lis-la aussi.

## Ce que tu produis
Un fichier par ville : `lib/refonte-souris-villes/<slug>.ts`, même structure que l'entrée cafards de Créteil (type
`RefontePun`, avec `especes` et `blocs`). Squelette :

```ts
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

const GEO = geo('94028', 'Créteil')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: '…',
  societe: { titre: 'Société de dératisation à Créteil (94000) : …', paras: [3 paragraphes] },
  chiffres: [4 × { valeur, texte, source }],          // dont 1 ou 2 chiffres de la ville (geo.api, Wikipédia)
  quartiers: { titre, intro, zones: [5 × { nom, texte, photo: photoVille('creteil', 'fichier.jpg', alt, legende, credit, licence, 'https://commons.wikimedia.org/wiki/File:…') }] },
  especes: { titre, intro, items: [4 × { nom, texte, photo: { ...PH_SOURIS, legende: '…' } }] },
  local: { titre, paras: [4 paragraphes] },
  intervention: { titre: 'Traitement contre les souris à … (CP) : …', etapes: [4 × { t, x }] },
  cas: { titre: 'Exterminateur de souris à … (CP) : …', cas: [5 × { t, x }] },
  quiPaie: { titre, paras: [3 paragraphes] },
  faq: [20 × { q, a }],
  faqComplete: true,
  sources: [GEO, wiki('Créteil', '…'), UC_IPM_SOURIS, …],
  blocs: { essentiel: { titre, points: [7] }, barometre, interventionNote, methodes: { titre, intro, items: [5] },
           pourquoi: { titre, items: [6] }, attente: { titre, faire: [5], eviter: [5], note }, tarifsIntro,
           garantie: { titre, paras: [2] }, pros: { titre, intro, items: [4] }, prevention: { titre, items: [5] },
           urgence: { titre, paras: [2] }, mairieNote },
}
export default fiche
```
La forme exacte de chaque champ (et de `barometre`) est celle de l'entrée cafards de Créteil : copie la forme, pas le texte.
`especes` contient **4 items dans cet ordre** : la souris domestique (`PH_SOURIS`), ses crottes (`PH_CROTTES`), les traces au
fond des placards (`PH_PLACARD`), les passages par les fentes (`PH_FENTE`), chacun avec une **légende écrite pour la ville**.
Écris `photoVille('<slug>', …)` avec le slug **en toutes lettres**. Chaînes entre apostrophes droites `'…'`, apostrophes
typographiques `’` dans le texte (jamais `\'`). Gras `**…**`, liens `[texte](/chemin)`.

## Données (rien d'autre)
1. `python3 maquettes/outils/refonte-familles/infos.py souris <slug>` (depuis la racine du projet) : code Insee, population,
   surface, densité, page département souris, pages existantes de la ville, pages souris existantes, **photos de la ville
   avec crédit et licence**.
2. Le dossier sourcé `maquettes/outils/derat-blocs/dossiers/<slug>.txt` : géographie, quartiers, bâti, transports,
   communes limitrophes, extraits Wikipédia. **Tout fait sur la ville vient de là ou de infos.py.**
3. Faits sur les souris autorisés (sources dans `lib/refonte-souris-commun.ts`, à mettre dans `sources` si tu les cites) :
   - Souris domestique (Mus musculus) : 13 à 18 cm queue comprise, dont 7,5 à 10 cm de queue ; passe par une ouverture
     d'environ 6 mm ; reste en général à moins de 9 m de son nid ; 5 à 10 portées par an d'environ 5 ou 6 petits ;
     gestation de 18 à 21 jours ; adulte à 5 ou 6 semaines ; n'a pas besoin de boire (l'eau de sa nourriture lui suffit) ;
     odeur musquée ; nid de fibres déchiquetées (papier, isolant, tissu) ; fils électriques rongés pouvant causer des
     incendies ; maladies citées : salmonellose, leptospirose, chorioméningite lymphocytaire ; pièges espacés de 3 m au
     plus, par paires ; une souris relâchée jusqu'à environ 800 m peut revenir ; appâts qui agissent en plusieurs jours ;
     ultrasons d'utilité très limitée ; paille de fer qui rouille. Source : `UC_IPM_SOURIS`.
   - 50 à 75 crottes par jour, de 3 à 6 mm ; sort jusqu'à 40 fois par jour, plus active avant l'aube et après la tombée de
     la nuit ; saute à environ 25 cm ; boucher toute ouverture de 6 mm ou plus avec du treillis de cuivre, de la fibre
     d'inox, un grillage à mailles de 6 mm ou du mortier. Source : `NEBRASKA_G1105`.
   - Nettoyer les crottes : aérer 30 minutes, gants, eau de Javel diluée (1 volume pour 9 volumes d'eau), laisser agir
     5 minutes, ne jamais balayer ni aspirer à sec. Source : `CDC_NETTOYAGE`.
   - La souris fait partie des rongeurs réservoirs de la leptospirose. Source : `SPF_LEPTO`.
   - Poids de 11 à 30 g ; moins d'un an de vie dehors, 2 à 3 ans à l'abri. Source : `WIKI_HOUSE_MOUSE`.
   - Loi du 6 juillet 1989, article 6 : logement exempt de toute infestation d'espèces nuisibles et parasites (`LOI_89`) ;
     logement décent sans animaux nuisibles (`SP_DECENT`) ; dératisation des parties communes = charge récupérable
     (`CHARGES_F947`) ; règlement (CE) 852/2004 : les exploitants alimentaires doivent avoir des procédures de lutte contre
     les nuisibles (`HYGIENE_852`).
4. L'entreprise (faits confirmés, rien de plus) : base à Saint-Maurice, 7j/7 soirs et week-ends, techniciens
   **Certibiocide**, devis gratuit sur photo (WhatsApp) ou au 07 68 07 72 19, **dès 120 € TTC pour un appartement**
   (maison, commerce, copropriété : sur devis), garantie 1 an, véhicule discret (banalisé) sur demande, attestation pour
   bailleur, syndic ou contrôle d'hygiène. Méthodes : inspection et recherche des passages, postes d'appâtage sécurisés
   fermés à clé (produits biocides destinés aux professionnels), pièges mécaniques ou connectés, plaques engluées posées
   contre les murs sur les passages, **rebouchage des passages** après les captures, contrôle et second passage
   « si besoin » ou « selon ce que prévoit le devis » (ne jamais écrire qu'un second passage est compris dans le prix),
   méthode sans raticide possible (piège multicapture Ekomille, voir `/services/deratisation-ecologique` si la page est
   dans urls.txt). Un vrai chantier souris à Paris 11e est raconté sur `/blog/souris-plaque-engluee-paris-11`.

## Règles absolues
- **Original** : aucune phrase reprise de la page cafards de Créteil, d'une autre page refondue (cafards ou souris) ni de
  la page service souris. Pas de canevas où l'on change le nom : chaque section part de la ville (son bâti, ses quartiers,
  ses commerces, ses marchés, ses transports, son fleuve, ses bois, ses jardins). Les titres (H2) aussi sont reformulés
  d'une ville à l'autre, mais gardent le mot-clé « souris » + la ville, et le code postal là où le modèle l'a.
- **Aucun fait inventé** : pas de chiffre, de nom de résidence, de rue, de commerce ou d'événement absent du dossier.
  Pas de chantier fictif (« nous avons traité tel immeuble »). Pas de nombre de clients, pas de délai chiffré.
  Si un fait du dossier est douteux ou « à sourcer », ne l'utilise pas.
- **Aucune société, aucun média, aucune personne nommés** (concurrent, fournisseur, bailleur social nommé, journal…).
  Les crédits photo Wikimedia sont la seule exception, plus le produit Ekomille. Universités et organismes publics permis.
  Aucun concurrent évoqué, même sans le nommer.
- Pas de tiret long « — » ni « – » : virgules, deux-points ou parenthèses. Pas d'emoji.
- **Mots interdits** (contrôlés) : naturel, non toxique, sans danger, inoffensif, sans risque, écologique, bio,
  « jour même », « 100 % », « tenue de ville », « prix ferme », « pas un euro de plus », « éradication définitive »,
  « passage(s) inclus », et aussi : **souvent, la plupart, nombreux/nombreuses, beaucoup, fréquent(e)(s)/fréquemment,
  majorité/majoritaire, presque toujours, volontiers, et toute suite de lettres « tant d »** (donc ni « autant de »,
  ni « montant de », ni « pourtant de », ni « tant de », ni « important de », ni « distant de », ni « constant d’ »). Aucun autre prix que « dès 120 € TTC » ; sinon « sur devis ».
- Mots-clés à placer naturellement : **urgence** (3 fois au moins), **traitement** (15 au moins), **société de
  dératisation** (2 au moins), **exterminateur** (2 au moins, dont le titre de `cas`), et aussi « dératiseur »,
  « se débarrasser des souris », « élimination ».
- FAQ : **20 questions écrites pour la ville**, dont au moins 8 propres à la ville (quartiers, type de logement, commerces,
  marchés, gare, cours d'eau, maisons anciennes, caves, jardins…), puis des générales sans redite. Ne reprends pas les
  questions de la page service souris (lib/faq-services.ts clé souris, lib/service-plus/souris.ts). Une question vers la
  fin : villes voisines avec liens `/souris/<voisine>` **réellement limitrophes** (dossier) et existantes, + la page
  département souris donnée par infos.py.
- Liens : uniquement vers des pages listées par infos.py (pages de la ville, pages souris, page département), le blog
  souris (`/blog/souris-plaque-engluee-paris-11`, `/blog/ou-poser-piege-a-souris`, `/blog/souris-dans-les-murs-cloisons`,
  `/blog/crottes-de-rat-ou-de-souris-reconnaitre`, `/blog/souris-dans-la-cuisine-que-faire`,
  `/blog/rat-ou-souris-comment-reconnaitre`, `/blog/souris-par-ou-entrent-elles`, `/blog/souris-airbnb-saint-maur-des-fosses`,
  `/blog/souris-piege-glu-gite-location`, `/blog/ultrasons-anti-rongeurs-efficaces`,
  `/blog/nuisibles-location-copropriete-qui-paie`, `/blog/leptospirose-ile-de-france-risques-prevention`),
  `/services/souris`, `/services/deratisation` (pour les rats), `/tarifs/deratisation`. Varie les articles cités d'une ville
  à l'autre. Lie `/deratisation/<slug>` quand on parle de rats, `/puces/<slug>` si la page existe et qu'on parle de puces.
- Photos de quartier : 5 photos **différentes**, choisies dans la liste infos.py (jamais une photo « CRÉDIT INTROUVABLE »),
  avec un `alt` descriptif (tu peux reprendre l'alt d'origine) et une **légende écrite pour les souris**.
  Les 5 zones couvrent des secteurs réellement différents de la ville. S'il y a moins de 5 photos, signale-le.
- Petites communes pavillonnaires : adapte (maisons, caves, sous-sols, vides sanitaires, garages, abris de jardin,
  champs et lisières proches, commerces du bourg) ; n'invente pas de grands ensembles qui n'existent pas.
- Longueur : 4 500 mots écrits au moins par ville, 3 800 pour une très petite commune.

## Contrôle (obligatoire, avant de rendre)
`python3 maquettes/outils/refonte-familles/verif.py souris <slug1> <slug2> <slug3>` : tout doit être **OK** (0 erreur),
recopie sous 10 %. Puis :
`/Users/khloe/.local/node-v22.23.3-darwin-arm64/bin/node maquettes/outils/refonte-familles/syntaxe.js lib/refonte-souris-villes`
qui doit afficher « syntaxe OK » (aucune chaîne entre apostrophes droites ne doit contenir de retour à la ligne).
Relis ensuite tous les titres et le texte (orthographe, accords, doublons, phrases bancales).
Ne lance **ni build, ni git, ni serveur**, ne touche à **aucun autre fichier** que tes `lib/refonte-souris-villes/<slug>.ts`
(pas même index.ts).

## Compte rendu
Pour chaque ville : nombre de mots, recopie, les 5 photos choisies, et tout fait du dossier que tu as écarté par prudence.
