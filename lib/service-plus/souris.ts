// Page service /services/souris (créée le 18/12/2026) : questions de FAQ ajoutées (20 au total avec les
// 5 de lib/faq-services.ts et les 3 questions de saison de lib/saisons-faq.ts), guide, chiffres clés et sources.
// Chaque chiffre a été vérifié le 18/12/2026 sur la page citée (conversions des unités américaines arrondies :
// 1/4 de pouce = environ 6 mm, 30 pieds = environ 9 m, 10 pieds = environ 3 m, 1/2 mille = environ 800 m).
// Aucune entreprise (sauf Ekomille, matériel utilisé par l'entreprise), aucun média, aucune personne.
import type { BlocChiffres, BlocSources } from '@/components/ChiffresSources'
import type { SectionGuide } from '@/components/MethodesService'

const UCIPM = 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7483.html'
const UNL = 'https://extensionpubs.unl.edu/publication/g1105/html/view'
const ICWDM = 'https://icwdm.org/species/rodents/house-mice/'
const CDC_NETTOYAGE = 'https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html'
const CDC_LCM = 'https://www.cdc.gov/lymphocytic-choriomeningitis/about/index.html'
const SPF_LEPTO = 'https://www.santepubliquefrance.fr/leptospirose/la-maladie'
const SPF_LEPTO_2024 = 'https://www.santepubliquefrance.fr/leptospirose/bulletin-national/leptospirose-en-france-en-2024-donnees-de-la-declaration-obligatoire'
const SP_DECENT = 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2042'
const PARIS_RATS = 'https://www.paris.fr/pages/les-rats-a-paris-le-saviez-vous-6418'
const MTE_BIOCIDES = 'https://www.ecologie.gouv.fr/politiques-publiques/produits-biocides'
const WIKI_SOURIS = 'https://fr.wikipedia.org/wiki/Souris_grise'
const WIKI_MOUSE = 'https://en.wikipedia.org/wiki/House_mouse'

export const FAQ_PLUS_SOURIS: { q: string; a: string }[] = [
  {
    q: 'J’ai vu une seule souris : faut-il vraiment faire intervenir quelqu’un ?',
    a: 'Une souris aperçue en pleine pièce est en général le signe d’une présence déjà installée, car elle se montre peu. UC IPM (université de Californie) indique qu’une femelle peut avoir 5 à 10 portées par an, d’environ 5 ou 6 petits, et que ces petits peuvent se reproduire 5 à 6 semaines après leur naissance. Cherchez des crottes le long des plinthes, sous l’évier et derrière le réfrigérateur : s’il y en a à plusieurs endroits, une intervention rapide coûte moins cher qu’une infestation qui a eu le temps de s’étendre.',
  },
  {
    q: 'Comment une souris peut-elle entrer dans un appartement au 5e étage ?',
    a: 'Par l’intérieur de l’immeuble, pas par la fenêtre. Les souris montent par les gaines techniques, les colonnes d’eau et d’évacuation, les vides entre planchers et les conduits, puis entrent par le passage d’un tuyau sous l’évier, une gaine électrique ou un bas de porte. UC IPM précise qu’elles se glissent sous un jour d’environ 6 mm de haut. L’université du Nebraska ajoute qu’une souris peut sauter sur une surface plane à environ 25 cm de hauteur et survivre à une chute d’environ 2,7 m : un étage élevé ne protège pas.',
  },
  {
    q: 'Les répulsifs à ultrasons font-ils fuir les souris ?',
    a: 'Non, pas de façon durable. UC IPM indique que les ultrasons ont une utilité très limitée contre les rongeurs et qu’ils ne passent pas derrière les meubles et les objets, là où les souris circulent. L’université du Nebraska rappelle que la souris entend jusqu’à environ 45 kHz, contre 20 kHz pour l’oreille humaine : elle perçoit le son, mais s’y habitue et reprend ses trajets. Le seul résultat durable vient de la capture des souris présentes, puis du rebouchage des passages.',
  },
  {
    q: 'Pourquoi utilisez-vous des plaques engluées et où les posez-vous ?',
    a: 'Parce qu’elles capturent la souris exactement sur son trajet, sans produit. Nos techniciens les posent à plat, contre le mur, sur les passages repérés à l’inspection : à Paris 11e, une seule plaque posée le long d’un mur a pris trois souris domestiques. UC IPM recommande de ne jamais les poser là où des enfants, des animaux de compagnie ou des animaux sauvages peuvent les toucher, et précise que la poussière les rend moins efficaces : elles vont donc derrière un meuble, sous un élément de cuisine ou dans un local fermé. Nous vous indiquons chaque emplacement.',
  },
  {
    q: 'Les postes d’appâtage sont-ils dangereux pour mes enfants ou mon chat ?',
    a: 'Nous les choisissons justement pour limiter ce risque : ce sont des boîtiers fermés et fixés, que seul un petit rongeur peut traverser, et l’appât n’est jamais posé à nu. UC IPM recommande de placer les appâts rodenticides dans des postes inviolables, hors de portée des enfants, des animaux de compagnie et de la faune. Nos techniciens sont titulaires du Certibiocide. S’il y a un tout-petit qui explore les placards ou un animal particulièrement fouineur, dites-le au technicien : il peut privilégier les pièges mécaniques dans les pièces concernées.',
  },
  {
    q: 'Comment nettoyer les crottes et l’urine de souris sans risque ?',
    a: 'Les CDC (autorité sanitaire fédérale américaine) recommandent d’ouvrir portes et fenêtres 30 minutes avant de nettoyer, de porter des gants en caoutchouc ou en plastique, puis de pulvériser une solution d’1 volume d’eau de Javel pour 9 volumes d’eau et de la laisser agir 5 minutes. On ramasse ensuite avec de l’essuie-tout, jeté dans un sac fermé, et on se lave les mains après avoir retiré les gants. Surtout, ne balayez pas et n’aspirez pas les crottes, l’urine ou les nids : cela met des particules en suspension dans l’air.',
  },
  {
    q: 'Une souris est morte dans la cloison : que faire contre l’odeur ?',
    a: 'Si le cadavre est accessible (derrière une plinthe, sous un meuble, dans un faux plafond démontable), il faut le retirer avec des gants, le mettre dans un sac fermé et désinfecter la zone selon la méthode des CDC. S’il est inaccessible, l’odeur finit par disparaître quand le corps se dessèche, mais aérer et laisser un absorbeur d’odeurs aide en attendant. UC IPM note que le piégeage évite ces odeurs de souris mortes qui peuvent suivre un empoisonnement dans un bâtiment : dans les pièces sensibles, nous privilégions donc les pièges et les plaques.',
  },
  {
    q: 'Faut-il boucher les trous tout de suite quand on découvre des souris ?',
    a: 'Non, pas avant d’avoir capturé les souris présentes. Boucher trop tôt les enferme à l’intérieur : elles rongent une nouvelle sortie dans une cloison ou une plinthe, ou meurent dans un endroit inaccessible. Notre technicien repère les passages pendant l’inspection, pose les dispositifs, puis rebouche après la capture avec des matériaux que la souris ne ronge pas. L’université du Nebraska conseille de fermer toute ouverture de 6 mm ou plus, avec du treillis de cuivre, de la fibre d’inox, un grillage à mailles de 6 mm ou du mortier.',
  },
  {
    q: 'J’ai un restaurant ou une boulangerie : comment traiter sans perturber l’activité ?',
    a: 'Notre société de dératisation intervient avant l’ouverture, après la fermeture ou le jour de repos, 7j/7, avec un véhicule banalisé sur demande pour rester discrets vis-à-vis de la clientèle. Dans les zones de préparation, nous privilégions les pièges mécaniques, les plaques posées hors des surfaces de travail et, si vous le souhaitez, les pièges connectés qui signalent une capture à distance. Les postes d’appâtage restent dans les réserves, les caves et les locaux techniques, et le dératiseur vous remet le plan des emplacements. Une attestation d’intervention vous est remise à chaque passage, à conserver avec vos documents d’hygiène.',
  },
  {
    q: 'Peut-on se débarrasser des souris sans raticide ?',
    a: 'Oui. Nous proposons une méthode sans raticide qui associe des pièges mécaniques ou connectés, des plaques engluées posées sur les passages et, selon la configuration, le piège multicapture Ekomille, puis le rebouchage des entrées. Cette méthode convient aux crèches, aux cuisines professionnelles et aux foyers qui ne veulent aucun produit. Le technicien vous dit après l’inspection si elle est adaptée à votre logement ou à votre local. Le détail est expliqué sur notre page dératisation sans raticide.',
  },
  {
    q: 'Qui doit payer l’intervention contre les souris dans un immeuble ?',
    a: 'Si les souris circulent dans les caves, les gaines ou le local poubelles, c’est à la copropriété d’agir : la Ville de Paris rappelle qu’il revient aux propriétaires de mettre en place les mesures de lutte contre les rongeurs dans les bâtiments privés, en référence au règlement sanitaire départemental, et c’est le syndic qui fait intervenir. Dans votre logement loué, service-public.gouv.fr rappelle qu’un logement décent ne doit pas être infesté par des animaux nuisibles : prévenez le bailleur par écrit. Nous remettons une attestation d’intervention dans tous les cas.',
  },
  {
    q: 'Peut-on se débarrasser des souris soi-même ou faut-il un exterminateur ?',
    a: 'Une souris dans la maison, isolée et vite repérée, peut parfois se régler avec quelques pièges bien placés le long des murs. Dès que les crottes apparaissent dans plusieurs pièces, que les grattements viennent des cloisons ou du plafond, que vous êtes en immeuble ou que les souris reviennent après des pièges du commerce, l’intervention d’un exterminateur de souris professionnel, un dératiseur formé et équipé, est plus efficace : recherche des passages, postes sécurisés posés par des techniciens Certibiocide, densité de pièges adaptée, rebouchage après la capture, garantie d’un an. En cas d’urgence, nous intervenons 7j/7, en général le jour même.',
  },
]

// Guide complémentaire : cas concrets de la page service souris (18/12/2026).
export const GUIDE_PLUS_SOURIS: SectionGuide[] = [
  {
    titre: 'Souris dans la cuisine : protéger la nourriture et couper l’accès, pièce par pièce',
    texte: [
      'La cuisine est la première pièce touchée, pour une raison simple : c’est là que la souris trouve à la fois **chaleur, abri et nourriture**. L’électroménager encastré dégage de la chaleur, les plinthes de cuisine cachent un vide où elle peut nicher, et les placards bas contiennent céréales, pâtes, biscuits et croquettes. UC IPM indique qu’une souris mange **jusqu’à 20 % de son poids par jour**, par petites quantités tout au long de la nuit, et qu’elle **n’a pas besoin de boire** pour survivre : l’humidité de ses aliments lui suffit. Wikipédia (article Souris grise) précise qu’elle consomme **moins de 5 grammes de nourriture par jour** : quelques miettes et un paquet entamé suffisent donc à la faire rester.',
      'Avant même l’arrivée de l’entreprise de dératisation, le premier geste n’est pas de tout jeter, mais de **trier**. Tout aliment dont l’emballage est percé, ou sur lequel vous trouvez des crottes, part à la poubelle : UC IPM rappelle que la souris laisse ses crottes dans la nourriture et la rend **impropre à la consommation**. Le reste passe dans des **boîtes hermétiques** en verre, en métal ou en plastique épais, que la souris ne peut pas ronger. Les gamelles de l’animal sont vidées le soir, et le sac de croquettes rejoint lui aussi une boîte fermée.',
      'Le nettoyage suit les règles des CDC (aérer, gants, désinfectant, essuie-tout, jamais d’aspirateur sur les crottes). Ensuite, laissez travailler les dispositifs posés par le technicien sans les déplacer. Notre article [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire) détaille la marche à suivre, placard par placard.',
    ],
    liste: [
      '**Ce soir** : aliments entamés triés, le reste en boîtes hermétiques, gamelles vidées.',
      '**Demain** : nettoyage des crottes selon la méthode des CDC, sans balai ni aspirateur.',
      '**Pendant le traitement** : rien ne traîne sur les plans de travail la nuit, poubelle fermée.',
      '**Après** : contrôle des plinthes et du dessous de l’évier une fois par mois.',
    ],
  },
  {
    titre: 'Souris dans les murs, les cloisons et les faux plafonds : comment on les localise',
    texte: [
      'Entendre gratter sans jamais voir l’animal est l’une des situations les plus stressantes. Dans les immeubles franciliens, les souris circulent dans les **cloisons creuses en plaques de plâtre**, les **doublages** des murs, les **faux plafonds**, les **coffres de volets roulants** et les **gaines techniques** qui relient les étages. Elles y trouvent l’isolant pour faire leur nid, un abri tiède et des couloirs qui mènent directement aux cuisines. L’université du Nebraska note qu’elles sont **les plus actives avant l’aube et après la tombée de la nuit** : c’est le moment où les bruits sont les plus nets.',
      'Pour localiser la zone, le technicien croise plusieurs indices : l’endroit exact du bruit, les crottes au pied de la cloison, les petits trous au ras des plinthes, les traces grasses autour d’un passage de tuyau, les points d’entrée des gaines électriques. Les postes et les pièges sont ensuite posés **aux sorties** des cloisons, pas au hasard dans la pièce. Dans un faux plafond démontable, il peut placer des dispositifs directement au-dessus des dalles.',
      'Les souris des cloisons sont aussi celles qui posent le plus de questions sur l’odeur : une souris qui meurt dans un doublage est rarement accessible. C’est pourquoi, dans les pièces de vie, nous privilégions les **pièges aux sorties** plutôt que des appâts à l’intérieur des cloisons. Notre article [souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons) explique comment repérer les sorties vous-même avant notre venue.',
    ],
    encadre: {
      titre: 'Avant d’ouvrir une cloison',
      texte: 'Ne cassez rien sans diagnostic : une souris qui vit dans une cloison en ressort par une ouverture existante (sous l’évier, derrière un meuble, au ras d’une plinthe). C’est là que le dératiseur la capture, avant de reboucher.',
    },
  },
  {
    titre: 'Commerces alimentaires, restaurants, boulangeries : une intervention discrète et suivie',
    texte: [
      'Dans un commerce de bouche, une souris aperçue par un client, une crotte dans une réserve ou un sac de farine percé sont une **urgence**, pour l’image de l’établissement comme pour la sécurité des aliments. UC IPM cite la **salmonellose** parmi les maladies que la souris domestique peut transmettre, et rappelle qu’elle rend les aliments impropres à la consommation en y laissant ses crottes. Les zones à risque sont connues : **réserves sèches**, dessous des meubles réfrigérés, caissons des fours, faux plafonds au-dessus du fournil, caves des boutiques parisiennes reliées aux sous-sols de l’immeuble.',
      'Nous organisons l’intervention autour de votre activité : **avant l’ouverture, après la fermeture ou le jour de repos**, 7j/7, avec un **véhicule banalisé** sur demande. Dans les zones de préparation, les **pièges mécaniques** et les **plaques** sont posés hors des surfaces de travail ; les **postes d’appâtage sécurisés** vont dans les réserves, la cave et les locaux techniques. Les **pièges connectés** sont adaptés aux réserves qu’on ne visite pas tous les jours : ils signalent une capture à distance.',
      'À chaque passage, vous recevez une **attestation d’intervention** décrivant ce qui a été fait. Nous ne vous dirons pas quels documents un contrôleur exigera de votre établissement, car cela dépend de votre activité et des textes qui s’y appliquent ; en revanche, un historique écrit des interventions et des dispositifs en place est toujours plus simple à présenter qu’une explication orale. Voir aussi notre page [professionnels](/professionnels).',
    ],
    liste: [
      '**Réserves sèches** : sacs et cartons surélevés et écartés des murs, pour garder un passage d’inspection.',
      '**Livraisons** : cartons vérifiés à l’arrivée, jamais stockés directement contre un mur.',
      '**Fermeture** : sols balayés sous les meubles, poubelles sorties ou fermées, portes de service closes.',
      '**Suivi** : chaque nouvel indice noté avec la date et l’endroit, pour le prochain contrôle.',
    ],
  },
  {
    titre: 'Location courte durée, gîte, logement vacant : traiter entre deux séjours',
    texte: [
      'Un logement qui reste **vide plusieurs jours** entre deux locations est exactement ce que recherche une souris : calme, chaleur et quelques miettes oubliées. Le premier signal vient alors des voyageurs, sous forme de remarque sur une odeur, un bruit la nuit ou une crotte dans un tiroir. Pour un propriétaire, c’est un commentaire négatif en vue, et parfois une réservation annulée.',
      'Deux de nos chantiers illustrent ce cas. À **Saint-Maur-des-Fossés**, un propriétaire qui louait en courte durée recevait des remarques sur des odeurs et des petites crottes : recherche des accès, pièges et postes sécurisés hors de portée des voyageurs, rebouchage des trous, et plus de remarques ensuite ([le récit complet](/blog/souris-airbnb-saint-maur-des-fosses)). Dans un **gîte** mis en location, des pièges posés sur les passages ont capturé une souris sept à huit jours plus tard, et le problème a cessé ([voir ce chantier](/blog/souris-piege-glu-gite-location)).',
      'Dans ces logements, nous posons les dispositifs **hors de portée des occupants**, dans des endroits qu’un voyageur ne visite pas (sous les éléments de cuisine, dans un placard technique fermé), et nous laissons au propriétaire ou à l’équipe de ménage une consigne simple : signaler toute crotte fraîche, et ne pas déplacer les boîtiers.',
    ],
    liste: [
      '**À chaque départ** : poubelles vidées, aucune denrée ouverte, gamelles et paniers de bienvenue rangés.',
      '**Avant l’hiver** : bas de portes, passages de tuyaux et grilles d’aération vérifiés.',
      '**Équipe de ménage** : signalement des crottes, des emballages percés, des odeurs.',
      '**Après l’intervention** : attestation conservée pour répondre à une réclamation ou à un commentaire.',
    ],
  },
  {
    titre: 'Reboucher les entrées : les matériaux qui résistent aux dents d’une souris',
    texte: [
      'Le rebouchage est l’étape qui décide si les souris reviendront ou non. UC IPM rappelle qu’une souris passe sous un jour d’**environ 6 mm de haut** : l’espace sous une porte d’entrée mal réglée, l’anneau vide autour d’un tuyau d’évacuation ou le trou laissé par un ancien câble d’antenne suffisent. UC IPM conseille de fermer les fissures des fondations et les ouvertures autour des tuyaux, des aérations et des câbles avec du **métal ou du béton**, et de veiller à ce que portes, fenêtres et moustiquaires ferment bien.',
      'L’université du Nebraska détaille les matériaux : **treillis de cuivre** ou **fibre d’inox** pour garnir les interstices, **grillage à mailles de 6 mm**, tôle d’aluminium, bois épais ou mortier pour les grandes ouvertures ; une planche de **moins de 1,3 cm** d’épaisseur ne convient pas. UC IPM ajoute que la **paille de fer** fait un bouchon provisoire acceptable mais **rouille avec le temps**. Le mastic ou la mousse posés seuls, sans armature métallique, finissent rongés.',
      'Notre technicien rebouche les passages accessibles **après la capture**. Pour les points situés dans les parties communes (gaines, caves, colonnes), il vous les décrit précisément pour que le syndic les fasse traiter. Notre article [par où entrent les souris](/blog/souris-par-ou-entrent-elles) liste les points à vérifier pièce par pièce.',
    ],
    liste: [
      '**Sous l’évier et derrière les toilettes** : anneau autour des tuyaux garni de treillis métallique, puis mastic.',
      '**Bas de porte** : bas de porte brosse ou plinthe à joint, surtout côté cave et garage.',
      '**Aérations et soupiraux** : grille métallique à mailles fines, fixée.',
      '**Gaines et goulottes** : bouchons adaptés aux entrées de câbles, côté logement.',
    ],
  },
  {
    titre: 'Pourquoi les souris reviennent : le voisinage, l’immeuble et les saisons',
    texte: [
      'Un traitement réussi chez vous ne change rien à ce qui se passe dans la cave, chez le voisin du dessous ou dans le commerce du rez-de-chaussée. Les souris qui vivent dans l’immeuble cherchent en permanence de nouveaux territoires, et chaque passage resté ouvert est une invitation. C’est pourquoi l’inspection regarde aussi l’extérieur du logement, et pourquoi le rebouchage compte autant que la capture.',
      'La souris domestique est une espèce qui vit avec l’homme depuis des millénaires : d’après Wikipédia, elle est originaire de l’Inde et a gagné le bassin méditerranéen puis le reste de l’Europe en suivant les déplacements humains, jusqu’à s’installer partout où il y a des habitations. Elle s’adapte aux appartements chauffés, aux caves et aux faux plafonds, et peut se reproduire toute l’année quand la nourriture ne manque pas. Wikipédia indique qu’à l’état sauvage, elle vit en général moins d’un an, mais **deux à trois ans** dans un environnement protégé : une souris à l’abri dans une cloison a le temps de faire plusieurs générations.',
      'La meilleure défense est donc collective : signaler au syndic les souris vues dans les parties communes, fermer le local poubelles, ne pas nourrir les oiseaux au pied de l’immeuble, et faire contrôler les passages chaque année, à l’arrivée du froid. Le détail des responsabilités se trouve dans notre article [nuisibles en location et en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
    encadre: {
      titre: 'Le bon réflexe',
      texte: 'Une crotte fraîche après notre passage, pendant la garantie d’un an ? Ne posez rien vous-même : appelez-nous. Le technicien cherche le passage qui a échappé à l’inspection, c’est la clé d’une **élimination** qui dure.',
    },
  },
]

export const CHIFFRES_SOURIS: BlocChiffres = {
  titre: 'Souris : 9 chiffres clés vérifiés pour comprendre l’infestation',
  intro: 'Ces chiffres expliquent pourquoi une souris vue dans la cuisine annonce une population installée, et pourquoi le rebouchage des passages compte autant que la capture. Chaque chiffre renvoie à sa source.',
  items: [
    { valeur: '6 mm', texte: 'Hauteur du jour sous lequel une souris domestique peut se glisser (1/4 de pouce).', source: 'UC IPM, Pest Notes : House Mouse', href: UCIPM },
    { valeur: '9 m', texte: 'Distance que la souris dépasse rarement autour de son nid et de sa nourriture : les pièges se posent dans ce périmètre.', source: 'UC IPM, Pest Notes : House Mouse', href: UCIPM },
    { valeur: '5 à 10 portées', texte: 'par an pour une femelle, d’environ 5 ou 6 petits chacune.', source: 'UC IPM, Pest Notes : House Mouse', href: UCIPM },
    { valeur: '18 à 21 jours', texte: 'de gestation, et des petits capables de se reproduire 5 à 6 semaines après leur naissance.', source: 'UC IPM, Pest Notes : House Mouse', href: UCIPM },
    { valeur: '50 à 75', texte: 'crottes déposées par jour par une souris, de 3 à 6 mm de long.', source: 'Université du Nebraska, G1105', href: UNL },
    { valeur: '20 %', texte: 'de son poids : la quantité de nourriture qu’une souris peut manger chaque jour, sans avoir besoin de boire.', source: 'UC IPM, Pest Notes : House Mouse', href: UCIPM },
    { valeur: '3 m', texte: 'Espacement maximal conseillé entre deux pièges dans les zones où les souris sont actives.', source: 'UC IPM, Pest Notes : House Mouse', href: UCIPM },
    { valeur: '441 cas', texte: 'de leptospirose déclarés en 2024 en France hexagonale et Corse ; la souris fait partie des rongeurs réservoirs.', source: 'Santé publique France', href: SPF_LEPTO_2024 },
    { valeur: '30 minutes', texte: 'd’aération avant de nettoyer des crottes de rongeurs, puis javel diluée (1 pour 9) laissée 5 minutes.', source: 'CDC, How to Clean Up After Rodents', href: CDC_NETTOYAGE },
  ],
}

export const SOURCES_SOURIS: BlocSources = {
  items: [
    { org: 'Université de Californie, UC IPM', titre: 'Pest Notes : House Mouse (publication 7483)', href: UCIPM, date: 'consulté le 18/12/2026' },
    { org: 'Université du Nebraska à Lincoln, service de vulgarisation', titre: 'G1105 : Controlling House Mice', href: UNL, date: 'consulté le 18/12/2026' },
    { org: 'Internet Center for Wildlife Damage Management (ICWDM)', titre: 'House Mice', href: ICWDM, date: 'consulté le 18/12/2026' },
    { org: 'Centers for Disease Control and Prevention (CDC, États-Unis)', titre: 'How to Clean Up After Rodents', href: CDC_NETTOYAGE, date: 'consulté le 18/12/2026' },
    { org: 'Centers for Disease Control and Prevention (CDC, États-Unis)', titre: 'About Lymphocytic Choriomeningitis', href: CDC_LCM, date: 'consulté le 18/12/2026' },
    { org: 'Santé publique France', titre: 'Leptospirose : la maladie', href: SPF_LEPTO, date: 'consulté le 18/12/2026' },
    { org: 'Santé publique France', titre: 'Leptospirose en France en 2024. Données de la déclaration obligatoire', href: SPF_LEPTO_2024, date: 'consulté le 18/12/2026' },
    { org: 'Service-public.gouv.fr', titre: 'Logement à louer décent', href: SP_DECENT, date: 'consulté le 18/12/2026' },
    { org: 'Ville de Paris', titre: 'Comment Paris lutte contre les rats', href: PARIS_RATS, date: 'consulté le 18/12/2026' },
    { org: 'Ministère de la Transition écologique', titre: 'Produits biocides (Certibiocide)', href: MTE_BIOCIDES, date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Souris grise (Mus musculus)', href: WIKI_SOURIS },
    { org: 'Wikipédia (en anglais)', titre: 'House mouse', href: WIKI_MOUSE },
  ],
}
