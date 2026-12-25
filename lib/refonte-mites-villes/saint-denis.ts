// Mites à Saint-Denis (25/12/2026). Angle : le temps (du paquet acheté au papillon, puis au pull troué) ; ville d’appartements, marché, Pierrefitte.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-denis.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93066', 'Saint-Denis')
const WIKI_VILLE = wiki('Saint-Denis (Seine-Saint-Denis)', 'commune nouvelle avec Pierrefitte-sur-Seine, marché, quartiers, logement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le papillon que vous chassez ce soir est né d’un œuf pondu il y a des semaines. À Saint-Denis, ville d’appartements chauffés et de grand marché, nous remontons ce calendrier : quel paquet, quel lainage, depuis quand. Une fois le départ retrouvé, le traitement des mites devient simple à comprendre et à suivre.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Denis (93200) : lire l’âge d’une infestation de mites',
    paras: [
      'Une infestation de mites a un âge. Un ou deux papillons dans la cuisine : l’affaire est récente. Des chenilles au plafond, des fils dans trois paquets, des adultes dans le couloir : plusieurs générations se sont déjà suivies. L’université du Kentucky résume bien la chose, plus on voit d’insectes, plus l’installation est ancienne. Notre **société de désinsectisation** commence par cette datation, car elle décide de l’étendue du **traitement**.',
      'Saint-Denis réunit **149 077 habitants** sur **15,77 km²** (Insee) depuis sa fusion avec **Pierrefitte-sur-Seine**, le 1er janvier 2025. D’après Wikipédia, neuf logements sur dix y sont des appartements. Un appartement, c’est une température stable, donc une **mite alimentaire** active en toute saison, et des placards adossés à ceux du voisin. C’est parfois peu de place pour les manteaux : une laine comprimée au fond d’une housse mal fermée attend l’hiver suivant, et la **mite des vêtements** avec elle.',
      'Nous partons de **Saint-Maurice** avec des techniciens **Certibiocide**, en semaine comme le dimanche. Si votre photo montre autre chose qu’une mite, nous vous le disons dès ce premier échange : des boutons sur la peau, par exemple, écartent cette piste et font regarder du côté des [punaises de lit à Saint-Denis](/punaises-de-lit/saint-denis).',
    ],
  },
  chiffres: [
    { valeur: '149 077', texte: 'habitants sur 15,77 km² depuis la réunion avec Pierrefitte : 9 452 par km², des étages où une cuisine en touche plusieurs autres.', source: GEO },
    { valeur: '9 sur 10', texte: 'des logements dionysiens sont des appartements : la chaleur y varie peu et l’hiver n’y interrompt pas la mite alimentaire.', source: WIKI_VILLE },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire : le paquet paraît encore intact alors que les larves mangent déjà.', source: WIKI_EN_PLODIA },
    { valeur: '50 jours', texte: 'environ pour un cycle typique, avec des extrêmes de 30 à 300 jours : voilà pourquoi elle semble disparaître, puis revient.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Saint-Denis : cinq quartiers et l’indice à y chercher',
    intro: 'De la halle aux pavillons de Pierrefitte, le même insecte ne laisse pas ses traces aux mêmes endroits. Pour chaque secteur, nous donnons ici l’indice qui fait gagner du temps, celui que nos techniciens vérifient avant de sortir le moindre appareil.',
    zones: [
      {
        nom: 'La halle et les rues du marché',
        texte: 'La **halle**, ouverte en 1893 et rénovée en 2006, accueille le mardi, le vendredi et le dimanche matin le plus grand marché d’Île-de-France, selon Wikipédia. Si vous y achetez légumes secs, épices ou fruits secs au poids, notez simplement la **date** sur le bocal au retour. Un produit qui héberge des œufs le montre en quelques semaines : grumeaux, fils, papillon sous le couvercle. Isolé dans son récipient, il se jette seul. Laissé dans son sachet, il partage ses larves avec tout le placard, et l’on ne sait plus par où cela a commencé.',
        photo: photoVille('saint-denis', 'marche.jpg', 'La halle du marché de Saint-Denis et ses étals', 'La **halle du marché** : un achat au poids se range dans un bocal daté, pour repérer vite un lot porteur de mites.', 'Chris93', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_de_Saint-Denis_93_-_juin_2016.jpg'),
      },
      {
        nom: 'La basilique et le centre ancien',
        texte: 'Entre la **basilique**, l’ancien couvent des **Ursulines** et la rue piétonne, des immeubles anciens peuvent avoir gardé un parquet et des plinthes disjointes. Si c’est votre cas, l’indice à chercher se trouve **au sol** : poussière de laine et brins de plume s’accumulent entre les lames et peuvent retenir des larves de mites des vêtements sous un tapis pourtant propre. Nous aspirons ces rainures avec un embout étroit, puis nous traitons les fentes. Le tapis seul, soigné dans son coin, serait vite recolonisé.',
        photo: photoVille('saint-denis', 'basilique-tour.jpg', 'Le sommet de la tour de la basilique de Saint-Denis et sa toiture d’ardoise', 'La tour de la **basilique** : dans les logements anciens du centre, les fentes du parquet comptent autant que la penderie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Basilique_Saint_Denis_-_Saint-Denis_(FR93)_-_2026-09-15_-_6.jpg'),
      },
      {
        nom: 'La Plaine et les bords du canal',
        texte: 'Le long du **canal Saint-Denis** et autour du Stade de France, des quartiers d’habitation récents ont pris la place des usines. Que votre cuisine soit ouverte ou fermée, l’indice est **en hauteur**. Les larves rassasiées montent et s’enferment dans un cocon au ras du plafond, derrière une corniche de meuble ou un cache lumineux. Un placard neuf n’est pas une protection : l’insecte arrive dans un paquet, sans tenir compte de l’année de construction. Nous passons donc l’aspirateur au-dessus des meubles hauts avant de traiter l’intérieur.',
        photo: photoVille('saint-denis', 'pont-mobile.jpg', 'Le canal Saint-Denis, son pont mobile et des bâtiments récents sur la rive', 'Le **canal Saint-Denis** : dans un immeuble récent, les cocons de mites alimentaires se cherchent au-dessus des meubles hauts.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_Mobile_Canal_Saint_Denis_-_Saint-Denis_(FR93)_-_2022-01-01_-_1.jpg'),
      },
      {
        nom: 'Les Cosmonautes, Franc-Moisin, Floréal',
        texte: 'La **cité des Cosmonautes** compte douze immeubles et **448 logements sociaux** (Wikipédia) ; le **Franc-Moisin** est un autre grand ensemble. Dans ces résidences, l’indice est le **palier**. Si deux ou trois ménages d’une même colonne voient des papillons la même semaine, le foyer peut se trouver chez l’un et se faire remarquer chez les autres. Un mot échangé entre voisins renseigne davantage qu’un troisième nettoyage. Nous traitons votre logement et nous pouvons décrire la situation par écrit pour le gardien ou le bailleur.',
        photo: photoVille('saint-denis', 'cosmonautes.jpg', 'Un immeuble de la cité des Cosmonautes à Saint-Denis au printemps', 'La **cité des Cosmonautes** : quand plusieurs étages voient des mites en même temps, il faut chercher la cuisine de départ.', 'Chris93', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cosmonautes_Saint-Denis_Terechkova_1.jpg'),
      },
      {
        nom: 'Pierrefitte et ses pavillons',
        texte: 'Au nord, la commune déléguée de **Pierrefitte-sur-Seine** apporte des maisons avec jardin jusqu’aux abords de la **butte Pinson**. L’indice est cette fois **hors des pièces de vie** : garage, appentis, combles. Un sac de graines pour les mésanges nourrit la mite alimentaire, un nid vide sous la toiture nourrit celle des vêtements. Nous faisons le tour de la maison par l’extérieur avant d’ouvrir la première porte de placard, puis nous relions ce que nous avons trouvé aux pièces touchées.',
        photo: photoVille('saint-denis', 'pierrefitte-mare-republique.jpg', 'Mare et pelouses du parc de la République, pavillons à toits de tuiles, à Pierrefitte-sur-Seine', 'Des **pavillons à Pierrefitte**, au bord du parc de la République : garage et combles entrent dans la recherche des mites.', 'Chris93', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_de_la_R%C3%A9publique_Pierrefitte_-_mare.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Papillon, larve, trou : dater vos mites dionysiennes en quatre photos',
    intro: 'Chaque stade donne une information sur l’ancienneté du problème. Comparez ce que vous avez trouvé avec ces images, puis envoyez-nous la vôtre par WhatsApp : nous vous dirons quelle mite c’est et par où commencer.',
    items: [
      {
        nom: 'Un adulte posé : la ponte est proche',
        texte: 'Au repos sur un carreau, la **mite alimentaire** montre une base d’aile **gris pâle** et une pointe **couleur de cuivre**. À ce stade, elle ne touche plus à vos provisions : elle s’accouple et pond. Si vous n’en voyez qu’une, la fenêtre d’action est bonne. Examinez tout de suite farine, semoule, fruits secs et chocolat, sans attendre la suivante.',
        photo: { ...PH_PYRALE, legende: 'Une **mite alimentaire adulte** : le moment d’ouvrir les paquets, avant la génération suivante.' },
      },
      {
        nom: 'Des adultes morts : une génération est passée',
        texte: 'Quelques papillons secs au fond d’un meuble indiquent que le cycle a déjà tourné. Leur aile en **deux tons** permet encore de les nommer. Cherchez alors ce qu’ils ont laissé : enveloppes de cocon dans les trous de tablette, toile légère sur la semoule, larve de **12 à 14 mm** en route vers le plafond. L’inspection doit dépasser le seul placard où vous les avez ramassés.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : elle témoigne d’un cycle achevé dans la cuisine.' },
      },
      {
        nom: 'Un petit adulte doré : la laine est en cause',
        texte: 'La **mite des vêtements** mesure **7 à 10 mm** et se cache dès qu’on allume. On la dérange plus qu’on ne la rencontre, en déplaçant une couette, un manteau ou un tapis. Comme son cycle peut s’étirer sur **deux ans**, sa découverte ne dit pas si elle est là depuis peu. Seul l’état des lainages le dira.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : sa discrétion explique que l’on remarque d’abord les trous.' },
      },
      {
        nom: 'Des trous : les larves mangent depuis un moment',
        texte: 'Un trou est la fin d’une histoire. Avant lui, la larve **crème**, longue au plus d’environ **1,3 cm**, a rasé la surface, tissé un abri et semé des grains de la couleur du fil. Cols, ourlets et revers sont touchés en premier. Comptez les pièces abîmées : une seule fait penser à un départ localisé, plusieurs sur différentes étagères à une colonie étalée.',
        photo: { ...PH_DEGATS, legende: 'Une laine **rongée et parsemée de grains** : le travail des larves a commencé bien avant votre découverte.' },
      },
    ],
  },
  local: {
    titre: 'La vie d’un paquet de semoule à Saint-Denis, semaine après semaine',
    paras: [
      '**Semaine 1.** Imaginons un paquet de semoule porteur de quelques œufs, posé sur une étagère d’un appartement de la Plaine. Rien ne se voit. L’éclosion prend de deux à quatorze jours, et les larves se nourrissent au milieu des grains. Si vous transvasez le contenu ce jour-là dans un **bocal fermé**, l’histoire s’arrête à ce bocal.',
      '**Semaines 3 à 5.** Les larves ont grossi. La semoule forme des paquets reliés par un fil. Dans une cuisine très chaude, l’université du Kentucky évoque un cycle bouclé en **25 jours** à peine. Certaines larves quittent le sachet, traversent l’étagère et montent. C’est le moment où l’on trouve un « ver » au plafond et où l’on accuse les fruits.',
      '**Semaines 7 et suivantes.** Les premiers papillons se montrent, pondent dans la farine, le riz ou les croquettes, et l’on passe d’un foyer à plusieurs. Asperger l’étagère d’insecticide ne sert alors à rien : la nourriture infestée continue de produire des adultes. Il faut trier, sortir les sacs du logement, aspirer les fentes, puis traiter les abris des cocons.',
      'Dans la **penderie**, l’horloge est plus lente. Une larve de mite des vêtements peut vivre des mois dans un pull rangé au printemps. Avec un **chauffage collectif**, une colonne tiède qui longe l’armoire l’avantage, puisque les larves se développent au mieux vers **28 °C**. On découvre le dégât au retour du froid, et l’on croit à une arrivée récente alors que tout s’est joué pendant l’été.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Saint-Denis (93200) : le calendrier de l’intervention',
    etapes: [
      { t: 'Avant : la photo et la chronologie', x: 'Dites-nous quand vous avez vu le premier papillon, ce que vous avez jeté et depuis combien de temps vous habitez là. Avec une photo, cela suffit pour fixer le prix : **dès 120 € TTC** la pièce, devis pour un logement entier ou un commerce ([prix du traitement des mites](/tarifs/mites)).' },
      { t: 'Le début du passage : l’enquête', x: 'Le technicien ouvre, retourne, éclaire. Denrées sèches une par une en cuisine ; lainages, dessous de lit et bords de tapis dans la chambre. Il repère les générations présentes, œufs, larves, cocons ou adultes, et délimite la zone à soigner.' },
      { t: 'Le cœur du passage : l’élimination', x: 'Les restes et les cocons partent à l’aspirateur. La **vapeur sèche** suit sur les étagères et les textiles qui l’acceptent, le **froid** est retenu pour les matières délicates. Un insecticide professionnel peut compléter dans les fissures, à distance de tout aliment et de tout vêtement.' },
      { t: 'Après : la surveillance', x: 'Les **pièges à phéromones** restent en place assez longtemps pour couvrir un cycle. Les captures doivent diminuer. Si une source résiste, la **garantie 1 an** permet un nouveau passage si besoin, et vous disposez d’une attestation à transmettre.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Denis (93200) : cinq moments où l’on nous appelle',
    cas: [
      { t: 'Le premier papillon, un soir de semaine', x: 'Situation type d’un départ précoce. Un seul adulte, aucun fil visible. Nous vous aidons par photo à passer en revue les aliments à risque. Si un paquet est en cause et que des larves sont déjà sorties, un traitement limité à la cuisine évite d’en arriver à tout l’appartement.' },
      { t: 'Le retour, six semaines après le grand ménage', x: 'Placards lavés, courses neuves, puis de nouveaux papillons. Ce délai correspond à un cycle : des larves déjà parties du paquet ont fini leur transformation dans un interstice. Nous reprenons les hauts de murs, les charnières et le dessous des tablettes, là où l’éponge n’avait rien vu.' },
      { t: 'L’ouverture du carton d’hiver', x: 'Imaginons des écharpes et un manteau de laine descendus en cave dans une résidence du centre. Au premier froid, tout est piqué de trous. Nous isolons le lot, orientons chaque pièce vers le lavage, le nettoyage à sec ou le froid, puis nous contrôlons l’armoire avant qu’elle ne soit remplie de nouveau.' },
      { t: 'L’emménagement dans un logement déjà habité', x: 'La cuisine équipée est vide et des adultes en sortent. Les cocons datent de l’occupation précédente. Le bon ordre : photos, courrier au bailleur, traitement du meuble nu, et seulement ensuite les provisions. Inverser ces étapes reviendrait à nourrir la génération qui va éclore.' },
      { t: 'La veille d’un contrôle dans un commerce', x: 'Un épicier ou un restaurateur découvre des larves dans une réserve de riz. Nous séparons les lots touchés des lots sains, soignons les rayonnages et le sol, installons un suivi et rédigeons le document demandé. Le prix fait l’objet d’un devis, la visite peut avoir lieu en dehors du service.' },
    ],
  },
  quiPaie: {
    titre: 'Depuis quand sont-elles là ? La question qui dit qui paie à Saint-Denis',
    paras: [
      'En matière de mites, la **date** fait la preuve. Présentes à la remise des clés, elles engagent le propriétaire : la **loi du 6 juillet 1989**, article 6, lui interdit de louer un logement infesté par des espèces nuisibles et parasites. Les règles du logement décent, rappelées par service-public.fr, vont dans le même sens. Écrivez vite et joignez vos photos.',
      'Apparues un an après votre arrivée, dans un sac de croquettes ou un pull, elles relèvent de l’**entretien courant**. Le locataire règle alors la désinsectisation de son logement, qu’il dépende d’un organisme social ou d’un propriétaire particulier. Une colocation partage la dépense selon ses propres accords.',
      'Entre les deux, il existe le foyer de l’immeuble : un local collectif, une gaine, des combles avec un nid. Le **syndic** ou le bailleur prend la main, et le coût pour les parties communes peut entrer dans les charges récupérables. Pour savoir comment formuler votre demande, lisez [qui paie contre les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je fais mes courses au marché de Saint-Denis : dois-je me méfier des produits vendus au poids ?', a: 'Pas plus que d’un paquet d’hypermarché : la mite alimentaire peut se trouver dans les deux. Le réflexe utile est le même, un contenant hermétique dès le retour. Avec une date sur l’étiquette, vous saurez quel achat est en cause si un fil de soie apparaît.' },
    { q: 'Combien de temps met un œuf pour devenir un papillon dans ma cuisine ?', a: 'Comptez une cinquantaine de jours dans un cas courant. Ce délai tombe à 25 ou 30 jours quand il fait très chaud et peut dépasser neuf mois dans un lieu froid. C’est pour cette raison qu’une accalmie de quelques semaines ne prouve pas que le problème est réglé.' },
    { q: 'Notre immeuble des Cosmonautes voit des mites à plusieurs étages : que faire ensemble ?', a: 'Notez, avec vos voisins, la date et la pièce où chacun a vu ses premiers papillons. La cuisine touchée en premier est la meilleure piste. Signalez l’ensemble au bailleur dans un même courrier, puis faites contrôler les logements concernés à la même période.' },
    { q: 'Mon pavillon de Pierrefitte a un garage plein de réserves : par quoi commencer ?', a: 'Par les graines et les croquettes, puis la farine, le riz et les légumes secs. Tout sac ouvert est vidé sur une surface claire. Ce qui contient des fils sort du garage dans un sac noué. Ensuite seulement, montez voir les combles si des lainages sont troués.' },
    { q: 'J’ai emménagé il y a dix jours à la Plaine et je vois déjà des mites : est-ce ma faute ?', a: 'C’est peu probable. Dix jours ne laissent pas le temps à un cycle complet de se dérouler. Les adultes viennent sans doute de cocons présents avant vous. Envoyez des photos datées au propriétaire et ne remplissez pas la cuisine tant qu’elle n’a pas été traitée.' },
    { q: 'Mon parquet ancien du centre-ville peut-il abriter des mites ?', a: 'Oui, si des fibres de laine, des plumes ou de la poussière textile s’y accumulent. Les larves de la mite des vêtements s’y tiennent à l’ombre, sous un tapis ou un lit. L’aspirateur doit passer lentement, le long des lames et des plinthes, avant toute application.' },
    { q: 'Je tiens un restaurant à Saint-Denis : à quel moment pouvez-vous passer ?', a: 'Avant l’ouverture, entre deux services, en soirée ou le week-end, sans supplément. Nous préparons la réserve avec vous au téléphone. Le règlement (CE) n° 852/2004 vous oblige à maîtriser les nuisibles : l’attestation remise après le passage rejoint votre dossier d’hygiène.' },
    { q: 'Quel budget prévoir pour des mites à Saint-Denis ?', a: 'À partir de **120 € TTC** pour une pièce, que ce soit la cuisine ou le placard à vêtements. Si l’infestation est ancienne et touche l’ensemble du logement, nous proposons un devis. Il est gratuit et se prépare avec vos photos ([grille des tarifs mites](/tarifs/mites)).' },
    { q: 'J’ai vu un ver blanc au plafond : d’où sort-il ?', a: 'D’un aliment sec, plus bas. Une larve de mite alimentaire qui a fini de manger quitte la nourriture et grimpe pour fabriquer son cocon dans un angle. Retirez-la, puis inspectez les paquets situés à l’aplomb et autour. Si vous en voyez une, attendez-vous à en trouver d’autres.' },
    { q: 'Mes pulls étaient intacts au printemps et troués en octobre : que s’est-il passé ?', a: 'Des œufs ou des larves étaient sans doute déjà dans la penderie au moment du rangement. L’été, l’armoire est chaude, sombre et personne n’y touche. Lavez ou faites nettoyer les lainages avant de les enfermer, et faites traiter le meuble si des adultes en sortent.' },
    { q: 'Combien de semaines laisser un vêtement au congélateur ?', a: 'Deux au minimum, entre −18 et −20 °C, dans un sac bien étanche. C’est la recommandation d’English Heritage pour les textiles. Pour un petit sachet de graines, l’université du Kentucky indique quatre jours à −18 °C. Les deux durées ne sont pas interchangeables.' },
    { q: 'Les deux sortes de mites peuvent-elles vivre dans le même appartement ?', a: 'Oui, chacune de son côté. L’une ne mangera pas votre manteau, l’autre ne touchera pas à votre farine. Il faut alors deux recherches et deux traitements, que nous menons au cours du même rendez-vous. Notre comparatif explique [comment les distinguer](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Un piège collant du commerce peut-il régler le problème ?', a: 'Non. Il capture des mâles et laisse les femelles déjà fécondées pondre, sans parler des larves. Il a une vraie utilité pour dater et surveiller, à condition de noter le nombre de prises. Pour éliminer la colonie, il faut atteindre l’aliment et les cocons.' },
    { q: 'La lumière éloigne-t-elle la mite des vêtements ?', a: 'Elle la fuit, mais laisser une ampoule allumée dans une penderie ne détruit ni œuf ni larve. En revanche, sortir les lainages, les examiner à la fenêtre et vider le fond du meuble dérange ses cachettes. C’est un bon début avant un traitement, pas un remède.' },
    { q: 'Faut-il s’inquiéter pour la santé de mes enfants ?', a: 'Ces insectes ne piquent pas et ne sont liés à aucune maladie connue. Une allergie reste possible au contact de la mite des vêtements. Écartez les aliments souillés, et consultez un médecin si un enfant tousse ou présente des plaques. Notre technicien adapte la méthode à son âge.' },
    { q: 'Que jeter, que garder dans le placard ?', a: 'À jeter : tout ce qui contient des fils, des larves, des grains agglomérés, ainsi que les sachets ouverts placés contre. À garder : les conserves, les bouteilles et les bocaux à joint restés clos. En cas d’hésitation, la photo du contenu versé dans une assiette nous aide à trancher.' },
    { q: 'L’insecticide sera-t-il appliqué près de ma nourriture ?', a: 'Non. Les placards sont vidés et le produit, s’il s’avère utile, reste dans les fentes et derrière les meubles. Nous n’en mettons ni sur les denrées, ni sur les vêtements, ni sur les draps. Le technicien vous précise quand vous pouvez ranger à nouveau.' },
    { q: 'Vous déplacez-vous à Aubervilliers, Saint-Ouen ou La Courneuve ?', a: 'Oui, comme dans le reste de l’Île-de-France. Pour les villes qui touchent Saint-Denis, consultez [mites à Aubervilliers](/mites/aubervilliers), [mites à Saint-Ouen](/mites/saint-ouen-sur-seine), [mites à La Courneuve](/mites/la-courneuve) et [mites à Paris 18e](/mites/paris-18).' },
    { q: 'Que se passe-t-il si des papillons volent encore après votre visite ?', a: 'Un petit nombre peut sortir de cocons formés plus tôt, surtout dans les premières semaines. Nous comparons ce que vous voyez avec les pièges. Si la courbe ne descend pas, nous revenons si besoin dans le cadre de la garantie d’un an, sans rouvrir la discussion.' },
    { q: 'Comment joindre un technicien pour des mites à Saint-Denis ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp, tous les jours. Précisez votre quartier, l’étage et la date du premier papillon. Une image nette, même d’un insecte mort, vaut mieux qu’une longue description et permet d’annoncer le tarif.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_VILLE, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Mites à Saint-Denis (93200) : ce qu’il faut savoir en une minute',
      points: [
        '**Un cycle d’environ 50 jours** pour la mite alimentaire, moins s’il fait très chaud.',
        '**Jusqu’à deux ans** pour la mite des vêtements : les trous arrivent en dernier.',
        '**Premier geste** : ouvrir les aliments secs, isoler les lainages, photographier.',
        '**Coût** : dès 120 € TTC la pièce, devis gratuit pour le reste ([tarifs](/tarifs/mites)).',
        '**En immeuble** : comparer les dates avec les voisins fait gagner du temps.',
        '**Se débarrasser des mites** demande de supprimer la source, puis de traiter les abris.',
        '**Disponibles** 7j/7, y compris en urgence le soir ou le dimanche, garantie 1 an.',
      ],
    },
    barometre: 'Les délais cités ici, éclosion, cycle, congélation, proviennent de sources publiques dont la liste figure en fin de page. Le blog complète le sujet : [mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et [mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Votre insecte marche, saute ou n’a pas d’ailes ? Comparez-le avec la galerie de notre outil [identifier un nuisible](/identifier-nuisible) avant de vider toute la cuisine.',
    methodes: {
      titre: 'Œuf, larve, cocon, adulte : quel traitement anti-mites agit sur quoi ?',
      intro: 'Aucune technique ne vaut pour les quatre stades à elle seule. Nous les associons selon ce que l’inspection a trouvé, et selon la matière à protéger.',
      items: [
        { t: 'Contre les œufs : tri et aspiration', x: 'Ils se trouvent sur la nourriture ou sur la fibre. Sortir le paquet, laver le lainage et aspirer les replis les retire en nombre avant l’éclosion.' },
        { t: 'Contre les larves : la vapeur sèche', x: 'La chaleur les atteint dans un tapis, un fauteuil ou un angle de placard. Nous avançons lentement, sur les supports capables de la recevoir.' },
        { t: 'Contre les larves des textiles fins : le froid', x: 'Quand la chaleur abîmerait une soie ou une fourrure, une congélation prolongée en sac étanche prend le relais.' },
        { t: 'Contre les cocons : le traitement des fentes', x: 'Trous de fixation, dos de meuble, plinthes : aspiration puis, si l’infestation est étendue, insecticide posé avec précision par un professionnel certifié.' },
        { t: 'Pour les adultes : l’observation', x: 'Les pièges à phéromones captent des mâles. Leur relevé, semaine après semaine, dit si le cycle est rompu ou s’il reste un foyer.' },
      ],
    },
    pourquoi: {
      titre: 'Mites à Saint-Denis : six raisons de confier le traitement à notre équipe',
      items: [
        { t: 'Nous datons avant de traiter', x: 'Une infestation de deux semaines et une de deux ans ne demandent pas le même effort, ni le même budget.' },
        { t: 'Nous annonçons le prix tôt', x: 'Le devis suit vos photos. Il démarre à 120 € TTC et ne change ni le soir ni le week-end.' },
        { t: 'Nous connaissons les appartements', x: 'Placards mitoyens, gaines, caves : la recherche tient compte de ce qui se trouve derrière la cloison.' },
        { t: 'Nous expliquons chaque choix', x: 'Vapeur, froid ou insecticide : vous savez ce qui est utilisé, où et pour quelle raison.' },
        { t: 'Nous savons rester discrets', x: 'Un véhicule banalisé peut être demandé. Avoir des mites n’a rien de honteux, mais la vie privée compte.' },
        { t: 'Nous restons joignables ensuite', x: 'La garantie dure un an et l’attestation est prête pour le bailleur, le gestionnaire ou l’inspection.' },
      ],
    },
    attente: {
      titre: 'D’ici à notre passage à Saint-Denis : cinq gestes, cinq faux pas',
      faire: [
        'Écrire la **date** de chaque papillon aperçu, avec la pièce.',
        'Vider les aliments douteux dans un **sac noué**, à sortir le soir même.',
        'Passer l’**aspirateur** dans les rainures et jeter le sac aussitôt.',
        'Mettre les lainages troués **à part**, dans un sac bien clos.',
        'Prévenir un **voisin de palier** s’il partage votre colonne de cuisine.',
      ],
      eviter: [
        'Conclure que tout est fini après **deux semaines** de calme.',
        'Remplir de nouveau le placard **avant le traitement**.',
        'Employer un **aérosol** au-dessus d’un plan de travail.',
        'Remettre dans l’armoire un pull troué **sans le laver**.',
        'Suspendre un sachet de lavande en croyant la **ponte** arrêtée.',
      ],
      note: 'Larve velue au lieu d’une chenille lisse ? Le coupable est peut-être un petit coléoptère : notre article raconte [d’où vient l’anthrène et comment le traiter](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Saint-Denis, une infestation prise tôt se limite à une pièce et coûte moins de temps qu’une colonie répandue dans tout l’appartement. Le tarif suit cette logique : il se fixe d’après l’ancienneté, le nombre de pièces et les textiles à soigner.',
    garantie: {
      titre: 'Un an de garantie à Saint-Denis : plusieurs cycles de mites sous surveillance',
      paras: [
        'Pourquoi un an ? Parce qu’un cycle de mite alimentaire dure en général moins de deux mois et que plusieurs auraient le temps de se succéder si une source avait échappé à la recherche. Cette période nous laisse voir ce qui se passe après l’hiver, puis après les fortes chaleurs.',
        'De votre côté, gardez les bocaux fermés, relevez les pièges et écrivez-nous si le nombre de captures augmente. Nous ferons le point avec vous et, si besoin, nous reviendrons examiner les zones écartées la première fois, puis renouveler le traitement là où il le faut.',
      ],
    },
    pros: {
      titre: 'Commerces, cuisines collectives et bureaux dionysiens : casser le cycle des mites',
      intro: 'Dans une activité, la rotation du stock est votre meilleure alliée et le lot oublié votre premier ennemi. Nous bâtissons le suivi autour de vos livraisons.',
      items: [
        { t: 'Étals, épiceries, grossistes', x: 'Contrôle à réception, zone d’isolement pour les sacs suspects, traitement des rayonnages vides et relevé des pièges à intervalles réguliers.' },
        { t: 'Cantines et cuisines collectives', x: 'Un passage calé sur les fermetures, un compte rendu clair pour le responsable d’hygiène et des consignes simples pour l’équipe de cuisine.' },
        { t: 'Hôtels proches du Stade de France', x: 'Tapis, couvertures et rideaux de laine sont inspectés entre deux arrivées. La vapeur sèche permet de traiter une chambre sans la charger en produit.' },
        { t: 'Gestionnaires d’immeubles', x: 'Pour une colonne de logements touchée, nous organisons les visites et remettons une attestation par appartement. Détails sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Un calendrier anti-mites pour les cuisines et les armoires de Saint-Denis',
      items: [
        { t: 'À chaque retour de courses', x: 'Farine, semoule, légumes secs et épices passent en récipients à joint, avec la date d’achat.' },
        { t: 'Une fois par mois', x: 'Jetez un œil aux paquets du fond : noix, chocolat à pâtisser, thé, nourriture pour animaux. Un fil de soie se voit tout de suite.' },
        { t: 'Au printemps', x: 'Lavez ou faites nettoyer les lainages, laissez-les sécher, puis fermez la housse. Une laine propre attire moins les larves qu’un col taché de sueur.' },
        { t: 'En plein été', x: 'Sortez un pull au hasard et regardez-le au jour. C’est la saison où les larves progressent sans témoin.' },
        { t: 'Avant l’hiver', x: 'Aspirez le bas des armoires, l’envers des tapis et l’espace sous le lit, puis rangez. À Pierrefitte, ajoutez les combles et le garage.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Saint-Denis (93200) : ne pas laisser passer une génération de plus',
      paras: [
        'Des larves dans l’alimentation d’un nourrisson, une réserve de commerce contaminée, un vêtement de cérémonie attaqué la semaine du mariage : certaines situations relèvent de l’**urgence**. Notre ligne répond 7 jours sur 7 et la soirée ne coûte pas plus cher que la matinée.',
        'Appelez le **07 68 07 72 19** ou transmettez votre photo sur WhatsApp. L’**exterminateur** que vous avez au bout du fil vous indique les aliments à écarter, chiffre le traitement et fixe la visite à Saint-Denis ou à Pierrefitte.',
      ],
    },
    mairieNote: 'La **mairie de Saint-Denis** n’est pas chargée des mites d’un logement privé. Adressez-vous à votre **bailleur** ou au **syndic**. Si l’immeuble est dégradé et que les insectes prospèrent dans des locaux laissés sans entretien, le service communal d’hygiène peut recevoir votre signalement.',
  },
}

export default fiche
