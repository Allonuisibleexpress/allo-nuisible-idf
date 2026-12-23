import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94079',
  signes: {
    titre: 'Repérer les punaises de lit à Villiers-sur-Marne : six indices photographiés',
    intro: 'Un appartement récent laisse peu de fentes dans les murs. L’insecte se rabat sur les meubles, et c’est par eux qu’il faut commencer. Dans une maison plus ancienne, faites l’inverse : les murs d’abord, puis le lit.',
    items: [
      'Rousse, sans ailes, longue comme la largeur d’un crayon. Dans une résidence neuve, cherchez-la dans les perçages du sommier en kit, là où les vis laissent un puits.',
      'Claires et minuscules, les jeunes se cachent dans le velcro d’une housse ou sous la fermeture éclair d’un coussin. Ouvrez l’une et l’autre jusqu’au bout.',
      'Des perles blanches d’un millimètre, posées dans une rainure. Au **Cottage des Perroquets**, éclairez le dessous des rebords de fenêtre en bois, proches de l’oreiller.',
      'Ces taches ressemblent à des coups de feutre sur le tissu. Sur un canapé convertible, elles apparaissent d’abord le long de la sangle qui sert à tirer le lit.',
      'Trois boutons en ligne ne signent pas forcément une punaise de lit. Relevez la date, le côté du corps et l’endroit où vous avez dormi, puis inspectez.',
      'Le foyer mêle des insectes, des mues et une odeur un peu âcre. Dans un deux-pièces, il se tient à moins d’un bras du dormeur : tête de lit, chevet, prise.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Villiers-sur-Marne : une ville qui grandit, en dix chiffres',
    intro: 'Entre 2012 et 2023, le visage du logement villiérain a changé. Des immeubles sont sortis de terre, des ménages plus petits sont arrivés, et la part des locataires a dépassé la moitié. Voici ce que cela change quand il faut chercher un insecte.',
    lignes: [
      { i: 'Résidences principales', v: '14 361, contre 10 668 en 2012', x: 'Des milliers de foyers ont posé leurs meubles ici en une décennie. Chaque emménagement mérite un coup de lampe.' },
      { i: 'Logements d’une pièce', v: '1 810, contre 877 en 2012', x: 'Le nombre de studios a plus que doublé. On y dort, on y mange, on y travaille : tout le mobilier est à portée du lit.' },
      { i: 'Logements de deux pièces', v: '2 663, soit 18,5 %', x: 'Une chambre, un salon, une seule porte entre les deux : la colonie n’a que quelques pas à franchir.' },
      { i: 'Logements bâtis de 2006 à 2020', v: '3 666, soit 26,7 %', x: 'Première tranche d’âge du parc villiérain. Peu de fissures, mais des fourreaux électriques qui relient les pièces.' },
      { i: 'Personnes vivant seules', v: '5 651, soit 39,4 % des ménages', x: 'Personne pour confirmer un doute au réveil. L’appareil photo du téléphone joue ce rôle.' },
      { i: 'Habitants de 25 à 39 ans', v: '7 847, soit 23,7 %', x: 'L’âge où l’on déménage, où l’on se met en ménage et où l’on mélange deux mobiliers.' },
      { i: 'Locataires', v: '7 467 ménages, soit 52,0 %', x: 'Un ménage sur deux doit prévenir un propriétaire, un gestionnaire ou un bailleur social avant de lancer les travaux.' },
      { i: 'Ancienneté des locataires HLM', v: '16,5 ans en moyenne', x: 'Le contraste est fort avec les résidences neuves : ici, l’étage se connaît, et une information circule vite.' },
      { i: 'Ménages arrivés depuis 2 à 4 ans', v: '3 883, soit 27,0 %', x: 'Ils ont fini de s’installer, plus de se méfier. C’est le bon moment pour vérifier le lit d’appoint reçu avec les meubles.' },
      { i: 'Maisons', v: '4 166, soit 27,6 %', x: 'Leur nombre n’a presque pas bougé depuis 2012. Elles gardent des chambres d’amis et des greniers à surveiller.' },
    ],
    note: 'Valeurs du recensement 2023, comparées à celles de 2012 quand l’évolution éclaire le sujet. Un logement récent n’est ni protégé ni condamné : l’Insee décrit des murs et des ménages, jamais des insectes.',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Villiers-sur-Marne : à chaque logement sa façon de faire',
    intro: 'Un studio livré il y a trois ans et une maison de l’entre-deux-guerres n’offrent pas les mêmes refuges. Six profils, avec la méthode que nous proposons d’abord.',
    lignes: [
      { l: 'Studio dans une résidence récente', risque: 'Canapé-lit, étagères en kit, bureau', methode: '**Cryogénie** sur le mobilier, contrôle des prises', preparer: 'Dégager le sol, ranger câbles et vêtements en sacs' },
      { l: 'Deux-pièces d’un jeune couple près du RER E', risque: 'Deux literies réunies, coffre du lit', methode: 'Froid sur les deux matelas, vapeur autour du coffre', preparer: 'Vider le coffre sans changer de pièce' },
      { l: 'Trois-pièces aux Hautes-Noues, occupé de longue date', risque: 'Armoires pleines, canapé, mur de la gaine', methode: 'Protocole **mixte**, chambre par chambre', preparer: 'Trier une armoire par jour, sacs fermés' },
      { l: 'Maison du Bois de Gaumont ou des Perroquets', risque: 'Planchers, fissures, lit de la chambre d’amis', methode: '**Vapeur sèche** au ras du sol, neige carbonique sur la literie', preparer: 'Rouler les tapis, laisser les fissures ouvertes' },
      { l: 'Appartement d’une personne âgée', risque: 'Fauteuil de repos, matelas, couvertures', methode: 'Froid et vapeur, à un rythme adapté', preparer: 'Prévoir un proche sur place et une chaise dans la cuisine' },
      { l: 'Appartement loué en meublé', risque: 'Sommier, rideaux, dessous de table basse', methode: 'Traitement entre deux locataires, attestation datée', preparer: 'Rassembler l’inventaire des meubles fournis' },
    ],
    fin: 'Vous hésitez entre deux lignes ? Le nombre de couchages tranche, pas l’année de construction. Une photo et ce chiffre suffisent pour obtenir un devis ; la [grille tarifaire](/tarifs/punaises-de-lit) explique le reste.',
  },
  guide: {
    titre: 'Bien vivre à Villiers-sur-Marne sans punaises de lit : le guide des nouveaux et des anciens habitants',
    intro: 'La commune réunit des locataires arrivés avec leurs cartons et d’autres installés depuis seize ans. Ils ne courent pas les mêmes risques et ne disposent pas des mêmes appuis.',
    blocs: [
      {
        t: 'Un immeuble neuf où tout le monde emménage en même temps',
        paras: [
          'Une résidence livrée au printemps se remplit en quelques semaines. Dans l’ascenseur défilent des matelas venus de vingt adresses différentes, appuyés contre la même paroi capitonnée. Le bâtiment sort de chantier, il n’a pas d’histoire ; les meubles, eux, en ont une. Si l’un d’eux est infesté, ses passagers découvrent un étage entier dont les plinthes sont encore vierges.',
          'Emballez votre literie avant de charger et ne la déballez qu’une fois la porte refermée. Dans le hall, gardez vos affaires groupées, sans adosser un sommier à celui du voisin. Le premier soir, prenez une photo de chaque mur de la chambre, plinthes visibles. Vous disposerez d’un état de départ, précieux si des taches apparaissent plus tard et qu’il faut en établir la date auprès du gestionnaire.',
          'Profitez aussi de l’élan des débuts. On s’échange des numéros, on crée une conversation de palier : c’est le moment de convenir que **chacun préviendra les autres** en cas d’insecte. Une phrase posée à froid, quand personne n’est concerné, ne vexe personne. Six mois plus tard, elle évite les silences gênés. Un immeuble qui se parle dès l’arrivée fait vérifier deux appartements ; un immeuble muet en fait traiter dix.',
        ],
      },
      {
        t: 'Emménager à deux : deux lits, deux canapés, un seul tri',
        paras: [
          'Se mettre en couple, c’est réunir deux passés mobiliers. Il y a son matelas à lui, acheté avec la première paie, le convertible qu’elle tient d’une cousine, et la malle dont personne ne connaît l’origine. Avant de choisir qui garde quoi, inspectez les deux logements **dans l’ordre de vos préférences** : commencez par l’objet auquel vous tenez le plus, car c’est celui que vous emporterez.',
          'Un lit en kit se remet à plat pour le transport. C’est l’occasion d’examiner chaque trou de vis, chaque tasseau, l’envers du tissu agrafé sous le sommier. Des points noirs ? Traitez l’ancien logement avant de partir, même si le préavis court. Une punaise emmenée dans le camion oblige ensuite à traiter le nouveau logement, et parfois les deux.',
          'Gardez une semaine de recul sur les vêtements. Ceux de la saison passent en machine à 60 °C quand l’étiquette le permet ; les autres attendent dans des sacs transparents, étiquetés, au pied d’un mur nu. Pour les pulls et les vestes délicates, le congélateur à −20 °C pendant 72 heures prend le relais. Notre méthode complète est dans l’article sur [les vêtements et les punaises de lit](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Quand le studio sert aussi de bureau et de salle à manger',
        paras: [
          'Dans 1 810 logements villiérains, une seule pièce accueille toute la vie. L’ordinateur est posé sur le lit, le repas se prend sur le convertible, la penderie s’ouvre au-dessus de l’oreiller. L’insecte n’a aucun trajet à faire. En contrepartie, le terrain de recherche est réduit : bien organisé, un occupant peut inspecter tout son studio en une soirée.',
          'Procédez dans le sens des aiguilles d’une montre, depuis la porte d’entrée. Prise, plinthe, étagère, rideau, radiateur, lit, chaise de bureau, puis retour au point de départ. Notez au fur et à mesure. La chaise compte : son assise en mousse, occupée huit heures par jour, vaut un petit fauteuil. Le chargeur branché derrière la table de nuit aussi, parce qu’il est tiède et que personne n’y touche.',
          'Pour un T1, nous annonçons le tarif d’emblée, **290 € TTC**, avec deux passages compris. Le traitement des punaises de lit y repose sur le froid, qui agit sans mouiller livres, câbles et papiers. Vous n’aurez qu’à éteindre l’ordinateur et à dégager le sol. Pour gagner du temps le jour de la visite, suivez la liste de [préparation du logement](/blog/preparer-logement-traitement-punaises-de-lit).',
        ],
      },
      {
        t: 'Changer de matelas : le bon moment et la mauvaise idée',
        paras: [
          'Avec une grande enseigne d’ameublement aux Boutareines, l’achat d’un lit neuf est une solution tentante au lendemain d’une mauvaise nuit. Le réflexe est compréhensible, et presque inutile. L’ancien matelas descend par l’escalier en perdant quelques insectes sur les marches ; le nouveau arrive dans une pièce où les autres attendent, dans le sommier ou derrière la tête de lit.',
          'Si votre literie est vraiment en fin de vie, faites-la **traiter avant de la jeter**, puis emballez-la d’un film étanche avec la mention « infesté, ne pas récupérer ». Demandez au livreur de laisser le matelas neuf dans son plastique jusqu’à la fin du second passage. Vous l’ouvrirez dans une chambre contrôlée, et vous l’habillerez aussitôt d’une housse intégrale dont la fermeture bloque les coutures.',
          'Prudence avec la reprise de l’ancien matelas : il voyagera dans un véhicule où circulent d’autres lits. Prévenez le transporteur, c’est la moindre des politesses. Et si l’on vous propose un modèle d’exposition ou un retour client à prix cassé, regardez-le comme un achat entre particuliers, passepoil par passepoil. Notre article [faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas) aide à trancher sans regret.',
        ],
      },
      {
        t: 'Aux Hautes-Noues, un appartement plein depuis seize ans',
        paras: [
          'Une ancienneté moyenne de 16,5 ans chez les locataires HLM, cela représente des armoires combles, des rideaux doublés, des souvenirs sur chaque étagère. Personne ne prépare un tel logement en un week-end. Vouloir tout vider d’un coup mène à l’épuisement, puis à l’abandon. Et des piles sorties sans ordre dans le couloir offrent à l’insecte un nouveau territoire.',
          'Découpez le travail. Jour un, le lit et son contour. Jour deux, le chevet et la commode. Jour trois, une moitié d’armoire. Chaque sac fermé porte un numéro, reporté sur une feuille avec son contenu : vous retrouverez la chemise du dimanche sans rouvrir quinze sacs. Demandez à un neveu ou à une voisine de vous aider pour les charges ; il suffit que la personne **secoue ses vêtements sur le palier** avant de rentrer chez elle, puis les lave.',
          'Le bailleur, prévenu par écrit, organise la prise en charge. En attendant sa réponse, ne restez pas les bras croisés : linge à 60 °C, lit écarté du mur, aucune couverture qui traîne. Nos conseils propres au [logement social](/blog/punaises-de-lit-hlm-logement-social) indiquent quels éléments joindre au courrier. Une anecdote de palier compte peu ; une date, un étage et une photo comptent énormément.',
        ],
      },
      {
        t: 'Aide à domicile, infirmière, livreur de repas : ceux qui entrent et sortent',
        paras: [
          'La ville compte 1 386 habitants de 80 ans ou plus. Certains reçoivent chaque jour une aide, un soin, un plateau. Ces visiteurs s’assoient au bord du lit, posent un sac, repartent chez quelqu’un d’autre. Ils sont aussi, dans bien des cas, les premiers à remarquer une tache sur un drap. Leur remarque mérite d’être écoutée, et la famille d’être appelée sans tarder.',
          'Installez une chaise en bois ou en plastique dans l’entrée, réservée aux sacs et aux manteaux. Ce détail protège tout le monde. Si l’infestation est confirmée, prévenez chaque intervenant, avec la date du traitement ; il adaptera sa tenue et l’ordre de ses visites. Cacher la situation expose d’autres personnes fragiles et finit toujours par se savoir.',
          'Pour l’occupant, le changement doit rester léger. Nous travaillons au froid sur le lit et le fauteuil, sans produit à cet endroit, et la personne patiente dans la cuisine ou le salon. Un proche présent rassure et répond aux questions. Notre récit d’une intervention [chez une personne âgée à Ivry](/blog/punaises-de-lit-ivry-sur-seine-personne-agee) montre comment se passe ce type de visite.',
        ],
      },
      {
        t: 'Le chien, le chat et leur panier',
        paras: [
          'Dans les maisons des Luats ou des Ponceaux comme en appartement, l’animal est parfois soupçonné le premier. La punaise de lit préfère pourtant l’être humain, et elle ne vit pas dans le pelage. Ce qu’elle peut habiter, c’est le panier, surtout s’il est posé contre le lit : mousse tiède, coutures épaisses, housse qu’on lave deux fois par an.',
          'Regardez donc le panier comme un petit matelas. La housse part à 60 °C, la mousse se contrôle à la lampe, le plaid préféré suit le même chemin que vos draps. Le jour de la visite, prévoyez une pièce calme pour l’animal, et signalez sa présence dès le devis. **Aucun produit antiparasitaire vétérinaire** ne règle une infestation de punaises. Si c’est l’animal qui se gratte, pensez aux [puces](/puces/villiers-sur-marne), dont le traitement est différent.',
          'Reste la question des couchages partagés. Un chat qui dort tantôt sur le lit parental, tantôt chez l’aînée ne déplace pas la colonie, mais il brouille l’enquête : on attribue à ses puces les boutons de toute la famille. Peignez-le au-dessus d’un papier blanc humide. Des grains noirs qui rougissent orientent vers la puce ; un papier propre et des taches sur le drap orientent vers la punaise, et donc vers un traitement des punaises de lit.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Villiers-sur-Marne : les étapes pour un deux-pièces récent',
    intro: 'Situation type : un couple installé depuis trois ans près de la gare, un canapé reçu d’un ami, des marques apparues sur les bras après son arrivée.',
    etapes: [
      { t: 'Lundi, le doute', x: 'Une tache sur la sangle du canapé, une photo envoyée à la pause de midi. Nous demandons une seconde image, plus proche, puis la surface.' },
      { t: 'Le devis dans la foulée', x: 'Il décrit la méthode, les deux visites et le prix. Le couple le transmet à l’agence qui gère l’appartement, avec les photos.' },
      { t: 'Mardi et mercredi soir, le tri', x: 'Le linge le premier soir, le salon le second. Le canapé ne bouge pas, et l’ami qui l’a donné reçoit un message.' },
      { t: 'L’intervention', x: 'Convertible, lit, chevets et prises sont traités dans cet ordre. Le technicien montre la cachette principale et explique ce qui reste à surveiller.' },
      { t: 'La contre-visite', x: 'De 10 à 15 jours plus tard, les larves nées entre-temps sont visées à leur tour. Cette date a été fixée en même temps que la première.' },
      { t: 'Un an sous garantie', x: 'Le couple garde l’attestation. En cas de déménagement ou de nouvelle trace dans une pièce traitée, elle sert de point de départ.' },
    ],
  },
  choisir: {
    titre: 'Choisir son exterminateur de punaises de lit à Villiers-sur-Marne : ce qu’il faut entendre au téléphone',
    intro: 'Un appel suffit pour comprendre comment travaille un professionnel. Gardez cette liste sous les yeux et cochez.',
    criteres: [
      { t: '« Envoyez-moi une photo »', x: 'Un spécialiste veut voir avant de se prononcer. Une vente conclue sans une seule question sur l’insecte devrait vous arrêter.' },
      { t: '« Voici le montant »', x: 'Notre société de désinsectisation l’indique avant de prendre la route : **290 € TTC** pour un studio ou un T1, devis gratuit pour les autres surfaces.' },
      { t: '« Nous reviendrons »', x: 'Deux passages sont nécessaires pour atteindre les larves issues des œufs. Faites confirmer que le second ne donne lieu à aucun supplément.' },
      { t: '« J’utiliserai ceci, à cet endroit »', x: 'Froid sur le matelas, vapeur le long des plinthes, produit dans une fente : la méthode se raconte simplement, sans jargon.' },
      { t: '« Mon certificat est à jour »', x: 'Le Certibiocide concerne la personne qui applique l’insecticide. Il est légitime de demander à le consulter.' },
      { t: '« Tout sera écrit »', x: 'Devis, attestation, garantie d’un an. Dans une résidence gérée par une agence, ces trois documents évitent des échanges sans fin.' },
    ],
  },
  faq: [
    { q: 'Une résidence neuve de Villiers-sur-Marne peut-elle avoir des punaises de lit ?', a: 'Oui, dès l’arrivée des premiers meubles. Le bâtiment n’y est pour rien : l’insecte voyage dans un sommier, un canapé ou un sac. L’avantage du neuf, ce sont des murs sans fissures qui facilitent la recherche. Si vous voyez des traces, prévenez le gestionnaire et vos voisins de palier, puis faites contrôler le mobilier en priorité.' },
    { q: 'Faut-il attendre la réponse de l’agence avant de faire venir quelqu’un ?', a: 'Pas forcément. Écrivez-lui tout de suite, joignez photos et devis, et fixez une date de réponse raisonnable. Demandez-lui par écrit si elle mandate une entreprise ou si elle accepte la vôtre. Pendant ce temps, lavez la literie à 60 °C et ne déplacez rien. Le 0806 706 806 informe les locataires sur leurs droits.' },
    { q: 'Les punaises de lit vont-elles dans un ordinateur ou une console ?', a: 'C’est possible quand l’appareil reste près du lit, car il est tiède et percé d’aérations, mais ce n’est pas leur refuge préféré. N’y vaporisez rien. Éteignez, débranchez, regardez les grilles à la lampe et signalez l’appareil au technicien. Il commencera par le lit et les plinthes, où se trouve le gros de la colonie.' },
    { q: 'Mon chat peut-il transporter des punaises de lit ?', a: 'Rarement sur lui. La punaise ne s’accroche pas aux poils comme une puce et repart se cacher après son repas. Son panier, son plaid ou sa caisse de transport peuvent en revanche en abriter. Lavez les textiles à 60 °C et inspectez les coutures. Prévenez-nous de sa présence, nous adapterons la méthode dans les pièces où il dort.' },
    { q: 'Combien de temps pour préparer un appartement rempli avant un traitement des punaises de lit ?', a: 'Comptez plusieurs soirées plutôt qu’une journée épuisante. Commencez par le lit et ce qui le touche, continuez par le chevet, puis l’armoire la plus proche. Le reste peut attendre l’avis du technicien. En cas d’urgence, parce qu’un bébé est piqué par exemple, dites-le : nous vous indiquerons le minimum indispensable avant la visite.' },
    { q: 'Doit-on prévenir l’ami qui nous a donné un canapé infesté ?', a: 'Oui, et vite. Il a peut-être d’autres meubles touchés sans le savoir, et vous risquez de vous réinfester en allant dormir chez lui. Envoyez-lui la photo, sans reproche. S’il vit à Champigny, à Bry ou à Noisy-le-Grand, nous pouvons établir deux devis et traiter les deux logements à des dates proches.' },
  ],
}
export default plus
