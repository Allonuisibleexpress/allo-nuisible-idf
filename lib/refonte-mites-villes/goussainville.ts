// Mites à Goussainville (25/12/2026). Angle : déplacer n’est pas traiter. La ville a déplacé son centre du Vieux Pays vers les Noues ; un sac descendu au garage ou un tapis monté au grenier change seulement le foyer d’adresse. Que laisser en place, que sortir, dans quel ordre, du pavillon loti en 1923 aux grands ensembles.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/goussainville.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95280', 'Goussainville')
const INSEE = { label: 'Insee, comparateur de territoires, Goussainville (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95280' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Goussainville a déménagé son centre du Vieux Pays vers les Noues. Bien plus discrètement, un sac de croquettes passe du placard au garage, un tapis de la chambre au sous-sol, et les mites déménagent avec eux. Déplacer n’est pas traiter. Nous vous disons quoi laisser en place, quoi sortir, et nous éliminons le foyer là où il se trouve.',
  societe: {
    titre: 'Société de désinsectisation à Goussainville (95190) : arrêter les mites sans les promener',
    paras: [
      'Devant une infestation, le premier réflexe peut être de tout bouger. On descend les paquets douteux « en attendant », on suspend les pulls ailleurs, on roule le tapis dans un coin. Ce geste part d’une bonne intention et donne aux **mites** une deuxième adresse. Notre **société de désinsectisation** vous demande donc une chose simple avant sa venue : ne transférez rien d’une pièce à une autre. Un objet infesté s’isole dans un sac, il ne se range pas plus loin.',
      'La ville connaît bien les déplacements. Le chemin de fer a attiré les habitants vers les gares, puis les terres de la **Grange des Noues** ont été découpées en parcelles à partir de 1923, et le **Vieux Pays** s’est en partie vidé après 1974. Goussainville compte aujourd’hui **31 301 habitants** sur **11,42 km²** (Insee), avec plus de maisons que d’appartements. Une maison peut avoir un garage, un abri, des combles : des endroits où l’on croit mettre un problème à distance.',
      'Nos techniciens titulaires du **Certibiocide** arrivent de **Saint-Maurice** par l’A86 et l’A1, week-end compris, pour le même prix qu’un mardi. Vous entendez gratter derrière les cartons du garage ? C’est le domaine de la [dératisation à Goussainville](/deratisation/goussainville). Vous vous réveillez avec des boutons ? Regardez du côté des [punaises de lit à Goussainville](/punaises-de-lit/goussainville).',
    ],
  },
  chiffres: [
    { valeur: '57,9 %', texte: 'des logements goussainvillois étaient des maisons en 2023, et une annexe, quand il y en a une, invite à y déplacer les réserves.', source: INSEE },
    { valeur: '31 301', texte: 'habitants à Goussainville sur 11,42 km², soit 2 741 par km², au milieu de la Plaine de France.', source: GEO },
    { valeur: '20 °C', texte: 'environ : la température à partir de laquelle le papillon de la mite alimentaire se forme. Un paquet passé du garage froid à la cuisine chauffée lui rend service.', source: WIKI_PLODIA },
    { valeur: '2 semaines', texte: 'entre −18 et −20 °C pour assainir un textile par le froid. En dessous de cette durée, on a seulement déplacé le pull.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Goussainville : d’où elles partent, où vous risquez de les emmener',
    intro: 'Chaque type de logement offre ses propres trajets, de la cuisine au garage ou du salon à la cave. Le connaître permet de contrôler les deux bouts.',
    zones: [
      {
        nom: 'Les Noues et les lotissements de 1923',
        texte: 'Autour de la **Grange des Noues**, des milliers de petites parcelles ont été vendues à des ouvriers et à des épargnants. Un pavillon a pu, depuis, gagner un garage, un appentis ou une véranda. Si votre réserve de **croquettes** ou de graines a quitté la cuisine pour l’une de ces annexes, la mite alimentaire a pu suivre. Nous commençons par l’annexe, car traiter la cuisine en premier laisserait la porte ouverte derrière nous.',
        photo: photoVille('goussainville', 'grange-noues-2.jpg', 'La grange des Noues à Goussainville, son long toit de tuiles et son mur couvert de vigne vierge', 'La **grange des Noues** : dans les pavillons du quartier, une réserve passée de la cuisine au garage emporte ses mites avec elle.', 'P.poschadel', 'CC BY-SA 2.0 FR', 'https://commons.wikimedia.org/wiki/File:Goussainville_(95),_grange_des_Noues_XVIIIe_s.,_rue_Victor-Basch.jpg'),
      },
      {
        nom: 'Le Vieux Pays, ce qui reste derrière',
        texte: 'Une partie des maisons de l’ancien village a été murée ; quelques foyers y vivent encore. Dans un bâti de pierre ancien, les cavités abritent des oiseaux, et un **nid** délaissé contient les plumes que recherchent les larves de la mite des vêtements. Si vos lainages sont troués dans une maison de ce secteur, l’origine peut se trouver au-dessus du plafond. On ne dérange pas un nid occupé : on attend le départ, puis on retire et on aspire.',
        photo: photoVille('goussainville', 'ferme-montmorency.jpg', 'L’ancienne ferme des Montmorency rue Brûlée à Goussainville, long bâtiment de pierre à l’enduit écaillé, au grand toit de tuiles et aux volets bleus', 'Une ancienne ferme du **Vieux Pays** : sous un vieux toit de tuiles, un nid abandonné peut nourrir les mites d’une armoire.', 'P.poschadel', 'CC BY-SA 2.0 FR', 'https://commons.wikimedia.org/wiki/File:Goussainville_(95),_Vieux_pays,_ancienne_ferme_des_Montmorency,_rue_Brul%C3%A9e.jpg'),
      },
      {
        nom: 'La gare, Ampère et les Grandes Bornes',
        texte: 'Les HLM de la gare datent de 1959, la cité Ampère de 1966, les **Grandes Bornes** de 1968. En appartement, le déplacement peut se faire vers le balcon, la cave ou le palier. Poser un sac de riz infesté devant sa porte, même pour une heure, offre l’escalier entier à des insectes ailés. Nous conseillons l’inverse : sac noué dans la cuisine, puis descente directe jusqu’au conteneur extérieur, sans étape.',
        photo: photoVille('goussainville', 'vue-aerienne.jpg', 'Vue aérienne de Goussainville, ses champs, ses zones d’activité et ses quartiers de pavillons', 'Goussainville vue d’avion, entre champs et quartiers habités : en immeuble, un sac infesté ne doit jamais faire étape sur le palier.', 'Pymouss', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Goussainville_95_-_vue_a%C3%A9rienne.JPG'),
      },
      {
        nom: 'Le centre et l’hôtel de ville, l’arrivée des courses',
        texte: 'La mairie a rejoint le nouveau centre en **1964**. Commerces et logements s’y côtoient, et les provisions y font le trajet du magasin au placard. C’est un déplacement que l’on maîtrise : quelques minutes pour regarder un sachet de semoule, le vider dans un bocal, jeter l’emballage. Un produit déjà contaminé reste alors prisonnier du verre. Un produit sain, lui, ne sera pas atteint par son voisin.',
        photo: photoVille('goussainville', 'hotel-de-ville.jpg', 'L’hôtel de ville de Goussainville, sa façade courbe à piliers et sa tour d’angle portant la devise républicaine', 'L’**hôtel de ville**, dans le centre actuel : entre le commerce et le placard, un bocal fermé coupe la route de la mite alimentaire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Goussainville_(FR95)_-_2025-09-21_-_1.jpg'),
      },
      {
        nom: 'Les rues pavillonnaires et leurs combles',
        texte: 'Des pignons, des volets, un étage sous le toit : dans ces maisons, la laine monte. La couverture que l’on ne veut plus voir, le manteau d’un ancien, le tapis de la première salle à manger finissent parfois **sous les tuiles**. Là-haut, personne ne les dérange. L’été, la chaleur profite aux larves, dont le développement est le meilleur vers 28 °C. Nous examinons ce dépôt avant de traiter la chambre située en dessous.',
        photo: photoVille('goussainville', 'pavillon-leon-bourgeois.jpg', 'Un pavillon à pignon de la rue Léon-Bourgeois à Goussainville, son toit de tuiles orangées, ses volets blancs et sa grille verte', 'Un pavillon de la **rue Léon-Bourgeois** : la laine montée sous le toit reste à la portée des mites, loin des regards.', 'P.poschadel', 'CC BY-SA 2.0 FR', 'https://commons.wikimedia.org/wiki/File:Goussainville_(95),_rue_L%C3%A9on_Bourgeois.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Goussainville : l’insecte que vous transportez sans le savoir',
    intro: 'Avant de bouger un carton, sachez lequel des deux insectes il peut contenir. Quatre photos pour comparer avec ce que vous avez sous les yeux.',
    items: [
      {
        nom: 'Dans le sac de provisions, la pyrale',
        texte: 'Le papillon de la **mite alimentaire** se pose à plat sur le mur, l’avant des ailes gris pâle, l’arrière couleur de cuivre. Ses **œufs, de 100 à 300**, sont trop petits pour attirer l’attention. Quand vous transvasez de la farine dans un joli pot sans la regarder, vous transvasez aussi ce qu’elle contient.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** adulte : si elle se trouve dans la cuisine, un paquet y est probablement ouvert à ses larves.' },
      },
      {
        nom: 'Au fond du carton, son cadavre',
        texte: 'Un papillon sec dans un carton de déménagement ou sur l’étagère du garage est un avertissement. La cassure de couleur au milieu de l’aile demeure. Demandez-vous ce que ce carton a contenu avant, et videz-le dehors. Une **soie** fine dans les plis du carton ou une larve **blanchâtre à rosée** confirment le soupçon.',
        photo: { ...PH_PLODIA, legende: '**Mite alimentaire morte** : trouvée dans un carton, elle invite à ne pas le monter dans le logement.' },
      },
      {
        nom: 'Dans la housse, la mite dorée',
        texte: 'Plus petite que l’autre, **blonde** de la tête au bout des ailes, elle reste dans l’obscurité. Elle peut voyager dans une housse, un sac de linge ou un tapis roulé. L’adulte jeûne ; la larve, **blanc crème**, vit dans un tube de soie qu’elle construit à même la laine et dont elle sort pour manger.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : secouer un textile infesté dans une autre pièce suffit à la disperser.' },
      },
      {
        nom: 'Sur le tissu, la trace du séjour',
        texte: 'Un seul trou au milieu d’un pull ne dit pas grand-chose. Plusieurs, groupés près d’une **couture**, avec des grains de même teinte que le tissu et des bouts de soie, racontent un séjour prolongé. Notez où ce vêtement se trouvait depuis six mois, pas depuis hier. Des mues brunes et poilues feraient penser à l’anthrène.',
        photo: { ...PH_DEGATS, legende: '**Traces de mites** sur une étoffe de laine : elles indiquent où le vêtement a séjourné, pas seulement où il se trouve.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites changent de pièce sans quitter la maison goussainvilloise',
    paras: [
      '**Parce qu’on les éloigne au lieu de les supprimer.** Un paquet infesté descendu au garage continue d’y produire des papillons dès qu’il fait assez chaud, et il suffit que la porte vers la cuisine s’ouvre. Ce qui est contaminé quitte la propriété le jour où on le découvre. Le ménage doit suivre la même logique : le sac de l’aspirateur sort, lui aussi.',
      '**Parce que la larve se déplace d’elle-même.** Quand elle a fini de grandir, la chenille de la mite alimentaire abandonne son paquet et marche jusqu’à un angle, une charnière, un trou d’étagère. Vider le placard la laisse donc derrière. C’est la raison pour laquelle notre **traitement** porte autant sur le meuble et les murs que sur les denrées.',
      '**Parce qu’une maison se réorganise sans cesse.** Naissance, travaux, chambre libérée, véranda aménagée : les affaires tournent. Or 30,3 % des résidences principales de Goussainville ont **cinq pièces ou plus** (Insee, 2023), ce qui laisse de la place aux piles provisoires. Une pile provisoire de lainages qui dure un an n’a plus rien de provisoire pour une mite.',
      '**Parce qu’un objet donné repart avec ses occupants.** Un tapis prêté, un sac de vêtements passé d’une cousine à l’autre, un reste de graines offert au voisin qui a des poules. Avant de faire circuler quoi que ce soit, ouvrez, regardez les coutures et le fond. Si un doute subsiste, demandez-nous : une photo suffit pour commencer.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Goussainville (95190) : chaque chose à sa place, puis le foyer',
    etapes: [
      { t: 'On ne bouge plus', x: 'Vous nous joignez avec une photo et la liste de ce qui a déjà été déplacé. Nous reconnaissons l’espèce et annonçons le prix : **120 € TTC et plus** pour une pièce, devis gratuit pour la maison entière ([prix d’un traitement contre les mites](/tarifs/mites)).' },
      { t: 'On remet la carte à plat', x: 'Sur place, nous visitons l’endroit où vous voyez les insectes, puis celui où les objets se trouvaient avant. Garage, abri, combles, cave d’immeuble : le foyer d’origine et ses nouvelles succursales sont repérés ensemble.' },
      { t: 'On traite sur place', x: 'Aspiration des fentes et des rails, **vapeur sèche** sur les supports qui la tolèrent, **froid** pour les lainages délicats. L’insecticide professionnel intervient en complément dans les interstices, à bonne distance des assiettes, du linge et des lits.' },
      { t: 'On autorise les retours', x: 'Chaque objet réintègre sa place une fois nettoyé. Les pièges à phéromones restent pour contrôler, vous recevez une attestation et la **garantie d’un an** commence. Nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Goussainville (95190) : cinq transferts que l’on aurait pu éviter',
    cas: [
      { t: 'Le sac de croquettes exilé au garage', x: 'Situation type d’un pavillon : on a vu des vers dans le sac, on l’a posé près de la voiture. Quelques semaines plus tard, des papillons entrent par la porte de service. Le sac part à la benne, nous traitons l’étagère du garage et les murs, puis nous contrôlons la cuisine.' },
      { t: 'Le tapis roulé contre la chaudière', x: 'Imaginons un tapis mangé sur un bord, enroulé et stocké au sous-sol dans l’endroit le plus chaud de la maison. Il a changé d’étage, il a gagné en confort. Nous le déroulons sur une bâche, décidons s’il se sauve, puis traitons le local et la pièce d’où il vient.' },
      { t: 'Le déménagement dans la même résidence', x: 'Prenons une famille qui change d’appartement sans changer d’adresse. Les paquets de lentilles et les pulls suivent sans tri. Les mites arrivent en même temps que les meubles. L’idéal est de traiter et de trier avant le départ ; à défaut, un logement encore à moitié vide se traite très bien.' },
      { t: 'Les vêtements partagés entre sœurs', x: 'Un carton de lainages passe d’une maison à une autre. Dans ce cas imaginé, les deux armoires sont touchées et chacune accuse l’autre. Le traitement d’une seule adresse ne servirait à rien : nous proposons deux visites rapprochées et le même mode d’emploi pour le linge.' },
      { t: 'L’arrière-boutique réaménagée', x: 'Un commerce pousse son stock pour repeindre un mur, et les larves qui vivaient derrière un sac se retrouvent au milieu des autres. Nous séparons les lots, traitons les fentes du mur et des rayonnages, et reprenons l’implantation avec le commerçant avant réouverture.' },
    ],
  },
  quiPaie: {
    titre: 'À qui revient le paiement quand les mites s’installent à Goussainville ?',
    paras: [
      'Le propriétaire occupant, cas de **53,6 %** des ménages de la commune selon l’Insee, commande et règle lui-même. Le locataire aussi, lorsque l’insecte est arrivé avec ses affaires ou ses achats : l’entretien des denrées et des vêtements dépend de lui.',
      'Le **bailleur** est concerné si le logement a été remis avec des mites. La loi du 6 juillet 1989, à l’article 6, exige un logement sans infestation ; celle-ci fait aussi partie des critères de décence présentés par service-public.fr. Attention à ne pas brouiller les pistes : photographiez les cocons et les papillons **là où ils sont**, avant d’installer vos meubles.',
      'Dans une résidence, la cave collective, les gaines et la cage d’escalier relèvent du gestionnaire, **syndic** ou bailleur social. Une désinsectisation de ces espaces entre dans les charges qui peuvent être récupérées. Notre compte rendu distingue ce qui a été vu chez vous et ce qui l’a été dans les communs. Plus de détails : [location, copropriété, qui paie quoi](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des mites dans un pavillon de Goussainville ?', a: 'Si une seule pièce est atteinte, le tarif débute à **120 € TTC**. Quand il faut aussi traiter le garage ou les combles, nous préparons un devis gratuit à partir de vos photos ([les prix en détail](/tarifs/mites)).' },
    { q: 'J’ai mis la farine infestée au garage : était-ce une erreur ?', a: 'C’est un geste compréhensible, mais il faut maintenant la sortir de la propriété. Nouez le sac, jetez-le dehors, puis regardez l’étagère et le mur où il reposait. Signalez-nous ce passage au garage, il fera partie de l’inspection.' },
    { q: 'Au Vieux Pays, une maison murée touche la mienne : les mites peuvent-elles en venir ?', a: 'Un bâtiment vide sans denrées ne nourrit pas la mite alimentaire. Il peut en revanche abriter des nids, donc des plumes, qui conviennent à la mite des vêtements. Sans l’avoir vu, rien ne permet de l’affirmer. Nous vérifions d’abord votre toiture et vos lainages.' },
    { q: 'Puis-je ranger mes pulls chez un proche pendant le traitement ?', a: 'Surtout pas sans les avoir lavés, passés au sèche-linge, nettoyés à sec ou congelés. Vous risqueriez de lui offrir l’infestation. Un sac étanche dans la pièce concernée convient très bien en attendant.' },
    { q: 'Nous habitons les Grandes Bornes : faut-il prévenir les autres étages ?', a: 'Pour des mites alimentaires, oui, un mot dans l’entrée est utile. Chacun pourra ouvrir ses paquets le même week-end. Pour des mites des vêtements, le foyer se situe plus sûrement dans votre propre logement.' },
    { q: 'Je garde du grain pour mes poules dans l’abri : est-ce un risque ?', a: 'Des graines stockées longtemps peuvent nourrir la mite alimentaire. Utilisez un bidon à couvercle serré, videz-le complètement avant de le remplir et ne ramenez jamais le fond de sac vers la cuisine.' },
    { q: 'Pouvez-vous traiter un garage qui n’est pas chauffé ?', a: 'Oui. Le froid de l’hiver y freine les insectes, il ne remplace pas un traitement. Nous aspirons les rayonnages, contrôlons les sacs et les murs, puis choisissons la vapeur ou un produit dans les fentes.' },
    { q: 'Le bruit des avions a-t-il un effet sur les mites ?', a: 'Rien ne permet de l’affirmer. Une vibration ne vide pas un paquet de farine. Ce qui dérange vraiment une larve de mite, c’est un vêtement que l’on porte ou un tapis que l’on aspire.' },
    { q: 'Dans quel ordre dois-je sortir mes affaires avant votre arrivée ?', a: 'Ne sortez rien, à part ce qui part à la poubelle. Nous avons besoin de voir la disposition d’origine. Si le placard doit être vidé, nous vous dirons sur quelle table poser les paquets et comment les séparer.' },
    { q: 'Comment être sûr qu’il s’agit de mites alimentaires ?', a: 'Par la double couleur des ailes et par la soie dans les denrées. Si l’insecte est un petit coléoptère qui marche dans la farine, ce n’est pas elle. Consultez [les critères qui séparent les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) ou envoyez une photo.' },
    { q: 'Pourquoi en ai-je encore alors que j’ai vidé tout le placard ?', a: 'Les larves prêtes à se transformer l’avaient quitté avant vous. Elles sont dans les coins, sous le chant d’une étagère, derrière une moulure. Le traitement du meuble est donc nécessaire, puis on cherche si une seconde source existe ailleurs.' },
    { q: 'Une larve peut-elle traverser un emballage neuf ?', a: 'Le carton et le plastique mince ne constituent pas une barrière fiable. Voilà pourquoi un paquet encore scellé doit être regardé lui aussi. Le verre et les boîtes rigides à joint font bien mieux ce travail.' },
    { q: 'Dois-je m’inquiéter pour la santé de mes enfants ?', a: 'Ces insectes ne piquent pas et ne sont pas connus pour transmettre une maladie. On jette les denrées souillées, par simple hygiène. Une réaction allergique est possible avec la mite des vêtements : parlez-en à votre médecin si un symptôme apparaît.' },
    { q: 'Vapeur ou insecticide : qui choisit ?', a: 'Le technicien propose, vous êtes d’accord ou non. La vapeur convient aux foyers bien délimités. L’insecticide complète quand des larves se sont glissées en plusieurs endroits. Dans les deux cas, le tri reste nécessaire.' },
    { q: 'Les vêtements en matière synthétique craignent-ils quelque chose ?', a: 'Les larves vivent de laine, de soie, de fourrure, de plumes, de feutre et de cuir. Un tissu entièrement synthétique les intéresse peu. Surveillez les mélanges et les doublures, et concentrez vos efforts sur les vraies fibres animales.' },
    { q: 'Un placard en bois de cèdre peut-il servir de refuge à mes lainages ?', a: 'Y transférer des pulls infestés ne les soignera pas. L’université du Kentucky juge le cèdre rarement efficace. Lavez ou congelez d’abord, puis rangez en housse close, dans le meuble de votre choix.' },
    { q: 'Que faire d’anciennes boules antimites retrouvées dans les combles ?', a: 'Ne les redescendez pas dans une armoire. Le paradichlorobenzène, présent dans certains anciens produits, est interdit comme biocide dans l’Union européenne depuis 2008. Montrez-les-nous si vous hésitez.' },
    { q: 'Combien de temps faut-il surveiller après le traitement ?', a: 'Plusieurs semaines pour la cuisine, puisque le cycle typique y est d’environ cinquante jours. Davantage pour la penderie, où il peut s’étaler sur deux ans. Les pièges et la garantie d’un an couvrent cette période de veille.' },
    { q: 'Traitez-vous aussi les mites dans la commune voisine de Goussainville ?', a: 'Oui, la page [mites à Gonesse](/mites/gonesse) est consacrée à la ville limitrophe. Pour les autres communes d’Île-de-France, partez de notre [page générale sur le traitement des mites](/services/mites).' },
    { q: 'À quel numéro joindre un exterminateur de mites à Goussainville ?', a: 'Au **07 68 07 72 19**, ou sur WhatsApp avec vos images. Dites-nous d’emblée ce qui a été déplacé, jeté ou lavé. Le devis est gratuit, les soirées et les week-ends ne coûtent pas plus cher.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Goussainville (Val-d’Oise)', 'Vieux Pays, Grange des Noues, lotissements, grands ensembles, gares'),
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
      titre: 'Se débarrasser des mites à Goussainville (95190) : rester, isoler, traiter',
      points: [
        '**Ne transférez rien** d’une pièce à l’autre : un objet infesté se met en sac.',
        '**Mite alimentaire** : elle suit les provisions, garage et abri compris.',
        '**Mite des vêtements** : elle suit la laine, jusque sous les tuiles.',
        '**Deux lieux à inspecter** : celui où l’on voit l’insecte, celui où l’objet était avant.',
        '**Moyens** : aspiration, vapeur, froid, insecticide dans les fentes, pièges de contrôle.',
        '**Budget** : 120 € TTC pour commencer, devis au-delà d’une pièce ([tarifs mites](/tarifs/mites)).',
        '**Urgence** 7j/7 depuis Saint-Maurice, travail garanti un an.',
      ],
    },
    barometre: 'Températures, durées, nombre d’œufs : la liste des références figure en fin de page. Avant de réorganiser vos placards, lisez [d’où sortent les mites de cuisine](/blog/mites-alimentaires-cuisine). Avant de monter la laine au grenier, voyez [comment protéger ses vêtements des mites](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous avez trouvé autre chose dans le carton ? Comparez avec les photos de [notre outil d’identification](/identifier-nuisible) avant de l’emporter ailleurs.',
    methodes: {
      titre: 'Quel traitement des mites, dans quelle pièce de la maison ?',
      intro: 'La bonne question n’est pas « quel produit ? » mais « qu’est-ce qui reste ici, qu’est-ce qui sort ? ». Le traitement en découle.',
      items: [
        { t: 'Pour le placard : aspirer', x: 'Perforations, charnières, dessous de tablettes, haut du mur. L’aspiration attrape les larves en marche et les cocons. Son sac ne reste pas dans la buanderie, il part dehors.' },
        { t: 'Pour le garage : dégager et passer la vapeur', x: 'Rayonnage tiré, sol libéré, puis un jet chaud et peu humide sur les joints et les angles. Aucun résidu, aucun effet prolongé non plus : on traite tout le périmètre en une fois.' },
        { t: 'Pour la penderie : le froid ou le lavage', x: 'Lavage à chaud et sèche-linge si l’étiquette le permet. Sinon, sac hermétique et congélation longue, de −18 à −20 °C. Le meuble vide reçoit son traitement entre-temps.' },
        { t: 'Pour les fissures : l’insecticide', x: 'Une application fine derrière un meuble fixe ou sous une plinthe, par un professionnel certifié. Il n’y a ni vaisselle ni lainage dans la pièce à ce moment, et vous savez quand y revenir.' },
        { t: 'Pour la suite : les pièges', x: 'Un dans la cuisine, un dans l’annexe. Ils retiennent des mâles et montrent si une seconde adresse est encore active. Ils ne vident jamais un foyer.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Goussainville : ce que vous y gagnez',
      items: [
        { t: 'Deux adresses au lieu d’une', x: 'Nous cherchons le foyer actuel et l’ancien, ce que le ménage d’un seul placard ne permet pas.' },
        { t: 'Un tarif fixé avant la route', x: 'Vos photos servent de base. Pas de supplément pour un samedi ou un soir de semaine.' },
        { t: 'L’habitude des annexes', x: 'Appentis, sous-pente, box, cave : le matériel est prévu pour travailler hors de la cuisine et de la chambre.' },
        { t: 'Un tri sans gâchis', x: 'On jette l’aliment atteint et le lainage perdu, on sauve le reste. Le technicien explique chaque décision.' },
        { t: 'Une arrivée neutre', x: 'Si vous ne voulez pas de questions dans la rue, vous pouvez demander un véhicule sans inscription.' },
        { t: 'Un document clair', x: 'Où, quoi, comment : l’attestation convient à un propriétaire, à un syndic ou à un service d’hygiène.' },
      ],
    },
    attente: {
      titre: 'D’ici notre venue à Goussainville : immobiliser les mites',
      faire: [
        'Nouer dans un sac, **sur place**, tout paquet qui contient des fils.',
        'Fermer la **porte entre garage et cuisine**.',
        'Noter ce qui a **changé de pièce** ces derniers mois.',
        'Garder les lainages atteints **ensemble**, dans une housse close.',
        'Prendre une photo du **placard avant** de le vider.',
      ],
      eviter: [
        'Descendre au sous-sol ce que vous **n’osez pas jeter**.',
        'Prêter ou donner des **vêtements non lavés**.',
        'Entreposer un sac douteux sur le **balcon** ou le palier.',
        'Diffuser un **fumigène** du commerce dans la maison.',
        'Racheter des provisions pour un **placard pas encore traité**.',
      ],
      note: 'Les larves velues qui se promènent près des plinthes n’appartiennent pas à une mite. Notre dossier sur [les anthrènes, leur origine et leur traitement](/blog/anthrenes-origine-traitement) vous éclairera.',
    },
    tarifsIntro: 'À Goussainville, un devis contre les mites dépend moins de la surface de la maison que du nombre d’endroits où les objets sont passés. Une pièce, une pièce et son garage, une maison complète : le prix est dit avant le déplacement.',
    garantie: {
      titre: 'Les mites repassent à Goussainville ? La garantie d’un an les suit',
      paras: [
        'Pendant les semaines qui suivent, un ou deux papillons peuvent encore éclore d’un cocon resté dans un angle. Cela ne signifie pas que tout est à refaire. Relevez le piège, regardez les bocaux, laissez les objets à leur nouvelle place.',
        'Si l’activité reprend, ou si elle apparaît dans une **pièce différente**, prévenez-nous. Une année entière, nous revenons chercher la source oubliée et traiter si besoin, dans l’annexe comme dans le logement. Dites-nous simplement ce qui a bougé depuis la première visite, cela oriente la recherche.',
      ],
    },
    pros: {
      titre: 'Entreprises de Goussainville : les mites et les marchandises qui voyagent',
      intro: 'Près de Roissy et du Bourget, une marchandise peut ne faire que passer, et une palette contaminée en toucher d’autres. Nous intervenons en horaires décalés ([espace professionnels](/professionnels)).',
      items: [
        { t: 'Entrepôts et transport', x: 'Tapis, textiles, denrées sèches : la zone de réception est contrôlée avant la mise en rayonnage, et le lot suspect reste filmé à part.' },
        { t: 'Hôtels', x: 'La couverture d’une chambre ne doit pas être échangée avec celle d’une autre. Inspection de la lingerie, traitement de la chambre vide, remise en service après contrôle.' },
        { t: 'Cuisines, cantines et boulangeries', x: 'Farine, semoule, cacao : le règlement (CE) n° 852/2004 oblige à lutter contre les nuisibles. Nous traitons la réserve sans toucher aux produits.' },
        { t: 'Boutiques et ressourceries', x: 'Les objets d’occasion arrivent avec leur histoire. Une table d’examen, un sas fermé et un traitement périodique, sur devis, évitent de la transmettre.' },
      ],
    },
    prevention: {
      titre: 'Prévention des mites à Goussainville : une place fixe pour chaque chose',
      items: [
        { t: 'Une seule réserve de denrées', x: 'Un endroit, des bocaux, une date. Trois stocks dispersés, c’est trois fois plus de recoins à surveiller.' },
        { t: 'Un contrôle avant chaque transfert', x: 'Fond de sac, coutures, envers : on regarde avant de monter, de descendre ou de donner.' },
        { t: 'La laine lavée avant le grenier', x: 'Propre, sèche, sous housse hermétique. Un carton ouvert sous les tuiles ne protège rien.' },
        { t: 'L’aspirateur derrière les meubles fixes', x: 'Le grand buffet ne bouge pas, la poussière de laine s’accumule. Un embout plat passe où le meuble ne se tire pas.' },
        { t: 'Le provisoire avec une échéance', x: 'Un sac « à trier » reçoit une date sur une étiquette. Passé ce jour, il est trié ou il sort.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Goussainville (95190) : avant que tout ne soit déplacé',
      paras: [
        'Camion réservé pour samedi, stock à livrer, chambre d’enfant touchée la veille d’un séjour : dans ces moments, on bouge les affaires dans la précipitation. Appelez avant. Une **urgence** bien prise commence par deux ou trois consignes au téléphone, même un dimanche, sans majoration.',
        'Notre **exterminateur** répond au **07 68 07 72 19** et regarde vos photos sur WhatsApp. Vous savez quoi isoler, quoi laisser en place, combien coûte le traitement et quand le technicien peut être là.',
      ],
    },
    mairieNote: 'La **mairie** de Goussainville n’est pas chargée des mites d’un logement occupé. Parlez-en à votre **bailleur**, à votre **syndic** ou appelez-nous. Le service d’hygiène communal peut être alerté si un local à l’abandon ou un logement insalubre entretient des insectes autour de lui.',
  },
}

export default fiche
