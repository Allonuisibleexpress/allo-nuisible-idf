import type { FicheTextile } from '../types'

const x: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Contre les acariens, on assèche l’air, on traite la literie en profondeur, puis on l’enferme sous housse : ces trois actions ne donnent leur plein effet qu’ensemble.",
    "Nos outils sont la vapeur sèche et la neige carbonique, complétées par un acaricide professionnel si une grande surface de moquette l’exige.",
    "Comptez dès 120 € TTC pour une chambre, prix fixé avant la visite, avec un devis gratuit et une garantie de 1 an.",
    "Villecresnes réunit deux parcs très différents : un tiers des résidences principales date de 1971 à 1990 et près d’un quart de 2006 à 2020. Les premières se surveillent côté murs froids, les secondes côté ventilation.",
    "Une allergie se soigne chez le médecin ; nous nous occupons de la chambre.",
  ],
  blocs: [
    { t: "h2", x: "Maison de 1980 ou appartement neuf : où les acariens sont-ils le mieux ?" },
    { t: "p", x: "Dans les deux, pour des raisons opposées. Une maison ancienne offre des textiles accumulés et des parois froides ; un appartement récent offre une chaleur constante et un air qui dépend entièrement de sa ventilation. L’acarien se moque de l’année de construction : il lui faut de la peau morte, de la tiédeur et de l’eau dans l’air. L’université du Kentucky situe son confort vers **70 à 80 % d’humidité relative**." },
    { t: "p", x: "À Villecresnes, l’Insee recense 1 497 résidences principales achevées entre 1971 et 1990, et 1 085 entre 2006 et 2020. La comparaison ci-dessous aide à savoir dans quelle colonne vous êtes, car elle change l’ordre des travaux et parfois même la nécessité de nous appeler." },
    { t: "table", head: ["Question", "Maison de 1971 à 1990", "Logement de 2006 à 2020"], rows: [
      ["D’où vient l’eau ?", "Murs froids, sous-sol, linge", "Douches, cuisine, dormeurs"],
      ["Par où sort l’air ?", "Fuites et vieilles grilles", "Bouches mécaniques"],
      ["Sol des chambres", "Moquette ou parquet stratifié", "Sol souple ou stratifié"],
      ["Âge de la literie", "Souvent mêlé, une par époque", "Souvent achetée à l’entrée"],
      ["Premier geste", "Mesurer, puis trier", "Dépoussiérer les bouches"],
      ["Méthode courante", "Vapeur, et acaricide si moquette", "Vapeur et housses"],
    ] },

    { t: "h2", x: "Dans la maison : suivez la piste du froid" },
    { t: "p", x: "Posez la main sur le mur, derrière la tête de lit, un matin d’hiver. S’il est nettement plus frais que la cloison d’en face, l’air s’y refroidit et y dépose son eau. Le tissu du sommier, à quelques centimètres, boit cette humidité jour après jour. Déplacer le lit contre un mur intérieur ne coûte rien et change souvent plus que n’importe quel spray du commerce." },
    { t: "p", x: "Côté Réveillon, où le terrain descend jusqu’à 50 mètres d’altitude, une pièce en contrebas mérite d’être mesurée après une semaine de pluie, pas en plein mois d’août. Sur le plateau, le relevé se fait plutôt en janvier, volets fermés. Le même appareil, déplacé au bon moment, évite de **traiter une chambre saine** et d’oublier celle qui pose problème." },
    { t: "h3", x: "Les réservoirs discrets d’un pavillon" },
    { t: "ul", items: [
      "Le **surmatelas**, posé pour gagner en confort et jamais lavé depuis.",
      "Le tissu mural ou la **tête de lit capitonnée**, dont les boutons retiennent la poussière.",
      "Le vieux fauteuil descendu au garage, puis remonté pour un enfant qui s’installe.",
      "La **moquette d’escalier**, piétinée tous les jours et rarement aspirée dans les angles.",
      "Les doubles rideaux d’une baie, trop lourds pour la machine familiale.",
    ] },

    { t: "h2", x: "Dans le neuf : écoutez la ventilation avant de regarder le matelas" },
    { t: "p", x: "Une bouche mécanique qui ronronne n’aspire pas forcément. Approchez un mouchoir : il doit se plaquer. S’il tombe, démontez le cache, lavez-le, puis refaites l’essai. Vérifiez aussi que l’air passe sous les portes, car un tapis épais ou un bas de porte rajouté pour le bruit coupe le circuit entre la chambre et la salle d’eau." },
    { t: "p", x: "Au Bois d’Auteuil ou dans toute résidence récente, le syndic fait entretenir le caisson commun. Demandez la date du dernier passage lors de l’assemblée générale. Un immeuble bien ventilé n’empêche pas les acariens de vivre dans une literie, mais il leur retire l’eau, et l’animal se dessèche. En dessous de **50 % d’humidité**, il survit difficilement." },

    { t: "h2", x: "Comment être sûr que ce sont bien des acariens ?" },
    { t: "p", x: "À l’œil nu, impossible. On raisonne donc par recoupement. La gêne apparaît-elle en faisant le lit ? Disparaît-elle en vacances, dans une chambre au sol lisse ? Revient-elle dès le premier soir au retour ? Trois oui forment un faisceau d’indices, que le médecin transforme ou non en diagnostic au moyen de tests." },
    { t: "p", x: "Attention aux faux coupables. Une moisissure derrière un meuble, un chat, les pollens du jardin ou un parfum d’intérieur provoquent des signes voisins. Notre **technicien** ne pose jamais de diagnostic médical ; il vous dit en revanche ce qu’il voit : tissu humide, traces noires, poussière en nappe, insecte étranger à l’affaire." },

    { t: "h2", x: "Notre traitement en trois temps, quel que soit l’âge du logement" },
    { t: "h3", x: "Premier temps : assainir la pièce" },
    { t: "p", x: "Relevé d’humidité, contrôle des arrivées d’air, retrait des textiles inutiles. Cette étape dure peu, mais elle décide de la suite. Il nous arrive de vous conseiller de différer la vapeur de deux semaines, le temps qu’un mur sèche ou qu’une bouche soit réparée : traiter trop tôt serait vous faire payer un soulagement de courte durée." },
    { t: "h3", x: "Deuxième temps : traiter l’épaisseur" },
    { t: "p", x: "L’appareil à vapeur sèche avance lentement sur le matelas, une face puis l’autre, en insistant sur la zone du buste et de la tête où tombent le plus de squames. Les tissus délicats reçoivent la cryogénie. S’il reste une moquette collée sur tout un étage, un **acaricide homologué** peut être pulvérisé par un professionnel certifié Certibiocide ; vous recevez alors par écrit le délai de retour et la durée d’aération." },
    { t: "h3", x: "Troisième temps : fermer la porte" },
    { t: "p", x: "Une housse à fermeture éclair, posée sur les six faces, sépare le dormeur de ce qui resterait à l’intérieur. L’Assurance maladie recommande ce modèle intégral, pas la simple alèse à élastiques. Elle conseille aussi une literie synthétique, sans plumes ni laine, pour les personnes allergiques : gardez-le en tête au prochain achat." },

    { t: "h2", x: "Urgence : une chambre à préparer en quarante-huit heures" },
    { t: "p", x: "Bébé qui rentre de la maternité, parent qui revient d’une hospitalisation, colocataire allergique qui emménage : dites-le dès l’appel au 07 68 07 72 19. L’équipe se déplace 7j/7, soirs et jours fériés au même tarif. Pendant ce temps, videz la pièce de tout ce qui n’a pas à y dormir : livres, coussins, plaids, valises sous le lit. Une chambre nue se traite plus vite et plus complètement." },
    { t: "callout", tone: "info", title: "À éviter la veille de notre venue", x: "Ne mouillez pas le matelas avec un shampouineur et ne répandez ni bicarbonate ni huile essentielle dessus. L’eau ajoutée nourrit le problème, et les résidus gênent la vapeur." },

    { t: "h2", x: "Résidences pour aînés, haltes-garderies, salles associatives : un plan par pièce" },
    { t: "p", x: "Un gestionnaire cherche surtout à ne pas fermer. Nous découpons le site en lots : quatre chambres le matin, le salon pendant le déjeuner, la salle de sieste quand les enfants sont partis. Chaque lot repart sec. L’**attestation d’intervention** indique la date, les pièces et la méthode, et trouve sa place dans le classeur d’entretien. Contrats ponctuels, trimestriels ou mensuels, toujours sur devis. Un lieu qui prête des costumes ou des tapis de jeu gagne à les laver au retour, pas avant le prêt suivant." },

    { t: "h2", x: "Garder une chambre saine : une année à Villecresnes" },
    { t: "p", x: "**De janvier à mars**, on chauffe et on ouvre peu : dix minutes d’aération, matin et soir, comptent double. **D’avril à juin**, profitez du beau temps pour laver couettes, rideaux et housses de canapé. **En été**, laissez les volets mi-clos l’après-midi mais ouvrez tôt, avant que l’air extérieur ne soit lourd. **À l’automne**, contrôlez les bouches et passez l’aspirateur derrière les lits." },
    { t: "p", x: "Ce qui relance l’histoire tient souvent en un objet : un matelas prêté, un tapis hérité, un convertible acheté d’occasion. Inspectez-le dans le garage avant de le monter. Pour les réglages fins, voyez notre article sur [l’humidité et les acariens](/blog/acariens-humidite-maison) et la page du [traitement des acariens](/services/acariens). Une trace suspecte d’un autre genre dans la buanderie ? Nous traitons aussi les [cafards à Villecresnes](/cafards/villecresnes). Vos proches de l’autre côté de la vallée ont leur page : [acariens à Mandres-les-Roses](/acariens/mandres-les-roses)." },
  ],
  faq: [
    { q: "Notre appartement du Bois d’Auteuil est neuf : comment peut-il déjà contenir des acariens ?", a: "Ils sont arrivés avec vous. Le matelas, le canapé et les cartons de linge ont apporté leur population, invisible, le jour du déménagement. Un immeuble neuf contient aussi beaucoup d’eau dans ses enduits et sa chape pendant les premiers mois. Aérez généreusement la première année et enfermez la literie sous housse dès l’installation." },
    { q: "Faut-il traiter le garage d’un pavillon contre les acariens ?", a: "Non, sauf s’il abrite un couchage ou des fauteuils utilisés. Personne n’y dort, donc la nourriture manque. Surveillez plutôt ce qui en sort : un matelas d’appoint remonté pour les invités, un tapis roulé, un siège auto. Traitez ou lavez l’objet avant de le faire entrer dans une chambre, le garage lui-même peut attendre." },
    { q: "Une maison de retraite de Villecresnes peut-elle vous demander un devis ?", a: "Oui. Nous étudions la demande selon les consignes de la direction et la présence des résidents. Nous intervenons sur les textiles et les locaux, jamais sur le soin. Le devis précise les pièces, les méthodes sans biocide possibles et les horaires. Une attestation est remise après chaque passage, pour le dossier d’entretien." },
    { q: "Mon fils dort sous le toit et se plaint surtout en été : est-ce logique ?", a: "Oui. Une chambre sous combles emmagasine la chaleur, et un orage suffit à charger l’air en eau. Ouvrez tôt le matin, fermez aux heures chaudes, et évitez le surmatelas en mousse qui garde la transpiration. Si la gêne se limite à mai et juin et se manifeste aussi dehors, parlez plutôt de pollens avec son médecin." },
    { q: "Peut-on traiter un matelas à mémoire de forme à la vapeur ?", a: "Avec prudence. Certaines mousses supportent mal une chaleur prolongée, et l’étiquette du fabricant fait foi. Le technicien commence par retirer la housse lavable, vérifie la notice, puis choisit une vapeur brève sur le coutil ou la cryogénie. Pensez à retrouver la facture ou la référence du modèle avant notre visite, elle évite toute hésitation." },
    { q: "Combien de degrés faut-il dans une chambre pour gêner les acariens ?", a: "La fraîcheur aide, sans suffire. L’Assurance maladie retient une plage de 18 à 22 °C selon les pièces, et santé.fr conseille 17 °C la nuit. Baisser le radiateur sans aérer peut même faire monter l’humidité relative, puisque l’air froid retient moins d’eau. Associez toujours les deux gestes et contrôlez le résultat sur l’hygromètre, au réveil." },
    { q: "Nous vendons notre maison de Villecresnes : faut-il signaler des acariens à l’acheteur ?", a: "Les acariens de la poussière existent dans tout logement habité et ne font pas l’objet d’un diagnostic comme celui des termites. Vous partirez de toute façon avec la literie. Laissez plutôt une pièce sèche, une ventilation propre et une moquette aspirée ou retirée. Pour une question juridique précise sur la vente, votre notaire reste le bon interlocuteur." },
    { q: "La climatisation réversible protège-t-elle des acariens ?", a: "Elle assèche l’air en mode froid, ce qui leur déplaît, mais elle ne renouvelle pas l’air de la pièce. En chauffage, elle n’apporte pas ce bénéfice. Nettoyez les filtres de l’unité intérieure selon la notice, sinon elle souffle la poussière retenue. Gardez vos dix minutes de fenêtre ouverte par jour, même avec un appareil récent." },
    { q: "Une séance de vapeur louée en magasin donne-t-elle le même résultat ?", a: "Pas toujours. Beaucoup d’appareils grand public produisent une vapeur chargée d’eau, qui mouille le cœur du matelas et y laisse l’humidité que les acariens apprécient. La vapeur sèche professionnelle est plus chaude et contient moins d’eau. Si vous louez malgré tout, testez un petit coin, avancez lentement et laissez sécher une journée complète, fenêtres ouvertes." },
    { q: "À quelle période de l’année prendre rendez-vous à Villecresnes ?", a: "Deux fenêtres sont pratiques : en septembre, avant de refermer la maison pour l’hiver, et en avril, quand les couettes sèchent dehors. Mais une gêne installée n’attend pas la saison. Les textiles gardent leurs allergènes toute l’année, et nous intervenons chaque jour. Choisissez surtout un moment où la chambre pourra rester ouverte quelques heures après le passage." },
  ],
  sources: [
    { label: "Insee, dossier complet, commune de Villecresnes (94075), données 2023", url: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-94075" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.mgcafe.uky.edu/ef646" },
    { label: "Assurance maladie, Vivre avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "santé.fr, Comment limiter la présence d’acariens dans son logement ?", url: "https://sante.fr/comment-limiter-la-presence-dacariens-dans-son-logement" },
    { label: "Wikipédia, Villecresnes", url: "https://fr.wikipedia.org/wiki/Villecresnes" },
  ],
}

export default x
