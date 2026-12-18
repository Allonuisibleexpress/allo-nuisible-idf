// Cafards et blattes : compléments de la page service (18/12/2026) : FAQ portée à 20 questions (6 dans
// lib/faq-services.ts + 3 questions de saison ajoutées par le modèle + 11 ici), guide complémentaire, chiffres clés et sources.
// Chaque chiffre a été vérifié le 18/12/2026 sur la page citée. Aucune entreprise, aucun média, aucune personne.
import type { BlocChiffres, BlocSources } from '@/components/ChiffresSources'
import type { SectionGuide } from '@/components/MethodesService'

const U = {
  rutgers: 'https://extension.rutgers.edu/fs1322/',
  ucipm: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7467.html',
  uky: 'https://entomology.mgcafe.uky.edu/ef614',
  npic: 'https://npic.orst.edu/ingred/ptype/fogger.html',
  sp: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2042',
  germanica: 'https://fr.wikipedia.org/wiki/Blattella_germanica',
  orientalis: 'https://fr.wikipedia.org/wiki/Blatta_orientalis',
  americana: 'https://fr.wikipedia.org/wiki/Periplaneta_americana',
  supella: 'https://fr.wikipedia.org/wiki/Supella_longipalpa',
  blatte: 'https://fr.wikipedia.org/wiki/Blatte',
  hygiene: 'https://fr.wikipedia.org/wiki/Paquet_hygi%C3%A8ne',
  alim: 'https://agriculture.gouv.fr/alimconfiance-les-resultats-des-controles-sanitaires-accessibles-tous/',
  certi: 'https://aida.ineris.fr/reglementation/arrete-091013-relatif-conditions-dexercice-lactivite-dutilisateur-professionnel',
}

export const FAQ_PLUS_CAFARDS: { q: string; a: string }[] = [
  {
    q: 'Combien coûte un traitement contre les cafards ?',
    a: 'Notre intervention contre les cafards démarre dès 120 € TTC pour un T1 ou un T2. Pour une maison, un grand appartement, un restaurant ou un commerce, le prix est établi sur devis gratuit, après inspection, selon l’espèce, le nombre de pièces touchées et l’étendue de l’infestation. Deux passages sont en général nécessaires, à 2 à 3 semaines d’intervalle, car les œufs protégés dans les oothèques éclosent après le premier. Le traitement est garanti un an et une attestation d’intervention vous est remise.',
  },
  {
    q: 'Comment reconnaître une blatte germanique ?',
    a: 'La blatte germanique est un petit cafard brun clair de 13 à 16 mm selon l’université Rutgers, reconnaissable à deux bandes sombres derrière la tête, d’après l’université de Californie. C’est l’espèce la plus fréquente dans les cuisines et les salles de bains des immeubles franciliens. Elle vit près de la chaleur et de l’eau : moteurs d’appareils, dessous d’évier, charnières de meubles. La femelle transporte sa capsule d’œufs, brune et longue d’environ 8 mm, accrochée au bout de l’abdomen. Envoyez-nous une photo : nous identifions l’espèce gratuitement.',
  },
  {
    q: 'Quelle est la différence entre un cafard et une blatte ?',
    a: 'Il n’y en a pas : cafard est le nom courant, blatte le nom employé par les entomologistes pour les mêmes insectes. Il existe environ 6 000 espèces de blattes dans le monde, mais seulement quatre ou cinq sont considérées comme nuisibles à l’échelle mondiale, selon l’encyclopédie Wikipédia. En Île-de-France, nous rencontrons surtout la blatte germanique, la blatte orientale, la blatte américaine et la blatte rayée. Chacune a ses habitudes, et le traitement s’adapte à l’espèce identifiée.',
  },
  {
    q: 'Combien d’œufs pond un cafard ?',
    a: 'Une femelle de blatte germanique produit 5 à 8 oothèques au cours de sa vie, pour un total de 200 à 250 œufs, selon l’université Rutgers, soit une quarantaine d’œufs par capsule. La blatte orientale en dépose 12 à 18 par oothèque, la blatte américaine jusqu’à 18 (Wikipédia). D’après l’université de Californie, une seule femelle germanique et sa descendance peuvent produire plus de 30 000 individus en un an. C’est ce rythme qui impose un traitement rapide et un second passage.',
  },
  {
    q: 'J’ai vu un seul cafard, faut-il s’inquiéter ?',
    a: 'Oui, il faut surveiller, car un cafard visible en cache souvent beaucoup d’autres. Selon l’université Rutgers, une population de blattes germaniques en croissance compte environ 80 % de larves pour 20 % d’adultes, et ces larves restent cachées le jour. Posez un piège collant sous l’évier et derrière le réfrigérateur pendant quelques nuits et cherchez des points noirs dans les tiroirs. Un gros cafard noir isolé, venu d’une cave ou d’une canalisation, peut rester un cas unique. Plusieurs captures signalent une infestation.',
  },
  {
    q: 'Les cafards volent-ils ?',
    a: 'Certains, oui, mais la plupart se déplacent surtout en courant. La blatte américaine, longue de près de 40 mm, peut voler sur de courtes distances mais se déplace surtout au sol, et elle a été mesurée en laboratoire à 5,4 km/h, selon l’encyclopédie Wikipédia. Chez la blatte orientale, le mâle a de longues ailes tandis que la femelle n’a que des ailes très courtes. Un gros insecte volant qui entre par une fenêtre en été n’est pas forcément une blatte : envoyez-nous une photo pour l’identifier.',
  },
  {
    q: 'Le propriétaire doit-il payer la désinsectisation des cafards ?',
    a: 'Oui, si les cafards étaient présents à l’entrée dans les lieux ou viennent des parties communes, car le bailleur doit louer un logement décent. Le site service-public.gouv.fr précise qu’un logement décent n’est pas infesté par des parasites et cite expressément les cafards. Le locataire prévient le bailleur par écrit, de préférence en recommandé avec photos, sans jamais suspendre le loyer. Si l’infestation apparaît après l’entrée et vient du locataire, l’intervention est en général à sa charge.',
  },
  {
    q: 'Qui doit traiter les cafards dans un immeuble en copropriété ?',
    a: 'Le syndic doit faire traiter les parties communes dès que les cafards vivent dans les gaines, les caves, le local poubelles ou le vide-ordures. Les appartements touchés sont traités en même temps, sinon les blattes passent d’un logement à l’autre par les colonnes techniques. Signalez le problème au syndic par écrit, avec photos et liste des logements concernés. Notre entreprise de désinsectisation établit un devis pour la copropriété et coordonne les passages, avec une attestation pour chaque logement traité.',
  },
  {
    q: 'Les bombes et fumigènes anti-cafards sont-ils efficaces ?',
    a: 'Non, ils règlent rarement une infestation de cafards. Le centre national américain d’information sur les pesticides (NPIC) indique que les fumigènes n’atteignent pas les fentes et les vides où se cachent les blattes, qu’ils peuvent ne pas fonctionner contre les cafards et que leur contenu peut prendre feu. L’université de Californie ajoute que les pulvérisations n’assurent pas de contrôle durable et que les appâts donnent de meilleurs résultats. Un fumigène disperse surtout les survivants vers les pièces et logements voisins.',
  },
  {
    q: 'Comment préparer son logement avant l’intervention contre les cafards ?',
    a: 'Videz la veille les placards bas de la cuisine et le meuble sous évier, et rangez la nourriture dans des boîtes fermées. Ne pulvérisez aucun insecticide du commerce dans les jours qui précèdent : il rend le gel répulsif. Dégagez l’accès derrière le réfrigérateur et la cuisinière si possible, sortez les poubelles et les cartons. Prévoyez de mettre les animaux à l’écart pendant l’intervention et de couvrir l’aquarium. Le technicien vous rappelle ces consignes au moment du devis et vous indique le délai avant de réoccuper les pièces.',
  },
  {
    q: 'Peut-on utiliser le gel anti-cafards avec des enfants ou des animaux ?',
    a: 'Oui, à condition de respecter les règles d’application. Notre technicien dépose le gel en très petites quantités, dans des fentes et des charnières hors de portée des enfants et des animaux, jamais sur les plans de travail, selon l’étiquette du produit. Il s’agit d’un biocide réservé aux professionnels, manipulé par des techniciens titulaires du Certibiocide, certificat prévu par l’arrêté du 9 octobre 2013. Signalez-nous un bébé, une femme enceinte ou un animal sensible : nous privilégions alors la vapeur sèche et l’aspiration dans les zones accessibles.',
  },
]

export const GUIDE_PLUS_CAFARDS: SectionGuide[] = [
  {
    titre: 'Blatte américaine, blatte rayée : les 4 cafards que l’on trouve en Île-de-France',
    texte: [
      'Identifier l’espèce n’est pas un détail : elle dit **où chercher le nid**, à quelle vitesse la colonie grandit et quelle **méthode** sera la plus efficace. Chaque **exterminateur** sérieux commence par là. Voici les quatre blattes que nos techniciens rencontrent dans les logements, les immeubles et les commerces franciliens, avec les repères publiés par les universités et l’encyclopédie Wikipédia.',
      'La **blatte américaine** est la plus grande : près de **40 mm** à l’âge adulte, brun rouge. Elle recherche la chaleur (autour de **29 °C**) et les **zones humides** : on la trouve surtout dans les parties basses et chaudes des bâtiments. Sa femelle peut produire jusqu’à **80 oothèques** au cours de sa vie, chacune contenant jusqu’à 18 œufs, et les larves mettent **six à neuf mois** à devenir adultes. On la voit plus rarement dans les appartements, mais sa taille impressionne.',
      'La **blatte rayée**, aussi appelée blatte à bandes brunes ou blatte des meubles, mesure **10 à 14 mm**. Elle a besoin de **moins d’humidité** que la blatte germanique : on la trouve dans les chambres, derrière les cadres, dans les meubles et autour des appareils électriques. Son activité est maximale entre **25 et 33 °C**. Parce qu’elle s’installe loin de la cuisine, un traitement limité à l’évier la manque complètement.',
    ],
    liste: [
      '**Blatte germanique** : 13 à 16 mm, brun clair ; cuisines et salles de bains ; deux bandes sombres derrière la tête (université de Californie) ; une quarantaine d’œufs par oothèque ; cycle complet en environ 100 jours (université Rutgers).',
      '**Blatte orientale** : 18 à 29 mm, noire et luisante ; caves, canalisations, rez-de-chaussée humides ; 12 à 18 œufs par oothèque ; éclosion en 42 jours à 29,5 °C, 81 jours à 21 °C (Wikipédia).',
      '**Blatte américaine** : près de 40 mm, brun rouge ; zones chaudes et humides ; développement des larves en six à neuf mois (Wikipédia).',
      '**Blatte rayée** : 10 à 14 mm ; pièces sèches, meubles, appareils ; incubation des œufs de 40 à 100 jours selon la température (Wikipédia).',
    ],
  },
  {
    titre: 'Restaurants et commerces alimentaires : HACCP, règlement 852/2004 et contrôles sanitaires',
    texte: [
      'Pour un restaurant, une boulangerie, une épicerie ou une cuisine collective, les cafards ne sont pas seulement un désagrément : c’est un **sujet réglementaire**. Le règlement (CE) n° 852/2004 relatif à l’hygiène des denrées alimentaires, appliqué avec le « paquet hygiène » depuis le **1er janvier 2006**, s’impose à tous les exploitants du secteur alimentaire. Il leur demande de respecter de bonnes pratiques d’hygiène, notamment pour **empêcher autant que possible que les animaux et les organismes nuisibles contaminent les denrées**. C’est l’une des bases du plan HACCP de l’établissement.',
      'Les services de l’État publient les résultats de leurs contrôles sur **Alim’confiance**, avec quatre niveaux : « très satisfaisant », « satisfaisant », « à améliorer » et « à corriger de manière urgente ». Des blattes vivantes, des déjections ou des oothèques dans une réserve pèsent lourd dans ce résultat. C’est pourquoi nous intervenons **en dehors du service**, souvent en fin de soirée ou avant l’ouverture, et remettons à chaque passage une **attestation d’intervention** et un rapport à ranger dans votre plan de maîtrise sanitaire.',
      'Dans une cuisine professionnelle, le **traitement** suit le même principe qu’à domicile (gel appât dans les refuges, pulvérisation ciblée hors des zones alimentaires, vapeur sèche sur les surfaces sensibles), avec une attention particulière aux **pieds de plonge, moteurs de chambres froides, hottes, faux plafonds et réserves sèches**. En cas d’**urgence** (cafards vus par un client, contrôle annoncé), appelez-nous : nous répondons en 5 minutes et intervenons 7j/7, souvent le jour même. Un contrat de suivi est possible pour garder la trace des passages tout au long de l’année.',
    ],
    encadre: {
      titre: 'Professionnels de l’alimentation',
      texte: 'Devis gratuit, intervention hors service, attestation à chaque passage. Voir aussi notre [guide du plan de lutte contre les nuisibles en restaurant](/blog/restaurant-plan-lutte-nuisibles) et notre page [professionnels](/professionnels).',
    },
  },
  {
    titre: 'Pourquoi les cafards sont si difficiles à éliminer : la biologie d’un survivant',
    texte: [
      'Les blattes existent depuis près de **355 millions d’années** (Wikipédia) : elles ont eu le temps de s’adapter. Plusieurs traits expliquent pourquoi une **élimination** durable demande une méthode et un suivi, plutôt qu’un produit acheté en grande surface.',
      'D’abord, elles **jeûnent longtemps** : les blattes peuvent rester actives **plus d’un mois sans nourriture**. Ensuite, la blatte germanique **protège ses œufs** en gardant son oothèque accrochée à l’abdomen jusqu’à l’éclosion, environ **30 jours** (université de Californie). Enfin, les femelles vivent longtemps : **140 à 280 jours** selon l’université Rutgers, et pondent pendant presque toute cette période.',
      'La température joue aussi. L’université Rutgers indique qu’**en dessous de 15 °C**, les blattes germaniques survivent mais ne se développent plus de la larve à l’adulte. Dans un immeuble francilien chauffé, les cuisines et les gaines restent bien au dessus toute l’année : la reproduction ne s’arrête jamais. C’est pourquoi l’hiver n’est pas une solution, et pourquoi notre **société de désinsectisation** traite les cafards en toute saison.',
      'Dernier point : les blattes deviennent méfiantes face aux produits mal utilisés. L’université Rutgers explique que les aérosols sont peu efficaces, en partie à cause de la **résistance et de l’effet répulsif** des insecticides. Multiplier les bombes, les poudres et les gels du commerce sans méthode produit souvent des colonies dispersées et plus difficiles à atteindre. Une **intervention professionnelle** combine des familles de produits et des méthodes physiques pour éviter cet écueil.',
    ],
  },
  {
    titre: 'De l’œuf à l’adulte en 100 jours : le cycle de la blatte germanique',
    texte: [
      'Comprendre le cycle de vie, c’est comprendre le calendrier de nos passages. Selon l’université Rutgers, une oothèque de blatte germanique mesure environ **8 mm de long** et contient en moyenne **une quarantaine d’œufs**. Les larves qui en sortent mesurent de **3 à 14 mm** au fil de leur croissance, **muent 5 à 6 fois** avant de devenir adultes, et le cycle complet dure **environ 100 jours**.',
      'Les adultes vivent ensuite plusieurs mois : **140 à 280 jours** pour les femelles, **90 à 140 jours** pour les mâles. Détail important : une oothèque détachée trop tôt de la femelle n’éclot en général pas, sauf si l’éclosion était imminente. C’est pourquoi la femelle la garde sur elle jusqu’au dernier moment, à l’abri des insecticides de surface.',
      'Concrètement, les larves écloses juste après notre premier passage ont besoin de plusieurs semaines pour atteindre l’âge de pondre. Le second passage, 2 à 3 semaines plus tard, les élimine **avant qu’elles ne produisent leur propre oothèque**. Pour aller plus loin, lisez notre [guide du cycle de vie du cafard](/blog/cycle-de-vie-cafard) et notre article sur les [bébés cafards](/blog/bebe-cafard-reconnaitre).',
    ],
  },
  {
    titre: 'Cafards dans le micro-ondes, le lave-vaisselle ou la box : les appareils, refuges préférés',
    texte: [
      'La blatte germanique recherche des endroits **chauds et humides** : l’université de Californie situe sa préférence entre **21 et 24 °C** environ (70 à 75 °F). Or nos cuisines regorgent d’appareils qui offrent exactement ces conditions, jour et nuit. Le **moteur du réfrigérateur**, le socle du **lave-vaisselle**, l’arrière de la **machine à café**, le dessous du **four**, la carcasse du **micro-ondes** : partout où un appareil chauffe légèrement et où des miettes tombent, une colonie peut s’installer à l’abri de la lumière.',
      'Les appareils électroniques ne sont pas épargnés. Une **box internet**, un décodeur, une plaque à induction ou une hotte restent tièdes en permanence ; les blattes s’y glissent par les fentes d’aération. Une forte présence peut salir les circuits avec des déjections. Il ne faut jamais pulvériser un insecticide dans un appareil branché : débranchez-le, et laissez notre technicien traiter **autour** de l’appareil et dans les meubles qui l’entourent.',
      'Sur place, le technicien décale les appareils quand c’est possible, applique le gel sur leur pourtour, dans les fentes du meuble et le long des tuyaux, et passe la **vapeur sèche** sur les surfaces que l’on ne peut pas traiter autrement. Un petit appareil très infesté (grille-pain, cafetière ancienne) peut être enfermé quelques jours dans un sac fermé au congélateur, ou simplement remplacé : le technicien vous dit ce qui est le plus raisonnable.',
    ],
  },
  {
    titre: 'Été comme hiver : ce que la température change pour chaque espèce de cafard',
    texte: [
      'Les quatre blattes d’Île-de-France n’ont pas la même relation à la chaleur, et c’est ce qui explique leurs apparitions selon la saison. La **blatte germanique** cesse de se développer **sous 15 °C** (université Rutgers) : dans un logement chauffé, elle se reproduit toute l’année, et l’hiver ne la fait pas disparaître. La **blatte orientale** a une température optimale comprise **entre 20 et 29 °C** (Wikipédia) ; ses œufs éclosent en **42 jours à 29,5 °C**, contre **81 jours à 21 °C**. Elle est donc nettement plus présente en fin de printemps et en été, quand les caves et les rez-de-chaussée se réchauffent.',
      'La **blatte américaine** préfère des températures autour de **29 °C** (Wikipédia) : on la rencontre surtout dans les parties chaudes des bâtiments, et ses sorties se remarquent davantage pendant les épisodes de chaleur. La **blatte rayée**, enfin, est la plus active **entre 25 et 33 °C** : un appartement surchauffé, sous les toits ou avec un chauffage au sol, lui convient parfaitement, même en plein hiver.',
      'En pratique, un pic d’observations pendant une canicule ne signifie pas toujours une infestation nouvelle : la chaleur rend les blattes plus actives et plus visibles. À l’inverse, ne pas en voir pendant un hiver froid ne veut pas dire qu’elles sont parties. Le bon moment pour agir est **dès les premières observations**, quelle que soit la saison.',
    ],
  },
  {
    titre: 'Siphons, regards et coffrages : comment les cafards remontent par les canalisations',
    texte: [
      'La **blatte orientale** vit volontiers dans les **égouts, les canalisations et les caves humides** (Wikipédia). Elle remonte vers les logements par les passages laissés autour des tuyaux, par les regards mal fermés des cours et des caves, et parfois par un **siphon resté sec** : une douche ou un lavabo peu utilisé perd sa garde d’eau, et l’accès n’est plus bloqué. Faites couler un peu d’eau chaque semaine dans les évacuations peu utilisées, et refermez les bondes la nuit si vous voyez de gros cafards noirs sortir de la douche.',
      'Le **coffrage** des WC, l’espace sous la baignoire et les gaines où passent les colonnes d’eau forment aussi de véritables couloirs entre les étages. Notre technicien les ouvre quand une trappe existe, y dépose le gel et vous indique les passages à reboucher au mastic. Pour aller plus loin, lisez notre article [cafards dans la salle de bain et les canalisations](/blog/cafards-salle-de-bain-canalisations).',
    ],
  },
  {
    titre: 'Ce que contient notre rapport d’intervention, et à quoi il vous sert',
    texte: [
      'À chaque passage, vous recevez une **attestation d’intervention**. Elle n’a rien d’administratif pour le plaisir : c’est la trace écrite qui vous protège face à un bailleur, à un syndic, à un locataire ou, pour un professionnel de l’alimentation, lors d’un contrôle sanitaire.',
    ],
    liste: [
      '**L’adresse et la date** de l’intervention, et le numéro du passage (premier, second, retour sous garantie).',
      '**L’espèce identifiée** et le niveau d’infestation constaté, pièce par pièce.',
      '**Les zones traitées** : cuisine, salle de bains, gaines, parties communes, réserves.',
      '**Les méthodes employées** (gel appât, pulvérisation ciblée, vapeur sèche, aspiration) et les produits utilisés, avec les consignes et le délai de retour à respecter.',
      '**Les causes repérées** : fuite, joint, passage de tuyau, logement voisin, local poubelles, et les mesures conseillées pour y remédier.',
      '**La date prévue** du passage suivant, et le rappel de la garantie d’un an.',
    ],
  },
  {
    titre: 'Comment savoir que l’infestation de cafards est vraiment terminée',
    texte: [
      'Ne plus voir de cafards pendant quelques jours ne suffit pas. Le critère retenu par l’université Rutgers est clair : on ne considère l’infestation éliminée qu’après **quatre semaines sans aucun cafard observé**. L’université du Kentucky indique de son côté qu’une **nette diminution** doit se voir **en quelques semaines** après la pose des appâts. Une baisse rapide, puis plus rien pendant un mois entier : c’est le signe que le protocole a fonctionné.',
      'Pour le vérifier vous même, posez quelques **pièges collants** (sans insecticide) sous l’évier, derrière le réfrigérateur et près de la poubelle, et regardez-les chaque matin. Contrôlez aussi les tiroirs : de **nouvelles déjections** ou des **oothèques fraîches** signalent une activité, alors que d’anciennes traces peuvent simplement ne pas avoir été nettoyées. Lors du second passage, le technicien regarde si le gel a été consommé : un gel intact, avec des pièges vides, est un très bon indicateur.',
      'Si un cafard réapparaît après ce délai, notez où et quand, et appelez-nous : la garantie d’un an s’applique. Le plus souvent, il s’agit d’une nouvelle arrivée (carton de livraison, logement voisin) et non d’une colonie qui aurait survécu. Pour connaître les prix, consultez notre page [tarifs cafards](/tarifs/cafards).',
    ],
  },
  {
    titre: 'Avant et après notre intervention : la check-list pour un résultat durable',
    texte: [
      'Le meilleur gel du monde échoue si les cafards trouvent mieux à manger à côté. Ces consignes simples, que notre technicien vous rappelle sur place, font souvent la différence entre une infestation réglée en deux passages et une infestation qui traîne. En cas d’**urgence**, ne déclenchez surtout pas de fumigène en attendant notre venue.',
    ],
    liste: [
      '**La veille** : videz les placards bas et le meuble sous évier, rangez toute la nourriture dans des boîtes hermétiques.',
      '**Le jour de l’intervention** : mettez les animaux à l’écart, couvrez l’aquarium, dégagez l’accès derrière les gros appareils.',
      '**Après le passage** : ne lavez pas les gouttes de gel, ne pulvérisez rien par dessus, respectez le délai de retour indiqué par le technicien.',
      '**Chaque soir** : vaisselle faite, poubelle fermée et sortie, gamelles des animaux rangées, éponges essorées.',
      '**Dans la semaine** : faites réparer les fuites et refaire les joints signalés, bouchez les passages de tuyaux avec un mastic.',
      '**Entre les deux passages** : notez où et quand vous voyez encore des cafards, sortez les cartons de livraison dès leur arrivée.',
    ],
  },
]

export const CHIFFRES_CAFARDS: BlocChiffres = {
  titre: 'Cafards et blattes : 8 chiffres clés vérifiés',
  intro: 'Ces chiffres expliquent pourquoi une infestation de cafards progresse si vite et pourquoi une seule intervention suffit rarement. Chacun renvoie à sa source.',
  items: [
    { valeur: '30 000', texte: 'Individus qu’une seule femelle de blatte germanique et sa descendance peuvent produire en un an.', source: 'Université de Californie, UC IPM', href: U.ucipm },
    { valeur: '200 à 250', texte: 'Œufs pondus par une femelle de blatte germanique au cours de sa vie, répartis dans 5 à 8 oothèques.', source: 'Université Rutgers', href: U.rutgers },
    { valeur: '80 %', texte: 'Part de larves dans une population de blattes germaniques en croissance : elles restent cachées le jour.', source: 'Université Rutgers', href: U.rutgers },
    { valeur: '30 jours', texte: 'Durée pendant laquelle la femelle germanique garde son oothèque accrochée à l’abdomen, jusqu’à l’éclosion.', source: 'Université de Californie, UC IPM', href: U.ucipm },
    { valeur: '15 °C', texte: 'En dessous, la blatte germanique survit mais ne se développe plus : un immeuble chauffé lui convient toute l’année.', source: 'Université Rutgers', href: U.rutgers },
    { valeur: '1 à 3 jours', texte: 'Délai habituel avant la mort d’un cafard qui a consommé un appât, le temps de contaminer le nid.', source: 'Université du Kentucky', href: U.uky },
    { valeur: '2 à 4 semaines', texte: 'Intervalle recommandé entre deux passages, jusqu’à quatre semaines sans aucun cafard observé.', source: 'Université Rutgers', href: U.rutgers },
    { valeur: '+ de 30', texte: 'Espèces de bactéries retrouvées sur les blattes, dont certaines ont une importance médicale.', source: 'Wikipédia, article Blatte', href: U.blatte },
  ],
}

export const SOURCES_CAFARDS: BlocSources = {
  items: [
    { org: 'Université Rutgers (New Jersey)', titre: 'German Cockroach, fiche FS1322', href: U.rutgers, date: 'consultée le 18/12/2026' },
    { org: 'Université de Californie, programme IPM', titre: 'Pest Notes : Cockroaches (publication 7467)', href: U.ucipm, date: 'consultée le 18/12/2026' },
    { org: 'Université du Kentucky, entomologie', titre: 'Cockroach Elimination in Homes and Buildings (EF614)', href: U.uky, date: 'consultée le 18/12/2026' },
    { org: 'National Pesticide Information Center (NPIC)', titre: 'Total Release Foggers', href: U.npic, date: 'consultée le 18/12/2026' },
    { org: 'Service-public.gouv.fr', titre: 'Logement décent : quelles sont les caractéristiques ?', href: U.sp, date: 'consultée le 18/12/2026' },
    { org: 'Ministère de l’Agriculture', titre: 'Alim’confiance : les résultats des contrôles sanitaires accessibles à tous', href: U.alim, date: 'consultée le 18/12/2026' },
    { org: 'AIDA (Ineris)', titre: 'Arrêté du 9 octobre 2013 relatif à l’activité d’utilisateur professionnel de produits biocides (Certibiocide)', href: U.certi, date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Paquet hygiène (règlement CE n° 852/2004)', href: U.hygiene, date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Blattella germanica (blatte germanique)', href: U.germanica, date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Blatta orientalis (blatte orientale)', href: U.orientalis, date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Periplaneta americana (blatte américaine)', href: U.americana, date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Supella longipalpa (blatte rayée)', href: U.supella, date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Blatte', href: U.blatte, date: 'consulté le 18/12/2026' },
  ],
}
