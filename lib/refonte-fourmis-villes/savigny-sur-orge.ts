// Fourmis à Savigny-sur-Orge (91600), refonte du 23/12/2026. Fil de la page : ce que l’on peut faire soi-même (joint, taille, bois) et ce
// qui demande un technicien (espèce, appât, reine). Ville de propriétaires et de maisons gardées longtemps. Faits : geo.api (91589),
// Insee RP 2023 (17 656 logements, 8 833 maisons, 8 632 appartements, 62,4 % de propriétaires installés depuis 20,2 ans en moyenne,
// 38,0 % de 1946 à 1970), article Wikipédia (coteaux, plateau, Orge, Yvette, quartiers, sous-sol).
// Limitrophes avec page fourmis : Athis-Mons et Viry-Châtillon. Photos différentes de celles de la page souris.
// Écartés : fréquence du marché, pénalité SRU, personnes, « ville-dortoir », noms d’établissements scolaires.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('91589', 'Savigny-sur-Orge')
const WIKI_VILLE = wiki('Savigny-sur-Orge', 'coteaux et plateau, Orge et Yvette, quartiers, anciens vignobles, sous-sol, communes limitrophes')
const INSEE_SAV = { label: 'Insee, dossier complet, Savigny-sur-Orge (91589) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91589' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Refaire un joint, tailler une glycine, changer une planche : à Savigny-sur-Orge, ville de maisons et de propriétaires, on a l’habitude de s’occuper de chez soi. Contre les fourmis, ces gestes comptent vraiment. Il en reste trois que le bricolage ne remplace pas : nommer l’espèce, choisir l’appât, atteindre la reine. Partageons-nous le travail.',
  societe: {
    titre: 'Société de désinsectisation à Savigny-sur-Orge (91600) : votre part du travail, et la nôtre',
    paras: [
      'Appeler un professionnel n’oblige pas à tout lui confier. Dans une maison, une partie des causes se corrige avec un pistolet à mastic, un sécateur ou une planche neuve, et personne ne connaît mieux que vous l’endroit où l’eau s’infiltre. Ce que nous apportons est d’une autre nature : reconnaître l’insecte, retrouver sa piste, déposer un gel que la colonie va transporter jusqu’à sa pondeuse. Notre **société de désinsectisation** vous dit dès la première photo ce qui relève de vous et ce qui mérite notre venue.',
      'Savigny-sur-Orge s’y prête bien. L’Insee y dénombre **17 656 logements** en 2023, dont **8 833 maisons**, soit la moitié, et 62,4 % des ménages sont propriétaires. Ils occupent leur logement depuis un peu plus de vingt ans en moyenne. En vingt ans, on refait une terrasse, on ajoute un abri, on laisse pousser une haie : chacun de ces gestes a pu ouvrir une route aux fourmis, et chacun peut aussi la refermer.',
      'La commune compte **37 601 habitants** sur 6,97 km² d’après geo.api.gouv.fr. Nos techniciens s’y rendent depuis Saint-Maurice, le soir et le week-end aussi. Pour le reste de la maison, nous traitons également les [nids de guêpes](/destruction-nid-guepes/savigny-sur-orge), les [chenilles processionnaires](/chenilles-processionnaires/savigny-sur-orge), les [puces](/puces/savigny-sur-orge) et les [rats](/deratisation/savigny-sur-orge), quatre sujets où le bricolage atteint vite ses limites.',
    ],
  },
  chiffres: [
    { valeur: '50,0 %', texte: 'des logements saviniens sont des maisons (Insee, 2023) : 8 833 façades, seuils et toitures que leurs occupants peuvent entretenir eux-mêmes.', source: INSEE_SAV },
    { valeur: '20,2 ans', texte: 'd’ancienneté moyenne pour les propriétaires de la commune. Une reine de fourmi noire vit à peu près aussi longtemps : elle a le temps de vous voir jardiner.', source: INSEE_SAV },
    { valeur: '19 mm', texte: 'environ pour une reine de fourmi charpentière, et 7 à 15 mm pour ses ouvrières : la seule des quatre espèces qui réclame un menuisier après nous.', source: WIKI_CAMPONOTUS },
    { valeur: '3 à 5 mm', texte: 'pour l’ouvrière de la fourmi noire des jardins, celle que l’on croise le plus logiquement dans une maison entourée d’un terrain.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Savigny-sur-Orge : cinq coins de ville, cinq petits travaux qui changent tout',
    intro: 'Du plateau à la vallée, le terrain savinien passe de 99 à 33 mètres d’altitude, indique Wikipédia. Entre les deux, des rues en pente, des murs de meulière, des clôtures et des jardins. Pour chaque décor, nous séparons ce qui se fait avec vos outils et ce qui demande les nôtres.',
    zones: [
      {
        nom: 'Les rues en pente des coteaux',
        texte: 'Un mur de meulière sous une grille, un arbre dans son carré de terre, un bac de béton planté : sur le coteau, le trottoir offre déjà plusieurs supports. Derrière le mur, le jardin se trouve parfois plus haut que la rue. **Votre part :** dégager une bande nue entre la terre et la façade, vérifier que la terrasse ne penche pas vers la maison. **La nôtre :** suivre la file quand elle passe d’un niveau à l’autre et trouver par où elle rejoint l’intérieur, ce qui n’a rien d’évident sur un terrain incliné.',
        photo: photoVille('savigny-sur-orge', 'rue-en-pente.jpg', 'Trottoir en descente à Savigny-sur-Orge, jeune arbre dans un carré de terre, bac de béton planté et mur de meulière', 'Une **rue en pente** : quand le jardin domine le trottoir, une file peut arriver à hauteur de fenêtre plutôt qu’au seuil.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_072.jpg'),
      },
      {
        nom: 'La maison de meulière et sa vieille porte de bois',
        texte: 'Pierre alvéolée, encadrement de brique, porte à panneaux dont la peinture s’écaille vers le bas, traces vertes sur le soubassement : ce portrait résume bien des façades anciennes. **Votre part :** gratter, sécher, repeindre, et surtout réparer la descente d’eau si elle coule le long du mur. **La nôtre :** sonder le bas de la porte quand de la sciure apparaît, car la charpentière choisit un bois humide ou abîmé, et poser l’appât dans les joints que vous refermerez ensuite.',
        photo: photoVille('savigny-sur-orge', 'porte-meuliere.jpg', 'Porte de bois écaillée dans un mur de meulière et de brique à Savigny-sur-Orge, traces vertes en bas du mur, descente d’eau à gauche', 'Une **porte ancienne** dans la meulière : peinture et gouttière sont pour vous, la recherche de galeries est pour nous.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_100.jpg'),
      },
      {
        nom: 'Les clôtures des jardins',
        texte: 'Des lattes grises, serrées l’une contre l’autre, couvertes de mousse : une palissade peut durer longtemps ainsi, tout en gardant l’eau. Une clôture n’est pas une maison, et une fourmi qui s’y promène ne menace personne. **Votre part :** remplacer une latte molle, éviter le contact du bois avec la terre, écarter la palissade du mur de l’habitation. **La nôtre :** intervenir si une file quitte la clôture pour entrer chez vous, ou si de grosses ouvrières ont creusé le poteau qui la soutient.',
        photo: photoVille('savigny-sur-orge', 'palissade-bois.jpg', 'Lattes de bois grises et moussues d’une clôture à Savigny-sur-Orge, reliées par des fils de fer', 'Une **palissade moussue** : un bois qui garde l’eau se surveille, mais une fourmi sur une clôture ne justifie pas un traitement.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_034.jpg'),
      },
      {
        nom: 'Les massifs bordés de brique',
        texte: 'Des primevères, des bulbes, une bordure de briques claires : un massif soigné offre de la terre meuble et des joints bien secs. Au milieu d’une pelouse, aucun souci. Contre la maison, c’est autre chose. **Votre part :** laisser une allée de gravier ou de dalles entre le massif et le mur, et limiter l’épaisseur du paillage près des ouvertures. **La nôtre :** traiter le nid s’il se trouve dans la bordure et que la file rejoint votre porte-fenêtre, sans retourner toutes vos plantations.',
        photo: photoVille('savigny-sur-orge', 'massif-fleuri.jpg', 'Massif de primevères et de bulbes à Savigny-sur-Orge, entouré d’une bordure de briques orangées', 'Un **massif** et sa bordure de brique : superbe au milieu du jardin, à éloigner un peu quand il touche la façade.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_049.jpg'),
      },
      {
        nom: 'La vallée de l’Orge',
        texte: 'La rivière longe la commune sur 3,3 km, d’après Wikipédia. Ici, elle coule entre une berge d’herbe et un mur. Les insectes de la rive n’intéressent que les promeneurs. Dans une maison du bas de la ville, ce sont plutôt les bois de l’abri, du portail ou de la véranda qui se contrôlent. **Votre part :** aérer, surélever, vider les gouttières avant l’hiver. **La nôtre :** distinguer une charpentière d’une simple fourmi noire de passage, puis traiter la galerie si c’est elle.',
        photo: photoVille('savigny-sur-orge', 'orge-2.jpg', 'Rivière Orge à Savigny-sur-Orge, berge herbeuse à gauche, mur et passerelle à droite, arbuste à fleurs jaunes', 'L’**Orge** dans la traversée de Savigny : on laisse les fourmis de la berge en paix, et l’on surveille les bois de la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Orge_-_Savigny-sur-Orge_%28FR91%29_-_2024-04-17_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis de Savigny-sur-Orge : laquelle peut-on gérer soi-même, laquelle non ?',
    intro: 'Les quatre espèces que nous distinguons ne demandent pas le même degré d’intervention. Pour deux d’entre elles, un bricoleur soigneux peut déjà faire une différence. Pour les deux autres, l’improvisation coûte cher en temps.',
    items: [
      {
        nom: 'La fourmi noire des jardins : à deux, c’est mieux',
        texte: 'Lasius niger, ouvrière de **3 à 5 mm**, forme des colonies de **5 000 à 15 000** individus selon la saison. Le jardinier peut fermer l’accès, tailler, ranger. Mais la reine vit une vingtaine d’années, et l’une d’elles a tenu 28 ans et 8 mois en laboratoire. Aussi longtemps qu’elle pond, la troupe se reconstitue. Notre gel prend le relais là où votre joint s’arrête, puis votre joint protège le résultat.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans une maison savinienne, l’occupant ferme la porte et le technicien vise la reine.' },
      },
      {
        nom: 'La fourmi pharaon : laissez-la-nous',
        texte: 'Monomorium pharaonis, jaune pâle, **1,5 à 2,5 mm**, vit douze mois sur douze dans des **bâtiments chauffés** : immeubles, hôpitaux, résidences. Elle concerne davantage un appartement qu’un pavillon. Aucun calfeutrage ne règle la question, puisqu’elle est déjà à l’intérieur, et un aérosol ne touche que les ouvrières visibles. Il faut un appât adapté, posé avec méthode, et parfois l’aide du bailleur.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble de Savigny, ni mastic ni bombe ; un appât adapté et des voisins prévenus.' },
      },
      {
        nom: 'La fourmi charpentière : pas de rafistolage',
        texte: 'Camponotus ligniperda, **7 à 15 mm**, loge dans un bois **humide ou abîmé** où elle creuse des galeries. Reboucher ses trous à la pâte à bois enferme la colonie sans la supprimer. Relevez la sciure, photographiez la pièce, n’y touchez plus. Une fois les galeries traitées, la main vous revient : fuite réparée, élément remplacé, peinture refaite. Les ailés s’envolent surtout en mai et juin, parfois jusqu’en août.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sous une boiserie savinienne, la sciure se photographie avant de se balayer.' },
      },
      {
        nom: 'La fourmi des gazons : un joint peut suffire',
        texte: 'Tetramorium, brun foncé et de petite taille, habite les **pelouses**, le dessous des **dalles** et l’intervalle des **pavés**. Tant qu’elle travaille dehors, la seule réponse raisonnable est un coup de balai. Si elle entre par un seuil fendu, commencez par le réparer. La file persiste malgré un joint neuf ? Elle a trouvé un second passage, et une inspection devient utile.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sur une allée de Savigny, un balai ; sur un seuil, un joint ; dans la cuisine, un appel.' },
      },
    ],
  },
  local: {
    titre: 'Savigny-sur-Orge, ville de jardiniers : ce que le terrain et les maisons donnent aux fourmis',
    paras: [
      'Avant les lotissements, il y avait des vignes. Wikipédia rappelle que les coteaux saviniens en ont longtemps été couverts, avec des vergers, tandis que le plateau portait des champs. Le chemin de fer puis l’après-guerre ont tout changé : 38 % des résidences principales datent des années **1946 à 1970**, selon l’Insee. Sur ces parcelles, on a planté, dallé, muré par morceaux, et une fourmi peut profiter du raccord entre deux époques de jardinage.',
      'Le sous-sol superpose meulière, limon, argile et calcaire, toujours d’après l’encyclopédie. Sans en tirer de conclusion sur les insectes, un propriétaire peut en retenir une chose pratique : une terrasse posée sur un sol qui bouge peut s’écarter du mur. Un vide d’un demi-centimètre suffit largement à une ouvrière de quelques millimètres. Regardez cette ligne-là avant toutes les autres, une fois par an, à genoux et avec une lampe.',
      'Tout n’est pas pavillonnaire pour autant. L’Insee recense 8 632 appartements, et Wikipédia cite le grand ensemble de Grand-Vaux, dans la boucle de l’Yvette, ainsi que les Gâtines, les Prés-Saint-Martin et la Voie-Verte. En étage, la répartition des rôles change : vous rangez, vous observez, vous prévenez ; le bailleur ou le syndic autorise ; nous traitons. Personne ne bricole la gaine de l’immeuble.',
      'Au fond du jardin, enfin, la meilleure intervention est de ne rien faire. L’université du Kentucky décrit des fourmis qui aèrent le sol et recyclent les débris, et réserve le traitement à celles qui entrent ou abîment. Un nid sous le cerisier ne coûte rien à personne. Pour comprendre comment s’organise cette petite société, lisez [tout savoir sur les fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Savigny-sur-Orge (91600) : qui fait quoi, dans quel ordre',
    etapes: [
      { t: 'Vous : l’état des lieux', x: 'Une photo de la fourmi avec une pièce de monnaie, une de son point d’entrée, une du mur extérieur correspondant. Envoyez-les sur WhatsApp en précisant ce que vous avez déjà essayé. Nous chiffrons aussitôt que l’espèce est claire : **dès 120 € TTC** pour un appartement, **sur devis** gratuit pour une maison, un jardin ou un local ([nos tarifs](/tarifs/fourmis)).' },
      { t: 'Nous : l’espèce, la piste, le nid', x: 'Le technicien confirme l’identification puis remonte la file, de la cuisine vers l’extérieur ou l’inverse. Dans une maison, il examine terrasse, abri, bordures et boiseries. S’il découvre que votre joint récent a simplement déplacé la sortie, il vous le dit : c’est une information, pas un reproche.' },
      { t: 'Nous : l’appât et le nid accessible', x: 'Un **gel professionnel** choisi pour l’espèce est placé en gouttes sur le parcours. Les ouvrières s’en chargent, le rapportent au nid, et la reine finit par en recevoir. Une fourmilière que l’on peut atteindre, sous une dalle ou dans un bois, reçoit aussi un traitement ciblé. Le geste est réservé à des techniciens **Certibiocide**.' },
      { t: 'Vous et nous : fermer, puis vérifier', x: 'En général, la file faiblit sous 48 h, et plusieurs semaines peuvent être nécessaires pour toute la colonie. Une fois le calme revenu, l’entrée est colmatée, par nous ou par vous si vous préférez choisir la teinte du joint. Contrôle et second passage si besoin, garantie d’un an sur les zones traitées, attestation sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Savigny-sur-Orge (91600) : cinq situations types, avec le partage des tâches',
    cas: [
      { t: 'Le joint parfait qui n’a rien arrêté', x: 'Un propriétaire a refait le bas de sa baie avec soin, et les fourmis sortent maintenant derrière le radiateur. Le passage a changé, pas la colonie. Nous posons l’appât au nouveau point de sortie ; une fois la file éteinte, un second joint, à cet endroit, complète le premier.' },
      { t: 'La glycine qui sert d’escalier', x: 'Une file noire monte le long d’une tige jusqu’à la fenêtre de la salle de bains. Le propriétaire taille à une largeur de main du mur, nous traitons l’appui de fenêtre par où la colonne entre. Aucun des deux gestes n’aurait suffi à lui seul.' },
      { t: 'La planche remplacée trop tôt', x: 'Une rive de toiture creusée a été changée, et de grosses fourmis reviennent dans la planche voisine. L’eau coulait toujours du chéneau. Ordre conseillé : tarir la fuite, traiter la galerie restante, puis seulement poser du bois neuf et le peindre.' },
      { t: 'L’appartement où il n’y a rien à bricoler', x: 'De minuscules fourmis jaunes circulent autour d’un tuyau, au troisième étage, chauffage allumé. Le mastic serait inutile. Nous posons un appât pour pharaon et rédigeons une attestation que l’habitante transmet à son gestionnaire.' },
      { t: 'Le potager que l’on voulait traiter', x: 'Trois monticules entre les salades, et l’envie d’en finir. Aucune fourmi dans la maison, aucun bois touché : nous déconseillons l’intervention. L’appel n’a rien coûté, et les récoltes restent sans produit.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Savigny-sur-Orge : propriétaire bricoleur, bailleur ou syndic, à qui revient la facture ?',
    paras: [
      'Pour les **9 845 ménages propriétaires** recensés par l’Insee, la réponse est courte : ils décident et ils paient. Rien ne les empêche de garder pour eux les joints, la taille et les petites réparations, à condition de nous le dire au moment du devis : le traitement anti-fourmis, la fermeture des accès et les travaux du bâtiment sont trois choses distinctes, et chacun doit savoir laquelle lui revient.',
      'Un locataire, lui, a tout intérêt à demander un accord avant d’entreprendre des travaux sur le bâtiment. Bois pourri, seuil fendu, fuite : il les signale par écrit au **propriétaire**, tenu par l’article 6 de la loi du 6 juillet 1989 de fournir un logement décent et exempt de nuisibles. Si le logement est sain et que la file vient d’un placard mal rangé, c’est en général son affaire. Entre ces deux extrêmes, un échange de photos et un accord écrit règlent bien des choses.',
      'Dans un immeuble, le **syndic** ou le bailleur prend en main les parties communes ; service-public.fr classe leur désinsectisation dans les charges récupérables. L’ADIL informe gratuitement les deux parties si le ton monte. Nous détaillons ces situations dans [nuisibles : location, copropriété, qui paie quoi](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je suis bricoleur : puis-je me débarrasser seul des fourmis de ma maison à Savigny ?', a: 'Pour une file isolée qui passe par un joint abîmé, peut-être : réparez, rangez, observez. Si elle revient au bout de quelques jours, la colonie a trouvé une autre sortie. À ce moment-là, l’appât d’un professionnel vous évitera de courir après chaque fissure.' },
    { q: 'Avec quoi reboucher un joint de meulière habité par des fourmis ?', a: 'Avec un mortier adapté à la pierre, mais après le traitement, pas avant. Une cavité fermée trop tôt oblige la colonie à ressortir ailleurs, parfois à l’intérieur. Demandez conseil à un maçon pour la composition : la meulière est une pierre poreuse, et un mur ancien doit pouvoir sécher.' },
    { q: 'Mon jardin des Cherchefeuilles est plein de monticules de terre : est-ce mauvais pour la pelouse ?', a: 'Ils gênent surtout la tondeuse. Étalez-les au râteau par temps sec. L’université du Kentucky considère que les fourmis rendent service au jardin en aérant le sol. Nous n’intervenons que si une file part de là vers votre maison.' },
    { q: 'À Grand-Vaux, puis-je faire quelque chose avant que le bailleur réponde ?', a: 'Oui : photographier, noter les dates, fermer les aliments, interroger les voisins de palier et de colonne. Évitez en revanche tout produit pulvérisé, qui compliquerait le traitement collectif. Votre courrier aura plus de poids avec ces éléments.' },
    { q: 'Ma palissade est couverte de mousse et j’y vois des fourmis : dois-je la remplacer ?', a: 'Pas pour cette seule raison. Enfoncez la pointe d’un tournevis dans le bas d’une latte : si le bois résiste, laissez-le en place. S’il s’effrite et que de la sciure tombe, envoyez une photo, la charpentière devient possible.' },
    { q: 'La maison date des années 1950 et n’a jamais eu de fourmis : pourquoi cette année ?', a: 'Une nouvelle colonie a pu s’installer, un joint a pu lâcher, une plante a pu atteindre le mur. Faites la liste de ce qui a changé depuis un an autour de la façade concernée. Elle nous aide davantage que l’âge de la maison.' },
    { q: 'Vivre près de l’Orge ou de l’Yvette impose-t-il un traitement tous les ans ?', a: 'Non, aucune rivière ne justifie un traitement systématique. Nous intervenons sur un problème constaté, pas par habitude. Un contrôle annuel des bois extérieurs, que vous pouvez faire vous-même, reste la meilleure précaution.' },
    { q: 'Je vends des produits alimentaires près de la halle : un piège du commerce suffit-il ?', a: 'Il ne prouve pas grand-chose lors d’un contrôle. Le règlement (CE) 852/2004 attend des exploitants qu’ils maîtrisent les nuisibles. Nous identifions l’espèce, traitons hors des heures de vente et remettons une attestation datée, sur devis.' },
    { q: 'Que coûte un traitement contre les fourmis à Savigny-sur-Orge ?', a: 'Le prix part de **120 € TTC** en appartement. Pour une maison, il dépend de l’espèce, des pièces touchées et de l’extérieur à inspecter : le devis est écrit et gratuit. Rien n’est engagé avant votre accord ([tarifs](/tarifs/fourmis)).' },
    { q: 'Le marc de café et la craie sont-ils efficaces ?', a: 'Nous n’avons pas de preuve solide à vous donner en leur faveur. S’ils détournent une file quelques heures, ils n’atteignent pas la reine. L’inconvénient est ailleurs : ils brouillent la piste que nous devons suivre. Balayez-les avant notre venue, à sec.' },
    { q: 'Puis-je déplacer moi-même une fourmilière de ma terrasse ?', a: 'Soulever une dalle et transporter la terre semble simple, mais la reine et une partie du nid restent en général sur place. Vous obtenez une colonie dérangée et une dalle bancale. Si la file n’entre pas, laissez-la ; si elle entre, faites traiter le nid où il est.' },
    { q: 'J’ai mis un produit du commerce hier : dois-je attendre pour vous appeler ?', a: 'Appelez tout de suite et gardez l’emballage : le nom du produit nous indique comment procéder. Selon le cas, nous choisirons un autre emplacement pour le gel. N’en remettez pas entre-temps.' },
    { q: 'Le fumigène du magasin convient-il pour un sous-sol infesté ?', a: 'Pas pour des fourmis. L’université du Kentucky explique que ces diffuseurs n’atteignent pas les insectes cachés, or le nid est justement caché. Commencez plutôt par chercher où la file traverse le mur du sous-sol, et photographiez cet endroit.' },
    { q: 'Mon beau-père veut verser de l’essence sur le nid : bonne idée ?', a: 'Non, surtout pas : c’est un risque d’incendie et de pollution du sol, pour un résultat incertain. Gardez le jerrican fermé et laissez la fourmilière intacte. Un nid accessible se traite avec un produit autorisé, dosé pour cela, par une personne formée.' },
    { q: 'Mes petits-enfants viennent chaque mercredi : le gel est-il compatible ?', a: 'Oui, si les emplacements sont bien choisis : fentes, arrière de plinthe, boîtes fermées. Montrez-nous la pièce de jeu et l’endroit du goûter pendant la visite. Nous vous montrons chaque point posé, pour que vous puissiez les vérifier avant leur arrivée.' },
    { q: 'Faut-il démonter la terrasse en bois pour trouver le nid ?', a: 'Rarement, et jamais en première intention. L’appât est transporté par les ouvrières, ce qui évite de tout ouvrir. Si une lame est creusée ou noircie, déposer celle-là suffit pour examiner la structure et décider de la suite avec vous.' },
    { q: 'Des fourmis volantes dans la véranda en mai : que faire en premier ?', a: 'Ouvrez les baies, gardez-en une ou deux dans un pot et regardez les bois du pourtour. Sciure ou bois mou : appelez-nous. Rien de tel : elles viennent peut-être du jardin. Les étapes sont détaillées dans [fourmis volantes à la maison](/blog/fourmis-volantes-maison).' },
    { q: 'Est-ce que vous vous déplacez en urgence le week-end à Savigny-sur-Orge ?', a: 'Oui, nous répondons tous les jours, soirée comprise, au **07 68 07 72 19**. Dites-nous ce que vous avez déjà fait, même si vous n’en êtes pas fier : cela change le choix du produit et nous fait arriver avec le bon matériel.' },
    { q: 'Quelles villes proches de Savigny-sur-Orge traitez-vous pour les fourmis ?', a: 'Les deux plus proches à avoir leur page sont [Athis-Mons](/fourmis/athis-mons), au nord-est, et [Viry-Châtillon](/fourmis/viry-chatillon), au sud-est, toutes deux limitrophes. Nous allons aussi à Juvisy, Morangis, Longjumeau, Épinay, Morsang et Villemoisson. La méthode se lit sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'La garantie tient-elle si je refais moi-même les joints ?', a: 'Oui : la garantie d’un an porte sur les zones traitées, et vos travaux de fermeture vont dans le bon sens. Attendez simplement notre feu vert avant de mastiquer, pour ne pas enfermer l’appât ni couper la route des ouvrières.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_SAV, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Savigny-sur-Orge (91600) : ce que vous faites, ce que nous faisons',
      points: [
        '**Vous** : tailler ce qui touche le mur, ranger le sucre, surveiller les bois extérieurs.',
        '**Nous** : identifier l’espèce sur photo, puis sur place, avant de choisir un appât.',
        '**Vous** : laisser la piste intacte et ranger la bombe insecticide.',
        '**Nous** : poser le gel que les ouvrières rapportent à la reine, traiter le nid s’il est accessible.',
        '**Ensemble** : refermer l’entrée après l’extinction de la file, pas avant.',
        '**Prix** : dès 120 € TTC en appartement, devis gratuit pour une maison ([voir les tarifs](/tarifs/fourmis)).',
        '**Garantie** : un an sur les zones traitées, et un numéro qui répond 7j/7.',
      ],
    },
    barometre: 'Pour les fourmis, nous citons des universités et des fiches encyclopédiques ; pour les logements, l’Insee. Les astuces de grand-mère n’y figurent pas, faute de preuve. Vous trouverez chaque référence au bas de la page, et des photos comparées sur notre page consacrée aux [fourmis de la région](/fourmis).',
    interventionNote: 'Sciure sous une poutre, mais aucune fourmi en vue ? D’autres insectes s’attaquent au bois. Passez par l’[outil d’identification](/identifier-nuisible) avant de sortir la perceuse, puis consultez notre page [fourmis : le service](/services/fourmis).',
    methodes: {
      titre: 'Du sécateur au gel professionnel : le traitement anti-fourmis à Savigny-sur-Orge, outil par outil',
      intro: 'Chaque outil a son usage. Pris dans le désordre, ils se gênent ; dans le bon ordre, ils se complètent.',
      items: [
        { t: 'La lampe et l’appareil photo', x: 'À vous de jouer, avant tout le reste. Une image nette de l’insecte et une autre du passage valent mieux qu’une longue description. C’est gratuit et cela oriente toute la suite.' },
        { t: 'Le gel appât', x: 'À nous. Le choix dépend de l’espèce, et la pose, de la piste. Il agit par l’intermédiaire des ouvrières, ce qui permet l’élimination de la colonie sans connaître l’emplacement exact du nid.' },
        { t: 'Le traitement direct', x: 'À nous également, lorsque la fourmilière se montre : dalle descellée, poteau creux, bordure de massif. Il reste localisé, et le reste du jardin n’est pas touché.' },
        { t: 'Le pistolet à mastic', x: 'À vous ou à nous, une fois la file éteinte. L’université du Kentucky cite les seuils, les fenêtres et les traversées de tuyaux ou de câbles : quatre points, un après-midi.' },
        { t: 'Le sécateur et le râteau', x: 'À vous. Éloigner la végétation et le paillage des murs est un conseil de l’université de Californie, et probablement le geste le plus rentable d’une maison avec jardin.' },
      ],
    },
    pourquoi: {
      titre: 'Un professionnel des fourmis à Savigny-sur-Orge : ce que le bricolage ne remplace pas',
      items: [
        { t: 'Un diagnostic', x: 'Distinguer une pharaon d’une fourmi des gazons change tout, et cela ne s’improvise pas devant un rayon de magasin.' },
        { t: 'Un appât adapté', x: 'Notre société de désinsectisation utilise des gels professionnels, choisis pour l’espèce repérée.' },
        { t: 'Un certificat', x: 'Le Certibiocide atteste la formation de nos techniciens à l’emploi des produits biocides.' },
        { t: 'Un devis lisible', x: 'Dès 120 € TTC en appartement ; en maison, un montant écrit et gratuit, que vous comparez tranquillement avant de répondre.' },
        { t: 'Une garantie', x: 'Un an sur les zones traitées : aucun tube de mastic n’en propose une contre les fourmis.' },
        { t: 'Un avis franc', x: 'S’il suffit d’une taille et d’un joint, nous vous le disons au téléphone.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Savigny-sur-Orge : les outils à sortir, ceux à laisser au garage',
      faire: [
        'Sortir la **lampe** et suivre la file des yeux.',
        'Tailler les **branches** qui touchent la façade.',
        'Dégager le **bas du mur** côté jardin.',
        'Garder un peu de **sciure** dans un sachet.',
        'Mettre les **croquettes** dans un seau fermé.',
      ],
      eviter: [
        'Poser un **joint** pendant que la file circule.',
        'Arroser le nid d’**eau bouillante** ou d’essence.',
        'Vaporiser un **insecticide** par précaution.',
        'Démonter la **terrasse** sans diagnostic.',
        'Reboucher un bois creusé à la **pâte à bois**.',
      ],
      note: 'Pour la cuisine, où l’on veut agir dans l’heure, nos conseils tiennent dans un article : [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'En maison, à Savigny-sur-Orge, le devis tient compte de l’espèce, des pièces visitées et de l’extérieur à inspecter. Précisez si vous vous chargez des joints et de la taille : nous saurons alors ce que vous attendez de nous. Le devis est gratuit et ne vous engage à rien.',
    garantie: {
      titre: 'Fourmis de retour à Savigny-sur-Orge : la garantie d’un an, avec ou sans vos travaux',
      paras: [
        'Pendant douze mois, le retour des fourmis dans les zones traitées déclenche un contrôle, puis un complément de traitement si nécessaire. Vous n’avez pas à démontrer que votre joint était bien fait. Nous cherchons d’abord par où elles sont revenues, et cela se voit en général en suivant la file.',
        'Un seul réflexe à garder : nous écrire avant d’essayer autre chose. Une bombe passée sur un appât encore en place, et c’est tout le travail de la colonie qui s’arrête en chemin. Si une réparation de votre côté est devenue nécessaire, nous vous indiquons l’endroit exact.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux, Ehpad et copropriétés de Savigny-sur-Orge : qui surveille, qui traite ?',
      intro: 'En entreprise aussi, les rôles gagnent à être clairs. Un agent d’entretien bien informé vaut trois produits du commerce.',
      items: [
        { t: 'Boutiques alimentaires', x: 'L’équipe nettoie et ferme les denrées, nous traitons après la vente. L’attestation se range avec vos documents d’hygiène.' },
        { t: 'Bureaux et cabinets', x: 'Nous montrons à la personne chargée du ménage les points de gel à contourner. Passage le soir ou le week-end, véhicule banalisé si vous préférez.' },
        { t: 'Ehpad et foyers', x: 'Les soignants signalent, la direction ouvre les accès, nous plaçons des boîtes fermées hors d’atteinte des résidents. Aucune pulvérisation dans une chambre occupée.' },
        { t: 'Copropriétés', x: 'Le jardinier écarte haies et paillage, le gardien note les étages touchés, le syndic commande le traitement. Avec ces trois relais, une seule visite apprend bien plus que cinq appels isolés.' },
      ],
    },
    prevention: {
      titre: 'Une maison savinienne sans fourmis : le carnet d’entretien en cinq lignes',
      items: [
        { t: 'Façade', x: 'Rien ne la touche : ni lierre, ni massif, ni tas de bûches. Une bande nue de la largeur d’une pelle suffit pour voir arriver une file.' },
        { t: 'Terrasse', x: 'La ligne de contact avec le mur se vérifie chaque année et se rejointoie dès qu’elle s’ouvre.' },
        { t: 'Bois', x: 'Portail, volets, abri, pergola : on peint, on surélève, on remplace ce qui s’effrite.' },
        { t: 'Eau', x: 'Gouttières vidées à l’automne, descente raccordée, robinet extérieur qui ne goutte plus.' },
        { t: 'Cuisine', x: 'Seuil balayé, sucre en bocal, fruits mûrs au frais : rien qui récompense une éclaireuse.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Savigny-sur-Orge (91600) : posez les outils et appelez',
      paras: [
        'Il y a des soirs où l’on n’a pas envie de chercher un tube de mastic : une file dans la chambre d’un parent âgé, des dizaines d’ailées sorties d’une poutre, un buffet de famille envahi. Pour ces **urgences**, le **07 68 07 72 19** répond tous les jours, soirées et week-ends inclus.',
        'Décrivez la situation, envoyez une photo, et l’**exterminateur** vous guide par téléphone pour les premiers gestes : isoler les aliments, laisser la piste, éloigner le lit du mur. Le prix et le créneau sont fixés avec vous avant le départ de l’équipe.',
      ],
    },
    mairieNote: 'Une haie communale ou un arbre de rue sert de passerelle vers votre maison de Savigny-sur-Orge ? Demandez une taille aux services municipaux, sans intervenir vous-même sur le domaine public. Pour un immeuble, le gardien, le bailleur ou le syndic restent les bons relais.',
  },
}

export default fiche
