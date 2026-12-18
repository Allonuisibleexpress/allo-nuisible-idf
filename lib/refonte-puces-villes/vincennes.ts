// Puces à Vincennes : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/vincennes.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94080', 'Vincennes')
const WIKI_V = wiki('Vincennes', 'densité, sept quartiers, logement en 2009, bois et château, RER A et jardins couverts, place Diderot, rue de Fontenay')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Ville parmi les plus denses de France, Vincennes vit en appartement, entre le bois, le château et les voies couvertes du RER A. Chien promené sous les arbres du bois, deux-pièces repris derrière un locataire et son chat, logement rouvert à la rentrée : nous remontons d’abord à la source des puces, puis nous traitons l’appartement entier.',
  societe: {
    titre: 'Société de désinsectisation à Vincennes (94300) : contre les puces, l’appartement compte plus que le pelage',
    paras: [
      'Plus de **25 000 habitants au km²** : avec **48 193 habitants** sur **1,90 km²** (Insee), Vincennes n’est dépassée en France que par Levallois-Perret pour la densité, selon Wikipédia. En 2009, on y comptait **93,7 %** d’appartements parmi les logements. Côté puces, cela signifie des chiens et des chats qui vivent à l’intérieur, sur parquet ou moquette, dans des immeubles où caves et cours se touchent.',
      'Sur un animal infesté, on n’aperçoit que la partie émergée : à peu près **5 %** des puces du foyer. Les **95 %** restants vivent dans le logement, sous forme d’œufs, de larves et de cocons (Wikipédia, puce du chat). Soigner le chien ou le chat sans s’occuper des sols laisse ce réservoir intact. Notre **société de désinsectisation** prend donc en charge l’appartement, en accord avec le vétérinaire qui s’occupe de l’animal.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice**, au sud du bois, chaque jour de la semaine, soirée et dimanche inclus. À Vincennes, nous traitons aussi les rongeurs qui introduisent des puces dans les immeubles ([souris à Vincennes](/souris/vincennes), [dératisation à Vincennes](/deratisation/vincennes)) et les [punaises de lit à Vincennes](/punaises-de-lit/vincennes), dont les piqûres prêtent parfois à confusion.',
    ],
  },
  chiffres: [
    { valeur: '25 319 hab/km²', texte: 'à Vincennes, pour 48 193 habitants sur 1,90 km² : des immeubles serrés, où un chat d’appartement passe l’année sur des sols chauffés, propices aux œufs et aux larves.', source: GEO },
    { valeur: '6,5 %', texte: 'des logements vincennois étaient vacants en 2009, d’après Wikipédia : un appartement inoccupé peut garder des puces au cocon, prêtes à sortir quand arrivent les occupants suivants.', source: WIKI_V },
    { valeur: '25 œufs', texte: 'pondus chaque jour par une femelle de puce du chat, et 1 000 à 2 000 sur toute sa vie : un seul chat infesté peut transformer un deux-pièces en réservoir.', source: WIKI_FELIS },
    { valeur: '15 à 27 %', texte: 'des larves seulement sont aspirées dans une moquette, contre environ 90 % des œufs : l’aspirateur aide, il ne remplace pas le traitement des sols.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Vincennes : du Domaine du bois à Saint-Louis, cinq secteurs à connaître',
    intro: 'Sur ses 1,90 km², la ville se découpe en **sept quartiers** : le **Domaine du bois** au sud, le **Centre-ville**, **Diderot**, puis **République**, **Sorano**, **Vignerons** et **Saint-Louis**. La ville est faite d’immeubles presque partout ; ce qui varie, c’est le voisinage : le bois au sud, le métro et le RER au centre, les commerces autour de la mairie, les rues résidentielles ailleurs. Voici ce que chaque secteur change pour les puces.',
    zones: [
      {
        nom: 'Le Domaine du bois, le château et ses douves',
        texte: 'Au sud, la ville touche le **bois de Vincennes**, propriété de la Ville de Paris, et son **château**, longtemps demeure royale. C’est le terrain de promenade des chiens vincennois. Les pelouses en plein soleil et les douves engazonnées conviennent mal aux jeunes puces, que la lumière dessèche ; les sous-bois, les fourrés et les talus humides leur conviennent bien mieux (NPIC), et rongeurs ou animaux sauvages peuvent y semer des puces. Au retour, l’entrée, le paillasson et le panier recueillent les œufs.',
        photo: photoVille('vincennes', 'douves-du-chateau.jpg', 'Les douves engazonnées et les murs du château de Vincennes', 'Les **douves engazonnées du château** : au soleil, l’herbe rase est peu propice aux puces ; les sous-bois voisins le sont davantage.', 'Thierry de Villepin', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:94_Ch%C3%A2teau_de_Vincennes_-_douves.jpg'),
      },
      {
        nom: 'Levant, Midi, Couchant : trois jardins au-dessus des voies',
        texte: 'Pour atténuer le bruit du **RER A**, la tranchée des trains a reçu une couverture au milieu des années 2000 ; trois jardins, le **Levant**, le **Midi** et le **Couchant**, occupent depuis ces dalles, au pied des immeubles. Massifs, haies et talus ferroviaires bordent les résidences : un abri possible pour les rongeurs, un lieu de passage pour les chats du quartier. Dans les logements bas qui donnent sur ces jardins, des piqûres sans animal nous font regarder vers les caves et les cours avant tout traitement.',
        photo: photoVille('vincennes', 'jardin-du-couchant.jpg', 'L’allée sablée, les chaises longues en bois et les massifs du jardin du Couchant à Vincennes', 'Le **jardin du Couchant**, posé sur les voies : massifs et bordures au pied des immeubles, à garder en tête quand un rez-de-chaussée se fait piquer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Couchant_-_Vincennes_(FR94)_-_2021-05-26_-_1.jpg'),
      },
      {
        nom: 'Rue de Fontenay, sur les traces du hameau de la Pissotte',
        texte: 'La **rue de Fontenay** suit l’emplacement du hameau de la **Pissotte**, né au XIVe siècle au pied de la basse-cour du château. Autour, le centre aligne des **immeubles anciens** à caves, cours intérieures et parquets qui ont vécu. Les larves de puces trouvent refuge dans les joints du plancher et contre les plinthes ; dans les étages, c’est l’animal de la maison qui les apporte, au rez-de-chaussée, parfois les rongeurs des caves (NPIC). Notre traitement anti-puces insiste sur les joints du parquet, les seuils et le coin où dort l’animal.',
        photo: photoVille('vincennes', 'rue-de-fontenay.jpg', 'La rue de Fontenay bordée d’immeubles à Vincennes', 'La **rue de Fontenay**, bordée d’immeubles anciens : dans un vieux parquet vincennois, les larves de puces se logent dans les rainures.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Fontenay_-_Vincennes_(FR94)_-_2021-04-22_-_1.jpg'),
      },
      {
        nom: 'Diderot, la place et son marché',
        texte: 'Le quartier **Diderot** s’organise autour de la **place Diderot**, refaite dans le cadre du « Projet de ville » et passée en zone 30, avec ses structures de **marché**. Autour de la mairie, de la rue de Fontenay et de Diderot, commerces de bouche et immeubles partagent des **caves** et des **cours**. Une colonie de rongeurs en sous-sol peut y envoyer des puces vers les logements du bas. Nous traitons l’appartement et indiquons au syndic ce qui relève des parties communes, avec une [dératisation à Vincennes](/deratisation/vincennes) si des traces sont relevées.',
        photo: photoVille('vincennes', 'place-diderot.jpg', 'La place Diderot et ses structures de marché à Vincennes', 'La **place Diderot** et ses structures de marché : sous les commerces voisins, des caves partagées où des rongeurs peuvent porter des puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Diderot_-_Vincennes_(FR94)_-_2021-01-22_-_2.jpg'),
      },
      {
        nom: 'Les rues résidentielles : Saint-Louis, Vignerons, République, Sorano',
        texte: 'Ici, l’habitat mêle **immeubles anciens**, parfois en brique, et quelques **maisons** avec petite cour (4,8 % des logements de la ville étaient des maisons en 2009). Les scénarios y sont domestiques : chat d’appartement, chien promené au square, emménagement après un occupant qui avait un animal. Dans une maison avec cour, les chats du voisinage ajoutent une source, et la cave ou l’appentis entrent dans l’inspection.',
        photo: photoVille('vincennes', 'square-saint-louis.jpg', 'Le square Saint-Louis entouré d’immeubles de brique à Vincennes', 'Le **square Saint-Louis**, entre des immeubles de brique : dans ces étages, le chat de la maison et l’ancien locataire sont les deux pistes à vérifier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Saint_Louis_-_Vincennes_(FR94)_-_2021-01-23_-_4.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Vincennes : les identifier en quatre images',
    intro: 'Dans un appartement, on remarque d’abord le chat qui se gratte ou les boutons aux chevilles, rarement la puce elle-même. Ces photos montrent les quatre signes à chercher. Envoyez-nous la vôtre par WhatsApp : nous vous répondons avec l’identification, sans frais.',
    items: [
      {
        nom: 'L’adulte : 1 à 3 mm et un saut étonnant',
        texte: 'Brun foncé, sans ailes, **aplati latéralement** pour circuler dans le pelage, l’adulte fait des bonds de **18 cm** à la verticale et de **33 cm** à l’horizontale. Sur dix puces récoltées sur un chien ou un chat, plus de neuf (**90 %** et plus) sont des **puces du chat** : le chien vincennois en porte aussi. Les adultes ne forment que **5 %** de la population totale ; derrière chaque adulte aperçu, il faut imaginer œufs, larves et cocons en bien plus grand nombre.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : celle que l’on attrape sur un chien du Domaine du bois comme sur un chat de la rue de Fontenay.' },
      },
      {
        nom: 'La larve : au sol, dans les recoins',
        texte: 'Blanche, allongée et **sans pattes**, la larve passe sa vie au sol : moquette, panier, rainures du parquet, dessous du canapé. Avec **35 %** de la population, elle pèse bien plus que les adultes. L’aspirateur la retire mal, alors qu’il emporte l’essentiel des œufs : le produit avec régulateur de croissance, déposé au sol, prend le relais là où la brosse échoue.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un appartement vincennois, elle se cache dans les rainures du parquet, pas sur l’animal.' },
      },
      {
        nom: 'Le cocon : le stade qui attend',
        texte: 'La larve se transforme dans un **cocon** discret, installé contre les plinthes, dans les coins, sous les meubles. La puce formée peut y patienter **un an au maximum** quand il fait frais (université de Californie), et dans un logement vide, sa sortie peut attendre l’arrivée d’occupants (université du Kentucky). Ce stade explique les puces encore aperçues pendant une quinzaine de jours après notre passage.',
        photo: { ...PH_COCONS, legende: 'Cocons de puces contre une plinthe : dans un logement vincennois resté vacant, ils attendent le prochain occupant.' },
      },
      {
        nom: 'Les piqûres : des boutons groupés aux chevilles',
        texte: 'Petits, rouges et qui démangent, les boutons se regroupent sur les chevilles et les mollets, à hauteur de saut. Un chat qui dort sur le lit peut déplacer les piqûres plus haut. Pour faire la différence avec les punaises de lit ou les moustiques, voyez [puce, punaise ou moustique : comment distinguer les piqûres](/blog/piqures-punaise-puce-ou-moustique-difference). Si un bouton s’infecte, demandez conseil à un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Piqûres de puces en grappe : à Vincennes comme ailleurs, la puce vise le bas des jambes.' },
      },
    ],
  },
  local: {
    titre: 'Vincennes au quotidien : appartements, logements vacants, bois et caves partagées',
    paras: [
      'Ville d’appartements, Vincennes est aussi une ville de locataires : en 2009, moins d’une résidence principale sur deux (**48,1 %**) était occupée par son propriétaire, d’après Wikipédia. Les changements de locataires y sont donc courants, et avec eux le scénario de l’ancien occupant : un chat parti avec ses maîtres, des cocons restés dans la moquette, des piqûres pour les nouveaux arrivants. À la même date, **6,5 %** des logements étaient vacants : un appartement vide peut garder ses puces au cocon jusqu’à l’arrivée des suivants (université du Kentucky).',
      'Deuxième source : le bois. Les chiens vincennois y font leurs promenades, et le NPIC rappelle que rongeurs et animaux sauvages peuvent transporter des puces. Le risque se situe dans les sous-bois et les fourrés, à l’ombre, plutôt que sur les pelouses ensoleillées. Un traitement antiparasitaire tenu à jour par le vétérinaire protège l’animal ; s’il a été oublié, l’appartement se charge en œufs, et il faut traiter les deux pour se débarrasser des puces ([les puces, tout savoir](/blog/puces-tout-savoir)).',
      'Troisième source : les sous-sols partagés. Dans le centre et autour de Diderot, commerces et logements se partagent caves et cours ; des souris ou des rats y vivent parfois, et ils portent des puces. Dans ces immeubles, des piqûres au rez-de-chaussée chez quelqu’un qui n’a pas d’animal font chercher en bas. Nous traitons l’appartement et transmettons au syndic les traces relevées, avec si besoin une intervention contre les [souris à Vincennes](/souris/vincennes).',
      'Enfin, le calendrier vincennois. En décembre, patinoire et village de Noël animent la ville, et les appartements sont chauffés : le cycle de la puce, de **12 à 174 jours** suivant la température et l’humidité, ne s’arrête pas pour autant. Les départs d’été posent un autre piège : un logement fermé deux mois, des puces au cocon qui attendent le retour, et des chevilles piquées dès la première soirée ([les puces au retour de vacances](/blog/puces-retour-de-vacances-logement-vide)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Vincennes (94300) : déroulé de notre intervention',
    etapes: [
      { t: 'Le premier contact', x: 'Quelques questions orientent la recherche : avez-vous un animal, depuis quand occupez-vous l’appartement, revenez-vous de voyage, avez-vous acheté un meuble d’occasion ? Une photo de la puce ou des piqûres confirme l’insecte et nous permet de chiffrer : à partir de **120 € TTC** pour un appartement, et sur devis pour une maison ou un local ([prix du traitement anti-puces](/tarifs/puces)).' },
      { t: 'L’inspection de l’appartement', x: 'On commence par l’endroit où dort l’animal ; le technicien passe ensuite en revue le canapé, les tapis, les chambres, les rainures du parquet, les plinthes et les seuils. Dans un immeuble ancien du centre, il descend à la cave avec vous ; au rez-de-chaussée sur cour, il cherche les indices de rongeurs. Sans animal, c’est ce tour complet qui livre l’origine.' },
      { t: 'Le traitement', x: 'Nous appliquons un **insecticide professionnel avec régulateur de croissance** au sol, le long des plinthes et sur les tissus d’ameublement, puis la **vapeur sèche** sur le canapé, les coussins et le panier. Votre vétérinaire soigne l’animal ; nous calons notre venue sur sa consultation, pour frapper des deux côtés à la fois.' },
      { t: 'Les quinze jours qui suivent', x: 'Les cocons libèrent encore des adultes pendant une quinzaine de jours. Aspirez quotidiennement, ou au pire tous les deux jours, jetez le sac à l’extérieur, et bannissez la serpillière à grande eau. Des puces toujours présentes **un mois après** peuvent demander un nouveau traitement : un retour **si besoin** est couvert par la **garantie 1 an**, et l’attestation remise vaut auprès du syndic comme du bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Vincennes (94300) : cinq situations vincennoises',
    cas: [
      { t: 'Le chien qui rentre du bois en se grattant', x: 'Une balade quotidienne dans le bois, un antiparasitaire en retard, et un peu plus tard des boutons aux chevilles dans le salon. Le vétérinaire soigne le chien ; nous traitons l’entrée, le panier, le canapé, puis chaque pièce où il a ses habitudes.' },
      { t: 'Le deux-pièces repris rue de Fontenay', x: 'Nouvelle adresse, aucun animal, et des piqûres dès les premiers jours. L’occupant d’avant vivait avec un chat, et ses puces patientaient au cocon entre les lames. Traitement des sols et des tissus, attestation à l’appui : c’était au bailleur de livrer un logement exempt de parasites.' },
      { t: 'Le chat d’appartement à Saint-Louis', x: 'Il ne met jamais une patte dehors et se gratte malgré tout. Trois pistes : un fauteuil chiné, le locataire d’avant, ou des souris dans l’immeuble. Le vétérinaire soigne le chat ; nous traitons le logement, arbre à chat et dessous des lits compris, pour que les puces du sol ne le réinfestent pas.' },
      { t: 'Le rez-de-chaussée près de la place Diderot', x: 'Pas d’animal, mais des piqûres dans le logement du bas. Dans un immeuble à commerces, nous cherchons les rongeurs en cave et dans la cour. Le logement est traité ; le syndic reçoit nos observations pour faire traiter les parties communes et couper la source.' },
      { t: 'L’appartement fermé tout l’été', x: 'Départ en juillet avec le chat, retour fin août, et le salon pique dès le premier soir. Durant ces semaines, les puces déjà formées sont restées enfermées ; le retour des occupants les a fait sortir. Le traitement couvre toutes les pièces où le chat avait ses habitudes, chambre et entrée comprises.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Vincennes : qui paie le traitement dans une ville de copropriétés ?',
    paras: [
      'Locataire, la loi vous protège : selon la loi du 6 juillet 1989 (article 6), le logement remis par le bailleur doit être **exempt de toute infestation d’espèces nuisibles et parasites**, et un logement décent n’abrite pas d’animaux nuisibles (service-public.fr). Si les piqûres commencent dès l’emménagement, dans un appartement resté vacant ou quitté par un occupant qui avait un animal, relèvent en principe du **propriétaire**. Informez-le par écrit, avec photos et date d’entrée.',
      'Si les puces viennent de votre animal en cours de bail, le traitement vous revient en général. Quand l’origine se trouve dans l’immeuble (souris ou rats en cave, chat logé dans la cour ou un local), le **syndic** fait intervenir sur les espaces communs ; le coût de cette désinsectisation peut ensuite être répercuté sur les locataires au titre des **charges récupérables**.',
      'Propriétaire occupant, votre appartement est à votre charge ; si la source est dans les caves ou la cour, réclamez au syndic une action sur ces espaces communs. Dans une ville où les appartements dominent, le signalement au syndic est le bon réflexe dès les premières piqûres au rez-de-chaussée ([nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel prix pour un traitement anti-puces dans un appartement à Vincennes ?', a: 'À partir de **120 € TTC** pour un appartement, avec un devis gratuit avant de venir. Maison avec cour, appartement très infesté, local professionnel : prix sur devis ([tarifs des puces](/tarifs/puces)).' },
    { q: 'Pouvez-vous intervenir en urgence à Vincennes un soir de semaine ?', a: 'Oui, tous les jours de la semaine, soirées et week-ends compris : nous partons de Saint-Maurice, juste au sud du bois. Bébé piqué, emménagement le lendemain : précisez-le dès l’appel, nous adaptons le créneau.' },
    { q: 'Mon chien se promène tous les jours dans le bois de Vincennes : risque-t-il des puces ?', a: 'Oui, surtout dans les sous-bois, les fourrés et les zones ombragées et humides, où d’autres animaux passent ; les pelouses au soleil sont moins favorables aux puces. Un antiparasitaire prescrit par le vétérinaire et renouvelé à temps reste la meilleure protection.' },
    { q: 'J’emménage dans un appartement ancien du centre-ville et je suis piqué : est-ce l’ancien locataire ?', a: 'Sans animal chez vous, c’est la piste principale : les puces d’un ancien occupant peuvent attendre au cocon jusqu’à l’arrivée des suivants (université du Kentucky). Photographiez les piqûres, gardez l’état des lieux et écrivez au propriétaire.' },
    { q: 'Mon appartement donne sur le jardin du Levant : les puces peuvent-elles venir de là ?', a: 'Un jardin entretenu et ensoleillé convient peu aux jeunes puces, que le soleil dessèche. En revanche, des rongeurs ou des chats qui passent dans les haies et les talus peuvent en apporter près des logements bas. Si vous êtes piqué sans animal, nous regardons du côté des caves, de la cour et des abords.' },
    { q: 'J’habite au-dessus d’un commerce, place Diderot : d’où viennent ces puces sans animal ?', a: 'Dans un immeuble à commerces, les caves et cours partagées peuvent abriter des rongeurs, qui portent des puces. Un meuble d’occasion ou un ancien occupant sont les autres pistes. Nous inspectons le logement et les parties accessibles, et nous orientons vers une [dératisation à Vincennes](/deratisation/vincennes) si besoin.' },
    { q: 'Notre appartement de Vincennes était vacant depuis des mois : peut-il contenir des puces ?', a: 'C’est possible dès lors qu’un chien ou un chat y a vécu : au frais, une puce formée attend jusqu’à 12 mois dans son cocon. Avant d’installer les meubles, une aspiration complète des sols et des plinthes est un bon premier geste ; si les piqûres commencent, un traitement s’impose.' },
    { q: 'Mon parquet ancien a des fentes larges : faut-il le reboucher après le traitement ?', a: 'Ce n’est pas obligatoire, mais ces fentes abritent larves et cocons hors de portée de l’aspirateur. Laissez d’abord agir le traitement et aspirez avec l’embout fin pendant deux semaines ; un rebouchage des joints, ensuite, supprime des cachettes pour l’avenir.' },
    { q: 'Des puces dans la cave de mon immeuble, quartier Sorano : qui doit agir ?', a: 'Le syndic, puisque la cave est une partie commune. Écrivez-lui, clichés joints, en réclamant une recherche de ce qui les amène (rongeurs, chat installé). Votre logement se traite séparément si des puces y sont montées.' },
    { q: 'Je garde le chien d’un ami pendant les vacances : comment éviter les puces chez moi ?', a: 'Vérifiez avec son maître que l’antiparasitaire est à jour avant l’arrivée. Prévoyez un plaid lavable à 60 °C pour son couchage et aspirez régulièrement là où il dort. Si vous êtes piqué après son départ, ne tardez pas : œufs et larves restés au sol poursuivent leur cycle.' },
    { q: 'Un chat vit dans la cour de notre immeuble : faut-il prévenir le syndic ?', a: 'Oui, surtout si des voisins du rez-de-chaussée commencent à être piqués : un chat qui dort sous un escalier ou dans un local peut y laisser des œufs de puces. Le syndic peut faire traiter l’endroit et chercher une solution pour l’animal.' },
    { q: 'Ma petite maison avec cour, quartier des Vignerons, est-elle plus exposée qu’un appartement ?', a: 'Un peu, à cause de la cour : chats du voisinage, rongeurs, coins d’ombre. Dégagez les recoins humides et rentrez les coussins de jardin. À l’intérieur, le traitement est le même que dans un appartement, avec en plus la cave ou l’appentis s’il y en a un.' },
    { q: 'Mon enfant rampe partout : quelles précautions après le traitement ?', a: 'Attendez l’heure de retour donnée par le technicien, le temps que les sols sèchent, avant de le poser par terre. Lavez ses jouets de sol et son tapis d’éveil après le passage, et privilégiez l’aspirateur à la serpillière pendant deux semaines.' },
    { q: 'Mon chat risque-t-il des vers à cause des puces ?', a: 'C’est possible : en avalant une puce, le chat peut s’infester du ténia **Dipylidium caninum**, un ver qui touche plus rarement les enfants. Parlez-en au vétérinaire ; supprimer les puces du logement coupe la chaîne.' },
    { q: 'Le chien monte dans la voiture pour aller au bois : faut-il s’en occuper aussi ?', a: 'Oui, si le chien a des puces : il laisse des œufs sur la banquette, dans le coffre et sur sa couverture. Aspirez soigneusement l’habitacle, lavez la couverture à 60 °C et répétez pendant les deux semaines qui suivent le traitement du logement.' },
    { q: 'Les puces piquent-elles seulement les chevilles ?', a: 'Surtout les chevilles, puisqu’elle bondit depuis le sol, à 18 cm au plus. Mais si votre chat dort sur le lit ou le canapé, les piqûres peuvent toucher les bras et le buste. Une photo de l’insecte ou des boutons nous aide à confirmer.' },
    { q: 'Que faut-il envoyer sur WhatsApp pour un devis ?', a: 'Une photo de la puce si vous en avez capturé une, de quelques piqûres et du coin où dort l’animal ; précisez la surface, l’étage, le type de sol et votre quartier. Le prix vous est donné gratuitement ; vous pouvez aussi appeler le **07 68 07 72 19**.' },
    { q: 'Votre exterminateur peut-il venir sans que les voisins le sachent ?', a: 'Oui, sur demande, notre **exterminateur** vient en véhicule banalisé, et l’attestation ne va qu’à vous, puis à votre bailleur ou à votre syndic si vous le décidez.' },
    { q: 'Le chat est soigné depuis dix jours et nous sommes encore piqués : est-ce normal ?', a: 'Oui, si le logement n’a pas été traité : le chat ne portait qu’environ 5 % des puces du foyer, et les œufs, larves et cocons restés au sol donnent de nouveaux adultes. Un traitement de l’appartement complète celui du vétérinaire et arrête le cycle.' },
    { q: 'Travaillez-vous aussi autour de Vincennes ?', a: 'Oui : [Saint-Mandé](/puces/saint-mande), [Fontenay-sous-Bois](/puces/fontenay-sous-bois), [Paris 12e](/puces/paris-12) et [Paris 20e](/puces/paris-20) touchent Vincennes, et nous couvrons tout le [Val-de-Marne](/puces/val-de-marne).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_V,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Puces à Vincennes (94300) : se débarrasser des puces en 7 lignes',
      points: [
        '**Tarif** : 120 € TTC minimum pour un appartement ; devis gratuit pour une maison ou un local ([tarifs](/tarifs/puces)).',
        '**Un réservoir au sol** : 95 % des puces d’un foyer vivent dans l’appartement, 5 % sur l’animal.',
        '**Les pistes vincennoises** : promenades dans le bois, ancien locataire, logement vacant, rongeurs des caves partagées.',
        '**Sols, plinthes et textiles traités** avec un insecticide à régulateur de croissance ; vapeur sèche sur canapé et panier.',
        '**Coordination avec le vétérinaire**, qui soigne l’animal.',
        '**Aspirateur** quotidien deux semaines durant ; retour si besoin, couvert par la garantie 1 an.',
        '**Urgence** ? Chaque jour, soirées et week-ends inclus ; véhicule banalisé sur demande.',
      ],
    },
    barometre: 'Taille, saut, ponte, cycle, efficacité de l’aspirateur : tous les chiffres cités ici sont référencés en bas de page. Pour comprendre l’insecte, voyez [le cycle de vie de la puce](/blog/cycle-de-vie-puce) ; pour la méthode, la page [traitement des puces en Île-de-France](/services/puces).',
    interventionNote: 'Des piqûres alors qu’aucun animal ne vit chez vous ? L’article [des puces à la maison sans animal](/blog/puces-maison-sans-animal) liste les sources possibles ; en cas de doute sur l’insecte, essayez l’outil [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Vincennes : la combinaison de méthodes que nous utilisons',
      intro: 'Dans un appartement, chaque stade a sa cachette : œufs sur le tapis, larves dans le parquet, cocons sous les meubles. Nous associons plusieurs outils, chacun pour un stade.',
      items: [
        { t: 'Insecticide à régulateur de croissance', x: 'Appliqué au sol, sur les plinthes et les tissus par un technicien Certibiocide : il élimine les adultes et bloque la transformation des œufs et des larves.' },
        { t: 'Vapeur sèche', x: 'Une chaleur intense, presque sans eau, sur le canapé, les coussins et le panier, pour compléter sans produit.' },
        { t: 'Aspirateur, avant et après', x: 'Il emporte environ neuf œufs sur dix dans une moquette, mais peu de larves : un geste indispensable, jamais suffisant seul.' },
        { t: 'Machine à laver à 60 °C', x: 'Panier, plaids, draps et housses avant notre venue ; ce qui ne se lave pas reçoit la vapeur sèche.' },
        { t: 'Les fumigènes, non merci', x: 'Les fumigènes du commerce sont déconseillés contre les puces par l’université du Kentucky ; nous visons précisément les sols et les tissus, là où vivent larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation pour les puces à Vincennes',
      items: [
        { t: 'Voisins du bois', x: 'Basés à Saint-Maurice, de l’autre côté du bois : rendez-vous simples, retour facile pendant la garantie.' },
        { t: 'Le prix d’abord', x: 'À partir de 120 € TTC pour un appartement ; sinon, devis gratuit sur photo, avant de venir.' },
        { t: 'Une enquête, pas seulement un produit', x: 'Ancien locataire, bois, caves partagées, meuble d’occasion : trouver la source évite la rechute.' },
        { t: 'L’appartement en entier', x: 'Toutes les pièces où vit l’animal, tissus et panier compris.' },
        { t: 'Certibiocide', x: 'Des techniciens certifiés, des produits professionnels autorisés, des consignes claires pour enfants et animaux.' },
        { t: 'Discrétion et attestation', x: 'Véhicule banalisé sur demande ; garantie 1 an et attestation pour bailleur ou syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Vincennes : préparer l’appartement',
      faire: [
        '**Aspirer** partout où marche l’animal (sols, plinthes, canapé, dessous de lit) et descendre le **sac fermé** aux poubelles de l’immeuble.',
        'Mettre en machine à **60 °C** le linge de lit, les plaids et le panier.',
        'Prendre date chez le **vétérinaire** pour l’animal.',
        'Dégager le **sol** : chaussures, jouets, cartons, sacs.',
        'Préparer une **photo** des piqûres et du coin de l’animal pour le technicien.',
      ],
      eviter: [
        'Les **fumigènes** et aérosols du commerce.',
        'La **serpillière** mouillée la veille ou le matin même.',
        'Déplacer le couchage de l’animal vers une **autre pièce**.',
        'Oublier les **soins de l’animal**, même d’intérieur.',
        'Descendre les tissus infestés à la **cave** : les puces y patienteront.',
      ],
      note: 'Vous rentrez de vacances et le salon pique ? Lisez d’abord [puces : retour de congés et logement vide](/blog/puces-retour-de-vacances-logement-vide).',
    },
    tarifsIntro: 'Pour un appartement vincennois, le coût d’un traitement anti-puces tient à sa surface, aux pièces occupées par l’animal et aux revêtements (vieux parquet, moquette, carrelage). Vous le connaissez avant que nous nous déplacions.',
    garantie: {
      titre: 'Encore des puces après notre passage à Vincennes ? La garantie en pratique',
      paras: [
        'Apercevoir quelques puces dans les jours qui suivent n’est pas un échec : les cocons libèrent des adultes une quinzaine de jours, et pour l’université du Kentucky, il est normal d’en croiser encore quelques-unes plusieurs semaines. L’aspirateur reste votre meilleur allié.',
        'Des puces toujours là **un mois après** peuvent justifier un nouveau traitement. Pendant **un an**, nous revenons voir, cherchons la cause (animal non soigné, rongeurs en cave, chat de la cour, pièce oubliée) et traitons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs et commerces de Vincennes : traiter les puces dans un immeuble',
      intro: 'Dans une ville d’immeubles serrés, la source d’une infestation se trouve parfois hors du logement piqué. Compte rendu et attestation à chaque passage.',
      items: [
        { t: 'Syndics de copropriété', x: 'Caves, cours et locaux : nous cherchons les rongeurs ou les chats qui y vivent, traitons les espaces communs et les logements piqués, et dératisons si besoin.' },
        { t: 'Propriétaires qui louent', x: 'Un appartement libéré par un locataire qui avait un animal se traite avant la remise des clés au suivant ; le document écrit complète votre dossier.' },
        { t: 'Commerces et locaux en rez-de-chaussée', x: 'Intervention hors des heures d’ouverture, sur devis, avec attestation.' },
        { t: 'Toiletteurs, gardiens, pensions', x: 'Passages réguliers sur sols et tissus, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des puces à Vincennes',
      items: [
        { t: 'L’animal sous protection', x: 'Un antiparasitaire régulier, choisi avec le vétérinaire, surtout pour un chien qui va au bois.' },
        { t: 'L’aspiration régulière', x: 'Un coup d’aspirateur chaque semaine sur les sols, les plinthes et le canapé élimine les œufs avant éclosion.' },
        { t: 'Le panier', x: 'Le linge du chien ou du chat passe régulièrement en machine à 60 °C.' },
        { t: 'Le retour de promenade', x: 'Un coup de brosse au chien avant d’entrer, et un tapis d’entrée lavable.' },
        { t: 'Les caves partagées', x: 'Au moindre indice de rongeur (crottes, sacs rongés), alertez le syndic : des souris installées sous l’immeuble finissent par envoyer leurs puces vers les appartements.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Vincennes (94300) : une société de désinsectisation disponible 7j/7',
      paras: [
        'Bébé piqué, emménagement bloqué, personne âgée épuisée par les démangeaisons : ce sont des **urgences**, traitées en priorité, y compris en soirée et le dimanche.',
        'Une photo sur WhatsApp ou un coup de fil au **07 68 07 72 19**, et vous avez sans attendre un prix et un horaire. Pulvérisateur et appareil à vapeur sèche dans le véhicule, notre **exterminateur de puces** traverse le bois depuis Saint-Maurice et traite l’appartement entier pendant sa visite.',
      ],
    },
    mairieNote: 'À Vincennes, quand des rongeurs ou des chats installés dans les parties communes amènent des puces, c’est au **syndic** qu’il faut s’adresser en premier. Rongeurs sur la voie publique, dans un square ou un jardin : la **mairie de Vincennes** peut être alertée ; pour le bois, qui appartient à Paris, c’est la Ville de Paris.',
  },
}

export default fiche
