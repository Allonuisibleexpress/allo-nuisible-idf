// Cafards à Combs-la-Ville (77380) : page écrite le 23/12/2026 pour la ville. Fil conducteur : les saisons d’une maison (hiver au chaud, tri de printemps, absence d’été, rentrée d’automne).
// Faits : geo.api.gouv.fr (77122), Insee RP 2023 et hôtels, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/combs-la-ville.txt).
// Écartés par prudence : passage sur le manque de commerces (daté, opinion), marques et centres commerciaux (sociétés), accord-cadre de dératisation (sans rapport avec les blattes), jours de marché (absents du dossier).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, RUTGERS_1322, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('77122', 'Combs-la-Ville')
const INSEE = { label: 'Insee, dossier complet, Combs-la-Ville (77122) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77122' }
const WIKI_COMBS = wiki('Combs-la-Ville', 'forêt de Sénart, Yerres, gare de Combs-la-Ville - Quincy, place de l’An 2000, monuments')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une maison de Combs-la-Ville ne vit pas en janvier comme en juillet. On chauffe, on trie le garage, on part, on rentre avec du linge et des cartables. Le cafard, lui, ne prend pas de congés : il change seulement de cachette et d’occasion. Cette page suit l’année d’un foyer, pour savoir quand regarder, où, et à quel moment nous appeler.',
  societe: {
    titre: 'Société de désinsectisation à Combs-la-Ville (77380) : une visite adaptée au mois où vous nous appelez',
    paras: [
      'Ici, la maison garde une courte tête d’avance : **5 100 maisons** contre 4 876 appartements en 2023, d’après l’Insee. Et l’on y reste. **4 535 ménages**, soit 47,4 %, habitent le même logement depuis dix ans ou plus. Dix étés, dix hivers, des appareils changés, des cartons rangés quelque part et oubliés. Un insecte discret a l’embarras du choix.',
      'Quand un habitant appelle notre **société de désinsectisation**, nous lui demandons ce qui a changé depuis la dernière saison. Le chauffage vient-il de repartir ? A-t-on vidé la chambre d’un étudiant, accueilli un grand-parent, rebranché le réfrigérateur d’été ? L’événement précède en général la première rencontre. Il oriente la lampe du technicien mieux qu’un long questionnaire.',
      'L’équipe vient de **Saint-Maurice**, douze mois sur douze, sept jours par semaine, soir compris, sans variation de prix. Chaque saison a ses visiteurs, et les autres ont leur propre page : [fourmis à Combs-la-Ville](/fourmis/combs-la-ville) au printemps, [nid de guêpes à Combs-la-Ville](/destruction-nid-guepes/combs-la-ville) l’été, [souris à Combs-la-Ville](/souris/combs-la-ville) à l’automne, et toute l’année les [punaises de lit à Combs-la-Ville](/punaises-de-lit/combs-la-ville).',
    ],
  },
  chiffres: [
    { valeur: '50,7 %', texte: 'des logements de Combs-la-Ville sont des maisons (5 100). La proportion n’indique aucune infestation ; elle explique la place que tiennent ici garage, cellier et buanderie.', source: INSEE },
    { valeur: '3 103', texte: 'résidences principales de cinq pièces ou plus, presque un tiers du total (32,4 %). Davantage de pièces, davantage d’endroits où l’on ne passe qu’une fois par saison.', source: INSEE },
    { valeur: '15 °C', texte: 'sous cette température, les jeunes blattes germaniques ne deviennent plus adultes, selon l’université Rutgers. Un garage froid les ralentit, une cuisine chauffée les relance.', source: RUTGERS_1322 },
    { valeur: '30 jours', texte: 'environ entre la formation d’un étui de blatte germanique et l’éclosion. Trois semaines de vacances ne règlent donc rien : la suite attend votre retour.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Du vieux bourg à l’Yerres : quand et où guetter les cafards à Combs-la-Ville',
    intro: 'Entre la forêt de Sénart à l’ouest, l’Yerres au nord et le plateau de Brie, la commune change de décor en quelques rues. À chaque secteur, nous associons le moment de l’année où une vérification nous paraît la plus rentable.',
    zones: [
      {
        nom: 'Le vieux bourg, au cœur de l’hiver',
        texte: 'Autour du clocher carré de **Saint-Vincent**, on trouve des rues anciennes. Les logements d’avant 1919 sont rares à l’échelle de la ville : **165 résidences principales**. En janvier, portes closes et chauffage en marche, la chaleur se concentre autour des tuyaux, et l’insecte aussi. Nous suivons donc les conduites chaudes, du ballon à l’évier, et nous regardons si un ancien conduit débouche derrière un meuble. Une soirée suffit pour ce relevé, sans rien ouvrir de force.',
        photo: photoVille('combs-la-ville', 'rue-clocher.jpg', 'Rue descendant vers le clocher carré de l’église, entre platanes et maisons anciennes, à Combs-la-Ville', 'Le **vieux bourg** : en hiver, on suit les tuyaux chauds, car c’est autour d’eux que l’insecte se regroupe.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Sommeville_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_4.jpg'),
      },
      {
        nom: 'La Fresnaye et les rues pavillonnaires, au grand tri de printemps',
        texte: 'Mars arrive, on ouvre enfin le garage. Près du **château de la Fresnaye**, comme dans les autres rues de maisons, le tri de printemps est l’occasion parfaite. Ce qui sort en pleine lumière se contrôle en un coup d’œil : vieux grille-pain, glacière, rallonges, jouets rangés dans un carton alimentaire. Nous conseillons de faire deux tas, ce qui part et ce qui revient, et de passer le second à la lampe. Un étui collé sous un rebord se voit bien mieux dehors.',
        photo: photoVille('combs-la-ville', 'fresnaye-2024-1.jpg', 'La façade principale du château de la Fresnaye à Combs-la-Ville, avec ses lucarnes et son toit d’ardoise', 'Le **château de la Fresnaye** : dans les rues voisines, le tri de mars est le meilleur contrôle anti-cafards de l’année.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Fresnaye_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'L’Yerres et la lisière de Sénart, les soirs d’été',
        texte: 'Fenêtres ouvertes, lampe allumée, dîner dehors : en juin, la maison laisse entrer un peu de tout. Près de l’**Yerres** ou de la **forêt de Sénart**, un insecte brun sur le carrelage n’est donc pas forcément un locataire de votre cuisine. Avant de vous inquiéter, comptez. Un seul, près d’une porte, puis plus rien pendant dix jours : c’est un visiteur. Trois dans la même semaine, derrière le réfrigérateur : là, nous venons voir.',
        photo: photoVille('combs-la-ville', 'yerres-1.jpg', 'La rivière Yerres à Combs-la-Ville, ses saules et la prairie de l’autre rive', 'L’**Yerres** en contrebas : l’été, on distingue l’insecte égaré de celui qui habite la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Yerres_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'La gare et ses alentours, à la rentrée',
        texte: 'La gare de **Combs-la-Ville - Quincy**, sur le RER D, voit les trajets reprendre à l’automne. C’est aussi un moment où l’on emménage. **993 ménages** de la commune sont installés depuis moins de deux ans. Dans un appartement que l’on découvre en septembre, une visite des placards vides vaut toutes les promesses de l’annonce. Regardez les charnières, le dessous de l’évier et la grille de ventilation avant d’y poser la première assiette.',
        photo: photoVille('combs-la-ville', 'gare.jpg', 'Le bâtiment de la gare de Combs-la-Ville-Quincy', 'La **gare de Combs-la-Ville - Quincy** : en septembre, les placards d’un nouveau logement se vérifient vides.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Combs_Ville_Quincy_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'Les halles et l’hypercentre, au moment des fêtes',
        texte: 'Fin décembre, un commerce de bouche travaille plus tard, commande davantage et empile les cartons où il peut. Du côté des **halles** et de la **place de l’An 2000**, nous recommandons une inspection courant novembre, avant le coup de feu. Arrière des vitrines froides, réserve, local à emballages : une heure de contrôle à froid évite une mauvaise surprise le 23. Les logements situés au-dessus d’un commerce y gagnent également.',
        photo: photoVille('combs-la-ville', 'halles-1.jpg', 'Les halles de Combs-la-Ville, leur pignon noir pointu et leurs panneaux cuivrés', 'Les **halles de Combs-la-Ville** : pour un commerçant, le contrôle utile est celui de novembre, avant les commandes de fête.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Halles_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Un cafard en toute saison ? Ce que l’on croise dans une maison de Combs-la-Ville, et ce que cela signifie',
    intro: 'La date à laquelle vous voyez l’insecte est un indice de plus. Associée à sa couleur et à la pièce, elle permet déjà de séparer la vraie blatte domestique du promeneur de jardin.',
    items: [
      {
        nom: 'Toute l’année dans la cuisine : la blatte germanique',
        texte: 'Le calendrier ne la concerne guère, puisqu’elle passe sa vie à l’intérieur. Brun clair, **13 à 16 mm**, deux bandes foncées sur l’avant du corps, elle suit la chaleur des appareils et l’eau des éviers. La voir en février n’a rien de surprenant : dehors il gèle, derrière le réfrigérateur il fait toujours doux. Le traitement se mène donc aussi bien en hiver.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : sans saison, pourvu que la pièce soit chauffée et l’évier humide.' },
      },
      {
        nom: 'Au sous-sol et près des bondes : la blatte orientale',
        texte: 'Corps noir ou brun très sombre, **18 à 29 mm**, reflet de vernis, démarche posée. Elle ne vole pas. Caves, égouts et canalisations sont ses lieux habituels. Dans une maison, un siphon de garage asséché après plusieurs semaines d’absence peut lui ouvrir le chemin. Le geste de septembre est donc simple : un seau d’eau dans chaque bonde ([en savoir plus sur le cafard noir](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : au retour des vacances, un siphon à sec mérite un seau d’eau et un coup de lampe.' },
      },
      {
        nom: 'Au fond d’un carton de printemps : l’étui à œufs',
        texte: 'Forme de petit sac à main, couleur caramel foncé, **6 mm** à peu près. On le découvre en triant : sous une anse, dans la gouttière d’un tiroir, au dos d’une horloge de cuisine. Vide et cassant, il date peut-être de plusieurs saisons. Lisse et plein, il appelle un contrôle du meuble voisin. Dans les deux cas, prenez-le en photo avec une règle.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** au bout de l’abdomen : le tri de printemps en révèle parfois une, oubliée sous un rebord.' },
      },
      {
        nom: 'Après une absence : les jeunes blattes',
        texte: 'Vous rentrez, vous allumez, et de minuscules insectes foncés s’éparpillent autour de la bouilloire. Longs d’environ **3 mm**, dépourvus d’ailes, ils sont nés pendant que la maison dormait. Leur présence groupée révèle une naissance récente et proche. Notre page [reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre) aide à ne pas les confondre avec de petits coléoptères.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : le comité d’accueil des retours de vacances, quand un étui a éclos entre-temps.' },
      },
    ],
  },
  local: {
    titre: 'L’année d’une maison à Combs-la-Ville face aux cafards, de janvier à décembre',
    paras: [
      '**De janvier à mars, la vie se resserre.** On cuisine davantage, on aère moins, le linge sèche dedans. La colonie se rapproche du chaud. Le garage, lui, devient peu accueillant : au-dessous de **15 °C**, les jeunes blattes germaniques n’atteignent plus l’âge adulte, selon l’université Rutgers. Le froid n’est pas un traitement pour la maison entière. La cuisine reste à vingt degrés, et c’est là que tout se joue.',
      '**D’avril à juin, on bouge les choses.** Vide-greniers, travaux, buanderie déplacée. À Combs-la-Ville, **4 129 résidences principales** ont été achevées entre 1971 et 1990, soit 44,1 % de celles construites avant 2021. Dans un logement de cette époque, une cuisine a pu être refaite, ou le sera un jour. Profitez du chantier : quand un meuble est décroché, photographiez le mur, repérez les trous, faites-les boucher le jour où l’artisan est là.',
      '**En juillet et en août, la maison se tait.** L’eau des siphons s’évapore, la gamelle du chat est restée pleine pour le voisin qui passe, un sac attend dans la cuisine. Avant de partir, trois minutes : poubelle vidée, évier essuyé, pièges datés. Et si un proche garde la maison, demandez-lui une photo du piège au bout d’une semaine. Cette image vous dira si le retour sera calme.',
      '**De septembre à décembre, tout rentre.** Cartables, sacs de sport, matériel de camping, commandes, cadeaux : c’est la période où l’on introduit le plus d’objets dans un foyer. **2 950 couples avec enfants** vivent dans la commune. Un coin de déballage dans l’entrée ou le garage évite bien des transferts vers la cuisine. En novembre, un nouveau tour de lampe ferme l’année.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Combs-la-Ville (77380) : un protocole en quatre rendez-vous avec la maison',
    etapes: [
      { t: 'L’appel : que s’est-il passé dernièrement ?', x: 'Retour de voyage, travaux, nouvel appareil, chauffage rallumé : racontez-nous le mois écoulé et envoyez une photo. Le tarif commence à **120 € TTC pour un T1 ou un T2**. Une maison, un grand appartement ou un commerce reçoit un devis gratuit après échange ([consulter les tarifs](/tarifs/cafards)).' },
      { t: 'La tournée : du sous-sol au dernier point d’eau', x: 'Le technicien monte avec les tuyaux. Garage, buanderie, cuisine, salle de bains, éventuelle kitchenette à l’étage. Il note la température des recoins autant que les traces, car une cachette froide et une cachette tiède n’ont pas le même intérêt pour l’insecte.' },
      { t: 'Le traitement : au plus près de la chaleur', x: 'Le **gel appât** se place contre les refuges, derrière les moteurs et dans les charnières. La **vapeur sèche** assainit joints et glissières. Un traitement par **insecticide professionnel** en pulvérisation étroite, réservé aux techniciens **Certibiocide**, s’ajoute dans une fissure ou un vide trop peuplé.' },
      { t: 'Le suivi : la saison d’après', x: 'Les contrôles inscrits au devis vérifient que les captures s’éteignent. Nous colmatons ensuite les passages et vous laissons un petit calendrier de surveillance. L’attestation est signée, la **garantie d’un an** couvre donc un cycle complet de saisons.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Combs-la-Ville (77380) : cinq exemples imaginés, un par moment de l’année',
    cas: [
      { t: 'Exemple de février : la chaudière et la cloison', x: 'Imaginons une famille qui voit des blattes uniquement près du radiateur de la cuisine. Le refuge est derrière le coffrage du tuyau, tiède jour et nuit. Une trappe est créée avec l’accord des propriétaires, l’appât déposé, la fente refermée au printemps. Les autres pièces n’ont reçu que des pièges.' },
      { t: 'Exemple de mai : le robot de cuisine du vide-grenier', x: 'Il a coûté trois fois rien et passe quinze jours sur le plan de travail. Des points noirs apparaissent sous son socle. L’appareil est isolé dans un sac, le meuble traité au gel. La famille garde le goût des brocantes, avec une nouvelle règle : les achats dorment une semaine au garage, sous surveillance.' },
      { t: 'Exemple d’août : le retour de trois semaines d’absence', x: 'Porte ouverte, lumière, une demi-douzaine de petites silhouettes filent sous le lave-vaisselle. On hésite à tout vaporiser à minuit. Une photo est envoyée, la nourriture reste au froid, le lave-vaisselle est ouvert le lendemain par le technicien. L’étui responsable se trouvait dans son isolant.' },
      { t: 'Exemple d’octobre : la chambre de l’étudiant', x: 'Il revient chaque vendredi avec son linge et une caisse de vaisselle. Des blattes se montrent chez les parents le mois suivant. On contrôle les deux adresses, pas seulement la maison. Les caisses sont vidées dans l’entrée, la buanderie traitée, et le propriétaire du studio reçoit un message daté.' },
      { t: 'Exemple de décembre : le traiteur et ses cartons', x: 'La réserve double de volume pour les fêtes et un insecte se promène entre deux palettes. On repousse le stock d’un mètre, on pose l’appât le long du mur libéré, on évacue les emballages deux fois par jour. Un contrôle est fixé en janvier, quand la réserve est redevenue lisible.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards dans une maison ou un appartement de Combs-la-Ville : qui paie, quelle que soit la saison ?',
    paras: [
      'Le cas le plus répandu ici est aussi le plus simple : **5 931 ménages**, soit 62,0 %, sont propriétaires de leur logement (Insee, 2023). Dans une maison, vous choisissez la date, le devis et l’étendue du traitement. Vous supportez aussi la dépense, ce qui rend intéressante une vérification précoce. Une cuisine prise à temps se traite plus simplement qu’un rez-de-chaussée complet.',
      'Les **3 502 ménages locataires**, dont 1 778 en logement HLM loué vide, s’appuient sur l’article 6 de la loi du 6 juillet 1989 : le bailleur fournit un logement décent et **exempt de toute infestation d’espèces nuisibles et parasites**. Prévenez-le par courrier ou message daté dès les premiers insectes, sans attendre la fin des congés. Faute d’accord, demandez conseil à l’**ADIL**, puis à un **conciliateur de justice**, qui cherche un terrain d’entente sans juger l’affaire.',
      'Dans une résidence, l’insecte aperçu au sous-sol, dans une gaine ou au local à bacs concerne le **syndic**. Le coût de la désinsectisation des parties communes entre dans les charges récupérables, d’après service-public.fr. Une idée utile : inscrire la question à l’assemblée générale de printemps, pour que le contrat soit prêt avant l’été ([rôles du bailleur, du locataire et du syndic](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'En quelle saison y a-t-il le plus de cafards dans une maison de Combs-la-Ville ?', a: 'La blatte germanique peut se maintenir toute l’année dans une pièce chauffée, il n’existe donc pas de mois sans vigilance. Ce qui change, c’est l’occasion de l’introduire ou de la remarquer : tri de printemps, retour de vacances, colis de fin d’année. Trois contrôles bien placés valent mieux qu’une inquiétude permanente.' },
    { q: 'Le froid de l’hiver va-t-il tuer les cafards de mon garage ?', a: 'N’y comptez pas. Sous 15 °C, les jeunes blattes germaniques ne deviennent plus adultes, d’après l’université Rutgers, mais la colonie peut s’être abritée près d’un moteur ou dans la cuisine. Un garage froid est un mauvais refuge, pas un traitement. Posez-y un piège et gardez l’essentiel de l’effort pour les pièces chauffées.' },
    { q: 'Nous partons trois semaines en août : que faire contre les blattes ?', a: 'Videz la poubelle, essuyez l’évier, fermez les aliments dans des boîtes, versez de l’eau dans les bondes peu utilisées. Posez un piège sous l’évier et un autre derrière le réfrigérateur, avec la date. Au retour, regardez-les avant de défaire les valises. S’ils sont vides, vous pouvez souffler.' },
    { q: 'La forêt de Sénart envoie-t-elle des cafards dans les maisons ?', a: 'La blatte des cuisines ne vient pas de la forêt, elle vit dans les bâtiments. Des insectes de lisière, en revanche, peuvent entrer par une fenêtre éclairée les soirs doux. Ils ne s’installent pas dans vos placards. Avant de demander un traitement, comparez avec les [insectes confondus avec un cafard](/blog/insectes-qui-ressemblent-aux-cafards).' },
    { q: 'J’habite près de l’Yerres et je vois des bêtes noires dans la buanderie, que faire ?', a: 'Photographiez-en une à côté d’une pièce de monnaie. S’il s’agit d’une blatte orientale, c’est votre évacuation qui nous intéresse, pas la rivière : bonde, siphon, passage de tuyau, bas de porte. Remettez de l’eau dans le siphon, posez un piège contre le mur, puis envoyez-nous le résultat.' },
    { q: 'Combien coûte le traitement d’une maison contre les cafards à Combs-la-Ville ?', a: 'Nous établissons un devis gratuit, car deux maisons de même surface n’ont ni les mêmes points d’eau ni la même infestation. Le seul prix de départ affiché est de **120 € TTC, pour un T1 ou un T2**. Les critères de calcul sont présentés sur la page [tarifs du traitement des cafards](/tarifs/cafards).' },
    { q: 'Je trie le garage au printemps : comment repérer une ancienne présence de cafards ?', a: 'Cherchez trois choses : de petits grains noirs, des enveloppes brunes translucides et des étuis striés de quelques millimètres. Regardez les cartons par en dessous, les moteurs d’appareils et les glissières. Si tout est sec et poussiéreux, l’histoire est peut-être ancienne. Un piège posé quinze jours le confirmera.' },
    { q: 'Mon enfant étudiant ramène ses affaires chaque week-end : peut-il transporter des cafards ?', a: 'Oui, un insecte peut voyager dans une caisse de cuisine, un petit appareil ou un sac resté ouvert. Le linge propre pose moins de questions. Videz les caisses dans l’entrée, secouez-les dehors et gardez la bouilloire de l’étudiant hors de votre cuisine tant que son logement n’est pas sain.' },
    { q: 'Ma cuisine a été posée dans les années 1980, faut-il la remplacer ?', a: 'Pas à cause des blattes. Un meuble ancien se traite très bien, par ses charnières, ses fonds et ses passages de tuyaux. En revanche, si un remplacement est déjà prévu, prévenez-nous avant : traiter puis reboucher pendant que le mur est nu donne un meilleur résultat que l’inverse.' },
    { q: 'Le chauffage au sol ou les tuyaux chauds attirent-ils les blattes ?', a: 'Une source tiède peut leur plaire, à condition d’être proche d’une cachette et de l’eau. Un plancher uniformément chaud les retient moins qu’un moteur ou une gaine étroite. Notre inspection repère les fentes autour des collecteurs et des tuyaux, sans démonter l’installation.' },
    { q: 'Une chambre d’amis est-elle concernée si la cuisine est infestée ?', a: 'Rarement au début. Elle le devient si l’on y mange, si un petit réfrigérateur y tourne ou si une salle d’eau l’avoisine. Contrôlez-la avant de recevoir. En cas de rencontre nocturne, nos explications sur le [cafard dans la chambre](/blog/cafard-dans-la-chambre) vous éviteront de retourner le matelas pour rien.' },
    { q: 'Puis-je faire traiter pendant mes vacances, sans être présent ?', a: 'C’est à étudier au cas par cas, avec une personne de confiance sur place. Le technicien doit accéder à la cuisine, aux points d’eau et au garage, puis montrer l’emplacement des appâts. Nous préférons vous rencontrer au moins une fois. Une visite la veille du départ ou en soirée est possible.' },
    { q: 'Je loue un appartement près de la gare et l’état des lieux est dans trois jours : que contrôler ?', a: 'Ouvrez le meuble évier, tirez un tiroir jusqu’au bout, éclairez la grille de ventilation et l’arrière de la plaque si elle est accessible. Faites inscrire toute trace suspecte sur l’état des lieux, avec photo. Le bailleur doit remettre un logement exempt de nuisibles ; une mention écrite facilite la suite.' },
    { q: 'Une résidence récente de Combs-la-Ville peut-elle avoir des cafards ?', a: 'Oui. **1 928 résidences principales** de la commune datent de 2006 à 2020 et l’âge du bâtiment ne protège pas. Un déménagement, un colis ou une gaine commune peuvent introduire l’insecte. L’avantage du récent, c’est que les plans existent : demandez au syndic le tracé des colonnes.' },
    { q: 'Le traitement gêne-t-il mon chien, qui dort dans la buanderie ?', a: 'Installez son panier ailleurs avant notre arrivée et dites-nous où il mange. Les appâts, qui sont des biocides, sont placés hors de sa portée, en fente ou en boîte. Si une zone est pulvérisée, il n’y retournera qu’après le délai donné par le technicien. Retirez la gamelle la nuit.' },
    { q: 'Combien de temps surveiller après la dernière blatte vue ?', a: 'Au moins le temps d’un cycle d’éclosion, environ un mois, et de préférence un peu plus. L’effet du gel se juge à partir d’une semaine, mais un étui caché peut encore s’ouvrir plus tard. Laissez un piège jusqu’à la saison suivante : il ne coûte presque rien et il parle pour vous.' },
    { q: 'Une fuite sous l’évier peut-elle être la cause des cafards ?', a: 'Elle ne les fait pas apparaître, elle les aide à rester. De l’eau à disposition, un bois humide, un placard peu ouvert : les conditions sont bonnes. Réparez la fuite, séchez le fond du meuble, puis contrôlez les tuyaux. Notre dossier [salle de bain, canalisations et cafards](/blog/cafards-salle-de-bain-canalisations) complète ces conseils.' },
    { q: 'Nous recevons vingt personnes samedi et je viens de voir un cafard : est-ce une urgence ?', a: 'Pour vous, sans doute. Appelez le **07 68 07 72 19** et donnez la date du repas. Un seul insecte ne justifie pas forcément une **urgence**, plusieurs autour des aliments, oui. D’ici là, rangez les plats au froid, videz la poubelle et n’utilisez pas de bombe sur le plan de travail.' },
    { q: 'Intervenez-vous dans les communes proches de Combs-la-Ville ?', a: 'Oui, à Quincy-sous-Sénart, Varennes-Jarcy, Brie-Comte-Robert, Lieusaint, Moissy-Cramayel et Tigery, sur simple appel. Un peu plus loin, [Savigny-le-Temple](/cafards/savigny-le-temple) et [Mandres-les-Roses](/cafards/mandres-les-roses) ont chacune leur page cafards, et le département est réuni sur [cafards dans la Seine-et-Marne](/cafards/seine-et-marne).' },
    { q: 'Comment préparer un appel efficace ?', a: 'Ayez sous les yeux la date de la première observation, la pièce, et ce qui a changé dans la maison depuis deux mois. Envoyez une photo par WhatsApp au **07 68 07 72 19**, même prise dans la précipitation. Nous vous dirons s’il faut agir, attendre un relevé de piège, ou ne rien faire.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_COMBS,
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
      titre: 'Cafards à Combs-la-Ville (77380) : le pense-bête à garder toute l’année',
      points: [
        '**Hiver** : contrôler autour des moteurs, du ballon et des tuyaux chauds.',
        '**Printemps** : trier le garage dehors, lampe en main.',
        '**Été** : eau dans les bondes, poubelle vide, pièges datés avant le départ.',
        '**Automne** : déballer dans l’entrée, vérifier les placards d’un nouveau logement.',
        '**En cas de doute** : une photo, un comptage sur dix jours, aucun aérosol.',
        '**Prix** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour une maison ([tarifs des cafards](/tarifs/cafards)).',
        '**Garantie** : un an, soit quatre saisons complètes.',
      ],
    },
    barometre: 'Aucune courbe des cafards mois par mois n’est disponible pour Combs-la-Ville, et nous n’en dessinerons pas une fausse. Notre calendrier s’appuie sur la vie d’une maison et sur des repères scientifiques publiés par des universités. Les nombres de logements, de familles et d’emménagements sont ceux de l’Insee.',
    interventionNote: 'Un joint soulevé en hiver, un moteur d’appareil ouvert au printemps : les clichés ci-dessous proviennent de nos interventions dans la région. Ils montrent des lieux ordinaires. Le déroulé technique complet vous attend sur [désinsectisation des cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Gel, vapeur, pièges : adapter le traitement des cafards à la saison et à la pièce',
      intro: 'La température, l’occupation de la maison et l’humidité changent la donne au fil des mois. Voici comment nous réglons nos cinq outils dans un logement de Combs-la-Ville.',
      items: [
        { t: 'Maison chauffée et habitée : le gel', x: 'Les insectes sont actifs et se nourrissent, l’appât est consommé. L’université de Californie le juge plus efficace que les pulvérisations. Il se pose sans déranger la vie de la famille, à condition de ne pas nettoyer les points signalés.' },
        { t: 'Cuisine humide ou grasse : la vapeur', x: 'Elle décolle, chauffe et tue sur place insectes et étuis. Utile avant l’appât, quand des dépôts occupent les glissières. En hiver, nous aérons un court moment après son passage pour ne pas laisser d’eau dans les meubles.' },
        { t: 'Départ en vacances : les pièges', x: 'Aucun appât miracle ne garde une maison vide. Deux ou trois plaques datées racontent en revanche ce qui s’est passé en votre absence. Photographiez-les en rentrant, avant de les jeter.' },
        { t: 'Garage, gaine, dessous d’escalier : la pulvérisation', x: 'Dans un volume peu occupé et fermé, une application étroite d’insecticide professionnel atteint les fissures. Le technicien vérifie d’abord que des insectes y vivent, puis vous donne l’heure de réouverture.' },
        { t: 'Travaux prévus : le colmatage', x: 'Le mur est à nu, l’artisan est là : c’est le moment de fermer autour des tuyaux. Hors chantier, nous le faisons après la dernière capture, avec un mortier ou un joint choisi selon le support.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous appeler pour des cafards à Combs-la-Ville, en janvier comme en août',
      items: [
        { t: 'Le même prix toute l’année', x: 'Ni majoration d’été, ni supplément du dimanche, ni tarif de fêtes. Le devis dit tout.' },
        { t: 'Un œil sur la maison entière', x: 'Garage, buanderie, étage : nous vérifions large, puis nous traitons étroit.' },
        { t: 'Des conseils datés', x: 'Vous repartez avec trois ou quatre rendez-vous de contrôle à noter dans votre agenda, pas avec une liste interminable.' },
        { t: 'Des applicateurs titulaires du Certibiocide', x: 'La certification encadre l’achat et l’usage des produits professionnels. Elle est exigée, nous l’avons.' },
        { t: 'Un avis gratuit avant de se déplacer', x: 'Si votre photo montre un insecte du jardin, nous vous le dirons et l’affaire s’arrêtera là.' },
        { t: 'Un suivi pour les bâtiments partagés', x: 'Syndics et bailleurs reçoivent un relevé par entrée, facile à joindre à un ordre du jour.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Combs-la-Ville : garder la maison telle que les cafards la connaissent',
      faire: [
        'Laisser le **chauffage** à son réglage habituel : un froid soudain déplacerait les insectes.',
        'Écrire la **date** et la **pièce** de chaque observation.',
        'Dégager l’accès à la **buanderie** et au ballon d’eau chaude.',
        'Mettre à part les **objets arrivés** depuis deux mois.',
        'Verser de l’eau dans les **siphons** du garage et du sous-sol.',
      ],
      eviter: [
        'Ouvrir toutes les fenêtres en plein hiver pour les **faire geler**.',
        'Ranger le **bric-à-brac du garage** dans les chambres.',
        'Emporter la **cafetière suspecte** en location de vacances.',
        'Verser de l’**eau bouillante** dans un appareil ou derrière une prise.',
        'Repeindre la **buanderie** avant l’inspection.',
      ],
      note: 'La bête aperçue était grande et noire ? Commencez par lire [cafard noir : que faire dans une maison](/blog/cafard-noir-maison), puis descendez voir vos bondes.',
    },
    tarifsIntro: 'Un appartement de deux pièces près de la gare n’occupe pas un technicien comme une maison de six pièces avec garage et sous-sol. Nous regardons les zones réellement concernées avant de fixer un prix, et nous retirons du devis gratuit celles qui n’ont pas besoin de traitement. Demandez-le avant l’été ou avant les fêtes, vous choisirez plus facilement votre créneau.',
    garantie: {
      titre: 'Une garantie de quatre saisons contre le retour des cafards à Combs-la-Ville',
      paras: [
        'Pourquoi **un an** ? Parce qu’une maison révèle ses défauts au fil des mois : le chauffage, les absences, les arrivées d’objets. Si une blatte se montre dans une zone traitée avant la date anniversaire, vous nous écrivez, photo à l’appui. Nous reprenons le dossier, cherchons ce qui a permis le retour et complétons le traitement.',
        'Notez simplement les grands événements : cuisine refaite, chambre louée, appareil récupéré, dégât des eaux. Ces quelques lignes nous évitent de confondre un reste d’ancienne colonie avec une arrivée toute neuve. L’attestation, elle, se range avec les factures d’entretien de la maison. Elle peut aussi rassurer un futur acheteur.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants, hôtels et bureaux de Combs-la-Ville : un calendrier anti-cafards calé sur votre activité',
      intro: 'Chaque métier a son mois chargé et son mois creux. Le règlement (CE) 852/2004 impose aux entreprises alimentaires des procédures contre les nuisibles : autant programmer les contrôles quand ils dérangent le moins.',
      items: [
        { t: 'Commerces de bouche', x: 'Un passage avant les fêtes, un autre avant l’été. Vitrines, chambre froide, emballages, et une fiche de relevé affichée près du poste d’hygiène.' },
        { t: 'Restaurants et cantines', x: 'Le grand contrôle a lieu pendant la fermeture annuelle, les vérifications courtes pendant le service d’hiver ([préparer un plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Hôtels et foyers', x: 'Rotation des pièces à contrôler, étage après étage, afin qu’aucune ne reste une année sans être ouverte.' },
        { t: 'Ehpad et bureaux', x: 'Un planning validé par la direction, des techniques choisies selon les occupants, une salle de pause surveillée même pendant les ponts.' },
      ],
    },
    prevention: {
      titre: 'Cinq rendez-vous à inscrire au calendrier pour éviter les cafards à Combs-la-Ville',
      items: [
        { t: 'Le premier dimanche de février', x: 'On éloigne le réfrigérateur du mur, on dépoussière la grille, on regarde avec une lampe. Dix minutes.' },
        { t: 'Le week-end de rangement d’avril', x: 'Les cartons alimentaires du garage cèdent la place à des bacs en plastique fermés.' },
        { t: 'La veille du grand départ', x: 'Bondes remplies, évier sec, pièges datés, poubelle dehors. La liste tient sur un aimant.' },
        { t: 'La semaine de la rentrée', x: 'Sacs de sport et boîtes à goûter vidés, coin de déballage remis en service.' },
        { t: 'Le dernier samedi de novembre', x: 'Inspection des réserves avant les courses de fête, et remplacement du piège de l’évier.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Combs-la-Ville (77380) : retour de congé, naissance, réveillon',
      paras: [
        'Certaines dates ne se déplacent pas. Un bébé rentre de la maternité, vingt couverts sont prévus, la boutique ouvre demain. Pour une **urgence** de ce genre, appelez le **07 68 07 72 19** en commençant par la date qui vous inquiète. Protégez la nourriture, éloignez le berceau du mur de cuisine et gardez un insecte dans un bocal fermé.',
        'L’**exterminateur** s’occupe d’abord de la pièce qui doit servir, puis organise le reste autour de votre événement. Mieux vaut un traitement complet de la cuisine avant samedi, et celui du garage la semaine suivante, que deux moitiés de travail. La ligne est ouverte tous les jours, y compris pendant les vacances scolaires.',
      ],
    },
    mairieNote: 'La commune ne traite pas les cafards d’un pavillon ou d’un appartement privé, été comme hiver. Propriétaire, vous mandatez un professionnel ; locataire, vous écrivez au **bailleur** ; en résidence, vous alertez aussi le **syndic**. La mairie de Combs-la-Ville peut recevoir un signalement si l’hygiène d’un immeuble pose un problème durable.',
  },
}

export default fiche
