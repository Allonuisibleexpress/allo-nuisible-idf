import type { FicheTextile } from '../types'

const x: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Un traitement anti-acariens vise d’abord les lits occupés, puis le canapé, puis les pièces fermées : dans une grande maison, cet ordre évite de payer pour des chambres où personne ne dort.",
    "Vapeur sèche et cryogénie composent l’essentiel de l’intervention, sans biocide ; l’acaricide professionnel ne sert qu’en renfort sur les moquettes.",
    "La première chambre est proposée dès 120 € TTC, le reste de la maison sur devis gratuit, avec une garantie de 1 an.",
    "À Marolles-en-Brie, plus d’une résidence principale sur deux (53,1 %) est en sous-occupation très accentuée d’après l’Insee : beaucoup de chambres, peu de dormeurs, et des lits qui restent faits des mois.",
    "Nous réduisons les allergènes de la maison ; le diagnostic et les médicaments restent l’affaire du médecin.",
  ],
  blocs: [
    { t: "h2", x: "Cinq chambres, deux dormeurs : que deviennent les acariens des lits vides ?" },
    { t: "p", x: "Ils déclinent lentement, mais leurs débris restent. Sans dormeur, plus de squames fraîches ni de chaleur nocturne : la population vivante baisse. Le matelas conserve cependant les déjections et les mues accumulées quand la chambre servait tous les soirs. C’est ce stock qui fait éternuer le petit-fils de passage, plus que des acariens actifs." },
    { t: "p", x: "Le parc de Marolles se prête à cette situation. **67,1 % des résidences principales ont au moins cinq pièces**, et 61,9 % des ménages y vivent depuis dix ans ou plus (Insee, 2023). Les enfants partent, les lits demeurent. Avant de tout nettoyer, demandez-vous donc combien de couchages vous gardez réellement, et pour qui." },
    { t: "h3", x: "Garder, traiter, sortir : la règle des trois étiquettes" },
    { t: "ul", items: [
      "**Étiquette verte**, lit utilisé chaque nuit : traitement complet et housse intégrale.",
      "**Étiquette orange**, lit de vacances : aspiration, vapeur, puis housse qui reste en place entre deux séjours.",
      "**Étiquette rouge**, lit d’enfant devenu grand, matelas creusé : déchetterie, et la pièce respire enfin.",
    ] },
    { t: "p", x: "Chaque matelas supprimé réduit la facture et la poussière de la maison. Un bureau ou une salle de musique au sol lisse remplacent avantageusement une troisième chambre d’appoint que l’on n’ouvre jamais." },

    { t: "h2", x: "Pavillons des années 1970 et 1980 : les points que nous vérifions" },
    { t: "p", x: "Près de sept résidences principales sur dix ont été achevées entre 1971 et 1990. Les maisons d’un même quartier se ressemblent, et leurs faiblesses aussi. Voici la grille de lecture du technicien, à faire vous-même avant de l’appeler." },
    { t: "table", head: ["Zone", "Ce qui peut clocher", "Effet sur les acariens", "Remède simple"], rows: [
      ["Entrées d’air des fenêtres", "Absentes ou peintes", "Air humide enfermé", "Réouvrir ou ajouter"],
      ["Moquette d’origine", "Colle et dalle dessous", "Squames en profondeur", "Dépose plutôt que nettoyage"],
      ["Mur nord d’une chambre", "Isolant tassé", "Tête de lit froide et moite", "Déplacer le lit"],
      ["Placard mural", "Fond contre l’extérieur", "Couvertures qui s’humidifient", "Portes entrouvertes"],
      ["Sous-sol ou garage", "Porte intérieure béante", "Air frais aspiré vers l’étage", "Joint et ferme-porte"],
    ] },
    { t: "p", x: "Dans un quartier entouré de bois, on hésite parfois à ouvrir à cause de la fraîcheur du matin. Dix minutes franches suffisent pourtant, même par temps de brouillard : une fois réchauffé, l’air entré retrouve de la capacité à absorber l’eau de la pièce." },

    { t: "h2", x: "Quand soupçonner les acariens chez un senior ?" },
    { t: "p", x: "Quand le « rhume » dure depuis trois mois. Avec l’âge, on attribue volontiers une toux matinale à la fatigue ou au chauffage. Deux questions orientent : la gêne est-elle plus forte couché qu’assis ? S’améliore-t-elle après un séjour ailleurs ? Notez les réponses et montrez-les au médecin, qui écartera les autres causes, parfois plus sérieuses." },
    { t: "p", x: "Regardez aussi le fauteuil. Celui où l’on lit, où l’on somnole devant la télévision, reçoit autant de squames qu’un lit d’appoint. Un appui-tête en tissu se glisse à la machine ; l’assise se traite sur place. Enfin, un couchage dont la surface gratte ou marque la peau n’accuse pas l’acarien, qui **ne mord ni ne pique**." },

    { t: "h2", x: "Notre passage, chambre après chambre" },
    { t: "p", x: "Un devis se prépare en photos : une vue de chaque lit, une de l’étiquette du matelas, une du sol. Vous recevez une réponse en 5 minutes au 07 68 07 72 19. Le jour venu, notre **entreprise de traitement des acariens** procède dans l’ordre des étiquettes." },
    { t: "h3", x: "Les chambres habitées" },
    { t: "p", x: "Le lit est entièrement défait. Le technicien aspire le matelas avec un filtre HEPA, travaille la vapeur sèche sur chaque face, s’attarde sur le bourrelet périphérique, puis traite la moquette sur un mètre autour du lit, là où tombent les poussières du coucher et du lever." },
    { t: "h3", x: "Les chambres fermées" },
    { t: "p", x: "Ici, l’aspiration prime. Il faut extraire un vieux dépôt plus que tuer une population nombreuse. Dessus d’armoire, cadre du lit, cache-sommier, abat-jour : tout ce qui n’a pas bougé depuis l’été dernier est dépoussiéré à l’humide, ensuite seulement vient la vapeur." },
    { t: "h3", x: "Le séjour" },
    { t: "p", x: "Canapé, repose-pieds, coussins et tapis passent en dernier. Un cuir se nettoie, il ne se vaporise pas. Un tissu à la teinture fragile reçoit la **neige carbonique**, après essai sur l’arrière du meuble." },

    { t: "h2", x: "Faut-il un acaricide dans une grande maison ?" },
    { t: "p", x: "La surface pousse à le croire, mais elle ne suffit pas à le justifier. Pulvériser cinq chambres dont trois sont vides n’a pas de sens. Nous le proposons dans un cas précis : une moquette collée, étendue sur plusieurs pièces, que vous ne pouvez pas déposer cette année. Le produit est alors appliqué par un **technicien certifié Certibiocide**, pièce par pièce, animaux et enfants tenus à l’écart pendant le délai indiqué." },
    { t: "p", x: "L’université du Kentucky souligne que les essais cliniques manquent pour prouver un vrai mieux-être après ces produits, et place les housses et le retrait des nids à poussière au premier rang. C’est aussi notre conseil : si votre budget est limité, mettez-le dans la dépose de la moquette et dans deux bonnes housses." },

    { t: "h2", x: "Urgence : la famille arrive dans trois jours" },
    { t: "p", x: "Jour un, ouvrez la chambre, portes et fenêtres, et lancez une lessive à 60 °C avec les draps, les alèses et les taies. Jour deux, l’aspirateur : matelas, plinthes, dessous du lit. Jour trois, notre passage, si l’enfant est connu pour ses réactions. Les véhicules partent de Saint-Maurice 7j/7, y compris pendant les vacances scolaires et les ponts, **sans supplément**." },
    { t: "callout", tone: "warn", title: "Si un invité s’essouffle", x: "Sortez-le de la pièce, donnez-lui son traitement habituel et composez le 15 en cas de sifflement, de lèvres bleues ou de difficulté à parler. L’intervention sur la literie attendra le lendemain." },

    { t: "h2", x: "Écoles, golf, centre équestre : que traiter dans un local collectif ?" },
    { t: "p", x: "Les espaces de repos plutôt que les vestiaires. Un canapé de club-house, une banquette de salle d’attente ou les tapis de sieste d’une classe accumulent les squames de nombreuses personnes. À l’inverse, un sol carrelé et des bancs en bois ne demandent qu’un ménage humide. Notre visite de repérage distingue les deux et vous évite un devis gonflé. L’intervention se place hors ouverture, avec **attestation**, en ponctuel ou sous contrat, sur devis." },

    { t: "h2", x: "Un an après : comment une maison de Marolles reste-t-elle saine ?" },
    { t: "ol", items: [
      "**Première semaine** : housses fermées, lits d’appoint nus sous un simple drap de protection.",
      "**Troisième mois** : lavage de l’appui-tête, du plaid et des housses de coussins.",
      "**Sixième mois** : ouverture de toutes les chambres pendant une demi-journée sèche, tiroirs compris.",
      "**Douzième mois** : relevé d’humidité dans la pièce la plus froide et nouveau tri des couchages.",
    ] },
    { t: "p", x: "Le retour du problème suit presque toujours un changement : un proche qui s’installe, une fenêtre remplacée sans entrée d’air, un canapé récupéré. Refaites alors la grille. Le détail du [service acariens](/services/acariens) et notre article sur [la literie et les acariens](/blog/acariens-matelas) vous serviront d’aide-mémoire. Pour un problème de piqûres après une promenade avec le chien, voyez plutôt les [puces à Marolles-en-Brie](/puces/marolles-en-brie). Une famille à loger côté gare ? Nous avons aussi une page [acariens à Boissy-Saint-Léger](/acariens/boissy-saint-leger)." },
  ],
  faq: [
    { q: "Peut-on ne traiter que deux chambres sur cinq dans notre maison de Marolles ?", a: "Oui, et c’est souvent le bon choix. Les acariens d’une chambre ne partent pas en expédition vers une autre : ils vivent là où un corps leur apporte de quoi manger. Fermez les portes pendant l’intervention, traitez les lits utilisés, puis dépoussiérez les autres pièces à l’humide. Vous pourrez ajouter une chambre plus tard si son usage change." },
    { q: "Un lit resté sans dormeur pendant un an est-il débarrassé de ses acariens ?", a: "Il en contient sans doute beaucoup moins de vivants, faute de nourriture et de chaleur. Les particules allergisantes, elles, ne disparaissent pas en attendant. Voilà pourquoi une chambre inutilisée peut gêner davantage qu’une pièce entretenue. Avant d’y coucher quelqu’un, aspirez les deux faces, aérez longuement et remplacez l’oreiller s’il a plus de quelques années." },
    { q: "Mon mari ronfle et tousse au lit : est-ce forcément les acariens ?", a: "Non. Le ronflement a bien d’autres origines, et une toux de nuit peut venir d’un reflux, d’un médicament ou d’une maladie des bronches. Parlez-en au médecin avant d’engager une dépense. Si une allergie est confirmée, commencez par la literie de son côté du lit, housse et oreiller compris, puis voyez si le traitement de la chambre s’impose." },
    { q: "La moquette de l’étage date de 1985 : la nettoyer ou l’enlever ?", a: "L’enlever, si vous le pouvez. En quarante ans, la poussière a traversé le tapis et s’est logée dans la sous-couche, hors d’atteinte de l’aspirateur. Faites vérifier la nature des colles et des dalles anciennes avant de les arracher, car certaines réclament des précautions. En attendant les travaux, un passage à la vapeur et des portes ouvertes le matin limitent la gêne." },
    { q: "Les grands arbres autour du jardin empêchent-ils la maison de sécher ?", a: "Ils retardent le séchage des façades et du sol, surtout au nord. L’effet dans la chambre dépend ensuite du chauffage et de la ventilation. Nettoyez les gouttières après la chute des feuilles, dégagez les grilles d’aération au pied des murs et taillez ce qui touche la toiture. Mesurez l’intérieur en novembre : ce chiffre vaut mieux qu’une impression." },
    { q: "Je suis en fauteuil roulant : comment préparer la pièce sans tout déplacer ?", a: "Dites-le au téléphone, nous adaptons la visite. Le technicien retire les draps, déplace les petits meubles et remet tout en place. Vous n’avez qu’à prévoir du linge propre à portée de main. Le coussin d’assise et le dossier en tissu du fauteuil peuvent être traités au même moment, pendant que vous êtes installé ailleurs." },
    { q: "Les oreillers en plumes de nos parents doivent-ils partir ?", a: "Pour une personne allergique, oui, l’Assurance maladie conseille des garnissages synthétiques. Pour les autres, un oreiller souple, sans odeur et régulièrement aéré peut encore servir. Dans les deux cas, une housse imperméable aux allergènes change davantage la situation que la matière elle-même, dont l’effet fait débat selon l’université du Kentucky. Méfiez-vous aussi des larves, qui aiment les plumes." },
    { q: "Une aide à domicile peut-elle continuer à faire le lit normalement ?", a: "Oui, avec deux réglages. Demandez-lui de laisser la couette repliée au pied du lit toute la matinée, fenêtre ouverte un quart d’heure, et de retirer les draps en les roulant plutôt qu’en les secouant. L’aspirateur passe quand la personne sensible est dans une autre pièce. Nous pouvons laisser une fiche simple à aimanter sur le réfrigérateur." },
    { q: "Peut-on programmer la visite pendant que nous sommes en vacances ?", a: "C’est possible si une personne de confiance nous ouvre et reste joignable. L’avantage : la literie sèche plusieurs jours sans être utilisée. Laissez la ventilation en marche, les lits défaits et les portes intérieures ouvertes. Vous recevez le rapport d’intervention à distance, avec les pièces traitées et les réglages conseillés pour votre retour." },
    { q: "Combien de temps garder une housse anti-acariens ?", a: "Aussi longtemps qu’elle reste intacte. Regardez chaque semestre les coutures, les angles et la fermeture : un trou de la taille d’une pièce laisse passer les particules. Lavez-la selon la notice, sans excès, et refermez-la totalement. Si vous changez de matelas, prenez une housse neuve à la bonne épaisseur, car un modèle trop grand plisse et s’use vite." },
  ],
  sources: [
    { label: "Insee, dossier complet, commune de Marolles-en-Brie (94048), données 2023", url: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-94048" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.mgcafe.uky.edu/ef646" },
    { label: "Assurance maladie, Vivre avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Wikipédia, Marolles-en-Brie", url: "https://fr.wikipedia.org/wiki/Marolles-en-Brie_(Val-de-Marne)" },
  ],
}

export default x
