import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris au Plessis-Trévise (refonte du 19/12/2026). Faits sur la ville : infos.py et extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/le-plessis-trevise.txt (commune depuis 1899, urbanisée surtout après 1950, carrefour
// de trois départements, Bois Saint-Martin, logement 2018, accès routiers, bus vers les RER A et E, toponymie, deux domaines,
// lotissements de 1857, villas, fermes, auberges, église, mairie des années 1930, médiathèque, château des Tourelles, grille de
// la Lande). Halle en bois rouge et fontaine : description de la photo Wikimedia du marché couvert.
// Écartés : « plus jeune commune du Val-de-Marne » (palmarès), personnes nommées (maréchal, prince, lotisseur, médecin,
// abbé, architecte, propriétaires, personnalités), société HLM et noms des cités d’urgence (organisme nommé), noms des écoles,
// centre commercial d’Ormesson (enseigne), opérateurs de bus, chiffres de population tronqués dans l’extrait.
// Voisines dites limitrophes : Pontault-Combault, Noisy-le-Grand (pas de page souris, citée sans lien), Champigny-sur-Marne,
// Chennevières-sur-Marne, La Queue-en-Brie, Villiers-sur-Marne (Wikipédia).
// Photos : 5 inédites pour la ville (hôtel de ville, église Saint-Jean-Baptiste, allée du parc des Tourelles, parc Mansart,
// parc de Burladingen). parc-des-tourelles.jpg est un fichier Commons distinct de parc-des-tourelles-2.jpg et de
// chateau-des-tourelles.jpg, déjà pris par les chenilles et les cafards.
const GEO = geo('94059', 'Le Plessis-Trévise')
const WIKI = wiki('Le Plessis-Trévise', 'situation, Bois Saint-Martin, logement, transports, toponymie, histoire, mairie, médiathèque, châteaux')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Villas des lotissements du XIXe siècle derrière leurs haies, résidences bâties depuis les années 1950, commerces de la place du marché, parcs plantés de conifères, lisière du Bois Saint-Martin : au Plessis-Trévise, la souris grise trouve gîte et couvert dans chaque rue. Notre méthode : dénicher le refuge, intercepter l’animal sur ses chemins, puis sceller ses entrées, si étroites soient-elles.',
  societe: {
    titre: 'Société de dératisation au Plessis-Trévise (94420) : une ville née dans les bois, où la souris vit entre haies et immeubles',
    paras: [
      'Avec **21 112 habitants** pour **4,32 km²** selon l’Insee, la commune se situe au carrefour du Val-de-Marne, de la Seine-et-Marne et de la Seine-Saint-Denis. Commune depuis 1899 seulement, elle s’est surtout urbanisée à partir des années 1950 (Wikipédia). Le parc de logements penche nettement vers l’habitat collectif : **67,7 %** d’appartements pour **32 %** de maisons individuelles en 2018. Une partie du **Bois Saint-Martin** se trouve encore sur la commune. Pour un rongeur, l’équation est simple : des immeubles riches en caves et en gaines d’un côté, des jardins clos de haies de l’autre, et le bois en toile de fond.',
      'La souris domestique s’installe là où l’on ne regarde pas. Une ouverture d’environ **6 mm** lui suffit pour franchir un mur, un peu de papier ou d’isolant devient son nid, et elle se passe de point d’eau, ses aliments lui en fournissant assez (université de Californie). Elle s’écarte rarement de plus de **9 mètres** de son refuge : la souris qui longe votre plinthe habite donc derrière un meuble, sous un plancher ou dans un doublage tout proche. Notre **société de dératisation** part toujours de ce constat : localiser le nid avant de choisir le traitement.',
      'Équipe **Certibiocide** basée à **Saint-Maurice**, nous montons au Plessis 7j/7, en soirée et le week-end compris. Un surmulot sous l’abri de jardin relève plutôt de la [dératisation au Plessis-Trévise](/deratisation/le-plessis-trevise) ; pour des puces rapportées par le chat, la page [puces au Plessis-Trévise](/puces/le-plessis-trevise). Si l’accumulation d’objets empêche toute inspection d’un logement, un [nettoyage Diogène au Plessis-Trévise](/nettoyage-diogene/le-plessis-trevise) ouvre la voie aux pièges.',
    ],
  },
  chiffres: [
    { valeur: '4 888 hab/km²', texte: 'au Plessis-Trévise d’après l’Insee : sur une petite surface, immeubles et pavillons se touchent, et leurs caves, réseaux et clôtures mitoyennes tracent pour les souris des itinéraires d’un logement à l’autre.', source: GEO },
    { valeur: '67,7 %', texte: 'des logements plesséens sont des appartements (Wikipédia, 2018) : chaque immeuble partage ses caves, ses locaux poubelles et ses colonnes techniques, que la souris emprunte comme des couloirs.', source: WIKI },
    { valeur: '6 mm', texte: 'de jour autour d’un fourreau de câble, et la souris passe : c’est la largeur que retient l’université de Californie. Une grille de vide sanitaire tordue fait aussi l’affaire.', source: UC_IPM_SOURIS },
    { valeur: '5 à 6 semaines', texte: 'pour qu’un souriceau devienne adulte et se reproduise à son tour (université de Californie) : sans intervention, la génération suivante est déjà au travail avant la fin de l’hiver.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris au Plessis-Trévise : cinq visages de la ville, cinq terrains pour les rongeurs',
    intro: 'Deux domaines boisés, le Plessis-Saint-Antoine et le Plessis La Lande, réunis en 1776, puis morcelés en lotissements à partir de 1857 : l’histoire du Plessis-Trévise explique son paysage actuel (Wikipédia). Nous y distinguons cinq terrains où la souris ne se cache pas de la même manière.',
    zones: [
      {
        nom: 'Hôtel de ville, médiathèque et place du marché',
        texte: 'La mairie occupe un bâtiment des années 1930, rénové et agrandi en 2008 ; en face de la place du marché, sur l’esplanade proche de l’avenue Ardouin, la **médiathèque** a ouvert en 1999 (Wikipédia). La place accueille une **halle couverte** en bois rouge et une fontaine (photo Wikimedia). Autour d’un marché alimentaire, cageots, invendus et conteneurs attirent les rongeurs ; les réserves des commerces voisins, leurs faux plafonds et leurs locaux poubelles leur offrent ensuite un abri. Un commerce de bouche suit un traitement documenté, avec relevés et attestation.',
        photo: photoVille('le-plessis-trevise', 'hotel-de-ville.jpg', 'Façade de l’hôtel de ville du Plessis-Trévise', 'L’**hôtel de ville** du Plessis-Trévise, bâti dans les années 1930 : dans les bâtiments publics et les commerces du centre, faux plafonds et gaines servent de passages aux souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_2.jpg'),
      },
      {
        nom: 'Les villas des premiers lotissements et l’église',
        texte: 'À partir de 1857, le morcellement des anciens domaines attire des Parisiens en quête de verdure, qui font bâtir des **villas spacieuses** ; artisans, petits commerces, fermes, auberges et guinguettes suivent l’arrivée du chemin de fer. L’**église Saint-Jean-Baptiste** est construite peu avant la naissance de la commune (Wikipédia). Ces maisons anciennes cumulent caves, greniers, dépendances et murs de clôture. La souris y profite d’un soupirail, d’une porte de cave fatiguée, d’un plancher disjoint. Nous inspectons du sous-sol aux combles avant de décider du traitement.',
        photo: photoVille('le-plessis-trevise', 'eglise-saint-jean-baptiste.jpg', 'L’église Saint-Jean-Baptiste du Plessis-Trévise et son clocher pointu', 'L’**église Saint-Jean-Baptiste**, bâtie peu avant la création de la commune en 1899 : autour, les villas anciennes ont caves et greniers où une souris s’installe sans bruit.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Jean_Baptiste_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2026-02-22_-_1.jpg'),
      },
      {
        nom: 'Le parc et le château des Tourelles',
        texte: 'Ses deux tourelles coiffées en poivrière ont donné leur nom à cette demeure bourgeoise néogothique du XIXe siècle, le **château des Tourelles**. Racheté par la ville en 1989 et rénové, il sert de lieu d’exposition permanente et abrite des ateliers d’artistes (Wikipédia). Son parc mêle allées, pelouses, massifs fleuris et grands arbres. Un bâtiment ancien ouvert au public, avec réserves, cartons d’accrochage et locaux techniques, demande une surveillance discrète ; les maisons qui bordent un grand parc voient leurs abris et garages visités à l’automne.',
        photo: photoVille('le-plessis-trevise', 'parc-des-tourelles.jpg', 'L’allée du parc des Tourelles menant au château des Tourelles', 'L’**allée du parc des Tourelles**, qui mène au château : dans un bâtiment ancien entouré d’arbres, réserves et sous-sols attirent les souris quand le froid arrive.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Tourelles_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Résidences d’après-guerre et pelouses publiques',
        texte: 'L’urbanisation réelle du Plessis-Trévise date des années 1950, avec notamment les premières maisons d’urgence construites au lendemain de l’hiver 1954 (Wikipédia). Les immeubles qui ont suivi formaient en 2018 plus des deux tiers des logements. Caves alignées, locaux poubelles, vide-ordures, gaines de chauffage : sous un immeuble, la souris trouve un monde à elle. Les espaces verts publics, comme le **parc de Burladingen** et ses pelouses (photo Wikimedia), l’entourent de massifs et de haies. Le traitement d’une résidence se pense à l’échelle du sous-sol entier, avec le syndic ou le bailleur.',
        photo: photoVille('le-plessis-trevise', 'parc-burladingen.jpg', 'Les pelouses, allées et arbres isolés du parc de Burladingen au Plessis-Trévise', 'Les pelouses du **parc de Burladingen** : un espace vert ouvert reste parcouru par les rongeurs, qui cherchent ensuite l’abri des sous-sols voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Burladingen_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_2.jpg'),
      },
      {
        nom: 'Conifères, parc Mansart et Bois Saint-Martin',
        texte: 'Au milieu du XIXe siècle, la forêt couvrait la quasi-totalité du futur territoire communal, où vivaient en permanence une cinquantaine de personnes tout au plus (Wikipédia). Il en reste une partie du **Bois Saint-Martin** et des parcs plantés de grands arbres, comme le **parc Mansart**, avec ses conifères et ses feuillus (photo Wikimedia). Aiguilles, litière et haies épaisses forment un abri pour la petite faune toute l’année. Quand les nuits fraîchissent, les souris de ces espaces boisés gagnent les garages, abris de jardin et vides sanitaires des pavillons voisins. Nous fermons ces accès au grillage fin après les captures.',
        photo: photoVille('le-plessis-trevise', 'parc-mansart.jpg', 'Allée en courbe, pelouse, conifères et feuillus du parc Mansart', 'Les conifères du **parc Mansart** : sous les grands arbres, la litière abrite une petite faune qui, l’hiver venu, s’approche des garages et des sous-sols.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Mansart_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris au Plessis-Trévise : l’animal et ses indices en 4 photos',
    intro: 'Le jour, la souris dort ; les chercheurs du Nebraska ont noté ses pics d’activité à l’aube et au crépuscule. Au Plessis-Trévise, ce sont donc ses traces qui parlent, dans un placard de résidence comme dans la buanderie d’une villa. Rapprochez vos indices de nos quatre images, ou confiez-nous votre cliché sur WhatsApp.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Du museau au bout de la queue, **13 à 18 cm**, la queue seule faisant **7,5 à 10 cm** ; sur la balance, de **11 à 30 g** (Californie pour la taille, Wikipédia pour le poids). Agile grimpeuse, elle s’élève d’environ **25 cm** d’un bond, ont mesuré les chercheurs du Nebraska. Un mulot des haies ou un jeune surmulot peuvent lui ressembler : notre guide [rat ou souris : comment les reconnaître](/blog/rat-ou-souris-comment-reconnaitre) lève le doute.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique**, telle qu’elle file le long d’un mur au crépuscule, dans un appartement du centre comme dans le sous-sol d’une villa plesséenne.' },
      },
      {
        nom: 'Les crottes, indice numéro un',
        texte: 'Noires, en forme de grain de riz pointu, longues de **3 à 6 mm**, déposées à raison de **50 à 75** quotidiennes par animal d’après le Nebraska, en traînées au pied des murs. Gardez le balai au placard : réservoir de **leptospirose** pour Santé publique France, la souris peut aussi véhiculer **salmonellose** et **chorioméningite lymphocytaire** (Californie). Pour comparer : [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à côté de pièces de monnaie : au Plessis, on les découvre derrière la machine à laver, dans le tiroir à couverts ou sur une étagère de cellier.' },
      },
      {
        nom: 'Le placard visité et le nid caché',
        texte: 'Paquet de céréales entamé par un coin, sucre éparpillé, rouleau d’essuie-tout effiloché, relent **musqué** dans le meuble : quelqu’un se sert. Le nid, fait de fibres que l’animal déchiquette dans le papier, la laine isolante ou un torchon, se cache au chaud, derrière un tiroir, sous un meuble d’évier ou dans un carton de cave. Notre article [souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons) montre où chercher.',
        photo: { ...PH_PLACARD, legende: 'Une traînée de **crottes au fond d’un meuble**, le long de la paroi : chez un Plesséen, nous suivons ce fil jusqu’au socle du meuble ou au coffrage du tuyau.' },
      },
      {
        nom: 'Les fentes, portes d’entrée',
        texte: 'Un interstice de **6 mm** ou plus suffit : passage de tuyau sous l’évier, fourreau électrique, ventilation de vide sanitaire, seuil de garage, mur de clôture fissuré. Côté bouchage, cuivre tressé, inox en fibre, maille de 6 mm ou mortier tiennent (Nebraska) ; la paille de fer, rongée par la rouille, lâche (Californie). Plus de détails : [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris blottie dans une fente** entre mur et pierre : au pied d’une villa ancienne ou d’un muret de clôture, ce sont ces creux que nous comblons.' },
      },
    ],
  },
  local: {
    titre: 'Ce que le Plessis-Trévise offre aux souris : haies, villas, immeubles et bois',
    paras: [
      'Le nom même de la ville parle de haies : « plessis » désignait autrefois des **branchages entrecroisés** protégeant un domaine (Wikipédia). Le paysage plesséen reste marqué par ces clôtures végétales, murets et grilles qui séparent les jardins. Une haie dense, c’est un couloir abrité où la souris circule sans être vue d’une parcelle à l’autre, jusqu’au pied d’une façade. Au bout de ce couloir, un soupirail sans grillage ou un bas de porte de garage usé, et la voilà à l’intérieur.',
      'L’habitat, lui, est double. D’un côté, les villas issues des lotissements du XIXe siècle et les pavillons plus récents, avec sous-sol, garage et grenier ; de l’autre, les immeubles construits depuis les années 1950, soit **67,7 %** du parc. Wikipédia chiffre à **56,8 %** la part d’habitants propriétaires en 2018, et à **98,2 %** celle des résidences principales. Dans une maison, c’est au propriétaire d’agir ; dans un immeuble, l’affaire se règle avec le syndic ou le bailleur.',
      'Le temps qu’il fait compte aussi : Météo-France range la commune en climat océanique altéré, aux hivers froids. Or le toit d’une maison fait passer l’espérance de vie d’une souris de moins d’un an à deux ou trois ans (Wikipédia) ; et chaque femelle, après trois semaines de gestation au plus, met au monde cinq ou six petits, de **5 à 10 fois** par an (université de Californie). Un sous-sol chauffé par la chaudière, une cave d’immeuble ou un garage encombré deviennent l’hiver de véritables nurseries. Plus le traitement commence tôt, plus la colonie reste petite.',
      'Enfin, c’est en bus que les Plesséens gagnent le RER : les lignes 206 et 207 rejoignent le RER E à Villiers-sur-Marne - Le Plessis-Trévise et le RER A à Noisy-le-Grand - Mont d’Est, le 209 le RER E à Émerainville - Pontault-Combault, le 208b le RER A à Saint-Maur - Champigny (Wikipédia). Les accès routiers passent par l’A4 au nord, la N4 au sud et la Francilienne à l’est. Ce sont surtout les commerces, le marché et les livraisons de cartons qui créent, au centre, les conditions d’une infestation : réserves, emballages et conteneurs à surveiller.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris au Plessis-Trévise (94420) : quatre étapes, du devis au rebouchage',
    etapes: [
      { t: 'Le devis sur photo', x: 'Un cliché des crottes ou d’un emballage entamé, transmis sur WhatsApp, ou un coup de téléphone au **07 68 07 72 19**, et le rongeur est identifié, la somme fixée, avant même que nous prenions la route du Plessis. Appartement : **dès 120 € TTC**. Villa des anciens lotissements, pavillon, boutique ou copropriété : chiffrage gratuit ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'La recherche du nid', x: 'Lampe frontale allumée, le technicien lit le sol comme une carte : crottes, traces de gras au bas des murs, fibres arrachées. Il remonte ainsi jusqu’au refuge, du socle des meubles au grenier, en dressant la liste des brèches d’au moins 6 mm.' },
      { t: 'Le piégeage ciblé', x: 'Deux pièges côte à côte, puis deux autres trois mètres plus loin au maximum, selon l’espacement recommandé en Californie : la souris a peu de chances de les contourner sur son trajet. Plaques engluées au pied des cloisons, **postes d’appâtage verrouillés** pour le biocide professionnel. Poules ou potager au jardin ? Le [piège Ekomille](/services/deratisation-ecologique) travaille sans raticide.' },
      { t: 'Le rebouchage et la garantie', x: 'La dernière capture enregistrée, chaque brèche est murée : cuivre, inox, grillage serré ou mortier, selon le support. Nous revenons contrôler, avec un second passage si besoin ou selon ce que prévoit le devis. À la fin du traitement, une attestation pour votre syndic, votre bailleur ou l’inspection, et douze mois de garantie.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris au Plessis-Trévise (94420) : cinq situations plesséennes',
    cas: [
      { t: 'L’appartement d’une résidence du centre', x: 'Sachet de riz troué, crottes parmi les couverts : l’intruse grimpe depuis les caves le long de la colonne d’eau. Le logement reçoit son traitement, les jours autour des tuyaux disparaissent sous le mortier, et un courrier part chez le syndic pour que le sous-sol soit traité à son tour.' },
      { t: 'La villa ancienne et son grenier', x: 'Cavalcades nocturnes au-dessus des chambres, laine de verre éparpillée, gaine électrique mordillée. Un câble ainsi dénudé peut déclencher un feu, selon l’université de Californie : nous montrons les dégâts, recommandons un électricien, piégeons sous les combles et bouchons le long des conduits de cheminée.' },
      { t: 'Le pavillon en lisière de bois', x: 'Premiers froids : crottes sur l’établi, puis dans la buanderie. Elle est passée par l’aération du vide sanitaire ou sous la porte basculante. Pièges dans les deux pièces, aération coiffée d’une maille de 6 mm, joint de porte neuf, et quelques conseils sur le stère de bois adossé au mur.' },
      { t: 'Le commerce près de la place du marché', x: 'Cartons de livraison rongés, crottes derrière l’étal réfrigéré. Toute entreprise alimentaire doit, en vertu du règlement européen 852/2004, maîtriser les nuisibles par des procédures écrites ; nous fournissons plan numéroté, cahier de relevés et attestation, et passons rideau baissé.' },
      { t: 'Le poulailler et l’abri de jardin', x: 'Grain répandu, sacs d’aliment percés : buffet à volonté, avec le dessous du plancher de l’abri pour dortoir. L’aliment des poules passe en bidon métallique, le piégeage se fait hors de portée des volailles, le vide sous l’abri est fermé au grillage.' },
    ],
  },
  quiPaie: {
    titre: 'Souris au Plessis-Trévise : locataire, propriétaire ou syndic, qui paie ?',
    paras: [
      'Locataire au Plessis, vous pouvez vous prévaloir de l’article 6 de la loi de juillet 1989 : le propriétaire doit vous louer un bien sans infestation d’espèces nuisibles ni de parasites, et service-public.fr compte l’absence d’animaux nuisibles parmi les critères du logement décent. Souris installées avant vous ou arrivées par les parties communes : une lettre avec photos datées invite le bailleur à commander le traitement.',
      'Dans les résidences plesséennes bâties depuis les années 1950, caves, vide-ordures, locaux poubelles et gaines appartiennent aux parties communes. Le syndic ou le bailleur en organise la dératisation, dépense que service-public.fr range parmi les charges récupérables. Traiter son seul appartement quand la colonie prospère au sous-sol ne donne qu’un sursis : alertez le gestionnaire et vos voisins de palier.',
      'Propriétaire de votre villa ou de votre pavillon, l’intervention est à votre charge ; commerçant, gardez la preuve de vos actions. Notre attestation liste accès bouchés, pièces visitées et dispositifs posés. Pour tout comprendre : [nuisibles en location et en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour se débarrasser des souris au Plessis-Trévise ?', a: 'Un appartement plesséen part de **120 € TTC**, résidence du centre ou immeuble près d’un parc. Villa sur sous-sol, boutique ou parties communes : le devis est gratuit, établi d’après photo ou sur place, et vous le connaissez avant le premier piège ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris dans la cuisine un dimanche soir : venez-vous en urgence au Plessis-Trévise ?', a: 'Nos techniciens se déplacent 7j/7, soirées et week-ends compris. Un appel ou un message WhatsApp, et l’horaire comme le prix sont convenus. D’ici là, enfermez les aliments, isolez la pièce et laissez les crottes où elles sont : elles guideront notre diagnostic.' },
    { q: 'J’habite une résidence du centre : les souris viennent-elles de la cave ?', a: 'En immeuble, c’est une origine classique : la souris niche au sous-sol et monte par les gaines et les colonnes d’eau. Prévenez par écrit le syndic ou le bailleur, photos jointes. Dans l’appartement, passez vos provisions en bocaux et débarrassez le sol des cartons.' },
    { q: 'Notre villa date des premiers lotissements : par où entrent les souris ?', a: 'Par les faiblesses d’une maison ancienne : soupirail nu, porte de cave voilée, plancher disjoint, fissure au pied du mur, traversée de canalisation. Nous la parcourons de la cave au grenier, puis bouchons au mortier, au treillis ou au grillage serré.' },
    { q: 'Ma maison est voisine du Bois Saint-Martin : des souris à chaque automne, est-ce normal ?', a: 'Le risque grimpe avec les premières nuits fraîches, quand la petite faune du bois cherche un abri tiède. Garage, vide sanitaire et abri de jardin passent en premier. Maille de 6 mm sur les aérations, bûches écartées des murs, piège témoin au garage : trois réflexes qui changent tout.' },
    { q: 'Je tiens un commerce près de la place du marché : quelles sont mes obligations ?', a: 'Le règlement (CE) 852/2004 exige d’un exploitant alimentaire une maîtrise écrite des nuisibles. Concrètement : un plan de pose, des postes numérotés relevés à chaque visite, un cahier à jour et une attestation à présenter lors d’une inspection. Nous venons avant l’ouverture de la boutique.' },
    { q: 'Nos haies sont très épaisses : abritent-elles des souris ?', a: 'Elles leur servent de couloir abrité d’un jardin à l’autre, surtout quand le pied de la haie est encombré de feuilles et de branchages. Dégagez le bas de la haie le long de la maison et vérifiez les grilles d’aération et les seuils de ce côté-là : c’est par là que la souris tente d’entrer.' },
    { q: 'J’ai un poulailler au fond du jardin : attire-t-il les souris ?', a: 'Oui, par la nourriture : graines répandues et sacs ouverts sont une aubaine. Rangez l’aliment dans des bidons métalliques fermés, ramassez les restes chaque soir et surélevez l’abri. Pour le piégeage, nous choisissons des dispositifs inaccessibles aux poules, ou le piège multicapture Ekomille.' },
    { q: 'Notre pavillon des années 1950 a un vide sanitaire : faut-il le contrôler ?', a: 'Oui : un vide sanitaire mal grillagé est une entrée classique. La souris s’y installe au calme puis remonte par les traversées de tuyaux et de câbles. Nous vérifions les grilles, posons des pièges si l’accès le permet et refermons les passages vers les pièces de vie.' },
    { q: 'Je rentre tard du travail : pouvez-vous intervenir en soirée ?', a: 'Oui, nos créneaux s’étendent aux soirées et aux week-ends, 7j/7. Indiquez-nous vos horaires lors de la prise de rendez-vous : le technicien cale le traitement dessus, et le devis est validé par téléphone ou WhatsApp avant son passage.' },
    { q: 'Comment reconnaître des crottes de souris ?', a: 'Taille d’un grain de riz (3 à 6 mm), couleur sombre, bouts effilés, regroupement au bas des cloisons et dans les tiroirs : le signalement est clair. D’après le Nebraska, un seul animal en produit jusqu’à 75 en vingt-quatre heures. Photographiez-les près d’une pièce et envoyez-nous l’image, sans frais.' },
    { q: 'Comment nettoyer les crottes et le nid sans prendre de risque ?', a: 'Protocole des CDC américains : fenêtres grandes ouvertes une demi-heure, gants en caoutchouc, pulvérisation d’une dilution de Javel (une part pour neuf parts d’eau), cinq minutes d’attente, essuyage au papier, sac noué. Le balai et l’aspirateur, eux, soulèvent les poussières ([leptospirose : prévention](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Où poser un piège en attendant votre venue ?', a: 'Contre le mur, perpendiculaire à la plinthe, là où vous avez vu des crottes : derrière le réfrigérateur, sous l’évier, au garage. La souris longe les parois et reste près de son nid. Notre article [où poser un piège à souris](/blog/ou-poser-piege-a-souris) détaille les bons emplacements.' },
    { q: 'Puis-je relâcher une souris attrapée vivante dans un parc ?', a: 'Peine perdue : à 800 mètres environ, d’après l’université de Californie, l’animal sait encore retrouver votre maison, et les parcs plesséens sont cernés d’habitations. Capturer vivant n’a d’intérêt qu’avec un bouchage immédiat des entrées.' },
    { q: 'Les ultrasons ou la paille de fer suffisent-ils ?', a: 'Non. Les ultrasons n’offrent qu’un effet très mince, jugent les chercheurs californiens ([notre article](/blog/ultrasons-anti-rongeurs-efficaces)), et la paille de fer finit rongée de rouille. Un traitement efficace repose sur le nid trouvé, des pièges bien placés et des entrées scellées au cuivre, à l’inox ou au mortier.' },
    { q: 'Vos appâts sont-ils accessibles à mes enfants ou à mon chien ?', a: 'Non : chaque appât reste prisonnier d’un boîtier verrouillé, posé sur un trajet de souris et reporté sur le plan que nous vous laissons. Pour une maison sans aucun biocide, pièges mécaniques et multicapture Ekomille assurent l’élimination.' },
    { q: 'En combien de temps les souris disparaissent-elles ?', a: 'Tout dépend de la colonie et des entrées. Un piège bien placé peut capturer la nuit même ; l’appât agit en quelques jours (université de Californie). Notre contrôle constate l’arrêt de l’activité, complété d’un second passage si besoin, puis les accès bouchés interdisent toute relève.' },
    { q: 'Une souris dans un logement loué aux voyageurs : comment faire vite ?', a: 'Un traitement entre deux séjours, pièges hors de vue, rebouchage des accès et contrôle avant l’arrivée suivante. Notre retour d’expérience [plaque engluée et location saisonnière](/blog/souris-piege-glu-gite-location) donne les précautions à prendre.' },
    { q: 'Intervenez-vous dans les communes limitrophes du Plessis-Trévise ?', a: 'Oui, de part et d’autre des limites départementales : [Villiers-sur-Marne](/souris/villiers-sur-marne), [Champigny-sur-Marne](/souris/champigny-sur-marne), [Chennevières-sur-Marne](/souris/chennevieres-sur-marne) et [La Queue-en-Brie](/souris/la-queue-en-brie) dans le Val-de-Marne, [Pontault-Combault](/souris/pontault-combault) côté Seine-et-Marne, Noisy-le-Grand côté Seine-Saint-Denis. Toutes nos communes du 94 : [souris dans le Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Que couvre votre garantie et comment obtenir un devis ?', a: 'Douze mois de garantie sur les pièces traitées : en cas de récidive, retour sans frais pour constater et agir. Pour un devis gratuit, le **07 68 07 72 19** prend appels et photos WhatsApp ; sur demande, nous venons en voiture banalisée.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris au Plessis-Trévise (94420) : sept choses à savoir',
      points: [
        '**Dès 120 € TTC** pour un appartement plesséen ; villa, pavillon, boutique ou copropriété chiffrés gratuitement ([nos tarifs](/tarifs/deratisation)).',
        '**6 mm de jour** sous une porte ou autour d’un tuyau : la souris passe, nous bouchons.',
        '**Refuge à deux pas** : elle s’en éloigne rarement de plus de 9 mètres.',
        '**En immeuble**, le traitement des caves et vide-ordures revient au syndic ou au bailleur.',
        '**En villa ou en pavillon**, on regarde d’abord sous-sol, vide sanitaire, garage et grenier.',
        '**Pièges, plaques, boîtiers sous clé**, ou Ekomille pour les jardins à poules.',
        '**7j/7**, soirées comprises, techniciens Certibiocide, garantie d’un an et attestation.',
      ],
    },
    barometre: 'Mensurations, poids, cycle de reproduction, crottes, rayon d’action : tout ce qui est chiffré ici renvoie à une source vérifiable (deux universités américaines, Santé publique France, l’Insee, et Wikipédia pour l’histoire et le logement plesséens). Nos méthodes en détail : [souris, notre service](/services/souris).',
    interventionNote: 'Pour suivre un vrai chantier, photos à l’appui : [une plaque engluée dans un appartement du 11e](/blog/souris-plaque-engluee-paris-11). Et si la première souris vient de se montrer : [souris dans la cuisine, les bons réflexes](/blog/souris-dans-la-cuisine-que-faire).',
    methodes: {
      titre: 'Nos méthodes contre les souris au Plessis-Trévise : cinq outils, choisis selon le lieu',
      intro: 'Cave d’immeuble, grenier de villa, réserve d’un commerçant du marché : notre dératiseur n’y sort pas les mêmes outils. Voici sa panoplie pour l’élimination des souris.',
      items: [
        { t: 'Pièges à ressort ou connectés', x: 'Disposés en paires le long du trajet, trois mètres d’écart au maximum ; les connectés envoient une notification à chaque prise, bien pratique pour une cave.' },
        { t: 'Plaques engluées', x: 'Plaquées au bas des cloisons, inspectées à chaque passage, réservées aux recoins où ni enfant ni animal ne se glisse.' },
        { t: 'Boîtiers d’appât sous clé', x: 'Le biocide professionnel y reste enfermé, posé par un technicien **Certibiocide** ; il agit en quelques jours, idéal sous une résidence.' },
        { t: 'Multicapture Ekomille', x: 'Le [piège Ekomille](/services/deratisation-ecologique) attrape sans aucun produit : la réponse pour un jardin à poules ou un potager.' },
        { t: 'Bouchage', x: 'Cuivre, inox, maille de 6 mm, mortier : les matériaux retenus par le Nebraska pour que le traitement tienne sur la durée.' },
      ],
    },
    pourquoi: {
      titre: 'Le Plessis-Trévise : six raisons de choisir notre société de dératisation pour vos souris',
      items: [
        { t: 'Un tarif posé d’avance', x: 'Une photo suffit, et le montant ne bouge plus.' },
        { t: 'L’enquête avant le produit', x: 'Nous adaptons le traitement à ce que révèle la visite de votre logement.' },
        { t: 'Des techniciens habilités', x: 'Chacun détient le Certibiocide, passage obligé pour les biocides professionnels.' },
        { t: 'Des brèches scellées', x: 'Bouchées après les captures, elles ne laissent pas entrer la génération suivante.' },
        { t: 'Un compte rendu utile', x: 'Votre syndic, votre bailleur ou l’inspecteur y lisent accès et pièces traitées.' },
        { t: 'La proximité', x: 'Saint-Maurice, notre base, est à quelques kilomètres ; véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage au Plessis-Trévise : ce qu’il faut faire, ce qu’il faut éviter',
      faire: [
        'Transférer céréales, farine et croquettes dans des **pots qui ferment**.',
        'Descendre les **ordures** tous les soirs.',
        'Photographier les **crottes** près d’une pièce de 1 euro.',
        'Tenir un petit **journal** : pièce, heure, bruit entendu.',
        'Laisser libre l’accès au **sous-sol**, au garage, au grenier et sous l’évier.',
      ],
      eviter: [
        'Passer le **balai** ou l’aspirateur sur les crottes.',
        'Combler les trous **avant notre diagnostic**.',
        'Poser des **raticides de grande surface** là où jouent enfants ou chiens.',
        'Laisser l’**aliment des poules** ou du chat dehors la nuit.',
        'Brancher un **répulsif à ultrasons** en guise de solution.',
      ],
      note: 'Pour placer un piège de surveillance au bon endroit : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    },
    tarifsIntro: 'Studio de résidence, villa à grenier, boutique du marché : au Plessis-Trévise, le montant varie avec le lieu, le nombre de pièces et les brèches à sceller. Comptez dès 120 € TTC pour un appartement, devis gratuit dans les autres cas.',
    garantie: {
      titre: 'Souris revenues au Plessis-Trévise ? Ce que prévoit notre garantie',
      paras: [
        'Une récidive trahit en règle générale une issue restée ouverte : trou caché par une cuisine encastrée, gaine partagée, vide sanitaire mal grillagé, cave mitoyenne oubliée.',
        'Douze mois durant, nous revenons gratuitement, trouvons la faille et reprenons le traitement des pièces inscrites au devis. Si tout part des caves communes, notre rapport donne du poids à votre réclamation auprès du syndic.',
      ],
    },
    pros: {
      titre: 'Commerces, équipements et résidences du Plessis-Trévise : un suivi contre les souris',
      intro: 'Pour un commerçant ou un gestionnaire, une souris coûte du stock jeté, des câbles abîmés, parfois un avertissement lors d’une inspection. Le rythme de nos visites s’ajuste à votre activité.',
      items: [
        { t: 'Commerces de bouche et restaurants', x: 'Plan numéroté, cahier de relevés, attestation et visites rideau baissé : de quoi satisfaire au règlement 852/2004.' },
        { t: 'Syndics et bailleurs', x: 'Une campagne sur tout le sous-sol, caves, vide-ordures et locaux poubelles, puis un rapport par bâtiment.' },
        { t: 'Équipements culturels et associatifs', x: 'Réserves, salles d’exposition, locaux techniques : interventions discrètes, en dehors des heures d’ouverture.' },
        { t: 'Bureaux et cabinets', x: 'Faux plafonds, goulottes, coins repas : nous passons une fois les équipes parties.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre logement plesséen à l’abri des souris',
      items: [
        { t: 'Les accès', x: 'À chaque saison, une ronde au bas des murs et autour des tuyaux : là où passe un crayon, on rebouche.' },
        { t: 'Les haies', x: 'Gardez le pied des haies dégagé le long de la maison, sans tas de feuilles ni de branchages.' },
        { t: 'La nourriture', x: 'Bocaux à la cuisine, bidons métalliques pour l’aliment des poules et les graines, gamelles rentrées au coucher.' },
        { t: 'Le sous-sol et le garage', x: 'Bacs à couvercle plutôt que cartons, étagères surélevées, porte fermée après la tombée du jour.' },
        { t: 'La surveillance', x: 'Un piège témoin au garage ou sous l’évier : la moindre récidive se lit au réveil.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris au Plessis-Trévise (94420) : un exterminateur disponible 7 jours sur 7',
      paras: [
        'Une souris qui file sous le lit d’un bébé, une inspection prévue demain dans la réserve d’un commerce du marché, une odeur de gaine chauffée derrière le compteur : au Plessis, ce genre d’**urgence** passe en tête, en soirée comme le dimanche.',
        'Le **07 68 07 72 19** répond par la voix ou par WhatsApp, avec un montant et un horaire. Notre exterminateur vient de Saint-Maurice, coffre chargé de pièges, de boîtiers sous clé et de quoi colmater : l’élimination démarre à la première visite.',
      ],
    },
    mairieNote: 'Pour une colonie dans un immeuble plesséen, le premier interlocuteur reste le syndic ou le bailleur. Friche ou maison voisine laissée à l’abandon qui entretient le problème, malgré vos relances ? La mairie peut agir au titre de l’hygiène et de la salubrité.',
  },
}
export default fiche
