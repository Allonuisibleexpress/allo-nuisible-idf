// Mites à Paris 7e (25/12/2026). Angle : la visite de l’appartement, pièce par pièce, de l’entrée à la cave.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-7.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75107', 'Paris 7e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Entrée, office, salon, chambres, cave : dans un appartement du 7e, chaque pièce offre aux mites un repas différent. Nous faisons le tour avec vous, une porte après l’autre, jusqu’à celle où vivent les larves. C’est là, et pas ailleurs, que commence le traitement.',
  societe: {
    titre: 'Société de désinsectisation à Paris 7e (75007) : les mites, une pièce après l’autre',
    paras: [
      'Un papillon traverse le salon. Vient-il de la cuisine, où il a grandi dans un paquet de semoule, ou du placard de l’entrée, où il est né dans un col de manteau ? Tout dépend de la réponse. La **mite alimentaire** ne touche pas aux tissus, la **mite des vêtements** ignore la farine, et le traitement de l’une ne fait rien à l’autre. Voilà pourquoi notre **société de désinsectisation** commence, à Paris 7e, par une visite complète du logement.',
      'L’arrondissement compte **48 015 habitants** sur **4,08 km²** (Insee), des Invalides au Champ-de-Mars, du Gros-Caillou à Saint-Thomas-d’Aquin. Immeubles haussmanniens avec caves, hôtels particuliers avec jardin, logements récents à l’emplacement de l’ancien hôpital Laennec : la visite n’a pas la même longueur partout, mais elle suit le même principe. On regarde d’abord où le papillon se pose, puis ce qu’il y a à manger dans un rayon proche.',
      'Vous avez affaire à des techniciens **Certibiocide**, partis de **Saint-Maurice**, disponibles 7 jours sur 7 sans majoration le soir ni le week-end. Ils savent aussi reconnaître le voisin de tapis de la mite, un petit coléoptère dont la larve porte des poils : son cas est traité sur la page [anthrènes à Paris 7e](/anthrenes/paris-7). Un insecte qui file sous l’évier au lieu de voler appelle une autre lecture, celle des [cafards à Paris 7e](/cafards/paris-7).',
    ],
  },
  chiffres: [
    { valeur: '48 015', texte: 'habitants vivent dans le 7e, sur 4,08 km². La densité, 11 754 habitants au km², reste modérée pour Paris, mais les murs mitoyens ne manquent pas.', source: GEO },
    { valeur: '20 °C', texte: 'environ : la chaleur qu’il faut au papillon de la mite alimentaire pour sortir de son cocon. Un appartement chauffé la fournit tout l’hiver.', source: WIKI_PLODIA },
    { valeur: '1,3 cm', texte: 'à peu près, pour une larve de mite des vêtements au terme de sa croissance. Blanc crème, elle se confond avec une laine claire.', source: UKY_609 },
    { valeur: '4 jours', texte: 'au congélateur, à −18 °C : le délai indiqué pour assainir un petit sac de graines avant de le remettre en bocal.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Paris 7e : par quelle pièce commencer, du Gros-Caillou à la rue du Bac ?',
    intro: 'Le plan d’un logement oriente la recherche plus sûrement que son adresse. Voici, pour cinq secteurs du 7e, la pièce que nous voulons voir en premier, et pourquoi celle-là.',
    zones: [
      {
        nom: 'Rue Cler et Gros-Caillou : la cuisine d’abord',
        texte: 'Primeurs, fromagers, boulangeries et restaurants se suivent **rue Cler**, au pied d’immeubles anciens. Si vous rentrez avec un sachet d’amandes ou de semoule, il peut héberger des œufs invisibles à l’œil. Nous ouvrons donc la **cuisine** avant toute autre porte : tiroirs, dessus des meubles hauts, casier à épices. Les **farines à grosse mouture** passent en tête de l’examen, car la mite alimentaire les préfère aux plus fines.',
        photo: photoVille('paris-7', 'rue-cler.jpg', 'Une rue commerçante et ses immeubles dans le quartier du Gros-Caillou', 'La **rue Cler** : au-dessus des commerces de bouche, l’inspection anti-mites débute par les placards de cuisine.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1200290_Paris_VII_rue_Cler_rwk.jpg'),
      },
      {
        nom: 'École-Militaire et avenue de Breteuil : le dressing',
        texte: 'De grands immeubles mansardés bordent l’**avenue de Breteuil** et ses arbres taillés. Dans un logement où le **dressing** est une pièce à part entière, la lumière y entre peu et les housses s’accumulent vite. La mite des vêtements fuit le jour : elle y trouve son compte. Nous sortons les cintres un par un et passons la main dans les plis, en insistant sur les revers et le dessous des cols.',
        photo: photoVille('paris-7', 'promenade-avenue-de-breteuil.jpg', 'La double rangée d’arbres taillés de l’avenue de Breteuil, un monument blanc au centre de la place et le dôme doré des Invalides au fond, entre des immeubles mansardés', 'L’**avenue de Breteuil** : un dressing sans fenêtre offre aux mites des vêtements l’obscurité qu’elles recherchent.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1030335_Paris_VII-XV_Avenue_de_Breteuil-jardin_rwk.JPG'),
      },
      {
        nom: 'Rue du Bac et faubourg Saint-Germain : le salon',
        texte: 'Autour de la **rue du Bac**, de la rue de Grenelle et de la rue de Varenne, les hôtels particuliers voisinent avec de grands immeubles. Quand un **salon** réunit tapis de laine, coussins de plumes et fauteuils garnis, il peut nourrir des larves pendant des mois sans qu’une seule penderie soit touchée. Nous retournons les tapis par le bord, puis nous glissons une lampe sous les meubles bas que l’on ne déplace pas.',
        photo: photoVille('paris-7', 'rue-du-bac.jpg', 'La rue du Bac et ses immeubles en pierre de taille', 'La **rue du Bac** : dans un salon, le bord d’un tapis caché sous un meuble est le premier endroit à soulever.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Bac_-_Paris_VII_(FR75)_-_2021-08-07_-_1.jpg'),
      },
      {
        nom: 'Autour des Invalides : la cave et les annexes',
        texte: 'Près de l’**esplanade**, les immeubles sont grands et leurs sous-sols aussi. Un tapis descendu « en attendant », une malle de couvertures, un manteau que l’on ne met plus : si vous gardez de la laine en **cave**, mentionnez-la dès l’appel. Un **vieux tapis** entreposé en bas figure parmi les sources d’infestation citées par l’université du Kentucky, et le traitement de l’étage n’y changerait rien.',
        photo: photoVille('paris-7', 'dome-des-invalides.jpg', 'Le dôme doré des Invalides et sa façade sud, au-dessus des pelouses et des arbustes taillés', 'Le **dôme des Invalides** : dans les immeubles voisins, la cave fait partie de la visite au même titre que la chambre.', 'Maksim Sokolov', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:South_facade_of_D%C3%B4me_des_Invalides.jpg'),
      },
      {
        nom: 'Champ-de-Mars et quais : les pièces fermées',
        texte: 'Entre la **tour Eiffel**, l’avenue de Suffren et les berges où s’amarrent des bateaux, un logement peut servir de pied-à-terre ou de location de passage. Quand il reste clos, personne ne remarque les premiers papillons. Nous passons donc en revue la **chambre d’amis**, le placard du couloir, le buffet garni pour les séjours suivants. À bord d’un bateau habité, la cambuse et les coffres à couvertures reçoivent la même attention.',
        photo: photoVille('paris-7', 'port-de-suffren.jpg', 'Les berges de Seine et des bateaux amarrés, au pied de la tour Eiffel', 'Le **port de Suffren** : pied-à-terre ou bateau, un lieu occupé par intermittence laisse aux mites le temps de se développer.', 'Victor Grigas', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_75007_Port_de_Suffren_Vedettes_de_Paris_20140624.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Paris 7e : la pièce où vous les voyez donne déjà un indice',
    intro: 'Un papillon peut s’égarer d’une pièce à l’autre, une larve bien moins. Comparez votre trouvaille à ces quatre images, en notant à chaque fois l’endroit exact où elle se tenait.',
    items: [
      {
        nom: 'Côté cuisine : deux teintes sur la même aile',
        texte: 'Posée sur un carreau ou une porte de placard, la **pyrale des fruits secs** se trahit par son dessin : une base **gris pâle**, une extrémité **couleur cuivre**. Le repas de ses larves se trouve à quelques pas : noix, légumineuses, cacao, café, pâtes ou thé. Un seul individu mérite déjà que l’on ouvre les paquets.',
        photo: { ...PH_PYRALE, legende: 'Une **mite alimentaire** adulte : son aile à deux teintes désigne la cuisine comme première pièce à fouiller.' },
      },
      {
        nom: 'Sur le rebord d’une fenêtre : l’individu sec',
        texte: 'On le balaie sans y penser, et c’est dommage, car il livre un renseignement. Même raide et poussiéreux, il garde sa **cassure de couleur**. Combien en comptez-vous ? L’université du Kentucky le rappelle : **plus les insectes sont abondants, plus l’infestation est ancienne**. Trois cadavres sur un rebord justifient une recherche dans tout l’office.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : avant de la balayer, comptez combien il y en a et photographiez-les.' },
      },
      {
        nom: 'Dans l’entrée ou la chambre : un éclat blond',
        texte: 'Vous décrochez un manteau, quelque chose de **doré** glisse vers le fond du placard. La **mite des vêtements** mesure 7 à 10 mm et préfère disparaître que tourner autour d’une ampoule. L’adulte n’avale rien de sa vie. Ce sont les descendants qu’il faut chercher, dans la laine, le feutre d’un chapeau, la plume d’un coussin ou le cuir.',
        photo: { ...PH_TINEOLA, legende: 'Une **mite des vêtements** : blonde, petite, elle se réfugie au fond du placard dès que la porte s’ouvre.' },
      },
      {
        nom: 'Sur une étoffe : ce que laissent les larves',
        texte: 'Le trou est la fin de l’histoire. Avant lui, il y a des **plaques ou des tubes de soie** collés à la fibre et des grains minuscules, **de la teinte du tissu mangé**. Une laine bleue donne des crottes bleues : ce détail départage la mite d’un simple accroc. Des mues poilues, sans aucun fil, font pencher vers l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé** : les grains sombres et les fils de soie comptent autant que le trou lui-même.' },
      },
    ],
  },
  local: {
    titre: 'Ce qu’un appartement du 7e offre aux mites, de l’office à la chambre d’amis',
    paras: [
      'Commençons par **l’office**. Avec le marché de Breteuil, avenue de Saxe, les jeudis et samedis, et les étals de la rue Cler, les occasions d’acheter fruits secs et farines ne manquent pas. L’insecte peut se trouver dans un paquet avant même votre achat. Une fois sur l’étagère, il ne lui faut qu’un emballage entrouvert. Au bout de quelques semaines, la larve repue quitte la nourriture et grimpe : c’est au ras du **plafond**, dans l’angle, que l’on repère ses cocons.',
      'Passons au **salon**. Un tapis de laine que l’on aspire toutes les semaines au centre peut être dévoré sur ses bords, là où un canapé le recouvre. Les larves de la mite des vêtements vivent dessous, au calme. Si votre appartement a du parquet, le traitement doit aussi passer entre les lames, là où un balai ne va pas. Une belle pièce entretenue peut donc être touchée : ce n’est pas la propreté générale qui compte, c’est le **coin oublié**.',
      'Viennent les **chambres et le dressing**. Un vêtement que l’on porte régulièrement est rarement attaqué, celui que l’on garde pour une cérémonie l’est davantage. La sueur laissée sur un col guide les larves. Le cycle s’étire d’**un mois à deux ans** selon les conditions : les trous d’aujourd’hui peuvent raconter une ponte de l’an dernier. D’où cette question que nous posons toujours : quelle armoire n’a pas été vidée depuis longtemps ?',
      'Restent les **annexes** : cave, chambre de service, débarras, jardin d’hôtel particulier avec ses appentis. Un nid d’oiseau abandonné sous une corniche contient des plumes, un sac de graines pour les mésanges contient de quoi élever des mites alimentaires. L’un et l’autre peuvent alimenter le logement depuis l’extérieur. Tant que ces endroits n’ont pas été ouverts, l’enquête n’est pas finie.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Paris 7e (75007) : le parcours du technicien chez vous',
    etapes: [
      { t: 'Avant d’entrer : la photo et le plan', x: 'Une image de l’insecte ou du dégât, plus la liste des pièces où vous l’avez croisé, et nous savons déjà vers laquelle nous diriger. Le tarif part de **120 € TTC pour une pièce** ; un appartement complet fait l’objet d’un devis gratuit ([barème contre les mites](/tarifs/mites)). L’accès se règle avec le gardien si vous le souhaitez.' },
      { t: 'La tournée des pièces', x: 'Lampe rasante et miroir en main, nous allons de l’endroit où l’on voit des papillons vers celui où l’on trouve des **larves**. Paquets, dessous d’étagère, bords de tapis, ourlets, coffres : ce qui est sain est mis de côté, ce qui est douteux est isolé sous sac.' },
      { t: 'Le traitement du foyer', x: 'Embout fin dans les fentes, puis **vapeur sèche** sur les surfaces qui l’acceptent. Un lainage délicat part au froid. Si les larves se sont éparpillées, un **insecticide professionnel** complète le travail dans les interstices et derrière les plinthes, denrées et étoffes sorties de la pièce au préalable.' },
      { t: 'La porte que l’on referme', x: 'Nous vous montrons ce qui a été trouvé, où, et ce qu’il faut changer dans le rangement. Un **piège à phéromones** reste sur place comme témoin. L’attestation est remise à la demande, et la **garantie d’un an** prévoit un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 7e (75007) : cinq pièces, cinq situations types',
    cas: [
      { t: 'La cuisine : une boîte de thé jamais finie', x: 'Imaginons un placard propre, des bocaux partout, et des papillons quand même. Le thé en vrac, les épices et le cacao passent pour des produits sans histoire ; ils figurent pourtant au menu de la mite alimentaire. Nous rouvrons ces boîtes-là, puis nous aspirons les trous qui portent les taquets d’étagère.' },
      { t: 'L’entrée : le placard à manteaux', x: 'Situation type : un caban, deux écharpes, un chapeau de feutre, et un petit papillon blond à chaque ouverture. Le vêtement atteint est rarement celui que l’on met. Tout sort, tout est trié, les textiles rejoignent le lavage à chaud ou le pressing, et le placard vide reçoit son traitement.' },
      { t: 'Le salon : un bord de tapis dégarni', x: 'Le canapé pivote pour un ménage et la laine manque sur dix centimètres. Dans ce cas de figure, nous examinons l’envers, le sol, le bas des rideaux et les sièges garnis. Le traitement s’adapte : aspiration des deux faces, vapeur si la teinture tient, froid dans le cas contraire : la fibre décide, pas l’habitude.' },
      { t: 'La chambre d’amis : des couvertures oubliées', x: 'Elles attendent le prochain invité au fond d’un coffre. Supposons que les larves s’y soient installées : la chambre est vide, donc le traitement y est simple, mais les couvertures ont peut-être voyagé vers d’autres lits. Nous suivons leur trajet avant de conclure.' },
      { t: 'La loge ou le local de service', x: 'Un sac de croquettes, des graines pour oiseaux, un vieux tapis de hall roulé : un local partagé peut réunir les deux mites. Le traitement se prépare alors avec le **syndic**, qui décide pour les parties communes, et les logements voisins sont prévenus.' },
    ],
  },
  quiPaie: {
    titre: 'Pièce privative, partie commune, meublé : qui paie contre les mites dans le 7e ?',
    paras: [
      'Traçons la frontière à la porte palière. **À l’intérieur**, un paquet contaminé ou un pull rangé sans lavage relèvent de celui qui habite les lieux, locataire ou propriétaire. Il commande et règle le traitement, comme il entretient sa cuisine.',
      '**À la remise des clés**, la règle s’inverse. L’article 6 de la loi du 6 juillet 1989 veut que le bailleur livre un logement sans infestation d’espèces nuisibles et parasites, et l’absence d’animaux nuisibles entre dans la définition du logement décent donnée par service-public.fr. En meublé, regardez de près tapis, coussins et rideaux le jour de l’état des lieux : ce sont les biens du propriétaire.',
      '**Au-delà du palier**, cave commune, combles et loge dépendent de la copropriété. Le syndic mandate l’entreprise, et la désinsectisation de ces espaces fait partie des charges que le bailleur peut récupérer. Notre compte rendu dit dans quelle pièce se trouvait le foyer, ce qui met fin à bien des discussions. Pour les cas litigieux : [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’achète mes fruits secs rue Cler ou au marché de Breteuil : dois-je les mettre au congélateur ?', a: 'Pour un petit sachet, c’est une précaution simple : **quatre jours à −18 °C**, puis un bocal qui ferme bien. Cela ne met en cause aucun commerçant. L’insecte peut entrer dans la chaîne à n’importe quelle étape, et il est invisible au stade de l’œuf.' },
    { q: 'Je vois des mites dans le salon et nulle part ailleurs : quelle espèce est-ce ?', a: 'Regardez l’aile. Bicolore, le papillon s’est échappé de la cuisine et il s’est perdu. Dorée et unie, il vit peut-être sous votre tapis ou dans un fauteuil garni. Cet article compare [les deux mites, critère par critère](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Quel est le prix pour faire traiter une cuisine à Paris 7e ?', a: 'À partir de **120 € TTC** pour une pièce. Si l’inspection révèle un second foyer dans une chambre ou à la cave, nous vous le disons et nous chiffrons avant de continuer, sans rien engager à votre place ([détail des tarifs](/tarifs/mites)).' },
    { q: 'Mon appartement donne sur un jardin d’hôtel particulier : les mites entrent-elles par la fenêtre ?', a: 'C’est rarement l’explication la plus simple. Cherchez d’abord un paquet, un tapis ou une plume à l’intérieur. Côté jardin, deux choses méritent un regard : un nid abandonné contre la façade et une réserve de graines pour oiseaux dans un abri.' },
    { q: 'Pouvez-vous passer par le gardien de l’immeuble ?', a: 'Oui, avec votre accord. Nous convenons avec lui de l’heure et de l’accès à la cave, sans préciser l’objet de la visite. Un véhicule sans inscription est possible si vous le demandez.' },
    { q: 'J’ai un pied-à-terre près du Champ-de-Mars : comment le laisser entre deux séjours ?', a: 'Sans denrée entamée, d’abord : on emporte ou on jette. Les lainages partent propres dans des housses closes, les tapis sont aspirés dessous comme dessus. Un piège témoin posé avant le départ vous renseignera au retour sur l’activité des mâles.' },
    { q: 'Les mites peuvent-elles s’installer sur un bateau amarré aux berges ?', a: 'Oui, si l’on y garde des provisions sèches ou des couvertures de laine. L’espace réduit facilite l’inspection : coffres, cambuse, dessous de matelas. Signalez-nous le mode de chauffage et l’aération, car nous en tenons compte pour choisir la méthode.' },
    { q: 'Les mites d’un ministère, d’une ambassade ou de bureaux du 7e se traitent-elles comme chez un particulier ?', a: 'La recherche est la même, l’organisation change : badge, horaires, interlocuteur unique. Moquettes, tapis et tentures sont inspectés hors présence du public, et le traitement suit le même horaire. Le devis se fait sur photos ou après visite, et une attestation est remise.' },
    { q: 'Qu’est-ce qui bouge dans l’angle de mon plafond ?', a: 'Très probablement une larve de mite alimentaire, blanc sale ou rosée, longue de **12 à 14 mm**. Elle a fini de manger et cherche un coin pour tisser son cocon. La retirer ne suffit pas : son garde-manger se trouve plus bas, et d’autres y sont encore.' },
    { q: 'Mon chien a son sac de croquettes dans la buanderie : est-ce un foyer possible ?', a: 'Oui, les croquettes sont sur la liste des aliments appréciés, comme le lait en poudre ou le chocolat. Versez-les dans un bac fermé et inspectez le fond du sac à la lumière. Fils et grumeaux signent la présence de larves : isolez le tout.' },
    { q: 'Faut-il vider tous les placards avant votre venue ?', a: 'Non, au contraire. Laissez le désordre en l’état, il nous parle. Écartez seulement ce que vous savez infesté, dans un sac fermé. Nous vous dirons ensuite quelles étagères libérer avant le traitement.' },
    { q: 'Mon tapis est trop grand pour un congélateur : comment le traiter ?', a: 'Par une aspiration lente des deux faces, bords compris, puis par la **vapeur sèche** si la laine et les teintures la supportent. Le sol en dessous et le bas du meuble voisin sont traités dans la foulée. Le froid reste la voie des pièces de taille modeste.' },
    { q: 'Les housses en plastique protègent-elles les vêtements des mites ?', a: 'Elles protègent un vêtement **propre**, fermé sans jour. Sur une pièce déjà porteuse d’œufs, elles enferment l’ennemi avec son repas. Lavage à chaud, nettoyage à sec ou sèche-linge d’abord, selon l’étiquette ; la housse ensuite.' },
    { q: 'Une bombe anti-mites vaporisée dans l’armoire réglera-t-elle le problème ?', a: 'Non. Elle abat les papillons présents, pas les larves abritées dans leurs tubes, et les étoffes ne doivent pas être pulvérisées. Dans un placard à provisions, l’idée est pire encore. Mieux vaut fermer la porte et nous envoyer une photo.' },
    { q: 'J’ai retrouvé des boules antimites d’une autre époque dans une commode : que faire ?', a: 'Ne les remettez pas en service. Le **paradichlorobenzène**, présent dans d’anciens produits, n’est plus autorisé comme biocide dans l’Union européenne depuis 2008. Écartez-les de vos vêtements et comptez sur un vrai traitement du meuble.' },
    { q: 'Les mites sont-elles dangereuses pour mes enfants ?', a: 'Aucune des deux espèces ne pique, et on ne leur connaît pas de maladie transmise. La mite des vêtements peut provoquer des **réactions allergiques** chez certaines personnes. Des lésions sur la peau orientent vers un autre insecte, par exemple les [punaises de lit à Paris 7e](/punaises-de-lit/paris-7).' },
    { q: 'Pourrons-nous dormir chez nous après l’intervention ?', a: 'Avec l’aspiration et la vapeur, oui, sans délai particulier. Si un insecticide a été appliqué dans les fentes d’une pièce, le technicien indique le temps à respecter avant d’y retourner et les gestes d’aération.' },
    { q: 'Combien de temps verrai-je encore des papillons ?', a: 'Un peu, car des cocons déjà tissés peuvent s’ouvrir après notre venue. Le cycle type de la mite alimentaire tourne autour de **50 jours**. La bonne tendance est une baisse régulière. Une remontée, elle, justifie un appel et fait jouer la garantie.' },
    { q: 'Traitez-vous aussi les mites dans les arrondissements voisins du 7e ?', a: 'Oui, de part et d’autre de la Seine : [mites à Paris 6e](/mites/paris-6), [mites à Paris 15e](/mites/paris-15), [mites à Paris 16e](/mites/paris-16), [mites à Paris 8e](/mites/paris-8) et [mites à Paris 1er](/mites/paris-1). Pour les autres villes, voyez [notre service contre les mites](/services/mites).' },
    { q: 'Que dire au téléphone pour gagner du temps ?', a: 'Trois choses : la pièce, la couleur de l’aile, la date du premier papillon. Ajoutez l’étage, l’existence d’une cave et la présence d’animaux. Au **07 68 07 72 19** ou par WhatsApp, ces éléments suffisent en général pour préparer un devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('7e arrondissement de Paris', 'quartiers, Invalides, Champ-de-Mars, marché de Breteuil, ancien hôpital Laennec'),
    UKY_612,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    UKY_609,
    WIKI_TINEOLA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Paris 7e (75007) : le tour du logement en 7 repères',
      points: [
        '**La pièce parle** : papillon bicolore, cuisine ; papillon doré, laine et plumes.',
        '**Le plafond** de la cuisine se regarde autant que les étagères.',
        '**Le dessous** des tapis et des meubles bas compte plus que le milieu de la pièce.',
        '**La cave** et la chambre d’amis se visitent, même si l’on n’y a rien vu.',
        '**Tarif** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([prix](/tarifs/mites)).',
        '**Aucun insecticide** sur la nourriture, les vêtements ou la literie.',
        '**Urgence** : une équipe joignable 7j/7, et une garantie d’un an.',
      ],
    },
    barometre: 'Tailles, températures et durées citées ici proviennent des publications listées sous la page. Deux lectures prolongent la visite : [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte ne ressemble à aucune de nos photos ? Passez par [l’outil d’identification](/identifier-nuisible), puis envoyez-nous l’image si le doute persiste.',
    methodes: {
      titre: 'Du plan de travail au tapis : l’élimination des mites selon la surface à traiter',
      intro: 'Un même traitement peut mobiliser trois techniques. Ce qui guide le choix, c’est la matière que l’on a sous la main : stratifié, bois ciré, laine, soie ou plâtre.',
      items: [
        { t: 'Sur les étagères et les joints', x: 'Aspiration minutieuse, puis **vapeur sèche**. La chaleur atteint œufs et larves dans les raccords, sans laisser de résidu là où vous reposerez vos bocaux.' },
        { t: 'Sur les tapis et les sièges', x: 'L’aspirateur travaille l’envers avant l’endroit. La vapeur suit si un essai sur un coin discret montre que la couleur tient. Dans le doute, on s’abstient.' },
        { t: 'Sur les lainages fins et la soie', x: 'Le **froid** : sac étanche, au moins deux semaines entre −18 et −20 °C. Une méthode lente, mais qui respecte la fibre.' },
        { t: 'Dans les fentes et sous les plinthes', x: 'Un **insecticide** réservé aux professionnels, posé en petite quantité là où les larves se réfugient. Il complète le nettoyage et ne le remplace jamais.' },
        { t: 'Dans l’air de la pièce', x: 'Le **piège à phéromones** ne capte que les mâles. Il répond à une question précise : reste-t-il une activité ? Il ne soigne rien à lui seul.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons d’ouvrir votre porte à notre équipe anti-mites dans le 7e',
      items: [
        { t: 'La visite va jusqu’au bout', x: 'Cave, débarras, chambre d’amis : nous ne nous arrêtons pas à la pièce où l’on nous attend.' },
        { t: 'Vos meubles sont respectés', x: 'Essai sur une zone cachée, déplacements annoncés, surfaces protégées : on ne force ni un tiroir ni une teinture.' },
        { t: 'La présence reste discrète', x: 'Véhicule banalisé sur demande et heure convenue avec le gardien ou l’intendance.' },
        { t: 'Le coût est posé d’emblée', x: 'Première pièce dès 120 € TTC. Toute extension est chiffrée avant d’être faite, y compris un dimanche.' },
        { t: 'Un traitement fait par un professionnel qualifié', x: 'Le **Certibiocide** encadre l’usage des produits professionnels. Vous savez ce qui est appliqué, et à quel endroit.' },
        { t: 'Un document pour vos échanges', x: 'Bailleur, syndic ou employeur : l’attestation indique l’espèce, les pièces et la méthode retenue.' },
      ],
    },
    attente: {
      titre: 'Mites dans une pièce du 7e : comment patienter jusqu’à notre passage',
      faire: [
        '**Fermer la porte** de la pièce concernée pour limiter les allées et venues des papillons.',
        '**Noter la hauteur** où ils se posent : plafond, étagère, bas de rideau.',
        '**Mettre sous sac** l’aliment ou le tricot manifestement touché.',
        '**Garder un insecte**, même abîmé, dans un petit bocal.',
        '**Dresser la liste** des pièces, caves et placards que l’on n’ouvre jamais.',
      ],
      eviter: [
        '**Transporter** des couvertures d’une chambre à l’autre.',
        '**Laver les murs** avant d’avoir photographié les cocons.',
        '**Parfumer** la penderie en pensant déloger les larves.',
        '**Battre un tapis** à la fenêtre ou dans la cour.',
        '**Rouvrir** le sac de déchets infestés resté dans la cuisine.',
      ],
      note: 'Les larves que vous trouvez sont poilues et ne tissent rien ? Il s’agit peut-être d’un autre mangeur de laine, présenté dans [notre article sur l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Dans le 7e, une pièce simple à vider ne demande pas le même travail qu’un appartement de réception avec cave. Le nombre de pièces et la nature des textiles font le prix, que vous connaissez avant le rendez-vous.',
    garantie: {
      titre: 'Un an de garantie contre les mites à Paris 7e : pièce traitée, pièce suivie',
      paras: [
        'La garantie porte sur les pièces de votre traitement, pendant **douze mois**. Si des larves y réapparaissent, vous appelez, vous envoyez une image, et nous revenons si besoin reprendre la recherche là où elle s’était arrêtée. Un papillon solitaire sorti d’un vieux cocon n’entre pas dans ce cas : on surveille d’abord le piège.',
        'De votre côté, deux engagements simples. Les denrées sèches restent en contenants hermétiques, les lainages ne retournent au placard que propres. Et si un tapis ou un meuble garni rejoint l’appartement dans l’année, montrez-le-nous en photo : mieux vaut un doute levé qu’une pièce de nouveau touchée.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels du 7e : table, réception, chambres et salles',
      intro: 'L’arrondissement réunit 71 025 emplois (Wikipédia, 2023), des ministères aux commerces de quartier. Pour un lieu ouvert au public, chaque visite se prépare avec un responsable unique et se termine par une attestation. Voir [nos interventions pour les professionnels](/professionnels).',
      items: [
        { t: 'Métiers de bouche', x: 'Fournil, arrière-boutique, réserve de fromager ou de traiteur : inspection des denrées sèches et des rayonnages. L’hygiène des denrées relève du règlement (CE) n° 852/2004, qui s’applique dès le stockage.' },
        { t: 'Salons de réception', x: 'Tapis, tentures, sièges garnis : nous examinons les textiles avant un événement ou pendant une fermeture, avec un repérage photo de chaque zone.' },
        { t: 'Hôtels et meublés de tourisme', x: 'Couvertures, plaids, moquettes de couloir : la chambre signalée est contrôlée avec ses voisines, puis traitée quand elle est libre.' },
        { t: 'Lieux d’exposition et boutiques d’étoffes', x: 'Laine, plume, feutre et cuir demandent des méthodes douces. Nous privilégions l’aspiration et le froid, en accord avec la personne chargée des pièces.' },
      ],
    },
    prevention: {
      titre: 'Une habitude par pièce pour tenir les mites à distance dans le 7e',
      items: [
        { t: 'Cuisine : transvaser', x: 'Farine, semoule, noix et chocolat passent du sachet au bocal dès l’achat. On note la date sur le couvercle.' },
        { t: 'Entrée : vider les poches et les étagères', x: 'Gants, bonnets, écharpes : ce que l’on ne porte plus se lave, se donne ou s’enferme. Rien ne reste en boule.' },
        { t: 'Salon : changer le tapis de sens', x: 'En le tournant, on met au jour les bords cachés. L’aspirateur passe dessous et le long des plinthes.' },
        { t: 'Chambre : propre avant housse', x: 'Un col nettoyé n’attire plus les larves. La housse ferme sans jour et ne contient qu’une saison.' },
        { t: 'Cave : aucune laine nue', x: 'Tapis et couvertures y vont propres, dans un emballage étanche, ou n’y vont pas du tout.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 7e (75007) : quelle pièce isoler en premier ?',
      paras: [
        'Réception dans quelques jours, invités dont la chambre est touchée, réserve d’un commerce envahie : dans une situation d’**urgence**, la bonne décision est d’abord de **fermer une porte**. Dites-nous laquelle, nous vous guidons au téléphone pour ce qu’il faut sortir et ce qu’il faut laisser.',
        'Notre ligne, le **07 68 07 72 19**, répond aussi le soir, le week-end et les jours fériés, au même tarif. Une photo sur WhatsApp, et un **exterminateur** certifié prépare le matériel qui convient à votre pièce avant de partir de Saint-Maurice.',
      ],
    },
    mairieNote: 'La **mairie du 7e** n’intervient pas pour des mites dans un appartement privé. Adressez-vous à votre **bailleur** pour un problème présent à l’entrée dans les lieux, au **syndic** pour une cave commune ou des combles. Un logement réellement insalubre peut en revanche être signalé au service d’hygiène de la Ville de Paris.',
  },
}

export default fiche
