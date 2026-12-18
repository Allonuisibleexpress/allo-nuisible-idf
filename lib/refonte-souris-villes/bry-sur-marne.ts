import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Bry-sur-Marne (refonte du 18/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/bry-sur-marne.txt et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
const GEO = geo('94015', 'Bry-sur-Marne')
const WIKI = wiki('Bry-sur-Marne', 'îles, bourg médiéval, lotissements, propriétaires, logements vacants, climat, équipements')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Cabanons des îles, caves des maisons du vieux bourg, garages des pavillons nés des lotissements du XIXe siècle, faux plafonds des lieux de travail des hauts de Bry : à Bry-sur-Marne, la souris passe du jardin au salon par la moindre fente. Nous trouvons son nid, la capturons sur ses trajets, puis refermons ses entrées.',
  societe: {
    titre: 'Société de dératisation à Bry-sur-Marne (94360) : des berges aux coteaux, une ville de jardins pour les souris',
    paras: [
      'Bry-sur-Marne réunit **18 503 habitants** sur **3,34 km²**, soit **5 546 habitants au km²** d’après l’Insee. Bordée par la **Marne** sur ses flancs nord et ouest, la commune possède deux îles, celle **d’Amour** et celle **du Moulin** (Wikipédia). Plus d’un logement sur trois y est une **maison individuelle** : **35,3 %** en 2020, pour **61,6 %** d’appartements. Haies, garages, remises et sous-sols offrent à la souris gîte et couvert dès que les nuits fraîchissent.',
      'L’animal n’a pas de grandes exigences. Un interstice d’environ **6 mm** lui ouvre la maison, un peu de laine isolante, de carton ou de chiffon lui sert de literie, et il tire l’eau dont il a besoin de ce qu’il mange (université de Californie). Il ne s’écarte guère à plus de **9 mètres** de son gîte : la souris de votre cuisine dort dans le doublage ou au garage. Notre **société de dératisation** commence donc par lire les traces, et le traitement vient ensuite.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice** et rejoignent Bry 7j/7, en soirée comme le week-end. Des rats creusent au pied de la haie ? Voyez la [dératisation à Bry-sur-Marne](/deratisation/bry-sur-marne). Une maison encombrée au point que les rongeurs circulent entre les piles appelle d’abord un [nettoyage Diogène à Bry-sur-Marne](/nettoyage-diogene/bry-sur-marne). D’autres intrus des maisons bryardes ont leur page : [fourmis](/fourmis/bry-sur-marne) et [cafards](/cafards/bry-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '35,3 %', texte: 'de maisons individuelles dans le parc bryard en 2020 (Wikipédia) : pour plus d’un foyer sur trois, la souris arrive par le jardin, le garage ou le vide sanitaire.', source: WIKI },
    { valeur: '5,9 %', texte: 'des logements bryards étaient vacants en 2020, selon Wikipédia. Un logement fermé quelques mois devient un refuge tranquille.', source: WIKI },
    { valeur: '25 cm', texte: 'd’élan vertical pour une souris, d’après l’université du Nebraska : la marche du perron, le rebord du soupirail ou le seuil du garage ne lui opposent aucun obstacle.', source: NEBRASKA_G1105 },
    { valeur: '18 à 21 jours', texte: 'de gestation seulement, puis des petits devenus adultes en 5 ou 6 semaines (université de Californie) : sans traitement, quelques visiteuses d’octobre deviennent une famille entière en un seul hiver.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Bry-sur-Marne : des îles de la Marne aux hauts de Bry, cinq secteurs passés au crible',
    intro: 'D’après Wikipédia, les Bryards ont longtemps habité près du pont, de l’église et de la mairie ; seuls deux hameaux s’en détachaient, la **Garenne** vers le nord-est et, au sud-ouest, les rives et les îles. Puis les coteaux se sont lotis. Pour la souris, cela dessine cinq secteurs aux abris bien distincts.',
    zones: [
      {
        nom: 'L’île du Moulin, l’île d’Amour et leurs berges',
        texte: 'Les deux îles forment, avec les rives, l’ancien écart du sud-ouest. Sur l’**île du Moulin**, berges et jardins se succèdent ; l’**île d’Amour** porte un massif de conifères et de feuillus. Au bord de l’eau, la souris domestique croise le surmulot, mais elle recherche l’abri d’un bâtiment : remise, cabane à outils, tas de bûches calé contre un mur. Quand l’hiver gagne la rivière, elle se rapproche des maisons. Nous inspectons d’abord les dépendances, puis la façade côté eau.',
        photo: photoVille('bry-sur-marne', 'ile-d-amour.jpg', 'L’île d’Amour et ses arbres au milieu de la Marne à Bry-sur-Marne', 'L’**île d’Amour** et ses arbres, au milieu de la Marne : sur les rives voisines, cabanes et remises tentent les souris dès les premiers froids.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Amour_-_Bry-sur-Marne_(FR94)_-_2021-03-25_-_1.jpg'),
      },
      {
        nom: 'Le bourg médiéval : Grande Rue, rue du Four et abords de l’église',
        texte: 'Le village s’est formé au Moyen Âge près d’un port et d’un bac tenus par les seigneurs, là où passe aujourd’hui le pont ; château, église élevée en **1130**, demeures bourgeoises et masures paysannes bordaient la Grande Rue, la **rue du Four** et le bas de l’avenue du Général-Leclerc (Wikipédia) ; la **place Daguerre** se trouve près de l’église. Dans un bâti aussi ancien, la souris entre par un soupirail ou une maçonnerie fissurée, niche sous les marches et gagne les étages en suivant les conduits. Un commerce du bourg se traite rideau baissé.',
        photo: photoVille('bry-sur-marne', 'place-daguerre.jpg', 'La place Daguerre et son monument, près de l’église de Bry-sur-Marne', 'La **place Daguerre**, près de l’église : dans les maisons anciennes alentour, caves et joints creusés servent d’entrée aux souris.', 'Lecheminlu', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Place_Daguerre.jpg'),
      },
      {
        nom: 'Les quais au fil de la Marne',
        texte: 'Au nord et à l’ouest, la rivière sert de frontière à la commune. Le long du **quai Louis-Ferber**, la route suit l’eau derrière un muret de pierre ; sur le **quai Adrien-Mentienne**, des maisons font face au courant. Quand une maison des quais possède jardin, haie ou garage, la souris longe le muret, se glisse sous la haie, puis cherche la première grille d’aération mal fixée. Le technicien contourne la maison lampe en main et vérifie chaque traversée de réseau.',
        photo: photoVille('bry-sur-marne', 'quai-louis-ferber.jpg', 'Route du quai Louis-Ferber longeant la Marne derrière un muret de pierre à Bry-sur-Marne', 'Le **quai Louis-Ferber** et son muret de pierre : côté maisons, une souris suit murs et haies jusqu’à la première grille d’aération venue.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_Louis_Ferber_-_Bry-sur-Marne_(FR94)_-_2022-02-13_-_3.jpg'),
      },
      {
        nom: 'Les coteaux lotis : Pépinière, parc du château, Garenne',
        texte: 'C’est en **1859** que l’ancien domaine seigneurial, étendu alors sur deux tiers du territoire, est découpé en lots par la famille de la défunte châtelaine ; Bry cesse d’être agricole et devient résidentielle. Suivent **La Pépinière** (1892), le **parc du château** (1896) et la **Garenne** (1899), où des Parisiens fortunés installent d’abord leurs maisons de campagne (Wikipédia). Dans une maison centenaire, chaque raccord entre l’ancien et le neuf (véranda, câble, coffre de volet) peut laisser un jour. Nous inspectons donc du sous-sol au grenier, puisque la souris niche aussi bien dans la laine des combles que dans un carton de cave.',
        photo: photoVille('bry-sur-marne', 'square-du-19-mars-1962.jpg', 'Pelouse, arbres aux branches nues et allée de gravier du square du 19-Mars-1962 à Bry-sur-Marne', 'Le **square du 19-Mars-1962** et ses pelouses : dans une ville aussi verte, la souris trouve graines et abris végétaux jusqu’au pied des maisons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_19_Mars_1962_-_Bry-sur-Marne_(FR94)_-_2022-02-13_-_1.jpg'),
      },
      {
        nom: 'Les hauts de Bry, les studios et les grands établissements',
        texte: 'Sur les **hauts de Bry**, l’**INA** a son siège social et le groupe scolaire **Paul-Barillet** accueille maternelle et élémentaire. La commune abrite aussi des studios de tournage, huit plateaux et des ateliers répartis sur **13 hectares** (Wikipédia), ainsi que l’**hôpital Saint-Camille**, dont l’accueil des urgences reste ouvert jour et nuit. Bureaux, réserves, cuisines collectives et locaux techniques offrent à la souris des faux plafonds tranquilles et des miettes à toute heure. Sur un site de ce genre, chaque poste est verrouillé, numéroté et reporté sur un plan, et le traitement suit un calendrier fixé avec les services techniques.',
        photo: photoVille('bry-sur-marne', 'hopital-saint-camille.jpg', 'L’hôpital Saint-Camille à Bry-sur-Marne', 'L’**hôpital Saint-Camille** : dans un établissement de soins, chaque poste contre les souris est fermé à clé, numéroté et inscrit au registre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4pital_Saint_Camille_-_Bry-sur-Marne_(FR94)_-_2022-03-17_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Bry-sur-Marne : reconnaître l’intruse et ses indices en 4 photos',
    intro: 'Dans un pavillon de Bry, un trottinement au plafond du garage ou un grattement dans le doublage, quand la maison se tait, précède en général la première rencontre. L’animal circule surtout au crépuscule et dans les heures qui précèdent l’aube (université du Nebraska). Comparez vos indices à ces quatre images, puis envoyez-nous un cliché par WhatsApp.',
    items: [
      {
        nom: 'La souris grise (Mus musculus)',
        texte: 'Un petit corps fin prolongé d’une longue queue : **13 à 18 cm** en tout, la queue comptant à elle seule pour **7,5 à 10 cm** (université de Californie), sur une balance qui affiche **11 à 30 g** (Wikipédia). Un saut d’environ **25 cm** ne lui coûte rien (université du Nebraska). Si vous hésitez avec un jeune rat venu des berges, une photo nette suffit ([rat ou souris : les critères](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : à Bry, on la surprend le soir sur l’établi du garage ou le long d’une plinthe de cuisine.' },
      },
      {
        nom: 'Ses crottes, en grains de riz sombres',
        texte: 'Chacune fait **3 à 6 mm**, et l’université du Nebraska en compte **50 à 75** par animal et par jour : sur l’étagère du cellier, au fond du tiroir à torchons, autour d’un sac de graines. Ni balai ni aspirateur à sec : la souris figure parmi les rongeurs réservoirs de la **leptospirose** selon Santé publique France, et l’université de Californie y ajoute **salmonellose** et **chorioméningite lymphocytaire**. Comparaison avec le rat : [reconnaître les crottes de rongeurs](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de deux pièces : le cliché qui nous suffit pour chiffrer un traitement à Bry-sur-Marne.' },
      },
      {
        nom: 'Réserves pillées et nid de fibres',
        texte: 'Un sac de croquettes percé au garage, du papier réduit en charpie au fond d’un carton, une **odeur musquée** dans un placard que l’on ouvre peu : l’intruse a pris ses quartiers. Son nid, pelote de fibres arrachées à de l’isolant, du tissu ou du papier, se cache derrière un meuble bas, dans un coffre de volet, sous un établi ou au cœur d’une pile de cartons. Logé dans une cloison : [souris dans les murs](/blog/souris-dans-les-murs-cloisons).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au fond d’un placard** : dans une maison bryarde, nous regardons aussi le cellier, l’établi du garage et les cartons du sous-sol.' },
      },
      {
        nom: 'Les fentes de 6 mm et plus',
        texte: 'Jour sous une porte de garage, grille de vide sanitaire tordue, gaine sous un appui de fenêtre, joint de moellons creusé, trou d’évacuation d’un lave-linge : dès **6 mm**, le passage est ouvert. Pour les fermer, l’université du Nebraska cite le **mortier**, le **grillage de maille 6 mm**, le **cuivre en treillis** et l’**inox en fibre** ; la paille de fer, elle, finit par rouiller (université de Californie). Le tour des accès possibles : [comment entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris tapie dans un interstice** de façade : sur une maison des quais ou du bourg, chaque joint du soubassement est contrôlé.' },
      },
    ],
  },
  local: {
    titre: 'Bry-sur-Marne côté souris : maisons de propriétaires, hiver, rivière et lieux d’activité',
    paras: [
      'Bry est d’abord une ville de propriétaires : **64,4 %** des habitants possédaient leur logement en 2020, d’après Wikipédia, quand le Val-de-Marne en compte 44,8 %. Quand on vit chez soi, sous-sol, grenier et garage se remplissent au fil des ans : cartons de vêtements, piles de journaux, coussins de salon de jardin, sacs de terreau. Trier et ranger en bacs fermés ne remplace pas le traitement, mais le rend plus rapide.',
      'Météo-France classe Bry sous un climat océanique altéré, avec un hiver froid (Wikipédia). Or une souris restée dehors dépasse rarement un an de vie, alors qu’un abri lui en offre deux ou trois (Wikipédia) : haies, tas de bois et berges ne la retiennent pas quand la température chute, une maison chauffée l’attire. Une fois dedans, la femelle enchaîne **5 à 10 portées par an**, de cinq ou six petits chacune (université de Californie). Les premières crottes d’octobre ou de novembre marquent le bon moment pour un traitement.',
      'La Marne joue un rôle à part. Ses berges sont le domaine du surmulot ; la souris, elle, se passe de boire, puisque sa nourriture lui fournit l’eau nécessaire (université de Californie). Ce qui la retient près de l’eau, ce sont les jardins, les remises et la végétation des rives. Dès le premier appel, nous distinguons les deux : des crottes de quelques millimètres orientent vers la souris, des crottes bien plus grosses et des terriers dans la pelouse vers le rat, et donc vers un autre traitement, décrit sur la page [dératisation à Bry-sur-Marne](/deratisation/bry-sur-marne).',
      'La commune vit aussi de ses lieux d’activité et de passage : la gare du **RER A** sur la branche de Chessy, la D120 et le **pont de Bry**, et au sud le futur pôle de la ligne 15 partagé avec Villiers et Champigny. Elle compte aussi un **centre équestre municipal** et des gymnases (Wikipédia). Fourrage, paille, sacs d’aliments, vestiaires et buvettes forment des réserves que la souris visite en toute saison. Pour ces lieux, nous proposons sur devis un dispositif suivi.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Bry-sur-Marne (94360) : de la première photo aux entrées murées, en 4 étapes',
    etapes: [
      { t: 'Le cliché et le chiffrage', x: 'Une crotte à côté d’une pièce, un sac rongé ou l’animal lui-même : envoyez l’image par WhatsApp ou téléphonez au **07 68 07 72 19**. Nous vérifions qu’il s’agit d’une souris plutôt que d’un rat des berges, puis annonçons le coût du traitement : **dès 120 € TTC** en appartement ; maison, commerce, établissement ou copropriété sur devis gratuit ([détail des tarifs](/tarifs/deratisation)).' },
      { t: 'Le tour complet de la maison', x: 'À Bry, l’inspection va du sous-sol aux combles : cellier, chaufferie, garage, vide sanitaire, abri de jardin, puis cuisine, coffres de volets et isolant du grenier. Le technicien remonte les traces jusqu’au nid et note toute ouverture d’au moins 6 mm.' },
      { t: 'La capture sur les trajets', x: 'Deux pièges côte à côte, mécaniques ou connectés, puis une autre paire 3 mètres plus loin au maximum, comme le recommande l’université de Californie ; des plaques engluées au ras des parois ; des **postes d’appâtage sécurisés** verrouillés, garnis d’un biocide professionnel dont l’effet se manifeste en plusieurs jours. Avec un potager, des poules ou un chien au jardin, le [piège multicapture Ekomille](/services/deratisation-ecologique) travaille sans raticide.' },
      { t: 'Boucher, revenir, attester', x: 'Les captures obtenues, chaque entrée est fermée avec le matériau qui convient au support, métal ou mortier. Une visite de contrôle suit, et un second passage si besoin ou selon ce que prévoit le devis. Le traitement bénéficie d’une **garantie d’un an** ; une attestation est fournie au propriétaire, au syndic ou à l’inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Bry-sur-Marne (94360) : cinq situations que la commune connaît bien',
    cas: [
      { t: 'Le garage et le cellier d’un pavillon des coteaux', x: 'Croquettes du chien entamées, sachets de semences percés, crottes sur l’établi : la souris est entrée par le jour sous la porte basculante ou par la grille du vide sanitaire, et loge dans un carton. Traitement du garage et de la cuisine, bas de porte posé, grilles doublées d’une maille fine, conseils de rangement.' },
      { t: 'La maison du bourg et sa cave', x: 'Grattements derrière l’escalier, odeur musquée au sous-sol, petites crottes près de la chaudière. Dans une maison ancienne de la Grande Rue ou de la rue du Four, la souris passe par un soupirail sans grillage ou un joint de pierre creusé. Pièges à la cave et au pied de l’escalier, joints refaits au mortier, contrôle des canalisations qui montent vers la cuisine.' },
      { t: 'L’abri de jardin au bord de l’eau', x: 'Sur une parcelle des quais ou des îles, la souris s’installe dans la remise : coussins grignotés, graines dispersées, sacs de terreau éventrés. Nous dégageons le sol, posons des pièges protégés hors de portée des animaux domestiques et refermons les interstices. Des terriers dans la pelouse désignent plutôt des rats, qui relèvent de la [dératisation à Bry-sur-Marne](/deratisation/bry-sur-marne).' },
      { t: 'Le logement resté vide quelques mois', x: 'Succession, travaux, logement entre deux locataires : à la réouverture, crottes dans les tiroirs et isolant déchiqueté sous l’évier. Une maison silencieuse est un refuge rêvé. Tour complet, traitement et rebouchage avant l’emménagement, puis attestation utile pour une vente ou une mise en location.' },
      { t: 'Le bureau, la réserve ou la cuisine collective', x: 'Commerce du centre ou cuisine d’établissement : quand on sert ou vend des denrées, le règlement (CE) 852/2004 oblige à organiser la maîtrise des nuisibles. Postes numérotés, plan, fiches de relevé, attestation pour l’inspection, visites hors des heures d’accueil.' },
    ],
  },
  quiPaie: {
    titre: 'Qui finance la lutte contre les souris à Bry-sur-Marne : occupant, bailleur ou copropriété ?',
    paras: [
      'Dans une ville où près de deux habitants sur trois possèdent leur logement, la question se règle simplement en pavillon : le propriétaire occupant commande et règle le traitement, et choisit de l’étendre ou non au garage, à l’abri de jardin ou au grenier. Si la souris vient d’une maison mitoyenne, prévenez le voisin : traiter un seul côté du mur laisse la source en place.',
      'Locataire, la loi du 6 juillet 1989 joue pour vous : son article 6 oblige le bailleur à fournir un logement sans infestation de nuisibles ni de parasites, et service-public.fr range l’absence d’animaux nuisibles parmi les critères du logement décent. Souris constatées à l’entrée dans les lieux ? Un courrier au propriétaire, des photos datées, une copie conservée : la démarche tient en trois gestes.',
      'En copropriété, caves, locaux poubelles, parkings et gaines relèvent des parties communes : c’est au syndic d’en commander la dératisation, une dépense que service-public.fr classe dans les charges récupérables. Commerçant, vous devez pouvoir justifier de vos actions contre les rongeurs ; notre attestation liste les zones traitées et les accès bouchés. Le détail : [nuisibles en location et en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour chasser les souris d’une maison à Bry-sur-Marne ?', a: 'Un appartement se traite **dès 120 € TTC**. Pour une maison avec garage, sous-sol et jardin, un commerce ou des parties communes, le devis est gratuit, établi d’après photo ou sur place, remis avant toute intervention ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris dans la maison un dimanche soir à Bry : venez-vous en urgence ?', a: 'Oui, 7j/7, y compris le soir et le week-end. Enfant en bas âge, commerce qui ouvre le lendemain, câbles mordillés : un appel ou un message WhatsApp, et nous vous indiquons un horaire et un tarif.' },
    { q: 'J’habite sur un quai de la Marne : les souris arrivent-elles par la rivière ?', a: 'Pas vraiment. La souris domestique se passe d’eau à boire (université de Californie) ; au bord de la Marne, ce sont le jardin, la haie, la remise et la chaleur de votre maison qui l’attirent. Le rongeur des berges est plutôt le surmulot ; pour des terriers au jardin, voyez la [dératisation à Bry-sur-Marne](/deratisation/bry-sur-marne).' },
    { q: 'Mon abri de jardin sur l’île du Moulin est visité par les souris : comment le protéger ?', a: 'Graines et croquettes en bidons fermés, sacs surélevés, jours de plus de 6 mm bouchés au grillage fin (la paille de fer rouille vite au bord de l’eau). Si un piégeage s’impose, nous choisissons des pièges protégés.' },
    { q: 'Ma maison du bourg ancien a une cave : comment les souris y pénètrent-elles ?', a: 'Au ras du sol, en général : soupirail sans grillage, porte de cave qui joint mal, pierre déchaussée, canalisation qui traverse les fondations. Six millimètres leur suffisent. Après un tour complet, de la cave au grenier, nous refermons au mortier ou au treillis métallique selon le support.' },
    { q: 'Nous vivons dans un pavillon des coteaux aux combles isolés : les souris peuvent-elles y nicher ?', a: 'Oui : la laine isolante figure parmi les matériaux qu’elle déchiquette pour son nid (université de Californie). Nous cherchons par où elle monte (coffre de volet, gaine, angle de toiture) et posons les pièges sur ses trajets.' },
    { q: 'Je travaille dans les hauts de Bry et des souris visitent nos bureaux : que faire ?', a: 'Nous intervenons hors des heures de travail : inspection au-dessus des faux plafonds et dans les goulottes, pièges et postes fermés à clé, rebouchage des passages de câbles, compte rendu écrit pour l’employeur.' },
    { q: 'Notre maison est restée fermée plusieurs mois : faut-il s’attendre à des souris en rouvrant ?', a: 'C’est possible : en 2020, 5,9 % des logements bryards étaient vacants (Wikipédia), et un lieu silencieux attire les rongeurs. Au moindre doute, une photo nous permet de dire si un traitement s’impose avant l’emménagement.' },
    { q: 'Je tiens un commerce de bouche dans le centre de Bry : que dois-je prévoir contre les souris ?', a: 'Un plan de maîtrise des nuisibles que vous pouvez présenter à l’inspection, comme l’exige le règlement européen sur l’hygiène des denrées. Nous installons un dispositif numéroté, remplissons les fiches de relevé et fournissons l’attestation, en dehors de vos horaires d’ouverture.' },
    { q: 'Nous gérons un équipement sportif ou une écurie à Bry : proposez-vous un suivi ?', a: 'Oui, sur devis. Nous installons des postes verrouillés et des pièges hors de portée du public et des animaux, les relevons à intervalles convenus et tenons un registre pour le gestionnaire de l’équipement.' },
    { q: 'Puis-je relâcher une souris capturée vivante sur l’île d’Amour ou le long des quais ?', a: 'Mieux vaut éviter : l’université de Californie observe qu’une souris lâchée à moins de 800 mètres environ retrouve sa route, et les quais sont bordés de maisons. La capture vivante n’a de sens que suivie, dans la foulée, de la fermeture des entrées.' },
    { q: 'Mangeoire, composteur, poulailler : mon jardin attire-t-il les souris ?', a: 'Oui, s’ils laissent de la nourriture accessible. Ramassez les graines tombées le soir, fermez le composteur, rangez l’aliment des poules dans un bidon métallique et éloignez les mangeoires de la façade.' },
    { q: 'Je loue un appartement à Bry et j’ai des souris : qui doit payer ?', a: 'En principe le bailleur, tenu par la loi de 1989 de louer un logement sans nuisibles. Si les souris montent des caves ou des gaines, c’est au syndic de traiter les parties communes. Prévenez par écrit, photos datées jointes ([qui règle la facture](/blog/nuisibles-location-copropriete-qui-paie)).' },
    { q: 'Comment être sûr que ce sont des crottes de souris ?', a: 'Taille d’un grain de riz (3 à 6 mm), teinte sombre, dépôts groupés contre les plinthes ou dans les tiroirs : c’est la signature d’une souris. Un rat laisse des crottes nettement plus grosses. Posez une pièce à côté, photographiez, et nous confirmons.' },
    { q: 'J’entends trottiner la nuit au plafond du garage : est-ce une souris ?', a: 'C’est probable : l’université du Nebraska relève jusqu’à 40 sorties quotidiennes, concentrées au crépuscule et avant l’aube. Cherchez des crottes sur les étagères hautes et autour des cartons ; les pièges se placent ensuite sur ses passages ([où poser un piège à souris](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Comment nettoyer un garage ou un placard souillé par les souris ?', a: 'Selon les centres américains de contrôle des maladies : une demi-heure d’aération, des gants, une Javel diluée à un volume pour neuf d’eau pulvérisée sur crottes et urine, cinq minutes de pose, puis un essuyage au papier enfermé dans un sac. Jamais de balai ni d’aspirateur à sec.' },
    { q: 'Une souris peut-elle déclencher un incendie dans une maison ?', a: 'Le risque existe : l’université de Californie signale que les fils électriques rongés peuvent provoquer un incendie. Pendant l’inspection, nous relevons les gaines abîmées et indiquons celles qu’un électricien doit vérifier.' },
    { q: 'Les ultrasons ou la paille de fer suffisent-ils contre les souris ?', a: 'Non. Pour l’université de Californie, les appareils à ultrasons servent très peu ([notre analyse](/blog/ultrasons-anti-rongeurs-efficaces)), et la paille de fer s’oxyde. Mortier, grillage fin, cuivre ou inox tiennent mieux, une fois le nid trouvé.' },
    { q: 'Combien de temps faut-il pour se débarrasser des souris ?', a: 'Cela dépend de la colonie et du nombre d’accès. Les premières prises arrivent en quelques nuits avec les pièges ; l’appât des postes demande plusieurs jours (université de Californie). Le traitement s’achève quand le contrôle ne relève plus aucune activité, après un second passage si besoin.' },
    { q: 'Intervenez-vous dans les communes autour de Bry-sur-Marne ?', a: 'Oui, et d’abord chez ses voisines immédiates : à l’ouest [Le Perreux-sur-Marne](/souris/le-perreux-sur-marne), au sud [Champigny-sur-Marne](/souris/champigny-sur-marne), à l’est [Villiers-sur-Marne](/souris/villiers-sur-marne), ainsi qu’en [Seine-Saint-Denis](/souris/seine-saint-denis), où se trouve Noisy-le-Grand, au nord. Tout le département : [souris dans le Val-de-Marne](/souris/val-de-marne).' },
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
      titre: 'Souris à Bry-sur-Marne (94360) : l’essentiel avant d’agir, en 7 points',
      points: [
        '**Appartement dès 120 € TTC** ; maison, commerce, établissement et parties communes chiffrés sur devis gratuit ([nos tarifs](/tarifs/deratisation)).',
        '**6 mm** : la taille d’ouverture qui suffit à une souris, d’où le rebouchage systématique après les captures.',
        '**Moins de 9 mètres** séparent en général la souris aperçue de son nid.',
        '**En pavillon**, garage, cellier, vide sanitaire, abri de jardin et combles passent tous à l’inspection.',
        '**Au bord de la Marne**, des terriers dans la pelouse signalent plutôt le rat que la souris.',
        '**Capture et appâtage adaptés au lieu** : pièges, glu, boîtiers verrouillés, ou multicapture sans raticide.',
        '**Tous les jours**, soir et week-end compris : techniciens Certibiocide, garantie d’un an, attestation.',
      ],
    },
    barometre: 'Nos chiffres sur la souris viennent des universités de Californie et du Nebraska, de Santé publique France, de l’Insee et de Wikipédia. Nos méthodes en détail : [la souris en Île-de-France](/services/souris).',
    interventionNote: 'Un vrai chantier raconté étape par étape : [la plaque engluée qui a réglé le cas d’un logement parisien du 11e](/blog/souris-plaque-engluee-paris-11). Pour surveiller un garage ou un cellier vous-même : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Pièges, glu, postes sécurisés ou multicapture : nos outils contre les souris à Bry-sur-Marne',
      intro: 'Cellier, cave ancienne, cabane au bord de l’eau ou bureau : à chaque lieu son dispositif pour l’élimination des souris, choisi par notre dératiseur.',
      items: [
        { t: 'Les pièges mécaniques et connectés', x: 'Disposés par paires le long des trajets. Le modèle connecté signale chaque prise à distance, pour un garage ou une maison inoccupée.' },
        { t: 'Les plaques engluées', x: 'À plat contre les murs, sur les passages, contrôlées à chaque visite, et toujours hors de portée des enfants, des chats et des chiens.' },
        { t: 'Les boîtiers d’appâtage verrouillés', x: 'Chargés par un technicien **Certibiocide** d’un biocide à usage professionnel qui agit en plusieurs jours, ils équipent sous-sols, caves et grands locaux.' },
        { t: 'Le multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) retient les rongeurs sans aucun produit : une solution pour un potager, une écurie ou une maison où vivent des animaux.' },
        { t: 'Le rebouchage des entrées', x: 'Ce qui fait durer le traitement : mortier, maille de 6 mm, cuivre ou inox selon le support, posés une fois les captures terminées (université du Nebraska).' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de dératisation à Bry-sur-Marne : six bonnes raisons de nous confier vos souris',
      items: [
        { t: 'Un prix annoncé d’avance', x: 'D’après une photo ou un appel : appartement dès 120 € TTC, devis offert pour une maison, un commerce ou un immeuble.' },
        { t: 'Un dératiseur qui inspecte tout', x: 'Du sous-sol au grenier, garage et abri compris : le traitement se décide une fois le nid et les entrées trouvés.' },
        { t: 'Des techniciens Certibiocide', x: 'La certification que la loi impose pour manipuler les biocides professionnels.' },
        { t: 'Des entrées refermées', x: 'Chaque ouverture est bouchée après les captures, sinon une autre souris prendrait la place.' },
        { t: 'Une attestation utile', x: 'Pour un bailleur, un syndic, un acheteur ou un contrôle d’hygiène, avec les zones traitées et les points d’entrée.' },
        { t: 'Une équipe disponible, même en urgence', x: 'Depuis Saint-Maurice, 7j/7, véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Bry-sur-Marne : quoi faire, quoi éviter',
      faire: [
        'Transférer céréales, biscuits, graines et croquettes dans des **bocaux ou des boîtes métalliques**.',
        'Fermer le **composteur** et ramasser les graines tombées sous les mangeoires.',
        'Prendre une **photo des crottes** avec une pièce posée à côté.',
        'Repérer les **lieux et les heures** où la souris se fait entendre : garage, combles, cuisine.',
        'Dégager l’accès au **sous-sol**, au vide sanitaire, au placard technique et au garage.',
      ],
      eviter: [
        'Passer le balai ou l’aspirateur sur des **crottes sèches**.',
        'Colmater les trous **avant notre visite** : ils nous indiquent le trajet de la souris.',
        'Répandre des **granulés du commerce** à portée des enfants ou du chien.',
        'Laisser la **gamelle** de l’animal pleine dehors ou au garage toute la nuit.',
        'Faire confiance à un **appareil à ultrasons** pour résoudre le problème.',
      ],
      note: 'Une souris vient de surgir dans la cuisine ? Les premiers réflexes : [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Bry-sur-Marne, le coût varie selon le lieu (appartement, maison avec garage et sous-sol, commerce, établissement, parties communes), le nombre de pièces touchées et les accès à fermer. Un appartement se traite dès 120 € TTC ; tout le reste fait l’objet d’un devis offert.',
    garantie: {
      titre: 'Garantie souris à Bry-sur-Marne : un an pour revenir si l’animal reparaît',
      paras: [
        'Un retour s’explique en général par un accès resté ouvert : grille de vide sanitaire chez le voisin, trou derrière un meuble encastré, cave mitoyenne qui n’a reçu aucun traitement.',
        'Durant **douze mois**, un appel suffit : nous revenons, trouvons cet accès et traitons de nouveau les pièces prévues au devis. Si l’origine est chez un voisin, notre constat écrit appuie votre démarche.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles, bureaux et établissements de Bry-sur-Marne : un suivi contre les souris',
      intro: 'Marchandises souillées, câbles abîmés, contrôle d’hygiène compromis : le suivi s’adapte à chaque activité.',
      items: [
        { t: 'Commerces de bouche et restauration', x: 'Dispositif numéroté, fiches de relevé, attestation et visites hors service, pour satisfaire au règlement 852/2004.' },
        { t: 'Bureaux et lieux de tournage', x: 'Faux plafonds, goulottes, réserves et cuisines d’étage traités hors des heures de travail.' },
        { t: 'Établissements de soins et écoles', x: 'Postes verrouillés hors de portée, plan de localisation et interventions calées avec les services techniques.' },
        { t: 'Équipements sportifs et écuries', x: 'Fourrage, aliments et vestiaires sous surveillance, avec un registre des relevés pour le gestionnaire.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre maison de Bry-sur-Marne à l’abri des souris',
      items: [
        { t: 'Le tour de la façade', x: 'Chaque automne, vérifiez grilles d’aération, seuils de porte, passages de tuyaux et pied des murs, et fermez sans attendre toute brèche de 6 mm.' },
        { t: 'Les abords', x: 'Bac à compost clos, graines ramassées, bûches stockées loin des murs, pied de façade dégagé de toute végétation dense.' },
        { t: 'Le garage et le sous-sol', x: 'Sacs d’aliments en bidons fermés, cartons remplacés par des bacs, étagères à distance des murs.' },
        { t: 'La cuisine', x: 'Boîtes hermétiques, poubelle fermée et sortie chaque soir, gamelles rangées la nuit.' },
        { t: 'La veille', x: 'Un piège armé derrière le frigo ou dans un coin du garage trahit aussitôt toute nouvelle arrivée.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Bry-sur-Marne (94360) : un exterminateur disponible 7 jours sur 7',
      paras: [
        'Souris aperçue près d’un berceau, réserve de commerce souillée à la veille d’une inspection, gaines grignotées à côté du disjoncteur : nous traitons ces **urgences** avant le reste, y compris le soir et le week-end.',
        'Un appel au **07 68 07 72 19** ou une photo par WhatsApp, et vous avez un tarif et un rendez-vous. Le technicien vient de Saint-Maurice équipé de pièges, de boîtiers verrouillés et de quoi reboucher, pour lancer l’élimination dès sa première visite.',
      ],
    },
    mairieNote: 'À Bry-sur-Marne, les souris d’une copropriété se signalent en premier lieu au syndic ou au bailleur. Si une parcelle abandonnée ou un logement voisin entretient le problème malgré vos démarches, la mairie peut intervenir au nom de l’hygiène publique.',
  },
}
export default fiche
