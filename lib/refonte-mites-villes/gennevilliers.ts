// Mites à Gennevilliers (25/12/2026). Angle : le placard tenu comme un entrepôt. Réception, quarantaine, rotation, inventaire, dans la ville du premier port fluvial de France.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/gennevilliers.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92036', 'Gennevilliers')
const VILLE = wiki('Gennevilliers', 'port, quartiers, cité-jardin, logement, transports')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un entrepôt contrôle ce qui entre, isole le lot douteux et fait sortir le plus ancien d’abord. Vos placards méritent la même rigueur dès que des mites s’en mêlent. À Gennevilliers, ville de quais et de réserves, nous retrouvons le lot infesté, farine ou lainage, et nous traitons autour.',
  societe: {
    titre: 'Société de désinsectisation à Gennevilliers (92230) : remonter du papillon au lot infesté',
    paras: [
      'Gennevilliers abrite le premier port fluvial français et environ **275 entreprises** dans sa zone industrielle (Wikipédia). Ici, chacun comprend ce qu’est un lot : une marchandise entrée tel jour, rangée à tel endroit. Une infestation de mites se raisonne pareil. Derrière les papillons, il y a un sac, une boîte ou un lainage précis. Notre **société de désinsectisation** cherche ce lot, le fait sortir, puis nettoie et traite la zone de stockage.',
      'Deux insectes partagent le même nom sans partager le même rayon. La **mite alimentaire** occupe le côté sec : semoule, céréales, fruits secs, cacao, croquettes. La **mite des vêtements** occupe le côté textile : laine, soie, fourrure, plumes, feutre, cuir. Elles ne se remplacent pas l’une l’autre, et une penderie saine ne dit rien de l’état du garde-manger. D’où notre première demande : une photo de l’insecte et le nom de la pièce.',
      'Nos techniciens **Certibiocide** partent de Saint-Maurice et interviennent 7j/7, y compris en soirée et le week-end, au même prix. Un véhicule banalisé est possible si vous ne tenez pas à informer le palier. Et si vos visiteurs marchent en file sur le plan de travail au lieu de voler, c’est une autre affaire : lisez la page [fourmis à Gennevilliers](/fourmis/gennevilliers).',
    ],
  },
  chiffres: [
    { valeur: '88,6 %', texte: 'des logements gennevillois sont des appartements (Wikipédia, 2019) : le stock de la famille tient dans quelques placards, tout près des fourneaux.', source: VILLE },
    { valeur: '50 979', texte: 'habitants sur 11,63 km², dont une large part occupée par le port et les entreprises : les quartiers habités sont bien plus serrés que la moyenne ne le laisse croire.', source: GEO },
    { valeur: '−18 °C', texte: 'pendant quatre jours : le séjour au congélateur conseillé pour un petit sac de graines suspect, à faire avant de le mettre en rayon.', source: UKY_612 },
    { valeur: '40 à 50', texte: 'œufs par femelle chez la mite des vêtements : un seul carton de lainages mal fermé peut contaminer l’étagère entière.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Du Luth au port : où dort le stock que les mites ont trouvé ?',
    intro: 'L’Insee partage la commune en cinq grands quartiers : Luth, Fossé de l’Aumône, Agnettes, Grésillons, Village-Chandon. À chacun son type de logement, donc sa façon de stocker et ses points à contrôler.',
    zones: [
      {
        nom: 'Le Luth et ses immeubles des années 1950 à 1970',
        texte: 'Au nord, le **Luth** est né de l’urbanisation massive de l’après-guerre et se trouve en pleine restructuration. Dans un appartement, le stock alimentaire se partage entre la cuisine, un cellier s’il existe, parfois un balcon fermé. Nous comptons ces emplacements avec vous avant d’ouvrir quoi que ce soit : la réserve que l’on oublie de citer est une excellente candidate. Pensez aussi au placard de l’entrée et au dessus des meubles hauts, où un sachet entamé se fait oublier.',
        photo: photoVille('gennevilliers', 'cite-rouge-renovation.jpg', 'Tours d’habitat social en rénovation à Gennevilliers', 'Des **tours en rénovation** à Gennevilliers : en appartement, un seul paquet de semoule infesté peut fournir toute la cuisine en mites.', 'Basile', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:D%C3%A9molition_partielle_de_la_cit%C3%A9_rouge_-_HLM_de_Gennevilliers.JPG'),
      },
      {
        nom: 'Les Agnettes et le marché couvert',
        texte: 'Quartier développé dans les années 1960 et 1970, les **Agnettes** réunissent l’hôtel de ville, un centre commercial et une station de la ligne 13. Le **marché couvert**, au bord des rails du tramway, complète l’offre. Épices, légumes secs, fruits à coque : rien n’interdit d’en acheter, au détail ou emballés. La précaution se place au retour, sur la table, quand on ouvre et que l’on transvase. C’est le quai de réception de votre cuisine.',
        photo: photoVille('gennevilliers', 'marche-couvert.jpg', 'La halle du marché couvert de Gennevilliers, son toit de tuiles orangées, ses verrières en arc et ses briques à losanges, au bord des rails du tramway', 'Le **marché couvert** : les denrées sèches gagnent à être ouvertes et transvasées dès l’arrivée à la maison, avant qu’une mite alimentaire ne s’étende.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_Couvert_-_Gennevilliers_(FR92)_-_2026-10-13_-_1.jpg'),
      },
      {
        nom: 'La cité-jardin et ses pavillons',
        texte: 'Construite de **1923 à 1934**, la **cité-jardin** compte **237 pavillons** et 186 logements en immeubles (Wikipédia). Une maison multiplie les magasins annexes : appentis, dessous d’escalier, combles. Une vieille couverture gardée pour bricoler, un tapis usé, des graines pour les mésanges : chaque dépôt peut avoir son insecte. Nous faisons le tour de tous, car traiter la chambre en laissant l’appentis en l’état revient à fermer une porte sur deux.',
        photo: photoVille('gennevilliers', 'cite-jardin-carte.jpg', 'Carte postale ancienne des pavillons à toits de tuiles et des clôtures de la cité-jardin de Gennevilliers', 'La **cité-jardin** sur une carte postale : dans un pavillon, un tapis relégué sous l’escalier peut servir de réserve aux mites des vêtements.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Gennevilliers.Cit%C3%A9-jardin.Office_public_HBM.jpg'),
      },
      {
        nom: 'Le Village et la place Jean-Grandel',
        texte: 'Autour de l’église Sainte-Marie-Madeleine, le **Vieux-Gennevilliers** garde des maisons anciennes et de petits immeubles. Les placards taillés dans l’épaisseur des murs, les planchers anciens et les toitures où un oiseau a pu nicher demandent une inspection patiente. Un **nid abandonné** figure parmi les sources de mites des vêtements citées par l’université du Kentucky : plumes et débris nourrissent les larves avant vos écharpes.',
        photo: photoVille('gennevilliers', 'maison-rue-felicie.jpg', 'Une maison ancienne de la rue Félicie à Gennevilliers, avec son toit de tuiles rouges, ses volets battants et son grand portail de bois', 'Une **maison ancienne rue Félicie** : sous un toit de tuiles, un nid vide peut entretenir des mites qui descendront vers les armoires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_26_Rue_F%C3%A9licie_-_Gennevilliers_(FR92)_-_2026-10-13_-_1.jpg'),
      },
      {
        nom: 'Le port, les entrepôts et les bureaux',
        texte: 'Darses, magasins, plateformes : à l’ouest, les denrées et les textiles se comptent en palettes. Un lot infesté au milieu d’un stock met ses voisins sous surveillance. Nous aidons l’exploitant à délimiter la zone, à écarter les références suspectes et à traiter les structures, rails, plinthes et fissures, sans toucher aux marchandises. Plus modestes, les salles de repos et leurs placards à café se contrôlent de la même manière.',
        photo: photoVille('gennevilliers', 'port.jpg', 'Vue aérienne des darses, des quais et des entrepôts du port de Gennevilliers', 'Le **port de Gennevilliers** vu du ciel : en entrepôt comme en cuisine, un lot infesté se repère, s’isole et se retire avant tout traitement des mites.', 'David.Monniaux', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Port_de_Gennevilliers_P1190109.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Rayon sec ou rayon laine : identifiez la mite de votre logement gennevillois',
    intro: 'Quatre images pour orienter l’enquête. Si aucune ne ressemble à ce que vous avez sous les yeux, envoyez la vôtre sur WhatsApp : nous vous répondrons par un nom d’espèce, pas par une supposition.',
    items: [
      {
        nom: 'Dans le rayon sec : la mite alimentaire',
        texte: 'Aussi appelée **pyrale des fruits secs**, elle porte deux teintes : du **gris clair** près de la tête, du **cuivre** vers l’arrière. Chaque femelle peut pondre de **100 à 300 œufs**. Le papillon que vous voyez n’abîme plus rien lui-même ; il annonce qu’une génération de larves a déjà mangé quelque part dans vos réserves. Notez la porte de placard la plus proche.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : deux couleurs sur l’aile, un seul rayon à fouiller, celui des denrées sèches.' },
      },
      {
        nom: 'Dans le bac à déchets du placard : un adulte mort',
        texte: 'Une balayette passée au fond de l’étagère ramène parfois un papillon desséché. Ne le jetez pas trop vite : la frontière entre les deux teintes reste lisible sur une photo nette. Regardez aussi ce qui l’accompagne. Des **fils soyeux**, des grains agglomérés, un petit ver **pâle ou rosé** de 12 à 14 mm confirment que le lot infesté est encore en rayon.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : photographiée sur papier blanc, elle s’identifie encore très bien.' },
      },
      {
        nom: 'Dans le rayon laine : la mite des vêtements',
        texte: 'Plus petite, entre **7 et 10 mm**, uniformément **dorée**, elle évite la lampe et file dans un pli quand on déplace un cintre. Adulte, elle ne se nourrit plus. Sa larve, elle, mange les fibres animales pendant **un mois à deux ans** selon les conditions. Un stock de lainages auquel on ne touche pas lui offre ce délai sans la déranger.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et furtive : on la découvre en bougeant ce qui n’avait pas bougé depuis longtemps.' },
      },
      {
        nom: 'Sur la marchandise : la trace des larves',
        texte: 'Fibres coupées, creux dans le tissu, **grains** teintés comme l’étoffe et petits **tubes de soie** dans les coutures : c’est le constat d’avarie. Les cols et les revers partent les premiers, car les traces de transpiration attirent les larves. Des dépouilles velues, sans aucun fil, orienteraient plutôt vers [l’anthrène](/blog/anthrenes-origine-traitement).',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué** : avant de décider du sort de la pièce, on vérifie celles qui étaient pliées contre elle.' },
      },
    ],
  },
  local: {
    titre: 'Réception, stockage, sortie : les trois failles d’un placard gennevillois',
    paras: [
      '**La réception.** Un paquet peut être contaminé avant même son achat, quel que soit le commerce. Les œufs sont trop discrets pour être vus en rayon, et personne n’a à s’en vouloir. Ce qui change tout, c’est le temps que le paquet passe chez vous dans son emballage d’origine. Transvasé dans un bocal à joint, un lot douteux reste seul avec ses larves ; laissé en carton, il partage avec toute l’étagère.',
      '**Le stockage.** Une réserve n’est pas un défaut : elle devient fragile quand on ne sait plus ce qu’elle contient. La mite alimentaire a une préférence pour les **farines grossières**, mais elle accepte aussi les noix, les légumineuses, les pâtes, le thé ou le lait en poudre. Côté textile, un manteau suspendu depuis trois hivers sans être porté est un lot dormant. À l’inverse, les vêtements portés régulièrement sont **rarement atteints**.',
      '**La sortie.** Un entrepôt fait partir le plus ancien en premier. À la maison, le réflexe contraire est tentant : on ouvre le paquet neuf, l’autre recule au fond. Or plus on compte d’insectes, plus l’infestation est ancienne, rappelle l’université du Kentucky. Un nuage de papillons au-dessus de l’évier renvoie donc plutôt vers le fond du placard que vers les achats de la semaine.',
      '**Le chauffage**, enfin, dérègle le calendrier. La mite alimentaire donne des papillons dès qu’il fait environ **20 °C** : dans une cuisine chauffée, elle se reproduit tout l’hiver. Attendre le froid pour en être débarrassé ne mène donc à rien en appartement. Le traitement peut se faire en toute saison, et le plus tôt évite de contaminer les courses à venir.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Gennevilliers (92230) : quatre postes, dans l’ordre',
    etapes: [
      { t: 'Poste 1 : l’enregistrement', x: 'Photo de l’insecte, photo du dégât, liste rapide des pièces où vous stockez quelque chose. Avec ces éléments, nous nommons l’espèce et annonçons un prix : **à partir de 120 € TTC** pour une cuisine ou une penderie, et un devis gratuit pour un logement entier ou une entreprise ([tarifs mites](/tarifs/mites)).' },
      { t: 'Poste 2 : l’inspection des lots', x: 'Chaque paquet sort, s’ouvre et passe à la lumière. Chaque lainage est retourné, coutures comprises. Le technicien sépare trois piles : sain, à assainir, à jeter. Il regarde ensuite le meuble vide, ses trous de fixation, ses charnières, puis la ligne où le mur rejoint le plafond.' },
      { t: 'Poste 3 : l’assainissement de la zone', x: '**Aspiration** des rainures et des cocons, **vapeur sèche** sur les surfaces et les tissus qui la tolèrent, **froid** pour les textiles fragiles. Si des larves se sont dispersées, un **insecticide ciblé** est déposé dans les fentes. Vos denrées, vos habits et votre literie n’en reçoivent jamais.' },
      { t: 'Poste 4 : la remise en rayon', x: 'Le technicien vous indique quand et comment regarnir. Des **pièges à phéromones** contrôlent ensuite s’il reste des mâles en vol. L’intervention est couverte par une **garantie d’un an**, avec un nouveau passage si besoin, et une attestation est rédigée pour votre bailleur ou votre employeur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Gennevilliers (92230) : cinq lots suspects, cinq scénarios types',
    cas: [
      { t: 'Le grand sac entamé, posé au sol', x: 'Situation type : un sac de semoule acheté en grand format, replié sur lui-même, côtoie des paquets de biscuits. Des vers grimpent au mur. Le sac est jeté, les paquets voisins sont ouverts un à un, le bas du meuble est aspiré et traité. La prochaine fois, le contenu ira dans deux bidons à joint plutôt que dans son sac.' },
      { t: 'Le carton de l’hiver, scellé au ruban adhésif', x: 'Imaginons des pulls empaquetés au printemps, sans lavage. À l’ouverture, trois sont troués et l’un porte de petits fourreaux de soie. Le carton part, les pulls sains passent au lavage à chaud ou au nettoyage à sec, et nous contrôlons l’endroit où la boîte a dormi : le sol, la plinthe, les boîtes d’à côté.' },
      { t: 'L’appentis du pavillon', x: 'Cas type en cité-jardin : des papillons dans la cuisine, des placards irréprochables, et un seau de graines pour oiseaux de l’autre côté du mur. Le foyer est dehors, l’effet est dedans. Nous assainissons les deux, puis le seau est remplacé par un récipient à couvercle étanche.' },
      { t: 'La salle de pause d’une entreprise', x: 'Supposons un placard commun : thé, sucre, gâteaux, céréales, sans propriétaire connu. Personne n’ose jeter, et les larves profitent de cette politesse. Nous vidons, trions avec un responsable désigné, traitons les fentes hors des heures de travail et laissons des consignes simples à afficher.' },
      { t: 'Le lot textile d’un petit entrepôt', x: 'Une palette de coussins garnis de plumes montre des fils et des trous. L’hypothèse à vérifier : ce lot est-il le seul ? Nous inspectons les références voisines, traitons les structures du local et proposons un devis selon la surface. Les pièces atteintes sont écartées par l’exploitant.' },
    ],
  },
  quiPaie: {
    titre: 'Bailleur, locataire, entreprise : à qui revient le traitement des mites à Gennevilliers ?',
    paras: [
      'La ville compte **57,7 % de logements sociaux** (Wikipédia, 2021), et la question du payeur mérite donc d’être claire dès le départ. Quand les mites viennent des provisions ou de la garde-robe de l’occupant, le traitement est en principe **pour lui**. Prévenir le bailleur reste utile, ne serait-ce que pour savoir si d’autres cuisines de la cage sont concernées.',
      'Si les insectes étaient là **à la remise des clés**, le raisonnement s’inverse. L’article 6 de la loi du 6 juillet 1989 demande au propriétaire de livrer un logement sans infestation d’espèces nuisibles et parasites. Cocons sous une étagère, larves dans un placard vide : prenez les photos avant d’installer vos affaires, puis écrivez au bailleur en joignant les images.',
      'Pour les **parties communes**, la désinsectisation est commandée par le bailleur ou le syndic et figure parmi les charges récupérables. Dans une entreprise, c’est la société occupante qui nous mandate. Notre article [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend ces cas, et notre attestation indique l’espèce et les pièces traitées pour éviter les discussions.',
    ],
  },
  faq: [
    { q: 'Je stocke de gros sacs de riz et de semoule à Gennevilliers : dois-je arrêter ?', a: 'Non. Répartissez-les en contenants à joint, notez la date d’ouverture et finissez l’ancien avant d’entamer le neuf. Ce n’est pas la quantité qui attire la mite alimentaire, c’est le sac entrouvert auquel personne ne touche.' },
    { q: 'Quel est le prix d’un traitement contre les mites à Gennevilliers ?', a: 'Pour une pièce, cuisine ou penderie, comptez **à partir de 120 € TTC**. Un appartement complet, un pavillon ou un local d’entreprise font l’objet d’un devis gratuit, établi d’après vos photos. Le détail est sur [notre page tarifs](/tarifs/mites).' },
    { q: 'J’habite au Luth et je vois des papillons sur le palier : que faire ?', a: 'Photographiez-en un, puis contrôlez vos propres denrées avant de chercher ailleurs. Si votre cuisine est saine, signalez la situation au gardien ou au bailleur. Un papillon de mite alimentaire vole, et le foyer peut se trouver derrière une autre porte.' },
    { q: 'Les mites peuvent-elles venir du port de Gennevilliers ?', a: 'Rien ne permet de l’affirmer pour un logement. Le chemin le plus simple reste un paquet acheté, rapporté et rangé chez soi. Cherchez d’abord dans vos placards : c’est là que le foyer se laisse trouver, et c’est là qu’il se traite.' },
    { q: 'Mon pavillon de la cité-jardin a un appentis : faut-il l’inspecter ?', a: 'Oui, surtout s’il abrite des graines, des croquettes, une vieille couverture ou un tapis. Les deux mites peuvent s’y installer sans que vous les voyiez. Nous l’incluons dans la visite dès que vous nous le signalez au moment du devis.' },
    { q: 'Traitez-vous les entrepôts et les bureaux de la zone portuaire ?', a: 'Oui, sur devis, en semaine comme le week-end. Précisez la nature du stock, la surface et vos contraintes d’accès. La page [professionnels](/professionnels) présente notre manière de travailler avec les entreprises.' },
    { q: 'J’achète mes épices en vrac au marché couvert : quel contrôle faire chez moi ?', a: 'Étalez-les une minute sur une assiette claire et cherchez des fils, des grains collés, une larve. Rien de suspect : un petit bocal fermé. Un doute : ne les mélangez pas à un bocal déjà entamé, et envoyez-nous une photo.' },
    { q: 'On emménage aux Grésillons dans un logement vide : comment vérifier les placards ?', a: 'Avec une lampe rasante. Regardez le dessous des tablettes, les charnières, les trous de réglage et l’angle du plafond, là où la larve de mite alimentaire tisse son **cocon**. Des petits étuis blanchâtres se photographient avant tout nettoyage, pour l’état des lieux.' },
    { q: 'Comment mettre un aliment en quarantaine ?', a: 'Placez-le seul dans une boîte transparente bien fermée et surveillez-le quelques semaines. Les œufs de mite alimentaire éclosent en **2 à 14 jours** : si des larves ou des fils apparaissent, jetez le contenu dans un sac noué. La boîte, elle, se lave et resservira.' },
    { q: 'Et pour un vêtement acheté d’occasion ?', a: 'Même idée : il attend dans un sac fermé, puis passe au lavage à chaud, au sèche-linge ou au nettoyage à sec selon son étiquette. S’il est trop délicat, le froid prend le relais. Il ne rejoint la penderie qu’ensuite. Ce sas évite bien des traitements.' },
    { q: 'Quelles denrées faut-il contrôler en premier ?', a: 'La farine complète et la semoule, puis les fruits à coque, les céréales, le chocolat et les croquettes. Continuez par le thé, les épices et les légumes secs. Une composition d’épis ou de fleurs séchées compte aussi : elle peut nourrir des larves.' },
    { q: 'J’ai jeté le paquet infesté, pourquoi reste-t-il des papillons ?', a: 'Parce que des larves l’avaient déjà quitté. Une fois nourries, elles vont tisser leur cocon ailleurs, dans une fente ou en haut d’un mur, et l’adulte en sort plus tard. Si le défilé se prolonge, un second lot reste à découvrir.' },
    { q: 'Un tapis rangé debout dans un cellier risque-t-il quelque chose ?', a: 'S’il est en laine, oui. Les larves aiment l’ombre et le calme, et elles attaquent les bords et le dessous. Déroulez-le, aspirez les deux faces et regardez la trame. Des plaques de soie ou des zones rases doivent vous faire appeler.' },
    { q: 'Le désordre d’une réserve provoque-t-il les mites ?', a: 'Non, il les cache. Une étagère impeccable peut recevoir un paquet contaminé. Mais dans une réserve encombrée, on s’en aperçoit plus tard, et la population a le temps de grossir.' },
    { q: 'Une plaquette de cèdre protège-t-elle les lainages stockés ?', a: 'Ne comptez pas dessus : l’université du Kentucky juge le cèdre rarement efficace. La protection vient d’un textile **propre**, d’un contenant **étanche** et d’un contrôle de temps à autre. Si des larves sont déjà là, il faut traiter.' },
    { q: 'Quel est le rôle des pièges posés après votre passage ?', a: 'Celui d’un inventaire. Ils attirent les **mâles** de l’espèce visée ; leur nombre renseigne sur ce qui reste. Ils n’attrapent ni les femelles ni les larves et ne constituent pas un traitement à eux seuls.' },
    { q: 'Un placard infesté de mites menace-t-il la santé du foyer ?', a: 'Aucune des deux ne pique et on ne leur connaît pas de maladie transmise. Des réactions allergiques sont possibles avec la mite des vêtements. Un aliment plein de soie et de déjections se jette, par simple hygiène ; pour tout symptôme, voyez un médecin.' },
    { q: 'Faut-il vider tout l’appartement avant votre venue ?', a: 'Non. Dégagez l’accès aux meubles concernés et laissez les paquets en place : l’endroit où se trouve le foyer nous renseigne. Le technicien organise le tri avec vous et indique ce qui doit rester dehors pendant le traitement.' },
    { q: 'Venez-vous aussi autour de Gennevilliers ?', a: 'Oui : [Asnières-sur-Seine](/mites/asnieres-sur-seine), [Colombes](/mites/colombes), [Villeneuve-la-Garenne](/mites/villeneuve-la-garenne), [L’Île-Saint-Denis](/mites/l-ile-saint-denis) et, de l’autre côté de la Seine, [Argenteuil](/mites/argenteuil). Notre méthode complète de traitement est décrite sur la page [mites : notre service](/services/mites).' },
    { q: 'Que dois-je vous dire au téléphone pour gagner du temps ?', a: 'Trois choses : la pièce où volent les papillons, la liste de vos réserves, cave et balcon compris, et la date des premiers signes. Au **07 68 07 72 19**, notre exterminateur peut alors chiffrer et vous dire quoi isoler d’ici sa venue.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    VILLE,
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Gennevilliers (92230) : la fiche de stock en 7 lignes',
      points: [
        '**Nature** : mite alimentaire au garde-manger, mite des vêtements sur les fibres animales.',
        '**Origine** : un lot précis, sac, carton, tapis ou nid, à retrouver avant de traiter.',
        '**Premier geste** : isoler ce qui est suspect dans un sac fermé, sans tout déplacer.',
        '**Traitement** : aspiration, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Contrôle** : pièges à phéromones après le passage, pour vérifier la baisse.',
        '**Coût** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([voir les tarifs](/tarifs/mites)).',
        '**Disponibilité** : 7j/7, urgence comprise, garantie 1 an, attestation sur demande.',
      ],
    },
    barometre: 'Nos données sur les œufs, les larves et les températures proviennent des sources listées en bas de page. Pour creuser le sujet : [les mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) d’un côté, [l’origine des mites de vêtements](/blog/mites-vetements-origine-traitement-prevention) de l’autre.',
    interventionNote: 'L’insecte trouvé dans la réserve n’a pas d’ailes, ou ne ressemble à aucune des quatre photos ? Passez par [notre outil d’identification](/identifier-nuisible) avant de vider vos étagères.',
    methodes: {
      titre: 'Élimination des mites : quel outil pour quelle zone de stockage ?',
      intro: 'Une tablette, un rail de penderie, une palette ou un manteau ne supportent pas les mêmes gestes. Nous associons les méthodes selon ce qui est touché, et le technicien vous explique son choix sur place.',
      items: [
        { t: 'Pour l’étagère : aspirer dans les trous', x: 'Un chiffon glisse au-dessus des œufs et des cocons logés dans les perçages. Un embout étroit les en retire. C’est le premier geste, quelle que soit l’espèce, et le contenu de l’aspirateur sort du logement après usage.' },
        { t: 'Pour le meuble et le tapis : la vapeur sèche', x: 'Elle agit par la chaleur, sans laisser de résidu de produit, sur les matériaux qui l’acceptent. Nous insistons sur les arêtes, les dessous et les jonctions, là où les larves se tiennent.' },
        { t: 'Pour la pièce fragile : le froid', x: 'Soie, fourrure, lainage ancien : **au moins deux semaines entre −18 et −20 °C**, dans un sac étanche, selon English Heritage. Une durée longue, mais qui épargne la fibre.' },
        { t: 'Pour la fissure : l’insecticide ciblé', x: 'Il vise les larves parties hors du lot : derrière une plinthe, sous un caisson, dans un joint. Son application est réservée au technicien, en quantité mesurée et loin des denrées.' },
        { t: 'Pour le suivi : le piège à phéromones', x: 'Un relevé régulier vaut mieux qu’une impression. Moins de captures au fil des semaines, et l’on sait que le lot infesté était bien le dernier.' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de nous confier un traitement des mites à Gennevilliers',
      items: [
        { t: 'Nous cherchons un lot, pas un coupable', x: 'Aucun jugement sur vos placards : seulement une méthode pour retrouver le paquet ou le textile en cause.' },
        { t: 'Nous parlons aux deux publics', x: 'Une famille aux Agnettes et un responsable de site au port n’ont pas les mêmes contraintes. Nos horaires s’adaptent aux deux.' },
        { t: 'Nous limitons les pertes', x: 'Le tri par piles évite de jeter ce qui est sain. Une conserve, un bocal fermé ou un manteau propre n’ont pas à partir avec le reste.' },
        { t: 'Nous annonçons le tarif d’abord', x: 'Prix fixé d’après photos, à partir de 120 € TTC, identique un mardi matin et un dimanche soir.' },
        { t: 'Nous signons ce que nous faisons', x: 'Espèce, pièces, méthodes : l’attestation peut être remise à un bailleur, à un syndic ou lors d’un contrôle d’hygiène.' },
        { t: 'Nous restons engagés un an', x: 'Des larves réapparaissent dans la pièce traitée ? Le dossier est rouvert et nous repassons si besoin.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Gennevilliers : bloquer le lot, garder les preuves',
      faire: [
        'Emballer le paquet suspect **là où il est**, puis le mettre à l’écart.',
        'Lister toutes vos **réserves**, y compris celles du balcon et de la cave.',
        'Prendre en photo une **larve** à côté d’une pièce de monnaie.',
        'Garder les **courses du jour** hors du meuble touché.',
        'Regrouper les lainages douteux dans un **sac étanche** unique.',
      ],
      eviter: [
        'Transférer un sac infesté dans un **bocal propre** sans l’avoir trié.',
        'Donner des vêtements **troués** ou des denrées douteuses à un proche.',
        'Pulvériser un **aérosol** sur des paquets, du linge ou un matelas.',
        'Réemployer des **boules antimites** anciennes : le paradichlorobenzène est interdit comme biocide dans l’Union européenne depuis 2008.',
        'Compter sur un **hiver froid** pour vider une cuisine chauffée.',
      ],
      note: 'Pas sûr du rayon concerné ? Notre comparatif [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous évitera d’inspecter la mauvaise pièce.',
    },
    tarifsIntro: 'À Gennevilliers, trois données suffisent pour établir votre prix : l’espèce, le nombre de pièces et le volume à trier. Une cuisine de deux-pièces et la réserve d’un entrepôt ne demandent évidemment pas le même temps ; vous recevez un montant clair avant notre déplacement.',
    garantie: {
      titre: 'Mites et garantie à Gennevilliers : après le traitement, la remise en rayon',
      paras: [
        'Le lot infesté est parti, le traitement est terminé, les étagères sont à nouveau garnies. Pendant quelques semaines, un ou deux papillons peuvent encore sortir d’un cocon resté caché. Notez-les sans vous alarmer : ce sont des retardataires, et la courbe doit descendre.',
        'Si elle remonte, si une nouvelle larve apparaît dans un bocal ou sur un lainage, prévenez-nous avec une photo. Notre **garantie d’un an** permet de reprendre l’enquête et de traiter à nouveau si besoin. De votre côté, l’accord est simple : denrées en contenants fermés, textiles rangés propres, et aucun vieux carton remis en service sans contrôle.',
      ],
    },
    pros: {
      titre: 'Entreprises du port, commerces, hébergements : les mites côté professionnels',
      intro: 'Avec une zone industrielle de cette taille, Gennevilliers est une ville où le stock est un métier. Nous intervenons sur devis, à l’heure qui gêne le moins l’exploitation, et chaque visite laisse une trace écrite.',
      items: [
        { t: 'Logistique et négoce alimentaire', x: 'Repérage des références touchées, traitement des structures, surveillance par pièges. Le règlement (CE) n° 852/2004 attend des exploitants une maîtrise des organismes nuisibles.' },
        { t: 'Restauration collective', x: 'Contrôle des réserves sèches avant ou après le service, avec un compte rendu à joindre à votre dossier d’hygiène.' },
        { t: 'Stock textile et ameublement', x: 'Laine, feutre, plumes, cuir : nous délimitons la zone atteinte et vérifions les allées voisines avant que les pièces ne repartent.' },
        { t: 'Bailleurs et gestionnaires', x: 'Un logement libéré se contrôle vide et se traite plus facilement. Vous recevez une attestation avant l’arrivée du locataire suivant.' },
      ],
    },
    prevention: {
      titre: 'Cinq règles de magasinier contre le retour des mites',
      items: [
        { t: 'Une date sur chaque bocal', x: 'Un bout de ruban, un feutre : la date d’ouverture évite les fonds de paquet sans âge.' },
        { t: 'Rien de neuf devant l’ancien', x: 'On décale l’existant vers l’avant à chaque retour de courses. Les denrées circulent, les larves n’ont pas le temps.' },
        { t: 'Un sac d’attente pour l’occasion', x: 'Tout textile qui arrive d’une autre maison patiente en sac clos avant lavage ou nettoyage.' },
        { t: 'Un rayon vide deux fois l’an', x: 'Videz une étagère entière, aspirez-la, regardez dessous. Une étagère à la fois, c’est vite fait.' },
        { t: 'Zéro réserve sans responsable', x: 'Appentis, cellier, placard du bureau : si personne ne sait ce qu’il y a dedans, il est temps d’ouvrir.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Gennevilliers (92230) : bloquer la propagation dès l’appel',
      paras: [
        'Des larves dans les céréales du petit-déjeuner, une livraison à contrôler avant expédition, un costume de cérémonie grignoté : dites-nous d’emblée qu’il s’agit d’une **urgence** et ce qui est en jeu. Nous vous indiquons d’abord ce qu’il faut isoler, puis nous fixons le rendez-vous, week-end et jours fériés compris, sans supplément.',
        'Téléphonez au **07 68 07 72 19** ou envoyez vos images par WhatsApp. Un technicien identifie l’espèce, chiffre l’intervention et vient de Saint-Maurice avec le matériel adapté à votre stock, qu’il tienne dans un tiroir ou dans un hangar.',
      ],
    },
    mairieNote: 'La **mairie de Gennevilliers** n’intervient pas dans les placards d’un logement privé. Adressez-vous à votre **bailleur** ou à votre **syndic** si les insectes viennent d’un local commun ; le service communal d’hygiène peut être sollicité quand un logement insalubre entretient une infestation dans l’immeuble.',
  },
}

export default fiche
