// Dépigeonnage à Paris 13e (26/12/2026). Angle : la hauteur, le vent, les toits plats, les loggias et les dalles, sans oublier les maisons basses.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-13.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75113', 'Paris 13e Arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 13e (75113), RP 2023 : âge des logements et statut d’occupation', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75113' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Une loggia au vingtième étage, c’est une grotte dans une falaise : abritée du vent, sèche, hors d’atteinte des chats. Dans le 13e, les pigeons n’ont pas besoin de corniches sculptées pour se loger. Nous fermons les loggias, protégeons les acrotères des toits plats et nettoyons sans mettre la poussière en l’air, avec un filet bien tendu, car là-haut, ça souffle.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 13e (75013) : une affaire de hauteur et de vent',
    paras: [
      'Quand le vent se lève sur une dalle, tout ce qui est mal attaché claque. Un filet acheté en rouleau et noué au garde-corps ne tient pas longtemps à ces altitudes ; il se détend, forme des poches, et devient un piège pour l’oiseau comme un souci pour le voisin du dessous. Notre **société de dépigeonnage** raisonne à l’envers : d’abord la tension, l’ancrage et le support, ensuite la maille.',
      'Le 13e ne se résume pas à ses tours. L’**opération Italie 13** a dressé des barres et des dalles au sud, tandis que la Butte-aux-Cailles gardait ses maisons basses et que la Seine voyait pousser un quartier entier à **Paris Rive Gauche**. Trois époques, trois façons d’offrir un abri à un pigeon : la loggia, le chéneau, la terrasse végétalisée. Nous changeons de matériel en changeant de rue.',
      'Notre équipe vient de Saint-Maurice, sur l’autre rive, tous les jours de la semaine, soirée et dimanche au tarif habituel. Dans un grand ensemble, un problème en accompagne parfois un autre : des restes jetés du balcon nourrissent les oiseaux en haut et les rongeurs en bas. Notre page [dératisation à Paris 13e](/deratisation/paris-13) prend alors le relais côté sous-sols.',
    ],
  },
  chiffres: [
    { valeur: '30 412', texte: 'résidences principales du 13e achevées entre 1971 et 1990, soit près d’une sur trois : l’âge des tours, des loggias et des toits plats.', source: INSEE },
    { valeur: '25 411', texte: 'habitants au km² : dans un ensemble de cette densité, l’oiseau chassé d’une loggia en trouve une autre au même niveau.', source: GEO },
    { valeur: '7 à 8', texte: 'couvées dans l’année, au maximum, pour un couple de bisets, qui peut reprendre le même nid. Une loggia inoccupée peut servir longtemps.', source: WIKI_BISET },
    { valeur: '23 000', texte: 'bisets estimés dans la capitale en 2016 et 2017. Ce n’est pas une invasion, mais une poignée d’oiseaux fixés sur un étage suffit à le rendre pénible.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Paris 13e : tours, dalles, pavillons et toits plats passés en revue',
    intro: 'L’altitude change les règles. Voici ce que l’architecture de chaque secteur peut offrir à un oiseau, et ce que nous proposerions pour la lui retirer.',
    zones: [
      {
        nom: 'Les Olympiades, sur la dalle',
        texte: 'Tours, longue barre et bacs plantés sur un parvis au-dessus des parkings : la **dalle des Olympiades** superpose des vides et des pleins. En bas, les retraits sous les barres forment un plafond bas, avec poutres et luminaires. En haut, les loggias se répètent à l’identique. Nous séparons les deux sujets : un filet pour les logements, des pics ou une fermeture de poutre pour les passages, à la demande du gestionnaire.',
        photo: photoVille('paris-13', 'dalle-des-olympiades.jpg', 'La dalle des Olympiades à Paris 13e, tours, barre à loggias et bacs plantés sur le parvis', 'La **dalle des Olympiades** : retraits au pied de la barre, façades répétitives au-dessus, deux chantiers distincts.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dalle_Olympiades_-_Paris_XIII_(FR75)_-_2021-06-30_-_1.jpg'),
      },
      {
        nom: 'Les tours du sud, de Choisy à Ivry',
        texte: 'Entre l’avenue de Choisy et la porte d’Ivry, les barres répètent le même balcon sur toute leur hauteur. Depuis le sol, impossible de voir lequel abrite un nid. Le repérage se fait donc de l’intérieur, étage par étage, avec l’aide des occupants et du gardien. Un logement vide au milieu d’une colonne est la première porte à laquelle frapper : c’est lui, et non le plus sale, qui explique parfois **toute la rangée**.',
        photo: photoVille('paris-13', 'tours-du-13e.jpg', 'Des tours d’habitation et une dalle piétonne dans le sud du 13e arrondissement', 'Des **tours et des barres** face à face : d’en bas, aucun nid ne se voit, il faut interroger les étages.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Les_tours_de_Paris_13.jpg'),
      },
      {
        nom: 'Paris Rive Gauche et la Bibliothèque',
        texte: 'Le long du fleuve, les bâtiments récents finissent en **toit plat**, avec garde-corps technique, gaines de ventilation et parfois un peu de verdure. L’oiseau y trouve des angles morts que personne ne visite entre deux entretiens. Sur ces terrasses, nous suivons le contour : relevé d’étanchéité, dessous des équipements, évacuation d’eau. Percer un toit étanche est exclu : la protection se fixe sur le bord ou sur l’équipement.',
        photo: photoVille('paris-13', 'bnf-esplanade.jpg', 'L’esplanade de la Bibliothèque nationale de France et les immeubles de Paris Rive Gauche', 'L’**esplanade de la Bibliothèque** : à l’horizon, une ligne de toits plats balayés par le vent.', 'Romainbehar', 'CC0', 'https://commons.wikimedia.org/wiki/File:Paris_13e_-_Biblioth%C3%A8que_nationale_de_France_-_Site_Fran%C3%A7ois_Mitterrand_-_Esplanade.jpeg'),
      },
      {
        nom: 'La Butte-aux-Cailles et la rue Dieulafoy',
        texte: 'Changement d’échelle : maisons étroites, toits pointus, lucarnes, petits jardins. Le vent pose moins de questions que la **gouttière**. Un nid calé derrière une cheminée ou une feuille de zinc retient l’eau, et l’humidité descend dans le mur. Pour un propriétaire de maison, le contrôle du toit après l’hiver vaut un bon conseil ; nous l’étudions sur devis dès que l’accès se fait par l’extérieur.',
        photo: photoVille('paris-13', 'rue-dieulafoy.jpg', 'Les maisons étroites à toits pointus et les jardinets de la rue Dieulafoy à Paris', 'La **rue Dieulafoy** : des toits aigus, des lucarnes et des gouttières à portée d’aile.', 'Ordifana75', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_13e_-_rue_Dieulafoy_-_vue_nord.jpg'),
      },
      {
        nom: 'La place d’Italie et les Gobelins',
        texte: 'Autour de la place, là où convergent avenues et boulevards, la pierre reprend ses droits : lucarnes, corniches, balcons continus. La mairie de l’arrondissement en donne un bel exemple. Une façade de ce genre se protège par des **lignes fines**, fil ou pics étroits, posées en suivant le relief. Le chantier relève de la copropriété, puisqu’il se voit depuis la rue.',
        photo: photoVille('paris-13', 'mairie.jpg', 'La façade de pierre, les lucarnes et le campanile de la mairie du 13e arrondissement de Paris, place d’Italie', 'La **mairie du 13e** : chaque saillie de pierre est un replat possible, donc une ligne à protéger.', 'LPLT', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mairie_du_13e_arrondissement_de_Paris.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Du parvis au dernier étage : quel oiseau, quelle trace dans le 13e ?',
    intro: 'Vu d’une fenêtre haute, tous les pigeons se ressemblent. Attendez que l’un d’eux se pose et observez quatre indices.',
    items: [
      {
        nom: 'Pigeon biset, alpiniste de façade',
        texte: 'Ses ancêtres sauvages nichent dans les **falaises**, ce qui explique son aisance le long d’une tour. Plumage gris, reflets métalliques au cou, aucune tache blanche sur les côtés. Il se glisse par une ouverture étroite, se cale au fond d’une loggia et surveille l’extérieur. Une loggia encombrée de cartons lui convient mieux qu’un balcon nu.',
        photo: { ...PH_BISET, legende: 'Le **biset** passe sa journée au sol et sa nuit en hauteur : le parvis n’est que son restaurant.' },
      },
      {
        nom: 'Pigeon ramier, amateur de terrasses plantées',
        texte: 'Il préfère les arbres, donc les parcs de Choisy ou Kellermann lui conviennent, mais une **jardinière bien fournie** peut le séduire. On le reconnaît à sa taille, à sa poitrine rosée et au croissant clair de chaque côté du cou, que les jeunes n’ont pas encore. Si votre terrasse ressemble à un petit bosquet, regardez entre les feuilles avant d’arroser.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier au nid** : une terrasse très plantée peut lui rappeler l’arbre qu’il habite d’ordinaire.' },
      },
      {
        nom: 'Le nid de loggia, plat et vite fait',
        texte: 'Dans un angle, derrière un étendoir ou sous un meuble bas, quelques branchettes et un peu de saleté durcie. Deux œufs blancs peuvent y être déposés. Dès cet instant, la loi protège le contenu : **on n’enlève rien, on ne déplace rien**. Condamnez la porte-fenêtre si un enfant ou un chat circule, et comptez les jours avec nous.',
        photo: { ...PH_NID, legende: 'Une **ponte** posée sur la terre d’une jardinière : l’accès au balcon se limite jusqu’à l’envol.' },
      },
      {
        nom: 'Les fientes que le vent emporte',
        texte: 'En hauteur, la saleté ne reste pas en place. Un courant d’air soulève les particules d’un tas sec et les pousse vers la porte ouverte. Or c’est la **poussière respirée** qui peut provoquer une ornithose. Gardez la baie close les jours de vent, n’utilisez ni balai ni ventilateur, et mouillez largement avant le moindre geste.',
        photo: { ...PH_FIENTES, legende: 'Un **amas sec** : en étage élevé, une rafale suffit à en faire de la poussière.' },
      },
    ],
  },
  local: {
    titre: 'Vent, loggias, toits plats : ce que l’architecture du 13e change pour un pigeon',
    paras: [
      'Imaginez une paroi de cent mètres percée de niches régulières. Pour un géologue, ce serait une curiosité ; pour un biset, une tour d’habitation en est la copie fidèle. La **loggia**, creusée dans la façade, protège de la pluie sur cinq côtés. Un balcon en saillie, lui, reste exposé. Voilà pourquoi deux logements voisins, l’un avec loggia, l’autre avec balcon, ne vivent pas la même histoire.',
      'Le vent, ensuite, sépare le bon montage du mauvais. Un filet offre une prise : plus la surface est grande, plus les attaches travaillent. Nous multiplions donc les points d’ancrage sur le cadre, tendons le câble avant d’accrocher la maille et évitons les longues portées sans appui intermédiaire. Des **pics collés** sur un béton poudreux ne valent pas mieux ; le support se brosse et s’essaie avant de recevoir quoi que ce soit.',
      'Troisième particularité, le toit plat. Il accumule l’eau, les feuilles et le calme. La Ville de Paris rappelle que fientes, plumes et nids bouchent les conduits ; sur une terrasse étanche, une évacuation obstruée fait monter une flaque au lieu d’un simple débordement. Mieux vaut un traitement préventif : joindre la question des oiseaux à celle de l’**entretien annuel** du toit, plutôt que d’attendre la tache au plafond du dernier étage.',
      'Reste la répétition. Imaginons deux cents loggias semblables : fermer la vôtre déplace le couple, parfois d’une seule case. Ce n’est pas une raison pour renoncer, c’est une raison pour en parler. Un message dans le hall, un tour des étages, un relevé partagé avec le **bailleur** : trois foyers qui se signalent ensemble obtiennent une réponse plus cohérente que trois réclamations isolées.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage en étage à Paris 13e (75013) : le déroulé, vent compris',
    etapes: [
      { t: 'Mesurer sans se pencher', x: 'Hauteur, largeur et profondeur de la loggia se prennent depuis l’intérieur. Envoyez ces trois chiffres avec une photo du plafond et des côtés. Une loggia courante entre dans la catégorie balcon, **dès 150 € TTC avec la pose** ; toit plat, pignon et passage sous dalle font l’objet d’un devis ([exemples de prix](/tarifs/pigeons)).' },
      { t: 'Vider, inspecter, décider', x: 'Vous dégagez les objets, nous cherchons un nid derrière ce qui reste. Vide, il part avec les déchets. Occupé, il reste, et nous convenons d’une nouvelle date après le départ des jeunes. Personne ne gagne de temps à passer outre la loi.' },
      { t: 'Assainir à l’abri des courants d’air', x: 'Porte intérieure fermée, dépôts détrempés, raclage lent, sacs noués sur place. Le technicien porte une protection respiratoire et une combinaison. Un jet puissant enverrait tout chez le voisin d’en dessous, nous nous en passons. La désinfection termine l’étape.' },
      { t: 'Ancrer, tendre, éprouver', x: 'Le câble d’abord, la maille ensuite, puis un test à la main sur chaque côté. Un filet correct résonne, il ne flotte pas. La protection est **garantie un an**, et nous repassons la régler si un pigeon parvient à entrer.' },
    ],
  },
  cas: {
    titre: 'Pigeons en étage à Paris 13e : pourquoi un exterminateur ne vous servira à rien',
    cas: [
      { t: 'La loggia transformée en débarras', x: 'Prenons un appartement familial : vélos, valises, vieux matelas. Un couple s’installe derrière. La première mesure ne coûte rien, elle consiste à trier. Une fois le volume libre et le sol assaini, un filet au ras de l’ouverture rend la pièce à ses habitants, vélos compris.' },
      { t: 'Le filet qui claque la nuit', x: 'Situation type : une protection de bricolage, posée avec des colliers en plastique, réveille tout l’étage aux premières rafales. Nous la déposons, vérifions qu’aucun oiseau ne s’y est pris, puis reprenons l’ancrage sur un câble tendu. Le bruit disparaît avec le jeu.' },
      { t: 'La terrasse technique d’un immeuble de bureaux', x: 'Imaginons un toit de Paris Rive Gauche, avec gaines et climatiseurs. Des nids occupent l’espace chaud sous les machines. On procède par étapes : relevé, attente des envols, nettoyage, fermeture des dessous en laissant l’air passer et les techniciens accéder aux trappes.' },
      { t: 'Le passage couvert sous la dalle', x: 'Cas imaginé : les habitants traversent chaque matin sous des poutres occupées. L’enjeu est le sol glissant. Un gestionnaire peut commander la protection des poutres et un nettoyage du cheminement, en fermant la zone par moitié pour garder un accès.' },
      { t: 'La maison de la Butte et sa cheminée', x: 'Un conduit inutilisé, des brindilles dans l’âtre, un grattement. Dans ce scénario, on n’enfume pas, on n’allume pas de feu : on identifie l’occupant. Si le conduit est vide, une grille en sortie de souche ferme l’accès, avec un moyen d’atteindre le toit défini au devis.' },
    ],
  },
  quiPaie: {
    titre: 'Loggia, dalle, toit-terrasse : qui règle le dépigeonnage dans le 13e ?',
    paras: [
      '**En logement social**, la loggia fait partie de ce que vous louez : son nettoyage ordinaire vous revient, comme le précise la liste des réparations locatives. La protection durable, elle, se demande au bailleur. Le 13e compte 31 073 ménages en logement HLM selon le recensement de 2023 ; un courrier signé à plusieurs, avec numéros d’étage, permet au gestionnaire de comprendre l’ampleur du sujet.',
      '**En copropriété**, distinguez le creux et l’enveloppe. L’intérieur de la loggia vous concerne, sauf disposition contraire du règlement ; la façade, le toit plat, les poutres du rez-de-dalle concernent tout le monde. Le syndic peut imposer un modèle et une couleur de filet, ce qui évite un patchwork. Demandez-lui s’il en existe déjà un avant de nous écrire.',
      '**Sur la dalle elle-même**, le propriétaire varie d’un endroit à l’autre : Ville, association, gestionnaire. Nourrir les pigeons y est interdit comme ailleurs (article 120 du règlement sanitaire départemental), avec une amende de 135 € annoncée par la Ville. Pour démêler le reste, voyez [le partage des frais entre locataire, bailleur et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À partir de quel étage n’y a-t-il plus de pigeons ?', a: 'Aucun étage ne met à l’abri. Le biset vient d’un milieu de falaises et monte sans effort. Ce qui compte, c’est le creux : une loggia encombrée tout en haut l’intéresse davantage qu’un balcon nu au troisième.' },
    { q: 'Un filet peut-il résister au vent d’une tour du 13e ?', a: 'Oui, s’il est monté sur un câble tendu avec des ancrages rapprochés. Un filet noué à la rambarde, lui, flotte et s’use. Nous adaptons le nombre de fixations à la largeur de l’ouverture et à l’exposition.' },
    { q: 'Quel budget pour une loggia aux Olympiades ?', a: 'Une loggia de taille courante se traite au tarif d’un balcon, **à partir de 150 € TTC**, pose comprise. Le nettoyage d’un dépôt ancien et une largeur inhabituelle sont précisés au devis, gratuit ([tarifs pigeons](/tarifs/pigeons)).' },
    { q: 'Mon bailleur doit-il payer le dépigeonnage de ma loggia ?', a: 'Rien ne garantit une réponse positive, mais la demande est légitime si l’immeuble entier est touché. Écrivez, joignez des photos, citez les autres étages. S’il refuse de payer, demandez au moins son autorisation écrite pour une pose à vos frais.' },
    { q: 'Qui nettoie les fientes sur la dalle des Olympiades ?', a: 'Le gestionnaire ou le propriétaire du sol concerné. Repérez l’endroit exact, prenez une photo et transmettez-la à votre gardien, qui sait à qui s’adresser. Nous intervenons ensuite à la demande de ce responsable.' },
    { q: 'J’ai une maison à la Butte-aux-Cailles : que surveiller sur le toit ?', a: 'La gouttière, le pourtour de la cheminée et les lucarnes. De l’eau qui déborde par temps de pluie modérée est un signe. Un nid vide se retire ; un nid occupé attend, même si la gouttière est pleine.' },
    { q: 'Peut-on protéger un toit plat sans percer l’étanchéité ?', a: 'C’est même la règle que nous suivons. Les fixations se placent sur les relevés, les garde-corps ou les équipements. L’entreprise qui entretient le toit doit être informée avant la pose.' },
    { q: 'Mon bureau de Paris Rive Gauche a une façade vitrée : d’où viennent les traces ?', a: 'Du bord supérieur, le plus probablement. Le verre ne permet pas de se poser, mais l’acrotère ou un brise-soleil, si. Protéger ces lignes horizontales coûte moins d’efforts que de laver les vitres à répétition.' },
    { q: 'Les restaurants de l’avenue de Choisy attirent-ils les oiseaux des tours ?', a: 'Des restes accessibles peuvent les nourrir, où qu’ils se trouvent. L’abri reste une autre affaire. Un restaurateur agit sur ses bacs et son auvent, un habitant sur sa loggia, et chacun retire un des deux avantages.' },
    { q: 'Comment savoir si le nid est occupé sans m’approcher ?', a: 'Filmez avec le zoom, porte fermée, à différents moments. Un adulte qui reste assis des heures couve sans doute. Un nid toujours désert pendant plusieurs jours peut être vide : nous le confirmons avant de toucher à quoi que ce soit.' },
    { q: 'Que dit la loi sur les œufs de pigeon ?', a: 'L’article L. 424-10 du code de l’environnement interdit de détruire ou d’enlever volontairement nids et œufs. Percer, secouer ou refroidir des œufs n’est donc pas une astuce : c’est défendu. Voir [notre article sur le nid de pigeon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Faut-il désinfecter après le passage des oiseaux ?', a: 'Oui, après un vrai nettoyage humide. Désinfecter une croûte ne sert à rien : le produit reste en surface. Le traitement suit toujours le même ordre : mouiller, retirer, rincer, désinfecter, sécher.' },
    { q: 'Mon enfant joue sur la loggia, que faire en attendant ?', a: 'Fermez l’accès et rentrez les jouets, que vous laverez. Une petite souillure fraîche essuyée à l’humide présente peu de risque ; c’est le dépôt sec et remué qu’il faut éviter. Les précautions sont décrites dans [ce guide de nettoyage](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Peut-on encore laver les vitres avec un filet ?', a: 'Oui, le filet se place devant l’ouverture, pas contre la baie. Vous circulez derrière. Si une nacelle d’entretien passe sur la façade, dites-le-nous : le calendrier et le mode d’attache en tiennent compte.' },
    { q: 'Les ultrasons ou les lasers sont-ils utiles sur une tour ?', a: 'Nous ne les proposons pas. Notre travail repose sur des barrières que l’on peut voir et vérifier. Un appareil dépend d’une prise, d’un réglage et de l’accoutumance de l’oiseau ; un filet tendu ne dépend que de ses attaches.' },
    { q: 'Et des bruits derrière un plafond du dernier étage ?', a: 'Un pigeon marche et roucoule de jour, un rongeur s’active plutôt la nuit. La réponse se précise à l’écoute et à la recherche de l’entrée. Notre comparatif [quel animal dans le faux plafond](/blog/bruits-faux-plafond-quel-animal) vous guide.' },
    { q: 'Des insectes sont apparus près d’un vieux nid : dois-je m’inquiéter ?', a: 'Pas de panique, mais pas d’attente non plus. Acariens d’oiseaux et insectes amateurs de plumes peuvent sortir d’un nid délaissé. Isolez la zone et faites-les identifier. Des boutons au réveil peuvent aussi orienter vers les [punaises de lit à Paris 13e](/punaises-de-lit/paris-13).' },
    { q: 'Quand planifier un chantier de façade contre les pigeons ?', a: 'Dès qu’il n’y a plus de nid occupé. Le biset peut nicher à différents moments de l’année, il n’existe donc pas de mois magique. Pour une copropriété, préparez le dossier avant l’assemblée, puis calez la date sur l’état réel des nids.' },
    { q: 'Travaillez-vous aussi autour du 13e ?', a: 'Oui : [Paris 5e](/depigeonnage/paris-5), [Paris 12e](/depigeonnage/paris-12) et [Paris 14e](/depigeonnage/paris-14) sont nos voisins de carte, tout comme Ivry-sur-Seine, Le Kremlin-Bicêtre et Gentilly. L’ensemble du service est décrit sur [notre page pigeons](/services/pigeons).' },
    { q: 'Comment demander un dépigeonnage en urgence dans le 13e ?', a: 'Par téléphone ou WhatsApp au **07 68 07 72 19**. Donnez l’étage, le type d’ouverture (balcon, loggia, toit) et dites si vous voyez des œufs. Le devis est gratuit, et le week-end ne change pas le prix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('13e arrondissement de Paris', 'opération Italie 13, Olympiades, Butte-aux-Cailles, Paris Rive Gauche'),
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
      titre: 'Se débarrasser des pigeons à Paris 13e (75013) : la fiche mémo des étages',
      points: [
        '**Loggia** : c’est un creux, donc un filet, tendu sur câble.',
        '**Vent** : davantage d’ancrages, jamais de colliers en plastique.',
        '**Toit plat** : on protège les bords, on ne perce pas l’étanchéité.',
        '**Encombrants** : videz avant tout, un débarras cache un nid.',
        '**Ponte en cours** : la loi impose d’attendre le départ des jeunes.',
        '**Dalle et façade** : gardien, bailleur ou syndic en premier.',
        '**À partir de 150 € TTC** la loggia ou le balcon, pose comprise et garantie un an ([voir la grille](/tarifs/pigeons)).',
      ],
    },
    barometre: 'L’âge des logements est tiré du recensement de l’Insee ; la vie du pigeon, de la Ville de Paris et d’encyclopédies consultables par tous. Les références figurent en fin de page. Pour juger d’un filet bien tendu, regardez [ce balcon avant et après la pose](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Des oiseaux fins et rapides tournent autour de la tour au printemps ? Martinets et hirondelles bénéficient d’une protection qui couvre aussi leurs nids, comme les moineaux : aucune fermeture dans ce cas. Pour lever le doute, utilisez [la page d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Dispositifs anti-pigeons pour loggias, tours et maisons du 13e',
      intro: 'Chaque dépigeonnage combine une ou deux de ces solutions. La liste va du plus grand volume au plus petit détail.',
      items: [
        { t: 'Filet de loggia', x: 'Il ferme l’ouverture entière, du plafond au garde-corps, avec un câble sur les quatre bords. Sur une grande largeur, un appui intermédiaire évite l’effet de voile. L’air passe, l’oiseau non.' },
        { t: 'Filet sous poutre ou sous passage', x: 'Tendu à l’horizontale sous un plafond de dalle, il supprime l’accès aux poutres d’un seul coup. Il faut prévoir l’accès aux luminaires et aux canalisations.' },
        { t: 'Pics pour acrotères et appuis', x: 'Les bords minces d’un toit plat, les brise-soleil et les appuis se garnissent de pics en inox. Le béton est brossé et sec, sinon la meilleure colle lâche.' },
        { t: 'Fil sur garde-corps', x: 'Quand l’oiseau ne fait que se percher sur la rambarde sans entrer, un fil tendu suffit à lui ôter sa stabilité. Peu de prise au vent, peu de matière à regarder.' },
        { t: 'Grille de conduit et de comble', x: 'Souches, lucarnes et sorties d’aération des maisons reçoivent un grillage ajusté, après contrôle du vide. La ventilation doit continuer à fonctionner.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage des tours du 13e : notre façon de travailler',
      items: [
        { t: 'La tenue avant l’esthétique, puis les deux', x: 'Un filet bien tendu est aussi le plus discret. Nous soignons l’ancrage et le regard y gagne.' },
        { t: 'Des mesures prises de l’intérieur', x: 'Vous n’avez pas à vous pencher. Trois cotes et une photo du plafond nous donnent de quoi chiffrer une loggia.' },
        { t: 'Un interlocuteur pour le gardien', x: 'Accès, ascenseur, stationnement sous la dalle : ces détails se règlent avant le jour du chantier et non devant une barrière fermée.' },
        { t: 'Une méthode propre pour le voisin', x: 'Rien ne part dans le vide. Dépôts mouillés, sacs fermés, ouverture protégée : l’étage inférieur ne paie pas pour le vôtre.' },
        { t: 'Des limites clairement dites', x: 'Nous ne tuons pas, ne capturons pas et ne stérilisons pas. Une protection matérielle est un traitement de l’endroit, pas de l’animal.' },
        { t: 'L’étude de l’accès', x: 'Pignon, corniche, passage haut : la solution pour y parvenir est examinée au devis, nacelle si besoin, avant toute promesse.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée au bon étage : préparer la loggia',
      faire: [
        'Relever **largeur, hauteur et profondeur** depuis l’intérieur.',
        'Trier les affaires et **dégager les angles**, si aucun nid n’est occupé.',
        'Fermer la **baie vitrée** les jours de vent.',
        'Réserver l’**ascenseur** ou le badge d’accès auprès du gardien.',
        'Relever les **étages voisins** qui ont le même souci.',
      ],
      eviter: [
        'Attacher un **voilage ou une bâche** qui s’envolera.',
        'Jeter des fientes ou un vieux nid **par-dessus bord**.',
        'Utiliser un **souffleur** ou un aspirateur domestique.',
        'Monter sur le **muret** pour décrocher des brindilles.',
        'Laisser une **gamelle** pour animaux sur la loggia.',
      ],
      note: 'Du monde circule aussi au pied de l’immeuble ? Des restes de repas au sol nourrissent plus d’une espèce : lisez [pourquoi nourrir les pigeons attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).',
    },
    tarifsIntro: 'Dans le 13e, une loggia accessible depuis l’appartement se chiffre vite, car aucun engin n’est nécessaire. Un pignon de tour, un toit plat ou le plafond d’un passage demandent une visite et un devis de dépigeonnage détaillé.',
    garantie: {
      titre: 'Dépigeonnage garanti un an : contrôler le filet après un coup de vent',
      paras: [
        'La première tempête est un bon examinateur. Le lendemain, passez la main sur le câble, sans vous pencher : s’il vibre franchement, tout va bien ; s’il cède, écrivez-nous. La **garantie d’un an** couvre aussi le cas de l’oiseau malin qui repère un jour dans un coin. Nous revenons, nous refermons.',
        'Quelques gestes prolongent la vie de l’installation. N’y suspendez ni linge ni guirlande lourde. Écartez les plantes grimpantes, dont le poids déforme la maille. En cas de travaux de façade, demandez que le filet soit déposé proprement et reposé, plutôt que découpé pour laisser passer un outil.',
      ],
    },
    pros: {
      titre: 'Bailleurs, bureaux, commerces du 13e : agir à l’échelle du bâtiment',
      intro: 'Sur un grand ensemble, la bonne question n’est pas « quel balcon ? », mais « quelle colonne, quel toit, quel passage ? ».',
      items: [
        { t: 'Bailleurs et gestionnaires de tours', x: 'Nous partons des signalements, les reportons sur un plan de façade et proposons un ordre : nids vides, loggias inoccupées, puis poses à la demande.' },
        { t: 'Immeubles de bureaux', x: 'Toits techniques, brise-soleil et entrées couvertes se protègent en dehors des heures d’affluence, avec les consignes de votre service de sécurité.' },
        { t: 'Restaurants et supermarchés', x: 'Auvents, quais de livraison et locaux à déchets se traitent comme un tout. Fermer les bacs reste la moitié du résultat. Voir nos [services aux professionnels](/professionnels).' },
        { t: 'Universités et équipements publics', x: 'Grands porches, préaux et galeries : une intervention pendant les congés facilite le balisage. Le nettoyage des cheminements passe en premier.' },
      ],
    },
    prevention: {
      titre: 'Garder sa loggia sans pigeons : cinq réflexes en étage',
      items: [
        { t: 'Refuser l’effet cave', x: 'La loggia finit vite en rangement. Laissez au moins le sol et les angles visibles : un nid ne tient pas dans un espace que l’on voit d’un coup.' },
        { t: 'Ranger l’étendoir', x: 'Replié contre un mur, il forme une tente parfaite. Accrochez-le en hauteur ou gardez-le dans la salle de bains.' },
        { t: 'Regarder dehors après une absence', x: 'Au retour d’un voyage, ouvrez la loggia avant les valises. Quelques tiges fraîches se retirent ; dix jours plus tard, la situation peut être bloquée.' },
        { t: 'Parler au nouveau voisin', x: 'Un logement qui change de main reste vide un moment. Proposez au gardien d’y jeter un œil, c’est une minute qui en épargne d’autres.' },
        { t: 'Ne rien lancer par la fenêtre', x: 'Une croûte de pain jetée d’en haut nourrit les pigeons du parvis, et ils savent très bien lever la tête.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 13e (75013) : les situations à signaler tout de suite',
      paras: [
        'Un filet arraché qui pend au-dessus d’un passage, un oiseau suspendu à une maille, une évacuation de toit-terrasse bouchée sous l’orage, un hall rendu glissant : il s’agit d’une **urgence**, car des personnes ou le bâtiment sont exposés. Prévenez d’abord le gardien, faites écarter les passants, et n’essayez pas de rattraper un filet par la fenêtre.',
        'Ensuite, composez le **07 68 07 72 19**. Soir, dimanche et jours fériés sont au même prix. Donnez l’étage et la hauteur approximative : nous saurons si l’on peut agir depuis l’intérieur ou s’il faut étudier un accès extérieur. Un animal blessé doit être confié à une structure de soins pour oiseaux sauvages.',
      ],
    },
    mairieNote: 'Une question sur un parc, un trottoir ou une dalle publique ? La **mairie du 13e** vous oriente. Une loggia, un hall ou un toit d’immeuble dépend du **bailleur** ou du **syndic**, à prévenir par écrit.',
  },
}

export default fiche
