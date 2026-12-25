import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Tapissier, coffre, boxspring, électrique : où regarder selon votre sommier ?" },
    { t: 'p', x: "**Cherchez là où deux matières se touchent sans bouger : toile contre bois, latte contre support, tube contre vis.** À L'Haÿ-les-Roses, il s'agissait d'un sommier à lattes, où presque tout se voit en se penchant. Les autres modèles cachent davantage. Un même insecte, plat comme une carte, y trouve des abris très différents, et la bonne inspection dépend donc du meuble que vous avez sous le matelas." },
    { t: 'table', head: ["Type de sommier", "Première zone à éclairer", "La cachette que l'on oublie"], rows: [
      ["À lattes apparentes", "Extrémités des lattes", "Embouts en caoutchouc, poutre centrale"],
      ["Tapissier", "Couture du haut, tout le tour", "Dessous, sous la toile agrafée"],
      ["Coffre relevable", "Rebord où pose le plateau", "Fond du coffre, charnières, vérins"],
      ["Boxspring", "Jonction entre les deux caissons", "Intérieur du caisson à ressorts"],
      ["Électrique, à lattes", "Articulations tête et pieds", "Gaines de câbles, traverse du moteur"],
      ["Lit gigogne ou superposé", "Lattes du lit du haut", "Rails, roulettes, échelle"],
      ["Cadre en métal", "Vis et soudures", "Tubes ouverts aux extrémités"],
    ] },
    { t: 'p', x: "Le **sommier tapissier** est un cadre de bois habillé de tissu. Retournez-le contre un mur, sur son chant, et regardez la fine toile du dessous : l'université du Kentucky signale le bord inférieur, là où le caisson repose sur le cadre, comme un abri fréquent. Des points noirs près d'une agrafe suffisent à justifier son ouverture. L'université Cornell conseille de retirer cette toile lentement et de la glisser aussitôt dans un sac." },
    { t: 'p', x: "Le **boxspring** ajoute une difficulté. C'est une caisse tapissée garnie de ressorts, posée sous le matelas, parfois en deux moitiés pour un grand lit. La jonction entre ces moitiés forme une fente sombre, tiède, à quelques centimètres du dormeur. Séparez-les avant d'éclairer. Si le tissu est percé, considérez que l'intérieur est concerné, même sans insecte visible à l'extérieur." },
    { t: 'img', src: '/piqures/dejections-punaises-latte-sommier.jpg', alt: "Points noirs de déjections de punaises de lit entre deux pièces de bois d'un sommier", legende: "Des **points noirs** concentrés dans le joint entre deux pièces de bois : la trace à chercher sur n'importe quel cadre, tapissé ou non.", credit: 'NY State IPM Program at Cornell University', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Bed_Bug_Evidence.jpg' },

    { t: 'h2', x: "Lit coffre et lit électrique : les deux sommiers qui demandent le plus de soin" },
    { t: 'p', x: "**Le premier parce qu'il est plein, le second parce qu'il est branché.** Un lit coffre abrite souvent couettes, valises et vêtements d'hiver, c'est-à-dire du tissu immobile pendant des mois, juste sous le dormeur. Videz-le dans la chambre même, directement dans des sacs fermés, et triez ensuite. Sortir les affaires à découvert vers le couloir transporterait des insectes dans une pièce encore saine." },
    { t: 'p', x: "Une fois le coffre vide, le plateau se bloque en position haute. Regardez le rebord, les quatre angles du fond, puis les charnières. Les vérins à gaz ne se démontent pas à la maison : ils sont sous pression. Le technicien traite autour, sans les ouvrir. Pour le contenu, la marche à suivre selon la matière est dans [traiter ses vêtements et textiles](/blog/traiter-vetements-punaises-de-lit)." },
    { t: 'p', x: "Le **sommier électrique**, lui, se débranche avant toute inspection, prise retirée du mur. Relevez d'abord la tête et les pieds pour ouvrir les articulations, puis coupez le courant dans cette position. La neige carbonique est déposée sur les lattes, le cadre et les tissus. Elle n'est pas projetée sur le moteur, le boîtier ou la télécommande, qui s'inspectent à la lampe et se nettoient à sec. Le soir, on ne rebranche que lorsque tout est sec et revenu à température ambiante." },
    { t: 'callout', tone: 'info', title: "Lit médicalisé ou personne âgée", x: "Un lit loué ne se démonte pas sans l'accord du loueur : prévenez-le avant notre visite. Le froid ou la vapeur passent en premier, sans insecticide sur la literie. Voyez aussi notre intervention [chez une personne âgée à Ivry-sur-Seine](/blog/punaises-de-lit-ivry-sur-seine-personne-agee)." },

    { t: 'h2', x: "Faut-il jeter un sommier infesté ou peut-on le garder ?" },
    { t: 'p', x: "**On le garde presque toujours s'il est solide et si toutes ses faces sont accessibles.** L'âge du sommier compte moins que son état. Un vieux cadre de hêtre bien serré se traite mieux qu'un caisson récent dont l'aggloméré s'effrite. Posez-vous une question simple : le technicien peut-il atteindre chaque creux avec sa buse ? Si la réponse est oui, le remplacement ne vous apporterait rien." },
    { t: 'table', head: ["État du sommier", "Décision", "Ce que cela implique"], rows: [
      ["Lattes et cadre en bon état", "Garder", "Traitement face par face"],
      ["Une ou deux lattes fendues", "Garder, changer ces lattes", "Anciennes lattes emballées avant de sortir"],
      ["Toile du dessous déchirée", "Garder le plus souvent", "Toile retirée, intérieur traité"],
      ["Tissu percé, garnitures sorties", "À discuter après inspection", "Intérieur difficile à atteindre"],
      ["Aggloméré gonflé ou cassé", "Jeter", "Trop de galeries dans le panneau"],
      ["Moteur défectueux et cadre infesté", "Demander l'avis du vendeur", "Réparation avant ou après, jamais pendant"],
    ] },
    { t: 'p', x: "Si le sommier part, il part **après** l'emballage, dans la chambre, et avec une inscription visible pour que personne ne le récupère. La Ville de Paris demande de le rendre inutilisable et de prévenir le service des encombrants. L'Agence de la transition écologique rappelle qu'un don n'est possible que sans tache ni punaise. La même réflexion, côté matelas, est menée dans [faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas)" },
    { t: 'p', x: "N'achetez pas le remplaçant trop tôt. L'université Cornell recommande d'attendre la fin de l'infestation, car un sommier neuf placé dans une chambre encore touchée sera occupé à son tour. Le neuf peut même voyager dans le camion qui reprend l'ancien. Pour un modèle de seconde main, passez par notre [inspection d'un meuble d'occasion](/blog/meuble-occasion-punaises-de-lit-inspection) avant qu'il ne franchisse la porte." },

    { t: 'h2', x: "Comment remonter le lit et le protéger sans enfermer de punaises ?" },
    { t: 'p', x: "**En contrôlant chaque pièce au moment où elle reprend sa place, et non une fois le lit terminé.** Le remontage est la dernière occasion de voir les assemblages ouverts. Attendez que le bois soit sec, prenez une lampe et une vieille carte plastifiée, puis avancez dans l'ordre suivant." },
    { t: 'ol', items: [
      "**Le sol d'abord** : aspirez l'emplacement du lit et, si aucune zone n'y a reçu d'insecticide, le pied de la plinthe derrière la tête.",
      "**Les vis et les chevilles** : essuyez-les une à une, éclairez le trou avant de revisser. Une cheville fendue se remplace.",
      "**Les embouts de lattes** : remettez-les propres, en vérifiant l'intérieur de chacun.",
      "**Les pieds** : posez un piège sous chacun, sur un sol bien plat, pour que le sommier ne touche plus rien d'autre.",
      "**La tête de lit** : gardez-la décrochée jusqu'au second passage si elle est murale.",
      "**L'écart au mur** : au moins 15 cm d'après l'EPA, draps et câbles relevés.",
    ] },
    { t: 'img', src: '/chantiers/punaises-creteil-lattes-2.jpg', alt: "Embouts noirs de lattes et vis de fixation d'un sommier en bois avec des points noirs autour", legende: "Sur un autre chantier, à Créteil : **deux embouts de lattes, une vis** et des points noirs autour. C'est ce raccord qu'il faut revoir avant de remonter.", credit: 'Allo Nuisible IDF', licence: 'photo de chantier' },
    { t: 'p', x: "Et la housse ? Elle a surtout du sens sur un sommier fermé, tapissier ou boxspring, qu'elle transforme en bloc lisse et facile à surveiller. Sur des lattes nues, elle ne sert à rien : l'argent est mieux placé dans une housse de matelas. Sur un sommier électrique, une housse intégrale gênerait les articulations. Les critères d'achat et la durée de pose sont dans [housse anti-punaises de lit](/blog/housse-anti-punaises-de-lit)." },
    { t: 'p', x: "La tête de lit reste le maillon faible, car elle touche à la fois le mur et le sommier. Notre récit d'une [tête de lit traitée par cryogénie à Paris 16e](/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16) en donne un bon exemple. Tant qu'elle n'a pas été contrôlée, ne la revissez pas : quelques nuits sans dossier valent mieux qu'un second démontage." },

    { t: 'h2', x: "Quels contrôles faire sur le sommier pendant les 6 semaines suivantes ?" },
    { t: 'p', x: "**Une inspection de cinq minutes par semaine, toujours aux mêmes endroits, vaut mieux qu'un démontage complet au premier doute.** Le froid n'a pas d'effet durable : il tue ce qu'il touche, puis disparaît. Vos yeux et les pièges prennent donc le relais entre les deux visites. Nettoyez les anciennes taches juste après le traitement, sinon vous ne saurez pas distinguer une trace neuve d'une trace d'hier." },
    { t: 'ul', items: [
      "**Semaine 1** : photo de chaque angle du sommier propre, qui servira de comparaison.",
      "**Semaine 2** : bouts de lattes et couture haute à la lampe, relevé des pièges, puis second passage du technicien 10 à 15 jours après le premier.",
      "**Semaine 3** : fond du coffre ou dessous de la toile, un seul point difficile à la fois.",
      "**Semaine 4** : draps clairs examinés à l'envers, côté sommier.",
      "**Semaines 5 et 6** : dernier tour complet, vis comprises, et comparaison avec les photos du départ.",
    ] },
    { t: 'p', x: "Que faire d'une découverte ? Une peau vide ou un point noir isolé peut dater d'avant. Un insecte qui marche, non. Photographiez-le, gardez-le dans un petit flacon et appelez-nous. Le traitement est garanti un an, avec deux passages inclus à partir de 290 € TTC. Pour savoir si vous regardez un œuf, une mue ou une larve, comparez avec [le cycle de vie de la punaise de lit](/blog/cycle-de-vie-punaise-de-lit)." },
    { t: 'p', x: "Allo Nuisible IDF, entreprise de désinsectisation du Val-de-Marne, traite les sommiers par le froid dans toute l'Île-de-France. Si le lit est impraticable ce soir, appelez le 07 68 07 72 19 : nous répondons en cinq minutes, y compris la nuit et le week-end, sans majoration. Précisez le type de sommier et sa largeur, l'exterminateur viendra avec le bon matériel. La méthode elle-même est décrite sur la page [cryogénie contre les punaises de lit](/services/cryogenie-punaises-de-lit)." },
  ],
  faq: [
    { q: "Un sommier neuf peut-il déjà contenir des punaises de lit ?", a: "C'est rare, mais possible pendant le transport, quand le même camion livre du neuf et reprend de l'ancien. Vérifiez que l'emballage est intact à la livraison et ouvrez-le dans une pièce claire. Refusez un sommier dont le film est déchiré ou taché." },
    { q: "Peut-on dormir sur le matelas posé au sol en attendant ?", a: "Mieux vaut l'éviter. Au sol, le matelas touche les plinthes et le tapis, et les insectes n'ont plus besoin de grimper. Un lit même incomplet, écarté du mur et posé sur des pièges, vous protège davantage. Demandez au technicien quelle partie remonter dès le premier soir." },
    { q: "Faut-il traiter le sommier si les punaises sont seulement dans le matelas ?", a: "Oui. Les deux se touchent toute la nuit et les insectes passent de l'un à l'autre. L'université de Californie situe environ 85 % des punaises dans le lit ou juste à côté. Traiter une seule partie laisserait le reste du groupe en place." },
    { q: "Peut-on peindre ou vernir les lattes après le traitement ?", a: "Oui, après le second passage et quand la surveillance est restée vide. La peinture ferme les petites fentes et rend les taches plus visibles sur un ton clair. Peindre avant enfermerait des insectes ou des œufs, sans garantie de les tuer." },
    { q: "Le sommier du convertible doit-il être contrôlé aussi ?", a: "Oui, dès que quelqu'un y a dormi ou s'y assoit chaque soir. Dépliez-le entièrement, éclairez les barres, les ressorts et les plis du tissu près des charnières. Un canapé-lit cumule les cachettes d'un sommier et celles d'un fauteuil." },
    { q: "Qui paie le remplacement du sommier en location meublée ?", a: "Le traitement est à la charge du bailleur, selon le site de l'État sur les punaises de lit. Pour le mobilier fourni, reportez-vous à l'inventaire et écrivez-lui avant de jeter quoi que ce soit. Un sommier jeté sans accord peut vous être réclamé." },
    { q: "Les lattes en métal attirent-elles moins les punaises ?", a: "Les punaises préfèrent le bois et le tissu, d'après l'université du Kentucky. Un cadre métallique offre donc moins d'abris, sans en être dépourvu. Regardez l'intérieur des tubes, les vis et les patins en plastique, puis le matelas posé dessus." },
  ],
  sources: [
    { label: "Université du Kentucky : punaises de lit, inspection du lit et du sommier (en anglais)", url: 'https://entomology.ca.uky.edu/ef636' },
    { label: "Université Cornell : questions fréquentes sur les punaises de lit (en anglais)", url: 'https://cals.cornell.edu/new-york-state-integrated-pest-management/outreach-education/whats-bugging-you/bed-bugs/bed-bug-faqs' },
    { label: "EPA : préparer un traitement contre les punaises de lit (en anglais)", url: 'https://www.epa.gov/bedbugs/preparing-treatment-against-bed-bugs' },
    { label: "Université de Californie : punaises de lit (en anglais)", url: 'https://ipm.ucanr.edu/home-and-landscape/bed-bugs/' },
    { label: "Ville de Paris : tout savoir sur les punaises de lit", url: 'https://www.paris.fr/pages/tout-savoir-sur-les-punaises-de-lit-et-que-faire-en-cas-d-infestation-24844' },
    { label: "ADEME : que faire d'un matelas usagé", url: 'https://quefairedemesdechets.ademe.fr/dechet/matelas/' },
    { label: "Punaises de lit : site d'information de l'État", url: 'https://stop-punaises.gouv.fr/' },
    { label: "Wikipédia : sommier à ressorts de type boxspring (en anglais)", url: 'https://en.wikipedia.org/wiki/Box-spring' },
    { label: "Wikipédia : lit réglable électrique (en anglais)", url: 'https://en.wikipedia.org/wiki/Adjustable_bed' },
  ],
}

export default complement
