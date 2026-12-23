// Cafards à Trappes (78190) : page refondue le 23/12/2026, écrite pour la ville.
// Faits : geo.api.gouv.fr (78621), Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/trappes.txt).
// Écartés par prudence : pauvreté et quartiers prioritaires, noms d’établissements, chiffres de rénovation non datés.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('78621', 'Trappes')
const INSEE = { label: 'Insee, dossier complet, Trappes (78621) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78621' }
const WIKI_TRAPPES = wiki('Trappes', 'quartiers, cités cheminotes, marchés, rénovation urbaine, étang de Saint-Quentin')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À Trappes, huit logements sur dix sont des appartements, et une cuisine y a vite une autre cuisine pour voisine. Le cafard en profite : il suit le tuyau, pas la porte. Nous remontons la colonne étage par étage, du village de pierre aux résidences récentes, pour traiter l’endroit d’où tout part.',
  societe: {
    titre: 'Société de désinsectisation à Trappes (78190) : raisonner par colonne, pas par porte',
    paras: [
      'Trappes, c’est **34 689 habitants** sur 13,69 km² et **13 610 logements** en 2023, dont **11 175 appartements** (Insee). Dans un immeuble, l’adresse qui compte pour une blatte n’est pas « troisième étage, porte gauche » : c’est la gaine où descendent les évacuations de toutes les cuisines empilées. Un occupant peut nettoyer chaque soir et voir revenir des insectes nés deux étages plus bas.',
      'Notre **société de désinsectisation** travaille donc avec deux plans. Le premier est celui de votre logement : évier, réfrigérateur, chauffe-eau, salle de bains. Le second est celui du bâtiment, reconstitué avec vous, vos voisins et le gardien quand il y en a un. En les superposant, on sait si le traitement d’un seul appartement suffira ou s’il faut proposer au bailleur ou au syndic une intervention plus large.',
      'Depuis notre base de **Saint-Maurice**, nous venons à Trappes par l’A86 et la RN 10, du lundi au dimanche, le soir compris, sans majoration. Si la bête aperçue n’est pas une blatte, voyez nos pages [dératisation à Trappes](/deratisation/trappes), [souris à Trappes](/souris/trappes), [punaises de lit à Trappes](/punaises-de-lit/trappes), [fourmis à Trappes](/fourmis/trappes) ou [acariens à Trappes](/acariens/trappes).',
    ],
  },
  chiffres: [
    { valeur: '82,1 %', texte: 'des logements de Trappes sont des appartements en 2023, contre 77,2 % en 2012. La part des maisons est descendue à 16,3 %. Les questions de gaine et de palier y pèsent donc plus que celles de jardin.', source: INSEE },
    { valeur: '1 026', texte: 'résidences principales d’une seule pièce en 2023 ; elles étaient 540 en 2012. Dans un studio, le lit, l’évier et le réfrigérateur partagent le même air tiède.', source: INSEE },
    { valeur: '3 mm', texte: 'environ pour une blatte germanique qui vient d’éclore : elle passe sous une plinthe ou entre deux joints que vous jugeriez fermés.', source: WIKI_GERMANIQUE },
    { valeur: '30 000', texte: 'descendants et plus en un an, c’est ce que peut donner une femelle dans de bonnes conditions. Un foyer signalé tôt se règle à l’échelle d’un logement.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Un siècle de logements à Trappes, cinq manières d’y pister les cafards',
    intro: 'Village agricole, puis ville de cheminots, puis commune de grands ensembles : Trappes s’est bâtie par vagues, et chacune a laissé ses propres murs. Nous suivons ici l’ordre des constructions, du plus ancien au plus récent.',
    zones: [
      {
        nom: 'Avant le rail : le Village et la rue de l’Abreuvoir',
        texte: 'Autour du clocher de Saint-Georges, des maisons de pierre rappellent l’époque des grandes fermes du plateau. L’Insee ne compte plus que **97 résidences principales** achevées avant 1919 dans toute la commune. Un mur ancien peut être épais et irrégulier : nous regardons s’il existe une cave, comment l’évacuation traverse la pierre et si un ancien conduit a été simplement masqué. Les gros insectes noirs du rez-de-chaussée nous mènent dehors, vers le regard de la cour.',
        photo: photoVille('trappes', 'rue-abreuvoir.jpg', 'La rue de l’Abreuvoir à Trappes, des maisons de pierre meulière à lucarnes le long d’une chaussée pavée', 'La **rue de l’Abreuvoir** : dans un mur de pierre, on cherche l’endroit où le tuyau a été passé après coup.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_l%27Abreuvoir_Trappes_02.jpg'),
      },
      {
        nom: 'Les années 1930 en blanc : la cité des Dents de Scie',
        texte: 'Construites pour les cheminots, ces maisons à toit plat se suivent en décrochés réguliers. Vue de la rue, chacune a l’air autonome ; nous vérifions si c’est aussi le cas à l’intérieur, cloison par cloison. Quand un voisin immédiat a eu le même problème, nous demandons où il se situait : cuisine contre cuisine, ou salle d’eau contre escalier. Dans une maison occupée par un seul foyer, le traitement reste simple si les deux côtés parlent entre eux.',
        photo: photoVille('trappes', 'dents-scie-rue.jpg', 'La cité des Dents de Scie à Trappes, une rangée de maisons blanches à toits plats décalés en escalier le long d’une rue', 'Les **Dents de Scie** : des maisons alignées, dont nous comparons les pièces d’eau avant de poser le premier point de gel.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dents_de_Scie_Trappes_04.jpg'),
      },
      {
        nom: 'Les années 1930 en brique : l’avenue Marceau',
        texte: 'Les habitations à bon marché de l’avenue Marceau appartiennent à la même décennie que les cités cheminotes, avec une tout autre forme : de petits immeubles, des escaliers, des balcons. Une cuisine modernisée plusieurs fois peut conserver derrière ses meubles l’emplacement d’un vieil évier. Nous éclairons ce fond de placard et le pourtour de la chute d’eau, puis nous demandons s’il existe une cave attribuée à l’appartement.',
        photo: photoVille('trappes', 'immeuble-brique.jpg', 'Immeuble de brique rouge à balcons de fer et toit de tuiles, entouré d’une pelouse, avenue Marceau à Trappes', 'L’**avenue Marceau** : dans un immeuble de brique, le fond du placard sous évier raconte les travaux passés.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:N%C2%B031_avenue_Marceau_Trappes.jpg'),
      },
      {
        nom: 'De 1946 à 1990 : les grands ensembles vus de la Revanche',
        texte: 'Plus de la moitié des résidences principales datent de ces années-là : **3 370** achevées de 1946 à 1970, puis **4 398** de 1971 à 1990. Aux Merisiers ou à Jean-Macé, Wikipédia décrit des quartiers résidentiels mêlés de logements sociaux. Dans ces bâtiments, nous raisonnons à la verticale : pièges au-dessus, au-dessous et chez le voisin de palier, puis contrôle de la gaine et du local à déchets avec le gestionnaire.',
        photo: photoVille('trappes', 'revanche.jpg', 'Vue des immeubles de Trappes depuis la colline de la Revanche', 'Les immeubles depuis la **colline de la Revanche** : à cette échelle, une colonie se cherche par cage d’escalier.', 'Colette PARENT', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Revanche_240731859_3135997993343227_1111357549638551526_n.jpg'),
      },
      {
        nom: 'Le quartier des passages : la gare, Jaurès et le marché du dimanche',
        texte: 'Commerces de proximité, trains des lignes N et U, marché forain le dimanche matin : ce centre voit circuler des cartons et des cabas toute la semaine. Le cafard n’arrive pas « par la gare », il arrive dans un emballage posé trop longtemps au sol d’une réserve ou d’une entrée. Pour un commerçant, nous inspectons d’abord le coin de réception ; pour un habitant, le dessous de l’évier où s’entassent les sacs.',
        photo: photoVille('trappes', 'gare.jpg', 'Le bâtiment voyageurs de la gare de Trappes', 'La **gare de Trappes** : autour des commerces, on contrôle l’endroit où les cartons sont posés avant d’être ouverts.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Trappes_Gare.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître le cafard de votre appartement à Trappes, de l’œuf à l’adulte',
    intro: 'Commencez par la question la plus utile : où était-il quand vous l’avez vu ? L’étage, la pièce et la hauteur (sol, plan de travail, plafond) en disent presque plus que la couleur. Les photos servent ensuite à confirmer.',
    items: [
      {
        nom: 'La blatte germanique : la locataire des étages',
        texte: 'Fine, brun clair, **13 à 16 mm** de long, avec **deux bandes foncées** en arrière de la tête. C’est elle que l’on trouve au premier comme au dernier étage, parce qu’elle ne quitte pas l’intérieur des bâtiments. Elle grimpe aux murs, se glisse dans un joint de réfrigérateur et sort quand la cuisine est éteinte ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : en étage, c’est la première suspecte.' },
      },
      {
        nom: 'La blatte orientale : l’habituée du sous-sol',
        texte: 'Presque noire, brillante, elle mesure **18 à 29 mm** et avance lentement. Elle ne vole pas. Cave, local à poubelles, galerie de canalisations : voilà son terrain. Croisée dans un hall ou dans un appartement du rez-de-chaussée, elle invite à descendre voir le sous-sol plutôt qu’à vider vos placards.',
        photo: { ...PH_ORIENTALE, legende: 'Les **blattes orientales** : dans un immeuble, elles se signalent au gestionnaire, qui détient les clés du sous-sol.' },
      },
      {
        nom: 'L’oothèque : la réserve d’œufs',
        texte: 'Un étui rigide de **6 mm** environ, qui renferme une trentaine d’œufs, porté par la femelle germanique au bout de l’abdomen. Elle l’abandonne juste avant l’éclosion, dans une fente. Une bombe insecticide n’atteint guère ce qui est protégé à l’intérieur, d’où ces retours trois ou quatre semaines après un traitement fait à la hâte ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle et son **oothèque** : tant que ces étuis éclosent, la surveillance continue.' },
      },
      {
        nom: 'Les nymphes : la preuve que la famille est installée',
        texte: 'Sombres, sans ailes, à peine plus longues qu’un grain de riz cassé en deux, elles restent près de l’endroit où elles sont nées. Si vous en voyez dans un tiroir à couverts, le refuge est à portée de main. Notez le tiroir et ne le videz pas dans une autre pièce ([cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : elles s’éloignent peu, donc elles indiquent le refuge.' },
      },
    ],
  },
  local: {
    titre: 'Familles, studios, rénovations : ce qui pèse sur les cafards à Trappes',
    paras: [
      'Trappes est une ville de familles : **4 606 ménages** y sont des couples avec enfants, et près d’un habitant sur quatre a moins de quinze ans (24,8 %, Insee 2023). Une cuisine qui sert cinq fois par jour, c’est un sol à balayer cinq fois. Personne n’y arrive, et ce n’est pas un reproche. Nous adaptons donc le plan : appâts là où aucun enfant ne passe la main, et une seule consigne réaliste, débarrasser la table et le plan de travail avant la nuit.',
      'À l’autre bout, les logements d’une pièce ont pris de la place, avec **1 026** résidences principales en 2023. Un studio n’offre pas de recul : l’insecte sorti du réfrigérateur peut atteindre le lit en quelques secondes. La tentation est de pulvériser partout. Il vaut mieux faire l’inverse, déposer très peu de gel au bon endroit, car on dort et on mange dans la même pièce ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).',
      'La ville se transforme aussi. D’après Wikipédia, une convention de rénovation urbaine signée en 2006 a accéléré les chantiers, et des opérations concernent notamment la Cité Nouvelle et le square Albert-Camus. Quand on ouvre une gaine ou que l’on dépose une cuisine, les blattes dérangées cherchent un abri voisin. Avant des travaux dans votre cage d’escalier, demandez si un contrôle des nuisibles est prévu : il est bien plus facile de poser un appât avant que les cloisons ne bougent.',
      'Reste la durée. Les ménages en logement HLM loué vide habitent le leur depuis **14,8 ans** en moyenne (Insee). Une telle ancienneté est précieuse pour nous : ces habitants savent quand la fuite du deuxième a été réparée, quel voisin est parti et depuis quand l’odeur de la gaine a changé. Un quart d’heure de conversation nous évite parfois d’ouvrir trois trappes au hasard.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Trappes (78190) : quatre étages à franchir dans l’ordre',
    etapes: [
      { t: 'Premier étage : le tri par photo', x: 'Une image de l’insecte, une autre de l’endroit, et trois réponses : quel étage, combien de pièces, qui est propriétaire. Le devis est gratuit ; pour un T1 ou un T2, le traitement débute à **120 € TTC**. Les autres configurations sont chiffrées sur devis ([grille des tarifs cafards](/tarifs/cafards)).' },
      { t: 'Deuxième étage : la carte du logement', x: 'Sur place, le technicien numérote les points d’eau et de chaleur, puis les inspecte à la lampe. Il pose des pièges collants contre le mur de la gaine et contre le mur du voisin. Leur position, plus que leur nombre, révèle de quel côté vient la colonie.' },
      { t: 'Troisième étage : l’élimination', x: 'Le **gel appât** passe en premier, en gouttes discrètes dans les charnières, les rainures et les socles. Un **insecticide professionnel** vient en renfort si la colonie occupe plusieurs pièces, appliqué par un titulaire du **Certibiocide**. La **vapeur sèche** nettoie les joints et les recoins sensibles.' },
      { t: 'Dernier étage : fermer et confirmer', x: 'On rebouche le tour des tuyaux, on resserre une trappe, on remet de l’eau dans un siphon oublié. Le devis précise les contrôles prévus. Vous recevez une attestation, utile auprès du bailleur, et une **garantie d’un an** sur les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Trappes (78190) : cinq situations types, du studio au stand de marché',
    cas: [
      { t: 'Situation type : trois paliers, un seul foyer', x: 'Des blattes au deuxième, au troisième et au quatrième, toujours côté cuisine. Les pièges du troisième se remplissent plus vite que les autres : la colonie est là, derrière un chauffe-eau. On traite les trois logements, mais on insiste sur celui du milieu, puis on ferme les traversées de plancher.' },
      { t: 'Situation type : le studio pris juste après un départ', x: 'Le nouvel occupant pose ses cartons et découvre des étuis bruns dans un placard. Le bailleur est prévenu le jour où ils sont trouvés, photos à l’appui. Le traitement se fait avant l’installation complète, pendant que les meubles sont encore au milieu de la pièce.' },
      { t: 'Situation type : la cuisine où un nourrisson passe la journée', x: 'La famille refuse toute pulvérisation, et nous l’entendons. Vapeur sèche sur les joints et le dos du four, gel enfoncé dans les charnières hautes, pièges sous les appareils. Le résultat demande un peu plus de patience, avec un relevé des captures à chaque passage prévu.' },
      { t: 'Situation type : le commerçant qui vend au marché', x: 'Sa marchandise voyage, ses caisses reviennent. Une blatte aperçue dans le garage fait craindre pour le stock. Nous contrôlons les caisses vides, le véhicule est laissé de côté car ce n’est pas notre métier, et le local de rangement est traité au gel avec des pièges de surveillance.' },
      { t: 'Situation type : le hall et ses gros insectes sombres', x: 'Trois signalements en une semaine au rez-de-chaussée, aucun dans les étages. Cela ressemble à des **blattes orientales** montées du sous-sol. Le gestionnaire ouvre les caves, nous traitons le pied des murs et les évacuations, puis nous indiquons les grilles ou les regards à réparer.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, copropriétaire ou accédant à Trappes : à qui revient la facture des cafards ?',
    paras: [
      'À Trappes, **8 321 résidences principales** sont occupées par des locataires, dont **6 084** en logement HLM loué vide (Insee, 2023). Pour eux, un texte sert de point d’appui : l’article 6 de la loi du 6 juillet 1989 demande au bailleur, public ou privé, de remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Le premier geste est un signalement écrit et daté, avec deux ou trois photos et l’étage concerné.',
      'Si l’échange tourne en rond, l’**ADIL** des Yvelines explique gratuitement vos droits, et un **conciliateur de justice** peut aider les deux parties à se rapprocher, sans décider pour elles. Continuez à payer votre loyer pendant ce temps et conservez chaque courrier. Une amicale de locataires qui regroupe plusieurs signalements d’une même cage d’escalier rend la demande plus claire qu’une plainte isolée.',
      'Les **4 372 propriétaires occupants** décident seuls pour leur logement, mais pas pour la gaine ni pour les caves. En copropriété, ces espaces relèvent du **syndic**, à qui l’on demande d’inscrire un traitement des parties communes. Service-public.fr classe la désinsectisation de ces parties communes parmi les charges récupérables sur le locataire. Notre compte rendu distingue ce qui a été vu chez vous et ce qui vient de l’immeuble ([nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les cafards à Trappes ?', a: 'Le premier prix est de **120 € TTC**, pour un T1 ou un T2. À partir de trois pièces, ou pour une maison, un commerce et des parties communes, nous établissons un devis gratuit d’après vos photos. Il indique la méthode, les pièces concernées et les contrôles prévus.' },
    { q: 'Mon immeuble des Merisiers a des cafards à plusieurs étages : par quoi commencer ?', a: 'Par une liste. Notez les étages touchés, le côté de l’immeuble et la pièce, puis transmettez-la au gestionnaire en une seule fois. Si les cuisines concernées sont superposées, la gaine est la piste principale et un traitement groupé se justifie. Nous pouvons commencer par votre logement sans attendre les autres.' },
    { q: 'J’habite une maison des Dents de Scie : faut-il traiter toute la rangée ?', a: 'Non, pas d’emblée. Nous posons des pièges chez vous, contre les murs tournés vers les voisins. S’ils ne prennent rien, le foyer est interne et votre maison suffit. Si un côté capture davantage, nous proposons au voisin concerné une visite, et à lui seulement.' },
    { q: 'Je fais mes courses au marché des Merisiers : puis-je rapporter des blattes ?', a: 'C’est possible avec n’importe quel emballage, quel que soit le magasin ou le marché, mais une salade ne pose pas de problème. Le point à surveiller est le carton gardé chez vous. Transférez les légumes dans un bac, repliez le carton et descendez-le sans attendre le week-end.' },
    { q: 'L’étang de Saint-Quentin attire-t-il les cafards vers les logements ?', a: 'Non, les blattes de cuisine ne viennent pas des étangs : la germanique vit dans les bâtiments chauffés. Autour de l’eau, vous croiserez d’autres insectes, parfois bruns, parfois attirés par la lumière de votre fenêtre. Envoyez-nous une photo avant d’acheter un produit.' },
    { q: 'Les travaux de la RN 10 peuvent-ils faire sortir des cafards ?', a: 'Rien ne permet de l’affirmer. Un chantier peut déranger des insectes logés dans un réseau, mais ceux qui vivent derrière votre réfrigérateur n’ont aucun lien avec lui. Si de grosses blattes noires apparaissent au rez-de-chaussée, faites vérifier les siphons et les regards de votre immeuble.' },
    { q: 'J’habite une maison à la Boissière : la méthode est-elle différente ?', a: 'Oui sur un point : il n’y a pas de voisin au-dessus. Nous cherchons plus bas, dans le garage, la buanderie, le vide sous l’escalier et les regards extérieurs. Pour la cuisine elle-même, le gel appât fonctionne de la même manière que dans un appartement.' },
    { q: 'Mon logement doit être rénové bientôt : est-ce utile de traiter maintenant ?', a: 'Oui, c’est même le bon moment. Des ouvriers qui déposent une cuisine infestée font partir les insectes vers les pièces voisines et chez les autres occupants. Un traitement posé avant le début du chantier réduit la colonie ; le rebouchage des passages se fait ensuite, cloisons ouvertes.' },
    { q: 'Le gardien m’a dit que l’immeuble était traité, mais j’en vois encore : est-ce normal ?', a: 'Oui, pendant quelques semaines. Le gel demande **sept jours ou plus** avant un recul net, et les derniers étuis d’œufs continuent d’éclore. Demandez la date du passage et ce qui a été fait. Si votre logement n’a pas été ouvert ce jour-là, signalez-le : il peut servir de refuge.' },
    { q: 'Peut-on traiter mon appartement si la voisine refuse d’ouvrir ?', a: 'Oui. Nous traitons vos pièces, nous fermons les passages de votre côté et nous laissons des pièges contre le mur commun. Le résultat est plus fragile qu’avec les deux logements, et nous vous le disons franchement. Le bailleur ou le syndic peut ensuite relancer la voisine avec notre attestation.' },
    { q: 'Que faire des cafards dans un four ou un micro-ondes ?', a: 'Débranchez l’appareil et laissez-le à sa place. N’y vaporisez rien, puisque des aliments y passent. Nous traitons autour, dans le meuble et derrière la prise, avec du gel ou de la vapeur. Une fois les captures retombées à zéro, un nettoyage complet suffit à le remettre en service.' },
    { q: 'Faut-il jeter la nourriture si l’on a des blattes dans les placards ?', a: 'Jetez ce qui était ouvert ou grignoté, et gardez ce qui est resté dans un bocal ou une boîte étanche. Une conserve se rince avant ouverture. Rangez le reste dans des contenants fermés : l’appât sera ainsi la nourriture la plus facile à trouver dans la cuisine.' },
    { q: 'Les cafards transmettent-ils l’asthme à mes enfants ?', a: 'Non, l’asthme ne se transmet pas par un insecte. En revanche, les blattes laissent des allergènes qui peuvent aggraver celui d’un enfant déjà sensible. Traitez, puis aspirez soigneusement derrière les appareils. Pour les symptômes, seul un médecin peut vous répondre.' },
    { q: 'La lumière allumée toute la nuit les empêche-t-elle de sortir ?', a: 'Non. Elles sortiront moins au milieu de la pièce, mais elles se nourriront sous les meubles et derrière la plinthe. Vous aurez surtout perdu un indice, celui de les voir filer vers leur cachette. Éteignez, attendez, puis rallumez : ce petit test nous aide davantage.' },
    { q: 'Quelle différence entre votre gel et celui du supermarché ?', a: 'La formule n’est pas tout : c’est surtout la quantité et l’emplacement. Une grosse goutte au milieu d’une étagère sèche sans être touchée. Le technicien en dépose des dizaines de minuscules au bord des refuges ([pourquoi un gel ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Dois-je vider toute ma cuisine avant votre venue ?', a: 'Non. Libérez le meuble sous l’évier et l’accès au réfrigérateur, cela suffit pour commencer. Laissez les autres placards en l’état : des objets déplacés d’une pièce à l’autre peuvent emporter des insectes. Si un meuble doit être vidé, nous vous le dirons devant lui.' },
    { q: 'Venez-vous à Trappes le samedi ou en urgence le soir ?', a: 'Oui, tous les jours, et le tarif reste identique. En cas d’**urgence**, appelez le **07 68 07 72 19** : dites l’étage, la pièce et s’il y a un bébé ou un commerce en jeu. L’heure de passage dépend de la tournée, nous vous l’annonçons au téléphone.' },
    { q: 'Mes meubles risquent-ils d’emmener les cafards dans mon prochain logement ?', a: 'Oui, si l’on ne vérifie rien. Regardez le dos du réfrigérateur, le dessous des tiroirs et l’intérieur des petits appareils. Choisissez des cartons neufs et fermez-les au fur et à mesure. Un traitement fait trois ou quatre semaines avant le départ vaut mieux qu’un traitement de part et d’autre.' },
    { q: 'Quelles communes autour de Trappes couvrez-vous pour les cafards ?', a: 'À l’est, votre voisine directe [Montigny-le-Bretonneux](/cafards/montigny-le-bretonneux). Un peu plus loin, nous avons aussi une page pour [Versailles](/cafards/versailles). Nous nous déplaçons également à Élancourt, à Plaisir ou à Bois-d’Arcy ; la page [cafards dans les Yvelines](/cafards/yvelines) réunit nos villes du département.' },
    { q: 'Comment obtenir une réponse rapide si je n’ai pas de photo ?', a: 'Décrivez la scène au **07 68 07 72 19** : couleur, taille par rapport à une pièce de monnaie, vitesse, étage. Collez un piège ou un morceau de ruban adhésif retourné près de l’évier pour la nuit. Le lendemain, vous aurez très probablement une image à nous envoyer sur WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_TRAPPES,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Trappes (78190) : l’essentiel avant d’appeler votre bailleur ou nous',
      points: [
        '**Budget** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour tout le reste ([tarifs](/tarifs/cafards)).',
        '**En étage** : pensez blatte germanique, cuisine et gaine.',
        '**Au rez-de-chaussée ou en cave** : pensez blatte orientale, évacuations et sous-sol.',
        '**Locataire** : écrivez au bailleur avec la date, l’étage et les photos, puis gardez une copie.',
        '**Plusieurs logements touchés** : un traitement coordonné vaut mieux que trois traitements décalés.',
        '**Délai d’effet** : au moins une semaine pour le gel, un mois pour juger.',
        '**Preuve et suite** : attestation remise, garantie d’un an, contact 7j/7 en cas d’urgence.',
      ],
    },
    barometre: 'Les données de l’Insee citées sur cette page portent sur les logements et les ménages de Trappes. Aucune ne compte les cafards, et une ville d’appartements n’est pas pour autant une ville infestée. Pour la biologie de l’insecte, nous nous appuyons sur l’université de Californie et sur Wikipédia, dont les liens sont donnés plus bas.',
    interventionNote: 'Un peu plus bas, des photos prises lors de nos interventions en Île-de-France montrent ce que l’on découvre derrière un appareil ou une plinthe. Notre page [traitement des cafards et des blattes](/services/cafards-blattes) détaille le déroulement général, tous logements confondus.',
    methodes: {
      titre: 'Cinq moyens d’action contre les cafards à Trappes, et ce que chacun ne sait pas faire',
      intro: 'Une méthode se juge aussi à ses limites. Voici les nôtres, écrites noir sur blanc, pour que vous sachiez pourquoi nous en associons deux ou trois.',
      items: [
        { t: 'Le gel appât : efficace, mais pas instantané', x: 'Les insectes le mangent, regagnent leur cachette et y meurent. Selon l’université de Californie, il fait mieux que les pulvérisations. Sa limite : il faut patienter plusieurs jours, et une cuisine pleine de miettes lui fait concurrence.' },
        { t: 'L’insecticide professionnel : puissant, mais à doser', x: 'Il s’applique en ligne étroite dans les fissures, quand la colonie a débordé de la cuisine. Sa limite : mal employé, il éloigne les blattes de l’appât. C’est pourquoi un technicien **Certibiocide** décide où il ira et où il n’ira pas.' },
        { t: 'La vapeur sèche : précise, mais locale', x: 'Elle tue insectes et œufs au contact, sur un joint, une charnière ou un dos de cuisinière, sans dépôt de produit. Sa limite est la portée de la buse : elle ne descend pas dans une gaine sur trois étages.' },
        { t: 'Le colmatage : durable, mais pas curatif', x: 'Mastic, mousse, plaque de propreté autour d’un tuyau : la route entre deux logements est coupée. Sa limite : bouché trop tôt, le passage enferme les insectes de votre côté. Il vient donc en dernier.' },
        { t: 'Le fumigène : spectaculaire, mais contre-productif', x: 'La fumée atteint mal les fissures et pousse les survivants vers la gaine, donc vers les voisins. Dans un immeuble, c’est le meilleur moyen d’agrandir le problème ([ce que fait un fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Ce que les habitants de Trappes peuvent attendre de notre société de désinsectisation',
      items: [
        { t: 'Une lecture de l’immeuble', x: 'Nous cherchons la colonne touchée avant de parler de produit, et nous vous montrons les pièges qui le prouvent.' },
        { t: 'Des mots simples pour le bailleur', x: 'L’attestation cite l’espèce, la date, les pièces et les passages repérés. Pas de jargon, pas d’accusation.' },
        { t: 'Une solution avec des enfants', x: 'Bébé, crèche à domicile, animal : le choix entre gel, vapeur et pulvérisation part de ceux qui vivent là.' },
        { t: 'Une venue après le travail', x: 'Le soir et le week-end sont facturés comme un mardi matin, pour ne pas vous faire perdre une journée.' },
        { t: 'Un professionnel identifiable', x: 'Le certificat **Certibiocide** du technicien est consultable sur demande, et le devis porte nos coordonnées.' },
        { t: 'Une réponse honnête', x: 'Si votre logement est sain et que le foyer est ailleurs, nous ne traitons pas vos pièces pour la forme.' },
      ],
    },
    attente: {
      titre: 'En attendant le traitement de votre appartement à Trappes : cinq coups de main, cinq pièges à éviter',
      faire: [
        'Demander au voisin du **dessus et du dessous** s’il en a vu, sans dramatiser.',
        'Débarrasser la **table et l’évier** avant d’aller dormir.',
        'Descendre les **cartons** vides et les sacs en papier.',
        'Essuyer l’eau sous l’**égouttoir** et réparer le robinet qui goutte.',
        'Glisser un **piège collant** daté contre le mur de la gaine.',
      ],
      eviter: [
        'Verser de la **javel** dans la gaine technique.',
        'Allumer un **fumigène** le vendredi soir en partant.',
        'Descendre un **réfrigérateur** habité dans les parties communes.',
        'Coller du **ruban** sur toutes les fentes : le technicien ne pourra plus les lire.',
        'Attendre la **réunion annuelle** des copropriétaires pour en parler.',
      ],
      note: 'Pour comprendre comment une colonie passe d’un appartement à l’autre, lisez [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'Un studio récent, un quatre-pièces familial et une cage d’escalier entière ne réclament ni le même temps ni les mêmes contrôles. Seul le premier entre dans le prix de départ, comme les T2. Pour les autres, le devis gratuit précise la méthode de traitement, et rien ne démarre sans votre accord.',
    garantie: {
      titre: 'Un an de garantie sur les pièces traitées à Trappes : comment nous la faisons vivre',
      paras: [
        'Si un cafard reparaît, nous voulons savoir **où** et **quand** avant de savoir combien. Une petite nymphe dans la troisième semaine ne raconte pas la même histoire qu’un adulte au neuvième mois. Dans le premier cas, le gel termine son travail. Dans le second, une nouvelle arrivée est probable, et nous venons vérifier par quel côté.',
        'Pendant ces **douze mois**, une photo suffit pour rouvrir le dossier. Nous contrôlons les pièces couvertes et reprenons le traitement si nécessaire. La garantie ne s’étend pas au logement voisin, que nous n’avons pas visité ; c’est la raison pour laquelle nous encourageons, dans un immeuble, des dates de passage communes.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, bureaux et foyers de Trappes : le cafard n’attend pas l’inspection',
      intro: 'La commune possède **2 hôtels**, soit 117 chambres (Insee), ainsi que des commerces de quartier, des bureaux et une zone industrielle partagée avec Élancourt. Pour toute activité alimentaire, le règlement européen 852/2004 demande des procédures contre les nuisibles. Autant qu’elles soient écrites avant la première blatte.',
      items: [
        { t: 'Épiceries, boulangeries, restaurants', x: 'Zone de réception, chambre froide, plonge : un plan numéroté, des pièges relevés et un document à présenter lors d’un contrôle ([plan de lutte pour un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Hôtels', x: 'Visite de la salle des petits déjeuners, de la lingerie et de quelques chambres témoins, à l’heure où les clients sont sortis.' },
        { t: 'Bureaux et locaux d’activité', x: 'Distributeur de boissons, cafetière, tiroirs à goûter : trois endroits qui passent sous le radar du ménage.' },
        { t: 'Foyers et Ehpad', x: 'Repérage pièce par pièce avec l’équipe, appâts hors d’atteinte et vapeur près des résidents fragiles. Les consignes sont remises par écrit.' },
      ],
    },
    prevention: {
      titre: 'Trappes sans cafards : cinq réflexes à partager dans la cage d’escalier',
      items: [
        { t: 'Signaler dès le premier', x: 'Un message au gestionnaire dès la première blatte coûte une minute. Trois mois de silence peuvent coûter une colonne entière.' },
        { t: 'Rendre la gaine étanche', x: 'Après une réparation de plomberie, demandez que le trou autour du tuyau soit rebouché, même s’il est caché.' },
        { t: 'Sortir les déchets à la bonne heure', x: 'Le sac du soir ne passe pas la nuit ouvert dans la cuisine. S’il doit attendre, nouez-le.' },
        { t: 'Contrôler l’appareil donné', x: 'Micro-ondes d’un proche, réfrigérateur d’occasion : secouez, éclairez la grille, regardez sous le socle avant de le monter.' },
        { t: 'Garder la salle de bains sèche', x: 'Une serpillière qui sèche, un joint refait, une aération dégagée : moins d’eau disponible, moins de raisons de rester ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Trappes (78190) : trois cas où il faut appeler sans attendre',
      paras: [
        'Des blattes visibles en pleine journée, un nourrisson ou une personne fragile dans la pièce touchée, une vente alimentaire prévue le lendemain : ces trois situations sont une **urgence**. Fermez les aliments, éloignez le berceau du mur de la cuisine et renoncez à la bombe, qui ferait partir les insectes chez vos voisins.',
        'Notre numéro est le **07 68 07 72 19**, tous les jours. Au bout du fil, nous fixons le premier geste utile, puis l’heure de passage. L’**exterminateur** arrive avec le gel, la vapeur et le pulvérisateur, et commence le traitement par la pièce qui vous empêche de vivre ou d’ouvrir.',
      ],
    },
    mairieNote: 'L’hôtel de ville de Trappes n’envoie pas d’équipe dans les logements privés pour des cafards. Le bon ordre est : bailleur ou **syndic** d’abord, par écrit ; puis, si l’immeuble entier présente un problème d’hygiène laissé sans réponse, les services municipaux, avec la copie de vos courriers.',
  },
}

export default fiche
