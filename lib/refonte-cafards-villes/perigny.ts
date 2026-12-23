// Cafards à Périgny (94520), dite Périgny-sur-Yerres, Val-de-Marne. Page écrite pour la ville le 23/12/2026.
// Faits sur la ville : geo.api.gouv.fr (94056), Insee RP 2023 (logements depuis 1968, ménages), article Wikipédia de la commune
// (boucle de l’Yerres, Rigaude, plateau de Brie, trois fiefs, moulin, habitat pavillonnaire) et descriptions des photos Wikimedia.
// Écartés par prudence : personnalités, objectifs de logement social, menhir non confirmé, siècles manquants dans l’extrait.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94056', 'Périgny')
const INSEE = { label: 'Insee, dossier complet, Périgny (94056) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94056' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Ruelles pavées près de l’église, pavillons de l’allée du Clos-de-la-Roseraie, propriétés anciennes de Périgny-le-Petit : à Périgny-sur-Yerres, la recherche d’un cafard se joue entre le cellier, la buanderie et la cuisine. Une photo suffit pour démarrer ; le technicien fait le reste, lampe à la main.',
  societe: {
    titre: 'Société de désinsectisation à Périgny (94520) : le village au-dessus de l’Yerres',
    paras: [
      'Périgny, que l’on appelle aussi **Périgny-sur-Yerres**, domine une boucle de l’Yerres, à une trentaine de kilomètres au sud-est de Paris. La commune réunit **2 724 habitants** sur **2,76 km²** (Insee). Elle a changé d’échelle en deux générations : **171 logements en 1968**, **1 134 en 2023**. On y passe donc, à quelques rues de distance, d’un mur de pierre percé et repercé à une maison livrée avec sa cuisine équipée. Un cafard n’y emprunte pas les mêmes passages.',
      'Notre métier consiste à retrouver ce passage. Une **société de désinsectisation** peut poser du gel en dix minutes ; encore faut-il savoir si l’insecte vit dans le moteur du four, derrière un meuble de salle de bains ou sous une grille d’évacuation. Nous partons de l’espèce, puis de l’endroit où vous l’avez vue, et nous remontons. Cette enquête prend du temps au début, et elle évite de traiter une maison entière pour un foyer logé dans un seul placard.',
      'Nous venons de **Saint-Maurice**, dans le même département, jusqu’à la limite sud-est du Val-de-Marne, là où Périgny touche l’Essonne et la Seine-et-Marne. Le tarif reste identique le soir et le week-end. Pour les autres nuisibles de la commune, voyez [dératisation à Périgny](/deratisation/perigny), [souris à Périgny](/souris/perigny), [fourmis à Périgny](/fourmis/perigny) et [nid de guêpes à Périgny](/destruction-nid-guepes/perigny).',
    ],
  },
  chiffres: [
    { valeur: '171 → 1 134', texte: 'logements à Périgny entre 1968 et 2023 (Insee). Un village ancien et des quartiers récents : l’âge d’une maison ne prédit pas la présence de cafards, mais il change les endroits à démonter.', source: INSEE },
    { valeur: '76,1 %', texte: 'des logements pérignons sont des maisons en 2023, soit 863 sur 1 134 (Insee). Cuisine, cellier, garage, étage : la visite suit les tuyaux et les appareils d’un niveau à l’autre.', source: INSEE },
    { valeur: '18 à 50', texte: 'œufs dans une seule capsule de blatte germanique, avec une moyenne proche de trente. Voilà pourquoi une oothèque trouvée dans un tiroir mérite une photo, même sans insecte à côté.', source: WIKI_GERMANIQUE },
    { valeur: '15 °C', texte: 'est le seuil retenu par l’université Rutgers : plus bas, les nymphes de blatte germanique ne deviennent plus adultes. Un cellier froid les freine, une cuisine chauffée leur convient toute l’année.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards à Périgny-sur-Yerres : cinq lieux du village, cinq inspections',
    intro: 'Trois petits fiefs, **Périgny-le-Grand**, **Montigny** et **Périgny-le-Petit**, se sont groupés autour de l’église Saint-Leu-et-Saint-Gilles. Les pavillons sont venus ensuite, entre la pente de l’Yerres et les champs du plateau. Suivez le guide : voici ce qu’un technicien demande à voir dans chaque partie de la commune.',
    zones: [
      {
        nom: 'La rue de la Fontaine et le cœur du village',
        texte: 'La **rue de la Fontaine** est une ruelle pavée, en pente, bordée d’un long mur habillé de vigne vierge. Dans les maisons du vieux village, les pièces ne tombent pas toujours les unes au-dessus des autres : une cuisine a pu être agrandie, une salle d’eau gagnée sur un cellier, un tuyau prolongé derrière un doublage. C’est ce trajet que nous reconstituons avec vous. Un plan griffonné sur un coin de table, avec l’arrivée d’eau et les évacuations, vaut parfois mieux qu’une heure de recherche.',
        photo: photoVille('perigny', 'rue-de-la-fontaine.jpg', 'La rue de la Fontaine à Périgny, ruelle pavée en pente longée d’un mur couvert de vigne vierge', 'La **rue de la Fontaine** : dans une maison de village agrandie par étapes, le trajet des tuyaux guide la recherche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Fontaine_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le lavoir du Moulin et la pente de l’Yerres',
        texte: 'Le **lavoir du Moulin** abrite son bassin sous un toit ; plus bas, l’**Yerres** dessine le méandre qui limite la commune. On soupçonne facilement l’eau d’amener les cafards. En réalité, une rivière ou un lavoir ne remplit pas un placard de blattes. Dans une maison en pente, demandez-vous plutôt ce qui se trouve au point le plus bas : une bonde de garage, un regard sous une dalle, une pompe dans un réduit. La **blatte orientale** vit dans ce genre d’endroit, à l’abri de la lumière.',
        photo: photoVille('perigny', 'lavoir-du-moulin.jpg', 'Le lavoir du Moulin à Périgny, bassin abrité sous un toit', 'Le **lavoir du Moulin** : l’eau qui intéresse les blattes est celle des siphons et des fuites, pas celle du bassin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Moulin_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'L’allée du Clos-de-la-Roseraie et les pavillons récents',
        texte: 'Maisons récentes, haies fleuries, cuisines ouvertes : l’**allée du Clos-de-la-Roseraie** montre l’autre visage de Périgny. À l’échelle de la commune, **186 résidences principales** ont été achevées entre 2006 et 2020 (Insee). Dans une construction récente, les cachettes sont nettes et répétées : caisson sous l’îlot, colonne de four, trémie derrière les toilettes, coffre du ballon d’eau chaude. Nous les ouvrons une par une. Une maison neuve ne protège pas d’une blatte arrivée dans un carton, mais elle se contrôle vite.',
        photo: photoVille('perigny', 'derat-allee-du-clos-de-la-roseraie.jpg', 'Allée du Clos-de-la-Roseraie entre maisons récentes et haies fleuries à Périgny', 'L’**allée du Clos-de-la-Roseraie** : dans une maison récente, l’îlot de cuisine et la colonne de four sont les premiers caissons à ouvrir.', 'Chabe01 (plaque floutée)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Clos_Roseraie_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Périgny-le-Petit, ses communs et ses dépendances',
        texte: 'Le château de **Périgny-le-Petit** et ses communs couverts de lierre rappellent l’un des trois fiefs d’origine ; Wikipédia y mentionne même des **canalisations anciennes**. Sans parler de ce domaine privé, une dépendance pose toujours la même question : que contient-elle ? Un atelier sec et vide intéresse peu les blattes. Une cuisine d’été, un ancien four à pain transformé en réserve ou un studio d’amis avec kitchenette, si. Indiquez-nous ces annexes au moment du devis : les oublier, c’est laisser un foyer possible à vingt mètres de la maison.',
        photo: photoVille('perigny', 'communs-perigny-le-petit.jpg', 'Les communs du château de Périgny-le-Petit, bâtiment à toit de tuiles dont la façade est couverte de lierre', 'Les communs de **Périgny-le-Petit** : une annexe avec évier ou réfrigérateur s’inspecte comme la maison principale.', 'Racinaire', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Communs_du_ch%C3%A2teau_de_P%C3%A9rigny-le-Petit.JPG'),
      },
      {
        nom: 'Le Haut Chemin et les maisons face au plateau',
        texte: 'Sur le **plateau de Brie**, le **Haut Chemin** file entre des talus herbeux et des champs. L’été, fenêtres ouvertes, des insectes de toutes sortes entrent dans les maisons de bordure. Attirés par une lampe, ils meurent sur un rebord de fenêtre et n’ont rien à voir avec une infestation. Une blatte germanique se remarque autrement : elle fuit la lumière, revient chaque nuit au même endroit et laisse des points noirs près de sa cachette. Observez deux soirs de suite avant de conclure.',
        photo: photoVille('perigny', 'le-haut-chemin.jpg', 'Le Haut Chemin à Périgny, petite route entre talus herbeux et champs du plateau', 'Le **Haut Chemin** : un insecte des champs égaré près d’une lampe n’annonce pas une colonie de cafards.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Haut_Chemin_-_P%C3%A9rigny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mettre un nom sur le cafard trouvé à Périgny : adulte, œufs et jeunes en images',
    intro: 'Deux espèces, quatre silhouettes. La différence n’est pas un détail d’entomologiste : elle décide si le technicien ouvre d’abord la cuisine ou le regard du garage. Gardez l’insecte sous un verre retourné, c’est le modèle idéal pour une photo.',
    items: [
      {
        nom: 'La germanique : claire, rapide, attachée à la cuisine',
        texte: 'Taille adulte : **13 à 16 mm**. Teinte : miel ou caramel. Signe particulier : **deux lignes brunes parallèles** à l’avant du dos. Elle a des ailes mais compte sur ses pattes pour disparaître sous un meuble. Tiroir chauffant, afficheur de four, bloc-prises derrière la cafetière : elle apprécie la tiédeur discrète des appareils que l’on n’éteint jamais ([causes et solutions en appartement](/blog/cafards-appartement-causes-solutions)).',
        photo: { ...PH_GERMANIQUE, legende: '**Blatte germanique** adulte, couleur miel : cherchez les deux lignes brunes à l’avant du dos.' },
      },
      {
        nom: 'L’orientale : sombre, lente, attachée à l’humidité',
        texte: 'Taille adulte : **18 à 29 mm**. Teinte : brun-noir, avec un reflet de cuir ciré. Elle ne vole pas et se laisse rattraper plus facilement que l’autre. Égouts, caves et conduites forment son habitat habituel ; un passage vers la maison suffit pour qu’elle se retrouve dans une douche. Un individu isolé peut être un visiteur, plusieurs en une semaine justifient une inspection ([le gros cafard noir](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: '**Blattes orientales** : les plus foncées sont adultes, les rousses n’ont pas fini de grandir.' },
      },
      {
        nom: 'La capsule d’œufs : petite, brune, facile à manquer',
        texte: 'On la prend pour une graine tombée d’un paquet. Longue d’**environ 6 mm** chez la germanique, elle porte de fines stries et une arête sur le dessus. L’insecticide de contact atteint mal ce qu’elle renferme ; la chaleur de la vapeur, dirigée dessus, y parvient. Ne l’écrasez pas du pied sur un tapis : ramassez-la avec du ruban adhésif, puis montrez-la-nous ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** encore attachée à la femelle : elle s’en sépare à l’approche de l’éclosion.' },
      },
      {
        nom: 'Les jeunes : minuscules, foncés, privés d’ailes',
        texte: '**Trois millimètres environ** au départ, moins qu’un grain de riz. À ce stade, la jeune blatte germanique est plus sombre que ses parents, ce qui trompe l’œil. Voir trois tailles différentes dans le même tiroir raconte une histoire simple : des œufs ont éclos ici à plusieurs reprises. C’est le moment de cesser les essais et de faire inspecter la pièce ([bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : plus petites et plus foncées que l’adulte, elles passent facilement pour des fourmis.' },
      },
    ],
  },
  local: {
    titre: 'Périgny côté maison : espaces, travaux, nouveaux arrivants et hiver',
    paras: [
      'Un peu plus de la moitié des résidences principales de Périgny, **51,3 %**, comptent cinq pièces ou plus (Insee 2023). Dans ces volumes, la difficulté n’est pas la quantité de produit, c’est l’adresse exacte du nid. Tenez un petit **relevé** pendant deux ou trois soirs : heure, pièce, taille, direction prise par l’insecte. Trois flèches qui convergent vers le même meuble donnent au technicien un point de départ bien meilleur qu’une impression générale.',
      'Le parc a grandi vite, et les **appartements** y prennent davantage de place : **169 en 2012**, **271 en 2023** (Insee). Périgny n’est donc plus seulement un village de maisons. Dans un petit immeuble, une cuisine peut partager une gaine avec la suivante, et la meilleure volonté d’un occupant ne règle pas ce qui vient d’à côté. Une vérification rapide chez les voisins du dessus, du dessous et du palier permet de savoir si le problème est privé ou commun.',
      'Côté mouvements, **13,9 %** des ménages pérignons ont emménagé depuis moins de deux ans (Insee). Pour un nouvel arrivant, le meilleur jour pour contrôler une cuisine est celui où elle est vide. Tirez les tiroirs jusqu’au bout, éclairez l’arrière des caissons, passez la main sous le plan de travail. Un appareil laissé par l’ancien occupant se regarde avec la même attention que celui que vous apportez.',
      'L’hiver, enfin, sépare les deux espèces. Dans un appentis non chauffé, la germanique cesse de se développer sous **15 °C** (université Rutgers). Elle continue en revanche derrière un four encastré. Quant aux travaux dans une maison ancienne, ils sont une bonne occasion : quand une cloison est ouverte pour une salle de bains, demandez que le tour des tuyaux soit refermé proprement avant la pose du carrelage.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Périgny (94520) : quatre rendez-vous avec le technicien',
    etapes: [
      { t: 'Le premier échange, à distance', x: 'Photo de l’insecte, vue large de la pièce, réponse à quelques questions : maison ou appartement, animaux, produits déjà essayés. Nous proposons un prix **dès 120 € TTC** pour un T1 ou un T2 ; une maison, ses niveaux et ses annexes font l’objet d’un devis gratuit ([prix d’un traitement contre les cafards](/tarifs/cafards)).' },
      { t: 'La visite, meubles ouverts', x: 'Le technicien retire les plinthes clipsables, glisse un miroir derrière les colonnes et contrôle les bondes. Dans une maison du village, il demande à voir la cave et les réduits ; dans une maison récente, les trappes techniques. Il distingue les vieilles traces des fraîches.' },
      { t: 'Le traitement, zone par zone', x: 'Un **gel appât** se place à l’entrée des cachettes de la germanique. Contre l’orientale ou un foyer étendu, le technicien **Certibiocide** peut ajouter un **insecticide professionnel** dans les fissures du niveau bas. La **vapeur sèche** s’emploie sur les œufs accessibles et près des aliments.' },
      { t: 'Le bilan, après l’éclosion', x: 'Une oothèque déposée la veille de notre passage n’a pas dit son dernier mot. Le devis précise les conditions du contrôle. À la fin, vous conservez une **attestation**, la liste des ouvertures à reprendre et une **garantie d’un an** sur les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Périgny (94520) : cinq situations imaginées pour vous repérer',
    cas: [
      { t: 'Une maison de village en travaux', x: 'Exemple : on casse une cloison près de la cuisine, et de gros insectes sombres sortent d’un passage de tuyau. Le chantier s’arrête deux jours, le temps de les identifier. Le technicien traite l’ouverture et les évacuations voisines, puis l’artisan referme. Reboucher sans regarder aurait seulement caché la sortie.' },
      { t: 'Un îlot central qui abrite une colonie', x: 'Exemple : cuisine récente, tout est propre, mais des blattes claires apparaissent près des prises de l’îlot. Le caisson contient une plaque, un four et des câbles tièdes. Nous ouvrons la trappe, posons le gel autour des passages de fils et laissons un piège pour mesurer la baisse.' },
      { t: 'Un studio aménagé dans une dépendance', x: 'Exemple : l’annexe sert trois week-ends par an. À la belle saison, on y découvre des insectes dans le petit réfrigérateur débranché. L’appareil est nettoyé, l’évier remis en eau, puis la maison principale contrôlée : la distance ne dit pas à elle seule où la colonie a commencé.' },
      { t: 'Un appartement au-dessus d’une cuisine infestée', x: 'Exemple : une locataire voit deux jeunes blattes par semaine, sans jamais trouver de nid. Le piège placé près de la gaine se remplit, celui du salon reste vide. Le rapport le mentionne, et la locataire le transmet à son bailleur pour demander la vérification des logements reliés.' },
      { t: 'Une réserve de commerce alimentaire', x: 'Exemple : une oothèque se trouve sous le rabat d’un carton de livraison. L’**exterminateur** contrôle l’étagère, le groupe froid et les cartons voisins, hors présence du public. La consigne pour la suite tient en une ligne : on déballe près de la porte, on ne stocke pas les emballages.' },
    ],
  },
  quiPaie: {
    titre: 'Facture de désinsectisation à Périgny : occupant, bailleur ou copropriété ?',
    paras: [
      'Le cas courant à Périgny est celui de l’occupant propriétaire : **76,9 %** des résidences principales en 2023, contre **22,0 %** de locations (Insee). Le propriétaire d’une maison organise le traitement, annexes comprises, et en supporte le coût. Avant de signer, vérifiez que le devis nomme les pièces, la méthode et les conditions du contrôle.',
      'Un locataire dispose d’un appui dans la loi du 6 juillet 1989 : son article 6 vise un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Le bon ordre est le suivant : photographier, dater, écrire au bailleur, puis convenir ensemble de l’intervention. Pour savoir qui finance le traitement, tout dépend ensuite de l’origine. Une infestation ancienne ou venue du bâtiment n’engage pas l’occupant de la même façon qu’un appareil infesté qu’il aurait installé.',
      'Dans un petit immeuble, les gaines et le local à poubelles se traitent par l’intermédiaire du **syndic** ou du bailleur ; cette désinsectisation peut figurer dans les **charges récupérables** (service-public.fr). Personne ne répond ? L’**ADIL** informe gratuitement propriétaires et locataires, et un **conciliateur de justice** aide à bâtir un accord, sans rendre de jugement. Notre attestation apporte des faits datés, pas un avis juridique ([nuisibles : qui paie](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement des cafards à Périgny-sur-Yerres ?', a: 'Le premier prix est de **120 € TTC**, pour un T1 ou un T2. Une maison de cinq pièces avec annexe demande un devis gratuit : nous comptons les zones atteintes, pas les mètres carrés du jardin ([nos tarifs](/tarifs/cafards)).' },
    { q: 'Venez-vous jusqu’à Périgny le soir ou le week-end ?', a: 'Oui, Périgny fait partie du Val-de-Marne que nous couvrons sept jours sur sept, sans majoration. En cas d’urgence, téléphonez au **07 68 07 72 19** plutôt que d’écrire : nous fixons le créneau de vive voix.' },
    { q: 'Périgny et Périgny-sur-Yerres, est-ce la même commune pour votre intervention ?', a: 'Oui, ce sont deux noms pour la commune du Val-de-Marne, code postal **94520**. D’autres Périgny existent en France : indiquez le code postal dans votre message, cela évite toute confusion.' },
    { q: 'Ma maison est près du lavoir ou de l’Yerres : la rivière attire-t-elle les cafards ?', a: 'Non, ce n’est pas la rivière qui remplit une cuisine de blattes. Un siphon vide, un regard sans couvercle ou une fuite sous un évier compte bien davantage. Contrôlez ces trois points, puis photographiez l’insecte si vous en revoyez un.' },
    { q: 'Je rénove une maison du vieux village et je trouve de gros cafards : dois-je arrêter ?', a: 'Faites une pause à l’endroit concerné, sans asperger la cloison. Le temps d’identifier l’insecte et de voir d’où il sort, laissez l’ouverture accessible. C’est plus simple de traiter un passage visible que de le rechercher derrière un carrelage neuf.' },
    { q: 'Il y a un vieux puits dans mon jardin : peut-il abriter des blattes ?', a: 'Nous ne pouvons pas l’exclure, mais un puits n’est pas la première piste. Un technicien commence par les bondes, les regards et la cave. Gardez le puits fermé et n’y versez jamais d’insecticide, ni aucun autre produit.' },
    { q: 'Des cafards dans l’allée du Clos-de-la-Roseraie ou une maison récente : est-ce possible ?', a: 'Oui, c’est possible dans n’importe quel logement chauffé. Une construction récente offre moins de fissures, mais un carton, un lave-vaisselle ou un sac peut transporter une femelle et sa capsule. Regardez d’abord les appareils encastrés et les passages de câbles.' },
    { q: 'J’ai une dépendance avec un évier : faut-il la traiter en même temps que la maison ?', a: 'Pas forcément : on la contrôle, puis on décide. Posez un piège dans chaque bâtiment pendant trois nuits. S’il n’y a rien dans l’annexe, inutile d’y mettre du produit ; s’il y a des captures, le devis doit la mentionner.' },
    { q: 'Un insecte brun vole autour de ma lampe, face aux champs : cafard ou pas ?', a: 'Un insecte qui tourne autour d’une lampe ne se comporte pas comme une blatte germanique, qui fuit la lumière. Il s’agit peut-être d’une autre espèce. Capturez-le sous un verre et comparez-le avec [ces insectes ressemblants](/blog/insectes-qui-ressemblent-aux-cafards), ou envoyez-nous l’image.' },
    { q: 'Je viens d’emménager à Périgny et je trouve une blatte : que faire le premier jour ?', a: 'Prenez-la en photo, notez la pièce, puis regardez sous l’évier et derrière les appareils avant de tout ranger. Locataire, joignez ces images à l’état des lieux ou à un courrier daté. Propriétaire, profitez des meubles vides pour faire inspecter la cuisine.' },
    { q: 'Les appartements de Périgny sont-ils plus touchés que les maisons ?', a: 'Nous n’avons aucun chiffre qui le prouve. L’Insee compte les logements, pas les insectes. La différence est pratique : en appartement, il faut aussi se renseigner auprès des voisins et du syndic ; en maison, tout se passe entre vos murs.' },
    { q: 'Quelle est la bonne méthode contre la blatte orientale ?', a: 'Commencer par le bas : évacuations, regards, cave. On rétablit l’eau dans les siphons, on comble les passages, puis on traite les fissures utiles. Un appât dans le placard à biscuits ne servirait pas à grand-chose si l’insecte remonte d’un réduit technique.' },
    { q: 'Au bout de combien de temps juger le résultat du gel ?', a: 'Laissez passer **une semaine ou plus**, comme l’indique l’université de Californie, puis comparez vos pièges d’avant et d’après. La baisse compte davantage qu’un insecte isolé. Au-delà de deux semaines de traitement sans progrès, le technicien doit revoir l’emplacement ou la cause.' },
    { q: 'Puis-je laver le sol et cuisiner après la pose du gel ?', a: 'Oui, en évitant les points de gel que le technicien vous montre. Lavez le centre de la pièce, pas l’intérieur des fentes traitées. Un placard où du gel a été posé se nettoie seulement quand on vous a dit que l’appât n’est plus utile.' },
    { q: 'Que risque-t-on à utiliser une bombe insecticide dans une cuisine fermée ?', a: 'Vous respirez le produit, vous en déposez sur les surfaces et les insectes partent se cacher plus loin. L’appât posé ensuite risque aussi d’être refusé. Si la bombe a été utilisée, aérez longuement et gardez l’emballage pour nous le montrer ([le fumigène en question](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards transmettent-ils de l’asthme ?', a: 'Non, l’asthme ne se transmet pas. En revanche, les blattes portent des **allergènes** qui peuvent l’aggraver chez une personne sensible (Wikipédia). Aspirez les débris, lavez les étagères et demandez un avis médical si quelqu’un respire mal à la maison.' },
    { q: 'La vapeur peut-elle remplacer tout insecticide ?', a: 'Pas dans tous les cas. Elle détruit ce qu’elle touche : un insecte, une capsule, un joint infesté. Elle ne suit pas une gaine sur deux étages. Pour un petit foyer accessible, ce traitement peut suffire ; sinon, nous l’associons au gel.' },
    { q: 'Que se passe-t-il si je revois une blatte six mois après ?', a: 'Appelez-nous et ne mettez aucun produit. Si la pièce figure sur l’attestation, la garantie d’**un an** s’applique : nouvelle inspection, puis nouveau traitement si la présence est confirmée. Une photo permet déjà de vérifier que c’est la même espèce.' },
    { q: 'Dans quelles communes autour de Périgny traitez-vous les cafards ?', a: 'À [Mandres-les-Roses](/cafards/mandres-les-roses), la commune voisine, et dans le même secteur à [Santeny](/cafards/santeny), [Villecresnes](/cafards/villecresnes) et [Marolles-en-Brie](/cafards/marolles-en-brie). Les autres villes sont sur la page [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment demander un devis sans se déplacer ?', a: 'Un message WhatsApp avec deux photos, l’insecte et la pièce, plus le code postal 94520. Si vous préférez parler à quelqu’un, le numéro est le **07 68 07 72 19**. Vous recevrez un prix écrit, sans frais et sans obligation.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Périgny (Val-de-Marne)', 'boucle de l’Yerres, Rigaude, plateau de Brie, trois fiefs, canalisations anciennes de Périgny-le-Petit, habitat pavillonnaire'),
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Périgny (94520) : sept réponses courtes',
      points: [
        '**Le prix ?** À partir de 120 € TTC pour un T1 ou un T2 ; maison et annexes sur devis gratuit ([voir les tarifs](/tarifs/cafards)).',
        '**Quelle espèce ?** Petite et couleur miel, la germanique ; grande et brun-noir, l’orientale.',
        '**Où chercher ?** Appareils encastrés pour l’une, bondes, cave et regards pour l’autre.',
        '**Avec quoi ?** Gel d’abord, vapeur sur les œufs accessibles, pulvérisation si le foyer le justifie.',
        '**Les annexes ?** Un studio ou une cuisine d’été se contrôle avant d’être traité.',
        '**Et après ?** Attestation datée, ouvertures à combler et garantie d’un an.',
        '**Quand ?** Tous les jours, dimanche inclus, au même tarif.',
      ],
    },
    barometre: 'Cette page s’appuie sur l’Insee pour les logements, sur Wikipédia pour l’histoire du village et la description des blattes, sur les universités de Californie et Rutgers pour le gel et la température. Aucun de ces chiffres ne mesure le nombre de cafards à Périgny. À lire aussi : [cafards et blattes, notre service](/services/cafards-blattes).',
    interventionNote: 'Pour comprendre pourquoi un contrôle est utile quelques semaines après la première visite, l’article sur le [cycle de vie du cafard](/blog/cycle-de-vie-cafard) suit l’insecte de l’œuf à l’adulte.',
    methodes: {
      titre: 'Choisir le bon traitement contre les cafards dans une maison de Périgny',
      intro: 'Un îlot plein de câbles, un mur de pierre humide, un studio d’appoint : le bon traitement est celui qui atteint l’insecte là où il se cache. Voici comment nous raisonnons, avec les limites de chaque méthode.',
      items: [
        { t: 'L’appât en gel', x: 'Un point près d’une charnière, un autre au passage d’un câble : le gel travaille dans l’ombre. Son atout, attirer l’insecte au lieu de le chasser. Sa limite, le délai. L’université de Californie lui donne l’avantage sur les pulvérisations, et recommande de patienter au moins une semaine.' },
        { t: 'L’insecticide pulvérisé', x: 'Utile quand les insectes occupent plusieurs fissures d’un sous-sol ou d’un réduit. Il exige un technicien **Certibiocide**, une pièce libérée et des consignes de retour. Nous le réservons à ces situations, à distance des aliments et des couchages.' },
        { t: 'La chaleur de la vapeur', x: 'Sans résidu de produit, elle convient à une étagère, un rail de tiroir ou un joint. L’opérateur avance lentement, sinon la chaleur ne pénètre pas. Près des prises et de l’électronique, il choisit un autre outil.' },
        { t: 'La fermeture des accès', x: 'Dans une vieille maison, on ne bouche pas tout le même jour. On commence par les trous reliés à une évacuation, puis ceux de la cuisine. Les aérations, elles, ne se ferment jamais : une grille fine suffit.' },
        { t: 'Les solutions qui déçoivent', x: 'Ultrasons, poudres dispersées, laurier dans les placards : rien de tout cela ne remplace la recherche du nid. Et un gel de supermarché mal placé peut sécher sans avoir été touché ([pourquoi il ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons d’appeler notre société de désinsectisation à Périgny-sur-Yerres',
      items: [
        { t: 'Vous parlez à des gens du métier', x: 'Les questions posées au téléphone servent déjà au diagnostic : taille, heure, pièce, humidité.' },
        { t: 'Le devis nomme les pièces', x: 'Cuisine, cellier, studio, garage : ce qui est compris est écrit, le reste aussi.' },
        { t: 'Les annexes ne sont pas oubliées', x: 'Une dépendance avec eau et réfrigérateur a droit à son piège et à son contrôle.' },
        { t: 'Des techniciens certifiés', x: 'Nos techniciens possèdent le **Certibiocide**, requis pour employer des biocides professionnels.' },
        { t: 'Vous savez quoi réparer', x: 'Une liste courte, classée : ce siphon d’abord, ce trou ensuite, cette grille quand vous pourrez.' },
        { t: 'Un an de recul', x: 'La garantie suit les pièces traitées pendant douze mois, été et hiver compris.' },
      ],
    },
    attente: {
      titre: 'Deux jours avant le passage à Périgny : la petite liste utile',
      faire: [
        'Dessiner un **plan rapide** de la maison avec les endroits où vous avez vu des insectes.',
        'Préparer les **clés** de la dépendance, du réduit et de la trappe technique.',
        'Vider le **caisson d’évier** et le tiroir sous le four.',
        'Enfermer le **pain**, les céréales et la nourriture des animaux.',
        'Conserver l’**emballage** de tout produit déjà employé.',
      ],
      eviter: [
        'Reboucher un **trou suspect** avant qu’il ait été examiné.',
        'Passer la **serpillière** au pied des meubles le matin même.',
        'Porter un **micro-ondes infesté** dans le studio du jardin.',
        'Ajouter une **poudre** autour des pièges.',
        'Jeter toutes les **preuves** : une mue ou une capsule aide à identifier.',
      ],
      note: 'Des blattes près d’un lavabo ou d’une bonde ? [Cafards, salle de bains et canalisations](/blog/cafards-salle-de-bain-canalisations) détaille les points à vérifier en premier.',
    },
    tarifsIntro: 'À Périgny, deux maisons de même surface peuvent recevoir deux devis différents : l’une a un seul placard touché, l’autre un sous-sol et un studio. Nous chiffrons la situation, après photos et questions, et nous vous laissons le temps de répondre.',
    garantie: {
      titre: 'Un cafard de retour à Périgny : comment fonctionne la garantie',
      paras: [
        'Commencez par une photo et une date. Un jeune insecte dans les premières semaines peut provenir d’œufs déjà présents ; un adulte six mois plus tard oriente plutôt vers une nouvelle arrivée ou un passage resté ouvert. La réponse n’est pas la même, et nous préférons la chercher avant de remettre du produit.',
        'Pendant **douze mois**, les pièces notées sur l’attestation donnent droit à une nouvelle inspection et, si la présence est confirmée, à un nouveau traitement. Une annexe non traitée au départ ou des travaux qui ont rouvert une gaine se signalent dès l’appel, pour que la visite soit bien préparée.',
      ],
    },
    pros: {
      titre: 'Professionnels de Périgny : garder une cuisine, un commerce ou un bureau sous surveillance',
      intro: 'Un établissement de village a peu de mètres carrés, donc peu de place pour une cuisine arrêtée. Mieux vaut des pièges relevés à date fixe qu’un grand traitement décidé trop tard.',
      items: [
        { t: 'Restauration et traiteurs', x: 'Dessous de plonge, bras de siphon, joints de porte froide : un relevé écrit à chaque visite, à joindre aux procédures demandées par le règlement (CE) n° 852/2004.' },
        { t: 'Commerces alimentaires', x: 'Nous regardons la zone de déballage, puis la réserve. Un carton suspect s’isole dans un sac fermé, sans attendre la visite suivante.' },
        { t: 'Bureaux', x: 'Le tiroir à sucre et la machine à café en disent long. Passage hors présence des salariés si un traitement est nécessaire.' },
        { t: 'Foyers, Ehpad et logements loués', x: 'Un calendrier convenu avec le responsable, une information claire aux occupants et une attestation par intervention.' },
      ],
    },
    prevention: {
      titre: 'Vivre sans cafards à Périgny : cinq gestes qui tiennent dans le temps',
      items: [
        { t: 'Au changement de saison', x: 'Passez une lampe dans le cellier, la cuisine d’été et le studio. Une pièce peu occupée mérite deux minutes de visite.' },
        { t: 'Après des travaux', x: 'Demandez une photo du tour des tuyaux avant la fermeture des cloisons. Un vide visible aujourd’hui sera introuvable demain.' },
        { t: 'Quand on part', x: 'Avant les vacances, sortez la poubelle, videz l’égouttoir et versez de l’eau dans les bondes. Un siphon peut s’assécher pendant une longue absence.' },
        { t: 'Quand on achète', x: 'Un réfrigérateur de seconde main se contrôle dehors, grille retirée. Refusez-le si vous voyez des points noirs ou des mues.' },
        { t: 'Quand on doute', x: 'Un piège collant daté, posé contre un mur, vaut mieux qu’une pulvérisation préventive : il renseigne sans disperser.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Périgny (94520) : les signes qui justifient un appel immédiat',
      paras: [
        'Des blattes en plein jour, plusieurs tailles dans la même cuisine, des insectes près du lit d’un enfant ou dans un local où l’on prépare des repas : appelez sans attendre le lendemain. Dites le mot **urgence** dès les premières secondes, puis décrivez la pièce et les personnes présentes.',
        'Composez le **07 68 07 72 19**, tous les jours de la semaine. Un **exterminateur de cafards** apporte pièges, gel, vapeur et matériel de pulvérisation : il choisit sur place, après inspection. Jusqu’à son arrivée, couvrez les aliments et laissez les insecticides fermés.',
      ],
    },
    mairieNote: 'Pour une maison de Périgny, la mairie n’est pas l’interlocuteur d’un problème de cafards : l’occupant ou le propriétaire organise le traitement. Un signalement municipal se comprend si un bâtiment dégradé menace la salubrité, après des démarches écrites auprès de son responsable restées sans effet.',
  },
}

export default fiche
