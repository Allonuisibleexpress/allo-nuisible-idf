import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Un trou dans un pull à Villiers-sur-Marne ? La forme du dégât, les débris autour et l’endroit de l’armoire permettent de dire s’il s’agit d’anthrènes.",
    "Le traitement consiste à vider la zone, aspirer, puis appliquer la vapeur sèche ou le froid ; un insecticide complète dans les fentes quand le foyer déborde.",
    "Coût : dès 120 € TTC, devis gratuit avant de commencer, garantie 1 an.",
    "La larve s’attaque aux fibres animales, jamais à l’homme ; l’adulte ne fait aucun trou.",
    "Détail local utile : le sol argileux fait travailler les maisons, et les fentes qui s’ouvrent le long des plinthes deviennent des réserves de poussière et de laine.",
  ],
  blocs: [
    { t: "h2", x: "Lire un trou : ce que votre pull dit des anthrènes" },
    { t: "p", x: "Étalez le vêtement sur une table blanche, face à une fenêtre. Avant de chercher un insecte, observez le tissu. L’anthrène **broute** : il entame la surface, puis finit par percer, souvent sur une zone étendue et d’un seul côté. La mite crée plutôt des trous éparpillés. Un objet pointu laisse une déchirure droite. Cette lecture prend une minute et évite de traiter une maison entière pour une fermeture éclair mal placée." },
    { t: "table", head: ["Ce que vous voyez", "Cause probable", "Vérification"], rows: [
      ["Maille amincie, trou large au contour flou", "Larve d’anthrène", "Peaux brunes et velues dans les plis"],
      ["Petits trous dispersés, fils blancs", "Mite des vêtements", "Fourreaux, toiles dans les coutures"],
      ["Trou aux coudes ou à l’entrejambe", "Usure", "Tissu lustré autour"],
      ["Trou net près de la ceinture", "Boucle, fermeture, accroc", "Même endroit sur plusieurs hauts"],
      ["Bord roussi", "Brûlure", "Fibre durcie au toucher"],
    ] },
    { t: "p", x: "Regardez ensuite **où** se trouvait le vêtement dans la pile. Le pull du dessous, jamais porté, plus touché que celui du dessus, oriente vers une larve installée dans l’étagère. L’université du Kentucky précise que les coutures, les cols et les poignets sont ses endroits favoris : retournez-les toujours." },

    { t: "h2", x: "Quand la maison bouge, les fentes se remplissent" },
    { t: "p", x: "Le sous-sol de Villiers contient de la marne et de la glaise, qui gonflent puis se rétractent. D’après Wikipédia, des fissures plus ou moins importantes apparaissent régulièrement dans les constructions. Pour les anthrènes, la fissure n’est pas une porte sur le dehors, c’est un **garde-manger**. Un jour de quelques millimètres sous une plinthe avale les poils du chien, les moutons de poussière, les brins de moquette. L’aspirateur passe devant sans rien prendre." },
    { t: "h3", x: "Le test du papier plié" },
    { t: "p", x: "Pliez une feuille en deux, glissez-la sous la plinthe et tirez vers vous. Faites-le sur toute la longueur du mur, en commençant derrière l’armoire. Si le papier ramène un feutre gris parsemé d’enveloppes velues, vous avez trouvé une réserve. Aspirez avec un embout étroit, attendez le traitement, **puis** posez un joint souple qui accompagnera les mouvements du bâtiment. Un enduit rigide se fendra de nouveau." },
    { t: "h3", x: "Et dans un appartement des Luats ou des Hautes-Noues ?" },
    { t: "p", x: "Le béton bouge moins, mais les réservations autour des tuyaux, les seuils et les coffres techniques jouent le même rôle. Contrôlez la colonne de chauffage derrière la penderie : l’endroit est tiède, sombre et rarement nettoyé. Une bordure de moquette décollée près d’une porte-fenêtre mérite le même regard." },

    { t: "h2", x: "Laine, soie, cachemire : une ville qui coud a des tissus à protéger" },
    { t: "p", x: "Villiers accueille une école de couture ouverte au public, Les Ateliers d’Alix. Que l’on soit élève, retoucheuse à domicile ou passionné de tricot, on stocke des coupons, des chutes, des boutons en corne, du feutre. Ces réserves ont une valeur et ne bougent guère. Elles demandent une organisation simple, inspirée de ce que font les réserves de musée." },
    { t: "ol", items: [
      "**Isoler** chaque nouvel achat une dizaine de jours dans un sac transparent.",
      "**Séparer** fibres animales et fibres végétales ou synthétiques.",
      "**Fermer** les bacs, avec un couvercle qui clipse vraiment.",
      "**Balayer** les chutes le soir, surtout sous la machine à coudre.",
      "**Contrôler** un bac par semaine, au lieu de tous les bacs une fois par an.",
    ] },
    { t: "p", x: "Le chiffonnier de l’atelier, où tombent les bouts de laine, est le premier endroit à surveiller. Videz-le **chaque vendredi**. Une planche à repasser garnie d’un molleton de laine et un mannequin rembourré comptent aussi parmi les oubliés." },

    { t: "h2", x: "Comment se déroule notre intervention à Villiers" },
    { t: "p", x: "Vous nous envoyez la photo du dégât et celle de l’armoire. Le technicien arrive avec une idée, qu’il vérifie : il cherche l’endroit où les mues sont les plus nombreuses. Il travaille à genoux plus souvent que debout, le long des murs et sous les meubles. Une fois le périmètre défini, il l’élargit d’une pièce par prudence, car une larve prête à se transformer **quitte sa nourriture** pour chercher un abri." },
    { t: "p", x: "Il aspire, traite les étagères vides à la vapeur sèche, passe les tissus délicats au froid, puis revient aux fentes. Selon l’étendue, il propose un produit professionnel dans ces fentes uniquement. À la fin, vous recevez une attestation, un rapport et la liste des vêtements à laver ou à porter au pressing. Le détail des techniques est sur [la page service anthrènes](/services/anthrenes)." },

    { t: "h2", x: "Sans produit, avec produit : trois cas concrets" },
    { t: "p", x: "**Un tiroir de pulls dans un studio.** Lavage, aspiration, vapeur sur le meuble : aucun biocide n’est utile. C’est une solution écologique au sens strict, puisqu’elle n’emploie que la chaleur et l’action mécanique." },
    { t: "p", x: "**Un pavillon des années 1930 avec larves dans deux chambres et le couloir.** Le parquet et les plinthes offrent trop de cachettes. Nous associons aspiration, vapeur et traitement localisé des interstices, puis un contrôle si le devis le prévoit." },
    { t: "p", x: "**Un atelier avec des coupons de valeur.** Froid sec sur les pièces touchées, quarantaine du reste, pièges au sol. L’insecticide reste à l’écart des tissus. Notre entreprise de désinsectisation vous expose ces choix avant la signature. Fuyez l’exterminateur qui propose la même pulvérisation pour les trois cas : les coûts seraient identiques, **les résultats non**. Voyez aussi [combien coûte un traitement contre les anthrènes](/tarifs/anthrenes)." },

    { t: "h2", x: "Un vêtement à sauver avant samedi : l’urgence textile" },
    { t: "p", x: "Mariage, entretien, défilé, spectacle du conservatoire : il arrive que le trou soit découvert au pire moment. Séparez la pièce des autres, brossez-la **dehors**, puis confiez-la au pressing en signalant l’infestation. Une stoppeuse ou un atelier de retouche peut refaire une maille en quelques jours. Pendant ce temps, nous nous occupons du placard. Notre ligne d’**urgence** répond à toute heure et le dimanche coûte le même prix qu’un jeudi." },
    { t: "p", x: "Évitez les remèdes improvisés. Un vêtement mouillé rangé dans un sac moisit, et des boules antimites en libre accès sont dangereuses pour un enfant. Le fer à vapeur aide sur un tissu qui supporte la chaleur, sans remplacer le traitement de l’étagère où il était posé." },

    { t: "h2", x: "Musée, médiathèque, magasins : surveiller ce qui ne bouge pas" },
    { t: "p", x: "La ville possède un musée municipal, une médiathèque, un conservatoire et de grandes surfaces commerciales. Rideaux de scène, objets anciens, tapis d’exposition, rayons de vêtements : l’approche est la même, repérer tôt. Des **pièges collants numérotés** sur un plan montrent vite le secteur à examiner. Nous proposons un passage unique ou un suivi trimestriel, sur devis. Les gestionnaires de stocks peuvent consulter la page [entrepôts et réserves](/professionnels/entrepots)." },

    { t: "h2", x: "Le premier hiver, le premier printemps : vérifier que c’est fini" },
    { t: "p", x: "Le **premier hiver**, portez vos lainages : un vêtement utilisé, aéré et brossé est une mauvaise cachette. Vérifiez au passage le joint posé au bas des murs, qui a pu s’ouvrir après un été sec. Le **premier printemps**, regardez les vitres exposées au soleil. Un ou deux adultes ne signent pas un échec, dix en une semaine demandent une inspection. L’**été** est le bon moment pour laver, sécher au soleil et ranger sous housse." },
    { t: "p", x: "Les anthrènes reviennent quand la fibre animale redevient immobile : une valise de vêtements d’hiver dans le garage, un tapis de chien, une caisse de pelotes. Gardez un seul endroit pour ces objets, fermé et connu de toute la famille. De l’autre côté du bois Saint-Martin, vos voisins peuvent lire [anthrènes au Plessis-Trévise](/anthrenes/le-plessis-trevise). Et si le dégât concerne des paquets de farine plutôt que des pulls, voyez [les mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine)." },
  ],
  faq: [
    { q: "Mes pulls en acrylique ont aussi des trous : est-ce compatible avec des anthrènes ?", a: "Peu probable pour un acrylique pur, que ces larves ne digèrent pas. Vérifiez l’étiquette : quelques pour cent de laine, d’alpaga ou de soie changent la donne, tout comme une tache de nourriture. Cherchez également du côté de la machine à laver, d’un crochet de soutien-gorge ou d’une fermeture. Sans peaux velues dans le placard, l’hypothèse d’un accroc est la plus raisonnable." },
    { q: "Je couds chez moi et je reçois les vêtements de clients : comment éviter la contagion ?", a: "Réservez un portant près de l’entrée aux pièces qui arrivent et contrôlez cols, ourlets et poches avant de les poser sur la table. Rendez les vêtements dans une housse propre. Ne mélangez pas ces pièces avec vos stocks de tissu. Si vous découvrez une larve, isolez l’article et prévenez son propriétaire avec tact, photo à l’appui. Un nettoyage à sec règle le cas du vêtement." },
    { q: "La fissure de mon salon doit-elle être réparée avant votre passage ?", a: "Non, laissez-la accessible. Nous avons besoin d’aspirer et, si nécessaire, de traiter ce qu’elle contient. La réparation vient ensuite, avec un matériau qui accepte de légers mouvements. Si la fissure est large, traverse le mur ou s’agrandit, consultez un spécialiste du bâtiment sans attendre, pour une raison de solidité qui n’a rien à voir avec les insectes." },
    { q: "Mon ado garde tout, y compris des plumes ramassées dehors : risque réel ?", a: "Une plume tombée peut transporter des œufs ou des larves, et une collection dans une boîte en carton leur convient parfaitement. Placez la boîte dans un sac étanche au congélateur pendant deux semaines, puis transférez le tout dans un contenant hermétique. Lavez-vous les mains après avoir manipulé des plumes trouvées dehors. Contrôlez aussi l’étagère sur laquelle la collection reposait." },
    { q: "Peut-on traiter une seule armoire sans toucher au reste de la chambre ?", a: "Oui, quand les indices s’arrêtent à ses portes. Le technicien vérifie quand même le bas des murs et le tapis voisin, car une larve se déplace. Si rien n’est trouvé, le devis se limite au meuble et à son contenu. Vous profitez du prix de départ, dès 120 € TTC. Prévoyez deux grandes caisses pour vider les étagères avant l’arrivée du technicien." },
    { q: "Une séance de soleil sur le balcon tue-t-elle les larves d’un tapis ?", a: "Elle les dérange, sans certitude de les tuer. L’université de Californie recommande d’exposer et de brosser les lainages au soleil chaque année, comme mesure d’entretien. La face cachée et l’épaisseur du tapis restent toutefois assez fraîches. Le geste est utile après un traitement ou pour contrôler un textile sain. En présence de larves vivantes, il faut une chaleur maîtrisée, un froid suffisant ou un nettoyage professionnel." },
    { q: "Une salle commerciale de Villiers peut-elle être traitée la nuit ?", a: "Oui, nous intervenons à toute heure sans majoration, ce qui évite de fermer un rayon en journée. Le responsable nous remet un plan, les consignes de sécurité et un contact joignable. Les zones traitées sont listées dans le rapport, avec les produits éventuels. Pour un point de vente textile, mieux vaut ajouter une surveillance par pièges entre deux saisons de collection." },
    { q: "Comment savoir si le tapis de la chambre d’enfant est en laine ?", a: "Regardez l’étiquette au dos, ou prélevez un brin sur l’envers et observez sa réaction chez un professionnel du tapis. Une fibre synthétique est souvent plus brillante et glissante. Ne faites pas de test avec une flamme dans la maison. Si le tapis est en polypropylène ou en coton, il n’est pas la source, et il faut chercher sous le lit, dans les peluches anciennes ou la literie en plumes." },
    { q: "Pourquoi traiter une pièce où je n’ai rien vu ?", a: "Parce que la larve qui a fini de manger s’éloigne pour se transformer, et peut choisir la pièce voisine. L’élargissement reste limité : bas des murs, dessous des meubles, rideaux. Le technicien vous montre ce qui motive sa proposition. Si aucune trace n’apparaît après examen, il ne traite pas pour la forme et retire la ligne correspondante du devis." },
    { q: "Je crois que ce sont des punaises, mon mari dit des anthrènes : qui a raison ?", a: "Cherchez les poils. Une larve d’anthrène en est couverte, une punaise de lit est lisse, aplatie, avec six pattes bien visibles. Demandez-vous aussi si quelqu’un est piqué la nuit, et si le matelas porte de petites taches noires. Envoyez la photo par WhatsApp, sans filtre et bien nette : nous départageons le couple gratuitement, puis nous indiquons le traitement adapté." },
  ],
  sources: [
    { label: "Université du Kentucky, Carpet Beetles (ENTFACT-601)", url: "https://entomology.mgcafe.uky.edu/ef601" },
    { label: "Université de Californie (UC IPM), Carpet Beetles, Pest Notes 7436", url: "https://ipm.ucanr.edu/PMG/PESTNOTES/pn7436.html" },
    { label: "Wikipédia, Villiers-sur-Marne (sous-sol, quartiers, culture)", url: "https://fr.wikipedia.org/wiki/Villiers-sur-Marne" },
  ],
}

export default fiche
