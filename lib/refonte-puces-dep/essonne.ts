// Puces dans l’Essonne (91) : page département écrite le 24/12/2026. Fil conducteur : trois profils de foyers (le petit logement loué, la famille
// en appartement, la maison avec des animaux qui sortent) et ce que chacun change dans le traitement, de la petite couronne aux villages.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et dix villes), dossier maquettes/outils/derat-blocs/dossiers/essonne.txt
// (régions agricoles, cours d’eau, départements limitrophes). L’Insee mesure des logements et des ménages, jamais des puces ni des animaux.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('91', 'Essonne')
const COMMUNES = { label: 'Insee, dossiers complets des dix villes de l’Essonne comparées ici : types de logements, pièces, emménagements, statut d’occupation (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_91 = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 194 communes de l’Essonne', url: 'https://geo.api.gouv.fr/departements/91/communes?fields=nom,code,population' }
const WIKI_91 = wiki('Essonne (département)', 'régions agricoles, cours d’eau, départements limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Une étudiante du plateau de Saclay, une famille d’Évry-Courcouronnes au quatrième étage, un couple de retraités et ses deux chats près d’Étampes : tous trois ont des puces, aucun n’a besoin du même traitement. Dans l’Essonne, dites-nous à quel foyer vous ressemblez, nous saurons par où commencer.',
  societe: {
    titre: 'Société de désinsectisation dans l’Essonne (91) : adapter le traitement des puces au foyer, pas à la carte',
    paras: [
      'L’Essonne tient dans un même département des immeubles proches de la petite couronne et des villages posés au milieu des cultures. Ses **194 communes** réunissent 1 338 485 habitants et 600 822 logements, dont **54,3 %** d’appartements et **44,4 %** de maisons (Insee, 2023). Notre **société de désinsectisation** y rencontre donc deux terrains presque à parts égales : celui où l’animal vit entre quatre murs, et celui où il rentre du jardin.',
      'Un insecte, pourtant, relie ces mondes. La puce du chat pond environ **25 œufs par jour** dans le pelage de son hôte ; ils tombent là où il dort, saute, attend sa gamelle. Les œufs, les larves et les cocons composent l’essentiel d’une infestation, loin des regards. Le vétérinaire s’occupe de l’animal, nous des sols et des textiles. L’un sans l’autre, le problème revient par la porte restée ouverte.',
      'Nous partons de **Saint-Maurice**, dans le Val-de-Marne, qui borde l’Essonne au nord. Le technicien est titulaire du **Certibiocide** et peut venir en semaine, le soir ou le week-end. Des grattements dans les cloisons en plus des piqûres ? Lisez aussi [souris dans l’Essonne](/souris/essonne). Des traces sur le matelas ? Voyez les [punaises de lit](/punaises-de-lit/essonne). Le reste de nos prestations se trouve sur la page [nuisibles dans le 91](/zones/essonne).',
    ],
  },
  chiffres: [
    { valeur: '64,1 %', texte: 'des ménages de l’Essonne comptent une famille : couple avec ou sans enfant, parent seul. À plusieurs, on se répartit la préparation du traitement ; encore faut-il que chacun sache quoi faire.', source: INSEE },
    { valeur: '18,9 % / 3,3 %', texte: 'des résidences principales n’ont qu’une pièce : 18,9 % à Palaiseau, 3,3 % à Ris-Orangis. Entre les deux villes, ni la surface à vider ni le nombre de personnes à prévenir ne se ressemblent.', source: COMMUNES },
    { valeur: '180 900', texte: 'résidences principales du département ont cinq pièces ou davantage, près d’une sur trois. Le premier travail consiste alors à savoir où l’animal va réellement.', source: INSEE },
    { valeur: '12 à 174 jours', texte: 'c’est la durée du cycle de la puce du chat, selon la chaleur et l’humidité. Elle explique pourquoi une maison peut paraître tranquille puis se réveiller.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces dans l’Essonne : sept secteurs, des gares du nord aux villages de la Beauce',
    intro: 'Chaque secteur est présenté par le profil de foyer que ses logements évoquent en premier. Bien sûr, on trouve des pavillons à Massy et des studios en vallée de l’Orge. Cherchez votre commune, puis vérifiez que la description correspond à votre façon de vivre ; sinon, empruntez les conseils du secteur voisin.',
    zones: [
      {
        nom: 'Massy et Palaiseau : valises, colocations et chambres louées',
        texte: 'Au nord-ouest, le petit logement pèse plus lourd qu’ailleurs dans le département : **18,9 %** de résidences principales d’une pièce à Palaiseau, 11,7 % à Massy, contre 7,0 % pour l’ensemble de l’Essonne. Les arrivées de moins de deux ans y dépassent aussi la moyenne. Deux pages se partagent le sujet : [puces à Massy](/puces/massy) pour les départs, les retours et les logements restés fermés, [puces à Palaiseau](/puces/palaiseau) pour les colocations, les meublés et la façon de prévenir tout le monde. Un étudiant d’Orsay ou de Gif-sur-Yvette y trouvera les mêmes réponses.',
        photo: photoVille('massy', 'bievre.jpg', 'Le bras canalisé de la Bièvre longé par un chemin de gravier et des pelouses à Massy', 'La **Bièvre** à Massy et son chemin de promenade. Même un locataire de studio peut croiser un chien porteur de puces : le point commun, c’est l’animal.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:BievreMassy.JPG'),
      },
      {
        nom: 'Évry-Courcouronnes et Ris-Orangis : la vie de famille en étage',
        texte: 'Ces deux voisines ont une base commune, l’appartement : 83,2 % des logements à Évry-Courcouronnes, 73,1 % à Ris-Orangis. Leurs foyers diffèrent davantage. À Ris-Orangis, un tiers des ménages (33,3 %) est formé d’un couple avec enfants. Pour choisir la bonne méthode d’après votre moquette, votre lino ou votre parquet, ouvrez [puces à Évry-Courcouronnes](/puces/evry-courcouronnes). Pour comprendre pourquoi un geste agit sur l’œuf et pas sur le cocon, lisez [puces à Ris-Orangis](/puces/ris-orangis). Ensemble, elles couvrent le **traitement** d’un logement en immeuble.',
        photo: photoVille('evry-courcouronnes', 'bords-seine.jpg', 'Le parc des bords de Seine à Évry-Courcouronnes, pelouses et arbres au bord du fleuve', 'Le **parc des bords de Seine** à Évry-Courcouronnes. Un chien d’appartement a lui aussi ses buissons ; le tapis du salon reçoit ce qu’il en rapporte.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:EvryParcBordSeine.JPG'),
      },
      {
        nom: 'Corbeil-Essonnes : l’arrivée récente et l’hôte invisible',
        texte: 'La rivière qui donne son nom au département y rejoint la Seine. Côté logement, le mouvement domine : 60,7 % des ménages sont locataires, **14,2 %** sont arrivés depuis moins de deux ans et 2 562 logements étaient vacants en 2023. Quand on se gratte dans un appartement où l’on n’a jamais eu d’animal, la recherche porte sur ce qui a précédé : un occupant, une souris, un chat passé par la cour. C’est tout l’objet de la page [puces à Corbeil-Essonnes](/puces/corbeil-essonnes), utile bien au-delà de la ville à quiconque répète qu’il n’a pas de bête chez lui.',
        photo: photoVille('corbeil-essonnes', 'bras-chantemerle.jpg', 'Bras secondaire de l’Essonne entre deux murets de pierre, sous de grands arbres, dans le parc de Chantemerle à Corbeil-Essonnes', 'Un bras de l’**Essonne** dans le parc de Chantemerle, à Corbeil-Essonnes. L’eau n’amène pas les puces ; un animal qui se faufile entre deux jardins, peut-être.', 'Poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_-_2020-08-26_-_IMG_1066.jpg'),
      },
      {
        nom: 'Athis-Mons et Viry-Châtillon : entre plateau, coteau et rivière',
        texte: 'L’Orge atteint la Seine dans ces deux communes, où maisons et immeubles se mêlent : 29,6 % de maisons à Athis-Mons, 29,2 % à Viry-Châtillon. Selon l’adresse, on cherche des puces dans un trois-pièces ou sur quatre niveaux. La page [puces à Athis-Mons](/puces/athis-mons) parcourt un pavillon du garage au grenier. La page [puces à Viry-Châtillon](/puces/viry-chatillon) intervient plus tôt, quand on ignore encore si l’on a affaire à une puce, à une punaise ou à un moustique. Dans le doute, commencez par cette dernière : une erreur sur l’insecte rend tout le reste inutile.',
        photo: photoVille('viry-chatillon', 'allee-lilas.jpg', 'Petite rue en courbe bordée d’une haie de thuyas et de pavillons aux toits de tuiles, à Viry-Châtillon', 'L’**allée des Lilas** à Viry-Châtillon, sa haie et ses toits de tuiles. Au pied d’une haie épaisse, l’ombre convient mieux aux jeunes puces qu’une pelouse en plein soleil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Allée_Lilas_-_Viry-Châtillon_(FR91)_-_2024-04-20_-_1.jpg'),
      },
      {
        nom: 'Savigny-sur-Orge et Sainte-Geneviève-des-Bois : la maison où l’on reste',
        texte: 'Parmi les dix villes comparées, ce sont celles où la maison compte le plus : **50,0 %** des logements à Savigny-sur-Orge, 48,1 % à Sainte-Geneviève-des-Bois. Plus d’un ménage sur deux y vit depuis dix ans ou plus. Les enfants, les animaux et les habitudes y prennent de la place. La page [puces à Savigny-sur-Orge](/puces/savigny-sur-orge) répartit les tâches d’une famille qui a plusieurs animaux ; [puces à Sainte-Geneviève-des-Bois](/puces/sainte-genevieve-des-bois) s’adresse aux personnes âgées et à ceux qui les épaulent. Deux âges de la vie, une même maison à parcourir.',
        photo: photoVille('sainte-genevieve-des-bois', 'avenue-pitard.jpg', 'Avenue bordée de platanes le long d’un mur de pierre couvert de lierre, à Sainte-Geneviève-des-Bois', 'L’**avenue Georges-Pitard** à Sainte-Geneviève-des-Bois. Un mur couvert de lierre n’arrête pas un chat : demandez-vous chez qui le vôtre passe ses après-midi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Georges_Pitard_-_Sainte-Geneviève-des-Bois_(FR91)_-_2026-08-07_-_1.jpg'),
      },
      {
        nom: 'Vigneux-sur-Seine, Draveil et la rive droite : le fleuve d’un côté, Sénart de l’autre',
        texte: 'À Vigneux-sur-Seine, appartements (55,2 %) et maisons (42,6 %) s’équilibrent presque, et **35,5 %** des ménages sont des couples avec enfants, la part la plus élevée de nos dix villes. Un chien y a le choix entre les berges et la forêt de Sénart toute proche. La page [puces à Vigneux-sur-Seine](/puces/vigneux-sur-seine) suit l’année, du lac Montalbot en été aux péniches habitées en hiver. Vers **Draveil**, **Montgeron**, **Yerres** ou **Brunoy**, posez-vous la même question au retour de promenade : l’animal est-il brossé dehors, ou directement sur le tapis de l’entrée ?',
        photo: photoVille('vigneux-sur-seine', 'cedre-gros-buisson.jpg', 'Grand cèdre bleu au feuillage argenté et aux branches basses sur une pelouse du parc du Gros-Buisson, à Vigneux-sur-Seine', 'Le grand cèdre du **parc du Gros-Buisson**, à Vigneux-sur-Seine. L’ombre épaisse plaît au chien qui se couche ; son pelage se contrôle avant de remonter en voiture.', 'Florent Pécassou', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cèdre_bleu_du_parc_du_Gros_Buisson_(Vigneux-sur-Seine).JPG'),
      },
      {
        nom: 'Hurepoix, Beauce et Gâtinais : villages, longères et chats qui rentrent quand ils veulent',
        texte: 'Au sud d’**Arpajon**, vers **Dourdan**, **Étampes** ou **La Ferté-Alais**, le Hurepoix laisse place aux plaines de la Beauce et, au sud-est, au Gâtinais (Wikipédia). L’animal peut y avoir plusieurs adresses : la cuisine, la grange, la chaise du voisin. Un traitement réduit au salon manquerait sa cible si le panier d’hiver se trouve dans la buanderie. Nous demandons donc la liste des bâtiments où il entre et de ceux où des rongeurs ont été vus. Les maisons sont chiffrées sur devis gratuit, à partir de photos et d’une description des lieux.',
        photo: photoVille('savigny-sur-orge', 'allee-voie-verte.jpg', 'Une voie verte en pente à Savigny-sur-Orge, bordée d’une haie dense et d’une prairie d’herbes hautes', 'Une voie verte de **Savigny-sur-Orge**, haie d’un côté, herbes hautes de l’autre. En ville comme au village, un chien qui a longé un tel chemin mérite un coup de peigne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Verte_-_Savigny-sur-Orge_%28FR91%29_-_2024-04-17_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Studio, appartement ou pavillon : quatre signes de puces et l’endroit où les chercher dans l’Essonne',
    intro: 'Le même insecte se dévoile à un endroit différent selon la maison. Voici, pour chaque stade, le coin à éclairer en premier chez un locataire, chez une famille en étage et chez les propriétaires d’un jardin.',
    items: [
      {
        nom: 'La puce adulte : près du tapis, de la couette ou de la porte du jardin',
        texte: 'Brun foncé, longue de **1 à 3 mm**, comprimée latéralement, elle se déplace en sautant : jusqu’à 33 cm de long. Chez un étudiant, elle se montre au pied du lit ; dans une famille, sur le tapis de jeu ; dans un pavillon, à l’endroit où le chien s’ébroue en rentrant. Posez une assiette blanche au sol et tapotez le textile voisin : un point qui bondit suffit à lancer l’enquête.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** vue de profil. Ce corps mince lui permet de filer entre les poils d’un chien rentré de promenade.' },
      },
      {
        nom: 'La larve : dans l’épaisseur, jamais en pleine lumière',
        texte: 'Fine, pâle, sans pattes, elle s’enfonce dans ce qui la protège : moquette de chambre, joint de carrelage ébréché, sable au fond d’une niche. L’air sec et le soleil lui sont défavorables, l’ombre humide lui convient. Dehors, une pelouse dégagée l’accueille donc mal ; le dessous d’une terrasse en bois, mieux. À l’intérieur, soulevez plutôt que de gratter, puis refermez et prenez une photo.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** grossie : dans une maison avec jardin, regardez le couchage de la véranda autant que celui du salon.' },
      },
      {
        nom: 'Le cocon : ce qui résiste dans la pièce où l’on ne va plus',
        texte: 'Chambre d’un enfant parti faire ses études, sous-sol aménagé, studio libéré en juin : le cocon s’accommode très bien du silence. Il représente environ un dixième d’une population de puces, mais c’est lui qui fait durer le désagrément, parce que l’adulte formé attend chaleur et vibrations pour sortir. Rouvrir la pièce, y marcher et l’aspirer font partie du traitement.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces du chat** au bas d’un mur : dans une grande maison, la pièce oubliée se vérifie elle aussi.' },
      },
      {
        nom: 'Les boutons : qui se fait piquer, et à quel moment ?',
        texte: 'La puce vise d’ordinaire le bas des jambes. Interrogez toute la maisonnée : un seul enfant piqué oriente vers sa chambre, tout le monde vers une pièce commune, le jardinier de la famille vers la cabane où le chat s’abrite. Le bouton seul ne suffit pas à nommer l’insecte ([les différences en détail](/blog/piqures-punaise-puce-ou-moustique-difference)). Fièvre, gonflement ou inquiétude : consultez un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** groupées. Notez qui les porte et où cette personne s’assoit : la réponse désigne parfois la pièce.' },
      },
    ],
  },
  local: {
    titre: 'Trois profils de foyers dans l’Essonne, trois façons de conduire un traitement contre les puces',
    paras: [
      '**Profil 1 : le petit logement loué.** On le trouve près des gares et des campus du nord-ouest, mais aussi dans chaque centre-ville. Le département compte **38 398** résidences principales d’une seule pièce. La surface est courte à traiter ; le vrai sujet, ce sont les personnes. Propriétaire, colocataire, parents chez qui part le linge, prochain occupant : chacun peut transporter ou recevoir des puces. Ici, nous passons plus de temps sur l’historique que sur la visite, et la réussite dépend de la régularité avec laquelle quelqu’un passera l’aspirateur ensuite.',
      '**Profil 2 : la famille en appartement.** Trois ou quatre pièces, des jouets au sol, un chat sur le lit superposé. Les logements de trois et quatre pièces représentent à eux seuls **46,3 %** des résidences principales de l’Essonne. Le traitement porte sur l’ensemble du logement, mais la préparation se gagne pièce par pièce : ramasser, laver, aspirer, fermer les sacs. Donnez une tâche à chacun, même aux plus jeunes. Prévenez aussi la nourrice ou les grands-parents si l’animal y séjourne, sinon la prochaine puce peut venir de chez eux.',
      '**Profil 3 : la maison et ses animaux qui sortent.** Un chien au jardin, un chat qui part à l’aube, un garage, un étage, une véranda. La surface à regarder s’étend, celle à traiter pas forcément. Nous demandons où l’animal dort en janvier et où il dort en juillet : ce ne sont pas toujours les mêmes endroits. La protection par le vétérinaire prend ici une importance particulière, puisque l’occasion d’une nouvelle rencontre se présente à chaque sortie. Le meilleur nettoyage intérieur ne compense pas un antiparasitaire oublié.',
      '**Et quand les profils se croisent ?** C’est le cas le plus intéressant, et il n’a rien de rare. Une étudiante de Palaiseau rentre le vendredi chez ses parents à Étampes ; le chien de la maison saute sur son sac ; le dimanche soir, le sac se pose sur le lit du studio. Deux foyers, un trajet, une seule infestation. Avant de chercher un coupable, dressez la liste des lieux où l’animal, le linge et les valises passent la nuit. L’adresse touchée reçoit un **traitement** ; l’autre se contrôle, chaussettes claires aux pieds, avant de conclure.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces dans l’Essonne (91) : quatre temps, et ce que votre profil y change',
    etapes: [
      { t: 'L’appel : qui habite là, à deux ou à quatre pattes', x: 'Au **07 68 07 72 19** ou sur WhatsApp, décrivez le foyer, le type de logement et la commune. Un appartement se traite **dès 120 € TTC**. Une maison ou un local professionnel fait l’objet d’un devis gratuit, établi avec vos photos : pièces de vie, couchages, garage ou cave si l’animal y accède.' },
      { t: 'L’inspection : courte en studio, itinérante en pavillon', x: 'Le technicien contrôle paniers, tapis, plinthes, fentes de parquet et canapés. Dans une maison, il suit les habitudes de l’animal d’un niveau à l’autre et regarde caves et combles lorsque des rongeurs ou un chat peuvent s’y tenir.' },
      { t: 'L’application : les sols d’abord, les textiles ensuite', x: 'Nous appliquons un insecticide professionnel qui contient un régulateur de croissance, pour agir aussi sur les jeunes stades. Un canapé ou un matelas peut recevoir de la vapeur sèche. Les animaux sont tenus à l’écart et l’aquarium protégé, selon les consignes données avant le rendez-vous.' },
      { t: 'Les deux semaines suivantes : votre part du travail', x: 'Les cocons s’ouvrent encore pendant une quinzaine de jours. L’aspirateur passe quotidiennement ou un jour sur deux, d’abord là où l’animal se couche. Si l’activité ne faiblit pas, nous en reparlons et un second passage peut être organisé si besoin. Une **attestation** est disponible pour un bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces dans l’Essonne (91) : cinq situations types, du campus au corps de ferme',
    cas: [
      { t: 'Situation type : le studio repris en septembre', x: 'Une étudiante est piquée le soir même de son installation. Elle n’a pas d’animal, le locataire précédent avait un chat. Elle écrit au propriétaire, nous envoie une photo de la moquette et garde ses vêtements dans la salle de bains. La chambre est traitée en entier, meubles déplacés un à un.' },
      { t: 'Situation type : le chat gardé pendant les vacances', x: 'Une famille d’Évry-Courcouronnes accueille trois semaines le chat d’une tante. Il repart, les puces restent. Puisque l’appartement n’a plus d’hôte à quatre pattes, elles se tournent vers les enfants. Deux appels s’imposent : l’un à la tante, pour le vétérinaire, l’autre à nous.' },
      { t: 'Situation type : la véranda du labrador', x: 'Le salon est impeccable, le chien n’y entre pas. Mais tout le monde traverse la véranda où il dort pour aller au jardin. Le foyer est là, sur un vieux tapis, et les chaussettes font la navette. Le traitement commence donc par la pièce que personne n’avait pensé à mentionner.' },
      { t: 'Situation type : la maison achetée avec son passé', x: 'Vide depuis le printemps, elle est visitée sans problème. Le jour du déménagement, les pas et le chauffage réveillent les cocons. Les acheteurs suspendent l’installation des tapis, font traiter les sols nus, puis meublent. Un logement dégagé est plus facile à inspecter qu’un salon rempli de cartons.' },
      { t: 'Situation type : la longère et les chats du village', x: 'Trois chats entrent, un seul appartient à la maison. Une couverture a été laissée pour eux dans l’ancienne étable. On lave ou on jette ce couchage, on traite les pièces habitées, et l’on demande à la mairie quoi faire pour les animaux sans maître. Le chat de la maison, lui, voit le vétérinaire.' },
    ],
  },
  quiPaie: {
    titre: 'Puces en location, en copropriété ou en maison : qui décide du traitement dans l’Essonne ?',
    paras: [
      'Dans une maison occupée par ses propriétaires, la question se règle vite : ils décident et ils paient. C’est un cas courant ici, puisque **57,3 %** des ménages du département possèdent leur résidence principale. Un achat récent soulève une autre interrogation, celle de l’état du bien au moment de la vente. Conservez les photos et les dates, puis demandez conseil au notaire ou à l’**ADIL** avant d’engager une réclamation.',
      'Pour les **41,0 %** de ménages locataires, le texte de référence est l’article 6 de la loi du 6 juillet 1989 : le bailleur remet un logement décent, sans infestation de nuisibles ni de parasites. Encore faut-il savoir quand le problème a commencé. Un mot envoyé dès les premières piqûres, avec la date d’entrée dans les lieux et la mention d’un animal éventuel, clarifie la discussion pour les deux parties.',
      'En immeuble, un chat installé dans un local commun ou des rongeurs à la cave concernent le **syndic** ou le bailleur du bâtiment. La désinsectisation des parties communes figure parmi les charges récupérables, selon service-public.fr. Le trois-pièces de la famille du dessus, lui, reste une affaire privée. Des exemples pour préparer votre courrier : [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Dans quelles communes de l’Essonne traitez-vous les puces ?', a: 'Dans tout le département, soit 194 communes, des villes du nord aux villages de la Beauce et du Gâtinais. Indiquez le nom exact de la commune et l’adresse dès le premier message, car certains hameaux sont à l’écart du bourg. Le créneau proposé dépend du planning, y compris le soir et le week-end.' },
    { q: 'J’habite Draveil, Brétigny-sur-Orge ou Les Ulis : quelle page de ville lire ?', a: 'Choisissez selon votre foyer plutôt que selon la distance. Plusieurs animaux à la maison : [Savigny-sur-Orge](/puces/savigny-sur-orge). Un pavillon à étages : [Athis-Mons](/puces/athis-mons). Une location récente ou une colocation : [Palaiseau](/puces/palaiseau). Aucun animal : [Corbeil-Essonnes](/puces/corbeil-essonnes). Les méthodes décrites s’appliquent dans tout le 91.' },
    { q: 'Le traitement d’une maison coûte-t-il le même prix que celui d’un appartement ?', a: 'Non, une maison se chiffre sur devis, alors qu’un appartement se traite **dès 120 € TTC**. Le devis est gratuit et tient compte des niveaux concernés, des textiles et des annexes où l’animal dort. Un pavillon dont seul le rez-de-chaussée est en cause ne se présente pas comme une maison entièrement moquettée.' },
    { q: 'Faut-il aussi traiter le jardin quand un chien ramène des puces ?', a: 'Pas systématiquement : l’urgence se situe dans la maison et sur l’animal. Dehors, les jeunes puces supportent mal le soleil d’une pelouse dégagée ; les zones ombragées et humides leur conviennent davantage. Commencez par nettoyer la niche, laver son coussin et dégager le dessous de la terrasse. Montrez-nous ces endroits en photo.' },
    { q: 'Une promenade en forêt de Sénart ou de Dourdan suffit-elle à ramener des puces ?', a: 'C’est possible si votre chien croise un congénère porteur ou l’abri d’un animal sauvage, mais une promenade ne condamne pas la maison. Brossez-le dehors au retour, regardez la base de la queue, l’encolure et le ventre. Un antiparasitaire conseillé par le vétérinaire et renouvelé à temps reste la meilleure protection.' },
    { q: 'Dois-je enfermer mon chat à l’intérieur pendant le traitement de la maison ?', a: 'Ne l’enfermez pas dans une pièce à traiter : il doit rester à l’écart pendant l’application et jusqu’à la fin du délai indiqué par le technicien. Ensuite, demandez au vétérinaire quand il peut reprendre ses sorties. Un chat protégé, au couchage propre, peut retrouver sa vie sans ruiner votre travail.' },
    { q: 'Mon fils étudiant rapporte son linge chaque week-end : peut-il rapporter des puces ?', a: 'Oui, surtout si le sac a traîné sur la moquette d’un logement infesté ou si un animal a dormi dessus. Faites-lui fermer le sac, videz-le directement dans la machine et lavez à 60 °C ce qui le supporte. Vérifiez ensuite les deux logements, chacun avec une paire de chaussettes blanches.' },
    { q: 'Je loge en résidence étudiante sur le plateau de Saclay : qui prévenir en premier ?', a: 'Le gestionnaire de la résidence, par écrit, avec une photo et la date des premières piqûres. N’apportez ni couette ni fauteuil chez un ami en attendant. Si un animal a séjourné dans la chambre, dites-le franchement, même si le règlement l’interdit : cette information évite de chercher au mauvais endroit.' },
    { q: 'Les hérissons, les renards ou les souris peuvent-ils apporter des puces chez moi ?', a: 'Les rongeurs et les animaux sauvages peuvent en porter, oui. Un passage sous la terrasse ou un nid dans l’abri de jardin crée donc un risque, sans que chaque visite en provoque un. Ne touchez pas l’animal. Fermez les accès au vide sous plancher une fois le lieu inoccupé, et parlez-nous des [traces de rongeurs](/deratisation/essonne).' },
    { q: 'Nos chats dorment dans la grange et jamais dans la maison : sommes-nous à l’abri ?', a: 'Non, pas complètement. Vous entrez dans cette grange, vos bottes et vos vêtements en ressortent, et un chat profite un jour d’une porte entrouverte. Lavez leur couchage, faites suivre les animaux par le vétérinaire et retirez vos vêtements de travail avant de vous asseoir au salon. Si des puces apparaissent dedans, la maison doit être inspectée.' },
    { q: 'Combien de niveaux faut-il traiter dans un pavillon ?', a: 'Ceux où l’animal circule et ceux où des puces ont été vues. L’inspection le détermine, et vos indications font gagner du temps : porte toujours fermée, escalier interdit au chien, chat qui dort au grenier. Un étage sans accès et sans indice peut se limiter à un bon passage d’aspirateur.' },
    { q: 'J’achète une maison où vivait un chien : que vérifier avant d’emménager ?', a: 'Le sol des pièces où il dormait, l’envers des tapis laissés sur place, le tour des plinthes et le garage. Marchez plusieurs minutes en chaussettes claires dans la maison vide. Si une puce se montre, faites intervenir avant l’arrivée des meubles : l’accès est meilleur et vos affaires restent hors de cause.' },
    { q: 'Les puces disparaissent-elles pendant l’hiver dans une maison de campagne ?', a: 'Non, pas à l’intérieur. Le froid ralentit leur développement, et une puce formée peut rester à l’abri dans son cocon jusqu’à douze mois quand la température est fraîche. Une résidence du week-end chauffée le samedi offre un signal de réveil idéal. Aspirez dès l’arrivée, avant de sortir les couvertures des coffres.' },
    { q: 'Un fumigène posé au sous-sol peut-il régler le problème dans tout le pavillon ?', a: 'Non. L’université du Kentucky déconseille les fumigènes contre les puces. Le sous-sol n’est d’ailleurs peut-être pas concerné : agir sans savoir où dort l’animal revient à traiter au hasard. Mieux vaut une inspection, un insecticide professionnel appliqué au bon endroit et un régulateur de croissance pour les jeunes stades.' },
    { q: 'Un chat errant s’installe dans la rue : à qui s’adresser dans une petite commune ?', a: 'À la mairie, qui vous dira comment signaler un animal sans maître. Ne lui appliquez aucun produit et ne tentez pas de le capturer. Chez vous, retirez les textiles laissés dehors et fermez l’abri ou la cave après vous être assuré qu’aucun animal ne s’y trouve.' },
    { q: 'Mon enfant joue par terre avec le chien : quel est le risque avec les puces ?', a: 'Des piqûres, d’abord. Il existe aussi un ténia (Dipylidium caninum) que l’on attrape en avalant une puce ; il touche les animaux et rarement l’enfant. Lavez ses mains après le jeu, faites suivre le chien par le vétérinaire et interrogez votre médecin au moindre doute. Le tapis de jeu mérite un lavage ou un traitement.' },
    { q: 'Je loue un gîte dans le sud du département et j’accepte les animaux : que prévoir ?', a: 'Un contrôle entre deux séjours : aspirateur sur les tapis et sous les lits, plaids lavés à 60 °C, coup d’œil au bas des murs. Réservez aux chiens un couchage lavable, ils délaisseront plus facilement le canapé. À la première plainte, bloquez la location suivante et envoyez-nous des photos.' },
    { q: 'Je m’occupe de résidences à Massy, à Évry et à Viry-Châtillon : que faut-il vous envoyer ?', a: 'Pour chaque adresse, le bâtiment, l’étage, l’état d’occupation et le nom de la personne à joindre. Séparez les logements des locaux communs. Nous répondons par un devis gratuit et une attestation peut être fournie après l’intervention. Si un même animal ou un même meuble a voyagé entre deux sites, signalez-le.' },
    { q: 'Que raconter au vétérinaire quand nous préparons le traitement du logement ?', a: 'Le nombre d’animaux, leur âge, leurs maladies éventuelles, la date du dernier antiparasitaire et celle de notre venue. Citez aussi celui qui ne sort pas ou ne se gratte pas. Le vétérinaire est seul à choisir le produit et la dose ; un médicament prévu pour un chien ne se donne jamais à un chat sans son avis.' },
    { q: 'Comment juger du résultat dans une grande maison ?', a: 'Choisissez trois ou quatre endroits fixes et refaites-y le même test chaque semaine, chaussettes blanches aux pieds. Comparez les nombres, pas les impressions. Une baisse régulière est bon signe. Si des puces sont encore actives après quatre semaines, rappelez-nous avec ce relevé : un nouveau traitement peut se justifier.' },
    { q: 'Mon logement se trouve à la limite d’un autre département : qui contacter ?', a: 'Nous, au même numéro. Selon votre commune, consultez la page [Val-de-Marne](/puces/val-de-marne), [Hauts-de-Seine](/puces/hauts-de-seine), [Yvelines](/puces/yvelines) ou [Seine-et-Marne](/puces/seine-et-marne), toutes voisines de l’Essonne. Pour un studio dans la capitale, voyez [puces à Paris](/puces/paris).' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, GEO_91, WIKI_91, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces dans l’Essonne (91) : le mémo, du studio à la longère',
      points: [
        '**Petit logement loué** : prévenez le bailleur et tous ceux qui partagent les lieux.',
        '**Famille en appartement** : tout le logement se prépare, une tâche par personne.',
        '**Maison avec jardin** : listez les couchages d’été et d’hiver de chaque animal.',
        '**Prix** : dès 120 € TTC pour un appartement, devis gratuit pour une maison.',
        '**Zone** : tout le 91, sept jours sur sept, soirs et week-ends compris.',
        '**Après le passage** : aspirateur tous les jours ou un jour sur deux, pendant deux semaines.',
        '**Contact** : 07 68 07 72 19, avec la commune, le type de logement et une photo.',
      ],
    },
    barometre: 'Les parts de maisons, de studios ou de familles proviennent du recensement de 2023. Elles servent à décrire des foyers, non à mesurer une présence de puces, que personne ne relève commune par commune. Les données sur l’insecte sont issues d’organismes universitaires et d’encyclopédies, listés à la fin.',
    interventionNote: 'Pour préparer l’intervention à tête reposée, parcourez [tout savoir sur les puces](/blog/puces-tout-savoir). Le détail des étapes, valable dans toute la région, figure sur la page [traitement anti-puces](/services/puces).',
    methodes: {
      titre: 'Élimination des puces dans l’Essonne : cinq leviers à régler selon votre foyer',
      intro: 'L’équilibre change d’un profil à l’autre. Dans un studio, le ménage pèse lourd ; dans une maison, le repérage ; avec des animaux qui sortent, le vétérinaire.',
      items: [
        { t: 'Repérer avant d’appliquer', x: 'Un pavillon entier traité à l’aveugle peut laisser de côté la buanderie qui compte. Nous croisons vos réponses avec ce que montrent les paniers, les tapis et les plinthes.' },
        { t: 'Traiter les sols et les textiles', x: 'L’insecticide professionnel associé à un régulateur de croissance vise les adultes et empêche les jeunes stades d’arriver à maturité. Il est posé par un technicien certifié.' },
        { t: 'Chauffer ce qui supporte la chaleur', x: 'La vapeur sèche s’emploie sur les canapés, matelas et tapis résistants. Elle ne remplace pas le traitement du sol, elle le prolonge là où la fibre est épaisse.' },
        { t: 'Aspirer avec constance', x: 'Une moquette aspirée perd environ neuf œufs sur dix. Les larves s’accrochent davantage, d’où la nécessité de revenir. Le sac quitte la maison à chaque séance.' },
        { t: 'Protéger chaque animal', x: 'Chien de garde, chat d’intérieur, pensionnaire du week-end : tous passent par l’avis du vétérinaire. Un seul oublié peut réalimenter tout le foyer.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation quand on habite l’Essonne ?',
      items: [
        { t: 'Ville ou village, la même écoute', x: 'Nous partons de votre logement et de vos animaux. La commune ne sert qu’à organiser le déplacement.' },
        { t: 'Un interlocuteur certifié', x: 'Le technicien possède le Certibiocide, certificat exigé pour l’emploi professionnel de biocides.' },
        { t: 'Un devis lisible', x: 'Gratuit, fondé sur des photos et vos réponses, il indique ce qui sera traité. Vous l’acceptez ou non.' },
        { t: 'La recherche de la source', x: 'Animal, ancien occupant, rongeur, meuble : l’origine oriente le traitement et les gestes à garder.' },
        { t: 'Des rendez-vous hors bureau', x: 'Soirée ou week-end, pour ceux qui prennent le train tôt le matin et rentrent tard.' },
        { t: 'Une venue sans enseigne', x: 'Sur demande, le véhicule est banalisé. Dans une petite rue, ce détail a son importance.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien : la bonne préparation pour un studio, un appartement ou un pavillon',
      faire: [
        'Dessiner un **plan de la maison** avec une croix à chaque couchage d’animal.',
        'Laver à **60 °C** les housses, plaids et tapis de bain qui l’acceptent.',
        'Dégager **garage et buanderie** si le chien ou le chat y dort.',
        'Prévenir la **famille ou les amis** qui ont gardé l’animal.',
        'Noter le **nom du vétérinaire** et la date du dernier traitement antiparasitaire.',
      ],
      eviter: [
        'Déménager le **panier dans une autre pièce** pour être tranquille.',
        'Secouer les **tapis par la fenêtre** ou sur la terrasse.',
        'Répandre une **poudre du commerce** en espérant que cela suffise.',
        'Prêter une **caisse de transport** qui n’a pas été nettoyée.',
        'Reporter l’aspirateur **au samedi** parce que la maison est grande.',
      ],
      note: 'Des piqûres, mais pas d’animal ? L’article [puces à la maison sans animal](/blog/puces-maison-sans-animal) passe en revue les explications possibles, à lire avant de nous appeler.',
    },
    tarifsIntro: 'Dans l’Essonne, le traitement d’un appartement contre les puces commence à 120 € TTC. Une maison, avec ses étages et ses annexes, se chiffre sur devis, tout comme un commerce, un hôtel ou un local commun. Le devis est gratuit : quelques photos et le nombre de pièces suffisent pour le préparer.',
    garantie: {
      titre: 'Garantie d’un an contre les puces dans l’Essonne : ce qu’elle demande à chaque foyer',
      paras: [
        'Le traitement est garanti **un an**. Pour qu’il donne toute sa mesure, votre rôle ne s’arrête pas à la signature : aspirer pendant deux semaines, garder les couchages propres, respecter les dates du vétérinaire. Les premières puces aperçues ensuite sont en général des adultes tardifs, sortis de cocons déjà formés. Elles doivent se raréfier d’une semaine à l’autre.',
        'Si elles réapparaissent, appelez-nous avec trois renseignements : la pièce, la date et ce qui a changé. Dans un studio, ce sera peut-être un nouveau colocataire ; en famille, un animal gardé pour les vacances ; dans une maison, un chat du voisinage. Cette information permet de traiter la cause au lieu de répéter à l’identique la première intervention.',
      ],
    },
    pros: {
      titre: 'Résidences, hôtels, commerces et foyers de l’Essonne : gérer un signalement de puces',
      intro: 'Entre un hôtel proche d’une gare et une résidence de la vallée de l’Orge, le public n’est pas le même. La première heure, elle, se ressemble : isoler, noter, ne rien déplacer.',
      items: [
        { t: 'Hôteliers', x: 'Le département réunit 88 hôtels et 6 586 chambres (Insee, 1er janvier 2026). Mettez la chambre hors service, gardez le linge dans un sac fermé et demandez au personnel si un animal y a séjourné.' },
        { t: 'Syndics et bailleurs', x: 'Deux signalements qui se ressemblent peuvent n’avoir aucun lien. Classez-les par bâtiment et par date, puis vérifiez si un chat dort dans un local commun ou si des rongeurs ont été vus.' },
        { t: 'Restaurants, commerces, bureaux', x: 'Réserve où loge un chat, salle d’attente moquettée, tapis d’entrée : décrivez-nous ces surfaces. L’intervention peut être fixée en dehors des heures d’ouverture, y compris le week-end.' },
        { t: 'Foyers et Ehpad', x: 'Un résident peut tenir énormément à son animal. Associez-le, ainsi que sa famille et le vétérinaire, à l’organisation. Nous adaptons la préparation de la chambre avec l’équipe présente.' },
      ],
    },
    prevention: {
      titre: 'Garder un foyer essonnien sans puces : cinq réflexes, de la rentrée aux vacances',
      items: [
        { t: 'À la rentrée étudiante', x: 'Avant de dérouler un tapis dans un meublé, inspectez le sol nu et le dessous du lit. Photographiez, même si tout paraît net.' },
        { t: 'Au retour des bois', x: 'Un chiffon et un peigne fin près de la porte suffisent. Le contrôle du pelage prend moins de temps que l’enlèvement des bottes.' },
        { t: 'Quand on garde l’animal d’un proche', x: 'Demandez la date de son dernier antiparasitaire et installez-le sur une couverture facile à laver, loin des lits.' },
        { t: 'Quand une pièce ne sert plus', x: 'Aspirez-la une fois par mois et retirez-en les paniers. Une chambre endormie n’a pas à devenir une réserve de cocons.' },
        { t: 'Quand on rénove', x: 'Profitez d’un parquet à nu pour aspirer les rainures avant de les reprendre, et d’une cave vidée pour fermer les accès aux rongeurs.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces dans l’Essonne (91) : trois situations, un appel bien préparé',
      paras: [
        'Un nourrisson piqué, une personne fragile qui ne peut plus rester dans son fauteuil, un état des lieux prévu dans quelques jours : voilà des **urgences** légitimes. Tournez-vous vers un médecin ou un pharmacien si la peau réagit fortement. Côté logement, composez le **07 68 07 72 19** et commencez par la commune : le trajet et le créneau en dépendent.',
        'Dites ensuite à quel profil vous correspondez : petit logement loué, famille en appartement ou maison avec des animaux qui sortent. Notre exterminateur vous indiquera quoi laver, quoi laisser en place et qui avertir avant sa venue. Même dans l’**urgence**, gardez l’animal chez vous plutôt que de le confier à des amis : leur salon n’a rien demandé.',
      ],
    },
    mairieNote: 'La mairie ne traite pas les puces d’une maison ou d’un appartement privé. Dans un village comme en ville, elle peut vous orienter pour un chat ou un chien sans maître. Pour un logement loué, écrivez au bailleur ; pour un local commun, au syndic ; pour le traitement lui-même, appelez-nous.',
  },
}

export default fiche
