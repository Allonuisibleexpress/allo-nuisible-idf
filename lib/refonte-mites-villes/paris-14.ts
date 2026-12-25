// Mites à Paris 14e (25/12/2026). Angle : la laine d’abord (puces de la porte de Vanves, villas, ateliers), puis les cuisines partagées des étudiants.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-14.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75114', 'Paris 14e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un kilim rapporté des puces de la porte de Vanves, un manteau de famille, un pull oublié dans une valise d’étudiant : dans le 14e, les mites arrivent aussi par la laine. Nous examinons vos textiles, puis vos placards de cuisine, et nous traitons l’endroit exact où les larves se nourrissent.',
  societe: {
    titre: 'Des mites à Paris 14e (75014) ? Une société de désinsectisation attentive à vos lainages',
    paras: [
      'Un trou dans un pull ne se voit jamais au bon moment. Il était là en mars, on le découvre en novembre, et entre les deux les larves ont eu tout l’été. Dans un arrondissement qui possède son **marché aux puces**, ses villas et ses anciens ateliers, la **mite des vêtements** mérite qu’on parle d’elle en premier. Elle mange la laine, la soie, la fourrure, les plumes, le feutre et le cuir, à l’abri du jour.',
      'Sa cousine de cuisine n’est pas oubliée. La **mite alimentaire** s’installe dans la farine, les fruits secs, le chocolat ou les croquettes, et n’a aucun intérêt pour vos chandails. Notre **société de désinsectisation** traite les deux, avec des gestes distincts : on ne passe pas une étole à la vapeur comme on passe une étagère, et un piège posé dans la cuisine ne dit rien de la penderie.',
      'Nous venons de **Saint-Maurice**, tous les jours, y compris le soir et le week-end, sans supplément. Chaque technicien est titulaire du **Certibiocide**. Vous hésitez entre un trou de mite et une piqûre au réveil ? Ce sont deux sujets sans lien : pour le second, voyez [punaises de lit à Paris 14e](/punaises-de-lit/paris-14) ou [puces à Paris 14e](/puces/paris-14).',
    ],
  },
  chiffres: [
    { valeur: '7 à 10 mm', texte: 'la taille de la mite des vêtements adulte, dorée et discrète : on remarque ses trous bien avant elle.', source: WIKI_TINEOLA },
    { valeur: '2 semaines', texte: 'au moins, entre −18 et −20 °C et en sac étanche, pour traiter un textile fragile par le froid.', source: EH_FROID },
    { valeur: '136 455', texte: 'habitants vivent dans le 14e, sur 5,61 km² : immeubles, résidences, maisons d’étudiants et ruelles de villas.', source: GEO },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire, l’autre insecte que l’on appelle « mite ».', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Le 14e côté penderie, côté cuisine : où les mites trouvent refuge',
    intro: 'De la porte de Vanves à la Cité universitaire, nous adaptons la fouille au lieu : objets chinés ici, combles là, cuisines communes ailleurs.',
    zones: [
      {
        nom: 'Plaisance, Pernety et la porte de Vanves',
        texte: 'La **porte de Vanves** a son **marché aux puces**, au bout d’un quartier d’immeubles anciens et récents. Tapis, manteaux, coussins brodés : une belle trouvaille en laine peut porter des œufs que rien ne signale à l’œil. La bonne étape se place entre le trottoir et le salon : un examen des coutures, puis un nettoyage ou un passage au froid. Si la pièce est déjà posée et que d’autres se trouent, nous inspectons l’ensemble.',
        photo: photoVille('paris-14', 'rue-raymond-losserand.jpg', 'Une rue commerçante et ses immeubles dans le quartier de Plaisance', 'La **rue Raymond-Losserand**, vers la porte de Vanves : un lainage d’occasion se contrôle avant de rejoindre les autres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Raymond_Losserand_-_Paris_XIV_(FR75)_-_2021-08-01_-_4.jpg'),
      },
      {
        nom: 'La villa Seurat et les maisons-ateliers',
        texte: 'Dans une **maison-atelier**, le volume est haut, la lumière abondante, et les recoins rares, ou du moins on le croit. Feutre sous un pied de table, tenture murale, housse de fauteuil, chute de tissu dans un tiroir plat : la larve se contente de peu. Nous relevons d’abord toutes les matières animales présentes, puis nous cherchons laquelle ne bouge jamais.',
        photo: photoVille('paris-14', 'villa-seurat.jpg', 'La chaussée pavée de la villa Seurat, un mur ocre et des maisons-ateliers aux façades géométriques', 'La **villa Seurat** : dans une maison-atelier, feutres et tentures peuvent nourrir des larves de mites.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_14e_Villa_Seurat_955.jpg'),
      },
      {
        nom: 'Le parc Montsouris et ses rues de villas',
        texte: 'Autour du **parc Montsouris**, de petites rues bordées de maisons à jardin comptent des toits où un oiseau a pu nicher. Un **nid déserté** mêle plumes et débris : c’est un premier relais pour la mite des vêtements, qui gagne ensuite une chambre sous combles. Côté cuisine, on pense au sac de **graines pour mésanges** laissé dans l’entrée. Deux foyers possibles, deux espèces, une seule visite.',
        photo: photoVille('paris-14', 'square-de-montsouris-pavee.jpg', 'La chaussée pavée en pente du square de Montsouris, ses rosiers blancs, ses grilles et ses façades de maisons', 'Le **square de Montsouris** : sous le toit d’une maison, un nid d’oiseau abandonné peut servir de relais aux mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Montsouris_-_Paris_XIV_(FR75)_-_2021-07-31_-_1.jpg'),
      },
      {
        nom: 'La Cité internationale universitaire',
        texte: 'Sur **34 hectares**, des maisons d’étudiants et leurs **cuisines collectives**. Quand des casiers se touchent et changent de titulaire, un paquet abandonné en juillet peut encore poser problème en septembre. Nous intervenons avec le gestionnaire, casier par casier, en prévenant les occupants de ce qu’ils doivent sortir ou garder.',
        photo: photoVille('paris-14', 'maison-internationale.jpg', 'Une aile de brique et de pierre de la Maison internationale, ses hauts toits d’ardoise, sa pelouse et ses haies taillées', 'La **Cité internationale universitaire** : dans une cuisine partagée, un seul casier oublié peut héberger des mites alimentaires.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_14e_Cit%C3%A9_internationale_universitaire_de_Paris_Maison_internationale_145.jpg'),
      },
      {
        nom: 'Montparnasse, Denfert et la rue Daguerre',
        texte: 'Brasseries du boulevard, hôtels, commerces de la **rue Daguerre**, grands immeubles autour de **Denfert-Rochereau** : ici, l’activité professionnelle côtoie partout l’habitat. Une réserve de farine et une lingerie d’hôtel n’ont pas le même ennemi. Nous découpons la visite en deux, denrées d’un côté, textiles de l’autre, et le compte rendu garde cette séparation.',
        photo: photoVille('paris-14', 'denfert-rochereau.jpg', 'Les pavillons de l’ancienne barrière d’octroi sur la place Denfert-Rochereau', 'La **place Denfert-Rochereau** : autour, restaurants, hôtels et logements anciens appellent chacun un traitement différent contre les mites.', 'Coyau', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Barri%C3%A8re_d%27Enfer,_place_Denfert-Rochereau,_Paris_05.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Papillon de cuisine ou papillon d’armoire : les reconnaître à Paris 14e',
    intro: 'Un bon éclairage, un téléphone et trente secondes suffisent. Regardez la couleur, puis demandez-vous si l’insecte allait vers la lampe ou s’en écartait.',
    items: [
      {
        nom: 'Plodia, côté cuisine : l’aile en deux tons',
        texte: 'La moitié avant de l’aile est **pâle, presque grise**, l’autre tire sur le **cuivre**. Ce dessin ne se retrouve pas chez la mite des vêtements. Elle se tient sur un mur, un carreau de faïence, un plafond. Le papillon ne consomme rien dans vos placards ; ce sont ses larves, nées de **100 à 300 œufs**, qui vident les sachets de noix et de semoule.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée : une aile coupée en deux couleurs, impossible à prendre pour la mite des lainages.' },
      },
      {
        nom: 'Plodia, après coup : l’indice sur l’étagère',
        texte: 'Un corps sec dans un casier de cuisine n’est pas anodin. Il indique qu’un cycle s’est déjà achevé à cet endroit. Soulevez les boîtes : vous verrez peut-être un **cocon blanc** dans un coin, une toile sur les céréales, ou une chenille claire partie à l’assaut du mur. Une larve bien nourrie ne reste pas dans l’aliment.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, ramassée sur une étagère : la preuve qu’un cycle complet a eu lieu tout près.' },
      },
      {
        nom: 'Tineola, côté armoire : l’éclat de paille',
        texte: 'Uniformément **dorée**, sans tache ni bande, à peine plus longue qu’un grain de riz. Dérangée, elle court vers un pli, à l’opposé de la lampe. Sa bouche ne lui sert pas : elle vit pour pondre. Si vous en voyez une dans la chambre, regardez ce qui, dans un rayon proche, est en laine et n’a pas bougé depuis l’hiver.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et sans motif : l’insecte à soupçonner devant une penderie ou un tapis.' },
      },
      {
        nom: 'Le tissu, dernier témoin',
        texte: 'Les larves commencent là où la fibre a gardé **sueur ou tache** : encolure, poignets, ourlet. Elles filent un tube ou une nappe de soie et laissent des crottes teintées comme le vêtement, un pull bleu donnant des grains bleus. Un trou net, rond et isolé, sans soie ni grain, a peut-être une tout autre explication.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine endommagée** : trame rongée et grains sombres, la signature des larves de mites.' },
      },
    ],
  },
  local: {
    titre: 'Chiner, hériter, déménager : comment la mite des vêtements s’invite dans le 14e',
    paras: [
      'La mite des vêtements avance **au rythme des objets**. Elle profite d’une armoire achetée pleine, d’un tapis prêté, d’un carton que l’on monte sans l’ouvrir. Rien de tout cela n’est déraisonnable : une laine ancienne est belle et se garde. Mais une fibre qui a dormi chez quelqu’un d’autre arrive avec son histoire, et parfois avec ses habitants. L’examen avant installation est la vraie prévention.',
      'Une fois en place, elle choisit **l’immobilité**. Un vêtement porté régulièrement est rarement atteint, d’après l’université du Kentucky, car on le bouge, on l’aère, on le lave. Le risque se concentre donc sur ce que l’on aime sans s’en servir : la robe de la grand-mère, l’uniforme, le couvre-lit de laine, le tapis sous une bibliothèque. C’est cette liste que nous établissons avec vous dès l’entrée.',
      'Côté cuisine, le mécanisme est différent et tient au **partage**. Dans une colocation ou une maison d’étudiants, personne ne connaît tout le contenu des étagères. Un paquet de pois chiches laissé par un ancien occupant n’appartient plus à personne. Une mite alimentaire y trouve la paix, puis pond chez les autres. Nommer un responsable de l’étagère du haut paraît anecdotique, mais c’est décisif.',
      'Un mot du **sous-sol**, enfin. Le 14e est bâti sur d’anciennes carrières, et ses immeubles ont des caves. Un tapis ou une couverture que l’on y descend « en attendant » réunit ce que la larve recherche : l’ombre, le calme et la laine. L’université du Kentucky cite d’ailleurs le vieux tapis de cave parmi les origines d’une infestation. Si vous en avez un, dites-le-nous avant la visite.',
    ],
  },
  intervention: {
    titre: 'Paris 14e (75014) : le déroulé d’un traitement contre les mites, textile ou cuisine',
    etapes: [
      { t: 'Le tri des indices', x: 'Trou, papillon, fil, larve : envoyez ce que vous avez, même une photo imparfaite. Nous vous disons quelle mite est en cause, puis combien coûtera le traitement : **120 € TTC au minimum pour une pièce**, devis gratuit dès que plusieurs pièces ou un local sont concernés ([prix mites](/tarifs/mites)).' },
      { t: 'La recherche du point calme', x: 'Nous suivons ce qui ne bouge pas : fond de penderie, envers de tapis, malle, cave, combles. En cuisine, le même principe nous mène à l’étagère haute, au casier commun, au sachet tombé derrière le meuble. La source une fois délimitée, le reste de l’inspection va vite.' },
      { t: 'Le soin des pièces à garder', x: 'Chaque textile reçoit la solution qu’il supporte : lavage à chaud, sèche-linge, nettoyage à sec, **froid** ou **vapeur sèche**. Le meuble et le sol sont **aspirés** longuement. Un **insecticide** en point précis se limite aux fentes et plinthes, jamais au linge, à la literie ou à la nourriture.' },
      { t: 'Le contrôle dans la durée', x: 'La mite des vêtements est lente, nous ne concluons donc pas en trois jours. Vous recevez un calendrier de surveillance, des **pièges à phéromones** si l’espèce s’y prête, une attestation et une **garantie d’un an** : un nouveau passage est organisé si besoin.' },
    ],
  },
  cas: {
    titre: 'Mites dans le 14e : cinq histoires types confiées à un exterminateur',
    cas: [
      { t: 'Le kilim qui a contaminé la chambre', x: 'Situation type : un tapis chiné posé au pied du lit, puis des trous dans le plaid et dans deux gilets. Nous partons du tapis, envers et franges, avant de remonter vers l’armoire. Traiter la penderie seule laisserait la source au sol, à un mètre des vêtements propres.' },
      { t: 'La valise rouverte à la rentrée', x: 'Imaginons des pulls rangés sans lavage avant un départ, dans une valise glissée sous le lit. Au retour, le col de l’un est percé et la doublure porte des fils de soie. Les lainages partent au lavage ou au froid, la valise est aspirée couture par couture, et la chambre est inspectée.' },
      { t: 'La cuisine commune d’une résidence', x: 'Dans ce scénario, des larves rampent au-dessus des casiers et chacun soupçonne l’autre. Le gestionnaire annonce une date, tous les casiers s’ouvrent ensemble, les denrées sans propriétaire partent. Nous traitons les fentes une fois le meuble vide et laissons des pièges témoins.' },
      { t: 'Le vestiaire de scène', x: 'Cas imaginé d’un petit théâtre : costumes en laine, chapeaux de feutre, plumes, le tout serré sur des portants entre deux créations. On isolerait les pièces atteintes, on contrôlerait les autres une à une, puis on traiterait le local. Le planning suivrait les représentations, pas l’inverse.' },
      { t: 'Le bébé attendu et la layette tricotée', x: 'On ressort une couverture en mérinos gardée depuis l’enfance, et elle est trouée. La crainte du produit est légitime : le tri, l’aspiration, la chaleur et le froid peuvent suffire dans une telle situation. Si un traitement des plinthes s’impose, nous expliquons où, quand et avec quel délai de retour.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location, en résidence, en villa : à qui revient la dépense dans le 14e ?',
    paras: [
      'Des lainages ou des provisions vous appartiennent, et le foyer qui s’y développe aussi. En location vide ou meublée, le **traitement** est donc en règle générale payé par l’occupant. Le raisonnement reste le même dans une villa que l’on possède.',
      'Deux situations font exception. Un **meublé** livré avec un tapis ou une literie de laine déjà infestés engage le propriétaire, tout comme une cuisine où des cocons vous attendaient : l’article 6 de la loi du 6 juillet 1989 exige un logement exempt d’espèces nuisibles et de parasites. Le site service-public.fr rappelle la même condition pour un logement décent. Des photos prises le jour de l’entrée valent mieux qu’un long courrier trois mois plus tard.',
      'En **résidence**, la cuisine commune dépend du gestionnaire ; en copropriété, les combles et la toiture dépendent du syndic. La désinsectisation de ces espaces figure parmi les charges récupérables. Nous précisons l’origine du foyer dans notre compte rendu, et notre article récapitule [les règles de partage entre bailleur, locataire et syndic](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’ai acheté un tapis aux puces de la porte de Vanves : comment savoir s’il contient des mites ?', a: 'Déroulez-le à l’envers, à la lumière du jour, hors de la chambre. Passez la main dans les franges : fils de soie, grains colorés, zones rases ou petites larves claires sont les signes à chercher. Un doute ? Gardez-le emballé et envoyez-nous une photo.' },
    { q: 'Comment les mites sont-elles entrées dans mon armoire à Paris 14e ?', a: 'Par un objet, dans le cas le plus simple : vêtement d’occasion, couverture prêtée, chapeau ressorti d’un carton. Un nid d’oiseau sous le toit ou un vieux tapis à la cave sont deux autres origines citées par l’université du Kentucky.' },
    { q: 'Quel est le tarif d’un traitement anti-mites dans le 14e ?', a: 'Le premier prix est de **120 € TTC**, pour une cuisine ou une penderie. Une villa, un appartement complet, une résidence ou un hôtel font l’objet d’un devis gratuit, établi à partir de vos photos ([détail](/tarifs/mites)).' },
    { q: 'Je vis à la Cité universitaire : que faire si la cuisine partagée a des mites ?', a: 'Prévenez l’accueil ou le gestionnaire avec une photo, et mettez vos propres denrées en boîtes étanches. Traiter votre seul casier ne servirait à rien : il faut ouvrir tous les autres le même jour.' },
    { q: 'Ma maison près du parc Montsouris a des oiseaux sous les tuiles : quel risque pour ma laine ?', a: 'Tant qu’ils nichent, on n’y touche pas. Une fois le nid vide, les plumes restées sur place peuvent nourrir des larves. Le retrait se prévoit hors saison de nidification, avec un contrôle des combles par le technicien.' },
    { q: 'Un tapis entreposé dans une cave du 14e est-il condamné ?', a: 'Non, mais il est exposé. Remontez-le emballé, faites-le examiner, puis traitez-le avant de le dérouler chez vous. S’il est sain, un nettoyage et une housse étanche le protègent mieux qu’un simple rouleau ficelé.' },
    { q: 'Mon commerce de la rue Daguerre vend du thé et des fruits secs : comment prévenir les mites ?', a: 'Contrôlez les arrivages, videz les bacs avant de les remplir et surveillez le dessous des présentoirs. Des pièges de suivi donnent l’alerte. Nous établissons un devis pour l’inspection et le traitement éventuel ([professionnels](/professionnels)).' },
    { q: 'Les costumes d’un théâtre de Montparnasse peuvent-ils être traités sans dommage ?', a: 'Oui, à condition de choisir pièce par pièce. Plumes et feutres vont plutôt au froid, un drap de laine solide supporte un nettoyage classique. Aucun insecticide ne touche les tissus.' },
    { q: 'À quoi ressemble une larve de mite des vêtements ?', a: 'À un petit ver blanc crème, d’environ 1,3 cm au plus, caché dans un tube ou sous une nappe de soie. Elle ne rampe pas au plafond : si vous voyez un ver là-haut, il vient de la cuisine et d’une denrée.' },
    { q: 'Pourquoi les mites ont-elles troué un seul pull parmi dix ?', a: 'Celui-là portait sans doute des traces de transpiration ou une tache, qui attirent les larves. Il était peut-être aussi au bas de la pile, le plus au calme. Contrôlez malgré tout ses voisins, à commencer par ceux qui le touchaient.' },
    { q: 'Le cèdre protège-t-il une armoire contre les mites ?', a: 'Rarement, selon l’université du Kentucky. L’odeur donne confiance, et l’on cesse de regarder. Un lainage propre dans une housse fermée est mieux protégé qu’un lainage porté dans un coffre parfumé.' },
    { q: 'Le pressing suffit-il à régler une infestation de mites ?', a: 'Il débarrasse le vêtement confié, pas la pièce d’où il vient. Les larves restées dans le tapis, la plinthe ou une autre étoffe reprendront. Le nettoyage à sec fait partie du traitement, il ne le remplace pas.' },
    { q: 'Peut-on dormir dans la chambre après votre passage ?', a: 'Oui, dès que le technicien vous donne le feu vert. Après une aspiration et une vapeur sèche, le retour est rapide. Si un produit a été appliqué dans les plinthes, un délai et une aération sont à respecter : il vous les précise.' },
    { q: 'Les mites des vêtements mangent-elles les livres ou le bois ?', a: 'Leur larve recherche des fibres animales. Un feutre collé, une reliure en cuir ou une peau tendue peuvent donc l’intéresser, mais ni les pages ni les planches. Des trous dans le bois appellent un autre diagnostic.' },
    { q: 'Quelle est la première chose à jeter en cas de mites alimentaires ?', a: 'Le paquet où vous voyez des fils ou des larves, enfermé dans un sac noué. Puis ce qui était entrouvert à côté. Avant de jeter le reste, vérifiez : une conserve, un bocal vissé et un paquet sain se gardent.' },
    { q: 'Les mites alimentaires disparaissent-elles en hiver ?', a: 'Pas dans un logement chauffé. Autour de **20 °C**, les papillons continuent d’émerger et la reproduction ne s’interrompt pas. Attendre le froid dehors ne change rien à ce qui se passe dans un placard.' },
    { q: 'Combien d’œufs pond une mite des vêtements ?', a: 'De **40 à 50** environ, contre 100 à 300 pour la mite alimentaire. Moins d’œufs, mais un développement qui peut s’étendre sur deux ans : la première agit par le temps, la seconde par le nombre.' },
    { q: 'Une colocation doit-elle traiter toutes les chambres ?', a: 'Toutes se contrôlent, toutes ne se traitent pas. Pour la mite alimentaire, on se concentre sur la cuisine et les en-cas gardés dans les chambres. Pour la mite des vêtements, on suit la laine, qu’elle soit portée, pliée ou au sol.' },
    { q: 'Allez-vous dans les villes proches du 14e pour des mites ?', a: 'Oui, juste au sud : [Montrouge](/mites/montrouge), [Malakoff](/mites/malakoff) et [Gentilly](/mites/gentilly). Et dans les arrondissements qui touchent le 14e : [5e](/mites/paris-5), [6e](/mites/paris-6), [13e](/mites/paris-13) et [15e](/mites/paris-15). Notre page [service mites](/services/mites) présente la méthode.' },
    { q: 'Comment prendre rendez-vous pour une élimination des mites dans le 14e ?', a: 'Une photo sur WhatsApp ou un appel au **07 68 07 72 19**. Précisez si c’est la laine ou la cuisine, le nombre de pièces, et s’il existe une cave ou des combles. Le devis est gratuit, soirs et week-ends compris.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('14e arrondissement de Paris', 'quartiers, puces de la porte de Vanves, Cité universitaire, parc Montsouris, communes limitrophes'),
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
      titre: 'Mites à Paris 14e (75014) : ce qu’il faut savoir pour s’en débarrasser',
      points: [
        '**Chercher l’immobile** : la mite des vêtements vit dans ce que l’on ne déplace jamais.',
        '**Contrôler la seconde main** avant qu’elle ne rejoigne la chambre.',
        '**En cuisine partagée**, tout le monde ouvre son casier le même jour.',
        '**Textiles** : lavage chaud, nettoyage à sec, vapeur ou froid, jamais de produit dessus.',
        '**Tarif du traitement** : dès 120 € TTC, le reste sur devis gratuit ([page prix](/tarifs/mites)).',
        '**Patience** : la mite des vêtements peut mettre deux ans à boucler son cycle.',
        '**Intervention d’urgence** possible 7j/7, garantie d’un an, attestation remise.',
      ],
    },
    barometre: 'Chaque durée et chaque température de cette page provient d’une source publique, listée plus bas. Pour approfondir le sujet des lainages, notre guide [origine, traitement et prévention des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) reprend le cycle étape par étape.',
    interventionNote: 'Trou de mite, d’anthrène ou simple accroc ? L’outil [identifier un nuisible](/identifier-nuisible) aide à comparer les traces avant de nous écrire.',
    methodes: {
      titre: 'Laine, soie, étagère, moquette : quel traitement anti-mites pour quoi ?',
      intro: 'Nous partons de l’étiquette du vêtement ou de la nature du support. La bonne méthode est celle qui tue la larve et laisse la pièce intacte.',
      items: [
        { t: 'La laine lavable : la chaleur humide', x: 'Un cycle à chaud ou un sèche-linge détruit œufs et larves. C’est direct, peu coûteux, et vous pouvez vous en charger pendant que nous traitons la pièce. Seule limite, le rétrécissement : l’étiquette commande.' },
        { t: 'La soie, la fourrure, le feutre : le grand froid', x: 'Mis en sac hermétique et gardés entre −18 et −20 °C pendant deux semaines ou plus, ces textiles sont assainis sans frottement ni solvant. On laisse le sac se réchauffer avant de l’ouvrir.' },
        { t: 'Le tapis et le fauteuil : aspirer, chauffer', x: 'Envers, franges, passementerie, sangles : l’aspiration ouvre la voie, la vapeur sèche suit si la teinture tient. Le sol dessous reçoit la même attention que l’objet.' },
        { t: 'Le placard de cuisine : vider, gratter, aspirer', x: 'Les cocons tiennent aux angles et sous les tasseaux. Nous les décollons un à un avant toute autre action, car un seul peut relancer des vols quelques semaines plus tard.' },
        { t: 'Les fentes : l’insecticide, puis le témoin', x: 'Un professionnel certifié l’applique en ligne mince, là où rien d’autre ne passe. Les pièges à phéromones prennent ensuite la relève, comme instrument de mesure et non comme remède.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses lainages et sa cuisine à notre équipe, à Paris 14e : six arguments',
      items: [
        { t: 'Un œil pour les textiles', x: 'Nous savons où regarder : col, revers, frange, dessous de galon. Ce sont des centimètres, pas des mètres carrés.' },
        { t: 'Aucune pièce sacrifiée d’office', x: 'Avant de parler poubelle, nous parlons lavage, froid ou réparation.' },
        { t: 'Un traitement expliqué', x: 'Vous savez ce qui est fait, à quel endroit et pourquoi, surtout en présence d’un enfant ou d’un animal.' },
        { t: 'Des horaires compatibles', x: 'Le soir après les cours, le dimanche, un jour férié : le prix ne change pas.' },
        { t: 'Une arrivée discrète', x: 'Sur simple demande, le véhicule ne porte aucune inscription.' },
        { t: 'Un suivi sur douze mois', x: 'La lenteur de Tineola impose de garder le contact. La garantie d’un an est là pour cela.' },
      ],
    },
    attente: {
      titre: 'Mites dans une penderie du 14e : gestes utiles et faux bons réflexes',
      faire: [
        'Enfermer le lainage troué dans un **sac étanche**, seul.',
        'Laisser le **tapis suspect** à plat et éviter de marcher dessus avec du linge propre.',
        'Photographier l’**endroit et l’envers** du tissu.',
        'Dresser la liste des **objets arrivés** ces derniers mois.',
        'Côté cuisine, isoler les paquets **entrouverts** en attendant l’avis du technicien.',
      ],
      eviter: [
        'Asperger une **penderie pleine** avec un aérosol.',
        'Transférer les pulls dans la **chambre voisine** par précaution.',
        'Donner un manteau percé **sans l’avoir traité**.',
        'Miser sur le **camphre ou la lavande** pour déloger des larves.',
        'Descendre un tapis infesté **sans emballage** par l’escalier commun.',
      ],
      note: 'Vous trouvez des larves brunes et velues plutôt que blanches ? Il s’agit peut-être d’anthrènes : [leur origine et leur traitement](/blog/anthrenes-origine-traitement) sont expliqués à part.',
    },
    tarifsIntro: 'Le prix suit le nombre de pièces et la nature des textiles à traiter. Parlez-nous des tapis, des malles et de la cave dès le premier message : c’est ce qui fait varier le devis, plus que la surface du logement.',
    garantie: {
      titre: 'Trous qui réapparaissent dans le 14e : comment s’applique notre garantie ?',
      paras: [
        'Un trou découvert après le traitement n’est pas forcément récent. Pour le savoir, photographiez dès maintenant les défauts existants. Un nouveau dégât, une larve vivante, une toile fraîche : voilà ce qui déclenche notre retour.',
        'Pendant **une année entière**, nous réexaminons la pièce et la traitons encore si besoin, sans discuter le bien-fondé de votre inquiétude. En contrepartie, tout textile entrant est contrôlé, et les lainages sont lavés avant d’être mis de côté. Un tapis chiné posé sans examen le mois suivant remettrait le compteur à zéro.',
      ],
    },
    pros: {
      titre: 'Théâtres, hôtels, résidences, brasseries du 14e : nos traitements pour les professionnels',
      intro: 'Montparnasse vit de spectacles, de tables et de chambres. Trois métiers, trois manières de souffrir des mites, et un devis adapté à chacun.',
      items: [
        { t: 'Théâtres et ateliers de costumes', x: 'Contrôle des portants, des réserves de chapeaux et de plumes, traitement du local entre deux séries. Les pièces remarquables suivent un protocole de froid.' },
        { t: 'Hôtels', x: 'Moquettes, plaids, rideaux doublés de laine : visite des chambres libres et de la lingerie, vapeur sèche sur les textiles fixes, remise en service rapide.' },
        { t: 'Brasseries et restaurants', x: 'Farines, légumes secs, chocolat de couverture : inspection de la réserve avant l’ouverture, relevés écrits pour répondre au règlement européen sur l’hygiène des denrées.' },
        { t: 'Résidences étudiantes et foyers', x: 'Calendrier commun, affichage, vidage des casiers, contrôle après la rentrée : l’organisation compte autant que le produit.' },
      ],
    },
    prevention: {
      titre: 'Protéger ses lainages et ses placards dans le 14e : cinq rituels',
      items: [
        { t: 'Le sas d’entrée', x: 'Tout textile d’occasion passe par un sac fermé, un examen et un nettoyage avant de toucher vos affaires.' },
        { t: 'Le lavage de fin de saison', x: 'On ne range jamais un pull « à peine porté ». C’est précisément celui que les larves préfèrent.' },
        { t: 'Le tour des tapis', x: 'Deux fois par an, on soulève, on aspire dessus et dessous, on longe la plinthe. Le meuble lourd bouge aussi.' },
        { t: 'L’étiquette sur l’étagère commune', x: 'Un nom et une date sur chaque boîte : en colocation, une denrée sans propriétaire part à la fin du mois.' },
        { t: 'La cave sans laine', x: 'Ce qui craint la mite ne se stocke pas dans le noir. Si vous n’avez pas le choix, housse hermétique et contrôle régulier.' },
      ],
    },
    urgence: {
      titre: 'Paris 14e (75014) : mites et urgence, qui appeler ce soir ?',
      paras: [
        'Une pièce de famille est en train d’être mangée, un costume doit monter sur scène demain, une cuisine collective est envahie de larves : dites-nous que c’est une **urgence** et pourquoi. Le premier conseil est immédiat, isoler sans secouer, et il se donne au téléphone.',
        'Composez le **07 68 07 72 19**, sept jours sur sept. Un **exterminateur** certifié vous répond, évalue la situation sur photo, annonce le prix du traitement et cherche avec vous la première date possible, au tarif habituel.',
      ],
    },
    mairieNote: 'Pas de service municipal pour des mites chez soi : la **mairie du 14e** vous renverra vers votre **bailleur**, votre **résidence** ou votre **syndic**. Elle peut en revanche orienter un signalement lorsqu’un logement voisin, très dégradé, attire toutes sortes d’insectes.',
  },
}

export default fiche
