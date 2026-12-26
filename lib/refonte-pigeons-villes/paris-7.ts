// Dépigeonnage à Paris 7e (26/12/2026). Angle : logements peu occupés, le balcon qui reste vide et l’oiseau qui en profite.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-7.txt et punaises-plus/insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75107', 'Paris 7e Arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 7e Arrondissement (75107) : résidences secondaires et logements vacants, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75107' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Volets clos, chaises empilées, personne pendant six semaines : pour un pigeon, c’est une invitation. Dans le 7e, où un logement sur trois n’est pas une résidence principale, nous rendons les balcons propres et nous les fermons aux oiseaux, que vous soyez à Paris ou à l’autre bout du monde.',
  societe: {
    titre: 'Dépigeonnage à Paris 7e (75007) : reprendre un balcon que personne n’utilisait',
    paras: [
      'Un oiseau ne lit pas les baux, mais il remarque très bien l’absence. Pas de porte qui s’ouvre, pas de pas sur les dalles, aucun chat derrière la vitre : l’endroit lui paraît libre. Dans un arrondissement qui compte, selon l’Insee, **9 628 résidences secondaires ou logements occasionnels** et 3 599 logements vacants, cette tranquillité peut se trouver à tous les étages.',
      'Notre **société de dépigeonnage** s’adapte à cette réalité. Vous pouvez être loin : un gardien, un proche ou le gestionnaire ouvre, prend les photos demandées et assiste à la visite. Le devis part ensuite chez celui qui décide. Vous n’avez pas à traverser la France pour un filet, mais il faut une personne avec les clés, car un balcon ne se traite bien que depuis l’intérieur.',
      'L’équipe vient de **Saint-Maurice**, semaine et week-end, au même prix le soir. Une longue absence peut réserver d’autres découvertes que des plumes. Des trous dans un tapis de laine orientent vers l’[anthrène à Paris 7e](/anthrenes/paris-7) ; des crottes sombres dans une cuisine fermée, vers la [dératisation à Paris 7e](/deratisation/paris-7).',
    ],
  },
  chiffres: [
    { valeur: '1 logement sur 3', texte: 'du 7e est une résidence secondaire, un logement occasionnel ou un logement vacant : 13 227 sur 39 265, au recensement de 2023. Leurs balcons peuvent rester longtemps sans visite.', source: INSEE },
    { valeur: '24,3 hectares', texte: 'de pelouses et d’allées au Champ-de-Mars. On y pique-nique, et les restes laissés dans l’herbe peuvent nourrir des oiseaux qui dorment ailleurs.', source: wiki('Champ-de-Mars (Paris)', 'superficie') },
    { valeur: '7 ou 8 couvées', texte: 'par an, au maximum, pour un couple de bisets. Un appartement fermé de mai à octobre laisse le temps à plusieurs nichées de se suivre.', source: WIKI_BISET },
    { valeur: '135 €', texte: 'd’amende annoncés par la Ville pour le nourrissage des pigeons. Un geste charitable sur un trottoir se paie donc deux fois.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Où un balcon vide attire les pigeons à Paris 7e : cinq secteurs',
    intro: 'Pied-à-terre face aux Invalides, étage de réception inoccupé, logement de famille entre deux locations : le décor change, la question reste la même. Qui passe voir ?',
    zones: [
      {
        nom: 'L’avenue de Breteuil et les abords des Invalides',
        texte: 'Double rangée d’arbres taillés, façades claires, étages mansardés : le cadre plaît aux promeneurs, et il peut plaire au **ramier** comme au biset. Un balcon situé à hauteur de feuillage cumule deux avantages pour l’oiseau, le couvert et le calme. Si vous n’y venez que quelques semaines par an, la première mesure n’est pas un filet mais une visite régulière. La seconde consiste à vider les bacs avant de partir.',
        photo: photoVille('paris-7', 'promenade-avenue-de-breteuil.jpg', 'Les arbres taillés et les immeubles mansardés de l’avenue de Breteuil, avec le dôme doré des Invalides au fond', 'L’**avenue de Breteuil** : des étages mansardés d’un côté, un rideau de feuillage de l’autre.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1030335_Paris_VII-XV_Avenue_de_Breteuil-jardin_rwk.JPG'),
      },
      {
        nom: 'Le Champ-de-Mars, côté fenêtres',
        texte: 'La pelouse appartient à la Ville, les balcons des avenues voisines à leurs propriétaires. Entre les deux, un oiseau peut faire la navette. Il trouve en bas de quoi manger ; il cherche en haut un angle abrité. Un **meublé loué à la semaine** pose ici une difficulté particulière : chaque voyageur peut croire que la tache était là avant lui, et personne ne donne l’alerte. Un contrôle entre deux séjours règle la question.',
        photo: photoVille('paris-7', 'champ-de-mars.jpg', 'La grande pelouse du Champ-de-Mars, des promeneurs assis et la tour Eiffel', 'Le **Champ-de-Mars** : le pique-nique est en bas, le perchoir peut être sur votre balcon.', 'zianis', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vue_de_la_Tour_Eiffel_depuis_le_champ_de_Mars.jpg'),
      },
      {
        nom: 'L’avenue Rapp et le Gros-Caillou',
        texte: 'L’**immeuble Lavirotte** résume le défi du quartier : balustrades de pierre, arcades, colonnettes, céramiques. Sur une façade aussi travaillée, chaque relief peut accueillir un oiseau et aucun ne supporte une fixation improvisée. Une protection s’y étudie avec le syndic, au besoin avec l’architecte de l’immeuble. À l’intérieur d’une loggia, en revanche, un filet bien tendu reste possible sans toucher au décor.',
        photo: photoVille('paris-7', 'immeuble-lavirotte.jpg', 'La façade Art nouveau de l’immeuble Lavirotte : balcons de pierre, colonnettes, céramiques et porte sculptée', 'L’**immeuble Lavirotte**, avenue Rapp : balustrades, arcades et sculptures, un relief à chaque étage.', 'patrick janicek', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Immeuble_Lavirotte,_29_avenue_Rapp,_Paris_4_July_2017.jpg'),
      },
      {
        nom: 'La rue Cler et ses commerces de bouche',
        texte: 'Primeurs, fromagers et boulangers animent la **rue Cler**. Au-dessus, des fenêtres aux garde-corps fins et des appuis étroits. Le contraste est net entre un rez-de-chaussée vivant et un étage qui peut rester fermé. Pour le commerçant, l’enjeu est l’enseigne et l’étal ; pour le copropriétaire du premier, l’appui qui surplombe les cagettes. Traiter les deux le même jour évite de déplacer la saleté d’un niveau à l’autre.',
        photo: photoVille('paris-7', 'rue-cler.jpg', 'La rue Cler, ses immeubles à garde-corps et ses commerces', 'La **rue Cler** : boutiques en bas, appuis de fenêtre juste au-dessus des étals.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1200290_Paris_VII_rue_Cler_rwk.jpg'),
      },
      {
        nom: 'La rue du Bac et le faubourg Saint-Germain',
        texte: 'Hôtels particuliers, ministères, jardins cachés derrière des portes cochères : le **faubourg Saint-Germain** se visite rarement par les toits. C’est pourtant là, sur une lucarne d’étage de service ou un balcon d’apparat jamais ouvert, qu’un couple peut s’établir sans témoin. L’intendance ou le gardien est notre meilleur allié. Un regard sur la cour après chaque pluie révèle les gouttières qui débordent, parfois à cause d’un nid.',
        photo: photoVille('paris-7', 'rue-du-bac.jpg', 'La rue du Bac, un long immeuble de pierre à arcades et des façades à persiennes', 'La **rue du Bac** : derrière des persiennes closes, un balcon peut vivre sa vie pendant des mois.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Bac_-_Paris_VII_(FR75)_-_2021-08-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'De retour dans le 7e : ce que vous trouvez dehors, et ce que cela signifie',
    intro: 'Avant de saisir une éponge, prenez une minute pour lire la scène. Elle dit qui est venu, depuis quand, et si quelqu’un habite encore là.',
    items: [
      {
        nom: 'Un couple gris qui ne s’envole pas : le biset',
        texte: 'Il vous observe, recule d’un mètre et revient. Cette assurance montre qu’il se sent chez lui. Le **biset** des villes descend d’un oiseau de falaise ; un balcon de pierre au quatrième étage reproduit très bien la corniche d’origine. Le chasser au balai ne l’impressionne pas longtemps. Sans œufs sur place, il faut au contraire profiter de votre présence pour nettoyer et fermer.',
        photo: { ...PH_BISET, legende: 'Un couple de **bisets** : à deux, ils cherchent un lieu où pondre, pas seulement un lieu où se poser.' },
      },
      {
        nom: 'Un gros oiseau dans l’olivier en pot : le ramier',
        texte: 'Reconnaissable à ses **marques blanches au cou** et à sa poitrine rosée, il s’est rapproché des habitations. Une terrasse plantée d’arbustes, arrosée automatiquement et sans occupant, peut lui rappeler un coin de sous-bois. Vérifiez le centre de chaque plante avant de déplacer un pot. Pour l’an prochain, le filet fermera l’accès aux bacs ; un alignement de pics n’y changerait rien.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier** et ses deux petits au nid : la terrasse arborée d’un logement vide peut lui convenir.' },
      },
      {
        nom: 'Des brindilles dans un angle : un nid, vide ou non',
        texte: 'Approchez-vous sans toucher. Des œufs blancs ou des oisillons, et tout s’arrête : **la loi interdit d’y porter la main**. Le nid semble sec, aplati, sans vie ? Revenez le lendemain et vérifiez encore. Un parent peut s’éloigner quelques heures. Si vous repartez avant la fin de la nichée, laissez les clés à une personne de confiance, nous ferons la suite avec elle.',
        photo: { ...PH_NID, legende: 'Deux **œufs dans une jardinière** : votre calendrier s’adapte au leur, pas l’inverse.' },
      },
      {
        nom: 'Une croûte sur les dalles : l’ancienneté du problème',
        texte: 'Quelques taches, et l’oiseau vient d’arriver. Une couche dure, mêlée de plumes, et l’affaire remonte à **plusieurs mois**. Ce second cas demande de la prudence. Refermez la porte-fenêtre, n’étendez pas de linge, ne passez pas de balai. La poussière sèche peut transmettre l’ornithose ; un nettoyage professionnel la maintient mouillée du premier au dernier sac.',
        photo: { ...PH_FIENTES, legende: 'Une **accumulation sèche** : le signe d’une occupation longue, à ne pas gratter soi-même.' },
      },
    ],
  },
  local: {
    titre: 'L’absence, premier appât à pigeons dans le 7e',
    paras: [
      'On accuse vite les touristes, les miettes ou le voisin du dessous. Dans un arrondissement où un tiers des logements ne sont pas habités à l’année, le facteur décisif peut être plus discret : **personne ne sort**. Un pigeon supporte mal d’être dérangé à répétition au moment de choisir son nid. Il s’accommode en revanche d’un store baissé et d’une table sous housse, qui lui fait même un toit.',
      'Le mobilier d’extérieur mérite d’ailleurs un procès à part. Une banquette recouverte, un barbecue sous bâche, une pile de coussins contre le mur créent des **alcôves**. Vu du salon, l’ensemble est rangé. Vu d’en haut, c’est une série de niches à l’abri du vent. La veille d’un départ, imaginez votre balcon à hauteur d’oiseau : tout ce qui forme un creux de la taille d’un carton à chaussures devrait rentrer.',
      'Vient la question du calendrier. Couvaison, élevage, envol : la nichée d’un biset occupe **sept à huit semaines** au total, puisque les œufs éclosent après 16 à 19 jours et que les jeunes commencent à voler vers 35 à 37 jours. Le propriétaire qui revient pour quinze jours et trouve une ponte n’en verra donc pas la fin. Mieux vaut le savoir tout de suite et confier la suite à quelqu’un sur place.',
      'Dernier point, le voisinage. Votre logement est vide, celui du dessous ne l’est pas. Les coulures sur son store, les plumes sur sa table, l’odeur en été : il subit sans pouvoir agir, faute d’accès. Laisser un **numéro au gardien** avant de partir est une politesse qui raccourcit l’affaire de plusieurs mois. Et si c’est vous qui vivez sous un balcon abandonné, le syndic peut joindre le propriétaire à votre place.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-pigeons à Paris 7e (75007), même quand vous êtes absent',
    etapes: [
      { t: 'Le constat à distance', x: 'Votre relais sur place prend trois vues : le balcon entier, l’angle le plus sale, le dessous des meubles. Nous repérons un nid éventuel et chiffrons. Pour un **balcon ou un rebord**, comptez à partir de **150 € TTC**, pose comprise. Terrasse, façade ou toiture font l’objet d’un devis gratuit ([prix du dépigeonnage](/tarifs/pigeons)).' },
      { t: 'La remise à zéro', x: 'Mobilier écarté, fientes détrempées, résidus ensachés, sol rincé puis **désinfecté**. L’équipe porte masque, gants et combinaison, et protège le passage dans l’appartement. Si un œuf apparaît sous une housse, le chantier s’interrompt et reprend après l’envol.' },
      { t: 'La fermeture durable', x: 'Sur un balcon qui restera vide, nous préférons le **filet**, car il protège tout le volume sans dépendre de vos allées et venues. Appuis et bandeaux reçoivent des pics en inox, garde-corps décoratifs un fil tendu, ouvertures de combles un grillage.' },
      { t: 'La relecture', x: 'Nous passons en revue les angles et les attaches avec la personne présente, qui peut vous envoyer sa propre photo du résultat. L’ensemble est **garanti un an**. Si votre gardien voit un oiseau passer, il nous prévient et nous revenons ajuster.' },
    ],
  },
  cas: {
    titre: 'Appartement fermé, pigeons installés : le 7e n’a pas besoin d’un exterminateur mais d’une méthode',
    cas: [
      { t: 'Le pied-à-terre rouvert au printemps', x: 'Imaginons des propriétaires qui poussent leurs volets après quatre mois. Le sol est couvert, deux nids superposés occupent une jardinière, tous deux vides. Après une seconde vérification, l’ensemble est mouillé, retiré, désinfecté. Le filet se pose dans la même visite, avant qu’un couple ne reprenne la place.' },
      { t: 'Le meublé noté pour sa saleté', x: 'Situation type : un voyageur se plaint d’un balcon « inutilisable ». Le gestionnaire nous appelle entre deux arrivées. Nous commençons par la remise en état, puis protégeons l’appui et la loggia. La fiche d’entretien du logement gagne une ligne : regarder dehors à chaque changement de draps.' },
      { t: 'La succession en suspens', x: 'Un appartement sans occupant, des héritiers dispersés, un balcon sur cour et des voisins excédés. Dans ce cas fictif, l’accord vient du notaire ou des héritiers, par écrit. Nous travaillons sur la base des photos du gardien et remettons un devis clair, que chacun peut valider sans se rendre sur place.' },
      { t: 'La nichée en plein déménagement', x: 'Les cartons partent samedi, deux oisillons viennent de naître derrière le climatiseur. On ne déplace rien. Le futur occupant est averti, la date d’envol probable est notée, et la pose est réservée à son nom. L’appareil reste éteint si sa mise en route menace le nid.' },
      { t: 'La lucarne de l’étage de service', x: 'Un carreau cassé dans une chambre inutilisée, sous le toit. Hypothèse : plusieurs oiseaux y entrent depuis l’hiver. On compte, on cherche des œufs, on attend si besoin. Ensuite viennent le nettoyage humide du plancher et un grillage qui laisse la pièce respirer.' },
    ],
  },
  quiPaie: {
    titre: 'Balcon d’un logement vide : qui règle le dépigeonnage dans le 7e ?',
    paras: [
      '**Sans locataire, le propriétaire est seul en première ligne.** Personne d’autre n’entretient le balcon, et les salissures qui tombent chez le voisin peuvent lui être reprochées. Agir avant la plainte coûte moins d’énergie qu’un échange de courriers. Pour un bien en indivision, un devis unique évite que chacun attende la décision des autres.',
      '**Avec un locataire, les rôles se partagent.** Le nettoyage régulier de la terrasse et le dégorgement des gouttières privatives comptent parmi les réparations locatives, selon Service-public.fr. L’installation d’un filet, elle, transforme les lieux : elle se décide avec le bailleur. Un état des lieux qui mentionne la présence de fientes, photos à l’appui, évite une discussion au moment de rendre les clés.',
      '**Pour une corniche, une toiture ou une cour**, la copropriété commande et paie. Écrivez au syndic sans attendre l’assemblée si de l’eau s’infiltre ou si le sol devient glissant. Quant au voisin qui distribue du pain, l’article 120 du règlement sanitaire départemental lui donne tort. Voyez aussi [les règles de partage entre locataire, bailleur et immeuble](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je pars trois mois : comment éviter les pigeons sur mon balcon du 7e ?', a: 'Débarrassez-le : pots vides, coussins, meubles bâchés. Demandez à une personne d’y sortir régulièrement et de vous envoyer une image. Si des oiseaux rôdent déjà, faites poser un filet avant le départ. C’est plus simple que de gérer une nichée par téléphone.' },
    { q: 'Mon balcon est au nom d’une société et le logement est vide, pouvez-vous intervenir ?', a: 'Oui, dès lors qu’un représentant valide le devis et qu’une personne nous ouvre. Indiquez-nous simplement qui décide, qui possède les clés et à quelle adresse envoyer le devis. Le reste se déroule comme chez un particulier.' },
    { q: 'Quel budget prévoir pour un dépigeonnage à Paris 7e ?', a: 'Un balcon ou un rebord démarre à **150 € TTC**, matériel et pose compris. Une grande terrasse, une façade ornée ou un comble demandent une étude, donc un devis, toujours gratuit. Toutes les indications figurent sur la page [tarifs pigeons](/tarifs/pigeons).' },
    { q: 'Faut-il que je sois présent le jour du chantier ?', a: 'Non, mais quelqu’un doit ouvrir et refermer. Un gardien, un voisin ou votre agence peut le faire. Prévenez-les que la porte-fenêtre restera close pendant le nettoyage et que l’accès au balcon passera par une pièce à dégager.' },
    { q: 'Je loue en meublé près du Champ-de-Mars : que dire à mes voyageurs ?', a: 'De ne rien laisser à manger dehors et de vous signaler les taches ou les brindilles. Une phrase dans le livret d’accueil suffit. Entre deux séjours, regardez sous la table et derrière les pots, là où un nid commence sans se faire voir.' },
    { q: 'J’ai découvert deux œufs la veille de mon départ, que faire ?', a: 'Laissez-les, fermez la porte et confiez un double des clés. Votre contact enverra une photo de temps à autre. Lorsque les jeunes auront quitté le nid, nous nettoierons et poserons la protection avec lui, sans que vous reveniez exprès.' },
    { q: 'Un store baissé protège-t-il un balcon ?', a: 'Il coupe la vue, pas l’accès. Il peut même aggraver les choses en créant un espace sombre et abrité derrière la toile. S’il doit rester descendu en votre absence, faites contrôler régulièrement ce qui se passe dessous.' },
    { q: 'Les fientes ont taché ma balustrade en pierre : est-ce réversible ?', a: 'Une marque récente part mieux qu’une ancienne. L’acidité des fientes attaque la pierre, et le nettoyage retire le dépôt, pas l’usure déjà faite. Évitez les décapants trouvés au hasard, qui pourraient creuser davantage le parement.' },
    { q: 'Puis-je mettre du répulsif avant de fermer mon appartement ?', a: 'Nous ne le conseillons pas. Un gel ou une odeur perd son effet dehors, avec la pluie et la chaleur, et une pâte collante peut souiller les plumes d’un oiseau. Une barrière continue ne demande aucune recharge pendant votre absence.' },
    { q: 'Le balcon du dessus est abandonné et me salit : quel recours ?', a: 'Commencez par le syndic, qui connaît le propriétaire. Donnez-lui des dates, des photos de votre balcon et de celui du dessus. Nous pouvons chiffrer les deux ensemble, mais nous n’entrons jamais chez quelqu’un sans son accord.' },
    { q: 'Dépigeonnage d’un immeuble Art nouveau : peut-on poser un filet ?', a: 'La faisabilité dépend du décor et des règles de l’immeuble. À l’intérieur d’une loggia, l’ancrage peut éviter les sculptures. Sur l’avant de la façade, l’avis du syndic vient en premier. Nous adaptons le tracé à ce qui est autorisé.' },
    { q: 'Comment reconnaître un nid abandonné ?', a: 'Pas d’œuf, pas de duvet frais, pas d’adulte à proximité, et la même image le lendemain. Dans le doute, on s’abstient. Notre guide [enlever un nid de pigeon sur un balcon](/blog/nid-de-pigeon-balcon-enlever) détaille la vérification et ce que dit la loi.' },
    { q: 'Je rentre et tout est blanc : par où commencer ?', a: 'Par la photo, puis la porte fermée. N’ouvrez pas les autres fenêtres pour faire un courant d’air. Ne lavez que les petites traces, à l’eau et avec des gants. Pour une croûte étendue, lisez [comment nettoyer des fientes en se protégeant](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Le personnel de ménage peut-il s’en charger ?', a: 'Pour une trace fraîche, avec gants et chiffon mouillé, oui. Pour un dépôt sec, il faut une protection respiratoire et une méthode que l’INRS recommande de mener à l’humide, avec peu de jet haute pression. Une personne immunodéprimée ne doit pas y toucher.' },
    { q: 'Un pigeon est entré dans l’appartement par une fenêtre restée ouverte, que faire ?', a: 'Isolez la pièce, éteignez la lumière, ouvrez en grand une seule fenêtre et sortez. L’oiseau se dirige vers la clarté. Nettoyez ensuite les traces à l’humide. S’il est blessé, prenez conseil auprès d’un centre de soins pour animaux sauvages.' },
    { q: 'Les étages élevés sont-ils épargnés ?', a: 'La hauteur ne gêne pas un oiseau de falaise. Un cinquième étage calme peut lui convenir mieux qu’un premier au-dessus d’une rue animée. Pour nous, elle compte surtout dans l’étude de l’accès, une nacelle pouvant être prévue au devis si besoin.' },
    { q: 'Avez-vous une solution pour les pigeons dans une cour d’hôtel particulier ?', a: 'Oui, après repérage des corniches, lucarnes et descentes d’eau. Un filet ne convient pas toujours à une grande cour ; des pics et des fils ciblés peuvent suffire. Le traitement est discuté avec l’intendance ou avec le syndic.' },
    { q: 'Que deviennent les pigeons une fois le balcon fermé ?', a: 'Ils se posent ailleurs. Nous ne les capturons pas et ne leur faisons aucun mal. C’est aussi pourquoi un tour d’horizon s’impose : si votre second balcon, côté cour, reste ouvert et vide, il risque de prendre la relève.' },
    { q: 'Votre société de dépigeonnage travaille-t-elle aussi autour du 7e ?', a: 'Oui, dans tous les arrondissements qui le touchent : [Paris 6e](/depigeonnage/paris-6), [Paris 15e](/depigeonnage/paris-15), puis, par-delà la Seine, [Paris 1er](/depigeonnage/paris-1), [Paris 8e](/depigeonnage/paris-8) et [Paris 16e](/depigeonnage/paris-16). Notre page [pigeons](/services/pigeons) présente les méthodes.' },
    { q: 'Comment vous joindre depuis l’étranger ?', a: 'Par WhatsApp au **07 68 07 72 19**, avec les images et le contact de la personne qui a les clés. Nous répondons par écrit, le devis est gratuit, et l’heure de l’échange importe peu puisque nous travaillons aussi le soir et le week-end.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('7e arrondissement de Paris', 'quartiers, Invalides, rue Cler, faubourg Saint-Germain'),
    wiki('Champ-de-Mars (Paris)', 'superficie'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons à Paris 7e (75007), en sept phrases',
      points: [
        '**Un balcon sans visite** vaut une chambre libre pour un couple de bisets.',
        '**Avant un départ** : on vide, on rentre, on confie les clés.',
        '**Au retour** : on photographie d’abord, on nettoie ensuite.',
        '**Nichée en cours** : sept à huit semaines de patience, de la ponte à l’envol.',
        '**Meubles bâchés** : à soulever, un nid peut se trouver dessous.',
        '**Filet** : la réponse la plus sûre quand personne ne sort.',
        '**Tarif de départ** : 150 € TTC pour un balcon ou un rebord, garantie d’un an incluse ([détail](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Le nombre de logements peu occupés vient du recensement ; les durées de nidification, d’une encyclopédie en ligne. Rien n’est estimé au jugé. Pour vous représenter le travail, regardez [un balcon sali, lavé puis équipé](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Moineaux, hirondelles et martinets ne sont pas concernés par nos poses : ils sont protégés, leur nid également. Si votre gardien n’est pas sûr de l’espèce, qu’il passe par [l’aide à l’identification](/identifier-nuisible) avant de vous alarmer.',
    methodes: {
      titre: 'Dépigeonnage d’un logement vide : une protection qui travaille pendant votre absence',
      intro: 'Un effaroucheur se démode, un répulsif s’épuise. Pour un logement qui reste seul, le bon traitement repose sur un matériel passif, solide et facile à vérifier d’un coup d’œil.',
      items: [
        { t: 'Le filet, gardien du balcon', x: 'Posé sur un câble tendu au pourtour, il empêche d’entrer sans rien demander à personne. Avant de partir, vérifiez juste que la maille ne touche ni plante ni meuble qui pourrait frotter avec le vent.' },
        { t: 'Les pics sur appuis et bandeaux', x: 'En acier inoxydable, ils tiennent dehors en toute saison. Leur place est sur une surface étroite. Un relais sur place retire les feuilles et les tiges qui viendraient s’y prendre.' },
        { t: 'Le fil sur balustrade', x: 'Presque invisible depuis l’avenue, il retire à l’oiseau son point d’équilibre. Il dissuade de se poser, mais ne ferme pas le volume : on l’associe au filet si l’intérieur du balcon est convoité.' },
        { t: 'Le grillage des lucarnes et des combles', x: 'Une pièce de service inoccupée se contrôle avant d’être fermée. Le grillage laisse passer l’air et stoppe les oiseaux. Le carreau cassé, lui, reste à remplacer par un vitrier.' },
        { t: 'La remise en propreté', x: 'Fientes imbibées, plumes ensachées, surfaces désinfectées. C’est utile aussi avant une vente, une location ou un retour, même si aucun oiseau n’est plus présent.' },
      ],
    },
    pourquoi: {
      titre: 'Confier un dépigeonnage dans le 7e à une équipe qui rend des comptes',
      items: [
        { t: 'Vous suivez sans être là', x: 'Le devis et les échanges passent par écrit, la personne présente voit le résultat avec nous.' },
        { t: 'Un interlocuteur sur place suffit', x: 'Gardien, agence, famille : nous nous accordons avec la personne que vous désignez.' },
        { t: 'Le logement est respecté', x: 'Passage protégé, déchets descendus en sacs clos, porte-fenêtre refermée derrière nous.' },
        { t: 'Le vivant aussi', x: 'Aucun piège, aucun produit pour tuer. Une nichée commencée va à son terme.' },
        { t: 'Un tarif identique le dimanche', x: 'Si votre seul jour à Paris est un week-end, vous ne payez pas davantage.' },
        { t: 'Des conseils pour la prochaine absence', x: 'Avant de partir, nous vous montrons les angles à dégager et ceux à surveiller.' },
      ],
    },
    attente: {
      titre: 'Balcon occupé par des pigeons dans le 7e : consignes pour vous et votre gardien',
      faire: [
        'Ouvrir la **porte-fenêtre** un court moment à chaque visite, si aucun nid n’est actif.',
        'Soulever **housses et bâches** pour regarder dessous.',
        'Transmettre les **coordonnées** de la personne qui détient les clés.',
        'Avertir le **voisin inférieur** qu’une solution est en cours.',
        'Dater chaque **photo** d’un nid pour estimer l’envol.',
      ],
      eviter: [
        'Laisser un **arrosage automatique** couler sur un nid.',
        'Secouer une **bâche souillée** au-dessus du vide.',
        'Déposer du **grain** pour « les attirer ailleurs ».',
        'Fermer un filet alors qu’un **oisillon** se trouve derrière.',
        'Demander au gardien d’**enjamber** un garde-corps.',
      ],
      note: 'Votre gardien parle de pas au plafond la nuit ? Les pigeons sont des oiseaux de jour. Consultez [quel animal se cache dans un faux plafond](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Dans le 7e, la taille du balcon et l’ancienneté du dépôt font varier le devis de dépigeonnage. Un balcon protégé avant le départ coûte moins de travail qu’un balcon retrouvé sous une croûte.',
    garantie: {
      titre: 'Un an de garantie, y compris quand le logement reste fermé',
      paras: [
        'La garantie porte sur la **pose** : si un oiseau trouve un passage dans les douze mois, nous revenons ajuster. Pour l’exercer, il faut que quelqu’un s’en aperçoive. Convenez avec votre relais d’un simple regard par mois : le filet est-il tendu, voit-on des brindilles au sol, y a-t-il une tache nouvelle ?',
        'Deux moments méritent plus d’attention. Après un **coup de vent**, une branche ou un parasol voisin peut avoir tiré sur la maille. Après des **travaux**, un artisan a pu décrocher un angle pour passer un câble et oublier de le remettre. Dans les deux cas, une photo nous permet de vous répondre à distance.',
      ],
    },
    pros: {
      titre: 'Gestionnaires, hôtels, administrations du 7e : garder la main sur les façades calmes',
      intro: 'Un bâtiment prestigieux peut contenir des étages où l’on ne va plus. Ce sont ceux-là que nous vous proposons d’inscrire en tête de la visite.',
      items: [
        { t: 'Agences et conciergeries', x: 'Un contrôle du balcon intégré à l’état des lieux, un devis au nom du propriétaire, une pose calée entre deux occupations. Vous conservez les images dans le dossier du bien.' },
        { t: 'Hôtels', x: 'Une chambre fermée pour travaux peut attirer les oiseaux sur son appui. Nous protégeons aussi les fenêtres des étages en pause, afin que la réouverture ne commence pas par un grand lavage.' },
        { t: 'Institutions et bureaux', x: 'Horaires d’accès, badges, escorte : nous nous plions à vos règles d’entrée. Les corniches et les cours passent par un devis, avec étude de la nacelle si besoin.' },
        { t: 'Commerces de la rue Cler et des alentours', x: 'Bannes, enseignes et caissons se nettoient avant l’ouverture. Les denrées sont écartées de la zone. Plus de situations sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Partir du 7e l’esprit tranquille : cinq préparatifs contre les pigeons',
      items: [
        { t: 'La veille : le tour du balcon', x: 'Accroupissez-vous et regardez sous chaque meuble. Ce que vous voyez à cette hauteur, un pigeon le voit aussi.' },
        { t: 'Au moment de fermer : la photo témoin', x: 'Une image du balcon propre servira de référence à celui qui passera. La moindre brindille ajoutée sautera aux yeux.' },
        { t: 'Pendant l’absence : une présence', x: 'Un proche qui sort arroser ou aérer dérange l’oiseau au moment où il hésite. Proposez-lui un jour fixe.' },
        { t: 'Côté cuisine : rien dehors', x: 'Ni sac-poubelle, ni caisse de fruits, ni coupelle. Ce qui nourrit le pigeon peut nourrir [des rongeurs](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
        { t: 'Au retour : dehors en premier', x: 'Ouvrez les volets avant de défaire les valises. Un nid repéré vide ce jour-là se retire ; une semaine plus tard, il peut contenir une ponte.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 7e (75007) : agir vite sans être sur place',
      paras: [
        'Une infiltration chez le voisin parce qu’un nid bouche l’évacuation du balcon, un oiseau prisonnier d’une pièce fermée, des gravats de pierre et de fientes sur un trottoir : là, il y a **urgence**, même si vous êtes à mille kilomètres. Prévenez le gardien, faites écarter les passants, puis contactez-nous.',
        'Notre ligne, le **07 68 07 72 19**, reste ouverte tous les jours, sans supplément le soir ni les jours de fête. Nous vous indiquons ce qui peut être mis en sécurité avant la pose définitive. En présence d’œufs, l’urgence se limite à protéger autour du nid, jamais à le retirer.',
      ],
    },
    mairieNote: 'La **mairie du 7e** ne peut ni ouvrir un appartement fermé ni équiper son balcon. Un voisin gêné s’adresse au **syndic**, un propriétaire absent à son **gestionnaire**. Le Champ-de-Mars et les avenues relèvent de la Ville, à qui l’on signale un nourrissage répété.',
  },
}

export default fiche
