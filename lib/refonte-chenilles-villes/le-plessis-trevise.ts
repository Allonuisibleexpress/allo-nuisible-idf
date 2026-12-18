// Chenilles processionnaires au Plessis-Trévise : refonte des pages chenilles par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr, dossier maquettes/outils/derat-blocs/dossiers/le-plessis-trevise.txt (Wikipédia :
// commune créée en 1899, plus jeune commune du Val-de-Marne, urbanisée surtout à partir des années 1950, toponymie, domaines du
// Plessis-Saint-Antoine et du Plessis La Lande réunis en 1776, territoire presque entièrement boisé au milieu du XIXe siècle,
// lotissement à partir de 1857, château de La Lande démoli en 1943 et sa grille, château des Tourelles racheté en 1989, mairie
// des années 1930 rénovée en 2008, médiathèque de 1999, collège et dix écoles, logement en 2018 : 32 % de maisons, 67,7 %
// d’appartements, 56,8 % de propriétaires ; Wikipédia, Bois Saint-Martin ; altitude 88 à 111 m et centre-ville aménagé à partir
// de 1984 d’après la page dératisation du dossier), espaces verts OpenStreetMap et photos donnés par
// maquettes/outils/refonte-familles/infos.py, IGN BD Forêt V2 (0 ha de forêt de pins). Saint-Maurice : 9,9 km.
// Limitrophes d’après Wikipédia (dossier) : Pontault-Combault, Noisy-le-Grand (sans page chenilles : non citée), Champigny-sur-Marne,
// Chennevières-sur-Marne, La Queue-en-Brie, Villiers-sur-Marne.
// Écartés : les personnes et organismes cités par Wikipédia (fondateurs, propriétaires, cité d’urgence), le chiffre manquant des
// maisons construites avant 1899, la nature des arbres des parcs (non donnée, sauf ce que montrent les photos).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94059', 'Le Plessis-Trévise')
const WIKI_LPT = wiki('Le Plessis-Trévise', 'toponymie, histoire, lotissement de 1857, Bois Saint-Martin, logement en 2018, transports, écoles, patrimoine')
const WIKI_BSM = wiki('Bois Saint-Martin', 'forêt sur Noisy-le-Grand, Le Plessis-Trévise et Villiers-sur-Marne')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Au milieu du XIXe siècle, le territoire du Plessis-Trévise était presque entièrement boisé ; ses domaines ont été lotis à partir de 1857, et une partie du Bois Saint-Martin s’y trouve encore. Aujourd’hui, parcs, lisières et arbres de jardin offrent aux processionnaires de quoi s’installer. Nous identifions l’espèce, décrochons et détruisons les nids, puis protégeons les troncs, sans pulvérisation.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires au Plessis-Trévise (94420) : une ville née d’un domaine boisé',
    paras: [
      'Le Plessis-Trévise compte **21 112 habitants** sur **4,32 km²**, soit **4 888 habitants au km²** (Insee), sur un plateau situé entre 88 et 111 mètres d’altitude. Wikipédia la présente comme la **plus jeune commune du Val-de-Marne** : elle n’existe administrativement que depuis 1899. Son nom vient d’un vieux mot, « plessis », qui désignait des branchages entrecroisés protégeant un domaine. Le hameau réunissait deux domaines, le **Plessis-Saint-Antoine** et le **Plessis La Lande**, rassemblés en 1776.',
      'Cette histoire compte pour qui s’intéresse aux chenilles. Vers 1850, rapporte Wikipédia, le territoire est presque entièrement boisé et à peine une cinquantaine de personnes y vivent ; à partir de 1857, les grands domaines sont morcelés en lotissements, d’abord pour des Parisiens en quête de verdure. La BD Forêt de l’IGN ne recense pas de forêt de pins au Plessis-Trévise : les nids du pin se forment ici sur des arbres isolés, ceux des jardins, des squares et des résidences. Les papillons, note le Département de la santé des forêts, choisissent justement les silhouettes qui se détachent sur un fond clair : **arbres isolés** et **lisières**.',
      'Notre **société de lutte contre les chenilles processionnaires** est basée à **Saint-Maurice**, à 9,9 kilomètres. Pin ou chêne : ce premier diagnostic décide de la saison, du matériel et du coût du **traitement**, qui commence **dès 89 € TTC** pour un nid accessible ([tout savoir sur notre service](/services/chenilles-processionnaires)). Dans les arbres et les haies des jardins plesséens, nous retirons aussi les [nids de guêpes au Plessis-Trévise](/destruction-nid-guepes/le-plessis-trevise) et les [nids de frelons](/destruction-nid-frelon/le-plessis-trevise).',
    ],
  },
  chiffres: [
    { valeur: '1857', texte: 'le début du lotissement des domaines boisés, selon Wikipédia. Les domaines sont devenus des quartiers de jardins, où un pin ou un chêne isolé peut accueillir une colonie.', source: WIKI_LPT },
    { valeur: '67,7 %', texte: 'des logements étaient des appartements en 2018 (Wikipédia). Dans les résidences, ce sont les syndics et les bailleurs qui décident du retrait des nids sur les arbres communs.', source: WIKI_LPT },
    { valeur: '0 ha', texte: 'de forêt de pins au Plessis-Trévise selon la BD Forêt de l’IGN : la processionnaire du pin se rabat sur des sujets isolés, dans les jardins, les squares et les alignements.', source: IGN_BDFORET },
    { valeur: '40 et 50 mm', texte: 'les tailles maximales des chenilles du pin puis du chêne, d’après l’ARS Île-de-France. Les premières sont brunâtres à taches rougeâtres, les secondes jaunâtres avec une ligne foncée sur le dos.', source: ARS_IDF_DEPLIANT },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires au Plessis-Trévise : des lisières boisées aux squares de quartier, cinq secteurs à inspecter',
    intro: 'Le Plessis-Trévise s’est construit par lotissements successifs, puis autour d’un centre-ville aménagé à partir de 1984. Ses espaces verts portent encore les noms des anciens domaines : forêt régionale du Plessis-Saint-Antoine, parc des Tourelles, parc Saint-Pierre, parc Mansart. Voici les secteurs que nous passons en revue avant un traitement.',
    zones: [
      {
        nom: 'Les lisières boisées : Bois Saint-Martin et Plessis-Saint-Antoine',
        texte: 'Une partie du **Bois Saint-Martin**, forêt partagée avec Noisy-le-Grand et Villiers-sur-Marne, se trouve sur la commune (Wikipédia), et OpenStreetMap y recense la **forêt régionale du Plessis-Saint-Antoine**, qui porte le nom de l’un des deux domaines d’origine. Une route y entre sous de grands arbres. Les maisons qui bordent ces masses boisées sont en première ligne : pour la processionnaire du pin, une lisière au soleil est une cible ; pour celle du chêne, ce sont les poils emportés par le vent qui gagnent les jardins voisins.',
        photo: photoVille('le-plessis-trevise', 'foret-plessis-saint-antoine.jpg', 'Route bordée de grands arbres à l’entrée du Plessis-Saint-Antoine, au Plessis-Trévise', 'Côté **Plessis-Saint-Antoine**, la route plonge sous les arbres : en lisière, les nids se cherchent l’hiver sur les pins, au printemps sur les chênes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:For%C3%AAt_Plessis_Saint_Antoine_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Les anciens domaines : avenue de la Villa-Trévise et grille de La Lande',
        texte: 'Les premiers lotissements ont attiré, dit Wikipédia, une population parisienne qui faisait construire des **villas spacieuses**. Du **château de La Lande**, endommagé en 1870 puis démoli en 1943, il reste la grille d’entrée en fer forgé, visible entre deux maisons. Le long de l’**avenue de la Villa-Trévise**, haies, murets et un grand **cèdre** dominent les grilles. Un tel arbre peut porter des nids du pin, en dernier recours selon le Département de la santé des forêts ; à cette hauteur, leur traitement se fait à la perche télescopique, voire à la nacelle.',
        photo: photoVille('le-plessis-trevise', 'avenue-villa-trevise.jpg', 'Grilles, haies et murets dominés par un grand cèdre, avenue de la Villa-Trévise au Plessis-Trévise', 'L’**avenue de la Villa-Trévise** et son grand cèdre : un hôte possible de la processionnaire du pin, dont les nids se comptent en décembre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Villa_Tr%C3%A9vise_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Le château et le parc des Tourelles',
        texte: 'Maison bourgeoise de style néogothique, le **château des Tourelles** doit son nom à ses deux tourelles en poivrière. La ville l’a racheté en 1989 pour en faire un lieu d’exposition permanente, qui abrite aussi des ateliers d’artistes. Son parc mêle massifs fleuris, pelouse et grands arbres. Comme tout espace vert communal, il relève de la commune : un nid qui y apparaît se signale à la mairie. Pour les visiteurs, une règle simple de janvier à juillet : pas de pique-nique sous un arbre garni de soie.',
        photo: photoVille('le-plessis-trevise', 'parc-des-tourelles-2.jpg', 'Pelouse, massifs en fleurs et grands arbres dans le parc des Tourelles, au Plessis-Trévise', 'Le **parc des Tourelles**, ses massifs et ses grands arbres : un nid repéré dans ce parc communal se signale à la mairie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Tourelles_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_5.jpg'),
      },
      {
        nom: 'Le centre-ville : avenue Ardouin, marché couvert et résidences',
        texte: 'Aménagé à partir de 1984, le cœur de ville rassemble résidences, commerces et équipements autour de l’**avenue Ardouin**. La **halle du marché couvert** et sa place pavée font face à la **médiathèque**, inaugurée en 1999 ; la **mairie**, installée dans un bâtiment des années 1930, a été rénovée et agrandie en 2008. Ici, les arbres poussent dans les espaces verts des immeubles et sur les places : en 2018, **67,7 %** des logements de la ville étaient des appartements. Un nid dans un arbre commun relève du syndic ou du bailleur.',
        photo: photoVille('le-plessis-trevise', 'marche-couvert.jpg', 'Halle en bois rouge du marché couvert, place pavée et fontaine, au Plessis-Trévise', 'La **halle du marché couvert** et sa place : autour, les arbres des résidences dépendent des syndics, qui commandent le retrait des nids.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_Couvert_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Les squares et parcs de quartier : place Challoy, parc Mansart, parc de Burladingen',
        texte: 'Entre les rues de pavillons, de petits espaces verts ponctuent la ville. À la **place Challoy**, une pelouse fleurie s’étend sous des **pins**, face aux maisons ; le **parc Mansart** associe conifères et feuillus le long d’une allée en courbe ; le **parc de Burladingen** aligne pelouses et arbres isolés. Un pin au milieu d’une pelouse ouverte est le type d’arbre que la processionnaire du pin préfère. À la fin de l’hiver, ses chenilles descendent s’enfouir dans une terre meuble et chaude : un massif, une bordure, un bac à sable.',
        photo: photoVille('le-plessis-trevise', 'place-challoy.jpg', 'Espace vert de la place Challoy au Plessis-Trévise : pelouse fleurie et pins devant des pavillons', 'Les **pins de la place Challoy** : des arbres bien exposés au-dessus d’une pelouse, à examiner chaque hiver pour y repérer les nids.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Espace_Vert_Place_Challoy_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires au Plessis-Trévise : deux espèces, deux arbres, quatre photos pour les reconnaître',
    intro: 'Au Plessis-Trévise, un pin de square et un chêne de lisière n’abritent pas la même chenille. Regardez l’arbre avant l’insecte, puis la place du nid : au bout des rameaux ou contre l’écorce. Pour écarter un autre nuisible, notre [aide à l’identification](/identifier-nuisible) est à votre disposition.',
    items: [
      {
        nom: 'Le train de chenilles du pin au ras du sol',
        texte: 'Les chenilles processionnaires mesurent de 2 à 4 cm, indique la Ville de Paris, et avancent en file, d’où leur nom. Leur descente a lieu en mars-avril en général : la colonie cherche un sol chaud et meuble pour s’enterrer de quelques centimètres. La chrysalide peut même y rester un an de plus si le développement a été long (Département de la santé des forêts).',
        photo: { ...PH_PROCESSION, legende: 'Un **train de chenilles du pin** : au Plessis-Trévise, il traverse une allée de pavillon ou la pelouse d’un square à la fin de l’hiver.' },
      },
      {
        nom: 'Le refuge d’hiver des chenilles du pin',
        texte: 'Les papillons volent de fin juin à mi-août ; les œufs éclosent 30 à 45 jours après la ponte, et la colonie traverse cinq mues (Wikipédia). Dès les premiers froids de novembre, elle tisse son nid de soie blanche au bout des branches les mieux exposées. Six semaines environ après l’éclosion, au troisième stade, les chenilles portent déjà leurs poils urticants.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver de processionnaire du pin** : sur les pins des squares plesséens, ces boules blanches se voient de loin en décembre.' },
      },
      {
        nom: 'La plaque soyeuse du chêne et ses occupantes',
        texte: 'La processionnaire du chêne se nourrit exclusivement de chêne. Ses chenilles vivent en colonies de plusieurs **centaines**, dans un nid collé à l’écorce du tronc ou des grosses branches (Wikipédia) ; au dernier stade, elles mesurent de 25 à 35 mm et prennent une teinte gris argenté. Microscopiques, environ 200 microns, leurs poils se réunissent en bouquets urticants.',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne sur leur nid** : en lisière du Bois Saint-Martin ou dans un grand jardin, c’est d’avril à juillet qu’on les guette.' },
      },
      {
        nom: 'Le cortège du chêne en marche sur l’écorce',
        texte: 'Les premières processions du chêne se montrent entre mai et mi-juillet ; elles sont rares au sol, observe la Ville de Paris, et le risque vient surtout du vent et des nids. Pas d’enfouissement pour elles : elles se transforment dans le nid au mois de juin, et le papillon s’envole en juillet. Les populations peuvent pulluler quatre ou cinq ans de suite (Wikipédia).',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **procession du chêne sur un tronc** : près des bois du Plessis-Trévise, ses poils voyagent avec le vent bien au-delà de l’arbre.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires au Plessis-Trévise : saisons, écoliers, voyageurs du RER et promeneurs de chiens',
    paras: [
      'Voici le calendrier de l’ARS Île-de-France appliqué au Plessis-Trévise. **Novembre** : la colonie du pin achève son nid d’hiver. **Janvier à mai** : période à risque sous les pins, avec des processions au sol entre février et avril. **Avril à juillet** : au tour des chênes. **Été** : les papillons du pin s’accouplent et pondent, une femelle pouvant parcourir quelques kilomètres pour trouver un arbre. Notre traitement suit le même fil : échenillage des pins l’hiver, colliers avant la descente, chênes traités à la belle saison, phéromones posées en août.',
      'La commune compte cinq écoles maternelles, cinq écoles élémentaires et le **collège Albert-Camus** (Wikipédia). Pour le ministère de la Santé, la cour d’école compte parmi les lieux où la destruction des nids peut être rendue obligatoire si l’impact sanitaire est manifeste. Dans une école publique, c’est la commune qui agit ; dans un établissement privé, la direction fait appel à une entreprise spécialisée. Aux enfants, on apprend à ne jamais toucher une chenille, un nid ou un cocon, même mort.',
      'Des lignes de bus relient la ville à la gare de Villiers-sur-Marne - Le Plessis-Trévise, sur le RER E (Wikipédia). Sur le trajet à pied jusqu’à l’arrêt, mieux vaut ne pas s’arrêter sous un arbre garni de soie au printemps : selon Santé.fr, les soies agissent même sans contact direct, portées par le vent. Pour les chiens, la laisse s’impose près des lisières de janvier à juillet ; une procession léchée peut atteindre gravement la langue, jusqu’à la nécrose. Centre antipoison vétérinaire, de 8 h 30 à minuit tous les jours : 02 40 68 77 40, ou 04 78 87 10 40.',
      'Les années ne se ressemblent pas : chez la processionnaire du pin, le Département de la santé des forêts décrit des pics de un à trois ans alternant avec cinq à huit ans de calme, et même dépouillé de toutes ses aiguilles, l’arbre survit. Le 29 mai 2026, un arrêté préfectoral a interdit au public une portion de la forêt de Rambouillet, envahie par une prolifération exceptionnelle de processionnaires du chêne. Au Plessis-Trévise, la surveillance des arbres se refait donc chaque hiver, même après une année calme.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires au Plessis-Trévise (94420) : quatre étapes, de la photo au suivi',
    etapes: [
      { t: 'Le cliché et le chiffrage', x: 'Photographiez le nid et l’arbre entier depuis le sol, à bonne distance, et envoyez l’image sur WhatsApp. Espèce, nombre de nids, hauteur et accès nous permettent de chiffrer : un nid à portée de main, **dès 89 € TTC** ; un nid perché qu’il faut aller chercher à la perche télescopique, **149 € TTC** ; nacelle, résidence ou parc, **sur devis**.' },
      { t: 'Le retrait des nids sous protection', x: 'Équipé de pied en cap (combinaison, gants, masque, lunettes), le technicien sectionne la branche ou décolle le nid, puis le détruit de manière sécurisée, de sorte qu’aucun poil ne s’échappe. Les nids du pin se retirent de préférence l’hiver, avant la descente ; ceux du chêne, au printemps et en été.' },
      { t: 'Écopiège et pièges à phéromones', x: 'Si un nid de pin reste hors de portée, un **écopiège** posé autour du tronc arrête les chenilles en descente et les dirige vers un sac de terre. Aux beaux jours, les mâles se prennent dans des **pièges à phéromones**.' },
      { t: 'Le suivi et l’attestation', x: 'Un calendrier de l’année à venir vous est remis, avec nos recommandations de **nichoirs à mésanges** et d’essences. Le **traitement** est garanti **1 an** ; le syndic ou le bailleur reçoit, sur demande, une attestation d’intervention.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires au Plessis-Trévise (94420) : cinq cas plesséens',
    cas: [
      { t: 'Des nids dans le pin d’un jardin, en lisière de bois', x: 'En janvier, des boules soyeuses au sommet d’un pin tourné vers le Bois Saint-Martin. Les chenilles dorment encore groupées : c’est l’heure du traitement. Nous décrochons les nids à la perche, les détruisons, et posons un écopiège avant la fin de l’hiver si l’un d’eux reste hors d’atteinte. Un nid en hauteur coûte **149 € TTC** ; à partir de deux, devis gratuit.' },
      { t: 'Une procession dans l’allée d’une résidence', x: 'Fin février, une file de chenilles longe l’entrée d’un immeuble vers une plate-bande. Le gardien ou un résident éloigne les enfants, ne balaie pas et photographie de loin ; le syndic nous confie l’**élimination des nids** du pin d’origine et la pose d’un collier. L’attestation suit le passage.' },
      { t: 'Un chêne couvert de soie au fond d’un grand jardin', x: 'Juin, des plaques soyeuses sur le tronc d’un vieux chêne, au-dessus de la terrasse. Le nid se retire au printemps ou en été ; s’il est très haut, la nacelle s’impose, sur devis. En attendant, ne vous installez pas dessous : le vent porte les poils sur des dizaines de mètres.' },
      { t: 'Le chien rentré du bois en bavant', x: 'C’est une **urgence** vétérinaire avant tout : gants pour le tenir, aucun frottement, vétérinaire ou centre antipoison vétérinaire sans attendre. Le traitement de l’arbre vient ensuite, s’il se trouve sur votre terrain.' },
      { t: 'Un nid au-dessus de la cour d’une école privée', x: 'Au printemps, la direction repère un nid dans un arbre de la cour. Nous intervenons hors des heures de présence des enfants, retirons le nid, puis remettons une attestation. Un nid vide reste à traiter : ses poils demeurent irritants plusieurs années (ARS Île-de-France).' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires au Plessis-Trévise : qui doit traiter, du préfet au syndic de copropriété ?',
    paras: [
      'Les deux processionnaires, du pin et du chêne, figurent depuis le **décret n° 2022-686 du 25 avril 2022** parmi les espèces nuisibles à la santé humaine visées par le code de la santé publique (article D. 1338-1). Le **préfet** encadre la lutte par arrêté, département par département (article R. 1338-4), et le **maire** veille à l’application sur sa commune (article R. 1338-8). L’ARS insiste : espèces indigènes, objectif sanitaire, pas d’élimination totale.',
      'Au Plessis-Trévise, les arbres de voirie, des écoles publiques et des parcs communaux, comme celui des Tourelles, relèvent de la commune, dont les agents interviennent sur le domaine public. Pour les arbres privés, l’ARS renvoie vers une entreprise spécialisée. En 2018, **56,8 %** des habitants étaient propriétaires de leur logement, contre 45 % dans le Val-de-Marne (Wikipédia) : pour un pavillon, c’est le propriétaire qui commande et règle le **traitement**.',
      'Les appartements formaient **67,7 %** des logements en 2018 : dans une copropriété, les arbres des parties communes relèvent du **syndic** ; chez un bailleur social, du gestionnaire. **Fresnes**, dans le même département, a pris un arrêté (n° 2026-206, 30 juin 2026) : surveillance obligatoire des arbres et, si l’infestation présente un risque, intervention d’une entreprise spécialisée. Un texte équivalent existe-t-il au Plessis-Trévise ? La mairie vous le dira.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’une intervention sur un nid de processionnaires au Plessis-Trévise ?', a: 'Un nid à portée de main se traite **dès 89 € TTC** ; s’il faut la perche télescopique pour l’atteindre, comptez **149 € TTC**. Résidence, parc, nids multiples ou nacelle : **devis gratuit** sur photo, annoncé avant le déplacement ([grille tarifaire](/tarifs/chenilles-processionnaires)).' },
    { q: 'Ma maison borde le Bois Saint-Martin : faut-il s’attendre à des nids chaque année ?', a: 'Pas chaque année, car les populations du pin alternent pics et périodes calmes. Mais une lisière attire les papillons. Inspectez vos pins quand arrive décembre, vos chênes dès avril : un nid décroché tôt ne donne pas de procession.' },
    { q: 'Qui retire un nid dans la forêt régionale du Plessis-Saint-Antoine ?', a: 'Pas les riverains : son nom l’indique, c’est une forêt régionale, pas un terrain privé. Signalez le nid à la mairie, qui fait appliquer la réglementation sur la commune, et déclarez-le si besoin sur la plateforme nationale relayée par l’ARS Île-de-France.' },
    { q: 'Le grand cèdre de l’avenue de la Villa-Trévise peut-il héberger des chenilles ?', a: 'Un cèdre peut porter des nids de processionnaire du pin, mais seulement en dernier recours : dans l’ordre de ponte décrit par le Département de la santé des forêts, les cèdres passent après tous les pins (noir, maritime, sylvestre, d’Alep). À Versailles, notre chantier filmé a d’ailleurs concerné des cèdres.' },
    { q: 'Les pins de la place Challoy sont-ils surveillés ?', a: 'Cet espace vert est public : sa surveillance revient à la commune. Si vous y voyez des boules de soie blanche au bout des branches, prévenez la mairie avec une photo, et tenez enfants et chiens éloignés de la pelouse au printemps.' },
    { q: 'Je visite les expositions du château des Tourelles : quelles précautions dans le parc ?', a: 'Aucune contrainte particulière, sinon de ne pas s’installer sous un arbre garni de soie de janvier à juillet et de ne jamais toucher une chenille. Si vous voyez un nid, signalez-le à la mairie : le parc appartient à la commune.' },
    { q: 'Notre copropriété près de l’avenue Ardouin a un pin chargé de nids : qui doit agir ?', a: 'Le **syndic**, car l’arbre est en partie commune. Écrivez-lui avec une photo datée et l’emplacement exact. Nous chiffrons chaque arbre, intervenons hors des heures de passage et remettons une attestation pour le conseil syndical.' },
    { q: 'Je fais mon marché sous la halle couverte : les arbres alentour présentent-ils un risque ?', a: 'Le risque tient aux arbres, pas au marché. Au printemps, évitez simplement de patienter sous un arbre qui porte des plaques soyeuses ou des boules blanches. Si un nid surplombe la place, la mairie est l’interlocuteur.' },
    { q: 'Mon enfant est au collège Albert-Camus : que lui dire au printemps ?', a: 'Trois consignes : ne jamais ramasser une chenille, un nid ou un cocon, même mort ; ne pas se frotter les yeux après être passé sous un arbre ; prévenir un adulte. Dans un établissement public, l’arbre relève de la collectivité qui en a la charge.' },
    { q: 'Je prends le bus vers la gare du RER E de Villiers-sur-Marne : faut-il se méfier ?', a: 'Seulement de janvier à juillet, sous les arbres porteurs de nids. Les soies agissent sans contact direct, portées par le vent (Santé.fr). Si vous avez été exposé, douche et cheveux bien rincés, puis vêtements lavés au-dessus de 60 °C (ARS Auvergne-Rhône-Alpes).' },
    { q: 'Le nom « Plessis » a-t-il un rapport avec les arbres ?', a: 'Oui : selon Wikipédia, le vieux mot « plessis » désignait des branchages entrecroisés qui protégeaient un domaine. Rien à voir avec les chenilles, mais un rappel du passé boisé d’une commune presque entièrement couverte d’arbres au milieu du XIXe siècle.' },
    { q: 'L’IGN ne recense aucune forêt de pins au Plessis-Trévise : d’où viennent les chenilles du pin ?', a: 'Elles n’ont pas besoin d’une forêt : un pin isolé suffit. La femelle peut parcourir quelques kilomètres pour pondre (Département de la santé des forêts), et Wikipédia évoque une dispersion de 5 à 6 km autour du lieu de naissance, en terrain dégagé.' },
    { q: 'Ma résidence voudrait abattre un pin infesté : est-ce indispensable ?', a: 'Pas pour sauver l’arbre, qui survit aux chenilles (Département de la santé des forêts). Le retrait des nids et un écopiège suffisent à réduire le risque. La Ville de Paris, elle, ne plante plus de pins qu’aux endroits où le public est peu exposé.' },
    { q: 'Pourquoi intervenir en hiver sur les pins, alors que les chenilles ne sortent qu’au printemps ?', a: 'Parce que l’hiver, la colonie est rassemblée dans son nid, visible et accessible. Le Département de la santé des forêts recommande de détruire les nids dès qu’ils sont visibles, avant les processions, en se protégeant des poils. Une fois au sol, les chenilles se dispersent.' },
    { q: 'Des chenilles mortes au sol sont-elles encore urticantes ?', a: 'Oui. La préfecture des Yvelines le dit nettement : chenilles, nids et cocons ne se touchent pas, même morts. D’après l’ARS Île-de-France, leurs poils restent irritants pendant des années, aussi bien dans un nid déserté que dans la terre d’enfouissement.' },
    { q: 'Quelles réactions après une exposition aux poils, et quand appeler les secours ?', a: 'Éruption et démangeaisons sur la peau, toux ou gêne respiratoire, conjonctivite aux yeux (ARS Île-de-France). Face à une détresse respiratoire ou une allergie grave, on compose le **15** ou le **112** (le **114** pour les personnes sourdes et malentendantes) ; pour le reste, on consulte un médecin ou le centre antipoison, joignable au 01 40 05 48 48.' },
    { q: 'Les pièges à phéromones suffisent-ils, sans retirer les nids ?', a: 'Non. Ils capturent les papillons mâles l’été et réduisent les pontes de la saison suivante, mais les nids déjà formés gardent leurs chenilles et leurs poils. Ils complètent l’échenillage et l’écopiège, sans les remplacer.' },
    { q: 'Proposez-vous une pulvérisation contre les jeunes chenilles ?', a: 'Non. Le Bacillus thuringiensis existe et vise les jeunes chenilles, mais c’est un produit phytosanitaire que nous ne proposons pas. Notre traitement repose sur le retrait des nids, les écopièges, les phéromones et les nichoirs à mésanges.' },
    { q: 'Intervenez-vous dans les communes voisines du Plessis-Trévise ?', a: 'Oui, et cinq communes limitrophes ont leur page : [Villiers-sur-Marne](/chenilles-processionnaires/villiers-sur-marne), qui partage le Bois Saint-Martin, [Champigny-sur-Marne](/chenilles-processionnaires/champigny-sur-marne), [Chennevières-sur-Marne](/chenilles-processionnaires/chennevieres-sur-marne), [La Queue-en-Brie](/chenilles-processionnaires/la-queue-en-brie), l’une des trois communes entre lesquelles le territoire plesséen restait partagé jusqu’en 1899, et [Pontault-Combault](/chenilles-processionnaires/pontault-combault), en Seine-et-Marne.' },
    { q: 'Venez-vous en urgence au Plessis-Trévise le soir ou le dimanche ?', a: 'Tous les jours, y compris le soir et le dimanche. Un nid suspendu au-dessus d’un toboggan ou une procession contre la grille d’une école, c’est une **urgence**. Envoyez une photo sur WhatsApp ou appelez le 07 68 07 72 19 : le prix est fixé avant que notre exterminateur ne parte.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_LPT,
    WIKI_BSM,
    IGN_BDFORET,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    SANTE_FR,
    ARS_ARA,
    PARIS_CHENILLES,
    SENAT_DECRET,
    PREF78_RAMBOUILLET,
    FRESNES_ARRETE,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires au Plessis-Trévise (94420) : l’essentiel en 7 points',
      points: [
        '**Pin : janvier-mai. Chêne : avril-juillet.** Ce sont les périodes de vigilance retenues par l’ARS Île-de-France.',
        '**Lisières du Bois Saint-Martin et du Plessis-Saint-Antoine**, squares plantés de pins, grands jardins : les endroits à surveiller.',
        '**Aucune forêt de pins** recensée par l’IGN : les nids se forment sur des arbres isolés.',
        '**Dès 89 € TTC** le nid accessible, **149 € TTC** à la perche, devis au-delà ([consulter les tarifs](/tarifs/chenilles-processionnaires)).',
        '**Sans insecticide** : retrait des nids, écopièges, pièges à phéromones, nichoirs.',
        '**Parcs et écoles publiques** : la commune. **Copropriétés** : le syndic. **Pavillons** : le propriétaire.',
        '**Douze mois de garantie**, attestation pour les syndics, déplacement rapide 7j/7.',
      ],
    },
    barometre: 'Sur cette page, chaque chiffre renvoie à une source listée plus bas : ARS Île-de-France et Auvergne-Rhône-Alpes, Santé.fr, Département de la santé des forêts, Ville de Paris, IGN, et Wikipédia pour la commune. Pour aller plus loin sur l’espèce du chêne, lisez [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
    interventionNote: 'Notre vidéo de chantier a été tournée à Versailles : un pin, puis des cèdres, débarrassés de leurs nids à la perche télescopique, sans nacelle. Pour les nids plaqués sur un tronc de chêne, voyez [notre article sur le retrait manuel d’un nid de processionnaire du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Échenillage, colliers, phéromones : notre traitement des chenilles processionnaires au Plessis-Trévise',
      intro: 'Un pin de square, un cèdre d’ancienne villa ou un chêne de lisière n’appellent pas les mêmes gestes : nous adaptons le matériel et la saison à chaque arbre.',
      items: [
        { t: 'Le retrait des nids', x: 'À la main, à la perche télescopique ou en nacelle, nous détachons chaque nid et le détruisons de façon sécurisée. Pin : en hiver, idéalement après une nuit fraîche (Wikipédia). Chêne : en fin de printemps ou au début de l’été, comme la Ville de Paris dans ses lieux ouverts au public.' },
        { t: 'L’écopiège', x: 'Collerette posée autour du tronc à la fin de l’hiver, il canalise les chenilles qui descendent vers un sac de terre. Pour les pins dont un nid reste inaccessible.' },
        { t: 'Les pièges à phéromones', x: 'Posés en août près des pins (ARS Auvergne-Rhône-Alpes), ils capturent les papillons mâles et limitent les pontes.' },
        { t: 'Les nichoirs et gîtes', x: 'Un nichoir fixe les mésanges, mangeuses de chenilles âgées ; un gîte accueille les chauves-souris, qui capturent les papillons la nuit. Détails dans [notre guide de traitement et de prévention](/blog/chenilles-processionnaires-traitement-prevention).' },
        { t: 'Une méthode écartée', x: 'Le Bacillus thuringiensis, produit phytosanitaire pulvérisé sur les jeunes chenilles, ne figure pas parmi nos prestations.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de lutte contre les chenilles processionnaires au Plessis-Trévise : six raisons de nous préférer',
      items: [
        { t: 'Un tarif clair', x: 'Nid accessible : 89 € TTC minimum. Nid perché : 149 € TTC. Autres cas : devis offert sur photo.' },
        { t: 'La bonne espèce, la bonne saison', x: 'Pin ou chêne : le diagnostic fixe le moment et l’outil.' },
        { t: 'Aucun poil semé', x: 'Les nids sont détruits de façon sécurisée, jamais secoués ni jetés dans un jardin.' },
        { t: 'Des techniciens protégés', x: 'Combinaison, gants, masque et lunettes à chaque intervention.' },
        { t: 'Des copropriétés suivies', x: 'Devis par arbre, passage hors des heures d’affluence, attestation pour le syndic.' },
        { t: 'Une base à 9,9 km', x: 'Depuis Saint-Maurice, nous arrivons rapidement, soirs et week-ends compris.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage au Plessis-Trévise : bien réagir face aux processionnaires',
      faire: [
        'Prendre une photo du nid et de l’arbre **à distance**.',
        'Tenir **enfants et animaux** éloignés.',
        'Mettre à l’abri le **linge** qui sèche dehors.',
        'Rincer la **récolte du potager** proche de l’arbre.',
        'Laver à plus de 60 °C les **vêtements** exposés.',
      ],
      eviter: [
        '**Balayer, tondre ou écraser** une file de chenilles.',
        'Secouer un nid ou le **frapper** pour le décrocher.',
        'Prendre en main une chenille ou un cocon, **même mort**.',
        'Porter les doigts à ses **yeux** après avoir taillé une haie.',
        'Laisser le chien **renifler** le pied de l’arbre.',
      ],
      note: 'Le cycle complet et les risques à chaque stade : [chenilles processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    },
    tarifsIntro: 'Au Plessis-Trévise, le prix du traitement varie avec l’espèce, le nombre de nids et la hauteur : un nid à hauteur d’homme dans un jardin ne demande pas le matériel d’un nid à la cime d’un grand cèdre. Le tarif est annoncé sur photo.',
    garantie: {
      titre: 'Nouveaux nids au Plessis-Trévise après notre passage ? Notre garantie d’un an',
      paras: [
        'Un nid peut réapparaître sans que le traitement ait échoué : une femelle venue des bois voisins ou d’un autre quartier peut pondre sur l’arbre. Première étape : retrouver d’où vient la colonie.',
        'Pendant **un an**, si les arbres traités portent de nouveaux nids, nous revenons constater et intervenir, selon les conditions inscrites au devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, établissements : le traitement des chenilles processionnaires dans les résidences du Plessis-Trévise',
      intro: 'Les appartements représentaient 67,7 % des logements plesséens en 2018 (Wikipédia). Pour les gestionnaires de résidences comme pour les établissements, un calendrier annuel.',
      items: [
        { t: 'Copropriétés', x: 'Recensement arbre par arbre des parties communes, chiffrage détaillé, attestation remise au syndic.' },
        { t: 'Logement social', x: 'Interventions planifiées sur les pelouses et les allées des ensembles, compte rendu pour le gestionnaire.' },
        { t: 'Établissements accueillant des enfants', x: 'Visite programmée avant les mois à risque, en l’absence des enfants, en commençant par les cours.' },
        { t: 'Commerces et entreprises', x: 'Abords plantés et parkings contrôlés toute l’année, du comptage d’hiver aux pièges d’été.' },
      ],
    },
    prevention: {
      titre: 'Chenilles processionnaires au Plessis-Trévise : prévenir leur retour au fil des saisons',
      items: [
        { t: 'Décembre : le tour des pins', x: 'Les nids d’hiver sont formés et faciles à compter.' },
        { t: 'Février : l’écopiège', x: 'Posé avant la descente, il intercepte les colonies hors d’atteinte.' },
        { t: 'Août : les phéromones', x: 'Contre les papillons mâles, pour limiter les pontes.' },
        { t: 'Automne : les nichoirs', x: 'Installés avant la saison de nidification, ils attirent les mésanges.' },
        { t: 'Plantations : le bon arbre', x: 'Près d’une aire de jeux ou d’une terrasse, une essence que les processionnaires n’attaquent pas.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires au Plessis-Trévise (94420) : intervention rapide, 7j/7',
      paras: [
        'Une file de chenilles contre la grille d’une école, un nid au-dessus d’un toboggan de résidence, un chien qui vient de lécher une procession : ce sont des **urgences**. Si une personne respire mal, appelez le 15 ou le 112 ; pour un animal, le vétérinaire en premier.',
        'Côté arbre, il suffit d’une photo par WhatsApp ou d’un appel au **07 68 07 72 19**. Le prix du traitement, notre **société de lutte contre les chenilles processionnaires** le fixe avant tout déplacement ; notre **exterminateur de chenilles processionnaires** quitte ensuite Saint-Maurice pour Le Plessis-Trévise, perche et équipement de protection compris.',
      ],
    },
    mairieNote: 'Au Plessis-Trévise, un nid sur un arbre de rue, d’école publique ou de parc communal se signale à la **mairie**, chargée de faire appliquer la réglementation. Pour les espaces boisés, la plateforme nationale relayée par l’ARS Île-de-France reçoit aussi les signalements.',
  },
}
export default fiche
