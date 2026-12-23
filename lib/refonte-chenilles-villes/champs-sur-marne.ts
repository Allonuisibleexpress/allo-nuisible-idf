// Chenilles processionnaires à Champs-sur-Marne : refonte des pages chenilles par ville (23/12/2026).
// Faits sur la ville : geo.api.gouv.fr (77083 : 27 451 habitants, 7,68 km², 3 574 hab/km²), Insee RP 2023 (appartements, locataires,
// parc HLM, 15 à 24 ans, périodes d’achèvement), dossier maquettes/outils/derat-blocs/dossiers/champs-sur-marne.txt (Wikipédia : 29,5 % de
// forêts en 2018, moitié du territoire en espaces verts et bleus, sept étangs, ru du Merdereau, quartiers, rues aux arbres taillés, Pédibus,
// campus Descartes, limites communales), OpenStreetMap (coulée verte, square des Bouleaux), photos de la fiche, IGN BD Forêt V2 (0 ha).
// Écartés : essences des bois (non données), gestionnaire du domaine du château et des bois (non donné), nombre d’étudiants (manquant dans
// l’extrait), personnes, promoteur et architectes. Limitrophe avec page chenilles : Chelles (Wikipédia, au nord).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('77083', 'Champs-sur-Marne')
const WIKI_CHAMPS = wiki('Champs-sur-Marne', 'occupation des sols, bois, étangs, quartiers, Pédibus, campus')
const INSEE_CHAMPS = { label: 'Insee, dossier complet, Champs-sur-Marne (77083) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77083' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Ici, la forêt n’entoure pas la ville, elle la coupe en deux. Pour aller en cours, prendre le RER ou conduire les enfants à l’école, on longe un bois, un étang ou une rangée d’arbres. Ces trajets de tous les jours méritent un regard vers les branches de janvier à juillet. Un nid de processionnaires sur votre terrain ou dans votre résidence ? Nous le retirons, le détruisons et protégeons le tronc pour la suite.',
  societe: {
    titre: 'Champs-sur-Marne (77420) : une société de lutte contre les chenilles processionnaires pour une ville traversée par les bois',
    paras: [
      'À Champs, près d’un tiers du sol est boisé : en 2018, les **forêts** occupaient **29,5 %** du territoire de Champs-sur-Marne, relève Wikipédia, et l’ensemble des espaces « verts et bleus » en couvre environ la moitié. Le **bois de Grâce** se trouve en plein milieu ; le RER A et l’autoroute A199 ajoutent leurs coupures d’est en ouest. Les **27 451 habitants** recensés par l’Insee vivent donc par quartiers séparés, sur 7,68 km².',
      'Ces boisements ne sont pas des pinèdes : la BD Forêt de l’IGN ne recense pas de forêt de pins à Champs-sur-Marne. Un pin peut néanmoins pousser seul au pied d’un immeuble ou derrière une haie. Quant à la processionnaire du chêne, elle dépend d’un unique arbre, le chêne, et nous n’avons pas de relevé public qui dise combien il y en a dans chaque bois. L’observation remplace ici la statistique : on regarde l’arbre que l’on côtoie, on ne condamne pas la promenade.',
      'Notre **société de lutte contre les chenilles processionnaires** part de Saint-Maurice, dans le Val-de-Marne, et travaille à Champs sept jours sur sept, soirs et week-ends inclus. Elle traite les arbres privés : jardins des Bords de Marne, pelouses de résidences, abords de bureaux. Le **traitement** d’un nid accessible commence à **89 € TTC**, avec retrait, destruction et conseils ; le contenu exact est présenté sur [notre page chenilles](/services/chenilles-processionnaires).',
    ],
  },
  chiffres: [
    { valeur: '29,5 %', texte: 'du territoire communal en forêt en 2018, d’après Wikipédia. Ce taux ne dit pas quelles essences y poussent, ni si des chenilles y vivent : il explique seulement pourquoi les trajets quotidiens passent si facilement sous des branches.', source: WIKI_CHAMPS },
    { valeur: '8 560 appartements', texte: 'soit 69,6 % des logements de la commune en 2023. Quand un arbre pousse au pied d’un immeuble, la réponse se prend à plusieurs, avec un syndic ou un bailleur.', source: INSEE_CHAMPS },
    { valeur: '5 057 jeunes', texte: 'de 15 à 24 ans habitent Champs, soit 18,4 % de la population. Pique-nique de mai, révisions dans l’herbe : c’est le moment où les chênes demandent de l’attention.', source: INSEE_CHAMPS },
    { valeur: 'Avril à juillet', texte: 'la période à risque sous les chênes selon l’ARS Île-de-France. Sous les pins, elle court de janvier à mai. En avril et en mai, les deux se chevauchent.', source: ARS_IDF_DEPLIANT },
  ],
  quartiers: {
    titre: 'Sur le chemin de l’école, du campus ou de la Marne : les arbres de Champs-sur-Marne à regarder',
    intro: 'Cinq trajets ordinaires, cinq façons de repérer un arbre concerné. Rien n’indique que des chenilles processionnaires soient présentes sur ces lieux : nous décrivons ce qu’il faut vérifier en passant, et à qui parler si vous trouvez un nid.',
    zones: [
      {
        nom: 'Le bois de Grâce, au cœur de la commune',
        texte: 'Un quartier porte son nom et compte deux étangs, celui de la Maréchale et celui de la Perruche. Placé au centre de la commune, le **bois de Grâce** n’est pas un décor lointain : on le côtoie pour passer d’un secteur à l’autre. Restez au milieu du chemin plutôt qu’au ras des troncs au printemps, et retenez la règle des deux regards : l’écorce pour les chênes, le bout des branches pour les pins. Un bâton n’a rien à faire dans une toile.',
        photo: photoVille('champs-sur-marne', 'bois-grace.jpg', 'Un chemin de terre entre les arbres du bois de Grâce à Champs-sur-Marne', 'Un **chemin du bois de Grâce** : au milieu du passage, on garde ses distances avec l’écorce des arbres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bois_Gr%C3%A2ce_-_Champs-sur-Marne_%28FR77%29_-_2023-09-18_-_1.jpg'),
      },
      {
        nom: 'Les Bords de Marne, leurs jardins et leurs platanes',
        texte: 'Bâti surtout entre les deux guerres, ce quartier pavillonnaire est quadrillé de rues aux arbres taillés. Bonne nouvelle pour les allées de **platanes** : cette essence ne nourrit pas la processionnaire du chêne, qui mange exclusivement du chêne, et ne compte pas parmi les hôtes de celle du pin. L’attention se reporte derrière les grilles, sur l’éventuel pin ou cèdre d’un jardin. C’est là qu’un propriétaire peut agir lui-même, en nous envoyant une photo.',
        photo: photoVille('champs-sur-marne', 'promenade-platanes.jpg', 'Route étroite sous une double rangée de grands platanes, entre une berge boisée et des maisons, à Champs-sur-Marne', 'Une **double rangée de platanes** le long d’une berge : ces arbres-là n’hébergent ni l’une ni l’autre des deux processionnaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_P%C3%A2tis_-_Champs-sur-Marne_(FR77)_-_2023-03-30_-_1.jpg'),
      },
      {
        nom: 'Le parc du château et ses lisières',
        texte: 'Derrière les parterres de buis et la grande perspective, le **parc du château** laisse place à une prairie haute que borde la forêt. Après les bassins, accordez aussi un regard à cette lisière. Elle réunit les conditions que recherche un papillon femelle du pin lorsqu’un pin s’y trouve : un arbre détaché, un horizon ouvert. Le gestionnaire du domaine est le seul à pouvoir faire intervenir quelqu’un sur ces arbres. Signalez, ne touchez pas.',
        photo: photoVille('champs-sur-marne', 'prairie-lisiere.jpg', 'La prairie aux herbes hautes et la lisière de la forêt dans le parc de Champs-sur-Marne', 'La **prairie et sa lisière**, dans le parc du château : si un nid s’y montre, l’accueil du domaine est le bon interlocuteur.', 'Jebulon', 'CC0', 'https://commons.wikimedia.org/wiki/File:Prairie_et_for%C3%AAt_parc_Champs_sur_Marne.jpg'),
      },
      {
        nom: 'La Cité Descartes, entre deux cours',
        texte: 'Une université, des écoles d’ingénieurs, un lycée, une gare RER : à la **Cité Descartes**, une pelouse se transforme vite en cantine aux beaux jours. Sac posé, chaussures ôtées, dos contre un arbre. Avant de vous installer sous un chêne en mai, vérifiez que son tronc n’est pas couvert de soie. Les responsables de site, eux, ont tout intérêt à faire le tour des arbres pendant les vacances d’hiver, quand les allées sont vides.',
        photo: photoVille('champs-sur-marne', 'parcelle-y.jpg', 'Un sentier traversant la pelouse de la parcelle Y vers les bâtiments de la Cité Descartes à Champs-sur-Marne', 'La **parcelle Y**, un sentier et de l’herbe face au campus : on choisit son coin après avoir regardé l’arbre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Parcelle_Y_-_Champs-sur-Marne_%28FR77%29_-_2026-02-05_-_1.jpg'),
      },
      {
        nom: 'Le Nesles et les Pyramides, côté résidences',
        texte: 'Le ru de Nesles coule désormais sous terre, mais il a laissé son nom au quartier et à un parc pourvu d’un plan d’eau. Autour, des résidences élevées pour l’essentiel entre 1970 et 1985. Un pin planté à la livraison d’un immeuble de cette époque aurait aujourd’hui quarante ans ou davantage : le nid éventuel se cherche depuis un étage, plutôt que du pied de l’arbre. Les fenêtres des voisins du troisième sont vos meilleures jumelles.',
        photo: photoVille('champs-sur-marne', 'ru-nesles.jpg', 'Le plan d’eau et la passerelle de bois du parc du ru de Nesles à Champs-sur-Marne au crépuscule', 'Le **parc du ru de Nesles** au crépuscule : un espace partagé, où l’alerte part vers la mairie avec l’emplacement exact.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ru_Nesles_-_Champs-sur-Marne_%28FR77%29_-_2023-03-30_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Champs-sur-Marne : apprendre à les reconnaître depuis le chemin',
    intro: 'Vous n’avez pas besoin d’approcher. À quelques mètres, la forme de la soie et sa place dans l’arbre donnent déjà la réponse. Les quatre photos qui suivent vont du sol à l’écorce, dans l’ordre où un promeneur les rencontre au fil de l’année.',
    items: [
      {
        nom: 'Fin d’hiver : le cordon qui traverse le sentier',
        texte: 'Une chenille mène, les autres suivent, sans intervalle. Celles du pin quittent leur arbre à la fin de leur cinquième stade, en mars ou avril en général d’après le ministère de l’Agriculture. À ce moment, elles portent leurs poils urticants. Un cycliste qui roule dessus ou un enfant qui les pousse du pied les disperse. Arrêtez-vous, faites le tour largement, prévenez les personnes qui arrivent derrière vous.',
        photo: { ...PH_PROCESSION, legende: 'Une **procession du pin** au sol : sur un sentier de Champs, on la contourne et on tient le chien court.' },
      },
      {
        nom: 'Plein hiver : la bourre blanche dans les aiguilles',
        texte: 'Elle ressemble à du coton accroché à la pointe d’une branche. Dedans, la colonie attend au chaud. Wikipédia décrit cinq mues entre l’œuf et la descente ; les poils qui piquent apparaissent à la troisième étape, environ un mois et demi après l’éclosion. Dès l’automne, un nid de pin n’est donc plus à portée de main nue. En janvier, sur un pin isolé, il se voit de loin.',
        photo: { ...PH_NID_PIN, legende: 'Une **bourre de soie sur un pin** en hiver : depuis un étage de résidence, on en fait le compte sans s’approcher.' },
      },
      {
        nom: 'Printemps : la croûte de soie sur un chêne',
        texte: 'Même couleur que le bois, même relief : le nid du chêne passe inaperçu jusqu’au jour où il bouge. L’ARS Île-de-France le décrit plaqué contre le tronc ou les grosses branches. La chenille elle-même est jaunâtre, avec une ligne sombre sur le dos. Si vous marchez dans les bois de la commune, notre article sur [la processionnaire du chêne](/blog/chenille-processionnaire-du-chene) vous aidera à faire la différence avec une simple mousse.',
        photo: { ...PH_CHENE_NID, legende: 'Un **nid de chêne** et ses chenilles : à deux pas du tronc, vous êtes déjà trop près.' },
      },
      {
        nom: 'Début d’été : la colonne qui monte et redescend',
        texte: 'Les chenilles du chêne se déplacent en rangs larges sur l’écorce, entre leur nid et le feuillage. Elles n’ont pas de raison de gagner le chemin, puisqu’elles ne s’enterrent pas. Leurs poils, en revanche, peuvent parcourir plusieurs dizaines à centaines de mètres dans l’air, indique Wikipédia. Ne pas toucher ne suffit donc pas toujours ; mieux vaut éviter aussi de s’attarder sous le vent.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **colonne sur l’écorce d’un chêne** : le banc le plus proche attendra la fin de l’été.' },
      },
    ],
  },
  local: {
    titre: 'Pédibus, étangs, jogging : vivre à Champs-sur-Marne quand les chenilles processionnaires sortent',
    paras: [
      'Champs est une ville **Pédibus** : ce trajet accompagné, à pied, dessert ses écoles élémentaires, indique Wikipédia. La procession du pin sort au même moment que les premiers matins doux, entre février et avril. Un accompagnateur averti sait quoi faire : changer de trottoir, montrer la file de loin, expliquer qu’on n’y touche pas, puis transmettre l’emplacement à la mairie ou au propriétaire de l’arbre.',
      'Sept **étangs** ponctuent la commune, de la Haute-Maison à Bailly en passant par Nesles et le Bourvallais. L’eau ne joue aucun rôle dans la vie de ces insectes. En revanche, une rive dégagée laisse le vent circuler et les gens s’asseoir. Pêcheurs, lecteurs et parents de jeunes enfants y restent longtemps au même endroit : raison de plus pour choisir une place éloignée d’un chêne qui porte de la soie, entre avril et juillet.',
      'Une colonie importante peut conduire les autorités à fermer un site. Le cas s’est présenté dans les Yvelines : par arrêté du 29 mai 2026, la préfecture a interdit une partie de la **forêt de Rambouillet** au public jusqu’au 1er juin inclus, à cause d’une prolifération exceptionnelle de processionnaires du chêne. Nous citons ce cas, éloigné de Champs, pour une raison simple : un panneau posé à l’entrée d’un bois se respecte.',
      'Le retour de balade compte autant que la balade. Vestes et chaussures restent dans l’entrée, les mains se lavent avant de toucher ses yeux, le pelage du chien s’inspecte avec des gants. L’ARS Île-de-France cite les chiens, les chats et les chevaux parmi les animaux exposés, avec un risque de nécrose de la langue. Si le vôtre bave d’un coup ou se frotte la gueule, c’est une **urgence** : le vétérinaire est la seule bonne adresse.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Champs-sur-Marne (77420) : comment nous procédons dans une résidence ou un jardin',
    etapes: [
      { t: 'Localiser l’arbre dans une ville éclatée', x: 'Nom du quartier, numéro du bâtiment, côté parking ou côté bois : ces précisions nous évitent de tourner. Joignez une vue d’ensemble et un zoom. Nous confirmons l’espèce et estimons la hauteur.' },
      { t: 'Obtenir le bon accord', x: 'Un arbre se traite avec l’autorisation de celui qui en répond : particulier, syndic, bailleur ou direction de site. Le devis lui est adressé, gratuit, avec un prix de **89 € TTC** au départ, **149 € TTC** à la perche télescopique, ou un chiffrage sur mesure pour une nacelle.' },
      { t: 'Vider les lieux, puis les nids', x: 'Avant l’**échenillage**, on dégage pelouse, balcons bas et places de stationnement. Le technicien enfile combinaison, gants, masque et lunettes, retire chaque nid et le détruit sans laisser les poils s’envoler. Personne ne circule sous l’arbre tant qu’il n’a pas terminé.' },
      { t: 'Boucler l’année', x: 'Collier sur le tronc avant la descente, phéromones l’été, nichoirs à mésanges : nous proposons ce qui convient à l’arbre et au lieu. La garantie est de **1 an** et l’attestation de **traitement** va au gestionnaire qui la souhaite.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Champs-sur-Marne (77420) : cinq cas types, du balcon au campus',
    cas: [
      { t: 'Le nid à hauteur de balcon', x: 'Cas type d’un appartement au deuxième étage : la pelote se trouve en face de la chambre, à quelques mètres. Fenêtre fermée, linge rentré, photo au gestionnaire. Le **traitement** se fait depuis le sol à la perche, **149 € TTC**, une fois l’accord obtenu.' },
      { t: 'La pelouse d’une résidence étudiante', x: 'Un chêne porte une plaque de soie fin mai, et la pelouse sert de salle de révision. Le responsable de la résidence neutralise l’espace avec un ruban, affiche une consigne en deux lignes et fait retirer le nid à une heure creuse.' },
      { t: 'Le vieux pin d’un pavillon proche de la Marne', x: 'Arbre ancien, cime haute, jardin étroit : aucune nacelle ne passe par le portillon. On examine ce que la perche atteint, on pose un **écopiège** pour le reste, et vous surveillez la cime l’hiver suivant. Le devis de **traitement** détaille chaque poste.' },
      { t: 'La procession devant un hall d’immeuble', x: 'Un matin de mars, une file longe la rampe d’accès. Le gardien condamne la porte la plus proche et dirige les habitants vers l’autre entrée. Notre **exterminateur** intervient sur l’arbre d’où elle vient et sur la zone de passage, sans balai ni souffleur.' },
      { t: 'La toile vue dans un bois', x: 'Cas type du promeneur consciencieux : il a photographié un tronc suspect pendant son footing. Nous l’aidons à identifier ce qu’il a vu, mais nous n’intervenons pas sans l’accord du gestionnaire du bois. L’information part donc vers la mairie, avec un point sur une carte.' },
    ],
  },
  quiPaie: {
    titre: 'Locataires, étudiants, copropriétaires de Champs-sur-Marne : qui fait enlever les chenilles processionnaires ?',
    paras: [
      'À Champs, **56,6 % des ménages** sont locataires de leur résidence principale, et 26,3 % occupent un logement HLM (Insee, 2023). La personne qui voit le nid n’est donc pas forcément celle qui commande le **traitement**. Pour un arbre d’immeuble, écrivez au bailleur ou au syndic : date, bâtiment, photo, et présence d’enfants ou d’animaux. Gardez une copie du message.',
      'Pour un arbre de jardin privatif, tout dépend du bail et de la situation. Plutôt que de deviner, posez la question par écrit au propriétaire avant de commander quoi que ce soit ; l’ADIL peut vous éclairer en cas de désaccord. Un étudiant logé dans une résidence s’adresse à l’accueil, qui transmet. Dans tous les cas, nous pouvons établir le devis au nom de celui qui prendra la décision.',
      'Sur les rues, squares et parcs communaux, c’est à la commune qu’il faut s’adresser. L’ARS Île-de-France rappelle que le maire applique la réglementation localement et peut désigner des référents. Depuis le décret n° 2022-686, pin et chêne processionnaires font partie des espèces nuisibles à la santé humaine, et l’article R. 1338-4 confie au préfet le soin de fixer les mesures par arrêté. L’objectif affiché reste de réduire le risque, pas de faire disparaître ces papillons.',
    ],
  },
  faq: [
    { q: 'Peut-on encore se promener dans le bois de Grâce au printemps ?', a: 'Oui, tant qu’aucune interdiction n’est affichée. Marchez au centre du chemin, en manches longues si vous restez longtemps, et ne quittez pas le tracé. L’ARS Île-de-France déconseille de s’attarder sous les chênes d’avril à juillet et sous les pins de janvier à mai.' },
    { q: 'Les platanes et les arbres taillés des Bords de Marne portent-ils ces chenilles ?', a: 'Les platanes, non : la processionnaire du chêne se nourrit uniquement de chêne, et celle du pin vit sur les pins, parfois les cèdres. Pour un autre arbre taillé de votre rue, regardez la feuille. Si ce n’est ni un chêne ni un conifère, cherchez une autre explication.' },
    { q: 'Je suis accompagnateur Pédibus : que dire aux enfants devant une file de chenilles ?', a: 'Dites-leur de s’arrêter et de regarder avec les yeux seulement. Faites passer le groupe sur l’autre trottoir, vérifiez que personne n’a touché une chenille, puis notez l’adresse. Si un enfant se gratte ou a mal aux yeux ensuite, prévenez ses parents, qui demanderont un avis médical.' },
    { q: 'À qui signaler un nid sur le campus de la Cité Descartes ?', a: 'À l’accueil de l’établissement concerné ou au service qui gère le site. Le campus réunit plusieurs écoles et une université, donc plusieurs responsables possibles. Donnez le nom du bâtiment le plus proche et une photo, et éloignez-vous de l’arbre en attendant.' },
    { q: 'Mon balcon donne sur un pin colonisé : comment me protéger ?', a: 'Gardez la fenêtre fermée de ce côté et n’étendez plus de linge dehors tant que le nid est là. Rentrez les coussins et les jouets, et lavez-vous les mains après avoir touché la rambarde. Écrivez au gestionnaire de l’arbre le jour où vous le voyez, avec une photo prise de l’intérieur.' },
    { q: 'Quel est le prix d’un traitement contre les chenilles à Champs-sur-Marne ?', a: 'Le premier prix est de **89 € TTC** pour un nid accessible. Un nid en hauteur pris à la perche télescopique revient à **149 € TTC**. Résidence, espace vert ou arbre nécessitant une nacelle : le devis est gratuit. La [grille des tarifs](/tarifs/chenilles-processionnaires) précise ce qui est compris.' },
    { q: 'Les étangs de Champs favorisent-ils les processionnaires ?', a: 'Aucune donnée publique ne le dit. Leur présence dépend de l’arbre nourricier, pin ou chêne, et de son exposition. Au bord de l’étang de Bailly ou de celui de la Haute-Maison, c’est donc le type d’arbre qu’il faut vérifier avant de déplier un siège, pas la distance à l’eau.' },
    { q: 'Que faire d’un nid trouvé dans le parc du château ?', a: 'Prévenez l’accueil ou le personnel du domaine, en indiquant l’allée. Vous n’avez pas à intervenir, et nous non plus sans leur demande. Écartez-vous de l’arbre et, si un chien vous accompagne là où il est admis, gardez-le contre vous.' },
    { q: 'Le bailleur ne répond pas à propos d’un nid : quelle suite donner ?', a: 'Relancez par un courrier recommandé qui rappelle la date du premier message et les personnes exposées. Un conciliateur de justice ou l’ADIL peuvent vous orienter si le silence continue. Informez aussi la mairie lorsque l’arbre surplombe un passage public. Notre devis peut accompagner votre courrier.' },
    { q: 'Une résidence des années 1970 doit-elle faire contrôler ses arbres ?', a: 'C’est une bonne habitude dès lors qu’elle compte des pins, des cèdres ou des chênes. À Champs, 52,4 % des résidences principales datent de 1971 à 1990, selon l’Insee ; cela ne renseigne pas sur l’âge des plantations. Un tour visuel en décembre suffit pour savoir s’il y a matière à agir.' },
    { q: 'Un nid du chêne disparaît-il tout seul en été ?', a: 'Les papillons s’envolent, mais la soie reste. Wikipédia situe la transformation dans le nid en juin et l’envol le mois suivant. Les poils demeurent dans la toile et continuent d’irriter. Le retrait garde donc son intérêt après la saison, avec la même tenue de protection.' },
    { q: 'Comment savoir si un nid du pin est encore habité ?', a: 'De l’extérieur, vous ne pouvez pas en être sûr, et il ne faut pas vérifier de près. Une procession récente au pied de l’arbre suggère un départ. Habité ou non, le nid conserve des poils : pour vous, la conduite est identique, distance et photo.' },
    { q: 'Quels symptômes doivent faire appeler les secours ?', a: 'Une gêne pour respirer, un gonflement du visage ou un malaise : composez le **15** ou le **112**, et le **114** par écrit si vous entendez mal. C’est une **urgence** médicale. Pour un œil rouge, une toux ou des plaques, un médecin ou le centre antipoison au 01 40 05 48 48 vous guidera.' },
    { q: 'Mes yeux piquent après un footing en forêt : est-ce lié aux chenilles ?', a: 'C’est possible si vous êtes passé près d’un arbre infesté, car une conjonctivite peut survenir une à quatre heures après l’exposition, d’après Santé.fr. Ne frottez pas, ôtez vos vêtements et prenez une douche. Seul un professionnel de santé peut confirmer la cause.' },
    { q: 'Les pièges posés sur un tronc gênent-ils les résidents ?', a: 'Non, l’écopiège reste contre l’arbre et n’occupe pas l’allée. Il faut simplement que personne ne l’ouvre : le sac contient des chenilles. Une affichette et un mot dans le hall évitent les curiosités. Pour un tronc accessible aux enfants, nous étudions l’emplacement avec le gestionnaire.' },
    { q: 'Faut-il abattre les pins d’une copropriété par précaution ?', a: 'Non, pas par simple précaution : une défoliation, même complète, ne tue pas l’arbre d’après le ministère de l’Agriculture. Le traitement par retrait des nids et piégeage réduit l’exposition. Un abattage relève d’un autre débat, avec le syndic et, au besoin, la mairie.' },
    { q: 'Peut-on faire le traitement des pins et des chênes le même jour ?', a: 'C’est rarement le bon choix. Le nid du pin se retire de préférence en hiver, avant que les chenilles descendent, tandis que celui du chêne se forme plus tard, au printemps. Pour une résidence qui possède les deux arbres, mieux vaut prévoir deux rendez-vous de traitement dans l’année.' },
    { q: 'Et si ce sont des frelons qui sortent d’un arbre ?', a: 'Alors ce ne sont pas des chenilles, et la méthode change du tout au tout. Ne secouez pas l’arbre, éloignez-vous et consultez notre page [nid de frelons à Champs-sur-Marne](/destruction-nid-frelon/champs-sur-marne). Une photo au zoom nous suffit pour vous orienter vers la bonne intervention.' },
    { q: 'Intervenez-vous à Chelles et dans les communes qui touchent Champs ?', a: 'Oui. Au nord, passé la Marne et ses îles, vous êtes à [Chelles](/chenilles-processionnaires/chelles) ; sa montagne et son canal ont leur propre page. Gournay-sur-Marne, Noisy-le-Grand, Noisiel et Émerainville complètent le tour de la commune, et nous nous y déplaçons aussi.' },
    { q: 'Une équipe peut-elle venir en urgence un soir à Champs-sur-Marne ?', a: 'Oui, nos interventions ont lieu 7j/7, soirs et week-ends compris. La lumière du jour reste préférable pour travailler à la perche, et nous vous dirons franchement si le nid peut attendre le lendemain. Appelez le **07 68 07 72 19** en indiquant votre quartier et l’accès.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_CHAMPS,
    WIKI_CHAMPS,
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
      titre: 'Chenilles processionnaires à Champs-sur-Marne : à retenir avant de partir en balade',
      points: [
        '**Marcher au milieu du chemin** et regarder les troncs de chênes d’avril à juillet.',
        '**Lever les yeux sous les pins** de janvier à mai : le nid est au bout des branches.',
        '**Pas de forêt de pins** recensée par l’IGN dans la commune, malgré 29,5 % de forêts.',
        '**Platanes hors de cause** : ils ne nourrissent aucune des deux espèces.',
        '**Traitement dès 89 € TTC**, 149 € TTC à la perche, devis gratuit pour les résidences.',
        '**Près de sept logements sur dix sont des appartements** : pour un arbre commun, prévenez le syndic ou le bailleur.',
        '**Garantie 1 an** sur le retrait, attestation pour le gestionnaire.',
      ],
    },
    barometre: 'Cette page distingue deux types de données : celles de la commune (Insee, Wikipédia, IGN) et celles des chenilles (agences régionales de santé, ministère de l’Agriculture, Ville de Paris, Wikipédia). Aucune ne permet de dire combien d’arbres sont touchés à Champs. Pour approfondir : [le cycle de la chenille et ses dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'La vidéo de notre chantier de Versailles montre le travail à la perche télescopique dans un pin, puis dans des cèdres. C’est la technique que nous privilégions quand une nacelle ne peut pas entrer, au pied d’un immeuble ou dans un jardin étroit. Pour l’autre espèce, voyez [le retrait manuel d’un nid sur un chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Quel traitement contre les chenilles processionnaires à Champs-sur-Marne ? Une réponse par saison',
      intro: 'Plutôt qu’une méthode unique, un calendrier. Selon le mois de votre appel, nous ne ferons pas la même chose, et il arrive que le meilleur conseil soit d’attendre quelques semaines.',
      items: [
        { t: 'De décembre à février : vider les pins', x: 'Les colonies sont rassemblées dans leurs nids. Le **retrait des nids** se fait à la main ou à la perche, avant toute descente. C’est la période la plus favorable pour une résidence qui veut traiter plusieurs pins à la fois.' },
        { t: 'De février à avril : barrer la route', x: 'Quand un nid est trop haut ou découvert tard, l’écopiège prend le relais. Sa collerette arrête les chenilles sur le tronc et les dirige vers un sac rempli de terre. Le dispositif s’enlève ensuite avec les mêmes précautions.' },
        { t: 'De mai à juillet : s’occuper des chênes', x: 'La plaque de soie est détachée de l’écorce, puis détruite. La Ville de Paris choisit la même fenêtre, fin de printemps ou début d’été, pour les lieux ouverts au public.' },
        { t: 'En été : attraper les mâles', x: 'Les pièges à phéromones visent les papillons du pin, en vol de fin juin à mi-août selon le ministère de l’Agriculture. Ils ne remplacent pas l’hiver, ils l’allègent.' },
        { t: 'À l’automne : loger les mésanges', x: 'Un nichoir installé tôt a plus de chances d’être occupé au printemps. C’est aussi la saison pour vérifier les jeunes nids et prendre date avant les froids.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de lutte contre les chenilles processionnaires à Champs-sur-Marne : six engagements concrets',
      items: [
        { t: 'Parler au bon décideur', x: 'Devis envoyé au syndic, au bailleur ou à la direction du site.' },
        { t: 'Dire quand attendre', x: 'Un **traitement** hors saison coûte sans aider : nous vous le signalons.' },
        { t: 'Travailler sans pulvérisation', x: 'Un **traitement** par retrait, pièges et nichoirs : pas de produit projeté dans les branches.' },
        { t: 'Garder les lieux propres', x: 'Les nids retirés sont détruits, aucun ne reste sur la pelouse.' },
        { t: 'Annoncer le prix', x: 'Le montant est connu avant le rendez-vous, dès 89 € TTC.' },
        { t: 'Rester joignables', x: 'Téléphone et WhatsApp, semaine et week-end, depuis Saint-Maurice.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée de l’équipe à Champs-sur-Marne : organiser l’immeuble ou le jardin',
      faire: [
        'Poser une **affichette** dans le hall avec l’emplacement de l’arbre.',
        'Prévoir un **itinéraire** qui évite le pied du tronc.',
        'Libérer les **places de stationnement** voisines.',
        'Fermer les **fenêtres** des étages situés en face.',
        'Garder les **photos datées** pour le gestionnaire.',
      ],
      eviter: [
        'Passer le **souffleur à feuilles** autour de l’arbre.',
        'Autoriser les **jeux de ballon** sous les branches.',
        'Décrocher la soie avec une **canne à pêche**.',
        'Marcher **pieds nus** sur la pelouse.',
        'Déplacer une procession avec une **pelle**.',
      ],
      note: 'Vêtements exposés : lavage à plus de 60 °C, conseille l’ARS d’Auvergne-Rhône-Alpes. Autres gestes utiles dans notre guide [prévention et traitement des processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'Dans une ville d’immeubles, le prix d’un traitement dépend d’abord du nombre d’arbres et de leur hauteur. Comptez 89 € TTC pour un premier nid accessible et 149 € TTC pour un nid pris à la perche. Une résidence entière, un campus ou un arbre à traiter en nacelle reçoit un devis gratuit, préparé sur photos.',
    garantie: {
      titre: 'Garantie d’un an à Champs-sur-Marne : utile surtout là où les arbres se touchent',
      paras: [
        'Notre retrait est couvert pendant **1 an**, selon les conditions du devis. Dans une résidence, indiquez à qui revient le suivi : si le gestionnaire change, le document doit rester accessible au suivant.',
        'Une forêt voisine ne se traite pas depuis un jardin. En milieu ouvert, les papillons du pin peuvent se disperser jusqu’à cinq ou six kilomètres de leur lieu de naissance, note Wikipédia. Nous le disons avant de commencer : la garantie concerne l’arbre traité, pas tout ce qui vole autour.',
      ],
    },
    pros: {
      titre: 'Campus, bailleurs, syndics de Champs-sur-Marne : un plan contre les chenilles processionnaires',
      intro: 'Une pelouse ouverte à tous les résidents ne se gère pas comme un jardin. Nous aidons les gestionnaires à décider quels arbres contrôler, à quelle date, et comment informer les usagers.',
      items: [
        { t: 'Résidences étudiantes et foyers', x: 'Consigne affichée à l’accueil, retrait pendant les heures calmes, attestation pour la direction.' },
        { t: 'Bailleurs du Luzard, de Picasso ou de Nesles', x: 'Regroupement des arbres d’un même secteur dans un seul devis de **traitement**, bâtiment par bâtiment.' },
        { t: 'Bureaux et locaux du campus', x: 'Parvis, terrasses et parkings plantés : passage pendant les congés ou avant l’ouverture.' },
        { t: 'Écoles, crèches et centres de loisirs', x: 'Le gestionnaire du site choisit la date, de préférence sans enfants sur place, et reçoit l’attestation.' },
      ],
    },
    prevention: {
      titre: 'Garder un œil sur ses arbres à Champs-sur-Marne : cinq habitudes contre les processionnaires',
      items: [
        { t: 'Nommer un guetteur', x: 'Un voisin des étages supérieurs note chaque hiver les boules blanches visibles dans les pins.' },
        { t: 'Dresser la liste des arbres', x: 'Pins, cèdres et chênes seulement : l’inventaire d’une résidence tient sur une page.' },
        { t: 'Réserver l’écopiège', x: 'Commandé en janvier, posé avant la descente, retiré quand la saison est finie.' },
        { t: 'Installer des nichoirs', x: 'Une expérience belge citée par Wikipédia en plaçait un tous les 30 mètres.' },
        { t: 'Choisir la prochaine plantation', x: 'La Ville de Paris ne plante de pin que là où le public est peu exposé : une idée à reprendre près des jeux.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Champs-sur-Marne (77420) : agir dans le bon ordre',
      paras: [
        'D’abord les personnes : respiration difficile ou gonflement, **15** ou **112**. Ensuite l’animal : vétérinaire, sans lui frotter la langue. Puis le lieu : on ferme l’accès, on détourne le passage, on prévient les voisins. L’arbre vient en dernier, et c’est là que nous entrons en scène.',
        'Un message WhatsApp avec le nom du quartier et deux photos accélère tout. Par téléphone, le **07 68 07 72 19** répond aussi le week-end. Un **exterminateur de chenilles processionnaires** vous donne le prix, puis se rend à Champs-sur-Marne équipé pour travailler dès son arrivée.',
      ],
    },
    mairieNote: 'Pour une rue, un square ou un parc communal de Champs-sur-Marne, contactez la mairie en précisant le quartier, car la ville en compte plusieurs, séparés par les bois et les voies. Pour un bois ou un domaine clos, demandez qui en assure la gestion. L’ARS Île-de-France mentionne aussi un dispositif national de signalement.',
  },
}
export default fiche
