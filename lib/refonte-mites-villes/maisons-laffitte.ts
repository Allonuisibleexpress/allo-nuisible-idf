// Mites à Maisons-Laffitte (25/12/2026). Angle : le cahier des charges. Le lotissement du Parc est né au XIXe siècle avec un cahier des charges encore remis à chaque acquéreur : la page rédige celui d’une maison sans mites, clause par clause (provisions, lainages, cuirs, annexes, traitement, contrôle).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/maisons-laffitte.txt et insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78358', 'Maisons-Laffitte')
const INSEE = { label: 'Insee, dossier complet, Maisons-Laffitte (78358) : logements, statut et ancienneté d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78358' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Dans le Parc de Maisons-Laffitte, chaque acquéreur reçoit encore le cahier des charges du lotissement, déposé au dix-neuvième siècle. Et si votre maison avait le sien contre les mites ? Une clause pour la farine, une pour la laine, une pour le cuir des selles. Voici ce texte, et la façon dont nous remettons un logement en conformité.',
  societe: {
    titre: 'Société de désinsectisation à Maisons-Laffitte (78600) : une maison sans mites a ses règles',
    paras: [
      '**Préambule.** Le mot « mite » désigne deux insectes, et un bon règlement définit ses termes. La **mite alimentaire** s’installe dans les denrées sèches : farine, semoule, noix, chocolat, graines, croquettes. La **mite des vêtements** s’installe dans les fibres et matières animales : laine, soie, plume, fourrure, feutre, cuir. Une **société de désinsectisation** sérieuse commence par écrire en tête de page laquelle des deux est en cause, parfois les deux.',
      '**Champ d’application.** Le texte vaut pour tous. Maisons-Laffitte compte **23 093 habitants** et **11 974 logements** (Insee, 2023), des appartements pour les trois quarts. Une villa du Parc, un trois-pièces proche de la gare et une sellerie n’ont pas les mêmes réserves, mais les mites y suivent la même loi : elles restent là où l’on ne regarde pas.',
      '**Répartition des obligations.** Vous, pour le tri et le rangement. Nous, pour la recherche du foyer et le traitement, avec des techniciens **Certibiocide** venus de Saint-Maurice, sept jours sur sept, sans majoration. Sont exclus du présent texte les insectes qui piquent ([punaises de lit à Maisons-Laffitte](/punaises-de-lit/maisons-laffitte)), les rongeurs ([dératisation à Maisons-Laffitte](/deratisation/maisons-laffitte)) et les papillons des pins, dont les [chenilles processionnaires](/chenilles-processionnaires/maisons-laffitte) n’ont rien à voir avec les mites.',
    ],
  },
  chiffres: [
    { valeur: '17,4 ans', texte: 'd’ancienneté moyenne dans leur logement pour les propriétaires mansonniens, 7,1 ans pour les locataires : deux durées, deux façons d’accumuler.', source: INSEE },
    { valeur: '3 331', texte: 'habitants au km² à Maisons-Laffitte, entre la Seine et la forêt de Saint-Germain-en-Laye.', source: GEO },
    { valeur: '2 semaines', texte: 'de froid au moins, entre −18 et −20 °C, sont exigées pour assainir un textile précieux sans l’abîmer.', source: EH_FROID },
    { valeur: '28 °C', texte: 'environ : la température à laquelle les larves de la mite des vêtements se développent le mieux. Une clause pour les armoires près d’un radiateur.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Maisons-Laffitte : les clauses particulières, secteur par secteur',
    intro: 'Un règlement général ne suffit pas. Entre les allées du Parc, le centre, les rives et les abords des pistes, le bâti et les usages diffèrent. Voici les dispositions propres à chaque lieu.',
    zones: [
      {
        nom: 'Le Parc et ses avenues géométriques',
        texte: 'Loti au **dix-neuvième siècle** sur le domaine du château, le **Parc** voulait être une « ville à la campagne ». Les villas y ont des combles, des sous-sols, des dépendances. **Clause particulière : toute pièce close doit être visitée.** Une chambre d’amis avec tapis, une lingerie d’étage, un grenier où un oiseau a niché offrent chacun de quoi vivre à la mite des vêtements. Nous établissons la liste des portes avec vous, puis nous les poussons toutes, sans exception de courtoisie.',
        photo: photoVille('maisons-laffitte', 'portes-parc.jpg', 'Les portes monumentales du Parc de Maisons-Laffitte et leurs vantaux de fer', 'Les **portes du Parc** : dans une grande villa, la règle est simple, toute pièce fermée doit être ouverte pendant la recherche des mites.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons-Laffitte_Park_Doors_2011_05.jpg'),
      },
      {
        nom: 'Les abords du château et les appartements anciens',
        texte: 'Autour du **château**, élevé au dix-septième siècle, villas et immeubles se partagent les vues. Rideaux doublés, tapis, fauteuils garnis : un intérieur classique contient des mètres carrés de fibres. **Clause particulière : l’envers compte autant que l’endroit.** On retourne le tapis, on ouvre la doublure du rideau, on couche le fauteuil. Un tissu parfait vu du salon peut être rasé du côté du mur, où l’ombre et le calme conviennent aux larves.',
        photo: photoVille('maisons-laffitte', 'chateau.jpg', 'La façade de pierre du château de Maisons-Laffitte sous un ciel nuageux', 'Le **château de Maisons-Laffitte** : tapis, tentures et sièges garnis se contrôlent par l’envers, là où travaillent les larves.', 'DiscoA340', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Maisons-Laffitte_in_July_2022.jpg'),
      },
      {
        nom: 'L’hippodrome, les écuries et les selleries',
        texte: 'La « **cité du cheval** » possède une ligne droite de 2 200 mètres et une importante activité équestre. Une sellerie, c’est du cuir, du feutre, des couvertures de laine, parfois des aliments en sac. **Clause particulière : séparer le grain de la fibre.** Les larves d’une mite mangent le feutre et le cuir, celles de l’autre les céréales. Quand les deux stocks partagent un local, on croit à une seule infestation alors qu’il y en a deux. Nous les traitons comme deux dossiers distincts, dans la même visite.',
        photo: photoVille('maisons-laffitte', 'hippodrome.jpg', 'La longue piste en herbe de l’hippodrome de Maisons-Laffitte', 'La **piste de l’hippodrome** : dans une sellerie, cuir, feutre et laine d’un côté, sacs de grain de l’autre, deux terrains pour deux mites.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Hippodrome_de_Maisons-Laffitte_004.JPG'),
      },
      {
        nom: 'Les rives de Seine et l’ancien moulin',
        texte: 'Sur le petit bras du fleuve subsistent les piles du **moulin** qui servait à moudre le grain et à pomper l’eau pour le château. La farine n’y passe plus, elle passe par votre placard. **Clause particulière : aucun sac entamé ne reste dans son papier.** Les larves de mite alimentaire ont une préférence pour les farines grossières. Si vous faites votre pain, un grand sac de farine complète rejoint donc un bac étanche, et l’ancien fond n’est jamais versé sur le nouveau.',
        photo: photoVille('maisons-laffitte', 'moulin.jpg', 'Les piles de l’ancien moulin sur le petit bras de Seine à Maisons-Laffitte', 'Les **piles du vieux moulin** : on y broyait le grain, et la farine reste l’un des aliments recherchés par la mite de cuisine.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Old_watermill_in_Maisons-Laffitte_002.JPG'),
      },
      {
        nom: 'Le centre et le quartier de la gare',
        texte: 'La **gare**, ouverte en 1843, reçoit le RER A et la ligne L. Autour, les immeubles alternent avec les commerces, et l’on peut y trouver des locations de petite surface. **Clause particulière : l’état des placards se constate à l’entrée comme à la sortie.** Trous de taquets, charnières et arrière des meubles peuvent garder les cocons d’un précédent occupant. Trois photos à la remise des clés évitent une longue discussion, et quelques minutes d’aspirateur préviennent la première éclosion.',
      },
    ],
  },
  especes: {
    titre: 'Mites à Maisons-Laffitte : définitions illustrées',
    intro: 'Tout cahier des charges s’ouvre sur un glossaire. Le nôtre a quatre entrées, chacune avec son image. Pour un cas qui n’y figure pas, envoyez votre photo sur WhatsApp, l’avis est gratuit.',
    items: [
      {
        nom: 'Entrée n° 1 : la mite alimentaire',
        texte: 'Petit papillon au repos en toit, **clair près de la tête, cuivré vers l’arrière**. Nom exact : pyrale des fruits secs. Il se rencontre au voisinage des denrées et vole plutôt à la tombée du jour. Il ne consomme aucun aliment à ce stade. La femelle engage l’avenir en pondant **de cent à trois cents œufs**.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : l’aile bicolore est le critère qui permet de la distinguer sans hésiter.' },
      },
      {
        nom: 'Entrée n° 2 : le spécimen hors d’usage',
        texte: 'Insecte retrouvé sec dans un tiroir, un globe ou une rainure. Sa valeur est celle d’une **preuve**. Le contraste de l’aile a pâli sans disparaître. Il oblige à inspecter les denrées de la pièce et à rechercher la larve, **blanchâtre ou rosée**, longue de 12 à 14 mm, ainsi que son cocon dans l’angle supérieur du mur.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : à conserver dans une boîte jusqu’à l’identification, comme une pièce jointe.' },
      },
      {
        nom: 'Entrée n° 3 : la mite des vêtements',
        texte: 'Papillon **doré**, sans motif, de **7 à 10 mm**. Il recherche l’obscurité, court et se faufile mieux qu’il ne vole. L’adulte ne s’alimente pas ; il est seulement chargé de déposer **quarante à cinquante œufs** sur une matière que ses larves pourront manger. Sa présence engage l’inspection de toute la penderie.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dorée et unie, elle fuit la lampe et se glisse sous l’étoffe la plus proche.' },
      },
      {
        nom: 'Entrée n° 4 : le dommage',
        texte: 'Perte de fibres sur une étoffe, en trou ou en plaque. Pour l’imputer à une mite, il faut trouver **de la soie** (fourreau ou voile) et des déjections de la **teinte du tissu**. Le col, les revers et les coutures sont les zones usuelles. Sans soie, mais avec de petites mues hérissées, le dommage est attribué à l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **dommage caractérisé** : trous irréguliers et grains sombres, les deux marques des larves dans la laine.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi le règlement n’est pas respecté : quatre manquements possibles dans un foyer mansonnien',
    paras: [
      '**Manquement n° 1 : la clause de propreté.** Imaginons une veste de concours, une couverture d’écurie, un pull porté un seul dimanche, rangés avec leur sueur. L’université du Kentucky rappelle que la transpiration attire les larves de la mite des vêtements. Un textile lavé perd une bonne part de son intérêt pour elles. La règle ne souffre pas d’exception pour ce qui « n’est presque pas sale ».',
      '**Manquement n° 2 : la clause de fermeture.** Un sac plié, une pince à linge ou une boîte sans joint donnent l’illusion du rangement. Une larve s’en accommode, et un œuf déposé là aujourd’hui peut éclore en quelques jours. Le verre, le métal ou un plastique épais à couvercle étanche remplissent la condition. Même exigence pour la laine : une housse à moitié zippée n’est pas une housse fermée.',
      '**Manquement n° 3 : la clause d’inventaire.** Après dix-sept ans dans la même maison, qui sait encore ce que contient la dernière étagère du sous-sol ? Une décoration en épis, un chapeau de feutre, un vieux filet de noix y restent sans surveillance. Les insectes n’ont pas besoin de quantité, ils ont besoin de temps : la mite des vêtements peut étaler son développement sur deux ans. L’inventaire annuel, crayon en main, est la seule clause qui coûte une après-midi. C’est aussi celle qui évite de découvrir le dommage trop tard.',
      '**Manquement n° 4 : la clause de saison.** Le chauffage maintient la cuisine à une température où le papillon de la mite alimentaire se montre aussi en hiver. Attendre le printemps pour agir n’a donc pas de sens. Un traitement contre les mites peut être décidé en décembre comme en juin, dès que le foyer est repéré. Les pièces chauffées passent d’ailleurs les premières à l’inspection : cuisine ouverte, dressing adossé à une colonne chaude, buanderie. Une pièce froide n’est pas hors de cause pour autant, l’insecte y prend seulement plus de temps.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Maisons-Laffitte (78600) : la remise en conformité en quatre articles',
    etapes: [
      { t: 'Article 1. Constater', x: 'Vos photos servent de constat : insecte, larve, dommage, pièce. Nous nommons l’espèce, puis nous fixons le prix avec vous. Il est de **120 € TTC** au départ pour une pièce ; une villa, une sellerie ou un commerce appellent un devis gratuit ([barème des mites](/tarifs/mites)).' },
      { t: 'Article 2. Rechercher', x: 'Le technicien visite les lieux prévus et ceux que l’on oublie. Il ouvre les emballages, retourne les tissus, éclaire les angles. Il vous montre ce qu’il trouve. Tant que la source n’est pas localisée ou circonscrite, l’étape suivante attend.' },
      { t: 'Article 3. Traiter', x: 'Retrait des denrées perdues, **aspiration** des interstices, **vapeur sèche** sur les supports adaptés, **congélation**, lavage à chaud ou pressing pour les étoffes. L’**insecticide** n’intervient que dans les fentes, en dose mesurée. Nourriture, vêtements et literie en sont exclus par principe.' },
      { t: 'Article 4. Contrôler', x: 'Des pièges à phéromones attestent de l’arrêt des vols de mâles. Vous gardez les consignes de rangement et, sur demande, une attestation. La **garantie d’un an** ouvre droit à un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Maisons-Laffitte (78600) : cinq cas d’école',
    cas: [
      { t: 'La couverture de cheval et la selle ancienne', x: 'Supposons une sellerie privée où une couverture de laine présente des plaques rases, à côté d’une selle garnie de feutre. On isole la première, on inspecte les panneaux de la seconde, on assainit le support de bois et le sol. Le grain, stocké à part, est vérifié par acquit de conscience.' },
      { t: 'La lingerie d’étage d’une villa', x: 'Cas type : draps de lin intacts, couvertures piquées de trous. Les larves ont choisi la fibre animale. Le tri est rapide, puisque le coton et le lin restent en place. Le reste passe au froid ou au pressing, l’armoire à la vapeur.' },
      { t: 'Le placard à goûters', x: 'Imaginons des céréales, des noisettes et du chocolat sur la même tablette, à hauteur d’enfant. Un seul paquet contient des fils. Nous vérifions les autres, traitons les trous de fixation, puis nous conseillons un rangement en bocaux que les enfants savent refermer.' },
      { t: 'La location proche du RER', x: 'Une locataire découvre des cocons en posant ses premiers verres. Situation simple si elle s’arrête là : photographier, écrire au propriétaire, laisser vide. L’exterminateur traite un meuble nu en une fois, et l’emménagement peut reprendre.' },
      { t: 'La réserve d’un traiteur', x: 'Dans un tel local, amandes en poudre, farine et épices ne peuvent pas attendre la fin de saison. Les lots sont ouverts, triés, consignés. Le traitement se fait hors service, étagères vides, et le compte rendu rejoint le classeur d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Maisons-Laffitte : les clauses financières, entre occupant, bailleur et copropriété',
    paras: [
      '**Principe.** Le traitement d’un foyer apporté par l’occupant est payé par l’occupant. Paquet du marché, manteau de la penderie, sac d’aliment pour animaux : ces objets sont à lui, leurs insectes aussi.',
      '**Exception.** Le locataire qui reçoit un logement déjà infesté n’a pas à supporter ce passé. La loi du 6 juillet 1989, article 6, impose au bailleur la remise d’un logement exempt d’espèces nuisibles et parasites. La décence du logement, telle que la présente service-public.fr, comprend cette exigence. La preuve se fait tout de suite, par des photos datées et une lettre, avant le premier coup d’éponge.',
      '**Parties communes.** Le **syndic** agit pour un toit, une cave commune ou un local collectif, et la désinsectisation de ces lieux peut être récupérée dans les charges. L’attestation que nous remettons précise l’espèce, l’emplacement et le traitement. Un article complet traite de [la répartition des frais en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les mites à Maisons-Laffitte ?', a: 'Pour une cuisine ou une penderie, le tarif commence à **120 € TTC**. Une villa, une dépendance ou une activité professionnelle est chiffrée par un devis gratuit, à partir de photos ([page des prix](/tarifs/mites)).' },
    { q: 'Ma villa du Parc a trois niveaux : faut-il tout traiter ?', a: 'Tout visiter, oui. Tout traiter, non. L’inspection dit quelles pièces abritent des larves ou des cocons. Les autres font l’objet d’un simple contrôle, et le prix en tient compte.' },
    { q: 'Les mites peuvent-elles abîmer une selle ?', a: 'Les larves de la mite des vêtements mangent le **feutre** et le **cuir**, deux matières présentes dans une sellerie. Contrôlez les panneaux, les dessous et les coutures, surtout sur un équipement qui ne sert plus. Une selle utilisée et entretenue régulièrement est moins exposée.' },
    { q: 'Comment protéger mes couvertures de cheval pendant l’été ?', a: 'Lavez-les selon l’étiquette, séchez-les complètement, puis enfermez-les dans une housse étanche. Une couverture rangée sale est ce que recherchent les larves. Vérifiez-les une fois au milieu de la saison.' },
    { q: 'Le grain des chevaux attire-t-il les mites jusque dans la maison ?', a: 'Un stock de céréales peut nourrir la mite alimentaire. S’il touche l’habitation, des adultes peuvent passer de l’un à l’autre. Un bac fermé et un local séparé réduisent nettement cette possibilité.' },
    { q: 'Je fais mon pain et j’achète la farine en grand sac : où la garder ?', a: 'Dans un bac étanche, à l’écart d’une source de chaleur, sans mélanger deux achats. Les farines grossières plaisent aux larves de la mite alimentaire. Un tamisage au moment de l’emploi révèle vite des fils ou des grumeaux.' },
    { q: 'Un tapis ancien, dans un appartement près du château, peut-il être traité chez moi ?', a: 'Tout dépend de sa teinture et de son état. Le technicien examine l’envers, puis choisit entre aspiration, vapeur sèche ou passage au froid. Pour une pièce de grande valeur, il vous dira s’il est préférable de la confier à un spécialiste du nettoyage.' },
    { q: 'La forêt de Saint-Germain-en-Laye est-elle une source de mites pour les maisons voisines ?', a: 'Rien ne l’établit. Les sources connues sont dans la maison et ses annexes : denrées, lainages, nids abandonnés sous un toit. Des chenilles en procession sur un pin relèvent d’un tout autre sujet.' },
    { q: 'Nous quittons une location au centre-ville : un traitement est-il à prévoir ?', a: 'Seulement si vous avez constaté des mites. Le faire avant l’état des lieux de sortie, avec une attestation, clarifie la situation pour tout le monde. Une cuisine vidée se traite d’ailleurs plus vite.' },
    { q: 'Que mettre dans mon propre cahier des charges anti-mites ?', a: 'Cinq lignes suffisent : provisions sous verre, lainages lavés avant rangement, tapis aspirés dessus et dessous, annexes visitées chaque année, tout objet garni examiné avant d’entrer. Le reste relève du professionnel en cas d’infestation.' },
    { q: 'Une mite dans la cuisine peut-elle ensuite attaquer mes pulls ?', a: 'Non. La mite alimentaire et la mite des vêtements n’ont pas le même régime. Si vous constatez des dégâts dans les deux pièces, vous avez deux infestations. Notre comparatif des [deux espèces de mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à faire la part des choses.' },
    { q: 'Tous les fruits secs doivent-ils être jetés ?', a: 'Seulement ceux qui montrent des fils, des amas, des larves ou des crottes, et ceux qui étaient ouverts juste à côté. Un sachet hermétique resté intact se garde. Un petit lot douteux de graines passe quatre jours à **−18 °C** avant d’être consommé.' },
    { q: 'Est-il grave d’avaler une larve de mite ?', a: 'La mite alimentaire n’est connue pour transmettre aucune maladie. L’idée est désagréable, le produit doit être éliminé, mais il n’y a pas lieu de paniquer. Une personne allergique ou souffrante consultera un médecin.' },
    { q: 'Quel est le meilleur moment de l’année pour traiter ?', a: 'Celui de la découverte. En logement chauffé, la mite alimentaire se reproduit toute l’année. Pour les lainages, le changement de garde-robe facilite l’inspection, mais retarder un traitement jusque-là laisse les larves manger.' },
    { q: 'La vapeur convient-elle à la soie et au cachemire ?', a: 'Non, ces matières préfèrent le **froid** ou le nettoyage à sec. La vapeur est réservée aux supports solides et aux tissus d’ameublement résistants. Chaque étoffe est examinée avant de choisir le traitement.' },
    { q: 'Puis-je me contenter de boules ou de blocs de cèdre ?', a: 'Aucun des deux ne règle une infestation. L’université du Kentucky décrit le cèdre comme rarement efficace. Le **paradichlorobenzène**, présent dans d’anciennes boules, est interdit comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Faut-il éloigner les enfants et les animaux pendant le traitement ?', a: 'Lors de l’aspiration et de la vapeur, tenez-les simplement hors de la pièce. Si un insecticide est posé dans des fentes, le technicien vous précise la durée d’attente avant de rouvrir la pièce. Votre maison garde plusieurs animaux ? Dites-le dès l’appel, nous choisirons le traitement en conséquence.' },
    { q: 'Une mite des vêtements peut-elle vivre dans une moquette ?', a: 'Dans une moquette contenant de la laine, oui, le long des plinthes et sous les meubles lourds. Un aspirateur passé au centre de la pièce n’y change rien. Dégagez les bords, et cherchez les fourreaux de soie.' },
    { q: 'Traitez-vous les mites dans les villes qui entourent Maisons-Laffitte ?', a: 'Oui : [Saint-Germain-en-Laye](/mites/saint-germain-en-laye), [Sartrouville](/mites/sartrouville), [Achères](/mites/acheres), [Cormeilles-en-Parisis](/mites/cormeilles-en-parisis) et Le Mesnil-le-Roi. Les principes communs sont exposés sur la page [mites : notre service](/services/mites).' },
    { q: 'Comment prendre rendez-vous ?', a: 'Par téléphone au **07 68 07 72 19** ou par un message WhatsApp avec vos photos. Précisez s’il s’agit d’un logement, d’une sellerie ou d’un commerce. Un **exterminateur** vous rappelle avec un prix et un créneau.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Maisons-Laffitte', 'Parc et cahier des charges, château, moulin, hippodrome, gare, communes limitrophes'),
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
      titre: 'Se débarrasser des mites à Maisons-Laffitte (78600) : le règlement en 7 clauses',
      points: [
        '**Identifier** avant d’agir : grain ou laine, le remède diffère.',
        '**Enfermer** les denrées sèches dans du verre ou un bac à joint.',
        '**Laver** tout lainage avant de l’enfermer pour la saison.',
        '**Séparer** le feutre et le cuir des réserves de céréales.',
        '**Visiter** les pièces et annexes closes au moins une fois par an.',
        '**Traiter** le foyer, dès 120 € TTC pour une pièce ([tarifs mites](/tarifs/mites)).',
        '**Appeler** en cas d’urgence, 7j/7, même prix le week-end, garantie un an.',
      ],
    },
    barometre: 'Un cahier des charges cite ses références : vous trouverez les nôtres en bas de page. Deux annexes à consulter, [les mites alimentaires et leur origine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, du premier trou à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte ne correspond à aucune des quatre définitions ? Reportez-vous à notre [guide d’identification en photos](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des mites à Maisons-Laffitte : les moyens autorisés et leurs conditions d’emploi',
      intro: 'Chaque traitement a un domaine où il est admis et un domaine où il ne l’est pas. Les respecter évite d’abîmer une étoffe ou de manquer une larve.',
      items: [
        { t: 'Aspiration : admise partout', x: 'Rainures, coulisses, plinthes, tapis, dessous de sièges. Condition d’emploi : un embout fin, de la lenteur et l’évacuation du contenu à l’extérieur en fin de visite.' },
        { t: 'Vapeur sèche : supports résistants', x: 'Tablettes, sols, joints, tissus d’ameublement solides. Interdite sur la soie, la fourrure et les cuirs anciens. Elle agit pendant l’application et ne prévient pas un retour.' },
        { t: 'Froid : étoffes délicates et petits objets', x: 'Bombe de feutre, gants doublés, étole, peluche en laine. Condition d’emploi : emballage étanche et durée tenue jusqu’au bout, sans ouverture anticipée.' },
        { t: 'Insecticide : fentes uniquement', x: 'Posé par un titulaire du Certibiocide, derrière un meuble ou au creux d’une plinthe, quand des larves s’y trouvent. Interdit sur les denrées, les vêtements et la literie.' },
        { t: 'Phéromones : contrôle seulement', x: 'Le piège sert de registre. Il note les mâles qui passent et confirme, relevé après relevé, que la situation est redevenue normale. Il ne remplace aucun des traitements précédents.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Maisons-Laffitte : six engagements contre les mites',
      items: [
        { t: 'Nommer l’insecte', x: 'Pas de traitement à l’aveugle : l’espèce est établie sur photo, puis confirmée sur place.' },
        { t: 'Annoncer le prix', x: 'Une pièce démarre à 120 € TTC et le montant convenu ne varie ni le soir ni le dimanche.' },
        { t: 'Ouvrir ce qui est fermé', x: 'Combles, sous-sol, sellerie, lingerie : la recherche va jusqu’où vous nous donnez accès.' },
        { t: 'Ménager les belles matières', x: 'Un cuir, une soie et un tapis noué ne se confondent pas avec une tablette de cuisine.' },
        { t: 'Rester discret', x: 'Un véhicule sans marquage peut être prévu, dans le Parc comme en copropriété.' },
        { t: 'Rendre des comptes', x: 'Attestation à la demande, consignes écrites, garantie d’un an à compter de l’intervention.' },
      ],
    },
    attente: {
      titre: 'Mites à Maisons-Laffitte : dispositions provisoires en attendant le technicien',
      faire: [
        'Établir un **constat en images** : insecte, trace, meuble, pièce.',
        'Séparer les **matières animales** du lin et du coton.',
        'Évacuer la denrée souillée dans un **sac noué**.',
        'Tenir **fermée** la porte de la pièce concernée.',
        'Réunir les **clés** des annexes et de la trappe de grenier.',
      ],
      eviter: [
        'Appliquer un **insecticide ménager** sur une selle ou un manteau.',
        'Battre un tapis de laine **dans l’entrée**.',
        'Mélanger la fin d’un sac de farine avec le **sac suivant**.',
        'Repasser à la vapeur une **étoffe délicate** en espérant tuer les larves.',
        'Classer l’affaire après avoir écrasé **un seul papillon**.',
      ],
      note: 'Dommages sans soie, petites dépouilles poilues ? Le dossier est à transmettre à notre article sur [les anthrènes et leur traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix d’un traitement à Maisons-Laffitte suit trois critères : l’espèce, le nombre de lieux à visiter et la fragilité des matières. Il est arrêté avant le déplacement, à partir de vos images.',
    garantie: {
      titre: 'La clause de garantie : un an si les mites reviennent à Maisons-Laffitte',
      paras: [
        '**Ce qui n’est pas un retour.** Un adulte isolé, sorti d’un cocon antérieur à notre visite. Il peut apparaître dans les semaines suivantes, sans larve ni dommage nouveau. Une ligne sur votre feuille de suivi suffit.',
        '**Ce qui en est un.** Une larve vivante, des fils dans un bocal neuf, un trou récent. Prévenez-nous avec une image. Pendant **un an**, nous reprenons la recherche à l’article 2 et un nouveau passage est programmé si besoin.',
      ],
    },
    pros: {
      titre: 'Activités équestres, commerces, hôtellerie : les mites chez les professionnels de Maisons-Laffitte',
      intro: 'La cité du cheval réunit du cuir, de la laine et du grain dans un même périmètre. Notre page [professionnels](/professionnels) présente nos modalités ; voici les cas propres à la commune.',
      items: [
        { t: 'Écuries, centres équestres, selliers', x: 'Feutre, cuir, laine et sacs d’aliment : inspection séparée des deux familles de réserves, mise au froid des pièces délicates, assainissement des supports, sur devis.' },
        { t: 'Restaurants, traiteurs, boulangeries', x: 'La réserve sèche est vérifiée lot par lot. Le règlement (CE) n° 852/2004 fait de la maîtrise des nuisibles une obligation, et notre écrit en apporte la justification.' },
        { t: 'Hôtel et résidence de tourisme', x: 'Tapis, couvertures et rideaux d’un côté, coin cuisine de l’autre. Le contrôle se fait chambre libre, à l’heure qui vous convient.' },
        { t: 'Boutiques de vêtements et dépôts de costumes', x: 'Un arrivage contaminé se repère dès le déballage. Nous vous aidons à créer une zone d’attente, puis traitons le stock ancien hors de la présence des clients.' },
      ],
    },
    prevention: {
      titre: 'Annexe au règlement : cinq obligations d’entretien contre les mites',
      items: [
        { t: 'Obligation de contrôle à l’entrée', x: 'Un tapis, un fauteuil ou un manteau d’occasion se regarde à la lumière, envers compris, avant de rejoindre les autres.' },
        { t: 'Obligation de roulement', x: 'Les denrées les plus anciennes se consomment d’abord. Un sachet oublié derrière les autres est un foyer en puissance.' },
        { t: 'Obligation de lavage', x: 'Rien de porté ne passe la belle saison dans une armoire. La couverture d’écurie y est soumise comme le manteau de ville.' },
        { t: 'Obligation d’aspiration', x: 'Bords de tapis, dessous de lit, fond de penderie : les endroits où l’on ne marche pas passent en priorité.' },
        { t: 'Obligation de visite annuelle', x: 'Grenier, sous-sol et sellerie se parcourent une fois l’an. Un nid vide se retire quand la nidification est achevée.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Maisons-Laffitte (78600) : la procédure accélérée',
      paras: [
        'Certains faits dispensent d’attendre : larves dans le stock d’un traiteur, tenue de concours ou robe de famille attaquée, papillons en série dans la chambre d’un nourrisson. En pareille **urgence**, nous donnons d’abord les mesures à prendre, puis nous fixons la visite.',
        'Un seul numéro, le **07 68 07 72 19**, ou WhatsApp, tous les jours et sans surcoût. Votre **exterminateur de mites** vient de Saint-Maurice avec le matériel adapté à ce que montrent vos photos.',
      ],
    },
    mairieNote: 'La **mairie de Maisons-Laffitte** ne prend pas en charge les mites d’un logement privé. Le **propriétaire** ou le **syndic** est compétent ; l’hygiène municipale peut être saisie quand un immeuble laissé à l’abandon gêne son voisinage.',
  },
}

export default fiche
