import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Joinville-le-Pont : refonte du 18/12/2026. Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/joinville-le-pont.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
// Voisines confirmées : Saint-Maurice (dossier saint-maurice.txt) et Paris 12e par le bois de Vincennes (dossier joinville-le-pont.txt).
const GEO = geo('94042', 'Joinville-le-Pont')
const WIKI = wiki('Joinville-le-Pont', 'Marne, île Fanac, île des Saints-Pères, canal de Saint-Maur, ru de Polangis, quartiers, logement, guinguettes, transports')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Une rivière qui coupe la ville en deux, une île sous le pont, un canal creusé pour les canotiers, d’anciennes maisons du dimanche devenues villas et la lisière du bois de Vincennes : à Joinville-le-Pont, la souris passe des jardins aux caves au gré des saisons. Nous trouvons son gîte, la capturons et fermons chaque fente qui la fait entrer.',
  societe: {
    titre: 'Société de dératisation à Joinville-le-Pont (94340) : une ville coupée par la Marne, des souris sur les deux rives',
    paras: [
      'Joinville-le-Pont compte **20 525 habitants** répartis sur **2,29 km²** (Insee). La **Marne** la partage en deux moitiés (Wikipédia). Rive ouest, Joinville-le-Haut regroupe le centre, Vautier, les Canadiens, la résidence Espérance et le quartier du quai de la Marne ; rive est, Joinville-le-Bas réunit Polangis et Palissy, de part et d’autre de l’avenue du Général-Gallieni. Au milieu du courant, l’**île Fanac** sert d’appui au pont. Côté Paris, la commune est bordée par le **bois de Vincennes**.',
      'Ce partage se retrouve dans l’habitat : **77,5 %** d’appartements, mais aussi **22,2 %** de maisons individuelles (Wikipédia, 2022). La souris tire parti des deux. En immeuble, elle chemine par les sous-sols et les conduits techniques ; en maison, elle se faufile par le garage, le soupirail ou le vide sanitaire, puis s’installe dans l’isolant des combles. Il lui faut à peine **6 mm** pour se glisser à l’intérieur (université de Californie). Avant tout traitement, notre **société de dératisation** situe donc le logement : quelle rive, quel bâti, avec ou sans jardin.',
      'Comme notre base se trouve à **Saint-Maurice**, la commune voisine, nos techniciens **Certibiocide** rejoignent Joinville en quelques instants, en semaine comme le week-end, jusque tard le soir. Des crottes de plus d’un centimètre ou des terriers au pied d’une terrasse trahissent un rat : la [dératisation à Joinville-le-Pont](/deratisation/joinville-le-pont) s’en charge. Un chien qui ne cesse de se gratter relève des [puces à Joinville-le-Pont](/puces/joinville-le-pont) ; une maison encombrée jusqu’au plafond demande d’abord un [nettoyage Diogène à Joinville-le-Pont](/nettoyage-diogene/joinville-le-pont).',
    ],
  },
  chiffres: [
    { valeur: '22,2 %', texte: 'des logements joinvillais sont des maisons (Wikipédia, 2022) : garages, vides sanitaires, abris de jardin et combles s’ajoutent aux caves d’immeubles dans la liste des refuges.', source: WIKI },
    { valeur: '8 982 hab/km²', texte: 'à Joinville-le-Pont selon l’Insee : une ville dense mais verte, où jardins et berges côtoient les sous-sols des résidences.', source: GEO },
    { valeur: '11 à 30 g', texte: 'pour une souris adulte (Wikipédia, en anglais) : un poids plume qui lui permet de grimper le long d’un tuyau ou d’une gaine jusqu’aux combles.', source: WIKI_HOUSE_MOUSE },
    { valeur: '5 à 10', texte: 'portées par an, de 5 ou 6 souriceaux en moyenne, selon l’université de Californie : une maison du bord de l’eau gagnée en octobre peut héberger une colonie au printemps.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Joinville-le-Pont : îles, canal, pavillons et lisière, cinq terrains différents',
    intro: 'La Marne découpe Joinville en deux rives, deux îles et un réseau de canaux. Pour un dératiseur, cela donne cinq terrains aux entrées bien distinctes : l’île Fanac sous le pont, le canal de Saint-Maur et le port, Polangis et Palissy le long de leur ru, les villas nées des maisons du dimanche, et Joinville-le-Haut jusqu’au bois.',
    zones: [
      {
        nom: 'L’île Fanac, sous le pont de Joinville',
        texte: 'Posée dans le lit de la rivière, l’**île Fanac** se rejoint par le pont, dont elle porte les appuis (Wikipédia). On y trouve l’école municipale des arts et un bâtiment d’aviron de 1883, ravagé par un incendie en 2005 puis rebâti à l’identique deux ans plus tard. Chemins étroits, vieux murs de pierre, palissades : une souris y trouve des interstices à chaque pas. L’eau ne l’intéresse pas, ses aliments suffisant à l’hydrater (université de Californie) ; ce sont les locaux fermés et les rangements de matériel qui l’attirent.',
        photo: photoVille('joinville-le-pont', 'chemin-de-l-ile-fanac.jpg', 'Chemin étroit de l’île Fanac, bordé d’une grille à canisses et d’un vieux mur de pierre', 'Un **chemin de l’île Fanac**, entre canisses et vieux mur : chaque joint de pierre descellé peut servir de porte à une souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_%C3%8Ele_Fanac_-_Joinville-le-Pont_(FR94)_-_2023-03-03_-_3.jpg'),
      },
      {
        nom: 'Canal de Saint-Maur, île des Saints-Pères et port de plaisance',
        texte: 'Un barrage ferme aux bateaux la grande boucle de la Marne ; ils passent par le tunnel de Saint-Maur puis une écluse, et le **canal de Saint-Maur** borde l’**île des Saints-Pères**, siège de services de la navigation (Wikipédia). Le **port de plaisance**, lui, a pris la place des bassins de baignade aménagés jadis dans la rivière. Autour, ateliers, remises et lieux de stockage restent fermés de longues semaines : un cadre rêvé pour un nid, au calme, entre bâches, cordages et cartons. Pour le traitement de ces locaux peu visités, nous préférons des pièges connectés, qui préviennent d’une capture sans déplacement inutile.',
        photo: photoVille('joinville-le-pont', 'ile-des-saints-peres-canal.jpg', 'Pointe boisée de l’île des Saints-Pères vue depuis le canal de Saint-Maur', 'La **pointe de l’île des Saints-Pères**, vue du canal : autour de l’eau, ce sont les locaux fermés et les remises qui servent d’abri aux souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Saints_P%C3%A8res_-_Joinville-le-Pont_(FR94)_-_2021-02-25_-_3.jpg'),
      },
      {
        nom: 'Polangis, Palissy et le ru',
        texte: 'À **Joinville-le-Bas**, le **ru de Polangis** serpente entre les maisons du quartier qui porte son nom ; Wikipédia rappelle qu’on l’a creusé pour les rameurs. De l’autre côté de l’avenue du Général-Gallieni, Palissy prolonge ce tissu de pavillons et de jardins. Haies, tas de bois, composteurs, abris et garages offrent à la souris une base d’été ; à l’automne, elle tente sa chance par un soupirail, une grille de vide sanitaire ou le seuil du garage. Ici, le traitement se mène de l’extérieur vers l’intérieur, façade comprise.',
        photo: photoVille('joinville-le-pont', 'canal-polangis-passerelle-belle-equipe.jpg', 'Le canal de Polangis vu depuis la passerelle de la Belle-Équipe, arbres nus et jardins au bord de l’eau', 'Le **ru de Polangis** depuis la passerelle de la Belle-Équipe : jardins et cabanons au bord de l’eau sont le terrain d’été des souris du quartier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Polangis_vu_depuis_Passerelle_Belle_%C3%89quipe_-_Joinville-le-Pont_(FR94)_-_2021-02-04_-_1.jpg'),
      },
      {
        nom: 'Des maisons du dimanche aux villas d’aujourd’hui',
        texte: 'Au temps des guinguettes, les Parisiens venaient le dimanche par le train de la ligne de Vincennes, ancêtre du RER A, et des maisons de week-end se sont construites au bord de l’eau. D’après Wikipédia, chacune était découpée en pièces indépendantes louées à trois ou quatre familles ; elles ont depuis fusionné pour former des villas. Ces transformations successives laissent derrière elles des cloisons ajoutées, des planchers anciens, des combles accessibles et des caves basses, qui sont pour la souris des cachettes toutes prêtes. Notre inspection va de la cave au grenier.',
        photo: photoVille('joinville-le-pont', 'maison-colombages-garage.jpg', 'Maison à pignons à colombages, garage à porte de bois et muret couvert de lierre à Joinville-le-Pont', 'Une **maison à colombages**, son garage et son muret couvert de lierre : porte de garage en bois et lierre contre la façade font partie des points à contrôler.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Joinville-le-Pont_(94)_Maisons_586.jpg'),
      },
      {
        nom: 'Joinville-le-Haut, du centre à la lisière du bois',
        texte: 'Sur la rive ouest, le centre, Vautier, les Canadiens, la résidence Espérance et le quai de la Marne rassemblent l’essentiel des immeubles, des commerces et des équipements. La **RN 4** traverse la commune d’est en ouest avant d’enjamber la rivière, et la gare de Joinville-le-Pont relie la ville à Paris. Côté bois de Vincennes, la végétation sert de réservoir : quand les nuits fraîchissent, les souris rejoignent caves, parkings et locaux à déchets des résidences proches. Dans ces immeubles, le traitement se décide avec le gestionnaire.',
        photo: photoVille('joinville-le-pont', 'hotel-de-ville.jpg', 'Façade de la mairie de Joinville-le-Pont et son parvis', 'La **mairie de Joinville-le-Pont** : c’est elle qu’on alerte pour des rongeurs sur la voie publique, le syndic restant le premier contact dans un immeuble.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_Joinville_Pont_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Joinville-le-Pont : 4 photos pour ne pas la confondre',
    intro: 'Au bord de la Marne, l’hésitation entre souris et rat est classique. La différence se lit d’abord aux traces : taille des crottes, hauteur des dégâts, matière du nid. Ces quatre repères valent pour une cuisine de Joinville-le-Haut comme pour un garage de Polangis ; si le doute persiste, une photo envoyée par WhatsApp nous suffit.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Petite et légère : **13 à 18 cm** en tout, queue de **7,5 à 10 cm** incluse, d’après l’université de Californie. Elle bondit jusqu’à environ **25 cm** et grimpe sans peine (université du Nebraska), ce qui explique qu’on la retrouve aussi bien dans les combles d’une villa qu’au troisième étage d’un immeuble. Un rat adulte est bien plus massif : comparez avec [rat ou souris, comment les distinguer](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** : à Joinville, elle passe l’été dans les jardins de Polangis et l’hiver dans les caves et les cuisines.' },
      },
      {
        nom: 'Les crottes, à mesurer',
        texte: 'Sombres, pointues aux extrémités, longues de **3 à 6 mm** : une seule souris en sème de **50 à 75** chaque jour, selon l’université du Nebraska. Au-delà d’un centimètre, pensez au rat. Pas de contact à mains nues : Santé publique France classe la souris parmi les réservoirs de la **leptospirose**, et la **salmonellose** comme la **chorioméningite lymphocytaire** figurent aussi dans la liste californienne. Notre guide pour [distinguer les crottes de rat et de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre) aide à trancher.',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes** près de pièces de 10 et 20 centimes : la photo idéale à nous envoyer depuis votre garage ou votre cuisine joinvillaise.' },
      },
      {
        nom: 'Le garde-manger attaqué',
        texte: 'Paquet de pâtes troué, croquettes dispersées, sac de graines pour oiseaux percé au garage, **odeur musquée** à l’ouverture d’un placard : la souris est installée. Elle bâtit son nid en effilochant papier, isolant ou chiffons, et le cache dans une caisse de cave, sous un meuble de cuisine ou dans la laine de verre des combles.',
        photo: { ...PH_PLACARD, legende: 'Un **fond de placard parsemé de crottes** : dans une villa joinvillaise, le cellier, le garage et les combles passent aussi à la lampe.' },
      },
      {
        nom: 'Les fissures de façade et les passages',
        texte: 'Pierre descellée, joint de brique creusé, porte de garage déformée, grille de vide sanitaire rouillée, passage de câble sous le seuil : dès **6 mm**, la souris entre. Pour colmater, l’université du Nebraska conseille le **mortier**, un **grillage à mailles de 6 mm**, du **treillis de cuivre** ou de la **fibre d’inox**. Pour inspecter votre maison méthodiquement : [les entrées des souris, une à une](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris lovée dans une fente** de façade : sur les maisons anciennes des bords de Marne, ces interstices se cherchent un à un.' },
      },
    ],
  },
  local: {
    titre: 'Joinville-le-Pont côté souris : la rivière, les maisons, le bois et les restaurants',
    paras: [
      'La Marne façonne la ville, mais elle n’attire pas la souris. Sur les berges, l’animal qu’on croise est le surmulot ; la souris domestique, qui se passe de boire (université de Californie), recherche des bâtiments : caves basses des immeubles du quai, remises des clubs nautiques, réserves des restaurants. Un logement au bord de l’eau se traite donc comme un autre, en commençant par localiser le nid et les entrées.',
      'Plus d’une maison sur cinq : c’est, pour la souris, un habitat sur mesure, entre cave, vide sanitaire, garage, abri de jardin et combles isolés. Entrée à l’automne, elle s’y multiplie vite, avec une gestation de **18 à 21 jours** et des jeunes déjà adultes au bout de **5 ou 6 semaines**, selon les chercheurs californiens. À l’abri, elle peut vivre deux à trois ans, contre moins d’un an dehors (Wikipédia, en anglais). Dans une maison, le traitement couvre donc tous les niveaux, sur devis après visite.',
      'La lisière du **bois de Vincennes**, les parcs et les jardins (la ville a reçu le label « Trois fleurs » en 2025, selon Wikipédia) entretiennent une population de petits rongeurs dans la végétation. Rien d’inquiétant tant qu’ils restent dehors. Le problème naît quand une souris trouve des graines pour oiseaux contre la façade, un composteur collé au mur ou une gamelle oubliée, puis une fente pour entrer. Éloigner ces tentations fait partie du traitement préventif.',
      'Joinville reste enfin une ville de guinguettes et de restaurants dansants, animés surtout à la belle saison (Wikipédia). Cuisines, réserves, caves à boissons et poubelles de fin de service attirent les rongeurs. Le règlement européen 852/2004 oblige ces établissements à organiser la maîtrise des nuisibles ; nous mettons en place postes numérotés, registre et attestation, en passant hors des heures d’ouverture.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Joinville-le-Pont (94340) : le déroulé en 4 temps',
    etapes: [
      { t: 'Une photo et un prix', x: 'Envoyez vos photos par WhatsApp, ou racontez-nous ce que vous observez au **07 68 07 72 19** : le rongeur est identifié et le prix annoncé avant de venir. Un appartement joinvillais démarre **à partir de 120 € TTC** ; pour une maison, un restaurant ou une copropriété, le devis est gratuit ([tarifs de la dératisation](/tarifs/deratisation)).' },
      { t: 'Le tour complet du bâtiment', x: 'En maison, le technicien commence dehors : façade, soupiraux, grilles de vide sanitaire, porte de garage, abri de jardin. Il passe ensuite à la cave, à la cuisine et aux combles. En immeuble, il part du logement puis descend au sous-sol, une fois le syndic d’accord. Toute ouverture d’au moins 6 mm est relevée.' },
      { t: 'Pièges et postes au bon endroit', x: 'Sur les passages repérés, des pièges mécaniques ou connectés vont par paires, espacés de **3 mètres** au plus (université de Californie) ; des plaques engluées longent les murs ; au garage et à la cave, des **postes d’appâtage verrouillés** reçoivent un biocide réservé aux professionnels. Pour un jardin où jouent des enfants, le [piège Ekomille](/services/deratisation-ecologique) capture sans raticide.' },
      { t: 'Rebouchage, contrôle et garantie', x: 'Les captures terminées, nous fermons les entrées au mortier, au grillage fin, au treillis de cuivre ou à la fibre d’inox. Une visite de contrôle vérifie le résultat ; un second passage complète le traitement s’il le faut, ou quand le devis l’a inscrit. Une attestation vous est remise, et le traitement est garanti **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Joinville-le-Pont (94340) : cinq situations au bord de la Marne',
    cas: [
      { t: 'Le pavillon de Polangis et son garage', x: 'Sac de graines éventré, isolant arraché sur le mur du garage, crottes sur l’établi : la souris vit au garage et visite la cuisine la nuit. Pièges contre les murs, boîtier verrouillé loin des enfants, brosse sous la porte basculante, et sacs rangés dans des bidons métalliques.' },
      { t: 'La villa remaniée aux cloisons creuses', x: 'Grattements dans une cloison ajoutée lors de la réunion de plusieurs logements, crottes sur le plancher du grenier : le nid est dans un vide. Le traitement repère les sorties, place les pièges aux points de passage et rebouche les trous laissés par d’anciens réseaux ([souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons)).' },
      { t: 'L’immeuble près du bois de Vincennes', x: 'Souris dans plusieurs caves, puis dans un appartement du rez-de-chaussée à l’automne. Le syndic fait traiter le sous-sol par des postes numérotés, nous grillageons soupiraux et bouches d’aération, et le logement touché est traité dans la foulée.' },
      { t: 'La guinguette ou le restaurant du quai', x: 'Crottes dans la réserve sèche à l’ouverture de la saison. Plan de postes numérotés, registre de contrôle, attestation pour l’inspection, visites hors service. Des crottes d’un centimètre ou des terriers sur la berge désignent un rat : place alors à la [dératisation à Joinville-le-Pont](/deratisation/joinville-le-pont).' },
      { t: 'Le local fermé d’une île', x: 'Remise ou atelier ouvert seulement de temps en temps, où le matériel rangé sert de nid. Pièges connectés pour être prévenu à distance, bas de porte et passages de câbles refermés, et conseils de rangement : bacs fermés plutôt que housses et cartons au sol.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Joinville-le-Pont : maison, location, copropriété, qui règle la note ?',
    paras: [
      'Si vous louez, la loi du 6 juillet 1989 joue pour vous : son article 6 fait obligation au propriétaire de louer un bien dépourvu de toute infestation par des nuisibles ou des parasites, et service-public.fr compte l’absence d’animaux nuisibles parmi les conditions de décence. Souris présentes dès l’emménagement ? Un courrier au bailleur, accompagné de photos datées, lance la démarche.',
      'Dans une copropriété de Joinville-le-Haut comme dans une petite résidence de Palissy, sous-sols, parkings, gaines et local à conteneurs relèvent de la collectivité des occupants. Le syndic ou le bailleur commande leur dératisation, et service-public.fr range cette dépense dans les charges qu’il peut répercuter sur les locataires. Traiter un seul appartement pendant que les souris prospèrent en bas ne mène nulle part.',
      'Propriétaire d’une maison, et Joinville en compte plus d’une sur cinq, vous gérez seul le traitement. Restaurateur, l’inspection peut vous demander la preuve de vos mesures. Notre attestation détaille les entrées trouvées et les zones traitées. Le cadre légal en détail : [location, copropriété et nuisibles : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte une intervention souris dans un logement joinvillais ?', a: 'Pour un appartement, comptez **à partir de 120 € TTC**. Une maison avec garage et cave, un restaurant du quai ou les sous-sols d’une copropriété font l’objet d’un devis gratuit, sur photos ou sur place, accepté avant le début du traitement ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Pouvez-vous intervenir en urgence un dimanche à Joinville ?', a: 'Oui : notre base de Saint-Maurice est dans la commune voisine, et nous travaillons le soir comme le week-end. Souris près d’un berceau, restaurant à la veille d’une inspection, fils rongés près du compteur : un appel ou une photo, et vous recevez un horaire et un tarif.' },
    { q: 'Ma maison donne sur la Marne : la rivière est-elle responsable de mes souris ?', a: 'Non. La souris domestique trouve dans ses aliments l’eau qu’il lui faut (université de Californie) ; elle veut un abri sec et des provisions, pas une rive. Celui qui creuse des terriers dans les talus, c’est le surmulot : dans ce cas, voyez la [dératisation à Joinville-le-Pont](/deratisation/joinville-le-pont).' },
    { q: 'Mon pavillon de Polangis a un garage et un jardin : comment la souris arrive-t-elle dans ma cuisine ?', a: 'En deux temps. D’abord le garage, par un bas de porte usé, une grille de vide sanitaire abîmée, un soupirail nu ou un tuyau qui traverse le mur ; puis la cuisine, par une porte de service ou une gaine. Le traitement porte sur les deux pièces à la fois, et chaque passage est ensuite fermé.' },
    { q: 'Ma villa est une ancienne maison du dimanche remaniée : pourquoi les souris s’y plaisent-elles ?', a: 'Parce que les réunions successives de logements laissent des cloisons creuses, des planchers anciens, des réseaux abandonnés et des combles peu visités, qui forment un dédale de cachettes. L’inspection doit couvrir toute la maison, de la cave au grenier, pour trouver le nid.' },
    { q: 'J’habite en lisière du bois de Vincennes : faut-il s’attendre à des souris chaque hiver ?', a: 'Le risque augmente aux premiers froids, quand les petits rongeurs des fourrés se rapprochent des immeubles. Faites contrôler soupiraux, bouches d’aération, portes de cave et local à déchets, et signalez toute trace au syndic. L’entretien du bois, lui, revient à la Ville de Paris.' },
    { q: 'Je tiens une guinguette ou un restaurant sur les bords de Marne : que dois-je faire ?', a: 'Le règlement (CE) 852/2004 exige de vous une maîtrise des nuisibles que l’inspection peut contrôler. Nous installons un dispositif numéroté dans la réserve, la cuisine et le local à déchets, notons chaque visite et vous remettons une attestation. Avant l’ouverture de la saison, un contrôle complet évite les mauvaises surprises.' },
    { q: 'Un local sur l’île Fanac ou l’île des Saints-Pères n’est ouvert que de temps en temps : comment le protéger ?', a: 'Un lieu fermé plusieurs semaines est un refuge parfait. Rangez le matériel textile dans des bacs fermés, ne laissez aucune nourriture, et faites vérifier le bas des portes et les passages de câbles. Un piège connecté vous prévient à distance dès la première capture.' },
    { q: 'La ville est très fleurie : mes massifs attirent-ils les souris ?', a: 'Les fleurs, non. Ce qui retient une souris près d’une maison, ce sont les graines pour oiseaux, le composteur, la gamelle laissée dehors, les tas de bois contre le mur. Joinville a obtenu le label « Trois fleurs » en 2025 (Wikipédia) : gardez vos jardins, mais éloignez ces tentations de la façade.' },
    { q: 'Ma maison repose sur un vide sanitaire : doit-on l’inspecter ?', a: 'Oui, s’il est accessible. Obscur, tempéré et jamais dérangé, il convient parfaitement à une souris, qui s’y glisse par une grille cassée puis gagne les pièces le long des tuyaux. Nous y plaçons pièges ou postes, et les grilles sont ensuite doublées d’un grillage à mailles de 6 mm.' },
    { q: 'Une souris prise vivante peut-elle être lâchée sur les berges de la Marne ?', a: 'Ce n’est pas conseillé : une souris déposée à moins de 800 mètres environ sait revenir (université de Californie), et les berges joinvillaises sont bordées de maisons. Mieux vaut boucher ses passages aussitôt après la capture.' },
    { q: 'Je loue une chambre ou un studio aux visiteurs des bords de Marne : comment éviter les souris ?', a: 'Placards sans denrées entamées, poubelle sortie au départ de chaque hôte, et un tour rapide des plinthes à chaque ménage. Un piège de contrôle caché derrière l’électroménager donne l’alerte. Si un client aperçoit une souris, nous venons discrètement ([souris dans une location courte durée](/blog/souris-airbnb-saint-maur-des-fosses)).' },
    { q: 'Une souris peut-elle monter à l’étage ou dans les combles ?', a: 'Sans difficulté : elle grimpe le long des tuyaux et des gaines, et franchit environ 25 cm d’un bond (université du Nebraska). Dans une maison, les combles isolés lui offrent un nid douillet. Des crottes sur le plancher du grenier ou de l’isolant arraché suffisent à la repérer.' },
    { q: 'Pourquoi des souris apparaissent-elles surtout à l’automne ?', a: 'Parce que le froid la pousse vers les maisons : en plein air, sa vie tient en moins d’un an, alors qu’un toit lui en offre deux ou trois (Wikipédia, en anglais). Installée, elle enchaîne les portées, jusqu’à dix par an selon l’université de Californie. Dès les premières crottes, mieux vaut agir.' },
    { q: 'Comment nettoyer un garage ou une cave souillés par des souris ?', a: 'Avant d’entrer, ouvrez et laissez aérer une demi-heure. Gants enfilés, vaporisez sur les crottes une solution d’eau de Javel (un volume pour neuf volumes d’eau), patientez 5 minutes, puis ramassez au papier, enfermé ensuite dans un sac. Pas de balai ni d’aspirateur à sec, insistent les CDC américains ([leptospirose : nos conseils](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Où placer un piège de surveillance dans une maison avec garage ?', a: 'Au garage, le long de la plinthe ; à la cuisine, derrière le réfrigérateur ; à la cave, près du soupirail. Allez-y par paires et sans dépasser 3 mètres entre deux pièges, conseille l’université de Californie ([où poser un piège à souris](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Paille de fer, ultrasons : est-ce que cela marche contre les souris ?', a: 'Pas durablement. La paille de fer rouille, d’autant plus vite au bord de l’eau, et l’université de Californie accorde aux appareils à ultrasons une efficacité très faible ([notre article sur les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)). Mortier, treillis de cuivre ou fibre d’inox ferment les trous ; le piégeage règle le reste.' },
    { q: 'Combien de temps dure l’élimination des souris dans une maison ?', a: 'Les premières captures arrivent vite ; un appât de poste, lui, agit en plusieurs jours selon l’université de Californie. Le reste tient au nombre d’animaux et aux trous à fermer. Au contrôle, nous vérifions qu’il n’y a plus de prises, et un second passage a lieu si besoin.' },
    { q: 'Intervenez-vous dans les communes voisines de Joinville-le-Pont ?', a: 'Oui, à commencer par [Saint-Maurice](/souris/saint-maurice), où se trouve notre base, et par le [12e arrondissement de Paris](/souris/paris-12), dont dépend le bois de Vincennes qui borde la ville. Nous couvrons aussi les autres villes des bords de Marne, comme [Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses), [Champigny-sur-Marne](/souris/champigny-sur-marne) et [Nogent-sur-Marne](/souris/nogent-sur-marne), et tout le [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Les souris sont revenues après le traitement : que faites-vous ?', a: 'Votre garantie court sur un an. Nous revenons dans les pièces concernées, trouvons l’accès qui a échappé au premier tour et traitons de nouveau. Pour un premier devis, toujours gratuit : **07 68 07 72 19**, ou une photo par WhatsApp. Un véhicule sans logo est possible sur demande.' },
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
      titre: 'Souris à Joinville-le-Pont (94340) : 7 choses à savoir',
      points: [
        '**À partir de 120 € TTC** en appartement ; devis gratuit pour une maison, un restaurant ou une copropriété ([tarifs](/tarifs/deratisation)).',
        '**Plus d’une maison sur cinq** : garage, vide sanitaire et combles font partie de l’inspection.',
        '**La rivière n’attire pas la souris** : ce sont les abris secs et la nourriture qui la retiennent.',
        '**À l’automne**, les souris des jardins et du bois cherchent à entrer dans les maisons.',
        '**6 mm suffisent** : chaque entrée trouvée est rebouchée après les captures.',
        '**Un dispositif choisi pour le lieu** : pièges, plaques, boîtiers à clé ou multicapture Ekomille.',
        '**Base voisine à Saint-Maurice**, soirs et week-ends, Certibiocide, attestation, garantie 1 an.',
      ],
    },
    barometre: 'Taille, poids, rythme de reproduction, crottes : nous ne citons que des sources publiques ou universitaires, du Nebraska à Santé publique France, listées en fin de page avec l’Insee et Wikipédia. Pour aller plus loin : [la souris en Île-de-France](/services/souris).',
    interventionNote: 'Un chantier réel raconté en détail : [la souris prise à la plaque engluée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Vous louez une chambre d’hôtes ou un gîte : [piège à glu dans une location, ce qu’il faut savoir](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Maison, immeuble ou restaurant : nos méthodes contre les souris à Joinville-le-Pont',
      intro: 'Garage de Polangis, sous-sol d’immeuble près du bois, réserve d’un restaurant du quai : chacun appelle son propre dispositif. Notre dératiseur choisit parmi ces outils pour mener à bien l’élimination des souris.',
      items: [
        { t: 'Pièges mécaniques et connectés', x: 'En binômes le long des murs, sur les trajets que trahissent les crottes. Un modèle connecté envoie une alerte dès qu’il se déclenche, pratique pour une remise, un local d’île ou une maison peu occupée.' },
        { t: 'Plaques engluées', x: 'À plat contre les parois, dans des pièces où ni enfant ni animal n’entre, et vérifiées à chaque passage.' },
        { t: 'Boîtiers d’appâtage à clé', x: 'Le biocide professionnel y reste enfermé ; un technicien **Certibiocide** les place en cave, au garage ou au sous-sol. Comptez plusieurs jours avant que l’appât agisse.' },
        { t: 'Ekomille, zéro raticide', x: 'Ce [piège multicapture](/services/deratisation-ecologique) retient les rongeurs sans aucun produit : une solution pour un potager, une école ou une maison avec animaux.' },
        { t: 'Le rebouchage des entrées', x: 'Mortier, treillis de cuivre, fibre d’inox ou grillage à mailles de 6 mm, comme le préconise l’université du Nebraska : la dernière étape, celle qui fait tenir le traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Joinville-le-Pont : ce que change une société de dératisation installée à côté',
      items: [
        { t: 'Un tarif sans surprise', x: 'Fixé sur photo ou au téléphone : 120 € TTC minimum en appartement, devis offert pour une maison ou un restaurant.' },
        { t: 'Une inspection de la cave au grenier', x: 'Notre dératiseur cherche le nid et les entrées avant de poser le moindre piège.' },
        { t: 'Des techniciens Certibiocide', x: 'La certification exigée pour manipuler les biocides professionnels.' },
        { t: 'Des entrées rebouchées', x: 'Sans rebouchage, une autre souris prend la place : nous fermons ce que nous trouvons.' },
        { t: 'Une attestation détaillée', x: 'Entrées repérées et pièces traitées y figurent, pour le propriétaire, la copropriété ou l’inspecteur.' },
        { t: 'Une équipe voisine, même en urgence', x: 'Notre base de Saint-Maurice est voisine de Joinville : nous arrivons vite, en véhicule banalisé si vous le demandez.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Joinville-le-Pont : bons gestes et erreurs à éviter',
      faire: [
        'Transvaser farine, pâtes, céréales et croquettes dans des **boîtes fermées**.',
        'Ranger les **sacs de graines** du garage dans des bidons métalliques.',
        'Photographier quelques **crottes**, une pièce posée à côté.',
        'Lister les endroits touchés : **garage, cave, cuisine, combles**.',
        'Laisser l’accès libre au **vide sanitaire** et sous l’évier.',
      ],
      eviter: [
        'Passer le balai ou l’aspirateur sur des crottes **sèches**.',
        'Colmater les trous **avant** notre visite.',
        'Poser des **appâts du commerce** dans la cuisine ou le garage.',
        'Oublier la **gamelle** de l’animal sur la terrasse le soir.',
        'Garder le **composteur** et le tas de bois collés à la façade.',
      ],
      note: 'Vous venez de voir une souris filer dans la cuisine ? Les premiers réflexes : [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Le tarif joinvillais tient au type de lieu (appartement, maison avec garage et cave, restaurant, copropriété), aux pièces à traiter et au nombre de passages à boucher. À partir de 120 € TTC pour un appartement ; ailleurs, devis gratuit.',
    garantie: {
      titre: 'Souris de nouveau à Joinville-le-Pont : la garantie d’un an en pratique',
      paras: [
        'Si la souris revient, c’est par un accès resté ouvert ou rouvert : porte de garage déformée, grille de vide sanitaire, cloison creuse, cave voisine jamais traitée.',
        'Pendant **un an**, nous retournons sur place, retrouvons cet accès et reprenons le traitement des zones du devis. Quand la cause est dans les parties communes, notre constat écrit appuie votre demande auprès du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Guinguettes, clubs nautiques, copropriétés : nos contrats souris à Joinville-le-Pont',
      intro: 'Denrées jetées, câbles rongés, contrôle sanitaire défavorable : pour un professionnel, la souris a un coût. Le suivi s’ajuste au lieu et à la saison.',
      items: [
        { t: 'Guinguettes et restaurants', x: 'Contrôle avant la saison, postes numérotés, registre et attestation, visites hors service (règlement 852/2004).' },
        { t: 'Locaux nautiques et remises', x: 'Pièges connectés et rebouchage pour des lieux fermés de longues semaines.' },
        { t: 'Syndics et bailleurs', x: 'Sous-sols, parkings et locaux à conteneurs traités le même jour, avec un rapport par bâtiment.' },
        { t: 'Établissements scolaires', x: 'Boîtiers fermés ou piège sans raticide, contrôles programmés pendant les congés.' },
      ],
    },
    prevention: {
      titre: 'Une fois le traitement fini : protéger durablement sa maison joinvillaise',
      items: [
        { t: 'La façade', x: 'À chaque saison, passez en revue soupiraux, grilles de vide sanitaire, seuil du garage et traversées de tuyaux ; bouchez tout ce qui dépasse 6 mm.' },
        { t: 'Le jardin', x: 'Composteur, bûches et mangeoires loin des murs, graines conservées en bidon.' },
        { t: 'Le garage', x: 'Aucune nourriture stockée, étagères plutôt que cartons au sol, brosse sous la porte.' },
        { t: 'La cuisine', x: 'Contenants fermés, miettes ramassées, gamelles vidées le soir.' },
        { t: 'Le piège témoin', x: 'Gardé au garage ou à la cave, il donne l’alerte au premier retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Joinville-le-Pont (94340) : un exterminateur dans la commune voisine',
      paras: [
        'Souris dans la chambre d’un tout-petit, réserve de guinguette souillée avant un contrôle, fils dénudés dans le garage : ces **urgences** sont prises en priorité, y compris tard le soir et le week-end.',
        'Un appel au **07 68 07 72 19**, ou une photo sur WhatsApp, et nous vous proposons prix et créneau. Le technicien part de Saint-Maurice avec de quoi piéger, sécuriser et reboucher, et l’élimination débute dès sa première visite.',
      ],
    },
    mairieNote: 'Dans un immeuble joinvillais, prévenez en premier le syndic ou le bailleur. Rongeurs sur un quai ou dans la rue : la mairie de Joinville-le-Pont est compétente ; dans le bois de Vincennes, c’est la Ville de Paris.',
  },
}
export default fiche
