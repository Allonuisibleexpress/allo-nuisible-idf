// Dépigeonnage à Rueil-Malmaison (26/12/2026). Angle : le propriétaire de pavillon, faire le tour de sa maison du faîtage à l’abri de jardin.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/rueil-malmaison.txt et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV } from '@/lib/refonte-pigeons-commun'

const GEO = geo('92063', 'Rueil-Malmaison')
const INSEE = { label: 'Insee, dossier complet, Rueil-Malmaison (92063) : maisons, appartements et statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92063' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Faîtage, cheminée, gouttière, auvent, abri de jardin : une maison de Rueil-Malmaison offre plus de places assises aux pigeons qu’un balcon de ville. La bonne nouvelle, c’est que vous décidez seul des travaux. Faites le tour du pavillon avec nous : nous montons sur le toit, nous nettoyons, nous protégeons, et les oiseaux gardent leurs plumes.',
  societe: {
    titre: 'Une société de dépigeonnage pour les maisons de Rueil-Malmaison (92500), toiture comprise',
    paras: [
      'En appartement, on regarde son balcon. En pavillon, il faut regarder **quatre façades et deux pentes de toit**. C’est tout l’enjeu à Rueil-Malmaison, la commune la plus étendue des Hauts-de-Seine, où un logement sur cinq environ est une maison. Les oiseaux peuvent se tenir côté rue le matin, côté jardin l’après-midi, et ne laisser de trace que sur la terrasse. Chercher le problème là où l’on nettoie, c’est parfois chercher du mauvais côté.',
      'Notre **société de dépigeonnage** prend donc la maison dans son ensemble. L’équipe intervient elle-même sur les toitures et les façades, en plus des balcons, des fenêtres et des cours : elle dégage une gouttière obstruée par un nid abandonné, équipe une rive ou un faîtage, ferme une ouverture de combles. Ces travaux se chiffrent **sur devis**, après étude de l’accès, avec une nacelle si la configuration l’exige.',
      'Nous partons de Saint-Maurice, y compris le dimanche et en soirée, sans majoration. Et comme un jardin attire d’autres locataires, deux de nos pages complètent celle-ci : la [dératisation à Rueil-Malmaison](/deratisation/rueil-malmaison), utile dès que des graines traînent au sol, et les [chenilles processionnaires à Rueil-Malmaison](/chenilles-processionnaires/rueil-malmaison), si un pin pousse près de la maison.',
    ],
  },
  chiffres: [
    { valeur: '8 415', texte: 'maisons à Rueil-Malmaison, soit 20,8 % des logements : à chaque fois un toit, des gouttières et parfois un garage dont un seul foyer a la charge.', source: INSEE },
    { valeur: '14,53 km²', texte: 'entre la Seine, les coteaux et la forêt : l’oiseau des façades et celui des arbres peuvent s’y croiser au-dessus d’un même jardin.', source: GEO },
    { valeur: '2 œufs', texte: 'par ponte en général chez le biset. Un simple creux derrière une cheminée peut suffire à les accueillir.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes par oiseau et par an au maximum, d’après la Ville de Paris, qui signale aussi que nids et plumes bouchent les gouttières.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Rueil-Malmaison : cinq secteurs, cinq parties de la maison à inspecter',
    intro: 'La mairie découpe la commune en douze villages. Nous en retenons cinq visages, chacun associé à un détail de construction que l’on oublie de regarder.',
    zones: [
      {
        nom: 'Buzenval et les abords de Saint-Cucufa : le toit de tuiles',
        texte: 'Au sud, les jardins touchent les arbres. Les toitures de tuiles y présentent des pentes, des fenêtres de toit et des **souches de cheminée** qui coupent le vent. Un oiseau peut se tenir au faîtage pour surveiller, puis se glisser derrière la souche pour nicher. Depuis la pelouse, rien ne se voit ; depuis la rue d’en haut, tout se comprend. Reculez de vingt pas avant de conclure que le toit est vide.',
        photo: photoVille('rueil-malmaison', 'vignoble-buzenval.jpg', 'Rangs de vigne et pavillons à toits de tuiles rouges, avec cheminée et fenêtre de toit, sur un coteau boisé de Rueil-Malmaison', 'Des **toits de tuiles à Rueil** : la cheminée protège du vent, et ce qui s’y cache échappe au regard depuis le jardin.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rueil-Malmaison_Vignoble_001.JPG'),
      },
      {
        nom: 'Les Coteaux et le Plateau : la gouttière et le mur mitoyen',
        texte: 'Sur les pentes, les pavillons s’alignent derrière leurs murets. Une **gouttière** partagée ou un pignon mitoyen ne connaît pas la limite de propriété, et le pigeon non plus. Si l’eau déborde chez vous alors que le nid est chez le voisin, une visite commune vaut mieux que deux devis qui se contredisent. Nous signalons ce qui relève de chaque côté avant d’intervenir.',
        photo: photoVille('rueil-malmaison', 'rue-des-talus.jpg', 'La rue des Talus à Rueil-Malmaison, ses murets, ses portails et ses pavillons aux cheminées de brique', 'La **rue des Talus** : des maisons rapprochées, des cheminées de brique, et des descentes d’eau à garder libres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Talus_-_Rueil-Malmaison_(FR92)_-_2023-09-09_-_1.jpg'),
      },
      {
        nom: 'Les bords de Seine : dépendances et toits plats',
        texte: 'Belle Rive, Rueil-sur-Seine et les berges offrent de l’eau, des saules et des bâtiments aux volumes simples. Le détail à inspecter ici est l’**annexe** : garage, remise, local à vélos, là où l’on peut rester des semaines sans entrer. Une poutre sous un appentis ouvert forme un perchoir au sec. Un filet ferme le dessous de la charpente ; la porte reste utilisable et les outils retrouvent un établi propre.',
        photo: photoVille('rueil-malmaison', 'maison-giquel.jpg', 'La maison Giquel, bâtiment bas à toit plat, au bord de l’allée arborée du quai à Rueil-Malmaison', 'La **maison Giquel**, au bord d’une allée plantée : un volume bas, un sommet plat, des arbres à deux battements d’ailes.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rueil-Malmaison_La_Maison_Giquel_au_49_quai_Adolphe_Giquel_001.JPG'),
      },
      {
        nom: 'La Malmaison et Bois-Préau : lucarnes et corniches',
        texte: 'Autour du domaine et du parc, une demeure ancienne peut réunir un **toit à lucarnes**, une corniche saillante et des volets clos si elle est peu occupée. La pierre y mérite un soin particulier : les fientes sont acides et laissent une marque. Nous ramollissons le dépôt à l’eau, sans jet violent, puis nous posons un fil ou des pics discrets sur la partie plate, jamais au milieu du décor sculpté.',
        photo: photoVille('rueil-malmaison', 'bois-preau.jpg', 'La façade de pierre du château de Bois-Préau à Rueil-Malmaison, son toit d’ardoise à lucarnes et ses cheminées', 'Le **château de Bois-Préau** : une corniche continue, des lucarnes et des cheminées, le toit classique en grand format.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rueil-Malmaison_Ch%C3%A2teau_de_Bois-Pr%C3%A9au_001.jpg'),
      },
      {
        nom: 'Le Centre-Ville et Plaine-Gare : l’immeuble reprend la main',
        texte: 'Autour de la gare et de l’hôtel de ville, on retrouve des résidences, des commerces et des balcons. La règle change : le toit n’appartient plus à une personne mais à tous. Vous pouvez protéger votre balcon ; pour la **terrasse supérieure**, l’auvent du hall ou la façade, le syndic commande. Un relevé commun évite que l’oiseau ne passe du troisième au quatrième étage pendant que chacun attend l’autre.',
        photo: photoVille('rueil-malmaison', 'hotel-de-ville.jpg', 'L’hôtel de ville de Rueil-Malmaison, façade contemporaine de verre et de béton rythmée par des avancées verticales', 'L’**hôtel de ville** et ses avancées régulières : au centre, on protège un bâtiment, plus seulement une maison.', 'Christophe Barbarin', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rueil-Malmaison_-_New_town_hall.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Pigeon du toit ou pigeon du jardin ? Les reconnaître à Rueil-Malmaison',
    intro: 'Dans une ville de forêt et de pavillons, deux espèces peuvent partager votre pelouse. L’une peut vouloir votre toit, l’autre plutôt votre cerisier.',
    items: [
      {
        nom: 'Celui du toit : le pigeon biset',
        texte: 'Silhouette moyenne, plumage gris, cou qui brille au soleil. À l’état sauvage il habite les parois rocheuses ; à défaut, il se contente d’un **rebord, d’un creux ou d’une charpente**. S’il marche sur vos tuiles et disparaît derrière la cheminée, c’est lui qu’il faut empêcher de s’installer. Le même nid peut resservir, d’où l’utilité de le retirer dès qu’il est abandonné.',
        photo: { ...PH_BISET, legende: 'Le **biset** se promène au sol sans crainte ; sa vraie maison, c’est un creux en hauteur.' },
      },
      {
        nom: 'Celui des branches : le pigeon ramier',
        texte: 'Le grand pigeon de la pelouse, poitrine teintée de rose, **virgule blanche au cou**. Il construit dans les arbres et n’a rien à faire de vos combles. Dans un jardin, sa présence ne justifie pas un chantier : on déplace la table placée sous la branche, on laisse le nid tranquille. S’il choisit une jardinière contre la maison, alors seulement on parle de filet.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier sur son nid** : dans un arbre du jardin, on le laisse finir sa saison.' },
      },
      {
        nom: 'Le nid coincé dans la toiture',
        texte: 'Il ressemble à un petit fagot renversé. Posé dans un chéneau ou au pied d’une lucarne, il freine l’eau et retient les feuilles. Avant d’y porter la main, une vérification s’impose : œufs ou jeunes présents, le code de l’environnement interdit de le détruire, et **la gouttière attendra**. Vide et délaissé, il s’enlève à l’humide, avec des gants.',
        photo: { ...PH_NID, legende: 'Un **nid garni** dans un bac : la même scène se joue parfois derrière une souche de cheminée.' },
      },
      {
        nom: 'La trace sur la terrasse ou la voiture',
        texte: 'Des taches alignées sous une rive de toit désignent une file de dormeurs. Une tache isolée, une branche. Tant qu’elles sont fraîches, un chiffon mouillé suffit. Dans un garage ou un grenier, un tas sec se traite autrement : le balayer mettrait en suspension des **poussières à ne pas respirer**, car elles peuvent transmettre l’ornithose.',
        photo: { ...PH_FIENTES, legende: 'Un **amas sec** dans un lieu couvert : on ferme la porte, on ne passe pas le balai.' },
      },
    ],
  },
  local: {
    titre: 'Le tour du pavillon en dix minutes : votre propre diagnostic à Rueil-Malmaison',
    paras: [
      'Sortez avec un carnet et une paire de jumelles. Commencez **côté rue**, du trottoir d’en face si possible. Regardez la ligne du faîtage, puis la cheminée, puis les deux rives. Un oiseau perché n’est qu’un indice. Deux oiseaux qui vont et viennent vers le même point, avec une brindille au bec, en sont un bien meilleur.',
      'Passez ensuite **sur les côtés**. C’est là que courent les descentes d’eau et que l’on trouve les sorties de ventilation. Une coulée sombre le long du mur trahit un débordement. Des plumes au pied d’une descente font penser à un bouchon plus haut. Ne démontez rien : prenez une photo et notez si la trace apparaît par temps sec ou après la pluie.',
      'Terminez **au fond du jardin**. L’abri, le carport, l’auvent du barbecue et la balançoire sont des perchoirs secondaires. La nourriture se trouve là aussi : un silo à graines, une gamelle, un compost ouvert, un arbre fruitier non ramassé. Ôter le repas ne chasse pas un couple installé, mais il évite d’en faire venir un second. C’est le rôle du propriétaire, le nôtre commence à l’échelle.',
      'Un dernier regard avant de parler de dépigeonnage, **à l’intérieur**. Dans les combles, éteignez la lampe : un rai de lumière entre deux tuiles ou au bord d’une lucarne montre un passage possible. Si vous entendez roucouler, n’obstruez pas l’ouverture. Un adulte enfermé dehors et des petits enfermés dedans, c’est une souffrance pour eux et une odeur pour vous. Appelez, et l’on décidera de l’ordre des choses.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage d’une maison à Rueil-Malmaison (92500) : comment se passe le chantier',
    etapes: [
      { t: 'Le repérage', x: 'Vos clichés des quatre côtés, pris du sol, nous suffisent pour une première lecture. Un appui de fenêtre ou un petit balcon relève du tarif d’entrée, **150 € TTC avec la pose**. Un toit, un pignon ou des combles : devis gratuit, établi une fois l’accès compris.' },
      { t: 'La vérification du nid', x: 'Rien ne se bouche avant de savoir qui est dedans. Un nid actif repousse la fermeture jusqu’au départ des jeunes, qui commencent à voler vers cinq semaines. Un nid abandonné est ôté, puis emballé.' },
      { t: 'L’eau d’abord, l’éponge ensuite', x: 'Les croûtes sont détrempées avant d’être soulevées. Sur tuile, zinc ou ardoise, nous évitons la pression, qui pousse l’eau sous la couverture. La **désinfection** vient en dernier, sur une surface nette.' },
      { t: 'La pose et le regard du jardin', x: 'Nous équipons les points relevés, puis nous redescendons vérifier du même endroit que vous. Pendant un an, si les pigeons trouvent une faille dans la protection, nous venons la reprendre.' },
    ],
  },
  cas: {
    titre: 'Ni exterminateur ni carabine : cinq maisons types de Rueil-Malmaison et leur solution',
    cas: [
      { t: 'La cheminée qui roucoule', x: 'Imaginons un salon où l’on entend un chant sourd dès l’aube. Le son descend par le mur, l’oiseau est posé contre la souche. Nous montons sur la toiture, vérifions l’absence de nichée et équipons le pourtour plat de pics. Le conduit lui-même, et tout ce qui touche au chauffage, reste l’affaire d’un ramoneur.' },
      { t: 'La gouttière qui pleure sur la terrasse', x: 'Situation type : l’averse passe, la terrasse goutte encore deux heures plus tard. Un nid abandonné forme barrage. On l’extrait, on libère l’écoulement, puis on protège l’angle où tout avait commencé. Sans cette dernière étape, le barrage renaîtrait.' },
      { t: 'Le grenier que l’on redécouvre', x: 'Cas imaginé : une lucarne au carreau cassé, un plancher blanchi, trois générations de brindilles. Ce chantier demande un devis à part. Nous mouillons, ramassons, désinfectons, puis un **grillage** ferme l’ouverture en attendant que le vitrier fasse son travail.' },
      { t: 'Le carport et la voiture tachée', x: 'Dans cet exemple, la peinture porte des marques chaque matin. L’oiseau dort sur la traverse, juste au-dessus du capot. Un filet tendu sous la charpente supprime le dortoir. Laver la voiture tous les samedis n’y aurait rien changé.' },
      { t: 'La maison en vente, vide depuis l’hiver', x: 'Scénario : personne n’a ouvert un volet depuis des mois et le premier visiteur remarque le balcon souillé. Le nettoyage est fait, l’appui protégé, et le toit examiné sur devis si le vendeur le demande. Un acheteur voit une maison entretenue, pas une volière.' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire, locataire, voisin : qui règle le dépigeonnage d’un pavillon à Rueil-Malmaison ?',
    paras: [
      '**Vous possédez la maison** : la décision vous revient, la dépense aussi, du faîtage à la clôture. C’est l’avantage du pavillon, aucune assemblée à convaincre. Demandez simplement à la mairie, avant une pose visible de la rue, si votre secteur a des règles d’aspect particulières. Nous choisissons ensuite un matériel aussi discret que le support le permet.',
      '**Vous la louez** : les gouttières à dégorger et la terrasse à tenir propre figurent dans la liste des réparations locatives publiée par Service-public.fr. Un toit à équiper ou une ouverture à fermer dépasse l’entretien courant ; parlez-en au bailleur par écrit, photos jointes, avant de commander. Les situations mixtes sont expliquées dans [nuisibles : locataire ou propriétaire ?](/blog/nuisibles-location-copropriete-qui-paie).',
      '**Le problème vient d’à côté** : un toit abandonné, un nourrissage au fond du jardin. L’article 120 du règlement sanitaire départemental interdit de déposer des graines ou des restes qui attirent les pigeons. Commencez par sonner chez le voisin. S’il ne répond pas, la mairie peut vous indiquer la démarche.',
    ],
  },
  faq: [
    { q: 'Qui peut monter sur mon toit à Rueil-Malmaison pour déloger des pigeons ?', a: 'Notre équipe, qui traite toitures et façades en plus des balcons. Le moyen d’accès est choisi au moment du devis, nacelle si besoin. N’y montez pas vous-même : une tuile humide couverte de fientes glisse comme du verglas.' },
    { q: 'Quel est le tarif d’un dépigeonnage pour une maison ?', a: 'Un rebord ou un balcon démarre à **150 € TTC**, pose comprise. Toiture, cheminée, combles et façade sont évalués sur devis gratuit, car la pente et l’accès comptent davantage que la longueur. Repères sur la page [tarifs pigeons](/tarifs/pigeons).' },
    { q: 'Les pigeons ont fait leur nid derrière ma cheminée : que faire ?', a: 'Photographiez de loin et cherchez à savoir si le nid est occupé. Avec des œufs ou des petits, on attend l’envol, c’est la loi. Une fois la place vide, nous l’enlevons, nous nettoyons et nous protégeons le pourtour de la souche.' },
    { q: 'Ma gouttière déborde : est-ce forcément un nid ?', a: 'Non, des feuilles peuvent produire le même effet, surtout près des arbres. Des plumes, des tiges croisées et des taches blanches orientent vers l’oiseau. Le contrôle se fait sur place ; si ce n’est pas un nid, nous vous le disons.' },
    { q: 'J’ai de grands arbres près de Saint-Cucufa : attirent-ils les pigeons sur ma maison ?', a: 'Ils conviennent surtout au ramier, qui niche dans les branches. Le biset, lui, cherche un abri bâti. Un grand arbre peut servir de poste d’observation, mais c’est l’ouverture sous le toit qui décide de l’installation. Inutile d’abattre quoi que ce soit.' },
    { q: 'Comment protéger un carport ou un auvent à Rueil ?', a: 'Si l’oiseau se tient dessus, des pics sur l’arête. S’il dort dessous, un filet fixé à la structure. Le hayon de la voiture doit encore pouvoir s’ouvrir : donnez-nous la hauteur nécessaire avec vos photos.' },
    { q: 'Des pigeons entrent dans mes combles : puis-je boucher le trou ?', a: 'Pas avant de savoir s’il y a des jeunes à l’intérieur. Fermer trop tôt les condamnerait. Une visite de jour, sans bruit, donne la réponse. Ensuite, nous nettoyons et posons un grillage qui laisse passer l’air.' },
    { q: 'Je suis locataire d’un pavillon des Coteaux : qui paie la protection du toit ?', a: 'L’entretien des gouttières vous incombe en principe. Un équipement fixé sur la toiture concerne le propriétaire. Transmettez-lui notre devis et l’image du dépôt, et ne laissez personne percer avant son accord écrit.' },
    { q: 'Mon voisin nourrit les pigeons dans son jardin : a-t-il le droit ?', a: 'Non, le règlement sanitaire départemental (article 120) proscrit ces distributions de graines et de restes. Une conversation règle parfois la question. Rappelez-lui que les restes profitent aussi [aux rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    { q: 'Puis-je garder une mangeoire à mésanges sans attirer les pigeons ?', a: 'Une mangeoire où seuls de petits oiseaux tiennent, garnie en faible quantité et sans graines au sol, limite l’invitation. Dès que des pigeons se rassemblent dessous, retirez-la quelque temps. Un plateau large posé sur un muret les nourrit à coup sûr.' },
    { q: 'Le nid est dans mon cerisier : intervenez-vous ?', a: 'Il s’agit probablement d’un ramier. Nous n’enlevons pas un nid dans un arbre et vous n’avez pas à le faire tant qu’il est occupé. Déplacez la table ou le bac à sable, et patientez. Les jeunes partis, la gêne disparaît.' },
    { q: 'Une chouette en plastique sur le toit suffit-elle ?', a: 'Elle étonne, puis elle fait partie du paysage. Un oiseau qui a déjà niché chez vous ne renonce pas pour un décor. Nous préférons supprimer l’appui ou fermer le creux : moins amusant, plus durable.' },
    { q: 'Les tuiles peuvent-elles être abîmées par la pose ?', a: 'Le mode de fixation est choisi selon la couverture : tuile, ardoise et zinc ne reçoivent pas les mêmes attaches. Une toiture fragile ou des éléments cassés sont signalés avant de commencer. Nous ne remplaçons pas un couvreur pour les réparations.' },
    { q: 'Est-ce mauvais pour la santé de laisser des fientes dans un grenier ?', a: 'Tant qu’on n’y touche pas, l’exposition reste limitée ; tout change lorsqu’on range ou qu’on balaie. Les poussières sèches peuvent transmettre l’ornithose. Fermez la trappe, n’envoyez personne de fragile, et lisez [comment nettoyer sans s’exposer](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Rat, fouine ou pigeon : quel animal marche au-dessus de ma chambre ?', a: 'L’heure aide. Des pas et des roucoulements en journée évoquent un oiseau ; des courses ou des grattements nocturnes, plutôt un mammifère. Enregistrez le bruit et comparez avec [notre guide des bruits de plafond](/blog/bruits-faux-plafond-quel-animal).' },
    { q: 'Que deviennent les pigeons après la pose ?', a: 'Ils cherchent un autre appui, dans les environs ou plus loin. Nous ne les tuons pas, nous ne les attrapons pas, nous ne les stérilisons pas. D’où l’intérêt de vérifier aussi l’abri et le garage, pour que cet autre appui ne soit pas chez vous.' },
    { q: 'Peut-on agir au printemps dans un jardin plein d’oiseaux ?', a: 'Oui, avec prudence. Merles, moineaux et hirondelles ont eux aussi des nids à respecter. Avant de fermer un espace, nous regardons quelles espèces l’utilisent. Une hirondelle sous l’avant-toit, et le projet s’arrête là.' },
    { q: 'La forêt et les parcs sont-ils concernés par vos traitements ?', a: 'Non. Les espaces publics ont leur gestionnaire, et un pigeon dans un bois ne gêne personne. Notre travail s’arrête aux bâtiments : maisons, résidences, bureaux, commerces.' },
    { q: 'Vous déplacez-vous à Nanterre, Suresnes ou Garches ?', a: 'Oui, comme dans toutes les communes limitrophes : [Nanterre](/depigeonnage/nanterre), Suresnes, Saint-Cloud, Garches, Vaucresson, La Celle-Saint-Cloud et Chatou. La page [service pigeons](/services/pigeons) résume nos méthodes pour l’Île-de-France.' },
    { q: 'Quelles photos envoyer pour un devis de toiture à Rueil-Malmaison ?', a: 'Une vue par façade, prise du sol, et un zoom sur l’endroit sali. Ajoutez une image du portail et de l’allée : elle sert à étudier le passage d’une nacelle, le cas échéant. Envoi au **07 68 07 72 19**, par WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Rueil-Malmaison', 'villages, pavillons, forêt et domaine de la Malmaison'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons à Rueil-Malmaison (92500) : la fiche du propriétaire',
      points: [
        '**Quatre côtés** : la tache est sur la terrasse, l’oiseau est peut-être sur l’autre versant.',
        '**Cheminée et lucarnes** : les deux cachettes à examiner en premier.',
        '**Gouttière qui déborde** : pensez au nid autant qu’aux feuilles.',
        '**Arbre du jardin** : un ramier y a sa place, on le laisse.',
        '**Combles** : jamais de fermeture sans avoir cherché des jeunes.',
        '**Toiture et façade** : notre équipe s’en charge, prix sur devis.',
        '**Appui ou balcon** : à partir de 150 € TTC, pose comprise, garantie d’un an.',
      ],
    },
    barometre: 'Le nombre de maisons provient de l’Insee ; le mode de vie des pigeons et le poids des fientes, d’encyclopédies et de la Ville de Paris. Les références sont en bas de page. Pour comprendre l’enchaînement nettoyage puis pose, voyez [ce balcon traité de A à Z](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Sous l’avant-toit, un bol de terre séchée est un nid d’hirondelle ; dans un trou de mur, un moineau. Ces oiseaux sont protégés et nous n’y touchons pas. Un doute ? Notre page [identifier l’animal](/identifier-nuisible) vous guide.',
    methodes: {
      titre: 'Le bon traitement anti-pigeons pour chaque partie de la maison à Rueil-Malmaison',
      intro: 'Du haut vers le bas, cinq zones et cinq réponses. Un même pavillon peut en combiner deux ou trois.',
      items: [
        { t: 'Faîtage et pourtour de cheminée : les pics', x: 'De fines tiges d’inox occupent la ligne où l’oiseau s’aligne. L’inox supporte la pluie. La fixation varie avec la couverture, et la longueur est couverte d’un bout à l’autre.' },
        { t: 'Chéneau et descente : le dégagement', x: 'Le nid délaissé est retiré et le passage de l’eau rendu libre. La protection se place à côté, sur l’appui utilisé, et non dans l’écoulement où elle retiendrait les feuilles.' },
        { t: 'Lucarne et ouverture de combles : le grillage', x: 'Découpé à la dimension de l’ouverture, il garde la ventilation du grenier. On le pose après une visite intérieure, lorsque plus rien ne bouge.' },
        { t: 'Balcon, appentis, carport : le filet', x: 'Tendu sur un câble, il interdit tout le volume. C’est le choix logique dès qu’il y a une charpente apparente, avec ses multiples appuis impossibles à couvrir un par un.' },
        { t: 'Garde-corps et bandeau : le fil', x: 'Une ligne presque invisible, tendue à quelques centimètres du support. Elle préserve le dessin d’une vieille ferronnerie ou d’une corniche de pierre.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous confier le toit de votre maison à Rueil-Malmaison ?',
      items: [
        { t: 'Un seul interlocuteur', x: 'Le même service regarde la toiture, la façade, le balcon et l’abri. Vous n’avez pas à découper le problème en trois métiers.' },
        { t: 'Un avis honnête', x: 'Si l’oiseau est un ramier dans un tilleul, nous vous dirons que le dépigeonnage n’a pas lieu d’être.' },
        { t: 'Un accès réfléchi', x: 'Pente, jardin, portail, véranda : on étudie par où passer avant d’annoncer un montant.' },
        { t: 'Un travail à l’eau', x: 'Pas de nuage de poussière au-dessus des chaises longues ni du potager : les dépôts sont mouillés, puis enlevés.' },
        { t: 'Un respect du vivant', x: 'Les nichées vont à leur terme. Les autres espèces du jardin sont prises en compte avant toute fermeture.' },
        { t: 'Un suivi d’un an', x: 'La pose est garantie. Une reprise s’obtient par simple message, photo de l’endroit à l’appui.' },
      ],
    },
    attente: {
      titre: 'En attendant l’équipe à Rueil-Malmaison : au jardin et sous le toit',
      faire: [
        'Suspendre les **mangeoires et le grain** pour quelques semaines.',
        'Garer la **voiture ailleurs** que sous la traverse salie.',
        'Fermer la **trappe des combles** et y poser un mot pour la famille.',
        'Photographier la maison **depuis le trottoir d’en face**.',
        'Ramasser les **fruits tombés** et couvrir le compost.',
      ],
      eviter: [
        'Monter sur le toit, même pour **« juste regarder »**.',
        'Tirer sur un nid avec un **râteau ou un jet d’eau**.',
        'Boucher une ouverture sans avoir vérifié **qui vit derrière**.',
        'Tailler l’arbre où un **ramier couve**.',
        'Secouer une **bâche couverte de fientes** sèches.',
      ],
      note: 'Il y a aussi un va-et-vient d’insectes près de la rive du toit ? Ce n’est plus une affaire d’oiseaux : ouvrez la page [nid de guêpes à Rueil-Malmaison](/destruction-nid-guepes/rueil-malmaison).',
    },
    tarifsIntro: 'Pour un pavillon de Rueil-Malmaison, le prix d’un dépigeonnage suit trois questions : à quelle hauteur, sur quelle couverture, avec quel passage pour y accéder ? Une fenêtre se traite de l’intérieur, un faîtage non.',
    garantie: {
      titre: 'Dépigeonnage garanti un an : ce que nous reprenons, ce que vous gardez à l’œil',
      paras: [
        'Pendant douze mois, si un pigeon parvient à passer outre la protection posée, nous la modifions. La garantie porte sur l’endroit équipé. Si l’oiseau s’installe sur l’abri du fond, qui n’était pas au devis, c’est une nouvelle zone, et mieux vaut l’avoir envisagée dès la première visite.',
        'De votre côté, refaites le tour de la maison **au printemps, puis à la chute des feuilles**. Une branche tombée sur un filet, un pic couvert d’aiguilles de pin, une tuile glissée se voient du jardin. Dites-le-nous tôt : une petite reprise vaut mieux qu’une seconde nichée.',
      ],
    },
    pros: {
      titre: 'Résidences, commerces, écoles de Rueil-Malmaison : quand le bâtiment n’est pas une maison',
      intro: 'Plus des trois quarts des logements rueillois sont des appartements. Les bâtiments collectifs et les locaux professionnels ont droit à leur propre méthode.',
      items: [
        { t: 'Copropriétés et bailleurs', x: 'Toits-terrasses, loggias, auvents d’entrée. Un relevé unique et un devis par zone. Détails sur la page [syndics et copropriétés](/professionnels/coproprietes).' },
        { t: 'Établissements recevant des enfants', x: 'Préau, casquette de béton, dessus de porte : le nettoyage se programme en l’absence des élèves, à une date fixée avec la direction.' },
        { t: 'Restaurants et boutiques', x: 'Une terrasse sous les arbres attire vite les amateurs de miettes. L’enseigne et le store se protègent, le service en salle fait le reste.' },
        { t: 'Bureaux et locaux d’activité', x: 'Bardages, quais couverts, bords de toiture : un contrôle avant l’hiver évite l’infiltration due à une évacuation bouchée. Voir [nos services aux entreprises](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Après le dépigeonnage, cinq réflexes pour une maison de Rueil-Malmaison sans pigeons',
      items: [
        { t: 'Faire nettoyer les gouttières', x: 'Un chéneau propre s’écoule, un chéneau garni de feuilles offre un fond de nid. Le rendez-vous d’automne chez le couvreur sert aussi à cela.' },
        { t: 'Fermer les dépendances', x: 'Une porte de garage entrouverte pendant des semaines équivaut à un dortoir. Vérifiez les impostes et les trous d’aération.' },
        { t: 'Remettre une tuile en place', x: 'Un vide de quelques centimètres s’agrandit avec le gel. Le réparer avant la belle saison retire une entrée aux oiseaux, et à la pluie par la même occasion.' },
        { t: 'Servir les animaux à l’intérieur', x: 'La gamelle du chien laissée dehors nourrit tout le quartier. Même chose pour le grain des poules, à ranger dans un seau fermé.' },
        { t: 'Ouvrir la maison de vacances', x: 'Si vous partez longtemps, confiez à un proche le soin d’ouvrir les volets et de marcher sur la terrasse. Une maison animée a moins de prétendants.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Rueil-Malmaison (92500) : toit, gouttière, conduit d’air',
      paras: [
        'Quatre alertes relèvent de l’urgence et justifient un appel immédiat : l’eau qui entre à cause d’un écoulement obstrué, un oiseau tombé dans une pièce ou un conduit, une entrée rendue glissante, un oisillon sorti du nid dans un lieu de passage. S’il s’agit d’un conduit de chaudière, coupez l’appareil, aérez et appelez d’abord **un chauffagiste**.',
        'Pour le reste, composez le **07 68 07 72 19**, le dimanche comme le mercredi : une urgence ne coûte pas plus cher. Dites d’emblée s’il pleut dans la maison et si quelqu’un est exposé à la poussière. Nous vous indiquons quoi faire en attendant, et si la présence d’une nichée permet ou non un **traitement immédiat**.',
      ],
    },
    mairieNote: 'La **mairie de Rueil-Malmaison** s’occupe des espaces publics, pas de votre toiture. En pavillon, la décision revient au **propriétaire** ; en résidence, au **syndic**. Un nourrissage régulier dans une rue ou un parc peut lui être signalé.',
  },
}

export default fiche
