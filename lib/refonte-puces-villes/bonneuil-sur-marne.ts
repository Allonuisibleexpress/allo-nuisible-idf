// Puces à Bonneuil-sur-Marne : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : article Wikipédia de la commune (l’extrait du dossier ne traite que du port), maquettes/outils/derat-blocs/dossiers/bonneuil-sur-marne.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94011', 'Bonneuil-sur-Marne')
const WIKI = wiki('Bonneuil-sur-Marne', 'Marne et port, quartiers, cités Fabien et Saint-Exupéry, logement, transports, population, église, château du Rancy')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Tour de la cité Fabien, immeuble de la cité jaune, maison en moellons du bâti ancien, balade du chien le long du Morbras ou du bras du Chapitre : à Bonneuil-sur-Marne, chaque infestation de puces part d’un endroit précis. Nous le localisons en premier ; le traitement couvre ensuite chaque sol et chaque tissu que l’animal parcourt.',
  societe: {
    titre: 'Société de désinsectisation à Bonneuil-sur-Marne (94380) : les puces se combattent au sol, bien plus que sur le pelage',
    paras: [
      'Le chien se gratte, on le soigne, et quinze jours plus tard le manège reprend. Rien d’étonnant : son pelage ne porte qu’une puce sur vingt. Les dix-neuf autres, sous forme d’œuf, de larve ou de cocon, garnissent le lino, les tapis, la banquette et le fond du panier. C’est sur ce stock que notre **société de désinsectisation** concentre ses efforts à Bonneuil-sur-Marne, pendant que le vétérinaire s’occupe de l’animal.',
      'Bordée au nord par la **Marne** et par un port fluvial à deux darses, la commune compte **18 270 habitants** pour **5,49 km²** (Insee). Wikipédia y distingue cinq quartiers, le **Vieux-Bonneuil**, **République**, la **Place des Libertés**, la **cité Verdun** (ou Saint-Exupéry, surnommée « cité jaune ») et la **cité Fabien**, et un parc de logements formé à **79,5 %** d’appartements en 2018. Une ville d’immeubles, donc, où une source de puces nichée dans une cave ou un hall peut gagner toute une cage d’escalier.',
      'Nos techniciens **Certibiocide** rallient Bonneuil depuis **Saint-Maurice** du lundi au dimanche, fins de journée incluses. Si des rongeurs entretiennent le problème, la [dératisation à Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne) ou l’intervention contre les [souris à Bonneuil-sur-Marne](/souris/bonneuil-sur-marne) prolonge notre visite. Des boutons groupés sur le torse ou les bras au réveil ? Jetez un œil à la page [punaises de lit à Bonneuil-sur-Marne](/punaises-de-lit/bonneuil-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '3 328 hab/km²', texte: 'en moyenne sur les 5,49 km² de la commune, port compris : l’habitat se concentre en immeubles, où une seule source commune peut toucher plusieurs familles.', source: GEO },
    { valeur: '79,5 %', texte: 'd’appartements parmi les logements bonneuillois en 2018, d’après Wikipédia : caves, halls et locaux partagés pèsent ici autant que le logement lui-même.', source: WIKI },
    { valeur: '25 œufs', texte: 'chaque jour pour une femelle de puce du chat, et jusqu’à 2 000 sur sa vie entière : en quelques semaines, une poignée d’insectes suffit à peupler un salon.', source: WIKI_FELIS },
    { valeur: '2 semaines', texte: 'de sorties tardives : c’est le temps pendant lequel de nouvelles puces quittent encore leurs cocons après un traitement avec régulateur de croissance (université de Californie).', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Bonneuil-sur-Marne : des cités aux rives de la Marne, cinq secteurs passés au crible',
    intro: 'Grandes cités en pleine rénovation, maisons anciennes près de l’église, rives boisées de la **Marne**, domaine du **Rancy**, berges du **Morbras** : Bonneuil-sur-Marne juxtapose des contextes très contrastés. L’origine probable des puces, et donc notre façon de procéder, change de l’un à l’autre.',
    zones: [
      {
        nom: 'Cités Fabien et Saint-Exupéry : tours, caves et chantiers de rénovation',
        texte: 'Réunies dans un quartier prioritaire qui rassemblait près de **4 800 habitants** en 2020, soit un quart de la population, la **cité Fabien** et la **cité Saint-Exupéry** profitent du programme national de rénovation urbaine. À Fabien, le projet comprend la démolition de longues barres totalisant **268 logements sociaux** et de deux autres immeubles au nord de la rue Malez, remplacés par **667 logements neufs**. Pour les puces, ces périodes de transition pèsent : logements vidés puis réattribués, caves désertées, rongeurs dérangés qui cherchent un autre abri. Un appartement réoccupé peut ainsi receler les cocons d’un animal parti avec ses anciens maîtres.',
        photo: photoVille('bonneuil-sur-marne', 'cite-fabien-rue-jacques-brel.jpg', 'Tours d’habitation de la cité Fabien aperçues depuis la rue Jacques-Brel, Bonneuil-sur-Marne', 'Les **tours de la cité Fabien** : dans un logement réattribué, les cocons laissés par un ancien animal patientent jusqu’au nouveau locataire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Jacques_Brel_-_Bonneuil-sur-Marne_(FR94)_-_2022-04-15_-_1.jpg'),
      },
      {
        nom: 'L’église Saint-Martin et le bâti ancien',
        texte: 'Rue de l’Église, **Saint-Martin** remonte au **XIIIe siècle**, témoin d’une localité née dans le domaine des rois francs, qui y tinrent une assemblée dès **616** ; le palais mérovingien, lui, n’a laissé aucune trace. Le quartier du **Vieux-Bonneuil** garde ce passé dans son nom, et la commune conserve des maisons en moellons apparents, comme celle de la rue de l’Espérance. Si votre maison ancienne a gardé plancher de bois, escalier ou cave, larves et cocons s’y nichent dans les jointures ; le traitement anti-puces s’y attarde, sous-sol compris.',
        photo: photoVille('bonneuil-sur-marne', 'eglise-saint-martin-2.jpg', 'Clocher de pierre de l’église Saint-Martin, rue de l’Église, Bonneuil-sur-Marne', 'Le **clocher de Saint-Martin** : dans une maison ancienne du secteur, les larves de puces se faufilent entre les lattes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Martin_-_Bonneuil-sur-Marne_(FR94)_-_2025-12-18_-_4.jpg'),
      },
      {
        nom: 'Rives de la Marne, bras du Chapitre et abords du port',
        texte: 'Au nord, la **Marne** ferme la commune, et le **port de Bonneuil**, avec ses deux darses, s’intercale entre la rivière et les habitations. Le **bras du Chapitre**, rives boisées et ponton de bois, offre un tout autre paysage, ombragé et humide. Ces berges plaisent aux petits mammifères et aux rongeurs, porteurs potentiels de puces, et les talus que le soleil n’atteint jamais préservent les stades jeunes. Un chien qui fouine sous les arbres s’y expose davantage qu’en ville : coup d’œil au pelage à chaque retour, protection renouvelée à temps.',
        photo: photoVille('bonneuil-sur-marne', 'bras-du-chapitre.jpg', 'Eaux calmes du bras du Chapitre entre des rives boisées, avec un ponton de bois, Bonneuil-sur-Marne', 'Le **bras du Chapitre** : sur ces rives ombragées, rongeurs et petits mammifères peuvent héberger des puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bras_Chapitre_Rivi%C3%A8re_Marne_-_Bonneuil-sur-Marne_(FR94)_-_2026-05-22_-_1.jpg'),
      },
      {
        nom: 'Le domaine du Rancy : château, ferme et allées du parc',
        texte: 'Parmi les lieux que Wikipédia signale dans la commune, le **château du Rancy** s’accompagne d’une **ferme** aux bâtiments de pierre et d’un **parc** aux allées plantées, éclatant au printemps. Sur les allées dégagées, un promeneur et son chien ne craignent pas grand-chose : le soleil grille les jeunes puces. Sous-bois, tas de feuilles et bases de haies, plus frais, abritent en revanche chats errants et petits animaux. C’est typiquement là qu’un chien récolte des puces sans que son maître s’en rende compte.',
        photo: photoVille('bonneuil-sur-marne', 'parc-rancy-2.jpg', 'Allée plantée d’arbres en fleurs dans le parc du Rancy, Bonneuil-sur-Marne', 'Une **allée du parc du Rancy** au printemps : plein soleil sur le chemin, fraîcheur propice aux puces sous les arbres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Rancy_-_Bonneuil-sur-Marne_(FR94)_-_2022-04-15_-_3.jpg'),
      },
      {
        nom: 'Le Morbras, petite rivière entre les arbres',
        texte: 'Plus discret que la Marne, le **Morbras** se faufile dans la commune entre deux rideaux de verdure. Ses berges humides, à l’abri du soleil, réunissent ce dont les stades jeunes de la puce ont besoin, et rongeurs comme animaux sauvages s’y réfugient. Les foyers voisins dont le chien ou le chat descend vers l’eau gagnent à surveiller pelage et couchage, de la fin du printemps jusqu’à l’automne surtout.',
        photo: photoVille('bonneuil-sur-marne', 'morbras.jpg', 'Lit du Morbras entre deux rives couvertes de végétation, Bonneuil-sur-Marne', 'Le **Morbras** : berges humides et ombragées, à l’abri du soleil qui dessèche les jeunes puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Morbras_-_Bonneuil-sur-Marne_(FR94)_-_2026-05-22_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Bonneuil-sur-Marne : quatre images pour savoir à quoi vous avez affaire',
    intro: 'Peu de gens ont déjà observé une puce de près. Voici l’adulte, la larve, le cocon et la marque laissée sur la peau. Toujours perplexe ? Photographiez votre trouvaille et envoyez-la sur WhatsApp, la réponse est gratuite.',
    items: [
      {
        nom: 'L’adulte : un point brun qui disparaît d’un bond',
        texte: 'Longue de **1 à 3 mm**, brun foncé, comprimée sur les flancs et dépourvue d’ailes, elle file entre les poils comme dans un couloir. Ses pattes arrière la catapultent à **18 cm** de haut et **33 cm** plus loin. L’espèce du chat domine : plus de neuf puces sur dix prélevées sur les chiens et les chats lui appartiennent. Comme les adultes ne pèsent que **5 %** de l’effectif, chaque puce aperçue en sous-entend une vingtaine d’autres, restées au sol.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** : dans un appartement de Bonneuil-sur-Marne, elle bondit du tapis vers les chevilles.' },
      },
      {
        nom: 'La larve : un ver blanc qui fuit la lumière',
        texte: 'Sans pattes, blanchâtre, elle évoque un minuscule asticot et vit dans la poussière, sous les meubles, au creux des tapis, entre les lames du sol ou dans la corbeille, jamais sur l’animal. Elle représente **35 %** de la population. L’aspirateur la capture mal : **15 à 27 %** des larves seulement, quand il emporte **90 %** des œufs d’une moquette. Le produit appliqué au sol fait le reste.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un logement bonneuillois, elle se terre sous les meubles et au fond des tapis.' },
      },
      {
        nom: 'Le cocon : une coque qui attend son heure',
        texte: 'Sa croissance terminée, la larve s’enveloppe d’un **cocon** que la poussière rend presque invisible, au pied d’une plinthe ou sous un lit. La puce prête à sortir peut s’y maintenir **jusqu’à 12 mois** dans un endroit frais. Dans un logement inoccupé, l’émergence peut même attendre le retour d’une présence humaine (université du Kentucky) : un détail lourd de conséquences dans une ville où des appartements se libèrent et se réattribuent au fil des rénovations.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** contre une plinthe : dans un appartement bonneuillois réattribué, ils attendent l’occupant suivant.' },
      },
      {
        nom: 'Les piqûres : un chapelet sur le bas des jambes',
        texte: 'Des petits boutons rouges serrés, qui démangent fort, sur les chevilles, les tibias, les mollets : partie du sol, la puce dépasse rarement ce niveau. Moustique ou punaise de lit ? Le guide [puce, punaise ou moustique : reconnaître la piqûre](/blog/piqures-punaise-puce-ou-moustique-difference) aide à faire la différence. Une zone qui chauffe et rougit justifie un passage en pharmacie.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en chapelet : à Bonneuil-sur-Marne aussi, elles se cantonnent au bas des jambes.' },
      },
    ],
  },
  local: {
    titre: 'Bonneuil-sur-Marne au quotidien : immeubles, logements réattribués, rongeurs et familles avec animaux',
    paras: [
      'Quatre logements sur cinq sont ici des appartements : notre enquête débute donc dans les parties communes. Des souris dans les caves, un chat qui dort sous l’escalier ou près des poubelles, et les logements du bas se mettent à piquer sans qu’aucun occupant n’ait d’animal. Le NPIC (université d’État de l’Oregon) range rongeurs et animaux sauvages parmi les vecteurs possibles. Désinsectiser un appartement en laissant la source active ne mène nulle part : nous transmettons nos constats au bailleur et, s’il le faut, organisons une [dératisation à Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne).',
      'Deuxième scénario, lié aux rénovations : le logement réattribué. Un appartement quitté par une famille qui avait un chat, vidé, nettoyé, puis confié à d’autres locataires peut garder des cocons dans les fentes du sol. L’université du Kentucky décrit ce mécanisme : un logement vide retarde parfois la sortie des adultes jusqu’à l’arrivée d’habitants. Résultat, des piqûres dès les premiers cartons. L’article [des puces dans un logement resté vide](/blog/puces-retour-de-vacances-logement-vide) explique quoi faire.',
      'Troisième source, l’animal de la maison. Wikipédia décrit une population jeune, dont **55,2 %** avaient moins de 40 ans en 2023 : des familles avec enfants, et donc, chez certaines, un chien ou un chat. Une balade au bord du Morbras, quelques jours chez des proches, une garde pendant les congés, et des puces s’installent. Il faut alors que notre passage tombe en même temps que les soins du vétérinaire.',
      'Dernier facteur, le calendrier. De l’œuf à l’adulte, il faut **12 à 174 jours**, la chaleur et l’humidité décidant du tempo. Dehors, l’été accélère tout. Dans un immeuble chauffé, rien ne s’arrête : une infestation repérée en novembre ne s’éteint pas d’elle-même et demande un traitement sans attendre.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Bonneuil-sur-Marne (94380) : déroulement de notre intervention',
    etapes: [
      { t: 'Une conversation d’abord', x: 'Animal, date d’emménagement, absence récente, tapis ou fauteuil d’occasion, souris aperçues dans l’immeuble : ces détails guident la suite. D’après la photo d’une puce ou de vos boutons, nous validons le diagnostic et annonçons ce que coûtera le traitement : **dès 120 € TTC** en appartement, devis pour une maison ou un local ([barème du traitement anti-puces](/tarifs/puces)).' },
      { t: 'Le repérage', x: 'Notre technicien démarre au couchage de l’animal, puis passe au crible canapé, tapis, chambres, plinthes et dessous des lits. En immeuble, il inspecte les abords des caves et du local poubelles en quête d’indices de rongeurs ; dans une maison ancienne, il descend à la cave et sonde les planchers.' },
      { t: 'La pulvérisation et la vapeur', x: 'Le traitement associe un **insecticide professionnel et un régulateur de croissance** : le premier tue les adultes, le second empêche œufs et larves de grandir. Lino, parquet, tapis et banquettes y passent, puis la **vapeur sèche** finit le travail sur coussins et corbeille. Le chien ou le chat, lui, se soigne chez le vétérinaire, et nous calons notre date sur ce rendez-vous.' },
      { t: 'La quinzaine suivante', x: 'Des adultes sortent encore des cocons pendant une quinzaine de jours : un passage d’aspirateur quotidien ou tous les deux jours, sans grand lavage des sols, et le sac file à la benne extérieure. Si des puces résistent au-delà de **4 semaines**, nous revenons **si besoin**, sous **garantie 1 an**. Un justificatif écrit accompagne chaque visite, utile face au bailleur ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Bonneuil-sur-Marne (94380) : cinq situations que nous rencontrons',
    cas: [
      { t: 'Un appartement rendu après travaux', x: 'La famille s’installe dans un logement remis en état. Dès la première semaine, les enfants se grattent les chevilles. L’ancien locataire avait un chat, et des cocons dormaient dans les rainures du sol. Toutes les pièces reçoivent le produit, et la famille transmet notre attestation au bailleur.' },
      { t: 'Piqués au rez-de-chaussée, sans animal', x: 'Personne n’a de chat ni de chien, et pourtant les boutons se renouvellent chaque matin. Dans la cave voisine, des crottes de souris ; dans le hall, un chat qui vient faire la sieste. Nous intervenons chez vous, prévenons le bailleur et préconisons une action contre les [souris à Bonneuil-sur-Marne](/souris/bonneuil-sur-marne) dans les parties communes.' },
      { t: 'Le chien amoureux des berges du Morbras', x: 'Chaque promenade finit dans les fourrés, chaque retour par une séance de grattage. Le vétérinaire renforce la protection ; de notre côté, nous traitons l’appartement, en insistant sur le panier, le canapé et l’entrée, où le chien s’ébroue en rentrant.' },
      { t: 'La maison en moellons au plancher de bois', x: 'Le chat reçoit ses soins, mais les puces reviennent : les larves prospèrent entre les lames. Nous avançons pièce par pièce, jointures et cave comprises, puis vous montrons comment aspirer ces fentes durant les semaines suivantes.' },
      { t: 'Trois familles, un même escalier', x: 'Trois appartements d’une même cage signalent des piqûres la même semaine. La source se révèle commune : un local où un chat errant a pris ses quartiers. Nous traitons les logements atteints et le local, de concert avec le bailleur, pour stopper la propagation d’un palier à l’autre.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Bonneuil-sur-Marne : bailleur, locataire ou syndic, qui finance le traitement ?',
    paras: [
      'Avec **26,6 %** seulement d’habitants propriétaires de leur logement en 2018, et un parc social qui atteignait **76,9 %** en 2015 selon Wikipédia, Bonneuil pose la question du payeur pour presque chaque infestation. Le cadre est posé par l’article 6 de la loi de 1989 sur les rapports locatifs (6 juillet) : pas de remise des clés dans un logement envahi de nuisibles ou de parasites. Service-public.fr intègre l’absence d’animaux nuisibles aux critères de décence. Des puces dès l’emménagement relèvent donc en principe du **bailleur**.',
      'Arrivées plus tard avec votre animal, les puces restent en général à votre charge pour ce qui concerne votre logement. Venues des parties communes (caves, halls, locaux occupés par des rongeurs ou des chats errants), elles imposent au **bailleur** ou au **syndic** d’agir sur ces espaces, la désinsectisation des parties communes entrant dans les **charges récupérables**.',
      'Écrivez au gestionnaire en joignant photos et liste des voisins touchés : un signalement groupé pèse davantage. Notre attestation détaille les pièces traitées et la cause retenue ([location et copropriété : la note des nuisibles](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Bonneuil-sur-Marne : à quel prix démarre le traitement des puces d’un appartement ?', a: 'Comptez **120 € TTC** au minimum pour un appartement, chiffrage offert sur photo ou au téléphone. Maison, local ou ensemble de logements : prix établi sur devis ([grille tarifaire](/tarifs/puces)).' },
    { q: 'Pouvez-vous venir d’urgence à Bonneuil-sur-Marne en soirée ou le dimanche ?', a: 'Oui, tous les jours, fins de journée et week-ends compris, au départ de Saint-Maurice. Nourrisson couvert de boutons, nuits blanches : précisez-le au premier appel, l’horaire en tiendra compte.' },
    { q: 'Cité Fabien, aucun animal chez moi, des puces malgré tout : quelle explication ?', a: 'Trois hypothèses dominent : des rongeurs dans les caves, un chat errant installé dans un local, l’animal d’un ancien occupant. Écrivez à votre bailleur, photos jointes, et demandez une recherche d’origine dans les parties communes.' },
    { q: 'On vient de nous attribuer un logement à la cité Saint-Exupéry et nous sommes piqués : est-ce normal ?', a: 'Pas normal, mais explicable : des cocons laissés par l’animal d’un locataire précédent peuvent libérer leurs puces à l’arrivée des nouveaux habitants (université du Kentucky). Alertez sans tarder le bailleur, tenu de remettre un logement sans parasites.' },
    { q: 'Les démolitions de la cité Fabien peuvent-elles favoriser les puces ?', a: 'De façon indirecte : quand un bâtiment se vide, les rongeurs qui l’occupaient peuvent migrer vers les immeubles voisins avec leurs puces. Souris aperçues, piqûres inhabituelles : prévenez le bailleur.' },
    { q: 'Mon chien se promène au bord du Morbras ou du bras du Chapitre : risque-t-il des puces ?', a: 'Les berges humides et ombragées, où vivent rongeurs et petits mammifères, conviennent aux puces. Antiparasitaire à jour, inspection du pelage au retour et couchage lavé à 60 °C à intervalles réguliers limitent le risque.' },
    { q: 'Le parc du Rancy présente-t-il un risque pour mon animal ?', a: 'Peu sur les allées et pelouses au soleil, qui dessèchent les jeunes puces. Davantage sous les arbres, dans les tas de feuilles et au pied des haies, où passent des chats errants. Une protection à jour couvre l’essentiel du risque.' },
    { q: 'J’habite une maison ancienne près de l’église Saint-Martin : les puces se cachent-elles dans le plancher ?', a: 'Oui : larves et cocons occupent les fentes entre les lames et le bas des murs, hors d’atteinte de la brosse. Notre traitement cible ces jointures ; ensuite, glissez l’embout fin de l’aspirateur dans les rainures plusieurs semaines durant.' },
    { q: 'Plusieurs voisins de mon escalier sont piqués : que faire ?', a: 'Un courrier commun au bailleur ou au syndic, photos à l’appui : une origine partagée (cave, hall, local) est probable. Chaque logement touché doit recevoir un traitement, parties communes comprises, sinon les puces circulent d’un palier à l’autre.' },
    { q: 'Mon chat ne sort jamais : comment a-t-il pu attraper des puces ?', a: 'Via un rongeur passé par l’immeuble, un autre animal du foyer, un précédent occupant ou un meuble chiné. L’article [des puces sans animal qui sort](/blog/puces-maison-sans-animal) explore ces pistes. Soin du chat chez le vétérinaire et passage chez vous doivent coïncider.' },
    { q: 'Animal et logement : faut-il les traiter le même jour ?', a: 'C’est l’idéal, ou à vingt-quatre ou quarante-huit heures d’intervalle. Un chien soigné dans un logement non traité se réinfeste ; un logement assaini autour d’un chat non soigné se repeuple. Le choix du soin vétérinaire ne nous appartient pas.' },
    { q: 'Après la pulvérisation, quand peut-on rentrer chez soi ?', a: 'Dès que les sols ont séché ; l’heure dépend du produit et vous est donnée sur place. Animal dehors, aquarium couvert et pompe éteinte, enfants loin du sol tant que tout n’est pas sec.' },
    { q: 'Pourquoi des puces réapparaissent-elles quelques jours après le traitement ?', a: 'Les cocons formés avant notre visite continuent de libérer des adultes pendant une quinzaine de jours (université de Californie). C’est attendu : maintenez l’aspiration. Si des puces se montrent encore après **4 semaines**, contactez-nous, la **garantie 1 an** couvre un retour si besoin.' },
    { q: 'Les puces transmettent-elles des maladies ou des vers ?', a: 'Elles hébergent le ténia **Dipylidium caninum**, que l’animal contracte en avalant une puce, et un enfant plus rarement. Au moindre doute, vétérinaire ou médecin. Sans puces au foyer, la contamination s’arrête.' },
    { q: 'Puis-je me contenter d’un fumigène acheté en grande surface ?', a: 'L’université du Kentucky le déconseille contre les puces. Les jeunes stades vivent enfouis dans les fibres et les rainures ; il faut un traitement dirigé vers ces cachettes, ce que fait votre **exterminateur**.' },
    { q: 'Que faire du couchage et du linge avant votre passage ?', a: 'Tout ce qui supporte 60 °C file en machine : corbeille, plaids, draps, housses. Le reste attendra la vapeur sèche. Évitez de reléguer ces textiles à la cave, où les puces patienteraient.' },
    { q: 'Les puces disparaissent-elles en hiver dans un immeuble de Bonneuil ?', a: 'Non. Radiateurs allumés, les sols restent tièdes et le développement continue. Janvier ou juillet, le traitement est le même.' },
    { q: 'Traitez-vous les parties communes à la demande d’un bailleur ?', a: 'Oui : caves, halls, locaux, cours. Après recherche de la source (rongeurs, chats installés), le traitement porte sur ces espaces et sur les logements touchés, avec un rapport par bâtiment ; devis après visite ou photos.' },
    { q: 'Intervenez-vous dans les communes autour de Bonneuil-sur-Marne ?', a: 'Oui : à [Créteil](/puces/creteil), commune limitrophe, à [Saint-Maur-des-Fossés](/puces/saint-maur-des-fosses), sur l’autre rive de la Marne, reliée par le pont de Bonneuil, et à [Sucy-en-Brie](/puces/sucy-en-brie), dont la principale route d’accès arrive de Bonneuil. Le département entier figure sur la page [puces dans le Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que faut-il envoyer pour obtenir un devis à Bonneuil-sur-Marne ?', a: 'Un cliché de la puce si vous en piégez une, de vos boutons, de la corbeille et des sols. Ajoutez surface, étage et présence d’un animal, puis WhatsApp ou **07 68 07 72 19** : chiffrage gratuit.' },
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
      titre: 'Se débarrasser des puces à Bonneuil-sur-Marne (94380) : sept repères',
      points: [
        '**Coût** : 120 € TTC minimum en appartement ; maison, local ou immeuble chiffrés gratuitement ([tarifs](/tarifs/puces)).',
        '**Le sol d’abord** : 95 % des puces habitent le logement, non le pelage.',
        '**La source** : rongeurs des caves, chat errant d’un local, logement réattribué, animal du foyer.',
        '**Le traitement** : pulvérisation professionnelle avec régulateur de croissance, puis vapeur sur banquettes et corbeille.',
        '**Côté animal** : soin vétérinaire calé sur notre date.',
        '**Ensuite** : aspirateur presque chaque jour pendant deux semaines ; revisite si besoin, garantie 1 an.',
        '**Urgence** : du lundi au dimanche, soirées comprises, depuis Saint-Maurice ; véhicule anonyme sur demande.',
      ],
    },
    barometre: 'Taille de l’insecte, bond, ponte, durée du cycle : nos données chiffrées s’appuient sur les sources publiques citées plus bas. Pour aller plus loin, voyez le dossier [les puces, tout savoir](/blog/puces-tout-savoir) et la page [désinsectisation contre les puces en Île-de-France](/services/puces).',
    interventionNote: 'L’article [le cycle de vie de la puce](/blog/cycle-de-vie-puce) montre pourquoi notre traitement commence par le sol. Si l’insecte reste un mystère, l’outil [identifier un nuisible](/identifier-nuisible) pose les bonnes questions.',
    methodes: {
      titre: 'Élimination des puces à Bonneuil-sur-Marne : les moyens que nous employons',
      intro: 'Œufs, larves, cocons et adultes occupent des recoins distincts : chaque outil a son rôle, aucun ne suffit seul.',
      items: [
        { t: 'Le produit et son régulateur de croissance', x: 'Répandus par un technicien Certibiocide sur les sols, le long des plinthes et sur les tissus, ils tuent les adultes et bloquent la métamorphose des jeunes stades.' },
        { t: 'La vapeur sèche', x: 'Brûlante, elle assainit sans produit banquettes, coussins et corbeilles, en appui de la pulvérisation.' },
        { t: 'L’aspirateur', x: 'Efficace sur les œufs (neuf sur dix enlevés d’une moquette), médiocre sur les larves (15 à 27 %) : un allié, pas une solution.' },
        { t: 'Le lave-linge réglé sur 60 °C', x: 'Couvertures, literie et coussin du chien y passent la veille ; la vapeur prend en charge ce qui ne se lave pas.' },
        { t: 'Ce que nous écartons', x: 'Les bombes fumigènes : l’université du Kentucky ne les conseille pas pour ce parasite, et un traitement dirigé vers le sol touche mieux larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Bonneuil-sur-Marne : ce que notre société de désinsectisation apporte contre les puces',
      items: [
        { t: 'Un tarif annoncé', x: '120 € TTC au minimum pour un appartement, devis offert pour les autres cas.' },
        { t: 'Une origine recherchée', x: 'Caves, locaux, logement réattribué, animal : identifier la cause évite le retour des puces.' },
        { t: 'Le logement entier', x: 'Chaque sol que parcourt l’animal, et pas seulement la chambre des piqûres.' },
        { t: 'Des techniciens Certibiocide', x: 'Produits professionnels autorisés, consignes écrites pour les enfants et les bêtes.' },
        { t: 'Une coordination avec les bailleurs', x: 'Rapports, attestations, interventions par cage d’escalier quand plusieurs familles sont touchées.' },
        { t: 'Douze mois de garantie', x: 'Garantie 1 an, retour si besoin.' },
      ],
    },
    attente: {
      titre: 'Préparer votre logement avant notre venue à Bonneuil-sur-Marne',
      faire: [
        'Aspirer chaque sol, les plinthes, le canapé et le dessous des lits, puis descendre le **sac noué** à la benne.',
        'Passer à **60 °C** corbeille, couvertures, draps et housses.',
        'Réserver un créneau chez le **vétérinaire** à la même période.',
        'Libérer le **sol** : jouets, cartons, vêtements.',
        'Signaler au **bailleur** toute source suspectée dans les parties communes.',
      ],
      eviter: [
        'Les **fumigènes** et aérosols de supermarché.',
        'Une **serpillière détrempée** juste avant notre venue.',
        'Le déplacement de la **corbeille** dans une autre pièce.',
        'Un animal laissé **sans soin**.',
        'Des textiles relégués à la **cave**.',
      ],
      note: 'Piqué sans animal à la maison ? L’article [des puces à la maison sans animal](/blog/puces-maison-sans-animal) recense les causes possibles ; une photo nous aidera ensuite.',
    },
    tarifsIntro: 'À Bonneuil-sur-Marne, trois critères fixent le prix du traitement anti-puces : mètres carrés, pièces où circule l’animal, type de revêtement. Vous le connaissez avant toute visite, sur photo ou par téléphone.',
    garantie: {
      titre: 'Encore des puces après notre passage à Bonneuil-sur-Marne ? Ce que prévoit la garantie',
      paras: [
        'Quelques puces dans la quinzaine qui suit ne signent pas un échec : elles sortent de cocons tissés avant notre arrivée, et l’université du Kentucky admet que des retardataires se montrent plusieurs semaines.',
        'Si l’infestation tient encore après **4 semaines**, un second traitement peut devenir nécessaire. Pendant **un an**, nous revenons, cherchons ce qui l’entretient (animal non soigné, rongeurs, chat errant, pièce oubliée) et repassons si besoin.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et gestionnaires de Bonneuil-sur-Marne : traiter les puces bâtiment par bâtiment',
      intro: 'Une cave ou un hall infesté peut contaminer plusieurs foyers à la fois. Chaque visite donne lieu à un rapport écrit et à une attestation.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Enquête dans les caves et locaux, désinsectisation des parties communes et des logements atteints, interventions par cage d’escalier.' },
        { t: 'Logements réattribués', x: 'Assainissement avant l’arrivée d’un nouveau locataire quand le précédent vivait avec un animal.' },
        { t: 'Syndics de copropriété', x: 'Intervention dans les espaces communs, relais avec la dératisation si des rongeurs sont en cause.' },
        { t: 'Locaux professionnels', x: 'Ateliers, entreprises, locaux accueillant des animaux : sur devis.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des puces à Bonneuil-sur-Marne',
      items: [
        { t: 'Une protection suivie', x: 'Le soin choisi avec le vétérinaire, renouvelé à date fixe, protège l’animal et le logement.' },
        { t: 'L’aspirateur', x: 'Un passage régulier sur les sols et le canapé enlève les œufs avant éclosion.' },
        { t: 'La corbeille', x: 'Un lavage à 60 °C de temps à autre, plaids compris.' },
        { t: 'Les parties communes', x: 'Toute trace de rongeur ou tout chat installé se signale au bailleur.' },
        { t: 'Les promenades', x: 'Un coup d’œil au pelage après une sortie au bord de l’eau ou sous les arbres.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Bonneuil-sur-Marne (94380) : une société de désinsectisation disponible 7j/7',
      paras: [
        'Enfant aux jambes criblées, emménagement suspendu, aîné qui ne ferme plus l’œil : ces **urgences** doublent la file, le soir et le dimanche aussi.',
        'Composez le **07 68 07 72 19**, ou glissez une photo dans WhatsApp. L’**exterminateur de puces** qui vous rend visite charge dans son véhicule, à Saint-Maurice, de quoi mener le traitement complet de votre logement.',
      ],
    },
    mairieNote: 'À Bonneuil-sur-Marne, une cave colonisée par des souris ou un local squatté par un chat errant se signale au **bailleur**, ou au **syndic** dans une copropriété. Si le courrier reste lettre morte alors que l’insalubrité s’installe, il reste la **mairie**, qui fait respecter l’hygiène publique dans la commune.',
  },
}

export default fiche
