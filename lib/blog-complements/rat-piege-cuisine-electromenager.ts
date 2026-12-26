import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Regarder derrière le frigo sans faire fuir le rat : la méthode du téléphone" },
    { t: 'p', x: "**Filmez avant de déplacer quoi que ce soit.** Un appareil tiré d'un coup sec ouvre une issue vers le salon et efface les traces qui montrent le trajet. Or ce trajet décide de l'emplacement du piège. Le récit ci-dessus s'arrête à la capture ; la suite vous aide à préparer la même intervention chez vous, puis à remettre la cuisine en service." },
    { t: 'ol', items: [
      "**Fermez la porte de la cuisine** et glissez une serviette roulée au bas, côté couloir.",
      "**Allumez la lampe du téléphone, lancez une vidéo**, puis passez-le lentement au-dessus et sur le côté de l'appareil. Trente secondes par angle suffisent.",
      "**Regardez les images au calme** : crottes, miettes tirées en ligne, isolant arraché, tour de tuyau ouvert, gaine blanche entaillée.",
      "**Retirez la plinthe basse des meubles** si elle est simplement clipsée. Le vide derrière relie tous les éléments entre eux, c'est souvent là que tout se voit.",
      "**Ne passez pas la main.** Un rat acculé peut mordre, et un fil dénudé ne prévient pas.",
      "**Notez l'heure des bruits** pendant deux soirs, puis envoyez vidéo et horaires au technicien.",
    ] },
    { t: 'p', x: "Un bruit derrière le réfrigérateur n'est pas toujours vivant. Un compresseur démarre et s'arrête à intervalles réguliers, avec une vibration. Un rat gratte, s'interrompt dès que vous bougez, puis reprend ailleurs. Dans le doute, débranchez l'appareil dix minutes et écoutez : si le bruit continue, il ne vient pas du moteur." },

    { t: 'h2', x: "Four, lave-vaisselle, hotte : où le rat passe, appareil par appareil" },
    { t: 'p', x: "Tous les appareils n'offrent pas la même chose. Certains donnent à boire, d'autres un abri, d'autres seulement un passage. **Commencez par ceux qui ont une arrivée d'eau** : l'université du Nebraska rappelle que le rat, contrairement à la souris, doit boire, à raison de 30 à 60 ml par jour environ. Une cuisine sèche la nuit lui convient beaucoup moins." },
    { t: 'table', head: ["Appareil", "Ce qu'il y trouve", "Le point à contrôler"], rows: [
      ["Lave-vaisselle", "Eau, restes de repas, passage de tuyau", "Tuyau de vidange et trou vers le meuble d'évier"],
      ["Réfrigérateur", "Chaleur du moteur, bac d'eau de dégivrage", "Câble, bac et sol sous le compresseur"],
      ["Four encastré", "Colonne creuse, isolant", "Haut et bas de la niche, câble d'alimentation"],
      ["Plaque de cuisson", "Graisse et miettes tombées sur les côtés", "Fentes du plan de travail, arrivée de gaz"],
      ["Hotte", "Un conduit qui traverse le mur", "Clapet de sortie, coffrage au-dessus des meubles"],
      ["Lave-linge en cuisine", "Eau, calme, grand vide au dos", "Passage des tuyaux et prise murale"],
    ] },
    { t: 'p', x: "Le meuble d'évier relie souvent le tout : l'eau, l'évacuation et les trous percés pour le lave-vaisselle s'y rejoignent. **Un siphon qui goutte entretient à lui seul un point d'eau.** Faites-le réparer avant la pose des pièges, car un rat qui boit et mange ailleurs s'intéresse moins à l'appât." },
    { t: 'img', src: '/blog/siphon-pvc-fuite-evier.jpg', alt: "Siphon en plastique blanc sous un évier, une goutte au bas du coude et le tuyau qui entre dans le mur", legende: "Un **siphon qui goutte**, et un tuyau qui entre dans le mur : de l'eau à boire, et un passage de tuyau à contrôler.", credit: 'Tony Webster', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Leaking_PVC_Pipe_Under_Sink_-_P_Trap_(52842956605).jpg' },

    { t: 'h2', x: "Gaz, électricité, eau : ce qu'il faut couper si le rat a rongé" },
    { t: 'p', x: "**Le danger immédiat vient des réseaux, pas de l'animal.** L'université de Californie signale que les rats rongent les fils électriques et peuvent s'attaquer aux conduites de gaz, avec un risque d'incendie ou d'explosion. Elle précise aussi que le surmulot entame des métaux tendres comme le cuivre et le plomb. Derrière une cuisinière, ces trois mots comptent : gaz, câble, cuivre." },
    { t: 'table', head: ["Ce que vous constatez", "Geste immédiat", "Qui appeler"], rows: [
      ["Odeur de gaz", "Sortir avec tout le monde, sans toucher un interrupteur ni une prise", "Dehors : le 18 ou le 112, et l'urgence gaz indiquée sur votre facture"],
      ["Tuyau de gaz marqué, sans odeur", "Fermer le robinet, ne plus cuisiner", "Un professionnel du gaz"],
      ["Gaine de câble entamée", "Couper le disjoncteur du circuit", "Un électricien ou le réparateur"],
      ["Disjoncteur qui saute", "Ne pas le réenclencher en boucle", "Un électricien"],
      ["Eau sous le lave-vaisselle", "Fermer le robinet d'arrivée", "Un plombier"],
    ] },
    { t: 'p', x: "Ne réparez pas un câble au ruban adhésif, et ne remettez pas l'appareil en marche « pour voir ». **Un câble rongé se remplace.** Gardez la pièce abîmée et prenez des photos : elles serviront au propriétaire, au réparateur ou à l'assurance, dont les règles sont résumées dans [nuisibles et assurance habitation](/blog/nuisibles-assurance-habitation-prise-en-charge)." },
    { t: 'img', src: '/blog/tuyau-pvc-ronge-par-rat.jpg', alt: "Tuyau en plastique clair creusé et percé par les dents d'un rat, entouré de copeaux blancs", legende: "Un **tuyau en PVC rongé par un rat** : la paroi est creusée puis percée, et les copeaux sont restés autour. Des débris clairs au sol doivent vous faire lever les yeux vers le tuyau.", credit: 'CyberScientist', licence: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:PCV_pipe_in_my_attic,_chewed_up_by_a_rat_in_2015.jpg' },

    { t: 'h2', x: "Trois nuits et rien dans le piège : faut-il le déplacer ?" },
    { t: 'p', x: "**Pas tout de suite.** Le rat se méfie de tout objet nouveau, et l'université du Nebraska indique qu'il attend couramment deux semaines avant d'approcher un piège. Dans une cuisine, le délai s'allonge quand la pièce change chaque jour : un appareil bougé, un sac de courses posé au sol, une forte odeur de javel. Laissez le décor stable, et retirez la concurrence, c'est-à-dire toute autre nourriture." },
    { t: 'ul', items: [
      "**Laissez-le s'habituer** : posez les pièges non armés là où sont les traces, puis armez-les quand l'appât commence à disparaître.",
      "**Mettez-en plusieurs.** L'université de Californie les espace d'environ 3 à 6 mètres pour un rat, et recommande d'en poser assez pour que le piégeage dure peu.",
      "**Appâtez petit** : la taille d'un petit pois, avec une noix, un fruit sec, du lard ou une croquette. Fixez-le, sinon il part avec.",
      "**Prenez un modèle pour rat.** Une tapette à souris le blesse et l'instruit.",
      "**Enfermez le piège dans un coffret** dès qu'un enfant ou un animal vit dans le logement, même derrière un appareil.",
    ] },
    { t: 'img', src: '/blog/appat-tapette-rat.jpg', alt: "Main tenant la palette jaune d'un piège à ressort pendant qu'un couteau y dépose une très petite quantité d'appât", legende: "**Une trace d'appât suffit**, déposée ici au couteau sur la palette d'un piège à ressort. Trop généreuse, elle se mange sans déclencher.", credit: 'NY State IPM Program at Cornell University', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Baiting_a_Trap_(10069432574).jpg' },
    { t: 'p', x: "Si rien n'a bougé après deux semaines, ni appât ni trace fraîche, le rat est passé ailleurs. Cherchez alors plus haut ou plus bas : [cave de l'immeuble](/blog/rats-cave-immeuble), [cloison](/blog/rat-dans-les-murs-cloisons) ou [évacuation des toilettes](/blog/rat-dans-les-toilettes). Et si les captures se suivent, lisez [ce que dit vraiment un relevé de pièges](/blog/trois-rongeurs-captures-plaques-glu)." },

    { t: 'h2', x: "Cuisine équipée : fermer les trous que le poseur a laissés" },
    { t: 'p', x: "Derrière des façades impeccables, les découpes sont souvent grossières : un trou large comme la main pour un tuyau de 4 cm. L'université du Nebraska demande de **fermer tout ce qui dépasse 6 mm**, et de sceller les passages de réseaux au métal ou au béton. Elle ajoute une nuance utile : le bois, le plâtre et le mastic n'arrêtent pas les dents d'un rat, mais valent mieux qu'un trou laissé ouvert en attendant." },
    { t: 'ul', items: [
      "**Tour des tuyaux d'évier** : collerette ou grillage métallique, noyé dans le mortier côté mur.",
      "**Fond de meuble découpé** : plaque de tôle vissée sur le panneau, avec une encoche au plus juste.",
      "**Plinthes** : gardez-en une facile à retirer. C'est votre trappe de contrôle pour les mois suivants.",
      "**Arrivée de gaz et prises** : on ne bourre rien contre un tuyau de gaz ou un boîtier électrique. Le professionnel du réseau dit ce qui peut être fermé, et comment.",
      "**Hotte** : un clapet extérieur qui se referme vraiment, sans grille fine qui s'encrasserait de graisse.",
    ] },
    { t: 'p', x: "En location, écrivez au propriétaire avant de percer ou de sceller : ces passages font partie du bâtiment. En immeuble, demandez aux voisins du dessus et du dessous s'ils entendent la même chose, car une gaine technique dessert toute une colonne. La question de la facture est détaillée dans [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)." },

    { t: 'h2', x: "Remettre la cuisine en service, dans le bon ordre" },
    { t: 'p', x: "**On nettoie du haut vers le bas, et on rebranche en dernier.** Tant que le technicien n'a pas relevé les traces, ne lavez que le plan de travail et la vaisselle dont vous avez besoin. Une fois l'animal retiré, aérez, mouillez les souillures avec un désinfectant, laissez agir le temps écrit sur l'étiquette, puis essuyez avec du papier jetable." },
    { t: 'ol', items: [
      "**Petits appareils** : videz le tiroir à miettes du grille-pain et du mini-four, contrôlez leur cordon sur toute la longueur.",
      "**Tiroirs et placards bas** : sortez tout, lavez les bacs, relavez couverts et casseroles avant de les ranger.",
      "**Dos et dessous des gros appareils** : débranchés, nettoyés à l'humide sans projeter d'eau sur le moteur.",
      "**Sol et plinthes** : une dernière fois, pour qu'une crotte neuve se remarque aussitôt.",
      "**Rebranchement** : appareil par appareil, après contrôle du câble. Un essai de vidange du lave-vaisselle, lampe dirigée vers le tuyau, révèle une fuite avant qu'elle n'atteigne le voisin.",
    ] },
    { t: 'callout', tone: 'info', title: "Les cinq réponses qui font gagner du temps au téléphone", x: "Quel étage ? Quel appareil est concerné ? Des crottes, un bruit ou l'animal lui-même ? Un enfant ou un animal dans le logement ? Une cuisine posée ou refaite récemment ? Avec cela, le dératiseur sait quel matériel apporter et s'il doit prévoir une fermeture métallique dès la première visite." },
    { t: 'p', x: "Un rat vient de passer sous la cuisinière ? Appelez le 07 68 07 72 19 : notre entreprise de dératisation répond en cinq minutes, de nuit comme le dimanche, sans majoration. L'exterminateur vous dira aussi quoi laisser en place avant sa venue. Les étapes et les méthodes sont décrites sur la page [dératisation en Île-de-France](/services/deratisation), et la version sans aucun raticide sur [dératisation écologique, sans biocide](/services/deratisation-ecologique)." },
  ],
  faq: [
    { q: "Puis-je utiliser mon four si un rat est passé derrière ?", a: "Pas avant d'avoir contrôlé le câble, la niche et l'isolant visible. Un nid ou une gaine entamée contre une paroi chaude peut brûler. Coupez le disjoncteur, regardez avec une lampe, et faites venir un réparateur au moindre doute. Si tout est propre et intact, nettoyez la niche puis remettez en marche en restant présent." },
    { q: "Le rat est entré dans un appareil, comment le faire sortir ?", a: "Ne démontez rien et ne mettez pas l'appareil en route. Coupez l'électricité, fermez la porte de la cuisine et laissez le calme revenir. Il ressortira de lui-même pour boire et manger. Des pièges protégés placés de part et d'autre, contre le mur, l'attendent sur son trajet." },
    { q: "Un rat peut-il monter jusqu'à une cuisine en étage ?", a: "Oui. Les rats grimpent, et les gaines techniques leur offrent un couloir vertical entre la cave et les logements. Un rat au quatrième étage fait penser à un passage commun à plusieurs appartements. Prévenez le syndic ou le gardien, pas seulement votre propriétaire." },
    { q: "Faut-il laisser le piège en place après une capture ?", a: "Oui, au moins deux semaines, protégé et relevé chaque jour. Un second rat plus méfiant peut avoir observé le premier sans s'approcher. Si l'appât reste intact et qu'aucune crotte neuve n'apparaît, on retire le matériel et on termine la fermeture des passages." },
    { q: "La javel ou une odeur forte peut-elle le chasser de la cuisine ?", a: "Non. L'université de Californie indique qu'aucun répulsif connu ne règle un problème de rats au-delà d'un temps très court. La javel sert à désinfecter une surface déjà nettoyée, jamais mélangée à un autre produit, et son odeur peut au contraire retarder l'approche des pièges." },
    { q: "Que demander au cuisiniste avant la pose d'une cuisine neuve ?", a: "Trois choses, écrites sur le bon de commande : des découpes ajustées au diamètre des tuyaux, une fermeture métallique des trous dans le mur et une plinthe démontable. Faites les photos avant la pose des meubles. Une fois les façades en place, ces ouvertures deviennent invisibles et bien plus longues à reprendre." },
    { q: "L'appareil abîmé appartient au propriétaire, qui le remplace ?", a: "Signalez-le par écrit avec des photos datées, sans le jeter ni le réparer vous-même. La réponse dépend de l'origine du passage, de votre contrat et de l'entretien. Si le rat est entré par un trou du bâtiment, le propriétaire est le premier interlocuteur. En cas de désaccord, l'ADIL de votre département conseille gratuitement." },
  ],
  sources: [
    { label: "Université de Californie, UC IPM : fiche sur les rats (câbles, conduites de gaz, espacement des pièges, appâts, répulsifs)", url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn74106.html' },
    { label: "Université du Nebraska, contrôle des rats (besoin en eau, méfiance de deux semaines, fermeture des passages de plus de 6 mm)", url: 'https://extensionpubs.unl.edu/publication/g1737/html/view' },
    { label: "Département de la santé de l'État de Washington, rongeurs (points à fermer autour des meubles et des appareils, nettoyage)", url: 'https://doh.wa.gov/community-and-environment/pests/rodents' },
  ],
}

export default complement
