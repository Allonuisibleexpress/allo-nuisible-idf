// Cafards à Poissy (78300) : page écrite le 23/12/2026 pour la ville. Fil conducteur : les trois portes d’entrée de l’insecte (l’objet, le mur, le bas).
// Faits : geo.api.gouv.fr (78498), Insee RP 2023, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/poissy.txt).
// Écartés par prudence : nom du constructeur automobile, tracé routier abandonné, sols pollués, chiffres manquants de l’article.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('78498', 'Poissy')
const INSEE = { label: 'Insee, dossier complet, Poissy (78498) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78498' }
const WIKI_POISSY = wiki('Poissy', 'Seine, île de Migneaux, plateau de Beauregard, travaux du centre à partir de 1959, gare')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un cafard n’apparaît pas tout seul dans une cuisine de Poissy. Il est arrivé avec un objet, il a traversé un mur ou il est monté par le bas. Trois portes, trois façons de le traiter : dites-nous ce qui est entré chez vous ces derniers mois, montrez-nous l’insecte, et nous saurons par laquelle commencer.',
  societe: {
    titre: 'Société de désinsectisation à Poissy (78300) : trouver la porte d’entrée avant de sortir le produit',
    paras: [
      'Poissy grandit, et cela se voit dans les cartons. Entre 2017 et 2023, la ville est passée de **16 138 à 18 105 résidences principales** (Insee). Un déménagement, c’est un réfrigérateur qui voyage, une cuisine montée en deux jours, des caisses qui restent un mois dans l’entrée. La **blatte germanique** profite de ces trajets : elle ne s’envole pas par la fenêtre, elle se fait porter.',
      'C’est pourquoi le premier outil de notre **société de désinsectisation** est une question : qu’est-ce qui a changé ? Un appareil racheté, un voisin parti, une fuite réparée, une cave vidée. La réponse oriente la lampe du technicien. Un insecte apporté par un objet se traite dans un coin de cuisine ; un insecte venu d’à côté se traite des deux côtés du mur ; un insecte monté des canalisations se traite au ras du sol.',
      'Nous partons de **Saint-Maurice** et venons à Poissy en semaine, le samedi, le dimanche et le soir, sans changer de tarif. Si la bête en photo n’est finalement pas une blatte, voyez plutôt [punaises de lit à Poissy](/punaises-de-lit/poissy), [puces à Poissy](/puces/poissy), [fourmis à Poissy](/fourmis/poissy), [acariens à Poissy](/acariens/poissy) ou, pour des crottes plus longues qu’un grain de riz, [dératisation à Poissy](/deratisation/poissy).',
    ],
  },
  chiffres: [
    { valeur: '6 418', texte: 'ménages de Poissy vivent dans leur logement depuis moins de cinq ans (2 001 depuis moins de deux ans, 4 417 depuis deux à quatre ans), sur 18 105. Chaque installation fait entrer des meubles et des appareils : c’est le moment de les regarder de près.', source: INSEE },
    { valeur: '34,1 %', texte: 'des résidences principales achevées avant 2021 l’ont été entre 1946 et 1970 (6 130 logements). Leur cuisine a pu être refaite depuis ; ce qui se trouve derrière les meubles mérite un coup de lampe.', source: INSEE },
    { valeur: '18 à 50 œufs', texte: 'dans l’étui d’une seule blatte germanique. Une femelle cachée sous un four d’occasion suffit donc à lancer une population.', source: WIKI_GERMANIQUE },
    { valeur: '15 °C', texte: 'est le seuil sous lequel les jeunes blattes germaniques ne deviennent plus adultes. Un garage froid ne les tente guère, le dos tiède d’un congélateur en marche davantage.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards à Poissy, du pont ancien au plateau de Beauregard : quelle porte surveiller, et où ?',
    intro: 'La commune s’étire sur environ huit kilomètres, du nord-est au sud-ouest, et monte des alluvions de la Seine jusqu’au plateau. L’habitat, lui, se concentre au milieu. Voici cinq secteurs, avec pour chacun la porte d’entrée que nous examinons en premier.',
    zones: [
      {
        nom: 'Le centre et la collégiale : la porte du mur',
        texte: 'Au pied des deux clochers, commerces de bouche, restaurants et logements vivent dans les mêmes rues. À partir de **1959**, de grands travaux ont transformé ce centre, si bien que des immeubles d’âges différents peuvent s’y côtoyer. Quand un appartement donne sur l’arrière d’un commerce, nous demandons où passent les conduits et les évacuations. Un piège posé contre le mur concerné, un autre à l’opposé : en quelques nuits, la comparaison vaut mieux que tous les soupçons.',
        photo: photoVille('poissy', 'collegiale-2025.jpg', 'La descente vers le centre de Poissy entre deux murs de pierre, avec les deux clochers de la collégiale et la vallée de la Seine au loin', 'La descente vers le **centre de Poissy** : là où logements et commerces se touchent, on compare les pièges des deux côtés du mur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coll%C3%A9giale_Notre_Dame_-_Poissy_%28FR78%29_-_2025-07-12_-_1.jpg'),
      },
      {
        nom: 'Migneaux et les rives de Seine : la porte du bas',
        texte: 'La Seine borde Poissy sur environ cinq kilomètres, et **Migneaux** est sa seule île habitée. Les quartiers compris entre le fleuve et la voie ferrée ont déjà connu l’eau, notamment en **1910**. Une crue n’apporte pas de cafards, mais un sous-sol qui reste frais et mouillé peut convenir à la **blatte orientale**. Dans une maison proche de la rive, nous ouvrons les regards accessibles, sentons les bondes et suivons le pied des murs avant de monter à la cuisine.',
        photo: photoVille('poissy', 'migneaux.jpg', 'Le bras de Seine qui longe l’île de Migneaux à Poissy', 'Le bras de Seine devant l’île de **Migneaux** : ici, l’inspection commence par les pièces basses, pas par les placards.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Poissy_-_Bras_de_l%27%C3%AEle_Migneaux01.jpg'),
      },
      {
        nom: 'Les pavillons de brique et de meulière : la porte de l’appentis',
        texte: 'Entre la Seine et la ligne de Grande Ceinture, l’essor industriel a fait construire des pavillons de **brique et de meulière**, parfois sans étage ; la cité-jardin de l’avenue Robespierre en garde un exemple. Quand une cuisine a été installée dans une extension ou une ancienne véranda, nous vérifions la jonction avec le mur d’origine. Nous demandons aussi où se trouve le deuxième congélateur, celui que personne ne déplace. Un joint fatigué et un moteur tiède : l’enquête peut s’arrêter à cet endroit.',
        photo: photoVille('poissy', 'maison-brique.jpg', 'Maison en brique à décor de losanges et volets bleu-gris, sous un large débord de toit, à Poissy', 'Une maison de **brique** à Poissy : si la cuisine a été agrandie, la jonction entre l’ancien et le neuf est contrôlée à la lampe.', 'Hydrel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maison,_24_Rue_de_la_Lib%C3%A9ration_(Poissy)_01.JPG'),
      },
      {
        nom: 'L’avenue du Cep et les résidences à balcons : la porte de l’ascenseur',
        texte: 'Dans une résidence, les insectes ne font pas la queue au rez-de-chaussée. Ils montent dans un carton de courses, une poussette, un meuble acheté à un particulier. Un cas isolé au quatrième étage peut donc être vraiment isolé. Avant de proposer le traitement d’une colonne entière, nous plaçons des pièges chez vous et, si le voisin veut bien, juste au-dessous. Deux semaines de captures disent si l’affaire concerne un logement ou plusieurs.',
        photo: photoVille('poissy', 'avenue-arbres.jpg', 'Grande avenue bordée d’arbres et de résidences à balcons, à Poissy', 'L’**avenue du Cep** : dans une résidence, un cafard peut être arrivé seul, dans un carton. On le vérifie avant d’alerter tout l’immeuble.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Cep_-_Poissy_(FR78)_-_2025-07-12_-_1.jpg'),
      },
      {
        nom: 'Le plateau de Beauregard : la porte du palier',
        texte: 'Sur le **plateau de Beauregard**, au sud, résidences et maisons se partagent l’espace autour de l’église Saint-Louis. Pour un appartement, nous examinons ce que les logements ont en commun : trappe de visite, coffre de tuyaux, local à déchets. Pour une maison, ce sont les évacuations et la buanderie. Un conseil aux deux : si un voisin vous annonce des cafards, ne calfeutrez pas tout le soir même. Laissez-nous d’abord voir par où ils circulent, le rebouchage n’en sera que mieux placé.',
        photo: photoVille('poissy', 'beauregard.jpg', 'L’église Saint-Louis de Beauregard à Poissy', 'L’église Saint-Louis, sur le plateau de **Beauregard** : autour d’elle, appartements et maisons ne se contrôlent pas dans le même ordre.', 'Peter Potrowl', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Poissy_-_%C3%89glise_Saint-Louis_de_Beauregard_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mettre un nom sur le cafard croisé à Poissy : deux espèces, un étui, des petits',
    intro: 'L’espèce désigne la porte. Une petite blonde vient d’un objet ou d’un voisin, une grande noire vient plutôt du bas. Regardez ces quatre images avant de descendre acheter un aérosol : la moitié du diagnostic est là.',
    items: [
      {
        nom: 'La passagère des cartons : la blatte germanique',
        texte: 'Brun clair, plate, longue de **13 à 16 mm**, elle porte deux barres foncées sur l’avant du corps. Elle vit à l’intérieur, près d’un point d’eau et d’une source de chaleur. À Poissy comme ailleurs, demandez-vous quel appareil est arrivé récemment : c’est autour de lui que nous posons le premier **gel appât** ([le petit cafard marron clair en détail](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : deux barres sombres derrière la tête, et une préférence marquée pour l’arrière des appareils.' },
      },
      {
        nom: 'La visiteuse du sous-sol : la blatte orientale',
        texte: 'Elle mesure **18 à 29 mm**, brille comme un bouton de cuir noir et marche lentement. Elle ne vole pas. Caves, égouts et canalisations sont son domaine. Si vous l’avez trouvée au rez-de-chaussée d’une maison proche de la Seine, comptez les évacuations au sol de la pièce : celle qui ne sert plus est la première à contrôler.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : sombres, massives, et rarement loin d’une évacuation ou d’une cave.' },
      },
      {
        nom: 'Le bagage de la femelle : l’oothèque',
        texte: 'Une petite capsule côtelée de **6 mm** environ, couleur caramel : ce sont les œufs. La femelle germanique la transporte pendant une incubation d’à peu près **30 jours** et ne la lâche qu’à la fin. En trouver une vide au fond d’un carton de déménagement est une information précieuse, puisqu’elle aide à comprendre par où l’insecte est arrivé ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'La femelle et son **oothèque** : un seul insecte transporté, et toute une descendance dans ses bagages.' },
      },
      {
        nom: 'La génération née sur place : les jeunes blattes',
        texte: 'Environ **3 mm** à la naissance, foncées, dépourvues d’ailes. Leur présence change le diagnostic : l’insecte n’est plus de passage, il s’est reproduit sur place. Cherchez-les dans un rayon très court, car elles restent près du refuge. Un tiroir à couverts, le socle du four, le dessous de l’évier : photographiez l’endroit précis avant de nettoyer ([à quoi ressemble un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : là où l’on en voit plusieurs, le refuge est à portée de main.' },
      },
    ],
  },
  local: {
    titre: 'Studios, immeubles d’après-guerre, logements vides : comment les cafards s’installent à Poissy',
    paras: [
      'Les petits logements ont pris de la place : l’Insee dénombre **1 691 résidences principales d’une seule pièce** en 2023, contre 1 249 en 2017. Dans un studio, le lit, la plaque de cuisson et la douche se touchent presque. Un cafard aperçu près de l’oreiller n’a pas forcément changé d’habitudes, il a simplement fait trois mètres. Nous ne traitons pas le matelas pour autant : la recherche commence dans le coin cuisine, près de l’eau et du moteur, là où le gel travaille le mieux ([un cafard dans la chambre](/blog/cafard-dans-la-chambre)).',
      'Les **trois-pièces** forment le premier groupe de la ville, avec **6 021 résidences principales**, un tiers du total. Dans un trois-pièces occupé en famille, la cuisine sert du petit déjeuner au goûter, et l’évier n’est jamais longtemps sec. Rien de honteux à cela. Il faut seulement que l’appât soit le meilleur repas disponible la nuit : égoutter, essuyer, fermer les paquets. Le traitement tient autant à ces trois gestes qu’à la qualité du produit.',
      'L’article de Wikipédia sur la ville rapporte que des habitants du centre ont été relogés dans de nouveaux immeubles quand les travaux ont commencé, en 1959. Dans un immeuble de cette génération, une cuisine a pu être refaite plus d’une fois. Quand on démonte un ancien meuble-évier, on peut découvrir un tuyau condamné, un trou jamais refermé, un doublage creux. Nous cherchons ces vides avec une lampe et un miroir, sans rien casser, et nous les signalons sur le compte rendu.',
      'Restent les logements sans personne. L’Insee en compte **989 vacants** à Poissy. Un appartement fermé garde ses siphons, mais l’eau s’en évapore, et plus rien ne sépare alors la pièce de la canalisation. Si des cafards réapparaissent toujours contre le mur d’un logement inoccupé, signalez-le au gestionnaire : une visite de ce logement-là vaut mieux que trois traitements du vôtre ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Poissy (78300) : l’enquête, le gel, la fermeture, le contrôle',
    etapes: [
      { t: 'L’enquête, par téléphone', x: 'Trois questions suffisent : quel insecte, dans quelle pièce, et qu’est-ce qui est entré chez vous depuis six mois ? Avec une photo, nous donnons un avis et un devis gratuit. Pour un T1 ou un T2, le traitement commence **dès 120 € TTC** ; pour une maison ou un commerce, le chiffrage dépend des pièces touchées ([voir les tarifs](/tarifs/cafards)).' },
      { t: 'Le gel, au plus près du refuge', x: 'Le technicien suit les traces jusqu’à la cachette, puis dépose le **gel appât** en gouttes de la taille d’une lentille. Quand la population a débordé, il ajoute une pulvérisation précise d’**insecticide professionnel**, que seul un titulaire du **Certibiocide** applique. Les joints et les charnières passent à la **vapeur sèche**, avant le gel et non après.' },
      { t: 'La fermeture, une fois le calme revenu', x: 'Boucher un trou trop tôt enferme les insectes du mauvais côté. Nous repérons donc les passages dès la première visite et nous les obturons quand les captures baissent : collerette autour d’un tuyau, mastic derrière un meuble, bonde condamnée.' },
      { t: 'Le contrôle, prévu au devis', x: 'Le devis indique si une seconde visite est programmée et à quel moment. Nous lisons les pièges, complétons l’appât si nécessaire et remettons une attestation datée. La **garantie d’un an** s’applique ensuite aux pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Poissy (78300) : cinq enquêtes imaginées, trois portes d’entrée',
    cas: [
      { t: 'Situation type : le studio meublé et son réfrigérateur', x: 'Imaginons un locataire arrivé en septembre, des blattes en octobre. Il n’a apporté que des valises. Le petit réfrigérateur fourni avec le logement ronronne dans un placard fermé, au chaud. La colonie est derrière. Nous traitons l’appareil sur place, et le compte rendu précise que le meuble faisait partie du logement.' },
      { t: 'Situation type : le pavillon et la cuisine dans l’extension', x: 'Une famille cuisine dans une pièce ajoutée côté jardin. Les insectes ne se montrent qu’à la jonction des deux sols. Sous la barre de seuil, un vide court jusqu’à l’ancienne arrivée d’eau. Gel aux deux bouts, puis mastic : la maison entière n’avait pas besoin d’être traitée.' },
      { t: 'Situation type : la grande blatte noire près du fleuve', x: 'Un rez-de-chaussée, un gros insecte luisant tous les dix jours, une odeur dans la buanderie. Le siphon de sol est à sec. Nous le remettons en eau, posons des pièges le long des murs et traitons les fissures basses. La cuisine, elle, reste intacte.' },
      { t: 'Situation type : le bureau d’un site d’activité', x: 'La machine à café est louée, le micro-ondes appartient à tout le monde et la poubelle est vidée deux fois par semaine. Les cafards ont trouvé le meuble bas entre les deux. Le traitement se fait après le départ des équipes, et le vrai remède tient dans un nouveau rythme de collecte des déchets.' },
      { t: 'Situation type : le palier où deux familles s’accusent', x: 'Chacune a vu l’insecte sortir du côté de l’autre. Des pièges datés, posés le même soir dans les deux cuisines, remplacent la dispute par un comptage. Si les deux se remplissent, la gaine commune est probablement en cause, et c’est au gestionnaire que nous transmettons le relevé.' },
    ],
  },
  quiPaie: {
    titre: 'Bailleur, syndic ou occupant : à qui revient la facture des cafards à Poissy ?',
    paras: [
      'À Poissy, **10 249 ménages** sont locataires, dont **5 341** dans un logement HLM loué vide, et **7 526** sont propriétaires de leur toit (Insee, 2023). Pour les premiers, le texte de référence est la loi du 6 juillet 1989 : son article 6 impose de louer un logement **exempt de toute infestation d’espèces nuisibles et parasites**. La règle vaut pour un bailleur privé comme pour un organisme public.',
      'En pratique, écrivez vite et gardez une copie. Une lettre ou un courriel daté, une photo de l’insecte, la liste des pièces concernées, le jour de votre emménagement : ce dernier point compte, car il aide à situer l’arrivée des insectes. Demandez une réponse et une date de passage. Si l’échange se bloque, l’**ADIL** des Yvelines informe gratuitement les deux parties, et un **conciliateur de justice** peut les aider à s’entendre, sans rendre de jugement.',
      'Dans une copropriété, la gaine, la cave et le local à déchets relèvent du **syndic**. Leur désinsectisation fait partie des dépenses que le bailleur peut répercuter dans les charges, selon service-public.fr. Le propriétaire occupant, enfin, paie pour son logement. Dans tous les cas, notre compte rendu mentionne la porte d’entrée retenue, et c’est ce détail qui permet de savoir qui doit agir ([nuisibles : qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un traitement contre les cafards à Poissy ?', a: 'Pour un studio ou un deux-pièces, le tarif démarre à **120 € TTC**. Au-delà, il dépend du nombre de pièces touchées, de l’espèce et de l’accès aux gaines ou à la cave. Une photo et une description nous suffisent pour préparer un devis gratuit ; la page [tarifs cafards](/tarifs/cafards) explique ce qui le fait varier.' },
    { q: 'Je viens d’emménager à Poissy et je trouve des cafards : que faire dès la première semaine ?', a: 'Photographiez-les, notez la date et prévenez votre bailleur par écrit sans attendre, avec une copie de l’état des lieux si vous l’avez. N’ouvrez pas tous vos cartons dans la cuisine : laissez-les fermés dans une autre pièce, posés sur une surface claire. Un traitement mené avant l’installation complète est bien plus simple.' },
    { q: 'Comment savoir si les cafards étaient déjà dans l’appartement ou dans mes cartons ?', a: 'On ne peut pas toujours le prouver, mais des indices aident. Des étuis vides et des dépôts sombres au fond d’un placard fixe racontent une présence ancienne. Des insectes groupés autour d’un seul appareil que vous avez apporté désignent plutôt celui-ci. Nous décrivons ce que nous voyons, sans inventer de date.' },
    { q: 'Les maisons de l’île de Migneaux ont-elles davantage de cafards à cause de la Seine ?', a: 'Aucune donnée ne permet de l’affirmer. L’eau du fleuve n’abrite pas de blattes. Ce qui peut compter, c’est une pièce basse qui sèche mal, un regard descellé ou une bonde inutilisée, trois choses qui se corrigent. Nous les contrôlons en premier dans une maison de l’île.' },
    { q: 'Mon immeuble du centre date des années 1960 : le vide derrière l’évier est-il à refermer ?', a: 'Oui, mais au bon moment. Il faut d’abord regarder ce qui s’y trouve, traiter si des traces apparaissent, puis fermer une fois l’activité retombée. Un mastic posé sur une colonie la pousse vers un autre passage. Le technicien vous montre l’emplacement et vous dit quand le faire.' },
    { q: 'Je loge au-dessus d’un commerce du centre de Poissy : à qui parler en premier ?', a: 'Au commerçant, simplement, puis au syndic par écrit. L’exploitant alimentaire a l’obligation d’avoir des procédures contre les nuisibles, il dispose donc peut-être déjà d’un relevé récent. Proposez de comparer les dates. Si rien n’est signalé chez lui, votre insecte vient peut-être d’ailleurs.' },
    { q: 'Je travaille de nuit ou en équipe : comment organiser la visite ?', a: 'Donnez-nous vos horaires de sommeil autant que vos horaires de travail. Nous venons en matinée, en fin de journée ou le week-end, au même tarif. Votre rythme a un avantage : si vous rentrez au milieu de la nuit, vous croisez les insectes à l’heure où ils sortent. Notez l’endroit, cela guide l’inspection.' },
    { q: 'Traitez-vous les locaux professionnels de Poissy, hors restauration ?', a: 'Oui : bureaux, commerces, foyers, Ehpad et hôtels. Dans un site d’activité, nous commençons par le coin repas, les vestiaires et les distributeurs. L’intervention a lieu en dehors des heures de présence si une pulvérisation est nécessaire, et l’attestation est adressée au responsable du site.' },
    { q: 'Mes meubles de cuisine viennent d’un particulier de Poissy : comment les contrôler ?', a: 'Dehors ou sur le palier, avant l’entrée. Sortez les tiroirs, retournez-les, éclairez les rails et les charnières, passez une carte rigide dans les fentes. Cherchez de petits points noirs, des peaux vides, un étui brun. Au moindre doute, envoyez-nous une image : mieux vaut attendre une journée que traiter une cuisine.' },
    { q: 'Les cafards peuvent-ils passer par la gaine de l’ascenseur ?', a: 'Ce n’est pas leur chemin préféré, car il y a peu à manger et à boire. Ils suivent plutôt les tuyaux d’eau et les évacuations entre deux cuisines. En revanche, un meuble ou un carton infesté prend l’ascenseur sans difficulté. C’est pour cela qu’un étage élevé ne protège de rien.' },
    { q: 'Combien de temps faut-il pour que le gel fasse effet ?', a: 'L’université de Californie parle de **sept jours ou plus** avant une diminution nette. Les œufs déjà formés éclosent ensuite, ce qui prolonge la surveillance de quelques semaines. Laissez les gouttes en place et notez vos observations : voir un insecte au dixième jour ne signifie pas que le traitement a échoué.' },
    { q: 'Dois-je vider mes placards avant votre arrivée ?', a: 'Pas tous. Libérez le meuble sous l’évier et l’espace autour des appareils, cela suffit pour commencer. Un placard vidé à la hâte fait courir les insectes dans la pièce et efface les traces. Si nous avons besoin de voir un rangement précis, nous le vidons ensemble.' },
    { q: 'Le gel est-il compatible avec un chat, un chien ou un jeune enfant ?', a: 'Nous le plaçons dans des endroits qu’ils ne peuvent pas atteindre : charnières, rails, dessous de meubles, arrière d’appareils. Signalez-nous qui vit au logement dès l’appel, y compris les animaux en cage et les aquariums. Si une pulvérisation s’impose, tout le monde quitte la pièce le temps indiqué, puis on aère.' },
    { q: 'La vapeur sèche peut-elle suffire à elle seule ?', a: 'Oui pour un foyer petit et visible, par exemple un joint de réfrigérateur ou l’intérieur d’un tiroir. Non lorsque les insectes vivent derrière un doublage, là où la chaleur n’arrive pas. Dans ce cas, elle prépare le terrain et l’appât prend le relais.' },
    { q: 'Pourquoi faut-il éviter une bombe insecticide avant votre passage ?', a: 'Parce qu’elle éparpille les blattes et rend l’appât moins attirant. Un insecte dérangé change de cachette, parfois de pièce, et l’enquête repart de zéro. Si c’est déjà fait, dites-le-nous avec le nom du produit et la date ; nous choisirons d’autres emplacements ([ce que fait vraiment un fumigène](/blog/fumigene-anti-cafard)).' },
    { q: 'Des cafards peuvent-ils déclencher des allergies chez mes enfants ?', a: 'Leurs déjections, leurs mues et leurs débris contiennent des allergènes qui peuvent aggraver un asthme. Une fois le traitement terminé, aspirez les fonds de placard et l’arrière des appareils, puis lavez à l’eau savonneuse. Pour des symptômes, adressez-vous à votre médecin : nous nous occupons de l’insecte, pas du diagnostic médical.' },
    { q: 'Quand parle-t-on d’urgence pour des cafards à Poissy ?', a: 'Quand ils sortent en pleine lumière, quand ils approchent d’un lit d’enfant ou d’une personne fragile, ou quand un commerce alimentaire ne peut plus travailler. Appelez alors le **07 68 07 72 19**, y compris le dimanche. Nous annonçons un créneau réel, sans promettre une heure que nous ne pourrions pas tenir.' },
    { q: 'Un logement très encombré, ou touché par le syndrome de Diogène, peut-il être traité ?', a: 'Oui, mais la préparation est plus longue. Le technicien doit atteindre les murs, les tuyaux et les appareils, et la nourriture oubliée concurrence l’appât. Nous proposons alors d’avancer par étapes : dégager la cuisine, traiter, puis poursuivre. Parlez-nous de la situation sans gêne, une photo générale permet d’estimer le travail.' },
    { q: 'Quelles autres villes des Yvelines couvrez-vous contre les cafards ?', a: 'La voisine directe qui possède sa page est [Saint-Germain-en-Laye](/cafards/saint-germain-en-laye), à l’est, vers la forêt. Plus loin, nous allons aussi à [Conflans-Sainte-Honorine](/cafards/conflans-sainte-honorine) et aux [Mureaux](/cafards/les-mureaux). Toutes nos pages du département sont réunies sur [cafards dans les Yvelines](/cafards/yvelines).' },
    { q: 'Que se passe-t-il si je refuse le devis ?', a: 'Rien. Le devis est gratuit et ne vous engage pas. Vous gardez l’identification de l’insecte et nos conseils de base : siphons en eau, aliments fermés, pas d’aérosol. Si la situation évolue, renvoyez une photo au même numéro, nous reprendrons à partir du premier échange.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_POISSY,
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
      titre: 'Cafards à Poissy (78300) : l’essentiel si vous n’avez qu’une minute',
      points: [
        '**Première question** : qu’est-ce qui est entré chez vous récemment, un meuble, un appareil, des cartons ?',
        '**Deuxième question** : l’insecte est-il clair et petit, ou grand et noir ? L’un désigne la cuisine, l’autre le sous-sol.',
        '**Tarif** : dès 120 € TTC en T1 ou T2, devis gratuit pour tout le reste ([détails](/tarifs/cafards)).',
        '**Outils** : gel appât d’abord, vapeur sèche et insecticide professionnel si la situation le demande.',
        '**Délai d’effet** : au moins sept jours, puis quelques semaines de surveillance.',
        '**Location** : prévenir le bailleur par écrit daté, avec photos, avant d’engager quoi que ce soit.',
        '**Après** : passages refermés, attestation remise, garantie d’un an.',
      ],
    },
    barometre: 'Les nombres de logements et d’emménagements cités ici sortent du recensement. Ils décrivent la façon dont on habite Poissy et ne comptent aucun insecte : aucune source publique que nous connaissions ne recense les cafards rue par rue. Les données de biologie, elles, ont leur propre source en bas de page.',
    interventionNote: 'Un peu plus bas, vous verrez des images de nos chantiers en Île-de-France : arrières d’appareils, charnières, dessous d’évier. Elles aident à savoir où regarder chez vous. Pour le principe général, notre page [cafards et blattes](/services/cafards-blattes) reprend tout depuis le début.',
    methodes: {
      titre: 'Quelle méthode contre les cafards à Poissy selon leur porte d’entrée ?',
      intro: 'Le même produit appliqué partout donne un résultat moyen partout. Nous préférons relier chaque outil à une origine : l’objet, le mur, le bas. Cela réduit la quantité utilisée et rend le contrôle plus lisible.',
      items: [
        { t: 'Venus avec un objet : le gel, à l’endroit exact', x: 'Une colonie récente tient autour d’un appareil. Quelques gouttes d’appât derrière lui, un piège de chaque côté, et l’on attend. Selon l’université de Californie, les appâts donnent de meilleurs résultats que la pulvérisation, à condition de les laisser tranquilles.' },
        { t: 'Installés dans un joint : la vapeur sèche', x: 'Le soufflet d’un lave-linge, la rainure d’un réfrigérateur, un tiroir rayé : la chaleur touche les insectes et les étuis exposés. Aucun résidu ne reste sur la surface, ce qui convient aux coins où l’on range les couverts.' },
        { t: 'Passés par le mur : le traitement coordonné', x: 'Traiter une seule des deux cuisines déplace le problème. Nous proposons au gestionnaire deux passages rapprochés, l’un chez vous, l’autre chez le voisin, avec les mêmes pièges et les mêmes dates.' },
        { t: 'Montés du bas : l’insecticide ciblé et la bonde', x: 'Les blattes orientales se cachent dans les fissures au pied des murs. Une application professionnelle, limitée à ces lignes, va de pair avec une évacuation remise en eau ou condamnée. Sans la bonde, le produit ne fait que retarder la visite suivante.' },
        { t: 'Dans tous les cas : refermer', x: 'Un vide derrière un meuble-évier, une collerette absente, une plinthe décollée. Le colmatage n’élimine rien, il empêche de recommencer. Il vient donc en dernier, quand les pièges se vident ([le gel seul ne marche pas toujours, voici pourquoi](/blog/gel-anti-cafard-ne-marche-pas)).' },
      ],
    },
    pourquoi: {
      titre: 'Cafards à Poissy : six bonnes raisons de nous confier l’enquête',
      items: [
        { t: 'Nous posons des questions', x: 'Dix minutes d’échange évitent une heure de recherche. Votre mémoire des derniers achats vaut un instrument.' },
        { t: 'Nous distinguons isolé et installé', x: 'Un insecte seul n’appelle pas le même devis qu’une reproduction en cours, et nous vous disons lequel des deux vous avez.' },
        { t: 'Nous parlons aux gestionnaires', x: 'Syndic ou bailleur reçoivent un document court : lieu, espèce, passage repéré, suite conseillée.' },
        { t: 'Nous venons quand vous êtes là', x: 'Soir, samedi, dimanche : le prix du traitement reste identique, utile à ceux qui travaillent en horaires décalés.' },
        { t: 'Nous employons des techniciens certifiés', x: 'Le **Certibiocide** encadre l’usage des insecticides professionnels. Vous pouvez demander à voir le certificat.' },
        { t: 'Nous revenons sous garantie', x: 'Pendant un an, un retour de l’insecte dans une pièce traitée déclenche un contrôle, puis un nouveau traitement si besoin.' },
      ],
    },
    attente: {
      titre: 'Des cafards chez vous à Poissy, le technicien arrive bientôt : bons et mauvais réflexes',
      faire: [
        'Dresser la **liste des objets** entrés depuis six mois, même les plus petits.',
        'Photographier l’insecte à côté d’une **pièce de monnaie**.',
        'Verser un verre d’eau dans chaque **évacuation** peu utilisée.',
        'Fermer les **paquets entamés** et essuyer l’évier avant la nuit.',
        'Prévenir le **gestionnaire** si l’insecte vient d’une gaine ou du palier.',
      ],
      eviter: [
        'Rapporter l’**appareil suspect** au vendeur sans l’avoir emballé.',
        'Transférer les **cartons de cuisine** dans la chambre.',
        'Mélanger **deux produits** du commerce, même à quelques jours d’écart.',
        'Boucher les **aérations** : l’air doit continuer à circuler dans le logement.',
        'Accuser un **voisin** avant d’avoir comparé des pièges.',
      ],
      note: 'Tenté par les recettes maison ? Voyez d’abord [ce que valent l’acide borique et le bicarbonate](/blog/cafards-remedes-maison-acide-borique-bicarbonate).',
    },
    tarifsIntro: 'Le prix suit l’enquête. Un studio avec une colonie derrière un réfrigérateur, un pavillon dont le sous-sol abrite des blattes orientales et une cuisine professionnelle ne demandent ni le même temps ni les mêmes outils. À Poissy, vous connaissez le montant avant le rendez-vous, et rien ne démarre sans votre accord.',
    garantie: {
      titre: 'Un an de garantie sur le traitement des cafards à Poissy : ce qu’elle prend en compte',
      paras: [
        'Un retour n’a pas toujours la même cause. Il peut s’agir de la première colonie, mal éteinte : dans ce cas, nous reprenons le travail. Il peut s’agir d’une nouvelle arrivée, avec un autre meuble ou depuis un logement voisin : nous vous l’expliquons et nous cherchons la porte, encore une fois. C’est l’emplacement des captures qui départage les deux.',
        'La garantie dure **un an** et porte sur les pièces traitées. Gardez l’attestation, laissez au moins un piège sous l’évier et envoyez une photo au premier doute. Une réaction rapide limite presque tout : une femelle repérée tout de suite n’a pas encore fait éclore ses œufs dans votre cuisine.',
      ],
    },
    pros: {
      titre: 'Cafards dans un commerce, un hôtel ou un site d’activité de Poissy : contrôler ce qui entre',
      intro: 'Poissy est l’un des pôles industriels des Yvelines, d’après Wikipédia, et ses zones d’activités sont concentrées au nord. Dans un établissement, la porte principale est celle des livraisons. C’est là que nous plaçons les premiers pièges.',
      items: [
        { t: 'Restaurants et commerces de bouche', x: 'Cagettes, sacs, palettes : un point de déballage unique, contrôlé et dégagé chaque soir. Nous rédigeons les procédures attendues par le règlement (CE) 852/2004 ([modèle de plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Hôtels', x: 'L’Insee en recense **deux à Poissy, pour 99 chambres**. Bagagerie, office et buffet du matin sont suivis à part des chambres, avec un relevé par zone.' },
        { t: 'Bureaux et locaux d’activité', x: 'Distributeurs, micro-ondes, casiers : nous intervenons après les horaires et laissons au responsable un plan des pièges.' },
        { t: 'Foyers et Ehpad', x: 'Les objets personnels des résidents entrent chaque semaine. Nous formons l’accueil à les regarder, et choisissons un traitement adapté aux personnes fragiles.' },
      ],
    },
    prevention: {
      titre: 'Fermer la porte aux cafards à Poissy : cinq réflexes qui tiennent dans la durée',
      items: [
        { t: 'Le sas d’arrivée', x: 'Réservez un coin clair de l’entrée aux colis et aux objets d’occasion. On ouvre, on regarde, puis on range.' },
        { t: 'Le carton à durée limitée', x: 'Un carton vide n’a rien à faire en cuisine plus de deux jours. Aplatissez-le et sortez-le avec la collecte.' },
        { t: 'Le meuble que l’on tire', x: 'Deux fois par an, avancez le réfrigérateur et le four, aspirez, regardez le mur. C’est le contrôle le plus utile du logement.' },
        { t: 'La fuite réparée aussitôt', x: 'Un robinet qui goutte offre à boire toute la nuit. Un joint neuf décourage mieux les blattes qu’un spray.' },
        { t: 'Le mot au nouveau voisin', x: 'Un échange de numéros à l’arrivée permettra de se prévenir. Une colonie détectée à deux reste petite.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Poissy (78300) : isoler, photographier, appeler',
      paras: [
        'Dans une **urgence**, le premier geste consiste à ne rien déplacer. Laissez l’appareil suspect là où il se trouve, éloignez les enfants, rangez la vaisselle propre dans un sac fermé et prenez une vidéo. Un commerçant mettra de côté les denrées ouvertes et notera l’heure de l’observation.',
        'Joignez-nous ensuite au **07 68 07 72 19**, par appel ou par WhatsApp, tous les jours. Notre **exterminateur** apporte pièges, gel, vapeur et pulvérisateur pour adapter le traitement sur place. Selon le planning, nous vous indiquons le premier passage possible et ce que vous pouvez faire d’ici là.',
      ],
    },
    mairieNote: 'La mairie de Poissy ne traite pas les cafards des logements privés. Adressez-vous au **bailleur** si vous louez, au **syndic** pour les parties communes. Si plusieurs logements restent infestés malgré vos courriers, un signalement au service municipal d’hygiène peut être envisagé, avec les copies de vos échanges.',
  },
}

export default fiche
