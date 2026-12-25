// Mites à Montreuil (25/12/2026). Angle : les objets qui entrent dans le logement (tapis, fauteuils, cartons), Bas et Haut-Montreuil.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/montreuil.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93048', 'Montreuil')
const WIKI_VILLE = wiki('Montreuil (Seine-Saint-Denis)', 'Haut et Bas-Montreuil, quartiers, habitat et logement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un tapis de laine trouvé d’occasion, un fauteuil garni de plumes, un sac de farine complète : les mites arrivent à Montreuil dans les affaires que l’on rapporte chez soi. Nous reconnaissons l’insecte sur photo, nous remontons jusqu’à l’objet ou au paquet en cause et nous traitons autour.',
  societe: {
    titre: 'Mites à Montreuil (93100) : une société de désinsectisation qui cherche d’abord l’objet',
    paras: [
      'Quand un Montreuillois nous appelle, il parle d’un papillon. Nous, nous demandons ce qui est entré dans le logement ces derniers mois. La **mite des vêtements** voyage dans la laine, la plume, le feutre et la fourrure : tapis roulé, chaise rembourrée, manteau reçu en cadeau. La **mite alimentaire** voyage dans un paquet de semoule, de noix ou de croquettes. L’une et l’autre ont un point de départ précis, et c’est lui que notre **société de désinsectisation** veut trouver.',
      'La ville s’y prête mal si l’on raisonne trop vite. **111 934 habitants** sur **8,91 km²** (Insee), un **Bas-Montreuil** d’anciens ateliers au contact de Paris, un **Haut-Montreuil** de cités, de pavillons et de parcelles closes : Wikipédia recense **83,6 % d’appartements** et **14,3 % de maisons** en 2022. Un loft sans cloison, un deux-pièces et une maison avec cave ne cachent pas leurs larves aux mêmes endroits.',
      'Nos techniciens, titulaires du **Certibiocide**, partent de **Saint-Maurice** et interviennent 7 jours sur 7. S’ils découvrent en route un autre visiteur, ils vous le disent : les colonnes de petites ouvrières sur le plan de travail relèvent de notre page [fourmis à Montreuil](/fourmis/montreuil), et des piqûres nocturnes orientent vers les [punaises de lit à Montreuil](/punaises-de-lit/montreuil), car aucune mite ne pique.',
    ],
  },
  chiffres: [
    { valeur: '14,3 %', texte: 'des logements montreuillois étaient des maisons en 2022, avec ce que cela suppose de caves, de garages et de combles à inspecter.', source: WIKI_VILLE },
    { valeur: '111 934', texte: 'habitants sur 8,91 km², soit 12 567 par km² : dans un immeuble, l’escalier et la gaine relient des cuisines qui ne se connaissent pas.', source: GEO },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements, déposés sur la matière qui nourrira les larves : la face cachée d’un tapis lui convient très bien.', source: UKY_609 },
    { valeur: '−18 °C, 4 jours', texte: 'le séjour au congélateur recommandé pour un petit sac de graines suspect, avant de le garder ou de le donner aux oiseaux.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Du Bas au Haut-Montreuil : cinq décors, cinq façons de chercher les mites',
    intro: 'La pente sépare la ville en deux, et notre inspection suit la même ligne. En bas, de grands volumes et des logements anciens. En haut, des immeubles sur caves et des maisons avec jardin. Voici ce que nous regardons en premier dans chaque décor.',
    zones: [
      {
        nom: 'Le Bas-Montreuil, ateliers et lofts',
        texte: 'Entre la **Croix de Chavaux**, **Robespierre** et l’**église Saint-André**, d’anciens ateliers sont devenus des logements. Si le vôtre a peu de cloisons et un coin cuisine ouvert sur le salon, une **mite alimentaire** née dans le placard se pose alors sur le canapé, et l’on accuse à tort la laine. À l’inverse, un grand tapis tendu au milieu de la pièce peut nourrir des larves sur ses bords sans que personne ne regarde dessous. Nous séparons les deux pistes, puis nous longeons les poutres et les angles hauts, là où se fixent les cocons.',
        photo: photoVille('montreuil', 'toits-bas-montreuil.jpg', 'Toits de tuiles, appentis de tôle et jardins du Bas-Montreuil au coucher du soleil', 'Les toits du **Bas-Montreuil** : dans un ancien atelier ouvert, la mite de la cuisine finit au salon et brouille les pistes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Bas_Montreuil_depuis_Rue_Ravins_-_Montreuil_(FR93)_-_2020-10-22_-_2.jpg'),
      },
      {
        nom: 'La mairie et Saint-Pierre-Saint-Paul',
        texte: 'Autour de l’**église Saint-Pierre-Saint-Paul**, du marché et du terminus de la **ligne 9**, le bâti mêle plusieurs époques et les commerces occupent les rez-de-chaussée. Une réserve de farine ou d’épices située sous un logement peut envoyer des papillons dans la cage d’escalier. Avant de vider vos placards une troisième fois, nous regardons donc d’où ils entrent : porte palière, bouche d’aération, cour. Et si le problème est bien chez vous, il se trouve dans un emballage percé, pas dans un manque de ménage.',
        photo: photoVille('montreuil', 'eglise-saint-pierre-saint-paul.jpg', 'La façade gothique de l’église Saint-Pierre-Saint-Paul de Montreuil', 'L’**église Saint-Pierre-Saint-Paul** : dans le centre, une réserve de commerce et une cuisine d’habitation peuvent partager les mêmes mites alimentaires.', 'Damien Boilley', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Montreuil_%C3%A9glise_Saint-Pierre-Saint-Paul_facade.jpg'),
      },
      {
        nom: 'Le Bel-Air et les Grands-Pêchers',
        texte: 'Au pied du **château d’eau du Bel-Air**, les cités du **Bel-Air** et des **Grands-Pêchers** touchent le parc des Beaumonts. Dans un appartement chauffé, la mite alimentaire garde ses **20 °C** toute l’année et n’observe aucune pause en hiver. Nous contrôlons le placard, puis le cellier et la cave si vous y gardez des provisions, des couvertures ou un tapis. Quand plusieurs voisins voient les mêmes papillons, mieux vaut prévenir le bailleur : un foyer dans un local commun ne se règle pas depuis votre cuisine.',
        photo: photoVille('montreuil', 'chateau-d-eau-bel-air.jpg', 'Le château d’eau du Bel-Air sur ses piliers de béton, devant des immeubles de Montreuil', 'Le **château d’eau du Bel-Air** : dans les immeubles qui l’entourent, la chaleur constante permet aux mites alimentaires de se reproduire en plein hiver.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Eau_Bel_Air_Montreuil_Seine_St_Denis_1.jpg'),
      },
      {
        nom: 'Les murs à pêches et leurs parcelles',
        texte: 'Les **murs à pêches**, bâtis pour abriter les fruitiers, subsistent par morceaux au milieu de jardins. Si vous avez une cabane, un abri ou une remise dans le secteur, pensez à ce qui y dort : sac de **graines pour oiseaux**, couverture de laine, coussins de plumes. Les graines plaisent à la mite alimentaire, la laine et les plumes à celle des vêtements. Rapporter ces affaires à l’intérieur au premier froid, c’est parfois installer l’insecte dans l’armoire. Un contrôle dehors, à la lumière, évite cette erreur.',
        photo: photoVille('montreuil', 'sentier-murs-peches.jpg', 'Chemin de gravillons entre herbes hautes et jeunes arbres, aux murs à pêches de Montreuil', 'Le secteur des **murs à pêches** : une couverture oubliée dans une cabane se vérifie avant de rentrer à la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Espace_Vert_Murs_P%C3%AAches_-_Montreuil_(FR93)_-_2024-06-19_-_1.jpg'),
      },
      {
        nom: 'La Boissière, Montreau et les Ruffins',
        texte: 'À l’est et au nord-est, les immeubles alternent avec les pavillons. Une maison offre aux mites des endroits que l’on visite deux fois par an : **combles**, sous-pente, garage, placard sous l’escalier. Un **nid d’oiseau abandonné** sous les tuiles suffit à nourrir des larves de mites des vêtements avec ses plumes. Nous demandons donc l’accès au toit par la trappe, puis nous redescendons pièce par pièce. Côté cuisine, le sac de croquettes entamé au garage passe avant l’étagère à biscuits.',
        photo: photoVille('montreuil', 'castors-clair-logis.jpg', 'Haie taillée et petit immeuble à toit de tuiles du lotissement des Castors du Clair-Logis à Montreuil', 'Le lotissement des **Castors du Clair-Logis** : sous un toit de tuiles, l’inspection des combles compte pour comprendre une attaque de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lotissement_Castors_Clair_Logis_Montreuil_Seine_St_Denis_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite avez-vous rapportée chez vous ? Le tri en quatre images',
    intro: 'Un insecte immobile se photographie mieux qu’un insecte qui vole : attendez qu’il se pose, approchez le téléphone, envoyez-nous le cliché sur WhatsApp. En attendant notre réponse, ces quatre images donnent déjà une bonne idée.',
    items: [
      {
        nom: 'Deux couleurs sur l’aile : la mite du garde-manger',
        texte: 'La **pyrale des fruits secs** porte une aile coupée en deux : **gris clair** près de la tête, **cuivre** vers l’extrémité. Elle se pose sur un mur, un plafond, une porte de placard. Sa présence signale une ponte récente ou à venir, de **100 à 300 œufs** pour chaque femelle. Peu importe le nombre de papillons écrasés : c’est l’aliment qui nourrit les larves qu’il faut découvrir.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** vivante, reconnaissable à ses deux teintes : cherchez un paquet percé, pas un vêtement.' },
      },
      {
        nom: 'Un cadavre dans le bocal ou le luminaire',
        texte: 'Une mite morte parle encore. Même poussiéreuse, l’aile garde sa **frontière entre zone claire et zone foncée**. Retournez ensuite les paquets voisins : des miettes agglomérées par un fil, une chenille **blanchâtre ou rosée** d’un peu plus d’un centimètre, une membrane tissée sous le couvercle désignent le foyer. Gardez l’insecte dans un petit sachet, il servira au technicien.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire retrouvée morte** : à conserver pour l’identification avant notre venue à Montreuil.' },
      },
      {
        nom: 'La lueur dorée au fond de l’armoire',
        texte: 'Un papillon de **moins d’un centimètre**, d’un blond uniforme, qui file se cacher dès que la porte s’ouvre : voici la **mite des vêtements**. L’adulte ne mange rien. Son rôle est de pondre sur une laine tranquille, et ses larves prennent la suite, à l’abri du jour. La voir sortir d’un tapis ou d’un fauteuil désigne l’objet à isoler en premier.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et discrète : elle fuit la lumière et reste dans les plis.' },
      },
      {
        nom: 'La trame rongée d’un tissu',
        texte: 'Regardez de près, avec une lampe rasante. Des fibres coupées en surface, des **étuis de soie** collés au tissu, des grains minuscules **de la même teinte que l’étoffe** : les larves sont passées, et peut-être encore là. Un bord de tapis dégarni par-dessous raconte la même histoire. Si vous trouvez des dépouilles poilues et aucun fil, la larve d’anthrène devient la première suspecte.',
        photo: { ...PH_DEGATS, legende: 'Une laine **attaquée par des larves de mites** : les grains sombres sont leurs déjections, pas de la poussière.' },
      },
    ],
  },
  local: {
    titre: 'Seconde main, vrac, cabane, cave : comment les mites entrent à Montreuil',
    paras: [
      'Le **marché aux puces** de la porte de Montreuil se tient aux limites de la ville, côté Paris. Si vous chinez un kilim, un manteau de laine ou un fauteuil, l’objet a peut-être passé des mois dans un lieu sombre, conditions idéales pour des larves. Rien ne permet de le deviner à l’étal. Avant de l’installer, regardez l’envers, les coutures et les plis, puis laissez la pièce à l’écart de votre penderie le temps de la nettoyer. L’université du Kentucky recommande le lavage à chaud, le nettoyage à sec ou le sèche-linge selon la matière.',
      'La deuxième entrée est la **cuisine**. L’insecte aime les farines grossières, les légumineuses, les noix, le cacao, le thé. Un achat en vrac ou en grand conditionnement n’est pas en cause en soi : c’est la durée passée dans un sachet ouvert qui fait la différence. Transvasez dès le retour dans un **récipient hermétique**, et un paquet contaminé ne contaminera que lui-même.',
      'Vient ensuite ce que l’on **descend** ou que l’on **éloigne** : la couverture à la cave, les cartons au garage, le vieux tapis dans l’abri. Ces objets semblent hors du logement. Pour une mite des vêtements, dont le cycle dure d’**un mois à deux ans**, ils forment une réserve patiente. On les remonte pour un déménagement ou un hiver rude, et l’infestation change d’étage avec eux. Un traitement limité à la penderie laisserait alors cette réserve intacte.',
      'Un dernier point, plus rassurant : un pull que vous portez chaque semaine court peu de risques. Les larves préfèrent ce qui ne bouge pas, et la **transpiration** laissée sur un col les attire. Le danger se trouve dans la pièce de laine rangée sans lavage et oubliée. C’est pourquoi un **traitement** réussi à Montreuil commence par un inventaire de ce qui ne sert plus.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Montreuil (93100) : de l’objet suspect à la pièce saine',
    etapes: [
      { t: 'Le questionnaire et la photo', x: 'Qu’est-ce qui est arrivé récemment chez vous ? Où volent les papillons ? Quelle matière est trouée ? Trois réponses et deux images suffisent pour nommer l’insecte et chiffrer : **dès 120 € TTC** pour une pièce, sur devis pour un logement complet, un atelier ou un commerce ([tarifs contre les mites](/tarifs/mites)).' },
      { t: 'La remontée de piste', x: 'Sur place, nous partons de l’endroit où l’insecte est vu et nous élargissons par cercles : meuble, pièce, palier, cave, combles. Tapis retournés, fauteuils sondés, paquets ouverts un par un. L’objet d’origine est isolé dans un emballage fermé avant toute autre opération.' },
      { t: 'Le traitement du lieu et des textiles', x: 'Aspirateur dans les interstices, **vapeur sèche** sur ce qui la supporte, mise au **froid** des lainages délicats. Si des larves se sont dispersées dans le bâti, une application d’insecticide limitée aux fentes complète le travail. Vaisselle, provisions, habits et literie restent en dehors du produit.' },
      { t: 'Le contrôle dans la durée', x: 'Nous laissons des **pièges à phéromones** adaptés à l’espèce : leurs captures montrent si des mâles circulent encore. Vous gardez nos consignes par écrit, l’attestation si un bailleur l’attend, et la **garantie 1 an**, qui prévoit un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Montreuil (93100) : cinq histoires d’objets',
    cas: [
      { t: 'Le kilim posé dans un loft', x: 'Imaginons un tapis de laine acheté d’occasion et déroulé dans un ancien atelier. Trois mois plus tard, un bord s’effiloche. Nous le retournons : fourreaux de soie, larves claires. Le tapis part au froid ou à la vapeur selon sa teinture, le sol et les plinthes sont aspirés puis traités, et les autres lainages de la pièce sont vérifiés.' },
      { t: 'Le fauteuil de famille', x: 'Situation type : l’assise contient des plumes, et de petits papillons blonds en sortent le soir. Pulvériser le tissu ne réglerait rien et n’est pas recommandé. Nous évaluons la garniture, proposons une vapeur sèche si le siège l’accepte et disons clairement quand un tapissier doit prendre le relais.' },
      { t: 'La farine complète du placard d’angle', x: 'Des chenilles traversent le plafond d’une cuisine du Haut-Montreuil. Le coupable type est une farine peu raffinée, entamée puis repoussée au fond. Le paquet sort dans un sac noué, ses voisins sont examinés, les charnières et les trous de tablettes passent à l’aspirateur, puis l’élimination se termine dans les fentes.' },
      { t: 'La maison avec un ancien nid sous le toit', x: 'Dans ce scénario, les pulls de la chambre mansardée se trouent chaque année malgré les lavages. Les combles abritent un nid vide. Le traitement monte donc d’un étage : nous attendons qu’il soit inoccupé pour le retirer, nous traitons la zone, puis nous reprenons la chambre située dessous. Sans ce détour par la charpente, le problème recommencerait.' },
      { t: 'Le local d’un artisan ou d’un costumier', x: 'Rouleaux de feutre, laine, cuir : un atelier textile peut abriter des larves derrière un seul coupon oublié. Nous trions par matière avec le professionnel, mettons les pièces douteuses en quarantaine et traitons les rayonnages en dehors de ses horaires. Le montant est fixé par devis après visite.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, bailleur, copropriété à Montreuil : à qui la charge des mites ?',
    paras: [
      'La question à poser est toujours celle de l’**origine**. Un tapis que vous avez apporté, une farine que vous avez achetée : le traitement vous revient, que vous soyez propriétaire ou locataire. Demander au bailleur de financer la désinsectisation de votre penderie a peu de chances d’aboutir.',
      'Si les insectes vous attendaient, la règle s’inverse. L’**article 6 de la loi du 6 juillet 1989** exige un logement remis sans infestation d’espèces nuisibles et parasites, et service-public.fr range l’absence d’animaux nuisibles parmi les critères du logement décent. Notez les cocons ou les papillons sur l’état des lieux, joignez des photos datées et écrivez au propriétaire dès la première semaine.',
      'Reste la partie commune : cave collective, local à vélos où traîne une moquette, combles de l’immeuble. C’est au **syndic** ou à l’organisme bailleur d’agir. La désinsectisation de ces espaces peut ensuite figurer dans les charges récupérables. Notre article [location et copropriété, qui paie quoi](/blog/nuisibles-location-copropriete-qui-paie) détaille chaque cas.',
    ],
  },
  faq: [
    { q: 'J’ai acheté un tapis d’occasion près de la porte de Montreuil : comment vérifier qu’il n’a pas de mites ?', a: 'Déroulez-le à l’envers, en pleine lumière, et suivez les bords avec les doigts. Tubes de soie, zones rases, petits grains de la couleur de la laine : ces trois signes trahissent des larves. En cas de doute, gardez-le emballé loin des chambres et envoyez-nous une photo.' },
    { q: 'Dans mon loft du Bas-Montreuil, la cuisine donne sur le salon : est-ce la mite de la laine ou celle du riz ?', a: 'Observez l’aile et l’endroit. Une aile bicolore sur un mur indique la mite alimentaire, même loin des placards. Un petit papillon doré qui se glisse sous le tapis indique celle des vêtements. Nous voyons les deux espèces, parfois dans le même volume, et le traitement n’est pas commun.' },
    { q: 'Je loue une cabane aux murs à pêches : puis-je y laisser des couvertures en laine ?', a: 'Mieux vaut éviter. Une laine immobile, dans le noir, peut nourrir des larves pendant des mois. Si vous devez en laisser une, lavez-la, séchez-la et enfermez-la dans un contenant étanche. Au retour, regardez-la dehors avant de la remettre dans un placard.' },
    { q: 'Mon pavillon des Ruffins a des combles non aménagés : faut-il les inspecter ?', a: 'Oui, surtout si les trous se répètent dans les pièces du haut. Un nid abandonné, une vieille moquette ou un sac de vêtements y servent de réserve. Dites-nous par où l’on accède au toit quand vous prenez rendez-vous, nous prévoirons le matériel.' },
    { q: 'Des papillons sortent de la réserve du commerce sous mon appartement du centre : qui prévenir ?', a: 'Le commerçant d’abord, puis le syndic par écrit. Une entreprise alimentaire doit maîtriser les nuisibles dans ses locaux, selon le règlement européen sur l’hygiène des denrées. Pendant ce temps, enfermez vos propres provisions et demandez-nous un contrôle de la cuisine.' },
    { q: 'Je suis locataire dans une cité du Bel-Air : le bailleur doit-il traiter mes mites ?', a: 'Pour un paquet infesté chez vous, non. Pour une infestation présente à l’entrée dans les lieux ou venue d’un local commun, vous pouvez le lui demander. L’attestation que nous remettons décrit l’insecte, les pièces concernées et la source la plus probable.' },
    { q: 'Je travaille la laine et le feutre à domicile à Montreuil : comment protéger mon stock ?', a: 'Rangez par petites quantités dans des boîtes fermées, plutôt qu’un grand sac où une ponte toucherait tout. Une matière reçue reste à part le temps d’un contrôle. En cas de larves, prévenez-nous avant de déplacer les coupons : c’est ainsi que l’attaque gagne une autre pièce.' },
    { q: 'Quel est le prix d’un traitement contre les mites à Montreuil ?', a: 'Le tarif débute à **120 € TTC** pour une cuisine ou une penderie. Une maison entière, un grand volume ouvert ou un local d’activité se chiffrent par devis, gratuit, à partir de vos photos. Le soir et le week-end ne coûtent pas plus cher ([voir les tarifs](/tarifs/mites)).' },
    { q: 'Mon canapé est en tissu synthétique : les larves peuvent-elles le manger ?', a: 'Elles recherchent des matières d’origine animale : laine, soie, plumes, cuir, feutre. Un revêtement synthétique ne les nourrit pas, mais un plaid posé dessus ou un rembourrage de plumes, oui. Nous vérifions donc la garniture et les coussins avant de l’écarter de la liste.' },
    { q: 'Faut-il laver tous les vêtements de l’armoire ?', a: 'Les pièces en laine, en soie ou en fourrure, oui, en suivant l’étiquette : lavage à chaud, nettoyage à sec ou sèche-linge. Inutile de relaver tout votre linge. Videz complètement le meuble pour que nous puissions aspirer et traiter les fentes à nu.' },
    { q: 'Un chapeau en feutre peut-il infester toute une penderie ?', a: 'Oui, l’université du Kentucky cite justement le chapeau ou l’écharpe oubliés parmi les points de départ. Une femelle y dépose quelques dizaines d’œufs, puis les larves se déplacent. Commencez par ces accessoires quand vous fouillez une étagère haute.' },
    { q: 'La congélation sauve-t-elle un lainage déjà attaqué ?', a: 'Elle peut arrêter les larves, pas réparer les trous. Le vêtement doit être enfermé dans un sac étanche et rester **au moins deux semaines** entre −18 et −20 °C, durée retenue par English Heritage pour ses collections. Un grand tapis ne tient pas dans un congélateur domestique : parlons-en.' },
    { q: 'Pourquoi les papillons reviennent-ils après un grand rangement de la cuisine ?', a: 'Parce qu’une larve repue quitte le paquet avant de se transformer. Elle s’installe derrière une tablette ou au ras du plafond, et l’adulte sort plus tard d’un placard pourtant impeccable. Il peut aussi rester un aliment oublié. Notre traitement vise les deux.' },
    { q: 'Les croquettes de mon chat peuvent-elles être le foyer ?', a: 'Oui, elles figurent sur la liste de l’université du Kentucky, avec les fruits secs, le chocolat et le lait en poudre. Un sac roulé sur lui-même n’est pas fermé pour une larve. Videz-le dans un bidon à couvercle, puis regardez ce qui reste au fond de l’emballage.' },
    { q: 'Une bombe achetée en magasin suffira-t-elle ?', a: 'Non. Elle tue des papillons visibles et laisse les larves dans leur fourreau ou leur farine. Dans un placard à provisions, elle expose en plus vos aliments au produit. Gardez les gestes utiles, tri, lavage, aspiration, et laissez l’application aux fentes à un technicien certifié.' },
    { q: 'J’ai retrouvé d’anciennes boules dans une malle : puis-je m’en servir ?', a: 'Non. Celles au paradichlorobenzène sont interdites comme biocide dans l’Union européenne depuis 2008. Laissez-les fermées dans leur emballage, à l’écart des enfants. Elles ne remplaceraient de toute façon ni la recherche du foyer, ni le traitement des larves.' },
    { q: 'Les mites rendent-elles malade ?', a: 'Aucune maladie transmise n’est connue. La mite des vêtements peut en revanche provoquer des réactions allergiques chez certaines personnes. Pour une gêne respiratoire ou une rougeur qui dure, consultez un médecin. Et ne mangez pas un aliment rempli de fils et de déjections.' },
    { q: 'Travaillez-vous aussi à Bagnolet, Vincennes ou Fontenay-sous-Bois ?', a: 'Oui, dans toutes les communes qui touchent la ville : [mites à Bagnolet](/mites/bagnolet), [mites à Vincennes](/mites/vincennes), [mites à Fontenay-sous-Bois](/mites/fontenay-sous-bois), [mites à Rosny-sous-Bois](/mites/rosny-sous-bois), [mites à Romainville](/mites/romainville) et [mites à Paris 20e](/mites/paris-20).' },
    { q: 'Puis-je rester chez moi pendant le traitement ?', a: 'Pour l’aspiration, la vapeur et la mise au froid, oui. Si un insecticide est appliqué dans les fentes, le technicien indique le délai à respecter avant de réutiliser la pièce. Signalez-lui la présence d’un bébé, d’une personne asthmatique ou d’un animal, y compris un aquarium.' },
    { q: 'Quelles informations donner pour obtenir un devis rapidement ?', a: 'Votre secteur, Bas ou Haut-Montreuil, le type de logement, l’objet ou l’aliment suspect et deux photos nettes. Envoyez le tout sur WhatsApp ou appelez le **07 68 07 72 19**. Nous vous répondons avec le prix du traitement et une proposition de passage.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_VILLE, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Montreuil (93100) : sept repères avant d’appeler',
      points: [
        '**Le point de départ** est un objet ou un paquet : tapis, fauteuil, farine, croquettes.',
        '**Aile bicolore** : mite alimentaire. **Aile dorée** : mite des vêtements.',
        '**Tarif** : à partir de 120 € TTC pour une pièce, devis gratuit au-delà ([détail](/tarifs/mites)).',
        '**Cave, abri, combles** : à contrôler comme le reste, surtout dans le Haut-Montreuil.',
        '**Nos outils** : aspiration, vapeur sèche, froid, application dans les fentes, pièges de suivi.',
        '**Aucun produit** sur la nourriture, les habits ou la literie.',
        '**En urgence** : 7j/7, soirées et week-ends au même tarif, garantie 1 an.',
      ],
    },
    barometre: 'Les tailles, durées et températures de cette page viennent d’universités et d’organismes publics listés plus bas. Deux lectures pour approfondir : [mites des vêtements, origine, traitement et prévention](/blog/mites-vetements-origine-traitement-prevention) et [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'L’insecte ne ressemble à aucune de nos quatre photos ? Passez par l’outil [identifier un nuisible](/identifier-nuisible) : il propose d’autres petites bêtes de placard et de tapis, images à l’appui.',
    methodes: {
      titre: 'Laine, bois, carrelage : à chaque support son traitement anti-mites',
      intro: 'Un kilim, une étagère de cuisine et un fauteuil de cuir réclament des soins différents. Nous choisissons devant l’objet, étiquette en main, et nous vous disons pourquoi.',
      items: [
        { t: 'Aspirer, dessus et surtout dessous', x: 'Pour un tapis, l’envers et les lisières comptent davantage que le centre. Pour un meuble, ce sont les rainures. Cette étape retire une partie des œufs et des larves avant tout autre soin.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Elle atteint les larves dans l’épaisseur d’un tissu solide ou dans un joint de placard. Un essai sur un coin discret précède toujours le passage sur une teinture ancienne.' },
        { t: 'Refroidir les pièces fragiles', x: 'Soie, plume, fourrure, tricot fin : le grand froid ménage la fibre. L’emballage reste fermé jusqu’au retour à la température de la pièce.' },
        { t: 'Appliquer un insecticide dans les fentes', x: 'Plinthes, lames de parquet, arrière de meuble : le produit va là où les larves se réfugient et nulle part ailleurs. Seul un technicien Certibiocide le met en œuvre chez vous.' },
        { t: 'Compter avec les pièges', x: 'Les phéromones n’attirent que des mâles d’une espèce donnée. Nous nous en servons pour mesurer le recul, jamais comme seul moyen de lutte.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte aux Montreuillois',
      items: [
        { t: 'Un regard sur les objets', x: 'Nous examinons la pièce de laine ou le meuble avant de parler produit, et nous vous disons s’il vaut la peine d’être sauvé.' },
        { t: 'Un seul interlocuteur pour les deux mites', x: 'Cuisine et penderie sont vues au cours de la même visite, utile dans un logement ouvert.' },
        { t: 'Un tarif lisible', x: 'À partir de 120 € TTC, chiffré sur photo. Vous décidez ensuite, sans engagement.' },
        { t: 'Des horaires souples', x: 'Fin de journée, samedi ou dimanche : la majoration n’existe pas chez nous.' },
        { t: 'Une arrivée discrète', x: 'Vous préférez un véhicule sans inscription ? Demandez-le en réservant, c’est prévu.' },
        { t: 'Des documents utiles', x: 'Attestation pour un bailleur, un syndic ou un contrôle d’hygiène, et garantie d’un an sur l’intervention.' },
      ],
    },
    attente: {
      titre: 'Mites à Montreuil : quoi faire de l’objet suspect avant notre venue',
      faire: [
        'Emballer l’objet dans un **plastique fermé** sans le secouer.',
        'Prendre en photo l’**envers**, les coutures et le papillon.',
        'Rassembler farines, graines et croquettes **sur une table** pour les examiner.',
        'Dégager l’accès à la **cave** et à la trappe des **combles**.',
        'Dresser la liste de ce qui est **entré chez vous** depuis six mois.',
      ],
      eviter: [
        'Donner ou revendre une pièce de laine **peut-être infestée**.',
        'Laisser un tapis atteint dans la **cage d’escalier** ou le local commun.',
        'Asperger un **matelas**, un pull ou un coussin d’insecticide.',
        'Déplacer les vêtements d’une **chambre à l’autre** avant le tri.',
        'Compter sur un bloc de **cèdre** pour arrêter des larves installées.',
      ],
      note: 'Pas un seul papillon, mais des dépouilles velues sous le tapis ? Lisez notre article sur [l’anthrène et son traitement](/blog/anthrenes-origine-traitement) : c’est l’autre amateur de laine.',
    },
    tarifsIntro: 'À Montreuil, trois éléments font le prix : l’espèce, la surface réellement concernée et la présence d’objets à soigner à part. Un coin cuisine de loft et une maison à combles ne demandent pas le même temps, vos photos nous permettent de l’estimer.',
    garantie: {
      titre: 'Une nouvelle mite aperçue à Montreuil ? Voici comment joue la garantie',
      paras: [
        'Dans les semaines qui suivent, un cocon oublié derrière une moulure peut encore donner un adulte. Relevez la date et la pièce, laissez les pièges où nous les avons mis et envoyez-nous une image. Ce suivi simple nous dit si la population s’éteint ou si une source subsiste.',
        'La garantie dure **un an**. Si de nouvelles larves se montrent, nous reprenons l’enquête et nous programmons un autre passage si besoin. Pensez à nous signaler tout objet arrivé après notre intervention : un second tapis chiné ouvre une seconde histoire, et il faut pouvoir les distinguer.',
      ],
    },
    pros: {
      titre: 'Ateliers, scènes, commerces de Montreuil : garder les mites hors du stock',
      intro: 'Une ville d’ateliers et de commerces a deux stocks à défendre : le textile et l’alimentaire. Nous établissons un devis après avoir vu les lieux et vos contraintes.',
      items: [
        { t: 'Créateurs et métiers du textile', x: 'Laine, feutre, plume, cuir : organisation en lots isolés, contrôle des entrées, traitement des rayonnages et pièges de surveillance.' },
        { t: 'Théâtres et loueurs de costumes', x: 'Un vestiaire de scène dort entre deux représentations. Nous inspectons les portants, les malles et les accessoires avant qu’une larve ne passe d’un habit à l’autre.' },
        { t: 'Boulangers, épiciers, restaurateurs', x: 'Farines, graines et fruits secs exigent un suivi régulier, dans l’esprit du règlement (CE) n° 852/2004. Nous documentons chaque visite pour vos contrôles.' },
        { t: 'Bailleurs et syndics', x: 'Caves encombrées, moquette de palier, nid sous toiture : nous traitons la partie commune et nous vous remettons une attestation. Voir [nos services aux professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Chiner, stocker, jardiner sans ramener de mites : cinq règles montreuilloises',
      items: [
        { t: 'Un sas pour la seconde main', x: 'Tout textile d’occasion passe par le lavage, le nettoyage à sec ou le sèche-linge avant de rejoindre les autres.' },
        { t: 'Des boîtes rigides pour le vrac', x: 'Couvercle à joint, verre ou plastique épais : la larve n’en sort pas, et n’y entre pas non plus.' },
        { t: 'Un tapis qu’on soulève', x: 'Passez l’aspirateur au revers et le long du mur à chaque saison, y compris sous le grand meuble que l’on ne déplace jamais.' },
        { t: 'Une cave sans laine', x: 'Tapis, couvertures et manteaux n’y vont que propres et emballés. Le reste se donne ou se recycle, après contrôle.' },
        { t: 'Des graines tenues dehors', x: 'Le mélange pour oiseaux reste dans un contenant étanche, loin de la cuisine. Un petit sac neuf peut passer quatre jours à −18 °C.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Montreuil (93100) : quand un objet précieux est menacé',
      paras: [
        'Un tapis de famille qui s’effiloche, un vestiaire de spectacle touché avant une première, un fournil envahi : dans ces moments, attendre fait perdre de la matière. Nous prenons les appels d’**urgence** tous les jours, en soirée comme le dimanche, au tarif annoncé.',
        'Composez le **07 68 07 72 19** ou écrivez sur WhatsApp. Un **exterminateur de mites** vous explique comment isoler la pièce, évalue la situation sur image et organise le déplacement vers Montreuil.',
      ],
    },
    mairieNote: 'La **mairie de Montreuil** n’intervient pas pour une armoire ou un placard privé. Tournez-vous vers votre **bailleur** ou votre **syndic** si l’immeuble est en cause ; le service d’hygiène de la ville peut être saisi lorsqu’un logement insalubre ou un local abandonné entretient l’infestation.',
  },
}

export default fiche
