import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Ivry-sur-Seine : refonte du 18/12/2026. Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/ivry-sur-seine.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
const GEO = geo('94041', 'Ivry-sur-Seine')
const WIKI = wiki('Ivry-sur-Seine', 'relief, carrières, Seine, crues, logement, logement social, Ivry Confluences, transports, quartiers')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Un plateau creusé d’anciennes carrières, un centre-ville aux immeubles en étoile, des HBM de brique, un ancien port industriel devenu chantier géant, des voies ferrées qui filent vers Austerlitz : Ivry-sur-Seine offre à la souris des cachettes à toutes les hauteurs. Nous localisons le nid, posons le dispositif adapté et condamnons les fentes qui la laissent entrer.',
  societe: {
    titre: 'Société de dératisation à Ivry-sur-Seine (94200) : du plateau à la Seine, une ville qui descend vers l’eau',
    paras: [
      'Ivry-sur-Seine, ce sont **65 064 habitants** pour **6,11 km²** selon l’Insee, sur une pente qui part du plateau de Longboyau pour finir dans la plaine alluviale de la Seine (Wikipédia). Le boulevard périphérique la borde au nord, le fleuve à l’est jusqu’au confluent avec la Marne, l’ex-RN 7 côté ouest. Sous les rues, des remblais, des alluvions, des marnes et ce **calcaire grossier** longtemps extrait pour bâtir dans toute la région. En surface, une ville d’immeubles : **87,9 %** d’appartements pour **6,4 %** de maisons (Wikipédia, 2019).',
      'Ce paysage vertical convient à la souris. Une fente de **6 mm** lui ouvre la pièce voisine, un peu de papier ou d’isolant lui fait un nid, et un paquet de biscuits entamé la retient. Elle multiplie les allers-retours sans s’éloigner de son gîte. Notre **société de dératisation** part de ces allers-retours : en suivant les traces, on remonte au nid et aux passages, ce qui permet de traiter juste au lieu de traiter partout.',
      'Nos techniciens **Certibiocide** arrivent de **Saint-Maurice**, de jour comme en soirée, week-end compris. Des crottes de la taille d’un grain de café ou des terriers dans une cour signalent un rat : la [dératisation à Ivry-sur-Seine](/deratisation/ivry-sur-seine) s’en occupe. Si ce sont de petits insectes qui détalent sous l’évier, voyez les [cafards à Ivry-sur-Seine](/cafards/ivry-sur-seine) ; un logement où les objets s’entassent passe parfois par un [nettoyage Diogène à Ivry-sur-Seine](/nettoyage-diogene/ivry-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '10 641 hab/km²', texte: 'd’après l’Insee : des cuisines empilées par milliers, reliées par des colonnes d’eau et des gaines où l’animal se déplace sans jamais être vu.', source: GEO },
    { valeur: '30,6 %', texte: 'des résidences principales sont des logements sociaux (Wikipédia, 2019) : caves, parkings et locaux poubelles relèvent alors du bailleur, partenaire obligé d’un traitement durable.', source: WIKI },
    { valeur: '40', texte: 'allers-retours quotidiens au maximum, concentrés au crépuscule et peu avant l’aube (université du Nebraska) : plinthes et placards en gardent vite la trace.', source: NEBRASKA_G1105 },
    { valeur: '9 m', texte: 'environ : le rayon dans lequel une souris passe l’essentiel de sa vie, selon l’université de Californie. Celle de votre cuisine niche dans l’appartement ou juste derrière la cloison.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Ivry-sur-Seine : où regarder, de l’ancien port jusqu’au fort',
    intro: 'La ville se divise en **six quartiers** : Petit-Ivry, Centre-ville, Marat-Parmentier, Ivry-Port, Monmousseau-Vérollot et Louis-Bertrand-Mirabeau-Sémard. Côté souris, nous y voyons cinq milieux distincts : l’ancien port en pleine reconstruction, le centre aux immeubles en étoile, le plateau et ses vieilles caves, le fort et ses talus, enfin les grands parcs bordés de résidences.',
    zones: [
      {
        nom: 'Ivry-Port et le chantier d’Ivry Confluences',
        texte: 'Autour de la place Gambetta, entre rails et fleuve, le projet **Ivry Confluences**, lancé en 2008 pour 15 à 20 ans, reconstruit un cinquième du territoire communal (Wikipédia). Les fouilles menées de 2017 à 2023 y ont même mis au jour un village néolithique. Aucun quartier prioritaire de la commune n’y compte plus d’habitants qu’Ivry-Port, qui garde aussi des HBM de brique, celles de l’**Insurrection**. Démolitions et terrassements délogent les rongeurs ; les résidences neuves, elles, ont des parkings, des gaines et des locaux en pied d’immeuble à surveiller dès la livraison.',
        photo: photoVille('ivry-sur-seine', 'ivry-confluences.jpg', 'Résidences neuves d’Ivry Confluences aux abords de la place Gambetta', 'Les immeubles récents d’**Ivry Confluences** : un chantier voisin peut pousser des souris vers les sous-sols tout juste livrés.', 'Guillaume70', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ivry_Confluences_Fabien_Gambetta.jpg'),
      },
      {
        nom: 'Centre-ville : béton en étoile, mairie et métro',
        texte: 'Le cœur d’Ivry est dominé par la rénovation brutaliste des années 1970 (Wikipédia) : immeubles en étoile, **terrasses plantées**, **coursives**, parkings et locaux techniques, autour de la mairie inaugurée en 1896 et du centre commercial Jeanne-Hachette. Ces volumes imbriqués multiplient les recoins : jardinière creuse, gaine qui longe une coursive, local de ventilation peu ouvert. La station de métro **Mairie d’Ivry** (ligne 7) et les commerces voisins ajoutent réserves et poubelles. Ici, le traitement se mène bâtiment par bâtiment, avec le bailleur ou le syndic.',
        photo: photoVille('ivry-sur-seine', 'centre-ville-renaudie.jpg', 'Façade de la mairie d’Ivry-sur-Seine devant les immeubles anguleux du centre', 'La mairie et les immeubles anguleux du **centre-ville** : terrasses, coursives et parkings imbriqués offrent à la souris une foule de recoins.', 'H4stings', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_d%27Ivry_et_centre_ville.jpg'),
      },
      {
        nom: 'Sur le plateau : sentiers, murs et caves anciennes',
        texte: 'Vers Villejuif et Le Kremlin-Bicêtre, le plateau garde la trace des carrières : avenue du Général-Leclerc, une cave-carrière est réapparue au grand jour en 1983. Maisons, petits immeubles et **caves profondes** s’y mêlent, reliés par d’étroits sentiers entre murs de pierre et haies. Une cave sèche, rarement visitée, encombrée de bois ou de cartons, fait un gîte idéal ; la souris remonte ensuite par l’escalier, le vide sous un plancher ou le passage d’une canalisation. Le traitement passe par les soupiraux, les portes de cave et les pieds de murs, rebouchés ensuite au mortier.',
        photo: photoVille('ivry-sur-seine', 'promenade-des-petits-bois.jpg', 'Chemin bordé de fourrés et de vieux murs, promenade des Petits-Bois, Ivry-sur-Seine', 'La **promenade des Petits-Bois**, entre fourrés et vieux murs : les joints usés de ces murs offrent à la souris des cachettes toutes trouvées.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Petits_Bois_-_Ivry-sur-Seine_(FR94)_-_2021-01-19_-_3.jpg'),
      },
      {
        nom: 'Le fort d’Ivry et ses talus',
        texte: 'Le **glacis du fort d’Ivry** marque en partie la limite de la commune (Wikipédia). Talus enherbés, pelouses, bâtiments militaires anciens : la souris y passe la belle saison dans la végétation, puis cherche, aux premiers froids, les sous-sols des immeubles et des maisons qui bordent ces espaces. En plein air, sa vie dépasse rarement un an, quand elle peut atteindre deux ou trois ans sous un toit (Wikipédia, en anglais) : l’hiver venu, une cave tiède vaut de l’or. À l’automne, un traitement préventif commence par les grilles de ventilation et les bas de portes côté talus.',
        photo: photoVille('ivry-sur-seine', 'promenade-du-fort.jpg', 'Pelouse en pente, bancs et grands arbres de la promenade du Fort à Ivry-sur-Seine', 'La **promenade du Fort** et ses pelouses : un refuge d’été pour les souris, qui gagnent les sous-sols voisins quand les nuits fraîchissent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Fort_-_Ivry-sur-Seine_(FR94)_-_2021-03-09_-_2.jpg'),
      },
      {
        nom: 'Les Cormailles et les grands espaces verts',
        texte: 'Le **parc départemental des Cormailles**, comme les parcs Monmousseau et Westermeyer ou la Prairie des Géants, apporte de l’air à une ville dense. Pour les rongeurs, ces espaces offrent aussi des massifs, des haies et des corbeilles. Les résidences riveraines sont les premières concernées : un local à déchets laissé ouvert ou une grille de soupirail descellée suffit à faire entrer une souris qui vivait dans les fourrés. Pour ces résidences, le traitement commence par des conteneurs fermés et des ouvertures basses grillagées.',
        photo: photoVille('ivry-sur-seine', 'cormailles-automne.jpg', 'Arbres aux feuillages rouges et dorés dans le parc des Cormailles en automne', 'Le **parc des Cormailles** en automne : c’est la saison où les souris des massifs cherchent un abri dans les immeubles riverains.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Parc_D%C3%A9partemental_des_Cormailles_@_Ivry-sur-Seine_(30552509742).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Ivry-sur-Seine : reconnaître l’animal et ses indices en 4 images',
    intro: 'Dans un appartement ivryen, c’est en général l’oreille qui donne l’alerte : un grattement derrière le lave-linge, un froissement dans le placard à provisions à la nuit tombée. L’animal s’active surtout à la nuit tombante et dans les heures qui précèdent l’aube (université du Nebraska). Ces images vous aident à confirmer, et une photo de vos propres indices envoyée sur WhatsApp nous permet de trancher gratuitement.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Adulte, elle mesure **13 à 18 cm** du museau au bout de la queue, dont **7,5 à 10 cm** pour la queue selon les chercheurs californiens, et pèse entre **11 et 30 g** (Wikipédia). Un trou de la taille d’un crayon lui suffit, puisqu’elle passe par **6 mm**. Pour la distinguer d’un jeune rat, regardez la tête, les pattes et les crottes : tout est expliqué dans [rat ou souris : comment trancher](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** à découvert : à Ivry, on l’aperçoit plutôt filant le long d’une coursive ou d’un mur de cave.' },
      },
      {
        nom: 'Les crottes',
        texte: 'Allongées, longues de **3 à 6 mm**, elles s’accumulent au rythme de **50 à 75** par souris et par jour, d’après l’université du Nebraska. Cherchez-les sur les étagères du haut, le long des plinthes, dans le meuble sous l’évier. Ne les manipulez pas sans gants : pour Santé publique France, la souris est l’un des rongeurs réservoirs de la **leptospirose** ; les chercheurs californiens l’associent aussi à la **salmonellose** et à la **chorioméningite lymphocytaire**.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de deux pièces de monnaie, pour l’échelle : faites la même photo chez vous et envoyez-la-nous.' },
      },
      {
        nom: 'Placards pillés et nid caché',
        texte: 'Sachets troués, céréales éparpillées, papier essuie-tout réduit en confettis, et une **odeur musquée** qui persiste : la souris s’est installée. Son nid, une pelote de papier, d’isolant ou de tissu effilochés, se loge derrière une plinthe creuse, dans le caisson d’un meuble de cuisine ou dans une caisse de cave. S’il est dans un doublage, lisez [souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons).',
        photo: { ...PH_PLACARD, legende: 'Un **placard souillé de crottes**, le long de la paroi : dans une cuisine d’Ivry, le caisson sous l’évier est le premier endroit que nous ouvrons.' },
      },
      {
        nom: 'Les passages à boucher',
        texte: 'Fourreau électrique, pourtour de canalisation, joint de dalle fissuré, ventilation sans grille, porte de cave décalée : dès **6 mm**, la voie est libre. Pour obturer, l’université du Nebraska recommande le **grillage à mailles de 6 mm**, la **fibre d’inox**, le **mortier** ou le **treillis de cuivre**. Pour faire le tour de chez vous : [souris, par où entrent-elles ?](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris réfugiée dans un interstice** entre un mur et une pierre : sur les vieux murs du plateau, ce type de fente se rebouche au mortier.' },
      },
    ],
  },
  local: {
    titre: 'Ivry-sur-Seine côté souris : sous-sol, bâti ancien, voies ferrées et climat',
    paras: [
      'Sous Ivry s’étendent d’anciennes **carrières de calcaire grossier**, et Wikipédia rappelle que la pierre d’Ivry a servi à bâtir dans toute la région. Il en reste, sur le plateau, des caves anciennes et profondes sous les maisons et les petits immeubles. Pour une souris, une cave de ce genre réunit tout : obscurité, calme, cartons et vieux meubles pour le nid. Elle ne demande ni eau ni lumière, puisque l’eau contenue dans sa nourriture lui suffit (université de Californie). Sur le plateau, nous commençons donc toute inspection par le bas, lampe à la main.',
      'Le parc de logements compte aussi des immeubles fatigués : d’après Wikipédia, la mairie prend chaque année plus de vingt arrêtés contre des logements insalubres. Planchers disjoints, plinthes décollées, gaines jamais refermées après des travaux : chaque défaut sert de passage. Dans ces bâtiments, un traitement sans rebouchage ne fait que gagner du temps, et nous signalons au propriétaire les réparations qui relèvent de lui.',
      'Ivry est enfin une ville de rails. Les lignes qui arrivent à la gare d’Austerlitz la traversent, le **RER C** s’arrête à la gare d’Ivry-sur-Seine, la **ligne 7** dessert le centre et le **tramway T9**, inauguré en avril 2021, longe l’est de la commune (Wikipédia). D’autres chantiers sont annoncés, avec le T Zen 5 et le prolongement de la ligne 10 vers la place Gambetta. Talus ferroviaires, locaux techniques et travaux de voirie déplacent les rongeurs : les immeubles riverains gagnent à vérifier leurs accès bas.',
      'Le climat, océanique altéré selon Météo-France, réserve à Ivry des hivers froids (Wikipédia). C’est quand les températures baissent que les souris entrent dans les logements, et là, rien ne les freine : gestation de **18 à 21 jours**, **5 à 10 portées** par an, et une maturité atteinte dès **5 ou 6 semaines** (université de Californie). Une souris aperçue en novembre mérite d’être traitée tout de suite, avant que la famille ne s’agrandisse.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Ivry-sur-Seine (94200) : quatre étapes, de la photo au contrôle',
    etapes: [
      { t: 'Identifier avant de se déplacer', x: 'Vos photos de crottes ou de sachets rongés suffisent, par WhatsApp, ou bien votre description au **07 68 07 72 19**, pour savoir si le coupable est une souris. Le tarif est donné d’emblée. Un appartement ivryen se traite **dès 120 € TTC** ; maison, commerce, résidence entière ou parties communes passent par un devis gratuit ([nos prix de dératisation](/tarifs/deratisation)).' },
      { t: 'Remonter jusqu’au nid', x: 'Le technicien commence par la pièce où la souris a été vue, puis suit les crottes : caisson sous l’évier, arrière de l’électroménager, plinthes, coffrage de colonne. Dans un immeuble, il descend ensuite vers les caves et les locaux poubelles avec l’accord du gestionnaire ; dans une maison du plateau, il inspecte la cave et le garage. Il relève chaque ouverture de 6 mm et plus.' },
      { t: 'Installer le dispositif', x: 'Sur les trajets, des pièges mécaniques ou connectés par paires, à **3 mètres** les uns des autres au maximum (université de Californie) ; contre les murs, des plaques engluées ; en sous-sol, des **postes d’appâtage verrouillés** contenant un biocide à usage professionnel. Si vous préférez éviter tout raticide, le [piège Ekomille](/services/deratisation-ecologique) capture sans produit.' },
      { t: 'Boucher, vérifier, garantir', x: 'Après les captures, nous bouchons les passages relevés avec des matériaux que la souris ne ronge pas : mortier, treillis, fibre d’inox, grillage fin. Une visite de contrôle confirme le résultat ; un second passage a lieu si besoin, ou quand le devis l’a prévu. Vous recevez l’attestation pour votre bailleur ou votre syndic, et le traitement est garanti **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Ivry-sur-Seine (94200) : cinq cas que la ville nous pose',
    cas: [
      { t: 'L’appartement à terrasse du centre-ville', x: 'Des crottes sur le rebord de la terrasse plantée, puis dans la cuisine : la souris circule entre les jardinières, les coursives et les gaines. Nous traitons le logement, cherchons le point d’entrée côté terrasse et côté gaine, et prévenons le gestionnaire si la circulation passe par les parties communes.' },
      { t: 'L’immeuble voisin d’un chantier à Ivry-Port', x: 'Les souris apparaissent quelques semaines après une démolition voisine. Le syndic fait traiter caves et parkings avec des postes numérotés, puis nous fermons soupiraux, trappes et passages de câbles. Si les crottes atteignent la taille d’un grain de café, c’est un rat : la [dératisation à Ivry-sur-Seine](/deratisation/ivry-sur-seine) prend la suite.' },
      { t: 'La maison du plateau à cave profonde', x: 'Bruits sous le plancher du rez-de-chaussée, isolant grignoté au garage : la souris vit à la cave et monte par l’escalier ou le long des tuyaux. Traitement de la cave et de la cuisine par pièges, poste verrouillé hors de portée des enfants, soupirail grillagé et joints refaits.' },
      { t: 'Le logement ancien en mauvais état', x: 'Plancher disjoint, plinthes absentes, gaines ouvertes : piéger ne suffit pas tant que les trous restent. Nous traitons, rebouchons ce qui peut l’être et détaillons dans l’attestation les réparations qui incombent au propriétaire, utile si vous devez saisir la mairie.' },
      { t: 'La boutique alimentaire près de la mairie', x: 'Boulangerie, épicerie ou restaurant : le règlement (CE) 852/2004 oblige le gérant à démontrer sa lutte contre les nuisibles. Postes numérotés, registre tenu à jour, attestation pour l’inspection, et des passages programmés hors des heures de service.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Ivry-sur-Seine : bailleur social, syndic ou locataire, qui finance ?',
    paras: [
      'Wikipédia compte à Ivry **30,6 %** de propriétaires occupants, et environ un logement sur trois dans le parc social (2019). Côté locataire, la protection vient de la loi du 6 juillet 1989, dont l’article 6 interdit de louer un logement infesté de nuisibles ou de parasites ; service-public.fr ajoute que la décence d’un logement suppose l’absence d’animaux nuisibles. Signalez donc les souris par écrit à votre bailleur, photos et dates à l’appui.',
      'Les caves, parkings, gaines et locaux à poubelles d’une résidence sont des parties communes. Leur dératisation se décide au niveau du bailleur ou du syndic et entre, selon service-public.fr, dans les charges que le propriétaire peut récupérer auprès des locataires. Dans une tour du centre comme dans une résidence d’Ivry-Port, faire traiter un appartement isolé pendant que les souris prospèrent au sous-sol ne règle rien.',
      'Propriétaire d’une maison du plateau, vous prenez le traitement à votre charge. Commerçant, vous devez montrer à l’inspection que vous maîtrisez les nuisibles. Dans tous les cas, notre attestation décrit les entrées trouvées et les zones traitées. Le cadre complet : [nuisibles en location ou en copropriété, qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour des souris dans un appartement d’Ivry-sur-Seine ?', a: '**Dès 120 € TTC** pour un appartement. Maison, commerce, résidence ou parties communes : devis gratuit sur photos ou sur place, à accepter avant que le traitement commence ([tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris dans la chambre de mon enfant un samedi soir : venez-vous en urgence ?', a: 'Oui, nous travaillons le soir, le samedi et le dimanche, au même titre qu’en semaine. Décrivez-nous la situation au téléphone ou envoyez une photo : nous fixons un créneau et un prix, puis le technicien part de Saint-Maurice avec son matériel de capture et de rebouchage.' },
    { q: 'Les travaux d’Ivry Confluences font-ils venir les souris dans mon immeuble ?', a: 'Ils peuvent y contribuer : démolitions et terrassements délogent les rongeurs installés dans le sol et les bâtiments vides, qui se replient vers les caves voisines. Gardez fermés portes de cave et locaux à déchets, signalez au syndic les premières crottes et demandez un traitement des caves sans attendre que le chantier se termine.' },
    { q: 'J’habite un immeuble neuf d’Ivry Confluences : une souris peut-elle déjà s’y trouver ?', a: 'Oui. Un bâtiment neuf a des parkings, des gaines et des commerces en rez-de-chaussée, parfois entourés de terrains encore en travaux. Une gaine mal calfeutrée ou une porte de parking qui ferme mal suffit. Prévenez le syndic ou le promoteur pendant l’année de parfait achèvement si un défaut de construction laisse entrer les rongeurs.' },
    { q: 'Je vis dans un immeuble en étoile du centre-ville : la souris peut-elle arriver par ma terrasse ?', a: 'C’est possible. Les terrasses plantées, les jardinières et les coursives du centre forment un réseau à l’air libre que la souris emprunte de nuit. Vérifiez le seuil de la porte-fenêtre, les passages de tuyaux qui traversent la façade et le pied des bacs. Le traitement couvre ces points en même temps que la cuisine.' },
    { q: 'Des souris dans mon HLM ivryen : qui dois-je prévenir ?', a: 'Le bailleur, par courrier ou par courriel, photos datées jointes. Si les souris viennent des caves ou du local poubelles, c’est à lui de faire traiter l’immeuble ; dans votre logement, la loi de 1989 lui impose aussi de vous louer un lieu exempt de nuisibles. Gardez une copie de vos courriers.' },
    { q: 'Ma maison du plateau a une cave très ancienne : les souris viennent-elles des carrières ?', a: 'La souris domestique vit au contact des habitations et de leur nourriture, pas au fond des galeries. Elle arrive plutôt par le jardin, le garage ou une maison voisine, puis s’installe dans la cave parce qu’elle y est tranquille. Grillagez le soupirail, ajustez la porte de cave et rangez cartons et bois sur des étagères.' },
    { q: 'Mon immeuble longe les voies ferrées près de la gare RER d’Ivry : est-ce un facteur de risque ?', a: 'Les talus et les locaux techniques des voies abritent des rongeurs, et les travaux de maintenance les dérangent. Pour un immeuble riverain, le traitement se joue au niveau du sol : grilles de ventilation, soupiraux, bas de portes de cave et de local vélos. Tout ce qui dépasse 6 mm doit être fermé.' },
    { q: 'J’habite face au parc des Cormailles : pourquoi des souris chez moi à l’automne ?', a: 'Parce que c’est la saison où elles quittent massifs et haies pour un abri chauffé : dehors, une souris vit moins d’un an, à l’abri deux à trois ans (Wikipédia, en anglais). Contrôlez d’abord la cave et le rez-de-chaussée. Fermez les conteneurs, rentrez les graines pour oiseaux et faites vérifier les ouvertures basses.' },
    { q: 'Mon propriétaire ne fait rien malgré un logement dégradé et des souris : que faire ?', a: 'Envoyez-lui un courrier recommandé qui cite l’article 6 de la loi de 1989. Sans réponse, tournez-vous vers la mairie, habituée à ces dossiers : ses services signent chaque année des arrêtés d’insalubrité (Wikipédia). Notre attestation, qui liste les défauts du logement, appuie votre dossier.' },
    { q: 'Je n’occupe mon pied-à-terre ivryen que quelques jours par mois : comment surveiller les souris ?', a: 'Ivry compte **3 % de résidences secondaires** (Wikipédia, 2019), et un logement inoccupé reste calme pour une souris. Ne laissez aucune denrée hors de boîtes fermées, videz la poubelle avant chaque départ et demandez-nous un piège connecté : il vous prévient à distance dès qu’une capture a lieu.' },
    { q: 'Je tiens une boulangerie ou un restaurant au centre d’Ivry : que contrôle l’inspection ?', a: 'Que vous avez mis en place des procédures contre les nuisibles, comme l’impose le règlement (CE) 852/2004 : surveillance, actions correctives, preuves écrites. Nous fournissons le plan des postes numérotés, le registre de chaque passage et l’attestation à présenter, avec des visites en dehors du service.' },
    { q: 'Puis-je relâcher au parc ou au bord de la Seine une souris attrapée vivante ?', a: 'Mieux vaut s’en abstenir : lâchée à 800 mètres ou moins, une souris sait revenir, d’après les chercheurs californiens, et parcs comme quais sont entourés de logements. Bouchez plutôt ses passages juste après la capture.' },
    { q: 'Une odeur forte dans un placard fermé : est-ce forcément une souris ?', a: 'L’**odeur musquée** est un signe classique de souris selon l’université de Californie, surtout si elle s’accompagne de crottes de 3 à 6 mm, de sachets rongés ou de papier déchiqueté. Sans ces indices, l’origine peut être autre. Une photo de l’intérieur du placard nous aide à trancher.' },
    { q: 'Comment désinfecter un placard souillé par des crottes de souris ?', a: 'Laissez la pièce s’aérer 30 minutes, enfilez des gants, puis imbibez les crottes d’un mélange d’eau de Javel (1 volume) et d’eau (9 volumes). Cinq minutes plus tard, essuyez au papier, enfermez-le dans un sac et lavez la surface. Les CDC américains déconseillent formellement le balai et l’aspirateur à sec ([se protéger de la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Une souris peut-elle endommager mon box internet ou mon tableau électrique ?', a: 'Oui : elle ronge les gaines des câbles, et des fils dénudés peuvent mettre le feu, prévient l’université de Californie. Si vous trouvez des crottes près du tableau ou derrière le meuble télé, signalez-le dès l’appel : nous inspectons ces zones en priorité et vous indiquons ce qu’un électricien doit vérifier.' },
    { q: 'Puis-je poser moi-même des plaques engluées en attendant votre passage ?', a: 'Si vous le faites, couchez-les le long des plinthes, là où traînent les crottes, dans une pièce interdite aux enfants et aux animaux, et regardez-les chaque jour. Mieux vaut toutefois ne rien boucher avant notre visite. Notre avis sur ces plaques dans un logement loué : [piège à glu dans un gîte](/blog/souris-piege-glu-gite-location).' },
    { q: 'Sous quel délai serai-je débarrassé des souris à Ivry ?', a: 'Un piège peut fonctionner dès la première nuit, alors qu’un appât de poste met plusieurs jours à agir, selon l’université de Californie. La durée dépend surtout du nombre d’animaux et de l’état du bâtiment. Le contrôle vérifie que plus rien n’est capturé ni consommé, avec un second passage si besoin, et le rebouchage évite la relève.' },
    { q: 'Quelles villes limitrophes d’Ivry-sur-Seine couvrez-vous ?', a: 'Toutes : [Alfortville](/souris/alfortville) de l’autre côté de la Seine, [Charenton-le-Pont](/souris/charenton-le-pont) au nord, [Vitry-sur-Seine](/souris/vitry-sur-seine) en direction du sud, [Le Kremlin-Bicêtre](/souris/le-kremlin-bicetre) et [Villejuif](/souris/villejuif) côté ouest, ainsi que [Paris](/souris/paris), dont le 13e arrondissement borde Ivry. Le reste du [Val-de-Marne](/souris/val-de-marne) est couvert aussi.' },
    { q: 'Garantie, devis, discrétion : comment cela se passe-t-il ?', a: 'Pour un devis gratuit : **07 68 07 72 19**, ou une photo sur WhatsApp. Garantie d’un an ensuite : en cas de retour dans les zones traitées, nous revenons chercher l’entrée restée ouverte et reprenons le travail. Nous pouvons venir dans un véhicule banalisé, sans aucune inscription.' },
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
      titre: 'Souris à Ivry-sur-Seine (94200) : les 7 points clés',
      points: [
        '**Dès 120 € TTC** pour un appartement ivryen ; maison, commerce, résidence : devis gratuit ([prix](/tarifs/deratisation)).',
        '**87,9 % d’appartements** : la souris voyage par les colonnes, les gaines et les caves.',
        '**Chantiers d’Ivry Confluences** : à proximité, soupiraux et portes de cave sont à surveiller.',
        '**Caves anciennes du plateau** : contrôle du soupirail, de la porte et des joints.',
        '**Une fente de 6 mm** suffit : nous refermons chaque passage après les captures.',
        '**Capture adaptée au lieu** : pièges, plaques, postes sous clé, ou Ekomille sans raticide.',
        '**Sept jours sur sept**, techniciens Certibiocide, attestation et garantie d’un an.',
      ],
    },
    barometre: 'Dimensions, portées, crottes, rayon d’action : chaque chiffre de la page renvoie à une source publique, des universités américaines de Californie et du Nebraska à l’Insee, en passant par Santé publique France. Notre approche détaillée : [souris en Île-de-France](/services/souris).',
    interventionNote: 'Une vraie intervention racontée étape par étape : [une capture à la plaque engluée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Pour bien placer un piège de surveillance après notre passage : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Tours, maisons, commerces : nos outils contre les souris à Ivry-sur-Seine',
      intro: 'Immeuble en étoile, maison à cave profonde, réserve de commerce : à chaque traitement son matériel. Notre dératiseur choisit parmi ces outils d’élimination.',
      items: [
        { t: 'Pièges mécaniques et connectés', x: 'Installés en binômes, sans dépasser 3 mètres entre deux pièges. La version connectée signale chaque capture à distance : précieuse pour une cave, un parking ou un pied-à-terre.' },
        { t: 'Plaques engluées', x: 'Contre les plinthes, là où la souris longe le mur, dans des zones fermées aux enfants et aux animaux ; elles sont relevées à chaque visite.' },
        { t: 'Postes d’appâtage sous clé', x: 'Le biocide professionnel reste enfermé dans un boîtier verrouillé, posé par un technicien **Certibiocide**. L’effet demande plusieurs jours ; ces postes servent surtout en sous-sol.' },
        { t: 'Ekomille, sans raticide', x: 'Ce [piège multicapture](/services/deratisation-ecologique) attrape les rongeurs sans aucun produit : une solution pour les écoles, les crèches ou les foyers avec animaux.' },
        { t: 'Le rebouchage', x: 'Mortier, treillis de cuivre, fibre d’inox ou grillage à mailles de 6 mm, selon l’université du Nebraska : c’est lui qui empêche le retour.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de dératisation à Ivry-sur-Seine : six engagements contre les souris',
      items: [
        { t: 'Le prix d’abord', x: 'Annoncé avant la visite, à partir de 120 € TTC en appartement ; ailleurs, devis gratuit.' },
        { t: 'Un vrai diagnostic', x: 'Notre dératiseur cherche le nid, les passages et la source de nourriture avant de poser quoi que ce soit.' },
        { t: 'La certification Certibiocide', x: 'Indispensable pour manipuler les biocides professionnels, détenue par chacun de nos techniciens.' },
        { t: 'Le rebouchage systématique', x: 'Les entrées relevées sont fermées : sans cela, une autre souris prend la place.' },
        { t: 'Une attestation complète', x: 'Entrées, zones traitées, matériel posé : de quoi répondre à toute demande du bailleur ou du syndic.' },
        { t: 'Une équipe proche, y compris en urgence', x: 'Départ de Saint-Maurice, intervention sept jours sur sept, véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Ivry-sur-Seine : faire et ne pas faire',
      faire: [
        'Enfermer farine, céréales, biscuits et croquettes dans des **contenants rigides**.',
        'Descendre la **poubelle** chaque soir et laver le bac.',
        'Photographier les **crottes** près d’un objet familier pour l’échelle.',
        'Noter les **bruits** : pièce, heure, côté du mur.',
        'Dégager le **caisson sous l’évier** et l’accès à la cave.',
      ],
      eviter: [
        'Ramasser les crottes **à la main** ou à l’aspirateur.',
        'Combler les trous **avant le diagnostic** : ils nous guident vers le nid.',
        'Disposer des **appâts en vrac** dans les placards.',
        'Laisser **la gamelle** du chat remplie toute la nuit.',
        'Compter sur un **boîtier à ultrasons**, d’intérêt très limité ([notre article](/blog/ultrasons-anti-rongeurs-efficaces)).',
      ],
      note: 'Première souris dans la cuisine ? Lisez notre article [souris dans la cuisine : les bons gestes](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Ivry-sur-Seine, le prix varie selon le lieu (appartement, maison à cave, commerce, résidence ou parties communes), le nombre de pièces concernées et les passages à boucher. Un appartement se traite dès 120 € TTC ; tout autre lieu fait l’objet d’un devis gratuit.',
    garantie: {
      titre: 'Souris réapparues à Ivry-sur-Seine : la garantie d’un an joue',
      paras: [
        'Une souris qui revient signale un accès oublié ou rouvert : gaine commune, plancher disjoint, soupirail descellé, logement voisin non traité.',
        'Durant **un an**, nous revenons, retrouvons cet accès et traitons de nouveau les zones inscrites au devis. Quand la source est commune à tout l’immeuble, notre rapport pousse le bailleur ou le syndic à agir.',
      ],
    },
    pros: {
      titre: 'Professionnels d’Ivry-sur-Seine : contrats et visites contre les souris',
      intro: 'Stock souillé, câblage rongé, contrôle sanitaire défavorable : une souris pèse lourd pour une entreprise. Nous calons le traitement et le suivi sur votre activité et vos horaires.',
      items: [
        { t: 'Commerces de bouche', x: 'Pour répondre au règlement 852/2004 : un numéro par poste, une ligne de registre par visite, une attestation, et des passages hors service.' },
        { t: 'Bureaux et locaux d’activité', x: 'Intervention le soir ou tôt le matin dans les faux plafonds, les goulottes et les coins repas.' },
        { t: 'Bailleurs sociaux et syndics', x: 'Caves, parkings, locaux poubelles et gaines traités dans le même temps, compte rendu bâtiment par bâtiment.' },
        { t: 'Résidences proches des chantiers', x: 'Contrôle des accès bas et postes en sous-sol tant que les travaux voisins se poursuivent.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : un logement ivryen qui reste sans souris',
      items: [
        { t: 'Les ouvertures', x: 'Une fois par saison, regardez passages de tuyaux, grilles de ventilation et bas de portes ; refermez tout trou de 6 mm ou plus.' },
        { t: 'Les denrées', x: 'Contenants fermés, plans de travail nets le soir, gamelles vidées avant la nuit.' },
        { t: 'Les déchets', x: 'Sacs noués, local poubelles fermé, conteneur abîmé signalé au gestionnaire.' },
        { t: 'Les caves', x: 'Moins de cartons au sol, des étagères et des bacs à couvercle.' },
        { t: 'Le piège témoin', x: 'Laissé derrière le réfrigérateur ou à la cave, il trahit la moindre nouvelle venue.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Ivry-sur-Seine (94200) : un exterminateur tous les jours de la semaine',
      paras: [
        'Souris qui rôde autour d’un berceau, réserve de restaurant souillée à deux jours d’une inspection, odeur de plastique chaud près d’un câble rongé : ces **urgences** passent en tête de liste, le dimanche et le soir aussi.',
        'Composez le **07 68 07 72 19**, ou écrivez-nous avec une photo, pour obtenir prix et horaire. Le technicien vient de Saint-Maurice avec de quoi capturer, sécuriser et reboucher, pour que l’élimination démarre dès la première visite.',
      ],
    },
    mairieNote: 'À Ivry-sur-Seine, des souris dans un immeuble se signalent au bailleur ou au syndic. Quand un logement insalubre ou une friche entretient le problème, la mairie peut être saisie au titre de l’hygiène.',
  },
}
export default fiche
