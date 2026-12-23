// Fourmis à Levallois-Perret (92300) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : le petit logement, où le placard fait concurrence à l’appât (15 811 résidences principales d’une ou deux pièces).
// Faits sur la ville : geo.api.gouv.fr (92044 : 68 092 habitants, 2,42 km², 28 187 hab/km²) ; Insee RP 2023 (types, pièces, construction,
// ménages, statut, hôtels) ; Wikipédia (densité, carré, quadrillage, rues étroites, immeubles en façade, alluvions, nappe, crues de 1830 et
// 1910, île de la Jatte et rucher, quartier de l’Europe et place Georges-Pompidou, hameaux, création en 1867, métro 3, voisines, climat).
// Écartés par prudence : projets de tours, prix du mètre carré, élus, part de HLM de 2013, « l’une des plus denses au monde ».
// Page département fourmis absente : aucun lien. Paris 17e : pas de page fourmis, cité sans lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92044', 'Levallois-Perret')
const WIKI_LP = wiki('Levallois-Perret', 'densité, plan en quadrillage, rues étroites et immeubles en façade, alluvions et nappe, crues, île de la Jatte et rucher, quartier de l’Europe, histoire, climat, communes voisines')
const INSEE_LP = { label: 'Insee, dossier complet, Levallois-Perret (92044) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92044' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Dans un studio ou un deux-pièces de Levallois-Perret, tout se touche : l’évier, le grille-pain, la gamelle, la poubelle. Pour une fourmi, c’est un buffet. Pour l’appât qui doit atteindre la reine, c’est une rude concurrence. Notre traitement commence donc par une question simple : que mangent-elles chez vous, et comment faire pour que le gel devienne leur meilleur repas ?',
  societe: {
    titre: 'Société de désinsectisation à Levallois-Perret (92300) : des fourmis dans la ville des petites cuisines',
    paras: [
      'Levallois-Perret loge **68 092 habitants** sur **2,42 km²**, soit **28 187 habitants par km²** selon geo.api.gouv.fr. Wikipédia la présente comme la commune la plus densément peuplée de France. Hormis l’île de la Jatte, elle tient presque dans un carré, découpé par des rues étroites qui se croisent à angle droit. Les immeubles s’y alignent le plus couramment au ras du trottoir, sans jardin devant.',
      'Ce plan serré se retrouve à l’intérieur. L’Insee recense **5 282** résidences principales d’une seule pièce et **10 529** de deux pièces, sur 33 422. Dans ces logements, la cuisine n’est qu’à quelques pas du lit et le placard déborde vite sur le plan de travail. Une **société de désinsectisation** qui se contenterait de poser un gel au milieu des miettes perdrait son temps : l’appât ne fonctionne que si les ouvrières le choisissent, l’emportent et le partagent au nid.',
      'Notre équipe vient de **Saint-Maurice**, tous les jours de la semaine, y compris le soir et le week-end. Elle s’occupe aussi, dans la commune, des [punaises de lit](/punaises-de-lit/levallois-perret), des [puces](/puces/levallois-perret) et des [anthrènes](/anthrenes/levallois-perret) qui trouent les lainages. Pour des grignotages ou des crottes derrière le réfrigérateur, voyez plutôt la [dératisation à Levallois-Perret](/deratisation/levallois-perret).',
    ],
  },
  chiffres: [
    { valeur: '10 529 deux-pièces', texte: 'parmi les résidences principales de la commune, soit 31,5 % (recensement 2023). Le chiffre décrit des logements, pas des fourmis ; il explique pourquoi nous parlons ici de rangement autant que de produit.', source: INSEE_LP },
    { valeur: '46,2 %', texte: 'des ménages levalloisiens se composent d’une seule personne, d’après l’Insee. Une file peut donc travailler toute une journée sans témoin : le premier indice est parfois une ligne sombre découverte en rentrant du bureau.', source: INSEE_LP },
    { valeur: '5 000 à 15 000', texte: 'fourmis composent une colonie de Lasius niger, selon la saison. Les quelques dizaines que vous voyez près du sucrier ne sont que l’équipe de ravitaillement.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'suffisent en général pour voir nettement moins de fourmis avec un appât, indique l’université de Californie. La colonie entière peut réclamer plusieurs semaines, à condition que rien ne détourne les ouvrières.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Levallois-Perret : cinq adresses où la ville nourrit et abrite',
    intro: 'Un carré presque plat, posé sur les **alluvions de la Seine**, avec des altitudes un peu plus basses au bord du fleuve qu’à l’est : le relief ne dit pas grand-chose d’une fourmilière levalloisienne. Le trottoir, la dalle, le massif et le mur en disent davantage. Voici ce que nous y regardons.',
    zones: [
      {
        nom: 'Rue Danton : la jardinière du trottoir et le rez-de-chaussée',
        texte: 'Façades continues, vitrines au pied des immeubles, un arbuste dans son carré de terre : la rue Danton résume la ville en damier. La terre y est rare, donc visible. Quand un logement de plain-pied ou une boutique signale une file, nous examinons le seuil, le bas de la vitrine et le joint entre trottoir et façade, puis la terre la plus proche. Côté intérieur, la première étagère sous la fenêtre mérite un coup d’œil : c’est la halte la plus courte pour une ouvrière venue de la rue.',
        photo: photoVille('levallois-perret', 'rue-danton.jpg', 'Immeubles alignés en façade de la rue Danton à Levallois-Perret, avec un arbre en bac sur le trottoir et des vitrines au rez-de-chaussée', 'La **rue Danton** : des façades sans recul et un peu de terre dans un bac. Entre les deux, un seuil à contrôler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Danton_-_Levallois-Perret_(FR92)_-_2023-07-06_-_2.jpg'),
      },
      {
        nom: 'Place Georges-Pompidou : manger dehors, au-dessus des pavés',
        texte: 'La place est née avec le quartier de l’Europe, sur un bord de Seine longtemps occupé par des usines, rapporte Wikipédia. On y voit aujourd’hui des dalles claires, des bandes de pavés, de gros massifs et des tables installées en plein air. Pavés et dalles sont le terrain de Tetramorium, la petite fourmi des gazons. Pour un restaurateur, l’essentiel tient au moment où l’on dessert : une goutte de soda sous une table vaut une invitation. Dans les étages, ce sont les terrasses plantées que nous inspectons.',
        photo: photoVille('levallois-perret', 'place-pompidou.jpg', 'La place Georges-Pompidou à Levallois-Perret : pavés, dalles, massifs, tables en plein air et immeubles à terrasses', 'La **place Georges-Pompidou** : pavés, dalles et tables dehors. Dessous, la fourmi des gazons peut nicher sans gêner personne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Georges_Pompidou_-_Levallois-Perret_(FR92)_-_2023-07-06_-_1.jpg'),
      },
      {
        nom: 'Square Valentin : un couloir de verdure entre deux murs',
        texte: 'Hortensias, bouleaux, banc et sol couvert de copeaux : ce square étroit se glisse entre des murs d’immeubles. C’est le type de lieu où une fourmi noire des jardins a tout ce qu’il lui faut, et où elle rend service en remuant la terre. Aucune raison de l’y traiter. La vigilance se porte sur les logements dont une fenêtre basse donne sur une plantation comparable : l’université de Californie conseille d’éloigner des murs végétation et paillage, ce qui vaut aussi pour le jardinet d’une copropriété.',
        photo: photoVille('levallois-perret', 'square-valentin.jpg', 'Une allée entre des hortensias blancs, des bouleaux et un banc au square Valentin de Levallois-Perret', 'Le **square Valentin**, vert de part et d’autre de l’allée : dehors, la fourmi noire travaille la terre et on la laisse faire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Valentin_-_Levallois-Perret_(FR92)_-_2023-07-06_-_1.jpg'),
      },
      {
        nom: 'Île de la Jatte : traiter avec des ruches pour voisines',
        texte: 'Le nord de l’île appartient à Levallois et abrite un rucher, dont le miel compte parmi les spécialités locales ; l’abeille figure même sur les armoiries de la ville. Ce voisinage impose de la retenue : ici, encore moins qu’ailleurs, on ne pulvérise pas un massif pour quelques fourmis. Le gel se dépose à l’intérieur, dans une fente ou derrière une plinthe, là où passe la file. Un nid dehors n’est traité que s’il alimente une entrée dans le bâtiment, et de façon localisée.',
        photo: photoVille('levallois-perret', 'rucher-ile-jatte.jpg', 'Des ruches colorées alignées derrière des massifs et des pupitres d’information au rucher de la Jatte, côté Levallois-Perret', 'Le **rucher de la Jatte** : dans un quartier où l’on élève des abeilles, un traitement contre les fourmis reste précis et à couvert.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Rucher_de_Levallois.jpg'),
      },
      {
        nom: 'Rue Baudin : l’ancien octroi et ses vieux murs',
        texte: 'Briques claires au centre, moellons d’un côté, grosses pierres de l’autre : autour de l’ancien octroi, trois maçonneries se suivent sur quelques mètres. Un mur ancien se lit de près. Joint creusé, lierre accroché, pied de mur humide, chacun peut offrir un abri à une colonie ou un chemin à ses ouvrières. Chez un particulier dont la cour est fermée par un mur de ce genre, nous suivons la file jusqu’à la fente avant de parler de mortier, car reboucher trop tôt ferait perdre la piste.',
        photo: photoVille('levallois-perret', 'ancien-octroi-rue-baudin.jpg', 'Le bâtiment de brique claire de l’ancien octroi rue Baudin à Levallois-Perret, entre un mur de moellons et un mur de pierre', 'L’**ancien octroi**, entre moellons et pierre de taille : dans un mur de cet âge, le joint compte plus que la brique.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Octroi_Levallois_Perret_Rue_Baudin_-_Levallois-Perret_(FR92)_-_2023-11-11_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Qui se sert dans votre placard à Levallois-Perret ? Quatre fourmis à départager',
    intro: 'La taille, la couleur et l’endroit où vous la voyez : ces trois indices orientent déjà vers une espèce. Le choix de l’appât en dépend, car toutes les fourmis ne se laissent pas tenter par la même recette.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Ouvrière brun-noir de **3 à 5 mm**, elle est la suspecte la plus logique quand une ligne sombre relie une fenêtre au pot de miel. Sa reine vit une vingtaine d’années ; un record de 28 ans et 8 mois a été relevé en laboratoire. Écraser les visiteuses ne change donc rien à la source : tant que la reine pond, d’autres prendront la relève. À Levallois, nous cherchons son nid dans une cour, un bac, un massif ou un pied de mur.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Levallois, elle peut n’avoir qu’un seuil à franchir entre un massif et votre étagère.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Jaune pâle, longue de **1,5 à 2,5 mm**, elle se confond avec une miette de pain qui bougerait. Elle vit toute l’année dans les bâtiments **chauffés** : immeubles, hôpitaux, résidences. Pas de saison, donc, et pas de jardin à chercher. Dans une ville où 97,9 % des logements sont des appartements, sa présence chez vous nous conduit à demander si le voisin de palier, celui du dessus ou celui du dessous en voit aussi.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon**, bien plus courte qu’un grain de riz : dans un immeuble chauffé, elle se montre aussi en janvier.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Avec ses **7 à 15 mm**, l’ouvrière ne passe pas inaperçue sur un carrelage blanc. Le placard passe ici au second plan : c’est le bois **humide ou abîmé** qui nous intéresse, car elle y creuse ses galeries. Une fenêtre ancienne qui prend la pluie, un plancher de salle de bains mouillé par une fuite, une jardinière en bois détrempée sont les premiers endroits à sonder. De la sciure au pied d’une boiserie renforce le soupçon.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière**, la plus grande des quatre : quand elle paraît, on oublie le sucrier et on inspecte les boiseries.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite, brun foncé, elle habite les pelouses, les dessous de dalles et les joints de pavés. Une cour minérale ou une terrasse au sol peut lui convenir. Elle devient un sujet le jour où elle trouve un passage sous une porte-fenêtre ; le traitement porte alors sur ce passage, et non sur l’ensemble du pavage.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : entre deux pavés levalloisiens, elle reste chez elle ; sous votre porte, elle est chez vous.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Levallois-Perret : pourquoi un petit logement demande un appât mieux préparé',
    paras: [
      'Prenez une kitchenette : deux plaques, un évier, un mètre de plan de travail. Le sirop, les céréales, la corbeille de fruits et la poubelle tiennent dans un même regard. Une ouvrière qui entre par la plinthe rencontre dix occasions de se nourrir avant d’arriver au gel. Voilà le vrai défi des petites surfaces : non pas atteindre la fourmi, mais **rester la meilleure table** de la pièce pendant quelques jours.',
      'Nous procédons donc dans un ordre précis. D’abord observer la file telle qu’elle est, sans rien déplacer. Ensuite mettre les denrées à l’abri, essuyer les surfaces éloignées de la piste, vider la poubelle. Enfin déposer l’appât, près du trajet et loin de vos mains. L’inverse, un gel posé au milieu d’un petit-déjeuner, laisserait le choix à la colonie.',
      'L’âge du bâtiment joue aussi, sans tout expliquer. À Levallois, **12,1 %** des résidences principales construites avant 2021 datent d’avant 1919, **24,0 %** ont été achevées de 1971 à 1990 et **23,7 %** de 1991 à 2005, d’après l’Insee. Dans l’ancien, nous examinons parquets, plinthes et appuis de fenêtre ; dans le plus récent, les trappes, les arrivées d’eau et le pourtour des gaines électriques. L’université du Kentucky recommande dans tous les cas de remonter la piste jusqu’à son entrée, puis de calfeutrer.',
      'Reste le calendrier. Wikipédia décrit un climat océanique altéré, avec un hiver froid et un printemps peu arrosé. Une fourmi vue en plein hiver dans un appartement chauffé n’est pas une étourdie en avance sur la saison : elle fait penser à une espèce logée à l’intérieur, la pharaon en tête, et justifie une photo sans attendre avril. Pour suivre une colonie de sa fondation à l’envol des reines, lisez [la vie d’une fourmilière](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Levallois-Perret (92300) : servir le bon repas, au bon endroit',
    etapes: [
      { t: 'Un message, deux images', x: 'Une image de la fourmi, une autre de la pièce où elle circule : envoyées sur WhatsApp, elles nous aident à reconnaître l’espèce et à comprendre la configuration. Le devis est gratuit. Un appartement est traité **dès 120 € TTC** ; une boutique, un hôtel ou une cour donnent lieu à un chiffrage particulier, expliqué sur la page [tarifs fourmis](/tarifs/fourmis).' },
      { t: 'La file, puis le menu', x: 'Le technicien suit les ouvrières dans les deux sens : vers le trou d’où elles sortent, et vers ce qu’elles viennent prendre. Il ouvre le meuble sous évier, regarde derrière le réfrigérateur, passe la lampe le long des plinthes. Un nid accessible dans une cour ou une boiserie est recherché dès cette étape.' },
      { t: 'Le gel, une fois la table débarrassée', x: 'L’appât professionnel est choisi pour l’espèce et déposé en petits points sur le trajet. Les ouvrières le rapportent et le distribuent au nid, jusqu’à la reine : c’est ainsi que l’on obtient l’élimination de la colonie. Si le nid est à portée, un traitement localisé complète l’appât. Nos techniciens détiennent le **Certibiocide**.' },
      { t: 'Les fentes et la suite', x: 'Quand la file se tarit, les passages repérés sont colmatés. Le résultat se voit en général sous **48 h**, même si la fin de la colonie peut prendre plus longtemps. Un second passage est programmé si besoin. L’intervention est garantie **un an** sur les zones traitées, et une attestation peut être remise pour le bailleur ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Levallois-Perret (92300) : cinq cas types autour d’un placard',
    cas: [
      { t: 'Cas type : la kitchenette d’un studio', x: 'La file descend d’une étagère, contourne le micro-ondes et finit dans un paquet de sucre entamé. Le paquet part dans une boîte fermée, l’étagère est dégagée, l’appât prend place dans l’angle où les ouvrières entrent. Le plus long n’est pas la pose : c’est de résister à l’envie de tout javelliser le lendemain.' },
      { t: 'Cas type : la gamelle du chat', x: 'Dans un deux-pièces, les croquettes restent au sol du matin au soir. Les fourmis ont établi leur ronde autour. Nous proposons des repas servis à heure fixe pendant le traitement, une gamelle relevée ensuite, et un gel logé dans une fente que l’animal ne peut pas lécher.' },
      { t: 'Cas type : la réserve d’une boutique', x: 'Des cartons de biscuits touchent le mur du fond et une ligne sombre court derrière. L’exterminateur demande d’écarter la palette du mur, suit la piste, traite en dehors des heures d’ouverture. La marchandise intacte est rangée en hauteur, dans des bacs qui ferment.' },
      { t: 'Cas type : la fenêtre en bois sur cour', x: 'De grosses fourmis apparaissent un soir de mai sur l’appui d’une fenêtre dont la peinture cloque. Sous le montant, une fine sciure. Le dormant a pris l’eau. Nous traitons les galeries accessibles, puis le menuisier remplace la partie abîmée : l’un sans l’autre laisserait une porte ouverte.' },
      { t: 'Cas type : les minuscules jaunes de la salle d’eau', x: 'Une occupante croit voir de la poussière bouger près du siphon, en décembre. La loupe montre des fourmis pâles. Nous prenons soin de ne rien pulvériser, posons un appât adapté à la pharaon et suggérons aux voisins de vérifier chez eux, à commencer par ceux qui partagent les mêmes canalisations.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, propriétaire ou syndic : qui prend en charge les fourmis à Levallois-Perret ?',
    paras: [
      'Près de six ménages levalloisiens sur dix sont locataires (**59,5 %**, Insee 2023). La première chose à faire ne coûte rien : écrire. Un courriel daté au bailleur ou à l’agence, avec une photo de la file et l’endroit où elle entre, fixe le point de départ. La loi du 6 juillet 1989 demande au propriétaire de remettre un logement décent, et service-public.fr précise que cette décence suppose l’absence de nuisibles.',
      'La suite dépend de l’origine. Une boiserie pourrie, une fissure ou une colonie déjà présente à la remise des clés plaident pour une prise en charge par le bailleur. Une file attirée par un placard mal fermé relève plutôt de l’entretien du logement. Entre les deux, la discussion est normale. Si elle se bloque, l’ADIL renseigne gratuitement et un conciliateur de justice peut aider à trouver un accord.',
      'Quand les fourmis circulent par une gaine, une cour ou un local commun, le syndic est le bon interlocuteur : lui seul peut faire traiter les parties communes. La désinsectisation de ces espaces figure parmi les charges que le bailleur peut récupérer auprès du locataire. Notre article [nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) détaille les cas les plus courants.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement anti-fourmis pour un studio à Levallois-Perret ?', a: 'Il démarre à **120 € TTC** pour un appartement, studio compris. L’espèce, le nombre de points de passage et l’existence d’un nid dehors peuvent faire évoluer le devis, qui reste gratuit et se prépare à partir de vos photos.' },
    { q: 'Je vis seul et je rentre tard : pouvez-vous passer le soir ?', a: 'Oui, nous travaillons 7 jours sur 7, soirs et week-ends compris. Le soir a même un intérêt : vous trouvez la cuisine telle que les fourmis l’ont laissée, avec la file en place. Prenez-la en photo avant d’allumer la hotte ou de passer l’éponge.' },
    { q: 'Ma cuisine est minuscule : faut-il vider tous les placards avant votre venue ?', a: 'Non, seulement ceux que la file traverse. Laissez le meuble sous évier accessible et enfermez les aliments ouverts. Un grand déballage la veille nous priverait du trajet que nous venons justement lire.' },
    { q: 'Où conserver le sucre, la farine et les céréales pendant le traitement ?', a: 'Dans des bocaux ou des boîtes à couvercle ajusté, et le réfrigérateur pour ce qui colle. Un paquet refermé avec une pince ne suffit pas : une ouvrière pharaon mesure moins de 3 mm et profite du moindre pli. Le but est que l’appât reste la seule nourriture accessible.' },
    { q: 'Les croquettes de mon chat attirent les fourmis : dois-je changer de marque ?', a: 'Inutile. Changez plutôt d’habitude : une portion donnée puis retirée, un sac clos, un sol essuyé autour de la gamelle. Pendant que le gel agit, c’est la nourriture laissée en libre-service qui pose problème, pas sa composition.' },
    { q: 'La nappe phréatique est proche de la surface près de la Seine : pousse-t-elle les fourmis vers les étages ?', a: 'Ne tirez pas cette conclusion d’une simple file. Les quartiers riverains reposent bien sur une nappe très peu profonde, mais une fourmi au troisième étage peut venir d’un bac, d’une boiserie ou d’une gaine. Une cave humide compte surtout si elle abîme du bois.' },
    { q: 'Votre produit peut-il toucher les abeilles de l’île de la Jatte ?', a: 'Nous travaillons de façon à ne pas les y exposer : le gel est déposé à l’abri, dans des fentes et des recoins, pas sur des fleurs ni sur un massif. Si vous avez une terrasse fleurie, dites-le-nous en réservant, afin que le technicien choisisse ses emplacements en conséquence.' },
    { q: 'Les immeubles levalloisiens se touchent : les fourmis passent-elles de l’un à l’autre ?', a: 'C’est possible si une fente, un réseau ou une cour les relie, mais cela se vérifie sur place. Nous remontons la file avant d’accuser le bâtiment voisin. Si la source s’y trouve réellement, votre syndic peut contacter le sien avec l’emplacement exact du passage.' },
    { q: 'Je pars une semaine en vacances : traiter avant ou après ?', a: 'Avant, si vous le pouvez. Un logement vide, sans miettes ni gamelle, laisse peu de choix aux ouvrières et personne ne dérange l’appât. Sortez la poubelle, rangez les fruits, fermez les bocaux. À votre retour, une nouvelle photo de la piste nous dira où en est la colonie.' },
    { q: 'Mon colocataire a nettoyé les points de gel : tout est perdu ?', a: 'Pas forcément. Une partie de l’appât a pu être emportée avant le coup d’éponge. Évitez d’ajouter un produit du commerce et prévenez-nous, en indiquant ce qui a été lavé et avec quoi. Selon l’activité restante, nous déciderons s’il faut en remettre.' },
    { q: 'Le mélange de sucre et de bicarbonate peut-il remplacer un appât professionnel ?', a: 'Nous ne le conseillons pas. Rien n’assure que l’espèce présente en veuille, ni que la reine en reçoive une quantité utile. Vous risquez surtout de nourrir la file et de retarder l’identification. Une photo coûte moins cher qu’un kilo de sucre.' },
    { q: 'Les fourmis sortent de derrière le lave-vaisselle : que faut-il faire ?', a: 'Ne le tirez pas seul s’il est encastré. Notez de quel côté elles apparaissent, vérifiez qu’aucune fuite ne mouille le meuble et envoyez-nous une image. L’arrivée d’eau, l’évacuation et le câble traversent une cloison : ce sont trois passages que nous contrôlons.' },
    { q: 'Une fourmi pharaon chez moi signifie-t-elle que tout l’immeuble est touché ?', a: 'Non, mais il faut poser la question. Cette espèce vit dans les bâtiments chauffés et un seul logement ne donne qu’une vue partielle. Prévenez le syndic, parlez-en aux voisins qui partagent votre colonne d’eau, et gardez l’insecticide au placard en attendant le diagnostic.' },
    { q: 'Au bout de combien de jours la file disparaît-elle ?', a: 'On constate en général un mieux sous **48 h**. L’université de Californie parle d’une nette baisse entre 5 et 10 jours avec un appât, et de plusieurs semaines pour une colonie entière. Dans une petite cuisine, des aliments bien fermés aident le gel à faire son travail.' },
    { q: 'Le gel peut-il être posé si j’ai un enfant qui marche à quatre pattes ?', a: 'Oui, à condition d’adapter les emplacements : derrière une plinthe, au fond d’une fente, sous un meuble fixe. Dans un petit logement, chaque recoin est à portée de main, d’où l’importance de nous signaler l’enfant dès la prise de rendez-vous. Le technicien vous montre où il a posé l’appât.' },
    { q: 'Quand faut-il parler d’urgence pour des fourmis ?', a: 'Lorsqu’elles gagnent un lit d’enfant, une chambre de malade ou une cuisine professionnelle, ou lorsque des fourmis ailées sortent d’un mur. Dans ces cas, téléphonez au **07 68 07 72 19** plutôt que d’attendre une réponse écrite. Une file sur un balcon peut patienter.' },
    { q: 'La garantie d’un an couvre-t-elle le palier et la cour ?', a: 'Elle porte sur les zones traitées. Si nous sommes intervenus dans votre cuisine, la cuisine est couverte ; le palier et la cour le sont s’ils faisaient partie de l’intervention commandée, par exemple par le syndic. Au moment du devis, faites préciser les zones concernées : la question sera réglée d’avance.' },
    { q: 'Je tiens un commerce alimentaire à Levallois : que prévoir ?', a: 'Un passage quand la clientèle est absente, des denrées couvertes et une réserve accessible. Le règlement (CE) 852/2004 demande aux professionnels de l’alimentation de maîtriser les nuisibles. Notre attestation d’intervention peut être présentée lors d’un contrôle.' },
    { q: 'Intervenez-vous dans les communes qui touchent Levallois-Perret ?', a: 'Oui : [Clichy](/fourmis/clichy) au nord-est, [Neuilly-sur-Seine](/fourmis/neuilly-sur-seine) au sud-ouest, puis, de l’autre côté du fleuve, [Courbevoie](/fourmis/courbevoie) et [Asnières-sur-Seine](/fourmis/asnieres-sur-seine). Nous nous déplaçons également dans le 17e arrondissement de Paris.' },
    { q: 'Comment vérifier que l’insecte de mon placard est bien une fourmi ?', a: 'Observez sa taille : entre 3 et 5 mm et brun-noir, pensez à la fourmi des jardins ; moins de 3 mm et jaune pâle, à la pharaon. S’il se cache au fond d’un paquet de farine sans former de file, il peut s’agir d’autre chose. Notre [outil d’identification](/identifier-nuisible) vous aide à trancher.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_LP,
    WIKI_LP,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Levallois-Perret (92300) : 7 idées à garder près de l’évier',
      points: [
        '**Ne nettoyez pas la piste** avant de l’avoir photographiée : elle mène au passage.',
        '**Fermez le buffet** : sucre, fruits mûrs et croquettes rivalisent avec l’appât.',
        '**Identifiez l’espèce** : noire au jardin, jaune pâle dans l’immeuble chauffé, grande dans le bois humide, brune sous les pavés.',
        '**Oubliez la bombe** : elle tue ce que vous voyez et laisse la reine en vie.',
        '**Comptez en jours** : premiers effets en général sous 48 h, davantage pour toute la colonie.',
        '**Budget** : dès 120 € TTC pour un appartement, devis gratuit pour le reste ([voir les tarifs](/tarifs/fourmis)).',
        '**Un an de garantie** sur les zones traitées, avec une attestation pour le bailleur ou le syndic.',
      ],
    },
    barometre: 'Les données sur les logements de Levallois viennent de l’Insee, celles sur la vie des fourmis d’universités et d’encyclopédies ; chaque référence est indiquée plus bas. Pour comparer les espèces en images, ouvrez notre page [fourmis d’Île-de-France](/fourmis).',
    interventionNote: 'Toute la démarche, de la reconnaissance de l’insecte au colmatage, est présentée sur la page [traitement des fourmis](/services/fourmis). Les premiers gestes à faire en cuisine sont réunis dans [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    methodes: {
      titre: 'Traitement anti-fourmis à Levallois-Perret : cinq choix faits pour les petites surfaces',
      intro: 'Dans quinze ou trente mètres carrés, on ne peut ni condamner une pièce ni éloigner tout le monde. Notre méthode tient compte de cette contrainte.',
      items: [
        { t: 'Un appât plutôt qu’un brouillard', x: 'Le gel tient en quelques points, là où passent les ouvrières. Les diffuseurs automatiques, eux, n’atteignent pas les insectes cachés, rappelle l’université du Kentucky. Dans une pièce unique, où l’on dort, cuisine et range tout, mieux vaut un produit que l’on sait situer.' },
        { t: 'Des emplacements négociés avec vous', x: 'Le coin que vous touchez dix fois par jour n’est pas le bon. Nous cherchons une fente, un dessous de meuble fixe, un angle derrière l’électroménager, et nous vous montrons chaque dépôt.' },
        { t: 'Un nid traité à la source', x: 'Bac, pied de mur, appui de fenêtre abîmé : quand la colonie est accessible, un traitement ciblé s’ajoute à l’appât, sans déborder sur les plantations voisines.' },
        { t: 'Un colmatage en dernier', x: 'Plinthe, collerette de tuyau, passage de câble : ces ouvertures sont refermées une fois la file éteinte. Les fermer d’emblée nous priverait du meilleur endroit où présenter l’appât.' },
        { t: 'Une cuisine qui continue de servir', x: 'Vous pouvez préparer vos repas. Il suffit d’épargner la zone de pose et de remettre chaque aliment à l’abri après usage, le temps que la colonie se nourrisse du gel.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Levallois-Perret : ce que nous faisons, et ce que nous ne faisons pas',
      items: [
        { t: 'Nous regardons avant de poser', x: 'La file, le placard, le mur : un traitement commence par de l’attention, pas par un flacon.' },
        { t: 'Nous annonçons le tarif', x: 'Le devis est gratuit et vous est donné avant toute intervention.' },
        { t: 'Nous n’arrosons pas les massifs', x: 'Une fourmi à sa place dans un square ou un jardin n’appelle aucun produit.' },
        { t: 'Nous venons discrètement', x: 'Un véhicule banalisé est possible sur simple demande, utile dans une rue où tout se voit.' },
        { t: 'Nous sommes certifiés', x: 'Chaque technicien est titulaire du Certibiocide, exigé pour manier les biocides professionnels.' },
        { t: 'Nous laissons une preuve', x: 'L’attestation sert auprès d’un propriétaire, d’un syndic ou d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'En attendant votre rendez-vous à Levallois-Perret : la liste du plan de travail',
      faire: [
        'Transvaser **sucre, céréales et farine** dans des bocaux.',
        'Descendre la **poubelle** chaque soir et rincer les bouteilles sucrées.',
        'Coller un **repère** (un simple ruban) près du trou d’où elles sortent.',
        'Demander au **voisin de palier** s’il en voit aussi.',
        'Dégager l’accès au **meuble sous évier**.',
      ],
      eviter: [
        'Passer un **désodorisant** ou un parfum sur la file.',
        'Superposer plusieurs **boîtes appâts** du commerce.',
        'Boucher le **passage** au silicone dès que vous l’avez trouvé.',
        'Laisser la **gamelle** pleine toute la nuit.',
        'Secouer un **paquet infesté** au-dessus de l’évier.',
      ],
      note: 'Un doute sur un aliment ou un recoin ? Joignez l’image à votre message : la réponse nous aide autant qu’elle vous sert.',
    },
    tarifsIntro: 'À Levallois-Perret, un appartement est traité dès 120 € TTC. Le devis précise l’espèce présumée, les pièces à traiter et, s’il y a lieu, la cour ou la terrasse. Pour un commerce, un hôtel ou une copropriété, il est établi sur mesure.',
    garantie: {
      titre: 'Fourmis de retour à Levallois-Perret : comment joue la garantie d’un an',
      paras: [
        'Pendant douze mois, si les fourmis traitées réapparaissent dans une zone où nous sommes intervenus, vous nous écrivez et nous revenons examiner la situation. Le technicien compare avec le premier passage : même espèce ou non, même fente ou une autre, placard resté clos ou réserve oubliée au fond d’un tiroir.',
        'Cette garantie ne transforme pas votre logement en forteresse. Une nouvelle colonie peut s’installer dans une cour ou chez un voisin, et une boiserie qui continue de prendre l’eau restera attirante pour la charpentière. C’est pourquoi nous vous signalons ces points dès la première visite.',
      ],
    },
    pros: {
      titre: 'Restaurants, hôtels, bureaux et syndics de Levallois : un traitement des fourmis sans fermer boutique',
      intro: 'L’Insee compte **13 hôtels** et **847 chambres** à Levallois-Perret. Avec les commerces de rez-de-chaussée et les bureaux, voilà bien des lieux où une file de fourmis se remarque vite.',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Le minibar, le plateau de courtoisie et la salle du petit-déjeuner font partie des points à inspecter. Nous intervenons entre deux séjours, chambre par chambre.' },
        { t: 'Restaurants et cafés', x: 'Sirop, sucre en sachets, plonge, terrasse : le traitement suit le trajet des denrées. Il a lieu hors service, avec une attestation pour votre dossier d’hygiène.' },
        { t: 'Bureaux', x: 'Une corbeille de fruits et une machine à café suffisent à entretenir une file. Nous traitons le coin repas et proposons une règle simple : rien d’ouvert après 18 heures.' },
        { t: 'Syndics et gardiens', x: 'Local à poubelles, cour, gaines : un relevé des logements qui voient des fourmis, tenu par le gardien, permet de traiter juste et d’éviter les produits semés au hasard.' },
      ],
    },
    prevention: {
      titre: 'Un petit appartement levalloisien sans fourmis : cinq habitudes tenables',
      items: [
        { t: 'Un seul coin repas', x: 'Manger toujours au même endroit limite les miettes à une surface que l’on essuie en une minute.' },
        { t: 'Des bocaux visibles', x: 'Un contenant transparent révèle une intruse avant qu’elle n’ait ramené ses sœurs.' },
        { t: 'Un évier sec la nuit', x: 'Vaisselle faite, éponge essorée, fuite réparée : on supprime l’eau et les restes d’un seul geste.' },
        { t: 'Un rebord de fenêtre dégagé', x: 'Pas de feuillage contre le vitrage ni de soucoupe pleine sous les pots.' },
        { t: 'Une ronde au printemps', x: 'Plinthes, seuil, arrivée d’eau : trois regards dès les beaux jours valent mieux qu’un grand ménage en juin.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Levallois-Perret (92300) : une société de désinsectisation au bout du fil, soir et week-end',
      paras: [
        'Une file dans le lit d’un bébé, des ailées qui surgissent d’une plinthe, une vitrine de pâtisseries visitée avant l’ouverture : ces situations relèvent de l’**urgence**. Appelez le **07 68 07 72 19**, décrivez la pièce, puis envoyez une image pendant que nous cherchons un créneau.',
        'D’ici là, éloignez la nourriture, déplacez le couchage si besoin et laissez les insectes suivre leur route. Votre **exterminateur** aura ainsi une piste intacte à remonter, et le traitement pourra débuter dès son arrivée.',
      ],
    },
    mairieNote: 'La mairie de Levallois-Perret n’a pas vocation à traiter un appartement privé. Pour une fourmilière qui dégrade un espace public, signalez-lui le lieu précis ; pour une cour ou une gaine d’immeuble, passez par le syndic ou le bailleur.',
  },
}

export default fiche
