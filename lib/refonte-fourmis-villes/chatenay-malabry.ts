// Fourmis à Châtenay-Malabry (92290) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : l’abri. Malabry viendrait peut-être de « mal-abri », lieu battu par les vents : où s’abritent les fourmis ? Quatre espèces, quatre abris
// (joint ou terre, cloison tiède, bois mouillé, dalle). Angle « bois » abandonné : déjà pris par Meudon.
// Faits sur la ville : geo.api.gouv.fr (92019 : 35 825 habitants, 6,37 km², 5 628 hab/km²) ; Insee RP 2023 (logements, types, périodes de
// construction, ménages, statut, hôtels) ; Wikipédia (ville-parc, plus de la moitié en espaces verts, plateau et deux vallons, ru d’Aulnay,
// ru de Châtenay souterrain, cité-jardin de 1931 à 1965 et part de la population, sens de Malabry, îlots
// de l’Insee, tramway T10, climat, communes limitrophes).
// Écartés par prudence : débat sur l’avenir de la cité-jardin, bailleur et personnes nommés, revenus, nombre de logements de la cité (absent de
// l’extrait), essences plantées dans les parcs, état réel du kiosque et du lavoir.
// Page département fourmis absente : aucun lien. Bièvres, Le Plessis-Robinson, Verrières-le-Buisson : pas de page fourmis, cités sans lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92019', 'Châtenay-Malabry')
const WIKI_CM = wiki('Châtenay-Malabry', 'ville-parc, plateau et vallons, ru d’Aulnay et ru de Châtenay, cité-jardin de la Butte-Rouge, toponymie, îlots de l’Insee, tramway, communes limitrophes')
const INSEE_CM = { label: 'Insee, dossier complet, Châtenay-Malabry (92019) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92019' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Malabry viendrait peut-être de « mal-abri », un coin battu par les vents. Les fourmis, elles, savent s’abriter : sous une dalle tiède, dans un joint creux, derrière une cloison chauffée ou au cœur d’une planche mouillée. À Châtenay-Malabry, ville-parc où le dehors commence au pied de l’immeuble, trouver le bon abri revient à trouver la bonne fourmi, puis le bon traitement.',
  societe: {
    titre: 'Société de désinsectisation à Châtenay-Malabry (92290) : trouver où les fourmis se mettent à l’abri',
    paras: [
      'Avec **35 825 habitants** pour **6,37 km²** (geo.api.gouv.fr), Châtenay-Malabry a gardé de la place. Wikipédia la qualifie de ville-parc : plus de la moitié du territoire est verte, avec un plateau à l’ouest vers la forêt de Verrières, puis deux vallons qui descendent en direction de Sceaux. Quant au nom de Malabry, l’encyclopédie hésite entre une maladrerie et ce fameux « mal-abri » exposé au vent.',
      'Une **société de désinsectisation** gagne à raisonner de la même façon : où peut-on se tenir au sec, au chaud ou au calme dans ce logement ? Une colonie ne s’installe pas au hasard. Selon l’espèce, elle choisit la terre, une dalle, un bois abîmé ou la tiédeur d’un bâtiment. La nourriture attire les ouvrières jusqu’à votre table ; l’abri, lui, explique pourquoi elles habitent si près.',
      'Nous venons de **Saint-Maurice** tous les jours de la semaine, y compris le soir. Dans le même secteur, nos techniciens retirent des [nids de frelons](/destruction-nid-frelon/chatenay-malabry), traitent les [guêpes](/destruction-nid-guepes/chatenay-malabry) et les [punaises de lit](/punaises-de-lit/chatenay-malabry). Un cabanon rongé par le bas peut aussi loger un tout autre visiteur : voyez [dératisation à Châtenay-Malabry](/deratisation/chatenay-malabry).',
    ],
  },
  chiffres: [
    { valeur: '14 989 appartements', texte: 'à Châtenay-Malabry d’après l’Insee, soit près de neuf logements sur dix. Pour une fourmi, un immeuble réunit plusieurs abris possibles : le sol au pied du mur, les bacs des terrasses, les cloisons chauffées.', source: INSEE_CM },
    { valeur: '1 668 maisons', texte: 'dans la même commune. Une maison ajoute à la liste un cabanon, un muret ou un avant-toit, que son occupant est seul à pouvoir inspecter.', source: INSEE_CM },
    { valeur: '5 000 à 15 000', texte: 'individus dans une colonie de fourmi noire des jardins, au gré de la saison. Il lui faut donc un abri à sa mesure, et une simple fissure n’en est que la porte.', source: WIKI_LASIUS },
    { valeur: 'Mai et juin', texte: 'sont les mois où les charpentières ailées prennent surtout leur vol, avec quelques retardataires jusqu’en août. Elles quittent leur abri de bois, et c’est là qu’on le découvre.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Châtenay-Malabry : cinq paysages, cinq façons d’être à l’abri',
    intro: 'Du plateau de Malabry au vieux bourg posé sur sa crête, la ville change vite d’allure ; l’Insee y distingue quatorze îlots, d’Aulnay à Voltaire. Voici cinq photos d’endroits que chacun peut reconnaître. Aucune ne dit qu’il s’y trouve des fourmis. Elles servent à repérer, chez vous, ce qui offrirait un toit à une colonie.',
    zones: [
      {
        nom: 'Le lavoir du vieux Châtenay : un toit, des poteaux, des pieds de pierre',
        texte: 'Voilà un abri au sens strict : un grand toit de métal, des poteaux de bois sombre et, sous eux, des dés de pierre. Ce dernier détail mérite le détour. Le bois reste à l’écart de l’eau qui stagne au sol, donc il a moins de raisons de pourrir et de devenir un **logis pour charpentière**. Sur votre terrasse, regardez le pied de la pergola : posé sur un support, tout va bien ; enfoncé dans l’herbe, il se surveille.',
        photo: photoVille('chatenay-malabry', 'lavoir-vieux-chatenay.jpg', 'Le lavoir du vieux Châtenay : toit de métal sur des poteaux de bois à pieds de pierre, bassin, rochers et pelouse, devant des résidences claires', 'Le **lavoir** : un abri pour les lavandières d’hier, et une leçon de construction contre l’humidité du sol.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_de_Ch%C3%A2tenay.jpg'),
      },
      {
        nom: 'Le parc du Souvenir français : un kiosque et son soubassement',
        texte: 'Poteaux blancs, croisillons, petit toit de tuiles et jonquilles au premier plan. On s’y réfugie quand il pleut. Un abri de jardin privé rend le même service, à vous comme aux insectes. Ouvrez la porte du vôtre et regardez **sous le plancher** : feuilles sèches, sac de terreau entamé, carton oublié. Ce désordre tranquille, jamais dérangé de novembre à mars, compte davantage que les murs. Un coup de balai par saison suffit à le rendre moins accueillant.',
        photo: photoVille('chatenay-malabry', 'kiosque-souvenir-francais.jpg', 'Kiosque à poteaux de bois blancs et toit de tuiles, entre deux troncs, devant des immeubles clairs, avec des jonquilles sur la pelouse, parc du Souvenir français à Châtenay-Malabry', 'Le kiosque du **parc du Souvenir français** : dans un abri de jardin, l’endroit à vérifier se trouve sous le plancher.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kiosque_Parc_Souvenir_Fran%C3%A7ais_-_Ch%C3%A2tenay-Malabry_(FR92)_-_2023-03-19_-_1.jpg'),
      },
      {
        nom: 'Le ru d’Aulnay à l’arboretum : de petits tas de terre sombre',
        texte: 'Une rigole étroite file entre deux berges d’herbe, sous de grands arbres. À gauche, des monticules noirs parsèment la mousse. L’abri de qui ? Trop gros pour des fourmis de pelouse, ces tas font plutôt penser à des **taupinières**. L’erreur est sans conséquence. Dans une prairie, l’occupant du sous-sol ne vous doit rien et ne vous prend rien : que ce soit une taupe ou une fourmilière, on passe son chemin.',
        photo: photoVille('chatenay-malabry', 'ru-aulnay-arboretum.jpg', 'Le ru d’Aulnay dans une rigole étroite entre deux berges moussues, avec des monticules de terre sombre et de grands arbres, à l’arboretum de Châtenay-Malabry', 'Le **ru d’Aulnay** : ces monticules évoquent l’abri d’une taupe, pas celui d’une colonie de fourmis.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ru_d%27Aulnay_dans_l%27arboretum.jpg'),
      },
      {
        nom: 'La Butte-Rouge : une cité-jardin vue sur une photo ancienne',
        texte: 'Bandeaux de fenêtres, cage d’escalier vitrée, passage couvert sous l’immeuble, massifs et pelouse. La cité-jardin, élevée de 1931 à 1965, abrite un quart de la population de la commune, d’après Wikipédia. Dans un immeuble entouré de verdure, deux abris se font face : la terre du massif et la tiédeur des étages. Une file au rez-de-chaussée fait pencher pour le premier ; de minuscules fourmis pâles au troisième, en hiver, pour le second. **Dites l’étage** à votre gardien, cela compte.',
        photo: photoVille('chatenay-malabry', 'butte-rouge.jpg', 'Photographie ancienne en noir et blanc d’un immeuble de la Butte-Rouge à Châtenay-Malabry, avec sa cage d’escalier vitrée, un passage ouvert et des massifs devant une pelouse', 'La **Butte-Rouge** sur une photo ancienne : la terre d’un côté du mur, la chaleur de l’autre, deux abris bien différents.', 'Auteur inconnu', 'CC0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2tenay-Malabry_-_Cit%C3%A9-jardin_de_la_Butte-rouge_(3).jpg'),
      },
      {
        nom: 'Le Petit-Châtenay : pignons, balcons et dernier étage',
        texte: 'Au premier plan, un pignon blanc et ses tuiles ; derrière, des résidences à grands balcons et, tout au fond, un horizon d’arbres. Le vent circule à cette hauteur, mais une terrasse de dernier étage a ses recoins : l’arrière d’un bac, le dessous d’un caillebotis, l’angle où s’amassent les feuilles. Soulevez, balayez, regardez. Si de la **terre s’est accumulée** là où il ne devrait pas y en avoir, vous venez de trouver un abri possible.',
        photo: photoVille('chatenay-malabry', 'petit-chatenay.jpg', 'Pignon blanc et toits de tuiles devant des résidences à balcons et une ligne d’arbres, quartier du Petit-Châtenay à Châtenay-Malabry', 'Le **Petit-Châtenay** : même en hauteur, l’arrière d’un bac peut offrir un coin tranquille.', 'Kieffer92', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Angela.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à Châtenay-Malabry, quatre abris : la terre, la chaleur, le bois, la dalle',
    intro: 'Donnez-nous l’abri, nous devinons presque la fourmi. L’inverse fonctionne aussi, et c’est plus commode, car l’insecte se photographie mieux que son logis.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Son abri : la terre.** Pelouse, massif, pied de muret, joint creusé : elle se contente de ce que le jardin lui donne. L’ouvrière, brun-noir, atteint 3 à 5 mm. La reine peut y rester une vingtaine d’années sans se montrer. Dans une ville aussi plantée, cette espèce est la première à laquelle nous pensons au printemps, surtout au rez-de-chaussée. Elle entre pour manger, puis rentre chez elle : son domicile est dehors.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Châtenay, elle dîne parfois chez vous, mais loge au jardin.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Son abri : la chaleur.** Elle vit toute l’année dans les bâtiments chauffés, immeubles, résidences ou hôpitaux. Jaune pâle, longue de 1,5 à 2,5 mm, elle ne repart pas au jardin une fois le repas fini, puisqu’elle habite sur place. Un gel posé dans une seule salle de bains risque de ne toucher qu’une partie du problème. D’où notre insistance à visiter ce qui se trouve à côté, au-dessus et au-dessous.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une résidence de Châtenay, son abri est le bâtiment lui-même.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Son abri : un bois qui prend l’eau.** Poteau, appui de fenêtre, volet, poutre sous une fuite : elle y creuse et repousse la **sciure** au-dehors. L’ouvrière mesure 7 à 15 mm, la reine près de 19 mm. La proximité d’une forêt ne suffit pas à la faire entrer. Supprimez l’humidité et le logis perd son intérêt ; laissez-la, et une autre colonie pourra y trouver son compte.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : à Châtenay-Malabry, une menuiserie sèche ne lui offre pas de toit.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Son abri : la dalle ou le pavé.** Petite, brun foncé, elle s’installe aussi sous une pelouse. Chacun reste chez soi tant qu’un joint sépare la terrasse du salon. S’il a disparu, le chemin est court, quelques centimètres à peine. On répare alors le seuil après avoir traité la file, sans soulever toute la terrasse.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous une allée de Châtenay, son toit est en pierre et ne gêne personne.' },
      },
    ],
  },
  local: {
    titre: 'Où logent les fourmis à Châtenay-Malabry ? Quatre abris, et la façon de les rendre inhospitaliers',
    paras: [
      '**L’abri de terre.** On ne le supprime pas, et ce n’est pas le but. Au jardin, les fourmis aèrent le sol et recyclent les débris, rappelle l’université du Kentucky, qui réserve le traitement aux colonies gênantes. Ce que l’on peut faire, c’est l’éloigner : pas de paillis contre la façade, pas de lierre jusqu’à la fenêtre. L’université de Californie donne le même conseil. Une bande nette au pied du mur ne ruine pas un massif, et vous dit tout de suite si une file la traverse.',
      '**L’abri de chaleur.** On ne va pas couper le chauffage. En revanche, on peut retirer ce qui rend la cachette confortable : le jour autour d’un tuyau, la plinthe qui bâille, les miettes sous l’électroménager. En appartement, ce travail se fait à plusieurs. Un logement impeccable collé à un logement qui ne sait rien du problème reste exposé. Le premier pas consiste à **demander aux voisins**, sans reproche, s’ils voient eux aussi de petites fourmis claires.',
      '**L’abri de bois.** Celui-là se soigne à la cause. Une gouttière qui déborde, une jardinière qui goutte, un poteau en terre : tant que l’eau arrive, le bois se dégrade. Deux jours après une averse, faites le tour et notez ce qui reste sombre. Un tournevis dira le reste. Une planche qui résiste n’a pas besoin de produit, une planche qui cède a besoin d’un regard, puis sans doute d’un artisan.',
      '**L’abri de pierre.** Dalles, pavés, marches et margelles gardent la tiédeur du soir et laissent la terre en paix. Une colonie peut y vivre à deux pas de la table sans que vous vous en aperceviez. Avant de tout jointoyer, vérifiez que quelqu’un en sort et prend la direction de la maison. Pour savoir ce qui se passe sous la pierre, du couvain à la reine, ouvrez [notre article sur la vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Châtenay-Malabry (92290) : localiser l’abri, puis le vider',
    etapes: [
      { t: 'Deviner l’abri à distance', x: 'Envoyez une photo de la fourmi à côté d’une règle, avec l’étage et la pièce. Ces trois éléments orientent déjà vers la terre, la chaleur, le bois ou la dalle. Le devis ne coûte rien. Un appartement est traité **dès 120 € TTC** ; maison, jardin et local professionnel, sur devis ([tarifs](/tarifs/fourmis)).' },
      { t: 'Le confirmer sur place', x: 'Le technicien vérifie l’espèce et suit la file dans les deux sens : vers la nourriture, puis vers le nid. Il soulève ce qui se soulève, sonde ce qui paraît mou, et regarde dehors lorsque la piste passe sous une porte.' },
      { t: 'Y faire entrer l’appât', x: 'Un **gel professionnel** adapté à l’espèce est déposé près du trajet. Les ouvrières le rapportent au nid et à la reine. Lorsque l’abri est accessible, bac, boiserie ou dalle mobile, un traitement ciblé peut s’y ajouter. L’applicateur est titulaire du **Certibiocide**.' },
      { t: 'Le rendre moins confortable', x: 'Un recul est en général perceptible sous **48 h**, plusieurs semaines étant parfois nécessaires pour toute la colonie. Viennent ensuite le contrôle, un second passage si besoin, le colmatage des accès et l’attestation. Garantie d’**un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Châtenay-Malabry (92290) : cinq situations types, cinq abris à trouver',
    cas: [
      { t: 'Le cabanon et ses sacs de terreau', x: 'Situation type : des fourmis noires entrent dans la cuisine d’une maison, toutes par le même angle. Dehors, un cabanon appuyé au mur, et derrière lui des sacs éventrés. On traite la file, on déplace les sacs, on dégage le mur. L’abri avait été fourni sans le vouloir.' },
      { t: 'Le chauffe-eau du deuxième étage', x: 'Situation type : pas de jardin, pas de terrasse, mais des points jaunes autour d’un appareil tiède. Nous évoquons la pharaon, demandons à voir l’étage du dessus et celui du dessous, et proposons au gestionnaire une visite commune plutôt qu’un traitement isolé.' },
      { t: 'La lucarne au joint fatigué', x: 'Situation type : en mai, deux insectes ailés de belle taille se cognent à la vitre d’une chambre sous le toit. Au bas du cadre, une auréole et un peu de poudre. L’exterminateur confirme l’espèce, traite la boiserie, puis vous oriente vers un couvreur pour l’infiltration.' },
      { t: 'Les marches de l’entrée', x: 'Situation type : trois marches de pierre, de fins cratères de sable, et une file qui commence à passer sous la porte. La colonie est sous l’escalier, hors d’atteinte sans gros travaux. Le gel, lui, y entre très bien, emporté par les ouvrières. Le bas de porte sera changé ensuite.' },
      { t: 'La jardinière montée au salon', x: 'Situation type : un bac passé de la terrasse au séjour pour l’hiver. Au bout de quelques jours, des fourmis se promènent sur le tapis. L’abri a changé d’adresse avec ses occupantes. Le bac ressort sur une bâche, puis reçoit un traitement ciblé si le nid s’y trouve.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis en location à Châtenay-Malabry : l’abri est-il dans votre logement ou dans l’immeuble ?',
    paras: [
      'Posée ainsi, la question aide à savoir à qui écrire. Si l’abri tient à un défaut du logement, fenêtre qui fuit, plinthe décollée, tuyau mal entouré, le **propriétaire** est concerné. L’article 6 de la loi du 6 juillet 1989 exige de lui un logement décent, et la présence de nuisibles s’y oppose, d’après service-public.fr. Un message daté, avec la pièce et une image, vaut mieux qu’un appel sans trace.',
      'Si l’abri est votre jardinière ou votre réserve de croquettes, la remarque pourra vous revenir : l’entretien ordinaire est à la charge de l’occupant. Entre les deux, tout se discute. L’**ADIL** aide gratuitement à y voir clair, et le conciliateur de justice accompagne ceux qui n’arrivent plus à s’entendre.',
      'Si l’abri est dans une gaine, une cave ou un massif commun, le **syndic** ou l’organisme gestionnaire doit être prévenu. À Châtenay-Malabry, 5 143 ménages occupent un logement HLM loué vide, selon l’Insee. La désinsectisation des parties communes entre dans les charges récupérables. Notre article [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie) détaille ces situations une par une.',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’un traitement contre les fourmis à Châtenay-Malabry ?', a: 'Pour un appartement, le tarif part de **120 € TTC**. Une maison, un jardin ou un local demandent un devis gratuit, car l’accès au nid change le travail. Une photo de l’insecte et une autre de l’endroit où il disparaît nous suffisent en général pour l’établir.' },
    { q: 'La forêt de Verrières envoie-t-elle des fourmis charpentières dans les maisons ?', a: 'Rien ne permet de l’affirmer. Une charpentière choisit un bois humide ou abîmé, où qu’il soit. Une maison en lisière dont les menuiseries sont saines n’a pas plus à craindre qu’une autre. Occupez-vous de vos volets et de vos gouttières, et laissez la forêt à sa place.' },
    { q: 'Le vent du plateau de Malabry éloigne-t-il les fourmis ?', a: 'Nous n’avons aucune raison de le croire. Le nom évoque peut-être un lieu exposé, mais une colonie vit sous terre, sous une dalle ou dans un bâtiment, là où le vent n’entre pas. Un balcon balayé par les rafales garde toujours un angle calme derrière un bac.' },
    { q: 'J’habite la cité-jardin de la Butte-Rouge : qui dois-je prévenir ?', a: 'Votre gardien ou l’organisme gestionnaire, par écrit, avec le bâtiment, l’étage et la date. Si plusieurs voisins sont touchés, faites partir vos signalements la même semaine. Nous pouvons traiter un appartement seul, mais une gaine ou un pied de façade commun appellent une décision du gestionnaire.' },
    { q: 'Faut-il s’inquiéter des monticules de terre dans mon jardin de Châtenay ?', a: 'Pas pour la maison. De gros tas sombres font penser à une taupe, un petit cône de sable entre deux pavés à une fourmi. Dans une pelouse, l’un comme l’autre gênent surtout la tondeuse. Appelez-nous si des insectes passent le seuil, pas avant.' },
    { q: 'Le ru de Châtenay coule sous terre : favorise-t-il les fourmis ?', a: 'Nous ne pouvons pas l’établir, et un ru enterré ne prouve rien à lui seul. Si une boiserie est mouillée chez vous, une gouttière, un joint ou de la condensation sont des causes plus proches. Faites chercher l’origine de l’eau, puis montrez-nous où circulent les insectes.' },
    { q: 'Je viens d’emménager dans un quartier neuf de Châtenay-Malabry : puis-je déjà avoir des fourmis ?', a: 'Oui, un logement neuf n’est pas une exception. Dans la commune, près d’une résidence principale sur cinq a été achevée entre 2006 et 2020, selon l’Insee. Terrasses, bacs et massifs offrent des abris dès le premier été. Regardez les joints de baie et les tuyaux ; une réserve peut encore être adressée au constructeur.' },
    { q: 'Mon abri de jardin est plein de fourmis : dois-je le démonter ?', a: 'Non, commencez par le vider et balayer sous ce qui traîne. Regardez ensuite si elles viennent du sol ou d’une paroi. Du sol, vous pouvez les laisser. D’une planche molle avec de la sciure à son pied, appelez-nous : la paroi sera sondée avant toute décision.' },
    { q: 'Les fourmis passent-elles l’hiver dans la maison pour se mettre au chaud ?', a: 'La fourmi pharaon, oui : elle vit toute l’année dans les bâtiments chauffés. Une fourmi noire du jardin a son nid dehors, même si elle peut se montrer à l’intérieur dès les premiers jours doux. Une file en plein mois de janvier mérite donc que l’on identifie l’espèce.' },
    { q: 'Si je détruis le nid au jardin, les fourmis viendront-elles dans la maison ?', a: 'Ce n’est pas certain, mais un coup de pelle n’atteint pas forcément la reine et vous fait perdre la piste. Laissez le nid s’il ne gêne pas. S’il alimente une file vers la cuisine, un traitement par appât vise la colonie sans retourner la pelouse.' },
    { q: 'Le tramway longe mon immeuble : ses vibrations dérangent-elles les fourmis ?', a: 'Nous n’avons aucune donnée sérieuse sur ce point. La ligne 10 traverse la commune depuis 2023, et cela ne change ni le traitement, ni le devis. Regardez plutôt la bande plantée au pied de votre façade et l’état des joints côté avenue.' },
    { q: 'Avec des enfants qui jouent dans le jardin, traitez-vous la pelouse ?', a: 'Non, nous évitons de traiter une pelouse où les fourmis vivent sans gêner la maison. Lorsqu’un nid pose problème contre la façade, l’intervention se limite à cet endroit. Le technicien vous montre où il a travaillé, et vous dit combien de temps laisser la zone au calme.' },
    { q: 'Où placez-vous l’appât quand on a un chien ou un chat ?', a: 'Dans une fente, derrière un élément fixe ou dans un support fermé, jamais près de la gamelle. Dites-nous où l’animal dort et où il fouille. Rangez aussi les croquettes dans une boîte : ce repas en libre-service concurrence le gel et prolonge l’attente.' },
    { q: 'Pourquoi un insecticide en bombe ne vide-t-il pas l’abri ?', a: 'Parce qu’il ne l’atteint pas. L’université de Californie explique qu’il tue les ouvrières visibles, tandis que le nid demeure. Quant aux fumigènes automatiques, l’université du Kentucky constate qu’ils n’atteignent pas les insectes cachés. Dans les deux cas, vous traitez la rue et non le logement.' },
    { q: 'Combien de temps faut-il pour vider une fourmilière ?', a: 'Il faut compter plusieurs semaines pour une colonie entière, selon l’université de Californie. La baisse est en général visible sous **48 h**, puis nette au bout de 5 à 10 jours. Ne concluez pas trop tôt, dans un sens ou dans l’autre : une file clairsemée continue de transporter l’appât.' },
    { q: 'Peut-on condamner l’abri juste après la pose du gel ?', a: 'Non, il faut laisser le passage ouvert quelque temps. Si vous le bouchez, les ouvrières ne pourront plus rentrer avec l’appât, ou chercheront une autre issue. Le colmatage vient après, quand la circulation a cessé. Le technicien vous indiquera le bon moment lors du contrôle.' },
    { q: 'Avez-vous des créneaux en urgence à Châtenay-Malabry ?', a: 'Oui, sept jours sur sept, au **07 68 07 72 19**. Dites-nous s’il s’agit d’une volée d’ailées dans une chambre, d’une cuisine de restaurant ou d’un nid au fond du jardin : le traitement ne presse pas de la même façon. Une photo envoyée pendant l’appel nous aide à choisir.' },
    { q: 'Que couvre la garantie d’un an ?', a: 'Les zones que nous avons traitées, si des fourmis y reviennent dans les douze mois. Elle ne porte pas sur la fuite, le joint ou la planche qui leur servaient d’abri. C’est pourquoi nous vous les montrons : ce qui n’est pas réparé peut accueillir la colonie suivante.' },
    { q: 'Dans quelles communes voisines traitez-vous les fourmis ?', a: 'Dans toutes les communes limitrophes. [Sceaux](/fourmis/sceaux) et [Antony](/fourmis/antony) ont chacune leur page ; Le Plessis-Robinson, Bièvres et Verrières-le-Buisson sont desservies de la même façon, avec le même devis gratuit. Donnez-nous l’adresse exacte si vous habitez au bord de la forêt.' },
    { q: 'Où apprendre à reconnaître les fourmis de la région ?', a: 'La page [fourmis d’Île-de-France](/fourmis) présente les espèces avec leurs photos, et l’outil [identifier un nuisible](/identifier-nuisible) convient si vous doutez même que ce soit une fourmi. Mesurez, regardez la couleur, notez l’étage. Trois indices valent mieux qu’une recherche au hasard.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_CM,
    WIKI_CM,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Châtenay-Malabry (92290) : l’abri d’abord, en 7 points',
      points: [
        '**Au ras du sol, au printemps** : l’abri est sans doute au jardin, dans la terre.',
        '**En étage, en plein hiver** : pensez à la chaleur du bâtiment, donc à la pharaon.',
        '**Avec de la sciure** : cherchez un bois mouillé, et l’eau qui l’atteint.',
        '**Entre deux dalles** : laissez faire, sauf si la file passe la porte.',
        '**L’appât** entre dans l’abri sans que l’on ait à le démolir.',
        '**Budget** : dès 120 € TTC en appartement, devis gratuit pour le reste ([tarifs](/tarifs/fourmis)).',
        '**Après la visite** : garantie d’un an sur les zones traitées, attestation remise.',
      ],
    },
    barometre: 'Les abris décrits ici ne sortent pas de notre imagination : bois humide, bâtiments chauffés, pelouses et dalles figurent dans les fiches d’universités et d’encyclopédies citées plus bas. Pour la commune, nous nous appuyons sur l’Insee et geo.api.gouv.fr. Leurs nombres parlent de logements et d’habitants, jamais de fourmilières.',
    interventionNote: 'Des insectes ailés quittent un mur ou une boiserie ? Lisez [que faire face aux fourmis volantes](/blog/fourmis-volantes-maison) sans attendre. Notre façon de travailler est exposée sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Châtenay-Malabry : à chaque abri son outil',
      intro: 'Un traitement ne se pose pas au même endroit selon que la colonie dort sous une dalle ou derrière un radiateur.',
      items: [
        { t: 'Abri lointain : le gel fait le trajet', x: 'Quand le nid est sous la pelouse ou quelque part dans l’immeuble, les ouvrières se chargent de la livraison. Nous plaçons l’appât près de leur passage, à couvert.' },
        { t: 'Abri partagé : plusieurs points d’appât', x: 'Dans un immeuble, le traitement s’étend aux pièces et aux logements reliés. L’élimination de la colonie dépend alors de l’accord de chacun.' },
        { t: 'Abri à portée : agir dedans', x: 'Boiserie creusée, bac, dalle qui se soulève : un produit ciblé, appliqué au bon endroit, complète l’appât et raccourcit l’attente.' },
        { t: 'Porte de l’abri : la fermer', x: 'Bas de porte, fenêtre, tour de tuyau ou de câble. L’université du Kentucky recommande ce calfeutrage, que nous réalisons en fin de parcours.' },
        { t: 'Abri imaginaire : ne pas s’acharner', x: 'Asperger un tas de terre au fond du parc ne règle rien dans la cuisine. Sans file entre les deux, nous n’intervenons pas.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Châtenay-Malabry : ce que vous attendez d’un professionnel, et ce qu’il vous doit',
      items: [
        { t: 'Une explication', x: 'Pourquoi elles logent ici, et pas chez le voisin. Vous devez pouvoir la répéter à votre propriétaire.' },
        { t: 'Un tri', x: 'Certaines colonies ne méritent aucun produit. Un technicien sérieux sait déconseiller un traitement inutile.' },
        { t: 'Une compétence', x: 'Le Certibiocide atteste d’une formation à l’usage des biocides. Tous nos intervenants le possèdent.' },
        { t: 'Un devis lisible', x: 'Gratuit et écrit, il indique les pièces et les extérieurs pris en compte.' },
        { t: 'Une limite claire', x: 'Nous désinsectisons. Le toit, la gouttière et la fenêtre appartiennent à d’autres métiers, que nous vous conseillons d’appeler.' },
        { t: 'Une venue discrète', x: 'Fin de journée, samedi, voiture banalisée si vous préférez. Le quartier n’a pas à savoir.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Châtenay-Malabry : chercher l’abri sans le retourner',
      faire: [
        'Suivre la file **vers la sortie**, pas seulement vers le sucre.',
        'Mesurer une ouvrière avec une **règle**.',
        'Soulever **un pot, un seau, un paillasson** et regarder dessous.',
        'Noter les bois **encore sombres** deux jours après la pluie.',
        'Demander à l’étage **du dessous** s’il a vu la même chose.',
      ],
      eviter: [
        'Verser de l’**eau bouillante** contre une façade.',
        'Retourner la **terrasse** dalle après dalle.',
        'Rentrer un **bac** de l’extérieur sans l’avoir inspecté.',
        'Peindre ou mastiquer **par-dessus** des trous dans le bois.',
        'Enfumer le **cabanon** en espérant chasser la reine.',
      ],
      note: 'Si l’abri vous échappe, ce n’est pas un problème : une file bien vivante suffira au technicien. En attendant, notre guide [fourmis de cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous aide à protéger les placards.',
    },
    tarifsIntro: 'Le prix dépend de l’espèce, des pièces concernées et de l’accès à l’abri : une file au ras d’une plinthe ne demande pas le même travail qu’une lucarne. À Châtenay-Malabry, un appartement se traite dès 120 € TTC, et tout autre bâtiment reçoit un devis gratuit.',
    garantie: {
      titre: 'Un an de garantie à Châtenay-Malabry : si l’abri est de nouveau occupé',
      paras: [
        'Une cuisine, un bord de terrasse, une boiserie ont été traités ? Ces zones sont couvertes pendant un an. Si des fourmis s’y installent de nouveau, prévenez-nous : le technicien reprend l’examen, compare avec la première visite et complète le traitement.',
        'Nous vous demanderons ce qui a changé entre-temps. Un joint posé, un bac déplacé, une gouttière réparée : ces petites choses pèsent sur le résultat. Celles qui n’ont pas été faites aussi. La garantie porte sur notre travail contre l’insecte, pas sur l’état du bâtiment.',
      ],
    },
    pros: {
      titre: 'Résidences, hôtels, commerces et bureaux de Châtenay-Malabry : les recoins à ne pas négliger',
      intro: 'Un bâtiment professionnel a ses propres cachettes, que personne ne se sent chargé de nettoyer. En désigner le responsable est déjà une mesure contre les fourmis.',
      items: [
        { t: 'Bailleurs et copropriétés', x: 'Local à vélos, gaines, pied d’immeuble planté : une visite d’ensemble au printemps en apprend davantage que dix signalements isolés. Une attestation est remise après traitement.' },
        { t: 'Hôtels', x: 'L’Insee en compte deux, pour 199 chambres. Bagagerie, office et terrasse s’inspectent aux heures creuses, chambre par chambre si une fourmi pâle est signalée.' },
        { t: 'Restaurants et commerces alimentaires', x: 'Dessous de comptoir, pied d’étagère, arrière de chambre froide. Nous intervenons hors service, et l’attestation sert au dossier prévu par le règlement (CE) 852/2004.' },
        { t: 'Bureaux, foyers et Ehpad', x: 'Cuisine partagée, bacs à plantes, salon chauffé toute l’année : trois abris ou garde-manger à vérifier avant même de songer à la façade.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Châtenay-Malabry : cinq abris à supprimer sans se fatiguer',
      items: [
        { t: 'Le paillasson d’hiver', x: 'Terre et feuilles s’accumulent dessous. Secouez-le, balayez le seuil, regardez le bas de porte.' },
        { t: 'Les pots vides', x: 'Empilés contre un mur, ils ne servent qu’aux insectes. Rangez-les à l’envers, à l’écart de la maison.' },
        { t: 'Le feuillage collé au crépi', x: 'Taillez jusqu’à voir le mur. Le rosier s’en remettra, et la fenêtre perdra une passerelle.' },
        { t: 'Le dessous du lave-vaisselle', x: 'Chaud, humide, jamais balayé. Retirez la plinthe basse deux fois par an et passez l’aspirateur.' },
        { t: 'Le bois en attente', x: 'Planches et bûches se stockent surélevées, sous un toit, loin de la porte de la cuisine.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Châtenay-Malabry (92290) : quand l’abri est dans la chambre ou dans la réserve',
      paras: [
        'Trois scènes justifient de nous appeler sans attendre le lendemain : des ailées qui sortent par dizaines d’un mur, une file dans une chambre d’enfant, des fourmis dans un local où l’on prépare des repas. Pour ces **urgences**, une seule ligne, le **07 68 07 72 19**, y compris le dimanche.',
        'Si un plafond ou une poutre fléchit, éloignez-vous et appelez d’abord un professionnel du bâtiment : la solidité passe avant l’insecte. Notre **exterminateur** interviendra ensuite. Dans les autres cas, fermez la pièce, gardez deux spécimens dans un pot et ne démontez rien.',
      ],
    },
    mairieNote: 'Les fourmis d’un parc ou d’une allée de Châtenay-Malabry n’appellent pas de signalement. Pour un logement loué, écrivez au bailleur ou au syndic. En cas de bâti dégradé et de silence prolongé, la mairie saura vous dire quel service peut constater la situation.',
  },
}

export default fiche
