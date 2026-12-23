import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78073',
  signes: {
    titre: 'Bois-d’Arcy : punaises de lit, six cachets qui trahissent leur passage',
    intro: 'La ville trie le courrier de plusieurs départements. Un bon trieur lit une enveloppe d’un coup d’œil : le timbre, la date, l’adresse. Devant votre lit, exercez le même regard.',
    items: [
      'L’expéditrice : adulte de 5 à 7 mm, brune, assez plate pour se glisser sous une étiquette. Dans un **trois-pièces récent**, contrôlez la fermeture du sommier coffre et le vérin qui le soulève.',
      'Les plis non affranchis : des larves claires, dont la plus petite atteint 1,5 mm. Approchez une carte postale de la couture et faites-la glisser ; elles montent sur le carton.',
      'Des œufs collés comme au dos d’un timbre, longs d’un millimètre. Regardez le dessous d’une **table de chevet suspendue**, là où la cheville rejoint le mur.',
      'Le cachet noir, rond, légèrement bavé. Une série au même endroit indique une adresse fixe : l’angle du cadre, la prise, le bord supérieur de la plinthe.',
      'Des marques au réveil, sans vol ni bourdonnement la nuit. Elles ont une date, notez-la ; elles n’ont pas de signature, cherchez donc la preuve sur la literie.',
      'Le dépôt central, où tout s’accumule : peaux abandonnées, œufs, insectes adultes. Photographiez-le tel quel et remettez le drap. Vous venez de trouver l’information la plus utile au technicien.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Bois-d’Arcy : les données du logement, triées et distribuées',
    intro: 'Le recensement range les Arcysiens par logement, par âge, par durée d’occupation. Aucun casier ne porte le nom de l’insecte. En croisant les autres, on comprend pourtant où les affaires changent de mains.',
    lignes: [
      { i: 'Ancienneté moyenne des locataires', v: '6,0 ans', x: 'Contre 16,1 ans chez les propriétaires. Le même immeuble abrite des habitués et des nouveaux venus, qui ne savent pas toujours qui prévenir.' },
      { i: 'Résidences principales bâties de 2006 à 2020', v: '2 094, soit 31,1 %', x: 'À quelques logements près, autant que la période 1946 à 1970 et ses 2 071 adresses. Deux générations de plinthes, deux façons de chercher.' },
      { i: 'Logements de trois pièces', v: '2 242, soit 32,5 %', x: 'Ils étaient 1 482 en 2012. C’est le premier logement commun de bien des couples, meublé avec deux passés.' },
      { i: 'Ménages arrivés depuis deux à quatre ans', v: '1 770, soit 25,6 %', x: 'Un sur quatre. Il reste des cartons à la cave, et l’on ne sait plus lequel contient les oreillers.' },
      { i: 'Hommes vivant seuls', v: '1 200, soit 17,2 % des ménages', x: 'Ils étaient 656 en 2012. Un regard extérieur manque ; un cliché envoyé à un professionnel le remplace.' },
      { i: 'Appartements', v: '5 124, soit 68,5 %', x: 'On en dénombrait 3 688 en 2012. Quand la ville gagne des étages, elle gagne des cloisons mitoyennes.' },
      { i: 'Places en résidence de tourisme', v: '338 places, 1 établissement', x: 'Des séjours parfois longs, au cours desquels un placard se remplit et une valise se fait oublier.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 hôtel, 84 chambres', x: 'Une grande maison à l’échelle de la commune. Un registre des contrôles y évite de chercher une chambre dans sa mémoire.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '204', x: 'Des lits qui attendent. L’absence de dormeur ne les met pas hors de cause, puisqu’un adulte jeûne plusieurs mois.' },
    ],
    note: 'Source unique : l’Insee, recensement de 2023 et capacité touristique de janvier 2026. Une adresse récente ou ancienne n’est pas un diagnostic. Pour les enquêtes sur les punaises elles-mêmes, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Bois-d’Arcy : à chaque logement son affranchissement',
    intro: 'Une lettre et un colis ne suivent pas le même tapis. Un studio et un pavillon non plus. Six formats courants dans la commune, avec leur point sensible et votre part de travail.',
    lignes: [
      { l: 'Trois-pièces d’un couple récemment installé', risque: 'Deux literies d’origines différentes, sommier coffre', methode: '**Cryogénie** sur les deux couchages, vapeur en plinthe', preparer: 'Indiquer d’où vient chaque matelas' },
      { l: 'Studio meublé en fin de bail', risque: 'Convertible, rideaux, plinthe derrière le lit', methode: 'Pièce entière au froid, vapeur sur le pourtour', preparer: 'Attendre avant de démonter ou d’emballer' },
      { l: 'Pavillon du plateau avec chien', risque: 'Panier au pied du lit, tapis, chambres d’enfants', methode: 'Froid et vapeur, sans produit près du couchage de l’animal', preparer: 'Laver le coussin du panier à 60 °C, prévoir une pièce pour le chien' },
      { l: 'Appartement avec cave ou box', risque: 'Matelas stocké, cartons de linge', methode: 'Chambres d’abord, contrôle du stock ensuite', preparer: 'Dresser la liste de ce qui est descendu depuis six mois' },
      { l: 'Maison ancienne près de l’église', risque: 'Planchers, bas d’escalier, porte sous tenture', methode: '**Vapeur sèche** dans les joints de bois, froid sur la literie', preparer: 'Décrocher la tenture et la laisser dans la chambre' },
      { l: 'Logement de séjour de la zone d’activités', risque: 'Tête de lit fixe, penderie, valise', methode: 'Neige carbonique, unités mitoyennes examinées', preparer: 'Transmettre les dates d’arrivée et de départ' },
    ],
    fin: 'Au guichet, le premier tarif est de 290 € TTC, pour un studio ou un T1, avec deux passages. Le reste se chiffre gratuitement sur devis. La page [barème du traitement](/tarifs/punaises-de-lit) précise ce que nous prenons en compte.',
  },
  guide: {
    titre: 'Retour à l’expéditeur : le guide arcysien pour ne pas réceptionner de punaises de lit',
    intro: 'Un insecte qui ne vole pas voyage comme un pli : quelqu’un le poste sans le savoir, quelqu’un le reçoit sans l’ouvrir. Sept moments où un simple coup d’œil interrompt la distribution.',
    blocs: [
      {
        t: 'Deux studios deviennent un trois-pièces : quel lit garder ?',
        paras: [
          'Ils ont chacun leur cafetière, leur canapé, leur matelas. Ils emménagent ensemble à Bois-d’Arcy et découvrent que tout ne rentre pas. La discussion porte sur la couleur du tapis ; elle devrait commencer par la literie. Deux logements qui fusionnent, ce sont deux passés que l’on installe dans la même chambre.',
          'Faites une visite croisée avant le camion. Chacun inspecte **le lit de l’autre**, lampe en main, sans se vexer. Un regard neuf remarque la tache que l’on ne voyait plus. Posez-vous les mêmes questions : piqûres dans l’année, voyages, meuble chiné, voisin traité ? Si l’un des appartements est atteint, il se traite avant de se vider. Le bail court encore quelques semaines, profitez-en.',
          'Si tout va bien, gardez le couchage le plus facile à examiner. Un cadre à lattes, sans tissu agrafé, l’emporte sur un coffre capitonné, même plus élégant. Le second matelas servira peut-être aux amis ; emballez-le sous housse et notez la date de son dernier contrôle. Montez d’abord la chambre, laissez les cartons de linge dans le séjour, lavez ce qui touche la peau à 60 °C. Votre première nuit commune mérite des draps propres, et rien d’autre dans le lit que vous deux.',
        ],
      },
      {
        t: 'Rendre les clés sans laisser de mauvaise surprise au suivant',
        paras: [
          'Un locataire arcysien reste en moyenne 6,0 ans. Au moment de partir, il rebouche les trous, nettoie le four, relève le compteur. Il pense plus rarement à soulever le sommier. Or le départ est l’instant où tout bouge, et où une infestation discrète peut partir avec les meubles, rester dans les murs, ou faire les deux.',
          'Un mois avant la date, consacrez une soirée à chaque couchage. Si vous trouvez une trace, prévenez le bailleur aussitôt, photo à l’appui. Vous craignez d’être tenu pour responsable ? Un signalement daté vous protège mieux qu’un silence découvert après coup. **Le traitement des punaises de lit se fait logement meublé**, car le foyer se trouve là où l’on dormait. Un appartement vidé en catastrophe rend l’enquête plus longue.',
          'Comptez large : deux passages espacés de dix à quinze jours, puis un temps de surveillance. Placez le premier au moins trois semaines avant le déménagement. Emballez ensuite la literie contrôlée, gardez l’attestation dans votre sac et remettez-en une copie au propriétaire. Le jour de l’état des lieux, vous n’aurez rien à dissimuler. Et dans votre nouveau logement, vous ouvrirez vos cartons sans penser à autre chose qu’à la place du canapé.',
        ],
      },
      {
        t: 'La cave, le box, le garde-meuble : la poste restante des matelas',
        paras: [
          'Entre deux logements, on entrepose. Un matelas debout contre le mur du box, six cartons de couvertures, un fauteuil sous un drap. On les retrouvera au printemps. L’idée rassurante serait que rien ne survit dans une cave sans dormeur ; elle est fausse, puisqu’une punaise adulte peut tenir plusieurs mois sans se nourrir.',
          'La solution consiste à contrôler **avant de stocker**, quand l’objet est encore à la lumière d’une chambre. Inspectez les coutures, passez l’aspirateur sur le tissu, glissez le tout dans une housse fermée. Collez une étiquette : contenu, date, adresse d’origine, résultat du contrôle. Dans un an, vous serez reconnaissant à la personne méthodique que vous étiez.',
          'Au moment de récupérer vos affaires, ouvrez la housse dans la cave elle-même ou dans l’entrée, jamais sur le lit. Les cartons posés à côté de meubles inconnus, dans un espace partagé, demandent un regard de plus, surtout s’ils contiennent du linge. En cas de trace, refermez et laissez en place. Dites-nous ce que contient le stock et où il se trouve ; nous verrons avec vous comment l’inclure dans l’intervention du logement. Ne le dispersez pas chez trois amis pour faire de la place.',
        ],
      },
      {
        t: 'Vous entrez chaque jour dans les chambres des autres',
        paras: [
          'Aide à domicile, agent d’entretien, femme de chambre, intervenant dans une résidence : votre métier vous fait passer d’un lit à l’autre, dix fois par semaine ou dix fois par jour. Vous êtes parfois la première personne à voir une tache. Vous êtes aussi celle qui redoute d’en ramener une chez soi.',
          'Protégez votre sac d’abord. Il reste fermé, suspendu à une poignée ou posé sur un sol dur, à distance des couchages. Prévoyez une tenue de travail qui ne sert qu’à cela, changée avant de monter en voiture ou dès l’arrivée. **Elle passe à 60 °C, seule ou avec les serviettes.** En défaisant un lit, repliez le drap vers le centre plutôt que de le secouer, et regardez-le pendant que vous y êtes.',
          'Si vous trouvez un insecte, signalez-le à votre responsable ou à l’occupant, calmement, avec l’endroit précis. Vous n’accusez personne et vous rendez service à tous. Demandez ensuite quelle chambre sera fermée et quand le traitement aura lieu, afin d’organiser votre tournée. Employeurs, donnez à vos équipes le droit de prévenir sans se justifier : c’est votre meilleur outil. L’article [punaises de lit au travail](/blog/punaises-de-lit-au-travail) développe ces réflexes, et la page [professionnels](/professionnels) présente notre offre pour les établissements.',
        ],
      },
      {
        t: 'Le panier du chien, au pied du lit parental',
        paras: [
          'Il ronfle, il rêve, il fait partie de la chambre. Quand les boutons arrivent, on le regarde de travers et l’on pense aux puces. Le chien ne porte pas la punaise de lit, qui ne vit pas dans un pelage. Son panier, en revanche, est un coussin moelleux posé à un mètre d’un dormeur, avec des coutures et une doublure.',
          'Traitez-le comme un petit meuble. Retirez la housse et lavez-la à 60 °C, regardez le fond, l’envers, les poignées. Des points noirs dans une couture demandent une photo. Des grains sombres dans le poil, un animal qui se mord la base de la queue, orientent vers une autre piste, et l’avis d’un vétérinaire sera utile. **Une piqûre à la cheville ne raconte pas la même histoire qu’une ligne sur l’épaule**, même si aucune ne suffit à conclure.',
          'Le jour de l’intervention, installez votre compagnon dans une pièce épargnée, avec de l’eau et un vieux plaid propre. Prévenez-nous de sa présence dès le premier échange, ainsi que de celle d’un chat ou d’un aquarium. Le froid et la vapeur permettent de travailler sans déposer de produit sur ses affaires. Et s’il gratte à la porte, c’est qu’il aimerait superviser. Notre guide [gale ou punaises de lit](/blog/gale-ou-punaises-de-lit-difference) aide aussi à écarter une confusion chez l’humain.',
        ],
      },
      {
        t: 'Cartons récupérés, cartons conservés : lire l’adresse d’avant',
        paras: [
          'Dans une ville où un quart des ménages est arrivé depuis deux à quatre ans, les cartons circulent d’un foyer à l’autre. On les prend chez un collègue, on les rend à une voisine, on en garde dix « au cas où ». Le carton plat paraît innocent. Ses cannelures et ses rabats offrent cependant de bonnes cachettes, quand il a passé trois mois dans une chambre infestée.',
          'Demandez à quoi ils ont servi. De la vaisselle, des dossiers, des jouets de salon : prenez-les. Du linge de lit ou des affaires glissées sous un sommier : déclinez, ou inspectez chaque rabat à la lampe. **Un carton neuf coûte moins qu’une incertitude**, au moins pour la literie et les vêtements. Marquez la pièce d’origine en gros, sur deux faces, avant même de le remplir.',
          'À l’arrivée, videz d’abord ceux des chambres, sur un sol dégagé, et pliez-les au fur et à mesure pour les sortir du logement. Ne les rangez ni sous le lit ni au-dessus de l’armoire. Un colis de vêtements achetés à un particulier suit la même règle : ouverture sur la table, emballage évacué, contenu dirigé vers la machine à laver. Vous gagnerez de la place, et le jour où un doute surgira, votre recherche portera sur trois meubles plutôt que sur quarante boîtes muettes.',
        ],
      },
      {
        t: 'Après le traitement : retrouver une chambre où l’on dort',
        paras: [
          'L’insecte est parti, mais l’oreille reste tendue. On se réveille à quatre heures, on allume, on cherche. Le moindre grain de poussière devient suspect. Cette période existe, elle est banale, et personne n’en parle sur les forums où l’on compare les méthodes. Elle mérite un paragraphe.',
          'Remplacez la vigilance permanente par un rendez-vous. Choisissez un jour, le dimanche matin par exemple. Ce jour-là, et lui seul, vous regardez les coutures, les lattes et le drap clair. Vous notez « rien » ou vous prenez une photo. **Le reste de la semaine, la lampe reste dans le tiroir.** Au bout d’un mois environ, durée nécessaire à un œuf pour donner un adulte à température de chambre, la page est bien remplie de « rien ».',
          'Le traitement des punaises de lit est terminé : évitez de vaporiser des produits pour vous rassurer, ou de changer de lit une nuit sur deux. Vous brouilleriez les signes. Une marque nouvelle peut venir d’un moustique ou d’un frottement. Si le sommeil ne revient pas, parlez-en à un médecin, c’est un motif suffisant. Et si une vraie trace apparaît dans une pièce traitée, écrivez-nous : la garantie d’un an est là pour cela. Pour connaître le rythme habituel d’une guérison domestique, voyez [combien de temps il faut](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Suivi d’envoi : l’exemple type d’un traitement des punaises de lit à Bois-d’Arcy',
    intro: 'Imaginons un jeune couple dans un T3 du quartier est. Les deux matelas viennent de deux anciens studios ; celui de la chambre d’amis, stocké au box tout l’été, présente des points noirs.',
    etapes: [
      { t: 'Prise en charge', x: 'Une photo de la couture nous parvient au 07 68 07 72 19, par WhatsApp. Nous demandons quand le matelas est remonté du box et qui a dormi dessus.' },
      { t: 'Affranchissement', x: 'Le devis, gratuit, détaille la chambre d’amis, l’inspection de l’autre chambre et du box. Le couple connaît le prix avant de choisir son horaire.' },
      { t: 'Centre de tri', x: 'Le linge utile part à 60 °C. Les cartons encore pleins sont regroupés contre un mur du séjour, sans être déplacés vers la cave.' },
      { t: 'En cours de livraison', x: 'Premier passage : neige carbonique sur le matelas et le sommier, vapeur en plinthe. La chambre du couple est inspectée, le stock du box aussi.' },
      { t: 'Second passage du facteur', x: 'Il a lieu dix à quinze jours après et cible les larves écloses entre-temps. Aucun supplément : ce retour est compris.' },
      { t: 'Distribué', x: 'L’attestation est remise contre une poignée de main. La garantie d’un an débute ; le contrôle du dimanche dure, lui, un mois environ.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Bois-d’Arcy : six mentions à vérifier sur le bordereau',
    intro: 'On ne signe pas un reçu sans regarder le paquet, même un jour d’urgence. Avant de confier votre logement à une société de désinsectisation, lisez ces six lignes, sur notre devis comme sur un autre.',
    criteres: [
      { t: 'Expéditeur identifiable', x: 'Un nom d’entreprise, une adresse, un numéro où l’on décroche. Vous devrez pouvoir rappeler dans huit mois si la garantie doit jouer.' },
      { t: 'Montant affiché', x: 'Pas de prix « à voir sur place ». Le nôtre commence à **290 € TTC** pour un studio ou un T1, et le devis gratuit fixe les autres cas.' },
      { t: 'Contenu déclaré', x: 'Froid, vapeur, insecticide en renfort dans une fissure : chaque moyen est nommé, avec la raison de son emploi et la pièce concernée.' },
      { t: 'Personnel habilité', x: 'L’exterminateur présente son **Certibiocide** s’il applique un insecticide professionnel. Demandez-le dès l’entrée, c’est une question courante.' },
      { t: 'Double distribution', x: 'Les deux passages compris apparaissent avec leurs dates, à dix ou quinze jours d’écart. Un seul rendez-vous ne permet pas de contrôler l’éclosion des œufs.' },
      { t: 'Accusé de réception', x: 'Une attestation et une garantie d’un an, signées. Elles suivront votre dossier de location, de vente ou de copropriété.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles vivre dans une cave ou un box ?', a: 'Elles n’y trouvent pas de dormeur, mais un matelas ou un canapé infesté peut les y conduire, et un adulte jeûne plusieurs mois. Contrôlez donc la literie avant de la stocker, sous housse fermée et étiquetée. À la sortie, ouvrez-la sur place, loin des chambres. Si vous découvrez des points noirs, laissez l’objet au box et demandez-nous un avis.' },
    { q: 'Le panier de mon chien peut-il contenir des punaises de lit ?', a: 'Oui, s’il se trouve dans une chambre infestée, car ses coutures offrent un abri proche du lit. L’animal, lui, ne les porte pas dans son pelage. Lavez la housse à 60 °C, inspectez le fond et gardez le panier dans la même pièce jusqu’à la visite. Des grains noirs dans le poil font plutôt penser aux puces, à vérifier avec un vétérinaire.' },
    { q: 'Faut-il signaler des punaises de lit avant l’état des lieux de sortie ?', a: 'Oui, dès que vous avez une trace identifiable. Prévenez le bailleur par écrit, avec une photo et une date, sans attendre le dernier jour. Le traitement est plus efficace dans un logement encore meublé et demande deux passages espacés de dix à quinze jours. Conservez l’attestation : elle prouve que la situation a été prise en main avant votre départ.' },
    { q: 'Peut-on réutiliser des cartons de déménagement après une infestation ?', a: 'Mieux vaut éviter pour ceux qui étaient dans une chambre touchée. Les insectes peuvent se tenir dans les cannelures et sous les rabats. Fermez-les dans un sac avant de les jeter. Les cartons restés dans une cuisine ou un séjour sans couchage posent moins de difficulté, à condition d’être regardés à la lampe. Pour le linge et la literie, prenez du neuf.' },
    { q: 'Je fais des ménages : comment ne pas rapporter de punaises chez moi ?', a: 'Gardez votre sac fermé et loin des lits, portez une tenue réservée au travail et lavez-la à 60 °C. Changez-vous en arrivant, avant de vous asseoir sur votre canapé. Si vous voyez une trace chez un client, dites-le sans tarder et relevez l’emplacement. Une inspection hebdomadaire de votre propre matelas suffit ensuite à vous rassurer.' },
    { q: 'Combien de temps a-t-on peur après un traitement ?', a: 'Cela varie d’une personne à l’autre. Un contrôle fixe, une fois par semaine pendant un mois, aide à reprendre confiance, car il remplace les recherches nocturnes. Dormez dans votre lit, sur des draps clairs, sans ajouter de produit. Si l’inquiétude vous empêche de dormir durablement, un médecin peut vous accompagner. Pour toute trace réelle, notre garantie reste valable un an.' },
  ],
}
export default plus
