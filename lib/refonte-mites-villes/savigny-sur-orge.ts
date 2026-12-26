// Mites à Savigny-sur-Orge (25/12/2026). Angle : le vrai et l’imité. La ville eut en 1855 une manufacture de fleurs artificielles : les mites ne vivent que du vrai (épi, laine, plume), et bien des indices sont des imitations.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/savigny-sur-orge.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('91589', 'Savigny-sur-Orge')
const INSEE = { label: 'Insee, dossier complet, Savigny-sur-Orge (91589) : logements et ménages en 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91589' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'En 1855, Savigny-sur-Orge vit s’ouvrir une manufacture de fleurs artificielles. La mite de cuisine ne tire rien d’une fausse fleur, alors qu’un bouquet d’épis séchés la nourrit des mois. Elle réclame de l’authentique : vraie semoule, vraie laine, vraies plumes. Distinguer le vrai de l’imité, chez vous, conduit tout droit à la source.',
  societe: {
    titre: 'Société de désinsectisation à Savigny-sur-Orge (91600) : les vraies mites, les fausses pistes',
    paras: [
      'Un petit papillon beige entré par la fenêtre un soir de juin n’annonce pas forcément une infestation. Un pull accroché à une poignée de porte n’a pas été mangé. À l’opposé, deux fils de soie dans un sachet de noisettes valent un aveu. Notre **société de désinsectisation** commence par ce contrôle d’authenticité : l’insecte est-il une mite, laquelle, et l’indice est-il vraiment le sien ? Le reste du travail en découle.',
      'La commune compte **37 601 habitants** pour **6,97 km²** (Insee) et fait jeu égal entre deux façons d’habiter : **50 %** de maisons, **48,9 %** d’appartements. Des villas de meulière sur les coteaux, un plateau pavillonnaire, un grand ensemble dans la boucle de l’Yvette. Un tiers des résidences principales ont cinq pièces ou davantage : de la place pour vivre, et pour oublier un édredon de plumes dans la dernière.',
      'Partis de Saint-Maurice par l’A86 puis l’A6, nos techniciens **Certibiocide** interviennent sept jours sur sept, soirée comprise. Ils ne vendent pas un traitement anti-mites à quelqu’un qui n’en a pas : de minuscules insectes sauteurs renvoient à la page [puces à Savigny-sur-Orge](/puces/savigny-sur-orge), un sachet déchiqueté par de petites dents à celle des [souris à Savigny-sur-Orge](/souris/savigny-sur-orge).',
    ],
  },
  chiffres: [
    { valeur: '50 %', texte: 'des 17 656 logements de Savigny-sur-Orge sont des maisons : avec elles viennent les combles, les garages et les réserves que l’on perd de vue.', source: INSEE },
    { valeur: '51,4 %', texte: 'des ménages occupent leur logement depuis dix ans ou plus. Le temps d’accumuler de vraies laines, et de ne plus savoir où.', source: INSEE },
    { valeur: '25 jours', texte: 'au plus court pour un cycle complet de mite alimentaire. Un doute que l’on laisse traîner un mois peut devenir une certitude.', source: UKY_612 },
    { valeur: '28 °C', texte: 'environ, la température où les larves de la mite des vêtements se développent le mieux : un placard contre un conduit de chaleur mérite un contrôle.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Savigny-sur-Orge : le vrai foyer dans cinq quartiers',
    intro: 'Chaque secteur a son suspect idéal, celui que l’on accuse d’instinct, et sa source plus discrète. Nous vérifions les deux, car un traitement posé au mauvais endroit rassure sans rien régler.',
    zones: [
      {
        nom: 'Les coteaux et la gare du RER C',
        texte: 'L’arrivée du chemin de fer a fait lotir ces pentes à la fin du XIXe siècle. Villas à pignons, tourelles, murs de meulière : le suspect idéal est le vieux grenier. Il est parfois innocent. Si les papillons ont l’aile bicolore, la **cuisine** est en cause et la charpente n’y est pour rien. Si les tricots se trouent, en revanche, montons : un nid vide ou un tapis roulé sous les tuiles ferait une source tout à fait authentique.',
        photo: photoVille('savigny-sur-orge', 'villa-tourelle.jpg', 'Une villa de meulière et brique à pignons découpés et tourelle d’angle à Savigny-sur-Orge', 'Une **villa de meulière** : son grenier n’est à fouiller que si les mites s’attaquent à la laine.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_101.jpg'),
      },
      {
        nom: 'Le centre et sa halle',
        texte: 'Le marché se tient trois fois par semaine sous la **halle**. Suspect idéal : l’étal où vous achetez vos amandes. Un produit peut en effet être contaminé avant l’achat, qu’il vienne d’un marché ou d’une grande surface, en vrac ou sous plastique. Mais la vraie source, dans une cuisine, est plutôt le paquet qui attend depuis des mois derrière les autres. Comparez les dates : le plus ancien passe le premier à l’examen.',
        photo: photoVille('savigny-sur-orge', 'marche-couvert.jpg', 'Le marché couvert de Savigny-sur-Orge et sa charpente métallique verte', 'Le **marché couvert** : fruits secs et céréales se transvasent en bocal dès le retour, d’où qu’ils viennent.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_109.jpg'),
      },
      {
        nom: 'Le Plateau et Cherchefeuilles',
        texte: 'Pavillons d’avant-guerre et d’après, jardin devant, garage au côté. Suspect idéal : le jardin, puisque tout insecte est censé en venir. Or les mites qui posent problème sont celles qui **vivent dedans**. Regardez le bac à croquettes, la mangeoire en attente, le vieux manteau qui sert au bricolage. Ce dernier, jamais lavé et rarement porté, réunit tout ce qu’une larve recherche : de la laine, de la sueur et la paix.',
        photo: photoVille('savigny-sur-orge', 'meuliere-1939.jpg', 'Le pignon d’une maison de meulière de Savigny-sur-Orge daté de 1939', 'Une **maison de 1939** : garage et cellier peuvent abriter la vraie source des mites, le jardin bien plus rarement.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_071.jpg'),
      },
      {
        nom: 'Grand-Vaux, dans la boucle de l’Yvette',
        texte: 'Barres et tours élevées de **1960 à 1966**. Suspect idéal : le voisin du dessous. Une mite alimentaire peut effectivement changer de cuisine, mais des **larves** chez vous prouvent une source chez vous. Leur absence, après un examen complet, innocente vos placards et permet d’alerter le bailleur avec des arguments. Cette vérification évite deux erreurs : traiter pour rien, ou attendre que l’autre agisse.',
        photo: photoVille('savigny-sur-orge', 'grand-vaux.jpg', 'Immeubles et tour du quartier de Grand-Vaux à Savigny-sur-Orge', '**Grand-Vaux** : des larves dans vos paquets désignent votre cuisine, des papillons seuls laissent la question ouverte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Paul_Gauguin_-_Savigny-sur-Orge_(FR91)_-_2024-04-17_-_2.jpg'),
      },
      {
        nom: 'Les bords de l’Orge et les Prés-Saint-Martin',
        texte: 'La voie verte suit la rivière entre les prairies. Suspect idéal : l’humidité. Elle n’a pourtant jamais nourri une larve de mite. Sous-sols et caves de ce secteur bas méritent une visite pour ce qu’ils contiennent, pas pour leur fraîcheur. Une couverture de pique-nique en laine, un sac de couchage garni de **plumes**, un reste de graines : rentrés sans nettoyage après l’été, ils tiennent la table jusqu’au printemps.',
        photo: photoVille('savigny-sur-orge', 'voie-verte.jpg', 'La voie verte de l’Orge à Savigny-sur-Orge, chemin en courbe entre les prairies', 'La **voie verte de l’Orge** : une couverture de laine se nettoie après les sorties, avant de rejoindre un placard ou une cave.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_de_l%27Orge_%C3%A0_Savigny._Tramway_T_12_en_arri%C3%A8re-plan.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Savigny-sur-Orge : reconnaître l’original en quatre photos',
    intro: 'Tout ce qui est petit, clair et ailé n’est pas une mite. Voici les signes qui ne trompent pas, et la confusion à éviter pour chacun.',
    items: [
      {
        nom: 'La mite alimentaire, certifiée par son aile',
        texte: 'Un papillon entièrement gris n’est pas elle. L’original porte une base **claire** et une extrémité **cuivrée**, séparées net. Il annonce des larves dans une denrée : farine, noix, chocolat, tisane, croquettes. La femelle en prépare la relève avec **100 à 300 œufs**, éclos en deux semaines au plus.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : sans ces deux teintes sur l’aile, il s’agit d’un autre papillon.' },
      },
      {
        nom: 'L’exemplaire défraîchi',
        texte: 'Un spécimen sec, gris et poussiéreux passe facilement pour une mite des vêtements. Regardez la **pointe de l’aile** : si elle reste plus sombre que le haut, vous tenez encore l’espèce de la cuisine. L’erreur coûte cher, car elle envoie toute la famille vider la mauvaise armoire.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : même ternie, l’aile garde sa moitié sombre.' },
      },
      {
        nom: 'La mite des vêtements, toute d’or',
        texte: 'Un insecte qui se cogne à la lampe n’est probablement pas elle : la vraie **craint la lumière**. Elle mesure de 7 à 10 mm, brille d’un doré égal et disparaît entre deux cintres. Bouche inutile, appétit nul. Ses larves, nées de **40 à 50 œufs**, se chargent des dégâts.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dorée d’un bout à l’autre, et toujours en fuite vers l’ombre.' },
      },
      {
        nom: 'Le vrai trou de mite',
        texte: 'Une usure de coude est lisse, un accroc est droit, un trou de mite est **irrégulier**, avec autour des fibres amincies, un peu de soie et des crottes de la couleur du lainage. L’imitation la plus réussie est celle de l’**anthrène** : mêmes trous, mais des mues velues et pas de soie.',
        photo: { ...PH_DEGATS, legende: 'Un **authentique dégât de mites** sur laine : bords irréguliers et petites crottes dans le tissage.' },
      },
    ],
  },
  local: {
    titre: 'Ce que les mites prennent pour vrai dans une maison savinienne',
    paras: [
      'Commençons par le bouquet. Des fleurs en tissu synthétique ou en plastique ne leur offrent aucun repas. Des **épis de blé, des graines, des fleurs séchées** pour de bon, si. Une couronne accrochée au-dessus du buffet peut ainsi faire vivre des mites alimentaires dans un salon où personne ne mange. Nuance à connaître : une fleur de **soie** véritable, elle, intéresserait plutôt l’autre espèce. Lisez l’étiquette de vos décorations avant de les innocenter.',
      'Passons à la laine. Un tapis acrylique, un plaid polaire, un oreiller garni de fibre creuse ne nourrissent pas les larves. Leurs équivalents d’origine, pure laine, cachemire, duvet, les nourrissent très bien. Dans une maison, les deux se mélangent sans que l’on y pense. Un même canapé peut porter un plaid synthétique qui ne craint rien et un coussin de plumes qui craint tout. Trier par **étiquette** plutôt que par armoire réduit la surveillance à quelques pièces : voilà ce qu’il faut laver, enfermer et contrôler.',
      'Vient le garde-manger. Ici, les imitations sont du côté de la fermeture. Une pince à linge, un élastique, un sachet replié donnent l’impression que le paquet est clos ; il ne l’est pas. Un bocal dont le joint manque non plus. La seule vraie fermeture est celle qui ne laisse **aucun jour**. Vérifiez vos boîtes comme vous vérifieriez une fenêtre, en passant le doigt sur le pourtour.',
      'Reste le temps. À Savigny-sur-Orge, la moitié des ménages n’ont pas déménagé depuis dix ans au moins (Insee). Rien n’oblige donc à rouvrir la malle du fond. Une absence de papillon passe alors pour une absence de mites, alors que le cycle de l’espèce des vêtements peut durer d’un mois à **deux ans**. Le vrai silence se vérifie : on ouvre, on déplie, on regarde sous le col. Et si la malle est saine, on la referme avec une housse étanche à l’intérieur, pour que le constat reste valable l’année suivante.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Savigny-sur-Orge (91600) : de l’expertise au certificat',
    etapes: [
      { t: 'L’expertise', x: 'Vos images d’abord : insecte, larve, étoffe ou sachet. Nous écartons les sosies, donnons un nom et un prix. Celui-ci commence à **120 € TTC** pour une cuisine ou une penderie et fait l’objet d’un devis au-delà ([tarifs des mites](/tarifs/mites)).' },
      { t: 'La recherche de l’original', x: 'Sur place, nous remontons du signe à la matière. Quelle denrée, quel lainage, quel nid ? La source est vérifiée avant tout **traitement** : larves vivantes, soie fraîche, aliment aggloméré. Un papillon seul ne suffit pas à désigner un meuble.' },
      { t: 'L’intervention', x: 'Ce qui est contaminé part en sac, les fentes sont **aspirées**, les supports qui l’acceptent passent à la **vapeur sèche**, les matières nobles au **froid**. Dans les interstices que rien n’atteint, un **insecticide professionnel**. Vos repas, vos habits et vos lits restent hors de portée du produit.' },
      { t: 'Le certificat', x: 'Vous recevez une attestation si elle vous est utile, et des **pièges à phéromones** de contrôle. Ils ne prennent que des mâles, mais ne mentent pas sur la présence de l’espèce. La **garantie** court un an, avec une nouvelle visite si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Savigny-sur-Orge (91600) : cinq affaires types, vraies ou fausses',
    cas: [
      { t: 'Vraie source, faux coupable', x: 'Situation type : le sac de riz est accusé et jeté, les papillons restent. Le riz était sain. Une boîte de lait en poudre, gardée derrière les conserves, abritait les larves. Nous examinons chaque produit sec avant d’en condamner un, puis traitons les fentes du meuble.' },
      { t: 'La fausse alerte', x: 'Imaginons trois petits papillons gris au plafond d’une véranda, un soir d’été. Aucun ne porte la teinte cuivrée, aucune denrée n’est tissée. Ce sont des visiteurs du jardin. Nous le disons sur photo, et il n’y a rien à traiter.' },
      { t: 'Le manteau de bricolage', x: 'Supposons un caban pendu au garage, enfilé deux fois par an. Il héberge des larves, et les chaussons de feutre rangés dessous aussi. On sépare, on lave à chaud ou on jette, puis le mur, l’étagère et le sol du garage sont traités. Les armoires de l’étage sont contrôlées par précaution.' },
      { t: 'La couronne de la porte', x: 'Une décoration d’épis suspendue dans l’entrée, des larves qui montent au plafond du couloir : ce scénario surprend, car la cuisine est loin. L’objet est retiré, l’angle aspiré, puis un traitement ciblé ferme les fentes du plafond. Un bouquet de remplacement peut être artificiel, pour une fois l’imitation est préférable.' },
      { t: 'Le fonds d’une boutique de seconde main', x: 'Un commerce imaginaire reçoit des vestes de laine et des sacs de cuir. Une pièce sur dix contient des larves, laquelle ? Nous proposons une mise à l’écart des arrivages, un passage au froid pour les articles douteux et un traitement du local en dehors des heures d’ouverture.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Savigny-sur-Orge : les bons et les mauvais arguments pour savoir qui paie',
    paras: [
      '**« Je suis locataire, donc le propriétaire paie. »** Faux en général. Si les mites vivent dans vos provisions ou vos vêtements, le traitement vous revient. La règle vaut aussi pour les **62,4 %** de ménages saviniens propriétaires (Insee), qui n’ont personne à qui transmettre la facture.',
      '**« Elles étaient là avant moi. »** Vrai argument, à condition de le prouver. L’article 6 de la loi du 6 juillet 1989 oblige à louer un logement exempt de nuisibles et de parasites, et service-public.fr inscrit ce point dans la définition du logement décent. Une photo de cocons dans un placard vide, prise à l’entrée dans les lieux, a plus de poids qu’un long courrier.',
      '**« Cela vient de l’immeuble. »** Possible, si la source est dans un local ou un comble commun. Le **syndic** fait alors intervenir une entreprise, et la désinsectisation des parties communes figure parmi les charges récupérables. Les autres arguments, bons et moins bons, sont examinés dans notre article [nuisibles : qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte la désinsectisation des mites à Savigny-sur-Orge ?', a: 'Le tarif débute à **120 € TTC** pour une pièce. Une maison où cuisine, garage et combles sont touchés demande un devis, gratuit, préparé d’après vos photos. Nos [prix contre les mites](/tarifs/mites) sont publiés.' },
    { q: 'Comment être sûr que mon papillon est une mite ?', a: 'Trois questions suffisent. A-t-il deux couleurs sur l’aile ? Est-il doré et fuyant ? Avez-vous trouvé de la soie dans un aliment ou sur un lainage ? Trois « non » plaident pour un simple visiteur. Un « oui » mérite une photo, que nous regardons sur WhatsApp.' },
    { q: 'Mes fleurs séchées peuvent-elles nourrir des mites ?', a: 'Oui. L’université du Kentucky cite les décorations en épis ou en fleurs séchées parmi les sources possibles de mites alimentaires. Secouez la composition au-dessus d’un papier : grains rongés, fils ou larves la condamnent. Les fleurs en plastique ne risquent rien.' },
    { q: 'J’habite une villa de meulière sur les coteaux : par où commencer ?', a: 'Par l’espèce. Mite de cuisine : placards, cellier, garage. Mite des vêtements : penderies, tapis, puis combles. Une grande maison se fouille vite quand on sait ce que l’on cherche, et très mal quand on l’ignore.' },
    { q: 'À Grand-Vaux, comment prouver que les mites viennent d’ailleurs ?', a: 'Ouvrez toutes vos denrées, croquettes comprises, et notez l’absence de larves et de soie. Montrez ce constat au bailleur avec des photos des papillons. Le technicien peut le confirmer par une attestation, puis contrôler les cuisines proches si le gestionnaire le demande.' },
    { q: 'Les fruits secs achetés sous la halle sont-ils à risque ?', a: 'Ni plus ni moins que d’autres. Un produit sec peut être contaminé avant l’achat, où qu’il soit vendu. Mettez-le en bocal en rentrant : si une larve s’y trouve, elle y reste, vous la voyez, et le reste du placard est épargné.' },
    { q: 'Mon garage du Plateau sent le renfermé : cela attire-t-il les mites ?', a: 'L’odeur n’y est pour rien. Un vêtement de laine taché de sueur ou un sac de croquettes ouvert, si. Un garage sans matière animale ni denrée sèche ne présente pas d’intérêt pour elles.' },
    { q: 'Je suis propriétaire depuis longtemps et je n’ai jamais eu de mites : pourquoi maintenant ?', a: 'Une source nouvelle est entrée, ou une ancienne vient d’être dérangée : achat contaminé, tapis reçu en héritage, malle rouverte. L’ampleur renseigne sur l’âge. Plus les insectes sont abondants, plus l’installation est ancienne.' },
    { q: 'Les mites aiment-elles les tissus synthétiques ?', a: 'Non. Leurs larves consomment des matières animales : laine, soie, plume, fourrure, feutre, cuir. Attention aux mélanges et aux doublures, que seule l’étiquette révèle.' },
    { q: 'Un pull troué est-il toujours la faute des mites ?', a: 'Non. Un accroc, une fermeture éclair ou l’usure font aussi des trous. Cherchez la soie, les crottes teintées et les fibres rasées. Des peaux velues à la place ? Consultez notre article sur [l’anthrène, origine et traitement](/blog/anthrenes-origine-traitement).' },
    { q: 'Un petit ver au plafond, est-ce un asticot ?', a: 'Si votre cuisine contient des produits secs, pensez à la larve de mite alimentaire : pâle, parfois rosée, de 12 à 14 mm. Elle grimpe pour se transformer. Prenez-la en photo avant de l’aspirer : cette image suffit pour trancher.' },
    { q: 'Les remèdes parfumés sont-ils de vraies solutions ?', a: 'Aucun parfum ne règle une infestation. Un placard en cèdre protège rarement, selon l’université du Kentucky. Et une boule antimites d’autrefois peut contenir du paradichlorobenzène, un biocide interdit dans l’Union européenne depuis 2008.' },
    { q: 'Un piège rempli de papillons, est-ce bon signe ?', a: 'C’est un vrai renseignement et une fausse victoire. Il prouve que des mâles volent, donc que la source est active. Les femelles, elles, ne s’y prennent pas. Il faut chercher la denrée, pas changer la plaque.' },
    { q: 'Faut-il laver tout le linge de la maison ?', a: 'Non, seulement ce que mangent les larves et ce qui le touchait. Coton propre et vêtements portés chaque semaine attendront. Pour la laine et la soie : eau chaude si l’étiquette le permet, nettoyage à sec, sèche-linge ou deux semaines au moins de congélation à −18 °C.' },
    { q: 'Une mite peut-elle piquer un enfant pendant son sommeil ?', a: 'Non, ni l’adulte ni la larve, chez aucune des deux espèces. Des boutons au réveil ont une autre explication, à rechercher sur la page [punaises de lit à Savigny-sur-Orge](/punaises-de-lit/savigny-sur-orge) ou auprès d’un médecin.' },
    { q: 'Votre insecticide va-t-il toucher ma vaisselle ou mes vêtements ?', a: 'Non. Il est réservé aux fissures, plinthes et dos de meubles, une fois le contenu retiré. Il n’est appliqué ni sur la nourriture, ni sur les textiles, ni sur la literie. Le technicien vous indique quand remettre vos affaires en place.' },
    { q: 'Peut-on se débarrasser des mites sans aucun produit ?', a: 'C’est envisageable quand la source est limitée et les cachettes accessibles : tri, aspiration, vapeur sèche, froid. Lorsque des larves occupent des vides fermés, un insecticide ciblé devient utile. Vous êtes prévenu avant son emploi.' },
    { q: 'Que veut dire « garantie un an » chez vous ?', a: 'Que nous revenons si besoin durant douze mois lorsque des mites réapparaissent. Il n’y a pas de formulaire à remplir : une photo et un message suffisent pour rouvrir l’affaire.' },
    { q: 'Desservez-vous les villes qui touchent Savigny-sur-Orge ?', a: 'Oui. Deux voisines ont leur page dédiée : [mites à Athis-Mons](/mites/athis-mons) et [mites à Viry-Châtillon](/mites/viry-chatillon). Pour les autres, consultez le [service mites](/services/mites), valable dans toute la région.' },
    { q: 'Quand puis-je vous joindre ?', a: 'Tous les jours, au **07 68 07 72 19** ou sur WhatsApp. Donnez le type de logement, la pièce et ce que vous avez observé : nous vous dirons d’abord si ce sont de vraies mites, ensuite combien coûterait le traitement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Savigny-sur-Orge', 'histoire, quartiers, Orge et Yvette'),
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
      titre: 'Se débarrasser des mites à Savigny-sur-Orge (91600) : sept vérités utiles',
      points: [
        'Vrai : **une seule denrée** peut entretenir tous les papillons d’une cuisine.',
        'Vrai : les mites des vêtements ne mangent que des **matières animales**.',
        'Vrai : **le jardin** est rarement la source, le garage plus sûrement.',
        'Vrai : un **bocal à joint** arrête une larve, une pince à linge non.',
        'Vrai : le **traitement des fentes** complète le tri, il ne le remplace pas.',
        'Vrai : une pièce se traite **à partir de 120 € TTC** ([grille](/tarifs/mites)).',
        'Vrai : en cas d’**urgence**, nous venons aussi le dimanche, au même prix.',
      ],
    },
    barometre: 'Vous pouvez contrôler nos chiffres un par un : les sources sont listées à la fin. Le blog approfondit les deux sujets, avec [l’origine des mites alimentaires](/blog/mites-alimentaires-cuisine) et [celle des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un sosie vous fait hésiter ? Comparez-le aux images de la page [identifier un nuisible](/identifier-nuisible), puis envoyez-nous votre meilleure photo.',
    methodes: {
      titre: 'Traitement anti-mites : ce que chaque méthode fait vraiment',
      intro: 'Une promesse par outil, et sa limite. Le technicien choisit d’après la matière à traiter et vous explique son choix.',
      items: [
        { t: 'L’aspirateur enlève', x: 'Il retire des insectes réels, tout de suite, dans les rainures et les plis. Il n’agit pas sur ce qu’il ne touche pas, d’où l’embout fin et la patience. Son sac part à la poubelle extérieure dès la fin du passage, avec les œufs et les larves qu’il contient.' },
        { t: 'La vapeur sèche tue par la chaleur', x: 'Étagères, joints, moquettes, assises solides : elle convient là où la surface tolère la température. Aucun résidu, aucune action prolongée.' },
        { t: 'Le froid sauve les pièces délicates', x: 'Cachemire, soie, fourrure, chapeau de feutre : un sac étanche et au moins deux semaines entre −18 et −20 °C. Une nuit au congélateur ne donne qu’une illusion.' },
        { t: 'L’insecticide va dans les vides', x: 'Derrière une plinthe ou un meuble scellé, il atteint des larves que l’on ne verra jamais. C’est une application précise, jamais une brume répandue dans la pièce.' },
        { t: 'Le piège renseigne', x: 'Il confirme une présence ou une disparition. Lui demander une **élimination** serait lui prêter un pouvoir qu’il n’a pas.' },
      ],
    },
    pourquoi: {
      titre: 'Ce qui est vrai chez nous : une société de désinsectisation à Savigny-sur-Orge',
      items: [
        { t: 'Un avis honnête', x: 'Si votre photo montre un papillon de jardin, nous vous le disons et l’échange s’arrête là.' },
        { t: 'Un tarif réel', x: 'Il est annoncé avant la visite et reste le même en soirée, le dimanche ou un jour férié.' },
        { t: 'Une qualification', x: 'Le Certibiocide de nos techniciens n’est pas un logo décoratif : il conditionne l’usage des produits professionnels.' },
        { t: 'Une vraie fouille', x: 'Nous ouvrons les malles, soulevons les tapis et regardons derrière le congélateur du garage.' },
        { t: 'Une discrétion choisie', x: 'Le véhicule sans marquage est disponible si vous le souhaitez, dans une rue pavillonnaire comme ailleurs.' },
        { t: 'Un engagement daté', x: 'La garantie porte sur un an à compter du traitement, attestation à l’appui.' },
      ],
    },
    attente: {
      titre: 'En attendant notre visite à Savigny-sur-Orge : vérifier sans se tromper',
      faire: [
        'Lire les **étiquettes** : laine, soie, plume et cuir d’un côté, le reste de l’autre.',
        'Contrôler les **joints** de vos boîtes et bocaux.',
        'Examiner les **bouquets secs** et les couronnes d’épis.',
        'Conserver dans un **sachet fermé** l’insecte trouvé.',
        'Sortir les **denrées tissées de soie** du logement.',
      ],
      eviter: [
        'Jeter toute la réserve **avant d’avoir trouvé** le produit touché.',
        'Prendre l’**absence de papillon** pour une preuve.',
        'Remettre un lainage propre à côté d’un lainage **suspect**.',
        'Pulvériser un produit sur la **penderie pleine**.',
        'Se fier à l’**odeur** d’un placard parfumé.',
      ],
      note: 'Les deux mites vous semblent identiques ? Elles ne le sont pas : [voici leurs différences, point par point](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    },
    tarifsIntro: 'À Savigny-sur-Orge, une cuisine d’appartement et une maison de six pièces ne se chiffrent pas pareil. Nous tenons compte de l’espèce, du nombre de sources et des annexes à fouiller. Le prix du traitement est donné avant le rendez-vous, et il ne change pas si vous choisissez un samedi.',
    garantie: {
      titre: 'Vraie reprise ou simple retardataire ? La garantie à Savigny-sur-Orge',
      paras: [
        'Un adulte isolé, dans les semaines qui suivent, est un **retardataire** : son cocon existait avant le traitement. Une larve jeune dans une denrée achetée depuis, ou un nouveau trou dans un tricot lavé, est une **reprise**. La différence se lit sur une photo, et vous n’avez pas à la trancher vous-même.',
        'Devant une reprise, nous revenons si besoin, pendant **un an**, rechercher la source qui s’est fait passer pour innocente. C’est l’avantage d’une garantie écrite : elle ne dépend ni de la saison, ni de la pièce, ni de l’espèce.',
      ],
    },
    pros: {
      titre: 'Commerces et établissements de Savigny-sur-Orge : garder des stocks authentiquement sains',
      intro: 'Un marché, des commerces de centre-ville, des établissements scolaires : partout où l’on conserve du sec ou de la laine, la mite peut s’inviter. Devis et horaires se fixent avec vous.',
      items: [
        { t: 'Commerçants de bouche', x: 'Nous vérifions les produits secs, les étagères et le local de réserve. L’hygiène des denrées, au sens du règlement (CE) n° 852/2004, suppose des nuisibles maîtrisés.' },
        { t: 'Fleuristes et décorateurs', x: 'Épis, graminées, fleurs séchées : un lot contaminé se repère aux grains rongés et aux fils. Nous l’isolons, puis le traitement porte sur le rayonnage et le sol.' },
        { t: 'Cantines et cuisines scolaires', x: 'Contrôle des réserves pendant une fermeture, méthodes sans pulvérisation d’abord, attestation remise au responsable.' },
        { t: 'Ateliers de retouche', x: 'Une chute de laine sous une machine suffit à nourrir quelques larves. Sol, tiroirs et portants sont aspirés et vaporisés, boutique fermée.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : cinq vraies précautions à Savigny-sur-Orge',
      items: [
        { t: 'Une vraie fermeture', x: 'Un joint en bon état sur chaque bocal, chaque bac de croquettes, chaque seau de graines.' },
        { t: 'Un vrai nettoyage', x: 'Aérer un manteau ne retire pas la sueur. Lavage ou pressing avant de le ranger pour l’été.' },
        { t: 'Une vraie housse', x: 'Le plastique léger ouvert en bas protège de la poussière, pas d’une mite. Choisissez un modèle qui se ferme entièrement.' },
        { t: 'Une vraie rotation', x: 'Le paquet entamé se place devant et se termine. Rien ne vieillit derrière.' },
        { t: 'Un vrai tour de maison', x: 'Deux fois par an : combles, garage, dessous de canapé, malles. Aspirateur en main, ouvrez ce qui est resté fermé depuis le tour précédent.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Savigny-sur-Orge (91600) : quand l’alerte est sérieuse',
      paras: [
        'Une alerte sérieuse, c’est un stock alimentaire touché, un vêtement de cérémonie en danger, des larves près de la réserve de lait d’un bébé. Dans ces cas d’**urgence**, inutile d’attendre lundi : nous prenons les demandes et intervenons le soir, le week-end et les jours fériés, sans majoration.',
        'Un seul numéro, le **07 68 07 72 19**, également sur WhatsApp. Notre **exterminateur** vérifie l’espèce, vous dit quoi mettre à l’abri et organise la venue d’un technicien.',
      ],
    },
    mairieNote: 'Fausse bonne idée : appeler la **mairie de Savigny-sur-Orge** pour des mites dans une penderie. Le bon contact est le **propriétaire**, le **syndic** ou une entreprise spécialisée ; la commune s’occupe des situations d’insalubrité et de l’espace public.',
  },
}

export default fiche
