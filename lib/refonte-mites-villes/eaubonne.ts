// Mites à Eaubonne (25/12/2026). Angle : juste à côté. Eaubonne est desservie par quatre gares, toutes bâties sur les communes voisines, en limite immédiate : avec les mites aussi, ce que l’on cherche se trouve à côté de l’endroit où on les voit. On élargit la recherche d’un cercle à chaque fois.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/eaubonne.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95203', 'Eaubonne')
const INSEE = { label: 'Insee, comparateur de territoires, Eaubonne (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95203' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Eaubonne a quatre gares, et aucune n’est chez elle : toutes se trouvent juste de l’autre côté de la limite communale. Avec les mites, c’est pareil. Le papillon vole dans le salon, le foyer est dans la cuisine ; la larve rampe au plafond, le paquet est deux étagères plus bas. Nous cherchons à côté, méthodiquement, jusqu’à la source.',
  societe: {
    titre: 'Société de désinsectisation à Eaubonne (95600) : chercher à côté de l’endroit où l’on voit les mites',
    paras: [
      'L’erreur la plus compréhensible, face aux **mites**, est de traiter l’endroit où elles se montrent. On vaporise le salon parce qu’un papillon s’y pose. On relave une étagère parce qu’une chenille la traverse. Or l’adulte de la **mite alimentaire** s’éloigne de son paquet d’origine, et sa larve le quitte dès qu’elle a fini de manger. Quant à la **mite des vêtements**, vous la verrez filer sous une commode alors que ses larves sont dans le tapis d’à côté.',
      'Notre **société de désinsectisation** travaille donc par cercles. Premier cercle : le meuble. Deuxième : la pièce. Troisième : les espaces attenants, cellier, entrée, garage. À Eaubonne, **26 211 habitants** sur **4,41 km²** (Insee), cette méthode a du sens, car le tissu est mêlé : un pavillon de meulière touche un petit immeuble, une résidence des années 1960 borde un jardin. La source peut se trouver chez vous, ou à un mur de chez vous.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice** et rejoignent la vallée de Montmorency par l’A86 et l’A15, sept jours sur sept. Parfois, c’est le diagnostic lui-même qui se trouve à côté : une cuisine visitée la nuit par des rongeurs relève de la [dératisation à Eaubonne](/deratisation/eaubonne), et des piqûres découvertes au réveil, des [punaises de lit à Eaubonne](/punaises-de-lit/eaubonne).',
    ],
  },
  chiffres: [
    { valeur: '37,7 %', texte: 'des logements d’Eaubonne sont des maisons, 61,9 % des appartements (Insee, 2023). Selon le cas, « à côté » veut dire le garage ou le palier.', source: INSEE },
    { valeur: '37,6 %', texte: 'des résidences principales ont été achevées entre 1946 et 1970 : des cuisines d’une autre époque, avec des cloisons, des gaines et des recoins à contrôler.', source: INSEE },
    { valeur: '20 °C', texte: 'environ : le seuil au-dessus duquel le papillon de la mite alimentaire fait son apparition. Un logement chauffé l’atteint toute l’année.', source: WIKI_PLODIA },
    { valeur: '1,3 cm', texte: 'la taille maximale approchée d’une larve de mite des vêtements, qui se déplace d’un tapis à un bas de rideau sans se faire remarquer.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Eaubonne : où se trouve « à côté », quartier par quartier',
    intro: 'La ville est officiellement partagée en cinq quartiers. Pour chacun, voici la pièce voisine à laquelle on ne pense pas, et que nous allons voir.',
    zones: [
      {
        nom: 'Le quartier de la gare, à côté de la cuisine : le cellier',
        texte: 'Au sud, les maisons de **meulière** et de brique ont une distribution généreuse : cuisine, cellier, descente de cave, tout se suit. Le tri s’arrête en général au premier. La **mite alimentaire**, elle, passe les portes. L’outillage posé là ne l’intéresse pas, mais une réserve de noix ou de farine posée sur la même marche, oui. Nous ouvrons chaque volume contigu à la cuisine avant de déclarer une source trouvée.',
        photo: photoVille('eaubonne', 'meuliere-grille-verte.jpg', 'Maison de meulière à bandes de brique, balconnets de fer et portail vert à Eaubonne', 'Une **maison de meulière** du sud d’Eaubonne : quand la cuisine est nette, le cellier et la descente de cave sont les voisins à interroger sur les mites.', 'Pistolero', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Eaubonne_,_les_belles_meuli%C3%A8res_du_quartier_Paul_Bert_-_panoramio_(10).jpg'),
      },
      {
        nom: 'Le centre et ses pavillons du XVIIIe siècle, à côté de l’armoire : le mur',
        texte: 'Le centre garde la trace d’un projet du **XVIIIe siècle**, avec ses pavillons de garde et ses rues tracées au cordeau. Dans une construction ancienne, l’armoire s’appuie contre un mur qui a ses propres creux : placard condamné, conduit, boiserie. Des débris de laine ou de poils peuvent s’y accumuler. Lorsque les trous continuent malgré une armoire saine, nous décalons le meuble et nous examinons ce qu’il cachait, puis le parquet au pied du mur.',
        photo: photoVille('eaubonne', 'pavillons-garde.jpg', 'Pavillons de garde du XVIIIe siècle bordant une rue d’Eaubonne', 'Les **pavillons de garde** d’Eaubonne : dans le bâti ancien du centre, un placard pris dans le mur peut abriter des mites que l’armoire n’explique pas.', 'BastienM', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Eaubonne_-_Pavillons_de_garde.jpg'),
      },
      {
        nom: 'Les immeubles d’après-guerre, à côté de chez soi : le palier',
        texte: 'Aux Bussys et au **Mont-d’Eaubonne**, à la limite de Soisy-sous-Montmorency, des ensembles d’immeubles ont été construits à la fin des années 1950 et dans les années 1960. En appartement, le cercle suivant n’est plus le garage mais le **logement mitoyen**. Une mite alimentaire vole d’une fenêtre à l’autre. Nous terminons toujours la recherche chez vous, pour ne pas accuser à tort, puis nous vous aidons à alerter le gestionnaire si vos réserves sont hors de cause.',
        photo: photoVille('eaubonne', 'boulevard-mairie.jpg', 'Trottoir rouge, clôtures vertes, haie de conifères et grands arbres le long d’un boulevard d’Eaubonne', 'Le **boulevard de la Mairie**, à Eaubonne : maisons et immeubles se côtoient dans la commune, et les mites alimentaires volent d’une cuisine à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Mairie_-_Eaubonne_(FR95)_-_2024-10-26_-_1.jpg'),
      },
      {
        nom: 'Le long du ru, à côté du jardin : l’abri',
        texte: 'Le **ru d’Enghien** traverse la commune, en majeure partie sous terre, et ne se montre que par endroits, entre deux jardins. Il illustre bien notre propos : ce que l’on voit n’est qu’un morceau du parcours. Dans une maison avec jardin, l’abri peut contenir des graines pour oiseaux, un sac de croquettes, des coussins garnis de plumes. Chacun peut suffire à une infestation que l’on croira née dans la cuisine, à dix pas de là.',
        photo: photoVille('eaubonne', 'ru-corbon.jpg', 'Ru canalisé entre deux jardins et maison de meulière à Eaubonne', 'Un **ru canalisé** entre deux jardins d’Eaubonne : graines, croquettes et vieux coussins rangés dans l’abri peuvent expliquer des mites jusque dans la cuisine.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Eaubonne_-_Ru_de_Corbon_01.jpg'),
      },
      {
        nom: 'Les abords des squares, à côté du toit : le nid',
        texte: 'Un **colombier** à pans de bois orne un square de la ville. Il rappelle un voisinage que l’on oublie : celui des oiseaux. Un nid abandonné sous une tuile ou dans un conduit laisse des plumes, et la **mite des vêtements** s’en nourrit. De là, les larves peuvent gagner une chambre mansardée. Si vos lainages de l’étage sont touchés et ceux du rez-de-chaussée intacts, nous regardons vers le haut avant de vider les penderies du bas.',
        photo: photoVille('eaubonne', 'colombier.jpg', 'Ancien colombier à pans de bois et brique rouge dans un square d’Eaubonne', 'Le **colombier** d’Eaubonne : là où des oiseaux ont niché, les plumes restées en place peuvent nourrir des mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Colombier_Square_M%C3%A9zi%C3%A8res_-_Eaubonne_(FR95)_-_2024-10-26_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Eaubonne : quatre images, et l’endroit voisin où regarder',
    intro: 'Reconnaître l’insecte, c’est déjà savoir vers quelle pièce se tourner. Sous chaque photo, nous indiquons donc le voisin à inspecter. L’identification par WhatsApp est offerte, même si vous ne donnez pas suite.',
    items: [
      {
        nom: 'Mite alimentaire : regardez plus bas',
        texte: 'Ailes **gris clair** dans la première moitié, **cuivrées** dans la seconde : c’est la pyrale des fruits secs. Posée sur un mur, elle n’indique pas l’adresse exacte, seulement le quartier. Partez de l’endroit où vous la voyez le plus, et cherchez un aliment sec en dessous ou derrière. Une femelle laisse de **100 à 300 œufs** : ne remettez pas la recherche à la semaine suivante.',
        photo: { ...PH_PYRALE, legende: 'Une **mite alimentaire** au repos, bicolore : son paquet d’origine se trouve dans les environs, pas forcément dans la même pièce.' },
      },
      {
        nom: 'Mite alimentaire morte : regardez derrière',
        texte: 'Trouvée sur le dos au fond du placard, elle est peut-être née tout près de là. Soulevez la tablette, tirez le tiroir : une dépouille de cocon, un voile de **soie** sur un sachet, une larve d’un blanc sale tirant sur le rosé confirment que le foyer est là. Sinon, passez au meuble mitoyen.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : les ailes ternies gardent leur frontière entre base claire et bout sombre.' },
      },
      {
        nom: 'Mite des vêtements : regardez dessous',
        texte: 'De **7 à 10 mm**, toute dorée, elle ne tourne pas autour des lampes. Elle court se mettre à l’abri. Notez vers quel meuble : ses œufs, **40 à 50** par femelle, ont été déposés sur une fibre animale des alentours. Le dessous du tapis, l’ourlet d’un rideau de laine et le bas d’un manteau long sont les premiers voisins à retourner.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclat doré au ras du tapis, qui disparaît sous le premier meuble venu.' },
      },
      {
        nom: 'Laine trouée : regardez la pièce d’à côté',
        texte: 'Trous de contours inégaux, tubes soyeux, grains de la **couleur du tissu** : le vêtement a nourri des larves. Il n’est pas forcément le foyer. L’écharpe oubliée sur l’étagère du dessus, le chapeau de feutre de l’entrée, ont pu servir de point de départ. En présence de dépouilles velues sans soie, changez de suspect : c’est la signature d’un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **trous et des crottes** dans une étoffe de laine : la pièce abîmée n’est pas toujours celle qui a tout déclenché.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi l’on cherche les mites au mauvais endroit dans un logement eaubonnais',
    paras: [
      'Le premier piège est la **lumière**. Un papillon de cuisine se remarque le soir, dans la pièce où l’on se tient. On en déduit qu’il y vit. En réalité, il a pu naître dans un placard que personne n’a ouvert depuis des semaines. Nous vous demandons de noter les observations pendant deux ou trois soirs : la pièce qui revient le plus est rarement loin du but.',
      'Le deuxième est la **cloison**. Dans une ville où presque quatre résidences principales sur dix datent de l’après-guerre jusqu’en 1970, des logements ont été modifiés : cuisine agrandie, placard supprimé, coffrage ajouté autour d’un tuyau. Chaque transformation peut créer un vide qui relie deux pièces. Une larve y passe, un courant d’air aussi. Ce qui paraît venir de nulle part vient de l’autre côté du coffrage.',
      'Le troisième est le **trajet des courses**. Beurre au réfrigérateur, farine au placard, croquettes au garage : à peine rentrés, les achats se dispersent. Un seul peut être contaminé, et l’on fouille le mauvais endroit. Posez-vous la question du dernier sac entamé, où qu’il soit. L’université du Kentucky cite, parmi les aliments attaqués, la nourriture pour animaux et les graines, qui ne se rangent pas forcément en cuisine.',
      'Le dernier est l’**étiquette que l’on colle au voisin**. On lui attribue facilement les papillons. Parfois à raison, dans un immeuble de la Cerisaie ou du Mont-d’Eaubonne. Mais l’inverse arrive autant : vos propres croquettes alimentent peut-être le palier. La bonne méthode consiste à terminer chez soi, preuves à l’appui, avant de frapper à la porte d’en face.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Eaubonne (95600) : une recherche en cercles',
    etapes: [
      { t: 'Cercle zéro : votre photo', x: 'Papillon, larve, tissu ou sachet : envoyez ce que vous avez. Nous identifions l’insecte et annonçons le tarif, **120 € TTC** au minimum pour une pièce. Si plusieurs pièces ou un local professionnel sont concernés, vous recevez un devis gratuit ([voir nos prix](/tarifs/mites)).' },
      { t: 'Cercle un : le meuble suspect', x: 'Tout sort du placard ou de la penderie. Le technicien examine les trous de fixation, le dessous des tablettes, la doublure des manteaux. S’il découvre la source à ce stade, il contrôle les pièces voisines et le traitement reste local.' },
      { t: 'Cercle deux : la pièce, puis sa voisine', x: 'Tapis, plinthes, rideaux, dessus de meubles, puis cellier, entrée ou garage. L’**aspiration** accompagne chaque découverte. La **vapeur sèche** traite les supports robustes, le **froid** reçoit les textiles fragiles, et l’**insecticide** se limite aux fissures, à distance des aliments, du linge et des lits.' },
      { t: 'Cercle trois : le temps', x: 'Le contrôle se poursuit après notre départ. Des **pièges à phéromones** placés à deux endroits différents montrent d’où viennent les derniers mâles. Un retour est prévu si besoin, dans le cadre de la **garantie d’un an**, et une attestation peut être établie pour votre bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Eaubonne (95600) : cinq fois où la source était à côté',
    cas: [
      { t: 'Des papillons au salon, un paquet dans l’entrée', x: 'Situation type : le salon est vidé, aspiré, rien. Dans l’entrée, un sac de graines attend le balcon depuis des mois. Il est relié au salon par une porte toujours ouverte. Le sac part, le meuble d’entrée est traité, et l’on contrôle la cuisine par précaution, puisque les papillons ont pu y pondre à leur tour.' },
      { t: 'Une moquette rongée sous la commode', x: 'Imaginons une chambre où les vêtements sont intacts, mais où la moquette de laine s’éclaircit le long du mur. La commode protégeait les larves. On la déplace, on aspire l’empreinte et les bords, on traite à la vapeur si la fibre l’accepte. Les tiroirs sont inspectés, car le trajet est court.' },
      { t: 'Le plafond de la cuisine, encore lui', x: 'Des chenilles réapparaissent dans l’angle après chaque nettoyage. Dans un cas comme celui-ci, on lessive l’arrivée en oubliant le départ. Nous remontons la piste jusqu’au paquet, parfois rangé dans le meuble du mur opposé, puis nous éliminons les cocons accrochés à la corniche et au-dessus des caissons.' },
      { t: 'L’appartement irréprochable et ses voisins', x: 'Supposons un logement où tout est en bocaux depuis un an, dans une résidence, et des papillons à chaque printemps. Notre visite conclut qu’aucune source n’est présente. Le constat écrit part chez le gestionnaire, qui peut proposer un contrôle aux logements contigus. L’**exterminateur** intervient ensuite là où se trouve réellement le foyer.' },
      { t: 'La boutique et sa réserve mitoyenne', x: 'Un commerce de laine ou d’alimentation, une arrière-boutique partagée avec le local d’en face. Dans cette configuration imaginée, chacun nettoie son côté et les mites passent de l’un à l’autre. Un seul rendez-vous pour les deux réserves, sur devis, règle la question en une fois plutôt qu’en alternance.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Eaubonne : quand la source est à côté, qui paie ?',
    paras: [
      'Tout dépend de **l’endroit où l’on trouve le foyer**, pas de celui où l’on voit les insectes. S’il est dans vos placards ou dans vos textiles, le coût de l’élimination vous revient en principe. C’est la situation la plus simple, et à Eaubonne près des deux tiers des ménages (**65,4 %**) sont propriétaires de leurs murs.',
      'S’il préexistait dans le **logement loué**, la charge se déplace vers le bailleur. La loi du 6 juillet 1989, dans son article 6, lui impose de louer un logement sans infestation, et la définition officielle du logement décent, sur service-public.fr, va dans le même sens. Le placard intégré rempli de vieux cocons parle de lui-même : photographiez-le avant de le garnir.',
      'S’il se cache dans une **partie commune**, le syndic prend la main, et le bailleur peut récupérer la désinsectisation de ces espaces dans les charges. Et chez un voisin ? Rien ne vous autorise à entrer, mais un écrit factuel au gestionnaire fait avancer les choses. Voyez aussi [les règles entre locataire, propriétaire et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour un traitement anti-mites à Eaubonne ?', a: 'Le tarif démarre à **120 € TTC** pour une pièce, cuisine ou chambre. Si la recherche s’étend au garage, à un étage ou à un local professionnel, nous établissons un devis, sans frais. Le fonctionnement est décrit sur la page [prix d’un traitement des mites](/tarifs/mites).' },
    { q: 'Pourquoi vois-je des mites dans le salon alors que toute la nourriture est dans la cuisine ?', a: 'Parce que l’adulte vole et ne reste pas près de l’aliment où il a grandi. Le salon est l’endroit où vous le voyez, rien de plus. Cherchez une denrée sèche dans les pièces attenantes, y compris une **décoration d’épis** ou un paquet pour animaux posé dans l’entrée.' },
    { q: 'Ma maison en meulière a un cellier et une descente de cave : dois-je tout vider ?', a: 'Videz d’abord ce qui contient des aliments secs ou de la laine. Les bocaux fermés, les conserves et l’outillage peuvent rester. Laissez-nous un passage le long des murs : nous vérifions les angles, les tablettes et l’arrière de la porte, là où une larve peut s’immobiliser.' },
    { q: 'J’habite un immeuble des années 1960 au Mont-d’Eaubonne : les gaines peuvent-elles amener des mites ?', a: 'Un passage de tuyau mal fermé relie deux logements, et un papillon peut l’emprunter. Ce n’est qu’une possibilité parmi d’autres. Avant de l’incriminer, contrôlez vos denrées et vos lainages. Si tout est sain, montrez-nous ce passage : il figurera dans le constat remis au gestionnaire.' },
    { q: 'Le ru d’Enghien, près de chez moi, attire-t-il les mites ?', a: 'Non, ni l’une ni l’autre n’a besoin d’un cours d’eau. La mite alimentaire vit du sec, celle des vêtements de fibres animales. Dans un jardin proche du ru, c’est plutôt l’abri et ce qu’il contient qui méritent votre attention.' },
    { q: 'Je monte dans le train à la gare d’Ermont-Eaubonne : pourrais-je rapporter des mites sur mon manteau ?', a: 'Le cas est peu vraisemblable. Un manteau porté régulièrement est rarement atteint, et l’adulte fuit la lumière et l’agitation. Le risque naît quand le vêtement reste **immobile et non lavé** dans un placard. Pour les achats, en revanche, un paquet contaminé voyage très bien dans un sac.' },
    { q: 'Vous intervenez dans une seule pièce, ou obligatoirement dans tout le logement ?', a: 'Dans une seule si la source y est confirmée. Nous contrôlons les pièces voisines sans les traiter d’office. Cette vérification prend peu de temps et évite de croire réglé ce qui ne l’est pas.' },
    { q: 'Mon placard d’entrée contient à la fois des manteaux et les croquettes du chat : est-ce gênant ?', a: 'C’est le meilleur moyen de réunir les **deux mites** au même endroit. Déplacez les croquettes dans un bac étanche, loin des textiles. Ensuite, regardez les cols et les doublures des manteaux de laine. Une photo du fond du placard nous aidera à vous répondre.' },
    { q: 'Comment pister la source moi-même, sans matériel ?', a: 'Avec une lampe et un carton. Le soir, repérez le mur où les papillons se posent. Le lendemain, ouvrez tout ce qui est sec à deux mètres à la ronde, puis élargissez. Un fil de soie, une poudre agglutinée ou une **larve qui grimpe** vous disent que vous brûlez.' },
    { q: 'La mite alimentaire peut-elle se transformer loin de la nourriture ?', a: 'Oui, c’est même ce qui égare les recherches. Rassasiée, la larve part vers un angle en hauteur pour y tisser son cocon. Elle peut traverser une étagère ou un mur entier. Le cocon signale un foyer **proche**, il ne le désigne pas.' },
    { q: 'Et la mite des vêtements, s’éloigne-t-elle de la laine ?', a: 'On trouve ses larves au contact de ce qu’elles mangent : tubes de soie dans l’étoffe, bord de tapis, couture. C’est l’adulte qui se déplace pour se cacher. Si vous en voyez un courir, cherchez la fibre animale la plus calme des environs, pas celle que vous portez.' },
    { q: 'Que faire des aliments ouverts qui semblent intacts ?', a: 'Examinez-les au jour. Un paquet net, sans fil ni amas, se transvase dans un bocal hermétique à surveiller. Un paquet douteux mais petit peut passer **quatre jours au congélateur**, à −18 °C. Tout ce qui montre de la soie ou des larves part à la poubelle extérieure, dans un sac noué.' },
    { q: 'Est-il utile de traiter les vêtements par aérosol ?', a: 'Non, et c’est déconseillé par l’université du Kentucky, pour les vêtements comme pour la literie. Un lainage se soigne par le **lavage**, le nettoyage à sec, le sèche-linge ou le froid prolongé. Nos produits, quand ils servent, vont dans les fentes du meuble.' },
    { q: 'Combien de temps laisser un pull au congélateur domestique ?', a: '**Deux semaines au minimum**, si l’appareil tient entre −18 et −20 °C, et dans un sac fermé sans fuite. English Heritage applique ce principe à des textiles de collection. Pensez à laisser le sac clos jusqu’à ce que le pull ait retrouvé la température ambiante.' },
    { q: 'Mes trous sont-ils l’œuvre d’une mite ou d’un anthrène ?', a: 'Cherchez la soie. La larve de mite en laisse, sous forme de tubes ou de plaques. Celle de l’anthrène abandonne des **mues velues** et aucun fil. Les deux attaquent les mêmes lainages, et parfois la même armoire. Le guide [mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) détaille les traces.' },
    { q: 'Les mites peuvent-elles me piquer pendant la nuit ?', a: 'Aucune des deux ne pique. Des marques au réveil ont donc une autre cause, à chercher du côté du lit. La mite des vêtements peut provoquer une **allergie** chez certains ; un médecin saura vous dire si vos symptômes s’y rapportent.' },
    { q: 'Un piège installé près de la fenêtre peut-il attirer des mites de l’extérieur ?', a: 'Placez-le plutôt au cœur de la pièce à surveiller. Ce type de piège ne capture que des mâles, et son intérêt est de **comparer** : deux pièces, deux pièges, et l’on sait laquelle est la plus proche du foyer. Il ne remplace en aucun cas un traitement.' },
    { q: 'Acceptez-vous les rendez-vous le dimanche à Eaubonne ?', a: 'Oui, ainsi que les jours fériés et les soirées, au même prix. Il faut simplement que les placards concernés soient accessibles. Si un gardien détient la clé d’une cave ou d’un local, prévenez-le à l’avance pour que nous puissions élargir la recherche.' },
    { q: 'Quelles sont les communes voisines où vous traitez les mites ?', a: 'Autour d’Eaubonne : [Ermont](/mites/ermont), [Saint-Gratien](/mites/saint-gratien) et [Soisy-sous-Montmorency](/mites/soisy-sous-montmorency). La même équipe se déplace dans l’ensemble de la région, comme l’explique la page [traitement des mites en Île-de-France](/services/mites).' },
    { q: 'Comment décrire mon problème à l’exterminateur au téléphone ?', a: 'Dites où vous voyez les insectes, puis ce qui se trouve **autour** : cellier, abri, palier, chambre au-dessus. Ce second renseignement guide l’**exterminateur** autant que le premier. Appelez le **07 68 07 72 19** ou envoyez un plan griffonné et une photo sur WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Eaubonne', 'quatre gares en limite de commune, ru d’Enghien, quartiers, lotissements, Mont-d’Eaubonne'),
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
      titre: 'Se débarrasser des mites à Eaubonne (95600) : 7 choses à savoir avant de chercher',
      points: [
        '**Où on les voit** n’est pas où elles naissent : élargissez d’une pièce.',
        '**Aliments secs ou fibres animales** : l’espèce vous dit quoi chercher.',
        '**À Eaubonne** : cellier, abri de jardin, nid sous le toit et palier sont les voisins à contrôler.',
        '**Traitement en cercles** : aspiration, vapeur sèche, froid, insecticide ciblé en complément.',
        '**Coût** : une pièce dès 120 € TTC, le reste sur devis gratuit ([page tarifs](/tarifs/mites)).',
        '**Garantie** : douze mois, avec retour si besoin.',
        '**Urgence** : réponse tous les jours, soirées et dimanches compris, sans majoration.',
      ],
    },
    barometre: 'Chaque donnée est rattachée à sa source en bas de page, de l’Insee aux universités. Si votre problème se limite aux placards, continuez par [les mites alimentaires, leur origine et leur traitement](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Pas certain qu’il s’agisse d’une mite ? L’insecte est peut-être, lui aussi, un voisin de catalogue. Comparez-le dans [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des mites à Eaubonne : à chaque cercle, son moyen',
      intro: 'Plus on s’éloigne du foyer, plus le geste s’allège. Au centre, on retire et l’on chauffe ; en périphérie, on contrôle. Voici comment nous répartissons les méthodes.',
      items: [
        { t: 'Au centre : retirer et aspirer', x: 'La source part la première, sac noué. L’aspirateur passe ensuite sur tout ce qui la touchait, charnières, rainures, bord de moquette. Cette étape manuelle conditionne la réussite du traitement.' },
        { t: 'Autour : chauffer à la vapeur sèche', x: 'Tablettes, plinthes, dessous de tapis et assises solides reçoivent un jet chaud, peu humide, qui n’y laisse aucun produit. Les matières sensibles sont écartées avant : un essai discret évite les mauvaises surprises.' },
        { t: 'À part : refroidir les pièces délicates', x: 'Fourrures, soies et tricots fins quittent la pièce en sac étanche. Leur traitement par le froid se compte en semaines. Pendant ce temps, l’armoire vide est prise en charge séparément.' },
        { t: 'Dans les vides : l’insecticide ciblé', x: 'Coffrages, fissures, dos de meubles fixes : ce sont les seuls endroits où notre technicien Certibiocide en dépose, lorsque des larves ont pu s’y glisser. L’accès au placard reste fermé le temps nécessaire.' },
        { t: 'En périphérie : les pièges de repérage', x: 'Placés dans les pièces voisines, ils confirment que rien n’y vole. Ils captent des **mâles**, sans agir sur les pontes. Leur rôle est de nous dire si le cercle était assez large.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Eaubonne : ce que vous gagnez à élargir la recherche',
      items: [
        { t: 'Un traitement au bon endroit', x: 'Une pièce traitée à tort coûte autant qu’une pièce traitée à raison. La recherche préalable vous évite la première.' },
        { t: 'Une limite claire', x: 'Nous vous disons jusqu’où nous sommes allés, ce qui est sain, ce qui ne l’est pas, et ce que nous n’avons pas pu ouvrir.' },
        { t: 'Un regard sur l’extérieur du placard', x: 'Abri, nid, entrée, tapis : l’habitude du terrain nous porte vers ce qui ne ressemble pas à une cachette.' },
        { t: 'Des relations de voisinage préservées', x: 'Un constat neutre vaut mieux qu’un soupçon. Il indique ce qui a été vu, sans désigner personne.' },
        { t: 'Un tarif sans zone d’ombre', x: 'Fixé avant le déplacement, valable le mardi matin comme le samedi soir, avec une garantie d’un an.' },
        { t: 'Une arrivée sans enseigne', x: 'Le véhicule banalisé est possible si vous le demandez, dans une rue de pavillons comme au pied d’un immeuble.' },
      ],
    },
    attente: {
      titre: 'En attendant le traitement à Eaubonne : regarder plus loin sans disperser les mites',
      faire: [
        'Noter **chaque pièce** où un papillon est apparu, même une seule fois.',
        'Contrôler les denrées de la **pièce voisine**, croquettes et graines en tête.',
        'Enfermer les lainages touchés dans un **sac**, sans les promener dans la maison.',
        'Décaler légèrement les **meubles bas** pour voir le bord des tapis.',
        'Demander l’accès à la **cave** ou au local commun si vous vivez en immeuble.',
      ],
      eviter: [
        'Traiter la pièce où l’on voit les papillons **sans avoir trouvé** la source.',
        'Accuser un **voisin** avant d’avoir ouvert vos propres paquets.',
        'Déplacer les provisions suspectes d’un placard **à l’autre**.',
        'Utiliser un **fumigène** du commerce dans une cuisine.',
        'Remettre en place un **tapis** dont l’envers n’a pas été vérifié.',
      ],
      note: 'Des dépouilles velues sous une étagère et des trous dans la laine ? Le coupable est peut-être l’insecte présenté dans [notre dossier sur les anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Eaubonne, le prix d’un traitement contre les mites se calcule d’après le nombre de cercles à parcourir : un meuble, une pièce, ou la maison et ses annexes. Vos photos et vos réponses nous permettent de vous le donner avant tout déplacement.',
    garantie: {
      titre: 'Des mites reviennent à Eaubonne : et si la source était encore à côté ?',
      paras: [
        'Un retour rapide a deux explications possibles. Soit de vieux cocons s’ouvrent encore, et les apparitions vont en diminuant. Soit une seconde source, voisine de la première, est restée en place. Le piège et vos observations permettent de trancher.',
        'Dans le second cas, la garantie prend tout son sens. Pendant **un an**, nous revenons élargir la recherche d’un cercle, vers une pièce, un abri ou un étage qui n’avait pas livré son secret. Le foyer trouvé, le traitement est repris si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels d’Eaubonne : quand les mites viennent de la réserve d’à côté',
      intro: 'Commerces du centre, restauration près des gares, établissements d’enseignement et de santé : les locaux se touchent, les livraisons se croisent. Notre offre est résumée sur la page [entreprises et collectivités](/professionnels).',
      items: [
        { t: 'Restauration et commerces de bouche', x: 'Nous examinons la réserve et ce qui la borde : local à emballages, couloir de livraison, vestiaire. Le règlement (CE) n° 852/2004 fait de la maîtrise des nuisibles une obligation pour les denrées.' },
        { t: 'Établissements scolaires et de soin', x: 'Cuisines, lingeries, salles d’activité : les zones sensibles sont traitées sans produit chaque fois que la vapeur ou l’aspiration suffisent, à des horaires convenus avec la direction.' },
        { t: 'Boutiques de mode, laine et retouches', x: 'Un rouleau de laine infesté met en cause tout le rayon. Nous isolons, puis nous traitons cabine, réserve et vitrine, magasin fermé.' },
        { t: 'Syndics et bailleurs', x: 'Visite coordonnée de plusieurs logements, constats individuels, traitement des seuls appartements concernés : une réponse mesurée, sur devis, plutôt qu’une campagne à l’aveugle.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites à Eaubonne : cinq bonnes distances',
      items: [
        { t: 'Éloigner l’animal du garde-manger', x: 'La nourriture du chat ou de l’oiseau se conserve à part, en bac clos. Une contamination reste ainsi cantonnée.' },
        { t: 'Séparer laine et cuisine', x: 'Pas de plaid ni de manteau dans le meuble des provisions. Deux infestations dans un même placard compliquent la recherche.' },
        { t: 'Laisser un espace sous les meubles', x: 'Un aspirateur qui passe est un voisin gênant pour les larves. Un meuble collé au sol leur offre la paix.' },
        { t: 'Mettre un joint entre deux paquets', x: 'Le bocal fermé est la meilleure des cloisons. Il isole l’accident et vous le montre.' },
        { t: 'Faire un tour des annexes', x: 'Abri, cellier, combles, cave : une visite à chaque changement de saison, lampe en main, avec un œil sur les nids délaissés.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Eaubonne (95600) : une réponse sans attendre que cela gagne la pièce voisine',
      paras: [
        'Tant que le foyer tient dans un meuble, tout reste simple. Si vous le voyez s’étendre, si une cuisine professionnelle est touchée ou si une pièce de valeur se dégrade, parlez d’**urgence** : nous sommes disponibles chaque jour de la semaine, y compris le soir, sans surcoût.',
        'Appelez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp. Nous vous aidons à contenir ce qui peut l’être, vous donnons le prix du traitement et convenons d’un passage à Eaubonne.',
      ],
    },
    mairieNote: 'La **mairie** d’Eaubonne n’est pas la bonne porte pour des mites dans un appartement ou un pavillon. Celle du **bailleur** ou du **syndic** l’est si l’origine se trouve hors de vos affaires. Le service d’hygiène, lui, peut être averti lorsqu’un local insalubre affecte plusieurs logements.',
  },
}

export default fiche
