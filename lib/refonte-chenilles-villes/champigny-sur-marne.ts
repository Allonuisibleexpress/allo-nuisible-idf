// Chenilles processionnaires à Champigny-sur-Marne : refonte des pages chenilles par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94017 : 78 072 habitants, 11,30 km², 6 907 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/champigny-sur-marne.txt (Wikipédia : ville bordée des deux côtés par la Marne, à environ
// 800 m du bois de Vincennes depuis son extrémité ouest, la Marne marquant la limite avec Nogent-sur-Marne et Le Perreux-sur-Marne
// au nord et Saint-Maur-des-Fossés au sud, quatre ponts, première piste cyclable des bords de Marne du parc du Tremblay aux
// guinguettes de Joinville, huit conseils de quartier, 30,9 % de maisons et 67,8 % d’appartements en 2018, 37,0 % de logements
// sociaux, 44,9 % de propriétaires, tour Rodin de 1968 au Bois-l’Abbé, toponymie « champagne », état des quartiers en 1945
// dont le Bois-l’Abbé coupé pour le chauffage sous l’Occupation, cités-jardins de l’entre-deux-guerres, 20 écoles maternelles,
// 17 élémentaires, 7 collèges, festival Champigny Plage en juillet, foire aux cochons début novembre, zone industrielle du Plateau),
// OpenStreetMap via infos.py (parc du Tremblay, parc départemental du Plateau, île de Champigny), photos de infos.py,
// IGN BD Forêt V2 (0 ha de forêt de pins). Saint-Maurice : 5,7 km (dossier).
// Limitrophes confirmées par un dossier : Nogent-sur-Marne, Le Perreux-sur-Marne, Saint-Maur-des-Fossés (dossier de Champigny),
// Chennevières-sur-Marne (dossier de Chennevières), Le Plessis-Trévise (dossier du Plessis), Bry-sur-Marne (dossier de Bry).
// Villiers-sur-Marne : seulement « à proximité » dans le dossier de Villiers, non citée.
// Écarté : « quatre îles classées réserves » (absent de l’extrait Wikipédia), entreprises et établissements de santé privés nommés,
// personnes de l’histoire (maires, sculpteur, architecte), chiffres de l’économie, emplacement des squares dans un quartier
// (non donné par le dossier), festival Cour et Jardin (dernière édition en 2019), quartier prioritaire.
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94017', 'Champigny-sur-Marne')
const WIKI_CH = wiki('Champigny-sur-Marne', 'Marne, quartiers, logement, histoire des quartiers, écoles, festivités')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Une commune que la Marne longe sur deux côtés, des îles boisées, des tours et des cités-jardins, des pavillons de meulière derrière leurs haies : à Champigny-sur-Marne, la processionnaire du pin profite des arbres plantés seuls, celle du chêne des grands sujets de parc et de berge. Nous reconnaissons l’espèce, coupons et détruisons les nids, équipons les troncs de colliers, sans le moindre insecticide, arbre après arbre.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Champigny-sur-Marne (94500) : de la Marne au Plateau',
    paras: [
      'Les **78 072 Campinois** recensés par geo.api.gouv.fr se partagent **11,30 km²**, ce qui donne **6 907 habitants au km²**. Wikipédia décrit une ville que la **Marne** borde des deux côtés : au nord, l’eau fait frontière avec Le Perreux-sur-Marne et Nogent-sur-Marne ; au sud, avec Saint-Maur-des-Fossés. Son nom viendrait de « champagne », une plaine de craie autrefois couverte de vignes. En 1945 encore, les maraîchers tenaient les bords de Marne, les vignerons les coteaux, et le Plateau produisait des céréales.',
      'Ce passé agricole a laissé place à un tissu mêlé : en 2018, les appartements pesaient **67,8 %** du parc et les maisons **30,9 %**, selon Wikipédia. Côté forêt, la BD Forêt de l’IGN ne recense pas de forêt de pins à Champigny-sur-Marne. La processionnaire du pin vise donc des arbres isolés : pin de jardin, cèdre de propriété, sujet d’alignement ou de résidence. Le ministère de l’Agriculture explique pourquoi ces arbres-là : la femelle se guide sur les silhouettes qui ressortent sur un fond clair. La **processionnaire du chêne**, elle, n’a besoin que d’un chêne, et colle ses nids contre l’écorce.',
      'Installée à **Saint-Maurice**, à 5,7 kilomètres, notre **société de lutte contre les chenilles processionnaires** tranche d’abord une question : pin ou chêne ? La réponse fixe la saison, l’outil et le coût du traitement, qui démarre à **89 € TTC** pour un nid décroché depuis le sol ([nos interventions chenilles](/services/chenilles-processionnaires)). Le même technicien peut s’occuper des [frelons nichés dans un arbre à Champigny](/destruction-nid-frelon/champigny-sur-marne) ou des [guêpes installées dans une haie campinoise](/destruction-nid-guepes/champigny-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '800 m', texte: 'environ séparent l’extrémité ouest de Champigny du bois de Vincennes (Wikipédia), l’un des deux bois parisiens, avec celui de Boulogne, où la Ville de Paris signale la processionnaire du chêne.', source: WIKI_CH },
    { valeur: '30,9 %', texte: 'C’est la part des maisons dans le parc campinois de 2018 (Wikipédia). Sur chacune, le pin ou le chêne du fond de jardin est l’affaire de celui qui possède le terrain.', source: WIKI_CH },
    { valeur: '0 ha', texte: 'de forêt de pins inventorié par l’IGN dans sa BD Forêt pour la commune. Ici, le nid du pin se loge dans un arbre planté seul, chez un particulier ou au bord d’une allée.', source: IGN_BDFORET },
    { valeur: '4 à 8 mois', texte: 'c’est ce que dure, d’après le ministère de l’Agriculture, le développement d’une chenille du pin, découpé en cinq stades : la colonie née l’été occupe son arbre jusqu’au printemps.', source: DSF_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Champigny-sur-Marne : îles, vieux murs et squares, cinq endroits à examiner',
    intro: 'Bois-l’Abbé, Mordacs, Coeuilly-Village Parisien, Plateau-VDO, Quatre-Cités-Simonettes, Centre-Ville-Coteaux, Maroc, Tremblay-Polangis-Plant : Champigny compte huit conseils de quartier depuis 1996 (Wikipédia). La chenille, elle, ne connaît que les arbres bien exposés. Avant tout traitement, voici cinq lieux à examiner.',
    zones: [
      {
        nom: 'La Marne, ses deux rives et ses îles boisées',
        texte: 'Quatre ponts routiers encadrent la ville : celui de Nogent, celui du Petit-Parc, celui de Champigny et, juste à côté, celui de Joinville (Wikipédia). Champigny a ouvert la première piste cyclable communale des bords de Marne, à l’écart des voitures, qui file du **parc du Tremblay** jusqu’aux guinguettes joinvillaises. Sur ces rives et leurs **îles boisées**, d’avril à juillet, le moindre souffle arrache aux nids de chêne des poils capables de retomber à quelques centaines de mètres, selon Wikipédia.',
        photo: photoVille('champigny-sur-marne', 'ile-de-la-marne.jpg', 'Une île boisée au milieu de la Marne à Champigny-sur-Marne', 'Une **île boisée de la Marne** à Champigny : sur les berges d’en face, un chêne porteur de nids se repère avant de s’y adosser.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Champigny_-_Champigny-sur-Marne_(FR94)_-_2020-10-14_-_2.jpg'),
      },
      {
        nom: 'Les murs de moellons et les anciennes propriétés',
        texte: 'Rue Martelet, un long mur de moellons, des piliers et un portail rouge gardent un pavillon d’entrée. Quand un grand conifère dépasse d’une telle clôture, seul et en pleine lumière, il offre exactement le profil que cherche la femelle du pin : une silhouette détachée sur le ciel. Un voisin qui remarque les nids depuis le trottoir peut prévenir le propriétaire, photo en main.',
        photo: photoVille('champigny-sur-marne', 'mur-moellons-rue-martelet.jpg', 'Long mur de moellons, piliers et portail rouge devant le pavillon d’entrée du 23 rue Martelet à Champigny-sur-Marne', 'Un **mur de moellons rue Martelet** : derrière ces clôtures anciennes, un pin ou un cèdre en pleine lumière peut abriter des nids visibles du trottoir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_Entr%C3%A9e_23_Rue_Martelet_-_Champigny-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Le square Guynemer, grands arbres et aire de jeux',
        texte: 'De grands arbres, une pelouse, un chemin de terre, une aire de jeux clôturée : le **square Guynemer** résume ce que la commune doit surveiller au printemps. Wikipédia recense à Champigny **20 écoles maternelles** et **17 élémentaires** , et les enfants y passent après la classe. Un nid au-dessus d’un toboggan se signale aussitôt à la mairie, qui gère ces espaces.',
        photo: photoVille('champigny-sur-marne', 'square-guynemer.jpg', 'Grands arbres, pelouse, chemin de terre et aire de jeux clôturée au square Guynemer à Champigny-sur-Marne', 'Le **square Guynemer** et son aire de jeux : un nid au-dessus des agrès se signale à la mairie le jour où on le découvre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Guynemer_-_Champigny-sur-Marne_(FR94)_-_2021-05-05_-_1.jpg'),
      },
      {
        nom: 'Le square de Bir-Hakeim et les maisons de meulière',
        texte: 'Terrain sablé, bancs, haie touffue, deux maisons en meulière au fond : le **square de Bir-Hakeim** donne une idée des rues pavillonnaires campinoises. L’entre-deux-guerres a vu naître ici des cités-jardins, où maisons et petits immeubles à vocation sociale se partageaient jardins et ornements (Wikipédia). Quand l’hiver s’achève, les chenilles du pin quittent leur arbre en quête d’une terre tiède et meuble ; une bordure sablée, un massif ou un potager leur offrent ce sol d’enfouissement.',
        photo: photoVille('champigny-sur-marne', 'square-de-bir-hakeim.jpg', 'Terrain sablé, bancs, corbeilles et haie dense devant deux maisons en meulière au square de Bir-Hakeim à Champigny-sur-Marne', 'Le **square de Bir-Hakeim**, entre haie et meulière : en mars, une file de chenilles du pin cherche la terre meuble des bordures.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Bir_Hakeim_-_Champigny-sur-Marne_(FR94)_-_2021-05-05_-_1.jpg'),
      },
      {
        nom: 'Le square de la Paix-et-de-l’Amitié-entre-les-Peuples et ses jeunes plantations',
        texte: 'Une allée en pente, des pelouses, de jeunes arbres et des haies basses : ce square campinois montre l’autre visage du risque. Un jeune pin planté au milieu d’un gazon dégagé n’a rien d’un abri secret, et c’est justement pour cela qu’il attire les pondeuses. Le ministère de l’Agriculture précise qu’un pin entièrement défolié survit ; ce sont les promeneurs que ses poils menacent.',
        photo: photoVille('champigny-sur-marne', 'square-paix-amitie.jpg', 'Allée en pente, pelouses, jeunes arbres et haies basses au square de la Paix-et-de-l’Amitié-entre-les-Peuples à Champigny-sur-Marne', 'Le **square de la Paix-et-de-l’Amitié-entre-les-Peuples** : un jeune pin isolé sur une pelouse dégagée attire les papillons autant qu’un vieil arbre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Paix_Amiti%C3%A9_Entre_Peuples_-_Champigny-sur-Marne_(FR94)_-_2021-05-08_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Champigny-sur-Marne : distinguer l’espèce du pin et celle du chêne en quatre clichés',
    intro: 'Deux espèces urticantes, deux arbres, deux saisons. Avant la chenille, regardez les rameaux : aiguilles ou feuilles ? Le reste en découle, jusqu’au traitement. Pour comparer avec d’autres insectes, ouvrez notre [aide à l’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'La chaîne de chenilles du pin, nez contre queue',
        texte: 'L’ARS Île-de-France la décrit brunâtre, tachée de rougeâtre, couverte de poils, longue de **40 mm** au maximum. Une fois le cinquième stade atteint, la colonie abandonne son arbre en une chaîne continue, chaque chenille touchant la suivante, et gagne un sol meuble pour s’y enterrer, à faible profondeur. On s’écarte, on ne disperse rien.',
        photo: { ...PH_PROCESSION, legende: 'Une **chaîne de chenilles du pin** : à Champigny, elle traverse en fin d’hiver un trottoir du Plateau ou une allée de jardin de Coeuilly.' },
      },
      {
        nom: 'La poche de soie qui chauffe au bout du rameau',
        texte: 'Construite dès les premiers froids de **novembre**, la poche blanche se suspend à l’extrémité d’une branche orientée plein sud, « véritable radiateur solaire » d’après le ministère de l’Agriculture. À l’éclosion, une colonie compte en moyenne **200 chenilles**. Pins noirs, maritimes, sylvestres, et parfois cèdres, peuvent en porter (ARS Île-de-France).',
        photo: { ...PH_NID_PIN, legende: 'Une **poche d’hiver de processionnaire du pin** : début novembre, à l’époque de la foire aux cochons, les colonies campinoises commencent à tisser.' },
      },
      {
        nom: 'Le tapis de chenilles jaunâtres sur l’écorce du chêne',
        texte: 'D’après l’ARS, la chenille du chêne mesure jusqu’à **50 mm**, jaunâtre, avec une ligne foncée sur le dos. Elle ne vit que sur les chênes, en colonies de **centaines** d’individus serrés dans un nid de soie plaqué contre le tronc ou les charpentières. Pondus en juillet, ses œufs attendent le printemps pour éclore (Wikipédia), et la colonie reste fidèle à son chêne ([la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene)).',
        photo: { ...PH_CHENE_NID, legende: 'Un **tapis de chenilles du chêne** sur la soie de son nid : sur les berges campinoises, ce spectacle printanier s’observe de loin.' },
      },
      {
        nom: 'La colonne du chêne qui gravit le fût',
        texte: 'Sur le tronc, la colonne du chêne s’étire en rangs serrés et ne descend pas s’enterrer : elle se transforme en chrysalide sans quitter son nid, au mois de juin (Wikipédia). La Ville de Paris place ses premières processions entre mai et mi-juillet. Le risque principal vient des poils, d’environ 200 microns, que le vent arrache aux nids.',
        photo: { ...PH_CHENE_TRONC, legende: 'Chenilles du chêne **en colonne le long d’un fût** : dans un parc campinois, le vent peut rabattre ses poils sur la pelouse voisine.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Champigny-sur-Marne : calendrier, écoles, chiens et progression de l’espèce',
    paras: [
      'Voici l’année des processionnaires à Champigny, d’après l’agence régionale de santé. **Novembre** : la colonie du pin s’enferme dans sa poche de soie, au moment même où revient la foire aux cochons, tradition que Wikipédia fait remonter à 1563. **Janvier à mai** : pins à éviter, avec des chenilles au sol entre février et avril (ARS Auvergne-Rhône-Alpes). **Avril à juillet** : chênes à surveiller. **Juillet** : Champigny Plage anime la ville pendant une grande partie du mois, encore dans la période à risque du chêne. Notre planning de traitement s’y cale.',
      'Avec 20 écoles maternelles, 17 élémentaires, sept collèges et plusieurs lycées (Wikipédia), la ville compte des dizaines de cours où passent des enfants. Interrogé au Sénat, le ministère de la Santé a cité deux lieux où, si l’impact sanitaire est manifeste, on peut imposer la destruction des nids : la **cour d’école** et le **parc municipal**. Arbres des écoles publiques et des squares : la commune ; établissement privé : une entreprise spécialisée. Aux enfants, on répète qu’une chenille poilue, vivante ou morte, ne se prend pas dans la main.',
      'Promenade après promenade, les chiens campinois longent des arbres. L’ARS Île-de-France alerte sur les atteintes de la langue et des muqueuses chez le chien, le chat ou le cheval, avec un risque de nécrose. Salive qui coule, langue qui gonfle, souffle difficile : gants, pas de frottement, cabinet vétérinaire. Les deux centres antipoison vétérinaires (04 78 87 10 40, 02 40 68 77 40) répondent sept jours sur sept, entre 8 h 30 et minuit.',
      'Depuis les années soixante, l’espèce du pin gagne du terrain vers le nord ; Wikipédia signale sa présence francilienne en 2010. Ses effectifs varient par vagues : un à trois ans de pic, cinq à huit ans de répit (ministère de l’Agriculture). Quant à l’espèce du chêne, ses pullulations peuvent s’enchaîner sur quatre ou cinq années (Wikipédia) : fin mai 2026, la préfecture des Yvelines a fermé au public un secteur de la forêt de Rambouillet, jusqu’au premier jour de juin. Aucune technique n’interdit une nouvelle poussée : on recompte les nids chaque hiver, puis on décide du traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Champigny-sur-Marne (94500) : nos quatre étapes, du cliché au suivi',
    etapes: [
      { t: 'Un cliché à distance, un tarif connu d’avance', x: 'Sans passer sous l’arbre, photographiez-le en entier puis zoomez sur le nid, et envoyez le tout par WhatsApp. Ce cliché nous apprend l’essence, le compte des nids, leur hauteur et la façon d’accéder au terrain. Vous connaissez le montant avant notre venue : à partir de **89 € TTC** quand on atteint le nid depuis le sol, **149 € TTC** s’il faut déployer la perche télescopique, et **sur devis** pour une nacelle, une rangée d’arbres ou une résidence entière.' },
      { t: 'Le nid coupé, puis détruit', x: 'En tenue intégrale (combinaison, gants, masque, lunettes), notre technicien taille le rameau chargé ou décolle le nid de l’écorce, puis assure une destruction sécurisée qui empêche les poils de se disperser. L’hiver convient au pin, avant que la colonie ne descende ; le printemps et l’été, au chêne.' },
      { t: 'Collier sur le tronc, leurres pour l’été', x: 'Si la perche ne peut atteindre un nid de pin, un **écopiège** est fixé sur le tronc : la colonie en descente bute sur sa collerette et finit dans un sac de terre. Pendant l’été, les **pièges à phéromones** capturent les mâles, ce qui freine les pontes.' },
      { t: 'Planning, conseils, garantie', x: 'Le calendrier de l’an prochain vous est remis, avec des recommandations sur l’emplacement des **nichoirs à mésanges** et sur les arbres à privilégier. Garantie du **traitement** : **1 an**. Syndic ou bailleur obtiennent sur demande une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Champigny-sur-Marne (94500) : des Coteaux au Bois-l’Abbé, cinq scénarios',
    cas: [
      { t: 'Des poches blanches dans le pin d’un pavillon de Coeuilly', x: 'Janvier : deux nids dans un pin qui domine le jardin. Les chenilles sont encore dedans, c’est le moment de l’échenillage. Perche, destruction, et, si un rameau reste inaccessible, collier installé avant la fin de l’hiver. Tarif d’un nid perché : **149 € TTC** ; deux nids ou plus font l’objet d’un devis.' },
      { t: 'Une chaîne de chenilles devant un portail du Plateau', x: 'Mars : une file longe le trottoir vers une plate-bande. Mettez enfants et chien à l’abri, laissez-la passer intacte et prenez-la en photo à bonne distance. Le traitement cible ensuite l’arbre d’où elle descend, le vôtre ou celui d’à côté : derniers nids enlevés, collier prévu pour l’an prochain.' },
      { t: 'Un nid de chêne au pied d’une tour du Bois-l’Abbé', x: 'Juin : une plaque de soie sur un chêne de la résidence, au-dessus du chemin des enfants. Le locataire écrit au bailleur, photo datée jointe ; le bailleur nous charge de l’**élimination des nids**, attestation à la clé. Un chêne de grande taille peut exiger une nacelle, chiffrée sur devis.' },
      { t: 'Le chien revenu des bords de Marne, la langue enflée', x: 'Il s’agit d’abord d’une **urgence** vétérinaire : on le manipule ganté, sans frotter sa gueule, et l’on file chez le vétérinaire. Ensuite seulement vient l’arbre : dans votre jardin, nous intervenons ; sur une berge ou dans un parc public, prévenez la mairie.' },
      { t: 'Un vieux nid desséché dans le cèdre d’une ancienne propriété', x: 'Gris, vide, en apparence inerte : il reste pourtant urticant, rappelle l’ARS Île-de-France, puisque ses poils gardent leur pouvoir plusieurs années. Le cèdre est le dernier choix des pondeuses du pin, mais il en reçoit. Il part avec les mêmes précautions qu’un nid occupé.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Champigny-sur-Marne : préfet, commune, Département, bailleur, qui intervient ?',
    paras: [
      'Un décret du printemps 2022, le n° 2022-686, a ajouté les deux processionnaires à la liste du code de la santé publique qui recense les espèces dangereuses pour la santé quand elles prolifèrent (article D. 1338-1). C’est au **préfet** de fixer par arrêté, département par département, les mesures de lutte, en vertu de l’article R. 1338-4 ; le **maire** veille à leur application locale, comme le prévoit l’article R. 1338-8. Pour l’ARS Île-de-France, il s’agit d’espèces indigènes : on réduit le risque sanitaire, on ne cherche pas à les éliminer.',
      'À Champigny, un nid ne se traite pas de la même façon selon l’endroit. Rues, écoles publiques et squares : la commune et ses agents. Parc départemental du Plateau : le Département, son gestionnaire. Jardin privé : l’ARS conseille une entreprise spécialisée, que le propriétaire mandate et paie pour le **traitement** ; **44,9 %** des Campinois possèdent leur logement, selon Wikipédia.',
      'La ville compte **37,0 %** de logements sociaux (Wikipédia) : dans ces ensembles, le **bailleur** commande lui-même l’échenillage des arbres partagés ; en copropriété, le **syndic**. Exemple voisin : depuis le 30 juin 2026, l’arrêté n° 2026-206 de Fresnes exige des propriétaires, syndics et bailleurs qu’ils surveillent régulièrement leurs arbres et, face à une infestation à risque, qu’ils confient le traitement à une entreprise spécialisée. Pour Champigny-sur-Marne, renseignez-vous en mairie.',
    ],
  },
  faq: [
    { q: 'Coeuilly, Maroc ou Bois-l’Abbé : le prix d’un retrait de nid change-t-il selon le quartier ?', a: 'Non. Partout dans la commune, le retrait démarre à **89 € TTC** pour un nid que l’on atteint du sol et passe à **149 € TTC** avec la perche télescopique ; nacelle ou arbres multiples : devis gratuit ([nos prix détaillés](/tarifs/chenilles-processionnaires)).' },
    { q: 'Locataire d’une tour du Bois-l’Abbé, qui fait enlever le nid accroché à l’arbre devant l’entrée ?', a: 'Le bailleur, propriétaire des espaces verts de la résidence. Écrivez-lui en joignant une photo datée ; il nous commande l’échenillage et conserve l’attestation. En attendant, éloignez les enfants du tronc.' },
    { q: 'Le Bois-l’Abbé porte le nom d’un bois : en reste-t-il des arbres à surveiller ?', a: 'Selon Wikipédia, ce bois a servi de bois de chauffage pendant l’Occupation et n’existait quasiment plus en 1945. Aujourd’hui, les arbres à examiner sont ceux plantés autour des immeubles, sur les pelouses et le long des allées.' },
    { q: 'Je cours sur la piste des bords de Marne entre le parc du Tremblay et Joinville : que changer au printemps ?', a: 'Ne faites pas vos étirements contre un chêne garni de soie et contournez toute file au sol. Au retour, douchez-vous en rinçant bien les cheveux (Santé.fr) et passez votre tenue en machine à plus de 60 °C, conseil de l’ARS Auvergne-Rhône-Alpes.' },
    { q: 'Le grand cèdre de mon jardin de Coeuilly peut-il héberger des chenilles ?', a: 'Oui, même si c’est le dernier choix de la processionnaire du pin, loin derrière le pin noir, le maritime, le sylvestre et le pin d’Alep (ministère de l’Agriculture). À Versailles, notre chantier filmé a d’ailleurs fini dans des cèdres.' },
    { q: 'Un nid dans le parc départemental du Plateau : qui prévenir ?', a: 'Un parc départemental relève du Département du Val-de-Marne. Signalez le nid à la mairie, qui transmettra, et ajoutez-le sur la plateforme nationale de signalement citée par l’ARS.' },
    { q: 'Champigny est à 800 m du bois de Vincennes : les chenilles du chêne viennent-elles de là ?', a: 'Dans Paris, la Ville ne recense la processionnaire du chêne que dans deux bois, Vincennes et Boulogne. Aucun indice ne relie pour autant un nid campinois à ce bois : l’espèce s’installe sur tout chêne qui lui convient. C’est l’arbre de votre jardin qu’il faut inspecter.' },
    { q: 'Je cultive un potager au Maroc, ancien quartier de maraîchers : mes légumes risquent-ils quelque chose ?', a: 'L’ARS Île-de-France demande, à proximité d’un arbre infesté, de bien rincer la récolte et de renoncer à y faire sécher le linge. Au printemps, récoltez ganté, et faites enlever les nids à la source.' },
    { q: 'Un pin pousse dans la cour de l’école maternelle de ma fille : que peut faire la mairie ?', a: 'L’arbre d’une école publique dépend de la commune : c’est à elle d’agir. Pour le ministère de la Santé, une cour d’école fait justement partie des endroits où l’enlèvement des nids peut devenir obligatoire. Prévenez la direction de l’école et la mairie, cliché à l’appui.' },
    { q: 'Les chenilles du chêne sont-elles encore là pendant Champigny Plage, en juillet ?', a: 'Oui, l’ARS Île-de-France étend jusqu’en juillet la période sensible sous les chênes, et les poils restent dans les nids après le départ des papillons. Installez-vous loin d’un tronc couvert de soie.' },
    { q: 'À quel moment poser un écopiège sur le pin de mon jardin ?', a: 'Avant la descente des chenilles, donc en fin d’hiver, et sur un pin portant au moins un nid trop haut pour la perche. La collerette conduit les chenilles dans un sac de terre ; ce collier ne dispense pas de retirer les nids accessibles.' },
    { q: 'Combien de temps les poils restent-ils dangereux ?', a: 'L’ARS Île-de-France parle de plusieurs années : nids désertés, cocons et terre d’enfouissement gardent leurs poils. Son homologue d’Auvergne-Rhône-Alpes évoque des mois de pouvoir urticant une fois les chenilles parties. Un vieux nid se retire donc en tenue complète.' },
    { q: 'Mes yeux piquent après avoir taillé une haie sous un pin : que faire ?', a: 'Ne vous frottez pas les yeux. Santé.fr indique qu’une conjonctivite peut apparaître 1 à 4 heures après l’exposition. Le centre antipoison (01 40 05 48 48) ou un médecin vous conseilleront ; si la respiration devient difficile, composez le 15 ou le 112.' },
    { q: 'Quels signes chez mon chien après une promenade près d’un arbre infesté ?', a: 'Une salivation abondante, une langue ou une face qui gonfle, une respiration difficile, des yeux irrités (préfecture des Yvelines). Gants enfilés, ne frottez pas, et contactez immédiatement un vétérinaire.' },
    { q: 'Pourquoi n’utilisez-vous pas de produit en pulvérisation ?', a: 'Le Bacillus thuringiensis, épandu sur les jeunes chenilles, existe : produit phytosanitaire, il est absent de notre offre. Chez nous, tout se fait à la main et au matériel : nids retirés, colliers, phéromones, nichoirs.' },
    { q: 'Abattre mon pin réglerait-il le problème des chenilles ?', a: 'Rarement : selon le ministère de l’Agriculture, une défoliation, même complète, ne tue pas l’arbre, et un papillon peut venir de quelques kilomètres. Un échenillage chaque hiver, et d’autres essences près des terrasses, donnent de meilleurs résultats.' },
    { q: 'Pourquoi certaines années sont-elles sans nids, d’autres envahies ?', a: 'La processionnaire du pin alterne des pics de un à trois ans et des accalmies de cinq à huit ans (ministère de l’Agriculture) ; l’espèce du chêne enchaîne parfois plusieurs années fastes.' },
    { q: 'Les mésanges suffisent-elles à protéger mon jardin ?', a: 'Elles aident. D’après la Ville de Paris, qui a installé des nichoirs à Bagatelle et au Pré Catelan, une seule mésange consomme jusqu’à 500 chenilles en une journée. Le retrait des nids reste pourtant nécessaire.' },
    { q: 'Travaillez-vous dans les communes limitrophes de Champigny-sur-Marne ?', a: 'Oui. Rive nord de la Marne : [Le Perreux-sur-Marne](/chenilles-processionnaires/le-perreux-sur-marne) et [Nogent-sur-Marne](/chenilles-processionnaires/nogent-sur-marne). Rive sud : [Saint-Maur-des-Fossés](/chenilles-processionnaires/saint-maur-des-fosses). Touchent aussi Champigny [Chennevières-sur-Marne](/chenilles-processionnaires/chennevieres-sur-marne), qui partage avec elle le quartier du Bois-l’Abbé, [Le Plessis-Trévise](/chenilles-processionnaires/le-plessis-trevise) et [Bry-sur-Marne](/chenilles-processionnaires/bry-sur-marne).' },
    { q: 'Samedi soir, un nid surplombe le toboggan : venez-vous en urgence à Champigny ?', a: 'Oui : soirées, samedis et dimanches font partie de nos horaires. Chenilles en file devant une école, nid au-dessus des jeux : c’est bien une **urgence**. Le prix vous est annoncé dès réception de la photo par WhatsApp, ou pendant l’appel au 07 68 07 72 19.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_CH,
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
      titre: 'Chenilles processionnaires à Champigny-sur-Marne (94500) : sept repères pour l’année',
      points: [
        '**Deux saisons sensibles** selon l’ARS : janvier-mai sous les pins, avril-juillet sous les chênes.',
        '**L’IGN ne compte aucune pinède** sur la commune : le pin à surveiller est celui du jardin ou de la résidence.',
        '**Une ville à deux visages** : pavillons et cités-jardins d’un côté, grands ensembles de l’autre.',
        '**Tarifs** : à partir de 89 € TTC, 149 € TTC quand la perche s’impose, nacelle sur devis ([voir les prix](/tarifs/chenilles-processionnaires)).',
        '**Sans insecticide** : nids coupés et détruits, colliers sur les troncs, phéromones, nichoirs.',
        '**Qui agit ?** Commune ou Département pour les arbres publics ; propriétaire, syndic ou bailleur pour les autres.',
        '**Traitement garanti un an**, attestation remise aux gestionnaires, départ de Saint-Maurice, à 5,7 km.',
      ],
    },
    barometre: 'Sur les chenilles, nos données viennent des agences régionales de santé d’Île-de-France et d’Auvergne-Rhône-Alpes, de Santé.fr, du ministère de l’Agriculture, de la Ville de Paris et de Wikipédia ; sur Champigny, de geo.api.gouv.fr, de l’IGN et de Wikipédia. Pour réduire les nids d’une saison à l’autre : [traitement et prévention des chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    interventionNote: 'Notre vidéo de référence vient de Versailles : un pin puis des cèdres débarrassés de leurs nids grâce à la perche télescopique, nacelle inutile. Le cas d’un nid de chêne collé au fût est traité dans [comment retirer à la main un nid de processionnaire du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Nids coupés, troncs ceinturés, papillons piégés : le traitement des chenilles processionnaires à Champigny-sur-Marne',
      intro: 'Pin de pavillon à Coeuilly, chêne d’une résidence du Bois-l’Abbé, cèdre d’une vieille propriété : l’espèce et la hauteur du nid décident de l’outil et de la saison.',
      items: [
        { t: 'Le retrait des nids', x: 'Coupe ou décrochage, depuis le sol ou au bout de la perche télescopique, puis destruction qui retient les poils. Wikipédia situe le meilleur moment pour le pin au matin d’une nuit fraîche ; la Ville de Paris enlève les nids du chêne quand le printemps s’achève ou que l’été commence, dans les lieux publics.' },
        { t: 'Le collier écopiège', x: 'Cerclant le fût avant la descente, il stoppe la colonie et l’envoie dans un sac lesté de terre. Il prend le relais là où la perche ne monte pas.' },
        { t: 'Les pièges à phéromones', x: 'L’ARS Auvergne-Rhône-Alpes recommande de les suspendre en août autour des arbres : ils piègent les mâles et font baisser les pontes.' },
        { t: 'Mésanges et chauves-souris', x: 'Nichoirs à mésanges, prédatrices des chenilles âgées ; gîtes à chauves-souris, chasseuses de papillons : un coup de main, rien de plus.' },
        { t: 'Ce que nous ne proposons pas', x: 'Pas de Bacillus thuringiensis : cette pulvérisation phytosanitaire contre les jeunes chenilles existe, elle ne figure pas à notre catalogue. Pas de nid jeté au sol non plus.' },
      ],
    },
    pourquoi: {
      titre: 'Six engagements de la société de lutte contre les chenilles processionnaires qui intervient à Champigny-sur-Marne',
      items: [
        { t: 'Le prix en premier', x: '89 € TTC au minimum, 149 € TTC si la perche sort, devis gratuit sur photo pour le reste.' },
        { t: 'Le bon arbre, la bonne saison', x: 'Pin ou chêne : nous adaptons le calendrier du traitement à l’espèce.' },
        { t: 'Pas de poils laissés derrière nous', x: 'Destruction sécurisée des nids, jamais de nid secoué au-dessus d’un jardin.' },
        { t: 'Une tenue de protection complète', x: 'Combinaison, gants, masque, lunettes : à chaque nid.' },
        { t: 'Le suivi de l’année suivante', x: 'Colliers, leurres, nichoirs, planning : on prépare déjà la saison prochaine.' },
        { t: 'Une équipe voisine', x: 'De Saint-Maurice, à 5,7 km, nous arrivons vite à Champigny, 7j/7.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Champigny-sur-Marne : que faire face aux chenilles',
      faire: [
        'Faire une photo de l’arbre **sans s’en approcher**.',
        'Tenir les **enfants et les animaux** à bonne distance.',
        'Décrocher les draps et le **linge** étendus près de l’arbre.',
        'Laver la **récolte du potager** avant de la consommer.',
        'Laver au-delà de 60 °C les **vêtements** portés dehors.',
      ],
      eviter: [
        '**Écraser ou balayer** une procession.',
        'Asperger le nid au **jet d’eau**.',
        'Prendre en main une chenille ou un nid, **même sec**.',
        'Porter les doigts à ses **yeux** avant de s’être lavé les mains.',
        'Autoriser le chien à **lécher** ou flairer le sol sous l’arbre.',
      ],
      note: 'Pour comprendre ce qui se passe à chaque stade de la colonie : [notre article sur le cycle et les dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    },
    tarifsIntro: 'Espèce, nombre de nids, hauteur : à Champigny-sur-Marne, ces trois données font le prix du traitement. Décrocher une poche à hauteur d’épaule dans un jardin du Maroc n’exige pas le matériel qu’impose le sommet d’un grand pin de propriété. Le montant est donné sur photo, avant le déplacement.',
    garantie: {
      titre: 'Champigny-sur-Marne : notre garantie si un nid de chenilles revient',
      paras: [
        'Un nid qui réapparaît sur un arbre traité ne signifie pas que le travail a été mal fait : la femelle du pin peut voler quelques kilomètres, et l’espèce peut essaimer à 5 ou 6 km en milieu ouvert. Première étape : retrouver l’origine de cette nouvelle colonie.',
        'Pendant **un an**, si de nouveaux nids apparaissent sur les arbres traités, nous revenons, constatons et intervenons dans les conditions du devis.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, établissements : organiser le traitement des chenilles processionnaires à Champigny-sur-Marne',
      intro: 'Avec 37,0 % de logements sociaux et 67,8 % d’appartements (Wikipédia), une large part des arbres campinois relève de gestionnaires.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Inventaire des arbres des résidences, interventions planifiées, attestation pour chaque site.' },
        { t: 'Syndics de copropriété', x: 'Devis arbre par arbre, retrait des nids des espaces communs, attestation pour l’assemblée générale.' },
        { t: 'Écoles privées, crèches, centres de loisirs', x: 'Passage avant la saison à risque, hors présence des enfants, cours et jardins en priorité.' },
        { t: 'Zones d’activités du Plateau', x: 'Parkings et abords plantés de la zone industrielle : calendrier annuel, colliers, phéromones.' },
      ],
    },
    prevention: {
      titre: 'Limiter le retour des chenilles processionnaires à Champigny-sur-Marne après notre passage',
      items: [
        { t: 'Le comptage de décembre', x: 'Arbres feuillus dénudés, poches du pin bien visibles : on note chaque nid.' },
        { t: 'Le collier de fin d’hiver', x: 'Il cueille au passage les colonies que la perche n’a pas atteintes.' },
        { t: 'Les leurres d’août', x: 'Moins de mâles, donc moins d’accouplements et de pontes pour l’hiver venu.' },
        { t: 'Le nichoir d’automne', x: 'Posé avant la saison des nids, il peut accueillir au printemps des mésanges charbonnières, mangeuses de chenilles des derniers stades.' },
        { t: 'Le bon arbre au bon endroit', x: 'À côté des jeux d’enfants : ni pin, ni cèdre, ni chêne, mais d’autres essences.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Champigny-sur-Marne (94500) : intervention rapide, 7j/7',
      paras: [
        'Chenilles alignées le long de la grille d’une maternelle, nid au-dessus des jeux d’une résidence, chien qui a croqué une chenille : voilà de vraies **urgences**. Une personne qui suffoque appelle d’abord le 15 ou le 112.',
        'Quant à l’arbre, un cliché WhatsApp ou un coup de fil au **07 68 07 72 19** suffit : la **société de lutte contre les chenilles processionnaires** chiffre le traitement sans se déplacer, puis un **exterminateur de chenilles processionnaires** quitte Saint-Maurice, perche télescopique et combinaison à bord.',
      ],
    },
    mairieNote: 'Nid repéré sur un arbre d’alignement, un square ou une école publique de Champigny-sur-Marne ? La **mairie** reçoit le signalement et fait respecter les règles sur la commune. Le parc départemental du Plateau relève du Département. En complément, la plateforme nationale de signalement que cite l’ARS enregistre l’observation.',
  },
}
export default fiche
