// Punaises de lit dans le Val-d'Oise (23/12/2026) : texte écrit pour le département, chiffres Insee RP 2023
import type { RefontePun } from '@/lib/refonte-punaises'
import { ANSES_AVIS, STOP_PUNAISES, EPA, KENTUCKY, LOI_89, inseeDep, photo } from './commun'

const INSEE = inseeDep('95', 'Val-d’Oise')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Barres de Lochères à Sarcelles, tours du Val d’Argent, chambres d’étudiants à Cergy, pavillons d’Herblay, hôtels voisins des pistes de Roissy : la punaise de lit traverse le Val-d’Oise dans une valise, un carton ou un canapé. Nous l’arrêtons en deux passages, par le froid, la vapeur sèche ou un insecticide professionnel, et nous garantissons le résultat un an.',
  societe: {
    titre: 'Société de désinsectisation dans le Val-d’Oise (95) : contre les punaises de lit, d’Argenteuil au Vexin',
    paras: [
      'Deux Val-d’Oise se partagent la carte. Au sud et à l’est, une ville presque continue, d’Argenteuil à Goussainville. À l’ouest et au nord, le Vexin et ses villages. Entre les deux, **504 712 résidences principales** (Insee, 2023), dont **56,8 %** des logements en immeuble. Une punaise de lit y rencontre tantôt un palier, tantôt un escalier de bois, et l’on ne la cherche pas de la même manière.',
      'Nous sommes une **société de désinsectisation** installée à **Saint-Maurice (94)**. Nos techniciens, tous titulaires du **Certibiocide**, montent vers Sarcelles et Gonesse au nord, et rejoignent Cergy et Pontoise par l’A86 puis l’A15. On nous joint chaque jour de la semaine ; un rendez-vous le samedi ou en soirée ne coûte pas plus cher.',
      'Le **traitement des punaises de lit** commence toujours par une recherche. Une fois les foyers localisés, nous choisissons : le froid de la **cryogénie** (environ −78 °C) pour les tissus, la **vapeur sèche** pour les fentes, un **insecticide** réservé aux professionnels quand l’insecte a gagné les cloisons. Il arrive que les trois servent dans le même appartement.',
      'Côté budget, le studio et le T1 démarrent à **290 € TTC, retour du technicien compris**. Les autres surfaces reçoivent un devis gratuit, envoyé avant tout déplacement. D’autres hôtes indésirables ? Nous avons une page sur les [cafards](/cafards/val-d-oise), les [souris](/souris/val-d-oise), les [rats](/deratisation/val-d-oise) et les [puces](/puces/val-d-oise) du département.',
    ],
  },
  chiffres: [
    { valeur: '114 560', texte: 'ménages en logement HLM loué vide (Insee, 2023), soit 22,7 % du département : le traitement s’y organise avec le bailleur, palier par palier.', source: INSEE },
    { valeur: '11 386', texte: 'chambres réparties dans 99 hôtels au 1er janvier 2026 : à deux pas des pistes comme à Cergy, les lits changent d’occupant chaque nuit.', source: INSEE },
    { valeur: '228 316', texte: 'maisons, soit 41,8 % des logements : dans un pavillon, la recherche suit les dormeurs d’une chambre à l’autre.', source: INSEE },
    { valeur: '866 €', texte: 'par an : c’est la dépense moyenne d’un foyer français infesté, selon l’Anses, le plus lourd venant des essais qui échouent.', source: ANSES_AVIS },
  ],
  quartiers: {
    titre: 'Punaises de lit dans le Val-d’Oise : où intervenons-nous, de la Seine à l’Oise ?',
    intro: 'Nous avons réuni nos trente villes en huit ensembles, selon l’habitat plus que selon la carte. Le nom de chaque commune ouvre une page écrite pour elle.',
    zones: [
      {
        nom: 'Argenteuil, Bezons et Sannois, au bord de la Seine',
        texte: 'La plus grande ville du département est aussi l’une des plus contrastées. [Argenteuil](/punaises-de-lit/argenteuil) a ses tours au Val d’Argent, ses pavillons au Val Notre-Dame et **4 287 logements d’une seule pièce**. [Bezons](/punaises-de-lit/bezons), reliée à La Défense par le tramway, se renouvelle : 22,6 % des résidences principales datent de 2006 à 2020. [Sannois](/punaises-de-lit/sannois) monte vers son moulin entre collectifs et maisons de ville. Nous y passons facilement d’une gaine technique à un grenier dans la même tournée.',
        photo: photo('argenteuil', 'pont.jpg', 'Les arches du pont d’Argenteuil au-dessus de la Seine, encadrées de saules', '**Argenteuil** : tours, pavillons et studios, trois façons de chercher la même punaise.', 'Remi Jouan', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Argenteuil_-_Pont_(4).jpg'),
      },
      {
        nom: 'Les buttes du Parisis : Cormeilles, Herblay, Montigny, Franconville',
        texte: 'À [Cormeilles-en-Parisis](/punaises-de-lit/cormeilles-en-parisis) et à [Herblay-sur-Seine](/punaises-de-lit/herblay-sur-seine), deux ménages sur trois environ sont chez eux (66,3 % et 64,7 %), et plus d’un tiers des logements ont cinq pièces ou plus. [Montigny-lès-Cormeilles](/punaises-de-lit/montigny-les-cormeilles) descend le versant nord entre bois et pavillons. [Franconville](/punaises-de-lit/franconville), au fond de la vallée, bascule vers l’appartement : **77,7 %** du parc. En maison, nous dressons la liste des lits ; en copropriété, celle des voisins.',
        photo: photo('sannois', 'moulin.jpg', 'Le moulin à vent restauré du mont Trouillet à Sannois', 'Le **moulin de Sannois**, sur les buttes : tout autour, des maisons où l’on inspecte aussi les lits qui ne servent plus.', 'Sys32bis', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Le_moulin_de_Sannois_apr%C3%A8s_sa_r%C3%A9novation.jpg'),
      },
      {
        nom: 'Le cœur de la vallée : Ermont, Eaubonne, Saint-Gratien, Soisy',
        texte: 'Une gare, un marché, des résidences, puis des rues de pavillons : la vallée de Montmorency répète ce dessin. [Ermont](/punaises-de-lit/ermont) se partage par moitié entre propriétaires et locataires. [Eaubonne](/punaises-de-lit/eaubonne) a vu ses anciens domaines devenir des quartiers résidentiels. [Saint-Gratien](/punaises-de-lit/saint-gratien), minuscule et serrée, vit pour une part au grand ensemble des Raguenets. À [Soisy-sous-Montmorency](/punaises-de-lit/soisy-sous-montmorency), on va du lac d’Enghien à la lisière. Dans ces copropriétés, un message clair au syndic fait gagner un temps précieux.',
        photo: photo('saint-gratien', 'vue-generale.jpg', 'Vue générale de Saint-Gratien, tours et arbres', '**Saint-Gratien** : des logements serrés, où l’on prévient les étages voisins dès la première trace.', 'Clicsouris', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Gratien_-_Vue_generale_01.jpg'),
      },
      {
        nom: 'Le coteau et la lisière : de Montmagny à Taverny',
        texte: 'Des rues en pente, des demeures anciennes, des jardins qui touchent les bois. [Montmorency](/punaises-de-lit/montmorency) et [Deuil-la-Barre](/punaises-de-lit/deuil-la-barre) ont leurs boiseries et leurs parquets ; [Montmagny](/punaises-de-lit/montmagny), au pied de la Butte-Pinson, mêle collectifs et maisons. Plus haut, [Domont](/punaises-de-lit/domont), [Saint-Leu-la-Forêt](/punaises-de-lit/saint-leu-la-foret) et [Taverny](/punaises-de-lit/taverny) sont des villes de propriétaires. Une punaise trouvée dans une couture ne vient jamais de la forêt : elle vient d’un lit, d’un sac ou d’un meuble.',
        photo: photo('montmorency', 'collegiale.jpg', 'La flèche gothique de la collégiale Saint-Martin de Montmorency au-dessus des arbres', '**Montmorency** : dans les demeures du coteau, la vapeur suit les moulures sans les mouiller.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montmorency_(95),_coll%C3%A9giale_Saint-Martin,_vue_depuis_l%27avenue_du_Lac.jpg'),
      },
      {
        nom: 'Sarcelles, Garges et Saint-Brice',
        texte: 'Ici se trouve l’un des premiers grands ensembles de France. À [Sarcelles](/punaises-de-lit/sarcelles), **52,6 %** des ménages louent un HLM vide, et la moitié du parc (51,1 %) date des années 1946 à 1970. [Garges-lès-Gonesse](/punaises-de-lit/garges-les-gonesse) a sa Dame Blanche et sa Muette, puis des lotissements d’un siècle. Changement de décor à [Saint-Brice-sous-Forêt](/punaises-de-lit/saint-brice-sous-foret), entre anciennes villégiatures et petits immeubles. Dans une barre, nous regardons en croix : au-dessus, au-dessous, à gauche, à droite.',
        photo: photo('sarcelles', 'place-france.jpg', 'La sculpture de la place de France entourée d’immeubles à Sarcelles, sous la pluie', '**Lochères**, à Sarcelles : des appartements empilés à l’identique, un atout pour prévoir le chemin de l’insecte.', 'Luc Bentz', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Place_de_France_%C3%A0_Sarcelles_en_f%C3%A9vrier_2009.JPG'),
      },
      {
        nom: 'La plaine de France, sous les avions',
        texte: '[Gonesse](/punaises-de-lit/gonesse) et [Goussainville](/punaises-de-lit/goussainville) comptent chacune quatre hôtels, avec 325 et 248 chambres. Leurs habitants, eux, vivent en immeuble à la Fauconnière ou dans les pavillons nés du lotissement des Noues. [Villiers-le-Bel](/punaises-de-lit/villiers-le-bel) est plus locative : **70,2 %** des ménages. Voyages lointains, horaires de nuit, collègues hébergés quelques jours : les occasions de rapporter l’insecte existent, celles de le repérer tôt aussi, si l’on ouvre son sac au bon endroit.',
        photo: photo('goussainville', 'vieux-pays.jpg', 'Les toits du Vieux Pays de Goussainville derrière une rangée d’arbres, au bord d’un champ', '**Goussainville** : entre champs et pistes, une ville de pavillons où la valise s’ouvre dans l’entrée.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vieux-Pays_Goussainville_01.jpg'),
      },
      {
        nom: 'Cergy, Pontoise et les deux rives de l’Oise',
        texte: 'La préfecture bouge sans cesse : à [Cergy](/punaises-de-lit/cergy), **16,3 %** des ménages sont arrivés depuis moins de deux ans et un logement sur six n’a qu’une pièce. [Pontoise](/punaises-de-lit/pontoise) suit de près (15,1 %), avec en plus de vieux immeubles autour de Saint-Maclou. Sur l’autre rive, [Saint-Ouen-l’Aumône](/punaises-de-lit/saint-ouen-l-aumone) loge surtout en appartement, et [Éragny-sur-Oise](/punaises-de-lit/eragny-sur-oise) associe un village et un plateau récent. Un studio se contrôle en peu de temps ; l’important est de le faire à chaque changement d’occupant.',
        photo: photo('cergy', 'axe-majeur.jpg', 'La perspective de l’Axe majeur de Cergy descendant vers les étangs au crépuscule', '**Cergy** : studios et colocations tournent vite, le matelas reste. C’est lui qu’il faut regarder.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Axe_Majeur_Cergy_1.jpg'),
      },
      {
        nom: 'Osny, Vauréal, Jouy-le-Moutier et les villages du Vexin',
        texte: 'À la sortie de l’agglomération, la maison reprend ses droits. [Osny](/punaises-de-lit/osny) a gardé son allure de village, [Vauréal](/punaises-de-lit/vaureal) ses neuf quartiers du plateau, [Jouy-le-Moutier](/punaises-de-lit/jouy-le-moutier) ses hameaux de pierre près de la rivière. Plus loin, les fermes et les longères du Vexin ont des lits hauts, des poutres et des combles aménagés. Le traitement y est plus long que difficile : il faut accepter d’avancer lentement, fente après fente.',
        photo: photo('osny', 'immarmont.jpg', 'Le chemin d’Immarmont entre deux champs, au nord d’Osny', '**Immarmont**, à Osny : aux portes du Vexin, des maisons isolées que l’insecte n’atteint que par nos bagages.', 'Jeremy Daniel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Immarmont,_chemin_d%27Immermont.jpg'),
      },
    ],
  },
  local: {
    titre: 'Pourquoi le Val-d’Oise connaît-il les punaises de lit ? Habitat, familles et voyages passés au crible',
    paras: [
      '**Un poids social fort, et très inégal.** 22,7 % des ménages du département louent un HLM vide. La part atteint 52,6 % à Sarcelles, 51 % à Villiers-le-Bel et 45 % à Garges, mais tombe à 10,6 % à Cormeilles-en-Parisis. Dans les premières, un interlocuteur unique peut ouvrir tout un étage ; dans la dernière, il faut convaincre chaque propriétaire de regarder sous son lit.',
      '**On reste longtemps dans le même appartement.** Les locataires HLM du Val-d’Oise y sont depuis **14,5 ans** en moyenne. Autour du lit se sont ajoutés une armoire, un coffre, des valises. Ce mobilier serré n’attire pas l’insecte, il le protège. Avant notre visite, vous n’aurez pas à tout vider : nous vous indiquons les quelques meubles à écarter.',
      '**Cergy et Pontoise font exception.** 4 848 logements cergyssois et 1 933 pontoisiens n’ont qu’une seule pièce, et les occupants s’y succèdent. Entre deux étudiants, le studio reste vide quelques jours, le matelas demeure. Un contrôle à cet instant précis demande peu d’efforts et protège les douze mois suivants.',
      '**Des hôtels à deux endroits.** L’Insee en compte 99 dans le département. On pense à Roissy, or c’est Cergy qui arrive en tête des villes que nous avons comparées, avec **10 hôtels et 870 chambres**, devant Argenteuil et ses cinq établissements. Un voyageur d’affaires reste une nuit, puis dort ailleurs le lendemain. Le contrôle des têtes de lit devrait suivre le même rythme ([punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire)).',
      '**Des foyers avec enfants.** 163 505 couples avec enfants et **68 604 familles monoparentales** vivent dans le Val-d’Oise. À Garges, un ménage sur cinq est une famille monoparentale. Lits superposés, matelas ajouté pour un cousin, chambre partagée à trois : les couchages se touchent, et une punaise n’a pas besoin d’aller loin. Il faut traiter l’ensemble de la chambre, et non le lit du seul enfant piqué.',
      '**Un parc bâti en deux générations.** 23,5 % des résidences principales datent de 1946 à 1970, 34,8 % de 1971 à 1990. À Cergy, près d’un logement sur deux appartient à la seconde vague. Dalles, joints de panneaux, trappes de baignoire, coffres de volets : ces immeubles ont peu de moulures, mais des vides techniques que nous vérifions avec soin.',
      '**Des pavillons d’un siècle.** À Goussainville, les terres de la Grange des Noues ont été découpées en lots dès l’entre-deux-guerres ; 57,9 % des logements y sont encore des maisons. Garges et Villiers-le-Bel ont aussi leurs lotissements anciens. Une chambre ajoutée au-dessus du garage ou sous le toit crée des cloisons doubles, et des cachettes que le plan d’origine ne montre pas.',
      '**Des trajets quotidiens, qui ne sont pas le problème.** RER A, C et D, lignes H et J, tramways : des milliers de Valdoisiens passent du temps assis dans un train. L’insecte, lui, cherche un dormeur et une cachette stable. Une rame ne lui offre ni l’un ni l’autre pour longtemps. Gardez votre énergie pour la chambre ([le point sur les transports](/blog/punaises-de-lit-transports-en-commun)).',
      '**La solidarité familiale.** On héberge un neveu qui commence un emploi à l’aéroport, une tante de passage, un ami entre deux baux. Le logement partagé fait partie des facteurs de risque relevés par l’Anses. Il n’est pas question de refuser : proposez un lit propre, un endroit pour poser les bagages hors de la chambre, et regardez le couchage après le départ.',
      '**Le Vexin, moins exposé mais pas à l’écart.** Près de la moitié du territoire est rurale. Les maisons y sont espacées, et l’infestation passe rarement par le mur. Elle arrive avec un lit de famille, une chambre louée à la nuit, un enfant étudiant. Comme personne n’y songe, on la découvre plus tard. Si vous avez un doute, notre page sur [les cachettes de l’insecte](/blog/ou-se-cachent-les-punaises-de-lit) vous dit où regarder.',
    ],
  },
  intervention: {
    titre: 'Un traitement des punaises de lit dans le Val-d’Oise, du premier contact à l’attestation',
    etapes: [
      { t: '1. Votre message', x: 'Une image nette de l’insecte ou de la tache, votre ville, le nombre de pièces. Nous identifions, puis nous annonçons le prix du studio ou préparons un devis pour le reste. Vous décidez au calme.' },
      { t: '2. La recherche', x: 'Lampe, tournevis, patience. Lit démonté si besoin, dessous du canapé ouvert, boîtiers électriques contrôlés hors tension. En immeuble, nous vous disons quels voisins prévenir en premier.' },
      { t: '3. L’élimination', x: 'Le froid saisit l’insecte sur les tissus, la vapeur atteint les œufs dans les fentes, l’insecticide professionnel tient les fissures d’une infestation ancienne. Les pièces saines ne sont pas traitées pour rien.' },
      { t: '4. La vérification', x: 'Entre **10 et 15 jours** plus tard, nouveau contrôle et second traitement des zones actives. Vous recevez l’attestation, utile au bailleur comme à l’assurance, et un an de garantie.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de punaises de lit dans le Val-d’Oise (95) : comment nous traitons chaque type de lieu',
    cas: [
      { t: 'Un T4 au sixième étage à Lochères', x: 'Deux chambres d’enfants, un salon où dort la grand-mère. Tous les couchages sont traités, fauteuil compris. Avec l’accord du bailleur, nous voyons aussi les quatre appartements mitoyens.' },
      { t: 'Une colocation près de l’université de Cergy', x: 'Chacun ferme sa porte, mais le couloir est commun. Nous ouvrons toutes les chambres au même rendez-vous et remettons à chacun la même feuille de consignes, y compris à celui qui n’a rien remarqué.' },
      { t: 'Une chambre d’hôtel voisine de l’aéroport', x: 'Un client écrit au petit matin, un autre arrive le soir. La chambre reste fermée, la moquette et la tête de lit passent au froid, puis nous contrôlons de part et d’autre avant toute remise en vente.' },
      { t: 'Un pavillon à Herblay ou à Goussainville', x: 'Parents à l’étage, adolescent dans les combles, bureau avec convertible. Le technicien commence par l’occupant piqué le plus tôt et remonte la piste. Seules les pièces atteintes entrent dans le devis.' },
      { t: 'Un appartement ancien à Pontoise', x: 'Plancher irrégulier, murs de travers, placard dans l’épaisseur de la cloison. La vapeur sèche est l’outil principal : elle suit la fente, chauffe en profondeur et laisse le bois sec.' },
      { t: 'Le logement d’une personne âgée', x: 'Nous fixons le rendez-vous avec la famille ou l’aide à domicile, nous déplaçons le lit nous-mêmes, et nous évitons tout insecticide si l’état de santé le demande ([un exemple à Ivry](/blog/punaises-de-lit-ivry-sur-seine-personne-agee)).' },
    ],
  },
  quiPaie: {
    titre: 'Punaises de lit dans le Val-d’Oise : à qui revient la facture ?',
    paras: [
      '**Vous louez à un bailleur social**, comme 114 560 ménages du département. Prévenez l’agence ou le gardien par un écrit daté, et demandez une réponse sur le même support. Un traitement engagé sans l’avertir risque de rester à votre charge.',
      '**Vous louez à un particulier.** La loi du 6 juillet 1989, dans son article 6, exige un logement sans infestation de nuisibles ni de parasites. Expliquez les faits sans accuser, joignez les photos et proposez une date de visite. Notre devis peut être établi directement à son nom.',
      '**Vous habitez votre propre logement**, comme 54,5 % des ménages valdoisiens. Vous choisissez et vous réglez. En copropriété, avertissez aussi le syndic : si l’insecte circule par une gaine commune, la recherche doit dépasser votre porte.',
      '**Vous êtes logé gratuitement ou hébergé.** Parlez-en d’abord au titulaire du logement. C’est lui qui signera le devis, et lui aussi qui devra ouvrir toutes les pièces.',
      '**Le dialogue est rompu ?** Le site public stop-punaises.gouv.fr et son numéro national, indiqué dans nos sources, orientent locataires et propriétaires. Vous pouvez aussi lire [location et copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) avant d’envoyer votre courrier.',
    ],
  },
  faqComplete: true,
  faq: [
    { q: 'Combien faut-il prévoir pour traiter un studio à Cergy ou à Argenteuil ?', a: 'Le studio et le T1 commencent à **290 € TTC**, deux passages compris, quelle que soit la ville du 95. Un deux-pièces ou davantage fait l’objet d’un devis gratuit ([le détail des tarifs](/tarifs/punaises-de-lit)).' },
    { q: 'Travaillez-vous le dimanche dans le Val-d’Oise ?', a: 'Oui, ainsi que le samedi et en soirée. Le prix reste celui de la semaine. Précisez vos horaires si vous travaillez de nuit : nous cherchons un créneau qui respecte votre sommeil.' },
    { q: 'Mon voisin du dessus a des punaises : suis-je concerné ?', a: 'Peut-être. Faites contrôler votre chambre même sans piqûre, surtout si son lit est au-dessus du vôtre. Les gaines, les passages de tuyaux et le palier relient les logements. Un contrôle négatif vous rassure, un contrôle positif vous fait gagner des semaines.' },
    { q: 'Que faire si mon bailleur ne répond pas ?', a: 'Relancez par courrier recommandé avec vos photos, et gardez une copie. Le service national d’information sur les punaises de lit peut vous indiquer l’étape suivante. En parallèle, ne sortez pas vos meubles : ils servent aussi de preuve.' },
    { q: 'Je travaille à l’aéroport : est-ce que je risque d’en rapporter ?', a: 'Le risque tient surtout aux lieux où l’on dort et aux affaires posées longtemps au sol. Rangez votre manteau dans un casier, videz votre sac en rentrant et lavez l’uniforme à la température indiquée. Une inspection du lit de temps en temps suffit.' },
    { q: 'Comment traiter un lit superposé ?', a: 'Entièrement démonté, ou au moins ouvert à chaque assemblage. Les tubes creux, les vis et les échelles offrent des dizaines d’abris. Le froid pénètre dans les perçages ; les deux matelas et la literie sont traités lors du même rendez-vous.' },
    { q: 'Peut-on garder les jouets et les livres des enfants ?', a: 'Oui. Les livres se feuillettent et se traitent au froid sec, les peluches passent à 60 °C ou au congélateur à −20 °C pendant 72 heures au moins. Rangez ce qui est propre dans un sac fermé jusqu’à la seconde visite.' },
    { q: 'Quelle différence entre cryogénie et vapeur sèche ?', a: 'La première tue par un froid extrême, sans eau ; la seconde par la chaleur, au contact. On préfère le froid sur un canapé ou près d’une prise, la chaleur dans une fente de parquet. Le détail se trouve sur notre page [cryogénie](/services/cryogenie-punaises-de-lit).' },
    { q: 'Les punaises de lit peuvent-elles vivre dans un canapé ?', a: 'Oui, dès que quelqu’un y somnole régulièrement. Regardez sous les coussins, dans le pli du dossier et derrière la toile agrafée au-dessous. Un [canapé infesté](/blog/punaises-de-lit-canape) se traite sur place, il est rare qu’il faille s’en séparer.' },
    { q: 'Un insecticide du commerce peut-il suffire ?', a: 'C’est très rare : il déplace surtout le problème. L’insecte fuit vers la pièce voisine, et les œufs restent. Certaines colonies résistent aussi aux produits courants ([ce qu’il faut savoir](/blog/insecticide-punaises-de-lit)).' },
    { q: 'Combien d’appartements faut-il visiter dans un immeuble ?', a: 'On commence par celui qui signale, puis ceux qui partagent un mur, un plafond ou un plancher avec lui. Si l’un d’eux est touché, on élargit d’un cran. Cette progression évite de déranger toute une tour sans raison.' },
    { q: 'Peut-on emménager dans un logement qui vient d’être traité ?', a: 'Attendez de préférence le second passage et l’attestation. Si votre date est fixe, dites-le au bailleur et à notre technicien : montez les lits au milieu des pièces et gardez les cartons fermés entre les deux visites.' },
    { q: 'Les taches noires partent-elles au lavage ?', a: 'Le linge récupère bien à 60 °C, mais une auréole peut rester sur un matelas. Photographiez-les avant de nettoyer : elles indiquent l’emplacement du foyer. De [nouvelles taches](/blog/taches-noires-draps-punaises-de-lit) après traitement doivent nous être signalées.' },
    { q: 'Que devient mon chat pendant l’intervention ?', a: 'Installez-le chez un proche ou dans une pièce fermée, avec sa litière. Après un traitement au froid ou à la vapeur, il revient dès que les pièces sont prêtes. Avec un insecticide, le technicien vous indique le délai à respecter.' },
    { q: 'La punaise de lit saute-t-elle ou vole-t-elle ?', a: 'Ni l’un ni l’autre : elle marche. Si ce que vous voyez bondit, il s’agit sans doute d’une puce. Si cela vole autour d’une lampe, cherchez du côté des insectes du jardin. Une photo tranche la question.' },
    { q: 'À partir de quand une infestation est-elle ancienne ?', a: 'Quand on trouve au même endroit des adultes, des larves de tailles différentes, des peaux vides et des œufs éclos. Il faut un mois environ à un œuf pour donner un adulte dans une chambre tempérée : plusieurs générations signifient plusieurs mois.' },
    { q: 'Faut-il laver tout le linge de la maison ?', a: 'Non. Commencez par la literie, les vêtements portés récemment et ce qui se trouve à moins de deux mètres du lit. Le reste attend la visite : le technicien vous dira ce qui doit être lavé ou isolé ([bien traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit)).' },
    { q: 'Puis-je faire contrôler un studio entre deux locataires ?', a: 'Oui, et c’est le meilleur moment : la pièce est vide, chaque plinthe est accessible. Demandez un devis pour une inspection ou une détection canine. Vous remettez ensuite les clés avec un document daté.' },
    { q: 'Vos véhicules sont-ils reconnaissables ?', a: 'Vous pouvez demander un véhicule discret au moment de prendre rendez-vous. Dans une petite résidence ou un village du Vexin, ce détail compte, et nous le comprenons très bien.' },
    { q: 'Que se passe-t-il si une piqûre réapparaît six mois après ?', a: 'Envoyez-nous une photo du lit et du bouton. Si l’insecte est de retour dans une pièce traitée, la garantie d’un an s’applique et nous revenons. Si c’est autre chose, vous aurez au moins une réponse.' },
    { q: 'Intervenez-vous à la limite des départements voisins ?', a: 'Oui, dans les huit départements d’Île-de-France. Une famille installée de part et d’autre d’une limite, à Argenteuil et en Seine-Saint-Denis par exemple, peut faire contrôler les deux logements avec le même technicien.' },
  ],
  sources: [INSEE, ANSES_AVIS, STOP_PUNAISES, LOI_89, EPA, KENTUCKY],
  blocs: {
    essentiel: {
      titre: 'Punaises de lit dans le Val-d’Oise : la fiche à lire en premier',
      points: [
        '**Combien ?** Dès 290 € TTC pour un studio ou un T1 ; devis gratuit au-delà.',
        '**Quand ?** Tous les jours, week-end et soirée compris, sans majoration.',
        '**Comment ?** Par le froid, la chaleur ou un produit professionnel, selon l’inspection.',
        '**En combien de fois ?** Deux passages compris, espacés de 10 à 15 jours.',
        '**Et après ?** Une attestation remise et une garantie d’un an.',
        '**Où ?** Dans tout le 95, avec une page pour trente villes et [tous nos services dans le département](/zones/val-d-oise).',
      ],
    },
    barometre: 'Ce que coûte une infestation, combien de foyers sont touchés, quels produits ne sont plus autorisés : notre [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026#punaises-ampleur) rassemble les données publiques, source par source.',
    interventionNote: 'Un geste vaut un long discours : regardez [nos chantiers filmés](/nos-interventions), dont un traitement au froid d’une tête de lit, joint après joint ([le récit](/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16)).',
    methodes: {
      titre: 'Quelle méthode contre les punaises de lit dans un appartement ou un pavillon du Val-d’Oise ?',
      intro: 'Nous partons du lieu, pas du produit. Un sixième étage à Sarcelles et une longère du Vexin reçoivent le même soin, rarement le même traitement.',
      items: [
        { t: 'Le froid, pour tout ce qui est tissu', x: 'Matelas, sommiers, fauteuils, rideaux, peluches : la neige carbonique les atteint à environ −78 °C, puis s’évapore. Les pièces se réutilisent vite, un avantage dans un hôtel ou un logement familial.' },
        { t: 'La chaleur, pour le bois et les angles', x: 'La vapeur sèche entre dans une rainure de parquet, un assemblage de lit, le dessous d’une marche. Elle vient à bout des œufs collés dans les fentes, à condition de ne pas se presser.' },
        { t: 'Le produit, quand la colonie est installée', x: 'Dans un immeuble touché sur plusieurs étages, un insecticide professionnel posé en barrière dans les fissures freine la circulation. Il s’emploie avec mesure, par un technicien certifié, et vous connaissez la durée d’absence.' },
        { t: 'L’association, quand rien n’est simple', x: 'Trois générations sous le même toit, une chambre encombrée, un voisin atteint : nous combinons les techniques et fixons l’ordre des pièces. L’objectif est de ne laisser aucun refuge.' },
      ],
      note: 'Bébé, traitement médical, asthme, animaux : une ligne dans votre message suffit pour que nous écartions l’insecticide du protocole.',
    },
    pourquoi: {
      titre: 'Notre entreprise face aux punaises de lit dans le Val-d’Oise : ce que nous mettons par écrit',
      items: [
        { t: 'Le prix, avant de partir', x: 'Vous recevez le montant avant que le camion ne quitte Saint-Maurice. Il comprend le trajet et la visite de retour.' },
        { t: 'Les pièces concernées', x: 'Le devis nomme chaque chambre. Si l’inspection révèle moins de dégâts que prévu, nous vous le disons avant de commencer.' },
        { t: 'Le nom des techniques', x: 'Froid, vapeur, insecticide : ce qui sera employé figure noir sur blanc, avec les précautions à prendre pour les occupants.' },
        { t: 'La durée de garantie', x: 'Un an sur les pièces traitées, avec une attestation que vous pouvez transmettre au bailleur, au syndic ou à un voyageur.' },
      ],
    },
    attente: {
      titre: 'Punaises de lit dans le Val-d’Oise : que faire ce soir, avant l’arrivée du technicien ?',
      faire: [
        'Dormez dans votre lit, et demandez à chacun d’en faire autant.',
        'Changez les draps, puis lancez une machine à **60 °C** sans traverser l’appartement avec le tas de linge dans les bras.',
        'Placez les vêtements propres dans des sacs que vous fermez.',
        'Prévenez le gardien, le syndic ou le propriétaire avec une photo.',
        'Notez les voisins qui se plaignent, sans afficher leur nom.',
      ],
      eviter: [
        'Descendre un matelas aux encombrants sans l’avoir emballé.',
        'Envoyer les enfants dormir chez les cousins avec leur couette.',
        'Vaporiser de l’alcool, de la javel ou un aérosol au hasard.',
        'Repeindre ou poser du papier peint pour cacher les taches.',
        'Racheter un lit neuf avant la fin du traitement.',
      ],
      note: 'Un doute sur la préparation ? La [liste avant intervention](/blog/preparer-logement-traitement-punaises-de-lit) tient en une page, et nous restons joignables si un point ne correspond pas à votre logement.',
    },
    tarifsIntro: 'Bezons, Sarcelles ou Osny : un studio coûte la même chose, avec ses deux visites. Les autres logements reçoivent un devis écrit, sans frais et sans engagement.',
    garantie: {
      titre: 'Garantie d’un an contre les punaises de lit dans le Val-d’Oise : dans quels cas joue-t-elle ?',
      paras: [
        'Elle joue lorsqu’une pièce traitée montre de nouveaux signes durant les douze mois qui suivent le second passage. Vous nous envoyez une photo, nous revenons, nous recherchons le foyer et nous le traitons. Vous ne réglez rien de plus pour ce retour.',
        'Dans un immeuble, il arrive que l’insecte revienne de chez un voisin resté sans traitement. Nous vous aidons alors à le démontrer, avec un relevé précis des points d’entrée, pour que le bailleur ou le syndic agisse à la bonne adresse. C’est aussi pour cela que nous insistons, dès le départ, sur les logements mitoyens.',
      ],
    },
    pros: {
      titre: 'Hôteliers, bailleurs, résidences étudiantes : le traitement des punaises de lit pour les pros du Val-d’Oise',
      items: [
        { t: 'Hôtels d’aéroport et d’affaires', x: 'Une chambre immobilisée le moins longtemps possible, les voisines contrôlées, une attestation pour le dossier client. Nos horaires suivent vos départs, pas l’inverse.' },
        { t: 'Bailleurs sociaux', x: 'Plan par cage d’escalier, affiches neutres dans le hall, relances des portes fermées, bilan après chaque série : le gardien sait à tout moment ce qui est fait et ce qui reste à faire.' },
        { t: 'Résidences étudiantes', x: 'Contrôle des studios pendant les congés d’été, intervention pendant les heures de cours, consignes d’une page pour les nouveaux arrivants.' },
        { t: 'Foyers et structures d’accueil', x: 'Chambres traitées par petits groupes pour ne jamais vider un étage, méthodes sans biocide en premier choix, vestiaires et bagagerie inclus. Voir aussi [nos services aux professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Prévenir les punaises de lit dans le Val-d’Oise : six réflexes pour toute la famille',
      liste: [
        '**Un coin bagages** près de la porte, avec un crochet et un sac à linge.',
        '**Un drap uni et clair** : une tache s’y voit en une seconde.',
        '**Un matelas d’appoint identifié** : on sait qui l’a prêté, qui l’a utilisé et quand il a été contrôlé.',
        '**Un regard avant la signature** : plinthes, prises et sommier dès l’état des lieux.',
        '**Pas de fauteuil récupéré** dans le local des encombrants, même en parfait état.',
        '**Une alerte rapide** au bailleur : personne ne vous reprochera un signalement de trop.',
      ],
    },
    urgence: {
      titre: 'Urgence punaises de lit dans le Val-d’Oise : qui appeler, et que dire ?',
      paras: [
        'Le **07 68 07 72 19** répond tous les jours ; WhatsApp convient mieux si vous avez une photo. Donnez trois informations : la ville, le nombre de couchages, la date des premières piqûres. Si vous êtes locataire, dites aussi qui gère le logement : nous pourrons préparer le devis au bon nom.',
        'Une naissance, une hospitalisation à domicile, une chambre d’hôtel réservée pour le soir, un état des lieux dans trois jours : parlez-en dès la première phrase. Ces cas passent devant les autres. Et si votre photo montre un [acarien ou une autre cause de boutons](/blog/acariens-ou-punaises-de-lit), nous vous le disons franchement.',
      ],
    },
    mairieNote: '**Aide et informations dans le Val-d’Oise.** Le portail public stop-punaises.gouv.fr explique les démarches, et son numéro figure dans nos sources. Pour un logement social, passez par l’agence de votre bailleur. Avant de sortir un meuble atteint, demandez à votre mairie la marche à suivre et enveloppez-le entièrement.',
  },
}

export default fiche
