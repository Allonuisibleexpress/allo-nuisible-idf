// Mites à Stains (25/12/2026). Angle : l’âge du logement. Maison de village, cité-jardin des années 1920, immeubles de 1959, grand ensemble de 1966 à 1970, maisons récentes : chaque époque du bâti a ses cachettes et sa façon de traiter.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/stains.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93072', 'Stains')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Quel âge a votre logement ? À Stains, la réponse aide à trouver des mites. Une maison du village n’a pas les mêmes recoins qu’un pavillon de la cité-jardin, ni qu’un appartement du Clos Saint-Lazare. Nous adaptons la recherche et le traitement à l’époque de vos murs, pour la cuisine comme pour la penderie.',
  societe: {
    titre: 'Mites à Stains (93240) : une société de désinsectisation qui lit le bâti',
    paras: [
      'Les mites n’ont pas d’époque préférée, elles ont des **besoins**. À la **mite alimentaire**, il faut une denrée sèche et un peu de chaleur. À la **mite des vêtements**, de la laine, des plumes ou de la fourrure, et de l’ombre. Ce que change l’âge d’un logement, c’est la réponse qu’il apporte : une cave ici, une gaine là, un grenier, un placard intégré. Notre **société de désinsectisation** part de cette carte pour ne rien oublier.',
      'Stains s’y prête mieux que bien des villes. Sur **5,41 km²** (Insee) se succèdent un centre ancien, une **cité-jardin** bâtie entre 1921 et 1933, les immeubles du **Moulin-Neuf** et le grand ensemble du **Clos Saint-Lazare**. Wikipédia le dit joliment : ici, chaque période de l’histoire se raconte dans les logements sociaux. Avec **41 388 habitants**, la commune mêle ces générations de murs à quelques rues d’intervalle.',
      'Nos techniciens, certifiés **Certibiocide**, viennent de **Saint-Maurice** tous les jours de la semaine, sans supplément le soir ni le week-end. Un doute sur l’insecte ? Des taches sombres sur un matelas renvoient à notre page [punaises de lit à Stains](/punaises-de-lit/stains), et des emballages rongés à celle sur la [dératisation à Stains](/deratisation/stains).',
    ],
  },
  chiffres: [
    { valeur: '41 388', texte: 'habitants à Stains sur 5,41 km², soit 7 652 par km² : plusieurs siècles de construction tiennent dans un petit territoire.', source: GEO },
    { valeur: '47,1 %', texte: 'des résidences principales étaient des HLM en 2016, d’après Wikipédia : le bailleur est un interlocuteur à connaître quand le foyer dépasse votre porte.', source: wiki('Stains', 'habitat') },
    { valeur: '1 mois à 2 ans', texte: 'pour le développement complet de la mite des vêtements : dans un placard peu ouvert, elle a le temps de s’installer.', source: UKY_609 },
    { valeur: '2008', texte: 'l’année depuis laquelle le paradichlorobenzène des anciennes boules antimites est interdit comme biocide dans l’Union européenne.', source: WIKI_PDB },
  ],
  quartiers: {
    titre: 'Mites à Stains, époque par époque : ce que les murs nous apprennent',
    intro: 'Remontons le temps, du village à nos jours. À chaque période correspond un type de logement, et donc un ordre de visite. Le vôtre peut avoir été rénové : dites-le-nous, cela change les endroits à vérifier.',
    zones: [
      {
        nom: 'Stains-Village, le bâti d’avant l’industrie',
        texte: 'Autour d’une église consacrée en **1560**, le centre historique garde des maisons serrées les unes contre les autres. Une construction de cet âge peut cumuler une cave, un parquet disjoint et des combles. C’est le terrain de la **mite des vêtements** : un tapis roulé en bas, un nid vide en haut, des lattes dont les interstices retiennent des poils et des fibres. Nous visitons les deux extrémités de la maison avant de nous prononcer sur la chambre.',
        photo: photoVille('stains', 'rue-jean-durand.jpg', 'Carte postale ancienne : la rue Jean-Durand à Stains, une rue pavée bordée de maisons serrées, la flèche de l’église au loin', 'La **rue Jean-Durand** autrefois : dans une maison de village, la recherche des mites va de la cave aux combles.', 'Claude Villetaneuse', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Labre_9_-_STAINS_-_La_rue_Jean-Durand_et_l%27Eglise.jpg'),
      },
      {
        nom: 'La cité-jardin, années 1920 et 1930',
        texte: 'Construite de **1921 à 1933** sur le parc de l’ancien château, puis rénovée en quatre tranches entre 2005 et 2015, elle associe des pavillons avec jardin et de petits immeubles de brique. Qui dit jardin dit parfois abri, graines pour oiseaux, nourriture pour animaux. La **mite alimentaire** apprécie ces réserves placées hors de vue. Dans les pavillons, nous demandons donc à voir la remise en même temps que la cuisine.',
        photo: photoVille('stains', 'marcel-pointet.jpg', 'L’immeuble de brique de la place Marcel-Pointet, dans la cité-jardin de Stains', 'La **cité-jardin de Stains** : un sac de graines dans une remise peut alimenter les mites aperçues en cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Immeuble_2_Place_Marcel_Pointet_-_Stains_(FR93)_-_2022-08-15_-_1.jpg'),
      },
      {
        nom: 'Le Moulin-Neuf, 1959',
        texte: 'Ses immeubles ont ouvert l’ère des grands ensembles dans la ville. Un appartement de cette génération a pu connaître plusieurs cuisines posées l’une après l’autre. Entre un meuble récent et un mur plus ancien, il reste un **vide**, et ce vide reçoit tout : poussière de farine, grains de riz, cocons. Si les papillons persistent après un tri sérieux, c’est l’arrière des caissons qui nous intéresse, bien plus que leur contenu.',
        photo: photoVille('stains', 'moulin-neuf.jpg', 'Trois immeubles neufs du Moulin-Neuf à Stains en 1959', 'Le **Moulin-Neuf en 1959** : dans une cuisine refaite plusieurs fois, les larves peuvent se loger derrière les caissons.', 'Ministère de la Reconstruction', 'CC0', 'https://commons.wikimedia.org/wiki/File:Stains_immeubles_chemin_du_Moulin_Neuf.jpg'),
      },
      {
        nom: 'Clos Saint-Lazare et Allende, la génération des grands ensembles',
        texte: 'Le **Clos Saint-Lazare** a été bâti de **1966 à 1970** sur des terrains maraîchers, en 28 bâtiments et 60 pavillons selon Wikipédia. Dans un immeuble chauffé, la mite alimentaire se reproduit aussi l’hiver, et les cuisines se superposent. Un papillon peut venir d’un autre logement, mais l’enquête commence chez vous. Quand plusieurs voisins sont touchés, le bailleur gagne à organiser une visite commune : le foyer initial se repère mieux à l’échelle de l’étage qu’à celle d’un placard.',
        photo: photoVille('stains', 'promenade-trois-rivieres.jpg', 'Allée bordée de haies d’arbustes denses et d’une clôture de bois, immeubles en arrière-plan, promenade des Trois-Rivières à Stains', 'La **promenade des Trois-Rivières** et ses immeubles : en habitat collectif, une visite de plusieurs cuisines éclaire l’origine des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Trois_Riv%C3%A8res_-_Stains_(FR93)_-_2022-08-15_-_1.jpg'),
      },
      {
        nom: 'Les maisons à jardinet et les logements refaits',
        texte: 'Des murs clairs, un jardinet, un intérieur sans recoin apparent : ici la cachette ne vient pas du bâtiment, mais de **son contenu**. Un placard profond, un sac de vêtements sous vide mal fermé, un carton jamais ouvert depuis l’installation. L’avantage est réel, car les surfaces lisses se nettoient bien et supportent la vapeur sèche. Le temps gagné sur les murs, nous le passons sur vos textiles et vos denrées.',
        photo: photoVille('stains', 'rue-maraichers.jpg', 'Maisons blanches à toits de tuiles avec jardinets à pelouse sèche, arbuste et réverbère, rue des Maraîchers à Stains', 'La **rue des Maraîchers** : dans une maison sans recoin, les mites se cherchent dans les cartons et les placards profonds.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Mara%C3%AEchers_-_Stains_(FR93)_-_2022-08-15_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Deux insectes sous le même nom : reconnaître les mites à Stains',
    intro: 'L’époque du logement oriente la recherche, elle ne désigne pas l’espèce. Pour cela, il faut regarder l’insecte. Quatre clichés suffisent à écarter les confusions courantes.',
    items: [
      {
        nom: 'Celle du garde-manger',
        texte: 'La **pyrale des fruits secs** se reconnaît au repos : le haut de l’aile est **gris pâle**, le bas couleur de **cuivre**. Elle a grandi dans une denrée, qu’il s’agisse d’un paquet de semoule, d’une tablette de chocolat ou d’un sac de croquettes. L’adulte ne mange plus. Une femelle pond de **100 à 300 œufs** : un seul spécimen mérite déjà que l’on ouvre les placards.',
        photo: { ...PH_PYRALE, legende: 'La **mite du garde-manger**, posée : une aile grise qui finit en cuivre.' },
      },
      {
        nom: 'Celle que l’on retrouve sous un meuble de cuisine',
        texte: 'En déplaçant un élément bas, vous tombez sur des papillons secs. Ils datent peut-être de l’occupant précédent. Comment savoir ? Cherchez du récent : une **larve** claire à rosée de **12 à 14 mm**, un fil souple dans un sachet, un cocon encore clos. Sans trace fraîche, un bon nettoyage et une surveillance peuvent tenir lieu de réponse. Avec trace fraîche, il faut trouver l’aliment.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : reste ancien ou signe actuel, la réponse est dans les paquets.' },
      },
      {
        nom: 'Celle de l’armoire',
        texte: 'Un corps fin, des ailes **dorées** sans aucun dessin, **7 à 10 mm** au plus. La **mite des vêtements** redoute la lumière et préfère marcher dans les plis. Elle pond **40 à 50 œufs** sur une matière d’origine animale. Une armoire ancienne reçue en héritage, garnie de feutre ou de laine, peut l’abriter aussi bien qu’un dressing monté l’an dernier.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : discrète, dorée, elle s’accommode d’une vieille armoire comme d’un dressing neuf.' },
      },
      {
        nom: 'Celle que l’on devine au tissu',
        texte: 'Un trou, une usure en plaque, des grains de la même couleur que l’étoffe, un **fourreau de soie** : la larve est passée. Les plis qui gardent une odeur de transpiration sont touchés les premiers. Si la soie manque et que de petites peaux velues jonchent l’étagère, orientez-vous vers l’**anthrène**, qui partage le même menu sans tisser.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine abîmé** : trous, fibres rasées et grains sombres racontent le passage des larves.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un logement ancien, rénové ou récent de Stains peut héberger des mites',
    paras: [
      '**L’ancien offre des recoins.** Lattes, plinthes, soupentes : la matière animale s’y accumule sous forme de poils, de fils de laine, de plumes. C’est assez pour des larves de la mite des vêtements, qui prospèrent vers **28 °C** mais se contentent de moins. Le ménage courant n’y change rien, il passe au-dessus. Il faut une aspiration lente, fente après fente, et le courage de déplacer les meubles.',
      '**Le rénové offre des vides.** Une cuisine neuve posée devant un vieux mur, un doublage, un coffrage de tuyaux : tout est propre en façade, et l’arrière reste inaccessible. La larve de la mite alimentaire, une fois nourrie, cherche justement un endroit calme où tisser. Si vous prévoyez des travaux, faites inspecter avant la pose : une rainure que l’on aspire en un instant aujourd’hui sera hors d’atteinte demain.',
      '**Le récent offre de la chaleur.** Un appartement bien isolé reste tempéré, et c’est autour de **20 °C** que le papillon de la mite alimentaire se forme. Son cycle, de cinquante jours en moyenne, peut tomber à vingt-cinq dans de bonnes conditions. Un logement moderne n’est donc pas à l’abri : il est simplement plus facile à traiter, parce que ses surfaces se vident et se nettoient mieux.',
      '**Et tous reçoivent des courses, des cadeaux, des meubles.** Voilà le point commun entre 1560 et aujourd’hui. Un sachet de noix, un manteau donné, un tapis trouvé en brocante franchissent la porte sans que personne ne les inspecte. L’âge des murs explique où les mites se cachent, il n’explique jamais comment elles sont entrées.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Stains (93240) : quatre étapes, adaptées à vos murs',
    etapes: [
      { t: 'Votre logement en deux minutes', x: 'Au téléphone ou sur WhatsApp, nous demandons une photo de l’insecte, le type de logement, son âge approximatif et les travaux récents. Le prix en découle : **à partir de 120 € TTC** pour une cuisine ou une penderie, sur devis gratuit pour davantage ([prix du traitement](/tarifs/mites)).' },
      { t: 'La visite selon l’époque', x: 'Maison ancienne : combles, cave, parquet. Immeuble d’après-guerre : arrière des caissons, gaines, celliers. Logement refait : jonctions entre neuf et ancien. Le technicien y ajoute les denrées et les textiles, sans exception, car c’est toujours là que se trouve la nourriture des larves.' },
      { t: 'Le traitement, selon le support', x: 'Un parquet disjoint s’aspire longuement. Un carrelage ou un mélaminé reçoit la **vapeur sèche**. Un lainage fragile part au **froid**. Si des larves occupent un vide inaccessible, un **insecticide** y est appliqué au plus juste, jamais sur la nourriture, les habits ou la literie.' },
      { t: 'Le contrôle et les papiers', x: 'Des **pièges à phéromones** gardent un œil sur les mâles encore présents. Vous recevez une attestation, utile auprès d’un bailleur, et des conseils adaptés à votre logement. La **garantie d’un an** permet un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Stains : cinq logements types, cinq âges',
    cas: [
      { t: 'La maison de village et son grenier', x: 'Situation type : des pulls troués dans une chambre sous les toits, une penderie sans la moindre larve. Le grenier voisin contient un nid vide et un carton de laine à tricoter. Les deux sont à retirer. Le traitement porte ensuite sur le plancher et ses fentes, et nous contrôlons les vêtements pièce par pièce.' },
      { t: 'Le pavillon de cité-jardin et sa remise', x: 'Imaginons des papillons bicolores qui réapparaissent chaque été. La cuisine est nette. Dans la remise, un seau de graines sans couvercle. Le foyer est évacué, la remise et la cuisine reçoivent leur traitement dans la même visite, et les futures graines rejoignent un bidon étanche.' },
      { t: 'L’appartement de 1959 et sa troisième cuisine', x: 'Des larves sortiraient d’une fente entre le plan de travail et le mur. Derrière, des années de miettes. Nous déposons la plinthe du meuble si elle se retire, aspirons, passons la vapeur sèche et terminons par une application ciblée dans le joint.' },
      { t: 'Le palier d’un grand ensemble', x: 'Deux voisins voient les mêmes papillons et chacun pense qu’ils viennent de l’autre. Dans ce cas type, une visite des deux cuisines met fin au débat. Le logement où des larves sont présentes est traité, l’autre reçoit un piège de contrôle et des conseils de rangement.' },
      { t: 'Le logement remis à neuf entre deux locataires', x: 'Peinture fraîche, placards d’origine conservés, cocons dans les trous de taquets. Pour un bailleur, l’intervention est la plus simple tant que la cuisine est vide. L’attestation rejoint le dossier du logement avant la remise des clés.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire à Stains : qui prend en charge le traitement des mites ?',
    paras: [
      'La question est centrale dans une commune où **26,7 %** seulement des ménages sont propriétaires (Insee). Le point de départ est la loi du 6 juillet 1989 : son article 6 exige du bailleur un logement décent, exempt d’infestation d’espèces nuisibles et parasites. Le parc social y est tenu comme le parc privé, et service-public.fr en rappelle le contenu.',
      'Concrètement, **des mites présentes à l’arrivée** se signalent par écrit au bailleur, avec photos et date. **Des mites apparues plus tard**, dans vos denrées ou vos lainages, restent en principe à votre charge. L’âge de l’infestation compte autant que celui du logement : des cocons vides et poussiéreux derrière un meuble posé avant vous sont un argument solide.',
      'Pour une source située dans une cave commune, une gaine ou une toiture, c’est au gestionnaire de mandater l’intervention. La dépense liée aux parties communes peut être répercutée dans les charges. Huit bailleurs gèrent les logements sociaux de la ville d’après Wikipédia : gardez sous la main le contact du vôtre, et lisez [notre article sur le partage des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Un logement ancien attire-t-il davantage les mites qu’un logement neuf ?', a: 'Il leur offre plus de cachettes, il ne les attire pas. Ce qui les nourrit, ce sont vos denrées sèches et vos matières animales. Une maison de village bien tenue peut rester sans mites, un appartement livré récemment peut en avoir.' },
    { q: 'À combien revient un traitement anti-mites à Stains ?', a: 'Une pièce traitée coûte au minimum **120 € TTC**. Le montant exact pour une maison, plusieurs chambres ou un commerce fait l’objet d’un devis gratuit, établi d’après vos photos ([tarifs du service](/tarifs/mites)).' },
    { q: 'J’habite un pavillon de la cité-jardin : où chercher les mites en premier ?', a: 'Dans la cuisine si le papillon a des ailes cuivrées, puis tout de suite dans l’abri ou la remise. S’il est doré, regardez les textiles rangés pour longtemps, le dessous des tapis et, si vous y avez accès, l’espace sous la toiture.' },
    { q: 'Mon logement social du Clos Saint-Lazare a des mites : j’appelle le bailleur ou vous ?', a: 'Les deux démarches se complètent. Prévenez le bailleur par écrit si les mites étaient là avant vous ou si plusieurs logements sont touchés. Appelez-nous pour identifier l’insecte et obtenir un devis, que vous pourrez lui transmettre.' },
    { q: 'La cuisine de mon appartement du Moulin-Neuf vient d’être changée : pourquoi encore des papillons ?', a: 'La source ou des cocons ont pu rester derrière les nouveaux meubles, ou dans les provisions remises en place. Des meubles neufs ne remplacent pas un traitement. Commencez par rouvrir chaque paquet. Si tout est sain, nous examinons les jonctions entre les caissons et le mur.' },
    { q: 'Un parquet ancien peut-il contenir des larves de mites ?', a: 'Oui, entre les lattes, si des poils et des fibres de laine s’y sont accumulés. Les larves ne mangent pas le bois. Une aspiration lente, dans le sens des joints, retire à la fois la nourriture et les occupantes.' },
    { q: 'J’ai hérité d’une armoire pleine de linge de famille : que vérifier ?', a: 'Les lainages, les feutres, les cols de fourrure et les fonds de tiroir. Le coton et le lin ne nourrissent pas ces larves. Faites cette inspection avant que le meuble n’entre dans la chambre, et gardez à part tout ce qui porte de la soie ou des trous.' },
    { q: 'Mon commerce du centre de Stains vend des épices : comment vous organisez-vous ?', a: 'Nous venons avant l’ouverture, le soir ou le week-end, sans majoration. Les lots sont contrôlés avec vous, le mobilier vidé par sections, les fentes traitées. Le devis précède toujours l’intervention.' },
    { q: 'Quels aliments faut-il garder, quels aliments faut-il jeter ?', a: 'Gardez les conserves, les bocaux à joint et les emballages scellés sans défaut. Jetez ce qui contient des fils, des larves ou des grumeaux, ainsi que les sachets ouverts posés à côté. Café, cacao et thé font aussi partie des produits à vérifier.' },
    { q: 'Que risque-t-on avec des mites à la maison ?', a: 'Des denrées perdues, des lainages troués, pas de piqûres. Aucune des deux espèces n’est connue pour transmettre une maladie, même si la mite des vêtements peut entraîner des réactions allergiques. Un médecin est seul compétent si un symptôme vous inquiète.' },
    { q: 'Pourquoi mes pulls portés chaque semaine sont-ils intacts ?', a: 'Parce qu’on les déplace, qu’on les lave et qu’on les expose à la lumière. L’université du Kentucky confirme que les vêtements portés régulièrement sont rarement attaqués. Les larves vivent dans ce qui dort.' },
    { q: 'Le sèche-linge peut-il remplacer le congélateur ?', a: 'Pour un textile qui l’accepte, la chaleur du sèche-linge est une solution reconnue. Pour les autres, le froid demande du temps : au moins quinze jours pour un vêtement, entre −18 et −20 °C, en sac étanche.' },
    { q: 'Je trouve encore des boules antimites dans une vieille malle : dangereuses ou utiles ?', a: 'Ni à garder, ni à réutiliser. Certaines contiennent du paradichlorobenzène, retiré des biocides autorisés dans l’Union européenne depuis 2008. Ne les remettez pas dans une armoire et faites examiner le contenu de la malle.' },
    { q: 'Un bloc de cèdre neuf dans l’armoire change-t-il quelque chose ?', a: 'Pas grand-chose face à une infestation, et il ne remplace aucun traitement. Selon l’université du Kentucky, ce bois donne rarement le résultat promis. Le linge propre en housse fermée protège bien mieux.' },
    { q: 'Les pièges à phéromones fonctionnent-ils dans tous les logements ?', a: 'Ils indiquent la présence de mâles, dans l’ancien comme dans le neuf. Leur rôle s’arrête là. Un piège vide ne prouve rien si l’on s’est trompé d’espèce, d’où l’importance de l’identification.' },
    { q: 'Comment préparer un petit appartement avant votre venue ?', a: 'Sortez les denrées du placard concerné, regroupez-les sur une table, dégagez un accès aux meubles bas. Ne lavez pas encore les traces : elles nous guident. Pour une penderie, laissez les vêtements en place, nous les trions avec vous.' },
    { q: 'Traitez-vous un logement occupé par un bébé ou un animal ?', a: 'Oui, en privilégiant l’aspiration, la vapeur sèche et le froid. Si une application d’insecticide se justifie dans une fente, le technicien vous explique où, pourquoi, et combien de temps tenir la pièce fermée.' },
    { q: 'Combien de temps le traitement met-il à faire effet ?', a: 'Les larves et cocons retirés le sont tout de suite. Des adultes tardifs peuvent encore se montrer. Laissez passer le temps d’un cycle, cinquante jours environ pour la mite de cuisine, avant de conclure. Les pièges confirment la baisse.' },
    { q: 'Pouvez-vous venir chez un proche qui vit juste à côté de Stains ?', a: 'Oui, à [Dugny](/mites/dugny), [Garges-lès-Gonesse](/mites/garges-les-gonesse), [La Courneuve](/mites/la-courneuve), [Saint-Denis](/mites/saint-denis) et [Sarcelles](/mites/sarcelles), avec les mêmes garanties. Ailleurs dans la région, tout est expliqué sur la page [service de traitement des mites](/services/mites).' },
    { q: 'Quelles informations donner pour obtenir un prix rapidement ?', a: 'L’époque de votre logement, les pièces touchées, une photo de l’insecte ou du dégât, et votre statut, locataire ou propriétaire. L’**exterminateur** vous rappelle depuis le **07 68 07 72 19** ou vous répond sur WhatsApp, sans frais.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    { label: 'Insee, comparateur de territoires, Stains (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-93072' },
    wiki('Stains', 'quartiers, cité-jardin, Clos Saint-Lazare, Moulin-Neuf, habitat'),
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
      titre: 'Se débarrasser des mites à Stains : l’essentiel selon votre logement',
      points: [
        '**Maison ancienne** : combles, cave et parquet, à la recherche de laine et de plumes.',
        '**Pavillon avec remise** : graines et croquettes, avant même les placards.',
        '**Immeuble d’après-guerre** : l’arrière des meubles de cuisine et les gaines.',
        '**Logement refait** : les jonctions entre le neuf et l’ancien.',
        '**Partout** : l’aliment ou l’étoffe d’origine à retirer, sans quoi rien ne tient.',
        '**Prix et suivi** : dès 120 € TTC, un an de garantie ([tarifs des mites](/tarifs/mites)).',
        '**Urgence** : appel possible 7j/7, soir et jours fériés au même tarif.',
      ],
    },
    barometre: 'Nous citons nos sources pour chaque chiffre, qu’il porte sur la ville ou sur l’insecte : la liste complète termine cette page. Deux dossiers vont plus loin, l’un sur [les mites alimentaires](/blog/mites-alimentaires-cuisine), l’autre sur [les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Avant de parler de murs, assurez-vous de l’insecte. Comparez-le aux photos de [notre guide d’identification](/identifier-nuisible) ou relisez [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Élimination des mites à Stains : à chaque type de bâti son procédé',
      intro: 'Un parquet centenaire et un sol stratifié ne supportent pas la même humidité ni la même chaleur. Le choix du procédé se fait sur place, après un essai si nécessaire.',
      items: [
        { t: 'Aspiration lente', x: 'La méthode de tous les âges. Elle convient au parquet fragile comme au caisson neuf et retire à la fois la nourriture, les larves et les cocons. Tout commence par elle.' },
        { t: 'Vapeur sèche', x: 'Adaptée au carrelage, aux joints, à un meuble moderne, à un tapis qui tient ses couleurs. Sur un vernis ancien ou un bois ciré, le technicien peut y renoncer.' },
        { t: 'Froid pour les textiles', x: 'Couverture de famille, chapeau de feutre, col de fourrure : l’objet est emballé puis maintenu entre −18 et −20 °C le temps nécessaire. Rien n’est frotté, rien n’est chauffé.' },
        { t: 'Insecticide en fente', x: 'Utile derrière un doublage ou au fond d’une rainure que rien d’autre n’atteint. L’application est limitée, réalisée par un technicien Certibiocide, et suivie d’un délai avant le retour dans la pièce.' },
        { t: 'Surveillance par piège', x: 'Le piège à phéromones raconte la suite. Peu à peu vide, il confirme la réussite ; de nouveau garni, il signale un recoin que le bâtiment nous avait caché.' },
      ],
    },
    pourquoi: {
      titre: 'Confier vos mites à une société de désinsectisation qui connaît le bâti de Stains',
      items: [
        { t: 'Un regard sur les murs', x: 'Époque, travaux, annexes : trois questions au téléphone, et la visite est déjà préparée.' },
        { t: 'Un prix sans détour', x: 'Annoncé d’après photos, identique à toute heure, écrit sur le devis.' },
        { t: 'Une méthode par matière', x: 'Bois ancien, brique, mélaminé, laine : nous n’appliquons pas la même recette partout.' },
        { t: 'Un dialogue avec le bailleur', x: 'Notre attestation décrit l’espèce, le foyer et le traitement, dans des termes qu’un gestionnaire peut exploiter.' },
        { t: 'Une arrivée sans enseigne', x: 'Véhicule banalisé si vous le souhaitez, dans une rue de pavillons comme au pied d’un immeuble.' },
        { t: 'Une année de recul', x: 'La garantie court douze mois : le temps de vérifier que rien ne se réveille dans un vieux recoin.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Stains : préparer sans effacer les indices',
      faire: [
        'Noter **depuis quand** vous vivez là et quels **travaux** ont été faits.',
        'Photographier les **cocons** avant de les aspirer.',
        'Sortir la **denrée infestée** du logement, sac bien fermé.',
        'Rassembler les **lainages intacts** loin de la pièce touchée.',
        'Prévenir votre **bailleur** si les traces semblent anciennes.',
      ],
      eviter: [
        'Reboucher les **fentes du parquet** sur des larves vivantes.',
        'Poser une **cuisine neuve** devant un mur non inspecté.',
        'Jeter une **armoire ancienne** sans avis préalable.',
        'Vider un **aérosol** dans un grenier ou une cave.',
        'Prêter un **tapis douteux** à un voisin.',
      ],
      note: 'De petites peaux velues dans les lattes, mais aucun fil ? Vous avez peut-être des [anthrènes, dont voici l’origine et le traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Stains, un studio rénové et une maison de village sur trois niveaux ne demandent pas le même temps de recherche. Le tarif tient compte des pièces concernées, de l’accès aux recoins et des textiles à sauver. Vous l’acceptez, ou non, avant tout déplacement.',
    garantie: {
      titre: 'Douze mois de garantie contre le retour des mites à Stains',
      paras: [
        'Après un traitement, un bâtiment garde parfois un secret : une fente plus profonde que prévu, un vide derrière une cloison. Un papillon isolé peut en sortir. Tant qu’aucune larve ne l’accompagne, une simple surveillance suffit.',
        'Si l’activité reprend, écrivez-nous en joignant une photo de la nouvelle trace. Dans l’année, un technicien repasse si besoin et concentre ses recherches sur ce qui n’avait pas pu être atteint. Nous vous demandons de votre côté des provisions en boîtes closes et des lainages lavés avant rangement.',
      ],
    },
    pros: {
      titre: 'Bailleurs, commerces, équipements : l’élimination des mites pour les professionnels de Stains',
      intro: 'Avec huit bailleurs sociaux, des commerces et des équipements publics installés dans des bâtiments de toutes les époques, les demandes varient. Chacune reçoit un devis et un compte rendu.',
      items: [
        { t: 'Bailleurs et gestionnaires', x: 'Logement vacant, cage d’escalier, cité pavillonnaire : inspection avant relocation, visite groupée, attestation par adresse ([solutions pour les professionnels](/professionnels)).' },
        { t: 'Restaurants et commerces alimentaires', x: 'Une réserve dans un sous-sol ancien garde des recoins. Nous les contrôlons, traitons le local et fournissons un justificatif au titre du règlement (CE) n° 852/2004.' },
        { t: 'Lieux de culture et associations', x: 'Costumes, tentures, instruments garnis de feutre : le froid et la vapeur sèche protègent des objets que l’on ne remplace pas.' },
        { t: 'Entreprises du bâtiment', x: 'Avant de fermer une cloison ou de poser une cuisine, un traitement des supports évite d’enfermer un foyer actif derrière du neuf.' },
      ],
    },
    prevention: {
      titre: 'Vieux murs ou murs neufs : cinq habitudes contre les mites à Stains',
      items: [
        { t: 'Dans l’ancien, aspirer les joints', x: 'Parquet, plinthes, marches : deux passages lents par an retirent les fibres dont les larves se nourrissent.' },
        { t: 'Dans le rénové, boucher les vides', x: 'Une fois la pièce saine, un joint entre plan de travail et mur supprime une cachette et retient les miettes.' },
        { t: 'Dans le récent, limiter les réserves', x: 'La chaleur constante accélère les cycles. Mieux vaut de petits paquets renouvelés que de grands sacs entamés.' },
        { t: 'Au jardin, fermer les graines', x: 'Un bidon étanche dans la remise, et le garde-manger des oiseaux ne devient pas celui des mites.' },
        { t: 'À tout âge, ranger propre et clos', x: 'Lainages nettoyés, housses fermées, bocaux à joint : trois gestes valables sous une charpente comme en appartement.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Stains (93240) : nous décrochons tous les jours',
      paras: [
        'Un déménagement prévu, un état des lieux qui approche, une couverture de famille qui se défait, une réserve d’épicerie touchée : il y a des moments où l’**urgence** est réelle. Nos techniciens s’organisent en conséquence, week-end compris, sans rien ajouter au tarif.',
        'Le contact est le **07 68 07 72 19**, en appel ou sur WhatsApp. L’**exterminateur** vous pose deux ou trois questions sur l’insecte et sur le logement, vous conseille pour les heures qui suivent et réserve un passage à Stains.',
      ],
    },
    mairieNote: 'Pour des mites dans un logement, la **mairie** de Stains n’est pas le bon guichet : contactez votre **bailleur**, votre **propriétaire** ou votre **syndic**. Son service d’hygiène peut intervenir face à un habitat insalubre ou à un local délaissé qui touche plusieurs foyers.',
  },
}

export default fiche
