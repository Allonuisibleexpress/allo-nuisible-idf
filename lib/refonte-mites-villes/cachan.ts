// Mites à Cachan (94230). Angle : laver, chauffer, ranger, dans une ancienne ville de blanchisseries en partie chauffée par la géothermie.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/cachan.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94016', 'Cachan')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un pull se sauve par un lavage, un paquet de farine par un bon bocal, une penderie infestée par un traitement complet. À Cachan, cité de blanchisseurs au siècle dernier, nous vous aidons à faire la différence entre ce que vous pouvez laver et ce qu’il faut nous confier.',
  societe: {
    titre: 'Cachan (94230) et les mites : ce que le lavage règle, ce que notre société de désinsectisation prend en main',
    paras: [
      'En 1900, **130 blanchisseries** travaillaient à Cachan au bord de la Bièvre ; il en restait 75 en 1937 (Wikipédia). Le rappel n’est pas qu’une anecdote : le **linge propre** est la première défense contre la **mite des vêtements**, dont les larves recherchent la laine marquée par la transpiration. Mais une machine ne lave ni le fond d’une armoire, ni une plinthe, ni l’envers d’un tapis cloué. C’est là que commence le travail d’une **société de désinsectisation**.',
      'Dans la cuisine, le raisonnement est voisin. L’éponge enlève la farine renversée, elle n’atteint pas la larve de **mite alimentaire** installée dans un sachet ou dans un trou d’étagère. Les deux insectes portent le même nom courant et n’ont ni le même menu, ni le même traitement. Nous commençons donc par une photo, puis par une recherche dans la bonne pièce.',
      'La commune compte **31 103 habitants** pour **2,79 km²** (Insee), entre immeubles de la vallée et pavillons des coteaux. Nos techniciens **Certibiocide** y viennent depuis **Saint-Maurice**, tous les jours de la semaine. Des trous sans fil de soie ? Consultez la page [anthrènes à Cachan](/anthrenes/cachan). Des démangeaisons dans la chambre ? Les mites n’y sont pour rien, regardez du côté des [puces à Cachan](/puces/cachan).',
    ],
  },
  chiffres: [
    { valeur: '31 103', texte: 'habitants à Cachan, soit 11 159 au km² : des immeubles et des pavillons, dont les rangements ne s’inspectent pas de la même façon.', source: GEO },
    { valeur: '130', texte: 'blanchisseries en activité dans la commune en 1900 : contre les mites textiles, le lavage à chaud reste un geste de base.', source: wiki('Cachan', 'Bièvre et blanchisseries') },
    { valeur: '28 °C', texte: 'environ, la chaleur qui convient le mieux aux larves de la mite des vêtements. Une armoire près d’une source chaude mérite un contrôle.', source: WIKI_TINEOLA },
    { valeur: '2 à 14 jours', texte: 'pour que les œufs de la mite alimentaire éclosent : un placard trié à moitié peut se repeupler très vite.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Entre Bièvre et coteaux : la carte des mites, quartier par quartier, à Cachan',
    intro: 'Sept quartiers se partagent la vallée. Plutôt que d’appliquer partout la même visite, nous regardons ce que chaque type de logement permet de **laver, d’aérer ou de stocker**.',
    zones: [
      {
        nom: 'Le Centre-ville et le sentier des Blanchisseries',
        texte: 'Les anciens lavoirs ont laissé leur nom à un sentier ; les immeubles, eux, ont des placards d’aujourd’hui. Dans un appartement sans buanderie, un gros plaid ou un manteau peut attendre longtemps son nettoyage. Si c’est le cas chez vous, enfermez-le dès maintenant dans un sac étanche au lieu de le suspendre parmi les autres. Nous vérifions ensuite la **tringle, l’étagère haute et la plinthe**, trois endroits que la lessive ne touche jamais.',
        photo: photoVille('cachan', 'sentier-blanchisseries.jpg', 'Venelle pavée entre un vieux mur coiffé de tuiles et une clôture verte au sentier des Blanchisseries à Cachan', 'Le **sentier des Blanchisseries** : le lavage protège la laine des mites, à condition de traiter aussi le placard où elle retourne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Blanchisseries_-_Cachan_(FR94)_-_2022-05-20_-_1.jpg'),
      },
      {
        nom: 'La Cité-Jardins',
        texte: 'Née au début des années 1920 du côté de Bourg-la-Reine, elle mêle verdure et habitat ancien. Dans ce type de bâti, nous inspectons les **placards d’origine**, les parquets et les bouches qui donnent sur l’extérieur. Un nid d’oiseau abandonné contre une façade ou sous un toit contient des plumes, et les larves de la mite des vêtements s’en nourrissent. Si les trous se concentrent dans une pièce sous toiture, c’est une piste que nous suivons avant de déplacer les armoires.',
        photo: photoVille('cachan', 'cite-jardins.jpg', 'Pelouses et immeubles de la Cité-Jardins à Cachan', 'La **Cité-Jardins** : placards anciens et nids abandonnés font partie des points contrôlés contre les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Jardins_Quartier_Gros_-_Cachan_(FR94)_-_2026-10-24_-_1.jpg'),
      },
      {
        nom: 'Les logements étudiants, près des grandes écoles',
        texte: 'Cachan accueille des établissements d’enseignement supérieur, donc des chambres et des studios qui passent de main en main. Une **cuisine partagée** pose une difficulté simple : il arrive que personne ne sache à qui appartient le sachet du fond. Nous demandons alors que chacun étiquette ses denrées, puis nous examinons ce qui reste sans propriétaire. Pour la mite alimentaire, un seul paquet orphelin de semoule ou de fruits secs peut alimenter tout un étage.',
        photo: photoVille('cachan', 'estp.jpg', 'Le bâtiment historique de l’École spéciale des travaux publics à Cachan', 'Un **bâtiment d’enseignement à Cachan** : dans les logements étudiants, le paquet sans propriétaire est le premier suspect.', 'rsddrs', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:ESTP_Cachan.jpg'),
      },
      {
        nom: 'La Grange Ory et ses maisons',
        texte: 'Une maison offre de la place pour laver et sécher, mais aussi pour **oublier**. Garage, sous-sol, armoire du palier : si l’un de ces rangements contient des couvertures de laine ou un sac de croquettes, il entre dans notre parcours. Nous cherchons les deux espèces au cours de la même visite, car des papillons gris dans le garage et des trous dans une chambre peuvent très bien coexister sans avoir la même origine.',
        photo: photoVille('cachan', 'rue-grange-ory.jpg', 'Maisons à pignon et toits de tuiles rue de la Grange-Ory à Cachan', 'La **rue de la Grange-Ory** : un garage et un palier de maison peuvent abriter deux problèmes de mites distincts.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Sud_Rue_Grange_Ory_-_Cachan_(FR94)_-_2026-10-18_-_3.jpg'),
      },
      {
        nom: 'Le Coteau, au-dessus de la vallée',
        texte: 'Sur les pentes, là où la commune garde des **rangs de vigne**, les pavillons ont vue sur les aqueducs et parfois un abri au jardin. Graines pour les oiseaux, vieux plaid de laine : si cet abri reste clos tout l’hiver, ouvrez-le avant d’accuser la cuisine. La mite alimentaire aime les **graines pour oiseaux**, la mite des vêtements la laine laissée en paix. Nous ajoutons donc le jardin au contrôle de la maison.',
        photo: photoVille('cachan', 'vignes-coteau.jpg', 'Les rangs de vigne du coteau de Cachan au-dessus des toits', 'Les **vignes du coteau** : dans une maison avec abri, un sac de graines peut nourrir les mites que l’on voit en cuisine.', 'franek2', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vignes_du_coteau_de_Cachan_-_panoramio.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cuisine ou lingerie : à Cachan, identifiez vos mites avant de lancer une machine',
    intro: 'Laver toute la garde-robe pour une mite de cuisine serait du temps perdu, vider la farine pour une mite textile aussi. Prenez le temps de comparer votre insecte à ces photos.',
    items: [
      {
        nom: 'La mite du garde-manger',
        texte: 'Reconnaissable à son **aile coupée en deux couleurs**, claire près de la tête et cuivrée ensuite, elle s’appelle pyrale des fruits secs. Elle vise la semoule, le chocolat, le lait en poudre, le thé ou les noix. Aucun lavage de linge ne la concerne. C’est dans un emballage sec que se cache la génération suivante, issue d’une ponte de **100 à 300 œufs**.',
        photo: { ...PH_PYRALE, legende: 'La **mite du garde-manger** : si vous la reconnaissez, laissez la lessive et ouvrez les paquets secs.' },
      },
      {
        nom: 'Le même insecte, retrouvé en nettoyant',
        texte: 'En passant le chiffon, on peut tomber sur un papillon sec, une peau de larve ou un **petit étui blanchâtre** collé dans un coin. Ne rincez pas tout de suite. Ces restes prouvent que le cycle s’est déroulé ici, et leur emplacement guide la recherche. Une photo, puis l’aspirateur : l’eau viendra après.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** trouvée au ménage : photographiez-la avant de passer l’éponge.' },
      },
      {
        nom: 'La mite de la lingerie',
        texte: 'Un papillon minuscule, **jaune doré**, sans dessin, qui se faufile sous une pile de lainages dès que la lumière s’allume. Il ne mange rien ; il pond. Les larves naissent sur la matière qu’elles vont consommer, et leur croissance peut demander **un mois comme deux ans**. Une lessive isolée ne vaut donc pas un traitement.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : on la voit peu, elle profite des piles de linge que personne ne déplace.' },
      },
      {
        nom: 'Le linge abîmé, avant et après lavage',
        texte: 'Avant de laver, observez : des **fils soyeux** en tube ou en plaque et de petits grains colorés comme le tissu accusent la mite. Après lavage, ces preuves ont disparu et il ne reste que les trous. Les cols, les coutures et les revers sont les plus parlants. Des poils et des mues, sans soie, évoquent plutôt l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage atteint** : ces grains sombres partent au lavage, prenez la photo d’abord.' },
      },
    ],
  },
  local: {
    titre: 'Chaleur, linge, partage : trois raisons qui entretiennent les mites à Cachan',
    paras: [
      'La **chaleur**, pour commencer. Une part importante des bâtiments de la ville est chauffée par une centrale géothermique (Wikipédia). La mite ne sait rien de l’origine de l’énergie ; ce qui l’intéresse, c’est une pièce régulière autour de **20 °C**, seuil à partir duquel apparaît le papillon de la mite alimentaire. Dans un logement ainsi tempéré, l’hiver n’interrompt pas les générations. Il ne faut donc pas compter sur le froid du dehors pour faire le travail.',
      'Le **linge**, ensuite. Un vêtement qui semble propre peut garder un peu de sueur au col, et c’est assez pour attirer une larve. L’ordre des opérations compte : on lave, on sèche complètement, on range en housse fermée. Faire l’inverse, c’est-à-dire protéger un pull déjà habité, revient à offrir un abri aux larves. Pour ce qui ne va pas en machine, le nettoyage à sec ou le froid prennent le relais.',
      'Le **partage**, enfin. Résidences, colocations, immeubles gérés par des bailleurs différents : une infestation peut concerner des gens qui ne se connaissent pas. Le papillon de cuisine vole ; s’il trouve une porte, il change de logement. Nous conseillons de prévenir ses voisins sans gêne. Des mites n’indiquent pas un manque d’hygiène, puisqu’un paquet peut être contaminé avant même son achat.',
      'Reste un point que l’on néglige : ce que l’on **récupère**. Fauteuil en tissu, tapis d’occasion, malle de famille, livraison d’un parent qui vide sa maison. Quand un objet de laine ou de feutre arrive chez vous, l’inspecter près d’une fenêtre avant de l’installer évite de transférer un foyer d’une adresse à l’autre. En cas de doute, gardez-le emballé et envoyez-nous une photo des coutures.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Cachan (94230) : du premier message au placard remis en ordre',
    etapes: [
      { t: 'Un diagnostic avant la lessive', x: 'Vous envoyez l’image de l’insecte ou du dégât, sans avoir rien lavé. Nous confirmons l’espèce, puis le tarif : **120 € TTC au départ** pour une cuisine ou une penderie, un devis gratuit pour une maison ou un local. Les repères sont sur la page [prix des traitements anti-mites](/tarifs/mites).' },
      { t: 'Une inspection avec vous', x: 'Nous ouvrons les paquets, soulevons les tapis, examinons étagères et coutures. Vous nous signalez les rangements annexes : cave, garage, abri, armoire du palier. Le technicien délimite la zone atteinte avant de sortir le moindre appareil.' },
      { t: 'Un traitement réparti entre textile et bâti', x: 'Le **textile** part au lavage à chaud, au nettoyage à sec ou au **froid**. Le **bâti** est aspiré, puis traité à la **vapeur sèche** quand le support le permet. Un **insecticide professionnel** peut compléter dans une fissure. Il ne touche ni vos habits, ni votre literie, ni vos aliments.' },
      { t: 'Une remise en rangement', x: 'Nous vous disons quand remettre les bocaux et les vêtements. Un **piège à phéromones** suit la présence des mâles, et la **garantie d’un an** prévoit un nouveau passage si besoin. L’attestation est établie à votre nom, pour le bailleur ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Cinq situations types à Cachan, et la réponse de votre exterminateur de mites (94230)',
    cas: [
      { t: 'Toute la laine est lavée, les trous continuent', x: 'Prenons une famille qui a fait tourner la machine tout un week-end. Les pulls sont sains, l’armoire ne l’est pas : des larves sont restées dans une rainure et sous le tapis. Nous traitons le meuble et le sol avant que le linge propre n’y revienne.' },
      { t: 'La cuisine commune où nul ne reconnaît le paquet', x: 'Situation type d’une résidence : cinq personnes, deux placards, des toiles dans un sachet de pois chiches. Le tri se fait ensemble, sac fermé à l’appui. Le technicien aspire les charnières, traite les fentes et laisse une consigne affichable, courte et identique pour tous.' },
      { t: 'La couette en plumes ressortie du palier', x: 'Imaginons-la rangée dans une housse percée. Les plumes nourrissent les larves de la mite des vêtements aussi bien que la laine. Nous examinons la couette, puis les textiles qui la touchaient. Selon l’étiquette, elle part au nettoyage ou au froid ; l’armoire est traitée séparément.' },
      { t: 'L’abri du Coteau où dormait un sac de graines', x: 'Cas imaginé : des papillons entrent dans la cuisine chaque soir alors que tout y est en bocal. La réserve du jardin, elle, tient dans un sac entamé. On élimine le sac, on nettoie l’abri, puis on vérifie que des larves n’ont pas déjà gagné la maison.' },
      { t: 'Le tapis hérité, posé la semaine dernière', x: 'Il vient d’une maison restée fermée, et des fils apparaissent sur l’envers. Dans ce scénario type, l’urgence est de l’isoler avant qu’il ne contamine la pièce. Aspiration des deux côtés, choix entre vapeur et froid, contrôle du sol : le tapis ne revient qu’une fois sain.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location à Cachan : la note est-elle pour vous ou pour le bailleur ?',
    paras: [
      'La ville compte davantage de locataires que de propriétaires, **53 % contre 44 %** d’après Wikipédia. La règle pratique tient en une phrase : celui dont l’usage a créé le foyer paie. Provisions mal fermées, laine rangée sale, tapis rapporté : dans ces cas, le traitement revient normalement à **l’occupant**.',
      'Le bailleur retrouve sa part quand le logement était **déjà infesté** au moment de le louer. La loi du 6 juillet 1989 lui impose, à l’article 6, de délivrer un lieu exempt d’espèces nuisibles et parasites. Les critères du logement décent, présentés sur service-public.fr, visent aussi les animaux nuisibles. Conservez l’état des lieux, vos premières photos et la date de votre courrier.',
      'Dans une résidence, la frontière passe par la **porte du local commun**. Une laverie, une cave collective ou un local de rangement relèvent du gestionnaire. Leur désinsectisation peut entrer dans les charges récupérables, ce qui se vérifie sur le décompte annuel. Notre article [à qui de payer contre les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie) détaille les cas limites.',
    ],
  },
  faq: [
    { q: 'Un simple lavage suffit-il à se débarrasser des mites des vêtements ?', a: 'Il assainit le vêtement lavé, pas le placard. Les larves peuvent être dans une plinthe, un tapis ou une pile voisine. Le lavage à chaud est donc indispensable et incomplet à la fois : il faut traiter la pièce avant de remettre le linge en place.' },
    { q: 'Mon immeuble de Cachan est chauffé par la géothermie : cela favorise-t-il les mites ?', a: 'Pas en raison de l’énergie employée. Seule la température compte. Une cuisine maintenue vers 20 °C permet à la mite alimentaire de se reproduire toute l’année, quel que soit le mode de chauffage. Contrôlez surtout les placards proches d’un tuyau ou d’un radiateur.' },
    { q: 'Je loge dans une résidence étudiante de Cachan : qui dois-je prévenir ?', a: 'Le gestionnaire, par écrit, avec une photo. Avertissez aussi les personnes qui partagent la cuisine, sans chercher de responsable. Le contrôle doit porter sur tous les placards communs. Isolez vos propres denrées en attendant, dans des boîtes fermées à votre nom.' },
    { q: 'Les pavillons du Coteau sont-ils plus touchés que les immeubles de la vallée ?', a: 'Nous ne disposons d’aucun chiffre qui le dise. Le risque n’a pas la même forme : une maison ajoute un abri, un garage ou un grenier à inspecter ; un immeuble ajoute des voisins et une cave commune. La méthode suit le logement, pas l’altitude.' },
    { q: 'J’ai acheté des céréales au marché de la Plaine et je vois des fils dedans : que faire ?', a: 'Fermez le sachet dans un second sac et ne le versez pas dans un bocal. Signalez-le au vendeur si l’achat est récent. Rien ne permet de savoir où la contamination a eu lieu, elle peut dater d’avant l’achat comme d’après. Contrôlez ensuite les produits rangés à côté.' },
    { q: 'Ma maison de la Cité-Jardins a des placards d’origine : la vapeur risque-t-elle de les abîmer ?', a: 'Un bois verni, peint ou plaqué demande de la prudence. Le technicien fait un essai sur une partie cachée et peut préférer l’aspiration, complétée par un insecticide ciblé dans la fente. Dites-nous si une peinture s’écaille ou si un placage se décolle.' },
    { q: 'Combien paie-t-on à Cachan pour un traitement contre les mites ?', a: 'L’intervention sur **une pièce débute à 120 € TTC**. Un logement entier, une résidence ou un commerce reçoivent un devis, toujours gratuit. Le soir et le week-end ne changent rien au tarif. Consultez les [prix par situation](/tarifs/mites).' },
    { q: 'Quelle température de lavage choisir contre les larves ?', a: 'Celle que l’étiquette autorise, la plus chaude possible pour la fibre. L’université du Kentucky recommande le lavage à chaud, le nettoyage à sec ou le sèche-linge. Un lainage qui ne supporte rien de cela passera plutôt par le froid, en respectant la durée.' },
    { q: 'Peut-on traiter un tapis sans l’envoyer au nettoyage ?', a: 'Oui dans certains cas, avec une aspiration des deux faces et des bords, puis une vapeur sèche si la fibre et la teinture la supportent. Un tapis très épais ou déjà rongé jusqu’à la trame demande un autre avis. Montrez-nous l’envers en photo.' },
    { q: 'Comment reconnaître la soie des mites sur un vêtement ?', a: 'Elle forme un petit fourreau ou un voile plat, collé aux fibres, où se mêlent des grains de la couleur du tissu. Une simple peluche ne contient ni fourreau ni grains. Notre article sur [l’origine et le traitement des mites textiles](/blog/mites-vetements-origine-traitement-prevention) en montre des exemples.' },
    { q: 'Quels aliments trier en premier contre les mites alimentaires ?', a: 'Les farines grossières, la semoule, les fruits secs, le lait en poudre et le chocolat. Poursuivez avec les pâtes, les légumes secs, le café, le cacao, le thé et les épices. Terminez par ce qui n’est pas pour vous : croquettes et graines d’oiseaux.' },
    { q: 'Pourquoi des mites alors que ma cuisine est très propre ?', a: 'Parce que l’insecte arrive dans les produits, sans lien avec le ménage. Une cuisine impeccable peut contenir un paquet déjà contaminé. Notre page sur [les mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) explique ce parcours et le tri à faire.' },
    { q: 'Les mites des vêtements viennent-elles la nuit autour des lampes ?', a: 'Non, elles fuient la lumière. Le papillon qui tourne autour du lustre est plutôt une mite alimentaire ou un insecte entré par la fenêtre. Pour la mite textile, écartez les cintres et regardez dans les plis, dans le calme et avec une petite lampe.' },
    { q: 'Le froid de mon balcon en hiver peut-il assainir un manteau ?', a: 'Non, il est trop irrégulier. La méthode de conservation suivie pour les textiles exige **deux semaines au moins, de −18 à −20 °C**, sans interruption, dans un sac étanche. Un congélateur permet de tenir cette consigne, un balcon non.' },
    { q: 'Quel produit utilisez-vous contre les mites et où l’appliquez-vous ?', a: 'Un insecticide professionnel, si l’aspiration, la vapeur et le froid ne suffisent pas à atteindre les larves. Il est déposé par un technicien Certibiocide dans des fentes ou derrière un meuble. Vêtements, literie et aliments en sont exclus. La consigne d’aération est donnée sur place.' },
    { q: 'Les sachets de lavande remplacent-ils un traitement ?', a: 'Non. Un parfum agréable ne retire ni œufs, ni larves, ni cocons. Une penderie déjà attaquée doit être vidée, nettoyée et traitée. Gardez le sachet si vous en aimez l’odeur, mais ne lui confiez pas vos lainages.' },
    { q: 'Mon enfant a mangé un biscuit avec un ver : faut-il s’inquiéter ?', a: 'La mite alimentaire n’est pas connue pour transmettre de maladie. Jetez le paquet, gardez une photo de l’insecte et appelez votre médecin ou votre pharmacien en cas de symptôme ou d’allergie. Pour nous, c’est un motif d’intervention à placer en priorité.' },
    { q: 'Intervenez-vous en urgence à Cachan le dimanche ?', a: 'Nous répondons 7 jours sur 7, dimanche compris, sans majoration. Expliquez ce qui presse : un départ, un enfant en bas âge, un tapis en cours de destruction. Nous vous donnons les gestes d’isolement au téléphone, puis un créneau.' },
    { q: 'Vous occupez-vous aussi des mites à Arcueil, Villejuif ou Bagneux ?', a: 'Oui. Les communes qui touchent Cachan ont chacune leur page : [Arcueil](/mites/arcueil), [Villejuif](/mites/villejuif), [Bagneux](/mites/bagneux), [Bourg-la-Reine](/mites/bourg-la-reine) et [L’Haÿ-les-Roses](/mites/l-hay-les-roses). Pour une autre ville, partez du [service mites](/services/mites).' },
    { q: 'Que préparer avant la visite du technicien ?', a: 'Un accès aux plinthes et aux étagères, la liste de ce que vous avez déjà lavé, et les étiquettes d’entretien des pièces précieuses. Ne relancez pas de lessive la veille si vous n’avez pas photographié les traces. Une question ? Écrivez-nous sur WhatsApp ou appelez le **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Cachan', 'Bièvre, blanchisseries, quartiers, logement, géothermie'),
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
      titre: 'Mites à Cachan (94230) : la notice en 7 lignes',
      points: [
        '**Photographier d’abord**, laver ensuite : la lessive efface les preuves.',
        '**Papillon bicolore** : trier les denrées. **Papillon doré** : inspecter laine, plumes et tapis.',
        '**Laver le textile ne traite pas le meuble**, ni la plinthe, ni le sol.',
        '**Froid des textiles** : deux semaines minimum en congélateur, jamais sur un balcon.',
        '**Prix d’entrée : 120 € TTC** pour une pièce, [devis gratuit](/tarifs/mites) au-delà.',
        '**Techniciens Certibiocide**, garantie d’un an, attestation remise.',
        '**Élimination en urgence** possible 7j/7, sans surcoût le soir ni le week-end.',
      ],
    },
    barometre: 'Insee, universités, encyclopédies : l’origine de chaque nombre cité ici est indiquée avec les sources. Pour distinguer les deux insectes en détail, notre [comparatif des mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) complète cette page.',
    interventionNote: 'Trouvé en rangeant le linge, mais impossible à nommer ? Notre [guide d’identification illustré](/identifier-nuisible) réunit les insectes de la maison les plus confondus avec une mite.',
    methodes: {
      titre: 'Laver, aspirer, refroidir, traiter : qui fait quoi contre les mites ?',
      intro: 'Certaines étapes vous reviennent, d’autres demandent du matériel ou une certification. Voici comment nous partageons le travail dans un logement cachanais.',
      items: [
        { t: 'Le lavage et le nettoyage à sec : chez vous', x: 'Tout ce qui va en machine y passe, à la chaleur permise par l’étiquette. Les pièces structurées et les lainages fragiles sont confiés à un pressing, en signalant le problème. Gardez-les ensuite hors du placard jusqu’à la fin du traitement.' },
        { t: 'L’aspiration : par le technicien', x: 'Nous reprenons les endroits qu’un ménage courant laisse de côté : crémaillères, dos des tiroirs, bord de moquette, raccord du plafond. Les débris sont emportés dans un sac fermé, sans repasser par vos pièces de vie.' },
        { t: 'La vapeur sèche : sur ce qui la supporte', x: 'Elle traite un tapis, une assise ou une étagère sans laisser de résidu. Après un essai discret, nous procédons lentement, bande par bande. Une matière qui se déforme ou déteint sera traitée autrement.' },
        { t: 'Le froid : pour les pièces précieuses', x: 'Soie, fourrure, chapeau de feutre : un séjour en congélateur, sous emballage étanche, évite la chaleur et l’eau. L’organisation compte, puisque la durée se mesure en semaines. Nous vous donnons la marche à suivre.' },
        { t: 'L’insecticide et le piège : en fin de parcours', x: 'Le premier traite une fissure que rien d’autre n’atteint. Le second, à phéromones, compte les mâles après coup. Aucun des deux ne dispense de laver ni de trier.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous appeler quand la lessive n’a pas suffi à Cachan',
      items: [
        { t: 'Nous traitons le meuble, pas seulement le linge', x: 'Rainures, étagères et plinthes sont intégrées au devis, puisque c’est de là que repartent les larves.' },
        { t: 'Vos textiles sont examinés un par un', x: 'Lavable, à refroidir, à confier au pressing ou perdu : chaque pièce de valeur reçoit une réponse claire.' },
        { t: 'Le tarif ne dépend pas de l’heure', x: 'Dès 120 € TTC pour une pièce, y compris en soirée ou un dimanche.' },
        { t: 'Une compétence certifiée', x: 'Notre **société de désinsectisation** fait intervenir des techniciens titulaires du Certibiocide.' },
        { t: 'Des papiers en règle', x: 'Attestation pour un bailleur social, un syndic ou une résidence étudiante, avec les zones traitées.' },
        { t: 'Aucun jugement, aucune enseigne', x: 'Un véhicule banalisé est possible sur demande. L’insecte arrive dans un sachet, pas à cause de vous.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Cachan : le bon ordre des gestes contre les mites',
      faire: [
        '**Photographier** soie, larves et trous sur le tissu encore sale.',
        '**Emballer** chaque lainage suspect avant de le transporter vers la machine.',
        '**Trier** les denrées et sortir du logement ce qui contient des fils.',
        '**Étiqueter** les provisions dans une cuisine partagée.',
        '**Rassembler** les étiquettes d’entretien des pièces à sauver.',
      ],
      eviter: [
        '**Remettre** le linge propre dans une armoire non traitée.',
        '**Lessiver** les étagères avant d’avoir aspiré les fentes.',
        '**Suspendre** un tapis infesté au-dessus du linge qui sèche.',
        '**Vaporiser** un produit sur un vêtement ou un oreiller.',
        '**Transvaser** une farine douteuse dans un bocal sain.',
      ],
      note: 'Une larve brune et hérissée de poils n’est pas une chenille de mite. Voyez notre article [anthrènes : d’où viennent-ils ?](/blog/anthrenes-origine-traitement) avant de lancer un tri complet.',
    },
    tarifsIntro: 'À Cachan, le devis tient compte de la pièce touchée, du volume de textiles à trier et des annexes à contrôler. Vous le recevez après un échange en photos, et vous décidez ensuite, sans engagement.',
    garantie: {
      titre: 'Placard traité, linge rangé : ce que couvre notre garantie anti-mites à Cachan',
      paras: [
        'La garantie dure **un an** à compter du traitement. Elle porte sur les zones inspectées et suppose de respecter l’ordre donné : textiles nettoyés, meubles traités, denrées en contenants fermés. Un adulte isolé qui sort d’un ancien cocon n’a rien d’alarmant, sa présence doit simplement devenir plus rare.',
        'Des fils neufs sur un lainage, une chenille dans un bocal récent, un piège qui se charge : prenez une photo et contactez-nous. Nous étudions ce qui a changé, un tapis ajouté par exemple, et nous reprogrammons un passage si besoin.',
      ],
    },
    pros: {
      titre: 'Résidences, cuisines et ateliers de Cachan : les mites côté professionnels',
      intro: 'Là où plusieurs personnes se partagent un stock ou un vestiaire, il faut une consigne commune autant qu’un traitement. Notre page [professionnels](/professionnels) présente le suivi proposé.',
      items: [
        { t: 'Résidences étudiantes et foyers', x: 'Contrôle des cuisines partagées, étiquetage, traitement des meubles communs entre deux occupations. Le gestionnaire reçoit un compte rendu par zone.' },
        { t: 'Pressings, retouches et costumes', x: 'Un vêtement infesté déposé au milieu des autres peut transmettre des larves. Prévoyez un sac d’isolement à l’entrée ; nous traitons les portants, les plinthes et la réserve.' },
        { t: 'Restauration et métiers de bouche', x: 'Farine, cacao et fruits secs sont vérifiés lot par lot. Le règlement (CE) n° 852/2004 oblige les établissements à se protéger des nuisibles ; notre document complète votre plan d’hygiène.' },
        { t: 'Équipements culturels et associatifs', x: 'Rideaux, feutres, instruments ou décors en laine se gardent longtemps au même endroit. Une inspection planifiée évite de découvrir les dégâts le jour où l’on en a besoin.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des mites à Cachan : la routine du linge et du placard',
      items: [
        { t: 'Laver, puis seulement housser', x: 'Une housse protège un vêtement sain. Elle enferme le problème si une larve est déjà dans le col.' },
        { t: 'Aspirer le meuble à chaque rotation', x: 'Quand les affaires d’hiver laissent place à celles d’été, le placard est vide : profitez-en pour suivre les rainures.' },
        { t: 'Mettre la cuisine en verre', x: 'Bocaux et boîtes à joint pour les poudres, les graines, le thé et les fruits secs. Un contenant transparent montre tout de suite un fil suspect.' },
        { t: 'Contrôler les objets reçus', x: 'Tapis, fauteuil, manteau de seconde main : regardez les coutures et l’envers avant l’entrée dans la chambre.' },
        { t: 'Donner une date au contenu de la cave', x: 'Un carton daté se rouvre. Sans date, un vieux tapis ou une couverture peut y nourrir des larves sans que l’on s’en rende compte.' },
      ],
    },
    urgence: {
      titre: 'Mites à Cachan (94230) : quand la situation ne peut pas attendre la prochaine lessive',
      paras: [
        'Un trousseau de bébé, un costume de scène, une cuisine collective à rouvrir : certaines affaires demandent une réponse rapide. Nous traitons ces **urgences** tous les jours de la semaine, soirée comprise, en gardant le même tarif.',
        'Appelez le **07 68 07 72 19** ou postez vos photos sur WhatsApp. Votre **exterminateur de mites** à Cachan vous indique ce qu’il faut emballer, ce qu’il ne faut surtout pas laver tout de suite, et la date du traitement.',
      ],
    },
    mairieNote: 'La **mairie de Cachan** n’intervient pas dans la penderie ou la cuisine d’un particulier. Voyez avec votre **bailleur**, votre **syndic** ou le **gestionnaire** de la résidence. Un habitat insalubre à l’origine d’insectes dans plusieurs logements peut, lui, être signalé au service d’hygiène.',
  },
}

export default fiche
