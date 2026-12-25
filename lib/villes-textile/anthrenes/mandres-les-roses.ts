import type { FicheTextile } from '../types'

const x: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "L’anthrène mène deux vies : adulte, il se nourrit de pollen au jardin ; larve, il ronge la laine, les plumes et le cuir dans la maison. On traite la seconde, on surveille la première.",
    "Vapeur sèche sur les textiles solides, cryogénie sur les pièces délicates, insecticide professionnel dans les fentes si plusieurs pièces sont prises.",
    "Le prix démarre dès 120 € TTC ; le devis est gratuit et la garantie court sur 1 an.",
    "À Mandres-les-Roses, village de cultures florales aux deux tiers rural, tout se joue entre avril et juillet, quand les adultes passent des fleurs aux fenêtres.",
    "Une larve met de plusieurs mois à près de deux ans pour grandir : un trou découvert aujourd’hui raconte souvent une ponte de l’an dernier.",
  ],
  blocs: [
    { t: "h2", x: "Du rosier au tiroir : le voyage d’un anthrène en six étapes" },
    { t: "p", x: "Suivre l’insecte aide à savoir où l’arrêter. L’université de Californie donne des durées précises pour l’anthrène bigarré, l’espèce que l’on croise le plus dans les maisons. Le total varie beaucoup : Wikipédia évoque un à trois ans selon les conditions de vie de la larve." },
    { t: "table", head: ["Étape", "Durée", "Où cela se passe", "Comment l’interrompre"], rows: [
      ["Repas de l’adulte", "2 à 6 semaines", "Massif, haie fleurie", "Rien à faire dehors"],
      ["Entrée", "Quelques minutes", "Fenêtre, bouquet", "Moustiquaire, fleurs secouées"],
      ["Ponte d’environ 40 œufs", "Quelques jours", "Laine, nid, fissure", "Lainages en boîte fermée"],
      ["Éclosion", "10 à 20 jours", "Sur la nourriture", "Aspiration, lavage chaud"],
      ["Vie de larve", "220 à 630 jours", "À l’ombre, sans bruit", "Traitement du foyer"],
      ["Nymphe", "10 à 13 jours", "Dans la dernière peau", "Second passage"],
    ] },
    { t: "p", x: "La ligne la plus longue est celle des dégâts. Elle explique aussi pourquoi un simple coup d’aérosol déçoit : il touche les adultes de la vitre, qui allaient mourir, et ignore les larves installées sous le tapis." },

    { t: "h2", x: "Faut-il se méfier des bouquets quand on vit au pays des roses ?" },
    { t: "p", x: "Se méfier, non ; les secouer, oui. L’adulte cherche les fleurs riches en pollen, comme les spirées ou d’autres arbustes à petites fleurs. Une rose de fleuriste, serrée et cueillie en bouton, en offre peu. Un bouquet champêtre ramassé un après-midi de mai est une autre affaire : tapotez les tiges au-dessus d’une feuille blanche, sur la terrasse, avant de remplir le vase." },
    { t: "p", x: "Placez ensuite les fleurs loin du salon à tapis et de l’armoire. Dans une pièce carrelée, un adulte égaré ne trouve rien pour pondre et finit sur la vitre. Quant aux **fleurs séchées**, dépoussiérez-les ou renouvelez-les tous les ans : une composition oubliée sur une poutre devient un garde-manger." },

    { t: "h2", x: "Granges, cours, greniers : lire une maison ancienne comme une larve" },
    { t: "p", x: "Une larve d’anthrène fuit la lumière et le dérangement. Dans un logis de cour, elle dispose de possibilités qu’un appartement n’a pas : un plancher à larges lames, un ancien conduit, un placard pris dans l’épaisseur du mur. Près d’une résidence principale sur dix à Mandres est antérieure à 1919 (Insee), et ces volumes-là se sont ajoutés les uns aux autres." },
    { t: "ul", items: [
      "**Le conduit condamné** : suie, brindilles et plumes s’y accumulent derrière un simple panneau.",
      "**Le grenier à grain** : poussières de céréales dans les joints, acceptées par des espèces voisines.",
      "**La remise attenante** : harnais, bâches, vieux manteaux de travail.",
      "**Le faux plafond** posé sous des poutres : nids anciens que personne n’a revus.",
      "**L’alcôve** : matelas de laine ou de crin, tenture, tapis cloué.",
    ] },
    { t: "p", x: "Dans un pavillon plus récent, la liste se réduit à trois endroits : coffres de volets, trappe de comble, dressing. Le temps gagné se reporte sur le contenu des armoires." },

    { t: "h2", x: "Comment reconnaître la larve sans la confondre ?" },
    { t: "p", x: "Pensez à une minuscule brosse. Elle est trapue, rayée de brun, et ses touffes de poils se dressent en éventail quand on l’approche. Une chenille de mite est pâle et presque nue. Un ver de farine est jaune, dur et brillant. Une jeune punaise de lit est plate, lisse, et marche vite. Si vous hésitez, notre article [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement) réunit des photos." },
    { t: "p", x: "Les mues comptent autant que l’insecte. Légères, elles volent au moindre courant d’air et se rassemblent dans les angles ou contre une plinthe. Un petit tas au même endroit chaque mois désigne le foyer tout proche. **Balayez, datez, attendez** : si le tas se reforme, l’occupant est toujours là." },

    { t: "h2", x: "Notre intervention dans les maisons de Mandres" },
    { t: "p", x: "Un appel au 07 68 07 72 19, quelques photos, une réponse en 5 minutes : le rendez-vous est posé, y compris un dimanche. Sur place, notre **société de désinsectisation** travaille avec une idée simple : on ne traite pas une pièce avant d’avoir compris ce qui la nourrit." },
    { t: "ol", items: [
      "**Dehors** : façade, avant-toit, cheminée et appentis, à la recherche d’un nid ou d’un trou d’envol.",
      "**En hauteur** : grenier, poutres et conduits, aspirateur en main.",
      "**Dans les pièces** : tapis relevés, tiroirs sortis, alcôves dégagées, moquette décollée sur un angle.",
      "**Sur les textiles** : chaleur sèche pour ce qui est robuste, neige carbonique pour le crin, la plume et le vieux cuir.",
      "**Dans les fentes** : produit homologué, posé en filet par un technicien Certibiocide, si l’étendue le justifie.",
      "**Avant de partir** : rebouchage conseillé, consignes d’aération, date du second passage.",
    ] },
    { t: "p", x: "Un matelas de laine infesté pose une question de fond : le regarnir ou le remplacer. Nous donnons notre avis après l’avoir ouvert sur une couture, avec votre accord. Un nid occupé par des oiseaux reste en place jusqu’à leur départ ; nous traitons alors l’intérieur et fixons une date pour la suite." },

    { t: "h2", x: "Sans biocide, avec biocide : la limite que nous fixons" },
    { t: "p", x: "Tant que la larve se trouve sur un objet que l’on peut atteindre, nous n’utilisons aucun produit. Lorsqu’elle vit dans un vide inaccessible, sous un plancher par exemple, la chaleur s’arrête à la surface et le complément se justifie. Autour des ruches, des serres ou d’un bassin, dites-le : les insecticides ne font pas la différence entre un anthrène et un pollinisateur, et rien ne doit être appliqué près des fleurs." },

    { t: "h2", x: "Urgence : des larves dans la chambre de famille, que faire avant demain ?" },
    { t: "p", x: "Isolez la pièce avec une serviette roulée au bas de la porte. Rassemblez les lainages dans un drap noué, sans les secouer dedans. Aspirez, puis lavez au plus chaud ce qui le supporte : la chaleur de la machine et du sèche-linge détruit œufs et larves, confirme l’université du Kentucky. Dormez ailleurs si les poils vous démangent. Un **exterminateur** ne fera rien de plus utile avant le jour : les larves ne bougeront pas cette nuit." },

    { t: "h2", x: "Horticulteurs, gîtes, salles communales : des risques bien différents" },
    { t: "p", x: "Une serre n’a presque rien à craindre, mais le local où l’on range les gants de cuir, les bottes fourrées et les semences mérite un regard. Un gîte rural cumule plaids, peaux décoratives et inoccupation : une **ronde mensuelle** entre deux séjours suffit. Une salle communale garde parfois un rideau de scène en laine, lourd et jamais décroché. Pour chacun, nous rédigeons un devis, un compte rendu et une attestation. Les contrats sont possibles à raison de quatre ou douze visites par an." },

    { t: "h2", x: "Après le traitement : ce que doit montrer chaque saison" },
    { t: "p", x: "**L’hiver** ne prouve rien, sauf dans les pièces chauffées, où les larves continuent de manger. **Au printemps**, comptez les adultes sur les vitres pendant deux semaines : zéro ou un, tout va bien. **En été**, ouvrez les boîtes de lainages une fois. **À l’automne**, contrôlez le grenier avant de fermer la trappe. Après deux printemps calmes, vous pouvez considérer le foyer comme éteint." },
    { t: "p", x: "Ce qui relance l’affaire, dans un village, c’est souvent la remise que l’on vide dans la maison ou l’oiseau qui retrouve son trou. Les étapes et la garantie sont sur la page [service anthrènes](/services/anthrenes). Si votre visiteur bourdonne près du toit, lisez plutôt la page [nid de guêpes à Mandres-les-Roses](/destruction-nid-guepes/mandres-les-roses). Même méthode au bord de l’Yerres, avec la page [anthrènes à Périgny](/anthrenes/perigny)." },
  ],
  faq: [
    { q: "Je cultive des rosiers contre ma façade : dois-je les arracher ?", a: "Surtout pas. Les adultes viendraient de toute façon des jardins voisins et des haies. Taillez simplement les branches qui touchent les fenêtres, posez une moustiquaire sur la chambre la plus exposée et gardez les lainages à l’abri. Traiter les fleurs à l’insecticide tuerait des abeilles sans empêcher une seule larve de grandir dans votre armoire." },
    { q: "Nous transformons une grange en logement à Mandres-les-Roses : quelles précautions prendre ?", a: "Profitez du chantier. Videz tout avant l’isolation, aspirez les entraits et les pannes, retirez les vieux nids de guêpes (jamais ceux d’oiseaux protégés, sans autorisation) et brossez les anciens casiers. Fermez ensuite les jours sous la toiture avec un grillage fin, ventilation comprise. Une visite de notre technicien avant la pose des doublages permet de traiter un foyer encore accessible, ce qui devient compliqué une fois le placo vissé." },
    { q: "Les larves peuvent-elles attaquer les provisions de mon cellier ?", a: "Certaines espèces proches, oui. L’université de Californie signale l’attagène noir dans les grains, les farines et les céréales. Contrôlez les sachets entamés, les fonds de bocaux et les épices anciennes. Jetez ce qui bouge dans un sac fermé, lavez l’étagère, puis passez aux récipients étanches. Des papillons dans la cuisine désigneraient plutôt des mites alimentaires." },
    { q: "Une peau de mouton posée sur un banc est-elle un risque ?", a: "Oui, si elle ne bouge jamais. Elle réunit la laine, le cuir et la poussière. Secouez-la dehors chaque semaine, exposez-la une heure à l’air libre et retournez-la. Au moindre poil qui se détache par touffes, mettez-la dans un sac et montrez-nous le dessous. La cryogénie convient mieux qu’un lavage, qui durcit souvent la peau." },
    { q: "Pourquoi les larves apparaissent-elles alors que la maison était vide tout l’hiver ?", a: "Parce que le calme leur convient. Sans passage, sans aspirateur et sans lumière, elles mangent où elles veulent. Une maison inoccupée garde aussi ses insectes morts sur les rebords. En rouvrant, commencez par un tour complet avec l’aspirateur avant de sortir les couvertures. Puis regardez les tapis : c’est la première chose que l’on foule et la dernière que l’on soulève." },
    { q: "Le mur mitoyen de la cour peut-il laisser passer les anthrènes ?", a: "Une fissure ou un vieux conduit commun peut servir de passage, mais une larve n’a aucune raison de quitter un endroit où elle mange. Le cas typique est un nid partagé, dans une toiture continue. Parlez-en à votre voisin et inspectez les deux greniers le même jour. Un devis commun est possible, avec une facture séparée pour chaque maison." },
    { q: "Peut-on garder les poules près de la maison sans attirer d’anthrènes ?", a: "Oui. Les plumes tombées dans l’enclos se renouvellent et restent exposées aux intempéries, un milieu peu confortable pour les larves. L’intérieur du poulailler demande plus d’attention : raclez les angles, changez la litière et retirez les plumes tassées sous les perchoirs. Évitez surtout de stocker un sac de plumes ou un vieux nichoir dans la buanderie." },
    { q: "Une odeur particulière signale-t-elle les anthrènes ?", a: "Non, aucune que l’on puisse sentir. Une odeur de renfermé vient de l’humidité, et une odeur forte sous un toit évoque plutôt un animal mort ou une latrine de rongeur. Or un cadavre attire justement ces insectes. Si vous percevez quelque chose d’anormal dans le grenier, signalez-le à l’appel : nous viendrons avec le matériel pour l’enlever et désinfecter, sur devis." },
    { q: "Les anthrènes reviennent chaque mois de mai chez nous : est-ce un échec du traitement ?", a: "Pas forcément. À cette période, des adultes nés dehors entrent partout. Faites la différence avec un piège collant sur la vitre et une recherche de mues au sol. Des adultes sans aucune mue signifient de simples visiteurs. Des adultes et des mues fraîches indiquent un foyer actif : appelez-nous, notre garantie d’un an sert précisément à cela." },
    { q: "Quel jour choisir pour une intervention dans une maison avec grenier ?", a: "Un matin, pour profiter de la lumière sous le toit et laisser sécher les textiles l’après-midi. En plein été, évitez la mi-journée : un comble surchauffé devient pénible et la vapeur y est plus difficile à maîtriser. Prévoyez un accès dégagé à la trappe et un escabeau stable. Le calendrier des oiseaux compte aussi, surtout d’avril à août." },
  ],
  sources: [
    { label: "Université de Californie (UC IPM), Carpet Beetles", url: "https://ipm.ucanr.edu/home-and-landscape/carpet-beetles/" },
    { label: "Université du Kentucky, Carpet Beetles", url: "https://entomology.mgcafe.uky.edu/ef601" },
    { label: "Insee, dossier complet, commune de Mandres-les-Roses (94047), données 2023", url: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-94047" },
    { label: "Wikipédia, Anthrenus verbasci", url: "https://fr.wikipedia.org/wiki/Anthrenus_verbasci" },
    { label: "Wikipédia, Mandres-les-Roses", url: "https://fr.wikipedia.org/wiki/Mandres-les-Roses" },
  ],
}

export default x
