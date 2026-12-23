import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Massy, refonte du 23/12/2026. Fil de la page : une ville où tout circule (gares, colis, vélos, voyageurs) et deux âges
// d’immeubles, grand ensemble et résidences récentes ; on compare ce qui entre par la porte et ce qui entre par le mur.
// Faits : infos.py (Insee 91377), Insee RP 2023 (25 297 logements, 88,7 % d’appartements, 2 423 maisons, 30,8 % de 1946 à 1970,
// 29,6 % de 2006 à 2020, 59,7 % de locataires, 25,5 % de HLM, 40,2 % des ménages installés depuis moins de 5 ans (14,0 + 26,2),
// 5 hôtels et 575 chambres) et dossier derat-blocs (article Wikipédia).
// Limitrophe avec page souris : Palaiseau. Antony (92), Wissous, Chilly-Mazarin, Champlan, Igny, Verrières n’en ont pas.
// Écartés : noms d’entreprises et de personnes, bidonvilles, tuilerie, marché public de 2026, marchés alimentaires (absents des
// sources), quartier de l’étang de la Blanchette (seule la départementale 188 et le parc des Sports sont cités).
const GEO = geo('91377', 'Massy')
const WIKI_VILLE = wiki('Massy', 'gares, tramway, Bièvre et ru des Gains, bassins, grand ensemble, relief, parc de Vilgénis, communes limitrophes, climat')
const INSEE_MAS = { label: 'Insee, dossier complet, Massy (91377) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91377' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À Massy, tout circule : les trains, les colis, les vélos que l’on monte à l’étage, les valises entre deux gares. Une souris peut arriver avec les affaires ou par un trou dans le mur, et la réponse n’est pas la même. Nous trouvons laquelle des deux portes elle a prise, nous la capturons et nous fermons le passage.',
  societe: {
    titre: 'Société de dératisation à Massy (91300) : savoir si la souris est venue par la porte ou par le mur',
    paras: [
      'Wikipédia présente Massy comme le second carrefour ferroviaire régional hors de Paris. RER B et C, trains à grande vitesse, tramway T12 : la ville compte **51 729 habitants** (Insee) et voit passer bien plus de monde. Dans les logements, ce mouvement a un visage très ordinaire : des cartons, des courses livrées, une armoire achetée d’occasion. Il arrive qu’une souris fasse partie du voyage. Dans d’autres cas, elle vient de l’immeuble lui-même.',
      'Pour les départager, notre **société de dératisation** compare deux séries d’indices. Une souris entrée avec un meuble laisse des traces autour de lui et nulle part ailleurs. Une souris venue par la structure suit les tuyaux, réapparaît dans une autre pièce et profite d’un jour de **6 mm** environ, taille suffisante selon l’université de Californie. Dans le premier cas, le traitement se limite à une pièce ; dans le second, il demande un vrai travail sur les passages.',
      'Nos intervenants, certifiés **Certibiocide**, partent de Saint-Maurice et travaillent également le soir, le samedi et le dimanche. Si l’animal observé près d’un cours d’eau ou d’un conteneur est de belle taille, orientez-vous vers la [dératisation à Massy](/deratisation/massy). Et si l’armoire d’occasion a apporté des insectes piqueurs plutôt qu’un rongeur, voyez les [punaises de lit à Massy](/punaises-de-lit/massy).',
    ],
  },
  chiffres: [
    { valeur: '88,7 %', texte: 'des logements de Massy sont des appartements (Insee, 2023). Une souris y dispose d’un réseau de gaines et de paliers, et la recherche ne s’arrête donc pas à votre porte d’entrée.', source: INSEE_MAS },
    { valeur: '40,2 %', texte: 'des ménages massicois habitent leur logement depuis moins de cinq ans (Insee, 2023). Ils n’en connaissent pas l’histoire : trous rebouchés, cuisine déplacée, locataire précédent.', source: INSEE_MAS },
    { valeur: '3 mètres', texte: 'au plus entre deux points de piégeage (université de Californie). Un seul piège au milieu d’une cuisine a peu de chances de croiser l’animal.', source: UC_IPM_SOURIS },
    { valeur: 'Aube et soir', texte: 'ce sont les pics d’activité de la souris, avant le lever du jour et après la tombée de la nuit (université du Nebraska). À l’heure des premiers trains, tendez l’oreille.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Massy : cinq paysages urbains, du sentier de Villaine aux tours de l’Opéra',
    intro: 'Le vieux Massy occupait une cuvette près de la Bièvre ; les pavillons sont venus sur les buttes du sud-ouest, les grands ensembles sur le plateau partagé avec Antony (Wikipédia). Ces couches successives se lisent encore, et chacune a ses accès favoris.',
    zones: [
      {
        nom: 'Massy-Opéra et le grand ensemble',
        texte: 'Massy a reçu l’un des premiers grands ensembles de la région (Wikipédia). Dans une barre ou une tour, il faut penser en colonnes : la même gaine passe en général derrière les cuisines superposées. Une souris n’a pas besoin d’escalier. Quand deux locataires superposés entendent gratter la même semaine, c’est la colonne qu’il faut regarder. Nous traitons l’appartement, puis nous vous donnons les éléments à transmettre au bailleur pour qu’il ouvre le reste.',
        photo: photoVille('massy', 'massy-opera.jpg', 'Immeubles de grande hauteur rue des États-Unis à Massy-Opéra', 'Les immeubles de **Massy-Opéra**, rue des États-Unis : dans un immeuble haut, les cuisines sont en général superposées, et la souris peut suivre cette verticale.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_des_Etats-Unis_Massy.jpg'),
      },
      {
        nom: 'Le centre, au pied du vieux clocher',
        texte: 'Le bourg a été en partie détruit par les bombardements de la Seconde Guerre mondiale (Wikipédia). Le clocher de **Sainte-Marie-Madeleine** se dresse toujours, à côté d’une église plus récente. Autour, un mur d’avant-guerre peut toucher une construction de l’après-guerre. C’est cette couture que nous cherchons : elle peut se cacher dans une cave, un placard ou une courette, et servir de raccourci entre deux adresses qui n’ont pas le même numéro.',
        photo: photoVille('massy', 'clocher-arbres.jpg', 'Le clocher de Sainte-Marie-Madeleine de Massy dépassant des conifères, au-dessus du toit de la nouvelle église', 'Le **vieux clocher** et le toit de la nouvelle église : là où deux époques se touchent, le joint entre bâtiments mérite d’être éclairé.', 'X-Javier', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Clocher_de_l%27%C3%A9glise_Sainte_Marie_Madeleine%2C_Massy_%28Essonne%29%2C_France_-_001.JPG'),
      },
      {
        nom: 'Villaine, entre sentier de pierre et Bièvre',
        texte: 'Le **sentier du Dessous-de-Villaine** passe entre deux hauts murs moussus, avec du lierre et un portillon de bois. La Bièvre coule aussi dans ce quartier ; Wikipédia rappelle que des immeubles du nouveau Villaine ont été bâtis sur des terrains autrefois inondables. Deux mondes voisinent. Pour une maison à jardin clos, nous examinons le portillon, le pied du mur et l’abri. Pour un immeuble, les caves, les évacuations et la porte arrière.',
        photo: photoVille('massy', 'sentier-dessous-villaine.jpg', 'Chemin de terre entre deux hauts murs de pierre moussus, portillon de bois et lierre, sentier du Dessous-de-Villaine à Massy', 'Le **sentier du Dessous-de-Villaine** : sous un portillon de bois, il reste facilement un jour bien plus grand que les 6 mm nécessaires.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_du_dessous_de_Villaine.jpg'),
      },
      {
        nom: 'La rue de Versailles et les maisons d’autrefois',
        texte: 'Massy ne compte que **2 423 maisons** (Insee, 2023), moins d’un logement sur dix. Rue de Versailles, on en voit de belles, en meulière et brique, avec des fenêtres rondes. Une telle maison a pu être chauffée au charbon, puis au fioul, puis au gaz, et chaque énergie laisser son trou. Descendez à la cave avec une lampe : l’ancienne trappe, le tuyau coupé, la gaine sans câble sont les trois premiers endroits à photographier.',
        photo: photoVille('massy', 'pavillon-meuliere.jpg', 'Un pavillon en meulière et brique avec des fenêtres rondes, rue de Versailles à Massy', 'Un **pavillon de meulière** rue de Versailles : dans une cave de cette époque, cherchez les anciens passages de combustible et de chauffage.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_en_meuli%C3%A8re_rue_de_Versailles_%C3%A0_Massy.jpg'),
      },
      {
        nom: 'La Blanchette, son étang et les immeubles autour',
        texte: 'Près de la départementale 188 et du parc des Sports, l’**étang de la Blanchette** a subsisté, alors que d’autres bassins de la ville ont été creusés lors de sa reconstruction (Wikipédia). Autour, des pelouses, des arbres, puis des immeubles. Au bord d’un espace vert, un reste de pique-nique peut nourrir un rongeur qui n’est jamais entré chez personne. Pour qu’il ne franchisse pas la façade, surveillez la porte du hall, celle du local à vélos et les grilles au ras de l’herbe.',
        photo: photoVille('massy', 'etang-blanchette.jpg', 'Étang de la Blanchette avec ses jets d’eau, entouré de pelouses sèches, d’arbres et d’immeubles, à Massy', 'L’**étang de la Blanchette** : ce n’est pas l’eau qu’il faut craindre, mais une porte de local à vélos qui ne se referme pas seule.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Parc_de_la_Blanchette_%C3%A0_Massy_en_Essonne_le_3_ao%C3%BBt_2015_-_05.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Massy : quatre indices, et ce qu’ils disent de son trajet',
    intro: 'Un indice répond à la question « y en a-t-il une ? ». Sa position répond à une autre : « d’où vient-elle ? ». Avant de nettoyer, faites donc un petit plan de la pièce et marquez chaque trouvaille d’une croix.',
    items: [
      {
        nom: 'La souris, vue ou filmée',
        texte: 'De la pointe du nez au bout de la queue, **13 à 18 cm**, dont plus de la moitié pour la queue chez certains individus (université de Californie). Un poids plume : **11 à 30 g** (Wikipédia). Un téléphone posé au sol, en vidéo, lumière éteinte dans la pièce et allumée dans le couloir, suffit parfois à l’attraper à l’image. Le sens de sa course nous intéresse autant que l’animal. Un doute sur l’espèce ? [Rat ou souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** à découvert, sur du béton : en parking ou en cave, elle rejoint le mur le plus proche, et c’est ce mur qui compte.' },
      },
      {
        nom: 'Les crottes, à reporter sur le plan',
        texte: 'Autour d’un seul meuble : l’animal est peut-être arrivé avec. En ligne depuis l’évier ou la porte palière : il emprunte la structure. Chaque grain mesure **3 à 6 mm** (université du Nebraska). Ramassez-les humides, avec des gants, car la souris peut porter la **leptospirose** (Santé publique France) et la **salmonellose** (université de Californie). Un doute avec un autre rongeur se lève en images : [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** et deux pièces pour l’échelle : notez où vous les avez trouvées, l’emplacement est aussi utile que l’image.' },
      },
      {
        nom: 'Le carton rongé au fond du placard',
        texte: 'Dans un logement occupé depuis peu, il reste toujours un carton que l’on n’a pas ouvert. La souris y fait un nid de papier et de tissu en charpie, imprégné d’une **odeur musquée**. Si le trou est dans le carton mais que le placard est intact, vous tenez sans doute une passagère. Si le fond du meuble est percé ou souillé, elle vient de derrière. Laissez tout en place et photographiez les deux.',
        photo: { ...PH_PLACARD, legende: 'Le **fond d’un placard** taché de crottes : ici, la souris longe la cloison, signe qu’elle vient du bâti et non d’un carton.' },
      },
      {
        nom: 'L’ouverture qui relie à l’immeuble',
        texte: 'Colonne d’eau, arrivée de gaz, coffret de fibre, évent de hotte. Approchez une bande de papier fin : si elle bouge, l’air circule, et la souris aussi. L’université du Nebraska cite les matériaux qui tiennent, **mortier**, **fibre d’inox**, **treillis de cuivre**, **grillage** de 6 mm. Un morceau d’éponge ou de carton ne résiste pas une nuit. Autres points à vérifier : [les entrées d’une souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris dans un interstice** entre pierre et façade : à l’intérieur, l’équivalent est l’espace entre une colonne d’eau et sa découpe dans le plancher.' },
      },
    ],
  },
  local: {
    titre: 'Ce que Massy change pour les souris : deux âges d’immeubles, des livraisons, des rivières cachées',
    paras: [
      'Le parc massicois a deux grandes générations. **30,8 %** des résidences principales ont été achevées entre 1946 et 1970, et **29,6 %** entre 2006 et 2020 (Insee, 2023). Dans la première, des découpes ont pu être agrandies au fil des réparations. Dans la seconde, tout est mieux isolé, mais les réseaux se sont multipliés : fibre, ventilation, bornes de recharge au parking. Le défaut n’est pas au même endroit, mais la taille de trou à surveiller reste la même.',
      'Une ville reliée est aussi une ville livrée. Les colis attendent dans le hall, les courses au pied de l’ascenseur, les cartons vides près du conteneur. Pour une souris, un local où s’empile du carton a tout d’un magasin de literie. Casser les emballages le jour de leur arrivée et les sortir sans attendre la fin de la semaine coûte cinq minutes, et prive l’animal du matériau de son nid.',
      'L’eau, elle, se cache. Un bras de la **Bièvre** et le **ru des Gains** ont disparu sous la voirie sur une partie de leur parcours (Wikipédia). On pourrait y voir l’origine de tous les rongeurs. Pour la souris, qui se passe de boire, ces ruisseaux enterrés ne comptent guère. Ils concernent davantage le rat, dont les traces sont plus grosses et dont le traitement n’a rien à voir.',
      'Dernier trait local, le parc de **Vilgénis**, ses prairies et ses rives boisées. Une souris qui reste dehors vit peu, moins d’un an selon Wikipédia, contre deux à trois années dans un bâtiment. Avec le froid, les résidences voisines d’un espace vert ont intérêt à vérifier leurs locaux communs en octobre : porte du parking, soupiraux, trappes. Une ronde d’une demi-heure avec le gardien suffit à dresser la liste des réparations.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Massy (91300) : de votre plan de cuisine à la fermeture des passages',
    etapes: [
      { t: 'Vous envoyez un croquis et deux photos', x: 'Une croix par trouvaille, une vue de l’évier, une vue du trou : par WhatsApp ou au **07 68 07 72 19**, nous comprenons vite. Le traitement d’un appartement est proposé **dès 120 € TTC**. Maison, hôtel, boutique ou parties communes passent par un devis gratuit ([prix détaillés](/tarifs/deratisation)).' },
      { t: 'Nous vérifions l’hypothèse', x: 'Passagère ou résidente de l’immeuble ? Le technicien examine d’abord les meubles arrivés récemment, puis les colonnes, la porte palière et le palier. Cette étape décide de la suite : une pièce à équiper, ou tout le logement avec un signalement au gestionnaire.' },
      { t: 'Nous barrons la route', x: 'Pièges mécaniques ou connectés deux par deux, plaque dans un passage étroit, poste fermé à clé si un appât professionnel est nécessaire. Celui-ci agit en plusieurs jours. Avec de jeunes enfants ou par choix, le [traitement sans raticide](/services/deratisation-ecologique) prend le relais.' },
      { t: 'Nous séparons le logement du bâtiment', x: 'Chaque traversée est reprise avec un matériau que la dent n’entame pas, une fois les captures terminées. Nous contrôlons, nous repassons si besoin, puis nous remettons l’attestation. La **garantie d’un an** démarre ce jour-là.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Massy (91300) : cinq cas types, selon la porte d’entrée',
    cas: [
      { t: 'Cas type 1 : le buffet acheté d’occasion', x: 'Un nid dans le tiroir du bas, trois crottes derrière, rien dans la cuisine. On piège la pièce, on vide le meuble dehors avec des gants, on contrôle dix jours. Si aucune trace n’apparaît ailleurs, l’immeuble n’est pas en cause.' },
      { t: 'Cas type 2 : deux cuisines l’une au-dessus de l’autre', x: 'Même gaine, mêmes bruits, deux familles. Traiter un étage et pas l’autre risque de déplacer la souris. Nous conseillons un courrier commun au bailleur, et un traitement des deux logements dans la même période.' },
      { t: 'Cas type 3 : le parking et la cage aux vélos', x: 'Sacoches, casques et barres énergétiques oubliées : la souris y a trouvé un garde-manger. Dispositif fermé dans le local, joint de porte remplacé, puis vérification des gaines qui montent vers le rez-de-chaussée.' },
      { t: 'Cas type 4 : la chambre d’hôtel', x: 'Un client signale un bruit dans la cloison. La chambre est condamnée, les deux voisines et l’étage du dessous sont inspectés. Nous venons en véhicule banalisé si l’établissement le souhaite, et l’élimination est suivie du scellement des traversées de salle de bains.' },
      { t: 'Cas type 5 : le restaurant de passage', x: 'Près d’une gare, on sert tôt et tard : il reste peu d’heures creuses. La pose se fait après la fermeture, en boîtiers clos. L’exploitant garde l’attestation avec ses documents d’hygiène, le règlement (CE) 852/2004 lui imposant des procédures contre les nuisibles.' },
    ],
  },
  quiPaie: {
    titre: 'À Massy, qui paie : le locataire, le bailleur, le syndic, ou celui qui a apporté la souris ?',
    paras: [
      'Six ménages massicois sur dix, **59,7 %** exactement, sont locataires, et **25,5 %** vivent dans un logement HLM loué vide (Insee, 2023). La loi du 6 juillet 1989, à son article 6, exige du bailleur un logement exempt d’espèces nuisibles et de parasites. Service-public.fr mentionne l’absence d’animaux nuisibles parmi les conditions de la décence. En pratique, le premier geste est donc de l’avertir par un écrit daté.',
      'L’origine peut toutefois être discutée, surtout si les traces se limitent à un meuble que vous venez d’apporter. D’où l’intérêt du plan et des photos : ils montrent si l’animal vient de la gaine ou du buffet. En cas de désaccord, l’**ADIL** vous informe sur vos droits et le conciliateur de justice cherche un terrain d’entente, sans frais.',
      'Pour une colonne, un parking ou un local à déchets, l’affaire relève du syndic ou de l’organisme gestionnaire. La dératisation des parties communes entre dans la liste des charges récupérables (service-public.fr). Notre page [nuisibles : qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille chaque situation, et l’attestation remise après le traitement vous servira de preuve.',
    ],
  },
  faq: [
    { q: 'J’habite près de la gare de Massy-Palaiseau : suis-je plus exposé aux souris ?', a: 'Nous ne connaissons aucune donnée qui le démontre. La souris vit près de son nid et se déplace par les murs, pas le long des rails jusqu’à votre étage. Ce qui compte est l’état de votre bâtiment : porte du hall, local à déchets, découpes autour des colonnes.' },
    { q: 'Une souris peut-elle vraiment arriver dans un colis ou un meuble ?', a: 'Oui, dans un meuble stocké en cave ou en garage, plus rarement dans un colis fermé. Ouvrez les tiroirs et retournez le meuble avant de le monter. Si vous trouvez des fibres déchiquetées ou des crottes, laissez-le dehors, videz-le avec des gants et nettoyez-le à l’eau de Javel diluée.' },
    { q: 'Je suis au huitième étage d’une tour de Massy-Opéra : par où est-elle montée ?', a: 'Par la gaine technique, dans l’hypothèse la plus simple, si elle relie les cuisines superposées. Demandez au voisin du dessous s’il entend quelque chose. Regardez ensuite la découpe autour de vos tuyaux, sous l’évier et derrière les toilettes, puis prévenez le bailleur avec vos photos.' },
    { q: 'Le ru des Gains passe sous mon quartier : faut-il s’en méfier ?', a: 'Pour les souris, non. Elles n’ont pas besoin d’eau libre et ne vivent pas dans un ruisseau couvert. Si vous voyez un rongeur près d’un regard ou d’une grille d’égout, pensez au rat et consultez la page [dératisation à Massy](/deratisation/massy). Le réseau public, lui, dépend des services d’assainissement.' },
    { q: 'Quel budget prévoir pour un exterminateur à Massy ?', a: 'Pour un appartement, comptez **dès 120 € TTC**. Le devis est gratuit pour les autres locaux, car une maison à cave, une chambre d’hôtel et une réserve de magasin ne demandent pas le même temps. Tout est expliqué sur la [page des tarifs](/tarifs/deratisation), et vous connaissez le montant avant d’accepter.' },
    { q: 'Le local à vélos de ma résidence sent mauvais et du carton y traîne : est-ce un nid ?', a: 'C’est un endroit qui s’y prête. Cherchez des bandes de papier très fines et des grains noirs le long du mur. N’enfoncez pas la main dans le tas. Prévenez le syndic, qui peut nous demander un devis pour les parties communes, et retirez en attendant ce qui se mange des sacoches.' },
    { q: 'Ma résidence est récente : qui contacter si une souris passe par un fourreau mal fermé ?', a: 'Le syndic, avec des photos précises de la traversée. Selon l’âge de l’immeuble et la nature du défaut, il verra s’il peut solliciter le constructeur. De notre côté, nous capturons l’animal, refermons ce qui se trouve dans votre lot et vous remettons une attestation d’intervention.' },
    { q: 'Nous sommes en colocation : comment s’organiser contre une souris ?', a: 'Une seule étagère fermée pour la nourriture sèche, un tour de poubelle quotidien, plus aucun paquet dans les chambres. Désignez une personne qui tient le plan des traces, pour éviter que chacun déplace les pièges. Et prévenez le bailleur au nom de tous, dans un seul message.' },
    { q: 'Le parc de Vilgénis est à deux rues : dois-je boucher mes aérations en hiver ?', a: 'Surtout pas. Une aération obstruée crée de l’humidité et peut être dangereuse avec un appareil à gaz. Remplacez la grille par un modèle à mailles fines, bien vissé. L’air passe, l’animal non. Complétez par une brosse de bas de porte côté jardin.' },
    { q: 'Les travaux d’à côté font trembler les murs, et une souris est apparue : hasard ?', a: 'Pas forcément. Les vibrations et la démolition dérangent les animaux présents dans un sol ou un vieux bâtiment. Relevez la date du début du chantier et celle de la première trace. Le traitement reste le même, mais nous insisterons sur les murs situés du côté des travaux. En cas d’urgence, un câble mordu par exemple, appelez sans attendre la fin du chantier.' },
    { q: 'Je travaille de nuit et je dors le jour : pouvez-vous venir en soirée ?', a: 'Oui, nous prenons des rendez-vous tous les jours, soirée et week-end compris. La visite demande que l’on puisse ouvrir la cuisine, la salle d’eau et les placards. Dites-nous vos horaires au premier appel : nous chercherons un créneau qui ne casse pas votre repos.' },
    { q: 'Une souris dans la voiture garée au parking, est-ce possible ?', a: 'Oui, une voiture immobile offre de la mousse, des chiffons et parfois un paquet de biscuits. Notre intervention porte sur le local et ses accès. Pour le véhicule, voyez un garagiste, et ne démarrez pas si des câbles paraissent mordus : l’université de Californie associe les fils rongés à des départs de feu.' },
    { q: 'Où poser un premier piège dans une cuisine de Massy ?', a: 'Contre le mur, là où vous avez marqué le plus de croix sur votre plan, extrémité appâtée côté paroi. Deux valent mieux qu’un. Évitez le centre de la pièce et le dessus du plan de travail. La marche à suivre est illustrée dans [où poser un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Combien de souris peut-il y avoir si j’en ai vu une seule en journée ?', a: 'Impossible à dire d’après une seule rencontre. Sachant qu’une femelle peut avoir 5 à 10 portées par an, de cinq ou six petits (université de Californie), il ne faut pas laisser traîner. Le volume des crottes, comparé d’une nuit à l’autre, donne une meilleure idée que le nombre d’apparitions.' },
    { q: 'La souris s’est réfugiée dans mon canapé : que dois-je faire ?', a: 'Isolez la pièce, porte fermée et linge au sol, puis attendez qu’elle en sorte d’elle-même vers un piège posé contre le mur. Ne le démontez pas dans le salon. Si le dessous est éventré et garni de fibres, photographiez-le : le nid est peut-être là.' },
    { q: 'Comment nettoyer un placard avant de remettre la vaisselle ?', a: 'Aérez trente minutes, gants aux mains. Mouillez les crottes avec de la Javel étendue de neuf fois son volume d’eau, laissez cinq minutes, retirez au papier et lavez les étagères. Passez ensuite la vaisselle à l’eau chaude. Les CDC demandent d’éviter balai et aspirateur, qui soulèvent les poussières.' },
    { q: 'Les répulsifs électroniques fonctionnent-ils dans un immeuble en béton ?', a: 'Guère mieux qu’ailleurs. L’université de Californie leur accorde une utilité très limitée, et les cloisons arrêtent le son. L’argent sera mieux employé à fermer la découpe sous l’évier. Notre [point sur les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces) explique pourquoi.' },
    { q: 'Que risque un locataire qui n’a rien signalé ?', a: 'Surtout de compliquer la discussion. Plus le signalement est tardif, plus il est difficile de montrer d’où vient l’animal, et plus il a eu le temps de se reproduire. Écrivez dès la première trace, même si vous n’êtes pas certain : une photo et une date suffisent.' },
    { q: 'Quelles communes voisines de Massy desservez-vous ?', a: '[Palaiseau](/souris/palaiseau) au sud-ouest, ainsi que Verrières-le-Buisson, Igny, Champlan, Chilly-Mazarin et Wissous, toutes dans l’[Essonne](/souris/essonne). Au nord-est, Antony se trouve déjà dans les [Hauts-de-Seine](/souris/hauts-de-seine), où nous nous déplaçons également.' },
    { q: 'Que se passe-t-il si une souris revient alors que l’immeuble n’a pas été traité ?', a: 'La **garantie d’un an** joue pour votre logement : nous revenons vérifier les scellements et reprendre le piégeage. Nous vous dirons aussi si le nouveau passage part d’une partie commune. Dans ce cas, seul un traitement demandé par le syndic ou le bailleur règle le fond.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_MAS, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Massy (91300) : la réponse courte à sept questions',
      points: [
        '**Comment est-elle entrée ?** Avec un meuble, ou par une découpe de tuyau : la place des crottes le dit.',
        '**Quel prix ?** Dès 120 € TTC pour un appartement, devis gratuit pour le reste ([tarifs](/tarifs/deratisation)).',
        '**Quel trou lui suffit ?** Environ 6 mm.',
        '**Quand l’entendre ?** Après la tombée de la nuit et avant l’aube.',
        '**Qui prévenir ?** Le bailleur ou le syndic, dès la première photo.',
        '**Comment la traite-t-on ?** Pièges par paires, plaques, postes verrouillés, option sans raticide.',
        '**Et après ?** Traversées scellées, attestation et garantie d’un an.',
      ],
    },
    barometre: 'Logements, ménages et hôtels de Massy : Insee, 2023. Gares, cours d’eau et histoire urbaine : Wikipédia. Mœurs de la souris, risques et nettoyage : universités de Californie et du Nebraska, CDC, Santé publique France. Pour connaître le déroulé commun à toutes nos villes : [service souris](/services/souris).',
    interventionNote: 'Vous vivez en immeuble et voulez savoir à quoi vous attendre ? Voici [une capture en appartement à Paris 11e](/blog/souris-plaque-engluee-paris-11), du premier signe à la prise. Si le bruit vient de la cloison, lisez plutôt [souris dans les murs](/blog/souris-dans-les-murs-cloisons).',
    methodes: {
      titre: 'Quel traitement choisir contre les souris à Massy ? Tout dépend de l’endroit où elle circule',
      intro: 'Un piège n’est bon que s’il est sur le chemin. Une fois ce chemin connu, le choix du matériel devient simple, et nous vous expliquons pourquoi nous prenons l’un plutôt que l’autre.',
      items: [
        { t: 'Sous l’évier : piège à boîtier', x: 'L’endroit est humide, encombré, à hauteur d’enfant. Un modèle fermé, calé contre le tuyau, s’y glisse et protège les doigts.' },
        { t: 'Derrière le réfrigérateur : plaque engluée', x: 'Plat, sec, sombre et longé par la souris : la plaque tient là où un piège à ressort n’entre pas.' },
        { t: 'Dans le local à vélos : piège connecté', x: 'Personne n’y va pour regarder par terre. Une alerte signale la prise, et le local reste fermé entre deux visites.' },
        { t: 'Dans la gaine ou la cave : poste à clé', x: 'Le biocide professionnel y est enfermé et manipulé uniquement par le technicien. Son effet demande plusieurs jours.' },
        { t: 'Près d’un jardin partagé : Ekomille', x: 'Ce [piège multicapture sans raticide](/services/deratisation-ecologique) travaille en continu et garde les prises à l’abri des regards.' },
      ],
    },
    pourquoi: {
      titre: 'Dératiseur à Massy : pourquoi commencer par une enquête plutôt que par un appât',
      items: [
        { t: 'Parce que l’entrée décide du traitement', x: 'Une souris apportée se capture ; si elle vient de l’immeuble, il faut aussi trouver et sceller son passage.' },
        { t: 'Parce que vous devez pouvoir prouver', x: 'Un bailleur ou un syndic agit plus facilement devant un plan, des photos et une attestation.' },
        { t: 'Parce qu’un appât mal placé ne sert à rien', x: 'Nos techniciens Certibiocide n’en posent que là où il est utile, et toujours sous clé.' },
        { t: 'Parce que votre emploi du temps compte', x: 'Soirs et week-ends sont possibles, sept jours sur sept.' },
        { t: 'Parce que la discrétion compte', x: 'Véhicule banalisé sur demande, utile pour un hôtel, un commerce ou un voisin curieux.' },
        { t: 'Parce que le tarif doit être clair', x: 'Devis gratuit, montant connu avant la première pose.' },
      ],
    },
    attente: {
      titre: 'Votre souris est à Massy, nous en route : comment nous aider',
      faire: [
        'Dessiner la pièce et **cocher les traces**.',
        'Mettre à part le **dernier meuble ou carton** entré chez vous.',
        'Enfermer **biscuits, riz et croquettes** dans du verre ou du métal.',
        'Descendre les **emballages vides** dès leur ouverture.',
        'Interroger le **voisin du dessous** sur les bruits.',
      ],
      eviter: [
        'Rendre ou donner le **meuble suspect** sans prévenir.',
        'Glisser de la **mousse** autour de la colonne d’eau.',
        'Jeter des **grains toxiques** dans la gaine ou le local commun.',
        'Remuer un **nid à mains nues**.',
        'Changer les **pièges de place** chaque matin.',
      ],
      note: 'Le trajet peut changer dès que vous déplacez un gros meuble. Si vous devez libérer de la place, photographiez d’abord la pièce sous deux angles. Nous retrouverons ainsi l’emplacement d’origine des traces.',
    },
    tarifsIntro: 'Près de neuf logements massicois sur dix sont des appartements : le traitement y est proposé dès 120 € TTC. Pour une maison à cave, un hôtel, un commerce proche des gares ou une cage d’escalier entière, demandez un devis gratuit, sur photos ou sur place.',
    garantie: {
      titre: 'Souris à Massy : la garantie d’un an, même si vos voisins changent',
      paras: [
        'En douze mois, un palier peut accueillir de nouveaux occupants, un technicien rouvrir la gaine pour la fibre, une porte de parking tomber en panne. Nous en tenons compte. Une trace dans une pièce traitée pendant l’année suffit pour nous rappeler : nous contrôlons les scellements et reprenons le traitement.',
        'Aidez-nous en gardant le plan de la première visite. Si la nouvelle crotte se trouve à l’opposé de l’ancienne piste, c’est sans doute qu’un autre passage s’est ouvert, et nous gagnerons un temps précieux.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, restaurants et syndics de Massy : une souris ne doit pas gêner l’activité',
      intro: 'Avec **cinq hôtels et 575 chambres** (Insee, 2023), des bureaux, des commerces et une large part d’immeubles collectifs, Massy ne manque pas de locaux où l’on entre et sort sans cesse. Le traitement de chaque site fait l’objet d’un devis gratuit.',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Inspection de la chambre signalée et de ses voisines, bagagerie et lingerie comprises, avec une arrivée discrète sur demande.' },
        { t: 'Bureaux', x: 'Tisanerie, faux plafonds, salle de courrier : là où l’on mange et là où l’on stocke du papier. Pose après le départ des équipes.' },
        { t: 'Restaurants et commerces de bouche', x: 'Quai, réserve sèche, local à cartons ; matériel clos et attestation pour les contrôles d’hygiène.' },
        { t: 'Bailleurs et copropriétés', x: 'Colonnes accessibles, caves, parkings, abris à vélos : un devis pour l’ensemble, coordonné avec les appartements touchés.' },
      ],
    },
    prevention: {
      titre: 'Ne pas ramener ni laisser entrer de souris à Massy : cinq filtres simples',
      items: [
        { t: 'Le filtre du palier', x: 'Tout meuble d’occasion s’ouvre, se retourne et se nettoie avant de franchir la porte.' },
        { t: 'Le filtre du hall', x: 'La porte se referme seule et complètement. Sinon, le gardien ou le syndic doit le savoir.' },
        { t: 'Le filtre de la gaine', x: 'Une découpe ajustée et scellée autour de chaque tuyau, vérifiée après toute réparation.' },
        { t: 'Le filtre de la cave', x: 'Rien de comestible, rien de textile au sol, et des bacs plutôt que des cartons.' },
        { t: 'Le filtre du balcon', x: 'Pas de graines pour oiseaux à demeure ni de sac-poubelle en attente, même au quatrième étage.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Massy (91300) : joindre un exterminateur soir, week-end et jours ordinaires',
      paras: [
        'Un animal dans un berceau, un client qui se plaint à la réception, un câble mordu qui grésille : appelez le **07 68 07 72 19**. Pour le câble, disjoncteur coupé avant tout. Pour le reste, fermez la pièce et n’essayez pas d’attraper l’animal à la main. L’**urgence** se prend mieux en charge avec un lieu calme et des traces intactes.',
        'Indiquez l’étage, le code d’accès, la place de stationnement la plus proche et la date du dernier emménagement ou de la dernière livraison volumineuse. Cette information, anodine en apparence, peut donner la clé du traitement avant même notre arrivée.',
      ],
    },
    mairieNote: 'Conteneurs qui débordent, dépôt d’encombrants ou rongeurs visibles dans un espace public de Massy : signalez-le à la mairie avec l’adresse et une photo. Dans une résidence, l’interlocuteur est le syndic ou le bailleur ; dans une maison, c’est au propriétaire de faire traiter.',
  },
}
export default fiche
