import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

// L’Haÿ-les-Roses (94240) : faits tirés de infos_caf.py (geo.api.gouv.fr) et du dossier
// maquettes/outils/derat-blocs/dossiers/l-hay-les-roses.txt (Wikipédia). Rédigé le 18/12/2026.
const GEO = geo('94038', 'L’Haÿ-les-Roses')
const WIKI = wiki('L’Haÿ-les-Roses', 'Bièvre, quartiers, logement, géothermie, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Grandes résidences du Jardin Parisien et de la Vallée-aux-Renards, maisons du fond de vallée au-dessus de la Bièvre enterrée, pavillons et maisons jumelées, quartier du métro 14 en pleine transformation : à L’Haÿ-les-Roses, chaque secteur a ses cafards. Nous identifions la blatte et son nid avant de choisir le traitement.',
  societe: {
    titre: 'Société de désinsectisation à L’Haÿ-les-Roses (94240) : entre vallée de la Bièvre et plateau',
    paras: [
      'Sous-préfecture du Val-de-Marne depuis 1972, L’Haÿ-les-Roses compte **31 188 habitants** sur **3,90 km²** (Insee), soit environ **8 000 habitants au km²**. D’après Wikipédia, la commune se partage **pour moitié dans la vallée de la Bièvre et pour moitié sur le plateau de Longboyau**. Cette coupure se retrouve dans nos interventions : en bas, des sous-sols plus humides et des réseaux anciens ; en haut et dans les grandes résidences, des cuisines chaudes et serrées où prospère la blatte germanique.',
      'Le logement y est d’abord collectif : **71,7 %** d’appartements pour **25,6 %** de maisons individuelles en 2021, et cinq quartiers prioritaires recensés en 2024 (Jardins Parisiens, Jardins Parisiens-Stade, Vallée-aux-Renards, Lebon-Hochart-Mermoz et Les Sorbiers-Lallier). Dans ces résidences, une colonie de blattes ne reste jamais longtemps confinée à un seul appartement. Notre **société de désinsectisation** regarde donc toujours au-delà de votre porte : paliers, gaines, local à poubelles.',
      'Nos techniciens partent de **Saint-Maurice** et rejoignent L’Haÿ-les-Roses par l’A6 ou l’ex-nationale 20, 7 jours sur 7, soirs et week-ends compris, sans supplément. Dans la ville, nous traitons aussi les autres nuisibles : [dératisation à L’Haÿ-les-Roses](/deratisation/l-hay-les-roses), [punaises de lit](/punaises-de-lit/l-hay-les-roses), [souris](/souris/l-hay-les-roses), [acariens](/acariens/l-hay-les-roses) et [frelons](/destruction-nid-frelon/l-hay-les-roses).',
    ],
  },
  chiffres: [
    { valeur: '71,7 %', texte: 'des logements de L’Haÿ-les-Roses sont des appartements (d’après Wikipédia, 2021). Dans ces immeubles, colonnes et gaines communes relient les cuisines entre elles : le terrain favori de la blatte germanique.', source: WIKI },
    { valeur: 'Depuis 1985', texte: 'L’Haÿ-les-Roses partage avec Chevilly-Larue et Villejuif un vaste réseau de chaleur géothermique (d’après Wikipédia). Dans les logements raccordés, la chaleur reste régulière tout l’hiver, et les blattes en profitent aussi.', source: WIKI },
    { valeur: '8 006 hab/km²', texte: 'à L’Haÿ-les-Roses (31 188 habitants sur 3,90 km²) : une densité de grand centre urbain, où une infestation passe facilement d’un logement à ses voisins.', source: GEO },
    { valeur: '6 mm', texte: 'à peu près : la longueur de l’étui d’œufs (oothèque) d’une blatte germanique. Il protège une trentaine de futurs cafards, transportés par la mère jusqu’à l’éclosion, largement à l’abri des insecticides tant que la coque reste fermée (université de Californie).', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à L’Haÿ-les-Roses : de la Bièvre au métro 14, quartier par quartier',
    intro: 'La ville compte six quartiers, du **Centre** au **Petit Robinson**, du **Jardin Parisien** à la **Vallée-aux-Renards**, en passant par **Lallier-Bicêtre** et les **Blondeaux**. Entre la vallée de la **Bièvre**, le vieux centre de la **rue des Tournelles**, les grandes résidences, les abords du **métro 14** et les rues de pavillons, voici ce que nous surveillons en priorité.',
    zones: [
      {
        nom: 'La vallée de la Bièvre et l’avenue Flouquet',
        texte: 'La Bièvre a été recouverte au XXe siècle, dès 1910 en aval de l’ancien moulin et au début des années 1950 dans sa partie nord. Remise au jour en 2016 dans le **parc La Fontaine**, le long de l’**avenue Flouquet**, elle coule encore sous terre ailleurs, sous des jardins privés et sous des rues (d’après Wikipédia). Les maisons et petits immeubles du fond de vallée ont des **caves** plus fraîches et des réseaux d’évacuation anciens : la **blatte orientale** y trouve son compte. Nous commençons par le sous-sol, siphons et passages de tuyaux.',
        photo: photoVille('l-hay-les-roses', 'bievre-parc-la-fontaine.jpg', 'La Bièvre à ciel ouvert le long de l’avenue Flouquet à L’Haÿ-les-Roses', 'La **Bièvre** rouverte avenue Flouquet : en fond de vallée, caves humides et réseaux anciens attirent la blatte orientale.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:L%27Ha%C3%BF-les-Roses_Bi%C3%A8vre_av._Flouquet_sud_3.jpg'),
      },
      {
        nom: 'Le Centre et la rue des Tournelles',
        texte: 'Le village s’est développé à partir de la **rue des Tournelles**, la plus ancienne de la commune ; du château de la Tournelle ne subsiste qu’un pigeonnier. Dans ce centre ancien, autour de l’**église Saint-Léonard**, demeurent des immeubles de rapport et des maisons anciennes, dont nous vérifions les canalisations et leurs anciens tracés. Dans ce bâti, les blattes empruntent les **conduits** et les **cloisons creuses** d’un logement à l’autre ; les commerces du centre, eux, reçoivent des livraisons dans lesquelles la blatte germanique peut voyager.',
        photo: photoVille('l-hay-les-roses', 'pigeonnier.jpg', 'Le pigeonnier des Tournelles à L’Haÿ-les-Roses', 'Le **pigeonnier des Tournelles**, dans le vieux centre : dans le bâti ancien, les cafards suivent conduits et cloisons creuses.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pigeonnier_Tournelles_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2026-10-24_-_1.jpg'),
      },
      {
        nom: 'Les grandes résidences : Jardin Parisien, Vallée-aux-Renards, Lallier',
        texte: 'Dans les résidences collectives, notamment celles des quartiers prioritaires, des centaines de logements partagent **caves**, **vide-ordures** et **locaux à poubelles**. Un sac percé dans un conduit ou un local mal entretenu suffit à nourrir une colonie, qui gagne ensuite les cuisines par les **gaines**. Traiter un seul appartement ne dure pas : nous conseillons aux locataires de saisir ensemble le **bailleur**, pour un traitement par bâtiment, parties communes comprises.',
        photo: photoVille('l-hay-les-roses', 'residence-du-coteau.jpg', 'Les façades de brique, les volets roulants et un échafaudage de la résidence du Coteau à L’Haÿ-les-Roses', 'La **résidence du Coteau** : en habitat collectif, le traitement des cafards se coordonne avec le bailleur, bâtiment par bâtiment.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Coteau_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2022-05-19_-_1.jpg'),
      },
      {
        nom: 'Autour de la station du métro 14',
        texte: 'Avec l’arrivée de la **ligne 14** à la station L’Haÿ-les-Roses, le quartier se transforme. Une ville mieux desservie, ce sont aussi des arrivées et des départs, donc des **déménagements** : cartons, meubles de cuisine démontés, électroménager acheté d’occasion, bref tout ce qui sert de moyen de transport à la blatte germanique. Un immeuble neuf n’est pas à l’abri : une seule colonie apportée dans un carton peut s’y installer, dans des gaines encore propres et bien chauffées.',
        photo: photoVille('l-hay-les-roses', 'metro-ligne-14.jpg', 'L’entrée de la station L’Haÿ-les-Roses de la ligne 14', 'L’entrée de la **station de la ligne 14** : dans un quartier en mouvement, les blattes voyagent parfois dans les cartons de déménagement.', 'Matgrt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_L%27Ha%C3%BF-les-Roses_(ligne_14).jpg'),
      },
      {
        nom: 'Les rues de pavillons et de maisons jumelées',
        texte: 'Un quart des logements de la ville sont des maisons : maisons jumelées d’origine ouvrière, comme avenue du Général-Leclerc, maisons de maître, pavillons avec jardin. Aucune colonne commune n’y relie les cuisines entre voisins, mais les cafards peuvent entrer par un **sous-sol** humide, un **siphon** sec ou un appareil ramené d’ailleurs. Une maison se traite du bas vers le haut : cave, buanderie, cuisine, salles d’eau, sans oublier les dépendances.',
        photo: photoVille('l-hay-les-roses', 'maison-avenue-general-leclerc.jpg', 'Une maison jumelée au toit de tuiles, avec cheminées en brique et auvents tuilés, avenue du Général-Leclerc à L’Haÿ-les-Roses', 'Une maison jumelée de l’**avenue du Général-Leclerc** : en pavillon, l’inspection commence par la cave et les siphons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_2_Avenue_G%C3%A9n%C3%A9ral_Leclerc_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2026-10-24_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À L’Haÿ-les-Roses, quelle blatte se cache chez vous ? 4 photos pour le savoir',
    intro: 'On ne traite pas une blatte de cuisine comme une blatte de cave. Dans un appartement de la Vallée-aux-Renards ou de Lallier, on cherche d’abord la petite espèce couleur caramel ; dans une maison du fond de vallée, on pense aussi à l’insecte sombre et massif des égouts. Ces quatre images aident à faire le tri, et une photo transmise par WhatsApp permet de lever le doute sans frais.',
    items: [
      {
        nom: 'La blatte germanique, l’hôte des résidences',
        texte: 'Elle mesure **13 à 16 mm** et se reconnaît à sa teinte brun clair et à ses **deux bandes sombres** parallèles derrière la tête. Incapable de vivre dehors, elle s’installe là où il fait chaud et humide : sous l’évier, derrière la plaque de cuisson, dans le moteur du réfrigérateur ou du lave-vaisselle. Dans les immeubles chauffés en continu de L’Haÿ-les-Roses, elle se reproduit toute l’année.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte, reconnaissable aux deux traits noirs de son corselet.' },
      },
      {
        nom: 'La blatte orientale, l’habitante des caves',
        texte: 'Nettement plus grande (**18 à 29 mm**), sombre jusqu’au noir et brillante, elle se traîne plus qu’elle ne court, et ses ailes ne lui permettent pas de voler. Son milieu : les **sous-sols**, les **réseaux d’égout** et les **conduites d’évacuation**. Elle pénètre chez vous par en dessous, via un siphon desséché, une grille de regard ou un tuyau mal jointoyé. Dans les maisons du fond de vallée, au-dessus des réseaux anciens, elle a bien moins de chemin à faire que pour atteindre un étage.',
        photo: { ...PH_ORIENTALE, legende: 'Un groupe de **blattes orientales** : les adultes sont noirs, les jeunes tirent sur le brun-rouge.' },
      },
      {
        nom: 'L’oothèque, signe d’une colonie qui se reproduit',
        texte: 'Cet étui brun et rigide est la pouponnière des blattes. Chez la germanique, il atteint **environ 6 mm**, contient **18 à 50 œufs** et éclot au bout d’**une trentaine de jours**, la mère le traînant avec elle presque jusqu’à la naissance des jeunes. Celle de la blatte orientale, avec **12 à 18 œufs**, est laissée près de la nourriture. En découvrir une, c’est savoir que l’infestation s’est installée ([reconnaître les œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une mère **blatte germanique** traînant son **oothèque** à l’arrière de l’abdomen.' },
      },
      {
        nom: 'Les jeunes blattes',
        texte: 'À la sortie de l’oothèque, elles mesurent **environ 3 mm**, sont **noirâtres** et **sans ailes**, si bien qu’un œil non averti les confond avec des fourmis ou des punaises. Elles muent plusieurs fois avant l’âge adulte. Si vous en voyez de plusieurs tailles, plusieurs générations vivent déjà ensemble : le moment est venu d’agir ([bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : noirâtres, sans ailes, quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'L’Haÿ-les-Roses en pratique : géothermie, Bièvre et déménagements',
    paras: [
      'Depuis 1985, L’Haÿ-les-Roses, Chevilly-Larue et Villejuif sont reliées par un **réseau de chaleur géothermique**, présenté par Wikipédia comme le plus grand d’Europe en 2015, qui puise une eau chaude très profonde. Pour les habitants, c’est un chauffage régulier ; pour la blatte germanique, c’est un climat idéal. Elle ralentit fortement sous **15 °C** (université Rutgers, voir notre [cycle de vie du cafard](/blog/cycle-de-vie-cafard)) : dans un immeuble tiède de novembre à mars, rien ne freine sa reproduction.',
      'La **Bièvre** a longtemps été enterrée sur une grande partie de sa traversée de la ville, et une partie l’est encore, sous des jardins et sous l’avenue Victor-Hugo. Les quartiers du fond de vallée gardent un sous-sol plus humide et des réseaux d’évacuation anciens, plusieurs fois repris. C’est là que la **blatte orientale** trouve ses passages : siphon de sol oublié dans une cave, canalisation fissurée, grille de regard descellée. Un seau d’eau dans les siphons chaque semaine et un joint autour des tuyaux ferment déjà ces trois portes.',
      'Les résidences des quartiers du **Jardin Parisien**, de la **Vallée-aux-Renards** ou de **Lallier-Bicêtre** ont des parties communes à surveiller : locaux à poubelles et, quand il en reste, **vide-ordures**. Un conduit mal entretenu, tiède et rempli de restes alimentaires devient vite un réservoir de blattes, qui remontent ensuite par les gaines. Fermer ses sacs, ne rien jeter en vrac et signaler tout local sale au gestionnaire sont les meilleurs gestes de prévention.',
      'Enfin, la ville bouge : **métro 14**, tramway T7 à la station Domaine Chérioux tout près de la limite communale, huit lignes de bus, A6 et ex-nationale 20. Les cafards ne voyagent pas sur les personnes, mais dans les **cartons**, les **meubles de cuisine** et l’**électroménager d’occasion**. Avant de brancher un appareil récupéré, examinez à la lampe sa grille arrière et son moteur ; videz et sortez les cartons dès votre arrivée.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à L’Haÿ-les-Roses (94240) : nos 4 étapes',
    etapes: [
      { t: 'Le prix sur photo', x: 'Sur la base d’un cliché (insecte, crottes ou capsule d’œufs), nous déterminons l’espèce et vous communiquons un tarif sans nous déplacer. Comptez **120 € TTC** au minimum pour un T1 ou un T2 ; pour un logement plus grand, une maison ou un commerce, le devis est gratuit ([nos tarifs cafards](/tarifs/cafards)).' },
      { t: 'La recherche des foyers', x: 'Le technicien inspecte à la lampe l’arrière des appareils, les charnières, le dessous de l’évier, les plinthes et les coffrages. En résidence, il contrôle aussi le palier et, si possible, le local à poubelles ; dans une maison du fond de vallée, il commence par la cave et les siphons.' },
      { t: 'Le traitement', x: 'Nous plaçons le **gel appât** professionnel par petites touches le long des chemins empruntés par les blattes. Sur une infestation installée, ou face à la blatte orientale, un technicien **Certibiocide** pulvérise un **insecticide professionnel** au plus près des fissures et des passages de tuyaux. Près des denrées, la **vapeur sèche** prend le relais, sans aucun produit.' },
      { t: 'Le contrôle et les documents', x: 'Les œufs protégés par les oothèques éclosent après notre passage : un contrôle est organisé selon les termes du devis pour finir le travail. Vous recevez une attestation pour le bailleur, le syndic ou un contrôle d’hygiène, ainsi qu’une **garantie annuelle** couvrant les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à L’Haÿ-les-Roses (94240) : cinq situations types',
    cas: [
      { t: 'L’appartement d’une grande résidence', x: 'Des blattes autour de l’évier, puis dans la salle de bains, malgré un ménage soigné. La gaine et les logements voisins sont les premières pistes. Le gel posé, nous notons les trous de canalisations à reboucher dans un rapport écrit, que vous pourrez adresser au **bailleur** pour obtenir un traitement de l’escalier ou du bâtiment.' },
      { t: 'Le vide-ordures infesté', x: 'Les cafards sortent près de la trappe du vide-ordures, sur le palier. Le conduit est une partie commune : c’est au gestionnaire d’organiser son nettoyage et sa désinsectisation. De notre côté, nous protégeons les logements concernés et apportons un constat écrit qui appuie la demande des locataires.' },
      { t: 'La cave d’une maison près de la Bièvre', x: 'Une grosse blatte noire, lente, trouvée le matin dans la buanderie ou au pied de l’escalier de cave : c’est une **blatte orientale** remontée des canalisations. La cave, la buanderie et les salles d’eau sont traitées, puis chaque évacuation est vérifiée pour repérer celle qui laisse passer l’insecte ([blattes et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'Le nouvel arrivant près du métro 14', x: 'Des blattes apparues quelques semaines après un emménagement : un appareil ou un carton a pu les apporter. Si le logement est loué et que les cafards étaient là avant vous, le propriétaire doit agir ; sinon, mieux vaut un traitement précoce, avant que la colonie ne grandisse ([cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions)).' },
      { t: 'Le restaurant ou le commerce de bouche', x: 'Fours, plonge, réserves et livraisons : une cuisine professionnelle offre chaleur, eau et nourriture en continu. Nous passons cuisine fermée, à rythme fixe, et tenons le cahier de suivi utile en cas d’inspection : selon le règlement (CE) 852/2004, un professionnel de l’alimentation doit pouvoir montrer comment il tient les nuisibles à distance ([plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à L’Haÿ-les-Roses : qui prend en charge le traitement ?',
    paras: [
      'Tout part de la loi sur les rapports locatifs de 1989 : son article 6 impose au bailleur de fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Des blattes constatées à l’état des lieux d’entrée, ou dans les jours qui suivent, sont donc en principe à la charge du **propriétaire**. Envoyez-lui un écrit daté, photos jointes, et gardez-en une copie.',
      'Plus tard dans le bail, une infestation cantonnée à votre appartement et liée à son usage reste en général à vos frais. En revanche, dans les grandes résidences de la ville, les blattes peuvent venir des **parties communes** (vide-ordures, local à poubelles, caves, gaines) ou d’autres appartements : le **bailleur** ou le **syndic** doit alors organiser une désinsectisation collective, dont le coût peut être récupéré dans les **charges locatives** (service-public.fr).',
      'Quand plusieurs logements sont touchés, le traitement le plus efficace reste celui qui couvre toute une colonne ou tout un bâtiment le même jour. Notre compte rendu, qui recense pièces traitées et accès découverts, aide les locataires à étayer une demande commune auprès du gestionnaire ([nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel prix pour un traitement des cafards à L’Haÿ-les-Roses ?', a: 'Un studio, un T1 ou un T2 se traite **à partir de 120 € TTC**. Maison, grand appartement ou local professionnel : le prix dépend de la surface et de l’infestation, et nous le chiffrons gratuitement, sur photo ou au téléphone, avant de nous déplacer ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Venez-vous en urgence à L’Haÿ-les-Roses, le soir ou le week-end ?', a: 'Oui. Nos créneaux couvrent toute la semaine, dimanche et soirées inclus, sans majoration. Depuis Saint-Maurice, l’A6 nous amène vite dans la ville. Les restaurants et commerces sont traités en dehors de leurs heures d’accueil du public.' },
    { q: 'J’habite une résidence du Jardin Parisien ou de la Vallée-aux-Renards : pourquoi les cafards reviennent-ils ?', a: 'Parce que les logements d’un même bâtiment sont reliés par les **gaines**, les **colonnes** et parfois un **vide-ordures**. Si un appartement voisin ou une partie commune reste infesté, les blattes reviennent. Traitez votre logement, colmatez les passages de tuyaux et demandez au bailleur une action sur tout le bâtiment.' },
    { q: 'Le chauffage par géothermie favorise-t-il les cafards ?', a: 'Pas plus qu’un autre chauffage, mais il entretient une chaleur régulière dans les immeubles raccordés. Or la blatte germanique ne ralentit vraiment que sous 15 °C : dans un logement chauffé, elle se reproduit tout l’hiver. N’attendez donc pas le froid pour agir.' },
    { q: 'Ma maison est dans la vallée de la Bièvre : pourquoi des cafards noirs à la cave ?', a: 'La **blatte orientale** vit dans les égouts et les canalisations, et apprécie les sous-sols frais et humides. Les maisons du fond de vallée, avec leurs réseaux d’évacuation anciens, lui offrent des entrées : siphon sec, regard mal ajusté, trou autour d’un tuyau. Nous traitons le sous-sol et les salles d’eau, puis condamnons ces entrées une à une.' },
    { q: 'La rivière enterrée sous certaines rues attire-t-elle les blattes ?', a: 'Pas directement : ce n’est pas la Bièvre qui produit des cafards. Ce sont les **réseaux** souterrains d’évacuation et les caves humides qui servent de refuge et de couloir à la blatte orientale. Une maison bien étanche au niveau du sous-sol (siphons pleins, regards fermés, tuyaux jointoyés) reste à l’abri.' },
    { q: 'Des blattes sortent du vide-ordures de mon immeuble : vers qui me tourner ?', a: 'Vers le **bailleur** ou le **syndic**, puisque la colonne et le local de stockage des déchets appartiennent aux parties communes. Signalez-le par écrit, avec photos, et si possible à plusieurs locataires. En attendant, fermez bien vos sacs et ne laissez aucun déchet sur le palier.' },
    { q: 'Je viens d’emménager près du métro 14 et des blattes courent dans la cuisine : quelles démarches ?', a: 'Prenez des photos datées et prévenez le propriétaire par écrit si vous êtes locataire : un logement doit être loué exempt de nuisibles. Si les blattes sont arrivées avec vos affaires (carton, appareil d’occasion), un traitement rapide limite la colonie à une ou deux pièces.' },
    { q: 'Traitez-vous les maisons anciennes du centre et de la rue des Tournelles ?', a: 'Oui. Dans le bâti ancien, nous cherchons particulièrement les conduits désaffectés, les cloisons creuses et les passages de tuyaux qui relient les pièces ou les logements. Une fois les foyers traités, nous vous indiquons quels passages refermer.' },
    { q: 'Intervenez-vous dans les commerces et restaurants de L’Haÿ-les-Roses ?', a: 'Oui. Nous dressons un plan de lutte, notons chaque visite dans un cahier et vous remettons le justificatif attendu par les inspecteurs sanitaires, conformément au règlement (CE) 852/2004. Les passages se font rideau baissé, à une cadence calée sur votre activité.' },
    { q: 'Comment savoir si j’ai la petite ou la grosse espèce de cafard ?', a: 'Mesurez à l’œil : autour de 1,5 cm, teinte caramel et deux traits noirs près de la tête, c’est la **blatte germanique** des cuisines. De 2 à 3 cm, sombre et brillante, c’est la **blatte orientale**, qui loge plutôt au sous-sol. Notre article [petit cafard marron clair](/blog/petit-cafard-marron-clair) vous aide à trancher.' },
    { q: 'Faut-il partir de chez soi le temps de l’intervention ?', a: 'Tout dépend de la méthode. Un traitement au gel ne vous oblige pas à partir. Une pulvérisation, si : le technicien vous dira combien de temps rester dehors (en général quelques heures) et vous rappellera d’aérer en rentrant. Signalez-nous un bébé, une grossesse ou des animaux, nous adaptons le protocole.' },
    { q: 'Quand ne verrai-je plus de cafards ?', a: 'Pas en une nuit. Selon les entomologistes de l’université de Californie, un gel appât met **7 jours ou plus** à réduire nettement la population, et le résultat complet se juge sur plusieurs semaines. Croiser encore quelques blattes au début est même bon signe : elles sortent pour se nourrir de l’appât.' },
    { q: 'Une bombe insecticide peut-elle m’aider en attendant ?', a: 'Elle risque surtout d’aggraver la situation. Le produit fait fuir les blattes plus profondément dans les cloisons ou chez les voisins, et il rend notre gel repoussant pour elles. Si une bombe ou un fumigène a déjà servi, prévenez-nous ([fumigène anti-cafard : ce qu’il faut savoir](/blog/fumigene-anti-cafard)).' },
    { q: 'J’ai essayé un gel du supermarché sans résultat : pourquoi ?', a: 'Trois erreurs reviennent : des gouttes trop grosses, placées loin des refuges, ou voisines d’un aérosol qui les a rendues repoussantes. Il ne touche pas non plus les œufs protégés par l’oothèque. Un technicien pose le gel au bon endroit et le combine avec d’autres méthodes ([pourquoi le gel ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Les cafards présentent-ils un risque pour la santé ?', a: 'Oui, à deux titres. Ils trottent des vide-ordures et des égouts jusqu’aux plans de travail, en semant des souillures. Et leurs crottes et leurs mues dégagent des **allergènes** capables d’aggraver un asthme, chez les enfants surtout. Dans un logement familial, mieux vaut ne pas laisser la colonie grandir.' },
    { q: 'Existe-t-il un traitement sans insecticide ?', a: 'En partie : la **vapeur sèche** tue blattes et oothèques par la chaleur, au contact, dans les joints de carrelage, sous l’évier et autour des appareils. Elle atteint toutefois mal une colonie logée au fond des gaines d’une résidence ; le technicien vous dira alors s’il faut y ajouter un appât ou une pulvérisation localisée.' },
    { q: 'Quelle garantie après votre passage ?', a: 'Douze mois sur les pièces que nous avons traitées. Si des blattes reviennent dans ce délai, un technicien repasse, cherche ce qui a cloché et retraite. De votre côté : aliments fermés, poubelle sortie chaque soir, aucun aérosol sur le gel, et un appel dès les premiers signes.' },
    { q: 'Travaillez-vous aussi dans les communes qui touchent L’Haÿ-les-Roses ?', a: 'Bien sûr, en particulier à [Cachan](/cafards/cachan), [Villejuif](/cafards/villejuif), [Chevilly-Larue](/cafards/chevilly-larue) et [Fresnes](/cafards/fresnes), et partout dans le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Par quel moyen demander un devis cafards à L’Haÿ-les-Roses ?', a: 'Le plus simple est une photo sur WhatsApp : une blatte, quelques crottes ou une capsule d’œufs suffisent. Vous pouvez aussi composer le **07 68 07 72 19**. Vous recevez en retour l’espèce probable et un chiffrage écrit, offert et sans obligation.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    WIKI,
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
      titre: 'Traitement des cafards à L’Haÿ-les-Roses (94240) : 7 points à retenir',
      points: [
        '**Budget** : 120 € TTC au minimum pour un T1 ou un T2 ; maison, grand appartement ou commerce chiffrés gratuitement ([nos prix](/tarifs/cafards)).',
        '**Deux blattes** : la germanique dans les cuisines des résidences, l’orientale dans les caves du fond de vallée.',
        '**Les foyers d’abord** : arrière des appareils, évier, gaines, vide-ordures, siphons de cave.',
        '**Méthodes** : appât en gel, insecticide localisé si la colonie est installée, vapeur quand on veut éviter tout produit.',
        '**Douze mois de garantie** et un rapport écrit pour le gestionnaire ou l’inspection sanitaire.',
        '**En résidence**, vide-ordures, caves et gaines relèvent du bailleur ou du syndic.',
        '**Du lundi au dimanche**, soirées comprises, sans supplément, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Mesures des blattes, contenu d’une oothèque, temps de réaction au gel : nous ne citons que des données publiques et vérifiables (universités, Wikipédia, textes de loi). Pour aller plus loin, lisez [le cafard noir dans la maison](/blog/cafard-noir-maison) et notre page [cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'Les clichés de cuisines publiés plus bas ont été pris à l’issue de nos interventions. Votre insecte ne correspond à aucune des blattes décrites ? Il s’agit peut-être d’un sosie : voyez [ces insectes que l’on prend pour des cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Appât, pulvérisation, vapeur : comment se déroule le traitement des cafards à L’Haÿ-les-Roses ?',
      intro: 'Une cuisine de résidence reliée à ses voisines, la cave d’une maison près de la Bièvre et la réserve d’un commerce du centre appellent chacune une réponse propre. Avant de sortir le moindre produit, le technicien vous dit ce qu’il va faire et pourquoi.',
      items: [
        { t: 'Le gel appât', x: 'Quelques gouttes déposées sur les passages des blattes font le travail : l’insecte s’en nourrit, regagne son abri et y contamine ses voisins. Les spécialistes de l’université de Californie préfèrent nettement les appâts aux pulvérisations.' },
        { t: 'La pulvérisation ciblée', x: 'Réservée aux colonies bien installées et à la blatte orientale : le technicien **Certibiocide** traite les fissures, le bas des murs, les gaines et les traversées de tuyaux, en épargnant toute surface où l’on cuisine. L’appât achève ensuite les rescapées.' },
        { t: 'La vapeur sèche', x: 'Projetée à haute température, elle tue l’insecte et cuit ses œufs à l’endroit visé : joints, arrière de cuisinière, meuble sous évier. Aucun résidu : c’est la solution près des denrées ou pour les familles réticentes aux insecticides.' },
        { t: 'Le colmatage', x: 'Un trou laissé autour d’une conduite, un habillage décollé, une évacuation à sec : tant que ces brèches restent ouvertes, les blattes réempruntent le même itinéraire. Nous les listons et vous montrons comment les condamner.' },
        { t: 'À éviter', x: 'Bombes, fumigènes et recettes maison : les premiers dispersent la colonie, les secondes agissent trop lentement et ne touchent pas les œufs ([remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation vous apporte à L’Haÿ-les-Roses',
      items: [
        { t: 'Un prix connu à l’avance', x: 'Un T1 ou un T2 démarre à 120 € TTC, le reste est chiffré gratuitement d’après photo : le prix annoncé ne bouge pas sur place.' },
        { t: 'L’espèce identifiée', x: 'Avant de traiter, nous déterminons s’il s’agit de l’espèce des cuisines ou de celle des caves : ni les cachettes ni les produits ne sont les mêmes.' },
        { t: 'Une inspection minutieuse', x: 'Caches démontées, gaines éclairées, siphons ouverts : nous allons chercher les nids au fond des recoins, hors de portée des aérosols du commerce.' },
        { t: 'Des produits encadrés', x: 'Nos techniciens ont le **Certibiocide** : ils n’emploient que des formulations autorisées en France, posées là où petites mains et museaux n’ont pas accès.' },
        { t: 'Un compte rendu exploitable', x: 'Vous repartez avec un document qui nomme les pièces traitées, les accès relevés et les conseils donnés, à montrer au bailleur, au syndic ou à un inspecteur.' },
        { t: 'Une équipe proche', x: 'Installés à Saint-Maurice, nous sillonnons la ville de la Bièvre au plateau, et un retour de contrôle s’organise sans peine.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à L’Haÿ-les-Roses : les bons gestes',
      faire: [
        'Mettre **riz, pâtes, sucre et aliments pour animaux** à l’abri dans des contenants fermés.',
        'Essuyer l’**évier** et le plan de travail chaque soir.',
        'Descendre chaque soir un sac **poubelle** noué, plutôt que de le garder au chaud.',
        'Faire couler de l’eau dans les **évacuations** de cave et des pièces délaissées.',
        'Conserver une **image** de l’insecte ou de ses crottes pour le chiffrage.',
      ],
      eviter: [
        'Tout **aérosol** ou **fumigène**, qui repousse les blattes au fond des cloisons.',
        'Lessiver le bas des murs à grande eau **juste avant** notre venue.',
        'Jeter des déchets en vrac dans le **vide-ordures**.',
        'Transporter un **appareil** contaminé d’une pièce à l’autre.',
        'Attendre **l’hiver** : dans un immeuble chauffé, les blattes continuent de se multiplier.',
      ],
      note: 'Des blattes jusque dans la chambre ? Lisez [cafard dans la chambre : que faire ?](/blog/cafard-dans-la-chambre).',
    },
    tarifsIntro: 'À L’Haÿ-les-Roses, le montant se calcule d’après la taille du logement, les pièces concernées, l’espèce rencontrée et le niveau d’infestation. Vous le recevez noir sur blanc avant notre venue.',
    garantie: {
      titre: 'Des cafards de retour à L’Haÿ-les-Roses ? Notre engagement d’un an',
      paras: [
        'Une rechute s’explique toujours, et notre premier travail est d’en trouver l’origine. Dans les grandes résidences, nous cherchons du côté d’un **logement voisin**, d’une gaine ou d’un vide-ordures non traités ; dans une maison, du côté d’oothèques écloses après le passage, d’un siphon asséché ou de nourriture laissée accessible.',
        'La garantie court **douze mois** : au moindre retour dans une pièce traitée, nous repassons, vérifions et recommençons. Lorsque la source se trouve dans un vide-ordures, une cave ou chez un voisin, nous le notons par écrit, ce qui pèse dans la demande de traitement collectif adressée au **bailleur** ou au **syndic**.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et résidences de L’Haÿ-les-Roses : un suivi contre les cafards',
      intro: 'Restaurateur, boulanger ou épicier, vous devez pouvoir prouver, au titre du règlement (CE) 852/2004, que les nuisibles sont maîtrisés dans votre établissement. Nous construisons ce dispositif avec vous et l’entretenons dans la durée.',
      items: [
        { t: 'Restaurants et snacks', x: 'Fourneaux, plonge, chambres froides et réserves traités entre deux services ou après la fermeture, cahier de suivi à jour.' },
        { t: 'Boulangeries et épiceries', x: 'Fours, vitrines et réserves inspectés, livraisons contrôlées, gel dans les zones chaudes et visites régulières.' },
        { t: 'Bailleurs et syndics', x: 'Campagnes par immeuble incluant colonnes de vide-ordures, sous-sols et gaines, avec un bilan pour chaque appartement visité.' },
        { t: 'Bureaux et services publics', x: 'Salles de pause, kitchenettes et locaux techniques traités le soir ou le samedi, sans perturber l’accueil.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : tenir les cafards à distance à L’Haÿ-les-Roses',
      items: [
        { t: 'L’eau', x: 'Sans eau, pas de blatte : traquez les fuites, laissez l’évier sec la nuit et alimentez les évacuations qu’on n’utilise jamais.' },
        { t: 'Les aliments', x: 'Boîtes fermées, gamelles rangées la nuit, grille-pain et dessous de plaques nettoyés.' },
        { t: 'Les passages', x: 'Mastic autour des tuyaux, coffrages refermés, grille fine sur les regards : vous coupez la route aux blattes des voisins et des réseaux.' },
        { t: 'Les déchets', x: 'Sacs fermés, jamais de vrac dans le vide-ordures, poubelle sortie chaque soir.' },
        { t: 'La surveillance', x: 'Deux plaques engluées, l’une sous l’évier, l’autre au dos du frigo : vous repérez une rechute avant qu’elle ne prenne de l’ampleur.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à L’Haÿ-les-Roses (94240) : notre société de désinsectisation intervient rapidement',
      paras: [
        'Blattes qui circulent en pleine journée, cuisine de restaurant à quelques jours d’une inspection sanitaire, logement où dort un nouveau-né : nous considérons ces cas comme des **urgences** et les plaçons en tête de planning, y compris le week-end.',
        'Une photo envoyée sur WhatsApp ou un coup de fil au **07 68 07 72 19**, et vous savez combien et quand. Notre **exterminateur de cafards** arrive avec tout son matériel dans le véhicule, gel, pulvérisateur et appareil à vapeur : pas besoin d’un second rendez-vous pour commencer le traitement.',
      ],
    },
    mairieNote: 'À L’Haÿ-les-Roses, le bon ordre est le suivant : un courrier au **bailleur** ou au **syndic** pour les caves, gaines et vide-ordures infestés, en gardant une copie. Faute de réaction, et si l’hygiène de la résidence se dégrade, les services municipaux peuvent être alertés, la commune étant garante de la salubrité sur son territoire.',
  },
}
export default fiche
