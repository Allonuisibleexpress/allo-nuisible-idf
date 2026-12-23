import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75119',
  signes: {
    titre: 'Paris 19e : où repérer les punaises de lit dans une chambre d’enfants, une tour ou un salon',
    intro: 'Trois lits dans douze mètres carrés, un canapé qui sert toutes les nuits, une mezzanine d’étudiant : le 19e a des chambres de toutes les formes. Regardez d’abord les coins où la main ne passe jamais.',
    items: [
      'Sa longueur, 5 à 7 mm, la rend visible à l’œil nu. Sur un lit superposé des **Orgues de Flandre**, inspectez le creux où l’échelle s’accroche au montant.',
      'Claires comme une rognure d’ongle, elles échappent au regard sur un drap blanc. Glissez une feuille noire sous le matelas, tapotez le cadre, puis observez la feuille.',
      'Une ponte ressemble à un collier défait. Cherchez-la dans les encoches d’un lit en kit, sous les bouchons de plastique qui cachent les vis.',
      'Un feutre indélébile qui aurait goutté près du dormeur. Sur la housse d’un convertible de **Pont-de-Flandre**, ces points suivent le cordon de couture du dossier.',
      'Des enfants d’une même chambre ne réagissent pas pareil. Notez les prénoms et les dates : cela oriente vers le bon étage du lit.',
      'Voilà ce que donne un foyer installé. Ne retirez pas le matelas pour le secouer au balcon ; les voisins du dessous n’ont rien demandé.',
    ],
  },
  chiffres: {
    titre: 'Un arrondissement de familles et de longs baux : le 19e, l’Insee et les punaises de lit',
    intro: 'Ici, on s’installe pour longtemps, et l’on grandit à plusieurs dans la même chambre. Ces neuf données décrivent des foyers et des immeubles ; à nous d’en tirer des gestes.',
    lignes: [
      { i: 'Ménages présents depuis dix ans ou plus', v: '42 888, soit 49,1 %', x: 'Près de la moitié des foyers. Une punaise y entre moins par un déménagement que par une valise, un invité ou un meuble.' },
      { i: 'Emménagés depuis moins de deux ans', v: '9 967, soit 11,4 %', x: 'Peu d’arrivées, donc une occasion de se parler : saluez le nouveau voisin et indiquez-lui le numéro du gardien.' },
      { i: 'Couples avec enfants', v: '17 125, soit 19,5 % des ménages', x: 'Un cinquième des foyers environ, avec des lits que l’on se prête au moindre cauchemar.' },
      { i: 'Enfants de moins de 15 ans', v: '27 056, soit 15,1 % des habitants', x: 'Cartables, doudous et duvets sont à compter parmi les objets à contrôler, au même titre que le sommier.' },
      { i: 'Familles monoparentales', v: '9 706, soit 11,1 %', x: 'Le parent dort parfois au séjour. Son canapé est un lit à part entière et doit figurer sur le devis.' },
      { i: 'Logements HLM', v: '28 743, soit 32,9 %', x: 'En moyenne, on y reste 18,4 ans. Un changement d’appartement se fait dans le même parc, avec les mêmes meubles.' },
      { i: 'Construits de 1971 à 1990', v: '28 229, soit 32,6 %', x: 'Tours et barres de cette époque ont des colonnes longues : on inspecte dans le sens de la hauteur.' },
      { i: 'Construits de 2006 à 2020', v: '6 023, soit 7,0 %', x: 'Isolants, doublages et boîtiers étanches limitent les passages, sans protéger d’un canapé d’occasion.' },
      { i: 'Trois-pièces', v: '24 048, soit 27,5 %', x: 'Deux chambres pour quatre ou cinq personnes : un traitement partiel n’y a pas de sens.' },
    ],
    note: 'Données de l’Insee issues du recensement 2023. Elles éclairent la façon d’habiter le 19e, pas le nombre de foyers touchés par l’insecte. Pour mesurer le phénomène français et ses coûts, lisez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'De la maison à la barre : quel traitement contre les punaises de lit pour votre adresse du 19e',
    intro: 'Le nombre de dormeurs compte ici plus que la surface. Nous avons donc classé ces situations selon les lits qu’elles contiennent.',
    lignes: [
      { l: 'Chambre à trois enfants, avenue de Flandre', risque: 'Lit superposé, tiroir-lit, sac de sport', methode: '**Cryogénie** sur tous les couchages, vapeur au sol', preparer: 'Donner un sac de couleur à chaque enfant' },
      { l: 'Séjour avec convertible quotidien', risque: 'Mécanisme, coffre, coussins du dossier', methode: 'Canapé ouvert et traité comme une literie complète', preparer: 'Vider le coffre, laisser le canapé déplié' },
      { l: 'Petite maison de la Mouzaïa', risque: 'Escalier étroit, chambre basse, coussins de jardin rentrés', methode: '**Vapeur sèche** marche par marche, froid sur les lits', preparer: 'Regrouper les coussins d’extérieur dans un sac fermé' },
      { l: 'Appartement en tour, place des Fêtes', risque: 'Cloison commune, gaine, rideaux épais', methode: 'Protocole **mixte**, contrôle vertical avec le bailleur', preparer: 'Noter la lettre de l’escalier et l’étage' },
      { l: 'Chambre louée à un étudiant', risque: 'Bagages à chaque rentrée, literie qui sert depuis des années', methode: 'Froid sur le lit, contrôle de la chambre voisine', preparer: 'Prévenir l’occupant et libérer le tour du lit' },
      { l: 'Résidence près du bassin de la Villette', risque: 'Lit-coffre, placard intégré, boîtier électrique', methode: 'Neige carbonique dans les jonctions et sur la literie', preparer: 'Prévenir le syndic, laisser l’accès aux prises' },
    ],
    fin: 'Le studio et le T1 débutent à 290 € TTC, avec deux passages compris. Le traitement des punaises de lit se chiffre ensuite au cas par cas. Une grande famille, une maison ou une chambre louée : décrivez le nombre de couchages, joignez des photos, et le devis gratuit suit. Nos [tarifs détaillés](/tarifs/punaises-de-lit) indiquent ce qui fait varier le prix.',
  },
  guide: {
    titre: 'Grandir, recevoir, échanger, naviguer : le 19e au jour le jour, sans punaises de lit',
    intro: 'Le quotidien d’un arrondissement familial ne ressemble pas à celui d’un quartier d’hôtels. Le risque y est plus rare, mais il touche plus de monde à la fois. Sept conseils pour les foyers bien remplis.',
    blocs: [
      {
        t: 'Trois enfants, une chambre : le lit du haut raconte autre chose que le lit du bas',
        paras: [
          'L’aîné dort en haut, la cadette en bas, le petit dans le tiroir. Quand les boutons arrivent, on traite les trois comme un seul cas. Or le lit superposé est un immeuble en réduction, avec ses étages et ses raccourcis. L’échelle, les glissières et les barres de sécurité relient les dormeurs mieux qu’un couloir.',
          'Démarrez par le niveau du premier enfant piqué. Retirez le matelas, passez la lampe sur chaque trou de vis, regardez sous la planche. Puis descendez. Les autocollants, les guirlandes et les **peluches coincées contre le mur** forment un décor que l’on n’ose plus toucher ; décrochez-les une fois par saison. Laissez aux enfants un rôle utile, par exemple compter les lattes ou tenir le sac.',
          'Pendant le traitement des punaises de lit, gardez chacun à sa place. Rapatrier le petit dans le lit des parents part d’un bon sentiment et ouvre une troisième chambre à l’insecte. Expliquez avec des mots justes : une bestiole qui pique, qui ne transmet pas de maladie connue, et un technicien qui vient l’enlever. Un doudou peut passer 72 heures au congélateur à −20 °C, à condition d’annoncer clairement la date de son retour.',
        ],
      },
      {
        t: 'Dormir au salon toute l’année : le canapé du parent solo',
        paras: [
          'Pour offrir une chambre à son enfant, un parent déplie le convertible chaque soir. L’Insee compte 9 706 familles monoparentales dans l’arrondissement. Pour celles et ceux qui ont fait ce choix, le salon est la chambre principale, même si le bail et les plans disent le contraire. Annoncez-le dès l’appel, sinon l’essentiel sera oublié.',
          'Un canapé-lit cumule les cachettes : ressorts, charnières, coffre, ourlets, tissu agrafé sous l’assise. Une fois par mois, dépliez-le **en plein jour**, sans matelas si possible, et suivez les tubes à la lampe. Le plaid décoratif passe à la machine en même temps que les draps. Reculez l’ensemble du mur de quelques centimètres ; la prise derrière le dossier redeviendra visible.',
          'L’accès à l’argent et au temps compte aussi. Si vous êtes locataire, la charge du traitement revient au propriétaire, écrivez-lui avant d’acheter quoi que ce soit. Pour la préparation, visez l’indispensable : linge de lit, vêtements de la semaine, coffre vidé. Nous pouvons venir un samedi ou en soirée, au même prix. D’autres repères sur ce meuble figurent dans [punaises et canapé](/blog/punaises-de-lit-canape).',
        ],
      },
      {
        t: 'Une chambre louée à un étudiant : deux trousseaux, un même couloir',
        paras: [
          'Vous louez la pièce du fond à une jeune femme qui étudie la musique. Elle rentre chez ses parents un week-end sur deux, avec un sac, un étui d’instrument et du linge plié par sa mère. Vous partagez la cuisine, la salle de bains et sept mètres de couloir. La punaise de lit, elle, ne lit pas le bail : une valise posée contre la cloison suffit pour que l’histoire concerne les deux chambres.',
          'Mettez-vous d’accord dès l’arrivée, avant qu’il y ait un problème. **Chacun regarde son lit le premier dimanche du mois** et dit ce qu’il a vu, même si ce n’est rien. L’étui d’instrument a droit au même examen que la valise : velours intérieur, charnières, poche des partitions. En cas de trace, une photo circule entre vous deux, puis chez nous. On ne vide pas la pièce en cachette, on ne propose pas le canapé du salon pour la nuit.',
          'Le jour de la visite, nous contrôlons les deux chambres, même si une seule personne est piquée. Prévoyez qui sera présent et qui garde les affaires propres. Côté argent, relisez le contrat et parlez-en calmement : un logement loué doit être remis en bon état, et la date des premières traces aide à y voir clair. Le devis gratuit peut distinguer chaque pièce. Après le second passage, une housse claire sur chaque matelas rendra la surveillance facile, pour elle comme pour vous.',
        ],
      },
      {
        t: 'L’amicale des locataires : six personnes qui font gagner un mois',
        paras: [
          'Dans une grande résidence, chacun appelle le même numéro, attend, et croit être seul. Une amicale, même modeste, change la musique. Elle réunit les signalements, les classe par escalier et écrit une lettre unique. Le bailleur reçoit une demande claire, au lieu de vingt messages dont trois sans adresse.',
          'Préparez une réunion courte, au pied de l’immeuble ou dans la salle commune. Montrez un insecte agrandi, distinguez-le d’une blatte, rappelez que la propreté n’y est pour rien. Désignez **un référent par cage d’escalier**, qui ne collecte que l’utile : présence de traces, date, souhait d’être rappelé. Aucune liste nominative ne circule. Demandez ensuite au bailleur un calendrier écrit, avec le nom de l’entreprise.',
          'Le jour des visites, l’amicale rend un service concret. Elle rappelle l’heure la veille, garde un enfant dix minutes, accompagne une voisine qui comprend mal les consignes. Après le second passage, elle recueille les retours, bons ou mauvais. Si le dossier s’enlise, le 0806 706 806 informe sur les droits de chacun. Un traitement des punaises de lit réussit mieux quand les portes s’ouvrent toutes le même matin.',
        ],
      },
      {
        t: 'Changer de logement social sans changer de problème',
        paras: [
          'Un quatrième enfant, une séparation, une difficulté à marcher : on obtient enfin un autre appartement, parfois dans la même rue. L’ancien était connu, le nouveau est une page à écrire. Entre les deux, il y a un camion, des amis, et tous les meubles accumulés pendant dix-huit ans. C’est le bon moment pour faire deux listes, ce qui part et ce qui s’arrête là.',
          'À l’état des lieux d’entrée, demandez à voir la chambre volets ouverts. Éclairez les angles bas, les tringles, l’intérieur du placard. Si vous découvrez des points noirs, faites-les **inscrire sur le document** avant de signer. À la sortie de l’ancien logement, jouez franc jeu : un signalement tardif retombera sur la famille qui prendra votre place.',
          'Si l’ancien appartement est infesté, le traitement des punaises de lit passe avant les cartons, et le bailleur doit le savoir pour ajuster la date des clés. Demandez un court délai plutôt que d’ouvrir un second chantier. Les amis qui portent les meubles méritent d’être prévenus, tout comme le loueur du véhicule. Le jour venu, montez les lits en premier, housses fermées, et gardez les cartons de la chambre sur le côté pendant une semaine.',
        ],
      },
      {
        t: 'Le trousseau de juillet : un duvet, un sac, une liste au dos du couvercle',
        paras: [
          'Colonie, centre de loisirs, stage de voile, séjour chez les grands-parents : en juillet, les enfants du 19e dorment ailleurs. La liste du trousseau mentionne la casquette et la crème solaire. Ajoutez une ligne pour le retour : ce qui se lave, ce qui se congèle, ce qui s’éclaire. Collez-la dans le couvercle de la valise, l’enfant la lira avant vous.',
          'Marquez les affaires, car des sacs semblables s’échangent sans malice. Préférez une valise rigide à un sac de toile, et glissez **deux grands sacs plastique** pour séparer le propre du porté. Dites à l’animateur que vous souhaitez être averti en cas de piqûres dans le groupe. Cette demande est banale, elle rassure même l’équipe.',
          'Le soir du retour, l’embrassade d’abord, la machine ensuite. Tout ce qui supporte 60 °C y va sans tri savant. Le duvet se retourne comme une chaussette, coutures vers la lumière, avant de partir au lavage ou au congélateur. La valise vide passe la nuit dans la baignoire. Regardez le lit de l’enfant une fois par semaine pendant un mois, sans en faire une cérémonie. Pour reconnaître un bouton d’un autre, notre comparatif [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) tient en quelques lignes.',
        ],
      },
      {
        t: 'Hamac, coussins, transat : ce que le jardin de poche renvoie dans la chambre',
        paras: [
          'Une maison de la Mouzaïa, un balcon des Buttes, une terrasse partagée : dès avril, les textiles sortent. On y fait la sieste, on y laisse le plaid, puis l’on rentre tout en vrac à la première averse. L’insecte des massifs ne pique pas l’homme et ne s’installe pas au lit. Le coussin d’extérieur, lui, passe l’hiver dans la chambre d’amis, contre le matelas.',
          'Rompez cette proximité. Un coffre étanche pour l’extérieur, une armoire pour l’intérieur, et **aucun échange entre les deux** sans lavage. Le hamac acheté d’occasion se traite comme un drap. Les vieux coussins de banquette dont la mousse s’effrite n’ont plus rien à offrir, sauf des cachettes ; remplacez-les par des galettes déhoussables.',
          'Dans une petite maison, profitez du changement de saison pour monter voir la pièce du haut. Ouvrez le lit pliant, retournez la descente de lit, passez la lampe sur la première et la dernière marche. Dix minutes en octobre, dix en avril. Si vous trouvez une punaise verte ou brune en forme de bouclier, rendez-lui sa liberté : notre page sur les [punaises des bois](/blog/punaises-des-bois-maison) explique qui elle est.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Une famille du 19e contre les punaises de lit : l’emploi du temps, page après page',
    intro: 'Imaginons la scène : un trois-pièces au neuvième étage, avenue de Flandre, une mère, trois enfants, un convertible au séjour et un bailleur social.',
    etapes: [
      { t: 'Page 1, l’alerte', x: 'L’aînée trouve des points noirs près de l’échelle du lit. La mère prend trois photos, note la date et ne change personne de chambre.' },
      { t: 'Page 2, les courriers', x: 'Un message au bailleur, un autre pour nous. Le devis gratuit compte quatre couchages, canapé compris, avec un prix fixé d’avance.' },
      { t: 'Page 3, les sacs', x: 'Un sac par enfant, une couleur, un cycle à 60 °C. Les cahiers restent sur le bureau, les jouets durs sont essuyés.' },
      { t: 'Page 4, la visite', x: 'Le lit superposé est démonté en partie, le convertible ouvert. Froid sur les matelas et la toile, vapeur le long des murs.' },
      { t: 'Page 5, la contre-visite', x: 'Deux semaines plus tard au plus, chaque niveau du lit est repris. Le bailleur reçoit la liste des logements contigus à contrôler.' },
      { t: 'Page 6, la routine', x: 'Attestation dans le carnet de famille, coup de lampe le premier samedi du mois, garantie pendant un an sur les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Paris 19e : choisir une entreprise quand on vit à quatre ou cinq',
    intro: 'Avec des enfants, un traitement mal organisé coûte des journées. Vérifiez donc le sérieux du professionnel, mais aussi sa capacité à travailler dans un logement habité.',
    criteres: [
      { t: 'Il compte les lits, pas seulement les mètres', x: 'Un bon devis cite chaque couchage, canapé et tiroir-lit compris. Méfiez-vous d’un prix donné sans aucune question sur les dormeurs.' },
      { t: 'Il annonce le montant', x: 'Avant de venir, par écrit. Le studio ou le T1 commence à **290 € TTC** ; un logement familial fait l’objet d’un calcul gratuit.' },
      { t: 'Il parle des enfants', x: 'Âge, asthme, allergie, doudou : l’exterminateur qui pose ces questions choisira une méthode à sec près des lits quand elle suffit.' },
      { t: 'Il sait travailler avec un bailleur', x: 'Une société de désinsectisation rodée au parc social fournit devis, compte rendu et liste des logements voisins dans un format exploitable.' },
      { t: 'Il est certifié', x: 'Le **Certibiocide** est exigé pour les insecticides professionnels. Une photo du certificat, envoyée avant la visite, suffit.' },
      { t: 'Il revient et il s’engage', x: 'Second passage compris, attestation, garantie d’un an. Demandez aussi qui appeler si un enfant est de nouveau piqué.' },
    ],
  },
  faq: [
    { q: 'Un lit superposé doit-il être jeté après une infestation ?', a: 'Non, sauf s’il est cassé ou en bois très fendu. Il se démonte en partie, puis se traite au froid et à la vapeur, trou par trou. Gardez les vis dans un bocal fermé et n’emmenez aucune pièce dans une autre chambre. Après le second passage, revissez l’ensemble et laissez un espace entre le lit et le mur.' },
    { q: 'Je loue une chambre de mon appartement : faut-il traiter tout le logement ?', a: 'Pas forcément. Nous inspectons la chambre louée, la vôtre et le canapé, puis nous traitons les pièces où nous trouvons des traces. Le couloir et la cuisine sont contrôlés sans être traités par principe. Gardez chacun votre lit jusqu’au passage du technicien : dormir ailleurs déplacerait les insectes.' },
    { q: 'Que dire à mon enfant de six ans qui a peur des punaises ?', a: 'Dites-lui la vérité, en peu de mots : ce sont de petits insectes qui piquent, ils ne donnent pas de maladie connue et quelqu’un va s’en occuper. Évitez les surnoms effrayants. Confiez-lui une tâche facile, comme choisir la peluche à laver. Gardez les rituels du soir et le même lit, il se sentira en sécurité.' },
    { q: 'Notre amicale peut-elle demander un traitement collectif au bailleur ?', a: 'Oui. Une lettre commune, avec les escaliers concernés et les dates des premiers signes, facilite l’organisation. Notre dossier [punaises en HLM](/blog/punaises-de-lit-hlm-logement-social) vous aidera à la rédiger. Demandez un contrôle des logements signalés et de leurs voisins, plutôt qu’une pulvérisation générale. Chaque foyer conserve son dossier et son droit de refuser une diffusion de son nom. Le bailleur choisit l’entreprise et fixe le calendrier.' },
    { q: 'Je change d’appartement HLM dans le 19e : dois-je signaler d’anciennes punaises ?', a: 'Oui, surtout si le traitement est récent. Transmettez l’attestation et la date du second passage : ce document joue en votre faveur. Contrôlez les lits avant le départ, puis à nouveau deux semaines après l’arrivée. Si un indice apparaît au nouveau logement, prévenez aussitôt le bailleur et le technicien, sans attendre d’autres piqûres.' },
    { q: 'La colonie de vacances a eu des punaises : faut-il appeler en urgence ?', a: 'Pas forcément. Commencez par laver les affaires à 60 °C, isoler la valise et surveiller le lit de l’enfant. Appelez sans délai si vous voyez un insecte, une tache nouvelle ou des piqûres chez un autre membre de la famille. Une photo permet de trancher, et un rendez-vous peut se prendre le soir ou le week-end.' },
  ],
}
export default plus
