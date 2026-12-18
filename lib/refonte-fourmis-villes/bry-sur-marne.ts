// Fourmis à Bry-sur-Marne : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/bry-sur-marne.txt (extrait Wikipédia).
// Voisines : Le Perreux-sur-Marne (ouest), Noisy-le-Grand (nord, pas de page fourmis : cité sans lien), Villiers-sur-Marne (est)
// et Champigny-sur-Marne (sud), d’après la localisation donnée par l’extrait Wikipédia de Bry.
// Photos : aucune de celles déjà prises par les pages cafards et souris de Bry (vérifié le 18/12).
// Écartés par prudence : studios (société nommée, emplacement non précisé par l’extrait), hôpital privé (groupe nommé),
// immeubles « près de la gare du RER A » et quais nommés (seulement dans notre ancienne page).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94015', 'Bry-sur-Marne')
const WIKI_VILLE = wiki('Bry-sur-Marne', 'Marne et îles, communes voisines, port et bac du Moyen Âge, église de 1130, diorama, lotissements de 1859 à 1899, mairie de 1866, logement et propriétaires en 2020, INA, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'À Bry-sur-Marne, la rivière ferme la commune au nord et à l’ouest, et deux îles boisées lui appartiennent. Sur les coteaux lotis depuis 1859, une habitation sur trois environ est une maison avec terrain. Colonne brune venue du gazon, fourmi blonde minuscule en étage, ouvrière géante sous une véranda : avant tout produit, nous mettons un nom sur l’espèce, puis nous remontons sa route jusqu’au nid.',
  societe: {
    titre: 'Société de désinsectisation à Bry-sur-Marne (94360) : la chasse aux fourmis, des îles aux coteaux',
    paras: [
      'Bry-sur-Marne loge **18 503 habitants** sur **3,34 km²**, soit **5 546 habitants au km²** (Insee, via geo.api.gouv.fr). L’extrait Wikipédia rappelle que la Marne borde son territoire **au nord et à l’ouest**, et que l’**île d’Amour** comme l’**île du Moulin** sont bryardes. Village agricole jusqu’au milieu du XIXe siècle, la commune a basculé vers le résidentiel quand les héritiers de la châtelaine ont découpé en parcelles l’ancien domaine seigneurial, en 1859. Ce passé se lit encore en 2020 : **35,3 %** des logements sont des maisons individuelles, **61,6 %** des appartements.',
      'Côté fourmis, ce partage dessine deux familles de problèmes. Autour des pavillons, pelouses, dallages, murs de clôture, appentis et vérandas offrent à une colonie de quoi s’enterrer ou creuser. Dans les immeubles chauffés, cloisons et gaines abritent des espèces actives douze mois sur douze. Sur le carrelage ne passent que des fourrageuses ; la reine, cachée, pond sans relâche. Notre **société de désinsectisation** prend donc le contre-pied de la bombe insecticide : comprendre d’où viennent les fourmis avant tout traitement.',
      'Nos techniciens partent de **Saint-Maurice** et passent à Bry chaque jour, y compris le soir et pendant le week-end. Dans la commune, ils prennent aussi en charge les [blattes](/cafards/bry-sur-marne), les [acariens](/acariens/bry-sur-marne), les [processionnaires du pin et du chêne](/chenilles-processionnaires/bry-sur-marne), les [frelons](/destruction-nid-frelon/bry-sur-marne) et les rongeurs ([notre dératisation à Bry](/deratisation/bry-sur-marne)).',
    ],
  },
  chiffres: [
    { valeur: '64,4 %', texte: 'des Bryards occupaient en 2020 un logement dont ils étaient propriétaires, d’après Wikipédia. Dans ces foyers, c’est l’occupant lui-même qui décide du traitement et le règle.', source: WIKI_VILLE },
    { valeur: '5 000 à 15 000', texte: 'fourmis noires des jardins forment une seule colonie, l’effectif variant avec la saison. Écraser la trentaine qui traverse l’évier ne change rien : tant que la reine pond, les rangs se reforment.', source: WIKI_LASIUS },
    { valeur: '19 mm', texte: 'environ pour la reine charpentière, quand ses ouvrières vont de 7 à 15 mm. Une fourmi ailée de cette carrure dans une maison, au printemps, invite à inspecter les bois humides.', source: WIKI_CAMPONOTUS },
    { valeur: '5 à 10 jours', texte: 'après la pose d’un appât, la population de fourmis chute nettement, observe l’université de Californie. Éteindre la colonie peut encore réclamer plusieurs semaines : le gel a besoin de temps pour circuler.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Bry-sur-Marne : île boisée, rives, mairie, cimetière et chemin clos',
    intro: 'Selon Wikipédia, les Bryards ont longtemps vécu serrés autour de la mairie, de l’église et du pont, avec deux hameaux à l’écart : la Garenne au nord-est, les rives et les îles au sud-ouest. Voici cinq lieux photographiés dans la commune, et ce que chacun enseigne sur les fourmis.',
    zones: [
      {
        nom: 'L’île d’Amour, un bouquet d’arbres au milieu de la rivière',
        texte: 'Vue de l’aval, l’**île d’Amour** ressemble à un massif compact de résineux et de feuillus posé sur l’eau. Branches tombées, souches, litière qui ne sèche jamais : c’est le cadre type où la charpentière trouve du bois mort et mouillé à évider, et où la fourmi noire des jardins enterre ses fourmilières. Sur l’île, ces insectes recyclent la matière morte, rien de plus. En modèle réduit, le même assemblage existe au fond d’un jardin : pile de bûches posée au sol, piquet pourri, vieille souche, à tenir loin des murs.',
        photo: photoVille('bry-sur-marne', 'ile-d-amour-aval.jpg', 'Massif serré de conifères et de feuillus couvrant l’île d’Amour, sur la Marne, photographié depuis l’aval', 'L’**île d’Amour**, vue de l’aval : souches et bois mort humide, le décor où savoir reconnaître la charpentière.', 'Phg94', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bry-sur-Marne_Ile_d%27amour_aval.jpg'),
      },
      {
        nom: 'Les rives boisées, vues depuis le viaduc',
        texte: 'Photographiée depuis un **viaduc**, la Marne file entre deux rideaux d’arbres. Wikipédia rapporte que le lotissement de 1859, contemporain du chantier du viaduc de Nogent-sur-Marne, a fait passer Bry des champs aux villas. Près de l’eau, les bois les plus bas d’une maison (seuil, lambourde, poteau de véranda, pied d’escalier extérieur) sèchent mal. Or un bois mouillé ou abîmé est la seule condition dont la charpentière ait besoin pour creuser. C’est là que notre inspection commence, chez les riverains.',
        photo: photoVille('bry-sur-marne', 'marne-depuis-le-viaduc.jpg', 'La Marne coulant entre deux rives couvertes d’arbres, photographiée depuis le viaduc', 'La **Marne vue du viaduc** : près des rives, les bois bas des maisons sèchent mal, ce que recherche la charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Marne_vue_depuis_Viaduc_Neuilly_Plaisance_-_Bry-sur-Marne_(FR94)_-_2021-10-04_-_1.jpg'),
      },
      {
        nom: 'L’hôtel de ville de 1866 et les bâtiments chauffés',
        texte: 'Bâtie en **1866**, agrandie en **1901**, la **mairie** fait face à l’hôtel de Malestroit, au cœur du vieux bourg né au Moyen Âge autour d’un port, d’un bac et d’une église élevée en **1130**. Nous la citons pour le type de bâtiment qu’elle représente, sans rien affirmer sur ce qui s’y trouve : un édifice public chauffé tout l’hiver, comme les écoles, les gymnases ou les résidences. Dans ce genre de lieu, l’espèce à savoir identifier est la pharaon, fourmi jaune pâle de deux millimètres qui vit à l’abri des cloisons chauffées et que les sprays ne délogent pas.',
        photo: photoVille('bry-sur-marne', 'hotel-de-ville.jpg', 'Façade de l’hôtel de ville de Bry-sur-Marne vue depuis la rue', 'L’**hôtel de ville** de 1866 : dans les bâtiments chauffés en continu, c’est la fourmi pharaon qu’il faut savoir reconnaître.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Bry-sur-Marne_(FR94)_-_2022-02-13_-_7.jpg'),
      },
      {
        nom: 'Le cimetière : gravier, haies et conifères en colonne',
        texte: 'Dans l’allée centrale du **cimetière**, des conifères taillés en colonne encadrent un chemin gravillonné. Gravier tassé, bordures, terre sèche au pied des arbres : la fourmi des gazons y creuse ses galeries et repousse en surface de petits grains de sable, la fourmi noire des jardins s’installe au pied des troncs. L’université du Kentucky rappelle qu’en extérieur ces colonies aèrent le sol et recyclent les débris. Dans votre jardin, la même allée ne devient un souci que si elle mène à une porte-fenêtre mal jointe.',
        photo: photoVille('bry-sur-marne', 'cimetiere-allee.jpg', 'Allée gravillonnée bordée de conifères taillés en colonne dans le cimetière de Bry-sur-Marne', 'L’**allée du cimetière** : sous le gravier, la fourmi des gazons ; au pied des conifères, la fourmi noire des jardins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cimeti%C3%A8re_Bry_Marne_1.jpg'),
      },
      {
        nom: 'Le chemin de la Montagne, entre murs anciens et jardins clos',
        texte: 'Le **chemin de la Montagne** se faufile entre des murs de clôture derrière lesquels poussent des jardins. Les pierres et leurs joints vieillis gardent la chaleur du soleil, ce qui plaît à la fourmi noire ; au pied du mur, la terre reste fraîche et accueille son couvain. Si ce mur porte une maison, une lézarde de soubassement peut lui ouvrir une cave ou une cuisine. Notre technicien longe alors la maçonnerie derrière les ouvrières pour repérer le point de passage, puis explique comment le refermer une fois l’appât consommé.',
        photo: photoVille('bry-sur-marne', 'chemin-de-la-montagne.jpg', 'Chemin étroit bordé de murs de pierre derrière lesquels s’étendent des jardins, à Bry-sur-Marne', 'Le **chemin de la Montagne** et ses murs : la colonne longe la pierre jusqu’à la première lézarde qui mène à l’intérieur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Montagne_-_Bry-sur-Marne_(FR94)_-_2021-05-07_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Bry-sur-Marne : quatre profils à comparer avant tout traitement',
    intro: 'Chaque espèce a ses goûts, et un appât choisi au hasard risque d’être boudé. Posez une pièce de monnaie près de la fourmi, prenez une photo nette et comparez-la aux quatre fiches qui suivent.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Couleur brun sombre, entre **3 et 5 mm**. Une seule fourmilière rassemble de **5 000 à 15 000** individus, l’effectif changeant au fil des mois. Sa reine dure en moyenne **une vingtaine d’années** ; le record en élevage atteint **28 ans et 8 mois**. Elle s’enterre dans les pelouses, les massifs, les joints de dallage et le pied des haies, et trace des colonnes jusqu’au sucre. Pour une maison bryarde avec jardin, c’est l’hypothèse de départ.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins**, hôte des potagers des coteaux et des terrasses proches de la Marne.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Blonde, presque translucide, de **1,5 à 2,5 mm** : sur un carrelage beige, on la devine plus qu’on ne la voit. Le jardin ne l’intéresse pas. Elle passe ses quatre saisons dans les **bâtiments chauffés** (immeubles, hôpitaux, résidences), logée dans les doublages, sous les plinthes, le long des tuyaux. Ses nids sont multiples et éparpillés dans les murs : la vaporisation les manque tous, seul un gel déposé dans chaque logement atteint l’ensemble.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : en immeuble, à Bry, une file blonde qui tient tout l’hiver mérite une photo et un avis.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La plus imposante des quatre : ses ouvrières mesurent entre **7 et 15 mm**, sa reine frôle **19 mm**. Elle ne se nourrit pas de bois ; elle l’évide pour s’y loger, à condition qu’il soit **mouillé ou déjà dégradé**. Les ailés quittent le nid principalement en **mai-juin**, plus rarement jusqu’en août. Un petit cône de copeaux fins sous un seuil, une poutre ou un poteau, avec de grosses ouvrières noires autour, la trahit.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sa présence dans une maison ancienne du vieux Bry indique un bois qui a pris l’humidité.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Menue et **brun foncé**, elle vit sous les pelouses, les **dalles** et les **pavés**. Ses galeries filent sous les allées ; à chaque sortie, un minuscule tas de sable marque l’endroit, entre deux joints. Tant qu’elle reste au jardin, laissez-la ; elle ne devient l’affaire d’un technicien que lorsqu’elle se glisse sous une porte-fenêtre ou dans une véranda.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : allées gravillonnées et dallages des jardins bryards trahissent ses galeries par de minuscules dunes.' },
      },
    ],
  },
  local: {
    titre: 'Bry-sur-Marne et ses fourmis : maisons centenaires, rives humides, hiver froid',
    paras: [
      'Le bâti ancien pèse lourd. Après le découpage de 1859, Wikipédia cite trois autres lotissements : La Pépinière (**1892**), le parc du château (**1896**) et la Garenne (**1899**), habités d’abord en villégiature par des Parisiens aisés venus chercher les coteaux et la rivière. Un siècle de travaux plus tard, extensions, planchers repris et vérandas rapportées multiplient les jonctions où une colonne peut se glisser.',
      'La rivière entretient l’humidité des rives et des deux îles, et l’université du Kentucky rappelle que la charpentière ne s’installe que dans un bois humide ou abîmé. Après le traitement, nous signalons ce qui doit sécher ou être changé, sinon la colonie suivante retrouvera le même gîte.',
      'Météo-France range Bry dans le climat **océanique altéré** : hivers froids, printemps peu pluvieux. Les fourmilières des jardins s’engourdissent l’hiver ; un appartement chauffé ne connaît pas cette trêve. Une colonne active en plein janvier, à l’étage, loin de toute terre, désigne une espèce qui habite le bâtiment, pas une fourmi montée du jardin. Le cycle complet est expliqué dans notre article sur [le mode de vie et la reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
      'Au potager, sous la haie, dans un massif de vivaces, les fourmis de plein air rendent service : elles retournent la terre et recyclent les débris, souligne l’université du Kentucky, pour qui un traitement anti-fourmis ne se justifie que si elles s’introduisent dans la maison ou causent des dégâts. Prévention gratuite, préconisée aussi par l’université de Californie : une bande dégagée au pied de la façade, sans paillis ni bac à fleurs ni branche contre le mur.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Bry-sur-Marne (94360) : comment se déroule notre intervention',
    etapes: [
      { t: 'Avant de venir : la photo', x: 'Envoyez-nous deux clichés, l’un de la fourmi posée près d’une pièce, l’autre de l’endroit où elle circule. Cela suffit en général à trancher entre fourmi des jardins, pharaon, charpentière ou fourmi des gazons. Vous connaissez alors le prix : à partir de **120 € TTC** pour un appartement, sur devis gratuit pour une maison, un jardin ou un local ([nos tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Sur place : suivre les ouvrières', x: 'Le technicien remonte le va-et-vient jusqu’à la brèche : lézarde au bas d’un mur, joint de seuil, plinthe décollée, passage de canalisation, coffre de volet roulant. Dehors, il fouille pied des façades, dessous des dalles, massifs et bois de terrasse pour localiser la fourmilière.' },
      { t: 'Le cœur du travail : l’appât', x: 'Des gouttes de **gel appât professionnel, retenu en fonction de l’espèce**, sont déposées le long du trajet. Les fourrageuses s’en chargent, le rapportent et le distribuent aux larves et à la reine. Lorsque la fourmilière est accessible, dans une boiserie ou sous un dallage, elle reçoit en plus un traitement localisé. Toute l’équipe est certifiée **Certibiocide**.' },
      { t: 'Après : boucher, revenir, garantir', x: 'Les accès repérés sont refermés ou notés pour être repris. Une différence se voit en général sous **48 h** ; l’élimination de la colonie, elle, peut prendre plusieurs semaines. Un contrôle est prévu, avec un deuxième passage si besoin. La **garantie** porte sur un an, et une attestation peut être remise à votre bailleur, à votre syndic ou à un inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Bry-sur-Marne (94360) : cinq scènes de la vie bryarde',
    cas: [
      { t: 'Le goûter des fourmis, côté jardin', x: 'Dans une maison des coteaux, une procession brune file chaque après-midi vers la corbeille à fruits. La fourmilière est sous la terrasse ou dans la plate-bande collée au mur. Traitement au gel sur le parcours et au seuil, joint repris, jardinière-passerelle désignée.' },
      { t: 'Une poudre claire sous la marche du perron', x: 'À deux pas de la Marne, une marche en bois ou le seuil d’une véranda laisse échapper une fine poussière, et de grandes ouvrières noires rôdent autour. Des charpentières ont évidé un bois gorgé d’eau. Nous traitons les galeries et remontons à la source de l’humidité (gouttière, condensation, bois posé sur la terre).' },
      { t: 'Des fourmis blondes en étage, été comme hiver', x: 'Autour du lavabo, d’une prise ou d’un radiateur, de minuscules fourmis pâles reviennent malgré chaque coup de spray. Tout évoque la pharaon. Le traitement se fait au gel, sans aucune pulvérisation, et nous rédigeons une note destinée au syndic au cas où les voisins seraient touchés eux aussi.' },
      { t: 'Une sortie d’ailés derrière la bibliothèque', x: 'Un matin de mai, des fourmis ailées surgissent de derrière un meuble, et le manège recommence les jours suivants. La colonie est dans la maison (plancher, doublage, cadre de porte) : nous localisons la cavité et y appliquons le traitement.' },
      { t: 'Du sable entre les pavés de l’allée', x: 'De petits cratères de sable apparaissent entre les pavés et quelques fourmis courent sur la table de jardin : une colonie de fourmis des gazons occupe le dessous. Dehors, elle ne mérite aucun produit. Si elle s’aventure sous la porte, nous posons le gel contre le seuil et refermons les joints, sans arroser l’allée d’insecticide.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Bry-sur-Marne : qui paie la note, du propriétaire au syndic ?',
    paras: [
      'Près de deux habitants sur trois sont propriétaires de leur logement à Bry. Pour eux, pas de débat : la maison vous appartient, vous décidez du traitement et vous le réglez. Gardez précieusement l’attestation remise en fin d’intervention, avec l’espèce, les pièces traitées et les accès refermés ; elle servira lors d’une vente ou d’une mise en location.',
      'Pour un logement loué, la loi du 6 juillet 1989 (article 6) exige du bailleur un logement **décent**, notion qui inclut l’absence d’animaux nuisibles et de parasites selon service-public.fr. Une infestation antérieure à votre emménagement, ou favorisée par une faiblesse du bâti (bois pourri, joints béants, lézarde), est en principe à la charge du **propriétaire** : prévenez-le par courrier ou par e-mail, photos datées à l’appui. Une colonie apparue plus tard et cantonnée à votre cuisine relève en général de l’entretien courant, donc de vous.',
      'Dans un immeuble, si les fourmis se montrent chez plusieurs voisins ou sortent des parties communes, le **syndic** doit organiser un traitement collectif ; la part consacrée aux parties communes peut être récupérée dans les charges locatives. Un commerce de bouche, lui, doit pouvoir prouver qu’il tient les nuisibles à distance. Le détail des cas figure dans notre article [qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour se débarrasser des fourmis dans un appartement à Bry-sur-Marne ?', a: 'Le tarif part de **120 € TTC** pour un appartement. Maison, jardin, local commercial ou immeuble : devis sans frais d’après vos photos ([grille tarifaire](/tarifs/fourmis)).' },
    { q: 'Je vis près des îles : la Marne amène-t-elle les fourmis jusqu’à chez moi ?', a: 'La rivière ne transporte pas les fourmis, mais l’humidité qu’elle entretient compte pour la charpentière, qui n’attaque que le bois **mouillé ou abîmé**. Passez en revue seuils, marches, poteaux de clôture et cabanons.' },
    { q: 'Notre maison près de l’église a des poutres d’origine : à quoi reconnaître une charpentière ?', a: 'À trois indices : une **sciure fine** qui s’accumule sous une poutre, une solive ou un encadrement ; de grosses ouvrières sombres, entre **7 et 15 mm** ; des ailés de grande taille à l’intérieur au printemps. Une photo nous permet de confirmer. Le traitement vise alors la galerie, et nous cherchons l’origine de l’eau.' },
    { q: 'Un pavillon des lotissements de 1892 à 1899 mérite-t-il une inspection spéciale ?', a: 'Oui : en plus d’un siècle, une maison de cette époque a été agrandie et rénovée. Les jonctions entre parties anciennes et récentes laissent passer les fourmis, et un bois d’origine mouillé peut attirer la charpentière. Nous examinons soubassements, seuils et sous-sol avant le traitement.' },
    { q: 'Je vis en appartement à Bry et de toutes petites fourmis jaunes circulent en janvier : est-ce normal ?', a: 'Une activité en plein hiver, en étage, oriente vers la pharaon, espèce des bâtiments chauffés qui ne dépend pas du jardin. Évitez le spray : il tue quelques ouvrières et laisse les nids intacts. Signalez-le au syndic ou au propriétaire, envoyez-nous une photo ; le traitement se fera au gel, si possible dans chaque logement concerné.' },
    { q: 'Mon entreprise est installée dans les hauts de Bry : vous déplacez-vous sur un site professionnel ?', a: 'Oui. Le plateau accueille le siège de l’INA, d’après Wikipédia. Notre exterminateur passe en dehors des horaires de travail, en véhicule banalisé sur demande, et laisse un compte rendu : espèce, zones de traitement, accès repérés.' },
    { q: 'Une file de fourmis longe le muret de pierre au bord de la rivière jusqu’à mon jardin : faut-il agir ?', a: 'Tant qu’elle reste sur le muret, non : ses joints abritent la fourmi noire des jardins ou la fourmi des gazons, sans conséquence. Si la file traverse la pelouse jusqu’à une porte, photographiez-la sans l’effacer : c’est sur ce trajet que nous déposerons l’appât.' },
    { q: 'Un essaim de fourmis ailées au-dessus de la Marne, un soir de juin : y a-t-il un nid chez moi ?', a: 'Pas forcément. Il s’agit de reines et de mâles partis fonder ailleurs, qui peuvent provenir des berges comme d’un jardin voisin. L’alerte est différente quand des ailés surgissent à l’intérieur, d’une plinthe ou d’un placard, plusieurs jours de suite : la colonie vit alors dans la maison.' },
    { q: 'J’ai une boutique alimentaire dans le centre ancien de Bry : comment organisez-vous l’intervention ?', a: 'Le règlement (CE) 852/2004 oblige chaque exploitant alimentaire à maîtriser les nuisibles. Rideau baissé, en véhicule discret si vous le souhaitez, nous plaçons le gel loin des denrées et laissons une attestation pour l’inspection. En cas d’urgence avant un contrôle, nous adaptons le créneau.' },
    { q: 'Je loue une maison à Bry et les fourmis étaient déjà là en arrivant : qui doit payer ?', a: 'Le bailleur, en principe, puisque la loi du 6 juillet 1989 lui impose un logement décent et donc exempt de nuisibles. Envoyez-lui un écrit avec photos et dates. Si les fourmis sont arrivées bien après votre entrée et restent localisées, la dépense vous revient plus probablement.' },
    { q: 'Pouvez-vous venir à Bry un samedi soir ou un dimanche ?', a: 'Oui : nous travaillons tous les jours, week-end et soirées inclus, et une urgence (berceau envahi, cuisine de restaurant) passe en tête du planning. Un coup de fil au **07 68 07 72 19**, ou votre photo sur WhatsApp, et nous fixons le passage.' },
    { q: 'Deux bombes insecticides plus tard, les fourmis sont toujours là : pourquoi ?', a: 'Pour l’université de Californie, une pulvérisation atteint les ouvrières, jamais le nid ; les diffuseurs automatiques, ajoute l’université du Kentucky, ne touchent pas les insectes cachés. La reine, elle, continue de pondre.' },
    { q: 'Après votre passage, combien de jours avant de ne plus voir de fourmis ?', a: 'Une différence se remarque en général sous **48 h** ; la baisse devient nette entre **5 et 10 jours** selon l’université de Californie, et la colonie entière peut mettre plusieurs semaines à disparaître.' },
    { q: 'Quelles consignes suivre tant que le gel est en place ?', a: 'Ne nettoyez pas le trajet des fourmis et n’y mettez aucun produit ; laissez les gouttes de gel là où elles sont. En parallèle, mettez sucre, miel, fruits mûrs et croquettes à l’abri dans des boîtes : il faut que l’appât soit le repas le plus accessible du logement.' },
    { q: 'Nous avons un nourrisson et un chat : où le gel est-il placé ?', a: 'Le technicien le dépose en quantités minimes, à l’abri : interstices, arrière des appareils, boîtiers fermés. Mentionnez enfant et animaux en prenant rendez-vous ; nous en tenons compte dans le choix des points et vous les montrons avant de partir.' },
    { q: 'Fourmi des gazons ou fourmi noire des jardins : comment les distinguer ?', a: 'Toutes deux vivent dehors. La première, petite et brun foncé, s’installe sous les pavés et les dalles et y laisse des monticules de sable ; la seconde, brun-noir, de 3 à 5 mm, organise de longues colonnes vers le sucré. Les photos de notre page [espèces de fourmis](/fourmis) aident à faire la différence.' },
    { q: 'Dans le placard, fourmis ou jeunes cafards ?', a: 'Observez le corps : une fourmi a une « taille de guêpe », trois parties bien séparées et des antennes en coude ; elle chemine en file. Une jeune blatte est aplatie, ovale, sans étranglement, et file vers l’ombre dès que la lumière s’allume. Pour les blattes, le traitement diffère : voir [cafards à Bry-sur-Marne](/cafards/bry-sur-marne).' },
    { q: 'Et si les fourmis reviennent quelques mois plus tard ?', a: 'Notre garantie couvre **douze mois** : même espèce, même zone, et nous repassons vérifier puis compléter le traitement. Deux conditions : n’avoir vaporisé aucun insecticide sur l’appât, et nous prévenir dès les premières ouvrières revenues.' },
    { q: 'Intervenez-vous dans les communes limitrophes de Bry ?', a: 'Oui. D’après Wikipédia, Bry touche [Le Perreux-sur-Marne](/fourmis/le-perreux-sur-marne) côté ouest, Noisy-le-Grand côté nord, [Villiers-sur-Marne](/fourmis/villiers-sur-marne) côté est et [Champigny-sur-Marne](/fourmis/champigny-sur-marne) côté sud. Nous y travaillons comme dans tout le Val-de-Marne.' },
    { q: 'Comment demander un devis pour des fourmis à Bry-sur-Marne ?', a: 'Le plus simple : une photo de la fourmi et une de son passage, envoyées par WhatsApp, ou un appel au **07 68 07 72 19**. Après identification, nous évaluons la taille de la colonie et vous transmettons un prix écrit. Ce devis est gratuit et ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Bry-sur-Marne (94360) : ce qu’il faut savoir en sept lignes',
      points: [
        '**Prix** : 120 € TTC minimum en appartement ; maisons, jardins et professionnels sur devis offert ([tarifs](/tarifs/fourmis)).',
        '**Identifier d’abord** : fourmi noire des jardins, pharaon des immeubles chauffés, charpentière des bois mouillés ou fourmi des gazons sous les pavés.',
        '**Suivre la colonne** jusqu’à sa porte d’entrée, avant de poser quoi que ce soit.',
        '**Atteindre la reine** grâce à un gel professionnel que les ouvrières rapportent au nid.',
        '**Ranger la bombe** : elle épargne la fourmilière et dégoûte les fourmis de l’appât.',
        '**Un an de garantie** et une attestation pour le bailleur, le syndic ou l’hygiène.',
        '**Chaque jour**, soirs et week-ends compris, depuis notre base de Saint-Maurice.',
      ],
    },
    barometre: 'Taille des ouvrières, longévité des reines, vitesse d’action d’un appât : ces données proviennent d’universités américaines et d’encyclopédies, toutes listées en fin de page. Les questions sur les ailés et l’essaimage sont traitées dans notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison).',
    interventionNote: 'Un doute sur l’identité de l’insecte ? Notre page [identifier un nuisible](/identifier-nuisible) vous oriente pas à pas, et la méthode détaillée figure sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Gel, nid, joints, humidité : la boîte à outils contre les fourmis à Bry-sur-Marne',
      intro: 'Plate-bande des coteaux, immeuble chauffé, seuil près de l’eau : trois cas bryards, trois façons de travailler.',
      items: [
        { t: 'L’appât adapté', x: 'Une fourmilière ne mange pas la même chose en avril et en août, ni d’une espèce à l’autre : tantôt du sucré, tantôt des protéines ou du gras. Le gel est choisi en conséquence, posé en gouttes sur le parcours, puis partagé de bouche en bouche jusqu’aux larves et à la reine.' },
        { t: 'La fourmilière elle-même', x: 'Lorsqu’on la trouve, sous un dallage, au pied d’une façade ou dans une boiserie, le technicien **Certibiocide** la traite sur place, en renfort du gel. Avec la charpentière, ce sont les galeries creusées dans le bois qui reçoivent le produit.' },
        { t: 'Les points d’entrée', x: 'L’université du Kentucky recommande de remonter la piste puis de calfeutrer seuils, menuiseries, passages de canalisations et de câbles. Nous les repérons pendant la visite et vous indiquons le matériau adapté pour les refermer.' },
        { t: 'L’eau et la végétation', x: 'Un bois sec n’attire pas la charpentière, et un mur dégagé offre moins de passerelles. Nous pointons les fuites, les gouttières à reprendre, les bois à changer, et les plantes ou paillis à éloigner de la façade, conseil que donne aussi l’université de Californie.' },
        { t: 'Ce que nous écartons', x: 'Pas d’insecticide pulvérisé sur la piste tant que le gel agit, pas de fumigène qui laisse les nids intacts. Ces solutions offrent un répit de quelques jours, puis la colonne revient par une autre fente.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Bry-sur-Marne : six raisons de passer par notre société de désinsectisation',
      items: [
        { t: 'Un prix sans surprise', x: '120 € TTC minimum pour un appartement, devis écrit et offert pour une maison ou un local.' },
        { t: 'Le bon diagnostic', x: 'Chaque espèce a son point faible : nous la nommons avant de choisir le traitement.' },
        { t: 'La colonie entière', x: 'Notre but est l’élimination de la colonie, pas un plan de travail propre pour le week-end.' },
        { t: 'Des gestes de professionnel', x: 'Certibiocide, gel dosé au plus juste et placé loin des mains et des museaux.' },
        { t: 'Le bâti décrypté', x: 'Lézardes, seuils, bois mouillé : vous saurez par où passaient les fourmis.' },
        { t: 'Une équipe voisine', x: 'Depuis Saint-Maurice, un contrôle à Bry s’organise sans peine.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Bry-sur-Marne : à faire, à proscrire',
      faire: [
        'Enfermer **sucre, miel, confitures** et paquets entamés dans des bocaux.',
        'Ramasser la **gamelle** du chat ou du chien après chaque repas.',
        'Observer le **trajet** des fourmis et le point où elles s’engouffrent.',
        'Photographier une ouvrière près d’une **pièce de monnaie**.',
        'Relever la présence de **sciure** ou de fourmis ailées.',
      ],
      eviter: [
        'Asperger la colonne avec une **bombe** insecticide.',
        'Allumer un **fumigène** dans le logement.',
        'Lessiver la piste au **vinaigre** la veille du rendez-vous.',
        'Semer des **boîtes-appâts** du supermarché un peu partout.',
        'Reboucher la fente avant que le technicien l’ait examinée.',
      ],
      note: 'Spécialement pour la cuisine : notre guide pour [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Bry-sur-Marne, trois éléments fixent le prix d’un traitement anti-fourmis : l’espèce, la surface et la présence d’un jardin, d’une terrasse ou d’une véranda à inclure. Nous l’annonçons sur photo, avant de nous déplacer.',
    garantie: {
      titre: 'Les fourmis reviennent à Bry-sur-Marne ? Notre garantie en pratique',
      paras: [
        'Un retour a toujours une cause : une autre fourmilière entrée par un nouveau passage (haie mitoyenne, mur partagé, logement voisin), un bois que l’humidité continue d’abîmer, ou une bombe vidée sur la piste avant que le gel ait atteint le nid.',
        'Pendant **douze mois**, la réapparition de la même espèce dans une zone traitée nous fait revenir pour constater et reprendre le traitement. Si la colonie arrive d’un palier, d’une gaine partagée ou d’un terrain voisin, notre constat écrit appuie votre démarche auprès du syndic, du bailleur ou du voisin.',
      ],
    },
    pros: {
      titre: 'Commerces, entreprises et copropriétés de Bry-sur-Marne : un plan contre les fourmis',
      intro: 'Siège de l’INA, écoles, hôpitaux, gymnases, commerces : à Bry, une piste de fourmis peut concerner bien plus qu’une cuisine. Chaque intervention est adaptée au lieu et documentée par écrit.',
      items: [
        { t: 'Métiers de bouche', x: 'Boulangeries, traiteurs, restaurants : traitement en dehors du service, gel tenu loin des denrées, attestation pour les contrôles liés au règlement (CE) 852/2004.' },
        { t: 'Syndics et copropriétés', x: 'Passage dans chaque appartement signalé, puis dans les parties communes, étape indispensable face à la pharaon ; un compte rendu par logement.' },
        { t: 'Bureaux et sites d’activité', x: 'Cafétérias, salles de pause, locaux chauffés jour et nuit : identification soignée, gel discret, horaires décalés.' },
        { t: 'Écoles, gymnases, lieux culturels', x: 'Intervention hors des heures d’accueil, véhicule banalisé à la demande, attestation remise à l’établissement.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement à Bry-sur-Marne : cinq habitudes contre le retour des fourmis',
      items: [
        { t: 'Les lézardes', x: 'Rebouchez fentes et joints friables au bas des murs, en particulier dans les maisons du vieux village et des premiers lotissements.' },
        { t: 'Les seuils et plinthes', x: 'Reprenez les joints des portes-fenêtres et du carrelage, colmatez les passages de tuyaux sous l’évier.' },
        { t: 'La bande de propreté', x: 'Gardez le pied de façade nu : aucune jardinière, aucun paillis, aucune branche contre le mur.' },
        { t: 'Les bois', x: 'Faites réparer gouttières et fuites, rangez le bois de chauffage loin de la maison, changez une planche pourrie.' },
        { t: 'Le coup d’œil d’avril', x: 'Au retour des beaux jours, inspectez seuils et terrasses : une nouvelle piste repérée tôt se traite plus facilement.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Bry-sur-Marne (94360) : notre société de désinsectisation intervient sans tarder',
      paras: [
        'Rayon pâtisserie envahi la veille d’une inspection, fourmis dans le lit d’un bébé, nuée d’ailés jaillie d’une cloison : ces **urgences** passent avant le reste, y compris en soirée et le dimanche, car une urgence alimentaire ou sanitaire n’attend pas.',
        'Votre photo sur WhatsApp ou votre appel au **07 68 07 72 19** déclenche une réponse avec un tarif et un horaire. L’**exterminateur** quitte Saint-Maurice équipé pour chacune des quatre espèces présentées sur cette page.',
      ],
    },
    mairieNote: 'À Bry-sur-Marne, une fourmilière logée dans les parties communes d’un immeuble est d’abord l’affaire du syndic ou du bailleur : adressez-leur un écrit. Faute de réponse, et si la salubrité du logement est menacée, la mairie peut être prévenue.',
  },
}

export default fiche
