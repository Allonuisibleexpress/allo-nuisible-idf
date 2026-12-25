import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Les acariens de la poussière se concentrent là où l’on dort : à Saint-Mandé, un traitement efficace commence donc par le lit, puis s’étend aux tapis, fauteuils et tentures de la chambre.",
    "Vapeur sèche sur la literie, neige carbonique sur les étoffes délicates, acaricide professionnel seulement si plusieurs pièces sont concernées.",
    "Prix : dès 120 € TTC, annoncé sur devis gratuit avant le passage, avec une garantie de 1 an.",
    "Le but est de faire baisser le nombre d’acariens et la quantité d’allergènes ; l’allergie elle-même se soigne avec un médecin.",
    "Le point propre à la ville : 95,7 % des logements sont des appartements, souvent serrés les uns contre les autres, où la façon d’aérer compte autant que le nettoyage.",
  ],
  blocs: [
    { t: "h2", x: "Vingt-quatre heures dans une chambre de Saint-Mandé : à quel moment les acariens gagnent du terrain" },
    { t: "p", x: "Ils gagnent surtout la nuit et le matin. Un dormeur transpire, respire, perd de minuscules peaux mortes : il apporte en même temps **l’eau et la nourriture**. Les acariens, eux, ne boivent pas : ils captent l’humidité de l’air à travers leur peau et se dessèchent vite quand l’air devient sec, explique l’université du Kentucky. Suivre une journée entière permet de voir où agir, sans changer toute la maison." },
    { t: "table", head: ["Heure", "Ce qui se passe dans la chambre", "Le bon réflexe"], rows: [
      ["7 h", "Le matelas est tiède et chargé de l’humidité de la nuit", "Rabattre la couette au pied du lit, ne pas le refaire"],
      ["7 h 30", "La fenêtre sur cour laisse entrer peu d’air", "Ouvrir en grand, porte ouverte, pour créer un courant d’air"],
      ["Midi", "Le lit resté ouvert perd sa moiteur", "Laisser ainsi jusqu’au soir"],
      ["18 h", "Douches, cuisson, lessive : la vapeur circule dans l’appartement", "Fermer la porte de la chambre, aérer la cuisine et la salle d’eau"],
      ["22 h", "Le radiateur a chauffé toute la soirée", "Baisser le chauffage avant de se coucher"],
    ] },
    { t: "p", x: "Ce tableau n’a rien d’une punition quotidienne. Deux gestes font presque tout : le lit ouvert et la fenêtre ouverte en grand. Le service public d’information en santé conseille d’aérer **deux fois par jour, dix minutes**, et de viser 17 °C la nuit. Dans un appartement traversant, le courant d’air suffit souvent ; dans un logement qui n’a qu’une façade, il faut ouvrir plus longtemps." },

    { t: "h2", x: "Parquet, moulures, double porte : ce que l’appartement ancien change au traitement" },
    { t: "p", x: "Saint-Mandé est la cinquième plus petite commune d’Île-de-France, et ses maisons ne représentent que 2,8 % des logements (Wikipédia, 2022). On y traite donc presque toujours un appartement. Dans un immeuble ancien, le parquet est un atout : un sol dur retient beaucoup moins les allergènes qu’une moquette. Le revers, ce sont les tapis que l’on pose dessus pour le bruit des voisins, et les **lames disjointes** où la poussière se loge." },
    { t: "h3", x: "La chambre du fond, celle que l’on chauffe peu" },
    { t: "p", x: "Beaucoup de plans anciens gardent une petite pièce au bout du couloir : bureau, chambre d’appoint, dressing. Le mur extérieur y est froid et l’air y circule mal. Un lit collé à ce mur sèche moins bien qu’un autre. Le technicien regarde si une **trace grise** marque l’angle, si le papier peint gondole, si l’arrière de la tête de lit sent le renfermé. Décaler le lit de quelques centimètres laisse passer l’air." },
    { t: "h3", x: "Les fenêtres remplacées, l’air oublié" },
    { t: "p", x: "Des fenêtres neuves arrêtent le froid et le bruit de l’avenue de Paris. Elles arrêtent aussi les petites fuites d’air qui renouvelaient l’atmosphère. Si aucune entrée d’air n’a été posée en haut du cadre, l’humidité de la nuit reste dans la pièce. Vous pouvez le vérifier seul : de la **buée sur la vitre au réveil**, plusieurs matins de suite, veut dire que l’air est trop humide pour cette surface." },

    { t: "h2", x: "Acariens, pollens du bois ou poussière : comment y voir clair" },
    { t: "p", x: "Le bois de Vincennes touche la ville, et beaucoup d’habitants accusent d’abord les arbres. Un repère simple aide : les acariens gênent **toute l’année**, les pollens par saison. Un nez bouché en décembre, au réveil, dans une chambre fermée, n’a pas la même histoire qu’un éternuement en avril sur la chaussée de l’Étang. Seul un bilan chez un allergologue tranche. Notre visite, elle, sert à examiner la chambre, pas le dormeur." },
    { t: "p", x: "Rien ne se voit à l’œil nu : un adulte mesure environ un demi-millimètre et il est presque transparent. Méfiez-vous donc des « acariens » que l’on dit avoir aperçus sur un drap. Un insecte visible est autre chose. Et des boutons qui grattent orientent vers un insecte piqueur : notre comparatif [acariens ou punaises de lit](/blog/acariens-ou-punaises-de-lit) montre les différences, et la page [punaises de lit à Saint-Mandé](/punaises-de-lit/saint-mande) explique la marche à suivre." },

    { t: "h2", x: "Notre passage dans votre appartement, du palier à la tête de lit" },
    { t: "p", x: "Le matériel voyage dans un véhicule qui peut être **banalisé** si vous préférez rester discret vis-à-vis de l’immeuble. Le technicien, titulaire du Certibiocide, commence par poser des questions : qui dort où, depuis quand la gêne existe, quel tissu craint l’eau. Il relève la température et l’humidité, puis travaille dans un ordre précis, pour ne pas renvoyer la poussière sur ce qui vient d’être traité." },
    { t: "ol", items: [
      "**Rideaux et ciel de lit** d’abord, car leur poussière retombe.",
      "**Tête de lit**, capiton et arrière du meuble, aspirés avec un filtre HEPA.",
      "**Matelas**, face après face, en insistant sur les coutures et les poignées, puis sommier.",
      "**Oreillers et couettes** que la machine n’accepte pas.",
      "**Fauteuil, banquette, tapis**, enfin le parquet dans les rainures.",
    ] },
    { t: "p", x: "Comptez sur nous pour vous dire aussi quand il est inutile de traiter. Un matelas creusé, taché, qui a fait son temps, coûte moins cher à remplacer qu’à sauver. Une housse intégrale posée sur un matelas neuf protège mieux que sur un vieux, car elle n’enferme aucun allergène accumulé. Le détail de nos prestations figure sur la page [traitement des acariens](/services/acariens)." },

    { t: "h3", x: "Une chambre ou tout l’appartement : jusqu’où traiter ?" },
    { t: "p", x: "Commencez petit. Dans la plupart des cas, la chambre de la personne gênée suffit, parce que c’est là qu’elle passe le plus d’heures d’affilée, le visage contre le tissu. Étendre le travail au salon a du sens si l’on y fait la sieste, si un enfant y joue par terre ou si le canapé date d’un précédent logement. Le couloir, la cuisine et la salle de bains, sans textile, n’ont **pas besoin de traitement**." },
    { t: "p", x: "Cette logique protège votre budget. La chambre de départ est à 120 € TTC, et chaque élément ajouté est chiffré à part : vous pouvez retirer une ligne du devis sans remettre en cause le reste. Voici comment nous classons les pièces quand la place est comptée." },
    { t: "ul", items: [
      "**À traiter d’abord** : le lit de la personne allergique, son oreiller, le fauteuil placé à côté.",
      "**À traiter si possible** : le deuxième lit, le canapé de tous les soirs, le tapis de jeu.",
      "**À laver soi-même** : housses amovibles, plaids, peluches, petits rideaux.",
      "**À laisser** : meubles en bois, cuir lisse, chaises, sols durs, simplement essuyés avec un chiffon humide.",
    ] },
    { t: "p", x: "Un voisin, un parent ou un ami vous a conseillé de tout vider ? Ce serait beaucoup d’efforts pour peu d’effet. Retirer un seul grand tapis de la chambre change davantage la donne que déplacer dix cartons." },

    { t: "h2", x: "Vapeur, froid ou acaricide : choisir étoffe par étoffe" },
    { t: "p", x: "La vapeur sèche est notre premier choix pour un matelas : très chaude, peu mouillante, elle ne dépose rien. La **cryogénie** projette une neige carbonique très froide et sèche ; nous la réservons aux matières qui redoutent la chaleur. L’acaricide arrive en dernier, pour un logement très chargé, et toujours manié par un professionnel. L’université du Kentucky rappelle d’ailleurs que ces produits sont un complément : housses, tri des textiles et air plus sec passent avant." },
    { t: "table", head: ["Ce que vous avez", "Méthode proposée", "À savoir"], rows: [
      ["Matelas en mousse ou à ressorts", "Vapeur sèche", "Refaire le lit une fois la surface sèche"],
      ["Velours, soie, passementerie", "Cryogénie, après essai sur un coin caché", "Ni eau ni résidu"],
      ["Tapis noué main", "Aspiration des deux côtés puis froid", "Prévoir de déplacer les meubles posés dessus"],
      ["Oreiller et couette lavables", "Machine à 60 °C", "Aucun besoin de nous"],
      ["Plusieurs pièces de moquette", "Vapeur, acaricide en appoint", "Temps d’aération indiqué par le technicien"],
    ] },

    { t: "h2", x: "Ce soir, sans attendre le rendez-vous" },
    { t: "p", x: "Une gêne respiratoire n’est jamais une question de ménage : respiration sifflante, souffle court, oppression, appelez le **15**. Le traitement du logement vient après. Si la nuit s’annonce seulement pénible, changez la taie et le drap, sortez du lit les coussins décoratifs, ouvrez dix minutes, et faites dormir la personne sensible dans la pièce qui a le moins de tissu. Évitez de battre le matelas à la fenêtre : les particules allergisantes resteraient en suspension." },
    { t: "p", x: "Pour le reste, l’**urgence** est relative, et nous préférons le dire. Notre société de désinsectisation répond 7j/7 et 24h/24, en cinq minutes, au même tarif la nuit ou le dimanche. Un passage rapide se justifie avant une sortie de maternité, l’arrivée d’un parent fragile ou l’état des lieux d’un meublé." },

    { t: "h2", x: "Cabinets, résidences, chambres louées : les lieux qui reçoivent du public" },
    { t: "p", x: "Dans une commune aussi dense, un même immeuble abrite un cabinet médical, des bureaux et des familles. Une salle d’attente aux fauteuils en tissu, un hôtel ou un meublé posent la même question : comment traiter entre deux occupants ? Nous intervenons tôt le matin ou le soir et remettons un **rapport** (zones, méthode, conseils) et une attestation. Les prix professionnels se font sur devis ; voyez nos solutions pour [les hôtels](/professionnels/hotels) et pour [les Ehpad](/professionnels/ehpad)." },

    { t: "h2", x: "Trois mois après : garder l’avantage dans un petit périmètre" },
    { t: "p", x: "Les acariens se réinstallent parce qu’ils voyagent sur les vêtements et vivent partout où l’on vit. La **première semaine**, posez les housses à six faces et rangez les couvertures en laine hors de la chambre. Le **premier mois**, prenez l’habitude d’une lessive de draps à 60 °C à jour fixe. Au **troisième mois**, contrôlez l’hygromètre : si la chambre dépasse toujours 60 %, cherchez la cause, car le meilleur exterminateur ne compensera pas une ventilation bouchée." },
    { t: "p", x: "Ce qui ruine le résultat est presque toujours banal : un tapis remis au pied du lit, un chien qui reprend sa place sur la couette, un étendoir installé à côté de l’armoire. Notre article [humidité et acariens](/blog/acariens-humidite-maison) aide à trouver le bon réglage. Vous habitez de l’autre côté de l’avenue ? La page [acariens à Vincennes](/acariens/vincennes) traite des logements voisins." },
  ],
  faq: [
    { q: "Mon appartement de Saint-Mandé donne sur une cour sombre : dois-je acheter un déshumidificateur ?", a: "Pas tout de suite. Commencez par un hygromètre, posé une dizaine de jours loin de la fenêtre et du radiateur. Si le chiffre reste sous 60 %, l’aération suffit. S’il grimpe malgré des fenêtres ouvertes chaque jour, vérifiez la bouche d’extraction et l’absence de fuite. L’appareil se justifie en dernier, quand la cause est connue mais difficile à corriger, par exemple un mur froid." },
    { q: "Mes voisins ont des acariens, peuvent-ils passer chez moi par les murs ?", a: "Ce n’est pas le bon scénario. Contrairement aux cafards, les acariens de la poussière ne partent pas en exploration dans les gaines : ils restent près de leur nourriture, dans les textiles. Ils arrivent plutôt sur un vêtement, une couverture prêtée ou un fauteuil d’occasion. Il n’est donc pas nécessaire de traiter tout l’immeuble, et votre syndic n’a rien à organiser pour cela." },
    { q: "Je garde des tapis pour ne pas déranger le voisin du dessous : quelle solution ?", a: "Gardez-les hors de la chambre et choisissez un poil ras, plus simple à dépoussiérer. Dans le salon, un tapis amovible vaut mieux qu’une moquette collée, car on peut l’aspirer dessus et dessous. Pour la chambre, une sous-couche sous un sol souple lavable étouffe aussi les pas. Nous pouvons traiter les tapis existants le jour du passage si vous dégagez les meubles." },
    { q: "Ma mère de 88 ans ne peut pas quitter son fauteuil : le traitement est-il possible quand même ?", a: "Oui. Le technicien organise le travail pièce par pièce et commence par la chambre pendant qu’elle reste au salon. Avec la vapeur sèche ou le froid, aucun produit n’est déposé et elle retrouve son lit dès que le matelas est sec. Dites-nous à l’avance si elle utilise un appareil respiratoire ou un matelas médicalisé : celui-ci a ses propres règles d’entretien." },
    { q: "Faut-il décrocher les doubles rideaux avant votre venue ?", a: "Non, laissez-les en place : les descendre secouerait la poussière dans toute la pièce. Dégagez seulement l’accès, déplacez la commode ou le bureau placé devant et signalez les tissus anciens ou doublés. Nous testons un ourlet avant de commencer. Si vos rideaux passent en machine, le lavage reste la solution la plus simple, et vous économisez du temps d’intervention." },
    { q: "Combien de temps après le passage puis-je me recoucher dans mon lit ?", a: "En général le soir même, lorsque la chambre a été traitée à la vapeur sèche dans la journée. La surface doit être sèche au toucher, coutures comprises ; une fenêtre entrouverte accélère les choses. Si un acaricide a été utilisé dans une pièce, le technicien vous donne un délai d’aération précis et l’écrit sur le rapport. Prévoyez du linge propre d’avance." },
    { q: "Un purificateur d’air suffit-il dans une chambre de ville ?", a: "Non, pas à lui seul. L’Assurance maladie le cite parmi les équipements possibles, mais les acariens vivent dans l’épaisseur du matelas, où l’appareil n’aspire rien. L’université du Kentucky juge même son intérêt limité dans une pièce bien ventilée. Mettez d’abord votre budget dans les housses intégrales et l’entretien du lit, puis ajoutez un appareil si votre médecin le recommande." },
    { q: "Je loue un studio meublé à des étudiants : à quel rythme faire traiter la literie ?", a: "Le bon moment est le changement de locataire, quand le lit est nu et la pièce vide. Entre deux départs, une housse intégrale lavable évite de repartir de zéro. Conservez l’attestation avec l’état des lieux : elle prouve la date et la méthode. Si vous gérez plusieurs logements, un devis unique permet de grouper les passages dans la même demi-journée." },
    { q: "Les oreillers en plumes sont-ils à bannir ?", a: "L’Assurance maladie recommande des accessoires en matière synthétique, sans plumes ni laine, pour les personnes allergiques. L’université du Kentucky est plus nuancée : les études ne s’accordent pas sur la différence entre plume et mousse. Les deux se rejoignent sur l’essentiel, la housse hermétique. Un oreiller synthétique a surtout l’avantage de supporter des lavages répétés à 60 °C." },
    { q: "Qui peut venir analyser mon logement si l’allergie persiste après le traitement ?", a: "Demandez à votre médecin ou à votre allergologue s’il peut vous orienter vers un conseiller médical en environnement intérieur. Ce professionnel, mentionné par l’Assurance maladie, étudie l’habitat des personnes allergiques : humidité, moisissures, animaux, produits ménagers. Son regard complète le nôtre, car les acariens ne sont pas toujours seuls en cause. Montrez-lui notre rapport d’intervention, il gagnera du temps." },
  ],
  sources: [
    { label: "Assurance maladie (ameli.fr), Vivre au quotidien avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Santé.fr, Comment limiter la présence d’acariens dans son logement ?", url: "https://sante.fr/comment-limiter-la-presence-dacariens-dans-son-logement" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.mgcafe.uky.edu/ef646" },
    { label: "Wikipédia, Saint-Mandé (superficie, logement)", url: "https://fr.wikipedia.org/wiki/Saint-Mand%C3%A9" },
  ],
}

export default fiche
