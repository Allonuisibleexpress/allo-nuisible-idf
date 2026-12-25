import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Un petit coléoptère rond et tacheté sur la vitre ne mange pas vos vêtements : c’est sa larve velue, cachée dans un placard ou sous un tapis, qui perce la laine.",
    "À Créteil, notre technicien remonte de la fenêtre jusqu’au foyer, aspire, puis traite par la chaleur, par le froid ou par une application ciblée d’insecticide.",
    "Le traitement est proposé dès 120 € TTC, après un devis gratuit.",
    "Il est couvert par une garantie de 1 an et suivi d’une attestation écrite.",
    "En tour comme en résidence, le balcon fleuri, le rebord de fenêtre et la gaine d’aération sont les trois points contrôlés en premier.",
  ],
  blocs: [
    { t: "h2", x: "Un petit insecte rond sur la vitre en mai : l’enquête commence là" },
    { t: "p", x: "Il mesure à peine deux ou trois millimètres, il est bombé, moucheté de blanc et de brun, et il marche vers la lumière. Vous l’écrasez, un autre arrive trois jours plus tard. Que faut-il en conclure ? **Deux scénarios** sont possibles. Soit il vient d’entrer, attiré par les fleurs du balcon ou du parc. Soit il est né chez vous et cherche à sortir. L’université de Californie estime qu’il n’y a pas lieu de s’alarmer pour quelques adultes : il faut agir quand on trouve des larves dans les textiles." },
    { t: "p", x: "La suite de l’enquête consiste donc à chercher ces larves. Elles fuient la clarté, se déplacent peu et laissent derrière elles des peaux vides, brunes et poilues, plus faciles à voir que l’animal lui-même." },
    { t: "h3", x: "Le test des sept jours" },
    { t: "p", x: "Nettoyez tous les rebords de fenêtre un dimanche. Notez ensuite, chaque soir, dans quelle pièce un insecte réapparaît. Une seule fenêtre concernée oriente vers la chambre ou le séjour qui la porte. Des apparitions partout font penser à une source commune, comme un placard central ou un conduit. Photographiez l’insecte à côté d’une pièce de monnaie : cette image nous suffit souvent pour vous répondre." },

    { t: "h2", x: "Dans une tour, une barre ou une maison : où la larve peut-elle se nourrir ?" },
    { t: "p", x: "Elle mange de la **kératine**, la matière des poils, de la laine et des plumes. Le reste ne l’intéresse guère, sauf un tissu mélangé ou taché. À Créteil, le bâti change surtout l’endroit où ces matières s’accumulent." },
    { t: "table", head: ["Type de logement", "Foyer à rechercher", "Indice"], rows: [
      ["Appartement des Choux, murs courbes", "Vide entre meuble droit et mur arrondi", "Moutons de poussière, mues"],
      ["Résidence du Mont-Mesly", "Placard d’entrée, tapis de séjour", "Laine rasée par endroits"],
      ["Studio étudiant", "Valise, manteau d’hiver, plaid", "Larve dans une couture"],
      ["Immeuble du Front de Lac", "Loggia, coussins, jardinières", "Adultes au printemps"],
      ["Maison du centre ancien", "Grenier, conduit, nid abandonné", "Larves au plafond du dernier étage"],
    ] },
    { t: "p", x: "Les Choux comptent dix tours de quatorze étages, avec des pièces en arrondi. Une armoire classique ne plaque pas contre une telle paroi : elle laisse un espace que l’aspirateur n’atteint pas. Si l’appartement abrite un animal, ce triangle se remplit de poils et peut suffire à élever une génération complète." },

    { t: "h2", x: "Larve d’anthrène ou autre insecte ? Le contrôle à la lampe" },
    { t: "p", x: "Prenez une lampe rasante et regardez l’ourlet d’un manteau. La larve est trapue, rayée de brun clair et foncé, couverte de soies. Dérangée, elle se fige. Une chenille blanchâtre dans un petit étui de fibres signale plutôt une **mite des vêtements**. Un insecte plat, rapide, sans poils, près du lit, justifie une autre inspection." },
    { t: "p", x: "Les dégâts parlent aussi. L’anthrène a tendance à abîmer une même zone d’un vêtement ou d’un tapis, tandis que la mite sème des trous dispersés. Et si votre peau vous démange après avoir rangé ce placard, les poils de la larve peuvent en être la cause : elle ne mord pas, mais ses soies irritent certaines personnes. Montrez une réaction persistante à un médecin. Pour voir chaque stade en image, ouvrez notre article sur le [cycle de vie de l’anthrène](/blog/cycle-de-vie-anthrene)." },

    { t: "h2", x: "Notre intervention à Créteil : cinq pièces, un seul fil conducteur" },
    { t: "p", x: "Le technicien ne pulvérise pas en entrant. Il suit le fil : fenêtre, sol, meuble, textile, conduit. Ce n’est qu’après avoir trouvé **ce qui nourrit les larves** qu’il choisit un traitement." },
    { t: "ul", items: [
      "**Séjour** : rideaux, galette de chaise en laine, dessous du tapis, pied du canapé contre la baie.",
      "**Chambre** : couette en plumes, haut d’armoire, tiroir des pulls, dessous du lit.",
      "**Entrée** : manteaux, bonnets, semelles en feutre, corbeille d’accessoires.",
      "**Pièces d’eau** : bouche d’extraction, où poussières et insectes morts se déposent.",
      "**Balcon** : bouquet, jardinière, coussin, ancien nid dans un angle.",
    ] },
    { t: "p", x: "Vient ensuite l’élimination. Aspiration fine des plinthes et des lisières de tapis, sac fermé et sorti du logement. Chaleur sur les tapis robustes, neige carbonique sur les pièces fragiles, lavage pour le reste. Le protocole général est présenté sur la page [traitement des anthrènes](/services/anthrenes)." },

    { t: "h2", x: "Avec insecticide ou sans : ce qui fait pencher la balance" },
    { t: "p", x: "Quand le foyer est un objet que l’on peut sortir, laver ou refroidir, le produit n’apporte rien. Quand les larves occupent des **fentes inaccessibles**, une application localisée le long des plinthes ou au fond d’un placard vide complète l’aspiration. Elle est réalisée par un technicien certifié, vêtements et literie retirés, car un insecticide de ce type ne se pulvérise jamais sur ce que l’on porte. Vous revenez dans la pièce après le délai indiqué." },
    { t: "p", x: "Dans un petit studio, nous restons presque toujours sur le mécanique. Tout y est à portée de main, et l’occupant n’a pas de seconde pièce où patienter." },

    { t: "h2", x: "Urgence : vous venez de trouver des larves dans vos vêtements, que faire ce soir ?" },
    { t: "ol", items: [
      "Ne videz pas tout sur le lit : vous disperseriez les larves dans la chambre.",
      "Glissez les lainages touchés dans des sacs, un par étagère, et fermez-les.",
      "Aspirez l’étagère vide, ses angles et les trous de fixation.",
      "Lavez à chaud ou passez au sèche-linge ce que l’étiquette permet.",
      "Gardez une larve dans un petit bocal pour l’identification.",
    ] },
    { t: "p", x: "Vous pouvez dormir chez vous, il n’y a pas de danger de piqûre. Appelez quand vous voulez : une réponse arrive en 5 minutes, à toute heure, et une venue le samedi ou la nuit ne coûte pas plus cher." },

    { t: "h2", x: "Costumes, fonds documentaires, boutiques : la vigilance des professionnels" },
    { t: "p", x: "Une scène comme la Maison des arts, une médiathèque ou un service d’archives conservent des matières que l’anthrène apprécie : costumes de laine, feutres, reliures en cuir, tapis de scène. Pour ces lieux, la bonne stratégie est la **détection précoce**. Des plaquettes collantes numérotées sont posées près des réserves et relevées à date fixe. La plaquette qui capture le plus indique la zone à fouiller. Dans une galerie marchande, le vendeur de vêtements contrôlera ses invendus en laine avant de les stocker. Notre société de désinsectisation intervient sur devis, avec un compte rendu exploitable par le responsable." },

    { t: "h2", x: "Les quatre saisons d’un appartement débarrassé des anthrènes" },
    { t: "p", x: "**Hiver** : le chauffage permet aux larves de continuer à grignoter ; c’est la bonne période pour déplacer les tapis. **Printemps** : surveillez les vitres, secouez les bouquets avant de les rentrer. **Été** : lavez puis enfermez les pulls, jamais l’inverse. **Automne** : avant de ressortir les manteaux, inspectez cols et poignets." },
    { t: "p", x: "Le retour vient en général d’une source oubliée : le carton confié à la cave, le tapis roulé du balcon, le nid resté sous la toiture de la résidence. Dans ce dernier cas, le syndic ou le bailleur doit être prévenu. Une literie poussiéreuse pose un autre souci, abordé sur la page [acariens à Créteil](/acariens/creteil). De l’autre côté de la Marne, voyez les [anthrènes à Saint-Maur-des-Fossés](/anthrenes/saint-maur-des-fosses)." },
  ],
  faq: [
    { q: "Au dixième étage, les anthrènes peuvent-ils vraiment entrer par la fenêtre ?", a: "Oui, les adultes volent et la hauteur ne les arrête pas forcément. Mais une arrivée par un bouquet, un tapis ou un vêtement d’occasion est tout aussi plausible. En étage élevé, vérifiez donc d’abord vos derniers achats, puis le balcon. Une moustiquaire amovible sur la chambre où dorment les lainages reste utile de mai à juillet, surtout si vous cultivez des fleurs claires en jardinière." },
    { q: "Je suis en résidence étudiante, avec une seule armoire : comment protéger mes pulls ?", a: "Lavez-les avant de les ranger, puis placez-les dans une boîte à couvercle clipsé, sous le lit ou au-dessus du placard. Ne laissez pas un manteau de laine suspendu tout l’été contre le mur. Aspirez la rainure du placard à chaque changement de saison. Si vous trouvez plusieurs mues, prévenez la résidence : la chambre voisine ou la réserve de literie peut être concernée." },
    { q: "Les archives et les livres d’un particulier risquent-ils quelque chose ?", a: "Le papier seul attire peu les anthrènes. Les reliures en cuir, les dos encollés poussiéreux et les insectes morts coincés entre deux rayonnages sont plus intéressants pour eux. Dépoussiérez les étagères, écartez-les légèrement du mur et feuilletez les ouvrages anciens une fois par an. Pour un livre de valeur, évitez la chaleur et le lavage : demandez l’avis d’un restaurateur avant toute action." },
    { q: "Pourquoi ne trouve-t-on des insectes que sur une seule fenêtre ?", a: "Parce que l’adulte se dirige vers la source de lumière la plus proche de l’endroit où il est né. Une fenêtre toujours concernée est donc un bon indice. Fouillez dans un rayon de quelques mètres : meuble bas, dessous de radiateur, panier de laine, housse de siège. Si rien n’apparaît, regardez le coffre du volet roulant, où s’accumulent mouches mortes et débris." },
    { q: "Un voisin nourrit les pigeons : cela peut-il expliquer les anthrènes ?", a: "Indirectement. Les plumes et les nids attirent ces insectes, et des oiseaux installés durablement sur une corniche peuvent constituer une réserve de nourriture. Cela ne prouve pas l’origine de votre problème. Photographiez les nids visibles et transmettez les images au gestionnaire. À l’intérieur, le traitement reste le même. Pour l’extérieur, il faut un nettoyage de la zone et une protection contre le retour des pigeons." },
    { q: "Le coffre de mon volet roulant peut-il cacher un foyer ?", a: "Oui, c’est un endroit sombre, tiède et rarement ouvert. Des mouches ou des guêpes y meurent, et leurs restes nourrissent les larves. Coupez l’alimentation électrique s’il s’agit d’un modèle motorisé, retirez le capot sans forcer, puis aspirez. Dans une location, demandez l’accord du bailleur avant tout démontage. Notre technicien peut effectuer ce contrôle pendant l’intervention si le coffre est accessible." },
    { q: "Peut-on traiter pendant que je travaille, avec un double des clés ?", a: "Nous préférons votre présence au début, car vous seul savez où sont rangés les lainages et quels objets ont de la valeur. Ensuite, vous pouvez vous absenter pour la suite des opérations. Un proche ou un gardien peut aussi ouvrir, avec votre accord écrit. L’attestation et la liste des recommandations vous sont envoyées, avec les photos des foyers trouvés." },
    { q: "Mon tapis est en polyester : suis-je tranquille ?", a: "Presque. Une fibre synthétique n’est pas un aliment pour la larve, mais elle retient des poils, des cheveux et des miettes qui le sont. Le dessous du tapis peut donc servir d’abri. Aspirez-le des deux côtés et contrôlez la thibaude, cette sous-couche parfois faite de feutre. Si celle-ci contient de la laine ou du poil, c’est elle qu’il faut traiter ou remplacer." },
    { q: "Combien de temps après le passage peut-on encore voir un adulte ?", a: "Quelques individus peuvent apparaître dans les semaines qui suivent, surtout si une nymphe était déjà formée au moment du traitement. Notez la date et la pièce. Une apparition isolée n’a pas la même signification que des mues fraîches dans un tiroir. Si vous observez de nouvelles larves, rappelez-nous : la garantie d’un an sert à cela, et le technicien reprend la recherche du foyer." },
    { q: "Faut-il appeler un exterminateur pour trois insectes sur un rebord ?", a: "Pas immédiatement. Faites le contrôle des tiroirs, des tapis et des manteaux, sur une semaine. Sans larve ni mue, un nettoyage et une moustiquaire suffisent. Envoyez tout de même une photo, l’identification est gratuite et vous évite d’acheter un aérosol inutile. En revanche, des trous récents dans la laine ou des peaux velues au fond d’un meuble justifient une visite sans trop attendre." },
  ],
  sources: [
    { label: "Université de Californie (UC IPM), Carpet Beetles", url: "https://ipm.ucanr.edu/home-and-landscape/carpet-beetles/" },
    { label: "Université du Kentucky, Carpet Beetles (ENTFACT-601)", url: "https://entomology.ca.uky.edu/ef601" },
    { label: "Wikipédia, Anthrenus verbasci", url: "https://fr.wikipedia.org/wiki/Anthrenus_verbasci" },
    { label: "Wikipédia, Choux (Créteil)", url: "https://fr.wikipedia.org/wiki/Les_Choux_de_Cr%C3%A9teil" },
  ],
}

export default fiche
