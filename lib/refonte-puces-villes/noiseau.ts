// Puces à Noiseau : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/noiseau.txt (extrait Wikipédia), article Wikipédia complet
// (maquettes/outils/derat-blocs/wiki/noiseau.txt : communes limitrophes, population âgée, projet de bulbes) et infos.py ;
// faits sur les puces : lib/refonte-puces-commun.ts.
// Limitrophes (Wikipédia) : Ormesson-sur-Marne, La Queue-en-Brie, Sucy-en-Brie.
// Écarté : population de 1962 et 1976, chiffres Insee sur les logements (absents de l’extrait Wikipédia), distance depuis Saint-Maurice.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94053', 'Noiseau')
const WIKI = wiki('Noiseau', 'plateau briard, bois Notre-Dame, ru de la Fontaine de Villiers et Morbras, communes limitrophes, vieux village, lotissements des années 1920, ferme, population âgée, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Pavillon des années 1920 au bord de la départementale, maison de brique du vieux village, jardin adossé au bois Notre-Dame ou ouvert sur les champs du plateau briard : à Noiseau, les puces ne passent pas par la même porte d’une rue à l’autre. Nous cherchons d’abord la vôtre, puis notre traitement vise les sols, les tissus et chaque recoin où se cachent les larves.',
  societe: {
    titre: 'Société de désinsectisation à Noiseau (94880) : chasser les puces de la maison, pas seulement du pelage',
    paras: [
      'Le chat se gratte, vous lui posez une pipette, le calme revient une semaine, puis les sauts reprennent sur le carrelage de la cuisine. Ce scénario a une explication simple : sur cent puces d’un foyer touché, cinq environ (**5 %**) vivent sur l’animal ; les quatre-vingt-quinze autres (**95 %**) sont dispersées, sous forme d’œufs, de larves et de cocons, dans la maison. Notre **société de désinsectisation** s’attaque à cette part invisible, celle qu’aucun vétérinaire ne peut atteindre depuis son cabinet.',
      'Avec **4 628 habitants** répartis sur **4,59 km²** (Insee), Noiseau occupe un morceau du plateau briard, entre le bois Notre-Dame, au sud, et le Morbras, au nord. Wikipédia y décrit un ancien village de laboureurs et de vignerons qui s’est agrandi par lotissements, à partir des années 1920, le long de la départementale 136. Haies, abris de jardin, champs et lisières forestières : chats, rongeurs et petite faune y trouvent mille endroits où semer des puces.',
      'Depuis **Saint-Maurice**, nos techniciens **Certibiocide** se rendent à Noiseau tous les jours de la semaine, samedi, dimanche et fin de journée compris. Lorsqu’un rongeur explique les piqûres, la suite passe par la [dératisation à Noiseau](/deratisation/noiseau) ou par notre page [souris à Noiseau](/souris/noiseau). Des boutons alignés sur le haut du corps au réveil évoquent plutôt une autre bête : voyez alors les [punaises de lit à Noiseau](/punaises-de-lit/noiseau).',
    ],
  },
  chiffres: [
    { valeur: '1 009 hab/km²', texte: 'à Noiseau (4 628 habitants pour 4,59 km²) : une densité modérée, faite de maisons entourées de jardins, où les chats passent d’une clôture à l’autre sans demander la permission.', source: GEO },
    { valeur: '18,8 %', texte: 'des Noiséens avaient plus de 64 ans en 2023 (15,4 % dans le Val-de-Marne), selon Wikipédia : pour une personne âgée qui vit avec un chat, nous adaptons les consignes d’aspiration qui suivent le passage.', source: WIKI },
    { valeur: '95 %', texte: 'des puces d’une habitation infestée vivent dans le décor et non sur l’animal : rainures du plancher, tapis, coussins, fond du panier. Une pipette seule laisse ce stock intact.', source: WIKI_FELIS },
    { valeur: '25 œufs', texte: 'par jour : c’est la ponte d’une seule femelle de puce du chat, qui en laisse de 1 000 à 2 000 avant de mourir. Chaque semaine perdue se paie en tapis colonisé.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Noiseau : vieux village, ferme, bois, départementale et plateau, cinq terrains à part',
    intro: 'Sur ses 4,59 km², Noiseau réunit un noyau villageois ancien, une ferme de pierre, une longue lisière forestière, des rues de pavillons nées entre les deux guerres et des champs ouverts sur le plateau. Les puces n’arrivent pas de la même façon dans chacun de ces décors : voici ce que nous examinons en priorité, secteur par secteur.',
    zones: [
      {
        nom: 'Le vieux village autour de la rue Léon-Bresset',
        texte: 'D’après Wikipédia, c’est le long de la **rue Léon-Bresset** que s’est organisé le vieux village, prolongé par la **rue Alexandre-Millard** et la **rue du Général-de-Gaulle** en direction d’Ormesson-sur-Marne. L’église, reconstruite vers 1840, et l’ancienne mairie-école en restent les repères. Dans une maison de cet âge, un plancher aux lames disjointes, un escalier de bois ou une remise au fond de la cour offrent à la larve, qui fuit la lumière, des abris de premier choix. Notre technicien y suit chaque jointure, et pas uniquement la pièce où dort l’animal.',
        photo: photoVille('noiseau', 'rue-leon-bresset.jpg', 'Maisons de brique et pavillons à toits de tuiles rue Léon-Bresset dans le vieux village de Noiseau', 'La **rue Léon-Bresset**, axe historique du village : sous un vieux plancher noiséen, une larve de puce trouve des fentes à sa mesure.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_L%C3%A9on_Bresset_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'La ferme du château et la descente vers le vallon',
        texte: 'Avec ses bâtiments de pierre tout en longueur, la **ferme du château** évoque le Noiseau agricole, celui du blé et de la betterave décrit par Wikipédia. Depuis la ferme, la pente de la **rue du Général-de-Gaulle** conduit jusqu’à l’endroit, nettement plus bas, où Noiseau touche à la fois Sucy-en-Brie et Ormesson-sur-Marne. Des bâtiments agricoles attirent par nature souris et chats de cour, deux transporteurs de puces. Qu’un de ces chats fasse la sieste sous votre terrasse, et votre chien ramassera ses œufs.',
        photo: photoVille('noiseau', 'ferme-du-chateau.jpg', 'Les longs bâtiments en pierre de la ferme du château à Noiseau', 'La **ferme du château** : autour des bâtiments agricoles, chats et souris peuvent servir de taxi aux puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Ch%C3%A2teau_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Bois Notre-Dame : la lisière sud',
        texte: 'Wikipédia le précise : la bordure sud de Noiseau, c’est le **bois Notre-Dame**. Ses allées, comme l’**allée Dauphine**, attirent promeneurs et chiens dès les beaux jours. Le chemin lui-même pose peu de difficultés ; ce sont les sous-bois humides, les tas de feuilles et les abords des terriers qui hébergent la faune sauvage, que le centre américain d’information sur les pesticides (NPIC) compte parmi les sources possibles de puces. Un antiparasitaire à jour pour le chien et un fond de parcelle dégagé côté bois réduisent nettement l’exposition.',
        photo: photoVille('noiseau', 'derat-bois-notre-dame.jpg', 'L’allée Dauphine dans le bois Notre-Dame, à Noiseau', 'L’**allée Dauphine**, dans le bois Notre-Dame : les sous-bois humides abritent une faune qui peut transporter des puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Dauphine_-_Noiseau_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Avenue Pierre-Mendès-France et lotissements de l’entre-deux-guerres',
        texte: 'La D136, baptisée **avenue Pierre-Mendès-France**, traverse la commune. C’est le long de cette départementale que sont apparus, dans les années 1920, trois lotissements, **Les Jardins de Noiseau**, **La Haute Borne** et **La Fontaine de Villiers**, rapporte Wikipédia : de modestes pied-à-terre bâtis par des familles venues de province, restées attachées au jardinage. Une haie épaisse exposée au nord, un abri de jardin où dort un chat, une niche contre un mur frais : voilà les coins où les jeunes puces survivent, alors que le soleil les dessèche sur une pelouse dégagée.',
        photo: photoVille('noiseau', 'derat-avenue-mendes-france.jpg', 'L’avenue Pierre-Mendès-France bordée de maisons, de murets et de haies, à Noiseau', 'L’**avenue Pierre-Mendès-France** : derrière murets et haies, chaque jardin peut cacher un coin d’ombre propice aux puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Pierre_Mend%C3%A8s_France_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Plateau agricole, du côté de La Queue-en-Brie',
        texte: 'Vu depuis la route de La Queue-en-Brie, Noiseau apparaît derrière ses champs : la commune occupe le **plateau briard**, et ses quartiers habités s’étagent de 100 à 113 mètres d’altitude, selon Wikipédia. Les maisons du bord des cultures ont pour voisins immédiats les petits rongeurs des champs, capables de chercher refuge dans un garage, une remise ou un sous-sol. Or une souris installée sous votre toit peut y introduire ses puces (NPIC). Sans animal à la maison, c’est la première piste que nous creusons.',
        photo: photoVille('noiseau', 'noiseau-vu-du-plateau.jpg', 'Noiseau vu depuis La Queue-en-Brie, derrière un champ de colza en fleurs', 'Noiseau vu du plateau : en bordure des cultures, un rongeur réfugié au garage peut introduire des puces dans la maison.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Noiseau_vu_depuis_la_Queue-en-Brie.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Noiseau : quatre images pour reconnaître l’intrus',
    intro: 'On voit rarement la puce elle-même : plutôt un point sombre qui s’éclipse d’un bond, un chien agité, des boutons aux mollets. Comparez avec ces photos, ou envoyez-nous un cliché sur WhatsApp pour une confirmation gratuite.',
    items: [
      {
        nom: 'L’adulte, brun et minuscule',
        texte: 'Longue de 1 à 3 mm, brun sombre, privée d’ailes, elle a un corps aplati latéralement, à la manière d’une lame, qui lui permet de filer entre les poils (NPIC). Un seul bond l’élève à **18 cm** et la projette à **33 cm**. Sur nos chiens et nos chats, la puce du chat domine : plus de 90 % des spécimens récoltés. Celles que vous voyez ne pèsent que **5 %** de la colonie ; œufs, larves et cocons forment le gros de la troupe, au sol.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** : dans une maison de Noiseau, elle bondit du tapis du salon jusqu’aux chevilles.' },
      },
      {
        nom: 'La larve, cachée sous le panier',
        texte: 'Blanchâtre, allongée, dépourvue de pattes, elle fuit la lumière et reste toujours au sol. Elle forme **35 %** d’une population et se loge sous le panier, dans l’épaisseur du tapis ou entre deux lames de parquet. L’aspirateur, efficace sur les œufs (environ neuf sur dix retirés d’une moquette), ne capture que **15 à 27 %** des larves : c’est le produit appliqué sur les sols qui les empêche d’aller au bout de leur croissance.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un salon noiséen, elle vit dans l’épaisseur du tapis, jamais sur le chien.' },
      },
      {
        nom: 'Le cocon, prêt à éclore',
        texte: 'Pour sa dernière mue, la larve tisse un **cocon** discret, vite camouflé par la poussière, contre une plinthe ou sous une commode. L’insecte adulte peut y rester enfermé **jusqu’à 12 mois** si la pièce est fraîche (université de Californie), et l’université du Kentucky note que, dans un logement vide, il retarde parfois sa sortie jusqu’à l’arrivée de nouveaux occupants. D’où la mauvaise surprise de certaines réouvertures après l’hiver.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** alignés contre une plinthe : une maison noiséenne fermée pour l’hiver peut en abriter sans que personne le sache.' },
      },
      {
        nom: 'Les piqûres, au ras des chevilles',
        texte: 'Des papules rouges serrées les unes contre les autres, qui démangent, sur les chevilles et les mollets, parfois derrière les genoux d’un enfant assis par terre : la hauteur du saut explique cette répartition. Pour ne pas confondre avec un moustique ou une punaise de lit, comparez grâce à notre article [distinguer les piqûres de puce, de punaise et de moustique](/blog/piqures-punaise-puce-ou-moustique-difference). Si la zone gonfle ou suinte, demandez conseil à un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : à Noiseau, les jambes des enfants qui jouent sur le tapis sont visées en premier.' },
      },
    ],
  },
  local: {
    titre: 'Puces à Noiseau : jardins, lisières, champs et maisons fermées, les quatre scénarios du quotidien',
    paras: [
      'Premier scénario, celui des jardins. À Noiseau, les parcelles se touchent, séparées par des haies, des palissades et des murets que les chats franchissent d’un saut. Un chat du quartier qui fait la sieste sous votre terrasse ou dans l’abri à outils y laisse tomber des œufs ; les larves grandissent dans la terre fraîche ou dans un vieux coussin oublié, et votre chien, en reniflant, ramène les jeunes adultes à l’intérieur. D’après le NPIC, les rayons du soleil font sécher les jeunes stades : ce sont les recoins ombragés et humides qu’il faut surveiller, pas la pelouse en plein midi.',
      'Deuxième scénario, les lisières. La commune est cernée de verdure : le bois Notre-Dame au sud, le Morbras au nord, le ru de la Fontaine de Villiers à l’ouest, qui marque la limite avec Sucy-en-Brie vers 70 mètres d’altitude. Ces abords humides hébergent une faune sauvage, et rongeurs comme animaux sauvages peuvent apporter des puces (NPIC). Un terrain en fond de vallon ou adossé à la forêt mérite donc une vigilance particulière.',
      'Troisième scénario, les rongeurs. Entre champs du plateau, bois et jardins, souris et mulots ne manquent pas d’abris. Lorsque l’un d’eux s’installe dans un sous-sol, un garage ou des combles, il peut y introduire des puces, et ce sont les habitants qui se font piquer, parfois sans aucun animal à la maison. Notre article [puces dans une maison sans animal](/blog/puces-maison-sans-animal) passe ces pistes en revue ; si des crottes ou des grattements confirment la présence d’un rongeur, la [dératisation à Noiseau](/deratisation/noiseau) vient compléter notre traitement.',
      'Quatrième scénario, la maison restée fermée. Les premiers lotissements de Noiseau étaient des pied-à-terre que leurs propriétaires utilisaient en résidence secondaire, raconte Wikipédia ; aujourd’hui, une succession, une vente ou un long séjour ailleurs laissent parfois une maison vide des mois durant. Quand le précédent habitant possédait un chat, ses puces peuvent dormir en cocon et guetter les nouveaux venus (université du Kentucky). La saison, elle, joue surtout au jardin : de l’œuf à l’adulte, il faut de **12 à 174 jours**, la température et l’hygrométrie réglant la vitesse ; sous un toit chauffé, la croissance continue en plein hiver.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Noiseau (94880) : quatre temps, de l’appel au suivi',
    etapes: [
      { t: 'Quelques questions, une photo', x: 'Chien, chat, lapin ? Date d’emménagement ? Absence récente, meuble récupéré, souris entrevue au garage ? Vos réponses orientent déjà l’enquête. Sur le cliché d’un insecte, de vos boutons ou du couchage de l’animal, nous confirmons la présence de puces et chiffrons le traitement : **dès 120 € TTC** en appartement, une maison se chiffrant sur devis ([détail des tarifs du traitement anti-puces](/tarifs/puces)).' },
      { t: 'La visite de la maison, du sous-sol aux combles', x: 'Sur place, notre technicien repère d’abord le coin où l’animal se couche, puis retrace ses allées et venues : sofa, chambres, marches, véranda. Dans une maison de Noiseau, il descend au sous-sol, ouvre le garage, regarde l’abri de jardin et, si un accès existe, les combles, où un rongeur a pu s’installer. Lampe en main, il examine les fentes du parquet, les plinthes, les tapis et les textiles.' },
      { t: 'L’application : produit au sol, vapeur sur les tissus', x: 'Sols, plinthes, tapis et tissus d’ameublement reçoivent un **insecticide professionnel couplé à un régulateur de croissance** : il tue les puces adultes et fige œufs et larves à leur stade. Un appareil à **vapeur sèche** prend ensuite le relais sur le sofa, les coussins et le couchage. Le soin de l’animal reste l’affaire du vétérinaire, nous n’y touchons pas ; en revanche, nous vous aidons à faire coïncider les deux dates.' },
      { t: 'Le suivi des semaines suivantes', x: 'Durant les deux semaines suivantes, d’autres puces vont naître de cocons déjà tissés (université de Californie) : c’est attendu. L’aspirateur doit tourner quotidiennement, ou au moins tous les deux jours, avec un sac aussitôt sorti ; la serpillière bien mouillée attendra. Toujours des puces passé **4 semaines** ? Téléphonez-nous : sous **garantie 1 an**, nous revenons **si besoin**. Une attestation vous est remise pour un bailleur ou un syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Noiseau (94880) : cinq scénarios et notre réponse',
    cas: [
      { t: 'Le pavillon racheté après des mois sans occupant', x: 'Un couple achète un pavillon des années 1920 resté vide le temps de la vente. Les anciens propriétaires vivaient avec deux chats. Une semaine après l’emménagement, les enfants ont les jambes constellées de piqûres. Notre traitement couvre chaque sol, le plancher de l’étage et le sous-sol ; la famille suit ensuite la consigne d’aspiration quotidienne, et les dernières sorties de cocons cessent au fil des semaines.' },
      { t: 'Le chien qui court à la lisière du bois', x: 'La promenade du soir passe par le bois Notre-Dame. Une pipette oubliée en plein été, et les puces gagnent le panier, puis le canapé. Le vétérinaire reprend le soin de l’animal, nous assainissons la maison, et la protection du chien est désormais renouvelée à date fixe.' },
      { t: 'Des piqûres sans animal, près des champs', x: 'Une maison en bordure du plateau, aucun animal, mais des piqûres répétées dans la buanderie qui communique avec le garage. Des crottes de souris trouvées derrière l’établi orientent la recherche. Garage et pièces voisines reçoivent le produit ; ensuite, notre intervention [contre les souris à Noiseau](/souris/noiseau) tarit la source.' },
      { t: 'Le chat du voisin sous la terrasse', x: 'Dans le vieux village, un chat du quartier a pris l’habitude de dormir sous une terrasse en bois. Le chat de la maison, pourtant protégé, se gratte de nouveau. Intérieur et dessous accessible de la terrasse sont traités, puis nous conseillons de fermer cet espace.' },
      { t: 'Une habitante âgée et son chat casanier', x: 'Une Noiséenne vit seule avec un chat qui ne sort plus ; les puces sont arrivées avec un fauteuil récupéré chez un proche. L’aspirateur quotidien lui pèse : nous ciblons les pièces de vie et allégeons les consignes.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Noiseau : à qui revient la facture du traitement ?',
    paras: [
      'À Noiseau comme ailleurs, l’occupant propriétaire règle lui-même l’intervention, sans autre interlocuteur. Tout change dès qu’un bail entre en jeu : l’article 6 de la loi du 6 juillet 1989 impose au bailleur de louer un bien sans nuisibles ni parasites, et la fiche de Service-public.fr sur le logement décent compte l’absence d’animaux nuisibles au nombre des exigences.',
      'Concrètement, un locataire piqué dans les jours qui suivent son entrée dans les lieux peut demander au **propriétaire** de prendre la désinsectisation à sa charge. Faites-le par écrit, sans tarder, avec des photos datées des boutons et des insectes. À l’inverse, si les puces surgissent après plusieurs mois et viennent de votre propre animal, la dépense revient en principe à l’occupant.',
      'Si vous vivez dans une copropriété, même petite, et que la source se trouve dans une partie commune (cave, local, cour), c’est au **syndic** d’organiser la désinsectisation de ces espaces, une dépense ensuite répercutée sur les locataires, puisqu’elle figure au rang des **charges récupérables**. Sur notre attestation figurent les pièces désinsectisées et la cause présumée ; notre article [location, copropriété : qui paie les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie) passe chaque situation en revue.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour éliminer les puces d’un logement à Noiseau ?', a: 'Comptez **120 € TTC** au minimum pour un appartement. Une maison, avec son sous-sol, son garage ou son abri, fait l’objet d’un chiffrage gratuit sur photos ou au téléphone ([nos tarifs puces](/tarifs/puces)).' },
    { q: 'Un dimanche ou un soir de semaine, intervenez-vous en urgence à Noiseau ?', a: 'Oui : sept jours sur sept, en fin de journée comme le week-end, nos équipes partent de Saint-Maurice. Nourrisson piqué ou déménagement imminent ? Dites-le, nous réorganisons la tournée.' },
    { q: 'J’habite un pavillon des années 1920 le long de la D136 : les vieux parquets compliquent-ils le traitement ?', a: 'Ils demandent surtout davantage de minutie. Les jointures entre les lames abritent larves et cocons, hors de portée d’un embout large. Le technicien les traite une à une ; de votre côté, glissez l’embout plat de l’aspirateur dans ces fentes quotidiennement, ou un jour sur deux, pendant deux semaines.' },
    { q: 'Mon chien se promène tous les jours au bois Notre-Dame : comment le protéger des puces ?', a: 'Le danger tient moins aux allées qu’aux sous-bois humides, domaine de la faune sauvage. Votre vétérinaire prescrit un antiparasitaire adapté : respectez la date de renouvellement, et passez la main dans le pelage au retour, surtout l’été.' },
    { q: 'Ma maison touche les champs du plateau : les rongeurs peuvent-ils m’apporter des puces ?', a: 'Oui, rongeurs et animaux sauvages peuvent introduire des puces (NPIC). Si vous êtes piqué sans avoir d’animal, cherchez des crottes au garage, au sous-sol ou dans les combles. Nous traitons les pièces touchées, et la [dératisation à Noiseau](/deratisation/noiseau) règle la source.' },
    { q: 'Les chats qui circulent entre les jardins du vieux village sont-ils un risque ?', a: 'Ils peuvent l’être. Un chat non protégé qui somnole dans une remise, sous une terrasse ou contre une haie laisse derrière lui des œufs, que votre propre animal récupère ensuite. Fermez les dessous de terrasse, rangez les vieux coussins et gardez la protection de votre animal à jour.' },
    { q: 'Ma maison ancienne près de l’église a une cave et un escalier de bois : où se cachent les puces ?', a: 'Dans les marches usées, les jointures du plancher, le bas des murs et la cave si l’animal y descend. Nous les traitons une à une, cave comprise.' },
    { q: 'Mon jardin descend vers le ru de la Fontaine de Villiers ou le Morbras : l’humidité favorise-t-elle les puces ?', a: 'Les jeunes stades de la puce supportent mal le soleil et la sécheresse et profitent des coins ombragés et humides (NPIC). Un fond de jardin frais, un tas de bois ou un abri jamais ouvert leur conviennent. Dégagez et aérez ces recoins, d’autant plus si votre animal y dort.' },
    { q: 'Noiseau n’a pas de gare : votre venue est-elle plus compliquée ?', a: 'Non. Seuls des bus desservent la commune, mais nos techniciens viennent en véhicule avec tout le matériel, banalisé sur demande.' },
    { q: 'Je suis âgé et je vis seul avec mon chat : pourrai-je suivre les consignes après le traitement ?', a: 'Nous les adaptons : le technicien désigne les pièces à aspirer en priorité. Si l’aspirateur vous fatigue, un proche ou une aide à domicile peut prendre le relais pendant les deux semaines décisives.' },
    { q: 'Notre maison est restée fermée tout l’hiver : faut-il craindre des puces à la réouverture ?', a: 'Si un animal y vivait avant la fermeture, oui. Les adultes formés restent dans leur cocon au frais, jusqu’à 12 mois, et peuvent attendre le retour des occupants pour sortir. Au premier signe, piqûres aux chevilles ou points noirs qui sautent, contactez-nous avant de réinstaller le panier.' },
    { q: 'Faut-il traiter aussi l’abri de jardin, le garage ou la véranda ?', a: 'Oui, si un animal y dort, si un chat errant s’y abrite ou si des crottes de rongeur y apparaissent : ces espaces entrent alors dans le devis. Débarrassez-les au préalable des vieux tapis, sacs et cartons, qui gardent l’humidité et cachent les larves.' },
    { q: 'Les massifs fleuris et la pelouse de mon jardin peuvent-ils abriter des puces ?', a: 'La commune a lancé un projet de plantation de 46 000 bulbes, d’après Wikipédia, et des fleurs au soleil ne posent aucun souci : la lumière fait sécher les jeunes puces. Méfiez-vous plutôt des haies denses, du pied des murs exposés au nord et du dessous des terrasses, là où un animal se couche.' },
    { q: 'Une semaine après l’intervention, j’aperçois encore des puces : est-ce normal ?', a: 'Oui. Des cocons tissés avant notre arrivée s’ouvrent encore une quinzaine de jours (université de Californie) ; le produit resté sur les sols tue ces retardataires, et l’aspirateur ramasse les œufs restants. Si elles persistent au-delà de **4 semaines**, prévenez-nous : sous **garantie 1 an**, nous repassons si besoin.' },
    { q: 'Les puces sont-elles dangereuses pour mes enfants ou mon animal ?', a: 'Le ténia **Dipylidium caninum** passe à l’animal lorsqu’il ingère une puce pendant sa toilette ; un jeune enfant peut l’attraper, mais rarement. Parlez-en au vétérinaire ou au médecin en cas de doute. Débarrasser la maison des puces interrompt ce cycle.' },
    { q: 'Une bombe insecticide du commerce peut-elle suffire ?', a: 'Non. Selon l’université du Kentucky, les diffuseurs automatiques n’ont pas leur place face aux puces : leur nuage ne pénètre ni les fibres ni les fentes où vivent larves et cocons. Une application ciblée, appareil et produit professionnels à l’appui, reste le travail d’un **exterminateur**.' },
    { q: 'Que faire du linge et du panier de l’animal avant votre venue ?', a: 'Lavez à 60 °C tout ce qui le supporte : plaids, draps, housses, coussin et panier de l’animal. Ce qui ne passe pas en machine recevra la vapeur sèche le jour de l’intervention.' },
    { q: 'Le froid de l’hiver sur le plateau suffit-il à éliminer les puces ?', a: 'Non. Météo-France range la commune dans une région à l’hiver froid, rappelle Wikipédia ; dehors, ce froid ralentit les puces, dont le développement complet demande entre 12 et 174 jours. Mais dans une maison chauffée les sols restent tièdes et l’infestation progresse : attendre le printemps ne règle rien.' },
    { q: 'Intervenez-vous dans les communes voisines de Noiseau ?', a: 'Oui : à [Ormesson-sur-Marne](/puces/ormesson-sur-marne) au nord, à [La Queue-en-Brie](/puces/la-queue-en-brie) à l’est et à [Sucy-en-Brie](/puces/sucy-en-brie), au sud et à l’ouest. Pour le reste du département, consultez la page [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que joindre à ma demande de devis pour Noiseau ?', a: 'Une puce collée sur un bout de scotch, un gros plan des piqûres, le coin où dort l’animal et le revêtement de sol. Ajoutez la surface, le nombre d’étages, la présence d’un sous-sol ou d’un garage, puis écrivez-nous sur WhatsApp ou composez le **07 68 07 72 19** : l’estimation du traitement est gratuite.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Noiseau (94880) : le résumé en sept points',
      points: [
        '**Prix** : à partir de 120 € TTC en appartement ; maison, sous-sol et dépendances sur devis gratuit ([nos prix](/tarifs/puces)).',
        '**Le vrai foyer** : 95 % des puces vivent dans la maison (sols, tapis, panier), pas sur l’animal.',
        '**Les sources à Noiseau** : chats des jardins, faune du bois Notre-Dame, rongeurs des champs, maison longtemps fermée.',
        '**Le traitement** : produit professionnel qui bloque la croissance des larves, plus vapeur sèche sur les textiles.',
        '**Votre animal** : pris en charge par son vétérinaire, à la même période.',
        '**Ensuite** : aspiration quotidienne pendant deux semaines ; retour si besoin sous garantie 1 an.',
        '**Urgence** : intervention 7j/7, y compris en soirée et le week-end ; voiture banalisée possible.',
      ],
    },
    barometre: 'Les chiffres cités sur cette page (ponte, saut, durée du cycle, répartition des stades) proviennent des sources publiques listées plus bas. Pour la démarche complète, consultez notre page [désinsectisation des puces](/services/puces).',
    interventionNote: 'Le pourquoi d’un traitement centré sur les sols se trouve dans notre article sur [les étapes de la vie d’une puce](/blog/cycle-de-vie-puce). Vous hésitez entre puce, punaise ou autre ? Répondez aux questions de notre page [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Noiseau : chaque outil a sa cible',
      intro: 'Chaque stade de la puce a sa cachette et son point faible : voici nos outils, et ce que chacun accomplit.',
      items: [
        { t: 'Insecticide et régulateur de croissance', x: 'Pulvérisé par un technicien Certibiocide sur les sols, les plinthes et les tissus, ce produit élimine les adultes et empêche œufs et larves d’évoluer : le cœur du traitement.' },
        { t: 'Vapeur sèche', x: 'Brûlante mais presque sèche, elle assainit sans chimie le sofa, les coussins, le matelas du panier et le bas des rideaux.' },
        { t: 'Aspiration', x: 'Excellente contre les œufs (90 % ôtés d’une moquette), médiocre contre les larves (15 à 27 %) : elle encadre notre passage, avant et après, sans le remplacer.' },
        { t: 'Lavage à 60 °C', x: 'La veille, tout textile lavable (plaid, drap, housse, couchage) passe en machine ; le reste sera vaporisé sur place.' },
        { t: 'Écarté : le fumigène', x: 'Les fumigènes vendus en grande surface, que l’université du Kentucky déconseille contre les puces : ils n’atteignent pas les jeunes stades enfouis.' },
      ],
    },
    pourquoi: {
      titre: 'Noiseau : pourquoi choisir notre société de désinsectisation contre les puces',
      items: [
        { t: 'Pas de surprise sur le prix', x: 'À partir de 120 € TTC en appartement, chiffrage offert sur photo pour une maison et ses annexes.' },
        { t: 'L’origine recherchée', x: 'Chat du voisinage, rongeur du garage, maison longtemps fermée, meuble récupéré : sans cause identifiée, les puces reviennent.' },
        { t: 'Toute la maison', x: 'Chaque pièce où va l’animal et, au besoin, sous-sol, garage ou véranda, pas uniquement la chambre.' },
        { t: 'Des techniciens Certibiocide', x: 'Produits professionnels autorisés, gestes maîtrisés, consignes remises par écrit pour protéger enfants et animaux.' },
        { t: 'Un passage discret', x: 'Sur demande, une voiture banalisée : personne dans la rue ne devine l’objet de la visite.' },
        { t: 'Une garantie d’un an', x: 'Retour si besoin pendant douze mois, attestation pour un bailleur ou un syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Noiseau : la préparation qui fait la différence',
      faire: [
        'Aspirer sols, plinthes, canapé, escalier et dessous des lits, puis déposer le **sac noué** dans le bac extérieur.',
        'Passer à **60 °C** le linge de lit, les plaids et le coussin de l’animal.',
        'Caler un rendez-vous chez le **vétérinaire** autour de la date choisie.',
        'Dégager les **sols** : jouets, chaussures, piles de linge, cartons.',
        'Laisser ouverts le **sous-sol**, le garage et l’abri quand l’animal y va.',
      ],
      eviter: [
        'Les **diffuseurs** et bombes du supermarché.',
        'Une **serpillière** bien mouillée la veille.',
        'Un **panier** changé de pièce avant notre venue.',
        'Un traitement de la maison sans **soin de l’animal**.',
        'Le stockage des textiles infestés au **sous-sol** ou dans l’abri.',
      ],
      note: 'Piqué sans animal à la maison ? Commencez par notre guide [les puces, tout savoir](/blog/puces-tout-savoir), puis envoyez-nous une photo des boutons.',
    },
    tarifsIntro: 'À Noiseau, quatre éléments fixent le coût d’un traitement anti-puces : la surface, les niveaux, les pièces où va l’animal et les annexes à inclure (sous-sol, garage, abri). Le chiffre vous est donné avant tout déplacement, sur photo ou par téléphone.',
    garantie: {
      titre: 'Des puces après notre venue à Noiseau ? La garantie d’un an joue',
      paras: [
        'Apercevoir des puces pendant la quinzaine suivante n’a rien d’alarmant : elles sortent de cocons tissés avant notre passage, et l’université du Kentucky juge normal d’en voir quelques-unes plusieurs semaines. Gardez le rythme d’aspiration.',
        'Au-delà de **4 semaines**, un second traitement peut devenir utile. La garantie nous ramène alors chez vous : nous vérifions, cherchons ce qui alimente encore les puces (animal sans soin, souris, chat du voisinage, pièce oubliée), puis réappliquons si besoin.',
      ],
    },
    pros: {
      titre: 'Propriétaires bailleurs et professionnels de Noiseau : les puces dans un cadre professionnel',
      intro: 'Location, vente, accueil d’animaux ou de public : compte rendu et attestation à chaque intervention, sur devis.',
      items: [
        { t: 'Propriétaires bailleurs', x: 'Désinsectisation entre deux baux lorsque le locataire sortant avait un animal ; attestation fournie au suivant.' },
        { t: 'Vendeurs et acquéreurs', x: 'Contrôle et traitement d’une maison restée vide pendant la vente, avant l’emménagement des nouveaux propriétaires.' },
        { t: 'Professionnels des animaux', x: 'Toiletteurs, pensions, éleveurs, écuries : interventions planifiées en dehors des heures d’activité.' },
        { t: 'Établissements recevant du public', x: 'Écoles, salles municipales, gymnases : traitement des locaux à un horaire compatible avec leur fonctionnement.' },
      ],
    },
    prevention: {
      titre: 'Garder sa maison de Noiseau sans puces : cinq habitudes',
      items: [
        { t: 'Un antiparasitaire jamais oublié', x: 'Pipette, collier ou comprimé : le produit prescrit, renouvelé sans retard, protège l’animal et toute la maison avec lui.' },
        { t: 'Des dessous de terrasse fermés', x: 'Grillage ou planches : un chat errant ne peut plus y dormir, et les œufs ne s’y accumulent plus.' },
        { t: 'Un fond de jardin aéré', x: 'Tas de bois surélevé, haie éclaircie à la base, abri rangé : le soleil et l’air sèchent les jeunes puces.' },
        { t: 'Garage et sous-sol étanches', x: 'Bas de porte, grilles d’aération, trous rebouchés : les rongeurs du plateau restent dehors avec leurs puces.' },
        { t: 'Une visite avant d’emménager', x: 'Dans une maison restée fermée après un occupant qui avait un animal, un contrôle évite des nuits de démangeaisons.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Noiseau (94880) : notre société de désinsectisation répond 7j/7',
      paras: [
        'Cartons à déballer dans une maison infestée, nourrisson couvert de boutons, chien qui se mord la queue jusqu’au sang : nous traitons ces **urgences** en priorité, y compris le soir et le week-end.',
        'Composez le **07 68 07 72 19** ou envoyez une photo sur WhatsApp : prix et horaire vous sont proposés rapidement. Votre **exterminateur de puces** quitte Saint-Maurice avec produit, pulvérisateur et appareil à vapeur, de quoi traiter toute la maison en une visite.',
      ],
    },
    mairieNote: 'Quand des chats errants ou des rongeurs pullulent sur un terrain à l’abandon ou dans une maison vide du voisinage, la **mairie de Noiseau** est l’interlocutrice à prévenir : c’est elle qui fait respecter l’hygiène publique dans la commune. Dans une copropriété, le premier contact reste le **syndic**.',
  },
}

export default fiche
