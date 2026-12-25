// Mites à Montfermeil (25/12/2026). Angle : la trousse à outils. Dans la ville du musée du Travail, on présente chaque outil du technicien (lampe, embout, vapeur, froid, pinceau d’insecticide, piège), ce qu’il sait faire et là où il s’arrête.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/montfermeil.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'
const GEO = geo('93047', 'Montfermeil')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une lampe pour voir, un embout pour extraire, une buse pour chauffer, un piège pour compter : contre les mites, un bon résultat tient au bon outil, pris au bon moment. À Montfermeil, où un musée expose les gestes d’autrefois, nous ouvrons notre trousse devant vous et nous traitons le garde-manger ou les lainages.',
  societe: {
    titre: 'Société de désinsectisation à Montfermeil (93370) : ce que contient notre trousse contre les mites',
    paras: [
      'La **maison de l’Horloge** abrite un musée du Travail, avec des outils et des machines agricoles. On y comprend une chose simple : un outil n’est bon que pour l’ouvrage auquel il est destiné. Avec les mites, c’est pareil. Le piège compte mais n’extermine pas, la vapeur chauffe mais ne surveille rien, l’insecticide atteint une fente mais n’a rien à faire dans un tiroir à pulls. Confondre leurs usages fait perdre des semaines.',
      'Avant l’outil, il y a l’insecte. La **mite alimentaire** se développe dans les denrées sèches ; la **mite des vêtements** dans les fibres animales. Elles ne demandent ni la même recherche ni le même matériel. Notre **société de désinsectisation** identifie donc l’espèce sur photo, puis prépare la visite en conséquence. Pour la cuisine, on démonte des taquets ; pour la chambre, on retourne un tapis.',
      'Montfermeil compte **28 703 habitants** et six logements sur dix y sont des maisons, d’après Wikipédia. Nos techniciens **Certibiocide** montent depuis Saint-Maurice tous les jours de la semaine, dimanche compris, au même tarif. Si le bruit vient du grenier et non d’un placard, le matériel change encore : consultez la page [dératisation à Montfermeil](/deratisation/montfermeil).',
    ],
  },
  chiffres: [
    { valeur: '59,7 %', texte: 'des logements montfermeillois sont des maisons individuelles : un comble, un sous-sol ou un garage peut s’ajouter aux pièces à éclairer.', source: wiki('Montfermeil', 'habitat et logement') },
    { valeur: '28 703', texte: 'habitants à Montfermeil, entre le plateau boisé et les limites de Gagny et de Chelles.', source: GEO },
    { valeur: '1,3 cm', texte: 'la longueur que peut atteindre la larve de la mite des vêtements : visible à l’œil nu, pour peu que la lampe soit bien placée.', source: UKY_609 },
    { valeur: 'Mâles seulement', texte: 'ce que capture un piège à phéromones : un instrument de mesure, pas un moyen d’élimination.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Montfermeil : l’outil que l’on sort en premier, secteur par secteur',
    intro: 'La commune grimpe le flanc d’un plateau, de **62 à 117 mètres**, et se partage en quatre grands secteurs. Aucun n’est plus exposé qu’un autre ; simplement, on n’y commence pas par le même instrument.',
    zones: [
      {
        nom: 'Le centre-ville : la lampe',
        texte: 'Un étang occupait autrefois une partie du centre ; un **centre commercial** l’a remplacé dans les années 1960. Au-dessus des boutiques et dans les rues proches, on trouve de petites cuisines aux placards profonds. L’éclairage du plafond n’en atteint pas le fond. Une **lampe rasante** fait briller les fils de soie sous les étagères et révèle les cocons collés dans les angles. Cinq minutes de lumière évitent de vider la moitié du meuble pour rien.',
        photo: photoVille('montfermeil', 'hotel-de-ville.jpg', 'La façade claire de l’hôtel de ville de Montfermeil, ses jardinières fleuries, son perron et ses drapeaux', 'L’**hôtel de ville de Montfermeil** : dans les logements du centre, la recherche des mites débute avec une simple lampe rasante.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Montfermeil_(FR93)_-_2022-10-23_-_1.jpg'),
      },
      {
        nom: 'Le moulin de Sempin : le bocal',
        texte: 'La ville a compté une dizaine de moulins ; seul celui de **Sempin** est encore debout, et il a été remis en marche. Il rappelle que la farine demande un contenant. Les **farines grossières** ont la faveur de la mite alimentaire, et un sac en papier ne lui oppose rien. Le bocal n’est pas un outil de technicien, mais c’est celui qui travaille quand nous sommes partis. Si vous achetez de la farine en grande quantité, prévoyez-en plusieurs.',
        photo: photoVille('montfermeil', 'moulin-du-sempin-ailes.jpg', 'Le moulin du Sempin à Montfermeil, tour de pierre au toit conique et quatre ailes sur un ciel bleu', 'Le **moulin de Sempin** et ses quatre ailes : une farine complète se garde sous couvercle étanche, sinon les mites s’y installent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Montfermeil_3.jpg'),
      },
      {
        nom: 'Les Coudreaux : l’embout fin',
        texte: 'Quartier calme de pavillons, vers Chelles et Coubron, avec une halle de marché couverte. Dans une maison habitée depuis longtemps, les meubles ont des trous, les parquets ont du jeu, les plinthes bâillent. Le suceur large de l’aspirateur passe au-dessus sans rien prendre. Un **embout étroit**, promené lentement, récupère œufs, larves et cocons logés dans ces millimètres. Ce travail est patient, et c’est lui qui fait la différence entre un ménage et une désinsectisation.',
        photo: photoVille('montfermeil', 'halles-marche-coudreaux.jpg', 'Halle couverte à charpente en arcs du marché des Coudreaux à Montfermeil, pavillons et massif fleuri', 'La **halle du marché des Coudreaux** : dans les pavillons alentour, l’embout fin déloge les larves de mites des plinthes et des taquets.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Halles_March%C3%A9_Coudreaux_-_Montfermeil_(FR93)_-_2022-10-23_-_1.jpg'),
      },
      {
        nom: 'Franceville : le gant et la housse',
        texte: 'Vers Gagny, **Franceville** est un secteur résidentiel de maisons. Si la vôtre renferme des tapis anciens, une fourrure ou une literie de plume, l’outil le plus précieux est la main : on retourne un col, on écarte un pli, on soulève une bordure. Les pièces atteintes partent sous **housse étanche** vers le lavage, le nettoyage à sec ou le froid. La vapeur n’intervient que si l’étoffe la supporte, et l’insecticide jamais.',
        photo: photoVille('montfermeil', 'avenue-charmilles.jpg', 'Carte postale ancienne : des piliers, une grille et une charrette dans l’avenue des Charmilles à Franceville', 'L’**avenue des Charmilles**, à Franceville, sur une carte postale : les beaux lainages se contrôlent à la main avant tout traitement contre les mites.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Montfermeil.Franceville.Avenue_des_Charmilles.jpg'),
      },
      {
        nom: 'Les Bosquets et la lisière : le carnet d’étage',
        texte: 'Près de la **forêt de Bondy** et de Clichy-sous-Bois, ce quartier s’est construit en grands immeubles. Quand plusieurs logements voient des papillons, l’outil décisif est une feuille : numéro de logement, pièce, quantité observée. Elle montre d’un coup d’œil la cuisine qui en héberge le plus, donc la première à visiter. Un gardien ou un locataire peut la tenir ; nous partons de là pour organiser les traitements.',
        photo: photoVille('montfermeil', 'portail-foret.jpg', 'Un grand portail de fer forgé à l’entrée de la forêt de Bondy, avenue de Clichy à Montfermeil', 'Une entrée de la **forêt de Bondy** à Montfermeil : dans les immeubles voisins, une liste des logements touchés guide la chasse aux mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Portail_Entr%C3%A9e_For%C3%AAt_Bondy_Avenue_Clichy_-_Montfermeil_(FR93)_-_2022-10-23_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier les mites de Montfermeil : l’outil le plus simple reste votre téléphone',
    intro: 'L’appareil photo du téléphone fait un très bon instrument de diagnostic, à condition de viser au bon endroit. Pour chaque image ci-dessous, nous indiquons le détail à cadrer.',
    items: [
      {
        nom: 'Cadrez les ailes : mite alimentaire',
        texte: 'Attendez qu’elle se pose. Une séparation franche apparaît alors entre une base **gris clair** et une extrémité **cuivrée**. Pas besoin de microscope : cette limite suffit. L’adulte tourne autour des réserves et y cherche un endroit où pondre, jusqu’à **300 œufs** pour une seule femelle. La prendre au piège ne vide pas le sachet où ses larves grandissent.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée : le contraste entre les deux parties de l’aile est le détail à photographier.' },
      },
      {
        nom: 'Cadrez l’entourage : le papillon mort',
        texte: 'Un spécimen sec se photographie mieux qu’un vivant. Mais reculez aussi d’un pas : la planche, le sachet voisin, la charnière. C’est dans ce plan large que se cachent les renseignements, un **grumeau**, un **fil**, une chenille **rosée** qui remonte. Rangez l’insecte dans une petite boîte, il servira de référence à notre arrivée. Un détail compte aussi : le nombre. Plus il y a d’insectes, plus l’infestation est installée depuis longtemps.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte**, couleurs encore lisibles : photographiez aussi l’étagère où vous l’avez trouvée.' },
      },
      {
        nom: 'Cadrez vite : mite des vêtements',
        texte: 'Elle déteste la lampe, il faut donc être rapide. Écartez deux cintres, déclenchez, regardez ensuite. Vous cherchez un éclat **doré**, sans motif, long de **7 à 10 mm**. L’adulte ne se nourrit pas. La laine, la soie, la plume et le feutre sont pour ses larves, issues d’une ponte de **40 à 50 œufs**.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : uniformément dorée, elle disparaît dans les plis dès que la porte s’ouvre.' },
      },
      {
        nom: 'Cadrez de près : la trame rongée',
        texte: 'Posez le vêtement à plat, approchez-vous d’un **trou**, puis d’une **couture**. Sur la première image, le contour irrégulier ; sur la seconde, les **fourreaux** de soie et les **crottes** teintées comme le fil. Si la photo montre de petites dépouilles **velues** et rien de soyeux, notre réponse sera différente : c’est la larve de l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves** dans la laine : deux gros plans, trou et couture, suffisent pour un avis.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les outils du commerce laissent des mites derrière eux à Montfermeil',
    paras: [
      'La **bombe** vise ce qui vole. Or l’adulte n’est que le messager : une fois éliminé, il est remplacé par la génération qui mûrit dans la semoule. L’université du Kentucky recommande de chercher puis de détruire l’aliment en cause, et déconseille de pulvériser les vêtements et la literie. L’aérosol ajoute du produit dans un placard à provisions sans rien changer au foyer.',
      'Le **piège collant** donne une impression de victoire, car on voit les captures. Mais ces captures sont des mâles, attirés par une odeur de femelle. Celles qui pondent restent en liberté. C’est un thermomètre : utile pour savoir où l’on en est, sans effet sur la fièvre. Nous en posons, après le traitement, justement pour cette raison.',
      'Le **chiffon** et l’éponge nettoient les surfaces planes. Les larves de mite alimentaire, elles, quittent la nourriture pour s’enfermer dans une fente ou un angle de plafond. Celles de la mite des vêtements tapissent de soie l’envers d’une bordure. Aucun de ces endroits n’est plat. Il faut un outil fin, et du temps, pour y passer partout. Une cuisine ordinaire compte des dizaines de perçages, de joints et de rainures ; une chambre, plusieurs mètres de plinthes et de bordures. C’est cette suite de petites cachettes que nous parcourons pendant une visite, et c’est pour cette raison qu’un placard brillant peut rester infesté.',
      'Le **parfum**, enfin : copeaux de cèdre, sachets, boules retrouvées dans un tiroir. Le cèdre est rarement efficace, d’après la même université, et les boules au paradichlorobenzène ne sont plus admises comme biocide en Europe depuis 2008. Une armoire montfermeilloise qui sent bon peut très bien abriter des larves. Le nez n’est pas un bon outil de contrôle ; la lampe, si. Quant à l’odeur elle-même, elle finit par s’imprégner dans la laine sans protéger la couture où dorment les larves.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Montfermeil (93370) : nos outils dans l’ordre où ils servent',
    etapes: [
      { t: 'Le téléphone', x: 'Vos photos et trois réponses (quoi, où, depuis quand) nous permettent de nommer l’insecte et de préparer le matériel. Vous recevez un prix : **120 € TTC au départ** pour une pièce, un devis au-delà ([tarifs mites](/tarifs/mites)). En cas d’urgence, dites-le dès le premier message, nous en tiendrons compte pour fixer l’heure.' },
      { t: 'La lampe et le tournevis', x: 'Lumière rasante sous chaque étagère, taquets ôtés, plinthe de cuisine déposée quand elle se clipse, tapis retournés. Dans une maison, nous éclairons aussi la réserve du sous-sol et l’accès aux combles.' },
      { t: 'L’embout, la buse, le pinceau', x: '**Aspiration** en premier. **Vapeur sèche** ensuite, sur les supports solides. **Insecticide professionnel** en dernier, si nécessaire, au fond des fentes et nulle part ailleurs : ni denrées, ni habits, ni matelas. Les pièces fragiles vont au **froid**.' },
      { t: 'Le piège et le papier', x: 'Un **piège à phéromones** reste sur place pour suivre les mâles. Une **attestation** détaille l’intervention. Puis la **garantie** prend effet, pour un an, avec un retour si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Montfermeil (93370) : cinq ouvrages, cinq outils',
    cas: [
      { t: 'Une cuisine équipée aux caissons percés', x: 'Imaginons une rangée de caissons dont chaque paroi compte vingt trous de réglage. Chacun peut loger un cocon. Le chiffon passe dessus depuis des semaines. Ici, l’embout fin puis la vapeur, trou par trou, valent mieux que dix nettoyages.' },
      { t: 'Une descente de lit en laine', x: 'Situation type : la bordure, côté mur, se dégarnit. L’outil est d’abord la main, pour la retourner. Puis vient l’aspiration des deux faces, et la vapeur si la teinture tient. Nous contrôlons enfin le sommier, dont le dessous reste rarement éclairé.' },
      { t: 'Un sac de croquettes au sous-sol', x: 'Les papillons montent, la source reste en bas. Dans ce schéma, on suit la piste avec la lampe jusqu’au sac, on l’évacue fermé, on aspire le sol et l’étagère. La cuisine n’est traitée que si des larves y sont vues. Le sac suivant prend place dans un bac à couvercle, à distance du mur.' },
      { t: 'Une cage d’escalier où volent des papillons', x: 'Personne ne sait d’où ils sortent. La liste par logement est l’outil adapté. Avec trois ou quatre réponses, l’étage le plus touché se dessine. Un traitement coordonné évite les allers-retours d’une porte à l’autre.' },
      { t: 'Un stock de costumes d’association', x: 'Laine, feutre et cuir sur un même portant, sortis une fois l’an. Chaque pièce est examinée aux coutures. Les atteintes partent en housse vers le soin qui leur convient, la réserve est aspirée et traitée, les saines attendent à part.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des mites à Montfermeil : la question de la facture, sans détour',
    paras: [
      'Six maisons sur dix logements, cela fait une bonne part de propriétaires chez eux : pour ceux-là, la réponse est connue d’avance. En location, un foyer né des provisions ou des habits de l’occupant est également à sa charge, car rien dans le bâtiment n’en est la cause.',
      'Il en va autrement d’une infestation **trouvée en arrivant**. La loi de 1989 sur les rapports locatifs charge le bailleur, dans son article 6, de livrer un logement que n’occupe aucun nuisible ni parasite. Service-public.fr reprend cette condition dans la définition du logement décent. Votre outil, dans ce cas, est l’état des lieux, complété de photos prises le même après-midi.',
      'En immeuble, un tapis laissé dans un couloir de caves ou un nid sous la toiture commune concerne la **copropriété**. Le traitement des parties communes fait partie des charges que le bailleur récupère. Nous indiquons dans l’attestation la localisation du foyer, ce qui oriente la discussion ([à qui revient la dépense ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'De quels outils un technicien se sert-il contre les mites ?', a: 'D’une lampe, d’un aspirateur à embout étroit, d’un appareil à vapeur sèche, d’un matériel d’application pour les fentes et de pièges de contrôle. Tous ne sortent pas à chaque visite : le choix dépend de l’espèce, du support et de l’étendue.' },
    { q: 'À combien s’élève un traitement anti-mites à Montfermeil ?', a: 'Pour une cuisine ou une penderie, il commence à **120 € TTC**. Une maison à plusieurs niveaux ou une réserve professionnelle appelle un devis, gratuit, rédigé d’après vos images. Notre [page de prix](/tarifs/mites) précise ce qui le fait varier.' },
    { q: 'Mon pavillon des Coudreaux a un sous-sol encombré : devez-vous tout déplacer ?', a: 'Non, seulement ce qui peut nourrir des larves : cartons de textiles, tapis, croquettes, graines, vieux coussins de plume. Les outils de jardin et les bidons ne les intéressent pas. Dégagez un passage, le reste se fait ensemble.' },
    { q: 'J’achète de la farine au moulin ou au marché : dois-je me méfier ?', a: 'Pas de l’achat, mais du stockage. Une farine complète convient très bien aux larves si elle reste dans son papier. Transvasez-la dans un bocal à joint et finissez-la avant d’en ouvrir une autre.' },
    { q: 'Ma maison de Franceville contient un tapis ancien : la vapeur va-t-elle l’abîmer ?', a: 'C’est possible, d’où l’examen préalable. Selon la fibre et la teinture, nous retenons l’aspiration seule, la vapeur ou un passage au froid. Si aucune méthode n’est adaptée sur place, nous vous le disons au lieu d’essayer.' },
    { q: 'Aux Bosquets, plusieurs voisins voient des papillons : qui doit appeler ?', a: 'N’importe lequel d’entre vous peut prendre contact, mais prévenez le bailleur ou le gestionnaire. Dressez une courte liste des logements concernés. Un passage organisé par cage d’escalier donne un meilleur résultat que des visites dispersées.' },
    { q: 'Un pavillon proche de la forêt de Bondy a-t-il plus de mites des vêtements ?', a: 'Aucun chiffre ne le montre. La seule piste à vérifier est celle d’un nid vide accroché à la maison, car ses plumes nourrissent les larves. Jetez un œil sous les tuiles de rive et derrière les volets avant de vider l’armoire.' },
    { q: 'Mon aspirateur suffit-il ?', a: 'Il enlève une partie des insectes, et nous vous encourageons à vous en servir. Il lui manque la portée dans les fentes et la chaleur. Jetez le sac hors du logement après usage, sinon il devient lui-même une réserve.' },
    { q: 'Un nettoyeur vapeur ménager peut-il faire le même travail ?', a: 'Il peut mouiller davantage, au risque de tacher un tapis ou de gonfler un meuble. Sur un foyer étendu, il laisse des larves. Demandez conseil avant de passer la buse sur une laine.' },
    { q: 'À quoi sert le tournevis dans une affaire de mites ?', a: 'À ouvrir ce que l’on n’ouvre jamais : un fond de caisson, un taquet, une plinthe vissée. Les larves de la mite alimentaire s’y retirent pour tisser leur cocon. Tout est remis en place à la fin.' },
    { q: 'Un détecteur existe-t-il pour trouver les larves ?', a: 'Pas à notre connaissance pour un usage chez vous. L’observation reste la règle : lumière rasante, fils, crottes, tissu dégarni. Le piège à phéromones signale des mâles, il n’indique pas l’emplacement des larves.' },
    { q: 'Combien de temps faut-il laisser un gilet au congélateur ?', a: 'Un minimum de deux semaines, entre −18 et −20 °C, dans un sac bien clos, selon English Heritage. Pour un petit sachet de graines, l’université du Kentucky retient quatre jours à −18 °C. Ne mélangez pas les deux durées.' },
    { q: 'Dans quel ordre laver, aspirer et ranger ?', a: 'Sortez d’abord ce qui est atteint, aspirez ensuite le meuble, lavez les textiles pendant ce temps, et ne rangez qu’après contrôle ou traitement. Ranger trop tôt est l’erreur classique : la source était encore dans la charnière.' },
    { q: 'Pourquoi trouve-t-on des larves loin de la nourriture ?', a: 'Parce que celles de la mite alimentaire partent se transformer ailleurs une fois leur croissance achevée. Elles grimpent, jusqu’à l’angle du plafond. Côté lainages, elles restent près de l’étoffe, sous leur abri de soie.' },
    { q: 'Les mites abîment-elles le bois ou les murs ?', a: 'Non. Elles s’y cachent mais n’en vivent pas. Un trou rond dans un meuble avec de la sciure évoque un autre insecte. Montrez-le-nous en photo, ou comparez sur la page [identifier un nuisible](/identifier-nuisible).' },
    { q: 'Avez-vous besoin que les enfants et le chat soient absents ?', a: 'Pour l’aspiration, une pièce libre suffit. Si un insecticide est appliqué, le technicien vous donne les consignes de retour dans la pièce. Signalez-nous dès l’appel un nourrisson, une allergie ou un animal.' },
    { q: 'Est-ce que ces insectes piquent ou rendent malade ?', a: 'Les mites n’ont rien d’un moustique : pas de piqûre, pas de maladie connue. Une sensibilité allergique à l’espèce des vêtements existe toutefois. Pour des boutons qui grattent, cherchez plutôt du côté des [punaises de lit](/punaises-de-lit/montfermeil).' },
    { q: 'Et si le piège reste vide après votre passage ?', a: 'C’est le résultat attendu. Laissez-le en place plusieurs semaines, car des cocons peuvent s’ouvrir tard. S’il se remplit de nouveau, prenez-le en photo et prévenez-nous : la garantie sert à cela.' },
    { q: 'Vos techniciens se déplacent-ils dans les communes proches ?', a: 'Oui, à [Clichy-sous-Bois](/mites/clichy-sous-bois), [Coubron](/mites/coubron), [Gagny](/mites/gagny) et [Chelles](/mites/chelles), puis dans le reste de l’Île-de-France. La page [traitement des mites](/services/mites) présente l’ensemble.' },
    { q: 'Que dois-je vous envoyer pour obtenir un prix ?', a: 'Une vue de l’insecte ou du dégât, une vue de la pièce, votre adresse à Montfermeil. WhatsApp convient, le **07 68 07 72 19** aussi. Le devis est gratuit et vous restez libre de ne pas donner suite.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Montfermeil', 'relief, quartiers, logement, moulins, équipements'),
    UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Montfermeil (93370) : sept outils, sept rôles',
      points: [
        '**La photo** identifie l’espèce avant tout déplacement.',
        '**La lampe** localise les fils de soie, les cocons et les larves.',
        '**Le sac noué** évacue l’aliment ou l’objet perdu.',
        '**L’embout fin** vide les trous, les rainures et les bordures.',
        '**La vapeur et le froid** complètent, selon la matière.',
        '**L’insecticide** se limite aux fentes, loin de la table et du linge.',
        '**Le piège** vérifie ; prix dès 120 € TTC ([détail](/tarifs/mites)), garantie 1 an.',
      ],
    },
    barometre: 'Chaque donnée chiffrée est rattachée à sa source en pied de page. Pour choisir vos propres gestes, nos articles traitent séparément [les réserves de cuisine](/blog/mites-alimentaires-cuisine) et [les lainages](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Deux photos prises sous un bon éclairage remplacent une longue description. Si vous doutez entre les deux espèces, voyez [les différences point par point](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Notice d’emploi du traitement anti-mites : forces et limites de chaque outil',
      intro: 'Aucun instrument ne fait tout. Cette notice dit franchement ce que l’on peut attendre de chacun, pour que vous sachiez pourquoi le technicien passe de l’un à l’autre.',
      items: [
        { t: 'Aspirateur à embout étroit', x: 'Force : il retire l’insecte à tous ses stades. Limite : il n’atteint que ce qui est accessible. À employer en premier, et son sac se jette dehors.' },
        { t: 'Générateur de vapeur sèche', x: 'Force : la chaleur entre dans la fente et dans la trame. Limite : aucune action après refroidissement. Exclu sur les colles fragiles et les étoffes délicates.' },
        { t: 'Froid prolongé', x: 'Force : il traite une fourrure ou une soie sans la mouiller. Limite : le volume et la patience. Sans sac étanche, l’humidité s’en mêle.' },
        { t: 'Insecticide en application ciblée', x: 'Force : il agit là où rien d’autre ne passe. Limite : il exige un professionnel certifié, un placard vidé et des consignes suivies.' },
        { t: 'Piège à phéromones', x: 'Force : il donne une tendance semaine après semaine. Limite : il ne prend que des mâles, d’une seule espèce. On le lit, on ne compte pas sur lui.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier l’ouvrage à notre société plutôt qu’à une panoplie achetée',
      items: [
        { t: 'Le matériel complet', x: 'Aspiration, vapeur, froid, produit, pièges : toutes les méthodes sont à notre portée. Nous n’avons donc pas à vous vendre la seule que nous posséderions.' },
        { t: 'La main qui s’en sert', x: 'Le Certibiocide atteste d’une formation. L’habitude fait le reste : savoir où regarder vaut autant que l’appareil.' },
        { t: 'Le respect du meuble', x: 'Ce qui a été démonté est remonté. Une cuisine équipée ou une armoire ancienne se traite avec soin.' },
        { t: 'Un tarif connu', x: 'Annoncé avant la visite, identique le samedi, le dimanche et le soir.' },
        { t: 'Une venue discrète', x: 'Un véhicule sans inscription peut être demandé lors de la réservation.' },
        { t: 'Un suivi d’un an', x: 'La garantie complète l’outillage : nous revenons si un foyer nous a échappé.' },
      ],
    },
    attente: {
      titre: 'Vos propres outils, en attendant le technicien à Montfermeil',
      faire: [
        'Une **lampe** pour inspecter le dessous des étagères et des tapis.',
        'Des **sacs solides** pour enfermer paquets et lainages atteints.',
        'Un **téléphone** pour garder l’image de chaque trouvaille.',
        'Un **feutre** pour écrire le nom de la pièce sur chaque sac.',
        'Un **bocal** pour mettre à l’abri les denrées restées saines.',
      ],
      eviter: [
        'La **bombe** vidée dans le garde-manger.',
        'Le **balai** qui envoie les larves sous le meuble.',
        'Le **sèche-linge** pour une soie ou une fourrure.',
        'Le **mastic** posé sur des fentes encore habitées.',
        'La **cave** comme lieu d’attente pour un tapis rongé.',
      ],
      note: 'L’inspection ne montre ni soie ni papillon, seulement des trous et de petites peaux à poils ? Lisez [notre fiche sur l’anthrène](/blog/anthrenes-origine-traitement) avant de continuer.',
    },
    tarifsIntro: 'Pour Montfermeil, le prix du traitement reflète le nombre de pièces à ouvrir et les supports à traiter, pas le nombre d’outils employés. Vous l’avez avant la visite.',
    garantie: {
      titre: 'Service après intervention : un an de garantie contre le retour des mites',
      paras: [
        'Un artisan revient quand l’ouvrage bouge. Nous faisons de même. Dans les premières semaines, un papillon tardif est normal : son cocon existait avant le traitement. Laissez l’embout, la lampe et le piège faire leur travail de vérification, sans nouvelle pulvérisation de votre part.',
        'Si des larves se montrent dans une denrée récente, ou si un lainage propre se troue, signalez-le. Jusqu’au **premier anniversaire** de l’intervention, nous venons contrôler et reprendre le traitement si besoin. Seules conditions : garder les aliments secs en récipients fermés et ne pas ranger de laine portée sans l’avoir nettoyée.',
      ],
    },
    pros: {
      titre: 'Mites en milieu professionnel à Montfermeil : l’outillage à l’échelle d’une réserve',
      intro: 'Marché, centre commercial, établissements de santé, associations : la surface change, les principes restent. Nous visitons, nous chiffrons, nous intervenons aux heures creuses et nous laissons un compte rendu.',
      items: [
        { t: 'Boulangers et restaurateurs', x: 'Lampe sous les racks, aspiration des angles de réserve, pièges numérotés. Le règlement (CE) n° 852/2004 demande une maîtrise des nuisibles, le document que nous remettons en témoigne.' },
        { t: 'Commerçants du marché', x: 'Fruits secs, épices, légumes secs : nous examinons les bacs et le local de stockage, puis nous séparons les lots avec vous.' },
        { t: 'Établissements de soins et d’hébergement', x: 'Couvertures, tapis, réserves sèches de l’office : chaque local est traité à part, avec les précautions qu’imposent les personnes accueillies.' },
        { t: 'Associations et salles de spectacle', x: 'Costumes et rideaux de laine se contrôlent pièce par pièce. Le traitement vise la réserve, le soin vise l’étoffe.' },
      ],
    },
    prevention: {
      titre: 'L’entretien après l’élimination des mites : cinq gestes d’artisan',
      items: [
        { t: 'Vérifier les joints', x: 'Un bocal dont le caoutchouc a durci ne ferme plus. Remplacez-le avant d’y verser de la farine.' },
        { t: 'Ranger par famille', x: 'Farines ensemble, fruits secs ensemble, animaux à part. Un paquet atteint se repère plus vite dans un rayon ordonné.' },
        { t: 'Nettoyer avant de suspendre', x: 'La trace de sueur sur un col est un appât. Une laine lavée et sous housse n’attire plus la ponte.' },
        { t: 'Changer l’embout', x: 'Lors du grand ménage, remplacez le suceur large par l’étroit et suivez les plinthes, les taquets, l’envers des tapis.' },
        { t: 'Relever la tête', x: 'Un coup de lampe vers le toit une fois par an : un nid vide s’enlève quand les oiseaux sont partis.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Montfermeil (93370) : la trousse est prête',
      paras: [
        'Des larves sur la table du petit déjeuner, un lot de farine perdu avant un marché, des costumes attaqués à la veille d’un spectacle : dites-nous que c’est une **urgence**. Nous répondons aussi le soir, le samedi, le dimanche et les jours fériés, sans changer de prix.',
        'Au **07 68 07 72 19** ou sur WhatsApp, un **exterminateur** certifié vous guide pour les premiers gestes, annonce son tarif et convient avec vous d’un horaire à Montfermeil.',
      ],
    },
    mairieNote: 'La **mairie** de Montfermeil peut être alertée pour un logement insalubre ou un terrain laissé à l’abandon. Pour des mites dans une cuisine ou une chambre, l’appui viendra de votre **bailleur**, de votre **syndic** ou d’une entreprise certifiée.',
  },
}

export default fiche
