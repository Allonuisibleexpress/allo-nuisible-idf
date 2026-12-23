// Fourmis à Conflans-Sainte-Honorine (78700), refonte du 23/12/2026. Fil de la page : « le tour du propriétaire » (la fourmi signale un
// joint, un bois, une gouttière à reprendre ; on fait le tour de la maison du toit au sous-sol). La page souris suit un autre fil.
// Faits sur la ville : geo.api (78172 : 36 958 habitants, 9,88 km²), Insee RP 2023 (15 970 logements, 8 315 maisons soit 52,1 %,
// 7 369 appartements, 61,1 % de propriétaires, 2 297 résidences principales de 2006 à 2020 soit 15,6 %, 542 d’avant 1919, 1 hôtel de
// 51 chambres) et article Wikipédia du dossier derat-blocs (confluent, plateau calcaire, partie basse inondable, carrières, Fin-d’Oise,
// deux gares, zones d’activités au nord, limite avec Éragny, climat).
// Voisine avec page fourmis : Saint-Germain-en-Laye (îles rattachées à Conflans, voir la page souris). Page /fourmis/yvelines absente.
// Écartés : chiffres amputés de l’article, projet de port, canal, histoire du prieuré, carrières comme origine de fourmis, présence de
// fourmis dans un lieu nommé, état des bois photographiés.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('78172', 'Conflans-Sainte-Honorine')
const INSEE_CON = { label: 'Insee, dossier complet, Conflans-Sainte-Honorine (78172) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78172' }
const WIKI_VILLE = wiki('Conflans-Sainte-Honorine', 'batellerie, confluent de l’Oise et de la Seine, plateau calcaire, partie basse inondable, climat, Fin-d’Oise, gares, zones d’activités, limite avec Éragny')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une fourmi ne ment pas sur l’état d’une maison. Elle passe là où le joint a lâché, creuse là où la gouttière fuit, grimpe là où la glycine n’a pas été taillée. À Conflans-Sainte-Honorine, où plus d’un logement sur deux est une maison, son passage vaut un rappel d’entretien. Nous traitons la colonie, puis nous vous montrons ce qu’elle avait remarqué avant vous.',
  societe: {
    titre: 'Société de désinsectisation à Conflans-Sainte-Honorine (78700) : la fourmi, le joint et la gouttière',
    paras: [
      'Deux rivières, un vieux bourg en pente, un plateau construit : Conflans occupe le point où l’Oise rejoint la Seine, et l’essentiel de son relief est un plateau calcaire qui domine les cours d’eau d’une trentaine de mètres (Wikipédia). Sur un tel terrain, l’eau de pluie cherche toujours à descendre, et une maison mal protégée la reçoit au passage. Or l’eau amollit le bois et vide les joints. Quand notre **société de désinsectisation** arrive pour des fourmis, elle regarde donc aussi les murs.',
      'La commune réunit **36 958 habitants** et **15 970 logements**, dont **8 315 maisons** et **7 369 appartements** (Insee, 2023). Six ménages sur dix, **61,1 %** exactement, sont propriétaires de leur résidence principale. Cela change la conversation : la personne qui nous ouvre peut en général décider d’une réparation le jour où nous la lui montrons. Un traitement suivi d’un joint neuf vaut mieux qu’un traitement tout seul.',
      'Nos techniciens titulaires du **Certibiocide** partent de Saint-Maurice et interviennent tous les jours, soirs et week-ends compris. Le tour de la maison révèle parfois un autre locataire : une guêpe sous la rive du toit, voir [nids de guêpes à Conflans](/destruction-nid-guepes/conflans-sainte-honorine), ou des crottes au fond du cellier, voir [souris à Conflans](/souris/conflans-sainte-honorine). Dites-le dès le premier message, nous préparerons le matériel en conséquence.',
    ],
  },
  chiffres: [
    { valeur: '52,1 %', texte: 'des logements conflanais sont des maisons (Insee, 2023). Toit, façade, terrasse, sous-sol : quatre niveaux à inspecter, et un seul décideur dans bien des cas.', source: INSEE_CON },
    { valeur: '2 297', texte: 'résidences principales ont été achevées entre 2006 et 2020, soit 15,6 % (Insee, 2023). Une construction récente a elle aussi ses points faibles, comme un joint de terrasse qui se rétracte ou une gaine mal rebouchée.', source: INSEE_CON },
    { valeur: '19 mm', texte: 'environ pour une reine de fourmi charpentière. Une bête de cette taille sur un rebord de fenêtre en mai mérite une photo et un coup d’œil au bois.', source: WIKI_CAMPONOTUS },
    { valeur: '5 000 à 15 000', texte: 'fourmis noires des jardins par colonie, selon la saison. L’entretien ferme la porte à cette foule ; il ne la fait pas disparaître. D’où l’intérêt de traiter d’abord, de réparer ensuite.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Conflans-Sainte-Honorine : cinq lieux, cinq parties de la maison à vérifier',
    intro: 'La ville est née au bord de la Seine avant de s’étendre (Wikipédia). Plutôt que d’opposer le bas et le haut, nous vous proposons une promenade où chaque décor renvoie à un morceau de votre propre maison. Ces lieux servent d’exemples : nous n’y signalons aucune colonie.',
    zones: [
      {
        nom: 'Le porche de Saint-Maclou : le bois exposé',
        texte: 'Devant l’église Saint-Maclou, un porche à charpente apparente abrite la porte, en haut d’une volée de marches. Il rappelle un point que l’on oublie chez soi : un bois visible se surveille facilement, un bois caché ne se surveille pas. Auvent, marquise, poteau de carport, bas de volet : passez la main dessous une fois par an. Sec et dur, il ne risque rien de la charpentière. Mou, noirci ou taché de sciure, il demande un avis, puis une réparation.',
        photo: photoVille('conflans-sainte-honorine', 'maclou-porche.jpg', 'Le porche néogothique de l’église Saint-Maclou de Conflans-Sainte-Honorine, avec sa charpente apparente', 'Le porche de **Saint-Maclou** et sa charpente visible : un auvent de maison se contrôle de la même façon, par-dessous et à la main.', 'Pierre Poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_%2878%29%2C_%C3%A9glise_Saint-Maclou%2C_porche_n%C3%A9ogothique_1.jpg'),
      },
      {
        nom: 'Le quai des Martyrs-de-la-Résistance : le seuil sur rue',
        texte: 'Des façades colorées, des volets rouges ou bleus, une bande d’herbe et de grands arbres en face. Ici, la porte d’entrée donne presque sur le trottoir. La partie basse de Conflans connaît des inondations périodiques, décrites comme peu désastreuses (Wikipédia). Après un épisode humide, un seuil peut se décoller et un bas de porte gonfler. Regardez la ligne de jour sous le battant. Si une file de petites fourmis l’emprunte, le gel se pose à cet endroit, et le menuisier passe après nous.',
        photo: photoVille('conflans-sainte-honorine', 'platanes-quai.jpg', 'Rangée de maisons colorées à volets rouges derrière une pelouse plantée de grands arbres, à Conflans-Sainte-Honorine', 'Le **quai des Martyrs-de-la-Résistance** : une porte proche du trottoir se juge à son seuil, premier endroit que nous éclairons.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_(78),_quai_des_Martyrs_de_la_R%C3%A9sistance_3.jpg'),
      },
      {
        nom: 'Le coteau : le toit et ses évacuations',
        texte: 'Vues d’en haut, les maisons du coteau montrent ce que leurs habitants voient rarement : des tuiles, des souches de cheminée, des fenêtres de toit et des rives au ras de la végétation. Une gouttière pleine de feuilles déborde sur un chevron, et ce chevron reste mouillé pendant des mois. La charpentière n’en demande pas davantage. Si de grosses fourmis se promènent sous vos combles, notre enquête remonte d’abord vers l’eau, avec vos photos prises depuis une lucarne ou depuis la rue.',
        photo: photoVille('conflans-sainte-honorine', 'vue-1.jpg', 'Vue sur la Seine depuis le coteau de Conflans-Sainte-Honorine, toits de tuiles au premier plan et rive boisée en face', 'Les toits du **coteau** au-dessus de la Seine : une tuile déplacée ou un chéneau bouché se repère mieux depuis la rue d’au-dessus.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Conflans_Sainte_Honorine_1.jpg'),
      },
      {
        nom: 'Le parc du Prieuré : la dépendance au fond du jardin',
        texte: 'Avec son socle de brique, son toit en pagode et ses herbes hautes au pied, le colombier du parc du Prieuré a tout d’une dépendance de conte. La vôtre est peut-être un abri à tondeuse. C’est là que l’on entasse des planches, des pots et un sac de terreau ouvert, à même le sol. Des fourmis y vivent sans gêner personne. Le souci commence si l’abri touche la maison ou partage un mur avec la cuisine : videz-le, surélevez le bois, puis regardez qui se sauve.',
        photo: photoVille('conflans-sainte-honorine', 'colombier.jpg', 'Le colombier du parc du Prieuré à Conflans-Sainte-Honorine, petit bâtiment au toit en pagode et lanternon', 'Le **colombier du Prieuré**, entouré d’herbes et de fleurs : une dépendance isolée peut garder ses fourmis, une remise collée à la maison non.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_%2878%29%2C_parc_municipal_du_Prieur%C3%A9%2C_colombier_1.jpg'),
      },
      {
        nom: 'Le confluent et Fin-d’Oise : le bateau-logement et l’appartement',
        texte: 'Au Pointil, l’Oise se jette dans la Seine, et Conflans reste la principale ville française de la batellerie (Wikipédia). Une péniche habitée possède des boiseries, une cuisine et quelques bacs de fleurs : assez pour intéresser une fourmi montée avec un pot. À deux pas, Fin-d’Oise a sa gare haute et sa gare basse. Si vous y louez un appartement, l’enquête prend une autre direction. À bord, nous cherchons le bois qui a gardé l’eau ; en étage, nous cherchons le tuyau qui traverse le mur.',
        photo: photoVille('conflans-sainte-honorine', 'confluence-oise.jpg', 'La confluence de l’Oise et de la Seine à Conflans-Sainte-Honorine, avec des pontons au premier plan', 'Le **confluent** et ses pontons : sur un bateau-logement, nous inspectons les bacs de plantes, la cuisine et les bois touchés par l’eau.', 'Akiry', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Oise_-_Avril_2013_-_Confluence_avec_la_Seine.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Ce que chaque fourmi dit de votre maison de Conflans-Sainte-Honorine',
    intro: 'Quatre espèces, quatre remarques sur le bâtiment. L’une critique vos joints, l’autre votre isolation autour des tuyaux, la troisième votre toiture, la dernière votre dallage. Reconnaître l’auteur du commentaire permet de choisir l’appât, puis l’artisan.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger) : « votre seuil est ouvert »',
        texte: 'Entre **3 et 5 mm**, une robe presque noire et le goût du sucré. Son nid reste dehors, sous une margelle, une marche ou une dalle de terrasse. Pour qu’elle atteigne le compotier, il faut un passage, et elle vous le montre avec une précision remarquable. Sa reine peut vivre une vingtaine d’années : si vous bouchez sans traiter, la même famille testera la fenêtre voisine au printemps suivant.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans une maison conflanaise, elle entre par le joint que l’on remet toujours à plus tard.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis) : « on circule bien derrière vos murs »',
        texte: 'De la couleur d’un grain de semoule, elle ne dépasse pas **2,5 mm** et descend jusqu’à 1,5 mm. Les **bâtiments chauffés** lui suffisent du premier janvier au 31 décembre. À Conflans, elle concerne plutôt un appartement, une résidence ou un établissement d’hébergement qu’un pavillon. Elle suit les vides autour des canalisations. Aucune pulvérisation ne la délogera : ce sont ses propres ouvrières qui doivent rapporter l’appât.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : si elle se montre dans une résidence de Conflans, prévenez aussi l’appartement du dessous.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda) : « votre bois a pris l’eau »',
        texte: 'La plus franche des quatre. Ses ouvrières de **7 à 15 mm** creusent des galeries dans un bois **humide ou abîmé** et rejettent une sciure que l’on prend pour de la poussière. Elles ne causent pas la fuite, elles la révèlent. Les sorties d’ailées se produisent surtout en mai et en juin, avec des retardataires jusqu’en août. Sans réparation, le traitement le mieux conduit laisse un logement prêt pour la suivante.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sous un toit du coteau, elle nous fait chercher la tuile avant la fourmilière.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium) : « votre dallage a bougé »',
        texte: 'Discrète et brun foncé, elle occupe les **pelouses**, le dessous des **dalles** et les joints de **pavés**. Dans une allée de garage, elle ne réclame rien et ne mérite rien. Une dalle affaissée contre la façade crée pourtant une poche d’air qui communique parfois avec le garage. Remettre la dalle à niveau fait alors plus d’effet qu’un bidon d’insecticide.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, **fourmi des gazons** : dans une allée de Conflans, un joint vidé vous renseigne sur le dallage plus que sur elle.' },
      },
    ],
  },
  local: {
    titre: 'Une ville de maisons entre deux rivières : pourquoi l’entretien compte autant que l’appât à Conflans-Sainte-Honorine',
    paras: [
      '**Le plateau.** Il porte aujourd’hui des rues d’habitation, des équipements et, surtout au nord, des zones d’activités (Wikipédia). Dans un quartier de maisons, chaque parcelle a sa terrasse, son garage et son bout de pelouse. Les fourmis s’y promènent sans connaître le cadastre. Quand la file arrive de chez le voisin, il n’y a ni coupable ni victime : il y a un passage à trouver, puis un appât à lui offrir.',
      '**La pente.** Entre le haut et le bas, une trentaine de mètres. Un jardin en gradins se tient avec des murets, des marches et des traverses, soit trois familles de cachettes. Les pierres sèches abritent des colonies que personne n’a de raison de déranger. Une traverse de bois à moitié enterrée se contrôle, elle, comme un poteau : si elle s’effrite, remplacez-la avant qu’elle ne touche une autre boiserie.',
      '**L’eau.** Rien n’indique que l’Oise et la Seine envoient des fourmis dans les cuisines. Le vrai sujet est domestique : remontée d’humidité dans un sous-sol, robinet extérieur qui goutte, bac de douche mal jointé. L’université du Kentucky associe la charpentière au bois humide ou endommagé. Asséchez la cause, et le traitement devient durable.',
      '**Les saisons.** Printemps peu arrosé, hiver froid : ainsi Météo-France décrit la région climatique de la commune (Wikipédia). Le bon moment pour le tour du propriétaire se situe à la sortie de l’hiver, quand les dégâts du gel se voient et que les colonies du sol se réveillent. Si vous croisez des insectes ailés ce jour-là ou plus tard, notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) vous évitera une fausse alerte.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Conflans-Sainte-Honorine (78700) : le tour de la maison avec notre technicien',
    etapes: [
      { t: 'Avant : trois photos et un prix', x: 'La fourmi de près, la file dans son décor, la façade ou la boiserie la plus proche. Envoyez-les par WhatsApp, ou racontez la scène au **07 68 07 72 19**. Un appartement est traité **dès 120 € TTC**. Une maison, une péniche habitée ou un local professionnel fait l’objet d’un devis gratuit, selon les critères de la page [tarifs fourmis](/tarifs/fourmis).' },
      { t: 'Dedans : la pièce touchée', x: 'Le technicien identifie l’espèce, suit la piste et cherche le point où elle quitte la pièce. Il ouvre le meuble sous évier, éclaire les plinthes, touche les joints. Vous l’accompagnez si vous le souhaitez : c’est votre maison, et vous savez mieux que lui quand la fuite a commencé.' },
      { t: 'Dehors : la cause et le nid', x: 'Façade, terrasse, abri, bas de gouttière : le tour se fait en quelques minutes et explique la suite. Le **gel appât professionnel** est placé là où les ouvrières le trouveront, et elles le portent à la reine. L’élimination de la colonie vient de ce partage. Un nid ouvert à portée de main, dans le bois ou sous une dalle libre, est traité directement.' },
      { t: 'Après : la liste des réparations', x: 'Les petites entrées sont colmatées une fois la file tarie. Pour le reste, vous recevez des conseils simples, classés du plus utile au moins utile. L’effet du gel se constate en général sous **48 h**, une colonie peut résister quelques semaines, et nous repassons si besoin. Attestation et garantie d’**un an** sur les zones traitées complètent l’ensemble.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Conflans-Sainte-Honorine (78700) : cinq situations types et le défaut qu’elles révèlent',
    cas: [
      { t: 'La glycine, le volet et la chambre', x: 'Une glycine encadre la fenêtre depuis vingt ans. Des fourmis noires apparaissent sur la table de nuit. La tige principale passe derrière le volet et touche un joint craquelé. Traitement au niveau de l’appui, taille franche autour du cadre, joint repris. Le nid, au pied de la plante, s’éteint avec l’appât.' },
      { t: 'La gouttière, le chevron et la sciure', x: 'Au grenier, un petit cône beige se reforme sous la même poutre. La gouttière déborde à cet angle depuis l’automne. Nous traitons les galeries de la charpentière et vous montrons le bois atteint. Couvreur, puis charpentier si la pièce est affaiblie : l’ordre a son importance.' },
      { t: 'La terrasse neuve et le joint absent', x: 'Maison achevée récemment, terrasse posée au ras de la baie. Dès avril, une file coupe le salon en diagonale. Entre la dalle et le rail, le joint d’étanchéité manque sur quelques centimètres. L’appât arrête la file, le constructeur ou le poseur est prévenu par écrit, et l’ouverture est refermée.' },
      { t: 'La péniche habitée et le bac d’herbes', x: 'Du basilic, de la ciboulette et une colonie minuscule sous le pot. À quai, les fourmis ont fini par visiter le garde-manger. Le bac quitte le bord le temps de l’intervention, le gel est posé dans des boîtes fermées, et nous vérifions les boiseries où l’eau a stagné.' },
      { t: 'L’appartement, la baignoire et le voisin', x: 'Une famille en résidence découvre de très petites fourmis jaunes en ouvrant la trappe de visite. Le tuyau traverse la dalle dans un trou deux fois trop large. Nous posons l’appât dans la trappe, proposons un contrôle chez le voisin et recommandons un vrai rebouchage, au syndic pour la gaine, à l’occupant pour la salle d’eau.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Conflans-Sainte-Honorine : le traitement d’un côté, la réparation de l’autre, qui règle quoi ?',
    paras: [
      'Chez les propriétaires occupants, six ménages sur dix ici, une seule personne reçoit les deux factures. Mieux vaut les prévoir dans le bon ordre. Le traitement d’abord, car un artisan qui rebouche une fissure pendant que la colonie est active la pousse simplement ailleurs. La réparation ensuite, dans les semaines qui suivent. Pour un défaut constaté sur une maison récente, relisez vos garanties de construction et écrivez au professionnel concerné.',
      'En **location**, il faut distinguer l’insecte du bâtiment. Un linteau pourri ou un toit qui fuit regarde le bailleur : la **loi du 6 juillet 1989** lui demande de fournir un logement décent, et service-public.fr mentionne l’absence de nuisibles et de parasites. Une file attirée par un sac de sucre percé se discute autrement. Envoyez un écrit daté avec la photo du défaut, et sollicitez l’ADIL si la réponse tarde.',
      'Dans une **copropriété**, la façade, la toiture et les gaines ne vous appartiennent pas en propre. Signalez le point d’entrée au syndic, qui peut faire traiter les parties communes ; une part de cette désinsectisation peut entrer dans les charges récupérables auprès des locataires, selon service-public.fr. L’article [nuisibles : propriétaire, locataire ou copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) développe chaque configuration.',
    ],
  },
  faq: [
    { q: 'Les fourmis abîment-elles ma maison ou se contentent-elles de passer ?', a: 'Tout dépend de l’espèce. La noire des jardins profite d’un passage qui existe déjà. La charpentière, elle, creuse un bois déjà humide ou abîmé. Une file sur le carrelage relève donc du désagrément, un tas de sciure sous une poutre demande une vérification du bois et de la toiture.' },
    { q: 'Faut-il réparer avant ou après le traitement ?', a: 'Après, pour les fissures et les joints par lesquels passe la file : l’appât a besoin de cette route. Avant ou en même temps, pour une fuite d’eau, car chaque jour compte pour le bois. Si vous hésitez, envoyez une photo du défaut avec celle de la fourmi, nous vous dirons quoi programmer.' },
    { q: 'Quel est le tarif pour une maison avec jardin à Conflans-Sainte-Honorine ?', a: 'Il est fixé par un devis gratuit, sur photos, parce que deux maisons ne demandent jamais le même travail. Les appartements bénéficient d’un prix de départ, **120 € TTC**. Terrasse, abri accolé, combles, nombre de pièces : ces éléments sont expliqués sur la page [tarifs du traitement des fourmis](/tarifs/fourmis).' },
    { q: 'Ma maison a moins de quinze ans : comment des fourmis peuvent-elles déjà entrer ?', a: 'Un bâtiment récent travaille lui aussi. Un joint de dilatation, un fourreau électrique ou le bord d’une terrasse laisse parfois un petit jour. Les fourmis du sol n’ont pas besoin d’un mur ancien. Repérez le passage, faites traiter, puis demandez à la personne qui a posé l’ouvrage de reprendre la finition.' },
    { q: 'Je vis sur une péniche à Conflans : venez-vous à bord pour des fourmis ?', a: 'Oui, si elle est habitée, sur devis. Indiquez-nous l’emplacement, la façon d’accéder au bord et la pièce concernée. Nous utilisons des appâts en boîtes, rien qui puisse couler dans l’eau. Sortez vos bacs de plantes sur le pont : ce sont eux que nous regarderons au début de la visite.' },
    { q: 'Mon jardin en pente est tenu par de vieilles traverses en bois : sont-elles à risque ?', a: 'Elles sont exposées, puisqu’elles touchent la terre et reçoivent l’eau de la pente. Enfoncez la pointe d’un tournevis : si elle entre sans effort, le bois est à changer. Une traverse isolée au milieu du talus n’est pas urgente. Une traverse appuyée contre la maison mérite d’être remplacée la première.' },
    { q: 'Mes murets de pierre sèche sont pleins de fourmis, dois-je les cimenter ?', a: 'Non, ce serait dommage et inutile. Au jardin, les fourmis aèrent la terre et recyclent les débris, rappelle l’université du Kentucky. Laissez le muret tel quel. Surveillez seulement l’endroit où il rejoint la façade : c’est ce raccord qui peut être garni, une fois la file traitée.' },
    { q: 'L’eau est montée dans mon sous-sol cet hiver : quels bois faut-il inspecter ?', a: 'Commencez par ce qui a touché l’eau : bas de porte, première marche, étagères, plinthes. Séchez, aérez, puis repassez un mois après avec une lampe. Un bois qui reste mou ou qui s’effrite doit être retiré. Aucun traitement contre les fourmis n’est nécessaire si vous ne voyez ni insecte ni sciure.' },
    { q: 'Habiter près des anciennes carrières change-t-il quelque chose pour les fourmis ?', a: 'Nous n’avons aucune raison de le penser. Conflans a fourni de la pierre calcaire à Paris, mais une carrière n’explique pas une file dans une cuisine. Ce sont les quelques mètres autour de votre maison qui comptent : la terrasse, le pied du mur, les tuyaux et les bois.' },
    { q: 'Mes combles sont isolés et je n’y monte jamais : que risquent-ils ?', a: 'Surtout une fuite passée inaperçue. Montez une fois par an, de jour, et cherchez une auréole, une odeur de moisi ou une poussière de bois claire. Trouver quelques fourmis égarées n’est pas alarmant. Trouver de grandes ouvrières qui entrent et sortent d’une poutre l’est davantage, et mérite un appel.' },
    { q: 'La pharaon peut-elle vivre dans une maison individuelle chauffée ?', a: 'Rien ne l’interdit, puisque c’est la chaleur du bâtiment qui lui convient, mais nous pensons d’abord à elle dans un immeuble ou une résidence. Si vous voyez des fourmis jaune pâle de deux millimètres en plein hiver, photographiez-les avec le zoom. Le choix de l’appât en dépend.' },
    { q: 'Comment savoir si la sciure trouvée sous une poutre est récente ?', a: 'Prenez-la en photo, balayez, puis revenez deux ou trois jours plus tard. Un tas qui se reforme au même endroit indique une activité en cours. Rien de neuf après deux semaines ? Il peut s’agir d’une trace ancienne ou d’un simple perçage. Dans les deux cas, touchez le bois : c’est son humidité qui décide de la suite.' },
    { q: 'Mon commerce occupe le bas d’une vieille maison du bourg : par où commencer ?', a: 'Par la réserve et le seuil, en dehors des heures d’ouverture. Nous cherchons le jour sous la porte, le trou d’un ancien tuyau et le carton posé à même le sol. Les appâts sont tenus loin des aliments, et vous conservez une attestation pour vos contrôles liés au règlement (CE) 852/2004.' },
    { q: 'Peut-on traiter un nid sous l’escalier extérieur sans abîmer les marches ?', a: 'Oui, dans la mesure où nous ne descellons rien. L’appât est déposé près de la fente par laquelle les ouvrières sortent, à l’abri de la pluie et des pas. Elles l’emportent là où nos mains n’iraient pas. Une marche qui bouge sera refaite plus tard, par un maçon.' },
    { q: 'Que faire si les fourmis reviennent chaque année au même joint ?', a: 'Traiter la colonie, puis refaire ce joint, dans cet ordre. Un retour annuel au même endroit peut signifier que la reine est toujours en vie, ou qu’une nouvelle famille a trouvé le passage. Les deux causes ont la même réponse. Une bombe au printemps ne fait que remettre le rendez-vous à l’année suivante.' },
    { q: 'Le gel résiste-t-il à la pluie et à la chaleur sur une terrasse ?', a: 'Nous ne le laissons pas à découvert : il est placé sous un rebord, dans une fente ou dans une boîte. Un point lavé par l’averse ne sert plus à rien. Si un orage passe juste après notre visite, dites-nous ce que vous observez, un contrôle est possible si besoin.' },
    { q: 'Mes petits-enfants jouent dans la véranda : quelles précautions prenez-vous ?', a: 'Nous choisissons des emplacements hors de leur portée et nous vous les montrons un par un avant de partir. Dans une véranda, ce sera un angle haut, l’arrière d’un meuble ou une boîte close. Expliquez aux plus grands qu’il ne faut pas y toucher, et rangez les goûters dans une boîte.' },
    { q: 'Une colonne traverse la cuisine un dimanche de fête : pouvez-vous intervenir en urgence ?', a: 'Nous travaillons le dimanche, appelez le **07 68 07 72 19** et nous verrons le créneau possible. Entre-temps, couvrez les plats, essuyez les gouttes de jus et laissez un petit bout de file libre, loin des invités. L’article [fourmis en cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous aidera à tenir jusque-là.' },
    { q: 'Dans quelles villes autour de Conflans traitez-vous les fourmis ?', a: 'Dans toutes celles des alentours : Éragny-sur-Oise, dont la limite suit la rue de l’Ambassadeur, mais aussi Herblay-sur-Seine, Neuville-sur-Oise, Andrésy et Achères. Vous pouvez aussi lire nos pages [fourmis à Saint-Germain-en-Laye](/fourmis/saint-germain-en-laye) et [fourmis à Sartrouville](/fourmis/sartrouville). Notre façon de faire est présentée sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'La garantie d’un an dépend-elle des réparations que vous conseillez ?', a: 'Elle porte sur les zones que nous avons traitées, et nous revenons les contrôler si la fourmi y reparaît dans l’année. Réparer reste vivement conseillé : un bois qui prend toujours l’eau peut accueillir une nouvelle colonie. Montrez-nous ce qui a été fait, ou pas encore, quand vous nous recontactez.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_CON, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Conflans-Sainte-Honorine (78700) : la fiche à coller sur le frigo',
      points: [
        '**Une file au sol** : cherchez le joint ou le seuil qu’elle utilise, sans le boucher tout de suite.',
        '**De la sciure** : cherchez la fuite d’eau, puis la fourmi charpentière.',
        '**Des points jaunes en hiver** : regardez autour des tuyaux et prévenez les voisins.',
        '**L’ordre des travaux** : traitement, disparition de la file, réparation.',
        '**Le prix** : dès 120 € TTC en appartement, devis gratuit pour une maison ou une péniche habitée ([tarifs](/tarifs/fourmis)).',
        '**La garantie** : un an sur les zones traitées, avec attestation.',
        '**Le numéro** : 07 68 07 72 19, sept jours sur sept, ou WhatsApp avec une photo.',
      ],
    },
    barometre: 'Taille des fourmis, durée de vie des reines, effet des appâts, nombre de maisons : chaque donnée de cette page renvoie à une source publique, universitaire ou encyclopédique, listée plus bas. Aucune ne porte sur l’état de votre toit, et c’est bien pour cela qu’il faut aller voir.',
    interventionNote: 'Pour mettre un nom sur l’insecte avant de nous écrire, consultez les photos de la page [fourmis, les espèces](/fourmis). S’il a une carapace, des rayures ou plus de six pattes, passez plutôt par l’outil [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Traitement anti-fourmis à Conflans-Sainte-Honorine : ce que fait le technicien, ce que fait l’artisan',
      intro: 'Nous ne sommes ni couvreurs ni menuisiers, et nous ne prétendons pas l’être. En revanche, nous savons dire à quel moment appeler l’un ou l’autre. Voici la répartition des rôles.',
      items: [
        { t: 'L’appât, c’est nous', x: 'Un gel professionnel adapté à l’espèce, déposé en petite quantité sur le trajet. L’université de Californie observe un net recul en 5 à 10 jours avec ce type de méthode.' },
        { t: 'Le nid accessible, c’est nous aussi', x: 'Dans un poteau, une planche ou sous une dalle libre, l’application est directe et limitée. Nous ne pulvérisons pas la terrasse entière pour une fente.' },
        { t: 'Les petits rebouchages, c’est nous ou vous', x: 'Un tour de tuyau ou un angle de seuil se calfeutre à la fin du traitement. L’université du Kentucky cite aussi les fenêtres et les passages de câbles.' },
        { t: 'Le bois et la toiture, c’est l’artisan', x: 'Une pièce creusée se remplace, une gouttière se remet en pente. Photographiez avec nous le point touché : il n’aura pas à le chercher.' },
        { t: 'Le fumigène, ce n’est personne', x: 'Ce brouillard ne touche pas les insectes cachés, d’après l’université du Kentucky. Il ne répare rien non plus.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler une société de désinsectisation pour quelques fourmis à Conflans-Sainte-Honorine ?',
      items: [
        { t: 'Pour savoir laquelle c’est', x: 'Une noire des jardins et une charpentière n’ont pas les mêmes conséquences pour une maison.' },
        { t: 'Pour atteindre la reine', x: 'Elle ne sort pas. L’appât, transporté par les ouvrières, est le moyen le plus simple de la toucher.' },
        { t: 'Pour ne pas traiter à tort', x: 'Une colonie au fond du jardin ne mérite aucune facture, et nous vous le dirons.' },
        { t: 'Pour un prix écrit', x: 'Le devis arrive avant la visite et ne coûte rien.' },
        { t: 'Pour un regard neuf', x: 'On ne voit plus un joint fendu devant lequel on passe tous les jours. Nous, si.' },
        { t: 'Pour une preuve', x: 'L’attestation se garde avec les papiers de la maison, ou se transmet au bailleur et au syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Conflans-Sainte-Honorine : un petit tour du propriétaire',
      faire: [
        'Faire le **tour extérieur** par temps sec et photographier les fissures.',
        'Regarder l’état des **gouttières** depuis le trottoir d’en face.',
        'Tâter les **bas de porte** et les appuis de fenêtre en bois.',
        'Couper l’**arrosage** le long de la façade.',
        'Mettre à l’abri les **aliments sucrés** et les gamelles.',
      ],
      eviter: [
        'Sceller la fissure au **ciment** avant le traitement.',
        'Arracher une **boiserie** pour découvrir la galerie.',
        'Répandre de l’**insecticide en poudre** autour de la maison.',
        'Monter sur le **toit** sans protection.',
        'Aspirer la **sciure** avant de l’avoir prise en photo.',
      ],
      note: 'Vous voulez comprendre à qui vous avez affaire ? Notre article sur [la vie des fourmis, de la reine aux ouvrières](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) se lit le temps d’un café.',
    },
    tarifsIntro: 'Dans une maison de Conflans-Sainte-Honorine, le devis suit le tour que nous devons faire : pièces touchées, terrasse, abri, combles s’il y a de la sciure. Une photo par façade suffit pour chiffrer. En appartement, la visite se concentre sur la cuisine, la salle d’eau et leurs tuyaux.',
    garantie: {
      titre: 'Douze mois de garantie contre les fourmis dans votre logement de Conflans',
      paras: [
        'Votre attestation nomme les zones traitées, et c’est là que la garantie s’applique durant un an. Une ouvrière isolée n’a rien d’inquiétant ; une file qui se reforme, si. Photographiez-la et écrivez-nous, nous reviendrons contrôler et compléter le traitement s’il le faut.',
        'La même visite sert à relire la liste des réparations. Le joint a-t-il tenu ? La gouttière coule-t-elle au bon endroit ? Une maison change au fil des mois, et un nouveau passage peut s’ouvrir à côté de l’ancien. Mieux vaut le découvrir à deux qu’au retour des beaux jours.',
      ],
    },
    pros: {
      titre: 'Hôtel, commerces, ateliers et résidences de Conflans-Sainte-Honorine : la fourmi dans un bâtiment professionnel',
      intro: 'Un local professionnel se dégrade comme une maison, avec davantage de passages et moins de temps pour regarder. Nos visites se calent sur vos horaires, et nous montrons les points faibles observés à la personne chargée de l’entretien.',
      items: [
        { t: 'Restaurants et métiers de bouche', x: 'Plonge, réserve, sortie de secours : trois endroits où un joint cède sans bruit. Appâts protégés, attestation à présenter lors d’un contrôle au titre du règlement (CE) 852/2004.' },
        { t: 'Ateliers et entrepôts', x: 'Palettes humides, quai de chargement, distributeur de boissons : nous vérifions le bois stocké autant que les restes de repas.' },
        { t: 'Hôtel, foyers et Ehpad', x: 'Une chambre n’est jamais traitée seule si l’insecte est la pharaon : nous examinons ses voisines. Aucun aérosol près des résidents ou des clients.' },
        { t: 'Syndics et bailleurs', x: 'Nous vous montrons les gaines et les seuils communs à reprendre, de quoi préparer un devis de maçonnerie en connaissance de cause.' },
      ],
    },
    prevention: {
      titre: 'Une maison que les fourmis contournent, à Conflans-Sainte-Honorine : l’entretien en cinq rendez-vous',
      items: [
        { t: 'Après l’hiver : les joints', x: 'Seuils, baies, bord de terrasse. Ce que le gel a ouvert se referme avec un mastic adapté, par temps sec.' },
        { t: 'Au printemps : la végétation', x: 'Taillez ce qui touche les murs et reculez le paillage, comme le préconise l’université de Californie.' },
        { t: 'En été : la terrasse', x: 'Balayez après les repas, videz les soucoupes, contrôlez les lames qui noircissent.' },
        { t: 'À l’automne : les gouttières', x: 'Retirez les feuilles et vérifiez que l’eau part loin de la façade. C’est la meilleure protection du bois.' },
        { t: 'Au cœur de l’hiver : les tuyaux', x: 'Cherchez les gouttes sous l’évier et derrière la machine. Une fourmi vue à cette période vient sans doute de l’intérieur.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Conflans-Sainte-Honorine (78700) : distinguer le pressé du réparable',
      paras: [
        'Un joint fendu peut attendre samedi. Une file dans le lit d’un nourrisson, un comptoir envahi avant l’ouverture ou des ailées qui tombent d’un plafond, non. Ces situations justifient un appel en **urgence**, à toute heure raisonnable, le week-end comme en semaine. Nous vous demanderons l’adresse, la pièce et une photo si vous pouvez.',
        'Le numéro est le **07 68 07 72 19**. Notre **exterminateur** traite ce qui gêne tout de suite et note ce qui se réparera plus tard. S’il voit de l’eau couler sur une installation électrique ou un bois porteur très abîmé, il vous le dira aussitôt : il existe des priorités plus pressantes que les fourmis.',
      ],
    },
    mairieNote: 'La mairie de Conflans-Sainte-Honorine gère les parcs, les rues et les bâtiments municipaux. Un arbre public dont les branches touchent votre toit se signale donc à ses services. L’intérieur d’une maison, d’une péniche habitée ou d’une copropriété relève de son propriétaire et de son gestionnaire.',
  },
}

export default fiche
