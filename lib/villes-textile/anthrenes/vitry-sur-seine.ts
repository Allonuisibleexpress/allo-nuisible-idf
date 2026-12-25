import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "La larve d’anthrène peut rester cachée de sept mois à près de deux ans selon l’espèce et le milieu : on la cherche donc toute l’année, pas seulement au printemps.",
    "Notre méthode à Vitry-sur-Seine : localiser la matière qui la nourrit, l’aspirer ou l’évacuer, puis traiter les textiles par la vapeur sèche ou la cryogénie.",
    "Le premier prix est affiché, dès 120 € TTC, et le devis reste gratuit.",
    "En cas de réapparition, la garantie de 1 an permet de nous faire revenir.",
    "Entre les grandes résidences et les quelque 5 000 jardins privés de la ville, le foyer peut se trouver au fond d’un placard comme sous un toit.",
  ],
  blocs: [
    { t: "h2", x: "Douze mois avec un anthrène : le calendrier d’une maison ou d’un appartement vitriot" },
    { t: "p", x: "On croit souvent qu’il s’agit d’un insecte de printemps. C’est l’adulte qui l’est. La larve, elle, travaille en silence le reste du temps. L’université de Californie donne pour l’anthrène bigarré un stade larvaire de **220 à 630 jours**. Voilà pourquoi un manteau intact en avril peut être percé en novembre sans que rien n’ait été vu entre les deux." },
    { t: "table", head: ["Période", "Ce que fait l’insecte", "Ce que vous pouvez faire"], rows: [
      ["Janvier et février", "Larves actives près du chauffage", "Déplacer un gros meuble par semaine, aspirer derrière"],
      ["Mars et avril", "Nymphes, premiers adultes", "Vérifier vitres, voilages et bas de rideaux"],
      ["Mai et juin", "Vols, fleurs, accouplement", "Moustiquaire, bouquets secoués dehors"],
      ["Juillet et août", "Pontes et jeunes larves", "Lainages lavés, boîtes fermées"],
      ["Septembre et octobre", "Croissance dans les recoins", "Nettoyer le grenier et les dessus d’armoires"],
      ["Novembre et décembre", "Trous découverts en sortant les pulls", "Isoler, photographier, appeler"],
    ] },
    { t: "p", x: "Ce calendrier est une moyenne : dans un logement très chauffé, les étapes se chevauchent. Il aide surtout à comprendre **quand un geste est rentable**. Traiter en hiver, avant la sortie des adultes, coupe la chaîne au bon endroit." },

    { t: "h2", x: "Pavillon du Plateau, immeuble des années 1960 : le foyer ne se cherche pas au même endroit" },
    { t: "h3", x: "En maison : la toiture, le garage, la buanderie" },
    { t: "p", x: "Les moineaux nichent sous une tuile, un nid de guêpes sèche dans les combles, une souris a laissé des poils derrière une cloison. Chacun de ces restes peut nourrir des larves pendant des mois. On commence donc **par le haut**, avec une lampe et un masque, avant de regarder les chambres. Dans le garage, le technicien ouvre les cartons de vêtements de bébé, les sacs de couchage et la vieille couverture du chien." },
    { t: "h3", x: "En appartement : le placard profond et la plinthe" },
    { t: "p", x: "Près de six logements sur dix ont été bâtis entre 1949 et 1974 dans la commune. Les placards intégrés de cette époque ont souvent un sol brut et des angles jamais peints. La poussière y colle, les fibres aussi. Dans le séjour, le tapis posé sous un canapé d’angle n’est soulevé qu’au déménagement. Ce sont ces deux zones qui ouvrent la visite." },
    { t: "p", x: "Reste le conduit de ventilation. Wikipédia rapporte que les adultes pondent dans les gaines d’aération, sous les meubles et sous les plinthes. La grille accessible se nettoie ; au-delà, c’est l’affaire du syndic ou du bailleur." },

    { t: "h2", x: "Les preuves à réunir avant d’accuser l’anthrène" },
    { t: "ul", items: [
      "Une **peau vide** brune, légère, hérissée de poils : c’est la signature la plus fiable.",
      "Des **grains minuscules**, de la taille d’un grain de sel, sous la zone rongée.",
      "Une laine **amincie en surface**, comme rasée, parfois sans trou net.",
      "L’absence de fils de soie : leur présence orienterait vers une mite.",
      "Un adulte immobile au pied d’une fenêtre, ventre en l’air.",
    ] },
    { t: "p", x: "Deux de ces indices au même endroit suffisent à ouvrir une recherche sérieuse. Un seul, isolé, peut dater du précédent occupant : les mues résistent des années à l’abri. Si vous hésitez avec une mite, notre comparaison [mites alimentaires ou mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à trancher." },

    { t: "h2", x: "La visite du technicien : trier, aspirer, traiter, contrôler" },
    { t: "p", x: "**Trier.** Nous étalons un drap clair et passons les textiles un par un. À gauche, ce qui est sain ; au milieu, ce qui se lave ; à droite, ce qui demande un traitement. Ce tri paraît long, il fait gagner des semaines." },
    { t: "p", x: "**Aspirer.** L’embout étroit suit les plinthes, les rainures de parquet, les charnières de placard et les deux faces du tapis. Le sac est retiré et fermé aussitôt, car il contient des œufs et des larves vivantes." },
    { t: "p", x: "**Traiter.** La vapeur sèche convient aux moquettes et aux tapis solides. La cryogénie prend en charge les tissus qui rétrécissent, les feutres et les objets collés. Un insecticide n’intervient qu’en appoint, sur les bordures et les fissures." },
    { t: "p", x: "**Contrôler.** Quelques plaquettes collantes restent en place. Vous nous envoyez une photo après plusieurs semaines, et nous comparons avec le point de départ. Tout ce qui concerne la biologie et les tarifs détaillés est sur la page [anthrènes : notre service](/services/anthrenes)." },

    { t: "h2", x: "Sans insecticide quand c’est possible, avec quand c’est utile" },
    { t: "p", x: "Un enfant qui joue au sol, un aquarium, une personne asthmatique : ces situations nous font privilégier l’aspiration, le lavage et les températures extrêmes. À l’inverse, un parquet disjoint sur toute une pièce offre des centaines de fentes ; une application précise y rend service, hors présence des habitants et des animaux. Le technicien vous explique son choix, note le produit dans le rapport et vous remet les consignes de retour. Un exterminateur qui traiterait tout l’appartement sans avoir soulevé un tapis passerait à côté du sujet." },

    { t: "h2", x: "Urgence un dimanche soir : le tapis du salon grouille" },
    { t: "p", x: "Ne le traînez pas dans l’escalier. Repliez-le sur lui-même, aspirez le sol découvert, puis enveloppez le rouleau dans une bâche fermée avec du ruban. Laissez-le dans la pièce où il se trouvait. Vérifiez les chaussons, le panier du chat et le bas des doubles rideaux, qui sont les voisins immédiats. Résistez à l’envie de vaporiser un aérosol : les larves en profondeur ne seraient pas atteintes et vous devriez quitter la pièce." },
    { t: "p", x: "Envoyez ensuite deux photos, l’une de près, l’autre de l’ensemble. Notre standard répond en 5 minutes, y compris le dimanche, et le tarif de nuit n’existe pas chez nous." },

    { t: "h2", x: "Musée, théâtre, atelier : quand la collection attire l’insecte" },
    { t: "p", x: "Vitry possède un musée d’art contemporain, plusieurs scènes et des lieux d’exposition. Les anthrènes sont une vieille connaissance de ce monde : Wikipédia note que l’espèce est parfois surnommée le « destructeur de musée ». Costumes, tentures, feutres de décor et instruments anciens réclament une règle claire : **rien n’entre en réserve sans quarantaine**. L’objet passe quelques semaines dans un sac transparent, on observe, puis on décide." },
    { t: "p", x: "Nous pouvons établir un plan de pièges, former l’équipe à reconnaître une mue et intervenir hors ouverture, sur devis. Aucune pulvérisation n’est faite sur une œuvre. Son traitement relève d’un restaurateur, et nous travaillons sur le local, pas sur la pièce exposée." },

    { t: "h2", x: "Pourquoi le problème revient, et comment couper court" },
    { t: "p", x: "Trois oublis reviennent toujours dans le raisonnement : le grenier que l’on a jugé « trop haut », le sac de l’aspirateur gardé au placard, le nid d’oiseaux que l’on pensait vide de tout. Le nid d’un oiseau protégé ne se retire pas sans autorisation, même vide ; on assainit alors le côté intérieur et on ferme le passage vers les pièces." },
    { t: "p", x: "Côté habitudes, préférez une boîte hermétique à un coffre en cèdre : l’université de Californie juge ce bois peu fiable, car son huile s’évapore avec le temps. Les poils et débris de rongeurs nourrissent aussi les larves ; en cas de doute, lisez [souris à Vitry-sur-Seine](/souris/vitry-sur-seine). Plus au nord, les lofts et ateliers ont leur page dédiée : [anthrènes à Ivry-sur-Seine](/anthrenes/ivry-sur-seine)." },
  ],
  faq: [
    { q: "J’ai un grand lilas devant la chambre : dois-je le couper ?", a: "Non. L’adulte visite de nombreuses fleurs riches en pollen, et supprimer un arbuste ne changerait pas grand-chose autour de vous. Agissez sur le passage : moustiquaire à maille fine, fenêtre fermée au plus chaud de la journée en mai et juin, bouquets secoués dehors. Le plus important reste de ne rien laisser à manger aux larves près de cette fenêtre, comme un tapis en laine ou un panier de pelotes." },
    { q: "Peut-on déposer un tapis infesté au local des encombrants de la résidence ?", a: "Pas sans l’emballer. Enroulez-le dans un film ou une bâche, fermez les extrémités et indiquez au feutre qu’il contient des insectes. Demandez au gardien le jour d’enlèvement, pour qu’il ne reste pas des semaines dans un sous-sol partagé. Avant cela, envoyez-nous une photo : un tapis abîmé seulement sur un bord peut souvent être aspiré, traité et conservé, ce qui coûte moins qu’un remplacement." },
    { q: "Les larves sont dans la chambre du bébé : faut-il le changer de pièce ?", a: "C’est plus confortable, même si l’insecte ne pique pas. Installez le lit ailleurs pendant la recherche, car les poils larvaires peuvent irriter une peau fragile. Lavez à chaud la gigoteuse, le tour de lit et les doudous qui le supportent. Le traitement se fera par aspiration et par le froid ou la chaleur. En cas de rougeurs, consultez votre médecin ou le pédiatre." },
    { q: "Mon placard intégré n’a pas de fond : que peut-on faire ?", a: "Un placard dont l’arrière donne directement sur un mur brut accumule des poussières impossibles à voir. Videz-le entièrement une fois, aspirez les angles, puis faites poser un panneau lisse ou un joint au ras du sol, avec l’accord du bailleur si vous louez. Conservez ensuite vos lainages dans des boîtes, et non en pile. Notre technicien peut vous montrer les ouvertures les plus utiles à fermer." },
    { q: "Les anthrènes s’attaquent-ils aux croquettes et aux céréales ?", a: "L’université du Kentucky signale que certaines espèces consomment aussi graines, céréales et aliments pour animaux. Si vous découvrez des larves velues dans un paquet, jetez-le dans un sac fermé, puis nettoyez l’étagère sans produit parfumé. Transvasez les croquettes dans un bac hermétique. Regardez ensuite dans la pièce voisine : le panier de l’animal, avec ses poils, constitue parfois le vrai point de départ." },
    { q: "Que faire si ma voisine du dessous en a aussi ?", a: "Comparez vos observations plutôt que vos soupçons : pièces concernées, dates, photos. Deux logements superposés avec des larves près de la même colonne d’aération font penser à une source partagée. Le syndic ou le bailleur doit alors en être informé par écrit. Si chacun a son propre tapis touché, il s’agit plus probablement de deux foyers sans lien, et deux traitements séparés suffisent." },
    { q: "Une location meublée à Vitry a été infestée par l’ancien occupant : qui agit ?", a: "Un logement loué comme résidence principale doit être exempt de nuisibles et de parasites, rappelle service-public.fr. Signalez vite la situation au propriétaire, avec des photos prises dès l’entrée. Il fait en général intervenir une entreprise pour les tapis, rideaux et placards qui lui appartiennent. Vos propres vêtements restent à votre charge. Demandez une copie de l’attestation, elle fixe la date et la nature du traitement." },
    { q: "L’aspirateur robot peut-il remplacer votre passage ?", a: "Il entretient les surfaces dégagées, et c’est déjà utile pour ramasser poils et cheveux. Il ne passe ni sous un tapis, ni derrière une armoire, ni dans l’angle d’un placard, où vivent justement les larves. Videz son bac à l’extérieur après chaque cycle si vous avez trouvé des mues. Gardez un aspirateur classique avec un embout fin pour les plinthes, une fois par semaine pendant la période critique." },
    { q: "Puis-je congeler moi-même un pull en laine ?", a: "Oui, s’il est sec et emballé dans un sac bien fermé. L’université du Kentucky recommande au moins une semaine à environ -18 °C, puis un retour à température ambiante sans ouvrir le sac, pendant une journée. Vérifiez que votre appareil atteint ce niveau. Cette solution vaut pour quelques pièces, pas pour un tapis ni pour un foyer installé sous une plinthe. Secouez et brossez le vêtement dehors ensuite." },
    { q: "Comment préparer mon logement avant l’arrivée du technicien ?", a: "Laissez tout en place, à une exception : dégagez un passage vers les placards et les tapis. Un grand rangement la veille déplacerait les indices et les larves. Préparez les sacs que vous avez déjà isolés, notez les pièces où vous avez vu des insectes et retrouvez l’étiquette des textiles précieux. Pensez à prévoir une solution pour le chat ou le chien si un produit devait être utilisé." },
  ],
  sources: [
    { label: "Université de Californie (UC IPM), Carpet Beetles", url: "https://ipm.ucanr.edu/home-and-landscape/carpet-beetles/" },
    { label: "Université du Kentucky, Carpet Beetles (ENTFACT-601)", url: "https://entomology.ca.uky.edu/ef601" },
    { label: "Wikipédia, Anthrenus verbasci", url: "https://fr.wikipedia.org/wiki/Anthrenus_verbasci" },
    { label: "Service-public.fr, logement décent", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2042" },
    { label: "Wikipédia, Vitry-sur-Seine (habitat, espaces verts, lieux culturels)", url: "https://fr.wikipedia.org/wiki/Vitry-sur-Seine" },
  ],
}

export default fiche
