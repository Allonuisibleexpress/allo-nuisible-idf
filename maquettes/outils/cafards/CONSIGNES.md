# Consignes : pages « Cafards à [ville] » refondues (18/12/2026)

Le propriétaire du site (Allo Nuisible IDF, société de désinsectisation basée à Saint-Maurice, 94) veut que chaque page
cafards soit meilleure que celles des concurrents : beaucoup de contenu, **original pour chaque ville**, sourcé, utile.
La page modèle validée est **Créteil** : entrée `creteil` dans `lib/refonte-cafards.ts`. Lis-la en entier avant d'écrire.

## Ce que tu produis
Un fichier par ville : `lib/refonte-cafards-villes/<slug>.ts`, même structure que l'entrée Créteil (type `RefontePun`,
avec `especes` et `blocs`). Squelette :

```ts
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94081', 'Vitry-sur-Seine')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: '…',
  societe: { titre: 'Société de désinsectisation à Vitry-sur-Seine (94400) : …', paras: [3 paragraphes] },
  chiffres: [4 × { valeur, texte, source }],          // dont 1 ou 2 chiffres de la ville (geo.api, Wikipédia)
  quartiers: { titre, intro, zones: [5 × { nom, texte, photo: photoVille('vitry-sur-seine', 'fichier.jpg', alt, legende, credit, licence, 'https://commons.wikimedia.org/wiki/File:…') }] },
  especes: { titre, intro, items: [4 × { nom, texte, photo: { ...PH_GERMANIQUE, legende: '…' } }] }, // germanique, orientale, oothèque, jeunes, dans cet ordre
  local: { titre, paras: [4 paragraphes] },
  intervention: { titre: 'Traitement des cafards à … (CP) : …', etapes: [4 × { t, x }] },
  cas: { titre: 'Exterminateur de cafards à … (CP) : …', cas: [5 × { t, x }] },
  quiPaie: { titre, paras: [3 paragraphes] },
  faq: [20 × { q, a }],
  faqComplete: true,
  sources: [GEO, wiki('Vitry-sur-Seine', '…'), …],
  blocs: { essentiel: { titre, points: [7] }, barometre, interventionNote, methodes: { titre, intro, items: [5] },
           pourquoi: { titre, items: [6] }, attente: { titre, faire: [5], eviter: [5], note }, tarifsIntro,
           garantie: { titre, paras: [2] }, pros: { titre, intro, items: [4] }, prevention: { titre, items: [5] },
           urgence: { titre, paras: [2] }, mairieNote },
}
export default fiche
```
Écris `photoVille('<slug>', …)` avec le slug **en toutes lettres** (le contrôle le lit). Chaînes entre apostrophes droites
`'…'`, apostrophes typographiques `’` dans le texte (jamais `\'`). Gras `**…**`, liens `[texte](/chemin)`.

## Données (rien d'autre)
1. `python3 maquettes/outils/cafards/infos_caf.py <slug>` (depuis la racine du projet) : code Insee, population, surface,
   densité, pages existantes de la ville, pages cafards existantes, **photos de la ville avec crédit et licence**.
2. Le dossier sourcé `maquettes/outils/derat-blocs/dossiers/<slug>.txt` : géographie, quartiers, bâti, transports,
   communes limitrophes, extraits Wikipédia. **Tout fait sur la ville vient de là ou de infos_caf.**
3. Faits sur les cafards autorisés (sources déjà dans le fichier commun) :
   - Blatte germanique : 13 à 16 mm, brun clair, deux bandes sombres derrière la tête, vit à l'intérieur (cuisine, salle de bains, électroménager) ; oothèque d'environ 6 mm, une trentaine d'œufs (18 à 50), portée par la femelle presque jusqu'à l'éclosion, incubation d'environ 30 jours ; jeunes d'environ 3 mm, sombres, sans ailes ; plus de 30 000 descendants possibles en un an pour une femelle (UC IPM) ; sous 15 °C les nymphes ne deviennent plus adultes (université Rutgers, source `RUTGERS_1322`, à ajouter dans `sources` et à importer si tu cites ce fait) ; allergènes pouvant aggraver l'asthme (Wikipédia). Sources : `WIKI_GERMANIQUE`, `UC_IPM`.
   - Blatte orientale : 18 à 29 mm, marron foncé à noire, luisante, lente, ne vole pas ; caves, égouts, canalisations ; oothèque de 12 à 18 œufs déposée près de la nourriture. Source : `WIKI_ORIENTALE`.
   - Gel appât : meilleurs résultats que les pulvérisations, 7 jours ou plus avant une baisse nette (UC IPM). Bombes et fumigènes : dispersent les blattes, contaminent le gel.
   - Loi du 6 juillet 1989, article 6 : logement exempt de toute infestation d'espèces nuisibles et parasites (`LOI_89_CAF`). Désinsectisation des parties communes = charge récupérable (`CHARGES_F947`). Règlement (CE) 852/2004 : les exploitants alimentaires doivent avoir des procédures de lutte contre les nuisibles (`HYGIENE_852`).
4. L'entreprise (faits confirmés, rien de plus) : base à Saint-Maurice, 7j/7 soirs et week-ends au même tarif, techniciens Certibiocide, devis gratuit sur photo (WhatsApp) ou au 07 68 07 72 19, **dès 120 € TTC pour un T1 ou un T2**, garantie 1 an, attestation pour bailleur, syndic, contrôle d'hygiène. Méthodes : gel appât, insecticide professionnel en pulvérisation ciblée, vapeur sèche, colmatage. Retour de contrôle « selon ce que prévoit le devis » (ne pas écrire que le second passage est compris dans les 120 €).

## Règles absolues
- **Original** : n'écris aucune phrase reprise de Créteil ni d'une autre ville. Pas de canevas où l'on change le nom :
  chaque section part de la ville (son bâti, ses quartiers, ses commerces, ses transports, son fleuve ou ses bois).
  Les titres (H2) aussi sont reformulés, mais gardent le mot-clé « cafards » + la ville, et le code postal là où le modèle l'a.
- **Aucun fait inventé** : pas de chiffre, de nom de résidence, de rue, de commerce ou d'événement absent du dossier.
  Pas de chantier fictif (« nous avons traité tel immeuble »). Pas de nombre de clients, pas de délai chiffré.
  Si un fait du dossier est douteux ou « à sourcer », ne l'utilise pas.
- **Aucune société, aucun média, aucune personne nommés** (concurrent, fournisseur, bailleur social nommé, journal…).
  Les crédits photo Wikimedia sont la seule exception. Les universités et organismes publics sont permis comme sources.
- Pas de tiret long « — » : virgules, deux-points ou parenthèses. Pas d'emoji.
- Jamais : « naturel », « non toxique », « sans danger », « inoffensif », « sans risque », « écologique », « bio »,
  « jour même », « 100 % », « tenue de ville ». Aucun autre prix que « dès 120 € TTC » (T1 ou T2) ; sinon « sur devis ».
- Mots-clés à placer naturellement : **urgence** (3 fois au moins), **traitement** (15 au moins), **société de
  désinsectisation** (2 au moins), **exterminateur** (2 au moins, dont le titre de `cas`).
- FAQ : **20 questions écrites pour la ville**, dont au moins 8 propres à la ville (quartiers, type de logement, commerces,
  marchés, gare, cours d'eau, maisons anciennes…), puis des générales sans redite. La 19e environ : villes voisines
  avec liens `/cafards/<voisine>` **réellement limitrophes** (dossier) et existantes, + `/cafards/val-de-marne`.
- Liens : uniquement vers des pages listées par infos_caf (pages de la ville, pages cafards), le blog cafards
  (`/blog/cycle-de-vie-cafard`, `/blog/petit-cafard-marron-clair`, `/blog/cafard-noir-maison`,
  `/blog/cafards-appartement-causes-solutions`, `/blog/cafards-salle-de-bain-canalisations`,
  `/blog/oeufs-de-cafards-ootheques-reconnaitre`, `/blog/bebe-cafard-reconnaitre`, `/blog/gel-anti-cafard-ne-marche-pas`,
  `/blog/fumigene-anti-cafard`, `/blog/cafard-dans-la-chambre`, `/blog/insectes-qui-ressemblent-aux-cafards`,
  `/blog/cafards-remedes-maison-acide-borique-bicarbonate`, `/blog/restaurant-plan-lutte-nuisibles`,
  `/blog/nuisibles-location-copropriete-qui-paie`), `/services/cafards-blattes`, `/tarifs/cafards`, `/cafards/val-de-marne`.
  Varie les articles cités d'une ville à l'autre.
- Photos de quartier : 5 photos **différentes**, choisies dans la liste infos_caf (jamais une photo « CRÉDIT INTROUVABLE »),
  avec un `alt` descriptif (tu peux reprendre l'alt d'origine) et une **légende écrite pour les cafards**.
  Les 5 zones couvrent des secteurs réellement différents de la ville.
- Petites communes pavillonnaires : adapte (maisons, caves, sous-sols, vides sanitaires, commerces du bourg,
  blatte orientale plus présente) ; n'invente pas de grands ensembles qui n'existent pas.
- Longueur : 4 500 mots écrits au moins par ville (Créteil : 4 860), 3 800 pour une très petite commune.

## Contrôle (obligatoire, avant de rendre)
`python3 maquettes/outils/cafards/verif_caf.py <slug1> <slug2> <slug3>` : tout doit être **OK** (0 erreur), recopie
sous 10 %. Relis ensuite tous les titres et le texte (orthographe, accords, doublons, phrases bancales).
Ne lance **ni build, ni git, ni serveur**, ne touche à **aucun autre fichier** que tes `lib/refonte-cafards-villes/<slug>.ts`.

## Compte rendu
Pour chaque ville : nombre de mots, recopie, les 5 photos choisies, et tout fait du dossier que tu as écarté par prudence.

## Contrôle de syntaxe obligatoire
Une chaîne coupée par un retour à la ligne casse la construction du site entier. Après verif_caf, lance aussi :
`/Users/khloe/.local/node-v22.23.3-darwin-arm64/bin/node maquettes/outils/cafards/syntaxe.js`
Il doit afficher « syntaxe OK ». Aucune chaîne entre apostrophes droites ne doit contenir de retour à la ligne.

# Mise à jour du 23/12/2026 (prioritaire sur ce qui précède)
- `maj: '2026-12-23'`. Une ville sans fichier dans `lib/refonte-cafards-villes/` est à écrire ; ne touche jamais au fichier d'une autre ville.
- infos_caf.py donne désormais les **tableaux Insee RP 2023** (logements, période de construction, pièces, statut, ménages, emménagement, hôtels)
  avec la source toute prête à ajouter dans `sources`. Appuie-toi dessus : 2 des 4 `chiffres` et plusieurs phrases du texte doivent
  venir de là (valeur exacte, ou « près de » avec le chiffre exact à côté, aucun calcul approximatif). Un chiffre Insee mesure le
  logement, jamais les cafards : ne pas laisser croire l'inverse.
- **Longueur : 5 000 mots écrits au moins** (4 500 pour une commune de moins de 6 000 habitants), sans remplissage.
- **Mots interdits en plus** (contrôlés) : souvent, la plupart, nombreux/nombreuse, beaucoup, fréquent/fréquemment, majorité, presque toujours,
  volontiers, prix ferme, « – », et la suite de lettres « tant d » (donc ni « autant de », « pourtant d », « montant de »,
  « important de », « constant d », « distant de », « restant de »). Le contrôle cherche les lettres, pas les mots.
- **Exemples** : toute situation inventée se lit comme un exemple (« situation type », « exemple type », « imaginons »), dans le titre
  ou l'introduction du bloc ; jamais comme un vrai client ou un vrai dossier.
- **Prestations confirmées** : logements, hôtels, restaurants et commerces, bureaux, foyers, Ehpad, péniches habitées. Rien pour les cliniques,
  hôpitaux, véhicules, caravanes, bateaux de plaisance.
- **Conseils juridiques** : prudents. Le bailleur doit un logement exempt de nuisibles (loi de 1989, art. 6) ; ne dis jamais au locataire de payer puis
  d'envoyer la facture, ni de suspendre son loyer ; conseille l'écrit daté, puis l'ADIL ou le conciliateur, qui aide sans trancher.
- Réponses « Oui » / « Non » : vérifie que la première phrase répond vraiment à la question posée et qu'elle est exacte.
- **Paris** : les pages sont par arrondissement (`paris-12` : « Paris 12e », « (75012) », « le 12e »). Le titre de la source geo est
  `geo('75112', 'Paris 12e arrondissement')`. Page département : `/cafards/paris` (et non val-de-marne). Voisines : arrondissements ou communes
  réellement limitrophes et existants. Bailleurs sociaux, marques, magasins et restaurants jamais nommés ; monuments, rues, marchés, gares : oui, s'ils sont dans le dossier.
- Hors 94 : lien vers la page de **son** département (`/cafards/essonne`, `/cafards/yvelines`, `/cafards/seine-et-marne`, `/cafards/seine-saint-denis`), jamais `/cafards/val-de-marne`.
- Tout script temporaire porte le slug d'une de tes villes dans son nom, et reste dans le dossier temporaire.
- Compte rendu : 6 lignes au plus.
- **Bâti d'un lieu précis** : n'affirme rien qui ne soit ni dans le dossier ni dans l'Insee, même plausible (entresol, atelier redécoupé, cave commune…). Écris-le comme une vérification (« nous regardons si… », « quand une cuisine a été déplacée… »), légendes de photos comprises.
- N'écris pas non plus que l'entreprise **ne fait pas** telle prestation (plaisance, véhicules, cliniques…) : on n'en parle simplement pas.
- `tarifsIntro` s'affiche tel quel : pas de `**gras**` ni de lien dans ce champ.
