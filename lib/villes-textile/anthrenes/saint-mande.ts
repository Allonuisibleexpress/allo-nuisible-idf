import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Un anthrène adulte sur une vitre de Saint-Mandé ne prouve rien ; une larve velue ou une peau vide sous un tapis, si : c’est elle qui dévore laine, soie et plumes.",
    "Nous remontons jusqu’à l’objet qui nourrit les larves, puis nous traitons par aspiration, vapeur sèche ou froid sec, avec un insecticide limité aux fentes si nécessaire.",
    "Prix à partir de 120 € TTC (dès 120 €), devis gratuit sur photo, garantie 1 an.",
    "Ces larves ne mordent pas, mais leurs poils peuvent irriter la peau.",
    "Le cas typique de la ville : un appartement ancien où un tapis, un piano ou une fourrure reste des années sans être déplacé.",
  ],
  blocs: [
    { t: "h2", x: "L’enquête de l’anthrène : partir de la fenêtre et remonter jusqu’au tapis" },
    { t: "p", x: "Vous trouvez un petit coléoptère rond et tacheté sur l’appui de la fenêtre. Il ne mange pas vos rideaux : il cherche la sortie pour aller se nourrir de pollen. La vraie question est de savoir **d’où il vient**. S’il est entré du dehors, l’histoire s’arrête là. S’il est né chez vous, des larves ont grandi dans la maison pendant des mois. L’université de Californie conseille d’ailleurs de ne pas s’alarmer pour quelques adultes et de chercher les larves." },
    { t: "p", x: "Dans un appartement saint-mandéen, l’enquête suit un trajet assez logique, de la lumière vers l’ombre. Prenez une lampe de poche, une carte rigide et une demi-heure. Soulevez, glissez la carte dans les fentes, regardez ce qui en sort : de la poussière grise ne compte pas, une enveloppe brune et poilue compte." },
    { t: "ol", items: [
      "**L’appui et le bas des doubles rideaux**, où finissent les adultes.",
      "**Le radiateur le plus proche**, derrière lequel s’amassent cheveux et peluches de laine.",
      "**Le tapis**, surtout la partie cachée sous un buffet ou un canapé.",
      "**Les fentes du parquet** et l’espace sous la plinthe.",
      "**Le placard du couloir**, étagère du haut, celle que l’on ouvre une fois par an.",
    ] },

    { t: "h2", x: "Tapis d’Orient, piano, fourrure : les objets que les larves préfèrent en appartement ancien" },
    { t: "p", x: "Les larves digèrent la kératine, une protéine que l’on trouve dans la laine, les poils, la plume et le cuir. Le coton et le synthétique ne les intéressent presque pas, sauf s’ils sont mélangés à de la laine ou tachés de sueur et de nourriture. Un intérieur ancien offre beaucoup de cachettes de ce type, dont certaines auxquelles personne ne pense." },
    { t: "table", head: ["Objet", "Où regarder", "Dégât visible"], rows: [
      ["Tapis noué", "Envers, franges, zone sous les meubles", "Velours rasé par plaques, trame à nu"],
      ["Piano", "Feutres des marteaux et sous le clavier", "Son changé, touches molles"],
      ["Manteau de fourrure", "Col, ourlet, doublure", "Poils qui tombent en touffes"],
      ["Livres reliés cuir", "Coiffe et plats des rangées du fond", "Surface grignotée, poussière au pied"],
      ["Trophée ou oiseau naturalisé", "Base du plumage, socle", "Plumes tombées, mues brunes"],
      ["Coussin en duvet", "Coutures", "Plumes qui s’échappent"],
    ] },
    { t: "p", x: "Le piano mérite un mot. Si ses feutres sont attaqués, ne pulvérisez surtout rien à l’intérieur. Appelez un accordeur ou un facteur de pianos, qui remplacera les pièces, puis nous traitons le sol, le tapis et les plinthes autour. L’université de Californie signale ce type de dégât et la possibilité de poser des **feutres synthétiques**." },

    { t: "h2", x: "Pourquoi une infestation passe inaperçue pendant plus d’un an" },
    { t: "p", x: "Le temps joue pour l’insecte. Chez l’anthrène bigarré, la larve vit de **220 à 630 jours** avant de se transformer, selon l’université de Californie. Elle bouge peu, fuit la lumière et mange lentement. Si le tapis du salon n’a pas été soulevé depuis votre emménagement, vous découvrirez le problème quand la trame apparaîtra. À ce moment-là, plusieurs générations ont pu se succéder." },
    { t: "p", x: "Autre raison, le logement lui-même. Un vieux parquet laisse descendre les poils d’animaux et les fibres de laine entre les lames, où l’aspirateur ne va pas. Une cheminée condamnée peut contenir un ancien nid ou des insectes morts. Une larve n’a pas besoin d’un vêtement de prix : **un petit amas de débris** lui suffit." },

    { t: "h3", x: "Quand la source est au-dessus ou en dessous de chez vous" },
    { t: "p", x: "Dans un immeuble, l’appartement n’est pas une île. Une ancienne chambre de service transformée en débarras, un grenier commun, une cave où dort un tapis roulé peuvent entretenir un foyer que personne ne surveille. Si les mues se trouvent toutes près d’une trappe, d’une gaine ou d’un faux plafond, **regardez de l’autre côté**. Prévenez alors le conseil syndical, photo à l’appui, et proposez une visite commune du local." },
    { t: "p", x: "Ne concluez pas trop vite pour autant. Une larve se promène, surtout au moment de se transformer, et peut finir loin de sa nourriture. Ce qui compte est la **densité** : dix peaux au même endroit pèsent plus qu’une larve seule au milieu du couloir. Marquez vos trouvailles sur un plan dessiné à la main, pièce par pièce. Ce croquis fait gagner un temps précieux au technicien et permet un devis plus serré." },

    { t: "h2", x: "Comment nous intervenons quand rien ne doit être abîmé" },
    { t: "p", x: "La précaution passe avant la vitesse. Le technicien commence par photographier l’état des objets et par en discuter avec vous : valeur, fragilité, date du dernier nettoyage. Il isole les pièces atteintes dans des sacs, pour ne pas semer de larves dans le couloir. Ensuite viennent l’aspiration des deux faces du tapis, puis celle du sol découvert, lame par lame." },
    { t: "h3", x: "Le froid pour les matières délicates" },
    { t: "p", x: "La **cryogénie** projette de la neige carbonique. Elle ne mouille pas, ne laisse pas de dépôt et convient aux laines teintes, aux passementeries, aux assises anciennes. Un essai sur une partie cachée précède toujours le travail. Pour une œuvre classée ou un tapis de collection, nous vous orientons d’abord vers un restaurateur : son avis vaut mieux qu’un traitement précipité." },
    { t: "h3", x: "La vapeur pour les sols et les sièges" },
    { t: "p", x: "La vapeur sèche traverse un tapis courant, une moquette, l’assise d’un canapé. La chaleur agit sur les larves comme sur les œufs, à condition d’avancer lentement. Nous insistons sous les plinthes et au pied des placards. Un parquet ciré ou mal vitrifié craint la vapeur : dans ce cas, aspiration fine et froid prennent la relève." },
    { t: "h3", x: "L’insecticide, seulement là où l’on ne peut pas aller" },
    { t: "p", x: "Fentes profondes, dessous d’un meuble fixe, vide derrière une boiserie : un technicien certifié peut y appliquer un produit professionnel, en petite quantité. On ne pulvérise **jamais un vêtement ni un drap**. Notre société de désinsectisation vous propose aussi un parcours complet sans biocide, présenté sur la page [traitements sans produit chimique](/services/traitements-sans-produit-chimique)." },

    { t: "h2", x: "Un manteau troué ce matin : les bons gestes avant notre arrivée" },
    { t: "p", x: "Isolez, ne secouez pas. Glissez le vêtement dans un sac fermé, puis faites de même avec ses voisins de cintre. Aspirez le fond de la penderie et jetez aussitôt le sac de l’aspirateur dehors, car il peut contenir des œufs. Un lainage robuste peut passer une semaine au congélateur, **à -18 °C au moins**, bien emballé ; laissez-le revenir à température ambiante avant de l’ouvrir. Tout ce qui se lave à chaud part en machine." },
    { t: "p", x: "Est-ce une **urgence** ? Pour un tapis de famille ou une garde-robe entière, oui, chaque semaine compte un peu. Pour deux trous dans un vieux pull, non. Envoyez une photo de la larve à côté d’une pièce de monnaie : nous répondons en cinq minutes, tous les jours, et le tarif ne bouge pas le week-end. Le guide [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement) vous aidera à identifier l’insecte." },

    { t: "h3", x: "Ce qui fait monter ou baisser le devis" },
    { t: "p", x: "Le prix de départ correspond à un foyer bien délimité. Il évolue avec le nombre de pièces, la surface de tapis, le temps passé sur des objets fragiles et la présence d’un sol difficile à ouvrir. Il **baisse** quand vous avez déjà lavé, trié et ensaché le linge courant. Demandez que chaque poste apparaisse sur une ligne distincte : vous pourrez décider en connaissance de cause de faire restaurer, traiter ou abandonner une pièce." },

    { t: "h2", x: "Boutiques, cabinets, lieux de culte, hôtels : les tissus à surveiller en ville" },
    { t: "p", x: "Un magasin de vêtements, un atelier de tapissier, un antiquaire ou un cabinet aux fauteuils de laine ont un point commun : un stock ou un décor qui ne bouge pas assez. Pour ces adresses, nous plaçons des **pièges collants de surveillance**, relevés à intervalles réguliers, et nous traitons hors ouverture. Un rapport et une attestation accompagnent chaque passage. Le tarif se calcule sur devis ; voyez nos [solutions pour les professionnels](/professionnels)." },

    { t: "h2", x: "Mois par mois après le traitement : à quoi s’attendre à Saint-Mandé" },
    { t: "p", x: "**Les premières semaines**, vous pouvez encore croiser une larve isolée, sortie d’un recoin. Notez l’endroit et prévenez-nous si cela se répète. **Au troisième mois**, soulevez le tapis et passez la lampe : aucune mue fraîche ne doit apparaître. **D’avril à juillet**, surveillez les vitres, c’est la saison des adultes. **En octobre**, avant de ressortir les lainages, contrôlez cols et poignets." },
    { t: "p", x: "Le problème revient quand un objet est réintroduit sans contrôle ou quand un débarras redevient un débarras. Tournez les tapis deux fois par an, changez un meuble de place, fermez les boîtes. Un exterminateur ne fait que remettre le compteur à zéro ; c’est le mouvement qui protège vos textiles. Vos proches de la commune voisine peuvent lire [anthrènes à Vincennes](/anthrenes/vincennes), et pour une gêne au réveil, voyez plutôt [acariens à Saint-Mandé](/acariens/saint-mande)." },
  ],
  faq: [
    { q: "J’ai trois insectes ronds sur la fenêtre du salon : dois-je faire traiter tout l’appartement ?", a: "Non, commencez par chercher des larves. Au printemps, quelques adultes peuvent entrer depuis les jardins ou le bois, attirés ensuite par la vitre. Inspectez le tapis, le dessous des meubles et le placard à lainages. Si vous ne trouvez ni larve ni peau vide, contentez-vous de surveiller et de poser une moustiquaire. Si vous en trouvez, envoyez-nous une photo pour un devis." },
    { q: "Mon parquet est ancien et ses lames sont disjointes : comment enlever ce qu’il y a dedans ?", a: "Avec un embout plat, en suivant chaque joint, puis en répétant l’opération une semaine plus tard. Les débris de laine et les poils accumulés sont la première nourriture à supprimer. Dans les fentes les plus profondes, le technicien peut compléter par un traitement localisé. Faire rejointoyer le sol lors d’une rénovation supprime durablement ces cachettes, ce que l’aspirateur ne fera jamais complètement." },
    { q: "Un tapis hérité vaut-il la peine d’être traité ?", a: "Souvent, oui, tant que la trame tient. Les larves rasent le velours mais laissent la structure, qu’un restaurateur peut parfois reprendre. Faites estimer le tapis avant d’engager des frais importants. De notre côté, nous supprimons l’infestation ; la réparation est un autre métier. Si le tapis s’effrite dès qu’on le plie, un traitement ne lui rendra pas sa solidité." },
    { q: "Les boules de naphtaline protègent-elles un placard ?", a: "Mal, dans un placard ordinaire. L’université du Kentucky explique que les vapeurs n’agissent qu’à forte concentration, dans un contenant bien fermé, et que ces produits peuvent être dangereux s’ils sont mal utilisés, surtout avec des enfants ou des animaux. Le cèdre a lui aussi une efficacité décevante. Un vêtement propre dans une boîte hermétique est mieux protégé, sans odeur ni vapeur." },
    { q: "Ma cheminée ne sert plus : peut-elle être le foyer ?", a: "C’est possible. Un conduit peut garder un vieux nid, des insectes morts ou un oiseau, et les larves s’en nourrissent avant de descendre. Regardez s’il y a des peaux brunes au pied du foyer ou derrière le rideau métallique. Faites contrôler le conduit par un ramoneur, puis demandez une fermeture propre et ventilée. Nous traitons ensuite la pièce et les textiles proches." },
    { q: "Je suis locataire et le problème vient d’un tapis laissé par le propriétaire : qui paie ?", a: "Signalez-le immédiatement par écrit, avec des photos et l’état des lieux d’entrée. Un objet infesté fourni avec le logement plaide pour une prise en charge par le bailleur. Si ce sont vos propres textiles, la dépense vous revient en général. Notre rapport indique les zones et les objets concernés, ce qui aide à discuter sur des faits. Évitez de jeter le tapis avant son accord." },
    { q: "Puis-je continuer à vivre dans l’appartement pendant l’intervention ?", a: "Oui, avec les méthodes sans produit : vous changez simplement de pièce. Il faut prévoir un peu de place, puisque nous sortons les tapis et déplaçons les petits meubles. Si un insecticide est appliqué dans des fentes, la pièce concernée reste fermée le temps indiqué par le technicien. Couvrez un aquarium et éloignez les oiseaux, très sensibles aux aérosols et aux vapeurs." },
    { q: "Comment protéger une étole ou un costume que je ne porte plus ?", a: "Faites-le nettoyer, car les taches et la transpiration attirent les insectes, puis placez-le dans une boîte ou une housse vraiment étanche. Ajoutez une date sur l’étiquette et rouvrez-le une fois par an, en brossant les plis au grand jour. Une penderie bondée est à éviter : les vêtements serrés créent l’obscurité et l’immobilité que recherchent les larves." },
    { q: "Des plaques rouges sur mes bras peuvent-elles venir des larves ?", a: "Le contact avec les peaux abandonnées par les larves peut provoquer une dermatite, d’après Wikipédia. Il ne s’agit pas d’une piqûre. Lavez les draps et les vêtements, aspirez la literie et consultez un médecin si la réaction persiste. Si les marques apparaissent chaque matin en ligne ou en groupe, il faut aussi écarter les punaises de lit avant de conclure." },
    { q: "Avez-vous besoin de vider entièrement mon dressing ?", a: "Pas forcément. Sortez ce qui est en laine, en soie, en cachemire, en plumes ou en cuir et laissez le coton. Le technicien veut surtout atteindre le fond, les angles et le dessous de la dernière étagère. Préparez quelques grands sacs propres pour séparer ce qui est vérifié de ce qui ne l’est pas. Cette organisation raccourcit nettement le passage." },
  ],
  sources: [
    { label: "Université de Californie (UC IPM), Carpet Beetles, Pest Notes 7436", url: "https://ipm.ucanr.edu/PMG/PESTNOTES/pn7436.html" },
    { label: "Université du Kentucky, Carpet Beetles (ENTFACT-601)", url: "https://entomology.mgcafe.uky.edu/ef601" },
    { label: "Wikipédia, Anthrène des tapis", url: "https://fr.wikipedia.org/wiki/Anthr%C3%A8ne_des_tapis" },
  ],
}

export default fiche
