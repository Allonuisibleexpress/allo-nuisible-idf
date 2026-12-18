import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Saint-Maur-des-Fossés : refonte du 18/12/2026. Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/saint-maur-des-fosses.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
// Voisines confirmées : Créteil (dossier creteil.txt), Maisons-Alfort (maisons-alfort.txt), Sucy-en-Brie (sucy-en-brie.txt),
// Chennevières-sur-Marne (chennevieres-sur-marne.txt) et Champigny-sur-Marne (champigny-sur-marne.txt).
const GEO = geo('94068', 'Saint-Maur-des-Fossés')
const WIKI = wiki('Saint-Maur-des-Fossés', 'presqu’île, boucle de la Marne, quartiers, logement, ponts, transports, abbaye, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Une presqu’île cernée par le dernier méandre de la Marne, une maison pour trois logements, des villas derrière leurs grilles, quatre gares du RER A et une abbaye sur son éperon : à Saint-Maur comme à La Varenne, la souris passe du jardin au sous-sol, puis du sous-sol à la cuisine. Nous trouvons son nid, la capturons et condamnons ses entrées de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Saint-Maur-des-Fossés (94100) : boucle de la Marne, jardins et sous-sols',
    paras: [
      'On compte **76 572 Saint-Mauriens** sur **11,26 km²**, d’après l’Insee. La commune tient tout entière dans l’ultime méandre que décrit la **Marne** avant de rejoindre la Seine : c’est une **presqu’île** (Wikipédia). Elle garde deux codes postaux, **94100** pour Saint-Maur et **94210** pour **La Varenne-Saint-Hilaire**, trace des deux villages qui la formaient jusqu’en 1791. Les maisons individuelles représentaient **33,7 %** du parc en 2021, les appartements **65,3 %** : la souris dispose ici de sous-sols de pavillons comme de caves d’immeubles.',
      'Jusqu’à l’arrivée du chemin de fer, bois et champs couvraient l’essentiel du territoire ; le lotissement a ensuite tracé les rues de maisons d’aujourd’hui. Pour un rongeur de **11 à 30 g**, ce tissu se prête à la vie cachée : haies, garages, remises, vides sanitaires, séparés par des clôtures qu’il franchit par le bas. Il ne s’aventure guère au-delà de **9 mètres** autour de son gîte (université de Californie) : l’animal aperçu dans l’entrée loge dans la maison ou dans l’annexe la plus proche. C’est pourquoi notre **société de dératisation** cherche ce nid avant tout traitement.',
      'Nos techniciens **Certibiocide** partent de notre base de **Saint-Maurice**, dans le Val-de-Marne, tous les jours de la semaine, le soir comme le dimanche. Grosses crottes, trous dans la pelouse : c’est plutôt le rat, traité sur notre page [dératisation à Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses). Dans un logement encombré jusqu’au plafond, un [nettoyage Diogène à Saint-Maur-des-Fossés](/nettoyage-diogene/saint-maur-des-fosses) précède parfois le piégeage.',
    ],
  },
  chiffres: [
    { valeur: '6 803 hab/km²', texte: 'selon l’Insee pour la commune, où les jardins se touchent : la souris circule de parcelle en parcelle au pied des clôtures et des murets, sans avoir à traverser la rue.', source: GEO },
    { valeur: '33,7 %', texte: 'du parc de logements, en 2021, était constitué de maisons (Wikipédia) : chacune a son garage, sa cave ou son vide sanitaire, premières haltes d’une souris venue du jardin.', source: WIKI },
    { valeur: '5 à 10', texte: 'portées par an chez la souris domestique, chacune de 5 ou 6 souriceaux en moyenne, selon l’université de Californie : un couple entré dans un sous-sol en octobre n’est plus seul au printemps.', source: UC_IPM_SOURIS },
    { valeur: '40 sorties', texte: 'quotidiennes au plus hors du nid, avec un pic au crépuscule et aux premières lueurs (université du Nebraska) : d’où ces grattements que l’on entend au moment d’éteindre la lumière.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Où vivent les souris à Saint-Maur-des-Fossés : cinq terrains, de La Varenne aux ponts',
    intro: 'Wikipédia découpe la commune en **huit quartiers**, que l’on surnomme parfois des « villages ». Nous les regroupons ici en cinq ensembles, selon ce qu’ils offrent à une souris : abris, nourriture et passages.',
    zones: [
      {
        nom: 'Saint-Maur-Créteil : la gare du TVM et les Rives de la Marne',
        texte: 'Ce quartier réunit la gare RER **Saint-Maur-Créteil**, point de départ depuis 1993 du bus en site propre **TVM** vers Créteil et le marché international de Rungis, les lycées **Marcelin-Berthelot** et **d’Arsonval**, et le quartier prioritaire « **Rives de la Marne** ». Dans un immeuble, la souris s’établit là où l’on descend le moins, local poubelles ou cave, puis monte vers les appartements par les gaines. Le traitement porte alors sur les parties communes autant que sur le logement qui a donné l’alerte.',
        photo: photoVille('saint-maur-des-fosses', 'marne-boucle.jpg', 'La Marne au sud de Saint-Maur, face aux immeubles de Créteil', 'La **Marne au sud de Saint-Maur**, face aux immeubles de Créteil : sur les deux rives, la souris passe l’hiver dans les sous-sols chauffés plutôt qu’au bord de l’eau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Marne_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2026-04-02_-_1.jpg'),
      },
      {
        nom: 'La Varenne, les Mûriers et La Pie (94210)',
        texte: 'Le bureau postal de La Varenne-Saint-Hilaire couvre un secteur plus large que le seul quartier de **La Varenne** (Wikipédia). Autour de la gare **La Varenne-Chennevières**, de la **place du Marché**, de la **place des Molènes** aux Mûriers, du **stade des Corneilles** et de la **piscine Caneton** à La Pie, comme partout où une maison a son jardin, la souris suit un trajet régulier : la haie, l’abri, le seuil du garage, puis la buanderie. Ce qui la fixe près d’une maison tient en peu de chose : des croquettes posées au sol, des graines pour les oiseaux, des cartons qui attendent depuis le dernier déménagement.',
        photo: photoVille('saint-maur-des-fosses', 'villa-du-lys.jpg', 'Une villa privée bordée de murs, de grilles et d’arbres à Saint-Maur-des-Fossés', 'Une **villa privée** bordée de murs et de grilles : derrière ces clôtures, jardins, remises et garages composent un parcours continu pour une souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Lys_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-23_-_1.jpg'),
      },
      {
        nom: 'Adamville et le Parc : salles, stade et places plantées',
        texte: 'Sur la place d’Adamville-Kennedy se regroupent le cinéma **Le Lido**, la **bibliothèque**, le **conservatoire**, le **théâtre** et la **mairie** ; au **Parc de Saint-Maur**, la gare RER voisine le **stade Chéron**, le **centre sportif Brossolette**, la place des Marronniers et celle des Tilleuls (Wikipédia). Ces lieux ouverts au public ont des réserves, des loges, des vestiaires et des locaux techniques fermés une partie de la semaine : du calme, et du papier ou du tissu pour un nid. Notre passage a lieu portes closes, chaque dispositif reporté sur un plan.',
        photo: photoVille('saint-maur-des-fosses', 'square-vie-au-grand-air.jpg', 'Des platanes, une table de pique-nique et des agrès de sport au square Vie-au-Grand-Air à Saint-Maur-des-Fossés', 'Le **square Vie-au-Grand-Air**, ses platanes et sa table de pique-nique : les restes d’un goûter oubliés au sol profitent aux souris installées dans les bâtiments alentour.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Vie_Grand_Air_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-23_-_1.jpg'),
      },
      {
        nom: 'Sur l’éperon : le Vieux Saint-Maur et son abbaye',
        texte: 'Le nom de la ville vient du relief. L’abbaye fondée en **639** s’appelait d’abord « Saint-Pierre du Fossé » : le mot évoquait le versant très pentu entre l’**éperon rocheux** et la Marne (Wikipédia). Le quartier garde la **place d’Armes**, le **lycée Teilhard-de-Chardin** et les vestiges de l’**abbaye**. Dans un bâti ancien, joints de pierre usés, soupiraux sans grillage et planchers sur solives servent de couloirs. Une souris peut vivre entre deux niveaux sans se montrer : seules ses crottes, alignées contre une plinthe, la trahissent.',
        photo: photoVille('saint-maur-des-fosses', 'villa-medicis-musee.jpg', 'La façade de la villa Médicis à Saint-Maur-des-Fossés, toit d’ardoise et lucarnes, devant un jardin de haies basses', 'La **villa Médicis**, son toit d’ardoise et ses lucarnes : sous une toiture ancienne, combles et entre-deux de planchers passent en tête de notre inspection.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_M%C3%A9dicis_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-23_-_1.jpg'),
      },
      {
        nom: 'Autour des ponts : Champignol et la boucle',
        texte: 'Sept ponts, dont deux ferroviaires, et deux passerelles enjambent la Marne autour de la commune, du pont de la Libération, l’ancien pont du Petit Parc, à la passerelle du Halage (Wikipédia). Côté **Champignol**, la gare **Saint-Maur-Champigny** et le lycée **Gourdou-Leseurre** marquent le quartier. Têtes de pont et rives boisées forment une lisière où la souris s’abrite l’été, avant de chercher la chaleur des maisons aux premières nuits froides.',
        photo: photoVille('saint-maur-des-fosses', 'marne-depuis-le-pont-du-petit-parc.jpg', 'La Marne entre deux rives boisées vue depuis le pont du Petit-Parc', 'La **Marne vue du pont du Petit-Parc**, entre deux rives boisées : à la belle saison, la végétation des berges abrite les rongeurs, qui se rapprochent des façades à l’automne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Marne_vue_depuis_Pont_Petit_Parc_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2020-08-27_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître la souris à Saint-Maur-des-Fossés : quatre images, quatre indices',
    intro: 'Dans une maison de La Varenne comme dans un appartement d’Adamville, on aperçoit la souris un soir, une fois, puis plus rien. Comparez avec ces quatre images, ou faites-nous parvenir votre propre cliché par WhatsApp pour un avis gratuit.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Comptez **13 à 18 cm** du museau au bout de la queue, la queue seule mesurant **7,5 à 10 cm** (université de Californie), et un poids de **11 à 30 g** selon Wikipédia. Un bond d’environ **25 cm** ne l’arrête pas, note l’université du Nebraska. Un jeune rat a la tête plus massive et les pattes plus fortes ([distinguer un rat d’une souris](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : on la surprend le long d’un mur de garage à La Varenne ou sous un meuble de cuisine près de la gare du Parc.' },
      },
      {
        nom: 'Des crottes en grain de riz',
        texte: 'Chaque souris en produit **50 à 75 en 24 heures**, longues de **3 à 6 mm** et sombres (université du Nebraska). Elles jalonnent ses trajets : dessus des plinthes, fond des tiroirs, étagères du cellier. Pas de contact à mains nues : la souris figure, pour Santé publique France, parmi les rongeurs qui servent de réservoir à la **leptospirose** ; l’université de Californie ajoute la **salmonellose** et la **chorioméningite lymphocytaire** ([crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes de souris** posées près de pièces : la comparaison que nous vous demandons sur la photo envoyée pour le devis.' },
      },
      {
        nom: 'Le placard visité et le nid de fibres',
        texte: 'Un paquet de pâtes troué dans l’angle, des miettes de carton sur l’étagère, une **odeur musquée** à l’ouverture : la souris a trouvé une réserve. Elle bâtit son nid avec ce qu’elle déchiquette, papier, isolant, tissu, dans un coin sombre et tiède : derrière un tiroir, sous le bac à douche, dans un carton du sous-sol ou au fond d’un abri de jardin.',
        photo: { ...PH_PLACARD, legende: 'Un **fond de placard** parsemé de crottes contre la cloison : dans une cuisine saint-maurienne, le dessous du plan de travail et l’arrière du lave-vaisselle suivent juste après.' },
      },
      {
        nom: 'Les fentes de façade et les entrées basses',
        texte: 'Toute ouverture d’au moins **6 mm** laisse passer une souris : soupirail, grille de vide sanitaire, joint de pierre creusé, bas de porte de garage, gaine qui traverse un mur. Pour les condamner, l’université du Nebraska recommande des matériaux que la souris ne ronge pas : cuivre en treillis, laine d’inox, grillage dont la maille ne dépasse pas 6 mm, mortier. La paille de fer finit par rouiller (université de Californie).',
        photo: { ...PH_FENTE, legende: 'Une **souris tapie entre une pierre et la façade** : sur une maison de Saint-Maur, chaque interstice au ras du sol se contrôle à la lampe.' },
      },
    ],
  },
  local: {
    titre: 'Saint-Maur côté souris : la rivière tout autour, les maisons, les villas et les gares',
    paras: [
      'Une presqu’île vit avec son eau. Pourtant, la souris domestique n’a pas besoin de boire : ses aliments lui apportent assez d’eau, explique l’université de Californie. Ce n’est donc pas la Marne qui l’amène chez vous, mais ce que la boucle a favorisé : grands jardins, haies épaisses, remises et maisons chauffées. Wikipédia lui prête moins d’un an d’existence en plein air, contre deux ou trois ans quand elle vit dans un bâtiment. D’où sa hâte d’entrer à l’automne, quand le climat océanique altéré de la commune, à l’hiver froid selon Météo-France, rend les nuits plus rudes.',
      'Avec une maison pour trois logements, et une structure des rues qui a peu bougé depuis la vague d’urbanisation venue avec le train (Wikipédia), Saint-Maur offre des alignements de jardins mitoyens ; certaines voies sont même privées, comme la rue du Docteur-Meige. Une souris qui quitte une parcelle pour la suivante y rencontre peu d’obstacles. Traiter une maison quand le nid est dans la remise d’à côté donne un répit, pas un résultat.',
      'C’est aussi une ville de passage : **quatre gares du RER A** mettent Paris à quinze minutes, le **TVM** part de Saint-Maur-Créteil, douze lignes de bus la desservent et deux lignes Noctilien roulent la nuit (Wikipédia). Autour des gares et des commerces, déchets et livraisons attirent les rongeurs.',
      'Le plan local d’urbanisme impose **30 % d’habitat social** dans chaque opération de plus de 12 logements (Wikipédia) : des immeubles neufs s’ajoutent aux maisons. Neuf ou ancien, un bâtiment laisse entrer la souris par une gaine mal calfeutrée ou une porte de parking qui ferme mal ; partout, le traitement suit la même logique : le nid, la capture, le rebouchage.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Saint-Maur-des-Fossés (94100) : quatre temps, du premier cliché aux trous refermés',
    etapes: [
      { t: 'Le premier contact', x: 'Une image des crottes ou d’un sachet entamé par WhatsApp, ou un appel au **07 68 07 72 19**, et nous identifions le rongeur. Le tarif vous est donné avant que nous prenions la route : **dès 120 € TTC** en appartement ; maison, boutique ou copropriété font l’objet d’un devis gratuit ([grille des prix](/tarifs/deratisation)).' },
      { t: 'L’inspection de la cave au grenier', x: 'Le technicien suit les traces : plinthes, dessous d’évier, placard de chaudière, sous-sol, garage, combles. Dans une maison, il fait le tour extérieur pour repérer soupiraux, grilles de vide sanitaire et seuils abîmés ; dans un immeuble, il descend jusqu’aux caves et au local poubelles. Il relève toute brèche de 6 mm ou davantage.' },
      { t: 'Le dispositif sur les trajets', x: 'Les pièges, mécaniques ou connectés, vont **deux par deux** avec **3 mètres** d’écart au maximum, comme le préconise l’université de Californie ; les plaques engluées longent les murs ; les **postes d’appâtage** verrouillés reçoivent un biocide professionnel. Enfants, chien, potager ? Le [piège multicapture Ekomille](/services/deratisation-ecologique) évite tout raticide.' },
      { t: 'Rebouchage, contrôle, garantie', x: 'Quand les captures sont faites, nous comblons chaque brèche : cuivre, inox, maille fine ou mortier selon le support. Une visite de contrôle suit, et un second passage si besoin ou selon ce que prévoit le devis. Le traitement est **garanti 1 an** et donne lieu à une attestation pour le propriétaire, le gestionnaire ou un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Saint-Maur-des-Fossés (94100) : cinq situations de la presqu’île',
    cas: [
      { t: 'La maison avec sous-sol à La Varenne', x: 'Crottes dans la chaufferie, carton de linge grignoté, puis une souris dans la cuisine du rez-de-chaussée. Entrée par un soupirail ou sous la porte basculante, elle loge au sous-sol. Pièges au sous-sol et à la cuisine, contrôle de l’escalier intérieur et des gaines, puis grillage à mailles de 6 mm sur l’ouverture.' },
      { t: 'La location de courte durée et ses voyageurs', x: 'Odeur et petites crottes signalées par des voyageurs : c’est ce que nous avons traité dans un [logement loué à Saint-Maur](/blog/souris-airbnb-saint-maur-des-fosses), le long des plinthes, sous l’évier et derrière l’électroménager. Pièges hors de portée des occupants, accès colmatés, attestation remise.' },
      { t: 'L’appartement près d’une gare du RER A', x: 'En immeuble, la souris arrive d’un autre étage ou des caves, par les colonnes et le jour autour des canalisations. Nous traitons l’appartement, fermons ces passages et adressons un constat écrit au syndic pour que le sous-sol reçoive son propre traitement.' },
      { t: 'La grande maison ancienne aux combles habités', x: 'Courses au-dessus du plafond, isolant éparpillé, câbles mordillés. Un câble dénudé par les dents d’une souris peut mettre le feu, prévient l’université de Californie. Pièges dans les combles, recherche du passage par la toiture ou un conduit, rebouchage, puis vérification des gaines électriques.' },
      { t: 'Le commerce de bouche d’Adamville ou de La Varenne', x: 'Toute entreprise du secteur alimentaire doit, selon le règlement (CE) 852/2004, disposer de procédures contre les nuisibles. Boulangerie, traiteur ou restaurant : traitement par postes numérotés, registre de chaque relevé, attestation, et visites programmées avant l’ouverture ou après la fermeture.' },
    ],
  },
  quiPaie: {
    titre: 'Qui règle la note des souris à Saint-Maur-des-Fossés : bailleur, occupant ou copropriété ?',
    paras: [
      'Le texte de référence est l’article 6 de la loi du 6 juillet 1989 : le bailleur doit fournir un logement sans infestation d’espèces nuisibles ni de parasites. Service-public.fr range aussi l’absence d’animaux nuisibles parmi les critères de la décence. Souris présentes dès votre arrivée ou dans les semaines qui suivent ? Prévenez le propriétaire par lettre, en joignant des photos datées.',
      'Dans un immeuble, caves, local poubelles, parking et gaines appartiennent à la copropriété : c’est au syndic ou au bailleur de commander leur dératisation, une dépense que service-public.fr classe parmi les charges récupérables auprès des locataires.',
      'À Saint-Maur, où un logement sur trois est une maison, le propriétaire du pavillon règle lui-même le traitement de sa maison et de ses annexes. Commerçant, vous devez pouvoir présenter vos mesures contre les nuisibles. Notre attestation liste les accès repérés et les pièces concernées. Le détail : [qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour une intervention souris en appartement à Saint-Maur ?', a: 'En appartement, comptez **dès 120 € TTC**, du studio au grand logement. Une maison avec sous-sol, une boutique ou des parties communes passent par un devis gratuit, établi sur photo ou après visite : le montant est connu avant le premier piège ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Un samedi soir à La Varenne, une souris traverse le salon : est-ce une urgence que vous traitez le week-end ?', a: 'Oui. Notre équipe tourne tous les jours, dimanches et soirées inclus. Racontez-nous ce que vous voyez par téléphone, ou par WhatsApp avec une image, et nous fixons un horaire. Passent en priorité les vraies **urgences** : souris dans une chambre d’enfant, câbles rongés près du tableau électrique, cuisine professionnelle à la veille d’un contrôle.' },
    { q: 'Ma maison a un sous-sol complet : pourquoi la souris s’y installe-t-elle en premier ?', a: 'Il réunit ce qu’elle cherche : la tiédeur de la chaudière, le calme, des cartons et des textiles pour le nid, et parfois une entrée au ras du sol. Notre inspection commence là : soupiraux, porte de garage, traversées de tuyaux.' },
    { q: 'J’habite au fond d’une villa privée : mes voisins doivent-ils traiter aussi ?', a: 'Chaque propriétaire gère sa maison, mais une souris ignore les grilles entre jardins. Si plusieurs maisons de la même voie relèvent des traces, un traitement coordonné, le même jour, l’empêche de passer de l’une à l’autre. Notre constat écrit précise par où elle entrait chez vous.' },
    { q: 'Je loue mon logement en courte durée à Saint-Maur : comment éviter les remarques des voyageurs ?', a: 'Aucune denrée ouverte entre deux séjours, poubelles vidées à chaque départ, et une consigne à la personne chargée du ménage : signaler la moindre crotte. Un logement vide plusieurs jours, calme et tiède, plaît à une souris. Nos conseils complets : [souris et piège à glu en gîte ou location](/blog/souris-piege-glu-gite-location).' },
    { q: 'Ma maison donne sur la Marne : est-ce la rivière qui m’amène des souris ?', a: 'Pas directement : sa nourriture fournit à la souris domestique l’eau dont elle a besoin (université de Californie). Elle arrive par le jardin, les haies et les remises, puis entre par le bas. Le long des berges, c’est le surmulot que l’on croise : terriers et grosses crottes relèvent de notre page [dératisation à Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses).' },
    { q: 'Ma boutique de bouche est proche de la place du Marché, à La Varenne : que dois-je prouver en cas de contrôle ?', a: 'Que vous maîtrisez le risque nuisibles : le règlement européen 852/2004 en fait une obligation pour toute entreprise alimentaire. Concrètement, nous posons des postes numérotés en réserve et en cuisine, notons chaque relevé dans un registre et vous remettons une attestation, en passant hors des heures de vente.' },
    { q: 'Mon logement est dans une maison ancienne du Vieux Saint-Maur : est-il plus exposé ?', a: 'Ce n’est pas le quartier qui compte, mais l’état du bâti. Dans une construction ancienne, joints de pierre creusés, soupiraux ouverts, planchers sur solives et conduits désaffectés forment des passages invisibles. Nous les traquons de la cave aux combles, lampe en main, avant de les sceller au mortier ou au métal.' },
    { q: 'Les souris envahissent les caves de ma résidence, vers la gare Saint-Maur-Créteil : qui prévenir ?', a: 'Le gestionnaire de l’immeuble, syndic ou bailleur, avec un courrier et des photos : caves, local poubelles et gaines sont des parties communes. Chez vous, mettez les provisions dans du verre ou du métal. Sans traitement du sous-sol, d’autres souris reprendront le même chemin.' },
    { q: 'Mon abri de jardin et mon composteur attirent-ils les souris vers la maison ?', a: 'Ils leur offrent gîte et couvert à quelques mètres de la façade. Surélevez ce qui est stocké dans l’abri, enfermez terreau et graines dans des bidons, éloignez le composteur des murs et rentrez les gamelles le soir.' },
    { q: 'Les squares et les places plantées de Saint-Maur favorisent-ils les souris dans les immeubles voisins ?', a: 'Non, mais restes de pique-nique et corbeilles qui débordent nourrissent les rongeurs déjà logés dans les bâtiments proches. Pour la voie publique ou un square, le signalement va à la mairie ; pour votre immeuble, au syndic ou au bailleur.' },
    { q: 'Puis-je relâcher une souris prise vivante sur les bords de Marne ?', a: 'Abstenez-vous : lâchée à moins de 800 mètres environ, une souris peut revenir, selon l’université de Californie, et la presqu’île compte 6 803 habitants au km² (Insee). Un piège vivant ne sert à rien si les entrées ne sont pas fermées aussitôt après.' },
    { q: 'Intervenez-vous dans un lycée, un gymnase ou une salle de spectacle de la ville ?', a: 'Oui. Saint-Maur compte plusieurs lycées, des équipements sportifs et des salles comme le théâtre ou le cinéma d’Adamville. Le traitement a lieu hors des heures de cours ou de séance, avec des postes fermés à clé et un plan de pose.' },
    { q: 'Comment savoir si ce sont des crottes de souris ou de rat ?', a: 'Une crotte de souris fait 3 à 6 mm, comme un grain de riz foncé, et se trouve en chapelet le long des murs ; chaque animal en produit de 50 à 75 en 24 heures (université du Nebraska). Celles du rat sont nettement plus grosses. Photographiez-les à côté d’une pièce, puis transmettez-nous le cliché.' },
    { q: 'J’entends gratter dans le plafond au moment de me coucher : est-ce une souris ?', a: 'C’est probable : l’université du Nebraska compte jusqu’à 40 sorties quotidiennes, concentrées au crépuscule et aux premières lueurs. Le nid peut se trouver dans l’isolant des combles ou d’un doublage. Nous repérons les sorties pour y placer les pièges ([des souris dans les cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Que faire pour désinfecter un sous-sol ou un placard sali par des souris ?', a: 'Ouvrez en grand une demi-heure, enfilez des gants, puis vaporisez de l’eau de Javel diluée à une part pour neuf parts d’eau. Cinq minutes de pose, un essuyage au papier, et tout part dans un sac noué. Les centres américains de contrôle des maladies proscrivent balai et aspirateur à sec ([leptospirose : se protéger](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Ultrasons, paille de fer, granulés achetés en magasin : pourquoi cela ne suffit-il pas ?', a: 'L’université de Californie juge les ultrasons très peu utiles ([notre article](/blog/ultrasons-anti-rongeurs-efficaces)) ; la paille de fer rouille et se troue ; des granulés semés dans un placard exposent enfants et animaux sans fermer l’entrée. Se débarrasser des souris passe par le nid, la capture et le rebouchage.' },
    { q: 'En combien de temps une maison est-elle débarrassée de ses souris ?', a: 'Cela dépend du nombre d’animaux et des entrées. Les pièges agissent dès les premières nuits ; l’appât des postes demande plusieurs jours (université de Californie). La visite de contrôle confirme l’arrêt des captures et des consommations, et un second passage a lieu si besoin. Pour un piège témoin ensuite : [où placer un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Intervenez-vous aussi dans les communes qui touchent Saint-Maur ?', a: 'Oui : [Sucy-en-Brie](/souris/sucy-en-brie), [Créteil](/souris/creteil), [Chennevières-sur-Marne](/souris/chennevieres-sur-marne), [Maisons-Alfort](/souris/maisons-alfort) et [Champigny-sur-Marne](/souris/champigny-sur-marne) sont limitrophes, et nous couvrons tout le [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Les souris sont revenues : que prévoit la garantie, et comment demander un devis ?', a: 'Pendant **un an**, si une souris réapparaît dans les lieux traités, nous revenons constater, trouver l’accès resté libre et traiter de nouveau. Pour un devis, gratuit et sans engagement : **07 68 07 72 19**, ou une photo par WhatsApp. Véhicule sans marquage possible sur simple demande.' },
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
      titre: 'Souris à Saint-Maur-des-Fossés (94100 et 94210) : 7 repères avant d’appeler',
      points: [
        '**Appartement : dès 120 € TTC**, à Saint-Maur comme à La Varenne ; maison, commerce et parties communes sur devis gratuit ([tarifs](/tarifs/deratisation)).',
        '**Le nid est proche** : rarement à plus de 9 m de l’endroit où vous avez vu l’animal.',
        '**Dans une maison**, sous-sol, garage, vide sanitaire et abri de jardin passent en premier.',
        '**Dans un immeuble**, caves, gaines et local poubelles relèvent du syndic ou du bailleur.',
        '**6 mm d’ouverture** suffisent : chaque accès repéré est condamné après les captures.',
        '**Pièges, plaques, postes verrouillés**, ou multicapture Ekomille quand on refuse le raticide.',
        '**Tous les jours**, soirées et dimanches compris : techniciens Certibiocide, traitement garanti un an, attestation remise.',
      ],
    },
    barometre: 'Poids, portées, crottes, rayon d’action : nos données sur la souris viennent des universités de Californie et du Nebraska et de Santé publique France ; celles sur la commune, de l’Insee et de Wikipédia. Le détail de nos méthodes : [notre page service souris](/services/souris).',
    interventionNote: 'Raconté sur notre blog : [les souris d’un logement en location courte durée à Saint-Maur](/blog/souris-airbnb-saint-maur-des-fosses). Pour comprendre leurs voies d’accès : [par où passent les souris](/blog/souris-par-ou-entrent-elles).',
    methodes: {
      titre: 'Pièges, postes, Ekomille : comment nous traitons les souris à Saint-Maur-des-Fossés',
      intro: 'Un sous-sol de pavillon, une réserve de commerce et des combles sous l’ardoise n’appellent pas le même traitement. Notre dératiseur choisit selon le lieu et ceux qui l’occupent.',
      items: [
        { t: 'Pièges mécaniques ou connectés', x: 'Toujours en paire, jamais à plus de 3 mètres l’un de l’autre sur un trajet. Les modèles connectés préviennent à chaque prise : pratique pour une maison peu occupée ou un local fermé le week-end.' },
        { t: 'Plaques engluées', x: 'Couchées au ras de la paroi, sur le chemin que suit la souris, et vérifiées à chaque passage. Nous ne les posons jamais là où un enfant ou un chat pourrait les toucher.' },
        { t: 'Postes d’appâtage sous clé', x: 'Un boîtier verrouillé, garni d’un biocide professionnel par un technicien **Certibiocide**. Effet en quelques jours : la bonne réponse pour un grand sous-sol ou des caves d’immeuble.' },
        { t: 'Le multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) attrape sans produit : à retenir pour un potager, une maison avec chiens et chats ou une école.' },
        { t: 'La fermeture des entrées', x: 'Métal que la souris ne peut ronger ou mortier, comme le recommande l’université du Nebraska : la condition d’un résultat qui dure.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Saint-Maur-des-Fossés : six raisons de faire appel à nous',
      items: [
        { t: 'Le tarif avant de venir', x: 'Annoncé dès votre photo ou votre appel : 120 € TTC minimum en appartement, devis offert ailleurs.' },
        { t: 'Un vrai diagnostic', x: 'Nid, trajets, nourriture disponible : le dispositif découle de ce que nous trouvons.' },
        { t: 'Des techniciens Certibiocide', x: 'La certification sans laquelle on ne peut employer de biocides professionnels.' },
        { t: 'Des entrées fermées', x: 'Soupiraux, seuils, gaines : rebouchés après les captures, pour couper la route aux suivantes.' },
        { t: 'Un document qui sert', x: 'Une attestation lisible par un syndic, un bailleur, un assureur ou un inspecteur.' },
        { t: 'Une base proche', x: 'Une base à Saint-Maurice, une équipe disponible tous les jours, même en urgence, et une voiture banalisée si vous le souhaitez.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Saint-Maur : quoi faire, quoi éviter',
      faire: [
        'Transvaser farine, céréales, riz et croquettes dans du **verre** ou du **métal**.',
        'Fermer la **poubelle** et la sortir le soir, surtout en cuisine.',
        'Prendre en photo quelques **crottes** à côté d’une pièce.',
        'Noter les **heures** et les **pièces** où vous entendez ou voyez la souris.',
        'Libérer l’accès au **sous-sol**, au garage, au placard de chaudière et sous l’évier.',
      ],
      eviter: [
        'Balayer ou aspirer des crottes **non désinfectées**.',
        'Reboucher les trous **avant** l’inspection : il nous faut voir le trajet.',
        'Disperser des **granulés** dans les placards ou au sous-sol.',
        'Remplir la **gamelle** de l’animal pour toute la nuit.',
        'Miser sur un boîtier à **ultrasons**.',
      ],
      note: 'Une souris dans la cuisine ce soir ? Nos conseils immédiats : [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Saint-Maur-des-Fossés, trois éléments fixent le prix : la nature du lieu (appartement, maison avec sous-sol, commerce, parties communes), le nombre de pièces touchées et les accès à refermer. En appartement, le traitement démarre à 120 € TTC ; ailleurs, le devis est gratuit.',
    garantie: {
      titre: 'Une souris de retour à Saint-Maur ? Notre garantie d’un an',
      paras: [
        'Une souris qui revient a en général trouvé une entrée restée libre : passage derrière un meuble encastré, grille de vide sanitaire chez le voisin, gaine commune dans l’immeuble.',
        'Pendant **un an**, nous revenons constater, chercher cet accès et traiter les lieux prévus au devis. Quand l’origine est chez un voisin ou dans la copropriété, notre compte rendu écrit appuie votre demande auprès d’eux.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles et copropriétés de Saint-Maur : un suivi contre les souris',
      intro: 'Chez un professionnel, une souris signifie des denrées perdues, des câbles abîmés et un risque lors d’un contrôle. La fréquence des visites suit votre activité.',
      items: [
        { t: 'Restaurants, boulangeries, traiteurs', x: 'Postes numérotés, registre, attestation et visites hors service, conformes au règlement 852/2004.' },
        { t: 'Établissements scolaires et sportifs', x: 'Interventions hors des heures de cours, dispositif sous clé et plan de pose remis à la direction.' },
        { t: 'Syndics et gestionnaires', x: 'Traitement des sous-sols, boxes et locaux à ordures d’un seul tenant, avec un rapport zone par zone.' },
        { t: 'Loueurs en courte durée', x: 'Intervention entre deux séjours, pièges discrets et attestation à conserver.' },
      ],
    },
    prevention: {
      titre: 'Garder sa maison de Saint-Maur à l’abri des souris, après le traitement',
      items: [
        { t: 'Le pied des façades', x: 'Une fois par saison, faites le tour de la maison : soupiraux, grilles, seuils, joints. Toute ouverture de 6 mm ou plus se referme.' },
        { t: 'Le jardin', x: 'Composteur éloigné des murs, graines pour oiseaux sur un plateau loin de la façade, tas de bois surélevé.' },
        { t: 'Le sous-sol', x: 'Des rayonnages et des caisses à couvercle, rien qui reste posé à même le sol.' },
        { t: 'La cuisine', x: 'Contenants hermétiques, miettes ramassées, poubelle fermée chaque soir.' },
        { t: 'La sentinelle', x: 'Un piège laissé à demeure derrière le réfrigérateur ou au sous-sol révèle tout retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Saint-Maur-des-Fossés (94100) : un exterminateur tous les jours de la semaine',
      paras: [
        'Un nourrisson qui dort dans la pièce où court la souris, une réserve de restaurant souillée à l’approche d’une inspection, des fils attaqués derrière le tableau électrique : nous traitons ces cas comme des **urgences**, soirées et week-ends inclus, à La Varenne comme au Vieux Saint-Maur.',
        'Un appel au **07 68 07 72 19** ou une image sur WhatsApp, et vous avez un prix et un horaire. Le technicien arrive équipé pour piéger, sécuriser et reboucher : l’élimination des souris commence dès sa première visite.',
      ],
    },
    mairieNote: 'À Saint-Maur-des-Fossés, le premier interlocuteur pour des souris en immeuble reste le syndic ou le bailleur. La mairie, compétente en hygiène et salubrité, peut être alertée pour des rongeurs sur la voie publique, dans un square ou sur une parcelle laissée à l’abandon.',
  },
}
export default fiche
