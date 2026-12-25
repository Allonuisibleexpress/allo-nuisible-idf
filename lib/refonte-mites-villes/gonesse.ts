// Mites à Gonesse (25/12/2026). Angle : le pain et le drap. Gonesse fut connue pour son drap de laine puis pour son pain : exactement ce que mangent les deux mites. On raisonne tantôt en drapier (fibre, pli, lisière), tantôt en boulanger (grain, sac, fournil), et le traitement change de métier avec l’insecte.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/gonesse.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95277', 'Gonesse')
const INSEE = { label: 'Insee, comparateur de territoires, Gonesse (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95277' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Gonesse fut connue pour son drap de laine, puis pour son pain. Aujourd’hui, deux insectes s’intéressent encore à ces deux spécialités : une mite mange la laine, l’autre la farine. Selon ce qui vous arrive, nous venons en drapier ou en boulanger, avec le traitement qui convient à la penderie ou au garde-manger.',
  societe: {
    titre: 'Société de désinsectisation à Gonesse (95500) : une mite pour le drap, une mite pour le pain',
    paras: [
      'Peu de villes résument aussi bien notre sujet. Au Moyen Âge, Gonesse était réputée pour la **gaunace**, un drap de laine fabriqué grâce aux moulins à drap du Croult. Plus tard, son **pain mollet**, pétri avec le blé du terroir, a pris le relais de sa réputation (Wikipédia). De la laine, de la farine : voilà, à une nuance près, les menus de la **mite des vêtements** et de la **mite alimentaire**. Notre **société de désinsectisation** traite les deux, sans jamais employer pour l’une la recette de l’autre.',
      'Le drapier connaît ses étoffes au toucher, il en regarde l’envers et la lisière. Le boulanger ouvre ses sacs, passe la main au fond, écarte ce qui colle. Nous faisons pareil chez vous. Sur les **20,30 km²** de la commune, où vivent **27 707 habitants** (Insee), une moitié environ du territoire reste agricole ou boisée ; l’autre rassemble un centre ancien, des pavillons et des immeubles. Les armoires et les réserves y sont très différentes, le regard reste le même.',
      'Depuis **Saint-Maurice**, nos techniciens **Certibiocide** empruntent l’A86 puis l’A1, du lundi au dimanche, sans majorer les soirées. Le sac de farine a été éventré par des dents ? Adressez-vous à la [dératisation à Gonesse](/deratisation/gonesse). C’est votre peau, et non votre pull, qui porte des marques ? Regardez la page [punaises de lit à Gonesse](/punaises-de-lit/gonesse).',
    ],
  },
  chiffres: [
    { valeur: '27 707', texte: 'habitants à Gonesse sur 20,30 km², soit 1 365 par km² : des quartiers habités entourés de terres à blé.', source: GEO },
    { valeur: '33,8 %', texte: 'des logements gonessiens étaient des maisons en 2023, et 64,9 % des appartements. Il y a donc deux manières de stocker la laine et la farine.', source: INSEE },
    { valeur: '28 °C', texte: 'environ, la température idéale des larves qui rongent les lainages. L’armoire collée au radiateur leur plaît plus que la cave.', source: WIKI_TINEOLA },
    { valeur: '300 œufs', texte: 'au maximum pour une femelle de mite alimentaire, 100 au minimum : de quoi occuper tout un rayon de farines.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Gonesse : côté laine, côté farine, quartier par quartier',
    intro: 'Voici où nous mettons la casquette du drapier, où nous prenons celle du boulanger, et les endroits où il faut les deux.',
    zones: [
      {
        nom: 'Le centre ancien, les fermes et leurs greniers',
        texte: 'Porche à pigeonnier de **Coulanges**, colombier d’Orgemont, longues façades de la rue de Paris : le centre garde la trace des grandes fermes. Dans un logement aménagé sous ces toits, le drapier passe le premier. Un **nid** délaissé contient des plumes, que la mite des vêtements consomme aussi bien que la laine. Un comble devenu chambre cache parfois l’ancien vide sous la pente. On cherche là avant d’accuser l’armoire.',
        photo: photoVille('gonesse', 'ferme-coulanges.jpg', 'Le porche à pigeonnier de la ferme de Coulanges à Gonesse', 'Le **porche à pigeonnier de Coulanges** : dans un comble aménagé, les plumes d’un vieux nid peuvent nourrir les mites des vêtements.', 'P.poschadel', 'CC BY-SA 2.0 fr', 'https://commons.wikimedia.org/wiki/File:Gonesse_(95),_ancienne_ferme_de_Coulanges_avec_pigeonnier,_XVIIIe_s.,_rue_de_Paris.jpg'),
      },
      {
        nom: 'Saint-Nicolas et les bords du Croult',
        texte: 'Les moulins à drap du Croult ont fait la réputation de la ville. Rue Saint-Nicolas, un ancien moulin est aujourd’hui converti en logements. Près de la rivière, on peut se préoccuper d’abord de l’humidité ; les larves de mites, elles, se soucient de **tranquillité**. Le tapis sous le lit, la malle dans l’entrée, le fauteuil tendu de laine valent une vérification. Passez la main sous le bord du tapis, là où aucun pas ne le tasse : c’est la lisière que le drapier inspecte.',
        photo: photoVille('gonesse', 'rue-saint-nicolas.jpg', 'Longue maison de brique rouge aux chaînages de pierre avec décor de fleurs de lys, volets gris, toit de tuiles percé de fenêtres de toit, maisons blanches aux volets bleus à côté, rue Saint-Nicolas à Gonesse', 'La **rue Saint-Nicolas** : dans ces maisons, le bord caché d’un tapis de laine est le premier endroit où chercher des larves.', 'P.poschadel', 'CC BY-SA 2.0 fr', 'https://commons.wikimedia.org/wiki/File:Gonesse_(95),_rue_Saint-Nicolas_(1).jpg'),
      },
      {
        nom: 'La Fauconnière, le garde-manger d’immeuble',
        texte: 'Au bord des champs, les immeubles de la **Fauconnière** dessinent des zigzags. Dans une cuisine d’appartement, c’est au boulanger de travailler. Il aligne les sacs, les ouvre, incline la farine à la lumière. Un sac de cinq kilos met du temps à se vider, et la mite alimentaire boucle parfois un cycle en **25 jours**. Mieux vaut le répartir dans trois contenants que de le rouvrir chaque semaine. Un papillon persistant après ce tri ? Une question polie sur le palier peut aider.',
        photo: photoVille('gonesse', 'fauconniere.jpg', 'Vue aérienne du quartier de la Fauconnière à Gonesse, ses immeubles en zigzag au bord des champs', 'La **Fauconnière** vue du ciel, au bord des champs : dans ces cuisines, un grand sac de farine se partage en bocaux pour freiner les mites.', 'Artemco', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:La_Fauconni%C3%A8re.jpg'),
      },
      {
        nom: 'Les rues de pavillons, la buanderie ou le cellier',
        texte: 'Un pavillon réunit parfois dans une seule pièce le linge à repasser, les conserves, les croquettes et la réserve de farine. Le drap et le pain sur la même étagère : les deux métiers doivent s’entendre. Nous séparons d’abord les familles d’objets, à gauche ce qui se mange, à droite ce qui se porte. L’enquête devient lisible, et l’on découvre laquelle des deux mites vit là. Il arrive que ce soit **ni l’une ni l’autre**, mais un simple passage vers une troisième pièce.',
        photo: photoVille('gonesse', 'pavillon-rue-claret.jpg', 'Pavillon de plain-pied au toit de tuiles avec décor de croisillons blancs, marquise au-dessus de la porte, jardinières de géraniums rouges, clôture et portillon, rue Claret à Gonesse', 'Un pavillon de la **rue Claret** : quand linge et provisions partagent un cellier, on les sépare avant de chercher les mites.', 'P.poschadel', 'CC BY-SA 2.0 fr', 'https://commons.wikimedia.org/wiki/File:Gonesse_(95),_un_pavillon,_rue_Claret.jpg'),
      },
      {
        nom: 'La plaine, les zones d’activité et leurs dépôts',
        texte: 'Entre l’A1, l’A3 et les labours, la commune accueille des entreprises et des cultures. Dans un dépôt, la question change d’échelle : une palette de tapis, un lot de céréales, un arrivage de coussins en plumes. Rien ne permet de dire que les champs apportent des mites en ville. En revanche, une **marchandise** peut en contenir dès sa livraison. Nous conseillons un emplacement d’attente, à l’écart, où un lot se contrôle avant de rejoindre les autres.',
        photo: photoVille('gonesse', 'triangle.jpg', 'Les champs du Triangle de Gonesse vus du chemin de la Justice, une ligne d’arbres à l’horizon', 'Les champs du **Triangle de Gonesse** : ce ne sont pas les cultures mais les denrées stockées qu’il faut surveiller contre les mites alimentaires.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Triangle_de_Gonesse_vue_du_chemin_de_la_Justice_vers_le_Nord.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Gonesse : le client du drapier et celui du boulanger',
    intro: 'Quatre images suffisent pour savoir à quel comptoir s’adresse l’insecte que vous avez vu. Si l’hésitation demeure, votre propre photo tranchera.',
    items: [
      {
        nom: 'Chez le boulanger : la mite alimentaire',
        texte: 'Elle porte un tablier en deux morceaux : **gris clair** au col, **cuivre** au bas. Sur le mur blanc d’une cuisine, elle se confond avec une écaille de peinture. Elle ne touche pas au pain que vous mangez, elle repère la denrée où déposer ses œufs. Farine grossière, semoule, noix, chocolat et céréales font partie de ses adresses.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, visiteuse des farines et des fruits secs : ailes gris clair, puis cuivrées.' },
      },
      {
        nom: 'La même, au fond du sac',
        texte: 'Le boulanger qui trouve ce papillon mort dans sa farine ne tamise pas : il écarte le sac entier. Faites comme lui. Autour, la poudre forme des **boulettes** tenues par de la soie, et une larve claire à reflets roses peut remuer dessous. Celle-ci mesure jusqu’à 14 mm avant de partir chercher un angle pour son cocon.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : dans un sac de farine, elle condamne le sac et fait contrôler l’étagère.' },
      },
      {
        nom: 'Chez le drapier : la mite des vêtements',
        texte: 'Habit **doré**, sans motif, d’une taille inférieure ou égale à dix millimètres. Elle ne se montre guère : une ouverture de porte, un pli qui bouge, plus rien. L’adulte n’a pas d’appétit. Ses larves en ont pour elle : elles s’attaquent aux fibres d’**origine animale**, depuis la laine du manteau jusqu’au feutre du chapeau.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : l’ennemie du drap de laine, dorée et amie de l’ombre.' },
      },
      {
        nom: 'Le drap après son passage',
        texte: 'Le professionnel tend l’étoffe devant la fenêtre. Il y voit des **jours irréguliers**, un duvet disparu par endroits, des grains de la nuance du tissu. Le col et l’envers des revers sont les plus touchés, la sueur les rend attirants. Si l’on ne relève aucune soie mais des peaux velues, l’anthrène mange à la même enseigne.',
        photo: { ...PH_DEGATS, legende: 'Un **drap de laine attaqué par les mites** : jours irréguliers, duvet rasé, petites crottes.' },
      },
    ],
  },
  local: {
    titre: 'Laine ou farine : pourquoi les mites restent dans une maison gonessienne',
    paras: [
      '**Une histoire de mouture.** Les larves de mite alimentaire ont une préférence pour les farines grossières. Farine complète, son, semoule, flocons : ce que l’on achète pour faire son pain soi-même leur convient parfaitement. Le problème n’est pas d’en avoir, c’est de l’oublier. Une machine à pain rangée après trois essais laisse derrière elle un demi-sac entamé, et ce demi-sac travaille tout seul.',
      '**Une histoire de chaleur.** Le fournil est chaud, votre cuisine l’est aussi. À partir d’une vingtaine de degrés, les papillons se forment en toute saison, ce qui explique les apparitions de janvier. L’étagère au-dessus du four, commode pour garder les farines sèches, est donc la moins bien choisie. Un placard bas, frais et propre leur est moins favorable.',
      '**Une histoire de fibre.** Le drap ancien était en pure laine, comme le manteau que l’on se transmet. Ces pièces-là ont du poids, on les garde, on ne les porte plus. Leur immobilité est une invitation. À l’inverse, une veste mise chaque semaine est rarement touchée. Avant de traiter toute la garde-robe, demandez-vous ce qui n’a pas quitté son cintre depuis deux hivers.',
      '**Une histoire de restes.** Le drapier avait ses chutes, le boulanger ses fonds de sac. Chez vous, ce sont le bout de feutrine dans la boîte à couture, les miettes derrière le grille-pain, la patte de fourrure d’un vieux col, le bouquet de blé séché rapporté d’une promenade. Aucun de ces restes ne se remarque. Tous figurent sur la liste que le technicien parcourt avec vous.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Gonesse (95500) : deux métiers, quatre étapes',
    etapes: [
      { t: 'La commande', x: 'Vous envoyez une image et quelques mots : cuisine ou armoire, depuis quand, combien de pièces. Nous annonçons l’espèce et le prix, qui débute à **120 € TTC**, avec un devis gratuit pour une surface plus grande ou un local d’entreprise ([tous les prix contre les mites](/tarifs/mites)).' },
      { t: 'L’examen de la matière', x: 'En boulanger : sacs, boîtes, tiroirs, dessus de meubles, angles du plafond. En drapier : tringle, lisières de tapis, envers des fauteuils, malles, combles. La matière la plus abîmée indique le foyer.' },
      { t: 'La façon', x: 'Côté cuisine, tri, aspiration, **vapeur sèche** sur les tablettes. Côté laine, aspiration, vapeur ou **froid** selon l’étoffe. Un insecticide complète le traitement au fond des fissures si l’infestation l’exige. Il ne touche ni aliment, ni vêtement, ni lit.' },
      { t: 'Le contrôle', x: 'Pièges à phéromones pour suivre les mâles, conseils de rangement, attestation écrite. Notre **garantie d’un an** prend effet, un autre passage étant prévu si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Gonesse (95500) : cinq cas d’école, du pétrin à la penderie',
    cas: [
      { t: 'Le pain maison abandonné', x: 'Cas imaginé : un sac de farine complète, des graines de tournesol, le tout dans un panier du cellier. Des papillons s’y sont établis. On écarte le panier, on ouvre ce qui l’entourait, puis on traite l’étagère et le mur. Le matériel de cuisine se lave et se garde.' },
      { t: 'Le manteau de drap hérité', x: 'Superbe, lourd, jamais porté, troué aux poignets. Dans cette situation type, on l’isole en premier et l’on contrôle ce qui pendait à côté. S’il est encore solide, le nettoyage à sec ou le froid le remettent en sûreté. L’armoire, vidée, reçoit le traitement.' },
      { t: 'Le cellier partagé entre linge et provisions', x: 'Supposons des papillons gris et des trous dans une couverture, dans la même pièce. On croit à une seule infestation. On en trouve deux, chacune avec sa source. Le devis les réunit, le technicien les traite l’une après l’autre.' },
      { t: 'Les épis décoratifs du salon', x: 'Un bouquet de blé séché dans un vase, choisi en souvenir du pain d’ici. Ses grains nourrissent les larves aussi bien qu’une boîte de céréales. Il part à la poubelle, dehors, puis l’on vérifie les rideaux et l’angle du plafond au-dessus de lui.' },
      { t: 'Le fournil ou la supérette', x: 'Prenons des sacs posés à même une palette, contre un mur. La larve a gagné la fente entre plinthe et carrelage. Le lot atteint est mis à part, le mur dégagé, les fentes traitées en dehors de la production. Le responsable reçoit un écrit pour ses contrôles.' },
    ],
  },
  quiPaie: {
    titre: 'Qui paie le traitement des mites à Gonesse ?',
    paras: [
      'En pratique, celui dont la laine ou la farine a servi de repas. Un sac contaminé, un pull rangé sans lavage : l’**occupant** prend la dépense à son compte, qu’il soit l’un des **43,2 %** de ménages propriétaires de la commune (Insee) ou locataire.',
      'Le **propriétaire bailleur** doit intervenir si le logement hébergeait déjà des mites à votre arrivée. C’est une conséquence de l’article 6 de la loi du 6 juillet 1989, et du critère de décence rappelé par service-public.fr sur les animaux nuisibles. Faites constater rapidement ce que vous trouvez : moquette de laine percée, cocons au plafond, papillons dans une cuisine vide.',
      'Dans une copropriété ou une résidence sociale, une chaufferie, une cave commune ou une toiture occupée par des oiseaux dépendent du **syndic** ou du bailleur. Une opération de désinsectisation sur ces parties peut se retrouver dans les charges récupérables. L’attestation que nous rédigeons situe la source, ce qui aide chacun à prendre sa part. Voir [le partage des frais entre locataire, bailleur et syndic](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’un traitement contre les mites à Gonesse ?', a: 'Une cuisine seule ou une penderie seule : **120 € TTC** en prix de départ. Les deux ensemble, une maison ou un commerce : devis gratuit, établi d’après vos images ([grille tarifaire](/tarifs/mites)).' },
    { q: 'Je fais mon pain à la maison : comment protéger ma farine des mites ?', a: 'Achetez la quantité de quelques fournées, versez-la dans une boîte à joint et finissez-la avant d’en ouvrir une autre. Les farines complètes demandent plus d’attention que la farine blanche, car les larves les préfèrent.' },
    { q: 'Peut-on tamiser une farine où l’on a vu une larve ?', a: 'Non, jetez-la. Un tamis retient la chenille, pas l’ensemble des œufs, des crottes et des débris. Mettez le sac dans un autre sac, fermez, et sortez-le du logement avant de contrôler ses voisins.' },
    { q: 'Les champs de blé autour de Gonesse expliquent-ils mes mites alimentaires ?', a: 'Rien ne permet de l’affirmer. Votre infestation vient bien plus sûrement d’une denrée stockée. Commencez par les sacs ouverts, puis les graines pour animaux et les bouquets d’épis.' },
    { q: 'J’ai un manteau en drap de laine épais : est-il plus fragile qu’un pull ?', a: 'Il nourrit les larves de la même manière. Son épaisseur retarde seulement le moment où l’on voit le jour au travers. Passez la main à rebrousse-poil sur le col et regardez les coutures : un duvet rasé est un signal précoce.' },
    { q: 'Mon logement est aménagé dans une ancienne ferme : que faut-il surveiller ?', a: 'Le dessous du toit et les vides derrière les cloisons basses. Des oiseaux ont pu y nicher. Leurs plumes attirent la mite des vêtements. Prévenez-nous s’il existe une trappe, et ne touchez pas à un nid encore occupé.' },
    { q: 'À la Fauconnière, faut-il que tout l’escalier soit traité ?', a: 'Pas par principe. On traite les logements où l’on trouve une source, et l’on informe les autres. Si plusieurs cuisines voisines sont concernées, un passage groupé organisé par le gestionnaire sera plus efficace.' },
    { q: 'Un tapis en laine près du radiateur risque-t-il davantage ?', a: 'La chaleur accélère la croissance des larves, au mieux vers 28 °C. Mais c’est l’absence de passage qui compte le plus. Aspirez les bords et l’envers, et tournez le tapis d’un quart de tour quand vous déplacez les meubles.' },
    { q: 'Une même intervention peut-elle couvrir la cuisine et la chambre ?', a: 'Oui. Prévenez-nous dès le devis pour que le technicien prévoie le temps et le matériel. Il cherchera deux foyers. Pour comprendre pourquoi l’un ne vient pas de l’autre, lisez [mite de cuisine, mite d’armoire](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Du pain sec dans un sac en tissu peut-il attirer les mites ?', a: 'Un produit de céréales oublié longtemps peut nourrir des larves. Gardez le pain à mettre en chapelure dans une boîte fermée, et videz le sac à pain jusqu’aux miettes avant de le laver.' },
    { q: 'Est-il dangereux d’avoir dormi sous une couverture infestée ?', a: 'Les mites ne piquent pas et ne se nourrissent pas de l’homme. Une réaction allergique est possible chez certaines personnes avec la mite des vêtements. En cas de gêne, consultez, et gardez la couverture dans un sac fermé en attendant.' },
    { q: 'Quel froid faut-il pour un lainage, quel froid pour un sac de graines ?', a: 'Pour le textile : au moins deux semaines entre −18 et −20 °C, sous emballage étanche. Pour un petit sac de graines : quatre jours à −18 °C, d’après l’université du Kentucky. Dans les deux cas, on attend le retour à température avant d’ouvrir.' },
    { q: 'Les mites peuvent-elles venir d’un carton neuf de céréales ?', a: 'Oui, une contamination peut avoir eu lieu avant la vente, sans défaut visible. Prenez une photo si vous vous en apercevez dès l’ouverture. Le carton lui-même n’arrête pas des larves décidées à sortir.' },
    { q: 'Que pensez-vous du bois de cèdre pour garder un drap de laine ?', a: 'C’est agréable, rarement efficace selon l’université du Kentucky. Un lavage et une housse étanche protègent mieux. Évitez aussi les vieilles boules au paradichlorobenzène : cet usage biocide est interdit dans l’Union européenne depuis 2008.' },
    { q: 'Un piège collant posé dans le placard me dira-t-il où est la source ?', a: 'Non. Il indique la présence de mâles, pas leur point de départ. Pour localiser le foyer, il faut ouvrir et regarder. Nous employons ces pièges après le traitement, pour comparer.' },
    { q: 'Dois-je quitter mon logement pendant l’intervention ?', a: 'En général, il suffit de libérer la pièce concernée. Si un insecticide est appliqué dans les fentes, le technicien fixe le délai avant d’y revenir, pour vous comme pour vos animaux. La vapeur et l’aspiration ne laissent aucun produit.' },
    { q: 'Pourquoi mes placards sont-ils encore visités après une première tentative ?', a: 'Parce qu’il restait une denrée, ou des cocons hors du placard. La larve mûre s’éloigne de la farine et grimpe. On peut donc avoir tout jeté et voir encore naître des papillons pendant un temps.' },
    { q: 'Que couvre exactement votre garantie contre les mites ?', a: 'Le retour des mites dans l’année qui suit notre traitement. Vous signalez, vous envoyez une photo, nous cherchons la cause et nous retraitons si besoin.' },
    { q: 'Dans quelles villes proches de Gonesse intervenez-vous ?', a: 'Dans toutes. Six voisines ont leur page mites : [Goussainville](/mites/goussainville), [Villiers-le-Bel](/mites/villiers-le-bel), [Aulnay-sous-Bois](/mites/aulnay-sous-bois), [Le Blanc-Mesnil](/mites/le-blanc-mesnil), [Villepinte](/mites/villepinte) et [Tremblay-en-France](/mites/tremblay-en-france). Pour le reste de l’Île-de-France : [service mites](/services/mites).' },
    { q: 'Comment réserver un passage ?', a: 'Appelez l’**exterminateur** au **07 68 07 72 19**, ou écrivez-lui sur WhatsApp en joignant la photo du sac ou du vêtement. Le devis est gratuit et la date se fixe avec vous, tous les jours de la semaine.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Gonesse', 'Croult, drap de laine, pain de Gonesse, fermes et colombiers, Fauconnière, occupation des sols'),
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
      titre: 'Se débarrasser des mites à Gonesse (95500) : ce que disent le drapier et le boulanger',
      points: [
        '**Le boulanger** : un sac où la farine colle se jette, et ses voisins s’ouvrent.',
        '**Le drapier** : un lainage immobile se retourne, se lave, puis s’enferme.',
        '**Les deux** : ce sont les larves qui mangent, jamais les papillons.',
        '**Notre traitement** : aspiration, vapeur sèche, froid, insecticide dans les seules fissures.',
        '**Notre prix** : 120 € TTC pour commencer, devis pour deux foyers ou plus ([tarifs](/tarifs/mites)).',
        '**Notre promesse** : un an de garantie et un écrit.',
        '**Notre disponibilité** : en urgence comme sur rendez-vous, 7 jours sur 7.',
      ],
    },
    barometre: 'D’où viennent ces nombres ? D’universités et d’encyclopédies que nous listons au bas de la page. Les amateurs de pain liront [notre article sur les mites alimentaires](/blog/mites-alimentaires-cuisine), les amateurs de belle laine [celui sur les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Dans la farine, on peut aussi rencontrer de petits coléoptères. Faites la différence en images avec [notre outil pour identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Traitement anti-mites : les gestes du fournil et ceux de l’atelier de drap',
      intro: 'La méthode suit la matière. Le technicien commence par la plus douce qui puisse fonctionner et vous explique pourquoi il en ajoute une autre.',
      items: [
        { t: 'Vider et aspirer, comme au fournil', x: 'On retire les sacs, on brosse, on aspire les rainures, les perforations et le haut des murs. Toute poussière de farine laissée sur place reste un repas possible.' },
        { t: 'Passer la vapeur', x: 'Le drapier s’en sert pour l’étoffe, nous pour atteindre les larves. Tablettes, plinthes, tapis solides et sièges la reçoivent, à condition que la matière l’accepte.' },
        { t: 'Mettre au froid', x: 'Drap fin, fourrure, soie, chapeau : sac hermétique, deux semaines ou davantage, de −18 à −20 °C. La fibre ne bouge pas, les insectes ne survivent pas à un séjour assez long.' },
        { t: 'Traiter les fissures', x: 'Quand des larves ont quitté leur support, un technicien Certibiocide dépose un insecticide là où elles se cachent. Les provisions et le linge sont évacués auparavant.' },
        { t: 'Compter les mâles', x: 'Le piège à phéromones est notre registre. Des prises qui diminuent confirment l’élimination, des prises stables signalent un reste à découvrir.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte aux Gonessiens',
      items: [
        { t: 'Deux compétences', x: 'La cuisine et la penderie réclament des gestes distincts. Un seul technicien maîtrise les deux.' },
        { t: 'Un compte juste', x: 'Le montant est donné à l’avance, identique un mardi matin et un dimanche soir.' },
        { t: 'Le goût de la matière', x: 'On ne chauffe pas une soie, on ne pulvérise pas une farine. Chaque support a sa solution.' },
        { t: 'Le temps de chercher', x: 'Combles, cellier, dessous de meubles : l’intervention ne commence pas avant que la source soit cernée.' },
        { t: 'De la retenue', x: 'Ni reproche ni commentaire. Une voiture banalisée peut être demandée pour une maison ou un commerce.' },
        { t: 'Un papier utile', x: 'Attestation d’intervention pour le bailleur, le syndic ou un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Gonesse : le bon geste selon la matière',
      faire: [
        'Verser un peu de **farine sur une assiette sombre** et observer.',
        'Tenir un **lainage devant une lampe**, envers vers vous.',
        'Séparer ce qui **se mange** de ce qui **se porte**.',
        'Mettre dehors, en sac noué, la denrée **habitée**.',
        'Écrire la **date d’ouverture** sur les paquets que vous gardez.',
      ],
      eviter: [
        'Mélanger un **reste de farine** ancienne avec la nouvelle.',
        'Traiter un placard à pain avec un **aérosol** insecticide.',
        'Brosser un manteau infesté **dans la chambre**.',
        'Laisser les **épis séchés** « parce qu’ils sont jolis ».',
        'Compter sur des **boules antimites** d’un autre âge.',
      ],
      note: 'Un lainage percé, propre de toute soie, avec des mues à poils : ce n’est pas l’affaire du drapier habituel, mais celle de l’anthrène. Voyez [son origine et son traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix d’un traitement contre les mites à Gonesse se calcule comme un ouvrage : le nombre de pièces, la matière, un foyer ou deux. Le devis arrive avant la visite et ne coûte rien.',
    garantie: {
      titre: 'Garantie d’un an contre les mites à Gonesse : le travail repris si besoin',
      paras: [
        'Un artisan revient sur son ouvrage quand un défaut apparaît. Nous aussi. Dans les jours qui suivent, laissez une petite marge : des papillons déjà formés peuvent encore sortir de leur cocon. Leur nombre doit diminuer, leurs larves ne doivent plus se voir.',
        'Si une farine récente se met à **coller** ou si un drap contrôlé montre un **jour nouveau**, prévenez-nous sans attendre. La garantie court durant **un an** sur les deux espèces traitées, et nous reprenons la recherche avant de reprendre le traitement.',
      ],
    },
    pros: {
      titre: 'Professionnels de Gonesse : boulangers, hôteliers, marchands de tissu et entrepôts',
      intro: 'Le pain et le drap se vendent toujours, et les mites suivent les stocks. Nous travaillons avant l’ouverture, après la fermeture ou le week-end ([page professionnels](/professionnels)).',
      items: [
        { t: 'Boulangeries et pâtisseries', x: 'Contrôle des silos, des sacs, du dessous des tables, puis traitement des fentes hors production. Le règlement (CE) n° 852/2004 fixe l’obligation de maîtriser les nuisibles.' },
        { t: 'Hôtels', x: 'L’Insee en recense quatre dans la commune. Moquettes, plaids, oreillers en plumes : une chambre suspecte est fermée, inspectée et traitée sans immobiliser l’étage.' },
        { t: 'Magasins et ateliers textiles', x: 'Rouleaux, coupons, vêtements de laine. Une réserve se vide par section, le lot douteux attend sous film.' },
        { t: 'Logistique et grossistes', x: 'Denrées sèches, tapis, literie : la réception est le bon endroit pour refuser ou isoler une palette. Inspection et suivi sur devis.' },
      ],
    },
    prevention: {
      titre: 'Prévention des mites à Gonesse : cinq règles de métier',
      items: [
        { t: 'Un sac fini avant un sac neuf', x: 'Le plus vieux principe du fournil. Il empêche les fonds de sac de vieillir dans l’ombre.' },
        { t: 'Une boîte par farine', x: 'Étanche, étiquetée, posée loin du four. Si l’une est atteinte, les autres sont sauves.' },
        { t: 'Un drap propre avant l’armoire', x: 'Lavé ou nettoyé, sec, dans une housse close. La transpiration ne doit pas passer l’été avec lui.' },
        { t: 'Une lisière aspirée', x: 'Le bord et l’envers du tapis, pas seulement le milieu. C’est là que les larves mangent en paix.' },
        { t: 'Un nid retiré à temps', x: 'Une fois les oiseaux partis, les plumes s’enlèvent. L’armoire située dessous s’en portera mieux.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Gonesse (95500) : fournée du matin ou manteau de cérémonie',
      paras: [
        'Un boulanger qui découvre de la soie dans sa réserve à la veille d’un contrôle, une famille qui retrouve percé le costume prévu pour samedi : voilà deux **urgences**, et elles méritent une vraie réponse au téléphone. Nous décrochons tous les jours, au tarif ordinaire.',
        'Faites le **07 68 07 72 19** ou envoyez une photo sur WhatsApp. L’**exterminateur de mites** vous donne la première consigne, chiffre le traitement et vous propose l’horaire qui perturbe le moins votre maison ou votre commerce.',
      ],
    },
    mairieNote: 'Des mites dans une cuisine ou une armoire ne concernent pas la **mairie** de Gonesse. Le **bailleur**, le **syndic** ou un professionnel sont vos interlocuteurs. Le service d’hygiène peut intervenir auprès d’un propriétaire quand un logement insalubre ou un local abandonné infeste ses voisins.',
  },
}

export default fiche
