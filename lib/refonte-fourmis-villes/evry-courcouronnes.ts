// Fourmis à Évry-Courcouronnes (91000), refonte du 23/12/2026. Fil de la page : où est la terre ? Bacs, balcons, murets plantés,
// pied d’immeuble : on cherche le support du nid avant la fourmi. Faits : geo.api (91228), Insee RP 2023 (29 377 logements, 24 438
// appartements, 4 260 maisons, 59,1 % de 1971 à 1990, 60,5 % de locataires, 34,7 % de HLM, 4 hôtels et 489 chambres), article Wikipédia.
// Limitrophes avec page fourmis : Ris-Orangis et Corbeil-Essonnes. Photos différentes de celles de la page souris.
// Écartés : réputation des Pyramides, sociétés et centre commercial, hôpital, essences et entretien des arbres de la cathédrale.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('91228', 'Évry-Courcouronnes')
const WIKI_VILLE = wiki('Évry-Courcouronnes', 'commune nouvelle, Pyramides, projet du centre-ville, gares, tramway, université, climat')
const INSEE_EVR = { label: 'Insee, dossier complet, Évry-Courcouronnes (91228) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91228' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À Évry-Courcouronnes, une cathédrale porte des arbres sur son toit. La terre, ici, n’est pas toujours en bas : elle remplit des bacs, des jardinières de brique, des pots de balcon. Une colonie de fourmis noires peut s’en contenter, même au quatrième étage. Nous cherchons d’abord où se trouve cette terre, puis nous visons la colonie et nous fermons le chemin qui mène à votre cuisine.',
  societe: {
    titre: 'Société de désinsectisation à Évry-Courcouronnes (91000) : trouver la terre avant de poser le gel',
    paras: [
      'Une fourmi vue dans un salon n’explique rien à elle seule. Ce qui compte, c’est le support de son nid : un pot de fleurs, une pelouse, un joint entre deux dalles, une boiserie mouillée ou, pour une espèce bien particulière, l’intérieur chauffé du bâtiment. À Évry-Courcouronnes, la question se pose à tous les niveaux, car l’Insee y recense **24 438 appartements** en 2023, soit 83,2 % des logements. Notre **société de désinsectisation** commence donc par une question toute simple : quelle est la terre la plus proche de l’endroit où vous les voyez ?',
      'La commune, qui réunit depuis 2019 Évry et Courcouronnes, compte **66 919 habitants** sur 13,09 km² selon geo.api.gouv.fr. Wikipédia décrit des quartiers de ville nouvelle bâtis sur des dalles et des poteaux, un secteur ancien et pavillonnaire autour d’Évry-Village, une université, trois gares du RER D. Une colonie installée au pied d’un pavillon et une autre logée dans une jardinière du troisième étage n’appellent pas les mêmes gestes, même si la fourmi est la même.',
      'Nos techniciens viennent de Saint-Maurice, dans le Val-de-Marne, tous les jours de la semaine, soirs et week-ends compris. Ils traitent aussi, dans la commune, les [punaises de lit](/punaises-de-lit/evry-courcouronnes), les [puces](/puces/evry-courcouronnes), les [souris](/souris/evry-courcouronnes) et les [nids de guêpes](/destruction-nid-guepes/evry-courcouronnes). Si l’insecte qui court sous votre évier est brun, plat et rapide, regardez plutôt du côté des [cafards](/cafards/evry-courcouronnes) : le traitement n’a rien à voir.',
    ],
  },
  chiffres: [
    { valeur: '83,2 %', texte: 'des logements d’Évry-Courcouronnes sont des appartements (Insee, 2023). En étage, la terre la plus proche est un pot, un bac ou une pelouse commune.', source: INSEE_EVR },
    { valeur: '4 260 maisons', texte: 'recensées par l’Insee en 2023, soit 14,5 % des logements. Là, on commence dehors : terrasse, allée, bordure, pied de façade.', source: INSEE_EVR },
    { valeur: '5 000 à 15 000', texte: 'fourmis dans une colonie de Lasius niger, selon la saison. Celles qui traversent votre plan de travail n’en sont qu’un petit détachement.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'pour observer nettement moins de fourmis avec un appât, d’après l’université de Californie ; la colonie entière peut demander plusieurs semaines.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Évry-Courcouronnes : cinq lieux, cinq façons de poser la terre',
    intro: 'Sur un toit, dans un bac maçonné, au pied d’une tour, en haut d’un vieux mur ou derrière une haie : la terre change de place d’un secteur à l’autre. Ces cinq images ne montrent pas des lieux infestés. Elles servent à comprendre où nous regardons quand quelqu’un du quartier nous appelle.',
    zones: [
      {
        nom: 'La cathédrale et ses arbres sur le toit',
        texte: 'Une couronne d’arbres domine le cylindre de brique de la cathédrale de la Résurrection. L’image est parlante : de la terre et des racines, on peut en trouver bien au-dessus du trottoir. Dans un immeuble, la même logique s’applique à une terrasse plantée, à une loggia garnie de pots ou à un toit végétalisé. Quand un logement du dernier étage voit défiler des fourmis noires, nous ne pensons donc pas tout de suite au jardin d’en bas. Nous demandons ce qui pousse au-dessus, à côté, et chez le voisin.',
        photo: photoVille('evry-courcouronnes', 'cathedrale.jpg', 'Cylindre de brique rouge de la cathédrale d’Évry-Courcouronnes, une rangée d’arbres ronds alignés au bord du toit', 'Des arbres au sommet de la **cathédrale** : la preuve qu’à Évry-Courcouronnes la terre peut se trouver bien au-dessus du trottoir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_R%C3%A9surrection_Saint_Corbinien_-_%C3%89vry-Courcouronnes_%28FR91%29_-_2026-08-15_-_1.jpg'),
      },
      {
        nom: 'Le centre de brique et ses bacs maçonnés',
        texte: 'Dans le centre urbain, la brique ne fait pas que des façades : elle forme aussi de grandes jardinières d’où débordent des plantes, posées à côté d’un sol pavé. Un bac de ce type réunit deux abris possibles pour un nid, un volume de terre et des joints. Près d’un commerce ou d’un hall, nous vérifions si une file relie le bac au seuil. Si elle n’en sort pas, on laisse le bac tranquille ; si elle entre dans le bâtiment, c’est le passage sous la porte qui reçoit nos soins, puis la colonie.',
        photo: photoVille('evry-courcouronnes', 'hdv-1.jpg', 'Bâtiment de brique du centre d’Évry-Courcouronnes, grande jardinière maçonnée débordant de fleurs et parvis pavé', 'Une **jardinière de brique** et des pavés dans le centre : nous regardons si une file relie ce genre de bac à une porte.', 'poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Evry-Courcouronnes_-_2021-09-14_%288897%29.jpg'),
      },
      {
        nom: 'Le Parc-aux-Lièvres, ses étages et ses balcons',
        texte: 'Premier quartier de la ville nouvelle, le Parc-aux-Lièvres dresse ses immeubles au-dessus d’une pelouse en pente. Un appartement y est entouré de deux mondes possibles : la terre de l’herbe, qui intéresse surtout les premiers niveaux, et celle des balcons, qui monte avec les locataires. Au-delà, il reste la troisième hypothèse, celle d’une fourmi qui se passe de terre parce que le chauffage lui suffit. Un simple cliché de l’insecte nous fait gagner un temps précieux entre ces pistes.',
        photo: photoVille('evry-courcouronnes', 'parc-aux-lievres.jpg', 'Immeubles clairs du Parc-aux-Lièvres à Évry-Courcouronnes, derrière une croix de bois et une pelouse en pente', 'Le **Parc-aux-Lièvres** : la pelouse concerne les premiers niveaux, les pots de balcon concernent tous les autres.', 'Guillaume70', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_aux_Li%C3%A8vres_%C3%A9glise_%C3%89vry.jpg'),
      },
      {
        nom: 'La rue de l’Écorne-Bœuf et son mur couronné d’herbes',
        texte: 'Un long mur de pierres irrégulières borde ce trottoir, avec des herbes au pied et d’autres sur le faîte. Là où une plante a trouvé de quoi s’enraciner, une fourmi peut trouver de quoi creuser. Un mur ancien offre des joints profonds, de la poussière, un peu de terre apportée par le vent. Si votre jardin s’appuie sur une clôture de ce genre, inspectez la rencontre entre le mur et la maison : c’est ce point de contact qui nous intéresse, bien plus que toute la longueur de pierre qui suit.',
        photo: photoVille('evry-courcouronnes', 'mur-ecorne-boeuf.jpg', 'Vieux mur de pierres rue de l’Écorne-Bœuf à Évry-Courcouronnes, herbes au pied et sur le sommet, trottoir étroit', 'Le mur de la **rue de l’Écorne-Bœuf** : des herbes au sommet, donc un peu de terre là où on ne l’attend pas.', 'poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Evry-Courcouronnes_-_2021-09-16_(9252).jpg'),
      },
      {
        nom: 'La rue des Grands-Champs, côté pavillons',
        texte: 'Retour au sol. Toits de tuiles, arbustes épais, petites barrières, bandes d’herbe entre la chaussée et la façade : rue des Grands-Champs, la terre est à sa place habituelle, tout contre la maison. Les branches qui touchent un mur font alors une passerelle toute trouvée. L’université de Californie conseille d’écarter végétation et paillage des murs, et ce geste coûte seulement un après-midi. Nous examinons ensuite le seuil, la baie, le bas du garage, puis l’arrière de la maison et sa terrasse.',
        photo: photoVille('evry-courcouronnes', 'rue-grands-champs.jpg', 'Rue des Grands-Champs à Évry-Courcouronnes, pavillons à toits de tuiles, arbustes touffus contre les façades', 'La **rue des Grands-Champs** : un arbuste collé à la façade peut servir d’échelle, un coup de taille la retire.', 'poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Evry-Courcouronnes_-_2021-09-16_(9243).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis possibles à Évry-Courcouronnes : qui a besoin de terre, qui s’en passe',
    intro: 'Trois de ces espèces dépendent d’un sol ou d’un bois ; la quatrième vit à l’intérieur, au chaud. Savoir laquelle passe chez vous évite de vider vos bacs pour rien, ou d’accuser la pelouse à tort.',
    items: [
      {
        nom: 'Lasius niger, la fourmi noire des jardins',
        texte: 'Sombre, longue de **3 à 5 mm**, elle circule en file nette et régulière. C’est la candidate principale quand un balcon garni ou une terrasse se trouve à proximité. Sa reine vit une vingtaine d’années, avec un record de 28 ans et 8 mois en laboratoire : écraser les ouvrières pendant des semaines ne la gêne pas. Tant qu’elle pond, les pertes sont remplacées. Dans un pot, le nid est parfois accessible, et nous pouvons alors le traiter directement, en complément du gel.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Évry-Courcouronnes, cherchez-la d’abord près des pots, des bacs et des seuils.' },
      },
      {
        nom: 'Monomorium pharaonis, la fourmi pharaon',
        texte: 'Un grain jaune pâle de **1,5 à 2,5 mm** qui marche sur l’émail d’un lavabo : voilà à quoi ressemble l’ouvrière. La terre lui est indifférente. Elle passe toute l’année dans des **bâtiments chauffés**, immeubles, hôpitaux ou résidences, et se montre en janvier aussi bien qu’en juillet. Sortir vos plantes sur le palier ne changera rien. Il faut un gel qu’elle accepte, posé sans aucune pulvérisation autour, et savoir si d’autres logements en voient aussi.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** n’a besoin d’aucun pot de fleurs : la chaleur d’un immeuble lui suffit, à Évry comme ailleurs.' },
      },
      {
        nom: 'Camponotus ligniperda, la fourmi charpentière',
        texte: 'Avec ses **7 à 15 mm**, l’ouvrière surprend toujours ; la reine atteint environ 19 mm. Son domaine est le bois **humide ou abîmé**, qu’elle creuse pour y loger sa colonie. En hauteur, pensez au caillebotis d’un balcon resté sous les pots, au bac de bois qui pourrit par le fond, au bas d’une menuiserie exposée à la pluie. Un petit tas de sciure au pied de l’un d’eux mérite une photo, puis un appel. L’essaimage a surtout lieu en mai et juin, parfois jusqu’en août.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sous un bac de bois détrempé, elle révèle une matière déjà abîmée par l’eau.' },
      },
      {
        nom: 'Tetramorium, la petite fourmi des gazons',
        texte: 'Brun foncé et discrète, elle vit sous les **pelouses**, les **dalles** et les **pavés**. On remarque plutôt ses travaux que sa personne : un peu de terre fine rejetée au bord d’un joint. Au pied d’un immeuble, elle ne gêne personne. En rez-de-chaussée ou en rez-de-jardin, elle peut passer sous une baie mal jointe ; nous traitons alors ce point d’entrée, sans toucher à la pelouse qui se trouve derrière.',
        photo: { ...PH_TETRAMORIUM, legende: '**Tetramorium** : entre deux dalles d’une allée d’Évry-Courcouronnes, elle reste dehors et n’appelle aucun traitement.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des fourmis en étage à Évry-Courcouronnes ? Dalles, balcons, rez-de-jardin',
    paras: [
      'L’Insee date de 1971 à 1990 la construction de **15 836 résidences principales** de la commune, soit 59,1 % du total. Dans une ville bâtie aussi vite, les immeubles d’un même quartier peuvent partager les mêmes points faibles : même joint sous la même baie, même passage de tuyau derrière le même évier. Quand un voisin du dessous a déjà résolu son problème, demandez-lui où se trouvait l’entrée. La réponse fait gagner du temps à tout le monde, technicien compris.',
      'Wikipédia décrit les Pyramides comme un empilement de modules posés sur des poteaux et des dalles. Avec des niveaux décalés, le balcon de l’un se retrouve facilement au-dessus du séjour de l’autre. Une file de fourmis ne connaît pas les numéros de porte : elle peut descendre d’un bac situé chez quelqu’un qui n’a jamais rien remarqué. Voilà pourquoi nous regardons la façade autant que le carrelage, et pourquoi un mot aimable au voisin vaut mieux qu’un reproche.',
      'Le climat joue sa part. Selon Météo-France, cité par Wikipédia, la commune connaît un climat océanique altéré, avec un hiver froid et un printemps peu arrosé. Quand il pleut peu, un bac arrosé chaque soir devient un îlot de fraîcheur au milieu du béton. Nous ne demandons à personne de cesser de jardiner : surélever le pot, vider la soucoupe et l’éloigner de la porte-fenêtre aide déjà à couper le lien avec la cuisine.',
      'Reste la terre qui ne nous regarde pas. L’université du Kentucky rappelle qu’au jardin les fourmis aèrent le sol et recyclent les débris ; elle réserve le traitement aux cas où elles entrent ou abîment quelque chose. Autour du lac, sur les berges de Seine, dans les squares, laissez-les travailler. Notre article sur [le mode de vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) raconte ce qui se passe sous vos pieds.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Évry-Courcouronnes (91000) : quatre temps, du pot de fleurs à la reine',
    etapes: [
      { t: 'Deux photos pour situer la scène', x: 'La première montre l’insecte, avec une pièce de monnaie à côté. La seconde montre le décor : le balcon, la baie, le bac, le pied d’évier. Envoyées sur WhatsApp, elles suffisent dans bien des cas à nommer l’espèce et à chiffrer. Le traitement démarre **dès 120 € TTC pour un appartement** ; une maison, un jardin ou un local professionnel se traite sur devis gratuit ([détail des tarifs](/tarifs/fourmis)).' },
      { t: 'L’inventaire des terres', x: 'Sur place, nous faisons le tour de ce qui peut abriter un nid : pots, bacs, joints de dalle, caillebotis, pied de façade. Le technicien suit ensuite la file jusqu’à l’endroit où elle disparaît, comme le recommande l’université du Kentucky. Si aucune terre n’explique sa présence, il cherche du côté des gaines et des plinthes tièdes.' },
      { t: 'Le gel, livré par les ouvrières', x: 'Quelques gouttes de **gel appât professionnel**, adapté à l’espèce, sont déposées sur le trajet. Les ouvrières le rapportent au nid et le partagent, jusqu’à la reine : l’élimination de la colonie passe par elles. Un nid accessible, dans un bac ou une boiserie, reçoit en plus un traitement ciblé. Nos techniciens détiennent le **Certibiocide**.' },
      { t: 'La fermeture et la suite', x: 'Le passage repéré est colmaté, ou signalé s’il appartient à l’immeuble. En général, le changement se voit sous 48 h ; la fin complète d’une colonie peut prendre plusieurs semaines. Un contrôle et un second passage ont lieu si besoin. La garantie est d’un an sur les zones traitées, avec une attestation pour qui vous la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Évry-Courcouronnes (91000) : cinq situations types, étage par étage',
    cas: [
      { t: 'Cinquième étage : la file sort d’un bac de menthe', x: 'Des ouvrières noires partent d’un bac, longent la rambarde et passent sous la porte-fenêtre. Situation type d’un nid perché. Le gel est posé à l’entrée du séjour, le bac traité si le nid s’y trouve, puis reculé et surélevé. Le joint de la baie est repris une fois le trafic arrêté.' },
      { t: 'Troisième étage : des fourmis sans la moindre plante', x: 'De toutes petites fourmis jaunes apparaissent autour du lavabo en plein hiver. Aucun pot, aucune terrasse : le profil évoque la pharaon. Nous travaillons au gel, sans pulvérisation, et nous conseillons un courrier au bailleur pour que les paliers voisins soient interrogés.' },
      { t: 'Rez-de-jardin : la pelouse au bord du salon', x: 'La baie donne de plain-pied sur l’herbe commune et une file brune franchit le rail. Inutile de traiter la pelouse. Le point de passage reçoit l’appât, le bas de la baie est rejointoyé, et l’on demande au gardien de garder une bande dégagée contre la façade.' },
      { t: 'Terrasse en bois : une poudre claire sous une lame', x: 'De grosses fourmis circulent entre un bac et une lame noircie par l’eau. La sciure oriente vers la charpentière. Le traitement vise les galeries ; ensuite, la lame se remplace et les bacs se posent sur des cales pour que le bois sèche.' },
      { t: 'Pavillon : le tas de terre contre le mur', x: 'Après des travaux de jardin, un reste de terre végétale est demeuré contre la façade, et des fourmis entrent par le bas du garage. L’entrée est traitée puis fermée ; le tas part au fond du terrain, où les fourmis pourront s’installer sans déranger personne.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Évry-Courcouronnes : le pot est au locataire, le mur au propriétaire, qui paie ?',
    paras: [
      'L’Insee compte **60,5 % de locataires** parmi les ménages de la commune en 2023, et 34,7 % des ménages en logement HLM. La loi du 6 juillet 1989, dans son article 6, demande au bailleur de remettre un logement décent, et service-public.fr y inclut l’absence d’animaux nuisibles. Des fourmis présentes dès l’entrée dans les lieux, ou qui profitent d’un défaut du bâti, se signalent donc au **propriétaire** par un écrit daté, photos jointes.',
      'Si la colonie vit dans un bac que vous avez vous-même installé, la discussion change : l’entretien courant du balcon vous revient. Entre les deux se trouve tout ce qui se négocie, et nous n’avons pas à trancher à la place d’un juge. Notre rôle est de décrire ce que nous avons vu, l’espèce, l’entrée, le support du nid, dans une attestation que vous joignez à votre courrier. En cas de blocage, l’ADIL renseigne gratuitement, et un conciliateur peut aider.',
      'Pour les parties communes, la commande vient du **bailleur** ou du **syndic**. Les dépenses de désinsectisation des parties communes figurent parmi les charges récupérables, rappelle service-public.fr. Un propriétaire occupant, lui, règle son traitement et avertit la copropriété si d’autres étages sont touchés. L’article [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) passe les cas en revue.',
    ],
  },
  faq: [
    { q: 'J’habite au huitième étage à Évry : comment des fourmis de jardin arrivent-elles jusque-là ?', a: 'Elles n’ont pas forcément grimpé huit étages : un pot, un bac ou un sac de terreau peut avoir apporté la colonie jusqu’à vous. Elles peuvent aussi venir d’un balcon voisin. Nous comparons les deux scénarios en suivant la file, de l’intérieur vers la rambarde.' },
    { q: 'Dois-je jeter toutes les plantes de mon balcon ?', a: 'Non, et ce serait dommage. Isolez le pot suspect, posez-le sur des cales et observez pendant un jour ou deux si la file s’arrête. Si c’est bien là que se trouve le nid, nous le traitons sur place, plante conservée chaque fois que son état le permet.' },
    { q: 'Mon logement des Pyramides est en décalé au-dessus d’un autre : qui dois-je prévenir ?', a: 'Votre gardien ou votre bailleur d’abord, par écrit, puis les voisins du dessus et du dessous. Dans un bâtiment en gradins, un bac et une entrée peuvent appartenir à deux logements différents. Avec deux ou trois réponses, nous savons déjà où commencer.' },
    { q: 'Les arbres du toit de la cathédrale prouvent-ils que les fourmis aiment les toits plantés ?', a: 'Non, c’est une image, pas une preuve, et nous ne savons rien d’une présence de fourmis à cet endroit. Elle rappelle seulement qu’un toit peut porter de la terre. Si votre résidence possède une terrasse végétalisée, signalez-le-nous : c’est une vérification de plus.' },
    { q: 'Le chantier du centre-ville peut-il chasser des fourmis vers mon immeuble ?', a: 'Rien ne permet de l’affirmer. Wikipédia évoque un projet long, avec la démolition d’une partie de la dalle, mais un sol remué n’envoie pas automatiquement une colonie chez vous. Regardez plutôt si les travaux ont ouvert un passage : fourreau neuf, seuil déposé, joint arraché.' },
    { q: 'Ma maison d’Évry-Village a une cour pavée : faut-il traiter entre les pavés ?', a: 'Seulement si la file entre dans la maison. Les petits monticules de terre fine entre des pavés trahissent en général des colonies qui vivent très bien dehors. Nous intervenons au seuil, et vous gardez votre cour telle qu’elle est.' },
    { q: 'Le lac de Courcouronnes attire-t-il les fourmis charpentières ?', a: 'Un plan d’eau ne les attire pas par lui-même : ce qui compte est un bois humide ou abîmé. Près du lac comme ailleurs, contrôlez la cabane, la clôture, le bac de bois et le bas des portes. Pas de bois mouillé, pas de raison particulière de s’inquiéter.' },
    { q: 'J’ai un studio d’étudiant près de l’université, sans balcon : d’où peuvent-elles sortir ?', a: 'D’une fenêtre mal jointe, d’un passage de tuyau ou d’une plinthe, selon l’espèce. Dans une petite surface, l’inspection est courte et une photo du coin cuisine aide déjà. Prévenez aussi le gestionnaire si le logement dépend d’une résidence.' },
    { q: 'Combien coûte un exterminateur de fourmis à Évry-Courcouronnes ?', a: 'Dès **120 € TTC** pour un appartement. Une maison avec jardin, une copropriété ou un commerce reçoit un devis gratuit, établi à partir de vos photos et de quelques questions. Le montant est connu avant le déplacement ([voir les tarifs](/tarifs/fourmis)).' },
    { q: 'Le terreau que j’ai acheté peut-il contenir des fourmis ?', a: 'C’est possible si le sac est resté ouvert dehors, sur un balcon ou contre un mur. Ouvrez-le à l’extérieur, regardez la terre avant de rempoter et fermez le reste avec une pince. Un sac intact et rangé au sec présente bien moins d’intérêt pour une colonie.' },
    { q: 'Puis-je arroser le nid à l’eau bouillante ?', a: 'Nous ne le conseillons pas : vous risquez une brûlure, la plante n’y survivra pas et rien ne garantit que la reine soit touchée. Attendez l’identification. Le gel, lui, voyage avec les ouvrières jusqu’au cœur du nid, sans que vous ayez à le trouver.' },
    { q: 'Mes fourmis disparaissent la nuit et reviennent le matin : que faut-il en conclure ?', a: 'Que le nid est ailleurs, et que vous ne voyez qu’une partie du va-et-vient. Notez l’heure, prenez une photo du dernier point où vous les suivez, et laissez la piste intacte. Ces trois éléments valent mieux qu’un grand nettoyage avant notre venue.' },
    { q: 'Une bombe insecticide sur le balcon peut-elle régler le problème ?', a: 'Elle tue les ouvrières visibles sans atteindre le nid, explique l’université de Californie. Les diffuseurs automatiques ne font pas mieux : selon l’université du Kentucky, leur produit n’arrive pas jusqu’aux insectes cachés. De plus, une pulvérisation sur la piste compromet le travail de l’appât.' },
    { q: 'Je garde des enfants chez moi : où placez-vous l’appât ?', a: 'Dans des fentes, derrière une plinthe ou dans une boîte fermée, hors de portée des mains comme des museaux. Dites-nous quelles pièces accueillent les enfants et à quels moments : nous adaptons les emplacements et nous vous les montrons avant de partir.' },
    { q: 'Quand puis-je remettre mes pots contre la porte-fenêtre ?', a: 'Une fois la file éteinte et le joint repris, vous pouvez les rapprocher, mais gardez un vide d’une main entre le pot et la menuiserie. Il permet de voir une nouvelle piste tout de suite, et il laisse sécher le seuil après l’arrosage.' },
    { q: 'Traitez-vous les hôtels et les résidences d’Évry-Courcouronnes ?', a: 'Oui, sur devis. L’Insee recense quatre hôtels dans la commune, totalisant 489 chambres, ainsi qu’une résidence de tourisme. Nous passons aux heures creuses, avec un véhicule banalisé sur demande, et nous remettons une attestation après chaque traitement.' },
    { q: 'Des fourmis ailées sont entrées par la baie un soir de juin : est-ce une urgence ?', a: 'Quelques ailées venues de l’extérieur ne justifient pas de s’alarmer. Si elles sortent d’une plinthe ou d’un bois, en revanche, appelez : un nid peut être tout proche. Notre page [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) aide à faire la différence.' },
    { q: 'Mon voisin refuse d’entendre parler de ses jardinières : que pouvez-vous faire ?', a: 'Traiter chez vous et fermer votre entrée, ce qui règle déjà une bonne partie de la gêne. Nous n’intervenons pas chez quelqu’un sans son accord. Un message courtois, puis un écrit au bailleur ou au syndic, gardent la trace de votre demande.' },
    { q: 'Quelles villes autour d’Évry-Courcouronnes desservez-vous contre les fourmis ?', a: 'Au nord, [Ris-Orangis](/fourmis/ris-orangis) ; au sud-est, [Corbeil-Essonnes](/fourmis/corbeil-essonnes), toutes deux limitrophes. Nous nous rendons aussi dans les autres communes du secteur. La page [traitement des fourmis](/services/fourmis) présente la méthode commune à toute l’Île-de-France.' },
    { q: 'La garantie d’un an vaut-elle si je rachète des plantes ?', a: 'Oui, vous pouvez jardiner normalement : la garantie porte pendant un an sur les zones traitées. Si des fourmis y reviennent, prenez une photo et appelez-nous, sans pulvériser. Regardez tout de même sous le pot au moment de l’achat, c’est l’affaire de dix secondes.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_EVR, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Évry-Courcouronnes (91000) : sept repères',
      points: [
        '**Cherchez la terre** : pot, bac, pelouse, joint de dalle. C’est le premier indice, avant même la couleur de l’insecte.',
        '**Pas de terre à proximité ?** Des fourmis minuscules et jaunes font penser à la pharaon, qui vit au chaud dans les immeubles.',
        '**Prix** : dès 120 € TTC en appartement, devis gratuit pour une maison ou un local ([tarifs](/tarifs/fourmis)).',
        '**La reine d’abord** : le gel est rapporté au nid par les ouvrières, ce qu’aucune bombe ne sait faire.',
        '**Ne nettoyez pas la piste** et ne pulvérisez rien pendant que l’appât travaille.',
        '**Garantie d’un an** sur les zones traitées, attestation remise au bailleur ou au syndic sur demande.',
        '**Joignables 7j/7**, soirs et week-ends compris, au 07 68 07 72 19.',
      ],
    },
    barometre: 'La taille des ouvrières, la longévité d’une reine et le délai d’action d’un appât viennent de sources encyclopédiques et universitaires, listées en bas de page. Les chiffres sur les logements viennent de l’Insee et ne mesurent en rien les insectes. Pour comparer les espèces en images, ouvrez notre page [fourmis d’Île-de-France](/fourmis).',
    interventionNote: 'Vous hésitez entre une fourmi et un autre insecte ? L’[outil d’identification](/identifier-nuisible) vous répond en quelques clics, et la page [traitement des fourmis](/services/fourmis) détaille la méthode.',
    methodes: {
      titre: 'Quel traitement anti-fourmis à Évry-Courcouronnes selon l’endroit où vit la colonie ?',
      intro: 'Le même gel ne se pose pas de la même façon dans un studio sans balcon et sur une terrasse couverte de pots. Voici comment nous choisissons.',
      items: [
        { t: 'Le nid est dans un bac', x: 'C’est le cas le plus simple : nous l’avons sous les yeux. Le traitement est ciblé sur le contenant, le gel complète à l’entrée du logement, et la plante est replacée loin de la baie.' },
        { t: 'Le nid est dans le sol, au pied du bâtiment', x: 'On ne traite pas toute la pelouse. Le gel se pose là où la file franchit le seuil ; les ouvrières font le trajet retour. Quand la fourmilière est repérée contre la façade, elle est traitée sur place.' },
        { t: 'Le nid est derrière une cloison chauffée', x: 'Le gel choisi pour la pharaon se dépose en points minuscules, dans chaque pièce visitée. Aucun aérosol, aucun fumigène. Si le palier est concerné, l’accord du bailleur ou du syndic permet d’élargir le passage.' },
        { t: 'Le nid est dans un bois', x: 'La sciure guide vers les galeries, qui reçoivent un traitement ciblé. Sans réparation de la fuite ou remplacement de la pièce, le problème peut renaître : nous vous disons laquelle changer.' },
        { t: 'Le nid est introuvable', x: 'Cela arrive, et ce n’est pas un échec. L’intérêt de l’appât est justement de faire porter le produit par celles qui connaissent l’adresse. Un contrôle permet ensuite d’ajuster les points de pose.' },
      ],
    },
    pourquoi: {
      titre: 'Évry-Courcouronnes : pourquoi appeler un technicien pour une simple file de fourmis ?',
      items: [
        { t: 'Pour nommer l’espèce', x: 'Une erreur entre la noire des jardins et la pharaon fait perdre des semaines. L’identification précède toujours la pose.' },
        { t: 'Pour garder vos plantes', x: 'Nous désignons le bac en cause plutôt que de vous faire vider tout le balcon.' },
        { t: 'Pour toucher la reine', x: 'Le balai et l’éponge retirent des ouvrières ; un appât adapté entraîne l’élimination de la colonie.' },
        { t: 'Pour un prix connu', x: 'Dès 120 € TTC en appartement, sur devis ailleurs, annoncé avant que nous prenions la route.' },
        { t: 'Pour un écrit utile', x: 'L’attestation indique l’espèce, les zones traitées et l’entrée repérée, de quoi appuyer une demande au bailleur.' },
        { t: 'Pour des produits bien employés', x: 'Techniciens Certibiocide, gel hors de portée, quantités limitées au nécessaire.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Évry-Courcouronnes : cinq gestes au balcon, cinq faux pas',
      faire: [
        'Soulever chaque **pot** et regarder dessous.',
        'Vider les **soucoupes** d’eau stagnante.',
        'Photographier la file **près d’une pièce** de monnaie.',
        'Mettre **sucre et croquettes** en boîte fermée.',
        'Demander aux **voisins** s’ils en voient aussi.',
      ],
      eviter: [
        'Dépoter une plante **dans l’appartement**.',
        'Pulvériser un **insecticide** sur la piste.',
        'Secouer un bac **au-dessus du balcon d’en dessous**.',
        'Boucher l’**entrée** avant que le nid soit traité.',
        'Déplacer les **gouttes de gel** déjà posées.',
      ],
      note: 'La file passe par le plan de travail ? Lisez en attendant nos conseils pour [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Évry-Courcouronnes, le prix dépend de l’espèce, du nombre de pièces visitées et de ce qu’il faut traiter à l’extérieur : un balcon, une terrasse, un jardin ou rien du tout. Avec une photo de la fourmi et une autre du lieu, nous pouvons chiffrer à distance.',
    garantie: {
      titre: 'Fourmis revenues à Évry-Courcouronnes : ce que couvre la garantie d’un an',
      paras: [
        'Pendant un an, si des fourmis réapparaissent dans les zones que nous avons traitées, nous revenons contrôler et compléter le traitement. Il vous suffit d’une photo et d’un appel. Ne pulvérisez rien entre-temps : un produit du commerce posé sur l’appât peut en détourner les ouvrières.',
        'La garantie ne transforme pas la ville en désert : une nouvelle colonie peut s’installer sur un balcon qui n’a jamais été traité. Nous vous le dirons franchement, et nous vous indiquerons si l’affaire relève d’un bac à déplacer, d’un joint à refaire ou d’un vrai traitement.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, foyers et copropriétés d’Évry-Courcouronnes : la terre des autres',
      intro: 'Un professionnel ne choisit pas toujours les plantes qui entourent son local. Il peut en revanche décider qui surveille, et à quel moment nous passons.',
      items: [
        { t: 'Restaurants et commerces', x: 'Nous venons en dehors du service, posons le gel loin des denrées et laissons une attestation. Le règlement (CE) 852/2004 demande aux exploitants alimentaires de maîtriser les nuisibles : ce document montre ce qui a été fait.' },
        { t: 'Bureaux et accueils', x: 'Grandes plantes du hall, distributeur de boissons, tisanerie : trois points à inspecter ensemble. L’intervention se cale tôt, le soir ou le week-end, en véhicule banalisé si vous le souhaitez.' },
        { t: 'Foyers, Ehpad et résidences', x: 'Chambres occupées, repas portés au lit, chauffage constant : nous préférons un appât en boîte fermée à toute pulvérisation, et nous montrons les emplacements à l’équipe.' },
        { t: 'Syndics et bailleurs', x: 'Une question affichée dans le hall (qui en voit, à quel étage, de quelle couleur) suffit à dessiner la carte. Nous traitons ensuite les logements concernés et les parties communes, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Garder ses plantes sans garder les fourmis : la prévention à Évry-Courcouronnes',
      items: [
        { t: 'Surélever', x: 'Un pot sur cales sèche plus vite et laisse voir ce qui se passe dessous.' },
        { t: 'Reculer', x: 'Une main de distance entre le bac et la menuiserie, une branche taillée avant qu’elle ne touche le mur.' },
        { t: 'Jointoyer', x: 'Bas de baie, passage de câble de l’antenne, tuyau d’évier : l’université du Kentucky conseille de calfeutrer ces points.' },
        { t: 'Sécher le bois', x: 'Caillebotis relevé une fois par an, planche noircie remplacée, bac en bois doublé à l’intérieur.' },
        { t: 'Regarder aux beaux jours', x: 'Au premier week-end doux, un tour de balcon avec une lampe : une file naissante se règle plus vite qu’une habitude de trois mois.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Évry-Courcouronnes (91000) : notre société de désinsectisation répond 7j/7',
      paras: [
        'Un lit d’enfant traversé par une file, des ailées qui sortent d’une plinthe, une réserve de restaurant envahie avant l’ouverture : ce sont de vraies **urgences**, et elles se traitent aussi le samedi soir ou le dimanche. Au **07 68 07 72 19**, vous parlez à quelqu’un qui connaît le sujet.',
        'En attendant l’**exterminateur**, éloignez la nourriture, déplacez le lit de quelques centimètres du mur et laissez la piste visible. Une photo envoyée sur WhatsApp pendant l’appel permet de préparer le bon gel et de vous donner un prix tout de suite.',
      ],
    },
    mairieNote: 'Une jardinière publique ou un massif de la ville semble abriter la colonie qui entre chez vous ? Signalez l’endroit aux services municipaux d’Évry-Courcouronnes, photo à l’appui. Pour un hall ou une cour d’immeuble, adressez-vous plutôt au bailleur ou au syndic.',
  },
}

export default fiche
