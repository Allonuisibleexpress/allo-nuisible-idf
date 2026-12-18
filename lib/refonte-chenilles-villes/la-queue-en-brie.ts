// Chenilles processionnaires à La Queue-en-Brie : refonte des pages chenilles par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr, dossier maquettes/outils/derat-blocs/dossiers/la-queue-en-brie.txt (Wikipédia :
// toponymie, Morbras, forêt de Notre-Dame, quartiers, écoles, patrimoine, zones d’activités ; Wikipédia, Forêt de Notre-Dame :
// 390 ha sur la commune, chênes et bouleaux ; Insee, dossier complet 2023 : logements), espaces verts OpenStreetMap et photos
// donnés par maquettes/outils/refonte-familles/infos.py, IGN BD Forêt V2 (2,6 ha de forêts de pins, pin laricio et pin noir,
// quatrième surface du Val-de-Marne sur cinq communes, ligne du CSV maquettes/villes-pins-ile-de-france.csv).
// Limitrophes d’après Wikipédia (dossier) : Ormesson-sur-Marne, Chennevières-sur-Marne, Pontault-Combault, Noiseau,
// Sucy-en-Brie, Santeny, Le Plessis-Trévise et Lésigny (sans page chenilles : non citée).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94060', 'La Queue-en-Brie')
const WIKI_LQ = wiki('La Queue-en-Brie', 'toponymie, Morbras, forêt de Notre-Dame, quartiers, écoles, patrimoine')
const WIKI_FND = wiki('Forêt de Notre-Dame', 'massif de 2 200 hectares, dont 390 sur La Queue-en-Brie, chênes et bouleaux')
const INSEE_LQ: Source = { label: 'Insee, dossier complet de la commune de La Queue-en-Brie (94060) : logements, recensement 2023 (types de logements, période d’achèvement, statut d’occupation)', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94060' }

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Son nom vient d’un vieux mot qui désignait un bois long et étroit, et la forêt de Notre-Dame couvre encore 390 hectares de son territoire : à La Queue-en-Brie, les processionnaires trouvent des lisières au bout des rues. Nous identifions l’espèce, décrochons puis détruisons chaque nid et posons des colliers sur les troncs, de façon mécanique.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à La Queue-en-Brie (94510) : la commune au bout du bois',
    paras: [
      'La Queue-en-Brie réunit **12 241 habitants** sur **9,39 km²**, soit **1 304 habitants au km²** (Insee). Aucune commune du Val-de-Marne n’est située plus à l’est. En langue d’oïl, rappelle Wikipédia, la « queue » désigne entre autres un **bois très allongé et étroit** ; et la **forêt de Notre-Dame** occupe toujours **390 hectares** au sud de la commune, que le **Morbras** traverse. Pour une processionnaire, cela signifie des arbres au soleil, face à des espaces dégagés.',
      'Côté résineux, la BD Forêt de l’IGN compte ici **environ 2,6 ha** de forêts de pins, en **pin laricio** et **pin noir** : quatrième rang du département, sur cinq communes concernées. Le pin noir arrive justement en tête des arbres choisis par la femelle pour pondre, d’après le Département de la santé des forêts. Côté feuillus, la forêt de Notre-Dame mêle **chênes et bouleaux** (Wikipédia) : le terrain de la **processionnaire du chêne**, qui ne se nourrit que de cet arbre et plaque ses nids sur l’écorce. Deux espèces, deux hôtes, deux saisons : notre traitement part toujours de ce diagnostic.',
      'Notre **société de lutte contre les chenilles processionnaires** travaille depuis **Saint-Maurice**, à un peu plus de onze kilomètres. Le **traitement** d’un nid accessible commence **dès 89 € TTC** (le détail sur [notre page chenilles processionnaires](/services/chenilles-processionnaires)). Les arbres et les haies des jardins caudaciens abritent parfois d’autres hôtes : nous détruisons aussi les [nids de frelons à La Queue-en-Brie](/destruction-nid-frelon/la-queue-en-brie) et les [nids de guêpes](/destruction-nid-guepes/la-queue-en-brie) accrochés aux branches.',
    ],
  },
  chiffres: [
    { valeur: '390 ha', texte: 'de forêt de Notre-Dame dans la commune, sur les 2 200 hectares du massif (Wikipédia). Ses chênes nourrissent la seule processionnaire qui ne quitte jamais cet arbre.', source: WIKI_FND },
    { valeur: 'environ 2,6 ha', texte: 'de boisements de pins selon l’IGN, en laricio et pin noir. Dans le Val-de-Marne, trois communes seulement en comptent davantage.', source: IGN_BDFORET },
    { valeur: '65 %', texte: 'des 4 631 logements caudaciens sont des maisons (Insee, 2023). Avec elles viennent des jardins, des haies et des arbres isolés, ceux que repèrent les papillons du pin en été.', source: INSEE_LQ },
    { valeur: 'Avril à juillet', texte: 'la saison à risque sous les chênes, selon l’ARS Île-de-France, qui fixe celle des pins de janvier à mai. Au bord de la forêt, les deux se chevauchent au printemps.', source: ARS_IDF_DEPLIANT },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à La Queue-en-Brie : de la route Royale au Morbras, cinq secteurs à inspecter',
    intro: 'La ville s’est formée en agrégeant au vieux-village ses écarts : la Pierre Lais, les Marnières, le centre-ville, les Bordes, le bois des Friches, les Ormoies, le Val Fleuri, les Violettes et le Chemin Vert. Les processionnaires ignorent ces limites : elles suivent la lumière et leurs arbres hôtes. Voici comment nous parcourons la commune avant d’intervenir.',
    zones: [
      {
        nom: 'La lisière de la forêt de Notre-Dame et la route Royale',
        texte: 'Le massif domanial couvre le sud de la commune. Des pavillons le bordent le long de la **route Royale**, et des chemins comme celui de **Saint-Nicolas** s’enfoncent sous les arbres. Les papillons du pin, note le ministère de l’Agriculture, visent les silhouettes qui se découpent sur un fond clair : lisières et arbres isolés. Le pin d’un jardin tourné vers la forêt se trouve donc en première ligne.',
        photo: photoVille('la-queue-en-brie', 'pavillon-route-royale.jpg', 'Maison à tourelle en brique claire et pierre, bordée d’arbres, route Royale à La Queue-en-Brie', 'Une **maison de la route Royale**, face au bois : le pin du jardin et les chênes de la forêt se surveillent ensemble, de janvier à juillet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_For%C3%AAt_Notre_Dame_Route_Royale_-_La_Queue-en-Brie_(FR94)_-_2023-09-30_-_1.jpg'),
      },
      {
        nom: 'Le vieux-village, le Morbras et la Pierre Lais',
        texte: 'Le **vieux-village** briard garde son église **Saint-Nicolas**, et la base de l’ancienne **tour féodale**, écroulée en 1866. Le **Morbras**, seul cours d’eau communal, coule sous le **lavoir d’été** ; à 300 mètres, la fontaine de 1873 de la **Pierre Lais** se déverse dans le lavoir d’hiver. Un chêne de berge se surveille d’avril à juillet : le vent arrache les poils de ses chenilles et les dépose dans les jardins riverains.',
        photo: photoVille('la-queue-en-brie', 'lavoir-d-ete.jpg', 'Toiture du vieux lavoir posée sur le Morbras, dans le centre ancien de La Queue-en-Brie', 'Le **lavoir d’été**, sur le Morbras : au printemps, les arbres qui ombragent le ruisseau s’observent d’en bas, sans s’attarder dessous s’ils portent des nids.', 'Al.pliar', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ancien_lavoir_de_la_queue_en_brie.jpg'),
      },
      {
        nom: 'Les Marmousets, l’Hermitage et les Murets : trois domaines arborés',
        texte: 'Aux **Marmousets**, le château garde pelouses, fossé en eau et glacière du XVIIIe siècle ; L’**Hermitage** est devenu une ferme, dont le pavillon d’angle domine le Morbras. Le centre hospitalier **Les Murets**, ouvert à partir de 1963, occupe un domaine boisé autour d’un château bâti sous Napoléon III. Ici, tout se joue sur la hauteur : un nid logé à la cime d’un vieil arbre demande la perche télescopique, voire une nacelle.',
        photo: photoVille('la-queue-en-brie', 'fosse-des-marmousets.jpg', 'Douves en eau entre murs de pierre, pelouse et hauts arbres du domaine des Marmousets, La Queue-en-Brie', 'Les **douves des Marmousets** et leurs grands arbres : sur des sujets de cette taille, un nid perché se retire à la perche, voire à la nacelle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Foss%C3%A9_Eau_Ch%C3%A2teau_Marmousets_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'Des Marnières aux Violettes : résidences, pavillons et hautes haies',
        texte: 'Une résidence s’élève aux **Marnières** depuis les années 1960 ; le **Val Fleuri** s’étire entre les Marnières et le bois Lacroix ; les **Violettes**, bâties en 2001, touchent la vallée du Morbras. D’après l’Insee, 54,6 % des résidences principales datent de 1971 à 1990 : un pin planté avec la maison a eu plus de trente ans pour grandir. Derrière une haie haute, faites le tour par le jardin : c’est de là qu’on voit les nids.',
        photo: photoVille('la-queue-en-brie', 'sente-du-college.jpg', 'Étroit passage piéton encadré de haies hautes et taillées, sente du Collège à La Queue-en-Brie', 'La **sente du Collège** et ses hautes haies : derrière, un pin de jardin peut porter un nid sans que personne ne le remarque depuis la rue.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sente_Coll%C3%A8ge_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'Les Bordes, le Chemin Vert et les rues au bord des champs',
        texte: 'Les **Bordes** sont nées sur d’anciennes terres agricoles ; au nord-est, le **Chemin Vert** est enserré par le **bois Lacroix** et le **Champ-Garni**. Des rues longent encore des cultures, comme la **rue des Palombes**. Là, un pin seul au fond d’une parcelle ouverte sur un champ offre aux papillons, en été, une silhouette nette sur le ciel. À la fin de l’hiver, la colonie descendue s’enfouit dans une terre chaude et meuble : potager, massif, bordure sablée, à ne pas bêcher.',
        photo: photoVille('la-queue-en-brie', 'derat-rue-des-palombes.jpg', 'Maisons individuelles face à une parcelle agricole, rue des Palombes, La Queue-en-Brie', 'La **rue des Palombes**, entre maisons et champ cultivé : un pin isolé face à l’espace ouvert attire les femelles au cœur de l’été.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Palombes_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Aiguilles ou feuilles ? Identifier les chenilles processionnaires de La Queue-en-Brie en 4 images',
    intro: 'Ici, les deux processionnaires urticantes cohabitent : celle du pin dans les boisements de laricio et de pin noir comme dans les jardins, celle du chêne dans la forêt de Notre-Dame et sur les chênes isolés. Un doute avec un autre insecte ? Notre [page d’identification des nuisibles](/identifier-nuisible) aide à trancher.',
    items: [
      {
        nom: 'Les chenilles du pin en cortège sur le sol',
        texte: 'Brunâtres, piquetées de rougeâtre, très velues, elles ne dépassent pas **40 mm** (ARS Île-de-France). Leur cinquième stade achevé, elles abandonnent le pin à la queue leu leu, en mars-avril en général, pour s’enterrer de quelques centimètres dans un sol meuble.',
        photo: { ...PH_PROCESSION, legende: 'Un **cortège de chenilles du pin** : à La Queue-en-Brie, il peut couper une allée de pavillon ou un chemin forestier en fin d’hiver.' },
      },
      {
        nom: 'Le nid d’hiver, lanterne blanche du pin',
        texte: 'Aux premiers froids de **novembre**, la colonie file son nid définitif au bout d’une branche, côté soleil. Les œufs avaient été déposés l’été précédent par paquets de 150 à 220 (Wikipédia). Le pin noir est l’hôte favori ; viennent ensuite les pins maritime, sylvestre et d’Alep, et seulement en dernier recours le cèdre ou un autre conifère.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver de processionnaire du pin** : sur un laricio ou un pin noir caudacien, il se repère de loin dès décembre, au bout des rameaux les plus ensoleillés.' },
      },
      {
        nom: 'Le campement soyeux de la processionnaire du chêne',
        texte: '**Jusqu’à 50 mm**, jaunâtres et marquées d’une ligne sombre sur le dos (ARS). Ces chenilles se nourrissent de feuilles de chêne et de rien d’autre ; elles se regroupent par **centaines** dans des plaques de soie plaquées au tronc ou aux branches charpentières. Pondus en juillet, les œufs attendent le printemps suivant pour éclore.',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne sur leur nid** : en forêt de Notre-Dame, sous les chênes et les bouleaux, c’est l’espèce à guetter d’avril à juillet.' },
      },
      {
        nom: 'Les processionnaires du chêne en rangs sur un tronc',
        texte: 'De mai à mi-juillet, les colonnes du chêne circulent sur l’écorce et descendent rarement au sol : elles se transforment dans le nid, en juin. Le danger est aérien : d’après Wikipédia, leurs poils voyagent sur plusieurs dizaines à centaines de mètres. Un nid au-dessus d’un chemin forestier ou d’une berge du Morbras concerne donc aussi ceux qui passent dessous ([portrait de la processionnaire du chêne](/blog/chenille-processionnaire-du-chene)).',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **procession du chêne sur un tronc** : le long des chemins de la forêt de Notre-Dame, ses poils partent au moindre coup de vent.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à La Queue-en-Brie : le calendrier, les écoliers, les promeneurs et leurs chiens',
    paras: [
      'Appliqué à La Queue-en-Brie, le calendrier de l’ARS Île-de-France donne ceci. **Novembre** : les colonies du pin tissent leur nid. **Janvier à mai** : vigilance sous les pins. **Avril à juillet** : au tour des chênes. **De fin juin à mi-août**, les papillons du pin s’accouplent et pondent. Notre **traitement** suit ce fil : échenillage des pins en hiver, colliers avant la descente, nids du chêne à la belle saison, phéromones en été.',
      'D’après Wikipédia, la commune compte cinq écoles maternelles, cinq écoles élémentaires et le **collège Jean-Moulin**. Le ministère de la Santé range la cour d’école parmi les endroits où l’on peut imposer la destruction des nids en cas d’impact sanitaire manifeste. Pour les enfants, une consigne : on ne touche ni chenille, ni nid, ni cocon, même mort.',
      'Sur les chemins de la forêt de Notre-Dame, l’ARS conseille de ne pas stationner sous les arbres porteurs de nids et de garder bras et jambes couverts. Un chien qui lèche une file risque une atteinte grave de la langue, jusqu’à la nécrose : laisse en forêt, gants pour le tenir, puis vétérinaire ou centre antipoison vétérinaire (au 02 40 68 77 40 ou au 04 78 87 10 40, chaque jour de 8 h 30 à minuit).',
      'La processionnaire du pin connaît des pics de un à trois ans, entrecoupés de cinq à huit années calmes ; sur le chêne, Wikipédia signale des pullulations sur quatre ou cinq saisons de suite. Fin mai 2026, face à une explosion de processionnaires du chêne, la préfecture des Yvelines a interdit au public une partie de la forêt de Rambouillet. La tournée des arbres se refait donc chaque décembre.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à La Queue-en-Brie (94510) : quatre gestes, de la photo à la garantie',
    etapes: [
      { t: 'Un cliché envoyé, un prix annoncé', x: 'Photographiez l’arbre entier depuis le sol, sans approcher, puis envoyez l’image par WhatsApp. Le tarif tombe avant tout déplacement : **dès 89 € TTC** quand le nid se décroche facilement, **149 € TTC** s’il faut la perche télescopique, **sur devis** pour une nacelle, une série de nids ou une copropriété.' },
      { t: 'L’échenillage, protégé de la tête aux pieds', x: 'En combinaison, avec gants, masque et lunettes, notre technicien coupe le rameau porteur ou détache le nid, puis le détruit de façon sécurisée, sans que les poils se dispersent. Le **retrait des nids** du pin a lieu de préférence en hiver, avant la descente des chenilles ; celui du chêne, entre le printemps et l’été.' },
      { t: 'Un collier au tronc, des pièges pour l’été', x: 'Lorsqu’un nid de pin reste hors d’atteinte, un **écopiège** ceinture le tronc : les chenilles qui descendent y sont guidées vers un sac rempli de terre, loin des massifs. À la belle saison, des **pièges à phéromones** retiennent les papillons mâles et freinent les pontes.' },
      { t: 'Le suivi et la garantie d’un an', x: 'Vous gardez un calendrier pour l’année suivante et nos conseils sur les **nichoirs à mésanges**. Le **traitement** est garanti **un an** ; nous remettons une attestation d’intervention au syndic ou au bailleur qui la réclame.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à La Queue-en-Brie (94510) : cinq scénarios entre forêt et champs',
    cas: [
      { t: 'Des nids dans le pin d’un jardin tourné vers la forêt', x: 'Décembre ou janvier : des boules blanches en haut d’un pin qui regarde le bois. Les chenilles dorment encore groupées : c’est l’instant idéal pour le traitement. Échenillage à la perche, puis collier avant la fin de l’hiver si un nid reste trop haut. Pour un seul nid en hauteur, comptez **149 € TTC** ; à partir de deux, devis gratuit.' },
      { t: 'Une procession devant un portail, en fin d’hiver', x: 'Fin février, une file coupe l’entrée du garage en direction d’un massif. Rentrez enfants et animaux, ne l’écrasez pas, photographiez-la de loin. Notre traitement remonte ensuite jusqu’au pin dont elle est sortie, le vôtre ou celui d’à côté, pour décrocher les nids restants et équiper son tronc avant la prochaine saison.' },
      { t: 'Un chêne couvert de soie dans une résidence', x: 'En juin, des plaques soyeuses sur le tronc d’un chêne, au-dessus des bancs. Le locataire écrit au bailleur ou au syndic, photo datée jointe ; le gestionnaire nous confie l’**élimination des nids**, puis classe notre attestation. Si le chêne est très grand, la nacelle s’impose, sur devis.' },
      { t: 'Le chien rentré de la forêt de Notre-Dame en salivant', x: '**Urgence** vétérinaire avant tout : gants pour le maintenir, aucun frottement sur la langue, départ immédiat chez le vétérinaire ou appel à un centre antipoison vétérinaire. Le traitement de l’arbre vient ensuite, s’il est chez vous.' },
      { t: 'Un vieux nid sec dans un grand arbre de domaine', x: 'Gris, déchiré, apparemment désert : il reste agressif, car l’ARS Île-de-France rappelle que les poils irritent plusieurs années, même dans un nid abandonné. Selon la hauteur, perche ou nacelle (devis sur photo), avec la même protection que pour un nid occupé.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à La Queue-en-Brie : la loi, la mairie, le propriétaire, qui fait quoi ?',
    paras: [
      'Depuis le **décret n° 2022-686 du 25 avril 2022**, les deux processionnaires, celle du pin et celle du chêne, comptent parmi les espèces dont la prolifération est nuisible à la santé humaine (article D. 1338-1 du code de la santé publique). Selon l’article R. 1338-4, le **préfet** arrête les mesures de prévention et de lutte dans chaque département où elles sont présentes ; l’article R. 1338-8 charge le **maire** de les faire respecter localement. Le but : limiter le risque sanitaire, non faire disparaître des insectes indigènes.',
      'La forêt de Notre-Dame est une forêt domaniale, donc gérée pour l’État. Arbres de voirie, d’écoles publiques et d’espaces verts communaux reviennent à la commune. Un arbre privé relève, selon l’ARS, d’une entreprise spécialisée ; et à La Queue-en-Brie, les propriétaires occupent **66,4 %** des résidences principales (Insee, 2023). Dans un pavillon, c’est donc en règle générale le propriétaire qui commande et paie le **traitement** de ses arbres.',
      'En copropriété, le **syndic** tranche pour les arbres des parties communes ; chez un bailleur social, le gestionnaire, et **23,8 %** des résidences principales sont des HLM louées (Insee, 2023). Dans le département, un arrêté de **Fresnes** (n° 2026-206, 30 juin 2026) impose surveillance et, en cas d’infestation à risque, recours à une entreprise spécialisée ; pour La Queue-en-Brie, interrogez la mairie.',
    ],
  },
  faq: [
    { q: 'Quel prix pour faire retirer un nid de processionnaires à La Queue-en-Brie ?', a: '**Dès 89 € TTC** quand le nid est accessible, **149 € TTC** lorsqu’il se trouve en hauteur et se décroche à la perche télescopique. Nacelle, nids multiples, résidence ou grand domaine : **devis gratuit** sur photo, communiqué avant le déplacement ([la grille des tarifs](/tarifs/chenilles-processionnaires)).' },
    { q: 'Mon jardin donne sur la forêt de Notre-Dame : aurai-je des nids chaque année ?', a: 'Pas forcément : les populations du pin alternent pics et années calmes. Inspectez vos pins en décembre et vos chênes dès avril : un nid repéré tôt se retire avant que les chenilles ne descendent.' },
    { q: 'Qui s’occupe des nids dans la forêt de Notre-Dame, côté La Queue-en-Brie ?', a: 'L’État, propriétaire de cette forêt domaniale : ni les riverains ni la commune n’y retirent de nids. Un nid gênant au bord d’un chemin se signale à la mairie. Vos propres arbres, même collés au massif, restent à votre charge, comme leur traitement.' },
    { q: 'Les arbres qui bordent le Morbras, au vieux-village, sont-ils concernés ?', a: 'Seulement les chênes, les pins et, plus rarement, les cèdres. Un chêne riverain porteur de nids peut semer ses poils dans les jardins proches au gré du vent. Ne vous installez pas dessous et prévenez la mairie s’il pousse sur un terrain public.' },
    { q: 'J’habite le Chemin Vert, au nord-est, loin de la forêt du sud : pourquoi des chenilles chez moi ?', a: 'Une femelle du pin parcourt parfois quelques kilomètres pour pondre, et l’espèce s’éloigne en milieu ouvert de 5 à 6 km de l’arbre natal (Wikipédia). Enserré par le bois Lacroix et le Champ-Garni, le Chemin Vert offre en plus des silhouettes d’arbres bien dégagées.' },
    { q: 'Les grands arbres des Marmousets ou du domaine des Murets peuvent-ils porter des nids ?', a: 'Oui, comme dans tout parc qui compte des pins, des cèdres ou des chênes. Un nid repéré s’y signale au gestionnaire du site. Pour un arbre comparable dans votre propre parc, nous intervenons à la perche ou en nacelle, sur devis.' },
    { q: 'Mes enfants vont à l’école Jean-Jaurès ou au collège Jean-Moulin à pied : quelles consignes leur donner ?', a: 'Trois réflexes : ne jamais ramasser une chenille, un nid ou un cocon, même mort ; garder les mains loin des yeux après avoir joué dehors ; alerter un adulte. Dans une école publique, l’arbre infesté relève de la commune : signalez-le à la direction et à la mairie, photo à l’appui.' },
    { q: 'Je vis dans une résidence des Marnières ou du Val Fleuri : qui commande le retrait des nids ?', a: 'Les arbres des espaces communs relèvent du **syndic** en copropriété, du bailleur en logement social. Écrivez au gestionnaire avec une photo datée et l’emplacement de l’arbre. Nous chiffrons chaque arbre touché et remettons une attestation après le **traitement**.' },
    { q: 'La Queue-en-Brie compte-t-elle vraiment des forêts de pins ?', a: 'Oui : la BD Forêt de l’IGN en recense **environ 2,6 ha**, en pin laricio et pin noir, ce qui place la commune au quatrième rang des cinq communes du Val-de-Marne concernées. Les pins isolés des jardins n’entrent pas dans ce calcul.' },
    { q: 'Je cultive un potager aux Bordes, près d’un pin infesté : mes légumes sont-ils consommables ?', a: 'Oui, bien lavés, selon l’ARS Île-de-France, qui déconseille aussi d’étendre du linge à proximité. Récoltez avec des gants au printemps, et faites retirer les nids : c’est la source des poils qu’il faut supprimer.' },
    { q: 'Je circule à vélo sur les pistes cyclables de la commune : faut-il se méfier au printemps ?', a: 'Évitez de rouler sur une procession ou de faire une pause sous un arbre porteur de nids : selon Santé.fr, les poils agissent même sans contact direct, portés par le vent. Au premier semestre, une tenue couvrante protège la peau ; au retour, vêtements en machine au-dessus de 60 °C.' },
    { q: 'Le nom de La Queue-en-Brie a-t-il un rapport avec les chenilles ?', a: 'Aucun. Selon Wikipédia, une « queue » désignait l’extrémité d’un pré ou d’un étang, ou un bois très allongé et étroit. Seul point commun : un bois a des lisières, que la processionnaire du pin affectionne.' },
    { q: 'Une procession traverse mon allée : puis-je la chasser au jet d’eau ?', a: 'Non. L’ARS Auvergne-Rhône-Alpes proscrit le balai, la tondeuse et tout déplacement de la file, et l’eau revient à la déplacer. Laissez-la passer et photographiez-la de loin : nous retrouverons le pin d’où elle descend.' },
    { q: 'Combien de temps les poils restent-ils actifs après le départ des chenilles ?', a: 'Longtemps. L’ARS Île-de-France parle de plusieurs années pour les nids vides, les cocons et la terre où la colonie s’est enfouie ; l’ARS Auvergne-Rhône-Alpes, de plusieurs mois après le départ des chenilles. Un nid sec appelle donc le même traitement qu’un nid habité.' },
    { q: 'Quels symptômes après un passage sous un arbre infesté, et au bout de combien de temps ?', a: 'Sur la peau, une réaction peut survenir dans les 8 heures (Santé.fr) et l’éruption durer 10 à 18 jours (ARS Auvergne-Rhône-Alpes) ; aux yeux, une conjonctivite apparaît en 1 à 4 heures. Gêne respiratoire ou allergie grave : 15 ou 112. Sinon, médecin ou centre antipoison, joignable au **01 40 05 48 48**.' },
    { q: 'Le Bacillus thuringiensis fait-il partie de vos méthodes ?', a: 'Non. Ce produit phytosanitaire existe et vise les jeunes chenilles, avant les processions, mais nous ne le proposons pas. Notre traitement reste mécanique : retrait des nids, écopièges, phéromones, nichoirs.' },
    { q: 'Des mésanges dans le jardin peuvent-elles suffire contre les processionnaires ?', a: 'Elles aident sans suffire. Selon la Ville de Paris, une mésange avale jusqu’à **500 chenilles par jour**, et Wikipédia précise que la charbonnière s’attaque aux chenilles âgées (stades L4-L5). Un nichoir renforce la lutte, sans remplacer le traitement des nids.' },
    { q: 'Mon pin a perdu ses aiguilles à cause des chenilles : va-t-il mourir ?', a: 'Non : pour le Département de la santé des forêts, même entièrement défolié, un pin survit. Inutile de l’abattre dans l’urgence ; faites retirer les nids, équipez le tronc et réfléchissez aux essences seulement près des terrasses et des aires de jeux.' },
    { q: 'Intervenez-vous dans les communes voisines de La Queue-en-Brie ?', a: 'Oui, et sept communes limitrophes ont leur page : [Noiseau](/chenilles-processionnaires/noiseau), [Pontault-Combault](/chenilles-processionnaires/pontault-combault), [Le Plessis-Trévise](/chenilles-processionnaires/le-plessis-trevise), détaché de La Queue-en-Brie en 1899, [Chennevières-sur-Marne](/chenilles-processionnaires/chennevieres-sur-marne), [Ormesson-sur-Marne](/chenilles-processionnaires/ormesson-sur-marne), ainsi que [Sucy-en-Brie](/chenilles-processionnaires/sucy-en-brie) et [Santeny](/chenilles-processionnaires/santeny), qui partagent avec elle la forêt de Notre-Dame.' },
    { q: 'Pouvez-vous intervenir en urgence à La Queue-en-Brie un dimanche ?', a: 'Oui, tous les jours, soir compris : une file devant une école ou un nid au-dessus d’une terrasse, c’est une **urgence**. Adressez-nous une photo par WhatsApp ou téléphonez-nous (07 68 07 72 19) : notre exterminateur se met en route une fois le tarif annoncé.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_LQ,
    WIKI_FND,
    INSEE_LQ,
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
      titre: 'Chenilles processionnaires à La Queue-en-Brie (94510) : sept points clés pour les riverains de la forêt',
      points: [
        '**Le pin au premier semestre, le chêne d’avril à juillet** : les deux périodes à risque fixées par l’ARS Île-de-France.',
        '**390 hectares de forêt de Notre-Dame** sur la commune et **environ 2,6 ha** de boisements de pins selon l’IGN.',
        '**Lisières, arbres isolés, rues au bord des champs** : les endroits où pondent les papillons du pin.',
        '**Nid accessible dès 89 € TTC**, **149 € TTC** en hauteur à la perche, devis pour le reste ([nos tarifs chenilles](/tarifs/chenilles-processionnaires)).',
        '**Retrait des nids, écopièges, phéromones, nichoirs** : une lutte mécanique, sans insecticide.',
        '**Forêt domaniale** : l’État. **Voirie et écoles publiques** : la commune. **Jardins et résidences** : propriétaire, syndic ou bailleur.',
        '**Garantie d’un an** sur les arbres traités, chiffrage offert à partir d’une photo, venue rapide 7j/7.',
      ],
    },
    barometre: 'Chaque donnée de cette page vient d’une source publique (agences régionales de santé, Santé.fr, Département de la santé des forêts, IGN, Insee, Ville de Paris), citée en bas de page. Pour suivre l’espèce du papillon jusqu’au nid, lisez [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    interventionNote: 'Notre chantier de référence, filmé à Versailles, montre des nids retirés à la perche télescopique dans un pin puis dans des cèdres, sans nacelle. Pour comprendre les dangers à chaque stade de la chenille, voyez [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    methodes: {
      titre: 'Du nid au papillon : nos méthodes de traitement des chenilles processionnaires à La Queue-en-Brie',
      intro: 'Un laricio en lisière, un chêne au bord du Morbras, un vieil arbre de domaine : chaque arbre a sa saison, son matériel et son coût. Voici les gestes que nous combinons.',
      items: [
        { t: 'L’échenillage et l’élimination des nids', x: 'Coupés ou décrochés à hauteur d’homme ou à la perche télescopique, les nids sont ensuite détruits de façon sécurisée, sans dispersion de poils. Pour le pin, Wikipédia conseille d’agir après une nuit fraîche ; pour le chêne, la Ville de Paris retient la fin du printemps ou le début de l’été.' },
        { t: 'L’écopiège, collier du pin', x: 'Fixée autour du tronc, une collerette arrête les chenilles en descente et les canalise vers un sac garni de terre. Nous l’installons en fin d’hiver, sur les pins dont un ou plusieurs nids restent inaccessibles.' },
        { t: 'Les pièges à phéromones de l’été', x: 'Accrochés près des pins en été (en août, selon l’ARS Auvergne-Rhône-Alpes), ils retiennent les papillons mâles : moins de pontes, moins de nids l’hiver suivant.' },
        { t: 'Mésanges et chauves-souris en renfort', x: 'Nichoirs à mésanges, gîtes à chauves-souris : les premières mangent les chenilles âgées, les secondes chassent les papillons la nuit. Un appoint au traitement ([traitement et prévention, notre guide](/blog/chenilles-processionnaires-traitement-prevention)).' },
        { t: 'Ce que nous laissons de côté', x: 'Aucune pulvérisation : le Bacillus thuringiensis existe, mais ce produit phytosanitaire n’entre pas dans nos prestations.' },
      ],
    },
    pourquoi: {
      titre: 'Six atouts de notre société de lutte contre les chenilles processionnaires à La Queue-en-Brie',
      items: [
        { t: 'Un tarif connu d’avance', x: 'Nid accessible à 89 € TTC minimum, nid perché à 149 € TTC, chiffrage gratuit sur photo pour le reste.' },
        { t: 'Un diagnostic d’espèce', x: 'Aiguilles ou feuilles : nous identifions la processionnaire avant de choisir le moment et l’outil.' },
        { t: 'Des nids détruits, pas dispersés', x: 'Détruits de façon sécurisée, jamais secoués ni jetés dans le jardin.' },
        { t: 'Une protection complète', x: 'Nos techniciens portent combinaison, masque, lunettes et gants à chaque échenillage.' },
        { t: 'Une prévention pour l’hiver suivant', x: 'Colliers, pièges de l’été, nichoirs et dates de contrôle notées pour vous.' },
        { t: 'Une base à onze kilomètres', x: 'Partis de Saint-Maurice, nous rejoignons La Queue-en-Brie rapidement, soirs et week-ends compris.' },
      ],
    },
    attente: {
      titre: 'Nid repéré à La Queue-en-Brie : les gestes à adopter avant notre arrivée',
      faire: [
        'Photographier l’arbre et le nid **à distance**, depuis le sol.',
        'Éloigner **enfants, chiens et chats** du pied de l’arbre.',
        'Décrocher le **linge** qui sèche à proximité.',
        'Rincer soigneusement les **légumes du potager** voisin.',
        'Laver à plus de 60 °C les **vêtements** portés sous l’arbre.',
      ],
      eviter: [
        '**Écraser ou balayer** une file de chenilles.',
        'Arroser un nid ou le **gauler** pour le faire tomber.',
        'Ramasser chenilles, nids ou cocons, **même morts**.',
        'Porter ses mains aux **yeux** ou au visage après le jardinage.',
        'Laisser le chien **renifler** une procession.',
      ],
      note: 'Pourquoi un nid de chêne ne se décroche jamais à mains nues : lisez notre article sur [le retrait à la main d’un nid plaqué sur un tronc de chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    },
    tarifsIntro: 'À La Queue-en-Brie, trois critères font le prix du traitement : l’arbre concerné, la quantité de nids et l’accès. Le tarif vous est donné sur photo, avant tout déplacement.',
    garantie: {
      titre: 'Un nid revient à La Queue-en-Brie dans l’année ? Notre garantie prend le relais',
      paras: [
        'Avec 390 hectares de forêt tout proches, un nouveau nid peut venir d’une femelle arrivée de plus loin : nous en cherchons d’abord l’origine.',
        'Durant **douze mois**, si les arbres traités se couvrent à nouveau de nids, nous revenons sur place et intervenons, dans les conditions inscrites au devis.',
      ],
    },
    pros: {
      titre: 'Copropriétés, bailleurs, zones d’activités : un calendrier contre les chenilles processionnaires à La Queue-en-Brie',
      intro: 'À La Queue-en-Brie, 33,6 % des logements sont des appartements (Insee, 2023). Pour leurs gestionnaires, un planning annuel de traitement.',
      items: [
        { t: 'Syndics de copropriété', x: 'Inventaire des pins et des chênes des parties communes, chiffrage par arbre, attestation après chaque passage.' },
        { t: 'Bailleurs sociaux', x: 'Échenillage coordonné des espaces verts, attestation d’intervention destinée au bailleur.' },
        { t: 'Écoles privées, crèches, établissements de soins', x: 'Visite programmée avant la saison urticante, hors présence des enfants ou des patients, cours et jardins en priorité.' },
        { t: 'Entreprises des zones d’activités', x: 'Chemin de la Montagne, Croix Saint-Nicolas, RN 4, Pince-Vent : abords arborés suivis sur l’année, colliers et phéromones.' },
      ],
    },
    prevention: {
      titre: 'Chenilles processionnaires à La Queue-en-Brie : la prévention, saison par saison',
      items: [
        { t: 'Décembre, l’heure du comptage', x: 'Les nids d’hiver sont formés et visibles : faites le tour des pins avant les fêtes.' },
        { t: 'Février, le collier en place', x: 'Posé avant la descente, il arrête les colonies restées hors d’atteinte.' },
        { t: 'Août, les pièges à phéromones', x: 'Ils réduisent les accouplements, donc les pontes de la saison.' },
        { t: 'L’automne, les nichoirs', x: 'Installés avant la nidification, ils attirent les mésanges près des arbres.' },
        { t: 'Toute l’année, le choix des essences', x: 'Près d’une terrasse, d’un potager ou d’un bac à sable, plantez une essence que les processionnaires délaissent.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à La Queue-en-Brie (94510) : nous intervenons 7j/7, soir et dimanche',
      paras: [
        'Une colonne de chenilles le long d’une cour d’école, un nid juste au-dessus d’un toboggan, un chien qui rentre du bois en bavant : voilà des **urgences**. Si quelqu’un respire mal, composez le 15 ou le 112 ; si c’est un animal, filez chez le vétérinaire ou appelez un centre antipoison vétérinaire.',
        'Pour l’arbre, une photo par WhatsApp ou un appel au **07 68 07 72 19** suffit. Notre **société de lutte contre les chenilles processionnaires** fixe le prix du traitement à distance, puis notre **exterminateur de chenilles processionnaires** quitte Saint-Maurice avec la perche télescopique, les colliers et l’équipement de protection.',
      ],
    },
    mairieNote: 'À La Queue-en-Brie, un nid sur un arbre de voirie, d’école publique ou d’espace vert communal se signale à la **mairie**. Dans la forêt de Notre-Dame, gérée pour l’État, doublez ce signalement d’une déclaration sur la plateforme nationale relayée par l’ARS Île-de-France.',
  },
}
export default fiche
