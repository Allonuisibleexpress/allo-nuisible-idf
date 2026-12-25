import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Contre les anthrènes à Joinville-le-Pont, on visite la maison de haut en bas : combles, chambres, séjour, puis sous-sol, jusqu’à trouver ce que mangent les larves.",
    "Une fois la source retirée, aspiration, vapeur sèche et neige carbonique règlent la plupart des foyers ; l’insecticide se limite aux endroits inaccessibles.",
    "Le tarif débute à 120 € TTC (dès 120 €), le devis est gratuit, la garantie dure 1 an.",
    "L’adulte tacheté vit sur les fleurs ; seule la larve velue troue lainages, tapis, plumes et cuirs.",
    "À retenir dans cette commune : les anciennes maisons de week-end réunies en villas ont des doubles cloisons et des recoins où les débris s’accumulent.",
  ],
  blocs: [
    { t: "h2", x: "De la toiture au sous-sol : la visite d’une maison joinvillaise à la recherche des anthrènes" },
    { t: "p", x: "Commencez par le haut. Dans une maison, les larves descendent plus souvent qu’elles ne montent, parce que les réserves oubliées se trouvent sous le toit. Parmi les logements de Joinville, 22,2 % sont des maisons individuelles (Wikipédia, 2022). Beaucoup ont été agrandies, réunies, rehaussées. Chaque raccord crée un **vide que personne ne nettoie** : c’est là que l’on trouve plumes, mouches mortes, poils et vieux isolants." },
    { t: "h3", x: "Sous le toit" },
    { t: "p", x: "Cherchez un ancien nid de guêpes ou d’oiseaux, un tas de mouches près d’une lucarne, un tapis roulé, des sacs de vêtements. L’université de Californie cite les nids de guêpes, d’abeilles, d’oiseaux et de rongeurs parmi les réservoirs possibles. Avancez uniquement sur les solives, avec un masque. Si un nid est occupé, **n’y touchez pas** : guêpes et oiseaux demandent chacun une réponse différente, et beaucoup d’oiseaux sont protégés par la loi." },
    { t: "h3", x: "À l’étage des chambres" },
    { t: "p", x: "Ouvrez la penderie, tirez le lit, soulevez la descente de lit. Les larves aiment la couette en duvet pliée au fond d’une armoire et le plaid de laine jamais lavé. Regardez aussi le plafond juste sous le grenier : une fente autour d’un spot ou d’une trappe explique parfois l’apparition d’une larve **au milieu d’un tapis propre**." },
    { t: "h3", x: "Au séjour et au sous-sol" },
    { t: "p", x: "Le séjour compte par ses tapis et ses fauteuils, le sous-sol par ses stocks. Malles, tenues de ski, feutres de bricolage, brosses en soie, sacs de graines pour oiseaux : certaines espèces voisines mangent aussi des produits végétaux secs. Une cave humide n’arrête pas ces insectes, mais une étagère vide, si." },
    { t: "table", head: ["Niveau", "Indice à chercher", "Décision"], rows: [
      ["Combles", "Mues sous un nid ou près d’une lucarne", "Retirer les débris, fermer les fentes"],
      ["Chambre", "Zone rasée sur un lainage", "Trier, laver, traiter la penderie"],
      ["Escalier", "Bord de tapis éclairci", "Aspirer sous les barres, vapeur"],
      ["Séjour", "Larve sous un meuble lourd", "Déplacer, traiter les deux faces du tapis"],
      ["Sous-sol", "Peaux brunes dans une malle", "Vider, ensacher, contrôler pièce par pièce"],
    ] },

    { t: "h2", x: "Fleurs, terrasses et berges : d’où viennent les anthrènes adultes" },
    { t: "p", x: "Joinville est une ville fleurie, et l’anthrène adulte se nourrit justement de pollen et de nectar. En fin de printemps, il visite les ombelles et les petites fleurs claires, puis la femelle cherche un lieu sec pour ses œufs. Elle entre par la baie de la véranda ou accrochée à un bouquet. Cela ne condamne ni les jardinières ni les balades sur les quais. Vérifiez simplement les fleurs que vous rapportez, **tête en bas, au-dessus de la pelouse**." },
    { t: "p", x: "L’eau n’a pas de rôle direct, contrairement à ce que l’on croit au bord de la Marne. L’humidité modifie peu le développement de l’anthrène bigarré, alors que la chaleur le raccourcit. Une chambre sèche et chauffée, au centre-ville, est donc aussi exposée qu’une villa du quai. Le vrai facteur commun est la présence d’une **matière animale laissée en paix**." },

    { t: "h2", x: "Appartements du Haut : le foyer tient souvent dans un mètre carré" },
    { t: "p", x: "En immeuble, l’enquête est plus courte. Pas de charpente ni de malle, mais une penderie, un tapis, un canapé, un balcon. Le foyer peut se réduire à une boîte à chapeaux ou au dessous d’un meuble TV. Tracez un cercle de deux mètres autour de la première larve trouvée, puis videz ce cercle complètement avant d’aller plus loin. On évite ainsi de retourner tout l’appartement pour **un seul bonnet de laine**." },
    { t: "p", x: "Vérifiez les objets de famille passés d’une maison de Polangis à un deux-pièces : pendule sous cloche avec fleurs séchées, édredon, tapis de prière, sac en cuir. Ces transmissions entre générations transportent quelquefois un petit passager. Si vous soupçonnez plutôt une teigne, la comparaison se trouve dans [mites alimentaires ou mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference)." },

    { t: "h2", x: "Notre intervention, niveau après niveau" },
    { t: "p", x: "Nous venons de Saint-Maurice, commune limitrophe. Le technicien porte des surchaussures et change de sac d’aspirateur entre deux étages, pour ne pas faire voyager les œufs. Il ferme d’abord les accès entre les combles et les chambres, ensuite seulement il traite. Dans l’ordre inverse, on nettoierait une pièce que d’autres larves regagneraient la semaine suivante." },
    { t: "ul", items: [
      "**Débris** : aspirés, ensachés, sortis de la maison le jour même.",
      "**Tapis et sièges robustes** : vapeur sèche, lente, des deux côtés.",
      "**Velours, soie, laine ancienne** : froid sec, après essai discret.",
      "**Cloison creuse, dessous de plancher** : traitement professionnel par une ouverture existante, si nécessaire.",
      "**Penderie** : rayonnages nus, angles et charnières compris.",
    ] },
    { t: "p", x: "Le choix avec ou sans biocide se fait étage par étage. On peut très bien employer une méthode écologique, donc **sans aucun biocide**, dans les chambres, et un insecticide dans une double cloison où personne ne va. Le rapport le précise. Notre entreprise de désinsectisation présente l’ensemble de ces solutions sur la page [traitement des anthrènes](/services/anthrenes)." },

    { t: "h2", x: "Dégâts découverts un dimanche : trier l’urgent du reste" },
    { t: "p", x: "Un trou n’avance pas à vue d’œil. Une larve mange pendant des mois, ce qui vous laisse le temps de réfléchir, mais pas celui d’oublier. Est urgent ce qui a de la valeur ou qui part bientôt : robe de cérémonie, tapis prêté, costume de scène, logement à rendre. Pour ces cas, notre ligne d’**urgence** répond en cinq minutes, 7j/7 et 24h/24, sans tarif spécial." },
    { t: "p", x: "Pour le reste, faites le tri à froid : lavage à chaud pour ce qui le supporte, sac fermé pour le délicat, poubelle pour ce qui tombe en poussière. Ne vaporisez rien sur un lainage ni sur une couette. L’université du Kentucky est nette : les vêtements et la literie **ne se traitent pas à l’insecticide**." },

    { t: "h2", x: "École des arts, danse, clubs, restaurants : les stocks qui dorment entre deux saisons" },
    { t: "p", x: "L’école municipale des arts, installée sur l’île Fanac, les cours de danse et les associations nautiques ont des textiles et des instruments. Un feutre de piano, un archet en crin, un costume de laine, une fourrure de spectacle se surveillent comme une garde-robe. Côté restauration, on pense aux banquettes, aux peaux posées sur les chaises l’hiver, aux décors anciens. Un contrôle **au début et à la fin de la saison** suffit généralement. Tarif sur devis ; voir [notre offre pour les restaurants](/professionnels/restaurants)." },

    { t: "h2", x: "L’année d’après : quatre contrôles pour une maison tranquille" },
    { t: "p", x: "**En mars**, ouvrez la trappe des combles et jetez un œil près des lucarnes. **En juin**, regardez les vitres et les toiles d’araignée. **En septembre**, contrôlez les lainages un par un avant de les suspendre. **En décembre**, déplacez les tapis quand vous réorganisez le salon pour les fêtes. Notez la date sur l’attestation, collée à l’intérieur du placard : c’est tout bête, et cela évite de se demander en mai quand on a regardé pour la dernière fois." },
    { t: "p", x: "Les récidives ont trois origines : un vide rouvert par des travaux, un sac de vêtements rendu par un proche, un animal qui perd son poil d’hiver sous l’escalier. Aucun exterminateur ne peut surveiller cela à votre place. Pour les maisons de l’autre méandre, consultez [anthrènes à Saint-Maur-des-Fossés](/anthrenes/saint-maur-des-fosses). Si vos nuits sont difficiles sans trace d’insecte, regardez plutôt [acariens à Joinville-le-Pont](/acariens/joinville-le-pont)." },
  ],
  faq: [
    { q: "Notre villa réunit deux anciens logements : comment vérifier la double cloison ?", a: "Cherchez une ouverture existante, comme une trappe, une prise électrique condamnée ou une plinthe mal jointe. Éclairez l’intérieur et regardez si de la poussière et des peaux brunes s’y trouvent. N’ouvrez pas le mur au hasard, surtout si des câbles passent. Le technicien dispose d’embouts étroits et peut traiter le vide par un petit accès, puis vous conseille de le reboucher proprement." },
    { q: "J’ai trouvé un nid de guêpes vide dans mon grenier : faut-il l’enlever ?", a: "Oui, s’il est vraiment abandonné, car il renferme des restes dont les larves peuvent se nourrir. L’hiver est la bonne saison, quand plus aucun va-et-vient n’est visible. Glissez-le dans un sac, fermez, puis aspirez dessous. Au moindre doute sur son activité, abstenez-vous et envoyez-nous une photo. Profitez de l’accès pour repérer d’autres débris, comme des mouches mortes près de la lucarne." },
    { q: "Les anthrènes abîment-ils les gilets et cordages des clubs nautiques ?", a: "Ces équipements sont en grande majorité synthétiques, donc peu attirants. Les larves viseront plutôt un pull de laine oublié au vestiaire, un feutre, une vieille couverture. Des taches de nourriture peuvent toutefois les amener à grignoter un tissu mélangé. Videz les casiers en fin de saison et aspirez le fond. Si une réserve complète est touchée, nous établissons un devis pour le local." },
    { q: "Faut-il condamner les fenêtres côté jardin au printemps ?", a: "Surtout pas, votre logement a besoin d’air. Une moustiquaire à mailles fines sur la chambre où sont rangés les lainages suffit. Ouvrez plus largement le matin et retirez les bouquets fanés. L’adulte qui entre est attiré ensuite par la lumière : laissez-le ressortir ou capturez-le avec un verre. Ce sont les textiles accessibles, et non les fenêtres, qui décident si une ponte réussit." },
    { q: "Peut-on traiter une maison habitée par un chat et des poissons ?", a: "Oui. Le chat attend dans une pièce fermée avec sa litière, loin du bruit. L’aquarium est couvert et sa pompe à air coupée le temps du passage si un produit est utilisé à proximité ; le technicien vous dira quoi faire exactement. Avec la vapeur et le froid, la question ne se pose presque pas. Pensez à laver le panier de l’animal, riche en poils." },
    { q: "Mon tapis est mité d’un seul côté, pourquoi ?", a: "Parce que cette partie se trouvait sous un meuble. L’université du Kentucky note que les bords et le dessous sont plus souvent atteints que les zones de passage. La lumière, les pas et l’aspirateur dérangent les larves. Tournez le tapis d’un demi-tour deux fois par an et décalez le meuble de quelques centimètres : l’usure se répartit et les recoins disparaissent." },
    { q: "Je mets ma maison en location meublée : que contrôler entre deux séjours ?", a: "Le dessous des tapis, les coussins en plumes, les couvertures de réserve et le haut des armoires. Privilégiez des textiles lavables en coton ou synthétique, qui n’intéressent guère ces larves et supportent les lavages fréquents. Tenez une fiche avec la date de chaque contrôle. Si un voyageur signale une bête velue, demandez-lui une photo avant de retirer l’annonce." },
    { q: "Un pressing suffit-il à éliminer les larves d’un manteau ?", a: "Oui pour le manteau : le nettoyage à sec tue œufs et larves, selon les universités du Kentucky et de Californie. Mais si vous le rependez dans la même penderie sans la nettoyer, il sera de nouveau exposé. Portez au pressing, puis videz et aspirez l’armoire le même jour. Rangez le manteau sous housse étanche, et prévenez le teinturier que la pièce est infestée." },
    { q: "Des ouvriers vont isoler nos combles : est-ce le bon moment ?", a: "C’est même le moment idéal, avant la pose. Faites aspirer l’ancien isolant, les débris et les restes de nids vides, puis fermer les passages vers les chambres. Une fois la laine minérale soufflée, plus personne ne verra ce qu’il y a dessous. Prévenez aussi l’entreprise de travaux si des oiseaux nichent dans la toiture, car certaines espèces imposent des règles." },
    { q: "Au bout de combien de temps peut-on ranger les pulls après votre passage ?", a: "Dès que la penderie est sèche, si seule la vapeur ou le froid a été employé. Après une application d’insecticide dans les fentes, suivez le délai inscrit par le technicien et tapissez l’étagère de papier propre. Ne rangez que du linge lavé, nettoyé ou contrôlé. Laissez un peu d’espace entre les piles, vous verrez plus facilement une anomalie." },
  ],
  sources: [
    { label: "Université de Californie (UC IPM), Carpet Beetles, Pest Notes 7436", url: "https://ipm.ucanr.edu/PMG/PESTNOTES/pn7436.html" },
    { label: "Université du Kentucky, Carpet Beetles (ENTFACT-601)", url: "https://entomology.mgcafe.uky.edu/ef601" },
    { label: "Wikipedia (en), Varied carpet beetle", url: "https://en.wikipedia.org/wiki/Varied_carpet_beetle" },
    { label: "Arrêté du 29 octobre 2009, oiseaux protégés (AIDA, Ineris)", url: "https://aida.ineris.fr/reglementation/arrete-291009-fixant-liste-oiseaux-proteges-lensemble-territoire-modalites" },
    { label: "Wikipédia, Joinville-le-Pont (histoire, logement, culture)", url: "https://fr.wikipedia.org/wiki/Joinville-le-Pont" },
  ],
}

export default fiche
