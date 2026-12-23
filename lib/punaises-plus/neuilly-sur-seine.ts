import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92051',
  signes: {
    titre: 'Punaises de lit à Neuilly-sur-Seine : où porter le regard dans un bel appartement',
    intro: 'Un décor soigné complique la recherche : tentures, passementerie, meubles à double fond. Six images, six endroits précis où braquer la lampe avant de déplacer quoi que ce soit.',
    items: [
      'Elle rampe, ne saute pas et ne vole pas. Sur une tête de lit capitonnée, écartez doucement les plis autour des boutons : un corps brun et plat y tient à l’aise.',
      'Pâles, à peine visibles sur un drap de lin écru. Tendez un carré de coton noir sous le bord du sommier et tapotez : les jeunes insectes s’y détachent nettement.',
      'De la taille d’une tête d’épingle, collés un par un ou en petits groupes. Le galon cousu le long d’un rideau ou d’une jupe de lit leur offre un abri continu.',
      'Le tissu boit la tache comme un buvard. Sur une **tenture murale**, elle forme un point sombre un peu flou, à hauteur d’oreiller, que l’on prend pour de l’usure.',
      'Des lésions en ligne ou en bouquet, visibles au réveil ou plusieurs jours après. Une réaction à une crème ou à une lessive leur ressemble : seul le lit départage.',
      'Sous la toile qui ferme le dessous d’un sommier tapissier, tout se mêle : mues, déjections, insectes vivants. Ne décousez rien, le technicien s’en charge.',
    ],
  },
  chiffres: {
    titre: 'Neuilly-sur-Seine en chiffres : qui dort où, et ce que cherchent les punaises de lit',
    intro: 'Une ville d’appartements, de personnes seules et de logements occupés par intermittence. Ces données officielles décrivent des lits et des habitudes, pas un nombre de foyers infestés.',
    lignes: [
      { i: 'Résidences secondaires et logements occasionnels', v: '3 647 en 2023', x: 'Un lit occupé trois semaines par an n’est surveillé par personne le reste du temps. Prévoyez un contrôle à chaque retour.' },
      { i: 'Même catégorie en 1982', v: '1 777', x: 'Le nombre de pied-à-terre a plus que doublé depuis, et avec lui celui des valises que l’on défait pour quelques nuits.' },
      { i: 'Ménages d’une seule personne', v: '13 036, soit 45,5 %', x: 'Sans autre dormeur pour confirmer les piqûres, l’hésitation dure. Une photo du matelas tranche plus vite qu’un avis de l’entourage.' },
      { i: 'Femmes vivant seules', v: '8 099, soit 28,3 % des ménages', x: 'Vous pouvez demander un créneau de votre choix, et la présence d’une amie ou du gardien pendant la visite.' },
      { i: 'Habitants de 80 ans ou plus', v: '4 854, soit 8,2 %', x: 'La peau marque parfois peu à cet âge. Le drap parle mieux que le bras : c’est lui que l’on regarde.' },
      { i: 'Logements achevés avant 1919', v: '5 153, soit 18,1 %', x: 'Corniches, lambris, doubles portes : le nombre de fentes compte plus que le nombre de mètres carrés.' },
      { i: 'Ménages logés gratuitement', v: '1 616, soit 5,6 %', x: 'Logement de famille, de fonction ou prêté : décidez dès le début qui appelle et qui règle le devis.' },
      { i: 'Ancienneté moyenne des locataires', v: '7,9 ans', x: 'Assez pour accumuler, pas assez pour connaître l’histoire de l’immeuble. Le gardien, lui, s’en souvient.' },
      { i: 'Hôtels au 1er janvier 2026', v: '7 hôtels, 336 chambres', x: 'Trois et quatre étoiles uniquement. Le confort d’une chambre ne protège pas du bagage de l’occupant précédent.' },
    ],
    note: 'Ces valeurs proviennent de l’Insee, recensement de 2023 et parc hôtelier 2026. Les données nationales sur l’insecte lui-même figurent dans notre [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Des Sablons à la Jatte : adapter le traitement des punaises de lit à chaque logement de Neuilly-sur-Seine',
    intro: 'Un salon de réception et une chambre sous les toits n’appellent ni le même matériel ni le même temps. Cherchez votre cas, puis la colonne qui vous concerne : la dernière est la seule à votre charge.',
    lignes: [
      { l: 'Appartement de réception aux Sablons', risque: 'Tête de lit tapissée, rideaux doublés, rainures de parquet', methode: '**Vapeur sèche** sur les bois, froid sur les étoffes', preparer: 'Mettre à l’abri les objets fragiles, laisser les rideaux en place' },
      { l: 'Pied-à-terre fermé une partie de l’année', risque: 'Matelas jamais retourné, placard à couvertures', methode: 'Inspection complète, puis cryogénie du couchage', preparer: 'Organiser l’accès, laisser le chauffage en marche' },
      { l: 'Chambre de service au dernier étage', risque: 'Lit d’angle, cloisons légères, pas-de-porte', methode: 'Protocole **mixte** si plusieurs chambres sont atteintes', preparer: 'Prévenir propriétaire et syndic le même jour' },
      { l: 'Maison ou hôtel particulier côté Saint-James', risque: 'Chambres d’enfants, lingerie, escalier de service', methode: 'Niveau par niveau, vapeur et neige carbonique', preparer: 'Établir la liste des couchages, personnel compris' },
      { l: 'Meublé loué à une entreprise', risque: 'Canapé-lit, literie de série, armoire à valises', methode: '**Neige carbonique**, attestation pour le gestionnaire', preparer: 'Retrouver les dates du dernier changement d’occupant' },
      { l: 'Appartement d’après-guerre près de Bineau', risque: 'Radiateurs, gaines, placards d’origine', methode: 'Vapeur le long des plinthes, barrière dans les fissures si besoin', preparer: 'Dégager trente centimètres devant les murs' },
    ],
    fin: 'Le studio et le T1 se traitent dès 290 € TTC. Pour quatre, cinq ou six pièces, le devis se fait gratuitement à partir de photos ; la page des [tarifs](/tarifs/punaises-de-lit) en donne la logique.',
  },
  guide: {
    titre: 'Punaises de lit à Neuilly-sur-Seine : guide pour décors délicats et emplois du temps compliqués',
    intro: 'Un propriétaire à l’étranger, une tenture de soie, une veilleuse qui dort au bout du couloir : sept cas où l’organisation compte à égalité avec la technique.',
    blocs: [
      {
        t: 'Vous vivez à l’étranger, votre locataire vous écrit : conduire l’affaire à distance',
        paras: [
          'Le message arrive avec six heures de décalage et trois photos floues. Première réponse à donner : merci. Un locataire remercié signale la suite, un locataire soupçonné se tait. Demandez-lui un cliché net de l’insecte à côté d’une pièce, un autre du matelas, et la date des premiers boutons. Vous aurez de quoi obtenir un devis le lendemain, sans prendre l’avion. Sa liste de voisins gênés, s’il en connaît, complétera utilement l’envoi.',
          'En France, le bailleur doit un logement exempt de nuisibles (loi du 6 juillet 1989, article 6). Inutile donc de chercher un coupable avant d’agir. Désignez une seule personne pour ouvrir la porte, régler les questions et recevoir l’attestation : une sœur, un gestionnaire, le gardien s’il accepte. Trois interlocuteurs font perdre plus de jours que la distance. Fixez aussi un horaire d’appel commun : un quart d’heure par semaine évite trente messages.',
          'Nous vous envoyons le prix par écrit, puis les dates des **deux passages**. Le locataire reçoit de son côté la liste de préparation, celle de [notre page dédiée](/blog/preparer-logement-traitement-punaises-de-lit). Conservez l’ensemble avec le bail. Si vous revendez ou relouez un jour, ce dossier montrera que le problème a été pris au sérieux, daté et refermé.',
        ],
      },
      {
        t: 'La tête de lit capitonnée, ou l’art de cacher derrière un bouton',
        paras: [
          'Douze boutons, des plis en losange, une mousse épaisse agrafée sur un panneau : difficile d’imaginer meilleur refuge à vingt centimètres d’un visage. L’insecte ne creuse pas la mousse, il se glisse dessous, entre le tissu et le bois. Le devant peut paraître impeccable. Le dos, plaqué au mur, raconte une autre histoire. C’est lui qu’il faut voir, et personne ne le regarde jamais.',
          'Avant toute chose, regardez comment elle tient. Vissée au sommier, elle s’incline ; accrochée au mur, elle se soulève. Dans les deux cas, faites-le à deux, lentement, en glissant un drap clair au sol. Des grains noirs autour des agrafes suffisent à justifier un appel. Ne passez pas l’aspirateur brosse dans les plis : vous disperseriez ce que vous cherchez. Prenez une image de chaque angle, puis reposez l’ensemble tel quel.',
          'Le traitement combine ici le froid sur l’étoffe et la vapeur sur l’ossature. Nous avons raconté [un cas de tête de lit traitée au froid](/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16), dans l’arrondissement voisin. Une housse amovible ou un modèle à panneau lisse rendra ensuite la surveillance plus simple, si vous envisagez un jour de la remplacer. La jeter trop vite serait dommage : un panneau de qualité se garde, une fois les deux visites terminées.',
        ],
      },
      {
        t: 'Tissu tendu, doubles rideaux, ciel de lit : quand les murs sont habillés',
        paras: [
          'Une étoffe tendue sur des tasseaux laisse un vide d’un doigt entre elle et la cloison. La poussière s’y dépose, et parfois l’insecte. La zone à examiner n’est pas toute la pièce : elle se limite au pourtour du lit, du sol jusqu’à la hauteur d’un dormeur assis. Suivez le galon avec l’ongle, éclairez les angles, notez les décollements. Une épingle piquée à chaque endroit douteux guidera le technicien.',
          'Les doubles rideaux posent une autre question, celle du poids. On les décroche rarement, et l’ourlet traîne sur le parquet, à portée de tout ce qui marche. Relevez-les sur une chaise dès maintenant, sans les secouer. Un pressing peut les prendre en charge s’il est prévenu ; à défaut, le technicien traite les plis bas à la neige carbonique, sur leur tringle.',
          'La [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) convient au bois et aux joints, moins à une soie ancienne. C’est pourquoi nous demandons une photo du tissu avec son étiquette, quand elle existe, et un essai sur une partie cachée. Rien n’oblige à dégarnir un mur entier : un foyer se repère, se délimite, puis se traite. Les lés sains restent tranquilles. Même raisonnement pour un ciel de lit : on contrôle les attaches et les coulisses, on ne démonte que si une trace l’exige.',
        ],
      },
      {
        t: 'Une personne veille la nuit : n’oubliez pas le second lit de l’appartement',
        paras: [
          'Dans certains foyers âgés, quelqu’un dort sur place : une auxiliaire, une petite-fille, une dame de compagnie. Son couchage est modeste, un divan au bureau, un lit pliant ouvert à vingt-deux heures et refermé à sept. Il échappe aux inspections parce que personne ne le considère comme une chambre. L’insecte, lui, ne fait pas cette distinction. Un dormeur vaut un dormeur, qu’il occupe un lit à colonnes ou une toile sur pieds.',
          'Demandez-lui, en tête-à-tête, si elle a des démangeaisons. Certaines n’osent rien dire, par peur d’être tenues pour responsables. Précisez que la punaise suit les bagages de chacun et que la propreté n’entre pas en jeu. Son lit à elle sera inspecté avec le même soin, et son sac rangé dans une housse propre pendant la durée du suivi.',
          'Pour la personne aidée, nous avançons par étapes : le fauteuil d’abord, le lit ensuite, une pause au salon si nécessaire. Le froid et la vapeur évitent d’introduire un produit dans la chambre. Laissez une lampe et un drap blanc à disposition de la veilleuse, qui pourra vérifier la literie chaque matin en la refaisant : deux minutes, sans matériel particulier. Un cahier posé dans la cuisine permet aux intervenants de se transmettre l’information d’un jour à l’autre.',
        ],
      },
      {
        t: 'Logement payé par l’employeur : trois signatures, un seul matelas',
        paras: [
          'Une société loue, un cadre occupe, un propriétaire encaisse. Quand des punaises apparaissent, chacun regarde l’autre. L’occupant doit d’abord écrire à celui dont il dépend, son service du personnel ou l’agence, avec des images et une date. Le locataire en titre transmet au bailleur, à qui revient l’obligation de fournir un logement décent. Une copie à chacun, le même jour, évite que le dossier dorme dans une boîte de réception.',
          'Pendant que les courriers circulent, la vie continue. Ne changez pas de chambre, ne partez pas à l’hôtel avec la même valise ouverte, ne donnez pas vos chemises au voisin de bureau. Lavez à 60 °C, séchez à chaud, et gardez vos affaires de travail dans une pièce où personne ne dort. Un déplacement professionnel prévu dans la semaine ? Partez avec un bagage vidé et inspecté. Vos collègues n’ont rien à craindre d’une poignée de main ni d’une réunion.',
          'Côté gestionnaire, la bonne pratique consiste à faire contrôler le logement entre deux contrats, comme on relève un compteur. Notre attestation porte une date, des pièces et une méthode, ce qui clôt les discussions. Pour plusieurs appartements, voyez l’espace [professionnels](/professionnels) : un interlocuteur unique y simplifie les rendez-vous.',
        ],
      },
      {
        t: 'Déménagement avec emballage : surveillez aussi ce qui protège vos meubles',
        paras: [
          'Des professionnels emballent la vaisselle, démontent l’armoire, enveloppent la commode dans d’épaisses couvertures. Ces protections ont servi la veille chez quelqu’un d’autre. La probabilité d’un passager reste faible, mais la question se pose poliment : demandez un film neuf autour de la literie et des sièges rembourrés, et des housses à usage unique pour les matelas. Un chef d’équipe habitué ne s’en étonnera pas.',
          'Le garde-meuble mérite la même attention. Si vos affaires y passent quelques mois pendant des travaux, faites entreposer les lits et canapés sous emballage scellé, avec la date écrite dessus. Au retour, ouvrez-les dans une seule pièce, en plein jour, avant de les répartir. Vous limiterez ainsi un éventuel problème à quelques mètres carrés de parquet. Le reste de l’appartement, fraîchement repeint, restera hors de cause.',
          'Une chambre était touchée dans l’ancien appartement ? Le traitement passe avant le camion, sans exception. Emballer une colonie la transporte, rien de plus. Nous remettons une attestation que vous pouvez montrer au transporteur. Dans le logement d’arrivée, laissez les meubles à distance des murs les premières semaines : les plinthes restent visibles et la surveillance devient facile.',
        ],
      },
      {
        t: 'Le palier, l’ascenseur, le gardien : la discrétion se prépare la veille',
        paras: [
          'On craint le regard du voisin plus que la piqûre. La meilleure protection consiste à limiter les allées et venues : pas de matelas dans l’ascenseur, pas de sacs entassés devant la porte. Tout se passe à l’intérieur. Dites-nous si l’immeuble impose un escalier de service, un code qui change ou des horaires pour le matériel ; nous nous y plions. Un sac d’aspirateur ou un drap souillé descend emballé, en une fois, jamais laissé au local.',
          'Le véhicule discret s’obtient sur simple demande. Le gardien peut savoir qu’un artisan est attendu sans connaître le motif, si vous préférez. En revanche, le **syndic** doit être informé quand l’insecte a été trouvé près d’une gaine ou dans plusieurs lots : un silence de quelques semaines donne à la colonie le temps de changer d’étage.',
          'Prévoyez enfin votre propre emploi du temps. Un grand appartement demande plusieurs heures de présence, ou une personne de confiance munie des consignes. Les animaux et les enfants passent la matinée ailleurs, plus pour leur confort que par obligation. Tapis roulés, dessus-de-lit retiré, bijoux et papiers rangés : ces gestes vous rassurent et libèrent l’accès. À la fin, il ne reste ni odeur persistante ni flaque, seulement un parquet à remettre en ordre.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Neuilly-sur-Seine : le fil des semaines pour un cinq-pièces',
    intro: 'Situation type : un couple, une fille étudiante, une chambre d’amis où un cousin vient de passer dix jours. Les piqûres commencent après son départ.',
    etapes: [
      { t: 'Le constat', x: 'Un drap taché dans la chambre d’amis. On ferme la porte, on ne transporte rien et l’on envoie deux clichés au 07 68 07 72 19.' },
      { t: 'L’évaluation', x: 'Surface, tissus fragiles, accès à l’immeuble : nos questions sont précises. Le devis gratuit suit, avec un prix connu avant la visite.' },
      { t: 'Le vestiaire', x: 'Le linge lavable part en machine à 60 °C. [Laines et soieries](/blog/traiter-vetements-punaises-de-lit) attendent dans des sacs étiquetés, sans quitter la pièce concernée.' },
      { t: 'La première visite', x: 'La chambre d’amis est traitée en entier, les deux autres sont inspectées. Chaque meuble retrouve sa place avant notre départ. Chaque meuble retrouve sa place avant notre départ, et vous dormez chez vous.' },
      { t: 'La visite de contrôle', x: 'Entre dix et quinze jours après, le technicien reprend coutures, lattes et plinthes. Les larves nées dans l’intervalle sont détruites.' },
      { t: 'La veille d’un an', x: 'L’attestation est envoyée à la personne de votre choix. Pendant douze mois, une nouvelle trace dans une pièce traitée nous fait revenir.' },
    ],
  },
  choisir: {
    titre: 'Quelle société choisir contre les punaises de lit à Neuilly-sur-Seine ? Six exigences légitimes',
    intro: 'Un intérieur de valeur autorise des questions pointues. Une société de désinsectisation sérieuse y répond avant d’entrer, la nôtre aussi.',
    criteres: [
      { t: 'Le soin porté aux matières', x: 'Que se passe-t-il sur une cire, un velours, une dorure ? La réponse doit distinguer le froid, la vapeur et l’insecticide, matière par matière.' },
      { t: 'Le nom des pièces traitées', x: 'Un forfait vague cache des surprises. Exigez la liste des pièces, le nombre de couchages et le total écrit. Un traitement des punaises de lit se chiffre après des questions, pas après un silence.' },
      { t: 'La discrétion, noir sur blanc', x: 'Véhicule discret, horaires, destinataire de l’attestation : ces détails se règlent à la commande, pas sur le palier. Pour un logement occupé la nuit par un nourrisson ou un aîné, signalez l’**urgence** au même moment.' },
      { t: 'L’habilitation', x: 'L’exterminateur qui emploie un produit professionnel détient un **Certibiocide**. Demandez à le voir, c’est votre droit.' },
      { t: 'Deux visites, une facture', x: 'Le second passage fait partie du traitement des punaises de lit. Chez nous il est compris, quel que soit le nombre de chambres.' },
      { t: 'Une garantie qui engage', x: 'Un an, par écrit, sur les pièces traitées. Lisez aussi ce qui est attendu de vous, notamment la préparation du linge.' },
    ],
  },
  faq: [
    { q: 'Peut-on traiter mon appartement de Neuilly pendant que je suis à l’étranger ?', a: 'Oui, si une personne de confiance ouvre la porte et suit les consignes de préparation. Nous échangeons avec vous par WhatsApp : photos, devis, dates des deux visites, puis attestation. Indiquez-nous simplement qui détient les clés et s’il faut prévenir le gardien. Le règlement et les échanges peuvent rester entre vos mains.' },
    { q: 'Une tête de lit capitonnée infestée est-elle récupérable ?', a: 'Oui, dans bien des cas. Le froid agit sur le tissu et les plis, la vapeur sur le cadre en bois et les agrafes. Il faut accéder au dos, donc la décoller du mur avec le technicien. Si la mousse est déchirée ou l’infestation très ancienne, nous vous le disons franchement avant de commencer.' },
    { q: 'Les punaises de lit montent-elles dans les rideaux ?', a: 'Cela arrive quand le rideau touche le lit ou le sol tout près de lui. Elles gagnent alors l’ourlet, les fronces et parfois la tringle. Relevez l’étoffe sans la secouer, puis inspectez le bas sur une cinquantaine de centimètres. Loin d’un couchage, un rideau n’a que peu d’intérêt pour elles.' },
    { q: 'Mon employeur loue mon logement : à qui signaler des punaises de lit ?', a: 'Écrivez d’abord à votre employeur ou à l’agence qui gère le contrat, photos à l’appui. Le titulaire du bail prévient ensuite le propriétaire, tenu de fournir un logement exempt de nuisibles. En cas de blocage, le 0806 706 806 renseigne les occupants. N’attendez pas la réponse pour laver le linge à 60 °C.' },
    { q: 'Les couvertures d’un déménageur peuvent-elles apporter des punaises ?', a: 'Le risque existe, même s’il reste limité, car ces protections passent d’un foyer à l’autre. Demandez un film neuf pour les matelas, les sommiers et les fauteuils. À l’arrivée, inspectez les coutures avant de placer les meubles contre les murs. Un matelas déjà infesté, lui, se traite avant le départ du camion.' },
    { q: 'Que faire en urgence avant l’arrivée d’invités à Neuilly-sur-Seine ?', a: 'Reportez leur nuit chez vous, même si la chambre paraît propre, et appelez-nous pour connaître le premier créneau. Installer un matelas au salon étendrait le problème. Recevez-les à dîner plutôt qu’à dormir : leurs manteaux restent dans l’entrée, sur une patère, et personne ne repart avec un insecte dans son sac de voyage.' },
  ],
}
export default plus
