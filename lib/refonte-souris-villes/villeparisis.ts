import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Villeparisis, refonte du 23/12/2026. Angle : le marché de trois matins par semaine, les rues de pavillons entre la gare (nord)
// et le canal de l’Ourcq (sud), les garages remplis par des ménages installés depuis longtemps.
// Faits : Insee RP 2023 (77514) et article Wikipédia (quartiers, Vieux Pays en rénovation depuis 2005, halle couverte, parcs d’activités).
// Écartés : château de Morfondé, personnalités, liste des communes limitrophes (absente de l’article), date de l’église Saint-Martin.
const GEO = geo('77514', 'Villeparisis')
const WIKI_VILLE = wiki('Villeparisis', 'canal de l’Ourcq, Reneuse, quartiers, rénovation du Vieux Pays, occupation des sols, marché, parcs d’activités, gare, ancienne RN 3')
const INSEE_VPA = { label: 'Insee, dossier complet, Villeparisis (77514) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77514' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Mercredi, vendredi, dimanche : trois matins par semaine, la halle de Villeparisis se remplit de cageots, et les cabas repartent vers les pavillons et les résidences. Il suffit d’un sac de noix posé au garage pour nourrir une souris. Nous retrouvons son trajet, nous la capturons, puis nous condamnons l’ouverture qui lui a servi de porte.',
  societe: {
    titre: 'Société de dératisation à Villeparisis (77270) : des souris entre la gare, la halle et le canal',
    paras: [
      'Sur un plan, Villeparisis se lit de haut en bas : la **gare du RER B** en lisière nord, le **canal de l’Ourcq** au sud et, entre les deux, de longues rues droites où les clôtures se touchent. **26 946 habitants** y vivent sur **8,34 km²** (Insee). Les maisons et les immeubles s’y mélangent au lieu de s’ignorer : le recensement de 2023 compte **4 963 maisons** et **6 367 appartements**. Une société de dératisation doit donc savoir passer, dans la même matinée, d’un vide sanitaire à une gaine d’immeuble.',
      'La souris profite de ce mélange. Dans un pavillon, elle arrive par le bas : porte de garage, grille d’aération, fourreau électrique. Dans une résidence, elle progresse par l’intérieur, d’un placard technique à l’autre. Les deux trajets n’ont ni la même longueur ni le même remède, et c’est pourquoi notre traitement commence toujours par une question simple : **où est passée la première souris ?** Tant que la réponse manque, un piège vide le logement sans le protéger.',
      'Nos techniciens partent de **Saint-Maurice**, détiennent le **Certibiocide** et travaillent aussi le soir et le week-end. Si les traces sont celles d’un animal plus gros, près d’un regard ou d’un compost, reportez-vous à la [dératisation à Villeparisis](/deratisation/villeparisis). D’autres pages traitent des insectes de cuisine, les [cafards à Villeparisis](/cafards/villeparisis), et des piqûres rapportées par un animal de compagnie, les [puces à Villeparisis](/puces/villeparisis).',
    ],
  },
  chiffres: [
    { valeur: '47,7 %', texte: 'des ménages de Villeparisis occupent leur logement depuis dix ans ou plus (Insee, 2023). Dix ans, c’est le temps qu’il faut pour remplir un garage de cartons auxquels personne ne touche.', source: INSEE_VPA },
    { valeur: '35,5 %', texte: 'des résidences principales ont été achevées de 1971 à 1990 (Insee, 2023) : des logements qui ont connu plusieurs cuisines, plusieurs chaudières, et gardent parfois les trous laissés par les anciennes.', source: INSEE_VPA },
    { valeur: '9 mètres', texte: 'au plus séparent en général une souris de son nid, selon l’université de Californie. À l’échelle d’un pavillon, l’enquête tient donc dans deux ou trois pièces.', source: UC_IPM_SOURIS },
    { valeur: '50 à 75', texte: 'crottes déposées chaque jour par un seul animal (université du Nebraska). Une poignée de grains sur une étagère peut n’être que le travail d’une nuit.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Villeparisis : cinq secteurs, du Vieux Pays aux berges de l’Ourcq',
    intro: 'Wikipédia cite notamment le Boisparisis, le Bois Fleuri, le Parisis, le Vieux Pays et plusieurs cités, dont celle de la place du Marché et Normandie-Niémen. Aucun de ces noms n’annonce à lui seul une infestation : ce qui change d’un secteur à l’autre, c’est la façon dont une souris peut y circuler. Voici ce que nous regardons dans chacun.',
    zones: [
      {
        nom: 'Le Vieux Pays, entre murs anciens et constructions neuves',
        texte: 'Le quartier historique est en rénovation depuis **2005**, dans un périmètre situé entre la rue de Ruzé, la rue de la République et la ruelle au Vin ; plus de **300 logements** étaient prévus à terme (Wikipédia). Une maison d’autrefois peut ainsi se retrouver contre un immeuble récent. À cette jonction, nous examinons le pied du mur, les anciennes arrivées d’eau et les percements refaits pendant les travaux. Côté neuf, une réservation laissée ouverte sous un évier vaut une entrée : la date de construction ne dispense pas de la vérifier.',
        photo: photoVille('villeparisis', 'vieux-pays.jpg', 'Rue en courbe entre un bâtiment scolaire derrière un muret et une maison ancienne, dans le Vieux Pays de Villeparisis', 'Une rue du **Vieux Pays** où trois époques de construction se suivent : à chaque changement de mur, nous cherchons un raccord ouvert au ras du sol.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_R%C3%A9publique_-_Villeparisis_(FR77)_-_2023-10-29_-_1.jpg'),
      },
      {
        nom: 'Le Boisparisis, ses résidences et ses toitures',
        texte: 'Des tourelles, des clochetons, des toits de tuiles à plusieurs pentes : l’architecture du **Boisparisis** multiplie les angles, donc les raccords. Dans une résidence de ce type, un habitant qui entend trotter au-dessus de sa tête pense aux combles ; il peut aussi s’agir du plafond suspendu, où passent câbles et ventilation. Nous vérifions les deux, avant de descendre jusqu’au local technique. Le traitement est ensuite posé là où des indices récents existent, étage par étage, avec l’accord du gestionnaire pour les espaces partagés.',
        photo: photoVille('villeparisis', 'boisparisis.jpg', 'Une résidence à tourelle ronde dans le quartier du Boisparisis à Villeparisis', 'Une résidence à tourelle du **Boisparisis** : quand un bruit vient du plafond, la forme du toit et les gaines de l’étage sont examinées ensemble.', 'Benjamin Smith', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Villeparisis_-_Boisparisis_-_1.jpg'),
      },
      {
        nom: 'Les longues rues de pavillons',
        texte: 'Un muret, une grille, une haie, un garage, puis la même chose chez le voisin : dans les rues droites de la ville, une souris avance à couvert le long des clôtures. Le jardin l’intéresse moins que la maison, sauf s’il contient des graines pour oiseaux ou un sac de croquettes. Nos premières vérifications portent sur le **bas de la porte de garage**, le passage du câble de télévision et la grille du vide sanitaire. Une maison agrandie mérite un second regard : la jonction entre l’ancien mur et l’extension reste un point faible.',
        photo: photoVille('villeparisis', 'pavillons-murets.jpg', 'Rue rectiligne bordée de pavillons à toits de tuiles rouges derrière des murets à grilles, à Villeparisis', 'Murets, portails et garages qui se succèdent : dans une **rue pavillonnaire de Villeparisis**, chaque façade doit être vérifiée pour elle-même.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Lavoisier_-_Villeparisis_(FR77)_-_2023-04-07_-_1.jpg'),
      },
      {
        nom: 'La gare de Villeparisis - Mitry-le-Neuf',
        texte: 'La gare du RER B se trouve **en limite nord de la commune**. Près d’une gare, on mange en marchant, et une miette sur le trottoir suffit à un animal d’une vingtaine de grammes. Pour un commerce de restauration rapide, le moment délicat est la fermeture : poubelle pleine, sol à laver, porte de service ouverte. Pour un logement voisin, nous regardons plutôt le local à déchets et le bas de la porte d’entrée. Le bruit des trains peut couvrir les grattements : fiez-vous aux crottes, pas à l’oreille.',
        photo: photoVille('villeparisis', 'gare.jpg', 'Le bâtiment de la gare de Villeparisis-Mitry-le-Neuf', 'La **gare du RER B** : dans un commerce ou un appartement proche des voies, une trace au sol en dit davantage qu’un bruit la nuit.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Villeparisis_-_Mitry-le-Neuf_01.jpg'),
      },
      {
        nom: 'Le canal de l’Ourcq et la place du Marché',
        texte: 'Le **canal de l’Ourcq** passe non loin de la place du Marché, d’après Wikipédia. L’eau n’attire pas la souris, qui se contente de l’humidité de ses aliments ; les hautes herbes du chemin de halage lui offrent surtout une cachette. Du côté de la halle, c’est la nourriture qui compte. Dans les immeubles et les maisons de ce secteur, nous distinguons donc deux pistes : une entrée par l’extérieur, au niveau d’un seuil, ou une souris déjà installée dans la réserve ou la cave, qui remonte.',
        photo: photoVille('villeparisis', 'chemin-halage.jpg', 'Le chemin de halage du canal de l’Ourcq entre herbes hautes et haie dense à Villeparisis', 'Herbes hautes et talus boisé au bord du **canal de l’Ourcq** : un couvert pour les petits rongeurs, mais l’entrée à fermer se trouve sur le bâtiment.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Berges_Canal_Ourcq_-_Villeparisis_%28FR77%29_-_2026-07-22_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître une souris à Villeparisis : l’animal, ses grains, son placard, sa fissure',
    intro: 'Le canal fait penser au rat, les terres agricoles au mulot. Avant d’accuser l’un ou l’autre, prenez cinq minutes et une lampe : quatre indices orientent vers la souris domestique, et chacun donne en plus une information utile au traitement.',
    items: [
      {
        nom: 'La silhouette aperçue près du congélateur',
        texte: 'Elle tient dans une main fermée : **13 à 18 cm** au total, mais la queue compte pour **7,5 à 10 cm** (université de Californie), et son poids va de **11 à 30 g** (Wikipédia). Près des champs, un mulot peut aussi s’inviter au garage, et le traitement s’adapte alors à lui. Si vous hésitez avec un jeune rat, regardez la grosseur de la tête et des pattes, puis notre comparatif [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** vue de dessus : une photo prise de cette façon, même floue, nous aide à écarter le jeune rat ou le mulot.' },
      },
      {
        nom: 'Les grains sombres derrière le sac de pommes de terre',
        texte: 'Ils mesurent de **3 à 6 mm** et ressemblent à du riz noir. Groupés dans un angle, ils signalent un lieu où la souris s’arrête ; dispersés en ligne, un trajet. Au retour du marché, regardez l’endroit où vous rangez fruits secs et légumes : c’est là que nous commençons. Ne les ramassez pas à sec, car l’université de Californie cite parmi les maladies liées aux souris la **salmonellose** et la **chorioméningite lymphocytaire**. En cas de doute sur la taille, voyez [ce que montrent les crottes](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de pièces de monnaie : posez une pièce à côté des vôtres avant la photo, l’échelle nous évite une erreur.' },
      },
      {
        nom: 'Le meuble bas que l’on n’ouvre plus',
        texte: 'Une odeur un peu musquée, un coin de paquet dentelé, des lambeaux de papier essuie-tout : le placard sert de garde-manger, parfois de chambre. Le nid ressemble à une boule de **fibres déchirées**, isolant, tissu ou papier. Dans une cuisine équipée, il peut se cacher derrière la plinthe amovible, que nous retirons lors de la visite. Notre article [souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire) donne l’ordre dans lequel vider les meubles.',
        photo: { ...PH_PLACARD, legende: 'Le **fond d’un placard** après plusieurs passages : la concentration des crottes contre la cloison montre de quel côté chercher le trou.' },
      },
      {
        nom: 'L’interstice qui paraît trop petit',
        texte: 'Une ouverture de **6 mm** environ lui suffit : c’est moins que l’épaisseur d’un petit doigt. Faites le tour de la maison avec un crayon et notez tout endroit où il s’enfonce. Pour refermer, l’université du Nebraska cite le **mortier**, la **fibre d’inox**, le **treillis de cuivre** et le **grillage à mailles de 6 mm**. La paille de fer dépanne, mais elle rouille. D’autres exemples dans [les entrées de souris les plus courantes](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris calée entre pierre et mur** : au pied d’une façade de Villeparisis, un simple décollement de dalle peut offrir le même abri.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des souris à Villeparisis ? Cagettes, garages pleins et champs voisins',
    paras: [
      'Commençons par la **halle**. Wikipédia décrit l’un des plus grands marchés du secteur, tenu les mercredis, vendredis et dimanches matin sous la halle couverte et sur la place. Un marché bien nettoyé ne fabrique pas de souris. En revanche, une cagette récupérée pour allumer le barbecue, un sac de graines en vrac ou un filet d’oignons laissé dans l’entrée sont des invitations à domicile. La règle tient en une phrase : ce qui vient du marché va dans un contenant rigide, et le bois léger ne dort pas au garage.',
      'Vient ensuite l’**ancienneté des occupants**. Près d’un ménage sur deux est là depuis au moins dix ans, et **24,1 %** des résidences principales ont cinq pièces ou plus (Insee, 2023). Avec le temps, une chambre d’enfant devient un débarras, le garage n’accueille plus la voiture, et l’on n’ouvre certains placards qu’à Noël. Une souris apprécie ce calme : à l’abri, elle peut vivre deux ou trois ans selon Wikipédia, contre moins d’un an dehors.',
      'Troisième facteur, la **campagne n’a pas disparu**. En 2018, les terres arables couvraient encore **20,8 %** de la commune et les forêts **11,3 %** (Wikipédia). Lorsque la végétation sèche et que les nuits fraîchissent, les petits rongeurs changent d’abri. Les constructions proches d’un champ, d’un talus ou d’un terrain en friche ont intérêt à contrôler leurs seuils avant octobre. Un piège témoin au garage renseigne mieux qu’une impression.',
      'Restent les **logements inoccupés** : **790** étaient vacants en 2023 (Insee), soit un peu moins de 7 % du parc. Rien ne dit qu’ils abritent des rongeurs. Simplement, personne n’y remarque les premières crottes. Dans un immeuble, si plusieurs voisins d’un appartement vide entendent la même chose, signalez-le au gestionnaire : l’élimination ne sera durable que si ce logement peut être ouvert et inspecté avec les autres.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Villeparisis (77270) : ce qui se passe, dans l’ordre',
    etapes: [
      { t: 'L’image avant le déplacement', x: 'Envoyez par WhatsApp la crotte, le trou ou le paquet entamé, ou décrivez-les au **07 68 07 72 19**. Précisez pavillon ou immeuble, étage, présence d’enfants ou d’animaux. Le prix d’un appartement démarre **dès 120 € TTC** ; pour une maison, un commerce ou des parties communes, vous recevez un devis gratuit. Les prestations sont détaillées dans nos [tarifs de dératisation](/tarifs/deratisation).' },
      { t: 'La recherche du point de départ', x: 'Le technicien suit les crottes, des plus anciennes aux plus récentes, démonte les plinthes de cuisine, éclaire les gaines et regarde dessous plutôt que dessus. Dehors, il contrôle seuils, grilles et percements. Cette étape décide de tout : un piège posé au mauvais endroit n’apprend rien.' },
      { t: 'La pose, au contact des murs', x: 'La souris longe les parois. Les pièges mécaniques sont donc placés par paires, à **3 mètres d’intervalle au maximum**, comme le conseille l’université de Californie. Plaques engluées dans les passages étroits, pièges connectés, ou appât professionnel sous coffret verrouillé : le choix dépend des occupants et du lieu.' },
      { t: 'La fermeture, puis la vérification', x: 'Quand les captures s’arrêtent, nous rebouchons les accès repérés. Un nouveau passage a lieu si besoin, selon ce que prévoit votre devis. Une attestation peut être remise au bailleur ou au syndic, et la **garantie d’un an** prend le relais.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Villeparisis (77270) : cinq situations types',
    cas: [
      { t: 'Le garage devenu réserve', x: 'Conserves, croquettes du chien, vêtements de ski : la voiture dort dehors et la souris dedans. Dans ce cas type, nous faisons dégager une bande de cinquante centimètres le long des murs, nous posons les pièges sur cette bande, puis nous reprenons les angles bas de la porte. Le tri des cartons vient après les captures, pour ne pas déplacer un nid.' },
      { t: 'L’appartement au-dessus d’un local à poubelles', x: 'Les traces se limitent à l’évier et à la baignoire, là où montent les tuyaux. Le traitement du logement protège la famille ; celui du local, décidé par le syndic ou le bailleur, protège l’immeuble. Nous fermons le tour des canalisations côté cuisine sans attendre que tout le bâtiment soit d’accord.' },
      { t: 'Le stand ou la boutique alimentaire', x: 'Entre deux matinées de vente, la marchandise attend dans une réserve. Nous vérifions les palettes, le dessous des étagères et le joint de la porte de livraison. Les dispositifs sont placés hors des zones où l’on manipule les aliments, et l’intervention se cale en dehors des heures d’ouverture.' },
      { t: 'La maison agrandie', x: 'Une véranda, une chambre ajoutée, un auvent fermé : le bruit vient toujours du même mur. La souris utilise le vide entre les deux constructions. Nous cherchons ses sorties côté intérieur, nous les équipons, puis nous rebouchons au mortier le raccord extérieur.' },
      { t: 'Le bureau en parc d’activités', x: 'Un tiroir à biscuits, un faux plafond, une cloison légère : voilà le décor. La coupure du week-end laisse le champ libre à l’animal. Nous intervenons en dehors des heures de présence, et nous demandons aux équipes de ne garder aucune nourriture ouverte dans les bureaux pendant le traitement.' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire, locataire, syndic : qui règle le traitement des souris à Villeparisis ?',
    paras: [
      'À Villeparisis, **54,9 %** des résidences principales sont habitées par leur propriétaire (Insee, 2023). Celui-ci choisit l’entreprise, reçoit le devis et règle l’intervention pour son logement. En copropriété, il lui reste une démarche à faire : prévenir le syndic si la souris vient d’une gaine, d’une cave ou d’un local commun, car ces espaces ne se traitent pas à titre individuel.',
      'Côté location, **43,9 %** des ménages sont concernés, dont **15,2 %** dans un logement HLM loué vide. L’article 6 de la loi du 6 juillet 1989 impose au bailleur de remettre un logement exempt d’infestation de nuisibles et de parasites, et Service-public.fr range l’absence d’animaux nuisibles parmi les critères de la décence. Décrivez les faits dans un courrier daté, avec photos. Si la discussion se bloque, l’**ADIL** renseigne gratuitement et un **conciliateur de justice** peut être saisi.',
      'La dératisation des parties communes fait partie des charges récupérables, selon Service-public.fr : le bailleur peut donc la répercuter sur les charges des locataires. Pour savoir à quelle catégorie appartient votre cas, consultez [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie). Notre attestation précise le logement ou le local traité.',
    ],
  },
  faq: [
    { q: 'Le marché de Villeparisis attire-t-il des souris dans les logements voisins ?', a: 'Pas à lui seul : une souris reste près de son nid, en général à moins de 9 mètres. Ce sont plutôt les denrées rapportées et mal rangées, ou un local à déchets mal fermé, qui la font rester. Videz les cagettes dès votre retour et sortez-les de la maison.' },
    { q: 'Je tiens un stand sous la halle : comment protéger ma réserve ?', a: 'En posant tout sur des étagères lisses, à distance du mur, et en gardant le grain et la farine dans des bacs fermés. Le règlement (CE) 852/2004 demande aux exploitants alimentaires des procédures contre les nuisibles. Nous pouvons équiper la réserve entre deux jours de marché et remettre une attestation.' },
    { q: 'Combien prévoir pour un traitement contre les souris à Villeparisis ?', a: 'Pour un appartement, le prix débute **dès 120 € TTC**. Une maison, un commerce ou une cave d’immeuble se chiffre au cas par cas, car le nombre d’accès à fermer pèse davantage que la surface. Le devis est gratuit et peut être établi à partir de photos ([voir les tarifs](/tarifs/deratisation)).' },
    { q: 'J’habite un pavillon du Bois Fleuri : par où dois-je commencer mes recherches ?', a: 'Par le garage, puis par la cuisine. Fermez la porte du garage en plein jour et éteignez la lumière : si un filet de jour passe sous la porte ou dans les angles, l’ouverture est peut-être suffisante. Regardez ensuite derrière le lave-vaisselle et autour de l’arrivée d’eau.' },
    { q: 'Le canal de l’Ourcq est derrière chez moi : est-ce une souris ou un rat ?', a: 'La taille des crottes tranche : 3 à 6 mm pour la souris, nettement plus pour le rat. Un terrier dans une berge ou un talus oriente vers le rat, traité sur notre page [dératisation à Villeparisis](/deratisation/villeparisis). Une photo avec une pièce de monnaie permet de vous répondre à distance.' },
    { q: 'Des travaux dans le Vieux Pays peuvent-ils faire entrer des souris chez moi ?', a: 'C’est possible, car un chantier supprime des abris et ouvre des tranchées. Il ne prouve rien pour autant. Avant et pendant des travaux proches, contrôlez vos grilles, vos seuils et le tour des tuyaux. Si des traces apparaissent, photographiez-les avec la date.' },
    { q: 'J’entends gratter au-dessus de ma chambre dans une résidence du Boisparisis : que faire ?', a: 'Notez l’heure et l’endroit, puis prévenez le gestionnaire si le plafond cache un espace commun. La souris est surtout active après la tombée de la nuit et avant l’aube. Une inspection des combles, du plafond suspendu et de la gaine dira lequel des trois sert de passage ([souris dans les cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Je loue une chambre près de la gare du RER B : dois-je traiter avant le prochain occupant ?', a: 'Oui, dès les premières traces, car un logement loué doit être remis sans nuisibles. Traitez, rebouchez, nettoyez à l’humide, puis conservez l’attestation. Notre récit d’une [location meublée visitée par des souris](/blog/souris-airbnb-saint-maur-des-fosses) montre les points à revoir entre deux séjours.' },
    { q: 'Les barquettes et sacs du marché peuvent-ils transporter une souris ?', a: 'Le cas est rare pour un sac de courses, plus crédible pour des cartons stockés plusieurs jours dans une réserve. Inspectez surtout les emballages qui ont dormi dehors ou dans une cave. Pliez-les aussitôt et jetez-les : un carton vide sert de cachette et de matériau pour le nid.' },
    { q: 'Mon poulailler est au fond du jardin : la souris viendra-t-elle jusqu’à la maison ?', a: 'Elle peut rester près du grain tant qu’elle y trouve à manger, puis chercher la chaleur en hiver. Rangez l’aliment dans un bidon en métal, retirez la mangeoire le soir et surélevez l’abri. Nous pouvons installer un [piège multicapture sans raticide](/services/deratisation-ecologique) à proximité.' },
    { q: 'Une souris dans la voiture garée devant la maison, est-ce sérieux ?', a: 'Oui, car elle ronge les gaines et les isolants. Retirez toute nourriture de l’habitacle, faites contrôler les câbles par un garagiste et évitez de laisser le véhicule immobile contre une haie. De notre côté, nous traitons le garage ou l’abri où il stationne, pas la mécanique.' },
    { q: 'Que risque-t-on à vivre avec une seule souris dans la cuisine ?', a: 'Des aliments souillés, des emballages percés et des fils abîmés. L’université de Californie associe les câbles rongés à des départs d’incendie. Santé publique France classe la souris parmi les réservoirs de la [leptospirose](/blog/leptospirose-ile-de-france-risques-prevention). Mieux vaut agir au premier signe, sans s’affoler.' },
    { q: 'Comment nettoyer un tiroir souillé sans prendre de risques ?', a: 'Aérez une demi-heure, enfilez des gants, puis mouillez les crottes avec de l’eau de Javel diluée, un volume pour neuf volumes d’eau. Après cinq minutes, essuyez avec du papier jetable. Les CDC américains demandent de ne pas balayer ni aspirer à sec, pour éviter de soulever des poussières.' },
    { q: 'Vaut-il mieux du fromage ou du chocolat dans un piège ?', a: 'L’emplacement compte plus que la recette. Un piège bien appâté au milieu de la pièce reste vide ; le même, collé au mur entre le nid et la nourriture, fait son travail. Une noisette de pâte à tartiner tient mieux qu’un cube de fromage. Voyez [où placer vos pièges](/blog/ou-poser-piege-a-souris).' },
    { q: 'Mes voisins de palier n’ont rien vu : faut-il quand même les prévenir ?', a: 'Oui, sans les alarmer : demandez-leur de regarder sous l’évier et derrière le réfrigérateur. Une souris qui utilise la gaine peut ne laisser de traces que dans un logement. Si deux appartements sont touchés, le syndic ou le bailleur a tout intérêt à faire inspecter la colonne entière.' },
    { q: 'Peut-on se débarrasser des souris sans poison à Villeparisis ?', a: 'Oui : pièges mécaniques, plaques engluées et Ekomille ne contiennent aucun raticide. Cette option demande un rangement plus strict, car un piège doit rester plus attirant que la nourriture disponible. Le rebouchage des accès est le même qu’avec un appât. Dites-le-nous dès l’appel, le matériel sera choisi en conséquence.' },
    { q: 'Combien de jours de traitement faut-il pour ne plus voir de traces ?', a: 'Cela dépend du nombre d’animaux et de cachettes. Un piège peut capturer dès la première nuit, un appât demande plusieurs jours. Le bon repère est l’absence de crottes neuves après un nettoyage complet. Nous vous dirons sur place si la situation paraît récente ou installée.' },
    { q: 'Intervenez-vous un dimanche, jour de marché, en cas d’urgence ?', a: 'Oui, nous travaillons sept jours sur sept, dimanche compris. Appelez en décrivant l’urgence : nourrisson dans la pièce, câble dénudé, cuisine professionnelle. Nous vous indiquerons un créneau selon la tournée et les premiers gestes à faire en attendant.' },
    { q: 'Quelles communes traitez-vous autour de Villeparisis contre les souris ?', a: 'Nous couvrons toute la [Seine-et-Marne](/souris/seine-et-marne), y compris Claye-Souilly et le secteur de Mitry. Plus loin sur l’ancienne route nationale 3, une page est consacrée aux [souris à Meaux](/souris/meaux). Donnez votre adresse exacte lors de l’appel, elle sert à organiser le déplacement.' },
    { q: 'Que se passe-t-il si une souris revient six mois après votre passage ?', a: 'Vous nous rappelez : le traitement est garanti **un an**. Le technicien reprend les zones traitées, cherche l’ouverture nouvelle ou oubliée et remet des pièges. Prévenez-nous si des travaux ont eu lieu entre-temps, un percement récent est la première chose à regarder.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_VPA,
    WIKI_VILLE,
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
      titre: 'Souris à Villeparisis (77270) : sept réponses avant d’appeler',
      points: [
        '**Budget** : dès 120 € TTC pour un appartement, devis gratuit pour une maison ou un commerce ([tarifs](/tarifs/deratisation)).',
        '**Premier endroit à regarder** : le garage dans un pavillon, l’arrivée des tuyaux dans un appartement.',
        '**Signe qui ne trompe pas** : des grains noirs de 3 à 6 mm, renouvelés après nettoyage.',
        '**Ouverture à chercher** : à partir de 6 mm, au ras du sol ou autour d’un tuyau.',
        '**Réflexe de jour de marché** : cagettes dehors, graines et fruits secs en boîte rigide.',
        '**Notre traitement** : pièges, plaques ou postes verrouillés, puis fermeture des accès.',
        '**Après** : une attestation et un an de garantie.',
      ],
    },
    barometre: 'Les données sur Villeparisis viennent de l’Insee (recensement de 2023) et de Wikipédia. Elles décrivent des logements et des ménages, pas un nombre de souris. La biologie de l’animal est tirée de publications universitaires et sanitaires citées en bas de page. Pour la méthode générale, voyez notre [service souris](/services/souris).',
    interventionNote: 'Pour voir à quoi ressemble une capture en conditions réelles, lisez [notre chantier avec plaques engluées à Paris 11e](/blog/souris-plaque-engluee-paris-11). Le principe est identique dans un pavillon : suivre le mur, trouver le passage, fermer derrière.',
    methodes: {
      titre: 'Pièges, plaques, postes : quel traitement anti-souris pour votre logement à Villeparisis ?',
      intro: 'Aucun dispositif ne gagne partout. Nous choisissons selon trois critères : qui vit là, ce que la souris mange déjà et la place disponible contre les murs.',
      items: [
        { t: 'Le piège mécanique, pour comprendre', x: 'Il capture et renseigne : l’endroit de la prise confirme le trajet. C’est notre point de départ dans un garage, un cellier ou des combles accessibles.' },
        { t: 'La plaque engluée, pour les espaces plats', x: 'Glissée sous un meuble de cuisine ou derrière un socle, toujours contre la paroi et hors de portée d’un chat ou d’un enfant. Elle craint la poussière et l’eau.' },
        { t: 'Le piège connecté, pour les locaux fermés', x: 'Il prévient lorsqu’il s’est déclenché. Utile dans un bureau vide le week-end, une réserve ou un logement entre deux occupants.' },
        { t: 'Le poste d’appâtage verrouillé, pour une présence installée', x: 'L’appât, réservé aux professionnels, reste dans un coffret fermé à clé. L’effet demande plusieurs jours, et les postes ne doivent pas être déplacés.' },
        { t: 'L’Ekomille, pour qui refuse le raticide', x: 'Ce [piège multicapture](/services/deratisation-ecologique) attrape plusieurs rongeurs sans produit empoisonné. Il demande un peu de place et un emplacement tranquille.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de dératisation à Villeparisis : six engagements vérifiables',
      items: [
        { t: 'Un chiffre avant le rendez-vous', x: 'Photo, description, devis gratuit : vous décidez en connaissant le prix.' },
        { t: 'Un certificat, pas une promesse', x: 'Nos techniciens détiennent le Certibiocide, exigé pour employer des produits professionnels.' },
        { t: 'Des trous bouchés, pas seulement des pièges', x: 'La fermeture des accès fait partie de la méthode, avec des matières que la souris ne traverse pas.' },
        { t: 'Des explications sur place', x: 'Nous vous montrons les ouvertures trouvées et ce qu’il vous reste à surveiller.' },
        { t: 'Un déplacement discret', x: 'Sur demande, le véhicule arrive sans marquage, appréciable devant une boutique ou une résidence.' },
        { t: 'Une année de garantie', x: 'Si la souris réapparaît dans les zones traitées, nous revenons.' },
      ],
    },
    attente: {
      titre: 'En attendant le dératiseur à Villeparisis : les bons gestes de ce soir',
      faire: [
        'Vider le **sac du marché** et mettre pain, noix et fruits secs dans des boîtes rigides.',
        'Poser un **boudin de porte** entre le garage et l’habitation.',
        'Prendre en photo **crottes et emballages** avec un objet pour l’échelle.',
        'Sortir la **poubelle de cuisine** avant la nuit.',
        'Libérer l’accès au **dessous de l’évier** et au tableau électrique.',
      ],
      eviter: [
        'Répandre du **raticide en vrac** derrière les meubles.',
        'Vider le **garage dans la maison**, avec le nid dans un carton.',
        'Passer l’**aspirateur** sur les crottes.',
        'Boucher un trou avec du **papier journal** ou de la mousse.',
        'Compter sur un **boîtier à ultrasons** : l’université de Californie le juge très peu utile.',
      ],
      note: 'Un piège du commerce peut patienter contre le mur jusqu’à notre venue. Laissez-le en place et signalez-le au technicien ; en ce qui concerne les appareils sonores, voici [pourquoi nous les déconseillons](/blog/ultrasons-anti-rongeurs-efficaces).',
    },
    tarifsIntro: 'À Villeparisis, les appartements dépassent un peu les maisons en nombre : pour les premiers, le traitement débute dès 120 € TTC ; pour les secondes, le devis dépend du garage, du vide sanitaire, des combles et des accès à refermer. Il est gratuit et peut partir de vos photos.',
    garantie: {
      titre: 'Souris à Villeparisis : ce que couvre un an de garantie',
      paras: [
        'La garantie porte sur les pièces traitées et sur les ouvertures que nous avons fermées. Si des crottes neuves apparaissent dans les douze mois, prévenez-nous avec une photo. Nous revenons, nous comparons avec la première visite et nous reprenons le traitement là où il le faut.',
        'Elle ne transforme pas une maison en coffre-fort. Un artisan qui perce un mur, un joint de garage arraché ou une grille cassée créent un nouvel accès. Après des travaux, faites le test du crayon, et rappelez-nous en cas de doute.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et résidences de Villeparisis : tenir les souris à distance',
      intro: 'Wikipédia recense trois parcs d’activités, l’Ambrésis, Salengro et Sud-Montzaigle, en plus du marché. Restaurants, grandes surfaces et bureaux n’ont ni les mêmes horaires ni les mêmes obligations. Nous adaptons l’intervention à l’exploitation.',
      items: [
        { t: 'Restaurants et métiers de bouche', x: 'Réserve, plonge, faux plafond et porte de livraison sont inspectés hors service. L’attestation accompagne vos procédures d’hygiène prévues par le règlement (CE) 852/2004.' },
        { t: 'Hôtellerie', x: 'L’Insee recense un hôtel de 44 chambres dans la commune. Pour ce type d’établissement, nous traitons la chambre concernée, l’office et les gaines, avec un véhicule banalisé si vous le demandez.' },
        { t: 'Bureaux et entrepôts', x: 'Les pièges connectés conviennent aux locaux vides la nuit et le week-end. Nous regardons aussi les quais, dont les joints s’abîment avec les manœuvres.' },
        { t: 'Syndics et bailleurs', x: 'Cave, local à poubelles et gaines sont traités ensemble, avec une information aux occupants sur les accès à dégager.' },
      ],
    },
    prevention: {
      titre: 'Empêcher les souris de revenir à Villeparisis : cinq habitudes à garder après le traitement',
      items: [
        { t: 'Trier le garage une fois par an', x: 'Remplacez les cartons par des caisses fermées et décollez les étagères du mur. Une bande de sol dégagée rend toute crotte visible.' },
        { t: 'Contrôler les bas de porte avant octobre', x: 'Un joint usé se change en peu de temps. Faites-le avant les premières nuits froides, quand la chaleur de la maison devient intéressante.' },
        { t: 'Garder une façade lisible', x: 'Haie taillée, bois de chauffage éloigné, pas de sac de terreau contre le mur : une souris n’aime pas courir à découvert.' },
        { t: 'Fermer après chaque artisan', x: 'Fibre, climatisation, nouvelle hotte : exigez que le tour du tuyau soit scellé avec une matière dure.' },
        { t: 'Parler entre voisins', x: 'Dans une rue de maisons comme dans une cage d’escalier, un signalement précoce évite que plusieurs logements soient touchés.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Villeparisis (77270) : qui appeler le soir ou le week-end ?',
      paras: [
        'Toutes les souris ne sont pas une **urgence**. Une crotte isolée au garage peut attendre un rendez-vous ordinaire. En revanche, un animal dans une chambre d’enfant, un câble mis à nu ou une cuisine professionnelle sur le point d’ouvrir justifient un appel immédiat. S’il y a un fil abîmé, coupez le circuit au tableau et n’y touchez plus.',
        'Le **07 68 07 72 19** répond sept jours sur sept, soirs et week-ends compris. Indiquez le quartier, l’étage ou le type de pavillon, et envoyez deux photos sur WhatsApp. L’exterminateur prépare ainsi le matériel utile et peut démarrer le traitement dès sa visite.',
      ],
    },
    mairieNote: 'Pour un rongeur vu sur la voie publique, dans un square ou près de la halle de Villeparisis, le signalement se fait auprès de la mairie. Dans une maison, un immeuble ou un commerce, l’intervention relève du propriétaire, du syndic, du bailleur ou de l’exploitant.',
  },
}
export default fiche
