import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Ablon-sur-Seine (refonte du 19/12/2026). Faits sur la ville : infos.py (geo.api.gouv.fr 94001) et extrait Wikipédia du
// dossier maquettes/outils/derat-blocs/dossiers/ablon-sur-seine.txt (rive gauche de la Seine, Essonne au sud et à l’ouest, communes
// limitrophes, écluse de la Saussaie des Gobelins avec deux sas, barrage et passerelle, logements en 2019, propriétaires, gare du RER C,
// nom distinct d’Ablon dans le Calvados, armes de l’âge du bronze draguées en 1863, hameau d’une trentaine de feux alignés sur la rive,
// sols limoneux, commune résidentielle et pavillonnaire, écoles, stade et gymnase, tour du chatel de 1348 au quai Magne).
// Route D249 le long de la Seine vers Villeneuve-le-Roi : extrait Wikipédia du dossier de Villeneuve-le-Roi.
// Écartés : « seule écluse » et « dernier point de franchissement » (superlatifs), « unique vestige » (formule exclusive), personnes
// nommées (seigneurs, pasteur, maires, personnalités, reines de la légende), établissements de 1914-1918 et collège privé (noms),
// étymologie germanique, loi SRU et taux de logements sociaux (jugement), chiffres du climat (absents), temple protestant (détails
// sur des personnes), emplacement du parc des Sœurs et de la mairie dans un quartier (absent de l’extrait).
// Voisines : Villeneuve-le-Roi, Athis-Mons et Vigneux-sur-Seine (« Les communes limitrophes sont… », extrait).
// Photos : quatre inédites pour la ville (quai de la Baronnie, tour du château sous l’angle « - 1 », mairie, kiosque du parc des Sœurs) ;
// chateau-tour.jpg est un fichier Commons distinct de tour-du-chatel-quai.jpg (fourmis) et de quai-magne.jpg (cafards). La gare du RER C
// (cafards) est reprise faute d’autre photo du secteur de la voie ferrée, avec un texte alternatif réécrit.
const GEO = geo('94001', 'Ablon-sur-Seine')
const WIKI = wiki('Ablon-sur-Seine', 'rive gauche, communes limitrophes, écluse, logement en 2019, gare, histoire, chatel')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Maisons de quai tournées vers la Seine, petits immeubles serrés sur 1,14 km², jardins clos de murs et voie ferrée en lisière : à Ablon-sur-Seine, une souris trouve vite son chemin d’une parcelle à l’autre. Nous localisons son nid, plaçons pièges et boîtiers cadenassés, puis obturons les trous de 6 mm par lesquels elle entre.',
  societe: {
    titre: 'Société de dératisation à Ablon-sur-Seine (94480) : un bourg de bord de Seine à protéger des souris',
    paras: [
      'Avec **5 988 habitants** répartis sur **1,14 km²** (Insee), Ablon-sur-Seine est un territoire compact posé sur la **rive gauche de la Seine**. Selon Wikipédia, le fleuve la sépare au sud de l’Essonne, qu’elle touche aussi à l’ouest par Athis-Mons. Son histoire est liée à l’eau : cultures sur des sols limoneux, commerce par le fleuve, puis vocation résidentielle. Aujourd’hui, la commune mêle **pavillons**, maisons de quai et petits **immeubles**, tous à quelques rues les uns des autres.',
      'Cette proximité compte, car la souris grise voyage par les mitoyennetés. Un vide de **6 mm** au bas d’une porte de cave lui ouvre l’accès (université de Californie), et elle ne cherche pas de point d’eau : sa nourriture lui en fournit assez. Elle reste fidèle à un petit territoire, d’ordinaire dans un rayon de **9 mètres** autour du nid. Notre **société de dératisation** commence donc chaque traitement par ce rayon-là, à la lampe, avant de poser le moindre piège.',
      'Depuis notre dépôt de **Saint-Maurice**, nos intervenants **Certibiocide** rallient Ablon-sur-Seine du lundi au dimanche, en fin de journée comme le samedi, pour tout traitement contre les rongeurs. Pour des rats sur les quais ou dans un jardin en bord d’eau, la page [dératisation à Ablon-sur-Seine](/deratisation/ablon-sur-seine) détaille notre méthode. Pour les insectes, voyez [cafards à Ablon-sur-Seine](/cafards/ablon-sur-seine) ou [puces à Ablon-sur-Seine](/puces/ablon-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '5 245 hab/km²', texte: 'selon le recensement de l’Insee : sur un territoire aussi resserré, caves, murs mitoyens et jardins contigus forment un réseau continu pour un rongeur.', source: GEO },
    { valeur: '65,5 %', texte: 'des logements ablonais étaient des appartements en 2019, contre 32,9 % de maisons (Wikipédia) : deux façons d’héberger une souris, la cage d’escalier d’un côté, le sous-sol et le jardin de l’autre.', source: WIKI },
    { valeur: '62,4 %', texte: 'des habitants sont propriétaires de leur logement, selon Wikipédia : en maison individuelle, la décision du traitement et le rebouchage des entrées leur reviennent.', source: WIKI },
    { valeur: '18 à 21 jours', texte: 'de gestation suffisent à une souris, qui peut enchaîner 5 à 10 portées par an (université de Californie) : une cave ablonaise colonisée en novembre grouille dès le printemps.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Ablon-sur-Seine : des quais à la gare, cinq coins de la commune passés en revue',
    intro: 'Ablon-sur-Seine tient dans un mouchoir de poche, mais ses paysages changent d’une rue à l’autre. Pour une souris, cinq lieux racontent la commune : les **berges** du quai de la Baronnie, le vieux **chatel** du quai Magne, la **mairie**, le **parc des Sœurs** et le secteur de la **gare**, le long de la voie ferrée.',
    zones: [
      {
        nom: 'Le quai de la Baronnie et les berges plantées',
        texte: 'Ici, la Seine coule derrière un rideau d’arbres, et les maisons regardent le fleuve. Les rives boisées abritent toute une petite faune, et les jardins qui descendent vers l’eau prolongent cette végétation jusqu’aux façades. Quand l’automne rafraîchit l’air humide du fleuve, la souris quitte les herbes pour un garage ou une cave. Sur ces maisons de quai, nous vérifions les soupiraux, les grilles d’aération basses et les arrivées de réseaux côté jardin.',
        photo: photoVille('ablon-sur-seine', 'quai-baronnie.jpg', 'La Seine et ses berges arborées près du quai de la Baronnie à Ablon-sur-Seine', 'La **Seine au quai de la Baronnie** : derrière les arbres des berges, les jardins mènent tout droit aux caves des maisons riveraines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fleuve_Seine_pr%C3%A8s_Quai_Baronnie_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Le quai Magne et la tour du chatel',
        texte: 'Face au fleuve, la **tour du chatel d’Ablon** domine le quai Magne, accolée à une vaste demeure : c’est un reste du castel bâti en **1348**, remanié au fil des siècles (Wikipédia). Autrefois, le hameau se réduisait à une trentaine de feux alignés le long de la rive gauche. Dans les constructions anciennes du bord de Seine, murs et caves vieillissent, et les joints de pierre se creusent. Une souris y loge sans peine ; le rebouchage doit respecter ces maçonneries, au mortier plutôt qu’à la mousse.',
        photo: photoVille('ablon-sur-seine', 'chateau-tour.jpg', 'La tour du chatel d’Ablon face à la Seine', 'La **tour du chatel d’Ablon**, au bord de la Seine : dans les vieilles maçonneries du quai, chaque joint creusé peut devenir une entrée pour les souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Ablon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'La mairie et les rues résidentielles',
        texte: 'Wikipédia présente Ablon-sur-Seine comme une commune traditionnellement **résidentielle**. Les bâtiments publics, comme la **mairie**, côtoient des rues de maisons et de petits immeubles. En immeuble, la souris emprunte colonnes montantes et conduits techniques ; en maison, elle remonte du sous-sol. Les locaux d’archives, les salles de réunion et les cuisines d’un bâtiment collectif lui offrent papier, miettes et tranquillité le soir. Pour ce genre de bâtiment, le traitement se programme hors des heures d’ouverture au public.',
        photo: photoVille('ablon-sur-seine', 'mairie.jpg', 'La mairie d’Ablon-sur-Seine', 'La **mairie d’Ablon-sur-Seine** : bâtiments publics et immeubles de la commune partagent les mêmes points faibles, gaines, locaux de rangement et faux plafonds.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_2.jpg'),
      },
      {
        nom: 'Le parc des Sœurs et les jardins clos',
        texte: 'Dans le **parc des Sœurs**, un petit pavillon de pierre à arcs brisés disparaît sous la végétation. Grands arbres, massifs, lierre et vieux murs : c’est un décor où une souris trouve graines, abris et matériaux pour son nid. Les jardins privés clos de murs de pierre offrent les mêmes recoins. Tas de bois, composteurs et abris à outils deviennent des relais vers la maison si rien ne les en sépare.',
        photo: photoVille('ablon-sur-seine', 'kiosque-parc-soeurs.jpg', 'Petit pavillon de pierre à arcs brisés envahi par la végétation, parc des Sœurs à Ablon-sur-Seine', 'Le **kiosque du parc des Sœurs** envahi par le lierre : végétation dense et vieilles pierres composent un abri idéal pour les petits rongeurs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kiosque_Parc_S%C5%93urs_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'La gare du RER C et la voie ferrée',
        texte: 'Les trains du RER C marquent l’arrêt à la **gare d’Ablon**, rappelle Wikipédia. Le long des rails, talus herbeux et ballast composent une bande de verdure sauvage. Les maisons et immeubles qui la bordent reçoivent les souris chassées par le débroussaillage ou par le froid. Côté voie ferrée, nous regardons en priorité les clôtures doublées de haies, les remises en fond de parcelle et les grilles des vides sanitaires.',
        photo: photoVille('ablon-sur-seine', 'gare-rer-c.jpg', 'Bâtiment voyageurs de la gare d’Ablon, desservie par le RER C', 'La **gare d’Ablon** : les talus de la voie ferrée forment un couloir de verdure d’où les souris gagnent les jardins voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Ablon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_4.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Ablon-sur-Seine : ce qui la trahit, en quatre photos commentées',
    intro: 'La souris grise vit à contretemps : elle s’active surtout entre le crépuscule et l’aube, d’après l’université du Nebraska. Dans une maison de quai comme dans un appartement près de la gare, on la repère donc à ses dégâts plus qu’à sa silhouette. Comparez vos indices avec ces photos ; en cas de doute, une image envoyée sur WhatsApp nous permet de trancher.',
    items: [
      {
        nom: 'La souris grise (Mus musculus)',
        texte: 'Petite et grise-brune, elle mesure entre **13 et 18 cm** en comptant sa queue, qui fait à elle seule **7,5 à 10 cm** de long (université de Californie). Son poids : **11 à 30 g** (Wikipédia). Elle grimpe, se faufile par **6 mm** et saute à près de **25 cm** (université du Nebraska). Face à un jeune rat, regardez la tête, plus lourde chez lui, et les pattes, plus épaisses : notre page [rat ou souris, les différences](/blog/rat-ou-souris-comment-reconnaitre) aide à faire le tri.',
        photo: { ...PH_SOURIS, legende: 'La **souris grise**, celle qui se glisse le long des plinthes d’une maison ablonaise ou dans la cave d’un petit immeuble.' },
      },
      {
        nom: 'Les crottes, en traînées le long des murs',
        texte: 'Sombres, allongées comme un grain de riz, longues de **3 à 6 mm** : chaque animal en sème de **50 à 75** par jour, compte l’université du Nebraska. Elles jalonnent ses trajets, au pied des cloisons, sur le haut des placards, dans les tiroirs. Pas de balai : la souris fait partie des rongeurs réservoirs de **leptospirose** pour Santé publique France, et l’université de Californie signale aussi des cas de **salmonellose** et de **chorioméningite lymphocytaire**. Notre guide [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre) aide à les distinguer.',
        photo: { ...PH_CROTTES, legende: 'Quelques déjections posées près de petites pièces jaunes : chez un Ablonais, elles se cachent sous l’évier, dans la cave ou sur l’étagère du garage.' },
      },
      {
        nom: 'Le placard pillé et le nid de fibres',
        texte: 'Gâteaux secs grignotés, farine qui fuit d’un sachet troué, papier mâché en petits morceaux, et cette **odeur musquée** caractéristique au fond d’un meuble fermé : la souris a trouvé une réserve. Elle construit son nid avec ce qu’elle déchiquette, journaux, isolant, chiffons, dans un endroit sombre et chaud : derrière le frigo, sous la baignoire, au creux d’un carton remisé ([souris dans la cuisine, les bons gestes](/blog/souris-dans-la-cuisine-que-faire)).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au fond d’un placard**, le long d’une cloison : dans une cuisine d’Ablon, nous inspectons aussi le dessous de l’évier et le socle des meubles.' },
      },
      {
        nom: 'Les fentes et interstices, ses entrées',
        texte: 'Dans les vieilles maisons de quai, l’entrée peut être un joint de pierre creusé ; dans un immeuble, le jour autour d’une canalisation ; en pavillon, la grille du vide sanitaire. Toute ouverture d’au moins **6 mm** compte. L’université du Nebraska conseille de les fermer au **treillis de cuivre**, à la **laine d’inox**, au **grillage de 6 mm** ou au **mortier** ([toutes les entrées possibles](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris dans une fente** entre une pierre et un mur : les maçonneries anciennes du bord de Seine en offrent plus d’une.' },
      },
    ],
  },
  local: {
    titre: 'Ablon-sur-Seine côté souris : la Seine, les caves, l’hiver et les jardins',
    paras: [
      'Ablon vit avec la Seine depuis toujours. L’écluse de la **Saussaie des Gobelins**, avec ses deux sas latéraux, son barrage central et sa passerelle, rythme le fleuve, et des armes de l’âge du bronze ont même été remontées lors d’un dragage en **1863** (Wikipédia). Ce voisinage de l’eau attire surtout le surmulot, qui aime les berges ; la souris grise, elle, se moque de l’eau mais profite des jardins humides et verdoyants qui bordent les quais. Pour un rat, voyez la [dératisation à Ablon-sur-Seine](/deratisation/ablon-sur-seine).',
      'Le climat de la commune est classé océanique altéré par Météo-France, avec un hiver froid (Wikipédia). Or la souris supporte mal la vie dehors : moins d’une année de vie à l’extérieur, deux à trois ans sous un toit (Wikipédia). Chaque automne, elle cherche donc une cave, un garage ou un doublage de cloison. Une fois installée au chaud, elle se reproduit toute l’année, et ses petits sont mûrs pour procréer à **5 ou 6 semaines**, selon l’université de Californie. Un traitement lancé dès les premières crottes coûte moins cher qu’une colonie installée.',
      'Le parc de logements ablonais est mixte : un tiers de maisons, deux tiers d’appartements en 2019, et près de **9 logements sur 10** occupés comme résidence principale, avec **8,8 %** de logements vacants (Wikipédia). Un logement vide est un refuge parfait : personne ne voit les crottes, personne ne dérange le nid, et les souris essaiment ensuite chez les voisins. Si un appartement inoccupé jouxte le vôtre, signalez-le au syndic ou au propriétaire.',
      'Enfin, la commune est petite et ses équipements sont proches les uns des autres : deux écoles maternelles et une école élémentaire publiques, un collège, un stade et un gymnase (Wikipédia). Cantines, offices et vestiaires sont des lieux où une souris trouve de quoi se nourrir. Dans un établissement qui accueille des enfants, nous privilégions les pièges mécaniques et les postes fermés à clé, posés hors de portée, et réalisons le traitement en dehors des heures de présence.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Ablon-sur-Seine (94480) : quatre étapes, du constat au rebouchage',
    etapes: [
      { t: 'Le constat à distance', x: 'Vous nous montrez les indices en photo par WhatsApp, ou vous les décrivez au **07 68 07 72 19** : souris ou rat, nous tranchons et proposons le traitement adapté. Vous connaissez le prix avant notre arrivée : **dès 120 € TTC** pour un appartement ; pour une maison de quai, un commerce ou une copropriété, le devis est gratuit ([grille de prix](/tarifs/deratisation)).' },
      { t: 'L’inspection du rayon de 9 mètres', x: 'Nous partons du lieu où la souris a été vue et inspectons tout autour : meubles de cuisine, doublages, cave, garage, remise. Puis nous faisons le tour du bâtiment pour relever chaque fente de 6 mm ou plus, des soupiraux aux joints des murs anciens.' },
      { t: 'Le piégeage ciblé', x: 'Les pièges, mécaniques ou connectés, sont disposés en binôme le long des murs, à 3 mètres d’intervalle maximum (université de Californie). Nous ajoutons si besoin des plaques engluées sur les passages et des **postes d’appâtage cadenassés**, chargés d’un produit biocide professionnel. Sans raticide, le [piège multicapture Ekomille](/services/deratisation-ecologique) reste possible.' },
      { t: 'Le bouchage et la vérification', x: 'Captures terminées, chaque trou est fermé au matériau adapté : mortier pour la pierre, treillis ou laine d’inox autour des tuyaux, grillage fin sur les grilles. Nous revenons ensuite contrôler l’absence d’activité ; un second passage est programmé si besoin. Le traitement bénéficie d’une **garantie d’un an**, attestation écrite à l’appui.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Ablon-sur-Seine (94480) : cinq scènes de la vie ablonaise',
    cas: [
      { t: 'La maison de quai et sa cave humide', x: 'Grattements le soir sous le plancher, crottes dans la cave à côté des bocaux : la souris est entrée par un soupirail ou un joint creusé et vit dans les vieilles caisses. Nous piégeons la cave et la cuisine, puis colmatons les maçonneries au mortier et posons un grillage fin aux ouvertures d’aération.' },
      { t: 'Le petit immeuble près de la gare', x: 'Une souris apparaît dans une cuisine au deuxième étage : elle est montée par la colonne d’eau ou la gaine électrique depuis la cave. Le logement est piégé, les jours autour des tuyaux sont comblés, et un compte rendu part chez le syndic : c’est lui qui doit commander le traitement de la cave.' },
      { t: 'Le pavillon avec jardin clos de murs', x: 'Tas de bois contre la façade, mangeoire à oiseaux, composteur ouvert : le jardin nourrit la souris, la maison l’héberge. Nous posons des pièges au garage et à la cuisine, conseillons d’éloigner bois et graines des murs, et fermons la grille du vide sanitaire.' },
      { t: 'Le logement resté vide quelques mois', x: 'Au retour, crottes partout, matelas grignoté, odeur forte : en l’absence d’occupant, la colonie s’est développée. Avant toute chose, les crottes se nettoient sans balai ni aspirateur. Puis piégeage complet, postes sécurisés si l’infestation est forte, et vérification des logements mitoyens.' },
      { t: 'La cantine ou la salle municipale', x: 'Paquets entamés dans l’office, crottes près des fours : un lieu qui reçoit du public ne peut pas attendre. Nous intervenons en dehors des heures d’ouverture avec des dispositifs fermés, numérotés et consignés dans un registre, et remettons une attestation pour le gestionnaire.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Ablon-sur-Seine : qui doit payer, du propriétaire au syndic ?',
    paras: [
      'Les souris étaient déjà là quand vous avez emménagé ? Appuyez-vous sur l’article 6 de la loi de 1989 relative aux rapports locatifs (6 juillet) : un propriétaire ne peut remettre les clés d’un bien envahi de nuisibles ou de parasites. La fiche logement décent de service-public.fr va dans le même sens. Écrivez au propriétaire en joignant des photos datées et demandez-lui de faire intervenir un professionnel.',
      'En copropriété, la cave, le local poubelles et les gaines sont des espaces partagés : le syndic décide de leur dératisation, que service-public.fr rattache aux charges récupérables sur le locataire. Traiter votre appartement sans la cave revient à repeindre un mur humide sans chercher la fuite. Prévenez le syndic, et vos voisins si possible.',
      'À Ablon-sur-Seine, plus de six habitants sur dix sont propriétaires de leur logement (Wikipédia). Pour eux, la décision et la facture sont personnelles ; notre attestation récapitule les entrées trouvées et les pièces traitées, utile en cas de vente. Les détails juridiques figurent dans notre dossier [location, copropriété : à qui revient la facture des nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Que coûte le traitement d’un logement ablonais envahi par les souris ?', a: '**Dès 120 € TTC** pour un appartement, annoncé avant le déplacement. Pour une maison de quai avec cave, un commerce ou une copropriété, nous chiffrons sur devis gratuit, après photos ou visite ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Intervenez-vous en urgence à Ablon le soir ou le week-end ?', a: 'Oui, 7j/7, soirées et week-ends inclus. Une souris dans la chambre d’un enfant, des fils rongés derrière un appareil, une cantine à préparer : décrivez la situation par téléphone ou envoyez une photo, nous fixons un horaire et un prix depuis Saint-Maurice.' },
    { q: 'Ma maison de quai a une cave ancienne : comment les souris y entrent-elles ?', a: 'Par les joints de pierre creusés, les soupiraux sans grillage, une porte de cave mal ajustée ou un tuyau qui traverse le mur. Six millimètres lui ouvrent le passage. Lampe en main, nous longeons chaque mur de la cave, puis colmatons au mortier et posons un grillage fin sur les ouvertures d’aération.' },
    { q: 'Les souris viennent-elles de la Seine ou des berges ?', a: 'La souris grise ne boit pour ainsi dire pas : l’humidité de ses repas couvre ses besoins, explique l’université de Californie. Les berges plantées l’abritent l’été, mais ce sont les jardins et les maisons qu’elle cherche à l’automne. Le rongeur qui creuse dans les rives est plutôt le surmulot : voyez la [dératisation à Ablon-sur-Seine](/deratisation/ablon-sur-seine).' },
    { q: 'J’habite un appartement près de la gare d’Ablon : d’où vient la souris ?', a: 'D’ordinaire de la cave ou du local poubelles, par les colonnes d’eau et les gaines électriques. Elle peut aussi venir des talus de la voie ferrée vers les rez-de-chaussée. Prévenez le syndic, rangez vos provisions dans des boîtes fermées et ne bouchez rien avant notre passage : nous devons voir le chemin.' },
    { q: 'Les murs de pierre de mon jardin attirent-ils les souris ?', a: 'Un vieux mur aux joints ouverts, couvert de lierre, offre des cachettes. Cela ne pose pas de problème tant que la souris reste dehors. Le risque commence quand le mur touche la maison ou le garage : dégagez le pied de façade, coupez la végétation contre les murs et vérifiez les grilles d’aération basses.' },
    { q: 'Le logement voisin est vide depuis longtemps : peut-il héberger les souris ?', a: 'Oui, un logement inoccupé est un refuge sans dérangement. Les souris y prolifèrent puis passent chez les voisins par les cloisons et les gaines. Signalez-le au syndic ou au propriétaire du logement vide ; traiter les deux appartements le même jour évite le jeu de ping-pong entre logements.' },
    { q: 'Que faire si des souris apparaissent dans la cantine ou l’école de mon enfant ?', a: 'Prévenez la direction ou la mairie, qui gère les locaux. Le règlement (CE) 852/2004 impose une lutte contre les nuisibles dans toute activité alimentaire. Pour un établissement, nous posons des dispositifs fermés, hors de portée des enfants, en dehors des heures de classe, et remettons une attestation.' },
    { q: 'J’ai un abri de jardin près du parc des Sœurs : comment éviter les souris ?', a: 'Rangez graines, croquettes et semences dans des contenants métalliques fermés, surélevez les sacs et bouchez les fentes au grillage à mailles de 6 mm. La paille de fer n’est pas une bonne idée : elle rouille vite dans l’air humide du bord de Seine. Si un nid est déjà là, nous posons des pièges protégés.' },
    { q: 'Je loue ma maison en location saisonnière : comment gérer une souris entre deux voyageurs ?', a: 'Agissez vite, car un commentaire négatif coûte cher. Nettoyez les crottes selon les règles d’hygiène, appelez-nous pour un piégeage discret et faites reboucher les entrées. Notre article sur [une souris dans un logement Airbnb](/blog/souris-airbnb-saint-maur-des-fosses) raconte un cas réel et les bons réflexes.' },
    { q: 'Comment reconnaître une crotte de souris d’une crotte de rat ?', a: 'Par la taille : 3 à 6 mm pour la souris, en forme de grain de riz, bien plus pour le rat. La souris en dépose 50 à 75 par jour, en traînées le long de ses passages (université du Nebraska). Photographiez-les près d’une pièce : la comparaison saute aux yeux.' },
    { q: 'Les souris sont-elles dangereuses pour la santé ?', a: 'Elles peuvent l’être. Santé publique France l’inscrit dans la liste des rongeurs qui entretiennent la leptospirose ; l’université de Californie mentionne en plus deux infections, salmonellose et chorioméningite lymphocytaire. D’où l’intérêt de ne pas toucher les crottes à mains nues ([leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Comment nettoyer les crottes de souris sans se mettre en danger ?', a: 'La marche à suivre des CDC américains : une demi-heure de fenêtres ouvertes, des gants, puis de la Javel diluée (une dose pour neuf doses d’eau) pulvérisée sur les crottes. Cinq minutes plus tard, on essuie au papier, qu’on enferme dans un sac. L’aspirateur et le balai sont proscrits.' },
    { q: 'Les souris mettent-elles en péril le circuit électrique d’une vieille maison ?', a: 'Oui : leurs incisives entament l’isolant des fils, et l’université de Californie y voit une cause possible d’incendie. Dans les combles, les caves et derrière l’électroménager, nous repérons ces dégâts pendant l’inspection et vous signalons ceux qu’un électricien doit vérifier.' },
    { q: 'J’entends gratter dans la cloison : que faire en attendant votre venue ?', a: 'Notez les heures et l’endroit, retirez toute nourriture accessible et ne percez pas la cloison. Nocturne, la souris quitte son abri à de multiples reprises, quarante fois par jour au plus d’après l’université du Nebraska. Nous repérerons ses trous de sortie et y posterons les pièges (lire aussi [une souris derrière le placo](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Puis-je relâcher une souris attrapée vivante au bord de la Seine ?', a: 'Ce n’est pas conseillé : lâchée à 800 mètres environ, une souris est capable de rentrer chez elle, selon l’université de Californie. Or tout Ablon-sur-Seine tient dans ce rayon. Sans colmatage des entrées, elle ou une autre reviendra.' },
    { q: 'Un boîtier à ultrasons branché dans la cuisine peut-il remplacer un traitement ?', a: 'Non : l’université de Californie juge leur efficacité très limitée ([notre article sur les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)). Ils n’éliminent ni le nid ni les petits, et ne bouchent aucune entrée. Trouver le nid, piéger, puis boucher : rien d’autre ne tient sur la durée.' },
    { q: 'Sous quel délai peut-on espérer se débarrasser des souris à Ablon ?', a: 'Les pièges prennent en général dès les nuits qui suivent ; un appât sous boîtier demande quelques jours, d’après l’université de Californie. Notre contrôle confirme ensuite que plus rien ne bouge, et un second passage complète le traitement si besoin. Les trous bouchés, les souris extérieures restent à la porte.' },
    { q: 'Travaillez-vous aussi dans les communes voisines d’Ablon-sur-Seine ?', a: 'Oui, dans les trois communes limitrophes : [Villeneuve-le-Roi](/souris/villeneuve-le-roi), [Athis-Mons](/souris/athis-mons) et, sur l’autre rive, [Vigneux-sur-Seine](/souris/vigneux-sur-seine), ainsi que dans tout le [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Votre traitement est-il garanti, et comment obtenir un devis ?', a: 'Oui, **douze mois** pour les pièces traitées : un retour des souris, et nous revenons sans discuter. Le devis est offert, sur photo WhatsApp comme au **07 68 07 72 19**. Un véhicule banalisé est possible sur demande, pour une intervention discrète dans une commune à taille humaine.' },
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
      titre: 'Souris à Ablon-sur-Seine (94480) : 7 points à retenir',
      points: [
        '**Dès 120 € TTC** pour un appartement ablonais ; maison, commerce ou copropriété sur devis gratuit ([nos tarifs](/tarifs/deratisation)).',
        '**Maisons de quai** : caves, soupiraux et joints de pierre sont les entrées à contrôler.',
        '**Petits immeubles** : la souris monte de la cave par les gaines et les colonnes d’eau.',
        '**6 mm** : la taille d’un trou suffisant, refermé après les captures.',
        '**Logement vide à côté ?** C’est un refuge à signaler au syndic ou au propriétaire.',
        '**Pièges, plaques engluées, postes cadenassés** ou piège multicapture sans raticide.',
        '**Ouvert 7j/7** : techniciens Certibiocide, traitement garanti un an, attestation remise à chaque client.',
      ],
    },
    barometre: 'Taille, poids, portées, crottes, rayon d’action : les données chiffrées de cette page viennent de sources publiques identifiées (universités de Californie et du Nebraska, CDC, Santé publique France, Insee, Wikipédia). Toutes nos méthodes : [souris, notre service en Île-de-France](/services/souris).',
    interventionNote: 'Un cas réel détaillé pas à pas : [souris capturée à la plaque engluée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Pour un piège de surveillance bien placé : [où installer un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Comment nous traitons les souris à Ablon-sur-Seine : cinq outils complémentaires',
      intro: 'Une vieille cave du bord de Seine, un deux-pièces près de la gare et un abri de jardin n’appellent pas les mêmes moyens. Pour l’élimination des souris à Ablon, nous piochons dans cette boîte à outils.',
      items: [
        { t: 'Les pièges mécaniques ou connectés', x: 'Placés en binôme le long des murs, jamais espacés de plus de 3 mètres. Les versions connectées signalent chaque capture : pratique pour une cave ou une maison secondaire qu’on visite peu.' },
        { t: 'Les plaques engluées', x: 'Posées sur les trajets, au ras des plinthes, et relevées à chaque passage du technicien. Réservées aux recoins hors d’atteinte des petits et des animaux.' },
        { t: 'Les postes d’appâtage cadenassés', x: 'Boîtiers fermés à clé avec un produit biocide réservé aux professionnels, installés par un technicien **Certibiocide**. Effet en plusieurs jours. Utiles en cave et en local poubelles.' },
        { t: 'Le piège multicapture, sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) enferme les rongeurs l’un après l’autre sans aucune substance : adapté aux jardins potagers, aux écoles et aux foyers avec animaux.' },
        { t: 'Le rebouchage des entrées', x: 'Mortier sur la pierre, cuivre tressé ou laine d’inox autour des tuyaux, grillage de 6 mm sur les aérations (matériaux cités par l’université du Nebraska) : la barrière qui fait durer le traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de dératisation à Ablon-sur-Seine : six engagements',
      items: [
        { t: 'Un prix clair', x: 'Chiffré à distance : un appartement dès 120 € TTC, tout autre lieu sur devis offert.' },
        { t: 'Un dératiseur méthodique', x: 'Pas de produit au hasard : le traitement part du nid, des passages et de la nourriture disponible.' },
        { t: 'Des techniciens Certibiocide', x: 'Cette certification conditionne l’usage des biocides réservés aux pros.' },
        { t: 'Le rebouchage systématique', x: 'Chaque entrée repérée est refermée après les captures, sans quoi de nouvelles souris arrivent.' },
        { t: 'Une attestation complète', x: 'Points d’entrée, pièces traitées, dispositifs posés : un document utile pour le syndic, le bailleur ou une vente.' },
        { t: 'Une équipe voisine', x: 'Notre base de Saint-Maurice est dans le même département ; nous roulons tous les jours, en voiture sans logo si vous le souhaitez, urgences comprises.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Ablon-sur-Seine : quoi faire, quoi éviter',
      faire: [
        'Ranger céréales, biscuits, farine et croquettes dans des **boîtes métalliques ou en verre**.',
        'Fermer la **poubelle** et la descendre chaque soir.',
        'Photographier les **crottes** en posant une pièce à côté.',
        'Repérer **les pièces et les horaires** des bruits ou des apparitions.',
        'Libérer l’accès à la **cave**, au garage et au dessous de l’évier.',
      ],
      eviter: [
        'Passer le balai ou l’aspirateur sur des crottes **non désinfectées**.',
        'Boucher les trous **avant** notre passage : ce sont nos fils d’Ariane.',
        'Disperser des **appâts achetés en magasin** à portée des enfants ou des animaux.',
        'Laisser **croquettes et graines** accessibles pendant la nuit.',
        'Brancher un **répulsif électronique** en guise de traitement.',
      ],
      note: 'Pour poser un premier piège de contrôle au bon endroit : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    },
    tarifsIntro: 'Le coût d’un traitement contre les souris à Ablon-sur-Seine dépend du bâtiment (appartement, maison sur cave, boutique, communs d’immeuble), des pièces envahies et du nombre de trous à combler. Un appartement se traite dès 120 € TTC ; le reste fait l’objet d’un devis gratuit.',
    garantie: {
      titre: 'Souris de retour à Ablon-sur-Seine ? Ce que couvre notre garantie',
      paras: [
        'Un retour de souris s’explique presque à chaque fois par une entrée restée ouverte : un joint de cave caché derrière des étagères, une gaine commune, un logement voisin non traité, un soupirail du côté du jardin.',
        'Durant **douze mois**, chaque retour signalé déclenche une visite : nous cherchons la faille, la refermons et renouvelons le traitement sur les lieux prévus au devis. Quand le problème vient des communs, notre compte rendu vous aide à obtenir l’action du syndic ou du propriétaire.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles et copropriétés d’Ablon-sur-Seine : un suivi contre les souris',
      intro: 'Pour un professionnel ou une collectivité, une souris signifie denrées perdues, câbles abîmés et parfois un contrôle sanitaire défavorable. Nous adaptons le dispositif au lieu.',
      items: [
        { t: 'Commerces de bouche et restaurants', x: 'Plan de postes numérotés, cahier de relevés et attestation, conformes aux exigences du règlement 852/2004, avec des visites rideau baissé.' },
        { t: 'Écoles, cantines et équipements sportifs', x: 'Dispositifs fermés hors de portée des enfants, interventions hors des heures d’accueil.' },
        { t: 'Syndics de petites copropriétés', x: 'Cave, local poubelles et gaines traités ensemble, avec un compte rendu par zone.' },
        { t: 'Propriétaires bailleurs', x: 'Traitement entre deux locations, rebouchage et attestation à remettre au nouveau locataire.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éloigner durablement les souris de votre logement ablonais',
      items: [
        { t: 'Les ouvertures', x: 'Inspectez chaque saison soupiraux, grilles, joints de pierre et passages de tuyaux ; rebouchez tout trou de 6 mm ou plus.' },
        { t: 'Les aliments', x: 'Boîtes hermétiques, gamelles rangées le soir, pas de graines pour oiseaux au pied de la maison.' },
        { t: 'Le jardin', x: 'Végétation coupée contre les façades, tas de bois surélevé et écarté des murs, composteur fermé.' },
        { t: 'La cave', x: 'Étagères et bacs fermés plutôt que cartons au sol, et un rangement complet une fois par an.' },
        { t: 'La veille', x: 'Un piège laissé dans la cave ou derrière le réfrigérateur alerte dès le premier retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Ablon-sur-Seine (94480) : un exterminateur à votre écoute 7j/7',
      paras: [
        'Souris dans la chambre d’un enfant, crottes dans l’office d’une cantine, fils électriques rongés dans la cave : face à ces **urgences**, nous réorganisons la tournée, week-end compris, pour démarrer le traitement au plus vite.',
        'Un message WhatsApp avec photo ou un appel au **07 68 07 72 19** suffit pour connaître le tarif et l’heure de passage. Notre exterminateur arrive équipé de pièges, de boîtiers verrouillés et de quoi colmater, et engage l’élimination dès cette première visite.',
      ],
    },
    mairieNote: 'À Ablon-sur-Seine, le premier interlocuteur pour des souris en immeuble reste le gestionnaire, syndic ou bailleur. Si un logement à l’abandon ou une parcelle en friche alimente l’infestation et que son propriétaire ne fait rien, la commune peut être alertée pour raison d’hygiène.',
  },
}
export default fiche
