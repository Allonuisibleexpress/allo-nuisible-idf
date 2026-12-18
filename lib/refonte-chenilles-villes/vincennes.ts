// Chenilles processionnaires à Vincennes : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94080 : 48 193 habitants, 1,90 km², 25 319 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/vincennes.txt (Wikipédia : nom emprunté au bois de Vincennes, au sud, propriété de la
// Ville de Paris ; château longtemps demeure royale ; deuxième commune la plus densément peuplée de France ; bordée au nord par
// Montreuil et au sud par le bois ; sept quartiers (Saint-Louis, Vignerons, République, Sorano, Centre-ville, Diderot, Domaine du
// bois) ; 4,8 % de maisons, 93,7 % d’appartements, 48,1 % de propriétaires occupants et 7,6 % de HLM en 2009 ; couverture des
// voies du RER A à partir de 2004 et trois jardins (Levant à l’ouest du pont de la Pépinière, Midi à l’est du cours Marigny,
// Couchant à l’ouest du pont de l’avenue de la République) ; toponymie gauloise *Vidu-cenna (vidu, « forêt ») ; aménagement
// d’une partie du bois en parc public au XIXe siècle ; sept maternelles, six élémentaires communales, trois élémentaires privées,
// collèges et lycées ; festivités (foulées en février, Prix du bois de Vincennes à l’hippodrome en mars, Course du château et
// opéra en plein air dans le château en juin, cinéma en plein air) ; centre équestre ; dix stations Vélib’), OpenStreetMap via
// infos.py (jardin Cœur de Ville, jardin du Couchant, jardin du Midi), photos de infos.py, IGN BD Forêt V2 (0 ha de forêt de pins).
// Saint-Maurice : 3,3 km (dossier).
// Limitrophes confirmées par un dossier : Saint-Mandé (Wikipédia de Saint-Mandé, page chenilles), Montreuil (au nord, Wikipédia
// de Vincennes, sans page chenilles), bois de Vincennes rattaché à Paris (12e arrondissement, sans page chenilles).
// Fontenay-sous-Bois et Nogent-sur-Marne : non confirmées, non citées comme voisines.
// Photos : squares Félix-Nadar et Robert-de-Cotte inédits sur les pages de la ville ; douves du château (puces), jardin du
// Levant (souris) et square de l’avenue du Château (fourmis) réutilisés une fois, aucune autre photo ne couvrant ces secteurs.
// Écarté : personnes de l’histoire et lauréats de prix, gestionnaire du château (non donné), lieu exact des festivités et du
// centre équestre (non donné), longueur des tronçons couverts du RER (absente de l’extrait), essences des arbres des squares et
// des douves (non données), emplacement des squares dans un quartier (non donné), écoles par nom (non nécessaires).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94080', 'Vincennes')
const WIKI_VIN = wiki('Vincennes', 'bois, château, quartiers, logement, jardins sur le RER A, toponymie, écoles, festivités')
const WIKI_SM = wiki('Saint-Mandé', 'communes limitrophes, dont Vincennes')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Une ville qui doit son nom à une forêt, un château royal, trois jardins posés sur les voies du RER et, au sud, le bois de Vincennes, que la Ville de Paris gère et où vivent les deux processionnaires urticantes. À Vincennes, nous reconnaissons l’espèce sur une simple photo, décrochons puis éliminons les poches de soie des cours et jardins privés, et cerclons les troncs d’écopièges : aucune pulvérisation d’insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Vincennes (94300) : une ville dense adossée au bois',
    paras: [
      '**48 193 Vincennois** tiennent sur **1,90 km²**, soit **25 319 habitants au km²** d’après geo.api.gouv.fr. En France, seule Levallois-Perret la devance pour la densité, selon Wikipédia, et la ville se trouve prise entre deux voisins plus de quatre fois plus grands qu’elle : Montreuil au nord, le **bois de Vincennes** au sud. Ce bois, qui a donné son nom à la ville, appartient à Paris. Son nom gaulois supposé, *Vidu-cenna, contiendrait d’ailleurs le mot vidu, « forêt ».',
      'La Ville de Paris signale dans ce bois la processionnaire du pin, présente aussi dans tous les arrondissements à des degrés divers, et la processionnaire du chêne, qu’elle n’a recensée qu’ici et au bois de Boulogne. Côté commune, l’inventaire BD Forêt de l’IGN ne mentionne aucune forêt de pins à Vincennes ; un pin planté seul dans une cour d’immeuble, un square, un jardin sur dalle ou un alignement peut toutefois porter des poches de soie. Avec 93,7 % d’appartements (Wikipédia), l’arbre d’une cour dépend en règle générale d’un syndic ou d’un bailleur.',
      'Basée à **Saint-Maurice**, à 3,3 km de l’autre côté du bois, notre **société de lutte contre les chenilles processionnaires** regarde d’abord la photo : la poche pend-elle dans des aiguilles ou colle-t-elle à un tronc de chêne ? Période, matériel et prix du traitement en découlent ; comptez **89 € TTC** pour un nid atteignable sans perche ([le service en détail](/services/chenilles-processionnaires)). Dans les cours et jardins vincennois, nous détruisons aussi les [nids de guêpes à Vincennes](/destruction-nid-guepes/vincennes) et les [frelons vincennois](/destruction-nid-frelon/vincennes).',
    ],
  },
  chiffres: [
    { valeur: '25 319 hab/km²', texte: 'à Vincennes d’après geo.api.gouv.fr. Un seul arbre porteur de nids peut concerner tous les logements qui donnent sur sa cour.', source: GEO },
    { valeur: '7 quartiers', texte: 'composent la ville selon Wikipédia, dont l’un s’appelle Domaine du bois. Le massif parisien voisin abrite les deux processionnaires, d’après la Ville de Paris.', source: WIKI_VIN },
    { valeur: '0 ha', texte: 'de pinède vincennoise selon l’inventaire forestier de l’IGN : en ville, la processionnaire du pin colonise des arbres plantés un à un.', source: IGN_BDFORET },
    { valeur: '500 chenilles', texte: 'par jour : ce qu’une mésange peut avaler selon la Ville de Paris, qui pose des nichoirs dans ses bois et jardins. Un allié, pas un substitut au retrait des nids.', source: PARIS_CHENILLES },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Vincennes : douves, jardins sur dalle et squares, cinq lieux à inspecter',
    intro: 'OpenStreetMap recense à Vincennes le jardin Cœur de Ville, le jardin du Couchant et le jardin du Midi ; la ville compte aussi des squares glissés entre les immeubles et, au sud, la lisière du bois parisien. Voici cinq endroits où un nid se repère avant qu’il ne faille un traitement pressé.',
    zones: [
      {
        nom: 'Les douves du château, herbe et vieilles pierres',
        texte: 'Longtemps demeure royale, le **château de Vincennes** a fait la renommée de la ville (Wikipédia). Ses douves engazonnées, au pied des murs, attirent visiteurs et promeneurs. En juin, l’opéra en plein air donné dans le château et la Course du château réunissent du monde, en pleine saison du chêne. Wikipédia rappelle que les poils de cette espèce voyagent sur des dizaines à des centaines de mètres : un nid dans un grand arbre voisin peut gêner une foule assise à distance.',
        photo: photoVille('vincennes', 'douves-du-chateau.jpg', 'Pelouse au fond des douves et hautes murailles du château de Vincennes', 'Les **douves du château** : lors des événements de juin, on vérifie les arbres alentour, saison du chêne oblige.', 'Thierry de Villepin', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:94_Ch%C3%A2teau_de_Vincennes_-_douves.jpg'),
      },
      {
        nom: 'Le jardin du Levant, sur les voies couvertes du RER',
        texte: 'Le chantier de couverture du RER A, lancé en 2004, a donné naissance à trois jardins sur dalle (Wikipédia). Le **jardin du Levant** se trouve du côté ouest du pont de la Pépinière. Planté sur dalle, un jardin de ce type offre des massifs de terre rapportée, chaude et meuble au printemps : le sol que cherche une colonie du pin pour s’enfouir. Si un pin pousse dans ce jardin ou à proximité, ses abords se surveillent de février à avril, au moment des descentes.',
        photo: photoVille('vincennes', 'jardin-du-levant.jpg', 'Allée du jardin du Levant éclairée par des réverbères à la tombée de la nuit, à Vincennes', 'Le **jardin du Levant**, sur la couverture du RER : ses massifs de terre meuble peuvent attirer une colonie du pin au printemps.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Levant_-_Vincennes_(FR94)_-_2021-12-17_-_1.jpg'),
      },
      {
        nom: 'Le square Félix-Nadar et ses bacs de terre',
        texte: 'Entre les immeubles, le **square Félix-Nadar** aligne des bacs plantés. Une jardinière de terre souple au soleil, c’est exactement ce que vise une file de chenilles du pin en fin d’hiver, quand elle quitte son arbre pour s’enterrer à quelques centimètres (ministère de l’Agriculture). D’après l’ARS Île-de-France, le lieu d’enfouissement garde ensuite des poils urticants pendant des années. Les jardiniers de ces bacs ont intérêt à porter des gants, surtout après un printemps où une procession a été aperçue.',
        photo: photoVille('vincennes', 'square-felix-nadar.jpg', 'Bacs plantés alignés dans le square Félix-Nadar, entre des immeubles de Vincennes', 'Les **bacs du square Félix-Nadar** : de la terre souple au soleil, idéale pour une colonie du pin qui veut s’enterrer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_F%C3%A9lix_Nadar_-_Vincennes_(FR94)_-_2023-08-30_-_1.jpg'),
      },
      {
        nom: 'Le square Robert-de-Cotte et son aire de jeux',
        texte: 'Arbustes taillés en boule dans un bac, **aire de jeux** grillagée : le **square Robert-de-Cotte** est un lieu d’enfants. Dans sa réponse à une question écrite d’un sénateur, le ministère de la Santé donne deux exemples de lieux où détruire les nids peut devenir obligatoire en cas d’impact sanitaire manifeste : le parc municipal et la cour d’école. Sur le domaine public, l’ARS Île-de-France prévoit l’intervention d’agents communaux formés et équipés. Aux parents, une règle simple : un enfant ne ramasse jamais une chenille, même immobile.',
        photo: photoVille('vincennes', 'square-robert-de-cotte.jpg', 'Arbustes taillés en boule et grillage de l’aire de jeux du square Robert-de-Cotte, à Vincennes', 'L’**aire de jeux du square Robert-de-Cotte** : un nid repéré sur un arbre proche se signale aussitôt à la mairie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Robert_Cotte_-_Vincennes_(FR94)_-_2021-01-30_-_1.jpg'),
      },
      {
        nom: 'Grands troncs et lierre au square de l’avenue du Château',
        texte: 'Pelouse, lierre en bordure, **grands arbres** : ce square vincennois donne de l’ombre aux beaux jours. Sous un chêne, la période sensible court d’avril à juillet ; le nid y prend la forme d’une nappe soyeuse appliquée sur l’écorce ou une charpentière, et non d’une boule perchée en bout de rameau. Si l’un de ces arbres porte de telles plaques, prévenez la mairie et ne vous installez pas dessous, même pour quelques minutes.',
        photo: photoVille('vincennes', 'square-avenue-du-chateau.jpg', 'Pelouse bordée de lierre et troncs élancés d’un square vincennois, avenue du Château', 'Le **square de l’avenue du Château** : d’avril à juillet, on regarde l’écorce de ses grands arbres avant de s’asseoir à leur pied.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Avenue_Ch%C3%A2teau_-_Vincennes_(FR94)_-_2021-01-23_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Vincennes et son bois : identifier en quatre photos les chenilles processionnaires du pin et du chêne',
    intro: 'Le bois voisin les abrite toutes deux, mais jamais sur le même arbre. Aiguilles : espèce du pin, active de janvier à mai. Feuilles de chêne : espèce du chêne, d’avril à juillet. Le traitement change avec l’espèce. Pour un autre insecte, consultez notre [outil d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Le serpentin de chenilles du pin sur une pelouse',
        texte: 'Robe brunâtre piquetée de rougeâtre, poils serrés, **40 mm** tout au plus d’après l’ARS ; la Ville de Paris décrit des chenilles de 2 à 4 cm progressant en file. Quatre à huit mois et cinq stades séparent l’éclosion de la descente (ministère de l’Agriculture), que l’ARS Auvergne-Rhône-Alpes situe de février à avril : la colonie part alors chercher une terre chaude.',
        photo: { ...PH_PROCESSION, legende: 'Un **serpentin de chenilles du pin** : à Vincennes, il peut traverser une pelouse de jardin public en fin d’hiver.' },
      },
      {
        nom: 'Le flocon de soie géant d’un pin en hiver',
        texte: 'Construit avec l’arrivée du froid et orienté plein sud, ce nid joue le rôle de chauffage collectif (ministère de l’Agriculture). L’ARS Île-de-France le place à la pointe des rameaux ensoleillés, sur pin noir, sylvestre ou maritime, plus rarement sur cèdre. Wikipédia signale qu’il reste dangereux à manipuler une fois vide ; mieux vaut ne jamais le décrocher soi-même.',
        photo: { ...PH_NID_PIN, legende: 'Un **flocon de soie hivernal** au bout d’une branche de pin : depuis un balcon vincennois, il se repère en décembre.' },
      },
      {
        nom: 'Le paquet de chenilles du chêne sur son feutre de soie',
        texte: 'Jaunâtre, une ligne foncée sur le dos, elle peut mesurer **50 mm** (ARS Île-de-France) ; Wikipédia la décrit gris argenté au dernier stade, entre 25 et 35 mm. Uniquement sur chêne, elle vit en colonies de **centaines** d’individus dans une poche de soie plaquée contre l’écorce. Son cycle et ses dangers sont décrits dans [cycle et dangers des chenilles processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
        photo: { ...PH_CHENE_NID, legende: 'Un **paquet de chenilles du chêne** sur son nid : un spectacle connu du bois voisin, à surveiller aussi sur un chêne de jardin vincennois.' },
      },
      {
        nom: 'La caravane du chêne qui longe le tronc',
        texte: 'La Ville de Paris date ses premières sorties de mai à la mi-juillet ; on la croise peu au sol, et c’est par l’air que le danger circule, depuis les nids. Pondus en juillet, ses œufs passent l’hiver avant d’éclore au printemps ; la nymphose a lieu dans la poche de soie, en juin, et une flambée peut se répéter quatre ou cinq ans (Wikipédia).',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **caravane du chêne sur l’écorce** : près du bois, les rafales de juin dispersent ses poils au-dessus des rues.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Vincennes : saisons, fêtes de plein air, coureurs, cavaliers et chiens',
    paras: [
      'L’agenda vincennois, lu avec le calendrier de l’ARS Île-de-France. En **novembre**, les poches du pin sont achevées. Entre **janvier et mai**, le danger se tient sous les pins : les foulées de février se courent en pleine saison. Entre **avril et juillet**, il passe sous les chênes, ce qui englobe la Course du château, le cinéma et l’opéra en plein air de juin. De la **fin juin à la mi-août**, les papillons du pin volent (ministère de l’Agriculture). D’où notre traitement : échenillage des pins en hiver, colliers posés avant les descentes, poches du chêne retirées à la belle saison.',
      'Pour les spectateurs d’une séance en plein air ou les coureurs, quelques réflexes suffisent. Manches et jambes couvertes, pas de pause sous un pin au premier semestre ni sous un chêne au printemps, mains loin des yeux : ce sont les conseils de l’ARS Île-de-France. Au retour, Santé.fr préconise de passer sous la douche, cheveux compris, et de mettre aussitôt les habits au lavage. D’après l’ARS Île-de-France, la peau réagit en moins de 8 heures, l’œil en 1 à 4 heures.',
      'Wikipédia liste parmi les équipements de la ville un centre équestre, avec carrière et trois manèges, et deux prix hippiques figurent à son calendrier. Chevaux, chiens et chats figurent tous parmi les animaux que l’ARS Île-de-France juge exposés, la langue et les muqueuses pouvant aller jusqu’à la nécrose. Bave abondante, gonflement, souffle difficile : ce sont les signes relevés par la préfecture des Yvelines. Gants, puis vétérinaire ; deux lignes antipoison vétérinaires répondent jusqu’à minuit, le 02 40 68 77 40 puis, à défaut, le 04 78 87 10 40.',
      'L’espèce du pin connaît, selon le ministère de l’Agriculture, des pics d’un à trois ans séparés par cinq à huit ans de calme, et Wikipédia mentionne en 2010 sa progression vers le nord, notamment en Île-de-France. Une même année peut donc être tranquille dans une cour et chargée dans la suivante. Même dénudé, l’arbre survit : l’enjeu est sanitaire, pas forestier. Chaque hiver, un tour des cimes depuis les fenêtres permet de compter les nids.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Vincennes (94300) : quatre étapes, de la photo au suivi',
    etapes: [
      { t: 'Deux photos, depuis la cour ou un balcon', x: 'L’arbre en entier sur un premier cliché, la poche de soie sur un second, le tout pris à distance et transmis par WhatsApp. Nous y lisons l’espèce, le nombre de poches, leur hauteur et le chemin d’accès à la cour. Le tarif est fixé d’emblée : **89 € TTC** quand le nid s’atteint de la main, **149 € TTC** quand la perche télescopique s’impose ; cour étroite, nacelle ou série d’arbres : **sur devis**.' },
      { t: 'Le retrait en tenue complète', x: 'Ganté, masqué, en combinaison et lunettes, le technicien sectionne le rameau du pin ou décolle la nappe du chêne, puis assure une destruction sécurisée qui garde les poils hors de la cour. Pour le pin, on intervient l’hiver, avant que la colonie ne descende ; pour le chêne, au printemps ou en été.' },
      { t: 'Écopièges et pièges à phéromones', x: 'Faute de pouvoir atteindre une poche de pin, nous cerclons le tronc d’un **écopiège** avant la descente : sa collerette mène la colonie dans un sac de terre. En été, des **pièges à phéromones** attirent et retiennent les mâles, si bien que les pontes diminuent.' },
      { t: 'Planning et garantie', x: 'Vous conservez un planning pour la saison suivante, nos recommandations sur les **nichoirs à mésanges** et la liste des arbres à proscrire sous les fenêtres. Une garantie d’**un an** couvre le **traitement**, et une attestation est délivrée au syndic ou au bailleur qui la réclame.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Vincennes (94300) : cinq situations vincennoises',
    cas: [
      { t: 'Une poche blanche dans le pin d’une cour d’immeuble', x: 'Décembre : du balcon, une résidente aperçoit une boule de soie au sommet du pin de la cour et écrit au syndic. Décrochage à la perche, destruction sécurisée, et collier autour du fût si un rameau reste trop haut, posé avant février. **149 € TTC** pour un nid perché, devis pour plusieurs.' },
      { t: 'Une file de chenilles qui descend vers une jardinière', x: 'Mars, square ou cour : la colonie cherche une terre meuble. Enfants et chiens à l’écart, pas de balai, pas d’arrosage, une photo de loin. Le traitement s’attaque ensuite à l’arbre d’où elle vient : poches restantes décrochées, fût équipé en vue de l’an prochain.' },
      { t: 'Juin, une nappe soyeuse au-dessus des jeux d’une copropriété', x: 'Le chêne domine l’aire de jeux de la résidence. Un parent photographie le tronc et prévient le syndic, qui nous confie l’**élimination des nids** puis range l’attestation de traitement. Pour un très grand chêne entre deux bâtiments, la nacelle se chiffre sur devis.' },
      { t: 'Un chien revenu du bois en salivant', x: 'L’animal d’abord, c’est une **urgence** : on le manipule avec des gants, on ne frotte surtout pas, on file chez le vétérinaire. Si les chenilles venaient du bois, prévenez la Ville de Paris, gestionnaire de ces arbres ; notre champ, ce sont les arbres privés de la commune.' },
      { t: 'Un nid vide oublié dans le cèdre d’une maison ancienne', x: 'Vincennes compte quelques maisons (4,8 % des logements en 2009, Wikipédia). Dans le jardin de l’une d’elles, un nid gris de l’an passé pend d’un cèdre. Vide, il garde des poils irritants plusieurs années : il se retire sous protection complète, comme un nid occupé.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Vincennes : préfet, mairie, Ville de Paris, syndic, qui intervient sur quels arbres ?',
    paras: [
      'Pris le 25 avril 2022, le décret n° 2022-686 a fait entrer pin et chêne processionnaires sur la liste, fixée à l’article D. 1338-1 du code de la santé publique, des espèces dont la prolifération menace la santé humaine. Le **préfet** de chaque département où elles sont présentes fixe par arrêté les mesures de prévention et de lutte (article R. 1338-4) ; le **maire** fait appliquer ces mesures sur sa commune et peut désigner des référents (article R. 1338-8). Ces espèces sont indigènes, rappelle l’ARS Île-de-France : on réduit le risque, on n’efface pas l’espèce.',
      'Trois propriétaires se partagent les arbres que voient les Vincennois. Le bois, d’abord, est parisien : ses arbres sont l’affaire de la Ville de Paris. Les arbres des rues, des squares et des jardins publics de la commune relèvent de la mairie. Les arbres privés, enfin, se confient à une entreprise spécialisée selon l’ARS : 48,1 % des résidences principales étaient occupées par leur propriétaire en 2009 (Wikipédia), mais l’arbre d’une cour reste l’affaire du **syndic**, qui commande le **traitement**.',
      'Les logements HLM représentaient 7,6 % du parc en 2009 (Wikipédia) ; pour leurs espaces verts, le bailleur décide. À titre d’exemple dans le Val-de-Marne, l’arrêté municipal n° 2026-206 de Fresnes, daté du 30 juin 2026, impose une surveillance régulière aux propriétaires, syndics, bailleurs et occupants, et le recours à une entreprise spécialisée si l’infestation devient dangereuse. Ce texte ne vaut que pour Fresnes ; renseignez-vous en mairie de Vincennes pour connaître les règles locales.',
    ],
  },
  faq: [
    { q: 'Vincennes : combien coûte l’enlèvement d’un nid de chenilles processionnaires ?', a: '**89 € TTC** quand le nid se décroche à la main, **149 € TTC** avec la perche télescopique. Nacelle, cour enclavée, plusieurs arbres ou résidence : **sur devis** gratuit, communiqué avant le déplacement ([tarifs détaillés](/tarifs/chenilles-processionnaires)).' },
    { q: 'J’habite le quartier Domaine du bois : suis-je plus exposé aux chenilles ?', a: 'Le bois voisin abrite les deux espèces selon la Ville de Paris, et les poils du chêne voyagent avec l’air sur des dizaines à des centaines de mètres (Wikipédia). Plus vous êtes près de la lisière, plus il vaut la peine de rentrer le linge et de fermer les fenêtres les jours de vent, d’avril à juillet.' },
    { q: 'J’ai vu un nid dans le bois en promenant le chien : qui avertir ?', a: 'Propriété de Paris, le bois a pour gestionnaire la Ville de Paris : c’est elle qu’il faut avertir, photo à l’appui. La mairie de Vincennes ne gère que les arbres de la commune. Gardez vos distances.' },
    { q: 'Je cours les foulées de Vincennes ou la Course du château : quelles précautions ?', a: 'Les foulées de février tombent dans la période à risque des pins, la Course du château de juin dans celle des chênes. Ne vous arrêtez pas sous un arbre porteur de nids, évitez de vous frotter les yeux, et douchez-vous en rentrant, cheveux compris (Santé.fr). Vêtements de course lavés au-dessus de 60 °C.' },
    { q: 'Je vais à l’opéra ou au cinéma en plein air en juin : faut-il s’inquiéter ?', a: 'Juin est en pleine saison du chêne. Avant de vous installer, regardez si les arbres au-dessus de vous portent des plaques de soie sur le tronc ; si c’est le cas, déplacez-vous et prévenez l’organisateur. Les poils voyagent avec le vent : ne restez pas sous le vent d’un arbre infesté.' },
    { q: 'Je monte au centre équestre : mon cheval est-il concerné ?', a: 'Oui : les équidés font partie des animaux que l’ARS Île-de-France juge exposés, langue et muqueuses comprises. Évitez de le laisser brouter sous un pin de janvier à mai ou sous un chêne d’avril à juillet, et appelez le vétérinaire au moindre gonflement des lèvres ou de la langue.' },
    { q: 'Et les trois jardins bâtis sur la couverture du RER A ?', a: 'Comme tout jardin public planté. Leurs massifs offrent une terre meuble où une colonie du pin peut s’enfouir au printemps. Un nid aperçu dans un de leurs arbres se signale à la mairie de Vincennes, avec une photo et l’emplacement précis.' },
    { q: 'Locataire au quatrième, j’aperçois un nid dans l’arbre de la cour : que faire ?', a: 'Prévenir par écrit le gestionnaire de l’immeuble, syndic de copropriété ou bailleur social, en joignant une photo datée. C’est lui qui passe commande ; il peut ensuite afficher notre attestation de traitement dans le hall.' },
    { q: 'Le nom de Vincennes a-t-il un lien avec la forêt ?', a: 'Une des hypothèses rapportées par Wikipédia rattache Vincennes au gaulois *Vidu-cenna, bâti sur vidu, la « forêt ». Aujourd’hui, cette forêt est le bois de Vincennes, rattaché à Paris, où la Ville de Paris signale les deux processionnaires.' },
    { q: 'Un nid au square Robert-de-Cotte ou au square Félix-Nadar : qui prévenir ?', a: 'La mairie de Vincennes, responsable des squares communaux, avec une photo et la position précise de l’arbre. L’ARS Île-de-France confie ces arbres publics à des agents formés et équipés. En attendant, les enfants jouent ailleurs.' },
    { q: 'Les bacs plantés d’un square ou d’une cour peuvent-ils abriter des chenilles enterrées ?', a: 'Oui : en fin d’hiver, la colonie du pin s’enfouit à quelques centimètres dans un sol chaud et meuble (ministère de l’Agriculture), et l’ARS Île-de-France prévient que ces terres gardent des poils actifs durant des années. Jardinez ces bacs avec des gants si une procession y a été vue.' },
    { q: 'Le pin de notre cour a perdu ses aiguilles : va-t-il mourir ?', a: 'Non : le ministère de l’Agriculture indique qu’un pin entièrement dépouillé par les chenilles survit. Le souci est d’ordre sanitaire, à cause des nids et des poils. Faites retirer les nids en hiver et posez un écopiège avant la descente ; l’arbre reprendra.' },
    { q: 'Un nid tombé sur le trottoir : je peux le jeter ?', a: 'Non. La préfecture des Yvelines demande de ne toucher ni nids ni cocons, morts compris, et l’ARS Île-de-France rappelle que leurs poils restent actifs des années. Écartez les passants ; trottoir : prévenez la mairie ; cour privée : appelez-nous.' },
    { q: 'Combien de temps dure une réaction après contact avec les poils ?', a: 'L’ARS Auvergne-Rhône-Alpes indique une éruption apparue en une à douze heures, qui peut durer 10 à 18 jours. Retirez les poils au ruban adhésif, douche et vêtements lavés à plus de 60 °C. En cas de détresse respiratoire, faites le 15 ou le 112 (le 114 pour les personnes sourdes ou malentendantes) ; pour le reste, votre médecin ou le centre antipoison au 01 40 05 48 48.' },
    { q: 'Pourquoi ne pulvérisez-vous pas de produit ?', a: 'Le Bacillus thuringiensis, appliqué sur les jeunes chenilles avant les processions, est un produit phytosanitaire, et nous ne le proposons pas. Notre traitement reste mécanique : poches décrochées, colliers, leurres, nichoirs.' },
    { q: 'Des nichoirs à mésanges dans une cour vincennoise, est-ce utile ?', a: 'En complément. La Ville de Paris crédite chaque mésange de 500 chenilles par jour au maximum, et la mésange charbonnière s’attaque aux chenilles âgées (Wikipédia). Les gîtes à chauves-souris aident contre les papillons. Aucun ne remplace le retrait des nids.' },
    { q: 'Quels arbres éviter de planter dans une cour d’immeuble ?', a: 'Les pins, que préfère la processionnaire du pin, avec les cèdres en dernier recours, et les chênes, seuls hôtes de celle du chêne. Paris réserve ses nouveaux pins aux lieux peu passants (Ville de Paris) : appliquez la même règle à une cour où jouent des enfants.' },
    { q: 'Les pièges à phéromones suffisent-ils ?', a: 'Non. Ils capturent les papillons mâles en été et réduisent la ponte, mais ne touchent pas aux nids déjà formés. L’ARS Auvergne-Rhône-Alpes les associe à d’autres mesures ; chez nous, ils complètent le retrait des nids et l’écopiège.' },
    { q: 'Vous déplacez-vous aussi autour de Vincennes ?', a: 'Oui. Parmi les communes limitrophes, [Saint-Mandé](/chenilles-processionnaires/saint-mande) a sa propre page ; Montreuil, au nord, est desservie depuis Saint-Maurice. Au sud, le bois de Vincennes relève de Paris, qui gère ses arbres.' },
    { q: 'Une urgence chenilles un dimanche soir à Vincennes : venez-vous ?', a: 'Oui : notre équipe sort tous les jours, dimanche soir compris. Poche de soie au-dessus d’un toboggan, file de chenilles devant une école, chien qui a léché une chenille : ces cas passent en **urgence**. Photo par WhatsApp ou appel au 07 68 07 72 19, et le tarif vous est donné avant que nous quittions Saint-Maurice.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VIN,
    WIKI_SM,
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
      titre: 'Chenilles processionnaires à Vincennes (94300) : l’essentiel en sept lignes',
      points: [
        '**Premier semestre sous les pins, printemps et début d’été sous les chênes** : janvier-mai et avril-juillet selon l’ARS.',
        '**Le bois au sud** : propriété parisienne ; la Ville de Paris gère ses arbres et y a repéré les deux espèces.',
        '**Zéro pinède** dans l’inventaire de l’IGN : les poches du pin se logent sur des arbres isolés de cours, squares et jardins.',
        '**Prix** : 89 € TTC le nid accessible à la main, 149 € TTC s’il faut la perche, devis pour une cour complexe ([nos prix](/tarifs/chenilles-processionnaires)).',
        '**Un traitement mécanique** : poches décrochées, colliers, leurres, nichoirs, aucun insecticide.',
        '**93,7 % d’appartements** : l’arbre de cour relève du syndic ou du bailleur, le square public de la mairie.',
        '**Garantie 1 an**, attestation pour le syndic, départ de Saint-Maurice à 3,3 km, 7j/7.',
      ],
    },
    barometre: 'Biologie, calendrier et risques des chenilles : deux ARS (Île-de-France et Auvergne-Rhône-Alpes), Santé.fr, le ministère de l’Agriculture, la Ville de Paris, Wikipédia. Portrait de Vincennes : Wikipédia, OpenStreetMap, l’inventaire forestier de l’IGN, geo.api.gouv.fr. Pour les gestes de chaque saison : [traitement et prévention des chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    interventionNote: 'Sur le chantier vidéo de Versailles, nos techniciens décrochent les nids depuis le sol, perche télescopique en main, dans un pin puis dans plusieurs cèdres, sans avoir besoin de nacelle. Tout sur l’espèce du chêne : [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
    methodes: {
      titre: 'Comment nous traitons les chenilles processionnaires à Vincennes : perche, collier, leurres et nichoirs',
      intro: 'À Vincennes, nous travaillons surtout dans des cours d’immeubles et des jardins privés : l’accès compte autant que l’espèce, la saison et la hauteur des nids.',
      items: [
        { t: 'Le retrait des nids, puis leur élimination', x: 'Coupée de la main ou décrochée depuis le sol, chaque poche est ensuite détruite de façon sécurisée, sans fuite de poils. Wikipédia conseille d’écheniller les pins l’hiver, de préférence passé une nuit froide ; les chênes se traitent du printemps au début de l’été.' },
        { t: 'L’écopiège sur le tronc', x: 'Cerclant le fût du pin, sa collerette canalise la colonie descendante jusqu’à un sac de terre. On l’installe aux derniers jours de l’hiver, là où la perche ne passe pas.' },
        { t: 'Les leurres à phéromones', x: 'Accrochés l’été près de l’arbre, ils retiennent les mâles ; moins de femelles fécondées, moins de poches au prochain hiver.' },
        { t: 'Les nichoirs et les gîtes', x: 'Mésanges et chauves-souris chassent chenilles et papillons : un appui en ville dense, jamais un remplaçant de l’échenillage.' },
        { t: 'Ce que nous écartons', x: 'Le Bacillus thuringiensis, absent de nos prestations, et toute manœuvre qui laisserait une poche s’écraser dans une cour pavée.' },
      ],
    },
    pourquoi: {
      titre: 'Vincennes : pourquoi les copropriétés choisissent notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Le prix sur photo', x: 'Connu avant notre arrivée : le nid bas à 89 € TTC, le nid perché à 149 € TTC, un devis gratuit au-delà.' },
        { t: 'L’espèce identifiée', x: 'Pin ou chêne : chaque espèce a sa saison de traitement.' },
        { t: 'Des cours épargnées par les poils', x: 'Nids détruits de façon sécurisée, sans dispersion sur les allées.' },
        { t: 'Un équipement complet', x: 'Nos techniciens ne sortent jamais sans combinaison, gants, masque ni lunettes.' },
        { t: 'Une prévention suivie', x: 'Calendrier, écopièges, phéromones et nichoirs pour l’hiver suivant.' },
        { t: 'À 3,3 km', x: 'Depuis Saint-Maurice, nous rejoignons Vincennes rapidement, 7j/7.' },
      ],
    },
    attente: {
      titre: 'Chenilles repérées à Vincennes : les bons gestes avant notre passage',
      faire: [
        'Photographier l’arbre **de loin**, depuis une fenêtre ou la rue.',
        'Éloigner **enfants et animaux** de l’arbre.',
        'Rentrer le **linge** étendu au balcon.',
        'Prévenir le **syndic** ou le gardien.',
        'Mettre à laver, à plus de 60 °C, les **affaires** portées dehors.',
      ],
      eviter: [
        '**Balayer ou arroser** une procession.',
        'Taper dans le nid avec un **manche** ou viser au tuyau.',
        'Toucher chenilles, nids ou cocons, **même morts**.',
        'Porter la main aux **yeux** au retour d’une promenade.',
        'Lâcher le chien **sans laisse** près de l’arbre.',
      ],
      note: 'Pour l’espèce du pin en détail : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    },
    tarifsIntro: 'Chez les Vincennois, la facture du traitement tient à quatre paramètres : espèce, nombre de poches, hauteur, accès. Un résineux coincé au fond d’une cour pavée réclame plus de manœuvres qu’un arbre de jardin ouvert sur la rue. Prix indiqué sur photo.',
    garantie: {
      titre: 'Vincennes : notre garantie d’un an contre le retour des nids de chenilles',
      paras: [
        'Le bois de Vincennes est tout proche, et la femelle du pin couvre parfois quelques kilomètres avant de pondre : une poche neuve sur un arbre déjà traité ne prouve donc pas que le travail était mal fait. Notre première tâche consiste à retrouver d’où vient la colonie.',
        'Au cours des **douze mois** suivant l’intervention, toute nouvelle poche sur un arbre traité justifie notre retour, avec constat puis intervention aux conditions écrites du devis.',
      ],
    },
    pros: {
      titre: 'Cours d’immeubles vincennoises : un plan annuel de traitement des chenilles processionnaires pour syndics et bailleurs',
      intro: 'Dans une ville où 93,7 % des logements sont des appartements, un calendrier annuel simplifie la gestion des arbres.',
      items: [
        { t: 'Syndics de copropriété', x: 'Tour des cours et des jardins communs, chiffrage individualisé, attestation versée au dossier de l’assemblée.' },
        { t: 'Bailleurs sociaux', x: 'Calendrier commun à toutes leurs résidences de la ville, preuve d’intervention pour chaque adresse.' },
        { t: 'Écoles privées et crèches', x: 'Visite avant janvier pour les pins et avant avril pour les chênes, quand les enfants ne sont pas là.' },
        { t: 'Commerces et terrasses', x: 'Arbre au-dessus d’une terrasse : contrôle au printemps, retrait des nids avant les beaux jours.' },
      ],
    },
    prevention: {
      titre: 'Vincennes : limiter le retour des chenilles processionnaires après le traitement',
      items: [
        { t: 'Décembre : compter les nids', x: 'Depuis les fenêtres, les nids d’hiver du pin se voient bien.' },
        { t: 'Février : l’écopiège', x: 'Il arrête les chenilles des poches que la perche n’atteignait pas.' },
        { t: 'Été : les phéromones', x: 'Moins de papillons mâles, moins de pontes.' },
        { t: 'Automne : les nichoirs', x: 'Posés tôt, ils attirent les mésanges au printemps.' },
        { t: 'Plantation : la bonne essence', x: 'Ni pin, ni cèdre, ni chêne au-dessus d’une aire de jeux.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Vincennes (94300) : une intervention rapide, 7j/7',
      paras: [
        'Poche de soie suspendue au-dessus d’un toboggan, file de chenilles sur le parvis d’une école, chien qui revient la langue enflée : chaque fois, il y a **urgence**. Une gêne respiratoire ou une allergie sévère chez une personne se traite d’abord par le 15 ou le 112.',
        'Quant à l’arbre, un cliché sur WhatsApp ou un appel au **07 68 07 72 19** permet à notre **société de lutte contre les chenilles processionnaires** de vous chiffrer le traitement ; l’**exterminateur de chenilles processionnaires** n’a ensuite que le bois à franchir depuis Saint-Maurice, perche télescopique et combinaison dans le coffre.',
      ],
    },
    mairieNote: 'Arbre d’alignement, de square ou de jardin public vincennois : le nid se déclare en **mairie**, garante des règles de lutte dans la ville. Le bois, lui, relève de la Ville de Paris, qui gère ses arbres. L’ARS Île-de-France fait aussi état d’un dispositif national de signalement.',
  },
}
export default fiche
