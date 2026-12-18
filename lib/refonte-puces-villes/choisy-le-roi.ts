// Puces à Choisy-le-Roi : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94022) et dossier maquettes/outils/derat-blocs/dossiers/choisy-le-roi.txt (extraits Wikipédia).
// Voisines limitrophes (Wikipédia) : Alfortville, Créteil, Valenton, Villeneuve-Saint-Georges, Orly, Thiais, Vitry-sur-Seine.
// Écartés : hauteur de la tour du Parc (68 m) et seuil de 50 m (chiffres absents de l’extrait), nom de la tour de bureaux,
// siècle du bac (absent), personnes et sociétés citées par Wikipédia. Pavillons de la rue des Pâquerettes : alt de la photo.
// Faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94022', 'Choisy-le-Roi')
const WIKI_C = wiki('Choisy-le-Roi', 'deux rives de la Seine, tours de la dalle, quartier Barbusse, vestiges du château, parcs, RER C et tramway T9')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Tour de la dalle où un chat d’appartement se met à se gratter, maison dont le chien revient des berges, logement repris près de la gare du RER C, studio rouvert après l’été : de part et d’autre de la Seine, à Choisy-le-Roi, les puces suivent des itinéraires variés. Notre méthode : localiser leur point de départ, puis assainir sols et tissus pièce par pièce.',
  societe: {
    titre: 'Société de désinsectisation à Choisy-le-Roi (94600) : une ville à cheval sur la Seine, des puces logées dans les sols',
    paras: [
      'Avec Paris, Choisy-le-Roi est la seule commune de la petite couronne à s’étendre sur les deux rives de la Seine, rappelle Wikipédia. Sur **5,42 km²**, l’Insee y compte **45 946 Choisyens**. Tours de la dalle, résidences du secteur **Barbusse**, allées bordées de meulière, parcs des **Gondoles** et de la **Mairie** : chaque décor cache ses puces à sa façon, et notre recherche s’adapte à chacun.',
      'Quand l’animal se gratte, on soigne l’animal. C’est utile, mais insuffisant : d’après l’article de Wikipédia sur la puce du chat, seules **5 %** des puces d’une infestation se trouvent sur la bête, contre **95 %** dans le logement, à l’état d’œufs, de larves et de cocons. Notre **société de désinsectisation** prend en charge ce réservoir caché ; le vétérinaire, le chien ou le chat.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice** et interviennent à Choisy-le-Roi sept jours sur sept, en soirée comme le week-end. Si la source est un rongeur, la ville a ses pages [souris à Choisy-le-Roi](/souris/choisy-le-roi) et [dératisation à Choisy-le-Roi](/deratisation/choisy-le-roi) ; si les boutons évoquent plutôt une punaise, consultez [punaises de lit à Choisy-le-Roi](/punaises-de-lit/choisy-le-roi).',
    ],
  },
  chiffres: [
    { valeur: '8 475 hab/km²', texte: 'à Choisy-le-Roi, où 45 946 habitants se partagent 5,42 km² : dans les tours comme dans les résidences, un même palier réunit plusieurs foyers et leurs animaux.', source: GEO },
    { valeur: '88 m', texte: 'pour la tour de l’Église et 81 m pour la tour de la Seine, deux des trois immeubles de grande hauteur de la dalle (Wikipédia). En étage élevé, les puces arrivent avec un animal, un ancien occupant ou un meuble : l’altitude ne protège pas.', source: WIKI_C },
    { valeur: '90 %', texte: 'des œufs d’une moquette partent à l’aspirateur, contre 15 à 27 % des larves seulement : d’où la nécessité d’un produit qui atteint les jeunes stades restés au sol.', source: WIKI_FELIS },
    { valeur: '12 à 174 jours', texte: 'pour passer de l’œuf à l’adulte, selon la chaleur et l’humidité : dans un appartement chauffé de la dalle, le cycle continue en plein hiver.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Choisy-le-Roi : cinq décors de part et d’autre du fleuve',
    intro: 'De son domaine royal, Choisy-le-Roi a gardé un parc et des pavillons de garde ; de son passé fluvial, des quais ; du XXe siècle, une dalle et ses tours. Quatre parcs ponctuent la ville (Gondoles, Mairie, Maurice-Thorez et parc interdépartemental des sports). Pour les puces, chaque décor appelle un regard différent ; en voici cinq.',
    zones: [
      {
        nom: 'Le quartier des Gondoles et sa ferme pédagogique',
        texte: 'Au **quartier des Gondoles**, se trouve une **ferme pédagogique**, avec ses animaux et son parc de jeux ; la ville compte aussi le **parc des Gondoles**, ses allées fleuries et son plan d’eau. Une précision utile aux familles : chez soi, la puce que l’on retrouve sur le chien comme sur le chat est, plus de neuf fois sur dix, la **puce du chat**. Quand des piqûres commencent, ce sont donc d’abord les animaux de compagnie, les chats du voisinage et les rongeurs (NPIC) qu’il faut regarder. Dans le parc, les pelouses ensoleillées dessèchent les jeunes puces ; les massifs ombragés les ménagent davantage.',
        photo: photoVille('choisy-le-roi', 'ferme-pedagogique-gondoles.jpg', 'La grange en bois et l’enclos d’un cheval blanc à la ferme pédagogique des Gondoles', 'La grange et l’enclos de la **ferme pédagogique des Gondoles** : à la maison, la puce trouvée sur chiens et chats est neuf fois sur dix la puce du chat.', '1quidam', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ferme_du_parc_des_Gondoles_de_Choisy-le-Roi.JPG'),
      },
      {
        nom: 'Les bords de Seine et leurs péniches',
        texte: 'Le fleuve partage la ville en deux. L’existence d’un bac y est attestée de longue date, et dès **1738** une liaison fluviale vers Paris desservait Choisy deux fois par semaine ; aujourd’hui, une piste cyclable longe les berges jusqu’à la capitale. Péniches amarrées, quais, talus plantés : au bord de l’eau, l’ombre humide sous la végétation convient mieux aux jeunes puces que le bitume en plein soleil. Un chien promené chaque jour le long de la Seine peut y croiser chats errants et rongeurs, deux porteurs de puces selon le NPIC. Au retour, paillasson, panier et canapé recueillent les œufs : nous les traitons en premier.',
        photo: photoVille('choisy-le-roi', 'seine-peniches.jpg', 'Des péniches amarrées au quai de la Seine à Choisy-le-Roi', 'Des **péniches amarrées** au quai : sur les talus ombragés des berges, les jeunes puces se dessèchent moins qu’au soleil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fleuve_Seine_-_Choisy-le-Roi_(FR94)_-_2026-02-07_-_1.jpg'),
      },
      {
        nom: 'Le parc de la Mairie et les vestiges du château',
        texte: 'Du château ne subsistent que l’entrée (saut-de-loup, fossé sec et deux pavillons de gardiens), qui sert aujourd’hui d’écrin à la mairie dans un **parc paysager de style Napoléon III**, et une aile de communs devenue la **cité Anatole-France**. La ville garde aussi la **cathédrale Saint-Louis-et-Saint-Nicolas**, la **Maison des Pages** de 1792 et une ancienne gare décorée de céramiques de Choisy-le-Roi. Dans un logement ancien, les rainures d’un vieux plancher et une cave sombre abritent larves et cocons hors de portée de l’aspirateur. Nous insistons sur ces joints, sur les plinthes et, si l’animal y descend, sur la cave.',
        photo: photoVille('choisy-le-roi', 'pavillon-sud-parc-mairie.jpg', 'Le pavillon sud en pierre de l’ancienne entrée du château dans le parc de la Mairie de Choisy-le-Roi', 'Le **pavillon sud**, ancienne entrée du château, dans le **parc de la Mairie** : dans un logement ancien, les joints du plancher abritent larves et cocons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_Sud_Parc_Mairie_-_Choisy-le-Roi_(FR94)_-_2021-03-09_-_1.jpg'),
      },
      {
        nom: 'Le square Danton et la vie en immeuble',
        texte: 'Entre deux résidences, le **square Danton** étire pelouse et allée sous les arbres. Choisy-le-Roi vit aussi en hauteur : sur la « dalle » se dressent la **tour de l’Église**, la **tour de la Seine** et la **tour du Parc**, entourées de huit autres immeubles très hauts. Au nord de l’avenue Jean-Jaurès, le secteur **Barbusse** est classé quartier prioritaire. En immeuble, les puces arrivent par l’animal du foyer, par un ancien occupant, ou par les communs : un rongeur au sous-sol ou un chat errant dans un local peut suffire à faire piquer des logements sans animal. Nous examinons les caves avant de traiter, et organisons si besoin une intervention contre les [souris à Choisy-le-Roi](/souris/choisy-le-roi).',
        photo: photoVille('choisy-le-roi', 'square-danton.jpg', 'La pelouse, l’allée et les arbres du square Danton entre deux résidences', 'Le **square Danton**, entre deux résidences : en immeuble, une infestation sans animal conduit d’abord à inspecter caves et locaux communs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Danton_-_Choisy-le-Roi_(FR94)_-_2022-04-07_-_1.jpg'),
      },
      {
        nom: 'L’allée des Terrasses-de-Seine et ses murs de meulière',
        texte: 'Entre ses deux murs de meulière, l’**allée des Terrasses-de-Seine** évoque le Choisy des clôtures de pierre et des maisons individuelles, que l’on retrouve par exemple dans les pavillons à toits de tuiles de la **rue des Pâquerettes**. Ici, la source des puces peut se trouver dehors : un chat du voisinage qui dort au pied d’un mur à l’ombre, sous une terrasse ou dans un abri y laisse des œufs, et le chien de la maison les rapporte au salon. Le soleil dessèche les jeunes puces : dégager les recoins sombres, éclaircir le pied des murs, rentrer les vieux coussins de jardin aide le traitement de la maison à tenir dans la durée.',
        photo: photoVille('choisy-le-roi', 'allee-des-terrasses-de-seine.jpg', 'L’allée des Terrasses-de-Seine entre des murs de meulière à Choisy-le-Roi', 'L’**allée des Terrasses-de-Seine** entre ses murs de meulière : au pied d’un mur à l’ombre, un chat de passage peut laisser des œufs de puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Terrasses_Seine_-_Choisy-le-Roi_(FR94)_-_2021-03-09_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Choisy-le-Roi : quatre stades à identifier sur photo',
    intro: 'Avant de voir une puce, on voit ses effets : un animal agité, des démangeaisons le soir, un grain sombre qui saute du tapis. Ces quatre photos aident à faire le tri ; pour une identification certaine, envoyez la vôtre par WhatsApp, c’est gratuit.',
    items: [
      {
        nom: 'L’adulte, petit sauteur aplati',
        texte: 'Il mesure **1 à 3 mm**, arbore une teinte brun foncé, n’a pas d’ailes et présente un corps aplati de côté (NPIC). Il bondit à **18 cm** de hauteur et **33 cm** de distance. Chez les chiens et les chats, la puce du chat représente plus de **90 %** des puces recueillies, et les adultes forment à peine **5 %** d’une population : en apercevoir signifie que le logement en héberge bien davantage sous d’autres formes.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : dans un appartement choisyen, c’est elle qui saute sur le chien comme sur le chat.' },
      },
      {
        nom: 'La larve, cachée au ras du sol',
        texte: 'Sans pattes, blanchâtre, allongée, la larve passe sa vie au sol : entre les fibres de la moquette, sous le canapé, au creux du coussin de l’animal. Elle représente **35 %** d’une population de puces. Un passage d’aspirateur emporte environ **90 %** des œufs d’une moquette, mais seulement **15 à 27 %** des larves : un régulateur de croissance doit prendre le relais pour stopper leur développement.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce**, absente du pelage : dans une tour de la dalle, elle vit dans la moquette ou le tapis du salon.' },
      },
      {
        nom: 'Le cocon, l’étape de l’attente',
        texte: 'Au terme de sa croissance, la larve file un **cocon** discret, plaqué contre une plinthe, sous un lit ou dans un recoin de placard. À ce stade, qui regroupe **10 %** de la population, la puce formée peut attendre **jusqu’à 12 mois** si la température reste fraîche, d’après l’université de Californie. D’où ces quelques puces qui bondissent encore une **quinzaine de jours** après un traitement avec régulateur de croissance.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** le long d’une plinthe : dans un logement de Choisy-le-Roi vide entre deux locataires, ils patientent jusqu’au suivant.' },
      },
      {
        nom: 'Les piqûres, regroupées en bas des jambes',
        texte: 'Petites papules rouges en grappe, qui grattent, placées bas (**chevilles**, **mollets**) : la puce bondit depuis le sol et vise rarement plus haut. Les marques des moustiques et des punaises de lit diffèrent, comme le montre [piqûre de punaise, de puce ou de moustique : les différences](/blog/piqures-punaise-puce-ou-moustique-difference). Pour une piqûre qui s’infecte ou qui vous inquiète, consultez un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en petits groupes sur le bas de la jambe, typiques d’un insecte qui saute depuis le sol.' },
      },
    ],
  },
  local: {
    titre: 'Choisy-le-Roi au quotidien : tours, berges, emménagements et rentrées de vacances',
    paras: [
      'La verticalité d’abord. Sur la dalle, la tour de l’Église (88 m) et la tour de la Seine (81 m) voisinent avec la tour du Parc, et huit autres immeubles très hauts complètent le paysage. Habiter tout en haut ne met pas à l’abri : les puces voyagent avec un animal, un meuble d’occasion ou les cocons laissés par un occupant précédent. Et quand un rongeur ou un chat errant s’installe dans les sous-sols, il peut apporter des puces dans le bâtiment (NPIC). Nous signalons alors la source au gestionnaire, qui peut faire intervenir une [dératisation à Choisy-le-Roi](/deratisation/choisy-le-roi) dans les communs.',
      'Les emménagements ensuite. La gare du RER C met Choisy-le-Roi à portée directe d’Austerlitz et de Saint-Michel - Notre-Dame, le tramway T9 y marque quatre arrêts (**Verdun - Hoche**, **Rouget-de-Lisle**, **Carle - Darthé**, **Four - Peary**), et le futur T Zen 5 doit y trouver un terminus. Quand un logement change de mains, l’animal de l’ancien locataire peut avoir laissé des cocons dans la moquette ou les lames du parquet. L’université du Kentucky note même qu’un logement vide peut retarder la sortie des adultes jusqu’à l’arrivée d’occupants. Photos datées, état des lieux, courrier au bailleur : notre article [puces au retour de vacances ou dans un logement vide](/blog/puces-retour-de-vacances-logement-vide) détaille les bons réflexes.',
      'Le fleuve joue aussi son rôle. Berges plantées, chemins le long de la Seine, parc des Gondoles, parc interdépartemental des sports : les chiens choisyens ont de quoi se promener. Le soleil dessèche les jeunes puces, mais l’ombre humide des massifs et des talus leur convient (NPIC), et c’est là qu’un chien peut croiser un chat errant ou un rongeur. Au retour, un coup d’œil au pelage et un passage d’aspirateur sur le paillasson et le panier valent mieux qu’un fumigène, que l’université du Kentucky ne recommande d’ailleurs pas contre les puces.',
      'Enfin, les vacances. Fermer un appartement deux mois ne suffit pas : au frais, une puce formée attend jusqu’à un an dans son cocon, et le cycle complet s’étale de 12 à 174 jours selon la température et l’humidité. Ce sont les premiers rentrés qui en font les frais, au salon comme dans la chambre. Aspirez toutes les pièces le jour du retour, jetez le sac dehors, et appelez-nous si les piqûres persistent.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Choisy-le-Roi (94600) : déroulé de notre visite',
    etapes: [
      { t: 'Avant de venir : comprendre l’origine', x: 'Votre logement abrite-t-il un animal ? Avez-vous emménagé récemment, quitté les lieux pendant l’été, rapporté un meuble chiné ? Ces quelques questions orientent la recherche. Une photo de l’insecte ou des boutons suffit pour confirmer le diagnostic et chiffrer : **dès 120 € TTC** pour un appartement, sur devis pour une maison ou un local ([prix du traitement des puces](/tarifs/puces)).' },
      { t: 'Sur place : remonter la piste', x: 'Notre technicien commence par la couchette de l’animal, puis suit ses habitudes : canapé, tapis, dessous de lit, rebords, plinthes, fentes du plancher. Dans une maison, il ouvre la cave et l’abri de jardin ; en tour ou en résidence, il cherche des signes de rongeurs dans les sous-sols et les locaux à déchets. Sans animal au foyer, cette visite désigne la source.' },
      { t: 'Le traitement proprement dit', x: 'Un **insecticide professionnel, enrichi d’un régulateur de croissance**, est appliqué sur les sols, le long des plinthes et sur les textiles d’ameublement : les adultes meurent, et ni les œufs ni les larves n’atteignent l’âge adulte. La **vapeur sèche** traite à part le canapé, les coussins et le couchage. L’animal, lui, est soigné par le vétérinaire : nous fixons notre visite en fonction de son rendez-vous pour attaquer le cycle des deux côtés.' },
      { t: 'Après : patience et garantie', x: 'Environ deux semaines durant, des adultes sortent encore des cocons : aspirez tous les jours ou tous les deux jours, évitez de laver les sols à grande eau et videz le sac dehors. Au-delà de **quatre semaines**, un nouveau traitement peut s’avérer nécessaire : nous revenons **si besoin**, dans le cadre de la **garantie 1 an**, et remettons une attestation pour le bailleur ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Choisy-le-Roi (94600) : cinq scénarios que nous connaissons',
    cas: [
      { t: 'Un chat d’appartement en haut d’une tour', x: 'Le chat ne quitte jamais son douzième étage, et il se gratte. Les puces sont arrivées par un meuble chiné, par l’ancien occupant ou depuis les caves, où passent des rongeurs. Le vétérinaire soigne le chat ; nous traitons l’appartement à la même période, arbre à chat, coussins et dessous des lits compris.' },
      { t: 'Des piqûres dès la remise des clés', x: 'Nouveau bail près de la gare, aucun animal, et des boutons aux chevilles la première semaine. Le locataire précédent vivait avec un chien ; les cocons attendaient dans la moquette. Nous traitons sols et tissus, puis remettons une attestation au nouvel occupant, utile pour son courrier au propriétaire.' },
      { t: 'La maison et les chats du voisinage', x: 'Le chien de la maison est protégé, mais il recommence à se gratter : contre un mur de meulière, à l’ombre, des chats du quartier ont pris leurs habitudes. Nous traitons l’intérieur et vous montrons comment rendre ces recoins moins accueillants : lumière, dégagement, coussins rentrés.' },
      { t: 'Un logement bas sans animal', x: 'Rez-de-chaussée d’une résidence, ni chien ni chat, et des piqûres qui reviennent. Dans les caves, des traces de rongeurs ou la couche d’un chat errant donnent l’explication. Nous traitons l’appartement, consignons nos constats et vous aidons à saisir le bailleur, chargé des parties communes.' },
      { t: 'La rentrée après l’été', x: 'Volets clos tout l’été, appartement en apparence sain, puis des démangeaisons dès le premier soir. Les puces formées avaient attendu dans leurs cocons. Nous traitons toutes les pièces où vivait l’animal avant le départ et laissons un calendrier d’aspiration pour les quinze jours suivants.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Choisy-le-Roi : qui règle le traitement, du locataire au syndic ?',
    paras: [
      'Point de départ : l’article 6 de la loi du 6 juillet 1989, qui interdit de louer un logement infesté d’espèces nuisibles ou de parasites ; service-public.fr compte aussi l’absence d’animaux nuisibles parmi les critères de décence. Des puces présentes dès la remise des clés relèvent donc en principe du **propriétaire**. Envoyez-lui un courrier daté, avec vos photos et la date d’arrivée.',
      'Votre animal a introduit les puces en cours de bail ? La dépense est en général pour vous. Une cause collective change la donne : rongeurs dans les caves d’une tour, chats réfugiés dans un local à vélos ou une cour. Le **bailleur** ou le **syndic** doit alors faire traiter les communs, quitte à répercuter cette désinsectisation au titre des **charges récupérables**.',
      'Dans les grands immeubles de la dalle comme dans une résidence plus modeste, alertez ensemble le gardien, le gestionnaire et vos voisins de palier : traiter un seul appartement pendant que la source reste active au sous-sol ne mène pas loin. Notre attestation détaille les pièces traitées et l’origine probable ; la répartition des coûts est expliquée dans [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour éliminer les puces d’un appartement à Choisy-le-Roi ?', a: 'Notre tarif commence à **120 € TTC** pour un appartement, avec un devis gratuit établi avant le déplacement. Maison, local professionnel ou infestation installée depuis des mois : nous chiffrons sur photo ([tarifs des traitements anti-puces](/tarifs/puces)).' },
    { q: 'Une urgence un samedi soir à Choisy-le-Roi : pouvez-vous intervenir ?', a: 'Oui : nous travaillons tous les jours, soirées et week-ends inclus, depuis Saint-Maurice. Signalez un bébé piqué ou une entrée dans les lieux imminente, nous adaptons l’horaire.' },
    { q: 'J’habite une tour de la dalle et mon chat ne sort jamais : d’où viennent ses puces ?', a: 'D’un ancien occupant, d’un meuble acheté d’occasion ou des sous-sols, si des rongeurs y vivent. La hauteur ne protège pas. Le vétérinaire traite le chat, et nous traitons l’appartement au même moment pour éviter que le sol ne le recontamine.' },
    { q: 'Dans une tour, faut-il traiter tout l’immeuble ?', a: 'Pas forcément. Si l’infestation vient de votre animal, seul votre logement est concerné. Si plusieurs foyers sont piqués ou si des rongeurs occupent les caves, le gestionnaire doit faire rechercher la source dans les parties communes ; nous intervenons alors à l’échelle du bâtiment.' },
    { q: 'Je vis dans le secteur Barbusse et je suis piqué sans animal : que faire ?', a: 'Écrivez au bailleur, photos à l’appui, et signalez les traces éventuelles de rongeurs dans les caves ou les locaux. Votre logement peut être traité rapidement, mais la source commune doit l’être aussi pour que l’infestation ne revienne pas.' },
    { q: 'Mon chien se promène tous les jours sur les berges de la Seine : risque-t-il des puces ?', a: 'Le contact avec d’autres animaux et les zones d’ombre humides sont les situations à surveiller ; les surfaces ensoleillées le sont moins, car le soleil dessèche les jeunes puces (NPIC). Une protection choisie par le vétérinaire et un coup d’œil au pelage au retour limitent les risques.' },
    { q: 'Mon chien joue au parc interdépartemental des sports : où se cachent les puces dans un parc ?', a: 'Pas sur les grandes pelouses au soleil, qui dessèchent les jeunes puces, mais dans les coins ombragés et humides : sous les massifs, au pied des haies, là où passent chats errants, rongeurs et animaux sauvages (NPIC). Au retour, inspectez le pelage et aspirez le panier.' },
    { q: 'Ma maison est entourée de murs de meulière et d’un jardin : où chercher la source ?', a: 'Dehors, dans les coins d’ombre où dorment les chats du voisinage : pied de mur, dessous de terrasse, abri. Dedans, sur la couchette de l’animal et dans les fentes du plancher. Nous inspectons les deux et traitons la maison ; à vous ensuite de dégager les recoins pour y laisser entrer le soleil.' },
    { q: 'J’emménage près de la gare du RER C et je me fais piquer : l’ancien locataire avait-il un animal ?', a: 'C’est une piste sérieuse si vous n’en avez pas : l’université du Kentucky observe que dans un logement vacant, les puces peuvent attendre l’arrivée d’occupants pour sortir. Gardez l’état des lieux, photographiez les piqûres et écrivez au propriétaire, tenu de livrer un logement sans parasites.' },
    { q: 'Notre appartement ancien près du parc de la Mairie a de vieux parquets : sont-ils un problème ?', a: 'Ils demandent plus d’attention : les joints entre les lames abritent œufs, larves et cocons, que l’aspirateur atteint mal. Nous traitons les rainures et le bas des plinthes en priorité ; ensuite, aspirez avec l’embout fin tous les jours ou tous les deux jours.' },
    { q: 'Des chats errants dorment dans le local à vélos de ma résidence : est-ce grave ?', a: 'Ils peuvent y laisser des puces, qui gagnent ensuite les logements proches. Signalez-le au gestionnaire, qui doit faire traiter le local et trouver une solution pour les chats. Si des piqûres apparaissent chez vous, faites traiter sans tarder.' },
    { q: 'J’ai rapporté un fauteuil d’occasion et je me fais piquer : est-ce possible ?', a: 'Oui : un meuble rembourré peut abriter des cocons ou des larves. Prévenez-nous : nous traiterons le meuble à la vapeur sèche et les sols autour. Notre article [puces à la maison sans animal](/blog/puces-maison-sans-animal) détaille les autres pistes.' },
    { q: 'Faut-il traiter l’animal avant, pendant ou après le logement ?', a: 'En même temps, dans la mesure du possible. Si l’animal est soigné seul, les puces restées au sol remontent sur lui ; si seul le logement est traité, l’animal rapporte des puces vivantes. Nous calons notre passage sur le rendez-vous du vétérinaire, qui choisit le produit.' },
    { q: 'Combien de temps quitter l’appartement après le traitement ?', a: 'Jusqu’au séchage complet des surfaces traitées ; le technicien vous donne l’heure de retour selon le produit employé. Pensez à faire sortir l’animal et à couvrir l’aquarium en coupant sa pompe.' },
    { q: 'Pourquoi l’aspirateur, chaque jour, après votre passage ?', a: 'Parce que des adultes continuent d’émerger des cocons pendant environ deux semaines après un traitement avec régulateur de croissance (université de Californie), et que l’aspirateur ramasse aussi l’essentiel des œufs d’une moquette. Videz le sac ou le bac dehors à chaque fois.' },
    { q: 'Les puces peuvent-elles transmettre un ténia ?', a: 'Oui, de façon indirecte : **Dipylidium caninum** se transmet quand un animal, et plus rarement un enfant, avale une puce. Le vétérinaire traite l’animal ; pour un enfant, consultez un médecin ou un pharmacien.' },
    { q: 'L’hiver, les puces disparaissent-elles d’un appartement de la dalle ?', a: 'Non. Le développement dépend de la température et de l’humidité ; dans un immeuble chauffé, les sols restent tièdes et le cycle, de 12 à 174 jours, se poursuit. Une infestation se traite en janvier comme en juillet.' },
    { q: 'Je ne vois aucune puce mais je me fais piquer aux chevilles : est-ce forcément elles ?', a: 'C’est une piste sérieuse, la puce sautant jusqu’à 18 cm de haut, mais d’autres insectes piquent aussi. La photo d’un insecte capturé nous suffit pour l’identifier, gratuitement ; votre **exterminateur** saura alors quel traitement prévoir. Essayez aussi [identifier un nuisible](/identifier-nuisible).' },
    { q: 'Couvrez-vous les communes autour de Choisy-le-Roi ?', a: 'Oui, toutes celles qui la bordent : [Alfortville](/puces/alfortville) au nord-est, [Créteil](/puces/creteil) à l’est, [Valenton](/puces/valenton) et [Villeneuve-Saint-Georges](/puces/villeneuve-saint-georges) au sud-est, [Orly](/puces/orly) au sud-ouest, [Thiais](/puces/thiais) à l’ouest et [Vitry-sur-Seine](/puces/vitry-sur-seine) au nord-ouest. Le reste du [Val-de-Marne](/puces/val-de-marne) aussi.' },
    { q: 'Comment préparer ma demande de devis ?', a: 'Photographiez une puce si possible, vos piqûres, la couchette de l’animal et le sol (parquet, moquette, carrelage). Indiquez l’étage, la surface, la présence d’une cave et votre quartier, puis envoyez le tout par WhatsApp ou appelez le **07 68 07 72 19**. Le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_C,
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
      titre: 'Se débarrasser des puces à Choisy-le-Roi (94600) : les 7 points clés',
      points: [
        '**Combien ?** Dès 120 € TTC pour un appartement ; maison et local sur devis ([détail des prix](/tarifs/puces)).',
        '**Où ?** Dans le logement surtout : 95 % des puces vivent dans les sols, les tissus et le panier.',
        '**D’où ?** Animal, occupant précédent, logement fermé, rongeurs des sous-sols, chats des jardins.',
        '**Comment ?** Insecticide professionnel avec régulateur de croissance, vapeur sèche sur les textiles.',
        '**Avec qui ?** Le vétérinaire, qui soigne l’animal au même moment.',
        '**Et après ?** Aspiration quotidienne deux semaines, retour si besoin, garantie 1 an.',
        '**Quand ?** Urgence ou non, 7j/7, soirs et week-ends, depuis Saint-Maurice ; véhicule banalisé possible.',
      ],
    },
    barometre: 'Taille, saut, ponte, durée du cycle, part de chaque stade : nos chiffres viennent de sources publiques, toutes citées au bas de la page. Pour creuser, voyez notre article [le cycle de vie de la puce](/blog/cycle-de-vie-puce) et la page [traitement contre les puces en Île-de-France](/services/puces).',
    interventionNote: 'Comportement de l’insecte, gestes du quotidien, erreurs à éviter : [les puces, tout savoir](/blog/puces-tout-savoir) complète cette page.',
    methodes: {
      titre: 'Produit, vapeur et aspiration : l’élimination des puces à Choisy-le-Roi',
      intro: 'Œufs et larves au sol, cocons contre les plinthes, adultes sur l’animal : aucune méthode seule ne touche tous ces stades. Voici comment nous les associons.',
      items: [
        { t: 'Insecticide et régulateur de croissance', x: 'Notre technicien Certibiocide les applique ensemble sur les sols, les plinthes et les tissus : l’un tue les adultes, l’autre arrête la croissance des œufs et des larves.' },
        { t: 'Vapeur sèche', x: 'Canapé, coussins, matelas du chien ou du chat reçoivent un traitement par la chaleur, peu humide et sans produit.' },
        { t: 'Aspiration', x: 'Elle retire environ 90 % des œufs d’une moquette mais 15 à 27 % des larves seulement : utile avant et après la visite, elle ne suffit pas seule.' },
        { t: 'Lavage à 60 °C', x: 'Draps, housses, plaids et couchage de l’animal en machine avant notre arrivée ; ce qui ne se lave pas reçoit la vapeur.' },
        { t: 'Fumigènes écartés', x: 'L’université du Kentucky ne les recommande pas contre les puces : nous préférons viser précisément les sols et les tissus.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Choisy-le-Roi : six engagements contre les puces',
      items: [
        { t: 'Transparence', x: 'Un prix dès 120 € TTC pour un appartement, un devis gratuit sur photo dans les autres cas, avant tout déplacement.' },
        { t: 'Enquête', x: 'Nous cherchons d’où viennent les puces, car une source oubliée relance l’infestation.' },
        { t: 'Logement complet', x: 'Chaque pièce où vit l’animal, ses couchages et les textiles, pas seulement la pièce où l’on se gratte.' },
        { t: 'Certification', x: 'Des techniciens Certibiocide et des consignes claires pour les enfants et les animaux.' },
        { t: 'Discrétion', x: 'Un véhicule banalisé sur demande, au pied d’une tour comme devant un pavillon.' },
        { t: 'Suivi', x: 'Garantie 1 an, second passage si besoin, attestation pour le propriétaire, le bailleur ou le syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Choisy-le-Roi : préparer le logement contre les puces',
      faire: [
        '**Aspirer** tous les sols, les plinthes, le canapé et le dessous des lits, puis porter le **sac** fermé à la poubelle extérieure.',
        'Passer à **60 °C** le linge de lit, les plaids et la couverture de l’animal.',
        'Réserver le **vétérinaire** pour le même jour ou presque.',
        'Ranger ce qui traîne au **sol** : jouets, cartons, chaussures.',
        'Garder une **photo** de l’insecte ou des piqûres.',
      ],
      eviter: [
        'Pulvériser une **bombe** ou un fumigène du commerce.',
        'Laver le sol **à grande eau** juste avant.',
        'Changer le panier **de pièce**.',
        'Compter sur le seul traitement du logement **sans soigner l’animal**.',
        'Stocker les textiles infestés **en cave** ou dans un box.',
      ],
      note: 'Des piqûres sans animal à la maison ? [Puces à la maison sans animal](/blog/puces-maison-sans-animal) vous aide à trouver la cause avant de nous écrire.',
    },
    tarifsIntro: 'À Choisy-le-Roi, le prix du traitement anti-puces tient compte de la surface, de l’étage, des pièces occupées par l’animal et du revêtement de sol ; pour une maison, de la cave et du jardin. Il vous est communiqué avant le déplacement.',
    garantie: {
      titre: 'Des puces après notre passage à Choisy-le-Roi : ce que prévoit la garantie',
      paras: [
        'Pendant environ deux semaines, des adultes sortent encore de leurs cocons : c’est attendu, et l’université du Kentucky précise que quelques puces peuvent rester visibles plusieurs semaines. Continuez d’aspirer, le produit continue d’agir.',
        'Passé **quatre semaines**, si l’activité persiste, un nouveau traitement peut être nécessaire. Pendant **un an**, nous revenons vérifier, cherchons la cause (animal non soigné, rongeurs, chat du voisinage, pièce oubliée) et traitons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Gestionnaires de tours, syndics et bailleurs à Choisy-le-Roi : les puces à l’échelle d’un immeuble',
      intro: 'Dans une tour ou une résidence, une source commune touche vite plusieurs logements. Nous remettons un compte rendu et une attestation à chaque visite.',
      items: [
        { t: 'Bailleurs', x: 'Recherche de la source dans les caves, les locaux à déchets et les cours, traitement des communs et des logements touchés, lien avec la dératisation.' },
        { t: 'Syndics et conseils syndicaux', x: 'Interventions coordonnées dans les parties communes et chez les copropriétaires concernés, compte rendu à l’appui.' },
        { t: 'Propriétaires bailleurs', x: 'Traitement d’un logement entre deux locations, si l’ancien occupant avait un animal, avec attestation.' },
        { t: 'Professions animalières', x: 'Toilettage, garde, pension : suivi périodique des sols et des textiles, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Puces parties : nos conseils pour qu’elles ne reviennent pas à Choisy-le-Roi',
      items: [
        { t: 'Protéger l’animal', x: 'Un antiparasitaire choisi avec le vétérinaire, au rythme qu’il indique.' },
        { t: 'Aspirer', x: 'Régulièrement, sols, plinthes et canapé, pour retirer les œufs avant leur éclosion.' },
        { t: 'Laver', x: 'Le couchage de l’animal à 60 °C, à intervalles réguliers.' },
        { t: 'Éclaircir le jardin', x: 'Pied des murs, dessous de terrasse, abri : laissez entrer le soleil, qui dessèche les jeunes puces.' },
        { t: 'Signaler', x: 'Toute trace de rongeur dans les caves au gardien ou au syndic : souris et rats peuvent ramener des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Choisy-le-Roi (94600) : notre société de désinsectisation répond 7j/7',
      paras: [
        'Bébé piqué, emménagement compromis, personne âgée qui ne dort plus : ces **urgences** passent en priorité, y compris le soir et le week-end.',
        'Une photo envoyée sur WhatsApp, ou un appel au **07 68 07 72 19**, suffit pour fixer prix et horaire. Notre **exterminateur de puces** arrive de Saint-Maurice équipé pour un traitement complet du logement en une visite : pulvérisateur et appareil à vapeur sèche.',
      ],
    },
    mairieNote: 'À Choisy-le-Roi, des puces apportées par des rongeurs ou des chats errants dans une tour ou une résidence se signalent d’abord au **bailleur**, au **gardien** ou au **syndic**. Lorsque la salubrité de l’immeuble est en jeu et que rien n’est fait, la mairie peut être saisie.',
  },
}

export default fiche
