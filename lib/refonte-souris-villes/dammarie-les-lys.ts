import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Dammarie-les-Lys, refonte du 23/12/2026. Angle : ce que l’on garde (cartons, linge, papiers, graines). Les propriétaires y vivent
// en moyenne depuis 19,2 ans dans leur logement. Calculs sur Insee RP 2023 : (2 583 + 3 358) / 9 454 = 62,8 % bâtis de 1946 à 1990 ;
// (2 592 + 948) / 23 559 = 15,0 % de 65 ans ou plus. Autres faits : geo.api (77152), article Wikipédia (dossier derat-blocs).
// Écartés : Seine « à l’est » et forêt « à l’ouest » (ancienne page, contredites par Wikipédia), sociétés industrielles nommées, voisinage de
// l’abbaye et de la Plaine du Lys, bâti autour des châteaux (non sourcés). Voisines : liste des communes proches de l’article.
const GEO = geo('77152', 'Dammarie-les-Lys')
const WIKI_VILLE = wiki('Dammarie-les-Lys', 'hameaux, quartiers, Plaine du Lys, abbaye du Lys, Seine, massif de Fontainebleau, occupation des sols, gare de Vosves, communes proches')
const INSEE_DAM = { label: 'Insee, dossier complet, Dammarie-les-Lys (77152) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77152' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Le carton de vaisselle de la grand-mère, les magazines empilés, la couette d’appoint, le sac de graines acheté en gros : ce que l’on garde longtemps finit par loger quelqu’un. À Dammarie-les-Lys, où les propriétaires habitent leur logement depuis dix-neuf ans en moyenne, nous cherchons la souris derrière les affaires, nous la capturons, puis nous fermons l’ouverture qu’un empilement cachait.',
  societe: {
    titre: 'Société de dératisation à Dammarie-les-Lys (77190) : derrière les cartons, le nid ; derrière le nid, le trou',
    paras: [
      'Trois hameaux ont formé la commune : Dammarie, **Vosves** et **Farcy** (Wikipédia). Elle réunit à présent **23 559 habitants** sur **10,25 km²** et **10 320 logements** (Insee), entre la Seine et le massif de Fontainebleau. On s’y installe pour durer : **46,6 %** des ménages occupent leur logement depuis dix ans ou plus. Une cave, un garage ou un cellier ont eu tout le temps de se remplir, et personne ne sait plus très bien ce qu’il y a tout au fond.',
      'La souris, elle, l’apprend vite. Elle tapisse son nid de papier, de tissu ou d’isolant qu’elle réduit en fibres, explique l’université de Californie : une pile de draps ou un album lui fournit la matière première. Notre **société de dératisation** ne vous demandera pas de tout jeter. Le technicien dégage les bords, suit les crottes, trouve l’accès caché par les affaires, et le traitement commence à cet endroit précis.',
      'Il est titulaire du **Certibiocide** et vient de **Saint-Maurice**, y compris le soir et le week-end. Des trous larges dans la terre d’un jardin orientent plutôt vers la page [dératisation à Dammarie-les-Lys](/deratisation/dammarie-les-lys). Si vous trouvez de petits insectes sauteurs dans la couverture du chien ou un tapis remisé, voyez [puces à Dammarie-les-Lys](/puces/dammarie-les-lys).',
    ],
  },
  chiffres: [
    { valeur: '19,2 ans', texte: 'c’est l’ancienneté moyenne des propriétaires dans leur logement à Dammarie-les-Lys (Insee, 2023). Près de deux décennies de souvenirs, de cartons et de bricolages à passer en revue.', source: INSEE_DAM },
    { valeur: '62,8 %', texte: 'des résidences principales datent de 1946 à 1990 (Insee, 2023). Caves, celliers et garages de cette période méritent un contrôle des seuils et des tuyaux.', source: INSEE_DAM },
    { valeur: '3 m', texte: 'au plus entre deux points de piégeage, conseille l’université de Californie. Dans un garage encombré, encore faut-il avoir libéré le pied du mur.', source: UC_IPM_SOURIS },
    { valeur: '30 minutes', texte: 'd’aération avant de nettoyer un local souillé (CDC américains). À respecter quand on rouvre une cave restée close tout l’hiver.', source: CDC_NETTOYAGE },
  ],
  quartiers: {
    titre: 'Souris à Dammarie-les-Lys : de la mairie à Vosves, cinq lieux et ce que l’on y range',
    intro: 'La Justice, Farcy, la Plaine-du-Lys, la Croix-Saint-Jacques : voilà les quartiers que cite Wikipédia, auxquels s’ajoute le lieu-dit de Vosves. D’un endroit à l’autre, le rangement change de forme : box de sous-sol, grenier, appentis, dépendance. C’est ce détail qui décide du point de départ de l’inspection.',
    zones: [
      {
        nom: 'Le bourg, autour de l’hôtel de ville',
        texte: 'Au centre, les adresses se partagent entre logements et commerces. Dans une maison de bourg, le grenier recueille ce que les autres pièces ne veulent plus : valises, rideaux, vaisselle sous papier journal. Une souris peut y monter par l’intérieur d’une cloison ou par un tuyau. Nous demandons à voir la trappe, posons les pièges sur la ligne des solives accessibles et redescendons étage par étage. Le traitement d’un grenier n’a de sens que si l’on trouve par où elle y arrive.',
        photo: photoVille('dammarie-les-lys', 'mairie.jpg', 'L’hôtel de ville rose de Dammarie-lès-Lys, son allée de brique et ses massifs fleuris', 'L’**hôtel de ville** de Dammarie-les-Lys : dans une maison du bourg, pensez au grenier, dernier endroit où l’on monte et premier où l’on entrepose.', 'Thor19', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dammarie-les-Lys_mairie.jpg'),
      },
      {
        nom: 'La Plaine du Lys et ses immeubles',
        texte: 'L’**abbaye du Lys**, dont il reste des ruines, remonte au XIIIe siècle ; elle a complété le nom de la commune. La **Plaine du Lys** est bien plus jeune : **2 359 logements** y ont été construits entre 1965 et 1973 (Wikipédia). Dans un ensemble collectif, le rangement peut se faire en cave ou en box, avec un occupant différent derrière chaque porte. Un seul box plein à craquer suffit à cacher un nid. Nous conseillons au bailleur de prévenir tous les occupants à l’avance, pour que chacun puisse ouvrir le sien.',
        photo: photoVille('dammarie-les-lys', 'abbaye-vue-generale.jpg', 'Les grandes arcades en ruine de l’abbaye du Lys à Dammarie-lès-Lys au milieu d’un pré', 'Les arcades de l’**abbaye du Lys** : à la Plaine du Lys, bâtie sept siècles plus tard, une cave se traite mieux quand la porte du box voisin s’ouvre aussi.', 'Pline', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Abbaye-du-Lys-DSC_0035.jpg'),
      },
      {
        nom: 'Les dépendances, à l’exemple des communs de Soubiran',
        texte: 'Les **communs du château Soubiran**, en brique, avec leurs portes rouges et leurs tourelles, rappellent à quoi servait une dépendance : abriter, stocker, réparer. À une échelle plus modeste, l’atelier au fond de votre jardin joue le même rôle. Établi, pots de peinture, coussins de chaises longues, semences : la souris y trouve à la fois la couchette et le garde-manger. Nous examinons le bas de la porte, le contact entre le mur et la dalle, puis le dessous des étagères.',
        photo: photoVille('dammarie-les-lys', 'communs-en-brique.jpg', 'Les communs en brique rouge du château Soubiran avec leurs tourelles et leurs portes rouges', 'Les **communs du château Soubiran** : comme dans tout bâtiment annexe, le bas d’une grande porte est le premier jour à mesurer.', 'Thor19', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dammarie-les-Lys_ch%C3%A2teau_Soubiran_communs.jpg'),
      },
      {
        nom: 'Vosves, l’ancien hameau et sa gare',
        texte: 'Ancien hameau, **Vosves** a son lavoir et, à l’ouest de la commune, sa gare du RER D (Wikipédia). Dans une maison de ce secteur, nous passons d’abord en revue les réserves saisonnières : bois de chauffage, pommes, graines pour les oiseaux, croquettes achetées en sac de quinze kilos. Rien de tout cela n’est interdit. Il faut simplement le décoller du mur et le sortir des sacs souples, que des incisives ouvrent en une nuit.',
        photo: photoVille('dammarie-les-lys', 'gare-vosves.jpg', 'Les quais de la gare de Vosves à Dammarie-les-Lys', 'La **gare de Vosves** : dans les maisons du secteur, les réserves d’hiver se rangent en bidon fermé et à distance du mur.', 'poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_Vosves_IMG_1442.JPG'),
      },
      {
        nom: 'La rive de la Seine, au nord-ouest',
        texte: 'La Seine borde la commune au **nord-ouest**, avec la voie ferrée qui longe sa rive gauche (Wikipédia). Un jardin proche de l’eau peut réunir une barque retournée, des bâches et des caisses de bricolage. Mais une berge parle surtout au rat, qui creuse et qui nage. Pour savoir qui a visité vos affaires, soulevez-les avec des gants et cherchez des crottes : la taille répond aussitôt. Le traitement contre la souris se joue ensuite dans l’abri et la maison, pas sur le chemin de halage.',
        photo: photoVille('dammarie-les-lys', 'seine-halage-automne.jpg', 'Le chemin de halage couvert de feuilles mortes au bord de la Seine en automne', 'Le **chemin de halage** en automne : quand les feuilles tombent, c’est aussi le moment de vider l’abri et de vérifier ce qui dort sous les bâches.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_de_halage_%C3%A0_Dammarie-les-Lys_entre_la_station_de_RER_et_l%27%C3%A9cluse_de_Vives_Eaux.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Dammarie-les-Lys : les quatre découvertes d’un jour de grand rangement',
    intro: 'On ne cherche pas une souris, on cherche les décorations de Noël. Et c’est en déplaçant le troisième carton que l’on comprend. Voici ce que vous pouvez trouver, et ce que chaque découverte signifie, avant de tout remettre en place par réflexe.',
    items: [
      {
        nom: 'La souris qui jaillit du carton',
        texte: 'Elle bondit, longe la paroi et s’enfonce sous l’étagère. Inutile de la poursuivre. Retenez son allure : museau fin, oreilles rondes, **13 à 18 cm** en comptant une queue de **7,5 à 10 cm** (université de Californie), pour **11 à 30 g** selon Wikipédia. Un animal lourd qui prend son temps n’entre pas dans cette description. Dans ce cas, notre page [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre) vous départagera.',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** sur un sol de béton : au garage, elle quitte le carton que vous soulevez et rejoint le mur le plus proche.' },
      },
      {
        nom: 'Un tapis de crottes sous une palette ou une malle',
        texte: 'Sous un objet qui n’a pas bougé depuis des mois, les traces s’additionnent : jusqu’à **75 crottes** par jour et par souris (université du Nebraska). Une grande quantité peut donc venir d’un seul animal resté longtemps. Mesurez : entre **3 et 6 mm**, c’est bien elle. Portez des gants, car la souris figure parmi les réservoirs de la **leptospirose** (Santé publique France). Pour comparer : [crottes de souris, crottes de rat](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** et des pièces de monnaie : sous une malle oubliée, elles ont pu s’accumuler pendant toute une saison.' },
      },
      {
        nom: 'Le nid, dans le linge ou les papiers',
        texte: 'Une boule de fibres emmêlées, un creux au milieu, une **odeur musquée** : c’est un nid. Il peut contenir des petits, et la mère n’est pas loin. Ne le videz pas à la main. Refermez le carton sans le transporter dans la maison, prenez une photo et notez sa place exacte. L’emplacement du nid est l’indice le plus utile de tous, puisque l’animal cherche sa nourriture dans un rayon de quelques mètres.',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au fond d’un placard** : quand elles bordent une pile de linge ou de papiers, regardez à l’intérieur de la pile avant de la déplacer.' },
      },
      {
        nom: 'Le jour que l’étagère masquait',
        texte: 'Une fois le mur dégagé, la fente saute aux yeux : un joint tombé, un trou de cheville élargi, une grille descellée. À partir de **6 mm**, il faut la fermer. **Mortier**, **treillis de cuivre**, **fibre d’inox** ou grillage à mailles de 6 mm sont les solutions citées par l’université du Nebraska. Prenez une photo avant de repousser le meuble. D’autres points à inspecter figurent dans [par où entre une souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris entre une pierre et un mur** : derrière une étagère, le même interstice peut rester ignoré pendant des années.' },
      },
    ],
  },
  local: {
    titre: 'Dammarie-les-Lys, une ville où l’on reste : ce que cela change face aux souris',
    paras: [
      'Prenons l’âge des murs. **2 583** résidences principales ont été bâties entre 1946 et 1970, **3 358** entre 1971 et 1990 (Insee). Un occupant présent depuis vingt ans a vu le garage devenir atelier, la chambre d’enfant devenir débarras. Les travaux se sont superposés, les meubles sont restés devant. Si une plinthe a cédé en 2010 derrière une armoire, il est possible que personne ne l’ait jamais remarqué.',
      'Vient la question des forces. À Dammarie-les-Lys, **15 %** des habitants ont 65 ans ou plus, et **36,4 %** des ménages comptent une seule personne (Insee, 2023). Vider une cave seul, à tout âge, n’a rien d’évident. Nous ne posons pas cette condition. Un passage étroit le long des murs suffit pour commencer. Le technicien vous dira quels cartons déplacer en premier, et lesquels peuvent rester où ils sont.',
      'Le massif de Fontainebleau est l’autre voisin. Les **forêts** couvraient **31,16 %** du territoire communal en 2018 (Wikipédia). En lisière, un petit rongeur surpris dans un abri n’est pas toujours une souris domestique : mulot et lérot peuvent chercher un refuge à la mauvaise saison. Une photo évite de se tromper, car le traitement dépend de cette identification.',
      'Enfin, il y a l’appartement, qui représente **64,7 %** des logements. On y garde autrement : sous le lit, au-dessus des placards, sur le balcon, dans une cave numérotée. Une souris ne s’éloigne guère à plus de **neuf mètres** de son nid (université de Californie). Si elle visite votre cuisine, elle dort donc sans doute chez vous, chez un voisin immédiat ou dans la gaine. La cave, trois étages plus bas, est une piste à vérifier, pas une évidence.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Dammarie-les-Lys (77190) : dégager, piéger, fermer, ranger',
    etapes: [
      { t: 'Vous nous montrez la pièce telle qu’elle est', x: 'Ne rangez pas pour nous faire plaisir. Une photo de l’ensemble et une autre des traces, par WhatsApp, nous en apprennent davantage. Par téléphone, c’est au **07 68 07 72 19**. Un appartement est traité **dès 120 € TTC** ; garage, maison, cave collective et commerce font l’objet d’un devis gratuit ([page tarifs](/tarifs/deratisation)).' },
      { t: 'Nous ouvrons un couloir le long du mur', x: 'La souris suit les bords, il nous faut donc les bords. Avec vous, le technicien écarte ce qui touche la paroi, cherche les crottes, les fibres et les frottements, puis remonte jusqu’au nid ou à l’ouverture. Les objets restent sur place, hors du trajet.' },
      { t: 'Nous installons les captures', x: 'Pièges mécaniques par deux, plaques dans les recoins propres, modèle connecté pour une cave où l’on descend peu. Un poste à clé reçoit l’appât professionnel si la situation l’exige. Pour une réserve de nourriture ou un atelier familial, l’[Ekomille](/services/deratisation-ecologique) permet de travailler sans raticide.' },
      { t: 'Nous refermons, puis vous reprenez la place', x: 'Quand plus rien n’est pris, les accès sont comblés au mortier, au cuivre ou à l’inox. Un contrôle a lieu si besoin, selon le devis. Nous vous indiquons comment remettre les affaires sans recréer de cachette. L’attestation vous revient, avec **un an de garantie**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Dammarie-les-Lys (77190) : cinq cas types, du box au grenier',
    cas: [
      { t: 'Le box de cave rempli jusqu’au plafond', x: 'Les voisins se plaignent, le propriétaire du box ne descend plus. Le gestionnaire lui écrit et fixe une date d’ouverture. Les pièges sont posés dans l’allée commune en attendant, puis dans le box une fois le pied des cloisons dégagé. Les denrées et tissus souillés partent en sacs fermés.' },
      { t: 'Le garage atelier du pavillon', x: 'Litière du chat, graines de gazon et chutes de laine de verre partagent la même étagère. La souris n’a aucune raison de sortir. On transvase, on surélève, on équipe les deux murs latéraux. Le bas de la porte basculante est repris à la fin, quand la dernière capture remonte à plusieurs jours.' },
      { t: 'La maison de famille à vider', x: 'Trente ans d’armoires et une succession en cours. On traite avant le tri, sinon chaque carton emporté peut transporter l’animal ailleurs. Les papiers utiles sont contrôlés un à un, à l’extérieur, avant d’être rangés dans des boîtes en plastique à couvercle.' },
      { t: 'Le petit commerce et sa réserve', x: 'Les invendus occupent le fond, contre le mur mitoyen. Rien n’a bougé depuis des mois, sauf l’emballage du bas. On dégage une bande libre au sol, on pose les pièges derrière les rayonnages et l’on ferme le passage du tuyau. L’attestation est conservée pour un contrôle d’hygiène.' },
      { t: 'L’appartement où la souris vit dans le canapé', x: 'Pas de cave en cause ici : la doublure du meuble est percée, des croquettes sont cachées dans l’assise. On retourne le canapé, on piège contre la plinthe derrière lui et l’on vérifie les tuyaux du radiateur. La gamelle est retirée chaque soir pendant le traitement.' },
    ],
  },
  quiPaie: {
    titre: 'Cave, logement, box : qui paie le traitement des souris à Dammarie-les-Lys ?',
    paras: [
      'Première question à se poser : où se trouve le nid ? Dans un logement loué, la loi du 6 juillet 1989 (article 6) prévoit que le bailleur remette les lieux sans espèces nuisibles ni parasites. Cette situation concerne **55,2 %** des ménages de la commune, et **32,6 %** vivent dans un HLM loué vide (Insee, 2023). Écrivez au bailleur, joignez les photos, datez tout, et gardez un double.',
      'La discussion se complique si l’on vous reproche l’encombrement. Un local chargé peut favoriser l’installation d’une souris, mais il ne crée pas l’ouverture par laquelle elle est entrée. Faites constater les deux : le rangement et le trou. Service-public.fr présente l’absence d’animaux nuisibles comme un critère de décence. En cas de blocage, l’ADIL informe, et le conciliateur de justice aide à trouver un accord.',
      'Les propriétaires occupants (**43,3 %**) paient pour leur logement et ses annexes privées. L’allée des caves, le local à poussettes et la chaufferie relèvent de la copropriété : c’est au syndic de les faire traiter. Cette dératisation des parties communes entre dans les charges récupérables. Les nuances sont expliquées dans [nuisibles et logement, qui doit payer](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Dois-je vider entièrement mon garage avant votre venue à Dammarie-les-Lys ?', a: 'Non. Libérez seulement un passage le long des murs, si vous le pouvez, et laissez les traces visibles. Déplacer tout le contenu disperse les crottes et peut pousser l’animal vers la maison. Le technicien vous indiquera quoi bouger, dans quel ordre, et ce qu’il vaut mieux ne pas rentrer.' },
    { q: 'Quel prix pour un appartement avec une cave infestée ?', a: 'Le traitement de l’appartement commence à **120 € TTC**. Pour la cave, le devis précise si votre box privé, l’allée commune ou les deux sont concernés, car le payeur n’est pas le même. Il est gratuit. Vous trouverez les bases de calcul dans [nos tarifs contre les rongeurs](/tarifs/deratisation).' },
    { q: 'Peut-on garder des vêtements trouvés près d’un nid de souris ?', a: 'Oui, s’ils ne sont ni troués ni imbibés. Sortez-les avec des gants, sans les secouer dans la maison, puis lavez-les à la température la plus élevée permise par l’étiquette. Séchez-les complètement avant de les ranger dans une boîte à couvercle. Ce qui sert de nid, en revanche, se jette dans un sac fermé.' },
    { q: 'Mes papiers de famille ont été grignotés : comment protéger le reste ?', a: 'Quittez le carton pour une boîte en plastique rigide ou en métal, bien fermée, posée sur une étagère. Vérifiez chaque liasse dehors ou au-dessus d’un évier. Photographiez les documents importants. Et surtout, ne remettez rien contre le mur tant que l’ouverture n’est pas trouvée et refermée.' },
    { q: 'Si je vois une souris dans la cave de mon immeuble, à la Plaine du Lys, que faire en tant que locataire ?', a: 'Signaler et rassembler. Relevez le numéro de l’allée, prenez des photos, demandez à deux ou trois voisins de faire de même, puis envoyez un courrier commun au bailleur. De votre côté, retirez de votre box tout ce qui se mange ou sert de litière. C’est à lui d’organiser le traitement des parties communes, dont le coût peut figurer dans vos charges.' },
    { q: 'La forêt de Fontainebleau toute proche remplit-elle les maisons de souris en hiver ?', a: 'Il ne faut pas exagérer. Des rongeurs des bois peuvent chercher un abri quand le froid arrive, surtout dans les annexes les plus proches de la lisière. Mais une maison bien fermée leur laisse peu de chances d’entrer. Contrôlez l’abri, le garage et les combles au début de l’automne, et envoyez-nous une photo de l’animal.' },
    { q: 'J’ai un tas de bois contre la maison à Vosves : faut-il le supprimer ?', a: 'Le déplacer suffit. Surélevez-le sur des tasseaux, à quelques pas de la façade, et utilisez d’abord les bûches les plus anciennes. Une souris peut dormir au milieu de la pile et rejoindre le seuil de la cuisine en longeant le mur. Inspectez aussi le panier à bûches avant de le rentrer.' },
    { q: 'Les ruines de l’abbaye ou les châteaux attirent-ils les rongeurs vers les logements ?', a: 'Rien ne l’indique. Un monument au milieu d’une pelouse n’offre pas de repas à une souris. Votre logement, lui, a des réserves et du chauffage. Consacrez donc votre temps à ce que vous maîtrisez : seuils, tuyaux, sacs ouverts, cartons posés à même le sol.' },
    { q: 'Je vis près de la Seine et j’ai trouvé des trous sous l’abri : est-ce une souris ?', a: 'Un trou de plusieurs centimètres dans la terre fait plutôt penser à un rat, surtout près d’une berge. La souris, elle, utilise des vides existants et laisse des crottes de quelques millimètres. Ne bouchez rien avant l’identification. La marche à suivre est décrite sur [rats à Dammarie-les-Lys](/deratisation/dammarie-les-lys).' },
    { q: 'Ma mère vit seule et n’ose pas parler des souris : comment l’aider ?', a: 'Dites-lui que cela arrive aussi dans des logements très bien tenus. Proposez de faire les photos avec elle et d’être présent au rendez-vous. Nous expliquons chaque geste, sans remarque sur le rangement, et le matériel est posé loin des passages pour éviter qu’elle ne trébuche dessus.' },
    { q: 'Quelles boîtes résistent vraiment aux souris ?', a: 'Le verre et le métal, sans hésitation. Un plastique épais à couvercle verrouillé convient si aucun bord n’est déjà attaqué. Le carton, le papier et le sac tissé ne protègent de rien. Pour les croquettes, un bidon avec un couvercle à vis évite de nourrir l’animal pendant que vous essayez de le piéger.' },
    { q: 'Où poser un piège dans une pièce très encombrée ?', a: 'Là où le mur reste accessible, près des crottes, même si c’est derrière une seule étagère. Un piège isolé au milieu des cartons ne prendra rien. S’il n’y a aucun bord libre, dégagez un angle et commencez par lui. D’autres exemples figurent dans [les bons emplacements d’un piège](/blog/ou-poser-piege-a-souris).' },
    { q: 'Mon chat dort dans le garage et il y a quand même des souris : pourquoi ?', a: 'Parce qu’il ne passe ni sous les étagères basses ni dans les cloisons. Sa nourriture peut même entretenir le problème si elle reste en libre-service. Donnez-lui ses repas à heure fixe et prévenez-nous de sa présence, afin que les pièges soient placés dans des coffrets ou hors d’atteinte.' },
    { q: 'La plaque engluée est-elle adaptée à une cave poussiéreuse ?', a: 'Peu, car la poussière et l’humidité diminuent l’adhérence. Dans une cave, un piège mécanique ou un poste fermé tient mieux dans le temps. Nous gardons la plaque pour un endroit propre et couvert. Un cas concret est raconté dans [le cas d’un gîte traité à la glu](/blog/souris-piege-glu-gite-location).' },
    { q: 'Comment assainir un box de cave après le passage des souris ?', a: 'Aérez trente minutes, mettez des gants, puis mouillez crottes et nid avec de la Javel diluée à raison d’un volume pour neuf d’eau. Cinq minutes plus tard, ramassez au papier et fermez le sac. Ne balayez pas. Laissez sécher avant de remonter des étagères, et placez les objets en hauteur.' },
    { q: 'Combien de temps prend le traitement quand les affaires s’accumulent depuis des années ?', a: 'Un peu plus que dans une pièce vide, parce que les cachettes sont plus variées. Les premières prises peuvent être rapides, mais un appât demande plusieurs jours et un nid caché peut imposer un second passage, si besoin et selon le devis. Vous connaîtrez notre estimation après l’inspection.' },
    { q: 'Je dois appeler en urgence un dimanche : êtes-vous joignables ?', a: 'Oui, le téléphone et WhatsApp fonctionnent sept jours sur sept. Dites-nous d’abord s’il y a un enfant en bas âge, une personne fragile, un câble rongé ou une cuisine professionnelle. Nous vous donnons les premiers gestes, puis nous convenons ensemble d’un rendez-vous.' },
    { q: 'Les souris peuvent-elles repartir seules si je trie tout ?', a: 'Le tri leur retire des cachettes, mais cela ne suffit pas si la nourriture et le trou demeurent. Il peut aussi les déplacer d’une pièce à l’autre. Rangez, oui, mais avec des pièges déjà en place et sans fermer l’ouverture avant la fin des captures.' },
    { q: 'Quelles villes voisines de Dammarie-les-Lys sont couvertes ?', a: 'D’abord [Melun](/souris/melun), au nord-est, avec laquelle la commune partage plusieurs lignes de bus. Nous allons également à La Rochette, au Mée-sur-Seine, à Boissettes et à Villiers-en-Bière. Pour une autre adresse, ouvrez la page [souris en Seine-et-Marne](/souris/seine-et-marne).' },
    { q: 'Que couvre la garantie si j’entrepose de nouveau des cartons dans la pièce ?', a: 'Elle porte sur les zones traitées, pendant **un an**. Vous pouvez bien sûr réutiliser la pièce. Gardez seulement le pied des murs visible, pour repérer vite une trace et nous laisser l’accès aux fermetures. Si une souris revient, appelez-nous : nous rechercherons par où elle est passée.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_DAM,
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
      titre: 'Souris à Dammarie-les-Lys (77190) : l’essentiel, avant d’ouvrir le prochain carton',
      points: [
        '**Le réflexe** : des gants, une lampe, et une photo avant de toucher à quoi que ce soit.',
        '**L’abri préféré** : du papier, du linge ou de l’isolant, au calme et au sec.',
        '**La preuve** : des crottes de 3 à 6 mm sous ce qui n’a pas bougé depuis longtemps.',
        '**La faille** : une ouverture de 6 mm, cachée derrière une étagère ou une pile.',
        '**Le tarif** : dès 120 € TTC pour un appartement, devis gratuit pour cave, maison ou local ([en détail](/tarifs/deratisation)).',
        '**Le traitement** : pièges au pied des murs, rebouchage ensuite, option sans raticide.',
        '**La couverture** : attestation et un an de garantie sur les zones traitées.',
      ],
    },
    barometre: 'Les statistiques de cette page décrivent les logements et les habitants de la commune (Insee), jamais une quantité de rongeurs. La géographie et l’histoire viennent de Wikipédia, la biologie d’universités américaines et de Santé publique France. Pour connaître notre méthode générale : [notre service contre les souris](/services/souris).',
    interventionNote: 'Curieux de suivre un traitement réel, du premier indice à la prise ? Lisez [l’intervention menée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Et si les bruits viennent plutôt d’un mur que d’un carton, notre article [souris dans les cloisons](/blog/souris-dans-les-murs-cloisons) vous fera gagner du temps.',
    methodes: {
      titre: 'Éliminer les souris à Dammarie-les-Lys : le bon matériel selon ce que contient la pièce',
      intro: 'Une cave à vin, une lingerie et un cellier plein de conserves ne se traitent pas de la même manière. Poussière, tissus, aliments ou passage d’enfants : le contenu de la pièce oriente notre choix.',
      items: [
        { t: 'Parmi les cartons et les outils : le piège mécanique', x: 'Il supporte la poussière et le froid. Posé contre le mur dégagé, par deux, il se vérifie d’un coup d’œil.' },
        { t: 'Dans une lingerie ou un dressing : la plaque sous abri', x: 'Glissée dans un coffret plat, elle ne touche ni les vêtements ni les pieds, et reste efficace au sec.' },
        { t: 'Au fond d’une cave rarement visitée : le piège connecté', x: 'Il signale la prise à distance. Descendre pour rien devient inutile, et une capture n’est pas oubliée.' },
        { t: 'Dans une allée de caves : le poste à clé', x: 'Fixé le long du passage, il contient un appât réservé aux professionnels, à l’écart des enfants et des chiens.' },
        { t: 'Près des denrées ou au poulailler : l’Ekomille', x: 'Pas de raticide avec ce [piège multicapture](/services/deratisation-ecologique), que nous plaçons à l’abri des projections et des volailles.' },
      ],
    },
    pourquoi: {
      titre: 'Un dératiseur à Dammarie-les-Lys qui ne juge pas le désordre : nos six engagements',
      items: [
        { t: 'Respecter vos affaires', x: 'Rien n’est jeté ni déplacé sans votre accord, même un carton abîmé.' },
        { t: 'Commencer par l’indice, pas par le tri', x: 'Les crottes et les fibres disent où regarder. Le reste de la pièce peut attendre.' },
        { t: 'Identifier avant de traiter', x: 'Souris, mulot, lérot ou rat : le matériel et les emplacements en dépendent.' },
        { t: 'Employer des techniciens certifiés', x: 'Le Certibiocide atteste leur formation à l’usage des produits professionnels.' },
        { t: 'Écrire le prix avant l’intervention', x: 'Un devis gratuit sépare clairement le logement, la cave et les parties communes.' },
        { t: 'Venir sans attirer l’attention', x: 'Demandez un véhicule banalisé si vous préférez que le motif de notre venue reste privé.' },
      ],
    },
    attente: {
      titre: 'Un nid ou des crottes à Dammarie-les-Lys : les gestes à faire, ceux à garder pour plus tard',
      faire: [
        'Refermer le **carton suspect** et le laisser à sa place.',
        'Libérer **quarante centimètres** au pied d’un mur si cela reste facile.',
        'Isoler **graines, pâtes et croquettes** dans des récipients durs.',
        'Fermer la porte entre la **pièce de stockage** et la cuisine.',
        'Dresser la liste des **objets fragiles** à ne pas déplacer.',
      ],
      eviter: [
        'Monter un **carton de la cave** dans le salon pour le trier.',
        'Brûler ou secouer un **nid** au jardin.',
        'Déposer en déchetterie un meuble où une souris **vit encore**.',
        'Boucher un trou **avant les captures**.',
        'Mélanger la **Javel** avec un autre produit ménager.',
      ],
      note: 'Pas le courage de tout ouvrir ? Photographiez les quatre angles de la pièce, puis chaque pile de cartons. Nous vous dirons par laquelle commencer, et ce qui peut attendre le technicien.',
    },
    tarifsIntro: 'Pour un appartement de Dammarie-les-Lys, le traitement débute à 120 € TTC. Garage, grenier, dépendance ou cave collective font l’objet d’un devis gratuit, établi selon la surface, l’accès aux murs et les ouvertures à refermer.',
    garantie: {
      titre: 'Dammarie-les-Lys : un an de garantie, le temps de reprendre de bonnes habitudes',
      paras: [
        'Après un traitement, la pièce semble plus grande et l’on se promet de ne plus jamais l’encombrer. La vie reprend, les cartons aussi, et c’est normal. La garantie d’un an couvre les zones traitées : si une souris s’y montre de nouveau, contactez-nous, nous contrôlons les fermetures et relançons les captures.',
        'Collez une copie de l’attestation à l’intérieur du placard ou de la porte du garage, avec un croquis des trous rebouchés. Vous saurez toujours quels endroits ne pas masquer, et quoi montrer au technicien si vous nous rappelez.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtel, foyers et immeubles de Dammarie-les-Lys : les souris aiment les stocks dormants',
      intro: 'Dans un local professionnel, le problème commence dans le coin que l’inventaire oublie. Nous inspectons les réserves, proposons un devis et remettons une attestation après le traitement.',
      items: [
        { t: 'Restaurants et épiceries', x: 'Rotation des denrées, bande libre au sol, étagères hautes. Ces mesures complètent les procédures contre les nuisibles prévues par le règlement (CE) 852/2004.' },
        { t: 'Foyers, Ehpad et hôtellerie', x: 'Lingerie, office et réserve sont les premiers locaux à examiner. Le matériel reste hors de portée des résidents et des clients.' },
        { t: 'Copropriétés et organismes de logement', x: 'Allées de caves, locaux à vélos, encombrants abandonnés. Une date d’ouverture annoncée à tous rend le traitement bien plus efficace.' },
        { t: 'Bureaux et ateliers', x: 'Archives en carton, rouleaux de tissu, emballages : nous conseillons des contenants fermés et bouchons les passages de câbles.' },
      ],
    },
    prevention: {
      titre: 'Ranger sans loger de souris à Dammarie-les-Lys : cinq règles faciles à tenir',
      items: [
        { t: 'Remplacer le carton', x: 'Une boîte à couvercle protège mieux et se lave. Commencez par les textiles, les papiers et les jouets.' },
        { t: 'Décoller du sol et du mur', x: 'Une étagère à pieds et un vide derrière elle suffisent : les crottes se voient et la lampe passe.' },
        { t: 'Dater les réserves', x: 'Écrivez le mois sur les sacs de graines et de croquettes. Au-delà d’une saison, on utilise ou l’on se sépare.' },
        { t: 'Faire tourner les piles', x: 'Déplacez une pile à chaque changement d’heure, deux fois par an. Rien ne reste alors assez longtemps immobile pour abriter un nid.' },
        { t: 'Contrôler avant d’accueillir', x: 'Un meuble de brocante, un carton prêté, un canapé d’occasion : regardez dessous et dedans avant de les rentrer.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Dammarie-les-Lys (77190) : quand il ne faut plus attendre le week-end de tri',
      paras: [
        'Certaines découvertes ne supportent pas d’attendre : un câble à nu près de cartons secs, des petits dans la chambre d’une personne fragile, des denrées touchées dans une cuisine collective. Pour une **urgence** électrique, coupez d’abord le courant et éloignez ce qui peut brûler. Ne débranchez rien à mains nues.',
        'Ensuite, appelez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp, en semaine comme le dimanche. Indiquez l’étage, l’état d’encombrement et la présence d’animaux. L’exterminateur prévoit ainsi les coffrets et les matériaux de rebouchage qui conviennent.',
      ],
    },
    mairieNote: 'Un dépôt sauvage ou un terrain encombré attire des rongeurs près de chez vous, à Dammarie-les-Lys ? Prévenez la mairie en indiquant l’adresse et en joignant une photo. Sur un terrain privé, écrivez d’abord au propriétaire. Dans un immeuble, adressez-vous au syndic ou au bailleur.',
  },
}
export default fiche
