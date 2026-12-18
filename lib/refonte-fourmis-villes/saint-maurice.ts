// Fourmis à Saint-Maurice : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/saint-maurice.txt (Wikipédia).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94069', 'Saint-Maurice')
const WIKI_VILLE = wiki('Saint-Maurice (Val-de-Marne)', 'plateau de Gravelle et vignes, Marne, bras de Gravelle, ancien canal et A4, quartiers, Panoramis, domaine hospitalier, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Saint-Maurice est la commune où se trouve notre base. Entre la Marne et le plateau de Gravelle, les fourmis y prennent des visages très différents : colonne noire venue d’un talus de berge, fourmis minuscules et blondes dans une résidence chauffée, grosses ouvrières sombres autour d’une boiserie de villa. Nous commençons toujours par reconnaître l’espèce, puis nous visons la reine.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Maurice (94410) : des fourmis entre la Marne et le plateau de Gravelle',
    paras: [
      'Avec **14 506 habitants** répartis sur **1,45 km²**, Saint-Maurice atteint **10 019 habitants au km²** (Insee, geo.api.gouv.fr). La commune, qui s’appelait **Charenton-Saint-Maurice** jusqu’en 1843, s’étire sur la rive droite de la **Marne**, en amont immédiat de son confluent avec la Seine, et monte jusqu’à la partie sud du **plateau calcaire de Gravelle**, en lisière du **bois de Vincennes**. Ses voisines : Joinville-le-Pont à l’est, Maisons-Alfort au sud, Charenton-le-Pont à l’ouest, Paris au nord. Berges, coteau, plateau : trois terrains, trois façons pour les fourmis d’approcher maisons et immeubles.',
      'Une ouvrière qui traverse votre évier n’est qu’une messagère : le nid, avec sa reine, se cache ailleurs, dans la terre d’un talus, sous une dalle de terrasse, derrière une plinthe ou dans un bois humide. Notre **société de désinsectisation** identifie d’abord l’espèce et suit son trajet, parce que l’appât, les pièces à traiter et les conseils en découlent directement.',
      'Notre entreprise est installée à **Saint-Maurice** : contrôles et seconds passages se calent sans difficulté, tous les jours, soirées et week-ends compris. Dans la commune, nous luttons aussi contre les [cafards](/cafards/saint-maurice), les [punaises de lit](/punaises-de-lit/saint-maurice), les [acariens](/acariens/saint-maurice), les [puces](/puces/saint-maurice), les [souris](/souris/saint-maurice), les guêpes ([destruction de nids](/destruction-nid-guepes/saint-maurice)) et les rats ([dératisation à Saint-Maurice](/deratisation/saint-maurice)).',
    ],
  },
  chiffres: [
    { valeur: 'plus de 3 km', texte: 'de rive de Marne longés par Saint-Maurice, entre le pont de la D148 et la limite de Charenton-le-Pont (Wikipédia). Berges, talus et jardins riverains abritent des colonies de plein air, qui ne gênent que lorsqu’elles trouvent un seuil ouvert.', source: WIKI_VILLE },
    { valeur: '10 019 hab/km²', texte: 'à Saint-Maurice (Insee) : villas, petites résidences et immeubles se serrent entre la rivière et le bois, et une piste de fourmis passe d’un logement à l’autre par les murs mitoyens.', source: GEO },
    { valeur: '19 mm', texte: 'environ : la taille d’une reine de fourmi charpentière, dont les ouvrières mesurent de 7 à 15 mm. Elle installe son nid dans un bois humide ou abîmé, d’où sa valeur de signal d’alerte dans les maisons anciennes.', source: WIKI_CAMPONOTUS },
    { valeur: '28 ans et 8 mois', texte: 'le record de longévité d’une reine de fourmi noire des jardins, observé en laboratoire ; dans la nature, elle vit une vingtaine d’années. Aussi longtemps qu’elle pond, la colonie remplace les ouvrières perdues.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Saint-Maurice : de l’île des Corbeaux aux villas à pignons, cinq terrains',
    intro: 'La commune se partage en sept quartiers : **Gravelle**, l’**Écluse**, le **Panoramis**, le **Plateau**, le **Centre**, le **Val d’Osne** et l’**Ancienne gendarmerie**. Plutôt que de les passer tous en revue, voici cinq lieux photographiés qui résument les situations que nous rencontrons, de la rivière au bâti ancien.',
    zones: [
      {
        nom: 'Face à l’île des Corbeaux, la Marne et ses rives boisées',
        texte: 'Le **chemin du Moulin des Corbeaux**, chemin de halage ouvert aux piétons et aux cyclistes, longe la Marne face à la rive boisée de l’**île des Corbeaux**. Sur ce type de talus, sous les souches et les pierres, les espèces à reconnaître sont la fourmi noire des jardins et la fourmi des gazons, qui aèrent le sol et recyclent les débris à l’écart des maisons. Nous n’y touchons pas. Ce qui nous concerne, c’est le moment où une colonie riveraine découvre le seuil d’un logement de rez-de-chaussée ou le soupirail d’une cave.',
        photo: photoVille('saint-maurice', 'ile-des-corbeaux.jpg', 'La Marne et la rive boisée de l’île des Corbeaux à Saint-Maurice', 'L’**île des Corbeaux** et la Marne : sur les rives boisées, les fourmis ont leur place ; elles ne deviennent un problème qu’au seuil d’un logement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Corbeaux_-_Saint-Maurice_(FR94)_-_2021-02-25_-_1.jpg'),
      },
      {
        nom: 'Le moulin de la Chaussée : du vieux bois au-dessus de l’eau',
        texte: 'Avec sa grande roue, sa tour à pans de bois et ses maçonneries posées sur l’eau, le **moulin de la Chaussée** compte parmi les monuments anciens de la commune. Il illustre une règle que nous appliquons à toutes les vieilles constructions riveraines : un bois exposé en permanence à l’humidité finit par se ramollir, et la **fourmi charpentière** recherche justement ce bois mouillé ou abîmé pour y creuser ses galeries. Pans de bois, poutres de cave, appuis de fenêtre, platelages : dans une maison ancienne proche de l’eau, ce sont les pièces que nous contrôlons en premier.',
        photo: photoVille('saint-maurice', 'moulin-de-la-chaussee.jpg', 'Le moulin de la Chaussée, sa roue et sa tour à pans de bois au-dessus de l’eau à Saint-Maurice', 'Le **moulin de la Chaussée** : pans de bois et roue au-dessus de l’eau, le genre de bois humide que la charpentière sait trouver dans les maisons anciennes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Chauss%C3%A9e_-_Saint-Maurice_(FR94)_-_2026-08-11_-_1.jpg'),
      },
      {
        nom: 'Rue du Maréchal-Leclerc, entre le bras de Gravelle et l’A4',
        texte: 'Côté nord de l’**A4**, la rue du Maréchal-Leclerc suit le **bras de Gravelle**, un bras secondaire de la rivière. L’autoroute, construite en 1974-1975, suit le tracé d’un ancien **canal**, comblé au début des années 1950. Dans cette rue, une maison ancienne qui se trouvait autrefois près du canal a été restaurée par la ville à la fin des années 1980 et aménagée en **médiathèque**. L’eau d’un côté, les talus de l’autoroute de l’autre : une colonie de fourmi noire nichée dans une plate-bande peut longer un mur jusqu’à une porte de rez-de-chaussée. Dans un bâtiment public chauffé, en revanche, c’est une espèce d’intérieur, la pharaon, qu’il faut savoir reconnaître.',
        photo: photoVille('saint-maurice', 'maison-natale-delacroix.jpg', 'La maison ancienne devenue médiathèque, rue du Maréchal-Leclerc à Saint-Maurice', 'Rue du Maréchal-Leclerc, la **maison ancienne devenue médiathèque**, jadis proche du canal : entre bras de Gravelle et talus de l’A4, les fourmis du dehors longent les murs jusqu’aux seuils.', 'Parisette', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Maison_natale_Delacroix.JPG'),
      },
      {
        nom: 'Les résidences arborées du Moulin des Corbeaux',
        texte: 'Au **Moulin des Corbeaux**, des immeubles se dressent au milieu des grands arbres. Dans ce genre de résidence, deux espèces se reconnaissent à l’étage et à la saison. En rez-de-chaussée et sur les balcons bas, c’est la fourmi noire des jardins qui peut monter des pelouses au printemps, en quête de sucre. Dans des étages chauffés, une fourmi jaune pâle de deux millimètres, active jusqu’en plein hiver, ne vient pas du parc : c’est le profil de la pharaon, qui vit à l’intérieur des bâtiments. L’une se traite à la porte-fenêtre, l’autre dans tous les logements où elle circule.',
        photo: photoVille('saint-maurice', 'moulin-des-corbeaux.jpg', 'Un immeuble entouré d’arbres au Moulin des Corbeaux à Saint-Maurice', 'Une **résidence du Moulin des Corbeaux** entourée d’arbres : fourmi noire au rez-de-chaussée, pharaon à envisager dans les étages chauffés, deux traitements distincts.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Corbeaux_-_Saint-Maurice_(FR94)_-_2021-02-25_-_1.jpg'),
      },
      {
        nom: 'Villas à pignons de bois et maisons anciennes',
        texte: 'Rue du Docteur-Decorse, une villa aligne pignons en bois, balcons et larges avant-toits. Ce type de maison multiplie les pièces de bois exposées aux intempéries : bandeaux de toiture, garde-corps, poteaux de véranda, appuis de fenêtre. Tant que le bois reste sec, rien à signaler. Une gouttière percée, un pied de poteau qui trempe dans la terre ou un balcon où l’eau stagne suffisent en revanche à intéresser la charpentière, qui trahit sa présence par un petit cône de sciure sous le bois creusé.',
        photo: photoVille('saint-maurice', 'rue-du-docteur-decorse.jpg', 'Villa à pignons en bois et balcons rue du Docteur-Decorse à Saint-Maurice', 'Une **villa à pignons de bois rue du Docteur-Decorse** : avant-toits, balcons et garde-corps en bois, à surveiller dès qu’une fuite les mouille.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_28-30_Rue_Docteur_Decorse_-_Saint-Maurice_(FR94)_-_2021-08-16_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à connaître à Saint-Maurice avant tout traitement',
    intro: 'Avant de choisir un produit, il faut savoir à qui l’on a affaire : chaque espèce a son nid, son régime et son point faible. Photographiez une ouvrière à côté d’une pièce de monnaie, puis comparez avec ces quatre portraits.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Sombre, **3 à 5 mm**, elle forme des colonies de **5 000 à 15 000 individus** selon la saison, sous la terre, une pierre ou une dalle. Sa reine vit une **vingtaine d’années**. Berges, jardins, massifs de résidence : c’est dans ce genre de terrain qu’elle niche, avant d’entrer en file indienne dans les cuisines de plain-pied, attirée par le sucre.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : l’espèce à reconnaître sur un talus de berge ou dans un jardin, qui entre par les seuils au printemps.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Minuscule (**1,5 à 2,5 mm**) et **jaune pâle**, elle ne niche jamais au jardin. Elle passe toute sa vie à l’abri des **bâtiments chauffés** : immeubles, résidences, hôpitaux. On la trouve dans les cloisons, autour des canalisations, derrière les plinthes. Une pulvérisation n’élimine que les ouvrières atteintes, sans toucher au nid ; il faut un gel adapté, posé partout où elle circule.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un grand bâtiment chauffé en continu, c’est l’espèce à identifier si la file persiste en plein hiver.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Ouvrière de **7 à 15 mm**, reine d’environ **19 mm** : on ne la confond pas. Elle ne se nourrit pas de bois, elle y creuse ses loges, à condition qu’il soit **humide ou abîmé**. Ses ailés s’envolent surtout en **mai et juin**, parfois jusqu’en août. Un tas de sciure sous un appui de fenêtre, un poteau de véranda ou une marche de cave doit faire chercher une fuite.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : près de la Marne, dans une villa à boiseries ou une cave humide, elle signale le bois qui prend l’eau.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'D’un **brun foncé**, cette petite espèce creuse sous les **dalles**, les **pavés** et les bordures de pelouse, d’où sortent de petits monticules de sable fin. Elle vit dehors et ne franchit un seuil que si une fissure ou un joint ouvert le lui permet, en général depuis une terrasse ou une allée.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous les dalles des terrasses et les allées des squares, elle reste dehors tant que le seuil est bien jointoyé.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Saint-Maurice : un coteau ancien, une rivière, un grand bois',
    paras: [
      'Saint-Maurice s’étend de la Marne à la partie sud du **plateau calcaire de Gravelle**, qui domine la vallée. D’après Wikipédia, le coteau planté de vignes et les terres agricoles du sud du plateau furent expropriés en 1659 pour agrandir le domaine royal du bois de Vincennes. Sol calcaire, pentes exposées au soleil, murs de clôture : ces terrains secs se réchauffent vite au printemps et conviennent aux colonies de plein air. Selon les entomologistes de l’université du Kentucky, ces fourmis travaillent la terre et décomposent les débris végétaux ; au jardin, on n’intervient que si elles pénètrent dans la maison ou endommagent quelque chose.',
      'Météo-France range la commune dans un climat **océanique altéré**, aux printemps peu pluvieux et aux hivers froids. Les colonies du dehors ralentissent de décembre à février. Les grands bâtiments chauffés en continu, eux, ne connaissent pas de saison : la commune accueille un vaste domaine hospitalier, aujourd’hui rattaché aux **Hôpitaux Paris Est Val-de-Marne** et nés de la fusion de deux établissements, dont l’hôpital Esquirol. Dans tout établissement de ce genre, chauffé jour et nuit, une fourmi minuscule et jaune pâle doit être identifiée avec soin, car c’est le profil de la pharaon.',
      'L’eau a façonné la ville : la Marne, le bras de Gravelle, et un **canal de Saint-Maurice** aujourd’hui disparu, remblayé au début des années 1950 puis recouvert par l’A4. Près de la rivière, les bois de construction exposés à l’humidité (poutres de cave, planchers bas, seuils de portes, appuis de fenêtres) méritent une surveillance particulière, car c’est ce bois mouillé ou abîmé que choisit la charpentière. Nous inspectons ces points à chaque visite dans une maison riveraine, et nous indiquons ce qu’il faut assécher.',
      'Au **Panoramis**, en 2017, des pavillons et des bureaux ont été rasés pour faire place à des immeubles. Un terrassement peut déranger les colonies installées dans le sol, et les jardins voisins voient parfois des fourmis chercher un nouvel abri. Autour des bâtiments neufs, jardinières, dalles et massifs fraîchement plantés deviennent à leur tour des sites de nid. Éloigner paillage et végétation des murs, comme le conseille l’université de Californie, reste le geste de prévention le plus utile.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Saint-Maurice (94410) : identifier, suivre la piste, viser la reine',
    etapes: [
      { t: 'Identifier sur photo', x: 'Une photo nette d’une ouvrière, une pièce de monnaie à côté, et une seconde du trajet suffisent en général à reconnaître l’espèce. Le prix est donné à ce stade : **dès 120 € TTC** pour un appartement ; maison, jardin, résidence ou établissement sur devis gratuit ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Trouver l’entrée', x: 'Sur place, le technicien suit la file jusqu’à son point de passage : joint de seuil, rail de baie vitrée, traversée de canalisation, prise, plinthe. Dans une maison, il descend à la cave et fait le tour du jardin, des dalles et des boiseries ; dans un immeuble, il examine les gaines et les balcons.' },
      { t: 'Atteindre la reine', x: 'Nous posons en gouttes un **gel appât professionnel adapté à l’espèce**, que les ouvrières emportent au nid et partagent jusqu’à la reine. Quand le nid est accessible, dans une boiserie, sous une pierre ou dans une jardinière, il reçoit aussi un traitement ciblé. Techniciens **Certibiocide**.' },
      { t: 'Fermer et suivre', x: 'Les entrées repérées sont colmatées ou signalées. Le résultat est en général visible sous **48 h**, la disparition complète de la colonie pouvant prendre plusieurs semaines ; nous revenons contrôler, avec un nouveau passage si nécessaire. **Garantie 1 an** ; une attestation peut être remise à votre bailleur, à votre syndic ou aux services d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Saint-Maurice (94410) : cinq appels types',
    cas: [
      { t: 'Une file qui monte du jardin en pente', x: 'Dans une maison du coteau, une colonne de fourmis noires grimpe depuis une plate-bande jusqu’à la cuisine. Gel sur le trajet, seuil recalfeutré, et conseil de dégager le pied de façade, où le paillage touchait le mur.' },
      { t: 'Des fourmis jaunes dans une résidence chauffée', x: 'En janvier, des fourmis de deux millimètres circulent autour de l’évier et de la douche, et un voisin s’en plaint aussi. La pharaon est probable : gel dans les fentes, aucune pulvérisation, compte rendu pour le gestionnaire, qui doit faire traiter ensemble les logements touchés.' },
      { t: 'De la sciure sous un appui de fenêtre', x: 'Dans une villa à boiseries, un petit tas de copeaux apparaît chaque matin sous une fenêtre, et de grosses fourmis noires circulent. Nous traitons la galerie dans le bois et montrons d’où vient l’eau : joint de menuiserie, gouttière, condensation.' },
      { t: 'Une cuisine collective', x: 'Une file longe une paillasse jusqu’aux réserves sucrées. Traitement hors service, appâts posés à distance des aliments et des surfaces de préparation, entrées refermées, attestation remise pour l’inspection sanitaire.' },
      { t: 'Des ailés au printemps sur une terrasse au bord de l’eau', x: 'En mai, des fourmis ailées sortent entre les dalles. Elles essaiment : rien d’alarmant tant qu’elles restent dehors. Le traitement n’a lieu que si la colonie passe sous la porte-fenêtre, avec un appât devant le seuil.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Saint-Maurice : à qui revient le traitement, bailleur, locataire ou copropriété ?',
    paras: [
      'L’article 6 de la loi du 6 juillet 1989 impose au bailleur de louer un logement **décent** ; selon service-public.fr, cela suppose notamment un logement exempt d’animaux nuisibles et de parasites. Des fourmis déjà installées à votre arrivée, ou qui profitent d’un défaut du bâti, comme une boiserie pourrie, un seuil disjoint ou une infiltration, relèvent donc en principe du **propriétaire**.',
      'Une petite piste apparue en cours de location, cantonnée à votre cuisine, se traite en général à vos frais, au titre de l’entretien courant. Quand plusieurs logements d’une résidence sont touchés (cas possible avec la pharaon), ou quand les fourmis sortent d’un hall ou d’une cave commune, le **syndic** ou le **bailleur** doit commander une intervention d’ensemble ; la désinsectisation des parties communes figure parmi les charges locatives récupérables.',
      'Propriétaire d’une maison du Plateau ou de Gravelle, vous réglez vous-même le traitement. Une cuisine collective ou un commerce alimentaire doit, en vertu du règlement (CE) 852/2004, prouver qu’il maîtrise les nuisibles. Notre attestation mentionne l’espèce identifiée, les pièces traitées et les points d’entrée repérés ([location, copropriété : qui paie les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-fourmis à Saint-Maurice ?', a: 'Pour un appartement, le traitement commence à **120 € TTC**. Une maison avec jardin, une résidence, un établissement ou un commerce sont chiffrés sur devis gratuit, d’après vos photos ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Où se trouve votre entreprise par rapport à Saint-Maurice ?', a: 'Dans la commune même : notre base y est installée. Pour vous, cela simplifie les contrôles et un éventuel second passage ; nous intervenons tous les jours, y compris le soir et le week-end.' },
    { q: 'Ma maison est en lisière du bois de Vincennes : les fourmis viennent-elles du bois ?', a: 'Cherchez d’abord sur votre propre terrain : pelouse, plate-bande, muret, dessous de terrasse. Ce qui compte, c’est le chemin entre le nid et la maison. Si les fourmis sont grosses et sombres et que de la sciure apparaît près d’une boiserie, pensez à la charpentière et vérifiez les bois humides.' },
    { q: 'J’habite le long du chemin de halage : les berges de la Marne amènent-elles des fourmis ?', a: 'Les talus de berge abritent des colonies de plein air, comme tout terrain meuble, et elles y sont utiles. Elles ne deviennent un souci que si elles trouvent un seuil, un soupirail ou une fissure. Gardez le pied de façade dégagé et le seuil bien jointoyé ; si une file entre malgré tout, nous traitons à l’appât.' },
    { q: 'Ma villa a des boiseries anciennes et des balcons en bois : quel risque de fourmis charpentières ?', a: 'Le risque apparaît quand le bois prend l’eau : gouttière qui déborde, garde-corps où l’eau stagne, poteau en contact avec la terre. La charpentière choisit le bois humide ou abîmé. Surveillez les petits tas de sciure fine et les grosses fourmis sombres de 7 à 15 mm, et envoyez-nous une photo.' },
    { q: 'Je vis dans un immeuble récent du Panoramis : pourquoi des fourmis au deuxième étage ?', a: 'Si elles sont noires, regardez les jardinières des balcons et les massifs au pied de l’immeuble : les ouvrières montent le long de la façade. Si elles sont minuscules et blondes, et actives même en hiver, l’espèce vit sans doute dans le bâtiment. Une photo nous permet de le dire.' },
    { q: 'Je travaille dans un établissement de soins de la commune : traitez-vous les grands bâtiments ?', a: 'Oui, en accord avec les services techniques : identification de l’espèce, gel posé hors de portée, passages à des horaires adaptés, compte rendu daté pour chaque zone. Notre exterminateur identifie toute fourmi minuscule et jaune pâle avant de traiter, car c’est le profil de la pharaon.' },
    { q: 'Les immeubles du quai de la République sont bordés par l’A4 : les talus de l’autoroute posent-ils problème ?', a: 'Pour une colonie de plein air, un talus est un terrain comme un autre. Les fourmis entrent chez vous parce qu’elles ont trouvé une fente et quelque chose à manger, non parce qu’un talus est proche. Nous cherchons ce point d’entrée et le refermons.' },
    { q: 'Des monticules de sable apparaissent entre les dalles de ma terrasse près de l’écluse : que faire ?', a: 'C’est la signature d’une colonie installée sous les dalles, en général la fourmi des gazons ou la fourmi noire, qui évacue le sable de ses galeries. Un coup de balai suffit tant qu’elles restent dehors. Si elles entrent, nous posons l’appât au seuil et refaisons les joints.' },
    { q: 'J’ai un potager sur le Plateau : faut-il traiter les fourmis ?', a: 'En général non : elles aèrent la terre et recyclent les débris. On intervient si elles entrent dans la maison, un abri ou un garage, ou si elles s’en prennent à une structure en bois. Évitez de répandre un produit sur le potager : un appât ciblé au point d’entrée suffit.' },
    { q: 'Des fourmis volantes sortent d’une plinthe en mai : que se passe-t-il ?', a: 'Ce sont des reines et des mâles qui quittent une colonie pour essaimer. S’ils sortent de l’intérieur, au même endroit plusieurs jours de suite, le nid est dans le logement, sous un plancher ou derrière un doublage. Gardez-en quelques-uns dans un bocal et envoyez-nous une photo ([fourmis volantes : que faire ?](/blog/fourmis-volantes-maison)).' },
    { q: 'Pouvez-vous venir en urgence un samedi soir ?', a: 'Oui, nous intervenons sept jours sur sept, soirées comprises, depuis notre base de la commune. Les situations d’**urgence** (cuisine professionnelle avant un contrôle, chambre d’enfant envahie) passent en premier. Appelez le **07 68 07 72 19** ou envoyez une photo par WhatsApp.' },
    { q: 'Pourquoi ne pas pulvériser un insecticide du commerce ?', a: 'Parce que la pulvérisation n’atteint que les ouvrières visibles et laisse le nid intact, selon l’université de Californie ; quant aux fumigènes, l’université du Kentucky constate qu’ils ne touchent pas les insectes cachés. La reine, elle, pond toujours, et l’insecticide resté sur la piste fait fuir les fourmis de l’appât.' },
    { q: 'Quand verra-t-on moins de fourmis après votre passage ?', a: 'En général sous **48 h**. L’université de Californie observe un recul net en 5 à 10 jours avec un appât, et compte plusieurs semaines pour la colonie entière. Ne vous inquiétez pas de voir des fourmis sur le gel au début : elles le rapportent au nid.' },
    { q: 'Que faire pendant que le traitement agit ?', a: 'Ne lavez pas les endroits où il est posé et n’y pulvérisez rien. Rangez en revanche sucre, miel, fruits et croquettes, pour que l’appât reste la nourriture la plus facile à trouver. Prévenez-nous si les fourmis changent de trajet.' },
    { q: 'Le traitement est-il compatible avec la présence d’un chien ?', a: 'Oui. Le gel est déposé en doses minimes, à des endroits que l’animal ne peut atteindre, comme les interstices, l’arrière des meubles lourds ou des boîtiers clos. Signalez votre chien, votre chat ou un jeune enfant dès l’appel ; le technicien vous montre ensuite chaque emplacement.' },
    { q: 'Faut-il traiter toute la maison ou seulement la cuisine ?', a: 'Cela dépend de la piste. Nous traitons là où passent les ouvrières et là où se trouve le nid, pas les pièces où rien ne circule. Une colonie de pharaon dans un immeuble demande en revanche d’agir dans chaque logement touché, sinon elle se replie chez le voisin.' },
    { q: 'Fourmi ou jeune cafard : comment les distinguer ?', a: 'Regardez la silhouette : la fourmi est étranglée entre thorax et abdomen, porte des antennes coudées et marche en colonne. Le jeune cafard, plat et plus trapu, fuit dès qu’on allume. Pour les cafards, la méthode est différente : voir [cafards à Saint-Maurice](/cafards/saint-maurice).' },
    { q: 'Intervenez-vous dans les communes voisines de Saint-Maurice ?', a: 'Oui, dans toutes celles qui la bordent : [Charenton-le-Pont](/fourmis/charenton-le-pont) à l’ouest, [Joinville-le-Pont](/fourmis/joinville-le-pont) à l’est, [Maisons-Alfort](/fourmis/maisons-alfort) au sud, sur l’autre rive de la Marne, et Paris au nord, par le bois de Vincennes ([Paris 12e](/fourmis/paris-12)).' },
    { q: 'Comment demander un devis pour des fourmis à Saint-Maurice ?', a: 'Envoyez sur WhatsApp une photo de la fourmi et de son trajet, ou appelez le **07 68 07 72 19**. Nous vous répondons avec l’espèce probable, la méthode et un prix écrit, gratuitement et sans engagement.' },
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
      titre: 'Se débarrasser des fourmis à Saint-Maurice (94410) : l’essentiel en sept lignes',
      points: [
        '**Prix** : appartement dès 120 € TTC ; maison, jardin et établissements sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Berges et coteau** : la fourmi noire niche dans les talus et les jardins, et entre par les seuils.',
        '**Bâtiments chauffés** : une fourmi blonde encore active en hiver ? Pensez à la pharaon.',
        '**Bois humide** : la sciure sous une boiserie de villa signale la charpentière.',
        '**Appât au nid** : gel rapporté à la reine ; pas de bombe avant notre venue.',
        '**Résidences** : logements touchés traités ensemble, attestation pour le syndic.',
        '**Garantie 1 an**, interventions tous les jours depuis notre base de Saint-Maurice.',
      ],
    },
    barometre: 'Nos chiffres sur les fourmis viennent d’universités américaines et d’encyclopédies, ceux sur Saint-Maurice de l’Insee et de Wikipédia ; les références sont réunies en bas de page. Pour savoir comment une colonie naît et se développe, voyez [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Un doute sur l’insecte ? Notre [outil d’identification des nuisibles](/identifier-nuisible) vous oriente en quelques clics ; la méthode complète est décrite sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Comment nous traitons les fourmis à Saint-Maurice : appât, nid, bois et abords',
      intro: 'Une colonne venue d’un talus de berge, une pharaon dans une résidence chauffée, une charpentière dans une boiserie de villa : la réponse change avec le cas.',
      items: [
        { t: 'Un appât formulé pour l’espèce', x: 'Selon l’espèce et le moment de l’année, les ouvrières cherchent des sucres, des protéines ou des graisses. Nous choisissons le gel en fonction et le déposons en gouttes sur leur chemin, pour qu’il circule dans tout le nid.' },
        { t: 'Le nid, quand il est trouvé', x: 'Sous une pierre, dans une jardinière, dans une poutre creusée : le technicien **Certibiocide** traite directement le nid accessible, en complément du gel.' },
        { t: 'Les entrées calfeutrées', x: 'Comme le recommande l’université du Kentucky, nous remontons la piste puis colmatons seuils, bas de fenêtres et traversées de câbles ou de tuyaux.' },
        { t: 'Les bois à assécher', x: 'Près de la Marne, une cave ou un plancher bas peuvent rester humides. Nous signalons les infiltrations, les gouttières à reprendre et les pièces de bois à changer, sans quoi la charpentière revient.' },
        { t: 'Les abords dégagés', x: 'L’université de Californie conseille d’éloigner végétation et paillage des murs. Sur un terrain en pente ou un jardin riverain, nous montrons quoi déplacer.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Saint-Maurice : pourquoi faire appel à notre société de désinsectisation',
      items: [
        { t: 'Une équipe dans la commune', x: 'Installés dans la commune, nous organisons contrôles et seconds passages sans difficulté.' },
        { t: 'Un tarif annoncé avant de venir', x: 'Appartement dès 120 € TTC, autres cas sur devis gratuit établi sur photo.' },
        { t: 'Une lecture du terrain', x: 'Berges, coteau, plateau, résidences : nous savons où chercher le nid.' },
        { t: 'L’espèce d’abord', x: 'Chaque fourmi a son appât : aucun produit avant identification.' },
        { t: 'La colonie pour cible', x: 'Nous visons la reine et l’élimination de la colonie, pas un sol propre pendant deux jours.' },
        { t: 'Une certification à jour', x: 'Techniciens Certibiocide, produits réservés aux professionnels, doses minimes hors de portée.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Saint-Maurice : à faire, à éviter',
      faire: [
        'Ranger **miel, sucre, céréales** et fruits dans des contenants fermés.',
        'Ne pas laisser de **gamelle** pleine toute la journée.',
        'Noter où la **piste** commence et où elle disparaît.',
        'Photographier une ouvrière près d’une **pièce** de monnaie.',
        'Chercher d’éventuels tas de **sciure** sous les boiseries ou à la cave.',
      ],
      eviter: [
        'Arroser la file d’**insecticide** en bombe.',
        'Déclencher un **fumigène** dans la maison.',
        'Effacer la piste au **vinaigre** avant le rendez-vous.',
        'Multiplier les **boîtes-appâts** du commerce.',
        'Mastiquer l’entrée avant que le technicien l’ait repérée.',
      ],
      note: 'Des fourmis près de l’évier ? Nos conseils pour la [cuisine envahie par les fourmis](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous aident en attendant notre venue.',
    },
    tarifsIntro: 'À Saint-Maurice, le prix du traitement tient compte de l’espèce, de la surface à traiter et de la présence d’un jardin, d’une terrasse ou d’une cave. Nous le donnons sur photo, avant tout déplacement.',
    garantie: {
      titre: 'Retour des fourmis à Saint-Maurice : ce que couvre la garantie',
      paras: [
        'Quand des fourmis reviennent, la cause est en général identifiable : une autre colonie du jardin qui a trouvé un nouveau passage, un logement voisin non traité dans une résidence, une boiserie toujours mouillée, ou un spray qui a empêché les ouvrières de rapporter le gel.',
        'Pendant **un an**, le retour de la même espèce dans les zones traitées nous fait revenir : diagnostic, origine identifiée, traitement complémentaire. Si la colonie vient d’une partie commune ou d’un voisin, notre compte rendu écrit appuie votre demande auprès du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Établissements, commerces et copropriétés de Saint-Maurice : un plan contre les fourmis',
      intro: 'Domaine hospitalier, écoles et centres de formation, commerces, résidences : chaque site a ses contraintes d’horaires, et chaque passage est consigné par écrit.',
      items: [
        { t: 'Établissements de soins et de formation', x: 'Bâtiments chauffés en continu : identification précise, gel discret, horaires adaptés, compte rendu pour les services techniques.' },
        { t: 'Cuisines collectives et commerces de bouche', x: 'Passage hors service, appâts loin des denrées, attestation pour le règlement (CE) 852/2004.' },
        { t: 'Gestionnaires de résidences', x: 'Interventions groupées dans tous les logements touchés, puis halls et gaines : la seule façon d’en finir avec une pharaon.' },
        { t: 'Bureaux et ateliers', x: 'Coins repas et kitchenettes traités hors des heures de travail, véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éloigner les fourmis pour de bon à Saint-Maurice',
      items: [
        { t: 'Le pied des murs', x: 'Une bande dégagée, sans paillage ni bac à fleurs contre la façade, et des haies taillées loin des fenêtres.' },
        { t: 'Les seuils', x: 'Joints de portes-fenêtres et de seuils refaits côté jardin ou terrasse.' },
        { t: 'Les bois', x: 'Gouttières entretenues, balcons qui s’égouttent, cave aérée, bois pourri remplacé.' },
        { t: 'La cuisine', x: 'Plans de travail essuyés, fruits et sucre rangés, poubelle vidée chaque soir.' },
        { t: 'La surveillance', x: 'Au printemps, un coup d’œil aux terrasses et aux seuils permet de repérer tôt une nouvelle piste.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Saint-Maurice (94410) : nous sommes sur place',
      paras: [
        'Une cuisine collective envahie à la veille d’une inspection, des fourmis dans un berceau, des ailés qui jaillissent d’une boiserie : ces **urgences** sont traitées en priorité, le soir et le week-end compris.',
        'Un appel au **07 68 07 72 19** ou une photo sur WhatsApp, et vous recevez un prix et un horaire. L’**exterminateur** part de notre base, dans la commune, avec des appâts pour les quatre espèces que l’on rencontre ici.',
      ],
    },
    mairieNote: 'À Saint-Maurice, une colonie qui part des parties communes (hall, sous-sol, colonne technique) relève d’abord du syndic ou du bailleur. Un nid dans un square ou sur un équipement public concerne les services municipaux ; pour le bois de Vincennes, c’est la Ville de Paris.',
  },
}

export default fiche
