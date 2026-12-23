// Chenilles processionnaires à Combs-la-Ville : refonte des pages chenilles par ville (23/12/2026).
// Angle de la page : le jardin de maison et la lisière (forêt de Sénart, bois, plateau cultivé, vallée de l’Yerres), planter, tailler, se promener.
// Faits sur la ville : geo.api.gouv.fr (77122, 23 350 habitants, 14,52 km²), dossier maquettes/outils/derat-blocs/dossiers/combs-la-ville.txt
// (extrait Wikipédia : localisation, communes limitrophes, Yerres et ru de Ganisse, occupation des sols 2018, ZNIEFF, espaces verts,
// monuments, toponymie, agriculture), Insee RP 2023, espaces verts OpenStreetMap, photo Commons de la rue des Acacias (pins visibles),
// IGN BD Forêt V2 (0 ha). Écartés : essences de la forêt de Sénart (non précisées dans le dossier), commerces et personnes nommés,
// parc Mennechy et la Clavellière (emplacement et contenu inconnus).
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('77122', 'Combs-la-Ville')
const WIKI_CLV = wiki('Combs-la-Ville', 'localisation, communes limitrophes, Yerres, occupation des sols, espaces verts, toponymie, agriculture')
const INSEE_CLV: Source = { label: 'Insee, dossier complet, Combs-la-Ville (77122) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77122' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'La forêt de Sénart d’un côté, l’Yerres au nord, les champs de la Brie à l’est et au sud : à Combs-la-Ville, les lisières encadrent la ville. C’est là, et sur les arbres isolés, que les chenilles processionnaires trouvent leurs arbres. Pin de pelouse ou chêne de fond de jardin, nous reconnaissons l’espèce, retirons les nids et vous aidons à choisir ce que vous planterez ensuite.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Combs-la-Ville (77380) : des jardins entre forêt et plateau',
    paras: [
      'Le nom de la ville vient du celtique « cumba », une vallée. Le paysage lui donne raison : la rivière de l’**Yerres** borde le nord, la **forêt de Sénart** ferme l’ouest, le plateau de Brie s’ouvre à l’est et au sud. Sur **14,52 km²**, la commune compte **23 350 habitants** (Insee). En 2018, les terres arables couvraient encore 46,3 % du territoire et les forêts 7,9 %, d’après Wikipédia. Entre les deux, une longue suite de bordures.',
      'La maison y garde l’avantage, de peu : **5 100 maisons** pour 4 876 appartements en 2023. L’Insee compte les murs, pas les arbres, mais chaque propriétaire peut faire l’inventaire du sien. Un pin sur la pelouse ? Un cèdre près de l’allée ? Un chêne en limite de terrain ? Les trois méritent un contrôle annuel. La BD Forêt de l’IGN ne recense pas de forêt de pins à Combs-la-Ville : c’est donc l’arbre d’ornement, seul ou en petit groupe, qu’il faut surveiller.',
      'Allo Nuisible IDF est une **société de lutte contre les chenilles processionnaires** installée à Saint-Maurice (94). Notre exterminateur se rend chez vous 7j/7 avec sa perche et sa tenue de protection. Pour un nid accessible, le retrait et la destruction coûtent **dès 89 € TTC**. Diagnostic, échenillage, colliers, pièges et conseils de plantation : le détail du traitement se trouve sur notre page [service chenilles processionnaires](/services/chenilles-processionnaires).',
    ],
  },
  chiffres: [
    { valeur: '5 100', texte: 'maisons à Combs-la-Ville, 50,7 % des logements en 2023. Ce chiffre ne dit rien du nombre de jardins, encore moins de pins : il rappelle que la décision revient ici à des particuliers.', source: INSEE_CLV },
    { valeur: '44,1 %', texte: 'des résidences principales datent de 1971 à 1990. Un arbre planté à cette époque peut avoir dépassé le toit, donc être sorti du champ de vision.', source: INSEE_CLV },
    { valeur: '46,3 %', texte: 'de terres arables en 2018. En terrain ouvert, un pin isolé se détache sur le ciel et devient un repère pour le papillon femelle.', source: WIKI_CLV },
    { valeur: '150 à 220', texte: 'œufs dans une seule ponte de processionnaire du pin. Une femelle suffit à installer une colonie dans un arbre jusque-là indemne.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Pins, chênes, lisières : où surveiller les chenilles processionnaires à Combs-la-Ville',
    intro: 'Cinq paysages, du plus évident au plus discret. Le premier montre de vrais pins ; les autres sont des endroits où l’essence des arbres reste à vérifier sur place. Aucun n’est désigné comme infesté.',
    zones: [
      {
        nom: 'Rue des Acacias : à quoi ressemble un arbre hôte',
        texte: 'Malgré son nom, cette rue en pente longe une pelouse où se dressent de grands pins sombres. Voilà le type d’arbre à passer en revue entre novembre et février : silhouette dégagée, branches au soleil, herbe rase au pied. Placez-vous de l’autre côté de la chaussée et observez les extrémités des rameaux, une à une. Rien de blanc ? Tant mieux, et rendez-vous l’hiver suivant. Une boule de soie ? Une photo, et le responsable du terrain est prévenu.',
        photo: photoVille('combs-la-ville', 'rue-pins.jpg', 'Grands pins sur une pelouse au bord de la rue des Acacias, à Combs-la-Ville', 'De **grands pins rue des Acacias** : une photo pour apprendre à reconnaître l’arbre, pas pour signaler un nid. On l’observe de loin, l’hiver.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Acacias_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'Les bords de l’Yerres : la fraîcheur, mais quels arbres ?',
        texte: 'Saules, lierre et prairie composent la rive sur les photos. Le saule n’accueille ni l’une ni l’autre des processionnaires, ce qui rassurera les habitués des promenades le long de la rivière. Restent les chênes, à repérer un par un sur le chemin. La vallée est classée parmi les zones d’intérêt pour la faune et la flore : on y reste sur le sentier, on ne touche à rien, et l’on signale à la mairie un nid placé au-dessus du passage.',
        photo: photoVille('combs-la-ville', 'yerres-1.jpg', 'L’Yerres entre des arbres penchés et une prairie verte à Combs-la-Ville', 'L’**Yerres** et sa prairie : les saules ne sont pas en cause. Un chêne en bord de sentier, lui, se regarde d’avril à juillet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Yerres_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'La Fresnaye : un château, une pelouse, des balcons',
        texte: 'Le château de la Fresnaye s’élève au milieu d’immeubles récents à toits mansardés. Une pelouse ouverte, des allées, des fenêtres tout autour : l’endroit résume la vie en résidence. Chacun profite des arbres, un gestionnaire en répond. Si vous habitez une copropriété de ce genre, demandez au syndic la liste des conifères et des chênes de la parcelle. Une demi-page suffit, et elle fait gagner un hiver le jour où un nid apparaît.',
        photo: photoVille('combs-la-ville', 'fresnaye.jpg', 'Façade claire du château de la Fresnaye, pelouse et immeubles voisins à Combs-la-Ville', 'Le **château de la Fresnaye** et sa pelouse : dans une résidence, savoir quels arbres sont des pins ou des chênes, c’est la moitié du travail.', 'Yulyan', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_la_Fresnaye_%C3%A0_Combs-la-Ville.JPG'),
      },
      {
        nom: 'Le vieux bourg, autour du clocher carré',
        texte: 'La rue de Sommeville descend vers l’église Saint-Vincent entre des platanes et des maisons anciennes. Le platane ne fait pas partie des arbres recherchés par les processionnaires. Derrière les façades, en revanche, des jardins invisibles de la rue peuvent cacher un vieux conifère. Vous avez acheté une maison de bourg avec un grand arbre dont personne ne connaît le nom ? Envoyez une photo des aiguilles ou des feuilles avant de l’inscrire sur votre liste de surveillance.',
        photo: photoVille('combs-la-ville', 'rue-clocher.jpg', 'Platanes et maisons anciennes dans la rue qui descend vers le clocher de Combs-la-Ville', 'Vers l’**église Saint-Vincent** : les platanes sont hors de cause, les jardins cachés derrière les maisons méritent un coup d’œil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Sommeville_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_4.jpg'),
      },
      {
        nom: 'Le long de la voie ferrée : des arbres que personne ne regarde',
        texte: 'La ligne de Paris à Lyon passe entre des talus couverts de végétation, avec quelques conifères en arrière-plan. Aucun promeneur n’y va : un nid pourrait y passer inaperçu. Si votre jardin touche un talus, surveillez-le depuis votre fenêtre. N’entrez jamais sur l’emprise ferroviaire pour prendre une photo : notez l’adresse la plus proche et confiez le signalement à la mairie, qui trouvera le bon interlocuteur.',
        photo: photoVille('combs-la-ville', 'voie-ferree-1.jpg', 'Voies ferrées entre un talus broussailleux et de grands conifères à Combs-la-Ville', 'Les **talus de la voie ferrée** : on les observe de chez soi, au zoom. L’accès est interdit et la photo n’en vaut pas le danger.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ligne_Ferroviaire_Paris_Lyon_Marseille_Saint_Charles_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle chenille processionnaire dans mon jardin de Combs-la-Ville ? Le pin et le chêne en images',
    intro: 'Aiguilles ou feuilles : la réponse tient dans la main. Ramassez ce qui est tombé loin de l’arbre, comparez, puis regardez l’image correspondante. Un autre insecte vous intrigue au potager ? Ouvrez [identifier un nuisible](/identifier-nuisible).',
    items: [
      {
        nom: 'Le pin au printemps : la marche vers la terre meuble',
        texte: 'Une plate-bande retournée, un carré de potager, le pied d’une haie exposée au soleil : c’est ce que cherchent les chenilles du pin en quittant l’arbre. Elles s’y enterrent à quelques centimètres pour se transformer. Certaines y restent un an de plus, précise le ministère de l’Agriculture. Le jardinier retiendra l’endroit et n’y plantera rien à mains nues : les poils subsistent aussi dans les sites d’enfouissement.',
        photo: { ...PH_PROCESSION, legende: 'Des **chenilles du pin en marche** : dans un jardin de Combs-la-Ville, elles visent la terre légère. Suivez-les des yeux, jamais de la bêche.' },
      },
      {
        nom: 'Le pin en hiver : un ballot de soie dans les aiguilles',
        texte: 'Après la chute des feuilles, le reste du jardin s’éclaircit et le conifère se voit mieux. Un ballot de soie à l’extrémité d’un rameau, plein soleil, ne laisse guère de doute. Les chenilles ont éclos à la fin de l’été, puis se sont réunies là pour passer l’hiver. Leur développement complet demande de **4 à 8 mois**. Entre le nid de novembre et la descente, qui peut commencer en février, la période de traitement est courte.',
        photo: { ...PH_NID_PIN, legende: 'Un **ballot de soie dans un pin** : quand le jardin est nu, en décembre, il saute aux yeux depuis la fenêtre de la cuisine.' },
      },
      {
        nom: 'Le chêne en mai : un nid qui imite l’écorce',
        texte: 'Les œufs ont passé l’hiver sur l’arbre et les chenilles naissent au printemps. Elles tissent un abri plat, contre le tronc ou sous une charpentière. Elles ne mangent rien d’autre que des feuilles de chêne. À la lisière d’un bois, on découvre ces plaques en se baissant pour ramasser une balle, trop près déjà. L’espèce a son propre dossier sur notre blog : [la processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Un **nid plat de chenilles du chêne** : en bordure de jardin, vérifiez le tronc avant d’appuyer l’échelle ou d’accrocher la balançoire.' },
      },
      {
        nom: 'Le chêne en juin : la colonne sur le tronc',
        texte: 'À ce stade, les chenilles portent leurs poils urticants, minuscules et groupés en touffes. Elles circulent sur l’écorce et rentrent au nid, où elles se changeront en papillons. L’espèce peut pulluler pendant quatre ou cinq années de suite, selon Wikipédia. Un chêne touché une fois mérite donc une ligne dans l’agenda, chaque mois de mai, pendant plusieurs printemps.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **colonne de chenilles du chêne** : sur un sentier forestier, on passe au large et l’on rappelle le chien.' },
      },
    ],
  },
  local: {
    titre: 'Forêt de Sénart, potagers et animaux : vivre à Combs-la-Ville avec les chenilles processionnaires',
    paras: [
      'La **forêt de Sénart** commence à l’ouest de la commune et fait partie de ses espaces verts, avec le bois l’Évêque et les promenades de l’Yerres. En forêt, personne ne retire tous les nids, et ce n’est pas le but. Au promeneur de s’adapter : rester sur les chemins, garder le chien en laisse, ne toucher ni chenille, ni cocon, même mort. Ces consignes sont celles de la préfecture des Yvelines, qui a dû fermer une partie de la forêt de Rambouillet jusqu’au 1er juin 2026 à cause des chenilles du chêne.',
      'Rien de tel n’est rapporté ici dans nos sources, mais l’exemple a une vertu : il montre que la mesure peut aller jusqu’à l’interdiction d’accès. Avant une sortie scolaire ou un anniversaire en sous-bois au mois de mai, consultez les panneaux d’entrée et le site de la commune. Au retour, douche et vêtements changés si vous avez frôlé des troncs. Les chaussures restent dehors, le panier de fleurs aussi.',
      'Côté potager, l’ARS Île-de-France conseille de laver les fruits et les légumes cueillis près d’un arbre infesté. Ajoutons le bon sens du jardinier : pas de paillage avec les aiguilles d’un pin qui porte un nid, pas de broyage de ses branches, pas de feu. Le tas de déchets verts mélangé à de la soie garde ses poils pendant des années. Laissez tout sur place et montrez-nous la scène.',
      'Et les bêtes ? Chien, chat et cheval sont exposés, le premier surtout, parce qu’il explore avec la truffe. Une photo de la commune montre des moutons au pré : pour tout animal qui pâture sous un pin ou un chêne, demandez l’avis du vétérinaire avant la belle saison. Un animal qui salive d’un coup, dont la langue gonfle ou change de couleur, est à conduire en soins sans attendre. On le manipule avec des gants et on ne frotte jamais.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Combs-la-Ville (77380) : notre venue dans votre jardin',
    etapes: [
      { t: 'Le tour du jardin en images', x: 'Photographiez l’arbre en entier, son pied et le chemin depuis le portail. Ajoutez un repère de taille : une voiture, la gouttière, un abri. Vous recevez l’identification et le prix : **89 € TTC** pour un nid accessible, **149 € TTC** avec la perche, devis gratuit pour plusieurs arbres.' },
      { t: 'La mise à l’abri', x: 'Vous rentrez les animaux, la table et les jouets. Nous regardons d’où vient le vent, puis le technicien passe combinaison, gants, masque et lunettes. Personne ne reste sous l’arbre, pas même pour filmer.' },
      { t: 'L’échenillage', x: 'Le nid est coupé ou décroché depuis le sol, puis détruit en évitant que les poils se dispersent. Sur le pin, l’hiver est la meilleure période. Sur le chêne, le travail se fait entre le printemps et l’été, tronc et grosses branches compris.' },
      { t: 'Le plan pour l’année suivante', x: 'Un écopiège si un nid est hors d’atteinte, un piège à phéromones l’été, un emplacement de nichoir. Nous parlons aussi des arbres à garder, à surveiller ou à remplacer. Le tout avec **1 an de garantie** sur le traitement.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Combs-la-Ville (77380) : cinq situations types de jardin et de lisière',
    cas: [
      { t: 'Exemple type : le petit pin de Noël devenu géant', x: 'Planté en pot il y a des années, il dépasse désormais la gouttière et porte deux nids. La question n’est pas seulement de les retirer : faut-il garder l’arbre si près de la terrasse ? Nous traitons d’abord, puis vous comparez le coût d’un contrôle annuel et celui d’un remplacement par une autre essence.' },
      { t: 'Exemple type : le chêne est de l’autre côté du grillage', x: 'Le terrain finit sur un bois. Le chêne touché n’est pas chez vous. Reculez le portique et le salon de jardin, relevez l’emplacement exact et demandez à la mairie qui gère la parcelle. Nous intervenons à la demande du responsable, jamais en passant par-dessus la clôture.' },
      { t: 'Exemple type : la procession finit dans le potager', x: 'Des chenilles disparaissent entre deux rangs de poireaux. Ne creusez pas pour vérifier. Délimitez le carré avec quatre piquets, laissez-le en repos et faites examiner le pin d’origine. Notre traitement porte sur les nids et le tronc ; la terre, elle, attend.' },
      { t: 'Exemple type : une cour d’établissement avec deux cèdres', x: 'Le cèdre passe pour épargné : c’est faux, il est seulement moins recherché que le pin. Le gestionnaire ferme la partie concernée, nous intervenons sans public, et une **attestation d’intervention** est remise. Les récréations reprennent du bon côté de la cour.' },
      { t: 'Exemple type : l’élagueur a refusé de monter', x: 'Il a vu la soie et il a eu raison. On inverse l’ordre : le **retrait des nids** d’abord, la taille ensuite. Prévenez-le tout de même que des poils peuvent rester sur les branches, afin qu’il vienne avec un masque, des lunettes et des gants.' },
    ],
  },
  quiPaie: {
    titre: 'Jardin, lisière, parc : qui doit agir contre les chenilles processionnaires à Combs-la-Ville ?',
    paras: [
      'À Combs-la-Ville, **62,0 %** des ménages possèdent leur logement (Insee, 2023), et ils y vivent depuis 18,2 ans en moyenne. Quand ils ont un jardin, la réponse est simple : l’arbre et son traitement sont à leur charge, et l’ARS Île-de-France recommande une entreprise spécialisée. Dans une maison louée, le locataire prévient le propriétaire par écrit dès l’apparition d’un nid. Le bail peut préciser qui entretient le jardin ; en cas de désaccord, l’ADIL aide à le lire.',
      'La commune, elle, a la charge de ses rues, de ses écoles et de ses parcs. OpenStreetMap recense ainsi le parc central, le parc Arthur-Chaussy, le parc de l’Abreuvoir et le parc Jacques-Chirac. Pour un bois, le propriétaire peut être un organisme public ou un particulier. Inutile de mener l’enquête seul : décrivez l’endroit à la mairie, avec un point sur une carte.',
      'Sur le plan des textes, les deux espèces sont inscrites depuis 2022 parmi celles qui nuisent à la santé humaine (**article D. 1338-1** du code de la santé publique). Le préfet peut arrêter des mesures dans le département, le maire veille à leur application et peut nommer des référents. La loi ne demande pas de vider la forêt de ses chenilles : elle vise la protection des personnes. Vérifiez en mairie les consignes en vigueur cette année.',
    ],
  },
  faq: [
    { q: 'Ma maison touche la forêt de Sénart : dois-je faire traiter mes arbres chaque année ?', a: 'Non, un contrôle annuel suffit, et le traitement ne se justifie que si vous trouvez un nid. Regardez les pins en décembre et les chênes en mai. La proximité d’un bois augmente les chances d’une nouvelle ponte, elle ne la rend pas certaine.' },
    { q: 'Y a-t-il des chênes à processionnaires dans la forêt de Sénart ?', a: 'Nous n’avons pas de relevé à citer sur ce point, et nos sources ne détaillent pas les essences de ce massif. Partez du principe qu’un chêne peut être touché, où qu’il soit. D’avril à juillet, observez le tronc avant une pause et restez sur le sentier.' },
    { q: 'Combien demandez-vous pour un nid dans un jardin de Combs-la-Ville ?', a: 'Le prix démarre à **89 € TTC** quand le nid est accessible, puis **149 € TTC** quand la perche télescopique est nécessaire. Pour un grand chêne ou plusieurs pins, nous établissons un devis gratuit. Consultez les [tarifs du traitement des chenilles](/tarifs/chenilles-processionnaires) avant de nous écrire.' },
    { q: 'Quel arbre planter à la place d’un pin touché ?', a: 'Un arbre qui ne soit ni un pin, ni un cèdre, ni un chêne si vous voulez écarter ces deux chenilles. Le bon choix dépend ensuite du sol, de la lumière et de la place. Un pépiniériste vous guidera sur l’essence, nous sur la distance avec la terrasse et les jeux.' },
    { q: 'Mes haies de cyprès sont-elles exposées ?', a: 'Le cyprès n’est pas cité par l’ARS Île-de-France parmi les hôtes de la processionnaire du pin. Une toile dans une haie a sans doute une autre explication. Évitez malgré tout d’y passer le taille-haie sans avoir identifié l’occupant : une photo suffit.' },
    { q: 'Les chenilles peuvent-elles venir des champs du plateau ?', a: 'Pas des cultures elles-mêmes, où elles ne trouvent rien à manger. Mais un espace ouvert laisse passer le papillon : Wikipédia évoque une dispersion de 5 à 6 km. Un pin seul face à la plaine est donc un bon candidat pour la ponte, plus qu’un pin noyé dans un bois.' },
    { q: 'Peut-on se promener au bord de l’Yerres au printemps ?', a: 'Oui, en restant sur le chemin et en gardant l’œil sur les troncs de chêne. Les saules de la rive ne sont pas concernés. Si vous trouvez un nid au-dessus du passage, faites demi-tour, notez l’endroit et prévenez la mairie.' },
    { q: 'Que faire des aiguilles et des branches tombées sous un pin infesté ?', a: 'N’y touchez pas avant le retrait des nids. Ne les broyez pas, ne les brûlez pas et ne les portez pas au compost : elles peuvent être couvertes de poils. Demandez au technicien, le jour de l’intervention, comment nettoyer cette zone.' },
    { q: 'Puis-je tondre sous l’arbre après le passage des chenilles ?', a: 'Attendez que le nid ait été retiré, et évitez l’endroit où la file s’est enterrée. L’ARS Auvergne-Rhône-Alpes déconseille de tondre une procession : les lames projettent les poils. Quand vous reprendrez, portez un masque, des lunettes et des manches longues.' },
    { q: 'Mon cheval est au pré près d’un rang de pins : que surveiller ?', a: 'Les chevaux font partie des animaux exposés, d’après l’ARS Île-de-France. Regardez les pins l’hiver et déplacez la clôture si un nid apparaît. Salivation, bouche gonflée ou gêne à respirer : appelez le vétérinaire tout de suite. Par prudence, ne distribuez pas le foin ramassé sous l’arbre.' },
    { q: 'Une école ou une crèche peut-elle vous faire venir ?', a: 'Oui, sur demande du gestionnaire du site. Il choisit un créneau sans enfants et interdit l’accès au pied de l’arbre. Pour un établissement communal, la mairie organise elle-même l’intervention, avec ses agents ou une entreprise. Les parents signalent, ils ne traitent pas.' },
    { q: 'J’ai trois pins alignés, un seul porte un nid : faut-il traiter les autres ?', a: 'On retire le nid visible et on inspecte les deux autres, surtout la face au soleil. S’ils sont propres, rien à enlever. Un piège à phéromones en été, posé près du groupe, a alors du sens. L’hiver suivant, contrôlez les trois.' },
    { q: 'Quelle différence avec les toiles que je vois sur mes pommiers ?', a: 'L’arbre suffit à répondre : les processionnaires du pin et du chêne ne vivent pas sur les fruitiers. D’autres chenilles y tissent des toiles. Ne pulvérisez rien au hasard, photographiez la toile et la chenille, et nous vous dirons si notre intervention a un intérêt.' },
    { q: 'Le bruit et la fumée font-ils partir les chenilles ?', a: 'Non, et la fumée d’un nid brûlé est une très mauvaise idée, car elle emporte les poils. Aucune des méthodes reconnues par les organismes publics ne repose sur le bruit ou le feu. On retire les nids, on piège, on favorise les mésanges.' },
    { q: 'Où placer un nichoir à mésanges dans mon jardin ?', a: 'Dans un arbre sain ou sur un mur calme, hors de portée du chat. Une expérience belge citée par Wikipédia en installait un tous les 30 mètres. Un ou deux suffisent dans un jardin de maison. Posez-les à l’automne, et ne les fixez pas sur un arbre qui porte un nid.' },
    { q: 'Le gel de l’hiver tue-t-il la colonie ?', a: 'N’y comptez pas : le nid est justement construit pour cela. Le ministère de l’Agriculture le compare à un radiateur solaire. Il capte la chaleur du jour et abrite la colonie. Une nuit fraîche a un autre intérêt : l’échenillage se fait mieux après, quand les chenilles sont au nid.' },
    { q: 'J’ai les yeux rouges après avoir jardiné sous un chêne : est-ce grave ?', a: 'Cela peut l’être si un poil s’est logé dans l’œil. La conjonctivite apparaît une à quatre heures après le contact, selon Santé.fr. Ne frottez pas, lavez-vous les mains et voyez un médecin sans tarder. Le centre antipoison répond aussi, au 01 40 05 48 48.' },
    { q: 'Faut-il déclarer un nid présent chez soi ?', a: 'Renseignez-vous en mairie : des mesures locales peuvent exister et changent d’une commune à l’autre. L’ARS Île-de-France rappelle qu’un dispositif national de signalement permet de suivre la présence de ces espèces. Votre information aide aussi les voisins à contrôler leurs propres arbres.' },
    { q: 'Allez-vous dans les communes voisines de Combs-la-Ville ?', a: 'Oui : Quincy-sous-Sénart, Varennes-Jarcy, Brie-Comte-Robert, Évry-Grégy-sur-Yerre, Lieusaint, Moissy-Cramayel et Tigery entourent la ville. Un peu plus loin, sans limite commune, voyez nos pages [Savigny-le-Temple](/chenilles-processionnaires/savigny-le-temple), [Melun](/chenilles-processionnaires/melun) et [Mandres-les-Roses](/chenilles-processionnaires/mandres-les-roses).' },
    { q: 'Une équipe peut-elle venir un week-end à Combs-la-Ville ?', a: 'Oui, nous travaillons 7j/7, et une **urgence** peut nous être signalée le samedi comme le dimanche. Envoyez les photos par WhatsApp ou téléphonez au **07 68 07 72 19**. Dites si des enfants, des animaux ou un voisin fragile vivent à côté de l’arbre : cette information compte autant que la hauteur du nid.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_CLV, WIKI_CLV, IGN_BDFORET, DSF_PIN, ARS_IDF, ARS_IDF_DEPLIANT, ARS_ARA, SANTE_FR, WIKI_PIN, WIKI_CHENE, SENAT_DECRET, PREF78_RAMBOUILLET],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Combs-la-Ville (77380) : le mémo du jardinier',
      points: [
        '**Pin, cèdre, chêne** : si vous n’avez aucun des trois, votre jardin n’héberge pas ces chenilles.',
        '**Lisière et arbre isolé** : les deux situations les plus propices à la ponte de l’espèce du pin.',
        '**Hiver** pour retirer les nids du pin, **printemps et été** pour ceux du chêne.',
        '**Terre meuble** : c’est là que s’enterrent les chenilles du pin. On ne bêche pas derrière elles.',
        '**Ni feu, ni broyeur, ni jet d’eau** : chacun de ces gestes disperse les poils.',
        '**89 € TTC** pour un nid accessible, **149 € TTC** à la perche, devis gratuit au-delà.',
        '**Garantie 1 an** et conseils de plantation compris dans l’échange.',
      ],
    },
    barometre: 'Nous n’avons trouvé aucun décompte public des nids à Combs-la-Ville : les chiffres ci-dessus décrivent la commune et la biologie de l’insecte. Ceux de l’Insee portent sur des logements. Pour situer chaque étape dans l’année, lisez [le cycle des chenilles processionnaires et ses dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Regardez notre chantier filmé à Versailles : la perche télescopique va chercher les nids d’un pin puis ceux de cèdres, sans engin. Votre arbre est un chêne ? Le nid se décolle au lieu de se couper, comme l’explique [cet article sur le retrait manuel](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Échenillage, colliers, nichoirs : les méthodes pour un jardin de Combs-la-Ville',
      intro: 'Un jardin permet de tout combiner, à condition de respecter les saisons. Voici ce que nous faisons, ce que vous pouvez faire vous-même et ce que nous ne faisons pas.',
      items: [
        { t: 'Par nous : le retrait des nids', x: 'C’est le cœur du traitement et la partie à risque. L’élimination des nids se fait en tenue complète, à la main ou à la perche. Pour un arbre qui dépasse les toits, une nacelle peut s’imposer, sur devis.' },
        { t: 'Par nous : le collier et le piège d’été', x: 'Le collier se pose sur un tronc de pin avant la descente. Le piège à phéromones se place quand les papillons volent. L’un arrête les chenilles, l’autre réduit les pontes à venir.' },
        { t: 'Par vous : l’inspection', x: 'Deux tours de jardin par an, un carnet, une photo du même arbre prise du même endroit. En comparant deux hivers, vous verrez un nid naissant bien avant qu’il ne domine la cime.' },
        { t: 'Par vous : l’accueil des mésanges', x: 'Nichoirs, haies variées et recoins calmes profitent aux oiseaux. Les mésanges charbonnières s’attaquent même aux chenilles âgées, d’après Wikipédia. Elles complètent notre passage, sans le remplacer.' },
        { t: 'Hors de notre offre : la pulvérisation', x: 'Le Bacillus thuringiensis existe contre les jeunes chenilles. Nous ne l’appliquons pas : notre traitement est mécanique, sans insecticide dans le jardin.' },
      ],
    },
    pourquoi: {
      titre: 'Faire appel à Allo Nuisible IDF contre les chenilles processionnaires à Combs-la-Ville : six raisons',
      items: [
        { t: 'Nous regardons tout l’arbre', x: 'Un nid en cache parfois un second, sur la face que l’on ne voit pas de la maison.' },
        { t: 'Nous épargnons l’arbre', x: 'Un pin défolié peut survivre. L’abattage n’est pas proposé par réflexe.' },
        { t: 'Nous travaillons depuis le sol', x: 'La perche évite l’échelle, dangereuse sous un nid, et les roues sur la pelouse.' },
        { t: 'Nous chiffrons par écrit', x: 'Le devis gratuit indique les arbres, la méthode de traitement et le montant.' },
        { t: 'Nous parlons plantation', x: 'Essence, distance, exposition : trois choix qui évitent un traitement futur.' },
        { t: 'Nous traitons aussi les autres nids', x: 'Un va-et-vient d’insectes dans un arbre creux, en été ? Direction les [nids de frelons à Combs-la-Ville](/destruction-nid-frelon/combs-la-ville).' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Combs-la-Ville : préparer le jardin sans remuer les poils',
      faire: [
        'Tracer une **limite visible** autour de l’arbre, avec une corde ou des piquets.',
        'Rentrer **gamelles, jouets et coussins** de jardin.',
        'Dégager le **passage du portail** jusqu’au tronc.',
        'Repérer l’endroit où les chenilles se sont **enterrées**.',
        'Cueillir ailleurs, et **laver** ce qui vient du potager proche.',
      ],
      eviter: [
        'Sortir le **souffleur**, le broyeur ou le taille-haie.',
        'Monter sur une **échelle** pour voir le nid de près.',
        'Bêcher ou **arroser** le lieu d’enfouissement.',
        'Mettre les branches tombées au **compost**.',
        'Enlever un nid avec un **sac-poubelle** et des gants de jardin.',
      ],
      note: 'Trop tard, vous avez taillé ? Quittez vos vêtements dehors, lavez-les à plus de 60 °C, prenez une douche en rinçant bien les cheveux. Pour la suite de la saison, suivez [notre guide de traitement et de prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'Un jardin de Combs-la-Ville peut contenir un petit pin à portée de main ou un chêne plus haut que la maison : le prix suit cet écart. Donnez-nous le nombre d’arbres, la hauteur du nid et la distance depuis le portail. Le devis est gratuit, même si vous hésitez encore à garder l’arbre.',
    garantie: {
      titre: 'Chenilles processionnaires à Combs-la-Ville : un an de garantie, et après ?',
      paras: [
        'La garantie couvre notre traitement pendant un an. Notez la date dans le carnet du jardin, à côté de l’arbre concerné, et rappelez-nous si un nid réapparaît sur ce même sujet pendant cette période.',
        'Au-delà, c’est l’observation qui prend le relais. Près d’une forêt et de champs ouverts, de nouveaux papillons peuvent arriver chaque été. Un pin qui a déjà porté un nid garde sa silhouette et son exposition : rien n’empêche une autre femelle de le choisir. Dix minutes en décembre restent la meilleure assurance.',
      ],
    },
    pros: {
      titre: 'Copropriétés, bureaux, établissements : traiter les chenilles processionnaires d’un site à Combs-la-Ville',
      intro: 'Un site professionnel ajoute une contrainte au jardin familial : du monde, tous les jours, sous les mêmes arbres. Le traitement s’organise donc autour des horaires.',
      items: [
        { t: 'Résidences et copropriétés', x: 'Commencez par un plan des arbres : numéro, essence, hauteur. Le devis reprend ces numéros et l’attestation aussi, ce qui évite les confusions d’une année à l’autre.' },
        { t: 'Bureaux et commerces près de la Francilienne', x: 'Un pin au milieu d’un parking se traite quand les places sont vides. Prévoyez de condamner les emplacements sous la cime la veille au soir.' },
        { t: 'Foyers et Ehpad', x: 'Les résidents passent du temps au jardin et n’identifient pas toujours une chenille. Fermez l’allée touchée, laissez une autre promenade ouverte, puis faites retirer les nids.' },
        { t: 'Hôtels et restaurants avec jardin', x: 'Un arbre au-dessus d’une terrasse se contrôle avant l’ouverture de saison. En janvier, il est encore temps de traiter le pin sans gêner un seul client.' },
      ],
    },
    prevention: {
      titre: 'Un jardin moins accueillant pour les chenilles processionnaires à Combs-la-Ville',
      items: [
        { t: 'Choisir l’essence avant la forme', x: 'Un pin est beau toute l’année, mais il est l’hôte préféré. Près d’une lisière, réfléchissez à une autre silhouette persistante.' },
        { t: 'Garder de la distance', x: 'Si vous tenez à votre pin ou à votre chêne, éloignez portique, potager et salon de jardin. L’arbre reste, le contact disparaît.' },
        { t: 'Lire les saisons', x: 'Papillons en été, soie en novembre, marche vers le sol entre février et avril : trois dates à noter pour le pin, une seule, mai, pour le chêne.' },
        { t: 'Compter sur les alliés', x: 'Mésanges le jour, chauves-souris la nuit. Un nichoir et un gîte trouvent leur place sur une façade ou un arbre sain.' },
        { t: 'Parler aux voisins', x: 'Une rue où chacun regarde son arbre en décembre repère les nids tôt. Un message de quartier suffit à lancer l’habitude.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Combs-la-Ville (77380) : enfant, chien, jardin envahi',
      paras: [
        'Trois cas ne se discutent pas. Une personne respire mal ou gonfle : **15** ou **112**. Un œil brûle : médecin, sans frotter. Un chien bave après avoir reniflé le pied d’un arbre : vétérinaire, muni de gants. Dans ces moments, laissez les chenilles où elles sont, elles ne valent pas une minute de retard.',
        'Le reste se règle avec nous, au **07 68 07 72 19**, le soir et le week-end compris. Décrivez l’**urgence** : file sur la terrasse, nid tombé après un coup de vent, élagage interrompu. Notre exterminateur vous dit comment isoler la zone et prépare le traitement. En forêt ou dans un parc, c’est la mairie qu’il faut joindre.',
      ],
    },
    mairieNote: 'Un nid dans un parc, une rue ou au bord d’une promenade de Combs-la-Ville se signale à la mairie, avec un point sur une carte et une photo prise de loin. En forêt, elle vous oriente vers le gestionnaire. Un dispositif national de signalement existe aussi, rappelle l’ARS Île-de-France.',
  },
}
export default fiche
