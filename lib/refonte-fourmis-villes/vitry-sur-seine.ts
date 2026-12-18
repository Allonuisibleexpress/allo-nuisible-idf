// Fourmis à Vitry-sur-Seine : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/vitry-sur-seine.txt (Wikipédia).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94081', 'Vitry-sur-Seine')
const WIKI_VILLE = wiki('Vitry-sur-Seine', 'Seine et crues, plateau et carrières, pépinières, espaces verts, quartiers, logement, transports, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Des ouvrières jaune pâle qui sortent d’une gaine dans un immeuble des années 1960, une file noire partie d’une haie de la cité-jardin du Moulin-Vert, de grosses fourmis sombres dans un garage en bois du Port-à-l’Anglais : à Vitry, entre Seine et plateau, l’espèce dépend du bâtiment. Nous la nommons d’abord, puis nous visons le nid.',
  societe: {
    titre: 'Société de désinsectisation à Vitry-sur-Seine (94400) : des fourmis entre la Seine, le plateau et les grands ensembles',
    paras: [
      'Première commune du Val-de-Marne par la population comme par la superficie, Vitry-sur-Seine réunit **93 963 habitants** sur **11,66 km²**, soit **8 059 au km²** (Insee). Elle descend du **plateau de Longboyau**, creusé autrefois de carrières, jusqu’à la plaine alluviale de la **Seine**, qui la borde à l’est. Avant de s’industrialiser, la ville vivait de ses **pépinières**, celles des lilas en tête, au point qu’on a songé à la rebaptiser « Vitry-aux-Arbres ». Il en reste des parcs, des squares et des jardins privés où les fourmis trouvent la terre qu’il leur faut.',
      'Le bâti, lui, est d’abord collectif : d’après Wikipédia, les **HLM représentent plus de 40 % du parc** et **près de 60 % des logements** ont été construits entre **1949 et 1974**. Dans ces immeubles chauffés, aux gaines et colonnes partagées, une fourmi qui se montre en plein hiver vit en général dans les murs, pas dans le square d’en bas. Notre **société de désinsectisation** commence donc par une question simple : la fourmi vient-elle du dehors ou du bâtiment ? La réponse décide de l’appât, des pièces à traiter et des voisins à prévenir.',
      'Nos techniciens partent de **Saint-Maurice** et gagnent Vitry par le pont du Port-à-l’Anglais ou par l’A86, qui longe la commune au sud, en soirée comme le week-end. À Vitry, nous prenons aussi en charge les [punaises de lit](/punaises-de-lit/vitry-sur-seine), les [cafards](/cafards/vitry-sur-seine), les [puces](/puces/vitry-sur-seine), les [guêpes](/destruction-nid-guepes/vitry-sur-seine) et les rongeurs ([dératisation à Vitry-sur-Seine](/deratisation/vitry-sur-seine)).',
    ],
  },
  chiffres: [
    { valeur: 'plus de 40 %', texte: 'des logements vitriots sont des HLM, d’après Wikipédia. Dans ces résidences chauffées, une colonie de fourmis pharaon peut circuler d’un appartement à l’autre par les gaines : le traitement se décide avec le bailleur.', source: WIKI_VILLE },
    { valeur: '25 %', texte: 'de la surface communale en espaces verts : parcs, squares, jardins privatifs. Les fourmis y rendent service au sol ; elles ne deviennent un souci qu’en franchissant le seuil d’un rez-de-chaussée.', source: WIKI_VILLE },
    { valeur: '28 ans et 8 mois', texte: 'le record de longévité d’une reine de fourmi noire des jardins en laboratoire ; dans la nature, elle vit une vingtaine d’années. Tant qu’elle pond, la colonie repeuple sa piste : c’est elle que vise l’appât.', source: WIKI_LASIUS },
    { valeur: '1,5 à 2,5 mm', texte: 'pour une ouvrière de fourmi pharaon, jaune pâle : à peine visible sur un évier blanc. Elle passe l’année dans les bâtiments chauffés, ce qui la distingue des fourmis venues des jardins.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Vitry-sur-Seine : du Port-à-l’Anglais au plateau des Lilas, cinq terrains à part',
    intro: 'Onze quartiers composent la ville depuis le redécoupage voté par le conseil municipal, des berges du Port-à-l’Anglais aux hauteurs du Plateau et du Coteau-Malassis. Pour une fourmi, la carte se lit autrement : terre légère ou pavés, bois humide, chaleur des immeubles, cuisines de commerces. Voici cinq secteurs et ce qu’ils changent au traitement.',
    zones: [
      {
        nom: 'Le Port-à-l’Anglais : pavillons, garages en bois et bords de Seine',
        texte: 'Autour du **pont suspendu** et du **barrage éclusé** achevé en 1864, le Port-à-l’Anglais aligne pavillons en meulière, jardinets et garages sur la plaine alluviale de la Seine. La crue de **1910** a marqué la ville, et la dernière grande montée des eaux remonte à 1956. Près du fleuve, un garage ou un abri en bois dont le bas reste humide attire la charpentière ; un muret couvert de végétation sert de rampe à la fourmi noire jusqu’aux fenêtres.',
        photo: photoVille('vitry-sur-seine', 'allee-jardin-port-a-l-anglais.jpg', 'Allée en terre bordée de massifs et de rosiers menant à un garage en bois entre deux pavillons du Port-à-l’Anglais à Vitry-sur-Seine', 'Un **garage en bois au fond d’une allée** du Port-à-l’Anglais : si son pied reste humide, c’est le terrain de la fourmi charpentière.', 'ArbennGallica', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_et_maison_au_Port-%C3%A0-l%27Anglais_(Vitry-sur-Seine).jpg'),
      },
      {
        nom: 'La cité-jardin du Moulin-Vert : maisons jumelles et haies de lierre',
        texte: 'Près de la station Moulin Vert du tramway T7, terminus de la ligne de bus 132, la **cité-jardin du Moulin-Vert** alterne maisons jumelles à toits de tuiles et petits jardins clos de haies. Le lierre qui couvre murets et façades fait une autoroute pour les fourmis des jardins, du nid dans la plate-bande jusqu’au rebord de fenêtre. Ici, le geste qui compte est de dégager le pied des murs, puis de poser l’appât sur la piste, côté maison.',
        photo: photoVille('vitry-sur-seine', 'cite-jardin-moulin-vert.jpg', 'Deux maisons accolées couvertes de tuiles, précédées d’une haie de lierre, rue des Jardins au Moulin-Vert, Vitry-sur-Seine', 'Les **maisons jumelles de la rue des Jardins**, au Moulin-Vert : lierre et haies servent de passerelle aux fourmis jusqu’aux fenêtres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Rue_Jardins_Cit%C3%A9_Moulin_Vert_-_Vitry-sur-Seine_(FR94)_-_2021-03-12_-_1.jpg'),
      },
      {
        nom: 'Les grands ensembles et les habitations à bon marché',
        texte: 'Des immeubles de la **cité des Combattants** aux barres des années 1960, Vitry loge une grande partie de ses habitants en collectif, dont un quart dans ses quatre quartiers prioritaires. Gaines techniques, colonnes d’eau, doublages chauffés : la fourmi pharaon y trouve chaleur et humidité toute l’année, et une bombe n’atteint que les ouvrières visibles. Une piste en étage, en janvier, autour d’un lavabo ou d’une prise, justifie une photo et un signalement au bailleur.',
        photo: photoVille('vitry-sur-seine', 'habitations-bon-marche.jpg', 'Façades des immeubles HBM Désiré-Granet, dans la cité des Combattants de Vitry-sur-Seine', 'Les **habitations à bon marché de la cité des Combattants** : dans les immeubles chauffés, une fourmi minuscule et jaune pâle vit à l’intérieur des murs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Habitations_Bon_March%C3%A9_D%C3%A9sir%C3%A9_Granet_-_Vitry-sur-Seine_(FR94)_-_2021-03-11_-_3.jpg'),
      },
      {
        nom: 'Le centre-ville, le MAC VAL et l’axe du tramway T9',
        texte: 'Depuis avril 2021, le **tramway T9** traverse Vitry le long de la D5 en passant par la mairie, non loin du **MAC VAL**, le musée d’art contemporain du Val-de-Marne. Sur cet axe se concentrent commerces de bouche, restaurants et logements neufs, ainsi que la future gare « Mairie de Vitry-sur-Seine » de la **ligne 15**, annoncée pour l’automne 2027. Dans une boulangerie ou un restaurant, une piste de fourmis se traite hors service, au gel, loin des denrées.',
        photo: photoVille('vitry-sur-seine', 'mac-val.jpg', 'Architecture contemporaine du MAC VAL, le musée départemental installé dans le centre de Vitry-sur-Seine', 'Le **MAC VAL**, au centre de Vitry : autour, commerces et restaurants de l’axe du T9 demandent un traitement discret des fourmis.', 'Didier B (Sam67fr)', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Vitry_-_Musee_d%27art_contemporain_00.jpg'),
      },
      {
        nom: 'Le Plateau et le parc des Lilas : prairies, anciennes carrières et pavillons',
        texte: 'Sur le plateau, ancien pays de carrières, le **parc départemental des Lilas** étend ses prairies et ses noues plantées, non loin de rues pavillonnaires. Pelouses, terre meuble et allées offrent aux fourmis des gazons et aux fourmis noires d’innombrables sites de nid, sans gêne pour personne. Le problème naît en lisière, quand une colonie installée sous la terrasse d’un pavillon trouve la porte-fenêtre ou une fissure du dallage.',
        photo: photoVille('vitry-sur-seine', 'parc-des-lilas-prairie.jpg', 'Hautes herbes et jeunes arbres dans une prairie du parc des Lilas à Vitry-sur-Seine', 'Une **prairie du parc des Lilas** : les fourmis y travaillent le sol ; elles ne posent problème qu’en gagnant une maison voisine.', 'albanG', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Parc_des_Lilas_-_panoramio.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Vitry-sur-Seine : quatre espèces, quatre façons de les traiter',
    intro: 'À Vitry, la même plainte, « j’ai des fourmis », recouvre des insectes très différents : l’un vit dans la pelouse, l’autre dans les cloisons, un troisième dans le bois. Comparez votre fourmi avec ces photos, une pièce de monnaie posée à côté pour l’échelle, avant d’acheter le moindre produit.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Ouvrière brun-noir de **3 à 5 mm**. Sa colonie vit sous terre, sous une dalle, au pied d’un muret ou dans un bac à fleurs ; elle varie de **5 000 à 15 000 membres** au fil des saisons. La reine vit une vingtaine d’années. C’est elle qui forme les longues files vers les miettes et le sucre, au rez-de-chaussée des pavillons du Port-à-l’Anglais comme dans les maisons du Moulin-Vert.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins**, qui longe les haies du Moulin-Vert et les murets du Port-à-l’Anglais avant d’entrer dans les cuisines.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Jaune pâle, longue de **1,5 à 2,5 mm** à peine, elle ne sort pas d’une pelouse : elle habite toute l’année les **bâtiments chauffés**, immeubles, hôpitaux, résidences, dans les cloisons, les gaines et derrière les plinthes, près des points d’eau. Les pulvérisations la tuent en surface sans toucher au nid. Le traitement passe par un gel adapté, posé dans chaque logement touché.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon**, l’espèce à envisager dans les grands ensembles chauffés de Vitry quand une piste dure tout l’hiver.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Avec des ouvrières longues de **7 à 15 mm** et une reine qui frôle les **19 mm**, c’est la plus grosse fourmi de nos maisons. Elle ne mange pas le bois, elle y creuse son nid, à condition qu’il soit **humide ou abîmé**. Ses ailés s’envolent pour l’essentiel en **mai et juin**, certains encore en août. Sciure fine sous une porte de garage, un appui de fenêtre ou un poteau de pergola : c’est sa signature.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière**, à chercher près des bois humides des pavillons proches de la Seine.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite et **brun foncé**, elle peuple les pelouses, les **dalles** et les **pavés** ; ses galeries laissent de petits cônes de sable dans les joints. Elle reste dehors tant qu’aucun seuil disjoint ne lui ouvre le passage, et ne demande alors qu’un appât posé à l’entrée et un joint refait.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons**, discrète sous les allées du parc des Lilas comme sous les terrasses dallées des pavillons du plateau.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Vitry-sur-Seine selon le sol et la saison : plateau, plaine de Seine et immeubles chauffés',
    paras: [
      'Le sous-sol vitriot n’est pas uniforme : **calcaire grossier** au nord, vers le fort d’Ivry et les Malassis, **gypse** au sud, **sable** de la Seine dans la plaine alluviale. Les fourmis des pelouses creusent sans peine ces terres, d’où les petits cratères de sable entre les dalles des allées. Ce n’est pas une raison de traiter : l’université du Kentucky rappelle qu’au jardin, les fourmis aèrent le sol et recyclent les débris, et qu’on n’intervient que si elles entrent ou abîment quelque chose.',
      'Au printemps, les colonies produisent des ailés, reines et mâles qui s’envolent pour fonder de nouveaux nids ; chez la charpentière, l’essaimage se concentre en mai et juin. Des ailés qui se posent sur un balcon, près du parc du Coteau ou des Lilas, peuvent venir du dehors. Des ailés qui sortent d’un coffre de volet, d’un placard ou d’une plinthe, dans le logement, signalent un nid à l’intérieur : c’est là qu’il faut agir. Notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) aide à faire la différence.',
      'L’hiver est froid à Vitry, selon la typologie de Météo-France (climat **océanique altéré**). Les fourmis des jardins se mettent alors en sommeil et quittent les cuisines. Dans un immeuble des années 1950 à 1970, chauffé et traversé de gaines, une piste active en décembre ou en février n’a pas la même origine : elle trahit plutôt une fourmi qui vit dans l’immeuble lui-même, la pharaon en tête, et un traitement isolé dans un seul appartement ne suffit pas.',
      'Héritière des pépiniéristes, Vitry garde un quart de son territoire en espaces verts, avec trois grands parcs, neuf squares et des jardins privés. Les fourmis y ont leur place. Ce qui pose problème, c’est le contact entre la terre et la maison : un massif collé à la façade, un paillage contre le mur, une haie qui touche les volets. L’université de Californie conseille de les éloigner ; c’est un geste simple qui prolonge l’effet d’un traitement anti-fourmis.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Vitry-sur-Seine (94400) : de la photo au contrôle, notre méthode',
    etapes: [
      { t: 'Identifier sur photo', x: 'Une photo nette d’une fourmi, une pièce à côté, et une vue de l’endroit où elle passe : nous savons en général à quelle espèce nous avons affaire avant de venir. Le prix est donné tout de suite, **dès 120 € TTC** en appartement ; pour un pavillon, un jardin, un commerce ou une résidence entière, nous établissons un devis gratuit ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Trouver l’entrée', x: 'Sur place, le technicien suit la file des ouvrières jusqu’au point où elles disparaissent : joint de carrelage, fente de plinthe, passage de canalisation sous l’évier, boîtier électrique, seuil de porte-fenêtre. En immeuble, il regarde aussi les gaines et les colonnes ; en pavillon, les dalles, murets et bacs du jardin.' },
      { t: 'Poser l’appât qui remonte au nid', x: 'Un **gel appât professionnel**, choisi pour l’espèce, est déposé en points minuscules le long de la piste. Les ouvrières le transportent au nid et le partagent avec les larves et la reine. Lorsque le nid est accessible, sous une dalle ou dans une boiserie, nous le traitons en plus. Techniciens certifiés **Certibiocide**.' },
      { t: 'Boucher, contrôler, garantir', x: 'Les passages repérés sont bouchés ou signalés au bailleur. L’effet est en général visible sous **48 h**, l’élimination de la colonie peut prendre plusieurs semaines, et nous revenons contrôler si besoin. **Garantie 1 an** et attestation écrite pour votre bailleur, votre syndic ou un contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Vitry-sur-Seine (94400) : les cas que pose la ville',
    cas: [
      { t: 'Fourmis jaunes dans un logement social, en plein hiver', x: 'Elles longent le carrelage de la salle de bains et ressortent d’une prise ; les voisins du palier en ont aussi. Nous pensons à la pharaon, posons du gel sans pulvériser et rédigeons un constat pour le bailleur, qui doit organiser le traitement des logements concernés.' },
      { t: 'Une file noire au rez-de-jardin d’un pavillon du plateau', x: 'Chaque après-midi, la piste part d’une jardinière, longe la façade et passe sous la porte de la cuisine. Appât sur le trajet, joints du seuil refaits ou signalés, jardinière écartée du mur : la colonie, dehors, reçoit le gel sans qu’on touche au jardin.' },
      { t: 'Sciure au pied d’un garage en bois, près de la Seine', x: 'De petits tas de copeaux et de grosses fourmis sombres autour d’une porte de garage : la charpentière creuse un bois humide. Nous traitons la galerie, puis indiquons d’où vient l’eau et quelles pièces remplacer pour que la colonie ne revienne pas.' },
      { t: 'Un restaurant sur l’axe du T9', x: 'Une piste traverse la cuisine jusqu’à la réserve. Passage avant l’ouverture, gel placé loin des plans de travail, colmatage du passage de câble, attestation pour l’hygiène : la salle ouvre à l’heure.' },
      { t: 'Un entrepôt de la zone des Ardoines', x: 'Quais de livraison, palettes, locaux sociaux avec coin repas : les fourmis suivent les miettes de la salle de pause. Nous traitons la zone repas et les entrées du bâtiment, et laissons un compte rendu daté, utile au responsable du site.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Vitry-sur-Seine : le locataire, le bailleur ou le syndic, qui prend en charge ?',
    paras: [
      'À Vitry, seuls **36,5 %** des habitants sont propriétaires de leur logement (Wikipédia, 2018) : la question du payeur concerne donc une large part des foyers. Or un bailleur doit fournir un logement **décent**, ce qui exclut animaux nuisibles et parasites : c’est ce que prévoit la loi du 6 juillet 1989 dans son article 6, rappelle service-public.fr. Une infestation présente dès l’entrée dans les lieux, ou liée à l’état du bâtiment, relève donc de lui.',
      'Dans les grands ensembles, une colonie de pharaon ne s’arrête pas à une porte palière : dès que plusieurs appartements sont concernés ou que la colonie émerge des halls et des gaines, il revient au **bailleur** ou au **syndic** d’organiser un traitement d’ensemble, dont le coût pour les parties communes peut figurer dans les charges récupérables. Une piste limitée à votre cuisine, apparue en cours de bail, reste en principe à votre charge, comme l’entretien courant.',
      'Propriétaire d’un pavillon du Port-à-l’Anglais ou du plateau, vous réglez vous-même l’intervention. Restaurateur ou commerçant, vous devez prouver la maîtrise des nuisibles (règlement (CE) 852/2004). Dans tous les cas, notre attestation (espèce, zones traitées, entrées repérées) appuie vos démarches ; voir aussi [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement anti-fourmis à Vitry-sur-Seine ?', a: 'Un appartement se traite **dès 120 € TTC**. Pavillon avec jardin, commerce de bouche, entrepôt ou résidence entière : devis gratuit, établi sur photos avant tout déplacement ([prix des traitements fourmis](/tarifs/fourmis)).' },
    { q: 'Je suis locataire d’un logement social à Vitry et les fourmis reviennent chaque hiver : qui contacter ?', a: 'Votre bailleur, par écrit, avec photos et dates. Une piste qui persiste en hiver dans un immeuble chauffé évoque une fourmi logée dans les murs, comme la pharaon, dont les colonies s’étendent d’ordinaire à plusieurs logements. Le traitement doit alors être organisé à l’échelle de l’immeuble.' },
    { q: 'Mon pavillon du Port-à-l’Anglais est proche de la Seine : la charpentière est-elle un risque ?', a: 'Elle peut s’installer dans tout bois **humide ou abîmé** : bas de porte de garage, appui de fenêtre, plancher d’abri, pergola. Guettez la sciure fine au pied des boiseries et la présence de fourmis sombres et massives, longues de 7 à 15 mm. Une photo nous suffit pour vous dire s’il faut intervenir.' },
    { q: 'Le lierre de ma maison au Moulin-Vert attire-t-il les fourmis ?', a: 'Il ne les attire pas, mais il leur sert de chemin : une haie ou une plante grimpante contre la façade relie le nid du jardin aux fenêtres. Taillez pour dégager le mur et les rebords ; si la piste entre déjà, nous posons l’appât sur son trajet.' },
    { q: 'J’habite au Coteau-Malassis, près du parc : des fourmis passent sous ma porte-fenêtre, que faire ?', a: 'Notez par où elles entrent et n’effacez pas leur piste. Le nid est probablement sous une dalle ou au pied d’un mur. Nous suivons la file, posons le gel à l’entrée et vous montrons quel joint refaire.' },
    { q: 'Je tiens un restaurant le long du T9 : pouvez-vous venir sans gêner le service ?', a: 'Oui : intervention avant l’ouverture ou après la fermeture, gel placé hors des zones de préparation, véhicule banalisé sur demande. Une attestation vous est laissée, à présenter lors d’une inspection fondée sur le règlement (CE) 852/2004.' },
    { q: 'Notre entrepôt aux Ardoines a des fourmis dans la salle de pause : traitez-vous les locaux professionnels ?', a: 'Oui, sur devis : notre exterminateur traite la zone repas, les vestiaires et les entrées du bâtiment, puis remet un compte rendu daté. Entre deux passages, rangez la nourriture du personnel dans des boîtes fermées.' },
    { q: 'Mon jardinet du plateau est couvert de petits monticules de sable : dois-je m’inquiéter ?', a: 'Non, tant que les fourmis restent dehors. Ces monticules sont les déblais d’une colonie, fourmi des gazons ou fourmi noire, qui aère la terre et recycle les débris, selon l’université du Kentucky. Nous n’intervenons que si elles entrent dans la maison ou s’installent sous une terrasse en bois.' },
    { q: 'En mai, des fourmis ailées se posent sur mon balcon face au parc du Coteau : faut-il traiter ?', a: 'Pas forcément : au printemps, les jeunes reines et les mâles s’envolent en masse, et ils arrivent parfois des arbres et des pelouses alentour. Si en revanche des ailés sortent d’un placard ou d’une plinthe chez vous, plusieurs jours de suite, le nid est à l’intérieur : appelez-nous.' },
    { q: 'Dans un immeuble ancien près de la gare RER de Vitry, des fourmis sortent d’une prise : est-ce inquiétant ?', a: 'C’est surtout un indice : les fourmis suivent les gaines électriques et les passages de câbles. Si elles sont minuscules et jaunes, pensez à la pharaon. Ne pulvérisez rien dans la prise ; envoyez une photo, nous viendrons poser le gel aux bons endroits.' },
    { q: 'Une invasion la veille d’un contrôle d’hygiène dans ma boutique du centre-ville : pouvez-vous venir en urgence ?', a: 'Oui, nous travaillons tous les jours, soir et week-end compris, et ce type d’urgence passe en priorité. Appelez le **07 68 07 72 19** ou envoyez une photo par WhatsApp : vous aurez un horaire et un prix, puis une attestation après le traitement.' },
    { q: 'Pourquoi éviter la bombe insecticide en attendant votre passage ?', a: 'Elle ne tue que les ouvrières atteintes et épargne le nid, d’après l’université de Californie ; de plus, un insecticide déposé sur la piste peut détourner les ouvrières de l’appât posé ensuite. Mieux vaut laisser la file intacte jusqu’à notre arrivée.' },
    { q: 'Combien de visites faut-il pour venir à bout d’une colonie ?', a: 'Cela dépend de l’espèce et de l’étendue de la colonie. Selon l’université de Californie, un appât fait nettement reculer les fourmis en 5 à 10 jours, mais la colonie entière peut résister plusieurs semaines ; nous revenons si besoin, en particulier face à la pharaon dans un immeuble.' },
    { q: 'Le gel se voit-il dans la cuisine ?', a: 'À peine : il est posé en gouttes minuscules, dans des fentes ou derrière les appareils. Ne les essuyez pas et ne vaporisez rien dessus, car les fourmis doivent pouvoir s’en nourrir plusieurs jours.' },
    { q: 'J’ai un bébé et un chat : comment se passe le traitement ?', a: 'Signalez-les dès l’appel. Le gel est placé en très petites quantités dans des endroits inaccessibles ou dans des boîtiers fermés, et le technicien vous montre chaque emplacement avant de partir.' },
    { q: 'Quelle est la plus petite fourmi que l’on trouve dans les appartements ?', a: 'La pharaon, jaune pâle, qui mesure entre 1,5 et 2,5 mm. À l’opposé, la charpentière atteint 7 à 15 mm. Entre les deux, la fourmi noire des jardins mesure 3 à 5 mm. Leurs photos sont côte à côte sur notre page [les espèces de fourmis](/fourmis).' },
    { q: 'Fourmis ou cafards : comment savoir ce qui court dans ma cuisine ?', a: 'La fourmi a une silhouette étranglée en son milieu et marche en file ; le jeune cafard est plus large, plat, et fuit la lumière. Le traitement n’est pas le même : pour les cafards, voyez notre page [cafards à Vitry-sur-Seine](/cafards/vitry-sur-seine).' },
    { q: 'Votre garantie couvre-t-elle un retour des fourmis l’été suivant ?', a: 'Oui, elle dure **un an** : nous revenons si la même espèce se remontre dans les pièces traitées, pour constater et reprendre le traitement. Seule condition : n’avoir rien vaporisé sur le gel, et nous appeler sans tarder.' },
    { q: 'Intervenez-vous dans les villes limitrophes de Vitry ?', a: 'Oui. Vitry a six voisines, toutes couvertes par nos équipes : [Villejuif](/fourmis/villejuif), [Chevilly-Larue](/fourmis/chevilly-larue), [Thiais](/fourmis/thiais), [Choisy-le-Roi](/fourmis/choisy-le-roi), [Ivry-sur-Seine](/fourmis/ivry-sur-seine) et, sur la rive opposée de la Seine, [Alfortville](/fourmis/alfortville).' },
    { q: 'Comment demander un devis pour des fourmis à Vitry-sur-Seine ?', a: 'Par WhatsApp, avec une photo de la fourmi et une de l’endroit où elle passe, ou par téléphone au **07 68 07 72 19**. En retour : l’espèce probable, la méthode envisagée et un prix écrit, sans frais ni obligation de commande.' },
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
      titre: 'Se débarrasser des fourmis à Vitry-sur-Seine (94400) : 7 repères',
      points: [
        '**Prix** : dès 120 € TTC pour un appartement ; pavillon, jardin, commerce ou résidence sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Dehors ou dedans ?** La fourmi des pavillons vient du jardin ; celle qui dure l’hiver en immeuble vit dans le bâtiment.',
        '**Quatre espèces** à distinguer : fourmi noire des jardins, pharaon, charpentière, fourmi des gazons.',
        '**L’appât, pas la bombe** : un gel professionnel que les ouvrières rapportent à la reine.',
        '**Logement social** : prévenir le bailleur par écrit quand plusieurs logements sont touchés.',
        '**Bois humide près de la Seine** : la sciure trahit la charpentière.',
        '**Garantie 1 an**, attestation, interventions tous les jours depuis Saint-Maurice.',
      ],
    },
    barometre: 'Les chiffres sur les fourmis (taille, longévité de la reine, délai d’action des appâts) viennent d’universités et d’encyclopédies, ceux sur Vitry de l’Insee et de Wikipédia ; tous sont cités en bas de page. Pour la vie d’une colonie, de l’œuf à l’essaimage : [fourmis, mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Un doute sur l’insecte ? Répondez à quelques questions dans notre [outil d’identification](/identifier-nuisible), ou lisez le détail de notre [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Gel, nid, colmatage, travail avec le bailleur : nos méthodes contre les fourmis à Vitry',
      intro: 'Une pharaon dans une tour, une fourmi des jardins dans un pavillon du plateau, une charpentière dans un garage du Port-à-l’Anglais : le même mot, trois chantiers différents.',
      items: [
        { t: 'Un appât adapté à ce que mange la colonie', x: 'Selon l’espèce et le moment de l’année, la colonie recherche du sucre ou des protéines. Le gel est choisi en fonction, puis posé en petits points sur la piste, pour que les ouvrières le rapportent au nid.' },
        { t: 'Le nid traité quand il est accessible', x: 'Sous une dalle de terrasse, au pied d’un muret, dans un bois creusé : le technicien **Certibiocide** traite directement le nid lorsqu’il le trouve, en complément du gel.' },
        { t: 'Les passages refermés', x: 'Seuils, bas de fenêtres, traversées de tuyaux et de câbles : nous les calfeutrons ou les signalons, comme le recommande l’université du Kentucky après avoir suivi la piste.' },
        { t: 'Le traitement coordonné en immeuble', x: 'Face à la pharaon, traiter un seul appartement repousse la colonie chez le voisin. Nous proposons au bailleur ou au syndic un passage dans tous les logements touchés et les parties communes, avec un compte rendu par logement.' },
        { t: 'Pas de fumigène', x: 'D’après l’université du Kentucky, ces aérosols à déclenchement automatique laissent indemnes les insectes réfugiés dans les fentes. Nous n’en utilisons pas, et nous gardons les pistes intactes tant que le gel travaille.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Vitry-sur-Seine : pourquoi appeler notre société de désinsectisation, en six points',
      items: [
        { t: 'Le prix avant le déplacement', x: 'Dès 120 € TTC pour un appartement, devis gratuit et écrit pour un pavillon, un commerce ou un immeuble.' },
        { t: 'L’habitude des immeubles', x: 'Gaines, colonnes, parties communes : nous savons traiter une colonie qui circule entre plusieurs logements.' },
        { t: 'L’espèce nommée', x: 'Une fourmi des gazons ne se traite pas comme une pharaon ou une charpentière : chacune son appât, chacune ses cachettes.' },
        { t: 'La reine pour cible', x: 'Nous visons l’élimination de la colonie, pas seulement les ouvrières visibles.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits professionnels, quantités minimes posées hors de portée.' },
        { t: 'Un document à chaque passage', x: 'Attestation pour le bailleur, le syndic ou les services d’hygiène, avec les entrées repérées.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Vitry : à faire, à ne pas faire',
      faire: [
        'Mettre **sucre, sirop, céréales** et biscuits en boîtes hermétiques.',
        'Ramasser les **croquettes** des animaux entre les repas.',
        'Repérer le **point d’entrée** de la file et l’heure où elle est la plus active.',
        'Prendre une photo nette d’une fourmi avec une **pièce** à côté.',
        'En immeuble, demander aux **voisins** s’ils voient aussi des fourmis.',
      ],
      eviter: [
        'Asperger la piste d’**insecticide** en spray.',
        'Laisser tourner un **diffuseur fumigène** dans l’appartement.',
        'Récurer le passage à la **Javel** la veille du rendez-vous.',
        'Multiplier les **pièges du commerce** dans chaque pièce.',
        'Combler la fissure d’entrée avant notre diagnostic.',
      ],
      note: 'Pour la cuisine : [en finir avec les fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Vitry-sur-Seine, le prix dépend de l’espèce, du nombre de pièces ou de logements touchés, et d’un éventuel jardin à inclure. Il est fixé sur photo, avant que nous venions.',
    garantie: {
      titre: 'Des fourmis de retour à Vitry-sur-Seine ? Notre garantie d’un an',
      paras: [
        'Un retour a une explication : un logement voisin non traité dans un immeuble touché par la pharaon, une nouvelle colonie arrivée du jardin par un autre seuil, une boiserie restée humide, ou un spray passé sur l’appât qui a coupé le ravitaillement du nid.',
        'Pendant **un an**, toute réapparition de la même espèce dans les pièces traitées nous fait revenir : nous constatons, puis complétons le traitement. Quand la colonie part des parties communes ou d’un logement voisin, notre constat écrit vous sert auprès du bailleur ou du syndic.',
      ],
    },
    pros: {
      titre: 'Bailleurs, commerces et entrepôts de Vitry-sur-Seine : un plan contre les fourmis',
      intro: 'Grands ensembles, axe commerçant du T9, zone d’activités des Ardoines : chaque lieu de travail a ses contraintes, et chaque passage donne lieu à un compte rendu.',
      items: [
        { t: 'Bailleurs et syndics', x: 'D’abord les logements signalés, ensuite halls, caves et gaines, seule façon sérieuse de venir à bout d’une pharaon, avec un compte rendu par logement.' },
        { t: 'Restaurants et commerces de bouche', x: 'Centre-ville et axe du T9 : passage hors service, gel loin des denrées, justificatif écrit pour vos contrôles d’hygiène (règlement (CE) 852/2004).' },
        { t: 'Entrepôts et ateliers', x: 'Zone des Ardoines : salles de pause, vestiaires, quais, avec un compte rendu daté pour le responsable du site.' },
        { t: 'Établissements recevant du public', x: 'Bâtiments chauffés toute l’année : espèce confirmée avant d’agir, gel peu visible, créneaux choisis avec vous, voiture sans logo si vous le souhaitez.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : tenir les fourmis à distance chez vous à Vitry',
      items: [
        { t: 'Les joints', x: 'Refaites les joints abîmés des seuils, des plinthes et autour des tuyaux sous l’évier.' },
        { t: 'Le pied de la façade', x: 'Écartez du mur jardinières, paillage, lierre et haies : une bande dégagée coupe le chemin des fourmis.' },
        { t: 'Les bois', x: 'Garage, pergola, abri : réparez fuites et gouttières, remplacez les pièces qui restent humides.' },
        { t: 'La cuisine', x: 'Rangez les aliments sucrés, essuyez le plan de travail, ne laissez pas traîner la gamelle.' },
        { t: 'Les voisins', x: 'En immeuble, signalez au bailleur toute nouvelle piste : une colonie partagée se traite à plusieurs.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Vitry-sur-Seine (94400) : notre société de désinsectisation intervient vite',
      paras: [
        'Fourmis dans un berceau, cuisine de restaurant envahie avant un contrôle, ailés qui jaillissent d’un mur : ces **urgences** sont prises avant le reste, le soir comme le week-end.',
        'Une photo par WhatsApp ou un appel au **07 68 07 72 19**, et nous revenons vers vous avec un prix et une heure. L’**exterminateur** part de Saint-Maurice, avec des gels adaptés à chacune des quatre espèces rencontrées en ville.',
      ],
    },
    mairieNote: 'À Vitry-sur-Seine, une colonie dans les parties communes se signale d’abord par écrit au bailleur ou au syndic. Pour un nid dans un bâtiment communal, un parc ou un square, prévenez la ville, qui gère ses propres espaces.',
  },
}

export default fiche
