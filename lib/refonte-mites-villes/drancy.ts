// Mites à Drancy (25/12/2026). Angle : les travaux et la maison que l’on refait. Cuisine à remplacer, parquet à poncer, combles à isoler : quand traiter, dans quel ordre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/drancy.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93029', 'Drancy')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Vous démontez la cuisine et des fils de soie pendent derrière le meuble. Vous tirez la vieille moquette et la laine s’effrite. À Drancy, ville de pavillons anciens et d’immeubles que l’on renouvelle, les mites se découvrent aussi à la faveur des travaux. Autant les traiter avant de repeindre : nous vous disons quand et comment.',
  societe: {
    titre: 'Société de désinsectisation à Drancy (93700) : les mites d’abord, la peinture ensuite',
    paras: [
      'Un chantier met au jour ce que la vie courante dissimule : l’arrière d’un caisson, le dessous d’un parquet flottant, le fond d’un placard condamné. Si des cocons y sont accrochés, vous avez eu, ou vous avez encore, des **mites alimentaires**. Si une bande de moquette en laine est rongée contre la plinthe, ce sont des **mites des vêtements**. Notre **société de désinsectisation** identifie l’insecte, dit s’il est toujours actif et traite tant que les fentes sont accessibles.',
      'La ville compte **72 390 habitants** sur **7,76 km²** (Insee). D’après Wikipédia, les maisons formaient **36,6 %** des logements en 2018, et le parc est très varié : meulières, pavillons Art déco, deux cités-jardins des années 1920, grands ensembles. Depuis les années 2000, une partie de ces immeubles et de ces pavillons laisse la place à des constructions plus petites. Rénover, agrandir, reprendre la maison d’un parent : chacune de ces étapes mérite un contrôle.',
      'Votre logement n’est pas en travaux ? La méthode reste la même, avec moins de poussière. Nos techniciens **Certibiocide** viennent de Saint-Maurice, sept jours sur sept, au même prix le soir et le week-end. Et si le chantier révèle autre chose, voyez [la dératisation à Drancy](/deratisation/drancy) pour des crottes de rongeur, ou [les punaises de lit à Drancy](/punaises-de-lit/drancy) pour des taches noires autour d’un sommier.',
    ],
  },
  chiffres: [
    { valeur: '72 390', texte: 'habitants à Drancy, soit 9 327 par km² : des maisons et des immeubles qui se touchent, où une rénovation réveille parfois de vieux locataires ailés.', source: GEO },
    { valeur: '36,6 %', texte: 'des logements drancéens étaient des maisons en 2018 : combles, garage et sous-sol s’ajoutent à la cuisine et à la penderie.', source: { label: 'Wikipédia, Drancy (habitat et logement)', url: 'https://fr.wikipedia.org/wiki/Drancy' } },
    { valeur: '30 à 300 jours', texte: 'pour un cycle complet de mite alimentaire : un cocon trouvé derrière un meuble peut être ancien, ou très récent.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'environ : la température qui convient le mieux aux larves de la mite des vêtements. Un placard adossé à un tuyau de chauffage leur plaît.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Meulière, cité-jardin, grand ensemble : ce que les travaux révèlent, quartier par quartier',
    intro: 'Drancy se divise en **neuf quartiers**, d’après Wikipédia. Le type de construction décide de ce que l’on ouvre, de ce que l’on arrache et donc de ce que l’on trouve. En voici cinq exemples.',
    zones: [
      {
        nom: 'Les cités-jardins des années 1920',
        texte: 'Des maisons accolées, un étage, un jardin devant. Quand on y supprime une cloison pour ouvrir la cuisine, on libère d’un coup des **interstices restés clos pendant des années**. Aspirez-les avant de reboucher. Un tapis ou un feutre posé sous un ancien revêtement mérite aussi un regard : s’il est en laine, la mite des vêtements a pu s’en nourrir sans que personne ne le sache.',
        photo: photoVille('drancy', 'cite-jardin-maisons-2.jpg', 'Des maisons accolées à toits de tuiles autour d’un rond-point fleuri dans l’ancienne cité-jardin de Drancy', 'L’**ancienne cité-jardin** : ouvrir une cloison dans ces maisons peut mettre au jour des cocons de mites.', 'Ykmyks', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons_de_l%27ancienne_cit%C3%A9-jardin_2.jpg'),
      },
      {
        nom: 'Les maisons en meulière',
        texte: 'Avenue Marceau comme dans d’autres rues, la **meulière** habille des maisons qui peuvent avoir des combles et un sous-sol. Avant d’isoler sous le toit, faites vérifier qu’aucun **nid d’oiseau abandonné** n’y est resté : ses plumes nourrissent les larves de mites des vêtements. Une fois l’isolant posé par-dessus, l’accès devient difficile, et le foyer continue tranquillement à descendre vers les chambres.',
        photo: photoVille('drancy', 'meulieres-avenue-marceau.jpg', 'Deux maisons en pierre meulière aux toits de tuiles rouges, avenue Marceau à Drancy', 'L’**avenue Marceau** : avant d’isoler les combles d’une meulière, on cherche les vieux nids qui entretiennent les mites.', 'Ykmyks', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons_meuli%C3%A8re_avenue_marceau.jpg'),
      },
      {
        nom: 'Le Vieux Drancy et le parc de Ladoucette',
        texte: 'Autour de l’hôtel de ville et du **parc de Ladoucette**, le centre réunit tours, immeubles et maisons. Reprendre un logement ici, c’est hériter de ses placards. Une cuisine équipée gardée « pour l’instant » conserve ses trous de tablettes, ses charnières et son bandeau supérieur, trois cachettes pour une larve de **mite alimentaire** en quête d’un endroit où se transformer. Nous la traitons à vide, avant l’arrivée de vos provisions.',
        photo: photoVille('drancy', 'parc-ladoucette.jpg', 'Le bassin et le château du parc de Ladoucette, au centre de Drancy', 'Le **parc de Ladoucette** : dans un logement repris alentour, la cuisine conservée se contrôle avant d’être remplie.', 'Ykmyks', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Parc_de_ladoucette.jpg'),
      },
      {
        nom: 'L’Économie et la gare',
        texte: 'Le quartier de l’**Économie**, où s’arrête le **RER B**, doit son nom au faible prix de ses terrains autrefois marécageux. Pour une chambre refaite, une location remise en état ou un petit commerce repris, le temps manque toujours. Une inspection se glisse pourtant entre deux corps de métier : **après la dépose, avant l’enduit**. C’est le moment où les fentes sont visibles et où rien n’est à protéger.',
        photo: photoVille('drancy', 'gare.jpg', 'La façade arrondie de la gare de Drancy, dans le quartier de l’Économie', 'La **gare de Drancy** : entre deux locataires ou deux corps de métier, le bon moment pour traiter les mites est celui où tout est vide.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Drancy_02.jpg'),
      },
      {
        nom: 'Petit Drancy, Avenir Parisien et les grands ensembles',
        texte: 'Gaston-Roulaud, Paul-Éluard, Youri-Gagarine : au sud et à l’ouest, des résidences construites pour partie entre les années 1950 et 1970. Quand le bailleur remplace les cuisines ou rénove les colonnes, les meubles bougent et les papillons aussi. Signalez leur présence **avant** la visite des entreprises. Une cuisine neuve fixée sur un mur encore habité de cocons ne reste pas neuve longtemps.',
        photo: photoVille('drancy', 'square-loutski-3.jpg', 'La fontaine du square Mauricette-Loutski à Drancy, devant des immeubles de brique', 'Le **square Mauricette-Loutski** : dans une résidence rénovée, signaler les mites avant le changement des cuisines évite de les enfermer derrière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Mauricette_Loutski_-_Drancy_(FR93)_-_2026-05-02_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Derrière le meuble ou sous la moquette : quelles mites avez-vous trouvées à Drancy ?',
    intro: 'Sur un chantier, l’insecte est couvert de poussière et l’on doute de tout. Ces quatre photos servent de repère. Un cliché envoyé par WhatsApp permet de trancher, sans frais, et d’adapter la suite des travaux.',
    items: [
      {
        nom: 'Au-dessus des caissons : la mite alimentaire',
        texte: 'Le bandeau d’un meuble haut est l’un de ses reposoirs. L’aile montre **deux zones franches**, un gris clair puis un brun de cuivre. Si vous en dérangez plusieurs en décrochant le meuble, l’infestation est active : arrêtez-vous là, mettez les denrées à l’abri et cherchez le paquet d’origine. Farines grossières, noix, chocolat et croquettes sont les premiers à vérifier.',
        photo: { ...PH_PYRALE, legende: 'Une **pyrale des fruits secs** : si elle s’envole quand on décroche un meuble de cuisine, le foyer est tout proche.' },
      },
      {
        nom: 'Dans la poussière du placard : un spécimen mort',
        texte: 'Derrière une plinthe déposée, l’insecte peut être là depuis des lustres. Un cadavre seul ne prouve donc rien. En revanche, un **cocon fermé**, des fils encore souples ou une chenille **blanc sale à rosée** indiquent une présence actuelle. Ne passez pas l’aspirateur de chantier tout de suite : photographiez le mur, puis le détail, et montrez-nous l’ensemble.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** découverte derrière un meuble : elle peut être ancienne, les cocons voisins diront le reste.' },
      },
      {
        nom: 'Sous la moquette : la mite des vêtements',
        texte: 'Blonde, brillante, longue de moins d’un centimètre, elle se glisse vers l’ombre dès que vous éclairez. On la rencontre en soulevant un revêtement de laine, en vidant une armoire murale, en descendant un vieux fauteuil. Ses **larves** peuvent mettre d’**un mois à deux ans** à se développer : une chambre fermée depuis longtemps n’est pas forcément une chambre tranquille.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle fuit la lampe du chantier et se réfugie sous le revêtement voisin.' },
      },
      {
        nom: 'Sur les textiles stockés pendant le chantier',
        texte: 'Manteaux en sac-poubelle, couvertures empilées au garage : les travaux créent des réserves provisoires qui durent. Si la laine se troue, regardez les **cols et les coutures**, cherchez de petites plaques de soie et des grains couleur du tissu. Des peaux velues sans aucun fil orientent vers l’**anthrène**, dont la larve partage le même menu.',
        photo: { ...PH_DEGATS, legende: 'Des **trous de mites dans la laine** : les textiles emballés à la hâte pendant un chantier sont à contrôler en premier.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une rénovation ne chasse pas les mites, et parfois les disperse',
    paras: [
      'On croit qu’un coup de neuf règle la question. Or repeindre un mur ne touche pas le paquet de riz resté dans un carton, et changer les façades d’une cuisine laisse les caissons en place. La règle posée par l’université du Kentucky pour les insectes du garde-manger tient en une phrase : il faut **trouver et détruire l’aliment infesté**. Tant qu’il existe, la cuisine peut être refaite dix fois.',
      'Un chantier peut même aider l’insecte à voyager. On vide la pièce, on répartit les provisions dans le salon, les vêtements partent chez une sœur ou au sous-sol. Un paquet contaminé visite alors trois pièces au lieu d’une. Le bon réflexe est de **contrôler avant d’emballer** : ce qui est ouvert se regarde à la lumière, ce qui est en laine se lave ou se nettoie, et rien ne quitte la pièce sans avoir été vu.',
      'Drancy ajoute la question des **maisons reprises**. Imaginons un pavillon vidé après des années d’occupation : une armoire murale garnie de manteaux, un tapis roulé au sous-sol, un chapeau de feutre dans sa boîte. Les larves de la mite des vêtements n’ont eu besoin de rien d’autre. Avant de donner, de vendre ou d’emporter un lainage de cette maison, faites-le passer par le lavage, le nettoyage à sec ou le froid.',
      'Dernier point, le calendrier. Le chauffage remis en route avant les peintures réveille l’activité : à partir d’une **vingtaine de degrés**, la mite alimentaire donne des papillons en toute saison, selon Wikipédia. Ne prenez donc pas le calme d’une maison froide pour une victoire. Une inspection faite pièce chauffée, meubles déposés, apprend davantage que trois visites dans un logement encombré.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Drancy : où le placer dans votre planning de travaux',
    etapes: [
      { t: 'Avant la dépose : le diagnostic sur photo', x: 'Envoyez une vue de l’insecte, une vue de la pièce et la date prévue du chantier. Nous répondons par un nom d’espèce, un ordre de passage et un prix : **dès 120 € TTC pour une pièce**, devis gratuit pour une maison entière ([voir les tarifs](/tarifs/mites)).' },
      { t: 'Meubles sortis : l’inspection complète', x: 'C’est la situation idéale. Le technicien suit les plinthes, sonde les jours du plancher, regarde derrière les tuyaux et dans l’angle du plafond, où les larves de mites alimentaires vont se transformer. Combles, garage et sous-sol sont visités si vos affaires y dorment.' },
      { t: 'Fentes ouvertes : le traitement', x: 'Nous **aspirons** les gravats fins, les cocons et les débris de laine, puis nous passons la **vapeur sèche** là où le support l’admet. Si les larves sont dispersées, un **insecticide ciblé** est appliqué dans les fissures avant rebouchage. Les denrées, la literie et les vêtements restent en dehors du circuit ; le **froid** prend en charge les textiles fragiles.' },
      { t: 'Après l’enduit : la surveillance', x: 'Une pièce neuve se surveille aussi. Des **pièges à phéromones** nous disent si des mâles circulent encore pendant que vous réinstallez vos affaires. L’attestation est jointe à vos papiers de chantier, et la **garantie d’un an** court à partir du traitement.' },
    ],
  },
  cas: {
    titre: 'Technicien anti-mites à Drancy (93700) : cinq moments de chantier, cinq cas types',
    cas: [
      { t: 'La cuisine que l’on remplace samedi', x: 'Situation type : en vidant les meubles hauts, le propriétaire trouve des larves dans la chapelure. Il reste assez de temps pour jeter le paquet, trier le reste et traiter le mur nu. Le nouveau mobilier est posé sur un support propre, et les denrées reviennent en bocaux.' },
      { t: 'Le parquet à poncer, la moquette à arracher', x: 'Imaginons une chambre dont la moquette de laine est rongée tout autour. La rouler et la descendre à travers la maison sèmerait des larves sur chaque marche. On l’aspire en place, on la découpe, on l’emballe dans la pièce, puis on traite les jours du plancher avant la ponceuse.' },
      { t: 'Le grenier que l’on veut aménager', x: 'Cas type en meulière : un nid vide sous une tuile, des plumes partout, et de petits papillons dorés dans l’escalier. Le nid est retiré, le volume aspiré, les fentes de la charpente traitées. L’isolation peut commencer, avec une source d’infestation en moins.' },
      { t: 'La location à remettre en état', x: 'Entre deux occupants, un bailleur remarque des fourreaux de soie au plafond d’une cuisine vide. Dans ce scénario, il n’y a ni aliment à protéger ni meuble à pousser : le traitement est rapide à organiser et le nouvel arrivant reçoit un logement sain, attestation à l’appui.' },
      { t: 'Le petit commerce qui refait sa réserve', x: 'Un local alimentaire change ses rayonnages. Le moment est venu d’ouvrir les sacs du fond, d’écarter les lots suspects, d’aspirer derrière les montants. Le règlement (CE) n° 852/2004 demande de tenir les nuisibles à distance des denrées ; la rénovation offre l’occasion de repartir sur une base saine.' },
    ],
  },
  quiPaie: {
    titre: 'Travaux, location, succession : à qui revient la facture des mites à Drancy ?',
    paras: [
      'Vous êtes **propriétaire de votre logement**, comme 43,5 % des habitants en 2018 d’après Wikipédia : le traitement est pour vous, au même titre que la peinture. Demandez le devis avant de signer celui du cuisiniste ; l’ordre des opérations compte plus que la somme.',
      'Vous êtes **locataire** : tout dépend du moment où les mites sont apparues. Venues de vos provisions ou de vos lainages, elles sont à votre charge. Découvertes à l’entrée dans les lieux, elles renvoient au bailleur, qui doit remettre un logement exempt de parasites (article 6 de la loi du 6 juillet 1989). La fiche de service-public.fr sur le logement décent dit la même chose. Écrivez avant d’accrocher vos rideaux.',
      'En **copropriété**, la toiture, les gaines et les caves communes concernent le syndic. Si un ravalement ou une réfection de toit met au jour des nids, demandez qu’ils soient retirés pendant que l’échafaudage est là. La désinsectisation des parties communes fait partie des charges récupérables. Pour les situations plus délicates, lisez [qui paie contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’ai trouvé des fils de soie derrière ma cuisine à Drancy : faut-il tout arrêter ?', a: 'Faites une pause, le temps d’y voir clair. Photographiez les fils, mettez les denrées à part et envoyez-nous les images. Si l’infestation est ancienne et éteinte, une bonne aspiration permet de reprendre. Si elle est active, mieux vaut traiter le mur nu.' },
    { q: 'Vaut-il mieux traiter les mites avant ou après avoir repeint ?', a: 'Avant. Les fissures sont ouvertes, les meubles sont partis, et la peinture n’aura pas à être retouchée. Après les travaux, un traitement reste possible, mais il faut contourner des surfaces neuves.' },
    { q: 'Quel budget pour un traitement anti-mites à Drancy ?', a: 'Le premier prix est de **120 € TTC**, pour une cuisine ou pour une penderie. Une maison, plusieurs chambres ou une réserve professionnelle font l’objet d’un devis gratuit. Les cas sont expliqués dans nos [tarifs mites](/tarifs/mites).' },
    { q: 'Dois-je faire contrôler les combles de ma meulière avant de les isoler ?', a: 'C’est une bonne idée si vous avez déjà vu des oiseaux entrer sous les tuiles ou des lainages troués à l’étage. Un nid vide nourrit les larves. Une fois recouvert, il devient très difficile à atteindre.' },
    { q: 'Dans une cité-jardin, les mites passent-elles d’une maison mitoyenne à l’autre ?', a: 'Un papillon peut entrer par n’importe quelle fenêtre, celle du voisin comprise. Mais le foyer durable a besoin de nourriture sur place. Commencez donc par vos propres placards ; si rien n’y vit, parlez-en de l’autre côté du mur.' },
    { q: 'Mon bailleur du Petit Drancy va changer les cuisines : que dois-je lui dire ?', a: 'Signalez par écrit la présence de mites avant la date des travaux, photo jointe. Le bailleur peut alors prévoir un traitement du mur entre la dépose et la pose. Videz vos placards vous-même, en contrôlant chaque paquet.' },
    { q: 'Je vide la maison de mes parents près du parc de Ladoucette : que faire des lainages ?', a: 'Triez-les sur place. Ce qui est troué et sans valeur part en sac fermé. Ce que vous gardez passe au lavage à chaud, au nettoyage à sec ou au froid, selon l’étiquette, avant d’entrer chez vous. Vérifiez aussi les chapeaux de feutre et les coussins de plumes.' },
    { q: 'Je fais mes achats au marché des Quatre-Routes : les denrées en vrac sont-elles plus exposées ?', a: 'Un produit en vrac peut être contaminé, un produit emballé aussi. Ce n’est pas le lieu d’achat qui compte, mais ce que vous faites ensuite : contrôle à la lumière, puis transvasement dans une boîte à joint le soir de l’achat.' },
    { q: 'Où ranger mes provisions pendant les travaux de cuisine ?', a: 'Dans une pièce sèche, en boîtes fermées, après avoir ouvert chaque paquet. Évitez les cartons posés au sol du garage à côté des croquettes. Un transfert fait dans le désordre peut déplacer une petite infestation dans tout le logement.' },
    { q: 'Que mange exactement la larve de la mite alimentaire ?', a: 'Des produits secs : céréales, farine, semoule, pâtes, légumineuses, fruits secs, cacao, chocolat, café, thé, épices, lait en poudre. Les graines pour oiseaux et les croquettes en font partie. Notre article raconte [comment elle entre dans une cuisine](/blog/mites-alimentaires-cuisine).' },
    { q: 'Quelle différence avec la mite qui troue les pulls ?', a: 'Tout les sépare : l’aile à deux couleurs contre l’aile dorée, le garde-manger contre la penderie, le vol à découvert contre la fuite dans l’ombre. Un tableau complet figure dans [mites alimentaires ou mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Faut-il jeter un tapis de laine attaqué ?', a: 'Pas d’emblée. Regardez l’envers et les bords, là où les larves se tiennent. Si la trame est solide, une aspiration des deux faces, puis de la vapeur ou du froid selon la matière, peuvent le sauver. Le technicien vous donne un avis sincère avant toute dépense.' },
    { q: 'Le ménage de fin de chantier suffit-il à enlever les cocons ?', a: 'Il en retire une partie. Les cocons logés dans une rainure ou au ras du plafond lui échappent. Si des papillons apparaissent dans une cuisine neuve, cherchez d’abord un paquet rapporté d’ailleurs, puis faites contrôler les angles hauts.' },
    { q: 'Peut-on congeler un aliment pour tuer les œufs ?', a: 'Pour un petit sac de graines, l’université du Kentucky conseille **quatre jours à −18 °C**. Un aliment déjà rempli de soie ne se sauve pas : il se jette. Le grand paquet familial, trop épais, ne se prête pas à ce geste.' },
    { q: 'Et pour un vêtement, la durée est-elle la même ?', a: 'Non, elle est bien plus longue : **deux semaines au moins, entre −18 et −20 °C**, dans un emballage étanche, d’après English Heritage. C’est la solution des lainages qui ne supportent ni l’eau chaude ni le sèche-linge.' },
    { q: 'Traitez-vous une pièce où vivent des enfants ou un chat ?', a: 'Oui, en adaptant la méthode. Aspiration et vapeur sèche passent en premier. Si un insecticide est utile, il est limité aux fentes, la pièce est fermée pendant le délai indiqué, et vous savez à quelle heure y revenir. Dites-nous qui vit là avant le rendez-vous.' },
    { q: 'Peut-on être piqué par ces papillons ?', a: 'Non, ni par ceux de la cuisine ni par ceux de la penderie. Des démangeaisons au lever appellent une autre recherche, par exemple [celle des punaises de lit](/punaises-de-lit/drancy). La mite des vêtements peut toutefois déclencher des réactions allergiques.' },
    { q: 'Que valent le cèdre et les vieilles boules à mites ?', a: 'Le cèdre déçoit : selon l’université du Kentucky, il est rarement efficace. Les boules au paradichlorobenzène n’ont plus leur place dans une maison, l’Union européenne ayant écarté cette substance des biocides depuis 2008. Si vous en trouvez en vidant une armoire, ne les réutilisez pas.' },
    { q: 'Intervenez-vous contre les mites autour de Drancy ?', a: 'Oui, notamment à [Bobigny](/mites/bobigny), [Bondy](/mites/bondy), [La Courneuve](/mites/la-courneuve), [Le Blanc-Mesnil](/mites/le-blanc-mesnil) et [Le Bourget](/mites/le-bourget), ses cinq voisines. Notre page [traitement contre les mites](/services/mites) explique la démarche, commune à toutes ces villes.' },
    { q: 'Pouvez-vous passer un samedi, entre deux artisans ?', a: 'Oui, nous travaillons 7j/7 et le samedi n’est pas majoré. Donnez-nous au **07 68 07 72 19** la date de dépose et celle de la pose : nous cherchons avec vous le créneau qui ne bloque personne.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Drancy', 'quartiers, cités-jardins, pavillons en meulière, habitat, transports'),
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
      titre: 'Mites et travaux à Drancy (93700) : l’essentiel en 7 points',
      points: [
        '**Le bon ordre** : contrôler, vider, traiter, reboucher, puis peindre.',
        '**Cuisine déposée** : c’est l’accès rêvé aux cocons des mites alimentaires.',
        '**Laine arrachée** : un revêtement rongé s’emballe dans la pièce, pas sur le palier.',
        '**Combles** : retirer les nids vides avant de poser l’isolant.',
        '**Prix** : dès 120 € TTC pour une pièce, sur devis pour une maison ([tarifs](/tarifs/mites)).',
        '**Protection** : ni denrée, ni vêtement, ni literie ne reçoit d’insecticide.',
        '**Urgence** : chantier en cours ou non, nous répondons 7j/7, garantie 1 an.',
      ],
    },
    barometre: 'Les données citées ici se vérifient : chaque chiffre a sa source publique, listée au bas de la page. Sur le volet textile, notre dossier [mites des vêtements : origine, traitement, prévention](/blog/mites-vetements-origine-traitement-prevention) prolonge la lecture.',
    interventionNote: 'Un insecte inconnu sort d’une cloison ouverte ? Passez par [notre outil d’identification](/identifier-nuisible) : il compare les petites bêtes que l’on croise dans une maison.',
    methodes: {
      titre: 'Quelle élimination des mites selon l’avancement du chantier ?',
      intro: 'Une pièce vide accepte des gestes qu’une pièce meublée interdit. Nous choisissons donc la technique d’après l’état du logement autant que d’après l’insecte.',
      items: [
        { t: 'Mur nu, sol ouvert : l’aspiration en profondeur', x: 'Rien ne gêne l’embout. Rainures, saignées, jours de parquet : tout ce qui abrite soie, mues et débris est vidé avant que l’enduit ne referme le passage.' },
        { t: 'Support stable : la vapeur sèche', x: 'Elle passe sur les caissons conservés, les plinthes et les surfaces qui la tolèrent. Le technicien vérifie chaque matériau avant de commencer ; en cas de doute, il choisit une autre méthode.' },
        { t: 'Textiles mis de côté : le froid', x: 'Puisque la penderie est déjà vidée, autant en profiter : les pièces délicates séjournent au froid pendant que les murs sont traités. Tout revient ensemble, en housses closes.' },
        { t: 'Fissures à combler : l’insecticide ciblé', x: 'Quand l’infestation déborde, le technicien Certibiocide applique le produit dans les fentes, puis fixe le délai avant la reprise des travaux.' },
        { t: 'Pièce livrée : les pièges à phéromones', x: 'Ils ne débarrassent de rien à eux seuls. Posés dans une cuisine neuve, ils signalent si des mâles sont encore présents et rassurent, ou alertent, à temps.' },
      ],
    },
    pourquoi: {
      titre: 'Faire venir un spécialiste des mites sur un chantier drancéen : six raisons',
      items: [
        { t: 'Il distingue l’ancien du récent', x: 'Un cocon vide depuis longtemps ne justifie pas un traitement complet. Mieux vaut le savoir avant de payer.' },
        { t: 'Il s’adapte à votre planning', x: 'Tôt, tard, le week-end : l’intervention se place dans un trou du calendrier, sans surcoût d’horaire.' },
        { t: 'Il voit la maison entière', x: 'De la charpente au sous-sol, là où chaque artisan ne regarde que son lot.' },
        { t: 'Il annonce son prix', x: 'À partir de 120 € TTC, sur la foi de vos photos, avant tout déplacement.' },
        { t: 'Il laisse une trace', x: 'Une attestation utile au bailleur, au futur occupant ou au syndic.' },
        { t: 'Il reste joignable', x: 'La garantie d’un an survit à la fin des travaux : un appel, une photo, et le dossier est rouvert.' },
      ],
    },
    attente: {
      titre: 'Mites découvertes en plein chantier à Drancy : que faire en nous attendant ?',
      faire: [
        'Cadrer une **photo d’ensemble du mur**, puis une photo de l’indice.',
        'Fermer la **porte de la pièce** où les papillons volent.',
        'Regrouper les denrées dans des **boîtes rigides**, après contrôle.',
        'Emballer la laine rongée **là où elle se trouve**.',
        'Prévenir l’**artisan suivant** que l’ordre des travaux peut bouger.',
      ],
      eviter: [
        'Reboucher une fente **sans l’avoir aspirée**.',
        'Descendre un tapis infesté **par l’escalier commun**, non emballé.',
        'Stocker les manteaux **au sous-sol** jusqu’à la fin du chantier.',
        'Vider un aérosol **dans une pièce encombrée de provisions**.',
        'Fixer la nouvelle cuisine **par-dessus les cocons**.',
      ],
      note: 'De petites larves poilues dans les rainures du plancher ? Ce ne sont pas des mites : voyez [l’anthrène et son traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Drancy, dites-nous si la pièce est vide, meublée ou en chantier : cela change la préparation, pas la règle du jeu. Le prix du traitement suit la surface, l’espèce et le nombre de pièces ; il vous est communiqué avant que la date soit fixée.',
    garantie: {
      titre: 'Et si des mites réapparaissent dans la pièce refaite ?',
      paras: [
        'Pas de conclusion hâtive : un papillon solitaire peut avoir terminé sa transformation après le passage du technicien. Regardez plutôt ce que vous avez rapporté dans la pièce. Un carton gardé chez un proche, un paquet entamé avant les travaux et un plaid jamais lavé sont les trois premiers objets à examiner.',
        'Si des larves sont bien là, la garantie d’un an s’applique : nous revenons inspecter et, si besoin, traiter de nouveau les zones concernées. Gardez l’attestation avec les factures du chantier, elle précise les endroits déjà couverts et évite de repartir de zéro.',
      ],
    },
    pros: {
      titre: 'Artisans, bailleurs, commerçants de Drancy : anticiper les mites',
      intro: 'Un signalement fait à temps coûte moins qu’un mur rouvert. Notre page [professionnels](/professionnels) détaille la marche à suivre ; voici les situations les plus parlantes.',
      items: [
        { t: 'Bailleurs et gestionnaires', x: 'Contrôle d’un logement entre deux occupations ou avant un programme de réfection. Le compte rendu nomme les pièces concernées et le traitement réalisé.' },
        { t: 'Cuisinistes et entreprises de rénovation', x: 'Vous tombez sur des cocons à la dépose : nous passons avant la pose, et votre client sait que le mobilier neuf part sur un mur propre.' },
        { t: 'Restaurants et épiceries', x: 'Réserve à vider, rayonnages à changer : c’est l’heure d’inspecter. Les denrées sont écartées, le local traité, la surveillance mise en place.' },
        { t: 'Hôtels et résidences', x: 'Chambre refaite, moquette de laine, rideaux épais : nous vérifions les textiles que l’on garde avant qu’ils ne rejoignent la pièce neuve.' },
      ],
    },
    prevention: {
      titre: 'Le chantier terminé, cinq choix qui compliquent la vie des mites',
      items: [
        { t: 'Des étagères faciles à vider', x: 'Une tablette que l’on dégage en deux minutes est une tablette que l’on contrôle.' },
        { t: 'Des joints bien finis', x: 'Trous de fixation bouchés, plinthes ajustées : la larve trouve moins de refuges pour son cocon.' },
        { t: 'Des contenants à joint', x: 'Prévoyez leur place dès le plan de la cuisine, pour les farines comme pour les croquettes.' },
        { t: 'Un vestiaire qui respire et qui sert', x: 'Les vêtements portés régulièrement sont rarement atteints. Ceux qui dorment méritent un lavage, puis une housse close.' },
        { t: 'Des combles accessibles', x: 'Un œil sous les tuiles une fois par an : un nid vide se retire, et ses plumes ne nourrissent plus personne.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites sur un chantier à Drancy : un appel, une réponse',
      paras: [
        'Les poseurs arrivent, le mur grouille, et personne ne veut prendre la décision. Voilà une **urgence** très concrète. Appelez le **07 68 07 72 19**, tous les jours et sans surcoût en soirée, en précisant la date de la prochaine étape.',
        'Vous parlez à un **technicien** qui raisonne en étapes de travaux. Il vous dit si l’on peut continuer, ce qu’il faut sortir de la pièce et quel traitement prévoir. Une photo WhatsApp prise à la lumière du jour accélère tout.',
      ],
    },
    mairieNote: 'La **mairie de Drancy** ne prend pas en charge les mites d’un logement, rénové ou non : c’est au **propriétaire**, au **bailleur** ou au **locataire** d’agir. Le service communal d’hygiène peut être saisi lorsqu’un immeuble délaissé ou insalubre pose un problème qui dépasse un seul foyer.',
  },
}

export default fiche
