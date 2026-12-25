import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "À quelle heure rentrer après la pulvérisation, et dans quel ordre ?" },
    { t: 'p', x: "**Pas avant quatre heures, puis une heure d'aération au minimum, sauf délai plus long écrit par le technicien.** La Ville de Paris donne ces deux repères : le produit agit dans un logement fermé et sans occupant, puis on renouvelle l'air avant de se réinstaller. L'heure qui compte est celle de la **fin** du traitement. Demandez-la avant de partir et notez-la dans votre téléphone, avec l'heure de retour prévue." },
    { t: 'p', x: "Le danger le plus banal, c'est la porte rouverte trop tôt. Une étude publiée en 2024 a repris 1 056 expositions à des insecticides contre les punaises de lit, signalées aux centres antipoison français entre 1999 et 2021. Près de quatre sur dix concernaient des personnes qui n'appliquaient rien : des occupants, souvent revenus prématurément pour des clés oubliées, une alarme ou parce qu'on leur avait mal indiqué le délai. Les troubles étaient le plus souvent légers : toux, gêne pour respirer, maux de tête, nausées." },
    { t: 'p', x: "Avant de fermer, prenez donc clés, papiers, chargeur, médicaments, lunettes, doudou et laisse du chien. Prévenez aussi la personne qui possède un double. Au retour, un seul adulte entre d'abord, ouvre les fenêtres en grand et ressort. La famille attend la fin de l'aération ailleurs, et les plus fragiles rentrent en dernier." },
    { t: 'ul', items: [
      "**Femme enceinte, bébé de moins de 18 mois, asthme ou maladie respiratoire** : la province canadienne du Manitoba recommande douze heures d'absence au lieu de quatre. Prévoyez une nuit ailleurs, en emportant du linge propre et traité.",
      "**Jeune enfant qui rampe** : la Ville de Paris demande de le tenir éloigné des pièces traitées pendant plusieurs jours, car il touche les plinthes et porte ses mains à la bouche.",
      "**Odeur persistante ou gorge qui pique** : ressortez, aérez encore, puis appelez l'entreprise de désinsectisation avant de vous installer.",
    ] },
    { t: 'callout', tone: 'warn', title: "Malaise après le retour : les bons réflexes", x: "Sortez à l'air libre et appelez le centre antipoison de Paris au **01 40 05 48 48**, ou le **15** si la personne respire mal ou perd connaissance. Ne faites pas vomir. Le lait n'est pas un antidote. Gardez sous la main le nom du produit, inscrit sur le rapport d'intervention." },

    { t: 'h2', x: "Aquarium, frigo, lit de bébé : que protéger avant de fermer la porte ?" },
    { t: 'p', x: "**Sortez d'abord tout ce qui vit, puis tout ce qui touche la bouche ou la peau.** Certains insecticides de la famille des pyréthrinoïdes sont très toxiques pour les poissons, même à faible quantité dans l'eau, et les chats y sont plus sensibles que les chiens, car ils les éliminent lentement. Signalez chaque animal dès la prise de rendez-vous, y compris le hamster du petit dernier ou les poissons d'un voisin en vacances." },
    { t: 'table', head: ["À protéger", "Avant votre départ", "Au retour"], rows: [
      ["Aquarium", "Transfert conseillé, sinon couvercle étanche et pompe à air coupée selon la consigne", "Pièce aérée avant de découvrir et de relancer la pompe"],
      ["Chat, chien, rongeur", "Départ avec vous, gamelles et litière sorties", "Retour quand tout est sec"],
      ["Aliments, vaisselle", "Placards fermés, corbeille de fruits au réfrigérateur", "Laver ce qui est resté dehors"],
      ["Tétines, jouets, doudous", "Sac fermé, hors de la pièce", "Sortie au compte-gouttes, objets propres"],
      ["Lit de bébé", "Signalé au technicien, literie retirée", "Draps lavés à 60 °C, lit loin des plinthes"],
      ["Brosses à dents, serviettes", "Dans un sac, salle de bains comprise", "Remises en place après l'aération"],
      ["Médicaments", "Emportés ou enfermés", "Vérifier que rien n'est resté sur la table de nuit"],
    ] },
    { t: 'p', x: "Pour la chambre d'un nourrisson, nous proposons d'abord la vapeur sèche ou la neige carbonique, qui n'y laissent aucun insecticide. L'université Cornell est claire sur ce point : la literie des enfants et des malades ne doit pas recevoir de produit. Le guide [punaises de lit et bébé](/blog/punaises-de-lit-bebe) détaille l'organisation de la chambre. Pour un parent sous tutelle ou curatelle, le devis part chez le tuteur ou le curateur." },

    { t: 'h2', x: "Que faut-il laver, et que ne faut-il surtout pas laver ?" },
    { t: 'p', x: "**Lavez ce que touchent la peau et les aliments, laissez tranquilles les plinthes, les fentes et le dessous du lit.** Un produit dit rémanent reste actif en séchant là où il a été posé. Une punaise qui sort d'une fissure trois jours plus tard doit traverser cette bande. La serpillière passée le long du mur efface la barrière, sans que rien ne se voie." },
    { t: 'table', head: ["Zone", "Après le retour", "Pourquoi"], rows: [
      ["Table, plan de travail", "Laver avant le premier repas", "Contact avec les aliments"],
      ["Poignées, interrupteurs", "Essuyer avec un chiffon humide", "Contact répété avec les mains"],
      ["Centre des pièces, sol", "Laver selon la consigne reçue", "Pieds nus et jeux d'enfants"],
      ["Plinthes, bas des murs", "Ne pas laver", "Passage obligé des punaises"],
      ["Fentes, seuils, pieds de lit", "Ne pas laver, ne pas aspirer", "Le produit y est utile entre les passages"],
      ["Dessous du sommier", "Laisser en l'état", "Zone sans contact avec la peau"],
    ] },
    { t: 'p', x: "La Ville de Paris conseille de nettoyer les sols, sauf les plinthes, et les surfaces en contact direct avec la peau avant de se réinstaller. Notre recommandation est de faire préciser ce point **pièce par pièce** par le technicien, car tout dépend de l'endroit où il a pulvérisé. Faites-le écrire : « salon, sol lavable ; chambre, attendre le second passage », par exemple. L'aspirateur suit la même règle, uniquement sur les surfaces non traitées." },
    { t: 'p', x: "Ne remettez pas non plus vos affaires contre les murs. Les sacs de linge restent fermés, loin des plinthes, et vous n'ouvrez que ce qu'il faut pour la semaine. Un vêtement porté dehors ne se pose pas sur le lit. Pour tout ce qui se prépare avant la visite, suivez la [liste de préparation du logement](/blog/preparer-logement-traitement-punaises-de-lit)." },

    { t: 'h2', x: "Encore des punaises trois jours après : le traitement a-t-il échoué ?" },
    { t: 'p', x: "**Non, en voir quelques-unes pendant les premiers jours est habituel.** Certaines matières actives demandent plusieurs jours pour tuer, rappelle l'université de Californie. Un insecte intoxiqué sort en plein jour, marche mal, se retourne : c'est inhabituel pour une punaise en bonne santé, qui fuit la lumière. Les œufs, eux, ne sont pas traversés par la plupart des insecticides, et de toutes petites larves claires peuvent donc apparaître la semaine suivante. Les repères ci-dessous aident à trier, sans remplacer l'avis du technicien." },
    { t: 'img', src: '/blog/larve-punaise-apres-repas.jpg', alt: "Très jeune larve de punaise de lit, abdomen rouge, visible après un traitement insecticide quand un œuf a éclos", legende: "Une **larve minuscule** après un repas. En trouver une à la deuxième semaine signale un œuf éclos, ce que le second passage est chargé de traiter.", credit: 'NY State IPM Program at Cornell University', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Bed_bug_nymph_after_a_blood_meal_(9789549934).jpg' },
    { t: 'ul', items: [
      "**Jours 1 à 3** : insectes ralentis ou morts, au sol et près du lit. Ramassez-les avec un ruban adhésif et prenez une photo.",
      "**Jours 4 à 10** : les découvertes doivent se faire rares. Notez l'endroit et l'heure, sans ajouter de produit.",
      "**Jours 10 à 15** : une petite larve vive n'a rien d'anormal. Gardez-la dans un flacon pour le technicien.",
      "**Après le second passage** : un insecte mobile et bien vif plus de deux semaines après justifie un appel, photo à l'appui.",
    ] },
    { t: 'img', src: '/chantiers/punaises-vincennes-mortes-1.jpg', alt: "Punaises de lit mortes regroupées dans un angle sur une surface en bois, après un traitement à Vincennes", legende: "Des **punaises mortes** accumulées dans un angle, photographiées lors d'un autre chantier, à Vincennes.", credit: 'Allo Nuisible IDF', licence: 'photo de chantier' },
    { t: 'p', x: "N'achetez surtout pas une bombe pour achever les survivantes. Elle les ferait fuir des zones traitées et ajouterait un second produit dans l'air que vous respirez. Le chantier de [Vincennes, punaises mortes en nombre](/blog/punaises-de-lit-vincennes-punaises-mortes) montre qu'un tas d'insectes au sol est plutôt bon signe. Au-delà du second passage, comparez votre situation avec les [causes de réinfestation](/blog/punaises-de-lit-reviennent-apres-traitement)." },

    { t: 'h2', x: "Voisins, syndic, gaines : faut-il traiter plus d'un appartement ?" },
    { t: 'p', x: "**Il faut au moins inspecter les logements collés au vôtre : à gauche, à droite, au-dessus, en dessous et en face.** En 2015, des chercheurs ont marqué des punaises dans des appartements : ils en ont retrouvé chez les voisins de cinq logements sur six. Dans une autre résidence suivie par la même équipe, un seul foyer avait gagné plus de la moitié des 223 logements en 41 mois, le plus souvent par des appartements mitoyens." },
    { t: 'img', src: '/blog/couloir-immeuble-portes.jpg', alt: "Couloir intérieur d'un immeuble avec des portes d'appartements de chaque côté", legende: "Portes face à face et moquette continue : quand un **logement est traité**, ceux du même palier méritent une inspection dans la foulée.", credit: 'Kurtkaiser', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Apartment_hallway.jpg' },
    { t: 'p', x: "Un gestionnaire ignore souvent l'ampleur du problème. Dans une étude de 2016, il n'avait pas connaissance de 71 % des 55 appartements infestés de la résidence, les occupants n'ayant rien dit. Un message court suffit : la date de votre traitement, l'étage, une photo, et la proposition d'une visite commune. En location, le bailleur prend en charge la détection et la désinfestation, d'après le site de l'État sur les punaises." },
    { t: 'p', x: "Demandez aussi que les passages de tuyaux soient rebouchés côté gaine, **après** le traitement. Nos conseils pour ouvrir le dialogue sans accuser personne sont dans [punaises de lit chez le voisin](/blog/punaises-de-lit-chez-le-voisin-que-faire), et les démarches propres aux résidences sociales dans [punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social). Un véhicule discret est possible sur demande." },

    { t: 'h2', x: "Second passage : ce que notre technicien vérifie et ce que dit le rapport" },
    { t: 'p', x: "**Il vise les larves sorties des œufs, dans les mêmes zones, une dizaine à une quinzaine de jours plus tard.** La Ville de Paris parle d'environ deux semaines entre deux traitements chimiques et de deux passages au minimum. Il a lieu même si vous n'avez plus rien vu. Préparez la visite comme la première, mais en plus léger : affaires toujours en sacs, lit accessible, plinthes dégagées, et votre relevé des insectes aperçus." },
    { t: 'p', x: "Le rapport d'intervention mérite d'être rangé avec le bail. Il indique les zones traitées, les produits employés et nos recommandations. L'étude des centres antipoison montre à quoi il sert : dans environ la moitié des cas où la substance restait inconnue, un professionnel était venu sans dire ce qu'il avait appliqué. Un médecin répond bien mieux avec un nom écrit." },
    { t: 'p', x: "Allo Nuisible IDF, société de désinsectisation de Saint-Maurice, intervient dans toute l'Île-de-France, tous les jours et la nuit en cas d'urgence, sans supplément. Ses techniciens sont titulaires du Certibiocide. Le [traitement des punaises de lit](/services/punaises-de-lit) commence à 290 € TTC, deux passages et garantie d'un an compris. Si la pulvérisation ne convient pas à votre foyer, notre guide [sans insecticide](/blog/punaises-de-lit-sans-insecticide) présente les autres voies." },
  ],
  faq: [
    { q: "Puis-je repasser chercher un objet pendant les quatre heures ?", a: "Non, même pour une minute. Les expositions relevées par les centres antipoison viennent souvent d'un retour trop rapide. Appelez le technicien, il vous dira si l'attente peut être aménagée. Préparez un sac avant de partir, avec clés, médicaments, papiers et chargeur." },
    { q: "Peut-on utiliser la cuisine le soir du traitement ?", a: "Oui, une fois le délai et l'aération respectés. Lavez le plan de travail, la table et la vaisselle restée à l'air libre avant de préparer le repas. Jetez les aliments laissés découverts dans une pièce traitée. Le réfrigérateur et les placards fermés ne demandent rien de plus." },
    { q: "Comment protéger un aquarium qu'on ne peut pas déplacer ?", a: "Dites-le au technicien avant le rendez-vous, avec la taille du bac et la pièce. Il peut écarter la pulvérisation de cette pièce et y employer le froid ou la vapeur. Si le bac reste, il se couvre hermétiquement et la pompe à air s'arrête pendant le traitement, car elle aspire l'air de la pièce." },
    { q: "Mon chat a marché sur une plinthe encore humide, que faire ?", a: "Isolez-le pour qu'il ne se lèche pas et appelez aussitôt un vétérinaire ou un centre antipoison vétérinaire, en donnant le nom du produit. Tremblements, salivation ou démarche hésitante imposent une consultation en urgence. N'appliquez aucun autre produit sur son pelage." },
    { q: "Quand puis-je refaire le ménage normalement ?", a: "Après le second passage et selon la consigne du technicien. D'ici là, nettoyez les surfaces de contact et le centre des pièces autorisées, sans mouiller le bas des murs. Si un liquide a été renversé sur une zone traitée, épongez et signalez-le lors de la visite suivante." },
    { q: "Le produit laisse-t-il une odeur ou des taches ?", a: "Un produit à effet durable sent peu ou pas du tout, d'après les autorités du Manitoba, alors qu'un aérosol laisse une odeur. Signalez avant l'intervention les papiers peints fragiles, la soie et les bois cirés : le technicien adapte la méthode ou la zone." },
    { q: "Faut-il changer les draps le soir même ?", a: "Oui. Mettez des draps propres, lavés à 60 °C ou passés au sèche-linge, et sortis d'un sac fermé au dernier moment. Gardez le lit écarté du mur, sans couverture qui traîne. Les draps clairs facilitent la surveillance des taches pendant les semaines suivantes." },
    { q: "Un voisin refuse l'inspection, le traitement sert-il quand même ?", a: "Oui, il réduit la population chez vous et limite les piqûres. Le risque de retour reste plus élevé. Informez par écrit le bailleur ou le syndic, gardez des pièges près du mur mitoyen et prévoyez une surveillance plus longue." },
  ],
  sources: [
    { label: "Ville de Paris : tout savoir sur les punaises de lit", url: 'https://www.paris.fr/pages/tout-savoir-sur-les-punaises-de-lit-et-que-faire-en-cas-d-infestation-24844' },
    { label: "Scientific Reports, 2024 : intoxications liées aux insecticides contre les punaises de lit en France (en anglais)", url: 'https://doi.org/10.1038/s41598-024-67727-x' },
    { label: "Centres antipoison français", url: 'https://centres-antipoison.net/' },
    { label: "Province du Manitoba : questions fréquentes sur les punaises de lit", url: 'https://www.gov.mb.ca/bedbugs/faq.fr.html' },
    { label: "NPIC : pesticides et enfants (en anglais)", url: 'http://npic.orst.edu/health/child.html' },
    { label: "NPIC : fiche sur un insecticide de la famille des pyréthrinoïdes, poissons et chats (en anglais)", url: 'https://npic.orst.edu/factsheets/PermGen.html' },
    { label: "Université Cornell : questions fréquentes sur les punaises de lit (en anglais)", url: 'https://cals.cornell.edu/new-york-state-integrated-pest-management/outreach-education/whats-bugging-you/bed-bugs/bed-bug-faqs' },
    { label: "Université de Californie : punaises de lit (en anglais)", url: 'https://ipm.ucanr.edu/home-and-landscape/bed-bugs/' },
    { label: "PLOS ONE, 2015 : déplacements des punaises de lit entre appartements (en anglais)", url: 'https://doi.org/10.1371/journal.pone.0136462' },
    { label: "Étude 2016 sur la lutte à l'échelle d'une résidence (PubMed, en anglais)", url: 'https://pubmed.ncbi.nlm.nih.gov/25644070/' },
    { label: "Illinois : punaises de lit en logement collectif (PDF, en anglais)", url: 'https://www.dph.illinois.gov/content/dam/soi/en/web/idph/files/publications/bedbugs-multiunit-housing-050316.pdf' },
    { label: "Punaises de lit : site d'information de l'État", url: 'https://stop-punaises.gouv.fr/' },
  ],
}

export default complement
