import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "À Bry-sur-Marne, la lutte contre les acariens commence par un inventaire : ce que l’on jette, ce que l’on lave, ce que l’on enferme et ce que nous traitons.",
    "Nos techniciens interviennent sur les matelas, canapés, moquettes et rideaux avec de la vapeur sèche ou de la neige carbonique, et réservent l’acaricide aux grandes surfaces textiles.",
    "Le premier prix est de 120 € TTC (dès 120 € la chambre), devis gratuit et garantie 1 an compris.",
    "Le résultat attendu est une baisse nette de la population et des poussières allergisantes, sans promesse sur la santé.",
    "Spécificité bryarde : 64,4 % des habitants sont propriétaires, donc libres de remplacer une moquette ou d’améliorer une ventilation, ce qui change tout sur la durée.",
  ],
  blocs: [
    { t: "h2", x: "Faire l’inventaire textile d’un logement de Bry avant de lutter contre les acariens" },
    { t: "p", x: "Prenez une feuille et faites le tour des pièces. Notez tout ce qui est souple : matelas, coussins, rideaux, tapis, sièges, jetés de lit. Dans un logement familial, la feuille se remplit **très vite**. Les acariens ne vivent pas sur le carrelage ni sur le buffet ; ils vivent dans cette liste. Ensuite, donnez une destination à chaque ligne. C’est une heure de travail, et souvent la plus rentable." },
    { t: "table", head: ["Destination", "Objets concernés", "Critère"], rows: [
      ["Jeter ou recycler", "Mousse effritée, oreiller jauni, tapis qui sent l’humide", "Coûterait plus cher à sauver"],
      ["Laver à 60 °C", "Draps, taies, housses, plaids en coton", "L’étiquette l’autorise"],
      ["Mettre sous housse", "Matelas, couette et oreillers sains", "Usage quotidien"],
      ["Faire traiter", "Canapé fixe, sommier, moquette, doubles rideaux", "Ne passe pas en machine"],
      ["Sortir de la chambre", "Livres, paniers, corbeille à linge", "Ramasse la poussière"],
    ] },
    { t: "p", x: "Gardez la feuille : nous nous en servons pour chiffrer. Un devis établi sur une liste claire évite de payer pour un fauteuil dont vous comptiez vous séparer." },

    { t: "h3", x: "Les textiles suspects se devinent, ils ne se voient pas" },
    { t: "p", x: "Aucune loupe de maison ne montre clairement un acarien. Fiez-vous à trois questions : cet objet reçoit-il un corps chaud chaque jour ? Garde-t-il l’humidité ? L’a-t-on nettoyé en profondeur depuis un an ? Trois réponses défavorables et l’objet passe en **tête de liste**. Un canapé de télévision obtient souvent un plus mauvais score que le lit d’amis, pourtant plus vieux. Le nez, lui, confirme : si l’on éternue en s’asseyant, l’indice est sérieux." },
    { t: "p", x: "Restez prudent sur les conclusions. Une rhinite qui dure peut venir d’un pollen, d’un animal ou d’une moisissure de cave. Le médecin fait le tri, puis notre visite permet de savoir **quels objets** entretiennent l’exposition. Entre un allergologue et un technicien, les rôles ne se remplacent pas." },

    { t: "h2", x: "Moquette des années 1960 et 1970 : la garder, la traiter ou l’arracher ?" },
    { t: "p", x: "Quand elle est dans une chambre et qu’une personne est allergique, mieux vaut l’enlever. L’Assurance maladie recommande un **revêtement dur lavable**, et l’université du Kentucky décrit la moquette comme un milieu très favorable aux acariens. Dans les résidences bryardes d’après-guerre, elle recouvre parfois un parquet ou une dalle récupérable. Soulevez un coin dans un placard avant de décider : la surprise est quelquefois bonne." },
    { t: "p", x: "Si vous la gardez, visez l’essentiel. Le dessous du lit et la bande qui l’entoure sont les zones les plus utiles à nettoyer, car c’est là que tombent les peaux mortes. Nous aspirons ces zones en croisant les passages, puis nous montons en température. Une moquette **à poil ras** se nettoie mieux qu’une boucle épaisse. Et si le dossier en mousse part en poudre, aucun traitement ne la rajeunira." },
    { t: "h3", x: "Locataire dans ces résidences" },
    { t: "p", x: "Vous ne pouvez pas arracher un sol qui appartient au bailleur, mais vous pouvez demander son accord par écrit, surtout si le revêtement est en fin de vie. Joignez des photos et proposez une date. En attendant, un traitement ciblé et un lit sur pieds hauts limitent l’exposition." },

    { t: "h2", x: "Des quais aux hauts de Bry : où l’humidité nourrit les acariens" },
    { t: "p", x: "La ville monte de la Marne vers le plateau. Près des quais, les maisons ont un sous-sol, un cellier, un garage d’où l’air remonte par la cage d’escalier. Un **bas de porte** ajusté entre le sous-sol et les chambres freine cette remontée. À mi-pente, le mur enterré reste froid. Sur les hauts, le logement est sec mais surchauffé. Mesurez, pièce par pièce, au lieu de supposer : 40 à 60 % est la fourchette conseillée." },
    { t: "p", x: "Un détail trompe beaucoup de propriétaires : après isolation des murs ou pose de fenêtres neuves, la maison devient plus confortable et plus humide à la fois. Les travaux d’économie d’énergie doivent toujours s’accompagner d’une réflexion sur la **ventilation**. Si vous rénovez, faites-la vérifier avant d’acheter une literie neuve, pas après. Les explications complètes sont dans [acariens : le taux d’humidité à viser](/blog/acariens-humidite-maison)." },

    { t: "h3", x: "Propriétaire : dans quel ordre dépenser" },
    { t: "p", x: "Avec un budget limité, commencez par ce qui agit chaque nuit. D’abord les housses et l’oreiller. Ensuite le **traitement de la literie et du canapé** que vous gardez. Puis la moquette de la chambre, quand vient le moment de repeindre. Enfin, si les mesures restent mauvaises, la ventilation ou un déshumidificateur. Faire l’inverse, c’est-à-dire installer un appareil coûteux au-dessus d’un matelas de quinze ans, donne rarement satisfaction." },
    { t: "p", x: "Pensez aussi à la chambre d’amis des maisons de coteau, qui sert de débarras onze mois sur douze. Elle peut rester simple : un lit sur pieds, un sol nu, une couette rangée propre dans un sac. Moins il y a de tissu, moins il y a à entretenir." },

    { t: "h2", x: "Déroulé d’un traitement dans une maison ou un appartement bryard" },
    { t: "p", x: "Le technicien relit l’inventaire avec vous et pose une question simple : « si vous ne deviez traiter qu’un seul objet, lequel ? ». La réponse désigne presque toujours le bon point de départ. Il délimite ensuite une zone propre, où l’on dépose ce qui est fini, et une zone en attente. Cette organisation évite de reposer un coussin traité sur une moquette qui ne l’est pas." },
    { t: "ol", items: [
      "**Mesure** de l’air et contrôle rapide des murs, des angles et des grilles.",
      "**Aspiration filtrée** des textiles, des plus hauts aux plus bas.",
      "**Traitement** à la vapeur ou au froid, objet par objet.",
      "**Séchage** surveillé, matelas dressé contre une chaise.",
      "**Remise en place** et rapport écrit, avec la liste de ce que nous n’avons pas traité et pourquoi.",
    ] },
    { t: "p", x: "Ce dernier point surprend, mais il vous est utile : vous savez exactement ce qu’il reste à laver ou à remplacer. Tous les supports possibles sont décrits sur la page [notre service contre les acariens](/services/acariens)." },

    { t: "h2", x: "Avec biocide ou sans : comparer avant de signer" },
    { t: "table", head: ["Critère", "Vapeur sèche et froid", "Acaricide professionnel"], rows: [
      ["Dépôt sur le tissu", "Aucun", "Oui, selon l’étiquette du produit"],
      ["Retour dans la pièce", "Dès que c’est sec", "Après aération, délai donné sur place"],
      ["Chambre d’enfant", "Première option", "Évité, sauf cas discuté"],
      ["Grandes surfaces moquettées", "Possible, plus long", "Peut compléter"],
      ["Effet après le passage", "Pas de protection durable", "Limité, l’entretien reste nécessaire"],
    ] },
    { t: "p", x: "Aucune des deux colonnes n’est parfaite, et nous préférons vous le montrer. Un acaricide mal employé ajoute un produit irritant dans une chambre où quelqu’un respire déjà mal. C’est pourquoi il est réservé aux titulaires du **Certibiocide** dans notre équipe et n’est jamais imposé. Notre société de désinsectisation chiffre les deux solutions si vous hésitez." },

    { t: "h2", x: "Hôpital, studios, écoles : traiter des textiles professionnels à Bry" },
    { t: "p", x: "Bry rassemble des établissements de santé, des plateaux de tournage et des groupes scolaires. Chacun a ses tissus : rideaux de séparation, canapés de loge, fauteuils d’accueil, tapis de dortoir. Pour une loge ou une salle d’attente, un passage à la vapeur entre deux occupations suffit souvent. Nous travaillons à l’heure qui vous arrange, avec un devis par local et une attestation. Les gestionnaires peuvent consulter la page [bureaux et locaux d’activité](/professionnels/bureaux)." },
    { t: "p", x: "Pour les tissus de scène ou de décor, signalez tout **traitement ignifuge** : la chaleur et l’eau peuvent le modifier. Dans ce cas, nous demandons la fiche du fabricant et privilégions l’aspiration et le froid sec." },

    { t: "h2", x: "Que faire ce soir si la chambre est irrespirable ?" },
    { t: "p", x: "Videz le lit de tout ce qui n’est pas indispensable : un drap, une taie, une couverture lavée récemment. Posez les coussins, la courtepointe et les doudous dans une autre pièce, porte fermée. Aérez, puis dormez avec un chauffage bas. Ne passez pas l’aspirateur à 22 heures : sans filtre performant, il remplirait l’air de **particules fines** juste avant le coucher." },
    { t: "p", x: "Une personne qui suffoque, siffle ou s’épuise a besoin du 15, tout de suite. Une fois la situation stabilisée, appelez-nous à n’importe quelle heure, notre numéro d’**urgence** est le même que celui de la journée. Et si le dormeur se plaint de piqûres, consultez plutôt [punaises de lit à Bry-sur-Marne](/punaises-de-lit/bry-sur-marne)." },

    { t: "h2", x: "Un an d’entretien, compté en minutes" },
    { t: "p", x: "Propriétaire ou non, vous tiendrez mieux un programme court. **Chaque jour**, deux minutes pour ouvrir le lit et la fenêtre. **Chaque semaine**, une machine à 60 °C et cinq minutes d’aspirateur sur le matelas. **Chaque trimestre**, une demi-heure pour les housses de coussins et le dessous des meubles. **Chaque année**, on reprend l’inventaire du début et on raye ce qui a disparu." },
    { t: "p", x: "Les acariens reprennent l’avantage quand la liste s’allonge sans que l’on s’en rende compte : un tapis offert, un pouf, le lit du chien, une seconde couette. Il en va de même si l’on bouche une grille pour garder la chaleur. Le meilleur exterminateur du département ne peut rien contre une habitude ; votre feuille d’inventaire, si. Côté plateau, la page voisine est [acariens à Villiers-sur-Marne](/acariens/villiers-sur-marne)." },
  ],
  faq: [
    { q: "Je veux isoler ma maison de Bry par l’intérieur : faut-il traiter les acariens avant ou après ?", a: "Après, pour une raison pratique : le chantier salit tout et vos textiles seront déplacés. Emballez les matelas pendant les travaux, prévoyez la ventilation dans le projet, puis laissez sécher enduits et peintures. Nous intervenons quand les meubles ont retrouvé leur place. Contrôlez l’humidité pendant le premier hiver, car une maison mieux isolée évacue moins spontanément la vapeur d’eau." },
    { q: "Mon canapé d’angle est immense : traitez-vous sans le démonter ?", a: "Oui. Nous le tirons du mur, enlevons les coussins et travaillons module par module. La base, le dessous et la jonction entre les deux parties demandent le plus de soin. Indiquez la matière dans votre message : un velours, une microfibre et un tissu bouclé ne réagissent pas de la même manière. Prévoyez assez de place pour tourner autour, et quelques heures de séchage." },
    { q: "Les acariens peuvent-ils venir des arbres et des vergers d’autrefois ?", a: "Non. Les espèces qui vivent sur les plantes n’ont rien à voir avec celles de la poussière. Un jardin ou un ancien verger ne remplit pas votre matelas. En revanche, il apporte des pollens au printemps, qui entrent par les fenêtres et donnent une gêne assez semblable. Un allergologue fait la différence avec des tests, et la réponse évite de traiter pour rien." },
    { q: "Je travaille de nuit à l’hôpital : quand programmer votre venue ?", a: "Le créneau idéal est votre départ au travail, si un proche peut ouvrir, ou le début d’un jour de repos. Le matelas sèche alors sans empiéter sur votre sommeil. Nous intervenons 7j/7, soirée comprise, au même prix. Prévenez-nous si vous dormez le jour chez vous : nous évitons d’appeler pendant ces heures et confirmons les détails par message." },
    { q: "Quel est le poids réel des rideaux dans le problème ?", a: "Moins que celui du matelas, mais plus qu’on ne le croit pour un tissu épais jamais décroché. Ils captent la poussière en suspension et la relâchent quand on les tire, matin et soir. Des voilages lavables tous les deux ou trois mois règlent la question. Pour des rideaux doublés que vous tenez à conserver, un passage au froid ou à la vapeur se fait sur la tringle." },
    { q: "Nous vendons notre maison avec des moquettes : un traitement est-il obligatoire ?", a: "Aucune règle n’impose à notre connaissance un traitement contre les acariens avant une vente, et cela ne figure pas parmi les diagnostics habituels ; votre notaire vous le confirmera. Un nettoyage peut toutefois rassurer pendant les visites. Si l’acheteur prévoit d’arracher la moquette, il est inutile de dépenser : dites-le-lui et consacrez plutôt ce budget à la literie de votre prochain logement." },
    { q: "Faut-il traiter aussi la résidence secondaire que nous rouvrons l’été ?", a: "Un logement fermé et non chauffé garde ses textiles dans un air parfois humide. Avant la première nuit, aérez toute une journée, ne battez rien à l’intérieur, lavez le linge stocké et inspectez les matelas. Si une odeur de renfermé persiste, un traitement s’envisage. Nous intervenons en Île-de-France ; pour une maison plus lointaine, ces gestes et des housses feront déjà beaucoup." },
    { q: "Une housse anti-acariens fait-elle du bruit ou transpirer ?", a: "Les anciennes, en plastique, avaient ce défaut. Les modèles textiles à mailles serrées sont plus agréables. Vérifiez trois points avant l’achat : elle enveloppe les six faces, elle ferme par une glissière et elle se lave. L’Assurance maladie précise qu’elle doit être imperméable aux acariens et laisser passer l’eau au lavage. Un drap posé par-dessus suffit à retrouver une sensation habituelle." },
    { q: "Peut-on grouper le traitement des acariens avec un autre nuisible ?", a: "Oui, si la situation l’exige, et cela évite deux déplacements. Le technicien vérifie d’abord que les deux interventions sont compatibles : on ne passe pas de vapeur sur une plinthe qui vient de recevoir un gel ou un insecticide. Décrivez tout ce que vous avez remarqué au téléphone, même ce qui vous paraît sans lien. Chaque prestation apparaît séparément sur le devis." },
    { q: "Mon médecin parle de désensibilisation : le traitement du logement reste-t-il utile ?", a: "Les deux démarches se complètent. L’université du Kentucky décrit deux axes : soigner le patient et réduire son exposition à la maison. La décision médicale appartient à votre allergologue, et nous n’avons pas d’avis à donner dessus. De notre côté, nous pouvons lui fournir un rapport décrivant les pièces, les textiles traités et l’humidité mesurée, ce qui l’aide à suivre l’environnement." },
  ],
  sources: [
    { label: "Assurance maladie (ameli.fr), Vivre au quotidien avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.mgcafe.uky.edu/ef646" },
    { label: "Wikipédia, Bry-sur-Marne (logement, santé, enseignement)", url: "https://fr.wikipedia.org/wiki/Bry-sur-Marne" },
  ],
}

export default fiche
