import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '91477',
  signes: {
    titre: 'Punaises de lit : la leçon d’observation, version Palaiseau',
    intro: 'Un protocole d’observation tient en trois mots : même endroit, même heure, même lumière. Appliquez-le à votre lit trois matins de suite avant de conclure. Voici les six éléments à relever.',
    items: [
      'Cinq à sept millimètres, six pattes, un corps qui gonfle et s’allonge après le repas. Dans une résidence du **plateau**, vérifiez l’intérieur du caisson de lit et le dos du panneau d’affichage.',
      'Il y a cinq stades avant l’adulte, donc cinq tailles à connaître. La plus petite passe pour un grain de sable, sauf qu’elle change de place d’une photo à l’autre.',
      'Un œuf récent luit légèrement ; un œuf éclos paraît creux, avec un petit couvercle ouvert. Dans une villa de **Lozère**, éclairez les nœuds du bois et les moulures du lit.',
      'Un feutre laisse un bord net, une déjection de punaise diffuse dans la fibre. Sur le bois verni d’une vieille armoire, elle forme au contraire une goutte sèche en relief.',
      'Relevez l’heure à laquelle elles démangent, pas seulement leur nombre. Une marque apparue en pleine journée, au soleil, oriente plutôt vers un autre insecte.',
      'Plusieurs indices réunis sur la surface d’une main : vous tenez le point de départ. Mesurez la distance qui le sépare de l’oreiller, elle renseigne sur l’ancienneté du foyer.',
    ],
  },
  chiffres: {
    titre: 'Palaiseau, la ville qui a multiplié ses studios : les chiffres qui comptent face aux punaises de lit',
    intro: 'En onze ans, le nombre de logements d’une pièce est passé de quelques centaines à plusieurs milliers. Rien ne résume mieux la transformation du plateau. Le reste de la commune, lui, a gardé ses maisons et ses habitudes.',
    lignes: [
      { i: 'Logements d’une pièce', v: '3 327, soit 18,9 %', x: 'Ils n’étaient que 726 en 2012. Une seule pièce, un seul lit, et tous les textiles à moins de trois mètres du dormeur.' },
      { i: 'Habitants de 15 à 24 ans', v: '7 573, soit 20,2 %', x: 'Un Palaisien sur cinq. Leurs affaires tiennent dans deux valises qui ne restent jamais longtemps au même endroit.' },
      { i: 'Personnes vivant seules', v: '8 248, soit 46,9 % des ménages', x: 'Personne pour confirmer un doute au réveil : la photo et le carnet remplacent le témoin.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '3 108, soit 17,7 %', x: 'Un renouvellement rapide, concentré dans les petites surfaces. Le contrôle d’entrée mérite d’être systématique.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '19,3 ans', x: 'Celle des locataires est de 7,0 ans. Deux villes en une, avec des greniers pleins d’un côté et des placards vides de l’autre.' },
      { i: 'Résidences de tourisme', v: '3 établissements, 824 places', x: 'Des séjours d’étude ou de travail qui s’étirent. On y vit assez longtemps pour y apporter son propre oreiller.' },
      { i: 'Hôtels', v: '2 hôtels, 169 chambres', x: 'Un parc modeste, dont 147 chambres dans un seul établissement : une alerte s’y gère étage par étage, avec les chambres voisines.' },
      { i: 'Maisons', v: '5 070, soit 25,2 %', x: 'Leur part recule parce que l’on construit surtout des appartements, mais chacune compte plusieurs chambres à inspecter.' },
      { i: 'Logements bâtis de 2006 à 2020', v: '5 008, soit 29,1 %', x: 'Des murs récents, isolés, bien fermés. Ils retiennent la chaleur, ce qui profite aussi au développement des larves.' },
    ],
    note: 'Origine des valeurs : Insee, recensement de 2023 et capacités d’accueil au 1er janvier 2026. Un studio n’est pas plus « à punaises » qu’une villa ; il change d’habitant plus vite, c’est tout ce que l’on peut dire.',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Palaiseau : du studio du plateau à la villa du coteau',
    intro: 'Un coteau, une vallée, un plateau, et six réponses possibles. Pour chacune, l’endroit où l’insecte se cache le mieux, puis ce qui l’atteint.',
    lignes: [
      { l: 'Studio en résidence sur le plateau', risque: 'Caisson de lit, étagère basse, chaise de bureau', methode: '**Neige carbonique** sur lit, chaise et rideau', preparer: 'Sortir les livres de l’étagère du lit, les empiler sur le bureau' },
      { l: 'Chambre louée dans une villa de Lozère', risque: 'Lit ancien, parquet, porte de communication', methode: '**Vapeur sèche** au sol, froid sur la literie du locataire et de l’hôte', preparer: 'Se mettre d’accord sur une date où les deux sont présents' },
      { l: 'Appartement ancien de la rue de Paris', risque: 'Escalier commun, cloison en bois, chauffage', methode: 'Vapeur sur les joints, contrôle de l’étage voisin', preparer: 'Dégager le palier, prévenir l’occupant du dessus' },
      { l: 'Trois-pièces des Hautes ou Basses-Garennes', risque: 'Chambres mitoyennes, coffrages de tuyaux', methode: 'Protocole **mixte**, avec le bailleur', preparer: 'Lister les voisins de mur, d’étage et de colonne' },
      { l: 'Pavillon des Joncherettes', risque: 'Chambre du petit-fils étudiant, sofa du bureau', methode: 'Traitement de la chambre d’accueil, inspection des autres', preparer: 'Garder sur place le sac du dernier séjour' },
      { l: 'Appartement de l’écoquartier', risque: 'Lit escamotable, joints creux, dressing', methode: 'Cryogénie dans le mécanisme, vapeur en bas des murs', preparer: 'Laisser le lit déplié et vide le matin de la visite' },
    ],
    fin: 'Le studio et la chambre louée sont les cas les plus simples à chiffrer : une photo du lit et une vue d’ensemble suffisent. Pour les autres logements, le devis est gratuit, et la page [prix du traitement](/tarifs/punaises-de-lit) indique ce qui compte.',
  },
  guide: {
    titre: 'Étudier, chercher, loger, recevoir : huit façons palaisiennes d’éviter les punaises de lit',
    intro: 'Le même insecte ne pose pas la même question à un doctorant, à une hôtesse de Lozère ou à une famille des Garennes. Trouvez votre cas, lisez les voisins.',
    blocs: [
      {
        t: 'Un semestre à l’étranger, une chambre sous-louée, puis le retour',
        paras: [
          'L’année d’étude à l’étranger crée une situation singulière : votre studio continue de vivre sans vous. Un ami l’occupe en octobre, une inconnue recommandée par une camarade en janvier, et vous rentrez en juin avec deux grandes valises. Trois parcours se croisent sur le même matelas. Si une trace apparaît, personne ne saura dire à qui elle appartient.',
          'Constituez un petit dossier avant de partir. Quatre photos du lit nu, dessus et dessous, une de chaque plinthe, avec la date. Envoyez-les à la personne qui s’installe et demandez-lui de refaire les mêmes images **le jour où elle rend les clés**. Ce n’est pas de la défiance, c’est un état des lieux entre gens de bonne foi. Vérifiez aussi que votre bail et la résidence autorisent cette occupation.',
          'À votre retour, ne vous couchez pas le premier soir sans avoir comparé. Vos bagages, de leur côté, passent par la salle d’eau ; dans une pièce unique, c’est le seul endroit éloigné du lit. Lavez, inspectez, fermez les valises dans un grand sac. Un étudiant averti vaut un détecteur, à condition de connaître [les différents stades de l’insecte](/blog/cycle-de-vie-punaise-de-lit).',
        ],
      },
      {
        t: 'La chaîne du mobilier : ce bureau a déjà connu quatre promotions',
        paras: [
          'Sur le plateau, les meubles ont une carrière. Une étagère achetée par une promotion passe à la suivante, puis à une autre, sans que quiconque sache où elle a commencé. Économique, généreux, et parfait pour un insecte patient. Le problème n’est pas l’échange, c’est l’absence de mémoire.',
          'Créez cette mémoire. Collez sous le plateau un morceau de papier avec l’année, le bâtiment et une phrase : « contrôlé avant don ». Au moment de la remise, retournez le meuble **devant la personne qui le reprend** et regardez ensemble les perçages, les patins, le dessous des tiroirs. Deux paires d’yeux, trois minutes, et chacun repart tranquille.',
          'Refusez en revanche tout ce qui est rembourré quand l’origine n’est pas connue : chauffeuse, pouf, surmatelas, tête de lit en tissu. Leur mousse cache trop bien son contenu. Un surmatelas plié dans un couloir avec la mention « propre » n’est qu’une opinion. Si vous l’avez déjà pris, isolez-le dans une housse fermée, hors de la chambre, et cherchez les points noirs le long des élastiques. Notre dossier [où elles se cachent](/blog/ou-se-cachent-les-punaises-de-lit) détaille les assemblages à vérifier.',
        ],
      },
      {
        t: 'Partiels, thèse, entretien d’embauche : traiter sans perdre sa semaine',
        paras: [
          'Les piqûres choisissent mal leur moment. À la veille d’un examen, on lit des forums jusqu’à trois heures, on dort dans la bibliothèque, on lave sa couette deux fois. L’insecte ne prend qu’une fraction de goutte de sang ; l’inquiétude, elle, prend la nuit entière. L’agence sanitaire nationale rappelle qu’il ne transmet pas de maladie connue.',
          'Réduisez donc l’affaire à une soirée. Une photo envoyée, un courriel au gestionnaire, un sac de linge fermé. Ensuite, fermez l’ordinateur. Rien de ce que vous ferez entre minuit et l’aube n’améliorera la situation, et changer de chambre chez un ami **ne ferait que lui transmettre vos soucis**.',
          'Pour la date, soyez direct : « J’ai une épreuve mardi matin, je préfère mardi soir. » Nous travaillons aussi en soirée et le week-end, sans supplément, et le traitement des punaises de lit dans une chambre d’étudiant ne demande pas de tout vider. Vos notes, votre ordinateur, vos classeurs peuvent rester sur le bureau. Prévenez-nous seulement s’il y a du matériel fragile à l’humidité. Le second passage vient dix à quinze jours plus tard, pensez-y en regardant votre calendrier de révisions.',
        ],
      },
      {
        t: 'Louer une chambre dans sa villa : deux vies, un même escalier',
        paras: [
          'À Lozère et sur le coteau, une chambre se libère quand les enfants partent, et un étudiant s’y installe. L’hôte garde ses meubles, le locataire apporte sa vie. L’arrangement fonctionne à merveille tant que la conversation reste facile. Ajoutez-y donc, dès le premier jour, le sujet dont personne n’ose parler.',
          'Montrez la literie au moment de la remise des clés, dépliez les draps ensemble, laissez votre locataire constater par lui-même. Convenez d’une règle réciproque : chacun **prévient l’autre dans les vingt-quatre heures** s’il remarque un insecte, une tache ou des boutons. La réciprocité compte. L’hôte aussi reçoit des amis et voyage ; rien ne dit que l’insecte arrive par la chambre louée.',
          'Si le problème se confirme, traitez la maison comme un seul logement. Les portes ne ferment pas hermétiquement, le parquet court d’une pièce à l’autre, le linge sèche au même endroit. Vous n’avez pas à tout faire traiter, mais tout doit être inspecté : chambre louée, chambre de l’hôte, canapé où l’on a pris le café. Sur la question de la facture, notre page [locataire, propriétaire : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) pose les principes.',
        ],
      },
      {
        t: 'Tente, duvet, sac de grimpe : le matériel qui dort plus que vous',
        paras: [
          'Un club de sport, un week-end en refuge, un festival : le sac de couchage passe une nuit au milieu de vingt autres, puis onze mois roulé en boule au fond d’un placard. Personne ne pense à le compter parmi les objets de literie. C’en est pourtant un, et le plus voyageur de tous.',
          'Au retour, ouvrez-le en grand sur la baignoire ou sur un drap clair. Regardez la fermeture éclair, l’intérieur de la capuche, la couture des pieds. S’il est synthétique et que l’étiquette le permet, un lavage chaud règle la question. Le garnissage en duvet supporte mal ce traitement : préférez le congélateur, **−20 °C pendant au moins 72 heures**, dans un sac bien fermé.',
          'Rangez-le ensuite suspendu ou à plat, dans une housse en plastique transparent, loin du lit. Procédez de même pour le tapis de sol en mousse, dont les alvéoles accrochent tout. Et si vous empruntez le matériel d’une association, rendez-le contrôlé, en le disant. L’exemple est contagieux, lui aussi, et cette contagion-là ne coûte rien à personne. Dernier détail : la lampe frontale rangée avec votre équipement est l’outil parfait pour inspecter un lit, puisqu’elle laisse les deux mains libres. Servez-vous-en au retour, avant de la remettre au fond du sac.',
        ],
      },
      {
        t: 'Un trimestre à Palaiseau : chercheurs invités et logements de séjour',
        paras: [
          'Vous arrivez pour trois mois avec une seule langue en commun avec le voisinage, l’anglais, et un appartement réservé sur photo. La punaise de lit s’appelle « bed bug », et la réception connaît le mot. Dites-le dès le premier doute, sans chercher de périphrase. Une question posée simplement reçoit une réponse simple.',
          'Dans un logement de séjour, le mobilier est identique d’une porte à l’autre. Avantage : si le personnel sait où regarder dans une unité, il sait pour toutes. Demandez **quand la literie a été contrôlée pour la dernière fois** ; un établissement organisé tient ce registre. À défaut, faites votre propre tour, tête de lit comprise, avant d’avoir accroché vos chemises.',
          'Au moment de repartir, pensez à la maison qui vous attend à l’autre bout du voyage. Laissez sur place l’oreiller acheté pour l’occasion, lavez vos vêtements la veille du départ, fermez la valise une fois pleine et ne la rouvrez plus. En cas de traitement pendant votre séjour, demandez une copie de l’attestation, elle vous servira si l’on vous interroge à l’arrivée. Le guide [que faire à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) s’applique ici presque ligne pour ligne.',
        ],
      },
      {
        t: 'Rue de Paris : vivre au-dessus des boutiques, partager une cage étroite',
        paras: [
          'Dans un immeuble de bourg, l’escalier tourne serré, les paliers font un mètre carré et chaque livraison frotte les deux murs. Un matelas que l’on monte y touche tout. Un matelas que l’on descend aussi. Avant de déplacer une literie suspecte, arrêtez-vous : c’est ici, dans ce goulet, que l’affaire d’un seul étage devient celle de tous.',
          'L’ancienneté des lieux joue contre les solutions rapides. Un aérosol pulvérisé dans une chambre au plancher disjoint descend chez le voisin sous forme d’odeur, tandis que l’insecte se retire un peu plus loin. La chaleur sèche et le [froid](/services/cryogenie-punaises-de-lit) agissent là où on les applique. Ils demandent du temps et de la méthode, **ils ne demandent pas d’évacuer l’immeuble**.',
          'Pensez à votre propre porte. Une barre de seuil bien ajustée, un joint en bas, une plinthe recollée ne tuent rien, mais ils rendent les passages moins faciles et l’appartement moins froid. Faites-le une fois le traitement des punaises de lit terminé, quand le technicien a confirmé l’absence de trace. Si vous êtes copropriétaire, proposez au syndic de rappeler la conduite à tenir une fois l’an ; un paragraphe dans la convocation suffit. Précisez-y le numéro à appeler, la personne qui conserve les clés et le nom des pièces à dégager en priorité ; le jour venu, personne ne cherchera l’information dans l’urgence.',
        ],
      },
      {
        t: 'Aux Garennes, le petit-fils dort au salon : l’hospitalité qui dure',
        paras: [
          'Imaginons un étudiant qui n’a pas trouvé de chambre. Ses grands-parents ouvrent le canapé « pour quelques jours », et l’hiver passe. Ses vêtements vivent dans une valise ouverte près de la fenêtre, son lit se replie chaque matin avec les draps dedans. La gentillesse est immense, l’organisation un peu fragile.',
          'Donnez-lui un vrai territoire : trois tiroirs vides, un cintre, une corbeille à linge à couvercle. La valise vidée part à la cave ou au garage, dans un sac fermé. Une fois par semaine, le canapé s’ouvre **sans draps**, et l’on aspire la fente où l’assise rejoint le dossier. Quelqu’un qui dort chaque nuit dans le salon en fait une chambre, il faut donc la surveiller comme telle.',
          'Si des piqûres apparaissent, regardez les deux couchages, le canapé et le lit des grands-parents. La distance entre eux ne dépasse pas quelques pas, et l’insecte en fait davantage en une nuit. Prévenez le bailleur si l’appartement est loué, en indiquant simplement qu’un proche est hébergé. L’exterminateur n’a pas à juger la situation ; il a besoin de savoir combien de personnes dorment là, et où. Deux lits à traiter au lieu d’un modifient le devis, pas notre regard ; le taire, en revanche, laisserait un foyer actif à trois mètres du lit que l’on vient de soigner.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un exemple type de traitement des punaises de lit à Palaiseau : le studio d’une étudiante',
    intro: 'Prenons une étudiante du plateau, dans une pièce unique : lit, bureau, coin cuisine. Elle passe une épreuve dans la semaine et n’a jamais vu une punaise de sa vie.',
    etapes: [
      { t: 'Elle doute, donc elle mesure', x: 'Un insecte sous un adhésif, une règle à côté, une photo nette. L’image part au 07 68 07 72 19 ; notre réponse confirme l’identification et lui évite une nuit de recherches.' },
      { t: 'Elle prévient, donc elle est couverte', x: 'Le gestionnaire reçoit un courriel avec l’image et la date. Il demande le devis, vérifie la chambre de gauche et celle de droite.' },
      { t: 'Elle prépare en une soirée', x: 'Couette et draps à 60 °C, livres loin du lit, sac fermé pour les vêtements propres. Les affaires de cours ne bougent pas.' },
      { t: 'Le premier passage, un soir de semaine', x: 'Le caisson du lit est ouvert, traité par le froid, puis la vapeur longe les plinthes. Elle retrouve sa chambre et révise.' },
      { t: 'L’intervalle, noté au crayon', x: 'Elle inscrit chaque matin « rien » ou « un bouton ». Le retour est déjà fixé, dix à quinze jours après, à une date sans examen.' },
      { t: 'Le second passage, puis l’année universitaire', x: 'Les dernières larves sont traitées, l’attestation part chez le gestionnaire. La garantie d’un an porte sur la pièce traitée, y compris si une autre étudiante l’occupe à la rentrée.' },
    ],
  },
  choisir: {
    titre: 'Palaiseau : l’examen de passage d’une entreprise contre les punaises de lit',
    intro: 'Six questions, une réponse attendue pour chacune. Notez sur six, et n’hésitez pas à nous soumettre à la même épreuve.',
    criteres: [
      { t: '« Quel insecte est-ce ? »', x: 'Réponse attendue : un nom, après examen de votre photo. Pas un tarif donné avant même d’avoir regardé l’image.' },
      { t: '« Combien, pour ma surface ? »', x: 'Réponse attendue : un montant annoncé avant le déplacement. Le nôtre est de **290 € TTC** au départ pour un studio ou un T1 ; au-delà, devis gratuit.' },
      { t: '« Et les œufs ? »', x: 'Réponse attendue : une seconde visite, dix à quinze jours après, **comprise dans le prix**. Toute hésitation sur ce point coûte cher.' },
      { t: '« Qui vient chez moi ? »', x: 'Réponse attendue : un technicien titulaire du Certibiocide, qui se présente et annonce la durée prévue.' },
      { t: '« Que dois-je dire à ma résidence ? »', x: 'Réponse attendue : une marche à suivre et une attestation datée. Une société de désinsectisation habituée aux logements loués l’anticipe.' },
      { t: '« Et si j’en revois une ? »', x: 'Réponse attendue : une garantie écrite d’un an sur les pièces traitées, avec un contact direct. « On verra » vaut zéro.' },
    ],
  },
  faq: [
    { q: 'À Palaiseau, une chambre de résidence étudiante peut-elle être traitée pendant l’année ?', a: 'Oui, sans attendre les vacances. Signalez le problème au gestionnaire, qui commande l’intervention et organise le contrôle des chambres mitoyennes. Une pièce unique se traite en une visite, puis une seconde dix à quinze jours après. Vous gardez vos cours et vos affaires ; seuls la literie, le linge et l’espace autour du lit doivent être préparés.' },
    { q: 'Peut-on emporter son sac de cours si l’on a des punaises de lit ?', a: 'Oui, à condition de ne plus le poser sur le lit ni au sol contre la plinthe. Videz-le, inspectez les coutures et les poches, puis suspendez-le à un crochet loin du couchage. Un sac en tissu lavable peut passer à 60 °C. En classe, gardez-le fermé à vos pieds plutôt que contre celui du voisin.' },
    { q: 'Comment dit-on punaise de lit en anglais, et comment la signaler ?', a: 'On dit « bed bug ». À une réception ou à un gestionnaire, une phrase courte suffit : « I found a bed bug in my room, here is a picture. » Ajoutez le numéro de la chambre, la date et l’endroit précis. En français comme en anglais, une photo nette fait avancer le dossier plus vite qu’une longue explication.' },
    { q: 'Les livres et les cahiers peuvent-ils abriter des punaises de lit ?', a: 'C’est possible quand ils sont rangés dans la tête de lit ou empilés près de l’oreiller. L’insecte se glisse alors dans la reliure ou sous une couverture souple. Feuilletez-les au-dessus d’une surface claire et regardez le dos. Les ouvrages gardés sur un bureau éloigné du lit présentent un intérêt bien moindre pour lui.' },
    { q: 'Une chaleur de 30 °C en été élimine-t-elle les punaises de lit ?', a: 'Non, elle les accélère. Entre 21 et 27 °C, il faut environ un mois pour passer de l’œuf à l’adulte, et une chambre chaude ne les gêne pas. Un studio fermé en août n’est donc pas assaini par le soleil. Seule une chaleur bien plus élevée, appliquée au contact par un appareil adapté, les tue.' },
    { q: 'En urgence, peut-on obtenir un traitement avant de rendre son studio ?', a: 'Appelez dès que vous connaissez la date de sortie : nous proposons un créneau selon le planning, soirs et week-ends compris. Il faut deux passages séparés de dix à quinze jours, donc le plus tôt est le mieux. Si le départ est trop proche, prévenez le gestionnaire ; le second passage pourra se faire après votre départ.' },
  ],
}
export default plus
