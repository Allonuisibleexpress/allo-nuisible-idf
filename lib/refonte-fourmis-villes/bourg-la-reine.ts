// Fourmis à Bourg-la-Reine (92340) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : l’enquête. De quelle reine la ville tient-elle son nom ? Plusieurs hypothèses, une écartée par les dates, une retenue par la
// tradition (Wikipédia). Même démarche pour la reine des fourmis : poser des hypothèses, chercher ce qui les confirme ou les élimine.
// Faits sur la ville : geo.api.gouv.fr (92014 : 21 019 habitants, 1,86 km², 11 311 hab/km²) ; Insee RP 2023 (types, statut, construction,
// ménages, hôtel) ; Wikipédia (toponymie, lieux-dits, la Bièvre longe la commune sans y entrer, ru des Blagis canalisé et ancienne église,
// RD 920 en deux artères, rue René-Roeckel piétonne, pavillons au sud et à l’est, immeubles au centre, voisines).
// Photos ouvertes et vérifiées : villa à pans de bois rouges, rue piétonne, village artisanal, Clos Saint-Jacques, square William-Wilberforce.
// L’adresse de la villa à pans de bois n’est pas précisée.
// Écartés par prudence : taux de logements sociaux contradictoires, personnes et résistants nommés, établissements scolaires, valeurs de
// climat manquantes, usages actuels du village artisanal. Page département fourmis absente : aucun lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92014', 'Bourg-la-Reine')
const WIKI_BLR = wiki('Bourg-la-Reine', 'toponymie, lieux-dits, Bièvre et ru des Blagis, RD 920, rue René-Roeckel, habitat, communes voisines')
const INSEE_BLR = { label: 'Insee, dossier complet, Bourg-la-Reine (92014) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92014' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'De quelle reine Bourg-la-Reine tient-elle son nom ? Plusieurs réponses ont été proposées, et l’une au moins a été écartée. Face à une file de fourmis, nous procédons pareil : quelle espèce, venue d’où, et où se cache celle qui pond ? Une hypothèse, un indice, une vérification. Le gel ne vient qu’ensuite, et il vise la bonne reine.',
  societe: {
    titre: 'Société de désinsectisation à Bourg-la-Reine (92340) : une enquête avant tout traitement des fourmis',
    paras: [
      'On a parlé de Blanche de Castille. Les dates ne collent pas, objecte Wikipédia : le nom était déjà attesté avant son règne. La tradition retient plutôt Adélaïde de Savoie, qui fonda ici avec le roi, en 1134, un établissement pour l’abbaye de Montmartre. L’histoire a donc avancé en éliminant une piste. Dans une commune de **21 019 habitants** sur **1,86 km²** (geo.api.gouv.fr), nous appliquons la même rigueur à une question plus modeste : d’où sortent ces fourmis ?',
      'La méthode d’une **société de désinsectisation** ressemble en effet à une enquête. Des témoins : vous, les voisins, le gardien. Des indices : une taille, une couleur, un trou, un peu de sciure. Des hypothèses, enfin, que l’on classe de la plus simple à la plus rare. La grande erreur consiste à condamner le premier suspect venu, par exemple la jardinière du balcon, et à traiter au mauvais endroit pendant que la colonie prospère ailleurs.',
      'Nos enquêteurs viennent de **Saint-Maurice**, tous les jours de la semaine et le soir également. D’autres dossiers réginaburgiens les occupent : [punaises de lit](/punaises-de-lit/bourg-la-reine), [rats et souris](/deratisation/bourg-la-reine), [nids de guêpes](/destruction-nid-guepes/bourg-la-reine) et [nids de frelons](/destruction-nid-frelon/bourg-la-reine). Dans ce dernier cas, pas d’investigation personnelle au pied du nid : on recule et on nous appelle.',
    ],
  },
  chiffres: [
    { valeur: '8 453 appartements', texte: 'et 1 939 maisons à Bourg-la-Reine en 2023. Quatre logements sur cinq sont donc collectifs : l’hypothèse d’une fourmi venue de l’intérieur du bâtiment doit être examinée avant d’accuser le jardin.', source: INSEE_BLR },
    { valeur: '5 184 ménages', texte: 'réginaburgiens, soit 54,9 %, sont propriétaires de leur résidence principale. Ils peuvent ouvrir l’enquête sans demander la permission, du moins tant que la piste reste chez eux.', source: INSEE_BLR },
    { valeur: 'Environ 20 ans', texte: 'de vie pour une reine de fourmi noire des jardins, avec un record de 28 ans et 8 mois en laboratoire. Tant qu’elle pond, la colonie se reconstitue : c’est elle que l’enquête doit atteindre, et non les ouvrières de passage.', source: WIKI_LASIUS },
    { valeur: '7 à 15 mm', texte: 'chez l’ouvrière charpentière, contre 1,5 à 2,5 mm chez la fourmi pharaon. Une simple mesure élimine parfois trois suspects sur quatre, sans loupe ni laboratoire.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Bourg-la-Reine : cinq lieux, cinq hypothèses à mettre à l’épreuve',
    intro: 'Les Blagis, Mirebeau, la Faïencerie, le Clos Saint-Cyr, le Petit-Chambord : la ville est riche en lieux-dits. Selon Wikipédia, les pavillons occupent surtout le sud et l’est, les immeubles le centre, les abords de l’ancienne nationale 20 et le nord-ouest. Les cinq images suivantes servent d’exercice de déduction ; aucune ne désigne un lieu où des fourmis nous auraient été signalées.',
    zones: [
      {
        nom: 'Une villa à pans de bois rouges',
        texte: 'Une charpente apparente peinte en rouge, des volets assortis, un toit de tuiles et une lucarne pointue : impossible de passer devant sans lever les yeux. **Hypothèse** : dans une maison où le bois est si présent, la fourmi charpentière fait un suspect idéal. **À vérifier** : cette espèce recherche un bois humide ou abîmé, pas simplement un bois. Il faut donc une fuite, une peinture ouverte ou un pied de poteau mouillé, et de la sciure en dessous. Sans ces pièces au dossier, on la relâche.',
        photo: photoVille('bourg-la-reine', 'pavillon-colombages.jpg', 'Villa à pans de bois rouges et toit de tuiles derrière un portail rouge à Bourg-la-Reine', 'Une **villa à pans de bois** : toutes ces poutres font penser à la charpentière, mais seule la sciure permet de l’accuser.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bourg_La_Reine_House_4.jpg'),
      },
      {
        nom: 'La rue piétonne, entre gare et mairie',
        texte: 'Une chaussée de petits pavés, des stores rouges, des bacs d’arbustes autour d’une terrasse de café : la rue René-Roeckel relie la gare à l’hôtel de ville. **Hypothèse** : une file dans une boutique viendrait des pavés. **À vérifier** : la suivre jusqu’au bout. Si elle s’arrête au seuil, l’explication tient. Si elle repart vers la réserve ou grimpe le long d’une canalisation, il faut chercher dans l’immeuble. Un commerçant pressé conclut trop tôt ; dix minutes avant l’ouverture suffisent à trancher.',
        photo: photoVille('bourg-la-reine', 'rue-pietonne.jpg', 'La rue piétonne commerçante du centre de Bourg-la-Reine, pavée, avec stores rouges et terrasse de café', 'La **rue piétonne** : les pavés font un coupable commode. Suivez la file avant de les accuser.', 'Henrysalome', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bourg-la-Reine_(la_rue_pi%C3%A9tonne).JPG'),
      },
      {
        nom: 'Le village artisanal',
        texte: 'Un long bâtiment de pierre blonde, des arcs de brique, des fenêtres grillagées de vert et l’enseigne peinte au pignon. **Hypothèse** : dans un atelier, ce sont les matériaux livrés qui ont apporté les fourmis. **À vérifier** : quand la première a-t-elle été vue, et qu’est-il arrivé ce jour-là ? Une palette, un sac, un lot de bois stocké à même le sol ? La chronologie répond parfois plus vite que l’inspection. À défaut, on revient aux classiques : le bas de porte et le coin où l’on déjeune.',
        photo: photoVille('bourg-la-reine', 'village-artisanal.jpg', 'Bâtiment en pierre et brique du village artisanal de Bourg-la-Reine', 'Le **village artisanal** : dans un atelier, la date d’une livraison peut être un meilleur témoin que le sol.', 'AntonyB', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bourg-la-Reine_(le_village_artisanal)_2.JPG'),
      },
      {
        nom: 'Le Clos Saint-Jacques, dalles et arceaux',
        texte: 'Des dalles régulières, un treillage vert, des arceaux couverts de feuillage, quelques marches de béton et, au fond, un immeuble clair. **Hypothèse** : dans un jardin de résidence, les fourmis du rez-de-chaussée viennent du massif. **À vérifier** : passez du côté extérieur de la porte-fenêtre. Une circulation dans les deux sens au ras du mur confirme. Rien dehors, tout dedans ? La théorie du massif s’effondre, et l’on regarde du côté des plinthes et des gaines.',
        photo: photoVille('bourg-la-reine', 'clos-saint-jacques.jpg', 'Allée dallée du Clos Saint-Jacques à Bourg-la-Reine, treillage vert, haies et arceaux végétalisés', 'Le **Clos Saint-Jacques** : au rez-de-chaussée, comparer les deux côtés de la vitre confirme ou élimine la piste du jardin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Clos_Saint_Jacques_-_Bourg-la-Reine_(FR92)_-_2023-08-05_-_3.jpg'),
      },
      {
        nom: 'La résidence courbe du square William-Wilberforce',
        texte: 'La façade grise s’incurve le long de la pelouse, rythmée par des dizaines de fenêtres identiques. **Hypothèse** : un seul logement est touché, puisqu’un seul locataire s’est plaint. **À vérifier** : le silence n’est pas une preuve. Certains n’ont rien vu, d’autres ont vaporisé sans en parler. Une question posée aux voisins du dessus, du dessous et des côtés vaut une journée de recherche. Si l’insecte est minuscule et jaune pâle, cette vérification passe avant tout le reste.',
        photo: photoVille('bourg-la-reine', 'square-wilberforce.jpg', 'Résidence courbe à volets roulants et pelouse du square William-Wilberforce à Bourg-la-Reine', 'Le **square William-Wilberforce** : dans une résidence, une seule plainte ne prouve pas qu’un seul logement est concerné.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_William_Wilberforce_-_Bourg-la-Reine_(FR92)_-_2023-08-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Bourg-la-Reine : quatre suspectes, leurs signes et leurs alibis',
    intro: 'À chaque suspecte son signalement, l’indice qui la confond et l’alibi qui l’innocente. Procédez par élimination : la mesure d’abord, la couleur ensuite, l’endroit pour finir. Si deux noms restent en lice, la photo tranchera.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Signalement** : 3 à 5 mm, brun-noir. **Indice** : une colonne qui relie l’extérieur à une source de nourriture. **Alibi** : si la file reste au cœur du bâtiment, loin de toute façade, il faut envisager une autre coupable. Sa colonie compte entre 5 000 et 15 000 individus selon la saison ; capturer dix ouvrières ne résout donc aucune affaire.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : la suspecte habituelle des cuisines réginaburgiennes, à confirmer en suivant sa file.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Signalement** : 1,5 à 2,5 mm, jaune pâle. **Indice** : une présence toute l’année dans un bâtiment chauffé, immeuble, résidence ou hôpital, avec plusieurs logements concernés. **Alibi** : elle n’a rien à faire au milieu d’une pelouse. Si vous l’avez vue dehors, c’en est une autre. La pulvériser éliminerait des témoins sans toucher la colonie.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble de Bourg-la-Reine, ses traces peuvent mener à plusieurs portes.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Signalement** : 7 à 15 mm, reine d’environ 19 mm. **Indice** : une sciure fraîche au pied d’un bois humide ou abîmé. **Alibi** : un bois parfaitement sec et sain, sans la moindre poudre, plaide pour elle. Son essaimage a surtout lieu entre mai et juin, parfois jusqu’en août : de grandes fourmis ailées à cette période étoffent le dossier.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : pas d’accusation sans sciure, même dans une villa à pans de bois.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Signalement** : petite, brun foncé. **Indice** : de menus tas de sable entre des dalles ou des pavés, une activité au ras de la pelouse. **Alibi** : elle travaille dehors et s’y trouve bien. On ne l’inculpe que prise sur le fait, à l’intérieur du seuil, avec un joint défectueux pour complice.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : ses petits tas de sable entre les dalles d’une résidence ne constituent pas un délit.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Bourg-la-Reine : mener l’enquête chez soi, de la fausse piste à la preuve',
    paras: [
      '**La fausse piste de la rivière.** On entend dire que la Bièvre traverse Bourg-la-Reine. Idée reçue, corrige Wikipédia : elle ne fait que longer la commune, sans y pénétrer, et c’est l’ancien ru des Blagis, aujourd’hui canalisé, qui passe sous la ville. Chez vous aussi, l’explication que tout le monde répète mérite un contrôle. « C’est à cause du voisin », « c’est le composteur », « c’est l’arbre » : autant commencer par ce que l’on peut constater en suivant dix ouvrières.',
      '**Le relevé des faits.** Prenez une feuille. Trois colonnes : le lieu, l’heure, ce que faisaient les fourmis. Au bout de trois observations, un dessin apparaît. L’université du Kentucky conseille de remonter la piste des ouvrières jusqu’à leur entrée ; faites-le sans rien écraser, car une file dispersée ne raconte plus rien. Marquez l’endroit où elles disparaissent d’un trait de crayon effaçable. Vous venez de réduire la recherche à quelques centimètres.',
      '**L’expérience qui tranche.** Une bonne vérification ne change qu’une chose à la fois. Vous soupçonnez les croquettes ? Enfermez-les deux jours, sans toucher au reste. Vous soupçonnez un cadre de fenêtre ? Posez dessous une feuille blanche et regardez si de la sciure s’y dépose. En changeant tout le même soir, aliments, produit, meubles, vous obtiendrez peut-être une accalmie, mais vous ne saurez pas à quoi l’attribuer, ni quoi refaire si la file revient.',
      '**La preuve par l’eau.** L’ancienne église de Bourg-la-Reine a fini en ruine à cause des remontées d’eau du ru voisin, relate encore Wikipédia. L’humidité agit sans bruit. Dans une maison, un bas de mur taché, un plancher souple ou une odeur de moisi orientent vers la charpentière, à condition que du bois soit touché. À l’inverse, une boiserie saine permet de fermer ce chapitre. Pour l’histoire complète d’une colonie et de sa reine, ouvrez [notre dossier sur la vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Bourg-la-Reine (92340) : du premier témoignage à l’affaire classée',
    etapes: [
      { t: 'Le témoignage', x: 'Au téléphone ou sur WhatsApp, vous racontez : où, depuis quand, combien, et ce que vous soupçonnez. Une photo sert de première pièce. Le devis est gratuit. Il commence à **120 € TTC** pour un appartement ; maison, jardin et locaux professionnels sont chiffrés au cas par cas ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'La reconstitution', x: 'Le technicien reprend la scène depuis le début, sans tenir votre hypothèse pour acquise. Il identifie l’espèce, suit la file jusqu’à son entrée, regarde de l’autre côté du mur si c’est possible, examine les bois et les tuyaux. À la fin, une explication doit rendre compte de tous les indices.' },
      { t: 'La reine, par ses propres ouvrières', x: 'Un **gel appât professionnel** adapté à l’espèce est posé près de la piste. Les ouvrières l’emportent et le distribuent dans le nid, y compris à la reine, que personne n’a besoin de voir. Quand le nid est accessible, dehors ou dans une boiserie, il reçoit un traitement ciblé. Le **Certibiocide** encadre ce travail.' },
      { t: 'Le contrôle, puis la clôture', x: 'En général, la file diminue sous **48 h** ; la colonie peut demander plusieurs semaines. Un contrôle confirme ou non l’hypothèse de départ, et un second passage a lieu si besoin. Les entrées sont colmatées. Une attestation vous revient, avec une garantie d’**un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Bourg-la-Reine (92340) : cinq affaires types et leur dénouement',
    cas: [
      { t: 'L’affaire de la jardinière innocente', x: 'Cas type : une habitante vide trois bacs de fleurs, persuadée d’y trouver le nid. Rien. La file longeait en fait le tuyau du radiateur, un mètre plus bas. L’exterminateur pose le gel à cet endroit, et les géraniums retrouvent leur balcon.' },
      { t: 'L’affaire du sucrier déplacé', x: 'Cas type : les fourmis changent de placard dès que l’on change le sucre de place. Tout converge vers la fenêtre de la cuisine, dont le joint inférieur bâille. Appât d’abord, joint neuf quand le passage s’est tari.' },
      { t: 'L’affaire des deux plaintes', x: 'Cas type : dans une résidence, une locataire du premier étage et un retraité du quatrième parlent de poussières jaunes qui marchent. Deux dossiers ? Un seul, sans doute : la fourmi pharaon. Le syndic fait interroger les étages intermédiaires avant que le traitement soit organisé.' },
      { t: 'L’affaire de la feuille blanche', x: 'Cas type : une maison à colombages, une poudre dont on discute l’origine. Plâtre ou bois ? Une feuille posée au sol recueille en trois jours des copeaux fins et un débris d’insecte. La charpentière est confondue, les galeries sont traitées, un menuisier prend la suite.' },
      { t: 'L’affaire classée sans suite', x: 'Cas type : des fourmis sur la terrasse pavée d’un pavillon, un dimanche de barbecue. Aucune ne franchit la porte. La nappe est secouée, la grille du barbecue nettoyée, et aucun technicien ne se déplace, parce que rien ne le justifie.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Bourg-la-Reine : ce que l’enquête change au partage de la facture',
    paras: [
      'Le payeur dépend de l’origine, et l’origine se démontre. Un logement loué doit être décent, dit l’article 6 de la loi du 6 juillet 1989, et cette décence suppose l’absence de nuisibles d’après service-public.fr. Si les indices mènent à un défaut du bâtiment, fenêtre qui ferme mal, bois pourri, gaine ouverte, le locataire a de solides arguments pour se tourner vers le bailleur. S’ils mènent à un paquet de biscuits oublié, l’argument s’affaiblit.',
      'D’où l’intérêt d’un petit dossier. Datez les photos, gardez les messages échangés, notez les réponses des voisins. Écrivez au propriétaire avant de commander quoi que ce soit, en décrivant ce que vous avez constaté et non ce que vous supposez. Les **4 080 ménages** locataires de la ville, selon l’Insee, peuvent aussi consulter l’**ADIL** sans frais. Si chacun campe sur sa version, un conciliateur de justice aide à en sortir.',
      'En copropriété, la question se résume ainsi : le nid est-il chez quelqu’un ou chez tout le monde ? Hall, gaine, cave commune et façade concernent le syndic, et la désinsectisation des parties communes peut entrer dans les charges récupérables. Le reste relève de chaque lot. Quand la réponse n’est pas évidente, un constat écrit de l’espèce et du point d’entrée évite de longs débats. Voir aussi [qui paie le traitement des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Par quoi commencer quand on découvre des fourmis à Bourg-la-Reine ?', a: 'Par regarder, une dizaine de minutes, sans rien écraser. Notez la taille, la couleur et l’endroit où la file disparaît. Ces trois éléments suffisent en général à formuler une première hypothèse, que nous confirmons ensuite sur photo.' },
    { q: 'Combien coûte un traitement des fourmis à Bourg-la-Reine ?', a: 'Le devis sur photo est gratuit. Pour un appartement, le traitement est proposé à partir de **120 € TTC**. Une maison, un jardin ou un local d’activité reçoivent un chiffrage établi d’après les indices que vous nous transmettez.' },
    { q: 'La Bièvre explique-t-elle la présence de fourmis dans ma maison ?', a: 'Non, et d’ailleurs elle ne traverse pas la commune : elle la longe. Ce qui peut intéresser une fourmi charpentière, c’est un bois mouillé chez vous. Vérifiez une gouttière, un appui de fenêtre ou un bas de porte avant de soupçonner un cours d’eau.' },
    { q: 'Ma maison est à colombages : suis-je forcément visé par la charpentière ?', a: 'Non. Un pan de bois sec et entretenu ne lui convient pas, elle cherche une matière humide ou abîmée. Inspectez le bas des poteaux et les assemblages exposés à la pluie. Une feuille blanche posée dessous révélera, ou non, une chute de sciure.' },
    { q: 'J’habite au-dessus d’un commerce de la rue piétonne : le coupable est-il en bas ?', a: 'Peut-être, mais rien ne le prouve d’avance. Demandez au commerçant s’il a vu des ouvrières, puis cherchez si votre file monte par une canalisation ou entre par la fenêtre. Prévenez le syndic si les deux locaux sont concernés, sans désigner personne.' },
    { q: 'Mon immeuble longe la RD 920 : peut-on y avoir des fourmis malgré le bitume ?', a: 'Oui. Une fourmi noire se contente du pied d’un arbre, d’un bac ou d’une cour, et la fourmi pharaon vit à l’intérieur des immeubles chauffés. La circulation du boulevard n’entre pas en ligne de compte, l’état des accès et des gaines, si.' },
    { q: 'Dans mon pavillon du Petit-Chambord, comment savoir si le nid est dehors ?', a: 'Suivez la file dans les deux sens, puis sortez voir l’autre face du mur. Des ouvrières au même niveau, à l’extérieur, plaident pour le jardin. Si vous ne trouvez rien dehors après deux essais, dites-le au technicien : ce résultat négatif compte aussi.' },
    { q: 'Que faut-il conserver comme preuve pour le bailleur ?', a: 'Des photos datées, un ou deux insectes dans un petit pot, et une copie de vos messages. Ajoutez une vue du défaut soupçonné : joint ouvert, bois gonflé, trou autour d’un tuyau. Notre attestation complète ensuite l’ensemble en indiquant l’intervention effectuée.' },
    { q: 'Puis-je me tromper d’insecte et poursuivre une fausse fourmi ?', a: 'Oui, cela arrive avec de petits insectes sombres ou des ailés. Avant d’acheter un produit, comparez votre photo aux portraits de notre page [les fourmis d’Île-de-France](/fourmis). Si rien ne correspond, l’outil [identifier un nuisible](/identifier-nuisible) élargit la recherche.' },
    { q: 'Pourquoi chercher la reine si le gel la trouve tout seul ?', a: 'Nous ne cherchons pas à la voir. Nous cherchons son espèce et le chemin qui mène à elle, pour choisir l’appât et le poser au bon endroit. Le reste du trajet revient aux ouvrières. Une reine peut être hors de vue et néanmoins atteinte.' },
    { q: 'Que devient le traitement si votre première hypothèse est fausse ?', a: 'Nous révisons l’hypothèse et adaptons le traitement. Un appât ignoré, une file qui ressort ailleurs ou une espèce différente sont des informations, pas des échecs. Le contrôle sert à cela, et un second passage est prévu si besoin. Dites-nous ce que vous observez, même si cela contredit ce qui avait été annoncé.' },
    { q: 'La bombe insecticide peut-elle aider à trouver le nid ?', a: 'Non, elle efface plutôt les traces. L’université de Californie précise que les pulvérisations tuent les ouvrières visibles sans atteindre la colonie. Vous perdez alors la file, donc le meilleur guide vers l’entrée, et l’appât posé au même endroit risque d’être boudé.' },
    { q: 'Un fumigène est-il un bon traitement quand on ne trouve rien ?', a: 'Non. D’après l’université du Kentucky, ces diffuseurs automatiques n’atteignent pas les insectes cachés. Ne rien trouver est au contraire une raison de chercher autrement : à une autre heure, de l’autre côté de la paroi, ou chez le voisin.' },
    { q: 'Combien de temps dure l’enquête une fois le technicien sur place ?', a: 'Cela varie selon le logement et la netteté de la piste. Une file bien visible dans une petite cuisine se lit vite ; une maison avec jardin demande davantage de recherches. Vos notes et votre repère au crayon raccourcissent réellement ce moment.' },
    { q: 'Des fourmis ailées sont apparues d’un coup : que faut-il en déduire ?', a: 'Tout dépend de l’endroit d’où elles viennent. Sorties d’une plinthe ou d’un plancher, elles indiquent une colonie dans le bâtiment. Entrées par une fenêtre ouverte, elles ne prouvent presque rien. Notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) détaille les deux scénarios.' },
    { q: 'Où place-t-on l’appât si un jeune enfant ou un chien circule ?', a: 'Dans des fentes et des recoins qu’ils n’atteignent pas, toujours en très petite quantité. Signalez leur présence dès la prise de contact. Le technicien vous montre chaque point, et vous laissez ces endroits tranquilles pendant que les ouvrières font leur travail.' },
    { q: 'Quand peut-on dire que l’affaire est résolue ?', a: 'Quand la piste est restée vide plusieurs semaines, nourriture rangée ou non. Avec un appât, l’université de Californie observe nettement moins de fourmis en cinq à dix jours, mais la colonie entière peut demander davantage. Deux jours de calme ne sont qu’un indice favorable.' },
    { q: 'Une urgence fourmis un samedi soir à Bourg-la-Reine : répondez-vous ?', a: 'Oui, au **07 68 07 72 19**, soirées et week-ends inclus. Allez à l’essentiel : la pièce, l’insecte, ce qui vous alarme. Nous décidons ensemble de la suite. Si vous avez le temps de prendre une seule photo, choisissez l’endroit d’où sortent les fourmis.' },
    { q: 'Quelles communes voisines font partie de votre secteur ?', a: 'Toutes celles qui entourent la ville. [Sceaux](/fourmis/sceaux) et [Fontenay-aux-Roses](/fourmis/fontenay-aux-roses) à l’ouest, [Bagneux](/fourmis/bagneux) et [Cachan](/fourmis/cachan) au nord, [L’Haÿ-les-Roses](/fourmis/l-hay-les-roses) à l’est et [Antony](/fourmis/antony) au sud.' },
    { q: 'La garantie d’un an fonctionne-t-elle si une autre espèce apparaît ?', a: 'Elle porte sur les zones traitées et les fourmis qui y ont été traitées. Une espèce différente, ailleurs dans le logement, ouvre un nouveau dossier que nous examinons sur photo. En cas de doute, écrivez-nous : l’identification dira s’il s’agit d’une récidive ou d’une inconnue.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_BLR,
    WIKI_BLR,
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
      titre: 'Se débarrasser des fourmis à Bourg-la-Reine (92340) : l’enquête résumée en 7 points',
      points: [
        '**Le mobile** : manger, s’abriter ou rester au chaud.',
        '**Le signalement** : une taille et une couleur, qui désignent l’une des quatre espèces.',
        '**La piste** : à suivre jusqu’au trou, sans l’effacer.',
        '**La fausse piste** : le premier endroit soupçonné n’est pas toujours le bon.',
        '**La cible** : la reine, atteinte par un gel que transportent les ouvrières.',
        '**Le coût** : dès 120 € TTC en appartement, devis gratuit ailleurs ([tarifs](/tarifs/fourmis)).',
        '**Le verdict** : contrôle, second passage si besoin, garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Une enquête honnête cite ses sources. L’histoire et les logements de Bourg-la-Reine proviennent de Wikipédia, de l’Insee et de geo.api.gouv.fr ; la biologie des fourmis, d’universités et de pages encyclopédiques. La liste figure au bas de cette page, chacun peut vérifier.',
    interventionNote: 'Vous souhaitez d’abord mener vos propres recherches autour de l’évier ? L’article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous servira de carnet. Et pour savoir comment nous prenons le relais, voyez la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Bourg-la-Reine : à chaque conclusion sa méthode',
      intro: 'Le traitement découle de l’enquête, jamais l’inverse. Voici cinq conclusions possibles et la réponse qui va avec chacune.',
      items: [
        { t: '« Elles viennent de dehors »', x: 'Gel adapté près de l’entrée, traitement du nid si une dalle ou un muret le laisse atteindre, puis calfeutrage. Le jardin, lui, n’est pas traité en entier.' },
        { t: '« Elles vivent dans l’immeuble »', x: 'Appât accepté par l’espèce, dans tous les logements concernés, en lien avec le syndic ou le bailleur. L’élimination de la colonie dépend de cette coordination.' },
        { t: '« Elles creusent le bois »', x: 'Traitement des galeries, recherche de l’humidité, puis remplacement des pièces trop atteintes par un professionnel du bois.' },
        { t: '« Elles ne font que passer »', x: 'Rangement, nettoyage, observation. Aucun produit : une visite unique ne fait pas une infestation, et l’on garde la photo au cas où.' },
        { t: '« Nous ne savons pas encore »', x: 'La réponse la moins spectaculaire et parfois la plus utile. On complète les indices avant de poser quoi que ce soit, plutôt que de traiter à l’aveugle.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir une société de désinsectisation à Bourg-la-Reine : six preuves à demander',
      items: [
        { t: 'Un nom d’espèce', x: 'Demandez de quelle fourmi il s’agit. Une réponse précise précède tout bon traitement.' },
        { t: 'Un certificat', x: 'Nos techniciens sont titulaires du Certibiocide, requis pour les produits professionnels.' },
        { t: 'Un devis', x: 'Gratuit, établi sur photo, avant le déplacement.' },
        { t: 'Une explication', x: 'Pourquoi ici, pourquoi ce gel, pourquoi ce passage : vous devez pouvoir suivre le raisonnement.' },
        { t: 'Une trace écrite', x: 'L’attestation d’intervention se garde avec les papiers du logement et se transmet au bailleur ou au syndic.' },
        { t: 'Une porte ouverte', x: 'Sept jours sur sept, y compris le soir, avec un véhicule banalisé si vous le demandez.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Bourg-la-Reine : préserver la scène',
      faire: [
        'Tracer **un plan rapide** de la pièce et du trajet.',
        'Capturer **deux ouvrières** dans un petit pot fermé.',
        'Poser **une feuille blanche** sous la boiserie suspecte.',
        'Demander **aux voisins** ce qu’ils ont remarqué.',
        'Enfermer **les aliments ouverts**, un par un, en notant l’effet.',
      ],
      eviter: [
        'Balayer **la file** juste avant la visite.',
        'Vaporiser **« pour voir »** où elles se réfugient.',
        'Accuser **un voisin** sans avoir identifié l’espèce.',
        'Reboucher **le trou** qui nous servirait de point de départ.',
        'Changer **trois choses à la fois** dans la cuisine.',
      ],
      note: 'Même une enquête inachevée nous aide. « J’ai regardé derrière le réfrigérateur, il n’y a rien » est une phrase précieuse : elle nous évite de refaire votre travail et nous envoie directement vers l’hypothèse suivante.',
    },
    tarifsIntro: 'Le tarif du traitement dépend de ce que l’on découvre : l’espèce, le nombre de pièces, un nid accessible ou une boiserie atteinte. Pour un appartement réginaburgien, il débute à 120 € TTC. Pour une maison ou un commerce, envoyez vos photos et recevez un devis gratuit.',
    garantie: {
      titre: 'Récidive à Bourg-la-Reine : la garantie d’un an rouvre le dossier',
      paras: [
        'Si des fourmis reparaissent dans une zone traitée pendant l’année qui suit, le dossier est rouvert. Nous comparons les nouvelles photos aux premières. Même espèce, même entrée ? La colonie n’était sans doute pas éteinte, et l’on complète le traitement. Même espèce, autre entrée ? Un nouveau passage s’est ouvert, et on le cherche.',
        'Pour que la comparaison ait un sens, conservez votre plan, vos images et l’attestation dans la même pochette. Évitez de pulvériser un produit sur les points d’appât : ce serait détruire une pièce à conviction, et compliquer la réponse à une question toute simple, celle de savoir s’il s’agit des mêmes.',
      ],
    },
    pros: {
      titre: 'Commerces, artisans, hôtel et résidences de Bourg-la-Reine : l’enquête sans bloquer l’activité',
      intro: 'Dans un lieu ouvert au public, les témoins ne manquent pas, mais leurs récits se perdent. Un cahier, un responsable et une consigne commune font gagner des jours.',
      items: [
        { t: 'Métiers de bouche', x: 'Observation avant l’ouverture ou après la fermeture, appât éloigné des denrées, attestation à présenter dans le cadre du règlement (CE) 852/2004.' },
        { t: 'Ateliers et artisans', x: 'Nous relevons les dates de livraison, le bois stocké au sol, le coin repas. Un déplacement de palettes suffit quelquefois à supprimer l’abri.' },
        { t: 'Hôtel', x: 'L’Insee en compte un, avec 44 chambres. On note le numéro, on visite les chambres voisines, et l’on évite de changer le client de chambre avant d’avoir pris une photo.' },
        { t: 'Syndics et bailleurs', x: 'Un plan des étages, une croix par signalement : le nid se dessine. Les logements marqués et les parties communes sont ensuite traités dans une même campagne.' },
      ],
    },
    prevention: {
      titre: 'Fourmis à Bourg-la-Reine : supprimer le mobile et les complices',
      items: [
        { t: 'Le mobile : la nourriture', x: 'Un plan de travail essuyé le soir et des bocaux fermés ôtent leur raison de venir à la fourmi noire comme aux autres.' },
        { t: 'Le premier complice : la fente', x: 'Seuils, fenêtres, tuyaux et câbles se calfeutrent. L’université du Kentucky en fait un point de base.' },
        { t: 'Le deuxième complice : la plante', x: 'Une branche contre un volet, un paillis contre un mur : écartez-les, conseille l’université de Californie.' },
        { t: 'Le troisième complice : l’eau', x: 'Un bois qui sèche après chaque pluie reste sain. Celui qui ne sèche jamais finit par recevoir de la visite.' },
        { t: 'Le veilleur : vous', x: 'Une ronde au printemps, dix minutes, aux endroits notés la dernière fois. C’est là que les nouvelles apparitions se repèrent le plus vite.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Bourg-la-Reine (92340) : quand il faut agir avant d’avoir tout compris',
      paras: [
        'Un commerce alimentaire envahi un samedi matin, des ailés sortis du parquet d’une chambre, un poteau de bois qui s’enfonce sous le doigt : ces **urgences** ne laissent pas le temps d’une longue enquête. Appelez le **07 68 07 72 19**, sept jours sur sept. Nous commençons par contenir, l’explication viendra en chemin.',
        'Pendant l’appel, éloignez les enfants et les aliments, fermez la pièce et gardez un spécimen. Si le bois touché soutient quelque chose, ne restez pas dessous et prévenez aussi un charpentier. Votre **exterminateur** s’occupe de la colonie ; la solidité de l’ouvrage demande un autre regard.',
      ],
    },
    mairieNote: 'La mairie de Bourg-la-Reine n’est pas le premier interlocuteur pour des fourmis à domicile : le propriétaire, le syndic ou le bailleur passent avant. Elle peut toutefois vous orienter si le logement se dégrade et que vos courriers, preuves à l’appui, restent sans réponse.',
  },
}

export default fiche
