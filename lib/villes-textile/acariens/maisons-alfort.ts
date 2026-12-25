import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Nez bouché toute l’année, surtout au lit : la literie est à examiner, mais seul un médecin peut dire si les acariens sont en cause.",
    "Chez vous à Maisons-Alfort, le technicien aspire, traite à la vapeur sèche ou à la neige carbonique, puis mesure l’humidité de chaque pièce.",
    "Le prix est fixé avant de venir, dès 120 € TTC pour une chambre, et le devis ne coûte rien.",
    "La prestation comprend une garantie de 1 an et un rapport écrit.",
    "Du square Dufourmantelle aux pavillons de Charentonneau, le bon traitement dépend de trois choses : l’âge des murs, la place du lit et les textiles gardés.",
  ],
  blocs: [
    { t: "h2", x: "Acariens, pollen, chat ou moisissure : mener l’enquête avant de traiter" },
    { t: "p", x: "Beaucoup de demandes commencent par la même phrase : « je crois que ce sont les acariens ». Parfois oui, parfois non. Avant de vous facturer quoi que ce soit, le technicien pose des questions, car traiter un matelas ne sert à rien si la gêne vient du bouleau d’en face ou d’un mur moisi. Voici la grille que vous pouvez remplir vous-même." },
    { t: "table", head: ["Votre observation", "Piste à explorer", "Première action"], rows: [
      ["Gêne au réveil, en toute saison", "Literie et acariens", "Aérer, laver à 60 °C, demander un devis"],
      ["Pire dehors, aux beaux jours", "Pollens", "En parler au médecin, garder le linge à l’intérieur"],
      ["Crise en caressant l’animal", "Allergènes du chat ou du chien", "Chambre interdite à l’animal"],
      ["Odeur de terre, points noirs au mur", "Moisissures", "Chercher la fuite, prévenir le bailleur"],
      ["Boutons au matin", "Un insecte piqueur", "Inspecter les coutures du matelas"],
    ] },
    { t: "p", x: "Plusieurs cases cochées ? C’est courant : un même foyer peut réagir à deux choses à la fois. L’ordre logique consiste à voir le **médecin**, puis à agir sur le logement avec ses indications. Notre métier commence là où le sien s’arrête." },

    { t: "h2", x: "Trois adresses maisonnaises, trois façons d’héberger des acariens" },
    { t: "h3", x: "Un appartement des années 1930, square Dufourmantelle" },
    { t: "p", x: "Cet ensemble d’habitations à bon marché compte 560 logements et figure à l’inventaire des monuments historiques. Dans un immeuble protégé, on ne perce pas une façade pour poser une grille. Il faut donc composer avec l’existant : conduits d’origine à garder ouverts, fenêtres à manœuvrer chaque jour, lit placé sur une cloison intérieure. Le technicien regarde aussi les **placards bas sous les fenêtres**, où l’on range volontiers les couvertures contre une paroi froide." },
    { t: "h3", x: "Un pavillon de Charentonneau ou des Planètes" },
    { t: "p", x: "Le parc de l’ancien château a été découpé en lotissement dès la fin du XIXe siècle. Ces rues comptent des maisons à étage, avec un rez-de-chaussée proche du sol et un escalier qui fait cheminée. L’air humide du bas monte et s’arrête dans la chambre la plus fraîche. C’est elle que l’on mesure, même si elle semble la plus propre." },
    { t: "h3", x: "Un logement des Juilliottes" },
    { t: "p", x: "Construit au début des années 1970 sur d’anciennes carrières comblées, ce quartier d’immeubles pose des questions de gaines communes et de pièces d’eau sans fenêtre. Si l’extraction faiblit, la buée de la douche gagne le couloir puis les lits. Un test de la bouche prend dix secondes et évite bien des lessives." },

    { t: "h2", x: "Quand la rivière monte : l’ordre à respecter après une entrée d’eau" },
    { t: "p", x: "La commune touche la Marne au nord et a connu la crue de 1910 dans sa partie ouest. Après une inondation, une remontée de nappe ou une machine qui déborde, tout le monde veut faire vite. Pourtant, un traitement réalisé sur du mouillé est perdu." },
    { t: "ol", items: [
      "**Pomper et sécher** : sols, plinthes, bas de cloisons, avec des appareils loués si besoin.",
      "**Jeter ce qui a bu** : matelas trempé, mousse de canapé, moquette collée. Prenez des photos pour l’assurance.",
      "**Désinfecter** les surfaces dures si l’eau venait de la rue ou des égouts.",
      "**Attendre une humidité stable**, relevée plusieurs jours de suite.",
      "**Traiter les textiles sauvés**, puis seulement réinstaller la chambre.",
    ] },
    { t: "p", x: "Pour la troisième étape, nous proposons une [désinfection du logement](/services/desinfection), que l’on peut programmer avec le reste. L’attestation et le rapport servent ensuite de pièces pour votre dossier." },

    { t: "h2", x: "Le traitement, geste par geste, dans une chambre maisonnaise" },
    { t: "p", x: "Le technicien étend une bâche propre à l’entrée de la pièce. Il ouvre le lit et suit toujours **le même circuit** : tête de lit, matelas, sommier, sol sous le lit, rideaux, fauteuil. L’aspiration est lente, croisée, avec un embout à fente pour le passepoil. La vapeur vient ensuite, bande après bande, sans revenir trop vite sur une zone chaude." },
    { t: "p", x: "Pour un surmatelas à mémoire de forme, une couverture en soie ou un siège verni, il prend la neige carbonique. Pour un simple coussin de coton, il vous le tend : la machine à laver fera mieux que lui. Le but n’est pas d’en faire le plus possible, mais de traiter **ce qui ne peut pas être lavé**. La page [acariens : méthodes et garanties](/services/acariens) explique les limites de chaque technique." },
    { t: "p", x: "Et l’acaricide ? Il se discute pour une moquette fixe ou des bureaux inoccupés le week-end. La personne qui l’applique est titulaire du Certibiocide. Elle affiche le délai de retour sur la porte et précise si le mobilier doit être essuyé." },

    { t: "h3", x: "Ce que nous vous demandons de préparer" },
    { t: "p", x: "La veille, lancez une lessive à 60 °C avec les draps, les taies et tout ce que l’étiquette autorise. Le matin, débarrassez le dessus du lit, les tables de chevet et le sol. Fermez les livres et les papiers dans une boîte, car une aspiration remue l’air. Si vous possédez un chauffage d’appoint, laissez-le éteint. Gardez enfin une **fenêtre accessible** : elle restera ouverte pendant le séchage." },
    { t: "h3", x: "Ce que vous verrez, et ce que vous ne verrez pas" },
    { t: "p", x: "Le bac de l’aspirateur se remplit d’une poudre grise très fine, qui surprend toujours. Ce n’est pas un tas d’acariens, mais un mélange de fibres, de peaux mortes et de débris. La vapeur, elle, ne laisse aucune trace visible, à peine une tiédeur. Vous ne verrez donc pas de « preuve » spectaculaire, et il faut se méfier des démonstrations trop théâtrales. Le résultat se juge sur les nuits suivantes et sur la régularité des gestes, pas sur une photo." },

    { t: "h2", x: "Chien sur le canapé, chat sur la couette : trouver un compromis" },
    { t: "p", x: "Ameli.fr recommande de fermer la chambre aux animaux et de les nettoyer régulièrement avec un gant humide. Dans la vraie vie, un chat qui dort au pied du lit depuis huit ans ne se laisse pas convaincre. Alors on hiérarchise : la chambre de la personne sensible lui est interdite, celle des autres reste négociable, et le canapé reçoit une couverture dédiée, lavée chaque semaine. L’animal perd lui aussi des peaux mortes, qui s’ajoutent aux nôtres dans le menu des acariens." },
    { t: "p", x: "Lors de notre passage, il attend dans une autre pièce. S’il se gratte beaucoup, cherchez d’abord du côté des [puces à Maisons-Alfort](/puces/maisons-alfort) : elles, contrairement aux acariens de la poussière, piquent." },

    { t: "p", x: "Un détail auquel on pense peu : la brosse. Peignez l’animal dehors ou sur un sol dur, jamais assis sur le tapis du salon. Rangez ses jouets en peluche avec ceux qui se lavent, et choisissez un griffoir en carton plutôt qu’une colonne recouverte de moquette, impossible à nettoyer." },

    { t: "h2", x: "Urgence de dernière minute : un invité allergique arrive dans une heure" },
    { t: "p", x: "Donnez-lui la pièce avec le moins de tissu, pas forcément la plus belle. Remplacez l’édredon par une couverture synthétique propre. Roulez la descente de lit et sortez-la. Aspirez puis aérez, dans cet ordre, afin que la poussière soulevée quitte la pièce. Demandez à votre invité s’il a son traitement avec lui. S’il respire difficilement, c’est le 15, et non un technicien, qu’il faut joindre." },
    { t: "p", x: "Notre base de Saint-Maurice n’est séparée de la ville que par la Marne. Nous prenons les appels à toute heure et le prix ne change ni le soir ni le dimanche." },

    { t: "h2", x: "Salles d’attente, écoles, hébergements : qui doit y penser ?" },
    { t: "p", x: "Le responsable d’un cabinet, d’une salle de spectacle ou d’un internat hésite souvent entre un nettoyage et une désinsectisation. La différence tient au résultat demandé : retirer des taches ou diminuer une population et ses allergènes. Pour les sièges très fréquentés, nous conseillons une **rotation** : un tiers des assises à chaque visite, ce qui évite de fermer la salle. L’entreprise de désinsectisation remet un document par passage, et le tarif professionnel est calculé sur devis." },

    { t: "h2", x: "Votre feuille de route : un soir, un samedi, un trimestre" },
    { t: "ul", items: [
      "**Chaque soir** : une pièce à dormir plus fraîche que le salon, et aucun linge humide près du lit.",
      "**Chaque samedi** : taies changées, plaid du canapé en machine, chiffon microfibre humide sur les meubles.",
      "**Chaque trimestre** : aspiration complète du matelas et des rideaux, vérification des housses.",
      "**Après chaque visite de la rivière au sous-sol** : aucun textile stocké en bas avant le retour au sec.",
    ] },
    { t: "p", x: "Un retour des symptômes ne veut pas dire que le traitement a échoué. Regardez ce qui a changé : nouveau coussin, chauffage collectif relancé, fenêtre restée close pendant des travaux. Si une hésitation subsiste avec un insecte piqueur, comparez avec notre article [acariens ou punaises de lit](/blog/acariens-ou-punaises-de-lit). À la limite sud de la commune, la page [acariens à Créteil](/acariens/creteil) traite des tours et des meublés." },
  ],
  faq: [
    { q: "J’habite un immeuble protégé : ai-je le droit de faire traiter mon logement ?", a: "Oui. Un traitement de literie ou de canapé ne modifie ni la façade, ni les menuiseries, ni les parties communes. Aucune autorisation n’est à demander pour un matelas. Les contraintes portent sur les travaux, par exemple un percement pour installer une ventilation. Dans ce cas, le bailleur ou le syndic se rapproche des services compétents. Notre technicien, lui, ne fixe rien aux murs et ne dépose aucun équipement." },
    { q: "Le bruit de la voie ferrée m’empêche d’ouvrir : comment aérer autrement ?", a: "Choisissez les moments creux et ouvrez très grand, mais brièvement. Si une autre pièce donne sur une cour, créez un passage d’air à travers le logement, portes intérieures ouvertes. Vérifiez que la grille d’entrée d’air est en place : il existe des modèles acoustiques, à demander au bailleur ou à un menuisier. Une fenêtre toujours fermée sans grille laisse l’humidité s’installer dans la chambre." },
    { q: "Un résultat de test positif aux acariens m’a été remis : que faut-il vous dire ?", a: "Vous n’avez pas à nous transmettre un document médical. Dites simplement quelles pièces votre allergologue vous conseille d’assainir et s’il a des consignes particulières, par exemple l’absence de tout produit. Nous adaptons la méthode et l’ordre de passage. Prévoyez de quitter la chambre pendant l’aspiration, puis revenez quand l’air a été renouvelé. Le suivi de votre santé reste entièrement entre ses mains." },
    { q: "Étudiant à l’école vétérinaire, je rentre avec des poils sur mes vêtements : que faire ?", a: "Changez-vous dans l’entrée et gardez un panier fermé pour ces vêtements, loin du lit. Lavez-les à la température la plus élevée permise par l’étiquette. Les poils eux-mêmes ne sont pas des acariens, mais ils transportent des allergènes et des squames. Dans une petite chambre, un matelas sous housse et une couverture lavable suffisent souvent à garder le couchage à l’écart de ces apports quotidiens." },
    { q: "Le matelas de mon chien doit-il être traité comme le mien ?", a: "Il se lave, c’est plus simple. Choisissez un coussin déhoussable et passez l’enveloppe à 60 °C chaque semaine si possible. Le garnissage supporte rarement cette température : aspirez-le et laissez-le sécher dehors. Remplacez-le dès qu’il s’affaisse. Pendant notre passage, le technicien peut traiter ce coussin à la vapeur, sans produit, à condition que l’animal ne l’utilise pas avant séchage complet." },
    { q: "Peut-on utiliser l’eau de Javel sur un matelas après une fuite ?", a: "Non. Elle décolore la toile, dégage une odeur irritante et mouille davantage la mousse. L’Assurance maladie la mentionne pour nettoyer des moisissures, pas pour la literie, et il ne faut jamais la mélanger à un autre produit ménager. Un matelas légèrement humide se sèche debout, avec un ventilateur. Un matelas gorgé d’eau se jette. Le doute se lève en pesant sur la mousse avec un linge sec." },
    { q: "Faut-il traiter aussi la voiture familiale ?", a: "Seulement si la gêne s’y manifeste. Un habitacle aspiré, des tapis secs et un filtre d’air changé régulièrement suffisent en général. Les sièges pour enfants retiennent beaucoup de miettes et de sueur : retirez la housse, lavez-la et nettoyez la coque. Pour une voiture qui a pris l’eau, l’odeur persistante indique une mousse mouillée sous la moquette ; un garage doit alors la déposer." },
    { q: "Quel délai entre votre traitement et la pose de la housse intégrale ?", a: "Il faut que le matelas soit parfaitement sec, sinon vous enfermez de l’humidité. Posez la paume bien à plat sur chaque face : aucune sensation de fraîcheur ne doit subsister. En pratique, laissez-le debout, fenêtre ouverte, puis habillez-le avant la nuit si le temps le permet. En cas de météo pluvieuse, dormez avec une simple alèse et attendez le lendemain pour fermer la housse." },
    { q: "Une exposition au froid de l’hiver, matelas sur le balcon, est-elle efficace ?", a: "Une nuit fraîche en région parisienne ne suffit pas à refroidir le cœur d’un matelas épais, et le brouillard peut le charger d’eau. Une heure au sec, en plein jour, aère la toile sans faire de miracle. La cryogénie est différente : la neige carbonique est projetée à très basse température, au contact direct du tissu. Rentrez le matelas avant la fin de l’après-midi." },
    { q: "Comment vérifier le sérieux d’un exterminateur qui propose un traitement anti-acariens ?", a: "Écoutez ses questions. S’il ne demande ni l’âge du matelas, ni l’humidité, ni la présence d’un asthmatique, il vend un produit, pas une solution. Exigez un devis écrit, la méthode prévue, les délais éventuels et une assurance professionnelle. Méfiez-vous d’une promesse de guérison ou d’un prix qui augmente sur place. Un certificat Certibiocide est indispensable pour toute application d’acaricide à usage professionnel." },
  ],
  sources: [
    { label: "Assurance maladie (ameli.fr), vivre au quotidien avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.ca.uky.edu/ef646" },
    { label: "Wikipédia, Maisons-Alfort (quartiers, square Dufourmantelle, crue de 1910)", url: "https://fr.wikipedia.org/wiki/Maisons-Alfort" },
  ],
}

export default fiche
