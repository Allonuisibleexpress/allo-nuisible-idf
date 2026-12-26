import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Une, trois ou zéro capture : ce que le chiffre dit, et ce qu'il ne dit pas" },
    { t: 'p', x: "**Trois rongeurs pris ne veulent pas dire que tous sont pris.** Une capture renseigne sur le passage, l'âge des animaux et leur chemin. Elle ne compte pas ceux qui restent. L'université de Californie observe d'ailleurs que les adultes repèrent souvent la glu et l'évitent, si bien que les plaques prennent **surtout des jeunes**. Celle du Nebraska fait la même remarque pour les rats : jeunes et animaux affaiblis d'abord. Des parents peuvent donc très bien circuler encore." },
    { t: 'table', head: ["Résultat du relevé", "Lecture prudente", "Suite logique"], rows: [
      ["Plusieurs jeunes, même endroit", "Portée récente, nid proche", "Chercher l'abri, ajouter des pièges à ressort pour les adultes"],
      ["Un seul adulte, puis rien", "Visiteur isolé, ou adultes devenus méfiants", "Garder les dispositifs, surveiller les traces"],
      ["Captures chaque jour", "Entrée ouverte ou groupe installé", "Trouver l'accès avant d'ajouter des pièges"],
      ["Aucune prise, crottes fraîches", "Mauvais emplacement ou animal prudent", "Déplacer vers les crottes, changer de type de piège"],
      ["Aucune prise, aucune trace", "Activité terminée ou déplacée", "Contrôler les pièces voisines"],
      ["Poils ou empreintes dans la colle", "L'animal s'est dégagé, souvent un rat", "Passer à un matériel à sa taille"],
    ] },
    { t: 'p', x: "Relevez aussi **l'endroit précis de la plaque** où l'animal s'est pris. Côté mur, il longeait la paroi. Côté pièce, il en sortait, ce qui désigne un trou à proximité. Pour l'autre question, celle du nombre d'animaux que l'on ne voit pas, nous avons rassemblé les données disponibles dans [un rat vu, combien en tout ?](/blog/un-rat-vu-combien-en-tout)" },

    { t: 'h2', x: "Quand peut-on dire que c'est terminé ?" },
    { t: 'p', x: "**Quand les pièges restent vides et que rien de neuf n'apparaît, pas quand les captures s'arrêtent.** La nuance compte, car un rongeur prudent cesse de se faire prendre bien avant de partir. L'université du Nebraska signale que les rats attendent couramment deux semaines avant d'approcher un objet nouveau. Une plaque vide au bout de trois jours ne prouve donc rien dans leur cas. La souris, plus curieuse, donne une réponse plus rapide." },
    { t: 'ol', items: [
      "**Nettoyez la zone à l'humide** après la dernière capture. Toute crotte visible ensuite sera forcément neuve.",
      "**Posez un témoin** : un peu de farine sur un carton, le long du mur, loin des pièges.",
      "**Laissez un aliment repère**, pesé ou photographié, dans un boîtier fermé accessible aux seuls rongeurs.",
      "**Contrôlez plusieurs matins de suite**, puis encore une fois la semaine suivante.",
      "**Fermez les accès en dernier**, et gardez deux pièges à ressort sous boîtier au même endroit pour vérifier que personne n'est resté dedans.",
    ] },
    { t: 'p', x: "Si le témoin reste intact et que l'aliment n'a pas bougé, vous pouvez conclure. S'il est marqué, l'emplacement est à revoir : notre guide [où poser un piège à souris](/blog/ou-poser-piege-a-souris) donne les huit meilleurs, avec la distance entre deux pièges. Et si le délai vous paraît long, comparez avec les durées habituelles dans [une dératisation, combien de temps ?](/blog/deratisation-combien-de-temps-resultat)" },
    { t: 'img', src: '/rongeurs/mulot-sylvestre.jpg', alt: "Mulot sylvestre au pelage brun-roux, grands yeux noirs et patte avant blanche, sur des graviers", legende: "Un **mulot sylvestre** : grand œil noir, pattes claires. Pris le long d'un mur extérieur, il invite à surveiller les accès du rez-de-jardin plutôt que la cuisine.", credit: 'Christian Fischer', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:ApodemusSylvaticus.jpg' },

    { t: 'h2', x: "Les pièges à glu sont-ils interdits en France ?" },
    { t: 'p', x: "**Non, pas contre les rongeurs.** Le gouvernement l'a écrit dans une réponse publiée au Journal officiel du Sénat le **21 mai 2026** : les pièges à colle ne font l'objet « d'aucune interdiction au niveau européen ou national », et leur colle ne relève pas de la réglementation sur les biocides. La même réponse avait été donnée aux députés le 17 mars 2026. Nous n'avons pas trouvé de texte plus récent au moment d'écrire ces lignes, fin décembre 2026." },
    { t: 'p', x: "La confusion vient de la **chasse à la glu des oiseaux**. Le Conseil d'État a jugé cette méthode non sélective, et les arrêtés qui l'encadraient ont été annulés en 2023. Cette décision vise la chasse des grives et des merles, pas la lutte contre les souris. En revanche, la règle sur les **espèces protégées** reste entière : la réponse ministérielle rappelle que leur destruction est interdite, sauf dérogation. Une plaque posée à découvert, où un oiseau peut se prendre, expose donc à un vrai problème." },
    { t: 'p', x: "Ailleurs en Europe, le mouvement va vers la restriction. L'Angleterre exige une licence depuis une loi de 2022, le pays de Galles les a interdits, et l'Écosse les réserve à des cas de santé publique autorisés. En France, plusieurs parlementaires demandent la même chose depuis 2024, et le débat porte sur la souffrance de l'animal, qui peut mourir lentement de soif et d'épuisement. **Vérifiez le droit en vigueur au moment où vous lisez cette page** : il peut évoluer." },
    { t: 'callout', tone: 'info', title: "Notre lecture, sans détour", x: "Légal ne veut pas dire bon pour tous les cas. Une plaque a sa place à l'intérieur ou sous abri, dans un boîtier, relevée chaque jour par quelqu'un qui sait quoi faire d'un animal vivant. Posée au hasard et oubliée derrière un meuble, elle fait souffrir et ne règle rien." },

    { t: 'h2', x: "Par quoi remplacer une plaque de glu ?" },
    { t: 'p', x: "Vous préférez vous en passer ? Dites-le au dératiseur dès l'appel. **Aucune de ces solutions ne demande de poison**. Le bon choix dépend de l'animal, du lieu et de la fréquence à laquelle quelqu'un peut passer." },
    { t: 'table', head: ["Solution", "Convient à", "Contrainte"], rows: [
      ["Piège à ressort sous boîtier", "Souris et rats, dedans ou dehors", "Taille adaptée à l'animal, sinon simple blessure"],
      ["Piège électrique", "Pièce sèche, garage, réserve", "Piles à surveiller, relevé fréquent"],
      ["Piège multicapture sans raticide", "Jardin, cour, local à poubelles", "Matériel professionnel, entretien régulier"],
      ["Piège connecté", "Combles, vide bas, résidence secondaire", "Réseau nécessaire, passage après l'alerte"],
      ["Boîte à capture vivante", "Souris isolée", "À relever très souvent, l'animal s'y épuise"],
      ["Fermeture des accès", "Tous les cas", "À faire au bon moment, une fois la zone vide"],
    ] },
    { t: 'img', src: '/blog/pieges-souris-bois.jpg', alt: "Blocs de bois percés de deux trous, équipés de ressorts métalliques pour capturer des souris", legende: "Des **pièges à ressort en bois**, à deux entrées. Ce type de mécanisme agit d'un coup : l'animal ne reste pas prisonnier vivant.", credit: 'Juan Emilio Prades Bel', licence: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ratoneras,_trampas_para_ratones.jpg' },
    { t: 'p', x: "Un appât se pose sur un piège, un raticide se pose dans un poste fermé : ce ne sont pas les mêmes produits. Si vous voulez éviter tout biocide, précisez-le par écrit sur le devis. Notre [dératisation sans raticide](/services/deratisation-ecologique) repose uniquement sur les pièges et la fermeture des accès, et l'article [dératiser sans mort-aux-rats](/blog/deratisation-sans-mort-aux-rats) compare les méthodes en détail." },

    { t: 'h2', x: "Relever les pièges : chaque jour, avec un carnet" },
    { t: 'p', x: "**Un piège se contrôle tous les jours**, recommande l'université du Nebraska. Pour une plaque, c'est un minimum : un rongeur collé reste vivant, crie, souille la zone et souffre. Si personne ne peut passer quotidiennement, choisissez un autre matériel. Tenez une feuille simple, collée à l'intérieur d'un placard : date, numéro du piège, prise ou non, trace neuve, appât touché. Cinq colonnes suffisent pour voir si l'activité baisse." },
    { t: 'ul', items: [
      "**L'animal est encore vivant** : ne tirez pas, ne le jetez pas ainsi à la poubelle et ne le noyez pas, méthode que l'université de Californie juge cruelle. Couvrez la plaque d'un carton et appelez l'entreprise qui l'a posée.",
      "**La plaque est poussiéreuse ou humide** : elle ne colle plus, remplacez-la. Le froid et la forte chaleur la dégradent aussi.",
      "**Le piège à ressort a claqué à vide** : déplacez-le un peu et changez l'appât, l'animal l'a repéré.",
      "**Une fourmilière s'est installée sur l'appât** : retirez tout, nettoyez, puis reposez plus loin.",
    ] },

    { t: 'h2', x: "Ramasser un rongeur mort, et protéger chien, chat et oiseaux" },
    { t: 'p', x: "**Des gants, un désinfectant, deux sacs, et l'on ne touche rien à mains nues.** Le risque vient de l'urine, des puces et de la poussière, même quand l'animal paraît propre. Les autorités sanitaires de l'État de Washington décrivent un ordre simple, valable pour une souris comme pour un rat." },
    { t: 'ol', items: [
      "**Aérez** la pièce pendant une demi-heure et restez dehors.",
      "**Mouillez** l'animal, le piège et le sol autour avec un désinfectant, puis laissez agir le temps indiqué sur la notice.",
      "**Glissez** l'ensemble dans un sac, fermez, placez dans un second sac, puis à la poubelle.",
      "**Essuyez** la zone avec du papier jetable, sans balayer.",
      "**Lavez les gants** avant de les ôter, puis vos mains à l'eau et au savon.",
    ] },
    { t: 'img', src: '/blog/gants-nitrile.jpg', alt: "Deux mains portant des gants jetables bleus en nitrile, paumes ouvertes, sur fond sombre", legende: "Des **gants jetables étanches**, avant toute manipulation d'un rongeur ou d'un piège. On les retire en les retournant, sans toucher l'extérieur.", credit: 'Praewnaaaaaam', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Protective_nitrile_gloves.jpg' },
    { t: 'p', x: "Côté animaux de la maison, l'université de Californie déconseille **toute plaque de glu en extérieur**, à cause de la faune, et demande à l'intérieur un boîtier ou un endroit inaccessible. Si un chat ou un chien s'est collé une patte, elle indique que l'huile végétale ramollit l'adhésif. Empêchez-le de se lécher et appelez votre vétérinaire, surtout si un raticide se trouvait à côté : les symptômes à connaître sont dans [raticide, chien et chat](/blog/raticide-chien-chat-risques)." },
    { t: 'p', x: "Pour un **oiseau, un hérisson ou une chauve-souris**, n'utilisez pas d'huile et ne tirez pas sur les plumes. Placez l'animal et la plaque dans un carton percé, au calme, sans lui donner à manger, et contactez un centre de soins pour la faune sauvage. Pour éviter d'en arriver là dehors, choisissez un piège enfermé dans un coffret dont l'entrée ne laisse passer qu'un rongeur." },
    { t: 'p', x: "Vous avez une plaque occupée sous les yeux, ou des captures qui se répètent ? Notre société de dératisation répond jour et nuit au 07 68 07 72 19. Un exterminateur sérieux vous demandera ce qui a été pris, où et quand, avant de proposer un traitement. Les méthodes et le suivi sont décrits sur la page [dératisation à Paris et en Île-de-France](/services/deratisation)." },
  ],
  faq: [
    { q: "Peut-on réutiliser une plaque de glu après une capture ?", a: "Non. Elle est souillée d'urine, de poils et parfois de parasites, et la colle a perdu son efficacité. On la jette entière, dans un double sac fermé. Une plaque neuve posée au même endroit donne aussi une information plus claire pour le relevé suivant." },
    { q: "Une plaque pour souris retient-elle un rat ?", a: "Rarement un adulte. Il est assez fort pour s'en dégager ou l'emporter avec lui. Une plaque déplacée, retournée ou couverte de poils longs fait penser à un rat. Il faut alors un matériel à sa taille, fixé, et une recherche du terrier ou de la canalisation d'où il vient." },
    { q: "Pourquoi les adultes évitent-ils les pièges ?", a: "Les adultes connaissent leur territoire et remarquent tout objet nouveau. Les rats sont les plus méfiants. Laisser d'abord un piège appâté mais non armé pendant quelques jours, puis l'armer une fois l'appât accepté, est une méthode conseillée par les universités américaines pour contourner cette prudence." },
    { q: "Faut-il déclarer la capture d'un rat à la mairie ?", a: "Pas pour un animal pris chez vous. Un signalement est utile si vous voyez des rats sur le trottoir, dans un square ou autour d'un avaloir, car la commune traite l'espace public. En immeuble, prévenez aussi le gardien ou le syndic : le voisin du dessous a peut-être le même problème." },
    { q: "Que faire si l'on a touché un rongeur mort sans gants ?", a: "Lavez-vous longuement les mains à l'eau et au savon, puis désinfectez toute écorchure. En cas de morsure, de plaie souillée ou de fièvre dans les semaines qui suivent, consultez un médecin et parlez-lui du contact avec un rongeur. Cette précision l'aide à penser à la leptospirose." },
    { q: "Un rongeur collé peut-il transmettre des puces ?", a: "Oui, un rongeur peut en porter, et elles quittent l'animal quand il meurt. C'est une raison de plus pour relever les pièges sans attendre et pour enfermer aussitôt le corps dans un sac. Des piqûres aux chevilles dans les jours suivants doivent vous alerter." },
    { q: "Les pièges à glu sont-ils autorisés en copropriété et dans un commerce ?", a: "Aucun texte national ne les interdit dans ces lieux à ce jour. Le règlement intérieur, le cahier des charges d'un bailleur ou la politique d'une enseigne peuvent toutefois les exclure. Dans un local alimentaire, le dispositif doit rester protégé et suivi, avec un relevé écrit." },
  ],
  sources: [
    { label: "Sénat, réponse du ministère de la Transition écologique sur les pièges à colle, Journal officiel du 21 mai 2026", url: 'https://www.senat.fr/questions/base/2026/qSEQ260508695.html' },
    { label: "Assemblée nationale, question écrite n° 13244, réponse publiée le 17 mars 2026", url: 'https://questions.assemblee-nationale.fr/q17/17-13244QE.htm' },
    { label: "Wikipédia (anglais), Glue trap (interdictions et licences à l'étranger)", url: 'https://en.wikipedia.org/wiki/Glue_trap' },
    { label: "Université de Californie, UC IPM : fiche sur la souris domestique (jeunes capturés, huile végétale, limites)", url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7483.html' },
    { label: "Université de Californie, UC IPM : fiche sur les rats (glu en extérieur, pièges non armés)", url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn74106.html' },
    { label: "Université du Nebraska, contrôle des rats (relevé quotidien, méfiance de deux semaines)", url: 'https://extensionpubs.unl.edu/publication/g1737/html/view' },
    { label: "Département de la santé de l'État de Washington, rongeurs (ramassage et nettoyage)", url: 'https://doh.wa.gov/community-and-environment/pests/rodents' },
    { label: "LPO, secourir un animal sauvage en détresse", url: 'https://www.lpo.fr/la-lpo-en-actions/agir-pour-la-faune-en-detresse/secourir-un-animal-sauvage' },
  ],
}

export default complement
