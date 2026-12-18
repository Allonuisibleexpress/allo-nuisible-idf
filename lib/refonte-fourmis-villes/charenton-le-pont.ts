// Fourmis à Charenton-le-Pont : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/charenton-le-pont.txt (Wikipédia).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94018', 'Charenton-le-Pont')
const WIKI_VILLE = wiki('Charenton-le-Pont', 'confluent de la Seine et de la Marne, Conflans, carrières et toponymie, quartiers, logement, voie ferrée et A4, centre ancien, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'À Charenton-le-Pont, presque tout le monde vit en appartement, et les fourmis ont appris à vivre en étage elles aussi : colonne noire qui descend d’une jardinière de balcon, ouvrières jaune pâle qui circulent dans les gaines d’un immeuble chauffé, grosses fourmis sombres autour d’un cadre de fenêtre qui prend l’eau. Avant le moindre produit, nous reconnaissons l’espèce, puis nous faisons porter l’appât jusqu’à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Charenton-le-Pont (94220) : des fourmis dans une ville d’immeubles entre deux rivières',
    paras: [
      'Sur **1,85 km²**, Charenton-le-Pont réunit **28 830 habitants**, soit **15 585 habitants au km²** (Insee, geo.api.gouv.fr). D’après Wikipédia, c’est l’une des densités les plus élevées du Val-de-Marne, et en 2021 les appartements représentaient **97,8 %** des logements, contre 1,7 % de maisons individuelles. La ville occupe la rive droite de la **Marne** et de la **Seine**, de part et d’autre de leur confluent, avec le **bois de Vincennes** au nord. Pour une colonie de fourmis, cela signifie peu de pleine terre et des milliers de logements chauffés, reliés par des gaines et des colonnes d’eau.',
      'Dans un tel bâti, l’ouvrière qui court sur votre plan de travail ne dit rien de l’endroit où vit sa colonie. Elle peut arriver d’un massif au pied de la façade, d’une jardinière posée sur le balcon du dessous, d’un joint de carrelage ou du doublage d’une cloison. Notre **société de désinsectisation** commence donc par deux questions : de quelle espèce s’agit-il, et par où passe-t-elle ? Les réponses décident de l’appât, des pièces à traiter et de l’utilité, ou non, de prévenir le syndic et les voisins.',
      'Nous sommes installés à **Saint-Maurice**, commune limitrophe à l’est : Charenton est notre voisine directe, et nous y intervenons tous les jours, soirées et dimanches compris. Sur place, nous traitons aussi les [souris](/souris/charenton-le-pont), les [puces](/puces/charenton-le-pont), les [punaises de lit](/punaises-de-lit/charenton-le-pont), les [cafards](/cafards/charenton-le-pont), les [acariens](/acariens/charenton-le-pont), les [nids de guêpes](/destruction-nid-guepes/charenton-le-pont) et les rats ([dératisation à Charenton-le-Pont](/deratisation/charenton-le-pont)).',
    ],
  },
  chiffres: [
    { valeur: '97,8 %', texte: 'du parc charentonnais se compose d’appartements (Wikipédia, 2021). Une piste de fourmis y passe d’un logement à l’autre par les gaines techniques, les colonnes d’eau et les fentes de cloison : demandez à vos voisins s’ils en voient aussi.', source: WIKI_VILLE },
    { valeur: '15 585 hab/km²', texte: 'sur le territoire communal (Insee) : quand les immeubles se touchent, une colonie installée au pied d’une façade ou dans une jardinière a le choix entre plusieurs cuisines.', source: GEO },
    { valeur: '5 000 à 15 000', texte: 'individus dans une colonie de fourmi noire des jardins, selon la saison. Écraser la file qui traverse la cuisine n’en retire qu’une infime part : l’essentiel de la colonie reste au nid, autour de la reine.', source: WIKI_LASIUS },
    { valeur: '7 à 15 mm', texte: 'la longueur d’une ouvrière de fourmi charpentière, la plus grosse des quatre espèces décrites ici. Elle creuse le bois humide ou abîmé : un peu de sciure au pied d’une boiserie doit alerter.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Charenton-le-Pont : cinq lieux photographiés, cinq façons dont elles s’invitent',
    intro: 'Officiellement, Charenton compte cinq quartiers : **Pont**, **Centre**, **Pasteur**, **Valmy** et **Bercy**. Pour une fourmi, la frontière qui compte passe ailleurs : entre la terre des massifs et le béton chauffé des immeubles. Voici cinq lieux de Charenton, chacun représentatif d’une situation que nous traitons.',
    zones: [
      {
        nom: 'Conflans, au-dessus du confluent de la Seine et de la Marne',
        texte: 'Le lieu-dit **Conflans-l’Archevêque**, où les deux cours d’eau se rejoignent, rappelle que les évêques de Paris y possédaient une propriété, avant qu’un petit séminaire ne s’y installe. Le **parc de Conflans** en garde des pentes plantées, des escaliers, des grilles et des terrains de sport. Sur un talus exposé au soleil, la fourmi noire des jardins et la fourmi des gazons creusent sans gêner personne. Elles ne deviennent un sujet que pour les logements de rez-de-chaussée voisins, lorsqu’une colonie nichée au pied d’un mur trouve une fente de soupirail ou un joint de seuil.',
        photo: photoVille('charenton-le-pont', 'parc-de-conflans-sentier.jpg', 'Une allée entre une grille et un terrain de sport grillagé dans le haut du parc de Conflans à Charenton-le-Pont', 'Le **haut du parc de Conflans** : talus, bordures et pieds de grille, des terres sèches où les colonies de plein air nichent sans entrer chez personne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Conflans_-_Charenton-le-Pont_(FR94)_-_2021-01-03_-_6.jpg'),
      },
      {
        nom: 'Un square cerné d’immeubles, en plein hiver',
        texte: 'Sous la neige, le **square Paul-Éluard** montre ce qu’est l’hiver pour les fourmis de Charenton. Dehors, les colonies des pelouses sont à l’arrêt ; dedans, les immeubles qui entourent le square restent chauffés jour et nuit. Une file de fourmis minuscules et jaune pâle qui continue de circuler autour d’un évier en janvier ne remonte donc pas de la pelouse d’en bas. C’est le profil de la fourmi pharaon, qui vit toute l’année dans les bâtiments chauffés et passe d’un appartement à l’autre par les gaines. Gel obligatoire, jamais de bombe.',
        photo: photoVille('charenton-le-pont', 'square-paul-eluard.jpg', 'Le square Paul-Éluard sous la neige, entouré d’immeubles à Charenton-le-Pont', 'Le **square Paul-Éluard** sous la neige : quand les pelouses gèlent, une fourmi active dans un appartement chauffé vit sans doute à l’intérieur du bâtiment.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Paul_%C3%89luard_-_Charenton-le-Pont_(FR94)_-_2021-02-12_-_2.jpg'),
      },
      {
        nom: 'Balcons fleuris et massifs au pied des façades',
        texte: 'Au **jardin du Cardinal-de-Richelieu**, conifères et arbustes poussent devant des immeubles à balcons. Ce voisinage entre massif et façade se retrouve partout en ville, et il explique un cas classique de fourmis en étage. Une colonie de fourmi noire des jardins s’installe dans la terre d’un grand bac ou d’une jardinière, puis ses ouvrières longent le garde-corps ou la façade jusqu’à une fenêtre entrouverte. Des fourmis noires au troisième étage ? Nous regardons d’abord les balcons, le vôtre et ceux des voisins.',
        photo: photoVille('charenton-le-pont', 'jardin-cardinal-de-richelieu.jpg', 'Conifères, arbustes et local technique du jardin du Cardinal-de-Richelieu devant des immeubles à balcons à Charenton-le-Pont', 'Le **jardin du Cardinal-de-Richelieu** et ses balcons en arrière-plan : d’un massif à une jardinière, la fourmi noire trouve son chemin vers les étages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Cardinal_Richelieu_-_Charenton-le-Pont_(FR94)_-_2021-02-12_-_1.jpg'),
      },
      {
        nom: 'Abris de bois et murets de brique',
        texte: 'Le **square Marcel-Montarnal** réunit sur un mouchoir de poche une pelouse, un muret de brique, du lierre et un petit abri en bois. Dans les cours et les rares jardins privés de la ville, ce sont ces mêmes éléments qui intéressent la **fourmi charpentière** : un bois qui reste mouillé sous le lierre, un poteau planté dans la terre, une planche qui ne sèche jamais. Elle ne mange pas ce bois, elle y creuse ses galeries, et la sciure qu’elle rejette au pied de la planche est l’indice qui doit faire appeler.',
        photo: photoVille('charenton-le-pont', 'square-marcel-montarnal.jpg', 'Pelouse, banc, muret de brique et petit abri en bois du square Marcel-Montarnal à Charenton-le-Pont', 'Le **square Marcel-Montarnal** : abri en bois, lierre et muret de brique, trois points à vérifier quand de grosses fourmis sombres rôdent dans une cour.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Marcel_Montarnal_-_Charenton-le-Pont_(FR94)_-_2021-02-12_-_1.jpg'),
      },
      {
        nom: 'Allées pavées et pelouses tondues',
        texte: 'Une allée pavée longe une haie et une pelouse au **square du 8-Mai-1945**. Entre des pavés, sous les dalles d’une terrasse ou en bordure de pelouse, l’espèce à reconnaître est la petite fourmi des gazons, brun foncé, qui rejette en surface de petits cônes de sable fin. Elle reste dehors tant qu’elle n’a pas de passage. En rez-de-chaussée sur cour, une terrasse dallée collée à la porte-fenêtre suffit pourtant à la faire entrer : on traite alors devant le seuil, on refait le joint, et on laisse le reste de la cour tranquille.',
        photo: photoVille('charenton-le-pont', 'square-du-8-mai-1945.jpg', 'Allée pavée, haie grillagée et pelouse du square du 8-Mai-1945 à Charenton-le-Pont', 'Le **square du 8-Mai-1945** : allée pavée et pelouse, le décor de la fourmi des gazons, qui ne pose problème qu’au contact d’un seuil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_8_Mai_1945_-_Charenton-le-Pont_(FR94)_-_2021-02-12_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Charenton-le-Pont : reconnaître l’espèce avant de choisir le traitement',
    intro: 'Taille, couleur, lieu de passage et saison suffisent en général à départager les quatre fourmis que l’on rencontre en ville. Posez une pièce de monnaie à côté d’une ouvrière, prenez une photo nette et comparez avec ces fiches.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Brun-noir, **3 à 5 mm**. Ses colonies, de **5 000 à 15 000 individus** selon la saison, vivent dehors : pelouse, dessous de dalle, bac à plantes, pied de muret. Sa reine peut vivre **une vingtaine d’années** et repeupler la colonie aussi longtemps qu’elle pond. À Charenton, elle entre au rez-de-chaussée par les seuils, et dans les étages par les balcons fleuris, à la recherche de sucre.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : celle qui grimpe d’une jardinière de balcon jusqu’à la cuisine, ou qui sort d’un massif au pied d’une façade charentonnaise.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**1,5 à 2,5 mm**, **jaune pâle**, presque translucide. Jamais au jardin : toute sa vie se passe dans des **bâtiments chauffés** (immeubles, hôpitaux, résidences), près de l’eau et de la chaleur, dans les cloisons, les gaines et derrière les plinthes. Un aérosol n’abat que les ouvrières qu’il touche et laisse le nid intact : seul un gel adapté la fait reculer.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble chauffé de Charenton, une piste blonde qui ne faiblit pas en hiver doit la faire soupçonner.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La plus grande : ouvrière de **7 à 15 mm**, reine d’environ **19 mm**. Elle loge son nid dans un **bois humide ou abîmé**, qu’elle évide sans le manger, et rejette une sciure fine au pied de la pièce attaquée. Ses ailés essaiment surtout en **mai et juin**, parfois jusqu’en août. Dans un immeuble, nous la cherchons dans les planchers bas, les cadres de fenêtres et les boiseries proches d’une fuite.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : à Charenton, elle signale un bois qui prend l’eau, cadre de fenêtre, plancher de cave ou abri de cour.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite fourmi **brun foncé**, elle vit sous les **pavés**, les **dalles** et en bordure des pelouses, où elle laisse de petits tas de sable fin. Elle reste à l’extérieur et ne se signale chez vous qu’au contact direct d’un seuil ou d’une fissure de dallage, en rez-de-chaussée sur cour ou sur jardin.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : brun foncé, elle peuple les joints des allées pavées et des terrasses, dans les squares comme dans les cours.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Charenton-le-Pont : ce que la pierre, l’eau et le chauffage changent',
    paras: [
      'Le nom de Charenton viendrait, d’après Wikipédia, d’un radical très ancien, **kal** ou **kar**, qui désigne la pierre : on extrayait au bourg des Carrières une pierre de liais. Le sous-sol garde d’**anciennes carrières**, dont une partie, sous le square Jules-Noël, a encore été comblée en 2021. Pour les fourmis, cet héritage se traduit de façon très concrète : caves profondes, vieux murs de moellons, joints creusés par le temps. Ce sont des fentes où nicher et des passages vers le rez-de-chaussée.',
      'Météo-France classe la commune en climat **océanique altéré**, avec une faible pluviométrie, notamment au printemps, et un hiver froid. Au printemps, les colonies de plein air reprennent vite leur activité et partent en quête de sucre : c’est la saison des files sur les rebords de fenêtre et les seuils. L’hiver, elles se font oublier. Ce contraste fournit un indice précieux : une piste qui ne faiblit pas en décembre, dans un appartement chauffé, oriente vers une espèce installée à l’intérieur, la pharaon en tête.',
      'La ville est coupée depuis 1848 par la **tranchée du chemin de fer** qui part de la gare de Lyon, et séparée de ses rivières par l’**autoroute A4** et ses dix voies, ouverte au début des années 1970. Leurs talus et plates-bandes sont des terres sèches que colonisent la fourmi des gazons et la fourmi noire. Une colonie n’entre pourtant chez vous que si elle trouve un passage ouvert et de quoi manger.',
      'Le centre a conservé, près de l’hôtel de ville et de l’église, un ensemble architectural cohérent ; le bourg était même entouré d’une fortification jusqu’en 1734, sur le tracé des actuelles rues Gabriel-Péri et de la Mairie. Dans les immeubles anciens, les fourmis empruntent des chemins que le béton récent n’offre pas : planchers de bois, doublages, gaines rajoutées au fil des rénovations. Nous y suivons la piste jusqu’à la cave s’il le faut.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Charenton-le-Pont (94220) : notre méthode, de la photo au contrôle',
    etapes: [
      { t: 'Une photo pour commencer', x: 'Photographiez une ouvrière près d’une pièce de monnaie, puis l’endroit où passent les fourmis. Nous en déduisons l’espèce probable et vous annonçons le tarif avant de nous déplacer : **dès 120 € TTC** pour un appartement, sur devis gratuit pour un commerce, une copropriété ou un local ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Remonter la file', x: 'Le technicien suit les ouvrières à rebours jusqu’à leur porte d’entrée : prise électrique, joint d’évier, rail de fenêtre, coffre de volet, plinthe décollée, passage de colonne. En étage, il inspecte le balcon et ses jardinières ; au rez-de-chaussée, la cour, les dalles et le pied de façade.' },
      { t: 'Un gel que la colonie partage', x: 'Nous déposons de petites gouttes d’un **gel appât professionnel choisi pour l’espèce** sur le trajet des ouvrières. Elles l’emportent au nid et le partagent jusqu’à la reine : c’est ce qui permet l’élimination de la colonie. Si le nid est à portée, sous une dalle ou dans une boiserie, il reçoit en plus un traitement ciblé. Nos techniciens sont certifiés **Certibiocide**.' },
      { t: 'Fermer, vérifier, garantir', x: 'Nous colmatons ce qui peut l’être et vous montrons le reste. L’effet se voit en général sous **48 h** ; une colonie bien installée peut demander plusieurs semaines, et nous repassons si besoin. **Garantie 1 an**, attestation pour votre propriétaire, votre syndic ou un contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Charenton-le-Pont (94220) : cinq demandes typiques',
    cas: [
      { t: 'Une colonne qui descend du balcon', x: 'Au troisième étage, des fourmis noires traversent la cuisine depuis la porte-fenêtre. Le nid se trouve dans la grande jardinière du balcon. Nous posons le gel sur leur trajet, traitons la terre du bac, et vous conseillons d’écarter le pot du mur et du rebord de fenêtre.' },
      { t: 'Des fourmis blondes autour de la baignoire en hiver', x: 'Elles sortent d’un joint de carrelage et d’une prise, et la voisine du dessus en voit aussi. La pharaon est le premier suspect : gel posé dans les fentes, aucune pulvérisation, et un compte rendu à transmettre au syndic pour traiter en même temps les logements concernés.' },
      { t: 'La réserve d’un commerce de bouche', x: 'Une file longe une réserve jusqu’au sucre. Le traitement a lieu après la fermeture : appâts placés loin des denrées, point sur le stockage et attestation pour les contrôles d’hygiène.' },
      { t: 'Des ailés qui sortent d’un cadre de fenêtre', x: 'Au printemps, de grandes fourmis ailées apparaissent au même endroit du séjour, et un peu de sciure tombe sous l’appui. Une colonie de charpentières occupe le bois humide. Nous traitons la galerie et vous montrons d’où vient l’eau : condensation, joint de vitrage, gouttière.' },
      { t: 'Une terrasse de rez-de-chaussée envahie', x: 'Cônes de sable entre les dalles et fourmis sous la porte-fenêtre : la colonie vit sous la terrasse. Appât devant le seuil, joint refait, et rien de répandu sur le reste du dallage, où les fourmis ne gênent pas.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Charenton-le-Pont : qui règle la note, locataire, bailleur ou syndic ?',
    paras: [
      'D’après Wikipédia, Charenton comptait en 2019 **24,34 %** de logements sociaux parmi ses résidences principales. Locataires du parc social ou privé, copropriétaires, syndics : la question se pose à chacun. La règle de base vient de l’article 6 de la loi du 6 juillet 1989 : le bailleur doit fournir un logement **décent**, ce qui, selon service-public.fr, exclut la présence d’animaux nuisibles et de parasites.',
      'Une infestation antérieure à votre entrée dans les lieux, ou liée à un défaut du bâtiment (boiserie pourrie, joints béants, infiltration), relève en principe du **propriétaire**. Si la colonie se répand dans plusieurs appartements, ce qui peut arriver avec la pharaon, ou sort des parties communes, l’intervention globale revient au **syndic** ou au **bailleur** ; la désinsectisation des parties communes fait partie des charges récupérables. Une petite piste apparue en cours de bail et limitée à votre cuisine reste en principe à vos frais.',
      'Propriétaire occupant, vous commandez vous-même le traitement ; commerçant ou restaurateur, vous devez prouver la maîtrise des nuisibles prévue par le règlement (CE) 852/2004. Notre attestation consigne l’espèce, les zones traitées et les entrées relevées, de quoi appuyer un courrier à votre bailleur ou au conseil syndical ([nuisibles en location et en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel prix pour se débarrasser des fourmis dans un appartement à Charenton-le-Pont ?', a: 'Le traitement démarre à **120 € TTC** pour un appartement. Commerce, copropriété, terrasse ou local professionnel : devis gratuit, établi à partir de vos photos et envoyé avant tout déplacement ([détail des tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'J’habite au cinquième étage à Charenton : d’où peuvent venir mes fourmis ?', a: 'Deux pistes. Si elles sont noires et mesurent 3 à 5 mm, cherchez une jardinière, un bac ou un balcon fleuri, chez vous ou chez un voisin : la colonie y niche et les ouvrières longent la façade. Si elles sont minuscules et jaune pâle, elles vivent probablement dans l’immeuble lui-même, dans les gaines et les cloisons. Une photo suffit à trancher.' },
    { q: 'Notre immeuble de l’avenue de Gravelle a des fourmis à plusieurs étages : comment s’organiser ?', a: 'Signalez-le au syndic par écrit, en précisant les étages touchés et en joignant des photos. Si l’espèce circule dans les gaines, traiter un seul logement la repousse chez le voisin. Nous proposons un passage coordonné, logement par logement puis dans les parties communes, avec une attestation pour chaque appartement.' },
    { q: 'Les tours du quartier Bercy sont-elles davantage exposées aux fourmis ?', a: 'Aucune donnée ne permet de l’affirmer. Ce qui compte, ce n’est pas la hauteur, mais le chauffage continu et les gaines qui relient les logements. Dans tout immeuble chauffé, une fourmi jaune pâle active en hiver doit faire penser à la pharaon ; une fourmi noire en étage, à un balcon fleuri. Le diagnostic se fait logement par logement.' },
    { q: 'Je tiens un restaurant près de Bercy 2 : intervenez-vous hors des heures de service ?', a: 'Oui, tôt le matin, tard le soir ou le jour de fermeture, en véhicule banalisé si vous le souhaitez, y compris en urgence. Notre exterminateur place le gel loin des denrées et des plans de travail, puis vous remet une attestation pour les contrôles prévus par le règlement (CE) 852/2004.' },
    { q: 'Mon immeuble repose sur d’anciennes carrières : cela attire-t-il les fourmis ?', a: 'Pas directement. Ce sont les caves anciennes, les murs de moellons et leurs joints creux qui leur offrent des abris, et les fuites qui entretiennent un bois humide propice à la charpentière. Signalez-nous une cave qui reste mouillée ou des boiseries qui se ramollissent : nous les inspectons pendant la visite.' },
    { q: 'Je vis côté quais, entre la Marne et l’A4 : le bord de l’eau amène-t-il des fourmis ?', a: 'Rien ne permet de le dire. L’humidité joue surtout pour la charpentière, qui choisit un bois mouillé ou abîmé : si votre immeuble a connu une infiltration, contrôlez les boiseries basses et les caves. Pour les autres espèces, ce sont les passages ouverts et la nourriture accessible qui décident.' },
    { q: 'Ma loggia de rez-de-chaussée donne sur un square : comment empêcher les fourmis d’entrer ?', a: 'Gardez une bande nette entre la pelouse et votre seuil, sans pot ni paillage contre le mur, refaites le joint sous la porte-fenêtre et ne laissez pas de gamelle dehors. Si une colonne entre malgré tout, le traitement se limite au seuil, à l’appât.' },
    { q: 'Je loue un studio près du métro Liberté et j’ai des fourmis dans la kitchenette : que faire ?', a: 'Prévenez votre propriétaire par écrit, photos à l’appui, et rangez sucre, céréales et fruits dans des boîtes fermées. Si vous réglez vous-même l’intervention, un studio se traite **dès 120 € TTC**, avec une attestation pour votre dossier.' },
    { q: 'Mon commerce du centre a une cave en sous-sol : faut-il l’inclure dans le traitement ?', a: 'Si la piste y descend, oui. Les fourmis qui montent d’une cave suivent les murs, les tuyaux et les escaliers ; nous remontons ce trajet, traitons à la source et refermons les passages vers la boutique. Une cave humide garnie d’étagères en bois mérite aussi un coup d’œil pour la charpentière.' },
    { q: 'Peut-on traiter des fourmis installées dans une jardinière de balcon ?', a: 'Oui. Nous traitons la terre du bac où niche la colonie, posons le gel sur le trajet des ouvrières et vous montrons comment écarter le pot de la façade. Laissez ensuite le gel en place, sans le rincer.' },
    { q: 'Des fourmis volantes sont entrées par la fenêtre : y a-t-il un nid chez moi ?', a: 'Pas nécessairement : au printemps et en été, reines et mâles quittent leur colonie pour essaimer, et ils peuvent venir d’un square ou d’un toit voisin. Le signal d’alarme, ce sont des ailés qui sortent plusieurs jours de suite du même point à l’intérieur, plinthe, placard ou cadre de fenêtre ([fourmis volantes dans la maison](/blog/fourmis-volantes-maison)).' },
    { q: 'Intervenez-vous en urgence à Charenton un soir de semaine ou un dimanche ?', a: 'Oui, nous travaillons tous les jours, soirées et week-ends compris. Une cuisine professionnelle avant un contrôle ou une chambre d’enfant envahie passent en priorité. Appelez le **07 68 07 72 19** ou envoyez une photo par WhatsApp.' },
    { q: 'Pourquoi la bombe insecticide ne règle-t-elle rien ?', a: 'Selon l’université de Californie, la pulvérisation tue les ouvrières qu’elle atteint sans toucher le nid ; les diffuseurs automatiques, d’après l’université du Kentucky, n’atteignent pas les insectes cachés. La reine continue de pondre, et l’insecticide resté sur la piste détourne ensuite les fourmis de notre appât.' },
    { q: 'Combien de jours avant de ne plus voir de fourmis ?', a: 'Le résultat se voit en général sous **48 h**. Les chercheurs de l’université de Californie comptent 5 à 10 jours pour une baisse nette avec un appât, et plusieurs semaines pour venir à bout d’une colonie entière. Des fourmis groupées sur le gel les premiers jours, c’est le signe qu’elles l’emportent.' },
    { q: 'Que faut-il préparer avant votre arrivée ?', a: 'Rangez les aliments sucrés dans des boîtes fermées, dégagez l’accès sous l’évier et derrière l’électroménager, et surtout ne nettoyez pas la piste : le technicien en a besoin pour remonter jusqu’à l’entrée.' },
    { q: 'Le gel pose-t-il problème avec un chat ou un jeune enfant ?', a: 'Les quantités déposées sont infimes et logées dans des fentes, derrière les meubles ou dans des boîtiers fermés, hors d’atteinte. Prévenez-nous dès l’appel : le technicien choisit ses emplacements en conséquence et vous les indique avant de partir.' },
    { q: 'Fourmi ou petit cafard : comment faire la différence dans une cuisine ?', a: 'La fourmi a une taille de guêpe, très étranglée, des antennes coudées, et suit un trajet régulier, en colonne. Le jeune cafard est aplati, plus large, sans étranglement, et file se cacher à la lumière. Si c’est un cafard, la méthode change : voir [cafards à Charenton-le-Pont](/cafards/charenton-le-pont).' },
    { q: 'Intervenez-vous dans les communes qui touchent Charenton ?', a: 'Oui, dans les cinq : [Ivry-sur-Seine](/fourmis/ivry-sur-seine), [Alfortville](/fourmis/alfortville), [Maisons-Alfort](/fourmis/maisons-alfort), [Saint-Maurice](/fourmis/saint-maurice) (notre base) et Paris, côté [12e arrondissement](/fourmis/paris-12).' },
    { q: 'Comment obtenir un devis pour un traitement anti-fourmis à Charenton-le-Pont ?', a: 'Par WhatsApp, avec une photo de la fourmi et une de son trajet, ou par téléphone au **07 68 07 72 19**. Vous recevez l’espèce probable, la méthode prévue et un prix écrit, sans frais et sans engagement.' },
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
      titre: 'Se débarrasser des fourmis à Charenton-le-Pont (94220) : 7 repères',
      points: [
        '**Prix** : dès 120 € TTC en appartement ; commerce, copropriété et terrasse sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**En étage** : une fourmi noire vient en général d’un balcon fleuri, une fourmi jaune pâle de l’immeuble lui-même.',
        '**L’hiver** : une piste active dans un logement chauffé oriente vers la pharaon.',
        '**La sciure** au pied d’une boiserie signale la charpentière et un bois humide.',
        '**Gel appât** rapporté à la reine ; ni bombe ni fumigène avant notre passage.',
        '**Copropriétés** : traitement coordonné des logements touchés, attestation pour chacun.',
        '**Garantie 1 an**, 7j/7, au départ de Saint-Maurice, la commune voisine.',
      ],
    },
    barometre: 'Les tailles, durées et délais cités sur les fourmis viennent d’universités et d’encyclopédies, les chiffres sur Charenton de l’Insee et de Wikipédia : tout est listé en bas de page. Une file vers le sucrier ? Lisez aussi [fourmis dans la cuisine : comment s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    interventionNote: 'Pas certain qu’il s’agisse de fourmis ? Répondez à quelques questions dans notre [outil d’identification](/identifier-nuisible), ou consultez notre page [traitement des fourmis](/services/fourmis) pour le détail de la méthode.',
    methodes: {
      titre: 'Gel, nid, joints et balcons : nos réponses aux fourmis à Charenton',
      intro: 'Une colonie de balcon, une pharaon dans les gaines d’un immeuble, une charpentière dans un cadre de fenêtre : trois cas qui n’appellent pas les mêmes gestes.',
      items: [
        { t: 'Le bon gel pour la bonne espèce', x: 'Certaines fourmis recherchent le sucre, d’autres les protéines ou les graisses, et leurs goûts varient avec la saison. Le gel est choisi en conséquence, posé en gouttes sur le trajet, puis transporté et partagé dans le nid.' },
        { t: 'Le nid traité quand on l’atteint', x: 'Terre d’une jardinière, dessous de dalle, cadre de fenêtre creusé : quand le nid est accessible, le technicien **Certibiocide** le traite directement, en plus de l’appât.' },
        { t: 'Les passages refermés', x: 'L’université du Kentucky conseille de suivre la piste puis de calfeutrer seuils, bas de fenêtres et traversées de tuyaux ou de câbles. Dans un immeuble, nous y ajoutons les passages de colonnes et les prises.' },
        { t: 'Les balcons et les abords', x: 'L’université de Californie recommande d’éloigner végétation et paillage des murs. En ville, cela revient à écarter les jardinières des façades et des rebords de fenêtre, et à ne pas laisser un massif toucher un seuil.' },
        { t: 'Pas de pulvérisation sur la piste', x: 'Une bombe ou un fumigène donnent une impression de propreté pour quelques jours, mais laissent le nid intact et éloignent les ouvrières de l’appât.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Charenton-le-Pont : six raisons de confier le traitement à notre société de désinsectisation',
      items: [
        { t: 'Un prix annoncé avant', x: 'Dès 120 € TTC pour un appartement ; ailleurs, devis gratuit sur photo.' },
        { t: 'Des voisins immédiats', x: 'Notre base est à Saint-Maurice, la commune limitrophe : revenir contrôler ne pose aucun problème.' },
        { t: 'L’immeuble compris', x: 'Gaines, colonnes, balcons : nous savons où une piste passe d’un logement à l’autre.' },
        { t: 'L’espèce identifiée', x: 'Pharaon, fourmi noire, charpentière ou fourmi des gazons : à chacune son appât.' },
        { t: 'La reine pour cible', x: 'Nous visons l’élimination de la colonie, pas un carrelage propre quelques jours.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits professionnels, petites doses placées hors de portée.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Charenton : bons réflexes et erreurs à éviter',
      faire: [
        'Mettre **sucre, sirop, gâteaux** et fruits mûrs dans des boîtes fermées.',
        'Retirer la **gamelle** de l’animal entre les repas.',
        'Repérer l’endroit exact où la **file** disparaît.',
        'Photographier une fourmi à côté d’une **pièce** de monnaie.',
        'Demander aux **voisins** du dessus et du dessous s’ils en voient aussi.',
      ],
      eviter: [
        'Vider une **bombe** insecticide sur la file.',
        'Faire tourner un **fumigène** dans le logement.',
        'Laver la piste à l’**eau de Javel** juste avant le rendez-vous.',
        'Disperser des **pièges du commerce** dans chaque pièce.',
        'Reboucher le trou d’entrée avant que le technicien l’ait vu.',
      ],
      note: 'Envie de comprendre ce qui se passe dans le nid ? Notre article [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) explique le rôle de la reine.',
    },
    tarifsIntro: 'À Charenton-le-Pont, le prix du traitement dépend de l’espèce, du nombre de pièces touchées et de la présence d’un balcon, d’une terrasse ou de parties communes à inclure. Nous le fixons sur photo, avant de venir.',
    garantie: {
      titre: 'Des fourmis reviennent à Charenton ? Comment joue notre garantie',
      paras: [
        'Un retour a toujours une raison : une jardinière voisine qui abrite une autre colonie, un appartement du même immeuble resté sans traitement, un cadre de fenêtre encore humide, ou une pulvérisation faite pendant que l’appât agissait.',
        'Pendant **un an**, si la même espèce revient dans les zones traitées, nous revenons constater, cherchons la cause et complétons le traitement. Quand la colonie vient d’une gaine commune ou d’un logement voisin, notre constat écrit vous aide à obtenir une intervention du syndic.',
      ],
    },
    pros: {
      titre: 'Professionnels et copropriétés de Charenton-le-Pont : notre plan anti-fourmis',
      intro: 'Centre commercial, commerces de bouche, grandes copropriétés : à chaque site ses horaires et ses contraintes, et à chaque passage un compte rendu écrit.',
      items: [
        { t: 'Restaurants et commerces de bouche', x: 'Du centre au quartier Bercy : passage hors service, gel loin des denrées, attestation pour les contrôles du règlement (CE) 852/2004.' },
        { t: 'Syndics et bailleurs', x: 'Logements touchés traités le même jour puis parties communes, indispensable face à la pharaon ; compte rendu par appartement.' },
        { t: 'Boutiques et réserves', x: 'Réserves, locaux techniques et seuils : traitement discret, véhicule banalisé sur demande.' },
        { t: 'Bureaux et locaux d’activité', x: 'Salles de pause et kitchenettes traitées en dehors des heures de travail, compte rendu daté.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder les fourmis dehors à Charenton',
      items: [
        { t: 'Les balcons', x: 'Jardinières écartées de la façade et des rebords, soucoupes vidées, feuilles mortes ramassées.' },
        { t: 'Les joints', x: 'Seuils, plinthes, tour d’évier et passages de tuyaux refaits ou mastiqués.' },
        { t: 'Les boiseries', x: 'Fuites réparées, cadres de fenêtre surveillés, bois pourri remplacé : la charpentière cherche le bois humide.' },
        { t: 'La cuisine', x: 'Miettes et traces de sucre essuyées, fruits rangés, poubelle sortie chaque soir.' },
        { t: 'L’immeuble', x: 'Toute nouvelle piste dans un hall ou une gaine signalée au syndic sans attendre.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Charenton-le-Pont (94220) : notre société de désinsectisation intervient vite',
      paras: [
        'Restaurant à quelques heures d’un contrôle, fourmis dans un lit d’enfant, ailés qui sortent par dizaines d’un cadre de fenêtre : ces **urgences** passent devant, soirées et week-ends compris.',
        'Un appel au **07 68 07 72 19** ou une photo par WhatsApp, et nous vous proposons un prix et un créneau. L’**exterminateur** part de Saint-Maurice, la commune d’à côté, avec des appâts adaptés aux quatre espèces que l’on rencontre en ville.',
      ],
    },
    mairieNote: 'À Charenton-le-Pont, des fourmis qui sortent d’un hall, d’une cave commune ou d’une gaine relèvent du syndic ou du bailleur : écrivez-lui d’abord. Une colonie dans un square ou un équipement municipal concerne les services de la ville.',
  },
}

export default fiche
