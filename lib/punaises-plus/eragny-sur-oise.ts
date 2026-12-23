import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95218',
  signes: {
    titre: 'Éragny-sur-Oise : six indices de punaises de lit, du grenier du Village aux chambres du Plateau',
    intro: 'Une punaise laisse derrière elle un petit inventaire : des peaux, des grains, des taches. Il se lit mieux à deux, l’un qui éclaire, l’autre qui soulève. Voici à quoi correspond chaque image et où regarder dans une maison éragnienne.',
    items: [
      'Ovale, brune, sans ailes utiles, à peu près la longueur d’une lentille : 5 à 7 mm. Dans un pavillon du **Plateau**, elle aime l’arrière d’un cadre de lit vissé contre la cloison.',
      'Cinq stades se succèdent avant l’âge adulte, et une peau vide marque chaque étape. Ces enveloppes légères s’accumulent sous les roulettes d’un lit gigogne.',
      'Pas plus gros qu’une tête d’épingle, blancs, posés par petits paquets. Dans une ancienne ferme du **Village**, éclairez l’envers des marches et le dessous des poutres basses.',
      'Des pointillés foncés au bord d’une couture. Si le lit n’a rien, suivez le cordon du store et la tringle à rideaux de la chambre.',
      'Sur l’avant-bras, la nuque ou la cheville, selon ce qui dépassait de la couette. Notez le côté du lit où dort la personne piquée : c’est par là que débute la recherche.',
      'Le point de rassemblement, avec des insectes de tous âges. Il se trouve à portée du dormeur : tête de lit, sommier, fauteuil de lecture. Un seul foyer visible n’exclut pas le suivant.',
    ],
  },
  chiffres: {
    titre: 'Le parc de logements d’Éragny-sur-Oise, lu à travers les punaises de lit',
    intro: 'Une commune qui passe de 1 289 logements en 1975 à 5 138 en 1982 n’a pas grandi comme les autres. Cette poussée soudaine a laissé un bâti assez homogène, facile à décrire, et des habitudes de vie qui le sont moins.',
    lignes: [
      { i: 'Résidences principales bâties de 1971 à 1990', v: '4 192, soit 57,8 %', x: 'Plus d’une sur deux. Les plinthes, coffres de volets et placards de cette époque sont les premiers démontés du regard.' },
      { i: 'Maisons', v: '3 076, soit 40,3 % des logements', x: 'Elles étaient 2 905 en 2012. Leur recul en part vient des immeubles construits depuis, pas d’une disparition des pavillons.' },
      { i: 'Appartements', v: '4 534, soit 59,4 %', x: 'Contre 3 414 en 2012 : le palier partagé devient la situation ordinaire, et avec lui la question des voisins.' },
      { i: 'Cinq pièces ou plus', v: '2 348, soit 32,3 % des résidences principales', x: 'Un tiers ou presque du parc offre au moins trois ou quatre couchages possibles. L’inspection se planifie.' },
      { i: 'Studios', v: '272, soit 3,7 %', x: 'Très peu. Le forfait de départ concerne donc une petite part des foyers ; les autres passent par un devis.' },
      { i: 'Familles monoparentales', v: '1 173, soit 16,2 % des ménages', x: 'Elles étaient 768 en 2012. Un seul adulte pour préparer les pièces : nos consignes doivent aller à l’essentiel.' },
      { i: 'Habitants de 65 à 79 ans', v: '2 056, soit 11,2 %', x: 'Ils étaient 1 268 en 2012. Les premiers arrivants du Plateau vieillissent dans des maisons devenues grandes.' },
      { i: 'Moins de 15 ans', v: '4 152, soit 22,5 %', x: 'Lits à barreaux, mezzanines, soirées pyjama : autant pour les enfants que pour l’insecte, tout se joue dans la chambre.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2, pour 129 chambres', x: 'Des couchages qui reçoivent chaque semaine de nouvelles valises, à surveiller entre deux arrivées.' },
    ],
    note: 'Données de l’Insee : recensement 2023, séries comparées depuis 1975 et parc hôtelier 2026. Elles parlent de logements et d’âges, pas de punaises, que personne ne compte à l’échelle d’une commune. À l’échelle du pays, l’Anses donne le repère : 11 % des ménages infestés entre 2017 et 2022.',
  },
  logements: {
    titre: 'Punaises de lit à Éragny-sur-Oise : la bonne méthode selon votre toit',
    intro: 'De la rue de la Gare à l’Ourcq, on change d’époque en montant la côte. Le traitement suit la même pente. Une ferme de pierre demande de la patience fente après fente ; un appartement livré ces dernières années se lit plus vite, mais oblige à penser aux voisins.',
    lignes: [
      { l: 'Ancienne ferme du Village', risque: 'Planchers disjoints, poutres, marches', methode: '**Vapeur sèche** au fil du bois, neige carbonique sur le matelas', preparer: 'Décrocher les cadres, plier les tapis dans la pièce' },
      { l: 'Pavillon de la Challe ou du Grillon', risque: 'Lits des enfants, chambre du bas, canapé du séjour', methode: 'Visite de toutes les chambres, puis froid et vapeur là où des traces existent', preparer: 'Dresser la liste des couchages, matelas gonflable compris' },
      { l: 'T3 dans un petit immeuble des Rayes', risque: 'Chambres dos à dos, plinthe du palier', methode: 'Protocole **mixte** et contrôle des appartements qui touchent le vôtre', preparer: 'Informer le syndic et noter les réponses des voisins' },
      { l: 'Appartement livré après 2006', risque: 'Meubles apportés, lit coffre, dressing', methode: '**Cryogénie**, sans humidité sur les panneaux récents', preparer: 'Vider le coffre du lit dans des sacs, pièce fermée' },
      { l: 'Maison en colocation', risque: 'Chambres louées une à une, canapé commun', methode: 'Toutes les chambres traitées pendant la même visite', preparer: 'Fixer une date où chaque colocataire ouvre sa porte' },
      { l: 'Chambre d’hôtel', risque: 'Sommier, tête de lit, housse de porte-bagages', methode: 'Froid sur le couchage, vérification des chambres attenantes', preparer: 'Geler la réservation, prévenir l’équipe d’étage' },
    ],
    fin: 'Votre maison cumule deux lignes, une aile ancienne et une extension récente par exemple ? Le devis distingue alors les pièces. Tout ce qui le fait varier se trouve sur la page des [prix du traitement des punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Guide éragnien : protéger une maison familiale des punaises de lit, de la côte au Plateau',
    intro: 'Ici, on vit dans des logements plutôt vastes, on y reste longtemps et on y reçoit. Voici les sept moments où cela compte face à l’insecte.',
    blocs: [
      {
        t: 'Un pavillon du Plateau, né après 1970 : la tournée du propriétaire',
        paras: [
          'Sur le Plateau, les maisons se ressemblent assez pour qu’un même circuit fonctionne partout. Partez de la chambre où quelqu’un a été piqué. Lit d’abord : coutures, lattes, vis, dos de la tête de lit. Puis le chevet, tiroir retourné. Ensuite seulement les plinthes, en suivant le mur vers la porte. Cette progression en cercle évite de sauter d’une pièce à l’autre en oubliant un angle. Comptez vingt minutes pour la première chambre, un peu moins pour les suivantes, une fois l’œil habitué.',
          'Attaquez la chambre voisine avec la même méthode, même si personne ne s’y plaint. Les couloirs de ces pavillons sont courts, et l’insecte les traverse la nuit. Le séjour vient en dernier, avec une attention particulière au fauteuil où l’on s’assoupit devant la télévision. Notre article sur les [cachettes des punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit) complète ce parcours pièce par pièce. Comptez les pièces suspectes : c’est la première chose que nous vous demanderons pour établir le prix.',
          'Le garage et les combles arrivent tout à la fin. On n’y dort pas, donc la colonie ne s’y installe pas d’elle-même, mais on y range des matelas, un lit parapluie, des cartons de couvertures. Regardez ces objets-là, sans remuer le reste. Notez au passage ce qui est monté ou descendu depuis l’été : un couchage prêté puis rendu est une piste sérieuse. Si vous trouvez quelque chose, laissez-le où il est et prenez deux photos, l’une de près, l’autre montrant l’emplacement.',
        ],
      },
      {
        t: 'Quatre bois sur le Plateau : est-ce une punaise de lit ou une punaise de jardin ?',
        paras: [
          'La Chasse-Marée, le bois Méresse, le Grillon, la Butte : à Éragny, la verdure commence au bout de la rue. Quand un insecte plat et brun se promène sur un rideau, l’inquiétude monte vite. L’endroit de la découverte donne un premier élément de réponse. Une bête trouvée en plein jour sur une vitre n’a pas le même profil qu’une bête cachée sous une latte de sommier.',
          'La taille aide aussi. L’adulte qui vit dans les lits mesure 5 à 7 mm, reste au sol ou sur les meubles et sort la nuit. Il laisse des traces autour du dormeur. Sans point noir, sans mue et sans piqûre, un visiteur isolé posé près d’une fenêtre a toutes les chances de venir du dehors. L’article sur les [punaises des bois dans la maison](/blog/punaises-des-bois-maison) aide à les distinguer.',
          'Ne l’écrasez pas pour autant. Posez un verre dessus, glissez une feuille dessous et photographiez-le avec une pièce de monnaie à côté pour l’échelle. Envoyée sur WhatsApp, cette image nous permet de vous répondre sans déplacement. S’il ne s’agit pas d’une punaise de lit, nous vous le dirons, et vous aurez économisé une grande lessive.',
        ],
      },
      {
        t: 'La maison des parents : vider, partager, transporter les meubles',
        paras: [
          'Les ménages installés depuis dix ans ou plus sont 3 519 à Éragny, soit 48,4 %. Un jour, une partie de ces maisons se vide : départ en appartement, succession, vente. Chacun repart alors avec une armoire, un fauteuil, le lit d’enfance. En un samedi, un seul foyer discret peut ainsi se répartir entre trois adresses.',
          'Prenez une heure avant le premier voyage. Ouvrez les meubles un par un sous une bonne lumière, retirez les tiroirs, regardez les pieds et l’envers du dossier. Les pièces capitonnées passent en dernier, car elles se contrôlent mal. Si la maison était occupée récemment, questionnez la personne qui y dormait sur d’éventuels boutons, sans insister : la gêne fait mentir plus sûrement que la mauvaise foi.',
          'Une trace suspecte change l’ordre du jour. On ne charge plus rien, on ferme la porte de la pièce et l’on demande un avis. Un **traitement des punaises de lit** mené avant le partage demande moins d’énergie que trois traitements après. Prévenez aussi l’acheteur d’un meuble déjà vendu en ligne : une photo du dessous, prise avant l’enlèvement, évite un malentendu entre inconnus. Les objets qui comptent, eux, peuvent être sauvés : le froid agit sur un tissu ou un bois sans y laisser de produit. La page sur la [cryogénie](/services/cryogenie-punaises-de-lit) explique ce qu’elle permet de conserver.',
        ],
      },
      {
        t: 'Seul avec les enfants : préparer la maison sans s’épuiser',
        paras: [
          'Mille cent soixante-treize foyers éragniens reposent sur un seul parent. Le soir, entre les devoirs et le bain, personne n’a l’énergie de laver toute la maison. Heureusement, ce n’est pas ce qu’on attend de vous. Ce qui touche au lit compte double ; le contenu du buffet de la cuisine, pas du tout.',
          'Répartissez sur trois soirées. Le premier soir, les draps et les housses de couette passent en machine à 60 °C. Le deuxième, les vêtements posés autour des lits sont triés et enfermés. Le troisième, les peluches préférées vont au congélateur, à −20 °C, pour 72 heures au moins : prévoyez un remplaçant pour les nuits sans elles. Le reste attendra le technicien.',
          'Pendant ce temps, chaque enfant dort dans son propre lit et vous dans le vôtre, même si la tentation est grande de regrouper la famille. Donnez une mission à chacun, à sa mesure. Un enfant de sept ans sait mettre des petites voitures dans une boîte et tenir une lampe. Expliquez-lui que l’on cherche des insectes minuscules, comme dans un jeu d’observation. Et si une étape n’est pas faite à temps, dites-le simplement avant la visite. Nous adaptons l’ordre des pièces plutôt que de perdre le rendez-vous. La liste complète figure dans [comment préparer son logement](/blog/preparer-logement-traitement-punaises-de-lit).',
        ],
      },
      {
        t: 'Petit immeuble, petit conseil syndical : décider vite sans faire d’histoire',
        paras: [
          'Dans une résidence de quelques étages, tout le monde se croise. C’est un atout : une information y circule en une soirée. C’est aussi un piège, car un nom lâché près des boîtes aux lettres suit longtemps son propriétaire. Parlez donc de l’immeuble, jamais d’une porte précise. Rappelez que l’insecte arrive avec un bagage ou un meuble, chez n’importe qui.',
          'Le syndic a besoin de trois informations : la date des premiers signes, les logements qui se touchent, les occupants d’accord pour une visite. Avec cela, il peut demander un devis groupé où chaque appartement a sa ligne, et proposer une seule matinée au lieu de quatre rendez-vous éparpillés. Les locataires passent en parallèle par leur bailleur, qui doit leur fournir un logement exempt de nuisibles selon l’article 6 de la loi du 6 juillet 1989.',
          'Reste le voisin qui refuse. N’en faites pas une bataille : proposez-lui un simple coup de lampe sur son sommier, en sa présence, un samedi matin. Une fois rassuré ou alerté, il change d’avis plus facilement que devant une affiche. En attendant, traitez votre logement et notez les dates. Le retour prévu dix à quinze jours après servira aussi à refaire le point avec lui.',
        ],
      },
      {
        t: 'Partir trois semaines, revenir : le sas de la salle de bains',
        paras: [
          'Une famille de quatre rentre avec cinq bagages, des serviettes humides et une envie de dormir. C’est précisément le soir où la punaise entre. L’Anses place les voyages parmi les facteurs de risque, quelle que soit la qualité de l’hébergement. Un hôtel soigné, un camping, la maison d’un cousin : l’insecte ne choisit pas selon les étoiles.',
          'Désignez avant le départ la pièce d’arrivée, carrelée et bien éclairée. Au retour, toutes les valises s’y arrêtent, sans exception pour le sac « où il n’y a que des livres ». Le linge file en machine. Passez une lampe dans les coutures, autour des roues et derrière la doublure, puis rangez les bagages vides loin des chambres. L’ensemble prend moins d’une demi-heure, peu de chose à côté d’une nuit de démangeaisons.',
          'Pensez également au trajet inverse. Pendant l’absence, une maison vide ne se débarrasse pas de ses occupants : un adulte peut jeûner plusieurs mois. Des piqûres apparues la première nuit du retour peuvent donc venir de votre propre chambre, et non de la location que vous accusez. Relisez l’article [voiture et punaises de lit](/blog/punaises-de-lit-voiture) si vous avez voyagé avec des couvertures sur la banquette.',
        ],
      },
      {
        t: 'Vieillir dans une grande maison : la chambre dont on ne fait plus le tour',
        paras: [
          'La commune compte 590 habitants de 80 ans ou plus, contre 364 en 2012. Dans un pavillon devenu trop vaste, une seule chambre reste utilisée, les autres servent de réserve. Le lit est lourd, collé au mur, et le changer de place demande de l’aide. Les premiers signes passent alors inaperçus, d’autant plus que certaines peaux ne réagissent pas.',
          'Proposez un coup de main plutôt qu’un contrôle. Changer les draps ensemble donne l’occasion de soulever l’angle du matelas, d’écarter le chevet et de regarder sous l’oreiller. Une aide à domicile peut faire de même, à condition de savoir quoi chercher ; montrez-lui une photo de taches. Personne n’est jugé, on vérifie, comme on vérifie un détecteur de fumée. Si la personne se plaint d’une peau qui chauffe ou de boutons nocturnes, ne vous arrêtez pas à l’âge ou à la sécheresse : regardez le lit, puis parlez-en à son médecin.',
          'En cas de découverte, organisez la suite autour de la personne. Le devis peut vous être envoyé à vous, l’explication lui est donnée à elle. Annoncez une urgence si la personne ne dort plus : nous intervenons aussi le soir et le week-end, au même prix. Précisez-nous les horaires de soins et les meubles qu’il vaut mieux ne pas déplacer. La maison entière ne sera pas mise sens dessus dessous : seules les pièces où l’insecte est présent sont traitées, le reste est inspecté.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un pavillon d’Éragny-sur-Oise : le fil des semaines',
    intro: 'Exemple type : une maison de cinq pièces sur le Plateau, une mère, deux adolescents, un seul lit manifestement touché. Le récit va du premier doute à la dernière page du dossier.',
    etapes: [
      { t: 'Jour du doute', x: 'Une tache sur le drap, puis une autre. La photo part au 07 68 07 72 19, par WhatsApp. Nous demandons aussi le nombre de chambres et la date du dernier voyage. Elle ajoute un croquis de l’étage, fait par le cadet.' },
      { t: 'Réponse chiffrée', x: 'Une maison de cette taille relève du devis, gratuit et écrit. Il précise la méthode envisagée et le total, seconde visite comprise. Vous le lisez au calme, puis vous décidez.' },
      { t: 'Trois soirées de préparation', x: 'Literie lavée, vêtements enfermés, abords des lits dégagés. Les adolescents gardent leur chambre : interdiction de camper dans le salon. Le garage est regardé, sans rien remonter vers les chambres.' },
      { t: 'Première visite', x: 'Le technicien inspecte d’abord les trois chambres et le canapé. Il traite ensuite les zones où il trouve des signes, en montrant chacune d’elles à la mère.' },
      { t: 'Seconde visite', x: 'Entre dix et quinze jours plus tard, il revient après l’éclosion attendue des derniers œufs. Le traitement des punaises de lit se termine là, si rien ne bouge plus. Les pièces restées saines sont regardées une nouvelle fois. La mère lui signale un fauteuil où quelqu’un s’est endormi entre-temps.' },
      { t: 'Le reste de l’année', x: 'La garantie couvre douze mois. La famille garde un drap clair et regarde le sommier à chaque changement de saison ; au moindre signe, elle nous écrit.' },
    ],
  },
  choisir: {
    titre: 'Quelle entreprise appeler contre les punaises de lit à Éragny-sur-Oise ? La liste des six questions',
    intro: 'Notez les réponses pendant l’appel. Une société de désinsectisation à l’aise avec son métier y répond sans détour. Rappelez le lendemain si une réponse vous échappe : la clarté d’une explication fait partie du service.',
    criteres: [
      { t: '« Combien, et pour quoi ? »', x: 'Exigez un total avant le déplacement, sans fourchette floue. Notre base est de **290 € TTC** pour un T1 ; une maison reçoit son propre devis.' },
      { t: '« Reviendrez-vous ? »', x: 'Un passage unique laisse les œufs éclore derrière lui. Vérifiez que le second figure noir sur blanc, avec son délai.' },
      { t: '« Toutes les chambres seront-elles vues ? »', x: 'Dans une grande maison, demandez que l’inspection couvre chaque couchage, y compris ceux qui ne servent qu’aux vacances.' },
      { t: '« Quel produit, quel certificat ? »', x: 'Si un insecticide est prévu, le technicien doit détenir le Certibiocide. Demandez où il compte l’appliquer et pour quelle raison. Une réponse vague sur ce point suffit à vous faire hésiter.' },
      { t: '« Et si je préfère éviter l’insecticide ? »', x: 'Un exterminateur doit pouvoir parler du froid et de la vapeur, dire quand ils suffisent et quand un protocole mixte est préférable.' },
      { t: '« Que me restera-t-il ensuite ? »', x: 'Une attestation datée et une garantie écrite. La nôtre dure un an et concerne les pièces traitées.' },
    ],
  },
  faq: [
    { q: 'Les bois d’Éragny-sur-Oise peuvent-ils amener des punaises de lit ?', a: 'Non, la punaise de lit ne vit pas en forêt : elle reste près des dormeurs, dans les lits et les meubles. L’insecte aperçu sur une fenêtre côté jardin est sans doute une autre espèce, plus à l’aise dehors que sous un sommier. Photographiez-le avec un objet pour l’échelle et envoyez-nous l’image : l’identification évite un traitement inutile.' },
    { q: 'Faut-il traiter les cinq chambres si une seule est touchée ?', a: 'Pas forcément. Toutes doivent être inspectées, mais seules les pièces où l’insecte est présent ont besoin d’un traitement. C’est pourquoi le devis d’une maison dépend de ce que montrent les photos et l’inspection. Le traitement des punaises de lit se limite ainsi à l’utile. Signalez aussi les couchages occasionnels, comme un canapé convertible ou un lit d’appoint rangé sous un autre.' },
    { q: 'Mon adolescent refuse que l’on entre dans sa chambre : que faire ?', a: 'Expliquez-lui que la visite porte sur le lit et ses abords, pas sur ses affaires personnelles. Proposez-lui de ranger lui-même ce qu’il veut garder privé dans un sac fermé, puis d’être présent. Une chambre laissée de côté peut héberger la colonie et relancer l’infestation dans toute la maison.' },
    { q: 'Un matelas gonflable ou un lit parapluie peut-il cacher des punaises ?', a: 'Oui, surtout dans ses plis, ses sangles et son sac de rangement. Dépliez-le sur un sol clair, passez une lampe le long des coutures et regardez le fond de la housse. Lavez à 60 °C ce qui peut l’être. En présence d’un doute, montrez-le au technicien plutôt que de le remonter au grenier.' },
    { q: 'Comment vendre ou rendre une maison après un traitement ?', a: 'Conservez l’attestation d’intervention, qui porte la date des passages et les pièces concernées. Elle montre que le problème a été pris en charge. Attendez d’avoir terminé les deux visites et surveillé quelques semaines avant de vider les placards : un déménagement trop précoce pourrait emporter l’insecte vers la nouvelle adresse.' },
    { q: 'Puis-je passer l’aspirateur avant la visite ?', a: 'Oui autour du lit, si vous ne détruisez pas les indices : prenez d’abord des photos des taches et des mues. Videz ensuite le contenu dans un sac bien fermé, sorti du logement. L’aspirateur retire des insectes visibles, mais il ne remplace pas le traitement : le fond des fentes, où se cachent les autres, reste hors d’atteinte.' },
  ],
}
export default plus
