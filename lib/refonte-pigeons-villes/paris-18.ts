// Dépigeonnage à Paris 18e (26/12/2026). Angle : métro aérien, pentes et marchés, la question du nourrissage entre voisins.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-18.txt, infos.py et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75118', 'Paris 18e Arrondissement')
const INSEE = { label: 'Paris 18e, logements par catégorie, recensement 2023 de l’Insee', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75118' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Au troisième, quelqu’un émiette du pain. Au deuxième, le linge est à relaver. Dans le 18e, une histoire de pigeons est aussi une histoire de voisins. Nous protégeons les rebords, les balcons et les cours, de la Goutte-d’Or aux pentes de Montmartre, et nous vous aidons à parler du nourrissage sans vous fâcher.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 18e (75018) : agir sur le rebord et sur le repas',
    paras: [
      'Un pigeon reste là où il trouve deux choses : une table et un toit. La table, dans le 18e, peut être un marché, une terrasse de la butte ou le sac de graines d’une personne bien intentionnée. Le toit, c’est peut-être votre fenêtre. Nous sommes équipés pour le second, avec des pics, des fils, des filets. Pour la première, il faut des mots, et parfois un rappel du règlement.',
      'Voilà pourquoi notre **société de dépigeonnage** pose toujours la question qui dérange : « Quelqu’un les nourrit-il ? » Personne n’est jugé. Mais une réponse franche évite de vendre un filet là où une conversation dans l’escalier aurait fait la moitié du travail. Et si le nourrissage continue, nous le savons d’avance et nous prévoyons une protection plus complète.',
      'Nos techniciens partent de **Saint-Maurice**, sept jours sur sept, au même prix en semaine et le week-end. Les miettes ne font pas que des heureux à plumes : elles nourrissent aussi les rongeurs des caves, dont s’occupe notre page [dératisation à Paris 18e](/deratisation/paris-18), et les blattes des locaux à poubelles, voir [cafards à Paris 18e](/cafards/paris-18).',
    ],
  },
  chiffres: [
    { valeur: '30 565', texte: 'habitants au km² dans le 18e : une seule personne qui jette du pain a des dizaines de fenêtres au-dessus de la tête.', source: GEO },
    { valeur: '13 320', texte: 'logements vacants recensés dans l’arrondissement (Insee, 2023). Un balcon où personne ne sort plus ne dérange aucun oiseau.', source: INSEE },
    { valeur: 'Article 120', texte: 'du règlement sanitaire départemental : il interdit de déposer graines ou nourriture qui attirent les pigeons, dans la rue comme dans une cour.', source: RSD_120 },
    { valeur: '12 kg', texte: 'de fientes par oiseau et par an, c’est le plafond indiqué par la Ville de Paris. Assez pour salir un linge, une verrière et une amitié.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Paris 18e : cinq paysages, du viaduc à la vigne',
    intro: 'L’arrondissement monte, redescend, passe sous un métro et enjambe des voies ferrées. Ce relief change la manière d’accéder à un rebord, et la personne à qui il faut parler.',
    zones: [
      {
        nom: 'La Goutte-d’Or et les rues proches du métro aérien',
        texte: 'À partir de Barbès, la **ligne 2** quitte le sous-sol et roule sur un viaduc. Des poutres, des piles, un dessous à l’abri de la pluie : un tel ouvrage peut servir de dortoir, et il relève de son gestionnaire, pas de vous. Votre marge d’action commence en face, sur l’**appui de fenêtre** et l’enseigne. Dans ces rues serrées, nous équipons d’abord les étages d’où l’on voit l’ouvrage.',
        photo: photoVille('paris-18', 'rue-de-la-goutte-d-or.jpg', 'Une rue pavée de la Goutte-d’Or bordée d’immeubles anciens', 'La **rue de la Goutte-d’Or** : deux façades face à face, avec des appuis et des balcons à chaque étage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Goutte_Or_-_Paris_XVIII_(FR75)_-_2025-02-01_-_3.jpg'),
      },
      {
        nom: 'La Chapelle, entre les voies et les résidences',
        texte: 'Les emprises ferroviaires des gares du Nord et de l’Est isolent ce quartier du reste du 18e. On y trouve de grandes résidences, des locaux techniques, des **toits plats** et de longs balcons en béton. Le bailleur a la main sur l’ensemble, ce qui est une chance : une seule décision peut équiper toute une rangée. Encore faut-il qu’il reçoive des signalements datés, avec les numéros d’appartement.',
        photo: photoVille('paris-18', 'jardins-d-eole.jpg', 'Les pelouses et la promenade des jardins d’Éole devant des immeubles', 'Les **jardins d’Éole**, à la Chapelle : 4,2 hectares ouverts le long des voies, et des résidences tout autour.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1060192_Paris_XVIII_jardins_d%27Eole_rwk.jpg'),
      },
      {
        nom: 'Clignancourt et la rue Ordener, la pierre sculptée',
        texte: 'Horloge, frontons, balustres : la mairie donne le ton d’une architecture de pierre très ornée. Chaque saillie est un siège, chaque dessus de fenêtre un accoudoir. Dans un immeuble d’habitation du même style, nous commençons par les reliefs situés **au-dessus des entrées**, là où une fiente tombe sur quelqu’un, avant de nous occuper de ceux qui ne salissent qu’un mur aveugle.',
        photo: photoVille('paris-18', 'mairie-18e.jpg', 'La façade en pierre et l’horloge de la mairie du 18e arrondissement', 'La **mairie du 18e** : corniches, encadrements et balustres, le même vocabulaire que sur un bel immeuble de pierre.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_du_18e_arrondissement_de_Paris.jpg'),
      },
      {
        nom: 'Les pentes nord de Montmartre et leur vigne',
        texte: 'Autour du **Clos-Montmartre**, planté en 1933, les maisons s’étagent et les terrasses se regardent. La pente joue des tours : un toit inaccessible depuis la rue du bas se trouve à hauteur d’homme depuis l’escalier du haut. Avant d’imaginer une nacelle, nous cherchons donc ce **chemin par l’amont**. Il faut parfois l’accord d’un voisin pour l’emprunter.',
        photo: photoVille('paris-18', 'vigne-de-montmartre.jpg', 'Des rangs de vigne en pente devant des maisons et des immeubles de Montmartre', 'La **vigne de Montmartre** : sur ce versant, le toit de l’un arrive au niveau du balcon de l’autre.', 'Shadowgate', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Vigne_de_Montmartre,_Paris_9_September_2013.jpg'),
      },
      {
        nom: 'Les Grandes-Carrières, squares et grands arbres',
        texte: 'Côté ouest, des squares plantés viennent aérer les immeubles. Un balcon placé à hauteur de feuillage peut recevoir la visite d’un **ramier**, plus gros que le pigeon des trottoirs. Les pics conviennent mal à une jardinière. Nous préférons fermer l’ouverture par un filet, ou repenser le bac lui-même quand le locataire ne souhaite aucune fixation.',
        photo: photoVille('paris-18', 'square-carpeaux.jpg', 'Le kiosque à musique du square Carpeaux sous les grands arbres', 'Le **square Carpeaux** et son kiosque : de hauts arbres, à la hauteur des étages voisins.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:P1340591_Paris_XVIII_square_Carpeaux_kiosque_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître vos visiteurs dans le 18e avant d’accuser le voisin',
    intro: 'Une plume sur le paillasson ne dit pas grand-chose. L’oiseau, son nid et ce qu’il laisse en disent bien plus, et permettent de discuter sur des faits.',
    items: [
      {
        nom: 'Le biset, convive des marchés',
        texte: 'Il picore entre les étals une fois les cageots rangés, puis remonte se percher. Son cou brille de **vert et de violet**. Descendant d’oiseaux de falaise, il lit une rue étroite comme un canyon garni de terrasses. S’il a trouvé à manger deux jours de suite au même endroit, attendez-vous à le revoir le troisième, à la même heure.',
        photo: { ...PH_BISET, legende: 'Des **bisets** au sol : un repas régulier suffit à fixer leurs habitudes.' },
      },
      {
        nom: 'Le ramier, visiteur des squares',
        texte: 'Reconnaissable à sa **carrure**, à son poitrail rosé et au blanc qui marque son cou à l’âge adulte. Il niche dans les arbres, mais s’essaie aux balcons. Quand il choisit un balcon, c’est pour une jardinière. Inutile donc de reprocher vos miettes à quelqu’un : lui est venu pour les feuilles.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** au nid avec ses jeunes, qui n’ont pas encore de blanc au cou.' },
      },
      {
        nom: 'Le nid, petit tas de tiges sans façon',
        texte: 'Il peut tenir dans une assiette, sur un compteur, dans une vieille caisse. Tant qu’il est vide et abandonné, on peut l’enlever, ganté et après l’avoir mouillé. Dès que **deux œufs** s’y trouvent, le code de l’environnement interdit d’y toucher. Dites-le aussi au voisin exaspéré : jeter une couvée par la fenêtre est une infraction.',
        photo: { ...PH_NID, legende: 'Des **œufs dans un bac à fleurs** : plus personne ne déplace la jardinière avant le départ des petits.' },
      },
      {
        nom: 'La coulure, pièce à conviction',
        texte: 'Elle prouve où l’oiseau dort, pas qui le nourrit. Photographiez-la avant de nettoyer : la photo servira au syndic. Quand la matière est **sèche et poudreuse**, restez à distance, car sa poussière peut porter l’ornithose, une maladie des poumons. L’INRS recommande d’humidifier avant tout ramassage et de porter une protection respiratoire.',
        photo: { ...PH_FIENTES, legende: 'Un **dépôt sec** sous un perchoir : à mouiller doucement, jamais à balayer.' },
      },
    ],
  },
  local: {
    titre: 'Nourrir les pigeons dans le 18e : pourquoi un geste gentil finit en dispute',
    paras: [
      'Commençons par la personne qui nourrit. Elle n’a en général aucune envie de nuire. Elle voit des bêtes affamées, et elle partage. Lui parler de saleté la vexe ; lui parler de la mère du deuxième, qui n’ouvre plus la fenêtre de la chambre du bébé, la touche. **Choisissez cet angle-là**, et évitez la réunion publique où chacun règle ses comptes. Un échange sur le palier, calme et court, donne de meilleurs résultats.',
      'Vient ensuite le droit, qui est clair. L’**article 120** du règlement sanitaire interdit de déposer des graines ou de la nourriture susceptibles d’attirer les pigeons. La règle vaut aussi pour les voies privées, les cours et les parties communes. À Paris, l’amende annoncée est de 135 €. Citez le texte dans le hall sans nommer personne. Une affichette neutre permet au fautif d’arrêter sans perdre la face.',
      'Reste une objection qui peut surgir : « Si on ne les nourrit plus, ils vont mourir. » Un oiseau des villes se déplace et trouve ailleurs. Ce qui change, c’est l’**attroupement** sous vos fenêtres. Quant aux restes qu’il laisse, ils profitent aux rats la nuit venue, un sujet développé dans [nourrir les pigeons attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).',
      'Et si la discussion échoue ? Tout n’est pas perdu. Une protection bien posée fonctionne même quand quelqu’un persiste, car l’oiseau peut manger dans la cour sans dormir chez vous. Il faudra simplement prévoir plus large, en équipant tous les appuis qui dominent le point de nourrissage. La paix du palier vaut mieux qu’un filet, mais **le filet n’attend pas la paix**.',
    ],
  },
  intervention: {
    titre: 'Votre dépigeonnage à Paris 18e (75018) : le déroulé, sans mauvaise surprise entre voisins',
    etapes: [
      { t: 'On fait le tour de la situation', x: 'Où se posent-ils, où mangent-ils, qui d’autre est gêné ? Trois réponses et deux photos nous suffisent pour préparer un devis gratuit. Balcon ou rebord : **dès 150 € TTC, pose comprise**. Pour une cour, un toit ou une corniche, tout dépend de l’accès ([comprendre le prix](/tarifs/pigeons)).' },
      { t: 'On prévient en bas', x: 'Nettoyer un rebord du troisième sans avertir le deuxième serait la meilleure façon de créer un nouveau conflit. Nous convenons d’une heure, le linge est rentré, le passage est balisé, et l’eau est récupérée autant qu’il se peut. Un mot affiché la veille évite tout malentendu.' },
      { t: 'On nettoie à l’humide', x: 'La croûte est imbibée, soulevée à la spatule, mise en sacs que l’on ferme sur place. Vient ensuite la **désinfection**. Le technicien garde son masque jusqu’au bout, même pour un petit dépôt, dès lors que la matière est sèche.' },
      { t: 'On ferme et on explique', x: 'Pics, fil, filet ou grillage : vous savez ce qui est posé, pourquoi, et comment l’entretenir. Vous pouvez montrer les photos aux voisins qui hésitent. **Un an de garantie** sur la pose, et un retour de notre part si un oiseau la contourne.' },
    ],
  },
  cas: {
    titre: 'Ni exterminateur ni juge de paix : cinq histoires de pigeons typiques du 18e',
    cas: [
      { t: 'La dame du quatrième et ses graines', x: 'Imaginons une voisine âgée qui remplit une coupelle sur sa fenêtre. Trois logements en dessous sont salis. Nous proposerions d’équiper les appuis des trois étages, et au syndic d’aller lui parler avec le règlement et une idée de remplacement : un pot de fleurs à la place de la coupelle.' },
      { t: 'Le retour de marché', x: 'Situation type : une petite épicerie jette ses légumes abîmés dans un bac sans couvercle, sur le trottoir. L’enseigne se couvre de blanc. On ferme le bac, on pose des **pics sur l’enseigne**, et le commerçant cesse d’accuser les habitants du dessus.' },
      { t: 'La fenêtre face au viaduc', x: 'Un studio donne sur le métro aérien et garde ses volets clos à cause du bruit. L’appui ne sert plus, un oiseau l’a compris. Dans ce scénario, deux rangées de pics règlent la question, car l’espace est trop étroit pour un nid une fois équipé.' },
      { t: 'La terrasse au milieu de la pente', x: 'Cas imaginé sur la butte : une terrasse en contrebas reçoit tout ce qui tombe du mur voisin. Le propriétaire veut protéger son sol, alors que le perchoir est chez l’autre. Pour un tel dépigeonnage, la bonne démarche est un **devis partagé**, avec une pose du côté du mur et un nettoyage du côté de la terrasse.' },
      { t: 'Le locataire que l’on accuse à tort', x: 'Un tas de fientes s’accumule sous son balcon, donc c’est lui le coupable. En réalité, il part tôt et rentre tard, et l’oiseau profite de son absence. Un filet le met hors de cause. Il n’a jamais nourri personne, il a seulement laissé une chaise dehors.' },
    ],
  },
  quiPaie: {
    titre: 'Frais, règlement, preuves : ce qui se joue entre voisins du 18e',
    paras: [
      '**Celui qui subit n’est pas toujours celui qui paie.** Si l’oiseau dort sur votre balcon, l’entretien vous revient en tant qu’occupant, comme le prévoit la liste des réparations locatives. S’il se pose sur une corniche ou un toit, la copropriété prend le relais. Le propriétaire bailleur, lui, donne son accord avant tout trou dans un mur.',
      '**Peut-on faire payer le voisin qui nourrit ?** Nous ne sommes pas juristes, et nous ne vous promettrons pas un remboursement. En revanche, vous pouvez constituer un dossier simple : dates, photos du dépôt de nourriture, courrier au syndic, copie de l’article 120. Dans l’espace public, c’est la Ville de Paris qui verbalise. Dans la cour, le syndic fait respecter le règlement de l’immeuble.',
      '**Pour un dépigeonnage commun**, le plus simple est de réunir les étages touchés avant de demander un chiffrage. Un seul déplacement, une seule teinte de filet, une seule date. Chacun règle sa part ou le syndic la répartit. Les principes sont détaillés dans [notre guide location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon voisin nourrit les pigeons à Paris 18e : que puis-je faire concrètement ?', a: 'Parlez-lui d’abord, en décrivant votre gêne plutôt que sa faute. Sans effet, écrivez au syndic ou au bailleur en citant l’article 120 du règlement sanitaire. Gardez des photos datées. En parallèle, protégez votre rebord, car un courrier n’éloigne aucun oiseau.' },
    { q: 'Quelle amende risque une personne qui donne du pain aux pigeons ?', a: 'La Ville de Paris annonce **135 €**. L’interdiction ne vise pas seulement les trottoirs : elle concerne aussi les cours et les autres endroits d’un immeuble où ce dépôt attire les oiseaux.' },
    { q: 'Je nourris les oiseaux de mon balcon à Montmartre : ai-je le droit de garder une mangeoire ?', a: 'Si les graines attirent des pigeons, vous tombez sous l’interdiction, même en pensant aux mésanges. Retirez-la, puis ramassez les restes le soir. Un balcon planté accueille les petits oiseaux sans distribuer de repas.' },
    { q: 'Le métro aérien de Barbès est-il responsable des pigeons de ma façade ?', a: 'Un viaduc peut offrir des abris, mais il n’est pas la seule explication et nous n’y intervenons pas. Si vous constatez une accumulation sous l’ouvrage, signalez-la à la Ville. Chez vous, la solution reste la même : supprimer le point de pose.' },
    { q: 'À quel prix commence un dépigeonnage dans le 18e ?', a: 'Un appui, un rebord ou un balcon se protège **dès 150 € TTC**, pose comprise. Au-delà, nous regardons la hauteur, la longueur et le chemin d’accès avant de vous remettre un montant écrit. [Voir les repères](/tarifs/pigeons).' },
    { q: 'Mon immeuble est en pente : comment accédez-vous à un toit de la butte ?', a: 'Nous étudions l’accès au moment du devis : par une lucarne, par un terrain voisin situé plus haut avec l’accord de son propriétaire, ou par nacelle si besoin. Une photo prise depuis la rue du dessus aide énormément.' },
    { q: 'Les pigeons salissent mon linge à la fenêtre sur cour : quelle protection choisir ?', a: 'Le problème se trouve au-dessus du fil à linge, sur l’appui ou la canalisation où l’oiseau se tient. Quelques pics à cet endroit protègent tout ce qui pend en dessous. Si les perchoirs sont partout, un filet de cour devient plus logique.' },
    { q: 'Je tiens un commerce près du marché de la Goutte-d’Or : comment garder mon auvent propre ?', a: 'Équipez le dessus de l’enseigne et les supports du store, puis fermez vos bacs de déchets. Un sol lavé après la fermeture supprime le repas du matin suivant. Nous pouvons réaliser la pose un jour où vous ne travaillez pas.' },
    { q: 'Un bailleur social de la Chapelle peut-il refuser que je pose un filet ?', a: 'Il doit donner son accord pour une fixation, et il peut fixer des conditions : teinte, matériel, entreprise. Envoyez-lui notre devis avec la photo. Si plusieurs locataires ont la même demande, faites-la ensemble.' },
    { q: 'Que faire d’un bébé pigeon tombé sur le trottoir ?', a: 'Un jeune couvert de plumes apprend peut-être à voler, ses parents ne sont pas loin. Éloignez chiens et vélos, observez. S’il saigne ou ne réagit pas, appelez un centre de soins de la faune sauvage. Ne lui donnez pas de pain.' },
    { q: 'Au bout de combien de temps des œufs deviennent-ils des pigeons volants ?', a: 'La couvaison dure 16 à 19 jours. Les petits commencent à voler vers cinq semaines. Prévoyez donc un peu moins de deux mois entre la ponte et la libération du balcon, puis une pose tout de suite après.' },
    { q: 'Pourquoi les pigeons reviennent-ils après chaque nettoyage ?', a: 'Parce que le lavage efface la trace, pas l’intérêt du lieu. Le biset peut reprendre le même emplacement pour nicher. Il faut nettoyer et fermer dans la même visite, ou du moins à quelques jours d’écart.' },
    { q: 'Les pics sont-ils cruels ?', a: 'Non, à condition d’être bien posés. L’oiseau les voit et renonce à atterrir. Ils ne servent ni à piéger ni à punir. Nous retirons les vieux modèles tordus, qui, eux, peuvent accrocher une patte.' },
    { q: 'Vinaigre, poivre, ail : les recettes de voisins fonctionnent-elles ?', a: 'Elles occupent la conversation, guère plus. L’odeur s’en va à la première averse, et certains mélanges attaquent la pierre ou le zinc. Quant aux produits toxiques, ils sont à bannir : ils tuent sans choisir et vous exposent à des poursuites.' },
    { q: 'Des fientes sur le rebord de la chambre de mon bébé : dois-je m’inquiéter ?', a: 'Une trace fraîche, essuyée avec un linge mouillé et des gants, pose peu de problème. S’il s’agit d’une couche sèche, laissez la fenêtre close et faites-la retirer à l’humide. Notre article sur [les dangers des fientes](/blog/fientes-de-pigeon-dangers-nettoyage) donne les gestes.' },
    { q: 'Mes boutons viennent-ils des pigeons ?', a: 'C’est possible si un vieux nid touche la fenêtre, car il peut abriter des acariens. Mais ne concluez pas trop vite : dans un appartement, vérifiez aussi le lit. Notre page [punaises de lit à Paris 18e](/punaises-de-lit/paris-18) montre les signes à chercher.' },
    { q: 'Dois-je être présent pendant les travaux ?', a: 'Pour un balcon, oui, puisque l’on passe par chez vous. Pour le dépigeonnage d’une cour ou d’une toiture, le gardien ou une personne désignée par le syndic peut nous ouvrir.' },
    { q: 'Un filet de balcon est-il gênant pour un chat ?', a: 'Il est prévu pour des oiseaux, pas pour retenir un chat qui saute ou qui mord. Signalez-nous l’animal avant le devis. Nous vous dirons ce que la pose permet et ce qu’elle ne garantit pas.' },
    { q: 'Quelles communes et quels arrondissements couvrez-vous autour du 18e ?', a: 'Les [pigeons à Paris 9e](/depigeonnage/paris-9), à [Paris 10e](/depigeonnage/paris-10), à [Paris 17e](/depigeonnage/paris-17) et à [Paris 19e](/depigeonnage/paris-19). Au nord, nous nous déplaçons à Saint-Ouen-sur-Seine, Saint-Denis et Aubervilliers.' },
    { q: 'Quelles informations préparer avant d’appeler ?', a: 'L’étage, l’endroit sali, la présence d’un nid, et ce que vous savez du nourrissage. Deux photos suffisent, envoyées sur WhatsApp au **07 68 07 72 19**. Le devis est gratuit, et rien ne se décide sans vous.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('18e arrondissement de Paris', 'quartiers, relief, métro aérien, voies ferrées'),
    wiki('Vigne de Montmartre', 'Clos-Montmartre planté en 1933'),
    wiki('Jardins d’Éole', 'superficie, quartier de la Chapelle'),
    PARIS_PIGEONS,
    RSD_120,
    SP_NOURRIR,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons à Paris 18e (75018) sans se brouiller avec l’immeuble',
      points: [
        '**Cherchez le repas** : pain, graines, bac ouvert, gamelle posée dehors.',
        '**Cherchez le dortoir** : il est juste au-dessus des coulures.',
        '**Parlez avant d’écrire**, et écrivez avant de vous fâcher.',
        '**Nourrir est interdit** : article 120, amende de 135 € à Paris.',
        '**Œufs présents** : personne n’y touche, ni vous ni le voisin.',
        '**Pose groupée** : plusieurs étages, une seule visite.',
        '**150 € TTC, premier prix** pour un rebord ou un balcon, pose comprise et garantie un an ([détails](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Densité, logements vacants, règlement, amende : chaque donnée de cette page renvoie à un organisme public ou à une encyclopédie, en bas de page. Envie de voir plutôt que de lire ? Voici [un balcon traité et refermé](/blog/depigeonnage-balcon-filet-nettoyage), étape après étape.',
    interventionNote: 'Un oiseau minuscule entre et sort d’un trou de façade ? Peut-être un moineau ou un martinet, protégés par la loi avec leur nid. Nous ne fermons pas ces cavités. Pour nommer l’animal, essayez [l’outil d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Traitement anti-pigeons dans le 18e : cinq solutions, et ce qu’en diront les voisins',
      intro: 'Une protection se choisit aussi en fonction de ceux qui la verront chaque matin. Voici les techniques que nous posons, avec l’objection possible et notre réponse.',
      items: [
        { t: 'Les pics, « c’est agressif »', x: 'Vus de près, un peu. Vus du trottoir, ce sont de fines tiges en **inox** qui s’effacent. Ils gardent leur utilité sur un appui, une enseigne, un tuyau horizontal, et demandent très peu d’entretien.' },
        { t: 'Le filet, « on va vivre en cage »', x: 'Tendu contre l’ouverture, il cesse d’attirer l’œil en quelques jours. Il protège un balcon ou une **cour entière**, y compris du ramier. La teinte se choisit avec la copropriété, en regardant la façade de loin.' },
        { t: 'Le fil, « ça ne tiendra jamais »', x: 'Il ne cherche pas à arrêter l’oiseau, il lui retire son équilibre. Sur une rambarde ouvragée ou un faîtage court, c’est l’option la moins visible. Elle réclame une tension juste, à revoir si le support bouge.' },
        { t: 'Le grillage, « et s’ils sont dedans ? »', x: 'Bonne question, que nous nous posons toujours. On inspecte les combles, on attend l’envol si une nichée s’y trouve, puis on ferme. L’air continue de circuler.' },
        { t: 'Le nettoyage, « on l’a déjà fait »', x: 'Peut-être au balai, ce qui met la poussière en suspension. Le nôtre se fait mouillé, protégé et suivi d’une désinfection. Sans cette base, tout **traitement** posé par-dessus vieillit mal.' },
      ],
    },
    pourquoi: {
      titre: 'Une équipe de dépigeonnage pour le 18e qui sait aussi sonner chez le voisin',
      items: [
        { t: 'Neutre dans les querelles', x: 'Nous constatons où les oiseaux se posent, sans désigner de coupable. Notre devis de dépigeonnage parle du bâtiment, pas des personnes.' },
        { t: 'À l’aise avec le relief', x: 'Escaliers, cours en contrebas, toits décalés : l’accès est étudié au devis, nacelle si besoin.' },
        { t: 'Un document que l’on peut montrer', x: 'Le devis décrit l’endroit et le matériel. Le syndic ou le bailleur comprend la demande sans être venu sur place.' },
        { t: 'Zéro capture, zéro poison', x: 'Même quand l’immeuble entier le réclame. L’oiseau s’en va parce que l’endroit ne lui sert plus.' },
        { t: 'Un tarif égal pour tous les jours', x: 'Un rendez-vous le samedi, quand tout le monde est là pour ouvrir, coûte autant qu’un mardi.' },
        { t: 'Une pose suivie', x: 'Un an de garantie. Si le couple a trouvé un passage par le balcon d’à côté, on regarde aussi celui d’à côté.' },
      ],
    },
    attente: {
      titre: 'D’ici notre passage dans le 18e : calmer les oiseaux et les esprits',
      faire: [
        'Coller dans le hall un mot **sans nom ni reproche**.',
        'Ramasser les restes de nourriture **avant la nuit**.',
        'Décrocher le linge sous le **perchoir repéré**.',
        'Enlever chaque jour les **tiges sèches** d’un nid pas encore commencé.',
        'Écrire à la date du jour **ce que vous observez**.',
      ],
      eviter: [
        'Accuser quelqu’un **sans l’avoir vu**.',
        'Lancer des **projectiles** ou de l’eau sur les oiseaux.',
        'Répandre du **poivre ou de la javel** sur la pierre.',
        'Retirer une couvée, **même à la demande de tous**.',
        'Monter sur un **parapet glissant** pour atteindre une fiente.',
      ],
      note: 'Si le bruit vient d’un plafond et non de la fenêtre, le locataire a peut-être quatre pattes. Voyez [reconnaître un animal au bruit](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Dans le 18e, le coût d’un dépigeonnage se partage bien : plus il y a de logements concernés sur une même façade, moins chaque foyer supporte de frais de déplacement et d’accès.',
    garantie: {
      titre: 'Après la pose : garantie un an et suivi du bon voisinage',
      paras: [
        'La première semaine est instructive. Privés de leur place, les oiseaux essaient la suivante : l’appui du palier, le store du commerçant. Dites aux voisins que c’est attendu et demandez-leur de **noter l’endroit**. Si nos attaches ont laissé un passage, nous revenons les ajuster dans l’année. Si un autre logement est désormais visé, il pourra être protégé à son tour.',
        'Pensez aussi au nourrissage, qui reprend parfois après une trêve. Une coupelle réapparue sur une fenêtre ramène du monde en quelques jours, et ce monde teste toutes les protections du quartier. Le filet tiendra. Votre patience, peut-être moins : ressortez l’**affichette**, elle a déjà servi.',
      ],
    },
    pros: {
      titre: 'Marchés, restaurants, bailleurs du 18e : protéger sans déplacer le problème',
      intro: 'Un professionnel a une double responsabilité : garder son lieu propre, et ne pas offrir le couvert aux oiseaux qui dormiront chez les riverains.',
      items: [
        { t: 'Restaurants de la butte', x: 'Tables dehors, foule, miettes : on protège les poutres de pergola et les enseignes, on débarrasse vite, on couvre les corbeilles à pain.' },
        { t: 'Épiceries et primeurs', x: 'Un cageot laissé sur le trottoir vaut une invitation. Bacs fermés, sol rincé et pics au-dessus de l’étal forment un tout.' },
        { t: 'Bailleurs et gestionnaires', x: 'Nous classons les façades selon le nombre de logements touchés, puis proposons un phasage par cage d’escalier. Voir l’offre pour [les copropriétés et syndics](/professionnels/coproprietes).' },
        { t: 'Salles de spectacle et hôtels', x: 'Marquise, entrée du public, terrasse des loges : la pose se fait hors des heures d’ouverture, avec un passage protégé. Les autres secteurs sont sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Vivre sans pigeons dans un immeuble du 18e : cinq règles de palier',
      items: [
        { t: 'Un local à poubelles fermé', x: 'Couvercles rabattus, sacs noués, porte tirée. Le festin d’une cour commence avec un bac qui déborde le dimanche.' },
        { t: 'Une nappe secouée à l’intérieur', x: 'Par la fenêtre, les miettes atterrissent chez quelqu’un, et les oiseaux derrière elles. Au-dessus de l’évier, elles ne dérangent personne.' },
        { t: 'Un regard sur les logements vides', x: 'Un appartement en travaux ou en attente de locataire devrait être visité, balcon compris. Le gardien ou le propriétaire peut s’en charger.' },
        { t: 'Un point à l’assemblée', x: 'Deux minutes par an sur les corniches et les gouttières coûtent moins qu’un ravalement. Notez les endroits qui se salissent en premier.' },
        { t: 'Un accueil des nouveaux', x: 'Glissez la règle du nourrissage dans le mot de bienvenue. Dite à l’arrivée, elle passe pour une information. Dite après l’incident, pour un reproche.' },
      ],
    },
    urgence: {
      titre: 'Pigeons à Paris 18e (75018) : quand la gêne devient une urgence',
      paras: [
        'Une bouche d’aération de cuisine obstruée par des brindilles, des marches couvertes de fientes humides dans une rue en pente, un oiseau qui se débat dans un fil, un plafond qui goutte sous un chéneau plein : appelez, c’est une **urgence**. Éloignez les enfants, posez un obstacle visible devant la zone, et informez les voisins du dessous.',
        'Le **07 68 07 72 19** répond du lundi au dimanche. Une dispute au sujet d’une coupelle de graines n’entre pas dans cette catégorie, mais nous vous conseillerons quand même. En urgence, nous parons au plus gênant, et le traitement complet suit une fois l’accès vérifié. Aucune majoration le soir ni le week-end.',
      ],
    },
    mairieNote: 'La **mairie du 18e** ne peut pas nettoyer une cour ni arbitrer une querelle de palier. Un nourrissage dans la rue ou un square se signale à la **Ville de Paris** ; dans l’immeuble, adressez-vous au **syndic** ou au **bailleur**. Le métro aérien dépend de son propre gestionnaire.',
  },
}

export default fiche
