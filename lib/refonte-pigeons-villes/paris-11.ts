// Dépigeonnage à Paris 11e (26/12/2026, page modèle). Angle : lever la tête, lire l’immeuble par étages, de la cour au toit.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-11.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75111', 'Paris 11e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Une tache blanche sur les pavés, et le pigeon est juste au-dessus. Dans le 11e, nous levons la tête avant d’ouvrir la caisse à outils : corniche, balcon, verrière ou puits de cour, chaque perchoir a sa protection. Nous nettoyons, nous fermons l’accès, et l’oiseau repart sans une égratignure.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 11e (75011) : commencer par la tache au sol',
    paras: [
      'Les fientes tombent droit. Sur un trottoir de la rue Oberkampf ou au fond d’une cour du faubourg, la salissure dessine donc, au sol, l’endroit exact où les oiseaux se posent quelques mètres plus haut. Notre **société de dépigeonnage** part de cette tache et remonte la façade du regard, étage après étage, jusqu’au rebord, au climatiseur ou à la poutre qui sert de perchoir. Protéger ce point précis coûte moins cher que de couvrir tout un mur au hasard.',
      'Dans l’arrondissement **le plus dense de Paris**, un balcon n’est jamais seul. Il a un voisin au-dessus, un autre à gauche, une cour derrière. Si l’on ferme une loggia sans regarder autour, le couple se décale de trois mètres et recommence. Nous notons par conséquent tous les points de pose visibles, même ceux qui ne vous appartiennent pas, et nous vous disons lesquels risquent de prendre le relais.',
      'L’équipe part de **Saint-Maurice** et se déplace 7 jours sur 7, soirs et week-ends au même tarif. Un pigeon qui niche attire aussi d’autres visiteurs : les graines répandues au pied d’un immeuble intéressent les rongeurs, sujet de notre page [dératisation à Paris 11e](/deratisation/paris-11), et les plumes d’un vieux nid nourrissent les larves de l’[anthrène à Paris 11e](/anthrenes/paris-11).',
    ],
  },
  chiffres: [
    { valeur: '3,65 km²', texte: 'pour 138 170 habitants : dans le 11e, les façades se touchent et un perchoir condamné en a toujours un autre à côté.', source: GEO },
    { valeur: '23 000', texte: 'pigeons bisets estimés dans tout Paris, d’après une étude de 2016 et 2017. Bien moins qu’on ne l’imagine : le problème vient de leur fidélité à une adresse.', source: PARIS_PIGEONS },
    { valeur: '12 kg', texte: 'de fientes par an, au maximum, pour un seul oiseau. Leur acidité attaque la pierre, et les débris bouchent les descentes d’eau.', source: PARIS_PIGEONS },
    { valeur: '35 à 37 jours', texte: 'après l’éclosion, les jeunes commencent à voler. C’est ce délai qui fixe la date de pose quand un nid est occupé.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'Pigeons à Paris 11e : cinq décors, cinq perchoirs à surveiller',
    intro: 'Un filet de cour ne sert à rien sur une corniche, et des pics n’ont pas leur place au milieu d’une terrasse. Voici ce que nous regardons en premier, secteur par secteur.',
    zones: [
      {
        nom: 'La Roquette et les cours du faubourg Saint-Antoine',
        texte: 'Les anciennes **cours d’artisans du bois** forment des puits : quatre façades, peu de vent, des verrières et des rebords à tous les niveaux. Pour un oiseau habitué aux parois rocheuses, l’endroit a tout d’une falaise abritée. La question à trancher est simple. Faut-il protéger chaque appui, ou tendre un seul filet au-dessus de la cour ? Quand les quatre côtés sont salis, la seconde solution mérite un devis.',
        photo: photoVille('paris-11', 'cour-des-trois-freres-verrieres.jpg', 'Cour étroite vue d’en haut, avec deux verrières en surplomb entre des façades à grandes fenêtres', 'Une **cour étroite du faubourg** : verrières et appuis de fenêtre offrent aux pigeons un perchoir à chaque niveau.', 'Benaz99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Int%C3%A9rieur_Cour_Des_Trois_Fr%C3%A8res.jpg'),
      },
      {
        nom: 'Oberkampf et la Folie-Méricourt',
        texte: 'Bars, restaurants et épiceries s’alignent **rue Oberkampf**. Une miette sous une table de terrasse suffit à faire descendre les oiseaux, puis ils remontent digérer sur l’enseigne ou le store. Un commerçant gagne à agir aux deux étages : débarrasser les tables sans attendre, et poser des **pics** là où ils s’alignent. L’un sans l’autre laisse toujours une bonne raison de revenir.',
        photo: photoVille('paris-11', 'rue-oberkampf.jpg', 'La rue Oberkampf, ses commerces et ses immeubles anciens', 'La **rue Oberkampf** : le repas se prend en terrasse, la sieste se fait sur l’enseigne juste au-dessus.', 'Philipp Hertzog', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rue_Oberkampf.jpg'),
      },
      {
        nom: 'Le boulevard Richard-Lenoir et le marché Bastille',
        texte: 'Le terre-plein recouvre le canal Saint-Martin depuis **1860** et accueille le **marché Bastille**. Des étals, des arbres, de l’eau dans les fontaines : les pigeons trouvent ici de quoi passer la journée, sans qu’un particulier puisse y changer grand-chose. Le travail se fait donc sur la rive bâtie. Le dépigeonnage des balcons et des corniches qui donnent sur le boulevard se fait un par un, en visant ceux où l’oiseau dort.',
        photo: photoVille('paris-11', 'marche-bastille.jpg', 'Les structures du marché Bastille sur le terre-plein du boulevard Richard-Lenoir', 'Le **marché Bastille** : la table est mise dehors, c’est le dortoir en façade qu’il faut fermer.', 'Patrick Nouhailler', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_Bastille,_boulevard_Richard-Lenoir,_30_June_2012.jpg'),
      },
      {
        nom: 'Voltaire et la place Léon-Blum',
        texte: 'Sur le **boulevard Voltaire**, les immeubles haussmanniens superposent balcons filants, consoles et bandeaux de pierre. C’est beau, et c’est une étagère à pigeons de la longueur du bâtiment. La pierre souffre de l’acidité des fientes : plus on attend, plus la marque reste. Un fil tendu ou des pics étroits se remarquent peu depuis le trottoir, mais la façade appartient à tous, donc la décision passe par le **syndic**.',
        photo: photoVille('paris-11', 'mairie-du-11e.jpg', 'La mairie du 11e arrondissement vue du boulevard Voltaire', 'Autour de la **mairie du 11e**, bandeaux et corniches de pierre courent sur toute la largeur des immeubles.', 'FLLL', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mairie_du_11e_vue_du_Bd_Voltaire.JPG'),
      },
      {
        nom: 'La rue des Immeubles-Industriels, vers la Nation',
        texte: 'Des façades jumelles, des baies cintrées, des balcons qui se répètent : ici, l’oiseau chassé d’un balcon retrouve le même deux fenêtres plus loin. C’est l’exemple type de la rue où une **pose groupée** a du sens. Plusieurs occupants d’un même immeuble qui s’entendent sur la même couleur de filet obtiennent un résultat plus discret, et ferment d’un coup toute la rangée.',
        photo: photoVille('paris-11', 'immeubles-industriels.jpg', 'Les façades identiques, les baies cintrées et les balcons de la rue des Immeubles-Industriels à Paris', 'La **rue des Immeubles-Industriels** : sur des balcons identiques, fermer un seul étage déplace les oiseaux d’un cran.', 'Brunodumaine', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_des_immeubles_industriels_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Qui occupe votre balcon du 11e ? Deux oiseaux, un nid, un dépôt',
    intro: 'Regardez d’abord le cou de l’oiseau adulte, puis ce qu’il laisse derrière lui. Ces quatre images suffisent à savoir s’il faut agir tout de suite ou patienter.',
    items: [
      {
        nom: 'Le pigeon biset, locataire des façades',
        texte: 'Gris, le cou aux **reflets verts et violets**, sans tache blanche : c’est le pigeon des trottoirs. À l’état sauvage, son espèce niche dans les falaises. Un bandeau de pierre, un dessous de climatiseur ou un balcon encombré lui rappellent la paroi d’origine. Il revient au même endroit, d’où l’intérêt de lui en fermer l’accès plutôt que de le chasser à la main.',
        photo: { ...PH_BISET, legende: 'Le **pigeon biset** vit en couple : quand deux oiseaux tournent autour d’un balcon, ils cherchent une adresse.' },
      },
      {
        nom: 'Le pigeon ramier, l’habitué des arbres',
        texte: 'Plus gros, la poitrine rosée, une **tache blanche de chaque côté du cou**. Il niche dans les arbres et s’essaie de plus en plus aux jardinières. Sur un balcon donnant sur les platanes d’une avenue ou sur un square, c’est un candidat sérieux. Un filet l’arrête comme le biset ; des pics posés sur un rebord ne protègent pas un bac à fleurs.',
        photo: { ...PH_RAMIER, legende: 'Le **pigeon ramier** porte du blanc au cou. Ses jeunes ne l’ont pas encore : identifiez toujours sur le parent.' },
      },
      {
        nom: 'Le nid : trois brindilles et deux œufs',
        texte: 'N’attendez pas une belle coupe tressée. Quelques tiges au fond d’un pot, et la ponte peut suivre, en général de **deux œufs**. À partir de là, on ne touche plus à rien : le code de l’environnement interdit d’enlever ou d’endommager les nids et les œufs. Prenez une photo, notez la date, et prévoyons ensemble la pose pour le départ des jeunes.',
        photo: { ...PH_NID, legende: 'Un **nid occupé** dans une jardinière : on photographie, on date, on attend l’envol.' },
      },
      {
        nom: 'Le dépôt : la preuve et le danger',
        texte: 'Une couche épaisse sous un perchoir raconte des mois d’occupation. Sèche, elle libère une **poussière** que l’on respire, et c’est par elle que peut se transmettre l’**ornithose**, une infection pulmonaire. Ne balayez pas. Une petite trace fraîche se mouille et s’essuie ; un tas qui s’effrite demande un masque adapté et une méthode humide du début à la fin.',
        photo: { ...PH_FIENTES, legende: 'Des **fientes accumulées** : c’est la poussière sèche qui pose problème, pas la trace fraîche.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un pigeon s’attache à un immeuble du 11e, et pas à celui d’en face',
    paras: [
      'Prenez deux balcons identiques, au même étage. L’un sert tous les jours : on y boit un café, on y étend le linge, on déplace la table. L’autre garde un vélo, trois pots vides et une armoire de rangement. Le pigeon choisira le second. Il lui faut **un support plat, un abri contre la pluie et de la tranquillité** ; la nourriture, il la trouvera plus loin, sur un marché ou au pied d’une terrasse.',
      'Voilà pourquoi une enquête utile commence par des questions banales. Depuis quand le logement voisin est-il inoccupé ? Quelqu’un jette-t-il du pain dans la cour ? Le volet du quatrième reste-t-il fermé toute l’année ? Dans un arrondissement où l’on vit à **près de 38 000 habitants au km²**, la réponse peut se trouver derrière une fenêtre qui n’est pas la vôtre. Une discussion entre voisins vaut alors une rangée de pics.',
      'Il y a ensuite la question de la hauteur. Un appui de fenêtre au deuxième étage se traite depuis l’appartement. Une corniche sous le toit, non : il faut étudier l’accès, protéger les passants et choisir une fixation qui respecte la pierre, la brique ou le zinc. Ces chantiers-là sont chiffrés **sur devis**, après examen des photos ou visite, jamais au doigt mouillé.',
      'Reste le temps, notre meilleur allié ou notre pire ennemi. Un couple peut mener **jusqu’à 7 ou 8 couvées par an**. Entre deux nichées, la fenêtre pour poser une protection est courte. Celui qui appelle dès les premières brindilles récupère son balcon rapidement ; celui qui découvre deux œufs doit d’abord patienter plusieurs semaines. Une photo envoyée tôt change donc la date de la fin.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage à Paris 11e (75011) : quatre temps, dans cet ordre',
    etapes: [
      { t: 'Lire la façade', x: 'Vous envoyez deux photos : une de près, une d’ensemble. Nous repérons le perchoir, le nid éventuel et la voie d’accès. Pour un balcon ou un rebord, le prix démarre **dès 150 € TTC**, pose comprise ; une cour, une façade ou une toiture passent par un devis gratuit ([voir les prix d’un dépigeonnage](/tarifs/pigeons)).' },
      { t: 'Nettoyer sans soulever de poussière', x: 'Les fientes sont **humidifiées**, décollées, puis enfermées dans des sacs. Le technicien porte gants, combinaison et protection respiratoire. La surface est ensuite désinfectée et séchée, car une fixation collée sur un support sale ou mouillé ne tient pas.' },
      { t: 'Fermer l’accès', x: 'Pics en inox sur un appui, filet sur un balcon ou une cour, fil tendu sur un garde-corps, grillage devant une ouverture de combles. On traite **toute la longueur** : trente centimètres oubliés au bout d’une corniche deviennent la nouvelle place favorite.' },
      { t: 'Vérifier d’en bas', x: 'Le contrôle se fait depuis le logement puis depuis la rue ou la cour, là où l’on voit ce que l’oiseau voit. La pose est **garantie un an**. Si un pigeon trouve un contournement, nous revenons ajuster la protection.' },
    ],
  },
  cas: {
    titre: 'Faut-il un exterminateur de pigeons à Paris 11e ? Non, et voici cinq cas types',
    cas: [
      { t: 'Le balcon laissé tout l’été', x: 'Situation type : au retour, un tapis de fientes, des plumes et deux œufs dans un bac. Nous ne retirons rien ce jour-là. Nous limitons la salissure autour, donnons une date probable d’envol et réservons la pose. Une fois le nid vide, nettoyage et filet se font dans la foulée.' },
      { t: 'La verrière sous la gouttière', x: 'Imaginons un atelier transformé en logement, éclairé par le toit. Les oiseaux se perchent sur l’arête et la vitre devient opaque. Laver ne suffit pas. On protège la ligne de perchage, au-dessus, avec une solution qui laisse passer la lumière et permet encore d’entretenir le verre.' },
      { t: 'La terrasse de restaurant', x: 'Cas imaginé : les clients du premier service reçoivent plus que leur café. Le store et l’enseigne sont équipés de pics, l’auvent est nettoyé avant l’ouverture, et l’équipe débarrasse plus vite. La protection agit en haut, l’habitude agit en bas.' },
      { t: 'Le climatiseur transformé en nid', x: 'Un appareil fixé sur cour, un espace tiède dessous, des brindilles qui dépassent. Dans ce scénario, nous vérifions d’abord que le nid est vide, puis nous fermons les côtés en gardant libre la **ventilation**. Une caisse bouchée ferait plus de dégâts que l’oiseau.' },
      { t: 'La colonne de balcons', x: 'Trois étages, trois occupants, le même couple qui déménage de l’un à l’autre. Ici, chacun a raison de se plaindre et personne n’obtient de résultat seul. Nous proposerions un devis unique pour la colonne, avec un filet de même teinte, que le syndic peut présenter en une seule fois.' },
    ],
  },
  quiPaie: {
    titre: 'Balcon, cour, corniche : qui paie le dépigeonnage dans le 11e ?',
    paras: [
      '**Votre balcon, vos frais**, en règle générale. Le nettoyage régulier des terrasses figure parmi les réparations locatives listées par Service-public.fr : il revient à l’occupant. Pour une protection fixée dans le mur ou le garde-corps, un locataire demande d’abord l’accord écrit du propriétaire, qui peut décider de participer ou de financer la pose.',
      '**La façade, la cour et le toit** relèvent de la copropriété. C’est le syndic qui commande et qui répartit la dépense entre les copropriétaires. Envoyez-lui la photo de la tache au sol et celle du perchoir : avec ces deux images, la demande devient concrète et peut être mise à l’ordre du jour. Notre devis indique l’endroit, le matériel et l’accès prévu.',
      '**Un voisin nourrit les oiseaux ?** L’article 120 du règlement sanitaire de Paris interdit de déposer des graines ou de la nourriture qui attirent les pigeons, dans la rue comme dans les cours. La Ville annonce une amende de 135 €. Commencez par un mot dans le hall, puis passez par le syndic. Pour les autres situations, voyez [locataire, propriétaire, copropriété : qui paie les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment faire partir des pigeons d’un balcon à Paris 11e ?', a: 'Videz ce qui sert de cachette, nettoyez en mouillant les fientes, puis fermez l’accès avec un filet ou des pics. Tant que l’oiseau peut se poser, il revient. Si vous voyez des œufs, laissez le nid en place et appelez-nous pour fixer une date.' },
    { q: 'Quel est le prix d’un dépigeonnage dans le 11e ?', a: 'Il commence à **150 € TTC** pour un balcon ou un rebord, pose comprise. Une terrasse, une cour, une corniche haute ou une toiture sont chiffrées sur devis gratuit, car l’accès pèse dans le prix ([détail des tarifs pigeons](/tarifs/pigeons)).' },
    { q: 'Ma cour du faubourg Saint-Antoine est couverte de fientes : filet ou pics ?', a: 'Si un seul rebord est occupé, des pics suffisent. Si les oiseaux dorment sur les quatre façades, un filet tendu au-dessus de la cour ferme tout d’un coup. Il faut alors prévoir un accès pour l’entretien et l’accord de la copropriété.' },
    { q: 'J’habite boulevard Voltaire, dans un immeuble haussmannien : la protection se verra-t-elle ?', a: 'Un fil tendu ou des pics fins se remarquent peu depuis la rue. Un filet de teinte proche de la pierre s’efface aussi avec la distance. Le syndic peut demander une photo ou un plan de pose avant de donner son accord.' },
    { q: 'Les pigeons du marché Bastille viennent-ils nicher chez moi ?', a: 'Ils peuvent manger à un endroit et dormir à un autre. Un marché proche explique leur présence dans le quartier, pas le choix de votre balcon : celui-ci vient de l’abri et du calme qu’il offre. C’est donc là qu’il faut agir.' },
    { q: 'Mon bar de la rue Oberkampf a une enseigne toujours salie : que poser ?', a: 'Des pics sur toute la longueur du bord supérieur, après nettoyage. Il faut vérifier que la fixation convient au support et ne gêne ni l’éclairage ni le store. Nous pouvons intervenir avant l’ouverture ou un jour de fermeture.' },
    { q: 'Que faire si le pigeon a pondu dans ma jardinière ?', a: 'Rien qui touche au nid. Photographiez, notez la date et évitez de déplacer le bac. Les jeunes commencent à voler vers 35 à 37 jours. Le nettoyage et la pose se prévoient juste après leur départ, avant une nouvelle ponte.' },
    { q: 'A-t-on le droit de retirer un nid de pigeon vide ?', a: 'Le nid vide et abandonné du pigeon des villes se retire, avec des gants et un masque, après l’avoir humidifié. Assurez-vous qu’il ne contient ni œuf ni petit, à deux moments de la journée. Notre article détaille [ce que dit la loi sur un nid de pigeon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Tuez-vous les pigeons ?', a: 'Non. Nous ne capturons pas et n’empoisonnons pas. Nos protections sont des barrières : l’oiseau ne peut plus se poser ni nicher à cet endroit, et il va ailleurs. Les graines empoisonnées et les colles sont à proscrire.' },
    { q: 'Les pics blessent-ils les oiseaux ?', a: 'Ils servent à occuper la place, pas à piquer. Bien fixés et propres, ils empêchent de se poser. Une rangée tordue ou pleine de brindilles, en revanche, devient à la fois inutile et risquée : il faut la contrôler de temps en temps.' },
    { q: 'Un faux corbeau ou des CD suspendus font-ils fuir les pigeons ?', a: 'Quelques jours, le temps que l’oiseau comprenne qu’il ne se passe rien. Ensuite, il s’en sert parfois de perchoir. Une barrière physique ne repose pas sur la peur : c’est pour cela qu’elle dure.' },
    { q: 'Les fientes de pigeon sont-elles dangereuses pour la santé ?', a: 'Une petite trace nettoyée à l’humide présente peu de risque pour une personne en bonne santé. Un dépôt sec et ancien, si. Il libère des poussières qui peuvent transmettre l’ornithose. Les personnes immunodéprimées ne doivent pas s’en charger.' },
    { q: 'Puis-je nettoyer les fientes au nettoyeur haute pression ?', a: 'Mieux vaut éviter. L’INRS recommande de limiter les jets à haute pression, qui projettent les particules dans l’air. Mouillez doucement, ramassez, fermez le sac, puis désinfectez. Suivez le pas à pas de notre guide [nettoyer des fientes de pigeon](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Je suis locataire dans le 11e : puis-je faire poser un filet ?', a: 'Oui, avec l’accord du propriétaire pour toute fixation, et celui de la copropriété si le filet change l’aspect de la façade. Joignez notre devis à votre demande : il précise le type de pose et l’emplacement des attaches.' },
    { q: 'Un filet m’empêche-t-il d’utiliser mon balcon ?', a: 'Non. Il suit l’ouverture, au ras du garde-corps, et laisse entrer l’air et la lumière. Vous gardez la table, les chaises et les plantes. Une ouverture peut être étudiée si vous devez accéder à un store ou à une jardinière extérieure.' },
    { q: 'Des bêtes sortent d’un ancien nid : que faire ?', a: 'Un nid abandonné peut abriter des acariens d’oiseaux et des insectes mangeurs de plumes. Fermez la fenêtre, ne secouez rien et faites identifier l’insecte. En cas de boutons au réveil, vérifiez aussi la piste des [punaises de lit à Paris 11e](/punaises-de-lit/paris-11).' },
    { q: 'La Ville de Paris intervient-elle sur mon balcon ou ma façade ?', a: 'Non, un immeuble privé relève de ses propriétaires. La Ville gère l’espace public. Un nourrissage répété dans la rue ou un square peut lui être signalé ; pour une corniche ou une cour, l’interlocuteur est le syndic.' },
    { q: 'Combien de temps dure une pose ?', a: 'Un rebord ou un balcon simple demande quelques heures, nettoyage compris. Une cour, une longue corniche ou un accès délicat prennent davantage. La durée prévue figure sur le devis, avec les précautions à prendre pour les passants.' },
    { q: 'Intervenez-vous dans les arrondissements voisins du 11e ?', a: 'Oui, notamment dans les 3e, 4e, 10e, 12e et 20e arrondissements, et dans toute l’Île-de-France. Méthodes, matériel et questions générales sont réunis sur la page [dépigeonnage en Île-de-France](/services/pigeons).' },
    { q: 'Comment obtenir un devis rapide pour des pigeons dans le 11e ?', a: 'Envoyez une photo de près et une photo d’ensemble au **07 68 07 72 19**, sur WhatsApp, en précisant l’étage. Vous pouvez aussi appeler. Le devis est gratuit et n’engage à rien, même un dimanche. En cas d’urgence, dites-le dès la première ligne.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('11e arrondissement de Paris', 'densité, quartiers, faubourgs'),
    wiki('Boulevard Richard-Lenoir', 'canal Saint-Martin couvert en 1860, marché Bastille'),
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
      titre: 'Se débarrasser des pigeons à Paris 11e (75011) : sept repères',
      points: [
        '**La tache au sol** désigne le perchoir, juste au-dessus.',
        '**Brindilles sans œufs** : c’est le meilleur moment pour agir.',
        '**Œufs ou petits** : on ne touche à rien avant l’envol.',
        '**Rebord** : des pics. **Balcon ou cour** : un filet. **Garde-corps** : un fil tendu.',
        '**Fientes sèches** : jamais de balai, toujours de l’eau.',
        '**Façade, toit, cour** : la demande passe par le syndic.',
        '**Dès 150 € TTC** pour un balcon ou un rebord, pose comprise, garantie un an ([prix pigeons](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Nombre d’oiseaux, poids des fientes, durée avant l’envol : ces chiffres viennent de la Ville de Paris et d’encyclopédies publiques, citées au bas de la page. Pour voir un chantier du début à la fin, ouvrez [notre balcon nettoyé puis fermé par un filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Vous n’êtes pas sûr de l’oiseau ? Une hirondelle, un martinet ou un moineau sont protégés, nid compris : dans ce cas, on ne ferme rien. Notre outil [identifier un nuisible](/identifier-nuisible) vous aide à trancher.',
    methodes: {
      titre: 'Quel traitement anti-pigeons pour votre immeuble du 11e ?',
      intro: 'Il n’existe pas de « meilleure » protection, seulement une protection adaptée à une forme. Mesurez la profondeur du support et demandez-vous si l’oiseau s’y pose, y dort ou y niche.',
      items: [
        { t: 'Les pics en inox', x: 'Pour ce qui est long et étroit : appui, bandeau, enseigne, dessus de climatiseur. Ils se collent ou se vissent sur un support propre, sur toute la profondeur. Un rebord large demande plusieurs rangées.' },
        { t: 'Le filet sur mesure', x: 'Pour ce qui est creux : balcon, loggia, cour, puits de lumière. Il est tendu sur un câble qui fait le tour de l’ouverture. Sans plis ni jour aux angles, il ferme la porte aux bisets comme aux ramiers.' },
        { t: 'Le fil tendu', x: 'Pour une rambarde ou un garde-corps ouvragé que l’on veut garder visible. L’oiseau ne trouve plus d’appui stable. Discret, il convient aux façades où le moindre ajout se remarque.' },
        { t: 'La fermeture des combles', x: 'Lucarne cassée, tuile déplacée, grille absente : on ferme par un grillage après s’être assuré qu’aucun oiseau n’est enfermé. Le nettoyage du plancher se prévoit à part, avec protection respiratoire.' },
        { t: 'Le nettoyage et la désinfection', x: 'C’est la première étape de tout traitement, et parfois une demande à elle seule après une longue absence. Les déchets partent en sacs fermés, les surfaces sont rincées puis désinfectées.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage dans le 11e : ce que vous pouvez attendre de notre équipe',
      items: [
        { t: 'Un regard sur tout l’immeuble', x: 'Nous signalons les perchoirs voisins qui pourraient prendre le relais, même quand vous ne nous confiez que votre balcon.' },
        { t: 'Le bon moment, pas le plus rapide', x: 'Un traitement anti-pigeons ne commence jamais sur un nid occupé. Nous vous donnons une date réaliste plutôt qu’une promesse intenable.' },
        { t: 'Un prix écrit', x: 'Endroit, matériel, nettoyage, accès : le devis dit ce qui est compris, et il ne change pas le week-end.' },
        { t: 'Le respect de l’animal', x: 'Aucune capture, aucun poison, aucune colle. L’oiseau perd un perchoir, rien d’autre.' },
        { t: 'Le respect de la façade', x: 'Pierre, brique, zinc ou enduit n’acceptent pas les mêmes fixations. Le support est examiné avant de percer ou de coller.' },
        { t: 'Un dossier pour le syndic', x: 'Photos, emplacement et type de protection : de quoi présenter le dépigeonnage en assemblée sans devoir tout expliquer deux fois.' },
      ],
    },
    attente: {
      titre: 'En attendant la pose dans le 11e : contenir sans blesser',
      faire: [
        'Retirer les **brindilles** chaque matin tant qu’aucun œuf n’est pondu.',
        'Rentrer pots vides, cartons et meubles qui forment des **recoins**.',
        'Prendre une photo **de près** et une photo **de la façade entière**.',
        'Garder fermée la **fenêtre** la plus proche d’un dépôt sec.',
        'Prévenir le **voisin du dessous** et le gardien, s’il y en a un.',
      ],
      eviter: [
        'Balayer ou gratter des fientes **à sec**.',
        'Déplacer un bac qui contient des **œufs ou des petits**.',
        'Laisser du **pain ou des graines**, même pour d’autres oiseaux.',
        'Se **pencher au-dehors** pour atteindre un nid ou un rebord.',
        'Tendre un **filet de fortune** où un oiseau pourrait se prendre.',
      ],
      note: 'Des bruits au-dessus de la chambre plutôt que sur le balcon ? Comparez avec notre guide [quel animal fait du bruit dans le faux plafond](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Dans le 11e, trois éléments font le prix d’un dépigeonnage : la longueur ou la surface à protéger, la hauteur et l’état du support. Un appui de fenêtre accessible reste au tarif de départ.',
    garantie: {
      titre: 'Une pose garantie un an : que surveiller sur votre balcon du 11e ?',
      paras: [
        'Les premiers jours, le couple tourne et se pose à côté. C’est normal, il cherche son ancienne porte. Regardez où il insiste : s’il finit par se glisser dans un angle, c’est là qu’il manque quelque chose. Prévenez-nous avec une photo et nous revenons **ajuster la pose**, dans l’année qui suit.',
        'Une protection vit dehors, sous la pluie et le vent. Après une tempête, jetez un œil aux attaches et à la tension du filet. Des brindilles prises entre les pics se retirent sans attendre, car elles recréent un support plat. Deux minutes d’observation par saison suffisent.',
      ],
    },
    pros: {
      titre: 'Commerces, copropriétés, ateliers du 11e : une protection par usage',
      intro: 'Un sol glissant devant une entrée, une marchandise souillée, une enseigne tachée : pour un professionnel, le pigeon devient vite une question d’image et de sécurité.',
      items: [
        { t: 'Restaurants et bars', x: 'Stores, auvents, dessus d’enseigne, local des déchets : nous plaçons la pose hors service et rappelons les gestes qui évitent d’attirer les oiseaux en terrasse.' },
        { t: 'Syndics et conseils syndicaux', x: 'Relevé des points de pose, ordre des travaux, un devis pour l’immeuble entier. Les nids d’abord, les simples perchoirs ensuite.' },
        { t: 'Ateliers et bureaux sur cour', x: 'Verrières, poutres et passages couverts se protègent en gardant la lumière et l’accès des secours. Le calendrier s’adapte à votre activité.' },
        { t: 'Hôtels et résidences', x: 'Appuis de fenêtre, climatiseurs et courettes : on commence par les chambres d’où viennent les plaintes, puis on remonte la façade. Autres métiers sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Garder un balcon sans pigeons dans le 11e : cinq habitudes',
      items: [
        { t: 'Utiliser son balcon', x: 'Une présence régulière dérange l’oiseau avant qu’il ne s’attache. Sortir cinq minutes par jour vaut mieux que claquer la fenêtre une fois par semaine.' },
        { t: 'Remplir ou rentrer les bacs', x: 'Une jardinière à moitié vide est un nid prêt à l’emploi. Plantez serré, ou retournez le bac pendant l’hiver.' },
        { t: 'Ne rien laisser à manger', x: 'Miettes, graines pour mésanges, gamelle du chat : le premier repas crée le rendez-vous. Il profite aussi [aux rats de l’immeuble](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
        { t: 'Surveiller le climatiseur', x: 'Un coup d’œil dessous au début du printemps et avant une absence. Une brindille se retire en une seconde, un nid occupé vous fait patienter des semaines.' },
        { t: 'Prévoir ses départs', x: 'Avant un long voyage, videz le balcon et confiez les clés à quelqu’un qui passera. C’est quand personne ne sort que l’oiseau s’installe.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 11e (75011) : quand faut-il appeler sans attendre ?',
      paras: [
        'Une entrée d’immeuble devenue glissante, une descente d’eau bouchée par un nid qui déborde sur un mur, un oiseau pris dans un filet détendu, une cuisine professionnelle salie avant l’ouverture : ces cas relèvent de l’**urgence**. Une simple gêne, non : elle peut attendre deux jours. Isolez le passage, ne montez pas sur un rebord et envoyez une photo.',
        'Au **07 68 07 72 19**, 7 jours sur 7, nous vous disons ce qui peut être fait tout de suite et ce qui devra attendre. Soir, week-end ou jour férié, aucune majoration. Un pigeon blessé, lui, se confie à un centre de soins pour la faune sauvage.',
      ],
    },
    mairieNote: 'La **mairie du 11e** n’intervient pas sur un balcon ou une façade privée. Voyez votre **propriétaire** pour une fixation, votre **syndic** pour la cour, la corniche ou le toit. Un nourrissage répété sur la voie publique peut être signalé à la Ville.',
  },
}

export default fiche
