// Fourmis à Fontenay-aux-Roses (92260) : refonte de la page fourmis par ville (23/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Angle : la ville aux roses, regarder les plantes (massif, haie, grimpante, jardinière, pot du salon) avant de regarder l’évier.
// Faits sur la ville : geo.api.gouv.fr (92032 : 24 070 habitants, 2,53 km², 9 512 hab/km²) ; Insee RP 2023 (11 916 logements dont 9 652
// appartements et 1 772 maisons, 5 350 ménages installés depuis dix ans ou plus soit 49,0 %, 3 501 HLM soit 32,1 %, 6 082 locataires) ;
// extrait Wikipédia du dossier maquettes/outils/derat-blocs/dossiers/fontenay-aux-roses.txt (roses et Roi-Soleil, Rosati 1892-1992,
// sources du coteau, Panorama et Blagis, cinq quartiers, coulée verte, climat, communes limitrophes).
// Voisines limitrophes : Bagneux, Châtillon, Clamart, Sceaux (pages existantes) et Le Plessis-Robinson (sans lien).
// Photos ouvertes et vérifiées : villa des Roses, sentier des Sorrières, square des Rosati, rue des Paradis, sentier du Panorama.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92032', 'Fontenay-aux-Roses')
const WIKI_FR = wiki('Fontenay-aux-Roses', 'culture de la rose, société des Rosati, sources du coteau, relief entre le Panorama et les Blagis, cinq quartiers, coulée verte, climat, communes limitrophes')
const INSEE_FR = { label: 'Insee, dossier complet, Fontenay-aux-Roses (92032) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92032' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Le village de Fontenay eut un temps le privilège de fournir en roses le Roi-Soleil. Il en reste un nom, et une bonne piste de recherche : quand des fourmis entrent chez vous, regardez vos plantes avant de regarder votre évier. Haie collée au mur, grimpante qui atteint la fenêtre, pot rentré du balcon : à Fontenay-aux-Roses, nous commençons par le vert, puis nous visons la reine avec un appât choisi pour l’espèce.',
  societe: {
    titre: 'Société de désinsectisation à Fontenay-aux-Roses (92260) : chercher les fourmis du côté des plantes',
    paras: [
      'Une ville peut porter un métier dans son nom. D’après Wikipédia, la culture de la rose valut à Fontenay sa réputation, jusqu’à lui donner l’exclusivité des livraisons au Roi-Soleil ; bien plus tard, de 1892 à 1992, la société des **Rosati** s’y réunissait chaque année. Aujourd’hui, la commune compte **24 070 habitants** sur **2,53 km²**, soit **9 512 habitants par km²** (geo.api.gouv.fr). La culture de la rose appartient au passé, mais le végétal reste au contact des murs : massifs, haies, grimpantes, jardinières, plantes de salon.',
      'Pour une **société de désinsectisation**, ce contact est une information. Une fourmi n’a pas besoin d’une porte ouverte : une tige appuyée contre un volet lui suffit pour changer d’étage, et une couche de paillis tassée contre la façade cache le bas du mur. L’université de Californie recommande justement d’éloigner la **végétation** et le **paillage** des bâtiments. Nous prenons ce conseil au sérieux : chez vous, le tour des plantes vient avant la pose du moindre produit.',
      'Notre équipe part de **Saint-Maurice** et travaille sept jours sur sept, soirées et week-ends compris. Le végétal n’est pas toujours en cause, et les fourmis ne sont pas toujours les coupables : nos pages fontenaisiennes traitent aussi des [punaises de lit](/punaises-de-lit/fontenay-aux-roses), des [rats et souris](/deratisation/fontenay-aux-roses), des [nids de guêpes](/destruction-nid-guepes/fontenay-aux-roses) et des [nids de frelons](/destruction-nid-frelon/fontenay-aux-roses).',
    ],
  },
  chiffres: [
    { valeur: '5 350 ménages', texte: 'fontenaisiens occupaient leur logement depuis dix ans ou plus en 2023, soit 49,0 % du total. En dix ans, une haie s’épaissit et une glycine change de fenêtre : le mur que vous connaissez par cœur mérite un regard neuf.', source: INSEE_FR },
    { valeur: '9 652 appartements', texte: 'contre 1 772 maisons à Fontenay-aux-Roses en 2023. La question des plantes n’est donc pas réservée aux pavillons : elle se pose aussi pour un bac au quatrième étage ou un ficus derrière un radiateur.', source: INSEE_FR },
    { valeur: '5 à 10 jours', texte: 'c’est le délai au bout duquel un appât donne nettement moins de fourmis, selon l’université de Californie. Pour la colonie entière, comptez parfois plusieurs semaines : un massif ne se refait pas non plus en un week-end.', source: UC_IPM_FOURMIS },
    { valeur: '20 ans environ', texte: 'peut vivre une reine de fourmi noire des jardins. Elle survivra donc à vos géraniums, à vos jardinières et sans doute à la prochaine taille de la haie, si le traitement ne parvient pas jusqu’à elle.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Fontenay-aux-Roses : cinq façons, pour une plante, de toucher un bâtiment',
    intro: 'La commune se partage en cinq quartiers, de **Pervenches-Val Content** à **Blagis-Gare**. Les cinq vues ci-dessous ont été choisies pour une seule raison : dans chacune, le vert et le bâti se rencontrent autrement. Aucun de ces lieux n’est signalé comme envahi ; ils servent à apprendre où poser les yeux.',
    zones: [
      {
        nom: 'La plante qui dépasse du mur : la villa des Roses',
        texte: 'Une chaussée courte, des murs de meulière, une verrière, des arbustes qui passent par-dessus les clôtures : la villa des Roses porte bien son nom. Ici, la question est celle du **surplomb**. Une branche qui retombe sur un appui de fenêtre ou frôle un vitrage forme une passerelle que personne ne voit d’en bas. Levez la tête, cherchez l’endroit où le feuillage touche la pierre, puis observez cinq minutes. Si des ouvrières y circulent, la taille viendra après le traitement, pour garder la piste lisible jusqu’à notre passage.',
        photo: photoVille('fontenay-aux-roses', 'villa-des-roses.jpg', 'La villa des Roses à Fontenay-aux-Roses, rue courte bordée de murs de meulière, d’une verrière, de haies et d’arbustes', 'La **villa des Roses** : quand un arbuste franchit la clôture, on vérifie s’il touche aussi une fenêtre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Roses_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'L’herbe que personne n’a semée : le sentier des Sorrières',
        texte: 'Entre un muret et des grillages, le sentier des Sorrières laisse pousser de petites touffes dans les fissures du revêtement. Cette herbe spontanée dessine, sans le vouloir, la carte des **joints ouverts**. Autour d’une maison, le même signe se lit au pied du mur : là où une pousse a trouvé assez de terre, une fente existe, et une fourmi peut l’emprunter. Avant d’arracher, repérez. Une touffe isolée au ras d’un seuil nous intéresse davantage qu’une pelouse entière.',
        photo: photoVille('fontenay-aux-roses', 'sentier-des-sorrieres.jpg', 'Le sentier des Sorrières à Fontenay-aux-Roses, entre un muret et des grillages, avec des herbes dans les fissures du sol', 'Le **sentier des Sorrières** : chaque touffe d’herbe signale une fissure, et chaque fissure un passage possible.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Sorri%C3%A8res_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'Le massif devant le hall : le square des Rosati',
        texte: 'Le nom rappelle les Rosati, cette société parisienne qui se réunissait chaque année à Fontenay. Des tilleuls, des buissons taillés, une pelouse, puis un grand bac maçonné devant l’entrée d’un immeuble à balcons fleuris : tout l’éventail du végétal **de résidence** tient dans cette vue. Le bac planté pose une question simple. Est-il séparé du bâtiment, ou s’appuie-t-il dessus ? Dans le second cas, nous longeons sa bordure avant d’aller voir le rez-de-chaussée, car un joint fatigué entre la maçonnerie et la façade ne se devine pas depuis le hall.',
        photo: photoVille('fontenay-aux-roses', 'square-des-rosati.jpg', 'Banc, tilleuls et buissons du square des Rosati à Fontenay-aux-Roses, devant une résidence à balcons', 'Le **square des Rosati** : entre un massif et un hall d’immeuble, c’est la bordure qui retient notre attention.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Rosati_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'Aucune grimpante en façade : la rue des Paradis',
        texte: 'Un long immeuble, des rangées de fenêtres régulières, des arbustes au sol : sur cette vue de la rue des Paradis, aucune tige ne monte vers les étages. L’absence de plante contre une fenêtre est un indice aussi parlant que sa présence. Si des fourmis apparaissent au troisième étage d’un bâtiment de ce type, la piste du jardin perd de son poids et l’on s’intéresse aux **gaines**, aux tuyaux, au logement d’à côté. Restent les plantes d’appartement : un sac de terreau ou un pot reçu en cadeau font partie des questions que nous posons.',
        photo: photoVille('fontenay-aux-roses', 'rue-des-paradis.jpg', 'Un long immeuble de cinq niveaux aux fenêtres régulières, rue des Paradis à Fontenay-aux-Roses, avec quelques arbres', 'La **rue des Paradis** : sans grimpante en façade, l’enquête d’un étage commence plutôt par les gaines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Paradis_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'La haie épaisse : le sentier du Panorama',
        texte: 'Le Panorama est le point culminant de la commune, indique Wikipédia. Son sentier longe une haie dense, des feuilles mortes en litière et une pelouse plantée de grands arbres. À cet endroit, des fourmis sont chez elles : l’université du Kentucky rappelle qu’elles aèrent le sol et recyclent les débris. La même haie, transposée à trente centimètres d’un salon, change de rôle. Entre son feuillage et le mur, on ne voit plus rien, ni une fissure, ni une file, ni un bas de volet qui s’abîme. C’est ce **couloir sombre** que nous demandons à dégager.',
        photo: photoVille('fontenay-aux-roses', 'sentier-du-panorama.jpg', 'Un sentier du Panorama à Fontenay-aux-Roses, entre une haie dense et une pelouse arborée', 'Le **sentier du Panorama** : une haie serrée est à sa place ici, moins contre le mur d’un salon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Panorama_-_Fontenay-aux-Roses_(FR92)_-_2023-08-14_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à Fontenay-aux-Roses, classées selon leur goût pour le jardin',
    intro: 'À chacune son rapport au végétal : la première vit parmi les plantes, la deuxième les ignore tout à fait, la troisième ne s’intéresse qu’au bois, la dernière préfère le gazon et les pavés. Reconnaître la vôtre parmi elles, c’est déjà choisir où chercher le nid.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Son nom français dit l’essentiel. L’ouvrière mesure de **3 à 5 mm** et partage son nid avec **5 000 à 15 000** congénères selon la saison. C’est elle que l’on soupçonne d’abord lorsqu’une file relie un massif à une cuisine. Une reine vit une vingtaine d’années, et l’une d’elles a tenu 28 ans et 8 mois en laboratoire : **tant qu’elle** pond, la colonie remplace ses pertes. Balayer la file un soir de juin ne règle donc rien ; l’appât, lui, voyage jusqu’à la pondeuse.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins**, ici sur une tige : à Fontenay, c’est la première suspecte quand une plante touche la fenêtre.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Celle-ci se moque des roses. Jaune pâle, longue de **1,5 à 2,5 mm**, elle vit toute l’année dans des **bâtiments chauffés** : immeubles, hôpitaux, résidences. Si vous l’apercevez près d’une plante d’intérieur, c’est que la plante se trouve sur son chemin, non que la fourmi vient du jardin. Sortir le pot n’apporterait rien. Les bombes sont à proscrire : elles n’abattent que les ouvrières visibles. Un gel adapté à cette espèce et une recherche étendue aux pièces voisines donnent de meilleurs résultats.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble chauffé de Fontenay, inutile d’accuser le ficus, elle n’a rien d’une jardinière.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Une ouvrière de **7 à 15 mm**, une reine d’environ **19 mm** : vous ne la confondrez pas avec les autres. Elle creuse un bois **humide ou abîmé**, et la plante joue parfois le rôle de complice. Un treillage qui retient l’eau, une grimpante plaquée sur un bardage, un bac posé à même une terrasse en bois empêchent la matière de sécher. Le signe à chercher est une petite **sciure** au pied de la boiserie. Les individus ailés sortent surtout de mai à juin, parfois jusqu’en août.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sous une grimpante fontenaisienne, on vérifie que le bois du treillage et du volet sèche bien.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Brune et foncée, discrète, elle occupe les **pelouses**, les **dalles** et les **pavés**. Un jardinier la rencontre en désherbant une allée, un joueur de boules en posant son sac. Elle ne demande aucun traitement à cet endroit. Elle nous concerne quand une bordure de pelouse arrive au ras d’une baie et que les ouvrières passent sous le rail : le problème se situe alors sur quelques centimètres de joint, pas sur la surface du gazon.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : elle peut garder la pelouse fontenaisienne, pas le rail de la baie vitrée.' },
      },
    ],
  },
  local: {
    titre: 'Plantes et fourmis à Fontenay-aux-Roses : le tour du propriétaire en quatre arrêts',
    paras: [
      '**Premier arrêt, le pied du mur.** Fontenay doit la première partie de son nom aux sources de son coteau, explique Wikipédia. Son ancien ru est devenu un collecteur souterrain, mais un massif arrosé chaque soir recrée à petite échelle un sol frais contre la maison. Écartez le paillis d’une largeur de main, regardez le bas de l’enduit, cherchez une fente. Ce geste ne coûte rien et montre immédiatement si une file longe la façade.',
      '**Deuxième arrêt, tout ce qui grimpe.** Rosier palissé, lierre, vigne vierge, glycine : la tige principale compte moins que ses extrémités. C’est au bout, près d’un store, d’une aération ou d’un coffre de volet, que la plante livre ses passagères. Suivez un rameau jusqu’à sa pointe. S’il entre dans un interstice, notez l’étage et la fenêtre, puis laissez-le en place jusqu’à la visite : coupé trop tôt, il emporterait la preuve.',
      '**Troisième arrêt, les contenants.** Jardinières, bacs, pots et soucoupes voyagent, et c’est leur particularité. Un citronnier passe l’hiver dedans et l’été dehors ; un pot acheté au marché n’a pas la même histoire que celui d’à côté. Soulevez, regardez dessous, observez le trou de drainage pendant quelques minutes. Une ouvrière isolée ne prouve rien. Un va-et-vient régulier entre la terre du pot et la plinthe mérite un message.',
      '**Quatrième arrêt, l’intérieur sans plantes.** Trop de recherches s’arrêtent au balcon. Or, en 2023, Fontenay comptait **81,0 %** d’appartements (Insee) : si aucun végétal ne touche vos fenêtres, il faut accepter que la piste passe par une gaine, une colonne d’eau ou le logement d’en dessous. L’université du Kentucky conseille de remonter la file jusqu’à son entrée, quelle qu’elle soit. Le jardin est notre première hypothèse, jamais notre conclusion.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Fontenay-aux-Roses (92260) : quatre gestes empruntés au jardinier',
    etapes: [
      { t: 'Reconnaître avant de couper', x: 'Un jardinier ne taille pas une plante qu’il n’a pas identifiée. Envoyez une photo de la fourmi sur WhatsApp, une autre de l’endroit où elle circule, et une troisième de la plante la plus proche s’il y en a une. L’espèce oriente le reste. Pour un appartement, le prix commence à **120 € TTC** ; pour une maison, un jardin ou un local professionnel, nous établissons un **devis gratuit** ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Remonter à la racine', x: 'La file est une tige : elle a une fleur, votre sucrier, et une racine, le nid. Le technicien la suit à rebours, de la miette à la plinthe, puis de la plinthe au dehors si elle y mène. Il inspecte les points de contact entre les plantes et les murs, les bacs, les bordures, les seuils. Quand le nid se laisse atteindre, sous une dalle ou dans une boiserie, il est repéré à ce moment-là.' },
      { t: 'Nourrir pour atteindre la reine', x: 'Le **gel appât professionnel** se dépose en petites quantités sur le trajet des ouvrières. Sa composition est choisie selon l’espèce. Elles l’emportent et le partagent : c’est ainsi que l’on obtient l’**élimination de la colonie**, reine comprise, plutôt qu’un simple nettoyage de surface. Un nid accessible peut recevoir en complément un traitement ciblé. Tous nos techniciens sont titulaires du **Certibiocide**.' },
      { t: 'Tailler, reboucher, revenir si besoin', x: 'Le résultat se voit en général sous **48 h**, et la colonie peut mettre plusieurs semaines à s’éteindre. Viennent alors les travaux d’entretien : colmatage des entrées, plantes écartées du mur, paillis reculé. Nous contrôlons et repassons si besoin. Les zones traitées sont garanties **un an**, et une attestation peut être remise à votre bailleur ou à votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Fontenay-aux-Roses (92260) : cinq situations types, du rosier au ficus',
    cas: [
      { t: 'Le rosier grimpant qui a trouvé la chambre', x: 'Situation type d’une maison : un rosier palissé depuis des années atteint l’appui d’une fenêtre du premier. Une file noire suit la tige, entre par le bas du cadre et disparaît derrière une commode. Nous posons l’appât sur le trajet, sans toucher au rosier. La taille se fait ensuite, avec un recul suffisant pour que la plante ne touche plus le bois, et le bas du cadre est rejointoyé.' },
      { t: 'Le citronnier rentré pour l’hiver', x: 'Le pot a passé l’été dehors ; en novembre, il gagne le salon, et des fourmis apparaissent autour de la soucoupe. Il faut trancher : la file sort-elle de la terre du pot, ou vient-elle du mur boire à la soucoupe ? Nous observons le sens de circulation avant de décider. Jeter la plante avant ce contrôle ferait peut-être disparaître un témoin sans régler l’affaire.' },
      { t: 'Le bac planté contre les rez-de-chaussée', x: 'Dans une résidence, un bac maçonné longe la façade et plusieurs rez-de-chaussée voient passer des ouvrières au printemps. Traiter un seul appartement soulagerait un seul appartement. La bonne échelle est celle du bac et des logements qui le bordent, avec l’accord du syndic ou du bailleur, puis une reprise du joint entre la bordure et le mur.' },
      { t: 'La plante accusée à tort', x: 'De minuscules fourmis jaune pâle courent sur le rebord où trône un ficus, en plein mois de janvier, au troisième étage. L’occupant a déjà sorti trois plantes sur le palier. Le portrait évoque plutôt la fourmi pharaon, qui vit dans les bâtiments chauffés. Les plantes peuvent rentrer ; la recherche, elle, s’étend à la salle de bains, à la cuisine et aux logements voisins.' },
      { t: 'La glycine et la poutre de la tonnelle', x: 'Une glycine épaisse couvre une tonnelle en bois. Dessous, une poudre fine revient sur la table après chaque coup de balai, et de grandes fourmis sombres montent le long d’un poteau. Le feuillage a gardé l’eau, le bois a souffert. Nous traitons les galeries de la charpentière lorsqu’elles sont accessibles, puis nous conseillons d’alléger la plante et de remplacer la pièce atteinte.' },
    ],
  },
  quiPaie: {
    titre: 'Haie commune, bac de résidence, jardinière privée : qui paie contre les fourmis à Fontenay-aux-Roses ?',
    paras: [
      'Commencez par vous demander à qui appartient la plante. Si la file vient d’un **massif collectif**, d’une haie de résidence ou d’une gaine, l’affaire dépasse votre logement : écrivez au syndic, ou au bailleur si l’immeuble lui appartient. La désinsectisation des parties communes compte parmi les charges que le propriétaire peut récupérer auprès des locataires, précise service-public.fr.',
      'Dans un logement loué, l’article 6 de la loi du 6 juillet 1989 demande au bailleur de remettre un logement **décent**, ce que service-public.fr relie à l’absence d’animaux nuisibles. En 2023, Fontenay comptait **6 082 ménages locataires**, dont 3 501 dans un logement HLM loué vide (Insee). Pour eux, le bon réflexe tient en un courrier daté, avec des photos de la file et de l’endroit d’où elle vient. Cherchez un accord écrit avant de faire intervenir quelqu’un.',
      'Si la file sort d’une **jardinière que vous avez installée**, ou d’un balcon que vous entretenez, la discussion sera moins évidente et chaque situation se juge sur ses faits. En cas de désaccord, l’ADIL renseigne gratuitement les deux parties et le conciliateur de justice peut les rapprocher. Notre article sur [les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) passe les principaux cas en revue.',
    ],
  },
  faq: [
    { q: 'Mon rosier touche la façade à Fontenay-aux-Roses : faut-il l’arracher à cause des fourmis ?', a: 'Non, il suffit en général de l’écarter du mur. Une tige en contact avec une fenêtre sert de passerelle ; dès qu’elle ne touche plus rien, elle redevient une simple plante. Attendez notre visite avant de tailler, pour que la file reste visible.' },
    { q: 'Combien coûte un traitement anti-fourmis à Fontenay-aux-Roses ?', a: 'Il commence à **120 € TTC pour un appartement**. Une maison avec jardin, une copropriété ou un commerce reçoit un devis gratuit, établi à partir de vos photos et de vos réponses. Le détail se trouve sur la page [tarifs fourmis](/tarifs/fourmis).' },
    { q: 'Des fourmis sortent du pot d’une plante d’intérieur : que faire en premier ?', a: 'Observez dans quel sens elles vont, puis isolez le pot sur un plateau, sans le vider. Si la file continue alors que le pot a bougé, l’origine est ailleurs, dans une plinthe ou un joint. Si elle le suit, dites-le-nous : cela raccourcit la recherche.' },
    { q: 'J’habite près de la coulée verte : ses fourmis vont-elles entrer chez moi ?', a: 'Pas du seul fait de la proximité. Il faut un trajet continu et une ouverture : une haie accolée au mur, un paillis tassé, un seuil disjoint. Vérifiez ces trois points de votre côté de la clôture. Ce qui vit sur la promenade y rend service et n’appelle aucun traitement.' },
    { q: 'Peut-on faire le traitement sans abîmer les plantes du balcon ?', a: 'Oui, le gel se pose sur le trajet des fourmis, en très petites quantités, et non sur le feuillage. Signalez-nous les plantes qui se mangent, comme le basilic ou les fraisiers : le technicien choisit ses emplacements en conséquence.' },
    { q: 'Rue des Paradis ou aux Blagis, sans jardin ni balcon : d’où peuvent venir les fourmis ?', a: 'Sans plante au contact des fenêtres, on cherche dans le bâtiment : gaine, passage de tuyau, plinthe, logement voisin. La taille et la couleur départagent vite les hypothèses. Une fourmi jaune pâle de 2 mm, visible en hiver, fait penser à la pharaon.' },
    { q: 'Le paillage de mes massifs attire-t-il les fourmis vers la maison ?', a: 'Il peut les rapprocher du mur en cachant leur passage, et l’université de Californie conseille de l’éloigner des bâtiments. Gardez-le au centre du massif et laissez une bande nue contre la façade : vous verrez d’un coup d’œil si une file la traverse.' },
    { q: 'Notre maison fontenaisienne a une véranda pleine de plantes : est-ce un terrain à risque ?', a: 'C’est surtout un lieu à inspecter avec méthode, car il réunit du terreau, de l’eau d’arrosage et des rails. Regardez les angles bas, le joint entre la véranda et la maison, puis les éléments en bois. Une sciure fine au pied d’un cadre en bois justifie un appel rapide.' },
    { q: 'La résidence taille les haies chaque année : pourquoi les fourmis persistent-elles au rez-de-chaussée ?', a: 'Parce que tailler le dessus ne dégage pas le pied. Le passage se situe au sol, entre la bordure et le mur. Demandez au syndic que l’on contrôle ce joint, et signalez par écrit les logements touchés : un traitement coordonné vaut mieux que trois traitements isolés.' },
    { q: 'Sur le coteau, vers le Panorama, mon jardin est en terrasses : où chercher le nid ?', a: 'Dans les murets et sous les dalles, avant la pelouse. Suivez la file depuis la maison plutôt que d’inspecter chaque pierre : elle vous mènera au bon niveau. Un nid sans lien avec l’habitation peut rester où il est.' },
    { q: 'J’ai acheté un sac de terreau et des fourmis sont arrivées : y a-t-il un lien ?', a: 'C’est possible, mais la coïncidence de dates ne suffit pas à le prouver. Fermez le sac, posez-le à l’écart et regardez si la file diminue. Au bout de deux jours sans changement, cherchez une autre entrée et envoyez-nous une photo.' },
    { q: 'Des fourmis dans la chambre d’un enfant ou d’une personne fragile : est-ce une urgence ?', a: 'Oui, dites-le dès le premier message, c’est une information utile pour organiser la visite. En attendant, retirez toute nourriture de la pièce, éloignez le lit du mur et n’y pulvérisez rien. Nous sommes joignables sept jours sur sept au **07 68 07 72 19**.' },
    { q: 'Puis-je arroser le nid à l’eau bouillante dans mon massif ?', a: 'Nous le déconseillons : rien ne garantit que l’eau atteigne la reine, et vos plantes risquent d’en souffrir. Si la colonie n’entre pas chez vous, laissez-la. Si elle entre, l’appât fait un travail que l’eau ne sait pas faire.' },
    { q: 'Comment savoir si la sciure sous mon treillage vient de fourmis ?', a: 'Regardez qui circule autour : une ouvrière charpentière mesure de 7 à 15 mm et se voit sans loupe. Balayez, notez la date, vérifiez si la poudre revient. En cas de doute sur l’insecte, notre [outil d’identification](/identifier-nuisible) aide à écarter les autres suspects.' },
    { q: 'Le gel déplaira-t-il à mon chat, qui dort au milieu des plantes ?', a: 'Il est placé hors de son atteinte, dans des fentes ou des emplacements protégés. Prévenez-nous de la présence d’animaux avant la visite et indiquez leurs coins favoris, y compris ce grand pot où il s’installe. Rangez aussi les croquettes : elles font concurrence à l’appât.' },
    { q: 'En combien de temps verrai-je moins de fourmis sur mes rebords de fenêtre ?', a: 'En général sous 48 h pour les premiers effets. L’université de Californie évoque un recul net entre 5 et 10 jours avec un appât, et plusieurs semaines quand toute la colonie doit s’éteindre. Laissez les ouvrières se servir : chaque goutte emportée travaille pour vous.' },
    { q: 'Les fourmis d’un square fontenaisien relèvent-elles de votre intervention ?', a: 'Non, l’entretien d’un espace public dépend de son gestionnaire, et une fourmi dans une pelouse n’est pas un problème à résoudre. Nous travaillons chez les particuliers, dans les copropriétés et chez les professionnels qui nous le demandent, là où elles entrent ou abîment.' },
    { q: 'Quelle est la différence entre vos quatre fourmis si je n’ai pas de loupe ?', a: 'La taille, la couleur et l’endroit suffisent en général. Noire et moyenne près d’une plante : fourmi des jardins. Jaune et minuscule au chaud : pharaon. Très grande près du bois : charpentière. Petite et brune entre les pavés : fourmi des gazons. La page [espèces de fourmis](/fourmis) montre d’autres photos.' },
    { q: 'Intervenez-vous aussi dans les villes qui touchent Fontenay-aux-Roses ?', a: 'Oui, tout autour : [Sceaux](/fourmis/sceaux), [Bagneux](/fourmis/bagneux), [Châtillon](/fourmis/chatillon) et [Clamart](/fourmis/clamart) ont leur propre page, et nous nous déplaçons aussi au Plessis-Robinson. La méthode commune est expliquée sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Que dois-je préparer pour obtenir un devis à Fontenay-aux-Roses ?', a: 'Trois photos et deux phrases : l’insecte, son trajet, la plante ou le mur d’où il vient, puis la date d’apparition et le type de logement. Envoyez le tout sur WhatsApp ou appelez le **07 68 07 72 19**. Le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_FR,
    WIKI_FR,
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
      titre: 'Se débarrasser des fourmis à Fontenay-aux-Roses (92260) : le bouquet en 7 tiges',
      points: [
        '**La plante d’abord** : cherchez la branche, le lierre ou le bac qui touche votre mur.',
        '**Ne coupez rien avant la visite** : une file intacte conduit au nid, une file dispersée ne conduit nulle part.',
        '**L’espèce décide** : noire des jardins, pharaon, charpentière ou fourmi des gazons ne se traitent pas de la même façon.',
        '**Un appât, pas une bombe** : le gel est rapporté au nid, le spray s’arrête aux ouvrières visibles.',
        '**Des effets en général sous 48 h**, et plusieurs semaines parfois pour la colonie entière.',
        '**Dès 120 € TTC l’appartement**, devis gratuit pour les maisons, jardins, résidences et commerces ([tarifs](/tarifs/fourmis)).',
        '**Garantie d’un an** sur les zones traitées, techniciens Certibiocide, sept jours sur sept.',
      ],
    },
    barometre: 'Chaque mesure citée ici, de la taille d’une ouvrière à la durée de vie d’une reine, renvoie à une source que vous pouvez ouvrir en bas de page : recensement, universités, encyclopédie. Pour connaître la vie d’une colonie au-delà du jardin, lisez [notre article sur le mode de vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Une bête à ailes au milieu des fleurs n’est pas forcément une fourmi. En cas d’hésitation, passez par [l’outil d’identification](/identifier-nuisible) ; pour le protocole complet, voyez la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Fontenay-aux-Roses : quel outil pour quelle rencontre entre la plante et le mur ?',
      intro: 'On ne traite pas un treillage comme une gaine, ni un pot comme une haie. Voici ce que nous utilisons, et à quel moment chaque outil devient utile.',
      items: [
        { t: 'Le gel sur le trajet', x: 'C’est l’outil principal. Posé là où les ouvrières passent déjà, à l’arrivée d’une tige sur un appui de fenêtre par exemple, il profite de leur circulation au lieu de la combattre. Il est choisi pour l’espèce identifiée et reste hors de portée des enfants et des animaux.' },
        { t: 'L’action directe sur le nid', x: 'Sous une dalle descellée, au pied d’un muret, dans un poteau creusé : si le nid se laisse atteindre et qu’il alimente bien la file de la maison, il reçoit un traitement ciblé. S’il reste introuvable, l’appât fait le trajet à notre place.' },
        { t: 'La taille et le recul', x: 'Ce n’est pas un produit, mais l’université de Californie range l’éloignement de la végétation parmi les mesures utiles. Nous vous montrons les points de contact, vous ou votre jardinier maniez le sécateur, une fois le traitement engagé.' },
        { t: 'Le colmatage', x: 'Une plante écartée ne rebouche pas la fente qu’elle cachait. Seuils, tours de fenêtre, passages de tuyaux et de câbles : l’université du Kentucky recommande de fermer ces entrées. C’est la différence entre une année tranquille et un nouveau printemps de files.' },
        { t: 'Ce que nous laissons de côté', x: 'Les diffuseurs automatiques, d’abord : l’université du Kentucky rappelle qu’ils n’atteignent pas les insectes cachés. La pulvérisation générale des massifs, ensuite : elle toucherait des fourmis qui ne vous gênent pas et laisserait la reine à l’abri.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Fontenay-aux-Roses : six raisons de nous montrer votre jardin, votre balcon ou votre palier',
      items: [
        { t: 'Un regard dehors et dedans', x: 'Nous examinons la plante, le mur et la pièce, car la file relie les trois.' },
        { t: 'Un prix annoncé tôt', x: 'Dès 120 € TTC pour un appartement ; ailleurs, un devis gratuit que vous acceptez ou non.' },
        { t: 'Des jardins respectés', x: 'Une colonie qui ne fait qu’aérer la terre reste en place, et nous vous le disons franchement.' },
        { t: 'Des techniciens certifiés', x: 'Chacun détient le Certibiocide et sait quel appât convient à quelle espèce.' },
        { t: 'Une arrivée discrète', x: 'Un véhicule sans marquage est possible sur demande, dans une petite rue comme devant une résidence.' },
        { t: 'Un écrit à transmettre', x: 'L’attestation d’intervention sert auprès du bailleur, du syndic ou lors d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'D’ici notre visite à Fontenay-aux-Roses : posez le sécateur, ouvrez l’œil',
      faire: [
        'Repérer la **plante la plus proche** de la file et la photographier.',
        'Placer un **pot suspect** sur un plateau, sans le dépoter.',
        'Vider les **soucoupes** où l’eau stagne.',
        'Enfermer **sucre, miel, fruits mûrs et croquettes**.',
        'Dire si des plantes se **mangent**, dehors comme sur le balcon.',
      ],
      eviter: [
        'Tailler la **branche passerelle** la veille du rendez-vous.',
        'Vaporiser un **insecticide** sur le feuillage ou sur la file.',
        'Verser de l’**eau bouillante** au pied des rosiers.',
        'Déplacer les **bacs et les pots** d’une pièce à l’autre.',
        'Combler la **fissure** avant de nous l’avoir montrée.',
      ],
      note: 'Si la file a déjà atteint le plan de travail, notre article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) donne les gestes à faire dans les premières heures.',
    },
    tarifsIntro: 'À Fontenay-aux-Roses, le devis dépend de l’espèce, du nombre de pièces concernées et de ce que la piste traverse dehors : un simple rebord de fenêtre, un jardin entier, un bac commun à plusieurs logements. Une photo de chaque endroit nous permet de chiffrer sans nous déplacer.',
    garantie: {
      titre: 'Quand la haie repousse : la garantie d’un an contre les fourmis à Fontenay-aux-Roses',
      paras: [
        'Un jardin change en douze mois. La branche taillée en juin touche de nouveau le volet au printemps suivant, le paillis renouvelé revient contre l’enduit, un nouveau bac prend la place de l’ancien. Si des fourmis réapparaissent sur une **zone traitée** pendant l’année couverte, prévenez-nous avec une photo : nous revenons contrôler et nous reprenons le traitement si besoin.',
        'La garantie porte sur les endroits où nous avons travaillé, pas sur toute la végétation autour. Pour l’aider à tenir, trois habitudes suffisent : garder un espace vide entre plantes et façade, laisser l’appât tranquille pendant qu’il agit, et nous écrire dès la première file plutôt qu’après une bombe achetée dans l’urgence.',
      ],
    },
    pros: {
      titre: 'Fleurs en vitrine, haies de résidence, bacs de terrasse : les professionnels de Fontenay-aux-Roses face aux fourmis',
      intro: 'Une terrasse fleurie ou un hall planté accueille les clients, et parfois des visiteuses plus petites. Le même raisonnement s’applique, avec les contraintes de votre activité en plus.',
      items: [
        { t: 'Restaurants et commerces alimentaires', x: 'Le règlement (CE) 852/2004 vous demande de maîtriser les nuisibles. Nous vérifions les bacs de terrasse, le seuil et la réserve, et nous vous laissons une attestation à classer avec vos documents d’hygiène.' },
        { t: 'Syndics et bailleurs', x: 'Un massif partagé concerne plusieurs rez-de-chaussée. Une visite commune permet de comparer les logements, puis de décider si l’on traite un appartement, une façade ou une gaine.' },
        { t: 'Bureaux', x: 'Plantes vertes, corbeilles et coin café se côtoient dans un même espace. Nous intervenons à un horaire convenu avec vous, soirée ou week-end compris.' },
        { t: 'Foyers et Ehpad', x: 'Un bâtiment chauffé toute l’année peut convenir à la fourmi pharaon. L’appât, posé hors de portée des résidents, se prépare avec l’équipe sur place, chambre après chambre si nécessaire.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Fontenay-aux-Roses : cinq règles de bon voisinage entre vos plantes et vos murs',
      items: [
        { t: 'La largeur d’une main', x: 'C’est un repère facile pour l’espace à garder entre un feuillage et la façade. Vérifiez-le après chaque poussée du printemps.' },
        { t: 'Le pied dégagé', x: 'Pas de paillis, de feuilles mortes ni de sac de terreau contre l’enduit : le bas du mur doit se voir.' },
        { t: 'La quarantaine du nouveau pot', x: 'Une plante achetée ou offerte reste quelques jours sur le balcon ou dans l’entrée avant de rejoindre les autres.' },
        { t: 'Le bois au sec', x: 'Surélevez les bacs posés sur une terrasse en bois et allégez les grimpantes qui empêchent un treillage de sécher.' },
        { t: 'Le joint après la taille', x: 'Profitez du mur découvert pour regarder seuils, tours de fenêtre et passages de câbles, puis pour reboucher.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Fontenay-aux-Roses (92260) : quand ne pas attendre la prochaine taille',
      paras: [
        'Un nid au fond du massif peut rester là sans gêner personne. Trois cas, en revanche, relèvent de l’**urgence** : des fourmis dans le lit ou la chambre d’une personne fragile, une file dans une cuisine professionnelle, de grandes fourmis et de la sciure au pied d’une pièce de bois qui porte quelque chose. Dites lequel vous concerne dès la première phrase.',
        'Notre société de désinsectisation répond sept jours sur sept au **07 68 07 72 19** et sur WhatsApp. L’**exterminateur** qui se déplace depuis Saint-Maurice vient avec de quoi traiter les quatre espèces, et sans marquage sur le véhicule si vous l’avez demandé. Vous connaissez le prix avant qu’il ne commence.',
      ],
    },
    mairieNote: 'Une haie ou un massif du domaine public déborde sur votre façade à Fontenay-aux-Roses ? Signalez-le aux services de la ville, avec l’adresse et une photo. Pour une plante de copropriété, c’est au syndic qu’il faut écrire.',
  },
}

export default fiche
