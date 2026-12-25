// Mites à Arcueil (25/12/2026). Angle : ce qui est couvert. Une rivière longtemps enterrée, des larves qui vivent dessous (tapis, étagère, meuble, doublure) : on soulève avant de traiter.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/arcueil.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94003', 'Arcueil')
const WIKI_VILLE = wiki('Arcueil', 'Bièvre, cité-jardin de l’Aqueduc, quartiers, commerces, transports')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Sous le tapis, sous l’étagère, sous le col : les larves de mites passent leur vie à couvert, et vous ne croisez que le papillon. À Arcueil, où la Bièvre a longtemps coulé sans que personne la voie, nous travaillons de la même façon pour la cuisine et pour la penderie : on soulève d’abord, on traite ensuite.',
  societe: {
    titre: 'Société de désinsectisation à Arcueil (94110) : traiter ce que l’on ne voit pas',
    paras: [
      'Un papillon posé sur un mur est la partie visible d’un élevage caché. En dessous, il y a des œufs et des larves, et ce sont elles qui mangent. Dans la cuisine, la **mite alimentaire** grandit au cœur d’un paquet de farine, de semoule ou de fruits secs. Dans la chambre, la **mite des vêtements** ronge la laine, la soie, la plume ou le feutre du côté que personne ne regarde. Notre **société de désinsectisation** intervient à Arcueil contre ces deux insectes, et commence toujours par la même question : qu’y a-t-il dessous ?',
      'La ville s’y prête. Arcueil loge **22 200 habitants** sur **2,33 km²** (Insee), entre les pavillons de la cité-jardin, les immeubles du **Chaperon-Vert** et les maisons du centre ancien. Un appartement a des placards collés au mur et des plinthes. Une maison y ajoute une cave, des combles, un abri. Le nombre de cachettes change, l’insecte reste le même, et le **traitement** doit atteindre l’endroit où il se développe plutôt que celui où il vole.',
      'Notre équipe, certifiée **Certibiocide**, est installée à **Saint-Maurice**. Elle intervient 7j/7, et ni la soirée ni le dimanche ne changent le tarif. Ils savent aussi reconnaître les faux coupables. Une larve velue qui laisse des mues et aucune soie désigne l’anthrène, un autre mangeur de lainages ([anthrènes à Arcueil](/anthrenes/arcueil)). Un insecte brun qui détale quand on allume relève plutôt de notre page [cafards à Arcueil](/cafards/arcueil).',
    ],
  },
  chiffres: [
    { valeur: '22 200', texte: 'habitants à Arcueil pour 2,33 km², soit 9 509 par km² : d’un logement à l’autre, un papillon a peu de chemin à faire.', source: GEO },
    { valeur: '228 logements', texte: 'composaient la cité-jardin de l’Aqueduc, bâtie de 1921 à 1923 ; 43 pavillons d’origine subsistent, d’après Wikipédia.', source: WIKI_VILLE },
    { valeur: '12 à 14 mm', texte: 'c’est la taille d’une larve de mite alimentaire, blanc sale à rosée : assez grande pour être vue, à condition de soulever le bon paquet.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle chez la mite des vêtements : déposés sur la laine, la soie, la fourrure ou les plumes, à l’abri des regards.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Arcueil : cinq secteurs, cinq endroits à soulever',
    intro: 'Arcueil compte **six quartiers** : Henri-Barbusse, Jean-Macé et la Cité-jardins, Joliot-Curie, Jules-Ferry, Laplace et le plateau Kergomard. Nous les regardons ici sous un angle particulier : dans chaque type de logement, où une larve peut-elle vivre sans être dérangée ?',
    zones: [
      {
        nom: 'La vallée de la Bièvre et le parc du Coteau',
        texte: 'Canalisée puis recouverte au siècle dernier, la **Bièvre** est revenue à l’air libre en **2022** sur un tronçon de 600 mètres (Wikipédia). Une infestation suit le chemin inverse : elle reste enfouie jusqu’au jour où un papillon la trahit. Dans les logements du fond de vallée, nous demandons ce qui se trouve en bas, cave ou réduit. Un vieux **tapis roulé**, une couverture posée sur un carton : l’université du Kentucky range ce type d’oubli parmi les sources de mites des vêtements. On déroule, on retourne, on décide ensuite.',
        photo: photoVille('arcueil', 'bievre-parc-du-coteau.jpg', 'Le ruisseau de la Bièvre entre des berges plantées au parc du Coteau à Arcueil', 'La **Bièvre** rendue au jour au parc du Coteau : une infestation de mites, elle aussi, se découvre quand on retire ce qui la couvre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruisseau_Bi%C3%A8vre_Parc_Coteau_Bi%C3%A8vre_-_Arcueil_(FR94)_-_2022-05-19_-_1.jpg'),
      },
      {
        nom: 'La cité-jardin et ses pavillons groupés',
        texte: 'Les pavillons de la **cité-jardin**, construits par groupes de deux à six, réunissent sous un même toit une cuisine, des chambres et parfois des combles. Si des oiseaux y ont niché, les **plumes** d’un nid abandonné peuvent nourrir les larves de la mite des vêtements, bien au-dessus de la penderie que vous inspectez. Nous regardons sous la toiture quand l’accès est possible, puis nous descendons vers les chambres. Entre maisons mitoyennes, un mot au voisin aide à savoir si l’affaire dépasse votre mur.',
        photo: photoVille('arcueil', 'maisons-rue-maxime-bacquet.jpg', 'Pavillons à toits de tuiles et murs de meulière rue Maxime-Bacquet, dans la cité-jardin d’Arcueil', 'La **rue Maxime-Bacquet**, dans la cité-jardin : sous ces toits de tuiles, un ancien nid peut alimenter des mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Rue_Maxime_Bacquet_-_Arcueil_(FR94)_-_2026-10-18_-_1.jpg'),
      },
      {
        nom: 'Le Chaperon-Vert et les résidences',
        texte: 'Dans un immeuble, la cachette se mesure en centimètres : l’espace sous le meuble bas, le dos du réfrigérateur, la rainure où s’emboîte l’étagère. C’est là que tombent les grains de riz et les miettes de croquettes, et c’est là que nous passons l’embout fin de l’aspirateur. Au **Chaperon-Vert**, grand ensemble qu’Arcueil partage avec Gentilly, les cuisines se superposent. Quand vos paquets sont sains et que des papillons arrivent malgré tout, la source se trouve peut-être chez quelqu’un d’autre, et le bailleur doit être prévenu.',
        photo: photoVille('arcueil', 'avenue-chaperon-vert.jpg', 'L’avenue du Chaperon-Vert à Arcueil, bordée d’immeubles et d’arbres', 'L’**avenue du Chaperon-Vert** : dans une cuisine d’immeuble, le dessous des meubles bas mérite d’être vu avant tout traitement contre les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Chaperon_Vert_-_Arcueil_(FR94)_-_2022-05-15_-_1.jpg'),
      },
      {
        nom: 'Laplace et la Vache-Noire, côté commerces',
        texte: 'L’**avenue Laplace** est l’un des deux pôles de commerces de proximité de la ville, et la **Vache-Noire** a son centre commercial. Dans une réserve, ce qui compte est la rangée du fond : le sac posé contre le mur, la palette que l’on contourne, le carton entamé derrière les cartons neufs. Une larve de mite alimentaire n’y est jamais dérangée. Nous faisons dégager le pied des murs avant de traiter les fentes, et nous intervenons en dehors des heures d’ouverture.',
        photo: photoVille('arcueil', 'gare-rer-b-laplace.jpg', 'Les quais et le bâtiment de la gare de Laplace sur la ligne B du RER à Arcueil', 'La **gare de Laplace** : dans les commerces du quartier, la mite alimentaire se cherche derrière le stock, au pied des murs.', 'ArséniureDeGallium', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:RER_B-Laplace1.jpg'),
      },
      {
        nom: 'Le centre ancien, au pied des aqueducs',
        texte: 'Autour de l’église **Saint-Denys** et des **aqueducs**, maisons de maître et immeubles de brique ont des caves anciennes et des murs de pierre. Un parquet qui a bougé laisse un vide sous les plinthes, où s’accumulent poussière, poils et fibres. La mite des vêtements y trouve un refuge à deux pas du tapis. Dans ces intérieurs, nous écartons le gros mobilier du mur : une bande de laine rongée derrière un buffet peut expliquer à elle seule des mois de papillons dorés.',
        photo: photoVille('arcueil', 'aqueducs-medicis-belgrand.jpg', 'Les arches superposées des aqueducs Médicis et Belgrand au-dessus des toits d’Arcueil', 'Les **aqueducs** au-dessus des toits : dans les maisons anciennes du centre, le vide sous une plinthe peut abriter des larves de mites.', 'DurandMatthieu', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:AqueducArcueilBelMed.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Identifier les mites à Arcueil : dessus l’adulte, dessous la larve',
    intro: 'Deux photos pour la cuisine, deux pour la penderie. Comparez avec ce que vous avez trouvé, puis envoyez-nous votre propre image si le doute persiste : le devis sur photo ne coûte rien.',
    items: [
      {
        nom: 'En surface : la mite alimentaire au repos',
        texte: 'Ses ailes pliées portent deux teintes, du **gris clair** près de la tête et du **cuivre** vers l’extrémité. On l’appelle aussi pyrale des fruits secs. On la remarque sur un carreau ou une porte de placard, et elle ne touche pas à la nourriture. En revanche, elle pond de **100 à 300 œufs**, éclos en 2 à 14 jours. L’écraser soulage, mais la génération suivante est déjà dans un paquet.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée : la partie visible d’une infestation dont les larves restent dans les paquets.' },
      },
      {
        nom: 'Au fond du placard : l’adulte mort',
        texte: 'En tirant une étagère, vous tombez sur un petit corps sec aux ailes ternies. C’est un renseignement utile : un papillon a vécu ici, donc un aliment a nourri sa larve non loin. Passez alors le doigt sous le rebord de l’étagère. Des **fils de soie**, des grains agglomérés ou un cocon coincé dans une rainure confirment que le foyer a été actif à cet endroit.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sèche** retrouvée sous une étagère : l’occasion de vérifier tout le placard, rainures comprises.' },
      },
      {
        nom: 'Dans l’ombre : la mite des vêtements',
        texte: 'Un reflet **doré**, **7 à 10 mm**, et une réaction qui la trahit : dérangée, elle court se remettre à l’abri. À ce stade, elle ne mange plus. Si vous l’apercevez en déplaçant un manteau ou en relevant un tapis, regardez l’envers du tissu sans attendre.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** fuit la lumière : on la surprend en soulevant un textile, rarement en plein vol.' },
      },
      {
        nom: 'Sous le col : le travail des larves',
        texte: 'Retournez le col, dépliez le revers, ouvrez la couture. Blanc crème, longues de **1,3 cm** tout au plus, les larves s’installent dans ces plis où reste une trace de transpiration. Elles y laissent des trous aux bords irréguliers, des tubes ou des plaques de soie et des crottes qui ont pris la couleur de la laine.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé par des mites** : fibres coupées et crottes prises dans la trame, visibles une fois le tissu retourné.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des mites passent inaperçues dans un logement d’Arcueil',
    paras: [
      'Parce que le début est **silencieux**. Chez la mite alimentaire, il faut en général 50 jours pour passer de l’œuf au papillon, et jusqu’à 300 dans les cas les plus lents (Wikipédia). La mite des vêtements, elle, peut y mettre deux ans. Pendant ce temps, rien ne vole ou presque. L’université du Kentucky donne un repère simple pour la cuisine : plus vous voyez d’insectes, plus l’infestation est ancienne. Un nuage de papillons annonce donc une affaire installée depuis des semaines, et non une arrivée de la veille.',
      'Parce que la larve **quitte la scène**. Celle de la mite alimentaire, son repas terminé, sort du paquet et monte tisser son cocon tout en haut du mur. Vous nettoyez l’étagère, elle est au-dessus. Vous essuyez le plafond, une autre se trouve derrière la charnière. Le ménage le plus soigné peut ainsi manquer une partie de la population, et ce n’est pas un reproche : ces recoins demandent un embout, une lampe et un peu de méthode.',
      'Parce que les objets font **écran**. Un canapé posé sur un tapis de laine crée une zone que l’on n’aspire plus. Une housse mal fermée cache le manteau qu’elle devait protéger. Un bouquet de fleurs séchées ou d’épis de blé, posé en haut d’un meuble, peut héberger des mites alimentaires sans qu’aucun paquet soit touché. Quand la recherche piétine, nous listons les objets restés à la même place depuis un an : la réponse s’y trouve plus sûrement que dans le placard que vous ouvrez chaque matin.',
      'Parce que l’**immeuble** brouille les pistes. Le parc d’Arcueil mêle brique, maisons de maître et béton, avec une forte part de logements collectifs. Un papillon peut passer par une porte palière ou une gaine et se poser dans une cuisine parfaitement saine. Avant d’incriminer qui que ce soit, faites votre propre vérification, du paquet de riz au sac de graines. Si tout est propre, le palier, le gardien ou le bailleur deviennent des interlocuteurs utiles.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Arcueil (94110) : soulever, retirer, traiter, vérifier',
    etapes: [
      { t: 'La photo et le prix', x: 'Papillon, larve ou tissu abîmé : une image nous permet de nommer l’insecte. Une pièce, cuisine ou penderie, se traite **dès 120 € TTC**. S’il faut voir tout le logement ou un local professionnel, vous recevez un devis gratuit avant de décider ([tarif du traitement des mites](/tarifs/mites)).' },
      { t: 'L’inspection, meubles écartés', x: 'Nous ouvrons les paquets, nous passons la lampe sous les étagères, derrière l’électroménager, le long des plinthes. Dans les chambres, nous relevons les bords de tapis et nous contrôlons cols, revers et coutures. Cave et combles suivent si vous en avez. À la fin, vous savez où est le foyer et ce qui doit partir.' },
      { t: 'Le traitement, là où vivent les larves', x: 'L’**aspiration** retire œufs, larves et cocons. La **vapeur sèche** prend le relais sur les surfaces et les tissus qui la supportent. Le **froid** convient aux lainages délicats. Dans les fentes où une larve peut encore se loger, le technicien ajoute au besoin un **insecticide ciblé**, tenu à l’écart des aliments, des vêtements et de la literie.' },
      { t: 'La vérification dans la durée', x: 'Des **pièges à phéromones** montrent si des mâles circulent encore. Ils ne remplacent pas le traitement, ils le contrôlent. Vous gardez nos consignes écrites et, sur demande, une attestation destinée au bailleur. La **garantie** court 1 an ; si besoin, nous repassons.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Arcueil (94110) : cinq découvertes types',
    cas: [
      { t: 'Le paquet tombé derrière le tiroir', x: 'Situation type : les placards ont été vidés, essuyés, rangés, et des papillons sortent toujours. On retire le tiroir du bas, et un sachet de lentilles éventré attend au sol depuis longtemps. Tant qu’il reste là, aucun produit ne sert. Nous l’évacuons, nous aspirons la zone et nous traitons les rainures du meuble.' },
      { t: 'La bande de laine sous le canapé', x: 'Imaginons un salon où des papillons dorés apparaissent près des rideaux. Le centre du tapis est intact, puisqu’on y marche. Sous le canapé, une bande entière est rasée. Nous aspirons les deux faces, nous jugeons si la vapeur est supportée, et nous contrôlons les plinthes voisines avant de remettre le meuble.' },
      { t: 'Le chapeau de feutre dans son carton', x: 'Un chapeau, une écharpe, un carton fermé en haut d’une penderie : voilà un foyer complet. Dans ce cas de figure, les pulls de l’étagère du dessous ne sont que les victimes suivantes. On trie, on lave ou on congèle ce qui se garde, et le traitement vise le fond du placard et ses angles.' },
      { t: 'La cuisine équipée d’un logement repris', x: 'Vous n’avez pas encore rempli les étagères et des papillons volent déjà. Les meubles fixés au mur peuvent alors cacher des cocons laissés par une occupation précédente. Des photos datées sont utiles pour écrire au propriétaire, et une cuisine vide se traite dans de meilleures conditions.' },
      { t: 'Le fond de réserve d’un petit commerce', x: 'Un sac de farine poussé contre le mur, un second devant, un troisième au-dessus : on vend toujours le même, et le premier vieillit. Pour ce type de local, nous faisons sortir le stock par rangée, nous isolons les lots suspects avec le commerçant et nous traitons le bas des murs hors ouverture.' },
    ],
  },
  quiPaie: {
    titre: 'Qui paie le traitement des mites à Arcueil ? Tout dépend de l’origine',
    paras: [
      'Une mite arrivée dans vos courses ou un lainage rongé dans votre armoire relève de votre usage du logement. Le **locataire** ou le propriétaire occupant prend alors le traitement à sa charge, comme le reste de l’entretien courant.',
      'L’affaire se présente autrement si l’insecte vous attendait. La **loi du 6 juillet 1989** (article 6) oblige le bailleur à livrer un logement sans nuisibles ni parasites, et service-public.fr en fait une condition du logement décent. Des cocons sous les meubles d’une cuisine que vous n’avez pas encore utilisée constituent un indice sérieux. Prenez des photos, notez la date et adressez un **écrit** au propriétaire.',
      'Dans une résidence du Chaperon-Vert comme dans une petite copropriété du centre, le **bailleur** ou le **syndic** répond des parties communes : cave collective, local encombré, toiture occupée par un ancien nid. Les locataires peuvent en retrouver le coût dans leurs charges récupérables. Notre attestation indique ce qui a été trouvé et où ; le détail des règles est dans [notre guide location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Arcueil ?', a: '**120 € TTC** est notre prix de départ, pour une cuisine ou pour une penderie. Un logement entier, un commerce ou une réserve se chiffrent gratuitement, sur la base de vos photos. Les explications sont sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'J’habite près de la Bièvre, à Arcueil : l’humidité attire-t-elle les mites ?', a: 'Ce n’est pas la rivière qui les nourrit. La mite alimentaire cherche de la farine, des graines ou des fruits secs ; la mite des vêtements, de la laine, de la soie ou des plumes. Regardez plutôt ce qui est stocké dans la cave ou au fond des placards, c’est là que se joue l’infestation.' },
    { q: 'Je loge au Chaperon-Vert et des papillons passent sous ma porte : que vérifier d’abord ?', a: 'Vos propres réserves, dans l’ordre : paquets ouverts, croquettes, graines, décorations en épis ou fleurs séchées. Puis le dessous des meubles bas. Si tout est sain, signalez les papillons par écrit au bailleur, avec une photo, pour que les logements voisins et les locaux communs soient examinés.' },
    { q: 'Dans une maison de la cité-jardin, faut-il inspecter les combles pour des pulls troués ?', a: 'Oui, si l’accès le permet. Un nid d’oiseau abandonné contient des plumes dont les larves de la mite des vêtements peuvent se nourrir. On ne touche pas à un nid occupé. S’il est vide, il se retire, puis nous contrôlons les chambres situées dessous.' },
    { q: 'Comment regarder sous un meuble de cuisine fixé au mur ?', a: 'Si la plinthe basse se retire, ôtez-la et éclairez le sol avec une lampe. Cherchez des grains, de la soie, des cocons ou des papillons morts. Une photo prise au ras du sol nous est utile. S’il faut aller plus loin, le technicien s’en charge pendant l’inspection.' },
    { q: 'Mon appartement du centre d’Arcueil a un vieux parquet : les mites s’y cachent-elles ?', a: 'Les larves de la mite des vêtements peuvent profiter des bords et des dessous de tapis, et des fibres accumulées le long des plinthes. Aspirez les joints avec un embout fin ; nous traitons ensuite les fentes si des larves s’y trouvent.' },
    { q: 'Une épicerie du quartier Laplace a des papillons en réserve : comment intervenez-vous ?', a: 'Hors des heures d’ouverture, sur devis. Le stock est écarté des murs, les lots atteints sont mis de côté avec vous, les fentes sont aspirées et traitées sans contact avec les denrées. Des pièges servent ensuite au suivi, et une attestation est remise pour vos contrôles d’hygiène.' },
    { q: 'Je tiens un local près de la Vache-Noire et un seul papillon vole : est-ce déjà une alerte ?', a: 'Oui, parce que le papillon arrive en fin de cycle : sa larve a grandi quelque part. Notez l’endroit, contrôlez les sacs entamés et les coins peu déplacés, puis envoyez-nous une photo. Une recherche précoce porte sur une étagère, une recherche tardive sur toute la réserve.' },
    { q: 'J’ai soulevé mon tapis et trouvé des petits tubes blancs : de quoi s’agit-il ?', a: 'De fourreaux de soie, très probablement tissés par des larves de mite des vêtements. Regardez si des crottes de la couleur du tapis les accompagnent. Repliez le tapis sur lui-même sans le secouer, photographiez la zone et envoyez-nous l’image avant de le déplacer dans une autre pièce.' },
    { q: 'Quelle est la différence entre une mite de cuisine et une mite de penderie ?', a: 'La première a des ailes grises puis cuivrées et se montre près des provisions. La seconde, dorée et plus discrète, reste près des lainages et évite la lumière. Notre article présente [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference), photos à l’appui.' },
    { q: 'Mes placards sont vides et des larves grimpent encore au mur : pourquoi ?', a: 'Parce qu’elles avaient déjà quitté la nourriture. Une larve qui a fini de manger cherche un angle en hauteur pour se transformer. Aspirez celles que vous voyez, suivez les fils jusqu’au plafond et pensez aux trous d’étagère. Si le phénomène continue, un aliment vous a échappé.' },
    { q: 'Quels aliments dois-je contrôler en premier ?', a: 'Les farines grossières et la semoule, puis les fruits secs, les noix, les céréales, le chocolat, le lait en poudre, les épices, le thé et les croquettes. Versez le contenu dans un plat clair : des grains liés entre eux ou un fil qui s’étire suffisent pour écarter le paquet.' },
    { q: 'Un vêtement porté chaque semaine peut-il être mangé ?', a: 'C’est rare : les larves préfèrent ce qui ne bouge pas. Elles visent la veste laissée au fond, le pull rangé sans lavage, le col encore marqué par la transpiration. Porter ses lainages, puis les laver avant de les ranger, est donc une forme de protection.' },
    { q: 'Les mites transmettent-elles des maladies ou piquent-elles ?', a: 'Ni l’un ni l’autre, en l’état des connaissances. La mite des vêtements peut seulement déclencher une allergie, à évoquer avec un médecin. Si vous vous réveillez avec des piqûres, pensez aux [punaises de lit](/punaises-de-lit/arcueil) ou aux [puces](/puces/arcueil).' },
    { q: 'Puis-je sauver un petit sachet de graines au congélateur ?', a: 'Oui, l’université du Kentucky indique **−18 °C pendant 4 jours** pour un petit sac. Cela concerne un produit douteux que vous tenez à garder, pas un paquet plein de soie, qui part à la poubelle fermée. Et cela ne règle pas ce qui se trouve déjà sous l’étagère.' },
    { q: 'Comment traiter un pull en cachemire sans l’abîmer ?', a: 'Par le froid. Enfermé dans un sac étanche, il passe au moins **deux semaines entre −18 et −20 °C**, la règle donnée par English Heritage pour ses collections. Le nettoyage à sec est l’autre voie. Aucun insecticide ne doit être pulvérisé dessus.' },
    { q: 'J’ai retrouvé de vieilles boules antimites sous un lit : puis-je m’en servir ?', a: 'Non. Elles peuvent contenir du paradichlorobenzène, que l’Union européenne n’autorise plus comme biocide depuis 2008. Ne les remettez pas dans une armoire et occupez-vous de la cause : des larves installées dans un textile.' },
    { q: 'Faut-il quitter l’appartement pendant l’intervention ?', a: 'Pas pour l’inspection, l’aspiration ou la vapeur sèche. Si un insecticide est appliqué dans des fentes, le technicien vous indique quoi vider avant, quelle pièce laisser fermée et quand y revenir. Il en parle avec vous dès le départ, notamment si vous avez des enfants ou un animal.' },
    { q: 'Traitez-vous aussi les mites à Cachan, Gentilly ou Montrouge ?', a: 'Oui, dans toutes les communes qui touchent Arcueil : [Cachan](/mites/cachan), [Gentilly](/mites/gentilly), [Montrouge](/mites/montrouge), [Bagneux](/mites/bagneux), [Villejuif](/mites/villejuif) et [Le Kremlin-Bicêtre](/mites/le-kremlin-bicetre). La méthode générale est expliquée sur la page [traitement des mites](/services/mites).' },
    { q: 'Comment joindre un exterminateur de mites à Arcueil un dimanche ?', a: 'Appelez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp, le dimanche comme les autres jours. Envoyez la photo de l’insecte et celle de l’endroit où vous l’avez trouvé, dessous de meuble ou envers de tissu compris. Le devis est gratuit et le tarif reste celui de la semaine.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des mites à Arcueil (94110) : sept repères avant de soulever le tapis',
      points: [
        '**Le papillon se voit, la larve se cherche** : c’est elle qui mange la farine ou la laine.',
        '**En cuisine** : sous les étagères, derrière les tiroirs, dans les rainures et au plafond.',
        '**Côté textiles** : envers des tapis, cols, revers, coutures, fond de penderie.',
        '**Tarif** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([voir les tarifs](/tarifs/mites)).',
        '**Traitement** : aspiration, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Protégés** : vos provisions, vos vêtements et vos lits restent à l’écart du produit.',
        '**Urgence** : réponse 7j/7, sans supplément le soir, et garantie 1 an.',
      ],
    },
    barometre: 'Les mesures et les durées données ici viennent d’universités, d’organismes publics ou d’encyclopédies, listés au bas de la page. Deux lectures complètent le sujet : [les mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous avez soulevé un meuble et trouvé un insecte inconnu ? Comparez-le avec les photos de notre page [identifier un nuisible](/identifier-nuisible) avant de nous écrire.',
    methodes: {
      titre: 'Élimination des mites à Arcueil : à chaque cachette son outil',
      intro: 'Une rainure, un tapis et un manteau ne s’abordent pas avec le même matériel. Le technicien choisit selon l’endroit où vivent les larves et selon ce que le support accepte.',
      items: [
        { t: 'Contre les cocons : l’aspiration', x: 'Un embout étroit suit la jonction du mur et du plafond, les trous de taquet, le dessous des plinthes. C’est un retrait mécanique, immédiat, et la préparation indispensable de tout ce qui vient après.' },
        { t: 'Contre les larves en surface : la vapeur sèche', x: 'Appliquée lentement sur une étagère, un tapis ou l’assise d’un fauteuil, elle agit par la chaleur. Tous les supports ne l’acceptent pas : le technicien vérifie avant de l’employer.' },
        { t: 'Contre les larves dans un lainage fragile : le froid', x: 'Le textile est ensaché, puis laissé à basse température pendant au moins deux semaines. Ni frottement, ni produit : c’est la voie douce pour la soie, le cachemire ou un chapeau de feutre.' },
        { t: 'Contre les larves hors d’atteinte : l’insecticide', x: 'Il se limite aux interstices où ni l’embout ni la vapeur ne passent. Son usage est réservé à un technicien Certibiocide, sur un placard vidé, avec un délai à respecter avant de ranger.' },
        { t: 'Pour savoir où l’on en est : le piège', x: 'La phéromone attire seulement les mâles de l’espèce visée. Le nombre de prises renseigne sur l’évolution, il ne fait pas disparaître les larves restées sous le tapis.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation contre les mites à Arcueil',
      items: [
        { t: 'Nous déplaçons avant de traiter', x: 'Un produit posé devant un buffet ne sert à rien si les larves sont derrière. L’inspection passe par les endroits lourds, bas et mal éclairés.' },
        { t: 'Nous nommons l’insecte', x: 'Mite alimentaire, mite des vêtements ou anthrène : chacun a sa cachette, et l’erreur de départ coûte un traitement entier.' },
        { t: 'Nous annonçons le tarif', x: 'Il est donné après vos photos, à partir de 120 € TTC la pièce, sans surprise pour une visite du soir ou du dimanche.' },
        { t: 'Nous respectons les textiles', x: 'Une pièce ancienne n’est ni aspergée ni chauffée à l’aveugle. Si elle est trop atteinte, nous vous le disons.' },
        { t: 'Nous restons discrets', x: 'Un véhicule banalisé est possible sur demande. Avoir des mites tient à un paquet ou à un tapis, pas à la tenue de la maison.' },
        { t: 'Nous laissons une trace écrite', x: 'Consignes, attestation pour le bailleur, le syndic ou un contrôle d’hygiène, et garantie d’un an.' },
      ],
    },
    attente: {
      titre: 'Avant le passage du technicien à Arcueil : regarder dessous sans tout déplacer',
      faire: [
        'Éclairer le **dessous des étagères** et photographier ce qui s’y accroche.',
        'Relever un **coin de tapis**, du côté le plus proche du mur ou d’un meuble.',
        'Fermer les aliments douteux dans un **sac étanche**, puis les sortir.',
        'Séparer les lainages percés des autres, chacun dans un **sac clos**.',
        'Repérer les meubles et cartons restés **en place** depuis des années.',
      ],
      eviter: [
        'Asperger la cuisine d’un **aérosol** alors que le paquet infesté y est encore.',
        'Traîner un tapis atteint **d’une pièce à l’autre**.',
        'Remettre des provisions sur une étagère dont le **dessous** n’a pas été vu.',
        'Pulvériser un insecticide sur un **manteau** ou un matelas.',
        'Stocker à la **cave** les textiles que vous n’avez pas eu le temps de trier.',
      ],
      note: 'Des trous, des petites peaux velues, mais pas un fil de soie ? Lisez notre article sur [l’anthrène et ses larves](/blog/anthrenes-origine-traitement) : le traitement ne se conduit pas de la même manière.',
    },
    tarifsIntro: 'À Arcueil, le prix dépend du nombre de pièces à ouvrir et de l’insecte en cause. Une cuisine seule reste une intervention simple ; un pavillon où il faut voir penderie, tapis et combles demande un devis, toujours gratuit.',
    garantie: {
      titre: 'Et si des mites réapparaissent à Arcueil ? Ce que prévoit la garantie',
      paras: [
        'Après un traitement, un dernier papillon peut sortir d’un cocon ancien. Il ne signifie pas que tout recommence. Regardez plutôt le dessous de l’étagère ou l’envers du tapis : si la surface reste propre, sans soie ni crottes fraîches, le foyer est bien éteint.',
        'Si de nouvelles larves se montrent, prévenez-nous. La **garantie 1 an** permet de reprendre la recherche et de prévoir un nouveau passage si besoin. Nous comptons sur vous pour garder les denrées en boîtes hermétiques et ne pas remettre à plus tard le lavage des lainages.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels d’Arcueil : réserves, vestiaires, costumes',
      intro: 'Avenue Laplace, centre historique, Vache-Noire, bureaux, salles de spectacle : les métiers diffèrent, le principe tient en une phrase. Ce qui n’est jamais déplacé finit par être habité.',
      items: [
        { t: 'Commerces de bouche', x: 'Farines, épices, fruits secs : le stock est écarté des parois, les lots suspects isolés, les fentes traitées. Le règlement (CE) n° 852/2004 demande aux exploitants de maîtriser les nuisibles autour des denrées.' },
        { t: 'Restaurants', x: 'Le dessous des rayonnages et l’arrière des appareils froids sont examinés en priorité. Le passage se cale avant ou après le service.' },
        { t: 'Bureaux et vestiaires', x: 'Une kitchenette avec ses paquets de thé et de biscuits, une moquette de laine sous des armoires fixes : l’inspection couvre les deux terrains, sur devis.' },
        { t: 'Compagnies et ateliers', x: 'Costumes, feutre, rideaux de scène : ces matières se contrôlent par l’envers et par les coutures. Froid ou vapeur sont choisis pièce par pièce avec vous.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites à Arcueil : cinq gestes pour ne plus rien laisser à couvert',
      items: [
        { t: 'Transvaser au lieu de replier', x: 'Un paquet roulé avec un élastique reste ouvert. Un bocal à joint, transparent, montre le moindre fil et enferme le problème s’il existe.' },
        { t: 'Aspirer le dessous, pas seulement le devant', x: 'À chaque grand ménage, écartez un meuble différent. Les bords de tapis et le pied des plinthes passent avant le milieu de la pièce.' },
        { t: 'Retourner les tapis de laine', x: 'L’envers à la lumière, puis un coup d’aspirateur sur les bords : les larves s’installent là où rien ne passe jamais.' },
        { t: 'Ranger propre et fermé', x: 'Les traces de transpiration attirent les larves. Lavage à chaud ou nettoyage à sec, séchage complet, puis housse vraiment close.' },
        { t: 'Vider un coin oublié par saison', x: 'Le haut du placard, le carton de la cave, le bouquet sec de l’entrée : à tour de rôle, chacun reçoit une visite.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Arcueil (94110) : quand la cachette vient de s’ouvrir',
      paras: [
        'Vous déplacez un buffet et la laine tombe en poussière, vous ouvrez une réserve et des dizaines de papillons s’envolent : la découverte est brutale et l’envie de tout jeter aussi. Refermez, photographiez, appelez. Nous traitons ce type d’**urgence** 7j/7, soirées et week-ends compris, sans majoration.',
        'Au **07 68 07 72 19** ou sur WhatsApp, notre **exterminateur** vous indique quoi isoler, quoi laisser en place pour l’inspection, et vous communique le prix. Le traitement à Arcueil est ensuite planifié avec vous depuis notre base de Saint-Maurice.',
      ],
    },
    mairieNote: 'La **mairie** d’Arcueil n’intervient pas pour des mites dans un appartement ou un pavillon. Adressez-vous au **bailleur**, au **syndic** ou à un professionnel. Si un logement insalubre ou un local abandonné entretient des insectes pour tout le voisinage, un signalement au service d’hygiène a en revanche du sens.',
  },
}

export default fiche
