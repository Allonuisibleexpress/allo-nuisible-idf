// Cafards à Paris 1er (75001) : page refondue le 23/12/2026, écrite pour l’arrondissement.
// Faits : geo.api.gouv.fr et dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-1.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75101', 'Paris 1er arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 1er Arrondissement (75101) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75101' }
const WIKI_P1 = wiki('1er arrondissement de Paris', 'quartiers, commerces, marchés, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Pied-à-terre fermés une partie de l’année, cuisines d’hôtels, restaurants des Halles, immeubles d’avant 1919 autour du Palais-Royal : dans le 1er arrondissement, une colonie de cafards peut s’installer sans témoin. Nous cherchons où elle vit, chez vous, sous vos pieds ou derrière une porte close, puis nous choisissons le traitement.',
  societe: {
    titre: 'Société de désinsectisation à Paris 1er (75001) : peu d’habitants, des cuisines partout',
    paras: [
      'Le 1er est un arrondissement à part : **15 114 habitants** seulement sur **1,83 km²** (Insee), mais **2 936 locaux commerciaux** en rez-de-chaussée d’après Wikipédia, soit 137 pour 1 000 habitants quand la moyenne parisienne est de 28. Entre le Louvre, les Halles et la place Vendôme, on peut dormir au-dessus d’une boutique, d’une salle de restaurant ou d’un hall d’hôtel. Un cafard aperçu au troisième étage n’a donc pas forcément grandi au troisième étage.',
      'L’âge des murs compte tout autant. Le recensement de 2023 attribue à la période antérieure à **1919** pas moins de **73,1 %** des résidences principales de l’arrondissement (6 621 logements). Dans un immeuble de cet âge, nous vérifions si la plomberie a été ajoutée ou déplacée : plancher percé, salle d’eau créée après coup, tuyau caché derrière un coffrage. Lorsque c’est le cas, la **blatte germanique**, qui se faufile dans les interstices, peut y trouver des couloirs tout prêts. Notre **société de désinsectisation** les recherche avant d’ouvrir la moindre cartouche de gel.',
      'Nos techniciens viennent de **Saint-Maurice**, dans le Val-de-Marne, tous les jours de la semaine, soirées comprises, sans changer de tarif. Un autre nuisible vous occupe dans le quartier ? Voyez nos pages [punaises de lit à Paris 1er](/punaises-de-lit/paris-1), [dératisation à Paris 1er](/deratisation/paris-1) et [nettoyage d’un logement encombré à Paris 1er](/nettoyage-diogene/paris-1).',
    ],
  },
  chiffres: [
    { valeur: '4 822', texte: 'logements du 1er sur 13 898 sont vacants (1 696) ou servent de résidence secondaire ou occasionnelle (3 126). Un appartement fermé ne crée pas de cafards, mais personne n’y donne l’alerte.', source: INSEE },
    { valeur: '76 hôtels', texte: 'et 4 104 chambres dans l’arrondissement. Dans un hôtel, l’office, la salle du petit déjeuner et la lingerie se surveillent avec la même rigueur qu’une cuisine.', source: INSEE },
    { valeur: '30 jours', texte: 'environ entre la formation de l’oothèque et la naissance des jeunes chez la blatte germanique. Une absence d’un mois laisse donc le temps à une génération de voir le jour.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'au moins avant de constater une vraie baisse avec un gel appât, selon l’université de Californie. Prévenez vos équipes ou vos hôtes : le premier matin ne dit rien du résultat.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Paris 1er : cinq secteurs, cinq façons de chercher la colonie',
    intro: 'L’arrondissement réunit quatre quartiers administratifs : **Halles**, **Palais-Royal**, **Place-Vendôme** et **Saint-Germain-l’Auxerrois**, ce dernier débordant sur la pointe de l’**île de la Cité**. D’après Wikipédia, la rue du Louvre sépare un ouest tourné vers le luxe et un est plus populaire. Les blattes ignorent cette frontière, mais les locaux à inspecter, eux, changent d’un côté à l’autre.',
    zones: [
      {
        nom: 'Les Halles, de la Canopée à la rue de Rivoli',
        texte: 'Sous la **Canopée**, commerces, restauration, gare et parkings s’étagent en sous-sol. Autour, des rues de restaurants bordent des immeubles d’habitation anciens. Quand une cuisine du rez-de-chaussée et un appartement partagent la même évacuation, un traitement limité à l’un des deux ne tient pas. Nous commençons par le bas : réserve, plonge, local à bacs, puis la colonne qui monte.',
        photo: photoVille('paris-1', 'canopee-des-halles.jpg', 'La Canopée et les niveaux du Forum des Halles', 'La **Canopée** : dans les immeubles du quartier, caves et réserves s’inspectent avant les étages.', 'xiquinhosilva', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Canop%C3%A9e_des_Halles,_Paris_(36551928931).jpg'),
      },
      {
        nom: 'Saint-Eustache et le marché de la rue Montmartre',
        texte: 'Au pied de l’**église Saint-Eustache** se tient l’un des deux marchés alimentaires découverts de l’arrondissement, rue Montmartre. Cageots, cartons humides et sacs de fin de marché peuvent ensuite passer par une réserve ou une cour. Pour un commerçant riverain, le geste utile consiste à déballer dehors ou près de la porte, jamais au fond de la réserve, là où il fait chaud et sombre.',
        photo: photoVille('paris-1', 'saint-eustache.jpg', 'Le chevet, les toits d’ardoise et le clocheton de l’église Saint-Eustache, au-dessus des arbres du jardin', '**Saint-Eustache**, près du marché : un emballage vidé à l’entrée ne transporte pas ses passagers jusqu’au fond de la réserve.', 'Edhral', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Saint-Eustache-20101019-001.jpg'),
      },
      {
        nom: 'Le Palais-Royal et ses galeries',
        texte: 'Autour du **jardin du Palais-Royal**, galeries, restaurants et immeubles anciens se côtoient. Pour une boutique comme pour un logement, nous demandons d’abord si une kitchenette a été ajoutée et par où passent ses évacuations. S’il existe un vide entre le meuble et le mur, ou derrière le chauffe-eau, il est contrôlé à la lampe. Le résultat dit si la copropriété doit être associée au traitement.',
        photo: photoVille('paris-1', 'jardin-du-palais-royal.jpg', 'Les allées d’arbres taillés du jardin du Palais-Royal', 'Le **jardin du Palais-Royal** : pour une boutique ou un appartement voisin, nous vérifions si les évacuations sont communes.', 'Gerda Arendt', 'CC0', 'https://commons.wikimedia.org/wiki/File:Jardin_du_Palais-Royal,_Paris.jpg'),
      },
      {
        nom: 'Place Vendôme et Marché-Saint-Honoré',
        texte: 'De la **place Vendôme** à la **place du Marché-Saint-Honoré**, où se tient l’autre marché du 1er, se mêlent hôtels, bureaux et restaurants. Ici, la discrétion fait partie du cahier des charges : horaires décalés, matériel réduit au nécessaire, passage par l’entrée de service. Dans un appartement à office et arrière-cuisine, le foyer peut se cacher loin de la pièce où l’on a vu l’insecte.',
        photo: photoVille('paris-1', 'marche-saint-honore.jpg', 'La façade de verre du bâtiment de la place du Marché-Saint-Honoré, un arbre roux et un immeuble ancien à toit de tuiles et volets à persiennes', 'La **place du Marché-Saint-Honoré** : bureau, logement ou cuisine, la visite ne suit pas le même ordre.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1040427_Paris_Ier_place_du_March%C3%A9-Saint-Honor%C3%A9_rwk.JPG'),
      },
      {
        nom: 'Les quais, la place Dauphine et l’île de la Cité',
        texte: 'Entre **Saint-Germain-l’Auxerrois**, les quais et la **place Dauphine**, la Seine n’est jamais loin. Nous regardons si la cave est fraîche ou humide, car ce sont les conditions que recherche la **blatte orientale**, grosse et presque noire. Une bête isolée au rez-de-chaussée invite à inspecter le regard de cour, le siphon de sol et la porte de cave plutôt que les placards de la cuisine.',
        photo: photoVille('paris-1', 'place-dauphine.jpg', 'Les façades de la place Dauphine, ses arbres et son sol sablé, sous un ciel nuageux', 'La **place Dauphine**, à la pointe de l’île de la Cité : près du fleuve, l’humidité de la cave se vérifie en premier.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_Place_Dauphine.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous croisé dans le 1er ? Quatre photos pour trancher',
    intro: 'L’endroit de la rencontre donne déjà un indice : une cuisine en étage oriente vers la blatte germanique, une cave vers la blatte orientale. Les images ci-dessous permettent de confirmer. Dans le doute, envoyez votre propre cliché, même flou, sur WhatsApp.',
    items: [
      {
        nom: 'La blatte germanique, passagère des cuisines',
        texte: 'Un corps brun clair de **13 à 16 mm**, deux lignes foncées parallèles sur le bouclier, une course rapide dès que la lumière s’allume. Elle reste à l’intérieur, au plus près d’un moteur tiède et d’un point d’eau. Machine à expresso, minibar, lave-verres : dans le 1er, ses cachettes ne se limitent pas au réfrigérateur familial ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : deux lignes sombres derrière la tête, le signe à chercher sur votre photo.' },
      },
      {
        nom: 'La blatte orientale, habituée des caves',
        texte: 'De **18 à 29 mm**, brun très foncé à noire, brillante, elle avance sans hâte et ne vole pas. Ses quartiers sont les caves, les égouts et les canalisations. Quand elle apparaît dans un appartement resté vide, la piste à suivre est celle d’un siphon dont l’eau s’est évaporée ([gros cafard noir à la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : plus grosses, presque noires, liées aux caves et aux conduites.' },
      },
      {
        nom: 'L’oothèque, valise à œufs de la femelle',
        texte: 'Chez la germanique, c’est un étui brun d’**environ 6 mm** qui renferme de 18 à 50 œufs. La mère le transporte jusqu’aux derniers jours. L’orientale dépose le sien, garni de 12 à 18 œufs, près d’une source de nourriture. Un étui retrouvé au fond d’un tiroir d’office mérite une photo avant d’aller à la poubelle, dans un sac noué.',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle de **blatte germanique** et son **oothèque** : elle voyage avec ses œufs, y compris dans un carton.' },
      },
      {
        nom: 'Les jeunes, preuve d’une reproduction sur place',
        texte: 'Trois millimètres à la naissance, un dos sombre, pas d’ailes : on les prend pour des miettes de café. Ils s’éloignent peu de leur abri. En voir deux ou trois au même endroit renseigne donc mieux sur la position du foyer qu’un adulte aperçu en train de traverser un couloir ([reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : l’endroit où on les voit indique que l’abri est tout proche.' },
      },
    ],
  },
  local: {
    titre: 'Ce que le 1er arrondissement change pour les cafards : absences, hôtels et rez-de-chaussée',
    paras: [
      '**Des logements sans occupant permanent.** Dans l’arrondissement, l’Insee compte 3 126 résidences secondaires ou logements occasionnels et 1 696 logements vacants, sur un total de 13 898. Dans un immeuble, cela se traduit par des portes derrière lesquelles personne ne voit passer un insecte pendant des semaines. Lorsque deux voisins se plaignent et que l’appartement situé entre eux est fermé, la première démarche est de joindre son propriétaire, par le syndic au besoin, pour y faire entrer un technicien.',
      '**Des siphons qui sèchent.** Un évier, une douche ou un bidet inutilisé finit par perdre l’eau qui bouche sa canalisation. Le passage vers les conduites devient alors libre. Avant une longue absence, versez de l’eau dans chaque évacuation et fermez les bondes ; au retour, faites couler tous les robinets et regardez sous l’évier à la lampe. Ces gestes concernent surtout la blatte orientale, familière des réseaux ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).',
      '**Des locataires en nombre.** Parmi les 9 076 résidences principales, 5 713 sont occupées par des locataires, soit **62,9 %**. Et **57,7 %** des logements habités à l’année n’ont qu’une ou deux pièces (5 233 logements) : la cuisine n’y est jamais loin du lit, si bien qu’une colonie de placard se remarque aussi dans la pièce où l’on dort. L’avantage d’une petite surface, c’est qu’elle se fouille entièrement en une visite, avant même de commencer le traitement.',
      '**Des marchandises à toute heure.** Les commerces reçoivent, déballent, stockent. La blatte germanique profite d’un carton, d’un casier à bouteilles ou d’un appareil prêté entre deux établissements. Avec cinq lignes de métro à Châtelet et trois lignes de RER à Châtelet-Les Halles, l’arrondissement voit défiler la foule, mais le risque tient moins au passant qu’à la caisse posée au sol de la réserve.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 1er (75001) : de votre photo à l’attestation',
    etapes: [
      { t: 'Vous décrivez, nous chiffrons', x: 'Une image de l’insecte, l’étage, l’usage du local et l’heure des apparitions : avec cela, nous identifions l’espèce et préparons un devis gratuit. Le tarif commence **dès 120 € TTC** pour un T1 ou un T2 ([détail des tarifs](/tarifs/cafards)). Précisez l’accès : code, gardien, entrée de service, étage sans ascenseur.' },
      { t: 'Nous remontons la piste', x: 'Le technicien inspecte les moteurs, le dessous de l’évier, les coffrages et les plinthes, puis ce qui se trouve de l’autre côté du mur : cour, commerce, palier, logement fermé. Il note les traces, les jeunes et les capsules vides. Un plan simple se dessine, avec un foyer probable et ses issues.' },
      { t: 'Nous traitons le foyer', x: 'Le **gel appât** va au plus près de l’abri, en gouttes discrètes. Si la colonie déborde, un professionnel **Certibiocide** complète par une pulvérisation limitée aux fentes et aux coffrages. La **vapeur sèche** s’occupe des joints et des appareils fixes, notamment là où l’on prépare à manger.' },
      { t: 'Nous laissons une trace écrite', x: 'L’attestation mentionne les pièces vues, les produits employés et les accès à fermer. La visite de contrôle suit le calendrier inscrit au devis. La **garantie d’un an** court sur les zones traitées, ce qui compte quand le logement reste vide entre deux séjours.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 1er (75001) : cinq situations types de l’arrondissement',
    cas: [
      { t: 'Exemple type : le pied-à-terre rouvert après l’été', x: 'Le propriétaire allume la cuisine et découvre un gros insecte noir dans la douche. Nous vérifions d’abord les siphons à sec et la conduite, puis l’espèce. Si c’est une orientale isolée, remettre de l’eau et fermer le passage peut déjà changer la donne ; si les traces s’accumulent, la cave est traitée avec le syndic.' },
      { t: 'Exemple type : l’office d’un hôtel près des Tuileries', x: 'Des jeunes blattes sous une machine à café, à deux pas de la salle du petit déjeuner. Le traitement de l’office se fait entre deux services, au gel et à la vapeur, tandis que les chambres situées au-dessus et au-dessous font l’objet d’un contrôle. La direction reçoit un compte rendu sobre, à classer avec ses documents d’hygiène.' },
      { t: 'Exemple type : le deux-pièces au-dessus d’une cuisine de restaurant', x: 'Imaginons un logement tenu avec soin et des cafards chaque soir le long du même tuyau. Nous traitons l’appartement, rebouchons le tour de la conduite et consignons la direction d’arrivée. Le syndic dispose alors d’un écrit pour demander au local du bas de faire inspecter sa réserve.' },
      { t: 'Exemple type : la boutique sans aliment', x: 'On croit un magasin de vêtements ou de cadeaux à l’abri. Pourtant le coin repas du personnel, un micro-ondes et une fontaine à eau suffisent à une petite colonie. Le stock n’est pas arrosé : quelques points de gel autour de la kitchenette, un nettoyage des miettes et des pièges de surveillance forment alors un traitement proportionné.' },
      { t: 'Exemple type : l’appartement vide coincé entre deux voisins', x: 'Les logements de gauche et de droite sont traités, les insectes reviennent des deux côtés. Tout désigne celui du milieu, inoccupé. Le syndic contacte le propriétaire, un rendez-vous d’ouverture est fixé, et les trois appartements passent dans la même visite. C’est la seule manière de fermer le cercle.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Paris 1er : à qui revient la facture entre locataire, propriétaire, syndic et exploitant ?',
    paras: [
      'Pour une location à usage d’habitation, l’article 6 de la loi du 6 juillet 1989 est clair sur le principe : le bailleur remet un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Un locataire du 1er qui trouve des blattes en posant ses valises prévient donc son propriétaire par un écrit daté, photos à l’appui, et lui demande d’organiser le traitement. Pendant les échanges, le loyer continue d’être versé.',
      'Dans les **parties communes**, cave, cour, gaine ou local à poubelles, c’est au syndic d’agir pour la copropriété. La dépense de désinsectisation figure parmi les **charges récupérables** auprès des locataires (service-public.fr). Pour une résidence secondaire, le propriétaire règle l’intervention dans son lot ; il a tout intérêt à laisser un contact au syndic, afin que l’on puisse ouvrir en cas de problème dans la colonne.',
      'Un restaurant, un hôtel ou une boutique répond de son propre local, et le partage des travaux avec le propriétaire des murs se lit dans le **bail commercial**. Quand les versions s’opposent, l’**ADIL** renseigne gratuitement sur les droits liés au logement et le **conciliateur de justice** aide à trouver un accord, sans imposer de décision. Notre constat décrit ce que nous avons vu ; il ne désigne pas de coupable ([location et copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les cafards à Paris 1er ?', a: 'Comptez à partir de **120 € TTC** pour un T1 ou un T2. Pour le traitement d’un grand appartement, d’un hôtel, d’un restaurant ou d’une copropriété, le devis est gratuit, établi d’après vos photos et la description des lieux ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Je rentre d’un long séjour et je trouve des cafards dans mon appartement du 1er : par quoi commencer ?', a: 'Photographiez l’insecte, puis faites couler l’eau dans tous les éviers, lavabos et douches pour remettre les siphons en eau. Regardez sous l’évier et derrière le réfrigérateur. Ne pulvérisez rien : l’image et la pièce concernée nous diront si la piste mène au réseau ou à une colonie installée dans la cuisine.' },
    { q: 'L’appartement voisin est une résidence secondaire fermée : peut-on le faire contrôler ?', a: 'Oui, avec l’accord de son propriétaire. Demandez par écrit au syndic de le joindre et de proposer une date d’ouverture. Personne ne peut entrer sans autorisation, nous non plus. En attendant, nous traitons votre côté et bouchons les passages du mur commun.' },
    { q: 'Traitez-vous les hôtels de la place Vendôme, des Tuileries et du quartier du Louvre ?', a: 'Oui, les hôtels font partie de nos interventions, quel que soit leur classement. Nous passons aux heures creuses, commençons par les offices et la salle du petit déjeuner, puis contrôlons les chambres reliées aux mêmes conduites. Le responsable reçoit une attestation et la liste des points à surveiller.' },
    { q: 'Mon restaurant est aux Halles : pouvez-vous venir après la fermeture ?', a: 'Oui, tard le soir comme tôt le matin, sept jours sur sept et au même tarif. La cuisine doit être débarrassée, les sols secs et les appareils accessibles. Le gel agit sans arrêter l’activité ; si une pulvérisation s’impose, le technicien indique le délai à respecter avant de reprendre le service.' },
    { q: 'Les cafards viennent-ils du métro Châtelet ou des sous-sols du quartier ?', a: 'Pour la blatte germanique, non : elle vit dans les bâtiments et se déplace avec des objets ou le long des tuyaux d’un immeuble. La blatte orientale, elle, habite les égouts et les caves. Un sous-sol voisin peut donc jouer un rôle, mais votre propre cave reste le premier endroit à vérifier.' },
    { q: 'J’habite sur les quais, près de la Seine : l’humidité attire-t-elle les cafards ?', a: 'L’humidité d’une cave convient à la blatte orientale, qui s’y tient avec les canalisations. Le fleuve en lui-même n’envoie pas d’insectes dans les étages. Une cave rangée, des regards fermés et des siphons en eau comptent davantage que la distance à la Seine.' },
    { q: 'Que faire si je loue mon appartement du 1er pour de courts séjours ?', a: 'Bloquez les réservations le temps du diagnostic et du traitement, et prévenez les occupants présents. Nous examinons la kitchenette, l’électroménager fourni et la salle d’eau. Entre deux séjours, un piège de contrôle sous l’évier et une vérification des placards évitent de découvrir le problème par un message de voyageur.' },
    { q: 'Ma boutique du Palais-Royal ne vend pas de nourriture : pourquoi des cafards ?', a: 'Parce qu’un peu d’eau et quelques miettes leur suffisent. Coin café du personnel, sanitaires, réserve chauffée ou local voisin sont les premières pistes. Le traitement se limite aux zones utiles, sans toucher aux articles en rayon.' },
    { q: 'L’immeuble a plus d’un siècle : faut-il casser des coffrages pour traiter ?', a: 'Rarement. Le gel se pose dans les fentes existantes et une trappe suffit en général pour atteindre une gaine. Si un coffrage doit être ouvert, nous le signalons avant, car la décision revient au propriétaire ou à la copropriété, surtout avec des boiseries ou des décors anciens.' },
    { q: 'Les étals du marché Saint-Honoré ou du marché Saint-Eustache apportent-ils des blattes ?', a: 'Le risque tient aux emballages, pas aux étals de rue. Une cagette ou un carton stocké au chaud peut cacher un insecte ou une capsule. Rapportez vos courses dans un sac, laissez l’emballage dehors, et si vous êtes commerçant, contrôlez chaque caisse avant de la rentrer.' },
    { q: 'Comment réagir en urgence si des cafards apparaissent en salle, devant des clients ?', a: 'Isolez la zone, retirez les denrées exposées et prenez une photo, sans bombe insecticide. Appelez-nous ensuite : les cas d’**urgence** en établissement passent en priorité. Nous vous disons quoi déplacer, quoi laisser en place, et à quel moment intervenir hors de la présence du public.' },
    { q: 'Le gel abîme-t-il un parquet ancien ou un meuble de valeur ?', a: 'Nous le plaçons dans des fentes, des charnières ou derrière des appareils, pas sur le bois apparent. Montrez-nous les matériaux fragiles avant de commencer : marbre, laque, tissu mural. Le technicien choisira un autre support ou un petit poste fermé pour recevoir l’appât.' },
    { q: 'Je vois un cafard mort chaque matin après le traitement : dois-je m’inquiéter ?', a: 'Non, pas pendant les premiers temps. Un appât agit après avoir été consommé, et l’université de Californie parle d’une semaine ou plus avant une baisse marquée. Notez le nombre et l’endroit chaque jour ; si la courbe ne descend pas, dites-le-nous.' },
    { q: 'Un seul cafard aperçu dans une chambre d’hôtel ou un studio suffit-il pour agir ?', a: 'Il justifie au moins un contrôle. L’insecte peut être arrivé dans un bagage ou un carton, ou annoncer une colonie voisine. Posez un piège collant près de l’eau et du moteur le plus proche, puis envoyez la photo. L’inspection dira s’il faut traiter ou seulement surveiller ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    { q: 'Quels risques pour la santé avec des cafards dans une cuisine ?', a: 'Les blattes circulent entre les déchets et les surfaces de préparation, ce qui pose un problème d’hygiène. Elles produisent aussi des **allergènes** capables d’aggraver un asthme. Jetez les aliments restés ouverts et lavez les plans de travail avant de cuisiner, sans attendre le rendez-vous.' },
    { q: 'Puis-je rester chez moi pendant l’intervention ?', a: 'Oui avec le gel ou la vapeur, en restant à l’écart de la zone de travail. Une pulvérisation demande en revanche de s’absenter, puis d’aérer, pour une durée liée au produit utilisé. Prévenez-nous en cas de grossesse, de jeune enfant, d’aquarium ou d’animal, afin que la méthode soit choisie en conséquence.' },
    { q: 'Vaut-il mieux essayer un remède maison avant d’appeler ?', a: 'Pour surveiller, un piège collant est utile. Pour éliminer une colonie, l’acide borique ou le bicarbonate laissent de côté les œufs enfermés dans l’oothèque et les abris profonds. Le temps perdu profite aux insectes ([ce que valent les remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Dans quels arrondissements voisins du 1er intervenez-vous ?', a: 'Dans tous ceux qui le touchent : [Paris 2e](/cafards/paris-2), [Paris 3e](/cafards/paris-3), [Paris 4e](/cafards/paris-4), [Paris 8e](/cafards/paris-8) et [Paris 9e](/cafards/paris-9), ainsi que [Paris 6e](/cafards/paris-6) et [Paris 7e](/cafards/paris-7) de l’autre côté de la Seine. Notre page [cafards à Paris](/cafards/paris) couvre l’ensemble de la capitale.' },
    { q: 'Que dois-je envoyer pour obtenir un devis rapidement ?', a: 'Trois choses : une photo de l’insecte ou de ses traces, une vue de la pièce, et une phrase sur le lieu (étage, commerce au-dessous, logement occupé ou non). Utilisez WhatsApp ou téléphonez au **07 68 07 72 19**. La proposition écrite est gratuite et vous laisse libre de votre choix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P1,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Paris 1er (75001) : sept repères avant de nous appeler',
      points: [
        '**Budget** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour les hôtels, restaurants et grands logements ([tarifs](/tarifs/cafards)).',
        '**Bâti ancien** : 73,1 % des résidences principales datent d’avant 1919 ; nous vérifions si des tuyaux y ont été ajoutés ou déplacés.',
        '**Logement fermé** : remettre les siphons en eau et prévenir le syndic avant une longue absence.',
        '**Petit et brun clair** : chercher en cuisine. **Gros et noir** : descendre à la cave.',
        '**Hôtels et restaurants** : passage aux heures creuses, compte rendu et attestation.',
        '**Aucune bombe** avant notre venue : elle éparpille la colonie et gâche le gel.',
        '**Sept jours sur sept**, soirées comprises, garantie d’un an sur les pièces traitées.',
      ],
    },
    barometre: 'Les nombres de logements, de chambres d’hôtel et de ménages cités ici proviennent de l’Insee ; ils décrivent l’arrondissement et ne mesurent pas la présence de cafards. Les données sur les insectes viennent de l’université de Californie et des fiches consacrées à chaque espèce. Pour le déroulé d’une génération, lisez [le cycle de vie du cafard](/blog/cycle-de-vie-cafard) ; pour l’offre complète, [cafards et blattes en Île-de-France](/services/cafards-blattes).',
    interventionNote: 'Les photos présentées plus bas montrent nos traitements en Île-de-France. Avant de nous écrire, vous pouvez vérifier que votre visiteur est bien une blatte grâce à notre comparatif des [insectes que l’on confond avec les cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Gel, vapeur, pulvérisation : quelle méthode anti-cafards pour un immeuble de Paris 1er ?',
      intro: 'Un office d’hôtel, une boutique du Palais-Royal et une cave humide n’appellent pas la même réponse. Voici nos outils de traitement et l’usage que nous en faisons dans l’arrondissement.',
      items: [
        { t: 'Gel appât : la base en étage', x: 'Des gouttes minuscules sont placées sur les trajets de la blatte germanique, qui s’en nourrit et retourne à son abri. L’université de Californie attribue de meilleurs résultats aux appâts qu’aux pulvérisations. Discret, ce traitement convient aux lieux qui restent ouverts.' },
        { t: 'Pulvérisation : en renfort, dans les fentes', x: 'Elle sert lorsque les insectes sortent de plusieurs endroits à la fois ou pour une cave envahie. L’applicateur **Certibiocide** vise les plinthes, les gaines et les dessous fixes. Les surfaces alimentaires sont exclues, et le produit ne recouvre jamais les emplacements réservés au gel.' },
        { t: 'Vapeur sèche : près des aliments', x: 'La chaleur atteint adultes et capsules dans un joint, une charnière ou sous un appareil trop lourd pour être déplacé. Aucun insecticide n’est déposé. Son rayon d’action s’arrête à ce que la buse peut toucher : une gaine profonde demande un autre outil.' },
        { t: 'Rebouchage : la clé d’un plancher percé', x: 'Autour d’un tuyau ajouté dans un mur ancien, il peut rester un vide plus large que nécessaire. Nous le comblons quand il est accessible et décrivons les autres ouvertures dans le compte rendu, pour que la copropriété sache où faire passer un artisan.' },
        { t: 'Fumigène : la fausse bonne idée', x: 'Dans un appartement que l’on s’apprête à refermer, la tentation est grande d’en déclencher un avant de partir. Il pousse les blattes derrière les cloisons et chez les voisins, puis laisse le logement sans surveillance ([pourquoi l’éviter](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation pour des cafards à Paris 1er ?',
      items: [
        { t: 'Nous savons travailler sans bruit', x: 'Un hall d’hôtel ou une cage d’escalier habitée n’a pas besoin d’un spectacle. Convenez avec nous de l’entrée, de l’horaire et de l’interlocuteur.' },
        { t: 'Nous lisons les vieux immeubles', x: 'S’il y a un coffrage, un escalier de service ou une courette, le technicien suit les conduites au lieu de traiter au hasard des pièces.' },
        { t: 'Nous chiffrons avant de partir', x: 'Le devis gratuit précise la surface, le traitement prévu et l’éventuel contrôle. Vous décidez à tête reposée, sans personne dans votre salon.' },
        { t: 'Nous relions les bonnes personnes', x: 'Occupant, syndic, propriétaire absent, commerçant : le même constat, factuel, peut circuler entre eux et éviter des semaines de malentendus.' },
        { t: 'Nous employons des produits autorisés', x: 'Nos techniciens détiennent le **Certibiocide**. Chaque appât est noté, placé hors de portée des enfants et des animaux.' },
        { t: 'Nous restons joignables ensuite', x: 'Une garantie d’un an accompagne les pièces traitées, y compris si vous ne découvrez un retour qu’à votre prochain séjour, dans ce délai.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien à Paris 1er : préparer le terrain sans tout bouleverser',
      faire: [
        'Remettre de l’**eau** dans chaque siphon, y compris celui de la machine à laver débranchée.',
        'Demander au **gardien** ou au syndic la clé de la cave et du local à bacs.',
        'Vider le meuble situé **sous l’évier** et poser son contenu dans un bac fermé.',
        'Repérer la **première pièce** où l’insecte a été vu, avec la date.',
        'Mettre **café, sucre et biscuits** de l’office dans des boîtes hermétiques.',
      ],
      eviter: [
        'Quitter le logement pour un mois en laissant un **fumigène** faire le travail.',
        'Prêter une **machine à café** ou un minibar infesté à un autre étage.',
        'Passer la serpillière le long des plinthes **la veille** : les traces nous guident.',
        'Entasser les **cartons** de livraison dans la réserve chauffée.',
        'Taire le problème au **voisin** ou au commerce du bas.',
      ],
      note: 'Vous occupez l’appartement toute l’année ? Notre guide des [causes et solutions en appartement](/blog/cafards-appartement-causes-solutions) complète cette liste.',
    },
    tarifsIntro: 'Dans le 1er, deux surfaces égales peuvent demander un travail très différent : un studio habité, un office d’hôtel et un appartement fermé au-dessus d’un restaurant n’ont ni les mêmes accès ni les mêmes horaires. Le devis gratuit tient compte de l’espèce, des pièces et de ces contraintes.',
    garantie: {
      titre: 'Des cafards reviennent dans le 1er après traitement : comment joue la garantie ?',
      paras: [
        'La garantie dure **un an** et porte sur les pièces mentionnées dans l’attestation. Signalez le retour dès la première observation, avec une photo et l’endroit précis. Nous comparons avec le plan établi lors de la visite, puis nous revenons contrôler et reprendre le traitement là où c’est nécessaire.',
        'Trois explications sont examinées dans l’arrondissement : un **logement fermé** resté hors du traitement, une **cuisine professionnelle** voisine, ou une marchandise arrivée depuis. Le constat ne se contente pas de remettre du gel : il dit laquelle est la plus probable et ce qu’il faut demander au propriétaire, à l’exploitant ou au syndic.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants et boutiques de Paris 1er : organiser la lutte contre les cafards',
      intro: 'Le règlement européen 852/2004 impose aux exploitants alimentaires des procédures adaptées contre les nuisibles. Il concerne aussi la restauration d’un hôtel. Nous proposons un suivi proportionné, que l’on vende des repas ou que l’on dispose seulement d’une salle de pause.',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Offices, petit déjeuner, lingerie, chambres superposées : contrôle par colonne, consignes au personnel d’étage et compte rendu à la direction.' },
        { t: 'Restaurants des Halles et du Palais-Royal', x: 'Plonge, bar, réserve et vestiaires vus hors service. Relevé des passages, plan des appâts et attestation pour le contrôle d’hygiène ([le plan de lutte expliqué](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Boutiques et bureaux', x: 'Salle de pause, fontaine à eau, faux plancher technique : une surveillance légère évite que la colonie ne gagne les étages.' },
        { t: 'Syndics et gardiens', x: 'Caves, cours et bacs traités avec les logements concernés, propriétaires absents prévenus à l’avance, liste des portes ouvertes et de celles à reprogrammer.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement de Paris 1er sans cafards, même quand il est vide',
      items: [
        { t: 'Avant de partir', x: 'Videz le réfrigérateur, sortez les poubelles, fermez les bondes et laissez un piège collant sous l’évier. Il racontera ce qui s’est passé en votre absence.' },
        { t: 'Pendant l’absence', x: 'Confiez une clé à une personne de confiance, chargée de faire couler l’eau et de regarder le piège une fois par mois.' },
        { t: 'Au retour', x: 'Inspectez la cuisine de nuit, lampe éteinte pendant une heure puis allumée d’un coup : les blattes sont actives dans l’obscurité.' },
        { t: 'À chaque livraison', x: 'Ouvrez les colis près de l’entrée et descendez l’emballage. Un appareil d’occasion se vérifie grille arrière comprise.' },
        { t: 'À chaque chantier', x: 'Quand un plombier perce un plancher, demandez que le tour du tuyau soit refermé avant la pose du meuble.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 1er (75001) : un service à assurer, des hôtes qui arrivent',
      paras: [
        'Une salle qui ouvre ce soir, des voyageurs attendus demain, un nourrisson à la maison : dites-le dès le premier message. Notre équipe classe ces **urgences** en tête, sept jours sur sept, et vous indique tout de suite les gestes à faire ou à éviter.',
        'Le numéro est le **07 68 07 72 19**, et WhatsApp fonctionne aussi pour les photos. Dites-nous où entrer et qui demander : votre **exterminateur** viendra de Saint-Maurice avec le gel, la vapeur et le pulvérisateur, prêt à travailler dès qu’il aura trouvé le foyer.',
      ],
    },
    mairieNote: 'Le 1er dépend de la mairie de **Paris Centre**, commune aux quatre premiers arrondissements depuis 2020. Pour des cafards dans un immeuble privé, l’interlocuteur de départ reste le **syndic** ou le **bailleur**, saisi par écrit. Si l’insalubrité persiste malgré vos courriers, la mairie peut vous orienter vers le service compétent.',
  },
}

export default fiche
