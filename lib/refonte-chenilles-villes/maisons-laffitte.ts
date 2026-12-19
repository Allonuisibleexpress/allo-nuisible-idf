// Chenilles processionnaires à Maisons-Laffitte : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (78600 : 23 093 habitants, 6,93 km², 3 331 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/maisons-laffitte.txt (extrait Wikipédia : rive gauche de la Seine, forêt de
// Saint-Germain-en-Laye à l’ouest, île de la Commune ; communes limitrophes Saint-Germain-en-Laye, Achères, Le Mesnil-le-Roi,
// Sartrouville et Cormeilles-en-Parisis de l’autre côté de la Seine ; « cité du cheval » ; château construit vers 1642-1650,
// entrée dos à la Seine ; parc clos en 1659, avenues Longueil, de Saint-Germain, Albine et Églé ; lotissement du Parc au XIXe
// siècle, cahier des charges remis à chaque acquéreur, place Napoléon et Cercle de la Gloire ; moulin du petit bras, incendie
// 1859, détruit en 1887 ; rue du Mesnil, école du Prieuré, lieux-dits Chemin Vert, Derrière les Clos, Bois-Bonnet ; gare depuis
// 1843, RER A et ligne L ; écoles ; CFA Horticulture et métiers du cheval), OpenStreetMap via infos.py (Parc de Maisons Laffitte,
// l’Île, Parc de Grétry), IGN BD Forêt V2 (0 ha de forêt de pins).
// Écartés : la « plus grande ligne droite d’Europe » de l’hippodrome (superlatif), le nombre de logements et le taux de
// propriétaires (texte de notre page dératisation), la distance depuis Saint-Maurice (idem), les personnages historiques.
// Page département chenilles des Yvelines absente : aucun lien département. Limitrophe avec page chenilles : Saint-Germain-en-Laye ;
// Sartrouville citée comme rive opposée de la Seine.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('78358', 'Maisons-Laffitte')
const WIKI_ML = wiki('Maisons-Laffitte', 'géographie, château, parc, moulin, écoles, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Un cheval qui broute sous un chêne en juin, une villa du Parc avec son grand pin solitaire, une allée qui file vers la forêt de Saint-Germain : à Maisons-Laffitte, la « cité du cheval », les processionnaires visent les bêtes comme les promeneurs. Nous nommons l’espèce, décrochons les nids pour les détruire, puis posons des colliers sur les fûts : un traitement mécanique, sans produit insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Maisons-Laffitte (78600) : la ville des chevaux et des villas',
    paras: [
      'Avec **23 093 habitants** répartis sur **6,93 km²**, Maisons-Laffitte atteint **3 331 habitants au km²** (Insee). La commune borde la Seine côté rive gauche, s’appuie à l’ouest sur la **forêt de Saint-Germain-en-Laye** et possède une partie de l’**île de la Commune**. Wikipédia rappelle son surnom de « **cité du cheval** », hérité de l’activité équestre. Une processionnaire, elle, y voit surtout des avenues plantées, des jardins de villas, les pelouses d’un château et une longue frange boisée.',
      'Une fiche du Département de la santé des forêts, au ministère de l’Agriculture, note que la femelle du pin vole vers les arbres dont le profil tranche sur un fond clair : ses descendantes s’accumulent donc en bordure de bois et sur les sujets plantés seuls. Au milieu d’une pelouse du **Parc**, un pin solitaire offre ce profil parfait. L’autre espèce, celle du chêne, se nourrit de ses seules feuilles et tisse contre l’écorce : on la cherche sur les chênes qui bordent, ici ou là, avenues, propriétés et terrains équestres.',
      'C’est de **Saint-Maurice** que part notre **société de lutte contre les chenilles processionnaires** pour rejoindre Maisons-Laffitte. Aucun traitement n’est chiffré sans cette première réponse : aiguilles ou feuilles ? Selon l’arbre, la période favorable et l’outil changent. Pour un nid à portée, comptez **dès 89 € TTC** ([tout savoir sur ce service](/services/chenilles-processionnaires)) ; une photo suffit pour établir le diagnostic, avant de prendre la route.',
    ],
  },
  chiffres: [
    { valeur: '23 093', texte: 'Mansonniens vivent sur 6,93 km² entre la Seine et la forêt de Saint-Germain (Insee). Villas, écuries, immeubles du centre : chaque grand arbre y a ses voisins.', source: GEO },
    { valeur: '1659', texte: 'date de la clôture du parc du château, selon Wikipédia. Les avenues dessinées à cette époque structurent toujours le Parc, ses villas et ses jardins arborés.', source: WIKI_ML },
    { valeur: '0 ha', texte: 'de forêt de pins : la BD Forêt de l’IGN n’en recense aucune sur la commune. Les nids du pin, quand il y en a, se logent dans des sujets isolés : jardins, résidences, alignements.', source: IGN_BDFORET },
    { valeur: '150 à 220', texte: 'œufs pondus en un seul paquet par la processionnaire du pin, d’après Wikipédia. Il suffit d’une femelle posée l’été sur un pin de villa pour garnir un nid l’hiver venu.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Maisons-Laffitte : château, Parc, pistes, vieux bourg et berges, cinq visites',
    intro: 'OpenStreetMap répertorie à Maisons-Laffitte le Parc, le parc de Grétry et l’Île. Le reste de la verdure mansonnienne tient aux jardins privés, aux avenues et aux terrains des chevaux. Notre tournée ne suit pas les noms de quartiers : elle suit les arbres, un pin bien exposé ici, un chêne de bord de chemin là, un vieux sujet au-dessus d’une cour plus loin.',
    zones: [
      {
        nom: 'Le château et ses pelouses tournées vers la Seine',
        texte: 'Le **château de Maisons** s’est élevé vers le milieu du XVIIe siècle, façade d’entrée vers une large avenue venue de la forêt, revers face au fleuve. Entre l’édifice et l’eau, le terrain a été remodelé plus tard : fossés comblés, rangées d’arbres mises en terre. De grands sujets alignés sur des pelouses ouvertes, voilà le décor que repèrent les papillons. Ces arbres-là n’appartiennent pas aux riverains : un nid aperçu depuis l’allée se signale, on n’y touche pas.',
        photo: photoVille('maisons-laffitte', 'chateau.jpg', 'La façade du château de Maisons-Laffitte', 'Le **château de Maisons** : pour un nid dans un arbre du domaine, on prévient la mairie au lieu d’agir soi-même.', 'DiscoA340', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Maisons-Laffitte_in_July_2022.jpg'),
      },
      {
        nom: 'Le Parc : villas, avenues en étoile et grands jardins',
        texte: 'Le **Parc** est sorti du morcellement du domaine au XIXe siècle, encadré par un **cahier des charges** que l’on remet encore, dit Wikipédia, à chaque nouvel acquéreur. Les avenues **Albine** et **Églé** remontent à l’époque du château ; d’autres partent en rayons de la **place Napoléon** et du **Cercle de la Gloire**. Villas, haies, larges gazons : qu’un pin d’agrément s’y dresse seul, et la femelle le repère dès l’été. En décembre, levez les yeux vers les cimes.',
        photo: photoVille('maisons-laffitte', 'portes-parc.jpg', 'Les portes monumentales du Parc de Maisons-Laffitte', 'Les **portes du Parc** : au-delà, un pin d’agrément isolé dans un jardin de villa suffit à attirer les femelles de la processionnaire du pin au moment de la ponte.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons-Laffitte_Park_Doors_2011_05.jpg'),
      },
      {
        nom: 'L’hippodrome, les écuries et les pistes d’entraînement',
        texte: 'Le cheval a donné son surnom à la ville, qui accueille même un **CFA Horticulture et métiers du cheval**. La chenille se moque bien de la nature du terrain ; le cheval, lui, paie cher la rencontre, puisque l’agence régionale de santé signale chez lui des lésions sévères de la bouche. Un chêne qui ombrage un paddock, une réserve de litière sous des branches colonisées, un pré où retombent les soies : voilà nos trois premiers points de contrôle autour d’une écurie.',
        photo: photoVille('maisons-laffitte', 'hippodrome.jpg', 'La piste de l’hippodrome de Maisons-Laffitte', 'La **piste de l’hippodrome** : près des herbages, un chêne colonisé expose d’abord les chevaux qui paissent à son pied.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Hippodrome_de_Maisons-Laffitte_004.JPG'),
      },
      {
        nom: 'Le vieux bourg : église Saint-Nicolas, rue du Mesnil et école du Prieuré',
        texte: 'Le village primitif se serrait contre l’**église**, sur le tracé de l’actuelle **rue du Mesnil** ; sur l’ancienne place commune, « Le Champ », se dresse aujourd’hui l’**école du Prieuré**. Chemin Vert, Derrière les Clos ou Bois-Bonnet gardent la mémoire des cultures d’antan. Jardins enclos de murs, cours d’école, arbres de presbytère : ici, un nid perché reste invisible jusqu’au matin où un cortège de chenilles coupe un trottoir.',
        photo: photoVille('maisons-laffitte', 'saint-nicolas.jpg', 'L’église Saint-Nicolas de Maisons-Laffitte', 'L’**église Saint-Nicolas** et le vieux bourg : derrière les murs des jardins voisins, un pin ou un chêne peut cacher ses nids.', 'Zantastik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Nicolas_de_la_ville_de_Maisons-Laffitte_vue_d%27en_face_01.jpg'),
      },
      {
        nom: 'Le petit bras de Seine et l’île de la Commune',
        texte: 'Les piles de l’ancien **moulin** émergent encore du **petit bras de Seine**. Ses deux roues à aubes broyaient le grain et refoulaient l’eau du fleuve vers un réservoir proche de l’église ; un incendie l’a frappé en 1859, avant sa démolition en 1887. Rives plantées, promenades, équipements sportifs : sur ces berges, c’est le ciel qu’il faut surveiller, car le vent arrache aux nids du chêne des soies qui retombent loin du tronc, sur des distances qui se comptent en dizaines ou en centaines de mètres.',
        photo: photoVille('maisons-laffitte', 'moulin.jpg', 'Les vestiges du vieux moulin sur le petit bras de la Seine à Maisons-Laffitte', 'Les **restes du moulin** sur le petit bras : au printemps, une brise suffit à porter les soies d’un chêne colonisé jusqu’au chemin de halage.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Old_watermill_in_Maisons-Laffitte_002.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Aiguilles ou feuilles de chêne : quatre photos pour identifier les chenilles processionnaires de Maisons-Laffitte',
    intro: 'L’Île-de-France abrite deux processionnaires urticantes, et l’arbre porteur les distingue presque à coup sûr. Pin ou cèdre : espèce du pin. Chêne : espèce du chêne. Si l’hésitation persiste, essayez notre [aide à l’identification](/identifier-nuisible), question après question.',
    items: [
      {
        nom: 'Le cortège de la processionnaire du pin',
        texte: 'Brune avec des taches rougeâtres, de quelques millimètres jusqu’à **40 mm**, couverte de poils : c’est le portrait qu’en dresse l’agence régionale de santé. Quand l’hiver s’achève, les chenilles quittent le pin en file serrée et partent en quête d’une terre tiède et légère pour s’y enfouir, à faible profondeur. Croiser ce ruban vivant sur une allée en mars signale un nid tout proche.',
        photo: { ...PH_PROCESSION, legende: 'Un **ruban de chenilles du pin** sur le sol : dans un jardin du Parc, il file vers un gazon ou un massif pour s’enterrer.' },
      },
      {
        nom: 'La poche blanche au sommet d’un pin',
        texte: 'Dès que **novembre** apporte ses premiers froids, les chenilles bâtissent leur abri définitif, orienté plein soleil, à l’extrémité d’une branche. Pin noir d’abord, puis pins maritime et sylvestre, enfin le cèdre quand rien d’autre ne s’offre : tel est l’ordre de préférence relevé par les forestiers. Une fois abandonnée, la poche de soie garde ses soies et se manipule avec la même prudence.',
        photo: { ...PH_NID_PIN, legende: 'Une **poche de soie au sommet d’un pin** : à Maisons-Laffitte, on la distingue de la rue dès que les arbres voisins sont défeuillés.' },
      },
      {
        nom: 'Le nid plaqué du chêne et sa colonie jaunâtre',
        texte: 'Jusqu’à **50 mm**, teinte jaunâtre, une bande sombre au milieu du dos : ainsi la décrit l’ARS. Fidèle au chêne, elle étale ses nids en plaques sur le fût et les grosses branches, et chacun loge plusieurs centaines de chenilles. Ses soies microscopiques (environ 200 microns chacune) forment des touffes qui se détachent au moindre frottement.',
        photo: { ...PH_CHENE_NID, legende: 'Une **plaque de chenilles du chêne** sur l’écorce : d’avril à juillet, un chêne d’avenue ou d’herbage s’inspecte du pied jusqu’aux charpentières.' },
      },
      {
        nom: 'La colonne du chêne qui monte et descend le tronc',
        texte: 'Pas de descente au sol pour s’enfouir chez cette espèce : ses colonnes parcourent l’écorce et la transformation en chrysalide se fait **à l’intérieur du nid, en juin**. La Ville de Paris situe les premières processions **de mai à la mi-juillet**, peu visibles par terre. Le péril tient au vent et aux nids, encore chargés de soies une fois les papillons partis.',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **chenilles du chêne en colonne** le long d’un fût : à côté des pistes, le vent qui balaie ces soies atteint aussi les chevaux.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Maisons-Laffitte : une année au rythme des pins, des chênes et des chevaux',
    paras: [
      'L’agence régionale de santé découpe la saison à risque en deux : **janvier à mai** pour l’espèce du pin, **avril à juillet** pour celle du chêne. Transposé à Maisons-Laffitte, cela donne quatre moments. **Novembre-décembre** : les poches blanches se forment dans les pins de jardin et se laissent compter. **Février à avril** : les cortèges gagnent les gazons et les massifs du Parc. **Mai à juillet** : relais des chênes, partout où ils ombragent une avenue ou un herbage. **Fin juin à mi-août** : envol des papillons du pin, dont les pontes prépareront l’hiver suivant. Chaque traitement que nous proposons s’aligne sur ce calendrier.',
      'Ici, le risque animal passe au premier plan. Chiens, chats et **chevaux** figurent dans la liste de l’ARS, avec des lésions buccales pouvant évoluer vers la **nécrose**. La préfecture des Yvelines détaille les signaux d’alarme : bave abondante, enflure, souffle court, langue ou yeux atteints. On manipule la bête avec des gants, on appelle le vétérinaire immédiatement. Les deux centres antipoison vétérinaires, ouverts tous les jours jusqu’à minuit, sont indiqués plus bas, dans les questions.',
      'Wikipédia énumère à Maisons-Laffitte six écoles maternelles, six élémentaires, trois collèges et un lycée. Or, répondant à une question écrite au Sénat, le ministère de la Santé cite deux exemples de lieux où la destruction peut être imposée face à un impact sanitaire manifeste : la **cour d’école** et le **parc municipal**. Côté public, la commune agit ; côté privé, l’établissement mandate une entreprise spécialisée. Le message aux élèves tient en une phrase : jamais la main sur une chenille, vivante ou morte.',
      'Promeneurs de la forêt de Saint-Germain et coureurs des berges connaissent l’autre facette. La préfecture des Yvelines conseille de rester sur les chemins balisés et de tenir son chien en laisse là où les chenilles abondent. Par un arrêté du 29 mai 2026, elle a même fermé aux visiteurs un secteur de la **forêt de Rambouillet**, où les chenilles du chêne proliféraient de façon exceptionnelle. Preuve que les années se suivent sans se ressembler : l’espèce du chêne peut pulluler quatre ou cinq saisons d’affilée.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Maisons-Laffitte (78600) : de la photo au suivi, quatre temps',
    etapes: [
      { t: 'Une photo prise à distance', x: 'Reculez jusqu’à cadrer l’arbre entier, puis envoyez le cliché par WhatsApp. L’image nous dit quelle chenille est en cause, combien de poches garnissent l’arbre et à quelle hauteur il faudra travailler. Le prix du traitement vous est communiqué avant tout déplacement : **dès 89 € TTC** si le nid se cueille à hauteur raisonnable, **149 € TTC** si la perche télescopique entre en jeu ; nacelle, copropriété ou terrain équestre font l’objet d’un **devis**.' },
      { t: 'L’échenillage, technicien équipé', x: 'Tenue intégrale, gants, masque, lunettes : notre technicien sectionne ou détache chaque nid, qu’il détruit ensuite de manière contrôlée, sans laisser s’échapper les soies. Sur un pin, on vise l’hiver, colonie encore au nid ; sur un chêne, la fin du printemps ou l’été.' },
      { t: 'Colliers et phéromones', x: 'Un nid trop haut, même pour la perche ? Un **écopiège** ceinture alors le fût et intercepte les chenilles du pin pendant leur descente. Pendant l’été, nous complétons le traitement par des **pièges à phéromones** qui retiennent les papillons mâles et font baisser les pontes.' },
      { t: 'Suivi, garantie, attestation', x: 'Vous repartez avec un calendrier pour l’hiver prochain et nos recommandations pour installer des **nichoirs à mésanges** et choisir vos futures plantations. Le **traitement** reste garanti **un an**. Syndic, bailleur ou gestionnaire d’écurie : une attestation d’intervention vous est remise si vous la demandez.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Maisons-Laffitte (78600) : cinq situations types',
    cas: [
      { t: 'Le grand pin d’une villa de l’avenue Albine', x: 'Décembre, trois poches blanches au faîte : les chenilles n’ont pas encore quitté l’arbre, la période est idéale. Décrochage à la perche, destruction immédiate, puis collier si l’un des nids échappe à l’outil. Comptez **149 € TTC** pour un nid perché ; au-delà, ou s’il faut une nacelle, un devis.' },
      { t: 'Un chêne au-dessus d’un paddock en mai', x: 'Le responsable de l’écurie remarque des plaques soyeuses sur le fût, juste au-dessus du pré. Les chevaux changent de parcelle avant notre arrivée ; nous retirons et détruisons le nid, puis désignons les autres chênes à suivre jusqu’à juillet. Une attestation accompagne l’**élimination des nids**.' },
      { t: 'Un ruban de chenilles sur la terrasse en mars', x: 'La colonne cherche où s’enterrer. Rentrez les enfants et le chien, laissez balai et tondeuse au garage : la moindre agitation libère des soies. Le traitement porte ensuite sur l’arbre de départ, avec le retrait des nids restants et un collier pour la saison prochaine.' },
      { t: 'Le chien revenu de la forêt la gueule enflée', x: 'Priorité absolue au vétérinaire : c’est une **urgence** animale. Gants, pas de frottement, consultation sans délai. Si la rencontre a eu lieu en forêt de Saint-Germain, prévenez la mairie ; si les chenilles venaient de votre jardin, notre **exterminateur** s’occupe de l’arbre dans un second temps.' },
      { t: 'Un vieux nid gris dans un cèdre du vieux bourg', x: 'Desséché, il trompe son monde : ses soies restent actives des années. Le cèdre sert d’hôte de repli à la processionnaire du pin quand les pins manquent. Notre technicien l’ôte équipé comme pour un nid habité, puis le détruit.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Maisons-Laffitte : préfet, commune, propriétaire, syndic, qui doit agir ?',
    paras: [
      'Le 25 avril 2022, le décret n° 2022-686 a fait entrer les deux processionnaires dans la liste de l’article D. 1338-1 du code de la santé publique : celle des espèces dont la prolifération menace la santé humaine. Le **préfet** d’un département touché arrête les actions à mener (article R. 1338-4) ; le **maire** veille à leur application locale (article R. 1338-8). Ces chenilles sont indigènes, souligne l’ARS : il s’agit de contenir un risque sanitaire, pas d’exterminer une espèce.',
      'À Maisons-Laffitte, arbres d’alignement, écoles publiques et espaces verts municipaux reviennent à la commune, dont les agents sont formés pour ces opérations. Le domaine du château et la forêt de Saint-Germain dépendent d’autres gestionnaires : un nid repéré chez eux passe par la mairie. Quant à l’**arbre privé**, l’agence régionale de santé conseille une entreprise spécialisée : le propriétaire de la villa, du pré ou de la maison commande et règle lui-même le **traitement**.',
      'En copropriété, les arbres des parties communes reviennent au **syndic** ; en résidence sociale, au bailleur ; sur un centre d’entraînement, à son exploitant. Un dispositif national permet aussi de signaler les nids, rappelle l’ARS, mais le premier interlocuteur reste la mairie. Elle seule peut vous dire si un arrêté municipal encadre les chenilles à Maisons-Laffitte : chaque commune choisit d’en prendre un ou non.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour un nid de chenilles processionnaires à Maisons-Laffitte ?', a: 'Pour un nid accessible depuis le sol ou un escabeau, le traitement démarre **dès 89 € TTC** ; à la perche télescopique, il passe à **149 € TTC**. Pour une nacelle, plusieurs arbres, une copropriété ou un terrain équestre, nous établissons un **devis** gratuit avant de nous déplacer ([détail des prix](/tarifs/chenilles-processionnaires)).' },
    { q: 'Ma villa du Parc a un pin isolé au milieu de la pelouse : est-il plus exposé ?', a: 'Selon toute vraisemblance, oui. Les papillons se repèrent aux arbres dont la silhouette se détache, et un pin seul au centre d’un gazon en est l’archétype. Faites le point en décembre : les poches d’hiver sont alors tissées et se voient bien depuis le sol.' },
    { q: 'Le cahier des charges du Parc m’empêche-t-il de faire retirer des nids ?', a: 'Retirer un nid n’a rien d’un abattage : on sectionne la poche et, au plus, quelques rameaux. Pour toute question d’abattage ou de replantation, reportez-vous au cahier des charges que reçoit chaque acquéreur du Parc et interrogez la mairie.' },
    { q: 'Je gère une écurie : quels arbres surveiller autour des boxes et des paddocks ?', a: 'Les chênes qui ombragent les prés, les abords des réserves de foin et de litière, les pins plantés le long des allées. Les chevaux comptent parmi les animaux que l’agence régionale de santé juge exposés. D’avril à juillet, une inspection hebdomadaire des troncs limite les surprises.' },
    { q: 'Mon cheval a la lèvre gonflée après une sortie en forêt : que faire ?', a: 'Vétérinaire tout de suite, gants pour manipuler la bête. Deux centres antipoison vétérinaires prennent les appels de 8 h 30 à minuit, week-end compris : composez le 04 78 87 10 40 ou le 02 40 68 77 40. Si l’arbre en cause se trouve chez vous, nous traitons ensuite.' },
    { q: 'La forêt de Saint-Germain touche la ville : les chenilles viennent-elles de là ?', a: 'Pas nécessairement. Pour trouver un arbre, une femelle du pin est capable de voler plusieurs kilomètres, et l’espèce peut s’installer, selon Wikipédia, jusqu’à 5 ou 6 km de son arbre natal quand le terrain est dégagé. Un nid dans votre jardin relève de vous ; un nid en forêt se signale à la mairie.' },
    { q: 'Pourquoi l’IGN n’indique-t-il aucune forêt de pins à Maisons-Laffitte, alors que j’ai des nids ?', a: 'Cette base forestière ne retient que les vrais peuplements. Pins de jardin, alignements ou bosquets de résidence passent sous ses radars, alors qu’ils suffisent largement à la processionnaire. Aucune forêt de pins recensée ne signifie donc pas aucun nid.' },
    { q: 'Un nid se trouve dans un arbre près du château : qui prévenir ?', a: 'Ne touchez pas à ces arbres, ils ne vous appartiennent pas. Une photo prise de loin, transmise à la mairie, permet de joindre le bon gestionnaire. En attendant, évitez de vous attarder dessous, surtout d’avril à juillet s’il s’agit d’un chêne.' },
    { q: 'Il y a un grand arbre dans la cour de l’école du Prieuré : que peut faire la mairie ?', a: 'L’école étant publique, son arbre dépend de la commune, qui mandate ses agents ou un prestataire. Rappelons que la cour d’école figure parmi les lieux où le ministère juge que la destruction des nids peut être exigée. Alertez la directrice ou le directeur, puis la mairie, photo jointe.' },
    { q: 'Je longe le petit bras de Seine chaque jour : dois-je m’inquiéter au printemps ?', a: 'Soyez vigilant, sans plus. Entre avril et juillet, ne pique-niquez pas sous un chêne garni de plaques soyeuses et gardez votre chien à vos côtés. Portées par l’air, les soies du chêne parcourent plusieurs dizaines de mètres, et parfois bien davantage, d’après Wikipédia.' },
    { q: 'Les nids de l’hiver dernier, desséchés, sont-ils encore urticants ?', a: 'Hélas oui. Les soies conservent leur pouvoir irritant pendant des années, que le nid soit habité ou vide, et jusque dans la terre où la colonie s’est enfouie. Un nid sec se décroche donc avec l’équipement complet.' },
    { q: 'Puis-je laisser sécher mon linge près d’un pin porteur de nids ?', a: 'Mieux vaut l’étendre ailleurs. Le dépliant de l’ARS déconseille le séchage du linge à proximité d’arbres colonisés et recommande de rincer les récoltes du potager. Invisibles, les soies se fixent sur les fibres et les feuilles.' },
    { q: 'Le collier autour du tronc dispense-t-il de retirer les nids ?', a: 'Non. Il arrête les chenilles du pin quand elles quittent l’arbre, sans rien faire contre les soies stockées dans les nids. Sur un pin accessible, on associe échenillage hivernal et collier ; sur un pin hors d’atteinte, le collier devient la solution de repli.' },
    { q: 'Un produit pulvérisé ferait-il partie de votre traitement ?', a: 'Non. Le Bacillus thuringiensis s’emploie contre les jeunes chenilles ; mais ce produit phytosanitaire n’entre pas dans notre traitement, qui reste manuel : perche, colliers, phéromones et nichoirs.' },
    { q: 'Les mésanges peuvent-elles vraiment m’aider ?', a: 'Elles aident, sans suffire. Jusqu’à 500 chenilles avalées en une journée par une seule mésange : c’est le chiffre de la Ville de Paris. Une expérience belge citée par Wikipédia espaçait les nichoirs de 30 mètres. Le retrait des nids reste indispensable.' },
    { q: 'Pourquoi y a-t-il des années sans nids puis des années pleines ?', a: 'Les populations du pin connaissent des flambées de un à trois ans, qui retombent ensuite pour cinq à huit ans, selon les forestiers du ministère. Celles du chêne peuvent rester fortes quatre ou cinq ans de suite. Un hiver tranquille ne garantit rien pour le suivant.' },
    { q: 'Qui appeler en cas de gêne respiratoire après un contact ?', a: 'Composez le **15** ou le **112** devant une détresse respiratoire ou une forte réaction allergique ; le **114** est réservé aux personnes sourdes et malentendantes. Éruption, œil qui pique : un médecin, ou le centre antipoison (**01 40 05 48 48**). Douche, cheveux rincés et linge lavé complètent les soins.' },
    { q: 'Faut-il abattre un pin envahi chaque hiver ?', a: 'Rarement. Même entièrement défolié, un pin survit, rappellent les forestiers. Échenillage, colliers et phéromones réduisent le risque sans tronçonneuse. Dans ses jardins, la Ville de Paris limite désormais le pin aux emplacements éloignés du public.' },
    { q: 'Intervenez-vous autour de Maisons-Laffitte ?', a: 'Oui. À l’ouest et au nord, la ville touche [Saint-Germain-en-Laye](/chenilles-processionnaires/saint-germain-en-laye), dont la forêt longe le Parc. Sur la rive d’en face, nous travaillons aussi à [Sartrouville](/chenilles-processionnaires/sartrouville). Le Mesnil-le-Roi, au sud, et Achères font également partie de nos secteurs.' },
    { q: 'Pouvez-vous venir le soir ou le dimanche à Maisons-Laffitte ?', a: 'Oui : nous travaillons sept jours sur sept, soirées comprises. Une poche pendue au-dessus d’un bac à sable, un cortège qui longe une école ou une écurie : ce sont des cas d’**urgence**. Envoyez un cliché sur WhatsApp ou téléphonez au 07 68 07 72 19 : le tarif du traitement tombe avant notre départ.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_ML,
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
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Maisons-Laffitte (78600) : sept repères pour la cité du cheval',
      points: [
        '**Deux saisons à risque**, selon l’ARS : janvier-mai sous les pins, avril-juillet sous les chênes.',
        '**Sujets isolés et lisières en tête** : un pin seul dans un jardin du Parc, un chêne d’avenue, la bordure de la forêt de Saint-Germain.',
        '**Chevaux concernés** : la bouche et la langue peuvent être gravement lésées.',
        '**Tarifs** : un nid à portée **dès 89 € TTC**, un nid perché **149 € TTC**, devis pour le reste ([grille tarifaire](/tarifs/chenilles-processionnaires)).',
        '**Colliers, phéromones, nichoirs** : un traitement mécanique, sans insecticide.',
        '**Arbre communal** : la mairie. **Arbre privé** : propriétaire, syndic ou exploitant.',
        '**Garantie d’un an**, attestation fournie, techniciens disponibles 7j/7 depuis Saint-Maurice.',
      ],
    },
    barometre: 'Dimensions des chenilles, calendrier, persistance des soies : les chiffres de cette page proviennent de l’ARS, des forestiers du ministère de l’Agriculture, de la préfecture des Yvelines, de la Ville de Paris et de l’IGN, référencés en fin de page. Le cycle complet, de l’œuf au papillon, fait l’objet de notre article sur [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    interventionNote: 'Seul chantier filmé que nous citons : Versailles, dans les Yvelines, où nos techniciens ont débarrassé de leurs nids un pin puis plusieurs cèdres, perche télescopique en main et sans nacelle. Pour les effets sur la peau, les yeux et les animaux, voyez [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    methodes: {
      titre: 'Perche, collier, phéromones : nos outils contre les chenilles processionnaires à Maisons-Laffitte',
      intro: 'Le pin d’une villa, le chêne d’un pré à chevaux et le cèdre d’un jardin muré appellent chacun leur réponse. Espèce, période, hauteur et présence d’animaux orientent notre choix.',
      items: [
        { t: 'Échenillage et élimination des nids', x: 'À la main quand c’est possible, à la perche télescopique sinon, chaque poche est sectionnée puis détruite sous contrôle. Le pin se traite en hiver, de préférence le matin suivant une nuit froide ; pour le chêne, on intervient entre la fin du printemps et le début de l’été ([comment retirer un nid du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel)).' },
        { t: 'Le collier d’interception', x: 'Fixé au tronc avant la sortie des chenilles du pin, il bloque leur descente. Sa place est sur les arbres dont les nids dépassent la portée de nos perches.' },
        { t: 'Les pièges sexuels à phéromones', x: 'Accrochés près des arbres pendant l’été, ils capturent les papillons mâles. Les femelles restent sans partenaire, les pontes reculent.' },
        { t: 'Les auxiliaires à plumes et à ailes', x: 'Nichoirs pour les mésanges, gîtes pour les chauves-souris : aux mésanges les chenilles âgées, aux chauves-souris les papillons nocturnes. Un renfort, pas une alternative.' },
        { t: 'Ce que nous ne faisons jamais', x: 'Aucun épandage de Bacillus thuringiensis : ce produit phytosanitaire ne fait pas partie de notre traitement. Pas de nid laissé à terre au pied de l’arbre.' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons, pour les Mansonniens, de faire appel à notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Le tarif annoncé avant de venir', x: 'Dès 89 € TTC au plus simple, 149 € TTC à la perche, devis gratuit pour le reste.' },
        { t: 'Le bon diagnostic', x: 'Espèce du pin ou du chêne ? La réponse fixe la période et l’outil.' },
        { t: 'Aucune soie laissée derrière nous', x: 'Les nids sont détruits sur place, loin des pelouses et des herbages.' },
        { t: 'Une protection complète', x: 'Nos équipes portent combinaison, gants, masque et lunettes.' },
        { t: 'Un plan pour l’hiver suivant', x: 'Calendrier, colliers, phéromones et nichoirs, conseillés à chaque visite.' },
        { t: 'Joignables sept jours sur sept', x: 'Le soir et le week-end aussi, au départ de Saint-Maurice.' },
      ],
    },
    attente: {
      titre: 'Chenilles repérées à Maisons-Laffitte : quoi faire en attendant le technicien',
      faire: [
        'Photographier l’arbre depuis une **distance prudente**, cime comprise.',
        'Tenir **enfants, chiens et chevaux** à l’écart du tronc.',
        'Décrocher le **linge** qui sèche à côté.',
        'Rincer les **récoltes** du potager voisin.',
        'Passer en machine, à plus de 60 °C, les **habits** portés sous l’arbre.',
      ],
      eviter: [
        'Gauler un nid ou l’arroser au **jet**.',
        '**Balayer, tondre ou aspirer** un cortège.',
        'Toucher chenilles, cocons ou poches, **même morts**.',
        'Laisser un cheval **paître** sous l’arbre colonisé.',
        'Se **frotter les yeux** après un passage dessous.',
      ],
      note: 'Pour programmer la prévention mois par mois, consultez [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Maisons-Laffitte, le prix du traitement tient à trois paramètres : quelle espèce, combien de nids, à quelle hauteur. Une poche que l’on atteint de la main, dans un jardin clos du vieux bourg, ne mobilise pas l’équipement qu’exige un nid au faîte d’un grand pin du Parc. Le montant est fixé sur photo.',
    garantie: {
      titre: 'Un nouveau nid à Maisons-Laffitte ? Ce que prévoit notre garantie chenilles',
      paras: [
        'Une nouvelle poche dans un pin déjà traité n’est pas forcément un raté : la forêt de Saint-Germain est à deux pas et une femelle franchit sans peine plusieurs kilomètres. Notre premier travail consiste à retrouver d’où vient la colonie.',
        'Pendant les **douze mois** qui suivent, tout arbre traité qui se regarnit de nids nous fait revenir : constat, puis intervention, selon les conditions du devis.',
      ],
    },
    pros: {
      titre: 'Écuries, syndics, écoles privées à Maisons-Laffitte : un traitement annuel des chenilles processionnaires',
      intro: 'Centres d’entraînement, copropriétés aux jardins étendus, établissements scolaires : nous bâtissons avec eux un programme annuel.',
      items: [
        { t: 'Écuries et centres d’entraînement', x: 'Recensement des chênes et des pins autour des boxes et des prés, passages en l’absence des chevaux, attestation à l’appui.' },
        { t: 'Syndics de copropriété', x: 'Diagnostic de chaque arbre, devis ligne à ligne, échenillage des parties communes et attestation pour le conseil syndical.' },
        { t: 'Écoles privées et crèches', x: 'Intervention avant la saison à risque, en dehors des heures de classe, cours et préaux arborés traités d’abord.' },
        { t: 'Grandes propriétés du Parc', x: 'Calendrier sur l’année, colliers pour les pins trop hauts, pièges à phéromones en été.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : freiner le retour des chenilles processionnaires à Maisons-Laffitte',
      items: [
        { t: 'Compter les poches en décembre', x: 'Les feuillus sont dégarnis et les nids du pin ressortent : envoyez-nous une photo.' },
        { t: 'Ceinturer le tronc avant février', x: 'Le collier doit être fixé avant la sortie des cortèges.' },
        { t: 'Suspendre les phéromones l’été', x: 'Chaque papillon mâle capturé, c’est une ponte de moins.' },
        { t: 'Poser les nichoirs à l’automne', x: 'Les mésanges les trouveront prêts à la saison des nids.' },
        { t: 'Choisir ses plantations', x: 'Près d’une terrasse, d’un jeu d’enfants ou d’un paddock, mieux vaut éviter pins, cèdres et chênes, recherchés par les processionnaires.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Maisons-Laffitte (78600) : nous intervenons 7j/7',
      paras: [
        'Un cortège devant le portail d’une école, une poche au-dessus d’un paddock, un chien qui vient de renifler une colonne : on parle d’**urgence**. Personne ou animal touché ? Le 15, le 112 ou le vétérinaire passent avant tout.',
        'Ensuite seulement vient l’arbre : photo par WhatsApp ou appel au **07 68 07 72 19**, et vous connaissez le prix du traitement avant le départ de notre **exterminateur de chenilles processionnaires**, équipé de sa perche télescopique et de sa tenue de protection.',
      ],
    },
    mairieNote: 'À Maisons-Laffitte, un arbre planté le long d’une rue, dans une école publique ou dans un jardin de la ville se signale à la **mairie**, garante de la réglementation sur son territoire. Si le nid se trouve dans le domaine du château ou en forêt de Saint-Germain, elle vous orientera vers le gestionnaire compétent.',
  },
}
export default fiche
