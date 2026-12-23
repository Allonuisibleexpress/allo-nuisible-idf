// Cafards dans le Val-de-Marne (94) : page département écrite le 23/12/2026. Fil conducteur : le voisinage, combien de cuisines touchent la vôtre.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et 47 communes), dossiers maquettes/outils/derat-blocs/dossiers/*.txt.
// Les 47 communes ont leur page cafards : chacune est liée ici. L’Insee mesure des logements, jamais des cafards.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('94', 'Val-de-Marne')
const INSEE_CHARENTON = { label: 'Insee, dossier complet, Charenton-le-Pont (94018) : types de logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94018' }
const INSEE_ORMESSON = { label: 'Insee, dossier complet, Ormesson-sur-Marne (94055) : types de logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94055' }
const INSEE_RUNGIS = { label: 'Insee, dossier complet, Rungis (94065) : population, RP 2023, et hôtels au 1er janvier 2026', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94065' }
const COMMUNES = { label: 'Insee, dossiers complets par commune : logements des autres villes du Val-de-Marne comparées ici, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_DEP = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 47 communes du Val-de-Marne', url: 'https://geo.api.gouv.fr/departements/94/communes?fields=nom,code,population' }
const WIKI_94 = wiki('Val-de-Marne', 'confluence de la Seine et de la Marne, Bièvre, Réveillon, Morbras, départements voisins')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Combien de cuisines touchent la vôtre ? À Saint-Mandé, plus de neuf logements sur dix sont des appartements. À Marolles-en-Brie, sept sur huit sont des maisons. Entre les deux, tout le Val-de-Marne, notre département. Cette page vous aide à situer votre cas, puis vous conduit à votre ville : les 47 communes ont la leur.',
  societe: {
    titre: 'Société de désinsectisation dans le Val-de-Marne (94) : installés à Saint-Maurice, à l’écoute de 47 communes',
    paras: [
      'Le département rassemble **1 426 929 habitants** et **676 858 logements** dans **47 communes** (Insee, 2023). Les appartements y pèsent **77,5 %**, les maisons **20,4 %**. Ces deux chiffres résument notre métier ici : dans plus de trois logements sur quatre, la blatte aperçue chez vous peut concerner quelqu’un d’autre. Pas forcément, mais assez pour que la question du voisin vienne avant celle du produit.',
      'Notre **société de désinsectisation** a sa base à [Saint-Maurice](/cafards/saint-maurice), entre la Marne et le bois de Vincennes. Nous travaillons donc à domicile, au sens propre. Du lundi au dimanche, en journée comme en soirée, le tarif reste identique. Un appel, une image, et vous savez déjà si l’affaire se règle dans une seule cuisine ou s’il faut prévenir l’étage.',
      'Pour ne pas répéter quarante-sept fois la même chose, nous avons donné à chaque ville sa propre page. Ici, vous trouverez ce qui les distingue. Pour d’autres visiteurs, suivez ces liens : [punaises de lit dans le Val-de-Marne](/punaises-de-lit/val-de-marne), [puces](/puces/val-de-marne), [souris](/souris/val-de-marne), [rats](/deratisation/val-de-marne), ou [l’ensemble de nos services dans le 94](/zones/val-de-marne).',
    ],
  },
  chiffres: [
    { valeur: '97,9 %', texte: 'des logements de Charenton-le-Pont sont des appartements, la part la plus haute du département. Le traitement s’y pense à l’échelle d’une colonne d’eau.', source: INSEE_CHARENTON },
    { valeur: '87,6 %', texte: 'des logements d’Ormesson-sur-Marne sont des maisons. On y inspecte plusieurs niveaux d’un même foyer plutôt que plusieurs foyers d’un même immeuble.', source: INSEE_ORMESSON },
    { valeur: '1 249 chambres', texte: 'd’hôtel à Rungis, commune de 5 611 habitants. Dans un hôtel, le voisin de chambre peut changer chaque nuit, et le suivi doit tenir sans lui.', source: INSEE_RUNGIS },
    { valeur: '40,0 %', texte: 'des ménages du Val-de-Marne ne comptent qu’une personne. Quand on vit seul, comparer avec le palier vaut une deuxième paire d’yeux.', source: INSEE },
  ],
  quartiers: {
    titre: 'Cafards dans le Val-de-Marne : trouvez votre ville parmi huit voisinages',
    intro: 'Du bois de Vincennes aux villages de la Brie, la part d’appartements passe de plus de neuf logements sur dix à un sur huit. Nous avons classé les 47 communes en huit voisinages, du plus serré au plus espacé, ou presque. Cherchez votre nom, ouvrez la page : elle parle de vos rues.',
    zones: [
      {
        nom: 'Autour du bois de Vincennes : des voisins dessus, dessous et à côté',
        texte: '[Saint-Mandé](/cafards/saint-mande) (95,5 % d’appartements), [Vincennes](/cafards/vincennes) (94,3 %), [Charenton-le-Pont](/cafards/charenton-le-pont) et [Saint-Maurice](/cafards/saint-maurice) (93,4 %) forment le secteur le plus vertical du 94. [Fontenay-sous-Bois](/cafards/fontenay-sous-bois) s’en écarte avec 23,5 % de maisons. À Saint-Mandé, 21,4 % des résidences principales sont antérieures à 1919 ; à Saint-Maurice, 40,5 % datent de 1971 à 1990. Le réflexe commun : noter de quel côté se trouve la cuisine du voisin avant même de chercher l’insecte.',
        photo: photoVille('saint-mande', 'chaussee-de-l-etang.jpg', 'Immeubles de la chaussée de l’Étang tournés vers le bois de Vincennes, à Saint-Mandé', 'La **chaussée de l’Étang** à Saint-Mandé : le bois d’un côté, des appartements accolés de l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chauss%C3%A9e_%C3%89tang_-_Saint-Mand%C3%A9_(FR94)_-_2023-03-23_-_1.jpg'),
      },
      {
        nom: 'La vallée de la Bièvre et le plateau : petits logements et longues colonnes',
        texte: '[Gentilly](/cafards/gentilly) et [Le Kremlin-Bicêtre](/cafards/le-kremlin-bicetre) dépassent 90 % d’appartements. Les logements d’une pièce représentent 18,9 % des résidences principales à Gentilly et 18,6 % à [Cachan](/cafards/cachan). Suivent [Arcueil](/cafards/arcueil), [Villejuif](/cafards/villejuif), [Fresnes](/cafards/fresnes), où 44,0 % des résidences principales datent de 1946 à 1970, et [L’Haÿ-les-Roses](/cafards/l-hay-les-roses), où une habitation sur quatre est une maison. Dans un studio, lit et évier partagent la même pièce : le gel se place vite, mais il faut vider le bon placard.',
        photo: photoVille('cachan', 'aqueduc-arches.jpg', 'Hautes arches de l’aqueduc de Cachan photographiées depuis le sol', 'Les **arches de Cachan** : la vallée de la Bièvre réunit une forte part de studios et de petits appartements.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cachan_(94)_Aqueduc_410.jpg'),
      },
      {
        nom: 'Le confluent et la Seine : cinq grandes villes et leurs longues files d’immeubles',
        texte: 'La Marne rejoint la Seine entre Charenton et [Alfortville](/cafards/alfortville). Autour du fleuve, [Ivry-sur-Seine](/cafards/ivry-sur-seine), [Vitry-sur-Seine](/cafards/vitry-sur-seine), [Choisy-le-Roi](/cafards/choisy-le-roi) et [Maisons-Alfort](/cafards/maisons-alfort) réunissent grands ensembles, programmes récents et rues de maisons. À Ivry, 21,8 % des résidences principales n’ont qu’une pièce et 16,1 % des ménages sont là depuis moins de deux ans : un voisin peut changer avant la fin d’un suivi. À Vitry, un logement sur cinq ou presque est une maison (18,4 %).',
        photo: photoVille('ivry-sur-seine', 'centre-ville-renaudie.jpg', 'Architecture en angles du centre d’Ivry-sur-Seine, près de l’hôtel de ville', 'Le **centre d’Ivry** : quand les occupants changent, le relevé d’un immeuble doit rester lisible pour les suivants.', 'H4stings', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_d%27Ivry_et_centre_ville.jpg'),
      },
      {
        nom: 'Les boucles de la Marne : l’immeuble et la maison dans la même ville',
        texte: 'Ici, les deux modes de vie se côtoient. [Saint-Maur-des-Fossés](/cafards/saint-maur-des-fosses) possède le plus grand nombre de maisons du département, **12 859**, et près de deux fois plus d’appartements. [Champigny-sur-Marne](/cafards/champigny-sur-marne) la suit avec 10 424 maisons. [Bry-sur-Marne](/cafards/bry-sur-marne), [Le Perreux-sur-Marne](/cafards/le-perreux-sur-marne) et [Joinville-le-Pont](/cafards/joinville-le-pont) comptent de 22,8 à 35,1 % de maisons ; [Nogent-sur-Marne](/cafards/nogent-sur-marne) reste à 86,4 % d’appartements. La première question posée au téléphone sera : mur partagé ou jardin tout autour ?',
        photo: photoVille('joinville-le-pont', 'canal-de-polangis.jpg', 'Jardins au bord du canal de Polangis, à Joinville-le-Pont', 'Le **canal de Polangis** : au bord de la Marne, une maison se vérifie depuis son niveau le plus bas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Polangis_vu_depuis_Quai_Polangis_-_Joinville-le-Pont_(FR94)_-_2021-02-04_-_1.jpg'),
      },
      {
        nom: 'De Créteil à Limeil : les grandes résidences et leur gestionnaire',
        texte: '[Créteil](/cafards/creteil) aligne **37 493 appartements**, plus qu’aucune autre ville du Val-de-Marne. À [Valenton](/cafards/valenton) et à [Bonneuil-sur-Marne](/cafards/bonneuil-sur-marne), un ménage sur deux loue un HLM (51,5 % et 51,1 %) ; à [Boissy-Saint-Léger](/cafards/boissy-saint-leger), un peu plus d’un sur trois. [Limeil-Brévannes](/cafards/limeil-brevannes) est la plus récente du groupe : 36,0 % de ses résidences principales ont été achevées entre 2006 et 2020. Le bon interlocuteur peut donc être un gestionnaire unique, capable de faire ouvrir plusieurs portes la même semaine.',
        photo: photoVille('creteil', 'choux-de-creteil.jpg', 'Tours rondes à balcons en pétales, les Choux de Créteil, derrière la cime des arbres', 'Les **Choux de Créteil** : dans la ville aux 37 493 appartements, on compte les logements touchés avant de traiter.', 'Paul Fleury', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Choux_de_Cr%C3%A9teil_-_panoramio_(6).jpg'),
      },
      {
        nom: 'Rungis, Orly et leurs abords : des voisins qui ne font que passer',
        texte: '[Rungis](/cafards/rungis), [Orly](/cafards/orly), [Chevilly-Larue](/cafards/chevilly-larue) et [Thiais](/cafards/thiais) totalisent **2 323 chambres d’hôtel**, sur les 7 965 du département. S’y ajoutent le marché d’intérêt national, des entrepôts et l’aéroport. Marchandises, bagages et équipes y circulent sans cesse. Un insecte vu dans une réserve peut être arrivé le matin même : nous isolons d’abord le lot, puis nous vérifions si le bâtiment est touché. Les habitants de ces quatre villes, eux, trouveront sur leur page les conseils pour la maison et l’appartement.',
        photo: photoVille('orly', 'cite-jardin-rue-goujon.jpg', 'Toits de tuiles et haies basses, rue Pierre-Goujon, dans la Cité Jardin d’Orly', 'La **Cité Jardin d’Orly** : à deux pas des zones d’activité, des foyers qui ont besoin de réponses domestiques.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pierre_Goujon_-_Orly_(FR94)_-_2022-04-14_-_1.jpg'),
      },
      {
        nom: 'La Seine du sud : trois villes, trois équilibres entre maison et immeuble',
        texte: 'En remontant le fleuve, le voisinage se desserre. [Villeneuve-Saint-Georges](/cafards/villeneuve-saint-georges) garde 69,1 % d’appartements et 34,3 % de ménages en HLM. [Ablon-sur-Seine](/cafards/ablon-sur-seine), 5 988 habitants, en a 66,6 %, mais seulement 12,8 % d’HLM. [Villeneuve-le-Roi](/cafards/villeneuve-le-roi) bascule : 53,6 % de maisons. Pour ces trois communes, la recherche commence par une distinction simple. Une petite blatte brune en étage renvoie vers la cuisine et la gaine ; une grande noire au rez-de-chaussée renvoie vers les évacuations.',
        photo: photoVille('ablon-sur-seine', 'ecluse.jpg', 'Plan d’eau et écluses de la Seine à Ablon', 'Les **écluses d’Ablon** : au sud du département, l’espèce aperçue dit s’il faut monter ou descendre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cluses_Ablon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Le plateau de Brie et ses lisières : la maison d’abord, le voisin ensuite',
        texte: 'Dans neuf de ces douze communes, la maison l’emporte : [Ormesson-sur-Marne](/cafards/ormesson-sur-marne), [Marolles-en-Brie](/cafards/marolles-en-brie), [Mandres-les-Roses](/cafards/mandres-les-roses), [Périgny](/cafards/perigny), [Santeny](/cafards/santeny), [Noiseau](/cafards/noiseau), [Villecresnes](/cafards/villecresnes), [La Queue-en-Brie](/cafards/la-queue-en-brie) et, de peu, [Sucy-en-Brie](/cafards/sucy-en-brie) (51,2 %). [Villiers-sur-Marne](/cafards/villiers-sur-marne), [Le Plessis-Trévise](/cafards/le-plessis-trevise) et [Chennevières-sur-Marne](/cafards/chennevieres-sur-marne) restent à dominante d’appartements. Dans une maison isolée, il n’y a personne à prévenir, mais davantage de pièces à parcourir : cellier, garage, buanderie, sous-sol.',
        photo: photoVille('mandres-les-roses', 'allee-des-cerisiers.jpg', 'Pavillons et jardins de l’allée des Cerisiers, à Mandres-les-Roses', 'L’**allée des Cerisiers** à Mandres-les-Roses : quand aucun mur n’est partagé, la piste se suit à l’intérieur de la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Cerisiers_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafards du Val-de-Marne : lequel passe chez le voisin, lequel monte du sous-sol ?',
    intro: 'Dans un département où l’on vit surtout en appartement, identifier l’insecte sert à répondre à une question pratique : faut-il frapper à la porte d’à côté ou descendre à la cave ? Les quatre portraits ci-dessous donnent la réponse la plus probable.',
    items: [
      {
        nom: 'La blatte germanique, celle qui traverse les cloisons',
        texte: 'Brun clair, deux barres sombres derrière la tête, moins de deux centimètres. Elle vit au chaud, près de l’eau, et peut suivre un tuyau d’une cuisine à l’autre. Si vous la reconnaissez dans un immeuble, parlez-en au voisin dont l’évier est adossé au vôtre. Une réponse négative est aussi une information précieuse ([comment la reconnaître](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : en appartement, elle invite à interroger la cuisine mitoyenne.' },
      },
      {
        nom: 'La blatte orientale, celle qui reste en bas',
        texte: 'Marron très foncé à noire, jusqu’à **29 mm**, la démarche lente. Caves, égouts et canalisations sont son domaine. Dans un immeuble, elle concerne plutôt le syndic ; dans un pavillon de la Brie, c’est votre propre sous-sol qu’il faut éclairer. Sa capsule, qui contient de 12 à 18 œufs, est déposée près de la nourriture ([le cafard noir de la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : la voir au rez-de-chaussée conduit vers la cave plutôt que vers l’étage.' },
      },
      {
        nom: 'L’oothèque, un déménagement en miniature',
        texte: 'La femelle germanique porte ses œufs avec elle : une trentaine, dans un étui long d’environ **6 mm**. Lorsqu’elle change de cachette, la génération suivante la suit. C’est pourquoi disperser une colonie avec un aérosol est une si mauvaise idée en immeuble. L’éclosion survient au bout d’un mois environ ([les étapes du cycle](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** au bout de l’abdomen : une seule femelle déplacée peut transporter une trentaine d’œufs.' },
      },
      {
        nom: 'La nymphe, preuve d’un foyer tout proche',
        texte: 'Trois millimètres, une couleur sombre, pas d’ailes. Un adulte isolé peut s’être égaré depuis le palier ; plusieurs petites blattes au même endroit racontent une naissance dans les parages. Dans ce cas, le premier logement à traiter est le vôtre, et les voisins sont à contrôler, pas à accuser ([la photo du bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes** groupées : le refuge se trouve probablement dans la pièce où vous les voyez.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi le voisinage pèse si lourd contre les cafards dans le Val-de-Marne',
    paras: [
      'Prenons deux familles. L’une habite Charenton, l’autre Ormesson. La même blatte germanique arrive dans les deux cuisines, cachée dans un carton. À Ormesson, elle devra se contenter de la maison. À Charenton, si la gaine n’est pas étanche, elle dispose d’un chemin vers le dessus et le dessous. L’insecte n’a pas changé, ses possibilités si. Voilà pourquoi nous demandons toujours un numéro d’étage, et pas seulement une adresse.',
      'Huit communes du 94 dépassent 90 % d’appartements : Charenton, Saint-Mandé, Le Kremlin-Bicêtre, Vincennes, Saint-Maurice, Gentilly, Créteil et Ivry. Dix autres comptent davantage de maisons que d’appartements. Dans les premières, un traitement isolé peut réussir, à condition de contrôler les logements qui touchent le vôtre. Dans les secondes, l’effort porte sur le tour complet de la maison. Aucune de ces listes ne désigne une ville plus infestée : elles décrivent des murs.',
      'Le voisinage change aussi avec le temps. L’Insee recense **69 531 ménages** installés depuis moins de deux ans, et **289 739** présents depuis dix ans ou plus. Les anciens connaissent l’histoire de l’immeuble : une fuite au deuxième, un appartement resté vide, un traitement déjà fait. Les nouveaux n’en savent rien et apportent leurs propres appareils. Une affiche dans le hall, datée et sans nom, met les deux au même niveau d’information.',
      'Restent les logements où personne ne répond. Le département en compte **39 944 vacants**, auxquels s’ajoutent 14 347 résidences secondaires ou occasionnelles. Une porte close au milieu d’une colonne gêne le diagnostic. Le syndic ou le bailleur peut joindre le propriétaire ; de notre côté, nous posons des pièges dans les logements accessibles qui l’entourent. S’ils restent vides, la porte close devient un détail. S’ils se remplissent autour d’elle, elle passe en tête de liste.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards dans le Val-de-Marne (94) : commencer chez vous, élargir seulement s’il le faut',
    etapes: [
      { t: 'Situer le logement parmi les autres', x: 'Étage, porte, cuisine mitoyenne ou non, voisin prévenu ou non : quatre réponses, une photo, et nous annonçons l’espèce probable. Le prix démarre **dès 120 € TTC pour un T1 ou un T2** ; maison, grand appartement et immeuble reçoivent un devis gratuit ([tarifs du traitement](/tarifs/cafards)).' },
      { t: 'Chercher le foyer, puis la sortie', x: 'Le technicien explore d’abord les cachettes tièdes de votre cuisine. Il regarde ensuite par où l’insecte pourrait quitter la pièce : tuyau, gaine, plinthe, dessous de porte. La première recherche dit où traiter, la seconde dit qui avertir.' },
      { t: 'Traiter le foyer sans le disperser', x: 'Le **gel appât** est consommé sur place, sans pousser la colonie vers la cloison. La **vapeur sèche** nettoie les surfaces résistantes. L’**insecticide professionnel**, en pulvérisation ciblée, est réservé aux cas étendus et aux locaux bas, par un technicien Certibiocide.' },
      { t: 'Relire les pièges et conclure', x: 'Au retour de contrôle prévu dans le devis, les captures décident. Tout est vide : nous colmatons les passages et remettons l’attestation. Un piège se remplit près de la gaine : nous proposons d’inspecter la porte voisine. La **garantie d’un an** couvre les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards dans le Val-de-Marne (94) : cinq histoires de voisinage, données en exemple',
    cas: [
      { t: 'Exemple type : deux cuisines dos à dos', x: 'Au troisième étage, un locataire trouve des insectes derrière son four. Le mur donne sur la cuisine d’à côté. On pose des pièges des deux côtés : ceux du voisin restent vides. Un seul logement est traité, l’autre garde ses pièges un mois de plus.' },
      { t: 'Exemple type : la maison sans voisin', x: 'Une famille du plateau briard voit une blatte brune au premier, une autre au rez-de-chaussée. Sans gaine commune, on cherche d’abord une source à l’intérieur. Elle se trouve dans un appareil entreposé au cellier puis monté dans la chambre d’un adolescent. Deux points de traitement suffisent.' },
      { t: 'Exemple type : la chambre d’hôtel et la bagagerie', x: 'Un client signale un insecte à la réception. La chambre est contrôlée, les chambres contiguës aussi. Les pièges parlent ailleurs, dans le local où l’on garde les valises. Le traitement change de porte, et l’hôtel conserve un compte rendu daté.' },
      { t: 'Exemple type : le commerce au pied de l’immeuble', x: 'Le gérant et l’habitante du premier se renvoient la question. Un plan des tuyaux les met d’accord : l’évacuation de l’un passe derrière l’évier de l’autre. Deux devis distincts, une date commune, et le colmatage du passage une fois l’activité terminée.' },
      { t: 'Exemple type : la garde alternée', x: 'Un enfant fait la navette entre deux appartements avec un sac et une boîte à goûter. Des blattes sont trouvées dans le premier. Le second est inspecté par précaution, le sac vidé et lavé. Rien n’y est capturé, aucun traitement n’est vendu.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards chez vous, chez le voisin ou dans la gaine : qui paie dans le Val-de-Marne ?',
    paras: [
      'Dans le 94, les locataires sont les plus représentés : **335 959 ménages**, soit 54,0 %, face à 272 028 propriétaires occupants (Insee, 2023). Pour eux, l’article 6 de la loi du 6 juillet 1989 pose le principe d’un logement décent, sans infestation de nuisibles. Le bailleur est donc le premier destinataire de votre courrier. Il peut répondre que l’entretien est en cause : d’où l’utilité de photos datées et d’un constat précis.',
      'Près de la moitié d’entre eux occupent un HLM loué vide : **163 072 ménages**, 26,2 % du total départemental, avec des écarts considérables, 51,5 % à Valenton contre 4,7 % à Ormesson. Dans un parc social, votre signalement gagne en force s’il rejoint celui d’un voisin de colonne. Indiquez chacun votre étage. Le gestionnaire voit alors un tracé, et non deux plaintes séparées.',
      'Quand l’insecte circule par la gaine, le local à poubelles ou la cave commune, le **syndic** ou le bailleur organise le traitement de ces parties. La dépense fait partie des charges que le locataire peut avoir à rembourser, d’après service-public.fr. Si le dialogue se bloque, l’**ADIL** explique les règles gratuitement, et le **conciliateur de justice** cherche un accord sans imposer de décision ([le guide du qui paie quoi](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quand on trouve des cafards dans un appartement du Val-de-Marne, combien de voisins faut-il prévenir ?', a: 'Commencez par ceux dont la cuisine ou la salle de bains touche la vôtre : au-dessus, au-dessous et derrière la cloison. Le reste de la cage d’escalier attendra le résultat des pièges. Prévenez aussi le gardien ou le syndic, qui saura si un autre étage s’est déjà manifesté.' },
    { q: 'Mon voisin refuse d’ouvrir sa porte au technicien : le traitement est-il inutile ?', a: 'Non. Votre logement peut être traité, et les passages entre les deux cuisines examinés de votre côté. Des pièges posés près du mur commun montreront si des insectes continuent d’arriver. En cas de blocage durable, c’est au syndic ou au bailleur de reprendre contact avec l’occupant.' },
    { q: 'Vous êtes basés à Saint-Maurice : cela change-t-il quelque chose pour une ville du 94 ?', a: 'Le département est notre point de départ quotidien, ce qui aide à caler un rendez-vous ou un contrôle. Le prix, lui, reste le même que pour les autres départements. L’heure de passage vous est donnée à l’appel, selon la tournée en cours.' },
    { q: 'Pourquoi une page différente pour chacune des 47 communes ?', a: 'Parce qu’un appartement de [Vincennes](/cafards/vincennes) et une maison de [Santeny](/cafards/santeny) ne posent pas les mêmes questions. Chaque page part des logements, des quartiers et des commerces de la ville. Celle que vous lisez sert de carte ; pour les détails pratiques, choisissez votre commune.' },
    { q: 'Entre Créteil et Vitry-sur-Seine, y a-t-il une ville plus touchée par les cafards ?', a: 'Personne ne peut le dire honnêtement : nous ne connaissons aucun comptage des blattes par commune. [Créteil](/cafards/creteil) a plus d’appartements, [Vitry](/cafards/vitry-sur-seine) davantage de maisons. Cela modifie l’organisation d’un traitement, mais ne dit rien de ce qui se passe chez vous.' },
    { q: 'J’habite un studio à Ivry, Gentilly ou Cachan : où chercher dans si peu d’espace ?', a: 'Dans l’ordre : le dos du petit réfrigérateur, le dessous de la plaque, le meuble de l’évier, le caisson de douche. Dégagez aussi ce qui est rangé contre le mur technique. Si vous dormez à deux mètres de la cuisine, notre article sur le [cafard dans la chambre](/blog/cafard-dans-la-chambre) répond à vos questions.' },
    { q: 'Je travaille dans l’alimentaire à Rungis : puis-je rapporter des cafards à la maison ?', a: 'C’est possible avec un carton, une caisse ou un sac posé au sol, mais ce n’est pas une fatalité. Laissez les emballages sur place, videz votre sac avant de rentrer et rangez vos chaussures de travail à part. Un piège dans l’entrée suffit ensuite à surveiller.' },
    { q: 'Un stand de marché ou un commerce ambulant peut-il être suivi contre les cafards ?', a: 'Le local de stockage, la réserve et le point de préparation peuvent l’être. Ce sont eux qui restent en place entre deux marchés. Expliquez-nous où les denrées passent la nuit et comment les caisses reviennent : le plan de surveillance suivra ce trajet.' },
    { q: 'Le vide-ordures de l’immeuble peut-il abriter des blattes ?', a: 'Oui, s’il offre des restes, de la chaleur ou de l’humidité. Gardez la trappe fermée, n’y jetez pas de sac ouvert et signalez les coulures. Son nettoyage et son traitement relèvent des parties communes, donc du syndic ou du bailleur, pas d’un occupant isolé.' },
    { q: 'Après une cave inondée près de la Marne ou de la Seine, faut-il craindre les cafards ?', a: 'Une inondation ne crée pas de blattes, mais elle peut laisser un sous-sol humide, milieu qui convient à la blatte orientale. Séchez, jetez les cartons mouillés, vérifiez les bondes et placez deux pièges. Un traitement ne se décide qu’après une capture ou une photo.' },
    { q: 'Un chantier au pied de mon immeuble peut-il déplacer des cafards ?', a: 'Des travaux qui ouvrent une gaine ou un ancien local peuvent déranger des insectes déjà présents. Un chantier de voirie, seul, ne prouve rien. Relevez les dates : si les premières observations suivent l’ouverture d’un mur, transmettez cette information au syndic et à notre technicien.' },
    { q: 'Combien de temps faut-il laisser les pièges chez un voisin qui n’a rien vu ?', a: 'Deux à trois semaines donnent déjà une bonne indication, à condition de les placer sous l’évier et derrière le réfrigérateur. Écrivez la date au dos. S’ils restent vides, on peut les conserver jusqu’au contrôle de votre propre logement, sans rien traiter chez lui.' },
    { q: 'Dans une maison de Sucy, Villecresnes ou Ormesson, un seul passage du technicien suffit-il ?', a: 'Cela dépend de l’espèce et du nombre de pièces atteintes ; le devis indique ce qui est prévu. L’avantage de la maison est de ne pas dépendre d’un tiers. L’inconvénient est sa surface : un sous-sol oublié peut faire durer l’affaire.' },
    { q: 'Le bruit et les vibrations du RER font-ils sortir les cafards ?', a: 'Nous n’avons aucune donnée qui le montre. La sortie d’une blatte s’explique plus simplement par la nuit, la faim, l’eau ou une cachette trop pleine. Près d’une voie ferrée comme ailleurs, observez la pièce et l’heure plutôt que le passage des trains.' },
    { q: 'Mon enfant est asthmatique et l’immeuble a des blattes : que demander ?', a: 'Dites-le dès l’appel, car les blattes produisent des allergènes capables d’aggraver l’asthme. Nous chercherons à limiter les pulvérisations au profit du gel et de la vapeur. Après l’élimination, aspirez puis lavez les recoins. Pour la santé de l’enfant, voyez son médecin.' },
    { q: 'Les cafards passent-ils sous la porte palière ?', a: 'Une blatte peut emprunter un jour suffisant sous une porte, surtout la nuit. Ce n’est pas le seul chemin : le pourtour des tuyaux compte davantage dans une cuisine adossée à une autre. Un bas de porte est un complément utile, jamais un traitement.' },
    { q: 'Puis-je poser moi-même du gel et demander seulement un contrôle ?', a: 'Vous pouvez nous décrire ce que vous avez déjà fait : produit, date, emplacements. Un gel de magasin mal placé ou recouvert par un nettoyant reste sans effet. Le technicien vérifiera l’activité et vous dira s’il faut reprendre à zéro ([pourquoi un gel échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Une copropriété de 60 lots doit-elle traiter tous les appartements en même temps ?', a: 'Pas d’office. Une enquête par colonne montre quels logements sont concernés. On traite ceux-là, on surveille ceux qui les touchent, et l’on élargit si les captures le justifient. Le conseil syndical reçoit un plan simple à présenter en assemblée.' },
    { q: 'Que faire si les cafards reviennent après le traitement du palier ?', a: 'Envoyez une photo et rappelez la pièce traitée. Nous comparerons avec le plan initial : même mur, nouvelle entrée, ou logement voisin jamais ouvert ? La garantie d’un an s’applique à votre logement traité ; la cause extérieure est transmise à celui qui peut agir dessus.' },
    { q: 'Vous intervenez aussi de l’autre côté de la limite du Val-de-Marne ?', a: 'Oui. Consultez [Paris](/cafards/paris) au nord-ouest, [la Seine-Saint-Denis](/cafards/seine-saint-denis) au nord-est, [la Seine-et-Marne](/cafards/seine-et-marne) à l’est, [l’Essonne](/cafards/essonne) au sud et [les Hauts-de-Seine](/cafards/hauts-de-seine) à l’ouest. Le numéro et le prix de départ sont identiques partout.' },
    { q: 'Comment obtenir un devis quand on ne sait pas d’où viennent les cafards ?', a: 'Pas besoin de le savoir : la visite sert à cela. Envoyez une photo au **07 68 07 72 19** par WhatsApp, avec la surface, l’étage et la position de la cuisine. Le devis gratuit porte sur votre logement ; si l’origine se révèle commune, un second document sera adressé au gestionnaire.' },
  ],
  faqComplete: true,
  sources: [INSEE, INSEE_CHARENTON, INSEE_ORMESSON, INSEE_RUNGIS, COMMUNES, GEO_DEP, WIKI_94, WIKI_GERMANIQUE, WIKI_ORIENTALE, UC_IPM, LOI_89_CAF, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Cafards dans le Val-de-Marne (94) : les réponses courtes',
      points: [
        '**Où ?** Dans les 47 communes, depuis notre base de Saint-Maurice.',
        '**Combien ?** Dès 120 € TTC pour un T1 ou un T2, devis gratuit pour les autres surfaces ([prix cafards](/tarifs/cafards)).',
        '**Quand ?** Tous les jours, soir et week-end compris, sans supplément.',
        '**En appartement ?** Identifier les cuisines mitoyennes avant de choisir le périmètre.',
        '**En maison ?** Faire le tour complet, du cellier à l’étage.',
        '**Avec quoi ?** Gel appât, vapeur sèche, insecticide ciblé, puis colmatage.',
        '**Et après ?** Attestation à transmettre et garantie d’un an sur les pièces traitées.',
      ],
    },
    barometre: 'Appartements, maisons, locataires, hôtels : tous ces chiffres viennent de l’Insee et décrivent la façon d’habiter le Val-de-Marne. Ils ne mesurent aucune infestation. Quand nous rapprochons deux villes, c’est pour expliquer une méthode de recherche, jamais pour établir un palmarès des cafards.',
    interventionNote: 'Voici des images prises par nos techniciens en Île-de-France. Elles montrent des refuges, des tiroirs et des dessous de meubles tels qu’ils se présentent avant le nettoyage. Le déroulé complet figure sur la page [désinsectisation des cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Quel traitement anti-cafards selon la distance au voisin, du studio de Gentilly à la maison de Noiseau ?',
      intro: 'Une bonne technique au mauvais endroit peut envoyer les insectes à côté. Nous classons donc nos méthodes en pensant au voisinage, et pas seulement à la colonie.',
      items: [
        { t: 'Mur partagé : le gel appât en priorité', x: 'Les blattes viennent à lui, elles ne fuient pas. L’UC IPM le place devant les pulvérisations pour l’efficacité. Il convient aux studios, aux colonnes d’immeubles et aux cuisines que l’on ne peut pas vider entièrement.' },
        { t: 'Surface dure et grasse : la vapeur sèche', x: 'Carrelage de plonge, joints, pieds de meubles en métal. Elle agit au contact et ne laisse aucun produit derrière elle. Le technicien l’emploie loin des prises et des matériaux sensibles, avant de poser l’appât.' },
        { t: 'Cave, local bas, foyer étendu : l’insecticide professionnel', x: 'Il est pulvérisé en bandes étroites, là où passent les blattes, avec une remise en service de la pièce annoncée à l’avance. En parties communes, une affiche prévient les habitants.' },
        { t: 'Doute sur l’origine : la pose de pièges en miroir', x: 'Un piège de chaque côté de la cloison, le même modèle, la même date. La comparaison dit d’où vient le flux. C’est l’outil le moins spectaculaire et celui qui évite le plus de traitements superflus.' },
        { t: 'Passage confirmé : le colmatage', x: 'Collerette, mastic ou mortier autour des tuyaux, une fois les captures arrêtées. Dans une gaine commune, l’accord du gestionnaire est nécessaire, et le compte rendu lui indique l’emplacement exact.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que change une équipe du Val-de-Marne quand il faut traiter des cafards',
      items: [
        { t: 'Une base au milieu des villes desservies', x: 'Saint-Maurice touche Charenton, Maisons-Alfort et Joinville. Notre journée commence dans le département.' },
        { t: 'Un périmètre justifié', x: 'Nous expliquons pourquoi un voisin doit être contrôlé, ou pourquoi il peut dormir tranquille.' },
        { t: 'Une parole neutre', x: 'Le technicien décrit des traces, des tuyaux, des captures. Il ne désigne pas de coupable dans la cage d’escalier.' },
        { t: 'Des professionnels habilités', x: 'Chaque application d’insecticide réservé est assurée par un titulaire du **Certibiocide**.' },
        { t: 'Un prix écrit', x: 'Le devis gratuit décrit les pièces, les méthodes et le contrôle prévu. Vous l’acceptez avant le premier geste.' },
        { t: 'Un document pour chacun', x: 'Occupant, propriétaire, syndic : l’attestation indique la date, le lieu et le traitement effectué.' },
      ],
    },
    attente: {
      titre: 'Cafards dans un immeuble ou une maison du 94 : quoi faire avant notre arrivée',
      faire: [
        'Repérer la **cuisine voisine** : au-dessus, au-dessous, derrière quel mur.',
        'Conserver **un insecte** dans un petit bocal fermé, même abîmé.',
        'Regrouper les **denrées ouvertes** au réfrigérateur ou dans une boîte hermétique.',
        'Vérifier que quelqu’un détient la **clé de la cave** et celle du local technique.',
        'Prévenir l’**occupant suivant** si vous quittez bientôt le logement.',
      ],
      eviter: [
        'Vaporiser le **bas de la porte** : la colonie peut partir de l’autre côté.',
        'Accuser le **voisin du dessus** avant d’avoir posé un seul piège.',
        'Déposer un **meuble infesté** dans le hall ou le local à vélos.',
        'Couper l’eau et partir en pensant **affamer** les insectes.',
        'Repeindre ou refaire les **joints** la veille du passage.',
      ],
      note: 'La salle de bains est concernée, sans aucun insecte en cuisine ? Commencez par notre article sur les [cafards et les canalisations](/blog/cafards-salle-de-bain-canalisations).',
    },
    tarifsIntro: 'Dans le Val-de-Marne, près d’un tiers des résidences principales, 32,9 %, comptent une ou deux pièces : c’est pour elles que vaut le tarif de départ. Pour les autres, le devis gratuit dépend des pièces atteintes, du nombre de logements et du contrôle à prévoir. Un voisin qui veut un traitement reçoit son propre devis.',
    garantie: {
      titre: 'Un an de garantie contre les cafards dans le 94, même quand le palier reste fermé',
      paras: [
        'Pendant douze mois, un retour de blattes dans les pièces que nous avons traitées déclenche une nouvelle vérification. Prenez une photo, notez l’heure et la pièce, puis écrivez-nous. Nous reprenons les captures précédentes pour savoir si l’insecte a survécu, s’il est arrivé avec un objet ou s’il vient d’un logement resté à l’écart.',
        'En immeuble, la meilleure alliée de cette garantie est la mémoire collective. Laissez une copie de l’attestation au gardien ou au conseil syndical. Lorsqu’un nouvel occupant emménage sur la colonne, il sait qu’un traitement a eu lieu et à qui signaler une observation.',
      ],
    },
    pros: {
      titre: 'Professionnels du Val-de-Marne : un suivi cafards qui tient compte de vos voisins',
      intro: 'Du marché de Rungis aux bureaux de Fontenay, une activité peut partager un quai, un mur ou un réseau avec une autre. Le suivi commence par cette frontière. Voir aussi [nos interventions chez les professionnels](/professionnels).',
      items: [
        { t: 'Restaurants et commerces de bouche', x: 'Le règlement (CE) 852/2004 attend des procédures contre les nuisibles. Nous fournissons plan de pièges, relevés et attestation, et contrôlons le point où la réserve touche l’immeuble ([préparer son plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Hôtels', x: 'Le 94 compte 90 établissements et 7 965 chambres. Une chambre signalée entraîne l’examen de ses voisines immédiates, puis du local de service commun.' },
        { t: 'Bailleurs, syndics et gardiens', x: 'Tableau par colonne, créneaux groupés, liste des portes restées closes. Le traitement s’étend quand les captures le demandent, et s’arrête quand elles cessent.' },
        { t: 'Bureaux, foyers et Ehpad', x: 'Cuisine partagée, tisanerie, office d’étage : les lieux collectifs passent en premier. La direction choisit l’horaire et reçoit la méthode retenue par écrit.' },
      ],
    },
    prevention: {
      titre: 'Vivre près des autres sans partager leurs cafards : cinq gestes pour le Val-de-Marne',
      items: [
        { t: 'Fermer le tour des tuyaux', x: 'Sous l’évier et derrière les toilettes, un anneau de mastic en bon état coupe le chemin le plus direct entre deux cuisines.' },
        { t: 'Convenir d’un signal', x: 'Un message au groupe de l’immeuble ou au gardien, avec la date et l’étage. Trois lignes valent mieux qu’une rumeur.' },
        { t: 'Vérifier ce qui passe de main en main', x: 'Micro-ondes donné, poussette prêtée, cartons récupérés dans le hall : on ouvre, on éclaire, puis on rentre.' },
        { t: 'Ne rien laisser la nuit', x: 'Assiettes, gamelle, sac-poubelle, eau au fond de l’évier. Une cuisine rangée le soir profite aussi à celle d’à côté.' },
        { t: 'Surveiller au changement d’occupant', x: 'Un logement vidé se contrôle facilement. Deux pièges posés entre deux locations évitent une mauvaise surprise au suivant.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards dans le Val-de-Marne (94) : protéger la pièce, puis comprendre d’où ils viennent',
      paras: [
        'Des blattes courent dans votre cuisine ce soir ? Fermez la porte, mettez la nourriture à l’abri, éloignez le lit d’enfant du mur et prenez une photo. N’utilisez pas de fumigène : dans un immeuble, il peut transformer une **urgence** en problème d’étage ([les effets d’un fumigène](/blog/fumigene-anti-cafard)).',
        'Composez ensuite le **07 68 07 72 19**. Notre **exterminateur** vous dira quand il peut passer et ce que coûtera le traitement. Restaurant avant le service, foyer collectif, logement avec une personne fragile : précisez-le dès le début de l’appel, pour que nous tenions compte de ces **urgences** dans le planning.',
      ],
    },
    mairieNote: 'Dans le Val-de-Marne, certaines communes disposent d’un service d’hygiène, d’autres orientent simplement les habitants. La mairie s’occupe de ses bâtiments et de l’espace public. Pour votre logement, écrivez au **bailleur** ; pour la cave, la gaine ou le hall, au **syndic**. Un immeuble dégradé dans son ensemble peut être signalé à la commune.',
  },
}

export default fiche
