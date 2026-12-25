// Mites à Les Lilas (25/12/2026). Mites alimentaires ET mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/les-lilas.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93045', 'Les Lilas')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un voile sur la farine, un petit fourreau pâle dans la couture d’un manteau : les deux mites filent de la soie, et cette soie les trahit. Aux Lilas, nous suivons ce fil jusqu’au paquet, au tapis ou au nid qui nourrit les larves, puis nous le coupons.',
  societe: {
    titre: 'Société de désinsectisation aux Lilas (93260) : pour les mites, suivez le fil de soie',
    paras: [
      'Le papillon s’envole, la soie reste. C’est la trace la plus utile qu’une mite laisse derrière elle, et les deux espèces en produisent. La larve de **mite alimentaire** tend des filaments dans la semoule, puis tisse son cocon dans un angle. Celle de la **mite des vêtements** fabrique des tubes ou des plaques sur le lainage qu’elle dévore. Notre **société de désinsectisation** part de ce fil : son aspect et sa place disent quel insecte est là et où il mange.',
      'Aux Lilas, il y a peu de distance entre deux logements et guère plus entre deux placards. La commune loge **23 843 habitants** sur **1,26 km²** (Insee). Née en 1867 d’un lotissement tracé en étoile dans un ancien bois, elle juxtapose maisons du XIXe siècle, petits immeubles, passages et ateliers reconvertis. Moulures, lambris, vieux parquets, verrières : ce bâti offre à un cocon de quelques millimètres des creux que l’œil ne parcourt jamais.',
      'L’équipe, certifiée **Certibiocide**, vient de **Saint-Maurice** tous les jours de la semaine, week-end compris, sans majoration. Elle connaît aussi le cas du lainage troué **sans aucune soie** : il s’agit alors probablement d’un autre insecte, traité sur notre page [anthrènes aux Lilas](/anthrenes/les-lilas). Et si ce sont des coureurs bruns qui sortent la nuit sous l’évier, direction [cafards aux Lilas](/cafards/les-lilas).',
    ],
  },
  chiffres: [
    { valeur: '23 843', texte: 'habitants aux Lilas, soit 18 986 par km² : une petite ville serrée, où un cocon tient dans la moindre moulure.', source: GEO },
    { valeur: '30 à 300 jours', texte: 'pour le cycle complet de la mite alimentaire, 50 en valeur typique : une toile ancienne peut cacher plusieurs générations.', source: WIKI_EN_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements : chaque éclosion donne une larve qui file sa soie dans vos lainages.', source: UKY_609 },
    { valeur: '1,3 cm', texte: 'la longueur maximale, environ, de la larve qui mange la laine : plus petite que la tache de soie qui la cache.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites aux Lilas : cinq décors, cinq endroits où chercher la soie',
    intro: 'La ville se traverse vite, mais elle change de visage en quelques rues. Pour chaque décor, voici le support sur lequel la soie se remarque, et ce qu’elle nous apprend.',
    zones: [
      {
        nom: 'La place du Général-de-Gaulle : moulures et armoires profondes',
        texte: 'Le rond-point garde le dessin de l’**ancien bois** : des rues en étoile et, tout autour, des maisons bourgeoises. Une demeure de ce type peut compter plusieurs penderies, des tapis, des fauteuils garnis. La **mite des vêtements** y choisit ce que l’on ne touche plus. Nous glissons une lampe rasante le long des plis, sous l’assise des sièges et au revers des tapis : la soie accroche la lumière, le trou, lui, passe inaperçu.',
        photo: photoVille('les-lilas', 'place-charles-de-gaulle.jpg', 'Rond-point planté, lampadaire et demeures bourgeoises, place du Général-de-Gaulle', 'La **place du Général-de-Gaulle** : dans une maison ancienne, on cherche les mites au revers des tapis et sous les sièges.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Charles_Gaulle_-_Les_Lilas_(FR93)_-_2020-10-14_-_2.jpg'),
      },
      {
        nom: 'La rue de Paris et le Garde-Chasse : cuisines et arrière-boutiques',
        texte: 'Commerces de bouche et immeubles anciens se partagent la **rue de Paris**, de part et d’autre du **théâtre du Garde-Chasse**. Côté cuisine, le fil se voit dans l’aliment : une farine qui forme des paquets, des amandes reliées entre elles, un voile sous le couvercle. Dans une réserve professionnelle, nous vérifions aussi les plis des sacs et le dessous des palettes. Un seul lot atteint justifie de contrôler tous ses voisins.',
        photo: photoVille('les-lilas', 'garde-chasse.jpg', 'Le théâtre du Garde-Chasse et sa façade Belle Époque, rue de Paris', 'Le **théâtre du Garde-Chasse** : autour, logements et commerces de bouche ont des provisions sèches à surveiller.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_Garde_Chasse_Lilas_5.jpg'),
      },
      {
        nom: 'Les passages et les villas : du toit au jardinet',
        texte: 'Passage des Panoramas, villa des Bruyères, villa Chassagnolle : ces voies étroites desservent des maisons en cœur d’îlot. Une toiture basse, un appentis, un nid d’oiseau vide, et la mite des vêtements dispose de plumes à proximité de vos chambres. Le fil se cherche alors **en hauteur**, autour de la trappe des combles et dans les textiles rangés dessous. Nous inspectons le toit par l’intérieur quand l’accès existe.',
        photo: photoVille('les-lilas', 'villa-des-bruyeres.jpg', 'Ruelle dallée, grille verte et lanterne, villa des Bruyères', 'La **villa des Bruyères** : dans une maison en fond de ruelle, un nid abandonné peut nourrir les mites de la penderie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Bruy%C3%A8res_-_Les_Lilas_(FR93)_-_2021-05-01_-_1.jpg'),
      },
      {
        nom: 'Le fort et la tour hertzienne : les résidences du nord',
        texte: 'Le **fort**, le parc des sports et la **tour hertzienne** marquent le nord de la commune. Dans un appartement de résidence, les cachettes sont moins variées : trous d’étagère, charnières, coffre de volet, jonction du mur et du plafond. C’est là que la larve de **mite alimentaire** vient filer son cocon une fois rassasiée. Un point blanc cotonneux dans l’angle du plafond, à deux mètres du placard, compte parmi nos meilleurs indices.',
        photo: photoVille('les-lilas', 'tour-hertzienne.jpg', 'Rue en perspective avec la tour hertzienne au fond', 'La **tour hertzienne** vue d’une rue voisine : en appartement, les cocons de mites se logent en haut des murs de la cuisine.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Pantin_et_tour_hertzienne_de_Romainville.jpg'),
      },
      {
        nom: 'L’ancienne fabrique de boutons et les ateliers : grands volumes',
        texte: 'Des ateliers sont devenus des logements ou des lieux de travail. Un grand plateau mêle tout : la cuisine donne sur le salon, le dressing se réduit à un portant, le tapis occupe le milieu. Un papillon peut donc être vu loin de son foyer, et la trajectoire ne prouve rien. Nous revenons à la soie : **près des bocaux** ou **près du portant**, elle désigne le bon insecte, même quand toute la vie se tient dans une seule pièce.',
        photo: photoVille('les-lilas', 'fabrique-boutons.jpg', 'Verrière et façade de l’ancienne fabrique de boutons', 'L’**ancienne fabrique de boutons** : dans un atelier sans cloison, la soie renseigne mieux que le vol du papillon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fabrique_Boutons_Lilas_-_Les_Lilas_(FR93)_-_2021-05-03_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Deux mites, deux façons de filer : les reconnaître aux Lilas',
    intro: 'Papillon, toile, fourreau ou simple trou : quel que soit l’indice que vous avez sous les yeux, l’une de ces quatre images devrait lui ressembler.',
    items: [
      {
        nom: 'La fileuse des placards, à l’âge adulte',
        texte: 'La pyrale des fruits secs porte un manteau en deux morceaux : **gris clair** aux épaules, **cuivre** vers la pointe. À ce stade, elle ne file plus et ne s’intéresse à vos provisions que pour y placer ses œufs, de 100 à 300 par femelle. La toile que vous découvrez dans un sachet a été tissée avant, par une larve.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** adulte ne tisse pas : la toile du paquet est l’œuvre de ses larves.' },
      },
      {
        nom: 'La même, prise au piège du placard',
        texte: 'Un adulte mort, ailes à plat, au fond d’une boîte ou contre une plinthe. Servez-vous-en comme d’un repère : dans un rayon d’une étagère ou deux, cherchez des **grains accrochés les uns aux autres** et une larve claire, parfois rosée, qui mesure 12 à 14 mm. Si vous ne trouvez rien, levez les yeux : le cocon est peut-être déjà au plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : un point de départ pour chercher toile et cocons autour d’elle.' },
      },
      {
        nom: 'La fileuse des lainages, à l’âge adulte',
        texte: 'Elle tient sur l’ongle du petit doigt : **7 à 10 mm**, d’un doré uni. Sa discrétion trompe, car elle court se cacher dès qu’on éclaire. Elle ne perce aucun tissu, faute de se nourrir. Ses larves, en revanche, s’enveloppent d’un tube de soie ou s’abritent sous une plaque, et mangent la laine à l’abri.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : une adulte dorée, dont les larves vivent sous un abri de soie.' },
      },
      {
        nom: 'L’ouvrage défait : trous et crottes',
        texte: 'Sur une laine attaquée, on lit trois choses. Des **fibres rasées** ou percées ; des **grains minuscules** assortis à la couleur du tissu ; un reste de **fourreau**. Le revers d’un col ou une couture d’épaule les réunit parfois sur quelques centimètres. Il manque la soie, mais vous trouvez des dépouilles velues ? Vous tenez la signature de l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Sur ce lainage, **larves et crottes** ont laissé leur marque : cherchez la soie dans la couture la plus proche.' },
      },
    ],
  },
  local: {
    titre: 'Toile, tube, cocon : ce que la soie des mites raconte dans un logement lilasien',
    paras: [
      '**La toile dans l’aliment** marque l’endroit où la larve a mangé. Elle relie les grains, donne à la farine l’air d’avoir pris l’humidité, forme un voile en surface. Les préférences vont aux farines grossières, aux fruits secs, au chocolat, au lait en poudre, aux croquettes et aux graines pour oiseaux. Quand une toile est visible, l’aliment est perdu, et ce qui était ouvert à côté doit être examiné. C’est le bout du fil que nous préférons tenir.',
      '**Le cocon dans l’angle** marque l’endroit où la larve s’est arrêtée. Elle n’y mange plus. Aspirer les cocons du plafond est utile, mais ne dit pas d’où venaient les larves, et le paquet continue d’en fournir. Dans une cuisine ancienne des Lilas, corniches et boiseries multiplient ces refuges ; dans une cuisine récente, ce sont les caissons et leurs perçages. Le papillon en sortira si la pièce avoisine **20 °C**.',
      '**Le tube sur le lainage** marque à la fois le gîte et le couvert. La larve de la mite des vêtements reste près de ce qu’elle mange : laine, soie, fourrure, plume, feutre ou cuir. Une plaque blanchâtre au revers d’un tapis, dans le bas d’une couture ou sous un feutre de fauteuil indique donc le foyer lui-même. Les textiles portés chaque semaine sont rarement atteints, c’est l’immobilité qui fait le lit des larves.',
      '**Pas de soie du tout**, enfin, est aussi une information. Des trous nets dans un coton, une couture usée, un accroc : tout ce qui est percé n’a pas été mangé par une mite. Nous préférons vous le dire que vendre un traitement inutile. Envoyez une vue rapprochée du trou et une vue d’ensemble du vêtement ; si rien n’évoque un insecte, votre demande s’arrête là, sans frais, puisque le devis sur photo est gratuit.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites aux Lilas (93260) : remonter le fil en quatre gestes',
    etapes: [
      { t: 'Lire la soie sur vos photos', x: 'Un gros plan de la toile, du tube ou du cocon nous permet de nommer l’espèce. Le tarif suit : **dès 120 € TTC** pour une cuisine ou une penderie, sur devis gratuit pour un logement complet ou un local professionnel. Il est expliqué sur la page [prix mites](/tarifs/mites).' },
      { t: 'Remonter jusqu’au foyer', x: 'Sur place, lampe en main, le technicien relie les indices entre eux : cocons en haut, toile dans un paquet, tubes sous un tapis. Il ouvre, retourne, démonte une tablette si nécessaire, et s’arrête quand la source est identifiée.' },
      { t: 'Retirer la soie, puis traiter', x: 'L’**aspiration** enlève cocons, tubes et larves. La **vapeur sèche** complète sur le bois, les joints ou le tapis qui la tolèrent, le **froid** sur les matières fragiles. Un **insecticide** peut suivre dans les fentes uniquement, à distance des aliments, du linge et des lits.' },
      { t: 'Vérifier qu’aucun fil neuf n’apparaît', x: 'Une surface nettoyée rend toute nouvelle soie visible : c’est votre meilleur contrôle, avec les **pièges à phéromones**, qui signalent les mâles. La **garantie d’un an** prévoit un nouveau passage si besoin, et une attestation est fournie sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites aux Lilas (93260) : cinq fils à démêler',
    cas: [
      { t: 'Le voile sur la poudre d’amandes', x: 'Situation type d’un immeuble de la rue de Paris. Le sachet, pincé par une épingle, montre une pellicule en surface. Nous le sortons du logement, contrôlons farines, chocolat et fruits secs de la même étagère, aspirons les perçages et traitons les fentes du caisson.' },
      { t: 'La plaque blanche sous le fauteuil', x: 'Dans une maison proche de la place, un fauteuil garni de laine repose sur un tapis ancien. Imaginons que la soie se trouve entre les deux. L’envers du siège et le tapis sont aspirés, puis passés à la vapeur sèche si les matières le permettent.' },
      { t: 'Des points cotonneux au plafond', x: 'La cuisine paraît propre, les bocaux sont fermés, et des cocons décorent l’angle du mur. Le foyer peut être un aliment sorti depuis, ou un autre auquel on ne pense pas : thé, épices, croquettes, bouquet d’épis séchés. Nous retirons les cocons et passons cette liste en revue.' },
      { t: 'Les lainages d’un atelier partagé', x: 'Une créatrice garderait feutres et lainages sur un portant, au milieu d’un ancien atelier. Des tubes de soie apparaissent dans les plis d’un rouleau. On isole la pièce atteinte, on examine les autres une à une, on choisit le froid ou le nettoyage à sec, puis on traite le sol et les plinthes.' },
      { t: 'Le trou sans le moindre fil', x: 'Un pull percé, une photo, et pas de soie visible. Nous cherchons des mues velues, demandons la composition du tricot et l’endroit du trou. Selon la réponse, l’affaire part vers l’anthrène, vers une simple usure, ou vers un traitement de la penderie.' },
    ],
  },
  quiPaie: {
    titre: 'Les mites aux Lilas : au bout du fil, qui paie le traitement ?',
    paras: [
      'Suivre la soie sert aussi à répondre à cette question. Si elle mène à votre paquet de farine ou à votre écharpe, la dépense est **pour vous**, comme pour l’entretien courant du logement. C’est le cas le plus simple, en location comme en propriété.',
      'Des cocons poussiéreux derrière une étagère que vous n’avez jamais remplie mènent, eux, à l’occupation précédente. Le propriétaire doit remettre un bien sans infestation de nuisibles ni de parasites, selon l’article 6 de la **loi n° 89-462**, et un **logement décent** ne saurait en être envahi, rappelle service-public.fr. Prévenez-le par courrier, sans jeter vos preuves.',
      'Quand le fil passe par des combles communs, un nid sous la toiture ou un local partagé, prévenez le **syndic**. Le traitement des insectes dans les parties communes est une charge que le bailleur peut répercuter. Notre article [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie) donne la marche à suivre et les courriers à garder.',
    ],
  },
  faq: [
    { q: 'J’ai trouvé des fils dans ma farine aux Lilas : est-ce une mite ?', a: 'C’est très probable. La larve de la mite alimentaire laisse une toile qui agglomère les grains. Étalez une cuillerée sur une assiette sombre : une petite chenille blanc sale ou rosée confirmera. L’aliment est à jeter, et ses voisins à contrôler.' },
    { q: 'Combien coûte l’intervention d’une société contre les mites aux Lilas ?', a: 'Notre tarif part de **120 € TTC** pour une pièce, cuisine ou penderie. Au-delà, un devis gratuit est établi à partir de vos photos. Tout est détaillé sur notre page [tarifs du traitement des mites](/tarifs/mites).' },
    { q: 'Ma maison près de la place du Général-de-Gaulle a des moulures : faut-il les traiter ?', a: 'Il faut d’abord les regarder. Un cocon s’y loge facilement et se retire à l’aspirateur muni d’une brosse douce. Le traitement des fentes se décide ensuite, selon l’état du bois ou du plâtre et l’étendue de l’infestation.' },
    { q: 'J’habite un ancien atelier sans cloisons : comment savoir d’où viennent les papillons ?', a: 'Pas en suivant leur vol. Cherchez la soie : dans les aliments secs d’un côté, sur les lainages, les feutres et l’envers du tapis de l’autre. La couleur des ailes donne la réponse finale, uniforme et dorée ou en deux teintes.' },
    { q: 'Une maison de passage avec un nid d’oiseau sous le toit peut-elle avoir des mites ?', a: 'Oui, un nid abandonné offre des plumes aux larves de la mite des vêtements. Nous contrôlons la trappe des combles et les textiles rangés au-dessous. Tant que des oiseaux l’occupent, nous n’y touchons pas.' },
    { q: 'Les commerces de la rue de Paris peuvent-ils transmettre des mites aux logements du dessus ?', a: 'Un papillon peut passer par une porte ou une cour, dans un sens comme dans l’autre. Rien ne permet de l’affirmer sans avoir vu le foyer. Nous commençons chez celui qui appelle, puis nous élargissons avec l’accord du syndic si les indices y conduisent.' },
    { q: 'Venez-vous dans une copropriété proche du fort ou du parc des sports ?', a: 'Oui, dans toute la commune, à la demande d’un occupant, d’un conseil syndical ou d’un gestionnaire. Pour les parties communes, l’accord du syndic est nécessaire. Précisez les codes d’accès au moment du rendez-vous.' },
    { q: 'Mes pulls sont troués mais je ne vois pas de soie : mite ou anthrène aux Lilas ?', a: 'Plutôt anthrène si vous trouvez des peaux velues et vides. Plutôt mite si, en cherchant mieux, un tube ou une plaque apparaît dans une couture. Les deux pages se complètent : celle-ci et [anthrènes aux Lilas](/anthrenes/les-lilas).' },
    { q: 'À quoi ressemble un cocon de mite alimentaire ?', a: 'À une petite masse de soie blanchâtre, fixée dans un angle, un perçage ou un repli. La larve y entre après avoir quitté l’aliment. Aspirez-le, videz l’aspirateur dehors, puis cherchez l’aliment, qui se trouve rarement au même endroit.' },
    { q: 'Suffit-il d’enlever la toile et de garder le reste du paquet ?', a: 'Non. Des œufs et de jeunes larves peuvent s’y trouver encore, et l’aliment est souillé. Le contenu part dans un sac fermé, hors du logement. Nettoyez ensuite l’emplacement avant d’y reposer quoi que ce soit.' },
    { q: 'Que faire d’un manteau couvert de fourreaux de soie ?', a: 'L’enfermer dans un sac étanche, puis choisir selon l’étiquette : nettoyage à sec, lavage à chaud, ou froid pendant deux semaines au moins. Retirer les fourreaux à la main ne suffit pas, car les œufs restent dans les coutures. La penderie, elle, demande son propre traitement.' },
    { q: 'La soie d’un foulard attire-t-elle les mites ?', a: 'Oui, la soie est une fibre animale, tout comme la laine, la fourrure et la plume. Un foulard propre, manipulé de temps en temps, est moins exposé qu’une étole tachée de transpiration oubliée dans un tiroir.' },
    { q: 'Faut-il traiter toute la maison dès que l’on trouve un tube de soie ?', a: 'Non. La larve reste près de sa nourriture, ce qui permet de circonscrire la zone. Nous contrôlons les autres pièces à lainages et nous ne les traitons que si nous y trouvons des indices.' },
    { q: 'Les mites filent-elles aussi en hiver ?', a: 'Dans un logement chauffé, oui. La mite alimentaire s’y reproduit même en hiver, et les larves de la mite des vêtements continuent de manger tant que la chaleur s’y prête. Une toile neuve en février n’a rien d’exceptionnel.' },
    { q: 'Un sachet parfumé dans la penderie empêche-t-il les larves de s’installer ?', a: 'N’y comptez pas. L’université du Kentucky juge le cèdre rarement efficace, et un parfum ne détruit pas des larves abritées sous leur soie. Laver, aspirer et surveiller restent les seuls gestes solides, avant ou après un traitement.' },
    { q: 'Mes enfants peuvent-ils toucher cette soie ?', a: 'Mieux vaut l’éviter et se laver les mains. Les mites ne piquent pas et ne sont pas connues pour transmettre une maladie, mais celle des vêtements peut déclencher des réactions allergiques. Un avis médical s’impose en cas de gêne.' },
    { q: 'Comment préserver un tapis ancien pendant le traitement ?', a: 'Nous testons d’abord la réaction de la teinture. Selon le résultat, l’aspiration des deux faces est complétée par la vapeur sèche ou par le froid, en emballage étanche pendant deux semaines au moins. Aucun insecticide n’est pulvérisé sur la laine.' },
    { q: 'Travaillez-vous en soirée aux Lilas ?', a: 'Oui, le soir, le samedi et le dimanche, au même tarif. Si le véhicule doit passer inaperçu dans une rue étroite, demandez-nous un véhicule banalisé. Le numéro est le **07 68 07 72 19**.' },
    { q: 'Quelles villes proches des Lilas traitez-vous contre les mites ?', a: 'Toutes celles qui l’entourent : [Bagnolet](/mites/bagnolet), [Le Pré-Saint-Gervais](/mites/le-pre-saint-gervais), [Pantin](/mites/pantin), [Romainville](/mites/romainville), [Paris 19e](/mites/paris-19) et [Paris 20e](/mites/paris-20). Pour le reste de la région, voyez la page [élimination des mites](/services/mites).' },
    { q: 'Quelle photo envoyer pour que vous reconnaissiez la bonne mite ?', a: 'Un gros plan net de la soie ou de l’insecte, puis une vue du placard ou du vêtement entier. Posez une pièce de monnaie à côté pour l’échelle. Avec ces deux images, notre **exterminateur** peut vous répondre et chiffrer le traitement.' },
  ],
  faqComplete: true,
  sources: [GEO, wiki('Les Lilas', 'histoire du lotissement, fort, rue de Paris, Garde-Chasse'), UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites aux Lilas (93260) : le fil conducteur en sept points',
      points: [
        '**La soie** est l’indice commun aux deux mites, et le plus fiable.',
        '**Dans un aliment**, elle désigne la mite alimentaire ; **sur un lainage**, la mite des vêtements.',
        '**Pas de soie** mais des mues velues : pensez à l’anthrène.',
        '**Le cocon au plafond** n’est pas le foyer, il montre que celui-ci existe.',
        '**Notre traitement** réunit aspiration, vapeur sèche, froid et insecticide ciblé si nécessaire.',
        '**Le prix** démarre à 120 € TTC la pièce, devis gratuit ([tarifs](/tarifs/mites)).',
        '**En cas d’urgence**, nous répondons tous les jours, et la garantie dure un an.',
      ],
    },
    barometre: 'Les durées, les tailles et le nombre d’œufs viennent des sources publiques indiquées en fin de page. Deux photos se ressemblent encore ? Lisez [comment distinguer la mite alimentaire de la mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'De la soie, mais dans un angle de fenêtre ou autour d’une plante ? Ce n’est pas forcément une mite : faites le point avec [notre outil d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Couper le fil : cinq moyens de traitement anti-mites, et ce que chacun atteint',
      intro: 'La soie protège les larves et masque les œufs. Chaque méthode doit donc être jugée sur ce qu’elle atteint réellement, une fois le voile levé.',
      items: [
        { t: 'Aspirer pour enlever l’abri', x: 'Tubes, toiles et cocons partent avec leur occupant. C’est le premier geste, sur l’étagère comme sur le tapis, avec un sac fermé et sorti juste après.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Elle agit au contact, dans les joints, les fissures du bois et l’épaisseur d’un tapis. Un vernis fragile ou une teinture instable l’excluent, d’où l’essai préalable.' },
        { t: 'Refroidir longtemps', x: 'Le textile est mis en sac étanche puis gardé entre −18 et −20 °C pendant deux semaines au minimum. Lent, mais doux pour la fibre.' },
        { t: 'Traiter les fentes', x: 'L’insecticide professionnel va là où l’embout ne passe pas : arrière de plinthe, caisson, interstice de parquet. Il ne touche ni aliment, ni vêtement, ni matelas.' },
        { t: 'Poser un témoin', x: 'Le piège à phéromones capte des mâles adultes. Il nous dit si le cycle est rompu ; il n’a aucune prise sur les larves sous leur soie.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation minutieuse pour les logements des Lilas',
      items: [
        { t: 'Le souci du détail', x: 'Une corniche, un ourlet, un perçage de caisson : nous cherchons à l’échelle de l’insecte.' },
        { t: 'Le respect des matières', x: 'Bois ancien, tapis de laine, étole de soie : la méthode est choisie après examen du support.' },
        { t: 'La franchise', x: 'Un trou d’usure n’est pas une infestation. Si vos photos ne montrent aucune mite, nous vous le disons.' },
        { t: 'Un prix fixé avant la visite', x: 'Dès 120 € TTC pour une pièce, sans majoration le soir ou le dimanche.' },
        { t: 'Des gestes certifiés', x: 'Nos techniciens détiennent le Certibiocide et réservent le produit aux endroits où il sert.' },
        { t: 'Un document pour vos échanges', x: 'L’attestation mentionne l’espèce et les pièces traitées, pour un bailleur, un syndic ou un contrôle.' },
      ],
    },
    attente: {
      titre: 'Vous avez trouvé de la soie aux Lilas ? Les gestes à faire avant notre arrivée',
      faire: [
        'Laisser une **toile** ou un **cocon** en place, au moins le temps d’une photo.',
        'Inspecter les **coutures** et les revers avec la lampe du téléphone.',
        'Fermer dans un sac les **aliments filés** et les sortir.',
        'Mettre à part les pièces de **laine, soie, feutre et plume** à contrôler.',
        'Dégager le bord des **tapis** et l’arrière des sièges.',
      ],
      eviter: [
        'Gratter les cocons à **main nue** au-dessus de la vaisselle.',
        'Rincer l’étagère à **grande eau** : les perçages restent pleins.',
        'Ranger le manteau suspect dans la **penderie d’une autre pièce**.',
        'Remettre en service de vieilles **boules antimites** au paradichlorobenzène.',
        'Diffuser un **insecticide** sur les vêtements ou le lit.',
      ],
      note: 'Votre indice est sur un textile ? L’article [mites des vêtements : d’où viennent-elles et comment les traiter](/blog/mites-vetements-origine-traitement-prevention) vous aidera à préparer la visite.',
    },
    tarifsIntro: 'Aux Lilas, le prix dépend du nombre de pièces où la soie est présente et des matières à préserver. Une photo nous suffit en général pour chiffrer le traitement contre les mites avant tout déplacement.',
    garantie: {
      titre: 'Un fil neuf après le traitement ? La garantie anti-mites d’un an aux Lilas',
      paras: [
        'Après notre passage, les surfaces sont débarrassées de leur soie. Vous avez ainsi un repère facile : regardez une fois par quinzaine l’étagère, l’angle du plafond et le col du manteau. Un papillon tardif, né d’un cocon resté caché, peut encore apparaître.',
        'De la soie fraîche, en revanche, signifie qu’une larve est active. Photographiez-la et contactez-nous : la garantie couvre **un an**, avec un nouveau passage si besoin. Nous comptons sur vous pour tenir les produits secs en bocaux et pour ne pas remettre au placard un lainage non nettoyé.',
      ],
    },
    pros: {
      titre: 'Théâtre, ateliers, commerces des Lilas : protéger costumes, feutres et farines des mites',
      intro: 'La ville mêle scène, artisanat et commerce de proximité. Nous adaptons les horaires et la méthode à chaque activité, toujours sur devis ([intervention chez les professionnels](/professionnels)).',
      items: [
        { t: 'Scènes et loges', x: 'Costumes de laine, plumes et feutres sont examinés aux coutures, puis triés selon qu’ils supportent la chaleur, le froid ou le nettoyage à sec.' },
        { t: 'Ateliers de création', x: 'Un rouleau atteint est isolé, le reste du stock contrôlé, le sol et les fentes traités. Aucune matière première ne reçoit d’insecticide.' },
        { t: 'Boulangeries, épiceries, restaurants', x: 'Nous cherchons la toile dans les plis des sacs et sous les étagères. Le règlement (CE) n° 852/2004 exige des locaux protégés des nuisibles, et l’attestation documente votre démarche.' },
        { t: 'Cabinets et bureaux', x: 'Tapis, sièges en laine et réserve de la cuisine partagée font l’objet d’une visite unique, en dehors des heures de présence.' },
      ],
    },
    prevention: {
      titre: 'Ne plus leur donner de quoi filer : cinq habitudes anti-mites aux Lilas',
      items: [
        { t: 'Le contrôle de la cuillère', x: 'Avant d’utiliser une farine ouverte depuis longtemps, soulevez-en un peu : si la cuillère ramène un filament, arrêtez tout.' },
        { t: 'Le bocal transparent', x: 'Il enferme l’aliment et laisse voir la moindre toile. Un double avantage, sans démonter le placard.' },
        { t: 'Le revers du tapis', x: 'Soulevez un angle à chaque grand ménage, aspirez les deux faces et le sol dessous.' },
        { t: 'Le manteau au repos', x: 'Lavé ou nettoyé à sec, puis rangé fermé, il ne garde ni sueur ni œufs. Une écharpe oubliée dans une manche compte aussi.' },
        { t: 'Les corniches et les angles', x: 'Un coup de brosse d’aspirateur en hauteur retire les cocons isolés et vous alerte tôt sur ceux qui se multiplient.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites aux Lilas (93260) : ne tirez pas sur le fil tout seul',
      paras: [
        'Une collection de costumes à la veille d’une représentation, un stock de farine voilé, une armoire entière à passer en revue : certaines découvertes demandent une réponse rapide. Notre service d’**urgence** répond sept jours sur sept, au tarif de la semaine.',
        'Téléphonez au **07 68 07 72 19** ou postez votre photo sur WhatsApp. Vous saurez quelle mite vous avez trouvée, quoi mettre à l’écart, quel traitement prévoir et quand un **exterminateur** peut passer aux Lilas.',
      ],
    },
    mairieNote: 'Aux Lilas, la **mairie** ne traite pas les mites d’un logement privé. Voyez avec votre **propriétaire** ou votre **syndic**, selon l’endroit où mène le fil ; les services municipaux d’hygiène interviennent pour l’insalubrité.',
  },
}

export default fiche
