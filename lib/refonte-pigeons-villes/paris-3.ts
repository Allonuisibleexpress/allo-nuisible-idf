// Dépigeonnage à Paris 3e (26/12/2026). Angle : hôtels anciens et cours du Marais, obtenir le bon accord avant la bonne pose.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-3.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75103', 'Paris 3e Arrondissement')
const INSEE = { label: 'Insee, dossier complet, 3e arrondissement de Paris (75103), période d’achèvement des résidences principales, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75103' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Dans une cour du haut Marais, le pigeon n’a demandé la permission à personne. Vous, si. À qui appartient cette corniche ? Qui signe pour ce toit ? Notre dépigeonnage à Paris 3e commence par ces réponses, puis vient la pose : nette, durable, et acceptée par tout l’immeuble.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 3e (75003) : la cour d’abord, l’accord ensuite, la pose enfin',
    paras: [
      'Un filet retiré trois semaines après son installation, parce que personne n’avait prévenu la copropriété : voilà ce que nous voulons vous éviter. Une **société de dépigeonnage** ne devrait pas se contenter de tendre une maille. Elle doit aussi vous dire quels murs sont à vous, lesquels sont à tous, et qui peut dire oui. Dans un ancien hôtel particulier partagé en appartements, la réponse n’est pas toujours celle que l’on croit.',
      'Le 3e, ou arrondissement **du Temple**, serre **32 179 habitants** sur 1,17 km². Derrière une porte cochère, on découvre une première cour, parfois une deuxième, un escalier de service, une remise. Chaque façade intérieure a ses appuis, ses tuyaux, ses auvents. L’oiseau, lui, ne voit ni lots ni cloisons : il voit un seul grand abri de pierre, fermé au vent.',
      'Notre base est à **Saint-Maurice**. Nous travaillons sept jours sur sept, et un rendez-vous du samedi ne coûte pas plus cher. Si la visite révèle autre chose, nous vous orientons : des passages de rongeurs au pied du mur mènent à la page [dératisation à Paris 3e](/deratisation/paris-3) ; un logement encombré jusqu’au balcon demande un [nettoyage Diogène à Paris 3e](/nettoyage-diogene/paris-3) avant toute protection.',
    ],
  },
  chiffres: [
    { valeur: '13 132', texte: 'résidences principales du 3e datent d’avant 1919, soit plus des deux tiers. Des murs anciens, donc des reliefs, et des supports à ménager.', source: INSEE },
    { valeur: '27 515', texte: 'habitants au km² : dans une cour du 3e, une décision prise par un seul étage se voit depuis tous les autres.', source: GEO },
    { valeur: '16 à 19 jours', texte: 'de couvaison chez le pigeon biset. Une réunion de copropriété se prépare plus lentement qu’un œuf n’éclôt.', source: WIKI_BISET },
    { valeur: '3 espèces', texte: 'de pigeons vivent à Paris : le biset, le ramier et le colombin. La première aime les façades, et c’est elle que visent les protections décrites plus bas.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Paris 3e : de la cour d’honneur à la halle de fer',
    intro: 'Pour chaque lieu, nous répondons à deux questions : où l’oiseau peut-il s’installer, et à qui faut-il parler avant d’intervenir ?',
    zones: [
      {
        nom: 'Les Archives et les grands hôtels',
        texte: 'Colonnade, balustrade, toits d’ardoise : l’**hôtel de Soubise** donne la mesure de ce que ce quartier conserve. Les hôtels plus modestes des alentours peuvent reprendre les mêmes éléments, avec des appartements ou des bureaux derrière. Le dessus d’une colonnade est plat, profond et peu visité. Y intervenir suppose l’**accord du propriétaire des murs** et un matériel qui se retire sans laisser de trace.',
        photo: photoVille('paris-3', 'hotel-de-soubise.jpg', 'La cour d’honneur de l’hôtel de Soubise, sa colonnade en fer à cheval et sa pelouse plantée d’ifs taillés', 'L’**hôtel de Soubise** : le dessus d’une colonnade forme une longue terrasse que l’on ne voit que d’en haut.', 'Chatsam', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Hotel_de_Soubise_cour_d%27honneur_1.JPG'),
      },
      {
        nom: 'La rue de la Perle et ses toits d’ardoise',
        texte: 'Portail, fronton sculpté, combles hauts : l’**hôtel Libéral Bruant** résume un type de bâtiment que l’on croise dans le Marais. Le danger se cache dans la partie haute. Une ardoise partie, un volet de lucarne qui bat, et le comble devient un pigeonnier discret. Avant de fermer, on visite, lampe en main, pour s’assurer qu’aucun jeune ne se trouve dessous. Le syndic autorise l’accès, l’occupant du dernier étage ouvre la trappe.',
        photo: photoVille('paris-3', 'hotel-liberal-bruant.jpg', 'Le fronton sculpté, les toits d’ardoise et le portail de l’hôtel Libéral Bruant, rue de la Perle', 'L’**hôtel Libéral Bruant** : le fronton attire l’œil, le comble attire l’oiseau.', 'Ralf.treinen', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_hotel_liberal_bruant.jpg'),
      },
      {
        nom: 'Le marché des Enfants-Rouges et la rue de Bretagne',
        texte: 'Créé en **1615**, ce marché couvert mêle étals et stands de cuisine. Sous une halle, les poutrelles donnent une vue plongeante sur les assiettes. Aux abords, **rue de Bretagne**, les immeubles prennent le relais avec leurs balcons et leurs stores. Le marché dépend de son gestionnaire. Chez les commerçants et les riverains, en revanche, une protection peut se décider vite, dès que le bailleur a donné son feu vert.',
        photo: photoVille('paris-3', 'marche-des-enfants-rouges.jpg', 'L’intérieur du marché couvert des Enfants-Rouges', 'Le **marché des Enfants-Rouges** : charpente légère en haut, repas en bas, tout ce qu’un pigeon demande.', 'Popolon', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_III-March%C3%A9_des_Enfants-Rouges.jpg'),
      },
      {
        nom: 'Le Carreau du Temple',
        texte: 'Fonte, briques et verre composent l’ancienne halle du **Carreau du Temple**, aujourd’hui lieu d’événements. En face, des immeubles habités, dont les fenêtres hautes peuvent donner sur la grande toiture. C’est un poste d’observation utile : depuis chez vous, vous verrez si des oiseaux se rassemblent le soir, et à quel endroit ils se posent. Notez l’heure et l’endroit. Ces deux indications valent mieux qu’une description de la gêne, et elles aident chacun à agir **sur son propre bâtiment**.',
        photo: photoVille('paris-3', 'halle-carreau-du-temple.jpg', 'Verrières cintrées et colonnes de fonte de l’ancien marché couvert du Carreau du Temple, un arbre devant', 'La halle du **Carreau du Temple** : ses riverains ont une vue de choix pour repérer d’éventuelles allées et venues.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Halles_Carreau_Temple_-_Paris_III_(FR75)_-_2026-05-30_-_2.jpg'),
      },
      {
        nom: 'Sainte-Avoie et les Arts-et-Métiers',
        texte: 'On entre par un porche voûté, on longe une lanterne, et la rue disparaît. Le **passage Sainte-Avoie** illustre ces cours pavées où un simple tuyau horizontal sert de banc. Vers les Arts-et-Métiers, ateliers et commerces de gros se partagent les rez-de-chaussée. Le perchoir peut se trouver chez l’un, la salissure chez l’autre. Nous proposons de réunir les deux autour d’une même photo **avant de parler d’argent**.',
        photo: photoVille('paris-3', 'passage-sainte-avoie.jpg', 'Le porche voûté, les lanternes et la cour pavée plantée d’arbustes du passage Sainte-Avoie à Paris 3e', 'Le **passage Sainte-Avoie** : une cour calme, des arbustes, des murs clairs où la moindre trace se remarque.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Passage_Sainte_Avoie_-_Paris_III_(FR75)_-_2021-06-16_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Biset, ramier, nid ou dépôt : ce que vous avez vu dans votre cour du 3e',
    intro: 'Avant d’écrire au syndic, nommez correctement ce que vous signalez. Votre message sera pris plus au sérieux, et la réponse plus rapide.',
    items: [
      {
        nom: 'Vous avez vu un pigeon gris sur une corniche',
        texte: 'C’est un **biset**, l’oiseau urbain par excellence. Ses plumes du cou changent de couleur selon la lumière, du vert au violet. Dans la nature, une paroi rocheuse lui suffit ; en ville, une cour de pierre la remplace. Il peut retrouver son nid d’une ponte à la suivante, d’où l’inutilité des battements de mains à la fenêtre.',
        photo: { ...PH_BISET, legende: 'Deux **bisets** au sol : suivez-les du regard, ils vous mèneront à leur corniche.' },
      },
      {
        nom: 'Vous avez vu un gros pigeon au col blanc',
        texte: 'Voici le **ramier**, plus corpulent, la poitrine couleur vieux rose. Un jardin d’hôtel particulier, un arbre de cour ou un square lui servent de domaine. Il lui arrive aussi de bâtir dans une jardinière. Son nid jouit de la même protection. Une corniche garnie de pics ne l’empêchera pas de gagner l’arbre d’à côté.',
        photo: { ...PH_RAMIER, legende: 'Chez le **ramier**, l’adulte porte la tache claire ; les deux jeunes, pas encore.' },
      },
      {
        nom: 'Vous avez vu des brindilles',
        texte: 'Penchez-vous sans toucher. Des tiges et rien d’autre : le couple hésite, et vous pouvez encore dégager la place. Un œuf ou deux : la situation bascule, car **la loi interdit d’y toucher**. Mettez ce délai à profit. Il laisse le temps de réunir les signatures et de commander un filet à la bonne dimension.',
        photo: { ...PH_NID, legende: 'Un **nid garni** : le délai qu’il impose peut servir à obtenir l’accord de l’immeuble.' },
      },
      {
        nom: 'Vous avez vu une croûte blanche',
        texte: 'Mesurez-la du regard. Quelques gouttes fraîches s’enlèvent avec un papier mouillé. Une **plaque dure**, sur un auvent ou une remise, indique une occupation ancienne. Elle ne doit ni être grattée ni être secouée à sec : sa poussière peut porter la bactérie de l’ornithose, une infection des poumons. Laissez les enfants jouer ailleurs jusqu’au nettoyage.',
        photo: { ...PH_FIENTES, legende: 'Une **croûte de fientes** sur un mur : signalez-la avec sa taille, sans la gratter.' },
      },
    ],
  },
  local: {
    titre: 'Dans une cour du Marais, le bon accord vaut autant que la bonne protection',
    paras: [
      'Prenons un filet de cour. Il s’accroche sur quatre murs, qui peuvent dépendre de deux immeubles. Il passe devant des fenêtres dont les habitants n’ont rien demandé. Il se verra depuis l’escalier. Sans consultation, la pose réussit et le voisinage se fâche. Avec un plan simple, une photo et une **teinte choisie ensemble**, la même pose devient un projet commun. Le traitement est identique, seule la préparation change.',
      'Tout ne passe pas devant une assemblée. Quelques pics sur un appui, côté cour, relèvent parfois d’une simple information au syndic ; un ouvrage visible depuis la rue, non. Le **règlement de copropriété** donne la règle, et il vaut mieux le lire avant de percer. Si la façade bénéficie d’une protection patrimoniale, une autorisation distincte peut être exigée. Nous ne la délivrons pas, mais notre descriptif vous aide à la demander.',
      'Le mur a aussi son mot à dire. Un moellon enduit, un pan de bois, une pierre de taille ne reçoivent pas la même cheville, et une colle qui convient à l’acier peut marquer un calcaire. Le 3e garde des bâtiments très anciens, dont une maison de 1407. Sur de tels supports, nous préférons nous appuyer sur **un élément récent**, garde-corps, cadre de store ou descente métallique, quand il est assez solide.',
      'Et pendant que l’on discute ? L’oiseau construit. C’est pourquoi nous conseillons d’avancer sur deux chemins à la fois : écrire au syndic le jour où l’on voit les premières brindilles, et **retirer celles-ci** tant qu’aucun œuf n’est là. Une cour surveillée pendant la discussion reste une cour libre le jour de la pose.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage à Paris 3e (75003) : de la première photo à la cour refermée',
    etapes: [
      { t: 'Situer', x: 'Vous nous dites où vous êtes : quelle cour, quel étage, quel statut. Un balcon ou un rebord accessible peut être chiffré sur photo, **à partir de 150 € TTC** avec la pose. Pour une cour entière, une corniche ou des combles, nous établissons un devis gratuit ; nos [prix pour les pigeons](/tarifs/pigeons) expliquent pourquoi.' },
      { t: 'Faire valider', x: 'Le devis nomme l’endroit, la protection, sa couleur, ses points d’attache. Vous le remettez au **propriétaire** ou au syndic. Si l’on vous pose une question technique, transmettez-la-nous, nous y répondons.' },
      { t: 'Assainir', x: 'Les gravats de fientes et de plumes sont mouillés puis ramassés, protections individuelles portées. Dans une cour fermée, où l’air circule peu, cette précaution compte double. On finit par une **désinfection** et un temps de séchage.' },
      { t: 'Installer et montrer', x: 'Filet, pics, câble ou grillage prennent leur place. Nous vous montrons ensuite les attaches et le point à surveiller. La pose est **garantie douze mois** : si l’oiseau passe quand même, nous revenons corriger.' },
    ],
  },
  cas: {
    titre: 'Cour, comble, colonnade : cinq situations du 3e où l’exterminateur ne servirait à rien',
    cas: [
      { t: 'Le filet refusé', x: 'Imaginons un copropriétaire qui installe une maille noire sur sa loggia, sans prévenir. Le conseil syndical exige son retrait. Nous reprendrions le dossier à zéro : une couleur proche de l’enduit, un dessin de l’emplacement, puis une demande écrite. Le filet revient, cette fois avec l’accord de tous.' },
      { t: 'La remise au fond de la cour', x: 'Situation type : un toit bas, des tuiles soulevées, des vélos couverts de blanc. Les usagers se plaignent, personne n’ose ouvrir. Après visite, la charpente est vide. Nettoyage humide, tuiles signalées au couvreur, grillage sur la baie, et les vélos rentrent.' },
      { t: 'Deux immeubles, une corniche', x: 'Supposons une moulure qui file d’une façade à l’autre. Le numéro pair veut agir, l’impair n’est pas gêné. Équiper une moitié pousserait simplement les oiseaux chez l’indifférent, qui cesserait de l’être. Un même document adressé aux deux syndics évite cette étape.' },
      { t: 'Le bureau dans un ancien salon', x: 'Moulures, parquet, grandes fenêtres, et un balcon que personne n’utilise. Dans ce cas imaginé, l’entreprise est locataire. Elle entretient, le bailleur autorise. Un câble au-dessus du garde-corps suffit, et le balcon peut servir de nouveau à la pause de midi.' },
      { t: 'L’escalier ouvert aux quatre vents', x: 'Une baie sans vitre éclaire l’escalier de service, un couple y dort sur un tuyau. Fermer totalement priverait la cage d’air. Une maille rigide dans un cadre laisse passer la lumière et la ventilation, et le tuyau est nettoyé dans la même visite.' },
    ],
  },
  quiPaie: {
    titre: 'Qui dit oui, qui paie ? Le dépigeonnage en copropriété dans le 3e',
    paras: [
      '**Chez vous, à l’intérieur de vos limites.** Le locataire nettoie son balcon et garde l’évacuation libre : cela fait partie des réparations locatives décrites par Service-public.fr. Pour une protection vissée, il écrit au bailleur. Un propriétaire occupant, lui, consulte le règlement de l’immeuble avant de toucher à l’extérieur de sa fenêtre.',
      '**Dans la cour et sur les toits.** Ces parties sont en principe communes. La demande va au syndic, et la dépense se partage selon les règles de la copropriété. Un dossier court passe mieux : une photo du perchoir, une photo du dégât, un devis. Les immeubles gérés à plusieurs trouveront des repères sur notre page [copropriétés et gestionnaires](/professionnels/coproprietes).',
      '**Quand un habitant nourrit les oiseaux.** Aucune autorisation ne permet de laisser du grain dans une cour : l’article 120 du règlement sanitaire départemental l’interdit. Un rappel affiché, sans nommer personne, désamorce la querelle. Pour la location, la vente ou le partage des charges, voyez aussi [nuisibles : qui règle la facture](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Faut-il l’accord du syndic pour un filet anti-pigeons à Paris 3e ?', a: 'Dès que le filet se voit de l’extérieur ou s’accroche à un mur commun, oui. Adressez-lui le devis, la teinte prévue et une photo de l’emplacement. Pour de petits pics côté cour, demandez quand même : une ligne écrite évite un démontage.' },
    { q: 'Ma cour du Marais est partagée entre deux copropriétés : qui commande ?', a: 'Chacune décide pour ses murs. Le plus simple consiste à envoyer le même devis aux deux syndics, avec une répartition proposée. Si l’une des deux refuse, nous étudions une pose limitée à votre côté, en vous disant ce que l’on perd en efficacité.' },
    { q: 'Les travaux sont-ils possibles sur un hôtel particulier protégé ?', a: 'Oui, sous réserve des autorisations. Le propriétaire se renseigne auprès des services compétents avant la pose. Nous proposons des solutions réversibles, qui s’appuient sur des éléments existants plutôt que sur la pierre sculptée.' },
    { q: 'Quel budget pour un dépigeonnage dans le 3e ?', a: 'Le dépigeonnage d’un appui ou d’un balcon se fait **dès 150 € TTC**, matériel et pose compris. Le traitement d’une cour demande un relevé, car il faut connaître ses dimensions et ses points d’attache. Le devis reste gratuit, que vous donniez suite ou non ([voir la page tarifs](/tarifs/pigeons)).' },
    { q: 'J’habite rue de Bretagne, au-dessus d’un store : est-ce lui le problème ?', a: 'Regardez où tombent les fientes. Si elles sont sur le store, le perchoir est au-dessus, donc peut-être chez vous. Si elles sont sur le trottoir devant, l’oiseau se tient sur le bord du store. Cette petite enquête dit qui doit agir.' },
    { q: 'Les pigeons du marché des Enfants-Rouges peuvent-ils nicher dans mon immeuble ?', a: 'Un marché nourrit, un immeuble loge. Rien n’oblige l’oiseau à choisir le vôtre si tous les recoins y sont fermés. Inspectez les endroits où personne ne passe : fenêtre d’escalier, local en étage, dessus de chaudière extérieure.' },
    { q: 'Une ardoise manque et des pigeons entrent dans le comble : que faire en premier ?', a: 'Ne la faites pas remplacer dans la journée. Il faut d’abord savoir si des oiseaux ou des jeunes sont à l’intérieur, au risque de les enfermer. Une visite tranche, puis le couvreur répare et nous protégeons les autres ouvertures.' },
    { q: 'Comment parler des pigeons en assemblée générale ?', a: 'Présentez le dépigeonnage en trois éléments : l’endroit exact, la conséquence, le prix. Une photo de gouttière bouchée convainc davantage qu’un long discours. Demandez l’inscription du point à l’ordre du jour, et joignez le devis pour que le vote porte sur une solution précise.' },
    { q: 'Le propriétaire refuse le filet : quelles solutions me restent ?', a: 'Tout ce qui ne se fixe pas dans le mur : ranger, occuper le balcon, supprimer les recoins, couvrir les bacs. Proposez aussi une variante moins visible, un câble par exemple. Un second devis change parfois la réponse.' },
    { q: 'Le colombin niche-t-il aussi dans le 3e ?', a: 'Le pigeon colombin fait partie des trois espèces présentes à Paris, mais nous n’avons aucune donnée pour cet arrondissement. Dans une cour, le biset reste l’hypothèse la plus simple. Envoyez une photo du cou et de l’aile si vous hésitez.' },
    { q: 'Peut-on poser une protection pendant que des jeunes sont au nid ?', a: 'Pas à cet endroit. Les petits doivent pouvoir être nourris et partir seuls, ce qui survient vers 35 à 37 jours pour les premiers vols. Rien n’empêche de préparer le reste, ou de protéger un autre mur éloigné du nid.' },
    { q: 'Un nid abandonné depuis l’an dernier doit-il rester en place ?', a: 'Non, s’il s’agit d’un nid de pigeon des villes et qu’il est réellement vide. Le laisser revient à garder une adresse ouverte. On le mouille, on le met en sac, on lave dessous. Le détail se trouve dans [comment retirer un nid du balcon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Les pics sont-ils adaptés à une balustrade ancienne ?', a: 'Pas toujours. Sur une main courante que l’on touche, ils gênent, et sur du fer forgé ils se fixent mal. Un câble porté par de petites tiges respecte mieux le dessin. On garde les pics pour les endroits inaccessibles à la main.' },
    { q: 'Mes voisins craignent que le filet piège des oiseaux : ont-ils raison ?', a: 'Le risque existe avec une maille lâche ou déchirée. Une maille tendue, sans poche ni ouverture, ne retient rien. Il faut donc une pose soignée et un regard de temps en temps. Si un oiseau s’y accroche, prévenez-nous sans attendre.' },
    { q: 'Est-il risqué de laisser des enfants jouer dans une cour salie ?', a: 'Une tache fraîche appelle surtout un lavage de mains. Un amas sec qui s’effrite doit être isolé, car on respire sa poussière. Prévenez le gardien, bloquez l’accès au coin concerné, et faites nettoyer à l’humide avant de rouvrir.' },
    { q: 'Quel équipement faut-il pour retirer des fientes anciennes ?', a: 'Des gants, une combinaison et un masque FFP2 au minimum, plus un pulvérisateur d’eau. Les personnes immunodéprimées ne s’en occupent pas. Au-delà d’une petite surface, passez la main ; notre article sur les [dangers des fientes](/blog/fientes-de-pigeon-dangers-nettoyage) précise pourquoi.' },
    { q: 'Faites-vous disparaître les pigeons du quartier ?', a: 'Non, et personne ne devrait le promettre. Nous rendons un lieu précis inutilisable pour eux. Le quartier garde ses oiseaux, votre cour retrouve ses pavés. C’est un résultat limité, mais il se mesure.' },
    { q: 'La mairie de Paris Centre peut-elle obliger un voisin à agir ?', a: 'Commencez par le syndic, puis par un courrier au propriétaire concerné. La Ville fait respecter l’interdiction de nourrir et peut être saisie d’un problème de salubrité. Elle ne remplace pas le propriétaire pour fermer un comble ou une fenêtre.' },
    { q: 'Quels arrondissements couvrez-vous près du 3e ?', a: 'Tous ceux qui le touchent : [Paris 4e](/depigeonnage/paris-4), [Paris 10e](/depigeonnage/paris-10), [Paris 11e](/depigeonnage/paris-11), ainsi que le 1er et le 2e. Pour le reste de l’Île-de-France, la page [dépigeonnage](/services/pigeons) vous renseignera.' },
    { q: 'Puis-je avoir un devis à présenter à ma copropriété du 3e ?', a: 'Oui, c’est même le meilleur usage à en faire. Envoyez vos photos au **07 68 07 72 19**, sur WhatsApp ou après un appel, en indiquant s’il s’agit d’une partie commune. Le devis est gratuit et rédigé pour être compris sans explication orale.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('3e arrondissement de Paris', 'quartiers, hôtels particuliers, maison de 1407, Paris Centre'),
    wiki('Marché des Enfants-Rouges', 'création en 1615'),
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
      titre: 'Pigeons à Paris 3e (75003) : sept points à cocher avant la pose',
      points: [
        '**À qui est le mur ?** Balcon privé, façade commune ou immeuble voisin.',
        '**Qui signe ?** Bailleur, syndic ou assemblée, selon la réponse précédente.',
        '**Le nid est-il vide ?** Sinon la pose attend, la loi est claire.',
        '**Le support est-il ancien ?** On préfère une fixation que l’on peut retirer.',
        '**La teinte est-elle choisie ?** Un filet accepté est un filet qui reste.',
        '**Le dépôt est-il sec ?** De l’eau d’abord, un masque toujours.',
        '**Le budget est-il connu ?** Dès 150 € TTC pour un balcon ou un rebord, sur devis au-delà ([nos prix](/tarifs/pigeons)).',
      ],
    },
    barometre: 'L’âge des logements vient de l’Insee, la biologie du biset d’une encyclopédie, les espèces parisiennes de la Ville. Les liens sont en fin de page. À joindre à un message au syndic : [ce chantier de balcon, avant et après le filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un trou de vieux mur peut loger un moineau ou un martinet, tous deux protégés. Nous ne bouchons jamais une cavité sans savoir qui l’utilise. L’outil [quel nuisible ai-je chez moi](/identifier-nuisible) donne une première réponse, une photo la confirme.',
    methodes: {
      titre: 'Quel traitement anti-pigeons présenter à votre immeuble du 3e ?',
      intro: 'Voici les cinq options, avec la question que votre voisin ne manquera pas de poser. Autant préparer la réponse.',
      items: [
        { t: 'Le filet de cour', x: '« Vais-je le voir de ma fenêtre ? » Oui, un peu. La maille fine se fait oublier si sa couleur est bien choisie. En échange, toutes les façades de la cour sont protégées à la fois.' },
        { t: 'Le filet de balcon', x: '« Est-ce que cela dépasse ? » Non, il reste dans l’ouverture, tenu par un câble périphérique. Il se retire en cas de ravalement, puis se remet en place.' },
        { t: 'Les pics en inox', x: '« Est-ce cruel ? » Leur rôle est d’encombrer, pas de percer. Ils conviennent aux appuis, aux dessus d’auvent et aux tuyaux horizontaux, sur un support lavé.' },
        { t: 'Le câble tendu', x: '« Cela abîme-t-il la balustrade ? » Les petits supports se serrent ou se collent selon la matière. C’est l’option la plus légère à l’œil, pour les reliefs exposés.' },
        { t: 'Le grillage de comble', x: '« Et l’aération ? » Elle est conservée. La maille remplace le vide par une barrière, après contrôle de l’intérieur et nettoyage humide du plancher.' },
      ],
    },
    pourquoi: {
      titre: 'Une équipe de dépigeonnage qui sait travailler dans les cours du 3e',
      items: [
        { t: 'Un devis qui se lit à voix haute', x: 'Pas de jargon : l’endroit, l’objet, la couleur, le prix. Un conseil syndical peut le comprendre en deux minutes.' },
        { t: 'Des poses que l’on peut défaire', x: 'Quand le mur l’exige, nous cherchons l’attache qui se démonte. L’immeuble garde sa liberté.' },
        { t: 'Le calme de la cour', x: 'Une cour résonne. Un perçage s’y entend à tous les étages : prévenez les voisins de la date de pose.' },
        { t: 'Le droit respecté', x: 'Nid occupé, espèce protégée, mur d’autrui : trois raisons de s’arrêter, et nous nous arrêtons.' },
        { t: 'Un tarif égal toute la semaine', x: 'Se réunir un samedi matin pour ouvrir une remise ne coûte rien de plus.' },
        { t: 'Un oiseau épargné', x: 'Pas de capture, pas de poison. Il change de rebord, et vous gardez bonne conscience.' },
      ],
    },
    attente: {
      titre: 'En attendant l’accord de la copropriété du 3e : que faire, que laisser',
      faire: [
        'Écrire au syndic **dès les premières brindilles**, sans attendre l’assemblée.',
        'Relire dans le **règlement de copropriété** ce qui touche aux façades.',
        'Demander aux voisins de cour ce qu’ils **voient de leur fenêtre**.',
        'Dégager le balcon de tout ce qui forme un **coin sombre**.',
        'Tenir un petit relevé : **jour, étage, nombre d’oiseaux**.',
      ],
      eviter: [
        'Percer un **mur commun** en comptant sur un accord tacite.',
        'Fermer un comble sans l’avoir **visité**.',
        'Afficher le nom du voisin qui **nourrit les pigeons**.',
        'Jeter de l’eau ou des objets **sur les oiseaux**.',
        'Mettre des fientes sèches **en vrac** dans le bac commun.',
      ],
      note: 'Dans un vieil immeuble, un bruit voyage loin. Pour distinguer l’oiseau du comble et la bestiole de la cloison, lisez [les bruits du faux plafond, animal par animal](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Dans le 3e, deux cours de même taille peuvent donner deux devis distincts : l’une offre des points d’attache solides, l’autre un enduit qui part en poudre. L’accès par un porche étroit entre aussi dans le calcul.',
    garantie: {
      titre: 'Garantie d’un an : gardez le devis avec les papiers de l’immeuble',
      paras: [
        'Une pose dure plus longtemps qu’un mandat de syndic ou qu’un bail. Rangez le devis et les photos du jour de l’installation dans le dossier de l’immeuble. En cas de souci dans les **douze mois**, le successeur saura ce qui a été posé, à quel endroit, et il lui suffira de nous appeler pour un ajustement.',
        'Les premiers signes d’un défaut sont modestes : une attache qui cliquette, un angle qui bâille, un pigeon qui insiste au même endroit. Le gardien ou l’occupant du dernier étage les verra avant tout le monde. Confiez-lui ce rôle et donnez-lui notre numéro.',
      ],
    },
    pros: {
      titre: 'Galeries, ateliers, bureaux, syndics du 3e : décider vite et bien',
      intro: 'Un professionnel est rarement seul maître des murs. Nous séparons donc, dans chaque devis, ce qu’il peut commander et ce qu’il doit faire valider.',
      items: [
        { t: 'Syndics d’immeubles anciens', x: 'Un relevé par cour, une estimation par lot de travaux, une proposition de calendrier qui tient compte des nids. L’assemblée vote sur du concret.' },
        { t: 'Galeries et boutiques', x: 'Une façade claire supporte mal les coulures. On traite le dessus de la devanture, avec l’accord du bailleur, hors des heures de visite.' },
        { t: 'Ateliers et commerces de gros', x: 'Portes ouvertes toute la journée, cartons empilés, oiseaux qui entrent : une maille amovible ou un rangement différent peut suffire. Nous regardons les deux.' },
        { t: 'Bureaux en hôtel particulier', x: 'Le locataire décrit la gêne, le propriétaire autorise, nous parlons à l’un comme à l’autre. Les prestations par activité sont sur la page [espace professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Une cour du 3e sans pigeons : cinq règles à partager entre voisins',
      items: [
        { t: 'Un référent par escalier', x: 'Quelqu’un qui regarde, qui note et qui prévient. Sans lui, chacun croit que l’autre a déjà écrit.' },
        { t: 'Des fenêtres d’escalier fermées', x: 'Une imposte ouverte tout l’été mène droit au palier. Une grille permet d’aérer sans inviter.' },
        { t: 'Un local à vélos bien clos', x: 'La porte claque, le vantail reste entrouvert, un couple s’installe sur une poutre. Un simple ferme-porte change l’histoire.' },
        { t: 'Aucun repas au sol', x: 'Ni gamelle, ni graines, ni croûtes. Le même menu nourrit les rongeurs, comme l’explique [pigeons nourris, rats attirés](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
        { t: 'Une visite du comble par an', x: 'Une lampe, dix minutes, quelqu’un qui sait où est la clé. On y lit l’état du toit autant que la présence des oiseaux.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 3e (75003) : agir sans attendre l’assemblée',
      paras: [
        'Certaines situations n’attendent pas un vote : un escalier rendu glissant, de l’eau qui coule dans un logement à cause d’un conduit bouché, un oiseau pendu dans une vieille maille. Dans ces cas d’urgence, prévenez le syndic par téléphone, puis par écrit, et décrivez le **danger pour les personnes**. L’urgence justifie une mise en sécurité ; la protection complète, elle, suivra le chemin habituel.',
        'Nous sommes joignables au **07 68 07 72 19** tous les jours, soirées comprises. Dites-nous d’emblée si l’accès dépend d’un code, d’un gardien ou d’un voisin. Le tarif du dimanche est celui du lundi, et un oiseau blessé sera dirigé vers un centre de soins spécialisé.',
      ],
    },
    mairieNote: 'Pour le 3e, la mairie est celle de **Paris Centre**, commune aux quatre arrondissements du milieu. Elle renseigne sur les autorisations et reçoit les signalements de nourrissage. Les cours et les toits privés restent l’affaire du **syndic** et des **propriétaires**.',
  },
}

export default fiche
