// Cafards à Paris 2e (75002) : page refondue le 23/12/2026, écrite pour l’arrondissement.
// Faits : geo.api.gouv.fr et dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-2.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75102', 'Paris 2e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 2e Arrondissement (75102) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75102' }
const WIKI_P2 = wiki('2e arrondissement de Paris', 'superficie, quartiers, rues, emplois')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Studios et deux-pièces, verrières des passages, cuisines de la rue Montorgueil, bureaux près de la Bourse : le plus petit arrondissement de Paris fait vivre tout cela sur moins d’un kilomètre carré. Les cafards y changent d’adresse avec un carton ou un simple tuyau. Notre travail : retrouver le point de départ, dans une kitchenette comme dans une réserve.',
  societe: {
    titre: 'Société de désinsectisation à Paris 2e (75002) : petites cuisines, grands emménagements',
    paras: [
      'Avec **99 hectares**, le 2e est le plus petit arrondissement de la capitale. L’Insee y recense **19 847 habitants**, soit plus de **20 000 au km²**. Les logements sont à l’image du territoire : **7 350** des 11 842 résidences principales, c’est-à-dire **62,1 %**, se composent d’une ou deux pièces. Évier, plaque, réfrigérateur et chauffe-eau peuvent alors tenir dans un seul angle, avec leurs moteurs, leur vapeur et leurs miettes.',
      'Un angle de cuisine ainsi rempli offre à la **blatte germanique** le gîte et le couvert à quelques centimètres l’un de l’autre. On comprend qu’elle passe inaperçue : rien ne l’oblige à traverser la pièce. Le jour où elle se montre sur le mur, le dessous du meuble mérite une inspection sérieuse. Notre **société de désinsectisation** démonte ce qui peut l’être, éclaire le reste, et ne pose le produit qu’une fois l’abri localisé.',
      'Nous nous déplaçons depuis **Saint-Maurice**, aux portes de Paris, du lundi au dimanche, avec les mêmes prix en soirée. Pour les autres nuisibles du quartier, consultez [les punaises de lit à Paris 2e](/punaises-de-lit/paris-2), [les rats et souris à Paris 2e](/deratisation/paris-2) ou [les nids de guêpes à Paris 2e](/destruction-nid-guepes/paris-2).',
    ],
  },
  chiffres: [
    { valeur: '62,1 %', texte: 'des résidences principales du 2e ont une ou deux pièces (7 350 sur 11 842). Dans si peu d’espace, le traitement se prépare vite, mais chaque recoin compte.', source: INSEE },
    { valeur: '47,6 %', texte: 'des ménages occupent leur logement depuis moins de cinq ans (5 635 sur 11 842). À chaque changement d’occupant, l’électroménager laissé sur place doit être examiné.', source: INSEE },
    { valeur: '30 000', texte: 'descendants et plus en une année : c’est le potentiel d’une femelle de blatte germanique lorsque tout lui est favorable, d’après l’université de Californie.', source: UC_IPM },
    { valeur: '15 °C', texte: 'en dessous de cette température, les jeunes blattes germaniques ne parviennent plus à l’âge adulte (université Rutgers). Un studio chauffé reste bien au-dessus tout l’hiver.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Où chercher les cafards à Paris 2e : Montorgueil, passages, Sentier, Gaillon, Bonne-Nouvelle',
    intro: 'Quatre quartiers administratifs composent le 2e : **Gaillon**, **Vivienne**, **Mail** et **Bonne-Nouvelle**. On les traverse à pied en quelques rues, mais on y passe d’un hall de bureaux à un atelier sur cour, puis à une fromagerie. Voici les pièces que nous ouvrons en premier selon l’endroit.',
    zones: [
      {
        nom: 'La rue Montorgueil, côté cuisines',
        texte: 'Primeurs, fromagers, boulangeries et restaurants se succèdent sur cette rue piétonne, au pied d’immeubles anciens habités. Un four tiède, une vitrine réfrigérée, une réserve sans fenêtre : trois abris possibles pour la même espèce. Nous examinons les moteurs et les livraisons avec le commerçant, puis demandons si les cuisines du premier étage ont remarqué quelque chose. La réponse oriente la suite.',
        photo: photoVille('paris-2', 'rue-montorgueil.jpg', 'Les terrasses de la rue Montorgueil au pied d’immeubles anciens', 'La **rue Montorgueil** : chez un commerçant, l’arrière des fours et des vitrines froides se vérifie en premier.', 'Jean-Christophe Benoist', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_-_Rue_Montorgueil.JPG'),
      },
      {
        nom: 'Le passage des Panoramas et le quartier Vivienne',
        texte: 'Ouvert en **1799**, le **passage des Panoramas** range restaurants et boutiques l’un contre l’autre sous sa verrière. Si une cloison est percée ou si deux caves communiquent, la blatte n’a pas besoin de sortir sous les lampes pour changer de local. Nous proposons aux exploitants un traitement groupé, cellule par cellule, avec un plan unique des points de gel.',
        photo: photoVille('paris-2', 'passage-des-panoramas.jpg', 'Le passage des Panoramas, ses vitrines et ses tables de restaurant', 'Le **passage des Panoramas** : des locaux serrés, donc un contrôle mené de vitrine en vitrine.', 'Nicolas Vigier', 'CC0', 'https://commons.wikimedia.org/wiki/File:Passage_des_Panoramas_01.jpg'),
      },
      {
        nom: 'Le Sentier et la place du Caire',
        texte: 'Le **Sentier** a longtemps été le quartier du textile, avec ses ateliers et ses entrepôts. Votre logement ou votre bureau était-il un atelier ? La question vaut d’être posée : quand une cuisine a été ajoutée loin des évacuations d’origine, un tuyau peut courir derrière une cloison légère. Nous sondons alors cette cloison à la lampe, puis nous regardons si des cartons sont stockés dans la cour.',
        photo: photoVille('paris-2', 'place-du-caire.jpg', 'Le visage sculpté de la déesse Hathor sur la façade néo-égyptienne de la place du Caire', 'La **place du Caire**, au cœur du Sentier : quand un local a changé d’usage, nous vérifions le trajet de ses tuyaux.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Place_du_Caire_detail.jpg'),
      },
      {
        nom: 'Gaillon, le passage Choiseul et les bureaux',
        texte: 'Vers l’avenue de l’Opéra et la rue du Quatre-Septembre, l’arrondissement travaille. Dans un bureau, la tisanerie de l’étage, le distributeur de boissons et une corbeille vidée le lundi peuvent nourrir quelques blattes pendant un week-end. Pour une boutique du **passage Choiseul**, nous demandons où se trouvent le point d’eau et la réserve, et c’est par là que commence la visite, avant la vitrine.',
        photo: photoVille('paris-2', 'passage-choiseul.jpg', 'La longue verrière et les vitrines alignées du passage Choiseul, presque vide', 'Le **passage Choiseul** : dans une boutique, le point d’eau et la réserve se vérifient avant la vitrine.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Passage_Choiseul,_Paris_18_February_2017.jpg'),
      },
      {
        nom: 'Bonne-Nouvelle, de la rue de la Lune à la rue Saint-Denis',
        texte: 'Autour de l’église **Notre-Dame-de-Bonne-Nouvelle**, la rue de la Lune et la rue Saint-Denis mènent à des adresses que l’on visite étage par étage. Nous regardons si les pièces d’eau se superposent d’un logement à l’autre. Si ce n’est pas le cas, une conduite peut faire un détour sous un plancher et servir de cachette. Quand un studio est touché, celui du palier et celui du dessous méritent donc un contrôle.',
        photo: photoVille('paris-2', 'rue-de-la-lune.jpg', 'La rue de la Lune pavée, ses bornes, ses lampadaires, une grille de jardinet et des façades étroites fleuries', 'La **rue de la Lune** : étage par étage, nous vérifions si les pièces d’eau sont placées l’une au-dessus de l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Lune_-_Paris_II_(FR75)_-_2024-12-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafards de Paris 2e : apprendre à les distinguer dans une kitchenette ou une cave',
    intro: 'Dans une petite cuisine, on n’aperçoit qu’une ombre qui file. Trois détails aident pourtant : la taille, la couleur et la pièce. Comparez-les à ces quatre photos ; si le doute persiste, votre téléphone suffit pour nous transmettre une image.',
    items: [
      {
        nom: 'L’adulte brun clair : blatte germanique',
        texte: 'Il mesure entre **13 et 16 mm** et porte derrière la tête deux barres sombres, comme deux coups de crayon. C’est un habitant strict des bâtiments. Dans un studio du 2e, commencez par le joint du réfrigérateur, le minuteur du four et l’espace entre la plaque et le plan de travail, trois endroits tièdes que l’éponge n’atteint pas.',
        photo: { ...PH_GERMANIQUE, legende: 'Une **blatte germanique** : les deux barres sombres se voient à l’œil nu quand elle s’immobilise.' },
      },
      {
        nom: 'Le grand modèle foncé : blatte orientale',
        texte: 'Avec ses **18 à 29 mm** et sa robe luisante, presque noire, elle impressionne. Elle marche plus qu’elle ne court et reste incapable de voler. On l’associe aux caves, aux égouts et aux conduites. En croiser une dans une boutique de passage conduit à soulever la trappe de cave avant de vider les étagères.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : dans le 2e, leur présence fait ouvrir la cave plutôt que les placards.' },
      },
      {
        nom: 'La capsule brune : oothèque',
        texte: 'On dirait un grain de café aplati et strié. Chez l’espèce germanique, il a **environ 6 mm** et abrite une trentaine de futurs insectes. La femelle le garde accroché à elle pendant à peu près un mois, ce qui explique qu’un produit mal choisi manque sa cible. Vide, il signale une naissance passée ([œufs et oothèques](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** encore portée par la femelle : une trentaine d’œufs à l’abri des regards.' },
      },
      {
        nom: 'Le point noir qui court : jeune blatte',
        texte: '**Trois millimètres** à la sortie de l’œuf, une couleur sombre et aucune aile. Dans une cuisine de poche, on l’écrase en pensant à un moucheron. Posez un morceau de ruban adhésif sur l’insecte et photographiez-le : ce petit échantillon dit s’il s’agit d’une blatte ou d’un tout autre visiteur.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : quelques millimètres, sans ailes, faciles à confondre avec un autre insecte.' },
      },
    ],
  },
  local: {
    titre: 'Vivre et travailler dans le 2e : pourquoi une colonie de cafards y change si facilement d’adresse',
    paras: [
      'Dans le 2e, les occupants se renouvellent vite : **2 318 ménages** sont arrivés depuis moins de deux ans et 3 317 autres depuis deux à quatre ans (Insee). Une plaque, un réfrigérateur sous plan ou un micro-ondes reste, l’occupant change. Demandez à tirer ces appareils du mur pendant l’état des lieux : c’est le bon moment pour que les deux parties constatent ensemble ce qui se trouve derrière ([d’où viennent les cafards en appartement](/blog/cafards-appartement-causes-solutions)).',
      'La journée, l’arrondissement se remplit. Wikipédia y relève **61 789 emplois** en 2023, plus de trois fois sa population. Ces salariés déjeunent dans une tisanerie, réchauffent un plat, oublient un fruit dans un tiroir. Un plateau de bureau n’a pas de vraie cuisine, donc personne ne se sent chargé de regarder sous l’évier. Désigner une personne qui vérifie une fois par mois coûte moins qu’une colonie découverte dans la machine à café.',
      'Sous les verrières des **passages**, la proximité fait le reste. Le passage des Panoramas date de 1799, la galerie Vivienne de 1823 : il est utile de savoir quels métiers s’y sont succédé dans votre local et si ses réseaux ont été modifiés. Lorsqu’un restaurant prend la place d’une boutique, l’eau et la chaleur arrivent dans un local qui n’en avait guère. C’est le bon moment pour boucher les traversées de cloisons, avant l’ouverture.',
      'Enfin, les murs sont vieux et le froid n’aide pas. L’Insee compte **7 970 résidences principales** achevées avant 1919, soit 67,3 % du total daté. Un plancher creux peut conduire les insectes d’un palier à l’autre, et une pièce chauffée permet leur développement en décembre comme en juin. Attendre la fin de l’hiver revient à offrir plusieurs semaines de croissance à la colonie ([comprendre son cycle de vie](/blog/cycle-de-vie-cafard)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 2e (75002) : quatre temps pour vider une colonie',
    etapes: [
      { t: 'Le tri par message', x: 'Envoyez l’insecte en photo, puis la cuisine vue de face. Nous répondons par une identification, une première idée de la gravité et un devis gratuit. Un T1 ou un T2 se traite **dès 120 € TTC** ([voir les prix](/tarifs/cafards)). Dites aussi si l’immeuble n’a pas d’ascenseur ou si la rue est piétonne : nous prévoyons le matériel.' },
      { t: 'L’inspection au plus serré', x: 'Dans une cuisine de quelques pas, tout se touche. Le technicien tire les appareils, dévisse une plinthe, éclaire le dos du meuble et l’arrivée d’eau. Il interroge ensuite les murs : palier, commerce, cour. Un studio propre avec des traces d’un seul côté suggère une arrivée depuis un local voisin plutôt qu’un foyer sur place.' },
      { t: 'La pose du produit', x: 'Des gouttes de **gel appât** sont déposées dans les charnières, les moteurs et les angles. La **vapeur sèche** passe dans les joints. Si les blattes sortent de toutes parts, un applicateur **Certibiocide** emploie un insecticide professionnel dans les seules fentes concernées, et vous précise quand réintégrer la pièce.' },
      { t: 'La vérification', x: 'Des pièges collants restent en place et comptent pour vous. Selon les passages prévus au devis, nous revenons lire ces pièges, remettre de l’appât et clore le dossier. Vous conservez l’attestation, le relevé des ouvertures et une **garantie de douze mois**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 2e (75002) : cinq scènes types, du studio au passage couvert',
    cas: [
      { t: 'Scène type : le studio meublé du Sentier', x: 'Imaginons une locataire arrivée la veille, un réfrigérateur sous plan et des points noirs dans le joint. Les photos partent au bailleur avec l’état des lieux. Le traitement se concentre sur l’appareil et la gaine voisine ; la literie et les vêtements ne sont pas concernés, contrairement à ce que l’on craint avec les punaises.' },
      { t: 'Scène type : la crémerie d’une rue piétonne', x: 'La vitrine froide dégage de la chaleur par l’arrière, et c’est là que les blattes se tiennent. Nous passons après la fermeture, une fois les produits transférés dans une autre armoire froide et la vitrine débranchée. Le commerçant garde un relevé des points d’appât et des dates.' },
      { t: 'Scène type : trois cellules voisines dans un passage', x: 'Une cuisine, un café et une boutique d’objets partagent une cave. Le premier traite seul et déplace le problème. Mieux vaut un rendez-vous commun, une clé par local et une même soirée. Chacun reçoit ses consignes, et le gestionnaire du passage la liste des ouvertures entre les caves.' },
      { t: 'Scène type : la tisanerie d’un étage de bureaux', x: 'Un cafard sort du lave-vaisselle un lundi matin. Nous traitons la tisanerie, vérifions celles des étages supérieurs sur la même colonne, et laissons une note courte à afficher : vaisselle rincée, corbeille vidée le vendredi, aucun aérosol. L’activité continue pendant que le gel agit.' },
      { t: 'Scène type : la colocation près de Réaumur-Sébastopol', x: 'Deux chambres, une cuisine partagée, des provisions dans chaque pièce. Nous demandons que toute la nourriture revienne dans des boîtes à un seul endroit. Le traitement vise la cuisine, puis les multiprises et étagères proches des lits si les pièges y ont capturé quelque chose.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Paris 2e : location, bureau ou boutique, qui prend le traitement en charge ?',
    paras: [
      'Avec **7 027 ménages locataires** sur 11 842 (59,3 %, Insee), la question concerne plus d’un foyer sur deux. Le texte de référence est l’article 6 de la loi du 6 juillet 1989 : le propriétaire doit un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites**. Des cafards présents à la remise des clés relèvent donc en principe de lui. Envoyez-lui sans attendre un courrier ou un courriel daté, accompagné des images.',
      'Plus tard dans le bail, les circonstances comptent : foyer limité à un logement mal entretenu, arrivée par la colonne, commerce voisin. Aucun technicien ne peut décréter seul qui est responsable. Si la discussion se bloque, prenez conseil auprès de l’**ADIL**, puis d’un **conciliateur de justice** si nécessaire ; tous deux aident à y voir clair, sans rendre de jugement. Continuez de payer votre loyer pendant ce temps.',
      'Pour les caves, les cours et les gaines, la copropriété agit par son **syndic**, et la désinsectisation des parties communes entre dans les **charges récupérables** (service-public.fr). Dans un immeuble de bureaux ou un passage, reportez-vous au bail commercial et au règlement de copropriété. Notre attestation décrit les locaux visités : elle évite de discuter de mémoire ([le guide location et copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Traiter un studio infesté de cafards à Paris 2e, combien cela coûte-t-il ?', a: 'Le tarif débute à **120 € TTC**, valable pour un T1 comme pour un T2. Le devis gratuit tient compte de l’ampleur, de l’accès et des passages nécessaires. Un local professionnel ou une colonne entière se chiffre à part ([tous les prix](/tarifs/cafards)).' },
    { q: 'Mon studio du 2e n’a qu’une plaque et un évier : pourquoi des cafards s’y plaisent-ils ?', a: 'Parce que tout ce qu’ils cherchent est réuni au même endroit : tiédeur du moteur, goutte d’eau, miettes, obscurité. La taille de la cuisine ne les gêne pas. Dégagez l’arrière du petit réfrigérateur : le foyer s’y trouve dans bien des cas, ou juste derrière le mur.' },
    { q: 'Je viens d’emménager dans le Sentier et j’ai vu un cafard le premier soir : que faire ?', a: 'Photographiez-le, vérifiez les appareils fournis et écrivez au propriétaire dès le lendemain. Si vos cartons sont encore fermés, ouvrez-les loin de la cuisine. Cela permet de distinguer un insecte déjà installé d’un passager arrivé avec le déménagement.' },
    { q: 'Mon restaurant est dans un passage couvert : dois-je convaincre mes voisins de traiter ?', a: 'Cela vaut la peine d’essayer, surtout si les caves communiquent. Nous pouvons commencer par votre local et relever les ouvertures vers les autres. Ce relevé donne au gestionnaire du passage une base concrète pour proposer une date commune.' },
    { q: 'Intervenez-vous dans les commerces de la rue Montorgueil ?', a: 'Oui, dans les restaurants, les boulangeries et les autres commerces alimentaires. Nous fixons le passage hors des heures de vente, en tenant compte des livraisons sur la rue piétonne. Le suivi peut ensuite devenir régulier, avec un relevé à chaque visite.' },
    { q: 'Des cafards dans nos bureaux près de la Bourse : faut-il fermer l’étage ?', a: 'Pas pour un traitement au gel, qui se limite à la tisanerie et aux appareils. Nous intervenons avant l’arrivée des équipes ou après leur départ. Une pulvérisation, si elle s’avère utile, se programme de préférence le vendredi soir, avec aération avant le retour.' },
    { q: 'Les bouches du métro Sentier ou Grands Boulevards expliquent-elles les cafards de mon immeuble ?', a: 'Rien ne permet de le dire à partir de la distance à une station. La blatte germanique arrive avec un objet ou depuis un autre local du bâtiment. Pour une blatte orientale, nous contrôlons votre cave et vos évacuations avant d’accuser un ouvrage extérieur.' },
    { q: 'J’habite sous les toits rue Saint-Denis : un cafard peut-il monter jusqu’au dernier étage ?', a: 'Oui, en suivant une conduite, une gaine ou le vide d’un plancher. Il peut aussi être monté dans vos courses. Au dernier étage, vérifiez le chauffe-eau et le ballon d’eau chaude : ils gardent une tiédeur constante, même quand la chambre est fraîche.' },
    { q: 'Mon ancien atelier transformé en logement a une cloison creuse : est-ce un problème ?', a: 'C’en est un si un tuyau la traverse sans être rebouché. L’espace derrière la plaque reste sombre et communique avec la cuisine. Nous y plaçons l’appât par l’ouverture existante et vous indiquons où poser un joint une fois l’activité terminée.' },
    { q: 'Peut-on traiter sans vider toute la cuisine ?', a: 'Oui. Le meuble sous l’évier, les tiroirs proches du four et le tour du réfrigérateur suffisent en général. Dans un studio, posez le contenu sur le lit, protégé par un drap, puis remettez-le en place après la visite. La vaisselle rangée loin du foyer peut rester où elle est.' },
    { q: 'Le gel anti-cafard acheté en magasin n’a rien donné : pourquoi le vôtre marcherait-il ?', a: 'L’emplacement compte plus que la quantité. Un gros trait de gel au milieu d’un mur sèche sans être touché, une petite goutte près de l’abri est trouvée. La présence de miettes ou d’un aérosol change aussi l’attrait de l’appât ([pourquoi un gel échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Au bout de combien de jours la situation s’améliore-t-elle ?', a: 'Prévoyez au minimum une semaine pour une baisse nette, selon l’université de Californie, et davantage si la colonie est grande. Les jeunes nés après la visite doivent à leur tour manger l’appât. Les pièges permettent de suivre la tendance sans se fier à une impression.' },
    { q: 'Dormir dans la même pièce que le traitement pose-t-il problème ?', a: 'Avec le gel, vous pouvez dormir chez vous : il est placé dans des endroits que l’on ne touche pas, et nous vous les montrons. Pour une pulvérisation, il faut attendre le délai du produit et aérer. Signalez un lit collé à la kitchenette, une grossesse, un bébé ou un animal avant la visite.' },
    { q: 'Mon chat lèche tout : pouvez-vous quand même poser du gel ?', a: 'Oui, en choisissant des emplacements qu’il ne peut pas atteindre : derrière une plinthe, dans un moteur capoté ou un poste fermé. Rangez aussi ses croquettes pendant la nuit, car elles font concurrence à l’appât. Le technicien vous laisse la liste des points posés.' },
    { q: 'Faut-il jeter mon réfrigérateur s’il est plein de cafards ?', a: 'Pas forcément. Nous examinons d’abord le compartiment moteur, le bac d’évaporation et les joints. Un appareil en état se traite sur place. S’il part à la benne, signalez-le et emballez-le bien : abandonné dans la cour, il servirait de navette vers un autre logement.' },
    { q: 'Les cafards piquent-ils ou transmettent-ils des allergies ?', a: 'Leur problème n’est pas la piqûre, à la différence des punaises de lit. Ils souillent les surfaces où ils passent et laissent des **allergènes** qui peuvent aggraver l’asthme. Dans une pièce unique où l’on cuisine et dort, un nettoyage soigné après la baisse de l’activité a toute son importance.' },
    { q: 'Quel est le délai en urgence dans le 2e un samedi ou un soir ?', a: 'Nous sommes joignables tous les jours, soirée comprise, sans supplément. Pour une **urgence**, le créneau dépend de la tournée et vous est confirmé au téléphone. Une photo envoyée avant l’appel évite des questions et permet de charger le bon matériel.' },
    { q: 'Est-ce bien un cafard ou un autre insecte de cuisine ?', a: 'Un coléoptère a une carapace dure qui s’ouvre en deux, un grillon saute, une blatte est plate et porte de longues antennes fines. Dans un placard à farine, d’autres insectes sont possibles. Notre article sur [les sosies du cafard](/blog/insectes-qui-ressemblent-aux-cafards) aide à trancher, et votre photo confirme.' },
    { q: 'Autour du 2e, quels arrondissements desservez-vous pour les cafards ?', a: 'Les quatre qui l’entourent : [Paris 1er](/cafards/paris-1) au sud, [Paris 3e](/cafards/paris-3) à l’est, [Paris 9e](/cafards/paris-9) et [Paris 10e](/cafards/paris-10) au nord, au-delà des Grands Boulevards. Toutes nos zones de la capitale figurent sur la page [cafards à Paris](/cafards/paris).' },
    { q: 'Puis-je obtenir un devis sans rendez-vous sur place ?', a: 'Oui, pour un logement, des photos et quelques réponses suffisent en général. Écrivez-nous sur WhatsApp ou composez le **07 68 07 72 19**. Pour un passage couvert, un immeuble de bureaux ou une grande cuisine, une visite préalable peut être nécessaire, et nous vous le disons d’emblée.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P2,
    wiki('Passage des Panoramas', 'ouverture en 1799'),
    wiki('Galerie Vivienne', 'création en 1823'),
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
      titre: 'Cafards à Paris 2e (75002) : le traitement résumé en sept lignes',
      points: [
        '**Studio ou deux-pièces** : traitement dès 120 € TTC, devis gratuit sur photo ([grille des prix](/tarifs/cafards)).',
        '**Emménagement récent** : tirer l’électroménager fourni avant de déballer la vaisselle.',
        '**Passage couvert** : traiter les locaux voisins le même soir quand les caves communiquent.',
        '**Bureaux** : la tisanerie d’abord, sans interrompre le travail de l’étage.',
        '**Gel appât** dans les abris, **vapeur sèche** sur les joints, pulvérisation si l’ampleur l’exige.',
        '**Comptage** : des pièges collants mesurent la baisse, semaine après semaine.',
        '**Garantie de douze mois** et attestation pour le bailleur, le syndic ou l’employeur.',
      ],
    },
    barometre: 'Taille des logements, dates d’emménagement, époque de construction : ces données viennent du recensement de l’Insee et parlent de l’habitat, pas du nombre d’immeubles infestés, que personne ne publie pour le 2e. Côté insectes, nous citons des universités et une encyclopédie. Notre page [traitement des cafards et blattes](/services/cafards-blattes) rassemble le reste.',
    interventionNote: 'Plus bas, des photos de cuisines montrent nos passages en Île-de-France. Si c’est dans la salle d’eau que vous voyez des insectes, lisez d’abord notre article sur les [cafards de salle de bains et de canalisation](/blog/cafards-salle-de-bain-canalisations).',
    methodes: {
      titre: 'Gel ou pulvérisation contre les cafards à Paris 2e ? Tout dépend du lieu',
      intro: 'La place manque dans une kitchenette, le temps manque dans un restaurant, l’accès manque dans une cave de passage. Le choix du traitement répond à ces contraintes autant qu’à l’insecte.',
      items: [
        { t: 'Dans un studio : le gel en premier', x: 'Il ne demande ni de vider l’appartement ni de dormir ailleurs. Posé au contact des abris, il se transmet dans la colonie. L’université de Californie le classe devant les pulvérisations pour l’efficacité contre la blatte germanique, à condition de patienter.' },
        { t: 'Dans une cuisine de restaurant : gel et vapeur', x: 'La **vapeur sèche** nettoie les joints et touche les capsules là où l’on ne veut déposer aucun produit. Le gel prend le relais dans les moteurs et les pieds de meubles. Les deux se combinent en une seule visite de fin de service.' },
        { t: 'Dans une cave commune : la pulvérisation localisée', x: 'Face à des blattes orientales dispersées dans un sous-sol, l’insecticide professionnel est appliqué au bas des murs et autour des conduites par un titulaire du **Certibiocide**. L’accès est fermé durant le délai indiqué, avec un affichage pour les occupants.' },
        { t: 'Dans une cloison légère : le rebouchage', x: 'Nous fermons les petits passages atteignables, une fois l’appât posé et l’activité retombée. Pour une cloison d’atelier ouverte sur toute sa hauteur, nous signalons les travaux à confier au propriétaire.' },
        { t: 'Partout : pas de bombe', x: 'Dans vingt mètres carrés, un aérosol atteint surtout l’air que vous respirez et chasse les insectes vers le palier. Il souille aussi les emplacements du futur gel. Gardez-le fermé et parlez-en au technicien si vous en avez déjà utilisé un.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation pour vos cafards de Paris 2e : six engagements concrets',
      items: [
        { t: 'Un avis avant une facture', x: 'Si votre photo montre un autre insecte, nous le disons et vous évitez un traitement inutile.' },
        { t: 'Une visite adaptée aux petites surfaces', x: 'Matériel compact, meubles remis en place, sol protégé : on doit pouvoir dormir dans la pièce après une pose de gel.' },
        { t: 'Des horaires de commerçant', x: 'Tôt le matin, après la fermeture ou le dimanche, pour les cuisines et les boutiques de passage.' },
        { t: 'Une coordination entre voisins', x: 'Une date, plusieurs portes, un document par occupant : la méthode qui convient aux immeubles et passages partagés.' },
        { t: 'Des applicateurs certifiés', x: 'Le **Certibiocide** encadre l’usage des insecticides professionnels. Nos techniciens expliquent chaque produit et chaque délai.' },
        { t: 'Un suivi chiffré', x: 'Les captures sont comptées, pas estimées à vue d’œil. Si la baisse n’est pas là, le plan change.' },
      ],
    },
    attente: {
      titre: 'Cafards dans un petit logement de Paris 2e : quoi faire d’ici notre passage',
      faire: [
        'Regrouper **toute la nourriture** dans deux ou trois boîtes, y compris le pain.',
        'Sécher l’**évier et la plaque** avant d’éteindre la lumière.',
        'Écarter le **petit réfrigérateur** de quelques centimètres, si c’est possible sans forcer.',
        'Coller un **piège** sous l’évier et un autre près du four.',
        'Transmettre l’**état des lieux** et vos photos au bailleur si l’arrivée est récente.',
      ],
      eviter: [
        'Déposer le **micro-ondes** sur le palier en attendant.',
        'Vaporiser un **aérosol** au-dessus du lit ou de la kitchenette.',
        'Remplir la pièce de **cartons vides** gardés pour plus tard.',
        'Étaler vous-même un **deuxième gel** la veille de la visite.',
        'Laisser la **gamelle du chat** pleine jusqu’au matin.',
      ],
      note: 'Des insectes jusque dans le lit ou les étagères ? Voyez ce que signifie [un cafard dans la chambre](/blog/cafard-dans-la-chambre).',
    },
    tarifsIntro: 'Dans le 2e, la surface à traiter peut être petite et l’accès long : rue piétonne, escalier étroit, cave de passage. Nous intégrons ces éléments au devis gratuit, avec l’espèce identifiée et le nombre de locaux concernés, pour que rien ne se discute sur le palier.',
    garantie: {
      titre: 'Garantie cafards à Paris 2e : ce qui se passe si l’un d’eux réapparaît',
      paras: [
        'Envoyez la photo, la date et l’emplacement. Durant **douze mois**, une réapparition dans les pièces traitées nous ramène sur place pour vérifier et reprendre le traitement. Dans un studio, il suffit de quelques minutes pour savoir si l’insecte sort du même endroit qu’à la première visite.',
        'Si le point d’arrivée est nouveau, nous cherchons ce qui a bougé : appareil d’occasion, travaux chez le voisin, changement d’exploitant au rez-de-chaussée. La garantie ne remplace pas le traitement d’un local tiers, mais notre écrit aide à le demander. Un point de gel arrosé d’aérosol ou lavé doit, lui, être refait.',
      ],
    },
    pros: {
      titre: 'Commerces, passages et bureaux de Paris 2e : tenir les cafards à distance toute l’année',
      intro: 'L’Insee compte aussi **51 hôtels et 2 373 chambres** dans l’arrondissement. Tous ceux qui servent des denrées relèvent du règlement (CE) 852/2004, qui demande des procédures contre les nuisibles. Les bureaux n’y sont pas soumis de la même façon, mais une tisanerie infestée finit par déranger tout un étage.',
      items: [
        { t: 'Métiers de bouche', x: 'Fours, vitrines froides, réserves : un passage planifié, un relevé daté et des consignes de livraison. Le dossier est prêt pour le [plan de lutte du restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Galeries et passages couverts', x: 'Plan commun des caves et des cellules, créneau unique, compte rendu séparé pour chaque enseigne.' },
        { t: 'Hôtels', x: 'Chambres voisines, office et salle du petit déjeuner vus ensemble, avec des consignes simples pour le personnel.' },
        { t: 'Immeubles de bureaux', x: 'Une tisanerie par étage, une colonne d’eau, un référent : la surveillance se règle par pièges et passages espacés.' },
      ],
    },
    prevention: {
      titre: 'Paris 2e sans cafards : cinq habitudes pour une petite cuisine',
      items: [
        { t: 'Une étagère fermée pour les aliments', x: 'Dans un studio, dispersez moins : un seul endroit, des couvercles, et rien sur le réfrigérateur.' },
        { t: 'Une poubelle de petite taille', x: 'Elle se remplit vite, donc elle descend vite. C’est un avantage quand on dort à côté.' },
        { t: 'Un tuyau bien habillé', x: 'Rosace, joint ou mastic : le vide autour de l’évacuation doit disparaître, y compris sous l’évier où personne ne regarde.' },
        { t: 'Un œil sur l’occasion', x: 'Micro-ondes, grille-pain et robots s’ouvrent et se secouent au-dessus d’un sac avant d’entrer chez vous.' },
        { t: 'Un mot aux voisins', x: 'Entre deux occupants qui se succèdent, l’information se perd. Un message au palier permet de savoir si un traitement a déjà eu lieu.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 2e (75002) : cuisine à rouvrir, studio devenu invivable',
      paras: [
        'Quand on vit dans une seule pièce, on ne peut pas fermer la porte de la cuisine et attendre. Quand on tient un commerce de passage, chaque client voit tout. Nous donnons la priorité à ces **urgences**, tous les jours, et commençons le tri dès votre message.',
        'Appelez le **07 68 07 72 19** ou envoyez deux photos sur WhatsApp. Nous vous proposons un horaire et un devis, puis un **exterminateur** part de Saint-Maurice avec un matériel qui passe dans un escalier étroit. En attendant, laissez les aérosols dans leur placard.',
      ],
    },
    mairieNote: 'Les habitants du 2e s’adressent depuis 2020 à la mairie de **Paris Centre**. Elle ne traite pas les cafards d’un appartement privé : prévenez d’abord votre **propriétaire**, le **syndic** ou le gestionnaire du passage. Si l’état d’un immeuble menace l’hygiène et que vos écrits restent sans effet, demandez-lui quel service municipal saisir.',
  },
}

export default fiche
