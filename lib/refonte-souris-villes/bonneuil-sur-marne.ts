import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Bonneuil-sur-Marne (refonte du 19/12/2026). Faits sur la ville : infos.py (geo.api.gouv.fr 94011), extrait Wikipédia
// du dossier maquettes/outils/derat-blocs/dossiers/bonneuil-sur-marne.txt (port : boucle de la Marne, trafic de 1918, port autonome
// en 1970, terminal à conteneurs en 1978, tri des déchets en 2001, poids lourds sur la RD60, la RD1 et la D10) et, l’extrait ne
// traitant que du port, article Wikipédia « Bonneuil-sur-Marne » (RN 19, 15 km de Notre-Dame, Marne au nord, deux darses entre la
// rivière et la ville, bus vers la ligne 8 et les gares voisines, RER A sans station, Grande Ceinture reliée au port, climat, cinq
// quartiers, quartier prioritaire, logement en 2018, logements sociaux en 2015, rénovation de la cité Fabien, église du XIIIe siècle,
// deux églises et leurs rues, château du Rancy, écoles, gymnases, piscine, communes limitrophes du modèle « Communes limitrophes »).
// Ferme du Rancy, salle des mariages et du conseil municipal : description Commons de la photo.
// Écartés : « deuxième plateforme multimodale » et « plus fort taux de logements sociaux » (palmarès), exploitants, usines,
// entreprises et armée étrangère du port, bâtisseurs du port, noms des barres démolies et des immeubles « des Chanteurs », maires,
// roi mérovingien, personnalités, « bâtiments vétustes » (non sourcé), liaison routière prévue pour 2027 (projet), numéros et
// réseaux de bus (opérateurs), pyramide des âges et revenus (comparaisons), date de mise en service du port (absente de l’extrait).
// Voisines : Créteil, Saint-Maur-des-Fossés, Sucy-en-Brie, Limeil-Brévannes, Boissy-Saint-Léger (Wikipédia, communes limitrophes).
// Photos : trois inédites (ferme du Rancy, mairie, sente des Vignes) ; l’entrée du port (fourmis) et la rue des Maçonnes (cafards)
// sont reprises faute d’autre image du port et de l’habitat collectif, avec un texte alternatif réécrit. La rue des Maçonnes n’est
// rattachée à aucune cité dans le texte (aucune source ne la situe). ferme-rancy.jpg est un fichier Commons distinct de chateau-rancy.jpg.
const GEO = geo('94011', 'Bonneuil-sur-Marne')
const WIKI_VILLE = wiki('Bonneuil-sur-Marne', 'Marne, port, desserte, climat, cinq quartiers, logement, rénovation urbaine, églises, Rancy, communes limitrophes')
const WIKI_PORT = wiki('Port de Bonneuil-sur-Marne', 'port fluvial de la boucle de la Marne, histoire, trafic, poids lourds')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Tours et barres d’habitat collectif, darses et entrepôts du port, vieilles pierres du Rancy, sentes bordées de friches : à Bonneuil-sur-Marne, la souris grise change d’adresse au gré des saisons. Nous remontons sa piste jusqu’au nid, posons pièges et boîtiers sous clé, puis comblons chaque brèche de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Bonneuil-sur-Marne (94380) : entre port fluvial et grands ensembles',
    paras: [
      'L’Insee recense **18 270 Bonneuillois** pour **5,49 km²** de territoire. Commune de la banlieue sud-est desservie par la **RN 19**, à 15 km de Notre-Dame de Paris, Bonneuil est bordée au nord par la **Marne** ; entre la rivière et les habitations s’étend un **port fluvial** à deux darses (Wikipédia). Côté logement, l’appartement domine : **79,5 %** du parc en 2018, contre 18,6 % de maisons. Pour une souris, cela veut dire caves, colonnes techniques et locaux à conteneurs, mais aussi entrepôts et quais à deux pas.',
      'Il faut peu de chose à ce rongeur pour s’inviter dans un immeuble : une fente de **6 mm** au pied d’une gaine, un sac de pain oublié, un carton de cave en guise de matelas. Il n’a même pas à chercher d’eau, ses aliments lui en apportent assez (université de Californie). Il s’éloigne peu de son abri, rarement au-delà de **9 mètres**. D’où la règle que suit notre **société de dératisation** : pas un piège posé avant d’avoir situé le nid, base de tout le traitement.',
      'Nos équipes **Certibiocide** rayonnent depuis **Saint-Maurice**, à quelques kilomètres, du lundi au dimanche et jusqu’en soirée. Si ce sont des rats que vous voyez près du port ou des bords de Marne, lisez la [dératisation à Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne). Pour les insectes rampants, voyez [cafards à Bonneuil-sur-Marne](/cafards/bonneuil-sur-marne) ; pour un animal qui se gratte, [puces à Bonneuil-sur-Marne](/puces/bonneuil-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '7 310', texte: 'logements à Bonneuil-sur-Marne en 2018, dont 96,3 % de résidences principales (Wikipédia) : des appartements occupés, reliés entre eux par des gaines et des sous-sols où une souris passe d’un foyer à l’autre.', source: WIKI_VILLE },
    { valeur: '4 800', texte: 'habitants environ en 2020 dans le quartier prioritaire qui réunit les cités Fabien et Verdun, soit un quart de la population (Wikipédia) : un habitat collectif dense, où un traitement isolé ne suffit pas.', source: WIKI_VILLE },
    { valeur: '3 328 hab/km²', texte: 'en moyenne sur la commune, d’après l’Insee : un chiffre qui mêle emprises portuaires, pavillons et grands ensembles, trois milieux où les souris s’abritent chacune à leur façon.', source: GEO },
    { valeur: '50 à 75', texte: 'crottes de 3 à 6 mm abandonnées chaque jour par une seule souris, mesure l’université du Nebraska : un local à poubelles visité trois nuits de suite en porte la preuve.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Bonneuil-sur-Marne : port, cités, Rancy, mairie et sentes, cinq visages de la ville',
    intro: 'Wikipédia découpe la commune en cinq quartiers : **Vieux-Bonneuil**, **République**, **Place des Libertés**, **cité Verdun** (dite Saint-Exupéry, ou « cité jaune ») et **cité Fabien**. Pour suivre les souris, nous regardons plutôt cinq milieux : le **port**, l’**habitat collectif**, le domaine du **Rancy**, les **équipements municipaux** et les **sentes** où la ville touche les friches.',
    zones: [
      {
        nom: 'Le port, ses deux darses et la Marne',
        texte: 'Sur la boucle de la Marne, le port de Bonneuil voit transiter des marchandises depuis plus d’un siècle : en 1918 déjà, du matériel militaire et du charbon y passaient, et un terminal à conteneurs fonctionne depuis 1978 (Wikipédia). Un centre de tri des déchets s’y est installé en 2001. Palettes, sacs, emballages, bâtiments de stockage : la souris s’y loge dans le moindre recoin sec. Dans un entrepôt, notre traitement s’organise en réseau de postes numérotés, relevés à chaque visite.',
        photo: photoVille('bonneuil-sur-marne', 'port-de-bonneuil-marne.jpg', 'Chenal d’accès au bassin portuaire de Bonneuil depuis la Marne', 'L’**entrée du port de Bonneuil** depuis la Marne : derrière les quais, entrepôts et zones de stockage offrent aux souris un abri sec toute l’année.', 'Akiry', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Entree_port_de_bonneuil_(2).jpg'),
      },
      {
        nom: 'L’habitat collectif et les cités Fabien et Verdun',
        texte: 'Les cités **Fabien** et **Verdun** forment un quartier prioritaire de la politique de la ville. À la cité Fabien, la rénovation urbaine a remplacé de longues barres (268 logements sociaux démolis) par des immeubles neufs totalisant **667 logements**, dont 103 sociaux (Wikipédia). Dans ces grands ensembles, la souris passe d’un étage à l’autre par les colonnes d’eau et les vide-ordures, et s’installe dans les caves. Un chantier de démolition ou de construction voisin peut aussi la déloger et la pousser vers les bâtiments habités.',
        photo: photoVille('bonneuil-sur-marne', 'cite-jaune-rue-maconnes.jpg', 'Immeubles d’habitat collectif le long de la rue des Maçonnes, à Bonneuil-sur-Marne', 'La **rue des Maçonnes** et ses immeubles : dans l’habitat collectif bonneuillois, caves, gaines et locaux à ordures sont les premiers points que nous inspectons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Ma%C3%A7onnes_-_Bonneuil-sur-Marne_(FR94)_-_2022-04-15_-_1.jpg'),
      },
      {
        nom: 'Le domaine du Rancy, château et ferme',
        texte: 'Le **château du Rancy** est le monument que Wikipédia retient pour la commune. Tout à côté, les bâtiments de pierre de la **ferme du Rancy** accueillent aujourd’hui la salle des mariages et du conseil municipal. Dans des bâtisses anciennes de ce type, combles et réserves offrent des volumes calmes où une souris peut nicher dans du papier ou un isolant. Les arbres du parc du Rancy lui fournissent graines et abris à la belle saison.',
        photo: photoVille('bonneuil-sur-marne', 'ferme-rancy.jpg', 'Les bâtiments en pierre de la ferme du Rancy à Bonneuil-sur-Marne', 'La **ferme du Rancy**, devenue salle des mariages et du conseil : dans les bâtiments de pierre, combles et réserves se contrôlent contre les souris.', 'Julien PAISLEY', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_du_Rancy.jpg'),
      },
      {
        nom: 'La mairie, les écoles et les équipements',
        texte: 'Bonneuil compte des écoles publiques et une école privée, un collège, des gymnases et une **piscine municipale** (Wikipédia). Cantines, offices, vestiaires et locaux de stockage sont des lieux où la nourriture et les cartons ne manquent pas, et où l’on circule peu le soir. Une souris qui s’y installe abîme denrées et câbles. Dans un bâtiment recevant des enfants, nous travaillons hors des heures d’accueil, avec des dispositifs fermés à clé et posés hors de portée.',
        photo: photoVille('bonneuil-sur-marne', 'mairie.jpg', 'La façade de la mairie de Bonneuil-sur-Marne', 'La **mairie de Bonneuil-sur-Marne** : les bâtiments publics, avec leurs archives et leurs offices, réclament une surveillance discrète contre les souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_Bonneuil_Marne_1.jpg'),
      },
      {
        nom: 'Les sentes, les maisons et les franges vertes',
        texte: 'Un peu moins d’un logement bonneuillois sur cinq est une maison individuelle (18,6 % en 2018, Wikipédia). Certains chemins, comme la **sente des Vignes**, passage de terre entre clôture et herbes hautes, gardent un air de campagne. La souris vit dehors l’été dans ces lisières, puis se rapproche des habitations quand le froid arrive : garage, cave, vide sanitaire, abri de jardin. Pour ces maisons, nous commençons par le tour des façades, côté sente et côté jardin.',
        photo: photoVille('bonneuil-sur-marne', 'sente-des-vignes.jpg', 'Chemin de terre entre une clôture et des herbes hautes, sente des Vignes à Bonneuil-sur-Marne', 'La **sente des Vignes**, entre clôtures et herbes hautes : de ces lisières, les souris gagnent les garages et les caves des maisons voisines à l’automne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sente_Vignes_-_Bonneuil-sur-Marne_(FR94)_-_2022-04-15_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Bonneuil-sur-Marne : l’animal et ses signes, quatre images pour comprendre',
    intro: 'Rarement vue en plein jour, la souris grise préfère sortir à la tombée de la nuit et peu avant l’aube (université du Nebraska). C’est donc en découvrant ses traces que l’on comprend qu’elle est là, au fond d’une cave de la cité comme sous l’évier d’un pavillon près d’une sente. Comparez avec ces photos, puis envoyez-nous la vôtre par WhatsApp pour un avis gratuit.',
    items: [
      {
        nom: 'La souris grise (Mus musculus)',
        texte: 'Elle tient dans la main : **13 à 18 cm** au total, la queue fournissant entre **7,5 et 10 cm** de cette longueur, d’après l’université de Californie, pour un poids plume de **11 à 30 g** (Wikipédia). Agile, elle franchit une ouverture de 6 mm et bondit à environ **25 cm** (université du Nebraska). Dans un sous-sol du port, la confusion avec un jeune surmulot est possible : le guide [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre) détaille ce qui les sépare.',
        photo: { ...PH_SOURIS, legende: 'La **souris grise**, telle qu’on la croise dans une cave d’immeuble bonneuillois ou dans le garage d’une maison de la commune.' },
      },
      {
        nom: 'Les crottes, semées sur son trajet',
        texte: 'Allongées, foncées, de **3 à 6 mm** : la souris en dépose des dizaines par jour, entre **50 et 75** d’après l’université du Nebraska. Elles marquent ses chemins : bord des plinthes, arrière du four, fond des tiroirs, étagères de cave. Gants obligatoires pour les ramasser : Santé publique France désigne la souris comme l’un des rongeurs qui hébergent la bactérie de la **leptospirose**, et l’université de Californie lui attribue la transmission possible de la **salmonellose** comme de la **chorioméningite lymphocytaire** ([la leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention)).',
        photo: { ...PH_CROTTES, legende: 'Des déjections de souris à côté de piécettes : chez un Bonneuillois, l’arrière du lave-vaisselle et le bas des placards sont nos premiers points de contrôle.' },
      },
      {
        nom: 'Le garde-manger et le nid',
        texte: 'Un sachet de semoule percé, des confettis de carton, une **odeur musquée** quand on ouvre le placard : la souris s’est servie. Son nid, boule de papier, de laine minérale ou de chiffon en lambeaux, se trouve tout près, dans un espace chaud et sombre : coffrage de colonne d’eau, socle de cuisine, carton de cave. Pour savoir comment réagir les premiers jours : [une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Traces accumulées contre une paroi, dans un meuble fermé : en appartement bonneuillois, la colonne d’eau passe parfois juste derrière ce genre de cloison.' },
      },
      {
        nom: 'Les interstices, ses passages',
        texte: 'Le jour autour d’un tuyau, une trappe de gaine mal fermée, une grille d’aération de cave sans grillage, un joint de pierre creusé dans une maison ancienne : tout passage de **6 mm** et plus lui sert de porte. Pour les condamner, l’université du Nebraska préconise du **cuivre tressé**, de la **fibre inoxydable**, un **treillis métallique de 6 mm** ou du **mortier** ([comment entrent les souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Un petit rongeur réfugié dans une faille de maçonnerie : les vieilles maisons de moellons bonneuilloises présentent ce type de faille.' },
      },
    ],
  },
  local: {
    titre: 'Bonneuil-sur-Marne côté souris : flux du port, immeubles, climat et vieilles pierres',
    paras: [
      'Bonneuil est une ville de passages. Le port reçoit péniches, trains de la **Grande Ceinture**, ligne de fret qui y a une connexion, et camions : selon Wikipédia, des poids lourds empruntent chaque jour la **RD60**, la **RD1** et la **D10** pour le rejoindre. Palettes, sacs et cartons voyagent d’un entrepôt à l’autre, et une souris peut se cacher dans un chargement. Pour un professionnel du port, le contrôle des marchandises à réception fait partie du traitement préventif.',
      'Le climat est océanique altéré, avec un hiver froid (3,5 °C, selon la typologie de Météo-France citée par Wikipédia) et environ **647 mm** de pluie par an sur la période 1971-2000. Une souris vit moins d’un an à l’extérieur, mais deux à trois ans à l’abri (Wikipédia). Dès les premières nuits fraîches, celles des talus, des sentes et des abords du port cherchent un bâtiment chauffé. À l’intérieur, elles se reproduisent toute l’année : **5 à 10 portées** de 5 ou 6 petits, et une descendance capable de se reproduire à son tour au bout de **5 ou 6 semaines**, écrit l’université de Californie.',
      'Le parc de logements pèse lourd dans la lutte contre les souris : Wikipédia indique **76,90 %** de logements sociaux en 2015, et seuls 26,6 % des habitants étaient propriétaires en 2018. Dans ce contexte, le traitement des caves, des locaux à conteneurs et des gaines dépend du bailleur ou du syndic. Le locataire, lui, protège son logement et signale. Une action coordonnée, cage d’escalier par cage d’escalier, donne des résultats durables.',
      'Bonneuil a aussi une histoire ancienne : le lieu faisait partie du domaine des rois francs, et son **église Saint-Martin**, rue de l’Église, date du XIIIe siècle (Wikipédia). Une seconde église, **Saint-Paul-de-la-Plaine**, rue des Beaux-Regards, était une chapelle jusqu’en 2009. La commune garde aussi des maisons en moellons apparents, aux caves et aux joints fatigués, où la souris trouve les mêmes entrées que dans une vieille maison de village. Leur rebouchage se fait au mortier.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Bonneuil-sur-Marne (94380) : la démarche en 4 étapes',
    etapes: [
      { t: 'L’avis sur photo', x: 'Une image des indices envoyée par WhatsApp, ou un échange au **07 68 07 72 19**, et nous identifions l’intrus, petite souris ou rat. Le prix est fixé avant notre venue : **dès 120 € TTC** pour un appartement ; pavillon, entrepôt, commerce ou parties communes sur devis gratuit ([tarifs](/tarifs/deratisation)).' },
      { t: 'La recherche du nid et des brèches', x: 'Le technicien remonte les traces jusqu’au nid : socle de cuisine, coffrage de colonne, cave, garage, réserve. Il relève chaque ouverture de 6 mm et plus : trappes de gaines et grilles de cave en immeuble, seuils et vides sanitaires en maison, portes de quai en entrepôt.' },
      { t: 'L’installation des dispositifs', x: 'Pièges mécaniques ou connectés posés **par deux**, avec au plus **3 mètres** entre chaque paire (université de Californie), plaques engluées le long des murs, et **postes d’appâtage** verrouillés dont l’appât biocide ne se vend qu’aux professionnels. Les foyers qui excluent tout raticide peuvent opter pour le [piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Le rebouchage et le suivi', x: 'Une fois les souris capturées, nous fermons les brèches : mortier pour la maçonnerie, laine d’inox ou treillis autour des tuyaux, grillage fin sur les grilles. Une visite de vérification clôt le traitement, prolongée d’un second passage si besoin. Vous recevez un certificat d’intervention, valable auprès d’un bailleur ou d’un contrôleur, et le bénéfice d’une **garantie annuelle**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Bonneuil-sur-Marne (94380) : cinq situations bonneuilloises',
    cas: [
      { t: 'Une cuisine au cinquième étage d’une tour', x: 'L’animal a gravi les étages en suivant un conduit d’eau ou un fourreau de câbles parti du sous-sol, puis s’est calé derrière un meuble bas. Nous traitons le logement, colmatons les jours autour des tuyaux, et transmettons un constat au bailleur, à qui il revient de faire traiter les caves et les gaines de l’immeuble.' },
      { t: 'Un entrepôt du port', x: 'Cartons rongés, sacs percés, crottes entre les palettes : nous installons un réseau de postes numérotés et de pièges connectés, consigné dans un registre, et repérons les portes de quai et les bardages qui laissent passer les rongeurs. Les crottes de rat, bien plus grosses, renvoient vers la [dératisation à Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne).' },
      { t: 'Un pavillon le long d’une sente', x: 'À l’automne, une souris passe du talus au garage, puis à la cuisine, par une aération basse cassée ou un seuil disjoint. Pièges au garage et dans la cuisine, aérations doublées d’une toile métallique fine, conseils pour écarter bûches et composteur de la façade : le traitement suit le chemin de l’animal.' },
      { t: 'Un appartement neuf près d’un chantier', x: 'Les démolitions et les travaux de terrassement délogent les rongeurs, qui cherchent refuge dans les bâtiments occupés voisins. Même dans un immeuble récent, une souris peut entrer par un fourreau électrique pas encore rebouché. Nous piégeons, puis signalons les passages au syndic ou au promoteur.' },
      { t: 'Une cantine ou un commerce alimentaire', x: 'Toute activité de restauration doit, selon le texte européen 852/2004, savoir montrer comment elle tient les nuisibles à distance. Notre exterminateur y installe des dispositifs repérés par un numéro, note chaque relevé et délivre un justificatif pour les services sanitaires, toujours cuisine fermée.' },
    ],
  },
  quiPaie: {
    titre: 'Souris chez soi à Bonneuil-sur-Marne : à qui revient la facture du traitement ?',
    paras: [
      'Côté locataire, tout part de la loi sur les rapports locatifs de juillet 1989 : son article 6 proscrit la mise en location d’un bien où prolifèrent nuisibles ou parasites, et la fiche officielle sur le logement décent, sur service-public.fr, cite à son tour les animaux nuisibles. Des souris dès les premiers jours ? Prévenez votre bailleur par courrier, clichés datés à l’appui.',
      'Dans les immeubles bonneuillois, caves, locaux à ordures, vide-ordures et gaines appartiennent aux communs : le bailleur ou le syndic commande leur dératisation, refacturée ensuite dans les charges (service-public.fr). Une souris chassée de votre logement mais toujours présente dans la cave reviendra : demandez un traitement de l’ensemble de l’immeuble.',
      'Propriétaire d’un pavillon, vous organisez vous-même votre traitement ; chef d’entreprise au port ou commerçant, vous devez pouvoir prouver votre plan de lutte. Notre attestation précise les entrées trouvées et les pièces traitées. Pour le cadre juridique complet : [nuisibles en location et en copropriété, qui règle quoi ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour faire partir les souris d’un logement bonneuillois ?', a: 'Pour un appartement, comptez **dès 120 € TTC**, tarif communiqué au téléphone ou sur photo. Maison, entrepôt, boutique ou communs d’immeuble : un devis gratuit est établi après examen des clichés ou visite ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris un samedi soir à Bonneuil : venez-vous en urgence ?', a: 'Oui, notre planning couvre 7j/7, y compris les soirées et les fins de semaine. Un nourrisson dans la pièce, des câbles mordus dans un local électrique, un contrôle sanitaire imminent : un appel ou une photo, et nous vous proposons un créneau chiffré.' },
    { q: 'J’habite une tour de la cité Fabien : comment la souris arrive-t-elle jusqu’à mon étage ?', a: 'Elle voyage dans les entrailles du bâtiment : conduits d’eau, fourreaux électriques, vide-ordures et habillages techniques forment un escalier caché. Le dernier mètre se fait par l’espace laissé autour d’un tuyau, sous l’évier ou contre la baignoire. Nous comblons ces jours et alertons le bailleur, responsable des communs.' },
    { q: 'La cave de mon immeuble à la cité Verdun est envahie : à qui m’adresser ?', a: 'Au gestionnaire de l’immeuble, bailleur ou syndic, par lettre accompagnée de photos : les caves font partie des communs. Videz votre box des cartons, journaux et vêtements qui servent de litière, et n’y laissez aucune denrée. Tant que l’ensemble des caves n’est pas traité, les gaines resteront une autoroute vers les logements.' },
    { q: 'Les travaux de rénovation urbaine font-ils fuir les souris vers les immeubles habités ?', a: 'C’est possible : démolitions et terrassements dérangent les rongeurs installés dans les bâtiments vides et les terrains. Ils cherchent alors un refuge dans les bâtiments occupés voisins. Pendant ces périodes, vérifiez les passages de tuyaux et les bas de portes, et signalez toute trace au gestionnaire.' },
    { q: 'Je travaille dans un entrepôt du port : comment protéger les marchandises ?', a: 'Contrôlez les livraisons à réception, stockez sur palettes à distance des murs, évacuez emballages et déchets chaque jour, et fermez portes de quai et bardages. Nous installons des postes numérotés et des pièges connectés, avec un registre de suivi utile en cas d’audit ou de contrôle.' },
    { q: 'La Marne et le port amènent-ils les souris jusqu’aux logements ?', a: 'Pas l’eau en tant que telle : la souris grise n’a pas besoin de boire, ses aliments couvrent ses besoins (université de Californie). Elle arrive plutôt des talus, des entrepôts et des sous-sols. Celui qui creuse les berges, c’est le surmulot ; s’il s’agit de lui, consultez la [dératisation à Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne).' },
    { q: 'Mon pavillon donne sur une sente : pourquoi les souris entrent-elles chaque automne ?', a: 'L’été, les herbes et les haies des sentes leur suffisent ; dès que les nuits refroidissent, elles longent les clôtures vers les maisons. Une aération basse fendue ou un seuil de garage usé fait l’affaire. Avant octobre, comblez tout trou supérieur à 6 mm et enfermez graines et croquettes.' },
    { q: 'J’ai une maison ancienne près de l’église Saint-Martin : par où passent les souris ?', a: 'Par les joints dégradés de la maçonnerie, une ouverture de cave sans protection, une porte qui baille ou une canalisation qui perce le mur. Nous inspectons du sous-sol au grenier, puis refermons au mortier ou avec une toile métallique. Six millimètres suffisent au passage.' },
    { q: 'Que faire si une souris apparaît dans la cantine de l’école ?', a: 'Prévenez la direction, qui alertera la mairie, gestionnaire des locaux. La restauration collective entre dans le champ du règlement (CE) 852/2004, qui exige une maîtrise des nuisibles. Nos techniciens passent quand les enfants sont absents, avec des boîtiers sous clé, et laissent une attestation.' },
    { q: 'Les crottes trouvées dans ma cuisine sont-elles celles d’une souris ?', a: 'Petites (3 à 6 mm), noires, disposées en chapelet le long des plinthes ou dans les tiroirs : le portrait colle. Une souris en produit de 50 à 75 chaque jour, note l’université du Nebraska. Chez le rat, elles sont nettement plus volumineuses. Un cliché avec une pièce pour l’échelle, et nous tranchons.' },
    { q: 'Comment nettoyer des crottes de souris en se protégeant ?', a: 'Protocole des CDC américains : ouvrir les fenêtres trente minutes, mettre des gants, détremper les crottes avec de la Javel coupée d’eau (une mesure pour neuf), attendre cinq minutes, ramasser au papier absorbant et fermer le sac. L’aspirateur et le balai soulèvent des poussières : à bannir.' },
    { q: 'J’entends des bruits dans le faux plafond ou la cloison la nuit : est-ce une souris ?', a: 'Probablement : elle vit la nuit et sort de son abri à répétition, jusqu’à quarante fois par jour d’après l’université du Nebraska. L’isolant d’un doublage ou d’un faux plafond lui fait un lit douillet. Nous trouvons ses issues et y installons les pièges (voir [une souris dans le placo](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Les souris peuvent-elles provoquer un incendie ?', a: 'L’université de Californie le signale : en rongeant les gaines, elles peuvent mettre à nu des fils électriques. Dans les caves, les locaux techniques et derrière l’électroménager, nous relevons ces dégâts pendant l’inspection et vous indiquons ceux à faire vérifier par un électricien.' },
    { q: 'Où poser un piège à souris en attendant votre passage ?', a: 'Contre un mur, sur le trajet supposé de la souris, derrière le réfrigérateur ou sous l’évier, jamais au milieu de la pièce. Posez-en deux, à moins de 3 mètres l’un de l’autre (université de Californie). Notre article [où poser un piège à souris](/blog/ou-poser-piege-a-souris) donne les emplacements utiles.' },
    { q: 'Un répulsif à ultrasons ou de la paille de fer peuvent-ils remplacer un professionnel ?', a: 'Non. Pour l’université de Californie, les ultrasons n’apportent qu’un bénéfice minime ([nos explications](/blog/ultrasons-anti-rongeurs-efficaces)), et la paille de fer finit rongée par la rouille, a fortiori à côté de la Marne. Cuivre tressé, fibre d’inox ou mortier durent bien davantage, une fois le nid trouvé et les souris capturées.' },
    { q: 'Puis-je relâcher une souris capturée vivante près du port ?', a: 'Déconseillé : même déposée à quelque 800 mètres, elle peut rentrer au bercail, prévient l’université de Californie, et la ville commence juste derrière le port. La capture vivante n’a d’utilité qu’avec un colmatage immédiat des accès.' },
    { q: 'Combien de temps pour se débarrasser des souris dans un immeuble ?', a: 'Les premières prises surviennent en quelques nuits, l’appât des boîtiers demande plusieurs jours, d’après l’université de Californie. En immeuble, le délai dépend surtout du traitement des parties communes. Notre visite de contrôle confirme l’arrêt de toute activité ; un second passage est ajouté si besoin.' },
    { q: 'Travaillez-vous aussi autour de Bonneuil-sur-Marne ?', a: 'Oui, dans chacune de ses voisines : [Créteil](/souris/creteil), [Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses), [Sucy-en-Brie](/souris/sucy-en-brie), [Limeil-Brévannes](/souris/limeil-brevannes) et [Boissy-Saint-Léger](/souris/boissy-saint-leger), et sur l’ensemble du [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Le traitement est-il garanti, et comment demander un devis ?', a: 'Oui, **un an** pour les locaux traités : si une souris réapparaît, un technicien revient faire le point et intervenir. Le devis est gratuit : envoyez vos photos sur WhatsApp ou composez le **07 68 07 72 19**. Sur demande, nous venons dans une voiture sans logo.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    WIKI_PORT,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Bonneuil-sur-Marne (94380) : les 7 points clés',
      points: [
        'Un appartement bonneuillois se traite **dès 120 € TTC** ; maison, entrepôt, boutique ou communs d’immeuble font l’objet d’un devis offert ([nos tarifs](/tarifs/deratisation)).',
        '**En immeuble**, la souris monte de la cave par les colonnes et les gaines : le traitement doit inclure les parties communes.',
        '**Au port**, réseau de postes numérotés, pièges connectés et registre de suivi.',
        '**6 mm** suffisent pour entrer : chaque brèche repérée est rebouchée après les captures.',
        '**En pavillon**, garage, vide sanitaire et abri de jardin se contrôlent avant l’automne.',
        '**Pièges, plaques engluées, boîtiers verrouillés**, ou capture multiple sans raticide.',
        '**Équipe active 7j/7**, certifiée Certibiocide, garantie annuelle et justificatif écrit.',
      ],
    },
    barometre: 'Mensurations, déjections, portées, rayon d’action : nous n’avançons aucun chiffre sans source publique (deux universités américaines, CDC, Santé publique France, Insee, Wikipédia). Le détail de nos techniques : [la lutte contre les souris en Île-de-France](/services/souris).',
    interventionNote: 'Une capture réelle racontée de bout en bout : [la plaque engluée dans un appartement du 11e arrondissement](/blog/souris-plaque-engluee-paris-11). Et pour les logements loués à la nuitée : [souris et piège à glu en gîte ou location](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Nos techniques contre les souris à Bonneuil-sur-Marne : du piège au rebouchage',
      intro: 'Une cave de tour, un entrepôt du port et un garage de pavillon ne se protègent pas de la même manière. L’élimination des souris passe donc par un dosage de ces cinq moyens.',
      items: [
        { t: 'Pièges mécaniques et connectés', x: 'Installés en tandem sur les chemins de passage, jamais distants de plus de 3 mètres. Les versions connectées envoient une notification à chaque prise : un atout dans un entrepôt ou une cave rarement ouverts.' },
        { t: 'Plaques engluées', x: 'Collées au pied des cloisons, sur la trajectoire du rongeur, et relevées à chaque visite ; bannies des pièces où jouent enfants et animaux.' },
        { t: 'Postes d’appâtage fermés à clé', x: 'Coffrets sécurisés garnis d’un biocide professionnel, mis en place par un technicien **Certibiocide**. Il leur faut quelques jours pour agir ; ils conviennent aux caves comme aux entrepôts.' },
        { t: 'Piège multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) retient les rongeurs en série, sans substance active : une piste pour une école, un potager ou une maison avec chats et chiens.' },
        { t: 'Rebouchage des brèches', x: 'Ce qui fait tenir le traitement : cuivre tressé, fibre inoxydable, toile métallique de 6 mm ou mortier, suivant le support (université du Nebraska).' },
      ],
    },
    pourquoi: {
      titre: 'Faire appel à notre société de dératisation à Bonneuil-sur-Marne : six garanties',
      items: [
        { t: 'Le prix avant de venir', x: 'Annoncé sur photo : appartement dès 120 € TTC, devis offert pour tout autre bâtiment.' },
        { t: 'Un dératiseur qui cherche', x: 'Nid, passages, nourriture : le traitement part du diagnostic, pas d’un produit dispersé au hasard.' },
        { t: 'Des techniciens Certibiocide', x: 'Sans ce certificat, aucun accès aux biocides de qualité professionnelle.' },
        { t: 'Des brèches refermées', x: 'Chaque accès découvert est obturé une fois les captures terminées : la place ne reste pas libre pour la colonie suivante.' },
        { t: 'Une attestation utile', x: 'Remise au bailleur, au syndic, à un auditeur ou aux services sanitaires, elle détaille accès repérés et locaux traités.' },
        { t: 'Une équipe proche, même en urgence', x: 'Saint-Maurice est à quelques kilomètres ; nos techniciens circulent tous les jours, en véhicule neutre si vous le demandez.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Bonneuil-sur-Marne : ce qu’il faut faire, ce qu’il faut éviter',
      faire: [
        'Mettre pain, pâtes et croquettes à l’abri dans des **récipients rigides et clos**.',
        'Descendre les **ordures** chaque soir et bien fermer les sacs.',
        'Prendre en photo deux ou trois **crottes** près d’une pièce.',
        'Consigner **les lieux et les heures** des passages ou des bruits.',
        'Dégager l’accès aux **coffrages**, au dessous de l’évier et au box de cave.',
      ],
      eviter: [
        'Ramasser les crottes au **balai ou à l’aspirateur**.',
        'Combler les orifices **prématurément** : nous en avons besoin pour suivre l’animal.',
        'Répandre des **sachets de raticide grand public** dans les meubles.',
        'Garder **croquettes ou pâtée** à disposition la nuit.',
        'Miser sur un **émetteur d’ultrasons**.',
      ],
      note: 'Première apparition d’une souris près de l’évier ? Nos conseils pour les premières heures : [souris dans la cuisine, réagir vite](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Combien coûte un traitement contre les souris à Bonneuil-sur-Marne ? Tout dépend du site (appartement, maison, entrepôt, boutique, communs), du nombre de pièces visitées par les rongeurs et des accès à obturer. Un appartement démarre dès 120 € TTC ; les autres cas passent par un devis gratuit.',
    garantie: {
      titre: 'Les souris reviennent à Bonneuil-sur-Marne ? Notre garantie joue',
      paras: [
        'Une souris de retour signale en général une brèche oubliée ou une cave restée sans traitement : gaine commune, trappe de colonne, logement voisin infesté, porte de quai mal ajustée.',
        'Durant **douze mois**, tout retour signalé entraîne une visite : recherche de l’accès manqué, fermeture, puis reprise du traitement dans les locaux prévus au devis. Si l’origine se situe dans les communs, notre rapport vous donne un argument écrit face au bailleur ou au syndic.',
      ],
    },
    pros: {
      titre: 'Entreprises du port, commerces et bailleurs de Bonneuil : la souris sous surveillance',
      intro: 'Stock détruit, câblage à refaire, audit compromis : chez un professionnel, la souris se paie cher. Le dispositif de suivi suit donc le rythme de chaque métier.',
      items: [
        { t: 'Logistique et entrepôts du port', x: 'Réseau de postes numérotés, pièges connectés, registre et rapport après chaque visite.' },
        { t: 'Restauration et commerces alimentaires', x: 'Boîtiers numérotés, cahier de relevés et justificatif, cuisine fermée, comme l’attend le règlement 852/2004.' },
        { t: 'Bailleurs et syndics', x: 'Intervention montée par cage d’escalier, des caves aux vide-ordures, avec un rapport détaillé.' },
        { t: 'Écoles et équipements municipaux', x: 'Coffrets verrouillés installés en hauteur ou derrière les meubles, passages programmés quand les locaux sont vides.' },
      ],
    },
    prevention: {
      titre: 'Une fois le traitement terminé : garder son appartement bonneuillois sans souris',
      items: [
        { t: 'Les passages', x: 'Regardez de temps à autre les trappes de gaines, les grilles et les jours autour des tuyaux ; comblez sans attendre ce qui dépasse 6 mm.' },
        { t: 'La nourriture', x: 'Boîtes hermétiques, pain rangé, gamelles retirées le soir, pas de graines sur le balcon.' },
        { t: 'Les déchets', x: 'Sacs fermés et descendus chaque soir ; signalez au gestionnaire un vide-ordures bouché ou un local sale.' },
        { t: 'La cave et le box', x: 'Pas de cartons ni de textiles à même le sol, des bacs fermés, aucune denrée stockée.' },
        { t: 'La veille', x: 'Un piège armé en permanence sous l’évier ou au fond du box sert de sonnette d’alarme.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Bonneuil-sur-Marne (94380) : un exterminateur joignable 7j/7',
      paras: [
        'Rongeur aperçu près d’un lit d’enfant, réserve de boutique souillée avant une visite sanitaire, câbles grignotés dans un local technique : nous traitons ces **urgences** en tête de liste, en soirée et le week-end aussi.',
        'Un coup de fil au **07 68 07 72 19**, ou une image envoyée sur WhatsApp, et le prix comme l’horaire vous parviennent sans attendre. Pièges, boîtiers sous clé et matériaux de colmatage voyagent avec le technicien : l’élimination débute à la première visite.',
      ],
    },
    mairieNote: 'À Bonneuil-sur-Marne, le premier interlocuteur pour des souris en immeuble reste le bailleur ou le syndic. Quand un bâtiment désaffecté ou une friche entretient l’infestation et que personne ne bouge, les services de la ville peuvent être alertés pour un motif d’hygiène.',
  },
}
export default fiche
