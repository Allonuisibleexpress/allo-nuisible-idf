import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Les anthrènes entrent souvent dans un appartement avec un objet : tapis de brocante, fauteuil récupéré, pelote de laine, costume ou coussin en plumes.",
    "À Ivry-sur-Seine, nous retrouvons l’objet responsable, nous l’isolons, puis nous traitons la pièce par aspiration, vapeur sèche, froid ou insecticide ciblé.",
    "Dès 120 € TTC pour un particulier, sur devis gratuit ; un atelier ou une réserve fait l’objet d’un chiffrage séparé.",
    "Chaque traitement ouvre droit à 1 an de garantie.",
    "Anciennes usines devenues ateliers, immeubles à terrasses, résidences neuves : ici, la question utile est « qu’est-ce qui est entré récemment ? ».",
  ],
  blocs: [
    { t: "h2", x: "Quel objet a fait entrer les anthrènes chez vous ?" },
    { t: "p", x: "Près de 88 % des logements ivryens sont des appartements. Beaucoup n’ont ni grenier ni toiture au-dessus d’eux, ce qui oriente l’enquête : avant d’accuser l’immeuble, on fait la **liste des arrivées des douze derniers mois**. Ouvrez l’historique de vos achats en ligne, repensez aux trottoirs, aux dons, aux vide-greniers. L’objet coupable est souvent celui dont on est le plus fier." },
    { t: "table", head: ["Objet arrivé chez vous", "Zone à inspecter", "Décision"], rows: [
      ["Tapis berbère ou kilim", "Envers et lisières", "Quarantaine, puis traitement"],
      ["Fauteuil trouvé dehors", "Toile de fond, agrafes", "Refuser si des mues sont visibles"],
      ["Manteau vintage", "Revers, poches, doublure", "Nettoyage avant l’armoire"],
      ["Laine à tricoter, feutre", "Cœur de la pelote, étiquette", "Boîte fermée et transparente"],
      ["Fleurs séchées, herbier", "Pied du bouquet", "Éloigner des textiles"],
      ["Coussin en plumes", "Couture et fermeture", "Laver ou remplacer"],
    ] },
    { t: "h3", x: "La quarantaine, mode d’emploi" },
    { t: "p", x: "Un grand sac transparent, une feuille blanche au fond, un nœud serré. Laissez l’objet plusieurs semaines dans une pièce claire et retournez le sac de temps en temps. Des grains sombres ou une peau velue sur la feuille donnent la réponse. Une absence de signe n’est pas une certitude, puisque les œufs peuvent mettre **dix à vingt jours à éclore** chez l’anthrène bigarré, mais elle réduit déjà beaucoup le risque." },

    { t: "h2", x: "Ateliers et plateaux ouverts : un terrain à part" },
    { t: "p", x: "Plusieurs sites industriels de la ville ont été reconvertis, et la Manufacture des Œillets accueille aujourd’hui des activités artistiques. Un ancien atelier possède de hautes fenêtres, un sol parfois en bois debout ou en béton fissuré, des tuyauteries apparentes. Les adultes gagnent les vitrages et y meurent ; leurs restes tombent au pied du mur et nourrissent les larves suivantes. C’est **un cercle discret** que seul un nettoyage du pied des baies interrompt." },
    { t: "p", x: "Pour un artiste textile, une costumière ou un relieur, la matière première est aussi la cible. Nous conseillons de séparer trois espaces : ce qui arrive, ce qui sert, ce qui dort. Les rouleaux de feutre et de laine se stockent debout, dans une gaine fermée, à distance du mur." },
    { t: "h3", x: "Et dans une résidence récente ?" },
    { t: "p", x: "Les plinthes y sont lisses et les sols continus, donc les abris manquent. Le foyer se limite souvent à un placard ou à un tapis. Regardez tout de même la gaine technique du couloir et le bac du ventilateur, où des poussières de chantier peuvent être restées." },

    { t: "h3", x: "Terrasses plantées et logements en étoile" },
    { t: "p", x: "Autour de Jeanne-Hachette, certains appartements se prolongent par une terrasse-jardin. Les adultes se nourrissent de pollen et de nectar, et peuvent donc passer d’un massif à une baie ouverte. Les angles vifs de ces logements forment aussi des recoins où un meuble carré laisse un triangle vide derrière lui. **C’est ce triangle qu’il faut aspirer.** Tenez les paniers de laine et les coussins à distance de la porte-fenêtre pendant la floraison." },

    { t: "h2", x: "Cinq indices à chercher avec une lampe et un rouleau adhésif" },
    { t: "p", x: "Passez un rouleau adhésif à vêtements dans un tiroir, puis observez sous la lampe ce qu’il a retenu. Recommencez sous un tapis et derrière un rideau." },
    { t: "ul", items: [
      "Une **enveloppe brune** rayée et ébouriffée, vide : la larve a grandi et laissé sa peau.",
      "Une **poudre grenue** au creux d’un pli, différente de la poussière cotonneuse.",
      "Un **duvet de laine** au sol, sous un vêtement pourtant immobile.",
      "Un **coussin qui perd ses plumes** par un trou net, sans couture ouverte.",
      "Un **point tacheté** qui se déplace lentement sur la vitre au printemps.",
    ] },
    { t: "p", x: "Vous avez des démangeaisons depuis que l’objet est chez vous ? Les soies de la larve peuvent irriter la peau, sans morsure. Un avis médical s’impose si cela dure. Mais un fauteuil d’occasion peut aussi transporter d’autres passagers : la page [punaises de lit à Ivry-sur-Seine](/punaises-de-lit/ivry-sur-seine) explique comment les distinguer." },

    { t: "h2", x: "Notre visite : une remontée de piste en appartement" },
    { t: "p", x: "Le technicien s’installe à la table et vous écoute cinq minutes. Il dessine un plan sommaire, y marque les insectes vus et la place des objets récents. Souvent, deux croix se rapprochent." },
    { t: "ol", items: [
      "**Isoler** : l’objet suspect est emballé avant d’être déplacé.",
      "**Élargir** : on contrôle les textiles situés à côté, puis ceux de la pièce voisine.",
      "**Aspirer** : pied des baies, joints de sol, dessous des meubles, intérieur des placards.",
      "**Traiter** : chaleur sur les tissus résistants, neige carbonique sur les pièces fragiles.",
      "**Décider** : garder, nettoyer, confier à un artisan ou jeter sous emballage.",
    ] },
    { t: "p", x: "Un plan annoté vous est laissé avec le rapport. Il servira si un doute revient dans six mois. Les étapes que nous suivons partout en Île-de-France sont décrites sur la page [se débarrasser des anthrènes](/services/anthrenes)." },

    { t: "h3", x: "Votre rôle avant notre arrivée" },
    { t: "p", x: "Préparez les dates d’achat, les annonces ou les factures : elles donnent une chronologie. Laissez les objets à leur place, même s’ils vous répugnent. Libérez une table et une prise électrique. Si vous partagez un atelier, prévenez les autres occupants et demandez-leur ce qu’ils ont apporté récemment. Un seul placard oublié, parce que sa clé est chez un collègue absent, peut faire perdre le bénéfice d’une visite." },

    { t: "h2", x: "Produit ou pas produit ? Ce que change la nature de l’objet" },
    { t: "p", x: "On ne pulvérise pas un kilim, un costume ou une sculpture en feutre. Les universités américaines qui étudient ces insectes déconseillent toutes deux l’insecticide sur les vêtements et la literie. Pour ces matières, les solutions sont le lavage, le pressing, le froid ou l’avis d’un restaurateur. L’insecticide garde un intérêt sur **le support** : fissure de dalle, dessous d’estrade, jonction entre plancher et mur." },
    { t: "p", x: "Une société de désinsectisation doit savoir dire non. Si l’essentiel du problème tient dans un seul tapis, le technicien le traite et repart ; il ne vend pas une pulvérisation de tout l’étage. Un exterminateur sérieux vous montre d’abord ce qu’il a trouvé." },

    { t: "h2", x: "Urgence : un fauteuil récupéré hier, des larves ce soir" },
    { t: "p", x: "Bonne nouvelle, vous l’avez vu tôt. Glissez le siège dans une housse à matelas ou deux grands sacs scotchés. **Laissez-le où il est** plutôt que de lui faire traverser l’appartement. Aspirez le carré de sol autour, l’accoudoir du canapé voisin et vos chaussettes. Ne le redescendez pas nu sur le trottoir : quelqu’un d’autre le prendrait." },
    { t: "p", x: "Photographiez les larves de près et envoyez l’image. Vous avez un retour en 5 minutes, même tard, et le week-end est au même prix que la semaine." },

    { t: "h2", x: "Théâtres, centres d’art, recycleries : organiser les entrées et les sorties" },
    { t: "p", x: "Dans un lieu culturel, les objets circulent d’un spectacle ou d’une exposition à l’autre. Dans une boutique solidaire, des sacs arrivent chaque jour. Le point commun, c’est le **sas** : une petite pièce, un sol nu, un éclairage fort et un registre. Tout ce qui contient de la laine, de la plume ou de la fourrure y passe." },
    { t: "p", x: "Nous pouvons aider à le dessiner, poser des pièges adhésifs et intervenir entre deux montages. Les plaquettes se lisent comme une carte : plus une zone capture, plus la source est proche. Contrat annuel ou passage unique, le prix est sur devis. L’hébergement et la santé ont les mêmes besoins pour leurs couvertures de réserve." },

    { t: "h3", x: "Écoles, crèches et bureaux" },
    { t: "p", x: "Le coin peluches, la malle à déguisements et le tapis de motricité sont à contrôler en premier dans un établissement pour enfants. Dans un bureau, regardez plutôt les cloisons en feutre, les fauteuils et la moquette sous les armoires. Nous intervenons hors présence du public, avec une fiche qui mentionne les méthodes utilisées et l’heure de réouverture. Une attestation est remise au responsable du site." },

    { t: "h2", x: "Garder un appartement sain quand on aime chiner" },
    { t: "p", x: "**Le jour de l’achat**, examinez sous une vraie lumière et négociez moins, regardez plus. **La première semaine**, l’objet reste emballé. **Le premier mois**, placez-le sur un drap clair. **Au changement de saison**, soulevez-le et contrôlez son voisinage. Ces quatre rendez-vous prennent moins d’une demi-heure en tout." },
    { t: "p", x: "Les rechutes ont souvent une histoire simple : le deuxième tapis du même vendeur, le carton de laine resté chez un ami, le coussin du chien oublié pendant le tri. Certains anthrènes complètent leur cycle en un à trois ans ; un objet entreposé sans contrôle peut donc se rappeler à vous longtemps après. Pour reconnaître chaque stade, gardez notre article sur le [développement de l’anthrène, de l’œuf à l’adulte](/blog/cycle-de-vie-anthrene). Vos voisins du sud disposent d’un calendrier mois par mois : [anthrènes à Vitry-sur-Seine](/anthrenes/vitry-sur-seine)." },
  ],
  faq: [
    { q: "Comment inspecter un tapis avant de l’acheter dans un vide-grenier ?", a: "Demandez à le retourner entièrement. Passez la main à rebrousse-poil : si des fibres se détachent en touffes, reposez-le. Regardez les lisières, les nœuds près des franges et la zone pliée. Tapez sur l’envers au-dessus d’une feuille blanche. Des peaux velues ou des grains réguliers sont éliminatoires. Un vendeur qui refuse que l’on déroule sa marchandise vous donne déjà une information utile." },
    { q: "Je travaille la laine chez moi : dois-je tout jeter ?", a: "Non. Séparez les lots par sacs transparents et examinez-les en commençant par les plus anciens. Les pelotes saines rejoignent des boîtes neuves. Celles qui sont légèrement atteintes peuvent être traitées par le froid, selon la fibre. Nettoyez ensuite l’étagère, le rouet ou la machine, où les brins s’accumulent. Gardez un petit stock en cours et fermez le reste : c’est la meilleure protection de votre matière première." },
    { q: "Les plantes de ma terrasse à Jeanne-Hachette attirent-elles les adultes ?", a: "Des fleurs riches en pollen peuvent en attirer, comme dans n’importe quel jardin. Cela ne signifie pas que l’appartement sera infesté. Évitez de placer un panier de laine ou un tapis juste derrière la porte-fenêtre, et secouez les coussins avant de les rentrer. Une moustiquaire mobile au printemps suffit souvent. Regardez aussi sous les bacs, où s’amassent parfois des insectes morts et des plumes." },
    { q: "Un colis de vêtements d’occasion peut-il être mis au congélateur ?", a: "Oui, à condition que l’appareil descende assez bas et que les pièces soient sèches. L’université de Californie conseille deux semaines dans un sac fermé, celle du Kentucky au moins sept jours à environ -18 °C. Ne surchargez pas le tiroir, car le froid doit atteindre le milieu du paquet. Laissez le sac revenir à la température de la pièce avant de l’ouvrir, pour éviter la condensation." },
    { q: "Le sol de mon atelier est en béton fissuré : que proposez-vous ?", a: "Une aspiration des fissures avec un embout fin, puis leur rebouchage quand c’est possible. Un béton nu ne nourrit pas les larves, mais ses fentes retiennent poils, fibres et insectes morts. Le technicien vérifie aussi l’arrière des étagères et le pied des radiateurs. Une application localisée peut compléter ce travail si des larves restent hors d’atteinte. Couvrez vos matériaux et vos outils avant notre arrivée." },
    { q: "Puis-je revendre un meuble qui a été traité ?", a: "Oui, si vous informez l’acheteur. Montrez-lui l’attestation, la date et la description de l’intervention, puis laissez-le inspecter librement. Attendez quelques semaines avant la mise en vente, le temps de vérifier qu’aucune trace nouvelle n’apparaît sur un drap clair placé dessous. Un prix un peu plus bas avec une histoire honnête vaut mieux qu’une réclamation. Ne donnez jamais un siège dont l’état reste douteux." },
    { q: "La cave de l’immeuble sert de débarras à tout le monde : est-ce un risque ?", a: "C’en est un pour les tapis, matelas et vêtements entassés là depuis des années. Vos affaires peuvent être contaminées par celles d’à côté. Remontez les textiles ou placez-les en caisses hermétiques posées sur des cales. Proposez au conseil syndical une journée de tri, avec enlèvement des encombrants. Un traitement de cave encore pleine donne peu de résultats, puisque la nourriture des larves reste sur place." },
    { q: "Mon propriétaire dit que c’est à cause de mes tapis : que répondre ?", a: "Cherchez les faits avant l’argument. Un rapport qui situe le foyer permet de savoir s’il se trouve dans votre tapis, sous un plancher ou dans une partie commune. Dans le premier cas, la dépense vous revient le plus souvent. Si l’infestation existait à votre entrée ou vient du bâtiment, écrivez au bailleur avec les preuves. L’état des lieux et les photos datées pèsent lourd dans la discussion." },
    { q: "Peut-on traiter un décor ou un costume entre deux représentations ?", a: "Cela dépend du délai et des matières. Un froid de quelques heures ne remplace pas une vraie durée de congélation. La neige carbonique peut agir en surface sur un élément robuste, après essai sur un endroit caché. Pour un costume fragile, prévoyez une doublure de remplacement et un isolement complet. Appelez dès la découverte : nous pourrons au moins assainir la loge, les portants et la malle de transport." },
    { q: "Pourquoi les larves semblent-elles préférer un seul coussin ?", a: "Parce que sa composition diffère de celle des autres. Une housse en coton peut cacher un garnissage de plumes, ou une étiquette mentionner un petit pourcentage de laine. Les traces de sueur et de nourriture rendent aussi un tissu plus attirant. Lisez les étiquettes, secouez chaque coussin dehors et comparez leur poids. Celui qui perd du duvet ou contient des peaux doit être isolé le premier." },
  ],
  sources: [
    { label: "Université de Californie (UC IPM), Carpet Beetles", url: "https://ipm.ucanr.edu/home-and-landscape/carpet-beetles/" },
    { label: "Université du Kentucky, Carpet Beetles (ENTFACT-601)", url: "https://entomology.ca.uky.edu/ef601" },
    { label: "Wikipédia, Anthrenus verbasci", url: "https://fr.wikipedia.org/wiki/Anthrenus_verbasci" },
    { label: "Wikipédia, Ivry-sur-Seine (logement, usines reconverties)", url: "https://fr.wikipedia.org/wiki/Ivry-sur-Seine" },
  ],
}

export default fiche
