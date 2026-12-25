// Mites à Châtenay-Malabry (25/12/2026). Angle : la racine et la feuille. Dans une ville-parc, on raisonne en jardinier : le papillon n’est que la feuille, le foyer est la racine.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/chatenay-malabry.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92019', 'Châtenay-Malabry')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Couper une feuille n’a jamais arraché une mauvaise herbe. Écraser un papillon au-dessus de l’évier non plus : la racine, elle, reste dans un paquet de semoule ou sous un tapis de laine. À Châtenay-Malabry, ville-parc entre plateau et vallons, nous traitons les mites comme un jardinier traite le chiendent, par le dessous.',
  societe: {
    titre: 'Mites à Châtenay-Malabry (92290) : une société de désinsectisation qui cherche la racine',
    paras: [
      'Plus de la **moitié du territoire** de Châtenay-Malabry est faite d’espaces verts et de parcs, d’après Wikipédia. Tout jardinier de la commune sait qu’une plante indésirable repousse aussi longtemps que sa racine est en terre. Avec les mites, la règle est la même. Ce qui vole n’est que la partie visible : un adulte sorti d’un cocon, qui ne mange ni votre farine ni votre pull. Ce qui nourrit l’invasion se trouve plus bas, à l’abri, et porte un nom simple : le **foyer**.',
      'Encore faut-il savoir quelle espèce a pris. La **mite alimentaire** s’enracine dans le sec et le comestible : farine, semoule, noix, chocolat, croquettes. La **mite des vêtements** préfère la laine, la soie, la plume, la fourrure, le feutre et le cuir. Elles n’ont ni le même sol ni le même rythme, et l’une ne remplace jamais l’autre. Une **société de désinsectisation** sérieuse commence donc par les distinguer, sans quoi elle désherbe la mauvaise plate-bande.',
      'Nos techniciens, titulaires du **Certibiocide**, rejoignent Châtenay-Malabry depuis **Saint-Maurice** tous les jours de la semaine, soirées et week-ends compris, sans supplément. L’insecte ne vole pas mais avance en colonne sur la plinthe ? Ce n’est pas une mite : reportez-vous à la page [fourmis à Châtenay-Malabry](/fourmis/chatenay-malabry). Pour toute autre petite bête sans nom, l’outil [identifier un nuisible](/identifier-nuisible) permet de comparer en images.',
    ],
  },
  chiffres: [
    { valeur: '35 825', texte: 'Châtenaisiens sur 6,37 km² : la population d’une ville moyenne, installée entre bois, parcs et résidences.', source: GEO },
    { valeur: '88,7 %', texte: 'des logements de la commune étaient des appartements en 2021, contre 10,5 % de maisons : le foyer se cherche d’abord dans un placard et une cave, plus rarement sous un toit.', source: wiki('Châtenay-Malabry', 'logement en 2021 : 88,7 % d’appartements, 10,5 % de maisons') },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire : la graine lève vite, il faut agir avant la pousse suivante.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'environ, c’est la longueur maximale d’une larve de mite des vêtements, d’un blanc crème : la vraie racine des trous est à peine plus longue qu’un ongle.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Où s’enracinent les mites à Châtenay-Malabry : cinq terrains différents',
    intro: 'L’Insee découpe la commune en **quatorze îlots**, de Malabry à la Croix blanche. Nous retenons cinq terrains, parce qu’un placard de cité-jardin, une armoire de maison ancienne et un cellier proche des bois n’offrent pas la même terre aux larves.',
    zones: [
      {
        nom: 'La Butte-Rouge, une cité-jardin et ses caves',
        texte: 'Construite de **1931 à 1965**, la **Butte-Rouge** loge un quart des habitants, selon Wikipédia, dans des immeubles posés au milieu des arbres. Une infestation y a deux racines possibles : la cuisine de l’appartement, ou la cave où l’on aurait descendu une couverture et un vieux tapis. Nous demandons à voir les deux avant de choisir le traitement. Si les papillons viennent d’un local commun, le constat part au **bailleur**, car aucun locataire ne peut traiter seul ce qui pousse dans les parties communes.',
        photo: photoVille('chatenay-malabry', 'butte-rouge-2.jpg', 'Immeubles et bassin dans la cité-jardin de la Butte-Rouge à Châtenay-Malabry', 'La **Butte-Rouge** : dans un immeuble de cité-jardin, le foyer des mites peut être dans la cuisine comme à la cave.', 'Auteur inconnu', 'CC0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2tenay-Malabry_-_Cit%C3%A9-jardin_de_la_Butte-rouge_(8).jpg'),
      },
      {
        nom: 'Le vieux Châtenay, autour du lavoir',
        texte: 'Sur la crête qui sépare les deux vallons, le centre ancien mêle des maisons d’autrefois et des résidences récentes. Le **lavoir** rappelle un geste qui compte parmi les meilleures défenses contre la mite des vêtements : laver la laine avant de la ranger. Dans une maison ancienne, nous ouvrons les placards muraux et regardons sous les tapis, où l’insecte vit au calme, à l’écart du passage. Une larve peut y rester **jusqu’à deux ans** avant de donner un papillon.',
        photo: photoVille('chatenay-malabry', 'lavoir-vieux-chatenay.jpg', 'Le lavoir couvert du vieux Châtenay entouré de résidences', 'Le **lavoir du vieux Châtenay** : un lainage lavé puis rangé propre n’attire plus les larves par ses traces de sueur.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_de_Ch%C3%A2tenay.jpg'),
      },
      {
        nom: 'Le Petit-Châtenay et l’avenue de la Division-Leclerc',
        texte: 'Résidences, maisons, commerces : la principale artère de la ville dessert un peu de tout, et le **tramway T10** s’arrête au Petit-Châtenay depuis **2023**. Une mite alimentaire arrive ici comme partout, dans un paquet déjà habité au moment de l’achat. En appartement, la chaleur constante entretient la culture toute l’année, puisque le papillon apparaît dès que l’air atteint environ **20 °C**. Nous vidons le meuble étagère par étagère, puis nous curons les trous de fixation à l’embout fin.',
        photo: photoVille('chatenay-malabry', 'petit-chatenay.jpg', 'Résidences et toits de maisons dans le quartier du Petit-Châtenay', 'Le **Petit-Châtenay** : en logement chauffé, la mite alimentaire n’attend pas le printemps pour lever.', 'Kieffer92', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Angela.jpg'),
      },
      {
        nom: 'La Vallée-aux-Loups et ses rues riveraines',
        texte: 'Dans le vallon nord, le **ru d’Aulnay** traverse à l’air libre le parc et l’arboretum. Les maisons proches vivent avec les oiseaux, et c’est par eux que la mite des vêtements peut s’installer : un **nid abandonné** sous une tuile contient des plumes dont ses larves se nourrissent. De là, elles gagnent une penderie. Côté cuisine, un sac de **graines pour mésanges** gardé dans l’entrée ferait une excellente pépinière à mites alimentaires. Nous vérifions le toit et la réserve avant l’armoire.',
        photo: photoVille('chatenay-malabry', 'parc-vallee-aux-loups-pelouse.jpg', 'Chemin, pelouse en pente et sous-bois dans le parc de la Vallée-aux-Loups', 'Le **parc de la Vallée-aux-Loups** : près des grands arbres, un nid vide sous la toiture peut nourrir les mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Vall%C3%A9e_Loups_-_Ch%C3%A2tenay-Malabry_(FR92)_-_2023-08-12_-_1.jpg'),
      },
      {
        nom: 'Le plateau de Malabry, côté forêt de Verrières',
        texte: 'À l’ouest, l’entrée de ville ressemble à une clairière avant de plonger entre les immeubles. Une promenade rapporte parfois des épis, des graminées ou des fleurs que l’on fait sécher : la mite alimentaire peut pondre dans ces **décorations végétales** aussi bien que dans une boîte de céréales. Si vos placards sont propres et que des papillons sortent encore, regardez le vase du salon. Nous le demandons à chaque visite, avec les croquettes et le café en grains.',
        photo: photoVille('chatenay-malabry', 'plateau-malabry-carte.jpg', 'Carte postale ancienne d’une rue du plateau de Malabry', 'Le **plateau de Malabry** sur une carte postale ancienne : un bouquet d’épis séchés peut cacher la racine d’une invasion.', 'Département des Hauts-de-Seine, données ouvertes', 'Licence Ouverte', 'https://commons.wikimedia.org/wiki/File:Carte_postale_-_Ch%C3%A2tenay-Malabry_-_Robinson-Plateau_de_Malabry.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Planche d’herbier : les mites que l’on trouve dans une maison châtenaisienne',
    intro: 'Un botaniste compare, un bon technicien aussi. Voici quatre planches à rapprocher de votre insecte ou de votre tissu. Si aucune ne correspond, photographiez votre spécimen et envoyez-le sur WhatsApp : l’identification ne coûte rien.',
    items: [
      {
        nom: 'Planche 1 : la pyrale des fruits secs, vivante',
        texte: 'C’est la mite alimentaire. Son aile se lit en deux bandes : **gris clair** près de la tête, **cuivre** vers la pointe. Vous la verrez posée sur un mur de cuisine ou zigzaguer vers la lampe. Elle ne touche pas à vos réserves, mais une seule femelle y laisse **entre cent et trois cents œufs**. La prendre pour un papillon égaré du jardin est l’erreur classique dans un logement ouvert sur la verdure.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : grise à la base, cuivrée au bout, elle signale un foyer dans les denrées.' },
      },
      {
        nom: 'Planche 2 : la même, desséchée',
        texte: 'Sur une étagère ou dans un globe de lampe, l’insecte mort garde sa **frontière de couleur** et permet l’identification. Prenez-le comme une feuille tombée : elle indique qu’un arbre est proche. Autour, cherchez un voile de soie dans la farine, des grains qui collent ensemble, ou une larve **blanc sale à rosée**, longue de 12 à 14 mm, en route vers l’angle du plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : même morte, elle justifie de contrôler toutes les réserves de la cuisine.' },
      },
      {
        nom: 'Planche 3 : la mite des vêtements',
        texte: 'Plus petite, **7 à 10 mm**, et d’un doré uniforme, elle a horreur du jour. Ouvrez la penderie : si une paillette blonde s’enfuit dans les plis, c’est elle. L’adulte n’a pas de repas à prendre. Sa ponte compte **40 à 50 œufs**, déposés à même la fibre, et c’est la génération suivante qui troue. Un simple repli de manteau suffit à la cacher.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclat doré qui file vers l’ombre quand on ouvre l’armoire.' },
      },
      {
        nom: 'Planche 4 : le tissu attaqué',
        texte: 'Ici, plus d’insecte, seulement la trace du repas. La laine est amincie par endroits, percée à d’autres ; des **grains de la teinte du vêtement** sont restés accrochés, et parfois un petit **tube de soie**. Regardez en premier le col, l’ourlet et les revers. Une dépouille velue sans aucune soie désignerait plutôt un autre amateur de lainage, l’[anthrène](/blog/anthrenes-origine-traitement).',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine brouté** par des larves de mites : les grains sombres sont leurs crottes.' },
      },
    ],
  },
  local: {
    titre: 'Semis, pousse, repousse : comment les mites gagnent un logement de Châtenay-Malabry',
    paras: [
      'Le **semis** passe inaperçu. Un kilo de farine contaminé avant d’être vendu, un manteau d’occasion, un tapis repris chez un parent : la graine est dans l’objet, pas dans le quartier. Une belle vue sur les arbres n’y change rien, pas plus qu’un ménage irréprochable. La mite alimentaire a tout de même ses préférences, les **farines grossières** en tête, suivies des fruits secs, des légumineuses, du cacao, du thé et des épices.',
      'La **pousse** dépend de la chaleur. Dans une cuisine tiède, le cycle de la mite alimentaire peut tenir en **25 jours** ; Wikipédia en anglais cite une durée typique de cinquante, et un maximum de trois cents quand les conditions sont mauvaises. La mite des vêtements prend son temps, d’un mois à deux ans, avec une croissance meilleure vers **28 °C**. On comprend alors qu’un même logement puisse voir une cuisine envahie en une saison et une armoire grignotée en silence pendant deux hivers.',
      'La **repousse** est ce qui décourage. Vous avez vidé, frotté, racheté, et voilà trois papillons de plus. Deux explications reviennent dans ces cas-là. Soit la racine était ailleurs, dans un sac d’appoint oublié derrière l’aspirateur. Soit les larves avaient déjà quitté l’aliment pour monter tisser leur cocon au ras du plafond, hors de portée de l’éponge. Un tri, même méticuleux, laisse ces deux points de côté.',
      'Reste la **contagion de voisinage**. Dans un immeuble, une mite alimentaire peut franchir un palier en volant ; la mite des vêtements, elle, suit plutôt un objet que l’on déplace. Si votre cuisine est saine et que l’insecte persiste, une discussion avec les voisins et le gardien vaut une seconde lessive des placards. Nous pouvons traiter plusieurs logements lors du même passage, sur devis, pour que la mauvaise herbe ne revienne pas par la clôture.',
    ],
  },
  intervention: {
    titre: 'Notre traitement anti-mites à Châtenay-Malabry (92290), de la reconnaissance à la surveillance',
    etapes: [
      { t: 'Nommer ce qui pousse', x: 'Une photo de l’insecte, du paquet ou du trou, et quelques questions sur les pièces concernées. Vous savez alors quelle mite vous avez et à quel tarif vous attendre : **dès 120 € TTC pour une pièce**, cuisine ou penderie, devis gratuit pour un logement complet ([détail des tarifs](/tarifs/mites)).' },
      { t: 'Dégager la racine', x: 'Le technicien commence à l’endroit où vous voyez le plus de papillons, puis il s’en éloigne : réserves, dessous d’étagères, coins de plafond, penderie, tapis, cave, combles si l’on peut y accéder. Il vous montre le foyer quand il le trouve.' },
      { t: 'Arracher, puis assainir', x: 'Les denrées perdues quittent le logement dans un sac noué. L’**aspiration** retire larves, œufs et cocons, la **vapeur sèche** passe sur les surfaces qui la tolèrent, le **froid** s’occupe des lainages délicats. Un **insecticide ciblé** complète dans les fentes si le foyer s’est étendu, jamais sur la nourriture, les vêtements ou la literie.' },
      { t: 'Surveiller la parcelle', x: 'Un **piège à phéromones** reste en place : il capture des mâles et montre si quelque chose repousse. Vous gardez une fiche de conseils, l’attestation à remettre au bailleur ou au syndic, et une **garantie d’un an** avec nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'L’exterminateur face aux mites de Châtenay-Malabry (92290) : cinq repousses expliquées',
    cas: [
      { t: 'La cuisine impeccable d’où sortent encore des papillons', x: 'Situation type en appartement : tout est en bocaux, et l’insecte insiste. Imaginons que la racine soit dans un sachet de graines pour oiseaux ou dans un sac de croquettes rangé près de la porte. Nous reprenons le logement hors cuisine, retirons la source, puis nettoyons les angles de plafond où se cachent les cocons.' },
      { t: 'La couverture remontée de la cave', x: 'Imaginons une locataire de la Butte-Rouge qui récupère au sous-sol une couverture de laine. En la dépliant sur le lit, elle aperçoit des fourreaux de soie. La bonne suite : replier, enfermer dans un sac, ne rien secouer. Le technicien contrôle la chambre et la cave, puis choisit entre lavage chaud, froid prolongé et traitement des murs.' },
      { t: 'Un manteau de famille à sauver', x: 'Cas type d’une penderie peu ouverte. Le col de fourrure est rongé, le reste tient encore. Ni vapeur forte ni produit sur une telle pièce : on isole, on passe au **froid** pendant au moins deux semaines sous emballage étanche, et l’on traite pendant ce temps les fonds de l’armoire et les plinthes.' },
      { t: 'La maison où les oiseaux ont niché', x: 'Imaginons des trous qui réapparaissent dans la chambre du haut, près du vallon. Sous la toiture, un nid déserté, plein de plumes. Sans l’enlever, le traitement de l’armoire ne tiendrait pas. L’accès étant possible, nous retirons ce matériau hors période de nidification, aspirons, puis traitons les passages vers la chambre.' },
      { t: 'Des larves découvertes chez un commerçant', x: 'Situation type d’une réserve de l’avenue : une palette de farine, quelques fils de soie, une livraison attendue. On sépare les lots, on inspecte les palettes voisines, on assainit les rayonnages et les fissures en dehors du service. Le responsable garde une trace écrite, utile lors d’un contrôle d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'À qui la facture du traitement contre les mites à Châtenay-Malabry ?',
    paras: [
      'Commençons par la date. Si les premiers papillons sont apparus des mois après votre arrivée, dans vos propres réserves ou vos propres lainages, l’**occupant** règle en principe l’intervention. Il n’y a là aucune faute : la mite a voyagé dans un achat, et personne d’autre que vous n’a la main sur vos étagères.',
      'Si l’insecte vous attendait à l’entrée dans les lieux, le raisonnement s’inverse. L’article 6 de la **loi du 6 juillet 1989** demande au bailleur, privé ou social, un logement exempt d’espèces nuisibles et de parasites ; service-public.fr fait de l’absence d’animaux nuisibles un critère du **logement décent**. Dans la semaine de l’emménagement, une lettre avec photos datées pèse plus lourd qu’un coup de téléphone.',
      'Enfin, il y a ce qui appartient à tous : local à vélos, buanderie, combles, couloir de caves. Ces espaces relèvent du **bailleur** ou du **syndic**, et leur désinsectisation figure parmi les charges récupérables auprès des locataires. Nous indiquons sur l’attestation où se trouvait le foyer, ce qui évite les discussions. Pour savoir qui commande le traitement selon les cas, lisez [nuisibles en location et en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les mites à Châtenay-Malabry ?', a: 'Une seule pièce, cuisine ou penderie, se traite **dès 120 € TTC**. Pour une maison, un appartement entier ou un local professionnel, le devis est gratuit et se fait sur photos. Rien ne s’ajoute le soir ni le week-end ([tarifs du traitement anti-mites](/tarifs/mites)).' },
    { q: 'Je vis à la Butte-Rouge : dois-je prévenir le bailleur pour des mites ?', a: 'Oui dans deux cas : elles étaient là à votre arrivée, ou elles viennent de la cave, d’une gaine, d’un local commun. Écrivez, joignez des photos datées, gardez une copie. Si elles sortent d’un paquet que vous avez acheté, le traitement de votre cuisine vous revient en principe.' },
    { q: 'J’ai rapporté des épis et des fleurs séchées de promenade : est-ce un problème ?', a: 'Cela peut le devenir. Les décorations en épis ou en fleurs séchées comptent parmi les supports où la mite alimentaire se développe. Secouez le bouquet au-dessus d’une feuille blanche : des fils, des grains collés ou de petites larves doivent le conduire dehors, dans un sac fermé.' },
    { q: 'Les papillons que je vois viennent-ils du parc de la Vallée-aux-Loups ?', a: 'Non, il est inutile de soupçonner les arbres. Une mite alimentaire se reproduit dans une réserve de denrées sèches, une mite des vêtements dans des fibres animales. Un papillon entré par la fenêtre d’une maison proche du parc est sans doute un autre insecte : une photo nous permet de le dire.' },
    { q: 'Ma maison est proche de l’arboretum et des oiseaux nichent sous mes tuiles : que surveiller ?', a: 'Vos lainages. Une fois le nid déserté, ses plumes peuvent faire vivre des larves de mite des vêtements, qui passent ensuite dans les pièces. Attendez le départ de la nichée, puis faites contrôler le dessous de toiture. Nous l’inspectons si l’accès est praticable.' },
    { q: 'Mon appartement du Petit-Châtenay est récent : comment les mites y sont-elles entrées ?', a: 'Dans un sac de courses, un carton ou une valise. L’âge des murs ne compte pas, le contenu des placards si. Un immeuble neuf a même des étagères à trous multiples, où une larve de mite alimentaire se glisse pour se transformer une fois rassasiée.' },
    { q: 'Je prends un logement dans le vieux Châtenay : que contrôler avant de déballer ?', a: 'Passez une lampe dans les placards muraux, au ras du plafond de la cuisine et le long des plinthes de la chambre. Fourreaux, cocons blancs, petits papillons secs : photographiez avant tout nettoyage. S’il n’y a rien, un coup d’aspirateur dans les fentes suffit pour ranger sereinement.' },
    { q: 'Le lavoir, c’était pour le linge : la lessive tue-t-elle vraiment les mites des vêtements ?', a: 'Un **lavage à chaud** détruit œufs et larves, tout comme le nettoyage à sec ou le sèche-linge quand l’étiquette l’autorise. En revanche, la machine ne traite ni l’armoire, ni le tapis, ni la plinthe où d’autres larves attendent. Lavez les textiles, faites traiter le meuble : les deux vont ensemble.' },
    { q: 'J’ai un commerce sur l’avenue de la Division-Leclerc : pouvez-vous passer après la fermeture ?', a: 'Oui, le soir ou le week-end, sans majoration. Indiquez-nous au téléphone les denrées stockées, la surface et l’heure à laquelle la réserve doit être de nouveau utilisable. Le devis est gratuit et le véhicule peut rester banalisé si vous le demandez.' },
    { q: 'Comment reconnaître une larve de mite alimentaire d’un ver ordinaire ?', a: 'Elle ressemble à une chenille mince, d’un blanc sale tirant parfois sur le rose, qui mesure 12 à 14 mm au terme de sa croissance. Surtout, elle laisse un fil de soie derrière elle et grimpe. Sans soie et sans ce goût pour l’escalade, il s’agit d’un autre insecte : envoyez-nous sa photo.' },
    { q: 'Que faire d’un paquet de noix dont je ne suis pas certain ?', a: 'Ne le remettez pas avec les autres. S’il est petit, l’université du Kentucky indique un passage au congélateur à **−18 °C pendant quatre jours**. S’il contient déjà de la soie ou des larves, il part à la poubelle extérieure dans un sac noué. Dans le doute, une photo de l’intérieur aide à décider.' },
    { q: 'Faut-il vider toute l’armoire avant votre passage ?', a: 'Non, et mieux vaut l’éviter : déplacer des lainages infestés d’une chambre à l’autre sème des larves partout. Avant le traitement, laissez en place et dégagez seulement l’accès au meuble. Nous précisons au téléphone ce qui doit être sorti, et dans quels sacs, selon l’espèce.' },
    { q: 'Un traitement contre les mites laisse-t-il des résidus sur mes assiettes ou ma nourriture ?', a: 'Aucun insecticide n’est posé sur la vaisselle, les aliments ou les plans de préparation. Quand il est utile, le produit va dans les fentes d’un meuble vidé, et le technicien vous indique quand le remplir de nouveau. Dans une cuisine peu touchée, aspiration et vapeur sèche peuvent être retenues seules.' },
    { q: 'Le cèdre protège-t-il ma penderie ? J’ai un coffre dans ce bois.', a: 'Peu. L’université du Kentucky classe le cèdre parmi les protections rarement efficaces. Un lainage sale rangé dans un coffre de cèdre reste donc exposé. Comptez davantage sur trois choses : le nettoyage avant rangement, une housse bien fermée et un contrôle régulier des plis.' },
    { q: 'J’ai retrouvé de vieilles boules blanches chez mes parents : puis-je m’en servir ?', a: 'Non. Les anciennes boules au paradichlorobenzène ne sont plus admises comme biocide dans l’Union européenne depuis **2008**. Ne les remettez pas dans une penderie, tenez-les loin des enfants et des animaux, et comptez plutôt sur le lavage, la housse et un vrai traitement du foyer.' },
    { q: 'Les mites peuvent-elles rendre malade ma famille ?', a: 'Aucune des deux ne pique et aucune n’est connue pour transmettre une maladie. Des réactions allergiques restent possibles avec la mite des vêtements. Quant aux denrées souillées de soie et de crottes, elles se jettent. Pour un symptôme, voyez un médecin : nous soignons les placards, pas les personnes.' },
    { q: 'Pourquoi mes pulls portés tous les jours n’ont-ils aucun trou ?', a: 'Parce que le mouvement et la lumière dérangent la larve. L’université du Kentucky relève que les vêtements portés régulièrement sont rarement atteints. Le danger commence quand un lainage reste des mois au même endroit, surtout s’il garde une odeur de transpiration.' },
    { q: 'Combien de temps verrai-je encore des papillons après le traitement ?', a: 'Quelques-uns peuvent sortir de cocons formés plus tôt, c’est normal. Le nombre doit diminuer de semaine en semaine. Si les captures du piège remontent ou si vous trouvez une larve jeune, prévenez-nous : la garantie d’un an prévoit un nouveau passage si besoin.' },
    { q: 'Traitez-vous les mites dans les communes qui touchent Châtenay-Malabry ?', a: 'Oui. Nous avons une page pour chacune des voisines du département : [Sceaux](/mites/sceaux), [Antony](/mites/antony), [Le Plessis-Robinson](/mites/le-plessis-robinson) et [Clamart](/mites/clamart). Pour les autres villes d’Île-de-France, la page [mites, notre service](/services/mites) donne la liste.' },
    { q: 'Comment obtenir un avis avant de vous faire déplacer ?', a: 'Une photo nette de l’insecte, une autre de l’endroit, et trois lignes : votre secteur, depuis quand, ce que vous avez déjà fait. Envoyez le tout par WhatsApp ou appelez le **07 68 07 72 19**. L’**exterminateur** vous répond avec une identification et un devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Châtenay-Malabry', 'ville-parc, vallons, cité-jardin, îlots, logement, tramway T10'),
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
      titre: 'Mites à Châtenay-Malabry (92290) : ce qu’il faut retenir avant d’arracher',
      points: [
        '**Le papillon est la feuille**, le foyer est la racine : c’est le second que l’on traite.',
        '**Cuisine** : pyrale des fruits secs. **Penderie, tapis** : mite des vêtements.',
        '**Dès 120 € TTC** pour une pièce, devis gratuit pour tout le reste ([tarifs](/tarifs/mites)).',
        '**Oubliés classiques** : croquettes, graines pour oiseaux, épis séchés, tapis de cave, nid sous le toit.',
        '**Quatre moyens combinés** : aspiration, vapeur sèche, froid, insecticide dans les seules fentes.',
        '**Une urgence** un samedi soir se règle au même tarif qu’un mardi matin.',
        '**Garantie d’un an** sur le traitement, attestation pour bailleur ou syndic.',
      ],
    },
    barometre: 'Nous ne donnons ici que des mesures publiées, avec leur source en fin de page. Pour comprendre d’où sort l’insecte de la cuisine, ouvrez [mites alimentaires : origine et solutions](/blog/mites-alimentaires-cuisine) ; pour celui de la chambre, [mites des vêtements : origine, traitement, prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Deux espèces en même temps dans le même logement, c’est possible. L’article [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à faire deux tas avant d’appeler.',
    methodes: {
      titre: 'Sarcler, chauffer, geler : quels outils pour l’élimination des mites châtenaisiennes ?',
      intro: 'Un jardinier n’a pas qu’une bêche. Nous venons avec l’ensemble des outils et n’utilisons que ceux dont votre logement a besoin.',
      items: [
        { t: 'La main et l’aspirateur', x: 'C’est l’arrachage. Paquets retirés un à un, embout fin dans les perçages, brosse douce sur l’envers des tapis. Une bonne part des larves part avec le sac, que l’on évacue sans le laisser au placard.' },
        { t: 'La chaleur de la vapeur sèche', x: 'Elle atteint l’insecte dans une rainure, sur un joint, au creux d’un fauteuil, sans aucun produit. Un tissu fragile, un placage ancien ou un parquet délicat la refusent : nous testons avant.' },
        { t: 'Le gel pour la laine et la soie', x: 'Réservé aux pièces qu’on ne peut ni laver ni chauffer. Il faut un emballage étanche et **deux semaines au moins**, entre −18 et −20 °C, comme pour les textiles de collections historiques.' },
        { t: 'L’insecticide, au compte-gouttes', x: 'Seulement là où l’aspirateur ne passe pas : jonction d’une plinthe, arrière d’un caisson fixe, fissure. Seul un technicien Certibiocide l’applique, et vous êtes prévenu du délai à respecter.' },
        { t: 'Le piège, comme un tuteur', x: 'Il accompagne et ne guérit pas. Sa colle retient des mâles, le reste de la population l’ignore. Nous lisons les captures pour savoir si le terrain est propre.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses mites à des professionnels à Châtenay-Malabry : six bonnes raisons',
      items: [
        { t: 'On creuse avant de traiter', x: 'Aucun traitement au hasard : le technicien cherche d’où cela pousse, et vous le montre.' },
        { t: 'On distingue les espèces', x: 'Mite de réserve, mite de laine, anthrène : trois terrains, trois façons de faire.' },
        { t: 'On annonce le tarif d’avance', x: 'Vos photos permettent un devis gratuit, que vous acceptez ou non avant toute visite.' },
        { t: 'On respecte ce qui est fragile', x: 'Tapis noué, étole de soie, meuble ancien : le support choisit l’outil, jamais l’inverse.' },
        { t: 'On vient quand vous êtes là', x: 'Soir, samedi, dimanche, au même tarif, avec un véhicule banalisé si vous préférez.' },
        { t: 'On reste derrière le résultat', x: 'Douze mois de garantie, un suivi des captures, une attestation prête pour le propriétaire.' },
      ],
    },
    attente: {
      titre: 'D’ici notre arrivée à Châtenay-Malabry : préparer le terrain sans disperser les mites',
      faire: [
        'Repérer la **zone la plus visitée** par les papillons et la noter.',
        'Incliner les paquets : des **grains en grappe** trahissent la soie.',
        'Enfermer le sachet atteint dans un **sac**, puis dans la poubelle extérieure.',
        'Glisser le lainage troué dans une **housse close**, sans le secouer.',
        'Rassembler **graines, croquettes et épis** pour un contrôle en une fois.',
      ],
      eviter: [
        'Jeter une denrée infestée au **compost** du jardin.',
        'Brumiser un **aérosol** au-dessus des provisions.',
        'Écraser les papillons et croire l’affaire **terminée**.',
        'Monter au grenier déloger un **nid occupé**.',
        'Porter les pulls suspects dans une **autre chambre**.',
      ],
      note: 'Vous avez tué trente papillons et il en vient encore ? Rien d’étonnant : plus on en voit, plus le foyer est ancien. Gardez votre énergie pour retrouver le paquet.',
    },
    tarifsIntro: 'Le tarif à Châtenay-Malabry suit la taille du terrain à désherber : une cuisine, une penderie, les deux, ou la maison de la cave au toit. Vos photos suffisent pour une première estimation.',
    garantie: {
      titre: 'Une repousse de mites après notre passage à Châtenay-Malabry : que se passe-t-il ?',
      paras: [
        'Nous faisons d’abord la part des choses. Un adulte isolé, dans les semaines qui suivent, sort d’un cocon plus ancien que le traitement : c’est une feuille sans racine, elle ne donnera rien. Une larve blanche dans un paquet ouvert depuis notre visite, ou un nouveau trou dans un pull propre, raconte autre chose.',
        'Dans ce second cas, un message suffit pour rouvrir le dossier. Le technicien reprend l’inspection en élargissant le cercle, et traite de nouveau si besoin pendant les **douze mois** de garantie. De votre côté, deux engagements : des denrées sous couvercle à joint, et de la laine propre avant tout rangement long.',
      ],
    },
    pros: {
      titre: 'Commerces, associations et résidences de Châtenay-Malabry : traiter les mites sans arrêter l’activité',
      intro: 'Un stock, une lingerie ou un vestiaire se cultivent comme un potager : par rangs, avec un passage régulier. Nous adaptons la visite à vos horaires et laissons un compte rendu.',
      items: [
        { t: 'Réserves et cuisines', x: 'Farines, semoules et fruits secs contrôlés lot par lot. Le règlement (CE) n° 852/2004 attend de chaque exploitant qu’il maîtrise les nuisibles : notre attestation en garde la preuve.' },
        { t: 'Animaleries et jardineries', x: 'Graines, granulés et mélanges pour oiseaux sont une terre rêvée pour la pyrale. Nous vérifions les sacs du dessous, là où rien ne bouge.' },
        { t: 'Résidences et bailleurs', x: 'Caves, buanderies, logements entre deux locataires : une visite groupée coûte moins de temps que cinq appels séparés. Devis selon le nombre de lots.' },
        { t: 'Troupes et associations', x: 'Un vestiaire de costumes en laine et en feutre dort une partie de l’année. Nous inspectons coutures et cartons, puis organisons lavage ou passage au froid.' },
      ],
    },
    prevention: {
      titre: 'Entretenir après l’élimination : le calendrier du jardinier contre les mites',
      items: [
        { t: 'À chaque retour de courses', x: 'On regarde le fond du sachet, puis on transvase dans un contenant dur à fermeture étanche. Un paquet sain le reste.' },
        { t: 'Au premier soleil du printemps', x: 'On lave les lainages de l’hiver avant de les ranger. Propres et enfermés, ils n’attirent plus personne.' },
        { t: 'Pendant l’été', x: 'On sort de la housse un pull au hasard et l’on inspecte le col. Trois plis vérifiés valent mieux qu’une armoire entière regardée de loin.' },
        { t: 'Quand les nichées sont parties', x: 'On contrôle le dessous de toiture et l’on retire les vieux nids, pour ne pas laisser de plumes au-dessus des chambres.' },
        { t: 'Au cœur de l’hiver', x: 'On fait le tour des fonds de paquets et des bouquets secs. Le chauffage entretient la mite alimentaire, votre œil la repère.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Châtenay-Malabry (92290) : quand il faut arracher vite',
      paras: [
        'Des larves dans le lait en poudre du petit dernier, un stock de farine à sauver avant un service, un costume de cérémonie attaqué : voilà une vraie **urgence**. Appelez, même un dimanche. Nous vous disons quoi enfermer, quoi laisser en place, et quand un technicien peut passer.',
        'Un seul numéro, le **07 68 07 72 19**, et WhatsApp pour les photos. Vous échangez avec un **exterminateur** qui connaît les deux espèces, le tarif est donné avant le départ de Saint-Maurice et le traitement couvre la racine, pas seulement ce qui vole.',
      ],
    },
    mairieNote: 'La **mairie** de Châtenay-Malabry entretient ses parcs, pas les placards privés : des mites chez vous se règlent avec un professionnel, votre **bailleur** ou votre **syndic**. Le service d’hygiène ne s’alerte que pour un logement insalubre ou un local abandonné qui gêne tout un immeuble.',
  },
}

export default fiche
