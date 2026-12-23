import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Poissy, refonte du 23/12/2026. Faits sur la ville : infos.py (Insee 78498), tableaux Insee RP 2023 (19 344 logements,
// 15 948 appartements, 18 105 résidences principales contre 16 138 en 2017, périodes d’achèvement, statut d’occupation, emménagements)
// et dossier derat-blocs (article Wikipédia : rive gauche, îles, risque d’inondation, quartiers entre Seine et Grande Ceinture, travaux
// du centre à partir de 1959, sud rural de la RD 113, activités au nord, gare terminus d’une branche du RER A).
// Limitrophe avec page souris : Saint-Germain-en-Laye (à l’est). Conflans-Sainte-Honorine ne touche pas Poissy : non citée comme voisine.
// Écartés : part de résidences secondaires (comparaison fausse dans l’article), sites pollués, projet A104 abandonné, tram à venir, noms
// d’entreprises, relogements, présence de caves ou de rongeurs dans un lieu nommé.
const GEO = geo('78498', 'Poissy')
const WIKI_VILLE = wiki('Poissy', 'situation, îles, inondations, occupation du territoire, habitat, gare, communes limitrophes')
const INSEE_POI = { label: 'Insee, dossier complet, Poissy (78498) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78498' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Vous l’entendez derrière la baignoire, votre voisin du dessus a vu des crottes sous son évier, et personne ne sait d’où elle vient. À Poissy, où huit logements sur dix sont des appartements, une souris se cherche à la verticale : gaine, palier, cave. Nous retrouvons la colonne qu’elle emprunte, nous la piégeons, puis nous fermons le passage à chaque niveau concerné.',
  societe: {
    titre: 'Société de dératisation à Poissy (78300) : chercher la souris étage par étage',
    paras: [
      'Poissy rassemble **40 983 habitants** sur **12,88 km²** (Insee), sur la rive gauche de la Seine, entre le fleuve et la forêt de Saint-Germain. On y vit surtout en immeuble : **15 948 appartements** en 2023, soit **82,4 %** des logements. Dans un bâtiment collectif, votre porte palière ne marque pas la limite du problème. Derrière la cuisine passe en général une gaine qui dessert le logement du dessous, celui du dessus et, tout en bas, le sous-sol. Une souris y circule à l’abri des regards et ne sort que là où elle trouve à manger.',
      'Une **société de dératisation** qui se contenterait de poser deux pièges sous votre évier ne traiterait qu’une sortie parmi d’autres. Notre méthode consiste à reconstituer le parcours : quels étages, quelle colonne, quel local. Nous commençons chez vous, puis nous indiquons au syndic ou au bailleur ce qu’il faut ouvrir. Et quand l’immeuble n’est pas en cause, parce que l’animal est arrivé dans un sac de courses ou un carton, le traitement reste limité à l’appartement.',
      'Nos dératiseurs, tous titulaires du **Certibiocide**, viennent de Saint-Maurice et travaillent aussi le soir, le samedi et le dimanche. Pour des rongeurs plus massifs croisés près des berges ou dans un local à déchets, reportez-vous à la page [rats et dératisation à Poissy](/deratisation/poissy). Si ce sont des insectes qui filent quand la lumière s’allume, la réponse se trouve du côté des [cafards à Poissy](/cafards/poissy).',
    ],
  },
  chiffres: [
    { valeur: '82,4 %', texte: 'des logements de Poissy sont des appartements (Insee, 2023). La statistique décrit le bâti, pas les rongeurs, mais elle explique pourquoi nous parlons ici de gaines, de paliers et de syndics.', source: INSEE_POI },
    { valeur: '18 105', texte: 'résidences principales en 2023, contre 16 138 en 2017 (Insee). Près de 2 000 logements occupés de plus en six ans, ce sont des camions, des cartons et des artisans qui défilent.', source: INSEE_POI },
    { valeur: '6 mm', texte: 'environ : l’ouverture qui suffit à une souris (université de Californie). Le jour laissé autour d’un tuyau d’évacuation dépasse facilement cette mesure.', source: UC_IPM_SOURIS },
    { valeur: '40 allers-retours', texte: 'par jour, au maximum, entre le nid et la nourriture (université du Nebraska). Même dans un petit logement, elle repasse donc sans cesse devant les mêmes plinthes.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Poissy : cinq types de bâtiments, cinq manières de les inspecter',
    intro: 'De l’ancien prieuré au plateau de Beauregard, Poissy a été bâtie, démolie en partie, puis rebâtie. À partir de **1959**, de grands travaux ont transformé le centre, et des logements sociaux ont été construits en nombre dans les années 1960 (Wikipédia). Voici ce que nous vérifions selon l’époque du bâtiment.',
    zones: [
      {
        nom: 'Le vieux centre : murs épais et locaux ajoutés après coup',
        texte: 'Dans le Poissy ancien, des murs clairs en calcaire voisinent avec des immeubles plus récents. Dans certains, des portes de garage ont été ouvertes dans la maçonnerie ancienne. Ce type de raccord nous intéresse : un linteau neuf dans un mur irrégulier laisse des vides, et un local loué comme simple box n’est visité que quelques minutes par semaine. Quand un appartement du centre a des souris, nous demandons toujours ce qui se trouve au rez-de-chaussée : réserve de commerce, garage, local à poubelles, cage d’escalier avec un dessous fermé.',
        photo: photoVille('poissy', 'mur-enceinte.jpg', 'Mur ancien en pierre calcaire claire, percé de portes de garage, entre deux immeubles, à Poissy', 'Un mur ancien percé de portes : partout où l’on a ouvert la pierre pour créer un local, le tour du cadre doit être plein, sans jour de plus de **6 mm**.', 'Hydrel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mur_d%27enceinte_Poissy_001.JPG'),
      },
      {
        nom: 'La rue du 11-Novembre et les petits immeubles de brique',
        texte: 'Cet immeuble d’angle en brique, avec son pignon pointu, représente une famille de bâtiments de quelques étages. Dans une petite copropriété, il n’y a pas toujours de gardien, et la cave peut servir de débarras à tout le monde. Une souris y passe inaperçue pendant des semaines. Nous proposons aux copropriétaires un parcours simple : cave, dessous d’escalier, arrivée des réseaux, puis les cuisines alignées les unes au-dessus des autres. Le traitement gagne à être décidé en une seule fois, pour tous les lots où des traces sont visibles.',
        photo: photoVille('poissy', 'immeuble-pignon.jpg', 'Immeuble d’angle en brique coiffé d’un pignon pointu à décor de bois blanc, à Poissy', 'Quelques étages, une descente d’eau à chaque angle : sur un immeuble de ce gabarit, nous suivons les **canalisations** du sol jusqu’aux cuisines.', 'Hydrel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Immeuble,_6_rue_du_11-Novembre_(Poissy)_01.JPG'),
      },
      {
        nom: 'Entre Seine et Grande Ceinture : les pavillons de brique et de meulière',
        texte: 'L’essor industriel de la fin du XIXe siècle a fait pousser des pavillons entre le fleuve et la voie ferrée, essentiellement en rez-de-chaussée, en **brique** et en **meulière** ; la cité-jardin de l’avenue Robespierre en garde l’exemple (Wikipédia). Aujourd’hui, Poissy compte **3 058 maisons** (Insee, 2023). Sur une façade de meulière, les pierres sont irrégulières et le joint fait tout le travail. Nous examinons le soubassement à la lampe rasante, puis l’appentis, la véranda et le passage du compteur.',
        photo: photoVille('poissy', 'maison-brique.jpg', 'Maison en brique à décor de losanges et volets bleu-gris, sous un large débord de toit, à Poissy', 'Une **maison de brique** serrée contre des bâtiments plus hauts : son soubassement de pierre est la première chose que nous regarderions.', 'Hydrel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maison,_24_Rue_de_la_Lib%C3%A9ration_(Poissy)_01.JPG'),
      },
      {
        nom: 'L’île de Migneaux et le bras de Seine',
        texte: 'Parmi les îles de Poissy, **Migneaux** est la seule habitée (Wikipédia). Le risque d’inondation y est encadré de près, et l’on sait qu’une crue peut concerner aussi les secteurs situés entre la Seine et la voie ferrée. Après l’eau, on nettoie, on démonte, on remplace : chaque doublage refait est une occasion de fermer les passages, ou d’en créer. Le long du bras, des bateaux sont amarrés ; si vous habitez une péniche, notre traitement se fait aussi à bord, avec des pièges et des dispositifs clos.',
        photo: photoVille('poissy', 'migneaux.jpg', 'Le bras de Seine qui longe l’île de Migneaux à Poissy', 'Le **bras de Migneaux** : l’eau n’attire pas la souris, mais une maison riveraine doit avoir des bas de porte et des grilles en bon état.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Poissy_-_Bras_de_l%27%C3%AEle_Migneaux01.jpg'),
      },
      {
        nom: 'Beauregard au sud, puis les hameaux au-delà de la RD 113',
        texte: 'Le plateau de **Beauregard** occupe le sud de la partie bâtie. Plus loin, passé la RD 113, l’habitat se réduit aux hameaux de Béthemont et de la Bidonnière et à quelques fermes isolées (Wikipédia). Deux mondes, deux méthodes. En résidence, on part du local à déchets et de la gaine. À la campagne, on part de la grange, du poulailler ou de la réserve de bois, et l’on envisage le mulot. Dans les deux cas, le devis précise les bâtiments visités, y compris les annexes.',
        photo: photoVille('poissy', 'beauregard.jpg', 'L’église Saint-Louis de Beauregard à Poissy', 'L’église **Saint-Louis de Beauregard**, repère du plateau : dites-nous si vous habitez en résidence ou en maison, le matériel ne sera pas le même.', 'Peter Potrowl', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Poissy_-_%C3%89glise_Saint-Louis_de_Beauregard_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Poissy ou autre rongeur ? Mener l’enquête dans un appartement',
    intro: 'En immeuble, les bruits voyagent et trompent. Un tuyau qui se dilate, un voisin qui rentre tard, un pigeon sur le rebord : tout cela peut gratter la nuit. Quatre indices matériels, eux, ne trompent pas. Faites le tour de la cuisine avec une lampe avant de déplacer quoi que ce soit.',
    items: [
      {
        nom: 'Premier indice : une silhouette de 13 à 18 cm',
        texte: 'La queue comprise, bien sûr : elle prend à elle seule **7,5 à 10 cm** (université de Californie). L’animal ne pèse que **11 à 30 g** (Wikipédia), le poids d’une lettre ou deux. S’il s’est arrêté au milieu de la pièce avant de filer sous le lave-linge, notez le point de fuite, c’est là que se trouve probablement son passage. Un doute avec un jeune rat ? Regardez la tête et les pattes, plus grosses chez lui.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique**, ici sur un sol nu : dans un appartement, elle quitte rarement le bord des murs et des meubles.' },
      },
      {
        nom: 'Deuxième indice : des crottes derrière l’électroménager',
        texte: 'Tirez le four ou le réfrigérateur de quelques centimètres. Des grains noirs de **3 à 6 mm** signent la souris (université du Nebraska). Un seul animal en laisse des dizaines par jour, si bien qu’une cuisine propre la veille se retrouve marquée au réveil. En cas d’hésitation sur la taille, comparez avec notre page [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre). Santé publique France range la souris parmi les réservoirs de la **leptospirose** : gants obligatoires.',
        photo: { ...PH_CROTTES, legende: 'Une pièce de monnaie donne l’échelle : ces **crottes** ne dépassent pas quelques millimètres, contrairement à celles d’un rat.' },
      },
      {
        nom: 'Troisième indice : un meuble bas qui sent mauvais',
        texte: 'L’**odeur musquée** de l’urine s’accumule dans un espace fermé. Sous l’évier ou dans le bas de l’armoire à provisions, elle accompagne des miettes, des sachets percés, parfois des lambeaux de sopalin préparés pour le nid. Videz le meuble et regardez le panneau du fond : la découpe faite pour les tuyaux y est rarement ajustée, et c’est par là que la gaine communique avec votre vaisselle.',
        photo: { ...PH_PLACARD, legende: 'Le **fond d’un placard** après plusieurs passages : la découpe du panneau, autour des tuyaux, est à contrôler en premier.' },
      },
      {
        nom: 'Quatrième indice : un vide autour d’un tuyau',
        texte: 'Évacuation, arrivée d’eau, gaz, colonne électrique : dans une cuisine d’immeuble, tout vient du même mur. Chaque traversée devrait être scellée. L’université du Nebraska conseille de fermer dès **6 mm** avec du mortier, du treillis de cuivre, de la fibre d’inox ou un grillage fin. Un joint de silicone seul ne suffit pas : la souris peut le ronger. Nous le doublons donc toujours d’un matériau dur.',
        photo: { ...PH_FENTE, legende: 'Une souris au creux d’une **fente** de mur : à l’intérieur d’une gaine technique, un vide comparable mène d’un logement à l’autre.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui favorise les souris à Poissy : des gaines, des travaux et des emménagements',
    paras: [
      'Prenons l’âge des bâtiments. **34,1 %** des résidences principales ont été achevées entre 1946 et 1970, et **28,4 %** entre 1971 et 1990 (Insee, 2023). Dans des immeubles de cet âge, on a pu changer les chaudières, les colonnes d’eau, les tableaux électriques, puis tirer la fibre. Chaque corps de métier perce la gaine, et il suffit qu’un seul oublie de reboucher. Une souris exploite cette addition de petits oublis bien plus que l’état général de l’immeuble, qui peut être impeccable côté hall.',
      'Prenons ensuite le mouvement. **6 418 ménages** étaient installés depuis moins de cinq ans en 2023, soit **35,5 %** (Insee). Un déménagement, c’est une pile de cartons restés plusieurs jours dans une cave ou un garde-meuble, un canapé d’occasion, un logement vide pendant quelques semaines. Une souris peut voyager dans l’un et s’installer dans l’autre. Ouvrir les cartons un par un dans l’entrée, et non dans la cuisine, est une précaution qui ne coûte rien.',
      'Il y a aussi les chantiers. Entre 2006 et 2020, **2 644** résidences principales ont été achevées (Insee). Quand une parcelle est terrassée ou un vieux bâtiment vidé, les rongeurs qui s’y trouvaient peuvent chercher un autre toit. Si un chantier s’ouvre à côté de chez vous, surveillez la cave et le rez-de-chaussée sans vous affoler : ce sont des endroits où un simple contrôle visuel permet de réagir tôt.',
      'La Seine, enfin, longe la commune sur environ cinq kilomètres (Wikipédia). On lui attribue facilement tous les rongeurs de la ville, à tort. La souris se passe d’eau, celle de ses aliments lui suffit (université de Californie). Un appartement de Beauregard, sur son plateau, n’est donc pas mieux protégé qu’un autre. Ce qui compte, c’est la distance entre une nourriture accessible et un trou de la taille d’un crayon.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Poissy (78300) : le déroulé dans un logement et dans son immeuble',
    etapes: [
      { t: 'L’échange de départ', x: 'Vous envoyez une photo sur WhatsApp ou vous appelez le **07 68 07 72 19**. Nous demandons l’étage, la position de la cuisine, la présence d’une cave et ce que disent les voisins. Un appartement est traité **dès 120 € TTC**. Pour une cage d’escalier, une maison ou un local commercial, le devis est gratuit ([ce que couvrent nos prix](/tarifs/deratisation)).' },
      { t: 'La lecture du bâtiment', x: 'Chez vous d’abord : meubles bas, électroménager, coffrages, trappe de baignoire. Puis, avec l’accord du gestionnaire, gaine palière, cave et local à déchets. L’objectif est de comprendre si la souris habite votre logement ou si elle ne fait qu’y passer.' },
      { t: 'La pose', x: 'Plaques engluées derrière les plinthes, pièges mécaniques deux par deux le long du mur, à **3 mètres** les uns des autres au maximum, et postes verrouillés dans les parties communes si le foyer est ancien. L’appât agit en plusieurs jours, un piège peut prendre dès la première nuit. Sans raticide, nous utilisons l’[Ekomille](/services/deratisation-ecologique).' },
      { t: 'La fermeture', x: 'Nous scellons les traversées de tuyaux et les trous de plinthe après les captures, jamais avant. Un contrôle vérifie qu’aucune crotte fraîche n’est apparue, et un second passage a lieu si besoin. L’attestation peut être transmise au bailleur ou au syndic. La **garantie** court ensuite pendant un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Poissy (78300) : cinq cas types, du studio à l’entrepôt',
    cas: [
      { t: 'Cas type : la colonne de cuisines', x: 'Trois logements superposés signalent des crottes sous l’évier. La gaine est le point commun. Nous plaçons des plaques à chaque sortie, un dispositif fermé au pied de la colonne, et chaque traversée est rebouchée après les captures. Un traitement dans un seul de ces appartements n’aurait fait que déplacer l’animal.' },
      { t: 'Cas type : l’emménagement récent', x: 'Des bruits commencent une semaine après l’arrivée dans un appartement vide depuis l’été. Soit la souris était déjà là, soit elle est venue dans les cartons. On contrôle les deux pistes : des crottes sèches et grises signalent une présence ancienne, des crottes sombres au fond d’un carton désignent plutôt le déménagement.' },
      { t: 'Cas type : la maison de meulière mitoyenne', x: 'Cave partagée par un mur avec le voisin, soubassement à joints creux, véranda ajoutée. On traite la cave, on reprend les joints et l’on glisse une grille fine dans chaque aération. Prévenir la maison d’à côté fait gagner du temps à tout le monde.' },
      { t: 'Cas type : le restaurant sous des logements', x: 'La cuisine professionnelle nourrit, les étages abritent. Le règlement (CE) 852/2004 oblige l’exploitant à prévoir des procédures contre les nuisibles ; le syndic, de son côté, gère la gaine. Mieux vaut deux devis coordonnés qu’un traitement qui s’arrêterait au faux plafond.' },
      { t: 'Cas type : l’entrepôt ou l’atelier', x: 'Portes sectionnelles ouvertes la journée, palettes contre les murs, distributeur de friandises dans la salle de pause. Le premier travail est de créer une allée libre le long des parois ; les pièges y sont posés, protégés des chariots, et les bas de porte sont repris avec un profil rigide.' },
    ],
  },
  quiPaie: {
    titre: 'Des souris dans un immeuble de Poissy : qui prévenir, qui paie ?',
    paras: [
      'Plus d’un ménage sur deux est locataire à Poissy : **56,6 %** des résidences principales sont louées, et les HLM représentent à eux seuls **29,5 %** du total (Insee, 2023). Le point d’appui du locataire est l’article 6 de la loi du 6 juillet 1989 : le logement remis doit être exempt d’espèces nuisibles et de parasites. Un logement décent ne doit pas non plus abriter d’animaux nuisibles, rappelle service-public.fr. Écrivez au bailleur, public ou privé, avec les dates et les photos, avant d’engager une dépense de votre côté.',
      'Quand la trace vient de la gaine ou de la cave, l’interlocuteur est le gestionnaire de l’immeuble. La dératisation des parties communes figure parmi les charges récupérables (service-public.fr). Demandez que la colonne entière soit contrôlée, et non votre seul étage. En cas de désaccord, l’**ADIL** renseigne gratuitement sur les droits de chacun, et un conciliateur de justice peut aider à trouver un accord.',
      'Les propriétaires occupants, **41,6 %** des ménages, règlent le traitement de leur lot et votent celui des communs en assemblée. Notre attestation mentionne ce qui a été traité : elle sert autant au copropriétaire qui veut relancer son syndic qu’au bailleur qui veut montrer qu’il a réagi. Pour bien rédiger votre courrier : [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À quel prix faire traiter des souris dans un appartement à Poissy ?', a: '**Dès 120 € TTC**. Le montant exact dépend du nombre de pièces touchées et des trous à refermer. Vous le connaissez avant l’intervention, grâce à un devis gratuit établi sur photos. Pour un immeuble, un pavillon ou un commerce, tout se fait sur devis ([page tarifs](/tarifs/deratisation)).' },
    { q: 'J’habite au cinquième étage : une souris peut-elle vraiment monter jusque-là ?', a: 'Oui, en passant par la gaine technique, les colonnes d’eau ou un vide de cloison. L’étage protège des entrées directes par la rue, pas de celles qui se font par l’intérieur. Vérifiez le dessous de l’évier et la trappe de la baignoire, deux endroits où les tuyaux traversent le plancher.' },
    { q: 'Mon voisin nourrit-il les souris de tout l’immeuble sans le savoir ?', a: 'C’est possible, mais une seule cuisine explique rarement tout. Une cave encombrée ou un vide-ordures mal fermé jouent le même rôle. Plutôt que de chercher un coupable, demandez au syndic une visite de la colonne. Les crottes montrent où la souris mange, et la discussion devient plus simple.' },
    { q: 'Nous emménageons à Poissy le mois prochain : que contrôler avant de signer l’état des lieux ?', a: 'Ouvrez les meubles de cuisine et éclairez le fond, passez la main gantée derrière les plinthes, regardez le tour des tuyaux et la cave. Des crottes, même sèches, doivent figurer dans l’état des lieux avec une photo. Demandez aussi si le logement est resté vide, et combien de temps.' },
    { q: 'Un chantier a démarré dans ma rue et j’ai vu une souris : simple coïncidence ?', a: 'Pas forcément : terrasser ou vider un bâtiment peut pousser des rongeurs à changer d’abri. Contrôlez la cave, le local à vélos et les seuils du rez-de-chaussée. Si les traces se multiplient, prévenez le gestionnaire de votre immeuble, qui peut aussi se rapprocher du responsable des travaux.' },
    { q: 'Ma maison de meulière a des joints creusés : faut-il refaire toute la façade ?', a: 'Pas pour les souris. Seuls comptent les trous qui traversent ou qui mènent à un vide intérieur, surtout dans le premier mètre. Nous repérons ces points, vous évitez un ravalement complet. Le mortier convient aux joints ; une grille à mailles de 6 mm protège les aérations.' },
    { q: 'Sur l’île de Migneaux, la crue chasse-t-elle les souris vers les maisons ?', a: 'Une montée d’eau peut déloger des rongeurs qui vivaient au ras du sol, et ils se réfugient alors plus haut. Aucune donnée locale ne permet de dire combien. Après l’épisode, regardez le grenier et l’étage autant que la cave, et remettez en état les grilles déformées.' },
    { q: 'Le bruit vient du faux plafond de la salle de bains, est-ce une souris ?', a: 'Un grattement léger, par à-coups, qui commence une fois la lumière éteinte, va dans ce sens. Un roulement sourd évoque plutôt un tuyau. Soulevez la trappe si elle existe, cherchez des crottes, et ne mettez pas la main sans voir. Une photo prise bras tendu nous suffira pour trancher.' },
    { q: 'Peut-on traiter mon studio si le reste de l’immeuble refuse ?', a: 'Oui. Le traitement capture ce qui se trouve chez vous et nous refermons les traversées repérées dans votre logement, ce qui le protège déjà bien. La gaine, elle, restera à traiter. Gardez la trace écrite de vos demandes au syndic : elle sera utile si les souris reviennent par les communs.' },
    { q: 'Le vide-ordures ou le local poubelles peuvent-ils être la source ?', a: 'Oui, dès lors que des sacs y stagnent ou que la porte laisse un jour au sol. Une souris y trouve un repas complet à deux pas des gaines. Un nettoyage régulier, des bacs fermés et un bas de porte rigide réduisent l’attrait ; un poste verrouillé complète le dispositif si des traces existent.' },
    { q: 'Mon entreprise est installée au nord de Poissy : intervenez-vous en semaine et hors production ?', a: 'Oui, en semaine comme le week-end, tôt ou tard, selon vos contraintes. Il nous faut un plan ou quelques photos, la nature des marchandises et les zones interdites au public. Le devis distingue l’entrepôt, les bureaux et la salle de pause, trois lieux où la souris ne cherche pas la même chose.' },
    { q: 'Pourquoi ne voit-on qu’une souris quand il y en a peut-être dix ?', a: 'Parce qu’elles se déplacent la nuit, en longeant les murs, et qu’elles se ressemblent toutes. L’université de Californie donne cinq ou six petits par portée, capables de se reproduire vers cinq ou six semaines. La quantité de crottes renseigne mieux que ce que l’on aperçoit.' },
    { q: 'Combien de jours de traitement faut-il pour se débarrasser des souris dans un immeuble ?', a: 'Dans un logement isolé, les prises peuvent s’arrêter vite. Une colonne entière demande davantage, car il faut accéder à chaque appartement et laisser aux appâts le temps d’agir. Nous ne promettons pas de date avant d’avoir vu les lieux ; nous vous disons ce qui dépend de nous et ce qui dépend des accès.' },
    { q: 'Les plaques engluées gênent-elles quand on a un enfant en bas âge ?', a: 'Pas si elles sont bien cachées. Nous les glissons derrière une plinthe démontable ou un appareil lourd, là où une petite main ne passe pas. Signalez aussi un chat ou un furet : dans ce cas, nous préférons le piège en boîtier. L’emplacement de chaque dispositif vous est montré avant notre départ.' },
    { q: 'Les courses livrées à domicile peuvent-elles apporter une souris ?', a: 'C’est rare mais imaginable avec un carton resté longtemps dans une réserve. Ouvrez les colis près de la porte, jetez les emballages le soir même et vérifiez les sacs de riz ou de croquettes. Un petit trou aux bords irréguliers doit vous alerter.' },
    { q: 'Avec quoi laver le meuble où la souris a circulé ?', a: 'Avec une eau de Javel diluée : une dose de Javel, neuf doses d’eau, cinq minutes de contact, puis un essuyage au papier jetable. Aérez la pièce une demi-heure avant de commencer et portez des gants, recommandent les CDC américains. L’aspirateur est à éviter sur les crottes sèches ([risques liés à la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Une souris peut-elle provoquer une panne ou un incendie ?', a: 'Oui, l’université de Californie signale que les fils électriques rongés peuvent être à l’origine d’incendies. Un disjoncteur qui saute sans raison, une plaque de cuisson muette ou une odeur de chaud justifient de couper le circuit. C’est une urgence : faites vérifier par un électricien, puis demandez le traitement de la gaine.' },
    { q: 'Faut-il boucher les trous soi-même avant l’arrivée du technicien ?', a: 'Non, sauf un : l’espace sous la porte de la chambre, avec une serviette. Fermer trop tôt pousse la souris vers une autre sortie, voire la bloque dans la cloison. Repérez plutôt les ouvertures et marquez-les d’un ruban adhésif. L’article [par où entrent les souris](/blog/souris-par-ou-entrent-elles) aide à n’en oublier aucune.' },
    { q: 'Et si j’habite Achères, Villennes ou Saint-Germain, venez-vous aussi ?', a: 'Oui. À l’est, la commune voisine a sa propre page : [souris à Saint-Germain-en-Laye](/souris/saint-germain-en-laye). Pour Achères, Carrières-sous-Poissy, Villennes-sur-Seine, Orgeval, Chambourcy et les autres communes limitrophes, partez de la page [souris dans les Yvelines](/souris/yvelines) ou appelez-nous directement.' },
    { q: 'Que se passe-t-il si une souris réapparaît six mois après ?', a: 'La garantie dure **un an** : nous revenons dans le logement traité et nous cherchons pourquoi l’animal a pu entrer de nouveau. S’il passe par une partie commune qui n’avait pas été traitée, nous vous le disons et nous vous aidons à décrire la situation au gestionnaire.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_POI, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Poissy et les souris : ce qu’il faut savoir quand on vit en immeuble',
      points: [
        '**Tarif** : dès 120 € TTC en appartement ; le reste sur [devis gratuit](/tarifs/deratisation).',
        '**Le chemin** : la gaine technique, avec ses tuyaux et ses trous oubliés.',
        '**Le bon réflexe** : interroger les voisins du dessus et du dessous.',
        '**L’erreur classique** : boucher avant d’avoir capturé.',
        '**Le courrier** : écrit, daté, illustré, adressé au bailleur ou au syndic.',
        '**Le traitement** : captures, fermeture des traversées, contrôle.',
        '**La garantie** : une protection d’un an sur le logement traité.',
      ],
    },
    barometre: 'Tous les pourcentages de cette page concernent les logements et les ménages de Poissy, d’après le recensement 2023 : aucun ne mesure une population de souris. Les informations sur l’animal proviennent des universités de Californie et du Nebraska. Pour une présentation générale de nos interventions, consultez [notre service contre les souris](/services/souris).',
    interventionNote: 'Un appartement, une cuisine, une plaque posée au bon endroit : c’est exactement le cas raconté dans [notre intervention à Paris 11e](/blog/souris-plaque-engluee-paris-11), avec les photos prises sur place. Vous louez votre logement à des voyageurs de passage ? Lisez aussi [une souris dans un meublé de tourisme](/blog/souris-airbnb-saint-maur-des-fosses).',
    methodes: {
      titre: 'Quel dispositif contre les souris à Poissy, logement par logement ?',
      intro: 'Le choix dépend de deux questions : qui peut accéder au dispositif, et combien d’animaux sont en cause ? Voici comment nous répondons, du studio à la partie commune.',
      items: [
        { t: 'Dans un studio ou un deux-pièces', x: 'Des plaques engluées et un ou deux pièges bien placés suffisent si la souris est seule. Nous travaillons sous l’évier et derrière le réfrigérateur, sans encombrer la pièce.' },
        { t: 'Dans un appartement familial', x: 'Pièges en boîtier, posés hors d’atteinte des enfants. Les chambres restent libres de tout dispositif quand les traces s’arrêtent au couloir.' },
        { t: 'Dans la gaine et la cave', x: 'Le poste d’appâtage fermé à clé trouve ici sa place. Il contient un biocide réservé aux professionnels, posé par un technicien Certibiocide.' },
        { t: 'Dans un local sans passage quotidien', x: 'Le piège connecté prévient lorsqu’il s’est déclenché. Une cave ou une réserve fermée n’a plus besoin d’être ouverte au hasard.' },
        { t: 'Dans un lieu où tout raticide est exclu', x: 'L’[Ekomille capture en série](/services/deratisation-ecologique) sans appât empoisonné. Il convient aux jardins, aux dépendances et aux annexes des maisons du plateau.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Poissy : pourquoi un immeuble a besoin d’une société de dératisation qui ouvre les gaines',
      items: [
        { t: 'Nous parlons au syndic', x: 'Un constat clair, avec les étages concernés, vaut mieux qu’un long débat en réunion.' },
        { t: 'Nous distinguons passage et nid', x: 'Une souris qui traverse votre cuisine ne se traite pas comme une souris qui y élève ses petits.' },
        { t: 'Nous employons des techniciens certifiés', x: 'Le Certibiocide est la condition pour manipuler les appâts professionnels. Aucun de nos intervenants n’en est dispensé.' },
        { t: 'Nous n’imposons pas le raticide', x: 'Pièges, plaques et Ekomille couvrent une grande partie des situations. Le poste à clé vient quand il est justifié.' },
        { t: 'Nous chiffrons à l’avance', x: 'Votre devis gratuit sépare le logement et les parties communes, afin que chacun sache ce qu’il règle.' },
        { t: 'Nous restons discrets sur le palier', x: 'Un véhicule sans marquage peut être demandé lors de la prise de rendez-vous : vos voisins n’ont pas à savoir.' },
      ],
    },
    attente: {
      titre: 'Une souris chez vous à Poissy ce soir : cinq choses à faire, cinq à éviter',
      faire: [
        'Fermer la **porte de la cuisine** et poser un linge roulé en bas.',
        'Sortir la **poubelle** avant la nuit et essuyer le plan de travail.',
        'Vider le **meuble sous l’évier** pour éclairer le passage des tuyaux.',
        'Demander aux **voisins de la même colonne** s’ils ont vu quelque chose.',
        'Envoyer un **premier message écrit** au bailleur ou au syndic.',
      ],
      eviter: [
        'Remplir la **gaine de mousse** expansive, que la souris ronge.',
        'Laisser une **gamelle pleine** pendant la nuit.',
        'Poser du **raticide du commerce** sous l’évier, à portée d’un enfant.',
        'Passer l’**aspirateur** sur les crottes.',
        'Jeter le **sachet rongé** avant de l’avoir photographié.',
      ],
      note: 'Pour organiser la cuisine en attendant le traitement, sans tout vider, suivez [notre guide de la souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Dès 120 € TTC pour un appartement à Poissy. Pour une cage d’escalier, une cave commune, un pavillon de brique ou un local d’activité, nous établissons un devis gratuit, sur photos ou après visite, en séparant ce qui revient à l’occupant et ce qui dépend du gestionnaire.',
    garantie: {
      titre: 'Garantie d’un an à Poissy : ce qu’elle couvre dans un immeuble',
      paras: [
        'Votre logement a été traité et les passages refermés. Si une souris y revient au cours des douze mois, nous reprenons l’enquête et le traitement. Les travaux restent la première cause à examiner : une colonne remplacée ou une cuisine refaite rouvre des trous derrière les meubles.',
        'La garantie s’applique aux locaux désignés sur le devis. Un appartement traité seul est couvert, la gaine de l’immeuble ne l’est que si elle faisait partie de l’intervention. Voilà pourquoi nous conseillons de traiter la colonne entière quand plusieurs étages sont touchés.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, bureaux et sites d’activité de Poissy : garder la souris dehors',
      intro: 'Dans le nord de la commune, entre la Seine et les voies ferrées, se concentrent les zones d’activités (Wikipédia). Le centre, lui, mêle commerces et logements. Nos interventions professionnelles tiennent compte de cette proximité : une réserve mal fermée concerne aussi les habitants du dessus.',
      items: [
        { t: 'Cuisines professionnelles', x: 'Contrôle de la plonge, de la réserve sèche et du passage des fluides. Le traitement se fait après le service, avec une attestation pour vos obligations d’hygiène.' },
        { t: 'Hôtels et meublés', x: 'L’Insee recense deux hôtels classés dans la commune. Pour un hébergement, le traitement se fait chambre libérée, et nous vérifions aussi l’office et les gaines de l’étage.' },
        { t: 'Bailleurs et syndics', x: 'Un traitement par colonne ou par bâtiment, organisé avec le gestionnaire pour l’accès aux logements, et une attestation à classer.' },
        { t: 'Ateliers, entrepôts, bureaux', x: 'Pièges protégés le long des parois, seuils repris, passages de câbles obturés. La salle de pause est traitée en même temps que le stock.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : cinq règles d’immeuble pour ne plus revoir de souris à Poissy',
      items: [
        { t: 'Une gaine refermée après chaque chantier', x: 'Plombier, électricien, installateur de fibre : le rebouchage doit faire partie de la commande. Le syndic peut le vérifier d’un coup d’œil à chaque palier.' },
        { t: 'Des caves que l’on peut balayer du regard', x: 'Ni nourriture, ni litière, ni textile en sac plastique. Un sol dégagé montre les crottes avant que la souris ne monte.' },
        { t: 'Une cuisine sans repas de nuit', x: 'Miettes sous le grille-pain, casserole sale, croquettes en libre-service : trois habitudes à perdre pour la rendre moins intéressante.' },
        { t: 'Un local à déchets qui ferme', x: 'La porte doit toucher le sol et les couvercles se rabattre. Signalez une charnière cassée, c’est une petite réparation.' },
        { t: 'Un tableau d’affichage utile', x: 'Une note dans le hall invitant chacun à signaler les premières traces fait gagner des semaines sur une infestation.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Poissy (78300) : les cas où il faut décrocher son téléphone tout de suite',
      paras: [
        'Il y a **urgence** quand une prise noircit ou qu’un câble est à nu, quand une personne fragile dort dans la pièce, ou quand une cuisine professionnelle doit servir le lendemain. Coupez l’alimentation du circuit touché, isolez la pièce et mettez les aliments ouverts à la poubelle.',
        'Appelez le **07 68 07 72 19**, tous les jours, y compris en soirée, ou écrivez sur WhatsApp. Donnez l’adresse, l’étage, le digicode et le nom du gestionnaire si vous le connaissez. L’exterminateur traite d’abord la pièce exposée, puis organise la suite avec les accès aux parties communes.',
      ],
    },
    mairieNote: 'Vous vivez à Poissy et votre bailleur ne répond pas malgré vos courriers ? La mairie peut être informée d’un problème de salubrité dans un logement, et l’ADIL des Yvelines renseigne sur la marche à suivre. Sur un trottoir ou dans un square, le signalement se fait directement auprès des services de la ville.',
  },
}
export default fiche
