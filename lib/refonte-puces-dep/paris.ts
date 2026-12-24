// Puces à Paris (75) : page département écrite le 24/12/2026. Fil conducteur : du studio à l’immeuble. On compare les arrondissements
// selon la taille, l’âge et l’occupation des logements, pour que chacun trouve son cas, puis la page de son arrondissement.
// Faits : Insee, dossiers complets de Paris et des 20 arrondissements (RP 2023, hôtels au 1er janvier 2026) ; données sur les puces : lib/refonte-puces-commun.ts.
// L’Insee mesure des logements et des ménages, jamais des puces ni des animaux.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('75', 'Paris')
const INSEE_16 = { label: 'Insee, dossier complet, Paris 16e Arrondissement (75116) : résidences principales selon le nombre de pièces, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75116' }
const INSEE_ARR = { label: 'Insee, dossiers complets des arrondissements de Paris comparés ici : pièces, périodes d’achèvement, emménagements, statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Une pièce sous les toits, un cinq-pièces en enfilade, une tour de vingt étages, un pied-à-terre fermé depuis l’automne : à Paris, la même puce pose quatre problèmes différents. Dites-nous la taille, l’âge et l’histoire de votre logement. Vous trouverez ici votre cas, puis la page de votre arrondissement.',
  societe: {
    titre: 'Société de désinsectisation à Paris (75) : trois questions sur votre logement avant de parler de puces',
    paras: [
      'Combien de pièces ? De quelle époque ? Qui y vit, et depuis quand ? Notre **société de désinsectisation** commence par là, parce que ces réponses changent le travail. Paris compte **1 402 024 logements** pour 2 103 778 habitants (Insee, 2023). Presque tous sont des appartements, mais un studio du 5e, un trois-pièces HLM du 19e et un grand salon du 16e n’ont en commun que le code du département.',
      'La puce, elle, ne varie pas. Dans un foyer infesté, environ **95 %** de la population vit dans l’habitat, sous forme d’œufs, de larves et de cocons ; 5 % seulement se trouvent sur l’animal. Le **traitement** du chat ou du chien appartient donc au vétérinaire, et celui des sols et des textiles nous revient. Oublier l’une des deux moitiés, c’est donner à l’autre le temps de tout recommencer.',
      'Nos techniciens, titulaires du **Certibiocide**, partent de Saint-Maurice, commune voisine du 12e arrondissement. Ils se déplacent tous les jours, soirs et week-ends compris. Si vous n’êtes pas certain d’avoir affaire à des puces, voyez aussi nos pages parisiennes sur les [punaises de lit](/punaises-de-lit/paris) et les [cafards](/cafards/paris), ou [tous nos services dans la capitale](/zones/paris).',
    ],
  },
  chiffres: [
    { valeur: '54,3 %', texte: 'des résidences principales parisiennes n’ont qu’une ou deux pièces. Dans un si petit espace, le couchage du chat, le tapis et le lit appartiennent au même périmètre de traitement.', source: INSEE },
    { valeur: '16 944 et 16 935', texte: 'dans le 16e, il y a pratiquement le même nombre de logements d’une seule pièce (16 944) que de logements de cinq pièces ou plus (16 935). Un arrondissement ne suffit donc pas à décrire un cas.', source: INSEE_16 },
    { valeur: '19,6 % / 11,4 %', texte: 'des ménages ont emménagé depuis moins de deux ans : 19,6 % dans le 2e, 11,4 % dans le 19e. D’un côté, on pense à l’occupant précédent ; de l’autre, on interroge d’abord la vie actuelle du foyer.', source: INSEE_ARR },
    { valeur: '138 426', texte: 'résidences secondaires et logements occasionnels à Paris, auxquels s’ajoutent 139 075 logements vacants. Un appartement fermé n’est pas un appartement débarrassé : des cocons peuvent y attendre un retour.', source: INSEE },
  ],
  quartiers: {
    titre: 'Puces à Paris : repérez votre cas parmi sept façons d’habiter, puis ouvrez la page de votre arrondissement',
    intro: 'Nous avons réuni les vingt arrondissements selon ce que leurs logements ont de plus marqué dans les chiffres de l’Insee : surface, date de construction, durée d’occupation, statut. Ce tri ne désigne aucun secteur comme infesté, car personne ne compte les puces. Il vous aide à savoir quoi vérifier. Si le cas voisin ressemble davantage à votre appartement, suivez-le.',
    zones: [
      {
        nom: '1er, 2e, 3e, 4e et 5e : une seule pièce pour tout le monde',
        texte: 'Dans le 5e, **29,1 %** des résidences principales ne comptent qu’une pièce ; la proportion atteint 28,6 % dans le 3e, 27,9 % dans le 2e et 27,1 % dans le 4e. On y mange, on y dort et le chat y vit à un mètre du lit. L’avantage : il n’y a pas de pièce oubliée. L’inconvénient : aucune ne peut servir de refuge pour les affaires. Le traitement demande donc de libérer le sol par moitiés, avec de grands sacs fermés. La page [puces à Paris 5e](/puces/paris-5) est la plus utile pour ce type de logement, surtout si des tomettes ou un vieux plancher s’en mêlent.',
        photo: photoVille('paris-5', 'contrescarpe-fontaine.jpg', 'La fontaine à vasque de la place de la Contrescarpe, ses jets d’eau, ses pavés et une jardinière en osier tressé', 'La **place de la Contrescarpe**, dans le 5e, l’arrondissement qui possède la plus forte part de logements d’une pièce. Moins de surface à traiter, mais tout à déplacer.', 'Florian Pépellin', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_et_fontaine_de_la_Contrescarpe_%C3%A0_Paris_(septembre_2023).JPG'),
      },
      {
        nom: '11e et 18e : le petit logement, la cour et la porte ouverte',
        texte: 'Ces deux arrondissements ont des profils proches : 2,4 pièces en moyenne par résidence principale dans le 11e, **2,3 dans le 18e**, et environ un tiers de constructions antérieures à 1919. Mais la question n’est pas la même. Pour un petit intérieur loué, avec un plancher ancien et un bail récent, lisez [puces à Paris 11e](/puces/paris-11). Si votre immeuble partage une cour, un escalier ou un chat dont personne ne sait à qui il est, la page [puces à Paris 18e](/puces/paris-18) aborde ce que les voisins doivent décider ensemble. Dans les deux cas, on commence par chercher où dort l’animal.',
        photo: photoVille('paris-11', 'cour-etoile-or.jpg', 'Les façades, les verrières d’ateliers et les arbres de la cour de l’Étoile-d’Or à Paris', 'La **cour de l’Étoile-d’Or**, dans le 11e : logements et verrières donnent sur les mêmes pavés. Qui traverse la cour, et qui y dort ? Voilà la première question.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_de_l%27%C3%A9toile_d%27or_au_fond.jpg'),
      },
      {
        nom: '9e, 10e et 17e : l’appartement qui vient de changer de mains',
        texte: 'Ici, les clés tournent plus vite que la moyenne : **18,1 %** des ménages du 9e, 17,0 % de ceux du 10e et 16,7 % de ceux du 17e sont arrivés depuis moins de deux ans, contre 15,2 % dans l’ensemble de Paris. Quand les piqûres débutent dès les premières nuits, deux pistes dominent : l’ancien occupant et les meubles que l’on vient de faire entrer. Pour la seconde, voyez [puces à Paris 10e](/puces/paris-10), consacrée aux objets et aux textiles d’occasion. Pour remonter à l’origine par questions successives, préférez [puces à Paris 17e](/puces/paris-17), qui suit le fil d’un appel.',
        photo: photoVille('paris-17', 'avenue-des-ternes.jpg', 'Une avenue plantée d’arbres, bordée d’immeubles en pierre à balcons, dans le quartier des Ternes', 'L’**avenue des Ternes**, dans le 17e. Derrière une façade identique, un bail de six mois et une vie de trente ans ne racontent pas la même arrivée de puces.', 'Thomas Sauzedde', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Avenue_des_Ternes,_Paris_August_2011.jpg'),
      },
      {
        nom: '6e, 7e, 8e et 16e : la grande surface et les volets clos',
        texte: 'Cinq pièces ou davantage : c’est le cas de **25,0 %** des résidences principales du 8e, de 21,7 % dans le 7e, de 21,0 % dans le 16e et de 17,3 % dans le 6e, quand la moyenne parisienne s’arrête à 9,2 %. Une chambre d’amis peut y rester fermée des semaines avec un tapis contaminé sans que personne le remarque. S’ajoutent les appartements peu occupés : le 16e réunit 12 372 résidences secondaires ou occasionnelles. Tapis de valeur, rideaux au sol, sièges garnis réclament des précautions particulières, détaillées dans [puces à Paris 16e](/puces/paris-16).',
        photo: photoVille('paris-16', 'avenue-foch.jpg', 'Une contre-allée et ses pelouses devant une rangée d’immeubles en pierre de taille', 'Une contre-allée de l’**avenue Foch**, dans le 16e. Plus l’appartement est vaste, plus il est utile de dessiner les trajets de l’animal avant notre visite.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Foch,_Paris_16e_7.jpg'),
      },
      {
        nom: '15e : l’arrondissement le plus peuplé, donc la question des voisins',
        texte: 'Avec 229 713 habitants et 152 709 logements, dont 97,8 % d’appartements, le 15e est l’endroit idéal pour parler de copropriété. Toutes les époques y cohabitent, et 14 415 logements y sont vacants. Quand deux paliers se plaignent le même mois, faut-il y voir une coïncidence, un animal commun, un logement vide au milieu ? La page [puces à Paris 15e](/puces/paris-15) examine l’immeuble niveau par niveau et précise ce que l’on demande au gardien, au syndic et à l’occupant. Elle convient aussi à une grande copropriété du 13e ou du 17e.',
        photo: photoVille('paris-15', 'jardin-atlantique.jpg', 'La pelouse, les passerelles métalliques et un arbre aux couleurs d’automne du jardin Atlantique, entre des immeubles vitrés', 'Le **jardin Atlantique**, dans le 15e, encadré d’immeubles. Quand un bâtiment réunit des dizaines de foyers, une information bien transmise vaut un coup d’aspirateur.', 'jean-louis Zimmermann', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Atlantique,_Paris_Montparnasse,_October_2010_001.jpg'),
      },
      {
        nom: '13e, 19e et 20e : la résidence où l’on reste',
        texte: 'Un tiers environ des résidences principales y sont des HLM loués vides (33,2 % dans le 13e, 32,9 % dans le 19e, 31,7 % dans le 20e), et près d’un ménage sur deux habite là depuis dix ans au moins. L’ancien locataire passe donc au second plan : on regarde d’abord l’animal, une visite, un objet reçu. Chaque page a son sujet. [Paris 13e](/puces/paris-13) démonte les rumeurs d’immeuble, [Paris 19e](/puces/paris-19) organise un traitement quand plusieurs familles sont touchées, [Paris 20e](/puces/paris-20) aide à trier ce qui se lave, se garde ou se jette sans dépenser pour rien.',
        photo: photoVille('paris-13', 'choisy.jpg', 'La pelouse, une allée sablée et les tours du 13e arrondissement vues du parc de Choisy', 'Les tours du 13e depuis le **parc de Choisy**. La hauteur d’un étage ne protège pas des puces : elles prennent l’ascenseur avec le chien.', 'Karlunun', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_13_Parc_de_Choisy_300_IMG_20221024_1040.jpg'),
      },
      {
        nom: '12e et 14e : l’animal qui sort, l’animal qui ne sort jamais',
        texte: 'Ces deux arrondissements se ressemblent sur le papier, avec 2,6 pièces en moyenne et des immeubles répartis entre quatre générations. Leurs pages, elles, se complètent. Vous promenez un chien près du bois de Vincennes ou sur la coulée verte ? [Puces à Paris 12e](/puces/paris-12) suit l’insecte de la laisse au salon. Votre chat observe le monde depuis la fenêtre et se gratte quand même ? [Puces à Paris 14e](/puces/paris-14) explique comment un animal d’intérieur peut être touché. Où que vous viviez, choisissez entre les deux selon les habitudes de votre compagnon.',
        photo: photoVille('paris-12', 'coulee-verte.jpg', 'Les escaliers et les massifs plantés de la coulée verte dans le 12e arrondissement', 'Les escaliers de la **coulée verte**, dans le 12e. Après une sortie entre des massifs, un coup de peigne sur le pelage renseigne mieux qu’une supposition.', 'Smiley.toerist', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coul%C3%A9e_verte_Ren%C3%A9-Dumont_2023_6.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Que voit-on, et où ? Quatre signes de puces selon la surface de votre appartement parisien',
    intro: 'Un même indice n’a pas le même poids dans douze mètres carrés et dans cent quarante. Dans un studio, il confirme ; dans un grand appartement, il localise. Notez toujours la pièce avec la photo.',
    items: [
      {
        nom: 'L’adulte : il désigne la pièce à regarder en premier',
        texte: 'Un point brun foncé de **1 à 3 mm**, aplati sur les côtés, sans ailes, qui disparaît d’un bond : c’est la seule forme que l’on remarque sans chercher. Plus de 90 % des puces trouvées sur les chiens et les chats sont des **puces du chat**. Marchez en chaussettes claires dans chaque pièce, une minute par pièce, et inscrivez le résultat. Un grand logement livre ainsi une carte ; un studio, une certitude.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** adulte. À Paris comme ailleurs, c’est elle que l’on trouve en premier lieu sur les chiens et les chats.' },
      },
      {
        nom: 'La larve : elle fuit la lumière du balcon',
        texte: 'Blanchâtre, sans pattes, elle vit cachée dans la poussière d’une fente, sous un tapis ou au fond d’une moquette. Les larves forment à peu près **35 %** d’une population de puces, les œufs la moitié. L’aspirateur atteint mal les larves : il en retire **15 à 27 %** dans une moquette, contre environ 90 % des œufs. Un sol qui paraît propre peut donc en abriter, d’où l’intérêt d’un régulateur de croissance.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce**, agrandie. Dans un petit logement, cherchez-la là où le balai s’arrête : sous le clic-clac, derrière la bibliothèque.' },
      },
      {
        nom: 'Le cocon : la mémoire d’un appartement fermé',
        texte: 'Collé de poussière, il se confond avec le décor. À l’intérieur, une puce formée peut patienter jusqu’à **12 mois** quand il fait frais. C’est lui qui explique les piqûres dans un logement inoccupé, un meublé entre deux locations ou une chambre d’amis rouverte à Noël. Les stades du développement sont décrits dans [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
        photo: { ...PH_COCONS, legende: 'Des **cocons le long d’une plinthe**. Dans un pied-à-terre parisien, cette bande étroite se contrôle avant même d’ouvrir la valise.' },
      },
      {
        nom: 'Les piqûres : un indice, jamais une preuve',
        texte: 'De petits boutons rouges groupés aux chevilles et aux mollets orientent vers la puce, dont le bond atteint 18 cm de haut. Des traces sur les bras ou le dos au réveil invitent à examiner aussi la literie. Aucun bouton ne permet de trancher seul : comparez avec notre guide [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference). En cas de réaction importante, demandez l’avis d’un médecin ou d’un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : relevez l’endroit du corps et la pièce où vous étiez assis, ces deux détails nous aident au téléphone.' },
      },
    ],
  },
  local: {
    titre: 'Taille, âge, occupation : la grille pour lire un logement parisien où des puces sont apparues',
    paras: [
      '**La taille règle la préparation.** Un studio se traite en entier, sans discussion, mais tout ce qui est au sol doit monter quelque part : lit, table, baignoire. À l’opposé, un cinq-pièces offre de la place et pose un problème d’attention, car on oublie la lingerie, le dressing ou la chambre du fils parti étudier. Paris compte 261 901 résidences principales d’une pièce et 103 533 de cinq pièces ou plus. Aux premières, nous demandons de trier ; aux secondes, d’ouvrir toutes les portes et de dire honnêtement lesquelles l’animal pousse.',
      '**L’âge renseigne sur les cachettes, pas sur la propreté.** Près de la moitié des résidences principales (**48,8 %**) ont été achevées avant 1946. Là où subsistent des lames disjointes, des carreaux descellés ou un seuil creusé, une larve trouve de l’ombre et de la poussière. Dans un immeuble de 1975 ou de 2010, un sol continu lui en laisse moins, mais une moquette ou un tapis compense largement. Regardez donc votre sol tel qu’il est aujourd’hui : une rénovation a pu remplacer un parquet ancien, et un logement neuf recevoir un tapis de famille.',
      '**L’occupation donne la chronologie.** Vous êtes là depuis trois mois : cherchez ce qui était présent avant vous ou ce que vous avez apporté. Depuis quinze ans : demandez-vous ce qui a changé récemment, un chaton, un invité à quatre pattes, une souris. Vous n’êtes là que par périodes : la date de votre retour compte plus que celle de votre départ. Ces trois histoires conduisent à des recherches différentes, même entre voisins de palier dont les appartements ont exactement le même plan.',
      '**Reste le périmètre.** Du studio à l’immeuble, il ne s’élargit pas d’un coup : un logement, puis ceux qu’un lien relie au premier, puis une cave ou un local si un animal ou des rongeurs y séjournent. Nous ne partons pas du principe que toute la cage d’escalier est concernée, et nous ne pouvons entrer chez un voisin sans son accord. À vous de croiser les informations avec lui, simplement : une date, une pièce, un animal. Si rien ne correspond, le dossier reste à votre étage.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris (75) : quatre étapes, ajustées à la taille du logement',
    etapes: [
      { t: 'Vous nous décrivez le logement', x: 'Nombre de pièces, étage, type de sol, date d’emménagement, animal ou non : un message au **07 68 07 72 19** suffit, avec une ou deux photos par WhatsApp. Le devis est gratuit et le **traitement** commence **dès 120 € TTC pour un appartement**. Maison, commerce ou parties communes : sur devis.' },
      { t: 'Nous cherchons où la population s’est installée', x: 'Sur place, le technicien examine le couchage de l’animal, les fentes du parquet, les plinthes, les tapis, les canapés, et la cave si elle est en cause. Il recoupe avec votre historique : vacances, ancien occupant, meuble d’occasion, présence de rongeurs.' },
      { t: 'Nous traitons les sols et les textiles', x: 'Un insecticide professionnel avec régulateur de croissance est appliqué sur les sols et les textiles concernés. La vapeur sèche complète le travail sur un canapé, un matelas ou un tapis qui la supporte. Pendant ce temps, l’animal est soigné par son vétérinaire, à la même période.' },
      { t: 'Vous prenez le relais avec l’aspirateur', x: 'Des adultes continuent de sortir des cocons pendant environ deux semaines. Aspirez chaque jour ou un jour sur deux et jetez le sac dehors. Un second passage est décidé si besoin, et une **attestation** peut être remise à votre bailleur ou à votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris (75) : cinq cas types, du plus petit logement au bâtiment entier',
    cas: [
      { t: 'Cas type n° 1 : dix-huit mètres carrés et un chaton', x: 'Tout se trouve dans la même pièce, y compris la litière et le bureau. On ne se demande pas quelle zone traiter, mais dans quel ordre la vider. Le linge part à 60 °C, les livres montent sur la table, le lit se soulève. Le vétérinaire voit le chaton la même semaine.' },
      { t: 'Cas type n° 2 : le trois-pièces d’un couple installé depuis longtemps', x: 'Aucun déménagement, aucun voyage. En reprenant l’agenda, on retrouve le chien d’amis hébergé un long week-end sur le tapis du salon. L’inspection part de ce tapis et s’étend aux pièces que l’invité a visitées. Les amis sont prévenus, eux aussi.' },
      { t: 'Cas type n° 3 : l’appartement familial où l’on n’occupe que trois pièces sur six', x: 'Les piqûres se concentrent dans une chambre d’amis rarement ouverte. Le chat s’y réfugie l’après-midi, porte entrebâillée, ce que tout le monde ignorait. Le traitement couvre les lieux où il passe, et non la seule chambre où l’on se gratte.' },
      { t: 'Cas type n° 4 : le meublé remis en location', x: 'Le nouvel occupant se plaint dès le deuxième soir. Le logement est resté vide l’hiver, moquette comprise. Le propriétaire fait intervenir avant de changer le moindre meuble, ce qui lui évite de contaminer des achats neufs, et conserve l’attestation avec le dossier du bail.' },
      { t: 'Cas type n° 5 : trois signalements dans la même cage d’escalier', x: 'Le syndic nous appelle avec une liste d’étages. Avant de parler produits, on cherche le point commun : un chat qui circule, une cave où dorment des textiles, des [rongeurs](/deratisation/paris). Deux foyers partagent un animal ; le troisième, au retour d’un gîte, n’a aucun rapport.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, propriétaire ou syndic : à qui revient le traitement des puces dans un logement parisien ?',
    paras: [
      'À Paris, **61,9 %** des résidences principales sont occupées par des locataires et 33,2 % par leur propriétaire. Pour les premiers, la loi du 6 juillet 1989 prévoit la remise d’un logement décent, exempt de toute infestation d’espèces nuisibles et parasites. Si les puces étaient présentes à l’entrée dans les lieux, signalez-le au bailleur par un écrit daté, photos à l’appui. Plus le message part tôt, plus la chronologie est facile à établir.',
      'Quand l’infestation suit l’arrivée de votre propre animal, il paraît difficile de l’attribuer au logement, et la discussion prend un autre tour. Entre ces deux situations, il existe des cas incertains : colocation, sous-location, bail repris, ancien occupant introuvable. L’**ADIL** de Paris renseigne gratuitement sur les droits de chacun, et un conciliateur de justice peut aider en cas de désaccord.',
      'Dans les parties communes, l’interlocuteur est le **syndic**, ou le bailleur s’il possède l’immeuble entier. Service-public.fr range la désinsectisation de ces parties parmi les charges récupérables auprès des locataires. Un appartement vide relève de son propriétaire, à qui il faut écrire si des indices sérieux y conduisent. Notre article [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) reprend ces situations une à une.',
    ],
  },
  faq: [
    { q: 'Intervenez-vous contre les puces dans tous les arrondissements de Paris ?', a: 'Oui, dans les vingt, tous les jours de la semaine, y compris le soir et le week-end. Notre base se trouve à Saint-Maurice, au bord du 12e. Le créneau dépend du planning au moment de votre appel : donnez-nous d’emblée l’adresse, l’étage et vos disponibilités.' },
    { q: 'Quels arrondissements comptent le plus de puces ?', a: 'Aucun classement sérieux n’existe à notre connaissance. L’Insee décrit les logements et leurs habitants, pas les insectes. Méfiez-vous donc d’une carte qui colorerait un quartier en rouge. Un appartement est concerné quand un animal, un textile ou un rongeur y a introduit des puces, quel que soit le prix du mètre carré.' },
    { q: 'J’habite le 9e, dans un deux-pièces loué depuis peu : quel cas me ressemble ?', a: 'Celui du logement qui change de mains. Vérifiez si les piqûres ont commencé dès les premiers jours et si un animal vivait là avant vous. La page [Paris 10e](/puces/paris-10) vous aidera pour les meubles récupérés, celle du [17e](/puces/paris-17) pour retrouver l’origine question par question.' },
    { q: 'Un studio est-il plus simple à débarrasser des puces qu’un grand appartement ?', a: 'Oui pour le périmètre, non pour la préparation. La surface est réduite et aucune pièce n’échappe à l’inspection, mais il faut déplacer chaque objet posé au sol dans un espace déjà plein. Dans un grand logement, la difficulté s’inverse : tout se range aisément, encore faut-il ne pas négliger une pièce.' },
    { q: 'Le tarif change-t-il entre un arrondissement central et un arrondissement périphérique ?', a: 'Notre prix de départ est identique : **dès 120 € TTC** pour un appartement. La surface, l’encombrement et la nature des textiles peuvent faire évoluer le devis, qui est gratuit. Une maison, un commerce ou des parties communes se chiffrent sur devis. Tout est expliqué sur la page [tarifs puces](/tarifs/puces).' },
    { q: 'Un seul appartement est touché : faut-il traiter l’immeuble ?', a: 'Pas par principe. Une puce adulte cherche à rester près de son hôte, elle ne colonise pas les étages au hasard. On élargit seulement si un lien existe : même animal, meuble échangé, cave commune, rongeurs. Prévenez malgré tout vos voisins directs, en une phrase, pour qu’ils regardent chez eux.' },
    { q: 'Mon chat vit une semaine sur deux chez mon ancien conjoint, dans un autre arrondissement : que faire ?', a: 'Traitez la situation comme un seul foyer à deux adresses. Le vétérinaire suit l’animal ; chaque logement est inspecté et, si des puces y sont trouvées, traité à une date proche. Sinon, le chat ramène chaque semaine ce que l’autre appartement a gardé. Un panier lavable de chaque côté simplifie aussi les choses.' },
    { q: 'Je déménage d’un arrondissement à l’autre avec un animal : comment ne pas emporter les puces ?', a: 'Commencez avant les cartons. Consultez le vétérinaire, lavez les couchages à 60 °C, aspirez le canapé et l’envers des tapis, puis emballez-les. Si une infestation est en cours, faites traiter le logement de départ sans tarder et parlez-nous du mobilier. Arrivez avec un couchage propre et un aspirateur accessible dès le premier soir.' },
    { q: 'Peut-on attraper des puces dans le métro parisien ?', a: 'C’est une explication peu probable. Une puce adulte vit sur son hôte et n’a pas intérêt à s’en séparer pour attendre sur une banquette. Un contact avec un animal porteur, une soirée sur un canapé où dort un chat ou un textile récupéré constituent des pistes bien plus solides.' },
    { q: 'L’immeuble haussmannien est-il plus difficile à traiter qu’une résidence récente ?', a: 'Il peut demander plus de minutie, en raison des lames de parquet, des moulures basses et des seuils. Une résidence récente entièrement moquettée peut néanmoins poser davantage de problèmes. Ce qui décide, c’est le revêtement actuel et l’endroit où dort l’animal, pas la date gravée au-dessus de la porte.' },
    { q: 'Dois-je faire reboucher les fentes de mon parquet avant le traitement ?', a: 'Non, pas avant. Vous risqueriez d’enfermer de la poussière et des cocons, et de rendre les rainures inaccessibles. Aspirez-les avec un embout plat, laissez-nous traiter, puis réfléchissez à la rénovation une fois le problème terminé. Un parquet réparé retiendra moins de poussière par la suite, c’est un bon projet pour après.' },
    { q: 'Nous rentrons d’un an à l’étranger dans notre appartement parisien : y a-t-il un risque ?', a: 'Oui, si un animal y vivait ou si un occupant de passage en avait un. Une puce formée peut attendre jusqu’à douze mois dans son cocon par temps frais. Entrez d’abord seul, en chaussettes claires, faites le tour des tapis et des plinthes, puis aspirez. Le dossier [puces et logement vide](/blog/puces-retour-de-vacances-logement-vide) détaille ce retour.' },
    { q: 'Un voyageur a été piqué dans mon meublé de courte durée : par quoi commencer ?', a: 'Par des photos et par la liste des derniers séjours avec animal. Ne relouez pas avant d’avoir identifié l’insecte, car une [punaise de lit](/punaises-de-lit/paris) appelle un autre traitement. Laissez la literie et les tapis en place jusqu’à l’inspection : les déplacer d’un logement à l’autre propagerait ce que l’on cherche à contenir.' },
    { q: 'Je gère des logements dans plusieurs arrondissements : comment vous transmettre les demandes ?', a: 'Envoyez une liste simple : adresse, étage, nombre de pièces, occupé ou vide, animal connu, téléphone de la personne qui ouvrira. Nous établissons un devis à partir de ces éléments. Après un traitement, l’attestation permet de rattacher l’intervention au bon logement, ce qui vous évite de confondre deux dossiers.' },
    { q: 'Traitez-vous les péniches habitées sur la Seine et les canaux ?', a: 'Oui, les péniches qui servent de logement font partie de nos interventions, sur devis. Signalez-nous la ventilation, les textiles des couchages, les fonds de cale accessibles et la présence d’un chien ou d’un chat à bord. Précisez aussi le point d’amarrage et la manière d’embarquer avec du matériel.' },
    { q: 'Que doit faire le gardien quand un premier locataire lui parle de puces ?', a: 'Noter la date, l’étage et la présence éventuelle d’un animal, puis transmettre au syndic ou au bailleur, sans afficher le nom de la personne. Il peut vérifier qu’aucun animal ne dort dans les locaux communs et qu’aucun textile ne traîne au sous-sol. Pulvériser un produit dans l’escalier n’apporterait rien.' },
    { q: 'Mon chien m’accompagne au bureau : faut-il prévenir mes collègues ?', a: 'Oui, si votre logement ou votre chien est touché. Demandez au vétérinaire quand il peut revenir sans inconvénient. Au bureau, regardez la moquette autour de son tapis et le fauteuil qu’il préfère. L’entreprise peut nous solliciter pour une inspection, sur devis, avec un véhicule discret si elle le souhaite.' },
    { q: 'Pourquoi ne pas utiliser un fumigène dans un petit appartement ?', a: 'Parce que l’université du Kentucky ne recommande pas les fumigènes contre les puces. Dans un studio, l’idée paraît tentante, mais le problème se situe au ras du sol, dans la poussière des fentes et sous les meubles. L’argent est mieux employé dans un **traitement** ciblé, avec régulateur de croissance, et dans le soin de l’animal.' },
    { q: 'Je suis piqué sans avoir d’animal : vers quelle page aller ?', a: 'Commencez par l’article [des puces sans animal à la maison](/blog/puces-maison-sans-animal), puis revenez à votre durée d’occupation. Installé depuis peu, pensez au précédent habitant et aux objets. Installé de longue date, cherchez un animal de passage ou des [souris](/souris/paris) : les rongeurs peuvent eux aussi apporter des puces.' },
    { q: 'Au bout de combien de temps saurai-je si le traitement a fonctionné ?', a: 'Observez la tendance semaine après semaine. Voir encore quelques puces au début est normal, puisque des cocons continuent de s’ouvrir. Si l’activité persiste au-delà de **quatre semaines**, un nouveau traitement peut être nécessaire : appelez-nous avec vos dates d’aspiration et les pièces concernées.' },
    { q: 'J’habite de l’autre côté du périphérique : quelle page consulter ?', a: 'Celle de votre département : [Hauts-de-Seine](/puces/hauts-de-seine), [Seine-Saint-Denis](/puces/seine-saint-denis) ou [Val-de-Marne](/puces/val-de-marne) pour les communes qui touchent Paris. Plus loin, voyez l’[Essonne](/puces/essonne), les [Yvelines](/puces/yvelines), le [Val-d’Oise](/puces/val-d-oise) et la [Seine-et-Marne](/puces/seine-et-marne).' },
  ],
  faqComplete: true,
  sources: [INSEE, INSEE_16, INSEE_ARR, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris (75) : sept réponses courtes pour situer votre cas',
      points: [
        '**Studio** : tout le logement est concerné, préparez de grands sacs et libérez le sol.',
        '**Grand appartement** : ouvrez chaque pièce, même celle où personne ne va.',
        '**Arrivée récente** : interrogez l’ancien occupant et vos meubles d’occasion.',
        '**Longue présence** : cherchez ce qui a changé, un animal, une visite, une souris.',
        '**Logement fermé** : les cocons peuvent y attendre jusqu’à un an au frais.',
        '**Prix** : dès 120 € TTC en appartement, devis gratuit sur photo ou au 07 68 07 72 19.',
        '**Animal** : chez le vétérinaire, à la même période que le traitement du logement.',
      ],
    },
    barometre: 'Les comparaisons entre arrondissements reposent sur le recensement de l’Insee (2023) : elles parlent de pièces, de dates et de baux, jamais d’insectes. Les durées et les proportions relatives aux puces viennent d’universités américaines et de synthèses encyclopédiques, toutes citées en bas de page.',
    interventionNote: 'Vous préférez comprendre la méthode avant d’appeler ? La page [service puces](/services/puces) présente notre façon de travailler dans toute l’Île-de-France, et l’article [tout savoir sur les puces](/blog/puces-tout-savoir) répond aux questions de fond sur l’insecte.',
    methodes: {
      titre: 'Se débarrasser des puces à Paris : cinq moyens et le type de logement où chacun compte le plus',
      intro: 'Aucun de ces moyens ne remplace les autres. Selon la surface et le revêtement, l’un prend simplement plus de place dans le traitement.',
      items: [
        { t: 'L’insecticide avec régulateur de croissance', x: 'Il est au cœur du traitement, du studio au grand appartement. Le régulateur vise le développement des jeunes stades, que l’aspirateur atteint mal. Réservé à un usage professionnel, il est appliqué par un technicien certifié.' },
        { t: 'La vapeur sèche', x: 'Précieuse quand le canapé sert aussi de lit, cas banal dans une seule pièce. Elle s’emploie sur les textiles qui supportent la chaleur ; un velours fragile ou un tapis ancien exige un avis préalable.' },
        { t: 'L’aspiration répétée', x: 'Elle retire l’essentiel des œufs d’une moquette et accompagne la sortie des derniers adultes. Dans un grand logement, répartissez les pièces sur deux jours plutôt que de bâcler l’ensemble.' },
        { t: 'Le lavage à 60 °C', x: 'Couchage de l’animal, plaids, draps qui touchent le sol. Si vous utilisez une laverie, transportez le linge dans un sac fermé et rapportez-le dans un autre, propre.' },
        { t: 'Le soin de l’animal', x: 'Il relève du vétérinaire, qui choisit le médicament et le rythme. Tous les chiens et chats du foyer sont concernés, même celui qui ne se gratte pas. Nous coordonnons les dates avec vous.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation pour un logement parisien ?',
      items: [
        { t: 'Un périmètre expliqué', x: 'Vous savez quelles pièces sont traitées et pour quelle raison. La pièce où dort le chat demande plus d’attention qu’une chambre où il n’entre jamais.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage professionnel des produits biocides. Vous pouvez demander à voir le certificat.' },
        { t: 'Une origine recherchée', x: 'Ancien occupant, objet, animal, rongeur : sans cette recherche, l’élimination risque de n’être qu’une pause.' },
        { t: 'Un devis gratuit, avant de vous engager', x: 'Quelques photos et la description du logement permettent de l’établir. Vous décidez ensuite.' },
        { t: 'Des horaires de citadins', x: 'Nous travaillons aussi le soir et le week-end, quand les occupants sont là pour ouvrir et montrer les pièces.' },
        { t: 'De la discrétion', x: 'Un véhicule banalisé est possible sur demande. Votre hall d’entrée n’a pas besoin d’être informé avant vous.' },
      ],
    },
    attente: {
      titre: 'Avant le rendez-vous à Paris : préparer deux pièces ou six, sans tout bouleverser',
      faire: [
        'Compter les **pièces où l’animal entre**, puis les photographier avec leur sol visible.',
        'Retrouver la **date d’emménagement** et celle du dernier voyage.',
        'Aspirer **partout**, puis descendre le sac aux ordures, fermé.',
        'Libérer le **dessous des lits** et des canapés, en gardant les affaires dans la même pièce.',
        'Prendre rendez-vous chez le **vétérinaire** pour tous les animaux du foyer.',
      ],
      eviter: [
        'Installer le chat dans la **seule chambre épargnée**.',
        'Stocker le tapis suspect dans la **cave ou sur le palier**.',
        'Compter sur une **bombe ou une poudre** pour régler l’affaire.',
        'Dormir **chez des amis** avec un plaid qui n’a pas été lavé.',
        'Acheter un **canapé neuf** avant la fin du traitement.',
      ],
      note: 'Un doute sur l’insecte ? L’outil [identifier un nuisible](/identifier-nuisible) aide à comparer avant de nous écrire. Une photo floue vaut mieux que pas de photo : joignez une pièce de monnaie pour l’échelle.',
    },
    tarifsIntro: 'À Paris, un appartement se traite dès 120 € TTC. Le nombre de pièces, les textiles à reprendre et l’accès comptent dans le devis, qui est gratuit. Une maison, un hôtel, un commerce ou des parties communes reçoivent un prix sur devis, établi d’après des photos ou une visite.',
    garantie: {
      titre: 'Un an de garantie sur le traitement des puces à Paris : distinguer la fin d’une histoire et le début d’une autre',
      paras: [
        'Notre traitement est garanti **un an**. Dans les premières semaines, quelques adultes tardifs ne signifient pas un échec : ils sortent de cocons formés avant notre venue. Continuez l’aspiration, notez les pièces et les dates. Passé un mois, si des puces se montrent toujours, contactez-nous pour que nous réexaminions la situation.',
        'Pour comprendre un retour, nous reposons les questions de départ. Un nouvel animal est-il arrivé ? Le chat a-t-il manqué son rendez-vous chez le vétérinaire ? Un meuble a-t-il été ajouté, une pièce rouverte ? Dans une ville où les logements et les objets circulent vite, ces réponses font la différence entre un reste de l’ancienne infestation et une arrivée récente.',
      ],
    },
    pros: {
      titre: 'Hôtels, immeubles, bureaux et foyers de Paris : traiter des puces quand les occupants se succèdent',
      intro: 'Un professionnel ne connaît pas toujours l’histoire de la pièce ni celle de l’animal qui y est passé. Il peut en revanche tenir un registre simple et isoler vite le bon espace.',
      items: [
        { t: 'Hôtels', x: 'Paris compte 1 629 hôtels et 87 546 chambres (Insee, 1er janvier 2026). Fermez la chambre signalée, laissez-y le linge en sac et indiquez-nous si un client voyageait avec un animal. La moquette, le dessous du lit et les sièges sont les premiers endroits à inspecter.' },
        { t: 'Syndics et bailleurs', x: 'Réunissez les signalements par cage d’escalier avant de nous appeler. La désinsectisation des parties communes et celle d’un logement privatif n’ont pas le même décideur : précisez laquelle vous demandez.' },
        { t: 'Bureaux, commerces et restaurants', x: 'Un tapis d’accueil, un canapé d’attente ou l’arrière-boutique où vient dormir un chat : l’intervention se cale hors de la présence du public, en soirée ou le week-end si nécessaire.' },
        { t: 'Foyers et Ehpad', x: 'Animal de compagnie d’un résident, textiles personnels, chambres occupées toute la journée : la préparation se fait avec l’équipe, chambre par chambre, en respectant le rythme des personnes.' },
      ],
    },
    prevention: {
      titre: 'Vivre à Paris sans puces : une bonne habitude par type de logement',
      items: [
        { t: 'Dans un studio', x: 'Donnez à l’animal un couchage unique et lavable. S’il dort partout, il sème partout ; s’il a sa place, vous savez quoi laver chaque semaine.' },
        { t: 'Dans un grand appartement', x: 'Inscrivez la chambre d’amis et le dressing au programme de l’aspirateur, une fois par mois, même quand ils n’ont pas servi.' },
        { t: 'Dans un logement que vous louez', x: 'Le jour de l’état des lieux d’entrée, éclairez les plinthes et le dessous des radiateurs. Une remarque écrite à ce moment-là évite un débat plus tard.' },
        { t: 'Dans un pied-à-terre', x: 'Ne laissez ni panier ni plaid d’animal en partant. Aspirez, jetez le sac, et prévoyez de recommencer dès votre arrivée suivante.' },
        { t: 'Dans un immeuble', x: 'Demandez que les caves ne servent pas de dépôt de tapis et que les portes ferment vraiment. Un sous-sol dégagé attire moins les chats errants et facilite la recherche des rongeurs.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris (75) : studio impraticable, bébé piqué ou locataire qui arrive demain',
      paras: [
        'Il y a **urgence** quand un enfant est piqué dans son lit, quand une réaction inquiète ou quand le logement ne peut plus être habité normalement. Pour la santé, adressez-vous à un médecin ou à un pharmacien. Pour le logement, appelez le **07 68 07 72 19** : nous vous disons ce qu’il faut protéger, aspirer et laisser en place en attendant le créneau convenu.',
        'Donnez l’essentiel en trois lignes : arrondissement et étage, nombre de pièces, animal ou date d’emménagement. Notre exterminateur saura quel cas préparer. L’**urgence** ne justifie pas de vider une armoire sur le trottoir ni de multiplier les produits. Ce soir, un coup d’aspirateur et des draps propres valent mieux que des heures de panique.',
      ],
    },
    mairieNote: 'Les mairies d’arrondissement ne prennent pas en charge les puces d’un logement privé. Elles peuvent en revanche vous indiquer à qui signaler un animal errant ou un immeuble mal entretenu. Pour l’appartement, voyez votre bailleur ou nous ; pour la cave et l’escalier, votre syndic.',
  },
}

export default fiche
