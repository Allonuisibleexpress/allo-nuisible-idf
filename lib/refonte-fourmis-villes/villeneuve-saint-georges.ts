// Fourmis à Villeneuve-Saint-Georges (94190) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94078), dossier Insee complet (94078, logements 2023) et extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/villeneuve-saint-georges.txt (Brie, Seine et Yerres, plateau et plaine, quartiers, parcs,
// logement 2023, loi SRU, HBM Anatole-France et Triage, chemin de fer, RER D, Câble 1, RN 6, crue de 1910, requalification du centre).
// Voisines : rubrique « Communes limitrophes » vide. Retenues car confirmées par un dossier : Villeneuve-le-Roi (« La Seine la sépare »),
// Valenton (val Saint-Georges « limitrophe de Valenton », quartier Nord qui « déborde sur Valenton »), Choisy-le-Roi (« Valenton et
// Villeneuve-Saint-Georges au sud-est »), Vigneux-sur-Seine (« Le ru d’Oly marque la limite »). Montgeron et Crosne : pas de page fourmis.
// Photos : quatre jamais utilisées sur les pages cafards, souris et puces de la ville (parc de Beauregard, maison de la Seigneurie,
// cimetière, théâtre de verdure) ; une reprise faute d’autre photo de Villeneuve-Triage (église Sainte-Geneviève, page cafards).
// Le château de Beauregard est laissé de côté pour ne pas doubler le parc du même nom.
// Écartés par prudence : formules de palmarès (triage, « première ville cheminote »), triage « à l’abandon » (contredit plus loin),
// origine des habitants du centre et gens du voyage de Blandin-Belleplace, noms des architectes, du photographe de la passerelle,
// des personnalités, du syndicat et du lycée, guinguette (« l’une des dernières »), grève de 1908, chiffres masqués dans l’extrait
// (altitudes, longueur de l’Yerres, population de 1914), septième quartier (texte tronqué), climat.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94078', 'Villeneuve-Saint-Georges')
const WIKI_VSG = wiki('Villeneuve-Saint-Georges', 'commune briarde au confluent, relief en deux parties, sept quartiers, espaces verts, parc de logements, habitations à bon marché, inondation de janvier 1910, voies ferrées, desserte')
const INSEE_VSG: Source = { label: 'Insee, dossier complet sur Villeneuve-Saint-Georges (94078) : résidences principales par époque de construction et part des locataires en 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94078' }

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Ici, l’Yerres se perd dans la Seine au pied d’un plateau qui porte un fort et une église. En contrebas, une plaine de rails, d’immeubles anciens et de grands ensembles ; sur les hauteurs, des pavillons et des parcs. Une fourmi trouvée sur un évier du centre ne ressemble guère à celle d’un jardin du val Saint-Georges : nous commençons donc par l’identifier.',
  societe: {
    titre: 'Fourmis à Villeneuve-Saint-Georges (94190) : une société de désinsectisation de la confluence au plateau',
    paras: [
      'Selon geo.api.gouv.fr, on recense **36 221 Villeneuvois** pour **8,07 km²**, soit **4 487 habitants au km²**. Wikipédia la présente comme une ville de la Brie, au sud du Val-de-Marne, en lisière de l’Essonne. Deux cours d’eau la parcourent : la **Seine**, qui la sépare de Villeneuve-le-Roi, et l’**Yerres**, qui se jette dans le fleuve sur son territoire. Le relief oppose deux mondes : en haut le **plateau**, avec le fort et l’église Saint-Georges, en bas la **plaine**, où se succèdent HBM, ensembles d’habitation et quartier Nord.',
      'Le chemin de fer a façonné la ville. Arrivé en 1847, il a changé le village agricole en cité ouvrière, et la commune demeure un carrefour où l’axe Paris-Lyon croise la Grande Ceinture ; on y trouve aussi un dépôt de motrices et de rames TGV, ainsi qu’un vaste faisceau de triage. Pour une colonie de fourmis, cette histoire se lit dans les murs : immeubles de l’entre-deux-guerres, grands ensembles chauffés, pavillons à jardinet. Notre **société de désinsectisation** ajuste donc le traitement à chaque type de bâtiment, une fois l’insecte reconnu.',
      'Depuis notre base de **Saint-Maurice**, nous rayonnons sept jours sur sept, tard le soir compris. Sur place, nos techniciens prennent également en charge les [souris](/souris/villeneuve-saint-georges), les [anthrènes](/anthrenes/villeneuve-saint-georges), les [nids de frelons](/destruction-nid-frelon/villeneuve-saint-georges) et les logements encombrés ([nettoyage Diogène](/nettoyage-diogene/villeneuve-saint-georges)) ; contre les rats, voyez notre [dératisation à Villeneuve-Saint-Georges](/deratisation/villeneuve-saint-georges).',
    ],
  },
  chiffres: [
    { valeur: '27,8 %', texte: 'de maisons individuelles parmi les logements de 2023, pour 68,5 % d’appartements, selon Wikipédia. Deux familles de fourmis cohabitent donc en ville : celles qui nichent dehors et longent les soubassements des pavillons, et celles qui profitent de la tiédeur des immeubles.', source: WIKI_VSG },
    { valeur: '25,6 %', texte: 'des résidences principales ont été achevées avant 1946, d’après l’Insee (5,9 % avant 1919, 19,7 % entre 1919 et 1945). Dans un bâti de cet âge, planchers, enduits et gaines rapportées offrent aux ouvrières des chemins invisibles d’un logement à l’autre.', source: INSEE_VSG },
    { valeur: '7 à 15 mm', texte: 'chez la charpentière, dont la reine frôle 19 mm (Wikipédia) : un gabarit qui la distingue d’emblée des trois autres fourmis de cette page. Elle élit domicile dans les bois mouillés ou dégradés, si bien qu’une poutre ayant bu lors d’un dégât des eaux mérite un œil attentif.', source: WIKI_CAMPONOTUS },
    { valeur: '5 000 à 15 000', texte: 'individus : l’effectif d’une société de Lasius niger, qui fluctue au gré des saisons d’après Wikipédia. Celles qui arpentent votre carrelage ne représentent qu’une avant-garde : sans atteindre le nid, on ne règle rien.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Villeneuve-Saint-Georges : cinq décors, du parc de Beauregard à Triage',
    intro: 'Wikipédia découpe la ville en sept quartiers, parmi lesquels le Centre, bordé par la Seine, Blandin-Belleplace, Villeneuve-Triage, le Plateau ou Hauts de Villeneuve, le val Saint-Georges et le quartier Nord, ces deux derniers au contact de Valenton. Parcs, squares, bois et berges complètent le paysage. Cinq photos pour regarder la commune à hauteur de fourmi.',
    zones: [
      {
        nom: 'Beauregard, un parc classé parmi les sites pittoresques',
        texte: 'Le **parc de Beauregard** figure à l’Inventaire des sites pittoresques, précise Wikipédia, et le château du même nom compte parmi les sites remarquables du Plateau. Sous les grands arbres, litière, souches et racines composent un sol vivant que les fourmis travaillent sans relâche ; l’université du Kentucky rappelle qu’elles l’aèrent et recyclent les débris, ce qui exclut tout traitement. Le sujet concerne plutôt les riverains : une souche ou une pile de bûches humides adossée à une maison peut séduire une charpentière.',
        photo: photoVille('villeneuve-saint-georges', 'parc-beauregard.jpg', 'Grands arbres et sous-bois du parc de Beauregard, Villeneuve-Saint-Georges', 'Sous les frondaisons de **Beauregard**, les fourmilières sont chez elles ; c’est le bois mouillé collé à une maison qui pose question.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Beauregard_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-12_-_1.jpg'),
      },
      {
        nom: 'La maison de la Seigneurie, place Solférino',
        texte: 'Façade enduite, volets battants, étages serrés sous un toit à lucarnes : la **maison de la Seigneurie** incarne le bâti ancien de la ville. D’après l’Insee, un quart des résidences principales ont été achevées avant 1946. Dans ces immeubles, les fourmis exploitent les fissures d’enduit, les planchers de bois et les gaines posées après coup. Une colonne qui sort d’une plinthe au deuxième étage peut fort bien circuler dans l’épaisseur des murs plutôt que venir de la rue, et c’est là que le gel doit la rejoindre.',
        photo: photoVille('villeneuve-saint-georges', 'maison-de-la-seigneurie.jpg', 'Immeuble ancien enduit à volets battants, maison de la Seigneurie, place Solférino à Villeneuve-Saint-Georges', 'La **maison de la Seigneurie** : enduits fendillés et vieux planchers, autoroutes discrètes pour des ouvrières qui changent de palier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_Seigneurie_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-12_-_1.jpg'),
      },
      {
        nom: 'Une allée du cimetière, entre haies taillées',
        texte: 'Gravier, haies basses taillées au cordeau, bandes d’herbe : l’allée du **cimetière** photographiée ici réunit le décor des fourmis d’extérieur. La petite fourmi des gazons peut creuser sous les dalles et les bordures, la fourmi noire sous les massifs. Rien à traiter dans un tel lieu : ces colonies participent à la vie du sol. Le même tableau devient gênant quand une allée gravillonnée longe une maison, car les dalles collées à la façade guident les ouvrières jusqu’au seuil de la cuisine.',
        photo: photoVille('villeneuve-saint-georges', 'cimetiere.jpg', 'Allée gravillonnée entre des haies basses taillées, cimetière de Villeneuve-Saint-Georges', 'Le **cimetière** : gravier, haies et herbe, un habitat de fourmis d’extérieur qu’on ne dérange pas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cimeti%C3%A8re_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-12_-_1.jpg'),
      },
      {
        nom: 'Le théâtre de verdure et sa pelouse en pente',
        texte: 'Un portique de béton gravé, une pelouse qui descend entre les arbres : le **théâtre de verdure** illustre les espaces verts publics de la ville, aux côtés du square de la mairie, du square de l’Europe ou du square Dupleix, que liste Wikipédia. Sur ce genre de talus enherbé, Lasius et Tetramorium percent leurs galeries. Lors d’un pique-nique, ne laissez aucun reste dans l’herbe. Un traitement ne se justifie que si une colonie s’adosse à un bâtiment ou à un local technique.',
        photo: photoVille('villeneuve-saint-georges', 'theatre-de-verdure.jpg', 'Portique en béton du théâtre de verdure ouvrant sur une pelouse en pente, Villeneuve-Saint-Georges', 'Le **théâtre de verdure** : un talus enherbé où les fourmis du sol vivent sans gêner, pourvu qu’on ne laisse rien traîner.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_Verdure_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-11_-_1.jpg'),
      },
      {
        nom: 'L’église Sainte-Geneviève, à Villeneuve-Triage',
        texte: 'Pierre, brique et clocher : l’**église Sainte-Geneviève** se dresse à Villeneuve-Triage, quartier que Wikipédia décrit comme isolé du reste de la ville, entre la Seine à l’ouest et la gare de triage à l’est. Une passerelle piétonne d’acier, longue de près de 400 mètres, relie la place Hector-Berlioz au Vieux Chemin de Paris. Le quartier a reçu ses propres HBM : trois immeubles de 95 logements avec deux boutiques, cinquante boxes et un lavoir. Dans un immeuble ancien de ce type, les colonnes d’ouvrières suivent canalisations et joints usés.',
        photo: photoVille('villeneuve-saint-georges', 'eglise-sainte-genevieve-triage.jpg', 'Clocher et murs de pierre et brique de Sainte-Geneviève, Villeneuve-Triage', 'Sainte-Geneviève, à **Triage** : entre fleuve et voies ferrées, un quartier d’immeubles anciens où les fourmis suivent tuyaux et joints usés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Sainte_Genevi%C3%A8ve_Villeneuve_Triage_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-12_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Villeneuve-Saint-Georges : à chaque fourmi son traitement',
    intro: 'Pas une goutte de gel sans diagnostic. Adressez-nous un gros plan de l’ouvrière à côté d’une pièce de 1 euro, puis une vue de sa piste : nous saurons en général si la colonie vit dans la terre d’un jardin, dans les cloisons tièdes d’un immeuble ou dans une boiserie mouillée.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Brun sombre, l’ouvrière ne dépasse pas **3 à 5 mm**, mais sa fourmilière aligne de **5 000 à 15 000** membres, chiffre qui évolue d’un mois à l’autre. Une reine peut dépasser la vingtaine d’années, et la doyenne suivie en élevage a atteint **28 ans et 8 mois** : tant qu’elle pond, les pertes se comblent. Elle intéresse d’abord les maisons avec jardin, qui représentent plus d’un logement sur quatre dans la commune, et les rez-de-chaussée ouverts sur une pelouse.',
        photo: { ...PH_LASIUS, legende: 'Lasius niger : venue d’une terrasse ou d’un massif, elle vise la cuisine par le premier joint ouvert.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Avec **1,5 à 2,5 mm** et une teinte de miel clair, cette espèce ne vit qu’à l’abri des **bâtiments chauffés**, douze mois sur douze : tours, barres, hôpitaux, résidences. Elle se faufile dans les vides techniques et suit tuyauteries et câblages électriques. Face à une file pâle et fine qui ne faiblit pas en hiver, dans un HBM comme dans une tour récente, pensez à elle et rangez l’aérosol : il ne touchera jamais un nid logé dans une cloison.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : hôte permanent des immeubles chauffés, elle ne cède qu’à un appât que la colonie se partage.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Impossible de la confondre : l’ouvrière atteint **7 à 15 mm** et la reine avoisine **19 mm**. Ce n’est pas une mangeuse de bois ; elle évide une pièce **humide ou abîmée** pour s’y loger, et la sciure qu’elle évacue s’amasse dessous. Ses ailés prennent l’air principalement de **mai à juin**, quelques-uns encore en août. Une solive restée humide après une infiltration est donc à surveiller dès le printemps.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : elle ne s’en prend qu’au bois gorgé d’eau ou dégradé, et sa sciure la dénonce.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Menue et sombre, cette fourmi des espaces verts loge sous l’**herbe**, une **dalle** ou un **pavé** descellé. Elle ne cause aucun dégât et ne franchit un seuil que s’il est disjoint. Squares, parcs, allées de pavillons : là où l’herbe borde le pavé, elle a sa place, et la question du traitement ne se pose que si elle s’aventure dans une pièce.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : herbe et pavés lui suffisent ; on ne la traite que si elle entre.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Villeneuve-Saint-Georges : ce que changent le fleuve, le rail et les HBM',
    paras: [
      'L’histoire du logement social villeneuvois commence entre les deux guerres. En 1927, le conseil municipal achète un terrain avenue Anatole-France, au lieu-dit l’Orme Sainte-Marie ; quatre immeubles d’**habitations à bon marché** sont loués en mars 1929, huit autres fin 1930 et cinq en 1932, rapporte Wikipédia. Près d’un siècle plus tard, de tels bâtiments cumulent ce qu’apprécie une colonie d’intérieur : conduits verticaux, planchers anciens, joints fatigués. Selon l’Insee, **35,7 %** des résidences principales datent en outre de 1946 à 1970.',
      'Le **Centre**, bordé par la Seine, rassemble petits et moyens commerces, entreprises et **marché principal**, ouvert le mercredi et le samedi ; c’est aussi par là qu’on rejoint la gare. À partir de 2009, la commune y a engagé un programme de requalification qui rénove des logements anciens et transforme les espaces publics. L’eau a marqué ce quartier : lors de la **crue de 1910**, le niveau culmine à 3,20 mètres au carrefour de l’avenue Carnot et de la rue des Écoles, et la rue de Paris se parcourt en barque ; des repères restent visibles en plusieurs points de la ville. Pour les fourmis, l’humidité laissée par un dégât des eaux compte davantage que le fleuve : un bois imbibé attire la charpentière.',
      'Sur le **Plateau**, aussi appelé Hauts de Villeneuve, deux grands ensembles en quartier prioritaire, Bois Matar et cité SNCF, voisinent avec des pavillons, le château de Beauregard et l’église Saint-Georges ; le premier a bénéficié d’une réhabilitation entre 2012 et 2015. Le **quartier Nord**, près de Pompadour, déborde sur Valenton et se compose en grande partie de grands ensembles, eux aussi en quartier prioritaire. Inauguré en 2025, le téléphérique **Câble 1** emmène les habitants de la station Villa Nova jusqu’au métro 8, à Pointe du Lac, en quatorze minutes. D’après l’Insee, **66,0 %** des ménages sont locataires et **34,3 %** occupent un HLM : dans ces immeubles, la lutte contre une fourmi d’intérieur passe par le bailleur.',
      'Deux gares du **RER D**, Villeneuve-Saint-Georges et Villeneuve-Triage, la **RN 6** qui traverse le centre, le dépôt ferroviaire : les locaux professionnels ne manquent pas, bureaux, ateliers et salles de pause. Le centre hospitalier intercommunal, à Blandin-Belleplace, et le lycée polyvalent du Plateau accueillent quant à eux un public pour lequel aucune pulvérisation n’est envisageable. Blandin-Belleplace, surtout pavillonnaire, touche Montgeron et Crosne ; on y voit aussi le château de Belleplace.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Villeneuve-Saint-Georges (94190) : le déroulé de notre intervention',
    etapes: [
      { t: 'Identifier à distance', x: 'Commencez par deux photos : la fourmi en macro avec un repère de taille, puis le chemin qu’elle suit. Sur WhatsApp ou au **07 68 07 72 19**, vous obtenez notre avis sur l’espèce et un ordre de prix : un appartement démarre à **120 € TTC** ; maison, boutique, bureaux, immeuble font l’objet d’un devis offert ([nos prix](/tarifs/fourmis)).' },
      { t: 'Pister les ouvrières', x: 'Le technicien part de l’endroit où vous voyez les fourmis et remonte leur file pas à pas : derrière l’évier, le long d’une plinthe, par une gaine, un coffrage ou le cadre d’une fenêtre. Côté jardin, il inspecte terrasse, massifs et pied de façade, méthode décrite par l’université du Kentucky.' },
      { t: 'Atteindre la reine par l’appât', x: 'Des micro-doses de **gel appât professionnel**, adapté à l’espèce, jalonnent le parcours. Les fourrageuses les emportent et nourrissent le nid : l’**élimination de la colonie** gagne ainsi la pondeuse. Quand la fourmilière est à portée, dans une dalle, un massif ou une boiserie, notre technicien **Certibiocide** la traite aussi directement.' },
      { t: 'Boucher, vérifier, garantir', x: 'Les points d’entrée sont obturés quand l’appât a fait son œuvre, ou signalés au propriétaire ou au bailleur s’il lui revient de les réparer. Les fourmis se font en général discrètes en **48 h**, la fourmilière pouvant mettre plusieurs semaines à s’éteindre. Contrôle, second passage si besoin, et **un an** de garantie, avec attestation à la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Villeneuve-Saint-Georges (94190) : cinq scénarios rencontrés',
    cas: [
      { t: 'Un immeuble ancien où les fourmis changent d’étage', x: 'Des locataires de plusieurs niveaux voient de petites fourmis claires près des points d’eau, jusqu’en hiver. Profil de pharaon : traitement au gel seulement, pas d’aérosol, et rapport au bailleur pour traiter dans la même semaine les logements touchés et les gaines.' },
      { t: 'Une terrasse de pavillon sur le Plateau', x: 'Une colonne sort entre deux dalles et grimpe jusqu’à la porte-fenêtre. Gel sur la piste, joint refait une fois l’appât rapporté, et conseil de décoller du mur le pot de fleurs qui sert de pont.' },
      { t: 'Une boutique alimentaire du centre', x: 'Des fourmis longent une vitrine réfrigérée. Passage avant l’ouverture, appâts loin des produits, attestation pour le dossier d’hygiène (règlement (CE) 852/2004).' },
      { t: 'Des bureaux près des voies ferrées', x: 'Une piste mène au coin café. Intervention hors des horaires, gel éloigné des postes de travail, compte rendu au responsable du site.' },
      { t: 'Une poutre qui a pris l’eau', x: 'Grosses fourmis noires et sciure sur le plancher d’une maison ancienne, après une fuite : une charpentière. Traitement des galeries, puis conseil de faire sécher ou remplacer la pièce.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Villeneuve-Saint-Georges : qui paie, du bailleur au locataire ?',
    paras: [
      'Deux ménages sur trois sont locataires (66,0 %, Insee 2023), et la commune respecte l’obligation de 25 % de logements sociaux posée par la loi SRU, selon Wikipédia. Côté droit, service-public.fr rappelle que la loi du 6 juillet 1989, en son article 6, exige du propriétaire un logement **décent**, débarrassé des nuisibles comme des parasites. Fourmilière antérieure à votre bail, ou nourrie par une malfaçon (joint ouvert, bois pourri, gaine non calfeutrée) : la charge lui revient. Écrivez-lui en joignant photos et dates.',
      'Si l’infestation survient après votre emménagement et reste confinée à votre logement correctement entretenu, elle est en principe pour vous. Dès que l’immeuble entier s’en mêle, plusieurs foyers touchés ou des ouvrières issues des sous-sols et des conduits, l’organisation revient au **bailleur** ou au **syndic**, libre de reporter la dépense liée aux communs sur les charges locatives.',
      'Un pavillon reste à la charge de son propriétaire. Quant aux métiers de bouche, le règlement (CE) 852/2004 leur demande de démontrer qu’ils tiennent les nuisibles à distance : nos attestations mentionnent l’espèce, les pièces visitées et les accès obturés. Les situations particulières sont passées en revue dans [notre guide sur la location, la copropriété et les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour un traitement anti-fourmis en appartement à Villeneuve-Saint-Georges ?', a: 'Le tarif démarre à **120 € TTC**. Pour une maison, une boutique, des bureaux ou un immeuble, nous établissons un devis offert d’après vos photos ([détail de nos prix](/tarifs/fourmis)).' },
    { q: 'Dans mon vieil immeuble du centre, les fourmis montent d’étage en étage : qui prévenir en premier ?', a: 'Prévenez votre bailleur ou votre syndic par écrit, avec la liste des logements touchés. Dans un bâtiment ancien, les ouvrières circulent par les gaines et les planchers : un traitement isolé chez vous ne suffira pas. Nous posons le gel dans chaque logement signalé, puis dans les parties communes si besoin.' },
    { q: 'Dans ma résidence, plusieurs voisins voient de petites fourmis claires : est-ce la pharaon ?', a: 'C’est possible, mais seule une photo nette permet de trancher. Si la fourmi mesure environ 2 mm, paraît jaune pâle et circule même en hiver, la piste pharaon devient sérieuse. Dans ce cas, aucun aérosol : le traitement au gel doit être coordonné par le bailleur sur tous les logements concernés.' },
    { q: 'Ma maison du val Saint-Georges donne sur un jardin : que vérifier pour garder les fourmis dehors ?', a: 'L’université de Californie recommande de garder un espace nu contre la façade : pas de paillis, pas de bac à fleurs adossé. Inspectez aussi seuils, soupiraux et traversées de canalisations. Une colonne passe quand même ? Nous la remontons, l’appâtons, puis bouchons l’ouverture.' },
    { q: 'J’habite près de l’Yerres ou des quais de Seine : l’eau attire-t-elle les fourmis ?', a: 'Pas directement. Ce qui compte, c’est l’humidité dans la maison : c’est une boiserie trempée par une fuite qui peut tenter la charpentière. Réparez la cause, laissez sécher, et nous nous chargeons des galeries.' },
    { q: 'Ma boutique d’alimentation se trouve près du marché du centre : pouvez-vous passer rideau baissé ?', a: 'Bien sûr : à l’aube, à la fermeture ou le jour où vous êtes fermé. Les appâts ne côtoient jamais la marchandise, et le certificat remis complète votre classeur d’hygiène exigé par le règlement (CE) 852/2004.' },
    { q: 'Un établissement de soins de Villeneuve-Saint-Georges peut-il faire appel à vous ?', a: 'Oui. Nous nous calons sur le rythme du service, entre les soins et loin des repas ; aucun produit n’est vaporisé, les gouttes de gel vont dans des recoins que patients et visiteurs ne touchent pas, et la direction reçoit un rapport détaillé.' },
    { q: 'Je travaille dans des bureaux près du dépôt ferroviaire : passez-vous hors des horaires ?', a: 'Oui, à l’heure qui vous arrange, y compris le samedi. Coin café, kitchenette, vestiaires : l’appât est posé à l’écart des bureaux et de la nourriture, et un bilan écrit est adressé au responsable des locaux.' },
    { q: 'Des fourmis dans une école ou un équipement public de la ville : comment intervenez-vous ?', a: 'Sur commande du gestionnaire. Le passage a lieu pendant les vacances, un mercredi après-midi ou le soir, rien n’est pulvérisé, le gel est glissé hors de portée des enfants et un compte rendu suit.' },
    { q: 'Notre maison ancienne a ses planchers d’origine : faut-il craindre la charpentière ?', a: 'Un parquet sec et en bon état ne l’intéresse pas ; seule une lame mouillée ou pourrie l’attire. Guettez une poussière de bois sous une plinthe ou près d’une porte ; si vous en trouvez, envoyez une photo, et nous traiterons les galeries après avoir repéré l’origine de l’eau.' },
    { q: 'Des fourmis dans un parc comme la Saussaie-Pidoux ou Beauregard : faut-il prévenir quelqu’un ?', a: 'Non. Elles y jouent un rôle utile, travail du sol et recyclage des végétaux morts, que décrit l’université du Kentucky. Seules celles qui pénètrent dans un bâtiment justifient un traitement.' },
    { q: 'Des fourmis volantes à la fenêtre : viennent-elles de chez moi ?', a: 'Un essaim qui émerge d’une cloison trahit une colonie installée chez vous ; si elles entrent par la fenêtre ouverte, elles arrivent plutôt du dehors. Photographiez-en une et consultez [notre page sur les fourmis volantes à la maison](/blog/fourmis-volantes-maison) avant d’agir.' },
    { q: 'Pourquoi déconseillez-vous les bombes et diffuseurs vendus en magasin ?', a: 'Les sprays n’atteignent que les fourmis en surface, observe l’université de Californie ; les foggers, selon l’université du Kentucky, laissent intacts les insectes réfugiés dans les fentes. Ils éloignent en outre les fourrageuses de l’appât qu’elles auraient dû transporter.' },
    { q: 'Au bout de combien de temps la colonie est-elle éliminée ?', a: 'Le trafic retombe en général dans les **48 h**. Pour l’université de Californie, un net reflux prend cinq à dix jours, l’extinction de la fourmilière parfois davantage. Quelques ouvrières sur le gel au début n’ont rien d’inquiétant : elles le consomment.' },
    { q: 'Que faire chez moi pendant que le gel agit ?', a: 'Ne nettoyez pas les points de pose et ne pulvérisez rien. Rangez les aliments sucrés, videz la poubelle chaque soir et ne laissez pas de croquettes en libre-service : la colonie doit trouver l’appât plus attirant que votre cuisine.' },
    { q: 'Mon fils de deux ans touche à tout et nous avons un chat : est-ce compatible avec le gel ?', a: 'Oui, avec des précautions : de très petites quantités, logées derrière des appareils, dans des interstices ou à l’intérieur de boîtiers. Signalez-le en réservant ; les emplacements seront choisis en conséquence et vous seront montrés.' },
    { q: 'La garantie joue-t-elle si une nouvelle file apparaît après quelques mois ?', a: 'Oui : sur **un an**, toute réapparition de la même espèce dans les pièces traitées nous fait revenir et compléter le traitement. Si la nouvelle colonie arrive d’un logement voisin ou des communs, notre compte rendu aide à faire intervenir le gestionnaire.' },
    { q: 'Dimanche, la cuisine est envahie : assurez-vous l’urgence à Villeneuve-Saint-Georges ?', a: 'Oui, aucun jour n’est exclu, soirées comprises. Restaurant, crèche, chambre d’enfant ou lieu de soins passent devant. Écrivez-nous sur WhatsApp avec une photo, ou téléphonez au **07 68 07 72 19**, et l’horaire est calé dans la foulée.' },
    { q: 'Intervenez-vous aussi dans les communes qui bordent Villeneuve-Saint-Georges ?', a: 'Oui : à [Valenton](/fourmis/valenton), que touchent le val Saint-Georges et le quartier Nord, à [Villeneuve-le-Roi](/fourmis/villeneuve-le-roi), sur la rive opposée du fleuve, à [Choisy-le-Roi](/fourmis/choisy-le-roi) au nord-ouest et à [Vigneux-sur-Seine](/fourmis/vigneux-sur-seine), dont le ru d’Oly marque la limite.' },
    { q: 'Quelle est la marche à suivre pour un devis fourmis à Villeneuve-Saint-Georges ?', a: 'Deux clichés sur WhatsApp, l’insecte puis son itinéraire, ou un appel au **07 68 07 72 19**. Vous saurez de quelle fourmi il s’agit, jusqu’où elle s’est répandue et combien coûtera l’intervention, devis écrit à l’appui, gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VSG,
    INSEE_VSG,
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
      titre: 'Se débarrasser des fourmis à Villeneuve-Saint-Georges (94190) : ce qu’il faut retenir',
      points: [
        '**Coût** : 120 € TTC pour démarrer en appartement ; ailleurs, chiffrage gratuit ([grille fourmis](/tarifs/fourmis)).',
        '**Quatre suspectes** : la noire qui sort des terrasses, la pharaon des tours chauffées, la charpentière logée dans le bois trempé, la minuscule brune des squares.',
        '**La file guide le technicien** jusqu’à la brèche, bien avant le moindre produit.',
        '**Cible : la pondeuse**, que l’appât partagé atteint pour l’élimination de la colonie.',
        '**Bombe insecticide interdite** d’ici notre passage : elle décime l’avant-garde, la reine survit.',
        '**Douze mois couverts**, avec un document à présenter au propriétaire, à la copropriété ou à l’inspecteur.',
        '**Disponibles chaque jour**, matin, après-midi et soir, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Mesures, durées de vie, rapidité des appâts : nos affirmations sur les fourmis s’appuient sur des travaux universitaires et des articles encyclopédiques, référencés tout en bas. Pour remonter aux origines d’une colonie, de la fondation à l’essaimage, lisez [notre dossier sur la reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Insecte non identifié ? Testez notre [aide à la reconnaissance des nuisibles](/identifier-nuisible), regardez [nos portraits de fourmis](/fourmis) ou lisez [notre traitement des fourmis, étape par étape](/services/fourmis).',
    methodes: {
      titre: 'À Villeneuve-Saint-Georges, nos méthodes de traitement anti-fourmis',
      intro: 'HBM de l’entre-deux-guerres, grand ensemble du Plateau, pavillon à jardin, commerce du centre : chaque bâtiment a sa fourmi, et donc sa réponse.',
      items: [
        { t: 'Choisir l’appât', x: 'Sucre au printemps, protéines quand le couvain grandit : les besoins d’une colonie changent. Le gel suit ces besoins, en petites doses que les ouvrières transportent jusqu’au couvain.' },
        { t: 'Traiter la fourmilière accessible', x: 'Sous une dalle, dans une jardinière, au creux d’une poutre : quand le nid se laisse atteindre, notre technicien **Certibiocide** le traite directement en plus du gel, et injecte le produit dans les galeries d’une charpentière.' },
        { t: 'Fermer les passages', x: 'Seuils, gaines, coffrages, traversées de tuyaux et de câbles sont rebouchés une fois la file tarie, comme le préconisent les entomologistes du Kentucky.' },
        { t: 'Raisonner à l’échelle de l’immeuble', x: 'Pour une fourmi des bâtiments chauffés, nous soumettons au bailleur un plan qui englobe tous les appartements signalés et les parties communes, traités dans la même période.' },
        { t: 'Bannir les fausses solutions', x: 'Aucune bombe sur les pistes tant que l’appât circule, aucun fumigène : abattre des ouvrières reste vain si la reine pond toujours.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Villeneuve-Saint-Georges : six arguments en faveur de notre société de désinsectisation',
      items: [
        { t: 'Pas de surprise sur le prix', x: 'Un appartement coûte au moins 120 € TTC ; le reste fait l’objet d’un chiffrage préalable sans frais.' },
        { t: 'L’espèce d’abord', x: 'Un gel mal choisi reste intact : nous identifions avant de traiter.' },
        { t: 'La reine en ligne de mire', x: 'Ce qu’on voit n’est qu’une fraction de la colonie ; le résultat dépend de la pondeuse.' },
        { t: 'Des professionnels certifiés', x: 'Techniciens Certibiocide, produits autorisés, doses minimes hors de portée.' },
        { t: 'Des documents pour le bailleur', x: 'Rapport écrit pour organiser une intervention par immeuble quand plusieurs foyers sont concernés.' },
        { t: 'Un suivi de bout en bout', x: 'Contrôle et retour sous garantie, du Centre au val Saint-Georges.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Villeneuve-Saint-Georges : à faire et à proscrire en attendant le technicien',
      faire: [
        'Enfermer **sucre, sirop, biscuits et céréales** dans des bocaux.',
        'Retirer la **gamelle** dès que l’animal a mangé.',
        'Noter l’heure et l’endroit où la **file** apparaît.',
        'Prendre une **photo nette** d’une fourmi, pièce de monnaie à côté.',
        'Informer le **syndic ou le bailleur** si les voisins sont touchés.',
      ],
      eviter: [
        'Arroser les fourmis d’**insecticide** en spray.',
        'Lancer un **fumigène** dans le logement.',
        'Récurer le trajet au **chlore**.',
        'Disposer des **appâts du commerce** un peu partout.',
        'Reboucher le **passage** avant notre venue.',
      ],
      note: 'Une colonne qui part de l’évier vers le placard à gâteaux ? Notre guide [chasser les fourmis de la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous aide à patienter jusqu’à notre visite.',
    },
    tarifsIntro: 'À Villeneuve-Saint-Georges, trois paramètres pèsent sur la facture d’un traitement anti-fourmis : la fourmi identifiée, les mètres carrés, et l’ajout éventuel d’un jardin ou de communs. Envoyez des photos : le chiffrage suit.',
    garantie: {
      titre: 'Villeneuve-Saint-Georges : les fourmis reviennent avant un an, que se passe-t-il ?',
      paras: [
        'Un retour s’explique en général de trois façons : une colonie voisine, dans un logement mitoyen, une terrasse ou une gaine collective, découvre un autre passage ; une boiserie restée humide attire une charpentière nouvelle ; ou un spray employé trop tôt a tué les ouvrières avant qu’elles ne rapportent le gel.',
        'Douze mois durant, il suffit d’un appel : le technicien revient, vérifie qu’il s’agit bien de la même fourmi et relance le traitement des pièces concernées. Lorsque la colonie loge chez un voisin ou dans une gaine commune, son rapport écrit étaye votre demande au gestionnaire.',
      ],
    },
    pros: {
      titre: 'Bailleurs, commerces, entreprises et établissements de Villeneuve-Saint-Georges : la lutte contre les fourmis',
      intro: 'Deux ménages sur trois locataires, un marché deux fois par semaine, un nœud ferroviaire et un centre hospitalier : chaque client professionnel reçoit un rapport écrit.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Visite des appartements déclarés, puis des caves, halls et gaines : contre une fourmi des immeubles chauffés, un traitement à moitié ne sert à rien.' },
        { t: 'Commerces et métiers de bouche', x: 'Intervention avant l’ouverture, appâts éloignés des denrées, rapport utile lors d’un contrôle des services vétérinaires ou d’hygiène (règlement (CE) 852/2004).' },
        { t: 'Bureaux et ateliers', x: 'Un exterminateur repère l’espèce, place le gel loin des postes et intervient hors des heures de travail.' },
        { t: 'Soins et enseignement', x: 'Passage quand les locaux sont vides, sans pulvérisation, gel hors d’atteinte, compte rendu remis à l’établissement.' },
      ],
    },
    prevention: {
      titre: 'Villeneuve-Saint-Georges : éviter le retour des fourmis après le traitement',
      items: [
        { t: 'Étanchéifier', x: 'Seuils, passages de canalisations, plinthes qui bâillent : quelques cordons de mastic suffisent.' },
        { t: 'Libérer le pied de façade', x: 'Paillis, pots et haies tenus à distance du mur, pour couper les ponts.' },
        { t: 'Traquer l’humidité', x: 'Fuite réparée, bois mouillé séché ou remplacé, gouttière dégagée.' },
        { t: 'Garder la cuisine nette', x: 'Plan de travail essuyé, aliments fermés, poubelle descendue chaque soir.' },
        { t: 'Ouvrir l’œil au printemps', x: 'Aux premières chaleurs, jetez un regard aux rebords de fenêtres, aux seuils et au bas des baies vitrées.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Villeneuve-Saint-Georges (94190) : notre société de désinsectisation sur le pont tous les jours',
      paras: [
        'Inspection imminente dans un restaurant, crèche colonisée, lieu de soins, berceau entouré de fourmis, ailées jaillissant d’un mur : de telles **urgences** doublent la file d’attente, y compris en soirée et le week-end.',
        'Un cliché par WhatsApp, ou le **07 68 07 72 19** : on vous annonce aussitôt le montant et l’heure. L’**exterminateur** quitte Saint-Maurice avec de quoi traiter les quatre espèces vues plus haut, au besoin dans un véhicule sans inscription.',
      ],
    },
    mairieNote: 'À Villeneuve-Saint-Georges, une colonie qui sort des sous-sols, des conduits ou des parties communes d’un immeuble concerne en priorité le gestionnaire : saisissez-le par courrier. Sans réponse, et si l’insalubrité s’installe, signalez-le aux services municipaux.',
  },
}

export default fiche
