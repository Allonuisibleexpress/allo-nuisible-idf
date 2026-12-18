// Fourmis à Vincennes : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/vincennes.txt (Wikipédia).
// Voisines : Montreuil et le bois de Vincennes (Paris) d’après le dossier de Vincennes, Saint-Mandé d’après le dossier de Saint-Mandé.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94080', 'Vincennes')
const WIKI_VILLE = wiki('Vincennes', 'densité, toponymie, hameau de la Pissotte, logement, couverture du RER A et jardins, projet de ville et place Diderot, essor démographique, climat, fêtes')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'À Vincennes, ville d’immeubles serrés au bord du bois, les fourmis se présentent sous plusieurs visages : file noire partie d’un square ou d’une jardinière, minuscules ouvrières blondes surgies d’une prise dans un immeuble chauffé, grandes fourmis noires près d’un appui de fenêtre humide. Nous identifions l’espèce en premier, avant de viser la reine avec un appât.',
  societe: {
    titre: 'Société de désinsectisation à Vincennes (94300) : des fourmis dans une ville très dense, au bord du bois',
    paras: [
      'Sur **1,90 km²** vivent **48 193 Vincennois**, soit **25 319 habitants au km²** selon l’Insee ; d’après Wikipédia, seule Levallois-Perret la dépasse en densité parmi les communes françaises. Elle tire son nom du **bois de Vincennes**, qui la borde au sud et appartient à la Ville de Paris ; au nord, elle touche Montreuil. Lors du recensement détaillé de 2009, les appartements formaient **93,7 %** des logements et les maisons **4,8 %**. Murs mitoyens, cours, gaines et balcons : dans un tel tissu, une colonie de fourmis passe sans peine d’un logement à l’autre.',
      'Celles que vous voyez sur la table ne sont que des ouvrières en mission. La colonie, et surtout la reine, restent cachées : dans la terre d’un square ou d’un bac, sous une dalle de cour, derrière une plinthe, dans le doublage d’une cloison ou dans un bois humide. Notre **société de désinsectisation** commence par identifier l’espèce et suivre son trajet ; c’est ce qui détermine l’appât, les pièces concernées et les voisins à avertir.',
      'Le bois de Vincennes nous sépare de notre base de **Saint-Maurice** : nous venons à Vincennes tous les jours, soirées et week-ends compris. Dans la ville, nous luttons également contre les [punaises de lit](/punaises-de-lit/vincennes), les [cafards](/cafards/vincennes), les [souris](/souris/vincennes), les [puces](/puces/vincennes), les [chenilles processionnaires](/chenilles-processionnaires/vincennes), les guêpes ([destruction de nids](/destruction-nid-guepes/vincennes)) et les rongeurs ([dératisation à Vincennes](/deratisation/vincennes)).',
    ],
  },
  chiffres: [
    { valeur: '25 319 hab/km²', texte: 'à Vincennes (Insee), la deuxième densité communale de France d’après Wikipédia : les immeubles se touchent, et une piste de fourmis gagne le logement voisin par une gaine ou un mur mitoyen.', source: GEO },
    { valeur: '93,7 %', texte: 'des logements vincennois étaient des appartements en 2009 (Wikipédia). En étage, une fourmi noire arrive en général d’un balcon ou d’une jardinière ; une petite fourmi blonde, du bâtiment où vous vivez.', source: WIKI_VILLE },
    { valeur: '1,5 à 2,5 mm', texte: 'pour une ouvrière pharaon, blonde et presque transparente. On la trouve en toute saison dans les bâtiments chauffés : dans un immeuble vincennois, une file qui se maintient en hiver doit la faire rechercher.', source: WIKI_PHARAON },
    { valeur: '5 à 10 jours', texte: 'c’est le délai annoncé par l’université de Californie pour qu’un appât fasse reculer nettement les fourmis ; venir à bout de toute la colonie peut prendre plusieurs semaines. On laisse donc le gel travailler.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Vincennes : des squares au jardin sur le RER, cinq lieux à la loupe',
    intro: 'La commune compte sept quartiers : **Saint-Louis**, **Diderot**, **Vignerons**, **Centre-ville**, **République**, **Domaine du bois** et **Sorano**. Partout, le même contraste : peu de pleine terre, des squares et des bacs plantés au pied d’immeubles chauffés. Voici cinq lieux photographiés, chacun typique d’une situation que nous traitons.',
    zones: [
      {
        nom: 'Le square de l’avenue du Château : grands arbres et lierre',
        texte: 'Le long de l’**avenue du Château**, un square aligne de grands arbres, des bordures de lierre et une pelouse. Sous le lierre, la terre reste à l’abri, sèche en surface et peu dérangée : un endroit où la fourmi noire des jardins peut installer son nid. Aussi longtemps que la colonie reste dans le square, elle ne gêne personne. Elle devient notre affaire quand ses ouvrières traversent le trottoir et longent une façade jusqu’à un rez-de-chaussée ou une loge de gardien.',
        photo: photoVille('vincennes', 'square-avenue-du-chateau.jpg', 'Les grands arbres, les bordures de lierre et la pelouse du square de l’avenue du Château à Vincennes', 'Le **square de l’avenue du Château** : sous les bordures de lierre, la terre abritée convient aux colonies de fourmis noires, qui restent dehors tant qu’aucun seuil ne les attire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Avenue_Ch%C3%A2teau_-_Vincennes_(FR94)_-_2021-01-23_-_1.jpg'),
      },
      {
        nom: 'Le jardin du Midi, posé sur les voies du RER A',
        texte: 'Depuis 2004, une couverture antibruit protège les riverains du **RER A**, et trois jardins ont été aménagés par-dessus : le **Levant**, le **Midi** et le **Couchant**. Celui du Midi s’étend à l’est du cours Marigny ; ses deux voisins se trouvent près des ponts de la Pépinière et de l’avenue de la République. Massifs, bordures et joints peuvent y offrir des sites de nid à la fourmi des gazons comme à la fourmi noire. Pour les immeubles riverains, le risque reste simple à cerner : une colonie qui longe un mur jusqu’à une porte de hall ou une fenêtre basse.',
        photo: photoVille('vincennes', 'jardin-du-midi-rer.jpg', 'Massifs et allée du jardin du Midi, aménagé au-dessus des voies du RER A à Vincennes', 'Au **jardin du Midi**, au-dessus des voies : de ses massifs, une file de fourmis peut rejoindre un hall ou une fenêtre basse des immeubles voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Midi_-_Vincennes_(FR94)_-_2022-06-30_-_1.jpg'),
      },
      {
        nom: 'Copeaux et paillage : le jardin Vincennes-Indiana',
        texte: 'Entre deux bâtiments, le **jardin Vincennes-Indiana** associe une allée claire, une table de ping-pong et un grand carré de **copeaux de bois**. Un paillage garde la terre fraîche et meuble en dessous, ce qui facilite le creusement de galeries. C’est pourquoi l’université de Californie conseille de ne laisser ni paillis ni végétation contre les murs. Dans une cour d’immeuble comme dans un jardin privé, une bande de copeaux plaquée contre la façade sert de pont jusqu’aux fenêtres et aux seuils.',
        photo: photoVille('vincennes', 'jardin-vincennes-indiana.jpg', 'L’allée, la table de ping-pong et le paillage de copeaux du jardin Vincennes-Indiana entre deux bâtiments', 'Le **jardin Vincennes-Indiana** et son carré de copeaux : un paillage collé à une façade sert de passage aux fourmis, d’où le conseil de le tenir à distance des murs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Vincennes_Indiana_-_Vincennes_(FR94)_-_2026-10-22_-_1.jpg'),
      },
      {
        nom: 'Vieux murs de pierre et allées pavées',
        texte: 'Au **square des Combattants-d’Afrique-du-Nord**, une allée pavée en courbe longe un vieux mur de pierre, des haies et des conifères. Joints de pierre creusés, pavés posés sur sable, pied de haie : trois sites de nid classiques pour la fourmi des gazons et la fourmi noire. Le même décor se retrouve dans les cours des immeubles anciens et des quelques maisons de la ville, où mur mitoyen et pavage arrivent jusqu’à la porte de la cuisine. Nous traitons alors à l’appât devant le seuil et dans les joints proches, sans toucher au reste.',
        photo: photoVille('vincennes', 'square-combattants-afrique-du-nord.jpg', 'L’allée pavée, les haies et le vieux mur du square des Combattants-d’Afrique-du-Nord à Vincennes', 'Le **square des Combattants-d’Afrique-du-Nord** : vieux mur de pierre et allée pavée, le décor des fourmis des gazons, comme dans les cours anciennes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Combattants_Afrique_Nord_-_Vincennes_(FR94)_-_2021-01-22_-_1.jpg'),
      },
      {
        nom: 'Bacs en bois sous les arbres : le square Carnot',
        texte: 'Au **square Carnot**, les plantations sont disposées dans de grands **bacs en bois** posés sur une allée sablée. Deux situations s’y lisent. Dans la terre d’un bac, une colonie de fourmi noire peut s’installer, comme dans les jardinières des balcons de la ville. Et un bac ou une bordure en bois qui reste humide au contact du sol finit par s’abîmer, ce qui intéresse la charpentière. Sur un balcon ou une terrasse, nous vérifions donc à la fois la terre et le bois des contenants.',
        photo: photoVille('vincennes', 'square-carnot.jpg', 'Des bacs en bois plantés d’arbustes sur une allée sablée sous de grands arbres au square Carnot à Vincennes', 'Le **square Carnot** et ses bacs en bois : la terre peut accueillir la fourmi noire, un bois humide et abîmé la charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Carnot_-_Vincennes_(FR94)_-_2021-01-24_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Vincennes : quatre espèces à distinguer avant le traitement',
    intro: 'Dans une ville où l’on vit surtout en appartement, la première question est de savoir si la fourmi vient du dehors ou vit dans l’immeuble. Taille, couleur et saison permettent de trancher : photographiez une ouvrière à côté d’une pièce de monnaie et comparez.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Ouvrière de **3 à 5 mm**, brun-noir. Elle forme des colonies de **5 000 à 15 000 individus** selon la saison, dans la terre d’un square, sous une dalle de cour ou dans un bac planté, et sa reine vit **environ vingt ans**. À Vincennes, elle entre par les seuils de rez-de-chaussée et grimpe vers les étages par les balcons fleuris, en file vers le sucre.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : celle des squares, des bacs plantés et des jardinières de balcon vincennoises.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Ouvrière de **1,5 à 2,5 mm**, **jaune pâle**. Elle ne vit pas dehors : on la rencontre dans les **bâtiments chauffés**, immeubles, résidences ou hôpitaux, nichée dans les cloisons, les gaines ou près des canalisations, et elle circule d’un logement à l’autre. Un spray ne tue que les ouvrières touchées, sans atteindre le nid ; un gel adapté, posé dans chaque logement concerné, permet d’en venir à bout.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : blonde, minuscule, active en janvier dans un appartement vincennois, c’est elle qu’il faut soupçonner d’abord.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Ouvrière de **7 à 15 mm**, reine d’environ **19 mm** : la plus grande des quatre. Elle évide le **bois humide ou abîmé** pour y installer son nid, sans s’en nourrir, et laisse au pied une sciure fine. Essaimage : surtout en **mai et juin**, parfois jusqu’en août. Côté bâti ancien, nous la cherchons dans les planchers, les appuis de fenêtre et les boiseries voisines d’une fuite.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans le bâti ancien de Vincennes, elle signale une boiserie qui prend l’eau.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'De couleur **brun foncé** et de petite taille, elle s’installe entre les **pavés**, sous les **dalles** de cour et au bord des pelouses, trahie par de minuscules cônes de sable. Elle reste dehors, sauf quand une fissure de seuil ou un joint ouvert lui donne accès à un rez-de-chaussée sur cour.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous les allées pavées des squares et les dalles des cours, elle ne vient chez vous que par un seuil mal jointoyé.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Vincennes : une forêt dans le nom, un château, des immeubles chauffés',
    paras: [
      'Le nom de Vincennes viendrait d’un composé gaulois, « Vidu-cenna », dont le premier élément signifie « forêt » (Wikipédia). La ville s’est construite au pied du bois et du château : le hameau de la **Pissotte** s’est développé au niveau de l’actuelle rue de Fontenay, et les habitants se plaignaient déjà en 1789, dans leur cahier de doléances, de l’exiguïté de leur territoire. Ce manque de place se lit encore aujourd’hui : peu de jardins privés, des cours étroites, des squares partagés. Les colonies s’installent dans les rares terres disponibles, et leurs ouvrières n’ont jamais loin à aller pour atteindre une cuisine.',
      'Le climat local est classé **océanique altéré** par Météo-France : printemps peu pluvieux, hiver froid. Les fourmis de plein air se mettent au ralenti dès les premiers froids et reprennent leurs sorties avec les beaux jours, quand les files réapparaissent sur les rebords de fenêtre. Une activité qui ne s’arrête jamais trahit en revanche une espèce logée à l’intérieur d’un bâtiment chauffé : dans un immeuble, c’est alors la pharaon qu’il faut chercher.',
      'La ville s’est densifiée à partir du XIXe siècle : présence militaire au château depuis 1796, casernements dans le bois, ouverture de la ligne de chemin de fer en 1859, arrivée du métro en 1934, puis du RER A en 1969. Ces immeubles d’époques différentes n’offrent pas les mêmes passages aux fourmis : planchers de bois et doublages dans les plus anciens, gaines techniques et colonnes dans les plus récents. Dans les deux cas, une colonie installée dans une cloison peut desservir plusieurs appartements, d’où l’intérêt de savoir si les voisins voient eux aussi des fourmis.',
      'Le marché de la place **Diderot**, transformée par le « projet de ville » lancé en 2011 et devenue zone 30, la **Fête du pain et de la boucherie** en juin, le village de Noël en décembre : la vie vincennoise passe aussi par ses commerces de bouche. Boulangeries, épiceries, traiteurs et restaurants ont des réserves où sucre, farine et fruits attirent les fourmis venues d’une cour ou d’une cave. Le règlement (CE) 852/2004 impose à ces exploitants de maîtriser les nuisibles ; un traitement anti-fourmis documenté par écrit en fait partie.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Vincennes (94300) : de la photo jusqu’au contrôle final',
    etapes: [
      { t: 'La photo qui identifie', x: 'Envoyez-nous une ouvrière photographiée près d’une pièce de monnaie et une vue de son trajet : nous identifions l’espèce probable et annonçons le prix : à partir de **120 € TTC** en appartement ; commerce, copropriété ou bureaux sur devis gratuit ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'La piste jusqu’à l’entrée', x: 'Le technicien suit les ouvrières jusqu’à leur point d’accès : prise murale, coffre de volet, tour d’évier, plinthe, colonne d’eau, seuil sur cour. Il inspecte aussi le balcon et ses bacs, et descend à la cave si la file y mène.' },
      { t: 'Le gel qui va au nid', x: 'Un **gel appât professionnel adapté à l’espèce** est déposé en gouttes sur la piste ; les ouvrières l’emportent et le distribuent dans le nid, reine comprise, d’où l’élimination de la colonie. Le nid accessible, dans une jardinière, sous une dalle ou dans une boiserie, reçoit en plus un traitement ciblé. Techniciens **Certibiocide**.' },
      { t: 'Les entrées, le suivi, la garantie', x: 'Nous colmatons les passages qui peuvent l’être et notons les autres. Comptez en général **48 h** pour voir l’effet ; pour une colonie ancienne, plusieurs semaines peuvent être nécessaires, avec un nouveau passage si besoin. **Garantie 1 an**, et un document écrit pour qui le demande : propriétaire, syndic, inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Vincennes (94300) : cinq cas que nous traitons',
    cas: [
      { t: 'Une file qui part de la jardinière du balcon', x: 'Au quatrième étage, des fourmis noires entrent par la porte-fenêtre et filent vers le placard à gâteaux. Le nid est dans la terre d’un grand bac. Gel posé sur la piste, terre du bac traitée, bac écarté du mur.' },
      { t: 'Des fourmis minuscules dans plusieurs logements', x: 'Blondes, de deux millimètres, elles sortent autour des prises et des points d’eau à trois étages différents, même en hiver. Profil de la pharaon : traitement au gel dans chaque appartement touché le même jour, puis rapport pour le syndic.' },
      { t: 'La réserve d’une boulangerie', x: 'Une piste relie la cour à la réserve de sucre et de farine. Traitement après la fermeture, appâts tenus à l’écart des denrées, seuil calfeutré, attestation pour les contrôles d’hygiène.' },
      { t: 'De la sciure sous un appui de fenêtre ancien', x: 'Dans un immeuble ancien, de petits copeaux tombent sous une fenêtre et de grosses fourmis sombres circulent. La charpentière creuse un bois humide : traitement de la galerie, puis conseils pour stopper l’infiltration.' },
      { t: 'Un rez-de-chaussée sur cour pavée', x: 'Les fourmis montent des joints de la cour et passent sous la porte de la cuisine. Appât devant le seuil et dans les joints proches, joint de seuil refait, le reste de la cour laissé tranquille.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Vincennes : à qui revient la facture du traitement ?',
    paras: [
      'D’après Wikipédia, **48,1 %** des résidences principales de Vincennes étaient occupées par leurs propriétaires en 2009 : locataires et copropriétaires se partagent donc la question. Pour la location, la règle part de l’article 6 de la loi du 6 juillet 1989 : le logement doit être **décent**, ce qui, d’après service-public.fr, suppose l’absence d’animaux nuisibles et de parasites.',
      'Une colonie présente avant votre emménagement, ou entrée par un défaut du bâtiment (boiserie pourrie, joints ouverts, infiltration), est en principe à la charge du **propriétaire**. Une piste née en cours de location et cantonnée à votre cuisine relève en général du locataire. Quand plusieurs appartements sont concernés, cas typique de la pharaon, ou que les fourmis sortent du hall, de la cave ou des gaines, le **syndic** doit faire intervenir ; ce qui touche les parties communes peut ensuite entrer dans les charges locatives récupérables.',
      'Copropriétaire occupant, vous réglez le traitement de votre logement ; commerçant, vous devez pouvoir démontrer la maîtrise des nuisibles exigée par le règlement européen (CE) 852/2004. L’attestation que nous remettons indique quelle fourmi a été traitée, où, et par quels passages elle entrait ([locataire, bailleur, syndic : qui paie quoi ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un traitement anti-fourmis à Vincennes ?', a: '**Dès 120 € TTC** pour un appartement. Commerce, copropriété, bureaux ou terrasse : devis gratuit, établi sur photos avant toute intervention ([tous les tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'J’habite rue de Fontenay au troisième étage : comment les fourmis arrivent-elles chez moi ?', a: 'Par deux chemins possibles. Des fourmis noires de 3 à 5 mm montent en général d’un balcon fleuri, d’une jardinière ou d’un massif de cour, en longeant la façade. Des fourmis minuscules et blondes vivent plutôt dans l’immeuble, dans les gaines et les cloisons. Envoyez-nous une photo : l’espèce décide du traitement.' },
    { q: 'Mon immeuble borde un des jardins sur le RER A : faut-il s’attendre à des fourmis ?', a: 'Pas forcément. Ces jardins abritent des colonies de plein air qui restent dehors faute de passage. Vérifiez les seuils des halls et des fenêtres basses, et ne laissez pas de bacs plantés contre la façade. Si une file entre, nous traitons à l’appât au point d’entrée.' },
    { q: 'Mon épicerie se trouve près du marché de la place Diderot : comment tenir les fourmis à l’écart ?', a: 'Conservez farine, sucre et fruits dans des contenants hermétiques, évacuez cartons et cagettes vides en fin de journée, et faites jointoyer le bas de la porte de réserve. Si une piste s’installe, notre exterminateur intervient après la fermeture, appâts loin des denrées, avec une attestation pour les contrôles d’hygiène.' },
    { q: 'Notre copropriété du quartier Saint-Louis a des fourmis à plusieurs étages : que faire ?', a: 'Prévenez le syndic par écrit, en indiquant les étages et en joignant des photos. Une espèce qui circule dans les gaines ne se traite pas logement par logement à des dates différentes : nous intervenons le même jour chez tous les occupants concernés, puis dans les parties communes ; chaque occupant reçoit son attestation.' },
    { q: 'Mon appartement donne sur le bois de Vincennes : le bois est-il la source de mes fourmis ?', a: 'Le bois n’est pas le premier endroit à regarder. En étage, une fourmi arrive en général d’un balcon, d’un bac planté ou de l’immeuble lui-même ; au rez-de-chaussée, une colonie du square ou de la cour voisine peut entrer par un seuil. Dans tous les cas, nous suivons le trajet réel des ouvrières.' },
    { q: 'J’ai des bacs à fleurs en bois sur ma terrasse : peuvent-ils attirer des fourmis ?', a: 'Oui, de deux façons : la terre d’un bac peut abriter une colonie de fourmi noire, et un bac en bois qui reste humide finit par s’abîmer, ce que recherche la charpentière. Surélevez les bacs, videz les soucoupes et éloignez-les des murs et des seuils.' },
    { q: 'Je vis au rez-de-chaussée sur une cour pavée : pourquoi des fourmis dans ma cuisine ?', a: 'Une colonie niche probablement sous les pavés ou au pied du mur de la cour, et ses ouvrières passent sous votre porte. Laissez la piste visible jusqu’à notre passage : nous posons l’appât devant le seuil et dans les joints proches, puis refaisons l’étanchéité du bas de porte.' },
    { q: 'Des fourmis dans une crèche ou une école de Vincennes : intervenez-vous ?', a: 'Oui, en dehors des heures d’accueil, avec un gel posé en quantités minimes dans des fentes ou des boîtiers fermés, hors de portée des enfants. Nous remettons un compte rendu daté au gestionnaire de l’établissement.' },
    { q: 'Les immeubles anciens des Vignerons ou de République ont-ils davantage de fourmis ?', a: 'Nous n’avons pas de chiffres pour le dire. Le bâti ancien offre simplement d’autres passages, planchers, doublages, gaines ajoutées, et parfois des boiseries humides propices à la charpentière. Le diagnostic se fait logement par logement.' },
    { q: 'Des fourmis ailées sur mon balcon au printemps : faut-il appeler ?', a: 'Pas forcément : il s’agit de reproducteurs en vol nuptial, qui ont pu décoller d’un square, d’une cour ou d’une toiture proche. Appelez si les ailés sortent de l’intérieur, au même endroit, plusieurs jours de suite : le nid est alors dans le logement. Pour lever le doute, lisez [fourmis volantes dans la maison](/blog/fourmis-volantes-maison).' },
    { q: 'Pouvez-vous intervenir en urgence à Vincennes le dimanche ?', a: 'Oui, tous les jours, soirées comprises. Une **urgence** (commerce avant un contrôle, chambre de nourrisson envahie) passe en priorité. Appelez le **07 68 07 72 19** ou envoyez une photo par WhatsApp pour fixer le créneau.' },
    { q: 'Pourquoi les fourmis reviennent-elles après un spray ?', a: 'Le spray ne tue que les ouvrières qu’il atteint et ne touche pas le nid, rappelle l’université de Californie ; les fumigènes ne parviennent pas jusqu’aux insectes cachés, selon l’université du Kentucky. La reine pond toujours, et les résidus d’insecticide sur la piste éloignent ensuite les fourmis de l’appât.' },
    { q: 'Combien de temps avant que les fourmis disparaissent ?', a: 'Une nette amélioration se voit en général sous **48 h**. L’université de Californie compte 5 à 10 jours pour un recul marqué avec un appât et plusieurs semaines pour la colonie entière. Les fourmis rassemblées sur le gel les premiers jours sont en train de le rapporter au nid.' },
    { q: 'Dois-je nettoyer après votre passage ?', a: 'Nettoyez normalement votre cuisine, mais pas les points où le gel est posé, et ne pulvérisez rien sur la piste pendant quelques jours. Rangez sucre, fruits et croquettes : l’appât doit rester la nourriture la plus facile d’accès.' },
    { q: 'Le gel convient-il dans un logement avec un bébé ou un chat ?', a: 'Les doses sont minimes et logées là où ni un enfant ni un animal ne peuvent les atteindre : interstices, arrière des appareils, boîtiers clos. Indiquez-nous à l’appel qui vit dans le logement ; le technicien choisit ses emplacements en fonction et vous les désigne.' },
    { q: 'Comment reconnaître une fourmi pharaon ?', a: 'À sa taille d’abord, 1,5 à 2,5 mm, et à sa couleur jaune pâle, presque transparente sur un carrelage clair. Elle se montre près des points d’eau et des sources de chaleur, toute l’année, et circule entre les logements. Comparez avec les photos de notre page [les espèces de fourmis](/fourmis).' },
    { q: 'Fourmi ou cafard : qu’est-ce qui court dans ma cuisine ?', a: 'Une fourmi présente un étranglement net entre thorax et abdomen, des antennes coudées, et suit un trajet en file. Un jeune cafard est plat, large, et se cache dès que la lumière s’allume. Pour les cafards, voyez notre page [cafards à Vincennes](/cafards/vincennes).' },
    { q: 'Travaillez-vous aussi dans les communes limitrophes de Vincennes ?', a: 'Oui : [Montreuil](/fourmis/montreuil) au nord, [Saint-Mandé](/fourmis/saint-mande), et Paris au sud, par le bois de Vincennes ([Paris 12e](/fourmis/paris-12)). Nous couvrons aussi [Fontenay-sous-Bois](/fourmis/fontenay-sous-bois), [Nogent-sur-Marne](/fourmis/nogent-sur-marne) et [Saint-Maurice](/fourmis/saint-maurice), où se trouve notre base.' },
    { q: 'Comment obtenir un devis fourmis à Vincennes ?', a: 'Envoyez par WhatsApp la photo d’une fourmi et celle de son passage, ou appelez le **07 68 07 72 19**. En retour : le nom probable de l’espèce, notre méthode et un prix écrit, gratuitement et sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Vincennes (94300) : le résumé en 7 points',
      points: [
        '**Prix** : dès 120 € TTC pour un appartement ; commerces, copropriétés et bureaux sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Balcons et bacs** : la fourmi noire niche dans la terre des jardinières et des squares.',
        '**Immeubles chauffés** : une piste blonde en plein hiver oriente vers la pharaon.',
        '**Bâti ancien** : de la sciure sous une boiserie signale la charpentière.',
        '**Appât pour la reine** : pas de spray ni de fumigène avant notre passage.',
        '**Copropriétés** : logements concernés traités le même jour, attestation pour chacun.',
        '**Garantie 1 an**, tous les jours, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Mesures, longévité des reines et délais d’action des appâts : nos chiffres sur les fourmis proviennent d’universités et d’encyclopédies, nos données sur Vincennes de l’Insee et de Wikipédia, toutes citées en bas de page. Pour aller plus loin sur la vie d’une colonie : [fourmis, mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Vous ne savez pas encore quel insecte vous envahit ? Essayez notre [outil d’identification](/identifier-nuisible), puis lisez le détail de notre méthode sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Gel, nid, joints et bacs : notre façon de traiter les fourmis à Vincennes',
      intro: 'Colonie logée dans une jardinière, pharaon installée dans les cloisons, charpentière nichée dans un appui de fenêtre : à chaque cas sa réponse.',
      items: [
        { t: 'Un gel choisi pour l’espèce', x: 'Sucre, protéines ou graisses : les préférences changent d’une espèce à l’autre et selon la saison. Le gel est sélectionné en conséquence et déposé en gouttes discrètes sur la piste, pour être partagé jusqu’au cœur du nid.' },
        { t: 'Le nid traité directement', x: 'Terre d’un bac, dessous de dalle, boiserie creusée : le technicien **Certibiocide** traite le nid quand il est accessible, en plus de l’appât.' },
        { t: 'Les passages bouchés', x: 'L’université du Kentucky recommande de suivre la piste puis de colmater seuils, bas de fenêtres et passages de tuyaux et de câbles ; en immeuble, nous y ajoutons prises, colonnes et coffres de volets.' },
        { t: 'Les bacs et le paillage', x: 'Comme le conseille l’université de Californie, nous faisons écarter des murs le paillage, les bacs et la végétation, qui servent de pont aux fourmis.' },
        { t: 'Ni bombe ni fumigène', x: 'Pas de pulvérisation sur la piste pendant que l’appât agit, pas de fumigène qui laisse les nids intacts : le résultat ne durerait pas.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Vincennes : ce que vous apporte notre société de désinsectisation',
      items: [
        { t: 'Un tarif clair', x: 'Appartement dès 120 € TTC, devis gratuit sur photo pour tout le reste.' },
        { t: 'L’espèce reconnue', x: 'Quatre espèces possibles, quatre appâts différents : nous choisissons le bon.' },
        { t: 'L’immeuble pris en compte', x: 'Gaines, balcons, cours : nous savons comment une colonie passe d’un logement à l’autre.' },
        { t: 'La reine visée', x: 'L’objectif est l’élimination de la colonie, pas un répit de quelques jours.' },
        { t: 'Des techniciens formés', x: 'Certibiocide, produits professionnels, quantités minimes hors de portée.' },
        { t: 'Une équipe proche', x: 'Basés à Saint-Maurice, au sud du bois, nous revenons contrôler facilement.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Vincennes : ce qui aide le traitement, ce qui le gêne',
      faire: [
        'Placer **sucre, confiture, biscuits** et fruits dans des boîtes hermétiques.',
        'Retirer la **gamelle** de l’animal après chaque repas.',
        'Observer d’où part la **file** et où elle s’arrête.',
        'Prendre une photo d’ouvrière avec une **pièce** pour l’échelle.',
        'Interroger les **voisins** : voient-ils des fourmis eux aussi ?',
      ],
      eviter: [
        'Asperger la piste avec une **bombe** insecticide.',
        'Utiliser un **fumigène** dans l’appartement.',
        'Nettoyer la piste au **vinaigre** ou à la Javel juste avant notre passage.',
        'Installer des **pièges du commerce** dans toutes les pièces.',
        'Boucher le passage des fourmis avant que nous l’ayons vu.',
      ],
      note: 'Des fourmis dans la cuisine en attendant notre venue ? Voyez [nos conseils contre les fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Vincennes, trois éléments font le prix du traitement : l’espèce, le nombre de pièces concernées et l’existence d’un balcon, d’une terrasse ou d’espaces communs. Nous le fixons sur photo, avant tout déplacement.',
    garantie: {
      titre: 'Fourmis de retour à Vincennes : comment fonctionne la garantie',
      paras: [
        'Un retour a une cause : une colonie voisine qui a trouvé une autre entrée (balcon, cour, appartement d’à côté), un logement non traité dans un immeuble touché par la pharaon, une boiserie restée humide, ou un spray qui a coupé les ouvrières de l’appât.',
        'Pendant **un an**, si la même espèce réapparaît dans les zones traitées, nous revenons : constat, recherche de l’origine, traitement complémentaire. Si la colonie arrive des parties communes ou de chez un voisin, notre rapport écrit appuie votre demande auprès du syndic.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles et syndics de Vincennes : un plan contre les fourmis',
      intro: 'Commerces de bouche du centre et de Diderot, établissements scolaires, copropriétés : chaque lieu impose ses horaires, et chaque passage fait l’objet d’un écrit.',
      items: [
        { t: 'Boulangeries, traiteurs et restaurants', x: 'Passage une fois la boutique fermée, appâts à l’écart des produits, attestation à présenter lors des inspections (règlement (CE) 852/2004).' },
        { t: 'Écoles, crèches et équipements', x: 'Passage hors des heures d’accueil, appâts en boîtiers fermés, compte rendu pour le gestionnaire.' },
        { t: 'Syndics et administrateurs de biens', x: 'Tous les appartements concernés le même jour, les parties communes ensuite : avec la pharaon, c’est la condition du succès. Un rapport par logement.' },
        { t: 'Bureaux et cabinets', x: 'Coins café et kitchenettes traités hors des heures de travail, véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : tenir les fourmis à distance à Vincennes',
      items: [
        { t: 'Les balcons', x: 'Bacs surélevés et écartés des murs, soucoupes vidées, terre renouvelée si une colonie y vivait.' },
        { t: 'Les seuils', x: 'Bas de portes et joints de seuil sur cour refaits, fissures de dallage comblées.' },
        { t: 'Les boiseries', x: 'Fuites et infiltrations réparées, appuis de fenêtre surveillés, bois abîmé remplacé.' },
        { t: 'La cuisine', x: 'Miettes et taches de sucre essuyées le soir, fruits mûrs rangés, poubelle sortie.' },
        { t: 'Les parties communes', x: 'Toute piste dans un hall, une cave ou une gaine signalée au syndic dès son apparition.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Vincennes (94300) : une réponse rapide 7j/7',
      paras: [
        'Commerce de bouche à la veille d’un contrôle, fourmis dans un lit de bébé, ailés qui sortent d’une boiserie par dizaines : ces **urgences** passent avant le reste, le soir et le week-end compris.',
        'Appelez le **07 68 07 72 19** ou envoyez une photo par WhatsApp : vous recevez un tarif et un créneau. L’**exterminateur** arrive de Saint-Maurice, juste au sud du bois, avec des appâts pour chacune des quatre espèces décrites plus haut.',
      ],
    },
    mairieNote: 'À Vincennes, une piste qui démarre dans un hall, une cave ou une gaine se signale d’abord par écrit au syndic ou au bailleur. Pour un nid dans un square ou un jardin public, c’est la mairie ; le bois, lui, dépend de la Ville de Paris.',
  },
}

export default fiche
