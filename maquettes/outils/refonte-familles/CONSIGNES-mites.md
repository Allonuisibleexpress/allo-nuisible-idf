# Consignes : pages « Mites à [ville] » (25/12/2026)

Le propriétaire du site (Allo Nuisible IDF, désinsectisation et dératisation, base à Saint-Maurice, 94) veut une page
« mites » par ville, **mites alimentaires ET mites des vêtements**, originale pour chaque ville, longue, sourcée, utile.
**Page modèle : `lib/refonte-mites-villes/creteil.ts`. Lis-la en entier** : elle donne la structure exacte (type `RefontePun`,
`especes` et `blocs`), la longueur et le ton. **Tu n'en reprends aucune phrase**, seulement la structure des champs.

## Ce que tu produis
Un fichier par ville : `lib/refonte-mites-villes/<slug>.ts`, mêmes imports, mêmes champs, `maj: '2026-12-25'`, `faqComplete: true`,
`export default fiche`. Nombre d'éléments : `societe` 3 paragraphes ; `chiffres` 4 (dont 1 ou 2 de la ville) ; `quartiers` 5 zones
avec photo ; `especes` 4 ; `local` 4 paragraphes ; `intervention` 4 étapes ; `cas` 5 ; `quiPaie` 3 paragraphes ; `faq` 20 ;
`blocs` : essentiel 7 points, methodes 5, pourquoi 6, attente 5 + 5 + note, garantie 2 paragraphes, pros 4, prevention 5, urgence 2.
`especes` : 4 items dans cet ordre, `PH_PYRALE`, `PH_PLODIA`, `PH_TINEOLA`, `PH_DEGATS` (`{ ...PH_PYRALE, legende: '…' }`), **titres,
textes et légendes réécrits** pour chaque ville. N'importe que les constantes utilisées, et toutes celles que tu utilises.
Chaînes entre apostrophes droites `'…'`, apostrophes typographiques `’` dans le texte (jamais `\'`), sans retour à la ligne.
Gras `**…**`, liens `[texte](/chemin)`. `photoVille('<slug>', …)` avec le slug en toutes lettres.

## Données (rien d'autre)
1. `python3 maquettes/outils/refonte-familles/infos.py mites <slug>` : Insee, code postal, population, surface, densité, pages
   existantes de la ville, **photos avec crédit et licence**. Source : `const GEO = geo('<code>', '<nom>')`.
   La ligne « page département » de la famille : **absente, ne pas lier**.
2. Dossier sourcé `maquettes/outils/derat-blocs/dossiers/<slug>.txt` : quartiers, bâti, transports, communes limitrophes. **Tout fait sur
   la ville vient de là ou de infos.py.** S'il n'existe pas : lis les fichiers de la ville déjà en ligne
   (`grep -rl "<slug>" lib/refonte-punaises* lib/punaises-plus lib/refonte-cafards-villes lib/blocs-deratisation`) et n'utilise que leurs faits sourcés.
3. Faits sur les mites autorisés (constante de source dans `lib/refonte-mites-commun.ts`, à mettre dans `sources` si tu les cites) :
   - **Mite alimentaire** (pyrale des fruits secs, Plodia interpunctella) : ailes gris clair à la base, cuivrées au bout ; larve blanc sale à
     rosée, 12 à 14 mm ; une fois nourrie, elle quitte l'aliment et monte dans l'angle mur/plafond tisser son cocon ; papillon seulement si
     environ 20 °C, donc reproduction tout l'hiver en logement chauffé (`WIKI_PLODIA`). 100 à 300 œufs, éclos en 2 à 14 jours ; cycle de 30 à
     300 jours, typique 50 ; pièges à phéromones : mâles seulement (`WIKI_EN_PLODIA`). Cycle pouvant ne durer que 25 jours ; tuer les papillons
     ne règle rien, il faut trouver et détruire les aliments infestés ; aliments : fruits secs, lait en poudre, chocolat, farine, semoule, croquettes, graines
     pour oiseaux, préférence pour les farines grossières ; décorations en épis ou fleurs séchées ; plus on voit d'insectes, plus l'infestation est
     ancienne ; petit sac de graines : congélateur à −18 °C pendant 4 jours (`UKY_612`). Aussi : noix, légumineuses, cacao, café, pâtes, thé, épices (`WIKI_PLODIA`).
   - **Mite des vêtements** (Tineola bisselliella) : dorée, 7 à 10 mm, fuit la lumière, l'adulte ne mange pas (`WIKI_TINEOLA`) ; larves mieux vers 28 °C
     (`WIKI_TINEOLA`) ; larve blanc crème jusqu'à environ 1,3 cm ; mange laine, soie, fourrure, plumes, feutre, cuir ; 40 à 50 œufs ; un mois à deux ans ; tubes ou
     plaques de soie, crottes de la couleur du tissu, cols, revers, coutures ; attirée par la transpiration ; vêtements portés régulièrement rarement atteints ; bords et
     dessous des tapis ; sources : écharpe ou chapeau oublié, vieux tapis à la cave, nid d'oiseau abandonné ; lavage à chaud, nettoyage à sec, sèche-linge ; ne pas
     pulvériser vêtements ni literie ; cèdre rarement efficace (`UKY_609`).
   - Textiles : congélation d'au moins 2 semaines entre −18 et −20 °C, sac étanche (`EH_FROID`). Paradichlorobenzène interdit comme biocide dans l'UE depuis 2008
     (`WIKI_PDB`). Hygiène des denrées, règlement (CE) n° 852/2004 (`REG_852`).
   - Aucune des deux ne pique ; pas de maladie connue ; réactions allergiques possibles avec la mite des vêtements (`WIKI_TINEOLA`).
   - Anthrène : larve velue, mues, pas de soie, mêmes lainages.
   - Loi du 6 juillet 1989, article 6 (`LOI_89`) ; logement décent (`SP_DECENT`) ; désinsectisation des parties communes, charge récupérable (`CHARGES_F947`).
4. L'entreprise (faits confirmés, rien de plus) : base à Saint-Maurice ; 7j/7, soirs et week-ends sans majoration ; techniciens **Certibiocide** ; devis gratuit
   sur photo (WhatsApp) ou au 07 68 07 72 19 ; **dès 120 € TTC pour une pièce** (cuisine ou penderie), logement complet et professionnels « sur devis » ; garantie 1 an ;
   véhicule banalisé sur demande ; attestation pour bailleur, syndic ou contrôle d'hygiène. Toutes les méthodes : recherche du foyer, tri, aspiration, vapeur sèche, froid
   pour les textiles, insecticide ciblé dans les fentes (jamais sur aliments, vêtements, literie), pièges à phéromones (surveillance). Nouveau passage « si besoin »,
   jamais « inclus ». Ne parle **jamais** de chambre froide, ni d'un nombre de clients, ni d'un délai chiffré, ni de gratuité si rien n'est trouvé.

## Règles absolues
- **Original** : aucune phrase reprise de Créteil, d'une autre page du site ni de la page service. Pas de canevas où l'on change le nom : pars du bâti, des
  marchés, des commerces, des transports, des maisons, des caves, des greniers de CETTE ville. **Change aussi l'angle, l'ordre des idées, les titres (H2), les exemples et
  les questions d'une ville à l'autre**, même dans ton propre lot. Titres : mot-clé « mites » + la ville, code postal là où le modèle l'a.
- **Aucun fait inventé** : ni rue, ni commerce, ni marché, ni chantier (« nous avons traité tel immeuble »). Un exemple s'annonce « situation type » ou « imaginons ».
- **Habitudes des habitants** : jamais présentées comme un fait quand elles sont déduites du bâti ou du lieu (« on range en hauteur », « l'abri ferme d'octobre à avril »).
  Écris une possibilité : « si vous rangez… », « quand un abri reste fermé… ».
- **Cas** : aucune date, aucun étage précis, aucun détail qui ferait croire à un vrai chantier ; chaque cas reste au présent ou au conditionnel, annoncé comme type ou imaginé.
- Conseils pratiques : seulement les gestes prévus dans ces consignes.
- **Aucune société, aucun média, aucune personne nommés**, aucun concurrent évoqué. Crédits photo exceptés. Universités et organismes publics permis.
- Pas de tiret long « — » ni « – ». Pas d'emoji. Seul « − » (signe moins) pour les températures.
- **Mots interdits** (contrôlés) : naturel, non toxique, sans danger, inoffensif, sans risque, écologique, bio, « jour même », « 100 % », « prix ferme », « pas un euro de plus »,
  « éradication définitive », « passage(s) inclus », **souvent, la plupart, nombreux, beaucoup, fréquent, majorité, presque toujours, volontiers, et toute suite « tant d »**
  (« autant de », « important de », « pourtant de », « montant de »…). Aucun autre prix que 120 €.
- **Ne laisse jamais entendre qu'un produit du commerce suffit** (bombe, boules, sachets, pièges achetés) : le conseil de gestes (tri, lavage, bocaux) est permis.
- **Pas de coulisses** : jamais « nos sources ne le disent pas », « le dossier », « la fiche » ; dire « rien ne permet de l’affirmer ». Jamais de comparaison entre les mites et une guerre, des bombardements
  ou un drame qui a touché la ville. Chiffres de logement : la valeur Insee la plus récente (`maquettes/outils/punaises-plus/insee.json`). La garantie d’un an n’a aucune condition.
- Mots-clés à placer sans forcer : **urgence** (3 au moins), **traitement** (15 au moins), **société de désinsectisation** (2 au moins), **exterminateur** (2 au moins, dont le
  titre de `cas`), et « se débarrasser des mites », « traitement anti-mites », « élimination ».
- Photos : jamais de cimetière, de mémorial, de lieu de culte ni de lieu portant le nom d'une victime (par exemple jardin-ilan-halimi.jpg à Bagneux).
- Exception : jamais « exterminateur » sur une page de Drancy (lieu d'internement et de déportation) ; écrire « technicien ».
- FAQ : **20 questions écrites pour la ville**, 8 au moins propres à elle, réparties entre mites alimentaires et mites des vêtements, puis des générales sans redite. Vers la fin, une
  question sur les communes voisines avec liens `/mites/<voisine>` **réellement limitrophes** : la liste donnée par infos.py, et aucune autre.
- Liens permis : pages de la ville listées par infos.py (dont `/anthrenes/<slug>` si elle existe), pages `/mites/`, `/services/mites`, `/tarifs/mites`, `/identifier-nuisible`,
  `/professionnels`, et le blog : `/blog/mites-alimentaires-ou-mites-des-vetements-difference`, `/blog/mites-alimentaires-cuisine`,
  `/blog/mites-vetements-origine-traitement-prevention`, `/blog/anthrenes-origine-traitement`, `/blog/nuisibles-location-copropriete-qui-paie`.
- Photos : 5 **différentes** par ville, choisies dans infos.py (jamais « CRÉDIT INTROUVABLE »), légende écrite pour les mites et cohérente avec l'image.
- Longueur : 4 500 mots au moins par ville (3 800 pour une très petite commune).

## Contrôle (obligatoire, avant de rendre)
1. `python3 maquettes/outils/refonte-familles/verif.py mites <slug1> <slug2> …` : tout **OK**, recopie sous 10 % (vise moins de 6 %).
2. `/Users/khloe/.local/node-v22.23.3-darwin-arm64/bin/node maquettes/outils/refonte-familles/syntaxe.js lib/refonte-mites-villes` : « syntaxe OK ».
3. `PATH=~/.local/node/bin:$PATH npx tsc --noEmit -p . 2>&1 | grep refonte-mites-villes` : aucune ligne sur tes fichiers.
Relis ensuite titres et texte (orthographe, accords, phrases bancales).
Ne lance **ni build, ni git, ni serveur**, ne touche à **aucun autre fichier** que tes `lib/refonte-mites-villes/<slug>.ts` (pas même index.ts). Pas de sous-agent.

## Compte rendu (court)
Par ville : nombre de mots, recopie, et tout fait du dossier écarté par prudence.
