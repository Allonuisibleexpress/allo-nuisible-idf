import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Villecresnes, refonte du 22/12/2026. Faits sur la ville : infos.py (Insee 94075 : 11 647 habitants, 5,62 km²,
// 2 072 hab/km²) ; dossier maquettes/outils/derat-blocs/dossiers/villecresnes.txt (Insee 2023 : 4 721 logements, 65,0 % de maisons,
// 84,9 % des résidences principales avec stationnement réservé, 33,1 % achevées de 1971 à 1990, 24,0 % de 2006 à 2020, 3,7 % avant
// 1919, 73,7 % de propriétaires occupants, 10,3 % de logements sociaux) ; article Wikipédia (plateau briard, 21 km du centre de
// Paris, RN 19, altitude 50 à 111 m, bois Prie-Dieu, Réveillon, espace rural 48,11 % en 2008, 20 ha cultivés sur 300, toponymie,
// quartiers, Cerçay et Bois d’Auteuil, 24 ha et 350 logements prévus, tunnel et coulée verte, église inscrite, Fief de 1880,
// Château-Gaillard, halles du marché, école des Merles de 1907, vide-greniers, écoles, communes limitrophes) ; étang de 1989.
// Rue du Gué, sentier de la Fontaine-de-Mai : descriptions des photos, emplacement non précisé.
// Limitrophes (article) : Limeil-Brévannes, Boissy-Saint-Léger, Marolles-en-Brie, Santeny, Mandres-les-Roses (pages souris),
// Yerres et Brunoy (Essonne, sans page souris). Périgny ne touche pas la commune : non citée comme voisine.
// Écartés : personnalités, promoteurs et opérateurs nommés, école portant un nom de personne, clinique et maison de retraite, siècles
// de l’église (versions divergentes), démolition de la gare (1984 ou 1994), avancement de l’écoquartier (article non à jour),
// rang de producteur de roses, premières maisons bâties dans les bois (« référence nécessaire »).
// Photos : église, sentier de la Fontaine-de-Mai et rue du Gué inédits sur les pages puces, fourmis et chenilles ; pigeonnier de
// Cerçay (déjà sur chenilles) et coulée verte (déjà sur fourmis) repris pour couvrir ces deux secteurs.
const GEO = geo('94075', 'Villecresnes')
const WIKI_VILLE = wiki('Villecresnes', 'plateau briard, relief, Réveillon, occupation des sols, quartiers, Bois d’Auteuil, coulée verte, toponymie, patrimoine, marché, écoles, communes limitrophes')
const INSEE_VC = { label: 'Insee, dossier complet de la commune de Villecresnes (94075) : logements, stationnement, période d’achèvement et statut d’occupation, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94075' }
const WIKI_REVEILLON = { label: 'Wikipédia, Réveillon (affluent de l’Yerres) : vallée à Villecresnes, étang de régulation créé en 1989', url: 'https://fr.wikipedia.org/wiki/R%C3%A9veillon_(Yerres)' }

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Sous-sols de pavillons, box de résidences, murs de Cerçay, jardins ouverts sur la coulée verte ou sur un bois : les souris de Villecresnes ont plus d’une adresse. La nôtre change moins, c’est toujours l’endroit exact où elles sont entrées. Diagnostic sur photo, capture sur leurs trajets, puis fermeture des accès au mortier, au cuivre ou à l’inox.',
  societe: {
    titre: 'Société de dératisation à Villecresnes (94440) : moitié ville, moitié campagne, des souris dans les deux',
    paras: [
      'Villecresnes abrite **11 647 habitants** sur **5,62 km²** (Insee), à 21 km du centre de Paris, le long de la **RN 19**. Son territoire tient de la ville et de la campagne à parts voisines : en 2008, l’espace rural en couvrait encore **48,11 %** (Wikipédia). Du creux du **Réveillon**, à 50 mètres d’altitude, au **bois Prie-Dieu**, à 111 mètres, on croise des talus, des haies et des fonds de jardin. La souris domestique s’y promène en été et vise les bâtiments dès que les nuits fraîchissent.',
      'Côté habitat, l’Insee compte **4 721 logements** en 2023, dont **65,0 %** de maisons ; le reste, ce sont des appartements, avec leurs caves et leurs parkings. Dans une maison, l’animal arrive par le bas et s’installe où il veut. Dans une résidence, il suit les gaines d’un logement à l’autre. Notre **société de dératisation** ne propose donc pas le même traitement au pavillon et au troisième étage, même si la règle reste identique : **6 mm** d’ouverture suffisent à une souris, selon l’université de Californie.',
      'Nos techniciens, tous **Certibiocide**, viennent de **Saint-Maurice**, en semaine comme le week-end. Vous avez vu un animal de la taille d’une main, ou un terrier près du Réveillon ? Consultez la page [dératisation à Villecresnes](/deratisation/villecresnes). Des insectes dans le moteur du réfrigérateur font penser aux [cafards à Villecresnes](/cafards/villecresnes). Une maison saturée d’objets se vide d’abord : c’est le rôle du [nettoyage Diogène à Villecresnes](/nettoyage-diogene/villecresnes).',
    ],
  },
  chiffres: [
    { valeur: '84,9 %', texte: 'des résidences principales de Villecresnes ont un box, un garage ou une place réservée (Insee, 2023). Ces locaux à voiture sont peu chauffés, mais secs, sombres et rarement rangés.', source: INSEE_VC },
    { valeur: '2 072 hab/km²', texte: 'à Villecresnes (Insee) : une densité de ville pavillonnaire, avec assez de voisins pour que la souris passe d’un terrain au suivant.', source: GEO },
    { valeur: '9 mètres', texte: 'séparent rarement davantage une souris de son nid (université de Californie). Au sous-sol, cela correspond à un ou deux box ; dans une maison, à la pièce d’à côté.', source: UC_IPM_SOURIS },
    { valeur: '25 cm', texte: 'de saut en hauteur, d’après l’université du Nebraska : une caisse posée au sol ou une première étagère trop basse ne protège pas les provisions.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Villecresnes : Centre, Cerçay, coulée verte, sentiers et rues de haies',
    intro: 'Depuis les années 2000, la commune distingue cinq quartiers : **Justice**, **Cerçay**, **Gros Bois**, **Réveillon et Gare**, **Centre** (Wikipédia). Une souris ignore ce découpage. Elle lit la ville autrement, selon l’âge des murs, l’épaisseur des haies et la présence de nourriture. C’est cette carte-là que nous suivons.',
    zones: [
      {
        nom: 'Le Centre, entre église, marché et vieilles demeures',
        texte: 'L’**église Notre-Dame**, inscrite aux monuments historiques, dresse sa façade de moellons au cœur du bourg. Non loin de là, le Centre garde des demeures devenues lieux publics : le **Fief**, de 1880, avec le conservatoire, et **Château-Gaillard**, avec la bibliothèque. Les **halles du marché** ouvrent le jeudi et le dimanche matin (Wikipédia). Des murs anciens, des caves et des denrées dans un même périmètre : la souris passe sans effort d’une cour à une arrière-boutique. Le traitement des commerces et celui des logements au-dessus gagnent à être menés ensemble.',
        photo: photoVille('villecresnes', 'eglise-notre-dame.jpg', 'L’église Notre-Dame de Villecresnes', 'La façade de moellons de l’**église Notre-Dame** : dans les maisons du bourg bâties en pierre, un joint tombé au ras du trottoir est une entrée toute faite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre_Dame_-_Villecresnes_(FR94)_-_2022-05-22_-_3.jpg'),
      },
      {
        nom: 'Cerçay et la vallée du Réveillon',
        texte: 'De l’ancien château de **Cerçay** subsistent les **écuries** et le **pigeonnier** (Wikipédia). Le lieu-dit borde la vallée du **Réveillon**, où un étang a été créé en 1989 pour contenir les crues. Vieux murs d’un côté, végétation humide de l’autre : les deux rongeurs se partagent le terrain, le rat vers la berge, la souris vers les bâtiments. Dans une maison de ce secteur, nous regardons les ouvrages qui traversent les fondations, drains, évacuations et anciens soupiraux, ainsi que les remises accolées aux murs de clôture.',
        photo: photoVille('villecresnes', 'pigeonnier-cercay.jpg', 'La tour carrée du pigeonnier de Cerçay à Villecresnes, toit de tuiles et lanternon, derrière un vieux mur de pierre', 'Le **pigeonnier de Cerçay** derrière son mur de pierre : un mur de clôture ancien abrite la souris le jour et la mène vers les remises la nuit.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pigeonnier_Cer%C3%A7ay_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'La coulée verte, au-dessus des trains',
        texte: 'La ligne à grande vitesse passe ici en **tunnel**, sur le tracé de l’ancienne ligne de Vincennes. En surface, la **coulée verte** relie le bois de la Grange au mont Ézard (Wikipédia), avec sa pelouse centrale, ses talus et ses allées. Les jardins qui la touchent profitent de la vue et reçoivent, en prime, les petits animaux des talus. Une clôture souple ne les retient pas. Le bon réflexe consiste à surveiller la face arrière de la maison : baie coulissante, terrasse sur plots, local de piscine, abri à vélos.',
        photo: photoVille('villecresnes', 'derat-coulee-verte-lgv.jpg', 'Pelouse, talus et allée de la coulée verte au-dessus du tunnel de la LGV à Villecresnes', 'La **coulée verte** et ses talus : les maisons qui lui tournent le dos sont abordées par l’arrière, là où l’on contrôle le moins les ouvertures.', 'Benjism89', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Coul%C3%A9e_verte_LGV_Interconnexion_Est_-_Villecresnes.jpg'),
      },
      {
        nom: 'Le sentier de la Fontaine-de-Mai et les passages étroits',
        texte: 'Villecresnes a conservé des sentiers qui se glissent entre les parcelles : Alouettes, Maçons, **Fontaine-de-Mai**. Ce dernier longe une haie couverte de lierre et un grillage posé sur un muret, envahi de feuillage. Dans ces passages, les déchets verts s’accumulent et personne ne dérange la petite faune. Le portillon du jardin, l’angle du garage et le coffret des compteurs, placé en limite de propriété, sont les trois points que nous ouvrons d’abord. Un coffret mal rebouché communique parfois avec la maison par un simple fourreau.',
        photo: photoVille('villecresnes', 'sentier-fontaine-de-mai.jpg', 'Le sentier de la Fontaine-de-Mai à Villecresnes, entre une haute haie et un grillage couvert de végétation', 'Le **sentier de la Fontaine-de-Mai** : muret, grillage et feuillage serré forment une bordure continue où la souris se déplace sans être vue.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Fontaine_Mai_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'La rue du Gué et les pavillons derrière leurs haies',
        texte: 'Deux haies taillées au cordeau, des conifères, de grands arbres : la **rue du Gué** résume les rues résidentielles de la commune. Un tiers des résidences principales, **33,1 %**, date des années 1971 à 1990 (Insee, 2023). Ces maisons ont l’âge des premières grandes réparations : porte basculante voilée, calfeutrement sec, grille d’aération remplacée par un morceau de moustiquaire. Une souris exploite ces petits renoncements. Nous dressons la liste des reprises à faire, de la plus urgente à la moins pressée, et nous en réalisons la fermeture après les captures.',
        photo: photoVille('villecresnes', 'rue-du-gue.jpg', 'La rue du Gué à Villecresnes, chaussée bordée de deux haies taillées et de grands arbres', 'La **rue du Gué** entre ses deux haies : belles à regarder, elles servent aussi de trottoir couvert aux souris entre deux garages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Gu%C3%A9_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître la souris à Villecresnes : mesures, traces et cachettes en images',
    intro: 'Un doute au sous-sol, un bruit dans une cloison, un sachet percé : avant de choisir un traitement, il faut un coupable. La souris domestique se laisse rarement surprendre, puisqu’elle attend l’obscurité pour sortir et recommence avant le lever du jour, précise l’université du Nebraska. Quatre images pour vous aider à conclure.',
    items: [
      {
        nom: 'Mus musculus, un poids plume',
        texte: 'De **11 à 30 g** sur la balance (Wikipédia), des oreilles larges par rapport à la tête, une queue mince de **7,5 à 10 cm** pour une longueur totale de **13 à 18 cm** (université de Californie). Le jeune rat, lui, a de grosses pattes et une tête massive. Si l’animal a filé trop vite, notre [comparatif rat contre souris](/blog/rat-ou-souris-comment-reconnaitre) vous permet de raisonner à partir des indices.',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** vue d’en haut : dans un box de Villecresnes, on ne distingue en général que cette silhouette grise au ras du mur.' },
      },
      {
        nom: 'La piste des crottes',
        texte: 'Fines, sombres, longues de **3 à 6 mm**, elles tombent au fil du trajet : de **50 à 75** en une journée pour un seul individu (université du Nebraska). Suivez-les du regard sans les toucher. Le risque sanitaire est réel : Santé publique France classe la souris parmi les réservoirs de la **leptospirose**, et l’université de Californie y joint la **salmonellose** et une **chorioméningite** dite lymphocytaire. Un cas difficile à trancher ? [Rat ou souris, lire les crottes](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes** et deux pièces pour l’échelle : au sous-sol, balayez la scène du regard avec une lampe rasante, elles ressortent aussitôt.' },
      },
      {
        nom: 'Le meuble où elle fait ses courses',
        texte: 'Des miettes de carton sous une boîte de céréales, une tablette de chocolat grignotée par le coin, un relent **musqué** : le placard est devenu une étape de nuit. À proximité, elle aura tressé un nid de laine isolante, de mouchoirs ou de vieux chiffons, derrière une plinthe ou sous le tiroir du four. Gardez votre calme et lisez [les bons réflexes en cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Des **traces au pied d’une cloison**, dans un placard : le trou d’arrivée se trouve presque sous vos yeux, en général autour d’un tuyau.' },
      },
      {
        nom: 'Le défaut dans le mur',
        texte: 'La brèche est petite, **6 mm**, et se cache là où deux matériaux se rencontrent : bois et béton d’un seuil, plâtre et cuivre d’un tuyau, pierre et mortier d’une cave. L’université du Nebraska recommande des obturations que les dents n’entament pas : **grillage** à maille de 6 mm, **treillis de cuivre**, **fibre d’inox**, **mortier**. Pour faire l’inventaire chez vous : [les accès préférés des souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris calée entre un mur et une pierre** : le long des vieux murs de Cerçay ou du Centre, elle s’arrête dans ce genre de creux au moindre bruit.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des souris à Villecresnes ? Bois, chantiers, marché et sous-sols',
    paras: [
      'Le nom de la ville raconte déjà une histoire de rongeurs : il viendrait d’un ancien mot désignant la chaumière ou la masure (Wikipédia). Les toits de paille ont disparu, les bois sont restés. **Prie-Dieu**, **Grange**, **Auteuil** : ces massifs et leurs lisières logent une petite faune qui bouge avec les saisons. Dehors, une souris ne fête pas son premier anniversaire ; à l’intérieur, elle peut vivre deux à trois ans (Wikipédia). L’enjeu, pour elle, c’est votre porte.',
      'La campagne a reculé vite. Avant-guerre, on cultivait ici **300 hectares**, il en reste une **vingtaine** (Wikipédia), et des maisons ont remplacé les parcelles. Le mouvement continue avec le **Bois d’Auteuil**, terrain de 24 hectares où un projet de 350 logements a été lancé. Terrassements et démolitions dérangent les rongeurs en place, qui cherchent alors refuge à côté. Quand un chantier s’ouvre dans votre rue, vérifiez vos seuils et vos grilles avant la pelleteuse plutôt qu’après.',
      'Les logements récents ne sont pas épargnés. À Villecresnes, **24,0 %** des résidences principales ont été achevées entre 2006 et 2020 (Insee, 2023). L’isolation y est épaisse, les cloisons sont creuses et les gaines passent partout : une souris entrée par un fourreau de chantier non rebouché y trouve chaleur et matière à nid. Le traitement passe alors par les trappes, les plinthes amovibles et l’arrière des meubles encastrés, sans abîmer les finitions.',
      'Enfin, il y a ce que nous apportons nous-mêmes. Un meuble chiné au **vide-greniers** de septembre, un carton récupéré au marché, un sac de graines stocké au sous-sol : autant l’inspecter avant de le ranger. Une fois au chaud, la souris n’attend pas : **5 à 10 portées** annuelles de cinq ou six petits, d’après l’université de Californie, chacun prêt à se reproduire à **5 ou 6 semaines**. L’élimination est bien plus simple au premier indice qu’au troisième mois.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Villecresnes (94440) : ce qui se passe, dans l’ordre',
    etapes: [
      { t: 'Avant : une image et un prix', x: 'Transmettez-nous une photo nette par WhatsApp, avec un objet pour l’échelle, ou expliquez la situation au **07 68 07 72 19**. Vous saurez s’il s’agit d’une souris et ce que coûtera le traitement : **dès 120 € TTC** en appartement, sur devis gratuit pour une maison, une résidence ou un commerce ([voir les prix](/tarifs/deratisation)).' },
      { t: 'Sur place : remonter la piste', x: 'Le dératiseur part de l’indice que vous avez vu et remonte : cloison, gaine, sous-sol, façade. Dans un pavillon, il ouvre la trappe du vide sanitaire et celle des combles. En résidence, il demande à voir le box, le local à poubelles et la colonne technique.' },
      { t: 'La pose : peu de pièges, bien placés', x: 'Chaque trajet reçoit une paire de pièges, puis une autre à **3 mètres** au plus (université de Californie), en version mécanique ou connectée. Plaques engluées le long des parois et **postes d’appâtage fermés à clé** s’ajoutent selon les lieux. Potager, basse-cour ou jeune enfant : la [méthode Ekomille](/services/deratisation-ecologique) se passe de raticide.' },
      { t: 'Après : fermer et vérifier', x: 'Quand les pièges restent vides, nous bouchons les accès relevés et dressons avec vous la liste des points à surveiller. Le contrôle valide le traitement ; un second passage a lieu si besoin, selon ce que prévoit le devis. Vous gardez une attestation et une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Villecresnes (94440) : cinq situations à reconnaître',
    cas: [
      { t: 'Le box en sous-sol de résidence', x: 'Pneus, valises, cartons de déménagement et un vieux sac de croquettes : les crottes s’alignent derrière la porte métallique. On commence par vider les denrées et le textile, puis le syndic fait équiper l’ensemble du niveau. Traiter un seul box laisserait les voisins fournir la suite.' },
      { t: 'Le pavillon qui touche la coulée verte', x: 'Les traces apparaissent dans la véranda, puis derrière le lave-linge. La souris a longé la terrasse et trouvé un jour sous la baie. Pièges dans les deux pièces, joint brossé remplacé par un seuil rigide, dessous de terrasse grillagé.' },
      { t: 'L’appartement neuf aux cloisons bruyantes', x: 'Aucune crotte visible, mais des grattements derrière la tête de lit. Le technicien contrôle le tableau électrique, la trappe de la baignoire et la gaine palière. Si la colonne est touchée, le rapport remis au syndic permet d’étendre le traitement à l’immeuble.' },
      { t: 'La maison de bourg au-dessus d’une cave', x: 'Escalier de bois, porte de cave qui ferme mal, murs de pierre : tout monte. Nous isolons d’abord la cave du logement, pièges des deux côtés de la porte, puis reprise des joints et grille fine au soupirail donnant sur la rue.' },
      { t: 'Le stand, la réserve ou la cuisine de restaurant', x: 'Les jours de marché amènent des cageots, et une réserve garde des farines et des fromages. Le règlement (CE) 852/2004 attend des professionnels une prévention organisée contre les nuisibles : postes repérés sur plan, relevés signés, attestation à disposition de l’inspecteur.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Villecresnes : la facture revient-elle au propriétaire, au locataire ou au syndic ?',
    paras: [
      'Commençons par la situation la plus répandue : **73,7 %** des résidences principales de Villecresnes sont occupées par leur propriétaire (Insee, 2023). Dans une maison, il finance le traitement et les reprises de maçonnerie. Dans un appartement, il paie pour son lot, tandis que les caves et les gaines relèvent de la copropriété.',
      'En location, le bailleur doit fournir un toit exempt d’infestation : c’est l’article 6 de la loi du 6 juillet 1989, et l’un des critères du logement décent énumérés par service-public.fr. Un locataire averti envoie une lettre datée, garde les photos et laisse l’accès au technicien. Même démarche dans les logements sociaux, qui représentent **10,3 %** des résidences principales de la ville.',
      'Pour un sous-sol commun ou un local à ordures, la décision appartient au syndic, qui peut inscrire la dératisation parmi les charges récupérables (service-public.fr). Demandez que le sujet figure au compte rendu du conseil syndical. Nos explications, cas par cas : [nuisibles, qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien demandez-vous pour traiter des souris à Villecresnes ?', a: 'Un appartement est traité **dès 120 € TTC**, selon sa configuration. Un pavillon, un sous-sol de résidence ou une boutique se chiffre sur devis gratuit. Vous recevez le montant avant toute intervention, et le [barème complet](/tarifs/deratisation) est consultable en ligne.' },
    { q: 'Mon box de résidence est visité par des souris : puis-je agir sans attendre le syndic ?', a: 'Oui pour votre box : sortez nourriture et textiles, rangez le reste en caisses de plastique rigide et signalez les crottes par courriel. Le traitement du niveau entier doit cependant être commandé par le syndic, car il s’agit de parties communes et l’animal circule sous toutes les portes.' },
    { q: 'La coulée verte longe mon jardin : faut-il s’attendre à des souris chaque année ?', a: 'Il faut s’attendre à des visites dehors, pas à une installation dedans. Un talus voisin pèse peu si la maison est bien fermée. Inspectez chaque automne la façade arrière, le dessous de la terrasse et le seuil de la baie, et posez un piège témoin dans l’abri.' },
    { q: 'J’habite Cerçay, près du Réveillon : ces bruits sont-ils ceux d’un rat ?', a: 'La proximité de la rivière rend l’hypothèse sérieuse. Un rat produit des bruits plus lourds et des crottes de 1 à 2 cm. Des grattements légers et des grains de quelques millimètres désignent la souris. Dans le premier cas, la page [dératisation à Villecresnes](/deratisation/villecresnes) décrit la méthode.' },
    { q: 'Un chantier démarre à côté de chez moi : dois-je faire quelque chose contre les souris ?', a: 'Oui, prenez les devants. Les travaux de terrassement chassent les rongeurs de leur abri. Fermez les ouvertures visibles, videz l’abri de jardin de toute graine et surveillez le garage pendant la durée des travaux. Nous pouvons aussi poser quelques dispositifs préventifs et les relever.' },
    { q: 'Mon logement est récent, comment une souris a-t-elle pu entrer ?', a: 'Par un passage laissé lors de la construction : fourreau de fibre, réservation autour d’une évacuation, trappe de gaine mal ajustée. Les cloisons creuses et l’isolant font le reste. Montrez-nous le logement et les plans si vous les avez, la recherche sera plus rapide.' },
    { q: 'Je tiens un commerce près des halles du marché : quels gestes réduisent le risque ?', a: 'Contrôlez les cageots à l’arrivée, stockez à distance du mur et du sol, sortez les déchets après chaque marché et gardez la porte de service fermée. Nous ajoutons des postes numérotés et un registre, que vous présentez en cas d’inspection au titre du règlement (CE) 852/2004.' },
    { q: 'Ma maison du Centre a des murs mitoyens : faut-il prévenir les voisins ?', a: 'Oui, cela évite de déplacer le problème. Une cloison mitoyenne creuse ou deux caves séparées par un vieux mur laissent passer l’animal. Proposez une visite commune : le technicien inspecte les deux côtés, et le rebouchage se fait en une fois.' },
    { q: 'Intervenez-vous dans les écoles et les équipements de Villecresnes ?', a: 'Oui, lorsque la collectivité ou le gestionnaire nous le demande. Cantine, conservatoire, bibliothèque, salle polyvalente ou gymnase : nous travaillons en l’absence du public, avec des boîtiers verrouillés, et nous laissons un plan de leur emplacement.' },
    { q: 'J’ai rapporté un meuble du vide-greniers et je vois des crottes : que faire ?', a: 'Sortez-le de la maison, photographiez l’intérieur et inspectez les tiroirs, le dos et le dessous. Mouillez les souillures à la Javel diluée avant d’essuyer. Si d’autres crottes apparaissent dans la pièce les jours suivants, l’animal est resté chez vous et un traitement s’impose.' },
    { q: 'Le bois Prie-Dieu est tout proche : puis-je y déposer une souris vivante ?', a: 'La distance compte plus que le lieu : l’université de Californie parle d’un retour possible depuis environ 800 mètres. Et comme la commune est entourée de lisières, elle peut aussi gagner un autre jardin. Fermez d’abord vos accès ; sans cela, une autre occupera la place libre.' },
    { q: 'Que faire si une souris apparaît en pleine soirée ?', a: 'Isolez la pièce, retirez ce qui se mange et ne poursuivez pas l’animal, il se réfugierait dans un mur. Ensuite, contactez-nous : nous répondons aux **urgences** 7j/7, soirs et week-ends inclus, et un exterminateur prend le relais au créneau convenu.' },
    { q: 'Les souris sortent-elles aussi en plein jour ?', a: 'Cela arrive, en particulier dans une maison calme ou quand la nourriture manque au nid. Leur activité se concentre toutefois la nuit, avec un pic après le crépuscule et un autre avant l’aube (université du Nebraska). Une souris vue à midi justifie une inspection sans tarder.' },
    { q: 'Combien de pièges faut-il pour une maison de deux niveaux ?', a: 'Il n’y a pas de nombre fixe. On compte par trajet : une paire à chaque passage repéré, puis une nouvelle paire tous les 3 mètres au plus. Trois pièges au bon endroit valent mieux que dix au milieu des pièces. À lire : [bien placer un piège](/blog/ou-poser-piege-a-souris).' },
    { q: 'L’odeur du placard persiste après la capture : est-ce normal ?', a: 'Oui, l’odeur musquée imprègne le bois et le carton. Jetez les emballages, lavez les parois à la Javel diluée, laissez la porte ouverte. Si elle se renforce au lieu de faiblir, un nid ou un cadavre se trouve peut-être derrière le meuble : signalez-le lors du contrôle.' },
    { q: 'Comment protéger ma famille pendant le nettoyage ?', a: 'Éloignez enfants et animaux, aérez **30 minutes**, portez des gants. Pulvérisez un mélange d’une dose de Javel et de neuf doses d’eau, laissez agir **5 minutes**, essuyez, jetez dans un sac noué. Ce protocole vient des centres américains de contrôle des maladies ; notre article sur [la leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention) en explique la raison.' },
    { q: 'Un répulsif sonore branché dans chaque pièce, cela marche-t-il ?', a: 'N’y comptez pas : l’université de Californie estime son utilité très limitée. L’appareil ne ferme aucun trou, et la nourriture reste à sa place. Nous détaillons ces limites dans [notre dossier sur les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces).' },
    { q: 'Peut-on isoler ses combles après des souris ?', a: 'Oui, mais dans le bon ordre : traitement, contrôle, fermeture des accès, puis remplacement de l’isolant souillé. Poser une laine neuve au-dessus d’un nid actif reviendrait à refaire le lit de l’animal. Faites aussi vérifier les câbles, que la souris peut ronger ([souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Autour de Villecresnes, dans quelles villes traitez-vous les souris ?', a: 'Dans toutes les communes voisines du département : [Limeil-Brévannes](/souris/limeil-brevannes) et [Boissy-Saint-Léger](/souris/boissy-saint-leger) au nord, [Marolles-en-Brie](/souris/marolles-en-brie) et [Santeny](/souris/santeny) à l’est, [Mandres-les-Roses](/souris/mandres-les-roses) au sud, et partout en [Val-de-Marne](/souris/val-de-marne). Yerres et Brunoy, à l’ouest, sont déjà en [Essonne](/souris/essonne).' },
    { q: 'Comment être sûr de se débarrasser des souris pour de bon ?', a: 'Personne ne peut promettre qu’aucune souris n’approchera plus jamais. On peut en revanche supprimer celles qui sont là, fermer les accès et surveiller. C’est le sens de notre **garantie d’un an** : si l’une d’elles reparaît dans les pièces traitées, nous reprenons le dossier.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_VC,
    WIKI_VILLE,
    WIKI_REVEILLON,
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
      titre: 'Souris à Villecresnes (94440) : ce qu’il faut savoir en une minute',
      points: [
        '**Combien ?** Dès 120 € TTC pour un appartement, devis gratuit pour tout le reste ([prix détaillés](/tarifs/deratisation)).',
        '**Où chercher ?** Garage, box, vide sanitaire et façade tournée vers la coulée verte ou les bois.',
        '**Par où entre-t-elle ?** Par une ouverture de 6 mm, dans l’ancien comme dans le neuf.',
        '**Comment la reconnaître ?** Des crottes de quelques millimètres, une odeur musquée, des bruits légers la nuit.',
        '**Que faisons-nous ?** Piégeage ciblé, postes verrouillés si nécessaire, rebouchage des accès.',
        '**Et sans poison ?** Pièges mécaniques et multicapture Ekomille répondent à cette demande.',
        '**Ensuite ?** Un contrôle, une attestation et douze mois de garantie.',
      ],
    },
    barometre: 'Nous citons nos références pour que vous puissiez les vérifier : Insee et Wikipédia pour Villecresnes, universités de Californie et du Nebraska, Santé publique France et CDC américains pour l’animal. Les principes généraux du traitement sont sur [notre page souris](/services/souris).',
    interventionNote: 'Du premier indice à la prise, un dossier complet avec photos : [notre intervention souris dans le 11e arrondissement](/blog/souris-plaque-engluee-paris-11). Vous proposez un logement à la nuitée ? [Le cas d’un meublé à Saint-Maur-des-Fossés](/blog/souris-airbnb-saint-maur-des-fosses) devrait vous intéresser.',
    methodes: {
      titre: 'Villecresnes : cinq façons d’arrêter une souris, et quand les choisir',
      intro: 'Aucun outil ne convient partout. Nous choisissons selon trois questions : qui vit là, combien de souris circulent, et peut-on revenir facilement sur les lieux ?',
      items: [
        { t: 'Le rebouchage, toujours', x: 'Mortier, inox, cuivre ou grille : c’est la seule partie du traitement qui continue d’agir après notre départ.' },
        { t: 'Les pièges mécaniques, en premier choix', x: 'Résultat visible dès le relevé, aucun produit dans la pièce, réglage adapté au poids de l’animal.' },
        { t: 'Les pièges connectés, pour les lieux fermés', x: 'Sous-sol de résidence, logement en attente de locataire, réserve : l’alerte évite les déplacements à vide.' },
        { t: 'Les plaques engluées, pour un passage étroit', x: 'Collées au plus près du mur, hors d’atteinte des enfants et des chats, elles sont retirées à la fin du traitement.' },
        { t: 'Les postes à clé, pour une présence installée', x: 'Le biocide professionnel reste enfermé, sa consommation est notée. Si vous le refusez, l’[Ekomille](/services/deratisation-ecologique) prend le relais.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier vos souris à notre société de dératisation à Villecresnes',
      items: [
        { t: 'Nous savons traiter maison et résidence', x: 'Deux tiers de maisons, un tiers d’appartements : la ville demande les deux savoir-faire.' },
        { t: 'Nous donnons le prix en premier', x: 'Photo, devis gratuit, accord : l’intervention vient ensuite.' },
        { t: 'Nous travaillons avec un certificat', x: 'Le Certibiocide est exigé pour les produits réservés aux professionnels. Toute l’équipe le détient.' },
        { t: 'Nous cherchons la faille', x: 'Une capture sans fermeture ne dure pas. Les accès sont relevés, montrés, puis bouchés.' },
        { t: 'Nous écrivons ce que nous faisons', x: 'Lieux inspectés, dispositifs posés, ouvertures fermées : le document sert au bailleur comme au syndic.' },
        { t: 'Nous restons discrets', x: 'Un véhicule sans marquage est possible, il suffit de le demander.' },
      ],
    },
    attente: {
      titre: 'Une souris chez vous à Villecresnes : gestes utiles et erreurs à éviter',
      faire: [
        'Regrouper toutes les **denrées ouvertes** dans des boîtes à couvercle rigide.',
        'Repérer les **horaires et les murs** d’où viennent les bruits.',
        'Prévenir le **syndic ou le bailleur** si la cave ou le box est concerné.',
        'Libérer le passage vers le **tableau électrique** et l’évier.',
        'Inspecter le **sous-sol à la lampe** et noter où sont les crottes.',
      ],
      eviter: [
        'Déplacer les **meubles bas** : l’animal changerait de cachette.',
        'Poser du **raticide en sachet** à portée d’un enfant ou d’un chat.',
        'Nettoyer **à sec** une étagère souillée.',
        'Reboucher un trou avec du **papier journal**, qui deviendra un nid.',
        'Attendre le **printemps** en pensant qu’elle repartira seule.',
      ],
      note: 'Tout savoir sur ses entrées possibles avant notre visite : [par où passent les souris dans un logement](/blog/souris-par-ou-entrent-elles). Notez celles que vous trouvez, nous partirons de votre liste.',
    },
    tarifsIntro: 'Trois éléments font varier le prix à Villecresnes : le type de logement, la surface à inspecter et les ouvertures à refermer. Un appartement est traité dès 120 € TTC. Pour un pavillon sur sous-sol, une copropriété ou un commerce, le devis est gratuit.',
    garantie: {
      titre: 'Villecresnes : un an de garantie contre le retour des souris',
      paras: [
        'La garantie porte sur les pièces et les accès mentionnés dans votre attestation. Une souris y reparaît ? Nous revenons, nous comparons avec le relevé initial et nous corrigeons : grille descellée, nouveau percement, porte qui a travaillé.',
        'En résidence, elle fonctionne d’autant mieux que les parties communes ont été traitées elles aussi. Si le foyer se trouve chez un tiers ou dans une gaine collective, nous le notons par écrit pour que le gestionnaire prenne sa part.',
      ],
    },
    pros: {
      titre: 'Commerces, copropriétés et équipements de Villecresnes : organiser la surveillance',
      intro: 'Une souris vue par un client ou un parent d’élève fait plus de dégâts que le sac qu’elle a percé. Un suivi régulier coûte moins d’efforts qu’une crise, et il laisse des preuves écrites.',
      items: [
        { t: 'Marché, alimentation, restauration', x: 'Réserve et local à déchets équipés, visites calées hors des jours de halle, dossier conforme au règlement (CE) 852/2004.' },
        { t: 'Syndics et conseils syndicaux', x: 'Sous-sols, box, gaines et abris à conteneurs contrôlés niveau par niveau, avec un compte rendu à joindre à l’assemblée.' },
        { t: 'Établissements scolaires et culturels', x: 'Passage pendant les fermetures, matériel verrouillé, consignes simples pour le personnel de service.' },
        { t: 'Entreprises et bureaux', x: 'Faux plafonds, kitchenettes et chemins de câbles inspectés, pièges connectés pour intervenir sans gêner les équipes.' },
      ],
    },
    prevention: {
      titre: 'Les souris parties, comment garder un logement fermé à Villecresnes',
      items: [
        { t: 'Le tour des façades', x: 'Une fois à l’automne, une fois à la sortie de l’hiver, avec une lampe et un crayon pour tester les trous.' },
        { t: 'Le garage ou le box', x: 'Rien de comestible, aucun carton au sol, une bande libre le long des murs pour voir les crottes.' },
        { t: 'Les haies', x: 'Taillées aussi par le bas, débarrassées de leurs feuilles, sans contact avec la maison.' },
        { t: 'La cuisine', x: 'Miettes ramassées le soir, poubelle à couvercle, plinthes démontables remises correctement.' },
        { t: 'Les nouveaux percements', x: 'Pompe à chaleur, alarme, borne de recharge : demandez à l’installateur de sceller son passage avant de partir.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Villecresnes (94440) : quand appeler sans attendre',
      paras: [
        'Trois signaux doivent vous faire décrocher le téléphone : des crottes dans un lit ou un parc de bébé, un câble dont le cuivre apparaît, des traces dans un local où l’on prépare des repas. L’université de Californie rappelle que les fils rongés peuvent provoquer un incendie. Dans ces cas, l’**urgence** prime et nous adaptons le planning.',
        'Composez le **07 68 07 72 19** ou écrivez sur WhatsApp, y compris un samedi ou un dimanche. Indiquez le quartier, l’étage, l’accès au sous-sol et la présence d’animaux. Un dératiseur équipé pour piéger et reboucher part de Saint-Maurice, et le traitement commence pendant cette visite.',
      ],
    },
    mairieNote: 'Des souris dans un square, une rue ou le long d’un sentier communal de Villecresnes se signalent à la mairie, responsable de l’espace public. Pour un terrain privé mal entretenu, adressez d’abord un courrier à son propriétaire, et transmettez-en une copie à la mairie s’il ne réagit pas.',
  },
}
export default fiche
