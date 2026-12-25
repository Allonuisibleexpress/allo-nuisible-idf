// Mites à Villeneuve-la-Garenne (25/12/2026). Angle : l’appât. Dans l’ancien hameau de pêcheurs, on demande d’abord ce qui attire et nourrit chaque mite (farine, sueur, plume, chaleur, phéromone), puis on retire l’appât avant de traiter.
// Pas de dossier dératisation : faits repris des pages déjà en ligne (lib/refonte-punaises.ts, refonte-guepes.ts, refonte-frelons.ts, refonte-diogene.ts ; Insee et Wikipédia) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92078', 'Villeneuve-la-Garenne')
const INSEE = { label: 'Insee, dossier complet, Villeneuve-la-Garenne (92078) : logements, statut d’occupation et ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92078' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un pêcheur sait que le poisson vient à l’appât. Une mite aussi : farine grossière pour l’une, laine portée et plume pour l’autre. À Villeneuve-la-Garenne, ancien hameau de pêcheurs, nous cherchons ce qui attire l’insecte chez vous, nous retirons cet appât, puis nous traitons l’endroit où il s’est installé.',
  societe: {
    titre: 'Société de désinsectisation à Villeneuve-la-Garenne (92390) : retirer l’appât, puis traiter les mites',
    paras: [
      'Avant ses tours, Villeneuve-la-Garenne fut une file de maisons de **pêcheurs**, étirée sur un kilomètre au bord de la Seine. Gardons leur première question : **qu’est-ce qui mord, et à quoi ?** La mite alimentaire cherche une denrée sèche où pondre. La mite des vêtements cherche une fibre animale, de préférence imprégnée de sueur. Deux insectes, deux appâts, et donc deux recherches, puis deux traitements, que notre **société de désinsectisation** ne mélange jamais.',
      'La commune loge **26 021 habitants** sur **3,20 km²** (Insee), et **93,1 %** de ses logements sont des appartements. Un papillon aperçu dans le séjour peut donc venir de votre cuisine comme d’une autre. Plutôt que de courir après lui, nous dressons la liste de ce qui le retient : un sachet de semoule entamé, les croquettes du chat, un manteau accroché sans avoir été nettoyé, un oreiller en plumes relégué au fond d’un placard.',
      'Notre équipe **Certibiocide** part de **Saint-Maurice** et arrive par l’A86, qui longe le sud de la commune, tous les jours de la semaine, soirée et dimanche au même prix. L’insecte que vous avez vu ne vole pas et se cache dans le lit ? C’est une autre histoire, racontée sur la page [punaises de lit à Villeneuve-la-Garenne](/punaises-de-lit/villeneuve-la-garenne).',
    ],
  },
  chiffres: [
    { valeur: '18,1 ans', texte: 'c’est l’ancienneté moyenne des locataires HLM dans leur logement à Villeneuve-la-Garenne : de quoi oublier plus d’un lainage au fond d’un placard.', source: INSEE },
    { valeur: '8 131', texte: 'habitants par km² à Villeneuve-la-Garenne, soit 26 021 personnes sur 3,20 km² : des cuisines empilées, entre lesquelles un papillon trouve parfois un passage.', source: GEO },
    { valeur: '20 °C', texte: 'environ : la température à partir de laquelle la mite alimentaire donne des papillons. Un logement chauffé la lui offre en plein hiver.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle chez la mite des vêtements : peu de chose à l’œil, assez pour abîmer une rangée de cols.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Où les mites trouvent-elles leur appât à Villeneuve-la-Garenne ? Cinq secteurs passés en revue',
    intro: 'L’Insee découpe la commune en dix îlots. Pour une recherche de mites, le tracé compte moins que le contenu des logements : longueur du bail, réserves, présence d’un box ou d’un jardin. Voici ce que nous regardons d’abord selon l’endroit où vous vivez.',
    zones: [
      {
        nom: 'La Caravelle, 1 850 logements côte à côte',
        texte: 'Environ **6 000 personnes** vivent à **La Caravelle**, réhabilitée et percée de nouveaux passages (Wikipédia). Dans une barre de cette taille, l’appât n’est pas forcément chez celui qui voit les papillons. Nous contrôlons donc votre cuisine à fond, puis nous vous disons franchement si la source semble être ailleurs. Dans ce cas, le gardien ou le bailleur peut faire vérifier les logements qui vous entourent, sans désigner personne.',
        photo: photoVille('villeneuve-la-garenne', 'caravelle.jpg', 'Immeubles blancs de La Caravelle autour d’une pelouse, à Villeneuve-la-Garenne', '**La Caravelle** : d’une cuisine à l’autre, une mite alimentaire suit une porte ouverte ou une gaine, jamais le nom sur la sonnette.', 'Mike Clarens', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_Quartier_de_La_Caravelle_-_Villeneuve-La-Garenne.jpg'),
      },
      {
        nom: 'La Seine-Sablière et la Banane, le temps long',
        texte: 'La **Seine-Sablière** compte **1 660 logements** ; la résidence de **1958** surnommée **la Banane** appartient à un quartier des années 1960 en cours de réhabilitation (Wikipédia). Quand un bail dure vingt ans, un placard peut garder ce que l’on ne porte plus : manteau d’un enfant devenu grand, couverture de laine, chapeau de feutre. Un lainage immobile est un appât parfait pour la mite des vêtements. Nous vous aidons à le retrouver avant d’envisager le moindre traitement.',
        photo: photoVille('villeneuve-la-garenne', 'promenade-haute.jpg', 'Un chemin piéton entre une haie et une résidence, sur la promenade haute de Villeneuve-la-Garenne', 'La **promenade haute** longe les résidences : derrière ces façades, un manteau oublié depuis des années peut nourrir des larves.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Promenade_haute_%C3%A0_Villeneuve-la-Garenne_entre_le_quai_Alfred_Sisley_et_le_parc_des_Chantereines.jpg'),
      },
      {
        nom: 'Les pavillons des Sorbiers-aux-Oiseaux',
        texte: 'Les maisons sont rares ici : **618** en 2023, soit **6,2 %** du parc (Insee). Celles de la rue des **Sorbiers-aux-Oiseaux** ont des toits de tuiles, des haies et un nom de rue qui parle de lui-même. Un nid abandonné sous une tuile contient des **plumes**, nourriture de la mite des vêtements. Un sac de **graines pour oiseaux** au garage attire, lui, la mite alimentaire. Une même habitude, nourrir les mésanges, peut donc intéresser les deux espèces.',
        photo: photoVille('villeneuve-la-garenne', 'sorbiers-aux-oiseaux-pavillons.jpg', 'Pavillons à toits de tuiles et clôtures blanches rue des Sorbiers-aux-Oiseaux à Villeneuve-la-Garenne', 'La **rue des Sorbiers-aux-Oiseaux** : graines au garage et vieux nid sous les tuiles, deux appâts différents pour deux mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Sorbiers_Oiseaux_-_Villeneuve-la-Garenne_(FR92)_-_2024-04-04_-_3.jpg'),
      },
      {
        nom: 'Les quais et le pont, l’ancien hameau',
        texte: 'De part et d’autre du **pont de L’Île-Saint-Denis**, le premier noyau de la ville garde des maisons inventoriées au patrimoine. La crue de **1910** y a laissé **1,20 m** d’eau par endroits (Wikipédia). Si vous préférez donc ranger vos affaires à l’étage ou au grenier, pensez que tapis et couvertures y dorment sans être aspirés. Le bord roulé d’un tapis de laine, à l’abri de la lumière, est l’un des premiers points que le technicien déplie.',
        photo: photoVille('villeneuve-la-garenne', 'pont.jpg', 'Les arches métalliques bleues du pont de L’Île-Saint-Denis et les immeubles de Villeneuve-la-Garenne', 'Le **pont de L’Île-Saint-Denis** : dans les maisons voisines du fleuve, un tapis monté au grenier échappe à l’eau, pas aux mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_Ouest_%C3%8Ele_Saint_Denis_-_Villeneuve-la-Garenne_(FR92)_-_2023-04-05_-_1.jpg'),
      },
      {
        nom: 'Villerenne, la mairie et le parc des Chanteraines',
        texte: 'Le quartier neuf de **Villerenne** a reçu près de **3 000 habitants**. Une cuisine récente ne porte aucune trace du passé, mais elle se remplit dès le premier soir, et l’appât entre avec les paquets. Du côté du **parc des Chanteraines** et de sa ferme pédagogique, pensez aux affaires de sortie : un reste de graines gardé pour les oiseaux, au fond d’une poche ou d’un sac, vaut un garde-manger pour une larve.',
        photo: photoVille('villeneuve-la-garenne', 'chanteraines-ferme.jpg', 'La cour et le bâtiment à tourelle de la ferme du parc des Chanteraines à Villeneuve-la-Garenne', 'La **ferme des Chanteraines** : au retour d’une promenade, on vide le sac de graines avant de le ranger au placard.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Villeneuve-la-Garenne_(92),_parc_d%C3%A9pt._des_Chanteraines,_ferme_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Qu’avez-vous attrapé ? Reconnaître les mites à Villeneuve-la-Garenne',
    intro: 'Un pêcheur identifie sa prise avant de choisir la ligne. Faites de même : regardez la couleur des ailes, puis ce qui se trouve à un mètre autour de l’insecte. Si l’hésitation demeure, envoyez-nous l’image par WhatsApp.',
    items: [
      {
        nom: 'Celle qui mord à la farine',
        texte: 'La **mite alimentaire** porte deux teintes sur la même aile : **gris clair** près du corps, **cuivre** vers la pointe. Elle ne vient pas grignoter vos biscuits, elle y dépose ses œufs, **100 à 300** par femelle. Farines grossières, noix, semoule, cacao, croquettes : l’appât tient dans un sachet que personne n’a refermé.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : deux couleurs sur l’aile, et un appât à chercher parmi les denrées sèches.' },
      },
      {
        nom: 'La prise du matin, sèche au bord de la fenêtre',
        texte: 'Un papillon mort garde assez de contraste pour être reconnu. Sa présence dit autre chose encore : ce papillon a été une **larve**, et cette larve s’est nourrie quelque part. Cherchez une petite chenille **blanchâtre ou rosée**, de 12 à 14 mm, en route vers le haut du mur, et des fils qui collent les grains entre eux.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire** trouvée morte : la larve qu’elle fut a mangé dans un paquet voisin.' },
      },
      {
        nom: 'Celle qui mord à la laine',
        texte: 'La **mite des vêtements** ne dépasse pas **10 mm** et brille comme une paillette d’or terne. Allumez : elle court se cacher. L’adulte n’a pas de repas à prendre, tout se joue au stade de la larve. Son appât favori n’est pas la laine neuve, mais la laine **portée**, dont le col et les poignets retiennent la transpiration.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dorée, discrète, attirée par un lainage déjà porté.' },
      },
      {
        nom: 'L’appât entamé',
        texte: 'Voici à quoi ressemble un tissu dont les larves se sont servies : fibres rongées en surface, trous aux contours mous, grains de la **teinte du tissu**, parfois un tube ou une plaque de soie. Sans aucune soie, mais avec de petites mues velues, soupçonnez l’**anthrène**, qui recherche les mêmes lainages et se traite aussi.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé** : les grains dans la trame sont des crottes, colorées par la fibre avalée.' },
      },
    ],
  },
  local: {
    titre: 'Villeneuve-la-Garenne, du grain à la plume : pourquoi les mites s’y plaisent aussi',
    paras: [
      'La ville a un petit passé de meunerie : une usine d’**articles de meunerie** s’y installe en **1881**, et la jeune commune, à sa séparation d’avec Gennevilliers, compte déjà **3 boulangeries et 12 épiciers** (Wikipédia). Aujourd’hui, un centre commercial régional complète les commerces de quartier. Quel que soit le magasin, le risque est le même : un paquet peut contenir des œufs avant de franchir votre porte, et rien ne le signale sur l’emballage.',
      'Autre souvenir local, une fabrique de literie met au point en **1926** un matelas en **kapok**, un duvet végétal (Wikipédia). Le détail est utile pour comprendre la mite des vêtements. Ses larves vivent de matières **animales** : laine, soie, fourrure, plumes, feutre, cuir. Un coussin garni de plumes est un appât, un garnissage végétal n’en est pas un. Lire la composition d’un oreiller ou d’un édredon oriente donc la recherche en quelques secondes.',
      'La **chaleur** joue le rôle du courant qui amène le poisson. Dans la commune, **78,7 %** des logements sont chauffés au gaz de ville ou par un réseau de chaleur (Insee, 2023). Un appartement tiède de novembre à avril permet à la mite alimentaire de se reproduire tout l’hiver, et les larves de la mite des vêtements se développent au mieux vers **28 °C** (Wikipédia). Un placard adossé à une colonne chaude mérite d’être vidé en premier.',
      'Reste la **durée**. **58,6 %** des ménages occupent leur logement depuis dix ans au moins (Insee, 2023). C’est une chance pour la vie de quartier, et un piège pour les rangements : plus on reste, plus les étagères du haut se figent. L’université du Kentucky cite l’écharpe ou le chapeau oublié parmi les sources d’une infestation. Avant de commander un traitement pour tout l’appartement, ouvrons ensemble ce qui n’a pas bougé depuis le dernier déménagement.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Villeneuve-la-Garenne (92390) : quatre gestes, de l’appât au contrôle',
    etapes: [
      { t: 'Identifier la prise', x: 'Photo du papillon, de la larve ou du trou : nous nommons l’espèce et nous vous donnons le prix. Il démarre à **120 € TTC** pour une cuisine ou une penderie ; un logement entier ou un commerce fait l’objet d’un devis gratuit ([combien coûte un traitement anti-mites](/tarifs/mites)).' },
      { t: 'Trouver l’appât', x: 'Le technicien ouvre les sachets, renverse les boîtes, soulève le tapis, palpe les doublures, demande à voir le box et la cave. Chaque source trouvée est mise à part devant vous. Tant qu’il en reste une, un produit appliqué dans la pièce ne servirait qu’à gagner quelques jours.' },
      { t: 'Vider la cachette', x: 'Les larves repues quittent leur nourriture : il faut les suivre. **Aspiration** des trous d’étagère, des rails et de l’angle du plafond, puis **vapeur sèche** sur le meuble. Les textiles délicats partent au **froid**. Si des larves restent hors d’atteinte, un **insecticide professionnel** est déposé dans les fentes, loin des aliments, des vêtements et des lits.' },
      { t: 'Relever la ligne', x: 'Des **pièges à phéromones** restent sur place : leur odeur de femelle ne séduit que les mâles, mais leur silence ou leurs captures nous renseignent. La **garantie** court pendant un an, avec un nouveau passage si besoin, et l’attestation destinée au bailleur est établie sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Villeneuve-la-Garenne (92390) : cinq appâts, cinq situations types',
    cas: [
      { t: 'Le grand sac de semoule', x: 'Imaginons une famille qui achète en gros volume et roule le haut du sac après usage. Les papillons sortent par le pli. Nous écartons le sac et contrôlons les denrées rangées à côté. Le traitement porte sur le placard, aspiré puis repris fente par fente. Le prochain achat se répartit en boîtes fermées de taille moyenne.' },
      { t: 'La couette de plumes au-dessus de l’armoire', x: 'Situation type d’un appartement occupé de longue date : la couette attend des invités, une couture a lâché, des larves vivent dedans. Elle part au nettoyage ou au froid selon son étiquette. Le traitement de l’armoire commence ensuite, avec l’examen des lainages rangés juste en dessous.' },
      { t: 'Les graines du balcon', x: 'Un seau de tournesol pour les oiseaux, posé dans la cuisine en hiver. Dans ce cas imaginé, les papillons apparaissent près de la fenêtre et l’on croit qu’ils viennent du parc. Le seau est l’appât : on le vide, on le lave, et les graines suivantes logent dans un récipient étanche.' },
      { t: 'La cuisine d’un café près du tramway', x: 'Cacao, café, farine et épices voisinent dans une réserve étroite. Quand une seule boîte est touchée, tout le rayon devient suspect. Nous isolons les lots avec l’exploitant, traitons les fissures une fois la salle fermée et posons des pièges de suivi. Aucun produit ne touche les denrées.' },
      { t: 'Le manteau du vestibule', x: 'Porté tout l’hiver, pendu sans nettoyage, retrouvé râpé au col en octobre. Ici l’appât est la sueur plus que la laine. Le manteau est nettoyé à sec, la penderie vidée avant son traitement à la vapeur, et chaque pièce y retourne propre, dans une housse qui ferme jusqu’en bas.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en HLM ou en copropriété à Villeneuve-la-Garenne : à qui la facture ?',
    paras: [
      'Plus d’un ménage sur deux, **55,8 %**, loue ici un logement HLM (Insee, 2023). La question revient donc en premier. Quand l’appât vous appartient, paquet de farine, tapis ou manteau, la dépense est en principe pour **vous**, comme pour tout entretien courant du logement.',
      'Il en va autrement si les mites **vous attendaient**. L’article 6 de la loi du 6 juillet 1989 interdit au bailleur de livrer un logement infesté d’espèces nuisibles et parasites, et la fiche de service-public.fr sur le logement décent va dans le même sens. Des cocons derrière les étagères le jour de l’état des lieux ? Faites-les inscrire au document, photographiez-les et prévenez le bailleur par écrit.',
      'Entre les deux se trouve l’immeuble : local à poussettes, cave collective, gaine, nid sous la toiture. C’est l’affaire du **bailleur** ou du **syndic**, et la désinsectisation des parties communes entre dans les charges récupérables. Notre compte rendu indique l’espèce et l’origine la plus probable, ce qui aide à trancher. À lire aussi : [qui paie contre les nuisibles, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Villeneuve-la-Garenne ?', a: 'À partir de **120 € TTC** pour une pièce, qu’il s’agisse de la cuisine ou d’une penderie. Un appartement entier ou un local professionnel est chiffré sur devis, sans frais. Les détails figurent dans nos [tarifs contre les mites](/tarifs/mites).' },
    { q: 'Mon voisin de La Caravelle a des mites alimentaires : dois-je m’inquiéter ?', a: 'Vous préparer, plutôt. Passez vos denrées sèches en récipients étanches et regardez l’angle du plafond de la cuisine. Si aucun papillon n’apparaît, rien d’autre à faire. Si vous en voyez, prévenez le gardien : deux cuisines examinées ensemble laissent moins de place au doute.' },
    { q: 'Je vis dans le même appartement depuis plus de vingt ans : par où commencer le tri ?', a: 'Par ce que vous n’avez pas touché depuis un an. Étagère du haut, housse sans étiquette, sac de sport, malle, carton de couvertures. Sortez, dépliez, regardez les coutures à la lumière. Un lainage que l’on porte régulièrement est rarement atteint ; celui que l’on a oublié, si.' },
    { q: 'Les graines que je donne aux oiseaux attirent-elles les mites chez moi ?', a: 'Oui, elles font partie des aliments que la mite alimentaire colonise. Gardez-les dans un seau à couvercle étanche. Pour un petit sachet douteux, l’université du Kentucky indique quatre jours au congélateur à **−18 °C**.' },
    { q: 'Ma cave près de la Seine contient des tapis : sont-ils en danger ?', a: 'S’ils sont en laine, ils le sont dans n’importe quelle cave calme et obscure. Déroulez-en un, regardez l’envers et les bords, là où l’on ne marche jamais. En présence de fourreaux de soie ou de zones rases, emballez-le avant de le remonter et envoyez-nous une photo.' },
    { q: 'Mon appartement de Villerenne est récent : comment des mites ont-elles pu venir ?', a: 'Avec vous, sans que vous le sachiez : un paquet acheté déjà contaminé, un tapis d’occasion, un carton de pulls. L’âge du bâtiment n’attire ni ne repousse ces insectes. Ouvrez d’abord les denrées achetées en grande quantité lors de l’emménagement.' },
    { q: 'Le bailleur peut-il organiser le traitement de plusieurs logements ?', a: 'Oui, et un traitement groupé est utile quand plusieurs cuisines d’une même montée voient des papillons. Nous établissons alors un devis global, un ordre de passage et un compte rendu pour chaque logement. Le contenu de vos placards reste entre vous et le technicien.' },
    { q: 'Un matelas ou un oreiller peut-il nourrir des mites ?', a: 'Cela dépend du garnissage. Plume, duvet et laine intéressent la mite des vêtements ; une matière végétale ou synthétique ne figure pas à son menu. Vérifiez l’étiquette, puis les coutures. Nous ne pulvérisons jamais d’insecticide sur la literie.' },
    { q: 'Quels aliments attirent le plus les mites de cuisine ?', a: 'Les farines grossières ont leur préférence, d’après l’université du Kentucky. Viennent aussi fruits secs, noix, semoule, lait en poudre, chocolat, croquettes, graines, et encore les pâtes, le thé, le café et les épices. Tout ce qui est sec et ouvert mérite un regard.' },
    { q: 'Pourquoi le col et les poignets sont-ils troués avant le reste ?', a: 'Parce que la transpiration s’y dépose et attire les larves. Un pull rangé après une seule soirée peut suffire. Lavez avant de ranger, même si le vêtement paraît propre, et séchez-le complètement.' },
    { q: 'Le piège acheté en magasin est plein de papillons : suis-je débarrassé des mites ?', a: 'Non. Son appât imite l’odeur d’une femelle et n’attire que des mâles. Pendant ce temps, les femelles pondent et les larves mangent. Un piège plein confirme une infestation active : c’est le moment de chercher la denrée en cause et de nous appeler.' },
    { q: 'J’ai jeté le paquet infesté, faut-il encore un traitement ?', a: 'Parfois non, si le paquet était seul et le problème récent. Mais les larves nourries quittent l’aliment pour se transformer dans un angle ou une fente, et des papillons peuvent en sortir plus tard. S’il en apparaît encore après le tri, nous intervenons sur ces cachettes.' },
    { q: 'Une allergie aux mites est-elle possible ?', a: 'Des réactions allergiques sont décrites avec la mite des vêtements. Ni elle ni la mite de la cuisine ne pique, et on ne leur connaît pas de maladie transmise. Pour une gêne respiratoire ou cutanée, parlez-en à votre médecin.' },
    { q: 'Comment laver un pull où j’ai vu une larve ?', a: 'À chaud si l’étiquette l’autorise, sinon au nettoyage à sec. Une laine fragile peut passer au congélateur, en sac étanche, au moins **deux semaines entre −18 et −20 °C**. Isolez-la dans ce sac dès maintenant, sans attendre le jour de la lessive.' },
    { q: 'Pourquoi aperçoit-on la mite dorée au ras du tapis et presque jamais en vol ?', a: 'Elle fuit la lumière et préfère courir entre les fibres. Si vous l’apercevez en soulevant un meuble, ne concluez pas à un cas isolé : regardez dessous, surtout au bord du tapis, où les larves tissent des tubes de soie.' },
    { q: 'Les anciennes boules blanches retrouvées dans une armoire font-elles encore effet ?', a: 'Ne cherchez pas à le savoir. Elles peuvent contenir du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis **2008**. Mettez-les à l’écart et traitons plutôt la cause : le lainage qui nourrit les larves.' },
    { q: 'Ce sont des bêtes velues et non des papillons : que faire ?', a: 'Vous décrivez sans doute des larves d’anthrène. Elles s’attaquent aux mêmes fibres mais laissent des mues au lieu de fils de soie. Comparez avec [notre article sur l’anthrène](/blog/anthrenes-origine-traitement), puis montrez-nous une image.' },
    { q: 'Dois-je quitter l’appartement pendant le traitement ?', a: 'Pas pour un tri, une aspiration ou un passage de vapeur. Si un insecticide est nécessaire, le technicien vous indique le temps d’absence à respecter et les pièces concernées avant de commencer. Signalez-lui un bébé, un animal ou une personne fragile.' },
    { q: 'Traitez-vous les mites à Gennevilliers et à L’Île-Saint-Denis ?', a: 'Oui, ce sont les deux communes qui touchent la vôtre : [mites à Gennevilliers](/mites/gennevilliers) et [mites à L’Île-Saint-Denis](/mites/l-ile-saint-denis). Pour le reste de la région, partez de notre page [traitement des mites](/services/mites).' },
    { q: 'Que vous envoyer pour obtenir un devis sans visite ?', a: 'L’insecte de près, le paquet ou le vêtement en cause, puis une vue de la pièce. Ajoutez l’étage, la surface et ce que vous avez déjà jeté. Par WhatsApp ou au **07 68 07 72 19**, un **exterminateur** vous répond et chiffre l’intervention.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Villeneuve-la-Garenne', 'hameau de pêcheurs, crue de 1910, La Caravelle, Seine-Sablière, Villerenne, industrie, parc des Chanteraines'),
    UKY_612,
    UKY_609,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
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
      titre: 'Se débarrasser des mites à Villeneuve-la-Garenne (92390) : sept repères avant d’agir',
      points: [
        '**La bonne question** : qu’est-ce qui les nourrit ? Une denrée sèche ou une fibre animale.',
        '**Le prix** : 120 € TTC et plus selon les pièces, annoncé après photos ([grille des tarifs](/tarifs/mites)).',
        '**Le suspect numéro un** : l’objet immobile, sac entamé ou lainage que l’on ne porte plus.',
        '**L’hiver ne les arrête pas** : un logement chauffé entretient la mite alimentaire.',
        '**Nos outils** : aspirateur, vapeur sèche, froid, insecticide dans les fentes, pièges pour surveiller.',
        '**Ce que nous ne traitons jamais au produit** : nourriture, habits, literie.',
        '**En cas d’urgence** : appel possible 7j/7, sans majoration, et garantie d’un an ensuite.',
      ],
    },
    barometre: 'Nous n’avançons aucun nombre sans son origine : les liens sont réunis en bas de page. Deux lectures complètent celle-ci : [les mites de la cuisine et leurs aliments](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte ne ressemble à aucune de nos photos ? L’outil [reconnaître un nuisible](/identifier-nuisible) vous guide par l’image, de la cuisine à la chambre.',
    methodes: {
      titre: 'Quelle élimination pour quel appât ? Nos méthodes contre les mites',
      intro: 'Le même outil ne convient pas à un sac de riz, à une couette et à une étagère percée. Voici comment nous répartissons les rôles, et ce que chacun ne sait pas faire.',
      items: [
        { t: 'Retirer la source', x: 'C’est l’étape sans matériel et la plus rentable. L’université du Kentucky le rappelle : écraser les papillons ne change rien tant que l’aliment infesté demeure. Il en va de même du tapis ou de la plume.' },
        { t: 'Aspirer', x: 'L’embout étroit atteint les perforations d’étagère, les charnières et la bordure des tapis. Il emporte des œufs, des larves et des cocons. Il ne peut rien contre une source laissée en place.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Elle convient aux meubles, aux joints et aux tapis qui l’acceptent. Son action s’arrête quand la buse s’éloigne : elle demande donc un passage lent et complet.' },
        { t: 'Refroidir les textiles', x: 'Laine fine, soie, fourrure : le froid respecte la fibre, à condition d’un sac étanche et de deux semaines au minimum. Nous vous expliquons comment conditionner chaque pièce.' },
        { t: 'Appliquer un insecticide ciblé', x: 'En appoint, au fond des fentes et le long des plinthes, par un technicien Certibiocide. Jamais au hasard dans un placard à provisions, jamais sur un vêtement.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Villeneuve-la-Garenne : six raisons de nous appeler',
      items: [
        { t: 'Nous cherchons avant de traiter', x: 'Une visite passe d’abord par les placards, les tapis et les réserves. Le traitement se décide sur ce que l’on a trouvé.' },
        { t: 'Nous parlons au bailleur', x: 'Attestation, espèce relevée, pièces contrôlées : un document utile dans une ville où plus d’un ménage sur deux est locataire HLM.' },
        { t: 'Nous annonçons le prix', x: 'Vous le connaissez avant le déplacement, à partir de vos photos, pour une cuisine comme pour une penderie.' },
        { t: 'Nous venons quand vous êtes là', x: 'En soirée, le samedi, le dimanche : l’horaire ne modifie pas la facture.' },
        { t: 'Nous restons discrets', x: 'Un véhicule sans marquage est possible si vous le demandez. Des mites ne sont pas un signe de saleté, mais vous n’avez pas à l’expliquer sur le palier.' },
        { t: 'Nous suivons le dossier', x: 'Garantie d’un an, pièges de contrôle et retour du technicien si besoin.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Villeneuve-la-Garenne : ne nourrissez plus les mites',
      faire: [
        'Rassembler les **denrées sèches ouvertes** sur la table et les regarder une par une.',
        'Fermer les paquets tissés de soie dans un **sac noué**, puis les descendre.',
        'Mettre à part, en **sac clos**, les lainages troués ou garnis de fourreaux.',
        'Garder **un insecte** ou une photo nette pour l’identification.',
        'Repérer les **réserves annexes** : box, cave, balcon, sac de graines, gamelle.',
      ],
      eviter: [
        'Pulvériser un **aérosol** au-dessus des aliments.',
        'Déplacer un **tapis atteint** d’une chambre à l’autre.',
        'Compter sur un **sachet parfumé** pour régler le problème.',
        'Refaire des **provisions** avant le nettoyage du placard.',
        'Donner un **vêtement troué** sans l’avoir traité.',
      ],
      note: 'Vous hésitez entre les deux papillons ? Notre [comparatif des mites de cuisine et de penderie](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les met côte à côte, critère par critère.',
    },
    tarifsIntro: 'À Villeneuve-la-Garenne, trois éléments font le prix : l’espèce, le nombre de pièces où l’on trouve un appât et la nature des textiles à sauver. Vos photos suffisent en général pour l’annoncer.',
    garantie: {
      titre: 'Et si une mite réapparaît à Villeneuve-la-Garenne ? Ce que couvre l’année de garantie',
      paras: [
        'Un papillon peut encore éclore d’un cocon formé avant le traitement. Seul, il n’annonce rien de grave. Ce qui nous intéresse, c’est une **larve** nouvelle, un fil dans un bocal récent, un piège qui se remplit de nouveau. Prenez une photo et envoyez-la.',
        'Pendant **douze mois**, nous revenons si besoin chercher l’appât qui nous aurait échappé. De votre côté, conservez les denrées en boîtes étanches et ne rangez que des lainages propres : la garantie s’appuie sur ces deux gestes, simples à tenir.',
      ],
    },
    pros: {
      titre: 'Commerces, établissements et bailleurs de Villeneuve-la-Garenne face aux mites',
      intro: 'Entre le centre commercial, les cuisines collectives et les grands ensembles, les professionnels de la ville gèrent des volumes. Une denrée ou un textile oublié y passe plus facilement inaperçu.',
      items: [
        { t: 'Restaurants, cafés et boulangeries', x: 'Le règlement (CE) n° 852/2004 demande de maîtriser les nuisibles là où l’on manipule des denrées. Nous inspectons les réserves, traitons les fentes et laissons une trace écrite de chaque visite.' },
        { t: 'Bailleurs sociaux et gardiens', x: 'Contrôle d’une montée, logement à la relocation, local commun : un seul interlocuteur, un compte rendu par adresse, un devis par opération.' },
        { t: 'Boutiques de textile', x: 'Une tringle de lainages contaminée met les autres en danger. Inspection de la réserve et des cabines, vapeur sèche sur les supports, travail après la fermeture.' },
        { t: 'Associations et vestiaires', x: 'Des vêtements donnés arrivent de partout. Nous aidons à organiser une mise à l’écart et un contrôle avant la mise en rayon.' },
      ],
    },
    prevention: {
      titre: 'Ne plus attirer les mites à Villeneuve-la-Garenne : cinq réflexes durables',
      items: [
        { t: 'Transvaser dès l’achat', x: 'Farine, semoule, riz et graines passent en boîtes rigides à joint. Un élastique autour d’un sachet n’arrête pas une larve.' },
        { t: 'Acheter à la mesure du placard', x: 'Un paquet terminé rapidement n’a pas le temps d’abriter un cycle complet, qui peut tenir en 25 jours.' },
        { t: 'Ranger propre', x: 'Une laine lavée perd ce qui attire les larves. On la plie sèche, dans une housse qui ferme.' },
        { t: 'Faire bouger les objets', x: 'Soulevez les tapis, ouvrez les malles, sortez les couettes une fois par saison. L’immobilité protège les mites.' },
        { t: 'Surveiller le dehors', x: 'Nid vide sous un toit de pavillon, graines du balcon : ce qui nourrit les oiseaux peut nourrir aussi les larves.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Villeneuve-la-Garenne (92390) : que dire au téléphone ?',
      paras: [
        'Trois phrases suffisent : ce que vous avez vu, dans quelle pièce, depuis combien de temps. Un stock de restaurant compromis, un costume de cérémonie grignoté, des larves au-dessus de la table où mange un enfant : dites-nous ce qui ne peut pas attendre, et l’**urgence** passe devant.',
        'Le **07 68 07 72 19** répond tous les jours, comme WhatsApp pour les photos. Votre **exterminateur de mites** indique ce qu’il faut isoler, annonce le prix et organise son trajet depuis Saint-Maurice par l’A86.',
      ],
    },
    mairieNote: 'La **mairie** de Villeneuve-la-Garenne ne traite pas les mites d’un logement privé. Adressez-vous à votre **bailleur** ou à votre **syndic** si la source paraît collective ; le service communal d’hygiène se sollicite pour un logement insalubre ou un local à l’abandon.',
  },
}

export default fiche
