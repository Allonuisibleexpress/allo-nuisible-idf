// Mites à Nogent-sur-Marne (25/12/2026) : mites alimentaires et mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/nogent-sur-marne.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94052', 'Nogent-sur-Marne')

const fiche: RefontePun = {
  maj: '2026-12-25',
accroche: 'La couverture de laine du bateau, la réserve d’une guinguette, l’armoire d’une maison du coteau : à Nogent-sur-Marne, les mites prospèrent dans ce qui ne sert qu’une partie de l’année. Nous identifions l’espèce, nous retrouvons l’endroit oublié et nous le traitons.',
  societe: {
    titre: 'Mites à Nogent-sur-Marne (94130) : chercher ce qui ne sert qu’une saison',
    paras: [
      'Un vêtement porté chaque semaine a peu de chances d’être mangé, et un paquet fini en dix jours n’a pas le temps d’être colonisé. Les mites vivent de **nos pauses** : la garde-robe d’hiver en juillet, la réserve de pâtisserie après les fêtes, la chambre des petits-enfants entre deux vacances. Notre travail consiste à repérer cette pause dans votre logement, car c’est là que se trouvent les larves.',
      'Nogent-sur-Marne réunit **32 455 habitants** sur **2,80 km²** (Insee), au flanc d’un coteau qui descend vers la rivière. Appartements en haut comme en bas, maisons dans la pente, port de plaisance, restaurants au bord de l’eau : chaque lieu a son rythme. La **mite alimentaire** suit celui de la cuisine, la **mite des vêtements** celui des placards. Elles demandent deux traitements séparés, même quand elles partagent une adresse.',
      'Installée à **Saint-Maurice**, notre **société de désinsectisation** envoie à Nogent des techniciens **Certibiocide**, y compris le dimanche, sans supplément. Si les trous de vos lainages viennent avec de petites larves brunes et poilues, ce sont plutôt des [anthrènes à Nogent-sur-Marne](/anthrenes/nogent-sur-marne) ; si l’insecte pique, passez par la page [puces à Nogent-sur-Marne](/puces/nogent-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '170', texte: 'emplacements au port de Nogent-sur-Marne, deuxième port de plaisance d’Île-de-France : des cabines fermées des mois durant, avec couvertures et biscuits.', source: wiki('Nogent-sur-Marne', 'port de plaisance') },
    { valeur: '28 °C', texte: 'environ : la chaleur que préfèrent les larves de mite des vêtements. Une penderie contre un mur ensoleillé s’en approche l’été.', source: WIKI_TINEOLA },
    { valeur: '300 jours', texte: 'c’est la durée maximale d’un cycle de mite alimentaire quand il fait frais : une cabane ou un cellier froid ralentit l’insecte sans le supprimer.', source: WIKI_EN_PLODIA },
    { valeur: '32 455', texte: 'habitants à Nogent-sur-Marne, soit 11 597 par km², entre le bois de Vincennes et la Marne.', source: GEO },
  ],
  quartiers: {
    titre: 'Les mites à Nogent-sur-Marne, du port de plaisance au fort',
    intro: 'La ville a **six quartiers** et une pente. En la descendant du fort vers la Marne, on passe des résidences aux maisons, puis aux bateaux : voici ce qui nous arrête à chaque palier.',
    zones: [
      {
        nom: 'Le Port sous la Lune, à quai et à bord',
        texte: 'Une cabine de bateau concentre tout ce que cherchent les deux espèces : coussins garnis, plaid en laine, pull de quart, boîte de biscuits et café moulu dans un équipet. De novembre à mars, personne ne soulève rien. Au printemps, on sort le pull troué et le papillon avec. Nous inspectons les **bateaux habitables** comme de petits appartements, coffre après coffre. Les textiles débarquent en sac fermé et ne remontent à bord qu’une fois assainis.',
        photo: photoVille('nogent-sur-marne', 'port-de-nogent-pontons.jpg', 'Pontons et bateaux amarrés au port de plaisance de Nogent-sur-Marne', 'Le **port de Nogent** : plaids et provisions restés à bord tout l’hiver peuvent nourrir des mites jusqu’au printemps.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Port_Nogent_-_Nogent-sur-Marne_(FR94)_-_2025-03-16_-_1.jpg'),
      },
      {
        nom: 'Beauté Baltard, entre marché et salles de réception',
        texte: 'Autour du **pavillon Baltard** et du marché, les restaurants et commerces de bouche reçoivent farines, riz et épices en grand conditionnement. Une palette arrive saine, une autre non ; elles attendent côte à côte. La **mite alimentaire** fait alors le tour de la réserve en quelques semaines. Pour les habitants, le conseil est voisin : les achats de la semaine d’un côté, le stock de l’autre, et jamais de sachet neuf versé sur un fond de bocal ancien.',
        photo: photoVille('nogent-sur-marne', 'pavillon-baltard.jpg', 'La façade du pavillon Baltard à Nogent-sur-Marne', 'Le **pavillon Baltard** : dans les réserves des restaurants du quartier, un lot de farine infesté contamine ses voisins.', 'Nogent94130', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Nogent-sur-Marne_Pavillon_Baltard_20110707.jpg'),
      },
      {
        nom: 'Nogent Village, autour de Saint-Saturnin',
        texte: 'Dans les rues proches de l’**église Saint-Saturnin**, imaginez une maison ancienne étagée dans la pente. À chaque palier son placard : manteaux au rez-de-chaussée, couvertures à l’étage, souvenirs sous le toit. La **mite des vêtements** gagne peu à peu les autres pièces, et l’on s’aperçoit de sa présence quand elle atteint la penderie du quotidien. Nous remontons l’escalier à sa rencontre, placard par placard, jusqu’au premier meuble atteint.',
        photo: photoVille('nogent-sur-marne', 'eglise-saint-saturnin.jpg', 'Le clocher et la façade de l’église Saint-Saturnin à Nogent-sur-Marne', 'L’église **Saint-Saturnin** et le Village : dans une maison à demi-niveaux, le foyer de mites est rarement à l’étage où l’on voit les trous.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Saturnin_-_Nogent-sur-Marne_(FR94)_-_2023-02-27_-_1.jpg'),
      },
      {
        nom: 'Le Bois-Porte de Nogent, côté viaduc',
        texte: 'Entre le **bois de Vincennes** et le **viaduc**, la cave et le garage servent au matériel de loisirs. Il y passe l’année : duvets en plumes, chaussures doublées, gants de cuir, selle, sacoche avec des barres de céréales oubliées. Un sac de couchage roulé humide et sali nourrit des larves des deux familles, plume pour l’une, miettes pour l’autre. Le tri du placard à sport révèle parfois plus que celui de la penderie.',
        photo: photoVille('nogent-sur-marne', 'viaduc-vers-1900.jpg', 'Le viaduc de Nogent-sur-Marne sur une carte postale vers 1900', 'Le **viaduc de Nogent** vers 1900 : près du bois, duvets et gants rangés sans nettoyage attirent les larves de mites.', 'Carte postale ancienne, scan Claude Shoshany', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:NOGENT_-_Vue_panoramique_du_Viaduc.jpg'),
      },
      {
        nom: 'Plaisance, les Maréchaux et les Viselets',
        texte: 'Sur les hauteurs, près du **fort de Nogent**, le soleil compte. Un placard adossé à un mur chauffé par le soleil se rapproche en été des **28 °C** qui conviennent aux larves de la mite des vêtements. Rien ne se voit de l’extérieur. Nous passons la main sur le fond du meuble, puis nous décollons du mur ce qui peut l’être. Changer une penderie de place fait parfois partie de nos recommandations.',
        photo: photoVille('nogent-sur-marne', 'residence-vergers-du-fort.jpg', 'Les balcons arrondis de la résidence des Vergers-du-Fort à Nogent-sur-Marne', 'Les **Vergers-du-Fort** : une penderie contre un mur ensoleillé offre aux larves la chaleur qu’elles préfèrent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Vergers_Fort_-_Nogent-sur-Marne_(FR94)_-_2020-08-25_-_5.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mettre un nom sur la mite que vous avez vue à Nogent-sur-Marne',
    intro: 'Sur les bords de Marne, une foule de petits papillons entrent par la fenêtre les soirs d’été sans rien à voir avec vos placards. Deux seulement nous occupent. Les voici, avec leurs traces.',
    items: [
      {
        nom: 'Celle qui sort du placard à provisions',
        texte: 'Tête et base d’ailes **gris clair**, extrémités **couleur cuivre** : aucun papillon du jardin n’a cette coupure nette. La **pyrale des fruits secs** vit chez vous en permanence, elle n’est pas de passage. Si vous en voyez une en janvier, le doute recule encore : en plein hiver, les papillons du dehors se font rares.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale** au repos : sa coupure de couleur la sépare des papillons de nuit entrés par la fenêtre.' },
      },
      {
        nom: 'Celle que l’on ramasse au retour de vacances',
        texte: 'Maison fermée deux semaines, et trois petits corps secs sur le rebord de l’évier. Ils ont éclos en votre absence. Le dessin des ailes reste lisible à la loupe. Ouvrez alors les paquets entamés avant le départ : la **toile** laissée par les larves en se déplaçant colle les grains entre eux.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : au retour d’un voyage, ces petits corps secs signalent une éclosion récente.' },
      },
      {
        nom: 'Celle qui glisse dans l’armoire',
        texte: 'Un trait d’**or pâle** qui disparaît entre deux cintres. La **mite des vêtements** mesure moins d’un centimètre et ne s’éloigne guère de la matière où elle pond. Le mâle vole un peu, la femelle se faufile. Ouvrir la porte en grand et éclairer d’un coup reste la meilleure façon de la surprendre.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** au repos : une aile dorée sans motif, posée à l’abri du jour.' },
      },
      {
        nom: 'Ce qu’elle laisse derrière ses larves',
        texte: 'Plaques de **soie** au creux d’un pli, bourre de laine détachée, poussière granuleuse. Les larves commencent par ce qui est taché : col, poignet, genou, éclaboussure d’un repas. Sur un coussin de bateau ou un plaid, cherchez le long des coutures et sous les boutons.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de larves** dans la laine : commencez par examiner les taches et les coutures.' },
      },
    ],
  },
  local: {
    titre: 'Un an avec les mites à Nogent-sur-Marne : ce qui se passe mois après mois',
    paras: [
      '**De mars à mai, on range.** Manteaux et écharpes quittent l’entrée pour le haut d’un placard. Ceux qui y montent sans nettoyage emportent sueur, parfum et miettes, exactement ce qui attire les larves. Le même printemps, les plaisanciers rouvrent leur cabine et les jardiniers leur abri. Les premières découvertes datent de là, mais l’infestation, elle, remonte à l’automne.',
      '**De juin à août, on s’absente.** Le logement chauffe, les volets restent tirés, la mite travaille au calme. En cuisine, un cycle peut descendre à **25 jours** quand tout lui est favorable. Un paquet de semoule entamé avant le départ peut donc produire des papillons avant votre retour. Les fenêtres ouvertes le soir ajoutent à la confusion avec des insectes venus du bois et de la rivière.',
      '**De septembre à novembre, on constate.** Les premiers froids font ressortir les pulls, et les trous avec. C’est la période où l’on nous parle de penderies, alors que tout s’est joué pendant l’été. Dans les immeubles, le chauffage se remet en marche ; la mite alimentaire, qui aurait ralenti dans une pièce froide, garde son rythme.',
      '**De décembre à février, on cuisine.** Farine, noix, poudre d’amandes, épices à pain d’épices, chocolat : on achète pour une recette et le reste retourne au placard. Ce **reste** est la réserve idéale. En février, des chenilles longent le plafond et personne ne fait le lien avec Noël. Nous, si : la date de la recette est l’une de nos premières questions.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Nogent-sur-Marne (94130) : maison, appartement ou bateau',
    etapes: [
      { t: 'Reconstituer le calendrier', x: 'Depuis quand, dans quelle pièce, après quelle absence ? Ces réponses, jointes à une photo, réduisent le champ des recherches. Nous annonçons le prix dans la foulée : **dès 120 € TTC** la pièce, sur devis gratuit pour une maison à étages, un bateau ou un restaurant ([prix du traitement anti-mites](/tarifs/mites)).' },
      { t: 'Ouvrir les endroits qui dorment', x: 'Le technicien va droit vers ce que vous n’avez pas touché depuis des mois : haut de placard, coffre, cabine, abri, chambre fermée. Il contrôle ensuite les lieux de vie pour mesurer l’avancée. En cuisine, l’ordre s’inverse : les paquets entamés d’abord, les fentes ensuite.' },
      { t: 'Assainir sans détremper', x: 'Dans une pièce fermée ou une cabine, l’eau est à éviter : la **vapeur sèche** mouille peu et chauffe bien. Elle suit l’aspiration des cocons et des fibres. Un insecticide professionnel complète au besoin, dans les interstices, une fois denrées, literie et vêtements écartés.' },
      { t: 'Remettre en service', x: 'On range propre, étiqueté, daté. Les pièges à phéromones restent jusqu’au changement de saison suivant, pour voir passer une génération entière. Vous disposez d’**un an de garantie** : au moindre signe nouveau, nous réexaminons et nous reprenons le traitement si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Nogent-sur-Marne : cinq scènes pour vous situer',
    cas: [
      { t: 'Avril, premier week-end à bord', x: 'Situation type : le plaid s’effiloche et des papillons bruns sortent du coffre à pain. Les deux espèces ont hiverné ensemble. On débarque textiles et vivres, on aspire les fonds de coffre, on traite les habillages à la vapeur sèche, puis on limite ce qui restera à bord l’hiver prochain.' },
      { t: 'Juin, la réception approche', x: 'Situation type : un traiteur ouvre un carton de fruits secs et recule. Le reste du stock est peut-être sain, peut-être pas. Nous venons en **urgence** contrôler les lots un à un, isoler ce qui est atteint et limiter le traitement aux fentes de la réserve, avec un écrit pour le contrôle d’hygiène.' },
      { t: 'Août, retour de vacances', x: 'Situation type : une dizaine de papillons au plafond de la cuisine, rien avant le départ. Le coupable est un paquet de graines de courge posé sur le réfrigérateur. L’appareil dégageait la chaleur, l’absence a fait le reste. Tri, aspiration, vapeur, piège, et l’étagère est rendue le jour de la visite.' },
      { t: 'Octobre, l’armoire du palier', x: 'Situation type dans une maison en pente : le pull du père, le châle de la mère, puis l’uniforme de scout du fils. Trois étages, trois dates, un seul foyer dans la malle du grenier. Nous traitons de haut en bas, pour ne pas laisser d’étage derrière nous.' },
      { t: 'Janvier, un appartement repris', x: 'Situation type d’un emménagement : le placard de l’entrée sent le renfermé et sa moquette de fond bouge. L’ancien occupant y rangeait des bottes fourrées. Le revêtement est déposé, le caisson traité, le bailleur informé par écrit avec photos et attestation.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Nogent-sur-Marne : qui prend en charge le traitement ?',
    paras: [
      'Tout dépend du **moment** où elles sont arrivées, et l’on revient au calendrier. Des mites apparues au bout d’un an de location, dans vos pulls ou votre placard à céréales, sont votre affaire. Des mites apparues dans les jours qui suivent l’entrée étaient déjà là : la loi du 6 juillet 1989, en son article 6, fait obligation au bailleur de livrer un logement indemne de nuisibles et de parasites.',
      'Pour le prouver, la chronologie compte plus que les grands mots. Datez vos photos, envoyez un courrier recommandé, proposez une visite. Le critère de **décence** décrit par service-public.fr va dans le même sens. À Nogent, **52,7 %** des résidences principales étaient occupées par leur propriétaire en 2009 (Wikipédia) : ceux-là financent l’intervention chez eux, sans discussion possible.',
      'Troisième cas, l’**immeuble** : pigeons sous une corniche, cave collective, local à poussettes tapissé de vieux tapis. Le syndic commande, la copropriété paie, et cette désinsectisation des parties communes compte parmi les charges récupérables auprès des locataires. Un doute sur votre situation ? Lisez [nuisibles : qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Faites-vous un traitement contre les mites dans un bateau amarré au port de Nogent ?', a: 'Oui, s’il est accessible et que vous êtes présent. Nous contrôlons les coussins, les coffres, les équipets et les vaigrages démontables. Le prix est donné sur devis, d’après vos photos et la longueur du bateau. Retirez les denrées, mais laissez les textiles en place pour l’inspection.' },
    { q: 'Que retirer d’un bateau avant l’hiver pour ne pas nourrir de mites ?', a: 'Tout ce qui se mange, sel excepté, et tout ce qui vient d’un mouton ou d’un canard : biscuits, pâtes, café, pulls, plaids, duvets. Lavez ces textiles chez vous. Laissez les coffres ouverts et propres : une cabine vide n’offre rien aux larves.' },
    { q: 'Les papillons du soir près de la Marne sont-ils des mites ?', a: 'Pas en général. Les fenêtres éclairées attirent des espèces du dehors, qui repartent ou meurent au matin sans pondre dans vos placards. Fermez deux soirs de suite : si vous en voyez encore, ceux-là sont nés à l’intérieur et une inspection se justifie.' },
    { q: 'Combien coûte le traitement d’une maison nogentaise sur plusieurs étages ?', a: 'La base est de **120 € TTC** pour une pièce. Une maison à demi-niveaux demande plus de temps, surtout si le grenier est concerné : nous établissons un devis gratuit, étage par étage, et vous choisissez. La page [tarifs mites](/tarifs/mites) donne les repères.' },
    { q: 'Des mites sont apparues chez moi pendant les vacances : est-ce possible en si peu de temps ?', a: 'Oui. Des œufs présents avant votre départ éclosent en **2 à 14 jours** et la chaleur d’un logement fermé accélère la suite. Les papillons ne sont donc pas entrés en votre absence : ils finissaient de grandir dans un paquet que vous aviez laissé.' },
    { q: 'Je tiens un restaurant en bord de Marne : comment éviter d’interrompre le service ?', a: 'Nous intervenons avant la mise en place ou après le dernier couvert, y compris le week-end, au tarif prévu. La réserve sèche se traite séparément de la cuisine. Vous gardez un relevé des pièges et un compte rendu par passage, utiles en cas de contrôle.' },
    { q: 'Les robes et costumes loués ou stockés pour les fêtes sont-ils exposés ?', a: 'S’ils contiennent de la laine, de la soie ou des plumes, oui, surtout quand ils restent des mois sous housse sans avoir été nettoyés. Contrôlez les ourlets et les épaulettes. Une rotation de l’aspirateur sous les portants coûte peu et change tout.' },
    { q: 'Ma maison du Village a un grenier que je n’ouvre jamais : dois-je m’en inquiéter ?', a: 'Regardez-le une fois, avec une lampe, en cherchant des plumes, des lainages et des traces de soie. Rien de tout cela ? Refermez tranquille. Un seul de ces éléments mérite d’être sorti ou traité, même si aucun papillon ne vole encore dans les chambres.' },
    { q: 'Un duvet de camping en plumes peut-il être mangé ?', a: 'Oui, la plume est au menu de la mite des vêtements. Un accroc ou une couture ouverte leur donne accès au garnissage. Lavez-le selon la notice, séchez-le à fond et gardez-le dans un contenant étanche plutôt que dans sa petite housse de transport.' },
    { q: 'Comment savoir si le foyer est encore actif ?', a: 'Nettoyez une zone, puis revenez dix jours plus tard. De nouvelles crottes, un fil frais, une chenille : c’est actif. Des trous seuls ne prouvent rien, ils peuvent dater de plusieurs années. Cette vérification simple nous fait gagner du temps, notez-en le résultat.' },
    { q: 'La lumière fait-elle fuir les mites des vêtements ?', a: 'L’adulte et la larve l’évitent, donc une penderie ouverte et éclairée leur déplaît. Mais elles se réfugient simplement dans un pli ou derrière le meuble. La lumière est une aide pour surveiller, elle n’élimine pas un foyer installé.' },
    { q: 'Peut-on manger la farine après l’avoir tamisée ?', a: 'Nous vous conseillons de la jeter. Le tamis retient les chenilles et laisse passer œufs et poussières de mue. Le prix d’un kilo de farine ne justifie pas de garder dans le placard de quoi relancer tout le cycle.' },
    { q: 'Le chocolat attire-t-il vraiment les mites ?', a: 'Oui, comme le cacao, les fruits secs et les biscuits. La tablette entamée, repliée dans son aluminium, est plus exposée que la boîte de conserve d’à côté. Après les fêtes, rassemblez les restes dans une boîte rigide et fixez-vous une date pour les finir.' },
    { q: 'Que valent les diffuseurs d’huiles parfumées contre les mites ?', a: 'Ils parfument. Une odeur n’atteint ni l’œuf dans la farine ni la larve sous le tapis, et elle peut masquer celle d’un aliment gâté. Contre une infestation déclarée, seul un traitement qui commence par le foyer donne un résultat durable.' },
    { q: 'Mon tapis a été mangé sous la bibliothèque : faut-il vider toute la pièce ?', a: 'Il faut au moins libérer le tapis. Les livres eux-mêmes n’intéressent pas ces larves, mais la poussière accumulée derrière, si. Prévoyez deux paires de bras ou demandez-nous : le technicien peut travailler par moitiés, en basculant les meubles d’un côté puis de l’autre.' },
    { q: 'Dois-je désinfecter la cuisine après le passage des mites ?', a: 'Un nettoyage à l’eau savonneuse, une fois l’aspiration terminée, convient aux étagères. L’important est de sécher avant de ranger. Les bocaux et leurs joints se lavent aussi, car des œufs peuvent rester collés sous le caoutchouc.' },
    { q: 'Combien de temps gardez-vous les pièges en place ?', a: 'Au moins le temps qu’une génération aurait mis à se développer, soit plusieurs semaines en cuisine et bien davantage en penderie. Ils ne captent que des **mâles** : zéro capture est encourageant, mais nous croisons ce résultat avec l’absence de larves.' },
    { q: 'Allez-vous au Perreux, à Joinville et à Champigny contre les mites ?', a: 'Oui, ainsi que dans les autres communes qui touchent Nogent : [Le Perreux-sur-Marne](/mites/le-perreux-sur-marne), [Joinville-le-Pont](/mites/joinville-le-pont), [Champigny-sur-Marne](/mites/champigny-sur-marne), [Fontenay-sous-Bois](/mites/fontenay-sous-bois) et le [12e arrondissement](/mites/paris-12) par le bois. Voir aussi [notre service mites](/services/mites).' },
    { q: 'Est-ce honteux d’avoir des mites chez soi ?', a: 'Pas du tout. Elles arrivent par un paquet scellé, un vêtement chiné, un nid sous un toit. Le ménage limite leur développement, il n’empêche pas leur entrée. Si le regard des voisins vous gêne, demandez le véhicule banalisé.' },
    { q: 'Quelle est la première chose à faire en découvrant des mites ?', a: 'Une photo, avant tout nettoyage. Ensuite, un sac noué pour l’aliment ou le vêtement atteint, et la porte du placard refermée. Puis un appel au **07 68 07 72 19** : décrivez la pièce, la date et la dernière absence, nous nous chargeons du raisonnement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Nogent-sur-Marne', 'quartiers, coteau, port de plaisance, logement'),
    UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Nogent-sur-Marne (94130) : le résumé',
      points: [
        '**Le principe** : la mite s’installe dans ce qui ne bouge plus, aliment ou lainage.',
        '**En cuisine** : pyrale bicolore, chenilles au plafond, grains collés.',
        '**En penderie** : papillon doré, fourreaux de soie, laine amincie.',
        '**Le budget du traitement** : à partir de 120 € TTC la pièce, devis gratuit pour le reste ([tarifs](/tarifs/mites)).',
        '**Le traitement** : aspiration et vapeur sèche, froid pour la soie, insecticide dans les fentes.',
        '**L’agenda** : urgence, soirée ou dimanche, le prix ne change pas.',
        '**L’après** : un an de garantie et des pièges pour vérifier.',
      ],
    },
    barometre: 'Les durées de cycle et les températures sont tirées de publications accessibles à tous, listées en bas de page. Deux guides complètent ce calendrier : [les mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) et [prévenir les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un doute entre un papillon du dehors et une mite d’intérieur ? Le [test d’identification](/identifier-nuisible) vous donne une première réponse, et nous vérifions gratuitement votre photo.',
    methodes: {
      titre: 'Quelle méthode d’élimination des mites selon le lieu à traiter à Nogent ?',
      intro: 'Une cabine de bateau, un parquet de maison ancienne et une réserve de restaurant n’acceptent pas les mêmes outils. Nous arrivons équipés pour les trois.',
      items: [
        { t: 'Aspiration : partout, et en premier', x: 'Coffres, tiroirs, joints de parquet, rails. L’appareil enlève la nourriture des larves en même temps que les larves, et le contenu du sac est évacué hors des lieux.' },
        { t: 'Vapeur sèche : surfaces dures et tissus robustes', x: 'Elle traverse un coussin peu épais, chauffe un joint, assainit une tablette. Sur un vernis de bateau ou un bois ciré, nous essayons d’abord dans un angle.' },
        { t: 'Froid : ce qui craint la chaleur', x: 'Écharpe de soie, chandail délicat, peluche ancienne. Deux semaines au minimum entre −18 et −20 °C, bien emballés, d’après les recommandations d’English Heritage.' },
        { t: 'Insecticide : les vides de la construction', x: 'Sous un escalier, derrière un doublage, au fond d’un placard maçonné. Le technicien certifié choisit le produit, l’endroit et le délai avant de réutiliser la pièce.' },
        { t: 'Phéromones : le compteur', x: 'Une plaquette par espèce, relevée à date fixe. Son rôle est de renseigner. Dans un local ouvert sur l’extérieur, elle évite aussi d’accuser un papillon venu de la berge.' },
      ],
    },
    pourquoi: {
      titre: 'Nogent-sur-Marne : ce que notre société de désinsectisation apporte contre les mites',
      items: [
        { t: 'Une enquête par dates', x: 'Dernière absence, dernière recette, dernier rangement : ces repères mènent au foyer plus vite qu’un déballage complet, et le traitement en est plus court.' },
        { t: 'Des lieux inhabituels', x: 'Cabine, abri de jardin, combles bas, réserve en sous-sol : nous n’exigeons pas un placard standard pour intervenir.' },
        { t: 'Un devis lisible', x: 'Une ligne par pièce, un total, aucun supplément le soir ou le samedi. Vous pouvez retirer une ligne.' },
        { t: 'La mesure', x: 'Nous n’appliquons pas de produit là où l’aspirateur et la chaleur suffisent au technicien, et nous l’écrivons.' },
        { t: 'Le respect du voisinage', x: 'Dans une rue étroite ou sur un ponton, on se gare et on s’annonce discrètement, véhicule neutre à la demande.' },
        { t: 'Un suivi jusqu’à la saison d’après', x: 'La garantie d’un an couvre un cycle complet de rangement : c’est au moment de ressortir les pulls qu’elle a du sens.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Nogent-sur-Marne : les réflexes utiles contre les mites',
      faire: [
        'Écrire la **date** de la première observation, même approximative.',
        'Retrouver la **dernière recette** qui a laissé des restes au placard.',
        'Rassembler les **clés** : cave, cabine, abri, grenier.',
        'Emballer à part ce qui revient d’un **voyage** ou d’un vide-grenier.',
        'Mettre au réfrigérateur les **denrées saines** déjà entamées.',
      ],
      eviter: [
        'Ouvrir la **malle du grenier** au milieu d’une chambre.',
        'Remonter à bord un **plaid** non lavé.',
        'Mélanger un sachet **neuf** à un fond de bocal ancien.',
        'Partir en **vacances** en remettant le problème à la rentrée.',
        'Brûler une **bougie parfumée** en espérant les chasser.',
      ],
      note: 'La laine est trouée, mais les larves portent des poils et ne tissent rien ? Il s’agit d’un coléoptère, décrit dans [notre dossier sur les anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Nogent-sur-Marne, nous chiffrons un traitement contre les mites au nombre de pièces réellement atteintes, pas à la taille de la maison. Une malle au grenier et une penderie à l’étage font deux pièces, pas trois étages.',
    garantie: {
      titre: 'Un an de garantie : de quoi passer toutes les saisons à Nogent sans mites',
      paras: [
        'Pourquoi un an ? Parce que la mite des vêtements prend son temps et que vos placards ne s’ouvrent pas tous le même mois. Le vrai test a lieu quand vous ressortez les affaires de la saison opposée. Si une larve ou une soie toute fraîche apparaît à ce moment-là, la garantie joue.',
        'Appelez, envoyez la photo, et nous revenons inspecter la zone et refaire un traitement si besoin. Nous vous demandons en échange de tenir le rangement convenu : lainages lavés avant stockage, provisions sous joint, cabine ou chambre d’amis vidée avant une longue fermeture.',
      ],
    },
    pros: {
      titre: 'Restaurants, salles et commerces de Nogent-sur-Marne : garder les mites hors des stocks',
      intro: 'L’activité monte avec les beaux jours, les stocks aussi. C’est au moment où l’on a le moins de temps que l’infestation se déclare : mieux vaut un contrôle avant la saison.',
      items: [
        { t: 'Guinguettes et restaurants des quais', x: 'Réserve inspectée avant la réouverture, traitement des fentes, bacs fermés pour les farines. Un relevé daté répond aux exigences du règlement (CE) n° 852/2004 sur la maîtrise des nuisibles.' },
        { t: 'Traiteurs et organisateurs de réceptions', x: 'Denrées, nappes et housses circulent d’un lieu à l’autre. Nous vérifions le dépôt et proposons un circuit propre et sale pour les textiles.' },
        { t: 'Boutiques de vêtements et dépôts-ventes', x: 'Contrôle des arrivages en laine, traitement de la réserve entre deux collections, conseils pour la zone d’attente des articles.' },
        { t: 'Hébergements et résidences', x: 'Plaids, tapis, fauteuils des parties communes : passage hors affluence, attestation pour l’exploitant, devis global ([intervention chez les professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Mites : le calendrier de prévention d’un foyer nogentais',
      items: [
        { t: 'Avril : laver, sécher, enfermer', x: 'Aucun lainage ne monte au placard sans être passé par la machine ou le pressing. Les poches se vident, les cols se vérifient.' },
        { t: 'Fin juin : le tri d’avant départ', x: 'Ce qui est entamé se termine ou se jette. On ne laisse derrière soi que des conserves et du verre bien fermé.' },
        { t: 'Septembre : le tour des endroits dormants', x: 'Cabine, abri, chambre d’amis, grenier : dix minutes chacun, une lampe à la main, avant que le froid ne ramène tout le monde à l’intérieur.' },
        { t: 'Novembre : déplacer une armoire', x: 'Une seule par an suffit pour finir par toutes les faire. Derrière, on aspire la plinthe et l’on écarte le meuble du radiateur.' },
        { t: 'Début janvier : solder les fêtes', x: 'Noix, chocolats, farine de châtaigne : une boîte rigide, une date limite, et plus de sachets repliés avec une pince à linge.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Nogent-sur-Marne : intervenir avant un départ ou une ouverture',
      paras: [
        'Un avion dans deux jours, une salle à ouvrir, un locataire qui arrive : le calendrier, encore lui, décide de l’**urgence**. Dites-nous la date butoir, nous vous répondons franchement sur ce qui peut être fait avant et sur ce qui attendra votre retour.',
        'Le numéro est le **07 68 07 72 19**, tous les jours, et WhatsApp prend le relais pour les photos. L’**exterminateur** fixe le prix avec vous, prépare le matériel adapté au lieu, puis rejoint Nogent par le bois de Vincennes, soir et week-end compris.',
      ],
    },
    mairieNote: 'Contre des mites chez un particulier, la **mairie de Nogent-sur-Marne** n’intervient pas. Le **syndic** répond des parties communes, le **bailleur** du logement qu’il loue. Gardez le service d’hygiène pour les cas de logement insalubre ou de local abandonné.',
  },
}

export default fiche
