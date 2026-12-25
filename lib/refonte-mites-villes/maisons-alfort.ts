// Mites à Maisons-Alfort (25/12/2026). Angle : la ville coupée en deux par l’ancienne RN19 ; à l’est le garage et les croquettes, à l’ouest l’appartement.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/maisons-alfort.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94046', 'Maisons-Alfort')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le sac de croquettes au garage, la cuisine à l’étage, et des papillons entre les deux : c’est une histoire de mites typique d’un pavillon de Maisons-Alfort. Dans les immeubles de l’ouest, l’énigme se joue plutôt au fond d’un placard. Nous résolvons les deux, photo d’abord, traitement ensuite.',
  societe: {
    titre: 'Mites à Maisons-Alfort (94700) : une société de désinsectisation pour les pavillons comme pour les tours',
    paras: [
      'Maisons-Alfort compte **56 799 habitants** sur **5,35 km²** (Insee), et l’ancienne route nationale 19 la partage en deux. À l’est, des rues pavillonnaires jusqu’à la **Marne**. À l’ouest, le centre, les grands ensembles, l’École vétérinaire et la voie ferrée. Une mite se moque de la carte, mais pas du logement : elle n’a ni les mêmes réserves ni les mêmes cachettes d’un côté et de l’autre.',
      'Dans un pavillon, on stocke. Graines, granulés, sacs de dix kilos, vieux tapis, manteaux qui attendent au sous-sol. Dans un appartement, on serre : tout est dans la cuisine ou dans une seule penderie. Voilà pourquoi notre **société de désinsectisation** vous demande votre type d’habitation avant votre adresse. La **mite alimentaire** et la **mite des vêtements** existent partout, le point de départ change.',
      'Il suffit de traverser la Marne pour venir de notre base de **Saint-Maurice**. Nos techniciens, porteurs du **Certibiocide**, travaillent tous les jours de la semaine, y compris en soirée, sans rien ajouter à la note. Si vous trouvez des larves poilues dans un tapis plutôt que des fils de soie, consultez [anthrènes à Maisons-Alfort](/anthrenes/maisons-alfort).',
    ],
  },
  chiffres: [
    { valeur: '56 799', texte: 'habitants à Maisons-Alfort, répartis entre rues de pavillons et grands ensembles : deux terrains très différents pour chercher une mite.', source: GEO },
    { valeur: '−18 °C, 4 jours', texte: 'le séjour au congélateur conseillé pour un petit sac de graines suspect. Un sac de dix kilos, lui, n’y entre pas.', source: UKY_612 },
    { valeur: '2 à 14 jours', texte: 'le délai d’éclosion des œufs de mite alimentaire : entre l’achat et les premières larves, une quinzaine peut suffire.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'la longueur maximale approximative d’une larve de mite des vêtements, blanc crème, cachée dans son étui de soie.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'De Charentonneau au Vert-de-Maisons : le parcours des mites à Maisons-Alfort',
    intro: 'Charentonneau, les Planètes, les Juilliottes, Hector-Berlioz, Liberté-Vert-de-Maisons, le centre, Alfort : nous les abordons ici par la question que nous posons en premier au téléphone.',
    zones: [
      {
        nom: 'Charentonneau : « Qu’y a-t-il dans le garage ? »',
        texte: 'Quartier résidentiel, d’anciens domaines lotis, des maisons avec dépendance. Le garage reçoit ce que la cuisine ne peut pas contenir, et surtout la nourriture des **animaux**. L’université du Kentucky place les **croquettes** et les **graines pour oiseaux** en bonne position dans le régime de la mite alimentaire. Un sac ouvert et replié contre le mur fournit à la fois le couvert, l’obscurité et le calme. Les papillons, eux, montent vers la lumière de la cuisine.',
        photo: photoVille('maisons-alfort', 'pavillons-avenue-gambetta.jpg', 'Des pavillons accolés à toits de tuiles, avenue Gambetta', '**Avenue Gambetta** : derrière une porte de garage, un sac de croquettes entamé peut approvisionner toutes les mites de la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_48_Avenue_Gambetta_-_Maisons-Alfort_(FR94)_-_2021-02-25_-_1.jpg'),
      },
      {
        nom: 'Les Planètes et la Marne : « Où dorment les affaires d’été et d’hiver ? »',
        texte: 'Face à l’**île de Charentonneau**, on range au sous-sol le plaid des soirées fraîches, la tente, les gilets de laine, les coussins de jardin. Une saison plus tard, on remonte le tout sans regarder. Un sous-sol où rien ne bouge convient à la **mite des vêtements**, dont le développement peut s’étirer jusqu’à deux ans. Nous vidons le coin textile, nous trions, et nous traitons les murs et les étagères avant de remettre quoi que ce soit.',
        photo: photoVille('maisons-alfort', 'moulin-brule-ile-charentonneau.jpg', 'Le parc du Moulin Brûlé, sur l’île de Charentonneau', 'L’**île de Charentonneau** : dans les maisons des bords de Marne, le plaid en laine oublié au sous-sol est un classique des mites.', 'thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons-Alfort_France_Le_parc_du_Moulin_Br%C3%BBl%C3%A9_sur_l%27Ile_de_Charentonneau.jpg'),
      },
      {
        nom: 'Les Juilliottes et Hector-Berlioz : « Avez-vous démonté les plinthes de cuisine ? »',
        texte: 'Aux **Juilliottes**, logements, bureaux et petit centre commercial ont été bâtis dans les années 1970. Cuisines intégrées, caissons alignés, quelques centimètres de vide sous les meubles : les miettes y tombent, les larves aussi. Quand un occupant a tout nettoyé et que des mites volent encore, le dessous des meubles bas est notre premier réflexe. Une lampe, un tournevis, et l’on sait.',
        photo: photoVille('maisons-alfort', 'square-dufourmantelle.jpg', 'Des résidences de brique rouge de part et d’autre d’une allée, square Maurice-Dufourmantelle', 'Des **résidences de brique** à Maisons-Alfort : dans une cuisine intégrée, les larves de mites se logent sous les meubles bas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Maurice_Dufourmantelle_-_Maisons-Alfort_(FR94)_-_2021-03-22_-_1.jpg'),
      },
      {
        nom: 'Le centre et Alfort : « Qui travaille en dessous ? »',
        texte: 'Commerces, restaurants, immeubles anciens autour de la mairie et de l’**École vétérinaire**. La cour intérieure relie tout ce petit monde : réserve d’un côté, fenêtres de cuisine de l’autre. La question n’est pas de désigner un coupable, mais de savoir si un stock de farine, d’épices ou de légumes secs se trouve à portée d’ailes. Nous visitons aux heures creuses, commerce compris s’il est d’accord.',
        photo: photoVille('maisons-alfort', 'hotel-de-ville.jpg', 'L’hôtel de ville de Maisons-Alfort et sa façade Louis XIII', 'L’**hôtel de ville** : dans les rues du centre, une réserve de commerce et une cuisine familiale donnent parfois sur la même cour.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Maisons-Alfort_(FR94)_-_2021-03-05_-_2.jpg'),
      },
      {
        nom: 'Liberté-Vert-de-Maisons : « Depuis quand êtes-vous là ? »',
        texte: 'Ce quartier d’anciens maraîchers, loti après la Première Guerre mondiale, longe la voie ferrée du **RER D**. Maisons de famille et immeubles y cohabitent. L’ancienneté d’occupation nous aide : trente ans dans les mêmes murs, et nous pensons au tapis hérité, à la malle, au nid sous la gouttière ; trois mois, et nous pensons aux placards du prédécesseur.',
        photo: photoVille('maisons-alfort', 'parc-liberte-allee.jpg', 'Le chemin de bois du parc Liberté, avec des tours à l’arrière-plan', 'Le **parc Liberté** : maisons et tours se côtoient, et l’ancienneté du foyer de mites n’est pas la même des deux côtés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Libert%C3%A9_-_Maisons-Alfort_(FR94)_-_2021-02-25_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite vole chez vous à Maisons-Alfort ? Quatre clichés à comparer',
    intro: 'Une astuce : suivez l’odeur du garde-manger ou celle de l’armoire. Une mite née dans les graines ne s’installera pas dans vos pulls, et inversement. Ces quatre images règlent la question en une minute.',
    items: [
      {
        nom: 'Celle du garage et de la cuisine',
        texte: 'Un papillon étroit, ailes repliées en toit, **moitié claire, moitié rousse**. La pyrale des fruits secs pond dans ce qui se croque ou se moud : granulés, noix, flocons, semoule. Ses jeunes sortent de l’œuf au bout de quelques jours. Si vous la croisez dans la buanderie ou l’entrée du garage, commencez les recherches là, pas dans l’épicerie du placard.',
        photo: { ...PH_PYRALE, legende: 'La mite de la **cuisine et du garage** : la moitié rousse de l’aile est le détail à vérifier.' },
      },
      {
        nom: 'La même, au fond du sac de graines',
        texte: 'Retournez le sac dans une bassine. Des papillons morts, un feutrage collant au fond, des chenilles **pâles ou rosées** d’un bon centimètre : le contenu est perdu. Ne le versez pas au jardin pour les moineaux, ni au compost. L’ensemble part en sac étanche, et l’emplacement se traite, car les larves les plus âgées l’ont peut-être déjà quitté.',
        photo: { ...PH_PLODIA, legende: 'Un **adulte mort** au fond d’un sac : le signe que plusieurs générations ont pu s’y succéder.' },
      },
      {
        nom: 'Celle du sous-sol et de l’armoire',
        texte: 'Petite, d’un jaune doré uniforme. La **mite des vêtements** préfère courir que voler et se glisse sous la première couture venue. Elle ne mange pas, elle pond : quelques dizaines d’œufs sur un lainage au repos. Une lampe braquée sur une pile de couvertures la fait détaler, c’est un bon test.',
        photo: { ...PH_TINEOLA, legende: 'La mite du **sous-sol et de l’armoire** : uniformément dorée, elle détale dès que l’on soulève une couverture.' },
      },
      {
        nom: 'Ce qu’elle laisse dans la laine',
        texte: 'La couverture du chien, le tapis de l’entrée, le bonnet de feutre : regardez l’envers. Des plages dégarnies, des **étuis de soie** grands comme un grain de riz, des grains minuscules de la même teinte que le lainage sont la preuve d’une activité larvaire. Un chien qui gratte son tapis use les fibres, mais il ne tisse pas de soie.',
        photo: { ...PH_DEGATS, legende: 'Une **laine dégarnie** par les larves : les grains foncés sont leurs crottes, pas de la terre.' },
      },
    ],
  },
  local: {
    titre: 'Mites et animaux, mites et stockage : ce qui entretient l’infestation à Maisons-Alfort',
    paras: [
      'Un chat, deux perruches, un chien : la nourriture des bêtes s’achète en gros et se conserve longtemps. C’est l’aliment auquel personne ne pense en vidant la cuisine. Il reste près de la gamelle, sur le balcon, au garage, et la **mite alimentaire** y trouve des céréales et la paix. Un sac de croquettes se ferme donc dans un bac rigide, et on le termine avant d’en entamer un autre.',
      'Le panier de l’animal intéresse l’autre espèce. Poils, laine, plumes, un plaid jamais lavé : la **mite des vêtements** y pond, puis ses larves gagnent le tapis d’à côté. Un lavage chaud de temps en temps, un coup d’aspirateur dans l’osier, et l’endroit perd son intérêt. Un vieux couffin rangé au sous-sol après la mort d’un compagnon mérite la même attention qu’une armoire.',
      'Le **stockage** fait le reste. Une maison offre plus de recoins qu’un appartement : mezzanine de garage, soupente, placard sous l’escalier. Chaque recoin est un endroit où l’on ne va pas, et un endroit où l’on ne va pas est un endroit où une larve finit son cycle. Notre visite sert aussi à cela, dresser avec vous la liste des lieux oubliés.',
      'En immeuble, la difficulté s’inverse : tout est concentré, donc l’infestation avance vite. Au chaud près d’un four, le cycle de la mite alimentaire peut tomber à **25 jours** (université du Kentucky). Un mois de vacances peut ainsi suffire à transformer un paquet douteux en cuisine envahie. Mieux vaut un contrôle des denrées avant le départ qu’une surprise au retour.',
    ],
  },
  intervention: {
    titre: 'Se débarrasser des mites à Maisons-Alfort (94700) : notre méthode, maison ou appartement',
    etapes: [
      { t: 'Un diagnostic à distance', x: 'Trois images suffisent : l’insecte, l’endroit où il vole, le lieu où vous stockez. Notre retour contient l’espèce probable et le tarif, **dès 120 € TTC** pour une pièce. Pavillon entier, garage aménagé ou local commercial : devis gratuit, d’après la page [tarifs du traitement des mites](/tarifs/mites).' },
      { t: 'Une fouille guidée par vos habitudes', x: 'Où mange le chien ? Qui descend au sous-sol ? Quel placard ne s’ouvre plus ? Vos réponses tracent l’itinéraire. Nous contrôlons ensuite denrées, contenants, envers des tapis, plinthes, soupentes et rebords de plafond.' },
      { t: 'Un traitement pièce par pièce', x: 'Le garage se vide et s’aspire, la cuisine passe à la **vapeur sèche** caisson après caisson, les couvertures suivent la voie de la lessive chaude ou du **froid**. Là où des larves ont disparu dans la maçonnerie ou derrière un meuble fixe, le technicien applique un **insecticide** localisé. Gamelles, denrées, habits et couchages en sont tenus éloignés.' },
      { t: 'Un bilan après quelques semaines', x: 'Les **pièges à phéromones** parlent pour nous. Peu ou pas de prises : le cycle est rompu. Des prises régulières : nous reprenons la recherche, sous **garantie d’un an**. Une attestation vous est remise sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Maisons-Alfort (94700) : cinq enquêtes possibles',
    cas: [
      { t: 'Les graines des perruches', x: 'Un salon, une cage, un seau de millet sans couvercle. Dans cette situation type, la famille a vidé la cuisine trois fois sans toucher au seau. Il part à la poubelle, la zone de la cage est aspirée, l’oiseau change de pièce pendant l’intervention, et les placards ne demandent qu’un traitement léger.' },
      { t: 'La penderie sous l’escalier', x: 'Pas de fenêtre, pas de lumière, quinze manteaux serrés. Tout ce qu’aime la mite des vêtements dans deux mètres carrés. Nous sortons les pièces une à une, nous séparons laine et synthétique, puis la vapeur passe sur les parois, la barre et le sol.' },
      { t: 'Des larves au plafond d’une cuisine des Juilliottes', x: 'Imaginons quatre chenilles un matin, six le lendemain. Elles quittent un aliment pour tisser leur cocon en hauteur. On remonte la piste vers le bas : un paquet de lentilles, une boîte de cacao mal vissée. Le paquet retiré, les angles et les joints sont traités.' },
      { t: 'Le tapis de grand-mère au sous-sol', x: 'Roulé debout contre un mur, il s’effrite au premier tour. Certaines pièces se sauvent, d’autres non : nous vous le disons avant d’engager des frais. Le sous-sol est ensuite traité, faute de quoi le prochain tapis subirait le même sort.' },
      { t: 'La réserve d’un fournil ou d’un restaurant du centre', x: 'Une larve dans un bac de farine, et tout le lot est en question. Avec le responsable, nous séparons sain et douteux, puis le rayonnage vide est aspiré et traité. Le document remis trouve sa place dans le classeur d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Facture du traitement des mites à Maisons-Alfort : propriétaire, locataire ou copropriété ?',
    paras: [
      'Dans un **pavillon occupé par son propriétaire**, la réponse est vite trouvée : c’est lui. Dans un pavillon loué, tout dépend de la date d’apparition. Des mites venues avec un sac de croquettes entamé pendant le bail relèvent de l’occupant.',
      'Des mites déjà présentes le jour de la remise des clés relèvent du **bailleur**. La loi du 6 juillet 1989, dans son article 6, exclut qu’un logement soit loué avec une infestation d’espèces nuisibles ou de parasites. Vérifiez donc le garage, le sous-sol et le dessous des meubles de cuisine pendant l’état des lieux, pas seulement les murs et la peinture.',
      'Dans les résidences, les caves et les locaux partagés sont gérés par le **syndic** ou le bailleur social. Leur désinsectisation compte parmi les charges que l’on peut répercuter sur les occupants. Pour savoir comment écrire et à qui, voyez [qui paie contre les nuisibles, en bail ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie). Joignez notre attestation à votre lettre, elle situe et date les constats.',
    ],
  },
  faq: [
    { q: 'Mes croquettes sont au garage, dans un pavillon de Charentonneau : peuvent-elles infester la cuisine ?', a: 'Oui, c’est même une piste prioritaire. Le papillon formé dans le sac cherche la lumière et passe la porte de communication. Ouvrez le sac au-dessus d’une bâche, cherchez des fils ou des amas, et transférez le reste sain dans un bac à couvercle verrouillable.' },
    { q: 'Mon chien a mangé des croquettes avec des larves : dois-je m’inquiéter ?', a: 'La mite alimentaire n’est pas connue pour transmettre de maladie. Une nourriture souillée se jette malgré tout. Si votre animal présente un trouble digestif, c’est à un vétérinaire de se prononcer, pas à nous. Pensez à lui indiquer depuis quand le sac était ouvert.' },
    { q: 'Traitez-vous un sous-sol de pavillon près de la Marne, même encombré ?', a: 'Oui. Nous commençons par le coin textile et le coin alimentaire, puis nous dégageons les murs. Un sous-sol entier se chiffre sur devis. Si l’encombrement est extrême, une équipe spécialisée peut intervenir auparavant : voir [nettoyage Diogène à Maisons-Alfort](/nettoyage-diogene/maisons-alfort).' },
    { q: 'Je vis aux Juilliottes : les mites passent-elles sous les meubles de cuisine ?', a: 'Les larves de mite alimentaire, oui. Elles tombent ou descendent dans l’espace situé derrière la plinthe amovible, y trouvent des miettes et y tissent. Cette plinthe se déclipse sans outil sur certains modèles. Regardez, photographiez, mais n’y vaporisez rien.' },
    { q: 'La proximité de la voie ferrée ou du RER D attire-t-elle les mites ?', a: 'Non, ces insectes ne suivent pas les rails. Leur présence s’explique par une denrée, un lainage ou un nid d’oiseau. Une vibration ou un courant d’air les gênerait plutôt. Concentrez-vous sur l’intérieur du logement et sur ses annexes.' },
    { q: 'Peut-on grouper le traitement de deux maisons mitoyennes à Maisons-Alfort ?', a: 'Oui, et c’est logique si les combles communiquent ou si les deux familles partagent un cellier. Chaque foyer reçoit son devis et son attestation. Une visite commune évite que l’une des maisons ne réinfeste l’autre quelques semaines plus tard.' },
    { q: 'Un commerce du centre peut-il vous recevoir avant l’ouverture ?', a: 'Oui, tôt le matin, en soirée ou le jour de fermeture, sans majoration. Nous avons besoin d’un accès à la réserve et de la liste des produits secs. Les pièges posés sont discrets et ne se voient pas depuis la salle.' },
    { q: 'Où ranger les graines du poulailler ou de la mangeoire ?', a: 'Dans un bidon à joint, hors de la maison, et en petite quantité. Un sac qui dure une saison laisse le temps à plusieurs générations de mites alimentaires de se succéder. Balayez aussi sous la mangeoire suspendue près d’une fenêtre.' },
    { q: 'À partir de quel prix intervenez-vous contre les mites à Maisons-Alfort ?', a: 'De **120 € TTC**, pour une cuisine, une penderie ou un cellier. Au-delà d’une pièce, le devis tient compte de la surface, de l’espèce et des objets à préserver. Il est gratuit et établi avant tout déplacement.' },
    { q: 'La couverture de mon chat est trouée : mites ou griffes ?', a: 'Retournez-la sous une lampe. Des griffes tirent les fils et font des boucles ; les larves de mite coupent la fibre et laissent des grains et de la soie. En cas de doute, une photo rapprochée nous suffit. Un lavage chaud est utile dans les deux cas.' },
    { q: 'Combien de temps des larves survivent-elles dans un placard vidé ?', a: 'Cela varie. Une larve de mite alimentaire déjà nourrie n’a plus besoin de manger : elle se transforme sur place, puis le papillon sort. Le cycle complet s’étend de 30 à 300 jours selon les conditions, d’où l’intérêt d’aspirer et de traiter le placard au lieu d’attendre.' },
    { q: 'Les vêtements en coton des enfants risquent-ils d’être mangés ?', a: 'Très peu : les larves digèrent la laine, la soie, la plume, la fourrure, pas une fibre végétale propre. Un mélange laine et coton, en revanche, les intéresse. Rangez à part bonnets, moufles et doudous garnis de laine.' },
    { q: 'Comment préparer un pavillon avant votre venue ?', a: 'Laissez les indices en place, ouvrez les accès au garage et aux soupentes, et regroupez les sacs de nourriture animale. Inutile de vider les armoires : les faire bouger disperserait les larves. Nous vous disons quoi sortir une fois l’espèce confirmée.' },
    { q: 'Un pull troué peut-il être porté après nettoyage ?', a: 'Oui. Lavé à chaud, nettoyé à sec ou passé au sèche-linge selon son étiquette, il ne présente plus d’œufs ni de larves vivantes. Reprisez-le ensuite. Ne le remettez en place que lorsque la penderie a elle aussi reçu son traitement.' },
    { q: 'Le congélateur détruit-il les mites aussi bien que le professionnel ?', a: 'Il assainit un objet, pas un logement. Pour un textile, il faut au moins deux semaines entre −18 et −20 °C, sous sac étanche ; pour un petit sac de graines, quatre jours à −18 °C. Les larves du mur, du tapis ou du garage ne passeront pas au congélateur.' },
    { q: 'Que penser des boules antimites retrouvées dans la maison de mes parents ?', a: 'N’y touchez pas à mains nues et ne les réutilisez pas. Celles au paradichlorobenzène sont écartées des usages biocides dans l’Union européenne depuis 2008. Demandez à votre déchetterie comment les déposer, puis aérez le meuble avant d’y remettre du linge.' },
    { q: 'Une mite dans la salle de bains, est-ce possible ?', a: 'Oui, par simple passage, ou parce qu’un panier à linge y garde un lainage humide de sueur. Si le petit insecte est gris, argenté et sans ailes, ou s’il vole au-dessus des siphons, ce n’en est pas une. La page [identifier un nuisible](/identifier-nuisible) aide à trancher.' },
    { q: 'Que risque-t-on à attendre le printemps pour traiter ?', a: 'De multiplier les foyers. La mite alimentaire se reproduit tout l’hiver dans un intérieur chauffé, et l’autre poursuit son repas dans l’armoire. Plus on patiente, plus la zone à inspecter s’élargit, et avec elle le temps d’intervention.' },
    { q: 'Vous déplacez-vous dans les villes qui entourent Maisons-Alfort ?', a: 'Oui, dans les six : [Alfortville](/mites/alfortville), [Créteil](/mites/creteil), [Saint-Maur-des-Fossés](/mites/saint-maur-des-fosses), [Joinville-le-Pont](/mites/joinville-le-pont), [Saint-Maurice](/mites/saint-maurice) et [Charenton-le-Pont](/mites/charenton-le-pont). Tout notre [service contre les mites](/services/mites) y est proposé dans les mêmes conditions.' },
    { q: 'Comment vous joindre un samedi soir ?', a: 'Par le même numéro qu’en semaine, le **07 68 07 72 19**. Laissez un message WhatsApp avec vos photos si vous êtes en famille : nous répondons par écrit, avec l’espèce, le tarif et un choix d’horaires.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Maisons-Alfort', 'quartiers, ancienne RN19, Juilliottes, communes voisines'),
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
      titre: 'Élimination des mites à Maisons-Alfort (94700) : le résumé en 7 points',
      points: [
        '**À l’est**, vérifiez d’abord le garage, le sous-sol et la nourriture des animaux.',
        '**À l’ouest**, vérifiez les meubles bas, la penderie et la cave d’immeuble.',
        '**Deux mites, deux menus** : graines et farines pour l’une, laine et plumes pour l’autre.',
        '**Coût** : dès 120 € TTC pour une pièce, devis gratuit pour un pavillon ([détail des tarifs](/tarifs/mites)).',
        '**Moyens** : tri, aspiration, vapeur sèche, froid, insecticide localisé, pièges témoins.',
        '**Animaux** : gamelles, cages et paniers sont protégés, puis contrôlés.',
        '**Urgence** : tous les jours, soirs inclus, au tarif habituel, avec un an de garantie.',
      ],
    },
    barometre: 'Congélation, éclosion, longueur des larves : les données utiles sont sourcées une à une au bas de cette page. Si vos trous vous semblent anciens, le dossier [mites des vêtements : origine, traitement, prévention](/blog/mites-vetements-origine-traitement-prevention) explique comment les dater.',
    interventionNote: 'Des insectes dans les graines, mais aucun papillon ? Charançons et autres petits coléoptères vivent aussi dans les denrées. L’outil [identifier un nuisible](/identifier-nuisible) les met côte à côte avec la mite.',
    methodes: {
      titre: 'Garage, cuisine, penderie : quel traitement contre les mites pour quel endroit ?',
      intro: 'Une dalle de béton, un caisson en bois aggloméré et un plaid n’appellent pas le même outil. Nous combinons les techniques lieu par lieu, sans en vendre une plutôt qu’une autre.',
      items: [
        { t: 'Au garage : vider et aspirer', x: 'On retire les sacs, puis on aspire au lieu de balayer. Fissures de dalle, rails de porte et étagères métalliques gardent des cocons que le balai ne fait que déplacer.' },
        { t: 'Dans la cuisine : la vapeur sèche', x: 'Elle entre dans les perçages et sous les chants des caissons sans laisser de résidu près des assiettes. Les appareils sont débranchés et tirés pour traiter le mur derrière.' },
        { t: 'Dans la penderie : le froid ou la chaleur', x: 'Le lainage robuste supporte lavage chaud ou séchoir. Le fragile part au froid, longtemps et sous plastique hermétique. L’étiquette décide du traitement, pas la hâte.' },
        { t: 'Dans les fissures : l’insecticide', x: 'Un trait de produit au bon endroit vaut mieux qu’un nuage dans la pièce. Il est posé par un professionnel certifié, animaux et enfants à l’écart jusqu’au délai indiqué.' },
        { t: 'Aux points stratégiques : le piège', x: 'Un au garage, un en cuisine. En comparant les deux plaquettes, on sait d’où viennent les mâles. C’est un instrument de mesure, il ne remplace pas le reste.' },
      ],
    },
    pourquoi: {
      titre: 'Confier vos mites à notre équipe à Maisons-Alfort : six arguments',
      items: [
        { t: 'Nous pensons au chien', x: 'Et au chat, et à l’oiseau : leur nourriture et leur couchage font partie de l’inspection, pas d’une option.' },
        { t: 'Nous connaissons les deux moitiés de la ville', x: 'Un pavillon des Planètes et un appartement des Juilliottes ne reçoivent ni la même visite ni le même traitement.' },
        { t: 'Nous n’avons que la Marne à traverser', x: 'Notre base est sur la rive d’en face, ce qui simplifie un rendez-vous de fin de journée.' },
        { t: 'Nous disons ce qui est perdu', x: 'Un tapis trop rongé, un sac contaminé : mieux vaut l’entendre avant qu’après la facture.' },
        { t: 'Nous fixons le montant avant de sonner', x: 'Une pièce dès 120 € TTC, un devis pour une maison, et aucune surprise liée à l’heure.' },
        { t: 'Nous assurons la suite', x: 'Un an de garantie et une attestation pour votre bailleur, votre syndic ou l’inspection d’un commerce.' },
      ],
    },
    attente: {
      titre: 'Quoi faire dès ce soir contre les mites, à Maisons-Alfort',
      faire: [
        'Soulever le **sac de croquettes** et regarder dessous.',
        'Transporter les graines suspectes **dehors**, en double sac.',
        'Fermer la porte entre le **garage** et la cuisine.',
        'Poser un **drap clair** au sol avant de sortir les lainages.',
        'Écrire la liste des **recoins** jamais ouverts cette année.',
      ],
      eviter: [
        'Verser des graines infestées dans la **mangeoire**.',
        'Traiter vous-même près d’une **cage** ou d’un aquarium.',
        'Déplacer un vieux tapis vers le **salon** pour mieux voir.',
        'Compter sur un **chat** pour chasser les papillons.',
        'Reboucher les fissures avant l’**aspiration** des cocons.',
      ],
      note: 'Poils d’animaux, larve velue, mues sous le canapé : l’anthrène aime les mêmes endroits que la mite. Faites la différence avec [notre article sur l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Un cellier isolé coûte moins qu’un pavillon avec garage et sous-sol. Pour vos mites à Maisons-Alfort, le devis détaille chaque zone, afin que vous sachiez ce que vous payez et pourquoi.',
    garantie: {
      titre: 'Traitement garanti un an : ce que cela veut dire pour vos mites à Maisons-Alfort',
      paras: [
        'Des papillons tardifs peuvent apparaître après notre départ, issus de cocons déjà formés. Comptez-les au lieu de tout recommencer. Une seule question importe : leur nombre diminue-t-il d’une semaine à l’autre ?',
        'Si la réponse est non, la garantie s’applique. Nous rouvrons l’enquête, nous revoyons les recoins restés hors de portée et nous traitons encore si besoin, sur les zones prévues au devis. Elle repose sur votre concours : bacs fermés pour les animaux, denrées en bocaux, textiles propres avant l’hivernage.',
      ],
    },
    pros: {
      titre: 'Entreprises et commerces de Maisons-Alfort : protéger un stock des mites',
      intro: 'Un sac de farine, des manteaux sur un portant ou un rayon d’aliments pour animaux ont la même faiblesse : ils attendent. Voici comment nous travaillons avec les professionnels, sur devis.',
      items: [
        { t: 'Animaleries et élevages', x: 'Granulés et graines se contrôlent palette par palette, puis le traitement porte sur les rayonnages vidés. Les animaux sont éloignés de la zone et le calendrier est fixé avec vous.' },
        { t: 'Fournils, pizzerias, restaurants', x: 'La poussière de farine nourrit des larves derrière les pétrins. Nettoyage des arrières, traitement des fissures, pièges relevés : de quoi répondre aux exigences du règlement (CE) n° 852/2004.' },
        { t: 'Écoles et cantines', x: 'Traitement pendant les congés ou le mercredi, denrées retirées au préalable, et un compte rendu pour le gestionnaire.' },
        { t: 'Friperies et ateliers', x: 'Chaque arrivage de seconde main se met en quarantaine. Nous traitons la réserve et nous montrons à votre équipe comment inspecter une couture.' },
      ],
    },
    prevention: {
      titre: 'Après nous : cinq habitudes qui tiennent les mites à distance d’un foyer maisonnais',
      items: [
        { t: 'Un bac pour les croquettes', x: 'Rigide, à joint, lavé entre deux sacs. Les miettes du fond suffiraient à nourrir la ponte suivante.' },
        { t: 'Des achats à votre rythme', x: 'Le grand format n’est une affaire que s’il se termine vite. Sinon, il nourrit des locataires imprévus.' },
        { t: 'Un sous-sol sans laine', x: 'Couvertures et tapis remontent dans une pièce de vie, lavés puis enfermés. Au sous-sol, on laisse les outils.' },
        { t: 'Un couchage animal lavable', x: 'Housse amovible, lavage chaud, aspiration des poils tout autour : la mite des vêtements perd son point d’appui.' },
        { t: 'Un contrôle avant les vacances', x: 'Dix minutes dans les placards la veille du départ, et un sac fermé pour tout ce qui est entamé.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Maisons-Alfort (94700) : quand il ne faut plus attendre',
      paras: [
        'Des chenilles qui tombent du plafond pendant le repas, une fourrure ou un costume loué attaqué, un contrôle d’hygiène annoncé : appelez en précisant **urgence**. Week-ends et fériés sont ouverts, sans tarif spécial.',
        'Au bout du **07 68 07 72 19**, un **exterminateur** vous pose quatre questions, vous fait isoler la bonne chose et organise le traitement depuis Saint-Maurice, juste de l’autre côté du pont.',
      ],
    },
    mairieNote: 'Une mite dans un pavillon ou un appartement n’est pas du ressort de la **mairie de Maisons-Alfort**. Tournez-vous vers le **propriétaire**, le **syndic** ou le bailleur social selon l’origine. Pour un logement insalubre ou très encombré du voisinage, le service municipal d’hygiène peut en revanche être alerté.',
  },
}

export default fiche
