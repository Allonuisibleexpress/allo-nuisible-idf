// Souris à Paris (75) : page département écrite le 23/12/2026. Fil conducteur : l’âge des murs et la coupe de l’immeuble (cave, cour, étages, combles).
// Faits : Insee, dossiers complets de Paris et des 20 arrondissements (RP 2023, hôtels au 1er janvier 2026), Wikipédia (Paris), article 119 du règlement sanitaire.
// Seul le 12e arrondissement a sa page souris : les autres sont cités sans lien. L’Insee mesure des logements, jamais des souris.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, wiki, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('75', 'Paris')
const INSEE_1 = { label: 'Insee, dossier complet, Paris 1er Arrondissement (75101) : période d’achèvement des résidences principales, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75101' }
const INSEE_19 = { label: 'Insee, dossier complet, Paris 19e Arrondissement (75119) : période d’achèvement des résidences principales, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75119' }
const INSEE_ARR = { label: 'Insee, dossiers complets par commune et arrondissement : les autres arrondissements de Paris comparés ici, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const RSP_119 = { label: 'Arrêté du 20 novembre 1979 portant règlement sanitaire du département de Paris, article 119 « Rongeurs » (Légifrance)', url: 'https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006364004/' }
const WIKI_PARIS = wiki('Paris', 'travaux d’Haussmann, bois de Vincennes et de Boulogne, départements limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'De quand date votre immeuble ? À Paris, cette question en dit plus long sur une souris que le numéro de l’arrondissement. Un plancher de 1880, une cloison de 1975 et une gaine de 2015 ne lui ouvrent pas les mêmes chemins. Nous lisons d’abord les murs, de la cave aux combles, puis nous capturons l’animal et refermons sa route.',
  societe: {
    titre: 'Société de dératisation à Paris (75) : lire un immeuble en coupe pour trouver la souris',
    paras: [
      'Paris réunit **2 103 778 habitants** et **1 402 024 logements** (Insee, 2023), dont **97,0 %** d’appartements. Vue du ciel, la ville est un plan ; vue par une souris, c’est une pile. En bas, la cave et le local à vélos. Au milieu, des planchers, des colonnes d’eau, des coffrages. En haut, des combles et des chambres sous les toits. Notre **société de dératisation** raisonne dans ce sens-là, de bas en haut, plutôt que de rue en rue.',
      'L’âge du bâtiment donne ensuite la clé. Près d’une résidence principale parisienne sur deux (**48,8 %**) a été achevée avant 1946, et près d’une sur trois avant 1919. Ce ne sont pas des logements plus sales ni plus infestés : ce sont des logements qui ont connu davantage de plombiers, d’électriciens et de déménagements. Chaque intervention a pu laisser un trou derrière un meuble. Une ouverture d’environ **6 mm** suffit à la souris domestique, d’après l’université de Californie.',
      'Nous venons de **Saint-Maurice**, à la lisière du bois de Vincennes, chaque jour de la semaine, soirées et week-ends compris. Le dératiseur qui se présente chez vous détient le **Certibiocide**. Si la bête est trapue et la crotte longue de plus d’un centimètre, il s’agit plutôt d’un rat : lisez alors la page [dératisation à Paris](/deratisation/paris). Pour les insectes, nous avons des pages distinctes sur les [cafards](/cafards/paris) et les [puces](/puces/paris) dans la capitale.',
    ],
  },
  chiffres: [
    { valeur: '351 722', texte: 'résidences principales parisiennes ont été achevées avant 1919, soit 31,4 % du total. Plus d’un siècle de percements, de reprises et de tuyaux remplacés : autant à inspecter avant de poser un piège.', source: INSEE },
    { valeur: '73,1 %', texte: 'des résidences principales du 1er arrondissement datent d’avant 1919, la part la plus élevée de Paris. Ici, la recherche commence par les planchers, les cheminées et les vieux conduits.', source: INSEE_1 },
    { valeur: '12,4 %', texte: 'seulement dans le 19e, où près d’une résidence principale sur trois a été achevée entre 1971 et 1990. On y regarde plutôt les gaines, les trappes et les parkings.', source: INSEE_19 },
    { valeur: '10 686', texte: 'maisons dans tout Paris, face à 1 359 952 appartements. Rares, elles demandent pourtant une visite particulière : jardin, sous-sol et toiture appartiennent au même foyer.', source: INSEE },
  ],
  quartiers: {
    titre: 'Souris à Paris : trouvez votre arrondissement selon l’âge de ses murs',
    intro: 'L’Insee indique la période d’achèvement des résidences principales. Nous avons rangé les vingt arrondissements d’après cette date, le bâti le plus ancien en tête et le 12e à la fin, pour vous dire par où une recherche de souris a des chances de commencer. Ce classement parle de construction : il ne dit pas où les souris sont les plus présentes, car personne ne les recense.',
    zones: [
      {
        nom: '1er, 2e, 3e et 4e : le record parisien de l’avant-1919',
        texte: 'Le centre détient le record d’ancienneté : **73,1 %** des résidences principales d’avant 1919 dans le 1er, 68,2 % dans le 3e, 67,3 % dans le 2e et 65,1 % dans le 4e. Les immeubles se touchent, les commerces occupent les pieds de façade et les passages couverts relient une rue à l’autre. Pour une recherche de souris, nous partons de la limite entre le magasin et l’habitation : réserve, escalier de service, plafond du rez-de-chaussée. Un traitement limité à un trou bouché du seul côté de l’appartement laisse l’animal libre de choisir une autre sortie.',
        photo: photoVille('paris-2', 'bourg-l-abbe-verriere.jpg', 'La verrière en berceau du passage du Bourg-l’Abbé, ses vitres grisées et ses arceaux de fer', 'La **verrière du passage du Bourg-l’Abbé**, dans le 2e. Au centre, le traitement tient compte de tout ce qui relie un commerce aux étages.', 'Remi Mathis', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_-_passage_du_Bourg-l%27Abb%C3%A9_-_verri%C3%A8re.jpg'),
      },
      {
        nom: '5e, 6e et 7e : planchers anciens, cours et petites surfaces',
        texte: 'Sur la rive gauche, les constructions d’avant 1919 représentent **65,3 %** des résidences principales du 6e, 57,8 % de celles du 5e et 53,5 % de celles du 7e. La taille des logements, elle, varie : le 5e compte **29,1 %** de logements d’une seule pièce, la proportion la plus forte de la capitale. Dans un studio, l’évier, le lit et le placard d’entrée tiennent dans le territoire d’une même souris. Dans un grand appartement, le traitement suppose d’abord de savoir dans quelle pièce elle circule. Nous demandons donc où se trouvent les crottes, pas seulement où elle a été vue.',
        photo: photoVille('paris-6', 'cour-de-rohan-paves.jpg', 'Cour pavée avec pots de terre cuite fleuris, mur couvert de vigne vierge rouge, portail noir et façades de brique et de pierre de la cour de Rohan', 'La **cour de Rohan**, dans le 6e : pavés, pots et vieux murs. Autour d’une cour ancienne, seuils et pieds de façade se regardent à la lampe.', 'Philippe Alès', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cour_de_Rohan,_cour_et_h%C3%B4tel.JPG'),
      },
      {
        nom: '8e, 9e et 10e : l’immeuble ancien mis au travail',
        texte: 'Deux tiers des résidences principales du 8e (65,7 %) et du 9e (67,7 %) sont antérieures à 1919, près de la moitié dans le 10e (47,2 %). Ces trois arrondissements réunissent aussi **23 708 chambres d’hôtel**, plus d’une sur quatre à Paris. Les murs y servent donc à dormir, à recevoir et à travailler. Une salle de petit déjeuner, un faux plafond de bureau ou une cuisine en sous-sol crée un circuit que les habitants des étages ne voient pas. Notre traitement réunit les deux horaires : les locaux professionnels une fois fermés, les logements quand quelqu’un peut ouvrir.',
        photo: photoVille('paris-9', 'cite-de-trevise.jpg', 'La fontaine de Trévise entourée de grilles et d’arbres, au centre de la cité de Trévise', 'La **cité de Trévise** et sa fontaine, dans le 9e. Habitations et locaux professionnels s’y inspectent à des heures différentes.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1030990_Paris_IX_cit%C3%A9_de_Tr%C3%A9vise_fontaine_de_Tr%C3%A9vise_rwk.JPG'),
      },
      {
        nom: '11e, 17e et 18e : l’ancien et le remanié, porte à porte',
        texte: 'Ici, le bâti d’avant 1919 pèse un gros tiers : **38,4 %** dans le 17e, 34,8 % dans le 18e, 33,9 % dans le 11e. Le reste s’étale sur les cent années suivantes. Dans une même rue, un immeuble à cour pavée peut toucher une résidence de 1980. La souris, elle, profite des raccords : ancien atelier transformé en logement, verrière posée sur une cour, doublage ajouté devant un mur irrégulier. Un chantier réel, dans le 11e, montre comment nous avons procédé : [une souris prise sur une plaque](/blog/souris-plaque-engluee-paris-11).',
        photo: photoVille('paris-11', 'cour-des-trois-freres-verrieres.jpg', 'Cour étroite vue d’en haut, avec deux verrières en surplomb entre des façades à grandes fenêtres', 'La **cour des Trois-Frères**, dans le 11e : deux verrières en surplomb entre des façades. Chaque raccord entre deux époques mérite un coup de lampe.', 'Benaz99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Int%C3%A9rieur_Cour_Des_Trois_Fr%C3%A8res.jpg'),
      },
      {
        nom: '14e, 15e et 16e : trois arrondissements, toutes les époques',
        texte: 'Impossible de deviner l’âge d’un immeuble à son seul code postal. Le 16e possède la plus forte part de résidences principales construites entre 1919 et 1945 (**25,6 %**), tout en gardant 30,4 % d’avant 1919. Le 15e, arrondissement le plus peuplé avec 229 713 habitants, voit deux périodes faire jeu égal, 1946-1970 (25,1 %) et 1971-1990 (25,0 %). Le 14e se répartit en quatre parts voisines. Dans ces secteurs, la première photo utile est celle du palier ou de la trappe de gaine : elle nous dit quel genre de chemin chercher.',
        photo: photoVille('paris-15', 'front-de-seine.jpg', 'Les tours du Front de Seine au bord de la Seine, avec la tour Eiffel au loin', 'Le **Front de Seine**, dans le 15e : des tours, dans un arrondissement où 19,5 % des résidences principales datent d’avant 1919. Le numéro de l’arrondissement ne renseigne pas sur les passages.', 'Jean-Christophe Benoist', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Front_de_Seine_-_Paris_15.jpg'),
      },
      {
        nom: '13e, 19e et 20e : gaines, dalles et rues de maisons',
        texte: 'Ce sont les arrondissements où l’ancien pèse le moins : 13,1 % de résidences principales d’avant 1919 dans le 13e, 12,4 % dans le 19e, 13,9 % dans le 20e. La période 1971-1990 y domine, avec **30 à 33 %** du total. Colonnes techniques, parkings et locaux communs y prennent le relais des planchers creux. Mais ces trois arrondissements comptent aussi **3 979 maisons**, plus du tiers des maisons parisiennes. Entre une tour et une petite rue à jardinets, ni la durée du traitement ni le matériel ne se ressemblent.',
        photo: photoVille('paris-20', 'campagne-a-paris.jpg', 'Les maisons de ville à un étage, leurs grilles et leurs jardinets dans une rue de la Campagne à Paris', 'La **Campagne à Paris**, dans le 20e : des maisons et leurs jardinets dans une ville d’appartements. La visite y commence dehors, le long des grilles.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_20e_La_Campagne_%C3%A0_Paris_289.jpg'),
      },
      {
        nom: '12e : quatre générations d’immeubles et un bois',
        texte: 'Le 12e résume la capitale : 22,5 % de résidences principales d’avant 1919, 15,5 % de l’entre-deux-guerres, 23,4 % des années 1946 à 1970 et 25,5 % des deux décennies suivantes. S’y ajoute le bois de Vincennes, rattaché à Paris en 1929 (Wikipédia). C’est l’arrondissement le plus proche de notre base, et nous lui consacrons une page détaillée, de la halle d’Aligre au lac Daumesnil : [souris à Paris 12e](/souris/paris-12). Elle intéressera aussi les habitants d’autres arrondissements qui vivent près d’un marché, d’une gare ou d’un grand espace vert.',
        photo: photoVille('paris-12', 'jardin-de-la-gare-de-reuilly.jpg', 'Les massifs et les bancs du jardin de la Gare-de-Reuilly au pied d’un immeuble', 'Le **jardin de la Gare-de-Reuilly**, dans le 12e : massifs et rez-de-chaussée se font face. Aération basse et bas de porte sont à vérifier de ce côté.', 'O.Taris', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_de_la_Gare-de-Reuilly_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris parisienne ou fausse alerte ? Quatre indices, du parquet au placard',
    intro: 'Dans un immeuble, un bruit nocturne peut venir d’un tuyau, d’un volet ou du voisin. Une trace, elle, se photographie. Avant de prévenir toute la cage d’escalier, cherchez ces quatre preuves dans l’ordre où elles sont présentées.',
    items: [
      {
        nom: 'L’animal : léger, vif, collé aux murs',
        texte: 'Adulte, la souris domestique pèse **11 à 30 g** (Wikipédia) et mesure **13 à 18 cm** en comptant la queue, qui en fait à elle seule 7,5 à 10 (université de Californie). Oreilles larges, museau fin, queue mince. Sur un parquet, elle longe la plinthe et disparaît sous un radiateur en deux secondes. Si le corps vous paraît massif et la queue épaisse, comparez avec notre fiche [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre) : le matériel à prévoir n’est pas le même.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : à Paris, c’est elle que l’on croise dans les étages, quand le rat se tient plutôt dans les caves et les cours.' },
      },
      {
        nom: 'Les crottes : une ligne plus parlante qu’un tas',
        texte: 'De **3 à 6 mm**, noires, effilées. Une souris en laisse **50 à 75 par jour**, selon l’université du Nebraska : l’absence de crottes neuves pendant une semaine est donc une bonne nouvelle. Relevez leur alignement. Le long d’une cloison, elles indiquent un trajet ; groupées sous un évier, un poste de repas. Dans un vieil immeuble, regardez aussi le rebord de la cheminée et le haut du compteur. En cas de doute avec un autre rongeur, voyez [comment distinguer les crottes](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de deux pièces de monnaie : le même cliché, pris dans votre cuisine, suffit à lancer un devis.' },
      },
      {
        nom: 'Le placard : la preuve que le logement la nourrit',
        texte: 'Un angle de paquet découpé, des miettes de carton, une **odeur musquée** : la souris ne se contente plus de passer, elle mange chez vous. Dans les petites cuisines parisiennes, le bas du meuble évier cumule la nourriture, la poubelle et le trou du tuyau. Sortez tout, photographiez le fond, puis refermez. Les premiers gestes à adopter sont détaillés dans [souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Un **fond de placard** contre une cloison : le tuyau qui la traverse est le premier suspect dans un appartement parisien.' },
      },
      {
        nom: 'La fente : l’endroit où deux travaux se rejoignent',
        texte: 'Plinthe décollée, tablier de baignoire, arrivée de gaz supprimée, prise mal scellée : les passages se trouvent là où un artisan en a suivi un autre. Testez avec un crayon. S’il s’enfonce, la largeur approche les **6 mm** critiques. Mortier, treillis de cuivre, fibre d’inox et grillage fin résistent aux dents, d’après l’université du Nebraska. Nous passons en revue les accès classiques dans [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **jeune souris dans un interstice** : en appartement, la même largeur se cache derrière un radiateur ou un coffrage de tuyaux.' },
      },
    ],
  },
  local: {
    titre: 'Quatre générations de murs parisiens, quatre itinéraires pour une souris',
    paras: [
      '**Avant 1919.** C’est le Paris des immeubles en pierre ou en plâtre, dont une partie est née des grands travaux menés par le baron Haussmann entre 1853 et 1870 (Wikipédia). Sous un parquet ancien, un vide peut exister entre les solives. Derrière une cheminée condamnée, un conduit peut rester ouvert. Ces espaces expliquent des bruits qui semblent se déplacer d’une pièce à l’autre. Aucun traitement ne commence par démonter un plancher : des pièges aux sorties, plinthe et foyer, disent d’abord si la piste est bonne.',
      '**De 1919 à 1945.** Cette période a laissé **195 114** résidences principales, soit 17,4 % du total parisien. Cours communes, escaliers multiples, caves en enfilade : la souris peut y circuler à l’horizontale. Une souris entrée par l’escalier A peut finir sa course dans une cave de l’escalier C. Avant de fixer un périmètre, nous demandons au gardien ou au syndic comment les sous-sols communiquent. Un simple croquis des couloirs évite de traiter le mauvais côté du bâtiment.',
      '**De 1946 à 1990.** Plus de quatre résidences principales sur dix, **40,6 %**, appartiennent à ces décennies. Les murs sont droits, mais l’eau, l’électricité et la ventilation montent dans des gaines continues. La trappe de visite, dans l’entrée ou les toilettes, est alors le premier endroit à ouvrir. Une souris reste d’ordinaire à moins de **9 mètres** de son nid (université de Californie), soit, à la verticale, environ trois étages. Le voisinage à contrôler se mesure donc en hauteur autant que sur le palier.',
      '**Depuis 1991.** Un dixième environ des résidences principales (10,6 %). L’étanchéité est meilleure, sans être parfaite : fourreaux de fibre, parkings, locaux à poubelles et faux plafonds offrent encore des ouvertures. Dans une construction neuve, la malfaçon a un avantage, elle se répète. Si un tuyau est mal scellé au deuxième étage, on vérifie le même endroit au troisième et au quatrième. Cette logique de série raccourcit la recherche, cible le traitement et sert ensuite de liste de travaux au gestionnaire.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Paris (75) : quatre temps, de la première photo à la dernière fente',
    etapes: [
      { t: 'Dater l’immeuble et situer la trace', x: 'Envoyez au **07 68 07 72 19**, par WhatsApp, une image des crottes et une vue de la pièce, avec l’étage et l’époque supposée de la construction. Nous annonçons un prix : **dès 120 € TTC pour un appartement**, sur devis gratuit pour un commerce, une maison ou des parties communes ([les tarifs en détail](/tarifs/deratisation)).' },
      { t: 'Suivre le chemin vertical', x: 'Le technicien commence par la pièce signalée, puis ouvre ce qui monte et ce qui descend : trappe, coffrage, meuble évier, conduit. S’il peut accéder à la cave, il compare les traces. Des crottes fraîches en bas et rien au-dessus du premier n’appellent pas le même traitement que l’inverse.' },
      { t: 'Capturer sur le trajet', x: 'Les pièges mécaniques ou connectés se posent par paires, contre le mur, à **3 mètres** d’écart au plus (université de Californie). Les plaques engluées servent dans les coins abrités de la poussière. Un appât professionnel, quand il se justifie, reste sous clé dans un poste. Il existe aussi une [méthode sans raticide](/services/deratisation-ecologique).' },
      { t: 'Refermer et laisser une trace écrite', x: 'Une fois les captures arrêtées, les ouvertures repérées dans votre logement sont rebouchées avec un matériau que l’animal ne ronge pas. Un contrôle vérifie le résultat, et un second passage s’organise si besoin. Vous recevez une attestation ; les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Paris (75) : cinq situations types, de la cave au dernier étage',
    cas: [
      { t: 'Situation type : le bruit sous le parquet', x: 'Un couple entend courir sous le salon vers cinq heures du matin. Aucune crotte visible. Deux pièges sont placés près de la plinthe et un troisième devant l’ancienne cheminée. C’est ce dernier qui donne la réponse : le passage est le foyer, fermé autrefois par une simple plaque.' },
      { t: 'Situation type : la chambre sous les toits', x: 'Une étudiante trouve des crottes sur l’étagère où elle range ses pâtes. Le couloir commun distribue plusieurs petites pièces et un point d’eau. Nous traitons sa chambre, puis proposons au syndic de contrôler le couloir et les combles, car les cloisons légères ne séparent pas grand-chose.' },
      { t: 'Situation type : le parking d’une résidence des années 1980', x: 'Plusieurs résidents signalent des emballages rongés, tous sur la même colonne. Le point commun est une gaine qui part du second sous-sol. Des postes fermés à clé équipent le bas, des pièges les logements concernés. Le traitement s’achève par un rebouchage niveau par niveau.' },
      { t: 'Situation type : la boutique et l’appartement du dessus', x: 'Le commerçant voit des crottes derrière sa caisse, l’habitante du premier dans son cellier. Un tuyau désaffecté relie les deux. Le traitement est calé sur la fermeture du magasin, et la réparation du passage est décidée avec le propriétaire des murs.' },
      { t: 'Situation type : la maison d’une impasse', x: 'Un jardinet, un sous-sol, une cuisine de plain-pied : rien à voir avec le reste de la rue. On cherche dehors en premier, seuil, grille, arrivée d’eau, puis on descend. Le propriétaire décide seul des travaux, ce qui permet de fermer l’ensemble en une même intervention.' },
    ],
  },
  quiPaie: {
    titre: 'Souris dans un immeuble parisien : quelle part pour le logement, quelle part pour l’immeuble ?',
    paras: [
      'Six ménages parisiens sur dix sont locataires (**61,9 %**, Insee 2023). Pour eux, l’article 6 de la loi du 6 juillet 1989 prévoit la remise d’un logement décent, exempt d’espèces nuisibles et de parasites. Service-public.fr le rappelle également parmi les critères de décence. Le bon réflexe est un message écrit au bailleur, daté, avec la photo des traces et l’indication de la pièce. Il établit le moment du signalement, ce qu’un appel ne fait pas.',
      'Paris dispose en outre d’un texte propre aux rongeurs. L’**article 119** du règlement sanitaire (arrêté du 20 novembre 1979) demande aux propriétaires de prendre des mesures contre leur introduction, et aux propriétaires comme aux occupants de vérifier leurs locaux. Dans un immeuble en copropriété, une souris qui niche dans la cave, la cour ou une gaine relève d’abord du **syndic**. Son traitement en parties communes compte parmi les charges que le bailleur peut récupérer, d’après service-public.fr.',
      'Reste le cas mixte : un nid en bas, des visites en haut. Nous rédigeons alors deux devis, l’un pour l’appartement, l’autre pour l’immeuble, afin que chacun sache ce qui lui revient. Si le désaccord persiste, l’**ADIL** renseigne gratuitement sur les règles, et un **conciliateur de justice** peut aider à trouver un accord. Pour préparer l’échange : [qui paie quand un logement a des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quels arrondissements de Paris desservez-vous contre les souris ?', a: 'Nous nous déplaçons dans les vingt. Le technicien part de Saint-Maurice, à la limite du 12e, et travaille aussi bien dans le 16e que dans le 20e. Le 12e a [sa page complète](/souris/paris-12) ; pour les autres, la présente page et un appel au **07 68 07 72 19** suffisent à organiser la visite.' },
    { q: 'Les arrondissements aux immeubles anciens ont-ils plus de souris ?', a: 'Rien ne permet de l’affirmer : il n’existe pas, à notre connaissance, de comptage des souris par arrondissement. Le bâti ancien offre d’autres passages que le récent, voilà tout. Un logement de 1890 bien entretenu peut être plus étanche qu’une résidence de 1985 dont les gaines n’ont jamais été refermées.' },
    { q: 'Comment savoir de quand date mon immeuble, et est-ce vraiment utile ?', a: 'Le syndic, l’acte de vente ou les diagnostics joints au bail donnent en général l’époque de construction. C’est utile, car elle oriente la recherche : plancher et cheminée pour l’ancien, gaine et trappe pour l’après-guerre. Si vous l’ignorez, une photo de la façade et de l’entrée nous donne déjà une idée.' },
    { q: 'Une souris peut-elle vraiment atteindre le sixième étage ?', a: 'Oui. Elle grimpe le long des tuyaux et des câbles, et progresse d’un niveau à l’autre par les coffrages. Elle peut aussi être arrivée dans un carton ou un meuble. L’étage élevé ne la gêne pas ; en revanche, il aide à la localiser, puisqu’elle s’éloigne peu de son nid.' },
    { q: 'Traiter un deux-pièces du 3e ou un cinq-pièces du 16e, est-ce le même prix ?', a: 'Pas forcément. Le traitement d’un appartement commence à **120 € TTC**, quel que soit l’arrondissement. La surface, la quantité de passages à reboucher et la présence de dépendances comme une cave ou une chambre de service font évoluer le devis. Il est gratuit et vous le recevez avant de vous engager.' },
    { q: 'Les souris de mon appartement viennent-elles du métro ?', a: 'C’est peu probable, sans que l’on puisse l’exclure. Une souris vit près de son nid, à moins de neuf mètres en règle générale. Celle de votre cuisine a donc plus de chances d’habiter votre immeuble qu’un tunnel. Cherchez d’abord sous l’évier, derrière le réfrigérateur et à la cave.' },
    { q: 'J’ai une cheminée condamnée : faut-il la faire vérifier ?', a: 'Oui, si vous trouvez des crottes devant le foyer ou si vous y entendez gratter. Une plaque posée sans joint laisse un jour suffisant. Le technicien contrôle le pourtour et y place un piège. Ne bouchez pas vous-même un conduit dont vous ignorez l’usage : un appareil de chauffage peut encore s’y raccorder.' },
    { q: 'Un ravalement ou un chantier d’immeuble peut-il amener des souris chez moi ?', a: 'Il peut en déplacer. Des caves vidées, un mur ouvert ou un échafaudage contre la façade modifient leurs habitudes. Demandez au syndic que les percements soient refermés au fur et à mesure, et surveillez les bas de portes pendant les travaux. Notez la date des premières traces, elle aidera à comprendre.' },
    { q: 'Doit-on attendre l’assemblée générale pour traiter la cave d’une copropriété ?', a: 'Pas toujours. Interrogez votre syndic : l’entretien courant des parties communes entre en général dans ses missions, et il vous dira ce qu’il peut engager sans vote. Envoyez-lui des photos datées et notre devis. Rien n’empêche, en parallèle, de lancer le traitement de votre logement sans dépendre du calendrier de l’immeuble.' },
    { q: 'Nous gérons des immeubles de plusieurs époques : peut-on les suivre ensemble ?', a: 'Oui. Chaque adresse garde son propre plan, car un sous-sol voûté et un parking ne s’équipent pas de la même manière. La présentation des relevés, elle, reste identique d’un site à l’autre. Vous repérez ainsi l’immeuble qui se dégrade sans avoir à relire vingt comptes rendus différents.' },
    { q: 'Mon parquet a des fentes : une souris peut-elle en sortir ?', a: 'C’est possible si une lame manque ou si l’espace approche 6 mm, surtout au bord, là où le parquet rejoint la plinthe. Les fines rainures entre deux lames ne lui suffisent pas. Repérez l’endroit avec du ruban adhésif et photographiez-le ; nous dirons s’il faut reboucher ou chercher ailleurs.' },
    { q: 'Peut-on capturer une souris et la relâcher au bois de Boulogne ou de Vincennes ?', a: 'Nous le déconseillons. Une souris lâchée à moins d’environ 800 mètres peut revenir, indique l’université de Californie. Plus loin, on ne fait que transporter le problème vers un autre lieu. Le plus utile reste de supprimer l’accès par lequel elle est entrée.' },
    { q: 'La Ville de Paris intervient-elle contre les souris dans les appartements ?', a: 'Non, ne comptez pas sur elle pour un logement privé. La Ville s’occupe de l’espace public et de ses propres bâtiments. À l’intérieur d’un immeuble, c’est au propriétaire, au bailleur ou au syndic d’agir selon l’endroit concerné. L’article 119 du règlement sanitaire va dans ce sens.' },
    { q: 'Faut-il vider toute la cuisine avant la venue du dératiseur ?', a: 'Non, pas toute. Libérez le dessous de l’évier et l’accès au réfrigérateur, mettez les denrées entamées dans des boîtes rigides, et laissez les crottes en place tant que nous ne les avons pas vues ou reçues en photo. Un placard trop bien nettoyé efface la piste.' },
    { q: 'Comment nettoyer des crottes sur un parquet ancien ?', a: 'Aérez trente minutes et enfilez des gants. Les centres américains de contrôle des maladies recommandent une part de Javel pour neuf parts d’eau, cinq minutes de contact, puis un essuyage au papier. Sur un bois ciré, imbibez le papier plutôt que le sol et testez un coin. N’utilisez ni balai ni aspirateur.' },
    { q: 'Un client de mon hôtel parisien a vu une souris : quelle conduite tenir ?', a: 'Changez-le de chambre, fermez la première et ne faites pas le ménage avant d’avoir photographié les traces. Contrôlez ensuite les pièces qui se trouvent au-dessus, au-dessous et la lingerie de l’étage. Nous pouvons venir à une heure calme, avec un véhicule sans marquage si vous le demandez.' },
    { q: 'Quelle solution choisir avec un jeune enfant ou un chat dans un studio ?', a: 'Des pièges placés hors d’atteinte, derrière un socle ou dans un boîtier fermé, sans produit. Dans une seule pièce, c’est le traitement que nous privilégions. Si un appât devait être employé, il resterait dans un poste verrouillé. Prévenez-nous dès l’appel pour que le bon matériel soit prévu.' },
    { q: 'En combien de temps se débarrasse-t-on des souris dans un immeuble parisien ?', a: 'Cela va de quelques nuits pour un animal isolé à plusieurs contrôles quand les parties communes sont touchées. Un piège peut fonctionner dès sa pose ; un appât agit en plusieurs jours. La durée du traitement dépend surtout du moment où tous les passages sont enfin fermés.' },
    { q: 'Que répondre à un voisin qui dit n’avoir aucune souris ?', a: 'Qu’il a peut-être raison. Proposez-lui de regarder sous son évier et d’y laisser un piège sans produit pendant une à deux semaines. Un piège vide aide aussi, puisqu’il écarte un côté du mur. Le ton compte : on cherche un trajet, pas un responsable.' },
    { q: 'J’habite juste après le périphérique : qui s’occupe de mon secteur ?', a: 'Nous aussi. Trois départements touchent Paris, et chacun a sa page : les [Hauts-de-Seine](/souris/hauts-de-seine) à l’ouest, la [Seine-Saint-Denis](/souris/seine-saint-denis) au nord-est, le [Val-de-Marne](/souris/val-de-marne) au sud-est. Vous y trouverez les communes voisines, classées par secteur.' },
    { q: 'À quoi sert l’attestation remise après un traitement contre les souris ?', a: 'Elle prouve qu’une intervention a eu lieu, à quelle date et dans quelles pièces. Un locataire peut la transmettre à son bailleur, un restaurateur la présenter lors d’un contrôle d’hygiène, un syndic la verser au dossier de l’immeuble. Gardez-la avec la liste des ouvertures rebouchées.' },
  ],
  faqComplete: true,
  sources: [INSEE, INSEE_1, INSEE_19, INSEE_ARR, WIKI_PARIS, RSP_119, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Paris (75) : l’essentiel avant de décrocher le téléphone',
      points: [
        '**Le bon point de départ** : l’époque de votre immeuble, puis la pièce où se trouvent les crottes.',
        '**Le prix** : dès 120 € TTC en appartement, devis gratuit pour tout le reste.',
        '**La zone** : les vingt arrondissements, tous les jours, y compris le soir et le week-end.',
        '**Le rayon de recherche** : une souris vit d’ordinaire à moins de 9 mètres de son nid, y compris en hauteur.',
        '**Dans l’ancien** : plinthes, cheminées, dessous de parquet, réserves de commerces.',
        '**Dans le récent** : trappes de gaine, parkings, fourreaux, locaux à poubelles.',
        '**À la fin** : passages rebouchés, attestation, un an de garantie sur les zones traitées.',
      ],
    },
    barometre: 'Les dates de construction viennent de l’Insee et portent sur les résidences principales achevées avant 2021. Elles aident à choisir où regarder ; elles ne mesurent aucune présence de rongeurs. Les données sur l’animal proviennent d’universités et d’organismes de santé publique, listés en bas de page.',
    interventionNote: 'Un piège mal placé ne prend rien, même dans un appartement visité chaque nuit. Notre guide [où poser un piège à souris](/blog/ou-poser-piege-a-souris) montre les bons emplacements, et la page [service souris](/services/souris) présente nos méthodes pour toute l’Île-de-France.',
    methodes: {
      titre: 'Pièges, plaques, postes, rebouchage : le traitement adapté à chaque niveau d’un immeuble parisien',
      intro: 'Nous choisissons le matériel d’après l’étage et l’usage du lieu. Une cave humide, une cuisine de restaurant et une chambre sous les toits n’acceptent pas les mêmes appareils.',
      items: [
        { t: 'Au sous-sol : le poste fermé à clé', x: 'Il résiste au passage et à l’humidité, et son contenu reste inaccessible aux enfants comme aux animaux. L’appât biocide, réservé aux professionnels, est posé et relevé par un technicien Certibiocide. Chaque poste porte un numéro.' },
        { t: 'Au rez-de-chaussée commercial : le piège connecté', x: 'Il prévient d’une capture sans que le personnel ait à ouvrir chaque boîte. Dans une réserve ou derrière une vitrine, il évite de découvrir l’animal devant un client.' },
        { t: 'Dans les étages : le piège mécanique en paire', x: 'Deux appareils côte à côte, contre la plinthe, augmentent les chances de croiser une souris qui saute l’un des deux. Ils se cachent derrière un meuble fixe et ne laissent aucun résidu.' },
        { t: 'Dans les coins secs : la plaque engluée', x: 'Utile sous un évier ou derrière un socle, loin des courants d’air. Elle sert aussi de témoin : quelques poils ou une crotte suffisent à confirmer un trajet.' },
        { t: 'Partout : la fermeture des accès', x: 'Treillis de cuivre, fibre d’inox, mortier, grillage à mailles de 6 mm. La paille de fer rouille et la mousse seule se ronge : nous ne comptons sur aucune des deux.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos souris parisiennes à notre équipe : six raisons concrètes',
      items: [
        { t: 'Une lecture du bâtiment', x: 'Époque, gaines, sous-sols, cours : nous cherchons par où l’on passe avant de décider quoi poser.' },
        { t: 'Une certification vérifiable', x: 'Le **Certibiocide** est obligatoire pour employer des biocides professionnels. Demandez à le voir, c’est normal.' },
        { t: 'Un devis pour chaque payeur', x: 'Logement d’un côté, parties communes de l’autre : deux documents distincts quand l’affaire concerne les deux.' },
        { t: 'Le rebouchage prévu dès le départ', x: 'Un traitement sans fermeture laisse la porte ouverte à la prochaine souris. Les passages trouvés figurent dans le devis.' },
        { t: 'Une venue discrète', x: 'Commerce, hôtel ou voisin curieux : nous pouvons nous déplacer avec un véhicule banalisé si vous le souhaitez.' },
        { t: 'Un interlocuteur le soir et le week-end', x: 'La souris se montre surtout après la tombée de la nuit. Notre ligne reste ouverte le soir.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien : que faire, que laisser dans un appartement parisien ?',
      faire: [
        'Ouvrir la **trappe de gaine**, si elle est accessible, et photographier l’intérieur sans rien toucher.',
        'Retrouver la **clé de la cave** et le numéro du box.',
        'Mettre **riz, farine et biscuits** dans des bocaux ou des boîtes métalliques.',
        'Noter **l’heure des bruits** et la pièce où on les entend.',
        'Poser une **serviette roulée** au bas de la porte de la chambre.',
      ],
      eviter: [
        'Répandre du **raticide en vrac** sous l’évier ou à la cave.',
        'Boucher un trou alors que l’animal est **encore derrière**.',
        'Laver au **balai sec** l’endroit où se trouvent les crottes.',
        'Laisser des **cartons sur le palier** en attendant les encombrants.',
        'Arracher une **plinthe** pour regarder dessous.',
      ],
      note: 'Vous entendez gratter sans rien voir ? Notre article sur les [souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons) explique comment suivre le bruit sans rien casser.',
    },
    tarifsIntro: 'Plus de la moitié des résidences principales parisiennes (54,3 %) n’ont qu’une ou deux pièces. Le traitement d’un appartement commence à 120 € TTC. Pour une cave commune, un hôtel, un restaurant ou une maison, le devis gratuit tient compte des niveaux à visiter, du matériel et des ouvertures à refermer.',
    garantie: {
      titre: 'Un an de garantie contre les souris à Paris : ce qu’elle prend en charge',
      paras: [
        'Les zones traitées sont couvertes pendant **un an** après le traitement. Si des crottes fraîches y réapparaissent, prévenez-nous avec une photo. Le technicien reprend la liste des passages fermés, vérifie que chacun tient encore et cherche s’il s’en est ouvert un nouveau, par exemple après la pose d’une chaudière ou d’une box.',
        'La garantie porte sur les pièces notées dans l’attestation, pas sur l’immeuble entier. Si la cave ou la gaine n’a pas été traitée, un retour peut venir de là : nous l’écrivons clairement, afin que le syndic dispose d’un élément précis. Mieux vaut un document limité et juste qu’une promesse trop large.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, bureaux et syndics de Paris : surveiller les souris sans gêner l’activité',
      intro: 'Un établissement parisien partage en général ses murs avec des logements. Le suivi doit donc tenir compte de ce qui se trouve derrière la cloison et au-dessus du plafond. Notre offre est présentée sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Métiers de bouche', x: 'Le règlement (CE) 852/2004 demande des procédures de lutte contre les nuisibles. Plan des postes, relevés datés, attestation : le dossier se consulte en quelques minutes le jour du contrôle.' },
        { t: 'Hôtels et locations meublées', x: 'Paris totalise 87 546 chambres d’hôtel (Insee, 2026). Nous contrôlons office, bagagerie et locaux techniques, là où une trace apparaît avant qu’un client ne la voie. À lire : [le cas d’un gîte](/blog/souris-piege-glu-gite-location).' },
        { t: 'Bureaux', x: 'Faux plafonds, planchers techniques, coin repas : la visite se fait après le départ des équipes. Un plan indique la dalle à soulever pour retrouver chaque piège.' },
        { t: 'Syndics, bailleurs, foyers et Ehpad', x: 'Un calendrier par bâtiment, des créneaux groupés, un compte rendu lisible par un conseil syndical ou une direction. Les résidents sont prévenus du passage dans les parties communes.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement parisien fermé aux souris : cinq moments où tout se joue',
      items: [
        { t: 'Le jour de l’emménagement', x: 'Avant de monter les meubles de cuisine, regardez le tour des tuyaux et le bas des murs. C’est le seul moment où tout est visible.' },
        { t: 'Après chaque passage d’artisan', x: 'Fibre, plomberie, chauffage : demandez que le percement soit scellé. Un trou autour d’un câble se referme en cinq minutes, une colonie prend plus de temps.' },
        { t: 'Au changement de saison', x: 'Descendez à la cave quand les nuits fraîchissent. Cartons mous, tissus et vieux journaux font d’excellents nids : remplacez-les par des bacs à couvercle.' },
        { t: 'Au retour de vacances', x: 'Inspectez l’évier et les étagères basses avant de ranger les courses. Une semaine de silence peut avoir encouragé une visiteuse.' },
        { t: 'Lors de la visite annuelle de l’immeuble', x: 'Proposez au syndic d’ajouter à la tournée les grilles d’aération, les portes de cave et le local à poubelles. Un défaut signalé tôt coûte peu à corriger.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Paris (75) : les cas où il faut appeler sans attendre',
      paras: [
        'Un câble rongé, une souris près d’un berceau, des crottes sur un plan de travail professionnel : voilà des **urgences** réelles. L’université de Californie associe les fils mordus à un risque d’incendie. Coupez le circuit concerné, éloignez l’enfant ou les denrées, et ne touchez à rien à mains nues. La souris fait partie des rongeurs réservoirs de la leptospirose, rappelle Santé publique France.',
        'Appelez ensuite le **07 68 07 72 19**, semaine et week-end. Donnez l’arrondissement, l’étage, le code d’entrée et l’époque de l’immeuble si vous la connaissez. Notre exterminateur vous indique un créneau selon les tournées en cours et ce qu’il faut protéger d’ici là. L’**urgence** n’empêche pas la méthode : on sécurise d’abord, on cherche le passage ensuite.',
      ],
    },
    mairieNote: 'À Paris, la mairie d’arrondissement ne traite pas les souris d’un logement privé. Adressez-vous au bailleur pour l’appartement, au syndic pour la cave, la cour ou les gaines. Si un immeuble entier est laissé sans entretien malgré des courriers datés, vous pouvez le signaler aux services d’hygiène de la Ville.',
  },
}

export default fiche
