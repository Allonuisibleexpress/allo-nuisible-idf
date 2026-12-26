// Dépigeonnage à Paris 10e (26/12/2026). Angle : gares et canal, le trajet quotidien d’un pigeon entre repas et dortoir.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-10.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75110', 'Paris 10e Arrondissement')
const WIKI10 = wiki('10e arrondissement de Paris', 'quartiers, gares du Nord et de l’Est, canal Saint-Martin, métro aérien')

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Miettes sur un parvis, eau du canal, sieste sur votre rebord : la journée d’un pigeon du 10e peut tenir en trois adresses, et une seule vous concerne. C’est la dernière étape que nous fermons, avec des pics, un filet ou un fil, après avoir nettoyé, et sans jamais nuire à l’animal.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 10e (75010) : couper le trajet au bon endroit',
    paras: [
      'Vous ne viderez pas les parvis de leurs miettes et vous ne déplacerez pas le canal. Inutile, donc, de vouloir agir sur toute la journée de l’oiseau. Notre **société de dépigeonnage** s’intéresse au segment qui se termine chez vous : l’appui où il digère, l’angle où il dort, le recoin où il pourrait pondre. Privé de cette halte, il modifie son parcours, et votre balcon n’en fait plus partie.',
      'Pour trouver le bon point, il faut savoir à quelle heure les fientes tombent. Un dépôt du matin signale un **dortoir** ; des taches à midi trahissent une simple pause après le repas ; des allées et venues toute la journée, brindilles au bec, annoncent un nid. Trois horaires, trois traitements. Un habitant qui note ses observations pendant deux jours nous aide plus que tout appareil.',
      'Basés à **Saint-Maurice**, nous circulons dans tout le 10e, semaine comme week-end, le soir au même tarif. Dans un immeuble, un visiteur en cache parfois un autre : la nourriture qui attire l’oiseau peut aussi faire venir les rongeurs, d’où notre page [dératisation à Paris 10e](/deratisation/paris-10), et des piqûres aux chevilles peuvent faire penser aux [puces à Paris 10e](/puces/paris-10).',
    ],
  },
  chiffres: [
    { valeur: '2 gares', texte: 'nationales dans un même arrondissement, celles du Nord et de l’Est. Des repas pris sur le pouce toute la journée, et autant à picorer.', source: WIKI10 },
    { valeur: '2,89 km²', texte: 'pour tout le 10e : entre un déjeuner sur un parvis et une nuit sur une corniche, un oiseau n’a pas loin à voler.', source: GEO },
    { valeur: '1 kg par mois', texte: 'de fientes, au plus, pour un pigeon, soit jusqu’à 12 kg par an. Tout ne tombe pas chez vous, mais le dortoir reçoit la part de la nuit.', source: PARIS_PIGEONS },
    { valeur: '7 à 8 fois', texte: 'par an, au maximum, un couple de bisets peut couver. Un perchoir devenu nid transforme une escale en domicile.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'La journée d’un pigeon à Paris 10e en cinq étapes, de la gare au dortoir',
    intro: 'Suivons un oiseau imaginaire, du premier croissant au coucher du soleil. À chaque arrêt, une question : est-ce ici que l’on peut agir, et qui en a le droit ?',
    zones: [
      {
        nom: 'Première étape : la gare du Nord et son parvis',
        texte: 'Un voyageur mange debout, une viennoiserie s’effrite : le **petit déjeuner** est servi. Les hôtels, cafés et commerces des rues voisines n’y peuvent rien, mais leurs auvents peuvent se trouver juste au-dessus de la table. Pour eux, l’action utile est double, garder le seuil propre et retirer l’appui le plus proche. La gare elle-même relève de son exploitant, nous intervenons sur les immeubles et les établissements privés alentour.',
        photo: photoVille('paris-10', 'gare-du-nord.jpg', 'La grande baie cintrée de la gare du Nord, son horloge et ses statues sur la corniche', 'La **gare du Nord** : statues, corniches et foule pressée, le décor d’un premier repas.', 'Velvet', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_gare_nord_face_1.jpg'),
      },
      {
        nom: 'Deuxième étape : le marché Saint-Quentin',
        texte: 'Fonte, brique et grandes vitres : une **halle couverte** offre des poutrelles à l’extérieur comme à l’intérieur. Autour d’un marché, l’oiseau peut glaner quelques feuilles et se poser sur la structure en attendant mieux. Les commerçants voisins gagnent à fermer leurs caisses et à protéger le haut de leur devanture. Si vous habitez en face, surveillez l’appui qui regarde les livraisons : c’est un poste d’observation commode.',
        photo: photoVille('paris-10', 'marche-saint-quentin.jpg', 'L’angle du marché couvert Saint-Quentin : soubassement de brique, structure de fonte et grandes vitres', 'Le **marché Saint-Quentin** : poutrelles et bandeaux de fonte, un relief que l’on retrouve sur d’autres halles.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_10e_March%C3%A9_Saint-Quentin_395.jpg'),
      },
      {
        nom: 'Troisième étape : le canal, quai de Jemmapes',
        texte: 'Voici de l’eau, des arbres et des pique-niques au bord du **canal Saint-Martin**. Les façades du quai de Jemmapes regardent les arbres de près : on peut y rencontrer un ramier venu des branches autant qu’un biset venu de la rue. Un toit de zinc, une cheminée, un balcon de fer complètent le tableau. Ici, l’identification précède la pose, car la jardinière et la corniche n’appellent pas la même barrière.',
        photo: photoVille('paris-10', 'guepes-quai-jemmapes.jpg', 'Une façade claire du quai de Jemmapes, ses toits de zinc et ses cheminées derrière les arbres', 'Le **quai de Jemmapes** : à hauteur des branches, balcons et toits de zinc deviennent des étapes possibles.', 'Mbzt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:F9153_Paris_10e_quai_de_Jemmapes_n56_a_64_rwk.jpg'),
      },
      {
        nom: 'Quatrième étape : le faubourg Saint-Denis et ses passages',
        texte: 'Épiceries, primeurs, restaurants : le goûter ne manque pas **rue du Faubourg-Saint-Denis**. Les porches et les cours anciennes, comme au passage du Désir, donnent ensuite un abri à deux pas. Un oiseau repu n’a qu’à lever l’aile. Voilà le lieu typique où un seul immeuble mal fermé peut accueillir ceux que les autres refusent. Une action commune entre la boutique et la copropriété prend ici tout son sens.',
        photo: photoVille('paris-10', 'passage-du-desir.jpg', 'Le porche voûté du passage du Désir, son plafond peint, sa tête sculptée et sa grille à pointes', 'Le porche du **passage du Désir** : une voûte, des moulures, et la rue commerçante juste devant.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1210518_Paris_X_passage_du_Desir_rwk.jpg'),
      },
      {
        nom: 'Dernière étape : les étages près de la porte Saint-Denis',
        texte: 'Le soir vient, l’oiseau cherche de la hauteur et du calme. Sur les Grands Boulevards, les immeubles à balcons successifs qui encadrent la **porte Saint-Denis** offrent, en théorie, une place par fenêtre. C’est à ce moment du trajet que votre rebord entre en scène, et que notre travail devient efficace. Fermer le dortoir touche l’oiseau là où il revient chaque nuit, et non là où il ne fait que passer.',
        photo: photoVille('paris-10', 'porte-saint-denis.jpg', 'L’arc sculpté de la porte Saint-Denis entre des immeubles à balcons', 'La **porte Saint-Denis** : tout autour, des balcons superposés où un oiseau peut choisir sa nuit.', 'Coyau', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Porte_Saint-Denis_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître un voyageur, un locataire, un propriétaire : pigeons du 10e et leurs traces',
    intro: 'Tous les oiseaux aperçus à votre fenêtre n’ont pas l’intention d’y rester. Le plumage donne l’espèce, les traces donnent le statut.',
    items: [
      {
        nom: 'Le biset, navetteur de la ville',
        texte: 'Gris, le cou parcouru de **reflets violacés**, il mange au sol et se repose sur le bâti. C’est lui que l’on imagine sur un quai de gare, et c’est lui qu’il faut attendre sur une corniche. Ses pattes cherchent du plat et du dur, à l’image des falaises où vit la forme sauvage. Une bande de pics ou un fil bien placé suffit à lui faire sauter un arrêt.',
        photo: { ...PH_BISET, legende: 'Des **bisets au sol** : à cette heure ils mangent, le dortoir se cherche plus haut.' },
      },
      {
        nom: 'Le ramier, riverain des arbres',
        texte: 'Lui voyage moins entre le bitume et la pierre. Plus gros, **deux taches blanches au cou** chez l’adulte, gorge rosée, il niche dans les arbres et découvre les jardinières. Le long du canal, un balcon à la hauteur des cimes prolonge simplement son territoire. Le filet est la bonne réponse, à condition que les plantes ne contiennent pas déjà une couvée.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier et ses jeunes** : un familier des branches, qui peut adopter un bac au même niveau.' },
      },
      {
        nom: 'Le nid, quand le trajet s’arrête',
        texte: 'Un va-et-vient avec des tiges, puis un oiseau qui ne bouge plus : l’escale est devenue maison. Un biset pond **le plus couramment deux œufs** et peut revenir plus tard au même nid. La loi interdit d’y toucher tant qu’il sert. On relève la date, on garde ses distances, et l’on se tient prêt à fermer dès que les jeunes auront pris leur envol.',
        photo: { ...PH_NID, legende: 'Deux **œufs au fond d’un bac** : fin du trajet, début de l’attente.' },
      },
      {
        nom: 'Les fientes, horaires affichés',
        texte: 'Mouillées et éparses, elles viennent d’un passage récent. Empilées et friables, elles disent **des nuits et des nuits**. Dans ce dernier cas, ne secouez rien : l’ornithose, une infection des poumons, peut se transmettre par la poussière respirée. Le nettoyage se fait trempé, avec une protection respiratoire, et jamais au souffleur ni au balai de cour.',
        photo: { ...PH_FIENTES, legende: 'Une **pyramide de fientes** : le reçu d’un dortoir ancien.' },
      },
    ],
  },
  local: {
    titre: 'Entre table et dortoir : la routine des pigeons, clé d’un bon dépigeonnage dans le 10e',
    paras: [
      'Un pigeon n’a pas besoin de trouver tout au même endroit. Il lui faut de la nourriture, un point d’eau et un refuge, et la ville les lui propose séparément. Dans le 10e, les gares, les rues commerçantes et le canal peuvent remplir les deux premières fonctions. **La troisième se joue sur les immeubles.** C’est la seule sur laquelle un particulier, un hôtel ou une copropriété a réellement prise.',
      'Cette séparation explique bien des déceptions. On balaie devant sa porte, on interdit le pain dans la cour, et les fientes continuent. Normal : l’oiseau mange plus loin. À l’inverse, quelqu’un qui habite une rue sans aucun commerce peut hériter d’un perchoir très occupé. Demandez-vous donc moins « qui les nourrit ? » que « **qu’est-ce qui les abrite ?** ».',
      'Les infrastructures ajoutent leurs propres reliefs. Entre Barbès et Colonel-Fabien, la ligne 2 du métro circule **en aérien** ; ailleurs, des voies ferrées ouvrent de larges couloirs entre les bâtiments. Les logements qui leur font face ont une vue dégagée, donc une approche facile pour un oiseau. Les ouvrages relèvent de leurs gestionnaires. Votre façade, de vous et de vos voisins.',
      'Enfin, l’arrondissement mélange les âges. À côté des immeubles du XIXe siècle, on y trouve des constructions plus récentes, avec loggias, toits plats et coursives. Un toit plat peut retenir l’eau de pluie, une **loggia** garde le sec : à eux deux, ils raccourcissent encore le trajet. Dans une résidence, nous proposons d’inspecter ces deux niveaux avant de s’occuper des appuis de fenêtre.',
    ],
  },
  intervention: {
    titre: 'Comment nous intervenons contre les pigeons à Paris 10e (75010) : l’itinéraire inversé',
    etapes: [
      { t: 'On part du dortoir', x: 'Photo du dépôt, photo de ce qui se trouve au-dessus, heure des salissures. De là, nous repérons l’appui à condamner. Le chiffrage est gratuit : **dès 150 € TTC** pour un rebord ou un balcon, pose comprise, et **sur devis** pour une toiture, une cour ou une façade ([barème pigeons](/tarifs/pigeons)).' },
      { t: 'On efface les traces', x: 'Le dépôt est mouillé, décroché en plaques, emballé, puis la surface est rincée et **désinfectée**. Le personnel est équipé de gants, d’une combinaison et d’un masque. Au-dessus d’un trottoir passant, la zone de travail est balisée avant le premier coup d’éponge.' },
      { t: 'On ferme l’escale', x: 'Pics inox sur ce qui est étroit, filet câblé sur ce qui est creux, fil sur ce qui est fin, grillage sur ce qui est percé. Nous regardons aussi l’**arrêt suivant**, c’est-à-dire l’appui voisin que l’oiseau essaiera en premier.' },
      { t: 'On vérifie le nouveau trajet', x: 'Pendant une dizaine de jours, observez où se posent les habitués. S’ils ont trouvé une brèche dans la protection, signalez-la : la pose est **garantie un an** et l’ajustement en fait partie.' },
    ],
  },
  cas: {
    titre: 'Pas d’exterminateur sur le trajet : cinq histoires plausibles de pigeons dans le 10e',
    cas: [
      { t: 'L’hôtel à deux pas des voies', x: 'Imaginons une réception qui reçoit la même remarque à chaque départ : du bruit sur l’appui dès l’aube. Les chambres touchées sont toutes sur la même ligne verticale. Au sommet, un bandeau sert de dortoir. On l’équipe en priorité, puis on nettoie les appuis inférieurs, qui ne faisaient que recevoir.' },
      { t: 'Le snack, la banne et le troisième étage', x: 'Situation type : le restaurateur est accusé de tout. Ses frites nourrissent les oiseaux, c’est possible, mais ils dorment au troisième, sur le balcon d’un logement en travaux. Chacun fait sa part. Le commerce ferme ses poubelles, le propriétaire laisse poser un filet, et la banne reste propre.' },
      { t: 'La péniche de passage', x: 'Un occupant de bateau découvre des taches sur son pont après une escale. Dans cet exemple, inutile d’équiper quoi que ce soit : l’oiseau se posait là faute de mieux. Un nettoyage à l’eau, une bâche bien tendue sans creux, et aucune miette laissée dehors suffisent à clore l’incident.' },
      { t: 'La loggia de la résidence récente', x: 'Une famille y range une poussette et des cartons. Les pigeons en profitent, sans nid pour l’instant. Nous proposerions de dégager l’espace, de laver, puis de tendre un filet qui préserve l’usage du lieu. Deux voisins demandent la même chose : la pose est alors pensée pour toute la rangée.' },
      { t: 'Le toit-terrasse où l’eau stagne', x: 'Hypothèse : une évacuation bouchée par des plumes crée une mare sur un toit plat, et les oiseaux viennent y boire. L’appel arrive pour des infiltrations. L’ordre logique est de rétablir l’écoulement, d’enlever les débris à l’humide, puis d’étudier la protection des rebords autour.' },
    ],
  },
  quiPaie: {
    titre: 'Dépigeonnage dans le 10e : à chaque lieu du trajet, son payeur',
    paras: [
      '**Là où l’oiseau mange, sur la voie publique**, la Ville est compétente. L’article 120 du règlement sanitaire départemental défend de déposer de la nourriture qui attire les pigeons, et l’amende annoncée est de 135 €. Vous pouvez signaler un nourrissage qui se répète. Vous ne pouvez pas, en revanche, demander à la collectivité de protéger votre façade.',
      '**Là où il se pose, sur un immeuble**, tout dépend de la partie touchée. Corniche, toit, porche et cour sont en principe à la charge de la copropriété, qui passe commande par son syndic. L’enseigne et la banne concernent l’exploitant. Le devis peut comporter un lot pour chacun, exécuté au cours de la même venue si tous sont d’accord.',
      '**Là où il dort, sur votre balcon**, l’occupant assure l’entretien : le nettoyage de la terrasse compte parmi les réparations locatives. La fixation d’un filet requiert l’autorisation du bailleur. Écrivez-lui en joignant une photo et le devis, puis attendez sa réponse avant de percer. Notre article [locataire ou bailleur, qui règle la note des nuisibles](/blog/nuisibles-location-copropriete-qui-paie) traite les cas litigieux.',
    ],
  },
  faq: [
    { q: 'Les pigeons des gares viennent-ils dormir sur les immeubles du 10e ?', a: 'Nous n’avons aucun moyen de suivre un oiseau donné, donc nous ne l’affirmerons pas. Un biset peut toutefois manger dans un lieu et se reposer dans un autre. Que le vôtre vienne d’un parvis ou d’un square, la réponse reste la même : retirer l’appui.' },
    { q: 'À quelle heure faut-il observer pour trouver le dortoir ?', a: 'Au crépuscule et tôt le matin. Le soir, vous verrez où l’oiseau s’arrête et ne repart plus. Le matin, les taches fraîches confirment l’endroit. Deux observations valent mieux qu’une, et une photo prise d’en face montre l’appui mieux que depuis votre fenêtre.' },
    { q: 'Quel est le tarif d’un dépigeonnage à Paris 10e ?', a: 'Comptez à partir de **150 € TTC** pour un rebord ou un balcon, avec la pose. Une loggia de grande taille, un toit plat, une cour ou un porche font l’objet d’un devis gratuit. La page [prix pigeons](/tarifs/pigeons) explique ce qui fait varier le montant.' },
    { q: 'J’habite au bord du canal Saint-Martin : dois-je craindre plus de pigeons ?', a: 'L’eau et les pique-niques peuvent retenir des oiseaux dans le secteur. Cela ne signifie pas qu’ils choisiront votre logement. Un balcon vivant, sans carton ni bac vide, a peu d’intérêt pour eux. Si un ramier inspecte vos plantes, pensez au filet.' },
    { q: 'Mes fenêtres donnent sur le métro aérien, le bruit devrait les éloigner, non ?', a: 'On pourrait le croire. Un pigeon urbain s’accoutume à un bruit régulier qui ne lui fait aucun mal. Il regarde surtout l’abri et la stabilité du support. Ne comptez donc pas sur les rames pour faire le travail d’une barrière.' },
    { q: 'Un locataire du dessus nourrit les oiseaux à sa fenêtre : que faire ?', a: 'Une conversation d’abord, en rappelant l’interdiction et l’amende. Puis un courrier du syndic ou du bailleur, avec les dates. La nourriture qui tombe intéresse aussi d’autres animaux, voir [pigeons nourris, rats attirés](/blog/nourrir-oiseaux-pigeons-attire-rats). La protection des appuis reste utile dans l’intervalle.' },
    { q: 'Mon commerce du faubourg Saint-Denis a une banne pleine de fientes : par quoi commencer ?', a: 'Repérez ce qui se trouve à l’aplomb. La toile reçoit, elle ne loge pas forcément l’oiseau. Si le perchoir est une moulure de l’immeuble, prévenez le bailleur ; si c’est le coffre de la banne, il peut être nettoyé puis équipé avant l’ouverture.' },
    { q: 'Après un dépigeonnage, les pigeons changent-ils simplement de balcon ?', a: 'Ils cherchent une autre halte, c’est vrai. C’est pourquoi nous examinons les appuis proches et vous signalons les plus tentants. Quand plusieurs logements de la même façade sont concernés, une pose coordonnée évite de déplacer le souci d’une fenêtre à l’autre.' },
    { q: 'Puis-je bloquer le passage avec du grillage à poules ?', a: 'Ce matériau rouille, se déforme et laisse des bords coupants. Un oiseau peut s’y blesser et le voisin y accrocher son linge. Un filet prévu pour cet usage, tendu sur câble, est plus sûr, plus propre à l’œil et plus facile à démonter.' },
    { q: 'Que faire si des œufs apparaissent entre le devis et la pose ?', a: 'Nous prévenir, tout simplement. La date change, le devis reste utile. Après 16 à 19 jours de couvaison viennent cinq semaines environ avant les premiers vols. La règle est rappelée dans [que faire d’un nid de pigeon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Le toit plat de notre résidence est-il un problème ?', a: 'Il peut le devenir si l’eau y stagne ou si des gaines y forment des abris. Un tour de contrôle par une personne autorisée, avec des photos, permet d’en juger. L’accès et les protections de rive sont ensuite étudiés sur devis.' },
    { q: 'Est-ce que vous attrapez les pigeons pour les relâcher ailleurs ?', a: 'Non, ni capture ni transport. Un oiseau déplacé peut revenir, et le perchoir libéré attendrait le suivant. Nous modifions le lieu, pas l’animal. C’est moins spectaculaire, mais le résultat se vérifie chaque matin sur votre appui.' },
    { q: 'Faut-il craindre une maladie en marchant sur des fientes dans la rue ?', a: 'Un contact bref avec une semelle présente peu de risque. Essuyez-la à l’humide avant de rentrer. Le danger décrit par les organismes de santé concerne surtout la poussière sèche que l’on respire lors d’un nettoyage mal conduit.' },
    { q: 'Comment laver mon balcon sans envoyer de poussière chez le voisin ?', a: 'Couvrez les traces de papier absorbant imbibé, patientez, ramassez, puis mettez le tout dans un sac fermé. Aucun jet puissant. Au-delà d’une petite surface, arrêtez-vous et lisez [les précautions pour nettoyer des fientes](/blog/fientes-de-pigeon-dangers-nettoyage), ou appelez-nous.' },
    { q: 'Je suis asthmatique ou enceinte : puis-je assister au nettoyage ?', a: 'Restez plutôt dans une autre pièce, fenêtres fermées, et demandez l’avis de votre médecin. Une personne immunodéprimée ne doit pas nettoyer elle-même. Le chantier peut se dérouler sans vous, si quelqu’un d’autre nous ouvre.' },
    { q: 'Un effaroucheur sonore serait-il utile dans une cour ?', a: 'Il gênerait vos voisins avant de gêner l’oiseau, qui finit par ignorer un son sans conséquence. Nous n’installons ni appareil sonore, ni laser. Nos solutions travaillent en silence : pics, fil tendu, filet ou, sur devis, câble électrifié à basse tension.' },
    { q: 'Combien de temps un filet de dépigeonnage reste-t-il en bon état ?', a: 'Cela dépend de l’exposition au soleil, au vent et des frottements. Nous ne promettons pas une durée au hasard. La pose est couverte un an, et un contrôle visuel régulier permet de repérer une attache fatiguée avant qu’un passage ne s’ouvre.' },
    { q: 'Intervenez-vous pour un hôtel proche de la gare de l’Est ?', a: 'Oui, chambre par chambre ou sur une ligne d’appuis. Précisez les étages concernés et les heures où les chambres se libèrent. D’autres exemples par métier sont rassemblés sur la page [professionnels](/professionnels).' },
    { q: 'Quels arrondissements voisins desservez-vous ?', a: 'Tous ceux qui touchent le 10e : [Paris 2e](/depigeonnage/paris-2), [Paris 3e](/depigeonnage/paris-3), [Paris 9e](/depigeonnage/paris-9), [Paris 11e](/depigeonnage/paris-11), [Paris 18e](/depigeonnage/paris-18) et [Paris 19e](/depigeonnage/paris-19). Pour une commune de banlieue, passez par [notre page pigeons](/services/pigeons).' },
    { q: 'Comment demander un dépigeonnage dans le 10e ?', a: 'Un message WhatsApp au **07 68 07 72 19** avec deux images et l’heure à laquelle les oiseaux se posent, voilà une demande parfaite. Au téléphone, nous posons les mêmes questions. Devis gratuit, réponse tous les jours de la semaine.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI10,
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
      titre: 'Se débarrasser des pigeons à Paris 10e (75010) : le trajet résumé en sept lignes',
      points: [
        '**Ils mangent ici, ils dorment là** : agissez sur le dortoir.',
        '**Taches du matin** : l’oiseau a passé la nuit juste au-dessus.',
        '**Taches de midi** : simple pause, un appui à équiper.',
        '**Tiges au bec** : un nid se prépare, le temps presse.',
        '**Œufs présents** : l’escale est fermée aux travaux, pas à l’oiseau.',
        '**Banne ou store sali** : cherchez la moulure qui le surplombe.',
        '**Un balcon, un rebord** : 150 € TTC pour commencer, pose et garantie d’un an comprises ([prix complets](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Nous citons la Ville de Paris pour les fientes et l’amende, une encyclopédie pour la vie du biset, l’Insee pour la superficie. Le parcours décrit plus haut est une illustration, pas un relevé. Un chantier réel, lui, est à voir ici : [filet et nettoyage d’un balcon](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Des oiseaux qui tournent en criant l’été autour d’un toit ne sont pas des pigeons : ce peut être des martinets, protégés comme les hirondelles et les moineaux. On laisse alors l’accès à leur nid. Un doute ? Passez par la page [identifier](/identifier-nuisible).',
    methodes: {
      titre: 'Traitement anti-pigeons dans le 10e : une barrière pour chaque type de halte',
      intro: 'Halte courte, sieste, nuit ou nichée : plus l’oiseau tient à l’endroit, plus la protection doit être fermée. Voici comment nous graduons la réponse.',
      items: [
        { t: 'Halte courte : le fil', x: 'Sur une rambarde où l’oiseau ne fait que passer, un fil d’inox tendu gêne l’atterrissage. Il se devine à peine et ne retient ni feuilles ni papiers gras portés par le vent.' },
        { t: 'Sieste répétée : les pics', x: 'Coffre de banne, corniche basse, dessus d’enseigne. Les tiges occupent la largeur du support. Elles demandent un socle nettoyé et une vérification après chaque lavage de façade.' },
        { t: 'Nuit au sec : le filet', x: 'Loggia, balcon profond, porche : il faut fermer le volume. Le câble suit le contour, la maille est tirée, les angles sont repris un par un. C’est la réponse la plus complète pour un logement.' },
        { t: 'Refuge sous les toits : le grillage', x: 'Lucarne ou jour sous une rive : après contrôle des combles, on ferme par un grillage qui laisse respirer la charpente. Si un nid est occupé, le chantier attend.' },
        { t: 'Avant tout : le lavage', x: 'Aucun traitement ne tient sur des fientes. Elles sont retirées mouillées, le support est désinfecté, et la protection se fixe sur une surface sèche.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous appeler pour un dépigeonnage dans le 10e',
      items: [
        { t: 'Nous cherchons la cause', x: 'Où l’oiseau dort, à quelle heure il arrive, par où il entre : le matériel vient après.' },
        { t: 'Nous parlons à tout le monde', x: 'Commerçant, bailleur, gardien, voisin : chacun reçoit la part de l’explication qui le concerne.' },
        { t: 'Nous travaillons quand la rue se calme', x: 'Un soir ou un dimanche, sans majoration, si le trottoir est trop chargé en journée.' },
        { t: 'Nous refusons les fausses solutions', x: 'Glu, poison, pièges : ni efficaces dans la durée, ni acceptables pour l’animal.' },
        { t: 'Nous annonçons les limites', x: 'Un balcon protégé n’empêche pas un oiseau de se poser sur le toit d’en face, et nous vous le disons.' },
        { t: 'Nous revenons si besoin', x: 'Durant un an, un défaut de pose exploité par un pigeon est corrigé.' },
      ],
    },
    attente: {
      titre: 'Deux jours pour mener l’enquête dans le 10e, sans aggraver la situation',
      faire: [
        'Relever l’**heure** des premières et des dernières taches.',
        'Demander une **photo au voisin d’en face**.',
        'Ranger **cartons et poussettes** de la loggia.',
        'Placer un **carton jetable** sous le point de chute.',
        'Prévenir le **syndic** si l’eau du toit s’écoule mal.',
      ],
      eviter: [
        'Déplacer un **nid occupé** sur le balcon d’à côté.',
        'Répandre du **poivre ou de la javel** sur l’appui.',
        'Utiliser un **souffleur** sur un dépôt sec.',
        'Monter seul sur un **toit de zinc**.',
        'Accuser le **restaurant du bas** avant d’avoir levé la tête.',
      ],
      note: 'Si les bruits viennent plutôt de l’intérieur d’une cloison ou d’un plafond, un autre visiteur est possible : voyez [comment identifier l’animal au bruit](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Le devis d’un dépigeonnage dans le 10e reflète l’importance de l’escale : un rebord de fenêtre demande peu de matériel, un toit plat ou un porche réclame une étude et un accès adapté.',
    garantie: {
      titre: 'Pose garantie un an : l’oiseau cherche un nouvel itinéraire, gardez un œil dessus',
      paras: [
        'Un habitué ne renonce pas dès le premier soir. Il se présente, hésite, se pose à côté. Au bout de quelques nuits, son trajet s’est déplacé. S’il réussit pourtant à **se faufiler**, notez par où, faites une image et envoyez-la : l’année de garantie sert à corriger ce genre de détail.',
        'Songez aussi à ce qui bouge autour de vous. Un échafaudage démonté, un arbre taillé sur le quai, un voisin qui déménage : l’environnement change et **de nouvelles haltes s’ouvrent**. Un regard sur vos protections à ces occasions vaut mieux qu’un contrôle à date fixe que l’on oublie.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants, résidences du 10e : ne plus être un arrêt sur la ligne',
      intro: 'Dans un secteur de passage, un établissement ne choisit pas les oiseaux qui survolent la rue. Il choisit en revanche ce qu’il leur laisse comme place.',
      items: [
        { t: 'Hôtels près des gares', x: 'Appuis de chambres, marquise, puits de jour. Nous commençons par l’étage le plus haut touché, puis descendons, pour ne pas salir deux fois.' },
        { t: 'Cafés et restaurants du canal', x: 'Terrasse, coffre de store, réserve de chaises : la pose se fait hors service, avec un rappel simple sur les assiettes à débarrasser.' },
        { t: 'Commerces alimentaires', x: 'Étals extérieurs et livraisons matinales attirent l’oiseau au sol. Le dessus de la devanture est protégé, les cageots vides rentrent à l’abri.' },
        { t: 'Bailleurs et syndics', x: 'Loggias, coursives et toits plats se traitent par ligne entière. Un interlocuteur, un planning, des occupants prévenus : voir l’espace [copropriétés](/professionnels/coproprietes).' },
      ],
    },
    prevention: {
      titre: 'Sortir votre balcon du 10e de la carte des pigeons : cinq habitudes simples',
      items: [
        { t: 'Le matin : effacer l’étape', x: 'Une tache fraîche essuyée avec un papier mouillé ne devient pas une couche. Trente secondes, et vous savez aussi si quelqu’un a dormi là.' },
        { t: 'Le midi : ne rien laisser', x: 'Déjeuner dehors, oui, abandonner l’assiette, non. Secouez la nappe au-dessus de l’évier, pas du garde-corps.' },
        { t: 'Le soir : être visible', x: 'Une présence, une chaise déplacée, une plante arrosée à l’heure où l’oiseau choisit sa place peut suffire à le faire hésiter.' },
        { t: 'Chaque saison : trier la loggia', x: 'Ce qui s’entasse finit par faire un abri. Descendez à la cave ce que vous n’utilisez plus, ou placez-le dans un coffre fermé.' },
        { t: 'Avant les vacances : vérifier l’eau', x: 'Soucoupes, seaux et bâches creuses deviennent des abreuvoirs. Retournez-les avant de fermer la porte.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 10e (75010) : quand l’escale tourne mal',
      paras: [
        'Un trottoir très passant devenu glissant, un oiseau emmêlé dans un vieux filet, une évacuation de toit bouchée un jour d’orage, un pigeon enfermé dans une réserve alimentaire : ne patientez pas, ce sont des **urgences**. Éloignez le public, gardez les fenêtres proches fermées et ne tentez aucun sauvetage au-dessus du vide.',
        'Notre numéro, le **07 68 07 72 19**, est actif du lundi au dimanche, y compris le soir, sans hausse de prix. Une urgence bien décrite se traite mieux : lieu, étage, danger, présence d’un nid. Pour l’oiseau blessé, demandez l’aide d’un centre de soins agréé pour la faune sauvage.',
      ],
    },
    mairieNote: 'La **mairie du 10e** n’équipe ni les balcons ni les toits privés. Selon l’endroit, adressez-vous au **bailleur**, au **syndic** ou au gestionnaire du site ferroviaire. Pour les quais, les parvis publics et le nourrissage dans la rue, l’interlocuteur est la Ville de Paris.',
  },
}

export default fiche
