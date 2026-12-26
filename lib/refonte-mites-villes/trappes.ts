// Mites à Trappes (25/12/2026). Angle : le bulletin météo. Dans la ville d’un observatoire météorologique historique, on observe, on relève, on prévoit et on classe l’infestation en niveaux de vigilance, avec un climat intérieur qui ignore l’hiver.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/trappes.txt et Insee (RP 2023) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78621', 'Trappes')
const INSEE = { label: 'Insee, comparateur de territoires, Trappes (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-78621' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Trappes observe le ciel depuis 1896. Chez vous, le temps se lit autrement : un papillon au-dessus de la plaque de cuisson, une éclaircie dans la laine d’un manteau, une larve au plafond. Ces signes annoncent la suite pour qui sait les interpréter. Nous faisons le relevé, nous donnons la prévision, puis nous traitons le foyer de mites avant que le temps se gâte.',
  societe: {
    titre: 'Société de désinsectisation à Trappes (78190) : un relevé d’abord, une prévision ensuite',
    paras: [
      'On ne prédit pas la pluie en regardant un seul nuage. De même, un papillon isolé ne dit ni d’où il vient ni combien d’autres se préparent. Le métier de notre **société de désinsectisation** consiste à réunir les indices, à les relier et à en tirer une prévision honnête : épisode bref, installation durable ou invasion déjà ancienne.',
      'Deux perturbations sont possibles. La première arrive par les denrées : la **mite alimentaire** grandit dans la semoule, les fruits secs, le cacao, les croquettes. La seconde se forme dans l’ombre des placards : la **mite des vêtements** occupe la laine, la soie, les plumes, la fourrure. À Trappes, où **82,1 %** des logements sont des appartements (Insee, 2023), les deux peuvent se développer à quelques pas l’une de l’autre sans jamais se mélanger.',
      'Notre équipe, titulaire du **Certibiocide**, rejoint la ville depuis Saint-Maurice chaque jour de la semaine. Si le relevé montre un autre phénomène, nous vous le disons : des bêtes plates qui courent la nuit près de l’évier mènent à la page [cafards à Trappes](/cafards/trappes), des démangeaisons au réveil à la page [punaises de lit à Trappes](/punaises-de-lit/trappes).',
    ],
  },
  chiffres: [
    { valeur: '82,1 %', texte: 'd’appartements dans le parc de logements trappiste : la cuisine y reste chauffée, et la mite alimentaire ignore les saisons.', source: INSEE },
    { valeur: '34 689', texte: 'habitants à Trappes, entre l’étang de Saint-Quentin, la nationale 10 et le plateau.', source: GEO },
    { valeur: '20 °C', texte: 'la température approximative à partir de laquelle la mite alimentaire donne des papillons, en janvier comme en juin.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'la ponte d’une mite des vêtements, déposée là où les larves trouveront de quoi manger.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Trappes : cinq stations de relevé, des Merisiers aux Dents de Scie',
    intro: 'Un même insecte ne se comporte pas de façon identique dans un immeuble des années 1970, une maison de cheminot et un logis de pierre. Voici nos points d’observation, avec ce que chacun nous apprend.',
    zones: [
      {
        nom: 'Les Merisiers et leur marché',
        texte: 'Trois fois par semaine, le **marché des Merisiers** s’installe dans ce quartier de résidences. Légumes secs, riz, épices, fruits à coque : tout ce qui se vend au poids voyage dans un sachet mince. Rien ne permet de dire qu’un étal est en cause plutôt qu’un rayon de magasin, et la question importe peu. Ce qui change la prévision, c’est l’heure qui suit le retour : une denrée versée dans un bocal à joint ne contamine pas les autres, un sachet noué le peut.',
        photo: photoVille('trappes', 'revanche.jpg', 'Les immeubles de Trappes vus depuis la colline de la Revanche', 'Les **immeubles de Trappes** vus de la colline de la Revanche : du sac de marché au placard, une denrée infestée peut lancer un épisode de mites.', 'Colette PARENT', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Revanche_240731859_3135997993343227_1111357549638551526_n.jpg'),
      },
      {
        nom: 'Les Dents de Scie',
        texte: 'Cette cité des **années 1930**, bâtie pour les agents du chemin de fer, aligne des maisons blanches décalées les unes par rapport aux autres. Chacune a son jardinet sur rue. La station de relevé se place donc à deux endroits : le meuble de cuisine et la remise où l’on dépose les graines, les paniers, le vieux coussin du chien. Si votre cuisine est saine et que des papillons continuent d’apparaître, c’est la seconde station qui parlera.',
        photo: photoVille('trappes', 'dents-scie-rue.jpg', 'La cité des Dents de Scie à Trappes, maisons blanches à toits plats décalées le long d’une rue', 'La cité des **Dents de Scie** : dans ces maisons de cheminots, un placard bas ou une remise peut entretenir des mites toute l’année.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dents_de_Scie_Trappes_04.jpg'),
      },
      {
        nom: 'Le Village et ses anciennes fermes',
        texte: 'Ici le bâti garde la mémoire du plateau agricole : murs de pierre, porches, granges, rues au tracé ancien. Une charpente accessible aux oiseaux peut contenir un nid déserté, et ses plumes nourrissent des larves que l’on retrouve plus tard dans une commode. Le relevé commence sous le toit, descend vers les chambres, s’arrête aux tapis. Une armoire massive que personne ne déplace mérite que l’on passe une lampe derrière elle.',
        photo: photoVille('trappes', 'rue-abreuvoir.jpg', 'La rue de l’Abreuvoir à Trappes, maisons de pierre meulière et chaussée pavée', 'La **rue de l’Abreuvoir**, au Village : derrière la meulière, combles et armoires anciennes offrent aux mites des vêtements un abri tranquille.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_l%27Abreuvoir_Trappes_02.jpg'),
      },
      {
        nom: 'L’Aérostat et la Plaine de Neauphle',
        texte: 'Le quartier de l’**Aérostat** est récent, tandis que la **Plaine de Neauphle** date des grands ensembles. On croit le neuf à l’abri. Pourtant les cartons du déménagement, eux, ne sont pas neufs, et un paquet de farine entamé voyage très bien avec la vaisselle. Dans les deux cas, regardez les charnières, les trous de tablettes et le haut des murs : la larve y tisse son cocon, quel que soit l’âge du béton.',
        photo: photoVille('trappes', 'avenue-marceau.jpg', 'Immeuble de briques rouges à balcons derrière une haie basse, à Trappes', 'Un **immeuble de brique** de l’avenue Marceau : ancien comme lui ou tout neuf, un bâtiment n’empêche pas les mites d’arriver avec les courses.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:N%C2%B029_avenue_Marceau_Trappes.jpg'),
      },
      {
        nom: 'Le quartier de l’observatoire et le centre',
        texte: 'Fondé en **1896**, l’observatoire voisine avec des résidences ; plus loin, le centre réunit la gare, des commerces de proximité et un **marché le dimanche matin**. Appartements au-dessus des boutiques, studios, logements familiaux : les situations se croisent. Lorsqu’un restaurant ou une épicerie occupe le rez-de-chaussée, nous vérifions quand même vos propres placards en premier, puis la gaine et le palier, avant de regarder plus bas.',
        photo: photoVille('trappes', 'observatoire.jpg', 'Pavillon carré à coupole du site météorologique de Trappes, avec une frise en damier', 'Le **site météorologique** de Trappes : pour des mites aussi, plusieurs observations valent mieux qu’une impression.', 'gonzalle', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Meteo_station_-_panoramio_(1).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Trappes : quatre clichés pour lire le ciel de la cuisine et celui de la chambre',
    intro: 'Un nuage se reconnaît à sa forme et à son altitude. Une mite, à ses ailes et à l’endroit où elle se tient.',
    items: [
      {
        nom: 'Ciel de cuisine : la mite alimentaire',
        texte: 'Une aile en deux zones, **gris pâle** puis **cuivre**, des allers-retours entre la hotte et le haut du placard : c’est elle. On l’appelle aussi pyrale des fruits secs. Le papillon ne mange pas vos réserves, il prépare la génération suivante : entre **cent et trois cents œufs** par femelle, dans la farine ou à côté.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** en vie : sa bande cuivrée tranche sur une base gris pâle, un signe net pour la prévision.' },
      },
      {
        nom: 'Après l’averse : le papillon tombé',
        texte: 'Au pied d’une fenêtre ou sur une tablette, l’insecte sec conserve ses deux couleurs. Il témoigne d’un épisode récent ou ancien, sans dire lequel. Pour trancher, cherchez du vivant : une **chenille claire, parfois rosée**, longue d’un bon centimètre, ou des fils tendus dans un paquet. Présents, ils annoncent d’autres papillons.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : un relevé utile, à condition de noter où elle est tombée.' },
      },
      {
        nom: 'Ciel de penderie : la mite des vêtements',
        texte: 'Entre **7 et 10 mm**, un ton doré sans dessin. Celle-là ne traverse pas la pièce : elle trottine, se glisse sous un pli, disparaît. L’adulte jeûne, ses larves dévorent. L’apercevoir est rare et significatif, un peu comme un éclair vu de loin : l’orage est déjà formé.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dorée de la tête au bout des ailes, elle préfère l’ombre d’un manteau à la clarté d’une lampe.' },
      },
      {
        nom: 'Le sol après l’orage : la laine abîmée',
        texte: 'Voyez les bords plutôt que le centre : revers, ourlets, dessous de col. Les larves laissent des **trous irréguliers**, des gaines de soie, des crottes teintées comme l’étoffe. Quand la soie manque et que de petites enveloppes poilues traînent dans le tiroir, la prévision change d’espèce, et l’**anthrène** devient probable.',
        photo: { ...PH_DEGATS, legende: 'De la **laine rongée** : ces manques et ces grains sombres signent le passage de larves de mites.' },
      },
    ],
  },
  local: {
    titre: 'Climat intérieur : pourquoi les mites se maintiennent toute l’année dans un appartement trappiste',
    paras: [
      'Dehors, l’hiver existe. Dedans, il a été supprimé. La mite alimentaire forme ses papillons aux environs de **20 °C**, ce que fournit une cuisine en service ; elle peut donc enchaîner les générations de l’automne au printemps. Il est inutile d’attendre un coup de froid pour s’en débarrasser. À l’inverse, un épisode qui démarre en février n’a rien d’anormal.',
      'La penderie possède son propre microclimat. Les larves de la mite des vêtements se développent au mieux vers **28 °C**, température que l’on approche contre un radiateur ou au-dessus d’un appareil qui chauffe. Une armoire adossée à cette source de chaleur, remplie de lainages peu portés, réunit deux conditions sur trois. La troisième, c’est l’immobilité : un vêtement mis régulièrement est rarement atteint.',
      'Vient ensuite la circulation des masses d’air, ou plutôt celle des occupants. À Trappes, trois ménages sur dix environ ont emménagé depuis **moins de cinq ans** (Insee, 2023). Un déménagement brasse des cartons, des tapis, des fonds de placard. Il laisse aussi des cocons derrière lui, dans les perçages d’une cuisine rendue apparemment vide. Une arrivée est le meilleur moment pour faire un relevé, avant que les affaires recouvrent les indices.',
      'Reste la prévision à moyen terme. Le cycle alimentaire peut se boucler en **25 jours** quand tout lui convient, ou s’étirer sur des mois. Celui de la mite des vêtements va d’un mois à deux ans. Voilà pourquoi un calme de deux semaines ne prouve rien, et pourquoi un pull intact en mai peut être troué à la Toussaint. Nous raisonnons sur la durée d’un cycle complet, pas sur l’humeur du week-end.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Trappes (78190) : observation, analyse, action, relevé de contrôle',
    etapes: [
      { t: 'L’observation à distance', x: 'Deux photos sur WhatsApp, l’insecte et la pièce, plus la date du premier signe. Nous identifions l’espèce et vous donnons le tarif : **dès 120 € TTC** pour une pièce, devis gratuit pour un logement complet ou un commerce ([grille des tarifs mites](/tarifs/mites)).' },
      { t: 'L’analyse sur place', x: 'Lampe en main, le technicien suit les gradients : du plus grand nombre de traces au moins grand. En cuisine, il ouvre les denrées, démonte les tablettes, balaie les angles hauts. En chambre, il écarte les vêtements, retourne le tapis, vérifie le dessus de l’armoire. Le foyer se situe là où tout converge.' },
      { t: 'L’action', x: 'La denrée ou le textile en cause quitte les lieux. Les fentes sont **aspirées**, les supports solides passés à la **vapeur sèche**, les tissus sensibles confiés au **froid**. Si des larves se sont dispersées, un **insecticide professionnel** est appliqué dans les fentes, à l’écart complet des aliments, des vêtements et de la literie.' },
      { t: 'Le relevé de contrôle', x: 'Un **piège à phéromones** enregistre les mâles qui volent encore. Vous suivez la tendance, nous restons joignables, et la **garantie d’un an** prévoit un nouveau passage si besoin. L’attestation est remise à qui la demande, locataire, bailleur ou gérant.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Trappes (78190) : cinq bulletins types, de l’éclaircie à la tempête',
    cas: [
      { t: 'Vigilance verte : un papillon, rien d’autre', x: 'Situation type : un insecte entré avec les courses, des paquets intacts, aucune larve. Il n’y a pas lieu de traiter. On transvase les denrées, on observe pendant quelques semaines, et l’on nous envoie une image si un deuxième papillon se montre. Savoir dire non à un traitement inutile fait partie du travail.' },
      { t: 'Vigilance jaune : une étagère active', x: 'Imaginons des fils dans deux paquets de céréales voisins. Le reste du placard est sain. L’étagère serait vidée, ses perçages aspirés, sa surface passée à la vapeur. Le risque est de s’arrêter au premier paquet trouvé alors que le second avait commencé à en nourrir un troisième.' },
      { t: 'Vigilance orange : la penderie et le tapis', x: 'Dans ce scénario, un manteau percé, puis un pull, puis le bord d’un tapis sous la commode. Trois points alignés dessinent une trajectoire. Le traitement couvrirait la chambre entière en une fois, les textiles triés entre lavage à chaud, nettoyage à sec et froid, et la commode déplacée pour de bon.' },
      { t: 'Vigilance rouge : le palier concerné', x: 'Supposons des papillons chez deux voisins et dans la cage d’escalier. Chacun a trié de son côté, sans se parler. Le gestionnaire serait prévenu, les cuisines inspectées dans la même période, les parties communes vérifiées. Le traitement d’un seul logement, pendant que l’autre reste actif, ne tiendrait pas.' },
      { t: 'Après la tempête : la réserve d’un commerçant', x: 'Cas de figure : un vendeur de denrées sèches découvre des larves entre deux sacs. Les lots touchés seraient écartés, les palettes éloignées des murs, les joints aspirés puis traités, les pièges relevés ensuite. Le règlement européen sur l’hygiène des denrées ne laisse pas le choix : il faut maîtriser le nuisible et pouvoir le montrer.' },
    ],
  },
  quiPaie: {
    titre: 'Mites dans un logement loué à Trappes : bailleur social, propriétaire privé ou locataire, qui prend en charge ?',
    paras: [
      'Près de **deux ménages trappistes sur trois** louent leur logement, et **47,5 %** habitent un logement HLM loué vide (Insee, 2023). La question du paiement se pose donc plus ici qu’ailleurs. Le principe est stable : des mites arrivées avec les achats ou les habits de l’occupant se traitent à ses frais.',
      'Il s’inverse quand le problème préexistait. La loi du 6 juillet 1989, à l’article 6, exige un logement remis sans infestation d’espèces nuisibles ou parasites ; service-public.fr rappelle le même critère à propos de la décence. Relevez les indices le premier jour, avec date et photos, et prévenez le bailleur ou le gardien par un écrit dont vous gardez copie.',
      'Les espaces partagés suivent encore une autre règle : l’organisme HLM ou le **syndic** commande l’intervention, et la désinsectisation des parties communes peut figurer parmi les charges récupérées. Notre attestation mentionne les pièces inspectées et l’origine probable, ce qui évite les échanges sans fin ([frais de nuisibles : qui paie en location ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'J’achète des légumes secs au marché des Merisiers : comment éviter les mites ?', a: 'Versez-les dans un bocal à joint dès votre retour, après les avoir regardés sur une assiette. Le marché n’est pas en cause en soi : un paquet scellé peut aussi être touché. L’important est qu’une denrée douteuse ne partage pas l’étagère des autres.' },
    { q: 'Combien facturez-vous un traitement contre les mites à Trappes ?', a: 'Le départ est fixé à **120 € TTC** pour une cuisine ou une penderie, semaine et week-end au même prix. Pour plusieurs pièces ou un local professionnel, nous préparons un devis sans frais. Voir la page [prix des traitements contre les mites](/tarifs/mites).' },
    { q: 'J’habite aux Dents de Scie : faut-il inspecter la remise du jardin ?', a: 'Oui, si elle contient des graines, des croquettes, un tapis ou un vieux coussin en plumes. Ce sont des foyers possibles pour l’une ou l’autre espèce. Une remise vide et aspirée ne demande pas de traitement.' },
    { q: 'Mon immeuble de l’Aérostat est récent : comment des mites ont-elles pu entrer ?', a: 'Avec vos affaires ou celles d’un voisin. L’âge du bâtiment ne compte pas, seules comptent la nourriture disponible et la tranquillité. Vérifiez les cartons jamais déballés, les tapis roulés et la réserve de l’animal.' },
    { q: 'Je loue à un bailleur social : puis-je vous appeler directement ?', a: 'Oui, pour l’intérieur de votre logement. Signalez-le aussi au gardien ou au bailleur, surtout si d’autres occupants voient des papillons ou si le problème date de votre entrée. Notre attestation peut être jointe à votre courrier.' },
    { q: 'Le vent ou la chaleur d’été font-ils entrer des mites par la fenêtre ?', a: 'Une mite alimentaire vole et peut franchir une ouverture. Cela dit, la source la plus probable se trouve dans une denrée. Commencez par le placard, et n’accusez la fenêtre qu’une fois toutes les réserves contrôlées.' },
    { q: 'Une vague de froid tue-t-elle les mites restées sur un balcon de Trappes ?', a: 'Ne comptez pas dessus. Pour un textile, il faut **deux semaines au moins entre −18 et −20 °C**, sans remontée. Un balcon d’Île-de-France n’offre pas cette régularité. Un congélateur, si, avec un sac bien étanche.' },
    { q: 'Les papillons viennent-ils de l’étang de Saint-Quentin ?', a: 'Les mites de maison ne vivent pas des roseaux. L’une dépend de vos denrées sèches, l’autre de fibres animales. Un papillon venu des berges peut se poser chez vous par hasard : ses ailes n’auront ni la bande cuivrée, ni le doré uni.' },
    { q: 'Que faire d’un sac de semoule de plusieurs kilos si j’y trouve des fils ?', a: 'Fermez-le dans un sac-poubelle épais et sortez-le du logement. Inspectez ensuite tout ce qui était à côté. Pour le prochain achat, répartissez la semoule dans plusieurs contenants étanches : si l’un est atteint, les autres sont préservés.' },
    { q: 'Peut-on consommer une farine où l’on a vu une seule larve ?', a: 'Mieux vaut la jeter. Une larve visible suppose des œufs, de la soie et des crottes que l’on ne voit pas. L’insecte n’est pas connu pour transmettre une maladie, et si vous en avez mangé sans le savoir, surveillez simplement toute réaction inhabituelle avec un médecin.' },
    { q: 'Pourquoi trouve-t-on des cocons loin de la nourriture ?', a: 'Parce que la larve s’éloigne pour se transformer. Repue, elle grimpe et choisit une arête entre mur et plafond, une charnière, un cadre. Un cocon indique une distance de marche, pas l’emplacement du paquet.' },
    { q: 'Un aérosol insecticide acheté en magasin peut-il régler le problème ?', a: 'Non. Il touche des papillons visibles, pas les larves enfermées dans un paquet ni les cocons des recoins. L’université du Kentucky est claire : la denrée infestée doit être trouvée et détruite. L’élimination passe ensuite par l’aspiration et un traitement des supports.' },
    { q: 'À quoi sert le piège collant que vous laissez ?', a: 'À mesurer. Il diffuse une odeur qui attire les mâles d’une espèce, et rien que les mâles. Un chiffre qui baisse confirme le résultat, un chiffre qui remonte nous fait revenir. Il n’a jamais supprimé une infestation à lui seul.' },
    { q: 'Comment reconnaître une mite des vêtements si elle ne vole presque pas ?', a: 'Déplacez lentement les habits du fond de l’armoire. Un petit insecte doré qui court vers l’ombre est un bon candidat. Vérifiez aussi le dessous des tapis et les fauteuils garnis de plume ou de laine.' },
    { q: 'Mes habits de laine ont été portés cet hiver, puis pliés : risquent-ils quelque chose ?', a: 'Oui si vous les rangez sans lavage : la transpiration attire les larves. Un lavage selon l’étiquette ou un nettoyage à sec, puis une housse fermée, écartent ce scénario. Le sèche-linge aide aussi, pour les lainages qui le supportent.' },
    { q: 'Les mites provoquent-elles des allergies ?', a: 'Des réactions sont possibles avec la mite des vêtements. Aucune des deux espèces ne pique. Une gêne qui revient chaque fois que vous ouvrez une armoire doit être décrite à un médecin, et l’armoire, elle, mérite notre visite.' },
    { q: 'Un sachet de lavande ou un bloc de cèdre suffisent-ils pour une penderie ?', a: 'Non. L’université du Kentucky décrit le cèdre comme rarement efficace, et un parfum ne détruit pas des larves déjà en place. La propreté des lainages et une fermeture étanche protègent mieux.' },
    { q: 'Dois-je remplacer mes placards de cuisine ?', a: 'Non. Une fois vidés, aspirés jusque dans les perçages et traités, ils peuvent resservir. Un meuble dont le fond s’est décollé doit simplement être refixé ou jointoyé, afin qu’aucune larve ne s’installe derrière.' },
    { q: 'Vous déplacez-vous dans les villes qui touchent Trappes ?', a: 'Oui, avec la même méthode : [Élancourt](/mites/elancourt), [Montigny-le-Bretonneux](/mites/montigny-le-bretonneux), [Plaisir](/mites/plaisir) et [Les Clayes-sous-Bois](/mites/les-clayes-sous-bois). Le [traitement des mites](/services/mites) couvre aussi le reste de l’Île-de-France.' },
    { q: 'Quelles informations donner pour un premier avis ?', a: 'Le quartier, le type de logement, les pièces concernées, la date du premier papillon ou du premier trou, et deux photos. Par WhatsApp ou au **07 68 07 72 19**, un **exterminateur** vous rend sa prévision et un prix, sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Trappes', 'observatoire météorologique, Dents de Scie, Merisiers, Village, Aérostat, colline de la Revanche, marchés, logement'),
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
      titre: 'Se débarrasser des mites à Trappes (78190) : le bulletin en 7 points',
      points: [
        '**Temps en cuisine** : papillon gris et cuivré, larves claires, soie dans les paquets.',
        '**Temps en penderie** : papillon doré, trous dans la laine, étuis dans les plis.',
        '**Pas de saison morte** : un logement chauffé entretient les mites en plein hiver.',
        '**Prévision** : sans suppression de la source, une nouvelle génération suivra.',
        '**Coût** : dès 120 € TTC pour une pièce, sur devis ensuite ([tarifs mites](/tarifs/mites)).',
        '**Traitement** : aspirateur, vapeur sèche, froid, insecticide dans les fentes, pièges de mesure.',
        '**Alerte** : une urgence se traite 7j/7, sans majoration, avec une garantie d’un an.',
      ],
    },
    barometre: 'Les températures et les durées citées ici ont toutes une origine vérifiable, indiquée au bas de la page. Pour approfondir : [comment distinguer les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et [ce qui attire les mites dans la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Un insecte vous laisse perplexe, ni gris et cuivre, ni doré ? Comparez-le avec ceux de notre outil [identifier un nuisible](/identifier-nuisible), ou envoyez-nous le cliché tel quel.',
    methodes: {
      titre: 'Front chaud, front froid : quelles méthodes de traitement et d’élimination des mites à Trappes ?',
      intro: 'La chaleur et le froid sont nos deux alliés, à condition d’être tenus assez longtemps au bon endroit. Le reste de l’équipement sert à dégager, à atteindre ou à mesurer.',
      items: [
        { t: 'Le grand coup de vent : l’aspiration', x: 'Rien ne remplace le retrait physique. Perçages, coulisses, plinthes, franges et dessous de tapis sont parcourus avec un embout fin. Œufs, larves et cocons partent dans un sac que l’on ferme et que l’on sort.' },
        { t: 'Le front chaud : la vapeur sèche', x: 'Un jet très chaud et peu mouillant, passé lentement sur les étagères, les joints et les sièges qui l’acceptent. Aucun produit ne reste derrière lui, ni aucune protection : le foyer doit être couvert en entier.' },
        { t: 'Le front froid : la congélation', x: 'Pour la laine délicate, la soie et la fourrure. L’épisode doit durer deux semaines, en sac étanche, sous −18 °C. Un sachet de graines, lui, demande quatre jours à cette température.' },
        { t: 'L’averse localisée : l’insecticide', x: 'Quelques fentes, jamais une pièce entière. Le technicien certifié choisit le produit, l’applique hors de portée des denrées et des textiles, puis vous indique quand réutiliser le meuble.' },
        { t: 'La station de mesure : le piège', x: 'Il relève la présence des mâles, jour après jour. Deux pièges bien placés montrent si le foyer s’éteint ou si un autre se cache dans la pièce d’à côté.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir notre société de désinsectisation à Trappes : six motifs concrets',
      items: [
        { t: 'Des prévisions franches', x: 'Si un épisode ne justifie pas de traitement, vous l’apprenez dès la photo.' },
        { t: 'Une habitude des immeubles', x: 'Placard, gaine, palier, cave : nous savons dans quel ordre regarder quand les cuisines se superposent.' },
        { t: 'Un tarif qui ne varie pas avec le temps', x: 'Semaine, soir ou jour férié, une pièce commence à 120 € TTC.' },
        { t: 'Des méthodes expliquées', x: 'Vapeur, froid ou produit : vous savez pourquoi avant que l’appareil soit branché.' },
        { t: 'Un passage sans publicité', x: 'Le véhicule banalisé est possible sur demande, pour éviter les commentaires de palier.' },
        { t: 'Un appui pour vos démarches', x: 'L’attestation accompagne votre courrier au bailleur, et la garantie dure douze mois.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Trappes : bien relever les indices de mites, ne pas les effacer',
      faire: [
        '**Noter** la pièce, l’heure et le nombre de papillons, même approximatif.',
        '**Photographier** une larve à côté d’une pièce de monnaie, pour l’échelle.',
        '**Sortir** du logement les denrées filées, dans un sac bien noué.',
        '**Regrouper** les lainages propres loin de l’armoire suspecte, sous housse.',
        '**Prévenir** un voisin de palier si vous en voyez dans les parties communes.',
      ],
      eviter: [
        '**Gazer** la cuisine avec un aérosol avant de cuisiner.',
        '**Ouvrir** les fenêtres en espérant que l’hiver fera le travail.',
        '**Acheter** de nouvelles réserves tant que le placard n’est pas traité.',
        '**Donner** un tapis ou un manteau atteint à quelqu’un d’autre.',
        '**Reboucher** des trous de tablettes sans les avoir aspirés.',
      ],
      note: 'La laine est percée et vous ne voyez aucun fil ? Notre article [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement) décrit une larve velue qui produit des dégâts voisins.',
    },
    tarifsIntro: 'Le prix d’un traitement à Trappes dépend de l’étendue de l’épisode : une étagère, une pièce ou plusieurs, avec ou sans annexe. Vos photos permettent de le fixer avant le rendez-vous, et il ne change pas selon le jour choisi.',
    garantie: {
      titre: 'Un retour de papillons à Trappes ? La garantie d’un an, mode d’emploi',
      paras: [
        'Après un traitement, il reste une petite traîne : des papillons sortis de cocons anciens, un par-ci, un par-là. Leur nombre doit décliner. Notez-les, laissez le piège à sa place, et gardez les denrées closes le temps de confirmer la tendance.',
        'Si la courbe repart, la garantie s’applique pendant **douze mois**. Nous reprenons vos relevés, nous cherchons la source passée inaperçue, chez vous ou à côté, et un nouveau passage est organisé si besoin. Vous n’avez pas à démontrer quoi que ce soit : une photo nous met en route.',
      ],
    },
    pros: {
      titre: 'Épiceries, cantines, hôtels : la prévision mites pour les professionnels de Trappes',
      intro: 'Deux marchés, un centre commercial de quartier, des villages d’entreprises : la ville a de quoi remplir des réserves. Nous établissons un devis après visite et intervenons en dehors du service ; voir aussi [nos prestations pour les entreprises](/professionnels).',
      items: [
        { t: 'Commerces de bouche', x: 'Riz, farine, épices et fruits secs en sacs : nous contrôlons par sondage, éloignons les palettes des murs et traitons les joints. Le règlement (CE) n° 852/2004 attend de vous une lutte organisée contre les nuisibles.' },
        { t: 'Restauration collective', x: 'L’économat est inspecté rayon par rayon, hors présence des convives. L’attestation indique la date, les zones vues et le traitement réalisé.' },
        { t: 'Hôtels et résidences de tourisme', x: 'Moquettes, couvertures, rideaux de laine : les bords et les dessous sont vérifiés pendant une période creuse. La vapeur sèche permet de rendre la chambre dès que les textiles sont secs.' },
        { t: 'Associations et vestiaires', x: 'Dons de vêtements, costumes, tapis de salle : chaque arrivage peut contenir des larves. Nous aidons à créer une zone d’attente et traitons le local de stockage.' },
      ],
    },
    prevention: {
      titre: 'Temps calme à Trappes : cinq gestes pour que les mites ne reviennent pas',
      items: [
        { t: 'Transvaser', x: 'Farine, semoule, riz, noix et cacao dans des boîtes à joint, le jour de l’achat.' },
        { t: 'Dater', x: 'Une date au marqueur sur chaque boîte. La plus vieille passe devant, et rien ne vieillit au fond.' },
        { t: 'Laver, puis fermer', x: 'Tout lainage qui a servi est nettoyé avant l’été. La housse protège ce qui est propre, elle enferme ce qui ne l’est pas.' },
        { t: 'Écarter les meubles du mur', x: 'Un aspirateur sous la commode et derrière le canapé, plusieurs fois par an, retire la poussière où les larves s’installent.' },
        { t: 'Isoler ce qui arrive', x: 'Un tapis d’occasion ou un carton de cave reste quelques jours à part, inspecté à la lumière, avant de rejoindre une chambre.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Trappes (78190) : alerte prise en compte tous les jours',
      paras: [
        'Certaines situations passent directement en rouge : un stock de commerce contaminé à la veille du marché, des larves dans l’alimentation d’un enfant, un vêtement de cérémonie attaqué. Pour ces **urgences**, nous répondons sept jours sur sept, soirée et jours fériés compris, au même tarif.',
        'Composez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp avec une image. L’**exterminateur de mites** évalue la gravité, vous donne les premières consignes, puis réserve un créneau de traitement à Trappes.',
      ],
    },
    mairieNote: 'La **mairie** de Trappes n’a pas à traiter les mites d’un logement occupé. Le **bailleur**, le **syndic** ou le gardien sont vos interlocuteurs, et nous pouvons intervenir à votre demande dans vos pièces. Un immeuble dégradé dont l’état favorise les insectes peut, en revanche, être signalé au service d’hygiène.',
  },
}

export default fiche
