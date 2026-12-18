import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Fresnes (refonte du 19/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/fresnes.txt et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
const GEO = geo('94034', 'Fresnes')
const WIKI = wiki('Fresnes', 'histoire, Bièvre et ru de Rungis, morphologie urbaine, grands ensembles, logement, écoquartier, centre pénitentiaire, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Dix-huit grands ensembles cités par Wikipédia, des pavillons nés des lotissements des années 1930, la Bièvre et le ru de Rungis, deux autoroutes qui découpent la ville : à Fresnes, la souris domestique a plus d’une route vers votre cuisine. Nous débusquons son refuge, la piégeons là où elle passe et bouchons ses accès de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Fresnes (94260) : une ville d’immeubles coupée par l’A6 et l’A86, des souris à chaque étage',
    paras: [
      'Fresnes réunit **29 528 habitants** sur **3,55 km²**, soit **8 314 habitants au km²** (Insee), et les appartements formaient **85,4 %** de ses logements en 2019 (Wikipédia). Connue pour son **centre pénitentiaire**, construit de 1895 à 1900, la commune a pourtant longtemps été un village : au début du XXe siècle, 125 maisons, une vingtaine d’ateliers et neuf exploitations agricoles n’occupaient que 10 de ses 341 hectares. Les lotissements des années 1930, puis les grands ensembles d’après 1950, ont tout changé. Chaque époque a laissé ses accès à la souris : soupirail de maison ancienne, vide sanitaire de pavillon, gaine d’immeuble.',
      'La souris domestique a des exigences minimes. Un orifice de **6 mm** lui ouvre un bâtiment ; quelques lambeaux de papier, d’isolant ou de tissu font son nid ; ses aliments couvrent ses besoins en eau, au point qu’elle peut vivre sans boire (université de Californie). Son rayon d’action ne dépasse guère **9 mètres**. Pour notre **société de dératisation**, une souris vue au salon niche donc dans l’appartement ou contre sa cloison : c’est là que commence le traitement, avant tout dépôt d’appât.',
      'Notre équipe **Certibiocide** est basée à **Saint-Maurice** et se déplace à Fresnes tous les jours, soirs et week-ends inclus. Grosses crottes, terrier sur un talus : c’est l’affaire de la [dératisation à Fresnes](/deratisation/fresnes). Piqûres groupées aux chevilles : regardez du côté des [puces à Fresnes](/puces/fresnes). Petits insectes bruns près de l’évier : [cafards à Fresnes](/cafards/fresnes). Et quand un appartement déborde d’affaires entassées, un [nettoyage Diogène à Fresnes](/nettoyage-diogene/fresnes) passe avant le piégeage.',
    ],
  },
  chiffres: [
    { valeur: '85,4 %', texte: 'des logements fresnois étaient des appartements en 2019 (Wikipédia). Caves partagées, colonnes montantes, locaux à ordures : en immeuble, la souris voyage d’un foyer à l’autre sans mettre le nez dehors.', source: WIKI },
    { valeur: '8 314 hab/km²', texte: 'Densité relevée par l’Insee : des logements empilés et serrés, où une cloison mitoyenne ou une gaine commune suffit à faire passer un rongeur chez le voisin.', source: GEO },
    { valeur: '25 cm', texte: 'Hauteur qu’une souris franchit d’un bond, selon l’université du Nebraska : une marche, une plinthe haute ou le rebord d’un bac ne la retiennent pas.', source: NEBRASKA_G1105 },
    { valeur: '5 à 10', texte: 'portées par an, de cinq ou six souriceaux chacune (université de Californie) : dans un appartement chauffé, une petite colonie se forme en quelques mois si personne n’intervient.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Fresnes : de Saint-Éloi aux rives du ru, cinq secteurs passés à la loupe',
    intro: 'L’A6 et l’A86 découpent Fresnes en morceaux : à l’est, la plaine de Montjean et les parcs d’activités ; au centre, l’écoquartier de la Cerisaie ; à l’ouest, les quartiers résidentiels, nord et sud, de part et d’autre de l’A86 (Wikipédia). Pour la souris, nous retenons cinq secteurs : le **vieux Fresnes**, les **grands ensembles**, le **ru de Rungis**, le tracé de l’**aqueduc Médicis** et les **lotissements pavillonnaires** avec leurs jardins publics.',
    zones: [
      {
        nom: 'Le vieux Fresnes autour de l’église Saint-Éloi',
        texte: 'Le nom de la ville viendrait des frênes qui poussaient là ; une nécropole mérovingienne prouve une présence humaine ancienne, et l’**église Saint-Éloi** a été bâtie à l’époque où une bulle pontificale plaça le village sous protection directe (Wikipédia). Dans le bâti ancien de la commune, maisons de moellons et anciennes fermes ont des soubassements que le temps creuse : joint effrité, soupirail ouvert, seuil de cave affaissé. La souris s’y loge au frais du cellier et monte vers la cuisine par les gaines. Avant tout traitement, nous faisons le tour de la maison au ras du sol, lampe en main.',
        photo: photoVille('fresnes', 'eglise-saint-eloi.jpg', 'L’église Saint-Éloi de Fresnes', 'L’**église Saint-Éloi**, repère du vieux Fresnes : dans le bâti ancien de la commune, caves et soupiraux offrent à la souris des cachettes tranquilles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_%C3%89loi_-_Fresnes_(FR94)_-_2022-05-29_-_1.jpg'),
      },
      {
        nom: 'Les grands ensembles, du Clos La Garenne aux Corsaires',
        texte: 'Wikipédia en cite dix-huit, répartis dans toute la ville : le **Clos La Garenne**, le **Val de Bièvre** dit « Les 32 » et **Maurice Ténine** au centre, les **Thibaudes**, la **Sablonière**, les **Gémeaux** ou les **Tourvoies** au sud, la **Peupleraie** et les **Anémones** à l’ouest, la **Fosse aux Loups**, les **Groux** ou les **Corsaires** au nord. La Peupleraie et le Domaine du Moulin de Berny ont été élevés dans les années 1960 et 1970 sur les prairies d’un ancien bras de la Bièvre. Dans ces résidences, caves, locaux à déchets et gaines verticales relient des dizaines de foyers : un traitement isolé tient mal, il faut associer le bailleur ou le syndic au plan d’action.',
        photo: photoVille('fresnes', 'domaine-de-la-peupleraie.jpg', 'Immeuble du domaine de la Peupleraie au-dessus de ses pelouses, à Fresnes', 'Le **domaine de la Peupleraie**, élevé sur d’anciennes prairies de la Bièvre : dans un immeuble collectif, la souris circule par le sous-sol et les gaines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Domaine_Peupleraie_-_Fresnes_(FR94)_-_2022-05-29_-_1.jpg'),
      },
      {
        nom: 'Le ru de Rungis et la prairie du parc des Aulnes',
        texte: 'Né à la Colline Cacao, à Rungis, le **ru de Rungis** traverse Fresnes ; sa confluence avec la Bièvre se trouvait autrefois dans les prairies, à hauteur de ce qui est devenu le croisement entre boulevard Pasteur et rue Yvon (Wikipédia). Au **parc des Aulnes**, il serpente entre berges de terre et touffes de joncs, à côté d’une prairie aux herbes hautes. Ce décor plaît surtout au rat ; la souris domestique y passe, mais elle préfère un bâtiment, car à l’abri son espérance de vie passe de moins d’un an à deux ou trois ans (Wikipédia). Pour une maison voisine d’un parc, le traitement préventif porte donc sur les ouvertures basses : grille d’aération, seuil, traversée de tuyau.',
        photo: photoVille('fresnes', 'prairie-parc-des-aulnes.jpg', 'Herbe haute au soleil, buissons et arbres dans la prairie du parc des Aulnes à Fresnes', 'La **prairie du parc des Aulnes** : graines et herbes hautes nourrissent la souris à la belle saison, mais c’est contre un mur abrité qu’elle cherche à nicher.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_des_Aulnes_(15).jpg'),
      },
      {
        nom: 'Sur le tracé de l’aqueduc Médicis : le regard de la Loge',
        texte: 'Construit pour alimenter en eau la rive gauche de Paris, l’**aqueduc Médicis** chemine par Fresnes, L’Haÿ-les-Roses, Cachan, Arcueil et Gentilly (Wikipédia). Sur la commune, le **regard de la Loge** en garde la trace. Les ouvrages d’eau enterrés intéressent surtout le rat ; la souris, elle, recherche un logement chauffé et sec, pas une conduite. Avant tout traitement, nous identifions donc l’animal à ses crottes : 3 à 6 mm pour une souris, bien davantage pour un rat, qui relève de la [dératisation à Fresnes](/deratisation/fresnes).',
        photo: photoVille('fresnes', 'regard-loge.jpg', 'Le regard de la Loge de l’aqueduc Médicis à Fresnes', 'Le **regard de la Loge**, sur l’aqueduc Médicis : ce patrimoine de l’eau concerne le rat bien plus que la souris, qui vit dans les logements.', 'Poulpy', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Regard_de_la_Loge_-_Aqueduc_M%C3%A9dicis_-_Fresnes_-_01.jpg'),
      },
      {
        nom: 'Les lotissements pavillonnaires et les jardins publics',
        texte: 'Les premiers lotissements apparaissent à Fresnes dans les années 1930, et la population grimpe alors (Wikipédia). Un modeste cours d’eau, le **ru de Fresnes**, qui coulait entre les actuelles rues Ambroise-Roux et de Verdun, a disparu vers 1925 sous ces nouvelles rues. En 2019, les maisons individuelles ne représentaient plus que **13,2 %** des logements. Garage, vide sanitaire, abri de jardin, tas de bois : un pavillon offre à la souris plusieurs portes. Les jardins publics, comme le **parc André-Villette**, n’abritent pas son nid, mais un goûter oublié lui fournit un repas. Le traitement d’une maison se chiffre sur devis, après une visite du sous-sol aux combles.',
        photo: photoVille('fresnes', 'parc-andre-villette.jpg', 'Pelouses et arbres du parc André-Villette à Fresnes', 'Le **parc André-Villette** : les restes d’un pique-nique attirent la souris sur les pelouses, mais elle retourne dormir dans un bâtiment.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fresnes_Parc_Andre_Villette_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Fresnes : quatre photos pour la reconnaître, elle et ses traces',
    intro: 'L’université du Nebraska place l’essentiel de son activité entre la tombée du jour et l’aube : à Fresnes, on remarque donc ses traces bien avant l’animal, dans un placard de cuisine de grand ensemble comme dans le garage d’un pavillon. Comparez avec ces quatre photos et, au besoin, envoyez-nous la vôtre sur WhatsApp.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Avec sa queue, qui compte pour **7,5 à 10 cm**, elle atteint **13 à 18 cm** ; son poids varie de **11 à 30 g** (université de Californie, Wikipédia). Elle s’insinue dans une fente de **6 mm** et monte d’un bond à **25 cm** environ (université du Nebraska). Pour la distinguer d’un jeune rat, consultez [reconnaître un rat d’une souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : à Fresnes, on la surprend au crépuscule le long d’un mur de cuisine, en appartement comme en pavillon.' },
      },
      {
        nom: 'Les crottes, indice numéro un',
        texte: 'Petites, noires, de **3 à 6 mm**, chaque animal en laissant **50 à 75** quotidiennement, selon l’université du Nebraska : elles jalonnent le bas des murs, le fond des tiroirs, l’arrière du réfrigérateur. Les ramasser demande des précautions : Santé publique France compte la souris au nombre des rongeurs réservoirs de **leptospirose**, et l’université de Californie signale aussi **salmonellose** et **chorioméningite lymphocytaire** ([distinguer les crottes des deux rongeurs](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** auprès de pièces de monnaie : photographiez les vôtres de la même façon, nous identifierons le rongeur depuis votre cliché.' },
      },
      {
        nom: 'Le placard fouillé, le nid tout proche',
        texte: 'Riz répandu, coin de paquet découpé net, confettis de papier, **odeur musquée** tenace : la souris fait ses provisions. Son nid, un tas de papier, d’isolant ou de textile mis en charpie, se trouve à deux pas : sous un tiroir, derrière la plinthe d’un meuble bas, au fond d’une cave encombrée. C’est près de lui que nous plaçons les premiers pièges ([où poser un piège à souris](/blog/ou-poser-piege-a-souris)).',
        photo: { ...PH_PLACARD, legende: 'Crottes semées au **fond d’un placard**, côté mur : dans les cuisines de Fresnes, notre inspection commence là, puis passe derrière le lave-linge et sous l’évier.' },
      },
      {
        nom: 'Les fentes, ses portes d’entrée',
        texte: 'Six millimètres d’ouverture suffisent : jour autour d’une conduite sous l’évier, fourreau électrique, seuil de porte de cave, grille de vide sanitaire, fissure de soubassement. L’université du Nebraska préconise d’y placer de la **fibre d’inox**, du **treillis de cuivre**, du **mortier** ou un **grillage dont la maille fait 6 mm** ([les accès des souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris passant par une fente** de maçonnerie : sur une maison ancienne de Fresnes, nous contrôlons chaque fissure du soubassement.' },
      },
    ],
  },
  local: {
    titre: 'Fresnes côté souris : autoroutes, prison, logements vacants et lignes de bus',
    paras: [
      'Fresnes est une ville en morceaux : l’**A6**, avec son échangeur vers l’**A10**, l’**A86** et la **RN 186** la traversent (Wikipédia). D’est en ouest se succèdent la **plaine de Montjean**, encore agricole, et le parc **Médicis**, au-delà des bretelles de l’A6, puis, en deçà, l’**écoquartier** habité depuis fin 2014 et les zones d’activités de la **Cerisaie**, avec l’**îlot K**, immeuble allongé qui fait écran au bruit de l’autoroute ; plus à l’ouest encore, les quartiers d’habitation. Champs et locaux d’activité d’un côté, logements de l’autre : un bâtiment récent dont les fourreaux restent mal calfeutrés ouvre ses gaines à la souris.',
      'Au nord, une partie des quartiers est isolée par le **domaine pénitentiaire**. La **prison de Fresnes**, élevée de 1895 à 1900, figure parmi les grands établissements pénitentiaires du pays selon Wikipédia ; son plan dit « en pôle téléphonique », des blocs de cellules perpendiculaires à un couloir central, a inspiré d’autres prisons. Pour les riverains, cette emprise change peu de chose côté souris : le refuge reste la cave, le garage ou la cuisine, et le traitement se concentre sur le logement et ses accès.',
      'Le parc de logements explique le reste : **85,4 %** d’appartements, **13,2 %** de maisons et **6,3 %** de logements vacants en 2019, avec **48,8 %** d’habitants propriétaires (Wikipédia). Un appartement inoccupé fait un refuge tranquille : personne n’y voit les crottes s’accumuler, et la souris en ressort vers les logements voisins par les gaines. Dans ce cas, le traitement de votre appartement va de pair avec un signalement écrit au gestionnaire, pour que le logement vide soit inspecté lui aussi.',
      'Côté déplacements, Fresnes compte sur le **Trans-Val-de-Marne**, six lignes de bus dont la **N62** de nuit, et trois gares de RER situées à Antony : **Chemin d’Antony** sur le RER C, **Antony** et **La Croix de Berny** sur le RER B (Wikipédia). La **place Charcot**, piétonne et bordée de commerces, inaugurée en 2018, et le centre commercial de la **Cerisaie** rassemblent boutiques et restauration. Pour un commerçant, la souris arrive avec un carton de livraison ou par la réserve : contrôler la marchandise à la réception et sortir les emballages chaque soir prolongent l’effet du traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Fresnes (94260) : nos quatre temps, de la photo au mortier',
    etapes: [
      { t: 'Le cliché, puis le prix', x: 'Par WhatsApp, envoyez-nous la photo de crottes posées près d’une pièce, d’un sachet entamé ou de la souris ; par téléphone, composez le **07 68 07 72 19**. Une fois le rongeur identifié, le prix du traitement suit : **dès 120 € TTC** en appartement ; maison, boutique ou parties communes d’une résidence, sur devis gratuit ([grille de prix](/tarifs/deratisation)).' },
      { t: 'Le diagnostic à la lampe', x: 'Notre dératiseur part des crottes pour remonter au nid : socles de cuisine, dessous d’évier, gaines, plinthes, placards techniques, puis cave, box ou réserve. Il répertorie chaque brèche de 6 mm et plus, qu’elle s’ouvre autour d’une colonne d’immeuble ou au pied d’un mur de pavillon.' },
      { t: 'Le piégeage', x: 'Pièges mécaniques ou connectés groupés par deux, espacés de 3 mètres au maximum selon l’université de Californie, plaques de glu calées contre les parois, et **postes d’appâtage** cadenassés avec un biocide professionnel dont l’effet survient après quelques jours. Sans raticide, nous installons le [piège multicapture Ekomille](/services/deratisation-ecologique), adapté aux foyers avec animaux.' },
      { t: 'Colmater et contrôler', x: 'Les souris capturées, chaque accès est bouché : fibre d’inox, cuivre, grille fine ou mortier. Lors du contrôle, plus aucune trace ne doit apparaître ; sinon, second passage si besoin. Une attestation est remise, utile face à un bailleur, un syndic ou une inspection d’hygiène, et notre traitement bénéficie d’une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Fresnes (94260) : cinq situations rencontrées dans la ville',
    cas: [
      { t: 'Un deux-pièces dans un grand ensemble', x: 'Riz éparpillé dans le placard, grattements derrière le coffrage de la colonne d’eau : la souris arrive des caves par les gaines. Nous traitons le logement, calfeutrons les traversées de tuyaux et vous aidons à rédiger le signalement au bailleur pour le sous-sol.' },
      { t: 'Le pavillon des années 1930', x: 'Souris au garage, puis à la cuisine : elle est passée par une grille de vide sanitaire déformée ou sous la porte basculante. Traitement : inspection de la cave aux combles, pièges sur les trajets, grilles doublées d’un treillis de 6 mm.' },
      { t: 'Un commerce de bouche', x: 'Le règlement (CE) 852/2004 oblige les exploitants alimentaires à maîtriser les nuisibles. Pour une épicerie, une boulangerie ou un restaurant, nous posons des postes numérotés, tenons un registre des relevés et remettons une attestation, en intervenant avant l’ouverture.' },
      { t: 'Un logement vacant au-dessus de chez vous', x: 'Des crottes reviennent malgré vos pièges : la souris vit peut-être dans l’appartement inoccupé voisin. Nous traitons votre logement, refermons les passages communs et vous remettons un constat écrit pour obtenir du gestionnaire l’inspection du logement vide.' },
      { t: 'Les bureaux d’un parc d’activités', x: 'Câble grignoté sous un bureau, petites crottes près de la machine à café : la souris loge dans le faux plafond. Des fils rongés peuvent provoquer un incendie, avertit l’université de Californie : nous inspectons le câblage visible, piégeons au-dessus des dalles en dehors des horaires et refermons les goulottes.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Fresnes : bailleur, syndic ou occupant, à qui revient la facture ?',
    paras: [
      'Locataire ? La loi sur les baux d’habitation, votée le 6 juillet 1989, impose au bailleur (article 6) un logement qui ne soit infesté d’aucune espèce nuisible ni d’aucun parasite. Pour service-public.fr, l’absence d’animaux nuisibles figure aussi parmi les conditions d’un logement décent. Souris déjà là à votre entrée dans les lieux : adressez une demande écrite au propriétaire, avec photos datées.',
      'À Fresnes, où **48,8 %** des habitants seulement sont propriétaires, la question se pose surtout en immeuble. Caves, local à ordures, parkings et gaines y sont des parties communes ; leur traitement se commande par le syndic ou le bailleur, qui peut en répercuter le coût dans les charges récupérables (service-public.fr). Prévenez le gestionnaire par écrit dès les premières crottes.',
      'Propriétaire d’un pavillon, vous décidez et financez seul ; commerçant, un inspecteur peut vous demander la preuve de votre plan contre les nuisibles. Notre attestation recense ce qui a été traité et bouché. Pour approfondir : [qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour un traitement anti-souris dans un appartement à Fresnes ?', a: 'Pour un appartement, comptez **dès 120 € TTC**, studio ou grand logement familial. Pour un pavillon, une boutique ou les parties communes d’un grand ensemble, le devis ne coûte rien, il s’établit sur photo ou après visite, et vous connaissez le prix avant le début des travaux ([tarifs](/tarifs/deratisation)).' },
    { q: 'Peut-on vous appeler en urgence un soir de semaine ou un week-end à Fresnes ?', a: 'Oui, nous intervenons 7j/7, en soirée et le week-end. Souris dans une chambre d’enfant, câble entamé près du tableau électrique, contrôle d’hygiène imminent dans un commerce : expliquez-nous la situation par téléphone ou par WhatsApp, et nous proposons un horaire et un prix.' },
    { q: 'J’habite un grand ensemble comme les Thibaudes ou les Tourvoies : d’où viennent les souris ?', a: 'En général des parties communes : en immeuble collectif, elles circulent par les caves, le local à ordures et les gaines montantes. Écrivez au bailleur ou au syndic, photos à l’appui, pour que le sous-sol soit traité en même temps que votre logement.' },
    { q: 'Mon immeuble de la Peupleraie est bâti sur d’anciennes prairies de la Bièvre : l’eau attire-t-elle les souris ?', a: 'Pas vraiment : la souris domestique se passe de boire, ses aliments lui apportant l’eau nécessaire (université de Californie). Ce qui la retient, ce sont la chaleur, la nourriture et les cachettes du bâtiment. Le rongeur des berges est plutôt le rat : pour lui, voyez la [dératisation à Fresnes](/deratisation/fresnes).' },
    { q: 'Ma maison est proche du ru de Rungis : comment éviter les visites de souris ?', a: 'Fermez les accès bas : grilles de vide sanitaire, soupiraux, seuils, passages de tuyaux, tout ce qui dépasse 6 mm. Rangez graines, croquettes et semences dans des contenants fermés, gardez le composteur loin de la façade et évitez d’empiler du bois contre les murs.' },
    { q: 'J’ai acheté un pavillon des années 1930 : par où les souris entrent-elles ?', a: 'Par les points faibles d’une maison de cet âge : vide sanitaire mal grillagé, porte de cave usée, soupirail ouvert, fissure de soubassement, gaine électrique ajoutée après coup. Le traitement commence par une inspection du sous-sol au grenier ; nous bouchons ensuite au mortier, à la fibre d’inox ou au treillis.' },
    { q: 'Une maison ancienne du vieux Fresnes, près de Saint-Éloi, est-elle plus exposée ?', a: 'Pas forcément, mais elle a ses faiblesses propres : pierre dont le joint s’use, cave peu visitée, conduits anciens. Une souris y trouve des cachettes calmes. Un tour complet des façades et de la cave permet de repérer les accès avant le traitement.' },
    { q: 'Un appartement vide dans mon immeuble peut-il entretenir les souris ?', a: 'Oui : à Fresnes, **6,3 %** des logements étaient vacants en 2019 (Wikipédia). Dans un appartement fermé, rien ne dérange la souris, qui en ressort par les gaines. Signalez-le au gestionnaire : traiter votre seul logement ne suffira pas si le voisin vide n’est pas inspecté.' },
    { q: 'Je tiens une boutique près de la place Charcot : que dois-je prévoir ?', a: 'Si vous vendez de l’alimentation, le règlement (CE) 852/2004 vous demande de prévoir des mesures écrites contre les nuisibles. Nous mettons en place des postes numérotés, un registre des contrôles et une attestation à présenter lors d’une inspection, avec des visites hors des heures d’ouverture.' },
    { q: 'Nos bureaux du parc Médicis ou de la Cerisaie ont des souris : comment faites-vous ?', a: 'Après les heures de travail, le technicien soulève les dalles du faux plafond, cherche crottes et nid, inspecte goulottes et coins repas, puis pose ses pièges. Les passages de câbles qui servent de chemins sont refermés. Pour un site qui reçoit des denrées, un suivi régulier se prévoit sur devis.' },
    { q: 'J’habite l’écoquartier, dans un immeuble récent : une souris peut-elle vraiment entrer ?', a: 'Oui, si un fourreau, une gaine technique ou une porte de parking laisse un jour de 6 mm. Le neuf a aussi ses failles. Signalez au syndic toute trace dans les parkings ou les locaux techniques ; de notre côté, nous refermons ce qui concerne votre logement.' },
    { q: 'Une souris attrapée vivante peut-elle être relâchée au parc André-Villette ?', a: 'Ce n’est pas une bonne idée : selon l’université de Californie, une souris transportée à 800 mètres ou moins est capable de rentrer chez elle, et avec 8 314 habitants au km², les logements ne sont jamais loin à Fresnes. Ne libérez rien tant que vos accès ne sont pas bouchés.' },
    { q: 'Comment désinfecter après des crottes de souris ?', a: 'Trente minutes d’aération d’abord, puis des gants, et une pulvérisation d’eau de Javel coupée d’eau (1 pour 9) qu’on laisse agir cinq minutes ; on essuie au papier, qui finit dans un sac fermé. Ce protocole vient du CDC américain ; pas d’aspirateur ni de balai ([leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Comment savoir si ce sont des crottes de souris et non de rat ?', a: 'Regardez la taille : de 3 à 6 mm pour la souris, qui en produit de 50 à 75 chaque jour selon l’université du Nebraska, nettement plus pour le rat. Envoyez-nous un cliché avec une pièce pour l’échelle : l’identification se fait à distance.' },
    { q: 'Des grattements derrière le doublage de mon salon : faut-il ouvrir le mur ?', a: 'Rarement. La souris s’active surtout la nuit et au petit matin (université du Nebraska) ; l’isolant caché derrière le doublage peut abriter son nid, mais elle sort par des points précis : plinthe décollée, passage de tuyau, trappe. Nous piégeons à ces sorties sans démolir ([souris dans les murs](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Les répulsifs à ultrasons valent-ils la peine ?', a: 'Peu : l’université de Californie leur reconnaît une utilité très limitée ([test des ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)). De même, la paille de fer finit rouillée. Un résultat durable vient du repérage du nid, du piégeage et du colmatage au cuivre, à l’inox ou au mortier.' },
    { q: 'Combien de visites faut-il pour se débarrasser des souris ?', a: 'Une première visite pour poser le dispositif, puis un contrôle ; un second passage si besoin, selon ce que prévoit le devis. Les pièges capturent dès les premières nuits, les appâts demandent plusieurs jours pour agir, précise l’université de Californie, et le colmatage empêche de nouvelles entrées.' },
    { q: 'Je loue mon appartement en courte durée : que faire si un voyageur voit une souris ?', a: 'Agir vite et discrètement : photo, appel, intervention entre deux séjours, véhicule banalisé sur demande. Jetez la nourriture laissée par les voyageurs et videz les poubelles avant chaque arrivée. Un cas réel est raconté ici : [souris dans un logement loué aux vacanciers](/blog/souris-airbnb-saint-maur-des-fosses).' },
    { q: 'Intervenez-vous dans les communes limitrophes de Fresnes ?', a: 'Oui : à [Rungis](/souris/rungis), à l’est, au-delà de la voie des laitières, et à [L’Haÿ-les-Roses](/souris/l-hay-les-roses), où la Bièvre poursuit son cours en quittant Fresnes. Nous couvrons aussi Antony, dans les Hauts-de-Seine, Wissous, dans l’Essonne, et l’ensemble du [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Et si les souris reviennent après votre intervention à Fresnes ?', a: 'Votre traitement est garanti **un an** : nous revenons constater, chercher l’accès oublié et intervenir de nouveau sur les lieux couverts. Le devis initial ne coûte rien : appelez le **07 68 07 72 19** ou envoyez un cliché via WhatsApp ; un véhicule banalisé est possible.' },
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
      titre: 'Souris à Fresnes (94260) : les sept points à connaître',
      points: [
        '**Dès 120 € TTC** pour un appartement ; pavillon, commerce, parties communes de résidence : devis gratuit ([prix](/tarifs/deratisation)).',
        '**6 mm** d’ouverture : c’est tout ce qu’il faut à une souris, d’où un colmatage systématique.',
        '**Son refuge est à deux pas** : rarement plus de 9 mètres la séparent de son nid.',
        '**En grand ensemble**, caves, gaines et local à ordures relèvent du bailleur ou du syndic.',
        '**En pavillon**, vide sanitaire, garage, cave et abri de jardin passent en premier.',
        '**Quatre outils** : pièges, glu, postes verrouillés, multicapture sans raticide.',
        '**7j/7**, soirées et week-ends, techniciens Certibiocide, garantie 1 an et attestation.',
      ],
    },
    barometre: 'Toutes ces mesures (taille, portées, crottes, distance au nid) sont tirées de sources publiques citées sur la page : universités américaines, Santé publique France, Insee. Nos méthodes détaillées : [se débarrasser des souris en Île-de-France](/services/souris).',
    interventionNote: 'Comment se déroule une vraie capture ? Réponse dans [notre chantier à la plaque de glu, Paris 11e](/blog/souris-plaque-engluee-paris-11). Et si une location saisonnière est touchée : [le piège à glu dans un gîte](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Nos moyens contre les souris à Fresnes : cinq techniques, un objectif',
      intro: 'Une cave de grand ensemble, une cuisine de pavillon et une réserve de boutique ne se protègent pas avec le même matériel. Voici les outils de notre traitement et de l’élimination des souris à Fresnes.',
      items: [
        { t: 'Piège mécanique ou connecté', x: 'Installé en paire sur le trajet, avec 3 mètres d’écart au maximum ; le modèle connecté prévient d’une capture, pratique dans une cave ou un box rarement ouvert.' },
        { t: 'Plaque engluée', x: 'À plat contre le mur, sur le passage, contrôlée à chaque visite ; jamais là où vont enfants ou animaux.' },
        { t: 'Poste d’appâtage', x: 'Boîtier verrouillé, garni par un technicien **Certibiocide** d’un biocide réservé aux professionnels, qui agit en quelques jours ; utile dans les sous-sols et les parkings.' },
        { t: 'Multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) capture sans produit : pour une crèche, un potager ou un foyer avec chat ou chien.' },
        { t: 'Colmatage', x: 'L’étape qui empêche le retour : fibre d’inox, cuivre, grillage de 6 mm ou mortier (université du Nebraska).' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de dératisation contre les souris à Fresnes : six atouts',
      items: [
        { t: 'Un prix sans surprise', x: 'Vous le connaissez avant notre venue : à partir de 120 € TTC pour un appartement, gratuitement chiffré ailleurs.' },
        { t: 'Un diagnostic d’abord', x: 'Notre dératiseur cherche le nid, les trajets et la nourriture avant de poser quoi que ce soit.' },
        { t: 'La certification', x: 'Des techniciens Certibiocide, la certification requise pour employer les biocides professionnels.' },
        { t: 'Un colmatage systématique', x: 'Chaque accès trouvé est bouché après les captures, pour couper la route aux suivantes.' },
        { t: 'Des documents clairs', x: 'Attestation pour bailleur, syndic ou contrôle d’hygiène, avec les accès repérés et les pièces traitées.' },
        { t: 'Une équipe voisine', x: 'Basée à Saint-Maurice, disponible 7j/7, en urgence comme sur rendez-vous, véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Fresnes : à faire, à proscrire',
      faire: [
        'Mettre farine, céréales, gâteaux secs et croquettes dans des **bocaux ou boîtes métalliques**.',
        'Descendre la **poubelle** chaque soir.',
        'Prendre en photo une **crotte** à côté d’une pièce.',
        'Repérer **à quelle heure et dans quelle pièce** la souris se manifeste.',
        'Dégager le meuble sous l’évier, la niche de la chaudière et le chemin de la **cave**.',
      ],
      eviter: [
        'Aspirer les crottes ou les balayer **à sec**.',
        'Reboucher les trous **avant notre visite** : ils nous guident.',
        'Éparpiller des **produits achetés en grande surface** dans les placards.',
        'Laisser la **gamelle** du chat pleine pendant la nuit.',
        'Miser sur un diffuseur à **ultrasons**.',
      ],
      note: 'Une souris vient de traverser la cuisine ? Les premiers gestes sont dans [souris dans la cuisine : que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Le prix d’un traitement à Fresnes dépend de trois choses : le lieu (appartement en résidence, maison à sous-sol, boutique, parties communes), les pièces où la souris circule et le nombre d’accès à fermer. Dès 120 € TTC pour un appartement ; ailleurs, devis gratuit.',
    garantie: {
      titre: 'Souris de retour à Fresnes ? Notre garantie d’un an',
      paras: [
        'Un retour s’explique en général par un passage resté libre : trou caché derrière un meuble fixé, gaine commune, logement vide voisin, cave d’immeuble jamais traitée.',
        'Durant **un an**, nous revenons sur place, repérons l’accès et traitons de nouveau les lieux prévus au devis. Lorsque le problème vient des parties communes, notre constat écrit étaye votre demande auprès du bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et bailleurs de Fresnes : un suivi contre les souris',
      intro: 'Pour un professionnel, une souris signifie stock perdu, câblage abîmé et risque de sanction lors d’un contrôle. Nous ajustons le suivi à votre activité.',
      items: [
        { t: 'Commerces alimentaires', x: 'Postes numérotés, registre, attestation et visites hors des heures d’ouverture, conformément au règlement 852/2004.' },
        { t: 'Bureaux des parcs d’activités', x: 'Faux plafonds, goulottes et coins repas traités après le départ des équipes.' },
        { t: 'Bailleurs et syndics', x: 'Caves, locaux à ordures et parkings des grands ensembles traités en une campagne, avec un rapport par bâtiment.' },
        { t: 'Écoles et crèches', x: 'Interventions hors présence des enfants, postes verrouillés, option sans raticide.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre logement fresnois sans souris',
      items: [
        { t: 'Les accès', x: 'Contrôlez de temps à autre le pied des murs, les traversées de tuyaux et les grilles ; refermez tout trou de 6 mm et plus.' },
        { t: 'Les aliments', x: 'Bocaux et boîtes hermétiques, gamelles rangées le soir, pas de miettes sur le plan de travail la nuit.' },
        { t: 'Les ordures', x: 'Sacs fermés, conteneur intact : signalez au gestionnaire un local à ordures sale ou un bac cassé.' },
        { t: 'La cave', x: 'Cartons et textiles surélevés ou rangés en bacs fermés, sol dégagé.' },
        { t: 'Le piège de veille', x: 'Un piège laissé derrière le réfrigérateur ou au fond de la cave signale immédiatement un retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Fresnes (94260) : un exterminateur disponible 7j/7',
      paras: [
        'Une souris dans le lit d’un enfant, une réserve de commerce souillée avant un contrôle, des fils rongés près d’un compteur : nous plaçons ces **urgences** en tête de liste, soirées et week-ends compris.',
        'Un coup de fil au **07 68 07 72 19**, ou une photo envoyée sur WhatsApp, et le prix comme l’horaire vous sont donnés sans délai inutile. Le technicien vient de Saint-Maurice avec son matériel de piégeage et de colmatage, et l’élimination débute dès le premier passage.',
      ],
    },
    mairieNote: 'À Fresnes, la première adresse pour des souris d’immeuble reste le bailleur ou le syndic. Quand la source est un terrain à l’abandon ou un logement insalubre voisin et que personne ne réagit, la mairie peut être sollicitée au titre de l’hygiène.',
  },
}
export default fiche
