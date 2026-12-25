// Mites à Paris 18e (25/12/2026). Angle : quand cuisine, lit et penderie partagent peu de mètres carrés ; trier et traiter sans place.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-18.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75118', 'Paris 18e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le riz sous l’évier, les pulls sous le lit, le tapis entre les deux : dans un petit logement du 18e, tout voisine, et les mites aussi. Nous démêlons ce qui relève de la cuisine et ce qui relève de la penderie, puis nous traitons sans mettre votre appartement sens dessus dessous.',
  societe: {
    titre: 'Société de désinsectisation à Paris 18e (75018) : les mites quand la place manque',
    paras: [
      'Plus de **30 000 habitants au kilomètre carré** : le 18e est un arrondissement où l’on apprend à ranger. Les provisions montent au-dessus des meubles, les manteaux passent sous le sommier, la valise sert de tiroir. Cette ingéniosité a un revers. Ce qui est empilé n’est plus regardé, et les **mites** prospèrent dans ce que l’on ne regarde plus.',
      'Dans une pièce unique, le papillon n’indique pas grand-chose : il vole au-dessus du lit alors qu’il vient du paquet de semoule, ou longe la hotte alors qu’il sort d’un plaid. C’est donc l’**insecte lui-même** qu’il faut lire, ses ailes, sa taille, sa manière de fuir. Notre **société de désinsectisation** tranche sur photo, gratuitement, avant de parler de traitement et de prix.',
      'De la **butte Montmartre** à **la Chapelle**, nos techniciens **Certibiocide** montent les étages avec un matériel portable : aspirateur, générateur de vapeur sèche, lampe, pièges. Ils partent de Saint-Maurice, tous les jours, soirs compris. Et si vos nuits sont le vrai problème, avec des boutons au matin, c’est la page [punaises de lit à Paris 18e](/punaises-de-lit/paris-18) qu’il faut ouvrir, car une mite ne pique pas.',
    ],
  },
  chiffres: [
    { valeur: '183 127', texte: 'habitants dans le 18e, pour seulement 5,99 km² : les cuisines et les penderies s’y succèdent mur contre mur.', source: GEO },
    { valeur: '300 œufs', texte: 'au maximum pour une femelle de mite alimentaire, 100 dans les cas les plus modestes : un seul paquet percé suffit à peupler un studio.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'de congélation, entre −18 et −20 °C, pour un pull ou une écharpe douteuse. Un compartiment de réfrigérateur trop tiède ne convient pas.', source: EH_FROID },
    { valeur: '2 ans', texte: 'la durée que peut atteindre le cycle de la mite des vêtements si les conditions sont mauvaises ; un mois si elles sont bonnes.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Paris 18e, quartier par quartier : ce que l’on stocke et où on le cache',
    intro: 'Quatre quartiers administratifs, **Grandes-Carrières, Clignancourt, Goutte-d’Or, la Chapelle**, et une butte au milieu. Voici les recoins à vérifier avant tout traitement.',
    zones: [
      {
        nom: 'La Goutte-d’Or, le goût des grands sacs',
        texte: 'Marchés et commerces alimentaires se touchent autour de **Barbès**. On y achète le riz, la semoule, le mil ou les lentilles en grand format, pour cuisiner toute la semaine. Le sac est ensuite posé au sol, roulé sur lui-même, et dure des semaines. C’est la configuration préférée de la **mite alimentaire**. Notre conseil n’est pas d’acheter moins, mais de **répartir en seaux étanches** : si l’un est touché, les autres sont sauvés.',
        photo: photoVille('paris-18', 'rue-de-la-goutte-d-or.jpg', 'Une rue pavée de la Goutte-d’Or bordée d’immeubles anciens', 'La **rue de la Goutte-d’Or** : un grand sac de riz ou de semoule se partage en plusieurs contenants étanches pour limiter les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Goutte_Or_-_Paris_XVIII_(FR75)_-_2025-02-01_-_3.jpg'),
      },
      {
        nom: 'La butte et les pentes du Clos-Montmartre',
        texte: 'Sur le versant nord, près des **vignes**, des maisons, des jardinets et des immeubles en terrasse s’accrochent à la pente. Sous les toits, une soupente sert de réserve : vestes d’hiver, couvertures, déguisements. Et sous les tuiles, des oiseaux. Un **nid délaissé** et une malle de lainages à deux mètres l’un de l’autre, voilà un scénario que nous prenons au sérieux. Nous inspectons la soupente avant de toucher aux armoires.',
        photo: photoVille('paris-18', 'vigne-de-montmartre.jpg', 'Des rangs de vigne en pente devant des maisons et des immeubles de Montmartre', 'Les **vignes de Montmartre** : dans les logements sous les toits, une soupente pleine de lainages se contrôle en priorité.', 'Shadowgate', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Vigne_de_Montmartre,_Paris_9_September_2013.jpg'),
      },
      {
        nom: 'Clignancourt et la rue Ordener',
        texte: 'Autour de la **mairie**, des immeubles anciens et des colocations. Dans un appartement partagé, chacun a son étagère et personne n’a la vue d’ensemble. Le paquet de flocons de l’ancien colocataire reste six mois « au cas où ». Avant de traiter, nous proposons un quart d’heure de tri collectif : **tout sur la table**, chacun reconnaît ses affaires, ce qui n’a pas de propriétaire part. Le reste de l’intervention en devient bien plus simple.',
        photo: photoVille('paris-18', 'mairie-18e.jpg', 'La façade en pierre et l’horloge de la mairie du 18e arrondissement', 'La **mairie du 18e**, à Clignancourt : en colocation, le paquet qui n’appartient à personne est le premier à ouvrir.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_du_18e_arrondissement_de_Paris.jpg'),
      },
      {
        nom: 'Les Grandes-Carrières, côté square Carpeaux',
        texte: 'À l’ouest, le quartier doit son nom aux **carrières de plâtre** qui creusaient la butte. Les immeubles y ont des caves, et les caves reçoivent ce qui ne tient plus en haut : tapis, couettes, manteaux. Le problème n’est pas de descendre ces objets, c’est de les descendre **sales et sans emballage**. Nous vérifions la cave en fin de visite et remontons un échantillon à la lumière quand un doute subsiste.',
        photo: photoVille('paris-18', 'square-carpeaux.jpg', 'Le kiosque à musique du square Carpeaux sous les grands arbres', 'Le **square Carpeaux** : dans les caves des Grandes-Carrières, un tapis stocké sans housse peut abriter des mites des vêtements.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:P1340591_Paris_XVIII_square_Carpeaux_kiosque_rwk.jpg'),
      },
      {
        nom: 'La Chapelle et les jardins d’Éole',
        texte: 'À l’est, entre les voies ferrées, de **grandes résidences** côtoient des immeubles anciens. Un même gestionnaire peut y suivre plusieurs immeubles, et c’est une chance : quand plusieurs familles signalent des papillons, une campagne groupée devient possible. Nous préparons une note simple pour les occupants, visitons les appartements volontaires et traitons les **foyers réels** plutôt que l’immeuble entier par principe.',
        photo: photoVille('paris-18', 'jardins-d-eole.jpg', 'Les pelouses et la promenade des jardins d’Éole devant des immeubles', 'Les **jardins d’Éole**, à la Chapelle : dans une résidence, une visite groupée repère les logements d’où partent les mites.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1060192_Paris_XVIII_jardins_d%27Eole_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Dans un studio du 18e, quelle mite vole au-dessus du lit ?',
    intro: 'Quand cuisine et chambre ne font qu’une pièce, l’endroit ne renseigne plus. Fiez-vous à ces quatre photos, et au comportement de l’insecte quand vous allumez.',
    items: [
      {
        nom: 'Elle se pose au mur, ailes en deux tons',
        texte: 'Elle reste tranquille près du plafond, et l’on distingue nettement un **avant gris et un arrière cuivré**. C’est la mite alimentaire. Votre couette n’a rien à craindre : son berceau se trouve dans le riz, les dattes, les cacahuètes, les tisanes ou le chocolat. Cherchez le contenant dont la paroi porte un voile blanc.',
        photo: { ...PH_PYRALE, legende: 'Ailes en deux tons : c’est la **mite alimentaire**, même si elle se pose au-dessus de votre lit.' },
      },
      {
        nom: 'Elle gît derrière le grille-pain',
        texte: 'Là où l’on ne nettoie pas faute d’accès, on retrouve des adultes morts. Leur nombre vous renseigne sur l’**ancienneté** du problème. Regardez aussi au-dessus : une larve rosée qui marche sur le mur a quitté le paquet pour faire son cocon, et elle choisira un angle, une moulure ou l’arrière d’un cadre.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, telle qu’on la trouve derrière un appareil de cuisine jamais déplacé.' },
      },
      {
        nom: 'Elle détale entre deux pulls',
        texte: 'Un éclair **doré** qui court sur la laine et plonge sous la pile : voilà la mite des vêtements. Dans un coffre de lit, elle a tout ce qu’il lui faut, l’ombre, le calme et la matière. Elle-même ne mange rien. Sa descendance s’en charge, dans la **laine, la plume, la soie ou le feutre**, à l’abri d’un petit fourreau.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** court et se cache : dans un studio, le coffre du lit est son meilleur abri.' },
      },
      {
        nom: 'Elle est partie, il reste les trous',
        texte: 'Une écharpe grignotée, un bonnet troué, un tapis usé sous le lit et nulle part ailleurs. Cherchez des **fils soyeux** et des grains de la même couleur que la laine. S’il n’y a que des peaux hérissées de poils, sans soie, ce n’est pas une mite : notre article sur [l’anthrène](/blog/anthrenes-origine-traitement) vous montrera la différence.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage grignoté par des larves** : trous irréguliers et petits grains, sans que l’on ait vu un seul papillon.' },
      },
    ],
  },
  local: {
    titre: 'Petits espaces, grandes réserves : comment les mites s’installent dans le 18e',
    paras: [
      'Tout commence par une **pile**. Trois paquets devant, cinq derrière. Celui du fond date d’une recette tentée une fois. La mite alimentaire pond contre l’emballage, les larves entrent, et rien ne se voit depuis l’avant du placard. Quand le premier papillon apparaît, il y a déjà eu une génération complète, en **50 jours** dans un cas typique. Un placard dont on aperçoit le fond est un placard protégé.',
      'Vient ensuite la **chaleur**. Dans un logement compact, la plaque de cuisson, le réfrigérateur et le radiateur chauffent la même pièce. Le papillon n’émerge que vers **20 °C** : ici, il les a presque tous les jours. L’hiver n’offre donc aucune trêve, et les épices rangées au-dessus de la plaque sont aux premières loges.',
      'Puis il y a le **textile qui sert de rangement**. Le coffre du lit, le dessus d’armoire, le sac de sport rempli de pulls. La mite des vêtements ne s’intéresse pas à ce que vous portez chaque semaine, elle attend ce que vous avez mis de côté. Dans une seule pièce, aucun endroit n’est loin d’elle : la laine peut se faire attaquer à un mètre de l’oreiller, sans qu’aucune bête ne touche jamais le dormeur.',
      'Enfin, le **mouvement**. On emménage, on sous-loue, on récupère un meuble sur le palier, on hérite d’un tapis. Chaque arrivée est une occasion pour l’insecte. La bonne nouvelle est que la petite surface joue aussi en notre faveur : une fois la source trouvée, un studio se traite en **une seule visite bien préparée**, sans recoin oublié.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Paris 18e (75018) : travailler dans 20 ou 100 m²',
    etapes: [
      { t: 'Une photo, une surface, un étage', x: 'Voilà ce qu’il nous faut. En retour, vous recevez le nom de l’insecte et le prix : **dès 120 € TTC pour une pièce**. Un studio dont la cuisine et la penderie partagent la pièce est examiné comme tel. Au-delà, le devis est gratuit ([prix mites](/tarifs/mites)).' },
      { t: 'Le tri par vagues', x: 'Pas besoin de vider tout l’appartement. Nous sortons une étagère, nous l’examinons, nous la traitons, nous passons à la suivante. Le lit sert de table pour les textiles, le plan de travail pour les denrées, et **les deux ne se mélangent jamais**.' },
      { t: 'Le traitement sur mesure', x: 'Embout fin dans les rainures, puis **vapeur sèche** sur les étagères, le sommier et les tapis qui la supportent. Les lainages passent au lavage, au pressing ou au **froid**. Si des larves se sont glissées derrière un meuble fixe, un produit professionnel est déposé dans la fente, aliments et linge éloignés.' },
      { t: 'Le contrôle au mur', x: 'Un **piège à phéromones** par espèce concernée, placé où il ne gêne pas. Vous nous envoyez une photo du carton si vous hésitez. L’intervention est **garantie un an** et suivie d’un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 18e (75018) : cinq logements types, cinq solutions',
    cas: [
      { t: 'Le studio où l’on dort près des placards', x: 'Des papillons sur l’oreiller, et la peur des punaises de lit. Situation type : l’insecte est bicolore, il sort d’un sac de cacahuètes à deux mètres. Le lit n’a pas besoin de traitement. Le meuble de cuisine, oui, avec aspiration des trous d’étagère et des moulures au-dessus.' },
      { t: 'La colocation de quatre', x: 'Quatre étagères, quatre habitudes, une bouteille d’huile pour tous. Nous réunissons les habitants dix minutes, ouvrons tout ensemble et repérons les **paquets orphelins**. Le coût se partage, et le règlement intérieur gagne une ligne : tout ce qui est ouvert va en boîte.' },
      { t: 'Le coffre de lit plein de lainages', x: 'Imaginons un sommier qui se relève, des couvertures dessous depuis trois hivers, un tapis collé au pied. Le coffre est vidé, aspiré joint par joint, passé à la vapeur ; les couvertures sont lavées ou congelées. Le **matelas ne reçoit aucun produit**.' },
      { t: 'Le sac de semoule de vingt kilos', x: 'La moitié est encore bonne, l’autre file. On ne sauve pas un sac de cette taille au congélateur familial : il part, emballé dehors. En revanche, nous vérifions les réserves voisines, le sol dessous et la plinthe derrière, là où des larves ont pu se glisser.' },
      { t: 'Le meublé touristique sous le Sacré-Cœur', x: 'Un voyageur envoie une photo de larve au plafond, le suivant arrive lundi. Nous intervenons entre deux séjours, vidons les **restes laissés par les précédents**, traitons les fentes et remettons une attestation. Le propriétaire supprime ensuite le « panier commun » du placard.' },
    ],
  },
  quiPaie: {
    titre: 'Studio, colocation, meublé du 18e : qui règle le traitement des mites ?',
    paras: [
      'En **colocation**, commençons par la question gênante : à qui était le paquet ? Dans les faits, il est rarement possible de le prouver, et partager la somme évite une brouille. Entre occupants et bailleur, la règle courante est plus claire : ce qui vient des **denrées ou des vêtements des habitants** reste à leur charge.',
      'À l’entrée dans les lieux, le rapport change. Le propriétaire doit livrer un logement **sans infestation d’espèces nuisibles ni de parasites** (article 6 de la loi du 6 juillet 1989), quelle que soit la surface louée. Un studio loué avec des cocons dans les placards ne correspond pas à la définition du logement décent donnée par service-public.fr. Envoyez un courrier daté, gardez vos photos, et ne jetez pas toutes les preuves.',
      'Dans une grande résidence, prévenez le **bailleur ou le gestionnaire** dès que plusieurs voisins sont concernés. Une désinsectisation des parties communes peut figurer dans les charges, mais la recherche dans les logements demande l’accord de chacun. Nos comptes rendus facilitent ces échanges, et l’article [location, copropriété : la part de chacun](/blog/nuisibles-location-copropriete-qui-paie) en donne le cadre.',
    ],
  },
  faq: [
    { q: 'Je vis dans un studio du 18e et des mites volent au-dessus de mon lit : est-ce grave ?', a: 'Ce n’est pas dangereux pour vous, elles ne piquent pas. Regardez les ailes : grises et cuivrées, elles viennent de vos provisions ; dorées et unies, d’un lainage. Dans les deux cas, la source est à quelques mètres et se trouve plus vite que dans une grande maison.' },
    { q: 'Comment conserver un grand sac de riz ou de semoule sans attirer les mites ?', a: 'Répartissez-le le premier jour dans plusieurs seaux ou bidons alimentaires à **joint**, puis notez la date sur chacun. N’ouvrez qu’un contenant à la fois. Un sac roulé sur lui-même, même serré par une pince, ne ferme pas.' },
    { q: 'Combien coûte un traitement contre les mites pour un petit logement du 18e ?', a: 'Le prix de départ est de **120 € TTC pour une pièce**. S’il y a plusieurs pièces, une cave ou un commerce, le devis est gratuit et vous parvient avant le rendez-vous ([grille mites](/tarifs/mites)).' },
    { q: 'Nous sommes en colocation : faut-il que tout le monde soit présent ?', a: 'Ce n’est pas obligatoire, mais chacun doit avoir donné accès à son étagère et à son placard. Une chambre fermée à clé peut contenir le foyer. Prévenez vos colocataires et laissez-nous une liste de ce qu’ils acceptent de jeter.' },
    { q: 'Mon immeuble de Montmartre n’a pas d’ascenseur : est-ce un problème pour le matériel ?', a: 'Non, l’équipement se porte. Indiquez simplement l’étage, le code et l’escalier. Si un tapis doit descendre, prévoyez une seconde personne : une pièce de laine infestée se transporte roulée **et emballée**, jamais à nu dans l’escalier.' },
    { q: 'J’ai récupéré un tapis sur un trottoir de Clignancourt : que faire ?', a: 'S’il est encore dehors, laissez-le. S’il est chez vous, enfermez-le dans une bâche scotchée avant de l’examiner. Un tapis abandonné peut contenir des larves de mites, des anthrènes ou des punaises de lit. Une photo de l’envers nous permettra de vous guider.' },
    { q: 'Je loue un meublé à des touristes près du Sacré-Cœur : comment éviter les mites entre deux séjours ?', a: 'Videz les placards à chaque départ, sans exception, même le sel et le café entamés. Remplacez les plaids de laine par des couvertures lavables. Un piège discret au fond du meuble de cuisine vous alertera avant le prochain commentaire.' },
    { q: 'Faites-vous des visites groupées dans les résidences de la Chapelle ?', a: 'Oui, avec le bailleur ou le syndic. Nous rédigeons l’information aux habitants, planifions les passages par cage d’escalier et rendons un tableau des logements visités. L’objectif est de trouver l’appartement source, pas de traiter tout le monde.' },
    { q: 'Où ranger mes pulls quand je n’ai pas d’armoire ?', a: 'Sous le lit, oui, à condition qu’ils soient **propres et enfermés** dans des bacs à couvercle clipsé ou des housses à glissière. Sortez-les à chaque saison. Évitez le sac de voyage en tissu, dont les coutures laissent passer un insecte de cette taille.' },
    { q: 'Mon congélateur est tout petit : puis-je quand même traiter mes affaires ?', a: 'Par lots, oui. Une écharpe, puis un bonnet, puis un pull, chacun **deux semaines entre −18 et −20 °C** dans un sac bien fermé. Un simple casier à glaçons n’atteint pas toujours cette température : vérifiez avec un thermomètre, ou choisissez le lavage à chaud quand l’étiquette l’autorise.' },
    { q: 'Le couscous ou la farine infestés peuvent-ils être tamisés et gardés ?', a: 'Non. Le tamis retient les larves visibles, pas les œufs ni les crottes. Le produit est à jeter. Seules les denrées restées intactes, mais proches, peuvent être mises quatre jours à −18 °C par précaution avant de changer de contenant.' },
    { q: 'Quel est le meilleur moment pour attraper un papillon et l’identifier ?', a: 'Le soir, dans la pénombre, quand la mite alimentaire circule près du plafond. Posez un verre dessus, glissez une carte, photographiez. Pour la mite des vêtements, soulevez plutôt les piles une par une avec une lampe : elle ne viendra pas à vous.' },
    { q: 'Est-ce que les épices attirent les mites ?', a: 'Elles font partie des aliments possibles, avec le thé, le café et les légumineuses. Achetez de petits volumes, fermez les pots, et contrôlez les mélanges anciens. Un paprika qui forme des fils mérite un examen de toute l’étagère.' },
    { q: 'Les mites abîment-elles les couettes en plumes ?', a: 'Oui, les plumes comptent parmi les matières que mangent les larves de la mite des vêtements. Une couette utilisée chaque nuit et aérée est peu exposée. Celle d’appoint, comprimée dans un coffre, l’est bien davantage.' },
    { q: 'Dois-je laver toute la vaisselle après la découverte de larves ?', a: 'Un lavage courant suffit pour ce qui se trouvait dans le meuble touché. Le plus important est ce qui ne se lave pas : trous de taquets, dessous de tiroirs, joints. C’est là que notre aspirateur passe avant la vapeur.' },
    { q: 'La lavande et les diffuseurs peuvent-ils remplacer un professionnel ?', a: 'Non. Une odeur agréable ne sort pas une larve de son fourreau. Tant que le foyer reste en place, l’insecte se maintient, et l’on perd un mois à attendre un effet. L’appel à un **exterminateur** se justifie dès que les papillons reviennent après un tri sérieux.' },
    { q: 'Peut-on dormir dans la pièce le soir du traitement ?', a: 'Après aspiration et vapeur, oui, dès que tout est sec. Si un insecticide a été appliqué dans une fente du studio, le technicien vous donne un délai à respecter avant de réintégrer la pièce. Nous choisissons l’heure du traitement en conséquence.' },
    { q: 'J’ai peur que ce soit des punaises et non des mites : comment trancher ?', a: 'Une punaise n’a pas d’ailes et se cache dans les coutures du matelas ; une mite vole ou court sur les textiles. Des piqûres, des taches noires sur le drap : ce n’est pas une mite. En cas de démangeaisons avec un animal à la maison, pensez aux [puces à Paris 18e](/puces/paris-18).' },
    { q: 'Couvrez-vous aussi Saint-Ouen, Saint-Denis et les arrondissements voisins ?', a: 'Oui : [mites à Saint-Ouen-sur-Seine](/mites/saint-ouen-sur-seine), [mites à Saint-Denis](/mites/saint-denis), [mites à Aubervilliers](/mites/aubervilliers), [mites à Paris 17e](/mites/paris-17), [mites à Paris 9e](/mites/paris-9), [mites à Paris 10e](/mites/paris-10) et [mites à Paris 19e](/mites/paris-19).' },
    { q: 'Comment prendre rendez-vous ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp, avec une photo, votre étage et la surface. Nous vous répondons tous les jours, et le créneau tient compte de vos horaires, soirée ou week-end compris, sans supplément.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('18e arrondissement de Paris', 'quartiers, communes limitrophes, Montmartre, Goutte-d’Or, la Chapelle'),
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    UKY_612,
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
      titre: 'Mites dans un logement du 18e (75018) : sept idées à garder en tête',
      points: [
        '**Lisez l’insecte, pas l’endroit** : dans une seule pièce, les deux mites se croisent.',
        '**Grand sac, petits contenants** : on répartit dès le premier jour.',
        '**Sous le lit** : des bacs fermés et du linge propre, rien d’autre.',
        '**Un studio se traite vite** une fois la source trouvée.',
        '**À prévoir** : 120 € TTC pour une pièce, devis gratuit pour davantage ([voir les prix](/tarifs/mites)).',
        '**Le matelas, le linge et la nourriture** ne reçoivent jamais d’insecticide.',
        '**Urgence** : équipe joignable 7j/7, soirée comprise, travail garanti un an.',
      ],
    },
    barometre: 'Pas de chiffre sans origine : chaque durée et chaque taille renvoie aux documents listés plus bas. Vous préférez une lecture pratique ? Commencez par [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine), puis [les mites des vêtements, de la cause au remède](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Mite, charançon, moucheron ou punaise ? Faites défiler les photos de [notre outil d’identification](/identifier-nuisible) avant de vider quoi que ce soit.',
    methodes: {
      titre: 'Traitement anti-mites en petit espace : cinq techniques qui tiennent dans une pièce',
      intro: 'Pas de grand déballage. Le traitement se choisit selon ce que l’on peut déplacer, laver, chauffer ou mettre au froid.',
      items: [
        { t: 'L’aspirateur, étagère par étagère', x: 'On traite une zone, on la referme, on avance. Rainures de tiroirs, coffre du lit, moulures : les cocons sont retirés avant tout autre geste, et le sac quitte l’immeuble.' },
        { t: 'La vapeur sèche, près du lit', x: 'Elle n’ajoute aucun produit dans la pièce où l’on dort, un vrai avantage en studio. Sommier, tapis et fauteuil la reçoivent si leur matière l’accepte ; elle n’a pas d’effet prolongé.' },
        { t: 'Le froid, par roulement', x: 'Un congélateur correct prend en charge bonnets, écharpes et petits pulls, un lot après l’autre. Les pièces en attente restent dans des sacs clos, étiquetés à la date d’entrée.' },
        { t: 'Le lavage et le pressing', x: 'Le plus simple quand l’étiquette le permet. Un cycle chaud et un passage au sèche-linge valent bien des sachets parfumés. On ne range qu’après traitement du meuble.' },
        { t: 'L’insecticide, compté', x: 'Réservé aux fentes inaccessibles, manié par un titulaire du Certibiocide. Dans une pièce unique, nous le limitons encore plus et organisons votre retour. Un piège posé ensuite mesure le résultat.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous appeler contre les mites dans le 18e',
      items: [
        { t: 'Une identification claire', x: 'Deux photos comparées, une réponse nette. Pas de traitement du lit pour un paquet de semoule.' },
        { t: 'Un chantier qui respecte votre place', x: 'Nous travaillons par vagues et remettons en ordre au fur et à mesure, pour que vous puissiez dormir chez vous.' },
        { t: 'Un budget lisible', x: 'Le montant est connu avant la visite. Il est identique en soirée, le week-end et les jours fériés.' },
        { t: 'Un langage simple', x: 'Le technicien vous montre la larve, la soie, le cocon. Vous saurez les reconnaître la prochaine fois.' },
        { t: 'Une expérience du collectif', x: 'Colocations, résidences, meublés : nous savons parler à plusieurs personnes et écrire pour toutes.' },
        { t: 'Une présence après coup', x: 'Un an de garantie, une photo de piège commentée, une attestation pour le propriétaire si vous en avez besoin.' },
      ],
    },
    attente: {
      titre: 'Le temps que nous arrivions dans le 18e : gestes utiles et faux pas face aux mites',
      faire: [
        'Séparer en deux tas, **nourriture** d’un côté, **lainages** de l’autre.',
        'Fermer le **sac entamé** dans deux sacs poubelle et le sortir.',
        'Dégager le **coffre du lit** ou le dessus d’armoire pour l’accès.',
        'Éclairer les **moulures** et les cadres à la recherche de cocons.',
        'Prévenir vos **colocataires** et noter ce qui appartient à chacun.',
      ],
      eviter: [
        'Vaporiser un insecticide dans la pièce où **vous dormez**.',
        'Abandonner un tapis infesté sur le **trottoir** ou le palier.',
        'Tasser les pulls troués dans une **valise** de voyage.',
        'Transvaser une farine **déjà filée** dans un joli bocal.',
        'Traiter le lit **par réflexe**, sans savoir quel insecte vole.',
      ],
      note: 'Vous retrouvez de vieilles boules blanches au fond d’un sac ? Si elles contiennent du **paradichlorobenzène**, leur usage comme biocide est interdit dans l’Union européenne depuis 2008, à plus forte raison dans une pièce où l’on dort.',
    },
    tarifsIntro: 'Une seule pièce à traiter, c’est une bonne nouvelle pour le budget. Dans le 18e, le prix du traitement dépend du nombre de zones atteintes, de l’encombrement et de la nature des textiles ; il vous est donné sur photo.',
    garantie: {
      titre: 'Et si les mites reviennent dans votre logement du 18e ?',
      paras: [
        'Gardez d’abord votre calme et le piège au mur. Dans les semaines qui suivent, un ou deux papillons peuvent encore naître de cocons enfouis. S’ils ne trouvent ni paquet ouvert ni laine oubliée, ils n’ont **pas de suite**.',
        'Si vous voyez une chenille, un voile dans un bocal ou un trou neuf, contactez-nous : la **garantie court sur un an**. Nous repartons de la liste des objets entrés depuis notre visite, ouvrons ce qui ne l’avait pas été et reprenons le traitement si besoin. Pour un logement partagé, nous demandons que chaque occupant joue le jeu des boîtes fermées.',
      ],
    },
    pros: {
      titre: 'Épiceries, cafés, scènes et hôtels du 18e : contenir les mites',
      intro: 'De Barbès à la rue des Abbesses, les professionnels travaillent eux aussi dans des locaux étroits. Le traitement s’y organise par rotation, un coin après l’autre.',
      items: [
        { t: 'Épiceries et commerces de la Goutte-d’Or', x: 'Sacs surélevés, allée libre le long du mur, lots datés : nous organisons la réserve avec vous et traitons les fentes sans arrêter la vente. Le cadre est celui du règlement (CE) n° 852/2004.' },
        { t: 'Restaurants et cafés de Montmartre', x: 'Réserves en sous-sol, escalier raide, service continu : nous passons tôt ou tard et laissons un relevé des pièges exploitable en cas de contrôle.' },
        { t: 'Théâtres et cabarets', x: 'Plumes, feutre, laine, velours, loges minuscules. Les costumes sont vus pièce par pièce et traités par petits lots, entre deux représentations.' },
        { t: 'Hôtels et meublés touristiques', x: 'Vérification des couvertures, des moquettes et des kitchenettes au rythme des départs. Conditions et contact sur [l’espace des professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Ranger petit sans nourrir les mites : cinq astuces pour le 18e',
      items: [
        { t: 'Voir le fond du placard', x: 'Une seule rangée de produits, pas deux. Ce que l’on voit, on le mange ; ce que l’on mange ne s’infeste pas.' },
        { t: 'Empiler des boîtes, pas des sachets', x: 'Des contenants carrés à joint gagnent de la place et arrêtent les larves. Le sachet d’origine peut y entrer entier, étiquette comprise.' },
        { t: 'Donner une saison aux lainages', x: 'En mai, tout est lavé et mis en bac. En octobre, tout est ressorti et secoué dehors. Entre les deux, on ouvre une fois.' },
        { t: 'Refuser les cadeaux du trottoir', x: 'Tapis, fauteuil, couverture : la bonne affaire se transforme vite en élevage. Pour un meuble, inspectez la moindre fente avant de monter l’escalier.' },
        { t: 'Remettre à zéro au départ', x: 'Fin de bail, changement de colocataire, retour de sous-location : placard vidé, aspiré, essuyé. L’occupant suivant vous dira merci.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 18e (75018) : on vous répond, même tard',
      paras: [
        'Des larves qui tombent du plafond sur la table, un état des lieux dans deux jours, un voyageur qui menace d’annuler, un stock d’épicerie en jeu : l’**urgence** a plusieurs visages dans le 18e. Nous décrochons sept jours sur sept, en soirée et les jours fériés, au même prix.',
        'Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp. L’**exterminateur** identifie la mite, vous indique ce qui doit sortir tout de suite de la pièce, puis réserve l’heure du traitement avec vous.',
      ],
    },
    mairieNote: 'La **mairie du 18e** n’envoie personne pour des mites dans un appartement. Le bon interlocuteur est le **propriétaire** pour un logement loué infesté dès l’arrivée, le **bailleur social** ou le **syndic** pour une résidence. Un logement indécent ou insalubre se signale, lui, aux services compétents de la Ville.',
  },
}

export default fiche
