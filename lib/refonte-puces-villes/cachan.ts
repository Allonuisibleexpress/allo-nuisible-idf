// Puces à Cachan : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/cachan.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94016', 'Cachan')
const WIKI = wiki('Cachan', 'vallée de la Bièvre, quartiers, logement, parcs et jardins, géothermie, églises, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Studio d’étudiant près de la gare Arcueil-Cachan, appartement d’un immeuble social en fond de vallée, maison du Coteau avec vue sur les aqueducs, logement de la Cité-Jardins entouré de pelouses : à Cachan, la puce s’installe dans le plancher bien plus que sur le chat. Nous commençons par élucider son arrivée, puis nous traitons chaque pièce concernée.',
  societe: {
    titre: 'Société de désinsectisation à Cachan (94230) : sur les deux rives d’une Bièvre enterrée, la puce loge dans le parquet',
    paras: [
      'On pense « chat », on achète une pipette, et l’on s’étonne de continuer à se gratter. Explication : chez vous, la colonie se divise très inégalement. Sur cent puces, cinq environ (**5 %**) se promènent sur l’animal ; quatre-vingt-quinze (**95 %**), encore œufs, larves ou cocons, peuplent la maison. Fentes de parquet, moquette, fauteuil, couverture du chien : c’est ce stock que notre **société de désinsectisation** vient vider à Cachan.',
      'Avec **31 103 habitants** pour **2,79 km²** (Insee), la commune remplit, d’après Wikipédia, le creux de la vallée de la **Bièvre** et en escalade les deux pentes, coincée entre deux plateaux (Châtillon côté couchant, Longboyau côté levant). On y découpe sept quartiers, des Lumières à la Grange Ory en passant par la Plaine-la Prairie. Côté habitat, l’immeuble l’emporte nettement : **75 %** des résidences principales sont collectives, et le pavillon ne pèse que **23 %**.',
      'Nos techniciens **Certibiocide** quittent **Saint-Maurice** pour Cachan tous les jours de l’année, en soirée et le week-end aussi. Si des rongeurs ont apporté les puces, nous ajoutons au traitement une intervention contre les [souris à Cachan](/souris/cachan) ou une [dératisation à Cachan](/deratisation/cachan) ; des piqûres qui feraient plutôt penser aux [punaises de lit à Cachan](/punaises-de-lit/cachan) appellent une autre intervention, également à notre portée.',
    ],
  },
  chiffres: [
    { valeur: '11 159 hab/km²', texte: 'à Cachan, 31 103 personnes tenant sur 2,79 km² : des immeubles serrés, des paliers communs, et des chats d’intérieur qui ne connaissent que la moquette.', source: GEO },
    { valeur: '53 %', texte: 'des habitants sont locataires (Wikipédia) : à chaque changement d’occupant, un appartement peut transmettre au suivant les cocons laissés par l’animal du précédent.', source: WIKI },
    { valeur: '15 à 27 %', texte: 'des larves seulement quittent une moquette à l’aspiration, quand environ 90 % des œufs y passent : l’aspirateur seul laisse la relève en place.', source: WIKI_FELIS },
    { valeur: '9 sur 10', texte: 'au moins : c’est la proportion de puces du chat parmi celles que l’on retire d’un chien ou d’un chat (plus de 90 %). Que vous ayez un labrador ou un siamois, l’adversaire est le même.', source: WIKI_CATFLEA },
  ],
  quartiers: {
    titre: 'Puces à Cachan : fond de vallée, Coteau, Cité-Jardins, centre et quartiers d’immeubles',
    intro: 'La Bièvre a façonné la ville : immeubles en bas, sur son ancien lit enterré ; maisons et vignes sur les pentes ; cité-jardin vers Bourg-la-Reine. Chacun de ces paysages cache les larves à sa manière. Voici, secteur par secteur, ce que nous inspectons avant de chiffrer.',
    zones: [
      {
        nom: 'Le fond de vallée et les aqueducs, sur la Bièvre disparue',
        texte: 'Wikipédia retrace l’effacement de la rivière : couverte dès 1910 depuis la limite de L’Haÿ-les-Roses jusqu’au moulin de Cachan, puis scindée en deux bras, l’un mis sous terre en 1900 entre la rue Guichard et Arcueil, l’autre couvert en 1952 puis ressuscité en partie, en 2006, sous forme d’une promenade paysagère, les **Rives de Bièvre**. Les deux bras se rejoignaient sous l’aqueduc, à l’entrée d’Arcueil. En 1900, **130 blanchisseries** travaillaient encore au bord de l’eau. Aujourd’hui, des ensembles d’immeubles occupent l’ancien lit : caves, parkings, locaux communs. Une souris ou un chat errant y trouve refuge, et le NPIC compte ces animaux parmi les porteurs de puces ; d’où des rez-de-chaussée piqués sans animal à demeure.',
        photo: photoVille('cachan', 'aqueduc-arches.jpg', 'Arches de pierre des aqueducs de Cachan photographiées depuis le pied des piles', 'Les **arches des aqueducs**, au fond de la vallée : en contrebas, les sous-sols d’immeubles abritent parfois les souris qui amènent des puces aux logements du bas.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cachan_(94)_Aqueduc_410.jpg'),
      },
      {
        nom: 'Le Coteau, ses vignes et son jardin panoramique',
        texte: 'En hauteur, le quartier du **Coteau** accueille le **jardin panoramique**, d’où la vue embrasse, selon Wikipédia, toute la commune, les ponts-aqueducs de Médicis et de la Vanne, et Paris jusqu’à la tour Eiffel. Un vignoble a repris racine rue de la Citadelle, et les vendanges figurent au calendrier des fêtes locales. Côté logements, ce versant compte des maisons avec jardin. Talus enherbés, massifs touffus, appentis, terrasse sur pente : l’ombre humide convient aux jeunes puces, que la lumière directe dessèche (NPIC). Le chat du voisinage qui choisit votre abri pour dormir y laisse ses œufs ; votre chien se charge du transport jusqu’au salon. Le traitement vise alors l’intérieur ; au jardin, on éclaircit.',
        photo: photoVille('cachan', 'montee-aux-vignes.jpg', 'Escalier et talus fleuri derrière un garde-corps en acier rouillé à la Montée aux Vignes à Cachan', 'La **Montée aux Vignes**, escalier et talus fleuri : sous une végétation dense et humide, les larves de puces résistent mieux qu’au soleil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mont%C3%A9e_Vignes_-_Cachan_(FR94)_-_2022-05-19_-_1.jpg'),
      },
      {
        nom: 'La Cité-Jardins, du côté de Bourg-la-Reine',
        texte: 'Sortie de terre au début des années 1920 en direction de Bourg-la-Reine, la **Cité-Jardin** restait si coupée de la jeune paroisse que l’on décida, raconte Wikipédia, de lui donner sa propre chapelle : bénie en 1936, dédiée à **saint Jean**, elle devint église paroissiale en 1959. Le quartier aligne aujourd’hui ses immeubles autour de grandes pelouses plantées de pins et d’érables. Pour un chien qui y gambade, l’herbe rase et ensoleillée pose peu de problème ; les pieds de haies et les recoins ombragés sous les conifères en posent davantage. Dedans, quand un bail se termine et que le chat s’en va avec son maître, ses cocons peuvent rester collés au bas des murs.',
        photo: photoVille('cachan', 'cite-jardins-gros.jpg', 'Grande pelouse couverte de feuilles mortes, érable roux et pins devant les immeubles de la Cité-jardins à Cachan', 'La **grande pelouse de la Cité-Jardins**, feuilles mortes et pins : au soleil, les jeunes puces sèchent ; sous l’ombre des conifères, elles tiennent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Jardins_Quartier_Gros_-_Cachan_(FR94)_-_2026-10-24_-_3.jpg'),
      },
      {
        nom: 'Le Centre-ville, l’hôtel de ville et le parc Raspail',
        texte: 'Au cœur de la ville, l’**hôtel de ville** inauguré en 1935, avec son imposant beffroi, fait face à une maison des services publics. Dans son dos, le **parc Raspail**, que Wikipédia présente comme le plus vaste de Cachan : jadis attaché à un château modeste, il garde une orangerie reconvertie en salle d’expositions et un bosquet de bambous. Sur la commune, une centrale géothermique chauffe une partie notable des bâtiments de la commune. Logement chauffé par ce réseau ou par un autre, peu importe : des sols tièdes laissent la puce boucler son cycle en plein mois de janvier, et le traitement n’a aucune raison d’attendre le printemps.',
        photo: photoVille('cachan', 'parc-raspail-2.jpg', 'Les arbres du parc Raspail à Cachan en hiver', 'Le **parc Raspail** en hiver : dehors, le froid ralentit les puces ; dans un appartement chauffé du centre, leur cycle continue.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Raspail_-_Cachan_(FR94)_-_2025-01-18_-_3.jpg'),
      },
      {
        nom: 'Grange Ory, Saint-Jean, les Lumières et la Plaine : la ville des immeubles',
        texte: 'Ailleurs, l’habitat collectif domine. Wikipédia recense **onze bailleurs sociaux** sur la commune et un parc social où le trois-pièces représente **44 %** des logements. Le **marché de la Plaine** a vu sa dalle refaite en 2005, comme le parc de stationnement enterré dessous ; autour de la gare **Arcueil-Cachan** (RER B), l’écoquartier « Cachan Pluriels » sort de terre pendant que s’aménage la station de la ligne 15. Dans ces immeubles, deux scénarios reviennent : l’appartement transmis par un locataire propriétaire d’un chat, et le foyer sans animal mordu par les puces d’une souris de cave.',
        photo: photoVille('cachan', 'eglise-sainte-germaine.jpg', 'L’église Sainte-Germaine de Cachan', 'L’**église Sainte-Germaine**, première église de la ville, bâtie de 1929 à 1935 : alentour comme partout à Cachan, trois logements sur quatre sont en collectif.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Sainte_Germaine_-_Cachan_(FR94)_-_2022-05-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Cachan : les reconnaître du premier coup d’œil',
    intro: 'Un insecte qui file entre les doigts, une poussière qui bouge, des démangeaisons au réveil : ces photos aident à mettre un nom dessus. En cas d’hésitation, photographiez la chose et expédiez-la-nous sur WhatsApp : verdict gratuit.',
    items: [
      {
        nom: 'Puce adulte : brune, mince, championne du saut',
        texte: 'Trois millimètres au plus (**1 à 3 mm**), teinte chocolat, aucune aile, un profil si mince qu’il glisse entre les poils ; d’une détente, elle s’élève de **18 cm** et avance de **33 cm**. L’adulte ne représente qu’un vingtième (**5 %**) d’une colonie : en apercevoir signifie que le reste de la famille campe déjà dans vos sols.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte, celle que l’on retrouve aussi bien dans un studio voisin du RER B que dans une maison perchée sur le Coteau.' },
      },
      {
        nom: 'Larve : un fil blanc dans la moquette',
        texte: 'Pâle, effilée, sans une seule patte, elle boude le pelage et se terre sous le lit, dans la corbeille, entre deux lattes. Avec **35 %** des effectifs, c’est le deuxième stade le plus représenté. Neuf œufs sur dix finissent dans l’aspirateur ; côté larves, le score tombe à **15 à 27 %**. Les rescapées, c’est notre pulvérisation qui les atteint.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un appartement cachanais, elle reste dans les fibres du sol, loin du pelage.' },
      },
      {
        nom: 'Cocon : la capsule de l’attente',
        texte: 'Ultime étape avant l’âge adulte : le **cocon**, presque invisible dans les angles, sous les meubles bas, contre les plinthes, qui abrite un dixième (**10 %**) de la population. Si la pièce reste fraîche, l’insecte formé y demeure jusqu’à **douze mois** selon l’université de Californie. Les puces qui surgissent une quinzaine de jours après notre venue ne signent donc pas un échec : elles s’étaient enfermées plus tôt.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** alignés au pied d’une plinthe : dans un logement cachanais resté vide, ils attendent qu’on rentre.' },
      },
      {
        nom: 'Piqûres : un semis de boutons aux chevilles',
        texte: 'Démangeaisons, petits points rouges en bouquet, cantonnés aux chevilles et aux mollets : logique, puisque l’insecte décolle du plancher et plafonne vers 18 cm. Les piqûres de moustique ou de punaise de lit se distribuent autrement ([les différencier](/blog/piqures-punaise-puce-ou-moustique-difference)). Si cela s’infecte ou réagit fort, un médecin ou un pharmacien saura vous conseiller.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** serrées les unes contre les autres : à Cachan aussi, le bas des jambes est visé.' },
      },
    ],
  },
  local: {
    titre: 'Cachan au quotidien : locations, étudiants, encombrants, chauffage',
    paras: [
      'Ville de locataires (**53 %** des habitants, d’après Wikipédia), Cachan voit les baux se succéder, dans le parc social comme chez les propriétaires privés. La ville accueille aussi des établissements d’enseignement supérieur, dont l’ENS, et des étudiants dont le studio peut changer d’occupant d’une année sur l’autre. Or un chat qui quitte les lieux avec son maître peut laisser des cocons sous la plinthe ; et, d’après l’université du Kentucky, un appartement inoccupé peut garder ses adultes au cocon jusqu’à ce qu’on y pose ses cartons. Démangeaisons dans les jours suivant l’emménagement ? Faites des photos, écrivez au bailleur, et consultez [notre article sur le logement vide et le retour de congés](/blog/puces-retour-de-vacances-logement-vide).',
      'Deuxième piège, propre aux villes denses : le meuble récupéré. La municipalité assure elle-même, en régie, l’enlèvement des encombrants (Wikipédia) ; un fauteuil ou un matelas posé sur le trottoir en attendant le camion n’est pas une bonne affaire. S’il a servi de couchage à un animal infesté, il peut rapporter larves et cocons chez vous, et vous valoir un traitement du séjour. Notre article [puces sans animal à la maison](/blog/puces-maison-sans-animal) détaille cette piste et les autres.',
      'Troisième source, les sous-sols du fond de vallée. Caves, parkings et locaux communs servent parfois d’abri à des rongeurs ou à des chats sans maître, deux catégories d’animaux qui, pour le NPIC, peuvent introduire des puces. Résultat : des logements du bas piqués sans chien ni chat. Nous vérifions la présence de [souris à Cachan](/souris/cachan) avant tout traitement, puis nous travaillons avec le bailleur ou le syndic sur les parties communes.',
      'Enfin, le chauffage. Une partie notable des bâtiments cachanais est raccordée au réseau de chaleur géothermique, dont la capacité a encore été augmentée en 2018 grâce à un forage sub-horizontal (Wikipédia). Réseau ou chaudière, le résultat est identique : sur un sol tiède, l’œuf devient adulte en **12 à 174 jours**, au gré de la température et de l’humidité. L’hiver ne fera donc pas le ménage à votre place : une infestation repérée en décembre se traite en décembre.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Cachan (94230) : la méthode, étape par étape',
    etapes: [
      { t: 'L’interrogatoire, avant tout chiffrage', x: 'Votre logement abrite-t-il un animal ? Depuis quand y vivez-vous ? Rentrez-vous de voyage ? Avez-vous ramené un meuble du trottoir, entendu gratter dans les gaines ? Chaque réponse oriente notre plan. Votre photo de l’insecte ou des boutons nous permet d’écarter les confusions et d’annoncer un montant : **120 € TTC** au départ pour un appartement, devis pour une maison ou un commerce ([barème puces](/tarifs/puces)).' },
      { t: 'La fouille méthodique', x: 'Point de départ : l’endroit où dort l’animal. De là, notre technicien suit ses allées et venues, du sofa aux chambres, des tapis aux joints du parquet et aux plinthes. En résidence, il descend voir les caves à la recherche de crottes de rongeurs ; dans une maison du Coteau, il passe par le sous-sol, l’abri de jardin et les combles accessibles. Sans animal dans le foyer, c’est cette fouille qui désigne l’origine.' },
      { t: 'La pulvérisation et la vapeur', x: 'Planchers, pourtours des pièces et tissus d’ameublement reçoivent un **insecticide réservé aux professionnels, renforcé d’un régulateur de croissance** qui condamne œufs et larves à ne jamais devenir adultes. Le générateur de **vapeur sèche** s’occupe ensuite des fauteuils, des coussins et du panier. L’animal est confié à votre vétérinaire : notre venue suit son rendez-vous pour que l’animal et le logement soient assainis ensemble.' },
      { t: 'La quinzaine qui suit', x: 'Une quinzaine durant, les cocons restants libèrent leurs occupants. L’aspirateur tourne quotidiennement (tous les deux jours, à défaut), son sac file au local poubelles, et la serpillière reste au placard. Puces toujours visibles **un mois plus tard** (4 semaines) ? Un deuxième traitement peut se justifier ; nous repassons **si besoin**, sous **garantie 1 an**. Votre bailleur ou votre syndic reçoit notre attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Cachan (94230) : cinq situations que la ville connaît',
    cas: [
      { t: 'Le studio d’étudiant près du RER B', x: 'Une étudiante emménage en septembre, sans animal ; dès la troisième nuit, ses chevilles sont couvertes de boutons. Le locataire de l’an passé avait un chat. Après le traitement du studio, nous rédigeons une attestation, et elle écrit au propriétaire, à qui revient en principe la facture.' },
      { t: 'Le rez-de-chaussée du fond de vallée', x: 'Pas d’animal, mais des piqûres chaque soir dans ce logement bas. Des crottes de souris près du local des compteurs orientent vers les caves. Le logement est traité ; quant au bailleur, nous l’invitons à commander une [dératisation à Cachan](/deratisation/cachan) des sous-sols, sans laquelle la source resterait intacte.' },
      { t: 'La maison du Coteau et son chien', x: 'Collier antiparasitaire au cou, le chien rentre du jardin en se grattant. Au pied du talus, sous les lames de la terrasse, un chat du voisinage a installé son coin sieste. Nous traitons la maison et indiquons quels recoins éclaircir pour que le soleil y pénètre.' },
      { t: 'Le fauteuil récupéré sur le trottoir', x: 'Un beau fauteuil attendait le passage des encombrants ; une semaine après l’avoir monté chez soi, la famille se gratte. Le siège avait servi de couchage à un animal. Le traitement couvre le séjour, le fauteuil passe à la vapeur, et nous conseillons de s’en séparer s’il reste infesté.' },
      { t: 'L’appartement de la Cité-Jardins après les vacances', x: 'Retour de trois semaines au bord de la mer, chat récupéré chez des amis, et voilà les mollets attaqués au premier dîner. Les adultes formés attendaient, enfermés. Nous traitons l’ensemble des pièces que le chat occupait avant le départ, pas uniquement la chambre des piqûres.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Cachan : bailleur social, propriétaire privé, locataire, syndic, qui paie quoi ?',
    paras: [
      'Onze bailleurs sociaux, des propriétaires privés, et une seule règle. La loi du 6 juillet 1989 (article 6) exige la remise d’un bien **exempt de toute infestation d’espèces nuisibles et parasites** ; de son côté, service-public.fr compte l’absence d’animaux nuisibles parmi les critères de décence. Locataire sans chien ni chat, piqué dès la remise des clés ? La note incombe en principe au **propriétaire**, à qui vous adresserez un courrier, clichés et date d’entrée joints.',
      'Votre compagnon à quatre pattes a rapporté les puces après la signature ? Dans ce cas, vous réglez d’ordinaire vous-même. Cause collective (souris logées en cave, chat sans maître installé dans un local technique) : le **bailleur** ou le **syndic** fait désinsectiser les communs, et cette ligne rejoint les **charges récupérables** facturées aux occupants.',
      'Résidence de la vallée ou immeuble du centre : regroupez les signalements de tous les foyers piqués, le gestionnaire remontera plus vite à l’origine. Sur notre attestation figurent les pièces traitées et la cause supposée ; les subtilités juridiques sont détaillées dans [location, copropriété : qui règle la facture des nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour se débarrasser des puces dans un appartement cachanais ?', a: 'Le tarif plancher s’établit à **120 € TTC** pour un appartement ; l’estimation, gratuite, arrive avant le rendez-vous. Maison et jardin, infestation installée depuis des mois, local d’activité : on étudie au cas par cas ([le barème](/tarifs/puces)).' },
    { q: 'Dimanche soir, puces partout : une urgence à Cachan peut-elle être prise en charge ?', a: 'Oui. Notre équipe basée à Saint-Maurice travaille sept jours sur sept, en soirée comprise. Bébé piqué, état des lieux imminent : mentionnez-le au premier appel pour obtenir le créneau le plus adapté.' },
    { q: 'Étudiant, je loue depuis septembre un studio à deux pas du RER B et je me réveille piqué : que faire ?', a: 'Sans animal chez vous, l’hypothèse du locataire précédent tient la corde : un logement inoccupé peut retenir ses puces au cocon jusqu’à votre arrivée (université du Kentucky). Gardez les preuves (photos, date de remise des clés) et prévenez le bailleur par écrit.' },
    { q: 'Mon appartement est au rez-de-chaussée, en fond de vallée, et je n’ai pas d’animal : d’où viennent ces puces ?', a: 'Cherchez du côté du sous-sol : rongeurs et chats sans maître, cités par le NPIC, y abandonnent des puces qui montent vers les logements bas. Signalez-le au bailleur ou au syndic ; si des rongeurs sont confirmés, une intervention contre les [souris à Cachan](/souris/cachan) s’impose.' },
    { q: 'J’ai une maison avec jardin sur le Coteau : les talus et les vignes attirent-ils les puces ?', a: 'Les jeunes puces s’accommodent de l’ombre humide et souffrent au soleil, qui les dessèche (NPIC). Les talus touffus et les dessous de terrasse peuvent donc servir de relais, surtout si un chat du voisinage y dort. Éclaircissez ces recoins et faites protéger votre animal ; dans la maison, un traitement des sols règle le reste.' },
    { q: 'Les grandes pelouses de la Cité-Jardins sont-elles un nid à puces pour mon chien ?', a: 'Non, pas l’herbe rase au soleil. Méfiez-vous plutôt des pieds de haies, du tapis d’aiguilles sous les pins et des rencontres canines. Antiparasitaire validé par le vétérinaire et coup de peigne au retour : l’essentiel est fait.' },
    { q: 'Le parc Raspail ou la promenade des Rives de Bièvre présentent-ils un danger pour mon chien ?', a: 'Pas en soi : une pelouse au soleil convient mal aux puces. Les zones ombragées et humides, et la rencontre avec d’autres animaux, sont les vrais facteurs. Gardez son antiparasitaire à jour.' },
    { q: 'J’ai récupéré un canapé déposé pour les encombrants : peut-il contenir des puces ?', a: 'Oui, s’il a servi de couchage à un animal infesté : larves et cocons se logent dans les coutures et les coussins. Avant de le rentrer, inspectez-le ; si vous êtes piqué dans les jours qui suivent, envoyez-nous une photo avant d’envisager un traitement.' },
    { q: 'Raccordé à la géothermie, mon immeuble reste chaud : l’hiver va-t-il chasser les puces ?', a: 'Hélas non. Géothermie, gaz ou électricité, un plancher tiède suffit à faire tourner le cycle, long de 12 à 174 jours selon chaleur et humidité. Notre protocole ne change pas avec les saisons.' },
    { q: 'Je loue un appartement dans une résidence sociale de la Grange Ory : qui doit payer le traitement ?', a: 'Puces présentes dès l’entrée, aucun animal chez vous : en principe l’organisme bailleur, tenu de livrer un logement sain. Source située dans les communs : à lui également d’intervenir. Un courrier daté, photos jointes, lance la démarche.' },
    { q: 'Chien et appartement : faut-il tout faire la même semaine ?', a: 'Le même jour, idéalement, ou à quarante-huit heures près. Soigner l’un sans l’autre revient à remplir une baignoire bonde ouverte : le chien reprend les puces du sol, ou le sol récupère celles du chien. Le vétérinaire décide du produit pour l’animal.' },
    { q: 'Avec un nourrisson, combien d’heures rester dehors ?', a: 'Le temps du séchage, que le technicien estime selon le produit employé. Pendant ce temps, l’animal vous accompagne, l’aquarium dort sous une serviette pompe débranchée, et le bébé ne retrouve son tapis d’éveil que sur un sol sec.' },
    { q: 'Sept jours après, j’écrase encore des puces : faut-il s’alarmer ?', a: 'Aucunement. Les sorties de cocons s’étalent sur une quinzaine environ (université de Californie). Persévérez avec l’aspirateur ; passé un mois, contactez-nous, une nouvelle visite est prévue par la garantie si besoin.' },
    { q: 'La bombe fumigène du rayon droguerie, ça marche ?', a: 'Pas contre les puces, estime l’université du Kentucky, qui ne la recommande pas. Le brouillard flotte au-dessus des fibres et des rainures où se cachent larves et cocons ; seule une application au contact les touche.' },
    { q: 'Les puces transmettent-elles des maladies à mon chat ou à mon enfant ?', a: 'Le ténia **Dipylidium caninum** passe à l’animal qui avale une puce ; un enfant peut l’attraper de la même manière, plus rarement. Pour le chat, le vétérinaire ; pour l’enfant, un médecin ou un pharmacien. Sans puces dans la maison, la chaîne est rompue.' },
    { q: 'Comment savoir si ce sont des piqûres de puces ou de punaises de lit ?', a: 'Indice principal : la hauteur. Les puces piquent jambes et chevilles depuis le plancher ; les punaises de lit, elles, dessinent une autre carte sur la peau. Comparez avec [puce, punaise ou moustique : les différences](/blog/piqures-punaise-puce-ou-moustique-difference) et envoyez-nous une photo pour confirmation.' },
    { q: 'Chat d’appartement, jamais dehors, couvert de puces malgré tout : comment ?', a: 'Trois portes d’entrée possibles : une souris remontée des caves, un meuble de seconde main, l’animal d’un ancien occupant. Le vétérinaire traite le chat ; votre **exterminateur** inspecte son couchage, son griffoir et les sols ([le cycle de vie de la puce](/blog/cycle-de-vie-puce)).' },
    { q: 'Que faire en attendant le traitement ?', a: 'Un tour complet d’aspirateur, sac évacué, linge de lit et panier en machine chaude (60 °C), consultation vétérinaire réservée. Pas de bombe insecticide, et le panier reste à sa place ([les puces, tout savoir](/blog/puces-tout-savoir)).' },
    { q: 'Intervenez-vous dans les villes qui entourent Cachan ?', a: 'Oui : côté amont de la Bièvre, [L’Haÿ-les-Roses](/puces/l-hay-les-roses) ; à [Arcueil](/puces/arcueil), où les deux bras de la rivière se rejoignaient sous l’aqueduc ; à [Villejuif](/puces/villejuif), commune limitrophe ; à Bagneux, limitrophe elle aussi, et à Bourg-la-Reine, proche de la Cité-Jardins, toutes deux couvertes par notre page [Hauts-de-Seine](/puces/hauts-de-seine) ; et dans tout le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Quels éléments fournir pour un chiffrage ?', a: 'L’insecte s’il a été attrapé, sinon vos piqûres, le panier, le type de plancher ; puis quartier, superficie, animal éventuel. Envoi par WhatsApp ou appel au **07 68 07 72 19**, sans frais.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Cachan (94230) : sept choses à savoir',
      points: [
        '**Coût** : 120 € TTC en entrée de gamme pour un appartement ; maison ou commerce estimés gratuitement ([les tarifs](/tarifs/puces)).',
        '**Le logement, pas seulement l’animal** : 95 % des puces vivent au sol.',
        '**L’origine d’abord** : ancien locataire, souris des caves, meuble récupéré, retour de vacances, chat du voisinage.',
        '**Produit à régulateur de croissance** projeté sur planchers et tissus, assises reprises à la vapeur.',
        '**Côté animal**, c’est le vétérinaire qui intervient, la même semaine que nous.',
        '**Deux semaines d’aspirateur** ; garantie d’un an, retour si besoin.',
        '**Urgence** : 7j/7, soirs et week-ends ; véhicule banalisé sur demande.',
      ],
    },
    barometre: 'Hauteur du bond, nombre d’œufs, patience au cocon, poids de chaque stade : nous n’avançons aucun chiffre sans sa référence, regroupée au pied de la page. Pour poursuivre la lecture : [notre service anti-puces francilien](/services/puces) et [les puces, tout savoir](/blog/puces-tout-savoir).',
    interventionNote: 'De l’œuf au cocon, chaque geste a sa cible : tout est expliqué dans [le cycle de vie de la puce](/blog/cycle-de-vie-puce). L’insecte vous laisse perplexe ? Testez [l’outil pour identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Cachan : nos outils, un par un',
      intro: 'L’œuf tombe, la larve s’enfonce, le cocon se cache, l’adulte saute : pour atteindre ces quatre stades, il faut plusieurs armes.',
      items: [
        { t: 'Le pulvérisateur du technicien', x: 'Chargé d’un insecticide doublé d’un régulateur de croissance, il passe sur les planchers, les plinthes et les tissus sous la main d’un technicien Certibiocide. Les adultes meurent, les jeunes stades restent bloqués : sans lui, pas de traitement digne de ce nom.' },
        { t: 'Le jet de vapeur', x: 'Brûlant, presque sec, il assainit, sans produit ajouté, le canapé, les coussins et la couverture du chien.' },
        { t: 'L’aspirateur familial', x: 'Redoutable sur les œufs (neuf sur dix aspirés), médiocre sur les larves (15 à 27 %) : on s’en sert avant et après notre visite, en complément.' },
        { t: 'Le lavage à 60 °C', x: 'Cachan comptait 130 blanchisseries en 1900 ; aujourd’hui, la machine à 60 °C suffit pour les draps, plaids, housses et la couverture de l’animal, lavés avant notre arrivée.' },
        { t: 'Les fumigènes, non merci', x: 'L’université du Kentucky ne les conseille pas contre les puces ; notre buse vise une à une rainures, plinthes et fibres.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir notre société de désinsectisation à Cachan contre les puces : six raisons',
      items: [
        { t: 'Le montant fixé d’avance', x: 'Appartement : 120 € TTC minimum. Autres cas : estimation gratuite sur photo, arrêtée avant que nous sonnions.' },
        { t: 'La cause démasquée', x: 'Locataire précédent, souris de cave, fauteuil des encombrants : tant qu’elle n’est pas réglée, la source réalimente le logement. Nous la débusquons systématiquement.' },
        { t: 'Rien de laissé de côté', x: 'Chaque pièce parcourue par l’animal, ses coins de sieste, les tissus, plus la cave s’il a l’habitude d’y descendre.' },
        { t: 'Une équipe certifiée', x: 'Titulaires du Certibiocide, nos techniciens vous laissent une fiche de précautions pour la famille et les animaux.' },
        { t: 'Pas de logo dans la rue', x: 'Sur demande, nous venons en voiture banalisée, que vous habitiez une résidence de la Plaine ou une maison du Coteau.' },
        { t: 'Un dossier complet', x: 'Garantie annuelle, retour si nécessaire, attestation destinée au bailleur, au syndic ou à l’agence.' },
      ],
    },
    attente: {
      titre: 'Avant notre traitement anti-puces à Cachan : préparer le logement',
      faire: [
        'Aspirer chaque pièce, **plinthes** et dessous des lits compris, et descendre le sac au local poubelles.',
        'Lancer une machine à **60 °C** : draps, plaids, housses, couverture du chat.',
        'Bloquer une consultation **vétérinaire** dans la même semaine que notre visite.',
        'Débarrasser le **sol** des jouets, cartons et vêtements.',
        'Prendre en photo une **puce**, une **piqûre** ou la corbeille.',
      ],
      eviter: [
        'Les **bombes** et diffuseurs insecticides.',
        'Un coup de **serpillière** trempée juste avant.',
        'Le déménagement de la **corbeille** vers une pièce épargnée.',
        'L’oubli de l’**antiparasitaire** de l’animal.',
        'L’exil des coussins douteux au **box** du sous-sol : leurs cocons y attendraient votre retour.',
      ],
      note: 'Des boutons dans un foyer sans animal ? Un cliché d’abord : inutile de traiter avant d’avoir la certitude qu’il s’agit de puces.',
    },
    tarifsIntro: 'Quatre variables pèsent sur le coût d’un traitement anti-puces à Cachan : la superficie, le nombre de pièces où séjourne l’animal, la nature des sols et, pour une maison, la cave ou le sous-sol. Vous connaissez le chiffre avant notre venue, par téléphone ou sur photos.',
    garantie: {
      titre: 'Encore des puces après le traitement à Cachan : ce que couvre la garantie',
      paras: [
        'Quelques sauteuses dans la semaine ? Prévu au programme : les cocons se vident sur une quinzaine, et l’université du Kentucky admet que des retardataires traînent parfois plusieurs semaines. Gardez le rythme de l’aspirateur.',
        'Si un mois (**4 semaines**) s’écoule sans amélioration, un second traitement peut se justifier. Notre garantie court **douze mois** : nous revenons si besoin, en identifiant d’abord le maillon faible (antiparasitaire oublié, souris en cave, chat errant, chambre négligée).',
      ],
    },
    pros: {
      titre: 'Organismes HLM, copropriétés, professionnels de Cachan : des puces dans plusieurs logements à la fois',
      intro: 'Quand la source se cache dans un local commun, l’escalier entier peut se gratter. Rapport et attestation remis à l’issue de chaque passage.',
      items: [
        { t: 'Organismes HLM', x: 'Visite des caves, parkings et locaux techniques, désinsectisation des communs et des appartements signalés, dératisation au besoin.' },
        { t: 'Copropriétés', x: 'Intervention dans les espaces partagés et les lots concernés ; rapport utilisable en assemblée générale.' },
        { t: 'Résidences étudiantes et propriétaires de studios', x: 'Traitement d’un logement entre deux occupants, avec un justificatif pour le dossier.' },
        { t: 'Toiletteurs et pensions', x: 'Programme d’entretien des sols et des tissus, cadence définie ensemble, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Cachan : vivre sans puces une fois le traitement achevé',
      items: [
        { t: 'L’animal protégé', x: 'Un antiparasitaire renouvelé au rythme fixé par le vétérinaire.' },
        { t: 'Le rendez-vous du samedi', x: 'Aspirateur hebdomadaire sur planchers, plinthes et sofa : chaque séance emporte une partie des œufs.' },
        { t: 'Le panier', x: 'Couverture et coussin de l’animal lavés régulièrement à 60 °C.' },
        { t: 'Le trottoir', x: 'Ne rentrez pas un meuble déposé pour les encombrants sans l’avoir inspecté.' },
        { t: 'Les caves', x: 'Signalez au gestionnaire toute trace de souris : les rongeurs peuvent ramener des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Cachan (94230) : une société de désinsectisation joignable 7j/7',
      paras: [
        'Nouveau-né couvert de boutons, emménagement suspendu, grand-mère qui ne trouve plus le sommeil : nous rangeons ces cas parmi les **urgences**, servies en tête de liste, en soirée comme le dimanche.',
        'Envoyez une image par WhatsApp ou téléphonez au **07 68 07 72 19** : tarif et heure vous sont communiqués dans la foulée. Parti de Saint-Maurice, l’**exterminateur de puces** débarque avec pulvérisateur et générateur de vapeur, et boucle l’appartement en un seul rendez-vous.',
      ],
    },
    mairieNote: 'Rongeurs ou chats errants dans les communs, et puces à la clé : le premier courrier part chez le **bailleur** ou le **syndic**. Faute de réponse, et si l’hygiène de l’immeuble se dégrade, la mairie de Cachan peut être saisie.',
  },
}

export default fiche
