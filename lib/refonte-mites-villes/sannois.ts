// Mites à Sannois (25/12/2026). Angle : la recette à l’envers. Sannois eut son gâteau, le « pavé de Sannois », aux noix et à la pâte d’amandes, et garde un moulin à vent : une infestation a ses ingrédients, son temps de repos et sa cuisson. On retire un ingrédient, la recette rate.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/sannois.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95582', 'Sannois')
const INSEE = { label: 'Insee, comparateur de territoires, Sannois (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95582' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Sannois a eu son gâteau, le « pavé », aux noix et à la pâte d’amandes. Une mite alimentaire n’aurait rien trouvé à y redire. Toute infestation suit d’ailleurs une recette : un aliment ou une laine, de la tiédeur, du calme, quelques semaines de repos. Notre métier est de repérer les ingrédients chez vous, puis d’en retirer assez pour que rien ne lève.',
  societe: {
    titre: 'Société de désinsectisation à Sannois (95110) : retirer un ingrédient, faire rater la recette des mites',
    paras: [
      'Prenez une réserve de noix, ajoutez vingt degrés, couvrez, laissez reposer. Vous obtenez des **mites alimentaires**. Prenez un gilet de laine porté deux fois, une armoire sombre, oubliez le tout. Cette fois, ce sont des **mites des vêtements**. Les deux préparations n’ont presque rien en commun, sinon l’oubli. C’est pourquoi notre **société de désinsectisation** commence, à Sannois, par vous demander ce qui a été mangé, et où.',
      'Sur chaque recette, un seul ingrédient est facile à retirer : la **nourriture**. La température d’un logement ne se négocie pas en plein hiver, l’obscurité d’un placard non plus. L’université du Kentucky insiste sur ce point pour la cuisine : écraser les papillons ne résout rien, il faut trouver l’aliment infesté et l’éliminer. Le traitement vient ensuite, pour les larves et les cocons qui ont déjà quitté le plat.',
      'Sannois réunit **26 924 habitants** sur **4,77 km²** (Insee), entre la gare, les résidences et les pentes du **mont Trouillet**. Nos techniciens **Certibiocide** y viennent de **Saint-Maurice** par l’A86 puis l’A15, tous les jours. Si ce sont des grains rongés et des crottes que vous trouvez dans le placard, notre page [dératisation à Sannois](/deratisation/sannois) correspond mieux ; pour des piqûres nocturnes, allez vers [punaises de lit à Sannois](/punaises-de-lit/sannois).',
    ],
  },
  chiffres: [
    { valeur: '69,7 %', texte: 'des logements de Sannois sont des appartements (Insee, 2023). La cuisine y tient le four, le réfrigérateur et les provisions dans quelques mètres : la tiédeur est comprise dans la recette.', source: INSEE },
    { valeur: '39,1 %', texte: 'des ménages comptent une seule personne. Un kilo de farine dure alors longtemps, et un paquet qui dure est un paquet où l’on peut pondre.', source: INSEE },
    { valeur: '2 à 14 jours', texte: 'suffisent à un œuf de mite alimentaire pour éclore : le temps de repos de la pâte est court.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'c’est la longueur d’une mite des vêtements adulte : dans l’ombre d’une penderie, vous verrez peut-être les trous de ses larves avant elle.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Sannois : les ingrédients changent avec la pente',
    intro: 'Du boulevard aux vignes de la butte, on ne stocke pas les mêmes choses au même endroit. Nos techniciens adaptent la liste de ce qu’ils ouvrent.',
    zones: [
      {
        nom: 'Le mont Trouillet, le moulin et la réserve de noix',
        texte: 'Le **moulin à vent** de 1759 et le petit vignoble municipal veillent sur les maisons de la butte. Avec un jardin, on peut mettre de côté des noix, des graines, un bouquet d’épis séchés. Tous ces produits sont au goût de la **mite alimentaire**. Un filet suspendu au cellier respire, mais il laisse aussi entrer. Si vous avez une récolte à conserver, choisissez une boîte rigide à joint, et ouvrez-la de temps en temps pour y chercher des fils.',
        photo: photoVille('sannois', 'moulin-trouillet-3.jpg', 'Rangs de vigne et moulin à vent de Sannois entre de grands arbres', 'Le **moulin de Sannois** derrière les vignes : là où l’on garde du grain, des noix ou des graines, les mites alimentaires ont leur premier ingrédient.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Trouillet_-_Sannois_(FR95)_-_2024-04-16_-_5.jpg'),
      },
      {
        nom: 'Les rues en descente et leurs garages',
        texte: 'Sur le flanc de la butte, des **garages** s’ouvrent au ras du trottoir. Celui qui n’abrite plus de voiture devient une réserve : sacs de croquettes, graines, vieux manteaux, tapis en attente. Il suffit d’un seul de ces objets pour lancer une préparation. Quand des papillons entrent par la porte de communication, nous renversons l’ordre habituel de la visite et nous commençons par le garage, avant de toucher au moindre placard de cuisine.',
        photo: photoVille('sannois', 'rue-bel-air.jpg', 'Rue en pente de Sannois, garages à portes blanches d’un côté et mur de meulière de l’autre', 'Une **rue en pente** de Sannois et ses garages : croquettes et cartons y attendent, à l’abri des regards et de l’aspirateur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Bel_Air_-_Sannois_(FR95)_-_2024-10-26_-_1.jpg'),
      },
      {
        nom: 'Le boulevard et le centre, des maisons de ville',
        texte: 'Façades jaunes ou ocre, volets de couleur, balcons : les **maisons de ville** du centre s’étirent en hauteur. La cuisine occupe le rez-de-chaussée, le linge monte aux étages, les objets de saison finissent sous le toit. Si des papillons se montrent en bas et des trous en haut, il peut s’agir de deux affaires distinctes. Nous les traitons lors du même passage, avec deux listes de vérifications qui ne se mélangent pas.',
        photo: photoVille('sannois', 'maison-boulevard.jpg', 'Maison à façade jaune et volets rouges au bord d’un boulevard de Sannois', 'Une **maison de ville** à Sannois : cuisine en bas, chambres en haut, deux recettes de mites possibles sous la même façade.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_20_Boulevard_Charles_Gaulle_-_Sannois_(FR95)_-_2024-10-26_-_1.jpg'),
      },
      {
        nom: 'Autour de la gare, la cuisine de poche',
        texte: 'Près de la **gare** et de la ligne J, on trouve des appartements de petite taille. Près d’un cinquième des résidences principales de la ville sont des **deux-pièces**. Les provisions vont où il reste de la place, parfois au-dessus du four, l’endroit le plus chaud de la maison. Un déplacement de deux mètres change déjà la donne : les farines au frais relatif, dans un bocal, et la vaisselle à leur place. Notre technicien vous dira où installer quoi.',
        photo: photoVille('sannois', 'gare.jpg', 'Bâtiment clair de la gare de Sannois, son fronton à horloge et sa balustrade', 'La **gare de Sannois**, sur la ligne J : dans un deux-pièces voisin, un placard au-dessus du four réunit chaleur et farine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Sannois_-_Sannois_(FR95)_-_2024-10-26_-_1.jpg'),
      },
      {
        nom: 'Les résidences et leurs squares',
        texte: 'Quatre résidences principales sur dix datent des années **1971 à 1990**. Dans ces immeubles, les cuisines se superposent et les fenêtres se touchent. Une recette ratée chez vous peut réussir chez le voisin, et la mite circule de l’une à l’autre. Si votre tri est complet et vos bocaux fermés, le problème n’est plus individuel. Nous pouvons rédiger une attestation qui aide le bailleur ou le syndic à faire contrôler les logements contigus.',
        photo: photoVille('sannois', 'square-ribot.jpg', 'Pelouse et platanes d’un square de Sannois, une résidence à l’arrière-plan', 'Un **square de Sannois** devant une résidence : entre deux appartements proches, une mite alimentaire n’a qu’une fenêtre à franchir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Alexandre_Ribot_-_Sannois_(FR95)_-_2024-10-26_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Sannois : le goûteur, ses restes et sa signature',
    intro: 'En cuisine, on reconnaît un convive à ce qu’il laisse dans l’assiette. Croisez les ailes et les dégâts, vous aurez l’espèce. Nous validons votre lecture gratuitement, sur une photo envoyée par WhatsApp.',
    items: [
      {
        nom: 'L’amatrice de noix et de farine',
        texte: 'Son nom dit son goût : **pyrale des fruits secs**. Elle aurait fait honneur au pavé local. Ses ailes associent un gris clair à une teinte **cuivrée**, comme une croûte trop dorée. La femelle disperse de **100 à 300 œufs** sur les denrées ou tout près. Elle vit dans la cuisine, mais on peut la voir voler ailleurs le soir, à distance du paquet qui l’a nourrie.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : grise à l’épaule, cuivrée ensuite, elle porte le nom savant de pyrale des fruits secs.' },
      },
      {
        nom: 'Celle que l’on retrouve dans le placard',
        texte: 'Morte, elle ressemble à une écaille de son. Regardez de plus près : la **limite entre les deux teintes** subsiste sur l’aile. Autour, la farine peut être prise en grumeaux par une soie très fine, et une petite chenille pâle, tirant parfois sur le rose, peut s’y tortiller. La recette, à ce moment-là, est déjà bien avancée.',
        photo: { ...PH_PLODIA, legende: '**Mite alimentaire** sans vie, ailes repliées : ouvrez les boîtes de l’étagère où elle se trouvait.' },
      },
      {
        nom: 'L’amatrice de laine',
        texte: 'Un seul ingrédient l’intéresse : la fibre **animale**. Laine, soie, plume, fourrure, feutre et cuir conviennent à ses larves. L’adulte, blond doré, n’avale rien et s’enfuit dès que la porte s’ouvre. Ses **40 à 50 œufs** passent inaperçus dans les plis. Vous risquez de découvrir le travail des larves bien avant d’apercevoir le papillon.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un doré uni, des ailes étroites, un goût prononcé pour l’obscurité.' },
      },
      {
        nom: 'Ce qui reste dans l’assiette',
        texte: 'Un lainage goûté par les larves présente des creux, des trous à bords flous, des **étuis soyeux** accrochés à la doublure. Les grains minuscules que vous secouez sont leurs crottes, teintes comme le tissu. Le col et les revers partent en premier, car la transpiration les assaisonne. Si aucune soie n’apparaît mais des peaux velues, il s’agit d’un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine entamée** par des larves : creux irréguliers et petits grains au fond de la trame.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi la recette des mites réussit si bien dans une cuisine sannoisienne',
    paras: [
      'Le premier ingrédient passe la porte **dans un cabas**. Farine, amandes, riz, chocolat, nourriture pour chien : un produit peut être infesté avant la caisse, au supermarché comme chez un petit commerçant. Vous n’y êtes pour rien. En revanche, tout se joue à la maison. Un paquet versé dans du verre à joint ne partage plus rien avec ses voisins ; le même paquet replié sur lui-même sert de levain à l’étagère entière.',
      'Le deuxième est la **quantité**. Dans une ville où près de quatre ménages sur dix ne comptent qu’une personne, le grand format en promotion n’est pas toujours une bonne affaire. S’il vous faut une saison pour finir un sac, il traverse plusieurs cycles possibles d’une mite qui, dans la chaleur, n’a besoin que de **vingt-cinq jours**. Achetez pour le mois, et la pâte n’aura pas le temps de lever.',
      'Le troisième est la **tiédeur**. Vingt degrés environ suffisent à faire sortir les papillons de cuisine, et un radiateur proche de l’armoire approche les larves de la penderie des 28 °C qui leur vont le mieux. L’hiver ne nettoie donc rien à l’intérieur. Il peut neiger sur les vignes de la butte et voler des mites dans le salon, le même après-midi.',
      'Le dernier est le **repos**. Aucune recette de mites ne supporte d’être dérangée. Un pull que l’on met, un bocal que l’on ouvre, un tapis que l’on aspire des deux côtés deviennent de mauvais supports. Cherchez à Sannois ce qui repose chez vous depuis un an : la réponse à la question « d’où viennent-elles ? » s’y trouve dans bien des cas.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Sannois (95110) : notre recette, dans l’ordre',
    etapes: [
      { t: 'Lire la commande', x: 'Votre message, vos photos, la pièce concernée : nous reconnaissons l’insecte et nous chiffrons. Une cuisine ou une penderie, c’est **dès 120 € TTC**. Pour davantage, un devis gratuit précise le travail prévu ([tout savoir sur les prix](/tarifs/mites)).' },
      { t: 'Peser les ingrédients', x: 'Sur place, nous relevons ce qui nourrit, ce qui chauffe et ce qui protège les larves. Paquets ouverts, coins de tapis, cartons de laine, étagère voisine du four : chaque élément est montré, puis classé avec vous en trois groupes, à jeter, à assainir, à garder.' },
      { t: 'Passer à la cuisson', x: 'Tout ce qui se décroche s’**aspire**. La **vapeur sèche** prend le relais sur le bois verni, les plinthes et les tissus résistants. Les pièces fines partent au **froid**. Un **insecticide** ne s’ajoute qu’en touche, au creux des fentes, si l’étendue le demande. Rien de tout cela ne concerne la nourriture ni le linge : ils sont mis de côté avant.' },
      { t: 'Goûter, puis ajuster', x: 'Quelques **pièges à phéromones** nous renseignent sur les mâles restants. Le résultat ne convient pas ? La **garantie 1 an** est là pour cela, avec un nouveau passage si besoin. Vous gardez aussi un écrit pour votre bailleur, si vous en avez un.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Sannois (95110) : cinq recettes à faire rater',
    cas: [
      { t: 'Les noix du jardin, suspendues au cellier', x: 'Imaginons un filet accroché à l’automne, puis des papillons en plein hiver. Les coquilles paraissent intactes, mais une poudre fine tombe quand on les remue. Le filet sort du logement, le cellier est vidé, et nous traitons les angles et les trous du mur où des larves ont pu se loger pour se transformer.' },
      { t: 'Le placard au-dessus du four', x: 'Situation type dans un deux-pièces : farine, semoule et chapelure rangées à l’endroit le plus chaud. Chaque tri est suivi d’un retour. Les cocons sont dans les fixations de l’étagère, bien au tiède. Un traitement des fentes met fin au cycle, et les provisions changent de meuble avant d’être rachetées.' },
      { t: 'L’atelier de pâtisserie du dimanche', x: 'Amandes en poudre, noix concassées, cacao, fruits confits : chaque sachet entamé pour un gâteau attend le suivant. Supposons que l’un d’eux grouille. Nous ouvrons les autres sur une plaque claire, gardons ce qui est net, et montrons comment les ranger par boîte, avec une date. La gourmandise n’est pas en cause, le sachet pincé l’est.' },
      { t: 'Le gilet du fond et la penderie du couloir', x: 'Un gilet troué sort de l’armoire, puis on découvre une écharpe collée à la paroi par une toile légère. Ce scénario se règle textile par textile. Lavage à chaud ou nettoyage à sec selon l’étiquette, froid pour la soie, et passage de l’**exterminateur** dans le meuble vide, joints et socle compris.' },
      { t: 'Le tapis glissé sous le lit', x: 'Personne n’a passé l’aspirateur dessous depuis longtemps, et le bord s’effrange. Prenons ce cas tel qu’il se présente : retourner le tapis, repérer les étuis de soie, aspirer les deux faces, passer la vapeur sèche si la fibre l’accepte. Le parquet et la plinthe derrière le lit complètent le traitement.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Sannois : qui règle, quand la recette a mal tourné ?',
    paras: [
      'La règle courante suit la **cause**. Un sachet de noix, un pull, un tapis vous appartiennent : l’élimination des mites qui en sortent est à votre charge, que vous soyez locataire ou non. À Sannois, **46 %** des ménages louent leur logement. La discussion avec le propriétaire est plus simple quand on établit, photos en main, où se trouvait le foyer.',
      'Quand la recette était **déjà au four** avant votre arrivée, le propriétaire reprend la main. La loi du 6 juillet 1989 l’oblige, à son article 6, à livrer des lieux sans nuisibles ni parasites ; service-public.fr en fait aussi un critère du logement décent. Une cuisine équipée où l’on trouve des cocons le premier jour entre dans ce cadre. Écrivez vite, avec des images datées.',
      'Pour les **locaux partagés**, cave commune, gaine, local à poussettes, adressez-vous au syndic. La désinsectisation des parties communes figure dans les charges que le bailleur peut répercuter. Le détail, situation par situation, se lit dans [nuisibles : qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des mites à Sannois ?', a: 'Elle commence à **120 € TTC** pour une pièce. Un garage plus une cuisine, une maison sur trois niveaux ou une réserve de commerce se chiffrent sur devis, gratuitement. Vous trouverez les éléments qui comptent sur la page [tarifs du traitement des mites](/tarifs/mites).' },
    { q: 'Un gâteau aux noix ou à la pâte d’amandes peut-il attirer des mites ?', a: 'Ce sont surtout ses **ingrédients** qui les intéressent : noix, amandes, farine, cacao stockés d’une fournée à l’autre. Un gâteau mangé dans la semaine ne pose pas de problème. Un sachet d’amandes en poudre ouvert depuis l’hiver dernier, si.' },
    { q: 'Nous gardons les noix du jardin, sur la butte : comment éviter les mites ?', a: 'Triez-les, écartez celles qui sont percées ou poudreuses, puis fermez-les dans une boîte rigide. Pour un petit lot qui vous inquiète, un passage de **quatre jours à −18 °C** correspond à ce qu’indique l’université du Kentucky pour des graines. Un filet laissé ouvert au cellier ne protège rien.' },
    { q: 'Mon garage donne sur la rue en pente : est-ce par là que les mites entrent ?', a: 'C’est plutôt ce que vous y rangez qui compte. Un sac de croquettes roulé, un tapis, des cartons de laine leur donnent une raison de rester. Vérifiez ces objets avant d’accuser la porte. Si le garage est vide et propre, cherchez du côté de la cuisine.' },
    { q: 'J’habite seul et je cuisine peu : pourquoi ai-je des mites alimentaires ?', a: 'Justement parce que les paquets durent. Une farine ouverte pour une pâte à crêpes, puis laissée six mois, devient un support idéal. Préférez les **petits formats**, transvasez tout à l’ouverture et gardez un œil sur les produits que vous n’utilisez qu’une fois par saison.' },
    { q: 'Des papillons entrent chez moi depuis l’appartement d’à côté : que puis-je faire ?', a: 'Assurez-vous d’abord que rien n’est touché chez vous, sans oublier les croquettes et les décorations séchées. Parlez-en ensuite à votre voisin et au gestionnaire de la résidence. Notre attestation, qui indique ce que nous avons contrôlé, donne un point de départ neutre à la discussion.' },
    { q: 'Je travaille en décalé : intervenez-vous tard le soir à Sannois ?', a: 'Oui, et le tarif reste identique. Nos équipes travaillent sept jours sur sept. Dites-nous quand la cuisine peut rester libre après le passage, c’est la seule contrainte dont il faut tenir compte pour choisir l’heure.' },
    { q: 'L’ancien logement de ma mère, à Sannois, est rempli de lainages : par où commencer ?', a: 'Par une seule pièce, au jour, avec deux sacs : ce qui porte de la soie ou des trous, et ce qui semble net. N’emportez rien chez vous sans l’avoir contrôlé. Nous pouvons traiter le logement une fois les textiles triés, et vous dire ce qui mérite d’être conservé.' },
    { q: 'Faut-il vider toute la cuisine avant votre passage ?', a: 'Seulement les placards à provisions et ce qui se trouve devant les plinthes. Laissez les paquets sur la table : le technicien veut les voir. La vaisselle peut rester en place, sauf si elle partage l’étagère infestée.' },
    { q: 'Les pâtes et le riz sont-ils concernés, ou seulement la farine ?', a: 'Ils le sont. La mite alimentaire accepte les pâtes, les céréales, les légumineuses et les fruits à coque, avec une préférence pour les **farines grossières**. Un riz où des grains se tiennent par petits paquets doit être jeté, et ses voisins examinés.' },
    { q: 'Pourquoi mes placards propres sont-ils quand même infestés ?', a: 'Parce que la propreté n’est pas un ingrédient de la recette. Une mite cherche de la nourriture sèche ou de la laine, pas de la saleté. Une cuisine impeccable où dort un paquet de semoule entamé lui convient tout à fait.' },
    { q: 'À quelle température faut-il laver un pull infesté ?', a: 'Suivez l’étiquette : un **lavage à chaud** ou un sèche-linge conviennent aux pièces qui les supportent. Les autres vont au nettoyage à sec, ou au congélateur pendant deux semaines au moins, dans un sac fermé, entre −18 et −20 °C. Ne tentez pas un programme trop chaud sur un lainage fragile.' },
    { q: 'Le cuir de mon canapé peut-il nourrir des mites ?', a: 'Le **cuir** fait partie des matières citées pour la mite des vêtements, tout comme le feutre et la plume. Regardez sous les coussins et dans les coutures, là où tout reste immobile. Des étuis de soie à cet endroit justifient de nous envoyer une photo.' },
    { q: 'Un sachet de lavande dans l’armoire peut-il suffire ?', a: 'Non, l’odeur ne fait pas partie des ingrédients que l’on retire. Même un meuble en **cèdre** est rarement efficace, d’après l’université du Kentucky. Un parfum agréable peut même donner l’illusion que tout va bien, pendant que les larves travaillent au dos du manteau.' },
    { q: 'Qu’est-ce qu’un piège à phéromones, au juste ?', a: 'Une petite boîte collante munie d’un leurre. Seuls les **mâles** s’y prennent. Nous nous en servons comme d’un thermomètre de cuisson : il indique où l’on en est, il ne fait pas cuire. Les femelles et les larves l’ignorent.' },
    { q: 'Mon bébé dort dans la pièce à traiter : comment procédez-vous ?', a: 'Dites-le dès l’appel. Nous privilégions alors l’aspiration, la vapeur sèche et le froid dans cette pièce. Si un produit s’avère utile ailleurs, il reste dans les fentes, et nous vous indiquons quand la chambre peut être réoccupée. La literie n’en reçoit jamais.' },
    { q: 'Une seule visite vient-elle à bout des mites ?', a: 'Cela arrive quand la source est identifiée et retirée. Des cocons cachés peuvent encore libérer des papillons ensuite, sans que ce soit un échec. Nous prévoyons un nouveau passage **si besoin**, et la garantie d’un an vous permet de le demander.' },
    { q: 'Les mites des vêtements peuvent-elles aller dans la cuisine ?', a: 'Elles n’y trouveraient rien à leur goût, sauf un torchon de laine ou un tapis. Un papillon qui persiste dans la cuisine a toutes les chances d’appartenir à l’autre espèce. Comparez avec notre article sur [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Quelles villes proches de Sannois couvrez-vous contre les mites ?', a: 'Des pages existent pour [Argenteuil](/mites/argenteuil), [Ermont](/mites/ermont), [Saint-Gratien](/mites/saint-gratien), [Franconville](/mites/franconville) et [Cormeilles-en-Parisis](/mites/cormeilles-en-parisis). Vous habitez plus loin ? Voyez notre [service de traitement des mites](/services/mites), valable dans toute l’Île-de-France.' },
    { q: 'Quel est le numéro d’un exterminateur de mites pour Sannois ?', a: 'Le **07 68 07 72 19**, ou la même ligne sur WhatsApp. Joignez une photo du paquet ou du tissu plutôt qu’une longue description. Un **exterminateur** vous répond, nomme l’insecte et vous dit ce qui peut attendre et ce qui doit sortir du placard maintenant.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Sannois', 'mont Trouillet, moulin, vignes, « pavé de Sannois », gare, logement'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Sannois (95110) : la fiche recette en 7 lignes',
      points: [
        '**Ingrédient principal** : un aliment sec pour l’une, une fibre animale pour l’autre.',
        '**À retirer en premier** : la source, sac, bouquet, tapis ou lainage oublié.',
        '**Où chercher à Sannois** : placard proche du four, garage de la pente, cellier, haut de la penderie.',
        '**Notre traitement** : aspirateur, vapeur sèche, froid, insecticide réservé aux fentes.',
        '**Budget** : à partir de 120 € TTC, devis gratuit dès que plusieurs pièces sont en cause ([prix](/tarifs/mites)).',
        '**Après nous** : un an de garantie, des consignes écrites, une attestation si vous en avez l’usage.',
        '**Urgence** : une équipe joignable 7j/7, week-ends et soirées au tarif de la semaine.',
      ],
    },
    barometre: 'Les durées, tailles et quantités citées ici proviennent des sources publiques énumérées en fin de page. Pour approfondir, deux guides : [en cuisine](/blog/mites-alimentaires-cuisine) et [dans l’armoire](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un doute sur la bestiole avant de tout vider ? Parcourez [la galerie d’identification](/identifier-nuisible) : les insectes du placard et ceux du tapis y sont présentés en images.',
    methodes: {
      titre: 'Traitement anti-mites à Sannois : les ustensiles et leur bon usage',
      intro: 'Un bon plat se fait avec peu d’outils bien choisis. Voici les nôtres, avec ce que chacun sait faire et ce qu’il ne faut pas lui demander.',
      items: [
        { t: 'Le tamis : trier et aspirer', x: 'Verser, étaler, regarder, puis aspirer trous d’étagère et bords de moquette. C’est l’étape la moins spectaculaire et la plus déterminante. Elle enlève physiquement une bonne part des œufs, des larves et des cocons.' },
        { t: 'Le cuiseur : la vapeur sèche', x: 'Une vapeur très chaude et peu mouillée s’introduit sous les baguettes et dans la trame des tapis. Elle convient aux supports solides, pas à une soie ni à un placage décollé. Son action s’arrête quand l’appareil s’éloigne.' },
        { t: 'Le congélateur : le froid prolongé', x: 'Réservé aux textiles qui craignent la chaleur. Le sac doit être étanche et la durée respectée, en **semaines** et non en heures. Cela ne traite pas le meuble d’où vient le vêtement, qui réclame son propre passage.' },
        { t: 'La pincée : l’insecticide ciblé', x: 'Une application mesurée, dans les fissures et derrière ce qui ne se démonte pas, par un technicien Certibiocide. Trop loin du foyer, elle ne sert à rien ; sur une denrée ou un vêtement, elle est exclue.' },
        { t: 'La minuterie : les pièges de contrôle', x: 'Ils ne remplacent aucun des outils précédents. Placés après le traitement, ils montrent si la population baisse au rythme attendu et sonnent l’alerte si elle repart.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous appeler pour des mites à Sannois plutôt que recommencer le tri',
      items: [
        { t: 'Le troisième tri ne vaut pas mieux que le premier', x: 'Si les papillons reviennent, l’ingrédient oublié n’est pas dans le placard. Notre **société de désinsectisation** le cherche ailleurs : garage, cellier, décoration, tapis.' },
        { t: 'Une lecture juste des indices', x: 'Soie, crottes, mues, couleur des ailes : nous savons à qui attribuer chaque reste, mite de cuisine, mite de penderie ou anthrène.' },
        { t: 'Une méthode par matière', x: 'Bois, tapis, fourrure, carrelage : à chaque support son traitement, expliqué avant d’être appliqué.' },
        { t: 'Un montant connu d’avance', x: 'Pas de surprise au moment de payer : le prix donné sur photos est celui de la visite, quel que soit le jour.' },
        { t: 'Des conseils de rangement faits pour chez vous', x: 'Une cuisine de poche et une maison avec cellier n’appellent pas les mêmes boîtes. Nous vous disons où placer les vôtres.' },
        { t: 'Un passage qui ne s’affiche pas', x: 'Voiture neutre sur simple demande. Personne, dans la résidence, n’a besoin de connaître le contenu de vos placards.' },
      ],
    },
    attente: {
      titre: 'Avant le traitement à Sannois : cinq gestes utiles, cinq faux pas',
      faire: [
        'Étaler le contenu d’un paquet douteux sur une **plaque claire** et le photographier.',
        'Nouer le sac des denrées infestées et le sortir **sans attendre**.',
        'Éloigner les farines saines du **four** et du réfrigérateur.',
        'Vérifier le **filet de noix**, les graines, les bouquets d’épis.',
        'Garder les lainages atteints **à part**, chacun dans un sac.',
      ],
      eviter: [
        'Vaporiser un insecticide du commerce près des **aliments**.',
        'Cuisiner la partie du paquet qui **semble propre**.',
        'Transporter les cartons du garage vers une **chambre**.',
        'Aspirer sans vider ensuite l’appareil **hors du logement**.',
        'Remettre un pull troué dans l’armoire en remettant son sort **à plus tard**.',
      ],
      note: 'Vous voyez de petites larves velues dans la laine plutôt que des fils ? Ce n’est pas la même recette : direction notre article sur [les anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Sannois, la note dépend de trois choses : l’insecte, la surface à reprendre et la fragilité de ce qu’il faut sauver. Le chiffrage se fait à distance, sur photos, et ne vous engage à rien.',
    garantie: {
      titre: 'Des mites malgré le traitement à Sannois : comment joue la garantie',
      paras: [
        'Accordez quelques semaines à la recette pour finir de rater. Des papillons nés de cocons antérieurs peuvent encore apparaître, de moins en moins. Tant qu’aucune larve ne se montre et que les paquets restent nets, il n’y a rien à refaire.',
        'Si la tendance s’inverse, contactez-nous avec une photo. Durant **douze mois**, nous revenons examiner ce qui aurait pu échapper à la visite initiale, du dessus des meubles au fond du garage, et nous reprenons le traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels de Sannois : protéger une réserve des mites',
      intro: 'Un fournil, une cantine, un vestiaire de spectacle : partout où l’on stocke du sec ou de la laine, les ingrédients sont réunis. Nos modalités pour les entreprises sont sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Boulangers et pâtissiers', x: 'Farines, amandes, noisettes, cacao : un inventaire complet de ce qu’aime la pyrale des fruits secs. Nous inspectons la réserve sac par sac et traitons les fentes une fois les denrées sorties.' },
        { t: 'Restauration et cuisines collectives', x: 'La lutte contre les nuisibles découle du règlement (CE) n° 852/2004 sur l’hygiène alimentaire. Chaque passage donne lieu à une attestation que vous pouvez classer avec vos autres contrôles.' },
        { t: 'Animaleries et jardineries', x: 'Graines, croquettes, foin en vrac : nous vérifions les bas de rayon et les sacs percés, puis nous installons des pièges de suivi là où les lots arrivent.' },
        { t: 'Salles de spectacle et loges', x: 'Costumes de laine, rideaux, chapeaux : le traitement du local se programme un jour sans représentation, sur devis, les pièces fragiles étant isolées auparavant.' },
      ],
    },
    prevention: {
      titre: 'Garder une cuisine sannoisienne sans mites : cinq tours de main',
      items: [
        { t: 'Acheter ce que l’on mange', x: 'Un format adapté au foyer vaut mieux qu’un grand sac bradé. Ce qui se termine vite n’a pas le temps d’être colonisé.' },
        { t: 'Écrire la date d’ouverture', x: 'Un trait de feutre sur la boîte suffit. Le jour où vous lirez une date de l’an dernier, vous saurez quoi vérifier.' },
        { t: 'Mettre la farine au frais', x: 'Loin du four et du radiateur, dans un récipient hermétique. La chaleur est un accélérateur dont vous pouvez vous passer.' },
        { t: 'Laver la laine avant l’été', x: 'Un lainage propre, sec et enfermé n’offre plus ni nourriture facile ni accès. Un lainage rangé avec sa sueur offre les deux.' },
        { t: 'Remuer ce qui repose', x: 'Un tour au garage, un coup d’aspirateur sous le lit, l’envers du tapis au printemps et à l’automne : le mouvement est l’ingrédient que les mites détestent.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Sannois (95110) : quand il faut arrêter la cuisson',
      paras: [
        'Des larves dans les placards d’une cantine, une fête de famille avec la farine infestée, un costume de scène qui se troue avant la première : dans ces cas d’**urgence**, inutile d’attendre lundi. Nous répondons les soirs, les week-ends et les jours fériés, sans rien ajouter au prix.',
        'Un appel au **07 68 07 72 19** ou une photo sur WhatsApp lance la démarche. Nous vous disons quoi sortir, quoi garder et combien coûte le traitement, puis nous fixons un rendez-vous à Sannois.',
      ],
    },
    mairieNote: 'Pour des mites chez soi, la **mairie** de Sannois n’a pas de rôle à jouer : le sujet se règle entre l’occupant, le **propriétaire** et, dans un immeuble, le **syndic**. Son service d’hygiène peut être sollicité si un logement à l’abandon ou très dégradé entretient des insectes dans le voisinage.',
  },
}

export default fiche
