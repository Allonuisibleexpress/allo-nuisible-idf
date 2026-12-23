import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92060',
  signes: {
    titre: 'Punaises de lit au Plessis-Robinson : apprendre à les voir dans un logement récent',
    intro: 'Peinture lisse, sol stratifié, sommier à coffre : un intérieur des années 1990 ou 2000 offre moins de cachettes, et elles sont toujours aux mêmes endroits. Suivez les photos dans l’ordre.',
    items: [
      'Vue de dessus, elle est ovale et rayée ; vue de profil, à jeun, elle est mince comme du carton. Ouvrez le **lit coffre** et regardez les vérins, puis les quatre angles du caisson.',
      'Les plus jeunes ont la couleur de la paille. Une lampe rasante sur le dessous blanc d’un tiroir de lit les fait ressortir, là où un éclairage de plafond ne montre rien.',
      'Ils adhèrent, même quand on secoue le tissu. Cherchez-les dans le pli du tissu agrafé sous le sommier et sur le bois brut, jamais au milieu d’une surface vernie.',
      'Des points groupés au même endroit, et non une salissure étalée. Au Plessis-Robinson, contrôlez le haut de la **plinthe** derrière le lit et le pourtour de l’interrupteur de chevet.',
      'Boutons au réveil sur une peau restée hors de la couette. Dans une fratrie, un seul enfant peut réagir alors que les deux sont piqués : regardez les deux matelas.',
      'Le cœur de l’infestation, généralement à portée de bras de l’oreiller. Laissez le lit monté et faites une photo large, puis une photo serrée avec une clé posée à côté.',
    ],
  },
  chiffres: {
    titre: 'Le Plessis-Robinson en neuf nombres : un parc jeune, des habitants fidèles et les punaises de lit au milieu',
    intro: 'Peu de villes ont un bâti aussi neuf et des locataires aussi anciens dans les murs. Ce contraste, visible dans les tableaux de l’Insee, change la façon de préparer un logement.',
    lignes: [
      { i: 'Logements achevés de 1991 à 2005', v: '3 458, soit 26,5 %', x: 'La tranche la plus fournie. Cloisons en plaques, prises encastrées, plinthes rapportées : c’est derrière elles que l’on cherche.' },
      { i: 'Logements achevés de 2006 à 2020', v: '2 569, soit 19,7 %', x: 'Des joints encore nets et des sols flottants. L’inspection va vite, à condition que les meubles sur mesure s’ouvrent.' },
      { i: 'Logements achevés avant 1919', v: '58, soit 0,4 %', x: 'Autrement dit, très peu de parquets centenaires ou de cheminées condamnées : le lit et le canapé concentrent l’effort.' },
      { i: 'Locataires d’un logement HLM', v: '3 743 ménages, soit 28,0 %', x: 'Le bailleur connaît le bâtiment. Un signalement écrit, avec l’étage, lui permet de contrôler la bonne colonne.' },
      { i: 'Ancienneté moyenne de ces locataires', v: '17,6 ans', x: 'Près de dix-huit ans d’affaires accumulées : la cave et les hauts de placard demandent plus de temps que la chambre.' },
      { i: 'Personnes vivant seules', v: '5 387, soit 40,0 % des ménages', x: 'Elles étaient 4 119 en 2012. Un ménage de plus en plus réduit, et personne pour comparer ses piqûres au petit déjeuner.' },
      { i: 'Enfants de moins de 15 ans', v: '5 232, soit 18,1 %', x: 'Soirées pyjama, centres de loisirs, vacances chez les cousins : des nuits hors de la maison à surveiller au retour.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '1 493, soit 11,2 %', x: 'Un ménage sur neuf vient de monter ses lits ici. Les premières semaines sont le bon moment pour repérer une trace.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 166 chambres', x: 'Peu d’établissements, mais de grande taille : une chambre signalée se contrôle avec celles qui la touchent.' },
    ],
    note: 'Insee, recensement de 2023, et parc hôtelier de 2026. Le recensement ne dit rien du nombre de logements infestés ; pour les ordres de grandeur nationaux, consultez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Grand’Place, cité-jardin, Pépinière : quel traitement contre les punaises de lit au Plessis-Robinson ?',
    intro: 'Le tableau part du meuble autant que de l’adresse, car un lit coffre et un lit de camp ne se traitent pas de la même manière.',
    lignes: [
      { l: 'Trois-pièces du Cœur de Ville avec lit coffre', risque: 'Caisson fermé, vérins, dressing mitoyen', methode: '**Neige carbonique** dans le mécanisme, vapeur aux plinthes', preparer: 'Vider le coffre dans des sacs, sans les changer de pièce' },
      { l: 'Logement social occupé de longue date', risque: 'Placards pleins, seconde literie conservée « au cas où »', methode: 'Protocole **mixte** après tri, étages voisins contrôlés', preparer: 'Prévenir le bailleur, trier une armoire par jour' },
      { l: 'Maison de la cité-jardin', risque: 'Petites chambres, escalier étroit, mur mitoyen', methode: '**Vapeur sèche** sur les marches, froid sur les matelas', preparer: 'Laisser les lits montés, libérer l’escalier' },
      { l: 'Chambre d’enfants avec lits superposés', risque: 'Perçages, lattes du haut, peluches', methode: 'Froid seul sur la literie, sans insecticide près des lits', preparer: 'Laver les doudous à 60 °C ou les congeler' },
      { l: 'Appartement neuf sur les coteaux de Robinson', risque: 'Canapé d’angle où l’on s’endort, valises de voyage', methode: 'Traitement ciblé du salon et de la chambre', preparer: 'Séparer les modules du canapé, sortir les valises du placard' },
      { l: 'Studio d’un jeune actif près de Novéos', risque: 'Lit d’appoint devenu lit principal, bureau collé au mur', methode: 'Cryogénie de toute la pièce à vivre', preparer: 'Isoler le sac de déplacement professionnel' },
    ],
    fin: 'Seul le studio ou le T1 a un prix de départ fixe, 290 € TTC avec ses deux visites. Les autres lignes se chiffrent sur photos, gratuitement ; [voyez ce que contient le tarif](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Se défendre contre les punaises de lit au Plessis-Robinson : du dressing sur mesure au proche hospitalisé',
    intro: 'Sept sujets que l’on aborde rarement dans les conseils généraux, et qui s’imposent dès que l’on regarde comment la ville est construite et habitée.',
    blocs: [
      {
        t: 'Le lit coffre et le dressing, ces deux grandes boîtes fermées',
        paras: [
          'Dans un appartement récent, le rangement est partout, donc aussi sous le dormeur. Le lit coffre réunit ce que l’insecte recherche : l’obscurité, des panneaux agrafés, une chaleur régulière à quelques centimètres du matelas. On y glisse des couettes d’hiver, une valise, des draps de rechange. Tous ces tissus ressortiront un jour dans une autre pièce.',
          'Pour le contrôler, retirez d’abord le matelas à deux et posez-le sur la tranche dans la même chambre. Relevez le plateau, éclairez les charnières, passez un doigt le long du feutre qui garnit le fond. Une carte mémoire oubliée depuis trois ans prouve que personne n’a regardé là : c’est exactement le genre d’angle qu’il faut voir.',
          'Le dressing demande une autre logique. Ses étagères hautes comptent peu ; ses joues de meuble, à cinquante centimètres du lit, comptent davantage. Regardez les trous de réglage des tablettes et le rail bas des portes coulissantes. Si vous trouvez quelque chose, ne videz pas tout sur le canapé. Mettez les vêtements en sacs, sur place, et notez sur chacun ce qui a été lavé : [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit) se fait par petites séries, pas en une nuit.',
        ],
      },
      {
        t: 'Dix-huit ans dans le même logement : préparer sans tout vider',
        paras: [
          'Chez les locataires du parc social, l’ancienneté moyenne approche dix-huit ans. Une vie s’est déposée dans les placards : manteaux d’enfants devenus adultes, matelas gardé pour les petits-enfants, cartons de vaisselle. Quand arrive la feuille de préparation, on imagine devoir tout descendre. Personne ne vous le demande, et ce serait une erreur : les objets déplacés emportent leurs passagers.',
          'Travaillez en cercles. Le premier cercle réunit ce qui touche le lit, et il passe avant tout le reste. Le deuxième rassemble les tissus de la chambre. Le troisième, fait de papiers, de vaisselle et de bibelots du salon, peut attendre notre avis. En trois soirées de quarante minutes, l’essentiel est prêt.',
          'Quant à la seconde literie conservée derrière une porte, décidez franchement. Un matelas que l’on garde doit être **contrôlé et traité** ; un matelas dont on se sépare doit être emballé, marqué, puis confié au service des encombrants à la date prévue. Entre les deux, il reste une réserve à surveiller. L’article [faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas) vous aidera à trancher.',
        ],
      },
      {
        t: 'Repartir à zéro dans un petit appartement après une séparation',
        paras: [
          'Entre 2012 et 2023, le nombre d’hommes vivant seuls dans la commune est passé de 1 627 à 2 499. Derrière ce chiffre, il y a des premiers logements, des veuvages, des couples qui se quittent. Dans l’urgence, on se meuble avec ce que l’on trouve : le clic-clac d’un collègue, un sommier vendu en ligne et retiré le soir même, la couette d’une sœur.',
          'Accordez-vous une règle modeste : le lit d’abord, neuf si le budget le permet, et le reste au fil des mois. Pour un meuble de seconde main, demandez au vendeur une photo du **dessous**. Celui qui n’a rien à cacher la prend en trente secondes. Une réponse gênée vaut un refus, même si le prix paraît imbattable.',
          'Les enfants viendront un week-end sur deux ? Prévoyez pour eux un pyjama et une peluche qui restent chez vous. Et si l’ancien logement a connu un épisode de punaises, dites-le au nouveau bailleur seulement si une trace apparaît ici, mais surveillez votre sommier chaque semaine durant les deux premiers mois. Trouvée à ce stade, l’infestation tient encore dans une seule pièce. Gardez en mémoire le délai : entre 21 et 27 °C, il faut un mois environ à un œuf pour donner un adulte, qui pondra à son tour.',
        ],
      },
      {
        t: 'Un proche est hospitalisé : la famille campe à la maison',
        paras: [
          'Le centre chirurgical Marie-Lannelongue fait venir des patients pour des opérations lourdes, et la famille se relaie. On prête sa chambre, on ouvre le canapé, on gonfle un matelas dans le bureau. Pendant deux semaines, quatre personnes dorment là où il y en avait deux, avec des sacs posés au pied de chaque couchage. Personne n’a la tête à inspecter des coutures, et c’est bien normal.',
          'Deux gestes suffisent, sans rien dire de vexant. Installez les bagages dans l’entrée ou la salle de bains, avec une patère pour les manteaux. Puis, au départ de chacun, mettez **toute la literie d’appoint** à la machine chaude avant de la ranger. Le matelas gonflable s’essuie, se replie et reste visible un jour ou deux.',
          'La convalescence change les priorités. Si des traces apparaissent chez une personne qui vient d’être opérée, signalez-le au téléphone : cicatrice, oxygène, lit incliné, sommeil dans un fauteuil. Le froid et la vapeur permettent alors de travailler sans pulvériser dans la chambre, et nous fixons l’heure en fonction des soins. Le médecin, lui, reste l’interlocuteur pour les démangeaisons. Prévenez aussi l’infirmier qui passe à domicile : il choisira où poser sa mallette, et son regard sur le lit vaut un contrôle de plus.',
        ],
      },
      {
        t: 'Dans une copropriété récente, l’information circule moins bien que l’insecte',
        paras: [
          'Immeuble tenu, badge à l’entrée, assemblée générale une fois l’an : tout semble sous contrôle, et pourtant personne ne connaît le voisin du dessous. La principale difficulté n’est pas technique. Un occupant traite seul, en silence, et découvre six mois plus tard que l’appartement contigu avait fait appel à un professionnel lui aussi.',
          'Proposez au conseil syndical une boîte aux lettres électronique ou un simple cahier chez le gardien, réservé aux signalements de nuisibles. Une ligne suffit : la date, l’étage, ce qui a été vu. Le syndic peut alors demander l’accès aux logements concernés et vérifier les gaines, qui relèvent des parties communes. Chaque copropriétaire garde à sa charge **son propre lot**.',
          'Méfiez-vous des lieux de passage. Le local à vélos, la cave et le parking servent de débarras lors des emménagements. Un sommier appuyé contre un box y reste parfois tout un hiver, puis quelqu’un le récupère. Demandez que ces dépôts soient datés et évacués, et qu’un matelas infesté porte une mention visible avant sa collecte. Pour connaître les règles entre occupants, bailleurs et syndic, lisez [qui paie le traitement](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'Soirée pyjama, classe de neige, nounou : protéger une chambre d’enfant',
        paras: [
          'Plus de cinq mille Robinsonnais ont moins de quinze ans. Entre une nuit chez un camarade et une semaine de vacances organisées, un enfant dort loin de son lit plusieurs fois par an. Donnez-lui un sac facile à laver plutôt qu’une valise doublée de tissu, et prenez l’habitude de le vider au-dessus de la baignoire, ensemble, comme un jeu d’inventaire.',
          'Dans la chambre, préférez les lits que l’on peut voir par-dessous. Un tour de lit cousu, une guirlande de fanions, une montagne de coussins multiplient les replis. Gardez deux ou trois peluches sur l’oreiller et rangez les autres dans un bac fermé. Elles passeront à 60 °C si leur étiquette le permet, sinon au congélateur, à −20 °C, pendant soixante-douze heures au moins.',
          'La personne qui garde les enfants a besoin de savoir. Prévenez-la dès que l’insecte est confirmé et proposez-lui de laisser son sac et sa veste loin des chambres. Côté soins, le traitement des punaises de lit dans une chambre de jeune enfant se fait au froid. Nos conseils pour les tout-petits figurent dans [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Travailler depuis sa chambre, dormir sur son canapé',
        paras: [
          'Une partie des salariés de Novéos et des bureaux voisins partage sa semaine entre l’entreprise et la maison. Le télétravail a brouillé les pièces : l’ordinateur se pose sur le lit, la sieste se fait au salon, la réunion du soir finit sous un plaid. Or la punaise suit nos heures de repos, pas le plan de l’architecte.',
          'Observez donc votre semaine réelle. Si quelqu’un somnole deux heures par jour dans l’angle du canapé, ce meuble devient un couchage à part entière et doit figurer dans la liste que vous nous envoyez. Vérifiez la jonction des modules, la toile noire sous l’assise et le mécanisme de relevage. Notre page sur le [canapé infesté](/blog/punaises-de-lit-canape) montre où regarder.',
          'Au retour d’un déplacement, la sacoche a dormi à l’hôtel avec vous. Posez-la sur une chaise en bois ou un carrelage clair, videz les poches, passez l’aspirateur dans les coutures. Et si vous craignez d’avoir rapporté quelque chose au bureau, inutile d’alerter tout l’étage : un insecte isolé dans une salle de réunion n’a pas de dormeur à qui rendre visite. C’est votre chambre qu’il faut examiner en premier. Nous intervenons aussi dans les bureaux, quand un canapé d’accueil ou une salle de repos pose question ; [cet article](/blog/punaises-de-lit-au-travail) fait le tour du sujet.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement des punaises de lit au Plessis-Robinson, raconté étape par étape',
    intro: 'Imaginons une famille locataire à la cité-jardin : deux parents, deux enfants dans la même chambre, des piqûres depuis trois semaines.',
    etapes: [
      { t: 'Lundi soir, le doute', x: 'La mère trouve une mue sur le barreau du lit du bas. Elle la colle sur un ruban adhésif, la photographie et nous l’envoie. Réponse : punaise de lit, jeune stade.' },
      { t: 'Le courrier au bailleur', x: 'Le même jour, elle écrit au bailleur avec les photos et la date. Notre devis gratuit peut lui être transmis, pour qu’il n’ait plus qu’à donner son accord.' },
      { t: 'La préparation', x: 'Une chambre par soirée. Linge à 60 °C, peluches au congélateur, dessous de lit dégagé. Les lits superposés restent assemblés, le technicien les ouvrira lui-même.' },
      { t: 'Le premier passage', x: 'Les deux chambres, puis le canapé. Froid sur les matelas et dans les perçages, vapeur dans l’escalier. Le mur mitoyen est examiné sur toute sa longueur.' },
      { t: 'Le retour, dix à quinze jours après', x: 'Les œufs pondus avant la première visite ont donné des larves : elles sont la cible. Chaque lit est revu, puis l’attestation part chez le bailleur et chez la famille.' },
      { t: 'Jusqu’au même mois de l’année suivante', x: 'La garantie couvre les pièces traitées. Un coup de lampe le premier samedi du mois suffit à vérifier que rien ne revient.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit au Plessis-Robinson : les six points qui départagent une entreprise sérieuse',
    intro: 'Le devis d’un traitement des punaises de lit se lit comme un contrat de travaux. Avant d’accepter, contrôlez ces lignes une par une, chez nous comme ailleurs.',
    criteres: [
      { t: 'La question posée avant le prix', x: 'Un exterminateur qui annonce un montant sans demander le nombre de couchages ni voir une photo chiffre au hasard. Nous posons ces questions d’abord.' },
      { t: 'Les meubles intégrés', x: 'Lit coffre, dressing, canapé modulable : faites préciser s’ils sont compris. Une phrase sur le devis évite un supplément le jour dit.' },
      { t: 'La place de l’insecticide', x: 'Demandez quand il devient utile et dans quelles pièces. S’il est employé, le technicien doit être titulaire du **Certibiocide**.' },
      { t: 'La date du deuxième passage', x: 'Elle se fixe dès la première visite, entre dix et quinze jours plus tard. Une date floue annonce un suivi flou.' },
      { t: 'Le document remis au bailleur', x: 'Exigez une attestation où figurent l’adresse, les pièces et les deux dates. Un locataire en a besoin pour clore son dossier.' },
      { t: 'La vie de la garantie', x: 'Qui rappeler, avec quelle preuve, pour quelles pièces ? Chez nous, douze mois après le dernier passage, une photo suffit pour rouvrir le dossier.' },
    ],
  },
  faq: [
    { q: 'Un aspirateur robot peut-il propager les punaises de lit ?', a: 'Oui, c’est possible : il passe sous le lit, puis dans le couloir et le salon, avec ce qu’il a ramassé. Arrêtez-le dès le premier doute. Utilisez un aspirateur à sac dans la chambre seulement, fermez le sac aussitôt et jetez-le à l’extérieur. L’aspiration retire des insectes visibles, elle ne remplace pas un traitement.' },
    { q: 'La ventilation de mon appartement récent peut-elle amener des punaises ?', a: 'Ce n’est pas leur chemin habituel. Elles marchent le long des plinthes, des câbles et des tuyaux, et restent près des dormeurs. La bouche de la salle de bains ou de la cuisine passe donc après les prises de la chambre. Laissez la ventilation fonctionner normalement : la boucher favoriserait l’humidité, sans gêner l’insecte.' },
    { q: 'Je suis assistante maternelle au Plessis-Robinson : dois-je arrêter l’accueil ?', a: 'Prévenez les parents et votre service de suivi, puis suivez leurs indications. Isolez les couchages des enfants, lavez leurs draps à 60 °C et ne faites plus dormir personne dans la pièce suspecte. Nous pouvons traiter les lits au froid, sans insecticide, et vous remettre une attestation datée à présenter aux familles.' },
    { q: 'Mon vélo ou ma poussette rangés au sous-sol risquent-ils d’être infestés ?', a: 'Le risque est faible, car personne ne dort au sous-sol. La poussette mérite tout de même un contrôle si elle a voisiné avec un matelas abandonné ou si l’enfant y fait ses siestes. Regardez les coutures de l’assise et le dessous de la capote, puis lavez la housse à la température permise.' },
    { q: 'Peut-on installer un nouveau lit dès le lendemain du premier passage ?', a: 'Mieux vaut attendre la seconde visite, car le traitement des punaises de lit n’est pas terminé. Des larves peuvent encore sortir des derniers œufs pendant une à deux semaines, et elles s’installeraient dans le sommier neuf. Si le meuble est déjà livré, gardez-le emballé dans une autre pièce. Une housse intégrale posée au montage facilitera ensuite la surveillance.' },
    { q: 'Une urgence un samedi soir au Plessis-Robinson : que faire en attendant votre réponse ?', a: 'Prenez une photo nette, envoyez-la par WhatsApp et continuez à dormir dans votre lit. Écartez-le du mur, retirez le tour de lit et empêchez la couette de toucher le sol. Pas de bombe, pas de matelas sur le palier. Notre société de désinsectisation travaille sept jours sur sept, soirées comprises, sans majoration.' },
  ],
}
export default plus
