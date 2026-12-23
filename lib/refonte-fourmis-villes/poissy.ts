// Fourmis à Poissy (78300), refonte du 23/12/2026. Fil de la page : la mesure (une règle d’écolier pour distinguer les espèces, puis
// l’écart, la durée, la dose). La page souris de la ville suit un autre fil (l’immeuble étage par étage).
// Faits sur la ville : geo.api (78498 : 40 983 habitants, 12,88 km²), Insee RP 2023 (19 344 logements, 15 948 appartements, 3 058 maisons,
// 6 021 résidences principales de 3 pièces soit 33,3 %, 624 d’avant 1919, 41,6 % de propriétaires, 2 hôtels et 99 chambres) et article
// Wikipédia du dossier derat-blocs (méandre, forme du territoire, plateau, îles, zone rouge de Migneaux, pavillons de brique et de
// meulière, cité-jardin, travaux de 1959, hameaux, activités au nord, climat, communes limitrophes).
// Limitrophe avec page fourmis : Saint-Germain-en-Laye. Page /fourmis/yvelines absente.
// Écartés : comparaison des résidences secondaires (fausse dans l’article), sites pollués, terrain sous-miné (sans lien établi avec les
// fourmis), projets routiers et de tramway, nom de l’industriel, quartier exact de l’avenue du Cep, fourmis dans un lieu nommé.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('78498', 'Poissy')
const INSEE_POI = { label: 'Insee, dossier complet, Poissy (78498) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78498' }
const WIKI_VILLE = wiki('Poissy', 'situation dans le méandre de la Seine, relief, îles, risque d’inondation, climat, pavillons et cité-jardin, travaux du centre, hameaux, zones d’activités, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Prenez une règle d’écolier. Deux millimètres et jaune pâle, quatre millimètres et presque noire, un centimètre et trapue : ce ne sont pas trois tailles de la même fourmi, ce sont trois espèces, avec trois nids et trois traitements. À Poissy, nous mesurons avant de poser quoi que ce soit, et vous pouvez commencer dès maintenant sur votre plan de travail.',
  societe: {
    titre: 'Société de désinsectisation à Poissy (78300) : mesurer la fourmi avant de la traiter',
    paras: [
      '« Elles sont petites et noires » : la description est courante, et elle ne suffit pas. Une photo prise à côté d’une règle ou d’une pièce en dit bien plus. La longueur écarte des espèces, l’espèce indique le nid, le nid décide du traitement. Une **société de désinsectisation** qui poserait le même gel partout à Poissy aurait tort dans une partie des cas, et vous paieriez pour un appât que personne n’a mangé.',
      'La ville s’étire sur environ **huit kilomètres**, du nord-est au sud-ouest, entre la Seine et la forêt de Saint-Germain (Wikipédia). Elle compte **40 983 habitants** et **19 344 logements**, dont **15 948 appartements** et **3 058 maisons** (Insee, 2023). Un deux-pièces au-dessus d’une boutique, une maison de meulière et une ferme isolée du sud n’ont ni les mêmes murs ni les mêmes alentours. L’instrument de mesure, lui, reste valable partout.',
      'Nos techniciens **Certibiocide** viennent de Saint-Maurice, sept jours sur sept, y compris le soir et le week-end. Ils interviennent aussi quand la bestiole n’est pas une fourmi : un insecte plat et brun sous le réfrigérateur relève de la page [cafards à Poissy](/cafards/poissy), des boutons au réveil de la page [punaises de lit à Poissy](/punaises-de-lit/poissy). Au moindre doute, envoyez l’image, nous vous orienterons vers la bonne.',
    ],
  },
  chiffres: [
    { valeur: '6 021', texte: 'résidences principales de Poissy sont des trois-pièces, soit une sur trois (Insee, 2023). Quelle que soit la surface, l’inspection commence par les deux pièces où l’on trouve de l’eau : la cuisine et la salle de bains.', source: INSEE_POI },
    { valeur: '3 058 maisons', texte: 'à Poissy, contre 15 948 appartements (Insee, 2023). Pour les premières, la mesure se prend aussi dehors, au pied des murs et sous l’abri à bois.', source: INSEE_POI },
    { valeur: '1,5 à 2,5 mm', texte: 'pour une ouvrière de fourmi pharaon : la plus petite des quatre fourmis de cette page. Posée sur une règle, elle tient entre deux ou trois graduations.', source: WIKI_PHARAON },
    { valeur: '28 ans et 8 mois', texte: 'pour une reine de fourmi noire observée en laboratoire. Dans la vie courante, comptez environ vingt ans. Attendre qu’une colonie s’éteigne d’elle-même n’est donc pas un plan.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Poissy : cinq endroits où sortir la règle',
    intro: 'Au nord, des terrains bas au bord de l’eau ; au sud, un plateau dans le prolongement de la forêt de Marly (Wikipédia). Entre les deux, des murs de tous les âges. Pour chaque décor, nous vous disons ce que nous mesurons : un joint, un écart, une hauteur de feuillage. Aucun de ces lieux n’est cité parce qu’il serait infesté.',
    zones: [
      {
        nom: 'Autour de l’ancien prieuré : la largeur d’un joint de pavé',
        texte: 'Passé le porche de la porterie, une cour pavée rejoint un muret de pierre. Des pavés sont faits pour bouger un peu, et leurs joints se vident avec les années. Dans une cour privée du vieux centre, un joint creux donne à une fourmi des gazons ou à une noire un endroit où s’installer. Est-ce à traiter ? Mesurez la distance entre le petit tas de terre et votre porte. Au milieu de la cour, laissez faire. Contre le seuil, observez le soir si des ouvrières passent dessous.',
        photo: photoVille('poissy', 'porterie.jpg', 'La porterie de l’ancien prieuré de Poissy, bâtiment de pierre avec un passage voûté et une cour pavée', 'La **porterie du prieuré** et ses pavés : dans une cour de ce type, nous regardons si les joints creux s’arrêtent avant la porte.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Poissy_-_Porterie01.jpg'),
      },
      {
        nom: 'La rue de la Tournelle : l’écart entre le lierre et la fenêtre',
        texte: 'La rue descend entre un long rempart de pierre et des maisons, dont l’une disparaît sous le feuillage. C’est joli, et cela pose une question de quelques centimètres. Un rameau qui touche un volet ou une gouttière forme un pont, et la file se passe du sol. Il n’est pas utile d’arracher la plante. Dégagez un cadre net autour de chaque ouverture, assez large pour que rien ne se touche les jours de vent, puis vérifiez au printemps que le vide existe toujours.',
        photo: photoVille('poissy', 'rempart-lierre.jpg', 'Long rempart de pierre le long d’une rue en pente, face à une maison couverte de lierre, à Poissy', 'Rue de la **Tournelle**, un rempart d’un côté, une façade végétale de l’autre : l’écart entre feuille et volet est la mesure qui compte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Tournelle_-_Poissy_(FR78)_-_2025-07-12_-_1.jpg'),
      },
      {
        nom: 'Le parc Meissonier et les jardins : l’épaisseur du paillis',
        texte: 'Une roseraie, des massifs, une pièce d’eau : le parc Meissonier montre ce qu’une terre travaillée et arrosée peut donner. Chez vous, un rosier planté contre la maison demande un peu de recul. Un paillage épais garde le sol frais et masque les allées et venues au pied du mur. L’université de Californie recommande d’éloigner la végétation et le paillis des façades. Gardez donc votre paillis pour le milieu du massif, et laissez le bord nu, bien visible.',
        photo: photoVille('poissy', 'roseraie.jpg', 'La roseraie du parc Meissonier à Poissy, avec ses arceaux couverts de roses', 'La **roseraie du parc Meissonier** : au jardin, les fourmis travaillent le sol. Ce sont les massifs collés à la maison qui méritent un regard.', 'Stefi123', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1070315_roseraie_au_parc_Meissonier.JPG'),
      },
      {
        nom: 'Les bords de Seine et Migneaux : le temps de séchage d’un bois',
        texte: 'L’île de Migneaux, seule île habitée de la commune, est classée parmi les zones les plus exposées aux inondations (Wikipédia). Après une montée des eaux, la bonne mesure n’est pas en millimètres mais en semaines : combien de temps un bas de porte, un ponton ou un plancher met-il à sécher ? Un bois qui reste gorgé d’eau peut attirer la charpentière. Aérez, démontez ce qui se démonte, puis contrôlez à la belle saison. Un bois redevenu dur ne l’intéresse plus.',
        photo: photoVille('poissy', 'ancien-pont.jpg', 'Les trois arches subsistantes de l’ancien pont de Poissy, reflétées dans la Seine, avec une maison au bord de l’eau', 'Les trois arches de l’**ancien pont** et une construction à fleur de berge : près de l’eau, nous sondons les bois bas avant de parler de fourmis.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Poissy_-_Ancien_pont01.jpg'),
      },
      {
        nom: 'Les résidences à balcons : la hauteur ne protège pas de tout',
        texte: 'Avenue du Cep, les balcons s’empilent au-dessus d’une voie plantée d’arbres. Au premier niveau, un feuillage proche ou une plante grimpante peut conduire une fourmi noire jusqu’à un bac à fleurs. Plus haut, l’explication change : si l’insecte mesure à peine deux millimètres et vit chez vous en janvier, il habite sans doute l’immeuble. La règle tranche alors entre deux enquêtes, l’une sur le balcon, l’autre autour des tuyaux, et évite de traiter le mauvais côté de la vitre.',
        photo: photoVille('poissy', 'avenue-arbres.jpg', 'Grande avenue bordée d’arbres et de résidences à balcons, à Poissy', 'L’**avenue du Cep**, ses arbres et ses balcons : selon la taille de la fourmi, nous commençons par la jardinière ou par la gaine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Cep_-_Poissy_(FR78)_-_2025-07-12_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis de Poissy, de la plus discrète à la plus imposante : le tableau des tailles',
    intro: 'La taille seule ne fait pas une identité, mais elle élimine vite les mauvaises pistes. Attrapez une ouvrière avec un morceau de ruban adhésif transparent, collez-la sur une feuille quadrillée et photographiez le tout. Quatre portraits vous attendent, celui de la charpentière étant le seul qui se lit de loin.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger) : 3 à 5 mm',
        texte: 'Environ la largeur d’une lentille. Brun foncé à noire, elle avance en file régulière et ne cache pas ses intentions : elle veut du sucre. Son nid se trouve dehors, dans la terre, sous une dalle ou au bord d’un mur, avec **5 000 à 15 000** habitantes selon la saison. Si la vôtre dépasse six millimètres, ce n’est probablement pas elle ; si elle en fait deux et tire sur le jaune, non plus.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : celle que l’on mesure le plus facilement sur un plan de travail pisciacais, en avril.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis) : 1,5 à 2,5 mm',
        texte: 'Une poussière qui marche. Son jaune pâle se confond avec un joint de carrelage, et la file se devine mieux en lumière rasante. Elle passe l’année entière dans les **bâtiments chauffés** : immeubles, hôpitaux, résidences. Le jardin n’est pas son affaire. Parce qu’elle est minuscule, on la sous-estime et on la vaporise ; or l’aérosol n’atteint que les ouvrières de sortie. L’appât, lui, entre avec elles.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une résidence de Poissy, zoomez avec le téléphone avant de conclure à un moucheron.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda) : 7 à 15 mm',
        texte: 'Avec elle, la règle devient presque inutile. L’ouvrière peut atteindre un centimètre et demi, et la reine environ **19 mm**. Elle creuse ses galeries dans un bois **humide ou dégradé**, et la sciure qu’elle en évacue tombe au pied de la boiserie. Mesurez donc aussi le tas au sol, balayez-le, et voyez s’il se reforme. Les individus ailés prennent leur envol principalement en mai et en juin, parfois en août.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : plus d’un centimètre sur un volet de Poissy, et le bois mérite d’être sondé.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium) : petite et brun foncé',
        texte: 'Pour elle, rangez la règle : le lieu renseigne mieux que la taille. **Pelouse, dalle, pavé** : voilà son domaine. On la confond avec une noire des jardins, sans conséquence dehors, puisqu’il n’y a rien à y traiter. Sur un seuil, en revanche, l’erreur coûte du temps : l’appât doit convenir à l’espèce présente. Une photo nette de côté permet de trancher.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, **fourmi des gazons** : entre deux dalles d’un jardin pisciacais, elle peut vivre sa vie.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui se mesure autour d’un logement de Poissy, et ce qui ne se mesure pas',
    paras: [
      '**L’âge des murs.** Seules **624** résidences principales datent d’avant 1919 (Insee, 2023). Plus parlante est la suite : dans les quartiers situés entre le fleuve et la ligne de Grande Ceinture, inaugurée en 1881, se sont élevés des pavillons de brique et de meulière, pour l’essentiel en rez-de-chaussée, et une cité-jardin avenue Robespierre en témoigne encore (Wikipédia). De plain-pied, la cuisine est au niveau du jardin. Le trajet d’une fourmi s’y compte en pas, et le seuil devient la pièce maîtresse.',
      '**La hauteur des immeubles.** À partir de 1959, de grands travaux ont transformé le centre, et des logements sociaux ont suivi dans les années 1960 (Wikipédia). Dans un collectif, la question n’est plus « quelle distance jusqu’à la pelouse ? » mais « combien de cloisons traversées ? ». Une gaine verticale relie des cuisines qui ne se connaissent pas. C’est pourquoi nous demandons toujours ce que voient le voisin du dessus et celui du dessous.',
      '**La saison.** Poissy se situe dans une zone de transition entre climat océanique et climat océanique altéré, avec un printemps peu arrosé et un hiver froid (Wikipédia, d’après Météo-France). La fourmi des jardins vit au rythme du dehors. La pharaon vit au rythme du chauffage. Un thermomètre d’intérieur explique donc sa présence mieux qu’un bulletin météo, et le calendrier aide à séparer les deux.',
      '**Ce que personne ne mesure.** Au sud de la RD 113, l’habitat se limite aux hameaux de Béthemont et de la Bidonnière et à quelques fermes isolées (Wikipédia). Y a-t-il plus de fourmis là-bas qu’au centre ? Aucun recensement ne le dit. Dehors, elles aèrent le sol et recyclent les débris, note l’université du Kentucky. Nous ne traitons que celles qui entrent ou qui abîment, et l’article sur [la vie d’une colonie de fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) vous dira pourquoi.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Poissy (78300) : quatre étapes, quatre mesures',
    etapes: [
      { t: 'La taille de l’insecte', x: 'Une photo sur WhatsApp, l’insecte posé près d’une pièce ou d’une règle, et la pièce où il a été vu. Vous pouvez aussi décrire la scène au **07 68 07 72 19**. Nous annonçons l’espèce probable et le prix : **dès 120 € TTC** en appartement, devis gratuit pour une maison, un hôtel ou un local. Les éléments du calcul sont présentés sur la page [prix du traitement des fourmis](/tarifs/fourmis).' },
      { t: 'La longueur du trajet', x: 'Sur place, le technicien suit les ouvrières dans les deux sens. Il repère l’endroit où elles mangent, celui où elles boivent et celui où elles disparaissent. Il mesure du regard ce qui les sépare : trois carreaux, un étage, une terrasse. Plus la distance est courte, plus le nid a de chances d’être accessible.' },
      { t: 'La dose de gel', x: 'Quelques gouttes, pas un cordon. Le **gel appât professionnel**, choisi pour l’espèce identifiée, est réparti sur le passage, dans des fentes ou des boîtes. Les ouvrières le transportent au nid et nourrissent la reine, ce qui permet l’élimination de la colonie. Si la fourmilière se laisse atteindre, dans un sol ou un bois, elle reçoit en plus un traitement local.' },
      { t: 'La durée jusqu’au silence', x: 'La file s’éclaircit en général sous **48 h**. Comptez en semaines pour une colonie entière. Nous contrôlons, revenons si besoin, puis colmatons l’entrée ou vous indiquons comment le faire. L’attestation est remise à la fin, et la garantie court **un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Poissy (78300) : cinq situations types, du millimètre au centimètre',
    cas: [
      { t: 'Deux millimètres, salle de bains, mois de février', x: 'Des points clairs circulent entre la baignoire et le tuyau du lavabo. Pas de jardin, pas de balcon, chauffage collectif. L’hypothèse de la pharaon est la plus solide. Le traitement consiste à placer l’appât près de l’eau. Nous demandons aux occupants de ranger les flacons sucrés, et conseillons d’alerter le gestionnaire de la résidence.' },
      { t: 'Quatre millimètres, cuisine de plain-pied, premiers beaux jours', x: 'Une file noire franchit le seuil d’un pavillon de brique et vise le bocal de miel. Le joint du seuil est fendu sur toute sa longueur. Nous posons le gel des deux côtés de la porte, à l’abri des pas. Une fois la file éteinte, le joint est refait et le problème change de catégorie : il devient de l’entretien.' },
      { t: 'Douze millimètres, véranda, début de soirée', x: 'Trois grosses fourmis traversent les carreaux chaque soir et disparaissent dans un cadre de bois peint. La peinture est intacte, le bois sonne creux derrière. Nous traitons les galeries et cherchons l’eau : ici, un chéneau bouché. Repeindre sans réparer cacherait la prochaine colonie.' },
      { t: 'Taille inconnue, l’insecte a été écrasé', x: 'Il reste une tache et un témoignage. Rien de perdu : nous demandons la couleur, l’heure, la présence d’une file. Une miette de biscuit laissée le soir sur un papier blanc donne au matin une nouvelle candidate à photographier. Une journée d’attente vaut mieux qu’un mauvais appât.' },
      { t: 'Deux tailles à la fois, réserve d’un commerce', x: 'Le patron parle de « petites et de grandes ». Les premières viennent d’une fente du carrelage, les secondes d’une palette restée sous une fuite. Deux espèces, deux réponses : du gel dans la réserve, la palette évacuée et le toit réparé. L’attestation mentionne les deux observations.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Poissy : comment se partage la dépense entre propriétaire et occupant ?',
    paras: [
      'Commencez par la taille du problème. Trois fourmis sur un évier relèvent d’un coup d’éponge et d’un bocal fermé. Une colonie dans une cloison ou un linteau concerne le bâtiment, donc le **propriétaire**. La **loi du 6 juillet 1989** l’oblige à louer un logement décent, et service-public.fr range l’absence de nuisibles et de parasites parmi les critères. Un courrier daté, trois photos et la mention de l’espèce valent mieux qu’un appel énervé.',
      'À Poissy, **41,6 %** des ménages sont propriétaires (Insee, 2023). En maison, ils décident et règlent seuls. En copropriété, ils règlent ce qui se passe chez eux, tandis que le hall, les gaines et les caves communes relèvent d’une décision collective, préparée par le **syndic**. Si plusieurs lots sont touchés, demandez que le sujet soit traité ensemble : une action groupée évite de traiter deux fois la même colonie.',
      'Le **locataire** garde sa part : ménage courant, déchets sortis, fuites signalées. Des frais de désinsectisation des parties communes peuvent lui être demandés au titre des charges récupérables, dans le cadre décrit par service-public.fr. En cas de désaccord, une permanence de l’ADIL aide à y voir clair. Lisez aussi notre dossier [nuisibles, location et copropriété](/blog/nuisibles-location-copropriete-qui-paie) avant de répondre à votre bailleur.',
    ],
  },
  faq: [
    { q: 'Comment mesurer une fourmi qui ne tient pas en place ?', a: 'Posez une règle ou une pièce de monnaie à côté de la file et filmez : une image arrêtée fera l’affaire. Vous pouvez aussi coller une ouvrière sur du ruban adhésif transparent. Nous n’avons pas besoin du dixième de millimètre, seulement de savoir si elle est minuscule, moyenne ou grande.' },
    { q: 'Je vois des fourmis de plusieurs tailles : est-ce forcément plusieurs espèces ?', a: 'Pas forcément. Les ouvrières de la charpentière vont à elles seules de 7 à 15 mm, du simple au double. En revanche, deux millimètres d’un côté et un centimètre de l’autre désignent bien deux espèces, donc deux traitements. Photographiez-en une de chaque, avec le même repère à côté.' },
    { q: 'Combien coûte l’intervention pour un trois-pièces à Poissy ?', a: 'À partir de **120 € TTC**, comme pour tout appartement ; le montant exact dépend de l’espèce et de l’étendue. Il vous est communiqué avant le rendez-vous, sur photos. Rien ne vous oblige à accepter. Les maisons et les locaux reçoivent un devis gratuit, détaillé sur la page [tarifs fourmis](/tarifs/fourmis).' },
    { q: 'Mon pavillon de meulière est de plain-pied : suis-je plus exposé ?', a: 'Le trajet entre le jardin et la cuisine est plus court, c’est tout ce que l’on peut affirmer. Inspectez les seuils et le bas des murs, où la pierre et le mortier se séparent parfois : c’est là que le traitement se placerait. Un tour au printemps, à genoux, avec une lampe, vous apprendra plus qu’une moyenne départementale.' },
    { q: 'J’habite l’île de Migneaux : les fourmis fuient-elles l’eau vers les maisons ?', a: 'C’est envisageable pour une colonie dont le sol se gorge d’eau, sans que nous puissions en faire une règle. Notre conseil reste concret : après une crue, séchez les bois bas, videz les abris et surveillez les seuils pendant quelques semaines. Nous nous déplaçons sur l’île sur devis, comme dans le reste de la ville.' },
    { q: 'À Beauregard, je vois des fourmis au quatrième étage : que mesurer en premier ?', a: 'La longueur de l’insecte. Deux millimètres et jaune pâle orientent vers une fourmi d’immeuble chauffé. Quatre millimètres et noire, regardez les jardinières et les courses rapportées. Dites-nous aussi depuis quand vous la voyez : une présence en plein hiver compte autant qu’un chiffre.' },
    { q: 'Les arbres de l’avenue touchent presque mon balcon : est-ce un passage ?', a: 'Oui, si une branche entre réellement en contact avec la rambarde ou un bac. À défaut de contact, le chemin est interrompu. Ne taillez pas vous-même un arbre public : signalez-le à la mairie. De votre côté, écartez les pots de la façade et videz les soucoupes.' },
    { q: 'La forêt de Saint-Germain est à deux rues : apporte-t-elle ses fourmis en ville ?', a: 'Rien ne permet de le dire. Les fourmis qui entrent dans une cuisine viennent en général d’un nid tout proche, au pied du bâtiment ou dedans. Le bois de chauffage rapporté et stocké contre la maison est un sujet plus sérieux que la lisière : gardez-le au sec, surélevé et dehors.' },
    { q: 'Je loue un studio meublé et j’ai trouvé des fourmis à l’arrivée : que faire ?', a: 'Signalez-les tout de suite par écrit au propriétaire, avec des photos datées du premier jour. Vous pourrez ainsi montrer qu’elles étaient là avant vous. Conservez vos provisions dans des boîtes et ne traitez pas à la bombe. Il peut nous contacter directement, nous conviendrons avec vous d’un horaire d’accès.' },
    { q: 'Est-ce grave si les fourmis mangent le gel en une nuit ?', a: 'C’est au contraire encourageant : l’appât leur plaît et part vers le nid. Prévenez-nous si les points sont vides, nous jugerons s’il faut en remettre. N’ajoutez pas de sucre à côté, elles s’en détourneraient. Le chiffre à suivre ensuite, c’est la taille de la file, matin après matin.' },
    { q: 'Et si, au contraire, elles passent à côté du gel sans y toucher ?', a: 'Dites-le-nous, car l’appât ne convient pas ou un aliment plus tentant traîne à proximité. Cherchez une gamelle, un fond de jus, une poubelle ouverte. Si tout est propre, le technicien change de formule ou d’emplacement. C’est la raison d’être du contrôle prévu si besoin.' },
    { q: 'Les fourmis charpentières peuvent-elles faire tomber une charpente ?', a: 'Nous ne le dirions pas ainsi. Elles creusent dans un bois déjà humide ou abîmé, et c’est cet état du bois qui doit vous inquiéter. Faites vérifier la solidité par un charpentier si une pièce porte une charge. Notre travail concerne la colonie ; le sien, la structure.' },
    { q: 'Notre entreprise est installée au nord de Poissy : pouvez-vous passer tôt le matin ?', a: 'Oui, l’horaire se règle avec vous, avant la prise de poste, le soir ou le week-end. Nous examinons les vestiaires, la salle de pause et les zones de stockage. Prévoyez une personne qui connaît les locaux et les consignes de sécurité. Le devis est gratuit et un véhicule banalisé est possible.' },
    { q: 'Je suis restaurateur dans le centre : le gel est-il compatible avec une cuisine professionnelle ?', a: 'Oui, à condition de le placer hors des plans de travail et loin des denrées, ce que nous faisons à l’aide de boîtes ou de fentes choisies. Le règlement (CE) 852/2004 vous demande de maîtriser les nuisibles. Rangez l’attestation d’intervention avec vos autres documents d’hygiène.' },
    { q: 'Pourquoi ne pas simplement utiliser un diffuseur fumigène ?', a: 'Parce qu’il n’atteint pas les insectes cachés, selon l’université du Kentucky, et qu’une reine vit au fond de son nid. Vous devrez en plus aérer et laver ce que le nuage a recouvert. Une goutte emportée par une ouvrière va plus loin qu’un appartement entier rempli de brouillard.' },
    { q: 'Mon chien est petit et curieux : quelle quantité de produit risque-t-il de croiser ?', a: 'Des gouttes minuscules, placées là où son museau ne passe pas, ou enfermées dans des boîtes. Indiquez-nous sa taille et ses habitudes : sous l’évier, derrière le canapé, sur le balcon. Si vous le voyez ronger une boîte d’appât, retirez-la et appelez votre vétérinaire.' },
    { q: 'Une colonne est arrivée ce soir jusqu’à la chambre du bébé : est-ce une urgence ?', a: 'Oui, traitez-la comme telle et appelez le **07 68 07 72 19**, nous répondons aussi le soir et le week-end. Écartez le lit de la paroi, vérifiez draps et peluches, sortez tout ce qui se mange. Pas d’aérosol dans la chambre : il gênerait le bébé autant que notre appât.' },
    { q: 'J’ai trouvé une très grande fourmi ailée sur le rebord de la fenêtre : que m’apprend sa taille ?', a: 'Vers 19 mm, vous tenez peut-être une reine de fourmi charpentière, surtout en mai ou en juin. Seule et près d’une fenêtre ouverte, elle a pu venir du dehors. Plusieurs ailées qui sortent d’une boiserie orientent vers un nid intérieur. Gardez-en une dans un bocal et lisez l’article sur les [fourmis volantes à la maison](/blog/fourmis-volantes-maison).' },
    { q: 'Vous déplacez-vous à Achères, Villennes-sur-Seine ou Saint-Germain-en-Laye ?', a: 'Oui. Saint-Germain-en-Laye, à l’est, a sa page : [fourmis à Saint-Germain-en-Laye](/fourmis/saint-germain-en-laye). Nous allons également dans les autres communes qui touchent Poissy : Achères, Carrières-sous-Poissy, Villennes-sur-Seine, Orgeval, Feucherolles, Aigremont et Chambourcy. Le déroulement du traitement est le même, il est décrit sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Que mesurez-vous pour dire que le traitement a réussi ?', a: 'L’absence de file, au même endroit et à la même heure qu’avant, pendant plusieurs semaines. Une ouvrière isolée ne suffit pas à parler d’échec. Si la circulation reprend dans une zone traitée au cours des douze mois de garantie, prévenez-nous avec une photo, nous reprenons le contrôle là où il s’était arrêté.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_POI, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Poissy (78300) : la règle en sept graduations',
      points: [
        '**Environ 2 mm, jaune pâle** : pensez à la pharaon et au bâtiment chauffé.',
        '**3 à 5 mm, noire** : cherchez le jardin, la cour ou la jardinière.',
        '**7 mm et plus** : contrôlez les bois qui ont pris l’eau.',
        '**48 h** : le temps, en général, pour voir la file diminuer après la pose du gel.',
        '**120 € TTC** : le prix de départ en appartement ; devis gratuit ailleurs ([voir les tarifs](/tarifs/fourmis)).',
        '**1 an** : la garantie sur les zones traitées, attestation comprise.',
        '**7 jours sur 7** : au 07 68 07 72 19 ou par WhatsApp, soir et week-end inclus.',
      ],
    },
    barometre: 'Nos mesures d’insectes viennent d’articles encyclopédiques, nos conseils de fiches universitaires, nos données de logement de l’Insee. Chaque référence se consulte en bas de page. Les longueurs indiquées sont celles des ouvrières, sauf quand nous parlons d’une reine.',
    interventionNote: 'Votre insecte n’entre dans aucune case ? Parcourez la galerie des [fourmis que l’on croise en Île-de-France](/fourmis), ou répondez à quelques questions dans l’outil [quel nuisible est-ce ?](/identifier-nuisible). Le protocole complet est décrit sur la page [désinsectisation des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Poissy : la bonne dose, au bon endroit, assez longtemps',
      intro: 'Trop de produit au mauvais endroit donne moins de résultats qu’un point de gel bien placé. Voici comment nous réglons les cinq paramètres d’une intervention.',
      items: [
        { t: 'Le choix de l’appât', x: 'Il dépend de l’espèce et se vérifie sur place : nous regardons si les ouvrières s’arrêtent, goûtent et repartent chargées. Un appât ignoré est remplacé.' },
        { t: 'L’emplacement', x: 'Sur le passage, jamais dessus au point de le couper. Dans un pavillon, près du seuil ; dans un appartement, à côté des tuyaux et derrière les plinthes accessibles.' },
        { t: 'La quantité', x: 'Des points séparés, à renouveler si besoin. Le but est que la colonie en emporte plusieurs jours de suite, pas de tapisser la cuisine.' },
        { t: 'Le traitement du nid', x: 'Lorsqu’un bois creusé ou une fourmilière sous une dalle mobile est accessible, nous agissons directement dessus. Le reste du jardin n’est pas concerné.' },
        { t: 'Le colmatage', x: 'Fenêtres, seuils, tuyaux et câbles : l’université du Kentucky conseille d’étancher ces passages. Nous attendons que la file ait cessé, pour ne pas la dévier vers une autre pièce.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation précise, pour les fourmis de Poissy',
      items: [
        { t: 'Un diagnostic avant un produit', x: 'La longueur, la couleur et le lieu nous parlent. Le traitement vient après.' },
        { t: 'Un objectif clair', x: 'La reine, parce qu’une file effacée sans elle se reforme.' },
        { t: 'Un prix connu', x: 'Le devis du traitement est gratuit et écrit. Vous décidez à tête reposée, sans visite payante.' },
        { t: 'Des techniciens formés', x: 'Le Certibiocide encadre l’emploi des produits professionnels. Vos questions sur la dose sont les bienvenues.' },
        { t: 'Un refus possible', x: 'S’il s’agit de fourmis de pelouse qui ne gênent personne, nous vous conseillerons de garder votre argent.' },
        { t: 'Un document à classer', x: 'L’attestation sert au bailleur, au syndic ou à un contrôle d’hygiène, et rappelle les zones garanties.' },
      ],
    },
    attente: {
      titre: 'Fourmis chez vous à Poissy : ce que vous pouvez relever avant notre visite',
      faire: [
        'Photographier une ouvrière près d’une **règle**.',
        'Compter les fourmis qui passent en **une minute**, matin et soir.',
        'Mettre une **feuille blanche** sous un bois suspect et regarder ce qui tombe.',
        'Enfermer **miel, sirops et croquettes** dans des boîtes.',
        'Noter si les fourmis étaient déjà là **l’hiver dernier**.',
      ],
      eviter: [
        'Écraser la file au **chiffon imbibé de javel**.',
        'Percer une cloison pour **aller voir**.',
        'Multiplier les **pièges de marques différentes**.',
        'Combler l’entrée au **silicone** le matin du rendez-vous.',
        'Utiliser un **fumigène** la veille.',
      ],
      note: 'Votre relevé tient sur un bout de papier et guidera le traitement. Pour le reste, l’article [fourmis dans la cuisine : que faire](/blog/fourmis-dans-la-cuisine-se-debarrasser) détaille le rangement qui aide vraiment.',
    },
    tarifsIntro: 'À Poissy, trois données font le devis : la taille de la fourmi, le nombre de pièces où elle circule et l’accès au nid. Un trois-pièces avec une seule file se chiffre vite. Une maison avec véranda, abri et terrasse demande quelques photos de plus, sans frais.',
    garantie: {
      titre: 'Fourmis à Poissy : un an de garantie, zone par zone',
      paras: [
        'La garantie couvre pendant douze mois les zones notées sur votre attestation. Une cuisine traitée est une cuisine garantie. Si la même fourmi y reprend sa file, nous comparons la nouvelle photo à l’ancienne, puis nous venons contrôler et compléter l’appât si cela se justifie.',
        'Deux choses peuvent brouiller la mesure : un insecticide pulvérisé après notre passage et une fuite laissée en l’état. La première détourne les ouvrières du gel, la seconde entretient un bois où une charpentière voudra revenir. Parlez-nous-en franchement, cela nous fait gagner du temps à tous.',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces, bureaux et ateliers de Poissy : des fourmis à l’échelle des locaux',
      intro: 'L’Insee recense deux hôtels et 99 chambres dans la commune en 2023, et Wikipédia situe les zones d’activités surtout au nord, entre Seine et voies ferrées. Une réserve de vingt mètres carrés et un atelier n’appellent pas le même plan, mais l’enquête débute par la même photo.',
      items: [
        { t: 'Hôtels', x: 'Salle du petit déjeuner, office et chambres au-dessus sont vus dans la même visite. Aucun nuage de produit, donc pas de literie à relaver.' },
        { t: 'Boulangeries, épiceries, restaurants', x: 'Nous passons hors service, protégeons les appâts et remettons une attestation utile pour le règlement (CE) 852/2004.' },
        { t: 'Bureaux et ateliers', x: 'Le coin café concentre les miettes, le quai de livraison les palettes. Ces deux points suffisent parfois à trouver l’origine.' },
        { t: 'Syndics, bailleurs, foyers et Ehpad', x: 'Le contrôle porte sur les logements ou chambres contigus, avec des appâts hors d’atteinte des résidents. Le périmètre est fixé avec vous avant de commencer.' },
      ],
    },
    prevention: {
      titre: 'Empêcher les fourmis de revenir à Poissy : cinq petits écarts à garder',
      items: [
        { t: 'Entre la plante et le mur', x: 'Un vide visible, taillé deux fois par an, coupe le pont que forment lierre, rosiers et haies.' },
        { t: 'Entre le bois et la terre', x: 'Un poteau sur une platine, des bûches sur des chevrons : l’air qui passe dessous les garde secs.' },
        { t: 'Entre le tuyau et la cloison', x: 'Celui-là doit disparaître. Un joint souple autour des arrivées d’eau ferme la porte aux plus petites.' },
        { t: 'Entre deux repas', x: 'La gamelle se retire, la table s’essuie, le compotier se couvre. Une éclaireuse qui ne trouve rien ne rappelle personne.' },
        { t: 'Entre deux tours de maison', x: 'Pas plus d’une saison. Un regard en mars, un autre en juin, quand les ailées de charpentière prennent l’air.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Poissy (78300) : à partir de quand faut-il décrocher ?',
      paras: [
        'Le nombre de fourmis n’est pas le meilleur critère. Dix ouvrières dans un lit d’enfant pressent davantage que cent sur une terrasse. Nous parlons d’**urgence** quand la file atteint une personne fragile ou des aliments vendus au public, et quand des ailées sortent d’un plafond. Dans ces cas, appelez, même tard, même le dimanche.',
        'Au **07 68 07 72 19**, l’**exterminateur** vous demandera trois choses : quelle taille, quelle pièce, depuis combien de temps. Sur WhatsApp, une photo répond déjà à la première. Il vous indiquera un créneau et ce qu’il vaut mieux ne pas toucher d’ici là.',
      ],
    },
    mairieNote: 'Les parcs, dont le parc Meissonier, et la voirie dépendent de la ville de Poissy : c’est à la mairie qu’il faut y signaler un problème. Pour une copropriété, une location ou un jardin clos, l’intervention se décide entre le propriétaire, l’occupant et le gestionnaire.',
  },
}

export default fiche
