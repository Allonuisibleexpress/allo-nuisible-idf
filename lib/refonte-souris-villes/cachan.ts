import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Cachan (refonte du 18/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/cachan.txt et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
const GEO = geo('94016', 'Cachan')
const WIKI = wiki('Cachan', 'vallée de la Bièvre, bras enterrés, quartiers, logement, marché de la Plaine, parcs, RER B, services municipaux')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Immeubles posés sur l’ancien lit de la Bièvre, dalle du marché de la Plaine et son parking souterrain, maisons du Coteau au-dessus des vignes, résidences de la Cité-Jardins : à Cachan, la souris circule d’un versant à l’autre de la vallée. Nous repérons son gîte, la piégeons sur ses passages et murons ses accès.',
  societe: {
    titre: 'Société de dératisation à Cachan (94230) : une vallée dense, d’un coteau à l’autre, où la souris ne manque de rien',
    paras: [
      'Avec **31 103 habitants** sur **2,79 km²**, Cachan atteint **11 159 habitants au km²** selon l’Insee. La commune couvre toute la largeur de la **vallée de la Bièvre**, entre le plateau de Longboyau à l’est et celui de Châtillon à l’ouest (Wikipédia). Les trois quarts des résidences principales sont des logements collectifs, un peu moins d’un quart des pavillons. Pour une souris, cette densité signifie des caves mitoyennes, des colonnes partagées et des cuisines séparées par une simple cloison.',
      'Un petit rongeur qui passe par une fente d’environ **6 mm**, fait son nid avec du papier ou de l’isolant et trouve son eau dans sa nourriture (université de Californie) n’a aucun mal à s’installer dans un immeuble de fond de vallée comme dans une maison de coteau. Il vit en général dans un rayon de **9 mètres** autour de ce nid. Notre **société de dératisation** commence donc chaque intervention par la recherche du gîte et des passages ; le traitement vient après, ciblé.',
      'Nos techniciens **Certibiocide** viennent de **Saint-Maurice**, 7j/7, y compris en soirée et le week-end. Les collecteurs qui ont remplacé les bras de la Bièvre sont plutôt l’affaire du rat : voyez alors la [dératisation à Cachan](/deratisation/cachan). Un logement envahi d’objets, où les souris trouvent mille cachettes, passe d’abord par un [nettoyage Diogène à Cachan](/nettoyage-diogene/cachan). Pour des piqûres sans explication, consultez les [puces à Cachan](/puces/cachan).',
    ],
  },
  chiffres: [
    { valeur: '11 159 hab/km²', texte: 'à Cachan d’après l’Insee : des logements imbriqués, des caves contiguës et des gaines communes, que la souris emprunte pour passer d’un appartement à l’autre sans sortir.', source: GEO },
    { valeur: '75 %', texte: 'des résidences principales cachanaises sont des logements collectifs, pour 23 % de pavillons (Wikipédia) : le traitement contre la souris se joue dans les parties communes comme dans les cuisines.', source: WIKI },
    { valeur: '800 m', texte: 'environ : une souris relâchée à cette distance peut retrouver le chemin de la maison, constate l’université de Californie. Dans une vallée aussi bâtie, la libérer au parc voisin ne règle rien.', source: UC_IPM_SOURIS },
    { valeur: '30 minutes', texte: 'd’aération avant de nettoyer des crottes, puis gants et eau de Javel diluée, recommandent les centres américains de contrôle des maladies, qui proscrivent balai et aspirateur à sec.', source: CDC_NETTOYAGE },
  ],
  quartiers: {
    titre: 'Souris à Cachan : de la Bièvre au Coteau, cinq quartiers et leurs cachettes',
    intro: 'Wikipédia cite sept quartiers : le **Centre-ville**, le **Coteau**, la **Cité-Jardins**, la **Plaine-la Prairie**, la **Grange Ory**, **Saint-Jean** et **les Lumières**. Nous avons retenu cinq paysages qui changent la façon dont la souris vit et entre : le fond de vallée où coulait la rivière, le versant planté de vignes, la cité-jardin et son église, le cœur administratif, la dalle du marché.',
    zones: [
      {
        nom: 'Le fond de vallée et la Bièvre enterrée',
        texte: 'La Bièvre traversait Cachan en deux bras. En amont, elle a été couverte dès **1910** depuis L’Haÿ-les-Roses jusqu’au moulin ; le bras mort, recouvert en 1952, a été mis en valeur en **2006** par la promenade des **Rives de Bièvre**, avec un petit tronçon remis en eau ; vers Arcueil, les deux bras réunis sont enterrés depuis 1900 (Wikipédia). Au-dessus de l’ancien lit s’alignent aujourd’hui immeubles et parkings. La souris y vit au sec, dans les caves, les locaux techniques et les gaines, tandis que les collecteurs restent le domaine du rat. Nous distinguons les deux dès la première photo, puis inspectons le sous-sol avant tout traitement.',
        photo: photoVille('cachan', 'rives-bievre-2.jpg', 'La Bièvre à ciel ouvert à Cachan', 'La **Bièvre à ciel ouvert**, sur le tronçon remis en eau : sous les immeubles voisins, ce sont les caves sèches qui intéressent la souris, pas la rivière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rives_Bi%C3%A8vre_-_Cachan_(FR94)_-_2026-11-01_-_1.jpg'),
      },
      {
        nom: 'Le Coteau, ses vignes et le jardin panoramique',
        texte: 'Sur le versant, le **jardin panoramique** domine toute la commune et, au loin, le sud-ouest de Paris ; rue de la Citadelle, des **vignes** ont été replantées, et la fête des vendanges compte parmi les rendez-vous de la ville (Wikipédia). Dans une maison avec jardin, cave ou sous-sol, la souris remonte du terrain vers la façade : massif collé au mur, soupirail sans grille, porte de garage qui ne touche plus le sol. Quand une maison est bâtie dans la pente, son niveau bas est enterré d’un côté et de plain-pied de l’autre : nous contrôlons les deux faces, puis les combles.',
        photo: photoVille('cachan', 'vignes-coteau.jpg', 'Les rangs de vigne du coteau de Cachan au-dessus des toits', 'Les **vignes du Coteau**, au-dessus des toits : sur ce versant, la souris passe des jardins aux sous-sols des maisons dès les premiers froids.', 'franek2', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vignes_du_coteau_de_Cachan_-_panoramio.jpg'),
      },
      {
        nom: 'La Cité-Jardins et le quartier Saint-Jean',
        texte: 'Construite près de Bourg-la-Reine au début des années 1920, la **Cité-Jardins** se trouvait isolée dans sa paroisse : c’est pour elle que la première pierre de la chapelle **Saint-Jean-l’Évangéliste**, aux murs de moellons bruts, est bénie en 1936, avant qu’elle ne devienne église paroissiale en 1959 (Wikipédia). Le quartier associe immeubles et vastes pelouses. La souris trouve des graines dehors et son abri au pied des bâtiments : caves, locaux à déchets, rez-de-chaussée. Elle entre par un soupirail, une porte de local technique mal ajustée ou le passage d’une canalisation. Le traitement se mène avec le bailleur ou le syndic, cage d’escalier par cage d’escalier.',
        photo: photoVille('cachan', 'eglise-saint-jean.jpg', 'L’église Saint-Jean-l’Évangéliste de Cachan et son campanile', 'L’**église Saint-Jean-l’Évangéliste** et son campanile : autour, immeubles et pelouses de la Cité-Jardins, où la souris s’abrite au pied des bâtiments.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Jean_-_Cachan_(FR94)_-_2022-05-19_-_1.jpg'),
      },
      {
        nom: 'Le Centre-ville, la mairie et le parc Raspail',
        texte: 'Inaugurée en **1935**, la mairie et son haut beffroi font face à une maison des services publics ; derrière elle s’étend le **parc Raspail**, le plus grand de la ville selon Wikipédia, dépendance d’un petit château, avec une orangerie devenue lieu d’exposition et une bambouseraie. Le théâtre Jacques-Carat, 587 places, a été rénové en 2017. Commerces, restaurants, salles recevant du public, réserves et cuisines : la souris profite des locaux déserts la nuit et des denrées stockées. Pour un commerce de bouche, nous travaillons hors des heures d’ouverture, avec un dispositif numéroté et un registre.',
        photo: photoVille('cachan', 'parc-raspail.jpg', 'Le parc Raspail à Cachan', 'Le **parc Raspail**, derrière l’hôtel de ville : tout autour, réserves de commerces et cuisines de restaurants sont les vrais refuges des souris du centre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Raspail_-_Cachan_(FR94)_-_2025-01-18_-_1.jpg'),
      },
      {
        nom: 'La Plaine, la Prairie et la dalle du marché',
        texte: 'Dans ce secteur, la dalle du **marché de la Plaine** et le parking souterrain qu’elle recouvre ont été réaménagés en **2005** (Wikipédia). Un marché laisse derrière lui cageots, épluchures et emballages ; un parc de stationnement offre, en dessous, des locaux techniques, des gaines et des recoins que personne ne visite. Cette association attire la souris, qui gagne ensuite les immeubles riverains par les sous-sols. Pour un étal ou une boutique, débarrasser les déchets chaque soir et fermer les conteneurs retire l’essentiel de la nourriture ; pour la copropriété, les postes sécurisés se posent au sous-sol et se relèvent à chaque visite.',
        photo: photoVille('cachan', 'square-de-la-prairie.jpg', 'Carrés d’herbes hautes et allées de briques au square de la Prairie à Cachan', 'Le **square de la Prairie** et ses herbes hautes : dans ce secteur, le marché et le parking souterrain offrent à la souris nourriture et cachettes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Prairie_-_Cachan_(FR94)_-_2022-05-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier une souris à Cachan : l’animal, ses crottes, son nid et ses passages en images',
    intro: 'Rare en plein jour, la souris signale sa présence autrement : une traînée de crottes derrière la poubelle, un coin de paquet entamé, un grattement léger dans la gaine à l’heure du dîner. Ses sorties se concentrent après le coucher du soleil et avant le petit matin (université du Nebraska). Comparez avec ces quatre photos et, au moindre doute, envoyez-nous la vôtre.',
    items: [
      {
        nom: 'Le rongeur : petit, fin, à longue queue',
        texte: 'Corps et queue réunis, la souris domestique (*Mus musculus*) atteint **13 à 18 cm** ; la queue représente **7,5 à 10 cm** de ce total (université de Californie). Sur la balance, **11 à 30 g** (Wikipédia). Capable de sauter environ **25 cm** (université du Nebraska), elle franchit sans peine une marche ou un rebord de placard. Avec un jeune rat, la confusion reste possible : [les différences entre rat et souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : à Cachan, elle longe une plinthe de cuisine ou file sous un meuble de salle de bains, rarement en terrain découvert.' },
      },
      {
        nom: 'Les crottes, l’indice le plus fiable',
        texte: 'Noires, effilées, de **3 à 6 mm**, et jusqu’à **50 à 75** par souris en une journée (université du Nebraska) : on les trouve au fond du placard sous l’évier, derrière la cuisinière, dans le tiroir à couverts. Ne pas balayer à sec : la souris compte, pour Santé publique France, parmi les rongeurs réservoirs de la **leptospirose** ; l’université de Californie évoque en outre **salmonellose** et **chorioméningite lymphocytaire**. Pour comparer : [reconnaître une crotte de rongeur](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de deux pièces : avec cette échelle, nous identifions le rongeur avant même de nous déplacer à Cachan.' },
      },
      {
        nom: 'Provisions entamées et nid de charpie',
        texte: 'Sachet de riz troué, biscuits grignotés, essuie-tout réduit en charpie, **odeur musquée** dans un meuble bas : la souris fait ses provisions. Son nid, boule de fibres de papier, de tissu ou d’isolant, se cache sous la plinthe d’un meuble de cuisine, derrière une baignoire, dans le coffrage d’une colonne ou au fond d’une cave. Quand elle a investi la cuisine : [souris dans la cuisine, les bons réflexes](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Des crottes au **pied d’une cloison**, au fond d’un placard : dans un appartement cachanais, nous regardons aussi derrière l’électroménager et dans les coffrages.' },
      },
      {
        nom: 'Les brèches de 6 mm',
        texte: 'Pourtour d’un tuyau de chauffage, passage de câble dans un mur, trappe de gaine mal fermée, bas de porte de cave, joint creusé dans un mur ancien : à partir de **6 mm**, la souris passe. Pour obturer, l’université du Nebraska préconise **mortier**, **cuivre tressé**, **laine d’inox** ou **grillage à mailles de 6 mm**, et l’université de Californie déconseille la paille de fer, qui rouille. Plus de détails : [les accès des souris dans une maison](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris logée dans une fente** : dans une maison du Coteau comme au pied d’un immeuble, chaque brèche du soubassement se rebouche.' },
      },
    ],
  },
  local: {
    titre: 'Cachan et ses souris : vallée bâtie, immeubles chauffés, encombrants et gares',
    paras: [
      'Cachan est une commune de locataires et d’immeubles : **53 %** des habitants louent leur logement, **44 %** en sont propriétaires, et le parc social se répartit entre **onze bailleurs**, les trois-pièces en formant 44 % (Wikipédia). Dans ces bâtiments, caves, colonnes d’eau et gaines électriques relient les appartements. Une souris logée au sous-sol peut visiter plusieurs cuisines de la même cage d’escalier. Un traitement durable associe donc le logement et les parties communes, ce qui suppose de prévenir le gestionnaire dès les premières crottes.',
      'Une partie importante des bâtiments est chauffée par une centrale géothermique proche du centre-ville (Wikipédia). Des locaux tièdes en toute saison font l’affaire d’un rongeur : Météo-France décrit pour Cachan un climat océanique altéré à l’hiver froid, et une souris vit en général moins d’un an dehors contre deux à trois à l’abri (Wikipédia). Une fois installée, rien ne ralentit la colonie : **5 à 10 portées par an** de cinq ou six petits, **18 à 21 jours** de gestation, des jeunes adultes à **5 ou 6 semaines** (université de Californie).',
      'La ville assure elle-même l’enlèvement des ordures ménagères et des encombrants, ainsi que la restauration scolaire (Wikipédia). Un vieux canapé, un matelas ou des cartons laissés quelques jours dans une cave deviennent pourtant un abri tout prêt : la souris y puise rembourrage et papier pour son nid. Sortir les encombrants le jour prévu, vider les caves des meubles inutiles et fermer les locaux à déchets complète utilement le traitement.',
      'Enfin, Cachan est une ville de passage : la gare **Arcueil - Cachan** du RER B, la gare de **Bagneux** toute proche, la future station de la ligne 15 en cours d’aménagement près du RER et un quartier neuf qui se construit autour, l’A6b et la RD 920, ancienne nationale 20 (Wikipédia). Chantiers, commerces de gare, restauration à emporter et immeubles neufs mêlent livraisons, emballages et locaux techniques. Pour un commerçant, réceptionner les colis hors des réserves et évacuer les cartons chaque soir prive la souris de ses cachettes.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Cachan (94230) : du premier message au colmatage, quatre étapes',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Sur WhatsApp, une photo de crottes près d’une pièce, d’un paquet rongé ou de l’animal ; au téléphone, le **07 68 07 72 19**. Nous vérifions qu’il s’agit d’une souris, et non d’un rat des collecteurs, puis chiffrons le traitement : **dès 120 € TTC** s’il s’agit d’un appartement ; pavillon du Coteau, commerce, établissement ou copropriété sur devis gratuit ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'La recherche du gîte', x: 'À la lampe, le technicien suit les crottes et les traces de passage jusqu’au nid. Socles de cuisine, coffrages de colonnes, plinthes, dessous de baignoire, cave, local technique : chaque recoin est examiné, et chaque ouverture de 6 mm ou plus est consignée sur la fiche d’intervention.' },
      { t: 'Le piégeage ciblé', x: 'Sur les trajets repérés, des pièges mécaniques ou connectés groupés par deux, chaque paire à 3 mètres maximum de la suivante, comme le préconise l’université de Californie ; des plaques engluées au pied des murs ; des **postes d’appâtage sécurisés** verrouillés, avec un biocide professionnel qui agit en plusieurs jours. Pour une école ou un jardin, le [piège multicapture Ekomille](/services/deratisation-ecologique) fonctionne sans raticide.' },
      { t: 'Obturer, revenir, attester', x: 'Les captures faites, nous comblons les brèches au mortier, au treillis métallique ou au grillage fin. Le contrôle qui suit vérifie l’absence de nouvelles traces ; un second passage est programmé si besoin, ou s’il figure au devis. Le traitement est **garanti un an**, et l’attestation sert auprès du bailleur, du syndic ou du contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Cachan (94230) : cinq situations, du fond de vallée au Coteau',
    cas: [
      { t: 'L’appartement au-dessus de l’ancien lit de la Bièvre', x: 'Crottes dans le placard sous l’évier, grattements dans le coffrage : la souris monte de la cave par la colonne d’eau. Traitement du logement, jours autour des tuyaux refermés, et signalement écrit au gestionnaire pour que les caves soient traitées : sans cela, une autre souris reprendra le même trajet.' },
      { t: 'La maison du Coteau et son sous-sol', x: 'Une souris au garage, puis dans la buanderie : elle est entrée par un soupirail sans grille ou sous une porte de garage. Tour complet, du sous-sol aux combles, traitement sur les trajets, grilles doublées d’une maille de 6 mm et bas de porte posé.' },
      { t: 'La cage d’escalier d’une résidence de la Cité-Jardins', x: 'Plusieurs voisins signalent des crottes : la souris circule par les gaines et le local poubelles. Le bailleur ou le syndic commande le traitement des parties communes ; nous posons des postes numérotés au sous-sol, traitons les logements touchés le même jour et remettons un compte rendu par cage.' },
      { t: 'Le commerce près du marché de la Plaine', x: 'Cartons de livraison rongés, crottes près de la plonge : le règlement (CE) 852/2004 impose à l’exploitant alimentaire des procédures contre les nuisibles. Dispositif numéroté, plan, registre, attestation pour l’inspection et visites calées sur la fermeture.' },
      { t: 'Le meublé loué pour de courts séjours', x: 'Entre deux occupants, une souris s’installe dans le logement vide et un voyageur la découvre à son arrivée. Le traitement se fait entre deux séjours ; nous refermons les accès et laissons une attestation au propriétaire. Pour ce type de location : [une souris dans un logement loué à la nuitée](/blog/souris-airbnb-saint-maur-des-fosses).' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Cachan : locataire, bailleur social, syndic ou propriétaire, qui règle le traitement ?',
    paras: [
      'À Cachan, plus d’un habitant sur deux est locataire (53 %, Wikipédia). Le cadre est fixé par l’article 6 de la loi du 6 juillet 1989 : le propriétaire doit louer un logement dépourvu de nuisibles et de parasites ; d’après service-public.fr, un logement décent ne peut héberger d’animaux nuisibles. Des souris dès l’emménagement ? Prévenez votre bailleur par écrit, avec des photos datées.',
      'Caves, parkings, locaux à déchets et gaines techniques relèvent des parties communes : le bailleur ou le syndic organise leur dératisation, et service-public.fr la classe parmi les charges que le propriétaire peut récupérer sur les locataires. Avec onze bailleurs sociaux présents sur la commune, adressez-vous à celui qui gère votre résidence, de préférence avec plusieurs voisins.',
      'Propriétaire de votre pavillon, vous commandez et réglez seul. Commerçant ou responsable d’établissement, vous devez pouvoir présenter vos mesures contre les nuisibles ; notre attestation récapitule zones traitées, brèches obturées et dates. Tout le détail : [nuisibles, qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour se débarrasser des souris à Cachan ?', a: 'Pour un appartement, comptez **dès 120 € TTC**. Maison du Coteau, commerce, établissement ou parties communes : le prix est établi sur devis gratuit, d’après photo ou après visite, et connu avant le début du traitement ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Souris dans la cuisine un soir de semaine à Cachan : une intervention en urgence est-elle possible ?', a: 'Oui, nous intervenons 7j/7, soirs et week-ends inclus. Nourrisson à la maison, restaurant avant un contrôle, gaine rongée près du tableau électrique : un appel ou un message, et nous fixons ensemble l’heure et le prix.' },
    { q: 'J’habite au-dessus de l’ancien lit de la Bièvre : les souris viennent-elles de la rivière ?', a: 'Non. La souris domestique se passe de point d’eau, l’humidité de ses aliments lui suffit (université de Californie) ; elle vit dans les caves, les gaines et les cuisines. Ce sont plutôt les rats qui empruntent les collecteurs : pour eux, voyez la [dératisation à Cachan](/deratisation/cachan).' },
    { q: 'Ma maison du Coteau est construite dans la pente : où les souris entrent-elles ?', a: 'Par le niveau bas en priorité : soupirail, porte de garage, grille de ventilation, canalisation qui traverse le mur enterré. Côté jardin, un massif collé à la façade leur sert de couvert. Nous examinons les deux côtés de la maison, puis rebouchons au mortier ou au grillage fin.' },
    { q: 'Nous habitons la Cité-Jardins et plusieurs voisins voient des souris : que faire ?', a: 'Prévenez ensemble le gestionnaire, par écrit et photos à l’appui : la souris circule sans doute par les sous-sols et les gaines. Un traitement des parties communes, suivi du colmatage des passages, protège toute la cage d’escalier ; en attendant, chacun range ses provisions dans des boîtes fermées.' },
    { q: 'Je tiens une boutique près du marché de la Plaine : comment limiter les souris ?', a: 'Évacuez cageots, épluchures et emballages chaque soir, fermez les conteneurs et ne stockez rien à même le sol. Si vous manipulez des denrées, le règlement (CE) 852/2004 vous impose un plan de lutte contre les nuisibles : postes numérotés, registre et attestation, que nous assurons hors des heures de vente.' },
    { q: 'Des souris dans le parking souterrain de notre résidence : qui doit agir ?', a: 'Le syndic ou le bailleur, puisqu’il s’agit d’une partie commune. Le parking communique avec les étages par les escaliers et les gaines ; nous y posons des postes fermés à clé, hors de portée des enfants, et des pièges connectés qui signalent les captures à distance.' },
    { q: 'Mon immeuble est chauffé par la géothermie : cela attire-t-il les souris ?', a: 'Un bâtiment chaud attire la souris, quel que soit le mode de chauffage : à l’abri, elle vit deux à trois ans contre moins d’un an dehors (Wikipédia). Ce qui compte, ce sont les passages autour des tuyaux et des gaines, que nous repérons puis refermons.' },
    { q: 'Un vieux matelas laissé à la cave peut-il abriter des souris ?', a: 'Oui : tissu, rembourrage et papier figurent parmi les fibres qu’elle déchiquette pour son nid (université de Californie). Faites enlever les encombrants le jour prévu par la ville, videz la cave de ce qui ne sert plus et rangez le reste en bacs fermés, sur étagères.' },
    { q: 'Je loue un studio près de la gare Arcueil - Cachan : à qui m’adresser ?', a: 'À votre propriétaire, par écrit : la loi du 6 juillet 1989 l’oblige à vous louer un logement exempt de nuisibles. Si la souris vient des parties communes, il lui revient de saisir le syndic. Joignez des photos datées des crottes et des dégâts.' },
    { q: 'Puis-je relâcher une souris prise vivante au parc Raspail ?', a: 'Ce serait peine perdue : à 800 mètres ou moins, une souris retrouve son point de départ, selon l’université de Californie, et le parc est cerné de logements. Après une capture vivante, bouchez les accès sans tarder.' },
    { q: 'Une école ou une crèche de Cachan signale des souris : comment intervenez-vous ?', a: 'À la demande de l’établissement ou de la collectivité : postes verrouillés hors de portée des enfants, ou multicapture sans raticide, passages hors des heures d’accueil, et rapport écrit après chaque visite.' },
    { q: 'Comment différencier crottes de souris et crottes de rat ?', a: 'Celles de la souris sont petites (3 à 6 mm), fines et sombres, semées le long des murs ou dans les tiroirs ; celles du rat sont nettement plus grosses. Une photo avec une pièce posée à côté nous permet de trancher.' },
    { q: 'Grattements dans le faux plafond de la salle de bains : est-ce une souris ?', a: 'C’est plausible : l’université du Nebraska note qu’elle circule surtout au crépuscule et avant l’aube, et qu’elle sort jusqu’à 40 fois par jour. Coffrages et faux plafonds lui servent de couloirs ; nous repérons ses sorties pour y placer les pièges ([souris dans les murs](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Comment nettoyer un placard où les souris sont passées ?', a: 'Ouvrir et aérer une demi-heure, enfiler des gants, mouiller crottes et urine avec de l’eau de Javel diluée à 1 pour 9, attendre cinq minutes, puis essuyer avec du papier jeté dans un sac fermé (centres américains de contrôle des maladies). Pas d’aspirateur ([leptospirose, prévention](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Les souris peuvent-elles provoquer une panne ou un incendie ?', a: 'Oui : elles rongent les gaines électriques, et l’université de Californie signale le risque d’incendie lié aux fils rongés. Nous relevons ces dégâts lors de l’inspection et vous indiquons ce qu’un électricien doit vérifier.' },
    { q: 'Un appareil à ultrasons peut-il remplacer l’intervention ?', a: 'Non : l’université de Californie lui reconnaît une efficacité très réduite ([notre article](/blog/ultrasons-anti-rongeurs-efficaces)). La paille de fer ne vaut guère mieux, car elle rouille. Le résultat vient d’un traitement ciblé et du rebouchage.' },
    { q: 'En combien de temps le problème est-il réglé ?', a: 'Selon la taille de la colonie et le nombre de brèches. Les pièges prennent dès les premières nuits ; les appâts agissent en plusieurs jours (université de Californie). Le contrôle confirme la fin de l’activité, un second passage a lieu si besoin, et les accès comblés empêchent toute nouvelle installation.' },
    { q: 'Faut-il prévenir les voisins quand on a des souris ?', a: 'C’est conseillé dans un immeuble : la souris passe d’un logement à l’autre par les gaines et les cloisons. Un traitement isolé chez vous, sans action dans les parties communes ni chez le voisin touché, laisse la source en place. Le syndic peut coordonner une intervention commune.' },
    { q: 'Travaillez-vous dans les communes autour de Cachan ?', a: 'Oui, et en premier lieu dans les communes limitrophes : [Arcueil](/souris/arcueil) au nord, [Villejuif](/souris/villejuif) à l’est, de l’autre côté de l’A6, [L’Haÿ-les-Roses](/souris/l-hay-les-roses), en amont sur la Bièvre, et Bagneux, à l’ouest, dans les [Hauts-de-Seine](/souris/hauts-de-seine). Tout le département : [souris dans le Val-de-Marne](/souris/val-de-marne).' },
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
      titre: 'Souris à Cachan (94230) : ce que vous devez savoir, en 7 points',
      points: [
        '**Dès 120 € TTC** pour un appartement ; pavillon, commerce, établissement ou copropriété sur devis gratuit ([nos tarifs](/tarifs/deratisation)).',
        '**Une brèche de 6 mm** laisse passer la souris : nous comblons chaque accès trouvé.',
        '**Le nid est à quelques mètres** : rarement au-delà de 9 mètres de l’endroit où elle apparaît.',
        '**En immeuble**, caves, parkings, gaines et locaux à déchets se traitent avec le gestionnaire.',
        '**Au Coteau**, sous-sols, garages et soupiraux concentrent les entrées.',
        '**Rat des collecteurs ou souris des caves** : nous identifions l’animal avant tout devis.',
        '**7j/7**, techniciens Certibiocide, garantie d’un an, attestation pour vos démarches.',
      ],
    },
    barometre: 'Mensurations, reproduction, crottes, distance au nid, nettoyage : ces données proviennent des universités de Californie et du Nebraska, des centres américains de contrôle des maladies, de Santé publique France, de l’Insee et de Wikipédia. Pour tout comprendre : [la souris, nos méthodes](/services/souris).',
    interventionNote: 'Un chantier réel, photos à l’appui : [une souris capturée à la plaque engluée dans le 11e](/blog/souris-plaque-engluee-paris-11). Pour placer vous-même un piège témoin : [bien choisir l’emplacement d’un piège](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Pièges, plaques, appâts sous clé et multicapture : nos moyens contre les souris à Cachan',
      intro: 'Un studio, une cave de résidence, une boutique de la Plaine et une maison du Coteau ne réclament pas le même équipement. Voici les outils de notre dératiseur pour l’élimination des souris.',
      items: [
        { t: 'Pièges à ressort et pièges connectés', x: 'Groupés par deux sur les trajets ; les modèles connectés signalent la prise sans qu’il faille rouvrir une cave ou un local fermé.' },
        { t: 'Plaques à glu', x: 'Posées au ras des plinthes, sur les passages, vérifiées à chaque visite et placées loin des enfants et des animaux.' },
        { t: 'Boîtiers d’appâtage sous clé', x: 'Garnis par un technicien **Certibiocide** d’un biocide professionnel à effet différé de plusieurs jours, pour les sous-sols, parkings et grands locaux.' },
        { t: 'Le multicapture Ekomille', x: 'Le [piège Ekomille](/services/deratisation-ecologique) capture sans raticide : adapté aux écoles, aux jardins et aux foyers avec animaux.' },
        { t: 'Le comblement des brèches', x: 'Mortier, cuivre tressé, laine d’inox ou maille de 6 mm (université du Nebraska) : sans cette étape, de nouvelles souris prennent la place.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Cachan : six raisons de faire confiance à notre société de dératisation',
      items: [
        { t: 'Un devis avant de bouger', x: 'Photo ou appel : appartement dès 120 € TTC, devis offert pour tout autre lieu.' },
        { t: 'Un dératiseur qui enquête', x: 'Le nid, les passages et la nourriture sont identifiés avant de poser quoi que ce soit.' },
        { t: 'La certification Certibiocide', x: 'Obligatoire pour employer les biocides professionnels, et détenue par chacun de nos techniciens.' },
        { t: 'Des brèches comblées', x: 'Les accès relevés pendant l’inspection sont fermés une fois les captures terminées.' },
        { t: 'Une attestation détaillée', x: 'Utile face au bailleur, au syndic ou à l’inspection d’hygiène : zones, accès, dates.' },
        { t: 'Une équipe réactive en urgence', x: 'Départ de Saint-Maurice, 7j/7, véhicule banalisé sur simple demande.' },
      ],
    },
    attente: {
      titre: 'Souris à Cachan : les bons gestes et les faux pas avant notre visite',
      faire: [
        'Mettre farine, riz, céréales et nourriture animale dans des **récipients fermés**, en verre ou en métal.',
        'Descendre les **déchets** tous les soirs et ne rien laisser dans l’entrée.',
        'Photographier une **crotte** avec une pièce à côté.',
        'Repérer **où et quand** la souris se manifeste.',
        'Rendre accessibles le **dessous de l’évier**, les coffrages et la cave.',
      ],
      eviter: [
        'Aspirer les crottes ou les balayer **à sec**.',
        'Combler les trous **avant le diagnostic** : ils nous guident vers le nid.',
        'Poser des **appâts du commerce** à portée des enfants.',
        'Laisser la nourriture du **chat** dans sa gamelle toute la nuit.',
        'Brancher un **appareil à ultrasons** en pensant régler le problème.',
      ],
      note: 'Une souris dans un gîte ou un meublé de vacances ? Lisez [piège à glu et gîte de location](/blog/souris-piege-glu-gite-location).',
    },
    tarifsIntro: 'À Cachan, le tarif varie avec le lieu (appartement, maison du Coteau, commerce, établissement, parties communes), l’étendue des pièces touchées et le nombre de brèches à combler. Un appartement se traite dès 120 € TTC ; le reste se chiffre sur devis gratuit.',
    garantie: {
      titre: 'Garantie d’un an à Cachan : si une souris revient, nous aussi',
      paras: [
        'Une nouvelle souris signale en général un accès qui n’a pas pu être fermé : coffrage inaccessible, cave voisine non traitée, gaine commune, porte de parking restée ouverte.',
        'Pendant **un an**, nous revenons sur simple appel, cherchons cet accès et reprenons le traitement des lieux prévus au devis. Si l’origine est dans les parties communes, notre constat aide à obtenir l’intervention du gestionnaire.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces, écoles et résidences de Cachan : un suivi contre les souris',
      intro: 'Denrées souillées, câblage coupé, contrôle d’hygiène défavorable : chez un professionnel, la souris coûte vite. Nous adaptons la fréquence des visites à chaque activité.',
      items: [
        { t: 'Restauration et commerces alimentaires', x: 'Plan de lutte conforme au règlement 852/2004 : postes numérotés, relevés, attestation, visites hors service.' },
        { t: 'Marché et commerces de la Plaine', x: 'Réserves et locaux à déchets surveillés, conseils sur le stockage et l’évacuation des cageots.' },
        { t: 'Bailleurs et syndics', x: 'Caves, parkings et gaines traités en une fois, bilan écrit par bâtiment.' },
        { t: 'Écoles et établissements', x: 'Postes verrouillés, plan de pose, interventions hors des heures d’ouverture au public.' },
      ],
    },
    prevention: {
      titre: 'Après notre traitement : tenir les souris à distance de votre logement à Cachan',
      items: [
        { t: 'Les accès', x: 'Deux fois par an, inspectez pied des murs, passages de tuyaux et trappes ; toute ouverture de 6 mm ou plus doit être fermée.' },
        { t: 'Les provisions', x: 'Boîtes hermétiques, rien sur le plan de travail la nuit, croquettes rangées.' },
        { t: 'Les déchets', x: 'Sacs fermés, local poubelles propre, encombrants sortis le jour prévu.' },
        { t: 'La cave', x: 'Ni textiles ni cartons au sol : des bacs fermés sur étagères.' },
        { t: 'Le piège témoin', x: 'Posé derrière le réfrigérateur ou dans la cave, il signale toute nouvelle visite.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Cachan (94230) : un exterminateur mobilisable 7 jours sur 7',
      paras: [
        'Souris dans une chambre d’enfant, réserve de restaurant à la veille d’une inspection, câble entamé à côté d’un compteur : ce type d’**urgence** passe avant le reste, soirs et week-ends compris.',
        'Un appel au **07 68 07 72 19**, ou une photo par WhatsApp, et nous vous indiquons tarif et heure de passage. Le technicien quitte Saint-Maurice avec pièges, boîtiers verrouillés et matériaux de rebouchage, de quoi commencer l’élimination dès la première visite.',
      ],
    },
    mairieNote: 'À Cachan, des souris dans un immeuble se signalent d’abord au bailleur ou au syndic. Si un local abandonné ou un logement voisin entretient la situation malgré vos courriers, les services municipaux peuvent être alertés pour un problème de salubrité.',
  },
}
export default fiche
