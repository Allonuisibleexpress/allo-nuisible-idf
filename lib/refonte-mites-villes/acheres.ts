// Mites à Achères (25/12/2026). Angle : le rucher. Le nom de la ville vient des ruches ; on visite un logement case par case, comme un apiculteur ses ruches, à ceci près que les mites n’ont ni reine ni nid central.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/acheres.txt, infos.py et insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78005', 'Achères')
const INSEE = { label: 'Insee, dossier complet, Achères (78005) : logements par type, ménages et ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78005' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Achères doit son nom aux ruches. Un apiculteur ne juge pas son rucher de loin : il ouvre chaque caisse, soulève chaque cadre, referme et passe à la suivante. Nous visitons les logements achérois avec la même patience, à la recherche de larves de mites dans la cuisine ou dans les lainages, avant tout traitement.',
  societe: {
    titre: 'Société de désinsectisation à Achères (78260) : visiter le rucher, case par case',
    paras: [
      'Le nom de la ville apparaît en **990** sous la forme latinisée « Apiarias », qui désigne des **ruches** (Wikipédia). La comparaison a ses limites, et elles sont instructives. Une ruche vit autour d’une reine : ôtez-la, la colonie se désorganise. Les mites, elles, n’ont ni reine, ni ouvrières, ni nid central. Chaque femelle pond pour son compte, là où elle trouve de quoi nourrir sa descendance. Il n’existe donc pas de « cœur » à supprimer d’un geste, mais des cases à ouvrir une par une.',
      'La **mite alimentaire** remplit les siennes de farine, de céréales, de fruits secs ou de croquettes. La **mite des vêtements** occupe un col, le dessous d’un tapis, un chapeau de feutre. Notre **société de désinsectisation** établit d’abord laquelle vous héberge, puis ouvre toutes les cases qui la concernent. Le traitement ne vient qu’ensuite, limité aux endroits où il sert.',
      'L’équipe, certifiée **Certibiocide**, est installée à **Saint-Maurice** et rejoint Achères par l’A86, y compris le samedi, le dimanche et en soirée, sans supplément. Deux autres pages parlent de votre ville : celle des [punaises de lit à Achères](/punaises-de-lit/acheres), si vous vous réveillez avec des boutons, et celle de la [dératisation à Achères](/deratisation/acheres), si les paquets sont rongés plutôt que tissés de soie.',
    ],
  },
  chiffres: [
    { valeur: '71,6 %', texte: 'des logements achérois sont des appartements (7 058 en 2023) : des cases voisines, séparées par une cloison ou un palier.', source: INSEE },
    { valeur: '35 %', texte: 'des ménages de la ville comptent une seule personne : un kilo de farine peut y durer longtemps, assez pour abriter plusieurs générations.', source: INSEE },
    { valeur: '12 à 14 mm', texte: 'pour la larve de la mite alimentaire arrivée à maturité, blanc sale à rosée : c’est elle qui quitte la case et grimpe au mur.', source: WIKI_PLODIA },
    { valeur: '1,3 cm', texte: 'au plus, environ, pour la larve crème de la mite des vêtements, abritée dans un tube ou sous une plaque de soie.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Achères : quelles cases ouvrir de la Petite Arche au Montsouris',
    intro: 'Grands ensembles, pavillons, maisons du vieux village, résidences récentes près des voies : la ville mélange les formes d’habitat sur une petite surface bâtie, un tiers à peine de son territoire. Le nombre de cases à visiter varie d’autant.',
    zones: [
      {
        nom: 'La gare et la Petite Arche',
        texte: 'La gare d’**Achères-Ville** a ouvert en **1976**, et le quartier de la **Petite Arche** l’entoure de résidences et de commerces. Dans un appartement, les cases se comptent vite : placard haut, tiroir à épicerie, dessus du réfrigérateur, penderie de l’entrée. La chaleur du chauffage permet à la **mite alimentaire** de voler en plein hiver, puisque son papillon a besoin d’environ **20 °C**. Nous finissons toujours par l’angle du plafond, où la larve va tisser son cocon.',
        photo: photoVille('acheres', 'gare.jpg', 'L’entrée vitrée de la gare d’Achères-Ville, avec ses bancs bleus', 'La **gare d’Achères-Ville** : dans les résidences alentour, peu de cases à visiter, mais aucune à sauter.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ach%C3%A8res_78_Gare.jpg'),
      },
      {
        nom: 'Le centre-ville et la bibliothèque',
        texte: 'Services et commerces animent le centre, au pied de la colline du vieux village. Les logements y ont des âges variés, et un placard mural ancien garde des rainures qu’une cuisine neuve n’a pas. Chez un lecteur, les livres n’intéressent pas nos deux mites, mais le **tapis de laine** au pied du fauteuil et le **coussin de plumes**, si. Soulevez le bord sous le meuble : c’est là, loin des pas, que les larves mangent à l’abri.',
        photo: photoVille('acheres', 'bibliotheque.jpg', 'La façade de brique couverte de feuillage de la bibliothèque d’Achères, le long d’un passage pavé', 'La **bibliothèque d’Achères** : les mites laissent les pages, pas le tapis de laine du coin lecture.', 'Stéphane PICHARD', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Biblioth%C3%A8que_Ach%C3%A8res.jpg'),
      },
      {
        nom: 'Le jardin d’Amarante et les abords verts',
        texte: 'Un wagon rouge, des arbres, un jardin au milieu des immeubles. Si vous nourrissez les oiseaux au balcon ou sur la terrasse, votre sac de **graines** devient une case de plus, et l’une des mieux garnies : l’université du Kentucky cite ce produit parmi les hôtes de la mite de cuisine. Rangez-le dans un seau à couvercle étanche. Un petit sac suspect passe **quatre jours au congélateur à −18 °C** avant d’être rouvert.',
        photo: photoVille('acheres', 'jardin-amarante.jpg', 'Le wagon rouge du jardin d’Amarante sous les arbres, à Achères', 'Le **jardin d’Amarante** : si vous gardez des graines pour les oiseaux, enfermez-les comme on ferme une ruche.', 'Stéphane PICHARD', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Wagon_et_Jardin_d%27Amarante_Ach%C3%A8res.jpg'),
      },
      {
        nom: 'Montsouris, Rocourt et Chêne-Feuillu',
        texte: 'Ces quartiers **pavillonnaires** multiplient les cases : garage, buanderie, combles, abri au fond du terrain. L’erreur classique consiste à visiter la cuisine, puis à s’arrêter. Dans une maison, le foyer de la mite alimentaire se trouve parfois à côté de la gamelle du chien, et celui de la mite des vêtements dans un carton de pulls monté sous le toit. Un **nid d’oiseau** déserté dans l’avancée de toiture fournit aussi des plumes aux larves.',
      },
      {
        nom: 'Champs-de-Villars, Plantes d’Hennemont',
        texte: 'Dans ces grands ensembles, un appartement ne se comprend pas toujours seul. La mite de cuisine vole de porte en porte et peut suivre une gaine technique. Votre logement est propre, vos bocaux ferment bien, et des papillons entrent malgré tout ? Relevez les jours, demandez au voisin s’il voit la même chose, et transmettez au bailleur. Un traitement commun des cuisines concernées demande moins d’efforts qu’une série de passages, l’un après l’autre.',
      },
    ],
  },
  especes: {
    titre: 'Mites à Achères : ce que l’on découvre en soulevant le couvercle',
    intro: 'Une abeille, une guêpe et un bourdon ne se confondent pas quand on les regarde posés. Les mites non plus. Quatre photos pour comparer, avec l’indice à retenir pour chacune.',
    items: [
      {
        nom: 'Celle des provisions, reconnaissable à ses deux tons',
        texte: 'Repliées sur le dos, ses ailes passent du **gris clair** au **brun cuivré**, comme trempées à mi-longueur. Elle s’appelle **pyrale des fruits secs**, mais accepte aussi farine, semoule, chocolat, thé, pâtes et légumes secs. La femelle dépose jusqu’à **300 œufs**, qui éclosent entre deux jours et deux semaines plus tard.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : deux tons sur la même aile, un indice visible sans loupe.' },
      },
      {
        nom: 'La même, retrouvée sans vie',
        texte: 'Dans un plafonnier ou sur le rebord d’une étagère, le corps sec garde son dessin. C’est un bon point de départ pour la visite : les cases à ouvrir se trouvent dans la même pièce, ou dans celle d’à côté. Un paquet infesté se trahit par des **filaments** au fond et des miettes agglutinées qui tombent en bloc quand on l’incline.',
        photo: { ...PH_PLODIA, legende: 'Un **papillon de cuisine mort** : gardez-le dans un sachet transparent, il facilite l’identification.' },
      },
      {
        nom: 'Celle des lainages, dorée et craintive',
        texte: 'Pas plus de **10 mm**, un or pâle uniforme, et une horreur de la lumière. Dérangée, elle marche ou volette au ras du tissu, puis disparaît dans un pli. Elle ne se nourrit plus à l’âge adulte. Chaque femelle laisse **40 à 50 œufs**, et le développement complet peut prendre d’un mois à deux ans : une armoire peut donc rester calme longtemps avant l’alerte.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des lainages** : petite, dorée, plus à l’aise dans un ourlet qu’autour d’une lampe.' },
      },
      {
        nom: 'La case vidée : un tissu rongé',
        texte: 'Quand la larve a fini, il reste une surface rasée, des trous aux contours flous et des **crottes** assorties à la teinte du lainage. Cherchez le tube de soie à l’envers du revers. Un vêtement porté chaque semaine est rarement atteint, celui qui attend depuis deux hivers l’est bien plus. Pas de soie, mais des dépouilles poilues : c’est la piste de l’anthrène, un insecte dont le traitement suit une autre logique.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : la larve a mangé la fibre et laissé ses crottes dans la trame.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une seule case oubliée relance les mites à Achères',
    paras: [
      'L’apiculteur le sait : visiter dix-neuf ruches sur vingt ne dit rien de la vingtième. Avec les mites, c’est cette case manquée qui repeuple les autres. Un sachet de noix tombé derrière un tiroir, un fond de semoule dans une boîte mal fermée, une décoration de blé séché au-dessus du meuble : **100 à 300 œufs** y trouvent leur compte, et le ménage de tout le reste est à refaire.',
      'À Achères, **35 % des ménages** comptent une seule personne. Un paquet prévu pour une famille risque d’y durer davantage. Or le cycle typique de la mite alimentaire tourne autour de **cinquante jours** : une farine ouverte au printemps et utilisée une fois de temps en temps peut voir passer plusieurs générations avant d’être finie. Acheter plus petit est une protection à part entière, au même titre que le bocal.',
      'La ville garde un visage rural. D’après Wikipédia, plus de la moitié du territoire l’est encore, avec de grandes **cultures céréalières** au nord du secteur habité. On accuserait bien les champs, mais rien ne permet d’affirmer que les papillons de votre cuisine en viennent. La mite alimentaire vit des denrées stockées, et la réserve la plus proche est en général celle du placard.',
      'Côté penderie, le piège est inverse : la case ne manque pas, elle est **trop bien fermée**. Un carton de déménagement étiqueté « hiver » et jamais rouvert réunit l’obscurité, le calme et la laine. Un peu plus de 44 % des ménages achérois sont dans leur logement depuis dix ans ou plus. Si vous en faites partie, commencez votre visite par ce que vous n’avez pas ouvert depuis l’emménagement.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Achères (78260) : la visite en quatre gestes',
    etapes: [
      { t: 'Voir l’insecte avant le logement', x: 'Une image envoyée sur WhatsApp nous permet de distinguer les deux mites et de vous annoncer un montant : **dès 120 € TTC** pour une seule pièce, devis sans frais pour une maison ou un local ([prix d’une intervention contre les mites](/tarifs/mites)).' },
      { t: 'Ouvrir toutes les cases', x: 'Sur place, rien n’est supposé vide. Le technicien passe en revue denrées, étagères, charnières, tapis, fauteuils, cartons, et vous demande ce qui se trouve au garage ou au sous-sol. Chaque case reçoit un verdict simple : saine, douteuse ou atteinte. Ce relevé fixe l’étendue du traitement, et vous le suivez en direct plutôt que de le découvrir sur un papier.' },
      { t: 'Nettoyer, puis traiter', x: 'Les cases atteintes sont vidées. L’**aspirateur** retire œufs, soies et cocons, la **vapeur sèche** suit sur les surfaces solides et les tapis qui l’acceptent, le **froid** prend en charge les textiles fragiles. Un **insecticide professionnel** peut compléter dans les fentes et sous les plinthes, à l’écart de la nourriture, des vêtements et des lits.' },
      { t: 'Refermer et surveiller', x: 'Vous rangez dans des contenants fermés, nous laissons si besoin un **piège à phéromones** qui compte les mâles. La **garantie dure un an**, et l’attestation remise convient à un propriétaire, à un syndic ou à un contrôleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Achères (78260) : cinq visites types',
    cas: [
      { t: 'Le studio de la Petite Arche', x: 'Cas type : une personne seule, un paquet de farine entamé depuis des mois, des papillons devant l’écran le soir. Quatre cases en tout, dont une seule infestée. Le tri va vite, mais les rails du meuble haut abritent des cocons : c’est là que le traitement se concentre.' },
      { t: 'La maison et le chien du Montsouris', x: 'La cuisine est irréprochable. La réserve de croquettes, achetée en grand sac, se trouve dans la buanderie. Dans cette situation imaginée, les larves ont déjà quitté le sac pour l’étagère du dessus. On jette, on aspire les deux pièces, et l’on adopte un seau hermétique.' },
      { t: 'Le carton « hiver » jamais rouvert', x: 'Des pulls de laine, une écharpe, une couverture, scellés depuis le déménagement. À l’ouverture, un petit papillon doré s’échappe. Le contenu est réparti en trois piles, à laver, à passer au froid, à jeter. La pièce où dormait le carton est traitée le long des plinthes.' },
      { t: 'La cage d’escalier où tout le monde en voit', x: 'Trois logements d’un même immeuble signalent des papillons de cuisine. Plutôt que trois interventions dispersées, le bailleur en programme une seule. Le technicien compare les cuisines et repère celle où l’infestation paraît la plus ancienne, puis traite l’ensemble dans la foulée.' },
      { t: 'L’hôtel et ses couvertures de laine', x: 'Une chambre, un plaid légèrement troué, un client qui le remarque. Dans ce scénario, nous contrôlons la lingerie et les chambres voisines, nous isolons les pièces touchées et nous traitons moquettes et têtes de lit à la vapeur sèche, sur devis.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Achères : locataire, bailleur social ou propriétaire, qui prend en charge ?',
    paras: [
      'À Achères, **59,2 % des ménages** sont locataires et 40,1 % vivent dans un logement HLM loué vide (Insee, 2023). La question se pose donc à une bonne partie de la ville. Le principe est simple : une mite arrivée dans un paquet ou développée dans vos lainages relève de l’occupant, comme l’entretien courant.',
      'Le bailleur, privé ou social, répond de l’état du logement **à l’entrée**. La loi du 6 juillet 1989 (article 6) exige un logement décent, sans infestation d’espèces nuisibles et parasites. Des larves au plafond d’une cuisine que vous n’avez pas encore utilisée ne sont pas les vôtres : signalez-les par courrier, images à l’appui, avant d’installer vos provisions.',
      'Dans les **parties communes**, l’initiative revient au gestionnaire, et la désinsectisation peut entrer dans les charges récupérables. Si plusieurs appartements sont touchés, une demande groupée a plus de poids qu’une série d’appels isolés. Nous avons détaillé ces règles dans [qui paie contre les nuisibles, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des mites à Achères ?', a: 'Le premier prix est de **120 € TTC** et correspond à une pièce, garde-manger ou dressing. Pour un pavillon complet ou un commerce, nous préparons un devis d’après vos photos, sans frais ([tous les tarifs mites](/tarifs/mites)).' },
    { q: 'Les mites vivent-elles en colonie, comme les abeilles ?', a: 'Non. Il n’y a ni reine ni nid organisé, seulement des femelles qui pondent chacune de leur côté. C’est pourquoi l’on cherche **toutes** les réserves infestées, et pas un centre unique à détruire.' },
    { q: 'Je vis seul à Achères : comment limiter le risque sans tout jeter ?', a: 'Prenez les plus petits formats, versez-les dans des bocaux et finissez l’ancien avant d’ouvrir le neuf. Une farine qui ne sert que deux fois par an ne mérite pas une place permanente sur l’étagère : rachetez-la le jour où vous en avez besoin.' },
    { q: 'Les champs de céréales au nord de la ville m’envoient-ils des mites ?', a: 'Rien ne permet de l’affirmer. La mite alimentaire se développe dans des denrées sèches et stockées. Avant de fermer les fenêtres, ouvrez vos paquets : semoule, riz, noix, chocolat, thé, croquettes.' },
    { q: 'Mon pavillon de Rocourt a un grenier plein de cartons : par où commencer ?', a: 'Par ceux qui contiennent de la laine, des plumes ou du feutre. Ouvrez-les un par un sur un drap clair, dans une pièce éclairée. Un carton sain se referme en housse étanche, un carton atteint se photographie et s’isole.' },
    { q: 'Qui contacter si plusieurs logements des Champs-de-Villars sont touchés ?', a: 'Votre bailleur, avec un écrit commun et des photos. Il peut commander un passage dans les appartements concernés et dans les locaux partagés. Nous lui remettons ensuite une attestation pour chaque logement visité.' },
    { q: 'Des papillons tournent près de ma télévision le soir : viennent-ils de la cuisine ?', a: 'Probablement, si leurs ailes sont de deux couleurs. La mite alimentaire s’éloigne de son paquet d’origine une fois adulte. Une petite mite dorée, à l’inverse, évite l’écran allumé et reste près des lainages.' },
    { q: 'Le tapis du salon est grignoté sous le canapé : pourquoi à cet endroit ?', a: 'Parce que personne n’y marche et que la lumière n’y arrive pas. Les larves attaquent d’abord les **bords et le dessous** des tapis. Retournez-le, aspirez les deux faces et le sol, puis demandez un avis sur photo. Un fauteuil bas garni de laine ou de plumes se contrôle de la même façon, par en dessous.' },
    { q: 'Faut-il vider toute la cuisine avant le traitement ?', a: 'Non, laissez les paquets douteux en place si vous le pouvez, ou gardez-les dans un sac transparent fermé. Le technicien a besoin de voir où se trouvaient les larves. En revanche, débarrassez les plans de travail.' },
    { q: 'Un bocal en plastique fin protège-t-il la farine ?', a: 'Mal. Un film ou un sachet mince se perce, et un couvercle posé sans joint laisse un passage. Préférez le verre, le métal ou une boîte rigide avec un joint, propres et bien secs avant remplissage.' },
    { q: 'Peut-on cuisiner un riz où l’on a trouvé une larve ?', a: 'Mieux vaut le jeter, avant comme après un traitement. La mite alimentaire n’est pas connue pour transmettre de maladie, mais un aliment souillé de soie et de crottes n’a plus sa place à table. Contrôlez ensuite les paquets rangés autour.' },
    { q: 'Pourquoi mes captures de mâles ne font-elles pas cesser l’infestation ?', a: 'Parce que le leurre ne concerne ni les femelles fécondées, ni les œufs, ni les larves cachées. Quelques mâles en moins n’empêchent pas la ponte. Le piège renseigne sur l’évolution, le traitement du foyer fait le travail.' },
    { q: 'Un vêtement que je porte toutes les semaines risque-t-il d’être mangé ?', a: 'Très peu. Les larves cherchent le calme et un tissu immobile. Méfiez-vous plutôt du costume de cérémonie, du manteau trop petit et de la couverture d’appoint, surtout s’ils ont été rangés sans nettoyage.' },
    { q: 'Le passage au sèche-linge suffit-il pour un pull infesté ?', a: 'La chaleur agit sur les larves si l’étiquette du vêtement l’autorise ; lavage à chaud et nettoyage à sec aussi. Cela règle le sort du pull, pas celui de l’armoire : les fentes et le dessous du meuble restent à traiter.' },
    { q: 'Et pour un feutre ou une fourrure qui ne se lave pas ?', a: 'Le froid est la solution la plus douce : emballage étanche et **quinze jours au moins entre −18 et −20 °C**, selon English Heritage. Un congélateur réglé trop haut ou une durée raccourcie peut laisser des survivants.' },
    { q: 'Les vieilles boules antimites sont-elles encore autorisées ?', a: 'Celles au paradichlorobenzène ne le sont plus comme biocide dans l’Union européenne, depuis **2008**. Ne les remettez pas en service, même par économie. Et ne comptez pas sur le cèdre, rarement efficace d’après l’université du Kentucky.' },
    { q: 'Y a-t-il un danger pour mes enfants ou mon chat ?', a: 'Aucune des deux mites ne pique. Des réactions allergiques sont possibles avec celle des vêtements. Pour le traitement, dites-nous qui vit dans le logement : le technicien choisit la méthode et vous indique quand rouvrir la pièce.' },
    { q: 'Sous quel délai peut-on obtenir un rendez-vous à Achères ?', a: 'Cela dépend du jour et de la tournée ; nous vous le disons franchement au téléphone. Signalez une **urgence** (denrées d’un nourrisson, stock professionnel) dès le début : nous répondons sept jours sur sept, sans majoration le soir.' },
    { q: 'Couvrez-vous les villes autour d’Achères ?', a: 'Oui, avec une page pour chacune : [Poissy](/mites/poissy), [Conflans-Sainte-Honorine](/mites/conflans-sainte-honorine), [Carrières-sous-Poissy](/mites/carrieres-sous-poissy), [Maisons-Laffitte](/mites/maisons-laffitte), [Saint-Germain-en-Laye](/mites/saint-germain-en-laye) et [Herblay-sur-Seine](/mites/herblay-sur-seine). Ailleurs, passez par la page [traitement des mites](/services/mites).' },
    { q: 'Quelles informations vous donner au premier appel ?', a: 'Votre quartier, le type de logement, la pièce où vous voyez l’insecte et depuis quand. Une photo aide plus qu’une longue description. Le numéro est le **07 68 07 72 19**, aussi joignable sur WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Achères (Yvelines)', 'toponymie, quartiers, occupation du sol, gare'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Achères (78260) : la visite résumée en 7 cases',
      points: [
        '**Case 1, l’insecte** : ailes bicolores en cuisine, reflet doré dans les lainages.',
        '**Case 2, l’épicerie** : farines, noix, thé, chocolat, tout s’ouvre et se regarde.',
        '**Case 3, l’animal** : croquettes et graines, rangées loin des yeux.',
        '**Case 4, la laine** : cols, dessous de tapis, cartons fermés depuis des années.',
        '**Case 5, les fentes** : trous d’étagère, charnières, plinthes, angle du plafond.',
        '**Case 6, le prix** : à partir de 120 € TTC, devis gratuit ([tarifs](/tarifs/mites)).',
        '**Case 7, la suite** : urgence prise 7j/7, garantie d’un an, attestation.',
      ],
    },
    barometre: 'Les données sur les cycles, les œufs et les températures viennent d’universités et d’encyclopédies, toutes listées plus bas. Pour lire à votre rythme : [tout sur les mites alimentaires](/blog/mites-alimentaires-cuisine) et [tout sur les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un insecte aperçu trop vite pour être photographié ? Parcourez les images de notre outil [identifier un nuisible](/identifier-nuisible), puis vérifiez avec [le comparatif des deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Traitement anti-mites à Achères : cinq outils, et la case qui leur convient',
      intro: 'Un apiculteur n’a pas le même geste pour un cadre plein et pour un plancher vide. Nous choisissons aussi l’outil d’après la case ouverte, jamais l’inverse.',
      items: [
        { t: 'L’aspirateur à embout plat', x: 'Pour les rails, les charnières, les franges et les angles. Il retire ce que l’éponge étale : œufs collés, soies, enveloppes de cocons. Le sac est fermé et sorti à la fin du passage.' },
        { t: 'Le nettoyeur à vapeur sèche', x: 'Pour les étagères, les carrelages, certains tapis et fauteuils. Il apporte une forte chaleur presque sans eau. Un essai discret précède toujours une matière que l’on ne connaît pas.' },
        { t: 'Le congélateur', x: 'Pour le pull en cachemire, l’étole ou le bonnet de feutre. Aucun contact avec un produit, mais une durée longue et un emballage sans défaut.' },
        { t: 'L’insecticide des fentes', x: 'Pour les endroits où la larve se cache et où l’embout ne passe pas. Seul un titulaire du Certibiocide l’applique, sur un support vidé, et il vous annonce quand le placard peut resservir.' },
        { t: 'Le piège à phéromones', x: 'Pour savoir, une fois la visite finie, si une case a été manquée. Il attire les mâles d’une espèce et laisse le reste intact : ce n’est pas une arme, c’est un témoin.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Achères',
      items: [
        { t: 'Aucune case supposée saine', x: 'Nous ouvrons aussi ce que vous n’avez pas jugé utile de montrer, avec votre accord.' },
        { t: 'Un prix dit au téléphone', x: 'Dès 120 € TTC la pièce, confirmé après photo. Le dimanche coûte la même chose que le mardi.' },
        { t: 'Des habitations très différentes', x: 'Studio près des voies, pavillon avec combles, grand ensemble : la visite s’adapte au plan, pas à une routine.' },
        { t: 'Un traitement mesuré', x: 'La case atteinte est traitée, la case saine est laissée tranquille. Vous savez pourquoi dans les deux cas.' },
        { t: 'Un passage sans affichage', x: 'Demandez le véhicule banalisé si vous préférez que le voisinage n’en sache rien.' },
        { t: 'Des papiers en ordre', x: 'Attestation de passage, conseils de rangement et un an de garantie.' },
      ],
    },
    attente: {
      titre: 'Votre propre tour de rucher à Achères, en attendant le technicien',
      faire: [
        'Avancer **meuble par meuble**, sans passer au suivant avant d’avoir fini.',
        'Regarder le **dessous** des étagères autant que leur dessus.',
        'Conserver un **spécimen** dans un sachet transparent fermé.',
        'Placer les denrées touchées dans un **sac étanche**, puis les sortir du logement.',
        'Mettre à part les lainages **portés et non lavés**.',
      ],
      eviter: [
        'Asperger d’**insecticide** un placard qui contient encore de la nourriture.',
        'Déménager un carton suspect vers la **chambre d’un enfant**.',
        'Compter sur un **parfum** pour déloger des larves.',
        'Aspirer, puis laisser le **sac plein** dans l’appareil.',
        'Racheter de la farine **avant** la fin du traitement.',
      ],
      note: 'Votre larve est brune, poilue et ne tisse rien ? Vous êtes devant un autre mangeur de laine, décrit dans notre article sur [l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Pour les mites à Achères, le montant suit le nombre de cases à visiter : une cuisine de studio, un dressing, ou une maison avec garage et combles. Nous le fixons avant le déplacement, sur la base de vos photos.',
    garantie: {
      titre: 'Mites à Achères : ce que couvre la garantie d’un an',
      paras: [
        'Les jours qui suivent un traitement ne sont pas toujours silencieux. Un cocon logé derrière une plinthe peut encore libérer un adulte. Un visiteur isolé n’appelle rien d’autre qu’un peu d’attention.',
        'Des larves fraîches, des captures qui augmentent, un nouveau trou : là, prévenez-nous. Durant l’**année** qui suit l’intervention, nous rouvrons les cases avec vous et renouvelons le traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces et immeubles d’Achères : visiter les réserves professionnelles',
      intro: 'L’Insee recense deux hôtels dans la commune, auxquels s’ajoutent les commerces du centre et la zone des Communes. Pour ces lieux, la visite se fait sur devis, aux heures creuses.',
      items: [
        { t: 'Restauration', x: 'Réserve sèche, épices, fruits à coque : tri avec le responsable, traitement des fentes, témoins posés pour la suite. Le règlement (CE) n° 852/2004 encadre la maîtrise des nuisibles dans les locaux alimentaires.' },
        { t: 'Hôtellerie', x: 'Couvertures, rideaux, moquettes : contrôle par chambre, vapeur sèche entre deux occupations, lingerie inspectée.' },
        { t: 'Commerces de la zone des Communes', x: 'Stock textile ou alimentaire, les lots suspects sont isolés d’abord, l’entrepôt traité ensuite, avec un compte rendu écrit.' },
        { t: 'Gestionnaires d’immeubles', x: 'Traitement groupé des logements d’une même entrée, attestation individuelle, conseils de tri à afficher dans le hall.' },
      ],
    },
    prevention: {
      titre: 'Un logement bien tenu, comme un rucher : cinq habitudes contre les mites',
      items: [
        { t: 'Une case, un contenu', x: 'Ne mélangez pas l’ancien et le neuf dans le même bocal : si l’un est atteint, vous ne perdez pas l’autre.' },
        { t: 'Un tour de contrôle par saison', x: 'Quatre fois l’an, prenez le temps d’ouvrir ce que l’on n’ouvre jamais : la boîte à thé, la malle, le tiroir du bas.' },
        { t: 'Le lainage propre avant l’été', x: 'La sueur attire les larves. Lavage, séchage complet, housse fermée, dans cet ordre.' },
        { t: 'L’envers des tapis', x: 'Déplacez un meuble à la fois et passez l’aspirateur dessous, en insistant sur les bords.' },
        { t: 'Les nids abandonnés', x: 'Une fois la nichée partie, retirez plumes et brindilles de la toiture ou du coffre de volet.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Achères (78260) : une ligne ouverte tous les jours',
      paras: [
        'Des larves dans les céréales infantiles, un buffet de fête compromis, une réserve de restaurant à sauver : dites « **urgence** » dès le début de l’appel. Nous vous indiquons les cases à isoler tout de suite, sans supplément de soirée ni de jour férié.',
        'Une photo sur WhatsApp ou un appel au **07 68 07 72 19** suffit pour lancer la visite. L’**exterminateur** qui vous répond connaît la différence entre un tri à finir soi-même et un foyer à traiter.',
      ],
    },
    mairieNote: 'La **mairie** d’Achères ne traite pas les mites dans les logements privés. Un locataire s’adresse à son **bailleur**, un copropriétaire à son **syndic**. Réservez le service d’hygiène aux cas d’insalubrité ou aux locaux abandonnés qui entretiennent des insectes dans tout un immeuble.',
  },
}

export default fiche
