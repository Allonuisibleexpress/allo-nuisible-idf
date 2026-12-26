import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Un nid au grenier : peut-on entrouvrir la trappe pour vérifier ?" },
    { t: 'p', x: "**Non, si vous avez déjà vu des frelons entrer dans le toit.** Une trappe collée par la peinture s'ouvre d'un coup sec, et l'escalier escamotable descend en faisant trembler le plafond entier. Vous seriez alors debout sur une échelle, la tête au niveau du plancher, sans pouvoir reculer vite. La lampe torche braquée dans le noir n'arrange rien. Restez en bas : tout ce dont le technicien a besoin au téléphone se voit depuis le jardin et depuis le palier." },
    { t: 'ul', items: [
      "**Écoutez** sous le plafond, pièce par pièce, sans frapper. Notez l'endroit où le bruit est le plus net.",
      "**Comptez dehors**, à bonne distance, combien d'insectes entrent et sortent en une minute, et par quel point du toit.",
      "**Mesurez la trappe** depuis le palier : largeur, longueur, présence d'un escalier, meuble à déplacer dessous.",
      "**Retrouvez une photo** du grenier prise l'an dernier ou l'annonce de vente du logement : la charpente et le plancher s'y voient bien.",
    ] },
    { t: 'p', x: "La trappe est déjà ouverte et vous venez de voir le nid ? Refermez-la doucement, sans la laisser retomber. Si elle joint mal, calfeutrez son pourtour **depuis le palier** avec un ruban adhésif large, puis fermez la porte de la pièce. Cela ne concerne que le passage vers le logement. Le trou par lequel les frelons entrent dans le toit, lui, ne doit pas être bouché." },
    { t: 'img', src: '/blog/nid-frelon-asiatique-sous-toit-bois.jpg', alt: "Gros nid de frelons rond et beige, collé entre les bois d'un toit, avec un trou d'entrée visible sur le côté", legende: "Un nid de frelons asiatiques sous un **toit en bois**, à Paslières, dans le Puy-de-Dôme. Il s'appuie sur plusieurs pièces de bois à la fois.", credit: 'Marie-Lan Taÿ Pamart', licence: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Vespa_velutina_nest_Pasli%C3%A8res_n01.jpg' },

    { t: 'h2', x: "Spots, VMC, gaine électrique : par où les frelons descendent dans les chambres" },
    { t: 'p', x: "Un plafond paraît étanche. Il est en réalité percé de plusieurs trous que l'on a oubliés. **Une colonie installée au-dessus finit parfois par en trouver un**, surtout si la pièce est éclairée le soir : le frelon européen vole aussi la nuit et se dirige vers les fenêtres et les lampes, note l'université d'État de Caroline du Nord. Un frelon seul dans une chambre peut être entré par la fenêtre. Plusieurs dans la même semaine, fenêtre fermée, c'est un vrai signal." },
    { t: 'table', head: ["Passage", "Ce que vous remarquez", "En attendant le technicien"], rows: [
      ["Spot encastré", "Frelon mort dans la vasque, lueur au plafond", "Laisser éteint, ne pas démonter"],
      ["Bouche de ventilation", "Bourdonnement dans la grille", "Porte fermée, aucun aérosol dans la bouche"],
      ["Trappe mal jointe", "Insectes au sol, sur le palier", "Calfeutrer côté logement"],
      ["Passage de câble ou de tuyau", "Trou dans un placard, près du compteur", "Placard fermé, linge sorti"],
      ["Tête de cloison", "Bruit qui descend le long du mur", "Ne pas percer, ne pas fixer de cadre"],
      ["Gaine débouchant sur le toit", "Va-et-vient autour du chapeau", "Le signaler, ne rien enfoncer dedans"],
    ] },
    { t: 'p', x: "La ventilation mérite une phrase de plus. Dans beaucoup de maisons, le caisson de la VMC se trouve justement dans les combles. Ne coupez pas l'appareil pour plusieurs semaines : la salle de bains et la cuisine ont besoin de renouveler leur air. Demandez plutôt au technicien où se trouve le nid par rapport au caisson, et reportez tout entretien du moteur jusqu'à la fin du traitement. Pour un bruit que vous n'arrivez pas à classer, notre comparatif des [bruits dans un faux plafond](/blog/bruits-faux-plafond-quel-animal) aide à écarter un rongeur." },

    { t: 'h2', x: "Plafond, laine isolante, odeur : ce qu'un gros nid laisse derrière lui" },
    { t: 'p', x: "Un nid de cette taille n'est pas qu'une boule de papier. Des larves y grandissent, des proies y arrivent en morceaux, et tout ce qui tombe finit **sur l'isolant ou sur la plaque de plâtre**. L'université d'État de Caroline du Nord signale qu'un nid enfermé dans une paroi peut dégager une odeur très nette. Celle de l'Ohio rappelle que des frelons privés de leur sortie peuvent ronger une plaque de plâtre et sortir dans la maison." },
    { t: 'p', x: "Après la mort de la colonie, l'enjeu change : **ne pas laisser un garde-manger au-dessus des chambres**. L'université du Maryland conseille de retirer autant que possible les restes d'un nid construit dans un mur, car les larves mortes attirent des mouches et des rongeurs. Dehors, dans un arbre, cette précaution ne sert à rien. Au grenier, oui." },
    { t: 'table', head: ["Ce que vous trouvez", "Que faire", "Qui s'en charge"], rows: [
      ["Laine tachée ou malodorante sous le nid", "Retirer la partie abîmée, remettre la même épaisseur", "Vous, protégé, ou un artisan"],
      ["Laine seulement tassée", "La regonfler ou compléter", "Vous ou un artisan"],
      ["Auréole au plafond", "Vérifier qu'il ne s'agit pas d'une fuite", "Couvreur puis peintre"],
      ["Plaque molle ou percée", "La remplacer, jamais la peindre telle quelle", "Plaquiste"],
      ["Galettes d'alvéoles, frelons morts", "Tout ramasser après l'accord du technicien", "Technicien ou vous, avec des gants"],
      ["Petites larves poilues les mois suivants", "Les faire identifier", "Spécialiste des nuisibles"],
    ] },
    { t: 'p', x: "Attendez l'accord du technicien avant de toucher à l'isolant, qui a pu recevoir du produit. La laine minérale pique la peau et irrite la gorge quand on la remue. Portez des gants, des manches longues, des lunettes et un masque, et marchez uniquement sur les solives ou sur un plancher solide. Les larves poilues de la dernière ligne sont souvent des **anthrènes**, qui passent des insectes morts aux lainages. Notre page [traitement des anthrènes](/services/anthrenes) montre comment les reconnaître." },

    { t: 'h2', x: "Fibre, antenne, isolation, diagnostic : qui doit être prévenu avant de monter ?" },
    { t: 'p', x: "On pense à sa famille, rarement à **l'inconnu qui a rendez-vous jeudi**. Or les combles sont un lieu de travail pour bien des métiers. Chacun arrive avec sa lampe, ses bruits et ses deux mains prises. Reprenez votre agenda jusqu'à la fin de l'intervention et appelez ceux qui doivent passer." },
    { t: 'ul', items: [
      "**Isolation par soufflage** : c'est le cas à ne pas manquer. Un nid recouvert de ouate ou de laine devient introuvable, avec ses restes dessous. Le traitement et le retrait passent avant.",
      "**Antenniste, installateur de fibre ou d'alarme** : il perce, tire des câbles et tape sur la charpente.",
      "**Diagnostiqueur avant une vente** : il doit accéder aux combles pour les inspecter. Un accès condamné peut retarder la signature, prévenez le notaire ou l'agence.",
      "**Couvreur et poseur de panneaux solaires** : ils travaillent juste de l'autre côté du nid, et les coups de marteau traversent la toiture.",
      "**Chauffagiste** : ballon, chaudière ou groupe de climatisation sont parfois au grenier.",
    ] },
    { t: 'p', x: "Vous venez d'acheter la maison ou d'en prendre les clés ? Regardez la date du nid avant d'en vouloir au vendeur. Un nid gris, sec, sans insecte en plein mois de juillet date d'une saison passée. Un nid clair, propre et habité a été construit depuis le printemps. Photographiez-le de loin, en gardant le reste de la pièce sur l'image." },

    { t: 'h2', x: "Comment préparer le grenier pour le passage du technicien ?" },
    { t: 'p', x: "**En dégageant ce qui se trouve sous la trappe, et rien au-dessus.** Ne montez pas « faire un peu de place ». Le travail utile se fait sur le palier et sur une feuille de papier. Une intervention dans des combles dépend surtout de l'accès et du sol : le nid lui-même, le technicien sait quoi en faire." },
    { t: 'ol', items: [
      "**Libérez le palier** : tapis, console, lit ou panier à linge posés sous l'ouverture.",
      "**Dites la vérité sur le plancher** : planches clouées, panneaux posés, solives apparentes ou plafond sans support. C'est l'information la plus importante.",
      "**Signalez les pièges** : câbles anciens, poutre basse, trou, verre cassé, isolant qui cache le vide.",
      "**Indiquez ce qui est rangé près du nid** et ce qui craint un produit : vêtements de bébé, vaisselle, literie, instruments.",
      "**Isolez l'étage** : fenêtres fermées du côté de l'entrée des frelons, enfants et animaux en bas, porte de la pièce close.",
    ] },
    { t: 'img', src: '/blog/trappe-grenier-escalier-escamotable.jpg', alt: "Trappe de grenier entrouverte au plafond d'un couloir, escalier escamotable en bois à demi descendu et cartons visibles au-dessus", legende: "Une **trappe à escalier escamotable**, à demi descendue dans un couloir. Une photo de ce genre, prise trappe fermée, aide à préparer l'accès.", credit: 'Kborer', licence: 'Domaine public', page: 'https://commons.wikimedia.org/wiki/File:Attic_ladder_opening.jpg' },
    { t: 'p', x: "Une maison mitoyenne demande un appel de plus. Certains greniers se touchent, et la séparation s'arrête parfois avant la toiture. Demandez au voisin s'il entend ou voit quelque chose : le nid peut être chez lui et l'entrée chez vous. Pour un nid logé juste sous la couverture, l'approche est celle de [ce nid de frelons traité depuis un échafaudage](/blog/nid-frelons-sous-toiture-echafaudage)." },

    { t: 'h2', x: "Cartons, vêtements, jouets rangés sous le nid : que peut-on garder ?" },
    { t: 'p', x: "**Presque tout, à condition d'attendre et de trier.** Ne descendez rien tant que le technicien n'a pas donné son accord. Des frelons encore vivants se réfugient volontiers dans les plis d'une couverture ou sous le rabat d'un carton, et vous les apporteriez au salon. Une fois le feu vert donné, travaillez de jour, carton par carton, avec des gants." },
    { t: 'ul', items: [
      "**Vêtements et linge** : lavage au programme supporté par le tissu, après avoir secoué chaque pièce dehors.",
      "**Lainages, plumes, tapis, fourrures** : inspectez les coutures. Ce sont eux que visent les anthrènes attirés par les insectes morts.",
      "**Jouets et vaisselle** : eau savonneuse et rinçage. Demandez au technicien si le produit a pu les atteindre.",
      "**Livres et papiers** : brosse douce, à l'air libre. Ne les mouillez pas.",
      "**Carton imprégné ou taché** : jetez l'emballage, gardez le contenu s'il est propre.",
    ] },
    { t: 'p', x: "Profitez-en pour changer de rangement. Des caisses en plastique fermées, poussées loin de la pente du toit, laissent la charpente visible d'un coup d'œil. C'est souvent ce qui manque dans un grenier où un nid a pu grossir : une allée libre jusqu'au fond et une ampoule qui marche. Avec cela, une visite de deux minutes au printemps suffit pour repérer un début de nid au bon moment." },
    { t: 'callout', tone: 'info', title: "Les quatre informations à donner au téléphone", x: "La taille de la trappe, la nature du plancher, la distance entre le nid et l'ouverture si vous la connaissez, et la pièce située juste dessous. Allo Nuisible IDF répond **7 jours sur 7** au 07 68 07 72 19, devis gratuit. Voir aussi [notre méthode contre les guêpes et les frelons](/services/guepes-frelons) et nos pages [Val-de-Marne](/destruction-nid-frelon/val-de-marne), [Saint-Maur-des-Fossés](/destruction-nid-frelon/saint-maur-des-fosses) et [Fontenay-sous-Bois](/destruction-nid-frelon/fontenay-sous-bois)." },
  ],
  faq: [
    { q: "Combien de frelons vivent dans un gros nid de grenier ?", a: "Pour le frelon européen, les universités américaines donnent en général 200 à 500 ouvrières à la fin de l'été, et parfois jusqu'à 1 000. Le volume du nid ne permet pas de compter de façon fiable : une partie des alvéoles est déjà vide quand la boule atteint sa taille maximale." },
    { q: "Pourquoi les nids de grenier deviennent-ils si volumineux ?", a: "La charpente offre beaucoup de points d'accroche et l'abri protège le papier de la pluie et du vent. Rien ne casse, donc tout s'ajoute. Dans une charpente ou un arbre creux, un nid de frelons européens peut dépasser 25 litres, et exceptionnellement approcher un mètre." },
    { q: "Peut-on continuer à dormir sous le nid ?", a: "Si aucun frelon n'entre et que le plafond est sec et ferme, la chambre reste utilisable quelques nuits, fenêtre fermée et lumière éteinte tôt. Changez de pièce dès qu'un insecte apparaît, qu'une tache se forme, ou si la personne qui y dort est allergique ou très jeune." },
    { q: "Un fumigène du commerce posé sous la trappe peut-il régler le problème ?", a: "Non. La fumée se disperse dans un grand volume plein de fuites, la colonie s'agite, et le produit se dépose sur vos affaires. S'y ajoute un risque d'incendie au milieu des cartons et de l'isolant. Le traitement se fait à l'intérieur du nid, par un professionnel." },
    { q: "Le nid est dans des combles perdus, sans trappe : comment faites-vous ?", a: "Le technicien cherche d'abord à traiter par l'extérieur, depuis l'entrée utilisée par les frelons. Si ce n'est pas possible, il vous explique les autres accès avant de commencer. N'ouvrez pas vous-même le plafond pour gagner du temps." },
    { q: "Les frelons abîment-ils la charpente ?", a: "Ils grattent la surface du bois pour fabriquer leur papier, sans creuser de galeries dans les poutres. De la sciure fine, des trous réguliers ou un bois qui s'enfonce sous le doigt ont une autre cause : demandez l'avis d'un spécialiste du bois." },
    { q: "Faut-il prévenir l'acheteur si l'on vend la maison ?", a: "Dites-le simplement, avec l'attestation d'intervention. Un problème réglé et expliqué rassure, alors qu'un nid découvert après la vente crée de la méfiance. Demandez au notaire s'il souhaite une mention écrite." },
    { q: "Y a-t-il un danger pour le chat qui dort au grenier ?", a: "Oui, un chat curieux peut se faire piquer plusieurs fois et ne pas ressortir seul. Fermez la chatière et gardez-le en bas jusqu'à la fin du traitement. S'il a été piqué ou s'il a mangé des frelons morts, appelez un vétérinaire." },
  ],
  sources: [
    { label: "Université d'État de Caroline du Nord, le frelon européen (en anglais)", url: 'https://content.ces.ncsu.edu/european-hornets' },
    { label: "Université d'État de l'Ohio, le frelon européen et ses sosies (en anglais)", url: 'https://ohioline.osu.edu/factsheet/ent-0102' },
    { label: "Université du Maryland, guêpes sociales et restes de nids (en anglais)", url: 'https://extension.umd.edu/resource/european-hornets' },
    { label: "Université du Kentucky, le frelon européen (en anglais)", url: 'https://entomology.mgcafe.uky.edu/ef600' },
    { label: "Wikipédia, Vespa crabro (taille et volume du nid)", url: 'https://fr.wikipedia.org/wiki/Frelon_europ%C3%A9en' },
  ],
}

export default complement
