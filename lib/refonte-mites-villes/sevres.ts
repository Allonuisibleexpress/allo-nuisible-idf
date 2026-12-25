// Mites à Sèvres (25/12/2026). Mites alimentaires ET mites des vêtements.
// Faits sur la ville : lib/refonte-punaises.ts, lib/refonte-frelons.ts et lib/refonte-guepes.ts (pages déjà en ligne) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92072', 'Sèvres')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une jolie jarre sans joint, un sachet replié, une boîte à chapeau en carton : dans la ville de la porcelaine, parlons contenants. Les mites entrent dans ce qui a l’air fermé et ne l’est pas. À Sèvres, nous trouvons le récipient, le tiroir ou la housse en cause, puis nous traitons la pièce.',
  societe: {
    titre: 'Société de désinsectisation à Sèvres (92310) : contre les mites, tout se joue au couvercle',
    paras: [
      'Sèvres doit sa renommée à la céramique : la manufacture de porcelaine s’y installe en **1756**, et la commune abrite un musée national consacré à cet art. Le clin d’œil est facile, la leçon est utile. Un beau pot posé sur une étagère protège la farine de la poussière, pas des **mites alimentaires**, si son couvercle repose sans joint. Notre **société de désinsectisation** regarde donc vos récipients avec la même attention que leur contenu.',
      'Le raisonnement vaut aussi pour la chambre. Une housse mal zippée, un coffre dont le bois a joué, un carton entrouvert laissent passer la **mite des vêtements**, dont les larves mangent laine, soie, fourrure, plumes, feutre et cuir. Chez les **22 303 habitants** que l’Insee dénombre sur **3,93 km²**, du bord de Seine aux hauteurs boisées, nous posons partout la même question : est-ce rangé, ou est-ce fermé ?',
      'Le technicien **Certibiocide** part de **Saint-Maurice** et rejoint la rive gauche tous les jours, dimanche compris, sans frais ajoutés pour l’horaire. Il identifie l’insecte, ouvre ce qui doit l’être et choisit le traitement avec vous. Si votre découverte concerne plutôt le lit que le placard, notre page [punaises de lit à Sèvres](/punaises-de-lit/sevres) sera plus adaptée.',
    ],
  },
  chiffres: [
    { valeur: '22 303', texte: 'Sévriens sur 3,93 km², soit 5 679 par km² : à chaque foyer ses bocaux, ses boîtes et ses housses à vérifier.', source: GEO },
    { valeur: '1 600', texte: 'logements neufs étaient prévus par la rénovation du centre lancée en 1961 : des cuisines d’une même époque, aux placards comparables.', source: wiki('Sèvres', 'histoire, rénovation du centre ancien') },
    { valeur: '4 jours', texte: 'à −18 °C pour un petit sac de graines douteux, avant de le verser dans un récipient étanche.', source: UKY_612 },
    { valeur: '2 semaines', texte: 'au moins de congélation, entre −18 et −20 °C, pour un textile placé dans un sac hermétique.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Sèvres : cinq lieux, cinq contenants qui ferment mal',
    intro: 'La commune compte seize quartiers et grimpe de **27 à 171 mètres**. À chaque arrêt de cette promenade, nous avons associé un contenant : celui que le lieu évoque, et que nous examinerions chez vous. Aucun de ces endroits n’est infesté ; ils servent de repères.',
    zones: [
      {
        nom: 'La manufacture : le pot décoratif',
        texte: 'Le bâtiment actuel de la **manufacture nationale**, sur la Grande-Rue, date de **1876**. Il invite à parler des pots de cuisine. Couvercle posé, bec verseur, bouchon de liège fendu : ces récipients décorent sans isoler. Une jeune larve de mite alimentaire n’a besoin que d’un jour minuscule. Gardez le pot pour le plaisir des yeux, et glissez à l’intérieur une boîte à joint. Lors de l’inspection, nous vidons et contrôlons chaque récipient de ce type.',
        photo: photoVille('sevres', 'manufacture-vue.jpg', 'Façade en brique et pierre de la manufacture nationale, Grande-Rue à Sèvres', 'La **manufacture nationale**, sur la Grande-Rue : un pot de porcelaine sans joint décore la cuisine mais n’arrête pas les mites.', 'Coyau', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Manufacture_nationale_de_S%C3%A8vres,_vue_003.jpg'),
      },
      {
        nom: 'La Grande-Rue et l’hôtel de ville : le sachet du marché',
        texte: 'Les commerces et le **marché Saint-Romain** se concentrent sur cet axe. Un sachet en papier transporte très bien des noix ou des lentilles ; il ne les conserve pas à l’abri. Si vous achetez au poids, prévoyez le bocal avant l’achat. Regardez le produit au moment du transvasement : des grains accrochés les uns aux autres ou un voile soyeux doivent vous arrêter. Le lot reste alors dehors, dans un sac noué.',
        photo: photoVille('sevres', 'hotel-de-ville.jpg', 'La façade et l’horloge de l’hôtel de ville de Sèvres', 'L’**hôtel de ville** de Sèvres : des denrées achetées au poids passent du sachet au bocal, sous un regard attentif.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_S%C3%A8vres_(FR92)_-_2023-08-26_-_1.jpg'),
      },
      {
        nom: 'Les hauteurs et la maison des Jardies : le coffre de famille',
        texte: 'La **maison des Jardies**, devenue musée, rappelle le Sèvres des hauteurs et des jardins. Dans une maison ancienne, un coffre à couvertures peut sembler hermétique alors que ses planches se sont écartées. La mite des vêtements s’y glisse, y trouve l’ombre, et ses larves disposent du repas. Nous sortons les textiles un à un, nous inspectons les angles et le dessous, puis nous choisissons entre aspiration et vapeur sèche.',
        photo: photoVille('sevres', 'jardies.jpg', 'La façade aux volets rouges et la treille de la maison des Jardies à Sèvres', 'La **maison des Jardies** : dans une demeure ancienne, un coffre aux planches disjointes ne protège pas la laine des mites.', 'Pierdebeyr', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maison_des_Jardies_Facade_sud.jpg'),
      },
      {
        nom: 'Le square du Souvenir-Français : le placard intégré',
        texte: 'De grands immeubles dominent ce square planté de rhododendrons. En appartement, le contenant principal est le meuble lui-même : caisson de cuisine, dressing, placard d’entrée. Ses portes masquent, elles n’isolent pas. Les perforations des étagères et l’espace derrière le fond accueillent les larves de mite alimentaire prêtes à se transformer. C’est là que se porte le **traitement**, une fois les denrées retirées et triées.',
        photo: photoVille('sevres', 'square-souvenir-francais.jpg', 'Un square planté de rhododendrons devant de grands immeubles à Sèvres', 'Le **square du Souvenir-Français** et ses immeubles : derrière une porte de placard, les fentes du caisson peuvent loger des cocons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Souvenir_Fran%C3%A7ais_-_S%C3%A8vres_(FR92)_-_2025-05-01_-_1.jpg'),
      },
      {
        nom: 'L’île Monsieur : le sac de sport',
        texte: 'La base nautique de l’**île Monsieur** accueille aviron, voile et canoë-kayak. Imaginez un sac de sortie qui contiendrait à la fois un bonnet de laine humide de transpiration et un reste de fruits secs. Oublié plusieurs mois au fond d’un placard, il offrirait un repas à chacune des deux espèces. Ce contenant-là se vide au retour : le textile au lavage, la denrée à la poubelle ou dans un bocal.',
        photo: photoVille('sevres', 'ile-monsieur.jpg', 'La pelouse et le chemin de bois de l’île Monsieur au bord de la Seine à Sèvres', 'L’**île Monsieur**, au bord de la Seine : un sac de sport rangé sans être vidé peut nourrir les deux sortes de mites.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:S%C3%A8vres_parc_nautique_de_l%27%C3%AEle_Monsieur.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Bocal ou penderie ? Reconnaître les mites à Sèvres en quatre images',
    intro: 'Le contenant où vous trouvez l’insecte vous donne la moitié de la réponse. Ces photos donnent l’autre. En cas de doute, une image envoyée sur WhatsApp nous suffit pour un avis gratuit.',
    items: [
      {
        nom: 'Autour des bocaux : l’adulte à deux tons',
        texte: 'La **mite alimentaire** porte une aile claire et grise à l’attache, puis **cuivrée** jusqu’à la pointe. Vous la verrez sur la porte du placard ou contre un mur, à proximité des provisions. Elle cherche un accès pour sa ponte. Un couvercle vissé lui oppose une limite ; un sachet pincé lui laisse une entrée.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : lorsqu’elle se pose près de vos bocaux, vérifiez les couvercles un par un.' },
      },
      {
        nom: 'Au fond d’une boîte : le spécimen oublié',
        texte: 'Un papillon mort à l’intérieur d’un récipient est un aveu : la denrée était déjà atteinte au moment d’être enfermée. Le bocal a joué son rôle à l’envers, en gardant l’insecte avec la nourriture. Cherchez des fils, des amas et une larve d’un blanc douteux ou rosé, puis jetez le contenu et lavez le récipient.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : retrouvée dans une boîte fermée, elle montre que l’aliment était contaminé avant d’être rangé.' },
      },
      {
        nom: 'Dans les plis : la mite aux reflets d’or',
        texte: 'Avec ses **7 à 10 mm** et son doré sans tache, la **mite des vêtements** ne cherche ni la lampe ni la cuisine. Elle rejoint l’obscurité d’une housse ouverte ou d’un tiroir de lainages. L’adulte ne se nourrit pas. Il se contente de déposer **40 à 50 œufs** au bon endroit, et ce bon endroit est votre pull.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et sans dessin : une housse entrouverte lui convient très bien.' },
      },
      {
        nom: 'Sur le tissu : l’étui de soie et la fibre coupée',
        texte: 'La larve crème, longue au plus de **1,3 cm** environ, fabrique son propre abri : un tube ou une nappe de soie, garni de débris. Autour, la laine est tondue ou percée et des grains de la teinte du tissu s’accumulent. Si vous trouvez des dépouilles velues sans aucun fil, orientez-vous vers l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de larves** sur une laine claire : le coffre ou la housse qui contenait ce tissu doit être inspecté aussi.' },
      },
    ],
  },
  local: {
    titre: 'Rangé n’est pas fermé : comment les mites profitent de nos boîtes à Sèvres',
    paras: [
      '**Le faux fermé.** Un sachet roulé, une pince, un élastique, un carton d’origine : quatre gestes d’ordre, aucune barrière. Les produits visés par la mite alimentaire sont pourtant ceux que l’on garde ainsi, comme la farine, la semoule, les fruits secs, le chocolat, le thé ou les épices. Un placard bien aligné peut donc abriter une infestation, et un placard en désordre rempli de bocaux à joint y échapper.',
      '**Le trop bien fermé.** L’erreur inverse existe. Verser une farine déjà contaminée dans un récipient hermétique n’élimine rien : les œufs éclosent à l’intérieur. L’insecte est contenu, ce qui protège les voisins de rayon, mais l’aliment est perdu. Regardez donc avant de transvaser, et ne mélangez jamais un reste ancien avec un paquet neuf. Une denrée douteuse reste seule jusqu’à ce que vous ayez tranché.',
      '**Le contenant oublié.** Selon l’université du Kentucky, une écharpe ou un chapeau laissé de côté suffit à entretenir la mite des vêtements. Une boîte à chapeau, une valise, un sac de voyage remplissent exactement cette fonction. Leur point commun : on sait qu’ils existent, on ne sait plus ce qu’ils contiennent. Une étiquette datée rend service, à condition d’ouvrir la boîte quand la date est passée.',
      '**Le contenant bâti.** Un logement est lui aussi une boîte pleine d’interstices. À Sèvres, des maisons de coteau côtoient des ensembles issus de la rénovation engagée en **1961**. Dans les unes comme dans les autres, les larves de mite alimentaire quittent la nourriture une fois repues et gagnent le haut des murs. Changer tous vos bocaux ne les délogera pas de là : c’est l’objet de notre traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Sèvres (92310) : ouvrir, vider, soigner, refermer',
    etapes: [
      { t: 'Ouvrir', x: 'D’abord le dossier : vous nous montrez l’insecte et l’endroit où il se trouvait. Nous annonçons un prix, **dès 120 € TTC** pour une cuisine ou une penderie, ou préparons un devis gratuit si le logement entier est touché ([nos prix contre les mites](/tarifs/mites)). Puis, sur place, chaque boîte, chaque tiroir, chaque housse est ouvert.' },
      { t: 'Vider', x: 'Les denrées tissées de soie partent dans un sac clos. Les lainages atteints sont séparés des pièces saines. Ce tri se fait avec vous, objet par objet, et fait apparaître la source : un paquet, un tapis, un coussin de plumes. Tant qu’elle reste en place, aucun produit ne sert à grand-chose.' },
      { t: 'Soigner', x: 'Le contenant vide est aspiré, trous et rainures compris, puis passé à la **vapeur sèche** si sa matière l’accepte. Pour les textiles délicats, le froid. Pour des larves dispersées dans la pièce, un **insecticide** déposé dans les fentes, sans contact avec la nourriture, les habits ou la literie.' },
      { t: 'Refermer', x: 'Nous convenons de ce qui retourne au placard et dans quel récipient. Des **pièges à phéromones** contrôlent la suite en attirant les mâles. L’ensemble est couvert par une garantie d’un an, avec un nouveau passage si besoin, et une attestation peut être établie.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Sèvres (92310) : cinq boîtes à ouvrir, cinq situations types',
    cas: [
      { t: 'La jarre à farine', x: 'Belle, lourde, toujours sur le plan de travail. Imaginons que l’on y ajoute de la farine sans jamais atteindre le fond : la couche du dessous vieillit et peut nourrir des larves. La jarre est vidée et lavée, puis le traitement porte sur le meuble voisin et l’angle du plafond.' },
      { t: 'La boîte à chapeau', x: 'Un feutre, un peu de papier de soie, un couvercle en carton. Dans ce cas type, le bord du chapeau est râpé et un étui soyeux adhère à la doublure. L’objet est isolé puis orienté vers le froid, tandis que nous cherchons si l’étagère porte d’autres traces.' },
      { t: 'La boîte de thé offerte', x: 'Décorative, jamais entamée, posée près des tisanes. On peut supposer qu’elle soit la source de papillons que l’on attribuait à la farine. Thé et épices comptent en effet parmi les denrées touchées. Nous l’ouvrons au lieu de l’écarter d’office.' },
      { t: 'La valise de lainages', x: 'Elle sert de rangement d’appoint sous un lit. Ses fermetures à glissière laissent un passage aux extrémités. Si une couverture y est mitée, tout le contenu suit le même chemin : lavage à chaud, nettoyage à sec ou congélation, et la valise elle-même est aspirée.' },
      { t: 'Le bac d’une boutique', x: 'Un commerce fictif vend des fruits secs dans des bacs transparents. Des fils se forment contre la paroi. Le lot est retiré, le bac vidé jusqu’aux charnières, la réserve inspectée. Le traitement des fissures a lieu après la fermeture, sans produit au contact des marchandises.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location à Sèvres : le contenu au locataire, le bâti au propriétaire ?',
    paras: [
      'L’image résume assez bien l’usage. Vos provisions, vos vêtements et vos tapis sont votre **contenu** : s’ils ont introduit les mites, la dépense vous revient en général. Peu importe que la cuisine soit équipée par le bailleur, ce n’est pas elle qui a apporté le paquet.',
      'Le **bâti**, lui, doit vous être remis en bon état. D’après l’article 6 de la loi du 6 juillet 1989, le bailleur délivre un logement exempt d’infestation d’espèces nuisibles et parasites. Un logement envahi par des animaux nuisibles ne répond pas non plus à la définition du **logement décent** rappelée par service-public.fr. Des cocons dans un caisson dès votre arrivée : photo, date, courrier.',
      'Reste le bâti **partagé** : local de rangement collectif, grenier commun, conduit. Le **syndic** ou le bailleur de l’immeuble en a la charge, et la désinsectisation des parties communes fait partie des dépenses récupérables sur les locataires. Pour aller plus loin, voyez [la répartition des frais entre locataire, bailleur et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Un pot en porcelaine de Sèvres protège-t-il la farine des mites ?', a: 'La matière n’est pas en cause, la fermeture l’est. Un couvercle simplement posé laisse un interstice. Placez la farine dans une boîte à joint, que vous pouvez glisser dans le pot si ses dimensions le permettent.' },
    { q: 'Quel récipient choisir contre les mites alimentaires ?', a: 'Du verre ou un plastique rigide épais, avec un couvercle à joint qui se serre. Les papiers, cartons et films fins ne constituent pas une barrière. Le récipient n’a d’intérêt que si l’aliment y entre sain.' },
    { q: 'J’ai trouvé des larves dans un bocal bien fermé : comment est-ce possible ?', a: 'L’aliment contenait probablement déjà des œufs lors du transvasement. Selon les conditions, ils éclosent en 2 à 14 jours. Jetez le contenu, lavez le bocal et surveillez les denrées achetées en même temps.' },
    { q: 'Quel est le tarif d’une intervention contre les mites à Sèvres ?', a: 'Le traitement d’une pièce commence à **120 € TTC**. Pour une maison, plusieurs pièces ou un commerce, nous établissons un devis gratuit. Les critères sont expliqués sur la page [tarifs du traitement des mites](/tarifs/mites).' },
    { q: 'J’achète au poids sur le marché Saint-Romain : quelles précautions prendre ?', a: 'Les mêmes que pour un paquet de supermarché. Observez le produit à la lumière en le versant, puis fermez-le dans un récipient étanche. Un achat au poids n’est pas suspect en soi ; c’est le séjour prolongé dans un sachet ouvert qui expose.' },
    { q: 'Ma maison des hauteurs de Sèvres a un coffre en bois plein de couvertures : est-il sûr ?', a: 'Seulement si les textiles y entrent propres et sont eux-mêmes sous housse close. Un bois ancien peut laisser des jours. Sortez les couvertures, regardez les plis et les angles, et aspirez le coffre avant de les remettre.' },
    { q: 'J’habite un immeuble du centre de Sèvres : les mites peuvent-elles passer par les placards ?', a: 'La mite alimentaire vole et peut emprunter une porte, une fenêtre ou une gaine. Avant d’y penser, ouvrez chaque récipient de votre cuisine. Si tout est sain, le gestionnaire peut demander un contrôle des logements voisins.' },
    { q: 'Nos sacs d’aviron restent au placard tout l’hiver : que vérifier ?', a: 'Les poches, d’abord, pour les restes de fruits secs. Ensuite les bonnets, gants et sous-couches en laine : portés puis oubliés, ils retiennent la transpiration qui attire les larves. Lavez, séchez, et rangez le sac vide.' },
    { q: 'Une housse de vêtement ordinaire empêche-t-elle les mites d’entrer ?', a: 'Si elle ferme entièrement et que le lainage est propre, elle fait obstacle. Une housse percée pour le cintre, ouverte en bas ou mal zippée protège surtout de la poussière. Vérifiez aussi que vous n’enfermez pas une larve avec le manteau.' },
    { q: 'Peut-on congeler directement une boîte de graines ou de noix ?', a: 'Pour un petit sac de graines, l’université du Kentucky indique **4 jours à −18 °C**. Pour un gros volume, demandez-nous conseil avant de le garder. Ce geste concerne un produit douteux ; un produit visiblement tissé de soie se jette.' },
    { q: 'Comment emballer un pull avant de le mettre au congélateur ?', a: 'Dans un sac étanche, bien fermé, pour deux semaines au minimum entre −18 et −20 °C. Laissez-le revenir à la température de la pièce sans ouvrir le sac. Le pull peut ensuite être brossé, inspecté et rangé.' },
    { q: 'Faut-il jeter les boîtes en carton après des mites ?', a: 'Celles qui contenaient la denrée ou le lainage atteint, oui, c’est le plus simple. Leurs rabats peuvent retenir des cocons. Un carton sain et vide se garde, mais il ne remplacera jamais une boîte rigide à joint pour un aliment ouvert.' },
    { q: 'Mes bocaux sont tous hermétiques et des papillons volent encore : où chercher ?', a: 'Hors des bocaux. Croquettes, décorations en épis, sachet tombé derrière un tiroir, café ouvert. Pensez également aux larves déjà parties vers le plafond ou les perforations du meuble, qui donneront des adultes sans plus rien manger.' },
    { q: 'Les mites abîment-elles la porcelaine, le bois ou le papier de mes boîtes ?', a: 'Ce n’est pas leur nourriture. Les larves de cuisine visent les denrées sèches, celles de la penderie les matières animales. En revanche, une boîte garnie de feutre ou doublée de soie peut intéresser la mite des vêtements.' },
    { q: 'Un sachet parfumé dans un tiroir éloigne-t-il les mites ?', a: 'N’y comptez pas pour régler une infestation. Même un placard en cèdre est rarement efficace selon l’université du Kentucky. Un tiroir vidé, aspiré, rempli de lainages propres et refermé correctement vaut mieux qu’une odeur.' },
    { q: 'Les vieilles boules antimites trouvées dans une malle sont-elles utilisables ?', a: 'Non, ne les remettez pas en service. Le paradichlorobenzène qu’elles peuvent contenir est interdit comme biocide dans l’Union européenne depuis **2008**. Écartez-les de vos textiles et demandez-nous un avis sur les lainages qui les accompagnaient.' },
    { q: 'Quelqu’un peut-il tomber malade à cause de mites dans un placard ?', a: 'Elles ne piquent pas et aucune maladie ne leur est connue. Une allergie à la mite des vêtements est possible. Par hygiène, un aliment souillé de soie ou de crottes ne se consomme pas, même tamisé.' },
    { q: 'Mes lainages sont troués mais je ne vois aucune soie : qu’en conclure ?', a: 'Il peut s’agir d’un anthrène, dont la larve velue abandonne ses mues dans les mêmes tiroirs. Comparez avec [notre article sur l’anthrène](/blog/anthrenes-origine-traitement). Nous confirmons l’espèce avant tout traitement, car les cachettes diffèrent.' },
    { q: 'Assurez-vous les interventions dans les communes autour de Sèvres ?', a: 'Oui : [Boulogne-Billancourt](/mites/boulogne-billancourt) de l’autre côté du pont, [Meudon](/mites/meudon), [Chaville](/mites/chaville), [Ville-d’Avray](/mites/ville-d-avray) et [Saint-Cloud](/mites/saint-cloud). Les autres villes se trouvent sur la page [désinsectisation des mites](/services/mites).' },
    { q: 'Comment prendre rendez-vous à Sèvres, et que préparer ?', a: 'Appelez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp, avec une photo de l’insecte et une autre du contenant. Laissez l’ensemble tel quel si possible. Nous donnons le prix avant de fixer la visite.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Sèvres', 'manufacture, musée, quartiers, relief, Grande-Rue, île Monsieur, rénovation du centre'),
    UKY_612,
    UKY_609,
    EH_FROID,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    WIKI_TINEOLA,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Sèvres (92310) : sept règles de fermeture',
      points: [
        '**Regarder avant de fermer** : un bocal étanche garde aussi les œufs qu’on y verse.',
        '**Remplacer les pinces** par des couvercles à joint pour toute denrée sèche ouverte.',
        '**Laver avant la housse** : un lainage sale attire les larves, même bien rangé.',
        '**Vider les contenants dormants** : valise, boîte à chapeau, sac de sport.',
        '**Traiter le meuble**, pas seulement son contenu : les cocons logent dans les fentes.',
        '**Connaître le prix** : dès 120 € TTC pour une pièce ([grille complète](/tarifs/mites)).',
        '**Appeler sans attendre** en cas d’**urgence** : 7j/7, garantie d’un an.',
      ],
    },
    barometre: 'Durées de congélation, tailles et œufs : tout est sourcé en fin de page. Côté cuisine, notre article sur [les mites alimentaires et leur origine](/blog/mites-alimentaires-cuisine) complète ces conseils de rangement.',
    interventionNote: 'Un insecte dans une boîte, sans aile ni soie ? Ce n’est peut-être pas une mite. L’outil [identifier un nuisible](/identifier-nuisible) vous aide à vérifier avant de jeter.',
    methodes: {
      titre: 'Boîte, coffre, tiroir, dressing : quel traitement anti-mites pour quel contenant à Sèvres ?',
      intro: 'Une paroi lisse se nettoie vite, un bois fendu demande plus de soin, un tissu ne tolère pas tout. Nous partons de la matière à soigner pour choisir la technique.',
      items: [
        { t: 'Caisson et étagères : l’aspiration', x: 'Perforations, rails, chants décollés : l’embout étroit en retire les cocons. L’opération ouvre chaque traitement et se termine par l’évacuation du sac.' },
        { t: 'Joints et tapis : la vapeur sèche', x: 'Une chaleur dirigée, peu d’eau, aucun résidu de produit. Nous l’utilisons sur les assemblages et les textiles solides, et la gardons loin des vernis ou des colles qui la craignent.' },
        { t: 'Soie, fourrure, feutre : le froid', x: 'L’objet entre au congélateur dans son sac étanche et y reste quinze jours au moins. Rien n’est frotté ni chauffé, un avantage pour une pièce ancienne.' },
        { t: 'Fissures du mur : l’insecticide', x: 'Un usage professionnel, localisé, décidé lorsque des larves se sont réfugiées hors de portée. L’intérieur des boîtes alimentaires n’est jamais traité de cette façon.' },
        { t: 'Vue d’ensemble : le piège à phéromones', x: 'Posé près du meuble, il renseigne sur l’activité des mâles. Il n’arrête pas les femelles, donc son contenu se lit comme un indicateur et rien d’autre.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous confier l’élimination de vos mites à Sèvres',
      items: [
        { t: 'Un œil sur les détails', x: 'Un couvercle voilé, une fermeture à glissière usée, une rainure : ces petites failles expliquent de grandes invasions.' },
        { t: 'Le respect des objets', x: 'Coffre ancien, tapis, chapeau : la méthode s’adapte à la matière, et nous vous prévenons avant le traitement si une pièce ne peut pas être sauvée.' },
        { t: 'Un tarif posé dès le départ', x: 'Vous connaissez le prix avant la visite. Il ne varie pas selon que nous venions un mardi ou un dimanche.' },
        { t: 'Une qualification vérifiable', x: 'Le technicien détient le Certibiocide, nécessaire pour employer les produits réservés aux professionnels.' },
        { t: 'De la discrétion', x: 'Sur demande, un véhicule banalisé se gare devant chez vous. Vos voisins n’ont aucune raison de le remarquer.' },
        { t: 'Un suivi d’un an', x: 'La garantie accompagne le traitement, et l’attestation rejoint vos papiers de location ou de copropriété.' },
      ],
    },
    attente: {
      titre: 'Avant la visite à Sèvres : que fermer, que laisser ouvert ?',
      faire: [
        'Enfermer le **paquet suspect** dans un sac noué, puis le sortir du logement.',
        'Transvaser les denrées **saines** après les avoir examinées à la lumière.',
        'Prendre en photo la **boîte** et l’insecte, l’un près de l’autre.',
        'Glisser chaque lainage troué dans un **sac séparé**.',
        'Dresser la liste des **contenants** que vous n’avez pas ouverts cette année.',
      ],
      eviter: [
        'Verser une farine douteuse dans un **bocal propre**.',
        'Mélanger l’**ancien et le neuf** pour finir un paquet.',
        'Vaporiser un insecticide **dans une boîte** ou une jarre.',
        'Refermer une **malle** infestée en espérant que les larves s’épuisent.',
        'Racheter toutes vos boîtes **avant** que le meuble soit traité.',
      ],
      note: 'La source semble se trouver du côté des vêtements ? Notre guide [mites des vêtements : d’où elles viennent, comment les traiter](/blog/mites-vetements-origine-traitement-prevention) détaille les cachettes de la chambre.',
    },
    tarifsIntro: 'Le prix d’un traitement contre les mites à Sèvres ne dépend pas du nombre de bocaux, mais de l’espèce, de la surface et des matières à protéger. Décrivez-nous le meuble touché, nous vous répondons avec un chiffre ou un devis.',
    garantie: {
      titre: 'Garantie d’un an à Sèvres : si les mites passent encore le couvercle',
      paras: [
        'Le traitement s’accompagne d’une **garantie de douze mois**. Des larves récentes, un nouveau trou, des pièges qui se remplissent : vous nous alertez, nous revenons examiner la pièce et nous traitons une seconde fois si besoin. Gardez l’objet ou l’aliment concerné dans un sac, il nous servira de point de départ.',
        'De votre côté, l’accord est simple : denrées en récipients à joint, lainages propres dans des housses closes, contenants dormants ouverts de temps à autre. Dans les premiers temps, un adulte peut encore quitter un cocon ancien. Un cas isolé ne remet pas le résultat en question.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants, lieux culturels de Sèvres : les mites et vos contenants professionnels',
      intro: 'Bacs, silos, caisses, portants : plus le volume est grand, plus le fond est difficile à voir. Nous intervenons chez les [professionnels](/professionnels) après devis, à l’heure qui gêne le moins votre activité.',
      items: [
        { t: 'Épiceries et vente au poids', x: 'Un bac se vide jusqu’à la dernière graine avant d’être rempli. Nous contrôlons les charnières, les trappes et la réserve, puis nous aidons à isoler les lots atteints.' },
        { t: 'Restaurants et fournils', x: 'Les roulettes d’un bac à farine et le dessous d’une palette retiennent des miettes. Les exigences du règlement (CE) n° 852/2004 passent par la maîtrise de ces recoins ; une attestation peut être versée à votre dossier d’hygiène.' },
        { t: 'Collections, réserves, costumes', x: 'Laine, feutre, plumes et cuir se conservent dans des boîtes que l’on ouvre peu. L’inspection porte sur la boîte autant que sur l’objet, et le froid est privilégié pour les pièces fragiles.' },
        { t: 'Chambres d’hôtes et meublés', x: 'Le coffre à couvertures est commun à tous les séjours. Nous l’examinons avec les tapis et les coussins, et nous traitons avant l’arrivée suivante si des traces apparaissent.' },
      ],
    },
    prevention: {
      titre: 'Bien fermer après le passage : cinq habitudes contre les mites pour un foyer sévrien',
      items: [
        { t: 'Le contrôle au transvasement', x: 'Versez lentement, à la lumière. Quelques secondes suffisent pour voir un fil, un amas, une larve, et garder le bocal sain.' },
        { t: 'Le bocal vidé jusqu’au fond', x: 'On termine, on lave, on sèche, on remplit. Compléter sans fin crée une couche ancienne que personne ne regarde.' },
        { t: 'La housse après le lavage', x: 'Jamais avant. Un col porté une fois mérite un nettoyage, puis une fermeture complète, du haut du cintre jusqu’à l’ourlet.' },
        { t: 'L’étiquette avec une date', x: 'Sur la boîte à chapeau comme sur la valise. Si la date a plus d’un an, ouvrez, dépliez, aspirez.' },
        { t: 'Le meuble vide une fois l’an', x: 'Retirez les boîtes pour voir les étagères. Un passage d’aspirateur dans les perforations rend au placard son rôle de contenant.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Sèvres (92310) : un sac fermé, puis un appel',
      paras: [
        'Des larves dans une boîte servie à table, un vêtement de cérémonie percé, un bac de magasin contaminé avant l’ouverture : isolez l’objet dans un sac, éloignez le reste, puis appelez. Une **urgence** se gère mieux quand la source ne circule plus dans la maison.',
        'Notre ligne, le **07 68 07 72 19**, est ouverte chaque jour de la semaine. L’**exterminateur de mites** vous dit si le contenu peut être gardé, annonce le prix du traitement et organise son déplacement vers Sèvres.',
      ],
    },
    mairieNote: 'Un bocal ou une armoire infestés ne concernent pas la **mairie de Sèvres**. Locataire, voyez votre bailleur ; copropriétaire, votre syndic si une partie commune est touchée. Le service d’hygiène peut être alerté pour un logement insalubre dont l’état affecte l’entourage.',
  },
}

export default fiche
