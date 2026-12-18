// Puces à Thiais : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94073) et dossier maquettes/outils/derat-blocs/dossiers/thiais.txt (extraits Wikipédia).
// Voisines limitrophes (Wikipédia) : Vitry-sur-Seine au nord, Choisy-le-Roi à l’est, Rungis et Chevilly-Larue à l’ouest,
// Orly et Paray-Vieille-Poste au sud (pas de page puces pour Paray). Écartés : 72,5 % d’appartements, 103 ha du cimetière,
// dates de Belle Épine et Thiais Village (absents de l’extrait Wikipédia), usine et hôpital privé (sociétés).
// Faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94073', 'Thiais')
const WIKI_T = wiki('Thiais', 'plateau de Longboyau, coteau et vallée, quartiers IGN, Grands Champs, Grignon, cimetière parisien, monuments, métro 14 et tramway T7, fête du jardinier amateur')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Chien qui rentre du jardin en se grattant, résidence où l’on se fait piquer sans posséder d’animal, studio repris près du métro 14, pavillon rouvert après les congés : à Thiais, les puces n’arrivent pas toutes par la même porte. Nous identifions d’abord laquelle, puis nous traitons sols et textiles dans tout le logement.',
  societe: {
    titre: 'Société de désinsectisation à Thiais (94320) : du plateau à la vallée, des puces à chercher au sol',
    paras: [
      'Wikipédia décrit une commune posée sur trois étages. En haut, au nord et à l’ouest, le **plateau de Longboyau**, jadis agricole, porte aujourd’hui le **cimetière parisien**, des zones commerciales et les immeubles des **Grands Champs**. Plus bas, le **coteau** a vu naître la paroisse. Tout en bas, la **vallée alluviale** et ses terres sablonneuses ont accueilli au siècle dernier les quartiers sud et est, jusqu’à **Grignon**. Sur ces **6,42 km²** vivent **32 918 Thiaisiens** (Insee), et chaque étage offre aux puces des cachettes différentes.',
      'Soigner le chien ou le chat paraît logique ; c’est pourtant viser la plus petite part du problème. Selon la fiche Wikipédia de la puce du chat, un vingtième seulement d’une infestation vit sur l’animal, et les **95 %** restants occupent la maison : œufs, larves, cocons. Ce stock caché dans le parquet, la moquette, le canapé ou le panier, c’est le travail de notre **société de désinsectisation** ; l’animal, lui, relève du vétérinaire.',
      'Basés à **Saint-Maurice**, nos techniciens titulaires du **Certibiocide** viennent à Thiais tous les jours de la semaine, tard le soir et le dimanche aussi. Quand des rongeurs ont amené les puces par une cave, nous traitons également la source ([souris à Thiais](/souris/thiais), [dératisation à Thiais](/deratisation/thiais)) ; et si les boutons font plutôt penser à un autre insecte, voyez notre page [punaises de lit à Thiais](/punaises-de-lit/thiais).',
    ],
  },
  chiffres: [
    { valeur: '5 124 hab/km²', texte: 'pour les 32 918 Thiaisiens recensés sur 6,42 km² : résidences et pavillons où chiens et chats vivent toute l’année, et où leurs puces trouvent des sols à coloniser.', source: GEO },
    { valeur: '5 % adultes', texte: 'pour 50 % d’œufs, 35 % de larves et 10 % de cocons : la puce que l’on voit bondir représente une infime fraction de la population cachée.', source: WIKI_FLEA },
    { valeur: '25 œufs', texte: 'chaque jour, et de mille à deux mille sur sa vie entière : voilà la ponte d’une seule femelle de puce du chat. Quelques puces rapportées du jardin peuvent donc lancer une infestation.', source: WIKI_FELIS },
    { valeur: '1 mois', texte: 'de puces encore visibles est un seuil d’alerte pour l’université du Kentucky : passé quatre semaines, un nouveau passage peut s’imposer.', source: KENTUCKY_602 },
  ],
  quartiers: {
    titre: 'Puces à Thiais : cinq lieux, du cimetière parisien aux rues de pavillons',
    intro: 'Les quartiers que l’IGN distingue portent des noms de lieux-dits : **Baudemons** et **Savats** au nord, **Martray** et **Saules** au centre, **Pressoir** et **Pavé de Grignon** à l’est, **Coulon** au sud. Pour une infestation, le nom du quartier compte moins que le logement : maison et jardin, résidence et caves, vieille demeure aux planchers de bois. Cinq lieux de la ville pour s’y repérer.',
    zones: [
      {
        nom: 'Le cimetière parisien, sur le plateau de Longboyau',
        texte: 'Ouvert en **1929**, le **cimetière parisien** occupe une partie du plateau ; le tramway T7 s’y arrête à la station **Auguste Perret - Cimetière Parisien**. Ses longues avenues plantées dessinent un grand espace vert, du genre de ceux que traversent chats errants, rongeurs et animaux sauvages, que le NPIC range parmi les porteurs de puces. Vivre à proximité ne condamne personne : sur un gazon en plein soleil, les jeunes puces sèchent, et une infestation domestique se construit d’abord à l’intérieur.',
        photo: photoVille('thiais', 'cimetiere-parisien.jpg', 'Une allée bordée d’arbres du cimetière parisien de Thiais', 'Une avenue du **cimetière parisien**, sur le plateau : sous ces arbres, l’ombre protège mieux les jeunes puces que la lumière directe.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_A_Cimeti%C3%A8re_Parisien_Thiais_-_Thiais_(FR94)_-_2024-08-31_-_1.jpg'),
      },
      {
        nom: 'Le parc de la mairie et les maisons anciennes',
        texte: 'Depuis le parc situé derrière la mairie, on aperçoit des maisons de village et un clocher : le Thiais d’avant les lotissements. La commune en garde l’église **Saint-Leu-Saint-Gilles**, classée monument historique, l’ancienne mairie de **1884** devenue **Académie des Arts**, et des maisons de notables parisiens élevées après 1815, selon Wikipédia. Dans une demeure ancienne, un plancher aux lattes disjointes héberge larves et cocons hors de portée de l’aspirateur : lames, marches d’escalier et bas des plinthes reçoivent alors notre produit en priorité.',
        photo: photoVille('thiais', 'jardin-de-l-eglise.jpg', 'Vue depuis le parc derrière la mairie de Thiais vers les maisons anciennes et le clocher', 'Le **parc derrière la mairie**, tourné vers les vieilles maisons : un plancher ancien garde larves et cocons dans ses rainures.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Vue_du_parc_(3704328185).jpg'),
      },
      {
        nom: 'Les rues de pavillons, leurs haies et leurs murets',
        texte: 'Dans les années 1980, le coteau s’est couvert de lotissements, **la Vallée verte** et **Green Valley** ; ailleurs, des rues comme la **rue de la Saussaie** alignent conifères taillés, murets à piliers de brique et jardinets. Depuis **1977**, chaque septembre, la **fête du jardinier amateur** célèbre ce goût thiaisien pour les jardins. Revers de la médaille : le matou du voisin qui sommeille sous votre terrasse ou contre l’abri y sème des œufs, et le chien de la famille, couché au même endroit, les fait entrer jusqu’au salon. Après le traitement de la maison, nous désignons les recoins à éclaircir.',
        photo: photoVille('thiais', 'rue-de-la-saussaie.jpg', 'Les haies de conifères, les murets à piliers de brique et les pavillons de la rue de la Saussaie à Thiais', 'Les **conifères taillés de la rue de la Saussaie** : à leur pied, dans l’ombre, un chat de passage peut abandonner des œufs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Saussaie_-_Thiais_(FR94)_-_2021-03-12_-_1.jpg'),
      },
      {
        nom: 'Le square Gasselet et la vie en résidence',
        texte: 'Haies au carré, balcons filants : le **square Gasselet** rappelle que Thiais vit aussi en immeubles ; sur le plateau, les **Grands Champs** font l’objet d’un réaménagement soutenu par l’Agence nationale pour la rénovation urbaine. Face à des piqûres en résidence, deux hypothèses. Soit un animal vit ou vivait dans l’appartement. Soit la source est commune : souris, rats ou chat errant installés en sous-sol transportent des puces (NPIC) jusqu’aux logements voisins. Pas d’animal chez vous ? Nous cherchons alors des indices de rongeurs avant tout produit, et une intervention contre les [souris à Thiais](/souris/thiais) peut suivre.',
        photo: photoVille('thiais', 'square-gasselet.jpg', 'Les haies taillées du square Gasselet au pied d’une résidence à balcons', 'Le **square Gasselet** et sa résidence : en immeuble, une infestation sans animal oriente vers les caves et leurs rongeurs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Gasselet_-_Thiais_(FR94)_-_2022-04-14_-_1.jpg'),
      },
      {
        nom: 'Le monastère de l’Annonciade et ses grands arbres',
        texte: 'Une communauté de sœurs occupe depuis **1926** le **monastère de l’Annonciade**, lieu de pèlerinage marial. Chemins de terre, grillages, futaie : ses abords montrent un Thiais plus champêtre. Ce genre de lisière fraîche plaît davantage aux jeunes puces qu’un gazon ras exposé plein sud. Un animal qui fouine sous des arbres, ici ou ailleurs, en rapporte parfois deux ou trois ; chaque femelle produit ensuite ses vingt-cinq œufs quotidiens, et le gros de l’infestation se constitue à la maison. Inspecter le pelage après la balade et passer la couverture du panier en machine chaude limitent la casse.',
        photo: photoVille('thiais', 'monastere-annonciade.jpg', 'Une allée de terre entre des clôtures grillagées et de grands arbres au monastère de l’Annonciade à Thiais', 'Un chemin du **monastère de l’Annonciade** sous la futaie : terre fraîche et ombre, un milieu plus accueillant pour les jeunes puces qu’un gazon ensoleillé.', 'Paterm', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Monast%C3%A8re_de_l%27Annonciade,_Thiais_03.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Thiais : reconnaître l’insecte, ses jeunes stades et ses piqûres',
    intro: 'Un chien agité, des démangeaisons, un minuscule point sombre qui disparaît d’un bond sur le carrelage : voilà ce qui alerte. Confrontez ce que vous observez à ces quatre images ; au moindre doute, une photo par WhatsApp et nous tranchons sans frais.',
    items: [
      {
        nom: 'L’adulte, brun foncé et sans ailes',
        texte: 'De **1 à 3 mm**, brun foncé, sans ailes, le corps aplati sur les côtés, l’adulte se déplace par bonds : jusqu’à **18 cm** en hauteur et **33 cm** en longueur. Chez le chien comme chez le chat, plus de neuf puces sur dix appartiennent à l’espèce **puce du chat**. Le stade adulte ne forme qu’un vingtième de la colonie : en surprendre une sur le canapé signifie que les autres stades occupent déjà les lieux.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat**, adulte : à Thiais, chiens et chats hébergent cette même espèce.' },
      },
      {
        nom: 'La larve, à l’abri dans les tapis',
        texte: 'Blanchâtre et allongée, **sans pattes**, la larve ne monte jamais sur l’animal. Elle loge dans les fibres d’un tapis, le fond du panier, la poussière sous un meuble, les rainures du plancher, et compte pour **35 %** de la population. L’aspirateur récupère l’essentiel des œufs d’une moquette (environ neuf sur dix), mais **15 à 27 %** des larves à peine : le régulateur de croissance prend le relais sur celles qui restent.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans une maison thiaisienne, on la trouve dans le tapis ou le plancher, pas dans le pelage.' },
      },
      {
        nom: 'Le cocon, contre les plinthes',
        texte: 'Pour sa métamorphose, la larve s’entoure d’un **cocon** quasi invisible, collé contre une plinthe, sous un sommier ou dans un angle de placard. Environ **10 %** de la population se trouve à ce stade, celui de l’attente : par temps frais, l’adulte formé peut y rester enfermé **une année entière**, selon l’université de Californie. C’est lui qui explique les sorties observées une quinzaine de jours encore après notre traitement.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** alignés contre une plinthe : dans un pavillon thiaisien fermé tout l’été, ils guettent le retour des habitants.' },
      },
      {
        nom: 'Les piqûres, sur le bas des jambes',
        texte: 'Plusieurs petits boutons rouges rapprochés, qui grattent, concentrés sur les **chevilles** et les **mollets** : partie du sol, la puce ne vise guère plus haut. Pour écarter les autres coupables, notre outil [identifier un nuisible](/identifier-nuisible) procède par questions simples. Une piqûre qui vous préoccupe se montre à un médecin ou à un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en grappe, sur le bas de jambe, là où mène un bond parti du plancher.' },
      },
    ],
  },
  local: {
    titre: 'Thiais au quotidien : jardins, résidences, emménagements et retours de vacances',
    paras: [
      'Pavillons du coteau, jardins ouvriers de **Grignon** recensés par Wikipédia parmi les lieux de la commune, fête des jardiniers : Thiais aime la terre. Une infestation peut partir de là. Le chat d’à côté somnole sous la terrasse ou contre la cabane et y laisse des œufs ; le chien de la maison prend sa place et ramène les puces à l’intérieur. Le NPIC le rappelle : la lumière directe dessèche les jeunes puces, l’ombre humide les épargne. Dégager ces coins sombres complète donc le traitement de la maison.',
      'Autre décor, autre mécanisme : la résidence. Sur le plateau comme dans la vallée, où Wikipédia mentionne les cités des **Vergers de Grignon**, plusieurs familles partagent caves et locaux. Qu’un rongeur s’installe au sous-sol ou qu’un chat errant élise domicile sous l’escalier, et un appartement sans animal se met à piquer. Désinsectiser ce seul logement serait peine perdue tant que la cause demeure. Nous décrivons donc nos constats au gestionnaire, qui peut commander une [dératisation à Thiais](/deratisation/thiais) des communs ; les autres pistes possibles sont réunies dans notre article [puces à la maison sans animal](/blog/puces-maison-sans-animal).',
      'Troisième situation : l’emménagement. Le métro 14 dessert la commune aux stations **Thiais - Orly** et **Chevilly-Larue**, et le tramway **T7** y compte cinq arrêts proches ou sur son territoire, de **Moulin Vert** à **La Belle Épine**. Un locataire s’en va avec son chat ; les cocons, eux, restent dans la moquette, ménage de sortie ou pas. L’université du Kentucky observe même qu’un logement vide retarde la sortie des adultes jusqu’au retour d’occupants. Conservez l’état des lieux, datez vos photos de piqûres, et informez le bailleur par courrier.',
      'Enfin, le calendrier. Entre l’œuf et l’adulte, il s’écoule **12 à 174 jours**, au gré de la chaleur et de l’humidité. Une maison bouclée en août ne se vide donc pas de ses puces : enfermés au frais dans leurs cocons, les adultes attendent, et les premiers rentrés paient l’addition. Un passage d’aspirateur dans chaque pièce le jour du retour, sac évacué aussitôt, puis un appel si les boutons persistent : notre article [retour de vacances ou logement vide](/blog/puces-retour-de-vacances-logement-vide) détaille la suite. Quant à l’hiver, classé froid par Météo-France pour ce secteur, il n’arrête rien sous un toit chauffé.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Thiais (94320) : notre intervention en quatre temps',
    etapes: [
      { t: 'L’enquête, au téléphone ou sur WhatsApp', x: 'Chien, chat, lapin ? Arrivée récente, séjour loin de chez vous, fauteuil chiné ? Chaque réponse resserre la piste. Avec un cliché de l’insecte ou des boutons, nous confirmons la puce et annonçons le tarif : **dès 120 € TTC** pour un appartement, devis pour un pavillon avec jardin ou un local ([prix du traitement anti-puces](/tarifs/puces)).' },
      { t: 'L’inspection, du panier à la cave', x: 'Point de départ : la couchette de l’animal. Ensuite, ses itinéraires : sofa, tapis, sommiers, bas des murs, rainures du plancher. En pavillon, la cave, les combles et les coins du jardin où il aime s’allonger passent aussi sous la lampe ; en immeuble, nous guettons les indices de rongeurs autour des caves. Sans animal, ce tour d’horizon révèle l’origine.' },
      { t: 'Le traitement des sols et des tissus', x: 'Pulvérisation d’un **insecticide réservé aux professionnels, couplé à un régulateur de croissance**, sur les planchers, en pied de mur et sur le mobilier textile : mort des adultes, blocage des générations suivantes. La **vapeur sèche** s’occupe ensuite des coussins, de l’assise du sofa et du couchage. L’animal reste l’affaire du vétérinaire ; nous plaçons notre visite à la date de sa consultation.' },
      { t: 'Le suivi, puis la garantie', x: 'Durant une quinzaine, quelques adultes émergent encore. Aspirateur quotidien ou tous les deux jours, aucun lavage à grande eau, sac jeté dehors. Activité toujours là après **un mois** ? L’université du Kentucky évoque alors un nouveau traitement : nous repassons **si besoin**, sous **garantie 1 an**, et laissons une attestation destinée au bailleur ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Thiais (94320) : cinq cas que nous rencontrons',
    cas: [
      { t: 'Le chien du pavillon et le chat du voisin', x: 'Antiparasitaire à jour, et le chien se gratte encore. Au fond du terrain, derrière la cabane, un chat du quartier a fait son lit et y a laissé ses œufs. Après la maison, nous passons en revue l’extérieur avec vous : bas de haie, dessous de terrasse, coussins de jardin fatigués.' },
      { t: 'Le studio repris près du métro', x: 'Logement impeccable, aucun animal, et malgré tout des boutons dès la première semaine. Le précédent locataire vivait avec un chat ; ses cocons dormaient dans la moquette. Après traitement, l’attestation que nous remettons appuie la demande adressée au propriétaire, à qui la loi impose un logement sans parasites.' },
      { t: 'Le rez-de-chaussée d’une résidence', x: 'Ni chien ni chat, mais des piqûres à répétition dans ce logement bas. Côté sous-sol, des crottes de souris autour des caves fournissent l’explication. Nous désinsectisons l’appartement, rédigeons nos observations et vous accompagnons pour alerter le bailleur, responsable des parties communes.' },
      { t: 'La maison rouverte en septembre', x: 'Deux mois de fermeture, une maison en apparence saine, puis des démangeaisons dès le premier dîner. Patients dans leurs cocons, les adultes attendaient la reprise de la vie. Notre produit couvre toutes les pièces où dormait et jouait l’animal avant l’été, et un planning d’aspirateur accompagne les quinze jours suivants.' },
      { t: 'Le chat d’intérieur qui ne sort jamais', x: 'Un chat casanier n’est pas à l’abri : un ancien occupant, une commode d’occasion ou une souris montée de la cave suffisent. Le vétérinaire le soigne, et le traitement de l’appartement suit dans la même fenêtre, arbre à chat, griffoir et panier compris ; à défaut, le sol réinfesterait l’animal fraîchement traité.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Thiais : qui prend en charge le traitement, locataire ou propriétaire ?',
    paras: [
      'Depuis la loi du 6 juillet 1989 (article 6), tout bailleur livre un logement sans **espèces nuisibles ni parasites**, et service-public.fr exclut les animaux nuisibles d’un logement décent. Si les piqûres commencent avec le bail, dans un appartement reloué ou longtemps fermé, la note revient normalement au **propriétaire**. Écrivez-lui rapidement, clichés datés et état des lieux en pièces jointes.',
      'Si votre propre chien ou chat a introduit les puces en cours de location, la dépense vous incombe d’ordinaire. En revanche, une origine commune (rongeurs en sous-sol, chats logés dans un local) oblige le **bailleur** ou le **syndic** à agir sur les parties communes ; la désinsectisation de ces espaces peut ensuite être refacturée aux locataires au titre des **charges récupérables**.',
      'En résidence thiaisienne, prévenez ensemble le gestionnaire et les voisins du même palier : un appartement assaini avec un foyer actif à la cave retombe vite. Pièces traitées et source présumée figurent sur notre attestation ; pour la répartition des frais, voyez [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À Thiais, combien faut-il compter pour traiter un appartement contre les puces ?', a: 'Le tarif démarre à **120 € TTC** pour un appartement, chiffré gratuitement avant toute visite. Pavillon avec jardin, infestation ancienne ou local professionnel : devis sur photo ([nos tarifs puces](/tarifs/puces)).' },
    { q: 'Pouvez-vous venir en urgence à Thiais un soir ou un dimanche ?', a: 'Oui, toute la semaine, en soirée comme le week-end, au départ de Saint-Maurice. Bébé piqué, clés à rendre le lendemain : précisez-le au téléphone, le créneau en tiendra compte.' },
    { q: 'J’habite un pavillon sur le coteau et mon chien se gratte après chaque sortie au jardin : que faire ?', a: 'Cherchez où dorment les chats des alentours (terrasse, cabane, pied de haie) : les œufs s’y accumulent. Le vétérinaire protège le chien, vous dégagez ces recoins pour y faire entrer la lumière, et nous traitons la maison si les puces s’y trouvent déjà.' },
    { q: 'Je loue un appartement aux Grands Champs et je suis piqué sans avoir d’animal : à qui m’adresser ?', a: 'Au bailleur, par courrier, photos et dates à l’appui. Dans un grand ensemble, une colonie de rongeurs en cave ou un chat errant abrité dans un local peut être en cause ; votre appartement sera traité, mais le foyer commun doit l’être aussi.' },
    { q: 'J’ai une parcelle aux jardins ouvriers de Grignon : peut-on y attraper des puces ?', a: 'Si un chat ou une souris a squatté la cabane, des puces peuvent y patienter au cocon, longtemps quand il fait frais. Le danger touche surtout l’animal qui vous suit au potager et les vieux coussins rapportés chez vous. Aérez, jetez les textiles usés, ouvrez à la lumière.' },
    { q: 'Notre maison ancienne du centre de Thiais a des parquets en bois : faut-il les traiter en priorité ?', a: 'Oui, car leurs joints logent œufs, larves et cocons que la brosse de l’aspirateur effleure à peine. Nous insistons sur ces fentes et sur le bas des plinthes ; ensuite, passez l’embout plat dans les rainures chaque jour ou tous les deux jours.' },
    { q: 'Je viens d’emménager près de la station Thiais - Orly et je me fais piquer : est-ce la faute de l’ancien locataire ?', a: 'Sans animal chez vous, c’est la première piste à envisager : un logement vacant peut garder ses puces au cocon jusqu’à l’arrivée de quelqu’un, note l’université du Kentucky. Gardez l’état des lieux et écrivez au bailleur.' },
    { q: 'Mon chien se promène au parc de l’Europe : peut-il y ramasser des puces ?', a: 'Un gazon ensoleillé leur convient mal, la lumière desséchant les jeunes puces (NPIC). Les massifs denses, les coins ombragés et humides et les rencontres avec d’autres chiens pèsent davantage. Votre vétérinaire indiquera la protection adaptée.' },
    { q: 'Des chats errants traînent près des caves de notre résidence : peuvent-ils infester les logements ?', a: 'Oui, là où ils se couchent : sous un escalier, dans un local à vélos, derrière une haie de cour. Les appartements du bas risquent d’être touchés en premier. Prévenez le gestionnaire et faites traiter sans attendre si les boutons apparaissent.' },
    { q: 'Notre maison de Grignon a une cave et un sous-sol : faut-il les inclure dans le traitement ?', a: 'Oui dès que l’animal y descend, que du linge y est rangé ou que des rongeurs y circulent : nous les visitons et les intégrons au devis. Évitez d’y remiser plaids et coussin de l’animal, les puces y attendraient sagement.' },
    { q: 'Nous rentrons de vacances et notre pavillon de Thiais est plein de puces : comment est-ce possible ?', a: 'Enfermé au frais, un adulte formé reste jusqu’à un an dans son cocon (université de Californie) et en sort quand la maison revit. Aspirez tout dès le premier jour, sortez le sac, et appelez-nous si les boutons continuent.' },
    { q: 'Traitez-vous les commerces et locaux professionnels de Thiais, du centre-ville à Belle Épine ?', a: 'Oui, sur devis : toilettage, pension, cabinet, tout lieu qui reçoit des animaux, en dehors des heures d’ouverture et avec attestation. Dans un local sans animal, nous remontons d’abord à la source : rongeurs des réserves, mobilier rapporté, occupant précédent.' },
    { q: 'Dans quel ordre traiter l’animal et le logement ?', a: 'Simultanément, ou peu s’en faut : notre visite se cale sur la consultation vétérinaire. L’animal traité seul reprend des puces au sol ; le logement traité seul en reçoit de nouvelles par l’animal. Le produit destiné au chien ou au chat, c’est le vétérinaire qui le choisit.' },
    { q: 'Avec un bébé et un chat à la maison, quand pourrons-nous rentrer après votre passage ?', a: 'Une fois les sols secs ; le technicien annonce l’horaire selon la formule employée. D’ici là, chat chez un proche, aquarium couvert et pompe arrêtée, et pas de bébé à quatre pattes avant séchage complet.' },
    { q: 'Douze jours après le traitement, je vois encore sauter des puces : faut-il s’inquiéter ?', a: 'Non, c’est attendu : une quinzaine durant, des adultes quittent des cocons formés avant notre passage (université de Californie). Gardez le rythme de l’aspirateur ; si rien ne change au bout d’un mois, téléphonez-nous, la garantie couvre notre retour.' },
    { q: 'Une puce avalée par mon chien peut-elle lui donner un ver ?', a: 'Oui : le ténia **Dipylidium caninum** passe à l’animal qui avale une puce, et plus rarement à l’enfant. Le vétérinaire s’occupe du chien ; pour un enfant, consultez un médecin ou un pharmacien. Supprimer les puces de la maison coupe ce circuit.' },
    { q: 'En attendant votre venue, une bombe fumigène peut-elle dépanner ?', a: 'À éviter : l’université du Kentucky déconseille ces produits contre les puces. Les jeunes stades se terrent dans les fibres et les fentes du sol, que seul un traitement dirigé atteint. Pour patienter, l’aspirateur fait mieux l’affaire.' },
    { q: 'Je n’arrive pas à attraper l’insecte : comment être sûr qu’il s’agit de puces ?', a: 'Boutons groupés aux chevilles, animal qui se gratte, grains noirs qui sautent sur un carrelage clair : ces indices concordent. Une photo par WhatsApp nous permet en général de conclure, et votre **exterminateur** ajuste le traitement ([les puces, tout savoir](/blog/puces-tout-savoir)).' },
    { q: 'Intervenez-vous contre les puces dans les communes qui touchent Thiais ?', a: 'Oui : au nord, [Vitry-sur-Seine](/puces/vitry-sur-seine) ; à l’est, [Choisy-le-Roi](/puces/choisy-le-roi) ; à l’ouest, [Rungis](/puces/rungis) et [Chevilly-Larue](/puces/chevilly-larue) ; au sud, [Orly](/puces/orly). Le reste du [Val-de-Marne](/puces/val-de-marne) est également couvert.' },
    { q: 'Quelles photos envoyer pour obtenir un devis gratuit ?', a: 'Une puce piégée sur un bout de ruban adhésif, vos piqûres, la couchette de l’animal, le revêtement du sol. Indiquez la surface, maison ou appartement, cave ou jardin, puis transmettez par WhatsApp ou au **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_T,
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
      titre: 'Se débarrasser des puces à Thiais (94320) : sept repères',
      points: [
        '**Prix de départ** : 120 € TTC l’appartement ; pavillon ou local chiffré sur photo ([grille tarifaire](/tarifs/puces)).',
        '**La maison d’abord** : une infestation loge 95 % de ses puces dans les sols, les tissus et la couchette.',
        '**L’origine identifiée** : animal, locataire précédent, maison fermée l’été, rongeurs, chats des jardins.',
        '**Insecticide professionnel et régulateur de croissance** au sol et sur les textiles, vapeur sèche en complément.',
        '**Vétérinaire et technicien** agissent dans la même fenêtre.',
        '**Quinze jours d’aspirateur** après la visite ; retour si besoin, couvert un an.',
        '**Urgence** : chaque jour, soir et week-end inclus, depuis Saint-Maurice, voiture banalisée si vous préférez.',
      ],
    },
    barometre: 'Longueur de l’insecte, portée du bond, rythme de ponte, poids de chaque stade : aucun chiffre ici sans sa source publique, rappelée en pied de page. Pour approfondir, ouvrez [le cycle de vie de la puce](/blog/cycle-de-vie-puce) ou notre page [désinsectisation contre les puces en Île-de-France](/services/puces).',
    interventionNote: 'Idées reçues, gestes qui aident, signes qui trompent : [les puces, tout savoir](/blog/puces-tout-savoir) fait le tour de la question avant notre visite.',
    methodes: {
      titre: 'Insecticide, vapeur sèche, aspirateur : nos outils d’élimination des puces à Thiais',
      intro: 'L’adulte vit sur l’animal, la larve dans les fibres, le cocon contre la plinthe : trois cachettes, donc plusieurs outils complémentaires.',
      items: [
        { t: 'Le régulateur de croissance', x: 'Mélangé à l’insecticide par notre technicien Certibiocide et réparti au sol, en pied de mur et sur le mobilier textile, il empêche les jeunes stades d’atteindre l’âge adulte.' },
        { t: 'La vapeur sèche', x: 'Brûlante et presque sans eau, elle assainit sans produit coussins, assises et matelas de l’animal.' },
        { t: 'L’aspirateur', x: 'Indispensable avant et après la visite, il ramasse la grande part des œufs mais une faible proportion des larves : un allié, pas un substitut.' },
        { t: 'La machine à 60 °C', x: 'La veille, literie, plaids, housses et couverture du panier tournent à 60 °C.' },
        { t: 'Pas de fumigène', x: 'Déconseillés par l’université du Kentucky : nous leur préférons une application dirigée vers les fibres et les fentes.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier vos puces à notre société de désinsectisation à Thiais',
      items: [
        { t: 'Un prix annoncé', x: 'Dès 120 € TTC l’appartement, devis offert sur photo dans les autres cas, connu avant toute visite.' },
        { t: 'Une source recherchée', x: 'Bail récent, vacances, souris, meuble chiné, chat voisin : tant que l’origine reste, les puces aussi.' },
        { t: 'Un logement traité en entier', x: 'Chaque pièce où circule l’animal, ses couchettes et ses tissus, et non la seule chambre où l’on se gratte.' },
        { t: 'Des techniciens Certibiocide', x: 'Un usage encadré de produits professionnels, et des consignes claires pour les enfants et les bêtes.' },
        { t: 'De la discrétion', x: 'Une voiture sans logo sur simple demande, en lotissement comme devant une résidence.' },
        { t: 'Des engagements écrits', x: 'Un an de garantie, nouvelle visite si besoin, attestation pour le propriétaire ou le syndic.' },
      ],
    },
    attente: {
      titre: 'Préparer votre logement de Thiais avant notre traitement contre les puces',
      faire: [
        'Un **aspirateur** méticuleux partout, sommiers, sofa et bas des murs inclus, puis le **sac** fermé jeté à l’extérieur.',
        'Un cycle à **60 °C** pour les draps, les plaids et la couchette.',
        'Une consultation chez le **vétérinaire** à la date convenue.',
        'Un **sol dégagé** : jouets, chaussures, cartons, linge.',
        'Des **clichés** de l’insecte, des boutons ou du panier.',
      ],
      eviter: [
        'Les **fumigènes** et aérosols de supermarché.',
        'Une serpillière **à grande eau** la veille.',
        'Le déplacement du panier **dans une autre pièce**.',
        'Un animal **non soigné** par le vétérinaire.',
        'Les tissus douteux descendus **à la cave** ou à l’abri de jardin.',
      ],
      note: 'Aucun animal chez vous et des piqûres malgré tout ? Commencez par [puces à la maison sans animal](/blog/puces-maison-sans-animal), puis envoyez-nous une image.',
    },
    tarifsIntro: 'À Thiais, le tarif d’un traitement anti-puces varie avec la surface, le nombre de pièces où séjourne l’animal, la nature des sols et, côté pavillon, la cave et le jardin. Il vous est communiqué à distance, avant tout déplacement.',
    garantie: {
      titre: 'Puces encore présentes après le traitement à Thiais : que couvre la garantie ?',
      paras: [
        'Durant une quinzaine, des adultes déjà formés quittent leurs cocons : en voir quelques-uns est attendu, et l’université du Kentucky admet qu’il en subsiste parfois sur plusieurs semaines. Gardez l’aspirateur en service et laissez le produit travailler.',
        'Toujours des puces **passé un mois** ? Un nouveau traitement peut alors se justifier. Pendant **douze mois**, nous revenons constater, identifions ce qui entretient l’infestation (animal sans soin, souris, chat du jardin, pièce oubliée) et traitons à nouveau s’il le faut.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et professionnels de Thiais : traiter les puces au-delà d’un logement',
      intro: 'Une source logée dans les communs fait se gratter plusieurs foyers à la fois. Rapport et attestation remis après chaque visite.',
      items: [
        { t: 'Bailleurs et gardiens', x: 'Enquête dans les caves, cours et locaux, désinsectisation des communs et des appartements signalés, coordination avec la dératisation.' },
        { t: 'Syndics de copropriété', x: 'Traitement des espaces partagés et des lots concernés, compte rendu utilisable en conseil syndical.' },
        { t: 'Propriétaires bailleurs', x: 'Logement libre traité entre deux baux quand l’ancien occupant avait un animal, attestation pour le dossier.' },
        { t: 'Métiers liés aux animaux', x: 'Toilettage, pension, garde : passages programmés sur les sols et les tissus, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : garder votre maison de Thiais sans puces',
      items: [
        { t: 'L’animal protégé', x: 'Un traitement antiparasitaire prescrit par le vétérinaire, au rythme qu’il fixe.' },
        { t: 'L’aspirateur régulier', x: 'Sols, plinthes, sofa : il emporte les œufs avant leur éclosion.' },
        { t: 'Le couchage lavé', x: 'Couverture et coussin de l’animal en machine chaude, à intervalles réguliers.' },
        { t: 'Le jardin éclairci', x: 'Sous la terrasse, au pied des haies, derrière la cabane : faites entrer la lumière là où se couchent les chats du quartier.' },
        { t: 'Les caves surveillées', x: 'Une crotte de souris au sous-sol se signale aussitôt au gardien ou au syndic : les rongeurs transportent des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Thiais (94320) : une société de désinsectisation joignable chaque jour',
      paras: [
        'Nourrisson criblé de boutons, emménagement bloqué, parent âgé privé de sommeil : nous traitons ces **urgences** en tête de planning, soirées et week-ends compris.',
        'Écrivez-nous sur WhatsApp, photo jointe, ou composez le **07 68 07 72 19** : prix et rendez-vous dans la foulée. Notre **exterminateur de puces** charge à Saint-Maurice le pulvérisateur et l’appareil à vapeur sèche, et réalise le traitement complet du logement lors d’une seule visite.',
      ],
    },
    mairieNote: 'À Thiais, quand des rongeurs ou des chats errants des parties communes sont à l’origine des puces, le premier interlocuteur reste le **bailleur** ou le **syndic**. Si le signalement reste lettre morte et que l’hygiène de l’immeuble se dégrade, informez la mairie.',
  },
}

export default fiche
