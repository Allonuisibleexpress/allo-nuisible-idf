import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Punaise morte, engourdie ou simple peau vide : comment faire la différence ?" },
    { t: 'p', x: "**Touchez-la avec la pointe d'un crayon et regardez les pattes pendant une minute.** Un insecte mort ne réagit pas. Un insecte seulement intoxiqué bouge lentement une patte ou une antenne, parfois retourné sur le dos. Une peau vide, elle, ne pèse rien et laisse passer la lumière. Sur un sol comme celui de Vincennes, les trois peuvent se mélanger, et les confondre fausse tout le bilan." },
    { t: 'table', head: ["Ce que vous ramassez", "À quoi cela ressemble", "Ce que cela vous apprend"], rows: [
      ["Adulte mort", "Brun, 4 à 7 mm, immobile", "Une zone traitée a été traversée"],
      ["Insecte engourdi", "Une patte ou une antenne remue encore", "À enfermer, pas à laisser au sol"],
      ["Peau vide", "Couleur paille, translucide, creuse", "Une larve a grandi là, date inconnue"],
      ["Petite larve claire et vive", "À peine plus grosse qu'une tête d'épingle", "Un œuf a éclos : à signaler"],
      ["Grain noir, sec", "Ne ressemble pas à un insecte", "Déjection, ou simple miette"],
      ["Insecte rouge, gonflé", "Allongé, ventre plein", "Il a piqué récemment : notez où"],
    ] },
    { t: 'p', x: "La **peau vide** trompe le plus de monde. Avant d'atteindre l'âge adulte, une punaise change cinq fois de peau, rappelle l'université du Kentucky. Dix peaux ne font donc pas dix punaises. Gardez l'insecte engourdi ou la larve dans un petit flacon fermé, avec la date et la pièce écrites dessus. Pour comparer les tailles, notre guide de la [larve de punaise de lit](/blog/larve-punaise-de-lit) montre chaque stade en photo." },

    { t: 'h2', x: "Comment ramasser des dizaines de punaises mortes sans en semer ailleurs ?" },
    { t: 'p', x: "**Avec un adhésif pour les bords, un aspirateur à sac pour le reste, et jamais avec un balai.** Le balai pousse les insectes sous les plinthes et soulève la poussière. L'aspirateur convient au milieu de la pièce. Le long d'un mur qui a reçu un insecticide, demandez d'abord au technicien où passer : frotter cette bande avant le second passage retirerait une partie du produit." },
    { t: 'img', src: '/blog/rouleau-adhesif-peluches.jpg', alt: "Rouleau adhésif à peluches avec un manche noir, utile pour ramasser des punaises de lit mortes", legende: "Un **rouleau adhésif à peluches**, sur son manche. Il colle ce qu'il touche, sans souffle d'air ni frottement.", credit: 'Eric Luo', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Lint_Roller_(30942436745).jpg' },
    { t: 'ol', items: [
      "**Photographiez le sol avant d'y toucher**, une vue large puis un gros plan par angle, avec une pièce de monnaie pour l'échelle.",
      "**Enfilez des gants jetables et un masque.** Ouvrez la fenêtre et gardez la porte fermée.",
      "**Tamponnez les bords au rouleau adhésif**, sans rouler sur la plinthe. Pliez la feuille collante sur elle-même, puis jetez-la dans un sac.",
      "**Aspirez le centre de la pièce lentement**, avec l'embout nu plutôt qu'avec une brosse, où les insectes s'accrochent.",
      "**Sortez le sac aussitôt**, fermé dans un second sac noué, jusqu'à la poubelle extérieure.",
      "**Contrôlez vos semelles, le tuyau et les roulettes** à la lampe avant de quitter la chambre.",
    ] },
    { t: 'p', x: "Ne sautez pas l'étape du sac, même si tout semble mort. L'université du Kentucky le précise : une punaise peut survivre à l'aspiration. L'université Rutgers propose une astuce simple pour les grandes quantités : enfiler un mi-bas dans le tube, retenu à l'extérieur par un élastique. Les insectes restent dans le bas, que l'on retire et que l'on noue, et l'appareil n'est pas contaminé." },
    { t: 'callout', tone: 'info', title: "Combien en ramasser avant de nous appeler ?", x: "Il n'existe pas de seuil. Un **tas de mortes** n'est pas une urgence. Une seule punaise bien vive, dix jours après, mérite en revanche une photo et un message, sans attendre la date du second passage." },

    { t: 'h2', x: "La poussière laissée par les punaises peut-elle gêner la respiration ?" },
    { t: 'p', x: "**Elle contient de l'histamine, qui reste dans la maison après la mort des insectes, mais ses effets à long terme sont encore mal connus.** L'histamine est la substance que notre corps libère lors d'une allergie. Les punaises en rejettent beaucoup dans leurs déjections, car elle leur sert de signal pour se regrouper. En 2018, des chercheurs de Caroline du Nord en ont mesuré **plus de vingt fois plus** dans la poussière de logements infestés que dans celle de logements sains." },
    { t: 'p', x: "Le plus étonnant vient ensuite. Dans ces logements, un traitement par la chaleur avait fait disparaître les punaises. Trois mois plus tard, le taux d'histamine n'avait pas baissé. Une autre étude, publiée en 2025, a laissé vieillir ces dépôts neuf mois sur du bois et du tissu : aucun changement notable. Autrement dit, tuer les insectes et **nettoyer leurs traces** sont deux travaux différents, et le second n'arrive pas tout seul." },
    { t: 'p', x: "Faut-il s'inquiéter ? Les auteurs parlent d'un risque possible et réclament d'autres recherches, ils ne décrivent pas de maladie prouvée. La prudence consiste à nettoyer la literie en premier, puisque c'est là que les concentrations étaient les plus fortes dans une étude de 2023. Une personne asthmatique ne devrait pas se charger elle-même du ménage. Si une gêne respiratoire apparaît ou s'aggrave, voyez un médecin, et appelez le **15** en cas de difficulté à respirer." },

    { t: 'h2', x: "Peinture, papier peint, bois, tissu : comment nettoyer chaque surface tachée ?" },
    { t: 'p', x: "**Attendez la fin du traitement, puis commencez par le procédé le plus doux, en testant sur un endroit caché.** L'eau savonneuse dont nous parlions plus haut suffit souvent sur une peinture lavable. Elle n'est pas adaptée partout. Une peinture mate boit la tache, un papier peint se décolle, un bois brut l'absorbe en profondeur. L'étude de 2025 a comparé plusieurs produits ménagers, et le frottage appuyé y jouait un rôle important, tout comme les détachants." },
    { t: 'img', src: '/blog/eponge-double-face-jaune-verte.jpg', alt: "Éponge jaune à face abrasive verte, pour nettoyer des traces de punaises de lit sur une surface lavable", legende: "Une éponge à **deux faces** : la jaune est douce, la verte est abrasive. Seule la jaune convient à une peinture.", credit: 'Jiří Sedláček', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Small_yellow_green_sponge.jpg' },
    { t: 'table', head: ["Surface", "Ce que vous pouvez faire", "Ce qui l'abîme"], rows: [
      ["Peinture satinée ou lavable", "Éponge douce, eau savonneuse, essuyage", "Face abrasive"],
      ["Peinture mate", "Chiffon à peine humide, puis retouche", "Frotter en rond, l'auréole reste"],
      ["Papier peint", "Gomme de ménage à sec, sinon remplacer le lé", "Eau, éponge trempée"],
      ["Bois verni, plinthe peinte", "Chiffon humide et nettoyant multi-usage", "Vapeur insistante"],
      ["Bois brut", "Nettoyant et brosse, léger ponçage ensuite", "Détremper les fibres"],
      ["Draps, housses, rideaux lavables", "Machine à 60 °C si l'étiquette le permet", "Sécher avant que la tache parte"],
      ["Matelas", "Aspiration, chiffon peu mouillé, housse", "Détremper la mousse"],
    ] },
    { t: 'p', x: "L'eau de Javel et l'eau oxygénée figuraient parmi les produits les plus efficaces de cette étude, sur le bois brut comme sur le tissu. Elles décolorent aussi. Ne les mélangez jamais entre elles, ni avec du vinaigre, un détartrant ou un autre nettoyant, et aérez. Sur une literie, préférez la machine. Les taches de draps ont leur propre mode d'emploi dans [les taches noires sur les draps](/blog/taches-noires-draps-punaises-de-lit)." },

    { t: 'h2', x: "Un sol couvert de mortes prouve-t-il que c'est fini ?" },
    { t: 'p', x: "**Non : il mesure ce que le traitement a touché, pas ce qui reste caché.** Imaginez deux logements. Dans le premier, vous ramassez cent punaises mortes et plus rien ne bouge. Dans le second, trois mortes seulement, mais une piqûre fraîche chaque semaine. C'est le second qui doit inquiéter. Le nombre de cadavres dépend surtout de la taille de la colonie au départ." },
    { t: 'p', x: "Une équipe de l'université Rutgers, en 2016, a retenu un critère plus solide pour déclarer un appartement débarrassé : **trois contrôles successifs, espacés de deux semaines, sans aucune punaise**. Avec cette règle et des traitements répétés, le nombre d'insectes avait chuté de 98 % en un an dans les logements traités. Vous pouvez vous en inspirer chez vous. Comptez les semaines sans insecte vivant, sans piqûre nouvelle et sans tache fraîche, et non les mortes." },
    { t: 'ul', items: [
      "**Nettoyez une zone témoin** : un angle bien propre, photographié. Toute trace nouvelle à cet endroit sera récente.",
      "**Relevez toujours les mêmes points** : tête de lit, angle le plus touché, dessous du canapé.",
      "**Séparez les mortes des vivantes** dans vos notes, avec la date.",
      "**Donnez ces notes au technicien** lors du second passage : elles lui disent où insister.",
    ] },
    { t: 'p', x: "Si des insectes vivants réapparaissent après la seconde visite, ne recommencez pas à zéro. Notre article [pourquoi les punaises de lit reviennent](/blog/punaises-de-lit-reviennent-apres-traitement) aide à trouver la cause. Vous hésitez parce que vous ne trouvez plus rien, mais que les boutons continuent ? La [détection canine](/blog/detection-canine-punaises-de-lit) peut trancher, sur devis." },

    { t: 'h2', x: "Dans quel ordre remettre la pièce en état ?" },
    { t: 'p', x: "**D'abord vérifier, ensuite nettoyer, puis reboucher, et peindre en dernier.** L'envie de tout refaire dès les premières mortes est compréhensible. Mais une couche de peinture posée trop tôt recouvre les traces qui servent de repère, et un joint enferme ce qui vit encore derrière. Une entreprise de désinsectisation vous demandera toujours de garder ces indices visibles jusqu'à son retour." },
    { t: 'ol', items: [
      "**Second passage terminé et consigne levée** : le technicien vous dit quelles plinthes peuvent être lavées.",
      "**Grand ménage** : literie, murs, sols, dessous des meubles, avec gants et masque.",
      "**Deux semaines d'observation** sur des surfaces propres.",
      "**Rebouchage** des fentes, trous de chevilles et jours de plinthe.",
      "**Peinture ou papier peint**, sur un support sec.",
      "**Retour des meubles et des sacs de linge**, un par un, chacun contrôlé à la lampe.",
      "**Achat d'un matelas neuf**, si vous en aviez vraiment besoin. Lisez avant [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas).",
    ] },
    { t: 'p', x: "Vous êtes locataire ? Gardez vos photos datées, l'attestation et le rapport d'intervention avec le bail. En principe, le bailleur paie la détection et la désinfestation, selon le site de l'État sur les punaises de lit. Les murs tachés, eux, se règlent plus facilement avec une photo prise avant et après qu'avec un souvenir. Demandez son accord écrit avant de repeindre, car la couleur peut faire débat à l'état des lieux de sortie." },
    { t: 'p', x: "Une infestation du même genre chez vous, à Vincennes ou ailleurs en Île-de-France ? Appelez le 07 68 07 72 19, de jour comme de nuit : la réponse arrive en cinq minutes et le devis est gratuit. En urgence, une photo du sol et des angles aide déjà l'exterminateur à préparer son matériel. Notre [traitement des punaises de lit](/services/punaises-de-lit) peut associer insecticide professionnel, [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) et froid, selon les pièces et les personnes présentes." },
  ],
  faq: [
    { q: "Une punaise écrasée peut-elle libérer des œufs qui écloront ?", a: "Le risque est faible, mais ne l'écrasez pas quand même : une punaise gorgée laisse une tache de sang difficile à enlever. Collez-la sur un adhésif et repliez-le. Les œufs viables sont surtout ceux que la femelle a déjà collés dans les fentes." },
    { q: "Les punaises mortes attirent-elles d'autres nuisibles ?", a: "Des larves d'anthrènes ou de dermestes peuvent se nourrir d'insectes morts. C'est une raison de plus pour ne pas laisser de tas derrière un meuble ou sous une plinthe. Un ramassage soigné et un aspirateur vidé aussitôt règlent la question." },
    { q: "Mon chat ou mon chien a mangé une punaise morte, est-ce grave ?", a: "L'insecte lui-même pose peu de problème, mais il a pu toucher un insecticide. Relevez le nom du produit sur le rapport d'intervention et appelez votre vétérinaire, surtout en cas de salivation, de tremblements ou de vomissements. Tenez l'animal hors de la pièce jusqu'au ramassage." },
    { q: "Peut-on jeter les punaises mortes dans les toilettes ?", a: "Quelques-unes, oui. Pour un sol couvert, mieux vaut un sac fermé dans la poubelle extérieure, car le papier adhésif et les paquets de poussière bouchent les canalisations. N'envoyez jamais un insecte encore mobile dans une corbeille ouverte." },
    { q: "Pourquoi trouve-t-on des mortes dans une pièce où l'on ne dort pas ?", a: "Une punaise intoxiquée marche au hasard avant de mourir et peut finir loin de sa cachette. Il est aussi possible que cette pièce abritait déjà quelques insectes. Notez l'endroit et signalez-le, pour que la pièce soit contrôlée au second passage." },
    { q: "Je ne vois aucune punaise morte, le traitement a-t-il raté ?", a: "Pas forcément. Dans une petite infestation, les insectes meurent souvent à l'intérieur des fentes, hors de vue. Fiez-vous aux piqûres nouvelles, aux taches fraîches et aux pièges placés sous les pieds du lit, et laissez le second passage se faire." },
    { q: "Faut-il un appareil spécial pour aspirer cette poussière ?", a: "Un aspirateur à sac convient, si possible avec un filtre fin sur la sortie d'air. Évitez le modèle sans sac, qu'il faut vider en respirant ce qu'il contient. Aspirez fenêtre ouverte, avec un masque, et laissez la pièce au calme avant d'y dormir." },
    { q: "Combien de temps les traces restent-elles sur les murs ?", a: "Elles ne s'effacent pas seules. L'histamine qu'elles contiennent n'avait pas diminué après neuf mois dans une étude publiée en 2025. Nettoyez-les une fois le traitement terminé, puis surveillez les surfaces propres : une tache nouvelle devient alors un vrai signal." },
  ],
  sources: [
    { label: "PLOS ONE, 2018 : histamine dans la poussière de logements infestés (en anglais)", url: 'https://doi.org/10.1371/journal.pone.0192462' },
    { label: "Journal of Medical Entomology, 2025 : vieillissement et nettoyage de l'histamine des punaises de lit (en anglais)", url: 'https://doi.org/10.1093/jme/tjaf042' },
    { label: "Science of the Total Environment, 2023 : où se trouve l'histamine dans un logement infesté (en anglais)", url: 'https://doi.org/10.1016/j.scitotenv.2023.163180' },
    { label: "Étude 2016 sur la lutte à l'échelle d'une résidence (PubMed, en anglais)", url: 'https://pubmed.ncbi.nlm.nih.gov/25644070/' },
    { label: "Université du Kentucky : punaises de lit (en anglais)", url: 'https://entomology.ca.uky.edu/ef636' },
    { label: "Université Rutgers : lutte contre les punaises de lit, fiche FS1251 (en anglais)", url: 'https://njaes.rutgers.edu/fs1251/' },
    { label: "ARS Île-de-France : punaises de lit, prévention, piqûres et traitements", url: 'https://www.iledefrance.ars.sante.fr/punaises-de-lit-en-ile-de-france-prevention-piqures-et-traitements' },
    { label: "Punaises de lit : site d'information de l'État", url: 'https://stop-punaises.gouv.fr/' },
  ],
}

export default complement
