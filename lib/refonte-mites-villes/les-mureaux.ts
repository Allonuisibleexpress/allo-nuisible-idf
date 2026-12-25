// Mites aux Mureaux (25/12/2026). Angle : la fusée à étages. Dans la ville où l’on assemble Ariane, un traitement se conçoit comme un lancement : plusieurs étages allumés dans l’ordre, chacun avec une mission, et un suivi de trajectoire après le décollage.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/les-mureaux.txt et Insee (RP 2023) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78440', 'Les Mureaux')
const INSEE = { label: 'Insee, comparateur de territoires, Les Mureaux (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-78440' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Aux Mureaux, on assemble une fusée, et personne n’imagine la faire décoller avec un seul étage. Un traitement contre les mites obéit à la même logique : retirer la source, vider les fentes, traiter les supports, puis surveiller. Allumez le dernier étage sans les précédents et tout retombe. Voici comment nous préparons le vol, du placard de cuisine à la penderie.',
  societe: {
    titre: 'Société de désinsectisation aux Mureaux (78130) : un plan de vol pour chaque infestation de mites',
    paras: [
      'Un piège posé sur une étagère encore garnie de farine filée, c’est un étage qui s’allume trop tôt. Une armoire traitée alors que le tapis infesté reste dessous, c’est un étage oublié. Quand un traitement échoue, l’ordre des opérations est à vérifier avant les efforts fournis. Notre **société de désinsectisation** fixe donc cet ordre avec vous avant de commencer, et s’y tient.',
      'La mission dépend du passager. La **mite alimentaire** voyage dans la semoule, le riz, les noix, le thé ou les croquettes, et ses larves y tissent de la soie. La **mite des vêtements** s’attaque à la laine, au feutre, au cuir, à la plume. Aux Mureaux, **34 632 habitants** (Insee), une famille peut rencontrer l’une dans la cuisine et l’autre dans un placard d’entrée : ce sont alors deux missions, avec deux plans différents.',
      'Nos techniciens possèdent le **Certibiocide** et viennent de Saint-Maurice, y compris le samedi et le dimanche. Un doute sur le passager ? Des insectes minuscules qui sautent aux chevilles relèvent de la page [puces aux Mureaux](/puces/les-mureaux), une file régulière sur le plan de travail de la page [fourmis aux Mureaux](/fourmis/les-mureaux).',
    ],
  },
  chiffres: [
    { valeur: '34 632', texte: 'habitants aux Mureaux, sur 12,37 km² le long de la rive gauche de la Seine.', source: GEO },
    { valeur: '51,4 %', texte: 'des résidences principales comptent quatre pièces ou plus : plusieurs placards et plusieurs penderies à inclure dans le plan de traitement.', source: INSEE },
    { valeur: '12 à 14 mm', texte: 'la longueur d’une larve de mite alimentaire, du blanc sale au rosé, au moment où elle quitte sa nourriture.', source: WIKI_PLODIA },
    { valeur: '2 semaines', texte: 'la durée minimale de congélation d’un textile, entre −18 et −20 °C, pour venir à bout des larves.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites aux Mureaux : le pas de tir n’est pas le même au bord de Seine et à Bècheville',
    intro: 'Avant tout lancement, on étudie le terrain. Du halage aux grands ensembles, cinq configurations changent la façon d’aborder une cuisine ou une armoire.',
    zones: [
      {
        nom: 'La Vigne Blanche et les Musiciens',
        texte: 'Ces deux quartiers réunissent l’essentiel du logement collectif, bâti pour une bonne part dans les **années 1950 à 1970**. Les cuisines s’y empilent, reliées par des gaines. Un papillon qui apparaît chez vous peut avoir décollé d’un autre étage. Notre premier geste reste pourtant l’inventaire de vos propres denrées, car on ne demande pas à un voisin de vider ses placards avant d’avoir ouvert les siens. Si votre cuisine est saine, le gestionnaire entre dans le plan de vol.',
        photo: photoVille('les-mureaux', 'immeubles-gare.jpg', 'Immeubles blancs de huit à dix étages autour d’une place aux Mureaux', 'De **grands immeubles muriautins** : quand les cuisines se superposent, un traitement de mites se prépare aussi avec le palier.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_Place_de_la_gare01.jpg'),
      },
      {
        nom: 'L’écoquartier et le ru d’Orgeval',
        texte: 'Un ruisseau enterré pendant des décennies coule de nouveau au grand jour, et des immeubles ont été réhabilités autour de lui. Une rénovation change les fenêtres et l’isolation, elle ne vide pas les cartons. Si vous avez été relogé, ou si vous revenez après travaux, contrôlez ce qui a dormi dans l’intervalle : tapis roulé, couverture de laine, paquet de lentilles emballé avec les casseroles. L’installation est le moment idéal pour ce tri.',
        photo: photoVille('les-mureaux', 'parc-moliere.jpg', 'Le ru d’Orgeval à ciel ouvert, bordé de plantes, dans un parc des Mureaux', 'Le **ru d’Orgeval** revenu à l’air libre : dans les logements rénovés alentour, un carton de déménagement suffit à relancer des mites.', 'Mureaux', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_Parc_Moli%C3%A8re.jpg'),
      },
      {
        nom: 'Le centre et la gare',
        texte: 'Maisons de ville, petits immeubles et commerces voisinent près de la gare de la ligne J. On y trouve des caves partagées, des arrière-boutiques et des appartements au-dessus. Lorsqu’une denrée est stockée en quantité au rez-de-chaussée, l’étage peut recevoir des visiteurs sans avoir commis la moindre négligence. Le plan prévoit alors deux points d’inspection simultanés, le local et le logement, pour éviter de traiter une cuisine alimentée par la réserve d’en dessous.',
        photo: photoVille('les-mureaux', 'hotel-de-ville.jpg', 'L’hôtel de ville des Mureaux, bâtiment à lames grises accolé à une maison de pierre', 'Le **centre des Mureaux** mêle constructions récentes et maisons de pierre : un commerce, un cellier et un grenier y ont chacun leurs mites possibles.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Mureaux_-_Mairie01.jpg'),
      },
      {
        nom: 'Bècheville et les secteurs de maisons',
        texte: 'Autour du domaine de **Bècheville**, les maisons ont un toit, un garage, parfois un abri. Un tiers environ des logements de la ville sont des maisons (Insee, 2023). Pour la mite des vêtements, l’étage supérieur compte : un nid que les oiseaux ont quitté contient des plumes, donc un repas. Pour la mite alimentaire, on regarde au ras du sol, vers les croquettes et les graines. La penderie et la cuisine ne sont que des étapes intermédiaires.',
        photo: photoVille('les-mureaux', 'parc-becheville.jpg', 'La vaste pelouse du parc de Bècheville bordée de grands arbres, aux Mureaux', 'Le **parc de Bècheville** : dans les maisons voisines, un nid déserté sous le toit et un sac de graines au garage sont à vérifier.', 'PHILDIC', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Becheville_-_3_%28Les_Mureaux%29.JPG'),
      },
      {
        nom: 'Les berges et le chemin de halage',
        texte: 'Sur près de **cinq kilomètres**, la ville longe la Seine, et les quartiers riverains figurent dans les zones inondables du plan de prévention. Quand on met ses affaires à l’abri, on les entasse : la malle, le tapis et le duvet se retrouvent contre la penderie de l’étage. Une seule pièce infestée suffit alors à toucher les suivantes. Séparez, emballez, puis inspectez au calme ; ce qui est douteux reste dehors ou sous housse.',
        photo: photoVille('les-mureaux', 'platanes.jpg', 'Allée de grands platanes taillés le long du chemin de halage aux Mureaux, la Seine à droite', 'Le **chemin de halage** : près du fleuve, des textiles remontés d’un niveau bas doivent être contrôlés avant de rejoindre les autres.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_Robert_Arnaud_vers_l%27ancienne_%C3%A9cluse.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites aux Mureaux : quatre vues pour identifier le passager avant le compte à rebours',
    intro: 'Se tromper d’espèce, c’est viser la mauvaise orbite. Ces portraits se comparent à votre photo, et nous confirmons par message.',
    items: [
      {
        nom: 'Passager de la cuisine',
        texte: 'Attendez qu’elle se pose et approchez : l’avant est **gris clair**, l’arrière **cuivré**. Nommée pyrale des fruits secs, elle dépose ses œufs, **cent au minimum, trois cents au maximum**, sur la nourriture que mangeront ses larves. Elle-même n’y touche pas. Sa présence le soir, plusieurs jours de suite, ouvre la mission cuisine.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée : la limite entre la zone claire et la zone cuivrée de l’aile est franche.' },
      },
      {
        nom: 'Passager retrouvé au sol',
        texte: 'On la ramasse sur un rebord, dans un plafonnier, au fond d’un tiroir à couverts. Les ailes sont ternies mais la coupure entre clair et sombre demeure. Ne vous arrêtez pas au constat. Examinez un rayon après l’autre, à la recherche de **grumeaux soyeux** et de petites chenilles pâles : un seul paquet positif lance le premier étage.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire en fin de course** : le vol est terminé, la denrée qui l’a nourrie reste à trouver.' },
      },
      {
        nom: 'Passager clandestin de la penderie',
        texte: 'Clandestin, le mot convient. Long de **7 à 10 mm**, entièrement doré, ce papillon évite les zones éclairées et se laisse rarement surprendre. Il ne se nourrit pas. Son rôle se limite à pondre une quarantaine d’œufs, parfois cinquante, sur une fibre animale. Celui que vous voyez courir dans une manche n’est probablement pas seul.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : son doré uniforme et sa fuite vers le noir la trahissent quand on déplace un manteau.' },
      },
      {
        nom: 'Impact constaté sur la laine',
        texte: 'Une série de trous de tailles différentes, des plages où le poil a disparu, une **gaine de soie** au creux d’une couture : la larve travaille là où l’habit a touché la peau, cou, poignets, dessous de bras. Contrôlez ensuite le tapis le plus proche. Si vous ne trouvez que des mues hérissées de poils, sans soie, l’enquête s’oriente vers l’**anthrène**.',
        photo: { ...PH_DEGATS, legende: 'Des **impacts de larves** dans un lainage : bords rongés, fibres coupées, petits grains de la teinte du tissu.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un traitement contre les mites échoue quand il manque un étage : l’explication par la fusée',
    paras: [
      '**Premier étage, la source.** C’est le plus lourd et le plus puissant. Trouver le paquet, le tapis ou le nid qui nourrit les larves, puis le faire sortir du logement. L’université du Kentucky place ce geste avant tous les autres pour les insectes du garde-manger. Sans lui, les papillons abattus aujourd’hui seront remplacés, et le cycle peut se refermer en **25 jours** seulement quand il fait bon.',
      '**Deuxième étage, les fentes.** La larve de cuisine ne se transforme pas là où elle a mangé. Elle marche, grimpe, tisse son cocon dans l’angle du plafond, sous une tablette, derrière une charnière. Un placard vidé reste donc habité. Aspirer ces points un par un demande de la patience et un bon éclairage ; c’est l’étape que l’on saute le plus facilement un dimanche soir.',
      '**Troisième étage, les supports.** Étagères, plinthes, tapis, fauteuils : chacun accepte ou refuse la chaleur, le froid, un produit. Le choix se fait matière par matière. Un tapis de laine, dans une chambre, se traite sur ses deux faces, y compris la bande cachée sous le lit, car les larves préfèrent ce que l’on ne foule pas.',
      '**Le satellite, la surveillance.** Une fois en place, il ne pousse plus rien, il renseigne. Le piège à phéromones joue ce rôle : il capte des mâles et dit si la population décline. Beau résultat, mais uniquement si les trois étages ont fonctionné avant lui. Utilisé seul, il compte les insectes sans en réduire la source.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites aux Mureaux (78130) : le compte à rebours, de 4 à 1',
    etapes: [
      { t: 'Quatre : l’ordre de mission', x: 'Vous envoyez une photo et quelques mots sur WhatsApp. Nous répondons par un nom d’insecte et un tarif, soit **dès 120 € TTC** pour une pièce, soit un devis gratuit pour un appartement familial, une maison ou un commerce ([barème des traitements anti-mites](/tarifs/mites)).' },
      { t: 'Trois : l’inspection du site', x: 'Denrées ouvertes, tablettes sorties, plafond éclairé ; penderie vidée par sections, tapis retourné, dessus d’armoire contrôlé. Le garage, la cave ou les combles sont ajoutés si les indices y mènent. Le technicien vous montre ce qu’il trouve au fur et à mesure.' },
      { t: 'Deux : la mise à feu', x: 'La source part dans un sac étanche. L’**aspirateur** nettoie les fentes, la **vapeur sèche** traite les surfaces qui la tolèrent, le **froid** prend en charge les étoffes fragiles. Un **insecticide** ciblé complète l’ensemble dans les interstices si nécessaire, loin de tout aliment, vêtement ou matelas.' },
      { t: 'Un : le suivi de trajectoire', x: 'Un piège reste en place, les consignes de rangement vous sont laissées, une attestation est établie si vous la souhaitez. Votre **garantie de 12 mois** commence, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites aux Mureaux (78130) : cinq missions types',
    cas: [
      { t: 'Mission relogement', x: 'Situation type : une famille emménage dans un appartement rénové, et des papillons sortent des cartons de cuisine au bout de quelques semaines. Un paquet de semoule avait fait le voyage. Les cartons restants seraient ouverts un par un, l’étagère qui a reçu le premier traitée jusque dans ses perçages.' },
      { t: 'Mission grand placard', x: 'Dans ce scénario, un placard d’entrée contient les manteaux de six personnes, des sacs, un tapis plié. Les larves ont commencé par le vêtement du fond. Tout serait sorti par lots, lavé, nettoyé à sec ou passé au froid, et le placard traité à vide. Remettre un seul manteau non contrôlé annulerait le travail.' },
      { t: 'Mission réserve de famille', x: 'Imaginons de grands sacs de riz et de farine achetés pour plusieurs semaines. Un seul est filé, posé contre les autres. La décision se prend sac par sac : l’infesté sort, les voisins sont ouverts et tamisés du regard, les sains passent en bidons à joint. L’emplacement au sol serait aspiré puis traité.' },
      { t: 'Mission garage', x: 'Supposons une maison dont le garage communique avec la cuisine. Croquettes en sac ouvert, graines dans un seau, vieux duvet sur l’étagère : trois sources possibles, deux espèces. L’inspection les départagerait, puis chaque foyer recevrait son traitement. La cuisine ne serait qu’un point de contrôle.' },
      { t: 'Mission atelier', x: 'Cas de figure : une personne qui coud chez elle conserve des coupons de laine et des chutes de feutre. Une boîte en carton laisse passer les larves. Les coupons atteints seraient écartés, les autres mis au froid par petits lots, puis rangés dans des boîtes à joint étiquetées.' },
    ],
  },
  quiPaie: {
    titre: 'Aux Mureaux, qui finance un traitement contre les mites : occupant, bailleur, copropriété ?',
    paras: [
      '**57,6 %** des ménages muriautins sont locataires (Insee, 2023), dans le parc social ou chez un particulier. En règle générale, l’occupant règle le traitement de mites venues de ses courses, de ses achats ou de son vestiaire. Le propriétaire occupant, lui, décide et paie seul.',
      'Le bailleur entre en scène si l’infestation était à bord avant vous. D’après l’article 6 de la loi du 6 juillet 1989, il doit délivrer un logement exempt de nuisibles et de parasites, exigence que service-public.fr rattache à la notion de logement décent. Un relevé fait le jour des clés, images à l’appui, vaut mieux qu’un souvenir six mois plus tard.',
      'Pour un hall, une cave collective ou des combles, l’initiative revient au **syndic** ou à l’organisme gestionnaire. Le coût de la désinsectisation des parties communes peut ensuite être réparti dans les charges. Demandez-nous l’attestation : elle distingue ce qui relève du privé et du commun ([nuisibles en location et en copropriété, qui règle ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Par quoi commencer quand on découvre des mites aux Mureaux ?', a: 'Par la source, jamais par le papillon. Ouvrez les denrées sèches ou retournez les lainages selon la pièce. Mettez à part ce qui est atteint, photographiez, puis appelez-nous avant d’appliquer quoi que ce soit : l’ordre des étapes fait le résultat.' },
    { q: 'Quel budget prévoir pour un traitement contre les mites aux Mureaux ?', a: 'Une cuisine ou une penderie se traite dès **120 € TTC**. Un grand appartement ou une maison demande un devis, gratuit et établi d’après vos photos. Les critères sont décrits sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'J’habite la Vigne Blanche et mes placards sont sains : pourquoi des papillons ?', a: 'Ils peuvent venir d’un logement voisin par le palier ou une gaine. Vérifiez une dernière fois les croquettes et les décorations en épis, puis parlez-en autour de vous et au bailleur. Un traitement coordonné évite un aller-retour sans fin.' },
    { q: 'Je suis relogé après une rénovation : dois-je tout inspecter ?', a: 'Concentrez-vous sur trois lots : la nourriture sèche, les tapis, les lainages. Ouvrez leurs cartons en premier, près d’une fenêtre. Ce qui est net rejoint les placards, ce qui est suspect attend dans un sac fermé.' },
    { q: 'Nous achetons le riz et la farine en grande quantité : est-ce risqué ?', a: 'Le volume n’est pas un problème, l’emballage oui. Un sac de papier ou de toile fine laisse sortir et entrer les larves. Répartissez dans des bidons à joint, terminez l’un avant d’entamer l’autre, et regardez la surface avant chaque usage.' },
    { q: 'Des affaires mises à l’étage par crainte de la Seine ont-elles pu infester la chambre ?', a: 'Oui, si un tapis ou un duvet touché a été posé contre des vêtements. Contrôlez la pièce arrivée en dernier, puis ce qui l’entourait. Un textile sain peut rester à l’étage sous housse, un textile atteint doit en sortir.' },
    { q: 'Ma maison est près de Bècheville : les arbres du parc apportent-ils des mites ?', a: 'Non, aucune des deux espèces ne vit du feuillage. Le lien possible est indirect : des oiseaux nichent, le nid est abandonné, ses plumes nourrissent des larves sous votre toit. C’est la toiture qu’il faut regarder.' },
    { q: 'Intervenez-vous le week-end pour une famille qui travaille en semaine ?', a: 'Oui, samedi et dimanche compris, sans supplément. Dites-nous vos horaires au moment de l’appel. Si un délai de retour dans la pièce est nécessaire, nous le calons sur vos repas et sur le coucher des enfants.' },
    { q: 'Comment savoir si la source est retirée ?', a: 'Trois signes : plus aucune larve en marche, pas de nouveaux fils dans les denrées surveillées, et un piège qui se remplit de moins en moins. Un papillon tardif ne contredit pas ce constat, il sort d’un cocon ancien.' },
    { q: 'Peut-on sauver le contenu d’un placard infesté ?', a: 'En partie. Les conserves et les bocaux à joint se gardent. Les paquets de papier, de carton ou de film mince s’ouvrent et se jugent un par un. Le doute profite à la poubelle quand la denrée coûte peu.' },
    { q: 'Le thé, le café et les épices sont-ils concernés ?', a: 'Oui, ils figurent parmi les aliments possibles de la mite alimentaire, tout comme le cacao et les légumineuses. On les oublie parce que l’on en utilise de petites quantités. Un vieux paquet de thé au fond d’un tiroir vaut un contrôle.' },
    { q: 'Les croquettes du chat attirent-elles les mites ?', a: 'Elles comptent parmi les denrées que ses larves consomment. Achetez un volume adapté à l’animal, versez-le dans un bac étanche et lavez ce bac entre deux sacs. La gamelle se vide le soir.' },
    { q: 'Une larve trouvée sur un tapis est-elle la même que celle de la cuisine ?', a: 'En principe non. Au tapis, une larve blanc crème qui traîne un étui de soie appartient à la mite des vêtements. En cuisine, la chenille un peu rosée est celle de la pyrale. Les confondre conduit à traiter la mauvaise pièce.' },
    { q: 'Faut-il jeter un manteau de laine percé ?', a: 'Pas d’office. Lavage à chaud, nettoyage à sec ou deux semaines de congélation arrêtent les larves, selon l’étiquette. Un reprisage peut suivre. On jette quand l’étoffe se déchire sous les doigts ou que la doublure est elle aussi atteinte.' },
    { q: 'Les mites piquent-elles les enfants ?', a: 'Non, ni l’une ni l’autre. Si un enfant se gratte, cherchez du côté des [punaises de lit](/punaises-de-lit/les-mureaux) ou d’une autre cause avec un médecin. La mite des vêtements peut en revanche provoquer des réactions allergiques.' },
    { q: 'Peut-on traiter sans insecticide dans un logement avec un bébé ?', a: 'C’est possible quand le foyer est accessible : tri, aspiration, vapeur sèche et froid couvrent alors l’essentiel. Si des larves se sont logées dans des interstices fermés, le technicien vous expose l’option ciblée et ses précautions, puis vous décidez.' },
    { q: 'Les pièges vendus en magasin suffisent-ils ?', a: 'Non. Ils retiennent des mâles, alors que les femelles pondent et que les larves mangent. Leur utilité est de signaler une présence ou de vérifier un résultat, comme un instrument de bord.' },
    { q: 'Le cèdre et les anciennes boules peuvent-ils remplacer un traitement ?', a: 'Non plus. Le cèdre est rarement efficace d’après l’université du Kentucky. Le paradichlorobenzène, utilisé autrefois en boules, n’est plus admis comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Traitez-vous les communes proches des Mureaux ?', a: 'Oui. Sur la même rive, notre page [mites à Verneuil-sur-Seine](/mites/verneuil-sur-seine) détaille les particularités de cette voisine. Pour toute autre adresse des Yvelines, passez par la page [traitement contre les mites](/services/mites).' },
    { q: 'Comment prendre rendez-vous aux Mureaux ?', a: 'Par WhatsApp, avec une photo de l’insecte ou du dégât, ou au **07 68 07 72 19**. Précisez le nombre de pièces, l’étage, la présence d’animaux et vos disponibilités. Un **exterminateur** vous rappelle le déroulé et chiffre gratuitement le traitement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Les Mureaux', 'bords de Seine, Vigne Blanche, Musiciens, Bècheville, écoquartier, ru d’Orgeval, assemblage de la fusée Ariane, aérodrome'),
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
      titre: 'Se débarrasser des mites aux Mureaux (78130) : la feuille de route en 7 points',
      points: [
        '**Identifier** : bicolore dans la cuisine, dorée dans la penderie.',
        '**Larguer la source** : paquet, tapis, duvet ou nid, avant tout autre geste.',
        '**Vider les fentes** : les cocons sont loin de la nourriture.',
        '**Traiter les supports** : vapeur sèche, froid ou insecticide ciblé, selon la matière.',
        '**Suivre la trajectoire** : le piège renseigne, il ne supprime pas.',
        '**Prévoir le coût** : dès 120 € TTC, devis gratuit pour un grand logement ([tarifs](/tarifs/mites)).',
        '**Appeler en urgence** : 7j/7, sans majoration, garantie 1 an.',
      ],
    },
    barometre: 'Chaque donnée chiffrée de cette page est rattachée à une source publique, listée plus bas. À lire en complément : [vrais et faux signes de mites alimentaires](/blog/mites-alimentaires-cuisine) et [protéger ses lainages des mites](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Le passager n’a rien d’une mite ? Notre page [identifier un nuisible](/identifier-nuisible) vous aide à lui donner un nom, photos à l’appui, avant tout traitement.',
    methodes: {
      titre: 'Les étages du traitement : quelle technique pour l’élimination des mites aux Mureaux ?',
      intro: 'Aucune technique ne porte la mission à elle seule. Voici ce que chacune apporte, et ce qu’il serait vain de lui demander.',
      items: [
        { t: 'L’aspiration : la poussée initiale', x: 'Un embout plat sous les plinthes, une brosse sur les tapis, une buse fine dans les taquets. Elle retire tous les stades présents et découvre les fentes à traiter. Le sac est évacué dès la fin du passage.' },
        { t: 'La vapeur sèche : l’étage thermique', x: 'Elle tue au contact par la chaleur, sur le bois plein, le carrelage, les tissus solides. Elle ne laisse rien derrière elle, si bien qu’un oubli de quelques centimètres se paie plus tard.' },
        { t: 'Le froid : l’étage lent', x: 'Il demande un congélateur, un sac hermétique et de la constance. En échange, il respecte la soie, la fourrure et les teintures anciennes. Les petits lots passent mieux qu’un gros ballot.' },
        { t: 'L’insecticide : l’appoint', x: 'Un cordon dans une fente, un point derrière un meuble fixe, appliqués par un porteur du Certibiocide. Il vient après le nettoyage, jamais à sa place.' },
        { t: 'Le piège à phéromones : la télémétrie', x: 'Des mâles capturés, une date, une courbe. Il repère un foyer secondaire dans une pièce que l’on croyait calme et confirme que le vol se déroule comme prévu.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier la mission à notre société de désinsectisation aux Mureaux',
      items: [
        { t: 'L’ordre avant la force', x: 'Des étapes enchaînées logiquement évitent de recommencer.' },
        { t: 'Un chiffre avant le départ', x: 'Vous connaissez le tarif, dès 120 € TTC pour une pièce, avant que nous prenions la route.' },
        { t: 'Une vraie prise en compte des familles', x: 'Enfants, animaux, repas : la méthode et l’horaire s’y adaptent.' },
        { t: 'Des explications en direct', x: 'Vous voyez la source, le cocon, la fente. Comprendre aide à ne pas revivre l’épisode.' },
        { t: 'Une arrivée sans enseigne', x: 'Le véhicule peut être banalisé, il suffit d’en parler lors de l’appel.' },
        { t: 'Un suivi d’un an', x: 'La garantie et l’attestation prolongent le passage bien après notre départ.' },
      ],
    },
    attente: {
      titre: 'Avant le lancement : préparer votre logement des Mureaux au traitement contre les mites',
      faire: [
        '**Dégager** un mètre devant les placards et l’armoire à inspecter.',
        '**Sortir** les denrées manifestement filées, dans un double sac noué.',
        '**Garder** un échantillon photographié : larve, soie, papillon.',
        '**Décrocher** les vêtements par petits groupes, sans les entasser sur un lit.',
        '**Signaler** les annexes : garage, cave, abri, combles.',
      ],
      eviter: [
        '**Allumer** le dernier étage en premier : un piège ne remplace pas le tri.',
        '**Mélanger** textiles contrôlés et textiles en attente.',
        '**Projeter** un insecticide sur un matelas, un canapé ou une peluche.',
        '**Transférer** la farine suspecte dans un joli bocal neuf.',
        '**Laver** l’étagère à grande eau en laissant les trous de fixation pleins.',
      ],
      note: 'De la laine trouée, des mues velues et pas un fil de soie : reportez-vous à [notre article sur l’anthrène](/blog/anthrenes-origine-traitement), dont la larve se traite aussi à la source.',
    },
    tarifsIntro: 'Aux Mureaux, le prix suit le nombre d’étages à allumer : une pièce et une source, c’est le tarif de départ ; plusieurs pièces, une annexe ou des textiles à protéger, c’est un devis. Il est établi gratuitement, sur photo ou au téléphone.',
    garantie: {
      titre: 'Trajectoire anormale après le traitement ? La garantie contre les mites aux Mureaux',
      paras: [
        'Les premières semaines, un ou deux papillons peuvent encore apparaître : ils étaient en cocon lorsque nous sommes passés. Tant que leur nombre diminue et qu’aucune larve ne se montre, le vol est nominal. Continuez à noter ce que retient le piège.',
        'Des larves fraîches, un nouveau paquet filé, un tapis qui se remet à perdre ses poils ? La garantie vous couvre **un an**. Nous réexaminons la chaîne, étage par étage, pour trouver celui qui n’a pas tout donné, et nous revenons si besoin.',
      ],
    },
    pros: {
      titre: 'Commerces, cuisines, ateliers : traiter les mites chez les professionnels des Mureaux',
      intro: 'Ville d’industrie, de port et de commerces, Les Mureaux ont des réserves de toutes sortes. Notre [offre pour les professionnels](/professionnels) prévoit une visite, un devis par zone et des horaires compatibles avec votre activité.',
      items: [
        { t: 'Boulangeries et restaurants', x: 'Le règlement (CE) n° 852/2004 demande de tenir les nuisibles à l’écart des denrées. Nous inspectons farines, graines et réserves, traitons les joints à vide et laissons une attestation.' },
        { t: 'Alimentation générale', x: 'Les sacs posés au sol et les fins de lot sont vus d’abord. Les produits touchés sont isolés avec vous, les étagères aspirées et traitées avant la remise en rayon.' },
        { t: 'Hôtels et hébergements', x: 'Un tapis de couloir ou une couverture de laine suffit à entretenir des larves. L’inspection suit les plinthes et le dessous des lits, chambre par chambre, entre deux arrivées.' },
        { t: 'Ateliers textiles et vestiaires', x: 'Rouleaux, chutes, tenues chaudes : un plan de rangement en contenants fermés complète le traitement du local. Le rendez-vous se cale entre deux équipes.' },
      ],
    },
    prevention: {
      titre: 'Rester en orbite : cinq habitudes contre les mites dans un logement des Mureaux',
      items: [
        { t: 'Une source de moins', x: 'Finissez ou jetez les fonds de paquet avant d’ouvrir le suivant. Un gramme de farine oublié est déjà un repas.' },
        { t: 'Un joint partout', x: 'Couvercles, bacs à croquettes, housses à glissière : vérifiez qu’ils ferment vraiment, sur tout le tour.' },
        { t: 'Une révision des tapis', x: 'Retournez-les plusieurs fois par an et aspirez l’envers, le long des murs surtout.' },
        { t: 'Une entrée filtrée', x: 'Meuble donné, tapis d’occasion, sac de graines : on inspecte dans l’entrée, pas dans la chambre.' },
        { t: 'Un toit suivi', x: 'Repérez les nids, laissez partir les oiseaux, retirez ensuite les plumes et refermez l’ouverture.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites aux Mureaux (78130) : lancement accéléré, sept jours sur sept',
      paras: [
        'Biberons préparés près d’un paquet infesté, réserve de restaurant à sauver, tenue de mariage en laine percée à quelques jours de la fête : dans ces cas, nous avançons le compte à rebours. Les **urgences** sont prises le soir, le week-end et les jours fériés, sans supplément.',
        'Téléphonez au **07 68 07 72 19** ou envoyez une photo par WhatsApp. L’**exterminateur de mites** vous indique le premier geste utile, donne son prix et organise le traitement aux Mureaux.',
      ],
    },
    mairieNote: 'Aux Mureaux, la **mairie** n’est pas compétente pour des mites dans un appartement ou une maison. Le **bailleur** ou le **syndic** agit sur les parties communes, l’occupant sur ses pièces. Si un logement voisin est manifestement insalubre, le service municipal d’hygiène peut être alerté.',
  },
}

export default fiche
