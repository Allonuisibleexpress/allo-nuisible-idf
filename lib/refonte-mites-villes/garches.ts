// Mites à Garches (25/12/2026). Angle : les bonnes questions à poser à celui qui vient traiter. La page donne au lecteur la grille pour juger une intervention contre les mites, la nôtre comprise.
// Pas de dossier dératisation : faits repris des pages déjà en ligne (lib/refonte-punaises.ts, refonte-guepes.ts, refonte-frelons.ts, refonte-diogene.ts ; Insee et Wikipédia) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92033', 'Garches')
const INSEE = { label: 'Insee, dossier complet, Garches (92033) : logements par période d’achèvement, taille et ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92033' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Quel insecte ? Où se nourrit-il ? Que ferez-vous de mes pulls, de ma farine, de mon tapis ? Avant de confier vos mites à une entreprise, à Garches comme ailleurs, posez ces questions. Voici ce qu’une réponse sérieuse doit contenir, et ce que nous répondons, nous, avant de commencer.',
  societe: {
    titre: 'Quelle société de désinsectisation contre les mites à Garches (92380) ? Commencez par l’interroger',
    paras: [
      'Un devis de deux lignes ne dit pas grand-chose. Demandez d’abord **le nom de l’insecte**. La mite alimentaire se nourrit de denrées sèches et se traite dans la cuisine. La mite des vêtements ronge la laine, la soie, la fourrure et les plumes, et se cherche dans les penderies, sous les tapis, parfois sous le toit. Une **société de désinsectisation** qui propose le même traitement pour les deux n’a pas encore regardé.',
      'Demandez ensuite **comment elle trouvera la source**. À Garches, **17 743 habitants** se partagent **2,72 km²** (Insee), entre résidences des années 1960 à 1980 et pavillons de lotissement. Dans un trois-pièces, la recherche tient dans deux placards ; dans une maison de six pièces, elle passe aussi par la cave, les combles et la chambre que l’on n’ouvre plus. La durée de la visite devrait refléter cette différence.',
      'Demandez enfin **qui se déplace**. Chez nous, un technicien **Certibiocide** venu de Saint-Maurice, tous les jours de la semaine, soir et dimanche au tarif habituel. Et si vos boutons au réveil vous inquiètent plus que vos trous de pull, orientez-vous vers la page [punaises de lit à Garches](/punaises-de-lit/garches) : aucune mite ne pique.',
    ],
  },
  chiffres: [
    { valeur: '6,1 pièces', texte: 'dans la maison garchoise moyenne, 3,1 dans l’appartement : demandez toujours si la visite couvre toutes les pièces, ou une seule.', source: INSEE },
    { valeur: '6 521', texte: 'habitants par km² à Garches (17 743 personnes sur 2,72 km²) : en immeuble, la question du voisin mérite d’être posée.', source: GEO },
    { valeur: '4 jours', texte: 'au congélateur à −18 °C pour un petit sac de graines suspect, d’après l’université du Kentucky.', source: UKY_612 },
    { valeur: '2 semaines', texte: 'au moins entre −18 et −20 °C pour un textile : si l’on vous parle d’une seule nuit, demandez sur quelle source.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Garches : la question à poser selon votre quartier',
    intro: 'L’Insee distingue huit secteurs, parmi lesquels Buzenval, La Verboise, Les Bures, Côte Saint-Louis, Mairie, Petit Garches et Porte-Jaune. Un pavillon et une résidence n’appellent pas le même interrogatoire. Cinq lieux, cinq questions.',
    zones: [
      {
        nom: 'Le centre et la place Saint-Louis : « contrôlez-vous mes achats ? »',
        texte: 'La place **Saint-Louis** voit se monter et se démonter des étals, devant des immeubles à arcades. Fruits secs, épices, légumineuses : une denrée peut être contaminée avant l’achat, au détail comme en paquet scellé. La bonne réponse de votre technicien ? Il ouvre tout ce qui est sec, y compris ce qui n’a jamais servi, et vous rend ce qui est sain. Méfiez-vous de qui voudrait tout jeter sans regarder.',
        photo: photoVille('garches', 'place-saint-louis.jpg', 'Des structures de marché démontées sur une place de Garches, devant des immeubles à balcons', 'La **place Saint-Louis** après le marché : une fois chez vous, les fruits secs vont du sachet au bocal.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Saint_Louis_-_Garches_(FR92)_-_2023-09-02_-_1.jpg'),
      },
      {
        nom: 'Les lotissements : « monterez-vous sous le toit ? »',
        texte: 'De **1875 à 1925**, les lotissements se multiplient à Garches (Wikipédia). **381 maisons** habitées à l’année sont antérieures à 1919 et **343** datent de l’entre-deux-guerres (Insee, 2023). Sous leurs tuiles, un nid d’oiseau délaissé offre des plumes aux larves de la mite des vêtements. Une inspection sans combles, dans ces maisons, laisse une hypothèse de côté. Demandez que les combles figurent au programme, si l’accès est praticable.',
        photo: photoVille('garches', 'rue-des-vergers.jpg', 'Une villa à tuiles rouges derrière une haie de lierre et un portail sombre, rue des Vergers à Garches', 'La **rue des Vergers** : devant une toiture ancienne, la question des combles et des vieux nids se pose dès le devis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Vergers_-_Garches_(FR92)_-_2023-09-02_-_1.jpg'),
      },
      {
        nom: 'La gare et ses rues : « que faites-vous d’un logement qui vient de changer d’occupant ? »',
        texte: 'La gare de **Garches - Marnes-la-Coquette** date de l’arrivée du train, en **1884**. Un deux-pièces repris près de la ligne L peut cacher les cocons du prédécesseur dans les trous de ses étagères. Un professionnel attentif commence alors par le meuble vide : c’est le moment où chaque fente est accessible. S’il vous demande de tout ranger avant sa venue, faites-lui répéter.',
        photo: photoVille('garches', 'gare-carte.jpg', 'Carte postale ancienne de la gare de Garches et de son parvis', 'La **gare de Garches** autrefois : lors d’un emménagement, on inspecte la cuisine avant de déballer les provisions.', 'Département des Hauts-de-Seine, données ouvertes', 'Licence Ouverte', 'https://commons.wikimedia.org/wiki/File:Carte_postale_-_Garches_-_La_Gare_-_9FI-GAR_66.jpg'),
      },
      {
        nom: 'Le quartier de l’hôpital : « quelle méthode pour une personne fragile ? »',
        texte: 'Le sud de la ville s’organise autour de son **hôpital**, réputé pour la rééducation, bâti de **1932 à 1936** derrière un ancien hospice. Si vous accueillez un convalescent, un nourrisson ou une personne allergique, dites-le avant le rendez-vous. La réponse attendue tient en trois mots : **aspiration, vapeur, froid** d’abord. L’insecticide ne vient qu’en complément, dans les fentes, avec un temps d’absence expliqué.',
        photo: photoVille('garches', 'hopital.jpg', 'Les arcades blanches d’un ancien hospice et une pelouse ronde, devant l’hôpital de Garches', 'L’**hôpital de Garches** et ses arcades : une personne fragile au domicile change l’ordre des méthodes, pas leur sérieux.', 'Benjism89', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Garches_-_H%C3%B4pital_Raymond_Poincar%C3%A9.jpg'),
      },
      {
        nom: 'Buzenval et l’hippodrome : « regardez-vous le garage ? »',
        texte: 'Au nord, le quartier de **Buzenval** approche les golfs et l’**hippodrome de Saint-Cloud** ; une cité de l’après-guerre y réunit une vingtaine de maisons sur deux hectares (Wikipédia). Dans un garage, un sac de **croquettes** ou de graines entamé suffit à alimenter la cuisine en papillons. Si la réponse à votre question est « nous ne traitons que la pièce où vous les voyez », insistez : la source peut se trouver derrière une autre porte.',
        photo: photoVille('garches', 'hippodrome.jpg', 'La piste en herbe et la tribune de l’hippodrome de Saint-Cloud, en bordure de Garches', 'L’**hippodrome**, aux portes de Buzenval : dans les maisons du secteur, le garage fait partie de l’inspection.', 'senchou', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Saint-Cloud_Racecourse_001.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Première question à Garches : « de quelle mite parlez-vous ? »',
    intro: 'Exigez une réponse en montrant l’insecte. Voici de quoi vérifier par vous-même l’identification que l’on vous donne, y compris la nôtre.',
    items: [
      {
        nom: '« C’est une mite alimentaire » : à quoi le vérifier',
        texte: 'L’aile doit montrer deux zones : **gris clair** vers la tête, **cuivrée** ensuite. Le lieu doit concorder : cuisine, cellier, pièce où l’on garde des croquettes. Si l’on vous annonce une mite alimentaire dans une penderie sans la moindre denrée, demandez une explication. Elle a peut-être volé jusque-là, mais elle ne s’y nourrit pas.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : l’aile à deux zones est le critère à contrôler sur votre propre photo.' },
      },
      {
        nom: '« Elle est morte, c’est fini » : pas si vite',
        texte: 'Un adulte mort a pu pondre avant. La femelle laisse **100 à 300 œufs**, et tuer les papillons ne règle rien, rappelle l’université du Kentucky. La vraie preuve se cherche dans les paquets : fils de soie, grains agglomérés, larves **blanchâtres à rosées**. Un diagnostic honnête s’appuie sur eux, non sur un cadavre.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** ne prouve pas la fin du problème : demandez à voir la denrée en cause.' },
      },
      {
        nom: '« C’est une mite des vêtements » : les signes concordants',
        texte: 'Papillon **doré**, uni, de **7 à 10 mm**, qui se sauve quand on allume. L’adulte ne mange pas ; la larve, **blanc crème**, atteint au plus 1,3 cm. Le technicien doit pouvoir vous montrer au moins un indice sur place : tube de soie, crottes teintées, bord de tapis dégarni. Le vol seul ne suffit pas à localiser un foyer.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et unie : demandez où se trouvent les larves, pas seulement l’adulte.' },
      },
      {
        nom: '« Ces trous viennent des mites » : la contre-question',
        texte: 'Répondez : « où est la soie ? » Les larves de mite laissent des fils ou des fourreaux, et des **crottes assorties au tissu**. Des mues velues sans soie orientent vers l’**anthrène**. Les cols, les revers et les coutures sont atteints en premier, surtout si le vêtement a été rangé sans lavage après avoir été porté.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage abîmé** : soie, grains colorés, fibres rasées, trois preuves à réclamer avant tout traitement.' },
      },
    ],
  },
  local: {
    titre: 'Garches : les questions que votre logement pose à un spécialiste des mites',
    paras: [
      '**« Mon immeuble a cinquante ans, cela change-t-il quelque chose ? »** À Garches, **35,2 %** des résidences principales datent de 1971 à 1990 et **32,2 %** de 1946 à 1970 (Insee, 2023). L’âge des murs n’attire pas les mites. Ce qui compte, c’est le mobilier intégré que l’on n’a jamais démonté : caissons vissés, plinthes de cuisine, placards d’entrée. Votre interlocuteur doit savoir dire comment il compte atteindre ces volumes.',
      '**« Nous habitons ici depuis longtemps, par où commencerez-vous ? »** Un ménage garchois sur deux occupe son logement depuis dix ans au moins, et **16,9 %** depuis trente ans ou plus (Insee, 2023). Dans une telle maison, la source peut être un objet sans histoire : chapeau, écharpe, couverture de laine, tapis descendu à la cave. Nous commençons par ce qui n’a pas bougé, puis nous revenons vers ce qui sert.',
      '**« Pourquoi en ai-je en plein hiver ? »** Parce que la mite alimentaire se règle sur votre thermostat et non sur le jardin. Avec environ **20 °C**, elle donne des papillons toute l’année. Les larves de la mite des vêtements, elles, profitent d’une chaleur proche de **28 °C**, comme celle que l’on trouve derrière un radiateur. Votre technicien devrait donc s’intéresser aux endroits tièdes avant de choisir un traitement.',
      '**« Les espaces verts y sont-ils pour quelque chose ? »** La ville touche le domaine de Saint-Cloud, des golfs et la forêt de la Malmaison. Des papillons de plein air entrent donc parfois par les fenêtres, sans aucun intérêt pour vos placards. Demandez une identification avant de payer un traitement. À l’inverse, un nid vide ou un sac de graines dans l’abri relie bel et bien le jardin à la maison.',
    ],
  },
  intervention: {
    titre: 'Ce que doit comprendre un traitement anti-mites à Garches (92380)',
    etapes: [
      { t: 'Une identification écrite', x: 'L’espèce doit figurer sur le devis. Nous la donnons à partir de vos photos, avec un prix : **à partir de 120 € TTC** pour une pièce, et un devis gratuit pour une maison entière ou un local professionnel ([voir les tarifs](/tarifs/mites)).' },
      { t: 'Une recherche que l’on vous montre', x: 'Demandez à suivre. Le technicien ouvre les denrées, retourne le tapis, inspecte les coutures, éclaire les perforations d’étagère. Vous voyez la source en même temps que lui, ce qui vaut mieux qu’un long discours.' },
      { t: 'Une méthode justifiée', x: '**Aspiration** des cocons, **vapeur sèche** sur les supports solides, **froid** pour les étoffes sensibles. Quand un **insecticide** s’impose, il va dans les fentes et le long des plinthes. S’il devait toucher votre farine, un vêtement ou un lit, refusez : nous le refusons aussi.' },
      { t: 'Une preuve de résultat', x: 'Des **pièges à phéromones** mesurent la suite, une attestation résume l’intervention, une **garantie d’un an** prévoit un nouveau passage si besoin. Trois éléments à réclamer partout, avant de signer.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Garches (92380) : cinq situations types, cinq bonnes réponses',
    cas: [
      { t: '« J’ai vaporisé un produit, elles reviennent »', x: 'Cas type : une bombe achetée en rayon a été vidée dans la pièce, sans que personne n’ouvre les denrées. La source a continué. Nous reprenons au début : inventaire des aliments secs, contrôle des cachettes de cocons, puis traitement des seules fentes utiles. La première question à poser était « où mangent-elles ? ».' },
      { t: '« Faut-il jeter le tapis de ma grand-mère ? »', x: 'Imaginons un tapis de laine rongé sur un bord, sain au centre. Nous aspirons les deux faces, essayons la vapeur sur une zone discrète, ou orientons vers le froid. S’il ne reste presque rien de la trame, nous le disons aussi. La décision vous appartient, avec les bons éléments.' },
      { t: '« Mon enfant dort dans la pièce à traiter »', x: 'Situation type d’un appartement familial. Le placard de la chambre contient des pulls troués. Lavage à chaud, aspiration, vapeur sèche : ce trio règle les cas limités. Si un insecticide devient nécessaire, nous précisons la durée d’absence et ce qu’il faut sortir au préalable.' },
      { t: '« La résidence accuse mon chat »', x: 'Ou plutôt ses croquettes. Dans ce scénario, un voisin voit des papillons et pense à vous. Nous contrôlons le sac, l’emballage, le meuble. Un sac sain vous met hors de cause ; un sac tissé s’élimine et la cuisine est traitée. Le compte rendu évite de longues discussions.' },
      { t: '« Je rouvre une boutique dans quinze jours »', x: 'Un local imaginaire a stocké des manteaux de laine tout l’été. Trous, grains, fourreaux : la collection doit être triée avant l’étalage. Pièces atteintes au nettoyage à sec, réserve aspirée et traitée, contrôle des housses. Le calendrier se fixe avec vous, pièce par pièce.' },
    ],
  },
  quiPaie: {
    titre: '« Qui va payer ? » : la question des mites en location à Garches',
    paras: [
      'À Garches, le propriétaire et l’occupant ne font généralement qu’un : **58,2 %** des résidences principales sont occupées par leur propriétaire (Insee, 2023). Dans une maison, la discussion s’arrête là. En location, tout repose sur une date : celle à laquelle les mites sont arrivées.',
      '**Avant votre bail** ? La loi du 6 juillet 1989, article 6, met à la charge du bailleur la remise d’un logement que n’infestent ni nuisibles ni parasites, et service-public.fr écarte de la définition du logement décent celui que des animaux nuisibles envahissent. Un message daté, des photos, l’état des lieux : voilà votre dossier. **Pendant votre bail**, par vos courses ou vos textiles ? La dépense revient en principe à l’occupant.',
      '**Dans les murs de tous** ? Pour une cave commune, un local ou des combles collectifs, interrogez le **syndic**. Le bailleur peut ensuite répercuter la désinsectisation des parties communes dans les charges. D’autres exemples figurent dans [notre dossier sur les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quelles questions poser avant de choisir une entreprise contre les mites à Garches ?', a: 'Cinq suffisent. Quelle espèce ? Où chercherez-vous la source ? Quelle méthode, et pourquoi celle-là ? Que deviennent mes aliments et mes vêtements ? Que se passe-t-il si des larves réapparaissent ? Une réponse vague à la deuxième doit vous alerter.' },
    { q: 'Quel tarif annoncez-vous pour des mites à Garches ?', a: '**120 € TTC** pour une pièce, c’est notre point de départ. Au-delà, maison, appartement complet ou commerce, le devis est gratuit et précise les pièces traitées. Tout est expliqué sur la page [prix du traitement des mites](/tarifs/mites).' },
    { q: 'Mon pavillon a une cave et des combles : la visite les comprend-elle ?', a: 'Oui, si vous pouvez les ouvrir. Un tapis au sous-sol ou un nid sous les tuiles expliquent parfois des trous dans une chambre. Dégagez simplement l’accès et prévoyez de la lumière avant le traitement.' },
    { q: 'Dans une résidence des années 1970, dois-je prévenir le syndic ?', a: 'Pas pour un paquet de céréales infesté chez vous. Prévenez-le si vos denrées sont saines et que les papillons continuent, ou si des voisins constatent la même chose. Il pourra faire contrôler les logements qui se touchent.' },
    { q: 'Comment savoir si l’on me vend un traitement inutile ?', a: 'Demandez à voir une larve, de la soie ou des crottes. Sans aucun de ces signes, un papillon isolé se surveille. Nous préférons vous conseiller un tri et rester joignables plutôt que de traiter une cuisine saine.' },
    { q: 'J’ai acheté des noix au détail place Saint-Louis : comment les contrôler ?', a: 'Versez-les sur une assiette claire et cherchez des fils, de la poudre collée ou une petite chenille. Rien ? Elles vont dans une boîte à joint. Un doute sur un petit sachet se lève avec quatre jours à −18 °C.' },
    { q: 'Je m’occupe d’un parent âgé à Garches et ses gilets sont troués : que vérifier chez lui ?', a: 'Les gilets qu’il porte ne sont pas les plus exposés. Regardez plutôt ceux du dessous de la pile, la couverture en laine et le tapis sous le lit. Nous pouvons échanger avec vous par téléphone et intervenir en votre présence.' },
    { q: 'Les vêtements en coton ou en lin risquent-ils quelque chose ?', a: 'Les larves recherchent les matières animales : laine, soie, plumes, fourrure, cuir, feutre. Un trou dans un drap de coton a donc très probablement une autre cause. Montrez-nous une photo de près si vous hésitez encore.' },
    { q: 'Est-il normal de voir encore un papillon après le traitement ?', a: 'Un ou deux, oui : ils sortent de cocons déjà formés. Ce qui ne l’est pas, c’est de voir naître de nouvelles larves. Notez les dates, laissez les pièges en place et contactez-nous si le nombre ne baisse pas.' },
    { q: 'Un technicien peut-il traiter sans me demander de vider mes placards ?', a: 'Il peut commencer, pas finir. Une denrée contaminée oubliée derrière les conserves relancerait tout. Nous vous disons à l’avance ce qu’il faut sortir, et nous faisons le tri avec vous si c’est difficile pour vous.' },
    { q: 'Que répondre à quelqu’un qui propose des boules antimites à l’ancienne ?', a: 'Non merci. Le paradichlorobenzène qui les composait n’est plus autorisé comme biocide dans l’Union européenne depuis **2008**. Par ailleurs, une odeur dans un tiroir n’enlève ni les larves ni la source.' },
    { q: 'Le bois de cèdre protège-t-il réellement une penderie ?', a: 'Rarement, selon l’université du Kentucky. L’efficacité vient de la propreté des textiles, de la fermeture des housses et du contrôle régulier. Gardez votre armoire en cèdre si elle vous plaît, mais inspectez-la comme les autres.' },
    { q: 'La mite des vêtements peut-elle rendre malade ?', a: 'Elle ne pique pas et ne transmet pas de maladie connue. Des réactions allergiques existent en revanche. Si une personne sensible vit chez vous, signalez-le : nous adapterons le traitement et l’aération des pièces.' },
    { q: 'Je trouve des chenilles sur le mur, faut-il les suivre ou les aspirer ?', a: 'Les deux. Regardez d’où elles montent : la denrée se trouve en général plus bas. Puis aspirez-les, ainsi que les cocons de l’angle. Gardez-en une en photo pour confirmer l’espèce.' },
    { q: 'Le lave-linge suffit-il pour un pull en laine infesté ?', a: 'Un lavage à chaud est efficace mais la laine le supporte mal. Lisez l’étiquette. Le nettoyage à sec ou le froid prennent le relais : sac étanche, deux semaines au minimum entre −18 et −20 °C, retour lent à la température de la pièce.' },
    { q: 'Peut-on traiter la cuisine et la penderie le même jour ?', a: 'Oui, lorsque les deux insectes sont présents. Chaque foyer garde sa méthode et le technicien ne transporte pas de textile atteint d’une pièce à l’autre. Précisez-le sur vos photos pour que le devis en tienne compte.' },
    { q: 'Comment reconnaître une infestation d’anthrènes à la place des mites ?', a: 'Par les petites peaux velues laissées dans les tiroirs, sans fil de soie. Les tissus visés sont les mêmes. [L’article consacré à l’anthrène](/blog/anthrenes-origine-traitement) présente la larve et l’adulte ; notre technicien traite aussi ce cas.' },
    { q: 'Que se passe-t-il si vous ne trouvez pas la source le premier jour ?', a: 'Nous délimitons les zones suspectes, nous traitons les cachettes identifiées et nous posons des pièges qui orientent la suite. L’année de garantie permet de reprendre la recherche si besoin. Vous savez où nous en sommes, sans promesse creuse.' },
    { q: 'Dans quelles communes proches de Garches intervenez-vous contre les mites ?', a: 'Chez vos quatre voisines : [Saint-Cloud](/mites/saint-cloud), [Rueil-Malmaison](/mites/rueil-malmaison), [Vaucresson](/mites/vaucresson) et [Marnes-la-Coquette](/mites/marnes-la-coquette). Toutes les autres villes sont accessibles depuis [notre page mites](/services/mites).' },
    { q: 'Et vous, quelles questions me poserez-vous ?', a: 'Où, quand, combien, et ce que vous avez déjà essayé. Joignez l’insecte en photo si possible : le traitement en dépend. Au **07 68 07 72 19** ou par WhatsApp, un **exterminateur** écoute vos réponses, propose un prix et ne vous oblige à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Garches', 'quartiers, lotissements, gare, hôpital, espaces verts, Buzenval'),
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
      titre: 'Se débarrasser des mites à Garches (92380) : sept réponses à obtenir',
      points: [
        '**Le nom de l’espèce**, avec un indice visible, pas une supposition.',
        '**L’endroit de la source**, denrée, lainage, tapis ou nid, avant tout traitement.',
        '**Le prix**, annoncé d’avance : nous partons de 120 € TTC la pièce ([tarifs](/tarifs/mites)).',
        '**La méthode** : aspiration, vapeur sèche et froid d’abord, insecticide ciblé en appoint.',
        '**Le sort de vos affaires** : ni nourriture, ni habits, ni literie sous un produit.',
        '**La disponibilité** : 7j/7, urgence comprise, sans supplément le soir.',
        '**La suite** : garantie d’un an, pièges de contrôle, attestation.',
      ],
    },
    barometre: 'Vous pouvez aussi nous demander d’où viennent nos chiffres : la réponse est sous cette page, lien par lien. Pour préparer vos questions, lisez [comment les mites arrivent dans une cuisine](/blog/mites-alimentaires-cuisine) et [comment elles s’installent dans les vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous voulez vérifier l’espèce avant de nous parler ? La page [identifier un nuisible](/identifier-nuisible) réunit les photos des insectes que l’on confond avec les mites.',
    methodes: {
      titre: '« Quelle méthode choisirez-vous ? » : l’élimination des mites expliquée',
      intro: 'Une bonne réponse commence par « cela dépend du support » : il n’existe pas de traitement unique. Voici ce que chaque outil fait, et la limite que l’on devrait vous annoncer.',
      items: [
        { t: 'Le tri accompagné', x: 'Ce qu’il fait : retirer la nourriture des larves. Sa limite : il n’atteint pas celles qui l’ont déjà quittée pour un angle ou une fente.' },
        { t: 'L’aspiration', x: 'Ce qu’elle fait : enlever œufs, larves et cocons accessibles. Sa limite : elle ne passe pas derrière un caisson vissé, qu’il faut parfois déposer.' },
        { t: 'La vapeur sèche', x: 'Ce qu’elle fait : agir par la chaleur, sans produit, sur un meuble ou un tapis. Sa limite : aucune protection une fois la surface refroidie.' },
        { t: 'Le froid', x: 'Ce qu’il fait : traiter une pièce délicate sans l’eau ni la chaleur. Sa limite : deux semaines de patience et un emballage parfaitement clos.' },
        { t: 'L’insecticide professionnel', x: 'Ce qu’il fait : atteindre les larves dispersées dans les fentes. Sa limite : il ne remplace pas la recherche de la source et ne s’applique jamais aux denrées ni aux textiles.' },
      ],
    },
    pourquoi: {
      titre: 'Nos réponses à nous, à Garches',
      items: [
        { t: '« Qui vient chez moi ? »', x: 'Un technicien titulaire du Certibiocide, basé à Saint-Maurice, qui a vu vos photos avant de partir.' },
        { t: '« Combien, exactement ? »', x: 'Le montant inscrit sur le devis. Il ne change pas parce que nous venons un dimanche.' },
        { t: '« Pourquoi pas de produit ici ? »', x: 'Parce que la vapeur ou le froid conviennent mieux à ce support. Nous expliquons chaque choix.' },
        { t: '« Mes voisins le sauront-ils ? »', x: 'Pas par nous. Un véhicule banalisé peut être demandé lors de la prise de rendez-vous.' },
        { t: '« Et pour mon propriétaire ? »', x: 'Vous recevez une attestation qui nomme l’insecte, les pièces contrôlées et le traitement effectué.' },
        { t: '« Si elles reviennent ? »', x: 'La garantie dure un an. Nous revenons si besoin, en reprenant la recherche à la source.' },
      ],
    },
    attente: {
      titre: 'Préparer la visite à Garches : ce qui aidera le technicien à vous répondre',
      faire: [
        'Laisser **un paquet atteint** visible, dans un sac transparent fermé.',
        'Écrire vos **questions** et la date du premier insecte.',
        'Sortir les **denrées sèches** des placards pour gagner du temps.',
        'Dégager l’accès à la **cave**, au garage et à la trappe des combles.',
        'Mettre en **sac clos** les lainages percés, avec une étiquette.',
      ],
      eviter: [
        'Aspirer tous les **indices** avant d’en avoir pris une photo.',
        'Utiliser un **aérosol** la veille : il n’atteint pas la source et masque les indices.',
        'Accepter un **traitement** dont on ne vous explique pas la cible.',
        'Remettre au tiroir un **pull douteux** parce qu’il paraît intact.',
        'Goûter ou **tamiser** une farine où courent des fils.',
      ],
      note: 'Pour poser la bonne question d’emblée, apprenez à distinguer les deux espèces avec [ce tableau des différences entre mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    },
    tarifsIntro: '« Pourquoi ce prix ? » À Garches, la réponse tient à l’espèce, au nombre de pièces, à l’accès aux cachettes et aux textiles à sauver. Demandez le détail, nous le donnons avant de nous déplacer.',
    garantie: {
      titre: '« Que vaut votre garantie ? » : la réponse pour les mites à Garches',
      paras: [
        'Elle dure **un an** et porte sur les pièces traitées. Un papillon attardé ne la déclenche pas à lui seul : il provient d’un cocon plus ancien que notre venue. Des larves nouvelles, un dégât récent ou des captures qui augmentent, oui.',
        'Dans ce cas, le technicien revient si besoin et reprend l’enquête là où elle s’était arrêtée. Nous vous demandons en échange deux précautions que vous pouvez tenir : des aliments secs en contenants étanches, des lainages nettoyés avant d’être rangés.',
      ],
    },
    pros: {
      titre: 'Professionnels de Garches : les questions d’un contrôle, préparées avec vous',
      intro: 'Un inspecteur, un client ou un résident peut vous interroger. Mieux vaut pouvoir montrer ce qui a été fait contre les mites, et quand.',
      items: [
        { t: 'Restauration et commerces de bouche', x: '« Comment maîtrisez-vous les nuisibles ? » Le règlement (CE) n° 852/2004 attend une réponse concrète. Inspection de la réserve, traitement des fentes, pièges relevés et attestation en font partie.' },
        { t: 'Établissements de santé et résidences', x: '« Que devient la literie de plumes ou la couverture en laine ? » Tri, lavage à chaud, froid ou vapeur : nous privilégions les moyens sans produit près des personnes fragiles.' },
        { t: 'Cordonnerie, cuir et couture', x: '« Le stock est-il exposé ? » Cuir, feutre et laine figurent parmi les matières attaquées. Nous examinons les étagères basses, les chutes et les cartons fermés depuis longtemps.' },
        { t: 'Syndics de copropriété', x: '« D’où cela vient-il ? » Un contrôle organisé par cage permet de répondre avec des faits. Devis unique, passage coordonné, compte rendu par lot.' },
      ],
    },
    prevention: {
      titre: '« Comment éviter que cela recommence ? » : cinq réponses pour Garches',
      items: [
        { t: 'Fermer vraiment', x: 'Un couvercle à joint, du verre ou un plastique rigide. Un pli de sachet n’est pas une fermeture.' },
        { t: 'Dater les denrées', x: 'Un trait de feutre sur le couvercle au moment de l’ouverture. Vous saurez lequel finir en premier.' },
        { t: 'Nettoyer avant l’armoire', x: 'La sueur attire les larves : tout lainage porté passe au lavage ou au nettoyage à sec avant sa pause.' },
        { t: 'Interroger ses tapis', x: 'Retournez un coin, regardez la bordure, passez l’aspirateur dessous. Faites-le aussi pour ceux que l’on a roulés.' },
        { t: 'Ne pas oublier le jardin', x: 'Graines dans un bidon étanche, ancien nid retiré une fois les oiseaux partis : deux sources de moins.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Garches (92380) : une seule question, « que dois-je faire maintenant ? »',
      paras: [
        'Des larves dans un placard de bébé, un manteau de fourrure atteint, une cuisine professionnelle à l’arrêt : dans l’**urgence**, on n’a pas envie de lire une longue page. Appelez, décrivez, et suivez une première consigne simple : isoler ce qui est touché, ne rien pulvériser.',
        'Le **07 68 07 72 19** est joignable 7j/7, WhatsApp également. Un **exterminateur de mites** vous répond, vous indique un prix et convient avec vous d’un passage à Garches, y compris en soirée.',
      ],
    },
    mairieNote: '« La **mairie** de Garches peut-elle traiter mes mites ? » Non, pas dans un logement privé. Elle s’occupe de ses propres bâtiments ; pour le vôtre, voyez votre **syndic**, votre **bailleur** ou notre équipe. Un cas d’insalubrité se signale au service d’hygiène.',
  },
}

export default fiche
