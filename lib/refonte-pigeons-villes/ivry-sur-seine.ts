// Dépigeonnage à Ivry-sur-Seine (26/12/2026). Angle : la géométrie. Angles aigus et terrasses en étoile du centre, redents de brique, trames neuves d’Ivry Confluences, sentiers : mesurer la forme avant de couper le filet.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/ivry-sur-seine.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV } from '@/lib/refonte-pigeons-commun'

const GEO = geo('94041', 'Ivry-sur-Seine')
const INSEE = { label: 'Insee, dossier complet, Ivry-sur-Seine (94041), RP 2023 : période de construction et statut d’occupation', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94041' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Une terrasse en pointe, un balcon à cinq côtés, un retrait qui ne sert à rien : à Ivry-sur-Seine, l’architecture a horreur du rectangle, et les pigeons adorent les coins. Un filet standard n’y entrera pas. Nous relevons chaque angle, nous nettoyons, puis nous taillons la protection à la forme exacte de votre façade.',
  societe: {
    titre: 'Société de dépigeonnage à Ivry-sur-Seine (94200) : mesurer les angles avant de couper le filet',
    paras: [
      'Le centre d’Ivry porte la marque des années 1970 : des immeubles **en étoile**, des terrasses qui débordent les unes sur les autres, du béton brut. Spectaculaire à regarder, délicat à fermer. Entre deux murs qui se rejoignent en pointe, un oiseau dispose d’un fond, de deux parois et d’un silence complet. Une **société de dépigeonnage** habituée aux balcons droits y laisserait un jour de la largeur d’une main, et ce jour suffirait.',
      'Le reste de la commune change de dessin en quelques rues. Brique à redents à Ivry-Port, trames régulières dans les programmes neufs, sentiers bordés de maisons basses. Neuf logements ivryens sur dix sont des appartements, si bien que chaque géométrie se répète d’étage en étage. Fenêtre, balcon, terrasse ou cour, façade ou toiture : nous travaillons sur tous ces supports, les plus hauts étant étudiés sur devis.',
      'Saint-Maurice, d’où part l’équipe, est à quelques kilomètres, de l’autre côté de l’eau. Semaine, soirée ou dimanche, le barème est le même. Dans les recoins qui accueillent un nid, on trouve parfois des insectes : la page [anthrènes à Ivry-sur-Seine](/anthrenes/ivry-sur-seine) parle des mangeurs de plumes, celle sur les [cafards à Ivry-sur-Seine](/cafards/ivry-sur-seine) des amateurs de gaines chaudes.',
    ],
  },
  chiffres: [
    { valeur: '19,8 %', texte: 'des résidences principales datent de 2006 à 2020, presque la même part que celles de 1971 à 1990. Deux époques, deux dessins de façade.', source: INSEE },
    { valeur: '72,4 %', texte: 'des ménages d’Ivry sont locataires. Avant de percer un mur, il y a donc une autorisation à demander.', source: INSEE },
    { valeur: '2 œufs', texte: 'dans un nid grand comme une assiette : un simple recoin peut abriter une couvée entière de bisets.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes, le maximum annuel par pigeon cité par la Ville de Paris, qui rappelle leur effet corrosif sur la pierre.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Ivry-sur-Seine : cinq géométries, cinq façons de protéger',
    intro: 'Triangle, dent de scie, grille, ruelle, couloir vert : chaque morceau de ville a sa figure. Trouvez la vôtre.',
    zones: [
      {
        nom: 'Le centre-ville et ses terrasses en étoile',
        texte: 'Autour de la mairie, les bâtiments avancent et reculent comme les branches d’une étoile. Les **angles fermés** y sont la règle. Un triangle ne se couvre pas avec un carré replié : la toile doit être coupée sur plan, chaque pointe recevant sa propre attache. Les terrasses plantées ajoutent une contrainte, celle d’accéder à la terre. On décide alors s’il faut clore tout le volume ou seulement la pointe où l’oiseau niche.',
        photo: photoVille('ivry-sur-seine', 'centre-ville-renaudie.jpg', 'L’hôtel de ville d’Ivry-sur-Seine et, au fond, les immeubles anguleux en béton du centre-ville', 'Le **centre d’Ivry** : la mairie à gauche, les volumes anguleux au fond, et des pointes qu’un filet carré ne ferme pas.', 'H4stings', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_d%27Ivry_et_centre_ville.jpg'),
      },
      {
        nom: 'Les habitations de brique d’Ivry-Port',
        texte: 'Deux ailes hautes, une cour, des étages en retrait, des bandeaux clairs sur la brique : ces **habitations à bon marché** sont une école de l’alignement. Le relief est peu profond, mais il fait le tour du bâtiment. Une bande étroite suffit à une patte. Ici, le dépigeonnage se compte en longueur : une ligne de pics étroite qui ne s’arrête ni aux angles ni aux descentes d’eau.',
        photo: photoVille('ivry-sur-seine', 'hbm-insurrection.jpg', 'Deux hauts immeubles de brique encadrant la cour des habitations à bon marché d’Ivry-Port à Ivry-sur-Seine', 'Les **habitations à bon marché d’Ivry-Port** : retraits et bandeaux dessinent des lignes à protéger d’un bout à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Habitations_Bon_March%C3%A9_Insurrection_-_Ivry-sur-Seine_(FR94)_-_2021-01-17_-_9.jpg'),
      },
      {
        nom: 'Ivry Confluences, la façade en grille',
        texte: 'Lancé en 2008, le projet renouvelle l’ancien quartier industriel entre les voies ferrées et la Seine. Les immeubles récents y affichent une **trame** : fenêtres encadrées, poteaux saillants, ébrasements profonds. Chaque case se ressemble, donc un défaut de conception se répète partout. Avant toute fixation, nous demandons la nature de l’habillage : une plaque fine ou un isolant extérieur ne se perce pas comme un mur plein.',
        photo: photoVille('ivry-sur-seine', 'ivry-confluences.jpg', 'Un immeuble récent à façade tramée au bord d’un chantier du quartier Ivry Confluences', '**Ivry Confluences** : une façade en grille, où la solution trouvée pour une case vaut pour toutes les autres.', 'Guillaume70', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ivry_Confluences_Fabien_Gambetta.jpg'),
      },
      {
        nom: 'Les sentiers et les dernières maisons',
        texte: 'Ivry ne compte plus que 1 879 maisons. Certaines bordent des passages pavés où l’on marche entre deux murs. Dans un couloir aussi étroit, le regard manque de recul : on aperçoit la gouttière, jamais le versant. Il faut demander au voisin d’en face **une photo depuis son étage**. Une rive ouverte, un appentis de tôle ou un muret couvert de tuiles sont les points que nous contrôlons sur ces petits terrains.',
        photo: photoVille('ivry-sur-seine', 'sentier-des-herbeuses.jpg', 'Le sentier pavé des Herbeuses entre des murs et des maisons basses à Ivry-sur-Seine', 'Le **sentier des Herbeuses** : trop peu de recul pour voir les toits, d’où l’intérêt d’une photo prise en hauteur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Herbeuses_-_Ivry-sur-Seine_(FR94)_-_2021-03-09_-_1.jpg'),
      },
      {
        nom: 'Les allées entre les résidences',
        texte: 'Entre deux immeubles clairs, une allée piétonne, des haies, des balcons métalliques en surplomb. Ici, la figure est celle du **vis-à-vis** : un couple écarté à gauche peut traverser et s’installer à droite. Nous recommandons d’examiner les deux façades d’un même regard, quitte à n’équiper que les balcons occupés. Les haies et les bancs feront le bonheur des ramiers, sans conséquence pour les logements.',
        photo: photoVille('ivry-sur-seine', 'square-toussaint-louverture.jpg', 'Une allée piétonne bordée de haies entre deux résidences à balcons à Ivry-sur-Seine', 'Une **allée plantée d’Ivry** : deux résidences face à face, donc deux façades à relire ensemble.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Toussaint_Louverture_-_Ivry-sur-Seine_(FR94)_-_2021-03-09_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Dans le coin ou dans la verdure ? Deux pigeons et deux indices à Ivry',
    intro: 'La position de l’oiseau parle avant son plumage. Tassé contre le béton ou perché dans un arbuste, ce n’est pas le même animal.',
    items: [
      {
        nom: 'Dans le coin : le biset',
        texte: 'Il recule jusqu’à toucher deux murs, puis il s’assoit. Gris ardoise, barres sombres sur l’aile, **cou à reflets**, il descend d’un oiseau qui nichait dans les anfractuosités des falaises. L’angle aigu d’une terrasse ivryenne reproduit cette cavité à la perfection. Fermer la pointe, même sur un petit triangle, lui enlève son meilleur argument.',
        photo: { ...PH_BISET, legende: 'Le **biset** forme des couples unis : si l’un inspecte un angle, l’autre attend sur le rebord.' },
      },
      {
        nom: 'Dans la verdure : le ramier',
        texte: 'Les terrasses plantées du centre et le parc des Cormailles lui offrent des branches. Il est plus grand, **taché de blanc au cou à l’âge adulte**, avec un plastron lie-de-vin. Son nid peut se trouver dans un arbuste en bac, à trois mètres d’un salon. Dans ce cas, la terrasse se partage quelques semaines, et la réflexion porte sur l’année suivante.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier et sa nichée** : sur une terrasse plantée, l’arbuste compte comme un arbre.' },
      },
      {
        nom: 'Premier indice : les brindilles dans la pointe',
        texte: 'Un angle de balcon n’accumule pas des tiges tout seul. Trois morceaux croisés annoncent un chantier, **deux œufs** annoncent une interdiction : on ne déplace plus rien. Le code de l’environnement ne fait pas de différence entre un arbre et une terrasse en béton. Prenez la photo d’en haut, sans contact, et notez la date.',
        photo: { ...PH_NID, legende: 'Un **nid dans un pot** posé en coin : il restera là jusqu’à l’envol, la pose suivra.' },
      },
      {
        nom: 'Second indice : le dépôt en éventail',
        texte: 'Dans un angle, les fientes ne tombent pas droit, elles s’étalent en éventail contre les deux murs. L’eau de pluie n’y va pas, le dépôt durcit. Le décoller à sec produirait un **nuage à ne pas respirer**, car l’ornithose se contracte de cette manière. Mouillez, attendez, ramassez, ou confiez-nous la tâche si la couche est ancienne.',
        photo: { ...PH_FIENTES, legende: 'Un **tas sec contre un mur** : il s’humidifie longuement avant de se retirer.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les angles d’Ivry-sur-Seine retiennent les pigeons',
    paras: [
      'Posez une feuille de papier sur une table et pliez-la en deux. Le creux du pli est protégé de presque tous les côtés. C’est ce qui se passe quand deux murs se rencontrent sous une terrasse supérieure : **le vent contourne, la pluie s’arrête, le regard glisse**. Un balcon rectangulaire possède deux coins de ce genre. Une terrasse en étoile peut en compter cinq ou six, dont certains sont invisibles depuis la porte-fenêtre.',
      'Cette abondance de recoins impose une règle : traiter **tous les angles accessibles à l’oiseau**, ou n’en traiter aucun. Équiper la pointe où il niche et oublier la suivante revient à lui faire changer de chambre. Avant de fixer un prix, nous demandons donc un petit plan, même dessiné sur une enveloppe, avec la porte, les murs et la place des bacs. Les photos servent ensuite à vérifier les hauteurs.',
      'La ville bouge aussi. Sur la rive de Seine, des bâtiments disparaissent et d’autres sortent de terre. Un immeuble vidé avant démolition, une façade en attente, un parking à ciel ouvert : ces espaces transitoires n’ont pas d’habitants pour les surveiller. Nous ne savons pas où iront les oiseaux qui s’y trouveraient. Nous savons en revanche qu’un balcon **propre, occupé et sans recoin libre** les intéresse peu.',
      'Dernière particularité ivryenne, le jardin suspendu. La terre des terrasses n’est pas un défaut, elle fait partie de l’œuvre. Mais un pot mort, un bac à moitié vide ou un coin de lierre dense offrent un lit tout prêt. Il ne s’agit pas d’arracher, il s’agit de **ne laisser aucun vide horizontal** à l’abri. Une plante vigoureuse vaut parfois une rangée de pics, à condition que quelqu’un en prenne soin.',
    ],
  },
  intervention: {
    titre: 'Un dépigeonnage sur mesure à Ivry-sur-Seine (94200) : relever, laver, ajuster, contrôler',
    etapes: [
      { t: 'Relever la forme', x: 'Un croquis, trois photos, les dimensions approximatives : de quoi dire si une ligne de pics suffit ou s’il faut une toile coupée. Un rebord ou un balcon classique commence **à 150 € TTC, pose incluse**. Une terrasse à plusieurs angles, une cour ou une façade reçoivent un devis sans frais, selon [notre barème](/tarifs/pigeons).' },
      { t: 'Laver jusque dans les pointes', x: 'Les coins gardent la matière la plus ancienne. Nous l’imbibons, la détachons, l’ensachons et désinfectons les deux murs autant que le sol. Protection respiratoire et gants restent en place jusqu’à la fermeture du dernier sac.' },
      { t: 'Ajuster la protection', x: 'Le câble passe d’un angle à l’autre, puis la maille est coupée à sa forme. Sur un bandeau, les barrettes s’enchaînent sans interruption. En façade ou en toiture, l’accès est celui prévu à l’étude, avec une nacelle si besoin.' },
      { t: 'Contrôler les jonctions', x: 'Nous passons la main dans chaque coin, là où une toile triche facilement. La pose reste **garantie une année**. Si une tension se relâche ou si un pigeon découvre un interstice, un message suffit et nous revenons l’ajuster.' },
    ],
  },
  cas: {
    titre: 'Cinq problèmes de géométrie à Ivry, aucun pour un exterminateur',
    cas: [
      { t: 'La terrasse à cinq côtés', x: 'Imaginons un duplex du centre : une pointe occupée, quatre autres libres, un pommier en bac au milieu. Couvrir l’ensemble coûterait cher et gênerait l’arbre. Deux petits filets verticaux, l’un dans la pointe, l’autre dans l’angle voisin, protègent les creux et gardent le ciel ouvert.' },
      { t: 'Le bandeau qui tourne au coin de la cour', x: 'Situation type d’un ensemble de brique : la première rangée de pics, posée par un particulier, s’arrête à l’angle. Les pigeons se serrent sur les trente centimètres restants. La réponse consiste à finir la ligne et à prévoir le retour, pas à hérisser l’étage supérieur.' },
      { t: 'La case identique, répétée quarante fois', x: 'Cas imaginé dans un immeuble neuf : une loggia en retrait plaît aux oiseaux à trois étages différents. Nous chercherions une fixation compatible avec l’habillage de façade, puis le syndic pourrait l’adopter pour l’ensemble. Une seule étude, un même aspect partout.' },
      { t: 'L’appentis du sentier', x: 'Dans cette hypothèse, un auvent de tôle touche le mur du voisin. L’espace entre les deux forme un tunnel sec, idéal pour un nid. Après vérification et nettoyage, un grillage ferme chaque extrémité. Les deux propriétaires donnent leur accord avant la pose.' },
      { t: 'Le retrait au-dessus de la vitrine', x: 'Supposons un commerce près du métro. Entre l’enseigne et la dalle de l’étage reste une fente de la hauteur d’un pigeon. Un simple alignement de pics sur l’enseigne laisserait le fond disponible. C’est la fente qu’il faut fermer, sur toute sa longueur.' },
    ],
  },
  quiPaie: {
    titre: 'Terrasse, façade, passage commun : à chaque surface d’Ivry son payeur',
    paras: [
      '**La surface que vous êtes seul à utiliser.** Une terrasse privative s’entretient aux frais de son occupant : nettoyage humide, évacuation de l’eau, taille des plantes. La liste nationale des réparations locatives le confirme pour les locataires, très présents à Ivry. L’installation d’un filet dépasse ce périmètre et suppose un écrit du propriétaire.',
      '**La surface que tout le monde voit.** Sur un ensemble à l’architecture affirmée, une teinte ou une maille mal choisie saute aux yeux. Interrogez le bailleur ou le syndic sur les règles d’aspect avant de commander. Un bandeau, une toiture, une façade ou une coursive relèvent de toute façon de leur budget, réparti selon les règles de l’immeuble.',
      '**La surface à cheval sur deux logements.** Les terrasses qui se chevauchent brouillent les limites : votre plafond est le sol d’un autre. Demandez un état descriptif au gestionnaire si l’angle sali n’appartient clairement à personne. Notre article [nuisibles et répartition des frais](/blog/nuisibles-location-copropriete-qui-paie) donne d’autres exemples.',
    ],
  },
  faq: [
    { q: 'Peut-on fermer une terrasse en triangle avec un filet ?', a: 'Oui, si la toile est taillée pour elle. On fixe une attache dans chaque pointe, puis on tend le câble avant la maille. Un rectangle replié ferait des poches dans lesquelles un oiseau pourrait se prendre.' },
    { q: 'Mes plantes de terrasse survivront-elles sous un filet ?', a: 'La lumière et la pluie traversent la maille. Il faut surtout penser à la croissance : une branche qui pousse à travers finit par déformer la toile. Dites-nous quelle hauteur atteignent vos arbustes, nous en tiendrons compte dans l’étude.' },
    { q: 'Combien faut-il prévoir pour un dépigeonnage à Ivry-sur-Seine ?', a: 'Un balcon simple ou un rebord se protège dès **150 € TTC**, avec la pose. Le nombre d’angles, la hauteur et le support font évoluer le montant pour une terrasse ou une façade. Voyez [le détail des prix pigeons](/tarifs/pigeons).' },
    { q: 'Les chantiers d’Ivry Confluences amènent-ils des pigeons ?', a: 'Rien ne nous permet de l’affirmer. Une démolition supprime des abris, une construction en crée. Si vous habitez à proximité, inspectez vos recoins au moment où un bâtiment voisin se vide : c’est une précaution simple.' },
    { q: 'Mon immeuble est récent, puis-je faire percer la façade ?', a: 'Pas sans l’accord écrit du syndic. Un isolant extérieur ou un parement mince demande des fixations adaptées, et la garantie des constructeurs peut encore courir. Nous étudions alors un ancrage sur la structure ou entre deux parois.' },
    { q: 'La brique ancienne supporte-t-elle les pics ?', a: 'Un bandeau en bon état, oui. Nous vérifions que la surface ne s’effrite pas, puis nous la lavons sans pression excessive. Une colle posée sur une brique poudreuse tiendrait mal, mieux vaut le savoir avant de commander.' },
    { q: 'Je loue à Ivry, le bailleur ne répond pas : que faire ?', a: 'Relancez par écrit en joignant les dates et une image de la zone. De votre côté, limitez les cachettes et nettoyez à l’humide les petites salissures. Notre devis peut accompagner la relance, car il chiffre un problème qui restait abstrait.' },
    { q: 'Un angle de ma terrasse n’est pas accessible, est-ce un obstacle ?', a: 'C’est une donnée du devis. Si l’on ne peut pas l’atteindre depuis le logement, l’approche se fait par l’extérieur, avec un accès étudié à l’avance et une nacelle si besoin. Ne vous penchez jamais pour nettoyer ce recoin vous-même.' },
    { q: 'Protégez-vous aussi les toits d’Ivry ?', a: 'Oui. Toitures en pente des maisons, toits plats des résidences et façades font partie des travaux que nous réalisons, toujours après devis. L’autorisation de monter vient du propriétaire, du bailleur ou du syndic.' },
    { q: 'Faut-il mettre du grillage à poules sur le balcon ?', a: 'Il rouille, se plie et coupe. Pire, un trou mal refermé peut retenir un oiseau par la patte. Réservez le métal rigide aux petites ouvertures de combles ; pour un balcon, une toile souple et tendue convient mieux.' },
    { q: 'Le pigeon peut-il nicher dans un pot suspendu ?', a: 'Oui, s’il est large, stable et tranquille. Le ramier apprécie les bacs, le biset aussi. Videz les contenants inutilisés et occupez les autres avec un feuillage serré. Dès qu’un œuf apparaît, laissez le pot où il se trouve.' },
    { q: 'Combien de temps faut-il attendre si les œufs viennent d’être pondus ?', a: 'Additionnez la couvaison, soit 16 à 19 jours, et la croissance des petits, autour de cinq semaines. Vous obtenez à peu près deux mois. La date réelle se confirme sur place, quand le nid est vide et que plus personne n’y revient.' },
    { q: 'Peut-on démonter un ancien nid soi-même ?', a: 'Celui d’un biset, vide et délaissé, peut l’être avec un masque FFP2, des gants et un vaporisateur d’eau. Mettez tout dans un sac et fermez-le. En cas d’hésitation sur l’espèce, consultez [les règles sur le nid de pigeon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Les fientes attaquent-elles le béton des immeubles des années 1970 ?', a: 'La Ville de Paris décrit leur acidité et ses effets sur la pierre. Sur un béton brut, on constate en tout cas des taches tenaces. Plus tôt elles sont mouillées et retirées, moins la trace s’incruste.' },
    { q: 'Dois-je désinfecter après avoir enlevé une petite tache ?', a: 'Un nettoyage à l’eau savonneuse, des gants et un bon lavage des mains suffisent pour une salissure récente et isolée. La désinfection complète concerne les dépôts épais ou les surfaces où l’on mange. Voir [le guide des fientes](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Que dit la règle si un habitant nourrit les pigeons depuis une coursive ?', a: 'L’article 120 du règlement sanitaire départemental proscrit cette pratique dès qu’elle attire les pigeons. La coursive étant commune, le bailleur ou le syndic peut écrire à la personne. Rappelez calmement que les restes profitent aussi aux rongeurs.' },
    { q: 'La ville d’Ivry peut-elle agir sur une terrasse privée ?', a: 'Non, l’initiative revient au propriétaire ou à l’organisme qui gère l’immeuble. Pour un équipement municipal, une rue ou un square, écrivez à la mairie. Nous pouvons répondre à une collectivité, comme à un particulier.' },
    { q: 'Mon école, mon bureau ou mon atelier a une verrière sale : est-ce pour vous ?', a: 'Oui, sur devis. Nous regardons d’où l’oiseau surplombe le verre et protégeons cette ligne, sans fixer quoi que ce soit dans le vitrage. Le nettoyage se fait à l’humide, à un horaire où personne ne travaille en dessous.' },
    { q: 'Vous intervenez jusqu’où autour d’Ivry ?', a: 'Alfortville, Charenton-le-Pont, Le Kremlin-Bicêtre, et des secteurs qui ont leur propre page : [Vitry-sur-Seine](/depigeonnage/vitry-sur-seine), [Villejuif](/depigeonnage/villejuif) et [Paris 13e](/depigeonnage/paris-13). Pour toute autre commune d’Île-de-France, partez de [la page générale](/services/pigeons).' },
    { q: 'Quelles mesures envoyer pour une première estimation ?', a: 'La longueur de chaque côté, la hauteur sous plafond, le nombre d’angles et l’étage. Des chiffres arrondis conviennent. Envoyez le tout sur WhatsApp au **07 68 07 72 19**, avec une photo par coin. Le devis est offert et n’oblige à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Ivry-sur-Seine', 'rénovation du centre-ville, Ivry-Port, Ivry Confluences, logement'),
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
      titre: 'Se débarrasser des pigeons à Ivry-sur-Seine (94200) : sept règles d’équerre',
      points: [
        '**Comptez les angles** : chacun est un abri possible.',
        '**Dessinez la terrasse**, même mal : le plan guide la coupe.',
        '**Un bandeau se protège en entier**, retours compris.',
        '**Une pointe occupée par des œufs** ne se ferme pas encore.',
        '**Béton ou brique tachés** : de l’eau d’abord, jamais de grattage à sec.',
        '**Façade récente** : pas de perçage sans feu vert du syndic.',
        '**À partir de 150 € TTC** le balcon ou le rebord, pose incluse et garantie un an ([voir les prix](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Période de construction, statut des occupants, biologie du biset : chaque donnée renvoie à sa source, listée en dernier. Un [exemple de balcon nettoyé et équipé d’un filet](/blog/depigeonnage-balcon-filet-nettoyage) complète utilement la théorie des angles.',
    interventionNote: 'Un trou rond dans un joint de brique ou une coupelle de boue sous une dalle sont l’œuvre d’autres oiseaux. Moineau, martinet et hirondelle sont protégés et nous laissons leur abri tel quel. Pour vérifier, utilisez [notre page d’aide](/identifier-nuisible).',
    methodes: {
      titre: 'Traitement anti-pigeons à Ivry : la forme décide de l’outil',
      intro: 'Une ligne, une surface, un volume : trois figures simples résument tous les cas. Le reste est affaire de découpe et de fixation.',
      items: [
        { t: 'Pour un volume : le filet taillé', x: 'Terrasse couverte, loggia, retrait profond. La toile suit un plan, avec une attache par sommet. C’est le traitement le plus complet et celui qui exige les mesures les plus soigneuses.' },
        { t: 'Pour un creux isolé : le petit filet d’angle', x: 'Quand une seule pointe pose problème, une pièce verticale la condamne sans couvrir la terrasse. Le reste de l’espace demeure ouvert, plantes comprises.' },
        { t: 'Pour une ligne large : les pics', x: 'Bandeau de brique, appui, enseigne, couronnement de mur. Le nombre de rangs découle de la profondeur. Aux changements de direction, on coupe la barrette au lieu de laisser un vide.' },
        { t: 'Pour une ligne mince : le fil', x: 'Garde-corps tubulaire ou arête métallique : l’oiseau ne peut plus trouver son équilibre. Peu visible, le fil respecte le dessin d’une façade contemporaine.' },
        { t: 'Pour un trou : le grillage', x: 'Sous les toits des petites maisons, une ouverture de comble se ferme avec une maille rigide. Le traitement du dépôt intérieur se programme avant, quand l’endroit est vide.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage à Ivry : six preuves de sérieux à nous demander',
      items: [
        { t: 'Un relevé avant un prix', x: 'Sans dimensions, un devis n’est qu’une devinette. Nous posons des questions sur la forme avant d’annoncer un montant.' },
        { t: 'Des angles réellement fermés', x: 'C’est là que se joue la réussite. Demandez-nous de vous montrer chaque coin à la fin du chantier.' },
        { t: 'Le respect d’une architecture', x: 'Béton brut, brique ou bardage : la fixation se choisit pour durer sans défigurer. L’avis du gestionnaire passe avant nos préférences.' },
        { t: 'La hauteur dans nos cordes', x: 'Toits et façades sont réalisés par notre équipe, sur devis, selon un accès étudié.' },
        { t: 'Aucune cruauté', x: 'Nous ne proposons ni capture, ni produit toxique, ni dispositif blessant. Une forme fermée suffit à décourager l’oiseau.' },
        { t: 'Un tarif sans piège horaire', x: 'Le samedi soir vaut le mardi matin. Le prix dépend de votre terrasse, pas du calendrier.' },
      ],
    },
    attente: {
      titre: 'Préparer sa terrasse avant un dépigeonnage à Ivry : la liste courte',
      faire: [
        'Tracer un **plan rapide** avec tous les coins.',
        'Écarter les bacs du **mur en pointe**.',
        'Remplir ou coucher les **pots sans plante**.',
        'Regarder si la **terrasse du dessus** déborde sur la vôtre.',
        'Réserver un **passage** de la porte jusqu’à l’angle sali.',
      ],
      eviter: [
        'Bourrer le recoin de **papier ou de mousse**.',
        'Tendre du **fil de pêche** en travers, piège pour les ailes.',
        'Gratter le béton avec une **brosse métallique sèche**.',
        'Enjamber le **garde-corps** pour voir le dessous.',
        'Couper un arbuste qui porte un **nid habité**.',
      ],
      note: 'Dans un immeuble à terrasses, les sons voyagent de travers. Si le bruit semble venir d’au-dessus, lisez [quel animal fait quel bruit](/blog/bruits-faux-plafond-quel-animal) avant d’incriminer la terrasse voisine.',
    },
    tarifsIntro: 'À Ivry, le prix suit la forme : deux terrasses de surface égale n’ont pas le même nombre d’attaches si l’une est carrée et l’autre en étoile. Le rebord droit, lui, reste le cas le plus simple.',
    garantie: {
      titre: 'Garantie d’un an : la tension se lit dans les coins',
      paras: [
        'Un filet qui faiblit le montre d’abord dans ses pointes. La maille y devient molle, puis un jour apparaît contre le mur. Regardez ces endroits après un épisode venteux ou une forte chaleur. Si un oiseau en profite, prévenez-nous : la **reprise de la pose** est comprise pendant l’année de garantie.',
        'La terrasse évolue avec vous. Un claustra ajouté, un bac déplacé ou un store neuf peuvent créer un recoin qui n’existait pas. Ce n’est pas un défaut du dépigeonnage, mais cela mérite une photo et un avis. Taillez aussi les plantes grimpantes avant qu’elles ne prennent le câble pour un treillage.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, commerces d’Ivry : un dépigeonnage pensé par modèle de balcon',
      intro: 'Quand un même détail se répète sur une façade, la bonne question n’est plus « quel balcon ? » mais « quel modèle ? ».',
      items: [
        { t: 'Offices et bailleurs', x: 'Choisissez avec nous un type de fixation et une teinte par bâtiment. Chaque demande de locataire reçoit ensuite la même réponse, sans discussion esthétique.' },
        { t: 'Syndics d’immeubles récents', x: 'Nous étudions l’ancrage en fonction de l’habillage et du règlement. Joignez à votre demande le plan d’une loggia type, s’il est disponible.' },
        { t: 'Commerces et restaurants', x: 'Fente derrière l’enseigne, dessus de climatiseur, renfoncement d’entrée : ces trois volumes se ferment vite. Nous venons en soirée ou un jour de repos si vous préférez.' },
        { t: 'Bureaux et ateliers', x: 'Coursives, verrières et cours intérieures demandent un relevé soigneux. Notre page [secteurs professionnels](/professionnels) présente les autres services utiles à un site d’activité.' },
      ],
    },
    prevention: {
      titre: 'Après le dépigeonnage : cinq habitudes de terrasse à Ivry',
      items: [
        { t: 'Occuper les pointes', x: 'Un arrosoir, une chaise pliante, un grand pot planté : l’important est que l’objet bouge ou remplisse la place. Un carton oublié, à l’inverse, sert de matelas.' },
        { t: 'Arroser en regardant', x: 'Profitez du passage de l’eau pour inspecter chaque bac. Une tige sèche posée en travers n’est peut-être pas tombée là par hasard.' },
        { t: 'Laisser l’eau s’écouler', x: 'Une grille d’évacuation obstruée par des feuilles et des plumes transforme la terrasse en bassin. Dégagez-la, avec des gants, à chaque changement de saison.' },
        { t: 'Manger, puis débarrasser', x: 'Une assiette abandonnée dehors suffit à fixer un rendez-vous. Les [rats d’Ivry-sur-Seine](/deratisation/ivry-sur-seine) n’ont pas davantage besoin d’être invités.' },
        { t: 'Parler au voisin d’en haut', x: 'Dans une architecture en gradins, son sol est votre abri. Une salissure chez lui explique parfois la vôtre, et la solution peut être commune.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Ivry-sur-Seine (94200) : quatre situations qui ne se mesurent pas',
      paras: [
        'Oubliez le croquis si une terrasse inondée menace le logement du dessous, si un oiseau s’est emmêlé dans une vieille toile, si un passage collectif devient impraticable ou si une cuisine professionnelle est souillée. Ce sont des **urgences** : écartez les personnes, coupez l’usage de la zone et prévenez aussi le gestionnaire.',
        'Notre ligne, **07 68 07 72 19**, reste ouverte les week-ends et jours fériés, sans supplément. Dites « urgence » dès le début, décrivez la hauteur et la présence d’un nid. Un pigeon vivant mais blessé doit être orienté vers un centre de sauvegarde, seul compétent pour le soigner.',
      ],
    },
    mairieNote: 'La **mairie d’Ivry-sur-Seine** a la charge des rues, des squares et des bâtiments municipaux. Une terrasse, une coursive ou un bandeau de façade se signalent au **bailleur** ou au **syndic**. Avec un plan des angles touchés, votre demande gagne en clarté.',
  },
}

export default fiche
