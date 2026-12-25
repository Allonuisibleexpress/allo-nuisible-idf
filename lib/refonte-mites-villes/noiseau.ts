// Mites à Noiseau (25/12/2026). Angle : la coque. Le nom de la ville viendrait des noyers ; comme pour une noix, l’enveloppe intacte ne dit rien du dedans : on ouvre paquets, housses, doublures, coussins, cartons.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/noiseau.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94053', 'Noiseau')
const INSEE = { label: 'Insee, dossier complet, Noiseau (94053) : logements et période d’achèvement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94053' }
const WIKI_VILLE = wiki('Noiseau', 'toponymie, relief, histoire agricole, bus')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une noix véreuse a l’air d’une noix. Le paquet de farine habité par des mites ressemble aussi aux autres, et le manteau rongé garde belle allure sur son cintre. À Noiseau, dont le nom évoquerait des noyers, nous ouvrons les enveloppes une à une, nous retirons ce qui est touché, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Noiseau (94880) : ouvrir la coque pour trouver les mites',
    paras: [
      'Le nom ancien de Noiseau, attesté en 811, évoquerait un lieu planté de noyers. La noix fait justement partie des aliments que recherche la **mite alimentaire**, et elle résume bien son histoire : une coque lisse, un dedans que l’on ignore. La **mite des vêtements** joue la même partie avec d’autres enveloppes, housse de penderie, doublure de veste, taie de coussin. Le métier de notre **société de désinsectisation** consiste à regarder derrière.',
      'Chez les Noiséens, les enveloppes ne manquent pas. La commune réunit **4 628 habitants** sur 4,59 km², avec **65,7 % de maisons** et **34,1 % d’appartements** selon l’Insee (2023). Une maison ajoute à la penderie un sous-sol, des combles, un abri. Un appartement condense tout dans un cagibi. Dans les deux cas, l’insecte vit à l’intérieur de quelque chose, et ce quelque chose a l’air normal.',
      'Le trajet commence à Saint-Maurice, tous les jours, au même tarif en soirée et le week-end. Nos techniciens possèdent le **Certibiocide** et savent lire un indice minuscule. Une mue velue dans une doublure les oriente vers l’anthrène ([anthrènes à Noiseau](/anthrenes/noiseau)), un grignotage à la base d’un paquet vers un rongeur ([souris à Noiseau](/souris/noiseau)). Le traitement change du tout au tout.',
    ],
  },
  chiffres: [
    { valeur: '34,1 %', texte: 'des logements noiséens sont des appartements : placards d’entrée et cagibis y remplacent le sous-sol des pavillons.', source: INSEE },
    { valeur: '72,1 %', texte: 'des résidences principales ont été achevées entre 1971 et 2005. Un logement assez récent n’empêche pas une denrée d’arriver déjà habitée.', source: INSEE },
    { valeur: '12 à 14 mm', texte: 'pour la larve de mite alimentaire en fin de croissance. Dans un paquet opaque, elle grandit sans témoin.', source: WIKI_PLODIA },
    { valeur: '−18 à −20 °C', texte: 'pendant deux semaines ou plus, en emballage étanche : le froid traverse l’enveloppe et soigne le textile sans l’ouvrir.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Noiseau, de la ferme du château au bois Notre-Dame : quelles enveloppes ouvrir ?',
    intro: 'Le bourg occupe le haut du plateau briard, entre champs et bois. Aucun train n’y passe, seulement des bus. À chaque secteur, nous associons un type d’enveloppe à vérifier en premier.',
    zones: [
      {
        nom: 'La ferme du château : le sac',
        texte: 'Ses longs bâtiments de pierre rappellent que Noiseau a vécu du **blé** et de la betterave. Le sac de jute ou de papier a changé d’échelle, pas de principe : dans une maison, c’est celui des croquettes, de la farine de pain ou du grain pour les poules. L’ouverture paraît propre, car la surface est renouvelée à chaque pelletée. Plongez la main **jusqu’au fond** et le long des plis cousus. Si les grains viennent par grappes, tenus par un fil, le sac est à écarter.',
        photo: photoVille('noiseau', 'ferme-du-chateau.jpg', 'Longue façade de pierre de la ferme du château à Noiseau', 'La **ferme du château** : au fond d’un sac de grain ou de croquettes, les fils de soie trahissent la mite alimentaire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Ch%C3%A2teau_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'La Haute-Borne : le carton',
        texte: 'Le lotissement de la **Haute Borne** est né dans les années 1920, lorsque des acquéreurs venus en partie de province y bâtissaient de modestes pied-à-terre pour jardiner. Une petite maison agrandie avec le temps conserve ses recoins, et le **carton de déménagement** y trouve sa place définitive. Fermé au ruban adhésif, il inspire confiance. Un bonnet de laine à l’intérieur suffit pourtant à nourrir quelques larves. Coupez le ruban : un carton que l’on n’ose plus ouvrir est le premier à voir.',
        photo: photoVille('noiseau', 'chemin-de-la-haute-borne.jpg', 'Le chemin de la Haute-Borne entre mur crépi, muret de pierre et haies', 'Le **chemin de la Haute-Borne** : un carton scellé depuis des années peut contenir des lainages rongés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Haute_Borne_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'La route de La Queue-en-Brie : la boîte',
        texte: 'Vers l’est, la route file entre les cultures. Les récoltes restent au champ ; la question qui nous occupe est celle de **vos** récoltes : noix ramassées, tisanes séchées, haricots en grains, bouquet d’épis. On les verse dans une jolie boîte en fer dont le couvercle bâille un peu. Une boîte n’est une protection que si elle ferme. Ouvrez-la dehors, regardez la face intérieure du couvercle, et gardez en bocal à joint ce qui est intact.',
        photo: photoVille('noiseau', 'derat-route-de-la-queue-en-brie.jpg', 'Champs cultivés de part et d’autre de la route de La Queue-en-Brie', 'La **route de La Queue-en-Brie** : noix et haricots gardés chez soi demandent une boîte qui ferme pour de bon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Queue_Brie_-_Noiseau_(FR94)_-_2022-04-10_-_2.jpg'),
      },
      {
        nom: 'Le bois Notre-Dame : le nid',
        texte: 'La commune se termine au sud par une forêt domaniale. Les oiseaux du bois ne connaissent pas la limite du jardin et bâtissent parfois sous une tuile ou derrière un volet. Un **nid abandonné** est une enveloppe comme une autre : dehors des brindilles, dedans des plumes, de quoi élever des larves de mite des vêtements. Si la chambre du haut perd sa laine alors que la penderie est impeccable, levez les yeux vers la rive du toit.',
        photo: photoVille('noiseau', 'derat-bois-notre-dame.jpg', 'L’allée Dauphine sous les arbres du bois Notre-Dame, au sud de Noiseau', 'Le **bois Notre-Dame** : un nid vide sous une tuile garde des plumes, donc un aliment pour les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Dauphine_-_Noiseau_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'L’allée de la Pépinière : la housse',
        texte: 'Derrière ses hautes haies taillées, un quartier résidentiel où l’on peut ranger large. La **housse à vêtements** rassure : tissu, fenêtre transparente, fermeture. Encore faut-il que le manteau soit entré propre. Une tache de sueur, quelques œufs dans un revers, et la housse devient une serre privée. Descendez la glissière jusqu’en bas, retournez le col, examinez l’ourlet. Le bas de la housse, où tombent les **petits grains** de la couleur du tissu, en dit parfois plus que le vêtement.',
        photo: photoVille('noiseau', 'allee-de-la-pepiniere.jpg', 'Deux hautes haies taillées de chaque côté de l’allée de la Pépinière', 'L’**allée de la Pépinière** : ouvrez les housses jusqu’en bas, les mites des vêtements laissent leurs traces au fond.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_P%C3%A9pini%C3%A8re_-_Noiseau_(FR94)_-_2022-04-10_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel insecte sort de la coque ? Les deux mites de Noiseau en quatre vues',
    intro: 'Le papillon n’est que l’emballage final de la larve. Observez-le, puis cherchez ce qu’il a quitté. Les couleurs vous diront s’il faut ouvrir des paquets ou des housses.',
    items: [
      {
        nom: 'Sortie d’un paquet : la pyrale des fruits secs',
        texte: 'Le nom latin de la **mite alimentaire** est Plodia interpunctella. Repérez la frontière sur l’aile, **claire d’un côté, cuivrée de l’autre**. Avant de voler, elle fut une chenille dans des noix, de la farine, du cacao ou des croquettes. Elle ne s’attaque ni aux pulls ni aux tapis : inutile d’ouvrir l’armoire pour elle.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** adulte : le paquet qu’elle a quitté peut sembler intact de l’extérieur.' },
      },
      {
        nom: 'Restée au fond du bocal mal fermé',
        texte: 'Un papillon mort dans un contenant prouve une chose : l’insecte y était avant vous. Videz-le sur une assiette. Des **grumeaux**, une toile, une chenille d’un blanc douteux ou rosé confirment l’infestation. Lavez le bocal, vérifiez le joint, et passez au contenant voisin sans supposer qu’il est épargné.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** dans un contenant : la fermeture n’était pas étanche, ou la denrée était déjà touchée.' },
      },
      {
        nom: 'Échappée d’une doublure : la mite des vêtements',
        texte: 'Un petit trait **doré** traverse la manche et disparaît. Adulte, elle ne se nourrit plus. Elle cherche l’ombre et une fibre où déposer de **40 à 50 œufs**. Entre la doublure et la laine, elle trouve les deux. Tâtez l’étoffe : une zone qui s’amincit sous les doigts précède le trou visible.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dans une veste doublée, elle disparaît en une seconde.' },
      },
      {
        nom: 'Ce qui reste quand la coque s’ouvre',
        texte: 'Fibres coupées net, **fourreaux** blanchâtres, poussière granuleuse : l’étoffe a servi de table et d’abri. Les larves se tiennent du côté caché, sous le col ou dans l’ourlet, ce qui explique la surprise. Si les débris sont des peaux velues et qu’aucune soie n’apparaît, la page des mites se ferme et celle de l’anthrène s’ouvre.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage abîmé par les larves** : l’envers est atteint avant l’endroit.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi l’apparence trompe : quatre idées à revoir sur les mites à Noiseau',
    paras: [
      '« **Le paquet est neuf.** » L’âge de l’achat ne garantit rien. Une denrée peut transporter des œufs dès le magasin, et l’éclosion survient entre deux et quatorze jours. Les courses du samedi peuvent donc livrer leurs premières larves dans la quinzaine. Verser le contenu dans un bocal transparent transforme une coque opaque en vitrine : vous verrez ce qui se passe, et l’éventuel problème restera enfermé.',
      '« **Le vêtement est sous plastique.** » Le film du pressing protège de la poussière. Il ne sert à rien si la pièce y est entrée avec des œufs, ou si le bas reste béant. La mite des vêtements prend son temps, d’un mois à deux ans pour son cycle complet. Un costume peut ainsi paraître sauf pendant deux hivers, puis révéler d’un coup un revers dévoré.',
      '« **La maison est récente.** » L’essentiel du parc noiséen a été achevé après 1970, et cela ne change pas grand-chose. L’insecte ne vient pas des murs : il voyage dans une denrée, un tapis, un coussin de plumes. Une construction moderne lui offre même une température régulière, ce qui convient à la mite alimentaire, dont le papillon apparaît vers 20 °C en toute saison.',
      '« **J’ai tout regardé.** » Presque. Il reste le socle du meuble, le dessus de la hotte, la boîte à thé, le coussin du chien garni de plumes, l’étui à chapeau. La règle est simple : si un objet a un dedans, il a droit à une vérification. C’est ce que fait le technicien, méthodiquement, là où l’on se contente d’un coup d’œil.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Noiseau (94880) : casser la coque en quatre coups',
    etapes: [
      { t: 'Regarder l’extérieur', x: 'Papillon, larve ou trou : une image nous suffit pour nommer l’insecte. Vous connaissez alors le prix, qui commence à **120 € TTC** pour une pièce, cuisine ou penderie. Une maison complète fait l’objet d’un devis ([tarifs mites en détail](/tarifs/mites)).' },
      { t: 'Ouvrir tout ce qui s’ouvre', x: 'Paquets, boîtes, housses, doublures, cartons, trappe : le technicien passe chaque enveloppe à la lampe. Il note celles qui sont habitées et celles qui ne le sont pas, pour ne traiter que ce qui doit l’être.' },
      { t: 'Vider et traiter le dedans', x: 'Le contenu perdu est emballé et sorti. **Aspiration** dans les plis et les rainures, **vapeur sèche** sur les surfaces solides, **froid** pour les étoffes précieuses. En dernier lieu, un **insecticide** dans les fentes du meuble, sans contact avec denrées, habits ou couchage.' },
      { t: 'Refermer pour de bon', x: 'Nous vous disons quels contenants conserver et lesquels changer. Un **piège à phéromones** surveille la pièce : il attire des mâles et révèle un reste d’activité. En cas de rechute sous **garantie 1 an**, le technicien repasse si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Noiseau (94880) : cinq coques trompeuses, imaginées pour l’exemple',
    cas: [
      { t: 'Le panier de noix sur le buffet', x: 'Situation type : des noix en coque, décoratives, et un papillon chaque soir. Rien ne se voit dehors. On en casse dix, trois contiennent de la soie. Le panier part en sac noué, le buffet est aspiré dans ses angles, et l’on surveille la cuisine voisine quelques semaines.' },
      { t: 'La veste impeccable, sauf dessous', x: 'Imaginons une veste en tweed dans sa housse. L’endroit est parfait ; sous le col, la laine a disparu. Nous examinons toute la rangée, écartons les pièces atteintes, préconisons le pressing ou le froid, puis traitons les fentes de l’armoire et le bas des plinthes.' },
      { t: 'Le coussin de plumes du canapé', x: 'Supposons des larves crème sur l’accoudoir et aucun lainage dans le salon. La taie s’ouvre, le garnissage est habité. Le coussin est isolé, le canapé aspiré couture par couture, passé à la vapeur sèche si son tissu l’accepte. La plume est un aliment que l’on ne soupçonne pas.' },
      { t: 'La boîte à thé héritée', x: 'Dans ce scénario, une collection de boîtes en métal décore une étagère. L’une contient encore des feuilles, reliées par des fils. Une seule source, dix boîtes à ouvrir. Le traitement est bref : tri, aspiration, vapeur, piège témoin, et des boîtes vides rendues à leur rôle décoratif.' },
      { t: 'Le distributeur d’un local collectif', x: 'Cas imaginé dans une salle partagée : des biscuits, un distributeur de céréales en vrac, un papillon contre la vitre. Le mécanisme garde des miettes à l’intérieur. Nous le vidons avec le responsable, isolons les réserves, complétons par un traitement des fissures et remettons une attestation.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Noiseau : qui prend en charge ce que l’on découvre à l’ouverture ?',
    paras: [
      'Le principe tient en une question : **à qui appartient l’enveloppe ?** Un paquet, un manteau, un tapis sont à l’occupant, qui paie donc le traitement. Il en va ainsi dans une maison en propriété comme dans un appartement loué, dès lors que l’insecte est arrivé avec des biens personnels.',
      'Un placard maçonné ou une cuisine équipée appartiennent au bailleur. S’ils contenaient déjà des cocons lors de l’entrée dans les lieux, l’article 6 de la loi du 6 juillet 1989 joue en faveur du **locataire** : un logement loué doit être décent, sans infestation d’espèces nuisibles ou parasites. Le site service-public.fr reprend ce critère. Ouvrez les meubles pendant l’état des lieux, pas la semaine suivante.',
      'Une gaine, un comble collectif, un local à vélos appartiennent à la **copropriété**. Le syndic commande le traitement, et la désinsectisation des parties communes figure sur la liste des charges récupérables. Nous fournissons une attestation qui précise ce qui a été ouvert et trouvé. Le partage des frais est expliqué pas à pas dans [notre article sur les nuisibles en location](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À partir de quel prix traitez-vous des mites à Noiseau ?', a: 'À partir de **120 € TTC** pour une cuisine ou une penderie. Le devis, gratuit, s’adapte ensuite au nombre de pièces, à la présence d’un sous-sol ou de combles et aux textiles à soigner ([comprendre nos prix](/tarifs/mites)).' },
    { q: 'Les noix de mon jardin peuvent-elles contenir des mites ?', a: 'Oui. Les fruits à coque figurent parmi les aliments de la mite alimentaire. Conservez-les dans un récipient clos et cassez-en quelques-unes de temps en temps. Un filet de soie à l’intérieur condamne le lot, même si les autres coques brillent.' },
    { q: 'Je vis en bordure du bois Notre-Dame : dois-je craindre des mites venues de la forêt ?', a: 'Vos denrées et vos lainages sont des suspects bien plus sérieux. Le lien possible avec le bois passe par les oiseaux : un nid délaissé sous votre toit contient des plumes, dont se nourrissent les larves de la mite des vêtements.' },
    { q: 'Mon appartement de Noiseau n’a ni cave ni grenier : où chercher le foyer ?', a: 'Dans tout ce qui se ferme : cagibi, coffre de banquette, valise, boîte à chaussures, housse, tiroir sous le lit. En cuisine, ajoutez le tiroir du bas et l’arrière du four. Moins il y a de pièces, plus chaque contenant compte.' },
    { q: 'Une farine achetée au moulin ou en vrac est-elle plus exposée ?', a: 'La mite alimentaire a une préférence pour les farines grossières. Le mode de vente importe moins que la suite : inspectez la farine à l’arrivée, versez-la dans un bocal à joint et consommez-la avant d’en racheter.' },
    { q: 'Nous avons un poêle dans le salon à Noiseau : la chaleur aggrave-t-elle les mites ?', a: 'Elle peut les accélérer. La mite alimentaire a besoin d’environ 20 °C pour donner un papillon, et les larves de la mite des vêtements se développent mieux vers 28 °C. Éloignez donc réserves et lainages de la source de chaleur.' },
    { q: 'Ma cabane de jardin contient des sacs de graines : faut-il la traiter aussi ?', a: 'On commence par ouvrir les sacs. S’ils sont sains, un bidon étanche suffit à les protéger. S’ils sont atteints, ils partent, et la cabane est aspirée dans ses angles. Un traitement plus poussé se décide au vu des cocons.' },
    { q: 'Comment savoir si un paquet fermé est infesté sans l’ouvrir ?', a: 'On ne le peut pas vraiment. Un sachet transparent laisse voir des amas ou des fils, un carton ne montre rien. Ouvrez-le au-dessus d’un plateau clair. Dans l’incertitude, transvasez en bocal et observez : ce qui bouge restera dedans.' },
    { q: 'Les larves peuvent-elles vivre dans un oreiller ?', a: 'Celles de la mite des vêtements consomment les plumes, donc un oreiller garni de plumes peut les intéresser, surtout s’il ne sert plus. N’y pulvérisez rien. Lavage à chaud si l’étiquette l’autorise, ou froid prolongé en sac fermé.' },
    { q: 'Quelle différence entre un cocon et un fourreau ?', a: 'Le cocon est la loge où la larve devient papillon ; chez la mite alimentaire, il se trouve dans un angle ou une fente. Le fourreau est un tube de soie qu’habite la larve de la mite des vêtements pendant qu’elle mange. Le premier se cherche en haut, le second sur l’étoffe.' },
    { q: 'Mes enfants ont mangé des biscuits où j’ai vu un ver : est-ce grave ?', a: 'Aucune maladie connue n’est transmise par la mite alimentaire. Jetez le paquet, car un aliment souillé ne se consomme pas, et contactez un médecin ou un pharmacien si quelqu’un se sent mal. Contrôlez ensuite les goûters rangés à côté.' },
    { q: 'Pourquoi mes vêtements d’été sont-ils épargnés ?', a: 'Le coton et le lin sont des fibres végétales. Les larves cherchent une matière animale : laine, soie, plumes, fourrure, cuir ou feutre. Un maillot de soie rangé au milieu du coton peut, lui, être choisi.' },
    { q: 'Faut-il passer toute la garde-robe au congélateur ?', a: 'Non, seulement les pièces animales suspectes et fragiles. Comptez deux semaines au moins, de −18 à −20 °C, dans un sac étanche. Le linge courant supporte un traitement plus rapide : lavage à chaud ou sèche-linge.' },
    { q: 'Les coques de noix, les marrons ou la lavande repoussent-ils les mites ?', a: 'N’y comptez pas pour arrêter une infestation. Même un placard en cèdre est rarement efficace selon l’université du Kentucky. Un parfum couvre une odeur, il n’ôte ni les œufs du revers ni les larves du paquet.' },
    { q: 'J’ai retrouvé des boules blanches dans une boîte à chapeau : que faire ?', a: 'Ne les replacez pas parmi vos vêtements. Certaines anciennes boules sont au paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008. Sortez-les de la chambre et contrôlez le chapeau, car le feutre nourrit les larves.' },
    { q: 'Vos pièges montrent des papillons collés : est-ce bon signe ?', a: 'C’est une information. Des mâles volent encore, donc une activité persiste. Si le nombre décroît de semaine en semaine, le traitement fait effet. S’il stagne, une enveloppe nous a échappé et nous la cherchons.' },
    { q: 'Combien de temps dure l’inspection d’une maison noiséenne ?', a: 'Elle dépend du nombre de contenants, pas de la surface au sol. Une cuisine ordonnée se parcourt vite ; un sous-sol garni de cartons demande de la patience. Vos photos nous permettent de prévoir le temps du traitement.' },
    { q: 'Vous déplacez-vous pour des mites à Ormesson ou à La Queue-en-Brie ?', a: 'Oui, dans les trois communes voisines : [mites à La Queue-en-Brie](/mites/la-queue-en-brie), [mites à Ormesson-sur-Marne](/mites/ormesson-sur-marne) et [mites à Sucy-en-Brie](/mites/sucy-en-brie). Le [service mites en Île-de-France](/services/mites) couvre les autres.' },
    { q: 'Peut-on obtenir un passage en soirée à Noiseau ?', a: 'Oui, en soirée comme le dimanche, sans supplément. Indiquez l’adresse, le nombre de pièces et les textiles qui vous inquiètent. Si vous rentrez tard en bus ou en voiture, dites-nous à partir de quelle heure vous êtes chez vous.' },
    { q: 'Que dire au téléphone à l’exterminateur ?', a: 'Ce que vous avez vu, où, et ce que vous n’avez pas encore ouvert. Appelez le **07 68 07 72 19** ou envoyez sur WhatsApp une photo de l’insecte et une autre du placard. L’identification et le devis sont gratuits.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_VILLE, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Noiseau (94880) : sept vérités sous la coque',
      points: [
        '**Une enveloppe intacte** ne prouve rien : sac, housse et carton s’ouvrent.',
        '**Cuisine** : ailes claires puis cuivrées, soie dans les denrées sèches.',
        '**Penderie** : papillon doré, fourreaux et trous sous les cols.',
        '**Tarif** : 120 € TTC pour commencer, devis gratuit pour davantage ([prix](/tarifs/mites)).',
        '**Techniques** : tri, aspiration, vapeur sèche, froid, produit ciblé en complément.',
        '**Interdits** : rien de pulvérisé sur l’assiette, l’habit ou l’oreiller.',
        '**Réactivité** : une urgence se signale 7j/7, la garantie dure un an.',
      ],
    },
    barometre: 'Aucun chiffre sans origine : universités, organismes publics et encyclopédie sont cités plus bas. Avant d’ouvrir vos placards, jetez un œil à [nos repères pour distinguer les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Ce que vous avez trouvé n’a ni ailes ni soie ? D’autres insectes habitent les placards. La page [identifier un nuisible en photo](/identifier-nuisible) aide à faire le tri.',
    methodes: {
      titre: 'Traitement anti-mites : ce que chaque méthode fait à l’intérieur des choses',
      intro: 'Une surface se nettoie, un volume se traite. Nous choisissons la technique capable d’atteindre l’endroit où vit la larve.',
      items: [
        { t: 'Ouvrir et trier', x: 'Le geste de base, à refaire pour chaque contenant. Il supprime la nourriture et donne au technicien une carte du foyer.' },
        { t: 'Aspirer les plis', x: 'Fond de sac, couture de canapé, trou de taquet, repli de tapis : là se tiennent cocons et œufs. La buse fine les extrait à sec.' },
        { t: 'Chauffer la surface', x: 'La vapeur sèche convient au bois stratifié, aux joints, aux assises robustes. Son effet s’arrête où la chaleur s’arrête, d’où l’intérêt d’ouvrir avant.' },
        { t: 'Refroidir le volume', x: 'Le froid gagne le cœur d’une peluche, d’un coussin ou d’un manteau plié, pourvu qu’on lui laisse le temps nécessaire.' },
        { t: 'Traiter l’interstice', x: 'Un insecticide professionnel, posé par un technicien Certibiocide, vise la fente que ni la buse ni la vapeur ne rejoignent.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi une société de désinsectisation voit ce que l’on ne voit pas à Noiseau',
      items: [
        { t: 'L’habitude des cachettes', x: 'Doublure, socle, boîte décorative, coussin : nous savons quelles enveloppes ouvrir et dans quel ordre.' },
        { t: 'Le respect des objets', x: 'Une étole de famille ou une boîte ancienne se manipulent avec soin. On vous demande avant de toucher.' },
        { t: 'Un tarif annoncé', x: 'Vous connaissez le prix de départ et ce qui le ferait évoluer, avant tout rendez-vous.' },
        { t: 'La mesure', x: 'Pas de produit par principe : l’état du foyer décide du traitement, et le technicien vous explique pourquoi.' },
        { t: 'Le tact', x: 'Venue en véhicule neutre sur demande. Des mites dans un placard ne regardent pas la rue.' },
        { t: 'Le document', x: 'L’attestation mentionne l’insecte et les pièces traitées, pour votre dossier ou celui du bailleur.' },
      ],
    },
    attente: {
      titre: 'Mites à Noiseau : que faire, et que laisser fermé, avant le technicien',
      faire: [
        'Ouvrir un **échantillon** : un paquet, une housse, un coussin.',
        'Photographier l’**intérieur**, pas seulement l’emballage.',
        'Mettre le **contenant suspect** entier dans un sac noué.',
        'Vérifier les **joints** des bocaux déjà en service.',
        'Repérer les objets garnis de **plumes** ou de feutre.',
      ],
      eviter: [
        'Transvaser une denrée **sans la regarder**.',
        'Replacer un vêtement **non lavé** dans sa housse.',
        'Remplir le cagibi de **vapeurs d’insecticide**.',
        'Scotcher un **carton douteux** pour ne plus y penser.',
        'Faire confiance à une **odeur** de cèdre ou de lavande.',
      ],
      note: 'Dans la doublure, des peaux velues et vides, sans fil ? Vous avez ouvert la bonne coque, mais sur un autre insecte : voyez [d’où viennent les anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Pour un traitement des mites à Noiseau, le devis tient compte de ce qu’il faut ouvrir : une étagère de paquets, une penderie de housses ou un sous-sol de cartons ne réclament pas le même travail.',
    garantie: {
      titre: 'Une coque oubliée ? La garantie prend le relais à Noiseau',
      paras: [
        'Il arrive qu’un cocon, posé derrière un cadre ou dans une charnière, s’ouvre après l’intervention. Le papillon qui en sort n’a plus de réserve à coloniser si vos denrées sont closes. Notez-le, sans vous précipiter sur un produit.',
        'Une larve neuve ou un fourreau récent indique au contraire qu’un contenant n’a pas été ouvert. Pendant **un an**, nous revenons le chercher et poursuivons le traitement si besoin. De votre côté, deux engagements : des récipients étanches et des lainages nettoyés avant la housse.',
      ],
    },
    pros: {
      titre: 'Professionnels de Noiseau : contrôler les emballages avant que les mites ne s’installent',
      intro: 'Une palette filmée inspire confiance, comme une noix. Nous intervenons sur devis dans les locaux où l’on stocke, vend, sert ou loue ([solutions pour les entreprises](/professionnels)).',
      items: [
        { t: 'Commerces de bouche', x: 'Ouverture des lots suspects avec le responsable, nettoyage des rayonnages, traitement des fissures. La maîtrise des nuisibles relève du règlement (CE) n° 852/2004.' },
        { t: 'Restauration scolaire et goûters', x: 'Bacs à céréales, réserves de biscuits, cartons entamés : contrôle hors présence des enfants, puis attestation.' },
        { t: 'Exploitations agricoles', x: 'Sacs d’aliments pour animaux et semences conservées : repérage des toiles, évacuation du lot atteint, assainissement des angles.' },
        { t: 'Meublés et chambres d’hôtes', x: 'Oreillers en plumes, tapis, plaids : nous vérifions les garnissages entre deux séjours et traitons sans perturber les réservations.' },
      ],
    },
    prevention: {
      titre: 'Choisir de bonnes enveloppes : cinq habitudes contre les mites pour les Noiséens',
      items: [
        { t: 'Préférer le transparent', x: 'Un bocal en verre à joint se contrôle sans se dévisser. L’emballage d’origine peut partir au recyclage.' },
        { t: 'Dater d’un trait de feutre', x: 'Une date sur le couvercle évite les fonds de réserve éternels, ceux que l’on retrouve habités.' },
        { t: 'Fermer du propre', x: 'La housse protège un vêtement lavé. Elle enferme le problème si le vêtement ne l’est pas.' },
        { t: 'Vider avant de décorer', x: 'Boîtes anciennes, paniers, vases d’épis : un contenu végétal ou alimentaire se surveille, ou se retire.' },
        { t: 'Rouvrir une fois l’an', x: 'Cartons, valises, coffres : un passage en revue, un coup d’aspirateur, puis on referme en connaissance de cause.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Noiseau (94880) : appelez quand la coque craque',
      paras: [
        'Des larves dans la réserve d’une cantine, une fourrure qui se vide de ses poils, une location à rendre dans deux jours : l’**urgence** se juge à ce que vous pouvez perdre. Nous vous aidons à isoler le bon contenant dès le premier échange.',
        'Joignez le **07 68 07 72 19**, tous les jours, ou WhatsApp pour une photo. Un **exterminateur de mites** prépare le traitement et convient avec vous du moment de sa venue à Noiseau.',
      ],
    },
    mairieNote: 'La **mairie de Noiseau** n’a pas à intervenir pour un paquet ou une penderie infestés. Tournez-vous vers votre **syndic** ou votre **propriétaire**. Elle peut être alertée au sujet d’un logement insalubre ou déserté dont les nuisibles se répandent.',
  },
}

export default fiche
