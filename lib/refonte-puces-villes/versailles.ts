// Puces à Versailles : refonte des pages puces par ville (24/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/versailles.txt, infos.py et Insee RP 2023 ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('78646', 'Versailles')
const WIKI_V = wiki('Versailles', 'huit quartiers, plan en damier, secteur sauvegardé, Satory, espaces verts')
const INSEE = { label: 'Insee, dossier complet, Versailles (78646) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78646' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Un plancher ancien aux joints ouverts, un bail qui commence, un chat au troisième étage : à Versailles, les puces se jouent entre les lames plus que dans le pelage. Nous cherchons d’où elles viennent, nous traitons le sol et les tissus du logement, et votre vétérinaire s’occupe de l’animal.',
  societe: {
    titre: 'Société de désinsectisation à Versailles (78000) : chercher les puces entre les lames du plancher',
    paras: [
      'Près d’une résidence principale versaillaise sur quatre date d’**avant 1919** : l’Insee en compte **9 217**. Dans ces logements, quand le parquet d’origine est resté en place, chaque joint creusé par le temps devient un abri que le balai survole. Une puce adulte se voit, saute, pique ; sa descendance, elle, reste au ras du sol, à l’ombre. C’est ce monde du dessous qui décide de la durée d’une infestation.',
      'Notre **société de désinsectisation** part de là. Le technicien ne vient pas pulvériser un salon au hasard : il demande où dort l’animal, qui habitait avant vous, si une pièce est restée fermée, puis il s’agenouille. Joints, plinthes, dessous de radiateur, marche palière, tapis : il regarde là où une larve trouverait de quoi vivre. L’animal, lui, relève du **vétérinaire**. Les deux soins se préparent ensemble, sinon l’un défait l’autre.',
      'Nous rejoignons Versailles depuis Saint-Maurice, sept jours sur sept, soirs et week-ends compris, avec des techniciens titulaires du **Certibiocide**. Un doute sur l’insecte ? Les pages [punaises de lit à Versailles](/punaises-de-lit/versailles) et [souris à Versailles](/souris/versailles) couvrent deux pistes voisines : la première pour des boutons qui apparaissent la nuit, la seconde parce qu’un rongeur peut lui aussi introduire des puces dans un immeuble.',
    ],
  },
  chiffres: [
    { valeur: '9 217', texte: 'résidences principales de Versailles ont été achevées avant 1919, soit 24,5 % de celles construites avant 2021. L’Insee mesure l’âge des logements, pas les puces ; il rappelle surtout combien de sols anciens il peut y avoir à examiner.', source: INSEE },
    { valeur: '5 286', texte: 'ménages versaillais occupent leur logement depuis moins de deux ans (14,0 %). Un emménagement récent est l’une des premières choses que nous demandons quand des piqûres arrivent sans animal.', source: INSEE },
    { valeur: '95 %', texte: 'environ des puces d’un foyer infesté vivent dans l’habitat, sous forme d’œufs, de larves et de cocons. Le chat ou le chien n’en transporte que 5 %.', source: WIKI_FELIS },
    { valeur: '12 mois', texte: 'c’est la patience maximale d’une puce déjà formée, immobile dans son cocon, si la pièce reste fraîche. Un studio resté sans locataire peut donc réserver une surprise.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Versailles : des planchers du quartier Notre-Dame aux étages de Satory',
    intro: 'Hors du domaine du château, la partie bâtie de Versailles se partage en **huit quartiers**. Notre-Dame, Saint-Louis et Montbauron portent la trame la plus ancienne ; le tissu des autres est plus récent, d’après Wikipédia. Pour qui cherche des puces, cette différence d’âge compte : on n’inspecte pas de la même façon un vieux plancher à joints ouverts, un sol souple collé ou une maison avec jardin.',
    zones: [
      {
        nom: 'Notre-Dame : le premier damier de la ville',
        texte: 'Né avec la ville nouvelle de Louis XIV, au nord de l’axe du château, le quartier aligne ses rues autour de la place du **Marché-Notre-Dame**. Rue de la Paroisse, rue Hoche, rue du Maréchal-Foch : des boutiques en bas, des logements au-dessus. Aux étages, un animal ou un ancien occupant explique mieux les puces qu’une arrivée par la rue. Au premier niveau, au-dessus d’une réserve ou d’une cour, nous ajoutons la question des rongeurs. Le traitement suit les joints du parquet, pièce après pièce, jusqu’au seuil de l’entrée.',
        photo: photoVille('versailles', 'passage-notre-dame.jpg', 'Le porche de la rue des Deux-Portes à Versailles, avec son inscription en relief au-dessus de l’arche', 'Le porche de la **rue des Deux-Portes** : derrière une façade ancienne, nous demandons toujours quel revêtement couvre le sol et depuis quand.', 'Henry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Versailles_Passage_2_portes1.jpg'),
      },
      {
        nom: 'Saint-Louis : les carrés et leurs toits brisés',
        texte: 'Au sud, le quartier **Saint-Louis** répond au premier avec sa cathédrale, son Potager du Roi et ses **carrés** aux maisons basses. Un logement sous les combles y cumule parfois plancher irrégulier, placards bas et coins que l’aspirateur contourne. Nous y cherchons les larves au pied des cloisons, derrière les portes de soupente et sous le lit quand le chat s’y retire l’après-midi. En bas, si le logement ouvre sur une boutique ou une cour, l’inspection va aussi vers la cave, avec l’accord de celui qui en a la clé.',
        photo: photoVille('versailles', 'carre-saint-louis.jpg', 'Des maisons basses à toits d’ardoise et lucarnes, au-dessus de boutiques, dans le quartier Saint-Louis à Versailles', 'Un **carré du quartier Saint-Louis** et ses étages sous toiture : les recoins mansardés méritent une lampe et un suceur fin.', 'Henry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Versailles_Vue_du_carr%C3%A9_Saint-Louis.JPG'),
      },
      {
        nom: 'Rue Royale, grandes avenues et Chantiers',
        texte: 'La rue Royale, les avenues de Paris, de Saint-Cloud et de Sceaux, puis la gare des **Chantiers** : d’une adresse à l’autre, on passe d’un petit immeuble à lucarnes à une résidence récente. Près d’une gare et d’une université, un appartement peut servir de premier logement, de colocation ou de pied-à-terre. Nous posons donc deux questions avant les autres : combien de temps est-il resté inoccupé, et le précédent habitant avait-il un animal ? Les réponses valent presque une photo.',
        photo: photoVille('versailles', 'rue-royale.jpg', 'La rue Royale à Versailles, avec un immeuble ocre à lucarnes et une maison basse à barreaux', 'La **rue Royale** : au rez-de-chaussée comme sous les lucarnes, les puces se cherchent d’abord à genoux.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Royale,_Versailles.jpg'),
      },
      {
        nom: 'Jussieu, Petits-Bois, Picardie, Satory : la vie en immeuble',
        texte: 'Au nord-est, **Bernard-de-Jussieu, Petits-Bois et Picardie** forment un ensemble surtout résidentiel ; au sud-ouest, l’habitat de **Satory** est fait uniquement d’immeubles, où logent des personnels de la Défense et leurs familles (Wikipédia). Les mutations professionnelles y rendent la question de l’occupant précédent très concrète. Sur un sol lisse, le balai suffit rarement mais l’aspirateur travaille bien ; ce sont alors la moquette, le tapis de la chambre et le canapé qui gardent les jeunes stades. Nous traitons ces surfaces textiles autant que le sol dur.',
        photo: photoVille('versailles', 'residences.jpg', 'Résidences de six étages en pierre claire, aux volets orangés, au milieu de pelouses arborées, à Versailles', 'Des **résidences entourées de pelouses** à Versailles : l’herbe au soleil accueille mal les jeunes puces, le tapis du salon bien mieux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Tranquillit%C3%A9_-_Versailles_(FR78)_-_2025-07-19_-_1.jpg'),
      },
      {
        nom: 'Montreuil, Porchefontaine, Clagny-Glatigny : portes sur jardin',
        texte: 'Ces quartiers mêlent pavillons, jardins et résidences. Ici, l’animal entre et sort, et le sol à traiter change de nature : carrelage de cuisine, escalier de bois, tapis d’entrée, buanderie. Dehors, l’herbe en plein soleil dessèche les jeunes puces, tandis que le dessous d’une haie, d’une terrasse surélevée ou d’un abri reste frais. Hérisson, chat de passage ou rongeur peuvent y perdre quelques puces. Nous vérifions ces zones, puis nous revenons au point de contact : le palier, le panier, le fauteuil préféré.',
        photo: photoVille('versailles', 'rue-haies.jpg', 'Rue en courbe bordée de haies épaisses, de murets de pierre et de grands pins, à Versailles', 'Une **rue de haies et de murets** : l’ombre au pied des clôtures convient mieux aux larves que la pelouse exposée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Mirabeau_-_Versailles_(FR78)_-_2025-07-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À quoi ressemblent les puces à Versailles : quatre indices sur un vieux parquet',
    intro: 'Sur du chêne foncé, une puce brune passe pour un éclat de bois et une larve pour un fil de poussière. Voici de quoi comparer avant de nous écrire. Si votre cliché est flou, envoyez-le quand même avec une photo de la pièce : le contexte aide autant que l’insecte.',
    items: [
      {
        nom: 'La puce adulte, celle qui saute',
        texte: 'Elle mesure de **1 à 3 mm**, n’a pas d’ailes et semble pincée sur les côtés, ce qui l’aide à filer entre les poils. Un bond la porte à **18 cm** du sol, assez pour une cheville ou l’ourlet d’un rideau. L’espèce en cause est en règle générale la **puce du chat** : elle représente plus de 90 % des puces prélevées sur les chats et aussi sur les chiens. Un caniche versaillais peut donc héberger des puces « de chat » sans avoir croisé un seul félin.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : sur un parquet sombre de Versailles, posez une feuille blanche au sol pour la repérer.' },
      },
      {
        nom: 'La larve, invisible entre deux lames',
        texte: 'Un petit ver clair, sans pattes, qui fuit la lumière : la larve descend dans le joint du plancher ou au cœur du tapis. Elle compte pour **35 %** d’une population de puces. Dans une moquette, l’aspirateur n’en décroche que **15 à 27 %**, quand il emporte environ 90 % des œufs. Voilà pourquoi un logement passé et repassé à l’aspirateur peut continuer à produire des adultes, et pourquoi nous déposons au sol un produit qui bloque la croissance.',
        photo: { ...PH_LARVE, legende: 'La **larve de puce** : dans un logement ancien de Versailles, elle se tient dans l’épaisseur des joints, pas à la surface des lames.' },
      },
      {
        nom: 'Le cocon, collé au pied du mur',
        texte: 'Avant de devenir adulte, la larve tisse un cocon où s’accrochent grains de poussière et fibres. Une plinthe décollée, le dessous d’une bibliothèque, l’angle d’une cheminée condamnée lui conviennent. Les cocons ne forment que **10 %** de l’ensemble, mais ils expliquent les mauvaises surprises : dans une location sans occupant, l’éclosion peut être repoussée jusqu’à ce que des pas reviennent dans la pièce (université du Kentucky).',
        photo: { ...PH_COCONS, legende: 'Des **cocons au bas d’une plinthe** : dans un appartement versaillais en attente de locataire, c’est ce bord de pièce qu’il faut éclairer.' },
      },
      {
        nom: 'Les piqûres, un indice et pas une preuve',
        texte: 'Des boutons rouges rapprochés, sur le bas de jambe, évoquent la puce ; des boutons sur le haut du corps, au réveil, demandent de regarder aussi le lit. La peau seule ne tranche pas. Notre comparatif [reconnaître une piqûre de puce, de punaise ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) aide à trier. En cas de forte réaction, de fièvre ou de plaie qui s’infecte, voyez un médecin ou un pharmacien : nous soignons les logements, pas la peau.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres groupées** : notez leur date et la pièce où elles arrivent, le diagnostic dans votre logement versaillais ira plus vite.' },
      },
    ],
  },
  local: {
    titre: 'Vieux planchers, baux courts et étages : ce qui prolonge une infestation de puces à Versailles',
    paras: [
      '**Le sol d’abord.** Un parquet ancien travaille avec les saisons : ses lames s’écartent l’hiver sous l’effet du chauffage, se resserrent quand l’air redevient humide. La poussière qui s’y dépose mêle peaux mortes, poils et miettes, et la descendance d’une puce y trouve gîte et couvert. Le cycle entier dure de **12 à 174 jours** selon la chaleur et l’humidité ; dans une pièce chauffée, l’hiver n’offre donc pas de répit. La mauvaise idée serait de poncer ou de vitrifier pour en finir : on enferme la poussière, on complique l’application du traitement, et on perd de vue ce qui se passe dans les fentes.',
      '**Le bail ensuite.** Versailles compte un peu plus de locataires que de propriétaires occupants : **19 179** ménages louent, soit **50,8 %** (Insee, 2023). À chaque remise de clés, un logement change de mains sans changer de sol. Imaginons un deux-pièces quitté en juin par une personne et son chat, repeint en juillet, loué en septembre. Personne n’a rien vu, puisque personne n’y vivait. Les nouveaux occupants posent leurs cartons, marchent, et ce sont eux que les puces trouvent. La page [comprendre le cycle de vie de la puce](/blog/cycle-de-vie-puce) détaille ce sommeil.',
      '**L’étage enfin.** Habiter au quatrième ne protège pas d’une puce qui voyage sur un animal, dans un panier ou dans les plis d’un fauteuil acheté d’occasion. À l’inverse, un seul logement piqué ne condamne pas tout l’immeuble : le palier, la loge ou l’appartement voisin ne sont à voir que si des indices y mènent. Nous raisonnons du point le plus infesté vers l’extérieur : la pièce de l’animal, les pièces qu’il traverse, l’entrée, puis seulement la cage d’escalier, la cour ou la cave.',
      '**Et le vert autour.** La ville compte plus de la moitié de son territoire en espaces verts ou boisés, entre le parc du château, la forêt de Versailles et la lisière de Fausses-Reposes (Wikipédia). Pour un chien promené au frais des sous-bois, la protection antiparasitaire se règle avec le vétérinaire, sur l’année. Pour vous, le bon réflexe tient au retour : le tapis d’entrée se secoue dehors, la couverture du chien passe en machine, et la première piqûre aux chevilles se prend au sérieux, avant que le couloir ne serve de pouponnière.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Versailles (78000) : quatre temps, du palier au dernier joint',
    etapes: [
      { t: 'Vous racontez, nous chiffrons', x: 'Date d’entrée dans les lieux, animal présent ou parti, type de sol, étage, pièces où l’on se fait piquer : ces détails et deux photos suffisent à établir un devis gratuit. Pour un appartement, le prix commence à **120 € TTC** ; un hôtel particulier divisé, une maison ou un commerce se chiffre sur devis. Tout est expliqué sur la page [prix d’un traitement contre les puces](/tarifs/puces).' },
      { t: 'Le technicien lit le sol', x: 'Lampe rasante le long des plinthes, lame de carton dans les joints, coussins soulevés, panier retourné : il cherche adultes, larves, cocons et petits grains sombres laissés par les puces. Il repère aussi les zones à ne pas mouiller, comme un parquet ciré ou un tapis fragile. Si rien n’accuse l’animal, il élargit vers le palier, la cave et les traces de rongeurs.' },
      { t: 'Sol, tissus, recoins : une seule séance', x: 'L’**insecticide professionnel** choisi associe une action sur les adultes et un **régulateur de croissance** pour les jeunes stades. Il se dépose en suivant le sens des lames, les seuils, le dessous des meubles lourds. La **vapeur sèche** complète sur le canapé, le matelas du chien ou les rideaux qui touchent terre. Le logement se traite en entier, chambre d’amis comprise : une pièce oubliée suffit à relancer le cycle.' },
      { t: 'Deux semaines d’aspirateur', x: 'Des puces sortent encore des cocons pendant une quinzaine de jours environ : c’est prévu. Passez l’aspirateur chaque jour ou un jour sur deux, en insistant sur les joints, puis sortez le sac de l’appartement. Les vibrations et la chaleur de la vie courante poussent les retardataires à éclore, au contact du produit resté en place. Gardez l’attestation que nous vous remettons : elle sert auprès du bailleur ou du syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Versailles (78000) : cinq situations types en appartement et en maison',
    cas: [
      { t: 'Situation type : le studio loué sans animal', x: 'Une étudiante emménage près de la gare des Chantiers. Pas de chat, pas de chien, des chevilles couvertes de boutons au bout de trois soirs. L’hypothèse à vérifier : des cocons laissés sous l’ancien lit. Elle photographie, écrit à son propriétaire et garde l’état des lieux. Nous traitons le studio entier, placard et coin cuisine compris, et l’attestation rejoint le dossier du bail.' },
      { t: 'Situation type : le vieux chat du troisième', x: 'Il ne sort plus depuis des années, donc personne ne pense aux puces. Mais un visiteur à quatre pattes est passé à Noël, ou un tapis est arrivé d’un vide-maison. Le vétérinaire examine le chat ; de notre côté, le traitement couvre le fauteuil où il dort, le tour des plinthes et la chambre. Rapprocher les deux dates évite que le chat propre retrouve un sol infesté.' },
      { t: 'Situation type : le plancher qu’on allait poncer', x: 'Un couple rachète un appartement ancien et prévoit de refaire le parquet. Les premiers piqués sont ceux qui prennent les mesures. Mieux vaut inverser le calendrier : traiter d’abord, aspirer les joints pendant la quinzaine qui suit, puis lancer les travaux quand plus rien ne saute. Les artisans y gagnent aussi.' },
      { t: 'Situation type : la garde alternée du chien', x: 'Une semaine à Montreuil, l’autre à Porchefontaine, et des puces dans les deux foyers. Traiter une seule adresse reviendrait à remettre l’animal dans le réservoir de l’autre. Nous programmons les logements l’un après l’autre, avec un passage chez le vétérinaire entre-temps et un même lavage à 60 °C pour les deux couchages.' },
      { t: 'Situation type : l’appartement au-dessus d’une réserve', x: 'Au premier étage, aucune bête à la maison, un léger bruit derrière la cloison et des piqûres près de l’évier. Ici, la puce n’est peut-être qu’un symptôme. Si des crottes ou des passages confirment un rongeur, la [dératisation à Versailles](/deratisation/versailles) se prévoit avec le traitement anti-puces : retirer les rats sans traiter le sol laisserait leurs puces chercher un autre hôte.' },
    ],
  },
  quiPaie: {
    titre: 'Appartement loué à Versailles : qui prend en charge le traitement des puces ?',
    paras: [
      'Le texte de référence est l’**article 6 de la loi du 6 juillet 1989** : le bailleur doit remettre un logement décent, exempt de toute infestation d’espèces nuisibles et parasites. Quand les puces se déclarent dans les tout premiers jours, sans animal chez le locataire, ce texte donne un point d’appui sérieux. Encore faut-il des traces : courrier daté, photos des insectes, copie de l’état des lieux, liste des pièces touchées.',
      'La situation se discute davantage après des mois d’occupation. Si votre chien ou votre chat a ramené les puces, l’entretien du logement et de l’animal vous incombe en principe. Entre les deux, un doute honnête existe : un cocon ancien, un voisin, un rongeur. Évitez l’affrontement et proposez un constat par un professionnel. En cas de blocage, l’**ADIL** renseigne gratuitement et le conciliateur de justice peut rapprocher les points de vue.',
      'En copropriété, la cave, la cour et l’escalier dépendent du **syndic**. Un animal qui niche sous une descente de cave, des rongeurs dans un local commun : c’est à lui qu’il faut l’écrire. Le coût d’une désinsectisation de ces parties communes figure parmi les **charges récupérables** auprès des locataires. Pour préparer votre courrier, lisez [location, copropriété et nuisibles : la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Les puces peuvent-elles vraiment vivre dans un parquet ancien ?', a: 'Leurs œufs, larves et cocons, oui ; l’adulte, lui, cherche un animal ou une jambe. Les joints ouverts offrent de l’ombre, un peu de fraîcheur et de la poussière nourrissante. C’est pourquoi un vieux plancher se traite dans le sens des lames, et pas seulement en surface.' },
    { q: 'Faut-il démonter les plinthes de mon appartement du quartier Notre-Dame ?', a: 'Non, pas pour un traitement classique. Le produit s’applique au ras de la plinthe et dans la fente qui la sépare du sol. Si l’une d’elles est déjà décollée, signalez-la : nous la soulevons ensemble pour voir ce qui se cache derrière, et vous la refixerez après la quinzaine d’aspiration.' },
    { q: 'Mon plancher est ciré : le traitement va-t-il le tacher ?', a: 'Dites-le dès la prise de rendez-vous. Nous vérifions avec vous, dans un angle discret, comment la finition réagit avant de traiter la pièce. Cire, huile ou vernis ancien ne réagissent pas tous pareil, et un tapis de valeur se traite à part. Évitez de cirer dans les jours qui précèdent comme dans la quinzaine qui suit.' },
    { q: 'Je viens d’emménager dans un studio près des Chantiers et je me fais piquer : par quoi commencer ?', a: 'Par une preuve. Marchez dix minutes en chaussettes blanches et hautes, photographiez ce qui s’y accroche, puis écrivez au bailleur le soir même. Aspirez ensuite le studio en entier et appelez-nous. L’article [des puces chez soi quand on n’a pas d’animal](/blog/puces-maison-sans-animal) aide à remonter la piste.' },
    { q: 'Au quatrième étage, d’où peuvent venir des puces ?', a: 'D’un animal qui vit ou a vécu là, d’un visiteur à quatre pattes, d’un meuble rembourré ou d’un tapis d’occasion. Une puce venue du trottoir ne gravit pas quatre étages toute seule. L’altitude écarte surtout la piste du jardin, et resserre l’enquête sur ce qui est entré par la porte.' },
    { q: 'Mes voisins du dessous ont des puces : dois-je faire traiter chez moi ?', a: 'Pas d’office. Surveillez vos chevilles et l’animal, si vous en avez un, pendant deux à trois semaines, et aspirez l’entrée. Si rien ne pique, inutile de traiter. En revanche, si un chat circule entre les deux logements, ou si les piqûres commencent, une intervention groupée évite les allers-retours.' },
    { q: 'Notre immeuble du quartier Saint-Louis a une cave commune où dort un chat : qui prévenir ?', a: 'Le syndic, par écrit, avec une photo du lieu. Le couchage improvisé d’un animal peut accumuler des œufs de puces. Le syndic fait traiter la partie commune ; votre logement ne sera traité que s’il est touché. Le sort du chat mérite un échange avec une association ou un vétérinaire, sans le déloger à la hâte.' },
    { q: 'Je loue mon appartement versaillais meublé : que vérifier entre deux locataires ?', a: 'Demandez au partant s’il avait un animal, même de passage. Regardez sous le lit, dans les plis du canapé et au bas des plinthes, puis aspirez en profondeur. Au moindre signe, traitez pendant que le logement est libre et conservez l’attestation. Un bailleur en meublé doit, lui aussi, remettre un logement sans parasites à son locataire.' },
    { q: 'Faut-il jeter les tapis et le fauteuil de famille ?', a: 'Rarement pour des puces. Un tapis supporte l’aspiration des deux faces, un fauteuil reçoit la vapeur sèche si son tissu l’accepte. Ne les descendez pas sur le trottoir encore infestés : vous sèmeriez des œufs dans l’escalier. Montrez-nous la pièce en photo, nous vous dirons ce qui se récupère.' },
    { q: 'Le parc du château ou la forêt de Fausses-Reposes sont-ils un nid à puces ?', a: 'Rien ne permet de l’affirmer, et une allée ensoleillée leur convient mal. Les endroits plus favorables sont les coins ombragés et humides où passent des animaux sauvages. Un chien régulièrement protégé par son vétérinaire en profite tranquillement ; un chien sans suivi peut en rapporter de n’importe quelle promenade.' },
    { q: 'Combien coûte un traitement anti-puces à Versailles ?', a: 'Dès **120 € TTC** pour un appartement. Le devis est gratuit et tient compte de la surface, du nombre de pièces à traiter et des sols. Pour une maison, un immeuble entier ou un établissement, nous chiffrons au cas par cas.' },
    { q: 'Intervenez-vous en urgence le week-end à Versailles ?', a: 'Oui, nous travaillons sept jours sur sept, y compris le soir. Dites-nous ce qui presse : un nourrisson au sol, un déménagement imminent, un locataire qui arrive. Nous vous proposons alors le créneau disponible le plus proche, et nous vous indiquons comment occuper les lieux en attendant.' },
    { q: 'Où dormir en attendant votre passage ?', a: 'Dans votre lit, si possible. Changer de chambre avec l’animal étend le problème. Lavez les draps à 60 °C, éloignez le lit du mur, relevez la couette qui traîne et aspirez autour. Évitez de partir dormir chez des proches avec un plaid ou un panier non lavé.' },
    { q: 'Peut-on rester pendant l’intervention ?', a: 'Non, les pièces traitées doivent être libres d’occupants et d’animaux jusqu’à l’heure que le technicien vous indique. Prévoyez une sortie, et une solution pour le chat. Signalez à l’avance une grossesse, un nourrisson, un aquarium ou une cage : la préparation change et mieux vaut l’organiser au téléphone.' },
    { q: 'Pourquoi vois-je encore une puce dix jours après le traitement ?', a: 'Parce que les cocons protègent la puce formée jusqu’à sa sortie. Les émergences durent environ deux semaines, et quelques individus isolés peuvent encore se montrer un peu plus tard. Notez le nombre et la pièce : si la courbe descend, tout se déroule comme prévu. Si elle stagne au-delà de quatre semaines, rappelez-nous.' },
    { q: 'La vitrification du parquet règle-t-elle le problème ?', a: 'Elle ferme des cachettes, ce qui est utile plus tard, mais elle ne détruit pas une infestation en cours. Traitez, respectez les deux semaines d’aspiration, vérifiez que les piqûres ont cessé, et confiez ensuite les joints à un parqueteur. Dans l’autre ordre, les adultes déjà éclos continueront de piquer.' },
    { q: 'Un fumigène acheté en magasin peut-il suffire dans un deux-pièces ?', a: 'Non. L’université du Kentucky ne recommande pas ces diffuseurs contre les puces. Le problème se loge sous les meubles, au fond des joints et dans l’épaisseur des tissus : il faut aller le chercher à cet endroit, avec un produit et des gestes adaptés, puis tenir l’aspiration dans la durée.' },
    { q: 'Mon enfant peut-il attraper un ver à cause des puces ?', a: 'C’est rare, mais décrit : le ténia Dipylidium caninum se transmet quand une puce infestée est avalée. Le chat ou le chien est bien plus concerné. En cas de doute, parlez-en au médecin pour l’enfant et au vétérinaire pour l’animal. Supprimer les puces du logement coupe cette voie.' },
    { q: 'L’exterminateur se gare-t-il devant l’immeuble avec un véhicule marqué ?', a: 'Sur simple demande, notre **exterminateur** se déplace avec un véhicule banalisé. Dans une petite rue où tout le monde se connaît, c’est un détail qui compte. Le document de fin d’intervention vous est remis personnellement ; libre à vous de le transmettre au bailleur, au gardien ou au syndic.' },
    { q: 'Traitez-vous les puces dans les autres villes des Yvelines ?', a: 'Oui. Au sud-ouest de Versailles, nous intervenons à [Montigny-le-Bretonneux](/puces/montigny-le-bretonneux) et à [Trappes](/puces/trappes), et plus au nord à [Saint-Germain-en-Laye](/puces/saint-germain-en-laye). La page [puces dans les Yvelines](/puces/yvelines) rassemble les communes du département.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_V, INSEE, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Versailles : l’essentiel avant d’appeler',
      points: [
        '**Budget** : un appartement se traite dès 120 € TTC, les autres lieux sur devis gratuit ([détail des prix](/tarifs/puces)).',
        '**Où sont les puces** : pour l’essentiel dans le sol et les tissus, pour une petite part sur l’animal.',
        '**Le point sensible versaillais** : les joints d’un parquet ancien, où l’aspirateur atteint mal les larves.',
        '**La question qui débloque l’enquête** : qui vivait là avant vous, et avec quel animal ?',
        '**Le duo gagnant** : traitement du logement par nos soins, traitement de l’animal par le vétérinaire.',
        '**Après** : aspiration suivie pendant deux semaines, garantie 1 an, nouvelle visite si besoin.',
        '**En cas d’urgence** : photo sur WhatsApp ou appel, tous les jours, soirée et week-end compris.',
      ],
    },
    barometre: 'Ces chiffres viennent de l’Insee pour la ville, d’universités et d’encyclopédies pour l’insecte ; chaque lien figure en bas de page. Envie d’aller plus loin ? Notre dossier [tout savoir sur les puces](/blog/puces-tout-savoir) reprend la biologie, et la page [traitement des puces](/services/puces) présente la prestation.',
    interventionNote: 'Vous hésitez encore sur le nom de l’insecte ? L’outil [identifier un nuisible](/identifier-nuisible) pose quelques questions simples. Et si vous rentrez d’une longue absence, voyez pourquoi [les puces attendent parfois le retour des vacances](/blog/puces-retour-de-vacances-logement-vide).',
    methodes: {
      titre: 'Élimination des puces à Versailles : un outil pour chaque cachette',
      intro: 'Un seul geste ne vient pas à bout de quatre stades qui n’habitent pas au même endroit. La combinaison ci-dessous s’ajuste au revêtement, au mobilier et à la présence d’enfants ou d’animaux.',
      items: [
        { t: 'Le produit de sol à double effet', x: 'Réservé aux professionnels certifiés, il agit sur les puces qui marchent et empêche les plus jeunes de devenir adultes. Sur un plancher, nous suivons les joints ; sur une moquette, nous couvrons toute la surface.' },
        { t: 'La vapeur sèche sur les tissus', x: 'Fauteuils, coussins, sommier tapissé, panier : la chaleur pénètre la fibre en mouillant très peu. Elle évite de déposer un produit là où l’on pose la joue. Un velours ancien ou une tapisserie fragile demandent un essai préalable.' },
        { t: 'Le suceur fin, avant et après', x: 'L’embout étroit retire la poussière dont vivent les larves et une bonne part des œufs. Il prépare le terrain au traitement anti-puces, puis il ramasse les adultes tardifs pendant la quinzaine suivante.' },
        { t: 'Le lavage à haute température', x: 'Tout ce que l’animal touche et qui supporte **60 °C** part en machine. Transportez le linge dans un sac fermé jusqu’à la buanderie, surtout si elle est commune à l’immeuble.' },
        { t: 'La recherche de la source', x: 'Ancien occupant, chat de cour, rongeur, meuble récupéré : tant que l’origine reste ouverte, le sol se recharge. C’est la partie la moins visible de notre travail, et celle qui évite de recommencer.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Versailles : ce que vous pouvez en attendre',
      items: [
        { t: 'Un regard sur le bâti ancien', x: 'Joints, soupentes, cheminées condamnées, planchers cirés : nous adaptons l’application au support avant d’ouvrir le pulvérisateur.' },
        { t: 'Un prix écrit', x: 'Le devis est gratuit et vous parvient avant l’intervention, avec les pièces concernées et la préparation à prévoir.' },
        { t: 'Des réponses pour le bailleur', x: 'L’attestation précise la prestation réalisée. Locataire ou propriétaire, vous disposez d’une pièce datée à joindre à vos échanges.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage des produits réservés aux professionnels. Chaque consigne de retour dans les lieux vous est expliquée de vive voix.' },
        { t: 'Un travail coordonné', x: 'Vétérinaire, syndic, artisan qui attend pour le parquet : nous vous aidons à placer chacun dans le bon ordre.' },
        { t: 'De la réserve', x: 'Véhicule discret sur demande, aucune affiche sur le palier, aucun échange avec le voisinage sans votre accord.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Versailles : préparer un appartement au sol ancien',
      faire: [
        'Passer l’**embout fin** dans les joints, au pied des murs et sous les radiateurs, puis sortir le sac aussitôt.',
        'Dégager le **bas des placards** et tout ce qui repose sur le plancher : chaussures, livres, valises.',
        'Laver à **60 °C** draps, plaids et couvertures sur lesquels l’animal s’allonge.',
        'Fixer la consultation chez le **vétérinaire** à une date proche de la nôtre.',
        'Prévenir le **gardien ou le syndic** s’il faut ouvrir une cave ou un local fermé.',
      ],
      eviter: [
        'Lancer un **ponçage** ou reboucher les fentes avant la fin du traitement.',
        'Détremper le **parquet** à la serpillière dans l’idée de noyer les larves.',
        'Vider un **aérosol** ou un diffuseur du commerce la veille de notre venue.',
        'Entreposer tapis et coussins **sur le palier** ou dans l’escalier.',
        'Appliquer sur le chat un **produit prévu pour le chien** : le vétérinaire seul doit choisir.',
      ],
      note: 'Pas d’inquiétude si le vieux plancher n’est pas parfait : nous préférons un logement simplement dégagé et aspiré à un grand ménage humide. Si vous ne pouvez pas déplacer un meuble lourd, laissez-le et montrez-le-nous.',
    },
    tarifsIntro: 'À surface égale, un sol lisse se traite plus vite qu’un parquet à joints ouverts couvert de tapis. Le devis tient compte de ces différences, du nombre de pièces et de l’accès. Il est gratuit et vous le recevez avant toute intervention.',
    garantie: {
      titre: 'Garantie 1 an sur les puces à Versailles : ce qui est normal, ce qui ne l’est pas',
      paras: [
        'Pendant les deux premières semaines, croiser un adulte n’a rien d’anormal : il vient d’un cocon que le produit n’a pas pu pénétrer. L’université du Kentucky parle de quelques semaines avec des puces isolées. Aspirez, comptez, et résistez à l’envie de laver le sol à grande eau, ce qui retirerait le produit trop tôt.',
        'Au-delà de **quatre semaines**, si les piqûres continuent, il faut rouvrir l’enquête : une pièce restée fermée, un animal dont le soin a pris du retard, un second logement où le chien séjourne, un rongeur. La garantie d’un an nous fait revenir et, si besoin, reprendre le traitement.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, hôtels et bureaux de Versailles : organiser un traitement anti-puces',
      intro: 'L’Insee recense **17 hôtels et 872 chambres** à Versailles. À côté de l’hébergement, la ville réunit commerces, bureaux et copropriétés anciennes. Pour chacun, l’enjeu est le même : agir au bon endroit sans désorganiser le reste.',
      items: [
        { t: 'Propriétaires bailleurs', x: 'Profitez de la vacance entre deux baux pour faire vérifier puis traiter un logement qui a hébergé un animal. Le sol est nu, l’accès facile, et l’attestation accompagne la remise des clés.' },
        { t: 'Conseils syndicaux et syndics', x: 'Une cave, une cour ou un local à vélos se traite séparément des appartements. Nous distinguons par écrit ce qui relève du commun et ce qui reste privatif, pour que chacun sache ce qu’il commande.' },
        { t: 'Hôtels', x: 'Une chambre signalée se retire de la vente, s’inspecte, puis se traite moquette et assises comprises. Si des indices y mènent, les chambres voisines s’inspectent aussi. Les horaires se calent avec la réception, sur devis.' },
        { t: 'Bureaux et commerces', x: 'Une moquette de bureau ou une arrière-boutique peut être touchée après le passage d’un animal ou de rongeurs. Nous venons en dehors des heures d’ouverture au public, avec un document pour votre dossier.' },
      ],
    },
    prevention: {
      titre: 'Un parquet versaillais sans puces : cinq habitudes qui tiennent dans la durée',
      items: [
        { t: 'Un aspirateur, pas un balai', x: 'Une fois par semaine, l’embout étroit le long des joints et des plinthes. Le balai déplace la poussière, l’aspirateur la retire, avec les œufs qu’elle contient.' },
        { t: 'Un calendrier vétérinaire', x: 'Le chat d’appartement en a besoin autant que le chien qui sort. Le vétérinaire fixe le produit et le rythme, y compris en hiver.' },
        { t: 'Une quarantaine pour l’occasion', x: 'Un tapis ou un fauteuil acheté d’occasion s’examine dehors ou dans une pièce vide, s’aspire, et n’entre au salon qu’ensuite.' },
        { t: 'Des joints refermés au bon moment', x: 'Quand plus aucune puce n’a été vue depuis plusieurs semaines, faire garnir les fentes larges supprime des cachettes et facilite le ménage.' },
        { t: 'Un état des lieux précis', x: 'À l’entrée comme à la sortie, notez la présence d’un animal et l’état des sols. Cette ligne évite bien des discussions si des piqûres surviennent.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Versailles (78000) : que faire dans l’heure qui suit ?',
      paras: [
        'D’abord, limiter l’étendue : fermez la pièce la plus touchée, aspirez l’entrée et le tour des lits, mettez les textiles de l’animal en machine. Gardez une puce sur un morceau d’adhésif transparent, elle servira à l’identification. En cas de malaise ou de réaction étendue, c’est un avis médical qu’il vous faut avant tout.',
        'Ensuite, joignez-nous au **07 68 07 72 19** ou par WhatsApp. En quelques échanges, vous avez un devis et une date. L’**exterminateur de puces** arrive avec le produit de sol, la vapeur et une lampe, et il quitte le logement après vous avoir montré quoi aspirer, où, et pendant combien de temps.',
      ],
    },
    mairieNote: 'Pour une cave, une cour ou un escalier, écrivez d’abord au syndic. Un logement loué dont l’état pose un problème de salubrité, sans réponse du bailleur, peut être signalé à la mairie de Versailles. Animal errant ou rongeurs sur la voie publique : c’est aussi vers la commune qu’il faut se tourner.',
  },
}

export default fiche
