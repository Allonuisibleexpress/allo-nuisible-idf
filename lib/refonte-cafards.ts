// Refonte des pages « Cafards à [ville] » (18/12/2026, demande de l'utilisateur après l'audit des 3 sites : les pages
// cafards étaient la seule famille où le site était derrière les deux concurrents : 3 400 mots, FAQ de 8 questions).
// Même structure de données que lib/refonte-punaises.ts (type RefontePun, blocs écrits pour la ville), affichée par
// components/VilleServicePage.tsx quand une entrée existe. Titre de page et H1 inchangés (règle de l'utilisateur).
// Règles : aucun chiffre inventé (Insee, Wikipédia, universités, textes officiels), pas de tiret long, biocides jamais
// « naturel / sans danger / non toxique », aucune société, aucun média ni aucune personne nommés (hors crédits photo).
// Créteil = page modèle (ici) ; les autres villes : un fichier par ville dans lib/refonte-cafards-villes/.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { PhotoVille } from '@/lib/refonte-deratisation'
import { W, geo, wiki, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'
import { VILLES_REFONTE_CAFARDS } from '@/lib/refonte-cafards-villes'

// ── Créteil ──
const CRE_GEO = geo('94028', 'Créteil')
const cre = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/creteil/${f}`, alt, legende, credit, licence, page: W + fichier })

export const REFONTE_CAFARDS: Record<string, RefontePun> = {
  creteil: {
    maj: '2026-12-23',
    accroche: 'Tours des Choux et du Mont-Mesly, résidences étudiantes, cuisines de Créteil Soleil, maisons du Vieux Créteil : à Créteil, la blatte germanique profite de la chaleur des immeubles et de leurs gaines. Nous cherchons le foyer avant de traiter, en gel ou en pulvérisation ciblée.',
    societe: {
      titre: 'Société de désinsectisation à Créteil (94000) : une ville d’immeubles, donc de gaines',
      paras: [
        'Créteil compte **93 397 habitants** sur **11,4 km²** (Insee), soit plus de **8 100 habitants au km²**. Une grande partie de la ville s’est construite à partir de **1955**, avec le **Mont-Mesly**, puis le « Nouveau Créteil » autour de la préfecture. Pour les cafards, ce bâti collectif change tout : un immeuble chauffé l’hiver, des **colonnes d’eau**, des **gaines techniques** et parfois un **vide-ordures** relient les cuisines entre elles, du rez-de-chaussée au dernier étage.',
        'La **blatte germanique**, le petit cafard brun clair des appartements, ne vit qu’à l’intérieur des bâtiments. Elle cherche trois choses : la **chaleur**, l’**eau** et les **miettes**. Derrière un réfrigérateur, sous un évier ou dans le moteur d’un lave-vaisselle, elle trouve les trois. Notre **société de désinsectisation** commence donc toujours par la même question : d’où viennent-ils, de chez vous ou de la colonne voisine ?',
        'Nos techniciens partent de **Saint-Maurice**, de l’autre côté de la boucle de la Marne : Créteil est sur nos trajets quotidiens, soirs et week-ends compris. Dans la ville, nous traitons aussi les rats, les punaises de lit, les souris et les fourmis : [dératisation à Créteil](/deratisation/creteil), [punaises de lit à Créteil](/punaises-de-lit/creteil), [souris à Créteil](/souris/creteil), [fourmis à Créteil](/fourmis/creteil).',
      ],
    },
    chiffres: [
      { valeur: '8 100 hab/km²', texte: 'à Créteil (93 397 habitants sur 11,4 km²) : des logements empilés, donc des cuisines reliées par les mêmes colonnes.', source: CRE_GEO },
      { valeur: '13 à 16 mm', texte: 'c’est la taille d’une blatte germanique adulte, brun clair avec deux bandes sombres derrière la tête : le cafard que l’on trouve dans presque tous les appartements.', source: WIKI_GERMANIQUE },
      { valeur: '30 000', texte: 'individus en un an : la descendance possible d’une seule femelle de blatte germanique dans de bonnes conditions, selon l’université de Californie. D’où l’intérêt d’agir dès les premiers signes.', source: UC_IPM },
      { valeur: '7 jours', texte: 'ou plus : le temps qu’il faut à un gel appât pour faire baisser nettement le nombre de cafards visibles (université de Californie). Un résultat qui se juge sur deux à trois semaines, pas en une nuit.', source: UC_IPM },
    ],
    quartiers: {
      titre: 'Cafards à Créteil : où nous intervenons, quartier par quartier',
      intro: 'Des tours des **Choux** aux dalles du **Mont-Mesly**, des studios de l’**université** aux cuisines professionnelles de **Créteil Soleil**, jusqu’aux maisons du **Vieux Créteil** : chaque type de logement a ses cachettes à cafards. Voici ce que nous regardons en premier dans chaque secteur.',
      zones: [
        {
          nom: 'Les Choux et les tours d’habitat collectif',
          texte: 'Dans une tour, les cuisines sont empilées les unes au-dessus des autres, autour des mêmes **colonnes d’eau** et des mêmes **gaines**. Une colonie installée derrière un évier au 6e étage peut gagner le 5e et le 7e en longeant les tuyaux. Nous traitons votre logement et signalons au **bailleur** les appartements voisins à vérifier : sans cela, les blattes reviennent par le même chemin.',
          photo: cre('choux-de-creteil.jpg', 'Les tours cylindriques des Choux de Créteil au-dessus des arbres', 'Les tours des **Choux** : dans un immeuble de grande hauteur, les blattes passent d’une cuisine à l’autre par les colonnes d’eau.', 'Paul Fleury', 'CC BY 3.0', 'Les_Choux_de_Cr%C3%A9teil_-_panoramio_(6).jpg'),
        },
        {
          nom: 'Le Mont-Mesly et ses résidences',
          texte: 'Au **Mont-Mesly**, construit à partir de 1955 sur le point culminant de la ville, des résidences ont un **local à poubelles** en pied d’immeuble et, pour les plus anciennes, des **vide-ordures**. Ce sont des points de départ à surveiller : un sac déchiré dans le conduit suffit à nourrir une colonie. Le traitement des parties communes se décide avec le **syndic** ou le bailleur, en même temps que celui des logements touchés.',
          photo: cre('rue-juliette-savar.jpg', 'Immeubles, balcons et arbres alignés rue Juliette-Savar au Mont-Mesly à Créteil', 'La **rue Juliette-Savar**, au Mont-Mesly : en résidence, le local à déchets et les gaines se traitent avec les logements.', 'Chabe01', 'CC BY-SA 4.0', 'Rue_Juliette_Savar_-_Cr%C3%A9teil_(FR94)_-_2025-07-28_-_1.jpg'),
        },
        {
          nom: 'L’université et les petits logements étudiants',
          texte: 'Autour de l’**université Paris-Est Créteil**, qui accueille plus de **25 000 étudiants**, studios et chambres ont une **kitchenette** collée au lit et à la salle d’eau. Un carton de livraison stocké sous le bureau, un micro-ondes jamais déplacé, un frigo top posé contre le mur chaud : c’est là que nous trouvons les oothèques. Un petit logement se traite **dès 120 € TTC**, devis gratuit sur photo.',
          photo: cre('campus-upec.jpg', 'Un bâtiment vitré du campus universitaire de Créteil derrière des arbres', 'Le **campus de l’université** : dans les studios, la kitchenette et l’électroménager sont les premières cachettes des blattes.', 'Benro94', 'CC BY-SA 4.0', 'Campus_droit_depuis_l%27avenue_du_G%C3%A9n%C3%A9ral_de_Gaulle_1.jpg'),
        },
        {
          nom: 'Préfecture, Créteil Soleil et la restauration',
          texte: 'Autour de la **préfecture** et du centre commercial **Créteil Soleil**, restaurants, snacks et commerces de bouche concentrent chaleur, eau et denrées. Pour un professionnel, nous intervenons **hors des heures d’ouverture**, avec un plan de traitement, un registre des passages et une **attestation** à présenter lors d’un contrôle d’hygiène ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).',
          photo: cre('parc-de-la-breche.jpg', 'Vue en hauteur sur les pelouses et les bosquets du parc de la Brèche entourés d’immeubles', 'Le **parc de la Brèche**, au cœur du Nouveau Créteil : autour, résidences, commerces et restauration.', 'Sebfun', 'CC BY-SA 3.0', 'Cr%C3%A9teil_vue_sur_parc_de_la_Br%C3%A8che.jpg'),
        },
        {
          nom: 'Le Vieux Créteil et les bords de Marne',
          texte: 'Dans le **Vieux Créteil**, autour du colombier et le long de la **Marne**, les maisons et petits immeubles anciens ont des **caves**, des **regards** et des canalisations d’un autre âge. On y croise davantage la **blatte orientale**, grosse, sombre et lente, qui remonte des égouts et des sous-sols humides. Elle se traite autrement : contrôle des siphons et des passages de tuyaux, puis traitement ciblé de la cave et des pièces d’eau.',
          photo: cre('colombier-vieux-creteil.jpg', 'La tour ronde en pierre du colombier de Créteil, au pied d’un immeuble', 'Le **colombier** du Vieux Créteil : dans le bâti ancien, caves et canalisations attirent plutôt la blatte orientale.', 'Poulpy', 'CC BY-SA 3.0', 'Colombier,_Cr%C3%A9teil_-_01.jpg'),
        },
      ],
    },
    especes: {
      titre: 'Reconnaître votre cafard à Créteil : 4 photos pour savoir à qui vous avez affaire',
      intro: 'Avant de parler traitement, il faut savoir quelle blatte vous avez. Dans un appartement des Choux ou de l’Échat, ce n’est presque jamais le même insecte que dans la cave d’une maison des bords de Marne. Comparez avec ces photos, ou envoyez-nous la vôtre sur WhatsApp.',
      items: [
        {
          nom: 'La blatte germanique, le cafard des appartements',
          texte: '**13 à 16 mm**, brun clair, **deux bandes sombres** derrière la tête. Elle vit uniquement à l’intérieur, près de la chaleur et de l’eau : cuisine, salle de bains, moteurs d’électroménager. Dans un appartement cristolien, c’est l’espèce à chercher en premier, et elle se traite surtout au **gel appât**.',
          photo: { src: '/blog/blatte-germanique-adulte.jpg', alt: 'Blatte germanique adulte brun clair avec deux bandes sombres derrière la tête', legende: 'La **blatte germanique** adulte : petite, brun clair, deux bandes sombres.', credit: 'Len Worthington', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Blattella_germanica_(Linnaeus,_1767)_German_Cockroach_(24516339107).jpg' },
        },
        {
          nom: 'La blatte orientale, le gros cafard noir des caves',
          texte: '**18 à 29 mm**, marron foncé à noire, luisante et plutôt lente ; elle ne vole pas. Elle aime les **caves**, les **regards** et les canalisations, et remonte par un siphon sec ou un trou autour d’un tuyau. Dans le Vieux Créteil et près de la Marne, c’est elle que l’on croise au rez-de-chaussée.',
          photo: { src: '/blog/blatte-orientale-adultes-larves.jpg', alt: 'Blattes orientales noires et luisantes, adultes et jeunes brun-rouge, sur des feuilles mortes', legende: 'Des **blattes orientales**, adultes noirs et jeunes brun-rouge.', credit: 'Acrocynus', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Blatta_orientalis_0001_L.D.jpg' },
        },
        {
          nom: 'L’oothèque, la capsule d’œufs',
          texte: 'Une petite capsule en forme de haricot. Celle de la blatte germanique mesure **environ 6 mm** et contient **une trentaine d’œufs** ; la femelle la porte au bout de l’abdomen presque jusqu’à l’éclosion (université de Californie). En trouver une dans un placard prouve que la colonie se reproduit chez vous ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
          photo: { src: '/blog/blatte-germanique-ootheque.jpg', alt: 'Femelle de blatte germanique portant son oothèque au bout de l’abdomen', legende: 'Une femelle de **blatte germanique** avec son **oothèque** au bout de l’abdomen.', credit: 'CDC', licence: 'Domaine public', page: 'https://commons.wikimedia.org/wiki/File:Blatella_germanica_cdc.jpg' },
        },
        {
          nom: 'Les jeunes, ou bébés cafards',
          texte: 'À l’éclosion, les jeunes mesurent **environ 3 mm**, sont **sombres** et **sans ailes**. On les confond avec des fourmis ou des punaises. Voir des jeunes de plusieurs tailles signifie que plusieurs générations cohabitent : il est temps de traiter, sans attendre ([bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre)).',
          photo: { src: '/blog/bebes-cafards-nymphes.jpg', alt: 'Jeunes blattes germaniques sombres et sans ailes', legende: 'De **jeunes blattes germaniques** : sombres, sans ailes, quelques millimètres.', credit: 'JoeKunkel', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:B_germanica-dish-2877.jpg' },
        },
      ],
    },
    local: {
      titre: 'Créteil en pratique : vide-ordures, chauffage collectif et déménagements',
      paras: [
        'Le **chauffage collectif** des résidences cristoliennes maintient les cuisines au chaud tout l’hiver. Or la blatte germanique cesse presque de se développer sous **15 °C** (université Rutgers, citée dans notre [guide du cycle de vie](/blog/cycle-de-vie-cafard)) : dans un immeuble chauffé, elle se reproduit toute l’année. C’est pourquoi un cafard aperçu en janvier à Créteil n’a rien d’étonnant, et ne disparaîtra pas avec le froid.',
        'Les **vide-ordures** encore en service dans certaines résidences sont un point faible connu. Le conduit relie tous les étages, reste tiède et reçoit des restes alimentaires. Fermer ses sacs, ne jamais jeter en vrac et signaler un local sale au gestionnaire prive les blattes d’une bonne part de leur nourriture. Si le conduit est infesté, seul un traitement des **parties communes** règle le problème, et c’est au bailleur ou au syndic de l’organiser.',
        'À Créteil, les occasions de déménager ne manquent pas : rentrée universitaire, mutations, changements de résidence. Les cafards voyagent dans les **cartons**, l’**électroménager d’occasion** et les meubles de cuisine. Avant d’installer un réfrigérateur ou un micro-ondes récupéré, regardez l’arrière et la grille du moteur à la lampe ; videz les cartons dès l’arrivée et sortez-les aussitôt.',
        'Enfin, la ville est un nœud de transports (ligne 8 et ses quatre stations, RER D à Créteil-Pompadour, TVM, téléphérique Câble 1 depuis Pointe du Lac) et de commerces. Les blattes ne voyagent pas sur les gens comme les punaises de lit, mais elles circulent avec les **livraisons** et les **marchandises**. Pour un commerce, contrôler les cartons à la réception est le geste le plus rentable.',
      ],
    },
    intervention: {
      titre: 'Traitement des cafards à Créteil (94000) : notre intervention en 4 étapes',
      etapes: [
        { t: 'Une photo, un prix', x: 'Envoyez une photo du cafard, de ses crottes ou d’une oothèque : nous identifions l’espèce (**germanique** ou **orientale**) et vous donnons le prix avant de venir. **Dès 120 € TTC** pour un T1 ou un T2 ([nos prix](/tarifs/cafards)).' },
        { t: 'La recherche du foyer', x: 'Lampe et miroir à la main, le technicien regarde derrière l’électroménager, sous l’évier, dans les charnières de placards, les plinthes et les passages de tuyaux. À Créteil, nous vérifions aussi la **colonne d’eau** et, en résidence, le **local à poubelles**.' },
        { t: 'Le traitement', x: 'Gel appât professionnel posé en petites gouttes dans les zones de passage, que les blattes ramènent dans leurs cachettes. Si l’infestation est forte, pulvérisation ciblée d’un **insecticide professionnel** à effet rémanent par un technicien **Certibiocide**, puis gel. Sans produit, la **vapeur sèche** traite les joints et les recoins.' },
        { t: 'Le contrôle et la garantie', x: 'Les jeunes qui sortent des oothèques après le premier traitement sont la cause numéro un des échecs : nous revenons contrôler et compléter le traitement selon ce que prévoit le devis. **Garantie 1 an**, attestation remise pour le bailleur, le syndic ou un contrôle d’hygiène.' },
      ],
    },
    cas: {
      titre: 'Exterminateur de cafards à Créteil (94000) : cinq situations types',
      cas: [
        { t: 'Le studio d’étudiant près de l’université', x: 'Quelques cafards le soir autour de la kitchenette, puis de plus en plus. Nous cherchons d’abord le foyer dans le **frigo top** ou le **micro-ondes**, au chaud près du moteur. Gel ciblé, nettoyage des miettes sous les appareils, et le problème peut se régler sans quitter les lieux.' },
        { t: 'La cuisine d’une tour reliée aux voisins', x: 'Le locataire traite seul, ça revient. Normal : la colonie vit dans la **gaine** et ressort chez tous les voisins. Nous traitons le logement, notons les points d’entrée (passage de tuyau sous l’évier, coffrage) et rédigeons un constat que le locataire transmet au bailleur pour une action par colonne.' },
        { t: 'Le restaurant ou le snack', x: 'Moteurs de chambre froide, plonge, dessous des fourneaux : une cuisine professionnelle offre chaleur et humidité jour et nuit. Traitement en dehors du service, **suivi régulier**, registre et attestation. Le règlement européen sur l’hygiène alimentaire impose des procédures de lutte contre les nuisibles ([notre guide](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Le gros cafard noir dans la cave d’une maison', x: 'Dans le Vieux Créteil ou près de la Marne, un gros cafard sombre et lent est en général une **blatte orientale**. Elle vit dans les caves, les regards et les canalisations. Nous traitons la cave et les pièces d’eau, et vérifions les **siphons secs** et les trous autour des tuyaux ([cafard noir dans la maison](/blog/cafard-noir-maison)).' },
        { t: 'Le logement où l’on vient d’emménager', x: 'Des blattes dès les premiers jours, dans un logement qu’on vient de louer : l’infestation était sans doute là avant vous. Prenez des photos datées et écrivez au propriétaire, qui doit fournir un logement exempt de nuisibles. Notre attestation de passage sert de preuve ([qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).' },
      ],
    },
    quiPaie: {
      titre: 'Cafards à Créteil : qui paie le traitement, locataire, bailleur ou syndic ?',
      paras: [
        'La loi du 6 juillet 1989 (article 6) oblige le bailleur à remettre au locataire un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Si les cafards étaient là à l’entrée dans les lieux, ou s’ils apparaissent très vite, c’est en principe au **propriétaire** de payer le traitement. Écrivez-lui avec photos et date : c’est votre meilleure preuve.',
        'En cours de bail, quand l’infestation se limite à votre logement et vient d’un défaut d’entretien, le traitement est en général à votre charge. Quand elle touche **plusieurs logements** ou les **parties communes** (local à poubelles, vide-ordures, caves, gaines), c’est au **bailleur** ou au **syndic** d’organiser une désinsectisation d’ensemble. La désinsectisation des parties communes fait partie des **charges récupérables** sur les locataires (service-public.fr).',
        'En pratique, à Créteil, le plus efficace est de prévenir en même temps le gestionnaire de la résidence et les voisins de palier : un traitement coordonné par colonne coûte moins cher et marche mieux que dix traitements isolés. Notre attestation précise les pièces traitées et les points d’entrée repérés, ce qui aide à obtenir cette action collective.',
      ],
    },
    faq: [
      { q: 'Combien coûte un traitement contre les cafards à Créteil ?', a: 'À partir de **120 € TTC** pour un T1 ou un T2, sur devis gratuit au-delà (grand logement, infestation marquée, local professionnel). Le prix est donné sur photo ou par téléphone, avant tout déplacement ([nos prix cafards](/tarifs/cafards)).' },
      { q: 'Intervenez-vous en urgence à Créteil, le soir ou le week-end ?', a: 'Oui, 7 jours sur 7, soirs et week-ends compris, au même tarif. Notre base de Saint-Maurice est à quelques minutes de Créteil. Pour les restaurants, nous intervenons hors service, tôt le matin ou après la fermeture.' },
      { q: 'Petit cafard brun clair ou gros cafard noir : quelle différence pour le traitement ?', a: 'Le petit brun clair avec deux bandes sombres derrière la tête est la **blatte germanique** (13 à 16 mm) : elle vit dans les cuisines et salles de bains des appartements. Le gros sombre et lent est la **blatte orientale** (18 à 29 mm) : caves, égouts, canalisations. La première se traite surtout au gel dans la cuisine, la seconde demande de traiter la cave, les siphons et les passages de tuyaux ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).' },
      { q: 'J’habite aux Choux ou au Mont-Mesly : pourquoi les cafards reviennent après mon traitement ?', a: 'Parce que dans une tour, les blattes circulent par les **colonnes d’eau** et les **gaines** qui relient les cuisines. Si un logement voisin reste infesté, elles reviennent. Il faut traiter le vôtre, colmater les passages de tuyaux et demander au bailleur une action sur la colonne ou l’immeuble.' },
      { q: 'Le vide-ordures de ma résidence est plein de cafards : à qui m’adresser ?', a: 'Au **gestionnaire** de la résidence (bailleur ou syndic), par écrit et avec photos. Le conduit et le local à poubelles sont des parties communes : leur traitement relève du gestionnaire, et son coût entre dans les charges récupérables. De votre côté, fermez bien vos sacs et ne jetez rien en vrac.' },
      { q: 'Je suis étudiant à Créteil, en studio : le traitement est-il compliqué ?', a: 'Non. Un studio se traite en une visite, sans quitter le logement plus de quelques heures. Le plus important est de dégager l’accès à l’évier, au frigo et au micro-ondes. Si les cafards étaient là à votre arrivée, prévenez le propriétaire ou la résidence : c’est à eux de payer.' },
      { q: 'Traitez-vous les restaurants et commerces de Créteil Soleil et du centre ?', a: 'Oui, avec un plan de traitement, un registre des passages et une attestation à présenter lors d’un contrôle d’hygiène. Le règlement européen sur l’hygiène des denrées alimentaires impose aux exploitants des procédures de lutte contre les nuisibles. Nous adaptons la fréquence des passages à l’activité.' },
      { q: 'Faut-il quitter le logement pendant le traitement des cafards ?', a: 'Avec le gel seul, non : il se pose en petites gouttes hors de portée. Après une pulvérisation, nous vous demandons en général de sortir quelques heures et d’aérer avant de revenir, en particulier avec des enfants, une femme enceinte ou des animaux. Le technicien vous donne la durée exacte selon le produit.' },
      { q: 'Combien de temps avant de ne plus voir de cafards ?', a: 'Avec un gel appât, comptez **7 jours ou plus** avant une baisse nette, selon l’université de Californie, et deux à trois semaines pour un résultat complet. Voir encore quelques cafards les premiers jours est normal : ils sortent, mangent le gel et meurent dans leurs cachettes.' },
      { q: 'Pourquoi ne faut-il pas utiliser une bombe ou un fumigène avant votre passage ?', a: 'Parce qu’ils font fuir les blattes dans les murs et chez les voisins, et qu’ils contaminent le gel appât que les cafards refusent ensuite de manger. Le traitement est alors plus long. Si vous avez déjà utilisé un produit, dites-le-nous ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
      { q: 'J’ai trouvé une petite capsule brune dans un placard : est-ce grave ?', a: 'C’est sans doute une **oothèque**, l’enveloppe des œufs de cafard : 6 à 12 mm, en forme de haricot. Celle de la blatte germanique contient une trentaine d’œufs. Jetez-la dans un sac fermé et envoyez-nous une photo : elle confirme qu’une colonie se reproduit chez vous ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).' },
      { q: 'Les cafards sont-ils dangereux pour la santé ?', a: 'Ils salissent les surfaces et les aliments en passant des poubelles aux plans de travail, et leurs déjections et débris contiennent des **allergènes** qui peuvent aggraver l’asthme, surtout chez les enfants. C’est une raison de ne pas attendre, en particulier dans une cuisine.' },
      { q: 'Proposez-vous un traitement des cafards sans insecticide ?', a: 'Oui, pour les recoins accessibles : la **vapeur sèche** détruit cafards et œufs dans les joints et derrière l’électroménager, sans produit. Elle ne suffit pas toujours sur une infestation installée dans les gaines : nous vous disons franchement quand un gel ou un insecticide est nécessaire.' },
      { q: 'Comment préparer mon logement avant votre passage ?', a: 'Videz les placards sous l’évier et rangez la vaisselle, dégagez l’arrière du frigo et du four si possible, passez l’aspirateur sans laver les plinthes à grande eau, et ne posez aucun produit dans les jours qui précèdent. Rangez les aliments dans des boîtes fermées.' },
      { q: 'Quelle garantie après le traitement des cafards ?', a: 'Une **garantie d’un an** sur les pièces traitées : si les cafards réapparaissent, nous revenons constater et retraiter. Elle suppose de suivre nos conseils (nourriture rangée, poubelle fermée, pas de bombe sur le gel) et de nous prévenir vite. Une attestation vous est remise après l’intervention.' },
      { q: 'Je vis dans une maison du Vieux Créteil : par où entrent les cafards ?', a: 'Surtout par les **canalisations** et les **caves** : siphon de sol ou de lavabo qui sèche dans une pièce peu utilisée, trou autour d’un tuyau, regard mal fermé. Faites couler de l’eau chaque semaine dans les siphons peu utilisés et bouchez les passages de tuyaux ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { q: 'Des cafards dans la chambre, loin de la cuisine : est-ce normal ?', a: 'C’est le signe d’une colonie déjà grande, qui manque de place dans la cuisine ou qui suit un passage de gaine. Cherchez une source de chaleur et d’eau proche (salle d’eau, radiateur, multiprise) et ne laissez pas de nourriture dans la chambre ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
      { q: 'Les remèdes maison, bicarbonate ou acide borique, suffisent-ils ?', a: 'Rarement sur une vraie infestation : ils agissent lentement, sur une partie des adultes seulement, et pas sur les œufs protégés par l’oothèque. Ils peuvent aider à surveiller un début de problème, mais pas à éliminer une colonie installée dans une gaine ([remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
      { q: 'Intervenez-vous aussi dans les villes voisines de Créteil ?', a: 'Oui, notamment à [Maisons-Alfort](/cafards/maisons-alfort), [Alfortville](/cafards/alfortville), [Saint-Maur-des-Fossés](/cafards/saint-maur-des-fosses), [Bonneuil-sur-Marne](/cafards/bonneuil-sur-marne), [Choisy-le-Roi](/cafards/choisy-le-roi), [Valenton](/cafards/valenton) et [Limeil-Brévannes](/cafards/limeil-brevannes), et dans tout le [Val-de-Marne](/cafards/val-de-marne).' },
      { q: 'Comment obtenir un devis pour des cafards à Créteil ?', a: 'Appelez le **07 68 07 72 19** ou envoyez une photo sur WhatsApp : cafard, crottes ou oothèque. Nous identifions l’espèce, estimons l’ampleur et vous donnons un prix écrit avant de venir. Le devis est gratuit et sans engagement.' },
    ],
    faqComplete: true,
    sources: [
      RUTGERS_1322,
      CRE_GEO,
      wiki('Créteil', 'urbanisme, Mont-Mesly, transports'),
      WIKI_GERMANIQUE,
      WIKI_ORIENTALE,
      UC_IPM,
      KENTUCKY_614,
      LOI_89_CAF,
      CHARGES_F947,
      HYGIENE_852,
    ],
    blocs: {
      essentiel: {
        titre: 'Traitement des cafards à Créteil (94000) : l’essentiel en 7 points',
        points: [
          '**Prix cristolien** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour un logement plus grand ou un commerce ([nos prix](/tarifs/cafards)).',
          '**L’espèce d’abord** : blatte germanique en appartement, blatte orientale dans les caves et les maisons anciennes, deux traitements différents.',
          '**Le foyer avant le produit** : électroménager, évier, gaines, colonne d’eau, local à poubelles.',
          '**Gel appât** en priorité, **pulvérisation ciblée** si l’infestation est forte, **vapeur sèche** sans produit dans les recoins.',
          '**Garantie 1 an** et attestation pour le bailleur, le syndic ou un contrôle d’hygiène.',
          '**Locataire** dans une résidence infestée ? Les parties communes relèvent du bailleur ou du syndic.',
          '**Disponibles 7j/7**, soirs et week-ends, depuis Saint-Maurice.',
        ],
      },
      barometre: 'Cycle de vie, nombre d’œufs, temps d’action du gel : tous nos chiffres viennent de sources publiques (universités, textes officiels). Pour aller plus loin, lisez notre [guide du cycle de vie du cafard](/blog/cycle-de-vie-cafard) et notre page [cafards et blattes en Île-de-France](/services/cafards-blattes).',
      interventionNote: 'Les photos de cuisine envoyées par nos clients après traitement sont plus bas sur cette page ; pour reconnaître ce que vous voyez, lisez [bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre) et [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
      methodes: {
        titre: 'Gel, pulvérisation ou vapeur : quel traitement des cafards à Créteil ?',
        intro: 'Un studio près de l’université, une cuisine de tour reliée aux voisins et un snack de Créteil Soleil ne se traitent pas de la même façon. Le technicien choisit avec vous, et vous explique pourquoi.',
        items: [
          { t: 'Le gel appât professionnel', x: 'Posé en petites gouttes dans les zones de passage, il est mangé par les blattes qui meurent dans leurs cachettes et contaminent les autres. Selon l’université de Californie, les appâts donnent de meilleurs résultats que les pulvérisations ([pourquoi le gel du commerce échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
          { t: 'La pulvérisation ciblée', x: 'Quand l’infestation est forte, un insecticide professionnel à effet rémanent est appliqué par un technicien **Certibiocide** dans les plinthes, les gaines et l’arrière des meubles, jamais sur les plans de travail. Le gel prend ensuite le relais.' },
          { t: 'La vapeur sèche', x: 'Une vapeur très chaude et peu humide détruit cafards et oothèques dans les joints de carrelage, derrière la cuisinière et dans les recoins, sans produit. Utile près des aliments et chez les personnes qui veulent limiter les insecticides.' },
          { t: 'Le colmatage', x: 'Un traitement sans colmatage, c’est une porte laissée ouverte : passages de tuyaux sous l’évier, coffrages, trous derrière l’électroménager. Nous les repérons et vous disons lesquels boucher, ou nous les traitons en même temps.' },
          { t: 'Ce qu’il faut éviter', x: 'Bombes et fumigènes du commerce : ils dispersent les blattes dans les murs et chez les voisins, et rendent le gel moins appétent. Au lieu de régler le problème, ils le déplacent ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
        ],
      },
      pourquoi: {
        titre: 'Six raisons de confier vos cafards à notre société de désinsectisation à Créteil',
        items: [
          { t: 'Un prix écrit avant de venir', x: 'Dès 120 € TTC pour un T1 ou un T2, devis gratuit au-delà, sur simple photo. Pas de mauvaise surprise sur place.' },
          { t: 'La bonne espèce, le bon traitement', x: 'Germanique ou orientale : nous identifions la blatte avant de traiter, parce que l’une se cache derrière le frigo et l’autre dans la cave.' },
          { t: 'Un technicien qui cherche', x: 'Lampe, miroir et démontage des caches : nous trouvons les colonies dans les moteurs et les gaines, là où les produits du commerce n’arrivent pas.' },
          { t: 'Des produits autorisés', x: 'Techniciens certifiés **Certibiocide**, produits autorisés en France, posés hors de portée des enfants et des animaux.' },
          { t: 'Une attestation utile', x: 'Pour le bailleur, le syndic ou un contrôle d’hygiène : elle liste les pièces traitées et les points d’entrée repérés.' },
          { t: 'Une équipe du secteur', x: 'Basés à Saint-Maurice, nous connaissons les résidences de Créteil, de l’Échat à Pointe du Lac, et revenons facilement contrôler.' },
        ],
      },
      attente: {
        titre: 'En attendant notre passage à Créteil : les bons gestes',
        faire: [
          'Ranger **pâtes, céréales, sucre et croquettes** dans des boîtes fermées.',
          'Ne laisser **ni vaisselle sale ni miettes** la nuit, essuyer l’évier avant de se coucher.',
          'Sortir la **poubelle** chaque soir et la garder fermée.',
          'Vider les **cartons** et les descendre au local, fermés.',
          'Prendre en **photo** un cafard, des crottes ou une oothèque pour le devis.',
        ],
        eviter: [
          'Les **bombes** et **fumigènes**, qui dispersent les blattes.',
          'Laver les plinthes et les dessous d’évier à grande eau **juste avant** le traitement.',
          'Écraser une femelle qui porte une **oothèque** sans jeter la capsule.',
          'Déplacer l’**électroménager** infesté dans une autre pièce.',
          'Attendre l’hiver en pensant que **le froid** va les tuer : l’immeuble est chauffé.',
        ],
        note: 'Pour comprendre d’où ils viennent : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
      },
      tarifsIntro: 'À Créteil, le prix dépend du nombre de pièces touchées, de l’espèce et de l’ampleur de l’infestation. Il est fixé sur photo ou par téléphone, avant tout déplacement.',
      garantie: {
        titre: 'Cafards de retour à Créteil ? Ce que couvre notre garantie',
        paras: [
          'Quand des blattes réapparaissent après un traitement, nous cherchons d’abord pourquoi. Dans une ville de résidences comme Créteil, c’est en général un **logement voisin** ou une **gaine** restés infestés ; ailleurs, ce sont des oothèques écloses après le passage, des aliments laissés accessibles ou une bombe pulvérisée sur le gel.',
          'Pendant **un an**, toute réapparition dans les pièces traitées nous fait revenir, constater et retraiter. Si l’origine est chez un voisin ou dans les parties communes, notre constat vous aide à obtenir du **bailleur** ou du **syndic** un traitement coordonné.',
        ],
      },
      pros: {
        titre: 'Restaurants, commerces et résidences de Créteil : un suivi contre les cafards',
        intro: 'Pour les professionnels de l’alimentation, la lutte contre les nuisibles n’est pas une option : le règlement européen sur l’hygiène des denrées alimentaires impose des procédures adaptées.',
        items: [
          { t: 'Restaurants et snacks', x: 'Plonge, fourneaux, moteurs de chambre froide : traitement hors service, plan de lutte, registre des passages et attestation pour les contrôles.' },
          { t: 'Commerces de bouche', x: 'Boulangeries, épiceries, primeurs : contrôle des réserves et des livraisons, gel dans les zones chaudes, suivi selon l’activité.' },
          { t: 'Bailleurs et syndics', x: 'Traitement par colonne ou par immeuble, local à poubelles et vide-ordures compris, avec un compte rendu par logement.' },
          { t: 'Résidences étudiantes et foyers', x: 'Cuisines collectives et kitchenettes : passages coordonnés pour ne pas laisser une chambre infestée au milieu de chambres traitées.' },
        ],
      },
      prevention: {
        titre: 'Après le traitement : empêcher le retour des cafards à Créteil',
        items: [
          { t: 'L’eau', x: 'Réparez les fuites sous l’évier, essuyez l’évier le soir et faites couler l’eau dans les siphons peu utilisés : sans eau, une blatte ne tient pas longtemps.' },
          { t: 'La nourriture', x: 'Boîtes fermées, gamelle de l’animal rangée la nuit, plaques et dessous de grille-pain nettoyés.' },
          { t: 'Les passages', x: 'Bouchez les trous autour des tuyaux et des gaines avec un mastic ou une plaque : c’est par là que passent les blattes du voisin.' },
          { t: 'Les cartons', x: 'Ne les stockez pas : ils gardent chaleur et humidité, et les oothèques s’y collent.' },
          { t: 'La surveillance', x: 'Un piège collant derrière le frigo et un sous l’évier permettent de voir tout de suite si quelques cafards réapparaissent.' },
        ],
      },
      urgence: {
        titre: 'Urgence cafards à Créteil (94000) : notre société de désinsectisation intervient vite',
        paras: [
          'Des cafards qui sortent en plein jour, dans une cuisine de restaurant à la veille d’un contrôle, ou dans le logement d’un bébé : ce sont des **urgences** que nous traitons en priorité, 7 jours sur 7.',
          'Envoyez une photo sur WhatsApp ou appelez le **07 68 07 72 19** : nous vous donnons le prix et un créneau. Notre **exterminateur de cafards** arrive de Saint-Maurice, avec le gel, le matériel de pulvérisation et la vapeur, pour traiter dès la première visite.',
        ],
      },
      mairieNote: 'À Créteil, une infestation dans les parties communes d’un immeuble se signale d’abord au **bailleur** ou au **syndic**. Si rien n’est fait et que l’hygiène de l’immeuble est en cause, vous pouvez saisir la mairie, chargée de faire respecter les règles de salubrité sur la commune.',
    },
  },
}

export function refonteCafards(slug: string): RefontePun | undefined {
  return REFONTE_CAFARDS[slug] ?? VILLES_REFONTE_CAFARDS[slug]
}
