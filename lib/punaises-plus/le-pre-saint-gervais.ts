import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93061',
  signes: {
    titre: 'Punaises de lit au Pré-Saint-Gervais : lire les traces dans un petit logement',
    intro: 'Dans un deux-pièces gervaisien, le lit touche l’armoire, qui touche le radiateur, qui touche la fenêtre. L’avantage, c’est que l’inspection va vite. Munissez-vous d’une lampe et gardez ces repères en tête.',
    items: [
      'Un ovale plat, couleur de caramel brûlé, qui file dès que la lumière tombe sur lui. Dans la **cité-jardin** de brique, passez la lampe entre le mur et le cadre du lit.',
      'Elles ressemblent à l’adulte en plus pâle et vont de 1,5 à 4,5 mm. Sur une mezzanine, visitez les trous de boulons et la jonction du sommier avec l’échelle.',
      'Pondus un à un ou par paquets, ils tiennent même quand on renverse le meuble. L’agrafage du tissu, sous le sommier, est leur emplacement préféré dans un lit tapissier.',
      'Imaginez une pointe de feutre posée une seconde sur la toile. Dans un lit coffre, ces marques longent la charnière et le bord intérieur du caisson.',
      'Rouges, bombées, parfois en file, elles apparaissent au réveil ou quelques jours plus tard. Notez la date et le lit occupé ce soir-là : ce détail aide plus que la forme du bouton.',
      'Dans une pièce unique, un foyer ne reste pas longtemps discret : taches, œufs et insectes se rejoignent derrière le dossier du canapé. Refermez, photographiez, ne poussez rien dans l’entrée.',
    ],
  },
  chiffres: {
    titre: 'Le Pré-Saint-Gervais, ville d’appartements : neuf données utiles contre les punaises de lit',
    intro: 'Soixante-dix hectares, 9 006 logements : on se croise dans l’escalier, on entend le voisin éternuer. Le recensement de l’Insee précise la taille de ces appartements, leur âge et la durée pendant laquelle on y reste.',
    lignes: [
      { i: 'Appartements', v: '8 278, soit 91,9 %', x: 'Un logement gervaisien sans voisin direct est une exception. Le signalement au gestionnaire part en même temps que la demande de devis.' },
      { i: 'Deux-pièces', v: '2 678, soit 32,9 % des résidences principales', x: 'Le format le plus courant de la ville. Quand la chambre est prise, le salon l’est peut-être déjà : on regarde les deux d’emblée.' },
      { i: 'Trois-pièces', v: '2 461, soit 30,2 %', x: 'Une chambre pour les parents, une pour les enfants, et trois mètres de couloir entre les deux.' },
      { i: 'Logements achevés de 1971 à 1990', v: '3 013, soit 37,5 %', x: 'La période des tours et des grandes résidences. Les coffres de tuyauterie y traversent tous les niveaux.' },
      { i: 'Logements achevés de 1919 à 1945', v: '1 549, soit 19,3 %', x: 'Immeubles de faubourg et brique d’avant-guerre. Le plancher de bois se traite à la chaleur, lentement.' },
      { i: 'Propriétaires', v: '2 676, contre 2 104 en 2017', x: 'Davantage d’occupants décident eux-mêmes, et davantage d’acheteurs visitent des appartements où ils n’ont jamais dormi.' },
      { i: 'Locataires HLM : ancienneté moyenne', v: '17,2 ans', x: 'Une génération d’enfants a grandi dans la même chambre. Les meubles aussi ont de l’âge, et des recoins.' },
      { i: 'Ménages d’une seule personne', v: '3 681, soit 45,6 %', x: 'Aucun autre dormeur pour donner l’alerte. Prenez l’habitude d’examiner le matelas quand vous changez les draps.' },
      { i: 'Logements vacants', v: '727, contre 537 en 2017', x: 'Un appartement fermé au milieu d’un étage doit être ouvert lui aussi le jour du contrôle.' },
    ],
    note: 'Valeurs extraites du recensement 2023 de l’Insee, sauf mention d’une autre année dans la ligne. Elles parlent de surfaces, de murs et de durées d’occupation, jamais d’insectes. Pour ces derniers, consultez les études citées dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Du logement-atelier à la tour : votre traitement des punaises de lit au Pré-Saint-Gervais',
    intro: 'Six façons d’habiter la même petite commune. La surface compte moins que la façon dont le lit est posé, attaché ou partagé.',
    lignes: [
      { l: 'Deux-pièces sous les toits, rue du centre', risque: 'Lit coffre, tuyaux de chauffage, parquet disjoint', methode: '**Vapeur sèche** au sol, froid dans le coffre', preparer: 'Vider le coffre dans des sacs, un par type de linge' },
      { l: 'Appartement de la cité-jardin Henri-Sellier', risque: 'Chambre d’enfants, plinthes, cloison du voisin', methode: 'Protocole **mixte** si l’installation est ancienne', preparer: 'Demander au bailleur qui habite de chaque côté' },
      { l: 'Étage élevé d’une tour des années 1980', risque: 'Coffre technique, placard du couloir, canapé', methode: '**Cryogénie** sur les couchages, visite des étages proches', preparer: 'Réserver l’accès avec le gardien, ascenseur compris' },
      { l: 'Ancien atelier avec mezzanine', risque: 'Garde-corps, échelle, câbles, coussins au sol', methode: 'Froid en hauteur, chaleur dans les assemblages', preparer: 'Dégager le dessous de la mezzanine sur un mètre' },
      { l: 'Maison de la Villa du Pré', risque: 'Boiseries, bibliothèque, chambre d’amis', methode: 'Vapeur sur le bois, contrôle de tous les lits', preparer: 'Ouvrir les volets : la lumière du jour aide à lire les traces' },
      { l: 'Petit hôtel ou meublé loué à la nuit', risque: 'Panneau de tête, valet, descente de lit', methode: 'Neige carbonique, sans odeur pour le client suivant', preparer: 'Geler le planning de la chambre jusqu’au second passage' },
    ],
    fin: 'Vous hésitez entre deux lignes ? Une vidéo de vingt secondes, prise en tournant lentement autour du lit, nous donne plus d’indications qu’un plan coté. Les règles propres aux couchages transformables figurent dans notre dossier [punaises dans le canapé](/blog/punaises-de-lit-canape).',
  },
  guide: {
    titre: 'Punaises de lit au Pré-Saint-Gervais : vivre serrés sans se transmettre l’insecte',
    intro: 'Ici, on partage un mur, une machine, un couloir, parfois un lit pendant la semaine et un autre le week-end. Sept scènes gervaisiennes et ce qu’elles changent.',
    blocs: [
      {
        t: 'La laverie du coin : trente minutes de machine et un sac à ne pas rapporter',
        paras: [
          'Quand la cuisine mesure quatre mètres carrés, le lave-linge n’y entre pas toujours. On descend donc avec un cabas et l’on attend sur une chaise en plastique. En période de punaises, ce trajet devient une étape du traitement, à condition de le préparer. **Le linge suspect quitte la chambre dans un sac noué**, traverse l’appartement sans s’arrêter et ne se pose sur aucun banc.',
          'Sur place, videz le sac directement dans le tambour. Le cycle à 60 °C fait le travail ; un drap qui supporte cette chaleur n’a besoin de rien d’autre. Jetez le sac de l’aller ou lavez-le avec le reste s’il est en tissu. Pour le retour, prévoyez-en un second, propre, resté plié dans votre poche. C’est ce détail que l’on oublie : remettre un linge sain dans l’emballage du départ annule l’effort.',
          'Les pièces fragiles, laine ou soie, attendent dans un sac à part. Un congélateur réglé à −20 °C les prend en charge, pendant 72 heures au moins. N’allez pas laver toute la garde-robe pour autant. Commencez par ce qui touche le lit et par ce qui traîne au sol, puis attendez notre avis. Une personne seule peut boucler cela en deux voyages ; une famille gagnera du temps en numérotant ses sacs. Tout le tri est expliqué dans [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Dormir chez l’un, dormir chez l’autre : le couple à deux trousseaux de clés',
        paras: [
          'Lundi et mardi rue André-Joineau, mercredi à Pantin, le week-end dans le 19e. Près d’un ménage gervaisien sur deux ne compte qu’une personne, mais une personne seule n’est pas forcément solitaire. Entre les deux appartements circulent un sac à dos, un pull oublié, un livre commencé. Si l’un des lits est touché, l’autre a toutes les raisons de le devenir.',
          'Parlez-en sans détour. Le premier qui découvre une trace prévient l’autre avant la prochaine nuit, pas après. Pendant la durée du traitement, **choisissez un seul lit et n’en bougez plus** : celui de l’appartement signalé, aussi désagréable que cela paraisse. Le second logement est inspecté, housse claire sur le matelas, puis laissé au calme.',
          'Le sac qui voyage mérite un sort particulier. Videz-le complètement, retournez les poches, regardez les coutures du fond. Gardez une brosse à dents et un pyjama à chaque adresse plutôt que de les transporter. Quant à la question de savoir chez qui tout a commencé, elle passionne les couples et n’aide pas le technicien. Deux dates l’intéressent davantage : la première piqûre et la dernière nuit passée ailleurs, à l’hôtel ou chez des amis. Donnez-les, et gardez votre énergie pour les machines à 60 °C. Quand le second passage est derrière vous, reprenez vos habitudes progressivement, avec un contrôle du matelas chaque semaine, des deux côtés du périphérique.',
        ],
      },
      {
        t: 'Dix-neuf étages, une seule colonne : penser l’immeuble à la verticale',
        paras: [
          'Au Belvédère, les tours des années 1980 dominent la porte des Lilas ; la plus haute atteint 65 mètres. Depuis le palier, on croit que le voisin est celui d’en face. Pour l’insecte, le voisin est aussi celui du dessous, relié par un fourreau électrique ou un coffre de tuyaux. Une infestation dans une tour se lit comme une grille de mots croisés : une case, puis celles qui la touchent, en ligne et en colonne.',
          'Demandez au gardien ou au syndic de dessiner cette grille. Appartement concerné au centre, les cases voisines autour, un nom de contact dans chacune. Les réponses obtenues transforment une inquiétude diffuse en liste courte. **Pas besoin d’alarmer les dix-neuf étages** : ce sont les mitoyens qui comptent d’abord, et le périmètre ne s’élargit que si l’on trouve quelque chose chez eux.',
          'Un mot sur l’ascenseur : aucun matelas nu ne doit l’emprunter. Entre le dixième et le hall, il frôle des manteaux, une poussette, le chariot d’une voisine. Si un couchage doit partir, il part sous housse scellée, après accord du technicien. Pour le reste, l’ascenseur n’est pas un refuge, personne n’y dort. Quand plusieurs logements sont touchés, le traitement des punaises de lit se programme sur une même journée, porte après porte, et le second passage suit le même ordre dix à quinze jours plus tard.',
        ],
      },
      {
        t: 'Un bébé dans la chambre des parents : trois dormeurs, neuf mètres carrés',
        paras: [
          'Dans un deux-pièces, le berceau trouve sa place entre l’armoire et le grand lit. L’enfant dort à portée de main, et l’insecte aussi, s’il s’est glissé dans le sommier. Le premier signe vient alors du plus petit : une joue marquée, un réveil au milieu de la nuit. On pense aux dents, à la chaleur, au tissu de la gigoteuse.',
          'Examinez les deux couchages en même temps. Le berceau d’abord, parce qu’il est simple : vis, fond, roulettes, tour de matelas. Le lit des adultes ensuite, surtout la face tournée vers l’enfant. **Aucun produit du commerce ne doit être vaporisé dans cette pièce**, ni sur le berceau, ni sous le lit, ni sur la moquette. Un bouton qui inquiète se montre au médecin ; une tache sur le drap se montre à nous.',
          'Résistez à l’idée de déménager le berceau au salon. L’espace entre les deux pièces est si court que cela ne protège personne et ajoute un lieu à traiter. Signalez-nous simplement l’âge de l’enfant : la neige carbonique et la vapeur sèche permettent de travailler sans insecticide autour de lui. Pendant l’intervention, prévoyez une promenade ou une visite à des proches, avec un seul sac contenant du linge fraîchement lavé. Les gestes adaptés aux tout-petits sont rassemblés dans [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Acheter un appartement gervaisien : poser la question avant le compromis',
        paras: [
          'Entre 2017 et 2023, le nombre de ménages propriétaires est passé de 2 104 à 2 676. On visite donc, on mesure, on imagine sa bibliothèque contre le mur du fond. En vingt minutes de rendez-vous, on ouvre les fenêtres et l’on teste la pression de l’eau. Qui pense à soulever un matelas qui n’est pas le sien ?',
          'Vous pouvez au moins interroger. Y a-t-il eu des punaises dans l’appartement ou dans l’immeuble ? Un traitement a-t-il eu lieu, à quelle date, avec quelle attestation ? **Posez la question par écrit et conservez la réponse.** Regardez ce qui est visible sans rien déplacer : plinthes de la chambre, contour des prises, angles du papier peint. Des housses intégrales sur tous les lits ne sont pas un défaut, elles méritent juste une explication.',
          'Une fois les clés en main, profitez du vide. Avant l’arrivée des meubles, l’appartement se parcourt en entier, placards ouverts, avec une bonne lampe. Si vous comptez poncer un parquet de faubourg ou refaire une cloison, inspectez avant les artisans. Et si la visite révèle des traces anciennes, un technicien peut dire si elles sont encore actives, éventuellement avec une [détection canine](/blog/detection-canine-punaises-de-lit) proposée sur devis. Mieux vaut l’apprendre dans un logement vide qu’au milieu de quarante cartons. Prévoyez cette vérification dans votre calendrier, au même titre que le relevé des compteurs et le rendez-vous avec le déménageur : elle prend moins d’une matinée et décide de la place des lits.',
        ],
      },
      {
        t: 'Travailler et dormir au même endroit : l’atelier du nord de la ville',
        paras: [
          'Entre la maison et le petit immeuble, le nord de la commune garde ses anciens ateliers. On y dessine, on y coud, on y répare des vélos, et l’on dort au-dessus. Le lieu mélange du tissu, du carton, du bois et des visiteurs. Pour chercher une punaise, il faut commencer par retirer tout ce qui n’intéresse pas l’insecte.',
          'Tracez mentalement un cercle de deux mètres autour du matelas. À l’intérieur, chaque chose se regarde de près : rouleaux de tissu, coussins, rideau de séparation, multiprise. À l’extérieur, l’établi, les outils et les dossiers passent après. **Un fauteuil où l’on s’assoupit après le déjeuner compte comme un lit** et reçoit son propre cercle. Ce tri évite d’immobiliser toute l’activité pour une inspection qui concerne d’abord le coin nuit.',
          'Si vous recevez des clients, installez-les loin du couchage, sur des sièges durs, et suspendez leurs manteaux plutôt que de les poser sur le lit d’appoint. Les commandes en textile terminées partent dans un emballage fermé. En cas de présence avérée, prévenez-nous que l’endroit sert aussi à travailler : nous convenons d’un horaire qui respecte vos rendez-vous, soir et week-end compris, sans supplément. Notre société de désinsectisation intervient aussi dans des bureaux ; les réflexes utiles sont réunis dans [punaises de lit au travail](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'Un petit hôtel de dix chambres : quand chaque lit pèse un dixième de l’activité',
        paras: [
          'La commune compte un seul hôtel, de dix chambres. À cette échelle, en fermer une se voit tout de suite sur le cahier de réservations, et la tentation est grande de repousser. Or une chambre bloquée deux semaines reste préférable à trois chambres douteuses le mois suivant.',
          'Fixez une routine courte. À chaque départ, la personne qui refait le lit retourne un angle du matelas, éclaire la tête de lit, regarde sous le porte-valises. **Une croix dans un tableau, une date, des initiales.** Ce relevé n’a rien de compliqué, mais il permet de savoir que tout allait bien le 3 et que quelque chose a changé le 9. Même principe pour un meublé loué quelques nuits, où le ménage est le seul moment de contrôle.',
          'Si un client montre une photo, prenez-la au sérieux, proposez une autre chambre qui ne soit pas contiguë et gardez le linge sur place jusqu’à son lavage à chaud. Ne transportez pas la couette dans l’office commun. Pour le traitement des punaises de lit, le froid ne laisse ni humidité ni odeur, un avantage quand le couloir est étroit. Chaque chambre reçoit son attestation. Pour organiser un suivi dans la durée, voyez notre page consacrée aux [professionnels](/professionnels) ou l’article sur la [location de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Au Pré-Saint-Gervais, un traitement des punaises de lit raconté date par date',
    intro: 'Situation type : un deux-pièces au quatrième sans ascenseur, une locataire infirmière qui travaille de nuit et dort le matin, une trace repérée sur le lit coffre.',
    etapes: [
      { t: 'Mardi, 8 heures', x: 'En rentrant, elle photographie trois points noirs et une mue. Le cliché part sur WhatsApp avec l’étage, la surface et ses horaires de sommeil.' },
      { t: 'Le même mardi', x: 'Nous confirmons l’insecte et envoyons un devis gratuit. Elle prévient son bailleur par écrit, puisque c’est à lui de fournir un logement exempt de nuisibles.' },
      { t: 'Avant la visite', x: 'Deux voyages à la laverie, le coffre vidé dans des sacs, le lit décollé du mur. Elle continue à dormir au même endroit.' },
      { t: 'Premier rendez-vous', x: 'Il est fixé en fin de journée pour respecter son repos. Froid dans le coffre et sur le matelas, vapeur le long du parquet, contrôle du salon.' },
      { t: 'Second rendez-vous', x: 'Dix à quinze jours après, les larves tardives sont éliminées. Le voisin du dessous a ouvert sa porte entre-temps : rien à signaler chez lui.' },
      { t: 'Après', x: 'L’attestation part au bailleur, une copie reste dans un tiroir. Pendant un an, tout retour dans les pièces traitées relève de la garantie.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit au Pré-Saint-Gervais : comment reconnaître une société sérieuse',
    intro: 'Dans une ville de petits logements, l’intervention paraît simple. Elle ne l’est que si ces six points ont été réglés avant le premier coup de vapeur.',
    criteres: [
      { t: 'Elle s’intéresse aux mitoyens', x: 'Avant de parler de méthode, l’exterminateur demande qui habite au-dessus, en dessous et de l’autre côté de la cloison. Sans cette question, il manque la moitié du sujet.' },
      { t: 'Elle chiffre sans détour', x: 'Studio et T1 : **dès 290 € TTC**. Un deux-pièces ou plus fait l’objet d’un devis gratuit, établi à partir de vos images et transmis avant la visite.' },
      { t: 'Elle revient', x: 'Un œuf éclot en 7 à 15 jours. Un prestataire qui ne prévoit pas de seconde date laisse ce délai travailler contre vous. Nos deux passages sont compris.' },
      { t: 'Elle montre son certificat', x: 'Le **Certibiocide** se demande sans gêne, comme on demande une carte professionnelle. Il conditionne l’emploi d’insecticides réservés aux professionnels.' },
      { t: 'Elle tient compte de vos horaires', x: 'Travail de nuit, garde d’enfant, clé chez un voisin : nous intervenons tous les jours, soir et week-end, au même tarif.' },
      { t: 'Elle signe ce qu’elle promet', x: 'Garantie d’un an, attestation, pièces traitées : ces trois éléments tiennent sur une page. Lisez-la avant de donner votre accord.' },
    ],
  },
  faq: [
    { q: 'Peut-on emporter du linge infesté dans une laverie automatique ?', a: 'Oui, si le linge voyage dans un sac fermé et passe directement dans le tambour, sans être trié sur les tables. Choisissez un programme à 60 °C quand l’étiquette l’autorise. Rapportez ensuite le linge propre dans un autre sac, resté à l’écart de la chambre. Le sac de l’aller est lavé avec le reste ou jeté fermé.' },
    { q: 'Je travaille la nuit et je dors le jour : les punaises vont-elles s’adapter ?', a: 'Ne comptez pas sur vos horaires pour leur échapper : elles cherchent un dormeur, et une chambre aux volets clos leur convient. L’inspection reste la même : matelas, sommier, tête de lit. Précisez vos horaires en nous appelant, nous proposons des rendez-vous le soir ou le week-end sans majoration pour préserver votre sommeil.' },
    { q: 'Un lit coffre est-il plus difficile à traiter ?', a: 'Il demande plus de temps, car le caisson offre des charnières, des vérins et des angles supplémentaires. Videz-le dans des sacs fermés, sans rien emporter dans une autre pièce, et laissez-le ouvert pour la visite. Le froid traite le tissu et la toile, la chaleur s’occupe des assemblages. Il n’est pas nécessaire de le remplacer.' },
    { q: 'Le vendeur d’un appartement doit-il me parler des punaises de lit ?', a: 'Interrogez-le directement, par écrit, et conservez sa réponse : c’est la démarche la plus claire. Demandez si un traitement a été réalisé, à quelle date, et réclamez l’attestation. Pour les conséquences juridiques d’un silence, tournez-vous vers votre notaire. De notre côté, nous pouvons inspecter le logement avant votre emménagement.' },
    { q: 'Mon compagnon a des punaises chez lui : puis-je continuer à y dormir ?', a: 'Chaque nuit passée là-bas ajoute un risque pour votre propre lit. Réduisez les allers-retours jusqu’au second passage et n’emportez ni sac ni vêtement d’un logement à l’autre sans lavage à 60 °C. Contrôlez votre matelas une fois par semaine pendant un mois. Si une trace apparaît, les deux appartements doivent être traités.' },
    { q: 'Faut-il prévenir tout l’immeuble en urgence dès la première punaise ?', a: 'Prévenez d’abord le bailleur ou le syndic, puis les voisins qui partagent un mur, un plafond ou un plancher avec vous. Ce premier cercle suffit pour commencer. L’information s’élargit seulement si le contrôle révèle d’autres logements touchés. Un message court et neutre évite les rumeurs, et n’indique jamais quel appartement est concerné.' },
  ],
}
export default plus
