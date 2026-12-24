// Puces à Paris 12e (75012) : page refondue le 24/12/2026. Angle : le bois, les promenades, le retour à la maison avec le chien,
// les appartements familiaux. Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier paris-12.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('75112', 'Paris 12e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 12e Arrondissement (75112) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75112' }
const WIKI_P12 = wiki('12e arrondissement de Paris', 'limites, quartiers, superficie avec et sans le bois de Vincennes, coulée verte, parc de Bercy')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Un tour au bois de Vincennes, une sieste sur le tapis du salon, et trois semaines plus tard toute la famille se gratte. À Paris 12e, l’histoire commence parfois au bout de la laisse. Le vétérinaire soigne le chien ; nous débarrassons l’appartement des œufs, des larves et des cocons qu’il a semés sans le savoir.',
  societe: {
    titre: 'Société de désinsectisation à Paris 12e (75012) : le chien aime le bois, vos chevilles un peu moins',
    paras: [
      'Peu d’habitants de Paris disposent d’un terrain de jeu pareil. Le 12e s’étend sur **16,37 km²** en comptant le bois de Vincennes, qui en occupe la plus grande part. On y court autour des lacs, on y pique-nique, on y lance des balles. Puis tout le monde rentre : enfants, vélos, panier et chien mouillé. S’il rapporte une puce, c’est à la maison que l’affaire devient sérieuse, car dehors personne ne lui offre un tapis chauffé.',
      'Une femelle bien installée dans son pelage pond environ **25 œufs par jour**. Ils glissent, tombent, roulent sous le canapé et le lit superposé. Quand vous voyez enfin l’insecte, le logement contient déjà plusieurs générations à des âges différents. Notre **société de désinsectisation** intervient sur cette réserve domestique. Le chien et le chat relèvent de leur vétérinaire : nous ne les traitons pas, mais nous calons les deux rendez-vous l’un sur l’autre.',
      'Nous sommes presque voisins : notre base se trouve à **Saint-Maurice**, de l’autre côté du bois. L’équipe, titulaire du **Certibiocide**, se déplace sept jours sur sept, en soirée et le week-end également. Pour d’autres visiteurs, l’arrondissement dispose aussi de pages sur les [souris](/souris/paris-12), les [fourmis](/fourmis/paris-12), les [cafards](/cafards/paris-12) et les [punaises de lit](/punaises-de-lit/paris-12).',
    ],
  },
  chiffres: [
    { valeur: '18 269', texte: 'ménages du 12e réunissent des parents et leurs enfants : 11 725 couples et 6 544 familles monoparentales. Là où un petit joue par terre, le sol se traite avec une attention particulière.', source: INSEE },
    { valeur: '21,1 %', texte: 'des résidences principales comptent au moins quatre pièces (15 454 logements). Plus il y a de portes ouvertes, plus le chien promène ses passagères d’une chambre à l’autre.', source: INSEE },
    { valeur: '95 %', texte: 'environ des puces d’un foyer infesté se trouvent dans l’habitat, à différents stades, et 5 % seulement sur l’animal. Un shampoing n’en vient donc pas à bout.', source: WIKI_FELIS },
    { valeur: '12 à 174 jours', texte: 'pour boucler un cycle complet, selon la chaleur et l’humidité. Une sortie de printemps peut ainsi se payer en été, quand plus personne n’y pense.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Paris 12e : cinq balades, et ce qu’il faut regarder en rentrant',
    intro: 'Bel-Air, Picpus, Bercy, Quinze-Vingts : chacun des quatre quartiers administratifs a son espace vert préféré. Nous ne disons d’aucun qu’il est infesté, rien ne l’établit. Nous vous montrons plutôt ce que chaque type de promenade change une fois la porte refermée.',
    zones: [
      {
        nom: 'Le bois de Vincennes : le sous-bois, pas la pelouse',
        texte: 'Rattaché à Paris en 1929, le bois appartient aujourd’hui au 12e. Un chien y passe en quelques minutes d’un gazon brûlé par le soleil à un fourré frais. Les jeunes puces supportent mal le premier, que la lumière dessèche, et bien mieux le second. Des animaux sauvages et des rongeurs peuvent y perdre des parasites. Cela ne condamne pas la promenade. Restez sur les allées dégagées quand vous le pouvez, puis brossez le chien dehors, avant de remonter, en insistant sur le cou et la base de la queue.',
        photo: photoVille('paris-12', 'cascade-bois-de-vincennes.jpg', 'Une cascade dans un sous-bois du bois de Vincennes au printemps', 'Un coin d’ombre au **bois de Vincennes** : fraîcheur et feuillage, le décor où un coup de brosse avant de rentrer a du sens.', 'Thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bois_de_Vincennes_printemps_2009_-_005.JPG'),
      },
      {
        nom: 'La coulée verte : la sortie de tous les jours',
        texte: 'Une ancienne voie ferrée devenue promenade plantée traverse l’arrondissement et file vers l’est. Pour ceux qui vivent le long de l’avenue Daumesnil, c’est la boucle du matin et du soir. Le risque vient moins des massifs que des museaux qui se touchent. Deux chiens qui jouent se passent parfois une puce, comme deux enfants échangent un rhume. Si votre animal se gratte plus qu’à l’habitude après plusieurs rencontres, passez-lui un peigne fin au-dessus d’un papier blanc humide : des grains noirs qui rougissent justifient un appel au vétérinaire.',
        photo: photoVille('paris-12', 'coulee-verte.jpg', 'Les escaliers et les massifs plantés de la coulée verte dans le 12e arrondissement', 'La **coulée verte** et ses massifs en gradins : on y vient chaque jour, ce qui fait du peigne un accessoire utile.', 'Smiley.toerist', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coul%C3%A9e_verte_Ren%C3%A9-Dumont_2023_6.jpg'),
      },
      {
        nom: 'Bercy : la résidence au bord du parc',
        texte: 'Trois jardins ont remplacé les entrepôts de vins, et des immeubles récents les entourent. Si votre logement est récent, son sol a de bonnes chances d’être lisse. Un carrelage ou un stratifié se nettoie plus facilement qu’un vieux plancher ; les puces se reportent alors sur les textiles : tapis d’éveil, canapé d’angle, coffre à peluches. Pensez aussi au trajet. La couverture du chien laissée dans le local à vélos ou le box ne passe jamais en machine, et personne ne la soupçonne.',
        photo: photoVille('paris-12', 'parc-de-bercy.jpg', 'Un bassin et sa passerelle dans le parc de Bercy, devant des immeubles', 'Le **parc de Bercy** et les immeubles qui le bordent : dans un appartement récent, les textiles comptent plus que le sol.', 'DiscoA340', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pond_in_the_Parc_de_Bercy.jpg'),
      },
      {
        nom: 'Reuilly et Picpus : le chat à la fenêtre, le chien au square',
        texte: 'Jardin de Reuilly, jardin de la Gare-de-Reuilly : on y descend avec une poussette, un ballon, un chien tenu court. À l’étage, le chat de la maison suit la scène derrière la vitre et croit ne rien risquer. Il partage pourtant le canapé avec celui qui revient du square, et cela suffit. Dans un foyer à deux animaux, nous demandons où chacun dort et lequel monte sur les lits. Le traitement couvre les deux territoires, celui du chien au ras du sol et celui du chat en hauteur, sur les étagères, les dossiers et l’arbre à griffer.',
        photo: photoVille('paris-12', 'jardin-de-la-gare-de-reuilly.jpg', 'Les massifs et les bancs du jardin de la Gare-de-Reuilly au pied d’un immeuble', 'Le **jardin de la Gare-de-Reuilly** : une pause sur le banc, puis un regard au pelage avant l’ascenseur.', 'O.Taris', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_de_la_Gare-de-Reuilly_01.jpg'),
      },
      {
        nom: 'Bel-Air : quand le jardin est derrière la grille',
        texte: 'Du côté de Saint-Mandé, on rencontre encore des sentiers discrets, des murs couverts de feuillage et quelques maisons ; l’Insee en recense 470 dans tout l’arrondissement. Vivre de plain-pied apporte un visiteur de plus : le chat du voisin, qui dort sur votre coussin de terrasse. Une remise, un vide sous un perron ou un abri à bûches lui servent de résidence secondaire. Nous inspectons ces recoins secs et ombragés en même temps que l’intérieur. Si vous n’avez pas d’animal et que la terrasse pique, c’est par là que nous commençons.',
        photo: photoVille('paris-12', 'sentier-des-merisiers.jpg', 'Grilles noires, mur enduit, arbuste touffu et maison à colombages au sentier des Merisiers', 'Le **sentier des Merisiers** : près d’une maison, l’ombre d’un perron intéresse davantage un chat errant qu’un carré d’herbe.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:F2615_Paris_XII_Sentier_des_Merisiers_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Après la promenade : reconnaître une puce à chacun de ses âges',
    intro: 'De retour du bois, on trouve toutes sortes de choses dans un pelage : graines, brindilles, parfois une tique. La puce a une allure bien à elle, et ses jeunes ne lui ressemblent pas du tout. Voici de quoi mettre un nom sur ce que vous avez sous les yeux.',
    items: [
      {
        nom: 'La sauteuse : la puce adulte dans le poil',
        texte: 'Écartez les poils à la base de la queue. Un grain brun foncé file entre les mèches : c’est sans doute une puce. Elle mesure **1 à 3 mm**, ne vole pas, et son corps comprimé sur les côtés se glisse partout. Une tique, elle, reste accrochée au même endroit et gonfle. Malgré son nom, la puce du chat est aussi celle du chien : plus de **neuf puces sur dix** trouvées sur ces animaux appartiennent à cette espèce. En ville comme au bois, c’est donc elle que l’on cherche d’abord.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat**, passagère habituelle des chiens aussi : au retour d’une balade, cherchez-la à la base de la queue.' },
      },
      {
        nom: 'La cachée : la larve sous le tapis de jeu',
        texte: 'Elle ressemble à un petit ver clair, garni de quelques poils, **sans la moindre patte**. Elle fuit le jour et se tient là où on ne regarde pas : revers du tapis, dessous du sommier, pli du canapé. Sur cent puces à tous les stades, on compte environ trente-cinq larves. Aucune ne pique. Mais chacune prépare une adulte, et l’aspirateur en laisse derrière lui la plus grande partie, car elles s’agrippent aux fibres d’une moquette.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans une chambre d’enfant, on la chercherait au revers du tapis plutôt que dans le lit.' },
      },
      {
        nom: 'La patiente : la puce dans son cocon',
        texte: 'Un grain de poussière un peu trop régulier, collé au ras du mur. À l’intérieur, la transformation se termine à l’abri. Une fois prête, la puce n’est pas pressée : au frais, l’université de Californie parle d’une attente qui peut aller jusqu’à douze mois. Voilà pourquoi un appartement traité voit encore sortir des adultes pendant deux semaines environ. Ce retard ne vient ni de votre ménage ni d’un nouveau passage au parc.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** le long d’une plinthe : une balade du mois de mai peut encore se rappeler à vous en automne.' },
      },
      {
        nom: 'La signature : des boutons au bas des jambes',
        texte: 'Une bête qui saute à dix-huit centimètres du sol atteint d’abord les pieds et les mollets. Chez un enfant qui joue assis par terre, les cuisses, le ventre et les bras deviennent accessibles aussi. Après une journée au bois, pensez également aux moustiques et aux autres insectes de plein air. Une photo ne remplace pas un avis médical : si les boutons s’étendent, suintent ou s’accompagnent de fièvre, consultez un médecin ou demandez conseil au pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : chez un adulte debout, elles restent près du sol ; chez un tout-petit, elles montent plus haut.' },
      },
    ],
  },
  local: {
    titre: 'Du sous-bois au tapis du salon : le trajet d’une puce dans un foyer de Paris 12e',
    paras: [
      'Première étape, **la laisse**. Le chien court, se roule, salue un congénère. Une puce saute sur lui et commence à se nourrir de son sang. Il ne montre rien, ou un simple coup de patte derrière l’oreille. À ce stade, un antiparasitaire adapté, prescrit ou conseillé par le vétérinaire et renouvelé à la bonne date, peut arrêter l’histoire avant qu’elle ne passe votre porte. C’est aussi le moment le plus simple pour agir, bien avant tout traitement du logement.',
      'Deuxième étape, **l’entrée**. L’ascenseur, le paillasson, l’endroit où l’on retire les bottes. Le chien s’ébroue et les premiers œufs roulent. Près d’un ménage sur deux dans l’arrondissement (45,5 %) vit dans son logement depuis dix ans ou plus : c’est dire si les habitudes y sont solides, le panier n’a pas bougé et la routine non plus. Placez à cet endroit une serviette réservée au chien, que vous lavez chaque semaine à 60 °C, et vous retirez une partie du problème à la source.',
      'Troisième étape, **les pièces de vie**. Dans un grand appartement, l’animal choisit ses quartiers : le pied du canapé, la chambre de l’aîné, le couloir où passe le chauffage. Chaque sieste laisse quelques œufs. Nous vous demandons de dessiner son parcours sur un coin de papier, avec les heures. Ce plan maladroit vaut mieux qu’un long discours, parce qu’il désigne les deux ou trois foyers principaux sans pour autant nous dispenser de traiter le reste.',
      'Quatrième étape, **les vacances**. La famille part, le chien aussi, l’appartement se referme sur ses cocons. Dans le 12e, 7 873 logements sont même des résidences secondaires ou occasionnelles, ouvertes par périodes. Au retour, les vibrations, la chaleur et les pas donnent le signal, et les piqûres commencent en déchargeant les valises. Nous avons décrit ce cas dans [puces au retour de vacances](/blog/puces-retour-de-vacances-logement-vide). Aspirer juste avant de partir, sac jeté dehors, limite déjà la réserve.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris 12e (75012) : les quatre temps d’une désinsectisation en famille',
    etapes: [
      { t: 'Le coup de fil du soir', x: 'Qui vit à la maison ? Un bébé, une femme enceinte, un chien, un hamster, un aquarium ? Où l’animal se promène-t-il, et quand a-t-il été protégé pour la dernière fois ? Nous adaptons la visite à ces réponses. Joignez une photo de l’insecte : le devis est gratuit, avec un prix **dès 120 € TTC** pour un appartement et un chiffrage particulier pour une maison ([grille des tarifs puces](/tarifs/puces)).' },
      { t: 'La visite, sur les traces du chien', x: 'Nous partons de son couchage et suivons son parcours : couloir, canapé, chambre des enfants, balcon. Tapis retournés, tiroirs de lit tirés, coutures éclairées. Une cave où dort le matériel de camping ou un placard à poussettes sont ouverts également. Si les indices ne correspondent pas à des puces, le programme change et nous vous expliquons pourquoi.' },
      { t: 'Le traitement, pièce après pièce', x: 'Sols, plinthes et textiles reçoivent un **insecticide professionnel** et un **régulateur de croissance**, qui empêche les jeunes stades de devenir adultes. La **vapeur sèche** complète le travail sur le canapé, les matelas et le panier. Famille et animaux sont absents pendant l’application et reviennent à l’heure donnée par le technicien. L’aquarium est couvert, sa pompe arrêtée le temps convenu.' },
      { t: 'Les quinze soirs suivants', x: 'Aspirez tous les jours, ou à défaut un jour sur deux, surtout là où l’animal s’allonge. Quelques puces peuvent encore apparaître : elles sortent de cocons formés avant notre venue. Si elles persistent, nous revenons **si besoin**. Vous disposez d’une **garantie d’un an** et d’une attestation, à remettre au bailleur, à l’agence ou au syndic qui la demanderait.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris 12e (75012) : cinq retours à la maison, version situations types',
    cas: [
      { t: 'Retour type n° 1 : le golden et le tapis berbère', x: 'Deux heures au bois chaque dimanche, une sieste chaque après-midi au même endroit. Le tapis est épais, lourd, impossible à laver en machine. Nous le traitons sur ses deux faces, ainsi que le sol dessous, et passons la vapeur sur les franges. Le jeter ne servirait à rien si le plancher voisin restait en l’état.' },
      { t: 'Retour type n° 2 : la garde alternée du chien', x: 'Une semaine chez l’un, une semaine chez l’autre. Le premier logement est traité, le second non : le chien refait le voyage avec de nouvelles puces. La solution tient dans un agenda commun. Les deux domiciles sont inspectés et traités dans la même période, et chacun reçoit la date du soin donné par le vétérinaire.' },
      { t: 'Retour type n° 3 : le bébé qui rampe', x: 'Les parents découvrent des boutons sur les avant-bras, le chat se gratte, tout le monde s’inquiète. Le tapis d’éveil part au lavage, les jouets durs sont essuyés, les peluches enfermées dans un sac avant d’être lavées. On traite pendant une sortie chez les grands-parents. Le sol n’est rendu au petit qu’à l’heure indiquée.' },
      { t: 'Retour type n° 4 : la terrasse et le chat inconnu', x: 'Une petite maison, un salon de jardin, un matou qui n’est à personne. Les piqûres se produisent au petit déjeuner dehors. Les coussins sont lavés et rangés, l’espace sous le perron est contrôlé puis fermé si aucun animal ne s’y trouve. À l’intérieur, l’inspection dit ensuite quelles pièces doivent être traitées.' },
      { t: 'Retour type n° 5 : les enfants du premier étage', x: 'La salle de jeux donne sur une cour, le chien n’existe pas, et pourtant ça pique. Dans cet exemple, des souris passent derrière un radiateur. La puce n’est alors que le deuxième chapitre : nous traitons les sols, et une [intervention contre les souris à Paris 12e](/souris/paris-12) s’occupe du premier.' },
    ],
  },
  quiPaie: {
    titre: 'Chien de la famille, ancien occupant, cour d’immeuble : à qui revient la dépense dans le 12e ?',
    paras: [
      'Le chien est à vous et les puces sont arrivées avec lui ? La dépense vous revient en général, que vous soyez propriétaire ou locataire. Vérifiez tout de même votre contrat d’assurance habitation : les situations diffèrent, et seule la lecture de ses clauses vous dira s’il prévoit quelque chose. Notre attestation et le devis vous permettront de poser la question à l’assureur avec des éléments précis.',
      'Vous louez, comme **64,2 %** des ménages de l’arrondissement, et vous n’avez jamais eu d’animal ? Regardez du côté du passé du logement. Le bailleur a l’obligation de fournir un logement décent, exempt de nuisibles et de parasites, selon l’article 6 de la loi du 6 juillet 1989. Un courriel daté, avec photos, puis un courrier recommandé en l’absence de réponse, posent les choses calmement. L’ADIL de Paris renseigne gratuitement sur la marche à suivre.',
      'Si l’origine se trouve dans un local commun, une cour ou un dessous d’escalier, l’interlocuteur est le **syndic**. Le traitement des parties communes peut figurer dans les charges récupérables. Dans un grand ensemble, signalez aussi le problème au gardien : il sait si une porte de cave reste ouverte ou si un chat est nourri au sous-sol. Pour approfondir, lisez [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon chien peut-il attraper des puces au bois de Vincennes ?', a: 'Oui, comme dans tout lieu où passent d’autres animaux, domestiques ou sauvages. Les fourrés frais et ombragés leur conviennent mieux qu’une pelouse en plein soleil. Inutile de renoncer à la balade : gardez une protection à jour avec votre vétérinaire et inspectez le pelage au retour.' },
    { q: 'Tique ou puce : comment faire la différence après une promenade ?', a: 'La puce court et saute ; la tique reste plantée dans la peau et grossit. La première vit ensuite dans votre logement, la seconde non. Pour une tique sur le chien, interrogez le vétérinaire ; sur une personne, demandez à un pharmacien ou à un médecin comment la retirer et quoi surveiller.' },
    { q: 'Dois-je laver le chien en rentrant chaque fois ?', a: 'Non. Un bain répété n’empêche pas une infestation et peut gêner certains antiparasitaires : posez la question au vétérinaire. Un brossage à l’extérieur, un peigne fin une fois par semaine et une serviette réservée à l’animal sont plus réalistes, surtout quand il faut aussi faire dîner les enfants.' },
    { q: 'Quel est le prix d’un traitement anti-puces pour un quatre-pièces à Paris 12e ?', a: 'Le tarif appartement débute à **120 € TTC**. Un quatre-pièces demande davantage de temps qu’un studio, surtout avec des tapis et plusieurs couchages. Envoyez-nous une photo de chaque pièce : le devis, gratuit, sera établi pour votre logement et non d’après une moyenne ([comprendre nos prix](/tarifs/puces)).' },
    { q: 'Les enfants peuvent-ils dormir dans leur chambre le soir du traitement ?', a: 'Oui, si l’heure de retour fixée par le technicien est passée ; elle dépend du produit et de l’aération de la pièce. Prévoyez du linge de lit propre, gardé dans un sac à l’écart. Si la visite a lieu tard, organisez par précaution une nuit chez des proches. Les jouets, eux, reviennent au sol en dernier.' },
    { q: 'Nous avons un chat et un chien : faut-il traiter les deux ?', a: 'Oui, tous les animaux du foyer sont à présenter au vétérinaire, même celui qui ne sort pas. L’un peut réinfester l’autre. Ne partagez jamais un produit entre eux : ce qui convient à un chien peut être dangereux pour un chat. Nous n’intervenons que sur le logement et ses textiles.' },
    { q: 'La coulée verte passe au-dessus de ma rue : ses plantations attirent-elles les puces chez moi ?', a: 'Des plantations ne projettent pas de puces dans un appartement. Un animal peut en revanche en transporter. Si vos piqûres ont lieu à l’étage et sans chien ni chat, cherchez d’abord un ancien occupant, un textile récupéré ou des rongeurs, avant d’accuser le jardin.' },
    { q: 'Que faire des peluches et des doudous ?', a: 'Lavez à 60 °C ceux dont l’étiquette le permet. Pour les autres, signalez-les-nous : la vapeur sèche convient à certains textiles fragiles, après essai. Pour le doudou irremplaçable, lancez la machine le matin de l’intervention et gardez-le avec l’enfant pendant votre absence, dans un sac propre.' },
    { q: 'Je garde le chien de mes parents pendant leurs vacances : quelles précautions ?', a: 'Demandez avant son arrivée si sa protection est à jour. Installez son couchage dans une seule pièce, sur une couverture lavable, et peignez-le le premier jour. À son départ, lavez la couverture et aspirez. En cas de puces, avertissez vos parents : leur logement doit être vérifié également.' },
    { q: 'Intervenez-vous en urgence le week-end à Paris 12e ?', a: 'Oui, nous sommes joignables le samedi, le dimanche et le soir au **07 68 07 72 19**. Précisez la présence d’un tout-petit ou d’une personne fragile. Nous vous donnerons les gestes à faire en attendant, sans produit, et le premier rendez-vous qui laisse le temps de préparer les pièces.' },
    { q: 'La voiture qui nous emmène au bois a-t-elle besoin d’un nettoyage ?', a: 'Si le chien est infesté, oui. Aspirez la banquette, le coffre et les rails des sièges, puis lavez sa couverture à 60 °C. Jetez le contenu de l’aspirateur dans un sac fermé. Sans ce nettoyage, l’animal soigné reprend place, au trajet suivant, sur un siège où des œufs ont pu tomber.' },
    { q: 'Mon appartement de Bercy est récent et sans parquet : puis-je avoir des puces ?', a: 'Oui. L’âge de l’immeuble ne protège pas. Sur un sol lisse, les stades jeunes se concentrent le long des plinthes, sous les meubles et dans les tissus. L’avantage est réel au moment du traitement : l’aspirateur ramasse mieux, et le technicien voit tout de suite les endroits à viser.' },
    { q: 'Les puces peuvent-elles survivre à l’hiver sur mon balcon ?', a: 'Un balcon dégagé, exposé au froid et au soleil, leur est peu favorable. Une niche garnie, un coussin oublié ou un tapis roulé sous une bâche le sont davantage. En décembre, le risque principal reste dedans, là où il fait doux. Rentrez, lavez ou jetez les textiles extérieurs avant la mauvaise saison.' },
    { q: 'Le ténia des puces concerne-t-il les enfants ?', a: 'Rarement, mais cela existe. **Dipylidium caninum** se transmet quand on avale une puce infestée, ce qui arrive surtout au chien et au chat en se léchant. Si vous remarquez de petits segments blancs dans les selles d’un enfant ou d’un animal, consultez le médecin ou le vétérinaire.' },
    { q: 'Quand mon chien pourra-t-il retrouver son panier ?', a: 'Dès que le panier a été lavé, passé à la vapeur ou remplacé, et que le sol est de nouveau accessible selon les consignes. Ramenez l’animal après sa visite chez le vétérinaire, pas avant. S’il change d’endroit pour dormir pendant quelques jours, aspirez aussi ce nouveau coin.' },
    { q: 'Au bout de combien de temps serons-nous vraiment tranquilles ?', a: 'Il faut raisonner en semaines, pas en heures. Des adultes sortent encore pendant environ deux semaines, puis leur nombre doit tomber. Si vous en voyez toujours après quatre semaines, l’université du Kentucky indique qu’un nouveau traitement peut être nécessaire. Appelez-nous sans attendre d’être de nouveau envahis.' },
    { q: 'Puis-je me débarrasser des puces avec une bombe avant de vous appeler ?', a: 'Nous vous le déconseillons. Les fumigènes ne font pas partie des méthodes recommandées contre les puces par l’université du Kentucky, et un produit répandu dans une maison avec enfants et animaux pose ses propres questions. Aspirez, lavez, photographiez : ces trois gestes nous aideront, le reste peut attendre le technicien.' },
    { q: 'La nounou garde plusieurs enfants chez nous : que lui dire ?', a: 'La vérité, simplement. Expliquez que le logement va être traité et proposez un autre lieu de garde ce jour-là. Prévenez aussi les autres parents, dont les affaires ont pu être posées sur le tapis. Un manteau et un sac se secouent dehors et se lavent, sans dramatiser.' },
    { q: 'Mon studio près de la gare de Lyon ne sert que quelques nuits par mois : un risque ?', a: 'Un logement peu occupé peut garder des cocons longtemps si un animal y a séjourné. Lors de votre prochain passage, aspirez à fond dès l’arrivée et surveillez vos chevilles. Si vous louez ou prêtez l’appartement, demandez aux occupants s’ils viennent avec un chien.' },
    { q: 'Traitez-vous aussi les communes au bord du bois ?', a: 'Oui : [Saint-Mandé](/puces/saint-mande) et [Charenton-le-Pont](/puces/charenton-le-pont) touchent l’arrondissement, comme les [11e](/puces/paris-11) et [20e](/puces/paris-20) côté Paris. Le [13e](/puces/paris-13) se trouve en face, sur l’autre rive. La liste complète est sur la page [puces à Paris](/puces/paris).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_P12, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, NPIC_PUCES, UC_IPM_PUCES, KENTUCKY_602, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris 12e (75012) : ce qu’une famille doit retenir en une minute',
      points: [
        'Le chien rapporte **quelques** puces ; c’est l’appartement qui en fabrique des centaines.',
        'Deux rendez-vous à prendre en parallèle : **le vétérinaire** pour l’animal, **nous** pour le logement.',
        'On traite les sols, les plinthes, les tapis, le canapé et **toutes les chambres** où l’animal entre.',
        'Appartement **dès 120 € TTC**, maison sur devis : l’estimation sur photo est gratuite ([voir les tarifs](/tarifs/puces)).',
        'Des puces isolées pendant **deux semaines environ** sont attendues : on aspire, et le traitement continue d’agir.',
        'La **garantie dure un an**, avec attestation d’intervention.',
        '**Urgence** avec un jeune enfant ? Sept jours sur sept, soir compris : 07 68 07 72 19.',
      ],
    },
    barometre: 'Ponte, durée du cycle, taille du saut : les mesures proviennent des documents cités au bas de la page, le nombre de ménages de l’Insee. Elles décrivent l’insecte et l’arrondissement, pas le nombre de foyers touchés. Envie d’en savoir plus sur l’animal ? Voyez [les puces, tout savoir](/blog/puces-tout-savoir).',
    interventionNote: 'Pour comprendre pourquoi les jours comptent, notre article sur [le cycle de vie de la puce](/blog/cycle-de-vie-puce) suit l’insecte de l’œuf à l’adulte. La page [traitement contre les puces](/services/puces) présente la méthode dans son ensemble.',
    methodes: {
      titre: 'Élimination des puces à Paris 12e : la bonne arme pour chaque recoin de la maison',
      intro: 'Tapis berbère, lit superposé, panier, coffre à jouets : une famille multiplie les supports. Nous combinons les moyens suivants, en écartant ceux qui n’ont pas d’intérêt chez vous.',
      items: [
        { t: 'Sols et tapis : le duo professionnel', x: 'Un insecticide pour les puces présentes, un régulateur pour celles à venir. L’application se fait famille sortie, animaux compris, du fond de l’appartement vers la porte d’entrée.' },
        { t: 'Canapé et lits : la vapeur sèche', x: 'La tête de l’appareil suit lentement les coutures et les passepoils. Peu d’eau, une forte chaleur, et un couchage que l’on peut refaire une fois le tissu refroidi et sec.' },
        { t: 'Chambres d’enfants : vider puis laver', x: 'Caisses fermées pour les jouets, machine à 60 °C pour ce qui la supporte. Plus le sol est libre, plus le traitement est régulier et moins il faut revenir sur un angle oublié.' },
        { t: 'Partout : l’aspirateur quotidien', x: 'Sur une moquette, il emporte neuf œufs sur dix, mais laisse derrière lui l’essentiel des larves. Confiez cette tâche à la même personne pendant deux semaines, pour qu’aucune pièce ne soit sautée.' },
        { t: 'L’animal : chez son vétérinaire', x: 'Aucun de nos produits ne se pose sur un pelage. Le praticien choisit selon l’âge, le poids et l’espèce. Nous avons seulement besoin de la date de ce soin pour fixer la nôtre.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi des familles du 12e peuvent nous confier un traitement anti-puces',
      items: [
        { t: 'Nous partons du bois', x: 'Saint-Maurice touche le bois de Vincennes, comme vous. Le trajet est court et l’environnement familier.' },
        { t: 'Nous parlons aux parents', x: 'Heures d’absence, jouets, biberons, linge : les consignes sont données avant la visite, pas sur le pas de la porte.' },
        { t: 'Nous respectons la place du vétérinaire', x: 'Pas de conseil de médicament ni de dose. Chacun son métier, au service du même animal.' },
        { t: 'Nous avons le Certibiocide', x: 'Ce certificat encadre l’usage professionnel des biocides. Les questions sur le produit appliqué sont les bienvenues.' },
        { t: 'Nous annonçons un prix écrit', x: 'Le devis gratuit précise les pièces traitées. Vous décidez en connaissant la dépense.' },
        { t: 'Nous restons joignables', x: 'Pendant un an, la garantie vous donne un interlocuteur si les puces réapparaissent.' },
      ],
    },
    attente: {
      titre: 'La veille du traitement : une liste à afficher sur le réfrigérateur',
      faire: [
        '**Le chien et le chat** : rendez-vous confirmé chez le vétérinaire, garde organisée pour la journée.',
        '**Les chambres** : jouets en caisses, dessous de lits dégagés, rideaux relevés.',
        '**Le linge** : draps, plaids, coussins et tapis de bain lavés à 60 °C, puis rangés à l’abri.',
        '**Les sols** : aspirateur dans toutes les pièces, canapé compris, sac emporté dehors.',
        '**Le parcours** : un croquis des endroits où dort l’animal, à remettre au technicien.',
      ],
      eviter: [
        '**Confier** à une amie un chien non soigné : ses puces changeraient simplement d’adresse.',
        '**Secouer** les couvertures par la fenêtre, au-dessus du balcon des voisins.',
        '**Improviser** un mélange maison ou un produit du commerce avant notre visite.',
        '**Garder** le coussin de jardin ou la couverture de voiture hors de la liste.',
        '**Oublier** le hamster, l’aquarium et les gamelles, à protéger ou à déplacer.',
      ],
      note: 'Pas d’animal à la maison ? Avant de tout déplacer, parcourez [les origines possibles des puces sans animal](/blog/puces-maison-sans-animal).',
    },
    tarifsIntro: 'Un trois-pièces avec un chien ne se chiffre pas comme une maison avec terrasse. Le nombre de couchages, les tapis, les chambres et la cave sont passés en revue au téléphone. Vous recevez un devis gratuit avant de vous engager.',
    garantie: {
      titre: 'Le chien repart en balade : la garantie, le bois et le risque de retour',
      paras: [
        'Une fois l’appartement traité, la vie reprend, et les promenades aussi. C’est très bien ainsi. Pendant les premières semaines, distinguez deux choses : les puces tardives, sorties de vieux cocons, et une nouvelle arrivée sur un animal dont la protection aurait pris fin. Le peigne fin vous renseigne en deux minutes. S’il est propre et que quelques adultes traînent dans le salon, patientez en aspirant.',
        'Si les puces restent présentes, la **garantie d’un an** nous ramène chez vous pour comprendre et, au besoin, traiter de nouveau. Nous reprenons le croquis, la date du soin et la liste des visiteurs à quatre pattes. Un foyer oublié, comme le panier laissé chez les grands-parents, explique parfois tout. Dites-nous ce qui a changé depuis notre passage, même un détail.',
      ],
    },
    pros: {
      titre: 'Hôtels, résidences et bureaux à Paris 12e : une désinsectisation à vos horaires',
      intro: 'Avec 77 hôtels recensés par l’Insee, deux gares et des résidences familiales, l’arrondissement accueille des voyageurs toute l’année. Pour un établissement, le prix est établi sur devis.',
      items: [
        { t: 'Hôtels qui acceptent les chiens', x: 'Réservez-leur quelques chambres au sol facile à nettoyer, avec un couchage lavable. En cas de signalement, la chambre est fermée puis inspectée, couloir compris.' },
        { t: 'Bureaux où le chien est admis', x: 'Tapis, assises de l’accueil, coin où l’animal dort sous la table : nous définissons avec vous les surfaces à traiter une fois les équipes parties.' },
        { t: 'Gestionnaires de résidences', x: 'Quand plusieurs logements se plaignent, nous cherchons un point commun : cave, local, animal nourri dans une partie commune. Le traitement porte ensuite sur ce lien.' },
        { t: 'Foyers et Ehpad', x: 'Un chien de visite ou un résident accompagné de son chat demandent une organisation particulière. L’équipe soignante nous indique les horaires et les chambres à éviter.' },
      ],
    },
    prevention: {
      titre: 'Garder le chien, les balades et le tapis : la prévention en cinq rendez-vous',
      items: [
        { t: 'Au pied de l’immeuble', x: 'Un brossage de deux minutes avant de monter, par temps sec, au-dessus du caniveau et non du paillasson commun.' },
        { t: 'Le dimanche soir', x: 'Peigne fin, papier blanc, un peu d’eau. Ce contrôle régulier repère le problème quand il tient encore dans la main.' },
        { t: 'Chaque semaine', x: 'La couverture du panier et la serviette de l’entrée passent à 60 °C. Ayez-en deux de chaque, l’une sert pendant que l’autre sèche.' },
        { t: 'Chaque mois', x: 'Vérifiez le calendrier de l’antiparasitaire et notez la prochaine échéance indiquée par le vétérinaire sur l’agenda familial.' },
        { t: 'Avant l’été', x: 'Aspirez la voiture, lavez les plaids de pique-nique et inspectez l’abri ou la cave où dormait le matériel depuis un an.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris 12e (75012) : un bébé piqué, un chien qui n’en peut plus',
      paras: [
        'Certaines soirées sont plus longues que d’autres. Si votre enfant se gratte et que vous voyez des insectes sauter sur son tapis, appelez le **07 68 07 72 19** ou envoyez une vidéo sur WhatsApp. Nous répondons à cette **urgence** sept jours sur sept, week-end compris, et nous préparons la venue de l’**exterminateur** avec vous.',
        'Pour la nuit, installez l’enfant dans un lit éloigné du mur, avec des draps propres qui ne traînent pas au sol. L’animal dort dans une pièce facile à aspirer. Une peau très gonflée, de la fièvre ou un bouton infecté relèvent du médecin ou du pharmacien, un chien abattu ou qui ne mange plus, d’un vétérinaire de garde.',
      ],
    },
    mairieNote: 'Le bois de Vincennes et les squares du 12e relèvent de la Ville de Paris : un problème constaté sur place se signale avec l’application DansMaRue. Votre logement, votre cave et votre cour restent du domaine privé ; l’occupant, le bailleur ou le syndic y organisent le traitement.',
  },
}

export default fiche
