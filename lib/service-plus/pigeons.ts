// Page service /services/pigeons (22/12/2026) : guide, tableau, chiffres clés, sources et questions ajoutées.
// Chaque chiffre a été lu le 22/12/2026 sur la page citée (Ville de Paris, Service Public, INRS, Wikipédia).
// À ne pas concurrencer : /tarifs/pigeons (prix), /blog/nid-de-pigeon-balcon-enlever (loi, nid),
// /blog/depigeonnage-balcon-filet-nettoyage (chantier). Aucune entreprise, aucun média, aucune personne.
import type { BlocChiffres, BlocSources } from '@/components/ChiffresSources'
import type { SectionGuide } from '@/components/MethodesService'

const PARIS = 'https://www.paris.fr/pages/pigeons-demelez-le-vrai-du-faux-sur-ces-oiseaux-des-villes-7515'
const SP = 'https://www.service-public.gouv.fr/particuliers/vosdroits/F34920'
const INRS = 'https://www.inrs.fr/risques/zoonoses/prevention.html'
const WIKI = 'https://fr.wikipedia.org/wiki/Pigeon_biset'

export const TABLEAU_PIGEONS = {
  titre: 'Balcon, rebord, toiture, cour : quelle protection anti-pigeons choisir ?',
  intro: 'La bonne solution dépend de la forme de l’endroit et de ce que les oiseaux y font : se poser quelques minutes, dormir, ou nicher.',
  head: ['Endroit', 'Ce que font les pigeons', 'Protection conseillée', 'À prévoir'],
  rows: [
    ['Rebord de fenêtre, appui', 'Ils se posent et salissent la façade', 'Pics en inox sur toute la largeur', 'Nettoyage du support avant collage'],
    ['Balcon, loggia', 'Ils nichent derrière un pot ou un meuble', 'Filet tendu sur mesure', 'Accord de la copropriété si le filet se voit'],
    ['Corniche, bandeau, enseigne', 'Ils s’alignent en hauteur', 'Pics ou câble électrique discret', 'Accès en hauteur, nacelle si besoin'],
    ['Cour, puits de lumière', 'Ils y dorment à l’abri du vent', 'Filet horizontal ou vertical', 'Trappe d’accès pour l’entretien'],
    ['Toiture, combles', 'Ils entrent par une ouverture', 'Grillage et fermeture des passages', 'Vérifier qu’aucun oiseau n’est enfermé'],
    ['Dessous de climatiseur', 'Ils nichent à l’abri, au chaud', 'Fermeture du pourtour ou pics', 'Garder l’aération de l’appareil'],
  ],
}

export const GUIDE_PLUS_PIGEONS: SectionGuide[] = [
  {
    titre: 'Dépigeonnage à Paris et en Île-de-France : comment se passe notre intervention ?',
    texte: [
      'Le **dépigeonnage** consiste à faire partir les pigeons d’un bâtiment, à nettoyer ce qu’ils ont laissé, puis à leur fermer l’accès. Les trois étapes vont ensemble : un balcon nettoyé sans protection est réoccupé, et des pics collés sur des fientes se décrochent.',
      'Tout commence par une **photo du balcon, de la façade ou de la cour**. Elle montre la profondeur du rebord, la hauteur et l’ampleur des salissures. Nous répondons en 5 minutes, avec un prix pour les cas simples et une visite pour les façades et les toitures.',
      'Le jour de la pose, le technicien protège les abords, humidifie et retire les fientes, désinfecte, puis installe la protection. Il termine par un contrôle depuis le sol et depuis le logement : il ne doit rester **aucun espace libre**, car un pigeon exploite le moindre passage oublié.',
    ],
    liste: [
      '**Avant** : photo, dimensions, étage, présence éventuelle d’œufs ou de jeunes.',
      '**Pendant** : zone balisée, tenue de protection, déchets en sacs fermés.',
      '**Après** : contrôle visuel, conseils d’entretien, retour si les oiseaux trouvent un contournement.',
    ],
  },
  {
    titre: 'Quelle société de dépigeonnage pour une façade ou une toiture ?',
    texte: [
      'Une façade se traite rarement depuis une fenêtre. Il faut décider du **moyen d’accès** (escabeau, corde, nacelle), protéger les passants et choisir des fixations adaptées à la pierre, au zinc, à la brique ou à l’enduit. C’est l’objet de l’étude technique remise avec le devis.',
      'Demandez toujours un **document écrit** qui précise les mètres linéaires de pics, la surface de filet, le nettoyage compris ou non, l’accès en hauteur et la garantie de pose. Avec ces cinq informations, deux propositions deviennent comparables ligne par ligne.',
      'Notre **entreprise de dépigeonnage** est basée à Saint-Maurice (94) et se déplace dans les huit départements d’Île-de-France. Elle travaille pour les particuliers, les syndics, les commerces, les écoles et les entrepôts.',
    ],
  },
  {
    titre: 'Pourquoi les pigeons choisissent votre immeuble',
    texte: [
      'Le pigeon des villes est un **pigeon biset**. À l’état sauvage, cette espèce niche dans les parois rocheuses. Pour elle, une corniche, un bandeau de façade ou un climatiseur ressemble à une falaise : un support plat, en hauteur, abrité de la pluie.',
      'La Ville de Paris estimait la population à **23 000 pigeons bisets** dans la capitale, d’après une étude de 2016 et 2017, bien loin des 100 000 que l’on imagine. Le problème ne vient donc pas d’un nombre infini d’oiseaux, mais de leur **fidélité à quelques adresses** où ils trouvent à la fois un abri et de la nourriture.',
      'Deux autres espèces vivent à Paris. Le **pigeon ramier**, plus gros, avec une tache blanche au cou, niche dans les arbres et de plus en plus dans les jardinières et les balcons. Le **pigeon colombin**, discret, préfère les cavités d’arbres et les hauteurs. Une photo suffit pour savoir lequel s’est installé, et la protection s’adapte.',
    ],
    liste: [
      '**Un abri** : balcon inoccupé, dessous de climatiseur, comble ouvert.',
      '**De la nourriture** : miettes, graines, sacs-poubelle éventrés, nourrissage par un voisin.',
      '**De la tranquillité** : volets fermés, terrasse encombrée, logement vide.',
    ],
  },
  {
    titre: 'Fientes sur la façade : des dégâts que l’on peut arrêter',
    texte: [
      'Un pigeon peut produire **jusqu’à 12 kg de fientes par an**, indique la Ville de Paris. Leur acidité attaque la pierre, et les fientes, plumes, nids ou cadavres peuvent boucher les gouttières et les conduits d’eau. Une descente pluviale obstruée déborde sur le mur : la salissure devient alors une infiltration.',
      'Sur un commerce, le trottoir glissant et l’enseigne tachée se voient avant la vitrine. Sur un parking ou une cour, ce sont les véhicules et les boîtes aux lettres. Protéger le point de pose, situé au-dessus, suffit à arrêter les chutes en dessous.',
      'Le nettoyage retire les dépôts, mais ne répare pas une pierre déjà creusée ou un zinc percé. Plus la protection est posée tôt, plus la façade est préservée.',
    ],
  },
  {
    titre: 'Nettoyage des fientes de pigeon : les précautions que nous prenons',
    texte: [
      'L’**ornithose** est une infection pulmonaire transmise à l’homme par des oiseaux infectés, dont les pigeons. L’INRS explique que les bactéries se trouvent dans les fientes et que l’on se contamine en **respirant les poussières** soulevées, y compris sur des toitures souillées.',
      'C’est pourquoi nos techniciens portent gants, combinaison et protection respiratoire, et **humidifient les dépôts avant de les retirer**. L’INRS recommande aussi de limiter les jets d’eau à haute pression et la mise en suspension des poussières : un nettoyeur à haute pression sur un tas de fientes sèches est donc une fausse bonne idée.',
      'Si vous devez nettoyer une petite salissure vous-même, aérez, portez des gants et un masque, mouillez, ramassez avec du papier absorbant, fermez le sac, puis lavez-vous les mains. Pour un balcon couvert de fientes ou des combles, laissez faire une équipe équipée ([notre chantier de balcon en photos](/blog/depigeonnage-balcon-filet-nettoyage)).',
    ],
  },
  {
    titre: 'Œufs, jeunes, nid : le bon moment pour poser la protection',
    texte: [
      'Un couple peut mener **jusqu’à 7 ou 8 couvées par an**, en général de deux œufs, et réutiliser le même nid. Les jeunes commencent à voler vers **35 à 37 jours**. Attendre une saison sans rien faire revient donc à offrir le balcon à plusieurs nichées.',
      'Quand un nid contient des **œufs ou des pigeonneaux**, nous programmons la fermeture après leur envol, pour ne jamais enfermer un oiseau vivant derrière un filet. En revanche, si le couple n’en est qu’aux premières brindilles, la pose peut se faire tout de suite. Le détail de la règle est dans notre article [nid de pigeon sur le balcon](/blog/nid-de-pigeon-balcon-enlever).',
    ],
  },
  {
    titre: 'Copropriété et syndic : organiser un dépigeonnage sans blocage',
    texte: [
      'La façade, la toiture et la cour sont des **parties communes** : la demande passe par le syndic. Un filet visible depuis la rue modifie l’aspect de l’immeuble et demande en général un vote ou une autorisation. Nous fournissons un dossier avec photos, plan de pose, couleur du filet et type de fixation.',
      'Pour un résultat durable, il faut raisonner à l’échelle de l’immeuble. Si un seul balcon est fermé, les oiseaux se décalent sur celui d’à côté. Nous repérons donc **tous les points de pose** avant de proposer un ordre de travaux : d’abord les zones de nidification, puis les perchoirs.',
      'Reste la question du **nourrissage**. Service Public rappelle qu’il est interdit d’attirer ou de nourrir les pigeons de façon habituelle quand cette pratique est une cause d’insalubrité. À Paris, la Ville indique une amende de 135 euros. Un affichage dans le hall, puis un courrier du syndic, règlent parfois le problème à sa source.',
    ],
  },
  {
    titre: 'Commerces, écoles, entrepôts : un plan anti-pigeons adapté à l’activité',
    texte: [
      'Chaque site a sa contrainte. Dans une **école**, la pose se fait pendant les congés ou un mercredi, et la cour est nettoyée en priorité. Dans un **restaurant**, la terrasse et la zone des poubelles comptent plus que la corniche du troisième étage. Dans un **entrepôt**, les pigeons entrent par les portes restées ouvertes et se perchent sur les poutres.',
      'Nous proposons un passage hors des heures d’ouverture, un balisage au sol et un compte rendu avec photos. Un contrôle annuel des pics et des filets peut être prévu : un câble détendu ou une fixation arrachée par une tempête se répare en quelques minutes si on la voit à temps.',
    ],
  },
  {
    titre: 'Ce qui ne marche pas contre les pigeons',
    texte: [
      'Un CD suspendu, un faux corbeau ou un ruban brillant surprend les oiseaux quelques jours, puis ils comprennent qu’il ne se passe rien. **Chasser à la main** produit le même résultat : le pigeon part, tourne autour de l’immeuble et revient au même endroit.',
      'Les **graines empoisonnées** et les colles sont à proscrire : elles font souffrir l’animal, touchent d’autres espèces et exposent leur auteur à des poursuites. Notre travail repose sur des **barrières physiques**, qui empêchent de se poser sans capturer ni blesser.',
    ],
    encadre: {
      titre: 'Un avis gratuit sur photo',
      texte: 'Envoyez une photo de votre balcon ou de votre façade au **07 68 07 72 19** sur WhatsApp : nous vous disons quelle protection convient, dès **150 € TTC** pour un balcon ou un rebord.',
    },
  },
]

export const CHIFFRES_PIGEONS: BlocChiffres = {
  titre: 'Pigeons des villes : 6 chiffres vérifiés pour comprendre',
  intro: 'Ils expliquent pourquoi un balcon laissé sans protection est réoccupé, et pourquoi les fientes abîment vite un bâtiment.',
  items: [
    { valeur: '23 000', texte: 'pigeons bisets estimés à Paris par une étude menée en 2016 et 2017.', source: 'Ville de Paris', href: PARIS },
    { valeur: '12 kg', texte: 'de fientes par an et par oiseau : le maximum indiqué, avec une acidité qui attaque la pierre.', source: 'Ville de Paris', href: PARIS },
    { valeur: '3 espèces', texte: 'fréquentent la capitale : pigeon biset, pigeon ramier et pigeon colombin.', source: 'Ville de Paris', href: PARIS },
    { valeur: '7 à 8 couvées', texte: 'possibles au cours d’une année pour un couple, en général de deux œufs.', source: 'Wikipédia, Pigeon biset', href: WIKI },
    { valeur: '35 à 37 jours', texte: 'avant que les jeunes ne commencent à voler : le délai à respecter avant de fermer un balcon occupé.', source: 'Wikipédia, Pigeon biset', href: WIKI },
    { valeur: '135 €', texte: 'd’amende indiquée par la Ville pour le nourrissage des pigeons à Paris.', source: 'Ville de Paris', href: PARIS },
  ],
}

export const SOURCES_PIGEONS: BlocSources = {
  items: [
    { org: 'Ville de Paris', titre: 'Pigeons : démêlez le vrai du faux sur ces oiseaux des villes (17/02/2020)', href: PARIS, date: 'consulté le 22/12/2026' },
    { org: 'Service Public (Premier ministre)', titre: 'A-t-on le droit de nourrir les pigeons ? (vérifié le 9 octobre 2025)', href: SP, date: 'consulté le 22/12/2026' },
    { org: 'INRS', titre: 'Zoonoses : prévention, dont l’ornithose', href: INRS, date: 'consulté le 22/12/2026' },
    { org: 'Wikipédia', titre: 'Pigeon biset (reproduction, nid, taille)', href: WIKI, date: 'consulté le 22/12/2026' },
  ],
}

export const FAQ_PLUS_PIGEONS: { q: string; a: string }[] = [
  { q: 'Qui appeler pour un dépigeonnage en Île-de-France ?', a: 'Allo Nuisible IDF, entreprise basée à Saint-Maurice (94), intervient à Paris et dans les sept autres départements de la région, pour un balcon, une toiture, une cour ou une façade. Un premier avis est donné sur photo au 07 68 07 72 19.' },
  { q: 'Peut-on faire partir les pigeons définitivement ?', a: 'Oui, sur la zone protégée, tant que la barrière reste en place et entière. Les oiseaux ne disparaissent pas du quartier : ils cessent d’utiliser votre balcon ou votre corniche parce qu’ils ne peuvent plus s’y poser.' },
  { q: 'Un filet empêche-t-il de profiter du balcon ?', a: 'Non. Il est tendu à l’extérieur, au ras du garde-corps, et laisse passer l’air et la lumière. Une ouverture peut être prévue pour accéder à une jardinière ou à un store.' },
  { q: 'Intervenez-vous en urgence pour un pigeon coincé ou entré dans un local ?', a: 'Appelez-nous en décrivant la situation. En attendant, éteignez la lumière, ouvrez largement une seule fenêtre et quittez la pièce : l’oiseau se dirige vers la clarté. Un pigeon blessé relève d’un centre de soins pour animaux sauvages.' },
  { q: 'Faut-il l’accord du propriétaire quand on est locataire ?', a: 'Oui, pour toute fixation dans le mur ou le garde-corps. Transmettez-lui notre devis avec les photos : il précise le type de pose et ce qui peut être retiré au départ.' },
  { q: 'Qui paie le dépigeonnage dans une copropriété ?', a: 'La copropriété, quand la façade, la toiture ou la cour est concernée. Pour un balcon privatif, la dépense revient en général à son occupant ou à son propriétaire, selon le bail et le règlement de l’immeuble.' },
  { q: 'Les pigeons apportent-ils des insectes dans le logement ?', a: 'Un nid abandonné peut abriter des acariens d’oiseaux et des insectes attirés par les plumes et les débris. Le retirer et désinfecter la zone évite qu’ils n’entrent par la fenêtre.' },
  { q: 'Pigeon ramier ou pigeon des villes : est-ce la même protection ?', a: 'Pour un balcon, oui : le filet arrête les deux. Pour un arbre ou une jardinière où niche un ramier, l’approche est différente, et nous vérifions d’abord la présence d’œufs.' },
  { q: 'Comment empêcher un pigeon de nicher sous le climatiseur ?', a: 'Nous retirons les brindilles et les fientes, puis nous fermons les côtés ou posons des pics sur le support, en gardant libre la circulation de l’air dont l’appareil a besoin.' },
  { q: 'Quand faire poser une protection anti-pigeons ?', a: 'Dès que vous voyez un couple revenir au même endroit ou apporter des brindilles. C’est le moment le plus simple : pas d’œufs, peu de fientes, une pose rapide.' },
]
