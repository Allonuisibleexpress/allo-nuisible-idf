import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Rouvrir un abri resté fermé depuis l'automne : comment s'y prendre ?" },
    { t: 'p', x: "Ouvrez la porte **en grand, en restant dehors**, et attendez une minute avant d'avancer. Un abri fermé pendant des mois a pu être visité par une reine sans que personne ne le remarque. En mars ou en avril, vous ne risquez guère de croiser une colonie complète. En juin ou en juillet, c'est une autre affaire : le nid a eu le temps de grossir derrière la porte." },
    { t: 'ol', items: [
      "**Regardez l'extérieur d'abord** : du va-et-vient par une fente, un nœud du bois ou le haut de la porte annonce un nid à l'intérieur.",
      "**Écoutez** quelques secondes, l'oreille à distance de la cloison.",
      "**Poussez la porte sans la claquer**, puis reculez en gardant le chemin libre derrière vous.",
      "**Levez les yeux avant de baisser la tête** : plafond, dessus de porte, angles du toit.",
      "**Déplacez les objets un par un**, avec des gants, en commençant par ceux de l'entrée.",
    ] },
    { t: 'p', x: "Si vous voyez une boule grise habitée, ressortez calmement et laissez la porte dans la position où elle se trouve. La refermer brusquement secouerait la cloison. Laissez aussi la tondeuse à l'intérieur : aucun outil ne vaut une série de piqûres. Le bon réflexe est de prendre une photo de loin, puis d'appeler une **entreprise de désinsectisation**." },

    { t: 'h2', x: "Bois, bâches, barbecue : où une reine passe-t-elle l'hiver ?" },
    { t: 'p', x: "Une jeune reine cherche un endroit **sec, calme et étroit**. Les universités américaines la signalent sous l'écorce, dans le bois de chauffage, dans la litière de feuilles, dans les murs et dans les greniers. Un abri de jardin offre plusieurs de ces cachettes à la fois. À ce stade, elle est seule et engourdie. Elle n'a ni nid ni ouvrières à défendre." },
    { t: 'p', x: "Prenez donc des **gants épais** pour rentrer des bûches entre novembre et avril. Secouez chaque bûche dehors avant de la poser près du poêle, car la chaleur réveille vite l'insecte. Une grosse guêpe qui vole dans le salon en janvier vient souvent de là. Attrapez-la sous un verre, sans la prendre dans la main." },
    { t: 'img', src: '/blog/reine-guepe-germanique-entree-nid.jpg', alt: "Tête jaune et noire d'une reine de guêpe germanique qui apparaît à l'entrée ronde d'un petit nid gris", legende: "Une **reine de guêpe germanique** à la porte de son premier nid. Au début, elle fait tout : construire, chasser, nourrir les larves.", credit: 'Frank Hornig', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Queen_of_vespula_germanica.jpg' },
    { t: 'p', x: "Pensez également à ce qui reste immobile longtemps : salon de jardin empilé, bâche pliée, arrosoir retourné, jouets, casque de vélo, boîte aux lettres du portail. Les **polistes**, ces guêpes fines au nid sans enveloppe, apprécient aussi l'intérieur des barbecues. Avant le premier repas dehors, soulevez le couvercle à bout de bras et regardez dessous, avant d'allumer le feu." },

    { t: 'h2', x: "Quel contrôle faire dans l'abri, de mars à l'hiver ?" },
    { t: 'p', x: "Une visite courte et régulière vaut mieux qu'un grand rangement annuel. L'administration de l'environnement à Bruxelles conseille d'**inspecter les lieux régulièrement dès le printemps** pour repérer un début de nid. Dans un abri, comptez deux minutes : la porte, le plafond, les angles, puis le tour extérieur. Notez la date sur un papier punaisé à l'entrée, surtout si plusieurs personnes utilisent les outils." },
    { t: 'table', head: ["Période", "Ce que vous pouvez trouver", "Rythme conseillé"], rows: [
      ["Mars", "Vieux nid sec, reine encore cachée", "Grand rangement avec des gants"],
      ["Avril et mai", "Quelques alvéoles, une reine seule", "Un coup d'œil par semaine"],
      ["Juin", "Petite boule, premières ouvrières", "Un coup d'œil par semaine"],
      ["Juillet à septembre", "Colonie nombreuse et nerveuse", "Regarder avant chaque entrée"],
      ["Octobre et novembre", "Colonie en déclin, jeunes reines", "Prudence jusqu'au vrai froid"],
      ["Décembre à février", "Nid vide, reines au repos", "Fermer fentes et trous"],
    ] },
    { t: 'p', x: "Un nid trouvé en mai paraît ridicule, et beaucoup de gens décident de le laisser. Ce même nid deviendra un vrai problème en **août ou en septembre**, au moment où les ouvrières sont les plus agressives. Agir tôt demande moins de travail et expose moins de monde. Pour choisir la conduite à tenir selon la taille du nid, lisez [que faire face à un nid de guêpes](/blog/nid-de-guepes-que-faire)." },

    { t: 'h3', x: "Boule grise, tubes de boue ou alvéoles nues : qui a construit ça ?" },
    { t: 'p', x: "Tout ce qui pend dans un abri n'annonce pas une colonie. Certaines guêpes vivent seules et ne défendent pas leur nid : celles qui **maçonnent des tubes de boue** en font partie. Avant de vous inquiéter, regardez la matière, la forme et le trafic. Une photo nette prise depuis l'entrée permet souvent de trancher sans déplacement." },
    { t: 'table', head: ["Ce que vous voyez", "Qui, le plus souvent", "Que faire"], rows: [
      ["Boule de papier gris, un trou, du trafic", "Guêpes en colonie", "Sortir et appeler"],
      ["Boule de papier, aucun vol depuis l'hiver", "Vieux nid", "Vérifier, puis retirer"],
      ["Alvéoles à l'air libre sur une tige", "Polistes", "Garder ses distances, montrer une photo"],
      ["Petits tubes de terre sèche au mur", "Guêpe solitaire", "Laisser finir la saison"],
      ["Insectes bruns et velus en nombre", "Abeilles à miel", "Joindre un apiculteur"],
      ["Boule claire, gros insecte sombre", "Frelon", "Reculer et demander un avis"],
    ] },
    { t: 'p', x: "Le dernier cas demande une attention particulière, parce que le frelon asiatique commence lui aussi par un petit nid abrité, au printemps, parfois dans une cabane ou sous un auvent. Notre comparatif [nid de guêpes ou de frelons](/blog/nid-guepes-ou-frelons-reconnaitre) montre les différences. Ne vous approchez pas pour vérifier la couleur des pattes." },

    { t: 'h2', x: "Enfants, chien, tondeuse : quelles règles autour de l'abri ?" },
    { t: 'p', x: "Tant que le nid est actif, l'abri est **interdit à tout le monde**, y compris « juste pour attraper le ballon ». Beaucoup de piqûres arrivent quand des enfants jouent près d'un nid que personne n'avait vu. Tendez une corde ou un ruban à plusieurs mètres et montrez-leur la limite. Expliquez aussi pourquoi on ne lance rien dessus : une guêpe écrasée libère une odeur d'alerte pour les autres." },
    { t: 'p', x: "Le chien, lui, ne lira pas le ruban. Gardez-le en laisse de ce côté du jardin, ou fermez l'accès, car il fouille volontiers sous un plancher. Reportez la **tonte et la taille de haie** le long de la cabane : les vibrations dérangent la colonie. Déplacez enfin la table de repas, les gamelles et la poubelle, qui attirent les ouvrières." },
    { t: 'p', x: "En cas de piqûre, surveillez la personne. Une gêne pour respirer, un gonflement du visage, un malaise ou une piqûre dans la bouche imposent d'appeler le **15** sans attendre. Notre article sur la [piqûre de guêpe ou de frelon](/blog/piqure-guepe-frelon-que-faire) détaille les signes. Dans une école ou une crèche, prévenez aussi la direction et fermez la cour concernée ; nos pages [écoles](/professionnels/ecoles) et [crèches](/professionnels/creches) expliquent l'organisation." },

    { t: 'h2', x: "Comment décrocher et jeter un vieux nid ?" },
    { t: 'p', x: "Assurez-vous d'abord qu'il est **mort**. Un nid abandonné ne montre aucun vol par une belle journée douce, ni au printemps ni en fin d'hiver. Le silence d'un matin froid ne prouve rien. S'il a reçu un traitement, suivez les consignes laissées par le technicien, ou laissez-le s'en charger : il connaît le produit employé et emporte le nid quand c'est prévu." },
    { t: 'img', src: '/blog/nid-guepes-boule-papier-poutre-grenier.jpg', alt: "Petit nid de guêpes abandonné vu de dessous, boule de papier gris rayé avec un trou rond, fixée à du bois", legende: "Un nid de **l'été précédent**, resté accroché sous un toit. Le papier est sec, l'entrée est vide : il peut être retiré.", credit: 'NobbiP', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Nest_von_Langkopfwespen,_Dolichovespula_sp_5136.jpg' },
    { t: 'p', x: "Pour un petit nid à portée de main, mettez des **gants, un masque et des lunettes**. Tenez un sac ouvert dessous, détachez la base avec une spatule, fermez le sac aussitôt et jetez-le avec les ordures ménagères. Brossez ensuite les restes collés au plafond. Ne le faites pas en équilibre sur une chaise. Si le nid dépasse la taille du sac ou se trouve en hauteur, demandez de l'aide." },
    { t: 'p', x: "Pourquoi se donner cette peine, puisqu'il est vide ? Parce qu'il attire ensuite d'autres habitants. Les **souris** peuvent s'en servir d'abri, et de petits coléoptères mangent les larves mortes. Dans une cabane où dorment des coussins, un tapis ou des vêtements de travail, ces insectes trouvent vite une deuxième adresse. Voyez notre guide sur [l'origine des anthrènes](/blog/anthrenes-origine-traitement)." },
    { t: 'callout', tone: 'warn', title: "Toit ondulé gris : attention à l'amiante", x: "Les plaques de fibrociment posées avant l'interdiction de **1997** peuvent contenir de l'amiante, y compris sur un garage ou un abri. Si le nid est collé dessous, ne grattez pas, ne percez pas et ne brossez pas la plaque. Dites-le dès l'appel." },

    { t: 'h2', x: "Comment décourager une reine de choisir votre abri ?" },
    { t: 'p', x: "Une reine entre par ce qui reste ouvert **au premier jour doux**. Agissez donc avant avril. Rebouchez les nœuds tombés du bois, posez un joint de brosse en haut et en bas de la porte, et tendez une grille fine derrière les aérations. La grille compte : une cabane sans air prend l'humidité et abîme vos outils. Réparez aussi le carreau fendu que tout le monde contourne depuis deux ans." },
    { t: 'p', x: "Ensuite, dérangez les lieux. Un abri ouvert chaque semaine, balayé, avec un plafond dégagé, laisse voir un début de nid dès les **premières cellules**. Écartez le tas de bois de la cloison et ne gardez à l'intérieur que les bûches de la semaine. Évitez de suspendre des sacs ou des toiles au plafond, car ils cachent justement les angles à surveiller." },
    { t: 'p', x: "Aucune de ces mesures n'empêche à coup sûr une installation. Si une colonie s'est déjà formée, un technicien certifié la traite puis vous indique quand rouvrir. Chez Allo Nuisible IDF, le devis est gratuit, la destruction d'un nid de guêpes commence **dès 89 € TTC** et elle est garantie trois mois. Consultez nos [tarifs guêpes et frelons](/tarifs/guepes-frelons), la page [nid de guêpes en Seine-et-Marne](/destruction-nid-guepes/seine-et-marne) ou celle de [Pontault-Combault](/destruction-nid-guepes/pontault-combault)." },
  ],
  faq: [
    { q: "J'ai trouvé une seule guêpe endormie dans mon bois, que faire ?", a: "C'est probablement une reine qui passe l'hiver. Elle peut piquer si on la serre, alors ne la prenez pas à main nue. Gardez la bûche dehors, loin du chauffage. Cette guêpe isolée ne signifie pas qu'un nid actif se trouve dans la pile de bois." },
    { q: "Puis-je brûler un vieux nid de guêpes ?", a: "Non, évitez toute flamme. Le papier du nid s'embrase très vite, à côté de planches sèches, de peinture ou d'essence de tondeuse. Le sac fermé suffit pour un petit nid mort. Pour un grand nid ou un nid traité, posez la question au technicien." },
    { q: "Un nid vide attire-t-il de nouvelles guêpes ?", a: "La colonie suivante construit presque toujours un nouveau nid. En revanche, l'endroit reste intéressant : il est sec, sombre et facile d'accès. Retirer le vieux nid ne protège donc pas l'abri à lui seul. Il faut surtout fermer les passages et regarder le plafond au printemps." },
    { q: "Un diffuseur ou un faux nid éloigne-t-il les reines ?", a: "Nous n'avons trouvé aucune preuve solide dans les sources universitaires consultées pour cet article. Ne comptez pas dessus pour protéger une cabane où jouent des enfants. Une porte bien jointe et un contrôle chaque semaine au printemps sont des mesures simples et vérifiables." },
    { q: "Le nid est sous le plancher de l'abri, est-ce possible ?", a: "Oui. La guêpe commune et la guêpe germanique nichent aussi dans le sol, et un plancher surélevé leur donne un toit. Vous verrez alors les insectes passer au ras de l'herbe. Ne versez rien dans le trou et ne tapez pas sur les planches avant la visite du technicien." },
    { q: "Peut-on garder les outils qui étaient près du nid ?", a: "Oui, une fois la colonie morte et le délai donné par le technicien écoulé. Essuyez les manches avec un chiffon humide, en portant des gants. Lavez à part les tissus, les coussins et les jouets d'enfant. Demandez conseil avant de remettre en service une gamelle ou un récipient alimentaire." },
    { q: "Mon abri est collé à celui du voisin, qui doit agir ?", a: "Cherchez ensemble par quel côté passent les guêpes, sans toucher aux cloisons. Celui qui héberge le nid fait en général intervenir la société. Si l'accès se fait par l'autre jardin, mettez-vous d'accord avant le rendez-vous, pour que le technicien puisse entrer dès son arrivée." },
  ],
  sources: [
    { label: "Bruxelles Environnement : fiche sur les guêpes", url: 'https://document.environnement.brussels/opac_css/elecfile/IF%20Biodiversite%20guepe%20FR' },
    { label: "Université d'État de Pennsylvanie : guêpes et autres insectes piqueurs", url: 'https://extension.psu.edu/getting-rid-of-paper-wasps-yellowjackets-and-other-stinging-insects' },
    { label: "Université de l'Illinois : la vie des guêpes et l'hiver des reines", url: 'https://extension.illinois.edu/blogs/good-growing/2018-09-05-yellowjackets' },
    { label: "Université du Kentucky : guêpes dans les abris, granges et barbecues", url: 'https://entomology.ca.uky.edu/ef620' },
    { label: "Université du Vermont : gestion des guêpes et des frelons", url: 'https://uvm.edu/d10-files/documents/2024-10/waspsandhornetmanagement2023.pdf' },
    { label: "Université du Nebraska : guêpes, période d'agressivité", url: 'https://hles.unl.edu/insects/urban-entomology/wasps/' },
    { label: "Ministère de la Transition écologique : bricolage et amiante", url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/dgaln_plaquette_bricolage_amiante_decembre_2018_0.pdf' },
  ],
}

export default complement
