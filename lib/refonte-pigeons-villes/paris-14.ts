// Dépigeonnage à Paris 14e (26/12/2026). Angle : ateliers et petites maisons, la verrière qui se ternit et la gouttière qui se bouche.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-14.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75114', 'Paris 14e Arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 14e (75114), RP 2023 : types de logement et âge du bâti', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75114' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'La lumière baisse dans l’atelier, et ce n’est pas l’hiver : la verrière est couverte de fientes. Plus loin, une gouttière déborde au premier orage, un nid coincé dans la descente. Dans le 14e des maisons basses et des cours pavées, le pigeon s’attaque au confort par le toit. Nous nettoyons, nous protégeons la ligne où il se perche, et le jour revient.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 14e (75014) : rendre la lumière à la verrière, l’eau à la gouttière',
    paras: [
      'Un toit de verre et une rigole de zinc : voilà les deux endroits qu’un appel dans le 14e nous amène à regarder en premier. La **verrière** prévient vite, puisqu’elle se tache sous vos yeux. La **gouttière** se tait jusqu’au jour où l’eau trouve un autre chemin, par le mur ou par le plafond. Dans les deux cas, laver sans supprimer le perchoir revient à écoper une barque percée.',
      'Notre **société de dépigeonnage** intervient dans les ateliers reconvertis, les maisons de ville et les immeubles qui les dominent. Cette dernière précision a son importance. Un petit bâtiment au fond d’une cour reçoit ce qui tombe d’une corniche située bien au-dessus, sur la parcelle d’à côté. Avant de poser quoi que ce soit chez vous, nous vérifions donc d’où vient réellement la salissure.',
      'Nous partons de Saint-Maurice, 7 jours sur 7, au même prix le dimanche que le mardi. Et comme une toiture abandonnée aux oiseaux reçoit d’autres pensionnaires, nos pages sur la [dératisation à Paris 14e](/deratisation/paris-14) et sur les [nids de guêpes à Paris 14e](/destruction-nid-guepes/paris-14) répondent aux bruits et aux bourdonnements qui n’ont rien à voir avec des ailes.',
    ],
  },
  chiffres: [
    { valeur: '1 072', texte: 'maisons recensées dans le 14e en 2023, au milieu de 83 096 appartements. Un petit toit risque donc d’avoir au-dessus de lui la corniche d’un autre.', source: INSEE },
    { valeur: '5,61 km²', texte: 'pour 136 455 habitants : ateliers, villas et immeubles se serrent, et une cour a parfois quatre propriétaires autour d’elle.', source: GEO },
    { valeur: '35 à 37 jours', texte: 'c’est l’âge auquel un jeune biset commence à voler. Une gouttière occupée doit patienter jusque-là, même si elle déborde.', source: WIKI_BISET },
    { valeur: '3', texte: 'espèces de pigeons vivent à Paris : le biset, le ramier et le colombin. Les deux premières sont celles que l’on croise sur les toits et les balcons.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Ateliers, villas et cours du 14e : cinq toits où un pigeon peut se plaire',
    intro: 'Ici, on lève la tête moins haut qu’ailleurs, et l’on découvre davantage : verrières, pignons, garages, cheminées. Tour d’horizon des points à surveiller.',
    zones: [
      {
        nom: 'La rue Daguerre et ses arrière-cours',
        texte: 'Derrière une rue commerçante, une porte s’ouvre sur des pavés, des garages en bois, des murs aveugles en pierre. Le contraste est saisissant, et l’oiseau en profite : nourriture côté rue, silence côté cour. Un **pignon sans fenêtre** lui offre des creux que personne ne regarde. Nous inspectons ces parois à distance, puis nous indiquons quelles cavités fermer, après nous être assurés qu’elles sont désertes.',
        photo: photoVille('paris-14', 'cour-rue-daguerre.jpg', 'Cour pavée avec garages en bois, portail noir, jardinières sur les toits et pignons en pierre, au 79 rue Daguerre', 'Une **cour de la rue Daguerre** : grands pignons de pierre au-dessus de toits bas, le décor type d’une chute de fientes.', 'Mbzt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:CF6872_Paris_14e_rue_Daguerre_n79_cour_interieure_rwk.jpg'),
      },
      {
        nom: 'La villa Seurat et les maisons-ateliers',
        texte: 'Volumes géométriques, terrasses au sommet, grandes baies : les **maisons-ateliers** vont chercher la lumière. Leurs bords de toit rectilignes forment aussi des bancs parfaits. Des pics étroits, posés en retrait de l’arête, restent hors de vue depuis la chaussée. Pour une baie inclinée, l’essentiel se joue sur la traverse supérieure, là où l’oiseau s’arrête avant de salir tout ce qui se trouve dessous.',
        photo: photoVille('paris-14', 'villa-seurat.jpg', 'La chaussée pavée de la villa Seurat, un mur ocre et des maisons-ateliers aux façades géométriques', 'La **villa Seurat** : des toits à angles droits, dont la moindre arête peut servir de poste d’observation.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_14e_Villa_Seurat_955.jpg'),
      },
      {
        nom: 'Plaisance, Pernety et la rue des Thermopyles',
        texte: 'Maisons basses, plantes grimpantes, pots alignés le long des pavés : la rue des Thermopyles a des airs de jardin. Une façade végétale peut abriter un nid, et pas toujours celui d’un pigeon. Avant de tailler une glycine ou de poser un filet, il faut savoir **qui loge dedans**. Un moineau protégé derrière les feuilles, et le chantier se décale sans discussion.',
        photo: photoVille('paris-14', 'rue-des-thermopyles.jpg', 'Les pavés, les plantes grimpantes et les pots de fleurs de la rue des Thermopyles, entre des maisons basses', 'La **rue des Thermopyles** : sous le feuillage, on identifie l’oiseau avant de sortir l’échelle.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_des_Thermopyles,_Paris_14_June_2017_003.jpg'),
      },
      {
        nom: 'Autour du parc Montsouris',
        texte: 'Le parc étend ses 15,5 hectares autour d’un lac ; non loin, le square de Montsouris monte entre des maisons fleuries. Pour un propriétaire, le voisinage de grands arbres signifie feuilles dans le chéneau, donc litière toute prête pour un nid. **Deux contrôles par an**, l’un après la chute des feuilles, l’autre avant les beaux jours, évitent bien des mauvaises surprises côté toiture.',
        photo: photoVille('paris-14', 'square-de-montsouris-pavee.jpg', 'La chaussée pavée en pente du square de Montsouris, ses rosiers blancs, ses grilles et ses façades de maisons', 'Le **square de Montsouris** : maisons, rosiers et gouttières basses, à vérifier avant le printemps.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Montsouris_-_Paris_XIV_(FR75)_-_2021-07-31_-_1.jpg'),
      },
      {
        nom: 'Le Petit-Montrouge, autour de la mairie',
        texte: 'Retour à la ville haute : immeubles de pierre, toits d’ardoise ou de zinc, cours étroites avec ateliers au rez-de-chaussée. C’est dans ce tissu mêlé que naissent les malentendus. L’artisan du bas accuse ses voisins, l’occupant du haut ne voit rien. Une seule photo de la **corniche**, prise depuis la cour, met tout le monde d’accord et permet au syndic d’ouvrir un dossier.',
        photo: photoVille('paris-14', 'mairie.jpg', 'La façade de pierre, le campanile à horloge et les toits d’ardoise de la mairie du 14e arrondissement de Paris', 'La **mairie du 14e** et ses toits d’ardoise : lucarnes et corniches, tout ce qu’il faut pour se percher.', 'LPLT', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mairie_du_14e_arrondissement-3.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Sur le toit de l’atelier : apprendre à lire l’oiseau, le nid et la salissure',
    intro: 'Un toit ne se visite pas tous les jours. Profitez d’une fenêtre haute ou d’un appareil photo à zoom, et comparez avec ces quatre portraits.',
    items: [
      {
        nom: 'Le biset, qui marche sur la vitre',
        texte: 'Des petits pas secs au-dessus de votre table de travail, un grattement, un envol bruyant : le **pigeon des villes** circule sur les traverses métalliques d’une verrière. Il est gris, avec un cou aux couleurs changeantes. S’il s’y tient chaque jour à la même heure, c’est que la traverse est devenue son banc. Il faut lui retirer ce banc, pas teinter le verre.',
        photo: { ...PH_BISET, legende: 'Un **couple de bisets** : au sol il se promène, sur une verrière il laisse sa signature.' },
      },
      {
        nom: 'Le ramier, qui descend du parc',
        texte: 'Plus massif, il porte une **tache blanche au cou** une fois adulte et une teinte rosée sur la poitrine. Les arbres de Montsouris ou d’une cour plantée font son affaire, tout comme une jardinière oubliée sur un garage. Quand il niche dans un arbre voisin, il n’y a rien à faire chez vous, sinon éviter de garer un vélo dessous.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** au milieu des branches : un voisin du jardin, qui s’aventure de plus en plus sur les balcons.' },
      },
      {
        nom: 'Le nid dans la gouttière',
        texte: 'Des tiges mêlées aux feuilles mortes, un creux, parfois **deux œufs**. L’eau s’accumule derrière ce petit barrage. La tentation de tout racler est forte ; la loi l’interdit dès qu’il y a ponte ou jeunes. On peut en revanche surveiller, protéger l’intérieur et préparer le nettoyage pour le jour où la place sera libre.',
        photo: { ...PH_NID, legende: 'Le même **duo d’œufs** peut se trouver dans un bac, un chéneau ou derrière une cheminée.' },
      },
      {
        nom: 'La fiente sur la vitre et sur la pierre',
        texte: 'Sur du verre, elle fait écran. Sur une pierre calcaire, elle fait pire : son **acidité** l’attaque, rappelle la Ville de Paris. Sur un plancher de grenier, sèche et poudreuse, elle devient un sujet de santé à cause de l’ornithose, que l’on peut contracter en respirant ces poussières. Trois supports, trois urgences différentes, une même règle : jamais de brossage à sec.',
        photo: { ...PH_FIENTES, legende: 'Un **dépôt épais** sur un rebord : on l’humidifie longuement avant d’y toucher.' },
      },
    ],
  },
  local: {
    titre: 'Dans le 14e, les petites maisons reçoivent les pigeons des grands immeubles',
    paras: [
      'Le 14e a gardé des plis. Une porte cochère, une allée, et l’on quitte les boulevards pour une villa pavée ou une cour d’ateliers. Ces enclaves ont un charme fou et un défaut commun : elles sont **en contrebas**. Autour d’elles se dressent des immeubles dont les corniches, les climatiseurs et les appuis de cuisine peuvent donner sur leur toit. La gravité fait le reste.',
      'Prenons un exemple théorique. Vous habitez une maison de deux niveaux, avec un ancien atelier éclairé par le haut. L’oiseau dort sur la copropriété mitoyenne, au quatrième, et souille votre verre. Des pics posés sur votre faîtage ne changeraient rien. La solution se trouve chez le voisin, et la démarche commence par une **lettre à son syndic**, photo à l’appui, éventuellement accompagnée de notre devis.',
      'L’âge du bâti joue aussi. Près d’un quart des résidences principales de l’arrondissement datent d’avant 1919, et une sur cinq de l’entre-deux-guerres. Zinc ancien, tuiles déplacées, joints de vitrage fatigués : ces toits réclament des gestes mesurés. On ne marche pas sur une verrière, on ne colle pas n’importe quoi sur du zinc, et l’on évite de **percer une couverture** qui, elle, ne fuyait pas encore.',
      'Il reste la question de l’eau, la plus coûteuse à négliger. Un chéneau obstrué déborde vers l’extérieur quand on a de la chance, vers l’intérieur quand on n’en a pas. Fientes, plumes, nids et cadavres figurent parmi les bouchons cités par la Ville. Après un dépigeonnage, **vérifier l’écoulement** avec un simple arrosoir, depuis un point accessible, vaut tous les discours sur l’étanchéité.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage d’un toit, d’une cour ou d’un balcon à Paris 14e (75014) : notre ordre de marche',
    etapes: [
      { t: 'Remonter à la source', x: 'Nous cherchons le perchoir, qui n’est pas forcément au-dessus de votre porte. Photos depuis la cour, depuis une fenêtre du voisin s’il accepte, et description des heures de passage. Pour un appui ou un petit balcon, le prix est connu d’emblée : **dès 150 € TTC**, matériel posé. Pour un toit, une cour ou une verrière, il vient avec un devis ([barème pigeons](/tarifs/pigeons)).' },
      { t: 'Choisir comment y accéder', x: 'Une verrière n’est pas faite pour porter une personne, une toiture ancienne non plus par endroits. L’accès est donc étudié avant toute chose, avec une nacelle si la configuration le permet et le demande. Rien ne commence tant que ce point reste flou.' },
      { t: 'Décrasser en douceur', x: 'Eau, patience, raclette souple. Les fientes ramollies se décollent sans rayer la vitre ni frapper la pierre. Le technicien reste équipé d’un masque et de gants pendant tout le ramassage. Le chéneau est vidé à la main, la surface désinfectée, l’eau de nettoyage dirigée loin des joints fragiles.' },
      { t: 'Protéger la ligne de repos', x: 'Fil ou pics sur la traverse, grillage devant un trou de pignon, filet au-dessus d’une courette : la protection se place **là où l’oiseau s’arrête**. Nous contrôlons ensuite que la ventilation, l’ouvrant et l’entretien restent possibles. La pose est garantie un an, ajustement compris.' },
    ],
  },
  cas: {
    titre: 'Dépigeonnage dans le 14e : cinq scénarios où un exterminateur ferait fausse route',
    cas: [
      { t: 'La verrière du photographe', x: 'Imaginons un studio dont la lumière du matin vire au gris. Les bisets occupent la traverse du haut. On nettoie sans produit agressif, on tend un fil le long de la traverse, on laisse libres les châssis qui s’ouvrent. Le résultat se juge à midi, quand l’ombre des pattes ne se promène plus sur le mur.' },
      { t: 'Le chéneau d’une maison de villa', x: 'Situation type : une auréole apparaît dans la chambre. Au-dessus, un nid tassé par la pluie. Vide depuis longtemps, il est retiré avec les feuilles, puis l’on pose une protection sur la portion où les brindilles s’accrochaient. Le couvreur reste compétent pour réparer le zinc ; à chacun son métier.' },
      { t: 'La brasserie de Montparnasse', x: 'Cas fictif : une grande enseigne lumineuse, un auvent, une terrasse pleine. Les lettres en relief servent de rebord. Une protection fine se glisse sur leur tranche supérieure, sans gêner l’éclairage. Le nettoyage du store est prévu très tôt, pour que rien ne perturbe le premier café.' },
      { t: 'La cour partagée entre quatre immeubles', x: 'Chacun pense que le voisin doit agir. Dans cette hypothèse, notre premier document n’est pas une facture, c’est un croquis : quels murs, quels rebords, quels nids. Les syndics disposent d’une base commune, et l’on compare le coût d’un filet unique à celui de protections séparées.' },
      { t: 'Le grenier de la maison familiale', x: 'Supposons une succession, une maison fermée, une tuile manquante. Le plancher est tapissé. Avant de déménager le moindre carton, on vérifie l’absence d’oiseaux, on humidifie, on ramasse sous protection respiratoire, puis on ferme par un grillage. Les objets ne sont manipulés qu’après.' },
    ],
  },
  quiPaie: {
    titre: 'Verrière, gouttière, mur mitoyen : qui supporte le coût dans le 14e ?',
    paras: [
      '**En maison individuelle**, la réponse est courte : le toit est à vous, l’entretien aussi. Un locataire de maison doit cependant dégorger gouttières et descentes, cette tâche figurant parmi les réparations locatives. La protection contre les oiseaux, l’accès en hauteur et la réfection d’un chéneau se discutent, eux, avec le propriétaire.',
      '**Dans une cour d’ateliers**, consultez le règlement avant de sortir le chéquier. Une verrière peut être privative alors que le mur qui la domine est commun. Cette frontière décide de tout. Nous établissons volontairement un devis en deux parties, ce qui dépend de vous et ce qui dépend de la copropriété, pour que le syndic n’ait pas à refaire le tri.',
      '**Quand la salissure vient d’en face**, privilégiez la voie amiable : photos datées, courrier, proposition de solution. Si une personne distribue des graines, l’article 120 du règlement sanitaire départemental est clair, c’est interdit, et l’amende citée par la Ville s’élève à 135 €. D’autres cas de figure sont traités dans [cet article sur la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment empêcher les pigeons de se poser sur une verrière ?', a: 'En protégeant les traverses et l’arête, où ils trouvent leur appui, et non le verre lui-même. Un fil tendu ou des pics étroits suffisent selon le profil métallique. La lumière passe, les châssis continuent de s’ouvrir.' },
    { q: 'Les fientes abîment-elles le verre de mon atelier ?', a: 'Elles l’obscurcissent surtout. La pierre, elle, craint leur acidité, comme le rappelle la Ville de Paris. Le danger pour une vitre vient plutôt du grattage : un outil métallique sur un dépôt sec raye la surface.' },
    { q: 'Ma gouttière déborde à cause d’un nid : puis-je le retirer aujourd’hui ?', a: 'Seulement s’il est vide et abandonné. S’il contient un œuf ou un jeune, il faut attendre l’envol, même par temps de pluie. Placez de quoi recueillir l’eau à l’intérieur et envoyez-nous une photo pour préparer la suite.' },
    { q: 'Combien prévoir pour le dépigeonnage d’une maison du 14e ?', a: 'Un rebord ou un balcon commence à **150 € TTC**, pose comprise. Un faîtage, une verrière, un chéneau ou des combles exigent d’évaluer l’accès : la réponse arrive sous forme de devis gratuit ([repères de prix](/tarifs/pigeons)).' },
    { q: 'Les pigeons dorment sur l’immeuble voisin et salissent mon toit : que faire ?', a: 'Repérez leur perchoir, photographiez-le et écrivez au syndic voisin. Protéger votre toiture n’aurait qu’un effet limité, puisque la chute vient de plus haut. Nous pouvons chiffrer l’intervention sur la façade concernée si ce syndic le souhaite.' },
    { q: 'Mon atelier est classé en logement et loué : qui commande les travaux ?', a: 'Le propriétaire pour toute fixation, le syndic pour les murs communs. Le locataire signale, documente et garde propre ce qu’il peut atteindre. Un message écrit, avec des dates, protège tout le monde.' },
    { q: 'J’ai de la glycine sur la façade, faut-il la couper ?', a: 'Pas forcément. Commencez par observer s’il y a un nid et de quelle espèce. Un moineau est protégé avec son nid. Une fois la végétation inoccupée, une taille qui supprime les fourches horizontales limite déjà les points d’appui.' },
    { q: 'Y a-t-il plus de ramiers près du parc Montsouris ?', a: 'Les ramiers aiment les arbres, et le parc n’en manque pas. Cela ne dit rien de votre balcon. Le bon indice reste ce que vous voyez : brindilles, visites répétées, tache blanche au cou de l’adulte.' },
    { q: 'Intervenez-vous dans une villa privée fermée par une grille ?', a: 'Oui, avec votre accord et le code d’accès. Précisez la largeur du passage : une allée étroite ou pavée influence le choix de l’équipement. Prévenez aussi les riverains si leurs véhicules stationnent près de la maison.' },
    { q: 'Peut-on tendre un filet au-dessus d’une cour entière ?', a: 'C’est possible quand les quatre côtés s’y prêtent et que tous les propriétaires sont d’accord. Il faut penser aux feuilles qui s’y déposent, au passage des secours et à l’entretien des vitrages situés dessous.' },
    { q: 'Que faire d’un oiseau entré dans l’atelier ?', a: 'Éteignez, ouvrez la plus grande baie, sortez et laissez-lui le temps. Il ira vers la lumière. Ne le poursuivez pas : il se blesserait contre les vitres. Cherchez ensuite l’ouverture par laquelle il est entré.' },
    { q: 'Un nid de pigeon vide peut-il aller à la poubelle ?', a: 'Oui, s’il s’agit bien d’un nid délaissé de pigeon des villes. Portez gants et masque, mouillez l’ensemble, glissez-le dans un sac fermé. Les vérifications à faire avant sont listées dans [notre page sur le nid de balcon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Quel masque utiliser pour nettoyer un grenier souillé ?', a: 'Au minimum un FFP2 bien ajusté, avec gants et combinaison, et toujours en humidifiant. Un masque en tissu ne filtre pas ces poussières. Pour un plancher entier, laissez faire des gens équipés, surtout si votre santé est fragile.' },
    { q: 'Le jet d’eau du jardin convient-il pour nettoyer ?', a: 'En pluie fine, pour humidifier, oui. En jet fort, non : il disperse les particules et force l’eau sous les tuiles ou les joints. La méthode complète est expliquée dans [nettoyer les fientes de pigeon](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Un épouvantail en forme de hibou protège-t-il un toit ?', a: 'Il amuse les voisins, puis les oiseaux comprennent. Un objet immobile n’a jamais fermé un passage. Mieux vaut consacrer la même somme à la portion de faîtage où l’oiseau se pose vraiment, repérée sur une photo.' },
    { q: 'Proposez-vous de capturer ou de stériliser les pigeons ?', a: 'Non, ni l’un ni l’autre, et pas davantage de rapaces ou d’appâts. Nous fermons des accès et nous nettoyons. C’est un travail sur le bâtiment, que l’on peut montrer à un syndic comme à un enfant.' },
    { q: 'Le bruit sous mes tuiles vient-il forcément de pigeons ?', a: 'Pas forcément. Un pas lourd et un roucoulement de jour orientent vers l’oiseau, une course légère la nuit vers un rongeur. Notre guide des [bruits au-dessus du plafond](/blog/bruits-faux-plafond-quel-animal) propose une méthode simple.' },
    { q: 'Des petites bêtes tombent du nid sur mon établi : lesquelles ?', a: 'Cela peut être des acariens d’oiseaux ou des insectes qui se nourrissent de plumes. Recueillez-en une sur du ruban adhésif et montrez-la-nous. En présence d’un chat ou d’un chien, écartez aussi l’hypothèse des [puces à Paris 14e](/puces/paris-14).' },
    { q: 'Vous déplacez-vous dans les secteurs qui entourent le 14e ?', a: 'Oui. Nous couvrons le [13e](/depigeonnage/paris-13), le [15e](/depigeonnage/paris-15), le [6e](/depigeonnage/paris-6) et le [5e](/depigeonnage/paris-5), puis Montrouge, Malakoff, Vanves et Gentilly. Pour une vue d’ensemble, consultez [le service de dépigeonnage](/services/pigeons).' },
    { q: 'Faut-il une visite pour un devis de toiture ?', a: 'Pas toujours. Des photos prises d’une fenêtre haute suffisent parfois à cerner le travail ; un accès compliqué demande de venir. Écrivez au **07 68 07 72 19** en indiquant s’il y a urgence, par exemple une eau qui entre.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('14e arrondissement de Paris', 'quartiers, parc Montsouris, Montparnasse'),
    wiki('Parc Montsouris', 'superficie et lac'),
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
      titre: 'Dépigeonnage à Paris 14e (75014) : sept points pour les toits et les ateliers',
      points: [
        '**Verrière tachée** : cherchez la traverse où l’oiseau se tient.',
        '**Gouttière qui déborde** : pensez au nid avant de penser à la fuite.',
        '**Salissure venue d’en haut** : écrivez au syndic de l’immeuble voisin.',
        '**Nid garni** : aucun retrait, même sous la pluie.',
        '**Verre et pierre** : eau et raclette souple, jamais de métal à sec.',
        '**Toit fragile** : l’accès s’étudie avant le prix.',
        '**Petit balcon ou appui : dès 150 € TTC**, posé et garanti un an ([détail des prix](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Nombre de maisons et âge des immeubles : Insee. Acidité, bouchons de gouttière, espèces présentes : Ville de Paris. Les liens complets se trouvent au pied de la page. Envie d’images ? Voici [un nettoyage suivi d’une pose de filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Sous une avancée de toit, une coupe de boue séchée signale une hirondelle. Son nid est protégé, comme celui du martinet et du moineau : nous n’y touchons jamais, nous ne bouchons rien. [Identifier l’animal](/identifier-nuisible) passe avant le devis.',
    methodes: {
      titre: 'Traitement anti-pigeons des toits du 14e : que poser, et surtout où ?',
      intro: 'Sur une petite toiture, un traitement limité à quelques dizaines de centimètres bien choisis vaut mieux qu’une couverture complète. Voici ce que chaque solution sait faire, et ce qu’elle ne sait pas faire.',
      items: [
        { t: 'Fil tendu sur traverse ou faîtage', x: 'Discret, léger, il convient aux profils métalliques d’une verrière et aux arêtes étroites. Il ne sert à rien contre un oiseau qui niche dans un trou ou derrière une souche.' },
        { t: 'Pics en inox sur les bords', x: 'Appuis, bandeaux, enseignes, murets : ils occupent les surfaces planes. Attention aux feuilles mortes qui s’y accrochent près des arbres, un passage de la main gantée à l’automne suffit.' },
        { t: 'Filet de courette ou de loggia', x: 'Il ferme un vide entier et protège tout ce qui se trouve dessous, vitrages compris. Il demande un cadre solide sur chaque côté et une trappe si l’on doit accéder au toit de l’atelier.' },
        { t: 'Grillage de lucarne et de pignon', x: 'Une cavité dans un mur aveugle, une vitre cassée, une trappe disjointe : la maille rigide ferme sans étanchéifier. On ne la pose qu’après avoir vérifié deux fois que le trou est inoccupé.' },
        { t: 'Curage et désinfection', x: 'Chéneau, plancher, dessus de verrière : l’enlèvement des dépôts précède toujours la protection. C’est un traitement à part entière, qui peut être demandé seul avant des travaux de couverture.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous confier le dépigeonnage d’un atelier ou d’une maison du 14e',
      items: [
        { t: 'Nous cherchons d’où ça tombe', x: 'Poser au mauvais étage est l’erreur classique. Le diagnostic commence par la trajectoire, pas par le catalogue.' },
        { t: 'Nous ménageons les matériaux', x: 'Verre, zinc, brique ou enduit : le geste change, l’outil aussi. Une rayure évitée vaut une heure gagnée.' },
        { t: 'Nous séparons privé et commun', x: 'Deux colonnes sur le devis, deux payeurs possibles. Le voisin et le syndic savent tout de suite ce qui les concerne.' },
        { t: 'Nous ne jouons pas au couvreur', x: 'Un zinc percé ou une tuile cassée appellent un artisan du toit. Nous vous le disons, puis nous intervenons avant ou après lui.' },
        { t: 'Nous laissons la vie aux oiseaux', x: 'Aucun appât, aucune capture. Un nid occupé reste en place jusqu’au départ des jeunes, même si le planning en souffre.' },
        { t: 'Nous revenons pendant un an', x: 'Un biset a trouvé un appui oublié ? La protection est complétée dans le cadre de la garantie de pose.' },
      ],
    },
    attente: {
      titre: 'Protéger l’atelier avant notre passage : les gestes qui aident',
      faire: [
        'Couvrir l’**établi et les toiles** sous la vitre concernée.',
        'Placer une bassine sous une **infiltration** et la photographier.',
        'Observer à la jumelle le **faîtage** et les pignons voisins.',
        'Demander au voisin du dessus un **accès à sa fenêtre**.',
        'Retrouver le **règlement** de la villa ou de la cour.',
      ],
      eviter: [
        'Marcher sur une **verrière** ou s’y appuyer.',
        'Gratter le verre avec une **lame** ou une brosse dure.',
        'Pousser un bouchon de brindilles **dans la descente**.',
        'Allumer un feu dans un conduit **peut-être occupé**.',
        'Boucher une **cavité de mur** sans savoir qui y loge.',
      ],
      note: 'Une cour où traînent des graines devient vite un carrefour. Les pigeons n’y viennent pas seuls : voyez [le lien entre nourrissage et rats](/blog/nourrir-oiseaux-pigeons-attire-rats).',
    },
    tarifsIntro: 'Pour une toiture du 14e, l’accès pèse davantage que le matériel. Un même fil se pose vite depuis une lucarne, bien moins au bout d’un faîtage : d’où l’intérêt d’un devis de dépigeonnage établi sur photos.',
    garantie: {
      titre: 'Une verrière qui reste claire : la garantie d’un an et son entretien',
      paras: [
        'Le meilleur témoin, c’est la lumière. Si une nouvelle ombre apparaît sur le verre, un oiseau s’est trouvé un appui que nous n’avions pas prévu. Envoyez un cliché pris d’en bas, à contre-jour : dans l’**année qui suit la pose**, nous venons compléter ou déplacer la protection.',
        'De votre côté, faites coïncider la surveillance avec ce que vous faites déjà. Le ramoneur passe ? Demandez-lui de regarder le chéneau. Le couvreur remplace une tuile ? Qu’il vous montre l’état du fil. Un toit n’a pas besoin d’être visité chaque semaine, il a besoin que quelqu’un pense à le regarder.',
      ],
    },
    pros: {
      titre: 'Brasseries, studios et syndics du 14e : des chantiers sur mesure',
      intro: 'Quand la lumière, le silence ou l’accueil du public font partie du métier, un pigeon sur le toit devient une perte d’exploitation.',
      items: [
        { t: 'Artistes et photographes', x: 'Nous calons le nettoyage hors de vos séances, protégeons le matériel sous bâche et gardons les ouvrants accessibles pour l’aération.' },
        { t: 'Brasseries et théâtres', x: 'Marquises, lettres d’enseigne, auvents : les protections fines se posent avant l’ouverture au public et n’interrompent pas l’éclairage.' },
        { t: 'Syndics de villas et de cours', x: 'Un plan des perchoirs, propriétaire par propriétaire, facilite le dialogue entre immeubles mitoyens. En savoir plus sur nos [interventions en copropriété](/professionnels/coproprietes).' },
        { t: 'Établissements de soins et résidences', x: 'Aucun nettoyage à sec, zones isolées, passages préservés : les règles d’hygiène du lieu fixent l’horaire et le parcours des sacs.' },
      ],
    },
    prevention: {
      titre: 'Verrière, chéneau, cheminée : la prévention côté toit dans le 14e',
      items: [
        { t: 'Vider le chéneau à l’automne', x: 'Sans feuilles, pas de matelas. Faites-le quand les arbres sont nus, puis jetez un œil avant la belle saison.' },
        { t: 'Coiffer les conduits inutilisés', x: 'Une grille sur une souche condamnée évite l’oiseau tombé dans l’âtre. Vérifiez d’abord le statut du conduit avec un professionnel.' },
        { t: 'Remplacer la vitre fendue', x: 'Une lucarne ébréchée est une porte d’entrée. Un carton fait illusion une semaine, pas une saison.' },
        { t: 'Alléger le toit du garage', x: 'Pots vides, chutes de bois, vieux bacs : ce que l’on dépose « en attendant » finit par servir à quelqu’un d’autre.' },
        { t: 'Se parler d’un mur à l’autre', x: 'Vous voyez le toit du voisin mieux que lui, et réciproquement. Un message avec photo, au bon moment, rend service aux deux.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 14e (75014) : quand le toit ne peut plus attendre',
      paras: [
        'De l’eau qui coule dans une pièce à cause d’un chéneau obstrué, un oiseau affolé dans un atelier fermé, un morceau de nid tombé dans un passage emprunté par des enfants : ces situations méritent d’être traitées en **urgence**. Coupez le courant si l’eau approche d’une prise, fermez la pièce, gardez les pieds au sol et photographiez.',
        'Nous répondons au **07 68 07 72 19** toute la semaine, soirées et jours fériés au tarif ordinaire. Si le nid est occupé, nous chercherons une mise à l’abri de vos biens sans y toucher. Pour un pigeon tombé ou blessé, contactez un centre qui accueille la faune sauvage.',
      ],
    },
    mairieNote: 'La **mairie du 14e** ne monte pas sur les toits privés. Elle peut recueillir votre signalement au sujet d’un square ou d’un trottoir. Pour une maison, voyez avec le **propriétaire** ; pour une cour ou une façade commune, avec le **syndic**.',
  },
}

export default fiche
