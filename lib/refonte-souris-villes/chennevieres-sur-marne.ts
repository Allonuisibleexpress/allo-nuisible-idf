import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Chennevières-sur-Marne (refonte du 19/12/2026). Faits sur la ville : infos.py et extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/chennevieres-sur-marne.txt (limitrophes, 104 m, îles des Vignerons et d’Amour,
// six quartiers, 7 961 logements en 2014, 57,6 % de propriétaires, routes et bus, gare de La Varenne - Chennevières,
// chanvre, galeries maçonnées, bourg de 1709, coteaux classés, écoles, brocante, établissements actifs, église, fort, terrasse).
// Écartés : « 5,3 hectares » (erreur manifeste de Wikipédia, surface Insee retenue), « l’un des plus beaux panoramas »
// (palmarès), personnes citées (rois, abbés, peintres, acteurs, architecte), noms des collèges et du lycée, opérateurs de bus,
// projet Altival (« en 2022, traversera » : formulation datée), taux de chômage.
// Voisines dites limitrophes : les six de Wikipédia (Saint-Maur-des-Fossés, Champigny-sur-Marne, Le Plessis-Trévise,
// La Queue-en-Brie, Ormesson-sur-Marne, Sucy-en-Brie).
// Photos : 4 inédites (hôtel de ville, sentier de la Gorgette, sentier du Moulin-à-Vent, chemin du parc des Rets, fichier
// Commons distinct de parc-du-chateau-des-rets.jpg) + villa Île-de-France, seule photo du Bois-l’Abbé (déjà prise par
// cafards et chenilles, réutilisation tolérée faute d’autre image du quartier). Tableau de 1864 écarté (prise et personne citée).
const GEO = geo('94019', 'Chennevières-sur-Marne')
const WIKI = wiki('Chennevières-sur-Marne', 'situation, Marne et îles, quartiers, logement, transports, histoire, galeries, patrimoine, économie')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Cages d’escalier du Bois-l’Abbé, caves voûtées du bourg autour de Saint-Pierre, pavillons accrochés au coteau, cabanons des bords de Marne, ateliers de la zone d’activités : à Chennevières-sur-Marne, la souris grise change d’adresse sans changer d’habitudes. Notre technicien remonte ses traces jusqu’au nid, l’attend sur son passage avec pièges et boîtiers verrouillés, puis mure une à une ses portes de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Chennevières-sur-Marne (94430) : du plateau briard à la rive de la Marne, la souris à tous les étages',
    paras: [
      'Les Canavérois sont **18 710** sur **5,22 km²** (Insee), à une quinzaine de kilomètres au sud-est de Paris. Leur commune prolonge la plaine de la Brie et surplombe la **Marne** à 104 mètres d’altitude ; la rivière la borde à l’ouest et deux îles, celle des **Vignerons** et l’**île d’Amour**, font partie du territoire (Wikipédia). Entre le bord du plateau et l’eau s’étagent les **coteaux**, classés, puis le vieux **bourg**, les ensembles du **Bois-l’Abbé** et les pavillons des **Hauts-de-Chennevières**. Une souris trouve sa place dans chacun de ces décors : un immeuble lui offre des gaines, une maison de pente un sous-sol, un jardin de rive un abri à outils.',
      'L’animal lui-même tient dans la main : **13 à 18 cm** queue comprise, une queue qui en représente à elle seule **7,5 à 10 cm** (université de Californie). Il rôde rarement à plus de **9 mètres** de son nid, se glisse par une fente de **6 mm** et ne boit pas, puisque ses aliments lui apportent l’eau nécessaire. Conséquence pratique : la souris croisée dans votre cuisine dort à quelques pas, dans un caisson de meuble ou un doublage de cloison. Pour notre **société de dératisation**, tout part de ce nid : un traitement mal visé ne fait que déplacer le problème.',
      'De **Saint-Maurice**, nos techniciens **Certibiocide** gagnent Chennevières par la vallée de la Marne, 7j/7, en soirée comme le week-end. Les surmulots des berges et des jardins sont traités dans le cadre de la [dératisation à Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne) ; les blattes des colonnes d’eau, sur la page [cafards à Chennevières-sur-Marne](/cafards/chennevieres-sur-marne). Quand l’accumulation d’objets rend un logement impossible à inspecter, le [nettoyage Diogène à Chennevières-sur-Marne](/nettoyage-diogene/chennevieres-sur-marne) précède nos pièges.',
    ],
  },
  chiffres: [
    { valeur: '3 586 hab/km²', texte: 'à Chennevières-sur-Marne selon l’Insee : sur un territoire compact, résidences et maisons mitoyennes partagent caves, réseaux et murs, de quoi permettre à une colonie de passer d’un logement à l’autre.', source: GEO },
    { valeur: '7 961', texte: 'logements recensés dans la commune en 2014, dont 57,6 % occupés par des ménages propriétaires, d’après Wikipédia : pour plus d’un foyer sur deux, c’est donc au propriétaire lui-même de réagir quand une souris franchit le seuil.', source: WIKI },
    { valeur: '9 m', texte: 'en général : le rayon dans lequel une souris domestique vit autour de son nid, selon l’université de Californie. Elle trotte dans le salon ? Son refuge est dans la pièce ou celle d’à côté.', source: UC_IPM_SOURIS },
    { valeur: '800 m', texte: 'environ : lâchée à cette distance, une souris capturée vivante sait encore rentrer, d’après l’université de Californie. La relâcher sur les berges ne fait que retarder son retour.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Chennevières-sur-Marne : cinq secteurs, cinq façons d’entrer chez vous',
    intro: 'Wikipédia recense **six quartiers**, chacun doté d’un comité depuis 2015 : le Bois-l’Abbé, les Bords de Marne, les Hauts-de-Chennevières - les Bordes, Paris Chennevières - le Fort-Mon Idée, le Centre-Ville - Belvédère - Zone d’activités et Moulin - Coteaux Sud. Nous les lisons comme cinq terrains de chasse, chacun avec ses abris et ses points faibles.',
    zones: [
      {
        nom: 'Bois-l’Abbé, le quartier partagé avec Champigny',
        texte: 'Classé quartier prioritaire, le **Bois-l’Abbé** s’étend à cheval sur Chennevières et Champigny-sur-Marne (Wikipédia) ; la **villa Île-de-France** en est l’un des immeubles (photo Wikimedia). Dans ce type de bâti collectif, la souris dispose d’un réseau caché : caves, locaux à poubelles, vide-ordures, colonnes montantes et gaines techniques. Le nid se forme au sous-sol, dans un carton oublié, puis les jeunes gagnent les étages par les canalisations. Le traitement couvre donc sous-sol et logements touchés, avec le bailleur, quelle que soit la commune inscrite sur l’adresse.',
        photo: photoVille('chennevieres-sur-marne', 'bois-l-abbe-villa-ile-de-france.jpg', 'Immeuble de la villa Île-de-France, quartier du Bois-l’Abbé, Chennevières-sur-Marne', 'La **villa Île-de-France** et ses étages : sous ce genre d’immeuble, caves et colonnes forment un réseau où la souris circule du sous-sol jusqu’aux cuisines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_%C3%8Ele_France_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_1.jpg'),
      },
      {
        nom: 'Hôtel de ville, centre et zone d’activités',
        texte: 'Le quartier **Centre-Ville - Belvédère - Zone d’activités** associe logements, commerces et entreprises. Au 31 décembre 2015, la commune recensait **1 601 établissements actifs**, dont 72 % dans le commerce, les transports et les services, parmi lesquels 18,9 % dans le commerce et la réparation automobile (Wikipédia). Garages, ateliers, entrepôts : volumes déserts la nuit, cartons, faux plafonds, gaines électriques, et parfois un casse-croûte oublié sur l’établi. Côté commerces de bouche, un traitement suivi et documenté répond aux exigences d’hygiène.',
        photo: photoVille('chennevieres-sur-marne', 'hotel-de-ville.jpg', 'Façade de l’hôtel de ville de Chennevières-sur-Marne', 'L’**hôtel de ville** de Chennevières : dans les bâtiments publics comme dans les bureaux voisins, faux plafonds et goulottes servent de couloirs aux souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_Chennevi%C3%A8res_Marne_2.jpg'),
      },
      {
        nom: 'Autour de Saint-Pierre : bourg de pierre et galeries anciennes',
        texte: 'Du village de 1709, qui comptait 164 habitants, subsiste le **bourg** groupé autour de l’**église Saint-Pierre**, érigée en paroisse en 1260 (Wikipédia). Sous Chennevières court un **réseau de galeries maçonnées**, sans doute lié aux carrières de calcaire exploitées pour bâtir. En surface, ce sont des maisons de pierre, des murs de clôture anciens, des ruelles comme le **sentier de la Gorgette**, bordé d’un vieux mur et d’une haie (photo Wikimedia). Joints creusés, soupiraux, caves en terre battue : la souris n’a que l’embarras du choix. Nous inspectons la maison jusqu’au grenier avant de reboucher.',
        photo: photoVille('chennevieres-sur-marne', 'sentier-de-la-gorgette.jpg', 'Le sentier de la Gorgette entre une haie et un vieux mur de pierre à Chennevières', 'Le **sentier de la Gorgette** et son vieux mur de pierre : dans un mur ancien aux joints dégarnis, chaque creux peut abriter une souris en route vers la cave voisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Gorgette_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_3.jpg'),
      },
      {
        nom: 'Coteaux, sentiers et pavillons en pente',
        texte: 'Les **coteaux** de Chennevières forment un site classé, que Wikipédia décrit comme très salubre, les vents et brouillards y étant entraînés vers le nord par les vallées de la Seine et de la Marne. Le quartier **Moulin - Coteaux Sud** et les pentes voisines sont faits de pavillons, de jardins en terrasses et de sentiers étroits, comme celui du **Moulin-à-Vent**, entre palissade et talus (photo Wikimedia). Quand une maison bâtie dans la pente possède un niveau semi-enterré (garage, chaufferie, cellier), c’est par là que la souris arrive, via une grille d’aération ou un bas de porte, avant de monter.',
        photo: photoVille('chennevieres-sur-marne', 'sentier-moulin-a-vent.jpg', 'Le sentier du Moulin-à-Vent, entre palissade et talus, à Chennevières-sur-Marne', 'Le **sentier du Moulin-à-Vent**, entre palissade et talus enherbé : le long de ces passages, les souris vont de jardin en jardin jusqu’aux sous-sols des pavillons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Moulin_Vent_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_1.jpg'),
      },
      {
        nom: 'Parc des Rets, plaine des Bordes et grands espaces verts',
        texte: 'Le nom des Bordes se retrouve dans la **plaine des Bordes**, parc départemental aux grands arbres, et dans la **ferme des Bordes** et sa grange de pierre (photos Wikimedia), comme dans celui du quartier des Hauts-de-Chennevières - les Bordes. Le **parc du château des Rets**, lui, offre un sous-bois de lierre et de jeunes arbres, traversé de chemins de terre le long d’une grille. Litière, haies, tas de branches : la petite faune y passe l’année. À la mauvaise saison, une partie des souris de ces espaces verts teste les garages et abris des maisons riveraines. Le traitement commence alors dehors, par la fermeture des accès.',
        photo: photoVille('chennevieres-sur-marne', 'parc-du-chateau-des-rets-chemin.jpg', 'Un chemin de terre sous les arbres le long d’une grille dans le parc des Rets', 'Un **chemin du parc des Rets**, sous les arbres et le long d’une grille : la litière d’un sous-bois héberge des rongeurs qui visitent les maisons voisines quand le froid s’installe.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ch%C3%A2teau_Rets_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2021-02-19_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Chennevières-sur-Marne : reconnaître l’intruse et ses traces en 4 photos',
    intro: 'Croiser une souris à midi reste exceptionnel : ses heures de pointe, d’après l’université du Nebraska, précèdent l’aube et suivent la tombée du jour. À Chennevières, elle se trahit par ses traces, dans un placard du Bois-l’Abbé comme dans le cellier d’une maison du coteau. Rapprochez vos indices de ces quatre images, ou envoyez-nous une photo par WhatsApp.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Entre **11 et 30 g** sur la balance (Wikipédia), un corps qui tient dans la paume, une longue queue fine. Elle saute à environ **25 cm** et se faufile là où passe un crayon (université du Nebraska). Dehors, elle vit moins d’un an ; à l’abri d’une maison, deux à trois ans. Pour ne pas la confondre avec un jeune rat, voyez [rat ou souris : les différences](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** telle qu’on la surprend au détour d’une plinthe, dans un appartement du Bois-l’Abbé ou une maison du vieux bourg canavérois.' },
      },
      {
        nom: 'Les crottes, premier signal d’alerte',
        texte: 'Fines, noires, de **3 à 6 mm**, laissées par dizaines : **50 à 75 par jour** et par souris, compte l’université du Nebraska. Elles jalonnent les trajets, au pied des murs, au fond des tiroirs, derrière la cuisinière. Les manipuler sans précaution expose aux germes de l’animal : réservoir de **leptospirose** pour Santé publique France, la souris peut aussi transmettre **salmonellose** et **chorioméningite lymphocytaire**, selon les chercheurs californiens. Comparaison utile : [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** auprès de petites pièces : dans une cuisine canavéroise, on les découvre en tirant le lave-vaisselle ou en vidant le placard à épicerie.' },
      },
      {
        nom: 'Le placard pillé et le nid',
        texte: 'Biscottes entamées, sachet de semoule percé, carton grignoté en frange, **odeur musquée** quand on ouvre la porte : une souris a fait ses courses. Son nid, petite boule de matières déchiquetées (papier journal, laine minérale, vieux linge), se loge dans un endroit chaud et tranquille : derrière un tiroir, sous un meuble d’évier, au fond d’un carton de cave ([souris dans la cuisine : les premiers gestes](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes contre la cloison, au fond d’un placard** : chez vous, c’est le genre d’indice qui nous mène au caisson du meuble ou au coffrage du tuyau voisin.' },
      },
      {
        nom: 'Les interstices et les passages',
        texte: 'Toute fente de **6 mm** ou plus fait l’affaire : tuyau mal jointoyé sous l’évier, câble traversant un mur, aération de cave, seuil de garage usé, joint de pierre vidé par le temps. Côté matériaux, le Nebraska mise sur le cuivre tressé, l’inox en fibre, le grillage de 6 mm et le mortier ; la Californie écarte la paille de fer, vite rouillée.',
        photo: { ...PH_FENTE, legende: 'Une **souris lovée dans un interstice** entre mur et pierre : sur les maisons de pierre du bourg, ce sont ces creux que nous comblons après les captures.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi Chennevières-sur-Marne attire les souris : pierre ancienne, pentes, rive et activité',
    paras: [
      'Le sous-sol de Chennevières a été creusé de longue date. Wikipédia évoque un **réseau de galeries maçonnées**, que la tradition décrit comme des souterrains de fuite, mais qui servaient plus probablement à l’extraction du calcaire employé dans les constructions dès le Moyen Âge. Le **fort de Champigny**, ouvrage semi-enterré bâti après 1870 sur le territoire de Chennevières, a vu ses carrières abriter des troupes et des approvisionnements. Pour un rongeur, ce passé se traduit par des caves anciennes et des murs de pierre aux joints vieillis.',
      'Le nom même de la ville vient du **chanvre** : les « chennevières » désignaient des lieux humides où on le cultivait (Wikipédia). Aujourd’hui, la Marne borde la commune à l’ouest, et le quartier **Bords de Marne** regarde les îles des Vignerons et d’Amour. Ce bord d’eau intéresse d’abord le surmulot ; la souris, qui tire son eau de sa nourriture, s’installe plutôt dans les maisons, les abris et les cabanons. Des crottes d’un centimètre ou davantage près de la rive orientent vers la [dératisation à Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne).',
      'Météo-France classe Chennevières en climat océanique altéré, hivers froids compris. Or l’abri d’une maison prolonge la vie d’une souris jusqu’à deux ou trois ans, quand l’extérieur la limite à moins d’une année (Wikipédia) ; chaque femelle peut mettre bas **5 à 10 fois** dans l’année, cinq ou six souriceaux par portée, eux-mêmes adultes vers cinq ou six semaines (université de Californie). Une cave tiède sous un pavillon du coteau ou une chaufferie d’immeuble au Bois-l’Abbé devient en un hiver une pouponnière. Intervenir tôt limite la taille de la colonie, donc la durée du traitement.',
      'Chennevières vit aussi au rythme de ses rendez-vous : **brocante du centre-ville** en mai et en octobre, village des associations, féeries de Noël (Wikipédia). Meubles anciens, cartons de livres, malles de vêtements qui changent de mains : avant de les monter dans une chambre, un coup d’œil au fond des tiroirs et des cartons évite d’héberger une passagère clandestine. La gare du RER A qui porte son nom, **La Varenne - Chennevières**, se trouve à Saint-Maur-des-Fossés ; les bus 208B et 208S conduisent les Canavérois au RER de Saint-Maur - Champigny, le 308 relie Créteil à Villiers-sur-Marne - Le Plessis-Trévise.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Chennevières-sur-Marne (94430) : quatre temps, du cliché au colmatage',
    etapes: [
      { t: 'Le chiffrage à distance', x: 'Votre photo de crottes ou d’emballage grignoté arrive sur notre WhatsApp, ou vous appelez le **07 68 07 72 19** : l’animal est identifié et le montant fixé avant que la camionnette ne prenne la direction de Chennevières. Un appartement démarre **dès 120 € TTC** ; maison sur sous-sol, boutique, garage automobile ou copropriété reçoivent un devis gratuit ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'La traque du nid', x: 'Le technicien suit les crottes à la lampe jusqu’au refuge : plinthes, socles de meubles, coffrages, cave voûtée, combles, faux plafond. Il note chaque brèche d’au moins 6 mm et la façon dont l’animal passe d’une pièce à l’autre.' },
      { t: 'Le piégeage', x: 'Les pièges, à ressort ou connectés, vont par deux et jalonnent le parcours de la souris tous les 3 mètres au plus, écart que recommande l’université de Californie. Des plaques engluées bordent les plinthes, des **boîtiers d’appâtage verrouillés** gardent le biocide professionnel hors d’atteinte. Potager, poules ou chien au jardin ? Le [piège Ekomille](/services/deratisation-ecologique) se passe de tout raticide.' },
      { t: 'Le colmatage, puis la vérification', x: 'Dernière souris prise, les entrées sont scellées au cuivre, à l’inox, au grillage serré ou au mortier, suivant le matériau du mur. Notre contrôle intervient ensuite, complété par un second passage si besoin ou selon ce que prévoit le devis. Le traitement s’achève sur une attestation signée et **douze mois de garantie** pour les pièces couvertes.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Chennevières-sur-Marne (94430) : cinq chantiers que la ville connaît',
    cas: [
      { t: 'Un logement du Bois-l’Abbé, souris venues du sous-sol', x: 'Grignotages sous l’évier, crottes sur le plan de travail au réveil : la souris grimpe depuis la cave le long de la gaine des canalisations. Traitement de l’appartement, colmatage autour des tuyaux, puis lettre au bailleur pour que caves et vide-ordures passent à leur tour entre nos mains.' },
      { t: 'Le sous-sol d’un pavillon sur le coteau', x: 'Garage et chaufferie au niveau bas, crottes dans les cartons de guirlandes, trottinements derrière la cloison du cellier. Le niveau semi-enterré reçoit les pièges ; l’accès (porte basculante, ventilation, traversée de câble) se referme au grillage de 6 mm.' },
      { t: 'La cave voûtée d’une maison du bourg', x: 'Murs de pierre, sol en terre battue, étagères chargées de bocaux. La souris profite des joints creusés et du soupirail. Inspection complète jusqu’aux combles, pièges sur les trajets, puis rebouchage au mortier ou au treillis.' },
      { t: 'L’atelier d’un garage de la zone d’activités', x: 'Câbles grignotés, nid dans un carton de pièces détachées. Un fil dénudé par les incisives peut mettre le feu (université de Californie) : boîtiers verrouillés au sol, pièges plaqués aux murs, goulottes refermées, et un exterminateur qui passe après la fermeture de l’atelier.' },
      { t: 'La réserve d’un commerce alimentaire du centre', x: 'Sacs entamés, crottes derrière les rayonnages. Le règlement européen 852/2004 veut que toute entreprise du secteur alimentaire maîtrise les nuisibles par écrit ; nous livrons plan de pose, dispositifs numérotés, relevés consignés et attestation, et passons avant l’ouverture.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Chennevières-sur-Marne : propriétaire, bailleur ou syndic, à qui revient la facture ?',
    paras: [
      'Locataire canavérois, vous pouvez invoquer l’article 6 de la loi de 1989 sur les baux : le logement loué doit être exempt de toute infestation d’espèces nuisibles et de parasites, et service-public.fr fait figurer l’absence de ces animaux parmi les conditions de décence. Souris présentes à l’entrée dans les lieux ou venues des parties communes ? Écrivez au bailleur, photos datées à l’appui.',
      'Au Bois-l’Abbé comme dans les petites copropriétés du centre, caves, locaux poubelles, vide-ordures et gaines sont communs. Leur traitement incombe au bailleur ou au syndic ; service-public.fr la range parmi les charges qu’il peut ensuite répercuter sur les locataires. Piéger dans un seul appartement pendant que la colonie prospère au sous-sol n’offre qu’un répit : informez le gestionnaire et vos voisins.',
      'Propriétaire occupant, situation de 57,6 % des ménages en 2014 (Wikipédia), vous financez seul l’intervention ; artisan ou commerçant, vous gardez la trace de vos mesures. Notre attestation nomme les accès trouvés, les pièces traitées et les dispositifs posés. Tout le détail : [nuisibles en location et en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour se débarrasser des souris dans un appartement de Chennevières-sur-Marne ?', a: 'À partir de **120 € TTC** pour un appartement, au Bois-l’Abbé comme au centre-ville. Un pavillon, un atelier ou une copropriété font l’objet d’un chiffrage gratuit, sur photo ou sur place ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Venez-vous en urgence à Chennevières un samedi soir pour une souris ?', a: 'Oui, nos équipes travaillent 7j/7, y compris en soirée et le week-end. Un message ou un appel suffit pour caler l’heure et le prix. D’ici notre arrivée : porte de la pièce fermée, denrées à l’abri, crottes laissées en place pour le diagnostic.' },
    { q: 'J’habite au Bois-l’Abbé, côté Chennevières : à qui signaler les souris de l’immeuble ?', a: 'Au bailleur, par écrit et avec photos : caves, vide-ordures et gaines relèvent de lui. Le quartier étant partagé avec Champigny-sur-Marne, précisez bien l’adresse et le bâtiment. Chez vous, rangez les denrées dans des boîtes fermées et retirez les cartons qui traînent au sol.' },
    { q: 'Ma maison sur le coteau a un garage en sous-sol : est-ce le point faible ?', a: 'Oui, dans une maison en pente, le niveau semi-enterré concentre les entrées : porte de garage mal ajustée, aération de chaufferie, traversée de câbles. C’est là que nous posons les premiers pièges et que nous rebouchons en priorité, avant de remonter vers la cuisine.' },
    { q: 'Les coteaux sont un site classé : vos rebouchages modifient-ils la façade ?', a: 'Nos colmatages restent discrets : grillage fin derrière une grille existante, mortier au ras d’un joint, bas de porte ajusté. Si un aménagement visible de la façade devait être envisagé, renseignez-vous auprès de la mairie avant les travaux.' },
    { q: 'Ma maison du vieux bourg repose-t-elle sur les galeries souterraines, et est-ce un risque ?', a: 'Wikipédia mentionne un réseau de galeries maçonnées sous Chennevières, sans détailler leur tracé. Le risque concret, pour les souris, vient surtout de la cave elle-même : joints creusés, soupirail, sol en terre battue. Nous inspectons le sous-sol à la lampe et rebouchons ce qui communique avec les pièces de vie.' },
    { q: 'Notre maison donne sur la Marne, face aux îles : rats ou souris ?', a: 'Les deux sont possibles, mais pas au même endroit : le surmulot longe la rive et creuse dans les talus, la souris préfère l’intérieur des maisons et des abris. Crottes de 3 à 6 mm : souris. Plus d’un centimètre : rat, et c’est alors la [dératisation à Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne) qui s’impose.' },
    { q: 'J’ai rapporté un buffet de la brocante du centre-ville : faut-il craindre des souris ?', a: 'Une souris peut se cacher dans un meuble ou un carton entreposé longtemps. Avant de monter l’objet dans une pièce de vie, videz les tiroirs, inspectez le fond et les pieds, et cherchez des crottes ou des fibres déchiquetées. Au moindre doute, envoyez-nous une photo.' },
    { q: 'Mon garage automobile de la zone d’activités a des câbles rongés : intervenez-vous ?', a: 'Oui, après la fermeture de l’atelier. Boîtiers verrouillés au sol, pièges contre les murs, goulottes refermées, attestation à la clé. Les gaines entamées méritent l’œil d’un électricien : l’université de Californie relie ces dégâts à des départs de feu.' },
    { q: 'La cantine de l’école de mon enfant a des souris : qui s’en charge ?', a: 'Le bâtiment scolaire relève de son gestionnaire public, qui commande le traitement auprès d’un professionnel. Signalez le problème à la direction de l’école par écrit. Pour une crèche privée, une association ou un centre de loisirs, nous intervenons sur demande du responsable, hors présence des enfants.' },
    { q: 'Notre pavillon touche un parc boisé : comment éviter les souris à l’automne ?', a: 'Bûches et composteur à distance des murs, graines et croquettes en bacs clos, bas de porte posé au garage, grilles d’aération doublées d’une maille de 6 mm. Un piège témoin au garage signalera sa première visite.' },
    { q: 'Je loue un logement meublé aux voyageurs : comment réagir face à une souris ?', a: 'Vite et discrètement : un traitement entre deux séjours, avec pièges hors de vue et rebouchage des accès. Notre article [une souris dans une location de courte durée](/blog/souris-airbnb-saint-maur-des-fosses), écrit à Saint-Maur, sur l’autre rive, raconte ce cas.' },
    { q: 'Comment distinguer les crottes de souris d’autres traces ?', a: 'Pointues aux extrémités, longues de 3 à 6 mm, elles s’alignent au bas des murs et s’entassent dans les tiroirs ; une souris en produit jusqu’à 75 en une journée (université du Nebraska). Envoyez un cliché avec une pièce de monnaie : la réponse ne vous coûte rien.' },
    { q: 'Comment ramasser les crottes sans m’exposer ?', a: 'La recette des CDC américains : trente minutes d’aération, gants aux mains, vaporisation d’eau javellisée (une dose pour neuf d’eau), cinq minutes de pose, puis essuyage au papier jeté en sac clos. L’aspirateur, lui, disperse les poussières ([leptospirose : les précautions](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Les plaques engluées que j’achète en magasin sont-elles une bonne idée ?', a: 'Elles capturent, mais mal placées elles restent vides, et elles posent problème avec un chat ou des enfants. Nous les posons à plat contre les murs, sur les trajets réels, et les relevons à chaque visite. Avant de vous lancer seul, lisez [plaque à glu et location saisonnière](/blog/souris-piege-glu-gite-location).' },
    { q: 'Les appareils à ultrasons suffisent-ils contre les souris ?', a: 'Non : les chercheurs californiens leur accordent un effet très mince ([notre analyse](/blog/ultrasons-anti-rongeurs-efficaces)). Le traitement efficace tient en trois gestes : trouver le nid, piéger les trajets, boucher les entrées.' },
    { q: 'Mon chat ou mon chien risque-t-il quelque chose avec vos appâts ?', a: 'Chaque appât reste sous clé dans un boîtier posé sur les trajets des souris et reporté sur le plan remis en fin de visite. Refus de tout biocide ? Pièges mécaniques et multicapture Ekomille font le travail.' },
    { q: 'Combien de temps pour se débarrasser des souris ?', a: 'Tout dépend de la colonie et des accès. Un piège bien posé peut capturer la nuit même ; un appât agit sur plusieurs jours (université de Californie). Notre visite de contrôle constate la fin de l’activité, un second passage s’ajoute si besoin, et le colmatage ferme la porte aux suivantes.' },
    { q: 'Intervenez-vous dans les villes limitrophes de Chennevières-sur-Marne ?', a: 'Oui, dans les six communes qui la touchent : [Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses) de l’autre côté de l’eau, [Champigny-sur-Marne](/souris/champigny-sur-marne) avec qui elle partage le Bois-l’Abbé, [Le Plessis-Trévise](/souris/le-plessis-trevise), [La Queue-en-Brie](/souris/la-queue-en-brie), [Ormesson-sur-Marne](/souris/ormesson-sur-marne) et [Sucy-en-Brie](/souris/sucy-en-brie). Pour tout le département : [souris dans le Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Quelle garantie après votre passage, et comment obtenir un devis ?', a: 'Si les souris reviennent dans les pièces traitées au cours de l’année, nous revenons sans frais constater et agir. Devis gratuit au **07 68 07 72 19** ou sur photo par WhatsApp ; véhicule banalisé possible pour plus de discrétion.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Chennevières-sur-Marne (94430) : 7 points à garder en tête',
      points: [
        '**Dès 120 € TTC** pour un appartement à Chennevières ; pavillon, garage, commerce ou copropriété sur devis gratuit ([nos tarifs](/tarifs/deratisation)).',
        '**6 mm** : la largeur d’une fente suffisante pour une souris. Nous refermons tous les accès trouvés.',
        '**Le nid est à quelques pas** de l’endroit où vous la voyez, à 9 mètres au plus en général.',
        '**Sur le coteau**, le niveau semi-enterré des maisons en pente est la première porte d’entrée.',
        '**Au Bois-l’Abbé**, le traitement des caves et vide-ordures se décide avec le bailleur.',
        '**Pièges, plaques, boîtiers verrouillés**, ou piège Ekomille sans raticide.',
        '**7j/7**, soirées et week-ends, techniciens Certibiocide, garantie 1 an, attestation fournie.',
      ],
    },
    barometre: 'Longueur, portées, crottes, distance au nid : rien ici n’est approximatif, tout vient des universités de Californie et du Nebraska, de Santé publique France, de l’Insee et, pour Chennevières, de Wikipédia. Le détail de nos méthodes : [souris, notre service](/services/souris).',
    interventionNote: 'Un chantier véritable, étape après étape : [une souris capturée à la plaque engluée dans le 11e arrondissement](/blog/souris-plaque-engluee-paris-11). Pour savoir où placer un piège en attendant notre visite : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Les outils de notre dératiseur contre les souris à Chennevières-sur-Marne',
      intro: 'Une cave voûtée du bourg, un atelier de la zone d’activités et une cage d’escalier du Bois-l’Abbé demandent chacun leur réglage. Voici de quoi se compose l’élimination des souris chez nous.',
      items: [
        { t: 'Le piège à ressort ou connecté', x: 'Toujours en binôme, espacé de 3 mètres au maximum ; la version connectée prévient dès qu’elle se déclenche, idéale pour un local fermé le week-end.' },
        { t: 'La plaque engluée', x: 'Plaquée contre le mur là où la souris passe, contrôlée à chaque venue, tenue loin des enfants et des animaux.' },
        { t: 'Le boîtier d’appâtage verrouillé', x: 'Seul le technicien **Certibiocide** l’ouvre ; l’appât professionnel agit en quelques jours. Indiqué pour les grands sous-sols.' },
        { t: 'Le multicapture Ekomille', x: 'Le [piège Ekomille](/services/deratisation-ecologique) attrape les rongeurs sans substance toxique : à envisager près d’un potager ou dans un foyer avec animaux.' },
        { t: 'Le colmatage', x: 'Cuivre, inox, grillage de 6 mm ou mortier (université du Nebraska) : sans lui, le traitement ne dure pas.' },
      ],
    },
    pourquoi: {
      titre: 'Chennevières-sur-Marne : ce que change le recours à notre société de dératisation',
      items: [
        { t: 'Le montant connu d’avance', x: 'Une photo suffit pour le chiffrer.' },
        { t: 'Le nid avant le produit', x: 'Nous cherchons refuge et accès, puis ajustons le traitement à votre logement.' },
        { t: 'Des techniciens habilités', x: 'Sans Certibiocide, impossible de manipuler les biocides professionnels.' },
        { t: 'Des entrées condamnées', x: 'Faute de rebouchage, d’autres souris occuperaient vite la place.' },
        { t: 'Une attestation détaillée', x: 'Bailleur, syndic ou inspecteur y trouvent accès et pièces traitées.' },
        { t: 'La réactivité en cas d’urgence', x: 'Saint-Maurice est à quelques kilomètres ; véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite à Chennevières-sur-Marne : quoi faire, quoi éviter',
      faire: [
        'Placer farine, céréales et croquettes dans des **boîtes rigides**.',
        'Descendre la **poubelle** chaque soir.',
        'Photographier les **crottes**, une pièce à côté.',
        'Repérer **où et quand** vous entendez l’animal.',
        'Dégager l’accès à la **cave**, au garage, au dessous d’évier et aux trappes.',
      ],
      eviter: [
        'Passer l’**aspirateur** sur les crottes.',
        'Reboucher les trous **avant notre diagnostic**.',
        'Disposer des **raticides achetés en grande surface** là où jouent les enfants.',
        'Laisser **croquettes ou graines** accessibles la nuit.',
        'Miser sur un **émetteur à ultrasons**.',
      ],
      note: 'Pour comprendre par où l’animal s’est introduit : [les entrées des souris dans une maison](/blog/souris-par-ou-entrent-elles).',
    },
    tarifsIntro: 'À Chennevières-sur-Marne, le tarif dépend de l’adresse (logement du Bois-l’Abbé, maison du coteau, atelier, commerce, parties communes), des pièces concernées et du colmatage à prévoir : dès 120 € TTC pour un appartement, devis gratuit ailleurs.',
    garantie: {
      titre: 'Souris de retour à Chennevières-sur-Marne : notre garantie d’un an',
      paras: [
        'Une récidive signale en règle générale une ouverture restée invisible : passage derrière un meuble scellé, gaine commune, cave d’à côté jamais traitée, grille de garage cassée depuis notre visite.',
        'Durant **douze mois**, nous revenons sans frais, trouvons la nouvelle entrée et reprenons le traitement des pièces inscrites au devis. Si tout vient des caves communes, notre compte rendu écrit donne du poids à votre réclamation.',
      ],
    },
    pros: {
      titre: 'Garages, commerces, bureaux et résidences de Chennevières-sur-Marne : un suivi souris',
      intro: 'Dans une ville qui comptait 1 601 établissements actifs fin 2015 (Wikipédia), une souris dans une réserve ou un atelier coûte du stock, du câblage et parfois une remarque d’inspection. Nous adaptons le suivi à chaque activité.',
      items: [
        { t: 'Commerces de bouche et restaurants', x: 'Postes numérotés, cahier de relevés, attestation, passages hors service : le règlement 852/2004 est couvert.' },
        { t: 'Garages et ateliers', x: 'Postes au sol, pièges le long des murs, protection des goulottes, interventions hors des heures d’atelier.' },
        { t: 'Bailleurs et syndics', x: 'Une campagne sur l’ensemble du sous-sol (caves, vide-ordures, locaux poubelles), puis un rapport bâtiment par bâtiment.' },
        { t: 'Bureaux et services', x: 'Faux plafonds, cuisines d’équipe, archives : passages le soir ou le week-end.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : protéger durablement votre logement canavérois des souris',
      items: [
        { t: 'Les entrées', x: 'Une ronde par saison au bas des murs et autour des tuyaux ; ce qui laisse passer un crayon se rebouche.' },
        { t: 'Le niveau bas', x: 'Garage et cave rangés, cartons remplacés par des bacs à couvercle, porte de garage fermée la nuit.' },
        { t: 'Les provisions', x: 'Bocaux et boîtes hermétiques, graines pour oiseaux loin de la façade, gamelles rentrées le soir.' },
        { t: 'Le jardin', x: 'Composteur à distance des murs, bois de chauffage surélevé, végétation dégagée au pied de la maison.' },
        { t: 'La surveillance', x: 'Un piège témoin dans la cave voûtée ou sous l’évier : la moindre récidive se voit au matin.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Chennevières-sur-Marne (94430) : un exterminateur 7 jours sur 7',
      paras: [
        'Souris qui traverse la chambre d’un tout-petit, inspection d’hygiène annoncée dans une cuisine du centre, odeur de câble chauffé derrière le compteur : à Chennevières, ce type d’**urgence** prend la tête de notre planning, en soirée comme le dimanche.',
        'Au **07 68 07 72 19**, par la voix ou par WhatsApp, vous obtenez un montant et un horaire. Notre exterminateur arrive de Saint-Maurice avec pièges, boîtiers sous clé et matériel de colmatage : l’élimination commence dès la première visite.',
      ],
    },
    mairieNote: 'Une colonie dans un immeuble canavérois regarde d’abord le bailleur ou le syndic. Si une propriété voisine délaissée nourrit le problème et que ses responsables ne bougent pas, la mairie peut être saisie au titre de l’hygiène et de la salubrité.',
  },
}
export default fiche
