// Dépigeonnage à Paris 2e (26/12/2026). Angle : passages couverts et verrières, garder la lumière et fermer la porte aux oiseaux.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-2.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75102', 'Paris 2e Arrondissement')
const WIKI_2E = wiki('2e arrondissement de Paris', 'superficie, quartiers, espaces verts, Paris Centre')

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Un toit de verre, une boutique dessous, un pigeon dessus. Le 2e est l’arrondissement des passages couverts, et l’oiseau y trouve deux mondes : le faîtage au soleil, la charpente au sec. Nous protégeons l’un, nous fermons l’autre, et la lumière continue de tomber sur les vitrines.',
  societe: {
    titre: 'Dépigeonnage à Paris 2e (75002) : une société qui commence par le toit de verre',
    paras: [
      'Une verrière salie prévient tard. Vue d’en bas, elle paraît seulement un peu terne ; vue d’en haut, elle porte déjà une croûte le long de l’arête. C’est pourquoi notre **société de dépigeonnage** demande, dès le premier échange, une photo prise depuis une fenêtre d’étage. On y distingue ce que le promeneur ignore : le perchoir, la gouttière engorgée, le carreau manquant par lequel l’oiseau passe à l’intérieur.',
      'Le 2e tient sur **99 hectares**, ce qui en fait le plus petit arrondissement de la capitale. Les immeubles se touchent, les cours sont étroites, et les toits composent un relief continu où un pigeon se déplace sans jamais descendre. Traiter une verrière sans jeter un œil aux deux bâtiments qui la bordent serait donc une économie trompeuse.',
      'Partis de **Saint-Maurice**, nous intervenons aussi bien le dimanche que le mardi, au même prix. Pendant la visite, d’autres traces peuvent apparaître : des crottes sombres dans une réserve renvoient à notre page [dératisation à Paris 2e](/deratisation/paris-2), un insecte brun derrière un four à celle des [cafards à Paris 2e](/cafards/paris-2). Chaque nuisible garde son traitement, on ne mélange pas les genres.',
    ],
  },
  chiffres: [
    { valeur: '99 hectares', texte: 'pour tout le 2e, le plus petit arrondissement de Paris. Les toits se suivent, et l’oiseau passe de l’un à l’autre en quelques battements d’ailes.', source: WIKI_2E },
    { valeur: '2 squares', texte: 'publics seulement, Louvois et Jacques-Bidault : le 2e est le moins doté en espaces verts. Faute d’arbres, tout se joue sur les immeubles.', source: WIKI_2E },
    { valeur: '7 ou 8 couvées', texte: 'par an, au plus, pour un couple de bisets. Une charpente laissée ouverte peut donc abriter plusieurs nichées de suite.', source: WIKI_BISET },
    { valeur: '135 €', texte: 'd’amende, c’est ce que risque la personne qui nourrit les pigeons dans Paris, même avec de bonnes intentions.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Verrières, colonnes, terrasses : la carte des perchoirs à Paris 2e',
    intro: 'D’un passage de 1799 à une façade néo-égyptienne, le 2e change de décor tous les cent pas. Les points à inspecter changent aussi.',
    zones: [
      {
        nom: 'Le passage des Panoramas',
        texte: 'Ouvert en **1799**, il aligne tables et boutiques sous une verrière étroite. Les repas se prennent à l’abri, les miettes aussi. Si un oiseau s’y introduit, il tourne sans trouver la sortie et finit sur un câble ou une enseigne. Notre premier geste consiste à chercher l’entrée : une vitre fendue, un châssis entrebâillé, un joint disparu. Tant qu’elle existe, chasser l’intrus ne sert qu’à préparer le suivant.',
        photo: photoVille('paris-2', 'passage-des-panoramas.jpg', 'Le passage des Panoramas, ses vitrines et ses tables de restaurant', 'Le **passage des Panoramas** : des tables sous le verre, donc des miettes à l’abri de la pluie.', 'Nicolas Vigier', 'CC0', 'https://commons.wikimedia.org/wiki/File:Passage_des_Panoramas_01.jpg'),
      },
      {
        nom: 'La galerie Vivienne',
        texte: 'Mosaïques au sol, arcades, toit vitré : la **galerie Vivienne**, de 1823, n’admet pas l’à-peu-près. Un filet tendu sous la verrière casserait la perspective. On travaille plutôt **par l’extérieur**, sur l’arête et les rives du toit, là où personne ne passe à part le couvreur. Les immeubles qui entourent la galerie ont, eux, leurs propres rebords sur cour, à examiner dans la même visite.',
        photo: photoVille('paris-2', 'galerie-vivienne.jpg', 'La galerie Vivienne, ses arcades, sa verrière et ses mosaïques', 'La **galerie Vivienne** : la protection se place dehors, sur le toit, pour laisser le décor intact.', 'Benh Lieu Song', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Galerie_Vivienne,_12_March_2015.jpg'),
      },
      {
        nom: 'La Bourse et le quartier Gaillon',
        texte: 'Le **palais Brongniart** et sa colonnade donnent l’échelle : de la pierre, de la hauteur, des entablements profonds. Les immeubles de bureaux du voisinage reprennent ce vocabulaire en plus petit. Quand ces étages se vident, le soir ou le week-end, les corniches retrouvent un silence qui peut plaire aux oiseaux. Pour un gestionnaire, le bon réflexe est d’inspecter les appuis du **dernier niveau occupé**, là où l’on ouvre le moins.',
        photo: photoVille('paris-2', 'palais-brongniart.jpg', 'La façade à colonnes de l’ancienne Bourse de Paris', 'Le **palais Brongniart** : colonnes et entablements, un relief que les immeubles voisins déclinent en corniches.', 'Arthur Weidmann', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Palais_Brongniart_Facade.jpg'),
      },
      {
        nom: 'La rue Montorgueil',
        texte: 'Primeurs, boulangeries, fromagers, restaurants : la **rue Montorgueil** est piétonne et gourmande. Au-dessus des stores, des balcons garnis, des garde-corps de fer et des jardinières. Un oiseau peut manger en bas, se reposer au premier et observer depuis le second. Le dépigeonnage se pense ici en vertical : le commerçant s’occupe de l’enseigne, l’occupant du premier, de son balcon, et les deux ont intérêt à se parler.',
        photo: photoVille('paris-2', 'rue-montorgueil.jpg', 'Les terrasses de la rue Montorgueil au pied d’immeubles anciens', 'La **rue Montorgueil** : du pavé au deuxième étage, chaque niveau peut jouer un rôle dans la journée d’un pigeon.', 'Jean-Christophe Benoist', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_-_Rue_Montorgueil.JPG'),
      },
      {
        nom: 'Le Sentier et la place du Caire',
        texte: 'La déesse Hathor veille sur la **place du Caire**, et sa coiffe pourrait faire un rebord très convenable. Autour, l’ancien quartier du textile garde des ateliers, des entrepôts et des cours resserrées. Une réserve à demi abandonnée, une imposte sans vitre, un puits de jour jamais nettoyé : de tels volumes peuvent servir longtemps avant qu’on ne s’en aperçoive. Une inspection des étages peu utilisés rapporte plus qu’une rangée de pics posée au hasard.',
        photo: photoVille('paris-2', 'place-du-caire.jpg', 'Le visage sculpté de la déesse Hathor sur la façade néo-égyptienne de la place du Caire', 'Place **du Caire** : même un visage sculpté offre une tablette, et il faut une protection à sa mesure.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Place_du_Caire_detail.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Sur la verrière ou dessous : identifier l’occupant et ses traces dans le 2e',
    intro: 'Un arrondissement presque sans arbres ne reçoit pas tout à fait les mêmes oiseaux qu’un quartier de jardins. Commencez par le plus probable.',
    items: [
      {
        nom: 'Le biset : ici, le premier suspect',
        texte: 'Il aime la pierre, le métal, les poutres, tout ce qui ressemble à une **corniche rocheuse**. Une charpente de passage lui offre de l’ombre et une vue dégagée. Son cou brille de reflets verts et mauves, et il se déplace en couple ou en groupe. S’il marche calmement sur un châssis vitré, c’est qu’il connaît la place.',
        photo: { ...PH_BISET, legende: 'Le **biset** des trottoirs : le soir venu, il lui faut un support dur et couvert.' },
      },
      {
        nom: 'Le ramier : un visiteur plus rare sur les toits',
        texte: 'Ce grand pigeon à la **poitrine rose** préfère les branches. Avec deux petits squares, le 2e lui en propose peu ; en revanche, un balcon planté de la rue Montorgueil peut lui convenir. Deux plaques blanches encadrent son cou quand il est adulte. S’il couve dans un bac, on lui laisse finir sa saison, puis on protège l’emplacement.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier** au nid : sans branche à proximité, une jardinière dense peut faire office d’arbre.' },
      },
      {
        nom: 'Le nid : dans un coin de charpente',
        texte: 'Sous une verrière, le nid se devine par ce qui tombe : une plume, un brin de paille, une coulure. Avant de lever une échelle, on vérifie s’il est habité. **Œufs ou oisillons signifient attente**, la loi protège les uns et les autres. Le biset couve de 16 à 19 jours, et ses petits commencent à voler après leur cinquième semaine.',
        photo: { ...PH_NID, legende: 'Un nid et sa **ponte** : dans un bac ou sur une poutre, la règle reste identique, on patiente.' },
      },
      {
        nom: 'La fiente : elle éteint la lumière',
        texte: 'Sur le verre, le dépôt coupe le jour. Dans la gouttière, il retient l’eau. Sur le sol d’un passage, il fait glisser. Quand il sèche, il se réduit en **poussière**, et c’est à ce moment qu’il peut transmettre l’ornithose à celui qui la respire. Un coup de chiffon sec sur une vitre haute, au-dessus de clients attablés, est donc une très mauvaise idée.',
        photo: { ...PH_FIENTES, legende: 'Un **amas sec** : sur un châssis vitré, on le mouille avant de le toucher.' },
      },
    ],
  },
  local: {
    titre: 'Passages couverts du 2e : comment un pigeon apprend à vivre sous le verre',
    paras: [
      'Une verrière, c’est d’abord une ligne. L’arête du toit, haute et dégagée, sert de poste d’observation. En contrebas, le chéneau garde un peu d’eau. Entre les deux, le verre glisse et n’intéresse personne. L’oiseau utilise donc **deux bandes étroites**, et c’est une bonne nouvelle : il n’y a pas à couvrir toute la surface, seulement ces lignes-là.',
      'L’intérieur pose un problème différent. Le vent ne souffle pas, la pluie ne tombe pas, les poutrelles forment des angles tranquilles. Un oiseau entré par accident s’épuise ; un autre, plus à l’aise, s’installe. La différence se voit au bout de deux jours. S’il ressort et revient par le même trou, il a pris ses habitudes, et le **trou** doit être fermé, une fois l’animal dehors.',
      'Reste la question que tout le monde pose : et la lumière ? Un câble fin ou des pics à tige mince, placés sur l’arête, projettent une ombre qui se perd. Un filet horizontal, lui, retient les feuilles et finit par faire écran. Nous le réservons aux cours ouvertes, pas aux passages vitrés. Il faut enfin que la verrière puisse être **lavée et réparée** : une protection qui interdit l’entretien ne tiendra pas deux hivers.',
      'Un passage, c’est aussi plusieurs propriétaires, des commerces au sol, des logements au-dessus. Une décision prise par un seul s’arrête à sa travée. Avant de chiffrer, nous demandons **qui gère le toit**, qui possède les murs et qui a la clé de l’accès. La réponse évite un devis inutile, et elle ouvre parfois la voie à une dépense partagée.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage d’une verrière ou d’un balcon à Paris 2e (75002) : le déroulé',
    etapes: [
      { t: 'Chercher l’entrée', x: 'On suit les traces à rebours, de la tache au perchoir, du perchoir à l’ouverture. Vos photos suffisent pour un balcon ou un appui, proposés **dès 150 € TTC** avec la pose. Pour un passage, une cour ou un toit, la réponse vient sur devis ; la page [prix du dépigeonnage](/tarifs/pigeons) détaille ce qui compte.' },
      { t: 'Protéger ce qui est dessous', x: 'Tables, vitrines, passants : la zone est dégagée avant qu’on ne touche au dépôt. En cas d’activité, l’intervention se cale **avant l’ouverture**. L’accès en hauteur est étudié au devis, nacelle si besoin.' },
      { t: 'Nettoyer au mouillé', x: 'Gants, combinaison, masque, pulvérisation d’eau à faible pression : le dépôt se décolle sans s’envoler. Les débris qui encombrent le bord du chéneau partent en même temps, sinon l’eau débordera à la première averse. Désinfection, puis séchage.' },
      { t: 'Fermer et protéger', x: 'La maille rigide bouche l’ouverture, le câble ou les pics occupent l’arête. Un dernier contrôle vérifie que la vitre s’ouvre, que l’eau s’écoule et que la lumière passe. La pose est **couverte un an**.' },
    ],
  },
  cas: {
    titre: 'Pourquoi l’exterminateur n’a rien à faire sous une verrière du 2e : cinq situations types',
    cas: [
      { t: 'Le pigeon prisonnier du passage', x: 'Imaginons un dimanche, boutiques fermées, un oiseau qui se cogne au vitrage. On éteint, on ouvre l’extrémité la plus claire, on s’éloigne. Une fois l’animal sorti, la recherche commence : c’est une vitre cassée derrière une enseigne qui explique tout.' },
      { t: 'L’ancien atelier devenu bureau', x: 'Cas type au Sentier : grand plateau, toit en sheds, goutte d’eau sur un clavier. Le coupable est un chéneau rempli de plumes. Retirer le bouchon, désinfecter, poser un câble sur l’arête : le traitement est complet, sans toucher aux vitres.' },
      { t: 'La boulangerie au store fleuri', x: 'Supposons un store, une jardinière au-dessus, un rebord entre les deux. Chacun accuse l’autre. Des pics sur le coffre du store et un filet autour de la jardinière règlent les deux moitiés du problème, à condition d’être posés dans la même matinée.' },
      { t: 'La salle de restaurant sous verre', x: 'Situation inventée : à midi, une ombre immobile au plafond, des clients qui lèvent les yeux. L’exploitant loue la salle, pas le toit. Il prévient donc le bailleur, photos à l’appui, et demande un devis où l’accès par la cour est prévu.' },
      { t: 'La chambre sur puits de jour', x: 'Une fenêtre qui ne reçoit jamais le soleil, un appui d’étage en étage jusqu’en bas. Si les oiseaux occupent trois niveaux, un filet en partie haute ferme le puits d’un coup. S’ils n’en occupent qu’un, quelques pics suffisent. Une société de dépigeonnage sérieuse compte avant de décider.' },
    ],
  },
  quiPaie: {
    titre: 'Qui finance un dépigeonnage dans un passage ou un immeuble du 2e ?',
    paras: [
      '**Le toit vitré** suit le régime du bâtiment auquel il appartient. Copropriété, société propriétaire, bailleur unique : seul le règlement ou le bail permet de le savoir. Demandez au syndic ou au gestionnaire avant de payer quoi que ce soit, car le commerçant installé dessous n’a pas toujours le droit d’y faire poser du matériel.',
      '**Votre balcon et votre terrasse** vous reviennent pour l’entretien ordinaire. Un locataire doit les garder propres et veiller à l’écoulement des eaux, d’après la liste des réparations locatives. S’il veut un filet fixé au mur, il lui faut un écrit du bailleur. Ce dernier peut trouver avantage à payer la pose : elle reste dans le logement après le départ de l’occupant.',
      '**Le voisin au sac de graines**, lui, ne finance rien mais coûte à tout le monde. Le règlement sanitaire de Paris interdit de déposer de la nourriture pour les pigeons, cour comprise. Commencez par une conversation, poursuivez par une note du syndic. Le partage des frais, pour chaque nuisible, est résumé dans [qui paie, du locataire à la copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment protéger une verrière des pigeons à Paris 2e ?', a: 'On équipe l’arête et les rives, pas le verre. Un câble tendu ou des pics étroits occupent ces deux lignes de perchage, après un nettoyage humide. Les carreaux cassés sont fermés, et l’accès pour laver les vitres reste libre.' },
    { q: 'Un pigeon est coincé dans un passage couvert : que faire ?', a: 'Réduisez l’éclairage, ouvrez la sortie la plus lumineuse et éloignez les curieux. L’oiseau se dirige vers le jour quand il n’est pas poursuivi. S’il reste au sol ou traîne une aile, déposez-le dans un carton aéré et appelez un centre de soins pour animaux sauvages.' },
    { q: 'Qui est responsable du toit d’un passage couvert du 2e ?', a: 'Le ou les propriétaires du bâtiment, représentés par un syndic ou un gestionnaire. Le locataire d’une boutique signale le problème par écrit, avec des photos. Évitez de commander seul : une pose sur un toit qui n’est pas le vôtre peut vous être reprochée.' },
    { q: 'Quel est le tarif d’un dépigeonnage dans le 2e arrondissement ?', a: 'Pour un rebord ou un balcon, comptez **à partir de 150 € TTC**, matériel posé. Verrière, cour, charpente et toiture demandent un devis gratuit, car il faut connaître la longueur à équiper et le chemin d’accès ([page des tarifs](/tarifs/pigeons)).' },
    { q: 'Le filet assombrit-il un passage ou une cour vitrée ?', a: 'Une maille propre laisse passer le jour. C’est l’entretien qui fait la différence : posée à plat au-dessus d’un toit de verre, elle retient les feuilles. Nous préférons alors le câble sur l’arête, et gardons le filet pour les cours à ciel ouvert.' },
    { q: 'Il y a peu d’arbres dans le 2e : pourquoi y voit-on des pigeons ?', a: 'Parce que le biset n’a pas besoin d’arbres. Son espèce vient des falaises, et un quartier de pierre et de zinc lui en rappelle le relief. L’arrondissement ne possède que deux squares publics, mais des rebords à chaque étage.' },
    { q: 'Mon commerce de la rue Montorgueil est sali chaque matin : quelle solution ?', a: 'Repérez d’où tombe la salissure avant de nettoyer. Store, enseigne ou balcon du premier ? Selon la réponse, la pose vous revient ou concerne le voisin du dessus. Des bacs fermés et un trottoir balayé après la fermeture complètent la protection.' },
    { q: 'Des oiseaux nichent dans une réserve vide du Sentier : comment procéder ?', a: 'N’ouvrez pas tout d’un coup. Regardez s’il y a des œufs ou des jeunes, et si oui, gardez leur passage libre jusqu’à l’envol. Le local est ensuite humidifié, vidé, désinfecté, puis l’ouverture est grillagée.' },
    { q: 'Combien de temps un nid occupé retarde-t-il la pose ?', a: 'Additionnez la fin de la couvaison, de 16 à 19 jours au total, et un peu plus de cinq semaines jusqu’aux premiers vols. Selon le stade observé, l’attente va de quelques jours à près de deux mois. Une photo datée permet d’estimer.' },
    { q: 'Puis-je déplacer un nid de pigeon de quelques mètres ?', a: 'Non, s’il contient des œufs ou des petits : c’est interdit, et les parents ne suivraient pas forcément. S’il est vide et abandonné par des bisets, il peut être enlevé. Les étapes sont décrites dans [enlever un nid de pigeon de son balcon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Proposez-vous la capture ou la stérilisation des pigeons ?', a: 'Non, aucune des deux. Nous modifions le lieu, pas l’animal. Une arête occupée par un câble ou une ouverture grillagée n’a plus d’intérêt pour lui, et il choisit un autre endroit sans que nous ayons eu à le toucher.' },
    { q: 'Le bruit d’un ultrason chasse-t-il les pigeons d’un passage ?', a: 'Nous n’en posons pas. L’oiseau s’habitue à une gêne qui ne se transforme jamais en obstacle, et un appareil sonore dans un lieu fermé dérange d’abord les occupants. Une barrière bien fixée reste efficace jour et nuit, en silence.' },
    { q: 'La fiente tombée sur une table de restaurant est-elle dangereuse ?', a: 'Fraîche, elle se retire au papier humide, puis la surface est lavée et désinfectée : le risque reste faible. Jetez les aliments touchés. Ce qui doit alerter, c’est le dépôt ancien au-dessus, qui s’effrite et tombe en poussière sur la salle.' },
    { q: 'Pourquoi ne pas aspirer les fientes sèches ?', a: 'Un aspirateur domestique rejette une partie des particules fines dans la pièce. Mouillez, ramassez, enfermez dans un sac, puis lavez. Le port de gants et d’un masque FFP2 est recommandé dès que le dépôt est épais, comme l’explique notre [guide des fientes](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Ma gouttière déborde sur la verrière : est-ce lié aux pigeons ?', a: 'Peut-être. Plumes, brindilles et fientes forment un bouchon là où la descente commence. Il faut retirer ce bouchon, protéger le bord du chéneau et faire poser une crapaudine. Si l’eau continue de passer, c’est un travail de couvreur.' },
    { q: 'Faut-il fermer le passage pendant l’intervention ?', a: 'Rarement en entier. Une travée est balisée, traitée, rendue, puis on avance. Travailler tôt évite de déplacer les tables. L’organisation retenue figure sur le devis pour que chaque boutique puisse s’y préparer.' },
    { q: 'Combien de temps faut-il prévoir pour un balcon du 2e ?', a: 'Quelques heures couvrent en général le lavage, le séchage et la pose. Une cour ou un toit vitré prend plus longtemps, surtout s’il faut attendre une fermeture. Videz le balcon la veille, vous gagnerez du temps des deux côtés.' },
    { q: 'La mairie peut-elle agir contre les pigeons d’un immeuble du 2e ?', a: 'Pas sur une propriété privée. La mairie de Paris Centre s’occupe de quatre arrondissements et oriente les habitants ; les travaux d’un toit ou d’une cour relèvent du propriétaire. Un dépôt de graines dans la rue, en revanche, la concerne.' },
    { q: 'Travaillez-vous dans les arrondissements autour du 2e ?', a: 'Oui. Voyez [le dépigeonnage à Paris 1er](/depigeonnage/paris-1), [à Paris 9e](/depigeonnage/paris-9) ou [à Paris 10e](/depigeonnage/paris-10) ; le 3e est lui aussi limitrophe. Partout ailleurs dans la région, référez-vous à notre page [service pigeons](/services/pigeons).' },
    { q: 'Quelles informations donner pour un devis sur verrière ?', a: 'La longueur approximative, l’étage d’où l’on voit le toit, l’existence d’une trappe ou d’une échelle, et deux photos, dessus et dessous. Transmettez-les au **07 68 07 72 19** par WhatsApp. Le chiffrage est gratuit et ne vous oblige à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_2E,
    wiki('Passage des Panoramas', 'ouverture en 1799'),
    wiki('Galerie Vivienne', 'création en 1823'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Dépigeonnage à Paris 2e (75002) : ce qu’il faut retenir en une minute',
      points: [
        '**Arête et chéneau** : les deux lignes à protéger sur un toit vitré.',
        '**Une vitre manquante** vaut une porte ouverte, on la cherche en premier.',
        '**Oiseau à l’intérieur** : il sort d’abord, on ferme ensuite.',
        '**Œufs, petits** : la loi impose d’attendre leur départ.',
        '**Rien de sec** : le dépôt se mouille avant d’être touché.',
        '**Toit partagé** : on identifie le décideur avant le devis.',
        '**Balcon ou rebord dès 150 € TTC**, pose incluse, avec un an de garantie ([tout sur les prix](/tarifs/pigeons)).',
      ],
    },
    barometre: 'La taille du 2e, ses squares, le rythme des couvées : ces données sont publiques et leur origine figure en bas de page. Notre article [balcon, filet et nettoyage](/blog/depigeonnage-balcon-filet-nettoyage) montre, lui, un vrai chantier étape par étape.',
    interventionNote: 'Sous une charpente, un moineau ou une hirondelle peuvent aussi avoir leur nid. Ces espèces sont protégées et leur accès doit rester libre. Prenez une photo et comparez avec [notre page d’identification](/identifier-nuisible) avant de boucher la moindre ouverture.',
    methodes: {
      titre: 'Traitement anti-pigeons à Paris 2e : à chaque forme de toit sa réponse',
      intro: 'Ligne, trou, volume, surface : classez votre problème dans l’une de ces quatre familles, et la solution se dessine presque seule.',
      items: [
        { t: 'Une ligne : le câble', x: 'Arête de verrière, main courante, bord de chéneau. Un fil d’inox bien tendu rend la place instable. Il ne retient ni feuille ni neige et se démonte pour changer un carreau.' },
        { t: 'Une bande étroite : les pics', x: 'Dessus d’enseigne, coffre de store, tablette de fenêtre. La base suit la longueur du support sans interruption, et les tiges dépassent assez pour qu’un pigeon n’ait pas où mettre les pattes.' },
        { t: 'Un trou : la maille rigide', x: 'Carreau absent, bouche d’aération, trappe de comble. Un grillage vissé sur un cadre ferme le passage et laisse circuler l’air. Il est posé en dernier, quand on est certain que tout le monde est sorti.' },
        { t: 'Un volume ouvert : le filet', x: 'Cour, puits de jour, balcon profond. Le câble périphérique porte la maille, qui doit rester plate comme une peau de tambour. Un accès peut être ménagé pour l’entretien des climatiseurs.' },
        { t: 'Une surface salie : le nettoyage', x: 'Châssis, sol de cour, plancher de comble. Tout se fait à l’humide, avec évacuation en sacs et désinfection finale. Sans protection derrière, ce travail est à recommencer.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des pigeons à Paris 2e avec nous : ce qui change',
      items: [
        { t: 'On regarde d’en haut', x: 'La photo depuis l’étage fait partie de la première demande. Elle évite de protéger la mauvaise ligne.' },
        { t: 'On pense à l’entretien', x: 'Un vitrier ou un couvreur devra revenir un jour. La protection est conçue pour s’écarter ou se démonter.' },
        { t: 'On parle au bon interlocuteur', x: 'Exploitant, bailleur, syndic : le devis précise la partie concernée, ce qui raccourcit la discussion entre eux.' },
        { t: 'On travaille boutiques fermées', x: 'Tôt, tard, le dimanche : les passages ont leurs heures creuses, et elles ne coûtent pas plus cher.' },
        { t: 'On laisse l’oiseau vivre', x: 'Aucune méthode douloureuse. Un pigeon enfermé est libéré avant la fermeture, un nid occupé est respecté.' },
        { t: 'On annonce les limites', x: 'Une vitre à remplacer ou une charpente à reprendre ne relèvent pas de notre métier. Nous le signalons, nous ne le facturons pas.' },
      ],
    },
    attente: {
      titre: 'Verrière ou cour salie dans le 2e : tenir jusqu’à l’intervention',
      faire: [
        'Déplacer **tables et marchandises** qui se trouvent sous la zone.',
        'Prendre une vue **depuis un étage**, fenêtre ouverte et bras rentré.',
        'Repérer la **vitre fendue** ou le châssis qui ferme mal.',
        'Avertir par écrit le **gestionnaire du toit**, photo jointe.',
        'Essuyer au papier **humide** ce qui vient de tomber.',
      ],
      eviter: [
        'Marcher sur une **verrière**, même pour un instant.',
        'Boucher l’ouverture alors qu’un oiseau est **encore dedans**.',
        'Frapper le vitrage pour **faire peur** à l’animal.',
        'Balayer le passage **à sec** devant les clients.',
        'Suspendre des **rubans brillants** en espérant un effet durable.',
      ],
      note: 'Un bruit de pattes dans un plafond de boutique ne vient pas forcément du toit. L’article [bruits dans un faux plafond](/blog/bruits-faux-plafond-quel-animal) compare le pas d’un oiseau et celui d’un rongeur.',
    },
    tarifsIntro: 'Dans le 2e, le prix varie surtout avec le chemin à parcourir : une fenêtre qui donne sur le perchoir simplifie tout, un toit sans trappe complique la visite. La longueur à équiper et l’état du vitrage comptent ensuite.',
    garantie: {
      titre: 'Verrière, store, balcon : une garantie d’un an sur chaque pose',
      paras: [
        'Un pigeon chassé d’une arête peut essayer le chéneau, puis la rive opposée. Observez ces deux endroits pendant une quinzaine. Si l’un d’eux devient son nouveau siège parce que la protection s’arrête trop tôt, écrivez-nous : l’**ajustement** entre dans la garantie, sur la partie que nous avons équipée.',
        'Sur un toit vitré, deux ennemis guettent le matériel, les feuilles et les interventions des autres corps de métier. Profitez du lavage annuel des vitres pour demander qu’on contrôle la tension du câble. Un cliché pris au même endroit chaque automne permet de comparer.',
      ],
    },
    pros: {
      titre: 'Passages, ateliers, restaurants du 2e : protéger l’activité autant que le toit',
      intro: 'Un sol glissant est une urgence, un sol taché un manque à gagner. Un étal souillé, une salle assombrie : dans un quartier de commerce, le dépigeonnage protège aussi le chiffre du jour.',
      items: [
        { t: 'Boutiques de passage couvert', x: 'Nous distinguons ce qui se règle à votre niveau, enseigne ou store intérieur, de ce qui dépend du toit. Vous repartez avec une demande claire à transmettre au bailleur.' },
        { t: 'Restaurants et métiers de bouche', x: 'La protection passe au-dessus des tables et des étals, le nettoyage se fait hors présence d’aliments. Les horaires de livraison servent de repère pour choisir le créneau.' },
        { t: 'Ateliers et entrepôts', x: 'Portes hautes, impostes, quais intérieurs : on ferme les entrées en gardant l’aération et la manutention. Les cartons touchés par les fientes sont isolés avant le nettoyage.' },
        { t: 'Bureaux et administrateurs de biens', x: 'Un même devis peut réunir verrière, corniche et courette, avec un ordre de passage. Notre espace [professionnels](/professionnels) présente les autres services pour les locaux.' },
      ],
    },
    prevention: {
      titre: 'Garder un toit de verre propre dans le 2e : cinq habitudes d’immeuble',
      items: [
        { t: 'Un tour de toit au printemps', x: 'Depuis une fenêtre, quelqu’un vérifie l’arête, les joints et les carreaux. Cinq minutes, une photo, et l’on sait si la saison commence bien.' },
        { t: 'Un chéneau vidé', x: 'De l’eau qui stagne attire l’oiseau et fatigue le zinc. Confiez ce nettoyage à un professionnel habitué à ces accès.' },
        { t: 'Une réserve fermée', x: 'Les étages dormants demandent une visite et une fenêtre en état. Un local oublié devient un abri pour toute une saison.' },
        { t: 'Des repas ramassés', x: 'Sous un passage, la miette ne craint pas la pluie : elle reste jusqu’au balayage. Elle intéresse aussi les rongeurs, comme le rappelle [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
        { t: 'Un carreau remplacé vite', x: 'Un morceau de carton fait illusion une semaine. Un vrai vitrage, ou une grille en attendant, évite un nid et une intervention.' },
      ],
    },
    urgence: {
      titre: 'Quand un pigeon devient une urgence à Paris 2e (75002)',
      paras: [
        'Un morceau de verre qui menace, une descente bouchée au-dessus d’un comptoir, un oiseau affolé dans une salle ouverte au public : voilà une vraie **urgence**. Écartez les personnes de l’aplomb, coupez l’accès et téléphonez. Si la vitre risque de tomber, les pompiers passent avant nous. Pour une verrière simplement grise, un rendez-vous dans la semaine convient très bien.',
        'Une seule ligne, **07 68 07 72 19**, et quelqu’un vous répond y compris le samedi soir. Nous vous indiquons les gestes utiles, puis le créneau possible. Aucun supplément ne s’ajoute pour un jour férié.',
      ],
    },
    mairieNote: 'L’ancienne mairie du 2e ne gère plus l’arrondissement seule : depuis 2020, tout passe par **Paris Centre**. Ce service ne nettoie ni les toits ni les cours privés. Tournez-vous vers le **gestionnaire du passage** ou le **syndic** de l’immeuble, et gardez la Ville pour les dépôts de nourriture sur la voie publique.',
  },
}

export default fiche
