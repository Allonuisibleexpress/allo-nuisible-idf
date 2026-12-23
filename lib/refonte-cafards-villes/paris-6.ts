// Cafards à Paris 6e (75006) : page écrite pour l’arrondissement le 23/12/2026.
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-6.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75106', 'Paris 6e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 6e Arrondissement (75106) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75106' }
const WIKI_P6 = wiki('6e arrondissement de Paris', 'quartiers, Saint-Germain-des-Prés, Luxembourg, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Grands appartements et studios, hôtels de Saint-Germain-des-Prés, tables de la rue de Buci : dans le 6e, on nous demande d’éliminer les cafards sans bruit, sans désordre et sans alerter tout l’immeuble. Diagnostic pièce par pièce, traitement précis, compte rendu écrit : c’est notre façon de travailler.',
  societe: {
    titre: 'Société de désinsectisation à Paris 6e (75006) : éliminer les cafards avec méthode et discrétion',
    paras: [
      'Trouver une colonie dans vingt mètres carrés demande de l’attention ; la trouver dans un cinq-pièces demande une méthode. Or le 6e compte **3 856** résidences principales de cinq pièces ou plus, soit **17,3 %** de l’ensemble (Insee). Entre la cuisine, la buanderie, deux salles d’eau et un long couloir, les blattes peuvent occuper un seul angle et n’être vues que dans un autre. Nous dessinons donc le plan des observations avant de poser le premier appât.',
      'L’arrondissement du Luxembourg abrite **40 389 habitants** sur **2,15 km²**, dans les quartiers de la Monnaie, de l’Odéon, de Notre-Dame-des-Champs et de Saint-Germain-des-Prés. On s’y installe pour longtemps : **9 741** ménages, soit **43,7 %**, occupent leur logement depuis dix ans ou davantage. Une cuisine posée il y a quinze ans n’a peut-être jamais été déplacée. Pour une **société de désinsectisation**, ce dos de meuble resté dans l’ombre vaut toutes les plinthes de la maison.',
      'Partie de **Saint-Maurice**, notre équipe se déplace chaque jour de la semaine, le soir et le week-end au tarif habituel. Pour les autres nuisibles de l’arrondissement, rendez-vous sur [punaises de lit à Paris 6e](/punaises-de-lit/paris-6), [dératisation à Paris 6e](/deratisation/paris-6), [nid de guêpes à Paris 6e](/destruction-nid-guepes/paris-6) ou [nid de frelons à Paris 6e](/destruction-nid-frelon/paris-6).',
    ],
  },
  chiffres: [
    { valeur: '105 hôtels', texte: 'et 3 743 chambres dans le 6e. Offices d’étage, lingeries, salles de petit déjeuner : ces points tièdes se surveillent loin du regard des clients.', source: INSEE },
    { valeur: '41,6 %', texte: 'des ménages de l’arrondissement sont propriétaires de leur logement (9 267). C’est un vrai levier pour agir : un copropriétaire peut demander lui-même au syndic d’inscrire la question à l’assemblée.', source: INSEE },
    { valeur: '12 à 18', texte: 'œufs dans la capsule de la blatte orientale, déposée près de la nourriture. À la différence de la germanique, la mère ne la transporte pas jusqu’à l’éclosion : il faut inspecter le sol de la cave.', source: WIKI_ORIENTALE },
    { valeur: '7 jours', texte: 'ou plus, c’est le recul nécessaire pour voir un gel appât produire une baisse nette. Un appartement calme au troisième matin ne prouve encore rien, dans un sens ou dans l’autre.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'De Saint-Germain-des-Prés à Montparnasse : les points sensibles aux cafards dans Paris 6e',
    intro: 'La Seine au nord, Montparnasse au sud, le jardin du **Luxembourg** au milieu. L’arrondissement est d’abord résidentiel, mais ses cafés, ses hôtels et ses écoles font aussi tourner des cuisines professionnelles ou collectives. Cinq secteurs, cinq priorités d’inspection.',
    zones: [
      {
        nom: 'La Monnaie, la rue de Seine et l’Institut',
        texte: 'Près du fleuve, autour de l’**Institut de France** et de l’hôtel des Monnaies, la **rue de Seine** aligne galeries, cours et immeubles anciens. Une galerie n’a pas forcément de cuisine, mais elle peut avoir ses vernissages, un évier au fond et des caisses de transport. Nous examinons ce coin d’eau, puis la cave, où la fraîcheur peut convenir à la blatte orientale. Les œuvres et les papiers restent à distance de toute vapeur et de toute pulvérisation.',
        photo: photoVille('paris-6', 'rue-de-seine.jpg', 'La rue de Seine et ses immeubles anciens', 'La **rue de Seine** : entre galeries et logements, si l’arrière-boutique possède un évier, il se contrôle comme une cuisine.', 'Ralf Treinen', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris,_Rue_de_Seine.jpg'),
      },
      {
        nom: 'La rue de Buci et le carrefour voisin',
        texte: 'Terrasses, traiteurs, primeurs : la **rue de Buci** concentre les métiers de bouche au bas d’immeubles habités. L’inspection y suit le trajet des denrées, de la livraison au bac de fin de service. Nous relevons les seuils de porte, les groupes froids et les fonds de placard, puis nous demandons où passent les évacuations. Un accord avec les riverains du premier étage permet de contrôler les deux côtés du plancher.',
        photo: photoVille('paris-6', 'rue-de-buci.jpg', 'La rue de Buci, ses commerces et ses passants', 'La **rue de Buci** en pleine activité : l’inspection d’une cuisine y commence une fois la dernière livraison rangée.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_Buci_(Paris)_2012-09-20.jpg'),
      },
      {
        nom: 'Saint-Germain-des-Prés et Saint-Sulpice',
        texte: 'Autour des deux églises, **Saint-Germain-des-Prés** et **Saint-Sulpice**, hôtels, brasseries et boutiques voisinent avec des appartements. Le traitement doit y passer inaperçu : entrée de service quand elle existe, matériel réduit au nécessaire et horaires calés sur la vie de l’établissement. Le compte rendu part directement au responsable, jamais sur le comptoir de l’accueil.',
        photo: photoVille('paris-6', 'saint-germain-des-pres.jpg', 'Le clocher de l’église Saint-Germain-des-Prés et la place', 'La place et le clocher de **Saint-Germain-des-Prés** : pour un hôtel ou une brasserie du quartier, le rendez-vous se cale sur les heures creuses.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1020882_Paris_VI_Place_Saint-Germain-des-pr%C3%A8s_Eglise_rwk.JPG'),
      },
      {
        nom: 'L’Odéon et les abords du Luxembourg',
        texte: 'Du **théâtre de l’Odéon** aux grilles du **jardin du Luxembourg**, nous pensons d’abord aux appartements occupés par la même famille depuis longtemps. Nous commençons par la cuisine, en regardant si elle est à l’écart des autres pièces d’eau, puis nous suivons les canalisations jusqu’aux salles de bains. Le jardin ne fournit pas de blattes germaniques : celles-ci vivent dans les bâtiments et arrivent par les objets ou les gaines.',
        photo: photoVille('paris-6', 'theatre-de-l-odeon.jpg', 'La façade à arcades du théâtre de l’Odéon', 'Le **théâtre de l’Odéon** : dans un appartement du quartier, la cuisine est la première pièce que nous examinons, puis nous suivons les tuyaux.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_de_l%27Od%C3%A9on,_place_Paul-Claudel,_Paris_6e.jpg'),
      },
      {
        nom: 'Notre-Dame-des-Champs, Vavin et Montparnasse',
        texte: 'Au sud, le quartier **Notre-Dame-des-Champs** rejoint **Montparnasse**. Nous adaptons la visite à l’équipement du bâtiment. Un immeuble avec ascenseur, vide-ordures condamné et local à bacs ne se contrôle pas comme une maison de ville : nous demandons l’accès au conduit, à la trappe de chaque palier et au sous-sol, avant de décider si un seul logement suffit.',
        photo: photoVille('paris-6', 'notre-dame-des-champs.jpg', 'La façade à rosace, le fronton et le clocher latéral de l’église Notre-Dame-des-Champs, boulevard du Montparnasse', 'L’église **Notre-Dame-des-Champs**, boulevard du Montparnasse : quand l’immeuble possède des trappes de palier et un local à bacs, ils s’ajoutent à la liste des contrôles.', 'Ralf.treinen', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_eglise_nd_des_champs.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier les cafards d’un appartement du 6e : quatre portraits en images',
    intro: 'Un insecte furtif, une seconde à peine sous la lampe : le souvenir trompe. Fiez-vous à ces repères, et gardez si possible l’animal sous un verre retourné le temps d’une photo. L’envoi par WhatsApp ne vous engage à rien.',
    items: [
      {
        nom: 'La blatte germanique, discrète derrière une cuisine intégrée',
        texte: 'Fine, brun clair, longue de **13 à 16 mm**, elle porte derrière la tête **deux barres sombres** parallèles. Elle apprécie les fours encastrés, les lave-vaisselle et les caves à vin réfrigérées, tièdes au dos. Une belle cuisine ajustée au millimètre la cache mieux qu’une vieille gazinière, car plus personne ne regarde derrière. Ses allergènes peuvent aggraver un asthme.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : son corps plat lui permet de disparaître derrière une façade de four encastré.' },
      },
      {
        nom: 'La blatte orientale, visiteuse du bas de l’immeuble',
        texte: 'Noire ou marron foncé, vernissée, elle atteint **18 à 29 mm** et se déplace sans hâte, sans jamais voler. On la rencontre dans les caves, les égouts et les canalisations. Dans un immeuble à loge ou à cour, c’est le rez-de-chaussée qui la voit d’abord. Un occupant du quatrième étage qui en trouve une dans sa douche doit surtout vérifier l’eau du siphon ([cafard noir : que faire](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : au bas de l’escalier ou en cave, elles demandent une recherche côté évacuations.' },
      },
      {
        nom: 'L’oothèque, petite valise à œufs',
        texte: 'Celle de la blatte germanique mesure **environ 6 mm**, ressemble à une gélule brune et contient à peu près **trente œufs**. La femelle s’en sépare au tout dernier moment, après une incubation d’environ trente jours. Regardez dans les rainures des tiroirs, sous le bac à couverts, derrière la hotte. Une capsule retrouvée après le traitement n’est pas forcément récente : montrez-la-nous ([oothèques : les reconnaître](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Femelle de **blatte germanique** et sa capsule : les œufs restent avec elle presque jusqu’à la naissance.' },
      },
      {
        nom: 'Les jeunes, reconnaissables à leur absence d’ailes',
        texte: 'Nés à **3 mm environ**, foncés, sans ailes, ils grandissent par étapes en abandonnant de petites peaux translucides. Ces mues, tombées au fond d’un meuble haut, en apprennent plus qu’un adulte de passage. Leur nombre et leur emplacement dessinent le centre de la colonie. Photographiez le meuble ouvert avant tout nettoyage ([les étapes de la vie du cafard](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : là où elles sont les plus serrées, le refuge n’est pas loin.' },
      },
    ],
  },
  local: {
    titre: 'Suivre les cafards dans un appartement du 6e : la visite, pièce après pièce',
    paras: [
      '**La cuisine, évidemment, mais pas seulement l’évier.** Dans un appartement rénové, les caissons touchent les murs et les appareils sont habillés de panneaux. Le technicien retire la plinthe basse, regarde au-dessus des meubles hauts et passe la lampe derrière le four. Il s’intéresse au câble du plafonnier comme au tuyau du gaz : tout ce qui traverse une paroi peut servir de passage. Les mues et les points noirs indiquent le sens de circulation.',
      '**Les pièces d’eau et le couloir.** L’Insee attribue à la période d’avant 1919 **14 521** résidences principales du 6e, soit **65,3 %** de celles construites avant 2021. Quand une salle de bains a été créée après coup, nous cherchons où file son évacuation, sous un parquet ou derrière un doublage. Un cafard vu dans le couloir suit peut-être ce tracé. Lire le plan de l’appartement évite de traiter dix mètres de plinthes pour rien.',
      '**Les chambres, le bureau, la bibliothèque.** On y trouve rarement le foyer, mais une corbeille à papier contenant des emballages, une bouilloire ou un plateau oublié suffisent à attirer des visiteurs. Nous évitons d’y pulvériser quoi que ce soit : un piège collant, un point de gel derrière un radiateur si nécessaire, et surtout la suppression de la source. Les livres et les textiles ne reçoivent aucun produit.',
      '**La cave, la loge, l’étage du dessus.** Si l’immeuble possède des chambres indépendantes sous le toit, elles ont peut-être chacune leur réchaud et leur lavabo. Avec **5 442** résidences principales d’une pièce (24,4 %), le 6e n’est pas fait que de vastes logements. La visite se termine donc en dehors de chez vous, dans la limite des accès autorisés. Un gardien connaît en général mieux que quiconque les fuites et les portes qui ne ferment pas.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 6e (75006) : un déroulé discret en quatre temps',
    etapes: [
      { t: 'L’échange préalable', x: 'Au téléphone ou par message, vous indiquez les pièces concernées, les contraintes de l’immeuble et l’horaire souhaité. Le prix est **dès 120 € TTC pour un T1 ou un T2**. Au-delà, un devis gratuit précise la surface, la méthode et le suivi éventuel ([nos tarifs contre les cafards](/tarifs/cafards)).' },
      { t: 'Le relevé des indices', x: 'Avant de sortir le moindre produit, le technicien note sur un plan les endroits où vous avez vu des insectes, les mues et les traces. Ce relevé fait apparaître un centre et des trajets. C’est lui qui guide la suite, plus que la surface de l’appartement.' },
      { t: 'L’application, au plus juste', x: 'Le **gel appât** est placé près du centre repéré. Les joints et l’inox se traitent à la **vapeur sèche**. Une **pulvérisation ciblée**, réalisée par un titulaire du **Certibiocide**, complète le travail lorsque la colonie dépasse la cuisine. Parquets cirés, tentures et tableaux sont tenus à l’écart.' },
      { t: 'La remise du dossier', x: 'Vous recevez une **attestation**, la liste des passages à obturer et les consignes pour les semaines suivantes. Le contrôle ultérieur suit les termes du devis. Pendant **un an**, la garantie vous permet de nous rappeler si des blattes se montrent dans les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 6e (75006) : comment nous agirions dans cinq cas imaginés',
    cas: [
      { t: 'Une cuisine sur mesure près du Luxembourg', x: 'Supposons des blattes visibles uniquement le matin, sur le marbre du plan de travail. Le meuble est neuf, le problème aussi. Nous déposerions la plinthe et sortirions le lave-vaisselle pour atteindre l’arrière. La livraison d’un appareil ou la réouverture d’une gaine pendant les travaux ferait partie des premières pistes.' },
      { t: 'Un hôtel dont une chambre est signalée', x: 'Le client a photographié un insecte dans la salle de bains. La chambre serait fermée à la vente, puis inspectée avec ses voisines de palier, celle du dessus et celle du dessous. L’office et la bagagerie viendraient ensuite. La direction disposerait d’une attestation et d’un plan des points posés.' },
      { t: 'Une personne âgée qui vit seule', x: 'Les placards sont pleins, se baisser est difficile, et l’aide à domicile a vu des insectes derrière la gazinière. Nous conviendrions d’un horaire avec un proche ou avec l’aide, ferions nous-mêmes les déplacements de petits meubles possibles et choisirions le gel pour éviter à l’occupant de sortir. Les consignes après traitement seraient laissées par écrit, bien lisibles.' },
      { t: 'Une brasserie avec cuisine au sous-sol', x: 'Chaleur, vapeur, monte-plats : le sous-sol relie la réserve à la salle. Le monte-plats serait notre premier suspect, car il traverse les niveaux et garde des miettes. Le traitement se ferait portes closes, avec un second relevé sur pièges collants, puis un registre tenu à jour pour l’exploitant.' },
      { t: 'Un appartement mis en vente', x: 'Une visite est prévue samedi et un cafard traverse l’entrée mardi. Repeindre ou parfumer ne changera rien. Nous ferions l’inspection sans délai et dirions franchement si une semaine suffit : avec un gel, la baisse nette demande sept jours ou plus. L’attestation permettrait au vendeur de jouer la transparence avec l’acquéreur.' },
    ],
  },
  quiPaie: {
    titre: 'Copropriétaire, bailleur ou locataire du 6e : la répartition des frais contre les cafards',
    paras: [
      '**Vous êtes propriétaire occupant**, comme **9 267** ménages du 6e. La désinsectisation de votre lot vous revient. En revanche, dès que la cave, une gaine ou le local à bacs est touché, la copropriété doit s’en saisir. Adressez au **syndic** une demande écrite avec notre relevé. Plusieurs copropriétaires qui signent ensemble obtiennent plus facilement une visite de l’escalier entier.',
      '**Vous êtes bailleur.** La loi du 6 juillet 1989, à l’article 6, vous demande de remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Avant une nouvelle location, un contrôle de la cuisine vide coûte moins de tracas qu’un différend au premier mois. Conservez le compte rendu avec l’état des lieux. Si le locataire vous alerte en cours de bail, répondez par écrit et faites rechercher l’origine avant de discuter des responsabilités.',
      '**Vous êtes locataire.** Signalez les blattes dès que vous les voyez, avec des dates et des images. Continuez à payer votre loyer et ne commandez pas de travaux au nom du bailleur. Les frais de désinsectisation des parties communes peuvent figurer dans les **charges récupérables** (service-public.fr). En cas de désaccord, l’**ADIL** informe gratuitement, et un **conciliateur de justice** peut chercher un terrain d’entente sans imposer de décision.',
    ],
  },
  faq: [
    { q: 'À quel prix faites-vous traiter des cafards dans Paris 6e ?', a: 'Pour un T1 ou un T2, le traitement est proposé **dès 120 € TTC**, exactement comme dans le reste de Paris : l’adresse ne modifie pas le tarif. Un appartement de réception, un hôtel ou un restaurant fait l’objet d’un devis gratuit établi sur photos et sur plan. Les explications complètes sont sur notre page [tarifs cafards](/tarifs/cafards).' },
    { q: 'Pouvez-vous venir sans que tout l’immeuble soit au courant ?', a: 'Oui. Nous adaptons l’horaire, entrons par l’accès que vous indiquez et ne laissons aucune affiche. Si le problème touche une gaine ou une cave, il faudra tout de même en parler au syndic, car garder le silence laisserait la colonie progresser. Vous choisissez les mots, nous fournissons un constat factuel.' },
    { q: 'Ma cuisine est entièrement encastrée : devrez-vous la démonter ?', a: 'En général, non. Retirer la plinthe basse, glisser le lave-vaisselle vers l’avant et ouvrir les grilles suffit pour accéder aux zones utiles. S’il faut déposer un panneau, nous vous le disons avant de toucher à quoi que ce soit, et votre cuisiniste peut s’en charger. Le gel est ensuite placé derrière, hors de vue.' },
    { q: 'Les arbres du jardin du Luxembourg abritent-ils des cafards qui entrent chez nous ?', a: 'Non, pas ceux des cuisines : la blatte germanique vit exclusivement à l’intérieur. Un insecte venu du jardin peut entrer par une fenêtre éclairée, mais il n’y fondera pas de colonie dans votre placard. Pour ne pas traiter à tort, attrapez-le sous un verre et envoyez une photo. L’identification ne coûte rien.' },
    { q: 'Travaillez-vous avec les hôtels de Saint-Germain-des-Prés ?', a: 'Oui, comme avec les autres hôtels de Paris. Selon l’Insee, le 6e en compte **105**, dont 42 classés quatre étoiles et 8 classés cinq étoiles. Nous définissons avec la direction un interlocuteur unique, un accès et un format de compte rendu. L’équipe d’étage reçoit une fiche simple : quoi signaler, à qui, avec quelle photo.' },
    { q: 'Mon restaurant de la rue de Buci ouvre midi et soir : quand intervenir ?', a: 'Tard après le service, ou tôt le matin avant les livraisons. La cuisine doit être nettoyée, sèche et refroidie autour des points à traiter. Le gel n’impose pas de fermeture. S’il faut pulvériser, nous réservons votre jour de repos pour respecter le temps de retour indiqué par le fabricant.' },
    { q: 'Une galerie de la rue de Seine peut-elle avoir des blattes sans cuisine ?', a: 'Oui, si elle dispose d’un évier, d’un petit frigo ou d’une cave humide. Les restes d’un cocktail et les emballages de transport comptent aussi. Nous traitons uniquement le point d’eau, la réserve et les passages de tuyaux, au gel. Aucune vapeur ni aucun produit ne s’approche des œuvres, des cadres ou du papier.' },
    { q: 'Des blattes sortent du monte-plats de notre immeuble : à qui en parler ?', a: 'Tout dépend du propriétaire de l’équipement. S’il dessert un commerce, voyez l’exploitant ; s’il appartient à la copropriété, écrivez au syndic. Dans les deux cas, gardez la trappe fermée et n’y vaporisez rien. Nous inspectons la fosse, les rails et chaque ouverture, puis traitons les niveaux reliés au cours de la même période.' },
    { q: 'Ma mère, âgée, vit seule dans le 6e : comment organiser le traitement ?', a: 'Donnez-nous un contact familial et, si elle est d’accord, celui de son aide à domicile. Nous privilégions le gel, qui permet de rester chez soi, et limitons les efforts de préparation. Signalez tout problème respiratoire. Après la visite, vous recevez les mêmes consignes qu’elle, avec la liste des points à ne pas nettoyer.' },
    { q: 'Vivre dans un immeuble ancien et bien tenu protège-t-il des cafards ?', a: 'Pas complètement. L’entretien réduit la nourriture accessible, et c’est précieux. Mais une blatte peut arriver dans un colis, un appareil livré ou par la gaine d’un logement voisin. La présence de cafards n’est donc pas un verdict sur votre ménage. Elle indique qu’il existe un passage, de l’eau et un refuge.' },
    { q: 'Assurez-vous les urgences dans le 6e le samedi et le dimanche ?', a: 'Oui, le week-end et le soir sont ouverts aux rendez-vous, sans majoration. Pour une **urgence**, le téléphone est plus rapide que l’e-mail : **07 68 07 72 19**. Dites-nous d’emblée s’il s’agit d’un logement, d’une chambre d’hôtel ou d’une cuisine professionnelle, afin que le bon matériel soit préparé.' },
    { q: 'La vapeur sèche convient-elle à un parquet ou à un marbre ?', a: 'Le parquet, non : bois, cire et colle supportent mal la chaleur. Le marbre demande un essai discret et l’avis du propriétaire. Nous réservons plutôt cette technique au carrelage, à l’inox et aux joints en bon état. Partout ailleurs, un point de gel dans une fente fait le travail sans marquer la surface.' },
    { q: 'Comment savoir si la colonie est chez moi ou chez le voisin ?', a: 'En comparant les captures. Des pièges collants numérotés, posés en même temps près de l’évier, de la gaine et de l’entrée, montrent d’où viennent les insectes. Des jeunes au fond d’un de vos meubles plaident pour un foyer interne. Des adultes isolés, toujours près du même tuyau, orientent vers l’extérieur du logement.' },
    { q: 'Combien de semaines un traitement demande-t-il pour en finir ?', a: 'La baisse nette se constate après **sept jours ou plus** avec un appât, d’après l’université de Californie. Ensuite, il faut laisser naître les jeunes encore enfermés dans leur capsule, dont l’incubation dure environ trente jours chez la blatte germanique. Le calendrier de contrôle figure sur le devis, adapté à la taille du logement.' },
    { q: 'Dois-je jeter mes provisions après avoir vu des cafards ?', a: 'Jetez ce qui est ouvert, grignoté ou taché de petits points noirs. Les conserves et les bocaux bien fermés peuvent être gardés, après un lavage de l’extérieur. Rangez ensuite le reste dans des boîtes à joint. Profitez-en pour photographier l’étagère vide : les traces au fond guident le technicien vers le refuge.' },
    { q: 'Le lave-vaisselle peut-il cacher un nid entier ?', a: 'Oui, car il réunit moteur tiède, joints humides et restes alimentaires. Les insectes se tiennent sous la cuve ou dans l’isolant, pas au milieu des assiettes. Un cycle à haute température ne règle donc pas la question. Nous sortons l’appareil, traitons son logement et inspectons le tuyau de vidange jusqu’au mur.' },
    { q: 'Peut-on utiliser un aérosol en attendant votre rendez-vous ?', a: 'Mieux vaut s’abstenir. L’aérosol tue quelques insectes visibles, disperse les autres et peut souiller les surfaces où l’appât devra être posé. Un verre retourné, un piège collant ou l’aspirateur vidé aussitôt dehors rendent un meilleur service. Si vous en avez déjà employé, indiquez-nous la pièce et la date.' },
    { q: 'Votre attestation peut-elle être produite en assemblée générale ?', a: 'Oui, comme pièce d’information. Elle mentionne la date, les pièces inspectées, l’espèce identifiée et les accès repérés. Elle ne désigne pas de coupable et ne remplace pas une décision de l’assemblée. Joignez-la à votre demande d’inscription à l’ordre du jour, envoyée au syndic assez tôt, avant que la convocation ne parte.' },
    { q: 'Dans quels secteurs intervenez-vous autour du 6e arrondissement ?', a: 'De tous côtés : le [7e](/cafards/paris-7) à l’ouest, le [1er](/cafards/paris-1) au-delà de la Seine, le [5e](/cafards/paris-5) à l’est, puis le [14e](/cafards/paris-14) et le [15e](/cafards/paris-15) vers le sud. Une vue générale se trouve sur [cafards à Paris](/cafards/paris).' },
    { q: 'Quelles informations donner pour un devis précis dans un grand appartement ?', a: 'Un croquis à main levée fait des merveilles : placez-y la cuisine, les pièces d’eau et une croix par insecte aperçu. Ajoutez une photo de l’animal et la date des derniers travaux. Envoyez l’ensemble par WhatsApp ou décrivez-le au **07 68 07 72 19**. Le devis est gratuit et vous restez libre de votre choix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P6,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Paris 6e (75006) : notre engagement résumé en 7 lignes',
      points: [
        '**Tarif** : dès 120 € TTC du studio au T2, devis gratuit pour un grand appartement ou un établissement ([le détail](/tarifs/cafards)).',
        '**Discrétion** : accès, horaire et destinataire du compte rendu fixés avec vous.',
        '**Plan des observations** dressé avant toute application de produit.',
        '**Cuisines encastrées** : arrière du four, du lave-vaisselle et des plinthes inspecté.',
        '**Matériaux fragiles** : ni vapeur ni pulvérisation sur bois ciré, textile ou papier.',
        '**Hôtels et restaurants** : heures creuses, registre, attestation.',
        '**Suivi** : garantie d’un an, contrôle selon le devis, contact possible chaque jour.',
      ],
    },
    barometre: 'Un traitement sérieux s’appuie sur des sources vérifiables : recensement, textes de loi, travaux universitaires. Elles figurent au bas de cette page. Pour la vue d’ensemble sur les espèces et les traitements, consultez [notre service cafards et blattes](/services/cafards-blattes) ; pour les pièces d’eau, lisez [salle de bains et canalisations](/blog/cafards-salle-de-bain-canalisations).',
    interventionNote: 'Plus bas, des photos de chantiers montrent notre travail tel qu’il est. Pour départager une blatte d’un autre insecte brun, aidez-vous du [guide des ressemblances](/blog/insectes-qui-ressemblent-aux-cafards) et du portrait de la [blatte brun clair](/blog/petit-cafard-marron-clair).',
    methodes: {
      titre: 'Marbre, parquet, inox : adapter la lutte contre les cafards aux intérieurs de Paris 6e',
      intro: 'Un bon traitement atteint l’insecte et respecte la maison. Nous partons du plan des observations, puis nous attribuons à chaque zone la technique qui lui convient.',
      items: [
        { t: 'Derrière les meubles : le gel', x: 'Il reste invisible, n’a pas besoin d’être vaporisé et vise le refuge. Les blattes le consomment au cours de leurs sorties nocturnes. D’après l’université de Californie, les appâts surpassent les pulvérisations contre la blatte germanique. Encore faut-il les placer près du centre et non près de la vue.' },
        { t: 'Sur le dur : la vapeur sèche', x: 'Carreaux, joints, piétement de table inox, rail de hotte dégraissé : la chaleur agit au contact, sur l’insecte comme sur sa capsule. En cuisine professionnelle, elle a l’intérêt de ne déposer aucun insecticide à proximité des plans. Sa limite est la profondeur : elle n’entre pas au cœur d’un mur.' },
        { t: 'Dans les vides techniques : la pulvérisation', x: 'Caves, pieds de colonne, dessous de meubles fixes : un insecticide professionnel y prend le relais si la colonie est étendue. Notre technicien **Certibiocide** délimite les surfaces, protège les abords et vous donne l’heure à laquelle revenir.' },
        { t: 'Aux traversées : l’obturation', x: 'Rosace, mastic, grille fine sur une aération sans la boucher : le choix dépend de l’usage du conduit. Nous ne condamnons jamais une ventilation. Les travaux qui touchent une partie commune sont décrits dans le rapport, pour que le syndic les confie à l’entreprise de son choix.' },
        { t: 'À laisser en rayon : fumigènes et gadgets', x: 'Un nuage se dépose sur les tentures bien avant d’atteindre l’arrière du four. Quant aux recettes en poudre, elles ne touchent pas les œufs protégés par leur capsule. Deux lectures utiles : [le fumigène anti-cafard](/blog/fumigene-anti-cafard) et [les remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate).' },
      ],
    },
    pourquoi: {
      titre: 'Ce que vous pouvez attendre de notre société de désinsectisation dans le 6e',
      items: [
        { t: 'De la réserve', x: 'Ce que nous voyons chez vous reste entre nous. Le compte rendu ne va qu’à la personne que vous avez désignée.' },
        { t: 'Un devis lisible', x: 'Pièces, méthode, contrôle, garantie : chaque ligne se comprend sans dictionnaire, et rien ne commence avant votre accord.' },
        { t: 'Le sens du détail', x: 'Une mue au fond d’un tiroir, une trace près d’une charnière : ces indices évitent de traiter au hasard une grande surface.' },
        { t: 'Un geste qualifié', x: 'Le **Certibiocide** encadre l’usage des insecticides professionnels, et nos produits sont homologués pour cet emploi.' },
        { t: 'La patience nécessaire', x: 'Nous parlons en semaines, pas en miracles, et nous vous disons ce que vous verrez entre deux passages.' },
        { t: 'Un interlocuteur joignable', x: 'Après le traitement, une question sur un point de gel, un insecte aperçu : une photo sur WhatsApp et vous avez un avis.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien dans votre appartement du 6e',
      faire: [
        'Tracer un **plan simple** et y marquer chaque observation, avec l’heure.',
        'Prévenir le **personnel de maison** ou l’aide à domicile des consignes.',
        'Conserver **farines, thés et biscuits** dans des boîtes à joint.',
        'Vider la **corbeille du bureau** comme celle de la cuisine.',
        'Retrouver la **notice** du four et du lave-vaisselle encastrés.',
      ],
      eviter: [
        'Déplacer des **provisions** de la cuisine vers une chambre.',
        'Forcer un **panneau décoratif** ou une plinthe collée.',
        'Vaporiser un produit près d’une **bouche d’aération**.',
        'Laisser un **plateau** de repas dans la bibliothèque pour la nuit.',
        'Attendre la prochaine **assemblée** pour faire vérifier votre cuisine.',
      ],
      note: 'Vous voulez comprendre avant d’agir ? Commencez par [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'Le tarif ne dépend ni de la rue ni de l’étage noble. Dans le 6e, il se calcule sur les zones réellement concernées, l’espèce et la difficulté d’accès (meubles encastrés, cave, gaine). Un cinq-pièces dont seule la cuisine est touchée ne se chiffre pas comme cinq pièces infestées.',
    garantie: {
      titre: 'Après notre passage dans le 6e : une année de garantie contre les cafards',
      paras: [
        'Gardez le plan dressé le premier jour. Si une blatte se montre dans les **douze mois**, ajoutez une croix et envoyez-le-nous. Nous comparons les deux situations : même angle, le refuge a survécu ; angle opposé, une nouvelle entrée est à chercher. Dans les pièces traitées, le retour du technicien relève de la garantie.',
        'Deux choses la mettent à mal : un produit du commerce appliqué par-dessus l’appât, et un chantier de cuisine qui rouvre une gaine sans que nous le sachions. Prévenez-nous avant les travaux. Si la source se trouve chez un voisin ou dans la cave, le rapport servira de base à la discussion avec le **syndic**.',
      ],
    },
    pros: {
      titre: 'Hôteliers, restaurateurs, commerces et bureaux du 6e : la lutte anti-cafards sans éclat',
      intro: 'Pour un établissement recevant une clientèle exigeante, la meilleure intervention est celle dont personne ne parle. Pour ceux qui servent des denrées, elle répond aussi au règlement européen 852/2004, qui prévoit des procédures contre les nuisibles.',
      items: [
        { t: 'Hôtels', x: 'Visite de l’office, de la buanderie et des sous-sols, puis des chambres par grappes : celle qui est signalée et celles qui la touchent. Un référent unique reçoit nos conclusions.' },
        { t: 'Brasseries et restaurants', x: 'Monte-plats, tireuse, laverie, groupe froid : contrôle hors service, pièges numérotés et registre prêt à être présenté ([bâtir son plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Boutiques et galeries', x: 'Point d’eau, réserve et cave, avec des techniques qui respectent marchandises, textiles et œuvres.' },
        { t: 'Bureaux et foyers', x: 'Cuisine partagée, local d’entretien, casiers à repas : un passage au gel et trois règles affichées suffisent dans un cas simple.' },
      ],
    },
    prevention: {
      titre: 'Vivre sans cafards dans le 6e : les gestes à garder après le traitement',
      items: [
        { t: 'Une fois par saison, regarder derrière', x: 'Retirez la plinthe amovible de la cuisine, éclairez, aspirez. Ce contrôle régulier vaut mieux qu’un grand nettoyage tous les dix ans.' },
        { t: 'Réceptionner les livraisons dans l’entrée', x: 'Ouvrez les colis sur un sol clair et sortez l’emballage sans tarder, surtout celui d’un appareil de cuisine.' },
        { t: 'Assécher les points oubliés', x: 'Coupelles de plantes, bac sous le réfrigérateur, seau de la buanderie : une blatte y boit aussi bien que dans l’évier.' },
        { t: 'Parler aux artisans', x: 'Demandez au plombier et au cuisiniste de refermer chaque traversée avant de poser les meubles. Après, il sera trop tard pour y accéder.' },
        { t: 'Transmettre la vigilance', x: 'Famille, employé de maison, gardien : expliquez à chacun ce qu’est une trace de blatte et qui prévenir.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 6e (75006) : une réponse rapide, à l’heure qui vous convient',
      paras: [
        'Une chambre réservée pour la nuit prochaine, un dîner servi dans deux heures, une personne asthmatique dans l’appartement : certaines situations ne supportent pas l’attente. Signalez l’**urgence** en premier, nous organisons le planning autour d’elle, week-end compris.',
        'Composez le **07 68 07 72 19** ou envoyez un message WhatsApp accompagné d’une photo. L’**exterminateur** qui vous est attribué vient de Saint-Maurice avec son matériel complet et connaît déjà votre dossier. Il commence le traitement au cours de la première visite, sauf si l’accès à une cave ou à une gaine doit d’abord être obtenu.',
      ],
    },
    mairieNote: 'Dans le 6e, la voie la plus directe passe par le **syndic** pour les parties communes et par le **propriétaire** pour un logement loué. Écrivez, datez, gardez une copie. Quand l’hygiène d’un immeuble se dégrade et que les relances restent lettre morte, la Ville de Paris peut être saisie pour un problème de salubrité ; elle ne se substitue pas au traitement de votre appartement.',
  },
}

export default fiche
