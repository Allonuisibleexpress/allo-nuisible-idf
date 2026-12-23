// Cafards dans les Yvelines (78) : page département écrite le 23/12/2026. Fil conducteur : l’année de construction du logement, ville par ville.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et 30 communes), dossiers maquettes/outils/derat-blocs/dossiers/*.txt.
// L’Insee mesure des logements, jamais des cafards : la page le rappelle. Aucun délai ni temps de trajet annoncé.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, RUTGERS_1322, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('78', 'Yvelines')
const INSEE_VERSAILLES = { label: 'Insee, dossier complet, Versailles (78646) : période de construction des résidences principales, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78646' }
const INSEE_MONTIGNY = { label: 'Insee, dossier complet, Montigny-le-Bretonneux (78423) : période de construction des résidences principales, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78423' }
const COMMUNES = { label: 'Insee, dossiers complets par commune : logements des autres villes comparées, RP 2023, hôtels au 1er janvier 2026', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_DEP = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 259 communes des Yvelines', url: 'https://geo.api.gouv.fr/departements/78/communes?fields=nom,code,population' }
const WIKI_78 = wiki('Yvelines', 'cours de la Seine, forêts, Saint-Quentin-en-Yvelines, départements voisins')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'En quelle année votre logement a-t-il été construit ? Dans les Yvelines, la réponse va d’avant 1919 aux programmes les plus récents, et elle change notre façon de chercher un cafard. Voici le département lu par ses dates, de Versailles à Mantes et de Houilles à Rambouillet, avec la page de votre ville au bout du chemin.',
  societe: {
    titre: 'Société de désinsectisation dans les Yvelines (78) : 259 communes, quatre générations de logements',
    paras: [
      'Les Yvelines réunissent **1 485 086 habitants**, **259 communes** et **678 260 logements** (Insee, 2023). Plus d’un tiers des résidences principales, **214 682**, date des années 1971 à 1990 ; **43 607** existaient déjà avant 1919. D’un appartement ancien de Versailles à un pavillon de ville nouvelle, la blatte est la même. Ce qui diffère, c’est le nombre de fois où l’on a refait la cuisine, percé un mur ou déplacé un tuyau.',
      'Notre **société de désinsectisation** part donc de deux questions : quel âge a le bâtiment, et quel âge a la pièce où l’insecte est apparu ? Une cuisine posée l’an passé dans un mur centenaire n’a rien d’une cuisine d’origine dans un immeuble de 1975. La première peut masquer un ancien passage ; la seconde peut avoir des joints au bout de leur vie. Le reste de l’enquête se fait à la lampe, pas dans les archives.',
      'L’équipe est basée à **Saint-Maurice**, dans le Val-de-Marne, et travaille dans tout le 78 sept jours sur sept, soirée et week-end au même tarif. Cette page sert à comparer et à s’orienter. Si votre insecte n’est pas une blatte, prenez plutôt la direction des [punaises de lit dans les Yvelines](/punaises-de-lit/yvelines), des [puces](/puces/yvelines), des [souris](/souris/yvelines) ou de [tous nos services du département](/zones/yvelines).',
    ],
  },
  chiffres: [
    { valeur: '35,2 %', texte: 'des résidences principales des Yvelines ont été achevées entre 1971 et 1990. C’est la génération la plus représentée du département ; elle ne dit rien du nombre de cuisines infestées.', source: INSEE },
    { valeur: '24,5 %', texte: 'des résidences principales de Versailles sont antérieures à 1919, contre 7,2 % dans l’ensemble du département. On y cherche surtout les traces de travaux successifs.', source: INSEE_VERSAILLES },
    { valeur: '67,0 %', texte: 'de celles de Montigny-le-Bretonneux datent de 1971 à 1990. Des équipements du même âge appellent les mêmes vérifications, d’un palier à l’autre.', source: INSEE_MONTIGNY },
    { valeur: '30 jours', texte: 'environ, c’est l’incubation d’une oothèque de blatte germanique. Un contrôle trop précoce peut donc manquer une éclosion encore à venir.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards dans les Yvelines : huit secteurs, huit âges du bâti, et dix pages de ville pour continuer',
    intro: 'Repérez votre secteur, puis ouvrez la page de votre commune : elle détaille les quartiers et leur bâti. Dix villes ont aujourd’hui leur page cafards. Si la vôtre n’en a pas, lisez celle dont les logements ont à peu près le même âge ; les pourcentages ci-dessous servent à la choisir.',
    zones: [
      {
        nom: 'Versailles et ses voisines : l’avant-1919 à côté des Trente Glorieuses',
        texte: 'À [Versailles](/cafards/versailles), près d’une résidence principale sur quatre a plus d’un siècle. Passez la limite communale et le calendrier saute : à **La Celle-Saint-Cloud**, 67,4 % des résidences principales sont de 1946 à 1970 ; au **Chesnay-Rocquencourt**, la tranche 1971 à 1990 domine avec 44,6 %. **Viroflay** garde une part notable de l’entre-deux-guerres (18,3 %), **Vélizy-Villacoublay** et **Saint-Cyr-l’École** ont aussi construit après 2006. Dans l’ancien, nous cherchons le raccord ajouté ; dans les ensembles d’après-guerre, la colonne qui dessert toutes les cuisines.',
        photo: photoVille('versailles', 'avenue-pelouses.jpg', 'Doubles rangées d’arbres et trottoir pavé le long d’une grande avenue versaillaise', '**Versailles** : la plus forte part de logements d’avant 1919 parmi les trente villes que nous avons comparées.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Paris_-_Versailles_(FR78)_-_2024-06-08_-_1.jpg'),
      },
      {
        nom: 'Saint-Germain-en-Laye et Marly-le-Roi : toutes les époques dans une même ville',
        texte: '[Saint-Germain-en-Laye](/cafards/saint-germain-en-laye) n’a pas d’âge dominant écrasant : 14,3 % de logements d’avant 1919, 29,8 % de l’après-guerre, 31,8 % des années 1971 à 1990. Deux adresses voisines peuvent demander deux méthodes. S’y ajoutent six hôtels et 300 chambres, donc des bagages. À **Marly-le-Roi**, plus de trois résidences principales sur quatre sont sorties de terre entre 1946 et 1990. Pour ce secteur, donnez-nous l’année de l’immeuble dès le premier message : elle décide si l’on commence par le mur, par la gaine ou par la valise.',
        photo: photoVille('saint-germain-en-laye', 'avenue-tilleuls.jpg', 'Tilleuls taillés en rideau au-dessus d’un trottoir de Saint-Germain-en-Laye', '**Saint-Germain-en-Laye** : ici, l’adresse ne suffit pas, il faut aussi la date du bâtiment.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Pasteur_-_Saint-Germain-en-Laye_(FR78)_-_2026-09-05_-_2.jpg'),
      },
      {
        nom: 'La boucle de Seine : Sartrouville, Houilles, Maisons-Laffitte et Chatou, des maisons que l’on agrandit',
        texte: 'La boucle mêle maisons et appartements comme peu d’autres secteurs. [Houilles](/cafards/houilles) compte 42,1 % de maisons, [Sartrouville](/cafards/sartrouville) 34,7 %, **Chatou** 27,9 % et **Maisons-Laffitte** 24,2 %. Houilles se distingue par ses logements de 1919 à 1945 : 16,3 %, contre 5,9 % à l’échelle des Yvelines. Une maison de cet âge a pu recevoir une extension, une seconde salle d’eau, une cuisine déplacée. Nous demandons la liste des travaux avant celle des pièces : entre deux chantiers, un vide oublié fait un bon abri à cafards.',
        photo: photoVille('houilles', 'alignement-platanes.jpg', 'Pavillons et platanes en rideau dans une rue de Houilles', '**Houilles** : dans une maison remaniée, la jonction entre l’ancien et le neuf mérite la première visite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Nouvelle_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Autour du confluent : Conflans, Poissy, Achères et Carrières-sous-Poissy, du quai au programme neuf',
        texte: '[Conflans-Sainte-Honorine](/cafards/conflans-sainte-honorine) est la seule des trente villes comparées où les maisons (52,1 %) dépassent les appartements ; elle a aussi ses péniches habitées. En aval, [Poissy](/cafards/poissy) affiche 82,4 % d’appartements, un tiers des résidences principales venant de l’après-guerre. **Carrières-sous-Poissy** joue la carte du récent, avec 40,2 % de logements achevés de 2006 à 2020, et **Achères** en compte 20,1 %. Dans un immeuble récent, l’insecte peut être arrivé avec un meuble, sans la moindre fissure : l’interrogatoire porte sur les derniers achats.',
        photo: photoVille('carrieres-sous-poissy', 'ecluse.jpg', 'L’écluse de la Dérivation, sur la Seine, à Carrières-sous-Poissy', 'L’**écluse de Carrières-sous-Poissy** : dans cette commune, quatre résidences principales sur dix datent de 2006 à 2020.', 'Frederic Masson', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ecluse_derivation.JPG'),
      },
      {
        nom: 'La Seine médiane : Les Mureaux et Verneuil, la génération 1971 à 1990 au bord de l’eau',
        texte: 'Aux [Mureaux](/cafards/les-mureaux), 37,7 % des résidences principales sont de 1971 à 1990 ; à **Verneuil-sur-Seine**, 40,7 %. Les deux communes se ressemblent par l’âge, pas par l’occupation : les locataires forment 57,6 % des ménages dans la première et 41,6 % dans la seconde. Le dossier ne suit donc pas le même circuit. D’un côté, un bailleur à prévenir et une cage d’escalier à relever ; de l’autre, davantage de propriétaires qui décident seuls. L’inspection, elle, commence au même point : l’évacuation de la cuisine et le niveau le plus bas.',
        photo: photoVille('verneuil-sur-seine', 'talweg.jpg', 'Les jardins du Talweg, espace vert de Verneuil-sur-Seine', 'Les **jardins du Talweg** à Verneuil : même génération de logements qu’aux Mureaux, mais davantage de propriétaires.', 'Comverneuil', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Talweg.jpg'),
      },
      {
        nom: 'Le Mantois : Mantes-la-Jolie, Mantes-la-Ville et Limay, un fleuve et trois façons d’habiter',
        texte: 'Huit logements sur dix sont des appartements à [Mantes-la-Jolie](/cafards/mantes-la-jolie) (81,2 %), un peu plus d’un sur deux à **Mantes-la-Ville** (57,4 %), un sur deux à **Limay** (50,5 %). Côté dates, Mantes-la-Jolie penche vers 1946 à 1970 (33,7 %) et Limay vers 1971 à 1990 (40,2 %). Dans le Mantois, la bonne question est simple : ma cuisine touche-t-elle celle de quelqu’un d’autre ? Si oui, prévenez avant de traiter. Si non, la recherche reste chez vous, garage et buanderie compris.',
        photo: photoVille('limay', 'vieux-pont.jpg', 'Arches du vieux pont de Limay au-dessus de la Seine', 'Le **vieux pont de Limay** : de part et d’autre du fleuve, la part d’appartements change, et la recherche avec elle.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vieux_pont_de_Limay01.jpg'),
      },
      {
        nom: 'Saint-Quentin-en-Yvelines et ses abords : une ville nouvelle qui a l’âge de ses joints',
        texte: 'Ici, le calendrier est serré. À [Montigny-le-Bretonneux](/cafards/montigny-le-bretonneux), deux résidences principales sur trois datent de 1971 à 1990 ; c’est 60,7 % à **Maurepas**, 55,3 % à **Élancourt**, 48,3 % à **Plaisir**. [Trappes](/cafards/trappes) mélange l’après-guerre et le très récent (22,8 % de 2006 à 2020), **Guyancourt** a bâti près d’un tiers de ses résidences principales entre 1991 et 2005. **Les Clayes-sous-Bois** et **Bois-d’Arcy** complètent la carte. Quand tout un ensemble a été livré à la même période, une trappe mal fermée chez l’un vaut la peine d’être vérifiée chez l’autre.',
        photo: photoVille('montigny-le-bretonneux', 'canal.jpg', 'Bassin à gradins de pierre et façades modernes du quartier Saint-Quentin, à Montigny-le-Bretonneux', 'Le **canal de Montigny** : dans une ville bâtie pour l’essentiel en vingt ans, les points à contrôler se répètent d’un immeuble au suivant.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bassin_Montigny-le-Bretonneux.jpg'),
      },
      {
        nom: 'Rambouillet et le sud boisé : des logements parfois fermés plusieurs semaines',
        texte: '**Rambouillet**, que Wikipédia décrit comme une clairière dans sa forêt, compte 64,4 % d’appartements et 412 résidences secondaires ou logements occasionnels. Au-delà, les Yvelines deviennent rurales. Nous n’avons pas encore de page cafards pour ce secteur : appelez, l’équipe s’y déplace aussi. Deux particularités à nous signaler, une maison rouverte après une absence et une annexe raccordée à l’eau. Pour un autre insecte découvert à la même occasion, voyez [punaises de lit à Rambouillet](/punaises-de-lit/rambouillet).',
        photo: photoVille('rambouillet', 'gare.jpg', 'Façade de la gare de Rambouillet, dans le sud des Yvelines', 'La **gare de Rambouillet** : dans le sud du département, un logement resté fermé se contrôle dès la réouverture.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rambouillet_-_Gare04.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les cafards des Yvelines : la taille d’abord, la couleur ensuite, la pièce enfin',
    intro: 'L’âge du logement ne désigne jamais l’espèce : une blatte germanique vit très bien dans un appartement de 2015 comme dans un immeuble de 1880. Pour trancher, trois observations suffisent. Notez-les dans cet ordre, puis comparez avec les quatre fiches.',
    items: [
      {
        nom: 'Blatte germanique : 13 à 16 mm, brun clair',
        texte: 'Son signalement tient en un détail, **deux traits foncés** juste derrière la tête. Elle reste à l’intérieur, dans la cuisine, la salle de bains ou un appareil électrique tiède. D’après l’UC IPM, une seule femelle peut laisser plus de **30 000 descendants** en un an. Une seule suffit donc pour ouvrir l’enquête ([le petit cafard marron clair en détail](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: '**Blatte germanique** : on la rencontre dans des cuisines de tous les âges, des plus anciennes aux dernières livrées.' },
      },
      {
        nom: 'Blatte orientale : 18 à 29 mm, presque noire',
        texte: 'Plus grande, brillante et lente, elle ne vole pas. Ses lieux sont la cave, l’égout, la canalisation. Dans un département où l’on compte **274 240 maisons**, pensez à la bonde du garage et à l’arrière du lave-linge. Une observation au sous-sol appelle une vérification des évacuations avant toute pose de gel à l’étage ([fiche du cafard noir](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: '**Blatte orientale**, adultes et jeunes : la pièce basse et la bonde sont les premiers endroits à éclairer.' },
      },
      {
        nom: 'Oothèque : un étui d’environ 6 mm',
        texte: 'C’est la capsule d’œufs. Celle de la germanique contient à peu près trente œufs, de **18 à 50** selon les cas, et la mère la garde sur elle presque jusqu’à l’éclosion. Un étui tombé dans une rainure mérite donc l’attention : il signale qu’une femelle est passée par là, et que des jeunes peuvent suivre ([à quoi ressemblent les œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Femelle portant son **oothèque** : l’étui voyage avec elle, il change de cachette quand elle en change.' },
      },
      {
        nom: 'Jeune blatte : environ 3 mm, sombre, sans ailes',
        texte: 'On la confond avec une graine, une fourmi, une miette qui bouge. Elle est très probablement née dans le logement ou juste à côté. Si vous en voyez trois ou quatre au même endroit, ne nettoyez pas avant de photographier. Le point exact vaut mieux que le nombre ([reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** sans ailes : leur présence date l’installation mieux que l’année de l’immeuble.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi l’année de construction oriente la recherche des cafards dans les Yvelines',
    paras: [
      '**Avant 1945.** Les Yvelines comptent **79 712 résidences principales** de cette période, dont 43 607 d’avant 1919. Cuisine équipée, seconde salle d’eau, chauffage : ces aménagements ont pu y être ajoutés après coup. Nous regardons donc ce qui a changé. Où descend l’évacuation ? Le mur a-t-il été rebouché autour du tuyau ? Un ancien placard donne-t-il sur un vide ? Une réponse claire évite de traiter toute la maison.',
      '**De 1946 à 1990.** Cette période rassemble **363 867 résidences principales**, près de six sur dix. Dans un immeuble, la question porte sur la colonne : quelles cuisines partagent la même descente ? Dans un pavillon, elle porte sur l’usure : joint d’évier, clapet, trappe de baignoire. Rien ne prouve qu’une infestation soit là. Mais si elle y est, ces points se contrôlent vite, et un voisin qui habite le même plan peut comparer avec le sien.',
      '**Depuis 1991.** On imagine un logement récent à l’abri. C’est inexact : l’insecte entre avec un réfrigérateur d’occasion, un carton ou une cafetière, et il n’a pas besoin de fissure pour cela. Les Yvelines comptent **65 180 ménages** installés depuis moins de deux ans (Insee, 2023). Un emménagement est le bon moment pour inspecter ce qui entre, surtout l’électroménager ([les causes possibles dans un appartement](/blog/cafards-appartement-causes-solutions)).',
      '**Et quand personne n’est là.** Le département recense **18 096 résidences secondaires et logements occasionnels**, plus **40 022 logements vacants**. Le froid d’une maison fermée ralentit la blatte germanique : sous 15 °C, ses jeunes ne parviennent plus à l’âge adulte, indique l’université Rutgers. Cela ne signifie pas que l’infestation a disparu. Un chauffage laissé en marche, un congélateur branché ou un logement contigu occupé peuvent garder un coin tiède.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards dans les Yvelines (78) : la méthode, du premier message à l’attestation',
    etapes: [
      { t: 'Dater et décrire', x: 'Envoyez la commune, l’époque du bâtiment, l’étage, la date de la dernière rénovation et une photo de l’insecte. Nous vous répondons avec l’espèce probable et un prix : **dès 120 € TTC pour un T1 ou un T2**, sur devis gratuit au-delà ([ce qui compose le tarif](/tarifs/cafards)).' },
      { t: 'Trouver le refuge', x: 'Sur place, le technicien part de la pièce signalée et s’éloigne en cercle : appareil, meuble, tuyau, cloison, étage. Il cherche des déjections, des mues, des étuis. Il vous dit ce qu’il a vu, et ce qu’il n’a pas pu ouvrir.' },
      { t: 'Appliquer le bon traitement', x: 'Le **gel appât** forme la base, posé en points discrets près du refuge. La **vapeur sèche** vient sur le carrelage et l’inox. La **pulvérisation ciblée** d’un insecticide professionnel, entre les mains d’un technicien Certibiocide, répond aux foyers étendus ou aux pièces basses.' },
      { t: 'Contrôler, fermer, attester', x: 'Les pièges disent si la colonie recule. Les retours de contrôle suivent ce que prévoit le devis. Les passages repérés sont colmatés, puis l’**attestation** est remise avec les pièces traitées et la **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards dans les Yvelines (78) : cinq situations types, cinq époques',
    cas: [
      { t: 'Situation type, vers 1900 : la cuisine qui a changé de pièce', x: 'Imaginons un appartement ancien où l’évier se trouvait autrefois de l’autre côté du mur. L’insecte sort chaque soir au même angle, loin de tout aliment. Le vieux passage de tuyau, masqué par un meuble, explique le trajet. Un peu de gel à cet endroit, un contrôle, puis un rebouchage.' },
      { t: 'Situation type, vers 1935 : le pavillon et son annexe', x: 'Un garage a été relié à la maison et transformé en buanderie. De grandes blattes noires apparaissent près du lave-linge. Le traitement vise la pièce basse et l’évacuation, pas la cuisine où rien n’a été vu. La bonde est remise en état dans la foulée.' },
      { t: 'Situation type, vers 1965 : quatre cuisines sur une colonne', x: 'Deux locataires voient des insectes, deux autres n’osent rien dire. Le gestionnaire fait poser des pièges dans les quatre logements. Trois se remplissent. Le devis porte alors sur ces trois appartements et la gaine, avec un seul calendrier.' },
      { t: 'Situation type, vers 1985 : la salle de pause du bureau', x: 'Le distributeur de boissons est tiède jour et nuit, un plateau collecte les gouttes. Une équipe y trouve de petites blattes le lundi matin. Le traitement est posé en fin de journée, l’appareil est nettoyé dessous, et l’entretien du plateau est confié à quelqu’un.' },
      { t: 'Situation type, vers 2015 : le réfrigérateur d’occasion', x: 'Appartement récent, aucun voisin touché, un appareil acheté la semaine précédente. Les insectes tiennent autour du moteur. On isole l’appareil, on traite sur place, on surveille deux points de la cuisine. L’immeuble n’a pas besoin d’être mobilisé.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards dans les Yvelines : qui prend en charge le traitement, selon que l’on possède ou que l’on loue',
    paras: [
      'Le département est d’abord un pays de propriétaires : **360 498 ménages**, soit 58,1 % (Insee, 2023). Dans une maison, celui qui possède commande et règle. En copropriété, il agit chez lui, et le syndic prend le relais pour la gaine, le local à poubelles ou le sous-sol commun. Un relevé des pièces touchées aide à placer la frontière au bon endroit.',
      'Viennent ensuite **246 543 ménages locataires**, dont **116 828** dans un logement HLM loué vide. Le bailleur, privé ou social, doit fournir un logement décent et exempt de nuisibles : c’est l’article 6 de la loi du 6 juillet 1989. La part des HLM change fortement selon la commune : 47,5 % des ménages à Trappes, 14,3 % à Houilles. Le droit, lui, reste identique.',
      'Écrivez au bailleur, datez, joignez les photos, demandez une réponse. Si rien ne vient, l’**ADIL** renseigne sans frais et un **conciliateur de justice** peut rapprocher les points de vue, sans trancher. Pour les parties communes, la désinsectisation figure parmi les charges récupérables sur les locataires, précise service-public.fr. Un défaut d’entretien du logement peut aussi être discuté, preuves à l’appui ([location et copropriété, qui paie](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Vous déplacez-vous dans les 259 communes des Yvelines ?', a: 'Oui. Dix villes ont une page cafards détaillée, mais l’équipe se rend aussi dans les autres, bourgs du Mantois et villages du sud compris. Indiquez votre commune et votre code postal : le devis gratuit est établi pour cette adresse.' },
    { q: 'Le prix de départ est-il le même à Houilles et à Rambouillet ?', a: 'Oui, le traitement commence à **120 € TTC** pour un T1 ou un T2, où que vous soyez dans le 78. Au-delà de deux pièces, pour une maison, un immeuble ou un commerce, le chiffre dépend du lieu et vous le recevez par écrit ([page des tarifs cafards](/tarifs/cafards)).' },
    { q: 'Ma commune n’a pas de page cafards : laquelle dois-je lire ?', a: 'Choisissez par type de logement. Pavillon ou maison de ville : [Houilles](/cafards/houilles) ou [Conflans-Sainte-Honorine](/cafards/conflans-sainte-honorine). Résidence des années 1970 et 1980 : [Montigny-le-Bretonneux](/cafards/montigny-le-bretonneux). Centre ancien : [Versailles](/cafards/versailles). Grand ensemble : [Mantes-la-Jolie](/cafards/mantes-la-jolie) ou [Trappes](/cafards/trappes).' },
    { q: 'Quel délai prévoir quand on habite loin de Paris, dans l’ouest ou le sud du département ?', a: 'Il dépend de la tournée du moment, et nous vous l’indiquons au téléphone plutôt que de promettre un chiffre ici. Précisez vos horaires et les contraintes d’accès : un code, un gardien ou une clé à récupérer comptent plus que la distance.' },
    { q: 'Un immeuble ancien attire-t-il davantage les cafards qu’un immeuble récent ?', a: 'Rien ne permet de l’affirmer pour les Yvelines : à notre connaissance, aucun recensement ne croise l’âge des logements et les blattes. L’ancien offre parfois plus de vides, le récent reçoit tout de même des objets venus d’ailleurs. L’âge nous indique par où commencer la visite, pas s’il y a une infestation.' },
    { q: 'Mon appartement a moins de cinq ans et j’ai vu une blatte : est-ce un défaut de construction ?', a: 'Pas nécessairement. L’insecte peut être venu dans un colis, un appareil ou un sac. Posez un piège sous l’évier, un autre derrière le réfrigérateur, et regardez lequel se remplit. Si plusieurs logements neufs sont concernés, prévenez le syndic pour qu’il fasse examiner les gaines.' },
    { q: 'Je gère des résidences à Poissy, Sartrouville et Plaisir : peut-on les traiter dans un même dossier ?', a: 'Oui. Envoyez la liste des adresses avec, pour chacune, les étages signalés. Le devis gratuit peut distinguer chaque site, et chaque intervention donne lieu à une attestation. Vous voyez ainsi quelle résidence est traitée et laquelle demande encore un contrôle.' },
    { q: 'Je déménage d’un logement infesté vers une autre ville des Yvelines : comment ne rien emporter ?', a: 'Traitez avant le départ si vous le pouvez, puis inspectez l’électroménager, les tiroirs et les cartons de cuisine. Remplacez les vieux cartons par des bacs lisses et fermés. À l’arrivée, ouvrez les bacs de cuisine en dernier, au centre de la pièce, et installez un piège pour quinze jours.' },
    { q: 'Peut-on traiter une péniche habitée amarrée dans les Yvelines ?', a: 'Oui, nous intervenons dans les péniches qui servent de logement. L’espace est compact, la cuisine est proche des couchages : signalez les accès à la cale et la ventilation avant la visite. La page [cafards à Conflans-Sainte-Honorine](/cafards/conflans-sainte-honorine) consacre un passage à la vie sur l’eau.' },
    { q: 'Je rouvre une maison de famille restée froide tout l’hiver : les cafards sont-ils morts ?', a: 'Peut-être, mais ne le supposez pas. Sous 15 °C, les jeunes blattes germaniques ne deviennent plus adultes ; cela ne prouve pas que toutes ont disparu. Inspectez les endroits restés tièdes, le ballon d’eau chaude, le congélateur, puis laissez deux pièges pendant votre séjour.' },
    { q: 'J’habite près d’une forêt : les blattes de ma maison viennent-elles des bois ?', a: 'C’est peu probable. Les deux espèces dont parle cette page se cherchent d’abord dans le bâtiment et ses canalisations. En lisière, on prend facilement un insecte du jardin pour un cafard. Envoyez une photo avant de demander un traitement, ou comparez avec [les insectes que l’on confond avec les blattes](/blog/insectes-qui-ressemblent-aux-cafards).' },
    { q: 'Une grosse bête noire traverse mon garage à Sartrouville ou aux Mureaux : que vérifier ?', a: 'Regardez la bonde de sol, le bas de la porte et l’arrivée du lave-linge. Une blatte orientale se tient près de l’humidité et marche lentement. Remettez de l’eau dans les siphons peu utilisés, photographiez l’insecte et notez si vous le revoyez au même endroit.' },
    { q: 'Mon bailleur social gère des logements dans tout le département : à qui écrire ?', a: 'Au bailleur lui-même, à l’adresse qui figure sur votre quittance ou votre bail, avec une copie au gardien s’il y en a un. Mentionnez le bâtiment, l’escalier, l’étage et les dates. Ce sont ces repères qui permettent de relier votre signalement à celui d’un autre locataire.' },
    { q: 'Les Yvelines comptent 123 hôtels : que peut demander un établissement après un signalement ?', a: 'Une inspection de la chambre, des pièces de service situées sur le même réseau et du local bagages, puis un compte rendu écrit. Le département offre 7 637 chambres, de Versailles à Vélizy-Villacoublay et Plaisir : la taille change le nombre de pièges, pas la méthode.' },
    { q: 'Un restaurant doit-il attendre un contrôle pour organiser sa lutte contre les cafards ?', a: 'Non. Le règlement (CE) 852/2004 demande aux exploitants alimentaires des procédures de lutte contre les nuisibles, contrôle annoncé ou non. Gardez à portée de main le plan des pièges, les dates de passage et les attestations ([plan de lutte pour un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    { q: 'Faut-il quitter sa maison pendant le traitement ?', a: 'Pour un traitement au gel, vous pouvez en général rester. Si une pièce est pulvérisée, elle reste fermée le temps annoncé par le technicien, puis on aère. Prévenez-nous s’il y a un nourrisson, une personne asthmatique ou un animal : cela influe sur le choix des produits.' },
    { q: 'Un fumigène suffit-il dans un pavillon isolé ?', a: 'Nous vous le déconseillons. La fumée atteint mal le fond des cachettes, elle disperse les insectes vers d’autres pièces et peut souiller un gel posé ensuite. Une maison sans voisin accolé n’y change rien : la colonie passe de la cuisine au cellier au lieu de passer chez autrui.' },
    { q: 'Peut-on avoir les deux espèces de cafards à la fois ?', a: 'Oui, c’est possible : la petite brune en cuisine et la grande noire au sous-sol n’occupent pas les mêmes recoins. Photographiez chaque insecte séparément et notez la pièce. Le devis prévoira alors deux zones de travail, chacune avec son traitement et son contrôle.' },
    { q: 'Combien de temps avant de constater que le traitement fonctionne ?', a: 'Comptez au moins une semaine pour une baisse nette avec le gel, selon l’UC IPM. Des œufs peuvent encore éclore après : c’est le rôle du contrôle de vérifier que ces jeunes trouvent l’appât. Un piège vide deux semaines de suite parle mieux qu’une impression ([quand le gel semble ne pas marcher](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'J’habite à la limite du département : intervenez-vous aussi de l’autre côté ?', a: 'Oui. Trois pages prennent le relais selon la frontière : [cafards dans les Hauts-de-Seine](/cafards/hauts-de-seine) à l’est, [dans le Val-d’Oise](/cafards/val-d-oise) au nord et [dans l’Essonne](/cafards/essonne) au sud-est. Donnez simplement l’adresse exacte du logement à traiter.' },
    { q: 'Que faire d’une urgence cafards un dimanche, avant l’ouverture d’un commerce ?', a: 'Appelez le **07 68 07 72 19** : la ligne et l’équipe fonctionnent aussi le dimanche, sans supplément. En attendant, isolez les denrées, videz les poubelles, laissez les insectes morts en place pour identification et ne diffusez aucun aérosol près des surfaces de préparation.' },
  ],
  faqComplete: true,
  sources: [INSEE, INSEE_VERSAILLES, INSEE_MONTIGNY, COMMUNES, GEO_DEP, WIKI_78, WIKI_GERMANIQUE, WIKI_ORIENTALE, UC_IPM, RUTGERS_1322, LOI_89_CAF, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Cafards dans les Yvelines (78) : sept repères avant de choisir votre page',
      points: [
        '**Votre ville d’abord** : dix communes ont leur page, les autres sont desservies de la même façon.',
        '**L’âge du bâtiment** : il indique où chercher, il ne prouve jamais une infestation.',
        '**L’âge de la cuisine** : c’est l’information que l’on oublie de donner, et la plus utile.',
        '**Le prix** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour tout le reste.',
        '**Maison** : regardez aussi le garage, la buanderie et la bonde de sol.',
        '**Appartement** : demandez au voisin de la même colonne s’il a vu quelque chose.',
        '**Après le traitement** : attestation, contrôle selon le devis, garantie d’un an.',
      ],
    },
    barometre: 'Cette page compare des logements, pas des infestations. L’Insee compte des appartements, des années de construction et des chambres d’hôtel ; personne ne tient le registre des cafards dans les Yvelines. Une ville citée ici pour son bâti n’est donc ni plus ni moins touchée qu’une autre.',
    interventionNote: 'Les photos de chantier présentées ci-dessous viennent de nos passages en Île-de-France, sans lien avec une commune précise de cette page. Pour comprendre chaque étape dans le détail, consultez notre service [cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Cinq outils contre les cafards dans les Yvelines, et l’époque de bâtiment où chacun rend service',
      intro: 'Aucun outil n’appartient à une époque. Mais selon que le mur est plein, creux, neuf ou dix fois repris, l’un passe avant l’autre. Voici dans quel ordre nous les envisageons.',
      items: [
        { t: 'Le piège daté : partout, avant tout', x: 'Une plaquette collante, une date au feutre, un numéro. Elle ne supprime pas la colonie, elle la localise. Dans un pavillon de plusieurs niveaux, cinq pièges bien placés évitent de traiter des pièces vides.' },
        { t: 'Le gel appât : la base, du studio au pavillon', x: 'L’UC IPM lui reconnaît de meilleurs résultats que les pulvérisations. Il se glisse dans les charnières, les plinthes et le dos des appareils. Il demande de la patience et aucun aérosol autour.' },
        { t: 'La vapeur sèche : carrelage, faïence, inox', x: 'Utile dans une cuisine de restaurant ou une salle d’eau, sur des matériaux qui supportent la chaleur. Son effet s’arrête quand le jet s’arrête : elle prépare le terrain, l’appât prend la suite.' },
        { t: 'La pulvérisation ciblée : pièces basses et foyers étendus', x: 'Un insecticide professionnel est appliqué dans les fissures d’un sous-sol ou d’un local technique, jamais au hasard sur un plan de travail. La pièce est fermée, puis aérée selon la consigne donnée.' },
        { t: 'Le colmatage : la réponse aux travaux des autres', x: 'Autour d’un tuyau ajouté, au droit d’une cloison déplacée, derrière une hotte. Il intervient en dernier, une fois l’activité éteinte, pour ne pas enfermer une colonie dans le mur.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos cafards à notre équipe quand on habite les Yvelines',
      items: [
        { t: 'Une réponse à distance qui engage', x: 'Photo, commune, surface : cela suffit pour nommer l’insecte et chiffrer un petit logement avant tout déplacement.' },
        { t: 'Un même tarif d’est en ouest', x: 'Le prix de départ ne grimpe pas parce que vous vivez loin de la petite couronne, ni parce que l’on est samedi.' },
        { t: 'Des techniciens certifiés', x: 'Le **Certibiocide** est exigé pour manier les produits biocides professionnels. Nos applicateurs en sont titulaires.' },
        { t: 'Un traitement proportionné', x: 'Une maison de sept pièces dont une seule est touchée ne se traite pas comme sept pièces touchées.' },
        { t: 'Des écrits utilisables', x: 'Attestation, liste des pièces, points à reboucher : de quoi informer un bailleur, un syndic ou un acheteur.' },
        { t: 'Un an de garantie', x: 'Les blattes reviennent dans une pièce traitée ? Vous nous écrivez, nous reprenons le dossier au point où il s’était arrêté.' },
      ],
    },
    attente: {
      titre: 'En attendant la visite cafards : ce qui aide, ce qui complique, partout dans les Yvelines',
      faire: [
        'Retrouver l’**année du bâtiment** et celle de la dernière cuisine : acte, bail ou souvenir du voisin.',
        'Tracer un **plan à main levée** et marquer d’une croix chaque insecte vu.',
        'Ranger les **aliments secs** dans des boîtes qui ferment, croquettes comprises.',
        'Faire couler l’eau dans les **points peu utilisés** : douche d’amis, évier de garage.',
        'Dégager l’**accès aux trappes**, au compteur et au dos du réfrigérateur.',
      ],
      eviter: [
        'Déclencher une **bombe insecticide** la veille du rendez-vous.',
        'Boucher un **trou suspect** avant d’avoir vérifié s’il est habité.',
        'Transporter un **appareil douteux** vers une autre maison ou chez un proche.',
        'Laver à grande eau l’**endroit des traces** sans l’avoir photographié.',
        'Attendre les **grandes vacances** en se disant que l’absence réglera tout.',
      ],
      note: 'Vous hésitez à traiter seul ? Notre article sur les [remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate) explique ce que l’on peut en espérer et ce qui gêne ensuite le travail du gel.',
    },
    tarifsIntro: 'Dans les Yvelines, plus d’un tiers des ménages, 34,5 %, vivent dans cinq pièces ou plus. Pour ces logements, compter les pièces ne suffit pas : on chiffre celles qui sont réellement concernées. Un petit appartement a son prix de départ ; tout le reste passe par un devis gratuit, écrit avant la visite de traitement.',
    garantie: {
      titre: 'Garantie cafards d’un an dans les Yvelines : ce qu’il faut garder, ce qu’il faut signaler',
      paras: [
        'La garantie dure douze mois. Conservez l’attestation et la liste des pièces traitées avec les papiers de la maison. Si une blatte réapparaît là où nous sommes passés, une photo et une date suffisent : nous vérifions s’il s’agit d’un reste de colonie ou d’une nouvelle entrée, puis nous revenons.',
        'Près d’un ménage yvelinois sur deux occupe son logement depuis dix ans ou plus. En une si longue période, on change un évier, on ajoute une prise, on reçoit un meuble de famille. Dites-le-nous quand vous appelez. Ces petits événements expliquent mieux un retour que l’âge des murs.',
      ],
    },
    pros: {
      titre: 'Gestionnaires, hôteliers, restaurateurs : suivre les cafards sur plusieurs sites des Yvelines',
      intro: 'Imaginons une résidence à Versailles, un restaurant à Vélizy, un foyer à Trappes : quand les adresses se multiplient, le risque est de perdre le fil. Nous tenons une fiche par site, avec les mêmes rubriques, pour que la comparaison reste possible ([nos services aux professionnels](/professionnels)).',
      items: [
        { t: 'Syndics et bailleurs', x: 'Un relevé par cage d’escalier, le nom des colonnes touchées, les logements restés fermés. On décide ensuite s’il faut élargir le traitement, bâtiment par bâtiment.' },
        { t: 'Hôtels et résidences de tourisme', x: 'Sept hôtels à Montigny, sept à Plaisir, six à Vélizy, dix-sept à Versailles : les plus grandes adresses gagnent à disposer d’un registre commun aux étages, à la réception et à la cuisine.' },
        { t: 'Restaurants, commerces et cuisines d’entreprise', x: 'Passage après le service, pièges numérotés, documents classés pour le contrôle d’hygiène. Le dessous des machines tièdes figure toujours sur la liste.' },
        { t: 'Bureaux, foyers et Ehpad', x: 'Le calendrier se cale sur les occupants. La salle de pause, la tisanerie et la réserve sont examinées avant les bureaux et les chambres.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les cafards selon l’âge de son logement : cinq habitudes pour les Yvelines',
      items: [
        { t: 'Logement d’avant 1945 : tenir un carnet des travaux', x: 'Notez chaque tuyau déplacé et chaque mur ouvert. Le jour où un insecte apparaît, vous saurez où regarder en premier.' },
        { t: 'Logement de 1946 à 1990 : réviser les joints', x: 'Une fois par an, passez la main sous l’évier, autour du siphon et derrière la baignoire. Une goutte réparée est une ressource en moins.' },
        { t: 'Logement récent : filtrer ce qui entre', x: 'Tout appareil d’occasion s’ouvre et s’éclaire dans l’entrée ou au garage, avant de rejoindre la cuisine.' },
        { t: 'Maison à plusieurs niveaux : ne pas oublier le bas', x: 'Un piège à la cave et un autre à la buanderie, relevés à chaque changement de saison, suffisent à surveiller l’essentiel.' },
        { t: 'Immeuble : parler entre voisins', x: 'Un mot dans l’entrée, sans accusation, avec une date et un étage. Le silence donne un mois d’avance à la colonie.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards dans les Yvelines (78) : quand faut-il appeler sans attendre ?',
      paras: [
        'Trois cas justifient une **urgence** : des insectes dans une cuisine professionnelle, des blattes près du lit d’un bébé ou d’une personne asthmatique, et des insectes visibles en plein jour dans plusieurs pièces. Dites-le dès les premiers mots. Pour le reste, une photo envoyée ce soir et un traitement bien préparé donnent un meilleur résultat qu’une course improvisée.',
        'Le **07 68 07 72 19** répond tous les jours, et WhatsApp reçoit vos images à toute heure. L’**exterminateur** protège d’abord la pièce sensible, puis pose les pièges qui guideront la suite. Même en urgence, vous connaissez le prix avant qu’il ne commence.',
      ],
    },
    mairieNote: 'Les 259 mairies des Yvelines veillent sur l’espace public et sur leurs propres bâtiments. Pour un logement, l’interlocuteur est le **bailleur** ou le **propriétaire** ; pour un couloir ou une cave commune, le **syndic**. Si l’état de tout un immeuble inquiète malgré les courriers, signalez-le au service d’hygiène de votre commune, ou demandez en mairie quel service est compétent.',
  },
}

export default fiche
