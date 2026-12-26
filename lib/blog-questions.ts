// Questions tapées dans Google (Search Console, août à décembre 2026) qui n'avaient pas encore leur section.
// Une question = un titre H2, la réponse est dans la première phrase. Ajouté à la fin de l'article (app/blog/articles.ts).
import type { Block } from '@/app/blog/articles'

type Source = { label: string; url: string }
export interface QuestionsArticle { blocks: Block[]; sources: Source[] }

const qr = (question: string, ...paragraphes: string[]): Block[] => [
  { t: 'h2', x: question.replace(' ?', '\u00a0?') } as Block,
  ...paragraphes.map((x) => ({ t: 'p', x: x.replace(/ ([:;?!])/g, '\u00a0$1') }) as Block),
]

const KY_PUNAISES = { label: 'Université du Kentucky, Bed Bugs (ENTFACT-636)', url: 'https://entomology.mgcafe.uky.edu/ef636' }
const EPA_PUNAISES = { label: 'EPA, Do-it-yourself Bed Bug Control', url: 'https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control' }
const ETUDE_POUDRES = { label: 'Revue Parasite (2024), comparaison de poudres contre les punaises de lit : silice, terre de diatomée, terre de Sommières, bicarbonate', url: 'https://doi.org/10.1051/parasite/2024040' }
const WIKI_PUNAISE = { label: 'Wikipédia, Cimex lectularius', url: 'https://fr.wikipedia.org/wiki/Cimex_lectularius' }
const UC_GUEPES = { label: 'Université de Californie (UC IPM), Yellowjackets and Other Social Wasps', url: 'https://ipm.ucanr.edu/home-and-landscape/yellowjackets-and-other-social-wasps/' }
const WIKI_GUEPE = { label: 'Wikipédia, Guêpe commune (Vespula vulgaris)', url: 'https://fr.wikipedia.org/wiki/Vespula_vulgaris' }
const WIKI_FRELON = { label: 'Wikipédia, Frelon asiatique', url: 'https://fr.wikipedia.org/wiki/Frelon_asiatique' }
const AMELI_PIQURES = { label: 'Assurance Maladie, Piqûres de guêpes, abeilles, frelons et bourdons', url: 'https://www.ameli.fr/assure/sante/urgence/morsures-griffures-piqures/piqures-guepes-abeilles-frelons-bourdons' }
const UC_RATS = { label: 'Université de Californie (UC IPM), Rats', url: 'https://ipm.ucanr.edu/home-and-landscape/rats/' }
const UC_SOURIS = { label: 'Université de Californie (UC IPM), House Mouse', url: 'https://ipm.ucanr.edu/home-and-landscape/house-mouse/' }
const WIKI_FOURMI = { label: 'Wikipédia, Fourmi', url: 'https://fr.wikipedia.org/wiki/Fourmi' }
const WIKI_PROCESSIONNAIRE = { label: 'Wikipédia, Processionnaire du pin', url: 'https://fr.wikipedia.org/wiki/Processionnaire_du_pin' }
const UC_CAFARDS = { label: 'Université de Californie (UC IPM), Cockroaches', url: 'https://ipm.ucanr.edu/home-and-landscape/cockroaches/' }
const UC_MITES = { label: 'Université de Californie (UC IPM), Clothes Moths', url: 'https://ipm.ucanr.edu/home-and-landscape/clothes-moths/' }
const UC_PUCES = { label: 'Université de Californie (UC IPM), Fleas', url: 'https://ipm.ucanr.edu/home-and-landscape/fleas/' }
const EPA_RATICIDE = { label: 'EPA, Restrictions on Rodenticide Products', url: 'https://www.epa.gov/rodenticides/restrictions-rodenticide-products' }

export const QUESTIONS_BLOG: Record<string, QuestionsArticle> = {
  'piqures-de-punaises-de-lit': {
    blocks: [
      ...qr('Les punaises de lit piquent-elles toutes les nuits ?',
        "**Non, une même punaise ne pique pas forcément chaque nuit**, mais une colonie peut vous piquer toutes les nuits. Chaque insecte se nourrit pendant trois à dix minutes, puis retourne se cacher pour digérer.",
        "Quand elles sont nombreuses, elles ne mangent pas toutes le même soir : il y a donc de nouveaux boutons presque chaque matin. À l'inverse, quelques nuits calmes ne prouvent rien, car une punaise peut tenir **de 1 à 4 mois sans repas** dans un logement chauffé (université du Kentucky)."),
      ...qr('Un seul bouton : est-ce une punaise de lit ?',
        "**Un bouton isolé ne permet pas de le dire.** Une punaise de lit peut n'en laisser qu'un, mais un moustique ou une irritation aussi. L'agence américaine EPA rappelle que les piqûres sont un mauvais indice à elles seules.",
        "Ce sont les traces qui tranchent : points noirs sur les coutures du matelas, peaux vides, œufs ou insecte vivant. Suivez notre méthode pour [savoir si vous avez des punaises de lit](/blog/comment-savoir-si-on-a-des-punaises-de-lit)."),
      ...qr('Les punaises de lit vont-elles dans les cheveux ?',
        "**Non, elles ne s'installent ni dans les cheveux ni sur le corps.** Elles piquent quelques minutes, puis repartent se cacher près du lit, contrairement aux poux (université du Kentucky).",
        "Elles peuvent piquer la nuque, le visage ou le bord du cuir chevelu, laissés à découvert pendant le sommeil. Des œufs collés aux cheveux font plutôt penser aux poux : demandez l'avis d'un pharmacien."),
    ],
    sources: [KY_PUNAISES, { label: 'EPA, How to Find Bed Bugs', url: 'https://www.epa.gov/bedbugs/how-find-bed-bugs' }],
  },
  'repulsif-punaises-de-lit': {
    blocks: [
      ...qr("Est-ce que l'eau de Javel tue les punaises de lit ?",
        "**Non, la javel est inefficace contre une infestation de punaises de lit.** L'université du Kentucky la classe parmi les produits à ne pas utiliser.",
        "Le problème est surtout l'accès : les punaises et leurs œufs sont au fond des coutures, des fentes du sommier et des plinthes, là où une lingette ne passe pas. Vous décolorez le matelas et le foyer reste en place."),
      ...qr("L'alcool tue-t-il les punaises de lit ?",
        "**Non, il ne vient pas à bout d'une infestation et il peut provoquer un incendie.** L'université du Kentucky le déconseille, et l'EPA rappelle que l'alcool à friction s'enflamme à la moindre étincelle ou cigarette.",
        "Sur un matelas ou un canapé, le danger dépasse de loin le résultat espéré. La chaleur du sèche-linge, la vapeur sèche et le froid professionnel atteignent les insectes sans imbiber la literie d'un liquide inflammable."),
      ...qr('Le bicarbonate de soude tue-t-il les punaises de lit ?',
        "**Non : une étude française publiée en 2024 l'a testé en laboratoire et l'a trouvé inefficace.** Le talc et l'argile verte ont échoué eux aussi.",
        "L'idée vient d'une confusion avec les poudres desséchantes, comme la [terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit), qui agissent en asséchant l'insecte et demandent elles-mêmes du temps."),
    ],
    sources: [EPA_PUNAISES, KY_PUNAISES, ETUDE_POUDRES],
  },
  'terre-de-diatomee-punaises-de-lit': {
    blocks: qr('Où acheter de la terre de diatomée, et la terre de Sommières convient-elle ?',
      "**On en trouve en jardinerie, en magasin de bricolage et en ligne, mais toutes ne se valent pas.** Dans une étude française de 2024, deux terres de diatomée achetées en grande surface ou pour litière étaient inefficaces contre les punaises de lit, contrairement à celle d'une société spécialisée.",
      "La même étude a testé la **terre de Sommières**, une argile connue pour enlever les taches de gras : elle a tué **75 à 100 %** des punaises exposées. C'est un résultat de laboratoire, avec des insectes placés au contact de la poudre. Dans une chambre, les punaises cachées et les œufs échappent au traitement, donc une poudre seule ne règle pas une infestation.",
      "Vérifiez que l'étiquette prévoit **l'usage contre les insectes rampants**, et évitez de respirer la poussière."),
    sources: [ETUDE_POUDRES],
  },
  'traiter-vetements-punaises-de-lit': {
    blocks: [
      ...qr('Combien de temps laisser les vêtements dans un sac poubelle ?',
        "**Jusqu'à un an si le sac est le seul traitement** : c'est la durée indiquée par l'EPA pour des objets enfermés dans un sac étanche. Quelques semaines ne suffisent pas, car les punaises supportent très longtemps le manque de nourriture.",
        "Le sac sert donc surtout à **transporter et isoler** le linge en attendant la machine à 60 °C, le sèche-linge ou le congélateur. Fermez-le dans la chambre, videz-le directement dans le tambour, puis jetez-le dehors."),
      ...qr('Les punaises de lit vivent-elles dans les vêtements ?',
        "**Elles s'y cachent, mais elles n'y vivent pas en permanence.** Elles préfèrent rester près du lit et ne s'installent pas sur le corps, contrairement aux poux (université du Kentucky).",
        "Un vêtement posé sur le lit, au sol ou dans une valise peut en revanche les transporter vers un autre logement. Le linge propre rangé loin du lit est moins exposé que le tas de la veille posé sur la chaise."),
    ],
    sources: [EPA_PUNAISES, KY_PUNAISES],
  },
  'cycle-de-vie-punaise-de-lit': {
    blocks: [
      ...qr('Une punaise de lit peut-elle se reproduire seule ?',
        "**Non, il faut un mâle et une femelle, mais une femelle déjà fécondée suffit à lancer une infestation.** Après un repas de sang, elle pond environ cinq œufs par jour, soit 200 à 500 au cours de sa vie (Wikipédia).",
        "C'est pour cela qu'un seul insecte trouvé dans une valise mérite une vraie inspection du lit et de ses alentours."),
      ...qr("En combien de temps une infestation de punaises de lit s'installe-t-elle ?",
        "**En quelques semaines à quelques mois**, selon la température et la présence de dormeurs. Les œufs éclosent en 7 à 15 jours environ, puis chaque jeune doit prendre un repas de sang avant chacune de ses mues.",
        "Au début, les insectes restent groupés près du lit. Si on attend, ils se dispersent dans les autres pièces et l'élimination devient plus difficile (université du Kentucky)."),
    ],
    sources: [WIKI_PUNAISE, KY_PUNAISES],
  },
  'oeufs-punaises-de-lit-reconnaitre-eliminer': {
    blocks: qr('Un œuf de punaise de lit est-il dur ou mou ?',
      "**Aucune des sources officielles que nous avons lues ne le classe dur ou mou : ce n'est pas un bon critère.** Il faut regarder sa taille (1 mm), sa couleur blanche, sa forme allongée et son petit couvercle.",
      "Le vrai indice au toucher, c'est qu'il **résiste quand on passe le doigt** : l'œuf est collant à la ponte et reste fixé au tissu ou au bois. Une poussière ou un grain de sel, eux, se déplacent aussitôt."),
    sources: [KY_PUNAISES, WIKI_PUNAISE],
  },
  'punaise-de-lit-a-quoi-ca-ressemble': {
    blocks: [
      ...qr('Combien de pattes a une punaise de lit ?',
        "**Six pattes, comme tous les insectes.** Si vous en comptez huit, c'est un acarien, une tique ou une araignée, pas une punaise de lit.",
        "Une photo nette prise de dessus, avec une pièce de monnaie à côté pour l'échelle, suffit en général pour compter les pattes et vérifier la forme du corps."),
      ...qr('Quel insecte ressemble à une punaise de lit ?',
        "**La punaise des chauves-souris est la plus ressemblante** : il faut un spécialiste pour la distinguer. Dans un logement, on confond surtout la punaise de lit avec l'anthrène, la tique et le jeune cafard (université du Kentucky).",
        "Pour trancher : l'anthrène adulte est rond et tacheté, la tique a huit pattes et le jeune cafard a de très longues antennes. La punaise de lit est ovale, plate, brun-roux et sans ailes. En cas de doute, comparez avec notre guide sur l'[anthrène ou la punaise de lit](/blog/anthrenes-origine-traitement)."),
    ],
    sources: [KY_PUNAISES],
  },
  'acariens-matelas': {
    blocks: [
      ...qr('Comment savoir si on a des acariens dans son lit ?',
      "**Partez du principe qu'il y en a, car presque toute literie en contient, et surveillez vos symptômes.** On ne les voit pas à l'œil nu : l'adulte mesure environ 0,5 mm et il faut un microscope (université du Kentucky).",
      "Le signe utile, c'est une gêne qui revient au lit : éternuements, nez bouché ou yeux qui piquent au réveil. Seul un médecin peut confirmer une allergie. Des boutons en ligne ou des taches noires font plutôt penser à des [punaises de lit](/blog/acariens-ou-punaises-de-lit), car les acariens de la poussière ne piquent pas.",
      "Mesurez aussi l'humidité de la chambre : sous **50 %**, ces acariens survivent difficilement."),
      ...qr('Comment tuer les acariens dans un matelas ?',
        "**Avec la chaleur ou un froid intense : lavage à 60 °C pour les housses et le linge, vapeur sèche ou cryogénie pour le matelas.** L'aspirateur, seul, retire une partie des poussières et peu d'acariens (université du Kentucky).",
        "Aucun traitement ne les élimine pour toujours. Une housse intégrale et une chambre aérée ralentissent leur retour."),
    ],
    sources: [{ label: 'Université du Kentucky, House Dust Mites (ENTFACT-646)', url: 'https://entomology.mgcafe.uky.edu/ef646' }],
  },
  'rat-dans-les-toilettes': {
    blocks: qr('La javel fait-elle fuir un rat dans les toilettes ?',
      "**Non, verser de la javel ne règle pas le problème.** Le rat repart dans la canalisation, et l'accès par lequel il est monté reste ouvert.",
      "Gardez la javel pour **nettoyer la cuvette une fois l'animal parti**, à la dose de l'étiquette, et sans jamais la mélanger à un détartrant ou à un autre produit. Pour empêcher le retour, il faut un clapet anti-retour et un traitement du réseau de l'immeuble."),
    sources: [UC_RATS],
  },
  'ultrasons-anti-rongeurs-efficaces': {
    blocks: qr('Quel bruit fait fuir les rats ?',
      "**Aucun bruit ne les fait partir durablement.** Un son fort et soudain peut faire détaler un rat, mais il revient si la nourriture et l'abri sont toujours là.",
      "Même les boîtiers à haute fréquence déçoivent : l'université de Californie les juge inefficaces contre les souris. Ce qui change la situation, ce sont les accès fermés, la nourriture supprimée et des pièges bien placés."),
    sources: [UC_SOURIS],
  },
  'rat-dans-les-murs-cloisons': {
    blocks: qr('La mousse expansive arrête-t-elle les rats ?',
      "**Non, un rat la ronge.** L'université de Californie cite la mousse, le plastique, le bois et le mastic parmi les matières qu'il traverse avec ses dents.",
      "Bouchez les ouvertures de plus de 6 mm avec de la **laine d'acier, du grillage métallique ou de la tôle**. Attendez toutefois que les rats soient éliminés : fermer trop tôt peut les enfermer dans la cloison."),
    sources: [UC_RATS],
  },
  'un-rat-vu-combien-en-tout': {
    blocks: qr('Combien de rats y a-t-il dans une colonie ?',
      "**Jusqu'à 200 surmulots, selon l'Office français de la biodiversité.** C'est un maximum : dans un immeuble, le groupe est souvent bien plus petit, et personne ne peut donner un nombre exact sans inspection.",
      "Pour estimer l'ampleur, on regarde la quantité de crottes fraîches, le nombre de passages gras le long des murs et les terriers actifs. Ces indices guident aussi le nombre de postes à installer."),
    sources: [],
  },
  'rats-dans-les-combles': {
    blocks: qr('Comment se débarrasser de rats dans des combles inaccessibles ?',
      "**On traite par les points de passage, sans avoir besoin d'entrer partout.** Le rat circule entre les combles, les murs et le toit : pièges et postes sécurisés se placent sur ces trajets, ou par une trappe de visite créée au bon endroit.",
      "Il faut ensuite inspecter la toiture, les gaines et les branches proches, puis fermer les accès. N'y jetez jamais de raticide en vrac : un cadavre dans un volume fermé est très difficile à retirer, comme l'explique notre article sur l'[odeur de rat mort dans un mur](/blog/rat-mort-dans-le-mur-odeur)."),
    sources: [UC_RATS],
  },
  'rats-cave-immeuble': {
    blocks: qr("J'ai un rat dans ma cave : que faire en premier ?",
      "**Prévenez le syndic ou le propriétaire par écrit, avec une photo, et retirez toute nourriture de la cave.** Un rat dans une cave concerne presque toujours plusieurs lots, donc agir seul ne suffit pas.",
      "Ensuite, surélevez les cartons, ne touchez pas les crottes à mains nues et ne posez pas de raticide à découvert. Vérifiez aussi le bas de la porte : un jeune rat passe sous **un jour d'environ 1,3 cm** (université de Californie)."),
    sources: [UC_RATS],
  },
  'raticide-chien-chat-risques': {
    blocks: [
      ...qr('En combien de temps meurt un rat empoisonné ?',
        "**Entre 4 jours et 2 semaines après le début de la consommation**, avec les raticides anticoagulants, les plus courants (EPA).",
        "Pendant ce délai, le rat continue de se déplacer. Il peut donc mourir dans une cloison ou être attrapé par un animal : ramassez les cadavres avec des gants et gardez vos animaux à l'écart de la zone traitée."),
      ...qr('Mon chien a mangé un rat empoisonné : que faire ?',
        "**Appelez tout de suite un vétérinaire, même si votre chien va bien.** Les signes d'un anticoagulant peuvent n'apparaître que jusqu'à cinq jours plus tard (National Pesticide Information Center).",
        "Notez l'heure, le poids du chien et, si possible, le nom du produit. Ne le faites pas vomir de votre propre initiative. Faiblesse, respiration difficile, gencives pâles ou saignements sont des signes d'urgence."),
    ],
    sources: [EPA_RATICIDE, { label: 'National Pesticide Information Center, Rodenticides', url: 'https://npic.orst.edu/factsheets/rodenticides.html' }],
  },
  'souris-par-ou-entrent-elles': {
    blocks: qr('Une souris peut-elle passer sous une porte ?',
      "**Oui, dès que le jour atteint environ 6 mm** (université de Californie). C'est l'épaisseur d'un crayon : beaucoup de portes de cave, de garage et de palier laissent donc le passage.",
      "Posez un bas de porte rigide ou une brosse dense, et contrôlez les deux angles, où l'usure laisse souvent un vide."),
    sources: [UC_SOURIS],
  },
  'souris-dans-les-murs-cloisons': {
    blocks: [
      ...qr('Que mangent les souris dans les murs ?',
        "**Presque rien sur place : elles sortent se nourrir dans la cuisine, la cave ou les placards.** Le mur leur sert d'abri, et leur préférence va aux céréales et aux graines (université de Californie).",
        "C'est une bonne nouvelle pour le piégeage : couper l'accès aux paquets ouverts, aux miettes et aux croquettes les pousse à visiter les pièges."),
      ...qr('Comment attraper une souris dans un mur ?',
        "**En plaçant les pièges à la sortie du mur, pas dedans.** Repérez le trou, les crottes ou le passage de tuyau qu'elle emprunte, puis posez les pièges contre la plinthe, de part et d'autre.",
        "Inutile de casser la cloison au hasard. Rebouchez seulement quand il n'y a plus ni bruit ni crottes fraîches."),
    ],
    sources: [UC_SOURIS],
  },
  'crottes-de-rat-ou-de-souris-reconnaitre': {
    blocks: qr('Une crotte noire avec un bout blanc : de quel animal ?',
      "**D'un oiseau ou d'un lézard, pas d'un rongeur.** Le blanc est de l'acide urique : les oiseaux et les reptiles l'évacuent sous forme solide avec leurs selles (Wikipédia).",
      "Une petite crotte sombre à pointe blanche, sur un mur ou une terrasse au soleil, fait penser au lézard. Une fiente étalée et surtout blanche vient plutôt d'un oiseau. Celles du rat et de la souris sont sombres d'un bout à l'autre."),
    sources: [{ label: 'Wikipédia, Acide urique', url: 'https://fr.wikipedia.org/wiki/Acide_urique' }],
  },
  'nid-de-guepes-que-faire': {
    blocks: [
      ...qr('Qui appeler pour un nid de guêpes ?',
        "**Une entreprise spécialisée dans la destruction de nids**, ou le 15 et le 112 si quelqu'un fait un malaise après une piqûre. En location ou en copropriété, prévenez aussi le propriétaire ou le syndic.",
        "Avant d'appeler, notez de loin l'emplacement, la hauteur et l'heure à laquelle vous voyez le plus d'allers et retours. Ces trois informations permettent de prévoir le bon matériel."),
      ...qr("La destruction d'un nid de guêpes est-elle gratuite ?",
        "**En général non : chez un particulier, l'intervention est à la charge de l'occupant ou du propriétaire.** Certaines communes proposent une aide, donc un appel à votre mairie vaut la peine.",
        "Demandez un prix ferme avant le déplacement. Chez nous, le devis est gratuit."),
      ...qr('Peut-on laisser un nid de guêpes ?',
        "**Oui, s'il est loin de tout passage**, car la colonie meurt à l'automne et les guêpes chassent beaucoup d'autres insectes. Dans ce cas, balisez la zone et n'y touchez pas.",
        "Faites-le détruire s'il est près d'une porte, d'une fenêtre, d'une aire de jeux ou si une personne allergique vit là. Plus la saison avance, plus la colonie est grande et défend son nid (université de Californie)."),
      ...qr('Que faire avec un nid de guêpes dans la terre ?',
        "**Éloignez-vous, ne bouchez pas le trou et ne versez rien dedans.** Les guêpes occupent souvent un ancien terrier de rongeur, et le nid peut être bien plus large que l'entrée.",
        "Posez un repère visible à plus de 5 mètres, rentrez les animaux et suspendez la tonte. Les vibrations d'une tondeuse suffisent à faire sortir la colonie."),
      ...qr('Que faire avec un nid de guêpes dans un mur ?',
        "**Laissez l'entrée ouverte et faites traiter le nid par cette ouverture.** Si vous la bouchez, les guêpes cherchent une autre issue, parfois vers l'intérieur du logement.",
        "Surveillez aussi une tache humide sur la cloison : les guêpes agrandissent leur cavité en humidifiant la matière, ce qui peut finir par percer le mur ou le plafond (université de Californie)."),
      ...qr('Comment enlever un nid de guêpes ?',
        "**On neutralise d'abord la colonie, on retire le nid ensuite.** Décrocher un nid actif, le brûler ou l'arroser provoque une attaque groupée.",
        "Le technicien travaille en combinaison, traite par l'entrée, attend l'arrêt de l'activité, puis retire le nid s'il est accessible. Un nid vide trouvé en hiver peut, lui, être décroché. Voir notre page sur la [destruction de nid de guêpes](/services/guepes-frelons)."),
    ],
    sources: [UC_GUEPES, AMELI_PIQURES],
  },
  'nid-guepes-ou-frelons-reconnaitre': {
    blocks: qr('Combien y a-t-il de guêpes ou de frelons dans un nid ?',
      "**De 1 500 à 15 000 guêpes selon l'espèce, et près de 2 000 ouvrières dans les plus gros nids de frelons asiatiques.** Ces chiffres viennent de l'université de Californie et du Muséum national d'histoire naturelle.",
      "Ils correspondent à une colonie à son maximum, en fin d'été ou en automne. Au printemps, le nid débute avec une seule reine."),
    sources: [UC_GUEPES],
  },
  'guepes-tout-savoir': {
    blocks: [
      ...qr('Combien de temps faut-il aux guêpes pour construire un nid ?',
      "**Tout le printemps et l'été : le nid grandit tant que la colonie grandit.** La reine commence seule, avec 20 à 30 cellules, puis les premières ouvrières prennent le relais (Wikipédia).",
      "Le nid paraît donc surgir d'un coup en juillet alors qu'il existe depuis des semaines. Il est fait de fibres de bois mâchées et mélangées à de la salive."),
      ...qr('Pourquoi y a-t-il autant de guêpes dans mon jardin ?',
        "**Parce qu'elles y trouvent à manger, ou parce qu'un nid est proche.** Fruits tombés, boissons sucrées, viande du barbecue et insectes les attirent.",
        "Observez leurs trajets : des guêpes dispersées cherchent de la nourriture, alors qu'une file qui passe toujours par le même trou révèle un nid. Dans ce cas, restez à au moins 5 mètres."),
    ],
    sources: [WIKI_GUEPE],
  },
  'frelon-asiatique-tout-savoir': {
    blocks: [
      ...qr('Que mangent les frelons asiatiques ?',
        "**Surtout des insectes, qu'ils capturent pour nourrir leurs larves** : environ 40 % d'abeilles, 30 % de mouches et 20 % de guêpes (Wikipédia).",
        "Un seul nid peut consommer plus de 11 kg d'insectes par an. C'est ce qui explique l'inquiétude des apiculteurs."),
      ...qr('Combien de temps vit un frelon asiatique ?',
        "**Environ un an pour la reine.** La colonie, elle, ne dure qu'une saison : elle démarre au printemps et le nid est abandonné pendant l'hiver (Wikipédia).",
        "Seules les jeunes reines fécondées passent l'hiver, cachées à l'abri. Beaucoup n'y survivent pas, mais les autres fondent chacune un nouveau nid."),
      ...qr('Combien de morts par an à cause du frelon asiatique ?',
        "**Il n'existe pas de chiffre fiable pour cette seule espèce.** En France, on estime entre 10 et 20 décès par an pour les piqûres de tous les hyménoptères réunis : abeilles, guêpes, bourdons et frelons.",
        "Le danger vient surtout de l'allergie, des piqûres multiples et des piqûres dans la bouche ou la gorge. Dans ces trois cas, appelez le 15 ou le 112. Les démarches de signalement sont dans notre article sur la [loi de 2025](/blog/frelon-asiatique-loi-2025-qui-prevenir)."),
    ],
    sources: [WIKI_FRELON, AMELI_PIQURES],
  },
  'piqure-guepe-frelon-que-faire': {
    blocks: qr('Faut-il mettre du chaud ou du froid sur une piqûre de guêpe ?',
      "**Du froid.** L'Assurance Maladie conseille d'appliquer de la glace enveloppée dans un tissu, pour ne pas brûler la peau.",
      "Elle ne recommande pas d'approcher une source de chaleur, et une brûlure s'ajouterait à la piqûre. En cas de gêne pour respirer, de gonflement du visage ou de malaise, appelez le 15 ou le 112 sans attendre."),
    sources: [AMELI_PIQURES],
  },
  'moucherons-cuisine': {
    blocks: qr('Que mangent les moucherons ?',
      "**Des matières humides en fermentation ou en décomposition** pour ceux de la cuisine : fruits trop mûrs, fonds de bouteille, dépôt dans le siphon.",
      "Ceux des plantes sont différents : leurs larves consomment surtout les champignons et la matière organique du terreau, parfois les racines (université de Californie). Retirer cette nourriture agit plus longtemps que tuer les adultes."),
    sources: [{ label: 'Université de Californie (UC IPM), Fungus Gnats', url: 'https://ipm.ucanr.edu/home-and-landscape/fungus-gnats/' }],
  },
  'fourmis-volantes-maison': {
    blocks: qr('Les fourmis volantes piquent-elles ?',
      "**Rarement : elles volent pour se reproduire, pas pour attaquer.** Les mâles n'ont pas d'aiguillon, et la fourmi noire des jardins, fréquente chez nous, n'en possède pas de fonctionnel.",
      "Seules les reines de certaines espèces, comme les fourmis rouges, ont un aiguillon et peuvent piquer si on les serre. Dans la maison, le vrai sujet est donc le nid : un essaim qui sort d'une plinthe indique une colonie installée."),
    sources: [WIKI_FOURMI, AMELI_PIQURES, { label: 'Wikipedia (en), Formicinae : pas d’aiguillon fonctionnel', url: 'https://en.wikipedia.org/wiki/Formicinae' }],
  },
  'fourmis-tout-savoir-mode-de-vie-reproduction': {
    blocks: [
      ...qr('La fourmi est-elle ovipare ou vivipare ?',
      "**La fourmi est ovipare : la reine pond des œufs.** Chacun passe ensuite par trois étapes, larve, nymphe puis adulte (Wikipédia).",
      "Un œuf fécondé donne une femelle, ouvrière ou reine. Un œuf non fécondé donne un mâle. Les petits grains blancs que les ouvrières transportent quand on ouvre un nid sont d'ordinaire des larves et des cocons, plus gros que les œufs."),
      ...qr('Où vivent les fourmis ?',
        "**Le plus souvent dans le sol, près des bâtiments, des trottoirs ou des arbres** (université de Californie). Elles nichent aussi sous les pierres, les planches et les souches.",
        "Celles que vous voyez dans la cuisine habitent donc en général dehors. Suivez leur file jusqu'à la fissure d'entrée : c'est là que le traitement doit commencer."),
    ],
    sources: [WIKI_FOURMI, { label: 'Université de Californie (UC IPM), Ants', url: 'https://ipm.ucanr.edu/home-and-landscape/ants/' }],
  },
  'cafards-appartement-causes-solutions': {
    blocks: qr("Qu'est-ce qui attire les cafards dans un appartement ?",
      "**L'eau, la nourriture et les cachettes chaudes et sombres.** Des miettes ou une fuite sous l'évier suffisent, même dans un logement bien tenu (université de Californie).",
      "Commencez par la fuite et le dessous du réfrigérateur, puis fermez les paquets et sortez la poubelle le soir. Ces gestes ne tuent pas une colonie installée, mais ils rendent les appâts bien plus attirants."),
    sources: [UC_CAFARDS],
  },
  'cafard-ou-blatte-difference': {
    blocks: qr('À quoi ressemble un cafard ?',
      "**À un insecte plat et ovale, brun clair à noir, avec six pattes épineuses et de longues antennes fines.** Le plus courant, la blatte germanique, mesure 13 à 16 mm (Wikipédia) et porte deux bandes sombres derrière la tête.",
      "Le jeune cafard n'a pas d'ailes, est plus foncé et ne mesure que 3 mm à l'éclosion. S'il file se cacher dès que vous allumez la cuisine, le doute est faible."),
    sources: [{ label: 'Wikipédia, Blatte germanique', url: 'https://fr.wikipedia.org/wiki/Blattella_germanica' }],
  },
  'mites-vetements-origine-traitement-prevention': {
    blocks: [
      ...qr('Les mites sont-elles des papillons ?',
        "**Oui, la mite des vêtements est un petit papillon de nuit** d'environ 7 à 10 mm (Wikipédia). Les trous, eux, sont faits par sa chenille.",
        "Contrairement à beaucoup de papillons de nuit, elle n'est pas attirée par la lumière : elle vole mal et reste près du placard infesté (université de Californie)."),
      ...qr('Combien de temps faut-il à une mite pour trouer un vêtement ?',
        "**Quelques semaines peuvent suffire, une fois l'œuf éclos.** Les œufs éclosent en 4 à 10 jours par temps chaud, puis la larve se nourrit pendant au moins 35 jours, et jusqu'à deux ans et demi (université de Californie).",
        "Les premiers dégâts se cachent sous les cols et dans les plis. Un lainage rangé sale et jamais sorti est le plus exposé."),
    ],
    sources: [UC_MITES, { label: 'Wikipédia, Mite des vêtements', url: 'https://fr.wikipedia.org/wiki/Tineola_bisselliella' }],
  },
  'mites-alimentaires-cuisine': {
    blocks: qr('Où se trouve le nid des mites alimentaires ?',
      "**Dans un paquet d'aliments secs : il n'y a pas de nid au sens propre.** Farine, riz, céréales, fruits secs, chocolat ou croquettes, c'est le paquet qui contient des fils de soie et des larves.",
      "Ouvrez tout, même les emballages neufs, car l'infestation arrive en général avec un produit déjà contaminé (université de Californie). Contrôlez ensuite les angles du placard, où les chenilles tissent leur cocon."),
    sources: [{ label: 'Université de Californie (UC IPM), Pantry Pests', url: 'https://ipm.ucanr.edu/home-and-landscape/pantry-pests/' }],
  },
  'puces-tout-savoir': {
    blocks: qr('Les puces volent-elles ou sautent-elles ?',
      "**Elles sautent, elles ne volent pas : la puce n'a pas d'ailes.** Elle peut franchir jusqu'à 150 fois sa propre longueur.",
      "Pour vérifier, marchez dans la pièce avec des chaussettes blanches remontées jusqu'aux genoux : les puces sautent dessus et se voient tout de suite (université de Californie). Si votre insecte vole, ce n'est pas une puce."),
    sources: [UC_PUCES],
  },
  'puces-retour-de-vacances-logement-vide': {
    blocks: qr('Peut-on traiter les puces après avoir emménagé ?',
      "**Oui, mais c'est plus simple avant l'arrivée des meubles**, quand tous les sols sont accessibles. Une fois installé, il faut dégager les plinthes et le dessous des lits.",
      "Attendez-vous à voir encore des puces pendant **environ deux semaines** après le traitement, car celui-ci n'atteint pas les cocons. Aspirez chaque jour pendant cette période (université de Californie). Prévenez aussi le bailleur si les puces étaient là avant vous."),
    sources: [UC_PUCES],
  },
  'chenilles-processionnaires-cycle-dangers': {
    blocks: [
      ...qr('Les chenilles processionnaires deviennent-elles des papillons ?',
        "**Oui, des papillons de nuit gris de 35 à 40 mm d'envergure**, pour la processionnaire du pin (Wikipédia). Le papillon n'est pas la forme qui pose problème : ce sont les poils des chenilles qui sont urticants.",
        "Il sort de terre entre juin et septembre, puis pond de 150 à 220 œufs sur les rameaux ou les aiguilles d'un pin. Repérer le nid suivant commence donc dès l'automne."),
      ...qr("Quand les chenilles processionnaires descendent-elles de l'arbre ?",
        "**Surtout en mars et avril pour celles du pin.** Elles quittent alors le nid en file et s'enfoncent dans le sol pour se transformer (Wikipédia).",
        "Un hiver doux peut avancer la descente. Dès février, tenez le chien en laisse près des pins et gardez les enfants à distance."),
    ],
    sources: [WIKI_PROCESSIONNAIRE],
  },
  'chenilles-processionnaires-traitement-prevention': {
    blocks: qr("L'eau de Javel ou l'eau bouillante tuent-elles les chenilles processionnaires ?",
      "**N'essayez pas : même une chenille morte garde ses poils urticants.** Pour verser un liquide, il faut s'approcher, et le jet peut disperser ces poils vers vos yeux et votre peau.",
      "L'eau bouillante ajoute un risque de brûlure et la javel abîme le sol et les plantes. Éloignez enfants et animaux, puis faites retirer les nids ou la procession par une personne équipée."),
    sources: [WIKI_PROCESSIONNAIRE],
  },
  'vapeur-seche-punaises-de-lit': {
    blocks: qr('Quelle température tue les punaises de lit ?',
      "**Autour de 50 °C, à condition que cette chaleur atteigne la cachette.** L'université du Kentucky indique 49 à 54 °C pour le traitement professionnel d'une pièce entière.",
      "Monter le chauffage ne sert à rien et peut être dangereux, prévient l'EPA : les insectes se réfugient dans les zones plus fraîches. Pour le linge, visez 60 °C en machine. La vapeur doit sortir bien plus chaude, car elle refroidit très vite au contact du tissu."),
    sources: [KY_PUNAISES, EPA_PUNAISES],
  },
  'souris-dans-la-cuisine-que-faire': {
    blocks: qr('Où se cachent les souris la journée ?',
      "**Tout près de la nourriture, dans un endroit sombre et étroit** : derrière le réfrigérateur ou le four, sous l'évier, dans une cloison ou un faux plafond.",
      "Pour trouver la cachette, cherchez les crottes les plus nombreuses et des matériaux déchiquetés, papier, tissu ou isolant. C'est entre ce nid et la nourriture qu'il faut poser les pièges."),
    sources: [UC_SOURIS],
  },
  'rat-mode-de-vie': {
    blocks: qr('Que mange un rat ?',
      "**Presque tout, avec une préférence pour la viande** : restes de repas, graines, fruits tombés, croquettes et déchets. Un rat de 300 g avale une trentaine de grammes par jour.",
      "Il lui faut aussi de l'eau tous les jours. Réparer une fuite et rentrer la gamelle du chien le soir comptent donc autant que fermer la poubelle."),
    sources: [],
  },
}
