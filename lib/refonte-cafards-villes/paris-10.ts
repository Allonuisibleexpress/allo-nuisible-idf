// Cafards à Paris 10e (75010) : page refondue le 23/12/2026, écrite pour l’arrondissement.
// Faits : geo.api.gouv.fr et dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-10.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75110', 'Paris 10e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 10e Arrondissement (75110) : logements, ménages et hôtels, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75110' }
const WIKI_P10 = wiki('10e arrondissement de Paris', 'limites, quartiers, gares, canal')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Deux grandes gares, 117 hôtels, les tables du faubourg Saint-Denis, les quais du canal : dans le 10e, tout arrive et tout repart. Le cafard aussi sait voyager, dans une caisse de boissons, un four d’occasion ou le fond d’un sac. Nous cherchons par où il est entré, puis nous traitons l’endroit où il s’est arrêté.',
  societe: {
    titre: 'Société de désinsectisation à Paris 10e (75010) : là où les cafards descendent du train',
    paras: [
      'L’image fait sourire, mais elle résume bien le quartier. Entre la **gare du Nord** et la **gare de l’Est**, on dépose des valises, on livre des cuisines, on change de chambre. L’Insee dénombre dans l’arrondissement **117 hôtels** et **5 794 chambres**, auxquels s’ajoutent deux auberges de jeunesse et centres sportifs totalisant **1 536 lits**. Un insecte de quinze millimètres n’a besoin que d’un carton pour profiter du mouvement.',
      'Une fois à l’intérieur, il devient casanier. La **blatte germanique** choisit un moteur tiède ou le dos d’un meuble, et n’en bouge qu’à la nuit. Avec **83 873 habitants** sur **2,89 km²**, le 10e lui offre des cuisines à chaque étage. Une **société de désinsectisation** doit donc répondre à deux questions distinctes : comment l’insecte est-il arrivé, et jusqu’où s’est-il installé ? La première évite la rechute, la seconde guide la pose du produit.',
      'Notre équipe part de **Saint-Maurice**, à l’est de la capitale, tous les jours de la semaine, avec un tarif identique le soir et le dimanche. Si l’insecte trouvé dans vos bagages n’est pas une blatte, voyez plutôt nos pages [punaises de lit à Paris 10e](/punaises-de-lit/paris-10) et [puces à Paris 10e](/puces/paris-10). Pour des crottes ou des câbles rongés, la bonne porte est la [dératisation à Paris 10e](/deratisation/paris-10).',
    ],
  },
  chiffres: [
    { valeur: '117 hôtels', texte: 'et 5 794 chambres dans le 10e. Pour un exploitant, chaque arrivée justifie une vérification simple du coin bouilloire et du minibar.', source: INSEE },
    { valeur: '47,2 %', texte: 'des résidences principales du 10e datées par l’Insee ont été achevées avant 1919 (21 460 sur 45 478) : des tuyaux posés, déplacés et repris au fil d’un siècle.', source: INSEE },
    { valeur: '18 à 50', texte: 'œufs dans une seule capsule de blatte germanique, une trentaine en moyenne. Une femelle transportée dans un carton suffit donc à fonder une colonie.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'au minimum avant une baisse nette avec un gel appât, d’après l’université de Californie. Prévenez vos hôtes ou vos collègues que quelques insectes resteront visibles.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Paris 10e : cinq étapes, des gares aux quais du canal',
    intro: 'Le 10e réunit **Saint-Vincent-de-Paul**, **Porte-Saint-Denis**, **Porte-Saint-Martin** et **Hôpital-Saint-Louis**. Nous le parcourons ici comme un trajet, en nous arrêtant là où marchandises, clients et occupants se croisent.',
    zones: [
      {
        nom: 'Première étape : les abords de la gare du Nord et de la gare de l’Est',
        texte: 'Hôtels, brasseries et cafés s’y touchent, et le service commence tôt. Dans une chambre, nous contrôlons le minibar, le plateau de la bouilloire et la gaine de la salle d’eau. Dans l’office du petit déjeuner, ce sont le toasteur, la machine à jus et le dessous du buffet. Le trajet d’un chariot entre les étages mérite aussi un regard, car il relie des pièces que rien d’autre ne rapproche.',
        photo: photoVille('paris-10', 'gare-du-nord.jpg', 'La façade monumentale de la gare du Nord et ses statues', 'La **gare du Nord** : à ses portes, des chambres et des cuisines qui accueillent chaque jour de nouveaux bagages.', 'Velvet', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_gare_nord_face_1.jpg'),
      },
      {
        nom: 'Deuxième étape : la rue du Faubourg-Saint-Denis',
        texte: 'Épiceries, primeurs et restaurants se suivent, avec des passages et des cours à l’arrière. Le point faible n’est pas le plat servi, c’est l’emballage. Une réserve pleine de cartons vides offre des centaines de plis à l’abri de la lumière. Nous demandons à voir l’endroit où l’on déballe, puis celui où l’on stocke, avant même la cuisine.',
        photo: photoVille('paris-10', 'faubourg-saint-denis.jpg', 'Le carrefour de la rue du Château-d’Eau et de la rue du Faubourg-Saint-Denis', 'Au croisement du **faubourg Saint-Denis** et de la rue du Château-d’Eau : des livraisons toute la semaine, donc des cartons à surveiller.', 'Greg Wolf', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_du_Ch%C3%A2teau_d%27Eau,_Rue_du_Faubourg_Saint-Denis,_Paris_May_2015.jpg'),
      },
      {
        nom: 'Troisième étape : le marché couvert Saint-Quentin',
        texte: 'Sous une halle, les étals se touchent, et leurs déchets partent parfois au même endroit. Un stand impeccable peut recevoir la visite de celui d’à côté dès l’extinction des lampes. Nous inspectons les socles, les compresseurs et les coffres à outils, puis nous proposons au gestionnaire un relevé commun. Le traitement au gel se glisse dans ces interstices sans toucher aux plans où reposent les denrées.',
        photo: photoVille('paris-10', 'marche-saint-quentin.jpg', 'Le soubassement de brique, les arcades de fonte et les vitrages du marché couvert Saint-Quentin à Paris', 'Le **marché Saint-Quentin** : après la fermeture, les compresseurs restent chauds et la halle devient silencieuse.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_10e_March%C3%A9_Saint-Quentin_395.jpg'),
      },
      {
        nom: 'Quatrième étape : les quais de Jemmapes et de Valmy',
        texte: 'Le canal Saint-Martin attire les promeneurs, pas les blattes germaniques, qui ne vivent pas dehors. Dans un immeuble riverain, une grosse blatte noire oriente en revanche vers la cave, un siphon sec ou une canalisation fissurée. Nous commençons alors par le bas du bâtiment et remontons la colonne. Vers l’**hôpital Saint-Louis** et la Grange-aux-Belles, la démarche reste la même.',
        photo: photoVille('paris-10', 'guepes-quai-jemmapes.jpg', 'Une façade d’immeuble crème aux balcons de fer, aux combles en zinc et aux cheminées, derrière les arbres du quai de Jemmapes', 'Un immeuble du **quai de Jemmapes** : face à l’eau, c’est la cave que nous éclairons d’abord.', 'Mbzt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:F9153_Paris_10e_quai_de_Jemmapes_n56_a_64_rwk.jpg'),
      },
      {
        nom: 'Terminus : la porte Saint-Martin et les boulevards',
        texte: 'Théâtres, restaurants d’avant et d’après spectacle, commerces de gros : l’activité glisse vers la soirée. Une cuisine qui ferme à minuit laisse aux insectes peu d’heures creuses, et ils apparaissent alors devant le personnel. Nous intervenons à la fermeture ou tôt le matin, quand les moteurs sont accessibles et que la plonge a eu le temps de sécher.',
        photo: photoVille('paris-10', 'porte-saint-martin.jpg', 'L’arc de pierre à bossages et les bas-reliefs de la porte Saint-Martin à Paris', 'La **porte Saint-Martin** : autour, des cuisines qui travaillent tard et des visites calées sur leur dernier service.', 'Gzen92', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Porte_Saint-Martin_(Paris).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Passager clandestin ou résident de la cave ? Identifier un cafard à Paris 10e',
    intro: 'L’un arrive avec vos affaires, l’autre monte du sous-sol. Savoir lequel des deux vous avez devant vous change le point de départ de la visite. Ces quatre photos montrent les formes que l’on peut rencontrer, de l’adulte à la capsule.',
    items: [
      {
        nom: 'Celui qui voyage : la blatte germanique',
        texte: 'Couleur noisette, **13 à 16 mm**, deux lignes sombres juste après la tête. Elle vit exclusivement en intérieur et se glisse dans une cafetière, une multiprise ou le double fond d’un carton. Dans une chambre d’hôtel, soulevez le plateau de courtoisie. Chez vous, commencez par le dernier appareil que vous avez rapporté ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : assez fine pour se loger dans l’épaisseur d’un carton ondulé.' },
      },
      {
        nom: 'Celle du sous-sol : la blatte orientale',
        texte: 'Large, brillante, d’un brun presque noir, elle atteint **18 à 29 mm**. Son pas est lent et elle ne vole pas. Les caves, les égouts et les canalisations sont ses lieux habituels. Dans un immeuble du 10e, sa présence au rez-de-chaussée nous fait demander la clé du sous-sol avant de sortir le moindre tube de gel.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : lente et sombre, elle signale plutôt une cave qu’une valise.' },
      },
      {
        nom: 'Le bagage le plus risqué : l’oothèque',
        texte: 'Cette gousse brune de **6 mm environ** contient les œufs de l’espèce germanique. La mère la transporte presque jusqu’à l’éclosion, soit une trentaine de jours : si elle change d’adresse, toute la descendance la suit. La blatte orientale, elle, dépose sa capsule de 12 à 18 œufs près de la nourriture.',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle et son **oothèque** : un seul insecte déplacé, plusieurs dizaines d’œufs avec lui.' },
      },
      {
        nom: 'La preuve qu’il est resté : les jeunes',
        texte: 'Un adulte isolé peut n’être que de passage. Des insectes sombres de **3 mm**, sans ailes, disent autre chose : une naissance a eu lieu tout près. Notez le meuble où vous les voyez, car ils s’éloignent peu de l’abri. C’est l’indice que nous attendons pour situer la colonie ([reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : leur présence prouve que la reproduction a commencé sur place.' },
      },
    ],
  },
  local: {
    titre: 'Valises, cartons, meublés, logements vides : comment les cafards circulent dans le 10e',
    paras: [
      'Il y a d’abord les objets. Un arrondissement où l’on déménage, où l’on se fait livrer et où l’on récupère du mobilier sur un trottoir voit passer quantité de cachettes. L’Insee compte **7 741 ménages** installés depuis moins de deux ans dans le 10e. Tous ne rapportent évidemment pas de blattes ! Mais un réfrigérateur acheté d’occasion devrait passer par une inspection à la lampe avant de franchir la porte.',
      'Il y a ensuite les personnes seules, soit **24 768 ménages** sur 45 935, c’est-à-dire **53,9 %**. On rentre tard, on mange sur le pouce, on fait la vaisselle le lendemain. Rien de blâmable : le problème vient de ce que personne ne remarque les premiers signes. Une lampe allumée d’un coup dans la cuisine, une fois par semaine, remplace le regard d’un colocataire.',
      'Viennent les logements sans occupant. Le recensement en relève **8 536** vacants et 5 818 utilisés comme résidences secondaires ou occasionnelles. Derrière une porte close, un siphon s’évapore et une fuite discrète passe inaperçue. Si votre cuisine se réinfeste toujours par le même mur, demandez au syndic qui détient les clés de l’autre côté : la réponse épargne parfois un second traitement.',
      'Reste le bâti. Parmi les résidences principales datées par l’Insee, 21 460 remontent à avant 1919. Quand une cuisine a été déplacée ou qu’une salle d’eau a été ajoutée, l’ancien passage du tuyau peut être resté ouvert derrière un meuble. Nous le vérifions à la lampe, sans rien démolir. L’article sur [les causes des cafards en appartement](/blog/cafards-appartement-causes-solutions) montre les autres accès à regarder.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 10e (75010) : remonter le trajet, puis le couper',
    etapes: [
      { t: 'Départ : votre récit', x: 'Que s’est-il passé dans les semaines précédentes ? Un achat, un séjour, un nouveau voisin, un chantier ? Joignez une photo de l’insecte et votre code d’accès. Nous établissons un devis gratuit, **dès 120 € TTC pour un T1 ou un T2** ([détail des tarifs](/tarifs/cafards)), et vous disons quoi préparer.' },
      { t: 'Arrêt sur les points chauds', x: 'Le technicien débranche, écarte, éclaire. Il cherche des taches sombres, des mues, des capsules vides. En quelques meubles, un tracé apparaît : de la gaine vers l’évier, ou du nouvel appareil vers le placard voisin. Ce tracé est noté sur la fiche de visite.' },
      { t: 'Traitement du foyer et de la voie', x: 'Le **gel appât** est placé dans l’abri et sur la route empruntée. La **vapeur sèche** nettoie les joints et les charnières. Si la population est déjà étendue, un technicien **Certibiocide** pulvérise un insecticide professionnel dans les fentes, pièce par pièce, avec un temps d’absence annoncé.' },
      { t: 'Arrivée : la preuve par les pièges', x: 'Après le traitement, des plaquettes collantes numérotées restent sous l’évier et près du réfrigérateur. Leur relevé, au passage prévu par le devis, dit si la route est coupée. Nous remettons ensuite l’attestation et activons la **garantie d’un an** sur les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 10e (75010) : cinq situations types entre gare et canal',
    cas: [
      { t: 'Situation type : la chambre d’hôtel signalée au départ', x: 'Un client laisse un mot : un cafard dans la salle de bains. L’exploitant bloque la chambre et nous envoie l’image. Nous voyons cette chambre, ses deux voisines, celle du dessus et celle du dessous, puis l’office. Si les pièges restent vides ailleurs, le traitement se limite à une seule pièce.' },
      { t: 'Situation type : l’épicerie et sa réserve de cartons', x: 'Imaginons des insectes derrière les boissons, jamais en rayon. La réserve est vidée allée par allée, les emballages vides partent, le compresseur est traité. Le commerçant adopte une règle courte : on déballe près de la porte, on n’empile rien contre le mur.' },
      { t: 'Situation type : le four acheté à un particulier', x: 'Trois soirs après l’installation, de petits insectes courent sur le plan de travail. Nous traitons l’appareil et le meuble qui l’encastre. Les pièges montrent si la colonie a déjà gagné la gaine ; dans ce scénario, agir la première semaine fait toute la différence.' },
      { t: 'Situation type : la blatte noire au rez-de-chaussée du quai', x: 'Un résident en voit une près de la douche, puis une autre dans l’entrée. Le gel de cuisine n’est pas la première réponse. Nous demandons l’accès à la cave, contrôlons siphons et regards, et proposons au syndic une application au bas des murs, avec affichage.' },
      { t: 'Situation type : le studio loué à la semaine', x: 'Les occupants changent, les aliments oubliés s’accumulent dans le placard. Nous plaçons les appâts entre deux séjours et rédigeons une consigne en trois lignes pour l’équipe de ménage : jeter les paquets ouverts, vider la poubelle, vérifier le piège.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards arrivés avec un objet ou par l’immeuble : qui paie le traitement à Paris 10e ?',
    paras: [
      'L’origine de l’infestation pèse dans la discussion, et elle se documente. En location, un principe protège d’abord l’occupant : l’article 6 de la loi du 6 juillet 1989 impose au bailleur un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Dans le 10e, **26 398 ménages** sont locataires, soit 57,8 % (Insee). Si vous découvrez des blattes en entrant dans les lieux, écrivez au propriétaire sans tarder, photos et date à l’appui.',
      'Le désaccord porte plutôt sur les cas intermédiaires : un appareil que vous avez apporté, un voisin déjà touché, une gaine ouverte. Notre compte rendu décrit ce qui a été vu et où ; il ne désigne pas de coupable. Demandez une solution écrite au bailleur, puis tournez-vous vers l’**ADIL** pour connaître vos droits, ou vers un **conciliateur de justice** pour renouer le dialogue. Aucun des deux ne tranche à votre place, mais leur aide est gratuite.',
      'Dans les parties communes, le **syndic** commande l’intervention. Cette dépense fait partie des **charges récupérables**, d’après service-public.fr. Un hôtelier ou un restaurateur, lui, fait traiter son local dans le cadre de ses obligations d’exploitant, sous réserve de ce que prévoit son bail commercial. Pour aller plus loin, notre guide explique [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour faire traiter des cafards à Paris 10e ?', a: 'Pour un appartement d’une ou deux pièces, le prix démarre à **120 € TTC**. Un logement plus grand, un hôtel, une réserve ou une cave font l’objet d’un devis gratuit, établi d’après vos photos ou une visite. Consultez aussi [nos tarifs cafards](/tarifs/cafards).' },
    { q: 'J’ai dormi dans un hôtel infesté près de la gare du Nord : comment ne pas ramener de cafards chez moi ?', a: 'Ouvrez la valise dans la baignoire ou sur un sol clair, videz chaque poche et secouez la trousse de toilette. Jetez les sachets alimentaires entamés. Lavez le linge comme d’habitude. Pendant quelques semaines, gardez un piège collant près de l’endroit où le bagage est rangé. Un traitement préventif n’a pas de sens tant que ce piège reste vide.' },
    { q: 'Notre hôtel du 10e a reçu un avis de client parlant de cafards : que faire en premier ?', a: 'Isolez la chambre et ne la relouez pas avant contrôle. Conservez l’insecte ou sa photo, puis appelez-nous : nous examinons aussi les chambres contiguës. Répondez au client en indiquant qu’une vérification est engagée, sans affirmer une cause que personne n’a encore établie.' },
    { q: 'Les trains et le métro apportent-ils des cafards dans les immeubles autour de la gare de l’Est ?', a: 'Aucune donnée ne nous permet de l’affirmer. Ce que l’on sait, c’est que la blatte germanique se déplace avec des objets et par les gaines d’un bâtiment. La visite cherche donc un carton, un appareil, un tuyau, et non une ligne de transport.' },
    { q: 'Peut-on intervenir dans un restaurant du faubourg Saint-Denis qui ferme très tard ?', a: 'Oui. Le rendez-vous se cale après le dernier service ou avant la mise en place du matin. Prévoyez une plonge vidée et des appareils refroidis. Le traitement va plus vite dans une cuisine petite mais dégagée que dans une grande encombrée de cagettes.' },
    { q: 'Mon commerce reçoit des palettes tous les jours : comment repérer une livraison infestée ?', a: 'Ouvrez quelques cartons de chaque lot sous une lumière vive, en regardant les rabats et le fond. Des grains noirs, une peau transparente ou une gousse brune imposent de mettre le lot à part. Photographiez l’étiquette et la date : ces éléments aideront votre échange avec le fournisseur.' },
    { q: 'Vivre au bord du canal Saint-Martin augmente-t-il le risque de blattes ?', a: 'Pas pour la blatte germanique, qui reste à l’intérieur des bâtiments. Pour l’orientale, attirée par l’humidité des sous-sols, l’état de la cave et des canalisations de votre immeuble compte bien plus que la vue sur l’eau. C’est là que nous regardons.' },
    { q: 'Un appartement vide sur mon palier peut-il contaminer le mien ?', a: 'Oui, si une gaine ou une cloison communique et qu’un foyer s’y trouve. Sans nourriture, une colonie se disperse à la recherche d’une autre cuisine. Demandez au syndic de joindre le propriétaire ; nous pouvons contrôler les deux logements au cours du même rendez-vous.' },
    { q: 'Je tiens un stand dans un marché couvert du 10e : suis-je concerné si le stand voisin est infesté ?', a: 'Oui, vous devez au moins faire contrôler le vôtre. Posez des pièges le long de la séparation et sous le compresseur, puis comparez-les au bout de quelques nuits. Un gestionnaire de halle peut organiser un traitement commun, plus logique qu’une suite d’interventions isolées.' },
    { q: 'Traitez-vous les auberges et les foyers avec cuisine partagée ?', a: 'Oui, nous intervenons dans les hébergements collectifs. Le plan distingue la cuisine commune, les casiers à provisions et les chambres. Le responsable reçoit une affichette pour les résidents, car un sachet de gâteaux ouvert dans un casier peut nourrir les insectes plus sûrement que notre appât, et ralentir le traitement.' },
    { q: 'Un meuble trouvé dans la rue peut-il apporter des cafards chez moi ?', a: 'Oui, surtout s’il s’agit d’un meuble de cuisine ou d’un appareil électrique. Retirez les tiroirs, regardez les rainures et les chevilles, grattez les dépôts sombres. En cas de doute, laissez-le dehors. Un meuble gratuit perd vite son intérêt s’il faut traiter tout le logement.' },
    { q: 'Les cafards d’une valise survivent-ils dans un placard fermé ?', a: 'Oui, un placard chauffé et tranquille ne les gêne pas, à condition qu’ils trouvent de l’eau et des miettes à proximité. Sans cela, ils cherchent la cuisine ou la salle de bains. Voilà pourquoi une découverte dans une penderie nous amène à contrôler les deux pièces humides avant de choisir le traitement.' },
    { q: 'Combien de temps attendre après la visite avant de remettre une chambre en location ?', a: 'Après une pose de gel seule, la chambre reste en principe accessible. Après une pulvérisation, il faut respecter le délai du produit et aérer. Du point de vue commercial, nous recommandons surtout d’attendre une lecture vide des pièges, afin de ne pas exposer l’hôte suivant.' },
    { q: 'Est-ce que baisser le chauffage de mon studio suffit à éliminer les blattes ?', a: 'Non. L’université Rutgers situe à **15 °C** le seuil sous lequel les jeunes ne deviennent plus adultes, ce qui n’est pas une mort immédiate. Un moteur de réfrigérateur garde en outre sa propre chaleur. Vous auriez froid, et la colonie attendrait derrière l’appareil.' },
    { q: 'Le personnel de ménage doit-il nettoyer différemment après un traitement ?', a: 'Oui, sur deux points. Les gouttes d’appât ne se lavent pas, et aucun spray ménager ne doit être dirigé vers les charnières ou les moteurs. Le reste du nettoyage continue normalement, et il est même utile : sans graisse ni miettes, l’appât devient plus attirant.' },
    { q: 'Les blattes représentent-elles un risque pour une personne asthmatique ?', a: 'Oui, leurs allergènes peuvent aggraver l’asthme. Ils proviennent des déjections et des peaux laissées sur place. Après la disparition des insectes, un nettoyage humide des dessus de placards et des plinthes réduit ces résidus. Demandez à votre médecin un avis adapté à la personne concernée.' },
    { q: 'Avez-vous une solution d’urgence quand des voyageurs arrivent le soir même ?', a: 'Appelez dès la découverte : nous vous disons honnêtement si un créneau est libre. En cas d’**urgence**, le premier geste consiste à fermer la chambre et à reloger les hôtes. Mieux vaut une nuit déplacée qu’une chambre remise en service sans contrôle.' },
    { q: 'Pourquoi le fumigène a-t-il fait apparaître des cafards chez mes voisins ?', a: 'Parce que ces produits dispersent les insectes au lieu d’atteindre le cœur du refuge. Les blattes fuient alors par la gaine ou sous la porte. Si vous en avez utilisé un, dites-le : la zone touchée doit être nettoyée avant la pose du gel ([limites du fumigène](/blog/fumigene-anti-cafard)).' },
    { q: 'Quels secteurs autour du 10e desservez-vous contre les cafards ?', a: 'Tous les arrondissements limitrophes : [Paris 2e](/cafards/paris-2), [Paris 3e](/cafards/paris-3) et [Paris 11e](/cafards/paris-11) au sud, [Paris 9e](/cafards/paris-9) à l’ouest, [Paris 18e](/cafards/paris-18) au nord, [Paris 19e](/cafards/paris-19) et [Paris 20e](/cafards/paris-20) à l’est. Le reste de la capitale se trouve sur [cafards à Paris](/cafards/paris).' },
    { q: 'De quoi avez-vous besoin pour établir mon devis à distance ?', a: 'D’une photo nette de l’insecte, d’une vue de la cuisine, du nombre de pièces et de l’étage. Ajoutez le dernier objet entré chez vous, si vous l’avez en tête. Envoyez le tout par WhatsApp ou appelez le **07 68 07 72 19**. Pour un hôtel, indiquez aussi combien de chambres sont touchées.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P10,
    wiki('Canal Saint-Martin', 'quais, écluses'),
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Paris 10e (75010) : votre feuille de route en sept points',
      points: [
        '**Origine** : chercher l’objet ou la gaine qui a servi d’entrée, avant de poser quoi que ce soit.',
        '**Budget** : traitement dès 120 € TTC en T1 ou T2, devis gratuit pour les autres surfaces ([tarifs](/tarifs/cafards)).',
        '**Hôtel** : une chambre signalée implique de voir celles qui la touchent, sur le côté comme en hauteur.',
        '**Commerce** : la réserve et les cartons passent avant la surface de vente.',
        '**Rez-de-chaussée et quais** : une blatte noire renvoie à la cave et aux siphons.',
        '**Patience** : une semaine au moins avant de voir la baisse, pièges à l’appui.',
        '**Papiers** : attestation remise après la visite, **garantie d’un an** sur les pièces traitées.',
      ],
    },
    barometre: 'Hôtels, chambres, ménages, dates d’achèvement : les valeurs de cette page proviennent du recensement et des fichiers de l’Insee. Elles décrivent un arrondissement où l’on arrive, où l’on séjourne et d’où l’on repart, sans rien dire du nombre d’immeubles infestés : ce total n’est publié nulle part. Pour les insectes, nous citons des universités et des fiches d’encyclopédie.',
    interventionNote: 'Sous ce déroulé, vous trouverez des images de cuisines traitées par notre équipe en région parisienne. Vous débutez sur le sujet ? La page [cafards et blattes, notre service](/services/cafards-blattes) explique l’ensemble de la méthode.',
    methodes: {
      titre: 'Quelle méthode anti-cafards pour une chambre, une réserve ou une cave de Paris 10e ?',
      intro: 'Une chambre se reloue, une réserve se remplit, une cave s’oublie. Voici comment nous adaptons l’outil au rythme de chaque lieu, plutôt que d’appliquer partout la même recette.',
      items: [
        { t: 'Chambre ou studio meublé : l’appât invisible', x: 'Une goutte dans la charnière du meuble bouilloire, une autre derrière le minibar : l’occupant suivant ne voit rien. Selon l’université de Californie, l’appât donne de meilleurs résultats que la pulvérisation contre la blatte germanique.' },
        { t: 'Réserve d’épicerie : le tri, puis le gel', x: 'Traiter autour de cartons infestés ne sert à rien. On évacue, on décolle les étagères du mur, on aspire. L’appât vient ensuite dans les montants métalliques et le capot du groupe froid.' },
        { t: 'Cuisine professionnelle : la vapeur sèche', x: 'La chaleur agit au contact, dans les joints gras et les roulettes des tables. Elle ne laisse aucun dépôt sur les surfaces de préparation. Nous l’associons au gel, car elle ne protège pas la zone une fois refroidie.' },
        { t: 'Cave et locaux communs : la pulvérisation ciblée', x: 'Pour des blattes orientales, l’insecticide professionnel suit le bas des murs, les fourreaux et les angles. Un titulaire du **Certibiocide** l’applique et condamne l’accès pendant le temps prescrit.' },
        { t: 'Toutes les entrées : le colmatage', x: 'Collerette autour d’un tuyau, joint de plinthe, grille d’aération remise en état : ces petits travaux ferment la route. Ils interviennent en dernier, lorsque les pièges ne prennent plus rien.' },
      ],
    },
    pourquoi: {
      titre: 'Ce qui distingue notre société de désinsectisation face aux cafards de Paris 10e',
      items: [
        { t: 'Une enquête, pas une simple pose', x: 'Le technicien vous interroge sur les entrées récentes : objets, voisins, travaux. Ces réponses orientent la lampe.' },
        { t: 'L’habitude des lieux qui tournent', x: 'Hôtels, meublés, commerces : la visite s’organise entre deux clients, deux services ou deux locations.' },
        { t: 'De la discrétion à l’accueil', x: 'Un échange par message pour fixer l’heure, un point avec le responsable, et aucune discussion sur les insectes dans le hall.' },
        { t: 'Un tarif lisible', x: 'Le devis de traitement distingue la première visite, les contrôles éventuels et les locaux annexes. Vous savez ce que vous acceptez.' },
        { t: 'Des techniciens Certibiocide', x: 'Les produits professionnels sont appliqués par des personnes formées à leur usage, qui vous indiquent le temps d’absence à respecter.' },
        { t: 'Un numéro pour les suites', x: 'Une question sur un piège, un doute sur un insecte trouvé dans un carton : envoyez l’image, nous répondons.' },
      ],
    },
    attente: {
      titre: 'Le technicien est en route pour le 10e : ce qui l’aide, ce qui le ralentit',
      faire: [
        'Noter les **objets entrés récemment** : colis, meuble, appareil, bagage.',
        'Garder un **insecte capturé** dans un bocal ou sous un ruban transparent.',
        'Dégager un **passage** devant l’évier, le four et le réfrigérateur.',
        'Transmettre l’**étage, le code** et la présence éventuelle d’un ascenseur.',
        'Avertir la **réception ou le gardien** si l’immeuble en a un.',
      ],
      eviter: [
        'Déplacer les **valises** d’une pièce à l’autre.',
        'Descendre les **cartons suspects** dans le local commun sans les emballer.',
        'Déclencher un **fumigène** entre deux locations.',
        'Relouer la **chambre concernée** pour ne pas perdre une nuit.',
        'Laver les **traces noires** avant de les avoir photographiées.',
      ],
      note: 'L’insecte a été aperçu dans la douche ou près d’une bonde ? Notre article sur [les cafards et les canalisations](/blog/cafards-salle-de-bain-canalisations) vous dira quoi regarder.',
    },
    tarifsIntro: 'Un studio près de la République, une réserve d’épicerie et un étage d’hôtel n’exigent pas le même temps. Notre devis détaille la surface, l’espèce, l’accès, le type de traitement et le moment du passage. Il est gratuit, et rien ne commence sans votre accord.',
    garantie: {
      titre: 'Garantie anti-cafards à Paris 10e : retour de l’ancienne colonie ou nouvelle arrivée ?',
      paras: [
        'Pendant **un an**, un cafard revu dans une pièce traitée déclenche une vérification. Le compte rendu de la première visite devient alors très utile : même meuble, même mur, même espèce ? Nous reprenons le traitement si l’ancienne colonie n’a pas entièrement disparu.',
        'Dans un quartier où les objets circulent, une seconde introduction reste possible. Un carton infesté rapporté six mois plus tard constitue un nouvel épisode, et nous vous l’expliquons franchement, preuves à l’appui. Pour un hôtel ou un commerce, le suivi périodique prévu au devis répond mieux à ces arrivées répétées.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants, épiceries et bureaux de Paris 10e : filtrer les cafards à l’entrée',
      intro: 'Le règlement (CE) 852/2004 demande aux exploitants du secteur alimentaire des procédures de lutte contre les nuisibles, y compris pour la salle du petit déjeuner d’un hôtel. Dans le 10e, la meilleure procédure commence au moment où la marchandise passe la porte.',
      items: [
        { t: 'Hôtellerie', x: 'Un piège par office, une fiche par chambre signalée, une règle pour les objets trouvés : la surveillance tient en une page affichée à la lingerie.' },
        { t: 'Restaurants des faubourgs', x: 'Contrôle des livraisons, relevé des pièges, attestation classée avec les autres pièces du [plan de lutte](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Épiceries et commerces de gros', x: 'Stock surélevé, rotation des lots, zone de déballage distincte. Nous plaçons les plaquettes là où les palettes stationnent le plus longtemps.' },
        { t: 'Bureaux', x: 'Fontaine à eau, micro-ondes, casiers : une visite tôt le matin permet de tout voir avant l’arrivée des salariés.' },
      ],
    },
    prevention: {
      titre: 'Voyageurs, livraisons, trouvailles : cinq filtres anti-cafards pour un logement du 10e',
      items: [
        { t: 'Le sas des colis', x: 'Ouvrez les cartons dans l’entrée et sortez-les le soir même au tri. La cuisine ne doit pas devenir une réserve d’emballages.' },
        { t: 'La valise sur sol clair', x: 'Au retour, prenez deux minutes pour vider les poches extérieures. Un insecte brun se repère mieux sur du carrelage que sur une moquette.' },
        { t: 'Le contrôle des appareils', x: 'Avant d’acheter un four ou une cafetière à un particulier, demandez à voir le dessous et l’arrière. Un refus est déjà une information.' },
        { t: 'Le siphon entretenu', x: 'Avant une longue absence, faites couler l’eau dans chaque évacuation, puis demandez à un proche de recommencer.' },
        { t: 'La plaquette témoin', x: 'Un piège daté, derrière le réfrigérateur, remplace bien des suppositions. Regardez-le le premier du mois.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 10e (75010) : quand la prochaine arrivée est déjà prévue',
      paras: [
        'Une chambre à rendre, un service dans quelques heures, un bébé attendu à la maison : certaines dates ne se déplacent pas. Expliquez-nous la vôtre. Une **urgence** bien décrite se traite mieux, parce que nous savons quel matériel emporter et quelle pièce isoler en premier.',
        'Le numéro est le **07 68 07 72 19**, le même sur WhatsApp, sept jours sur sept et sans surcoût en soirée. Un **exterminateur** quitte Saint-Maurice avec les pièges, le gel et la vapeur. D’ici là, laissez les insectes tranquilles : les poursuivre avec une bombe ne ferait que les répartir.',
      ],
    },
    mairieNote: 'La mairie du 10e n’envoie pas d’équipe dans un logement privé infesté de blattes. Écrivez au **bailleur** ou au **syndic**, et gardez une copie. Si l’insalubrité d’un immeuble est en cause et que personne ne répond, la mairie peut vous indiquer le service compétent de la Ville.',
  },
}

export default fiche
