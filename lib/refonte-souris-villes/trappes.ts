import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Trappes, refonte du 23/12/2026. Angle : le nom de la ville (« trape », le piège) et l’art de bien piéger.
// Faits : Insee RP 2023 (13 610 logements contre 11 124 en 2012, 11 175 appartements, 2 220 maisons, 2 871 résidences principales
// de 2006 à 2020, 6 084 locataires HLM, 3 890 ménages installés depuis moins de 5 ans, 1 026 logements d’une pièce) ; dossier
// derat-blocs (Wikipédia : quartiers, marchés, gare de 1849, Dents de Scie, étang, communes limitrophes).
// Écartés : entreprises, élus, classements de lycée, taux de pauvreté, plateau médical, siècle de l’église (dates incomplètes).
const GEO = geo('78621', 'Trappes')
const WIKI_VILLE = wiki('Trappes', 'origine du nom, quartiers, cité des Dents de Scie, marchés, gare, rénovation urbaine, étang de Saint-Quentin, communes limitrophes')
const INSEE_TRA = { label: 'Insee, dossier complet, Trappes (78621) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78621' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'En ancien français, une « trape » était un piège : c’est de là que viendrait le nom de Trappes, d’après Wikipédia. Encore faut-il placer le sien au bon endroit. Dans un appartement des Merisiers, une maison des Dents de Scie ou une réserve de commerce, nous lisons le trajet de la souris, nous l’arrêtons, puis nous condamnons son entrée.',
  societe: {
    titre: 'Société de dératisation à Trappes (78190) : l’art de piéger une souris au bon endroit',
    paras: [
      'Tout le monde sait acheter une tapette. La difficulté commence après : elle reste vide, ou bien l’appât disparaît sans que rien ne claque. À Trappes, **34 689 habitants** sur **13,69 km²** (Insee), notre **société de dératisation** est appelée pour cette étape-là : comprendre pourquoi la souris passe à côté. La réponse tient rarement à la marque du piège. Elle tient à quelques centimètres, à un mur que l’on n’a pas longé, à un trou que l’on n’a pas vu.',
      'La ville se construit vite. L’Insee y dénombrait **11 124 logements en 2012** et **13 610 en 2023**, dont **82,1 %** d’appartements. Dans un immeuble, une souris dispose de couloirs invisibles : gaines, faux plafonds, coffrages, plinthes creuses. Notre traitement consiste à la faire sortir là où nous l’attendons, puis à fermer ces couloirs un par un du côté de votre logement.',
      'Le technicien qui vient chez vous détient le **Certibiocide**. Il part de Saint-Maurice et se déplace chaque jour de la semaine, le soir et le week-end également. Pour un rongeur nettement plus gros, aperçu près d’un local à poubelles, ouvrez la page [dératisation à Trappes](/deratisation/trappes). Et si ce sont des boutons alignés au réveil qui vous amènent, il faut plutôt lire [punaises de lit à Trappes](/punaises-de-lit/trappes).',
    ],
  },
  chiffres: [
    { valeur: '2 871', texte: 'résidences principales de Trappes ont été achevées entre 2006 et 2020, soit 22,8 % (Insee, 2023). Un bâtiment récent a moins de fissures, mais tout ce qui y entre, eau, fibre ou chauffage, traverse un mur.', source: INSEE_TRA },
    { valeur: '3 890', texte: 'ménages y sont installés depuis moins de cinq ans (Insee, 2023). Chacun hérite des trous laissés par l’occupant d’avant, et apporte ses cartons.', source: INSEE_TRA },
    { valeur: '3 mètres', texte: 'au plus entre deux pièges, posés par paires : c’est la règle donnée par l’université de Californie. Un seul piège au milieu de la cuisine ne couvre presque rien.', source: UC_IPM_SOURIS },
    { valeur: '25 cm', texte: 'environ : la hauteur qu’une souris atteint d’un bond (université du Nebraska). Une boîte de céréales sur une étagère basse reste à sa portée.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Trappes : où placer le piège, du Village à l’étang de Saint-Quentin',
    intro: 'Longtemps village de fermes sur son plateau, Trappes a reçu des lotissements dans les années 1920, des cités de cheminots dans les années 1930, puis de grands ensembles à partir des années 1960 (Wikipédia). Un piège ne se pose pas de la même manière dans ces quatre décors. Voici nos repères, à vérifier logement par logement.',
    zones: [
      {
        nom: 'La gare, Jaurès et le centre-ville',
        texte: 'Autour de la gare en meulière, construite en **1849**, se regroupent la mairie, des commerces de proximité et un marché forain le **dimanche matin** (Wikipédia). Dans un immeuble avec boutique au rez-de-chaussée, le bon emplacement se trouve à la jonction : derrière la cloison qui sépare la réserve de la cage d’escalier, au pied de la descente d’eau, sous la première volée de marches. Nous demandons à voir les deux côtés du mur, car une souris qui dîne dans la réserve peut dormir au premier étage.',
        photo: photoVille('trappes', 'gare.jpg', 'Le bâtiment voyageurs de la gare de Trappes', 'La **gare de Trappes**, repère du centre : dans les immeubles à commerces du secteur, nous regardons d’abord la cloison entre réserve et escalier.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Trappes_Gare.JPG'),
      },
      {
        nom: 'Les Dents de Scie et leurs décrochés',
        texte: 'Cette cité bâtie pour des cheminots dans les années 1930 aligne des maisons blanches à toit plat, décalées les unes par rapport aux autres comme les dents d’une lame. Chaque décalage crée un angle rentrant, et un angle rentrant est exactement ce qu’une souris aime suivre. Dans une maison de ce type, nous posons les pièges de part et d’autre de la porte d’entrée, sous l’escalier et contre le mur mitoyen. Dehors, nous regardons le pied du jardinet et l’arrivée des réseaux.',
        photo: photoVille('trappes', 'dents-scie-rue.jpg', 'La cité des Dents de Scie à Trappes, une rangée de maisons blanches à toits plats décalés en escalier le long d’une rue', 'Les **Dents de Scie** vues de la rue : chaque façade en retrait forme un coin abrité, à inspecter au ras du trottoir.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dents_de_Scie_Trappes_04.jpg'),
      },
      {
        nom: 'Le Village et ses murs de ferme',
        texte: 'Près de l’église Saint-Georges, le quartier historique conserve des bâtiments des grandes fermes du plateau, avec pignons de pierre, porches et longs murs de clôture. Ici, le piège vient en second. Il faut d’abord réduire les possibilités : un mur en moellons offre des dizaines de creux, et surveiller chacun serait vain. Nous repérons celui devant lequel se trouvent des crottes ou des fibres, nous équipons ses abords et nous conseillons un rejointoiement avant l’hiver.',
        photo: photoVille('trappes', 'ferme-chateau.jpg', 'Une ancienne ferme du Village à Trappes, son grand pignon de pierre, un porche charretier et un long mur de clôture', 'Une **ancienne ferme du Village** : devant un mur de moellons, ce sont les crottes qui désignent le bon joint, pas le hasard.', 'Colette PARENT', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Trappes_chateau_226924667_3115972785345748_5933552429325433425_n.jpg'),
      },
      {
        nom: 'Les Merisiers, l’Aérostat et la Plaine de Neauphle',
        texte: 'Depuis la colline de la Revanche, on distingue tours et immeubles clairs au milieu des arbres. Les Merisiers, l’Aérostat et la Plaine de Neauphle réunissent logements sociaux, résidences plus récentes, commerces et équipements ; l’**Aérostat** a pris la place de terrains vagues (Wikipédia). En étage, tout se joue dans la cuisine et la salle de bains, les pièces reliées aux colonnes d’eau. Nous y plaçons des dispositifs plats derrière les plinthes et sous la baignoire. Si plusieurs paliers sont concernés, nous proposons au gestionnaire un traitement de la cage entière.',
        photo: photoVille('trappes', 'revanche.jpg', 'Vue des immeubles de Trappes depuis la colline de la Revanche', 'Trappes depuis la **colline de la Revanche** : plus un immeuble est haut, plus la trappe de gaine compte dans la recherche.', 'Colette PARENT', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Revanche_240731859_3135997993343227_1111357549638551526_n.jpg'),
      },
      {
        nom: 'L’étang de Saint-Quentin et l’île de loisirs',
        texte: 'Au nord, l’étang, ses roselières et ses pelouses forment un vaste espace vert que Trappes partage avec Montigny-le-Bretonneux. Personne ne va piéger dans un tel milieu, et ce n’est pas le but. Le travail se fait à la limite, là où un bâtiment touche la verdure. Bas de porte d’un local, coffret électrique, claustra en bois : nous protégeons ces points-là. Aux visiteurs, un seul conseil, emporter ses restes de repas plutôt que de les laisser dans l’herbe.',
        photo: photoVille('trappes', 'base-pavillons.jpg', 'Pavillons bas à toits d’ardoise sous de grands platanes, au bord d’une route et d’une pelouse, à la base de loisirs de Trappes', 'Des **pavillons bas** entre platanes et pelouse, près de l’étang : quand un seuil touche la verdure, c’est lui qu’il faut rendre étanche.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Base_r%C3%A9gionale_de_loisirs_de_Saint-Quentin-en-Yvelines_%C3%A0_Trappes_le_4_mai_2016_-_10.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Avant de piéger à Trappes : vérifier que c’est une souris, et trouver sa route',
    intro: 'Un piège à souris n’est pas fait pour un rat, et un bruit nocturne ne vient pas toujours d’un rongeur. Prenez donc dix minutes pour identifier votre visiteur. Ces quatre observations suffisent dans un logement, et chacune vous dira aussi où poser le matériel.',
    items: [
      {
        nom: 'Observer : petite, grise, collée au mur',
        texte: 'Une souris adulte tient dans la paume : **11 à 30 g** (Wikipédia), pour **13 à 18 cm** dont plus de la moitié de queue (université de Californie). Elle avance par à-coups, s’arrête, repart, toujours contre une paroi. Ce comportement est votre meilleur allié : un animal qui longe les murs finit par rencontrer un piège qui les touche. Vous l’avez vue traverser à découvert ? Elle fuyait, regardez d’où elle venait.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** à découvert, une situation qu’elle évite : chez vous, attendez-la plutôt au ras de la plinthe.' },
      },
      {
        nom: 'Compter : des crottes qui dessinent un trajet',
        texte: 'Avec **50 à 75** crottes par jour, longues de **3 à 6 mm** (université du Nebraska), une souris balise son parcours malgré elle. Quelques grains espacés signalent un couloir ; un amas signale un lieu de repas ou un abri. C’est sur le couloir que l’on piège. Pour être sûr de l’auteur, comparez avec nos photos de [crottes de rat et de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre). Portez des gants : la souris figure parmi les réservoirs de la **leptospirose** (Santé publique France).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes** à côté de pièces de 10 et 20 centimes : notez leur alignement avant de nettoyer, c’est le plan de pose du piège.' },
      },
      {
        nom: 'Sentir : le musc au fond du meuble',
        texte: 'Une **odeur musquée** persistante sous l’évier trahit un passage répété. Ouvrez les paquets entamés, soulevez le papier qui tapisse l’étagère, regardez l’angle le plus sombre. Des fibres de tissu, d’isolant ou de papier réduites en charpie annoncent un nid. Dans ce cas, ne videz pas le meuble d’un coup : la souris dérangée déménage, et votre repérage ne vaut plus rien.',
        photo: { ...PH_PLACARD, legende: 'Au pied de la cloison, un **placard** visité : l’angle où les crottes s’accumulent est l’endroit que nous équiperions en premier.' },
      },
      {
        nom: 'Mesurer : l’entrée la plus étroite est la bonne',
        texte: 'On imagine un trou de dessin animé, rond et haut comme une main. La réalité mesure **6 mm** environ (université de Californie). Glissez un crayon sous la plinthe, autour du siphon, dans l’angle de la porte d’entrée. Une fois les captures faites, l’université du Nebraska recommande de fermer au **mortier**, au **treillis de cuivre**, à la **fibre d’inox** ou avec un **grillage** à mailles de 6 mm.',
        photo: { ...PH_FENTE, legende: 'Tapie dans une **fente** entre mur et pierre, cette petite souris montre combien l’ouverture peut être discrète.' },
      },
    ],
  },
  local: {
    titre: 'Une ville neuve et ancienne à la fois : ce qui déplace les souris à Trappes',
    paras: [
      'Trappes rénove, démolit et rebâtit depuis les années 2000. Entre 2012 et 2023, le parc a gagné **2 486 logements** (Insee), et des barres ont laissé la place à des résidences (Wikipédia). Quand une parcelle est terrassée, les petits rongeurs qui y vivaient cherchent un autre abri. Si un chantier s’ouvre à côté de chez vous, c’est le moment de vérifier votre porte de cave, votre local à vélos et vos grilles, avant qu’ils ne le fassent à votre place.',
      'La taille des logements change aussi la donne. La ville compte **1 026 résidences principales d’une seule pièce**, soit presque deux fois plus qu’en 2012 (Insee). Dans un studio, on dort à trois mètres du réfrigérateur, et la moindre miette profite à la souris. L’avantage, c’est que la zone à surveiller est réduite : une kitchenette, une salle d’eau, une porte palière. Deux ou trois pièges bien orientés y font un traitement efficace, à condition que la gaine soit fermée ensuite.',
      'À l’opposé, **La Boissière** est un quartier essentiellement pavillonnaire, né des lotissements des années 1920. Trappes possède **2 220 maisons** (Insee, 2023). Là, le terrain de jeu s’élargit : garage, appentis, combles, vide sous plancher. Une souris reste en général à moins de **9 mètres** de son nid (université de Californie), si bien qu’une maison peut abriter un nid en bas et un autre sous le toit. Piéger seulement la cuisine laisse alors le grenier tranquille.',
      'Reste le ciel, que Trappes connaît bien : son observatoire météorologique a été fondé en **1896**. Météo-France décrit pour ce secteur un hiver froid (Wikipédia). Dehors, une souris vit moins d’un an ; à l’abri, deux à trois ans. Ce simple écart explique l’intérêt d’un logement chauffé. Nous conseillons donc de faire la chasse aux ouvertures au début de l’automne, quand il est encore temps d’agir sans piège du tout.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Trappes (78190) : quatre temps, un seul objectif',
    etapes: [
      { t: 'Raconter', x: 'Dites-nous ce que vous avez déjà essayé : quel piège, à quel endroit, avec quel résultat. Ces échecs sont précieux. Une photo sur WhatsApp ou un appel au **07 68 07 72 19** complète le récit. Le traitement d’un appartement est proposé **dès 120 € TTC**, et tout autre lieu fait l’objet d’un devis gratuit ([la page des prix](/tarifs/deratisation)).' },
      { t: 'Lire', x: 'Sur place, le technicien cherche trois choses : où la souris mange, où elle dort, par où elle circule entre les deux. Il inspecte les cuisines, les sanitaires, les coffrages et, si le bâtiment en possède, cave et local commun.' },
      { t: 'Tendre', x: 'Pièges mécaniques ou connectés de chaque côté du passage, plaques engluées contre la paroi dans les recoins propres, appât sous **boîtier verrouillé** quand la population est installée. Les familles qui excluent le poison choisissent l’[Ekomille](/services/deratisation-ecologique), un appareil multicapture sans raticide.' },
      { t: 'Condamner', x: 'La dernière souris prise, l’accès est comblé avec un matériau qu’elle ne peut ronger. Un contrôle confirme l’absence de crottes fraîches, et un second passage est organisé si besoin. Attestation en main, vous bénéficiez d’un an de garantie.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Trappes (78190) : cinq cas types où le piège seul échoue',
    cas: [
      { t: 'Cas type : l’appât disparaît, le piège reste armé', x: 'La souris grignote par le côté sans appuyer sur la palette. Nous tournons le piège à angle droit du mur, palette contre la plinthe, et nous en ajoutons un second dos au premier. Si rien ne claque, une plaque engluée posée dans le même axe confirme que le passage est bien celui-là.' },
      { t: 'Cas type : une prise, puis plus rien, puis des crottes', x: 'La première capture rassure, à tort. D’autres individus ont pris le relais ou changé de mur. Nous reprenons le repérage à zéro, avec des pièges dans la pièce voisine, et nous cherchons la gaine commune. Le traitement s’arrête quand les crottes cessent, pas quand le piège se vide.' },
      { t: 'Cas type : le studio neuf avec coin cuisine', x: 'Tout est intégré, socles vissés, trappe invisible. Nous démontons une plinthe de meuble, éclairons le vide technique et plaçons un dispositif plat à la sortie de la colonne. La fermeture se fait au treillis de cuivre, sans abîmer la cuisine du bailleur.' },
      { t: 'Cas type : la maison de cité avec jardinet', x: 'Deux maisons accolées, une seule colonie, et chacun piège de son côté à des dates différentes. Nous proposons aux voisins d’agir ensemble : même jour, mêmes emplacements en miroir, puis rebouchage du mur mitoyen et des entrées de réseaux.' },
      { t: 'Cas type : le stand qui rentre du marché', x: 'Des cagettes revenues le dimanche midi, entassées dans un box jusqu’au mercredi : le couvert est mis. Nous équipons le box de postes fermés, conseillons des bacs lavables et remettons une attestation au commerçant pour ses contrôles d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Souris en HLM, en location ou chez soi à Trappes : qui prend en charge le traitement ?',
    paras: [
      'Près d’un ménage trappiste sur deux, **47,5 %**, loue un logement HLM (Insee, 2023). Dans ce cas, l’interlocuteur est l’organisme bailleur, par son gardien, son agence ou son espace locataire. Doublez toujours l’appel d’un écrit daté : c’est lui qui prouve votre signalement. Indiquez l’étage, la pièce, la date de la première crotte, et joignez des images nettes.',
      'Dans le parc privé, la règle de fond est la même. L’article 6 de la loi du 6 juillet 1989 prévoit que le logement remis au locataire soit exempt d’espèces nuisibles et de parasites, et un logement décent n’est pas envahi par des animaux nuisibles (service-public.fr). Si le propriétaire conteste, adressez-vous à l’**ADIL** ou à un conciliateur de justice avant d’engager des frais que vous espérez récupérer.',
      'Un tiers des ménages, **34,1 %**, possède son logement (Insee). Propriétaire d’un pavillon, vous commandez et payez. Copropriétaire, vous réglez ce qui se passe chez vous, tandis que le syndic s’occupe des parties communes, dont la dératisation fait partie des charges récupérables sur le locataire (service-public.fr). Notre article [nuisibles : qui paie quoi](/blog/nuisibles-location-copropriete-qui-paie) reprend ces situations une par une.',
    ],
  },
  faq: [
    { q: 'Mes tapettes ne prennent rien à Trappes : qu’est-ce que je fais de travers ?', a: 'Trois erreurs reviennent : le piège est loin du mur, il est seul, ou il change de place chaque soir. Collez-le à la plinthe, là où il y a des crottes, doublez-le et laissez-le plusieurs nuits. Notre guide [où poser un piège à souris](/blog/ou-poser-piege-a-souris) montre les bons emplacements. Si cela échoue encore, le nid se trouve sans doute ailleurs.' },
    { q: 'Est-ce vrai que Trappes veut dire « piège » ?', a: 'C’est l’explication que rapporte Wikipédia : le nom serait issu de l’ancien français trape, une fosse creusée dans le sol et recouverte de branchages. Pour une souris, une fosse n’est d’ailleurs pas utile. Quelques centimètres de paroi et deux pièges bien tournés font mieux l’affaire.' },
    { q: 'Quel est le prix pour faire partir des souris d’un appartement à Trappes ?', a: 'Le traitement est proposé **dès 120 € TTC**. Le montant exact vous est donné avant toute visite, d’après vos photos et la surface. Une maison, un commerce ou plusieurs logements d’une même cage reçoivent un devis gratuit et séparé ([détail ici](/tarifs/deratisation)).' },
    { q: 'Ma maison des Dents de Scie touche celle du voisin : faut-il l’avertir ?', a: 'Oui, sans gêne. Une cloison mitoyenne percée laisse la souris manger chez l’un et nicher chez l’autre. Comparez vos observations, mur par mur. Un traitement mené le même jour des deux côtés évite que l’animal chassé d’un salon réapparaisse dans l’autre.' },
    { q: 'Le marché des Merisiers amène-t-il des souris dans les immeubles autour ?', a: 'Rien ne permet de l’affirmer. Un marché produit des déchets alimentaires, qui peuvent nourrir des rongeurs s’ils traînent, mais une souris n’entre chez vous que par une ouverture. Regardez votre seuil et vos passages de tuyaux avant d’accuser les étals.' },
    { q: 'Je viens d’emménager dans une résidence neuve : peut-elle déjà avoir des souris ?', a: 'Oui, c’est possible. Pendant un chantier, un bâtiment reste ouvert, et les réseaux sont percés avant les finitions. Contrôlez sous l’évier, derrière la machine à laver et dans le placard technique. En cas de traces, prévenez aussi le syndic : la gaine concerne tout le monde.' },
    { q: 'La RN 10 est en travaux près de chez moi : dois-je m’attendre à voir des souris ?', a: 'Pas forcément. Des terrassements peuvent déplacer des rongeurs qui vivaient dans un talus, sans que l’on puisse prédire où ils iront. Une vérification des bas de porte et du local à poubelles suffit dans un premier temps. En l’absence de crottes, aucun traitement n’est nécessaire.' },
    { q: 'J’habite près de l’étang de Saint-Quentin : souris, rat ou campagnol ?', a: 'Près de l’eau et des herbes hautes, les trois sont envisageables dehors. À l’intérieur, des crottes de moins de 6 mm font penser à la souris. Si elles dépassent le centimètre ou si vous voyez un terrier au bord d’un fossé, direction [dératisation à Trappes](/deratisation/trappes) : le matériel n’est pas le même.' },
    { q: 'Faut-il traiter le grenier d’un pavillon de La Boissière si la souris est vue en bas ?', a: 'Il faut au moins le regarder. L’animal s’éloigne peu de son nid, mais une maison peut héberger deux groupes distincts. Laine soulevée, crottes le long d’une panne, carton déchiqueté : si vous trouvez l’un de ces signes, le grenier entre dans le traitement et dans le devis.' },
    { q: 'Je suis étudiant en studio : puis-je dormir chez moi pendant l’intervention ?', a: 'Oui. Les dispositifs sont cachés derrière les meubles ou dans des boîtiers, et vous savez où ils sont. Évitez seulement de manger sur le lit et videz la poubelle chaque soir. La souris se déplace la nuit : ne soyez pas surpris si un piège claque.' },
    { q: 'Un piège qui claque dans une maison avec enfants, est-ce raisonnable ?', a: 'À condition de le rendre inaccessible, oui. Nous utilisons des coffrets ou l’espace derrière les plinthes de cuisine, et nous évitons les couloirs. Signalez-nous l’âge des enfants dès l’appel. Un foyer peut également choisir un traitement sans aucun raticide.' },
    { q: 'Faut-il changer de cachette le piège qui a déjà pris une souris ?', a: 'Laissez-le en place quelques nuits, l’emplacement a fait ses preuves. Videz-le avec des gants, essuyez-le sans parfum et réarmez-le. Quand plus aucune crotte n’apparaît alentour, il peut servir de témoin pendant quelques semaines avant d’être retiré.' },
    { q: 'Les appâts du supermarché suffisent-ils contre une colonie ?', a: 'Ils posent deux problèmes : la dose laissée à portée de tous, et la souris qui meurt derrière une cloison. Un produit professionnel ne s’emploie que par un technicien Certibiocide, dans un poste fermé, et il lui faut plusieurs jours pour agir. Sans rebouchage, aucun appât ne suffit longtemps.' },
    { q: 'Que faire d’une souris prise vivante sur une plaque ?', a: 'Couvrez-la d’un carton et ne la touchez pas à main nue, elle peut mordre. Appelez-nous si vous ne savez pas comment procéder. Et ne la libérez pas au bout de la rue : relâchée à moins de 800 mètres environ, elle est capable de revenir (université de Californie).' },
    { q: 'Quels dégâts une souris peut-elle faire dans une cuisine équipée ?', a: 'Elle ronge ce qui la gêne : joints, plinthes en aggloméré, sachets, mais aussi gaines électriques. L’université de Californie relie ces fils abîmés à un risque d’incendie. Si un appareil disjoncte sans raison, débranchez-le et faites contrôler son câble avant de le rallumer.' },
    { q: 'Comment désinfecter derrière un réfrigérateur souillé ?', a: 'Fenêtre ouverte pendant trente minutes, gants, puis un mélange d’un volume de Javel pour neuf d’eau versé doucement sur les crottes. Laissez agir cinq minutes et essuyez au papier jetable. Le balai et l’aspirateur sont à proscrire tant que tout n’a pas été mouillé (CDC américains).' },
    { q: 'Une odeur forte a remplacé les bruits dans le mur : que se passe-t-il ?', a: 'Il est possible qu’une souris soit morte dans la cloison. Repérez l’endroit où l’odeur est la plus nette et évitez d’ouvrir le mur au hasard. Notre article [souris dans les murs](/blog/souris-dans-les-murs-cloisons) explique les vérifications utiles. Nous plaçons ensuite des pièges aux sorties, car elle n’était peut-être pas seule.' },
    { q: 'Avez-vous des créneaux le soir à Trappes ?', a: 'Oui, nous travaillons sept jours sur sept, soirées et week-ends compris. L’horaire se fixe par téléphone selon la tournée et votre situation. Si vous dépendez d’un gardien pour ouvrir la cave ou la gaine, demandez-lui ses heures de présence avant d’appeler, cela évite un déplacement incomplet.' },
    { q: 'Dans quelles villes autour de Trappes traitez-vous les souris ?', a: 'La voisine de l’est a sa page : [souris à Montigny-le-Bretonneux](/souris/montigny-le-bretonneux). Élancourt, Plaisir, Bois-d’Arcy, Magny-les-Hameaux, Le Mesnil-Saint-Denis et Saint-Lambert-des-Bois touchent aussi la commune. Pour elles et pour le reste du département, voyez [souris dans les Yvelines](/souris/yvelines).' },
    { q: 'Que se passe-t-il si une souris revient au bout de trois mois ?', a: 'Vous nous appelez : la garantie dure un an sur les pièces traitées. Nous vérifions si un rebouchage a bougé ou si une nouvelle entrée est apparue, puis nous replaçons des pièges. Gardez l’attestation et, si possible, une photo des nouvelles traces avant de nettoyer.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_TRA,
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
      titre: 'Souris à Trappes (78190) : les sept règles d’un piégeage réussi',
      points: [
        '**Contre le mur** : un piège isolé au milieu d’une pièce ne prend presque rien.',
        '**Par deux** : une paire tous les trois mètres au plus, sur la ligne de crottes.',
        '**Au bon étage** : cuisine et salle d’eau d’abord, là où débouche la gaine.',
        '**À la bonne heure** : la souris sort surtout après la tombée de la nuit et avant l’aube.',
        '**Avec patience** : on ne déplace pas un dispositif chaque soir.',
        '**Puis on ferme** : toute ouverture de 6 mm est comblée après les captures.',
        '**Et si cela échoue** : traitement dès 120 € TTC en appartement, garanti un an ([tarifs](/tarifs/deratisation)).',
      ],
    },
    barometre: 'Origine de nos chiffres : l’Insee pour les logements et les ménages, Wikipédia pour les quartiers et l’histoire du nom, les universités de Californie et du Nebraska pour le comportement de la souris, Santé publique France pour la leptospirose. Aucun de ces organismes ne mesure le nombre de souris à Trappes. Notre démarche générale : [traitement des souris en Île-de-France](/services/souris).',
    interventionNote: 'Pour voir une capture réelle, lisez [notre intervention à Paris 11e](/blog/souris-plaque-engluee-paris-11). Et si votre problème se limite à la cuisine, commencez par [les bons réflexes contre une souris en cuisine](/blog/souris-dans-la-cuisine-que-faire).',
    methodes: {
      titre: 'Cinq façons de tendre un piège à une souris de Trappes, et quand les choisir',
      intro: 'Aucun dispositif n’est le meilleur partout. Voici comment nous choisissons, selon la place disponible, les occupants du logement et ce que les crottes nous apprennent.',
      items: [
        { t: 'Le piège mécanique, pour une route bien nette', x: 'Quand la ligne de crottes est continue, il reste l’outil le plus direct. Son résultat se voit tout de suite et il se réemploie.' },
        { t: 'La plaque engluée, pour une fente de meuble', x: 'Plate, elle se glisse sous un socle ou derrière un ballon d’eau chaude. Elle demande un endroit sec, propre et hors d’atteinte d’un chat.' },
        { t: 'Le piège connecté, pour les lieux fermés', x: 'Gaine, local de résidence, logement vacant : il avertit de la prise, sans visite quotidienne.' },
        { t: 'Le poste d’appâtage, pour une présence installée', x: 'Coffret verrouillé, produit biocide destiné aux professionnels, pose par un technicien certifié : il s’adresse aux cages d’escalier et aux sous-sols.' },
        { t: 'L’Ekomille, pour se passer de poison', x: 'Ce [système sans raticide](/services/deratisation-ecologique) capture plusieurs animaux à la suite et convient aux abords d’un jardin ou d’un commerce.' },
      ],
    },
    pourquoi: {
      titre: 'Élimination des souris à Trappes : ce qu’un dératiseur fait et qu’un rayon bricolage ne vend pas',
      items: [
        { t: 'Le repérage', x: 'Dix minutes à genoux avec une lampe valent mieux que dix pièges achetés au hasard.' },
        { t: 'L’accès à la gaine', x: 'En immeuble, nous nous adressons au gardien ou au syndic pour faire ouvrir ce que vous ne pouvez pas ouvrir.' },
        { t: 'Les produits réservés', x: 'Le Certibiocide autorise nos techniciens à employer des biocides professionnels, dans des boîtiers fermés à clé.' },
        { t: 'Le rebouchage', x: 'Cuivre, inox, mortier ou grillage : la matière est choisie selon l’humidité et la place.' },
        { t: 'La preuve', x: 'Une attestation datée, à joindre au dossier de votre bailleur ou de votre syndic.' },
        { t: 'La discrétion', x: 'Un véhicule banalisé est possible, il suffit de le demander en prenant rendez-vous.' },
      ],
    },
    attente: {
      titre: 'Une souris court chez vous à Trappes : le programme de la soirée',
      faire: [
        'Placer **deux pièges** au ras du mur, près des crottes les plus récentes.',
        'Mettre **riz, farine et biscuits** dans des bocaux ou des boîtes en métal.',
        'Nettoyer le **plan de travail** et le dessous de la table avant de vous coucher.',
        'Photographier le **trou** et la dernière trace vue.',
        'Avertir **gardien, bailleur ou syndic** par message, avec la date.',
      ],
      eviter: [
        'Déplacer le **réfrigérateur** plusieurs fois par jour, ce qui modifie ses trajets.',
        'Parfumer le placard ou l’inonder de **répulsif**.',
        'Boucher l’accès **avant les captures**.',
        'Laisser des **granulés raticides** à l’air libre.',
        'Stocker des **cagettes** ou du carton près de la porte palière.',
      ],
      note: 'Un appareil à ultrasons ne remplace aucun de ces gestes : l’université de Californie lui reconnaît une utilité très limitée ([ce qu’il faut en penser](/blog/ultrasons-anti-rongeurs-efficaces)).',
    },
    tarifsIntro: 'À Trappes, où plus de huit logements sur dix sont des appartements, le traitement commence dès 120 € TTC. Pour un pavillon, un local de commerce ou une cage d’escalier complète, nous établissons un devis gratuit qui précise le nombre d’accès à fermer.',
    garantie: {
      titre: 'Trappes : un an pour vérifier que le piège n’a plus rien à prendre',
      paras: [
        'La garantie court pendant douze mois sur les pièces traitées. Elle répond à une crainte simple : et si une autre souris arrivait ? Dans ce cas, nous revenons, nous comparons avec les ouvertures déjà fermées et nous cherchons ce qui a changé, travaux chez un voisin, plinthe déposée, joint arraché.',
        'De votre côté, conservez un piège témoin près de la gaine et jetez-y un œil lorsque vous passez l’éponge sous l’évier. S’il reste vide et que l’étagère demeure propre, le travail a tenu. S’il se passe quelque chose, une photo suffit pour que nous reprenions le dossier.',
      ],
    },
    pros: {
      titre: 'Commerces de marché, hôtels, bureaux et résidences de Trappes : piéger sans se faire remarquer',
      intro: 'Le marché des Merisiers se tient le mercredi après-midi, le vendredi matin et le samedi matin, celui du centre le dimanche matin (Wikipédia). Entre les étals, les réserves et les livraisons, les professionnels trappistes ont intérêt à prévoir le contrôle avant l’incident.',
      items: [
        { t: 'Commerçants et restaurateurs', x: 'Le règlement (CE) 852/2004 attend de vous des procédures contre les nuisibles. Postes clos en réserve, passages rebouchés et attestation vous aident à le démontrer.' },
        { t: 'Hôtels et résidence de tourisme', x: 'L’Insee recense deux hôtels, soit 117 chambres, et une résidence de tourisme. Nous privilégions les dispositifs invisibles et une arrivée discrète.' },
        { t: 'Bureaux et zone d’activités', x: 'Distributeurs, cuisines d’étage, quais de livraison : nous équipons ces lieux en dehors des heures de passage du personnel.' },
        { t: 'Bailleurs, foyers et copropriétés', x: 'Un traitement par cage, annoncé aux occupants, évite de poursuivre la même souris d’un palier à l’autre.' },
      ],
    },
    prevention: {
      titre: 'Se débarrasser des souris à Trappes, puis s’en passer : cinq points à tenir',
      items: [
        { t: 'Rien d’ouvert la nuit', x: 'Ni paquet, ni poubelle, ni gamelle. C’est l’heure où la souris fait ses courses.' },
        { t: 'Un placard technique accessible', x: 'Ne condamnez pas la trappe avec une étagère fixe : vous devez pouvoir regarder derrière une fois par saison.' },
        { t: 'Des plinthes jointives', x: 'Un jour de quelques millimètres au sol se comble en une heure. Refaites-le après chaque changement de revêtement.' },
        { t: 'Un box de parking sans denrées', x: 'Croquettes, graines et conserves abîmées n’y ont pas leur place, même pour une semaine.' },
        { t: 'Un état des lieux attentif', x: 'À l’entrée comme à la sortie, regardez sous l’évier et faites noter les trous. Un oubli de ce jour-là devient votre souci plus tard.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Trappes (78190) : quand le piège maison ne suffit plus',
      paras: [
        'Plusieurs souris en plein jour, un berceau visité, un fil rongé qui chauffe, un restaurant qui sert ce soir : l’**urgence** est réelle. Éloignez les enfants, coupez le circuit électrique douteux, fermez la cuisine et appelez le **07 68 07 72 19**, y compris un samedi ou en soirée.',
        'Au téléphone, trois informations nous font gagner du temps : le nom du quartier, l’étage et ce que vous avez déjà posé. L’**exterminateur** apporte alors le matériel qui manque. Si la situation ne relève pas de l’urgence, nous vous le disons aussi, et le rendez-vous se prend à un moment qui vous arrange.',
      ],
    },
    mairieNote: 'La mairie de Trappes n’a pas vocation à traiter votre appartement, mais elle peut être saisie d’un problème de salubrité sur la voie publique, un terrain laissé à l’abandon ou des déchets accumulés. Décrivez les faits, donnez l’adresse exacte et gardez une copie de votre message.',
  },
}
export default fiche
