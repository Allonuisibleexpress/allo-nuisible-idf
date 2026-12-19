// Chenilles processionnaires à Bry-sur-Marne : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94015 : 18 503 habitants, 3,34 km², 5 546 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/bry-sur-marne.txt (Wikipédia : Marne au nord et à l’ouest ; île d’Amour et île du Moulin ;
// Le Perreux-sur-Marne à l’ouest, Noisy-le-Grand au nord, Villiers-sur-Marne à l’est, Champigny-sur-Marne au sud ; village primitif
// autour d’un port et d’un bac, le long de la Grande Rue, de la rue du Four et du bas de l’avenue du Général-Leclerc ; église de 1130 ;
// domaine seigneurial (deux tiers de la commune) loti en 1859, la commune devenant résidentielle ; lotissements de La Pépinière (1892),
// du parc du château (1896) et de la Garenne (1899), résidences secondaires ; lieu-dit la Garenne au nord-est, îles et bords de Marne
// au sud-ouest ; premier pont en 1831, second en 1873 ; mairie de 1866 agrandie en 1901 ; 35,3 % de maisons, 61,6 % d’appartements,
// 64,4 % de propriétaires (44,8 % dans le Val-de-Marne) en 2020, 18,03 % de HLM en 2019 ; RER A ; future gare Villiers-Champigny-Bry ;
// INA dans les hauts de Bry, studios (8 plateaux, 13 ha) ; écoles Henri-Cahn (collège et élémentaire), Paul-Barillet (Hauts de Bry),
// Louis-Daguerre, Jules-Ferry, Étienne-de-Silhouette (ex-écoles de la Pépinière), institut privé dans le château ; centre équestre
// municipal ; boulodrome au square De Lattre de Tassigny ; fête de la musique place Devinck et au square ; Salon national des artistes
// animaliers de mi-novembre à mi-décembre à l’hôtel de Malestroit, face à la mairie ; nom issu du celtique Briw, « pont ou passage »),
// OpenStreetMap via infos.py (parc des Coudrais, île du Moulin, square De Lattre de Tassigny), photos de infos.py,
// IGN BD Forêt V2 (0 ha de forêt de pins). Saint-Maurice : 6,3 km (dossier).
// Limitrophes confirmées par Wikipédia (Bry) : Le Perreux-sur-Marne, Champigny-sur-Marne, Villiers-sur-Marne (pages chenilles),
// Noisy-le-Grand (sans page chenilles). Pas de page chenilles Val-de-Marne : aucun lien département.
// Photos : bord-de-marne, ile-du-moulin, parc-des-coudrais, rue-du-four inédites sur les pages refondues de la ville ;
// ecole-henri-cahn reprise une fois (page cafards), aucune autre photo ne couvrant les écoles.
// Écarté : personnes de l’histoire (seigneurs, châtelaine, inventeur du diorama, restaurateurs), groupe gestionnaire d’un hôpital,
// propriétaires des studios, essences des arbres des îles, des berges et du parc des Coudrais (non données), emplacement du parc des
// Coudrais et des écoles dans un quartier (non donné), nombre de lits de l’hôpital (absent de l’extrait), date de la fête de la musique.
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94015', 'Bry-sur-Marne')
const WIKI_BRY = wiki('Bry-sur-Marne', 'Marne et îles d’Amour et du Moulin, logement en 2020, parcs, écoles, communes voisines')
const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Une rivière qui ferme la ville sur deux côtés, deux îles, des coteaux découpés en lotissements depuis 1859 et plus d’un logement sur trois doté d’un terrain : à Bry-sur-Marne, les deux processionnaires urticantes ne manquent pas d’arbres isolés. Une photo nous suffit pour nommer l’espèce ; ensuite nous décrochons et détruisons les poches de soie, puis ceinturons les troncs d’écopièges : aucun produit n’est pulvérisé.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Bry-sur-Marne (94360) : coteaux, jardins et rives de Marne',
    paras: [
      'Bry-sur-Marne, c’est **18 503 habitants**, **3,34 km²** et **5 546 personnes au kilomètre carré** selon geo.api.gouv.fr. La Marne trace sa limite nord puis sa limite ouest, et deux îles lui appartiennent, l’une dite d’**Amour**, l’autre du **Moulin**, selon Wikipédia. Le basculement date de 1859 : les héritiers du domaine seigneurial, étendu alors sur les deux tiers de la commune, le divisent en parcelles, et le village agricole devient résidentiel. Trois autres lotissements suivent avant 1900, La Pépinière en 1892, le parc du château quatre ans plus tard, la Garenne en 1899, conçus comme maisons de villégiature pour Parisiens aisés.',
      'Héritage de cette histoire : **35,3 %** de maisons individuelles en 2020. Côté forêt, en revanche, l’inventaire BD Forêt de l’IGN n’a aucune pinède à signaler sur la commune. La chenille du pin y vit donc d’arbres plantés un par un, ceux des jardins, des résidences, des rues et des berges. Cela lui convient : le Département de la santé des forêts observe que la femelle, avant de pondre, s’oriente vers une silhouette d’arbre détachée sur un fond clair, d’où des nids groupés sur les sujets solitaires et en lisière. Sa cousine reste fidèle à un unique hôte, le chêne.',
      'Notre **société de lutte contre les chenilles processionnaires**, installée à **Saint-Maurice** (6,3 km), ouvre chaque dossier par la même question, posée sur photo : résineux ou chêne ? La réponse fixe le mois, l’outil, ainsi que le coût du traitement : **89 € TTC** au minimum quand un nid se décroche sans perche ([le service chenilles](/services/chenilles-processionnaires)). Autres occupants indésirables des arbres bryards : les [nids de guêpes à Bry](/destruction-nid-guepes/bry-sur-marne) et les [frelons de Bry](/destruction-nid-frelon/bry-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '35,3 %', texte: 'de maisons individuelles parmi les logements de Bry en 2020 (Wikipédia). Un pin ou un chêne planté sur leur terrain est l’affaire de leur propriétaire.', source: WIKI_BRY },
    { valeur: '0 ha', texte: 'de pinède bryarde dans l’inventaire forestier de l’IGN : les colonies du pin se rabattent sur des arbres isolés, exactement ceux qu’elles recherchent.', source: IGN_BDFORET },
    { valeur: '2 îles', texte: 'rattachées à la commune, Amour et Moulin de leurs noms (Wikipédia). Les poils d’un nid de chêne se jouent de l’eau : l’air les transporte sur plusieurs dizaines à centaines de mètres.', source: WIKI_BRY },
    { valeur: '1 à 4 heures', texte: 'suffisent pour qu’un poil arrivé dans l’œil déclenche une conjonctivite, d’après Santé.fr ; sur la peau, la réaction se manifeste dans les 8 heures.', source: SANTE_FR },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Bry-sur-Marne : rivière, îles, parc, vieux bourg, écoles, le tour de la ville en cinq arrêts',
    intro: 'Trois espaces verts figurent sur OpenStreetMap à Bry : le parc des Coudrais, l’île du Moulin et le square De Lattre de Tassigny. S’y ajoutent les berges, un noyau médiéval et plusieurs écoles. La processionnaire, elle, ne connaît qu’un critère : un arbre seul et bien exposé. Cinq arrêts pour apprendre à regarder avant de réclamer un traitement.',
    zones: [
      {
        nom: 'Côté rivière : ponts, passerelle et sentiers ombragés',
        texte: 'Au nord comme à l’ouest, la Marne borne Bry. On la franchit par un pont dont la première version remonte à 1831 et la seconde à 1873, ou par la **passerelle** que Wikipédia range parmi les monuments locaux. Sous la voûte des berges défilent coureurs, familles et chiens. Si l’un des chênes riverains porte entre avril et juillet une plaque soyeuse sur son écorce, mieux vaut pique-niquer plus loin : une rafale détache des poils, et les chiens restent en laisse.',
        photo: photoVille('bry-sur-marne', 'bord-de-marne.jpg', 'Sentier ombragé qui longe la Marne sous les arbres, à Bry-sur-Marne', 'Promenade au fil de la **Marne** : d’avril à juillet, coup d’œil aux troncs avant d’étaler la couverture.', 'Aridd', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bord_de_Marne_%C3%A0_Bry-sur-Marne.jpg'),
      },
      {
        nom: 'Deux îles bryardes, des jardins encerclés par l’eau',
        texte: 'Amour, Moulin : deux îles bryardes. Wikipédia rapporte qu’elles formaient jadis, avec les bords de Marne du sud-ouest, un hameau distinct du village serré autour de l’église. Dans un jardin insulaire, tout est lisière, et un arbre dressé au-dessus de l’eau se découpe sur le ciel : la cible que vise la femelle du pin entre fin juin et mi-août. En décembre, on dénombre depuis la rive d’en face les boules blanches des cimes.',
        photo: photoVille('bry-sur-marne', 'ile-du-moulin.jpg', 'Rives et jardins arborés de l’île du Moulin, au milieu de la Marne', 'L’**île du Moulin** : sur un arbre dégagé au-dessus de l’eau, une poche d’hiver se repère de loin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Moulin_-_Bry-sur-Marne_(FR94)_-_2021-03-25_-_1.jpg'),
      },
      {
        nom: 'Statue, pelouses et plates-bandes au parc des Coudrais',
        texte: 'Au **parc des Coudrais**, l’un des trois espaces verts cartographiés par OpenStreetMap, une statue domine des massifs plantés. Or une colonie du pin au terme de son cinquième stade cherche précisément une terre tiède, facile à creuser, pour s’y enfouir à faible profondeur (ministère de l’Agriculture) ; ce sol garde ensuite des poils, avertit l’ARS Île-de-France. Un nid aperçu dans le parc : on prévient la mairie en précisant quel arbre, cliché joint.',
        photo: photoVille('bry-sur-marne', 'parc-des-coudrais.jpg', 'Statue dressée sur une colonne parmi les massifs plantés du parc des Coudrais, à Bry-sur-Marne', 'Au **parc des Coudrais**, une plate-bande ensoleillée peut attirer en mars une colonie du pin en quête de terre meuble.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Statue_Femme_Parc_Coudrais_-_Bry-sur-Marne_(FR94)_-_2022-02-13_-_1.jpg'),
      },
      {
        nom: 'Rue du Four, Grande Rue : le village né du bac',
        texte: 'Avant les lotissements, Bry tenait en quelques rues : un port, un bac tenu par les seigneurs, une église élevée en 1130, des maisons alignées sur trois voies, Grande Rue, **rue du Four** et bas de l’avenue du Général-Leclerc, d’après Wikipédia. Ce cœur ancien conserve grilles, haies épaisses et arbres de belle taille. Qu’un pin ou un cèdre dépasse d’un mur clair, plein sud, et il réunit tout ce qu’exige une ponte estivale ; un chêne de cour, lui, s’inspecte au printemps, écorce comprise.',
        photo: photoVille('bry-sur-marne', 'rue-du-four.jpg', 'Grille, haie taillée et grands arbres au bord de la rue du Four, dans le vieux Bry-sur-Marne', 'La **rue du Four** : les grands arbres des propriétés anciennes se surveillent depuis le trottoir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Four_-_Bry-sur-Marne_(FR94)_-_2022-02-13_-_2.jpg'),
      },
      {
        nom: 'Récréations sous surveillance : Henri-Cahn, Paul-Barillet, Louis-Daguerre',
        texte: 'Wikipédia énumère le collège et l’élémentaire **Henri-Cahn**, **Paul-Barillet** (groupe scolaire des Hauts de Bry), puis Louis-Daguerre, la maternelle Jules-Ferry, Étienne-de-Silhouette, que l’on appelait écoles de la Pépinière, plus un institut privé logé dans le château. À la question écrite d’un sénateur, le ministère de la Santé a répondu que la destruction des nids pouvait être imposée en cas d’impact sanitaire manifeste, avec deux exemples à l’appui : le parc municipal et la cour d’école. Côté public, la commune organise le traitement ; côté privé, l’établissement mandate une entreprise.',
        photo: photoVille('bry-sur-marne', 'ecole-henri-cahn.jpg', 'École Henri-Cahn à Bry-sur-Marne, façade de briques, porte cintrée et fenêtres en arc', 'Devant l’**école Henri-Cahn** : un arbre de cour qui porte des nids se signale aussitôt à la direction.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cole_Cahn_Bry_Marne_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre clichés pour distinguer les chenilles processionnaires à Bry-sur-Marne, du pin au chêne',
    intro: 'Avant l’insecte, regardez l’arbre : des aiguilles désignent la processionnaire du pin, à craindre de janvier à mai ; un feuillage de chêne, sa cousine, présente entre avril et juillet selon l’ARS. Le traitement diffère selon le cas. Un doute sur une autre petite bête ? Notre [outil d’identification](/identifier-nuisible) vous aide.',
    items: [
      {
        nom: 'La file indienne brune qui quitte le pin',
        texte: 'Teinte brun noirâtre, taches rougeâtres, 40 mm au maximum aux deux derniers stades (Wikipédia). Après quatre à huit mois passés dans l’arbre, la colonie descend en cordon, chaque chenille collée à la précédente, à la recherche d’un sol tiède et meuble ; l’ARS Auvergne-Rhône-Alpes situe ces sorties de février à avril. Son portrait complet : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
        photo: { ...PH_PROCESSION, legende: 'Un cordon de **chenilles du pin** en marche : sur les coteaux bryards, on le croise en fin d’hiver au travers d’une allée.' },
      },
      {
        nom: 'La poche soyeuse perchée en bout de rameau',
        texte: 'Commencée aux premières gelées de novembre, tournée plein soleil, elle sert de radiateur à une colonie d’environ 200 jeunes chenilles à l’éclosion (ministère de l’Agriculture). Pin noir, sylvestre, maritime, parfois cèdre : l’ARS Île-de-France la place à l’extrémité des branches exposées. Désertée, elle demeure dangereuse au toucher (Wikipédia).',
        photo: { ...PH_NID_PIN, legende: 'Une **poche d’hiver du pin** à l’extrémité d’un rameau : en décembre, elle tranche sur les branches dénudées des jardins bryards.' },
      },
      {
        nom: 'La colonie jaunâtre blottie contre l’écorce du chêne',
        texte: 'Robe jaunâtre barrée d’une ligne sombre, jusqu’à 50 mm selon l’ARS ; gris argenté et 25 à 35 mm au dernier stade d’après Wikipédia. Elle ne se nourrit que de chêne et vit à plusieurs **centaines** dans une toile plaquée sur le fût ou les grosses branches. Ses touffes de poils microscopiques, de 200 microns environ, sont emportées par l’air ; la nymphose se déroule dans ce nid en juin.',
        photo: { ...PH_CHENE_NID, legende: 'Une **colonie du chêne** sur sa toile : à Bry, un chêne de résidence ou de bord de Marne se contrôle d’avril à juillet.' },
      },
      {
        nom: 'La montée en rangs serrés le long d’un fût de chêne',
        texte: 'La Ville de Paris situe ses premières processions entre mai et la mi-juillet. Elles touchent peu le sol, puisque cette espèce ne s’enterre pas (ARS Auvergne-Rhône-Alpes) : le danger circule par l’air, depuis les nids et les files. Les œufs déposés en juillet n’éclosent qu’au printemps d’après (Wikipédia).',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **montée de chenilles du chêne** sur l’écorce : en juin, près des berges, le vent emporte leurs poils au-delà de l’arbre.' },
      },
    ],
  },
  local: {
    titre: 'Vivre à Bry-sur-Marne avec les chenilles processionnaires : salon d’hiver, musique de juin, chevaux et chiens',
    paras: [
      'Le calendrier sanitaire régional, superposé à l’agenda bryard. Mi-novembre, quand le Salon national des artistes animaliers s’ouvre dans l’hôtel de Malestroit, bâtiment qui fait face à l’hôtel de ville (Wikipédia), les colonies du pin terminent leur tissage. Entre janvier et mai, prudence sous les résineux, avec des descentes en fin d’hiver. D’avril à juillet, l’alerte passe aux chênes : la fête de la musique, place Devinck et au square De Lattre-de-Tassigny, tombe en plein dedans. D’où notre ordre de marche : échenillage hivernal, colliers posés avant les descentes, toiles du chêne retirées aux beaux jours.',
      'Pour les écoliers, une consigne unique : aucune chenille ne se ramasse, même immobile. L’ARS Île-de-France ajoute de ne pas traîner sous les pins durant les cinq premiers mois, ni sous les chênes entre avril et juillet, de couvrir bras et jambes, de ne pas porter les doigts aux yeux. Si l’exposition a eu lieu, Santé.fr conseille une douche, cheveux bien rincés, et des habits lavés tout de suite ; un ruban adhésif décolle les poils restés sur la peau (ARS Auvergne-Rhône-Alpes).',
      'Wikipédia mentionne un **centre équestre municipal**, et les berges attirent les promeneurs de chiens. Or l’ARS Île-de-France compte chevaux, chiens et chats parmi les victimes possibles : la langue et les muqueuses peuvent aller jusqu’à se nécroser. Bave en excès, gonflement, souffle court : la préfecture des Yvelines en fait des signaux d’alerte. Gants pour toucher l’animal, puis vétérinaire, ou l’un des deux centres antipoison vétérinaires, joignables de 8 h 30 à minuit : **04 78 87 10 40** d’un côté, **02 40 68 77 40** de l’autre.',
      'Certaines années flambent. Le ministère de l’Agriculture décrit, pour l’espèce du pin, des poussées de un à trois ans séparées par cinq à huit ans d’accalmie ; côté chêne, Wikipédia évoque des pullulations sur quatre ou cinq ans d’affilée. En mai 2026, la préfecture des Yvelines a même fermé au public un secteur de la forêt de Rambouillet où pullulait la processionnaire du chêne. Comme aucune méthode n’empêche un retour (ministère de l’Agriculture), l’inspection reprend chaque hiver, et le traitement avec elle si besoin.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Bry-sur-Marne (94360) : notre méthode en quatre temps',
    etapes: [
      { t: 'Deux photos, un tarif', x: 'Deux images prises à distance, l’une de l’arbre, l’autre du nid, transmises par WhatsApp. Sur ces clichés, nous lisons l’espèce, comptons les poches, estimons leur hauteur et le chemin jusqu’au jardin. Vous savez ce que coûtera le traitement avant toute visite : **dès 89 € TTC** si la poche est à hauteur d’homme, **149 € TTC** lorsqu’il faut déployer la perche télescopique, **sur devis** dès qu’il faut une nacelle, qu’il y a plusieurs arbres ou qu’il s’agit d’une copropriété.' },
      { t: 'Sous combinaison, le décrochage', x: 'Combinaison fermée jusqu’au cou, gants, masque et lunettes : ainsi protégé, notre intervenant sectionne la branche du pin chargée de soie ou détache la toile du chêne, puis la détruit de manière sécurisée, sans laisser filer de poils. Les résineux s’échenillent en saison froide, colonie encore perchée ; les chênes, entre le printemps et l’été.' },
      { t: 'Écopiège et leurres', x: 'Une poche hors de portée ? Avant la descente, un **écopiège** enserre le tronc : sa collerette canalise la file jusqu’à un sac garni de terre. Aux beaux jours, nous suspendons des **pièges à phéromones** qui retiennent les papillons mâles, d’où des pontes en baisse.' },
      { t: 'Calendrier, garantie, attestation', x: 'Vous gardez un planning de l’an prochain, quelques recommandations pour installer des **nichoirs à mésanges** et la liste des essences à tenir loin des terrasses. Garantie du **traitement** : **un an**. Le syndic ou le bailleur peut obtenir une attestation écrite.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Bry-sur-Marne (94360) : cinq cas concrets, des quais aux coteaux',
    cas: [
      { t: 'Trois boules blanches au sommet d’un pin, sur un coteau', x: 'En janvier, un habitant aperçoit depuis sa terrasse trois nids à la cime de son pin. Les colonies n’ont pas encore quitté leur abri : c’est la période indiquée pour la perche télescopique, suivie d’une destruction sécurisée et, si une poche résiste, d’un collier sur le fût avant mars. **149 € TTC** pour un nid perché ; pour trois, un devis.' },
      { t: 'Un cordon de chenilles le long d’une allée, près de la Marne', x: 'Mars : la file glisse vers une plate-bande. Enfants et chien rentrent, personne ne balaie ni n’arrose, une photo est prise à distance. Le traitement remonte ensuite à l’arbre d’origine : poches encore en place décrochées, fût ceinturé pour l’an prochain. La plate-bande, elle, reste à éviter.' },
      { t: 'Une toile sur le chêne d’une copropriété', x: 'Juin, résidence voisine de la gare du RER A : une mère de famille remarque une nappe soyeuse sur le chêne qui surplombe le toboggan. Elle prévient le syndic par écrit, cliché daté joint ; à charge pour lui de nous commander l’**élimination des nids**, puis d’archiver l’attestation. Si le chêne est très haut, une nacelle s’impose, chiffrée sur devis.' },
      { t: 'Un chien qui bave en rentrant des berges', x: 'Priorité à l’animal, c’est une **urgence** : gants pour le tenir, surtout pas de frottement sur la langue, direction le vétérinaire. Nous n’intervenons qu’ensuite, et seulement si les chenilles viennent de votre terrain ; pour un arbre de berge ou de parc public, la mairie doit être avertie.' },
      { t: 'Un vieux nid gris dans le cèdre d’une maison ancienne', x: 'Il pend depuis l’hiver dernier et semble inerte. Erreur : selon l’ARS Île-de-France, un nid déserté garde ses poils irritants des années durant. Le cèdre, hôte que la processionnaire du pin choisit en dernier lieu (ministère de l’Agriculture), se traite comme un pin : retrait sous protection complète.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Bry-sur-Marne : arbre public, jardin privé, copropriété, à qui revient la charge ?',
    paras: [
      'Un texte de 2022, le **décret n° 2022-686** daté du 25 avril, a fait entrer les deux processionnaires dans la liste de l’article D. 1338-1, qui recense au code de la santé publique les espèces nuisibles à la santé humaine. Dans chaque département concerné, un arrêté du **préfet** définit prévention et lutte (article R. 1338-4) ; sur le terrain communal, leur application incombe au **maire** (article R. 1338-8). Selon l’ARS Île-de-France, on vise le risque sanitaire, pas la disparition d’insectes indigènes.',
      'À Bry, arbres de voirie, cours des écoles publiques et espaces verts municipaux dépendent donc de la mairie, qui les confie à des agents formés et équipés. Un arbre privé se traite par une entreprise spécialisée (ARS). Comme **64,4 %** des Bryards possédaient leur logement en 2020, bien au-dessus des 44,8 % du Val-de-Marne (Wikipédia), c’est en général au propriétaire du pavillon de commander le **traitement** et d’en régler la facture.',
      'Les **appartements**, 61,6 % des logements en 2020, ont leurs arbres dans des espaces communs : le **syndic** décide. Pour le parc HLM, 18,03 % des logements en 2019 (Wikipédia), c’est le bailleur. Un exemple val-de-marnais montre jusqu’où une commune peut aller : à **Fresnes**, un arrêté du 30 juin 2026 (n° 2026-206) impose aux propriétaires, syndics et bailleurs de garder un œil sur leurs arbres et, en cas d’infestation dangereuse, de recourir à une entreprise spécialisée. Ce texte reste fresnois ; la mairie de Bry vous dira si une règle existe chez elle.',
    ],
  },
  faq: [
    { q: 'Retirer un nid de chenilles processionnaires à Bry-sur-Marne : combien ça coûte ?', a: 'Un nid qui s’attrape sans perche : à partir de **89 € TTC**. Un nid haut, retiré à la perche télescopique : **149 € TTC**. Nacelle, nids multiples ou copropriété : **devis** gratuit, transmis avant de venir ([grille des prix](/tarifs/chenilles-processionnaires)).' },
    { q: 'J’habite côté quai, face à la rivière : mes arbres attirent-ils davantage les chenilles ?', a: 'Un arbre seul au bord de l’eau se détache sur le ciel, profil que recherchent les femelles du pin (ministère de l’Agriculture). Inspectez vos résineux en décembre, vos chênes dès avril, et rentrez le linge les jours de vent au printemps.' },
    { q: 'Mon jardin se trouve sur l’île du Moulin ou l’île d’Amour : comment se passe l’intervention ?', a: 'Comme ailleurs, à ceci près que l’accès se prépare. Envoyez des photos des arbres et indiquez comment rejoindre la parcelle : nous adaptons le matériel de traitement. Un nid repéré l’hiver se décroche avant la descente de mars.' },
    { q: 'Un nid dans le parc des Coudrais : qui prévenir ?', a: 'La mairie de Bry-sur-Marne, en désignant l’arbre concerné et en joignant un cliché. Les arbres publics sont confiés à des agents communaux formés et équipés (ARS Île-de-France). D’ici là, les enfants jouent ailleurs.' },
    { q: 'Un pin pousse près de la cour d’Henri-Cahn ou de Paul-Barillet : quels recours ?', a: 'Prévenez par écrit le directeur ou la directrice, ainsi que la mairie. L’arbre d’une école publique appartient à la commune, qui organise son traitement. Le ministère de la Santé a d’ailleurs cité la cour d’école en précisant dans quels lieux détruire les nids pouvait être imposé.' },
    { q: 'Je monte au centre équestre municipal : quels risques pour mon cheval ?', a: 'L’ARS Île-de-France inclut les chevaux parmi les animaux touchés, langue et muqueuses en tête. De janvier à mai, évitez qu’il broute sous un pin, d’avril à juillet sous un chêne, et faites venir le vétérinaire si ses lèvres enflent.' },
    { q: 'Fête de la musique au square De Lattre-de-Tassigny : y a-t-il un risque sous les arbres ?', a: 'Juin appartient à la saison du chêne. Repérez d’éventuelles plaques de soie sur les troncs avant de vous asseoir ; si vous en voyez, éloignez-vous et signalez-les aux organisateurs, car le vent arrache les poils des nids.' },
    { q: 'J’habite une copropriété voisine de la gare RER : qui s’occupe du chêne des espaces verts ?', a: 'Pour une copropriété, le **syndic** ; pour un logement social, le bailleur. Adressez-lui un courrier avec un cliché daté. Il passe commande, et l’attestation que nous lui remettons peut être affichée dans le hall.' },
    { q: 'Les grands arbres des maisons anciennes du vieux Bry sont-ils concernés ?', a: 'S’il s’agit de pins, de cèdres ou de chênes, oui. Le ministère de l’Agriculture classe les préférences de ponte : pin noir d’abord, puis maritime, sylvestre, d’Alep, et le cèdre en dernier ressort. Sur notre chantier vidéo de Versailles, la perche a d’ailleurs servi dans des cèdres.' },
    { q: 'Aucune pinède selon l’IGN : pourquoi trouve-t-on des nids à Bry ?', a: 'Parce qu’un pin isolé suffit. La femelle peut couvrir quelques kilomètres avant de pondre (ministère de l’Agriculture), et Wikipédia signale une dispersion de 5 à 6 km en milieu ouvert. Jardins, résidences et berges fournissent les arbres.' },
    { q: 'Nos locaux sont dans les hauts de Bry : un suivi annuel est-il possible ?', a: 'Oui, sous forme de contrat de traitement annuel : relevé des pins et des chênes, retrait des nids en saison, écopièges, phéromones l’été, attestation à chaque passage. Le devis se construit arbre par arbre.' },
    { q: 'J’ai un potager sur les coteaux : que faire si un arbre voisin est infesté ?', a: 'Lavez fruits et légumes avant de les consommer et renoncez à faire sécher le linge dehors, recommande l’ARS Île-de-France. Une terre meuble au soleil peut aussi servir de refuge à une colonie du pin : jardinez ganté après le passage d’une procession.' },
    { q: 'Une éruption après contact : pour combien de temps ?', a: 'D’après l’ARS Auvergne-Rhône-Alpes, les boutons surviennent une à douze heures après le contact, puis peuvent durer 10 à 18 jours. Ruban adhésif pour ôter les poils, douche, linge lavé à plus de 60 °C ; consultez si cela empire.' },
    { q: 'Un vieux nid sec tombé sur la pelouse peut-il encore piquer ?', a: 'Oui : l’ARS Île-de-France rappelle que nids vides, cocons et terres d’enfouissement restent urticants des années. Pas de tondeuse, pas de râteau : il se retire sous protection, comme pour tout traitement.' },
    { q: 'À quel moment installer des pièges à phéromones ?', a: 'En août, autour des arbres, conseille l’ARS Auvergne-Rhône-Alpes, pendant le vol des papillons du pin (fin juin à mi-août selon le ministère de l’Agriculture). Ils piègent les mâles ; les nids déjà tissés, eux, restent à retirer.' },
    { q: 'Pourquoi ne traitez-vous pas avec un produit pulvérisé ?', a: 'Le Bacillus thuringiensis s’emploie contre les jeunes chenilles, avant les processions. Il s’agit d’un produit phytosanitaire, absent de nos prestations. Notre traitement reste mécanique : décrochage des nids, colliers, leurres, nichoirs.' },
    { q: 'Des mésanges ou des chauves-souris au jardin, ça aide ?', a: 'En complément. La Ville de Paris attribue à une mésange jusqu’à 500 chenilles avalées par jour ; les chauves-souris, selon Wikipédia, chassent les papillons. Un nichoir installé à l’automne ne dispense pas d’écheniller.' },
    { q: 'Quels numéros garder sous la main en cas de contact ?', a: 'Gêne respiratoire, malaise allergique : **15** ou **112**, et **114** pour les personnes sourdes ou malentendantes. Boutons ou œil irrité : votre médecin ou, au **01 40 05 48 48**, le centre antipoison. Pour un animal : le vétérinaire.' },
    { q: 'Travaillez-vous autour de Bry-sur-Marne ?', a: 'Oui. À l’ouest, [Le Perreux-sur-Marne](/chenilles-processionnaires/le-perreux-sur-marne) ; [Villiers-sur-Marne](/chenilles-processionnaires/villiers-sur-marne) côté est ; au sud, [Champigny-sur-Marne](/chenilles-processionnaires/champigny-sur-marne) : trois communes limitrophes qui ont leur page. Au nord, Noisy-le-Grand est elle aussi desservie depuis Saint-Maurice.' },
    { q: 'Samedi soir, des chenilles devant une école : venez-vous à Bry ?', a: 'Oui : sept jours sur sept, soirées et week-ends inclus. Procession au pied d’une école, poche de soie qui surplombe un bac à sable, chien ayant léché une chenille : nous traitons ces appels en **urgence**. WhatsApp ou 07 68 07 72 19 : vous connaissez le tarif avant que nous partions.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_BRY,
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
      titre: 'Chenilles processionnaires à Bry-sur-Marne (94360) : sept repères avant d’agir',
      points: [
        '**Deux calendriers** : côté pins, janvier à mai ; côté chênes, avril à juillet (ARS Île-de-France).',
        '**Pas de pinède** recensée par l’IGN à Bry : l’espèce du pin s’installe sur des sujets isolés.',
        '**Rives, îles, coteaux** : chaque arbre isolé et ensoleillé intéresse les femelles l’été.',
        '**Prix** : dès 89 € TTC, 149 € TTC à la perche télescopique, devis au-delà ([les tarifs](/tarifs/chenilles-processionnaires)).',
        '**Lutte mécanique** : poches décrochées, colliers, leurres et nichoirs.',
        '**Domaine public** : mairie de Bry. **Terrain privé** : son propriétaire, le syndic ou le bailleur.',
        '**Douze mois de garantie**, attestation remise aux gestionnaires, Saint-Maurice à 6,3 km, 7j/7.',
      ],
    },
    barometre: 'D’où viennent nos chiffres ? Pour les chenilles : Wikipédia, la Ville de Paris, le ministère de l’Agriculture, Santé.fr et les agences régionales de santé d’Île-de-France et d’Auvergne-Rhône-Alpes. Pour Bry : Wikipédia, OpenStreetMap, inventaire forestier de l’IGN, geo.api.gouv.fr. Les gestes de saison sont réunis dans [traitement et prévention des chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    interventionNote: 'Notre chantier filmé se déroule à Versailles : un pin d’abord, des cèdres ensuite, et des nids retirés depuis le sol à l’aide de la perche télescopique, sans nacelle. Pour l’espèce du chêne : [comment retirer à la main un nid collé au tronc](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Chenilles processionnaires à Bry-sur-Marne : échenillage, collier, leurres, nos outils de traitement',
      intro: 'Pin de berge, chêne de résidence, cèdre de vieille maison : à Bry, le traitement se règle sur l’espèce, la saison, la hauteur des poches et la façon d’atteindre l’arbre.',
      items: [
        { t: 'Décrocher, puis détruire', x: 'Chaque poche, attrapée de la main ou au bout de la perche, est coupée puis détruite sans dispersion de poils. Wikipédia recommande l’échenillage hivernal des pins, de préférence après une nuit froide ; la toile du chêne s’enlève quand le printemps s’achève ou que l’été commence.' },
        { t: 'Le collier écopiège', x: 'Fixée autour du fût, sa collerette mène les chenilles en descente dans un sac de terre. On le pose quand l’hiver se termine, sur les pins dont la cime échappe à la perche.' },
        { t: 'Le piégeage des mâles', x: 'Pendant l’été, des diffuseurs de phéromones attirent les papillons mâles dans un piège ; faute d’accouplement, les pontes reculent.' },
        { t: 'Mésanges et chauves-souris', x: 'La mésange charbonnière s’attaque aux chenilles des derniers stades, la chauve-souris aux papillons (Wikipédia). Un renfort pour les jardins des coteaux, pas une solution à lui seul.' },
        { t: 'Nos exclusions', x: 'Le Bacillus thuringiensis reste hors de notre offre (c’est un produit phytosanitaire). Aucune poche n’est abandonnée au pied de l’arbre.' },
      ],
    },
    pourquoi: {
      titre: 'Vos arbres à Bry-sur-Marne : ce qui distingue notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Prix sur photo', x: 'Un nid bas à partir de 89 € TTC, un nid haut à 149 € TTC, et un devis gratuit dans les autres cas.' },
        { t: 'Bonne espèce, bonne saison', x: 'Pin ou chêne : nous le disons avant de nous déplacer.' },
        { t: 'Aucun poil semé', x: 'Destruction sécurisée de chaque poche décrochée.' },
        { t: 'Équipement intégral', x: 'Combinaison, gants, masque, lunettes : jamais l’un sans les autres.' },
        { t: 'Suivi d’une saison à l’autre', x: 'Planning, colliers, leurres et nichoirs pour l’hiver suivant.' },
        { t: 'Proximité', x: 'Saint-Maurice n’est qu’à 6,3 km de Bry, et nous roulons aussi le dimanche.' },
      ],
    },
    attente: {
      titre: 'Chenilles repérées à Bry-sur-Marne : que faire en attendant notre venue ?',
      faire: [
        'Photographier l’arbre **à distance**, tronc et nid visibles.',
        'Garder **petits et animaux** loin du tronc.',
        'Rentrer les **draps** et vêtements étendus près de l’arbre.',
        'Passer sous l’eau les **légumes** et fruits du jardin.',
        'Mettre en machine, à plus de 60 °C, les **affaires** portées au jardin.',
      ],
      eviter: [
        '**Balayer** une file ou passer la tondeuse dessus.',
        'Viser le nid au **tuyau** ou au bâton.',
        'Ramasser un nid ou un cocon, **même desséché**.',
        'Porter les mains aux **yeux** après le jardinage.',
        'Laisser le chien **fouiner** au pied du tronc.',
      ],
      note: 'Le cycle en détail, du papillon au nid : [chenilles processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    },
    tarifsIntro: 'Le tarif d’un traitement à Bry-sur-Marne dépend de l’espèce en cause, du compte des poches, de la hauteur à atteindre et de l’accès. Un pin perché au bout d’un jardin en pente, ou sur une île, demande davantage qu’un arbre bas sur rue. Le montant est communiqué sur photo.',
    garantie: {
      titre: 'Nouveaux nids à Bry-sur-Marne ? Ce que prévoit notre garantie d’un an',
      paras: [
        'Une poche réapparue ne prouve pas un travail bâclé : une femelle peut voler quelques kilomètres jusqu’à son arbre de ponte (ministère de l’Agriculture), et les jardins bryards se touchent. Première étape : retrouver l’origine de la colonie.',
        'Durant **douze mois**, si un arbre traité porte à nouveau une poche, nous repassons pour constater puis intervenir dans les conditions fixées par le devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, établissements de Bry-sur-Marne : planifier le traitement des chenilles processionnaires sur l’année',
      intro: 'Les appartements font 61,6 % des logements bryards (Wikipédia) : leurs gestionnaires, comme les sites d’activité, gagnent à planifier.',
      items: [
        { t: 'Syndics de copropriété', x: 'Repérage des arbres porteurs, chiffrage individuel, décrochage en parties communes, attestation pour l’assemblée.' },
        { t: 'Bailleurs sociaux', x: 'Calendrier commun à leurs résidences de la ville, justificatif par adresse.' },
        { t: 'Crèches et établissements privés', x: 'Visite avant janvier côté pins, avant avril côté chênes, hors présence des enfants.' },
        { t: 'Entreprises', x: 'Terrains arborés des hauts de Bry : planning annuel, colliers et leurres.' },
      ],
    },
    prevention: {
      titre: 'Bry-sur-Marne : freiner le retour des chenilles processionnaires d’une année sur l’autre',
      items: [
        { t: 'En décembre, lever les yeux', x: 'Les feuillus nus dégagent la vue sur les poches d’hiver des pins.' },
        { t: 'Avant mars, ceinturer', x: 'Le collier complète le traitement et stoppe les colonies issues des nids restés trop hauts.' },
        { t: 'En août, piéger', x: 'Les leurres retiennent les mâles et font baisser les pontes.' },
        { t: 'À l’automne, loger les mésanges', x: 'Un nichoir posé tôt sera occupé au printemps.' },
        { t: 'À la plantation, réfléchir', x: 'Pins, cèdres et chênes, hôtes des deux espèces, loin des terrasses et des jeux.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Bry-sur-Marne (94360) : une intervention rapide, 7j/7',
      paras: [
        'Une poche de soie qui pend au-dessus d’une glissière, une procession qui longe une école, un chien revenu des berges la gueule enflée : voilà des situations d’**urgence**. Quand quelqu’un suffoque ou présente une allergie sévère, on compose d’abord le 15 ou le 112.',
        'Pour l’arbre, une photo par WhatsApp ou un coup de fil au **07 68 07 72 19** : notre **société de lutte contre les chenilles processionnaires** chiffre aussitôt le traitement ; l’**exterminateur de chenilles processionnaires** prend la route de Bry, perche télescopique et combinaison à bord.',
      ],
    },
    mairieNote: 'Arbre de rue, de berge, de parc communal ou de cour d’école publique à Bry-sur-Marne : le nid se déclare en **mairie**, garante de l’application des règles de lutte. L’ARS Île-de-France rappelle par ailleurs qu’il existe, à l’échelle nationale, un dispositif de signalement.',
  },
}
export default fiche
