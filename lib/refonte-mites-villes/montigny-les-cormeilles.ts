// Mites à Montigny-lès-Cormeilles (25/12/2026). Angle : depuis combien de temps habitez-vous ici ? L’Insee classe les ménages par ancienneté d’emménagement (moins de 2 ans, 2 à 4, 5 à 9, 10 et plus) : à chaque durée ses réserves, ses oublis, et sa façon d’avoir des mites.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/montigny-les-cormeilles.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95424', 'Montigny-lès-Cormeilles')
const INSEE = { label: 'Insee, comparateur de territoires, Montigny-lès-Cormeilles (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95424' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Depuis combien de temps habitez-vous là ? Contre les mites, la question vaut une photo. Six mois, et l’on regarde ce que l’occupant précédent a laissé. Quinze ans, et l’on pense au tapis roulé que plus personne ne voit. À Montigny-lès-Cormeilles, nous partons de votre histoire avec le logement pour trouver le foyer, puis nous traitons la cuisine ou la penderie.',
  societe: {
    titre: 'Société de désinsectisation à Montigny-lès-Cormeilles (95370) : l’âge de votre installation oriente la recherche des mites',
    paras: [
      'Une maison se remplit année après année. On arrive avec quelques cartons, on achète un canapé, on hérite d’une couverture, on descend un sac de graines au garage. Dix ans plus tard, personne ne saurait dresser la liste de ce qui dort dans les placards. Les **mites** profitent exactement de cela : une denrée sèche pour la **mite alimentaire**, une matière animale pour la **mite des vêtements**, et surtout du calme.',
      'L’Insee a compté les ménages de la ville selon leur date d’arrivée : **7,5 %** sont là depuis moins de deux ans, **49,6 %** depuis dix ans ou davantage. Les premiers occupent en moyenne **3,5 pièces**, les seconds **4,2**. Plus de temps et plus de place, donc plus d’endroits où une larve peut manger sans être dérangée. Voilà pourquoi notre **société de désinsectisation** vous demande une date avant de vous demander d’ouvrir un placard.',
      'Montigny-lès-Cormeilles réunit **22 457 habitants** sur **4,06 km²** (Insee), des rues pentues du vieux village aux résidences du bas. Nos techniciens **Certibiocide** partent de **Saint-Maurice** et empruntent l’A86 puis l’A15, sept jours sur sept. Si les traces du placard sont des crottes plutôt que des fils, c’est un autre animal : voyez la [dératisation à Montigny-lès-Cormeilles](/deratisation/montigny-les-cormeilles). Et si ce sont des boutons au réveil, lisez [punaises de lit à Montigny-lès-Cormeilles](/punaises-de-lit/montigny-les-cormeilles).',
    ],
  },
  chiffres: [
    { valeur: '49,6 %', texte: 'des ménages de la ville vivent dans le même logement depuis dix ans ou plus (Insee, 2023). Un placard ou un grenier a eu le temps de s’y faire oublier.', source: INSEE },
    { valeur: '4,2 pièces', texte: 'en moyenne pour ces ménages installés de longue date, contre 3,5 pour ceux qui viennent d’arriver : la visite n’a pas la même durée.', source: INSEE },
    { valeur: '1 mois à 2 ans', texte: 'de l’œuf au papillon, pour la mite des vêtements. L’infestation que vous découvrez a pu commencer avant votre dernier changement de garde-robe.', source: UKY_609 },
    { valeur: '50 jours', texte: 'pour un cycle typique de mite alimentaire. Un nouveau locataire peut donc voir sortir des papillons dont il n’a jamais nourri les larves.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Montigny-lès-Cormeilles : du premier carton au dixième hiver, cinq adresses',
    intro: 'La butte, le vieux village, les lotissements, les abords de la gare : la ville s’est bâtie par vagues, et ses logements n’ont pas le même passé. Nous croisons l’âge des murs et celui de votre emménagement.',
    zones: [
      {
        nom: 'Le vieux village, quand la maison était là avant tout le monde',
        texte: 'Accroché au versant nord-ouest des **buttes du Parisis**, le vieux village garde des rues à très forte pente et des façades à volets de bois. Ces murs sont rares : **1,5 %** seulement des résidences principales de la commune datent d’avant 1919. Dans une maison de cet âge, une armoire a pu rester en place d’un propriétaire à l’autre. Nous la vidons, nous l’écartons du mur, et nous examinons le dos, le socle et les rainures avant de parler de traitement.',
        photo: photoVille('montigny-les-cormeilles', 'place-village.jpg', 'Façades orangées à volets rouges du vieux village de Montigny-lès-Cormeilles', 'Le **vieux village** : dans une maison habitée depuis des générations, une armoire jamais déplacée peut abriter des mites des vêtements.', 'Ctemlen', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Montigny-l%C3%A8s-Cormeilles.jpg'),
      },
      {
        nom: 'La gare de Montigny-Beauchamp, l’installation récente',
        texte: 'Au nord, la **ligne H** et le **RER C** passent par la même gare. Imaginons un premier logement pris à proximité pour la commodité des trains : les placards sont vides, sentent le propre, et un papillon en sort le troisième soir. Les larves de la mite alimentaire quittent leur nourriture pour se transformer dans un angle. Ce que vous voyez voler peut donc dater d’avant votre bail. Nous contrôlons les trous de taquets et le dessus des meubles hauts, puis vous rangez vos courses.',
        photo: photoVille('montigny-les-cormeilles', 'gare-1.jpg', 'Façade crème et hautes fenêtres de la gare de Montigny-Beauchamp', 'La **gare de Montigny-Beauchamp** : à l’arrivée dans un logement, on inspecte les meubles de cuisine avant d’y poser la farine.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Gare_de_Montigny_-_Beauchamp_01.jpg'),
      },
      {
        nom: 'Les résidences du coteau, cinq à dix ans de vie commune',
        texte: 'Hameau du Parisis, Arcades, Hauts de Bruyères, Sources : les **copropriétés et lotissements privés** occupent une bonne place dans la commune. Après quelques années, on y possède un équipement complet, du robot pâtissier au tapis de chambre, et l’on ne trie pas encore. C’est l’âge du **doublon** : deux paquets de semoule ouverts, trois écharpes au fond d’un panier. Nous cherchons ce double que vous avez cessé de compter.',
        photo: photoVille('montigny-les-cormeilles', 'vue-4.jpg', 'Résidences blanches à mi-pente du coteau boisé de Montigny-lès-Cormeilles', 'Des **résidences à mi-pente** : au bout de quelques années, chaque placard possède son paquet en double, et les mites leur garde-manger.', 'Jean-no', 'FAL', 'https://commons.wikimedia.org/wiki/File:Montigny-les-cormeilles_4.jpg'),
      },
      {
        nom: 'Autour des jardins publics, les immeubles et leurs longs baux',
        texte: 'La ville est fleurie, et des immeubles se dressent derrière ses massifs. L’Insee relève que les locataires du parc **HLM** y vivent depuis **14,2 ans** en moyenne : être locataire ne veut pas dire être de passage. Une cave attribuée au premier jour peut contenir des lainages d’enfants devenus grands. Nous commençons par la pièce touchée, puis nous vous demandons la clé d’en bas, si vous en avez une.',
        photo: photoVille('montigny-les-cormeilles', 'vue-7.jpg', 'Parterres fleuris d’un jardin public de Montigny-lès-Cormeilles, immeubles au fond', 'Un **jardin public** et ses immeubles : après quatorze ans dans le même appartement, les mites ont pu trouver un carton que l’on croyait donné.', 'Mairie de Montigny-lès-Cormeilles', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Montigny-Les-Cormeilles.jpg'),
      },
      {
        nom: 'La lisière des buttes, maisons sous les arbres',
        texte: 'Au sommet, les **bois des buttes** dominent les toits. Un oiseau peut nicher sous une tuile et partir en laissant ses **plumes**, que les larves de la mite des vêtements savent consommer. Plus la maison est occupée depuis longtemps, moins on monte sous le toit : on sait ce qui s’y trouve, croit-on. Lorsque des trous persistent dans une chambre du dernier niveau, nous réclamons l’échelle et nous allons vérifier.',
        photo: photoVille('montigny-les-cormeilles', 'buttes.jpg', 'Les buttes du Parisis boisées au-dessus des maisons, vues de loin', 'Les **buttes du Parisis** : un nid vide sous les tuiles d’une maison de lisière peut alimenter des mites des vêtements.', 'Romain Pajda', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Buttes_du_Parisis_depuis_l%27Hautil.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Montigny-lès-Cormeilles : nouvelle venue ou vieille habituée ?',
    intro: 'Deux espèces, deux tempéraments. L’une peut se faire remarquer en quelques semaines, l’autre peut passer inaperçue pendant deux ans. Une photo envoyée sur WhatsApp suffit pour vous répondre, sans frais.',
    items: [
      {
        nom: 'Celle qui se montre vite',
        texte: 'La **pyrale des fruits secs** ne reste pas discrète. Elle traverse la cuisine en vol, se pose sur un mur clair et laisse voir deux couleurs : **gris pâle** près de la tête, **cuivre** à l’arrière. Chaque femelle peut laisser **100 à 300 œufs** près de la nourriture. Dans un logement chauffé autour de **20 °C**, les générations se suivent sans attendre le printemps.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : l’arrière cuivré de ses ailes se repère sur un mur de cuisine blanc.' },
      },
      {
        nom: 'Celle que laisse l’occupant d’avant',
        texte: 'Sur une étagère que vous n’avez jamais remplie, une mite sèche raconte une histoire qui n’est pas la vôtre. Son aile garde ses **deux zones** même après la mort. Passez un doigt dans les perçages voisins : un petit cocon de soie, une peau de larve, et vous tenez la preuve que le foyer précède votre arrivée. Prenez une photo avant de nettoyer.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** dans un meuble vide : un indice à photographier dès la remise des clés.' },
      },
      {
        nom: 'Celle qui s’installe pour longtemps',
        texte: 'Petite, **7 à 10 mm**, uniformément dorée, la **mite des vêtements** se glisse dans un pli dès que la lumière entre. L’adulte ne se nourrit pas. Ses **40 à 50 œufs** donnent des larves crème, qui peuvent mettre de **quelques semaines à deux ans** pour achever leur développement. Une penderie tranquille lui offre ce délai sans discuter.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et furtive : elle prospère dans ce que l’on n’a pas sorti depuis des saisons.' },
      },
      {
        nom: 'La trace des années',
        texte: 'Un lainage peu atteint montre un ou deux trous au col. Un lainage abandonné longtemps devient mince par plaques, avec des **fourreaux de soie**, des amas de **crottes** de sa propre teinte et des coutures qui cèdent. L’étendue renseigne sur la durée, sans donner de date exacte. Des peaux velues sans aucun fil indiquent plutôt un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : plus les zones rongées sont larges, plus les larves ont eu le temps de travailler.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites aiment les logements où l’on reste, à Montigny-lès-Cormeilles',
    paras: [
      '**La première année**, le risque est importé. On récupère un meuble, on accepte le tapis d’un cousin, on emménage dans une cuisine équipée. Les mites voyagent dans ces objets sous forme d’œufs ou de larves, trop petites pour attirer l’œil. À ce stade, un contrôle est rapide, car il y a peu de choses à ouvrir. C’est le meilleur moment, et c’est aussi celui où l’on a le moins envie de s’en occuper.',
      '**Entre deux et dix ans**, le risque s’achète. Farine, muesli, amandes, croquettes : un paquet peut être infesté avant de quitter le magasin, que vous fassiez vos courses dans la **zone commerciale** de la départementale 14 ou ailleurs. S’il est transvasé dans un bocal fermé, il ne contamine rien. S’il reste ouvert à côté de cinq autres, l’université du Kentucky rappelle qu’un cycle peut tenir en **25 jours**, et l’étagère suit.',
      '**Après dix ans**, le risque s’accumule. La maison a changé d’usage sans que l’on s’en aperçoive : une chambre d’enfant sert de débarras, un garage de réserve. **43 %** des logements de la commune sont des maisons, et **29,5 %** des résidences principales comptent cinq pièces ou plus. Une couverture en laine peut y attendre des années. Or les vêtements que l’on porte régulièrement sont rarement atteints ; ce sont les autres qui paient.',
      'Il existe enfin un moment charnière : **le départ**. Vider une maison où l’on a vécu vingt ans, c’est remuer d’un coup tout ce qui n’avait pas bougé. Des papillons apparaissent dans le salon, un tapis s’effiloche entre les mains. Mieux vaut trier avant l’arrivée des déménageurs, faire traiter ce qui doit l’être, et ne pas offrir au prochain logement le contenu du précédent.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Montigny-lès-Cormeilles (95370) : ce que nous faisons, du premier message au dernier contrôle',
    etapes: [
      { t: 'Trois questions et une photo', x: 'Quel insecte, quelle pièce, depuis quand êtes-vous là ? Avec ces réponses, nous écartons déjà une partie des hypothèses. Le prix suit : **dès 120 € TTC** pour une cuisine ou une penderie, devis gratuit pour un logement complet ([comprendre nos prix](/tarifs/mites)).' },
      { t: 'La remontée dans le temps', x: 'Sur place, le technicien va du plus récent au plus ancien : la dernière denrée ouverte, le dernier meuble arrivé, puis les réserves auxquelles vous ne touchez plus. Il passe la lampe sous les tablettes, soulève les tapis, inspecte garage, cave et combles quand ils existent et sont accessibles.' },
      { t: 'L’assainissement', x: 'Le foyer sort en sac fermé. Vient l’**aspiration** des perçages, des plinthes et des bords de moquette, complétée par la **vapeur sèche** sur ce qui la supporte. Les étoffes délicates passent au **froid**. Un **insecticide professionnel** peut finir le travail dans les fentes, à distance des denrées, du linge et du lit.' },
      { t: 'L’année qui suit', x: 'Un ou plusieurs **pièges à phéromones** disent si des mâles circulent toujours. Vous disposez d’une **garantie de 1 an** : si des larves réapparaissent, nous revenons voir et nous traitons à nouveau si besoin. Une attestation est remise à qui en a l’utilité, bailleur, syndic ou acheteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Montigny-lès-Cormeilles (95370) : cinq foyers types, classés par ancienneté',
    cas: [
      { t: 'Trois semaines : la cuisine équipée qui n’est pas vide', x: 'Situation type : les meubles ont été nettoyés, rien n’est encore rangé, et deux papillons se posent sous la hotte. L’origine se cherche dans les charnières, les taquets et la baguette du haut. L’**exterminateur** traite des meubles vides, donc vite et bien, pendant que vous écrivez au propriétaire, clichés à l’appui.' },
      { t: 'Deux ans : le fauteuil venu d’ailleurs', x: 'Supposons un fauteuil ancien, adopté pour son allure, dont la laine garnit l’assise. Des mites dorées sortent quand on le déplace. On l’isole de la pièce, on aspire le dessous et les plis, on emploie la vapeur sèche si le tissu l’accepte. Le tapis posé devant fait partie de l’examen, lui aussi.' },
      { t: 'Sept ans : le placard des goûters', x: 'Dans une famille imaginaire, les céréales sont rangées près du chocolat, des biscuits et de la poudre d’amandes. Un seul sachet suffit pour que tout y passe. Nous vidons, ouvrons, séparons les boîtes nettes des boîtes suspectes, puis nous assainissons les fentes. Les goûters retrouvent leur place dans des récipients à joint.' },
      { t: 'Quinze ans : le carton marqué « bébé »', x: 'Gilets tricotés, couverture de berceau, chaussons de feutre : un tel carton, resté dans une cave ou un placard d’entrée, réunit tout ce que les larves apprécient. Le scénario prévoit un tri pièce par pièce. Ce qui a de la valeur part au nettoyage ou au froid, ce qui se défait est jeté en sac noué, et le lieu de stockage reçoit son traitement.' },
      { t: 'Trente ans : la maison à vider', x: 'Imaginons une succession ou une vente. Les armoires sont pleines, les tapis se superposent, et des papillons volent dans deux chambres. On ne transporte rien avant d’avoir trié. Nous intervenons sur devis, par étages, afin que les objets gardés par la famille repartent sans passagers.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Montigny-lès-Cormeilles : votre date d’entrée décide-t-elle de qui paie ?',
    paras: [
      'Elle compte, en effet. Quand les premiers papillons se montrent **après des années** d’occupation, le foyer se trouve en général dans vos provisions ou vos lainages, et la dépense vous revient. **42,4 %** des ménages de la commune sont locataires : pour eux comme pour les propriétaires, c’est la règle de tous les jours.',
      'Quand ils se montrent **à votre arrivée**, la situation s’inverse. L’article 6 de la loi du 6 juillet 1989 demande au bailleur un logement sans infestation de nuisibles ni de parasites, et service-public.fr retient ce critère pour définir un logement décent. Des cocons trouvés dans des meubles que vous n’avez pas encore utilisés parlent d’eux-mêmes. Joignez-les en photo à un courrier daté, envoyé sans traîner.',
      'Reste ce qui n’appartient à personne en particulier : local à vélos, gaine, couloir de caves. C’est l’affaire du **syndic**. La désinsectisation des parties communes figure d’ailleurs parmi les dépenses qu’un bailleur peut répercuter sur ses locataires. En cas de désaccord, notre article sur [la répartition des frais entre locataire, bailleur et copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille chaque situation.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement anti-mites à Montigny-lès-Cormeilles ?', a: 'Comptez **à partir de 120 € TTC** pour une seule pièce, cuisine ou penderie. Une maison entière, plusieurs chambres ou un commerce font l’objet d’un devis gratuit, établi d’après vos photos ([grille et explications](/tarifs/mites)).' },
    { q: 'Je viens d’emménager près de la gare de Montigny-Beauchamp et je vois des papillons : sont-ils à moi ?', a: 'Probablement pas, si vos placards sont encore vides. Des cocons ont pu rester dans les perçages des étagères ou au-dessus des meubles hauts. Photographiez-les, prévenez votre bailleur par écrit et gardez vos denrées dans des boîtes fermées tant que la cuisine n’a pas été assainie.' },
    { q: 'Nous sommes là depuis vingt ans sans jamais avoir eu de mites : pourquoi maintenant ?', a: 'Parce qu’il suffit d’une seule arrivée, noix achetées ou vêtement reçu, et qu’elle trouve chez vous des réserves constituées avec le temps. Repensez à ce qui est entré récemment, puis à ce qui n’est pas sorti depuis des années. Le foyer se situe à la rencontre des deux.' },
    { q: 'Ma maison du vieux village a des placards dans l’épaisseur des murs : comment sont-ils traités ?', a: 'On les vide, on aspire les joints et l’arrière des tablettes, puis la **vapeur sèche** travaille dans les fissures si l’enduit ou le bois le permet. Un produit ciblé n’intervient qu’au fond des fentes. Attendez notre accord avant d’y replacer lainages ou farines.' },
    { q: 'J’habite en bordure des bois des buttes : les mites viennent-elles de la forêt ?', a: 'Rien ne permet de l’affirmer pour celles de votre placard. Une mite de cuisine vit de denrées sèches, pas de feuilles. Le lien possible avec les arbres, ce sont les **oiseaux** : un nid vide dans la toiture contient des plumes, et les larves de la mite des vêtements en mangent.' },
    { q: 'Je vends mon pavillon : dois-je faire traiter les mites avant les visites ?', a: 'C’est préférable, surtout si des papillons volent en journée. Vous triez une fois, au lieu de transporter le foyer vers votre prochaine adresse. Notre attestation indique les pièces traitées et la date ; vous la montrez à l’acquéreur si vous le souhaitez.' },
    { q: 'Les pièces de l’étage sont inoccupées depuis le départ des enfants : que vérifier ?', a: 'Le lit, le tapis, le fond de la penderie et les peluches en laine. Ouvrez les volets, regardez à la lampe les plis et le dessous. Une pièce fermée n’attire pas les mites par elle-même, mais ce qu’elle contient ne sera dérangé par personne.' },
    { q: 'Ma copropriété des Hauts de Bruyères peut-elle organiser une intervention groupée ?', a: 'Oui, dès lors que le syndic ou plusieurs voisins en font la demande. Nous pouvons grouper les visites et remettre une attestation par appartement. C’est utile lorsque des mites alimentaires persistent dans une cuisine où tout est déjà en bocal.' },
    { q: 'La ville compte des grandes surfaces le long de la D14 : mes mites viennent-elles d’un magasin ?', a: 'C’est possible sans que l’on puisse le prouver. Un produit sec peut être contaminé à n’importe quelle étape. Le nom de l’enseigne importe moins que votre geste au retour : ouvrir, regarder la farine ou les noix à la lumière, verser dans un récipient à couvercle vissé.' },
    { q: 'Que faire des vieux lainages que je veux garder pour mes petits-enfants ?', a: 'Nettoyez-les, faites-les sécher parfaitement, puis enfermez-les dans un sac étanche. Un doute sur la présence de larves ? **Deux semaines au moins** entre −18 et −20 °C, dans ce même sac, sont la durée recommandée par English Heritage pour les textiles. Rouvrez le paquet de temps à autre pour contrôler.' },
    { q: 'Comment distinguer une mite d’un simple papillon de nuit ?', a: 'Par le comportement et le lieu. Un papillon de nuit entré par la fenêtre tourne autour d’une lampe, puis repart. Une mite alimentaire se tient dans la cuisine ; une mite des vêtements fuit la lumière. Notre comparatif aide aussi : [mite de cuisine ou mite de penderie](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Puis-je garder la farine d’un paquet où je n’ai vu qu’un seul ver ?', a: 'Non. Là où une larve est visible, d’autres sont trop petites pour l’être, et des œufs peuvent être mêlés à la poudre. Jetez l’ensemble dans un sac noué, sorti du logement, puis examinez les paquets qui le touchaient.' },
    { q: 'Les mites sont-elles un risque pour la santé ?', a: 'Ni l’une ni l’autre ne pique, et elles ne sont connues pour transmettre aucune maladie. La mite des vêtements peut en revanche provoquer des **réactions allergiques** chez certaines personnes : une gêne qui dure justifie un avis médical. Une denrée souillée, elle, se jette.' },
    { q: 'Pourquoi trouvez-vous des larves loin du placard à provisions ?', a: 'Une larve de mite alimentaire rassasiée s’éloigne de sa nourriture. Elle grimpe jusqu’à la jonction du mur et du plafond, ou s’arrête dans un trou, afin d’y filer son cocon. La voir dans le couloir ne veut pas dire que le couloir est infesté.' },
    { q: 'Un piège acheté en magasin peut-il régler le problème ?', a: 'Non. Il ne capture que des **mâles**, et laisse en place femelles, œufs et larves. Nous employons des pièges comparables, mais après le traitement et dans un seul but : vérifier que les captures diminuent.' },
    { q: 'J’ai retrouvé d’anciennes boules antimites dans une malle : je les remets ?', a: 'Non, laissez-les fermées. Depuis 2008, l’Union européenne n’admet plus comme biocide le **paradichlorobenzène** que renfermaient d’anciennes boules. Le bois de cèdre ne vaut guère mieux pour cet usage : rarement efficace, selon l’université du Kentucky. Ni l’un ni l’autre ne remplace la recherche du foyer.' },
    { q: 'Combien de temps faut-il rester hors de la pièce après votre passage ?', a: 'Tout dépend de la méthode. Après une aspiration et de la vapeur sèche, il faut surtout laisser sécher. Si un insecticide a été placé dans des fentes, le technicien vous précise le délai avant de partir. Le reste du logement demeure utilisable.' },
    { q: 'Mon tapis est là depuis quinze ans : faut-il le jeter ?', a: 'Pas forcément. Retournez les bords, repérez les fils et les zones râpées. S’il tient encore, l’aspiration des deux faces, la vapeur sèche ou un passage au froid peuvent le sauver. Si la trame se rompt, le technicien vous le dira sans détour.' },
    { q: 'Traitez-vous les mites dans les communes proches de Montigny-lès-Cormeilles ?', a: 'Oui, en particulier à [Cormeilles-en-Parisis](/mites/cormeilles-en-parisis), [Franconville](/mites/franconville) et [Herblay-sur-Seine](/mites/herblay-sur-seine). Pour une autre adresse en Île-de-France, passez par la page générale du [traitement contre les mites](/services/mites).' },
    { q: 'Comment joindre votre équipe pour des mites ?', a: 'Au **07 68 07 72 19**, par téléphone ou sur WhatsApp, tous les jours. Dites-nous depuis quand vous occupez le logement, ce que vous avez vu et ce que vous avez déjà jeté. Le devis est gratuit et ne vous engage pas.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Montigny-lès-Cormeilles', 'vieux village, buttes du Parisis, lotissements, gares, départementale 14'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Montigny-lès-Cormeilles (95370) : sept repères, selon votre ancienneté',
      points: [
        '**Arrivé cette année** : inspectez les meubles laissés sur place avant d’y ranger quoi que ce soit.',
        '**Là depuis quelques années** : cherchez le paquet en double et la denrée sans date.',
        '**Installé de longue date** : garage, cave, combles et pièce inoccupée passent en premier.',
        '**Sur le départ** : on trie et on traite avant de charger le camion.',
        '**Traitement** : aspirateur, vapeur sèche, froid, insecticide limité aux fentes, pièges pour vérifier.',
        '**Tarif** : dès 120 € TTC la pièce, devis gratuit au-delà ([détail](/tarifs/mites)), garantie 1 an.',
        '**Urgence** : une réponse 7j/7, au même prix le dimanche que le mardi.',
      ],
    },
    barometre: 'Les données sur les ménages viennent de l’Insee, celles sur les insectes d’universités et d’encyclopédies listées plus bas. Vous avez du temps devant vous ? Lisez [d’où sortent les mites de la cuisine](/blog/mites-alimentaires-cuisine), puis [ce qui attire celles de la penderie](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Aucune de nos images ne correspond à votre insecte ? Passez par notre page [identifier un nuisible](/identifier-nuisible), puis envoyez-nous l’image qui s’en approche le plus.',
    methodes: {
      titre: 'Élimination des mites : quel moyen pour un foyer jeune, quel moyen pour un foyer ancien ?',
      intro: 'Un sachet infesté depuis peu et un grenier négligé pendant dix ans ne demandent pas le même effort. Voici ce que chaque technique apporte, et à quel moment nous la choisissons.',
      items: [
        { t: 'Tri et aspiration, dans tous les cas', x: 'Un foyer récent peut tenir dans un seul paquet : le sortir et aspirer autour règle l’essentiel. Sur un foyer ancien, le même geste prend plus de temps, car il faut suivre les cocons de meuble en meuble.' },
        { t: 'Vapeur sèche, quand le mobilier est en cause', x: 'Étagères, plinthes, canapés, tapis épais : la chaleur atteint des larves que le suceur n’extrait pas. Elle n’offre en revanche aucune protection durable. Il faut donc traiter la zone entière.' },
        { t: 'Froid, pour ce qui a de la valeur', x: 'Robe de baptême, étole, chapeau de feutre : on enferme, on refroidit, on patiente au moins quinze jours. Le procédé ménage la fibre. Il ne dit rien de l’armoire d’où sort l’objet, à examiner séparément.' },
        { t: 'Insecticide ciblé, si les larves sont dispersées', x: 'Plusieurs pièces, des fissures inaccessibles, un parquet disjoint : une application professionnelle le long des fentes devient alors justifiée. Le technicien vous explique où il la place et combien de temps attendre.' },
        { t: 'Pièges à phéromones, pour le verdict', x: 'Posés une fois le traitement terminé, ils comptent les mâles semaine après semaine. Une courbe qui descend confirme le résultat. Une courbe qui remonte nous fait revenir.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Montigny-lès-Cormeilles : six bonnes raisons d’appeler',
      items: [
        { t: 'Nous posons les bonnes questions', x: 'Date d’arrivée, meubles repris, pièces fermées : votre récit nous fait gagner une partie de la recherche.' },
        { t: 'Nous distinguons les espèces', x: 'Mite de la farine, mite de la laine ou anthrène, l’erreur coûte un traitement inutile. La photo l’évite.' },
        { t: 'Nous cherchons au-delà du placard', x: 'Un pavillon compte une demi-douzaine de recoins où une larve peut vivre. Nous les visitons, accès permettant.' },
        { t: 'Nous annonçons le prix', x: 'Vous connaissez la somme avant la visite, et elle ne grimpe ni le soir ni le week-end.' },
        { t: 'Nous adaptons la méthode', x: 'Enfant en bas âge, animal, tapis fragile : dites-le, et nous donnons priorité à la vapeur ou au froid.' },
        { t: 'Nous laissons une trace écrite', x: 'Une attestation pour le bailleur, le syndic ou l’acheteur, et une garantie d’un an pour vous.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Montigny-lès-Cormeilles : agir sans tout retourner',
      faire: [
        'Noter **la date** du premier papillon et la pièce où il se trouvait.',
        'Lister les **derniers objets entrés** : meuble, tapis, colis, vêtement donné.',
        'Fermer dans un **sac étanche** les lainages troués, sans les mélanger aux autres.',
        'Ouvrir les paquets **les plus anciens** en premier, au-dessus de l’évier.',
        'Dégager l’accès au **garage**, à la cave ou aux combles.',
      ],
      eviter: [
        'Vaporiser un **aérosol** dans la cuisine en espérant en finir.',
        'Donner un manteau ou un tapis **sans l’avoir contrôlé**.',
        'Repeindre ou reboucher les perçages **avec les cocons dedans**.',
        'Entasser les sacs suspects dans la **chambre inoccupée**.',
        'Remplir de nouveau l’étagère avant la fin du **traitement**.',
      ],
      note: 'De petites larves poilues dans la laine, et pas le moindre fil ? Il s’agit peut-être d’un coléoptère : notre article sur [l’origine et le traitement des anthrènes](/blog/anthrenes-origine-traitement) vous aidera à trancher.',
    },
    tarifsIntro: 'À Montigny-lès-Cormeilles, un appartement tout juste occupé et une maison remplie depuis trente ans ne se chiffrent pas pareil. L’espèce, le nombre de pièces et le volume à trier font la différence. Vous connaissez le prix avant de nous ouvrir la porte.',
    garantie: {
      titre: 'La garantie d’un an à Montigny-lès-Cormeilles : une saison complète pour vérifier',
      paras: [
        'Un traitement réussi ne vide pas l’air le soir même. Des cocons déjà formés peuvent livrer quelques papillons dans les semaines suivantes. Comptez-les : leur nombre doit décroître, et aucune larve fraîche ne doit apparaître dans vos bocaux ou vos tiroirs.',
        'Si ce n’est pas le cas, vous nous appelez. Pendant **douze mois**, nous reprenons l’enquête là où elle s’était arrêtée, avec une attention particulière pour les endroits que vous n’aviez pas pensé à citer, et nous effectuons un nouveau traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels de Montigny-lès-Cormeilles : un stock vieillit aussi',
      intro: 'Dans un commerce, l’ancienneté se lit au fond du rayon. Zone d’activité, petits commerces, équipements municipaux : voici comment nous travaillons avec eux ([notre offre aux professionnels](/professionnels)).',
      items: [
        { t: 'Magasins d’alimentation', x: 'Le lot oublié derrière les nouveautés peut suffire à infester un linéaire. Nous repérons les paquets tissés, vous les retirez, puis nous traitons les rails et les bas de meubles hors présence du public.' },
        { t: 'Restaurants et cantines', x: 'Là où l’on cuisine pour d’autres, le règlement européen n° 852/2004 rend obligatoire la lutte contre les nuisibles. Réserve inspectée, fentes assainies, pièges suivis : l’attestation de traitement rejoint votre classeur d’hygiène.' },
        { t: 'Jardineries et animaleries', x: 'Graines pour oiseaux et croquettes comptent parmi les produits que recherche la mite alimentaire. Les sacs percés et les fonds de palette sont contrôlés en priorité.' },
        { t: 'Salles et associations', x: 'Costumes, rideaux de laine, chapeaux de scène : on les ressort une fois par saison. Un passage programmé entre deux spectacles évite les mauvaises surprises, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Vieillir chez soi sans mites : cinq rendez-vous à prendre avec ses placards',
      items: [
        { t: 'À l’arrivée', x: 'Lampe en main, faites le tour des meubles fixes et passez l’aspirateur dans chaque trou avant le premier paquet.' },
        { t: 'À chaque retour de courses', x: 'Versez les produits secs dans des récipients rigides à joint. Écrivez dessus le mois d’ouverture.' },
        { t: 'À chaque fin d’hiver', x: 'Lavez ou faites nettoyer les lainages portés, séchez-les, enfermez-les. La sueur est ce qui attire les larves vers les cols.' },
        { t: 'À chaque anniversaire de l’emménagement', x: 'Ouvrez le carton que vous n’avez pas touché de l’année. Gardez, donnez ou jetez, après l’avoir examiné.' },
        { t: 'À chaque meuble qui entre', x: 'Dessous, coutures, tiroirs : un contrôle dans l’entrée évite d’introduire les larves d’une autre maison dans la vôtre.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Montigny-lès-Cormeilles (95370) : un état des lieux demain, des larves ce soir',
      paras: [
        'Remise des clés imminente, naissance qui approche, réserve d’un restaurant contaminée avant le week-end : certaines dates ne se déplacent pas. Pour ces **urgences**, nous répondons sept jours sur sept, jours fériés compris, sans supplément.',
        'Le **07 68 07 72 19** répond aussi par WhatsApp. En quelques échanges, vous savez de quelle mite il s’agit, ce qu’il faut sortir de la pièce et combien coûtera le traitement. Nous convenons ensuite d’un créneau à Montigny-lès-Cormeilles.',
      ],
    },
    mairieNote: 'Les mites d’un logement privé ne sont pas du ressort de la **mairie** de Montigny-lès-Cormeilles : adressez-vous au **bailleur**, au **syndic**, ou agissez vous-même si vous êtes propriétaire. Le service d’hygiène reste un recours lorsqu’un logement insalubre ou délaissé entretient des insectes chez les voisins.',
  },
}

export default fiche
