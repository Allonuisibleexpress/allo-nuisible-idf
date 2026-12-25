// Mites au Perreux-sur-Marne (25/12/2026). Angle : les textiles de famille en premier (tapis, fourrures, literie), la cuisine ensuite.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/le-perreux-sur-marne.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94058', 'Le Perreux-sur-Marne')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un tapis d’Orient, un col de fourrure, un édredon hérité : les maisons du Perreux-sur-Marne gardent de belles matières, et les mites des vêtements ont bon goût. Avant de jeter ou de vaporiser, faites examiner la pièce. Nous sauvons ce qui peut l’être, et nous traitons aussi les mites de la cuisine.',
  societe: {
    titre: 'Société de désinsectisation au Perreux-sur-Marne (94170) : sauver la laine, chasser les mites',
    paras: [
      'Le Perreux est une ville de villas et de pavillons, née à la fin du XIXe siècle avec le chemin de fer. **29,1 % de ses logements** sont encore des maisons (Wikipédia). On y trouve des escaliers à tapis, des chambres d’amis, des armoires transmises avec leur contenu. Pour la **mite des vêtements**, c’est une réserve inespérée : elle vit de **laine, de soie, de plumes, de feutre, de fourrure et de cuir**, pourvu que personne ne la dérange.',
      'Notre métier ne consiste pas à tout passer au produit. Une **société de désinsectisation** sérieuse commence par trier : ce qui est intact, ce qui est atteint mais récupérable, ce qui est perdu. Vient ensuite le traitement de la pièce, car un manteau sauvé puis rendu à une armoire infestée ne tient pas longtemps. Chaque matière a son protocole, et nous vous l’expliquons avant de toucher à quoi que ce soit.',
      'La **mite alimentaire** existe ici comme partout, et la seconde moitié de cette page lui fait une place : elle demande une autre enquête, dans les paquets et non dans les plis. Nos techniciens **Certibiocide** arrivent de **Saint-Maurice**, tous les jours, sans majoration de week-end. Deux pages voisines peuvent vous servir : [anthrènes au Perreux-sur-Marne](/anthrenes/le-perreux-sur-marne), autre mangeur de laine, et [acariens au Perreux-sur-Marne](/acariens/le-perreux-sur-marne), pour la literie.',
    ],
  },
  chiffres: [
    { valeur: '35 260', texte: 'Perreuxiens sur 3,96 km² : une petite commune, dense, où villas et copropriétés se touchent.', source: GEO },
    { valeur: '1,3 cm', texte: 'la taille maximale, environ, d’une larve de mite des vêtements : assez pour ruiner un col, trop peu pour qu’on la remarque.', source: UKY_609 },
    { valeur: '−18 à −20 °C', texte: 'la plage de froid à maintenir deux semaines ou plus pour traiter un textile sans produit.', source: EH_FROID },
    { valeur: '20 °C', texte: 'le seuil approximatif à partir duquel la mite alimentaire donne des papillons, donc toute l’année dans une cuisine chauffée.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Villas, copropriétés, quais : les textiles que les mites trouvent au Perreux',
    intro: 'D’un secteur à l’autre, ce ne sont pas les mêmes matières qui dorment dans les armoires. Voici ce que nous regardons en priorité, de la maison bourgeoise à l’appartement près de la gare.',
    zones: [
      {
        nom: 'Le Parc du Perreux : tapis et tentures',
        texte: 'Bâti sur le domaine de l’ancien château, le **Parc** regroupe une centaine de pavillons. De grandes pièces, donc de grands tapis, et des meubles lourds posés dessus une fois pour toutes. Les larves aiment cette ombre permanente : elles rongent **le bord et le revers**, sous la commode ou derrière le piano. Nous proposons de soulever ce qui ne l’a pas été depuis longtemps, à deux, avec précaution.',
        photo: photoVille('le-perreux-sur-marne', 'avenue-du-chateau.jpg', 'Grilles et arbres de l’avenue du Château, dans le Parc du Perreux', 'L’**avenue du Château** : dans les grandes maisons, le tapis sous le meuble lourd est le premier à vérifier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Ch%C3%A2teau_-_Le_Perreux-sur-Marne_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'Les villas Art nouveau : fourrures et chapeaux',
        texte: 'La ville conserve plusieurs façades **Art nouveau**, et un grenier de maison ancienne peut contenir une époque entière dans quelques cartons. Étoles, manchons, feutres, robes de soie : tout ce qui se portait vers 1900 plaît à une larve de mite. Ces pièces ne supportent ni la vapeur ni un lavage improvisé. Nous les orientons vers le **froid**, puis nous traitons le grenier qui les abritait.',
        photo: photoVille('le-perreux-sur-marne', 'villa-art-nouveau.jpg', 'Décor Art nouveau sur la façade d’une villa du Perreux', 'Une **villa Art nouveau** : au grenier, les fourrures et les feutres anciens sont des mets de choix pour les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Jacques_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-20_-_3.jpg'),
      },
      {
        nom: 'Le quai de Champagne : couvertures et literie',
        texte: 'Face à la Marne, une grande maison peut avoir une chambre d’amis, une véranda, un studio au fond du jardin. On y laisse des plaids, des **édredons de plumes**, des coussins, pour l’été ou pour les invités. Entre deux visites, le calme est complet. C’est dans ces pièces à usage rare que nous cherchons quand le reste de la maison ne montre rien.',
        photo: photoVille('le-perreux-sur-marne', 'maison-quai-de-champagne.jpg', 'Une demeure ancienne et sa grille sur le quai de Champagne', 'Le **quai de Champagne** : une chambre d’amis peu ouverte est un abri tranquille pour les mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_31_quai_Champagne_-_Le_Perreux-sur-Marne_(FR94)_-_2020-08-25_-_2.jpg'),
      },
      {
        nom: 'Le centre et la gare : penderies d’appartement',
        texte: '**70 % des logements** du Perreux sont des appartements. Près de la mairie et de la gare **Nogent-Le Perreux**, le dressing est petit, les manteaux se serrent, et rien ne circule entre les cintres. Un costume de laine porté trois fois par an se fait ronger au revers sans que personne s’en aperçoive. Dans ces penderies, nous sortons tout, nous examinons pièce par pièce et nous traitons le meuble vide.',
        photo: photoVille('le-perreux-sur-marne', 'hotel-de-ville.jpg', 'L’hôtel de ville du Perreux-sur-Marne au bout de son allée d’ifs', 'Autour de l’**hôtel de ville**, dans les appartements, une penderie trop serrée cache longtemps les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-21_-_1.jpg'),
      },
      {
        nom: 'Les anciennes halles et les commerces : le tour de la cuisine',
        texte: 'Les **anciennes halles** de brique rappellent le marché d’autrefois. Noix, farine, épices, chocolat : la **mite alimentaire** voyage dans ces achats, sans que la qualité du commerce soit en cause. Dans une cuisine de villa, l’office et l’arrière-cuisine doublent le nombre de placards à ouvrir. Nous les inspectons tous avant le traitement, y compris celui des moules à gâteau.',
        photo: photoVille('le-perreux-sur-marne', 'anciennes-halles.jpg', 'Les anciennes halles du marché, en brique et tuiles, au Perreux', 'Les **anciennes halles** : un seul sachet de noix infesté peut apporter des mites alimentaires dans une cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Anciennes_Halles_March%C3%A9_-_Le_Perreux-sur-Marne_(FR94)_-_2021-03-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mite du garde-manger, mite de la garde-robe : les planches d’identification du Perreux',
    intro: 'Avant de décrocher les rideaux ou de vider l’office, comparez. Les deux premières images concernent la cuisine, les deux suivantes la chambre et le salon.',
    items: [
      {
        nom: 'Planche 1 : la pyrale posée',
        texte: 'Une mantille grise sur les épaules, une traîne **bronze** : la mite alimentaire se reconnaît à ce contraste. Dans une maison ancienne, on la prend pour un éclat de peinture sur une boiserie. Cherchez-la près de l’office et du cellier. Ses chenilles apprécient les **farines grossières**, les fruits à coque et le chocolat, qu’elles recouvrent d’un voile de soie.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : si elle vole à la cuisine, vos lainages n’ont rien à craindre d’elle.' },
      },
      {
        nom: 'Planche 2 : la pyrale morte',
        texte: 'Trouvée dans un bocal que l’on croyait fermé ou au fond d’un tiroir à épices, elle a perdu son éclat mais pas son **dessin en deux parties**. Un sujet mort dit que le lieu convenait à ses petits. Ouvrez donc ce qui l’entoure : une larve claire, **de 12 à 14 mm**, parfois rosée, y poursuit peut-être son repas.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale des fruits secs** desséchée : l’étagère où elle repose est à fouiller en priorité.' },
      },
      {
        nom: 'Planche 3 : la teigne dorée des lainages',
        texte: 'Un trait d’or de **7 à 10 mm**, sans la moindre tache. Dérangée, elle court se mettre à couvert dans un pli. Les adultes n’ont pas d’appétit ; en revanche, chaque femelle confie **40 à 50 œufs** à une étoffe. On la croise en ouvrant une malle, en roulant un tapis, en secouant une étole. Une seule suffit à justifier l’inventaire des lainages.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : son corps doré se confond avec la laine et la soie anciennes.' },
      },
      {
        nom: 'Planche 4 : la signature sur l’étoffe',
        texte: 'Des plages rases sur un tapis, un col grignoté, un feutre percé. Tout près, de la **soie en tube ou en nappe** et des grains de la nuance exacte du tissu. Sur une fourrure, le poil se détache par touffes. L’**anthrène** laisse des trous comparables, mais aussi des mues hérissées et jamais de soie : c’est le détail à photographier de près.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : fibres coupées, crottes assorties au tissu, la larve n’est jamais très loin.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les belles matières attirent les mites dans les maisons perreuxiennes',
    paras: [
      'Une larve de mite ne choisit pas une étoffe pour son prix. Elle choisit ce qui est **d’origine animale, un peu sali et immobile**. Un vêtement de travail lavé chaque semaine n’a rien pour lui plaire. Une robe de cérémonie portée une soirée, rangée avec une trace de parfum et de sueur, a tout. C’est pourquoi les pièces auxquelles on tient le plus, donc que l’on sort le moins, sont aussi les plus exposées.',
      'Les maisons du Perreux ont de la place, et la place conserve. Au fil des successions, on garde un **matelas de laine**, un tapis roulé, une malle de linge. Lors de la crue de **janvier 1910**, un quart de la commune s’est retrouvé sous l’eau, ce qui peut donner envie, dans les rues basses, d’entreposer en hauteur plutôt qu’à la cave. Quand la maison possède un grenier, c’est par lui que notre visite commence.',
      'Les **oiseaux** s’en mêlent aussi. Un nid abandonné dans une corniche ou sous une rive de toit contient des plumes et des débris, première nourriture de plus d’une infestation. De là, les larves et les papillons gagnent la pièce la plus proche. Quand les trous n’apparaissent que dans une chambre mansardée, nous pensons d’abord à ce qui se trouve de l’autre côté du rampant.',
      'Reste la **cuisine**, qui suit d’autres lois. La mite alimentaire se moque du décor : il lui faut un aliment sec, un emballage mal fermé et un peu de chaleur. L’erreur, dans une grande maison, est de se limiter à la pièce où l’on mange. L’office, la cave à provisions, le placard du chien et la remise du jardin font partie du même garde-manger, et du même traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites au Perreux-sur-Marne (94170) : une méthode par matière',
    etapes: [
      { t: 'L’expertise sur photo', x: 'Vous photographiez l’insecte, le dégât et la pièce entière, étiquette comprise s’il y en a une. Nous identifions la mite et vous annonçons le prix : **dès 120 € TTC** pour une penderie, une chambre ou une cuisine, devis gratuit pour une maison ([voir les prix](/tarifs/mites)).' },
      { t: 'L’inventaire des étoffes', x: 'Avec vous, le technicien répartit les textiles en trois lots : sains, à traiter, perdus. Tapis retournés, housses ouvertes, chapeaux sortis de leur boîte. Côté cuisine, le même tri s’applique aux paquets et aux bocaux.' },
      { t: 'Le soin des pièces, le traitement des murs', x: 'Lavage à chaud, pressing ou **froid** pour les textiles, selon leur fragilité. **Aspiration** et **vapeur sèche** pour les armoires, les parquets et les tapis qui la tolèrent. Un **insecticide** peut compléter dans les fentes et sous les plinthes, jamais sur l’étoffe, la literie ou la nourriture.' },
      { t: 'Le retour en armoire', x: 'Rien ne revient avant que le meuble soit assaini. Nous indiquons comment emballer, où ranger, quand rouvrir. Des **pièges à phéromones** servent de sentinelles, et la garantie d’un an nous ramène chez vous si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites au Perreux-sur-Marne (94170) : cinq objets, cinq réponses',
    cas: [
      { t: 'Le tapis persan sous le piano', x: 'Dans cette situation type, la bordure est pelée sur la largeur du meuble. Le tapis est aspiré des deux côtés, puis traité au froid si ses teintures craignent la chaleur. Nous n’oublions pas le parquet, ni les feutres du piano, matière que les mites consomment aussi.' },
      { t: 'La fourrure d’une grand-mère', x: 'Des touffes tombent quand on la décroche. On ne la secoue pas, on l’emballe. Si le cuir tient encore, deux semaines ou plus à −18 °C au moins, sous sac étanche, permettent de la débarrasser des larves. L’armoire est traitée pendant ce temps.' },
      { t: 'L’édredon de la chambre d’amis', x: 'Imaginons un duvet dont la couture a cédé, avec des fils de soie à l’intérieur. Trop atteint, il part dans un sac fermé. Le sommier, le tapis de lit et les plaids voisins sont contrôlés, puis les plinthes sont traitées.' },
      { t: 'L’uniforme ou le costume de scène', x: 'Drap de laine, galons, cape : on le ressort une fois l’an. Le jour venu, le col est percé. Nous inspectons tout le portant, nous faisons nettoyer le lot et nous mettons en place une surveillance dans le local de rangement.' },
      { t: 'L’office d’une grande cuisine', x: 'Ici, pas de laine, mais des papillons au-dessus des confitures. Le coupable type est un sac de noix ou une réserve de farine bise. Le contenu infesté est évacué, les rayonnages sont aspirés et traités, puis les provisions repartent en bocaux.' },
    ],
  },
  quiPaie: {
    titre: 'Villa, location, copropriété au Perreux : à la charge de qui est le traitement ?',
    paras: [
      'Dans une **maison que l’on occupe**, la réponse est rapide : le propriétaire des lieux commande et paie. Dans une **maison louée**, le locataire prend à sa charge une infestation née de ses propres textiles ou de ses courses. L’état des tapis et rideaux fournis avec un meublé mérite d’être noté dès l’inventaire d’entrée.',
      'Si ce sont justement les **textiles du bailleur** qui étaient infestés, ou si les mites occupaient déjà les placards, la loi du 6 juillet 1989 (article 6) penche de l’autre côté : le logement doit être remis libre de tout nuisible ou parasite. Les critères de décence, présentés sur service-public.fr, le confirment. Notre constat décrit les pièces atteintes et leur emplacement.',
      'En **copropriété**, le syndic intervient pour une toiture, un grenier commun, une cage d’escalier à tapis. Cette désinsectisation fait partie des dépenses que le bailleur est en droit de refacturer au titre des charges. Le détail des règles se trouve dans notre article [nuisibles : qui paie, du locataire à la copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Peut-on sauver un tapis ancien rongé par les mites ?', a: 'Les larves, oui, s’éliminent ; les fibres mangées ne repoussent pas. Si la trame est intacte, le tapis se garde, et un restaurateur peut reprendre la partie pelée. Nous vous disons à quel stade il en est avant d’engager le moindre traitement.' },
    { q: 'Mon manteau de fourrure perd ses poils : est-ce forcément une mite ?', a: 'Pas forcément. Un cuir desséché par l’âge peut aussi lâcher ses poils. Cherchez de la soie, des grains sombres et des zones coupées net à la base. L’anthrène est l’autre suspect. Une photo rapprochée de la peau permet de choisir entre les trois, donc de choisir le bon traitement.' },
    { q: 'Quel est le tarif d’une intervention pour des mites au Perreux-sur-Marne ?', a: 'Le premier prix est de **120 € TTC**, pour une seule pièce, textile ou cuisine. Une villa sur trois niveaux ou un local professionnel est chiffré séparément, sans frais de devis. Retrouvez les repères sur [la page des tarifs](/tarifs/mites).' },
    { q: 'Les tapis d’escalier de ma maison peuvent-ils abriter des mites ?', a: 'Oui, surtout sur les côtés et sous le nez des marches, là où le pied ne passe pas. Un tapis tendu depuis des années ne s’aspire que d’un côté. Si le poil s’éclaircit le long du mur, faites-le examiner sans l’arracher.' },
    { q: 'Les mites mangent-elles les feutres d’un piano ?', a: 'Le feutre de laine figure parmi les matières qu’elles consomment, et un piano peu joué est un lieu calme et sombre. Nous inspectons ses abords et le tapis, mais l’intérieur de l’instrument relève du facteur ou de l’accordeur. Prévenez-le si vous voyez des débris de laine.' },
    { q: 'Nos caves sont humides près de la Marne : où ranger la laine ?', a: 'Dans une pièce saine, sèche et que l’on ouvre. L’étage convient mieux que le sous-sol. Rangez les textiles propres, en housse étanche, et inspectez-les au changement de saison. La cave garde ce qui ne craint ni l’eau ni l’insecte.' },
    { q: 'Comment préparer un vêtement pour un traitement par le froid ?', a: 'Il doit être propre et bien sec, puis enfermé dans un sac étanche. Comptez deux semaines au moins, entre −18 et −20 °C. À la sortie, on attend qu’il soit revenu à la température de la pièce avant d’ouvrir.' },
    { q: 'Faut-il garder les vêtements de famille dans une malle fermée ?', a: 'Une malle ancienne ferme mal, et ses fentes laissent entrer un papillon de quelques millimètres. Placez d’abord les textiles nettoyés dans des housses hermétiques, puis dans la malle. Ouvrez-la au moins une fois par an, à la lumière.' },
    { q: 'La soie est-elle attaquée comme la laine ?', a: 'Oui, c’est une fibre animale, tout comme la plume et le cuir. Un foulard ou une doublure peuvent être percés, surtout s’ils ont été portés. Le lin et le coton n’intéressent pas les larves, sauf quand ils sont mêlés à de la laine.' },
    { q: 'Je vois des papillons dans la cuisine et des trous dans mes pulls : une seule cause ?', a: 'Non, deux. Chaque espèce ignore la nourriture de l’autre. Il est possible d’avoir les deux en même temps dans une grande maison, et nous les traitons au cours du même rendez-vous, avec deux recherches distinctes.' },
    { q: 'Que faire d’un nid vide trouvé sous la corniche ?', a: 'S’il est vraiment abandonné, il se retire, car ses plumes peuvent nourrir des larves de mites et d’anthrènes. S’il est occupé, on n’y touche pas et l’on attend le départ des oiseaux. En hauteur, ne prenez pas de risque et parlez-nous-en.' },
    { q: 'Quels aliments vérifier en premier en cas de mites dans l’office ?', a: 'Les farines complètes et semoules, les fruits secs, les noix, le chocolat, puis le thé, les épices et les aliments pour animaux. Allez du plus ancien au plus récent. Tout ce qui présente des fils ou des grumeaux est à écarter dans un sac noué.' },
    { q: 'L’antimite que j’ai toujours utilisé ne fait plus rien : pourquoi ?', a: 'Un antimite parfumé n’élimine pas un foyer installé. Quant aux boules au paradichlorobenzène, leur usage comme biocide a pris fin en 2008 dans l’Union européenne. Ce qui agit, c’est de trouver l’étoffe infestée et de traiter le meuble qui la contenait.' },
    { q: 'Le coffre en cèdre protège-t-il mes lainages ?', a: 'Rarement, d’après l’université du Kentucky. Il reste un beau meuble, et sa fermeture compte plus que son odeur. Mettez-y des textiles propres et sous housse, comme vous le feriez dans une armoire ordinaire.' },
    { q: 'Les mites des vêtements présentent-elles un danger pour les enfants ?', a: 'Elles ne piquent pas et ne sont pas connues pour transmettre de maladie. Des réactions allergiques ont été décrites. Si un enfant tousse ou se gratte dans une pièce infestée, consultez un médecin, et faites traiter la pièce de votre côté.' },
    { q: 'Allez-vous vaporiser un produit sur mes rideaux ou mon lit ?', a: 'Non. L’habillement et la literie ne se pulvérisent pas, c’est la recommandation des entomologistes et c’est notre règle. Des rideaux de laine sont décrochés, puis nettoyés à sec ou traités par le froid, pendant que nous nous occupons des plinthes.' },
    { q: 'Au bout de combien de temps peut-on raccrocher ses vêtements ?', a: 'Quand l’armoire est assainie, sèche, et que le délai annoncé est passé si un insecticide a été appliqué dans les fentes. Les textiles doivent eux-mêmes avoir été traités. Remettre un seul pull douteux peut faire recommencer toute l’histoire.' },
    { q: 'Pouvez-vous venir sans que les voisins le sachent ?', a: 'Oui, un véhicule neutre est possible sur demande. Dans le Parc comme dans une copropriété, dites-nous simplement comment accéder. Nous passons aussi le soir et le week-end, au même prix.' },
    { q: 'Quelles communes proches du Perreux couvrez-vous pour les mites ?', a: 'Nous intervenons chez vos voisins de [Nogent-sur-Marne](/mites/nogent-sur-marne), [Bry-sur-Marne](/mites/bry-sur-marne), [Champigny-sur-Marne](/mites/champigny-sur-marne), [Fontenay-sous-Bois](/mites/fontenay-sous-bois) et [Neuilly-Plaisance](/mites/neuilly-plaisance), et plus loin en Île-de-France. Notre page [mites, le service](/services/mites) présente la démarche.' },
    { q: 'Quelles photos envoyer pour un textile abîmé ?', a: 'Une vue d’ensemble, un gros plan du dégât avec une pièce de monnaie pour l’échelle, l’envers du tissu et l’étiquette. Transmettez-les sur WhatsApp ou décrivez-nous l’objet au **07 68 07 72 19**. Le devis est gratuit et l’avis franc.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Le Perreux-sur-Marne', 'habitat, Parc du Perreux, crue de 1910, histoire'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Mites au Perreux-sur-Marne (94170) : 7 choses à savoir avant de jeter un lainage',
      points: [
        '**Ce qu’elles mangent** : laine, soie, plume, feutre, fourrure et cuir ; en cuisine, les aliments secs.',
        '**Ce qu’elles épargnent** : le coton, le lin et ce que l’on porte régulièrement.',
        '**Ce qui se récupère** : un textile dont la trame ou le cuir a tenu.',
        '**Ce que cela coûte** : dès 120 € TTC la pièce, devis gratuit pour une maison ([nos tarifs](/tarifs/mites)).',
        '**Ce que nous utilisons** : froid, vapeur sèche, aspiration, insecticide réservé aux fentes.',
        '**Ce que nous ne faisons pas** : pulvériser vos étoffes, votre lit ou vos provisions.',
        '**Quand nous venons** : sept jours sur sept, **urgence** ou non, avec une garantie d’un an.',
      ],
    },
    barometre: 'Température, durée, taille des larves : ces repères sont empruntés à des universités et à des spécialistes de la conservation, cités plus bas. Côté garde-manger, complétez avec [mites alimentaires : comment assainir sa cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Vous avez trouvé une bestiole dans un ourlet sans savoir la nommer ? Comparez-la aux images de [notre outil d’identification](/identifier-nuisible) avant de laver ou de jeter.',
    methodes: {
      titre: 'Fourrure, tapis, armoire, office : l’élimination des mites matière par matière',
      intro: 'Une erreur de méthode peut abîmer davantage que l’insecte. Voici comment nous associons support et technique dans une maison du Perreux.',
      items: [
        { t: 'Fourrure, soie, dentelle de laine', x: 'Le grand froid, long et sec, sous enveloppe étanche. Aucun frottement, aucune humidité, aucun résidu. C’est la voie retenue pour les collections historiques.' },
        { t: 'Tapis et fauteuils robustes', x: 'Aspiration lente sur les deux faces, puis vapeur sèche après essai sur un coin caché. Les bords reçoivent plus d’attention que le centre.' },
        { t: 'Pulls, costumes, couvertures', x: 'Lavage à chaud et sèche-linge quand l’étiquette l’autorise, nettoyage à sec dans les autres cas. Tout le contenu de l’armoire y passe, pas seulement la pièce percée.' },
        { t: 'Parquets, plinthes, fonds d’armoire', x: 'Aspiration des joints et vapeur, puis insecticide localisé si des larves s’y promènent encore. Application par un technicien certifié, pièce vide.' },
        { t: 'Office et arrière-cuisine', x: 'Retrait des denrées atteintes, assainissement des étagères et des angles du plafond, piège à phéromones pour contrôler. Ce dernier ne prend que des mâles et n’a pas valeur de traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte aux maisons du Perreux',
      items: [
        { t: 'Un avis avant la poubelle', x: 'Nous disons ce qui vaut la peine d’être gardé, et nous le disons aussi quand il est trop tard.' },
        { t: 'Le respect des matières', x: 'Essai sur une zone cachée, produit tenu loin des étoffes, froid pour ce qui ne supporte rien d’autre.' },
        { t: 'Une visite de la cave au toit', x: 'Une villa ne se contrôle pas depuis le salon : nous montons, nous descendons, nous ouvrons.' },
        { t: 'Un prix donné d’avance', x: 'Il est fixé sur photos et le traitement ne coûte pas plus cher le samedi que le jeudi.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage des insecticides professionnels, et chacun des nôtres en est titulaire.' },
        { t: 'Une garantie d’un an', x: 'Avec une attestation pour votre bailleur ou votre syndic s’ils vous la demandent.' },
      ],
    },
    attente: {
      titre: 'En attendant l’exterminateur au Perreux : manipuler sans abîmer, ni disperser',
      faire: [
        'Glisser le textile atteint dans une **housse étanche**, à plat.',
        'Photographier l’**étiquette** et l’envers du tissu.',
        'Contrôler les lainages rangés **dans le même meuble**.',
        'Aspirer le sol **autour** du tapis, sans le déplacer.',
        'En cuisine, écarter les paquets **déjà ouverts** pour les examiner.',
      ],
      eviter: [
        'Secouer une **fourrure** ou un édredon à la fenêtre.',
        'Laver à l’eau une **soie ancienne** pour bien faire.',
        'Asperger une **étole** ou un matelas d’insecticide.',
        'Prêter ou vendre un **meuble garni** douteux.',
        'Rouler un tapis atteint pour le monter au **grenier**.',
      ],
      note: 'Pour comprendre d’où viennent les larves et comment les tenir loin des armoires, lisez notre guide sur [les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    },
    tarifsIntro: 'Au Perreux-sur-Marne, le prix dépend du nombre de pièces, mais aussi des objets : un dressing de cotonnades n’est pas un salon à trois tapis. Nous chiffrons l’ensemble gratuitement, textile par textile si vous le souhaitez, avant toute intervention.',
    garantie: {
      titre: 'La garantie après un traitement anti-mites au Perreux : ce qu’elle protège',
      paras: [
        'Notre engagement porte sur **un an**. Pendant cette période, si de nouvelles larves apparaissent dans les pièces traitées, nous revenons examiner les textiles et reprendre le traitement si besoin. Un adulte aperçu dans les premiers temps n’a rien d’inquiétant : il sort d’un cocon ancien.',
        'Une condition de bon sens : que les étoffes traitées soient rangées comme convenu, et que tout nouvel arrivant, tapis chiné ou manteau hérité, soit contrôlé avant d’entrer dans la chambre. La garantie couvre notre travail, elle ne répare pas une fibre déjà mangée, d’où l’intérêt d’appeler tôt.',
      ],
    },
    pros: {
      titre: 'Boutiques, salles, résidences : protéger les textiles et les réserves au Perreux',
      intro: 'Avec son centre des bords de Marne, son conservatoire et ses commerces, la ville compte des lieux où dorment costumes, tapis et stocks. Nous y travaillons en dehors de l’accueil du public.',
      items: [
        { t: 'Boutiques de vêtements et retouches', x: 'Contrôle des arrivages de laine, des réserves et des moquettes de cabine. Une pièce isolée à temps préserve le reste de la collection.' },
        { t: 'Salles et réserves de costumes', x: 'Feutres, plumes, velours de laine : inventaire, isolement des pièces atteintes, traitement du local et surveillance par pièges entre deux saisons.' },
        { t: 'Restaurants et salons de thé', x: 'Farine, amandes, cacao : contrôle des réserves, traitement hors service, trace écrite conforme aux attentes du règlement européen n° 852/2004.' },
        { t: 'Chambres d’hôtes et meublés', x: 'Plaids, tapis et édredons inspectés entre deux séjours, avec des conseils d’entretien faciles à suivre par l’équipe de ménage.' },
      ],
    },
    prevention: {
      titre: 'Garder ses lainages longtemps au Perreux : cinq gestes contre le retour des mites',
      items: [
        { t: 'Faire vivre les belles pièces', x: 'Portées, déplacées, déroulées, elles intéressent peu les larves. L’étoffe oubliée est la plus fragile.' },
        { t: 'Nettoyer avant la housse', x: 'Une housse étanche sur un textile sale enferme l’appât avec le repas. Lavage ou pressing d’abord, rangement ensuite.' },
        { t: 'Tourner les tapis', x: 'Deux fois par an, on les retourne et on change le côté caché par les meubles, aspirateur en main.' },
        { t: 'Mettre en quarantaine les héritages', x: 'Malle, chapeaux, couvertures : une inspection et un nettoyage avant de les mêler à votre garde-robe.' },
        { t: 'Ne pas négliger l’office', x: 'Bocaux fermés, réserves modestes, paquets anciens consommés d’abord. La mite de la cuisine se prévient en cuisine.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites au Perreux-sur-Marne (94170) : un textile précieux n’attend pas',
      paras: [
        'Chaque jour de plus, une larve mange. Quand il s’agit d’un tapis de valeur, d’une robe de mariée ou des réserves d’un restaurant, nous parlons d’**urgence** et nous organisons la visite en conséquence, y compris un jour férié.',
        'Emballez la pièce, prenez deux photos et contactez-nous par WhatsApp ou au **07 68 07 72 19**. Vous aurez un **exterminateur** au bout du fil, un prix clair pour le traitement et les premiers gestes pour limiter les dégâts.',
      ],
    },
    mairieNote: 'La **mairie du Perreux-sur-Marne** n’est pas compétente pour des mites dans une villa ou un appartement. Le bon contact est votre **bailleur** ou votre **syndic** si la toiture ou les communs sont touchés. Le service d’hygiène concerne les situations d’insalubrité, pas un tapis rongé.',
  },
}

export default fiche
