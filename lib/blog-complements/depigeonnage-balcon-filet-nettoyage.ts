import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Quelle maille de filet arrête un pigeon, et laquelle le laisse passer ?" },
    { t: 'p', x: "**Une maille de 5 cm environ suffit pour un pigeon.** C'est le repère donné par le guide du ministère de l'Agriculture du Montana, l'un des rares documents publics à chiffrer la question. Au-delà, l'oiseau passe la tête, puis pousse. En dessous, le filet reste efficace, mais il devient plus visible et prend davantage le vent. La bonne maille est donc la plus large qui arrête l'oiseau que vous avez vraiment sur votre balcon." },
    { t: 'table', head: ["Ce que vous voulez arrêter", "Maille à demander", "Le point à surveiller"], rows: [
      ["Pigeon des villes, pigeon ramier", "5 cm au plus", "Aucun jour plus grand sur les bords"],
      ["Moineaux, étourneaux", "Plus fine, à définir selon l'oiseau", "Le moineau est protégé : vérifier qu'aucun nid n'est enfermé"],
      ["Pigeons, avec un chat dans le logement", "Modèle vendu pour les chats", "Résistance aux griffes et bas du filet fixé"],
      ["Feuilles et branches d'un arbre proche", "5 cm, avec un accès pour nettoyer", "Le poids qui s'accumule dans les mailles"],
    ] },
    { t: 'p', x: "La taille du trou ne fait pas tout. Demandez aussi un filet **traité contre les rayons UV**, une condition que pose le même guide. Un filet ordinaire de jardin, prévu pour couvrir des fraisiers quelques semaines, devient cassant au soleil : il paraît en place, puis se déchire au premier coup d'aile. Faites écrire sur le devis la maille, la matière et la résistance aux UV. Ces trois mots suffisent à comparer deux propositions." },
    { t: 'img', src: '/blog/filet-anti-pigeons-balcon-facade-rue.jpg', alt: "Balcon de pierre orné de statues, fermé par un filet anti-pigeons à fines mailles vu depuis la rue", legende: "Vu de la rue, à Vienne : un **filet fin** couvre tout ce balcon et ses statues. Les mailles se distinguent surtout devant les parties sombres.", credit: 'Herzi Pinki', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Hernalser_Hauptstra%C3%9Fe_13,_Vienna_01.jpg' },

    { t: 'h2', x: "Plafond, murs, garde-corps : où accrocher le filet sans abîmer le balcon ?" },
    { t: 'p', x: "Un filet solide tient par **un cadre de câble**, pas par quelques crochets aux quatre coins. Le technicien pose d'abord des fixations sur le pourtour, tend un câble entre elles, puis attache les mailles tout le long. L'effort se répartit et aucun bord ne bâille. Avant de percer quoi que ce soit, il faut savoir ce que l'on perce : béton, brique creuse, isolant recouvert d'enduit ou métal n'acceptent pas la même fixation." },
    { t: 'table', head: ["Point d'accroche", "Ce qui convient", "Ce qu'il faut éviter"], rows: [
      ["Dessous du balcon supérieur", "Fixations dans le béton sain, près du bord", "Un béton qui s'effrite ou une zone humide"],
      ["Murs de côté", "Chevilles adaptées au matériau", "Une vis courte, prise seulement dans l'isolant"],
      ["Garde-corps en métal", "Colliers ou serre-câbles, sans percer", "Un trou dans le métal, qui ouvre la porte à la rouille"],
      ["Garde-corps vitré", "Câble fixé dans les murs, devant ou derrière", "Coller ou pincer directement sur le verre"],
      ["Sol du balcon", "Fixation reportée sur le mur ou le garde-corps", "Percer le revêtement : l'eau peut s'infiltrer dessous"],
      ["Gouttière, tuyau, câble", "Un détour, avec le filet découpé et refermé autour", "S'en servir comme support"],
    ] },
    { t: 'p', x: "Le **bas du filet** mérite autant de soin que le haut. Un pigeon marche beaucoup : il longe le garde-corps et teste chaque passage. Si votre garde-corps est à barreaux, le filet doit descendre jusqu'à la dalle, et non s'arrêter à la main courante. Même vigilance pour la séparation avec le voisin, souvent plus courte que le balcon : c'est l'ouverture que l'on oublie sur la photo envoyée pour le devis." },
    { t: 'callout', tone: 'warn', title: "Un filet n'est pas une protection contre les chutes", x: "Un filet anti-pigeons ne remplace ni un garde-corps abîmé ni la surveillance d'un enfant. Il est calculé pour un oiseau, pas pour un corps qui s'appuie. Un garde-corps qui bouge se signale au syndic ou au bailleur, et se répare avant la pose." },

    { t: 'h2', x: "Tension du filet : le test de la main avant de signer la fin du chantier" },
    { t: 'p', x: "**Un filet bien tendu revient tout de suite en place quand on le pousse du plat de la main.** S'il fait une poche, il claquera au vent, usera ses attaches et peut retenir une patte ou une aile. S'il est tiré à l'excès, les mailles se déforment et les fixations souffrent. L'objectif est simple : une surface plane, sans pli, avec des mailles qui gardent leur forme." },
    { t: 'img', src: '/blog/filet-anti-pigeons-fixations-pourtour-niche.jpg', alt: "Filet accroché autour d'une niche en pierre contenant une statue, avec des points d'attache visibles et un bord détendu à droite", legende: "Niche de l'**Hôtel de Ville de Paris**. Suivez le pourtour : les attaches sont visibles une à une et, à droite, les mailles ondulent au lieu de rester droites. C'est ce bord-là que l'on contrôle.", credit: 'Jebulon', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Pigalle_H%C3%B4tel_de_Ville_Paris.jpg' },
    { t: 'p', x: "Faites le tour avec le technicien avant son départ. Placez-vous dos à la porte-fenêtre, regardez le ciel à travers le filet et suivez **le bord, pas le milieu** : les défauts sont presque toujours dans les angles. Passez ensuite deux doigts le long du câble. Si un espace s'ouvre sans forcer, demandez une attache de plus." },
    { t: 'table', head: ["Ce que vous voyez", "Ce que cela annonce", "À demander"], rows: [
      ["Poche au milieu", "Câble trop lâche", "Retendre avant toute autre retouche"],
      ["Jour triangulaire dans un angle", "Entrée possible pour un oiseau", "Une fixation supplémentaire"],
      ["Maille coupée et nouée à la main", "Point faible", "Une réparation avec un morceau cousu ou agrafé"],
      ["Câble qui frotte sur une arête", "Usure rapide", "Un déport ou une protection sur l'arête"],
      ["Filet collé au store ou au volet", "Accroc à la première manœuvre", "Un recul de quelques centimètres"],
    ] },

    { t: 'h2', x: "Chat, vue, linge, vitres : vivre derrière un filet au quotidien" },
    { t: 'p', x: "La vue change moins qu'on ne le craint, parce que l'œil fait la mise au point sur le paysage et oublie les mailles. Le choix de la teinte aide : une couleur **sombre** se fond souvent mieux devant le ciel et les arbres, une teinte pierre ou sable devant une façade claire. Demandez un échantillon et regardez-le à deux moments de la journée, depuis le canapé, puis depuis le trottoir. C'est aussi l'avis des voisins qui compte." },
    { t: 'p', x: "**Vous avez un chat ? Dites-le avant le devis.** L'ASPCA, une grande association américaine de protection animale, explique que la plupart des chutes de chats ne sont pas des sauts : l'animal fixe un oiseau, perd l'équilibre et tombe. Un filet contre les pigeons n'est pas conçu pour ce choc ni pour les griffes. Il existe des filets faits pour les chats, dont la maille peut aussi convenir contre les pigeons. Un seul équipement peut alors régler les deux sujets, à condition d'être choisi pour le plus exigeant." },
    { t: 'ul', items: [
      "**Store banne et volets** : faites-les fonctionner devant le technicien, ouverts et fermés, avant qu'il ne coupe le filet.",
      "**Jardinières** : placez-les à l'intérieur du filet. Suspendues dehors, elles offrent un perchoir et obligent à passer le bras à travers.",
      "**Plantes grimpantes** : gardez-les sur un treillis séparé. Leur poids détend les mailles et cache les trous.",
      "**Linge et décorations** : rien ne s'accroche au filet, même une guirlande légère.",
      "**Vitres, climatiseur, antenne** : demandez une ouverture à fermeture à glissière là où quelqu'un devra passer le bras ou travailler.",
      "**Barbecue, bougies, cigarettes** : tenez toute flamme éloignée, car un filet en matière plastique fond au contact de la chaleur.",
    ] },

    { t: 'h2', x: "Autorisation du syndic : le dossier qui évite de devoir tout retirer" },
    { t: 'p', x: "**Ne posez rien avant la réponse écrite.** L'Agence nationale pour l'information sur le logement rappelle qu'un balcon est le plus souvent une partie commune à usage privatif : vous en profitez seul, mais la structure appartient à tous. Service-public.fr précise la suite pour des travaux qui modifient l'aspect extérieur : l'accord se vote en assemblée générale et, sans lui, le syndicat peut faire arrêter le chantier et réclamer la remise en état, y compris devant un juge." },
    { t: 'p', x: "La demande d'inscription à l'ordre du jour s'envoie en **lettre recommandée avec accusé de réception**, avec les documents du projet. Vous pouvez aussi demander une assemblée consacrée à ce seul sujet, mais les frais sont alors pour vous. Les majorités, les délais d'urbanisme et le cas des façades protégées sont détaillés sur notre page [dépigeonnage en Île-de-France](/services/pigeons). Voici ce que le dossier gagne à contenir." },
    { t: 'ol', items: [
      "**Deux photos** : le balcon vu de l'intérieur, la façade vue de la rue.",
      "**Un croquis** avec largeur, hauteur, et chaque point de fixation marqué d'une croix.",
      "**Le descriptif du filet** : maille, couleur, matière, plus un échantillon agrafé si possible.",
      "**La façon de fixer**, en précisant ce qui est percé et ce qui ne l'est pas.",
      "**Un engagement d'entretien** : vous contrôlez le filet, et vous le retirez proprement s'il s'abîme.",
      "**Le devis** et la date souhaitée, hors période de nid occupé.",
    ] },
    { t: 'p', x: "Locataire ? Écrivez d'abord au propriétaire, qui portera la demande devant la copropriété. Précisez qui gardera le filet à votre départ, c'est la question qui revient le plus tard. Si plusieurs logements de la même colonne sont touchés, proposez une couleur commune : une [copropriété](/professionnels/coproprietes) accepte plus facilement un ensemble régulier que cinq filets différents. Pour savoir qui règle la facture, voyez [nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)." },

    { t: 'h2', x: "Balcon encombré : le tri à faire avant l'arrivée du technicien" },
    { t: 'p', x: "Le jour du rendez-vous, un balcon vide se nettoie et se protège bien plus vite. **Le tri vous revient, pas le grattage.** Ne secouez rien, ne balayez pas : un objet couvert de fientes sèches libère de la poussière dès qu'on le déplace. Si la couche est épaisse, laissez tout en place et envoyez une photo. Les précautions et le matériel sont décrits dans [nettoyer des fientes de pigeon sans poussière](/blog/fientes-de-pigeon-dangers-nettoyage)." },
    { t: 'img', src: '/blog/balcon-fauteuil-couvert-fientes-pigeon.jpg', alt: "Fauteuil à roulettes couvert de fientes de pigeon sur un balcon inutilisé au sol noirci", legende: "Un balcon **inutilisé** : l'assise du fauteuil et le sol disparaissent sous les fientes. Du mobilier dans cet état ne se secoue pas et ne se rentre pas dans le logement.", credit: 'fernost', licence: 'domaine public', page: 'https://commons.wikimedia.org/wiki/File:Taubenkot-Belastung_P4460587.JPG' },
    { t: 'ul', items: [
      "**À garder** : métal, plastique dur, céramique. Ces matières se lavent et se désinfectent.",
      "**À juger sur photo** : bois brut, osier, coussins peu tachés. Ils absorbent l'humidité et les odeurs.",
      "**À jeter le plus souvent** : cartons, tapis, mousse, matelas et textiles imprégnés.",
      "**À ne pas toucher** : tout pot ou meuble qui abrite un œuf, un petit ou un adulte posé. La règle est expliquée dans [nid de pigeon sur le balcon](/blog/nid-de-pigeon-balcon-enlever).",
    ] },
    { t: 'p', x: "Pensez enfin à ce qui vit à côté des pigeons. Des graines renversées et des recoins encombrés intéressent aussi les rongeurs, surtout aux premiers étages : [nourrir les oiseaux sans attirer les rats](/blog/nourrir-oiseaux-pigeons-attire-rats) donne les bons réflexes. Si des insectes sortent d'un ancien nid, gardez-en un dans une petite boîte transparente. Le technicien l'identifiera avant de proposer un traitement." },
    { t: 'p', x: "Notre société de dépigeonnage intervient sur les balcons **à partir de 150 € TTC**, nettoyage des fientes compris, avec un devis gratuit établi avant tout travail. Pour un chiffrage rapide, envoyez trois images : le balcon de face, le plafond avec ses angles, le garde-corps de près. Ajoutez la largeur, l'étage et la présence d'un chat. En cas d'urgence, par exemple un oiseau pris dans un ancien filet, appelez au lieu d'écrire. Les éléments qui font varier le montant figurent sur [la page tarifs pigeons](/tarifs/pigeons)." },
  ],
  faq: [
    { q: "Peut-on poser un filet anti-pigeons sans percer ?", a: "Parfois. Sur un garde-corps en métal et entre deux murs proches, des colliers ou des barres serrées peuvent porter le câble. Sur un grand balcon ouvert au vent, une fixation dans la maçonnerie reste plus sûre. Le technicien tranche sur photo, puis sur place." },
    { q: "Quelle couleur de filet choisir pour un balcon ?", a: "Celle qui se confond avec ce qu'il y a derrière. Un ton sombre se remarque peu devant le ciel et les arbres, un ton pierre ou sable devant une façade claire. Vérifiez le règlement de copropriété, qui peut imposer une teinte." },
    { q: "Un filet déchiré se répare-t-il ?", a: "Oui, si la matière est encore souple et que l'accroc est petit : on ajoute une pièce de même maille, attachée sur tout son contour. Si le filet casse entre les doigts, c'est qu'il est usé par le soleil. Il faut alors le remplacer." },
    { q: "Un pigeon peut-il se blesser dans un filet ?", a: "Oui, dans un filet détendu, troué ou à maille trop grande. C'est pour cela que la tension et les bords comptent autant que le filet lui-même. Un filet tendu, contrôlé et fermé sur tout le pourtour l'arrête sans le retenir." },
    { q: "Que devient le filet pendant un ravalement ?", a: "Il doit en général être déposé pour laisser travailler les façadiers. Prévenez le syndic que vous en avez un et faites noter qui le retire et qui le repose. Profitez-en pour vérifier l'état du câble et des fixations." },
    { q: "Peut-on ne fermer que la moitié du balcon ?", a: "Seulement si une vraie séparation va du sol au plafond. Sinon, les pigeons entrent par la partie libre et se retrouvent derrière le filet, sans savoir ressortir. Mieux vaut tout fermer, ou choisir une autre protection pour le seul rebord concerné." },
    { q: "Le filet tient-il en cas de neige ?", a: "Un filet vertical retient peu la neige. Un filet posé à plat, au-dessus d'une terrasse ou d'une cour, peut se charger de neige et de glace et finir par rompre. Il demande des appuis prévus pour cela et un contrôle après chaque épisode." },
    { q: "Combien de temps attendre avant de remettre ses plantes sur le balcon ?", a: "Dès que les surfaces lavées et désinfectées sont sèches et que le contrôle du filet est fini. Changez la terre des pots souillés au lieu de la remuer. Laissez un peu d'espace entre les pots et le filet pour voir le bas des mailles." },
  ],
  sources: [
    { label: "Montana Department of Agriculture, Pigeon Management : maille, rayons UV, neige, accès (en anglais)", url: 'https://agr.mt.gov/_docs/vertebratepests-docs/PigeonBulletin.pdf' },
    { label: "Ville de Paris, cahier Habiter durable : filets tendus et autres protections contre les pigeons", url: 'https://cdn.paris.fr/paris/2020/02/26/7a8f8a73793007f7c6da9e17dc69f4c1.ai' },
    { label: "ANIL, copropriété : quels sont vos droits sur vos balcons ou terrasses ?", url: 'https://www.anil.org/parole-expert-logement-copropriete-droit-balcon-terrasse/' },
    { label: "Service-public.fr, copropriété : travaux touchant l'aspect extérieur de l'immeuble", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F31513' },
    { label: "ASPCA, chutes de chats depuis les fenêtres et les terrasses (en anglais)", url: 'https://www.aspca.org/news/high-rise-syndrome-lifesaving-tips-cat-parents' },
  ],
}

export default complement
