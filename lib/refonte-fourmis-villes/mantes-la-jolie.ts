// Fourmis à Mantes-la-Jolie (78200), refonte du 23/12/2026. Fil de la page : « à quelle adresse loge la reine ? » (chez vous, dans
// l’immeuble, chez le voisin, dehors). La page souris de la ville suit un autre fil (les clés).
// Faits sur la ville : geo.api (78361 : 43 526 habitants, 9,43 km²), Insee RP 2023 (18 334 logements, 14 884 appartements soit 81,2 %,
// 3 068 maisons, 10 441 résidences principales de 1946 à 1990 = 5 710 + 4 731, 67,5 % de locataires, 1 hôtel de 44 chambres) et article
// Wikipédia du dossier derat-blocs (quatre secteurs, reconstruction après 1944, bas-quartiers, Gassicourt annexé en 1930, Val Fourré,
// Hautes Garennes, îles, lacs, communes limitrophes, climat).
// Aucune commune limitrophe n’a de page fourmis : noms sans lien. Page /fourmis/yvelines absente.
// Écartés : sécurité et difficultés sociales, démolitions, hôpital, écoquartier (calendrier ancien), Domaine des Bords de Seine,
// emplacement de la rue Potard et de la rue d’Alsace dans un quartier précis, présence de fourmis dans un lieu nommé.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('78361', 'Mantes-la-Jolie')
const INSEE_MAN = { label: 'Insee, dossier complet, Mantes-la-Jolie (78361) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78361' }
const WIKI_VILLE = wiki('Mantes-la-Jolie', 'situation, îles et lacs, climat, quatre secteurs, reconstruction du centre, Gassicourt, Val Fourré, Hautes Garennes, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Les ouvrières sont dans votre cuisine, mais où habite leur reine ? Sous la dalle du voisin, derrière la baignoire, dans un appui de fenêtre pourri, au pied d’un rosier ? À Mantes-la-Jolie, plus de huit logements sur dix sont des appartements, et l’adresse du nid n’est pas toujours la vôtre. Nous la cherchons, puis nous y envoyons l’appât par la voie la plus sûre : les fourmis elles-mêmes.',
  societe: {
    titre: 'Société de désinsectisation à Mantes-la-Jolie (78200) : trouver l’adresse du nid avant de traiter',
    paras: [
      'Une fourmi que vous croisez est rarement chez elle. Elle est en course, et son domicile se trouve ailleurs, à quelques pas ou deux cloisons plus loin. Toute la différence entre un nettoyage et un vrai traitement tient là : écraser les passantes laisse la maison mère intacte. Notre **société de désinsectisation** commence donc par une question simple, posée à chaque client mantais : ces fourmis vivent-elles **chez vous**, **dans l’immeuble**, **chez un voisin** ou **dehors** ?',
      'La réponse dépend trop du bâtiment pour être devinée au téléphone. La commune compte **43 526 habitants** et **18 334 logements** : **14 884 appartements** et **3 068 maisons** (Insee, 2023). Dans un pavillon, on ouvre la porte-fenêtre et l’on regarde la terrasse. Au sixième étage, la terre est loin, et l’on pense d’abord aux réseaux qui traversent les planchers. Entre les deux, un rez-de-chaussée sur cour réunit les deux possibilités.',
      'Nos techniciens, titulaires du **Certibiocide**, partent de Saint-Maurice et travaillent tous les jours, soirs et week-ends compris. Si l’insecte aperçu est brun, plat et fuit la lumière, allez plutôt voir la page [cafards à Mantes-la-Jolie](/cafards/mantes-la-jolie). S’il a des rayures et tourne autour d’un store ou d’une tuile, ce sera la page [nids de guêpes à Mantes-la-Jolie](/destruction-nid-guepes/mantes-la-jolie). De petites marcheuses en file, entre un trou et une miette : vous êtes au bon endroit, et le traitement se prépare ci-dessous.',
    ],
  },
  chiffres: [
    { valeur: '81,2 %', texte: 'des logements mantais sont des appartements (Insee, 2023). Dans ces logements, la recherche du nid passe par des murs, des gaines et des paliers partagés avec d’autres.', source: INSEE_MAN },
    { valeur: '10 441', texte: 'résidences principales ont été achevées entre 1946 et 1990, soit plus de six sur dix (Insee, 2023). L’après-guerre a donné à la ville son visage, avec des immeubles dont les réseaux montent d’un étage à l’autre.', source: INSEE_MAN },
    { valeur: '20 ans', texte: 'environ : la longévité d’une reine de fourmi noire des jardins. Un locataire change, un carrelage se remplace, elle continue de pondre à la même adresse si personne ne l’atteint.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'avec un appât, pour voir nettement moins de fourmis, selon l’université de Californie. L’extinction de la colonie complète peut, elle, demander plusieurs semaines.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Mantes-la-Jolie : où chercher le nid selon votre quartier',
    intro: 'La ville s’est construite d’est en ouest, coincée entre la Seine au nord et les voies ferrées au sud (Wikipédia). Chaque époque a laissé ses murs, et chaque type de mur offre d’autres cachettes. Nous ne disons pas quel secteur compte le plus de colonies : nous ne connaissons aucun relevé. Voici seulement par où nous commencerions à chercher.',
    zones: [
      {
        nom: 'Une maison ancienne à pan de bois : l’adresse peut être dans la poutre',
        texte: 'Le centre historique a payé cher les bombardements de 1944, qui en ont abîmé une grande partie (Wikipédia). Il reste pourtant, rue Potard, une maison à oriel et colombage rouge appuyée contre un mur de moellons. Sur un bâtiment de ce genre, deux colonies très différentes sont possibles. L’une occupe un joint creux de la pierre et vit de ce qu’elle trouve dehors. L’autre s’installe dans un bois qui a pris l’eau. La couleur du dépôt au sol départage : grains de terre pour la première, sciure fine pour la seconde.',
        photo: photoVille('mantes-la-jolie', 'maison-colombages.jpg', 'Maison à oriel en pan de bois rouge et aile en moellons de pierre, derrière une grille, à Mantes-la-Jolie', 'Rue Potard, le **pan de bois** et le mur de moellons se touchent : sur une façade semblable, nous contrôlons les deux matières séparément.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_(78)_Rue_Potard_485.jpg'),
      },
      {
        nom: 'Le petit immeuble d’angle : l’adresse est peut-être celle du trottoir',
        texte: 'Un immeuble d’angle comme celui de la rue d’Alsace, avec ses chaînages de brique et ses ouvertures au ras du sol, pose un cas intéressant. Le niveau bas donne sur la rue par de petites baies, et le trottoir vient buter contre le mur. Si des fourmis se promènent au rez-de-chaussée, nous examinons le raccord entre le bitume et la façade, puis les cadres de ces ouvertures. Au premier étage, la même file demanderait une autre enquête : tuyau d’évier, plinthe mitoyenne, bac de fleurs posé sur l’appui.',
        photo: photoVille('mantes-la-jolie', 'immeuble-brique.jpg', 'Immeuble d’angle enduit à chaînages de brique rouge et lucarnes sous un toit d’ardoise, à Mantes-la-Jolie', 'Un **immeuble d’angle** de la rue d’Alsace, ses ouvertures basses et son trottoir au contact du mur : le raccord entre les deux se vérifie à genoux.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_(78)_Rue_d%27Alsace_505.jpg'),
      },
      {
        nom: 'Gassicourt : l’adresse est au jardin, ou chez celui d’à côté',
        texte: 'Gassicourt était un village rural groupé autour de l’église Sainte-Anne, rattaché à Mantes en 1930 ; c’est aujourd’hui un quartier résidentiel de pavillons et de maisons bourgeoises (Wikipédia). Ici, la fourmi noire a de la place : bordures, dalles, pieds de haies. Le nid peut aussi se trouver de l’autre côté de la clôture, ce qui ne change rien à la méthode. L’appât posé chez vous sera transporté jusque là-bas, sans que personne ait à creuser la pelouse du voisin.',
        photo: photoVille('mantes-la-jolie', 'sainte-anne-chevet.jpg', 'Le chevet de pierre de l’église Sainte-Anne de Gassicourt', 'Le chevet de **Sainte-Anne**, sa pelouse et ses arbustes : au pied d’un mur, une végétation serrée cache les allées et venues des fourmis.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_%2878%29%2C_%C3%A9glise_Sainte-Anne_de_Gassicourt%2C_chevet_1.JPG'),
      },
      {
        nom: 'Le Val Fourré : l’adresse peut se trouver sur un autre palier',
        texte: 'Les premiers bâtiments du Val Fourré sont sortis de terre en 1963, et ses secteurs portent des noms de métiers et de vocations : Peintres, Médecins, Aviateurs, Musiciens, Inventeurs (Wikipédia). Dans un collectif, une petite fourmi pâle autour du lavabo ne dit rien de votre ménage. Elle peut venir de l’appartement voisin, de celui du dessous ou d’une gaine. Nous traitons votre logement et vous remettons une attestation, utile pour demander au bailleur un contrôle plus large si le foyer semble partagé.',
        photo: photoVille('mantes-la-jolie', 'val-fourre.jpg', 'Des immeubles du quartier du Val Fourré à Mantes-la-Jolie', 'Des immeubles du **Val Fourré** : quand deux logements superposés voient la même fourmi, il faut les examiner ensemble.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_Val_Fourre01.jpg'),
      },
      {
        nom: 'La Seine, les îles et les lacs : une adresse qui ne vous concerne pas',
        texte: 'La commune englobe l’île l’Aumône, une partie de l’île aux Dames et deux lacs, celui de Gassicourt et celui des Pêcheurs (Wikipédia). Sur ces rives, des fourmis remuent la terre comme partout ailleurs, et il n’y a aucune raison d’intervenir. Une passerelle en lames de bois traverse le fleuve vers Limay : elle rappelle un principe utile chez soi. Une terrasse en bois se conserve si l’eau s’écoule et si l’air circule dessous. Une lame qui reste mouillée finit par ramollir, et c’est ce bois-là qui intéresse la charpentière.',
        photo: photoVille('mantes-la-jolie', 'passerelle-limay.jpg', 'Passerelle en lames de bois au-dessus de la Seine, bordée de lampadaires, face à des saules, à Mantes-la-Jolie', 'La **passerelle vers Limay** et ses longues lames : sur votre terrasse aussi, un plancher qui sèche vite vaut mieux qu’un traitement.', 'Artvill', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Passerelle_Mantes-la-Jolie_-_Limay_octobre_2021_5.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis, quatre domiciles : qui habite où à Mantes-la-Jolie ?',
    intro: 'Dites-nous à quoi ressemble la fourmi, nous saurons déjà dans quelle direction regarder. L’espèce indique le logement : la terre, le mur chauffé, le bois mouillé ou le dessous des pavés. Voici les quatre portraits, avec le détail qui évite de les confondre.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger) : une adresse en terre',
        texte: 'Brun-noir, **3 à 5 mm**, elle niche dans le sol, sous une dalle, au bord d’une allée ou dans un muret. De là, ses ouvrières montent vers une miette de gâteau ou un pot de confiture mal refermé. Le nid abrite **5 000 à 15 000 fourmis** selon la saison. Vous pouvez en balayer cent par jour sans que la reine s’en aperçoive. Si votre logement touche un jardin, une cour ou un trottoir, c’est à elle que nous pensons en premier lieu.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans un pavillon de Mantes, cherchez son domicile sous la terrasse plutôt que sous l’évier.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis) : une adresse au chaud',
        texte: 'Il faut de bons yeux : l’ouvrière mesure **1,5 à 2,5 mm** et sa teinte jaune pâle se perd sur un carrelage crème. Elle habite toute l’année les **bâtiments chauffés**, immeubles, hôpitaux ou résidences, dans l’épaisseur des cloisons et près des canalisations. Une file en décembre, sans balcon ni jardin, oriente fortement vers elle. Un aérosol supprime les promeneuses et laisse le nid en place ; seul un appât qu’elle accepte de rapporter a une chance d’arriver à destination.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble mantais, son domicile se trouve derrière une cloison tiède, chez vous ou chez un autre.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda) : une adresse dans le bois',
        texte: 'Impossible de la prendre pour une autre : l’ouvrière atteint **7 à 15 mm** et la reine environ **19 mm**. Elle creuse son logement dans un bois **humide ou abîmé**, qu’il s’agisse d’un linteau, d’un bas de porte ou d’un abri de jardin. L’envol des ailées a lieu surtout en mai et en juin, parfois jusqu’en août. Un filet de sciure sous une boiserie vaut une plaque sur la porte : c’est ici.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sa présence à Mantes doit vous faire chercher une fuite autant qu’un nid.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium) : une adresse sous vos pas',
        texte: 'Petite et **brun foncé**, elle vit sous les pelouses, les dalles et les pavés. C’est la voisine discrète d’une cour ou d’une allée de garage. Un joint gratté, quelques grains remontés à la surface : voilà tout son désordre. Elle n’appelle une intervention que si la dalle qui l’abrite communique avec l’intérieur, par exemple sous une porte-fenêtre dont le seuil a bougé.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, **fourmi des gazons** : sous les pavés d’une cour mantaise, elle est à sa place ; dans l’entrée, non.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi la reine est rarement là où l’on croit : quatre particularités mantaises',
    paras: [
      '**Une ville rebâtie.** Après 1944, un nouveau plan a été dessiné pour le centre, puis, au début des années 1960, les « bas-quartiers » du bord de Seine ont été entièrement démolis et remplacés par des immeubles plus grands, en barres et en plots (Wikipédia). Une rue du centre peut donc avoir, face à face, un mur de pierre et une façade de béton. Le numéro pair et le numéro impair n’appellent pas la même recherche : fissure et bois d’un côté, gaine et dalle de l’autre.',
      '**Une ville de locataires.** Ils forment **67,5 %** des ménages (Insee, 2023). Cette proportion a une conséquence concrète pour les fourmis : la personne qui les voit n’est pas toujours celle qui peut faire ouvrir un mur, changer un seuil ou réparer une fuite. Nous séparons donc nettement, dans nos conseils, ce que l’occupant règle avec une boîte hermétique et ce qui relève du bâtiment. Chacun sait ainsi ce qu’il a à faire.',
      '**Une ville entourée d’eau et de verdure.** Près d’un tiers du territoire n’est pas construit, surtout autour du fleuve, des deux lacs et sur les îles (Wikipédia). Un paysage vert n’annonce pas plus de fourmis dans votre placard : au dehors, rappelle l’université du Kentucky, elles aèrent la terre et recyclent les débris. Ce qui compte, c’est ce qui touche votre façade, un lierre, un tas de bois, un paillis épais.',
      '**Un printemps peu arrosé, un hiver froid.** Météo-France range la commune dans une région climatique qui réunit ces deux traits (Wikipédia). La fourmi noire se fait oublier en hiver et reparaît avec la douceur. Une fourmi visible toute l’année au même endroit a donc de fortes chances de loger dans le bâtiment. Pour comprendre cette vie de colonie, notre article sur [le mode de vie et la reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) complète utilement cette page.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Mantes-la-Jolie (78200) : de la passante à la reine',
    etapes: [
      { t: 'Vous décrivez les lieux', x: 'L’étage, la pièce, ce qu’il y a derrière le mur, et une photo de l’insecte à côté d’une pièce de monnaie : ces quatre renseignements, envoyés par WhatsApp ou donnés au **07 68 07 72 19**, permettent de chiffrer. Un appartement se traite **dès 120 € TTC**. Pour une maison, un commerce ou un immeuble entier, le devis est gratuit ; les critères figurent sur la page [tarifs fourmis](/tarifs/fourmis).' },
      { t: 'Nous cherchons le domicile', x: 'Le technicien ne regarde pas seulement où vont les ouvrières, il regarde où elles rentrent quand elles portent quelque chose. Une miette posée au bon endroit suffit parfois à les faire parler. Il sonde ensuite les bois douteux, passe la lampe le long des plinthes et, si votre logement a un extérieur, soulève quelques pots.' },
      { t: 'Nous livrons l’appât', x: 'Le **gel professionnel** adapté à l’espèce est déposé en points minuscules près du passage. Les ouvrières le rapportent et le partagent avec les larves et la reine, ce qui conduit à l’élimination de la colonie. Quand le nid est accessible, dans un poteau ou sous une dalle libre, un traitement ciblé vient s’ajouter à l’appât.' },
      { t: 'Nous fermons derrière elles', x: 'Le passage est rebouché après l’arrêt de la file, pas avant. L’effet se voit en général sous **48 h**, et la fin complète de la colonie peut demander quelques semaines. Un contrôle et un second passage sont prévus si besoin. Vous recevez une attestation, et les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Mantes-la-Jolie (78200) : cinq situations types, cinq adresses de nid',
    cas: [
      { t: 'Le nid est dehors, la file est dans l’évier', x: 'Rez-de-chaussée sur cour, mois d’avril. Des fourmis noires boivent autour du siphon. Dehors, la même file sort d’un joint au pied du mur, juste sous la fenêtre. L’évier n’est que le restaurant. Nous plaçons l’appât sur l’appui de fenêtre, à mi-chemin, et le tour du tuyau est comblé une fois le calme revenu.' },
      { t: 'Le nid est dans l’immeuble, personne ne sait où', x: 'Troisième étage, chauffage collectif, fourmis jaune pâle derrière les brosses à dents. Le locataire du dessous en a vu dans sa salle d’eau. Nous posons du gel dans les deux logements si leurs occupants sont d’accord, sans rien vaporiser, et l’attestation aide à alerter le gestionnaire si d’autres étages sont concernés.' },
      { t: 'Le nid est chez le voisin de jardin', x: 'Deux pavillons, une clôture, un muret où pousse du lierre. Le voisin n’a pas de fourmis dans sa maison et ne souhaite pas de traitement. Ce n’est pas un obstacle : l’appât est placé de votre côté, sur le trajet. Tailler le lierre sur votre moitié de mur suffit à supprimer la passerelle.' },
      { t: 'Le nid est dans la maison, et il a des ailes', x: 'Un soir de juin, une trentaine de grandes fourmis ailées apparaissent au plafond d’une chambre sous les combles. Une lucarne a laissé entrer la pluie tout l’hiver. Nous traitons la galerie dans le chevron touché. La réparation de la lucarne vient ensuite, sans quoi une autre reine trouvera le même logement à louer.' },
      { t: 'Il n’y a pas de nid, seulement un voyage', x: 'Une dizaine de fourmis courent sur un plan de travail après le retour du marché. Aucune file, aucune entrée visible, plus rien le lendemain. Elles sont sans doute arrivées dans un cageot. Une photo nous suffit pour vous conseiller d’attendre et d’observer, sans déplacement ni facture.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Mantes-la-Jolie : la facture suit-elle l’adresse du nid ?',
    paras: [
      'En partie, oui. Si la colonie vit dans un élément du logement que le propriétaire doit entretenir (seuil fendu, linteau pourri, tuyau qui fuit dans une cloison), c’est vers lui qu’il faut se tourner. La **loi du 6 juillet 1989**, article 6, exige un logement décent, et service-public.fr précise que cela suppose l’absence de nuisibles et de parasites. Écrivez-lui avec des photos datées et décrivez l’endroit, pas seulement l’insecte.',
      'Si le nid est **dans les parties communes**, une gaine ou un hall par exemple, la commande du traitement revient au syndic ou au bailleur. Service-public.fr indique que des dépenses de désinsectisation des parties communes peuvent figurer dans les charges récupérables. Demandez à voir le détail si une ligne de ce type apparaît sur votre décompte. Les locataires d’un même palier ont intérêt à signaler en même temps.',
      'Si le nid est **au jardin** et que la file vient pour une gamelle ou une poubelle ouverte, la discussion est plus incertaine : l’entretien courant pèse sur l’occupant. Avant de vous fâcher avec votre bailleur, prenez conseil auprès de l’ADIL, qui renseigne gratuitement. Notre article [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) passe en revue les cas les plus discutés.',
    ],
  },
  faq: [
    { q: 'Comment savoir si les fourmis nichent chez moi ou chez quelqu’un d’autre à Mantes-la-Jolie ?', a: 'Suivez une ouvrière chargée : elle rentre au nid, alors qu’une fourmi à vide en sort. Si elle disparaît sous une plinthe extérieure, le nid est probablement dehors. Si elle entre dans une cloison mitoyenne ou un trou de gaine, il peut être chez un voisin. Une courte vidéo nous permet de vous donner un premier avis.' },
    { q: 'Quel est le prix d’un traitement anti-fourmis dans un appartement mantais ?', a: 'Il commence à **120 € TTC**, et vous connaissez le total avant notre venue. L’espèce et le nombre de pièces peuvent le faire varier. Pour un pavillon, un commerce ou plusieurs logements, nous établissons un devis gratuit : la page [tarifs fourmis](/tarifs/fourmis) explique ce qui est pris en compte.' },
    { q: 'J’habite en hauteur au Val Fourré et je n’ai pas de plantes : d’où viennent mes fourmis ?', a: 'Probablement du bâtiment lui-même, si elles sont minuscules et jaune pâle. La fourmi pharaon vit à l’intérieur des immeubles chauffés et n’a pas besoin de terre. Regardez du côté de la salle de bains et de la cuisine, là où passent les tuyaux, puis demandez à vos voisins s’ils ont vu la même chose.' },
    { q: 'La reine peut-elle être dans mon balcon ?', a: 'Oui, dans une jardinière, par exemple, si la terre y reste longtemps en place. Soulevez le bac : des ouvrières qui s’affolent par dizaines dans la terre indiquent un nid. Éloignez le pot de la porte-fenêtre et montrez-le-nous en photo. Un balcon nu, au sol étanche, a peu de chances d’en abriter un.' },
    { q: 'Faut-il absolument voir la reine pour réussir le traitement ?', a: 'Non, et nous ne la voyons que rarement. L’appât fait le trajet à notre place : les ouvrières le mangent, le rapportent et le redistribuent. Ce qui prouve la réussite, c’est l’arrêt durable de la file, constaté dans les semaines suivantes, et non la découverte d’une reine au fond d’un trou.' },
    { q: 'Ma maison de Gassicourt a une terrasse carrelée : va-t-il falloir la casser ?', a: 'Non. Nous ne démolissons rien pour atteindre une fourmilière. Le gel posé près des joints ou du seuil suffit en général, puisque les ouvrières l’emmènent sous la dalle. Seul un élément qui se retire facilement, pot, planche ou pavé libre, est soulevé pour vérifier ce qu’il cache.' },
    { q: 'Les travaux dans mon immeuble ont-ils pu déloger des fourmis ?', a: 'C’est possible : percer un mur, changer une colonne d’eau ou déposer une baignoire ouvre des vides restés fermés pendant des années. Notez la date du chantier et celle des premières fourmis. Vérifiez aussi que les trous autour des nouveaux tuyaux ont été comblés, car un passage oublié sert à d’autres insectes.' },
    { q: 'Près du lac de Gassicourt, l’humidité favorise-t-elle les fourmis charpentières ?', a: 'La proximité d’un lac ne suffit pas. La charpentière choisit un bois précis, ramolli par une infiltration ou un contact avec la terre. Une maison bien entretenue au bord de l’eau l’intéresse moins qu’un abri de jardin délabré en plein centre. Contrôlez vos boiseries, pas la distance qui vous sépare de la rive.' },
    { q: 'Notre maison a un pan de bois apparent : quel signe doit nous alerter ?', a: 'Une sciure fine qui revient au même endroit après un coup de balai. Ajoutez-y la présence de grosses fourmis sombres le soir, et le soupçon devient sérieux. Appuyez doucement avec un tournevis : un bois sain résiste. S’il s’enfonce, prenez une photo et cherchez d’où vient l’eau avant de repeindre.' },
    { q: 'J’ai deux sortes de fourmis dans la même cuisine : est-ce possible ?', a: 'Oui, même si ce n’est pas le cas le plus courant. Une noire peut venir de la cour pendant qu’une minuscule jaune circule derrière les meubles. Elles ne relèvent pas du même appât ni du même nid. Photographiez les deux, chacune à côté d’une pièce de monnaie, et indiquez où vous les voyez.' },
    { q: 'Mon commerce est au pied d’un immeuble habité : qui faut-il traiter ?', a: 'Le commerce d’abord, puis les logements si la file monte. Nous inspectons la réserve, l’arrivée d’eau et le raccord avec le trottoir, en dehors de vos heures d’ouverture. L’attestation remise mentionne l’espèce et les zones traitées, un document utile lors d’un contrôle lié au règlement (CE) 852/2004.' },
    { q: 'Une bombe insecticide peut-elle atteindre la reine ?', a: 'Non, sauf hasard. Selon l’université de Californie, la pulvérisation tue les ouvrières visibles et laisse le nid en activité. Les diffuseurs automatiques n’atteignent pas non plus les insectes cachés, d’après l’université du Kentucky. Pire pour la suite, le produit déposé sur la piste peut détourner les fourmis du gel.' },
    { q: 'Combien de temps l’appât met-il pour arriver jusqu’au nid ?', a: 'Les ouvrières le transportent dès qu’elles l’ont trouvé, et la baisse se constate en général sous 48 h. L’université de Californie parle d’un net recul en 5 à 10 jours avec un appât. Une colonie logée loin, ou dans plusieurs cloisons, peut demander des semaines. Laissez les gouttes en place pendant ce temps.' },
    { q: 'Je nettoie la piste au vinaigre chaque matin : est-ce une bonne idée ?', a: 'Pas si un traitement est prévu. Vous effacez le chemin, les fourmis en ouvrent un autre, et le nid ne perd rien. Gardez ce nettoyage pour après, quand la file est éteinte. En attendant, contentez-vous d’enlever ce qui se mange et laissez les ouvrières montrer leur adresse.' },
    { q: 'Mon enfant a mis la main sur les fourmis : dois-je m’inquiéter ?', a: 'Lavez-lui les mains, c’est le premier réflexe. Si une rougeur ou un gonflement vous préoccupe, demandez conseil à un pharmacien ou à un médecin, nous ne posons pas de diagnostic de santé. De notre côté, le gel est toujours glissé dans une fente ou une boîte fermée, hors de portée des petits.' },
    { q: 'Des fourmis ailées sont apparues dans l’escalier de l’immeuble : à qui le dire ?', a: 'Au gardien ou au gestionnaire, avec la date, l’étage et une photo. Dans une partie commune, c’est lui qui peut faire intervenir. Gardez deux ou trois insectes dans un bocal. L’article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) explique pourquoi leur présence à l’intérieur mérite une recherche de nid.' },
    { q: 'Pouvez-vous intervenir en urgence à Mantes-la-Jolie un samedi ou un dimanche ?', a: 'Oui, nous travaillons sept jours sur sept. Dites-nous au téléphone ce qui presse : un lit d’enfant atteint, un commerce qui ouvre lundi, des ailées dans une chambre. Nous vous proposons un créneau et vous indiquons quoi faire d’ici là. Le numéro est le **07 68 07 72 19**, WhatsApp fonctionne aussi.' },
    { q: 'Dois-je prévenir mes voisins si je fais traiter mon appartement ?', a: 'Oui, c’est une bonne habitude. S’ils ont vu les mêmes fourmis, vous gagnerez du temps en traitant ensemble. S’ils n’ont rien vu, demandez-leur au moins de ne pas pulvériser d’insecticide contre le mur commun pendant que l’appât travaille. Un mot dans l’entrée suffit, sans dramatiser.' },
    { q: 'Venez-vous aussi à Limay, Buchelay, Rosny-sur-Seine ou Mantes-la-Ville ?', a: 'Oui, nos techniciens se déplacent dans toutes les communes qui touchent Mantes-la-Jolie : Mantes-la-Ville, Buchelay et Rosny-sur-Seine sur la même rive, Limay, Follainville-Dennemont et Guernes de l’autre côté du fleuve. Plus près de Paris, voyez nos pages [fourmis aux Mureaux](/fourmis/les-mureaux) et [fourmis à Poissy](/fourmis/poissy).' },
    { q: 'Et si les fourmis réapparaissent dans la même pièce après votre passage ?', a: 'Prévenez-nous, la garantie d’un an sur les zones traitées est faite pour cela. Envoyez une photo avant de nettoyer. Nous vérifions s’il s’agit de la même espèce et de la même entrée, puis nous complétons le traitement. Les pièces restées hors de l’intervention sont examinées à part.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_MAN, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Mantes-la-Jolie (78200) : ce qu’il faut retenir',
      points: [
        '**La cible** : la reine et son nid, pas les ouvrières alignées sur le plan de travail.',
        '**Quatre adresses possibles** : la terre, un mur chauffé, un bois mouillé, le dessous des pavés.',
        '**Le bon réflexe** : observer où rentrent les fourmis chargées, sans rien vaporiser.',
        '**Le moyen** : un gel choisi pour l’espèce, que la colonie transporte elle-même.',
        '**Le coût** : dès 120 € TTC en appartement ; devis gratuit pour une maison ou un local ([tarifs](/tarifs/fourmis)).',
        '**La suite** : attestation remise, garantie d’un an sur les zones traitées.',
        '**Le contact** : 07 68 07 72 19 ou WhatsApp, tous les jours, soirées comprises.',
      ],
    },
    barometre: 'Les chiffres sur les logements mantais viennent de l’Insee ; ceux sur les fourmis, d’universités et d’articles encyclopédiques cités en bas de page. Ils décrivent des bâtiments et des insectes, jamais un nombre de fourmilières dans la ville, que personne ne recense à notre connaissance.',
    interventionNote: 'Vous hésitez entre deux portraits ? La page [les espèces de fourmis](/fourmis) les montre côte à côte. Pour un insecte qui n’a pas l’air d’une fourmi, essayez l’outil [identifier un nuisible](/identifier-nuisible). Le détail de notre méthode est sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Mantes-la-Jolie : un moyen pour chaque adresse',
      intro: 'On ne livre pas un colis de la même manière dans un pavillon et au dixième étage. L’appât non plus. Voici comment nous l’acheminons selon l’endroit où vit la colonie.',
      items: [
        { t: 'Nid en terre, près de la maison', x: 'Gel au point d’entrée, côté intérieur et parfois côté façade, à l’abri de la pluie. Si la fourmilière est sous un élément mobile, elle est traitée sur place. La pelouse, elle, reste tranquille.' },
        { t: 'Nid dans un mur d’immeuble', x: 'Points d’appât répartis dans la salle d’eau et la cuisine, au plus près des tuyaux. Aucun insecticide en aérosol. Nous vous conseillons de faire contrôler les logements voisins, dessus, dessous et de chaque côté.' },
        { t: 'Nid dans une boiserie', x: 'Traitement dirigé vers les galeries, puis remise en état : bois remplacé, gouttière réparée, ventilation rétablie. L’université du Kentucky rappelle que cette fourmi recherche un bois humide ou endommagé.' },
        { t: 'Nid introuvable', x: 'Cela arrive, et ce n’est pas un échec. Tant que des ouvrières circulent, elles peuvent porter l’appât. Nous en ajustons le type et la place d’après ce qu’elles acceptent, puis nous contrôlons le résultat.' },
        { t: 'Le passage, quel que soit le nid', x: 'Seuil, dormant de fenêtre, trou de câble : une fois la colonie éteinte, l’entrée est calfeutrée. C’est ce que conseille l’université du Kentucky pour éviter qu’une autre famille ne prenne la suite.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation fait de plus qu’une bombe, à Mantes-la-Jolie',
      items: [
        { t: 'Elle nomme la fourmi', x: 'Sans identification, l’appât est choisi au hasard. Avec elle, il a des chances d’être mangé.' },
        { t: 'Elle cherche la maison mère', x: 'L’élimination de la colonie passe par la reine. La file sur l’évier n’est que le début de l’enquête.' },
        { t: 'Elle respecte les limites', x: 'Rien n’est fait chez un voisin ou dans une partie commune sans l’accord de la personne concernée.' },
        { t: 'Elle annonce le prix', x: 'Vous acceptez un chiffre écrit avant la visite. S’il n’y a rien à traiter, nous vous le disons aussi.' },
        { t: 'Elle laisse une trace', x: 'L’attestation indique l’espèce et les zones traitées, pour votre bailleur, votre syndic ou un contrôle.' },
        { t: 'Elle sait se faire discrète', x: 'Un véhicule banalisé est possible sur simple demande, au pied d’une tour comme devant une boutique.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Mantes-la-Jolie : aidez-nous à localiser le nid',
      faire: [
        'Poser une **miette sucrée** près de la file et noter où elle est emportée.',
        'Écrire l’**heure** et la **pièce** de chaque observation.',
        'Demander aux **voisins directs** s’ils ont vu les mêmes insectes.',
        'Libérer le dessous de l’**évier** et du **lavabo**.',
        'Fermer le **sucre**, le miel, les biscuits et les croquettes.',
      ],
      eviter: [
        'Verser de l’**eau bouillante** dans un joint de dalle ou une gaine.',
        'Vaporiser de l’**insecticide** autour des tuyaux.',
        'Reboucher le trou au **plâtre** avant notre arrivée.',
        'Retourner tout le **jardin** à la bêche.',
        'Jeter le **seul insecte** que vous avez réussi à attraper.',
      ],
      note: 'Pour protéger vos aliments dans l’intervalle, l’article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) donne des gestes simples, placard par placard.',
    },
    tarifsIntro: 'À Mantes-la-Jolie, le prix tient surtout à l’endroit où se cache le nid : une colonie de cour visible depuis la cuisine demande moins de recherche qu’une pharaon répartie derrière plusieurs cloisons. L’étage, l’accès aux gaines et la présence d’un jardin nous aident à chiffrer avant de venir.',
    garantie: {
      titre: 'Une garantie d’un an sur les zones traitées à Mantes-la-Jolie',
      paras: [
        'La garantie porte sur les pièces et les abords que nous avons traités, pendant douze mois. Si la fourmi visée y revient, un message et une photo suffisent pour organiser un contrôle. Nous regardons d’abord si l’ancien passage s’est rouvert, puis si l’appât doit être renouvelé ou déplacé.',
        'Un retour ne veut pas forcément dire que la première reine a survécu. Une autre colonie peut découvrir le même sucrier, surtout au printemps et en rez-de-chaussée. Vous nous aidez en gardant le bois au sec, les denrées fermées et les insecticides du commerce loin des points de gel.',
      ],
    },
    pros: {
      titre: 'Bailleurs, commerces, hôtel et bureaux de Mantes-la-Jolie : une colonie, plusieurs occupants',
      intro: 'Dans un bâtiment partagé, le nid est chez l’un et la gêne chez l’autre. Notre rôle consiste aussi à mettre tout le monde autour du même plan, avec des consignes claires et des horaires qui dérangent peu.',
      items: [
        { t: 'Bailleurs et copropriétés', x: 'Nous relevons les observations logement par logement et proposons un périmètre de traitement. Nous vous conseillons aussi un mot dans le hall, pour que personne ne pulvérise pendant le traitement.' },
        { t: 'Alimentation et restauration', x: 'Inspection de la réserve et de la plonge, appâts en boîtes éloignées des denrées, attestation à ranger avec vos documents d’hygiène (règlement (CE) 852/2004).' },
        { t: 'Hôtels et foyers', x: 'La chambre signalée et celles qui l’entourent sont visitées pendant qu’elles sont libres. Le gel ne laisse ni nuage ni flaque, le ménage reprend autour des points indiqués.' },
        { t: 'Bureaux', x: 'La cafetière et le tiroir à biscuits expliquent bien des visites. Nous traitons tôt le matin ou en fin de journée, sur devis, avec une attestation à la clé.' },
      ],
    },
    prevention: {
      titre: 'Mantes-la-Jolie : cinq façons de ne pas offrir de logement aux fourmis',
      items: [
        { t: 'Pas de chambre dans le bois', x: 'Repeignez les appuis, réparez les fuites de toiture, isolez de la terre le pied des poteaux. Un bois sec n’a rien à louer.' },
        { t: 'Pas de couloir dans le mur', x: 'Un joint souple autour des tuyaux de cuisine et de salle d’eau ferme le passage entre deux appartements.' },
        { t: 'Pas d’échelle sur la façade', x: 'Lierre, rosier ou haie : laissez un espace visible entre la plante et le mur, comme le conseille l’université de Californie. Le paillage se recule de la même façon.' },
        { t: 'Pas de table ouverte', x: 'Une éponge qui colle, un fond de sirop, une gamelle pleine la nuit : ce sont ces détails qui font revenir l’éclaireuse avec ses sœurs.' },
        { t: 'Pas de pot oublié', x: 'Déplacez les jardinières deux ou trois fois par an. Un bac qui ne bouge jamais finit par héberger quelqu’un.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Mantes-la-Jolie (78200) : les adresses où il ne faut pas les laisser',
      paras: [
        'Un berceau, un lit médicalisé, un laboratoire de pâtisserie, un plafond d’où tombent des ailées : dans ces lieux, attendre n’est pas raisonnable. Parlez d’**urgence** dès la première phrase, nous adaptons nos questions et cherchons avec vous le créneau le plus proche. Une fourmilière au fond d’un jardin, elle, peut patienter, et même rester.',
        'Notre **exterminateur** se déplace 7j/7, le soir et le week-end aussi. Téléphonez au **07 68 07 72 19** ou envoyez une photo sur WhatsApp en précisant l’étage et la pièce. D’ici à son arrivée, éloignez la nourriture et les tissus du mur concerné, sans rien vaporiser.',
      ],
    },
    mairieNote: 'La mairie de Mantes-la-Jolie est l’interlocuteur pour les squares, les trottoirs et les autres espaces publics. Pour un nid situé dans un immeuble, écrivez au bailleur ou au syndic ; pour un jardin privé, c’est à son occupant d’agir s’il le souhaite.',
  },
}

export default fiche
