// Dépigeonnage à Paris 20e (26/12/2026). Angle : jardinières, terrasses et vie de quartier, garder ses plantes sans garder les pigeons.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-20.txt, infos.py et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75120', 'Paris 20e Arrondissement')
const INSEE = { label: 'Paris 20e, maisons et appartements, recensement 2023 de l’Insee', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75120' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Vous avez semé du basilic, un pigeon y a posé ses plumes. Faut-il choisir entre le jardin et la tranquillité ? Non. À Belleville, Ménilmontant ou Charonne, nous protégeons balcons et terrasses en laissant vivre les plantes : terre couverte, bacs bien placés, filet discret, et des feuilles enfin propres.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 20e (75020) : sauver le balcon, et le géranium avec',
    paras: [
      'Faut-il tout enlever, les bacs, le rosier, les tomates ? Ce serait dommage, et l’oiseau trouverait autre chose. Ce qui l’invite à pondre, c’est surtout la **terre nue** qui les entoure, un sol souple, encadré de quatre bords, posé à l’abri d’un mur. Changez ce détail, et le même balcon fleuri cesse de ressembler à une chambre à louer.',
      'Notre **société de dépigeonnage** regarde donc un balcon comme le ferait un jardinier. Où est le soleil ? Par où arrosez-vous ? Quel pot reste vide l’hiver ? La protection vient se glisser autour de ces réponses. Un filet posé sans y penser vous empêcherait de tailler, d’arroser et de profiter de l’été, et vous finiriez par l’ouvrir.',
      'Nous venons de **Saint-Maurice**, à quelques kilomètres, tous les jours et sans majoration le week-end. Sur un balcon planté, d’autres visiteurs méritent parfois un avis : les [guêpes à Paris 20e](/destruction-nid-guepes/paris-20) sous une rambarde, ou les [rongeurs à Paris 20e](/deratisation/paris-20) quand des graines tombent dans la cour.',
    ],
  },
  chiffres: [
    { valeur: '105 466', texte: 'appartements dans le 20e, pour 1 279 maisons (Insee, 2023) : le jardin y prend plus facilement la forme d’un balcon que d’une pelouse.', source: INSEE },
    { valeur: '2 œufs', texte: 'en général, dans un nid fait de peu de choses. Un pot large comme une assiette suffit à les recevoir.', source: WIKI_BISET },
    { valeur: '3 espèces', texte: 'de pigeons vivent à Paris selon la Ville : biset, ramier, colombin. Le ramier est celui qui adopte de plus en plus les jardinières.', source: PARIS_PIGEONS },
    { valeur: '185 140', texte: 'habitants sur 6 km² : entre deux balcons voisins, une graine de tournesol voyage vite.', source: GEO },
  ],
  quartiers: {
    titre: 'Balcons, cours fleuries, jardinets : les pigeons à Paris 20e quartier par quartier',
    intro: 'Du haut de Belleville au sud de Charonne, on cultive en pente, en pot ou en pleine terre. Chaque façon de jardiner a son point faible.',
    zones: [
      {
        nom: 'Les passages de Ménilmontant, la verdure au sol',
        texte: 'Des pavés, des grilles, des pots alignés contre les murs : dans ces **voies étroites**, la plante descend dans la rue. Un pot au sol intéresse peu un oiseau qui veut nicher, trop de passage. Il lève les yeux vers la marquise, le compteur, l’appui du premier étage. Laissez donc votre rangée de pots tranquille et inspectez ce qui se trouve à deux ou trois mètres au-dessus.',
        photo: photoVille('paris-20', 'cite-leroy.jpg', 'Les pavés, une grille, des plantes en pots et les maisons basses de la cité Leroy à Paris', 'La **cité Leroy** : les pots restent en bas, les oiseaux visent les appuis juste au-dessus.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Leroy_-_Paris_XX_(FR75)_-_2021-06-10_-_1.jpg'),
      },
      {
        nom: 'La rue de la Mare et ses balcons plantés',
        texte: 'Un immeuble récent d’un côté, des façades simples de l’autre. Quand un balcon profond accueille des arbustes, il gagne de l’ombre et de l’intimité, deux choses qu’un couple de pigeons apprécie aussi. Le bon réflexe consiste à garder **un angle dégagé** derrière les bacs. Si vous ne voyez plus le mur, vous ne verrez pas le nid non plus.',
        photo: photoVille('paris-20', 'rue-de-la-mare.jpg', 'La rue de la Mare à Paris 20e, immeubles à balcons et marquage école sur la chaussée', 'La **rue de la Mare** : des balcons larges, où la verdure peut cacher un nid à son propre jardinier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Mare_-_Paris_XX_(FR75)_-_2024-11-17_-_1.jpg'),
      },
      {
        nom: 'La rue de Belleville, terrasses et devantures',
        texte: 'Restaurants, épiceries, bacs décoratifs devant les vitrines : la rue offre de quoi manger et de quoi se percher. Une **jardinière de terrasse** pleine de mégots et de miettes devient une mangeoire. Vidée, replantée et couverte, elle redevient un décor. Au-dessus, l’enseigne reçoit ses pics. Le commerçant garde son coin de verdure et ses clients gardent leur manteau propre.',
        photo: photoVille('paris-20', 'rue-de-belleville.jpg', 'La rue de Belleville, ses commerces et ses immeubles', 'La **rue de Belleville** : commerces au rez-de-chaussée, logements au-dessus, et des oiseaux qui font la navette.', 'Aleksandr Zykov', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_Belleville_June_2010.jpg'),
      },
      {
        nom: 'La Campagne à Paris, des jardinets de façade',
        texte: 'Un étage, une grille, un carré de terre : c’est presque un village. Un pigeon posé sur la pelouse n’a rien d’un problème, il passe. Ce qui doit alerter, ce sont les allées et venues vers la **rive du toit**, la lucarne ou la glycine qui monte contre le mur. Une plante grimpante épaisse peut cacher un nid, y compris celui d’un petit oiseau protégé. On vérifie avant de tailler.',
        photo: photoVille('paris-20', 'campagne-a-paris.jpg', 'Les maisons de ville à un étage, leurs grilles et leurs jardinets dans une rue de la Campagne à Paris', 'La **Campagne à Paris** : ici on jardine en pleine terre, et l’on surveille plutôt le toit.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_20e_La_Campagne_%C3%A0_Paris_289.jpg'),
      },
      {
        nom: 'Autour du jardin Casque-d’Or, les terrasses en gradins',
        texte: 'Des immeubles clairs à balcons, face à une pelouse et à des arbres. Quand les étages reculent, chaque recul forme une **terrasse**, avec un muret, une évacuation et parfois de grands bacs fixes. Fermer un tel volume avec un filet est rarement souhaitable. On traite plutôt les murets, on protège les bacs, et l’on garde le ciel ouvert.',
        photo: photoVille('paris-20', 'jardin-casque-d-or.jpg', 'La pelouse et l’aire de jeux du jardin Casque-d’Or à Paris 20e, devant des immeubles à balcons', 'Le **jardin Casque-d’Or** : des balcons et des terrasses qui prolongent la verdure du square.', 'Guilhem Vellut from Paris, France', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Casque_d%27or_@_Paris_(32553972274).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Qui gratte dans vos pots ? Les pigeons du 20e et leurs traces',
    intro: 'Terreau renversé, tiges cassées, plume dans la soucoupe. Avant de déclarer la guerre à votre jardinière, regardez qui s’y pose.',
    items: [
      {
        nom: 'Le biset, locataire du pot vide',
        texte: 'Il se moque de vos plantations et cherche un **sol plat et abrité**. Un bac oublié sous une table lui suffit, comme une étagère de rempotage. Gris bleuté, cou aux reflets changeants, il descend d’oiseaux qui nichaient dans les falaises. Rempotez, retournez ou rentrez : un pot plein et planté serré l’intéresse bien moins.',
        photo: { ...PH_BISET, legende: 'Le **biset** marche au sol et vit en couple ; votre terrasse lui sert de place publique.' },
      },
      {
        nom: 'Le ramier, amateur de jardinières garnies',
        texte: 'Voilà le vrai visiteur des balcons verts. Il niche dans les arbres et retrouve chez vous une branche plus confortable. Grand, **poitrine rosée**, blanc au cou chez l’adulte. À hauteur de feuillage, une touffe d’arbustes en bac ressemble assez à une fourche. Pour lui, il faut agir sur l’accès, puisque la plante elle-même l’attire.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier** et ses jeunes : sur un balcon arboré, c’est lui qu’il faut guetter.' },
      },
      {
        nom: 'Le nid, au milieu des fleurs',
        texte: 'Quelques tiges, parfois les vôtres, tournées en rond contre une motte. Si **deux œufs** y reposent, le bac est réquisitionné : la loi interdit de détruire ou d’enlever nid et œufs. Vous pouvez encore arroser les plantes voisines, doucement, avec un filet d’eau au pied. La taille, le rempotage et la pose d’un filet attendront.',
        photo: { ...PH_NID, legende: 'Un **nid parmi les plantes** : on arrose à côté, on ne soulève rien.' },
      },
      {
        nom: 'La fiente, mauvais engrais',
        texte: 'On entend dire qu’elle nourrit la terre. Sur un balcon, oubliez l’idée : fraîche, elle salit, et sèche, elle libère une **poussière** qui peut transmettre l’ornithose. Ne la mélangez pas au terreau. Retirez les feuilles souillées avec des gants, mouillez la surface du bac, enlevez la couche du dessus et jetez-la en sac fermé.',
        photo: { ...PH_FIENTES, legende: 'Un **amas sec** : ce n’est pas du compost, c’est un déchet à humidifier et à ensacher.' },
      },
    ],
  },
  local: {
    titre: 'Garder ses plantes sans garder les pigeons : la méthode pour un balcon du 20e',
    paras: [
      '**Couvrir la terre.** Tout commence là. Entre deux plants, posez des galets assez gros, un grillage à mailles rigides à plat sous le paillage, ou des tuteurs courts piqués tous les dix centimètres. L’oiseau ne trouve plus où tourner sur lui-même. Vos plantes, elles, passent au travers. Ce travail d’une heure se fait au moment de la plantation, quand le bac est encore maniable.',
      '**Placer les bacs.** Contre le mur du fond, à l’abri de la pluie, c’est la meilleure place pour un nid. Au bord, dans le vent, c’est la moins bonne. Avancez vos plus grands bacs vers la lumière, si leur fixation est sûre et que rien ne peut tomber. Laissez derrière eux de quoi passer la main. Et bannissez l’**étagère vide** du mois de novembre, avec ses soucoupes empilées.',
      '**Arroser sans abreuver.** Une soucoupe pleine est un abreuvoir, une évacuation bouchée en est un autre. Videz-les après l’arrosage : les moustiques y perdront aussi. Rangez les sacs de graines et le compost dans un contenant fermé. Et si vous nourrissez les mésanges, sachez que les pigeons récupèrent ce qui tombe, et que le règlement interdit de les attirer ainsi.',
      '**Fermer, si cela ne suffit pas.** Un bac couvert protège le bac, pas la rambarde ni le carton du coin. Quand l’oiseau insiste, un filet tendu laisse passer la lumière, l’eau et les insectes qui visitent vos fleurs. Entre le **parc de Belleville**, les 44 hectares arborés du Père-Lachaise et les talus de la Petite Ceinture, les oiseaux du 20e ont d’autres adresses. Aucune raison de leur céder la vôtre.',
    ],
  },
  intervention: {
    titre: 'Un dépigeonnage à Paris 20e (75020) qui épargne les plantations',
    etapes: [
      { t: 'Une photo du jardin et du coupable', x: 'Montrez-nous l’ensemble du balcon, les bacs, le mur, puis l’endroit sali. Précisez ce à quoi vous tenez : une vigne, un figuier, une table. Le premier prix est de **150 € TTC** pour un rebord ou un balcon, pose comprise. Une terrasse se chiffre toujours sur devis ([page des prix](/tarifs/pigeons)).' },
      { t: 'Le déplacement des pots', x: 'Nous dégageons la zone avec vous, bac par bac, en regardant dans chacun. Un nid occupé arrête l’opération pour ce secteur, pas forcément pour le reste. Les plantes fragiles partent à l’intérieur ou sous une protection, loin des éclaboussures.' },
      { t: 'Le lavage du sol et des bords', x: 'Eau d’abord, spatule ensuite, puis **désinfection** des surfaces dures. Nos produits ne vont pas dans la terre de vos bacs. Si celle-ci est souillée, la couche supérieure est ôtée et mise en sac avec le reste.' },
      { t: 'La protection, plantes remises en place', x: 'On ne tend un filet qu’une fois les bacs revenus, pour respecter la hauteur des tiges et le geste de l’arrosage. Vous essayez avant notre départ. Garantie d’**un an** : si un ramier s’infiltre au-dessus d’un rosier, nous corrigeons.' },
    ],
  },
  cas: {
    titre: 'Un balcon fleuri n’a pas besoin d’exterminateur : cinq exemples pour le 20e',
    cas: [
      { t: 'Les tomates de la rue en pente', x: 'Situation type : quatre pieds en pot, un pigeon qui couche les jeunes plants pour se poser. Rien n’indique un nid. Un grillage à plat sur la terre, des tuteurs, un fil sur la rambarde : la récolte est sauvée, et le balcon n’a pas l’air d’une volière.' },
      { t: 'La terrasse partagée du dernier étage', x: 'Imaginons une copropriété qui jardine ensemble. Les grands bacs sont entretenus en été, délaissés en hiver, et un couple s’y installe. Nous conseillerions un **tour d’hiver** : bacs bâchés ou paillés, outils rangés, muret équipé de pics côté rue.' },
      { t: 'La jardinière suspendue au-dehors', x: 'Accrochée à l’extérieur du garde-corps, elle échappe au filet. Deux options dans ce scénario : la ramener à l’intérieur, ou passer le filet devant elle avec un débord. La première est la plus simple et évite aussi une chute sur le trottoir.' },
      { t: 'Le restaurant et ses oliviers en pot', x: 'Cas imaginé à Belleville : des arbustes délimitent la terrasse, les oiseaux s’y cachent entre deux services. On taille le bas pour voir le sol, on couvre la terre de galets, on équipe l’auvent. Les oliviers restent, les visiteurs perdent leur paravent.' },
      { t: 'Le balcon hérité avec ses vingt pots', x: 'Un logement fermé depuis longtemps, une jungle sèche, un tapis de fientes. Ici, le tri vient en premier : ce qui est vide, ce qui est occupé, ce qui se sauve. Nous nettoyons à l’humide, et ce qui part, part en sacs clos.' },
    ],
  },
  quiPaie: {
    titre: 'Mon balcon, ma jardinière, ma façade : qui paie quoi dans le 20e ?',
    paras: [
      '**Les plantes et les bacs sont à vous, le nettoyage aussi.** Un occupant doit entretenir régulièrement sa terrasse et dégager sa gouttière, d’après la liste des réparations locatives. S’il laisse la terre et les feuilles boucher l’évacuation, il risque aussi d’avoir à s’expliquer avec le voisin du dessous. Le **dépigeonnage** d’un balcon privé suit la même logique.',
      '**Ce qui se fixe se demande.** Filet, câble, chevilles : un locataire a besoin du feu vert du propriétaire. Certains règlements d’immeuble encadrent aussi les jardinières tournées vers la rue. Autant poser les deux questions dans le même courrier. Notre devis précise les points de fixation, ce qui facilite la réponse d’un **bailleur** ou d’un gestionnaire.',
      '**Le toit-terrasse, le muret, la façade** reviennent à la copropriété, même quand un seul appartement en profite, sauf mention différente dans le règlement. Avant de financer seul une protection sur un mur commun, faites confirmer le point par le syndic. D’autres situations sont expliquées dans [qui paie l’intervention : bail et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment empêcher un pigeon de s’installer dans ma jardinière à Paris 20e ?', a: 'Supprimez la terre nue : galets, grillage rigide à plat, tuteurs, plantation serrée. Avancez le bac vers le bord si c’est sûr. Si l’oiseau continue à venir, un filet ferme l’accès au balcon entier sans vous priver des plantes.' },
    { q: 'Mes plantes auront-elles assez de lumière derrière un filet ?', a: 'Oui, la maille laisse passer le soleil et la pluie. Prévoyez seulement de la place : une branche qui pousse dans le filet finit par le détendre. Taillez deux ou trois fois dans la saison le long de la maille.' },
    { q: 'Les abeilles pourront-elles encore venir sur mon balcon ?', a: 'Un filet à pigeons a une maille bien plus large qu’une abeille. Les insectes passent, vos fleurs continuent d’être visitées. Seuls les oiseaux de la taille d’un pigeon sont arrêtés.' },
    { q: 'Un pigeon couve au pied de mon rosier : puis-je l’arroser ?', a: 'Arrosez au goulot, loin du nid, sans mouiller l’adulte ni les œufs. Ne déplacez pas le pot. Le départ des jeunes prendra entre sept et huit semaines à partir de la ponte. Votre rosier attendra sa taille.' },
    { q: 'La cour plantée de mon immeuble de Ménilmontant est envahie : faut-il couper les arbres ?', a: 'Non. Un arbre abrite aussi des oiseaux qui ne vous gênent pas, et des nids que la loi protège. Concentrez-vous sur les rebords salis autour de la cour. Le syndic peut nous demander un devis de dépigeonnage avant toute décision.' },
    { q: 'Ma terrasse du 20e est grande : êtes-vous obligés de la couvrir entièrement ?', a: 'Pas du tout. Sur une terrasse ouverte, nous protégeons les murets, les abris, les bacs, les dessous de pergola. Un filet complet ne se justifie que sur un volume fermé sur trois côtés. Une photo d’ensemble suffit pour en parler.' },
    { q: 'Quel budget prévoir pour un balcon fleuri à protéger ?', a: 'La base est de **150 € TTC**, pose comprise, pour un balcon ou un rebord. Un devis gratuit précise le montant s’il faut contourner une treille ou couvrir une terrasse. Le détail est sur la page [prix du dépigeonnage](/tarifs/pigeons).' },
    { q: 'Le voisinage du Père-Lachaise explique-t-il les pigeons de mon balcon ?', a: 'Quarante-quatre hectares d’allées et d’arbres peuvent accueillir des oiseaux, dont le ramier. Votre balcon n’est choisi que s’il offre mieux : un bac dégarni, un coin sec, du silence. C’est sur ces trois points que vous pouvez agir.' },
    { q: 'Le marc de café ou la cannelle protègent-ils mes pots ?', a: 'N’y comptez pas. Un arrosage les emporte, et l’oiseau s’y habitue. Une surface où il ne peut pas s’asseoir est plus fiable qu’une odeur qu’il peut ignorer. Gardez la cannelle pour la cuisine.' },
    { q: 'Puis-je mettre des boules de graisse pour les mésanges à Belleville ?', a: 'Les miettes tombent, les pigeons suivent. Or il est interdit de déposer une nourriture qui les attire, avec 135 € d’amende annoncés à Paris. Préférez des plantes à baies et un point d’eau changé chaque jour, retiré si les bisets s’en emparent.' },
    { q: 'Le terreau sali par des fientes est-il encore utilisable ?', a: 'Nous conseillons de jeter la couche touchée, après l’avoir mouillée. Portez des gants et ne la tamisez pas : vous mettriez la poussière en l’air. N’utilisez pas non plus ce terreau pour des salades ou des herbes.' },
    { q: 'Peut-on manger les herbes d’un balcon visité par des pigeons ?', a: 'Celles qui sont souillées, non : jetez-les. Pour les autres, rincez-les soigneusement. Le plus simple est de déplacer la récolte vers un rebord protégé, le temps de régler la question des oiseaux.' },
    { q: 'Comment nettoyer des dalles de terrasse en bois ?', a: 'Détrempez à l’eau tiède, laissez agir, essuyez dans le sens du bois. Le nettoyeur à pression est déconseillé, car il projette des particules et abîme les fibres. Les précautions à prendre sont dans [notre guide des fientes](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Vos pics risquent-ils de blesser quelqu’un qui jardine ?', a: 'Nous n’en mettons pas là où passent les mains, ni dans un bac. Sur un muret ou une corniche, ils restent hors du chemin. Dites-nous où vous vous accoudez, et le fil tendu remplacera la rangée de tiges à cet endroit.' },
    { q: 'Je pars un mois en vacances : que faire de mes jardinières ?', a: 'Faites-les arroser. Celui qui vient avec l’arrosoir dérange aussi l’oiseau. À défaut, regroupez les pots et couvrez la terre de galets. Dites à votre remplaçant de vous alerter à la première brindille.' },
    { q: 'Des larves grignotent mes lainages depuis qu’un nid a été retiré : quel lien ?', a: 'Un ancien nid contient des plumes, dont se nourrissent les larves d’anthrène. Elles peuvent ensuite passer dans les textiles. Retirez les restes, aspirez les plinthes et consultez la page [anthrènes à Paris 20e](/anthrenes/paris-20).' },
    { q: 'Qu’allez-vous faire des pigeons ?', a: 'Rien, et c’est voulu. Pas de cage, pas de transport, pas de mise à mort. Ils trouvent la place fermée et partent se poser ailleurs. Une protection réussie est une protection qui n’a plus personne à repousser.' },
    { q: 'Un locataire peut-il faire poser une protection sans percer ?', a: 'Parfois. Selon le balcon, on peut serrer des attaches sur la rambarde ou caler un montant entre sol et plafond. Demandez tout de même l’accord du propriétaire, car l’aspect extérieur est concerné.' },
    { q: 'Dans quels secteurs proches du 20e vous déplacez-vous ?', a: 'Bagnolet, Montreuil, Les Lilas, Le Pré-Saint-Gervais et Saint-Mandé, sans oublier Paris : [dépigeonnage dans le 11e](/depigeonnage/paris-11), [dans le 12e](/depigeonnage/paris-12) et [dans le 19e](/depigeonnage/paris-19).' },
    { q: 'Comment obtenir votre avis sur mon balcon du 20e ?', a: 'Filmez-le lentement ou prenez trois photos, puis envoyez-les par WhatsApp au **07 68 07 72 19**. Un appel fonctionne aussi. Dites-nous ce que vous voulez garder. Notre avis et notre devis sont gratuits.' },
  ],
  faqComplete: true,
  sources: [
    WIKI_RAMIER,
    WIKI_BISET,
    PARIS_PIGEONS,
    GEO,
    INSEE,
    wiki('20e arrondissement de Paris', 'quartiers, espaces verts'),
    wiki('Cimetière du Père-Lachaise', 'superficie'),
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Plantes et pigeons à Paris 20e (75020) : les sept règles du balcon tranquille',
      points: [
        '**Pas de terre nue** : galets, grillage à plat ou plantation serrée.',
        '**Pas de bac vide** : on le rentre ou on le retourne.',
        '**Pas de graines** : ni pour eux, ni pour les mésanges.',
        '**Un coup d’œil derrière les pots** à chaque arrosage.',
        '**Un nid avec des œufs** : la plante patiente, la loi l’exige.',
        '**Terreau souillé** : on mouille, on ôte, on jette.',
        '**Pour un balcon ou un rebord**, la pose commence à 150 € TTC, avec une garantie d’un an ([nos prix](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Nous citons l’Insee pour les logements, la Ville de Paris pour les espèces et des encyclopédies pour les nids : tout est référencé en fin de page. Un exemple concret vaut aussi le détour : [des fientes au filet, le récit d’un balcon](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un nid minuscule dans le lierre ou un trou de mur habité ? Moineaux, martinets et hirondelles sont protégés, leur nid également. Reportez la taille et la fermeture. Pour mettre un nom sur un visiteur, passez par [identifier un animal nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Quel traitement anti-pigeons pour un balcon planté du 20e ?',
      intro: 'La question n’est pas de tout hérisser, mais de protéger ce que vos plantes ne protègent pas. Ces moyens se combinent selon le balcon.',
      items: [
        { t: 'Le filet derrière les feuilles', x: 'Tendu au ras du garde-corps, côté extérieur des bacs, il laisse le **jardin à l’intérieur**. On choisit une teinte sombre, qui s’efface dans la verdure. Une ouverture se prévoit si vous devez atteindre une treille ou un store.' },
        { t: 'Le fil au-dessus de la rambarde', x: 'Pour qui aime voir la rue par-dessus ses fleurs. Il empêche de se poser sur la main courante, d’où l’oiseau étudie les lieux. Il ne protège pas l’intérieur du balcon : il convient aux perchoirs, pas aux nids.' },
        { t: 'Les pics, loin des mains', x: 'Muret de terrasse, dessus d’auvent, tuyau horizontal. Leur **inox** supporte la pluie et l’arrosage. Nous évitons les endroits où l’on s’appuie, où un enfant grimpe et où une plante grimpante viendrait les recouvrir.' },
        { t: 'Le grillage du toit ou de l’abri', x: 'Pour une lucarne, le dessous d’un cabanon de terrasse, un vide sous un plancher en bois. Une maille rigide ferme l’espace, l’air circule, et l’on s’est assuré que personne n’est resté dessous.' },
        { t: 'Le grand nettoyage de printemps', x: 'Le terme est imagé, il se fait quand vous voulez, hors nid occupé. Sols, bords de bacs, évacuation. Ce traitement humide précède toute pose et rend le balcon à ceux qui y prennent leur café.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage dans le 20e : une équipe qui n’arrachera pas votre jasmin',
      items: [
        { t: 'Vos priorités d’abord', x: 'Nous demandons ce que vous souhaitez conserver avant de parler de matériel. La protection s’adapte à la treille, et non l’inverse.' },
        { t: 'Des conseils de bon sens', x: 'Couvrir la terre, avancer un bac, vider une soucoupe : ces gestes complètent la pose, et nous vous les montrons sur place.' },
        { t: 'Une main légère', x: 'Les pots sont déplacés un par un, regardés, puis remis. La désinfection vise les surfaces dures, pas les racines.' },
        { t: 'Un devis pour chaque zone', x: 'Rambarde, muret, bacs, auvent : vous pouvez commencer par la partie la plus touchée et garder la suite pour plus tard.' },
        { t: 'Un vrai respect du vivant', x: 'Notre dépigeonnage se fait sans poison, une évidence là où l’on cultive du persil. Pas de capture non plus. Le pigeon garde sa liberté, et vous gardez votre balcon.' },
        { t: 'Un suivi au fil des saisons', x: 'Les plantes poussent, les filets bougent. Pendant un an, nous revenons régler la pose si un passage s’est ouvert.' },
      ],
    },
    attente: {
      titre: 'En attendant notre visite dans le 20e : les gestes du jardinier prudent',
      faire: [
        'Soulever du regard **chaque pot**, sans le déplacer.',
        'Couvrir les bacs libres avec des **galets ou une planche**.',
        'Vider les **soucoupes** après l’arrosage.',
        'Mettre les semis **à l’intérieur** quelques jours.',
        'Photographier la terrasse à **hauteur d’épaule**, angles compris.',
      ],
      eviter: [
        'Étaler un **filet de jardin lâche**, où une aile se prend.',
        'Piquer du **verre ou des clous** dans la terre.',
        'Asperger les feuilles de **javel** ou de produit ménager.',
        'Épandre des fientes en guise d’**engrais**.',
        'Tailler un arbuste où un **nid est occupé**.',
      ],
      note: 'Un remue-ménage au-dessus de la tête alors que le balcon est propre ? Parcourez [les bruits de plafond et leurs auteurs](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Un balcon fleuri ne coûte pas plus cher parce qu’il est fleuri. Dans le 20e, ce qui compte pour le devis, c’est la largeur à fermer, la présence d’une treille ou d’un store, et l’état du sol sous les bacs.',
    garantie: {
      titre: 'Une garantie d’un an, le temps d’un tour complet de jardinage',
      paras: [
        'Un balcon planté change sans cesse. Au moment de tailler, la maille réapparaît : profitez-en pour la suivre des yeux. Quand les tiges montent, elles la poussent. Quand les pots rentrent, ils laissent un **vide** qui n’existait pas le jour de la pose. À chacune de ces étapes, une photo peut nous être envoyée, et nous revenons ajuster si l’oiseau a trouvé la faille.',
        'Ne liez pas une plante grimpante au câble du filet, même si l’idée est jolie : son poids finirait par le détendre. Offrez-lui un treillis à part. Et si vous installez une nouvelle pergola ou un brise-vue, dites-le-nous. Un élément ajouté devient parfois le **tremplin** qui manquait à un pigeon patient.',
      ],
    },
    pros: {
      titre: 'Terrasses de café, jardins partagés, résidences du 20e : du vert sans pigeons',
      intro: 'Une devanture végétalisée fait plaisir aux passants. Encore faut-il que les bacs ne servent ni de mangeoire ni de refuge. Quatre métiers, quatre façons de faire.',
      items: [
        { t: 'Cafés et restaurants', x: 'Bacs séparateurs couverts de galets, parasols fermés le soir, auvents équipés. Le nettoyage se termine avant le premier café servi.' },
        { t: 'Gestionnaires de résidence', x: 'Toits plantés, jardinières fixes, coursives : nous repérons les bacs dégarnis et les évacuations bouchées, à traiter avant les perchoirs.' },
        { t: 'Lieux associatifs et jardins', x: 'Cabane à outils, récupérateur d’eau, réserve de graines : ce sont les abris qui se ferment, pas les plates-bandes. Un compost couvert complète la mesure.' },
        { t: 'Ateliers et petites entreprises', x: 'Cour pavée, verrière, quai de livraison. Un dépigeonnage ciblé garde la lumière et l’accès. Consultez aussi [nos services aux professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'L’année d’un balcon sans pigeons dans le 20e : cinq rendez-vous de jardinier',
      items: [
        { t: 'Au moment de planter', x: 'Serrez un peu plus que d’habitude, ou intercalez des tuteurs. Une jardinière dense n’offre plus de clairière où pondre.' },
        { t: 'Quand il fait beau', x: 'Mangez dehors, et secouez la nappe à l’intérieur. Un balcon habité est le meilleur gardien, à condition de ne pas laisser le pain sur la table.' },
        { t: 'Pendant les congés', x: 'Un arrosage confié à quelqu’un vaut une ronde. Montrez-lui aussi le dessous de la table et le fond du balcon.' },
        { t: 'À la chute des feuilles', x: 'Arrachez les annuelles et couvrez le bac dans la même heure. Une terre laissée à découvert pour l’hiver est une petite annonce.' },
        { t: 'Au cœur de l’hiver', x: 'Le balcon sert peu, regardez-le quand même par la vitre. Et rangez les sachets de graines, dont [les rats de la cour profitent aussi](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 20e (75020) : quand le balcon devient impraticable',
      paras: [
        'Trois exemples d’**urgence** : une terrasse dont l’évacuation est obstruée par des tiges et qui déborde chez le voisin, un ramier pris dans un voile de culture, une crèmerie ou un café dont l’entrée est souillée une heure avant l’ouverture. Coupez l’arrosage, fermez la baie, tenez les enfants et les chats à l’intérieur, et prévenez-nous par photo.',
        'Pour une urgence de ce genre, appelez le **07 68 07 72 19**, sept jours sur sept : nous vous indiquons la première chose à faire. Un dégagement et un nettoyage peuvent précéder le traitement complet du balcon. Le soir et le dimanche ne coûtent pas plus cher. Un oiseau qui ne vole plus se remet à un centre de soins spécialisé, pas à un seau de graines.',
      ],
    },
    mairieNote: 'La **mairie du 20e** n’entretient pas les balcons des immeubles. Pour percer ou fixer, adressez-vous à votre **propriétaire** ; pour un muret, un toit planté ou une cour, à votre **syndic**. Dans un parc ou au Père-Lachaise, c’est la Ville qui gère les lieux.',
  },
}

export default fiche
