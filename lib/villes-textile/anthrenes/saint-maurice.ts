import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Les anthrènes suivent les saisons : à Saint-Maurice, les adultes se montrent sur les vitres au printemps, tandis que les larves travaillent dans l’ombre toute l’année.",
    "Le bon traitement supprime la source (tapis, lainage, débris, ancien nid), puis agit par la vapeur sèche, le froid ou un produit ciblé.",
    "Dès 120 € TTC, après un devis gratuit ; la garantie est de 1 an.",
    "La larve ne pique pas et ne s’intéresse pas à vous : elle cherche de la laine, de la plume, de la soie ou des insectes morts.",
    "Propre à la commune : la lisière du bois et les bords de Marne offrent fleurs et oiseaux, il faut donc surveiller les ouvertures autant que les armoires.",
  ],
  blocs: [
    { t: "h2", x: "Une année avec les anthrènes en lisière du bois de Vincennes" },
    { t: "p", x: "Pour lutter contre un insecte lent, il faut connaître son agenda. L’adulte vit quelques semaines, la larve plusieurs centaines de jours. Autrement dit, ce que vous voyez au printemps est la **fin d’une histoire** commencée un an plus tôt ou davantage. Voici le calendrier, vu depuis un logement de Saint-Maurice, avec ce qu’il est utile de faire à chaque période." },
    { t: "table", head: ["Période", "Dehors", "Chez vous", "À faire"], rows: [
      ["Mars et avril", "Premières floraisons", "Les larves mûres se transforment", "Aspirer sous les meubles, poser les moustiquaires"],
      ["Mai à juillet", "Les adultes butinent", "Petits coléoptères sur les vitres", "Chercher les larves, pas seulement les adultes"],
      ["Août et septembre", "Les fleurs se raréfient", "De jeunes larves commencent à manger", "Contrôler lainages et tapis avant de les ressortir"],
      ["Octobre à décembre", "Plus d’adultes visibles", "Dégâts qui s’agrandissent, chauffage allumé", "Traiter, c’est une bonne fenêtre"],
      ["Janvier et février", "Repos apparent", "Les larves mangent dans les pièces chaudes", "Vider un placard par semaine"],
    ] },
    { t: "p", x: "Le piège est de se croire débarrassé en août parce que les vitres sont vides. À ce moment, les œufs pondus au printemps ont éclos. L’université de Californie donne **10 à 20 jours** pour l’éclosion chez l’anthrène bigarré. Une inspection à la rentrée évite de découvrir un pull rasé à Noël." },

    { t: "h3", x: "Reconnaître la larve en trois coups d’œil" },
    { t: "p", x: "**La silhouette** : un petit grain allongé, plus large à l’arrière qu’à l’avant chez l’espèce la plus courante, long de quelques millimètres. **La fourrure** : des rayures claires et foncées, avec des touffes de poils qui se dressent en éventail lorsqu’on la dérange. **L’allure** : elle avance lentement et s’immobilise à la lumière. Une chenille blanche dans un étui, un insecte argenté rapide ou une bête plate et rousse sont donc à écarter." },
    { t: "p", x: "Souvent, vous ne trouverez que l’enveloppe vide. Elle a la même forme et le même pelage, mais elle est légère et s’écrase entre deux doigts. C’est un indice de grande valeur : là où les enveloppes s’accumulent, **la nourriture n’est pas loin**. Des trous dans un tissu sans aucune enveloppe autour peuvent en revanche dater d’une ancienne infestation déjà terminée." },

    { t: "h2", x: "Nid sous la toiture : ce qu’il faut savoir avant d’y toucher" },
    { t: "p", x: "Un ancien nid contient des plumes, du duvet et des insectes : c’est un garde-manger pour les larves. L’idée de l’arracher vient vite, mais attention à la loi. L’arrêté du 29 octobre 2009 interdit, **en tout temps**, la destruction ou l’enlèvement des nids de nombreuses espèces, dont le moineau domestique et le martinet noir. Un nid vide n’est donc pas forcément un nid que l’on peut jeter." },
    { t: "ul", items: [
      "**Identifiez l’oiseau** avant tout : une photo depuis la rue suffit souvent.",
      "**Ne grimpez pas** et ne bouchez rien quand des oiseaux entrent et sortent.",
      "**Coupez le passage intérieur** : trappe de combles, fente autour d’une gaine, coffre de volet côté chambre.",
      "**Demandez conseil** à la mairie ou aux services de l’État si l’espèce est protégée et que des travaux sont prévus.",
    ] },
    { t: "p", x: "De notre côté, nous traitons ce qui se trouve **dans le logement** : combles accessibles, plafond de la chambre, textiles situés dessous. Isoler l’habitation du nid protège vos lainages sans mettre personne en infraction. Pour un nid de pigeon sur un balcon, la situation est différente et nos conseils se trouvent dans [retirer un nid de pigeon](/blog/nid-de-pigeon-balcon-enlever)." },

    { t: "h2", x: "Plateau, Centre, Écluse : adapter la recherche au logement" },
    { t: "h3", x: "Maison avec jardin" },
    { t: "p", x: "L’adulte se nourrit sur les fleurs, avec une préférence pour les blanches : spirées, marguerites, asters. Il n’est pas question d’arracher vos massifs. Regardez plutôt ce qui sépare le jardin de l’armoire : une baie ouverte tout l’après-midi, un fauteuil de laine à côté, un bouquet cueilli et posé sur le piano. **Secouer les fleurs dehors** et poser une moustiquaire à une seule fenêtre, la plus fleurie, suffit parfois." },
    { t: "h3", x: "Copropriété proche de la Marne" },
    { t: "p", x: "Les étages bas ont des coffres de volets et des grilles qui accumulent moucherons et araignées attirés par la lumière. Les larves d’anthrène mangent ces petits cadavres. Nettoyer les luminaires, les rails de fenêtre et les vieilles toiles d’araignée n’est donc pas un détail de maniaque. Cela retire une **nourriture que personne ne soupçonne**, puisqu’elle n’a rien à voir avec vos vêtements." },
    { t: "h3", x: "Appartement récent" },
    { t: "p", x: "Moins de fentes, moins de poussière cachée, mais des dressings intégrés et bien remplis. Le fond en panneau, mal joint au mur, laisse un vide où tombent les fibres. Tirez le dernier tiroir et éclairez l’espace. Si vous avez un tapis en laine sur un sol souple, regardez son envers le long du mur." },

    { t: "h2", x: "Ce que fait le technicien quand il arrive de la rue d’à côté" },
    { t: "p", x: "Notre adresse est à Saint-Maurice, 6 bis rue du Val d’Osne. Le rendez-vous est facile à caler, et l’insecte dans un petit pot fermé peut être identifié sur place. Le technicien confirme l’espèce, puis suit les mues : elles sont plus nombreuses près du foyer. Il démonte une plinthe si vous êtes d’accord, soulève la bordure de moquette, ouvre les housses. **Rien n’est traité avant d’avoir compris**." },
    { t: "p", x: "Viennent ensuite l’aspiration minutieuse, la vapeur sèche sur les tissus solides, la neige carbonique sur les plus fragiles. Quand le foyer s’étend à plusieurs pièces, une application d’insecticide complète le travail au ras des murs et au fond des placards, jamais sur le linge. Vous recevez un rapport avec un plan des zones et une attestation. La [page de notre service anthrènes](/services/anthrenes) détaille chaque technique." },

    { t: "h2", x: "Traiter avec ou sans insecticide : le raisonnement, pas le slogan" },
    { t: "p", x: "Posez-vous la question de l’accès. Si l’on peut **atteindre toutes les larves**, la chaleur, le froid, le lavage et l’aspiration suffisent, et l’université de Californie considère même que l’insecticide devient inutile lorsque le nettoyage et l’exclusion sont bien faits. Si une partie des larves se cache dans un vide de cloison ou sous un plancher, il faut un appoint. C’est la configuration du logement qui commande, pas une préférence de principe." },
    { t: "p", x: "Méfiez-vous des fumigènes vendus au grand public. La fumée se dépose sur les surfaces exposées, alors que les larves sont dessous ou dedans. Vous risquez de contaminer la vaisselle et de garder les insectes. Une société de désinsectisation sérieuse localise, puis dose. Un exterminateur qui promet une disparition en une heure, sans visite, ne vous rend pas service." },

    { t: "table", head: ["Cachette", "Accès", "Technique adaptée"], rows: [
      ["Pull, écharpe, plaid", "Facile", "Lavage chaud ou pressing"],
      ["Tapis mobile", "Facile, deux faces", "Aspiration puis vapeur"],
      ["Fauteuil ancien", "Moyen", "Froid, après essai"],
      ["Fente de parquet, plinthe", "Difficile", "Aspiration fine, produit localisé"],
      ["Vide sous toiture", "Très difficile", "Fermer le passage, traiter les abords"],
    ] },
    { t: "p", x: "Avec ce tableau, vous pouvez déjà deviner la réponse pour votre cas. Une maison du Plateau avec un seul tapis atteint n’appelle aucun biocide. Un étage entier de parquet ancien, avec des larves dans trois chambres, relève plutôt d’une combinaison. Le technicien vous présente les deux chiffrages lorsque les deux voies sont **réellement possibles**." },

    { t: "h2", x: "Vous venez de trouver une larve : le plan des prochaines 24 heures" },
    { t: "p", x: "**Heure 1** : photographiez-la, gardez-la dans un bocal. **Heure 2** : dressez la liste des lainages, plumes, cuirs et tapis à moins de trois mètres. **Le soir** : aspirez les bords de la pièce, fermez les vêtements sains dans des sacs. **Le lendemain** : lancez les lavages à chaud, portez le reste au pressing. Appelez-nous quand vous voulez, la ligne répond nuit et jour, sans supplément pour l’**urgence**, un dimanche ou un jour férié." },
    { t: "p", x: "Inutile de jeter vos affaires dans la panique. Un vêtement troué peut être traité puis reprisé, et un sac ouvert dans le local à poubelles ne fait que déplacer les larves. Si une pièce est vraiment perdue, fermez-la bien avant de la descendre." },

    { t: "h2", x: "Hôpital, écoles, centres de formation : prévenir plutôt que réparer" },
    { t: "p", x: "Saint-Maurice accueille un grand site hospitalier, un collège, des écoles et des formations paramédicales. Dans ces bâtiments, les anthrènes visent les réserves : rideaux de rechange, costumes, tapis de motricité en laine, collections de sciences naturalisées. Un contrôle au printemps, avant la sortie des adultes, et un autre à la rentrée **encadrent bien l’année**. Nous intervenons sur devis, à des heures compatibles avec l’accueil. Pour les campus, consultez [nos conseils aux universités](/professionnels/universites)." },
    { t: "p", x: "Dans un logement, le retour du problème vient d’un oubli : un rideau de laine jamais décroché, un duvet de camping, le panier du chien derrière la porte. Refaites chaque année le petit tour de septembre. Vous pouvez aussi comparer avec la situation d’en face, sur la page [anthrènes à Charenton-le-Pont](/anthrenes/charenton-le-pont), ou vérifier les [puces à Saint-Maurice](/puces/saint-maurice) si ce sont vos chevilles qui grattent." },
  ],
  faq: [
    { q: "Je vois des petites coccinelles brunes sur ma baie vitrée en mai : est-ce cela ?", a: "Peut-être. L’anthrène adulte ressemble à une coccinelle miniature, de 2 à 4 millimètres, avec un dessin irrégulier blanc, brun et jaunâtre. Une coccinelle est nettement plus grosse et brillante. Capturez-en une avec un verre et photographiez-la de près. Quelle que soit la réponse, profitez-en pour soulever le tapis voisin, car c’est la présence de larves qui décide de la suite." },
    { q: "Puis-je faire retirer un nid de moineaux qui se trouve sous mes tuiles ?", a: "Pas librement. Le moineau domestique figure sur la liste de l’arrêté du 29 octobre 2009, qui interdit d’enlever ou de détruire les nids des espèces concernées, à toute période. Avant des travaux de couverture, renseignez-vous auprès des services de l’État. En attendant, fermez les passages entre la toiture et vos pièces, et traitez les textiles à l’intérieur." },
    { q: "Mon balcon fleuri attire-t-il ces insectes ?", a: "Il peut offrir du pollen aux adultes, comme n’importe quel jardin. Ce n’est pas une raison pour y renoncer, d’autant que la même espèce trouvera des fleurs au bois et sur les berges. Évitez simplement de laisser un fauteuil en laine ou un panier à linge juste derrière la porte-fenêtre ouverte. Une moustiquaire légère règle le problème pendant la floraison." },
    { q: "Vaut-il mieux traiter en hiver ou attendre le printemps ?", a: "N’attendez pas. En hiver, les larves mangent près de leur source et ne se sont pas encore transformées ; les repérer évite une nouvelle ponte. Au printemps, une partie se sera métamorphosée et dispersée. Le chauffage n’empêche ni la vapeur ni le froid. Seule précaution : prévoyez d’aérer quelques heures après le passage, même s’il fait frais dehors." },
    { q: "Je peux vous montrer l’insecte à votre siège ?", a: "Envoyez d’abord une photo nette par WhatsApp, c’est plus rapide et vous évitez un déplacement si nous sommes en intervention. Placez une règle ou une pièce à côté et prenez-le aussi de profil. Si l’image ne suffit pas, gardez l’insecte dans un petit pot sec : le technicien l’examinera lors de la visite. L’identification et le devis sont gratuits." },
    { q: "La collection d’insectes de mon fils tombe en poussière : est-ce lié ?", a: "C’est un signe classique. Les larves d’anthrène adorent les insectes secs, et de la poudre sous les spécimens trahit leur présence. Isolez la boîte dans un sac fermé, éloignez-la des autres et placez-la au congélateur si les matériaux le supportent. Regardez ensuite la pièce entière. Une boîte à joint étanche est la meilleure protection pour une collection conservée longtemps." },
    { q: "Une moquette de laine dans l’escalier doit-elle être déposée ?", a: "Pas d’emblée. Les larves s’installent surtout le long des contremarches et sous les barres de seuil, là où l’aspirateur passe mal. Le technicien soulève un bord, juge l’étendue et traite marche par marche. Si la sous-couche contient de la laine ou du crin et qu’elle est atteinte partout, le remplacement devient raisonnable. Vous aurez cet avis avant de payer quoi que ce soit." },
    { q: "Les anthrènes mangent-ils aussi des aliments ?", a: "Leurs cousins, les attagènes, s’attaquent volontiers aux céréales et aux farines, et certaines larves de dermestes acceptent des graines ou des croquettes. En cuisine, contrôlez donc le sac de nourriture du chat et les paquets anciens. Si vous voyez des papillons ou des toiles dans les pâtes, il s’agit plutôt de mites alimentaires. Une photo permet de ne pas se tromper de traitement." },
    { q: "Que se passe-t-il si une larve réapparaît six mois après ?", a: "Appelez-nous et dites où elle se trouvait. Une larve unique peut être une survivante ou une nouvelle arrivée avec un objet. Des mues fraîches au même endroit indiquent un foyer mal éteint. Le traitement est garanti 1 an, gardez donc votre attestation et le plan des zones. En attendant, isolez les textiles proches et ne passez aucun produit, afin de ne pas brouiller les traces." },
    { q: "Y a-t-il un danger pour mon bébé qui rampe sur le tapis ?", a: "Les larves ne piquent pas, mais leurs poils peuvent irriter une peau fine. Retirez le tapis suspect, aspirez le sol et changez l’enfant de pièce de jeu. Pour cette chambre, demandez une méthode sans biocide. Si une rougeur ou une gêne respiratoire apparaît, montrez-la à un médecin plutôt que de chercher un coupable." },
  ],
  sources: [
    { label: "Université de Californie (UC IPM), Carpet Beetles, Pest Notes 7436", url: "https://ipm.ucanr.edu/PMG/PESTNOTES/pn7436.html" },
    { label: "Université du Kentucky, Carpet Beetles (ENTFACT-601)", url: "https://entomology.mgcafe.uky.edu/ef601" },
    { label: "Arrêté du 29 octobre 2009, oiseaux protégés (AIDA, Ineris)", url: "https://aida.ineris.fr/reglementation/arrete-291009-fixant-liste-oiseaux-proteges-lensemble-territoire-modalites" },
    { label: "Wikipédia, Anthrène des tapis", url: "https://fr.wikipedia.org/wiki/Anthr%C3%A8ne_des_tapis" },
    { label: "Wikipédia, Saint-Maurice (Val-de-Marne)", url: "https://fr.wikipedia.org/wiki/Saint-Maurice_(Val-de-Marne)" },
  ],
}

export default fiche
