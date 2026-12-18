# Consignes : pages « Fourmis à [ville] » refondues (18/12/2026)

Le propriétaire du site (Allo Nuisible IDF, entreprise de dératisation et de désinsectisation basée à Saint-Maurice, 94)
trouve que les pages fourmis par ville se ressemblent trop (33 à 39 % de texte commun). Chaque page doit devenir
**originale pour sa ville**, longue, sourcée et utile, et meilleure que celles des concurrents.

Le modèle de structure est la page **cafards de Créteil**, validée par le propriétaire : entrée `creteil` dans
`lib/refonte-cafards.ts`. Lis-la en entier pour la structure, la longueur et le ton, puis lis une page cafards d'une autre
ville (`lib/refonte-cafards-villes/vitry-sur-seine.ts`). **Tu n'en reprends aucune phrase** : seulement la structure.
Lis aussi la page souris refondue de Créteil (`lib/refonte-souris-villes/creteil.ts`) et, si elle existe, la page fourmis de Créteil (`lib/refonte-fourmis-villes/creteil.ts`), qui est le modèle fourmis.

## Ce que tu produis
Un fichier par ville : `lib/refonte-fourmis-villes/<slug>.ts`, même structure que l'entrée cafards de Créteil (type
`RefontePun`, avec `especes` et `blocs`). Squelette :

```ts
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94028', 'Créteil')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: '…',
  societe: { titre: 'Société de désinsectisation à Créteil (94000) : …', paras: [3 paragraphes] },
  chiffres: [4 × { valeur, texte, source }],          // dont 1 ou 2 chiffres de la ville (geo.api, Wikipédia)
  quartiers: { titre, intro, zones: [5 × { nom, texte, photo: photoVille('creteil', 'fichier.jpg', alt, legende, credit, licence, 'https://commons.wikimedia.org/wiki/File:…') }] },
  especes: { titre, intro, items: [4 × { nom, texte, photo: { ...PH_LASIUS, legende: '…' } }] },
  local: { titre, paras: [4 paragraphes] },
  intervention: { titre: 'Traitement contre les fourmis à … (CP) : …', etapes: [4 × { t, x }] },
  cas: { titre: 'Exterminateur de fourmis à … (CP) : …', cas: [5 × { t, x }] },
  quiPaie: { titre, paras: [3 paragraphes] },
  faq: [20 × { q, a }],
  faqComplete: true,
  sources: [GEO, wiki('Créteil', '…'), WIKI_LASIUS, …],
  blocs: { essentiel: { titre, points: [7] }, barometre, interventionNote, methodes: { titre, intro, items: [5] },
           pourquoi: { titre, items: [6] }, attente: { titre, faire: [5], eviter: [5], note }, tarifsIntro,
           garantie: { titre, paras: [2] }, pros: { titre, intro, items: [4] }, prevention: { titre, items: [5] },
           urgence: { titre, paras: [2] }, mairieNote },
}
export default fiche
```
La forme exacte de chaque champ (et de `barometre`) est celle de l'entrée cafards de Créteil : copie la forme, pas le texte.
`especes` contient **4 items dans cet ordre** : la fourmi noire des jardins (`PH_LASIUS`), la fourmi pharaon (`PH_PHARAON`),
la fourmi charpentière (`PH_CAMPONOTUS`), la petite fourmi des gazons Tetramorium (`PH_TETRAMORIUM`), chacun avec une
**légende écrite pour la ville**. Pour la pharaon, rappelle qu'elle vit dans les bâtiments chauffés (immeubles, hôpitaux,
résidences) ; pour la charpentière, qu'elle signale du bois humide ou abîmé.
Écris `photoVille('<slug>', …)` avec le slug **en toutes lettres**. Chaînes entre apostrophes droites `'…'`, apostrophes
typographiques `’` dans le texte (jamais `\'`). Gras `**…**`, liens `[texte](/chemin)`.

## Données (rien d'autre)
1. `python3 maquettes/outils/refonte-familles/infos.py fourmis <slug>` (depuis la racine du projet) : code Insee, population,
   surface, densité, page département fourmis, pages existantes de la ville, pages fourmis existantes, **photos de la ville
   avec crédit et licence**.
2. Le dossier sourcé `maquettes/outils/derat-blocs/dossiers/<slug>.txt` : géographie, quartiers, bâti, transports,
   communes limitrophes, extraits Wikipédia. **Tout fait sur la ville vient de là ou de infos.py.**
3. Faits sur les fourmis autorisés (sources dans `lib/refonte-fourmis-commun.ts`, à mettre dans `sources` si tu les cites) :
   - Fourmi noire des jardins (Lasius niger) : ouvrière de 3 à 5 mm ; colonie de 5 000 à 15 000 individus selon la saison ;
     une reine vit environ 20 ans, record de 28 ans et 8 mois en laboratoire : tant qu'elle pond, la colonie se reconstitue
     (attention, « tant qu'elle » est permis, mais pas la suite de lettres « tant d »). Source : `WIKI_LASIUS`.
   - Fourmi pharaon (Monomorium pharaonis) : ouvrière de 1,5 à 2,5 mm, jaune pâle, vit toute l'année dans les immeubles
     chauffés. Source : `WIKI_PHARAON`.
   - Fourmi charpentière (Camponotus ligniperda) : ouvrière de 7 à 15 mm, reine d'environ 19 mm ; essaimage surtout entre
     mai et juin, parfois jusqu'en août. Source : `WIKI_CAMPONOTUS`. Elle creuse le bois humide ou abîmé ; de la sciure au
     pied d'une boiserie est un indice. Source : `KENTUCKY_603`.
   - Tetramorium : petites fourmis brun foncé des pelouses, des dalles et des pavés. Source : `WIKI_TETRAMORIUM` (aucun
     chiffre sur elle).
   - Avec un appât, nettement moins de fourmis en 5 à 10 jours ; la colonie entière peut demander plusieurs semaines ;
     les pulvérisations tuent les ouvrières visibles sans atteindre le nid ; éloigner végétation et paillage des murs.
     Source : `UC_IPM_FOURMIS`.
   - Remonter la piste des ouvrières jusqu'à leur entrée ; calfeutrer seuils, fenêtres, passages de tuyaux et de câbles.
     Source : `KENTUCKY_619`. Les diffuseurs automatiques (fumigènes) n'atteignent pas les insectes cachés : `KENTUCKY_643`.
     Au jardin, les fourmis aèrent le sol et recyclent les débris : on ne traite que si elles entrent ou abîment : `KENTUCKY_458`.
   - Tapinoma magnum : présence **non confirmée** en Île-de-France : ne l'affirme jamais, n'en fais pas un argument.
   - Loi du 6 juillet 1989, article 6 (`LOI_89`) ; logement décent (`SP_DECENT`) ; désinsectisation des parties communes =
     charge récupérable (`CHARGES_F947`) ; règlement (CE) 852/2004 pour les commerces alimentaires (`HYGIENE_852`).
4. L'entreprise (faits confirmés, rien de plus) : base à Saint-Maurice, 7j/7 soirs et week-ends, techniciens
   **Certibiocide**, devis gratuit sur photo (WhatsApp) ou au 07 68 07 72 19, **dès 120 € TTC pour un appartement**
   (maison, jardin, professionnels : sur devis), garantie 1 an, véhicule discret (banalisé) sur demande, attestation pour
   bailleur, syndic ou contrôle d'hygiène. Méthode : identification de l'espèce, recherche de la piste et du nid,
   **gel appât professionnel adapté à l'espèce, que les ouvrières rapportent au nid pour atteindre la reine**, traitement
   ciblé du nid quand il est accessible (dehors, dans une boiserie), colmatage des entrées, conseils (ne pas pulvériser sur
   les pistes pendant que l'appât agit, ranger sucre et croquettes), contrôle et second passage « si besoin » (jamais
   « inclus »). Résultat en général visible sous 48 h (affirmation confirmée par le gérant, à écrire « en général »).

## Règles absolues
- **Original** : aucune phrase reprise de la page cafards de Créteil, d'une autre page refondue (cafards, souris, puces ou fourmis) ni de
  la page service fourmis. Pas de canevas où l'on change le nom : chaque section part de la ville (son bâti, ses quartiers,
  ses commerces, ses marchés, ses transports, son fleuve, ses bois, ses jardins). Les titres (H2) aussi sont reformulés
  d'une ville à l'autre, mais gardent le mot-clé « fourmis » + la ville, et le code postal là où le modèle l'a.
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
  fourmis », « traitement anti-fourmis », « élimination de la colonie ».
- FAQ : **20 questions écrites pour la ville**, dont au moins 8 propres à la ville (quartiers, type de logement, commerces,
  marchés, gare, cours d'eau, maisons anciennes, caves, jardins…), puis des générales sans redite. Ne reprends pas les
  questions de la page service fourmis (lib/faq-services.ts clé fourmis, lib/service-plus/fourmis.ts). Une question vers la
  fin : villes voisines avec liens `/fourmis/<voisine>` **réellement limitrophes** (dossier) et existantes, + la page
  département fourmis donnée par infos.py.
- Liens : uniquement vers des pages listées par infos.py (pages de la ville, pages fourmis, page département), le blog
  fourmis (`/blog/fourmis-tout-savoir-mode-de-vie-reproduction`, `/blog/fourmis-dans-la-cuisine-se-debarrasser`,
  `/blog/fourmis-volantes-maison`, `/blog/nuisibles-location-copropriete-qui-paie`), `/fourmis` (les espèces),
  `/services/fourmis`, `/tarifs/fourmis`, `/identifier-nuisible`.
  Varie les articles cités d'une ville
  à l'autre. Lie `/cafards/<slug>` (si la page existe) seulement si tu compares avec les cafards de cuisine.
- Photos de quartier : 5 photos **différentes**, choisies dans la liste infos.py (jamais une photo « CRÉDIT INTROUVABLE »),
  avec un `alt` descriptif (tu peux reprendre l'alt d'origine) et une **légende écrite pour les fourmis**.
  Les 5 zones couvrent des secteurs réellement différents de la ville. S'il y a moins de 5 photos, signale-le.
- Petites communes pavillonnaires : adapte (maisons, jardins, terrasses, dallages, potagers, boiseries, vérandas,
  vides sanitaires) ; n'invente pas de grands ensembles qui n'existent pas.
- Longueur : 4 500 mots écrits au moins par ville, 3 800 pour une très petite commune.

## Contrôle (obligatoire, avant de rendre)
`python3 maquettes/outils/refonte-familles/verif.py fourmis <slug1> <slug2> <slug3>` : tout doit être **OK** (0 erreur),
recopie sous 10 %. Puis :
`/Users/khloe/.local/node-v22.23.3-darwin-arm64/bin/node maquettes/outils/refonte-familles/syntaxe.js lib/refonte-fourmis-villes`
qui doit afficher « syntaxe OK » (aucune chaîne entre apostrophes droites ne doit contenir de retour à la ligne).
Relis ensuite tous les titres et le texte (orthographe, accords, doublons, phrases bancales).
Ne lance **ni build, ni git, ni serveur**, ne touche à **aucun autre fichier** que tes `lib/refonte-fourmis-villes/<slug>.ts`
(pas même index.ts).

## Compte rendu
Pour chaque ville : nombre de mots, recopie, les 5 photos choisies, et tout fait du dossier que tu as écarté par prudence.
