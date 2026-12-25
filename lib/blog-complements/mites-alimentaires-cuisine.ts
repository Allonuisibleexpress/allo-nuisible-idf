import type { ComplementArticle } from './types'
// Suite de l'article « mites alimentaires dans la cuisine » (25/12/2026) : espèces, calendrier de surveillance, lecture du piège, froid et chaleur, cachettes, trichogrammes, professionnels.
// Sources ouvertes et lues le 25/12/2026 : universités du Kentucky et de Californie (UC IPM), Office fédéral suisse de l'environnement, règlement (CE) 852/2004, Wikipédia (pyrale de la farine, trichogramme, pyrale des fruits secs).

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Quelle mite alimentaire avez-vous ? Trois papillons, trois enquêtes" },
    { t: 'p', x: "La pyrale des fruits secs est la plus connue, mais **elle n'est pas seule**. Deux autres petits papillons vivent dans les réserves, et chacun a ses aliments préférés. Mettre le bon nom sur le vôtre fait gagner du temps : vous ouvrez d'abord les paquets les plus suspects au lieu de vider six placards au hasard. Attrapez-en un sous un verre et regardez ses ailes au repos." },
    { t: 'table', head: ["Papillon", "Ailes au repos", "Où chercher en premier", "Durée d'une génération"], rows: [
      ["Pyrale des fruits secs", "Base claire, bout cuivré", "Farine complète, noix, fruits secs, chocolat, graines", "Dès 25 jours au chaud"],
      ["Pyrale de la farine", "Grises, zigzags et points noirs", "Farine, semoule, flocons, pâtes, biscuits", "5 à 7 semaines par temps chaud"],
      ["Alucite des céréales", "Jaune-brun pâle, étroites", "Grains entiers, maïs décoratif, bouquets de blé", "Environ 6 semaines"],
    ] },
    { t: 'img', src: "/blog/pyrale-de-la-farine-ephestia.jpg", alt: "Pyrale de la farine au repos, papillon gris à fines lignes sombres en zigzag", legende: "La **pyrale de la farine**, grise avec des dessins en zigzag. Elle est un peu plus grande que la pyrale des fruits secs et n'a pas de partie cuivrée.", credit: "xpda", licence: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Ephestia_kuehniella_P1560151a.jpg" },
    { t: 'p', x: "La **pyrale de la farine** est l'habituée des moulins et des boulangeries. Une femelle pond couramment 200 à 300 œufs. Sa chenille, longue de 15 à 20 mm, est une marcheuse étonnante : on lui attribue des trajets allant jusqu'à **40 mètres**, plutôt vers le haut. Si vous habitez au-dessus d'un fournil, ce chiffre mérite d'être retenu avant de vider vos placards pour la troisième fois." },
    { t: 'p', x: "L'**alucite** réserve une autre surprise. Sa chenille grandit à l'intérieur d'un grain entier. Son garde-manger n'est donc pas toujours un aliment : épi de maïs décoratif, gerbe de blé achetée au marché, bouillotte sèche remplie de grains. Pensez aux objets de la cuisine et du salon, pas seulement aux boîtes." },
    { t: 'h3', x: "Et si l'insecte ne vole pas en zigzag, mais marche ?" },
    { t: 'p', x: "Alors ce n'est sans doute pas une mite. Le **tribolion**, brun-rouge et brillant, mesure de 3 à 4 mm et vit dans la farine sans tisser aucune toile. Une génération prend environ sept semaines et l'adulte peut vivre un an ou plus : la patience ne suffira pas. La méthode de tri est la même que pour les mites, mais le piège à papillons ne le verra jamais." },
    { t: 'img', src: "/blog/tribolion-rouge-de-la-farine.jpg", alt: "Tribolion rouge de la farine, coléoptère brun brillant et allongé, sur des céréales broyées", legende: "Le **tribolion rouge de la farine**. Pas de fils, pas de papillon : juste de petits coléoptères brillants dans la farine ou les céréales.", credit: "CSIRO", licence: "CC BY 3.0", page: "https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_208_A_Grain_Pest_Triboleum_crstanium.jpg" },

    { t: 'h2', x: "Combien de temps surveiller après le grand tri ? Le calendrier sur 8 semaines" },
    { t: 'p', x: "Deux mois, parce que **les œufs et les cocons oubliés ne se voient pas le jour du ménage**. Dans une maison chauffée, un cycle complet dure souvent une cinquantaine de jours. Voir un papillon la semaine suivante n'est donc pas un échec : il sortait probablement d'un cocon déjà en place. Voir de nouvelles larves au bout de six semaines, en revanche, veut dire qu'une source vous a échappé." },
    { t: 'table', head: ["Moment", "Ce que vous pouvez voir", "Ce que vous faites"], rows: [
      ["Jours 1 à 3", "Papillons dérangés par le rangement", "Les attraper, vider l'aspirateur dehors"],
      ["Semaine 1", "Quelques adultes, une larve au plafond", "Inspecter le haut des murs avec une lampe"],
      ["Semaines 2 et 3", "Adultes de plus en plus rares", "Relever le piège, noter le chiffre et la date"],
      ["Semaine 4", "Rien, ou un adulte isolé", "Rouvrir chaque bocal et regarder la surface"],
      ["Semaines 5 et 6", "Le moment de vérité : nouvelles larves ou non", "Si larves, reprendre l'enquête hors de la cuisine"],
      ["Semaines 7 et 8", "Plus rien", "Dernier contrôle, puis retour à la vie normale"],
    ] },
    { t: 'p', x: "Tenez un carnet, même sommaire : une date, un nombre, un endroit. Trois papillons lundi, un vendredi, zéro la semaine suivante, c'est une courbe qui descend. Deux, puis quatre, puis sept, c'en est une autre. Ce relevé vaut mieux qu'une impression, et c'est la première chose qu'un **technicien** vous demandera s'il doit intervenir." },

    { t: 'h2', x: "Votre piège à mites est vide, ou plein : que veut-il dire ?" },
    { t: 'p', x: "Un piège à phéromones est un **thermomètre, pas un médicament**. Il diffuse l'odeur d'une femelle et colle les mâles attirés. Les femelles, elles, continuent de pondre. Un piège plein vous dit que des papillons sont là ; il ne dit ni combien, ni d'où ils viennent." },
    { t: 'ul', items: [
      "**Un seul papillon.** L'Office suisse de l'environnement est clair : une capture unique ne suffit pas à déclarer une infestation. Il a pu entrer par la fenêtre.",
      "**Plusieurs par semaine, au même endroit.** Le foyer est proche. Déplacez le piège d'une pièce à l'autre et comparez.",
      "**Zéro, alors que vous voyez des insectes.** Vérifiez la date du piège, puis l'identité de l'animal. La phéromone de la pyrale n'intéresse pas les coléoptères.",
      "**Beaucoup dès le premier soir, fenêtre ouverte.** Vous attirez peut-être ceux du dehors. Fermez, et recommencez.",
    ] },
    { t: 'p', x: "Regardez-le **une fois par semaine** et remplacez-le tous les trois mois environ : au-delà, l'odeur s'épuise et le vide ne prouve plus rien. Posez-le **près de l'ancien foyer**, comme le conseille l'université de Californie, loin des plaques de cuisson, et gardez les fenêtres fermées ou équipées d'une moustiquaire les premiers soirs. Changez-le de place seulement après avoir noté le résultat de la semaine." },
    { t: 'img', src: "/blog/pyrale-adulte-sur-cereales.jpg", alt: "Pyrale des fruits secs adulte posée sur des flocons de céréales, ailes cuivrées au bout", legende: "Une **pyrale adulte** sur des céréales. Le papillon ne mange pas vos réserves : il annonce seulement que des larves y ont grandi.", credit: "USDAgov", licence: "Domaine public", page: "https://commons.wikimedia.org/wiki/File:K10313-2_(8412886930).jpg" },

    { t: 'h2', x: "Froid ou chaleur : comment sauver les aliments qui semblent sains ?" },
    { t: 'p', x: "Après une infestation, tout ce qui reste au placard est suspect sans être perdu. Deux traitements physiques permettent de garder ces réserves : **le congélateur ou le four**. Ils concernent seulement les produits propres en apparence. Un paquet déjà habité part dehors, car le froid tue les insectes sans retirer ce qu'ils ont laissé." },
    { t: 'table', head: ["Aliment", "Méthode conseillée", "Durée", "Attention à"], rows: [
      ["Farine, semoule", "Congélateur à moins 18 °C", "Une semaine", "La chaleur abîme ses qualités pour le pain"],
      ["Riz, pâtes, lentilles", "Congélateur ou four à 60 °C", "Une semaine, ou 30 minutes", "Étaler en couche fine dans le four"],
      ["Noix, amandes", "Congélateur", "Une semaine", "Le four les grille vite"],
      ["Épices, thé, tisanes", "Congélateur, dans un sac bien fermé", "Une semaine", "L'arôme part à la chaleur"],
      ["Graines à semer", "Aucune des deux sans vérifier", "Selon la variété", "La chaleur peut tuer la graine"],
      ["Croquettes", "Congélateur, par petits sacs", "Une semaine", "Demander au fabricant en cas de doute"],
    ] },
    { t: 'p', x: "Le chiffre vise **le cœur du paquet**, pas l'air du congélateur. Un sac de cinq kilos met longtemps à refroidir. Divisez-le en sachets plats d'un kilo, espacez-les, et comptez la semaine à partir du lendemain. Le compartiment à glaçons d'un petit réfrigérateur, souvent moins froid, ne convient pas : vérifiez avec un thermomètre avant de vous y fier." },
    { t: 'p', x: "Le réfrigérateur n'est pas un traitement, mais une bonne garde. L'université de Californie conseille d'y placer, ou de mettre au congélateur, les produits que l'on compte garder **plusieurs mois**. C'est la meilleure place pour la farine de châtaigne, le germe de blé ou la poudre d'amande que l'on n'ouvre que deux fois par an." },

    { t: 'h2', x: "Le foyer reste introuvable ? Les huit cachettes hors des placards" },
    { t: 'p', x: "Quand la cuisine est propre et que les papillons reviennent, **la source est ailleurs**. La règle à retenir : tout objet qui contient une graine, une farine, un fruit sec ou une épice peut nourrir des larves, même s'il ne ressemble pas à de la nourriture. Faites le tour du logement avec cette liste." },
    { t: 'ul', items: [
      "**Bouillottes et coussins** garnis de blé, de riz ou de noyaux.",
      "**Décorations** en maïs, épis séchés, couronnes, pâte à sel, colliers de pâtes des enfants.",
      "**Appâts pour rongeurs** oubliés derrière un meuble : ils sont faits de céréales.",
      "**Nid de souris** avec sa réserve de graines, dans un doublage ou sous une baignoire.",
      "**Sacs de graines** pour oiseaux, au garage, sur le balcon ou dans la cave.",
      "**Machine à pain, moulin et robot**, dont les recoins gardent une pincée de farine.",
      "**Cartable, poussette et sac de sport**, avec un biscuit écrasé au fond.",
      "**Cadeaux gourmands** gardés sur une étagère du salon, jamais déballés.",
    ] },
    { t: 'p', x: "La quatrième ligne surprend, et elle compte. Une souris stocke des graines là où vous ne regardez jamais, et des insectes s'y installent. Si vous trouvez aussi de petites crottes sombres en forme de grain de riz, traitez **les deux problèmes ensemble**, sinon l'un nourrira l'autre. Notre dossier [souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire) détaille les premiers gestes." },
    { t: 'img', src: "/blog/larve-pyrale-tete-brune.jpg", alt: "Larve de pyrale des fruits secs, corps crème et tête brune, sur une surface sombre", legende: "Une **larve prête à se transformer** a quitté sa nourriture. En trouver une loin de la cuisine n'indique pas le foyer, seulement son existence.", credit: "Fvukajlovic", licence: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Plodia_interpunctella_larva_FV.jpg" },
    { t: 'p', x: "Ne vous fiez donc pas à l'endroit où vous trouvez une larve. Pour remonter à la source, cherchez plutôt **la densité** : là où les toiles, les peaux vides et les petites larves se côtoient, vous y êtes. Une grosse larve seule sur un mur blanc, à cinq mètres de tout aliment, est une voyageuse. Il arrive même qu'elle tisse son cocon dans un vêtement, sans jamais en manger la laine." },
    { t: 'p', x: "Un paquet **neuf et encore soudé** peut aussi être la source, contre toute attente. Ce cas a ses propres règles, avec un remboursement possible : nous l'avons traité à part, dans [mite alimentaire dans un paquet fermé](/blog/mite-alimentaire-paquet-ferme)." },

    { t: 'h2', x: "Trichogrammes, terre de diatomée, sèche-cheveux : que valent ces solutions ?" },
    { t: 'p', x: "Aucune ne remplace le tri, mais certaines **complètent bien** le travail. Elles visent les fentes et les œufs que l'éponge n'atteint pas. Voici ce que l'on peut en attendre, et leurs limites." },
    { t: 'h3', x: "Les trichogrammes : des guêpes de moins d'un millimètre" },
    { t: 'p', x: "Ces insectes minuscules pondent **dans les œufs** d'autres insectes. L'œuf parasité ne donne pas de chenille. Vendus sur de petites cartes, ils cherchent des œufs, et rien d'autre dans la cuisine. Leur limite est logique : ils n'agissent ni sur les larves, ni sur les cocons, ni sur les papillons déjà là. Une seule carte posée une seule fois laissera donc passer une partie de la génération suivante. Suivez le rythme indiqué par le fournisseur, et n'utilisez aucun insecticide en même temps." },
    { t: 'h3', x: "La terre de diatomée et le talc : dans les fentes, jamais près des aliments" },
    { t: 'p', x: "L'Office suisse de l'environnement cite ces deux poudres. Elles **dessèchent** l'insecte qui les traverse. Une très fine couche au fond d'une fente, derrière une plinthe ou sous un meuble bas suffit ; un tas visible ne sert à rien. L'endroit doit rester sec, sinon l'effet disparaît. Portez un masque pour l'appliquer, évitez les courants d'air, et tenez enfants et animaux à l'écart." },
    { t: 'h3', x: "Le sèche-cheveux dans les trous de taquets" },
    { t: 'p', x: "L'idée fait sourire, elle est pourtant recommandée par le même office. L'air chaud, à pleine puissance, chauffe les **fentes et les angles** où les larves se logent. Passez lentement, puis aspirez. Gardez vos distances avec les plastiques, les colles et les fils électriques, et ne laissez jamais l'appareil posé en marche. Sur une cuisine entière, la vapeur sèche d'un professionnel fait le même travail de façon plus régulière." },
    { t: 'callout', tone: 'info', title: "Une méthode écologique, mais au sens strict", x: "Nous employons le mot **écologique** pour une seule raison : tri, froid, chaleur, aspiration et trichogrammes n'emploient **aucun produit biocide**. Cela ne veut pas dire que tout est permis : une poudre s'inhale, un four brûle. D'autres exemples sur la page [traitements sans produit chimique](/services/traitements-sans-produit-chimique)." },

    { t: 'h2', x: "Restaurant, épicerie, école : quand une mite devient une urgence" },
    { t: 'p', x: "Dans un logement, une mite est une gêne. Dans une cuisine professionnelle, c'est **un point de contrôle**. Le règlement européen 852/2004 demande des méthodes adéquates pour lutter contre les organismes nuisibles là où l'on prépare, manipule ou stocke des aliments. Un exploitant doit donc pouvoir montrer ce qu'il surveille et ce qu'il fait quand il trouve quelque chose." },
    { t: 'ul', items: [
      "**À la livraison.** Ouvrir un sac par lot, inspecter les coutures, refuser ce qui est percé.",
      "**En réserve.** Rien au sol, un passage libre le long des murs, le plus ancien toujours devant.",
      "**Aux points de poussière.** Dessous de pétrin, trémies, chariots, gaines de ventilation : la farine déposée nourrit une colonie sans qu'aucun sac soit touché.",
      "**Au registre.** Pièges numérotés, relevés datés, actions notées, rapports d'intervention classés.",
    ] },
    { t: 'p', x: "Une **entreprise de désinsectisation** peut prendre ce suivi en charge avec un passage ponctuel, trimestriel ou mensuel, toujours sur devis. Nos pages pour les [restaurants](/professionnels/restaurants), les [écoles](/professionnels/ecoles) et les [crèches](/professionnels/creches) décrivent l'organisation, et le [plan de lutte](/blog/restaurant-plan-lutte-nuisibles) montre quels documents garder. En cas d'urgence avant un service, appelez : nous répondons jour et nuit, sans majoration." },

    { t: 'h2', x: "Quand appeler un exterminateur pour des mites alimentaires ?" },
    { t: 'p', x: "Quand **un tri complet et huit semaines de suivi** n'ont pas suffi, ou plus tôt si plusieurs pièces sont touchées. L'Office suisse de l'environnement le résume bien : les moyens non chimiques suffisent en général, et l'aide d'un expert se justifie quand l'infestation est très importante. Nous préférons vous le dire avant de vous vendre un traitement dont vous n'avez pas besoin." },
    { t: 'p', x: "Lors du passage, le technicien commence par votre relevé et par les pièces où vous avez vu des larves. Il démonte ce qui se démonte sans dégât : plinthes de cuisine, tiroirs, taquets. Nous proposons ensuite l'aspiration des cocons, la **vapeur sèche** dans les fentes, et un insecticide professionnel ciblé seulement si la situation l'exige, aliments et vaisselle retirés. Vous recevez les consignes de remise en place et une attestation." },
    { t: 'p', x: "Le traitement démarre **à partir de 120 € TTC** pour un particulier, devis gratuit avant intervention, avec une garantie d'un an. Allo Nuisible IDF, société de désinsectisation installée à Saint-Maurice, se déplace dans toute l'Île-de-France, sept jours sur sept, au 07 68 07 72 19. Le détail de la prestation est sur la page [désinfection et désinsectisation](/services/desinfection), et vous pouvez lire [les avis de nos clients](/avis) avant de décider." },
    { t: 'callout', tone: 'ok', title: "Préparez l'appel en deux minutes", x: "Notez depuis quand vous voyez des papillons, dans quelles pièces, ce que vous avez déjà jeté, et si un voisin a le même souci. Ajoutez **une photo nette** de l'insecte. Avec ces éléments, le technicien sait déjà par où commencer." },
  ],
  faq: [
    { q: "Les mites alimentaires vivent-elles aussi en hiver ?", a: "Oui, dans un logement chauffé. Le froid extérieur arrête celles du dehors, pas celles d'un placard à 20 °C. Leur développement ralentit seulement dans une réserve ou une cave fraîche, puis repart quand la température remonte." },
    { q: "Faut-il traiter toutes les pièces si je vois un papillon dans la chambre ?", a: "Non. Un adulte vole d'une pièce à l'autre et vient souvent à la lumière. Vérifiez qu'il ne s'agit pas d'une mite des vêtements, cherchez un aliment ou une décoration en graines dans la pièce, et gardez vos efforts pour le vrai foyer." },
    { q: "Un placard doit-il rester vide après le nettoyage ?", a: "Ce n'est pas obligatoire s'il est aspiré, lavé et bien sec. Laissez-le ouvert une journée pour qu'il sèche, puis remettez uniquement des contenants fermés. Des boîtes transparentes permettent de repérer un problème sans rien ouvrir." },
    { q: "Peut-on poser du papier au fond des étagères ?", a: "Mieux vaut s'en passer. Les larves se glissent dessous et y tissent leur cocon à l'abri du regard. Une étagère nue et lisse s'essuie en dix secondes et ne cache rien." },
    { q: "Les mites peuvent-elles s'installer dans un four ou un grille-pain ?", a: "Elles y trouvent des miettes et des recoins calmes si l'appareil sert peu. Débranchez-le, laissez-le refroidir, videz le ramasse-miettes et aspirez les fentes. N'y vaporisez aucun produit." },
    { q: "Une moustiquaire à la fenêtre est-elle utile ?", a: "Oui, en complément, surtout à la belle saison et près d'un commerce alimentaire. Elle limite l'entrée des adultes attirés par la lumière. Elle ne change rien à un foyer déjà installé dans vos réserves." },
    { q: "Combien de temps une pyrale adulte peut-elle vivre sans manger ?", a: "L'adulte ne touche pas à vos provisions et vit surtout pour se reproduire, pendant une courte période. L'affamer ne sert donc à rien. Il faut retirer la nourriture des larves, car ce sont elles qui en dépendent." },
    { q: "Puis-je garder un robot pâtissier qui a contenu des larves ?", a: "Oui. Débranchez-le, retirez les pièces amovibles et lavez-les. Aspirez la base et les aérations au pinceau, puis laissez sécher. Faites fonctionner l'appareil à vide avant de réutiliser de la farine." },
    { q: "Dois-je prévenir mes voisins ou le syndic ?", a: "Prévenez-les si vous trouvez des larves dans une gaine, un couloir ou un local commun, ou si plusieurs logements voient des papillons. Un message simple, avec une photo, évite que chacun traite seul de son côté." },
    { q: "Votre garantie joue-t-elle si je rapporte un nouveau paquet infesté ?", a: "La garantie concerne le traitement réalisé et suppose que les consignes de stockage soient suivies. Une nouvelle introduction n'est pas la même situation. Appelez-nous avant de jeter quoi que ce soit : le technicien vérifie avec vous d'où repart le problème." },
  ],
  sources: [
    { label: "Université du Kentucky, insectes des placards et des denrées sèches (Entfact-612)", url: "https://entomology.ca.uky.edu/ef612" },
    { label: "Université de Californie (UC IPM), ravageurs des placards et pièges à phéromones", url: "https://ipm.ucanr.edu/PMG/PESTNOTES/pn7452.html" },
    { label: "Office fédéral suisse de l'environnement, ravageurs des denrées stockées", url: "https://www.bafu.admin.ch/fr/autres-ravageurs-des-denrees-stockees" },
    { label: "Wikipédia, pyrale de la farine (Ephestia kuehniella)", url: "https://fr.wikipedia.org/wiki/Ephestia_kuehniella" },
    { label: "Wikipédia, Plodia interpunctella (durées de développement)", url: "https://en.wikipedia.org/wiki/Plodia_interpunctella" },
    { label: "Wikipédia, trichogrammes", url: "https://en.wikipedia.org/wiki/Trichogramma" },
    { label: "Règlement (CE) 852/2004, hygiène des denrées alimentaires, annexe II", url: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:02004R0852-20210324" },
  ],
}

export default complement
