// Mites à Tremblay-en-France (25/12/2026). Angle : la dîme. Dans la ville de la grange aux dîmes, qui vécut du grain et de la laine de mouton, les mites prélèvent leur part : combien, sur quoi, et comment cesser de payer.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/tremblay-en-france.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'
const GEO = geo('93073', 'Tremblay-en-France')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une poignée de semoule ici, un col de laine là : les mites prélèvent leur part sans rien demander. À Tremblay-en-France, où une grange aux dîmes rappelle le temps des récoltes ponctionnées, nous cherchons sur quoi l’insecte se sert, nous lui coupons les vivres et nous traitons la cuisine ou la penderie.',
  societe: {
    titre: 'Société de désinsectisation à Tremblay-en-France (93290) : ne plus payer la dîme aux mites',
    paras: [
      'Autrefois, la dîme se prenait sur le grain et finissait dans la grange du **Vieux-Pays**. D’après Wikipédia, les habitants de Tremblay vivaient alors de la **culture des céréales** et de la vente de **laine de mouton**. Curieuse coïncidence : ce sont exactement les deux richesses que convoitent les mites. La **mite alimentaire** se sert dans la farine, les graines et les fruits secs ; la **mite des vêtements** se sert dans la laine, la soie, la plume, la fourrure, le feutre et le cuir.',
      'Ce prélèvement passe inaperçu parce que le percepteur ne se montre pas. Le papillon que l’on chasse d’un revers de main ne mange rien, ou presque rien de ce qui vous appartient : c’est la **larve**, cachée au milieu du stock, qui consomme. Écraser l’adulte ne rend donc pas la farine. Notre **société de désinsectisation** commence par repérer la réserve ponctionnée, puis elle choisit le traitement qui convient à la pièce et à la matière.',
      'La ville compte **38 348 habitants** sur **22,66 km²**, partagés presque à égalité entre maisons et appartements selon Wikipédia. Nos techniciens **Certibiocide** partent de Saint-Maurice et interviennent tous les jours, soir et week-end au même tarif. Si vous trouvez des crottes noires au lieu de fils de soie, le voleur est d’une autre taille : voyez la [dératisation à Tremblay-en-France](/deratisation/tremblay-en-france).',
    ],
  },
  chiffres: [
    { valeur: '22,66 km²', texte: 'pour 38 348 habitants à Tremblay-en-France, soit 1 692 par km² : de la place pour des garages, des remises et des réserves où une larve peut manger en paix.', source: GEO },
    { valeur: '50,4 %', texte: 'des logements de la commune sont des maisons individuelles : un logement sur deux peut avoir des combles ou une dépendance à inspecter.', source: wiki('Tremblay-en-France', 'habitat et logement') },
    { valeur: '12 à 14 mm', texte: 'la taille d’une larve de mite alimentaire en fin de croissance : c’est elle qui se nourrit, pas le papillon.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle chez la mite des vêtements , toutes promises au même manteau si personne ne l’ouvre.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Où les mites se servent à Tremblay-en-France : du Vieux-Pays au canal',
    intro: 'Un sud urbanisé, un village entouré de champs, un nord occupé par l’aéroport et les activités : la commune juxtapose trois mondes. Pour chacun, nous nous demandons quelle est la réserve la moins surveillée, car c’est là que la ponction dure le plus longtemps.',
    zones: [
      {
        nom: 'Le Vieux-Pays, un village au milieu des terres',
        texte: 'Des maisons de village autour d’une place, des murs épais, des champs tout autour : le **Vieux-Pays** est resté préservé, écrit Wikipédia. Une bâtisse de ce genre peut offrir un grenier, une remise et un placard maçonné. Si une malle de lainages y attend depuis longtemps, elle constitue une réserve idéale pour les larves de la **mite des vêtements**, qui fuient la lumière. Nous demandons donc à voir le haut de la maison avant même d’ouvrir la penderie de la chambre.',
        photo: photoVille('tremblay-en-france', 'vieux-pays.jpg', 'Vue panoramique de la place du Vieux-Pays à Tremblay-en-France', 'La **place du Vieux-Pays** : dans une maison de village, une malle de laine oubliée au grenier nourrit les mites à l’abri des regards.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Tremblay-en-France_-_Vieux-Pays_panoramique_01.jpg'),
      },
      {
        nom: 'La grange aux dîmes et les anciennes fermes',
        texte: 'La **grange aux dîmes** date du XIIIe siècle ; une ferme voisine conserve un porche surmonté d’un pigeonnier. Quand un bâtiment agricole a été transformé en logement, les oiseaux n’ont pas toujours déménagé. Or un **nid abandonné** contient des plumes, et l’université du Kentucky le range parmi les points de départ d’une infestation de lainages. Un pull troué sous une charpente de ferme nous fait lever la tête avant de baisser les yeux sur l’armoire.',
        photo: photoVille('tremblay-en-france', 'grange-dimes.jpg', 'La grange aux dîmes fortifiée de Tremblay-en-France', 'La **grange aux dîmes** : on y entreposait la part prélevée sur les récoltes, celle que les mites prennent aujourd’hui dans nos placards.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Grange_D%C3%AEmes_Tremblay_France_2.jpg'),
      },
      {
        nom: 'Le centre-ville, ses appartements et ses cuisines chauffées',
        texte: 'Le **Mikado**, le secteur du **boulevard de l’Hôtel-de-Ville** et leurs voisins forment un centre d’immeubles. En appartement, pas de grange : le stock tient sur trois étagères, au-dessus d’un four ou près d’une colonne de chauffage. Le papillon de la mite alimentaire demande environ **20 °C** pour sortir du cocon ; un logement chauffé les lui donne en plein hiver. La recherche va vite, à condition d’ouvrir chaque paquet, même celui acheté la semaine dernière.',
        photo: photoVille('tremblay-en-france', 'hotel-de-ville.jpg', 'L’hôtel de ville de Tremblay-en-France, ses piliers de béton, ses baies vitrées et son parvis pavé', 'L’**hôtel de ville**, au centre de Tremblay-en-France : dans les appartements proches, les mites alimentaires peuvent se reproduire tout l’hiver.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Tremblay_France_1.jpg'),
      },
      {
        nom: 'Les Cottages, le Bois-Saint-Denis et le Vert-Galant',
        texte: 'Les lotissements pavillonnaires ont été bâtis à partir des années 1920 le long de la voie ferrée. Un pavillon, c’est une cuisine, mais peut-être aussi un garage où dorment des **croquettes**, un abri où reste un fond de **graines pour oiseaux**. Ces deux provisions figurent parmi celles que la mite alimentaire préfère. Si vos placards sont impeccables et que les papillons continuent de traverser le salon, la perception se fait sans doute de l’autre côté de la porte du garage.',
        photo: photoVille('tremblay-en-france', 'avenue-chenes.jpg', 'Avenue des Chênes à Tremblay-en-France : trottoir rouge, treillis vert sur muret et photinia aux pousses écarlates devant une maison à lucarnes', 'L’**avenue des Chênes** : dans une rue de maisons, le sac de croquettes du garage compte autant que les placards de la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Ch%C3%AAnes_-_Tremblay-en-France_(FR93)_-_2023-04-07_-_1.jpg'),
      },
      {
        nom: 'Le canal de l’Ourcq et les zones d’activités',
        texte: 'Au sud, le **canal** borde les derniers pavillons ; le long de l’A104, une centaine d’entreprises occupent 38 hectares. Un entrepôt qui reçoit des denrées sèches, des tapis ou des vêtements joue gros : une seule palette ponctionnée fait douter de toutes les autres. Nous y raisonnons par lots, en isolant ce qui est suspect, puis en traitant les fentes du bâtiment sans approcher un insecticide de la marchandise.',
        photo: photoVille('tremblay-en-france', 'canal-ourcq.jpg', 'Le canal de l’Ourcq à Tremblay-en-France, une eau lisse entre deux rideaux d’arbres et le chemin de halage', 'Le **canal de l’Ourcq**, qui servait jadis à porter les récoltes vers Paris : un stock alimentaire en transit peut transporter des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Ourcq_-_Tremblay-en-France_(FR93)_-_2026-07-22_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Qui prend sa part chez vous ? Les mites de Tremblay-en-France en quatre images',
    intro: 'Deux percepteurs, deux territoires. L’un tient la cuisine, l’autre la garde-robe, et ils n’échangent jamais leurs places. Comparez l’insecte que vous avez vu avec ces photos avant de vider quoi que ce soit.',
    items: [
      {
        nom: 'Le percepteur du grain : la pyrale des fruits secs',
        texte: 'Posée sur un mur, elle ressemble à un petit éclat de bois bicolore : **gris clair** près de la tête, **cuivrée** vers l’arrière. Elle ne vide pas vos paquets elle-même. Son rôle est de déposer sa ponte, **100 à 300 œufs**, là où ses larves trouveront à manger. L’éclosion vient en **2 à 14 jours**. Un adulte aperçu près d’une étagère signale donc un prélèvement en cours ou sur le point de commencer.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs**, mite de la cuisine : une moitié claire, une moitié cuivrée, facile à reconnaître au repos.' },
      },
      {
        nom: 'Le même insecte, retrouvé sec au fond d’un bocal',
        texte: 'Un papillon mort garde assez de couleurs pour être nommé. Regardez surtout ce qui l’entoure : des **voiles de soie** qui collent les grains entre eux, des miettes agglomérées, une chenille **blanc sale ou rosée**. Plus vous comptez d’insectes, plus la ponction est ancienne, explique l’université du Kentucky. Une seule aile dans un sachet d’amandes mérite déjà que l’on contrôle les voisins de rangée.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : dans une réserve tremblaysienne, elle indique le paquet à ouvrir en premier.' },
      },
      {
        nom: 'Le percepteur de la laine : la teigne dorée',
        texte: '**7 à 10 mm**, une robe unie couleur paille, et une aversion pour le jour : la **mite des vêtements** s’enfonce dans un pli dès que la porte s’ouvre. L’adulte n’a même pas besoin de se nourrir. Il cherche un lainage tranquille pour ses œufs. Les habits que l’on porte régulièrement sont rarement touchés, alors que le manteau réservé aux grandes occasions paie pour toute la penderie.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un reflet de paille dorée, une taille minuscule et une préférence nette pour l’obscurité.' },
      },
      {
        nom: 'Le reçu laissé sur le tissu',
        texte: 'Le prélèvement laisse une trace : trou aux bords irréguliers, poil rasé, **étuis de soie** accrochés à la couture, grains minuscules de la **même teinte que l’étoffe**. Les larves vont d’abord aux cols et aux revers, où la transpiration s’est déposée. Si vous ne trouvez aucune soie mais de petites **peaux velues**, ce n’est pas une mite : l’anthrène partage le même menu.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage ponctionné** par des larves : fibres coupées, grains sombres et zones claires où le tissu s’amincit.' },
      },
    ],
  },
  local: {
    titre: 'Ce que les mites prennent, et ce qu’elles laissent, dans une maison tremblaysienne',
    paras: [
      'Commençons par ce qui les intéresse. Côté cuisine : les **farines grossières** plus que les fines, la semoule, les noix, le chocolat, le lait en poudre, les légumes secs, les pâtes, le thé et les épices. Côté textiles : toute fibre d’**origine animale**. Le reste de la maison ne craint rien. Savoir cela évite de vider six pièces pour un problème qui tient dans une seule, et permet de concentrer l’effort sur quelques objets.',
      'Vient ensuite la question du **montant**. Une larve isolée mange peu ; une génération entière gâte un sac. La mite alimentaire peut boucler son cycle en **25 jours** quand il fait chaud, le délai habituel tournant autour de **50 jours**. La mite des vêtements prend son temps, d’**un mois à deux ans**. La première ruine vite un placard, la seconde grignote longtemps un vestiaire. Dans les deux cas, la perte s’alourdit tant que le foyer reste nourri.',
      'La bonne parade consiste à **retirer l’assiette**. Une réserve en bocal fermé n’est plus taxable. Un lainage propre, rangé dans une housse close, non plus. À l’inverse, un paquet pincé, un carton de déménagement ou un panier de pelotes ouvert restent à la portée des larves. Si votre logement dispose d’un garage, d’une cave ou d’une remise, étendez cette règle jusque-là : la porte de la cuisine n’arrête pas un papillon.',
      'Enfin, il y a ce que l’on ne remarque pas parce que cela ne se mange pas et ne se porte pas : un **bouquet d’épis** au mur, un chapeau de feutre décoratif, un tapis qui passe sous l’armoire. Tremblay garde autour d’elle une plaine de cultures, et un bouquet de blé séché y a sa place sur une cheminée. Il peut aussi nourrir des mites alimentaires. Nous l’ajoutons à la liste, au même titre que la farine.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Tremblay-en-France (93290) : quatre étapes pour couper les vivres',
    etapes: [
      { t: 'Faire les comptes', x: 'Au téléphone ou par WhatsApp, vous dites ce qui manque : combien de lainages troués, combien de paquets touchés, dans quelles pièces. Une photo de l’insecte complète le tableau. Nous annonçons un prix **dès 120 € TTC** pour une cuisine ou une penderie, un devis au-delà ([tarifs contre les mites](/tarifs/mites)).' },
      { t: 'Retrouver le grenier du voleur', x: 'Le technicien ouvre, soulève, déplace : paquets, étagères, plinthes, dessous de tapis, malles, dépendances. Il remonte des dégâts vers la réserve qui nourrit les larves. Le traitement n’a de sens qu’une fois cette adresse connue.' },
      { t: 'Supprimer et traiter', x: 'Ce qui est perdu part dans un sac fermé. Ensuite viennent l’**aspiration** des recoins, la **vapeur sèche** sur les supports qui l’acceptent, le **froid** pour les étoffes délicates et, au besoin, un **insecticide professionnel** déposé dans les fentes. Vos denrées, vos habits et votre literie n’en reçoivent jamais.' },
      { t: 'Vérifier que plus rien ne disparaît', x: 'Un **piège à phéromones** laissé sur place compte les mâles restants. Si le chiffre tombe, la perception est finie. Sinon, la **garantie 1 an** prend le relais et nous revenons si besoin. Une attestation est remise pour le bailleur ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Tremblay-en-France (93290) : cinq prélèvements imaginés',
    cas: [
      { t: 'La semoule du placard d’angle', x: 'Imaginons un meuble d’angle dont le fond reste invisible. Un paquet entamé y glisse, les larves s’y installent, et chaque nouveau paquet posé devant est touché à son tour. Notre technicien sort tout, aspire les rainures, traite le meuble, puis ne laisse revenir que des bocaux fermés.' },
      { t: 'Le costume de cérémonie', x: 'Situation type avant traitement : un costume porté deux fois, rangé sans nettoyage, retrouvé avec un revers percé. Il n’est sans doute pas seul. Nous examinons les vêtements suspendus de part et d’autre, le bas de l’armoire et le tapis voisin avant de dire quelle étendue traiter.' },
      { t: 'Les graines du jardin ouvrier', x: 'Un seau de graines remonté au garage pour l’hiver, couvercle posé de travers. Dans ce cas d’école, la cuisine reçoit les papillons alors que le foyer est à dix mètres. Le seau est vidé hors de la maison, le garage inspecté et traité, la cuisine contrôlée.' },
      { t: 'Le nid sous le toit d’une vieille ferme', x: 'Des trous reviennent dans la chambre du haut malgré deux grands nettoyages. L’hypothèse à vérifier est un nid délaissé dans la charpente. S’il est vide et accessible, il est retiré, puis le traitement porte sur le passage entre le comble et la chambre.' },
      { t: 'La palette de fruits secs', x: 'Un professionnel constate des fils de soie sur un carton à la réception. On isole la palette, on ouvre un échantillon des lots voisins, on traite les fentes de l’allée. Le compte rendu écrit garde la trace de ce qui a été vu, écarté et traité.' },
    ],
  },
  quiPaie: {
    titre: 'Et la facture du traitement ? Locataire, propriétaire ou copropriété à Tremblay-en-France',
    paras: [
      'Quand la mite arrive dans un paquet de courses ou s’installe dans un pull rangé sale, l’occupant règle en principe l’intervention. L’insecte dépend alors de ses provisions et de ses affaires, non du bâtiment. Dans un pavillon occupé par son propriétaire, la question ne se pose même pas.',
      'En location, tout dépend de la **date**. Un bailleur doit livrer un logement où ne vit aucun parasite : la loi du 6 juillet 1989 l’écrit à son article 6, et la notion de logement décent, telle que la présente service-public.fr, va dans le même sens. Des cocons sous une étagère le jour de l’entrée dans les lieux se signalent donc sans délai, par écrit, avec des photos.',
      'Dans un immeuble du centre-ville, un foyer situé dans un local commun regarde le **syndic** ou le bailleur. La désinsectisation des parties communes figure parmi les charges récupérables auprès des locataires. Notre attestation indique l’espèce et les lieux traités, ce qui aide à trancher ([qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Tremblay-en-France ?', a: 'Comptez à partir de **120 € TTC** pour une pièce, cuisine ou penderie. Une maison entière, un entrepôt ou un commerce font l’objet d’un devis gratuit, établi après échange et photos. Tout est expliqué sur la page [prix mites](/tarifs/mites).' },
    { q: 'J’habite une ancienne ferme du Vieux-Pays : par où commencer la recherche ?', a: 'Par le haut si ce sont des lainages, par les réserves si ce sont des papillons de cuisine. Une charpente peut abriter un nid délaissé, une remise peut garder un sac de grain. Notez ces endroits avant notre appel, nous les inscrirons au programme de la visite.' },
    { q: 'Les champs autour de Tremblay attirent-ils les mites alimentaires chez moi ?', a: 'Rien ne permet de l’affirmer. Le foyer d’une infestation domestique est un aliment sec stocké à l’intérieur : farine, graines, fruits secs, croquettes. Cherchez dans vos réserves avant d’accuser la plaine.' },
    { q: 'Puis-je garder un bouquet de blé séché au salon ?', a: 'Oui, à condition de le surveiller. Les décorations en épis ou en fleurs séchées peuvent nourrir la mite alimentaire. Des miettes sous le vase ou un fil de soie entre les grains doivent vous alerter : dans ce cas, sortez-le de la maison dans un sac noué.' },
    { q: 'Mon garage du Vert-Galant sert de réserve : faut-il le faire traiter aussi ?', a: 'Seulement s’il contient un foyer. Nous ouvrons les sacs de croquettes, de graines et les cartons de textiles qui s’y trouvent. Si rien n’est atteint, le traitement reste limité à la cuisine, et nous vous laissons une consigne simple : des bacs à couvercle.' },
    { q: 'Ma pelote de laine et mon panier de tricot sont-ils menacés ?', a: 'Oui, une pelote est de la laine à l’état pur, immobile et sombre à l’intérieur. Enfermez l’ouvrage en cours dans une boîte étanche. Si vous trouvez un étui de soie, mettez toute la corbeille dans un sac fermé et envoyez-nous une image.' },
    { q: 'Je travaille en horaires décalés près de l’aéroport : pouvez-vous passer le soir ?', a: 'Oui. Nous intervenons sept jours sur sept, soirée et week-end compris, sans majoration. Dites-nous vos créneaux au moment du devis ; il faut seulement que les placards ou la penderie soient accessibles à l’arrivée du technicien.' },
    { q: 'Un entrepôt de Tremblay qui stocke des denrées doit-il agir contre les mites ?', a: 'Le règlement européen n° 852/2004 demande aux professionnels de l’alimentation de maîtriser les organismes nuisibles. Un lot infesté s’isole, le local se traite et l’action se consigne. Nous établissons un devis selon la surface et les produits présents.' },
    { q: 'Une larve peut-elle vraiment vider un paquet de farine ?', a: 'Seule, non. Mais une ponte compte jusqu’à 300 œufs, et ce que les larves ne mangent pas est souillé de soie et de déjections. Le paquet entier est perdu bien avant d’être vide. Il se jette fermé, dans un sac noué, hors du logement.' },
    { q: 'Pourquoi la larve quitte-t-elle la nourriture ?', a: 'Pour changer de forme. Une fois rassasiée, la larve de mite alimentaire grimpe vers l’angle du mur et du plafond et y file son cocon. Vous la voyez donc loin du paquet qui l’a nourrie. C’est un indice utile : le foyer est dans la même pièce ou tout près.' },
    { q: 'Comment distinguer à coup sûr les deux sortes de mites ?', a: 'La couleur tranche : ailes claires puis cuivrées pour celle de la cuisine, doré uniforme pour celle des lainages. Le comportement aussi, car la seconde évite la lumière. Un [comparatif illustré](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aide, et notre équipe confirme sur photo.' },
    { q: 'Les mites s’attaquent-elles au coton et au synthétique ?', a: 'Non, seules les fibres et peaux d’origine animale les nourrissent. Un drap de coton troué a donc une autre explication. Regardez en revanche les vêtements mélangés, dont une partie de la fibre peut les intéresser.' },
    { q: 'Que faire d’un petit sachet de graines douteux ?', a: 'S’il n’est pas franchement infesté, enfermez-le et placez-le **quatre jours à −18 °C**, durée donnée par l’université du Kentucky pour un petit volume. S’il contient déjà des fils, des larves ou des papillons, jetez-le.' },
    { q: 'Et pour un pull en cachemire ?', a: 'Le froid convient, mais il demande plus de patience : au moins **deux semaines entre −18 et −20 °C**, sous emballage étanche, d’après English Heritage. Le lavage à chaud ou le nettoyage à sec restent possibles quand l’étiquette l’autorise.' },
    { q: 'Le coffre en cèdre de ma grand-mère protège-t-il mes lainages ?', a: 'Peu, si l’on en croit l’université du Kentucky, pour qui ce bois se montre rarement efficace. Un coffre qui ferme mal, même parfumé, laisse entrer un insecte de quelques millimètres. Une housse close et un textile propre font mieux.' },
    { q: 'J’ai retrouvé de vieilles boules blanches au grenier, puis-je les réutiliser ?', a: 'Non. Si elles contiennent du paradichlorobenzène, leur usage comme biocide est interdit en Europe depuis 2008. Laissez-les emballées, et surtout pas dans une armoire.' },
    { q: 'Les mites transmettent-elles des maladies ?', a: 'Aucune transmission n’est connue, et elles ne piquent pas. Des réactions allergiques restent possibles avec la mite des vêtements. Des boutons alignés au réveil font penser à un autre insecte : lisez notre page [punaises de lit à Tremblay-en-France](/punaises-de-lit/tremblay-en-france).' },
    { q: 'Le piège collant du commerce peut-il régler le problème ?', a: 'Il n’attire que les mâles d’une espèce. Les femelles continuent de pondre et les larves de se servir. Nous employons ces pièges comme un compteur, après le traitement, pour savoir si l’élimination est acquise.' },
    { q: 'Intervenez-vous contre les mites autour de Tremblay-en-France ?', a: 'Oui, notamment chez ses voisines : [Villepinte](/mites/villepinte), [Vaujours](/mites/vaujours), [Villeparisis](/mites/villeparisis), [Mitry-Mory](/mites/mitry-mory) et [Gonesse](/mites/gonesse). Notre méthode complète est décrite sur la page [service mites](/services/mites).' },
    { q: 'Dois-je tout laver avant votre venue ?', a: 'Non, et mieux vaut éviter. Un placard récuré ne raconte plus rien. Mettez à part les objets atteints, dans des sacs fermés, et laissez les traces en place. Pour convenir du passage, appelez le **07 68 07 72 19** : le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Tremblay-en-France', 'quartiers, logement, histoire, canal de l’Ourcq'),
    UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Tremblay-en-France (93290) : le résumé en 7 lignes',
      points: [
        '**La cible** : la larve, qui mange ; pas le papillon, qui pond.',
        '**Le butin** : aliments secs d’un côté, fibres animales de l’autre.',
        '**Le lieu** : cuisine, penderie, mais aussi garage, comble et remise.',
        '**Le tarif** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([détail des prix](/tarifs/mites)).',
        '**La méthode** : tri, aspiration, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Le contrôle** : pièges à phéromones et garantie 1 an.',
        '**L’urgence** : un technicien joignable 7j/7, sans supplément le dimanche.',
      ],
    },
    barometre: 'Toutes les durées et tailles citées ici viennent d’universités ou de sources publiques listées en fin de page. Nos dossiers approfondissent [la mite de la cuisine](/blog/mites-alimentaires-cuisine) et [celle des lainages](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte trouvé dans votre réserve n’a ni ailes cuivrées ni reflet doré ? Passez-le d’abord dans notre outil [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Reprendre la main sur ses réserves : les cinq moyens du traitement anti-mites',
      intro: 'Chaque moyen agit sur un maillon différent. Certains retirent les larves, d’autres atteignent celles que l’on ne voit pas, le dernier mesure le résultat. Un bon traitement les combine selon ce que le technicien trouve chez vous.',
      items: [
        { t: 'Trier le stock', x: 'On sépare le perdu, le douteux et le sain. C’est l’étape la moins spectaculaire et la plus rentable, puisqu’elle supprime d’un coup la nourriture et les larves qui s’y trouvent.' },
        { t: 'Aspirer les cachettes', x: 'Rainures, trous de taquets, dessous de plinthes, lisière des tapis : l’embout étroit y prend œufs, larves et cocons. Le contenu de l’appareil quitte ensuite la maison dans un sac noué.' },
        { t: 'Passer la vapeur sèche', x: 'La chaleur atteint une fente ou l’envers d’un tapis sans laisser de produit. Elle se réserve aux matériaux qui la supportent, une moquette solide plutôt qu’une soie ancienne.' },
        { t: 'Mettre au froid', x: 'Pour une étole de soie ou un col de fourrure, le congélateur remplace la chaleur. L’emballage doit être étanche et la durée respectée jusqu’au bout.' },
        { t: 'Déposer un insecticide ciblé', x: 'Un biocide professionnel, appliqué par un technicien formé, dans les interstices seulement. Il complète le reste quand les larves se sont dispersées dans la pièce.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation face aux mites de Tremblay-en-France : six engagements concrets',
      items: [
        { t: 'Compter avant de traiter', x: 'Nous évaluons ce qui est touché. Le traitement suit cette mesure, il ne la précède pas.' },
        { t: 'Aller jusqu’à la remise', x: 'Maison de village ou pavillon : les dépendances font partie de l’inspection dès lors qu’elles abritent des réserves.' },
        { t: 'Respecter les matières', x: 'Laine fine, tapis ancien, cuir : la technique est choisie pour l’objet, et nous vous disons si le jeu n’en vaut pas la chandelle.' },
        { t: 'Un montant annoncé', x: 'Vous connaissez le prix avant le déplacement. Dimanche ou soirée, il reste identique.' },
        { t: 'Une certification obligatoire', x: 'Le Certibiocide encadre l’usage des biocides professionnels. Tous nos techniciens le détiennent.' },
        { t: 'Une trace écrite', x: 'Attestation, consignes, garantie d’un an : trois documents utiles si quelqu’un vous demande des comptes.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Tremblay-en-France : limiter la ponction des mites',
      faire: [
        'Enfermer les **paquets entamés** dans des sacs noués, un par étagère.',
        'Garder un **papillon** ou une **larve** dans un petit pot, ou le photographier.',
        'Isoler le **lainage percé** sans le brosser ni le secouer.',
        'Dresser la liste des **réserves hors cuisine** : garage, remise, cave.',
        'Libérer l’accès aux **plinthes** et au bas de l’armoire.',
      ],
      eviter: [
        'Pulvériser un **aérosol** sur des étagères qui recevront des aliments.',
        'Donner ou vendre un **textile** sorti de la penderie touchée.',
        'Mélanger les **courses du jour** aux paquets non contrôlés.',
        'Repeindre ou reboucher avant d’avoir **aspiré** les fentes.',
        'Répartir les pulls dans **d’autres chambres** pour les mettre à l’abri.',
      ],
      note: 'Aucun papillon, aucune soie, mais des trous et de minuscules peaux velues ? Notre article sur [les anthrènes](/blog/anthrenes-origine-traitement) correspond mieux à votre situation.',
    },
    tarifsIntro: 'Le coût d’un traitement à Tremblay-en-France suit l’étendue du prélèvement : une étagère, une penderie, une maison avec ses dépendances. Le montant vous est donné avant tout déplacement.',
    garantie: {
      titre: 'Et si les mites reviennent prendre leur part ? Un an de garantie',
      paras: [
        'Après une intervention, un papillon tardif peut encore éclore d’un cocon que la larve avait filé auparavant. Cela n’annonce pas une nouvelle récolte. Observez, comptez, laissez le piège en place et ne bouleversez pas le rangement.',
        'En revanche, une larve fraîche dans un bocal ou un nouveau trou dans un vêtement propre justifient un appel. Durant douze mois, nous rouvrons l’enquête et complétons le traitement si besoin. Deux règles restent de votre côté : aliments secs sous couvercle étanche, laines nettoyées avant d’être remisées.',
      ],
    },
    pros: {
      titre: 'Mites et entreprises de Tremblay-en-France : protéger un stock, une chambre, un rayon',
      intro: 'La proximité de l’aéroport et des zones d’activités fait passer ici des marchandises de toute sorte. Une réserve professionnelle se traite sur devis, hors présence du public, avec un document remis à la fin.',
      items: [
        { t: 'Logistique et entrepôts', x: 'Repérage des lots suspects, traitement des fentes et des racks vides, pièges de suivi. Nous adaptons la visite aux heures de quai.' },
        { t: 'Restauration et boulangerie', x: 'Farines, graines, chocolat : la réserve sèche est inspectée sac par sac. L’attestation sert de preuve lors d’un contrôle d’hygiène.' },
        { t: 'Hôtellerie et meublés', x: 'Couvertures, tapis, tentures : nous examinons les chambres et la lingerie, puis le traitement se glisse entre deux occupations.' },
        { t: 'Commerces d’habillement et de tapis', x: 'Un article infesté contamine le portant ou la pile voisine. Isolement, vapeur ou froid selon la matière, insecticide réservé au local.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination, garder ses réserves pour soi : cinq réflexes',
      items: [
        { t: 'Acheter à la mesure', x: 'Un paquet fini en trois semaines nourrit rarement plusieurs générations. Le sac géant, lui, reste ouvert longtemps.' },
        { t: 'Fermer pour de bon', x: 'Couvercle à vis ou à joint, verre ou plastique épais. Un carton replié reste une invitation.' },
        { t: 'Laver, sécher, ranger', x: 'Dans cet ordre, et sans sauter la première étape : la sueur d’un col suffit à attirer une ponte.' },
        { t: 'Ouvrir ce qui dort', x: 'La malle, la housse, le tapis roulé : une visite de temps à autre interrompt une ponction avant qu’elle ne coûte cher.' },
        { t: 'Penser aux dépendances', x: 'Les croquettes et les graines du garage méritent le même bac étanche que la farine de la cuisine.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Tremblay-en-France (93290) : quand le stock fond à vue d’œil',
      paras: [
        'Un rayon entier souillé avant l’ouverture, une étole de famille menacée, une cuisine où les larves tombent du plafond : dans ces cas, chaque jour compte. Nous prenons l’**urgence** au sérieux, y compris le soir, le week-end et les jours fériés.',
        'Composez le **07 68 07 72 19** ou envoyez votre photo sur WhatsApp. Un **exterminateur** certifié vous indique quoi mettre à l’écart, vous donne un prix et organise le passage à Tremblay-en-France.',
      ],
    },
    mairieNote: 'La **mairie** de Tremblay-en-France n’a pas à traiter les mites d’une cuisine privée. Tournez-vous vers votre **bailleur** ou votre **syndic** si le foyer se trouve dans un local commun ; le service communal d’hygiène s’adresse plutôt aux logements insalubres.',
  },
}

export default fiche
