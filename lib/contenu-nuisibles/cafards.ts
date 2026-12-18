// Cafards et blattes : contenu long de la page service (18/12/2026). Protocole de l'entreprise : inspection à la lampe,
// gel appât, pulvérisation ciblée dans les fentes, vapeur sèche et aspiration, deux passages en général nécessaires.
// Chiffres vérifiés le 18/12/2026 : université Rutgers (FS1322), UC IPM (Pest Notes 7467), université du Kentucky (EF614),
// NPIC (fumigènes), service-public.gouv.fr (logement décent), Wikipédia (Blattella germanica, Blatta orientalis,
// Periplaneta americana, Supella longipalpa, Blatte). Aucune entreprise, aucun média, aucune personne citée.
import type { ContenuFamille } from '@/components/ContenuNuisible'

export const CONTENU_CAFARDS: ContenuFamille = {
  observation: {
    titres: ['Cafards {a} : avant toute intervention, notre technicien trouve les nids'],
    intros: [
      'Un cafard aperçu dans la cuisine n’est que **la partie visible** d’une colonie. Chez une blatte germanique en pleine croissance, environ **80 % de la population est composée de larves** (université Rutgers), qui restent cachées le jour. Avant de déposer la moindre goutte de gel {a}, notre technicien titulaire du **Certibiocide** inspecte donc le logement ou le local **à la lampe**, point par point, pour savoir où vit la colonie, de quelle espèce il s’agit et jusqu’où elle s’est étendue. Le **devis est gratuit**.',
    ],
    points: [
      ['Derrière et sous l’électroménager|Réfrigérateur, four, lave-vaisselle, micro-ondes : les moteurs dégagent une **chaleur constante** que la blatte germanique recherche. Le technicien décale les appareils quand c’est possible et contrôle les **grilles arrière, les joints de porte et les plinthes** derrière eux, là où l’on trouve souvent des grappes de larves et des **déjections en points noirs**.'],
      ['Sous l’évier et autour des canalisations|Les cafards ont besoin d’eau chaque jour. Le meuble sous évier, le **passage des tuyaux** dans le mur, le siphon, le dessous de la baignoire et le coffrage des WC sont examinés un par un. Une **fuite** ou un joint abîmé repéré à cette étape est signalé : sans humidité, la colonie s’installe beaucoup moins bien.'],
      ['Charnières, tiroirs et fonds de meubles|Les blattes se glissent dans des fentes de quelques millimètres. Le technicien ouvre les **meubles hauts et bas**, sort les tiroirs, regarde les **charnières**, les **rails** et les angles des caissons. C’est là qu’il trouve le plus souvent les **oothèques**, ces capsules brunes d’environ 8 mm qui contiennent les œufs.'],
      ['Gaines, colonnes et vide-ordures|En immeuble, le technicien contrôle les **gaines techniques**, les trappes de visite, le pourtour des **colonnes d’eau** et, s’il existe, le **vide-ordures**. Ces passages relient les logements entre eux : ils expliquent pourquoi des cafards réapparaissent chez quelqu’un qui a pourtant traité seul son appartement.'],
      ['Caves, locaux poubelles et rez-de-chaussée|La **blatte orientale**, noire et luisante, préfère les endroits frais et humides : caves, regards, locaux à poubelles, cours intérieures. Le technicien y passe quand les cafards observés sont gros et sombres, ou quand ils arrivent par le bas de l’immeuble.'],
      ['Pièces sèches, meubles et appareils|La **blatte rayée** a besoin de moins d’humidité que la germanique : elle peut vivre dans une chambre, derrière des cadres, dans des meubles ou des appareils électriques. Si des cafards sont vus **loin de la cuisine et de la salle de bains**, le technicien élargit l’inspection à tout le logement.'],
    ],
    photos: ['cafardsSol', 'cafardsTiroir', 'cafardsMeuble'],
    conclusion: [
      'À la fin de l’inspection, vous savez **quelle espèce** est présente, **quelles pièces** sont touchées et **d’où vient** l’infestation (votre logement, un voisin, les parties communes). Le technicien vous explique alors le protocole qu’il propose, et pourquoi. Pour un T1 ou un T2, l’intervention démarre **dès 120 € TTC** ; au delà, le prix est établi sur devis gratuit.',
    ],
  },
  methodes: {
    titres: ['Gel appât, pulvérisation, vapeur sèche : notre traitement contre les cafards {a}, étape par étape'],
    intros: [
      'Il n’existe pas de produit miracle contre les blattes : ce qui marche, c’est **une combinaison de méthodes** appliquée au bon endroit, puis **un suivi** jusqu’à ce que la dernière génération soit éliminée. Voici ce que fait notre **entreprise de désinsectisation** chez vous {a}, et pourquoi chaque étape compte.',
    ],
    items: [
      {
        nom: 'Gel appât',
        titres: ['Le gel appât : la colonie empoisonnée de l’intérieur, jusque dans le nid'],
        paras: [
          ['Le gel est **notre arme de base** contre la blatte germanique, l’espèce la plus courante dans les cuisines {a}. Le technicien dépose des **gouttes de la taille d’une lentille** dans les fentes, les charnières, le passage des tuyaux, l’arrière des plinthes et le dessous des appareils, **jamais sur un plan de travail** ni à portée des enfants ou des animaux. Le gel associe un aliment très attractif pour les blattes et une matière active insecticide qui agit lentement.'],
          ['Cette lenteur est voulue. Un cafard qui a mangé du gel retourne dans son refuge avant de mourir, en général **un à trois jours plus tard** (université du Kentucky). Les blattes consomment les **déjections et les cadavres** de leurs congénères : le produit touche ainsi des larves qui ne sortent presque jamais. C’est pour cette raison que les spécialistes de l’université de Californie jugent que **les appâts donnent de meilleurs résultats que les pulvérisations**.'],
          ['Une bonne application de gel demande **beaucoup de points de dépôt**, pas beaucoup de produit. L’université du Kentucky précise que plus d’une douzaine de points peuvent être nécessaires **rien que sous un évier** de cuisine, et l’université Rutgers estime qu’un appartement d’une chambre demande en général **10 à 30 grammes de gel**. Notre technicien répartit donc le produit finement dans toutes les zones repérées à l’inspection, plutôt que d’en mettre une grosse dose à un seul endroit.'],
          ['Le placement change avec l’espèce. Contre la **blatte germanique**, le gel va au plus près de la chaleur et de l’eau : moteurs, charnières de la cuisine, coffrages de salle de bains. Contre la **blatte orientale**, plus grosse et plus lente, il est déposé au pied des colonnes d’eau, autour des regards, dans les caves et les rez-de-chaussée humides qu’elle fréquente. Contre la **blatte rayée**, qui supporte des pièces plus sèches, il faut aussi traiter les chambres, l’arrière des meubles et des cadres. C’est pour cela que l’identification de l’espèce, faite à l’inspection, décide du plan d’intervention.'],
        ],
        etapes: [
          ['**Ne nettoyez pas les gouttes de gel** et ne pulvérisez aucun produit du commerce par dessus : un insecticide en bombe rend le gel répulsif et les blattes l’évitent.'],
          ['**Rangez toute nourriture** dans des boîtes fermées, sortez la poubelle chaque soir, ne laissez pas de vaisselle sale la nuit : le gel doit être la seule nourriture disponible.'],
          ['Vous verrez parfois **plus de cafards en journée** les premiers jours : ce sont des insectes affaiblis qui sortent de leurs cachettes. C’est bon signe.'],
        ],
        lien: { href: '/blog/gel-anti-cafard-ne-marche-pas', label: 'Pourquoi un gel du commerce échoue souvent', photo: 'cafardsTiroir2' },
      },
      {
        nom: 'Pulvérisation ciblée',
        titres: ['La pulvérisation ciblée : un insecticide professionnel dans les refuges, pas au milieu de la pièce'],
        paras: [
          ['Quand l’infestation est importante, que des **blattes orientales** occupent les caves et les rez-de-chaussée ou qu’il s’agit d’un **local professionnel**, le technicien complète le gel par une **pulvérisation ciblée**. Avec un pulvérisateur à jet fin, il applique un insecticide professionnel **dans les fentes**, le long des plinthes, sous les meubles bas, autour des canalisations et dans les gaines accessibles.'],
          ['La règle est simple : **on traite les refuges, pas les surfaces**. Aucun produit n’est appliqué sur les zones en contact avec les aliments, la vaisselle ou les jouets. Le produit reste actif dans les cachettes et atteint les blattes qui y passent **dans les jours qui suivent**. Cette pulvérisation est toujours faite à **distance des gouttes de gel**, pour ne pas rendre l’appât répulsif.'],
          ['Ces produits professionnels ne sont manipulés que par des techniciens titulaires du **Certibiocide**, le certificat exigé par l’arrêté du 9 octobre 2013 pour les insecticides réservés aux professionnels. Le technicien vous indique le **délai avant de réoccuper la pièce** et les consignes d’aération, selon l’étiquette du produit utilisé. Dans une cuisine de particulier, ce délai est en général de quelques heures.'],
          ['En immeuble, la pulvérisation ciblée sert aussi à traiter les **parties communes** quand le syndic le demande : **local poubelles**, trappes et conduit du **vide-ordures**, caves, pied des gaines techniques. Ces zones nourrissent souvent les colonies qui remontent ensuite dans les appartements. Les traiter le même jour que les logements touchés évite le va et vient des blattes d’un étage à l’autre, et c’est souvent la seule façon de sortir d’une infestation qui dure depuis des mois.'],
        ],
        etapes: [
          ['**Sortez les animaux** et couvrez l’aquarium pendant l’intervention, comme le technicien vous l’indique au moment du devis.'],
          ['**Videz les placards bas** de la cuisine et le meuble sous évier la veille : le technicien doit pouvoir atteindre les fonds et les angles.'],
        ],
      },
      {
        nom: 'Vapeur sèche et aspiration',
        titres: ['Vapeur sèche et aspiration : la méthode écologique, sans insecticide déposé, là où vous cuisinez'],
        paras: [
          ['Dans certaines zones, on préfère **ne rien déposer** : joints de carrelage derrière la plaque de cuisson, rails de tiroirs à couverts, meubles où l’on range la vaisselle, cuisines de crèches ou de logements avec de très jeunes enfants. Le technicien utilise alors un **générateur de vapeur sèche**, très peu chargée en eau, projetée à haute température dans les fentes. La chaleur **tue au contact** les adultes, les larves et une partie des oothèques touchées par le jet.'],
          ['Cette méthode est dite **écologique** au sens où **aucun insecticide n’est déposé** : la surface est utilisable dès qu’elle a séché. Elle est suivie d’une **aspiration** soigneuse avec un aspirateur à filtre, qui retire les insectes morts, les déjections (qui entretiennent les allergènes) et les **oothèques décrochées**, que les insecticides traversent mal. Le sac est fermé et sorti du logement aussitôt.'],
          ['Sa limite est connue : la vapeur n’agit **qu’au moment du passage**. Un cafard resté dans le moteur du réfrigérateur ou dans une gaine n’est pas touché. C’est pourquoi nous l’utilisons **en complément du gel**, jamais seule sur une infestation installée. Dans certaines fentes étroites, notre technicien peut aussi recourir à la **cryogénie** (froid extrême au CO2), autre méthode sans insecticide.'],
        ],
        lien: { href: '/services/traitements-sans-produit-chimique', label: 'Nos méthodes sans produit chimique' },
      },
      {
        nom: 'Second passage et suivi',
        titres: ['Le second passage : la génération cachée dans les oothèques éliminée avant de pondre'],
        paras: [
          ['La femelle de blatte germanique **garde son oothèque accrochée à l’abdomen** pendant toute l’incubation, soit environ **30 jours** (université de Californie), et ne la lâche qu’au moment de l’éclosion. Chaque capsule contient en moyenne **une quarantaine d’œufs** (université Rutgers). Les larves qui en sortent après le premier passage n’ont pas encore consommé de gel : si rien n’est fait, elles deviennent adultes et pondent à leur tour. En pratique, **deux passages sont en général nécessaires** pour en venir à bout.'],
          ['L’université Rutgers recommande de répéter l’application **toutes les 2 à 4 semaines** jusqu’à l’élimination, et de ne considérer l’infestation terminée qu’après **quatre semaines sans aucun cafard** observé. C’est le rythme que nous suivons : le second passage a lieu en général **2 à 3 semaines** après le premier. Le technicien contrôle la consommation du gel, renouvelle les points vides, traite les jeunes blattes et vérifie les zones de passage.'],
          ['Si le second passage montre que les blattes **arrivent d’ailleurs** (logement voisin, gaine commune, local poubelles), le technicien vous le dit clairement et vous remet de quoi en informer le bailleur ou le syndic. Dans ce cas, seul un **traitement coordonné de l’immeuble** évite que l’infestation revienne à chaque fois.'],
          ['Et si, malgré tout, des cafards réapparaissent dans les mois qui suivent ? Notre traitement est **garanti un an** : vous nous appelez, le technicien revient contrôler, cherche la cause (nouvelle arrivée par un carton, fuite non réparée, voisin non traité) et retraite les zones concernées. Cette garantie suppose que les consignes ont été suivies, en particulier ne pas laver le gel et ne pas laisser de nourriture accessible la nuit.'],
        ],
        etapes: [
          ['**Notez les endroits** où vous voyez encore des cafards entre les deux passages (pièce, heure, taille) : ces informations orientent le technicien.'],
          ['**Gardez l’attestation d’intervention** : elle est utile pour un bailleur, un syndic ou, pour un professionnel, lors d’un contrôle sanitaire.'],
        ],
        lien: { href: '/blog/oeufs-de-cafards-ootheques-reconnaitre', label: 'Reconnaître les œufs de cafards (oothèques)' },
      },
    ],
  },
  signes: {
    titres: ['6 signes qui ne trompent pas : vous avez des cafards {a}'],
    intros: [
      'Les blattes sortent surtout **la nuit**. Beaucoup de personnes découvrent l’infestation tard, en allumant la cuisine vers minuit. Voici les indices que nos techniciens repèrent le plus souvent {a}, et ce qu’ils veulent dire.',
    ],
    points: [
      ['Des insectes qui fuient à la lumière|Un insecte brun ou noir, aplati, qui file sous un meuble quand vous allumez : c’est le signe le plus courant. Une blatte vue **en pleine journée** indique souvent une population nombreuse, qui manque de cachettes.'],
      ['Des points noirs dans les tiroirs|Des **petites crottes noires** comme du poivre moulu ou du marc de café, dans les tiroirs, sur les charnières, derrière les appareils. Plus elles sont nombreuses et concentrées, plus le nid est proche.'],
      ['Des capsules brunes dans les recoins|Les **oothèques** ressemblent à de petites capsules allongées, brunes, d’environ 8 mm pour la blatte germanique. Vides ou pleines, elles prouvent que les cafards **se reproduisent** chez vous.'],
      ['Des mues et des larves|Des **peaux vides** translucides et de petites larves sombres, sans ailes, de quelques millimètres. À l’éclosion, les larves de blatte germanique mesurent environ **3 mm** (Wikipédia) : on les confond parfois avec des fourmis ou des punaises.'],
      ['Une odeur de moisi persistante|Une infestation importante dégage une **odeur âcre et grasse**, qui imprègne les placards. Elle vient des sécrétions et des déjections des blattes et ne part pas avec un simple nettoyage.'],
      ['Des traces sur les emballages|Des paquets de céréales, de pâtes ou de biscuits **grignotés ou souillés**, des taches brunes sur les cartons : les cafards mangent presque tout, y compris la colle, le papier et les restes gras.'],
    ],
  },
  risques: {
    titres: ['Laisser traîner des cafards {a} : ce que vous risquez vraiment'],
    cartes: [
      { t: 'Sur votre santé', v: ['Les blattes passent des canalisations et des poubelles aux plans de travail. On a retrouvé sur elles **plus de 30 espèces de bactéries**, dont certaines ont une importance médicale (Wikipédia). Leurs déjections et leurs mues contiennent aussi des **allergènes** : l’université de Californie rappelle que les infestations intérieures sont un **facteur de risque d’asthme chez l’enfant**, et que la quantité d’allergènes augmente avec le nombre de cafards.'] },
      { t: 'Sur votre logement et vos voisins', v: ['La croissance est très rapide : selon l’université de Californie, **une seule femelle de blatte germanique et sa descendance peuvent produire plus de 30 000 individus en un an**. Une colonie à l’étroit migre par les gaines vers les logements voisins, puis revient. Plus on attend, plus il y a de pièces, et parfois d’appartements, à traiter en même temps.'] },
      { t: 'Sur votre activité professionnelle', v: ['Dans un restaurant, une boulangerie ou une épicerie, des blattes vues par un client ou lors d’un contrôle sanitaire ont des conséquences lourdes. Les résultats des contrôles officiels sont publiés sur **Alim’confiance**, avec un niveau d’hygiène allant de « très satisfaisant » à « **à corriger de manière urgente** ». Une **intervention rapide**, documentée par une attestation, protège votre établissement.'] },
    ],
  },
  erreurs: {
    titres: ['L’erreur qui relance l’infestation : 6 réflexes à éviter avec les cafards {a}'],
    items: [
      ['Déclencher une bombe fumigène|Le centre national d’information sur les pesticides (NPIC) le rappelle : un fumigène **n’atteint pas les fentes** où se cachent les blattes, et son contenu peut **prendre feu**. Les cafards survivants se réfugient plus loin, souvent chez les voisins.'],
      ['Pulvériser sur le gel|Une bombe insecticide passée sur les gouttes de gel **rend l’appât répulsif**. Les blattes cessent de le manger et l’intervention perd l’essentiel de son effet.'],
      ['Laisser de la nourriture la nuit|Miettes, gamelle du chat, vaisselle sale, poubelle ouverte : chaque source de nourriture **concurrence le gel**. Les cafards peuvent rester actifs **plus d’un mois sans manger** (Wikipédia) : il faut les priver de tout.'],
      ['S’arrêter après le premier passage|Les cafards disparaissent souvent en quelques jours, puis **reviennent trois semaines plus tard** : ce sont les larves sorties des oothèques. Sans suivi, tout est à refaire.'],
      ['Garder les cartons de livraison|Les cartons ondulés, chauds et pleins de colle, sont un **refuge et un moyen de transport** pour les adultes et les oothèques. Videz les livraisons à l’entrée et sortez les cartons tout de suite.'],
      ['Traiter seul quand l’immeuble est touché|Si les blattes viennent des **gaines ou du vide-ordures**, traiter un seul appartement ne fait que les repousser un temps. Prévenez le bailleur ou le syndic dès que vous constatez qu’elles arrivent de l’extérieur.'],
    ],
  },
  garantie: {
    accroches: ['Les cafards reviennent dans l’année ? **Nous revenons, sans frais**, avec notre garantie d’un an.'],
    texte: 'Notre **élimination des cafards** {a} est **garantie un an**, sous réserve de suivre les consignes du technicien : ne pas nettoyer le gel, ranger la nourriture, sortir les poubelles chaque soir, signaler les fuites. Un **exterminateur** formé, une attestation à chaque passage, et un retour si les blattes réapparaissent.',
  },
  quiPaie: {
    titres: ['Locataire, propriétaire, syndic : qui paie le traitement des cafards {a} ?'],
    intros: [
      'La question se pose à presque chaque intervention en immeuble. Voici les **règles générales**, d’après le site officiel service-public.gouv.fr, à adapter à votre bail et à votre situation {a}.',
    ],
    cartes: [
      { t: 'Vous êtes locataire', v: ['Un logement décent est un logement **qui n’est pas infesté par des animaux nuisibles ou des parasites** ; le site service-public.gouv.fr cite expressément **les cafards** parmi les exemples (loi du 6 juillet 1989, article 6, et décret du 30 janvier 2002). Si les blattes étaient là à votre arrivée ou viennent des parties communes, prévenez le bailleur **par écrit**, de préférence en lettre recommandée, avec photos. Ne cessez **jamais de payer le loyer** : en cas de désaccord, une mise en demeure puis, après deux mois, le juge peuvent être saisis.'], court: 'Cafards **dès votre arrivée** ou venus des parties communes : écrivez au bailleur, sans suspendre le loyer.' },
      { t: 'Vous êtes propriétaire bailleur', v: ['Vous devez louer un logement **sans infestation**. Dès qu’un locataire signale des cafards, faites intervenir une **société de désinsectisation** rapidement : une colonie de blattes germaniques grossit chaque semaine et passe aux logements voisins. Notre **attestation d’intervention**, remise à chaque passage, prouve que vous avez agi. Si le locataire a introduit les cafards après son entrée (cartons, meubles d’occasion), la question de la prise en charge dépend du bail et des circonstances.'], court: 'Vous devez louer **sans infestation** : faites traiter vite et gardez notre **attestation**.' },
      { t: 'Vous êtes en copropriété', v: ['Quand plusieurs logements sont touchés, ou que les blattes vivent dans les **gaines, les caves, le local poubelles ou le vide-ordures**, c’est au **syndic** d’organiser un traitement des parties communes, coordonné avec les appartements concernés. Nous pouvons établir un devis pour le syndic et **coordonner les passages** dans tous les logements concernés, ce qui évite que les cafards passent simplement d’un appartement traité à un autre qui ne l’est pas.'], court: 'Plusieurs logements ou parties communes touchés : le **syndic** organise un traitement coordonné.' },
    ],
    lien: '/blog/nuisibles-location-copropriete-qui-paie',
    note: 'Informations générales, qui ne remplacent pas un conseil juridique. Sources : service-public.gouv.fr, fiche « Logement décent » ; loi n° 89-462 du 6 juillet 1989, article 6 ; décret n° 2002-120 du 30 janvier 2002.',
  },
}
