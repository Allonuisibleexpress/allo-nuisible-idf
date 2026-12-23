import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Saint-Germain-en-Laye (avec Fourqueux), refonte du 23/12/2026. Faits sur la ville : infos.py (Insee 78551), tableaux Insee
// RP 2023 (22 547 logements, 936 résidences secondaires et logements occasionnels, 2 889 résidences principales d’avant 1919, 2 485
// logements d’une pièce, statut d’occupation, six hôtels) et dossier derat-blocs (article Wikipédia : forêt, 73 % d’espace rural,
// plateau calcaire, vallon du ru de Buzot, cités isolées du nord, étangs issus de sablières, commune nouvelle avec Fourqueux).
// Limitrophes avec page souris : Poissy (ouest) et Conflans-Sainte-Honorine (nord, îles rattachées à cette commune).
// Écartés : direction du Pecq et de Poissy par la RD 190 (inversée dans l’article), altitudes manquantes, station d’épuration, parc agricole,
// noms de musées et d’écoles, date du marché, présence de caves ou de rongeurs dans un lieu nommé.
const GEO = geo('78551', 'Saint-Germain-en-Laye')
const WIKI_VILLE = wiki('Saint-Germain-en-Laye', 'forêt, occupation du territoire, vallon du ru de Buzot, cités isolées, étangs, Fourqueux, transports')
const INSEE_SGL = { label: 'Insee, dossier complet, Saint-Germain-en-Laye (78551) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78551' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un parquet qui craque, une cheminée condamnée, une maison rouverte après trois semaines d’absence, et la forêt au bout de l’avenue : à Saint-Germain-en-Laye, un petit bruit nocturne peut avoir plusieurs auteurs. Nous commençons par mettre un nom sur l’animal, nous capturons la souris là où elle vit, puis nous refermons les murs sans abîmer l’ancien.',
  societe: {
    titre: 'Société de dératisation à Saint-Germain-en-Laye (78100) : identifier d’abord, traiter ensuite',
    paras: [
      'Saint-Germain-en-Laye est la commune la plus vaste des Yvelines : **53,09 km²** pour **45 931 habitants** (Insee), et près des trois quarts du territoire en espace rural, presque entièrement couvert par la forêt (Wikipédia). Les habitations se concentrent au sud, entre les arbres et la limite communale. Cette géographie change la première question à poser. Dans un immeuble du centre, un rongeur gris de quelques centimètres est très probablement une souris domestique. Dans une maison de lisière, il peut s’agir d’un mulot, voire d’un lérot dans les combles.',
      'Une bonne **société de dératisation** ne pose donc rien avant d’avoir regardé les crottes, les restes de nourriture et l’endroit du bruit. Le choix du piège, sa place et l’ouverture à fermer en dépendent. Ce temps d’observation fait gagner des jours : traiter une cuisine alors que l’animal vit au grenier ne sert à rien. L’identification peut commencer à distance, avec vos photos, avant même le devis.',
      'Nos techniciens possèdent le **Certibiocide** et rejoignent la ville depuis Saint-Maurice, sept jours sur sept, soirées et week-ends compris. Ils se déplacent aussi à **Fourqueux**, réuni à Saint-Germain dans une commune nouvelle. Un animal de la taille d’une main, un trou large dans une pelouse, un bruit lourd dans une cave ? Voyez plutôt [la dératisation à Saint-Germain-en-Laye](/deratisation/saint-germain-en-laye). Des piqûres groupées sur les chevilles après le passage d’un rongeur ou d’un chat mènent, elles, vers [les puces à Saint-Germain](/puces/saint-germain-en-laye).',
    ],
  },
  chiffres: [
    { valeur: '936 logements', texte: 'sont des résidences secondaires ou des logements occasionnels (Insee, 2023). Le chiffre compte des logements, pas des infestations, mais il invite à la prudence : une maison fermée ne prévient personne quand une souris y entre.', source: INSEE_SGL },
    { valeur: '2 889', texte: 'résidences principales ont été achevées avant 1919, soit 14,3 % (Insee, 2023) : planchers sur solives, doublages, conduits hors service, voilà ce que nous vérifions dans le bâti ancien.', source: INSEE_SGL },
    { valeur: '2 à 3 ans', texte: 'c’est la longévité d’une souris à l’abri, contre moins d’un an dehors (Wikipédia). Un grenier au sec lui est plus favorable que la plus belle des lisières.', source: WIKI_HOUSE_MOUSE },
    { valeur: '18 à 21 jours', texte: 'suffisent à une gestation (université de Californie). Le temps de vacances un peu longues, une femelle entrée seule peut avoir mis bas.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Saint-Germain-en-Laye et Fourqueux : cinq adresses types, du pavé à la forêt',
    intro: 'Le noyau historique, dense, est né près du château. Les constructions ont ensuite gagné le vallon du **ru de Buzot**, avec de grands immeubles puis des lotissements (Wikipédia). Ajoutez la forêt au nord et l’ancien village de Fourqueux au sud : l’inspection ne peut pas être la même partout.',
    zones: [
      {
        nom: 'La rue Saint-Louis et les rues étroites du centre',
        texte: 'Façades continues, volets, fenêtres de toit : dans cette partie de la ville, les immeubles peuvent se toucher. Une souris n’a pas besoin de ressortir dans la rue pour changer d’adresse si deux bâtiments partagent un plancher ou un mur creux. Nous vérifions en premier le pied des murs, l’arrière des boutiques quand il y en a, puis les soupentes, où des lucarnes et des coffrages laissent des angles que l’on ne voit jamais. Le traitement d’un appartement ancien se prépare avec le voisin mitoyen, pas seulement avec celui du dessous.',
        photo: photoVille('saint-germain-en-laye', 'rue-saint-louis.jpg', 'Une rue du centre ancien de Saint-Germain-en-Laye et ses façades', 'La **rue Saint-Louis** et ses toits habités : sous une lucarne, le vide derrière la cloison inclinée est un abri à contrôler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Saint_Louis_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_2.jpg'),
      },
      {
        nom: 'Les demeures à toit mansardé, comme à la cité Médicis',
        texte: 'Persiennes, portes cintrées, lucarnes : derrière une façade mitoyenne de cette allure, l’intérieur peut avoir été remanié plusieurs fois. Un ancien escalier de service fermé, un monte-plats, un conduit de cheminée obturé par une simple plaque forment alors des colonnes vides. La souris les utilise comme nous utilisons l’escalier. Nous cherchons ces volumes perdus en comparant les pièces d’un étage à l’autre, puis nous glissons les pièges aux points de sortie, sans toucher aux moulures ni au parquet.',
        photo: photoVille('saint-germain-en-laye', 'maisons-bourgeoises.jpg', 'Façades mitoyennes à toits mansardés, persiennes blanches et portes cintrées, à Saint-Germain-en-Laye', 'Façades soignées, toits **mansardés** : dans une maison de ce type, le dégât se cherche derrière le décor, au dos des boiseries et des placards.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Saint-Germain-en-Laye_(78)_Cit%C3%A9_M%C3%A9dicis_763.jpg'),
      },
      {
        nom: 'Le vallon du ru de Buzot et la gare de Grande Ceinture',
        texte: 'Le ru coule sous terre sur une grande partie de son parcours, la déviation de la RN 13 suit le fond du vallon et la ligne de Grande Ceinture le franchit en viaduc. Autour, la ville s’est étendue après la guerre : **61,6 %** des résidences principales de la commune datent des années **1946 à 1990** (Insee, 2023). Grands collectifs d’un côté, lotissements de l’autre. Dans un immeuble, nous demandons à voir la gaine et le local à déchets ; dans un pavillon, la porte du garage et la trappe du vide sanitaire.',
        photo: photoVille('saint-germain-en-laye', 'gare-gc.jpg', 'La gare de Saint-Germain-en-Laye Grande Ceinture, bâtiment de brique et de pierre aux volets verts', 'La gare de **Grande Ceinture** : si vous habitez ce secteur, dites-nous au téléphone s’il s’agit d’un immeuble ou d’un pavillon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Saint_Germain_Laye_Grande_Ceinture_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_1.jpg'),
      },
      {
        nom: 'La forêt, ses étangs et les cités isolées du nord',
        texte: 'Au nord, d’anciennes sablières sont devenues des plans d’eau, dont l’**étang du Corra**. Quelques cités vivent à l’écart, celle de la Garenne face à Conflans, celle du Grand-Cormier au milieu des voies et des arbres (Wikipédia). Une habitation entourée de bois peut recevoir des visiteurs que le centre-ville ne connaît guère. Le mulot peut entrer à l’automne et y entasser des graines ; la souris domestique, elle, s’installe pour de bon. Le contenu du nid et des réserves nous aide à les départager.',
        photo: photoVille('saint-germain-en-laye', 'etang-du-corra.jpg', 'L’étang du Corra, en lisière de la forêt de Saint-Germain', 'L’**étang du Corra** et ses rives boisées : un milieu boisé peut abriter d’autres rongeurs, à ne pas confondre avec la souris des maisons.', 'Stefi123', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1030704_Etang_du_Corra.JPG'),
      },
      {
        nom: 'Fourqueux (78112), son vieux village et ses jardins',
        texte: 'Fourqueux a gardé son église de pierre au clocher de brique et son allure de village. Dans une maison ancienne de ce secteur, l’épaisseur des murs rassure à tort : la maçonnerie est solide, mais ses joints et le tour des tuyaux le sont moins. Le jardin ajoute ses propres étapes, abri à outils, compost, tas de bûches, niche. Nous dessinons avec vous le trajet probable entre ces points et la cuisine. Il suffit parfois de déplacer un tas de bois et de fermer deux orifices pour que le traitement tienne dans la durée.',
        photo: photoVille('saint-germain-en-laye', 'fourqueux.jpg', 'L’église du vieux village de Fourqueux', 'Le vieux village de **Fourqueux** : devant un mur de pierre ancien, c’est l’état des joints au ras du sol qui nous intéresse.', 'Henrysalome', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fourqueux_%C3%89glise1.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Souris domestique, mulot ou lérot à Saint-Germain-en-Laye ? Apprendre à lire les traces',
    intro: 'La forêt complique l’enquête, et c’est ce qui la rend nécessaire. Un mot sur les horaires d’abord : la souris est surtout active après la tombée de la nuit et avant l’aube (université du Nebraska). Un tapage en plein milieu de la journée, dans un toit, doit faire envisager un autre animal.',
    items: [
      {
        nom: 'Le portrait de la souris des maisons',
        texte: 'Pelage gris brun presque uniforme, oreilles bien visibles, longue queue fine. Elle atteint **13 à 18 cm** avec la queue, laquelle mesure déjà **7,5 à 10 cm** (université de Californie), pour un poids de **11 à 30 g** (Wikipédia). Un ventre blanc très net et de grands yeux orientent vers le mulot. Une photo floue, prise au téléphone depuis le pas de la porte, nous permet déjà d’écarter une ou deux hypothèses.',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** : robe grise sans contraste marqué, ce qui la distingue de ses cousines des bois.' },
      },
      {
        nom: 'La taille et la place des crottes',
        texte: 'Comptez **3 à 6 mm** pour une crotte de souris, et de 50 à 75 par animal et par jour (université du Nebraska). Leur emplacement parle : le long d’une plinthe de cuisine, c’est un trajet ; rassemblées près d’un tas de noyaux au grenier, c’est un garde-manger. N’y touchez pas à mains nues. La souris compte parmi les réservoirs de la **leptospirose** selon Santé publique France, et l’université de Californie mentionne la salmonellose.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes** photographiées à côté de pièces : la même image prise dans votre grenier vaut mieux qu’une longue description.' },
      },
      {
        nom: 'Le placard de la maison fermée',
        texte: 'On rouvre la porte, une **odeur musquée** saisit, un paquet de céréales est en miettes. Dans un logement inoccupé, la souris ne se cache plus, et les traces se voient en pleine étagère. Le nid peut être dans un matelas roulé, un tiroir de linge, une boîte de jeux : tout ce qui se déchire lui convient. Avant de ranger, photographiez chaque pièce, puis suivez les crottes jusqu’à leur point le plus dense.',
        photo: { ...PH_PLACARD, legende: 'Un **bas de placard** après une absence : la quantité de crottes renseigne sur la durée du séjour de l’animal.' },
      },
      {
        nom: 'Les ouvertures du bâti ancien',
        texte: 'Une plinthe décollée, un trou de conduit, une pierre qui a bougé, une lame de parquet raccourcie : **6 mm** suffisent. Dans l’ancien, nous évitons les réparations visibles. Fibre d’inox ou treillis de cuivre glissés au fond du vide, mortier adapté dans la pierre, grille fine derrière une aération d’époque : ce sont les matériaux que préconise l’université du Nebraska, et ils disparaissent sous une finition. Le tour complet des accès : [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Un décalage entre la **pierre et le mur**, et une jeune souris y disparaît : à Fourqueux comme au centre, c’est au pied des façades qu’il faut se baisser.' },
      },
    ],
  },
  local: {
    titre: 'Saint-Germain-en-Laye, ses souris et ses logements qui se vident et se remplissent',
    paras: [
      'La vie d’une ville résidentielle est faite d’absences. On part l’été, on garde un appartement pour quelques week-ends, on loue une chambre d’étudiant neuf mois sur douze. L’Insee compte **936** résidences secondaires ou logements occasionnels et **968** logements vacants en 2023. Dans un logement sans habitants, aucune lumière ne dérange l’animal et personne ne remarque le premier sachet percé. Une seule visite à mi-parcours, lampe à la main, change tout.',
      'Les petites surfaces ont leur propre logique. **2 485** résidences principales n’ont qu’une pièce, soit **12 %** (Insee, 2023). Dans un studio, le lit, la cuisine et les provisions tiennent dans vingt pas. La souris y est vite repérée, mais il est difficile de dormir à côté. C’est un cas où nous préférons des plaques posées hors de vue et des pièges en boîtier, avec un rebouchage soigné autour de l’évier et du radiateur.',
      'Le plateau sur lequel est bâti le centre est calcaire, avec une couche de sable par-dessous (Wikipédia). Rien ne prouve que ce sol favorise les rongeurs. Le point à surveiller est plutôt la maçonnerie ancienne, dont les joints se creusent avec le temps. Si votre maison s’appuie sur un vieux mur de clôture, son pied mérite un coup d’œil chaque année, à la fin de l’été.',
      'Quant à la forêt, elle n’est ni une menace ni une excuse. Les animaux qui y vivent n’ont aucune raison d’entrer chez vous si rien ne les y invite. La souris domestique, d’ailleurs, reste en général à moins de **9 mètres** de son nid (université de Californie) : une souris vue dans votre cuisine habite chez vous ou juste à côté, pas au carrefour de la croix de Noailles. C’est une bonne nouvelle, car le problème est à portée de main.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Saint-Germain-en-Laye (78100) : quatre temps, sans abîmer la maison',
    etapes: [
      { t: 'Nommer l’animal', x: 'Photo des crottes, vidéo, description du bruit : écrivez-nous sur WhatsApp ou appelez le **07 68 07 72 19**. Une fois la souris confirmée, le prix est connu : **dès 120 € TTC** pour un appartement, sur devis gratuit pour une maison de famille, un hôtel ou un commerce ([grille complète](/tarifs/deratisation)).' },
      { t: 'Trouver les volumes cachés', x: 'Nous comparons les étages, soulevons les trappes, éclairons l’arrière des radiateurs et le fond des placards. Dans l’ancien, le plan officiel et la réalité diffèrent. Le technicien note chaque passage et vous le montre avant de travailler.' },
      { t: 'Capturer proprement', x: 'Des pièges mécaniques ou connectés sont disposés par paires, à **3 mètres** d’intervalle au plus, contre les parois. Les plaques engluées vont derrière les meubles. Le poste verrouillé, avec un appât réservé aux professionnels, est gardé pour les caves et les foyers étendus. Vous préférez éviter tout raticide : l’[Ekomille](/services/deratisation-ecologique) prend le relais.' },
      { t: 'Refermer avec le bon matériau', x: 'On ne traite pas une boiserie comme un mur de garage. Chaque trou reçoit une réponse adaptée à son support, après la dernière capture. Un contrôle suit, complété par un second passage si besoin. Vous gardez une attestation et une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Saint-Germain-en-Laye (78100) : cinq scénarios types expliqués',
    cas: [
      { t: 'Scénario type : le retour de vacances', x: 'Crottes sur le plan de travail, coussin éventré, silence complet. L’animal peut être parti dans le mur en vous entendant. On aère, on photographie, on ne nettoie que la cuisine, et l’on commence le traitement par des pièges, sur la piste encore visible. Le trou se trouve plus vite ainsi.' },
      { t: 'Scénario type : l’appartement ancien avec parquet', x: 'Des bruits courent sous les lames, d’une pièce à l’autre. Les pièges vont aux extrémités, près des plinthes disjointes et des passages de radiateur. Aucun appât n’est déposé sous le plancher, pour ne pas risquer un cadavre inaccessible.' },
      { t: 'Scénario type : la maison en lisière', x: 'Des coques de noisettes dans l’isolant et des grattements en octobre. Avant tout traitement, on vérifie s’il s’agit d’une souris, d’un mulot ou d’un lérot. La suite dépend de la réponse ; dans tous les cas, l’avancée de toit, les gouttières et les aérations sont inspectées.' },
      { t: 'Scénario type : la chambre d’hôtel ou le meublé', x: 'Une crotte vue par un client suffit à gâcher un séjour. La chambre est neutralisée, les deux chambres voisines sont contrôlées, l’office et la bagagerie aussi. Nous venons avec un véhicule banalisé si vous le souhaitez, et l’attestation rejoint votre dossier d’hygiène.' },
      { t: 'Scénario type : la boutique alimentaire du centre', x: 'Le stock est petit, la rue étroite, la réserve parfois voûtée. Les exploitants doivent disposer de procédures contre les nuisibles (règlement (CE) 852/2004). Nous installons des dispositifs fermés à distance des produits, et nous vérifions la porte arrière et le soupirail avant la remise en place des étagères.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Saint-Germain-en-Laye : la facture revient-elle au propriétaire, au locataire, au syndic ?',
    paras: [
      'La ville est partagée en deux moitiés presque égales : **49,1 %** de propriétaires occupants et **46,2 %** de locataires, les HLM représentant **16,6 %** de l’ensemble (Insee, 2023). Le reste est logé gratuitement. Les premiers décident seuls pour l’intérieur de leur logement. Dans un immeuble ancien divisé en quelques lots, ils ont intérêt à voter un traitement commun, car les murs creux ignorent les limites de propriété.',
      'Pour un logement loué en résidence principale, l’article 6 de la loi du 6 juillet 1989 veut qu’il soit remis exempt de nuisibles et de parasites, et service-public.fr en fait un critère de décence. Un étudiant ou un salarié en mobilité peut donc écrire à son bailleur dès les premières crottes. Si une discussion s’engage sur l’entretien du logement, gardez des preuves datées et demandez conseil à l’**ADIL** avant toute démarche.',
      'Les parties communes relèvent du syndic : cave, cour, local à déchets, combles non privatifs. Leur dératisation est une charge récupérable (service-public.fr), répartie ensuite entre les occupants. Pour savoir comment présenter votre demande et quelles pièces joindre, notre dossier [qui paie en cas de nuisibles](/blog/nuisibles-location-copropriete-qui-paie) passe en revue les cas courants.',
    ],
  },
  faq: [
    { q: 'Combien prévoir pour un traitement anti-souris à Saint-Germain-en-Laye ?', a: '**Dès 120 € TTC** pour un appartement, studio compris. Une maison sur plusieurs niveaux, un hôtel ou une boutique fait l’objet d’un devis gratuit. Ce qui pèse dans le calcul : le nombre d’étages, les combles, la cave et les finitions demandées. Détails sur la page [prix d’une dératisation](/tarifs/deratisation).' },
    { q: 'J’habite près de la forêt : comment savoir si c’est un mulot ?', a: 'Regardez le ventre et les réserves. Le mulot a le ventre clair et stocke des graines ou des noisettes, la souris domestique grignote ce qu’elle trouve dans vos placards. Envoyez-nous une photo de l’animal ou des coques. Dans les deux cas, on ferme les accès ; seul le choix des pièges et des emplacements change.' },
    { q: 'Je rouvre une maison restée fermée tout l’hiver, par quoi commencer ?', a: 'Par les fenêtres : aérez au moins une demi-heure. Photographiez ensuite les pièces sans rien déplacer, mettez des gants, puis contrôlez cuisine, literie et chaufferie. Jetez les aliments entamés. Si les crottes sont présentes dans plusieurs pièces, appelez avant de nettoyer : elles nous mènent au nid et rendent le traitement plus précis.' },
    { q: 'Peut-on traiter les souris sans démonter un parquet ancien ?', a: 'Oui, c’est même notre façon habituelle de procéder. Les souris qui passent sous un plancher en ressortent pour manger. Nous travaillons à ces sorties : plinthes, pied de radiateur, angle de cheminée. Une lame n’est soulevée que si elle est déjà mobile et si vous êtes d’accord.' },
    { q: 'La cheminée condamnée du salon peut-elle servir de passage ?', a: 'Oui, si la plaque de fermeture laisse un jour sur les côtés. Le conduit relie plusieurs niveaux et reste vide. Écartez le meuble placé devant, cherchez des crottes sur l’âtre et passez la main, gantée, le long du cadre. Une grille fine ferme l’accès en laissant l’air circuler.' },
    { q: 'Vous déplacez-vous à Fourqueux comme au centre-ville ?', a: 'Oui, Fourqueux fait partie de la même commune depuis sa fusion avec Saint-Germain, même si son code postal reste **78112**. Précisez-le lors de l’appel, avec le nom de la rue. Pour une maison de village, signalez aussi la cave, l’abri de jardin et les bâtiments accolés.' },
    { q: 'Mon fils loue un studio près du RER : qui doit agir ?', a: 'Le locataire signale, le bailleur fait traiter, car il doit fournir un logement sans nuisibles. Un message écrit avec trois photos suffit pour commencer. En parallèle, votre fils peut mettre ses provisions en boîtes et demander à l’étage si d’autres ont vu la même chose.' },
    { q: 'Des souris entre deux locataires, cela retarde-t-il la remise des clés ?', a: 'Cela dépend de l’étendue. Un logement vide se traite facilement, puisque tout est accessible. Prévoyez l’intervention avant les peintures : les trous seront ainsi rebouchés sous la finition. L’attestation peut ensuite être jointe à l’état des lieux d’entrée.' },
    { q: 'Mes combles sont aménagés sous un toit mansardé : où la souris se cache-t-elle ?', a: 'Dans le triangle perdu entre la cloison et la pente du toit. On y accède par une petite porte, un placard ou une trappe. S’il n’y en a aucune, un piège peut être posé à la sortie du passage. Notre article sur [les souris dans les cloisons](/blog/souris-dans-les-murs-cloisons) montre comment localiser le bruit.' },
    { q: 'Un hôtel peut-il demander un traitement discret ?', a: 'Oui, en urgence comme en prévention. Nous venons avec un véhicule banalisé sur demande, à l’heure qui gêne le moins vos clients. Décrivez la chambre, son étage et ce qui se trouve de l’autre côté des murs. Pour un exemple concret en hébergement, lisez [une souris dans un gîte en location](/blog/souris-piege-glu-gite-location).' },
    { q: 'Faut-il craindre une souris vue une seule fois dans le jardin ?', a: 'Non, un petit rongeur dehors n’a rien d’anormal dans une commune où la forêt domine. Contentez-vous de vérifier que la maison est fermée : bas de porte, soupiraux, passage du robinet extérieur. La situation change si vous trouvez des crottes à l’intérieur.' },
    { q: 'Les réserves de graines pour oiseaux posent-elles un problème ?', a: 'Oui, si elles restent en sac dans l’abri ou au garage. Transvasez-les dans un bidon métallique et balayez ce qui tombe sous la mangeoire. Placez celle-ci loin des fenêtres. Vous continuerez à nourrir les oiseaux sans inviter la souris au pied du mur.' },
    { q: 'Le chien a senti quelque chose derrière la bibliothèque, est-ce fiable ?', a: 'C’est un bon signal, pas une preuve. Videz la rangée du bas et cherchez des crottes, du papier déchiré, une odeur musquée. Ne laissez pas l’animal gratter la cloison. Prévenez-nous de sa présence : les pièges seront placés en boîtier ou dans une pièce où il ne va pas.' },
    { q: 'Combien de temps après la pose peut-on s’attendre à ne plus entendre de bruit ?', a: 'Les pièges agissent dès qu’une souris s’y présente, un appât demande plusieurs jours. Dans une grande maison ancienne, le bruit peut aussi se déplacer avant de cesser. Notez ce que vous entendez, pièce par pièce : ce carnet guide le contrôle mieux qu’une impression générale.' },
    { q: 'Des livres et des papiers rongés, comment les protéger ?', a: 'La souris déchire le papier pour garnir son nid. Décollez la bibliothèque du mur de quelques centimètres, rangez les documents précieux dans des caisses rigides fermées et évitez les cartons au sol. Après le traitement, le trou derrière le meuble doit être fermé avant de tout remettre en place.' },
    { q: 'Comment nettoyer un grenier souillé sans prendre de risques ?', a: 'Aérez une demi-heure, puis humidifiez les crottes avec une part d’eau de Javel pour neuf parts d’eau, attendez cinq minutes et ramassez au papier, avec des gants. Ne balayez pas à sec et n’aspirez pas (CDC). Un isolant très souillé se retire en sac fermé, plutôt que de le secouer.' },
    { q: 'Les appareils à ultrasons fonctionnent-ils dans une grande maison ?', a: 'Leur effet est jugé très limité par l’université de Californie, et une maison à plusieurs étages multiplie les murs et les meubles entre l’appareil et l’animal. Dépensez plutôt cette somme en grilles et en bas de porte. Nous détaillons ce point dans [ultrasons et rongeurs](/blog/ultrasons-anti-rongeurs-efficaces).' },
    { q: 'Quel est le meilleur endroit pour un piège dans une cuisine ancienne ?', a: 'Entre le mur et le premier meuble, là où les crottes sont les plus fraîches. La souris longe les parois et traverse peu les espaces ouverts. Posez l’appareil perpendiculaire au mur, côté détente vers la plinthe. D’autres emplacements sont illustrés dans [où poser un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Quelles villes autour de Saint-Germain-en-Laye ont une page dédiée aux souris ?', a: 'À l’ouest, [Poissy](/souris/poissy) ; au nord, de l’autre côté de la forêt, [Conflans-Sainte-Honorine](/souris/conflans-sainte-honorine). Le Pecq, Mareil-Marly, Maisons-Laffitte, Achères et le reste du secteur sont couverts par notre page [souris dans les Yvelines](/souris/yvelines).' },
    { q: 'Votre garantie s’applique-t-elle à une maison occupée quelques semaines par an ?', a: 'Oui, elle dure **un an** à partir de l’intervention. Encore faut-il s’apercevoir du retour : demandez à un proche de passer de temps en temps, ou optez pour un piège connecté. Au moindre indice, nous revenons sur les pièces traitées.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_SGL, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Saint-Germain-en-Laye : sept réponses courtes avant d’aller plus loin',
      points: [
        '**Quel animal ?** Souris au centre ; près des bois, pensez aussi au mulot et au lérot.',
        '**Quel prix ?** Dès 120 € TTC l’appartement, [devis gratuit](/tarifs/deratisation) pour le reste.',
        '**Quel moment ?** Au retour d’une absence, avant de faire le ménage.',
        '**Quel trou ?** Tout ce qui dépasse 6 mm environ, du conduit à la plinthe.',
        '**Quel traitement ?** Pièges, plaques, postes fermés ou Ekomille, selon le lieu.',
        '**Quels travaux ?** Un rebouchage discret, choisi selon le support.',
        '**Quelle suite ?** Contrôle, attestation, garantie d’un an.',
      ],
    },
    barometre: 'Nous citons l’Insee pour les logements, Wikipédia pour la géographie, et des universités ou des organismes de santé pour l’animal. Le recensement ne compte pas les souris : personne ne dispose d’un nombre fiable pour Saint-Germain-en-Laye, et nous n’en inventons pas. Notre façon de travailler est décrite sur la page [souris, le service](/services/souris).',
    interventionNote: 'Curieux du résultat d’une pose bien placée ? Le récit illustré d’une [capture dans un appartement parisien](/blog/souris-plaque-engluee-paris-11) montre une plaque, un trajet et une souris. Le logement est à Paris, mais le principe vaut aussi pour un appartement saint-germanois : la plaque va contre le mur, sur le trajet.',
    methodes: {
      titre: 'Contre les souris à Saint-Germain-en-Laye, un matériel choisi pour chaque pièce',
      intro: 'Un salon à moulures, un grenier sous les tuiles et une cuisine de restaurant ne reçoivent pas le même équipement. Nous vous expliquons nos choix avant la pose, dispositif par dispositif.',
      items: [
        { t: 'Au grenier et sous les toits', x: 'Pièges mécaniques robustes, fixés ou calés le long des solives. Ils supportent la chaleur et la poussière mieux que la colle.' },
        { t: 'Dans les pièces de réception', x: 'Plaques engluées invisibles, derrière un radiateur ou une bibliothèque, à plat contre le mur, sans percer.' },
        { t: 'Dans la maison de week-end', x: 'Pièges connectés, qui avertissent d’une prise alors que vous êtes loin. Un voisin ou le technicien peut ensuite se déplacer à bon escient.' },
        { t: 'Dans la cave ou le sous-sol commun', x: 'Postes d’appâtage sous clé, avec un biocide à usage professionnel, manipulé par un titulaire du Certibiocide. Effet en plusieurs jours.' },
        { t: 'Au jardin et dans les dépendances', x: 'L’[Ekomille, piège à captures multiples](/services/deratisation-ecologique), évite tout raticide près du compost, des poules ou de la forêt.' },
      ],
    },
    pourquoi: {
      titre: 'Dératiseur à Saint-Germain-en-Laye : ce que nous faisons autrement pour les souris',
      items: [
        { t: 'Un diagnostic d’espèce', x: 'Souris, mulot, lérot ou rat : nous le disons avant de parler matériel, et nous expliquons à quoi nous l’avons vu.' },
        { t: 'Le respect des matériaux', x: 'Parquet, pierre, boiserie : nous passons par les sorties existantes plutôt que d’en percer.' },
        { t: 'La compétence réglementaire', x: 'Le Certibiocide encadre l’emploi des produits biocides professionnels. Tous nos techniciens en sont titulaires.' },
        { t: 'Une solution sans raticide', x: 'Un traitement par pièges et Ekomille est proposé à qui le souhaite, au même titre que les autres.' },
        { t: 'Un devis qui se lit', x: 'Gratuit, avec le détail des pièces, des dispositifs et des rebouchages prévus.' },
        { t: 'Une venue sans publicité', x: 'Un véhicule banalisé est disponible sur demande, pour un hôtel comme pour une rue où tout le monde se connaît.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Saint-Germain-en-Laye : aider l’enquête sans l’effacer',
      faire: [
        'Photographier **les traces dans chaque pièce**, avec un objet pour l’échelle.',
        'Ranger **graines, céréales et croquettes** dans du verre ou du métal.',
        'Repérer **trappes, conduits et petites portes** sous les combles.',
        'Garder les **coques ou noyaux rongés** dans un sachet pour nous les montrer.',
        'Fermer les **pièces inoccupées** et noter celles où le bruit revient.',
      ],
      eviter: [
        'Faire un **grand ménage** avant d’avoir pris des photos.',
        'Glisser du **poison sous le parquet** : l’animal mort resterait dedans.',
        'Arracher une **plinthe ancienne** pour voir derrière.',
        'Lâcher la souris **à l’entrée de la forêt** en espérant qu’elle y reste.',
        'Attendre les **prochaines vacances** pour vous en occuper.',
      ],
      note: 'Une souris relâchée jusqu’à 800 mètres environ peut retrouver la maison (université de Californie). Vous hésitez encore sur l’animal ? Commencez par [comparer le rat et la souris](/blog/rat-ou-souris-comment-reconnaitre).',
    },
    tarifsIntro: 'Le traitement d’un appartement saint-germanois commence dès 120 € TTC. Une maison bourgeoise, un pavillon de Fourqueux, un hôtel ou une cave d’immeuble sont chiffrés sur devis gratuit : le nombre de niveaux, l’accès aux combles et les matériaux à respecter comptent plus que la surface seule.',
    garantie: {
      titre: 'Un an de garantie contre les souris à Saint-Germain-en-Laye : repérer un retour à temps',
      paras: [
        'Une souris réapparaît dans l’une des pièces traitées avant la date anniversaire ? Vous nous prévenez et nous revenons. Le bois travaille, une pierre bouge, un ramoneur déplace une plaque : dans l’ancien, un accès peut se rouvrir sans que personne n’ait commis d’erreur.',
        'Pour que la garantie soit utile, il faut repérer le retour assez tôt. Nous vous montrons donc où regarder : deux ou trois points par étage, faciles à contrôler en cinq minutes. Photographiez aussi les passages rebouchés et gardez ces images avec le devis.',
      ],
    },
    pros: {
      titre: 'Hôteliers, commerçants, gestionnaires de Saint-Germain-en-Laye : agir avant que le client ne voie la souris',
      intro: 'L’Insee recense **six hôtels** et 300 chambres dans la commune, auxquels s’ajoutent boutiques, restaurants et bureaux. Pour chacun, le même objectif : traiter vite, sans être remarqué, et garder une preuve écrite de l’intervention.',
      items: [
        { t: 'Hôtels et résidences', x: 'Chambre signalée, chambres mitoyennes, office, local à bagages : le traitement couvre l’ensemble logique, pas seulement le numéro inscrit sur la porte.' },
        { t: 'Restaurants, traiteurs, épiceries', x: 'Pose hors service, dispositifs fermés, contrôle des livraisons et de la porte sur cour. L’attestation répond aux demandes d’un contrôle d’hygiène.' },
        { t: 'Syndics d’immeubles anciens', x: 'Caves, cours et combles communs sont inspectés ensemble, puis le devis décrit le traitement prévu pour chacun de ces lieux.' },
        { t: 'Bureaux et foyers', x: 'Cuisine partagée, faux plafonds, passages de câbles : nous intervenons hors présence si vous le préférez, avec du matériel verrouillé.' },
      ],
    },
    prevention: {
      titre: 'Souris à Saint-Germain-en-Laye : protéger une maison ancienne, un studio ou un pavillon de lisière',
      items: [
        { t: 'Avant de partir longtemps', x: 'Videz la corbeille à fruits, fermez les paquets, débranchez le grille-pain et retournez-le pour ôter les miettes. Fermez les portes intérieures : une souris aura plus de mal à visiter toute la maison.' },
        { t: 'Au premier froid', x: 'Faites le tour des soupiraux et des bas de porte. Une brosse ou un joint neuf coûte peu et supprime l’accès le plus simple.' },
        { t: 'Au jardin, côté bois', x: 'Ramassez les glands et les noisettes contre la façade, éloignez le compost, coupez les branches qui touchent la toiture.' },
        { t: 'Sous les combles', x: 'Pas de cartons ouverts ni de vieux duvets. Des caisses en plastique fermées, posées loin des bords, laissent voir le sol.' },
        { t: 'Lors d’une rénovation', x: 'Profitez de chaque cloison ouverte pour garnir les passages de fibre d’inox. Une fois la peinture faite, il sera trop tard pour y accéder facilement.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Saint-Germain-en-Laye (78100) : une réponse le soir et le week-end aussi',
      paras: [
        'Une chambre d’hôtel à relouer, un nourrisson dans la pièce, un fil mis à nu près d’une boiserie : dites le mot **urgence** dès le début de l’appel. Pour un câble abîmé, coupez le disjoncteur et ne rallumez pas avant l’avis d’un électricien, car l’université de Californie associe les fils rongés à des départs d’incendie.',
        'Notre numéro, **07 68 07 72 19**, et WhatsApp restent ouverts sept jours sur sept. Indiquez le quartier, centre, vallon, lisière ou Fourqueux, l’étage et l’âge approximatif du bâtiment. L’exterminateur saura quels outils emporter et pourra poser les premiers pièges pendant cette visite.',
      ],
    },
    mairieNote: 'Un logement voisin abandonné ou un dépôt de déchets attire des rongeurs à Saint-Germain-en-Laye ou à Fourqueux ? Contactez le propriétaire par écrit, puis la mairie si la situation persiste, car la salubrité publique entre dans ses missions. Pour l’intérieur d’une maison ou d’un immeuble privé, la demande de traitement vient de l’occupant, du bailleur ou du syndic.',
  },
}
export default fiche
