import type { FicheTextile } from '../types'

const x: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Pour faire reculer les acariens, il faut trouver d’où vient l’humidité, traiter les textiles concernés, puis choisir des matériaux qui ne les retiennent pas.",
    "La vapeur sèche et la cryogénie agissent au contact, sans biocide ; un acaricide appliqué par un professionnel peut les compléter sur une moquette étendue.",
    "Tarif : dès 120 € TTC la chambre. Le devis est gratuit, la garantie dure 1 an, et le prix ne change ni le soir ni le dimanche.",
    "Les maisons occupées de Santeny comptent en moyenne 5,7 pièces (Insee, 2023) : une enquête en cinq questions évite de traiter au hasard.",
    "Le but est une maison plus respirable. Pour une allergie, le parcours passe par un médecin.",
  ],
  blocs: [
    { t: "h2", x: "Question 1 : dans quelle pièce la gêne commence-t-elle ?" },
    { t: "p", x: "Une grande maison brouille les pistes. À Santeny, 57,3 % des résidences principales ont cinq pièces ou plus, et l’on passe de la chambre au bureau, du séjour à la salle de jeux. Faites le test à l’envers : pendant trois soirs, dormez dans une autre pièce, avec votre oreiller habituel. Si rien ne change, le suspect est l’oreiller. Si tout s’améliore, c’est la chambre d’origine." },
    { t: "p", x: "Recommencez avec le canapé : une soirée sur une chaise suffit parfois à désigner le fauteuil favori. Ces essais ne coûtent rien et valent un bon interrogatoire. Ils aident le médecin à décider s’il faut des tests cutanés, et ils nous disent où poser la machine en premier." },

    { t: "h2", x: "Question 2 : l’eau vient-elle du sol, du toit ou des habitants ?" },
    { t: "p", x: "Un acarien ne boit pas dans une flaque : il capte la vapeur de l’air. Peu lui importe donc que le Réveillon coule à cent mètres. Ce qui compte, c’est le chiffre affiché dans la chambre au petit matin. Encore faut-il comprendre d’où vient le surplus." },
    { t: "table", head: ["Origine", "Indice typique", "Moment où cela se voit", "Qui peut y remédier"], rows: [
      ["Le sol", "Auréole au bas du mur", "Toute l’année", "Maçon, spécialiste du bâti"],
      ["Le toit", "Tache qui grandit après la pluie", "Après un orage", "Couvreur"],
      ["Les habitants", "Vitres ruisselantes", "Au réveil, l’hiver", "Vous, en aérant"],
      ["La ventilation", "Odeur de douche dans le couloir", "Le soir", "Électricien ou chauffagiste"],
      ["Le linge", "Pic soudain sur l’hygromètre", "Les jours de lessive", "Vous, en déplaçant l’étendoir"],
    ] },
    { t: "p", x: "Trois lignes sur cinq se règlent sans nous. Nous préférons vous le dire avant : une **société de désinsectisation** qui vaporise un matelas posé contre un mur mouillé travaille pour rien. L’article [acariens et humidité de la maison](/blog/acariens-humidite-maison) donne la marche à suivre pour les relevés." },

    { t: "h2", x: "Question 3 : quels matériaux retiennent la poussière chez vous ?" },
    { t: "p", x: "Touchez, puis tapotez. Un coussin qui dégage un petit nuage dans un rayon de soleil a sa réponse. Les matières se classent en trois familles : celles qui s’essuient (bois verni, cuir, carrelage, vinyle), celles qui se lavent (coton, polyester, lin) et celles qui gardent tout (velours épais, laine bouclée, moquette, mousse nue)." },
    { t: "ul", items: [
      "**Têtes de lit** : préférez une planche peinte à un panneau matelassé.",
      "**Rideaux** : un voilage lavable et un store valent mieux que des doubles rideaux jusqu’au sol.",
      "**Assises** : une housse amovible, même simple, bat un tissu fixe.",
      "**Sols** : le tapis descend au salon, la chambre garde un sol nu.",
      "**Décoration** : abat-jour plissés, paniers à linge en tissu et tentures murales comptent aussi.",
    ] },
    { t: "p", x: "Dans une rénovation, ces choix pèsent plus lourd qu’un traitement annuel. Le quart des résidences principales de Santeny achevées entre 2006 et 2020 (24,6 %) a souvent déjà des sols lisses : l’effort peut alors se concentrer sur la literie." },

    { t: "h2", x: "Question 4 : avec ou sans produit, que choisir pour cette maison ?" },
    { t: "p", x: "Réglez la question matière par matière. La vapeur sèche convient à la plupart des matelas, aux sommiers tapissiers et aux canapés en tissu. La cryogénie prend les laines, les velours et les objets qui redoutent l’eau. L’acaricide reste réservé à la moquette, quand elle est vaste et qu’elle doit rester. Il n’a **aucun rôle dans un lit d’enfant**." },
    { t: "p", x: "Un point de vocabulaire : nous appelons « écologique » une méthode qui n’emploie aucun biocide, donc la chaleur, le froid et l’aspiration. Cela ne la rend pas magique. Elle agit sur ce qu’elle touche, et rien de plus ; d’où l’importance de la lenteur du geste et de la housse posée ensuite." },

    { t: "h2", x: "Question 5 : à quel moment faire venir le technicien ?" },
    { t: "p", x: "Quand les questions 1 et 2 ont une réponse. Vous pouvez aussi nous appeler plus tôt, au 07 68 07 72 19, pour y répondre ensemble : le conseil par téléphone et sur photo fait partie du devis gratuit. Voici ensuite le déroulé, tel que vous le verrez." },
    { t: "ol", items: [
      "**Arrivée** : protections aux pieds, tour de la maison avec vous, relevé de chaque pièce de nuit.",
      "**Tri** : ce qui part à la machine, ce qui se traite, ce qui sort de la chambre.",
      "**Extraction** : aspiration à filtre HEPA de la literie, des sièges et des bords de tapis.",
      "**Traitement** : chaleur ou froid selon l’étiquette, en commençant par le côté du dormeur sensible.",
      "**Contrôle** : vérification au toucher des coutures, sièges remis en place, fenêtres ouvertes.",
      "**Bilan** : rapport écrit, avec deux ou trois priorités, pas une liste interminable.",
    ] },
    { t: "h3", x: "Une dépendance ou un studio de jardin ?" },
    { t: "p", x: "Signalez-le. Un logement d’appoint chauffé par intermittence s’humidifie entre deux séjours, et son lit reçoit parfois l’ancien matelas de la maison. Nous l’inspectons au cours de la même visite, avec un prix distinct si un traitement s’avère utile. S’il n’y a ni couchage ni fauteuil, une simple aération suffit." },

    { t: "h2", x: "Urgence à Santeny : ce que vous pouvez faire avant 20 heures" },
    { t: "p", x: "Le magasin est encore ouvert ? Achetez une housse intégrale à fermeture éclair pour l’oreiller : c’est l’objet le plus proche du nez, donc le plus rentable. Lavez la taie, le drap et le pyjama au cycle le plus chaud autorisé. Passez un chiffon humide sur la table de chevet, la lampe et le cadre du lit, sans plumeau. Baissez le radiateur d’un cran." },
    { t: "p", x: "Si la respiration devient bruyante ou difficile, on ne parle plus de ménage : **composez le 15**. Pour tout le reste, notre équipe d’**exterminateurs** se déplace chaque jour, et un passage le matin laisse au lit la journée pour sécher." },

    { t: "h2", x: "École, crèche, chambre d’hôtes : des besoins différents, un même dossier" },
    { t: "p", x: "Une école demande un passage pendant les vacances et une liste des coussins à remplacer. Une micro-crèche tient à savoir ce qui a touché les matelas de sieste : avec la vapeur, la réponse est « de l’eau très chaude ». Une chambre d’hôtes veut une literie sèche avant l’arrivée de dix-sept heures. Dans les trois cas, vous recevez un **devis écrit**, une attestation et un calendrier adapté : intervention unique, quatre passages par an ou suivi mensuel." },

    { t: "h2", x: "Après le traitement : les saisons d’une maison de village" },
    { t: "p", x: "**Mars** : on ouvre les volets des pièces dormantes et l’on bat les tapis dehors. **Juin** : lavage des couettes, séchage au grand air s’il n’y a pas d’allergie aux pollens. **Septembre** : les relevés d’humidité reprennent, avant que l’habitude de fermer ne s’installe. **Décembre** : le sapin, les invités et les matelas gonflables arrivent ensemble ; aspirez ces derniers et rangez-les secs en janvier." },
    { t: "p", x: "Trois choses font repartir le compteur : une fuite laissée en attente, un meuble rembourré venu d’ailleurs, et la fatigue des bonnes habitudes. Notre garantie couvre l’intervention pendant un an, et la page [anti-acariens](/services/acariens) explique ce qu’elle comprend. Des petits trous dans les pulls en plus des éternuements ? Consultez la page [anthrènes à Santeny](/anthrenes/santeny), un tout autre animal. Pour un parent de l’autre côté du Réveillon, il existe une page [acariens à Marolles-en-Brie](/acariens/marolles-en-brie)." },
  ],
  faq: [
    { q: "J’élève des poules à Santeny : leurs acariens peuvent-ils venir dans mon lit ?", a: "Ce ne sont pas les mêmes. Le pou rouge des poulaillers est un acarien qui se nourrit du sang des volailles et peut piquer l’homme, alors que celui de la poussière ne pique jamais. Changez de veste après le poulailler et ne ramenez pas de paille dans la maison. En cas de boutons, montrez-les à un médecin et envoyez-nous une photo du poulailler." },
    { q: "Notre maison a une VMC neuve et pourtant ma fille éternue : que vérifier ?", a: "Le réglage et le trajet de l’air. Une installation récente peut être mal équilibrée, ou contrariée par un tapis qui bouche le bas d’une porte. Mesurez la chambre au réveil : si le taux reste sous 55 %, la ventilation fait son travail et la literie devient la première suspecte. Regardez l’âge de l’oreiller avant celui du matelas." },
    { q: "La fibre de bois ou la ouate de l’isolation attirent-elles les acariens de poussière ?", a: "Non, un isolant posé derrière une paroi fermée ne leur offre ni peau morte ni chaleur humaine. Ils vivent où vous vivez. L’isolation agit autrement : elle supprime les murs froids et la condensation, à condition que l’air soit renouvelé. Pendant les travaux, protégez les matelas sous plastique, car la poussière de chantier irrite elle aussi." },
    { q: "Faut-il traiter le lit du chien et celui des enfants le même jour ?", a: "C’est préférable si le chien dort dans la même pièce. Sa corbeille se lave plus facilement qu’elle ne se traite : housse en machine, mousse aspirée puis séchée dehors. Si l’animal se gratte, cherchez d’abord des puces, avec votre vétérinaire. Le traitement des acariens de poussière n’a aucun effet sur les parasites qui vivent sur sa peau." },
    { q: "Le prix augmente-t-il parce que Santeny est loin de votre base ?", a: "Non. Vous connaissez le montant avant le départ du véhicule, et il dépend des couchages, des textiles et de la méthode, pas de la distance. Notre base se trouve à Saint-Maurice, dans le même département. Regrouper la chambre, le canapé et la dépendance en une visite reste la façon la plus simple de faire des économies." },
    { q: "Un plaid en laine bouclée sur le canapé pose-t-il problème ?", a: "Il retient beaucoup de poussière et passe rarement à 60 °C sans feutrer. Suspendez-le dehors une fois par semaine par temps sec, secouez-le loin de la fenêtre, ou remplacez-le par un modèle en coton lavable si quelqu’un est gêné. Lors de l’intervention, confiez-le au technicien : le froid le traite sans le rétrécir." },
    { q: "Peut-on mesurer la quantité d’acariens dans un matelas ?", a: "Oui, de façon approchée. Des kits font réagir un échantillon de poussière et donnent un niveau, faible ou élevé, sans compter les individus. Un laboratoire peut aussi examiner la poussière au microscope. Dans une maison habitée, la réponse sera presque toujours positive : l’intérêt est de comparer avant et après, au même endroit, plutôt que de chercher un zéro." },
    { q: "Mon adolescent refuse que l’on touche à sa chambre : quel minimum obtenir ?", a: "Négociez trois points : la taie changée chaque semaine, la couette repliée le matin, les vêtements hors du lit. Ajoutez une housse intégrale posée une bonne fois, qu’il oubliera. Le reste peut attendre notre visite, qui se fait sans fouiller tiroirs ni affaires personnelles. Le technicien n’a besoin que du lit, du fauteuil et du bord du tapis." },
    { q: "Après des travaux de ponçage, la poussière contient-elle des acariens ?", a: "Pas plus qu’avant, mais elle irrite le nez et les yeux, ce qui prête à confusion. Attendez la fin du chantier pour juger. Aspirez les murs et le dessus des portes, lavez les sols à l’eau, puis sortez les matelas de leur protection. Si les éternuements persistent deux semaines plus tard, reprenez l’enquête du côté de la literie." },
    { q: "Une sieste dans le hamac ou au jardin est-elle préférable pour un allergique ?", a: "Côté acariens de poussière, oui : dehors, le tissu sèche et l’air circule. Côté pollens et aoûtats, moins, surtout en fin d’été dans l’herbe haute. Choisissez une terrasse, rentrez la toile le soir et lavez-la de temps en temps. Un hamac oublié sous un abri humide tout l’hiver ne vaut pas mieux qu’un vieux canapé." },
  ],
  sources: [
    { label: "Insee, dossier complet, commune de Santeny (94070), données 2023", url: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-94070" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.mgcafe.uky.edu/ef646" },
    { label: "santé.fr, Comment limiter la présence d’acariens dans son logement ?", url: "https://sante.fr/comment-limiter-la-presence-dacariens-dans-son-logement" },
    { label: "Wikipédia, Santeny", url: "https://fr.wikipedia.org/wiki/Santeny" },
  ],
}

export default x
