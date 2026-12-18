# Consignes : pages « Chenilles processionnaires à [ville] » refondues (18/12/2026)

Le propriétaire du site (Allo Nuisible IDF, entreprise de dératisation et de désinsectisation basée à Saint-Maurice, 94)
trouve que les pages chenilles processionnaires par ville se ressemblent trop (33 à 39 % de texte commun). Chaque page doit devenir
**originale pour sa ville**, longue, sourcée et utile, et meilleure que celles des concurrents.

Le modèle de structure est la page **cafards de Créteil**, validée par le propriétaire : entrée `creteil` dans
`lib/refonte-cafards.ts`. Lis-la en entier pour la structure, la longueur et le ton, puis lis une page cafards d'une autre
ville (`lib/refonte-cafards-villes/vitry-sur-seine.ts`). **Tu n'en reprends aucune phrase** : seulement la structure.
Lis aussi la page fourmis refondue de Créteil (`lib/refonte-chenilles-villes/creteil.ts`) et, si elle existe, la page chenilles de Sucy-en-Brie (`lib/refonte-chenilles-villes/sucy-en-brie.ts`), qui est le modèle chenilles.

## Ce que tu produis
Un fichier par ville : `lib/refonte-chenilles-villes/<slug>.ts`, même structure que l'entrée cafards de Créteil (type
`RefontePun`, avec `especes` et `blocs`). Squelette :

```ts
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94071', 'Sucy-en-Brie')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: '…',
  societe: { titre: 'Société de lutte contre les chenilles processionnaires à Sucy-en-Brie (94370) : …', paras: [3 paragraphes] },
  chiffres: [4 × { valeur, texte, source }],          // dont 1 ou 2 chiffres de la ville (geo.api, Wikipédia)
  quartiers: { titre, intro, zones: [5 × { nom, texte, photo: photoVille('sucy-en-brie', 'fichier.jpg', alt, legende, credit, licence, 'https://commons.wikimedia.org/wiki/File:…') }] },
  especes: { titre, intro, items: [4 × { nom, texte, photo: { ...PH_PROCESSION, legende: '…' } }] },
  local: { titre, paras: [4 paragraphes] },
  intervention: { titre: 'Traitement des chenilles processionnaires à … (CP) : …', etapes: [4 × { t, x }] },
  cas: { titre: 'Exterminateur de chenilles processionnaires à … (CP) : …', cas: [5 × { t, x }] },
  quiPaie: { titre, paras: [3 paragraphes] },
  faq: [20 × { q, a }],
  faqComplete: true,
  sources: [GEO, wiki('Sucy-en-Brie', '…'), WIKI_PIN, ARS_IDF, …],
  blocs: { essentiel: { titre, points: [7] }, barometre, interventionNote, methodes: { titre, intro, items: [5] },
           pourquoi: { titre, items: [6] }, attente: { titre, faire: [5], eviter: [5], note }, tarifsIntro,
           garantie: { titre, paras: [2] }, pros: { titre, intro, items: [4] }, prevention: { titre, items: [5] },
           urgence: { titre, paras: [2] }, mairieNote },
}
export default fiche
```
La forme exacte de chaque champ (et de `barometre`) est celle de l'entrée cafards de Créteil : copie la forme, pas le texte.
`especes` contient **4 items dans cet ordre** : la procession de la chenille du pin (`PH_PROCESSION`), le nid d'hiver au bout
d'une branche de pin (`PH_NID_PIN`), les chenilles du chêne sur leur nid (`PH_CHENE_NID`), la procession du chêne sur le tronc
(`PH_CHENE_TRONC`), chacun avec une **légende écrite pour la ville**.
Écris `photoVille('<slug>', …)` avec le slug **en toutes lettres**. Chaînes entre apostrophes droites `'…'`, apostrophes
typographiques `’` dans le texte (jamais `\'`). Gras `**…**`, liens `[texte](/chemin)`.

## Données (rien d'autre)
1. `python3 maquettes/outils/refonte-familles/infos.py chenilles <slug>` (depuis la racine du projet) : code Insee, population,
   surface, densité, page département chenilles, pages existantes de la ville, pages chenilles existantes, **photos de la ville
   avec crédit et licence**.
2. Le dossier sourcé `maquettes/outils/derat-blocs/dossiers/<slug>.txt` : géographie, quartiers, bâti, transports,
   communes limitrophes, extraits Wikipédia. **Tout fait sur la ville vient de là ou de infos.py.**
3. **Faits autorisés sur les chenilles et sur l'entreprise : uniquement ceux de
   `maquettes/outils/refonte-familles/faits-chenilles.md`** (lis-le en entier ; chaque fait y est suivi de sa constante
   source, à mettre dans `sources` si tu le cites). La section 0 de ce fichier liste ce que le site affirme déjà sur
   l'entreprise (prix **dès 89 € TTC** pour un nid accessible, **149 € TTC** en hauteur à la perche, sur devis au-delà ;
   garantie 1 an ; retrait et destruction des nids, écopièges, pièges à phéromones, conseils et nichoirs ; équipement ;
   chantier réel de Versailles) : rien de plus. Jamais Bacillus thuringiensis comme méthode de l'entreprise. Pour le
   signalement, cite l'ARS Île-de-France et la mairie, pas de plateforme privée.
4. La surface de forêts de pins de la commune (IGN BD Forêt V2) est donnée par infos.py : cite-la telle quelle (source
   `IGN_BDFORET`), ou dis que l'IGN n'en recense pas. Ne déduis pas la présence de pins ou de chênes précis dans un
   quartier si le dossier ne la donne pas : parle alors des jardins, résidences, parcs, alignements et lisières en général,
   et des parcs nommés par infos.py (OpenStreetMap) ou le dossier.
5. Calendrier : utilise celui de l'ARS Île-de-France (période à risque de janvier à mai sous les pins, d'avril à juillet
   sous les chênes) ; le calendrier des interventions de l'entreprise est dans la section 0.

## Règles absolues
- **Original** : aucune phrase reprise de la page cafards de Créteil, d'une autre page refondue (toutes familles) ni de
  la page service chenilles. Pas de canevas où l'on change le nom : chaque section part de la ville (son bâti, ses quartiers,
  ses parcs, ses bois, ses lisières, ses jardins, ses écoles, ses résidences). Les titres (H2) aussi sont reformulés
  d'une ville à l'autre, mais gardent le mot-clé « chenilles processionnaires » (ou « chenilles ») + la ville, et le code postal là où le modèle l'a.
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
  ni « montant de », ni « pourtant de », ni « tant de », ni « important de », ni « distant de », ni « constant d’ »). Aucun autre prix que « dès 89 € TTC » (nid accessible) et « 149 € TTC » (en hauteur, à la perche) ; sinon « sur devis ».
- Mots-clés à placer naturellement : **urgence** (3 fois au moins), **traitement** (15 au moins), **société de lutte
  contre les chenilles processionnaires** (2 au moins), **exterminateur** (2 au moins, dont le titre de `cas`), et aussi « échenillage »,
  « retrait des nids », « élimination des nids ».
- FAQ : **20 questions écrites pour la ville**, dont au moins 8 propres à la ville (quartiers, type de logement, commerces,
  marchés, gare, cours d'eau, maisons anciennes, caves, jardins…), puis des générales sans redite. Ne reprends pas les
  questions de la page service chenilles (lib/faq-services.ts clé chenilles-processionnaires). Une question vers la
  fin : villes voisines avec liens `/chenilles-processionnaires/<voisine>` **réellement limitrophes** (dossier) et existantes, + la page
  département chenilles donnée (si elle existe) par infos.py.
- Liens : uniquement vers des pages listées par infos.py (pages de la ville, pages chenilles, page département si elle existe), le blog
  chenilles (`/blog/chenilles-processionnaires-cycle-dangers`, `/blog/chenilles-processionnaires-traitement-prevention`,
  `/blog/chenille-processionnaire-du-pin`, `/blog/chenille-processionnaire-du-chene`,
  `/blog/nid-processionnaire-du-chene-retrait-manuel`), `/services/chenilles-processionnaires`,
  `/tarifs/chenilles-processionnaires`, `/identifier-nuisible`.
  Varie les articles cités d'une ville
  à l'autre. Lie `/destruction-nid-frelon/<slug>` ou `/destruction-nid-guepes/<slug>` (si la page existe) seulement à propos des arbres et des jardins.
- Photos de quartier : 5 photos **différentes**, choisies dans la liste infos.py (jamais une photo « CRÉDIT INTROUVABLE »),
  avec un `alt` descriptif (tu peux reprendre l'alt d'origine) et une **légende écrite pour les chenilles**.
  Les 5 zones couvrent des secteurs réellement différents de la ville. S'il y a moins de 5 photos, signale-le.
- Petites communes pavillonnaires : adapte (jardins, haies, pins isolés, chênes de lisière, cours d'école, parcs) ; n'invente pas de grands ensembles qui n'existent pas.
- Longueur : 4 500 mots écrits au moins par ville, 3 800 pour une très petite commune.

## Contrôle (obligatoire, avant de rendre)
`python3 maquettes/outils/refonte-familles/verif.py chenilles <slug1> <slug2> <slug3>` : tout doit être **OK** (0 erreur),
recopie sous 10 %. Puis :
`/Users/khloe/.local/node-v22.23.3-darwin-arm64/bin/node maquettes/outils/refonte-familles/syntaxe.js lib/refonte-chenilles-villes`
qui doit afficher « syntaxe OK » (aucune chaîne entre apostrophes droites ne doit contenir de retour à la ligne).
Relis ensuite tous les titres et le texte (orthographe, accords, doublons, phrases bancales).
Ne lance **ni build, ni git, ni serveur**, ne touche à **aucun autre fichier** que tes `lib/refonte-chenilles-villes/<slug>.ts`
(pas même index.ts).

## Compte rendu
Pour chaque ville : nombre de mots, recopie, les 5 photos choisies, et tout fait du dossier que tu as écarté par prudence.
