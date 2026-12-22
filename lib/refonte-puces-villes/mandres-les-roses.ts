// Puces à Mandres-les-Roses : page refondue sur le modèle de Créteil (22/12/2026).
// Faits sur la ville : infos.py (Insee : 4 922 habitants, 3,37 km², 1 463 hab/km²) et dossier sourcé
// maquettes/outils/derat-blocs/dossiers/mandres-les-roses.txt (article Wikipédia : plateau de Brie, relief, territoire aux deux tiers
// rural, étymologie, cours, ferme des Tours Grises, roses et serres, Rosebrie et Roseval, bus ; article Gare de Mandres ; article
// Végétale ; Insee, recensement 2023 : 1 936 logements, 76,7 % de maisons, 9,6 % des résidences principales d’avant 1919,
// 72,6 % de propriétaires occupants, 10,9 % de logements sociaux).
// Limitrophes (article de la commune) : Santeny, Périgny, Villecresnes (pages puces) ; Servon, Boussy-Saint-Antoine,
// Épinay-sous-Sénart, Brunoy (sans page puces).
// Écartés : données de la station météo (l’article la dit sur la commune, sa note la place à Joinville-le-Pont), personnalités, menhirs,
// projet immobilier de 1962 et son promoteur, emplacement de la Maison Blanche et de la ruelle des Ânes (non précisé).
// Photos : 5 absentes des pages cafards, chenilles et fourmis de la ville.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94047', 'Mandres-les-Roses')
const WIKI = wiki('Mandres-les-Roses', 'plateau de Brie, relief, étymologie, cours, ferme des Tours Grises, roses et serres, lotissements, voisines')
const WIKI_GARE = wiki('Gare de Mandres', 'ouverte en 1876, fermée en 1953, ancienne voie devenue chemin')
const WIKI_VEGETALE = wiki('Voie verte la Végétale', 'voie verte en milieu boisé sur l’ancienne ligne, jusqu’à l’ancienne gare de Mandres')
const INSEE = { label: 'Insee, dossier complet de Mandres-les-Roses (94047), recensement 2023 : logements', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94047' }

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Une cour où trois chats ont leurs habitudes, une serre où dort un vieux matelas, une maison de bourg au plancher centenaire : à Mandres-les-Roses, village de rosiéristes encore entouré de champs, une puce trouve vite un hôte, puis une chambre. Nous cherchons le point de départ, nous traitons la maison, et nous vous disons quoi régler dehors pour que cela dure.',
  societe: {
    titre: 'Société de désinsectisation à Mandres-les-Roses (94520) : les puces d’un village de cours et de champs',
    paras: [
      'Le nom de la commune viendrait d’un mot ancien pour l’étable ou la bergerie, selon Wikipédia. Les troupeaux ont laissé la place aux roses, puis aux pavillons, mais les bêtes n’ont pas quitté le décor : chiens de garde, chats de cour, poules, mulots des labours. **4 922 Mandrions** habitent ces **3,37 km²** (Insee), dont les deux tiers restent ruraux. C’est un cadre où l’on ouvre la porte à son animal dix fois par jour, et parfois à ce qu’il transporte.',
      'Une infestation ne se juge pas au nombre de puces que l’on voit. Pour **5 %** de parasites installés dans le pelage, **95 %** attendent à l’intérieur du logement, trop jeunes pour piquer ou enfermés dans leur cocon. Notre **société de désinsectisation** travaille sur cette masse discrète : lames de parquet, tapis, dessous de lit, banquette de cuisine. Le soin du chien ou du chat relève, lui, d’un cabinet vétérinaire.',
      'L’équipe, certifiée **Certibiocide**, monte sur le plateau de Brie depuis **Saint-Maurice** chaque jour de la semaine, samedi et dimanche inclus. Quand l’enquête conduit à un nid dans la grange ou les combles, elle se poursuit avec la [dératisation à Mandres-les-Roses](/deratisation/mandres-les-roses). Et si les traces se trouvent sur le matelas plutôt que sur le tapis, consultez la page [punaises de lit à Mandres-les-Roses](/punaises-de-lit/mandres-les-roses).',
    ],
  },
  chiffres: [
    { valeur: '76,7 %', texte: 'de maisons parmi les 1 936 logements mandrions (Insee, 2023) : la puce y profite du va-et-vient entre la cour, le jardin et le salon.', source: INSEE },
    { valeur: '9,6 %', texte: 'des résidences principales existaient avant 1919 (Insee, 2023) : vieux planchers, tomettes descellées et caves offrent aux larves une foule de fentes.', source: INSEE },
    { valeur: '50 %', texte: 'des puces d’un foyer sont encore des œufs : ils tombent du pelage et se dispersent partout où l’animal se couche ou se secoue.', source: WIKI_FLEA },
    { valeur: '4 semaines', texte: 'c’est le repère de l’université du Kentucky : passé ce délai, si des puces persistent, un nouveau traitement peut se révéler nécessaire.', source: KENTUCKY_602 },
  ],
  quartiers: {
    titre: 'Puces à Mandres-les-Roses : de la Grand’cour au chemin des Roses',
    intro: 'Au centre, vers **90 mètres** d’altitude, le bourg serre ses maisons autour des cours. Côté Essonne, le terrain s’incline jusqu’à l’**Yerres**, à 39 mètres ; du côté de Santeny, il remonte à 97. Entre les deux, des lotissements, des clôtures et des cultures. Nous avons retenu cinq vues de la commune et ce que chacune nous apprend sur les puces.',
    zones: [
      {
        nom: 'La Grand’cour, un territoire partagé',
        texte: 'Mandres est né de ses **cours**. D’après Wikipédia, des colons venus défricher les terres humides s’y regroupaient, leurs maisons alignées en travées au bord de jardins cultivés. La **Grand’cour** en conserve l’esprit : portes qui se font face, mur de pierre, voitures et haies au fond. Un chat nourri par l’une des familles dort chez une autre et chasse chez la troisième. Quand plusieurs foyers se grattent la même semaine, traiter une seule adresse laisse le problème tourner en rond. Parlez-en entre voisins avant de nous écrire : une visite groupée donne de meilleurs résultats.',
        photo: photoVille('mandres-les-roses', 'derat-grand-cour.jpg', 'Allée de la Grand’cour avec regards au sol et vieux mur de pierre à Mandres-les-Roses', 'La **Grand’cour** : un même chat y rend visite à plusieurs maisons, et les puces font la tournée avec lui.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Grand_Cour_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La ferme de Monsieur et les greniers d’autrefois',
        texte: 'Avec son colombier rond coiffé de tuiles, la **ferme des Tours Grises**, dite de Monsieur, remonte aux environs de **1145**. Laissée à l’abandon, puis sauvée à partir de 1975, elle rappelle un type de bâti encore présent au village : granges, remises, greniers sous charpente. Dans vos propres dépendances, regardez ce qui est tiède et rarement dérangé : sacs de toile, foin, couvertures de déménagement. Une chatte peut y mettre bas, une souris y faire son nid, et leurs puces resteront sur place après leur départ, jusqu’à ce que quelqu’un monte chercher un carton.',
        photo: photoVille('mandres-les-roses', 'colombier-ferme.jpg', 'Tour ronde du colombier, toit conique de tuiles et lucarne, ferme de Monsieur, Mandres-les-Roses', 'Le **colombier de la ferme de Monsieur** : dans les greniers et remises du village, un ancien nid peut garder ses puces longtemps.', 'Racinaire', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Colombier_de_la_ferme_de_Monsieur_%C3%A0_Mandres-les-Roses.JPG'),
      },
      {
        nom: 'La Maison Blanche et les grandes demeures du bourg',
        texte: 'Grande façade claire, lucarnes en enfilade : la **Maison Blanche** rappelle le gabarit des demeures anciennes du bourg. Lorsqu’une maison de cette taille est divisée en plusieurs logements, la recherche des puces change d’échelle. Escalier commun, paliers en bois, cave divisée, combles aménagés : l’animal du rez-de-chaussée et le locataire du dernier étage finissent par partager les mêmes marches. L’enquête doit alors dépasser la porte de l’appartement et associer le propriétaire ou le syndic.',
        photo: photoVille('mandres-les-roses', 'maison-blanche.jpg', 'La demeure de la Maison Blanche à Mandres-les-Roses, derrière un mur de clôture', 'La **Maison Blanche** derrière son mur : quand une demeure de ce gabarit est divisée, l’escalier commun fait circuler les puces d’un étage à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Demeure_Maison_Blanche_-_Mandres-les-Roses_(FR94)_-_2022-05-22_-_5.jpg'),
      },
      {
        nom: 'Ruelle des Ânes, l’envers des jardins',
        texte: 'Un filet de bitume, une clôture à barreaux d’un côté, un mur de feuillage de l’autre : la **ruelle des Ânes** longe l’arrière des propriétés. Ce que l’on n’aperçoit pas depuis la rue s’y devine, comme les abris adossés, les composteurs, les niches et les gamelles laissées dehors. Une écuelle de croquettes nourrit le chien, mais aussi le matou du coin et les rongeurs de la haie ; chacun peut déposer sa part de parasites. Rentrez la nourriture le soir, c’est le geste le plus simple et l’un des plus utiles.',
        photo: photoVille('mandres-les-roses', 'ruelle-des-anes.jpg', 'Ruelle des Ânes à Mandres-les-Roses, sente entre un muret à grilles et une haute haie', 'La **ruelle des Ânes**, côté jardins : une gamelle oubliée dehors réunit chats, rongeurs et puces au pied des haies.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruelle_%C3%82nes_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le chemin des Roses, frontière entre pavillons et verdure',
        texte: 'Sur le **chemin des Roses**, tout se lit d’un coup d’œil : à droite, une palissade et des toits de maisons ; à gauche, des buissons et de hautes herbes. Le chien tenu court sur la partie claire ne risque pas grand-chose. Celui qui plonge dans les graminées croise la piste des petits mammifères, que le NPIC compte parmi les porteurs de puces. Les habitants de **Rosebrie** et de **Roseval**, deux lotissements créés sur d’anciennes terres de culture, vivent eux aussi au contact de cette double nature.',
        photo: photoVille('mandres-les-roses', 'chemin-des-roses.jpg', 'Le chemin des Roses à Mandres-les-Roses, bordé de haies', 'Le **chemin des Roses** : au milieu, le sol sec et ensoleillé ; dans les hautes herbes, la petite faune et ses parasites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Roses_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître une puce à Mandres-les-Roses : l’insecte, ses jeunes et ses traces',
    intro: 'Entre jardin, serre et maison, les petites bêtes ne manquent pas au village, et toutes ne piquent pas. Voici les quatre signes qui désignent la puce ; les deux premiers se cherchent au sol, le troisième contre les murs, le dernier sur vos jambes.',
    items: [
      {
        nom: 'Une puce adulte : elle saute, elle ne vole pas',
        texte: 'Un puceron de rosier est vert ou pâle et marche lentement. La puce, elle, est brune, dure, aplatie comme une graine posée sur la tranche, et mesure de **1 à 3 mm**. Surprise, elle s’éjecte à **18 cm** du sol, avec une portée de **33 cm**. L’espèce dite « du chat » représente plus de **90 %** de celles que l’on récolte sur les chats et les chiens. Le chien de garde qui n’a jamais croisé de félin peut donc très bien en être couvert.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** vue de près : rien à voir avec les pucerons des rosiers mandrions, elle pique et elle saute.' },
      },
      {
        nom: 'La larve : elle grandit sans jamais piquer',
        texte: 'Elle ressemble à un minuscule asticot clair, dépourvu de pattes. Son monde s’arrête à quelques centimètres de poussière, dans un joint de tomette, sous un tapis ou au creux d’un panier en osier. Sur **100** puces d’un logement, **35** en sont là. Inutile de compter sur l’aspirateur pour les déloger toutes : il en retire à peine **15 à 27 %** sur une moquette, alors qu’il emporte près de **90 %** des œufs.',
        photo: { ...PH_LARVE, legende: 'La **larve de puce** : dans une vieille maison de Mandres, elle se loge dans les joints du sol, à l’écart du jour.' },
      },
      {
        nom: 'Le cocon : une puce en réserve',
        texte: 'Tissé par la larve puis maquillé de poussière, il adhère au bas des murs et aux fibres. Il abrite un adulte prêt à sortir, que la fraîcheur peut retenir **jusqu’à une année entière** (université de Californie). Les cocons ne forment que **10 %** de la population, mais ce sont eux qui expliquent les mauvaises surprises : maison qui se réveille après l’hiver, piqûres dans un grenier où plus personne ne montait, retour des puces quelques jours après un traitement.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** en ligne sous une plinthe : au grenier ou dans une chambre close de Mandres, ils survivent à une longue absence.' },
      },
      {
        nom: 'Les piqûres : petites, rouges, voisines',
        texte: 'Trois boutons rapprochés sur une cheville, deux autres sur le mollet, une envie irrépressible de gratter : le tableau est assez parlant. Au jardin, on accuse d’abord le moustique, dont la marque est plus isolée. Pour départager les suspects, servez-vous du comparatif [quel insecte m’a piqué ?](/blog/piqures-punaise-puce-ou-moustique-difference). Désinfectez, évitez de gratter, et consultez si la rougeur s’étend ou si un nourrisson est touché.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : groupées et basses, elles se distinguent de celles d’un moustique attrapé au jardin.' },
      },
    ],
  },
  local: {
    titre: 'Mandres-les-Roses, ses serres et ses bêtes : pourquoi les puces s’y plaisent',
    paras: [
      'Commençons par les roses. Leur culture en plein champ s’est répandue ici dans les années 1860, et les premières **serres vitrées et chauffées** sont apparues dans les années 1930, relate Wikipédia. Une serre, un tunnel ou une véranda gardent la tiédeur ; si le chat en a fait sa chambre, ses œufs tombent sur un vieux coussin ou une natte, et le cycle s’accélère. Ne laissez pas de textile à demeure dans ces endroits, ou choisissez une toile qui passe en machine.',
      'Poursuivons avec les champs. Les récoltes finies, les **mulots** se rapprochent des bâtiments et se glissent dans les remises, puis les vides sanitaires. Le chat les attrape et, avec la proie, récupère les parasites. Nous voyons là deux nuisibles qui n’en font qu’un : la puce est le symptôme, le rongeur la cause. Si vous trouvez des grains rongés ou des crottes près de la chaudière, dites-le ; la page [souris à Mandres-les-Roses](/souris/mandres-les-roses) détaille ce que nous mettons en place.',
      'Regardons aussi du côté de l’ancienne voie ferrée. La **gare de Mandres**, ouverte en 1876 et close en 1953, expédiait les roses vers les Halles de Paris ; sa ligne est devenue un chemin pour marcheurs et cyclistes, la **Végétale**, qui traverse un milieu boisé. Les chiens y sont heureux, les hérissons aussi. Une bordure ombragée, où les feuilles s’accumulent, protège les jeunes puces d’un soleil qui leur serait fatal. Une laisse courte et un coup de peigne en rentrant valent mieux qu’un regret.',
      'Terminons par la maison elle-même. **9,6 %** des résidences principales datent d’avant 1919, et le parc comprend aussi des pavillons bien plus jeunes. Dans l’ancien, ce sont les joints, les parquets et les marches qui réclament du temps ; dans le récent, la moquette d’une chambre, le tapis d’éveil, le canapé d’angle. L’âge des murs ne protège personne : seuls comptent un hôte, un peu de chaleur et un sol tranquille. L’article [les puces expliquées de A à Z](/blog/puces-tout-savoir) développe chacun de ces points.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Mandres-les-Roses (94520) : notre travail, dedans puis autour',
    etapes: [
      { t: 'Vos réponses, notre première piste', x: 'Combien d’animaux, et où dorment-ils ? Le chat chasse-t-il ? Les voisins de cour sont-ils piqués ? La maison sort-elle d’une période sans habitants ? Avec cela et deux ou trois photos, nous établissons le prix : **dès 120 € TTC** pour un appartement, sur devis gratuit pour une maison et ses dépendances ([barème et explications](/tarifs/puces)).' },
      { t: 'Le repérage dans la maison', x: 'Le technicien commence bas : tapis retournés, joints examinés à la lampe, dessous de meubles éclairés. Puis il monte, jusqu’au palier où le chat aime se poster. À Mandres, il demande à voir la remise, la serre ou le grenier dès lors qu’un animal y a accès. Chaque pièce est classée : à traiter, à surveiller, ou hors de cause.' },
      { t: 'L’application sur les surfaces', x: 'Sols, bas de murs, tapis et tissus reçoivent un **insecticide professionnel** combiné à un **régulateur de croissance**, qui stoppe la relève des œufs et des larves. Les canapés, matelas et coussins qui ne se lavent pas passent à la **vapeur sèche**. Tomettes et vieux parquets demandent un geste plus lent, buse au ras des fentes. L’animal n’est jamais traité par nos soins : cela revient au vétérinaire.' },
      { t: 'Le mode d’emploi des jours d’après', x: 'Vous rentrez quand tout est sec. Ensuite, aspirateur chaque jour, ou un jour sur deux au minimum, sac évacué hors de la maison, et pas de lavage des sols avant notre feu vert. Des sorties de cocons s’observent pendant deux semaines environ. Nous repassons **si besoin**, la **garantie** courant sur **1 an**, et une attestation vous est remise.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Mandres-les-Roses (94520) : cinq scénarios de village décryptés',
    cas: [
      { t: 'Trois maisons, une cour, un chat', x: 'Prenons une cour ancienne où un chat sans propriétaire déclaré est nourri par tous. Les piqûres commencent chez l’un, puis chez l’autre. Le bon réflexe : se mettre d’accord pour faire soigner l’animal, traiter les logements dans la même période, et supprimer les cartons où il dormait sous l’auvent.' },
      { t: 'La serre transformée en chambre à coucher', x: 'Le chat passe ses nuits d’hiver sur un vieux matelas, au milieu des pots. Il rentre le matin et s’étire sur le canapé. On évacue le matelas, on nettoie la serre à fond, on traite le séjour et la chambre où il termine sa nuit. Sans la première étape, les deux autres ne tiennent pas.' },
      { t: 'Le grenier que l’on vide au printemps', x: 'Personne n’y était monté depuis un an. En descendant les malles, la famille descend aussi des puces : un nid avait occupé la laine de verre. L’inspection cherche d’abord si l’occupant est encore là, puis la désinsectisation couvre le grenier, l’escalier et les pièces où les malles ont été ouvertes.' },
      { t: 'Le chiot adopté pour garder la maison', x: 'Il arrive avec des passagers, et la famille le découvre au bout de quinze jours. À cet âge, le vétérinaire choisit un produit adapté au poids ; de notre côté, l’accent porte sur la pièce où il est cantonné, le tapis et la banquette de la voiture, que vous aspirez.' },
      { t: 'Une location reprise à Rosebrie ou à Roseval', x: 'Pavillon vide durant l’été, nouveaux locataires en septembre, boutons dès la première soirée. Les anciens occupants avaient deux chats. La chronologie oriente vers des cocons restés en attente : traitement de toutes les pièces, attestation pour l’agence ou le bailleur, et cartons déballés pièce par pièce.' },
    ],
  },
  quiPaie: {
    titre: 'Puces dans un logement de Mandres-les-Roses : bailleur, locataire ou voisins de cour ?',
    paras: [
      'Près de trois ménages sur quatre (**72,6 %**, Insee 2023) possèdent ici le logement où ils vivent. Ils décident seuls et paient seuls, avec une nuance propre au village : quand la source se trouve dans une cour ou une dépendance indivise, chacun a intérêt à partager la dépense. Un devis unique, réparti entre les foyers, évite les traitements en ordre dispersé.',
      'Pour une location, la règle vient de l’article 6 de la loi du 6 juillet 1989. Le propriétaire doit livrer un logement sans infestation de nuisibles ni de parasites, exigence que l’on retrouve dans la définition du logement décent. Des puces au premier jour du bail le concernent donc. Si elles accompagnent le chien que vous adoptez un an plus tard, la charge vous revient en principe. Entre ces deux cas, ce sont les dates et les constats qui départagent.',
      'Une petite copropriété ou un immeuble social (**10,9 %** des résidences principales) obéit à une logique voisine pour ses parties communes : le gestionnaire commande, puis la désinsectisation peut entrer dans les charges récupérables. Demandez toujours une réponse écrite. Pour préparer votre courrier, appuyez-vous sur [nuisibles dans un logement : qui doit régler ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-puces à Mandres-les-Roses ?', a: 'Le tarif d’un appartement commence à **120 € TTC**. Une maison avec grenier, remise ou serre fait l’objet d’un devis gratuit, car seules les pièces utiles sont comptées. Vous trouverez le détail sur la page [tarifs puces](/tarifs/puces).' },
    { q: 'Tous les voisins de la cour doivent-ils traiter en même temps ?', a: 'C’est préférable si plusieurs maisons sont touchées ou si un même chat les visite. À défaut, le foyer traité risque d’être recontaminé par l’animal. Si votre logement est le seul concerné, une intervention individuelle suffit, avec un compagnon bien protégé.' },
    { q: 'Mon chat dort dans la serre : est-ce un problème pour les puces ?', a: 'Cela peut le devenir. Un endroit tiède, abrité et rarement nettoyé convient au développement des larves. Retirez les tissus, balayez le sol, installez un couchage lavable, et montrez-nous la serre lors de la visite pour que nous décidions s’il faut la traiter.' },
    { q: 'Les pucerons des rosiers peuvent-ils se transformer en puces ?', a: 'Non, ce sont deux insectes sans parenté proche. Le puceron suce la sève des plantes et n’a aucun intérêt pour votre peau. La puce se nourrit de sang et se tient près des animaux. Si vous êtes piqué après avoir taillé les rosiers, cherchez plutôt un moustique, ou envoyez-nous une photo.' },
    { q: 'J’ai des poules : peuvent-elles apporter des puces dans la maison ?', a: 'Un poulailler attire surtout des rongeurs, à cause du grain, et ce sont eux qui peuvent introduire des puces. Rangez l’aliment en bac fermé et surveillez les galeries. Si des insectes sont visibles sur les volailles, photographiez-les : ce ne sont pas forcément des puces, et le vétérinaire tranchera.' },
    { q: 'Le plancher de ma maison d’avant 1919 peut-il être traité ?', a: 'Oui, à condition de prendre son temps. Nous dégageons les rainures, puis nous appliquons le produit au plus près des lames. Prévenez-nous si le bois est ciré, huilé ou fraîchement restauré : nous en tenons compte dans le choix du produit et du geste.' },
    { q: 'Les promenades sur la Végétale exposent-elles mon chien aux puces ?', a: 'Un peu, comme tout parcours en milieu boisé où vit une petite faune. La piste elle-même n’est pas en cause, ce sont les bas-côtés ombragés. Avec une protection renouvelée à temps et un passage de peigne fin, le risque devient faible.' },
    { q: 'On a trouvé des puces au grenier alors que personne n’y dort : pourquoi ?', a: 'Un animal y a séjourné : souris, chat entré par une lucarne, autre petit mammifère. Après son départ, les adultes enfermés dans leurs cocons réagissent à votre passage. Faites vérifier la toiture et les accès avant de reboucher, afin de ne pas enfermer un occupant.' },
    { q: 'Notre maison donne sur l’Yerres : faut-il s’inquiéter davantage ?', a: 'Le bas de la commune descend à 39 mètres, au niveau de la rivière, et ses terrains gardent mieux la fraîcheur que le plateau. Surveillez les zones d’ombre, la cave et les traces de rats. Pour l’intérieur, le risque dépend surtout de vos animaux et de vos textiles.' },
    { q: 'Vous déplacez-vous en urgence à Mandres-les-Roses, le week-end par exemple ?', a: 'Oui, notre planning couvre les sept jours et les soirées. Indiquez dès le message s’il y a un bébé, une grossesse, une personne alitée ou un état des lieux imminent : nous en tenons compte pour fixer l’heure du traitement.' },
    { q: 'Le véhicule porte-t-il votre nom ? Le village est petit.', a: 'Demandez une voiture banalisée au moment de réserver : aucun logo ne sera visible dans la rue. La discrétion vaut aussi pour les échanges, et l’attestation n’est remise qu’à vous.' },
    { q: 'Je n’ai pas d’animal : d’où peuvent venir les puces ?', a: 'D’un rongeur, d’un chat qui s’abrite chez vous, d’un objet chiné ou de l’occupant précédent. À Mandres, nous commençons par la remise, le grenier et la cave. Les autres hypothèses sont classées dans [puces sans chien ni chat : que chercher ?](/blog/puces-maison-sans-animal).' },
    { q: 'Que faut-il préparer la veille de l’intervention ?', a: 'Aspirez à fond, lavez le couchage des animaux à 60 °C, videz le sol des chambres et rangez la vaisselle qui traîne. Prévoyez aussi un endroit où passer le temps de séchage avec les enfants et les bêtes. Une question sur un point précis ? Posez-la au moment du devis.' },
    { q: 'Peut-on dormir à la maison le soir du traitement ?', a: 'Dès que les surfaces sont sèches et la pièce aérée, selon les consignes du technicien. Changez les draps, gardez les tout-petits hors du sol jusqu’au feu vert, et attendez-vous à croiser encore quelques puces les premiers jours.' },
    { q: 'Combien de temps les puces vivent-elles dans une maison sans occupants ?', a: 'Un adulte bien à l’abri dans son cocon peut tenir jusqu’à douze mois au frais. C’est pourquoi une maison fermée n’est pas une maison assainie. Avant d’y revenir, lisez nos conseils pour [un logement resté vide](/blog/puces-retour-de-vacances-logement-vide).' },
    { q: 'La vapeur seule peut-elle remplacer l’insecticide ?', a: 'Pas pour une maison entière. Elle est efficace sur un canapé ou un matelas, là où on la passe lentement, mais elle ne laisse aucune protection derrière elle et n’atteint pas le fond des planchers. Nous l’utilisons en complément du traitement des sols.' },
    { q: 'Faut-il jeter le tapis et le panier du chien ?', a: 'Rarement. Un panier déhoussable se lave, un tapis de valeur s’aspire recto verso puis se traite. En revanche, une vieille mousse trouée ou un coussin resté des mois dans la remise ne mérite pas d’être sauvé : emballez-le hermétiquement avant de le sortir.' },
    { q: 'Mon fils a avalé une puce, dit-il : est-ce grave ?', a: 'Un ver, le ténia **Dipylidium caninum**, peut passer par cette voie, mais la transmission à l’enfant est rare ; elle concerne d’abord les chiens et les chats. Parlez-en à votre médecin, qui dira s’il faut surveiller, et faites vermifuger l’animal sur avis du vétérinaire.' },
    { q: 'Quelles communes voisines de Mandres-les-Roses couvrez-vous contre les puces ?', a: '[Villecresnes](/puces/villecresnes) au nord-ouest, [Santeny](/puces/santeny) au nord-est et [Périgny](/puces/perigny) au sud-est ont chacune leur page. Servon, Boussy-Saint-Antoine, Épinay-sous-Sénart et Brunoy, également limitrophes, sont à voir avec nous au téléphone. Vue d’ensemble : [traitement des puces dans le 94](/puces/val-de-marne).' },
    { q: 'Quelle différence entre un exterminateur et un vétérinaire dans une affaire de puces ?', a: 'L’**exterminateur** s’occupe du bâtiment, le vétérinaire de l’animal. Aucun ne réussit durablement sans l’autre, puisque la colonie se partage entre les deux. Un doute sur l’insecte lui-même ? Commencez par notre outil [identifier le nuisible](/identifier-nuisible).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI,
    WIKI_GARE,
    WIKI_VEGETALE,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Puces à Mandres-les-Roses (94520) : la page résumée en sept lignes',
      points: [
        '**Coût** : 120 € TTC au départ pour un appartement ; maison, grenier et remise sur devis ([barème](/tarifs/puces)).',
        '**Cible du traitement** : les planchers, tapis et couchages, où se trouvent œufs, larves et cocons.',
        '**Causes à vérifier au village** : chat de cour, mulots des champs, serre ou grenier habité, ancien occupant.',
        '**Produits** : insecticide avec régulateur de croissance, complété par la vapeur sèche.',
        '**Animal** : soigné par le vétérinaire dans les mêmes jours, jamais par nous.',
        '**Après** : deux semaines d’aspirateur, et un retour si besoin pendant un an.',
        '**Urgence** : appelez, sept jours sur sept, au 07 68 07 72 19.',
      ],
    },
    barometre: 'D’où sortent les pourcentages et les durées que vous lisez ici ? De travaux universitaires, de l’Insee et de Wikipédia, tous référencés sous l’article. Pour voir la prestation en détail, ouvrez [notre service anti-puces](/services/puces).',
    interventionNote: 'Le calendrier des sorties de cocons vous intrigue ? Suivez l’insecte de l’œuf à l’adulte dans [combien de temps vit une puce, étape par étape](/blog/cycle-de-vie-puce).',
    methodes: {
      titre: 'Élimination des puces à Mandres-les-Roses : ce qui marche, ce qui aide, ce qui déçoit',
      intro: 'Tout le monde a un remède à proposer dans une cour de village. Voici le tri que nous faisons, du plus décisif au moins utile.',
      items: [
        { t: 'Décisif : le traitement des sols', x: 'Il agit sur les adultes et bloque la croissance des jeunes stades, y compris dans les fentes où rien d’autre ne descend.' },
        { t: 'Décisif aussi : l’animal protégé', x: 'Sans lui, chaque sortie réensemence la maison. Le choix du produit et du rythme appartient au vétérinaire.' },
        { t: 'Utile : la vapeur', x: 'Très bien pour un canapé, une tête de lit, un siège de voiture ; insuffisante pour un étage complet.' },
        { t: 'Utile : le grand ménage', x: 'Aspirateur et lessive à 60 °C diminuent le nombre d’œufs et rendent le produit plus efficace.' },
        { t: 'Décevant : le fumigène', x: 'Déconseillé contre les puces par l’université du Kentucky, il retombe sur les meubles et laisse les larves tranquilles en dessous.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos puces à notre équipe quand on habite Mandres-les-Roses',
      items: [
        { t: 'Des dépendances inspectées', x: 'Remise, serre, grenier, poulailler : ce qui se passe au fond du jardin compte autant que le salon.' },
        { t: 'Un passage groupé possible', x: 'Dans une cour, traiter plusieurs logements dans la même période évite qu’un foyer réinfeste l’autre.' },
        { t: 'Un coût annoncé en amont', x: 'Devis gratuit sur photos, avant tout déplacement.' },
        { t: 'Le respect des sols anciens', x: 'Parquet ciré, tomettes, escalier en bois : le produit et le geste s’ajustent au support.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide atteste d’une formation à l’emploi des insecticides professionnels.' },
        { t: 'Un an de suivi', x: 'Pendant la garantie d’un an, une photo ou un appel suffit pour rouvrir le dossier.' },
      ],
    },
    attente: {
      titre: 'Puces à Mandres-les-Roses : que faire d’ici le passage du technicien ?',
      faire: [
        'Repérer **tous les lieux de sieste** de l’animal, dehors compris.',
        'Aspirer **tapis, joints et escaliers**, et sortir le sac aussitôt.',
        'Laver les **tissus** de l’animal à 60 °C.',
        'Prévenir les **voisins de cour** si un chat circule entre vos maisons.',
        'Prendre **rendez-vous** chez le vétérinaire.',
      ],
      eviter: [
        'Monter les **coussins** de la remise dans la maison.',
        'Asperger le **pelage** de l’animal avec un produit pour la maison.',
        'Mélanger plusieurs **insecticides** du commerce.',
        'Laisser les **gamelles** dehors toute la nuit.',
        'Reporter le **traitement** au printemps en comptant sur le froid.',
      ],
      note: 'Le gel calme les puces du jardin, pas celles du salon : dans une pièce chauffée, le développement continue tout l’hiver.',
    },
    tarifsIntro: 'Au village, deux maisons de même surface peuvent recevoir deux devis différents : l’une sans animal ni dépendance, l’autre avec grenier, remise et trois chats. C’est ce périmètre, fixé avec vous, qui détermine le prix du traitement.',
    garantie: {
      titre: 'Traitement terminé, puces toujours là ? Notre engagement à Mandres-les-Roses',
      paras: [
        'Soyez patient les deux premières semaines : les derniers cocons s’ouvrent, et les puces qui en sortent marchent sur un sol traité. L’université du Kentucky juge normal d’en apercevoir encore pendant quelques semaines. Leur nombre doit simplement diminuer d’un jour à l’autre.',
        'Si ce n’est pas le cas après un mois, faites jouer la **garantie d’un an**. Le technicien revient voir ce qui entretient la population : un chat de cour jamais soigné, une remise oubliée, des mulots revenus par le même trou. Il reprend le traitement si nécessaire, et corrige surtout la cause.',
      ],
    },
    pros: {
      titre: 'Horticulteurs, loueurs et métiers de l’animal à Mandres-les-Roses',
      intro: 'Le village a bâti sa réputation sur la rose, et le travail y côtoie la maison. Les puces ne font pas la différence entre un bureau d’exploitation et un salon.',
      items: [
        { t: 'Exploitations et serres', x: 'Vestiaire, bureau, local de repos : recherche du chat ou des rongeurs, puis traitement des zones de vie, sur devis.' },
        { t: 'Loueurs de maisons', x: 'Passage entre deux locataires si l’ancien avait un animal ; attestation à joindre à l’état des lieux.' },
        { t: 'Gardes d’animaux et toiletteurs', x: 'Sols, paniers et cages passés en revue, avec un protocole de nettoyage à tenir entre les visites.' },
        { t: 'Syndics de petites résidences', x: 'Caves, escaliers et locaux partagés : une désinsectisation unique plutôt que des passages dispersés.' },
      ],
    },
    prevention: {
      titre: 'Vivre au village sans puces : la prévention à Mandres-les-Roses',
      items: [
        { t: 'S’entendre sur les chats de cour', x: 'Un animal nourri par tous doit être soigné par quelqu’un. Décidez qui, et notez les dates.' },
        { t: 'Vider la remise de ses textiles', x: 'Bâches, vieux duvets et sacs de toile servent de nid. Suspendez-les ou enfermez-les dans une caisse.' },
        { t: 'Barrer la route aux mulots', x: 'Bas de porte, grilles et trous de tuyaux se vérifient avant les moissons, pas après.' },
        { t: 'Éclaircir le pied des haies', x: 'Moins d’ombre et moins de feuilles, c’est un sol plus sec, donc hostile aux jeunes puces.' },
        { t: 'Garder un rythme de ménage', x: 'Un passage hebdomadaire sous les lits et les canapés enlève des œufs avant qu’ils n’éclosent.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Mandres-les-Roses (94520) : un appel, un prix, un créneau',
      paras: [
        'Vous ne tenez plus, les enfants ne veulent plus poser le pied par terre, la famille arrive samedi ? Dites **urgence** et décrivez la scène. Nous vous demanderons le nombre de pièces, les animaux présents et l’état des dépendances, puis nous vous donnerons un tarif et une date de visite.',
        'Le plus rapide est d’envoyer vos photos par WhatsApp au **07 68 07 72 19**, qui répond aussi le soir et le week-end. Une **société de désinsectisation** installée dans le département, un **exterminateur** certifié, un seul interlocuteur du premier message jusqu’à la fin de la garantie.',
      ],
    },
    mairieNote: 'La mairie de Mandres-les-Roses est compétente pour les rues et les chemins communaux, par exemple si des animaux errants s’y installent. Une cour privée, une grange ou un logement relèvent de leurs propriétaires : c’est à eux de faire intervenir une entreprise contre les puces.',
  },
}

export default fiche
