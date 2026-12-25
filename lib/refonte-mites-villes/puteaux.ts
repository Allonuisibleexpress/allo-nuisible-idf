// Mites à Puteaux (25/12/2026). Mites alimentaires ET mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/puteaux.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92062', 'Puteaux')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'La kitchenette du bureau, le placard de la colocation, la penderie de l’entrée où chacun accroche son manteau : à Puteaux, les mites aiment les rangements qui servent à tous et que personne ne vide. Montrez-nous l’insecte en photo : nous retrouvons le paquet ou le lainage oublié, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Puteaux (92800) : les mites du placard commun',
    paras: [
      'Il y a des étagères qui ont un propriétaire, et d’autres non. Le bocal de votre petit déjeuner, vous le connaissez. Le sachet de noix au fond de la salle de pause, le manteau laissé par un ancien colocataire, le riz acheté « pour tout le monde », qui les surveille ? C’est là que notre **société de désinsectisation** commence ses recherches à Puteaux, chez les particuliers comme dans les bureaux.',
      'La commune s’y prête : **44 002 habitants** sur **3,19 km²** (Insee), un parc de logements composé à **96 % d’appartements**, et près des deux tiers du quartier d’affaires de **La Défense** sur son territoire. On peut y habiter, y déjeuner et y suspendre son manteau à trois adresses différentes. Une **mite alimentaire** ou une **mite des vêtements** voyage dans un sac aussi bien qu’un ordinateur.',
      'Ces deux insectes n’ont ni le même menu ni le même traitement. Le premier se développe dans les denrées sèches, le second dans la laine, la soie, les plumes ou le cuir. Notre technicien **Certibiocide**, parti de **Saint-Maurice**, tranche avant de sortir son matériel. Il intervient 7 jours sur 7, soirs et week-ends au même prix, et peut venir en véhicule banalisé si vous préférez que l’immeuble n’en sache rien.',
    ],
  },
  chiffres: [
    { valeur: '13 794', texte: 'habitants au km² à Puteaux (44 002 personnes sur 3,19 km²) : des placards qui se touchent, dans les tours comme dans les cités de brique.', source: GEO },
    { valeur: '96 %', texte: 'des logements putéoliens sont des appartements : la réserve de nourriture et la garde-robe y tiennent à quelques pas l’une de l’autre.', source: wiki('Puteaux', 'logement') },
    { valeur: '50 jours', texte: 'environ pour un cycle ordinaire de mite alimentaire, avec des extrêmes de 30 à 300 : un sachet abandonné dans une kitchenette a tout son temps.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'au plus pour la larve de la mite des vêtements, de couleur crème : trop petite pour être vue par celui qui décroche son manteau en vitesse.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Puteaux : cinq secteurs, cinq rangements sans surveillant',
    intro: 'L’Insee distingue quatre grands quartiers, **Défense**, **Bergères**, **Mairie** et **Centre**. Sur le terrain, la voie ferrée sépare surtout le Bas du Haut. Voici, pour chaque secteur, l’étagère ou la penderie que nous demandons à voir en premier.',
    zones: [
      {
        nom: 'La Défense, côté Puteaux : la salle de pause',
        texte: 'Le quartier d’affaires réunit des bureaux, mais aussi des habitations comme la **tour Défense 2000** ou la **résidence Boieldieu**. Au bureau, un paquet de noix ouvert, du thé, du café et des graines partagent le même meuble haut, sans nom dessus. Tous figurent parmi les denrées que la **mite alimentaire** peut coloniser. Nous vidons le meuble avec un responsable, nous retirons ce qui est tissé de soie, puis nous traitons les fentes une fois les salariés partis.',
        photo: photoVille('puteaux', 'cours-michelet-la-defense.jpg', 'Le cours Michelet bordé de grands immeubles, sur la partie putéolienne de La Défense', 'Le **cours Michelet**, à La Défense : dans une salle de pause, un sachet de graines que personne ne réclame peut faire naître des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cours_Michelet_-_Puteaux_(FR92)_-_2023-09-16_-_1.jpg'),
      },
      {
        nom: 'Le Haut de Puteaux et ses immeubles de brique',
        texte: 'Sur ce plateau d’anciennes usines se côtoient des bâtiments de brique, des résidences des années 1960-1970 et des copropriétés plus récentes. Quand une famille occupe longtemps le même logement, la penderie de l’entrée peut accueillir les manteaux de trois générations. Imaginons un caban que plus personne ne met : ses revers, jamais brossés, offrent aux larves l’obscurité et la laine. Nous décrochons chaque pièce, puis nous examinons la barre, le fond du meuble et la plinthe.',
        photo: photoVille('puteaux', 'hbm-rue-cartault.jpg', 'De hauts immeubles de brique rue Cartault à Puteaux, au-dessus d’arbres et d’un portail vert', 'Les immeubles de brique de la **rue Cartault** : dans une penderie familiale, un vieux manteau de laine peut héberger des mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Habitations_Bon_March%C3%A9_4-29_Rue_Cartault_-_Puteaux_(FR92)_-_2024-06-23_-_2.jpg'),
      },
      {
        nom: 'Le Vieux Puteaux, autour du théâtre',
        texte: 'Le **Bas de Puteaux** est la partie la plus anciennement urbanisée : la vieille église, le théâtre, des immeubles dont certains ont été rénovés. Dans un bâti ancien, un placard mural garde des trous, des joints ouverts, des tasseaux disjoints. Une larve de mite alimentaire qui a fini de manger y trouve de quoi loger son cocon. Un grand nettoyage de l’étagère passe alors devant elle sans la déranger ; un embout fin d’aspirateur, puis la vapeur sèche, vont la chercher.',
        photo: photoVille('puteaux', 'vieux-puteaux-theatre.jpg', 'La façade du théâtre de Puteaux dans une rue du Bas de Puteaux', 'Le **théâtre de Puteaux**, dans le Bas de la ville : les placards muraux anciens offrent des fentes aux cocons de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_-_Puteaux_(FR92)_-_2023-09-16_-_1.jpg'),
      },
      {
        nom: 'Les abords de la gare et les logements partagés',
        texte: 'Trains L et U, tramway T2 : la **gare de Puteaux** met La Défense à portée d’une colocation ou d’un pied-à-terre. Dans un appartement partagé, chacun trie son étagère et croit le problème réglé. Reste la zone neutre : le dessus du réfrigérateur, le tiroir des épices, le sac de farine du colocataire parti. Nous proposons un tri commun, le même soir, étagère par étagère ; un seul rayon négligé suffit à repeupler les autres.',
        photo: photoVille('puteaux', 'gare-de-puteaux.jpg', 'Les quais de la gare de Puteaux et un train à l’arrêt', 'La **gare de Puteaux** : en colocation, les mites alimentaires repartent du rayon que chacun croyait vidé par l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Puteaux_-_Puteaux_(FR92)_-_2024-06-23_-_1.jpg'),
      },
      {
        nom: 'L’île de Puteaux et les quais',
        texte: 'L’**île de Puteaux** accueille un parc et des équipements sportifs, face aux immeubles des quais. Un local associatif ou un vestiaire réunit deux tentations : une réserve de goûters et des vêtements oubliés. Si un bonnet de laine attend son propriétaire dans une caisse depuis des mois, il peut nourrir des larves. Nous conseillons de fixer une date de tri, puis de confier le meuble à notre technicien si des tubes de soie apparaissent.',
        photo: photoVille('puteaux', 'parc-lebaudy.jpg', 'Le kiosque de brique et les pelouses du parc Lebaudy sur l’île de Puteaux', 'Le **parc Lebaudy**, sur l’île de Puteaux : dans un vestiaire, la caisse des objets trouvés peut cacher un lainage mité.', 'Fab', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Lebaudy_(12216).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelles mites avez-vous à Puteaux ? Quatre photos à montrer aux autres occupants',
    intro: 'Dans un lieu partagé, le témoin n’est pas toujours celui qui appelle. Faites circuler ces images auprès de vos collègues, de vos colocataires ou de votre famille : quelqu’un a peut-être vu l’insecte avant vous, et surtout l’endroit d’où il venait.',
    items: [
      {
        nom: 'Le papillon de la kitchenette',
        texte: 'Deux teintes sur une même aile, **gris clair** près du corps et **cuivre** vers l’extrémité : c’est la **pyrale des fruits secs**, l’autre nom de la mite alimentaire. On la remarque posée sur un mur clair, au-dessus d’un plan de travail. Elle ne vient pas dévorer votre repas ; elle cherche une denrée où déposer ses œufs, qui éclosent au bout de **2 à 14 jours**.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : si un collègue reconnaît ce papillon, demandez-lui près de quel meuble il l’a vu.' },
      },
      {
        nom: 'L’individu mort au fond du meuble haut',
        texte: 'Un placard commun peut livrer ce genre de trouvaille : un papillon sec, couché près d’une boîte de thé. Les deux couleurs se devinent encore. Ne le jetez pas avant de l’avoir photographié, car il désigne le meuble. Cherchez ensuite des grains collés entre eux par un voile de soie, ou une larve **blanc sale à rosée**, longue de 12 à 14 mm.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sèche**, vue de près : retrouvée dans une salle de pause, elle indique le meuble à vider en premier.' },
      },
      {
        nom: 'La petite dorée du vestiaire',
        texte: 'Elle ne tourne pas autour du néon, elle s’en éloigne. La **mite des vêtements** mesure **7 à 10 mm**, porte une robe dorée sans dessin et file dans un pli dès qu’on déplace un cintre. Adulte, elle ne se nourrit plus. Ce sont ses larves, issues de **40 à 50 œufs** par femelle, qui rongent les manteaux.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : on l’aperçoit une seconde, en décrochant un manteau du portant commun.' },
      },
      {
        nom: 'Le trou dont personne ne veut répondre',
        texte: 'Accroc, brûlure ou larve ? Trois indices parlent pour l’insecte : une surface rasée autour du trou, de minuscules grains **de la même couleur que l’étoffe**, et un fourreau ou une plaque de soie. Regardez sous le col et le long des coutures. Si vous trouvez plutôt des mues velues et aucun fil, il s’agit d’un anthrène, et l’enquête change.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé** : les grains sombres laissés dans la trame distinguent les mites d’un simple accroc.' },
      },
    ],
  },
  local: {
    titre: 'À qui est ce paquet ? Comment les mites profitent des espaces partagés à Puteaux',
    paras: [
      'Une infestation a besoin de **temps** plus que de nourriture. Dans votre cuisine, un paquet se termine ou se remarque. Dans un placard collectif, il peut rester des mois, parce que chacun pense qu’il appartient à un autre. Or le cycle de la mite alimentaire peut tomber à **25 jours**, d’après l’université du Kentucky. Un sachet de fruits secs apporté pour un pot de départ peut donc donner naissance à une génération avant que quelqu’un se demande à qui il est.',
      'Le **chauffage** fait le reste. Le papillon n’apparaît que si l’air atteint à peu près 20 °C, seuil qu’un bureau ou un appartement chauffé atteint sans effort en décembre. Nous ne disons pas qu’une tour attire les mites : nous disons qu’un intérieur tempéré leur permet de se succéder sans pause, pendant que l’étagère attend son tour de ménage.',
      'Côté textiles, l’espace commun s’appelle **portant**, **patère** ou **coffre à plaids**. Un vêtement porté régulièrement est rarement attaqué. Celui que l’on a oublié l’est bien plus : une écharpe laissée au vestiaire, un chapeau de feutre sur une étagère, une couverture de laine dans la salle de repos. La sueur qui imprègne un col les rend encore plus attirants pour les larves.',
      'Enfin, le partage brouille l’**alerte**. L’un a vu un papillon, l’autre un ver au plafond, un troisième a jeté un paquet « bizarre » sans rien dire. Mis bout à bout, ces trois témoignages donnent la source. Quand vous nous appelez, prenez deux minutes pour interroger les autres : cela raccourcit la recherche et nous évite de traiter le mauvais meuble. Et plus on voit d’insectes, plus l’infestation est ancienne.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Puteaux (92800) : un seul interlocuteur, tous les placards',
    etapes: [
      { t: 'Une personne qui centralise', x: 'Colocataire, parent, responsable des services généraux : désignez quelqu’un pour nous envoyer les photos et les témoignages. En retour, nous nommons l’insecte et nous chiffrons : **dès 120 € TTC** pour une cuisine ou une penderie, devis gratuit pour un appartement entier ou des bureaux ([le détail des prix](/tarifs/mites)).' },
      { t: 'L’ouverture de tous les rangements', x: 'Le technicien inspecte les étagères de chacun et celles de personne. Côté cuisine, il ouvre sachets et boîtes, puis suit les murs jusqu’à la jonction du plafond. Côté textiles, il retourne les cols, soulève les bords de tapis, vide les coffres. La source est isolée avant tout traitement.' },
      { t: 'Le soin de la pièce', x: 'Aspiration des trous et des joints, vapeur sèche sur les supports qui la tolèrent, mise au froid des lainages fragiles. Si les larves se sont dispersées, une application d’**insecticide** vise les fissures, à l’écart des denrées, des vêtements et de la literie. L’heure du passage s’accorde avec la vie du lieu.' },
      { t: 'La règle du jeu après nous', x: 'Nous laissons une consigne écrite, lisible par tous : ce qui se range en boîte, qui vérifie, quoi faire si un papillon réapparaît. Des **pièges à phéromones** servent de témoins. Le traitement est garanti un an, avec un nouveau passage si besoin, et une attestation peut être remise au bailleur ou à l’employeur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Puteaux (92800) : cinq situations types où tout le monde est concerné',
    cas: [
      { t: 'La salle de pause d’un plateau de bureaux', x: 'Imaginons des papillons au-dessus de la machine à café. Chacun a débarrassé sa tasse, personne n’a ouvert la boîte de graines rangée derrière les filtres. Nous vidons le meuble avec le référent, traitons les joints hors présence des équipes et posons des pièges de contrôle.' },
      { t: 'La colocation de trois personnes', x: 'Deux étagères impeccables, une troisième pleine de sachets pincés. Dans ce cas type, trier à tour de rôle ne sert à rien : les papillons changent d’étage. Nous faisons ouvrir les trois rayons ensemble, puis nous traitons l’intérieur du placard d’un seul tenant.' },
      { t: 'La penderie de l’entrée', x: 'Un manteau est troué, puis un second, à un autre membre de la famille. Le coupable pourrait être un caban suspendu entre les deux, que personne n’a touché de l’hiver. Tout passe au contrôle, le nettoyage suit l’étiquette de chaque pièce et la plinthe située sous le portant est traitée.' },
      { t: 'L’appartement de fonction qui change d’occupant', x: 'Un locataire arrive, le précédent a laissé du riz, des épices et un plaid « pour dépanner ». Voilà deux espèces possibles dans un même logement. Nous inspectons la cuisine et le salon à la suite, et nous conseillons de ne rien accepter d’entamé.' },
      { t: 'Le local d’une association', x: 'Une armoire contient à la fois des goûters et des costumes en laine. Supposons que des larves soient trouvées au bas du meuble : sont-elles de cuisine ou de penderie ? La présence de soie, la couleur des crottes et la nourriture touchée donnent la réponse, et chaque moitié de l’armoire reçoit son propre traitement.' },
    ],
  },
  quiPaie: {
    titre: 'Colocation, bureau, copropriété à Puteaux : comment partager les frais d’un traitement anti-mites ?',
    paras: [
      'Dans un logement loué, une infestation née des provisions ou des lainages des occupants se règle en général entre eux, à la charge du ou des **locataires**. En colocation, la source se trouve sur l’étagère d’un seul, mais le placard traité sert à tous : mieux vaut s’entendre sur le partage avant notre venue.',
      'Quand les insectes précèdent l’emménagement, le **bailleur** est tenu par la loi du 6 juillet 1989, dont l’article 6 exige un logement remis sans infestation d’espèces nuisibles ou parasites. Service-public.fr en fait aussi un critère de **logement décent**. Des clichés pris le jour de l’entrée et un courrier envoyé sans tarder valent mieux qu’une discussion trois mois après.',
      'Pour une salle de pause, la dépense revient à l’entreprise qui occupe les lieux. Pour un local commun d’immeuble, c’est l’affaire du **syndic** ; le bailleur peut récupérer auprès des locataires la désinsectisation des parties communes. Notre article sur [les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend ces cas un par un.',
    ],
  },
  faq: [
    { q: 'Des mites volent dans la salle de pause de mon entreprise à La Défense : qui doit agir ?', a: 'L’employeur ou son gestionnaire de site, qui commande l’intervention. En attendant, demandez que rien ne soit jeté sans photo et que les paquets ouverts partent dans un sac fermé. Nous passons tôt, en soirée ou le week-end, sur devis.' },
    { q: 'En colocation à Puteaux, un seul placard est touché : faut-il traiter toute la cuisine ?', a: 'Il faut au moins tout inspecter. Les larves de mite alimentaire quittent leur nourriture pour se transformer ailleurs, parfois au-dessus du rayon voisin. Si les autres étagères sont saines, le technicien concentre le traitement sur le meuble atteint et ses abords.' },
    { q: 'Quel est le prix d’un traitement anti-mites à Puteaux ?', a: 'Comptez **à partir de 120 € TTC** pour une pièce, cuisine ou penderie. Un appartement complet, une salle de pause ou un commerce font l’objet d’un devis gratuit, établi sur photos ou au téléphone. La page [tarifs mites](/tarifs/mites) précise ce qui le fait varier.' },
    { q: 'Puis-je rapporter des mites du bureau à la maison ?', a: 'C’est possible si vous rapportez un aliment infesté ou un lainage porteur d’œufs. Le trajet ne crée pas de colonie à lui seul : il faut une denrée sèche ou une matière animale à l’arrivée. Contrôlez la boîte de noix ou l’écharpe avant de les ranger.' },
    { q: 'Que faire d’un manteau de laine oublié dans le vestiaire de nos bureaux ?', a: 'Regardez-le à la lumière, sous le col et dans les poches. Au moindre fil de soie, isolez-le dans un sac fermé et prévenez son propriétaire. Un lainage qui attend des semaines sans bouger est une cachette idéale pour les larves.' },
    { q: 'Mon logement du Haut de Puteaux a une penderie dans l’entrée : pourquoi les trous touchent-ils plusieurs personnes ?', a: 'Parce que les larves passent d’un vêtement au suivant quand les cintres se touchent. La pièce la plus abîmée n’est pas forcément la source : cherchez celle que l’on n’a pas portée de la saison. Nous contrôlons tout le portant, puis le bas du mur.' },
    { q: 'Traitez-vous les appartements des tours de La Défense situées à Puteaux ?', a: 'Oui, logements, bureaux et commerces. Indiquez-nous le nom de la tour, les règles d’accès et l’horaire autorisé pour le matériel. Le travail est le même qu’en ville : trouver la source, traiter les fentes, surveiller.' },
    { q: 'Nous sommes une association à Puteaux : comment ranger goûters et costumes dans un même local ?', a: 'Dans deux meubles séparés si possible, avec les denrées en boîtes à joint et les costumes nettoyés puis placés en housses fermées. Nommez un responsable du tri. Pour un lot déjà atteint, appelez-nous avant de déplacer quoi que ce soit.' },
    { q: 'Comment prouver que les mites viennent du placard du colocataire ?', a: 'Par les traces, sans chercher de coupable : soie dans un paquet, grains agglomérés, larves au voisinage. Un sachet peut aussi avoir été contaminé avant l’achat, ce qui n’est la faute de personne. Photographiez l’étagère telle qu’elle est, puis triez ensemble.' },
    { q: 'Quels aliments d’une kitchenette attirent la mite alimentaire ?', a: 'Les fruits secs, les noix, le chocolat, le thé, le café, le lait en poudre, les pâtes et les légumes secs figurent sur la liste. Les farines grossières ont sa préférence, d’après l’université du Kentucky. Notre dossier sur [les mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) vous aide à tout passer en revue.' },
    { q: 'Pourquoi les papillons reviennent-ils alors que nous en écrasons chaque soir ?', a: 'Parce que l’adulte n’est que la fin de l’histoire. Une femelle a pu laisser 100 à 300 œufs avant d’être tuée, et l’aliment infesté continue de produire. L’université du Kentucky est claire : il faut trouver ce paquet et le détruire.' },
    { q: 'Un piège collant posé dans la salle de pause peut-il nous débarrasser des mites ?', a: 'Non. Le modèle à phéromones n’attire que des mâles, et les femelles déjà fécondées poursuivent leur ponte. Il rend service pour savoir si l’activité baisse. Le traitement, lui, vise le paquet, les larves et les cocons.' },
    { q: 'Les mites sont-elles un danger pour les personnes qui partagent le lieu ?', a: 'Elles ne piquent pas et ne sont pas connues pour transmettre une maladie. La mite des vêtements peut provoquer des réactions allergiques chez certaines personnes. Des piqûres dans un logement orientent plutôt vers les [punaises de lit](/punaises-de-lit/puteaux).' },
    { q: 'Que devient un aliment suspect mais apparemment intact ?', a: 'Un petit sachet de graines peut passer **4 jours à −18 °C**, selon l’université du Kentucky. Pour un paquet entamé dont personne ne connaît l’origine, la poubelle est plus simple. Sortez le sac du bâtiment et non dans la corbeille de la même pièce.' },
    { q: 'Le froid du congélateur convient-il à un manteau de laine ?', a: 'Oui pour un textile fragile, à condition d’être patient : au moins deux semaines entre −18 et −20 °C, dans un emballage étanche, d’après les recommandations d’English Heritage. Un vêtement lavable à chaud ou accepté en nettoyage à sec se soigne plus simplement.' },
    { q: 'Allez-vous pulvériser nos manteaux ou nos provisions ?', a: 'Jamais. L’insecticide, quand il se justifie, reste dans les fissures et derrière les meubles. Les vêtements suivent le lavage, le pressing, la vapeur ou le froid ; les denrées sont gardées en boîte ou jetées.' },
    { q: 'Faut-il évacuer les bureaux ou l’appartement pendant le traitement ?', a: 'Tout dépend de la méthode. Aspiration et vapeur sèche dérangent peu. Après une application dans les fentes, le technicien vous indique le délai à respecter avant de réutiliser la pièce, et nous plaçons ce type de passage en dehors des heures d’occupation.' },
    { q: 'Je vois des larves velues dans la penderie, mais aucun papillon : est-ce une mite ?', a: 'Plutôt un **anthrène**, amateur des mêmes lainages, qui laisse des mues poilues et pas de soie. L’article consacré à [son origine et à son traitement](/blog/anthrenes-origine-traitement) vous aidera à comparer. Une photo nette nous permet de confirmer.' },
    { q: 'Vous déplacez-vous aussi à Courbevoie, Suresnes ou Neuilly ?', a: 'Oui. Autour de Puteaux, nos pages détaillent les [mites à Courbevoie](/mites/courbevoie), à [Suresnes](/mites/suresnes), à [Nanterre](/mites/nanterre), à [Neuilly-sur-Seine](/mites/neuilly-sur-seine) et dans le [16e arrondissement de Paris](/mites/paris-16). Le reste de la région figure sur la page [traitement contre les mites](/services/mites).' },
    { q: 'Quelles informations réunir avant d’appeler un exterminateur à Puteaux ?', a: 'Une photo de l’insecte ou du dégât, la liste des rangements communs, le nom de la personne à contacter et les accès de l’immeuble. Composez le **07 68 07 72 19** ou écrivez sur WhatsApp : le devis est gratuit, que vous soyez seul ou tout un étage.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Puteaux', 'La Défense, Bas et Haut de Puteaux, île de Puteaux, logement, transports'),
    UKY_612,
    UKY_609,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    WIKI_TINEOLA,
    EH_FROID,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Puteaux (92800) : sept règles pour un placard partagé',
      points: [
        '**Repérer le meuble** : le lieu du premier papillon compte plus que le nombre de papillons.',
        '**Ouvrir tout, ensemble** : un seul rayon oublié peut relancer l’infestation.',
        '**Deux espèces** : l’une mange vos denrées sèches, l’autre vos lainages, plumes et cuirs.',
        '**Un nom sur chaque boîte** : ce qui n’appartient à personne ne se surveille pas.',
        '**Traitement par pièce** dès 120 € TTC, bureaux et logements entiers sur devis ([voir les prix](/tarifs/mites)).',
        '**Urgence ou horaire décalé** : passage possible en soirée et le week-end, sans supplément.',
        '**Suivi** : pièges témoins, consigne écrite, garantie d’un an.',
      ],
    },
    barometre: 'Les chiffres de cette page viennent de l’Insee, d’universités et d’encyclopédies citées plus bas. Pour comparer les deux insectes avant d’en parler autour de vous, partagez notre guide [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Vos témoins ne sont pas d’accord sur ce qu’ils ont vu ? L’outil [identifier un nuisible](/identifier-nuisible) met les photos côte à côte et permet de trancher avant l’appel.',
    methodes: {
      titre: 'Quel traitement anti-mites dans un lieu occupé par plusieurs personnes à Puteaux ?',
      intro: 'Une kitchenette utilisée chaque midi, un vestiaire, une cuisine de colocation : le moyen choisi doit être efficace et compatible avec les allées et venues. Voici comment nous arbitrons.',
      items: [
        { t: 'Aspirer, partout et le même jour', x: 'Aucune attente avant de rouvrir le meuble. L’aspirateur retire miettes, larves et cocons dans les perforations des étagères, sur les charnières et derrière les portants. Le contenu quitte ensuite le bâtiment dans un sac fermé.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Adaptée à un lieu réoccupé rapidement, puisqu’elle n’emploie pas de produit. Nous la passons sur les jonctions de meubles, les moquettes et les assises textiles, après un essai sur les matières sensibles.' },
        { t: 'Mettre au froid les pièces fragiles', x: 'Chaque propriétaire emporte ses lainages dans un sac étanche. Deux semaines à −18 °C au minimum, puis un retour à température ambiante avant l’ouverture du sac.' },
        { t: 'Appliquer un insecticide dans les fissures', x: 'Notre choix pour une infestation étendue. Le technicien traite de façon ciblée et en l’absence des occupants, puis indique à la personne référente quand le meuble peut resservir.' },
        { t: 'Poser un piège témoin', x: 'Daté et placé près du meuble soigné, il permet à tous de constater l’évolution. Il ne remplace ni le tri ni le traitement : les femelles l’ignorent.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation quand les mites concernent plusieurs foyers',
      items: [
        { t: 'Un arbitre neutre', x: 'Nous cherchons un paquet, pas un fautif. L’explication donnée devant tous évite les rancunes entre voisins de bureau ou de palier.' },
        { t: 'Des horaires qui s’adaptent', x: 'Le soir ou le samedi, quand la cuisine est libre. Le prix reste celui qui vous a été annoncé.' },
        { t: 'Deux compétences en une visite', x: 'Denrées et textiles sont examinés par le même technicien, utile lorsque goûters et manteaux partagent une armoire.' },
        { t: 'Un devis à présenter', x: 'Clair et gratuit, il se transmet à un employeur, à un bailleur ou à des colocataires qui veulent décider ensemble.' },
        { t: 'Une venue sans affichage', x: 'Demandez le véhicule banalisé au moment du rendez-vous : le reste de l’immeuble n’a pas à connaître la raison de notre visite.' },
        { t: 'Un document qui reste', x: 'L’attestation mentionne l’insecte et les pièces soignées. Elle sert à un changement d’occupant comme à un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Mites dans un placard commun à Puteaux : s’organiser avant l’arrivée du technicien',
      faire: [
        'Prévenir **tous les utilisateurs** du meuble, par un mot simple et sans reproche.',
        'Recueillir les **témoignages** : qui a vu quoi, et dans quel rangement.',
        'Regrouper les denrées ouvertes dans des **sacs fermés**, étiquetés par propriétaire.',
        'Décrocher les **manteaux non réclamés** et les isoler un par un.',
        'Photographier l’intérieur du meuble **avant** de le vider.',
      ],
      eviter: [
        'Trier **chacun de son côté**, à des jours différents.',
        'Remettre un paquet douteux sur l’**étagère du voisin**.',
        'Diffuser un **aérosol insecticide** au-dessus de la vaisselle commune.',
        'Emporter chez soi un lainage troué **sans emballage**.',
        'Remplir de nouveau le placard avant l’**inspection**.',
      ],
      note: 'Ce sont les vêtements qui vous inquiètent ? Notre article sur [l’origine et la prévention des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) explique où regarder dans une penderie utilisée par plusieurs personnes.',
    },
    tarifsIntro: 'Pour des mites à Puteaux, nous chiffrons la pièce, pas le nombre de personnes qui s’en servent. Les photos du meuble et la surface suffisent dans les cas simples ; un plateau de bureaux ou un logement entier demande un devis.',
    garantie: {
      titre: 'Garantie d’un an contre les mites à Puteaux : une règle claire pour tous les occupants',
      paras: [
        'La **garantie** suit le lieu traité pendant douze mois. Si des larves ou des dégâts récents se manifestent, l’un d’entre vous nous prévient, photo à l’appui, et nous reprenons la recherche ; un nouveau passage est organisé si besoin. Inutile d’attendre que chacun ait constaté le problème.',
        'Elle repose sur un engagement commun : denrées en récipients hermétiques, manteaux nettoyés avant d’être remisés, meuble relu par une personne désignée. Un papillon isolé peut encore sortir d’un cocon ancien peu après notre visite. Ce qui doit alerter, c’est une série de captures qui remonte.',
      ],
    },
    pros: {
      titre: 'Bureaux, restaurants, hôtels de Puteaux : les mites là où tout circule',
      intro: 'Avec La Défense, la commune accueille des sièges d’entreprises, des restaurants et des commerces. Leur point commun : des réserves utilisées par des équipes entières. Voyez aussi notre page dédiée aux [professionnels](/professionnels).',
      items: [
        { t: 'Plateaux de bureaux', x: 'Kitchenettes, distributeurs, vestiaires : nous établissons la liste des points alimentaires et textiles, puis nous intervenons lorsque l’étage est vide.' },
        { t: 'Restaurants d’entreprise et cuisines', x: 'Un sac de semoule atteint interroge tout le rayonnage. Contrôle des lots, traitement des fentes sans contact avec les denrées et attestation, dans l’esprit du règlement (CE) n° 852/2004.' },
        { t: 'Hôtels et résidences de services', x: 'Moquettes, plaids, coussins de plumes : les bords de pièce et les placards de réserve sont vérifiés entre deux départs, avec un véhicule discret si vous le souhaitez.' },
        { t: 'Boutiques et réserves textiles', x: 'Un retour client en laine peut introduire l’insecte parmi les pièces neuves. Nous inspectons la zone de retours, isolons les articles suspects et soignons le mobilier.' },
      ],
    },
    prevention: {
      titre: 'Partager un rangement sans partager les mites : cinq règles pour Puteaux',
      items: [
        { t: 'Une boîte, un nom, une date', x: 'Trois mots au feutre suffisent pour qu’un paquet cesse d’être orphelin et soit terminé à temps.' },
        { t: 'Un tri à jour fixe', x: 'Choisissez un rendez-vous que tout le monde retient. Ce qui n’est réclamé par personne ce jour-là s’en va.' },
        { t: 'Des joints plutôt que des pinces', x: 'Une pince ferme le sachet pour l’œil, pas pour une larve. Le verre ou le plastique rigide à couvercle étanche fait la différence.' },
        { t: 'Un vestiaire qui se vide', x: 'À la fin de l’hiver, plus aucun lainage ne reste accroché. Lavé, séché et mis sous housse, il attend l’automne à l’abri.' },
        { t: 'Un signalement sans gêne', x: 'Un papillon vu un lundi se dit le lundi. Plus l’alerte circule vite, plus le traitement reste limité à un meuble.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Puteaux (92800) : quand un lieu commun ne peut pas attendre',
      paras: [
        'Un séminaire à préparer dans une cuisine où tombent des larves, un vestiaire dont plusieurs manteaux sont percés, une colocation qui ne sait plus quel paquet garder : dans une **urgence** de ce type, chaque jour ajoute des œufs et des désaccords.',
        'Joignez-nous au **07 68 07 72 19**, 7 jours sur 7. Notre **exterminateur de mites** vous indique quoi isoler, donne le prix du traitement et convient d’un horaire avec la personne qui détient les clés.',
      ],
    },
    mairieNote: 'Pour des mites dans un appartement, un bureau ou un vestiaire privé, la **mairie de Puteaux** n’est pas votre premier contact. Voyez d’abord le bailleur, l’employeur ou le syndic ; le service d’hygiène peut être saisi si un logement dégradé met plusieurs occupants en difficulté.',
  },
}

export default fiche
