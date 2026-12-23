import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Pontault-Combault, refonte du 23/12/2026. Fil de la page : l’âge de la maison (village, lotissement de 1904, réseaux posés
// dans les années 1950, zones pavillonnaires, résidences récentes) indique où chercher le trou. Faits : infos.py (Insee 77373 :
// 39 096 habitants, 13,57 km²), tableaux Insee RP 2023 (3 325 logements en 1968, 16 425 en 2023, 48,1 % de maisons, périodes
// d’achèvement, statut d’occupation, 31,0 % de cinq pièces ou plus, 3 hôtels et 266 chambres) et dossier derat-blocs (article
// Wikipédia : fusion de 1839, lotissements de 1904 à 1910, viabilisation des années 1950, occupation des sols 2018, Morbras, forêt
// Notre-Dame et bois Saint-Martin, étymologie de Berchères, zone de Pontillault, gare du RER E).
// Limitrophes avec page souris : La Queue-en-Brie et Le Plessis-Trévise (articles de ces deux communes).
// Écartés : noms du promoteur, du bailleur et des propriétaires de châteaux, cités de l’après-guerre citées nommément, superficie des
// deux zones pavillonnaires (absente), écoles portant un nom de personne, établissement de santé, fréquentation de la fête annuelle.
const GEO = geo('77373', 'Pontault-Combault')
const WIKI_VILLE = wiki('Pontault-Combault', 'fusion des deux villages, lotissements, viabilisation, quartiers, occupation des sols, cours d’eau, forêt, gare, zones d’activités')
const INSEE_PON = { label: 'Insee, dossier complet, Pontault-Combault (77373) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77373' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'De quand date votre maison ? À Pontault-Combault, c’est la première question que nous posons quand on nous parle de souris. Un pavillon des années 1930, une maison de 1985 et une résidence de 2015 n’ont pas les mêmes points faibles. L’âge du bâtiment nous dit où regarder, les crottes confirment, les pièges font le reste.',
  societe: {
    titre: 'Société de dératisation à Pontault-Combault (77340) : l’âge de la maison guide la recherche',
    paras: [
      'Peu de villes ont changé aussi vite. L’Insee comptait **3 325 logements** en 1968 ; il en recense **16 425** en 2023, pour **39 096 habitants**. Autrement dit, le parc a été multiplié par cinq en cinquante-cinq ans. Une construction de cette génération n’a pas de murs en moellons troués par le temps. Ses faiblesses sont ailleurs : au bas de la porte de garage, autour des réseaux, sous les tuiles de rive, à la jonction de la véranda.',
      'Maisons et appartements se partagent aujourd’hui la commune presque à égalité : **7 905 maisons**, soit 48,1 %, et **8 450 appartements**, 51,4 %. Notre **société de dératisation** prépare donc deux types de visites. Dans un pavillon, on suit un seul propriétaire du sol au toit. Dans une résidence, on compose avec un syndic, des étages et un parking. L’objectif du traitement est le même : capturer, comprendre l’accès, le condamner.',
      'Le technicien vient de Saint-Maurice, certificat **Certibiocide** en poche, du lundi au dimanche et en soirée si nécessaire. Vous avez trouvé des galeries sous une dalle ou au bord du ru ? C’est l’affaire de notre page [rats à Pontault-Combault](/deratisation/pontault-combault). Le chien se gratte depuis que vous avez vu le rongeur ? Consultez aussi [puces à Pontault-Combault](/puces/pontault-combault).',
    ],
  },
  chiffres: [
    { valeur: '41,5 %', texte: 'des résidences principales de Pontault-Combault ont été achevées entre 1971 et 1990 (Insee, 2023). C’est l’âge où un joint de porte, une grille en plastique ou un mastic de façade arrive en fin de vie.', source: INSEE_PON },
    { valeur: '31,0 %', texte: 'des résidences principales ont cinq pièces ou plus (Insee, 2023). Plus il y a de recoins, plus il faut de méthode : le nombre de pièces ne dit rien de la présence de souris, mais il change la durée de la visite.', source: INSEE_PON },
    { valeur: '3 mètres', texte: 'c’est l’écart maximal conseillé entre deux pièges par l’université de Californie. Le long d’un garage double, il en faut donc plusieurs, et non un seul au milieu.', source: UC_IPM_SOURIS },
    { valeur: '2 à 3 ans', texte: 'l’espérance de vie d’une souris bien à l’abri, contre moins d’une année dehors, d’après Wikipédia. Une maison chauffée est pour elle une excellente affaire.', source: WIKI_HOUSE_MOUSE },
  ],
  quartiers: {
    titre: 'Souris à Pontault-Combault : du village de 1839 au pavillon récent, cinq époques à inspecter',
    intro: 'Pontault et Combault étaient deux villages, réunis en **1839** (Wikipédia). Le reste est venu par vagues : lotissements, réseaux, grandes opérations de maisons, puis résidences. Repérez la vôtre, vous saurez déjà par où commencer.',
    zones: [
      {
        nom: 'Avant les lotissements : le bourg et l’église Saint-Denis',
        texte: 'Autour de l’**église Saint-Denis**, une maison blanche s’appuie presque contre le chevet. Le bâti ancien est rare ici : **135** résidences principales seulement datent d’avant 1919 (Insee, 2023). Dans une construction de cet âge, les points à sonder sont le seuil usé, le soupirail, le plancher sur cave et la jonction avec le bâtiment voisin. Un enduit refait à neuf peut cacher un vieux trou : tapotez le bas du mur, un son creux mérite que l’on s’arrête.',
        photo: photoVille('pontault-combault', 'saint-denis-chevet.jpg', 'Le chevet de l’église Saint-Denis de Pontault-Combault et une maison accolée', 'Le chevet de l’**église Saint-Denis** et sa maison voisine : quand deux bâtiments se frôlent, l’espace qui les sépare doit être propre et fermé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Denis_-_Pontault-Combault_%28FR77%29_-_2023-09-30_-_7.jpg'),
      },
      {
        nom: '1904 : les premiers terrains vendus face à la gare',
        texte: 'Le quartier de la **gare** doit son existence à une vente de terrains en **1904** ; le Val du Muguet a suivi, avec ses premières parcelles cédées à partir de 1910 (Wikipédia). Les maisons de cette période ont pu être agrandies au fil des héritages : une cuisine à l’arrière, une salle de bains dans l’ancien cellier, un étage. À chaque ajout, un joint entre deux dalles. C’est ce raccord que nous suivons du doigt, de la cave jusqu’à la toiture de l’extension.',
        photo: photoVille('pontault-combault', 'gare.jpg', 'Le bâtiment voyageurs de la gare d’Émerainville-Pontault-Combault', 'La **gare d’Émerainville-Pontault-Combault**, sur le RER E : c’est face à elle que les premiers lots ont été vendus au début du XXe siècle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_%C3%89merainville_Pontault_Combault_-_Pontault-Combault_(FR77)_-_2025-04-10_-_1.jpg'),
      },
      {
        nom: 'Les années 1950 : l’eau, l’égout et le courant arrivent après la maison',
        texte: 'Voilà un détail précieux. Entre les deux guerres, des quartiers entiers ont été bâtis sans eau, sans égout ni électricité ; une vraie viabilisation n’est venue en général que dans les **années 1950** (Wikipédia). Dans un pavillon de cette histoire, les réseaux ont donc percé des murs qui existaient déjà. Cherchez ces entrées tardives : fourreau sous la fenêtre de cuisine, tuyau traversant la fondation, compteur posé en applique. Un trou fait au burin est rarement rond.',
        photo: photoVille('pontault-combault', 'trottoir-platanes.jpg', 'Trottoir et voie cyclable sous une rangée de platanes, le long d’une haie qui déborde d’une clôture, à Pontault-Combault', 'Rue des Tilleuls, **haies et clôtures** à la file : sous le trottoir passent les réseaux qui, chez vous, traversent forcément un mur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Cyclable_Rue_Tilleuls_-_Pontault-Combault_(FR77)_-_2025-07-28_-_2.jpg'),
      },
      {
        nom: 'De 1971 à 2005 : les grandes opérations de maisons',
        texte: 'Deux résidences principales sur trois, **66,5 %**, ont été terminées entre 1971 et 2005 (Insee, 2023), et Wikipédia attribue l’envolée de la population à deux vastes zones pavillonnaires. L’avantage d’une maison de série : son plan se répète. Si la souris est entrée chez vous par la sortie du sèche-linge, votre voisin au plan identique devrait vérifier la sienne. Échangez vos trouvailles entre riverains, vous ferez gagner une heure à tout le monde.',
        photo: photoVille('pontault-combault', 'vue-aerienne.jpg', 'Vue aérienne de Pontault-Combault en 2024', '**Pontault-Combault vue du ciel** en 2024 : des maisons proches les unes des autres, où un point faible peut se retrouver d’un pavillon à l’autre.', 'Matgrt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_Pontault-Combault_(2024).jpg'),
      },
      {
        nom: 'Hors du temps : la dernière rangée avant les champs ou le bois',
        texte: 'Un quart du territoire est en forêt, **25,4 %**, et les terres arables en couvrent **10,9 %** (occupation des sols de 2018, citée par Wikipédia) : une part de la forêt Notre-Dame au sud, un bout du bois Saint-Martin au nord-ouest. Quelle que soit son année, une maison de bordure a un jardin qui se prolonge en face. Le mulot peut s’y inviter à côté de la souris. Contrôlez l’abri de jardin et le garage avant les récoltes, et laissez une bande dégagée au pied de la façade.',
        photo: photoVille('pontault-combault', 'champs.jpg', 'Un chemin entre une haie et un champ moissonné à Pontault-Combault', 'Un **champ moissonné** et sa haie : après la coupe, les petits rongeurs perdent leur abri, c’est le bon moment pour vérifier le bas des portes.', 'Romain.D.C', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Panorama_des_champs_-_panoramio.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris dans un pavillon de Pontault-Combault : quatre indices, du garage à l’étage',
    intro: 'Une maison laisse plus d’espace à l’enquête qu’un appartement, et plus de fausses pistes aussi. Commencez en bas, montez pièce par pièce, et ne vous arrêtez pas à la première trace : c’est la plus fraîche qui compte.',
    items: [
      {
        nom: 'Au garage : la rencontre',
        texte: 'La lumière s’allume, quelque chose file derrière les pneus d’hiver. Une souris adulte fait **13 à 18 cm**, queue comprise ; la queue seule en représente **7,5 à 10** (université de Californie). Elle ne pèse que **11 à 30 g** (Wikipédia) et saute à **25 cm** environ. Poil roussâtre et grands yeux ? C’est sans doute un mulot. Gros museau et queue épaisse ? Un jeune rat. L’article [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre) vous aide à écarter ce dernier.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** au sol : au garage, regardez-la partir, elle vous montre son mur préféré.' },
      },
      {
        nom: 'Dans le cellier : le semis de crottes',
        texte: 'Entre les packs d’eau et le sac de croquettes, des grains foncés de **3 à 6 mm**. Avec **50 à 75** par jour et par animal (université du Nebraska), un cellier se marque vite. Suivez la ligne plutôt que le tas : elle rejoint la nourriture d’un côté et le passage de l’autre. C’est ce second point qui nous intéresse, car c’est lui qu’il faudra fermer.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes** à l’échelle de deux pièces : dans un cellier, cherchez-les derrière les réserves lourdes, que l’on ne bouge jamais.' },
      },
      {
        nom: 'Sous l’évier : le paquet ouvert et l’odeur',
        texte: 'Un sac de semoule qui se vide tout seul, une éponge en miettes, une **odeur musquée** quand on ouvre la porte. La souris n’a même pas besoin de votre robinet, l’eau contenue dans ses aliments lui suffit (université de Californie). Le nid peut se trouver dans l’isolant du four ou sous le meuble d’angle. Notre guide [une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire) détaille le tri à faire ce soir.',
        photo: { ...PH_PLACARD, legende: 'Au **fond du meuble**, le long de la cloison : sortez les produits d’entretien, posez une lampe à plat et regardez les angles.' },
      },
      {
        nom: 'Sous les tuiles : le bruit, puis la fente',
        texte: 'Un trottinement au-dessus de la chambre vers minuit. La souris est montée par une gaine, un doublage ou un bardage, et niche dans la laine isolante. Dehors, vérifiez la rive du toit et la grille du pignon ; dedans, la trappe et le passage des câbles. Un jour de **6 mm** environ suffit. Pour distinguer combles et cloison, lisez [les souris dans les murs](/blog/souris-dans-les-murs-cloisons).',
        photo: { ...PH_FENTE, legende: 'Une **souris entre mur et pierre** : autour d’un pavillon, une bordure de terrasse décollée offre le même genre d’abri.' },
      },
    ],
  },
  local: {
    titre: 'Pontault-Combault et ses souris : une ville bâtie vite, des équipements qui vieillissent ensemble',
    paras: [
      'Quand un quartier sort de terre en quelques années, ses pièces d’usure s’usent au même rythme. Les **6 313** résidences principales achevées entre 1971 et 1990 (Insee, 2023) ont de trente-six à cinquante-cinq ans. Un bas de porte peut avoir durci, une grille d’aération cassé, un fourreau de téléphone être resté vide après le passage à la fibre. Pour une souris, ce sont des invitations. Pour vous, ce sont de petites réparations qui coûtent moins cher qu’un hiver de grignotage.',
      'Un ménage sur deux, **49,7 %**, est installé depuis dix ans ou plus (Insee, 2023). Une maison habitée longtemps se remplit : jouets des enfants partis, vaisselle de camping, cartons d’un ancien déménagement. Les combles et le garage deviennent une réserve de matériaux pour le nid. Nous ne vous demanderons pas de tout jeter. Il suffit de remplacer le carton par des bacs à couvercle et de libérer le tour des murs pour que le traitement soit lisible.',
      'L’activité économique a aussi sa place. Les zones industrielles, commerciales et de transport couvraient **14,7 %** du territoire en 2018, et Wikipédia cite notamment la zone industrielle de **Pontillault**. Réserves, quais et bennes demandent une vigilance continue, sans que l’on puisse accuser une zone d’envoyer ses rongeurs vers les maisons : une souris s’éloigne peu de son nid, une dizaine de mètres au plus en règle générale. La vôtre vient très probablement de votre terrain.',
      'Et le **Morbras** ? Ce ru, affluent de la Marne, traverse la commune avec quelques fossés (Wikipédia). Il intéresse surtout les rats. Côté souris, retenez plutôt l’origine d’un nom de quartier : **Berchères** vient d’un mot latin qui désignait une bergerie. Les moutons sont partis ; restent, dans nos garages, les graines pour oiseaux et le foin du lapin. Le principe n’a pas changé, il faut un contenant fermé.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Pontault-Combault (77340) : une visite du sol au toit',
    etapes: [
      { t: 'Année, plan, photos', x: 'Indiquez-nous l’année de construction, les extensions et les travaux récents, au **07 68 07 72 19** ou sur WhatsApp, avec une image des traces. Le devis est gratuit pour une maison ; un appartement est traité **dès 120 € TTC**. La [page des tarifs](/tarifs/deratisation) explique les écarts.' },
      { t: 'Tour extérieur, puis montée', x: 'Seuils, grilles, regards, bardage, rives : la façade livre la liste des entrées possibles. On poursuit par le garage, le cellier, la cuisine, le vide sanitaire s’il est accessible, enfin les combles. À chaque niveau, le technicien retient ce qui est frais et écarte l’ancien.' },
      { t: 'Un dispositif par niveau', x: 'Pièges mécaniques le long du garage, plaques derrière les meubles de cuisine, piège connecté près de la trappe des combles. Le raticide, si le foyer l’exige, reste enfermé dans un poste à clé. Vous préférez vous en passer ? Le traitement peut être conçu [sans raticide](/services/deratisation-ecologique).' },
      { t: 'La maison refermée', x: 'Après la dernière prise, nous garnissons les fourreaux, grillageons les aérations et reprenons les percements au mortier. Le contrôle final se fait avec vous, un second passage est programmé si besoin. Attestation et **garantie d’un an** vous sont remises.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Pontault-Combault (77340) : cinq cas types selon l’année de construction',
    cas: [
      { t: 'Cas type, vers 1925 : la maison agrandie deux fois', x: 'Trois sols différents, donc deux raccords. La souris suit le premier, sous la cuisine ajoutée. Le traitement vise la cave et le dessous des meubles bas, puis le joint entre les deux constructions est nettoyé et rempli. L’extension la plus récente n’avait rien à se reprocher.' },
      { t: 'Cas type, vers 1982 : le garage intégré', x: 'Porte basculante voilée, sac de graines, porte de communication sans barre de seuil. Tout le trajet tient en six mètres. Trois paires de pièges, un bas de porte rigide, une barre côté cuisine, et les graines dans un bidon : le programme est complet.' },
      { t: 'Cas type, vers 1998 : les combles aménagés', x: 'La chambre d’ado est sous le toit, l’espace perdu derrière la cloison basse sert de débarras. La souris y a son nid. On ouvre la trappe de visite, on piège dans ce volume sans rien laisser dans la chambre, puis on ferme la grille de pignon par l’extérieur.' },
      { t: 'Cas type, vers 2012 : la résidence avec parking', x: 'Bâtiment récent, isolation neuve, mais des crottes au premier étage. La colonne technique part du parking, et la réservation autour des tuyaux n’a pas été comblée. Le syndic commande le traitement du sous-sol, le propriétaire celui de sa cuisine.' },
      { t: 'Cas type, toutes époques : la réserve d’un commerce', x: 'Palettes au mur, porte sectionnelle, salle de pause à côté. Nous dégageons un couloir d’inspection, numérotons les dispositifs et reprenons les bas de porte. Pour l’alimentaire, l’attestation complète les procédures demandées par le règlement (CE) 852/2004.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Pontault-Combault : propriétaire de pavillon, locataire, copropriétaire, qui finance quoi ?',
    paras: [
      'Dans **57,3 %** des cas, la question est vite réglée : le logement est habité par son propriétaire (Insee, 2023). Il commande, il paie, il décide des réparations. Une nuance pour les maisons récentes : si un défaut de construction manifeste explique l’entrée, une réservation jamais rebouchée par exemple, relisez vos garanties et demandez conseil avant de refaire vous-même l’ouvrage.',
      'Les locataires sont **41,4 %**, dont **19,3 %** en HLM (Insee, 2023). La loi du 6 juillet 1989, à son article 6, prévoit que le logement loué soit remis sans infestation de nuisibles ni de parasites. Le bon réflexe est l’écrit daté : ce que vous voyez, depuis quand, dans quelle pièce. L’entretien courant reste à votre charge, et un jardin encombré ou une poubelle ouverte pourraient vous être reprochés.',
      'En résidence, le parking, le local à vélos, les gaines et la cave relèvent du syndic. Leur dératisation est une dépense que le bailleur peut récupérer dans les charges (service-public.fr). Pour un pavillon loué ou une allée partagée, les règles sont moins évidentes : l’**ADIL** vous renseignera, et notre article sur [le partage des frais](/blog/nuisibles-location-copropriete-qui-paie) passe les situations en revue.',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des souris dans un pavillon de Pontault-Combault ?', a: 'Le prix d’une maison se fixe **sur devis**, gratuit, après photos ou visite. Il dépend des niveaux, des annexes et des accès à fermer. Pour un appartement, comptez **dès 120 € TTC**. Les éléments qui font varier le montant sont expliqués sur la [page tarifs](/tarifs/deratisation).' },
    { q: 'Ma maison date de 1985, quels sont les points faibles à regarder en premier ?', a: 'Le bas de la porte de garage, les grilles du vide sanitaire, la sortie d’air du sèche-linge et les fourreaux de téléphone inutilisés. Ajoutez la porte entre garage et cuisine. Ces cinq vérifications prennent moins d’une demi-heure avec un crayon et une lampe.' },
    { q: 'Mon logement est neuf : comment une souris a-t-elle pu y entrer ?', a: 'Par une réservation oubliée, un seuil provisoire ou pendant le chantier, quand les portes restaient ouvertes. Le neuf est étanche sur le plan, pas toujours autour du dernier tuyau. Regardez derrière les meubles de cuisine posés en fin de travaux, c’est un angle mort classique.' },
    { q: 'J’habite un ancien lotissement : les vieux réseaux abandonnés sont-ils un risque ?', a: 'Oui, s’ils sont restés ouverts. Une canalisation coupée ou une gaine vide forme un tunnel prêt à l’emploi. Demandez-nous de la repérer lors de la visite. Elle se bouche aux deux extrémités, au mortier ou avec une garniture métallique, après vérification qu’elle ne sert plus.' },
    { q: 'La N4 et la Francilienne isolent-elles mon quartier des rongeurs ?', a: 'Une grande route est un obstacle, mais la question est mal posée. La souris de votre cellier n’a pas voyagé : elle vit à quelques mètres. Ce qui la fait venir, c’est la gamelle du chien, le compost ouvert ou le garage tiède, pas la circulation.' },
    { q: 'Mes poules et leur grain peuvent-ils attirer des souris dans la maison ?', a: 'Le grain, oui, sans aucun doute. Rentrez la mangeoire au crépuscule, gardez les sacs dans un bidon métallique et placez le poulailler loin des murs. Signalez les animaux dès l’appel : nous écarterons tout appât de leur enclos et proposerons plutôt un piège fermé.' },
    { q: 'Les bruits au-dessus de ma chambre viennent-ils d’une souris ou d’un lérot ?', a: 'Le lérot fait plus de bruit et dort en hiver ; la souris trottine légèrement et reste active toute l’année. La forme des crottes et un cliché de l’isolant nous permettent de répondre. Ne posez rien avant : le lérot n’est pas une souris, et la solution n’est pas la même.' },
    { q: 'Mon jardin touche la forêt Notre-Dame, dois-je traiter dehors ?', a: 'Traiter une lisière n’a pas de sens, la place libérée serait reprise. L’effort se porte sur la maison : une bande de cinquante centimètres sans végétation, le bois surélevé et éloigné, les soupiraux grillagés. À l’intérieur, nous capturons celles qui ont déjà franchi la porte.' },
    { q: 'La véranda ajoutée à l’arrière peut-elle être responsable ?', a: 'C’est une candidate sérieuse. Regardez le rail au sol, l’angle avec la façade et le dessous du seuil. Une véranda reste tiède, on y laisse des plantes, des coussins, parfois les croquettes. Le joint d’origine a pu se rétracter sur toute la hauteur du mur.' },
    { q: 'Peut-on traiter pendant que la famille est à la maison ?', a: 'Oui, personne n’a besoin de partir. Nous convenons des pièces où les enfants ne joueront pas, le garage par exemple, et nous vous montrons chaque dispositif. Le chat dort ailleurs qu’au cellier pendant la durée du traitement. Le reste de la vie continue comme avant.' },
    { q: 'Mon voisin a le même modèle de maison que moi : est-ce utile de le prévenir ?', a: 'Très utile. Deux plans jumeaux ont les mêmes percements aux mêmes endroits. Dites-lui par où la souris est entrée chez vous et il saura où regarder. Si plusieurs maisons sont touchées, nous pouvons les visiter à la suite, avec un devis pour chacune.' },
    { q: 'Que risque l’installation électrique après le passage des souris ?', a: 'Une gaine mordue peut être à l’origine d’un incendie, d’après l’université de Californie. Dans les combles et derrière le four, cherchez du cuivre apparent. Coupez le circuit concerné et confiez la réparation à un électricien ; nous nous occupons du rongeur et de son passage.' },
    { q: 'Puis-je poser moi-même des pièges en attendant votre venue ?', a: 'Oui, deux ou trois pièges mécaniques le long du mur du garage, détente contre la paroi, avec une pointe de pâte à tartiner. Portez des gants et notez l’emplacement. Évitez les sachets de raticide : un animal ou un enfant peut les trouver, et l’appât disparaît sans que l’on sache où.' },
    { q: 'Où faut-il mettre les pièges dans un grand garage ?', a: 'Près des angles, derrière le congélateur, de part et d’autre de la porte de communication, et jamais à plus de trois mètres d’intervalle. Un piège isolé au centre ne prend rien, la souris évite les espaces ouverts. Pour aller plus loin : [placer un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Comment nettoyer l’isolant souillé sous les combles ?', a: 'Pas à sec et pas sans protection. Aérez une demi-heure, mettez gants et masque, humidifiez les crottes à la Javel diluée (un volume pour neuf d’eau), attendez cinq minutes, ramassez avec du papier. L’isolant très souillé se remplace. Les CDC américains proscrivent l’aspirateur pour les crottes de rongeurs.' },
    { q: 'La souris est-elle porteuse de la leptospirose ?', a: 'Elle peut l’être, elle fait partie des rongeurs réservoirs cités par Santé publique France. Le risque se réduit par des gestes simples : gants, mains lavées, plaies couvertes, aliments jetés s’ils sont tachés. En cas de fièvre après un nettoyage, parlez-en au médecin ([en savoir plus](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Quelle est la bonne période pour fermer les accès d’une maison ?', a: 'Dès que les captures sont finies, quelle que soit la date. À titre préventif, visez la fin de l’été : il fait sec, le mortier prend bien, et le froid n’a pas encore poussé les rongeurs vers la chaleur. Refaites un tour après chaque passage d’artisan.' },
    { q: 'Au bout de combien de temps se débarrasse-t-on des souris dans une maison ?', a: 'Une souris seule peut être prise dès la première nuit. Un foyer réparti entre garage et combles demande plus de patience, car un appât met plusieurs jours à agir. Après l’inspection, nous vous donnons une estimation honnête et ce qui pourrait l’allonger.' },
    { q: 'Intervenez-vous aussi à La Queue-en-Brie, au Plessis-Trévise et à Émerainville ?', a: 'Oui. Les deux premières ont leur page : [La Queue-en-Brie](/souris/la-queue-en-brie) et [Le Plessis-Trévise](/souris/le-plessis-trevise), côté Val-de-Marne. Pour Émerainville, dont le nom est accolé à celui de la gare, et pour les autres communes du département, voyez [les souris en Seine-et-Marne](/souris/seine-et-marne).' },
    { q: 'La garantie couvre-t-elle le garage et les dépendances ?', a: 'Elle couvre pendant **un an** les espaces inscrits au devis. Si le garage et l’abri y figurent, ils sont compris. Précisez donc tout de suite les annexes à traiter. En cas de nouvelles traces, nous revenons, nous cherchons la faille et nous reprenons le traitement sur ces espaces.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_PON, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Pontault-Combault (77340) : le mémo à coller sur la porte du garage',
      points: [
        '**Votre année de construction** est le meilleur indice : gardez-la sous la main pour l’appel.',
        '**Maison ancienne** : cave, soupirail, raccord d’extension.',
        '**Maison de 1971 à 1990** : porte de garage, grilles, fourreaux vides.',
        '**Résidence récente** : colonne technique et réservations du parking.',
        '**Tarif** : dès 120 € TTC en appartement, devis gratuit pour un pavillon.',
        '**Traitement** : un dispositif par niveau, avec ou sans raticide.',
        '**Fin du chantier** : accès condamnés, attestation, garantie d’un an.',
      ],
    },
    barometre: 'Les dates de construction et les logements viennent du recensement de l’Insee, l’histoire des lotissements et l’occupation des sols de Wikipédia. Les données sur la souris sont celles d’universités américaines et d’organismes de santé publique. Le déroulé commun à toutes nos villes est décrit dans [notre service souris](/services/souris).',
    interventionNote: 'Vous hésitez sur l’utilité d’une plaque ? Regardez [le récit illustré d’une capture à Paris 11e](/blog/souris-plaque-engluee-paris-11). Pour préparer votre propre inspection, lisez plutôt [la liste des accès possibles](/blog/souris-par-ou-entrent-elles), puis faites le tour de la maison en la suivant.',
    methodes: {
      titre: 'Équiper une maison de Pontault-Combault contre les souris, du sous-sol aux combles',
      intro: 'Un pavillon additionne des climats différents : froid et poussière en bas, chaleur et vapeur en cuisine, laine et obscurité là-haut. Un seul modèle de piège ne peut pas convenir partout.',
      items: [
        { t: 'Garage et cellier : pièges mécaniques', x: 'Ils supportent la poussière et les variations de température. Nous les alignons contre les murs, en paires, loin du passage des roues.' },
        { t: 'Cuisine : plaques engluées', x: 'Derrière les plinthes amovibles, sur sol propre et sec. Elles révèlent aussi le sens du trajet, ce qui aide à localiser l’ouverture.' },
        { t: 'Combles : pièges connectés', x: 'Monter à l’échelle chaque matin n’est pas raisonnable. Une alerte signale la capture et vous évite des visites pour rien.' },
        { t: 'Vide sanitaire et locaux communs : postes à clé', x: 'Un appât professionnel sous coffret, installé et repris par un technicien Certibiocide, pour un foyer que les pièges seuls ne suffiraient pas à réduire.' },
        { t: 'Près du poulailler ou du potager : Ekomille', x: 'Un piège à captures successives, [sans raticide](/services/deratisation-ecologique), à installer à l’abri des intempéries et des animaux de la maison.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Pontault-Combault : ce que change un dératiseur qui lit le bâtiment',
      items: [
        { t: 'Une recherche orientée', x: 'L’époque de la maison réduit la liste des suspects avant même la première lampe allumée.' },
        { t: 'Un regard jusqu’au toit', x: 'Les combles font partie de la visite, pas seulement la cuisine.' },
        { t: 'Des matériaux qui durent', x: 'Mortier, inox et cuivre à la place de la mousse, qu’une souris traverse.' },
        { t: 'Des personnes formées', x: 'Chaque intervenant est titulaire du Certibiocide, requis pour les produits professionnels.' },
        { t: 'Un budget posé à plat', x: 'Le devis gratuit sépare le piégeage et les fermetures, vous voyez ce que vous achetez.' },
        { t: 'Des horaires de gens qui travaillent', x: 'Soirées, samedis et dimanches sont possibles, et le véhicule peut être banalisé.' },
      ],
    },
    attente: {
      titre: 'Une souris au garage à Pontault-Combault : que faire avant le traitement ?',
      faire: [
        'Garder **fermée** la porte entre garage et maison.',
        'Mettre **croquettes et graines** dans un seau à couvercle.',
        'Noter l’**année** de la maison et des extensions.',
        'Écarter les **meubles et cartons** du mur, sur une largeur de main.',
        'Prendre en **photo** chaque trace, de près puis de loin.',
      ],
      eviter: [
        'Laisser la **porte basculante** entrouverte pour le chat.',
        'Vider les **combles** d’un coup, au risque de disperser le nid.',
        'Projeter de la **mousse** dans les grilles d’aération.',
        'Déposer du **poison** dans le jardin ou sous l’abri.',
        'Passer le **souffleur** sur un sol couvert de crottes.',
      ],
      note: 'Un appareil à ultrasons traîne dans un tiroir ? Laissez-le où il est, son effet est très limité ([explications](/blog/ultrasons-anti-rongeurs-efficaces)). Employez plutôt ce temps à fermer les sachets de la cuisine.',
    },
    tarifsIntro: 'Un appartement de Pontault-Combault se traite dès 120 € TTC. Pour une maison, le devis gratuit tient compte des niveaux, du garage, des combles et du nombre d’ouvertures à fermer. Donnez-nous l’année de construction, l’estimation sera plus juste.',
    garantie: {
      titre: 'Pontault-Combault : un an de garantie pour une maison qui continue de vieillir',
      paras: [
        'Nous fermons ce qui est ouvert aujourd’hui. Demain, une grille peut casser, un joint sécher, un terrassier déplacer un regard. La garantie d’un an prend en compte cette réalité : au premier signe dans les espaces traités, vous appelez, nous inspectons de nouveau et le traitement reprend.',
        'Un carnet de maison rend service. Notez-y la date du traitement, les ouvertures condamnées, puis chaque chantier ultérieur. Si une souris réapparaît, ce carnet désigne le suspect en deux minutes. Il servira aussi à l’acheteur le jour où vous vendrez.',
      ],
    },
    pros: {
      titre: 'Entrepôts, hôtels, commerces et résidences de Pontault-Combault : la souris coûte plus cher que la prévention',
      intro: 'Une palette refusée, une chambre bloquée, un stock détruit : la facture grimpe vite. Selon votre activité, le traitement et l’organisation ne sont pas les mêmes.',
      items: [
        { t: 'Zones d’activités et entrepôts', x: 'Une allée libre le long des murs, des postes numérotés, des bas de porte sectionnelle en bon état, une attention particulière à la salle de repos.' },
        { t: 'Hôtels', x: 'Trois établissements et 266 chambres sont recensés dans la commune par l’Insee. Nous traitons chambre, étage et réserve en accord avec la réception, au moment le plus calme.' },
        { t: 'Commerces alimentaires et restaurants', x: 'Réserve inspectée, déchets isolés, attestation fournie. Le règlement européen 852/2004 impose des procédures, notre visite vous aide à les tenir.' },
        { t: 'Syndics, bureaux, foyers et Ehpad', x: 'Parking, gaines, cuisines collectives et locaux à déchets : un devis par bâtiment, des dispositifs fermés, des consignes claires pour les occupants.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les souris dans une maison de Pontault-Combault : l’entretien qui compte vraiment',
      items: [
        { t: 'Changer le bas de porte du garage', x: 'C’est une pièce d’usure, comme une plaquette de frein. Choisissez un profil avec armature métallique.' },
        { t: 'Condamner les fourreaux morts', x: 'Téléphone, antenne, ancien interphone : un tampon d’inox et un peu de mortier, et le tunnel disparaît.' },
        { t: 'Doubler les grilles en plastique', x: 'Un grillage à mailles de 6 mm fixé derrière la grille laisse passer l’air et arrête les dents.' },
        { t: 'Trier les combles tous les deux ans', x: 'Des bacs étiquetés, rien contre la laine isolante, et une lampe près de la trappe pour regarder sans grimper partout.' },
        { t: 'Nourrir les animaux à heures fixes', x: 'Une gamelle pleine toute la nuit sert la souris autant qu’un placard ouvert. Ramassez, rincez, rangez.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Pontault-Combault (77340) : soir, week-end, on vous répond',
      paras: [
        'Câble du tableau électrique rongé, nid dans la chambre d’un tout-petit, cuisine de restaurant à rouvrir : dans ces cas, l’**urgence** est réelle. Mettez les personnes à l’écart, coupez ce qui doit l’être, ne touchez ni nid ni crottes à mains nues.',
        'Le **07 68 07 72 19** est ouvert sept jours sur sept. Dites « maison » ou « appartement », donnez l’année approximative, le quartier et la pièce touchée. L’exterminateur saura quel matériel charger et le traitement pourra débuter lors de cette première visite. Une urgence se gère mieux avec trois informations justes qu’avec un long récit.',
      ],
    },
    mairieNote: 'Une maison abandonnée ou un terrain encombré près de chez vous, à Pontault-Combault, inquiète le voisinage ? Écrivez au propriétaire en décrivant les faits. Si la salubrité est en cause, transmettez votre dossier à la mairie. Chaque propriétaire reste responsable du traitement chez lui.',
  },
}
export default fiche
