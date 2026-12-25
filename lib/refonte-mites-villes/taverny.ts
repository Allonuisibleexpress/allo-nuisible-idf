// Mites à Taverny (25/12/2026). Angle : la taverne. Le nom de la ville viendrait du latin tabernae (tavernes, échoppes, cabanes) : un logement infesté est une auberge ouverte malgré soi. Qui sert, quel plat, à quelle heure, et comment on ferme la maison.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/taverny.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95607', 'Taverny')
const INSEE = { label: 'Insee, comparateur de territoires, Taverny (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95607' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Taverny tirerait son nom des tabernae, les tavernes et les échoppes des Romains. Deux insectes prennent encore l’enseigne au mot : l’un s’attable dans la farine, l’autre dans la laine, et aucun ne demande l’addition. Nous cherchons quel placard leur sert à manger, nous fermons le service, puis nous traitons la salle.',
  societe: {
    titre: 'Société de désinsectisation à Taverny (95150) : fermer la table des mites',
    paras: [
      'Une auberge ne reste ouverte que si l’on y mange. Une infestation de **mites** obéit à la même règle : retirez le plat et les clients n’ont plus de raison de rester. La difficulté est de trouver la bonne table avant tout traitement. La **mite alimentaire** dîne dans la semoule, le chocolat ou les croquettes. La **mite des vêtements** préfère un col de manteau, une couverture de laine, un coussin de plumes. Le premier travail de notre **société de désinsectisation** à Taverny consiste à savoir laquelle des deux vous avez à demeure.',
      'Le papillon, lui, n’est pas le convive. Celui des penderies ne mange rien du tout à l’âge adulte ; celui de la cuisine cherche surtout où déposer ses œufs. Les **larves** font tout le repas. Dans une commune de **27 593 habitants** sur **10,42 km²** (Insee), à moitié vallée habitée, à moitié forêt de Montmorency, la table peut être dressée dans un appartement de Vaucelles comme dans la remise d’une maison en lisière.',
      'Nos techniciens **Certibiocide** arrivent de **Saint-Maurice** par l’A86 et l’A115, tous les jours de la semaine, dimanche compris. S’ils découvrent des crottes de rongeur au lieu de fils de soie, la réponse se trouve sur notre page [dératisation à Taverny](/deratisation/taverny). Et si le client indésirable loge dans le matelas et pique, voyez les [punaises de lit à Taverny](/punaises-de-lit/taverny).',
    ],
  },
  chiffres: [
    { valeur: '31,5 %', texte: 'des résidences principales de Taverny comptent cinq pièces ou plus (Insee, 2023). Placards, lingeries, chambres : il y a de la place où une réserve peut se faire oublier, elle aussi.', source: INSEE },
    { valeur: '53,2 %', texte: 'des ménages habitent leur logement depuis dix ans ou plus. Des étagères ont pu accumuler des fonds de paquets, et des armoires des lainages que l’on ne met plus.', source: INSEE },
    { valeur: '12 à 14 mm', texte: 'c’est la taille d’une larve de mite alimentaire bien nourrie, juste avant qu’elle ne quitte la table pour grimper vers le plafond.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'sont déposés par une femelle de mite des vêtements, là où les jeunes larves trouveront de quoi manger dès l’éclosion.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Taverny : cinq adresses où elles trouvent le couvert',
    intro: 'Une table de mites ne porte pas d’enseigne. Selon le quartier, elle se cache dans un cellier, au fond d’un dressing ou sous une charpente. Voici où nos recherches commencent.',
    zones: [
      {
        nom: 'Le centre ancien, l’office et l’armoire de famille',
        texte: 'Meulière, persiennes, grilles : les rues du centre gardent des maisons d’un autre âge. Certaines possèdent un office ou un placard creusé dans l’épaisseur du mur, sans lumière et sans joint. Une réserve de farine y profite aux **mites alimentaires**, et l’armoire de l’étage peut nourrir les mites des vêtements si le linge de laine y dort d’une année sur l’autre. Nous traitons ces deux lieux séparément, car vider l’office ne change rien au sort des manteaux.',
        photo: photoVille('taverny', 'meuliere-foch.jpg', 'Maison en meulière à persiennes blanches derrière une grille à pointes, à Taverny', 'Une **maison en meulière** de Taverny : l’armoire de famille et l’ancien office y sont les deux premières tables à inspecter.', 'elisabeth', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Taverny_-_Rue_du_Mar%C3%A9chal_Foch_-_bo%C3%AEte_%C3%A0_livres.jpg'),
      },
      {
        nom: 'Autour de la gare, le repas pris en vitesse',
        texte: 'Le clocheton de la **gare**, bâtie en 1923, donne l’heure aux voyageurs de la ligne H. Si vos journées se règlent sur les trains, le placard de la cuisine s’ouvre à peine : un café, un biscuit, la porte se referme. Le sachet de noix du fond, lui, reste. Une cuisine à **20 °C** suffit à la mite alimentaire pour donner des papillons, été comme hiver. Demandez-nous un rendez-vous en soirée ou le samedi : le prix ne change pas.',
        photo: photoVille('taverny', 'gare-clocheton.jpg', 'Clocheton à horloge et pans de bois rouges sur le toit de la gare de Taverny', 'La **gare de Taverny** et son clocheton : quand on part tôt et rentre tard, un paquet entamé peut nourrir des mites sans témoin.', 'Clicsouris', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Taverny_02.jpg'),
      },
      {
        nom: 'Vaucelles et la vallée, des cuisines empilées',
        texte: 'La moitié sud de la commune, dans la vallée, concentre les résidences et les pavillons. Un peu plus de la moitié des logements de la ville sont des **appartements**. Là, une cuisine se trouve au-dessus d’une autre, et la mite alimentaire vole d’une fenêtre à la voisine. Avant de soupçonner un étage, nous regardons vos propres réserves, paquet après paquet. Si elles sont saines, l’enquête s’étend au palier, avec l’accord du gestionnaire.',
        photo: photoVille('taverny', 'vue-aerienne.jpg', 'Vue du ciel des quartiers de Taverny au pied de la forêt de Montmorency', '**Taverny vue du ciel**, la vallée bâtie au pied de la forêt : maisons et immeubles n’offrent pas les mêmes cachettes aux mites.', 'Pymouss', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Taverny_-_vue_a%C3%A9rienne_20190824.jpg'),
      },
      {
        nom: 'La lisière, la remise et le nid',
        texte: 'Au nord, le massif de **Montmorency** monte jusqu’à 188 mètres. Une maison bâtie contre les arbres peut recevoir des nids sous la tuile et des mangeoires au jardin. Les plumes d’un nid abandonné font partie des repas de la **mite des vêtements**, et les graines pour oiseaux attirent la mite alimentaire. Deux tables sous le même toit, donc : notre technicien visite les combles et la remise avant de conclure quoi que ce soit dans la cuisine.',
        photo: photoVille('taverny', 'maison-foret.jpg', 'Maison à toit de tuiles au milieu des arbres, forêt de Montmorency à Taverny', 'Une **maison sous les arbres**, en forêt de Montmorency : nid vide, graines et croquettes y forment un buffet pour les deux mites.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Maison_%C3%A0_Taverny_dans_la_for%C3%AAt_de_Montmorency.jpg'),
      },
      {
        nom: 'Les grandes demeures du coteau',
        texte: 'Le **château de la Tuyolle** rappelle le temps où l’on s’installait au bord des bois. Une vaste maison pose un problème simple : il y a plus de textiles que de personnes pour les porter. Rideaux de laine, tapis sous un lit d’appoint, couvertures d’une chambre d’amis, tout cela reste servi sans que personne ne débarrasse. Nous établissons la liste des pièces avec vous, puis nous donnons un ordre de passage, de la plus suspecte à la plus vivante.',
        photo: photoVille('taverny', 'tuyolle.jpg', 'Façade claire du château de la Tuyolle à Taverny', 'Le **château de la Tuyolle**, bâti vers 1860 : dans une grande maison, les mites choisissent la pièce que l’on ne traverse plus.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Taverny_(95),_ch%C3%A2teau_de_la_Tuyolle.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre portraits pour reconnaître vos mites à Taverny',
    intro: 'Un aubergiste identifie un habitué à sa tenue et à sa commande. Faites pareil : regardez les ailes, puis ce qui a été mangé. Si le doute persiste, votre photo sur WhatsApp nous suffit, et l’avis ne coûte rien.',
    items: [
      {
        nom: 'L’habituée de la cuisine, en manteau bicolore',
        texte: 'Elle porte deux teintes : gris clair près de la tête, **cuivre** sur l’autre moitié des ailes. Les scientifiques la nomment **pyrale des fruits secs**. Quand elle se pose près de la hotte, elle a peut-être déjà pondu : **100 à 300 œufs** par femelle, dont l’éclosion demande entre 2 et 14 jours. Son menu est long : farine, noix, thé, épices, pâtes, légumes secs, cacao, lait en poudre.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : un manteau clair en haut, cuivré en bas, que l’on reconnaît à l’œil nu.' },
      },
      {
        nom: 'La même, retrouvée sans vie',
        texte: 'Au fond d’un tiroir ou dans le globe d’un plafonnier, l’insecte a perdu son éclat, pas sa **ligne de partage** entre le clair et le sombre. Ne le jetez pas avant de l’avoir photographié. Puis ouvrez le meuble où il se trouvait. Une farine qui s’accroche au couvercle par des **fils de soie**, une chenille blanchâtre un peu rose : la table est servie juste à côté.',
        photo: { ...PH_PLODIA, legende: '**Mite alimentaire morte**, vue de près : la frontière entre les deux couleurs de l’aile reste lisible.' },
      },
      {
        nom: 'L’habituée de la penderie, toute d’or pâle',
        texte: 'Un seul ton, blond doré, pour un corps de **7 à 10 mm**. Ce papillon déteste la lumière et file dans un pli dès que l’on écarte les cintres. Il ne se nourrit pas ; il pond. Ses larves, d’un blanc crème, grandissent jusqu’à environ **1,3 cm** en consommant laine, soie, fourrure, plumes, feutre ou cuir. L’apercevoir une fois justifie d’inspecter toute l’armoire.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et discrète : elle s’éloigne de la lampe au lieu d’en approcher.' },
      },
      {
        nom: 'Les miettes laissées sur l’étoffe',
        texte: 'Après un repas, il reste des miettes. Celles des larves ont la **couleur du tissu** qu’elles ont avalé : bleues sous un pull bleu, grises sous un manteau gris. Autour, des trous sans forme, des plaques ou des tubes de soie, surtout au col, aux revers et le long des coutures. Des peaux velues, mais aucune soie ? L’auteur est alors l’anthrène, un coléoptère au régime voisin.',
        photo: { ...PH_DEGATS, legende: '**Laine attaquée par des larves de mites** : trous et grains sombres sont les restes du repas.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites gardent leur couvert dans un logement tabernacien',
    paras: [
      'D’abord parce que le **ravitaillement** ne s’arrête jamais. Un paquet peut être touché avant l’achat, au grand centre commercial proche de l’A115 comme dans l’épicerie du coin, sans qu’aucun signe ne le trahisse. Rangé en l’état, il ouvre une cantine. Versé dans un bocal à joint, il reste une affaire close : les larves, s’il y en a, ne gagnent pas le paquet voisin et vous les voyez à travers le verre.',
      'Ensuite parce que la maison tabernacienne a de la **place**. Avec 44,7 % de maisons parmi ses logements et près d’un tiers de résidences principales de cinq pièces ou plus, la ville laisse de quoi stocker. Un second réfrigérateur au garage, des croquettes en grand sac, un carton de lainages sous la pente du toit : si vous vous reconnaissez, dites-le-nous au téléphone. Cela oriente la recherche mieux que le nombre de papillons comptés dans la cuisine.',
      'Puis à cause de l’**ancienneté**. Plus de quatre résidences principales sur dix datent de la période 1971 à 1990. Dans une cuisine d’origine, les fonds de meubles se décollent, les tablettes se fendent, les trous de fixation s’élargissent. La larve qui a fini de manger n’en demande pas davantage pour tisser son cocon. Un placard propre à l’œil peut donc rester habité, et relâcher des papillons des semaines après le grand tri.',
      'Enfin parce que l’on confond la **salle et la cuisine**. On chasse les papillons dans le séjour, là où ils se montrent, alors que le service se fait ailleurs. L’université du Kentucky le rappelle : tuer les adultes ne règle rien si l’aliment infesté demeure. Notre conseil pour Taverny tient en une question à poser devant chaque placard : qu’y a-t-il ici que personne n’a touché depuis le printemps ?',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Taverny (95150) : du signalement à la fermeture',
    etapes: [
      { t: 'On prend la commande', x: 'Vous décrivez ce que vous voyez, photo à l’appui : papillon, chenille, col percé, fils dans un sachet. Nous nommons l’insecte et vous donnons un prix : **dès 120 € TTC** pour une pièce, sur devis au-delà ou pour un professionnel. Le barème figure sur la page [prix d’un traitement contre les mites](/tarifs/mites).' },
      { t: 'On trouve la bonne table', x: 'Le technicien ouvre, déplace, éclaire. Dans la cuisine : sachets, dos des tiroirs, dessus des meubles, angle du plafond. Côté textiles : penderie, bords et dessous des tapis, fauteuils, cartons. À Taverny, il demande aussi à voir le garage, les combles et tout ce qui touche au jardin.' },
      { t: 'On ferme le service', x: 'Les denrées touchées sortent du logement. L’**aspirateur** retire œufs, larves et cocons ; la **vapeur sèche** passe sur les tablettes et les tapis qui la supportent ; le **froid** prend en charge les étoffes fragiles. L’**insecticide**, si la situation l’exige, reste dans les fentes et sous les plinthes. Il n’approche ni l’assiette, ni la chemise, ni l’oreiller.' },
      { t: 'On surveille la porte', x: 'Un **piège à phéromones** posé en fin de visite dira si des mâles circulent encore. Vous gardez les consignes de rangement et, sur demande, une attestation destinée au bailleur ou au syndic. La **garantie 1 an** permet de nous rappeler ; un nouveau passage est organisé si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Taverny (95150) : cinq tables que l’on nous demande de fermer',
    cas: [
      { t: 'Le sac de croquettes de la remise', x: 'Situation type : la cuisine est impeccable, les bocaux sont neufs, et des papillons arrivent le soir par la porte du garage. Le sac du chien, ouvert et roulé, est la première chose à regarder. Il part s’il est infesté, un bidon étanche prend sa place, puis nous traitons les murs et les angles de la remise avant ceux de la cuisine.' },
      { t: 'La chambre d’amis que l’on n’ouvre plus', x: 'Imaginons un lit fait depuis l’été, une couverture de laine pliée au pied, un petit papillon doré qui file quand on la soulève. Toute la chambre est à revoir : dessous du sommier, tapis, rideaux, armoire. La couverture se lave ou passe au froid selon son étiquette, et les plinthes reçoivent le traitement.' },
      { t: 'Le buffet hérité, encore garni', x: 'Autre situation type : un meuble ancien arrive avec ses tiroirs, un reste de tapioca et trois napperons de laine. Il peut apporter les deux mites d’un seul coup. Avant de l’installer, videz-le dehors et photographiez l’intérieur. Notre traitement passe par les assemblages, à l’aspirateur puis à la vapeur là où le bois l’accepte, et nous vous disons s’il peut entrer.' },
      { t: 'Un appartement de la vallée, des papillons par la fenêtre', x: 'Aucune larve, aucun fil, mais deux ou trois visiteurs chaque semaine. Dans ce cas de figure, votre logement n’est peut-être que la terrasse d’une table voisine. Nous vérifions d’abord chez vous, puis nous rédigeons un constat que vous pouvez transmettre au syndic pour que le palier soit contrôlé à son tour.' },
      { t: 'Le vestiaire d’une association', x: 'Imaginons des tenues de laine, des chapeaux de feutre, une fourrure de scène, dans un placard ouvert deux fois par an : la table est réservée. L’idéal est d’étaler les pièces, d’isoler celles qui portent des tubes de soie, de laver ou congeler le reste. Notre **exterminateur** s’occupe du local pendant que les textiles attendent dans leurs sacs.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Taverny : à qui présenter l’addition ?',
    paras: [
      'La question se règle par l’**origine**. Des mites arrivées avec un paquet de riz ou nées dans vos pulls relèvent en principe de l’occupant, qu’il soit locataire ou propriétaire. À Taverny, où **63,1 %** des ménages possèdent leur logement (Insee), la réponse est donc rapide dans bien des foyers : on décide, on appelle, on traite.',
      'Pour un locataire qui découvre l’infestation **en entrant**, c’est différent. Le bailleur doit remettre un logement libre de toute infestation de nuisibles et de parasites : c’est écrit dans la loi du 6 juillet 1989, article 6. Sur service-public.fr, un logement décent est aussi un logement sans animaux nuisibles. Photographiez les cocons avant de ranger vos provisions, puis écrivez au propriétaire en joignant les images.',
      'Reste l’immeuble. Une mite née dans un local commun, un vide-ordures ou sous une toiture partagée concerne le **syndic**. Pour les parties communes, la désinsectisation peut être récupérée par le bailleur dans les charges. Notre article [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) passe en revue les cas moins évidents, et notre attestation indique où se trouvait le foyer.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement anti-mites à Taverny ?', a: 'Comptez **à partir de 120 € TTC** pour une cuisine ou une penderie. Une maison entière, un garage et des combles à traiter ensemble, ou un commerce, font l’objet d’un devis gratuit établi sur photos. Tout est expliqué sur notre page [tarifs mites](/tarifs/mites).' },
    { q: 'Le nom de Taverny a-t-il vraiment un rapport avec les tavernes ?', a: 'C’est l’origine avancée : le latin **tabernae**, qui désignait des tavernes, des échoppes ou des cabanes. Nous en faisons un aide-mémoire. Un insecte ne s’installe que là où on lui sert à manger : cherchez la table avant de chasser les clients.' },
    { q: 'Ma maison touche la forêt de Montmorency : les mites viennent-elles des bois ?', a: 'Rien ne permet de l’affirmer d’emblée. Ce que la proximité des arbres peut apporter, ce sont des **nids** sous la toiture, dont les plumes abandonnées nourrissent la mite des vêtements. Regardez aussi les graines destinées aux oiseaux et le sac de croquettes : le traitement commence par ces réserves, pas par la futaie.' },
    { q: 'J’habite une résidence de Vaucelles : dois-je prévenir mes voisins ?', a: 'Commencez par ouvrir vos propres paquets. Si vous trouvez le foyer, inutile d’alerter l’étage. S’il n’y a ni larve ni soie chez vous et que des papillons entrent encore, un mot sur le palier fait gagner du temps à tout le monde, et le gestionnaire peut organiser une visite commune.' },
    { q: 'Que faire d’un lot de vieux tapis dans une grande maison du coteau ?', a: 'Déroulez-les un par un, à la lumière, en regardant l’**envers et les bords** : les larves y travaillent, pas au centre où l’on marche. Photographiez ceux qui portent des fils ou des zones rasées. Un tapis sain se nettoie puis se range en housse fermée ; un tapis touché attend notre avis, isolé.' },
    { q: 'Je rentre tard par la ligne H : pouvez-vous passer en soirée ?', a: 'Oui. Nous intervenons sept jours sur sept, soirées et week-ends compris, **sans majoration**. Précisez l’heure de votre train et l’accès à l’immeuble quand vous appelez, l’horaire se fixe avec vous.' },
    { q: 'Des lainages entreposés sous le toit, à Taverny, sont-ils en sécurité ?', a: 'Seulement s’ils sont propres et enfermés dans des housses vraiment étanches. Sous un toit, l’obscurité et le calme plaisent à la mite des vêtements, et un nid proche peut fournir la première génération. Un carton entrouvert ne protège de rien.' },
    { q: 'Traitez-vous les locaux des parcs d’activités de Taverny ?', a: 'Oui, sur devis : salle de pause, réserve, atelier où l’on garde du feutre, du cuir ou des denrées. Nous convenons d’un créneau hors présence du personnel, puis nous remettons un compte rendu daté des zones vues et traitées.' },
    { q: 'Ma fille a mangé une barre de céréales avec une petite larve : faut-il s’inquiéter ?', a: 'La mite alimentaire n’est pas connue pour transmettre de maladie, et elle ne pique pas. Jetez le reste du paquet. Si votre enfant présente un symptôme ou une allergie, appelez un médecin ou un pharmacien, seuls compétents pour vous répondre.' },
    { q: 'Comment distinguer une mite d’un simple papillon de nuit ?', a: 'Par sa constance. Un papillon égaré entre un soir et disparaît. Une mite revient, dans la même pièce, plusieurs jours de suite. Observez les ailes : deux couleurs pour celle de la cuisine, un blond uni pour celle des vêtements. Notre article sur [leurs sept différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aidera.' },
    { q: 'Pourquoi voit-on des chenilles se promener sous les meubles hauts ?', a: 'Leur repas est terminé. La larve de mite alimentaire quitte alors la nourriture et cherche un **angle de mur ou de plafond** pour y filer son cocon. En la suivant à rebours, vers le bas, on arrive au paquet d’où elle est sortie.' },
    { q: 'Une décoration d’épis de blé peut-elle entretenir des mites ?', a: 'Oui, et l’on y pense rarement. Les bouquets d’épis et de fleurs séchées figurent parmi les sources citées par l’université du Kentucky. Secouez le vôtre au-dessus d’une feuille blanche : si des débris ou des fils tombent, le bouquet sort de la maison.' },
    { q: 'Le café, le thé et les épices sont-ils concernés ?', a: 'Ils le sont. La liste des denrées attaquées par la pyrale des fruits secs comprend le thé, le café, le cacao et les épices, à côté des farines et des noix. Le petit pot de curry acheté pour une seule recette mérite d’être ouvert, lui aussi.' },
    { q: 'Peut-on garder une farine en la passant au congélateur ?', a: 'Pour un petit volume encore sain d’aspect, **quatre jours à −18 °C** sont la durée indiquée pour un sachet de graines par l’université du Kentucky. Un paquet où l’on voit déjà des larves ou de la soie se jette : le froid les tue, mais ne les retire pas.' },
    { q: 'Faut-il traiter toute la maison si une seule penderie est touchée ?', a: 'Non. Nous délimitons d’abord le foyer. Pour un placard isolé, le traitement se limite au meuble, au tapis voisin et aux plinthes. L’intervention ne s’étend que si l’on trouve des larves ou des tubes de soie dans une autre pièce.' },
    { q: 'Mon manteau porté tout l’hiver peut-il être mangé ?', a: 'C’est peu probable tant qu’il sort. Les vêtements mis régulièrement sont rarement atteints, d’après l’université du Kentucky. Le danger commence au printemps, quand on le range avec des traces de transpiration au col : un nettoyage avant la housse change tout.' },
    { q: 'J’ai hérité d’une boîte de boules contre les mites : puis-je m’en servir ?', a: 'Regardez l’étiquette. Le **paradichlorobenzène** a perdu en 2008 le droit d’être vendu comme biocide en Europe : dans le doute, gardez la boîte close et n’en mettez nulle part. Elle ne remplacerait de toute façon ni la recherche du foyer ni un traitement.' },
    { q: 'Combien de temps une infestation de mites des vêtements peut-elle durer ?', a: 'Longtemps, et sans bruit. Le cycle va d’**un mois à deux ans** suivant la chaleur et la nourriture disponible. Une larve lente peut traverser deux hivers dans le même châle, ce qui explique des trous neufs alors que l’on n’a plus vu de papillon depuis des mois.' },
    { q: 'Allez-vous aussi dans les communes voisines de Taverny ?', a: 'Oui, à commencer par nos pages [mites à Franconville](/mites/franconville) et [mites à Saint-Leu-la-Forêt](/mites/saint-leu-la-foret). Pour le reste de l’Île-de-France, la méthode et les villes desservies sont réunies sur la page [traitement contre les mites](/services/mites).' },
    { q: 'Comment joindre un exterminateur de mites à Taverny, et que lui dire ?', a: 'Au **07 68 07 72 19**, ou par WhatsApp. Trois informations suffisent : la pièce, la photo de l’insecte ou du dégât, et ce que vous avez déjà jeté ou lavé. L’**exterminateur** vous rappelle ce qu’il faut isoler avant sa venue et vous donne un prix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Taverny', 'toponymie, forêt de Montmorency, gares, château de la Tuyolle, parcs d’activités'),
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
      titre: 'Se débarrasser des mites à Taverny (95150) : la maison ferme, en 7 points',
      points: [
        '**Une question d’abord** : qui mange quoi, la farine ou la laine ?',
        '**La table avant les clients** : sans la source, chaque papillon tué est remplacé.',
        '**À visiter à Taverny** : cuisine, armoires, mais aussi remise, combles et chambre d’amis.',
        '**Le traitement** : aspiration, vapeur sèche, froid, insecticide dans les seules fentes, pièges de contrôle.',
        '**Le prix** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([voir les tarifs](/tarifs/mites)).',
        '**La suite** : garantie 1 an et attestation sur demande.',
        '**Une urgence ?** Nous répondons sept jours sur sept, au même prix le soir et le week-end.',
      ],
    },
    barometre: 'Chaque chiffre de cette page renvoie à une source publique, listée tout en bas. Deux lectures pour prolonger : [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et [l’origine et la prévention des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Papillon, coléoptère ou autre convive ? L’outil [identifier un nuisible](/identifier-nuisible) vous montre les insectes de la maison côte à côte, en photos.',
    methodes: {
      titre: 'Élimination des mites à Taverny : cinq façons de vider la salle',
      intro: 'Un tapis, une tablette fendue et un étui de fourrure n’acceptent pas le même remède. Nous choisissons selon la matière, puis selon l’étendue du foyer, et nous vous expliquons pourquoi.',
      items: [
        { t: 'Débarrasser la table', x: 'Tout s’ouvre, tout se regarde. L’infesté part dans un sac noué, le sain passe en bocal. L’aspirateur à embout fin suit, dans les rainures, les trous de tablette et le bord des moquettes. Sans cette étape, aucun traitement ne tient.' },
        { t: 'La vapeur sèche, au ras du bois', x: 'Une chaleur vive et peu d’eau, dirigée sur les joints, les plinthes, les tapis et l’assise des fauteuils qui la tolèrent. Elle agit sur le moment et ne laisse aucun produit. Elle ne protège donc pas l’avenir : il faut viser juste et ne rien oublier.' },
        { t: 'Le froid, pour ce qui craint la chaleur', x: 'Soie, fourrure, laine fine : ces pièces vont en **sac étanche**, entre **−18 et −20 °C**, pendant **deux semaines au moins**, durée recommandée par English Heritage pour ses collections. Un aller-retour d’une nuit au congélateur ne donne pas ce résultat.' },
        { t: 'L’insecticide, derrière le décor', x: 'Notre technicien Certibiocide l’applique dans les fissures, derrière les caissons et au pied des murs, jamais à la volée. Les étagères sont vides au moment du traitement et vous connaissez le délai avant de ranger de nouveau.' },
        { t: 'Le piège, comme un livre d’or', x: 'Il attire les **mâles** d’une seule espèce et garde la trace de leur passage. Peu de captures, puis plus aucune : la salle se vide. Il ne remplace aucun traitement : les femelles, elles, ne signent jamais.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation pour des mites à Taverny',
      items: [
        { t: 'Nous cherchons avant de traiter', x: 'Un traitement appliqué au hasard laisse la table servie. Le diagnostic occupe la première partie de la visite, et c’est lui qui décide du reste.' },
        { t: 'Nous connaissons les deux insectes', x: 'La même équipe s’occupe de la cuisine et de la penderie. Si la maison abrite les deux mites, un seul rendez-vous permet de tout regarder, puis de régler chaque traitement sur sa cible.' },
        { t: 'Le tarif est annoncé', x: 'Vous savez ce que vous paierez avant que nous prenions l’A115. Une visite un dimanche coûte la même chose qu’un mardi.' },
        { t: 'Vos affaires restent des affaires', x: 'Un manteau, un tapis de famille, un plaid : nous disons ce qui se sauve et ce qui ne se sauve plus, sans vous pousser à tout jeter.' },
        { t: 'Une présence sobre', x: 'Si vous le demandez, le véhicule est banalisé. Dans une rue calme de Taverny, vos voisins n’ont pas à connaître le menu de vos mites.' },
        { t: 'Un écrit à la clé', x: 'Pièces inspectées, insecte reconnu, travail effectué : l’attestation sert au bailleur, au syndic ou lors d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Taverny : ce que vous pouvez faire, ce qu’il vaut mieux laisser',
      faire: [
        'Garder un **papillon** ou une larve dans un petit bocal, ou en photo nette.',
        'Mettre les paquets douteux dans un **sac bien noué**, hors de la cuisine.',
        'Regarder derrière les **bocaux du fond** et sous le papier des étagères.',
        'Séparer les **lainages troués** des autres, chaque groupe dans son sac fermé.',
        'Dresser la liste des **pièces peu ouvertes** : remise, combles, chambre d’amis.',
      ],
      eviter: [
        'Vider un **aérosol** sur les tablettes où vous rangez la nourriture.',
        'Monter les vêtements suspects au **grenier** pour ne plus les voir.',
        'Racheter de la farine **avant** que le placard soit traité.',
        'Battre un tapis infesté dans l’**entrée** ou dans la cage d’escalier.',
        'Compter sur du bois de **cèdre** : il se montre rarement efficace.',
      ],
      note: 'Vos lainages sont percés, sans papillon ni fil de soie ? Lisez d’abord [d’où viennent les anthrènes](/blog/anthrenes-origine-traitement) : cette larve velue partage le menu de la mite des vêtements.',
    },
    tarifsIntro: 'Une cuisine de trois pièces dans la vallée et une grande maison de lisière avec remise ne demandent pas le même temps. À Taverny, le prix du traitement suit l’espèce, le nombre de pièces et les textiles à sauver ; vous l’obtenez sur photos ou par téléphone, sans engagement.',
    garantie: {
      titre: 'La table se remplit de nouveau à Taverny ? Ce que prévoit la garantie',
      paras: [
        'Dans les semaines qui suivent, un ou deux papillons peuvent encore paraître : ils étaient déjà dans leur cocon le jour de la visite. Regardez la tendance plutôt que l’individu. Moins de sorties, aucun ver frais, un piège qui reste vide, et la maison est bien fermée.',
        'Si au contraire des larves réapparaissent, si un lainage propre se troue, prévenez-nous. La garantie court pendant **un an**. Nous reprenons l’inspection là où elle s’était arrêtée, nous cherchons la table qui avait échappé au premier passage, et nous traitons à nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels de Taverny : quand les mites s’invitent au travail',
      intro: 'Commerces du centre, restaurants proches de l’autoroute, parcs d’activités qui réunissent quelque 170 sociétés d’après Wikipédia : chaque métier a sa réserve, donc sa table possible. Nos conditions sont détaillées sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Le règlement (CE) n° 852/2004 demande de maîtriser les organismes nuisibles partout où l’on manipule des denrées. Nous contrôlons la réserve sèche, isolons les lots avec votre équipe et traitons les fentes, cuisine à l’arrêt.' },
        { t: 'Boulangeries et épiceries', x: 'Farines, noix, chocolat, vrac : ce sont les denrées que la mite alimentaire recherche. Nous examinons les étagères du bas, l’arrière des bacs et les sacs ouverts, puis nous posons des pièges de suivi.' },
        { t: 'Entrepôts et conditionnement', x: 'Un carton stocké six mois peut héberger des cocons sans contenir un gramme de nourriture. L’inspection porte sur les palettes anciennes, les racks bas et la salle de pause.' },
        { t: 'Vestiaires, costumes et sellerie', x: 'Laine, feutre, plumes et cuir se conservent ensemble et se dégradent ensemble. Nous traitons le local vide, pendant que les pièces suivent un nettoyage ou un passage au froid.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement anti-mites : cinq règles de la maison à Taverny',
      items: [
        { t: 'Rien ne reste sur la table', x: 'Un paquet entamé se vide dans un récipient à joint le soir même. Le pincer ou le rouler ne ferme rien pour une larve.' },
        { t: 'On finit avant d’ouvrir', x: 'Le nouveau sachet attend derrière l’ancien. Une réserve qui tourne ne laisse pas le temps à un œuf de devenir papillon.' },
        { t: 'Le linge de laine passe à l’eau, puis au placard', x: 'Lavage selon l’étiquette, séchage complet, housse close. La transpiration est ce qui attire les larves vers un col.' },
        { t: 'Les pièces calmes sont visitées', x: 'Un passage d’aspirateur sous le lit d’amis et sur l’envers des tapis, à chaque changement de saison, dérange ce qui voudrait s’installer.' },
        { t: 'Dehors aussi, on range', x: 'Graines en bidon fermé, croquettes de même, nid vide retiré quand les oiseaux sont partis : la remise cesse d’être une cantine.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Taverny (95150) : quand le service doit s’arrêter tout de suite',
      paras: [
        'Un réveillon à préparer et des vers dans la farine, une réserve de restaurant touchée, un tapis de valeur qui s’éclaircit de jour en jour : ce sont de vraies **urgences**. Nous les prenons sept jours sur sept, soirs et jours fériés compris, sans supplément.',
        'Composez le **07 68 07 72 19** ou envoyez vos photos par WhatsApp. En une conversation, vous savez quel insecte vous avez, quoi enfermer dans un sac et combien coûtera le traitement. Il ne reste qu’à convenir du passage de notre équipe à Taverny.',
      ],
    },
    mairieNote: 'La **mairie** de Taverny n’intervient pas pour des mites dans un appartement ou une maison privée : c’est l’affaire de l’occupant, du **propriétaire** ou du **syndic**. Un signalement au service d’hygiène garde son sens si un logement insalubre voisin nourrit des insectes dans tout le bâtiment.',
  },
}

export default fiche
