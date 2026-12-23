# Consignes : compléments des pages « Punaises de lit à [ville] » (23/12/2026)

Le propriétaire (Allo Nuisible IDF, désinsectisation, base à Saint-Maurice 94) veut les pages les plus complètes et les plus
originales d'Île-de-France. Chaque page a déjà un texte propre ; tu écris un **complément de 3 200 à 3 700 mots** par ville,
100 % écrit pour elle, qui s'ajoute à la page sans rien répéter.

**Page modèle : `lib/punaises-plus/meaux.ts`** (niveau, ton et mise en forme attendus). Lis-la en entier, puis n'en reprends
aucune phrase, aucune image (pépin de pomme, carte de fidélité, « servez-vous »…) ni aucun plan : trouve les tiens.

## Ce que tu produis : `lib/punaises-plus/<slug>.ts`
```ts
import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77284',
  signes: { titre: '…', intro: '…', items: [
    '…', // 6 légendes dans cet ordre : adulte, larves, œufs, taches noires, piqûres, foyer
  ] },
  chiffres: { titre: '…', intro: '…', lignes: [
      { i: 'Appartements', v: '80,0 % des logements', x: '…' },   // 8 à 10 lignes
    ], note: '…',
  },
  logements: { titre: '…', intro: '…', lignes: [
      { l: 'Studio meublé près de la gare', risque: '…', methode: '…', preparer: '…' },   // 5 ou 6 lignes
    ], fin: '…',
  },
  guide: { titre: '…', intro: '…', blocs: [
      { t: '…', paras: ['…', '…'] },   // 6 ou 7 blocs, 220 à 280 mots chacun (2 ou 3 paragraphes)
    ],
  },
  calendrier: { titre: '…', intro: '…', etapes: [ { t: '…', x: '…' } ] },   // 6 étapes
  choisir: { titre: '…', intro: '…', criteres: [ { t: '…', x: '…' } ] },    // 6 critères
  faq: [ { q: '…', a: '…' } ],   // 6 questions, réponses de 50 à 80 mots
}
export default plus
```
Garde exactement cette mise en forme : champs de premier niveau indentés de 2 espaces, chaque section refermée par
`  },` (2 espaces) seul sur sa ligne (`  ],` pour faq), objets commençant par `{ i:`, `{ l:`, `{ t:`, `{ q:`. Chaînes entre
apostrophes droites, apostrophes typographiques `’` dans le texte, jamais de retour à la ligne dans une chaîne.
Gras `**…**` avec mesure ; liens internes `[texte](/chemin)`.

Repères de longueur : signes 200 mots, chiffres 480, logements 380, guide 1 600, calendrier 250, choisir 300, faq 450.

## Le contenu de chaque section
- **signes** : où l'on trouve ces traces dans les logements de cette ville (parquet ancien, sommier de studio meublé, tête de
  lit en chambre d'enfant, plinthe d'immeuble des années 1970…). Une phrase ou deux par photo, concrète.
- **chiffres** : 8 à 10 chiffres Insee de la commune (infos.py) choisis pour ce qu'ils disent de l'exposition aux punaises :
  appartements ou maisons, locataires, emménagés depuis moins de 2 ans, ancienneté moyenne, studios et deux-pièces, période
  de construction, personnes seules, logements vacants, 15 à 24 ans, hôtels et chambres… Choisis ceux qui caractérisent la
  ville et varie la sélection et l'ordre d'une ville à l'autre. La colonne `x` : une phrase utile, propre à la ville.
- **logements** : un tableau de situations réellement présentes dans la ville, avec le traitement adapté.
- **guide** : le cœur. Angles à choisir selon la ville : emménager ou déménager ici ; acheter ou récupérer un meuble ;
  l'immeuble et ses voisins (gaines, cage d'escalier, qui prévenir) ; trajets et valises ; l'hôtel, la location meublée,
  la résidence étudiante ; la maison et la chambre d'amis ; la famille, la garde alternée ; les personnes âgées ; l'école ;
  la copropriété ancienne ou le grand ensemble. Pars des quartiers et du bâti réels. Pas deux villes avec les mêmes angles
  dans le même ordre ni les mêmes titres.
- **calendrier** : de l'appel jusqu'à la fin de la garantie, raconté pour un logement type de la ville.
- **choisir** : quelle entreprise choisir à [ville] : 6 points vérifiables par le client (devis écrit, Certibiocide, second
  passage compris, méthode expliquée, garantie écrite, attestation, préparation claire, prix annoncé avant de venir…).
  Aucun concurrent évoqué, même sans nom, aucun dénigrement.
- **faq** : 6 questions que l'on tape vraiment, sur un angle absent de la page actuelle. Réponse directe dans la 1re phrase.

## Données (rien d'autre)
1. `python3 maquettes/outils/punaises-plus/infos.py <slug>` : tableaux Insee, page actuelle complète, liens permis.
   Les faits locaux (quartiers, bâti, transports) viennent de la page actuelle ou du dossier
   `maquettes/outils/derat-blocs/dossiers/<slug>.txt`. **Aucun autre fait local, aucun calcul approximatif** : cite la valeur
   exacte de l'Insee (ou « près de », « plus de » avec le chiffre exact à côté). RP 2023 pour le logement, 1er janvier 2026
   pour les hôtels. N'écris jamais qu'un chiffre Insee mesure les punaises : il mesure le logement.
2. Biologie et protocole (admis partout) : adulte 5 à 7 mm, larves 1,5 à 4,5 mm, 5 stades avant l'âge adulte ; œufs 1 mm, 200 à 500 par femelle,
   éclosion en 7 à 15 jours ; un mois environ de l'œuf à l'adulte entre 21 et 27 °C ; sort la nuit ; un adulte peut
   jeûner plusieurs mois ; ne transmet pas de maladie connue (Anses) ; facteurs de risque Anses : voyages, meubles d'occasion, logement partagé, location ; 11 % des
   ménages français infestés entre 2017 et 2022 (Anses) ; lavage à 60 °C ; congélateur à −20 °C pendant 72 h au moins.
3. L'entreprise (rien de plus) : cryogénie (neige carbonique à environ −78 °C), vapeur sèche, insecticide professionnel par
   technicien Certibiocide, ou protocole mixte ; **2 passages compris**, à 10 à 15 jours d'intervalle ; **dès 290 € TTC**
   pour un studio ou un T1, le reste « sur devis » ; devis gratuit sur photo WhatsApp ou au 07 68 07 72 19 ; prix annoncé avant de
   venir ; 7j/7, soirs et week-ends sans majoration ; garantie 1 an ; attestation ; véhicule discret sur demande ;
   détection canine possible sur devis. Locataire : le propriétaire doit un logement exempt de nuisibles (loi du 6 juillet
   1989, article 6), info au 0806 706 806. Pas de délai chiffré, pas de nombre de clients.

## Règles absolues
- **Originalité** : recopie contrôlée mot à mot contre toutes les villes et contre la page actuelle (6 % au plus). Pas de
  canevas où l'on change le nom. Varie l'attaque des phrases, les titres, les exemples.
- Écriture simple, vivante, phrases courtes à moyennes, tutoiement interdit. Chaque phrase doit apprendre quelque chose.
- Pas de tiret long « — » ni « – ». Pas d'emoji. Pas de chantier inventé : écris « situation type », « prenons un T3 ».
- **Mots interdits** : naturel, non toxique, sans danger, inoffensif, sans risque, écologique, bio, « jour même », « 100 % »,
  « tenue de ville », « prix ferme », « éradication définitive », « passage(s) inclus » (dire « deux passages compris »),
  souvent, la plupart, nombreux/nombreuse, beaucoup, fréquent/fréquemment, majorité, presque toujours, volontiers, et la suite
  de lettres « tant d » (donc ni « autant de », « pourtant d », « montant de », « important de », « constant d », « distant de », « restant de »).
- Aucune entreprise, bailleur, média ni personne nommés. Aucun autre prix que 290 €.
- Mots-clés à placer sans forcer : traitement des punaises de lit (4 fois au moins), société de désinsectisation (1 ou 2),
  exterminateur (1), urgence (1 ou 2), + le nom de la ville dans les titres.
- Liens : 6 à 12 par ville, seulement ceux d'infos.py ; varie les articles.
- `titre` de chaque section : contient « punaises de lit » ou « punaises » et la ville, différent des titres de la page.

## Contrôle (obligatoire)
`python3 maquettes/outils/punaises-plus/verif.py <slug …>` : tout **OK**. Puis
`/Users/khloe/.local/node-v22.23.3-darwin-arm64/bin/node maquettes/outils/refonte-familles/syntaxe.js lib/punaises-plus`.
Si un nombre exact et sourcé est refusé, reformule sans ce nombre. Relis ensuite chaque texte (accords, sens, répétitions).
Ne lance ni build, ni git, ni serveur, ne touche à aucun autre fichier.
Compte rendu en 5 lignes au plus : villes, mots, recopie, doute éventuel.

## Travail à plusieurs (23/12)
- Tout script temporaire porte le slug d'une de tes villes dans son nom (le dossier temporaire est partagé).
- Le numéro officiel 0806 706 806 est admis par le contrôle.
- Si infos.py signale une fiche Insee absente : ne rédige pas cette ville, signale-la.
- Les fichiers déjà écrits dans lib/punaises-plus sont des exemples de niveau, jamais une source de phrases.
- Un exemple inventé doit se lire comme un exemple : « exemple type », « situation type » ou « imaginons » dans le titre ou l'introduction du bloc. Jamais présenté comme un vrai client ni un vrai dossier (« journal d'un traitement », « l'histoire de… »).
- Prestations : n'attribue à l'entreprise que ce qui figure dans ces consignes ou sur la page (logements, hôtels, bureaux, foyers). Péniches habitées : oui, confirmé par le gérant le 23/12 (froid et vapeur, comme un logement). Pas de traitement de bateau de plaisance, de caravane, de camping-car, de véhicule ni d'établissement de soins : au plus un conseil de contrôle au lecteur.
- Vise 3 300 mots : 3 200 est un minimum, pas une cible.
