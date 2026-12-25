// Mites à Sceaux (25/12/2026). Angle : le conservateur. Une maison tenue comme une collection : constat d’état, réserve, quarantaine, soin adapté à la matière, veille ; la laine d’abord, l’office ensuite.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/sceaux.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92071', 'Sceaux')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un tapis hérité, une étole de soie, un manteau au col de fourrure : chaque maison possède sa petite collection. Les mites aussi la connaissent. À Sceaux, ville qui protège son patrimoine, nous abordons vos lainages et vos provisions avec la rigueur d’un conservateur : on constate, on isole, on soigne chaque matière à sa façon, puis on veille.',
  societe: {
    titre: 'Mites à Sceaux (92330) : une société de désinsectisation au service de vos lainages et de vos placards',
    paras: [
      'Un conservateur ne jette pas un tissu parce qu’il est percé, et n’y vaporise rien non plus. Il cherche ce qui l’attaque, éloigne la pièce du reste, puis choisit un soin que la matière supporte. Nous travaillons dans le même esprit. L’adversaire principal s’appelle **mite des vêtements** : un petit papillon doré dont les larves consomment laine, soie, fourrure, plumes, feutre et cuir. L’adulte, lui, ne se nourrit pas. Le voir voler, c’est apprendre que la collection est déjà entamée.',
      'L’autre espèce visite l’office plutôt que la garde-robe. La **mite alimentaire** élève ses larves dans la farine, les amandes, le chocolat, le thé ou les épices. Elle ne touchera jamais à votre tapis, et la première ignore votre semoule. Notre **société de désinsectisation** établit donc deux constats distincts quand les deux insectes sont signalés, avec un traitement pour chacun.',
      'La commune a fait classer **six secteurs** comme site patrimonial remarquable, d’après Wikipédia, du centre ancien au lotissement du Parc de Sceaux. Derrière ces façades, les intérieurs sont très variés, et nos techniciens **Certibiocide** s’y adaptent. Partis de **Saint-Maurice**, ils se rendent à Sceaux du lundi au dimanche, au même prix. Au jardin, d’autres larves réclament d’autres soins : voyez les [chenilles processionnaires à Sceaux](/chenilles-processionnaires/sceaux).',
    ],
  },
  chiffres: [
    { valeur: '20 884', texte: 'Scéens sur 3,60 km², dont une large part occupée par le parc : les intérieurs se concentrent autour du centre, de Robinson et des Blagis.', source: GEO },
    { valeur: '20,5 %', texte: 'de maisons individuelles en 2018, à côté de 77 % d’appartements : une adresse sur cinq a son propre toit, donc parfois ses propres nids et son propre grenier.', source: wiki('Sceaux (Hauts-de-Seine)', 'logement en 2018 : 20,5 % de maisons, 77 % d’appartements') },
    { valeur: '−18 à −20 °C', texte: 'pendant deux semaines au moins : le régime de froid qu’English Heritage recommande pour des textiles de collection.', source: EH_FROID },
    { valeur: '40 à 50 œufs', texte: 'pour une femelle de mite des vêtements : une seule ponte suffit pour installer un foyer dans un tapis.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Sceaux, secteur par secteur : ce que les mites convoitent dans chaque intérieur',
    intro: 'Maisons en meulière, immeubles anciens, résidences récentes : chaque type de logement conserve autre chose, ailleurs. Nous adaptons l’inspection à ces réserves domestiques.',
    zones: [
      {
        nom: 'Le centre ancien et la rue Houdan',
        texte: 'Sceaux a sa **rue piétonne** depuis **1974**, selon Wikipédia. Au-dessus des boutiques, les immeubles anciens ont des planchers qui ont vécu et des placards ménagés dans l’épaisseur des murs. Une larve de mite des vêtements peut y trouver un tapis rarement levé, une plinthe disjointe, un fond d’armoire où tombent les fibres. Nous commençons par le sol : **bords et dessous des tapis**, puis meubles lourds, puis penderie. Le plafond de la cuisine vient en dernier.',
        photo: photoVille('sceaux', 'immeuble-rue-houdan.jpg', 'Un immeuble d’angle en brique et pierre, rue Houdan à Sceaux', 'Un **immeuble de la rue Houdan** : dans l’ancien, l’examen des mites commence au ras du parquet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Immeuble_112_Rue_Houdan_-_Sceaux_(FR92)_-_2023-03-19_-_1.jpg'),
      },
      {
        nom: 'La halle du marché et l’office des Scéens',
        texte: 'Sous la **halle de brique rouge**, on peut trouver de quoi remplir un garde-manger, et la **mite alimentaire** ne demande pas mieux. Un conservateur dirait que toute acquisition passe par un examen. Appliquez la règle aux fruits secs, aux légumineuses et aux farines : regard à la lumière, contenant propre, fermeture étanche, et rien ne rejoint l’étagère avant ce contrôle. Quand l’insecte est déjà installé, nous reprenons l’inventaire paquet par paquet.',
        photo: photoVille('sceaux', 'halles-du-marche.jpg', 'La halle du marché de Sceaux, en briques rouges avec de grandes verrières cintrées', 'La **halle du marché** : une denrée sèche se contrôle avant d’entrer dans la réserve, comme toute acquisition.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Halles_March%C3%A9_-_Sceaux_(FR92)_-_2023-03-19_-_1.jpg'),
      },
      {
        nom: 'Les maisons en meulière, près du parc',
        texte: 'Brique, pierre, **meulière**, volets et grands arbres : ces maisons ont des combles, une cave, des chambres que l’on n’ouvre pas chaque jour. La mite des vêtements y dispose de deux sources que l’appartement n’a pas : la **malle du grenier** et le **nid d’oiseau** abandonné sous les tuiles, garni de plumes. Nous montons d’abord. Traiter une armoire du premier étage en laissant le grenier en l’état reviendrait à restaurer un tableau sous une gouttière.',
        photo: photoVille('sceaux', 'rue-des-imbergeres.jpg', 'Maisons en brique et pierre, façade de meulière à volets et grand arbre dans la rue des Imbergères à Sceaux', 'La **rue des Imbergères** : dans une maison ancienne, l’enquête sur les mites part du grenier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Imberg%C3%A8res_-_Sceaux_(FR92)_-_2023-08-06_-_1.jpg'),
      },
      {
        nom: 'Les Blagis et le nord de la commune',
        texte: 'À la limite de Fontenay-aux-Roses, le long de l’ancien ru de la Fontaine du Moulin, passé sous terre dans les années 1950, les immeubles sont plus présents. En collectif, la réserve d’un voisin peut menacer la vôtre : une **mite alimentaire** franchit un palier sans difficulté. Nous notons les étages concernés, contrôlons les gaines et les angles de plafond, et nous écrivons au **syndic** ou au **bailleur** ce qui dépend de lui.',
        photo: photoVille('sceaux', 'sentier-fontaine-du-moulin.jpg', 'Le sentier de la Fontaine-du-Moulin à Sceaux entre deux murets surmontés de grilles et de canisses', 'Le **sentier de la Fontaine-du-Moulin**, du nom du ru disparu : au nord de Sceaux, la recherche se fait parfois à l’échelle de l’immeuble.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Fontaine_Moulin_-_Sceaux_(FR92)_-_2023-08-06_-_1.jpg'),
      },
      {
        nom: 'Robinson, au bout de la ligne',
        texte: 'La gare de **Robinson** est le terminus d’une branche du RER B. Une valise qui rentre, une couverture rapportée, un coussin prêté : ce qui voyage peut porter des œufs. Un établissement de conservation garde toute arrivée à l’écart le temps de l’examiner. Chez vous, l’entrée ou le palier suffisent : on ouvre, on examine, on lave, puis on range. Si vos trous ont commencé après une arrivée précise, dites-le-nous, c’est un fil très solide.',
        photo: photoVille('sceaux', 'gare-de-robinson.jpg', 'Le bâtiment de la gare de Robinson à Sceaux, toit d’ardoise, lucarnes et cheminées', 'La **gare de Robinson**, terminus : tout textile qui arrive mérite un examen avant de rejoindre l’armoire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Robinson_-_Sceaux_(FR92)_-_2023-08-06_-_4.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fiches d’identification : les mites que l’on peut rencontrer dans une maison de Sceaux',
    intro: 'Quatre fiches, comme au dos d’une vitrine. Comparez sans toucher, photographiez de près, et si l’attribution vous échappe, notre équipe la donne sans frais sur WhatsApp.',
    items: [
      {
        nom: 'Fiche 1. Pyrale des fruits secs',
        texte: '**Lieu de découverte** : cuisine, cellier. **Signe distinctif** : aile claire à l’attache, teinte de cuivre à l’extrémité. Cette mite alimentaire se tient immobile sur un mur, puis repart en vol irrégulier. Elle confie au moins une **centaine d’œufs**, parfois trois cents, à une denrée sèche. L’éclosion prend entre deux et quatorze jours, d’où l’intérêt d’agir dès le premier spécimen.',
        photo: { ...PH_PYRALE, legende: 'Fiche 1 : la **pyrale des fruits secs**, gris clair et cuivre, visiteuse de l’office.' },
      },
      {
        nom: 'Fiche 2. La même, spécimen sec',
        texte: '**État** : terni, ailes parfois cassées, partage des couleurs encore lisible. **Provenance** : étagère, rebord, luminaire. Un tel spécimen a une valeur d’archive, mais il ne date pas l’infestation à lui seul. Examinez le voisinage : voile de soie, poudre en grumeaux, chenille **rosée ou blanchâtre** montant vers la corniche. Leur présence prouve que la population vit encore.',
        photo: { ...PH_PLODIA, legende: 'Fiche 2 : un **spécimen sec** de mite alimentaire, reconnaissable à la limite nette entre ses deux teintes.' },
      },
      {
        nom: 'Fiche 3. Mite des vêtements',
        texte: '**Dimensions** : 7 à 10 mm. **Couleur** : or pâle, uniforme. **Comportement** : fuite devant la lumière, course dans les plis. C’est l’espèce la plus redoutée d’un amateur de textiles, bien que l’adulte ne mange rien. Sa descendance suffit : une larve **blanc crème** pouvant approcher 1,3 cm, armée d’une patience qui va jusqu’à deux ans.',
        photo: { ...PH_TINEOLA, legende: 'Fiche 3 : la **mite des vêtements**, or pâle, discrète, ennemie des étoffes de laine et de soie.' },
      },
      {
        nom: 'Fiche 4. Constat d’état d’un lainage',
        texte: '**Altérations** : lacunes aux contours irréguliers, surface tondue, fils coupés. **Dépôts** : soie en tubes ou en nappes, grains de la couleur de la teinture. **Zones à examiner** : col, revers, coutures, ourlets. Une altération comparable sans soie, avec de petites dépouilles velues, s’attribue à un autre insecte, que présente notre page sur [l’anthrène](/blog/anthrenes-origine-traitement).',
        photo: { ...PH_DEGATS, legende: 'Fiche 4 : **altérations d’une laine** par des larves de mites, avec les dépôts qui les accompagnent.' },
      },
    ],
  },
  local: {
    titre: 'Quatre fragilités des intérieurs de Sceaux face aux mites',
    paras: [
      '**Les pièces que l’on n’ouvre pas.** Chambre d’un enfant parti, bureau du fond, maison laissée quelques semaines : une larve y mange sans être dérangée. L’université du Kentucky l’observe pour les vêtements, ceux que l’on porte régulièrement sont rarement atteints. La même logique vaut pour un tapis sur lequel personne ne marche. Entrer, ouvrir les volets, déplacer un fauteuil : ces gestes très simples font déjà partie de la conservation.',
      '**Les objets que l’on garde par affection.** Un uniforme, une robe d’enfant, un plaid tricoté. Rangés tels quels, ils gardent leur histoire et aussi leurs traces de sueur. Or ces traces attirent les larves. Un textile que l’on veut transmettre mérite d’être nettoyé une dernière fois avant sa housse, puis regardé une fois l’an. Le geste paraît modeste ; il évite de découvrir, le jour où l’on veut offrir la pièce, qu’il n’en reste que la doublure.',
      '**Le confort des pièces chauffées.** Les larves de la mite des vêtements progressent au mieux près de **28 °C**. Un placard adossé à une cheminée en service ou à un tuyau de chauffage peut s’en approcher. Pour la mite alimentaire, un seuil de 20 °C environ suffit à l’envol, et une cuisine habitée l’atteint sans effort en plein mois de janvier. L’hiver ne nettoie donc rien à votre place.',
      '**La confiance dans les vieux remèdes.** Coffre en cèdre, lavande, boules d’autrefois : l’armoire sent bon ou sent fort, et l’on risque de ne plus vérifier. Le cèdre est rarement efficace, d’après la même université, et le **paradichlorobenzène** n’est plus permis comme biocide en Europe depuis 2008. Une collection se protège par l’examen et par la propreté. Les parfums, au mieux, accompagnent.',
    ],
  },
  intervention: {
    titre: 'Constat, isolement, soin, veille : notre traitement des mites à Sceaux (92330)',
    etapes: [
      { t: 'Constat d’état', x: 'Vos photos ouvrent le dossier : insecte, dégât, vue de la pièce. Nous attribuons l’espèce et vous indiquons le budget, **dès 120 € TTC pour une pièce**. Une maison, plusieurs penderies ou un local professionnel reçoivent un devis gratuit ([tarifs du traitement contre les mites](/tarifs/mites)).' },
      { t: 'Isolement', x: 'Sur place, le technicien sépare le sain, le douteux et l’atteint, chacun dans son emballage. Il recherche ensuite l’origine : tapis, malle, nid, sac de graines, paquet entamé. Rien ne circule d’une chambre à l’autre tant que le foyer n’est pas établi.' },
      { t: 'Soin de la pièce et des objets', x: 'Les surfaces sont **aspirées**, puis traitées à la **vapeur sèche** quand elles la tolèrent. Les étoffes sont orientées vers le lavage à chaud, le nettoyage à sec ou le **froid**. Un **insecticide** peut compléter dans les fentes du bâti ou du meuble, sans jamais approcher un tissu, un lit ou une denrée.' },
      { t: 'Veille', x: 'Un **piège à phéromones** tient lieu de gardien : il signale des mâles, il n’en vient pas à bout. Vous disposez d’une attestation, d’un ordre de rangement et d’une **garantie d’un an**. Un nouveau passage a lieu si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Sceaux (92330) : cinq objets, cinq dossiers types',
    cas: [
      { t: 'Le tapis du salon', x: 'Dossier type : la partie visible est intacte, le bord caché sous la bibliothèque est rasé. On ne le roule pas pour le descendre à la cave. On l’aspire des deux côtés, on teste la vapeur sur un angle, on y renonce si la teinture bouge. Le parquet dessous reçoit le même soin.' },
      { t: 'L’étole de soie', x: 'Imaginons une étole fine, avec trois trous et un fourreau. Pas de machine, pas de chaleur. Elle est emballée à plat dans un sac étanche et passe au moins **deux semaines** au grand froid. Pendant ce temps, le tiroir est vidé, aspiré, ses rainures traitées.' },
      { t: 'Le fauteuil garni de crin et de laine', x: 'Dossier type d’un siège ancien d’où sortent des papillons dorés. La source est dans la garniture. Le technicien examine le dessous, aspire les plis, propose la vapeur si le tissu l’accepte, et vous oriente vers un artisan quand la garniture doit être ouverte.' },
      { t: 'La boîte à thé et le cacao', x: 'Imaginons une cuisine soignée où tout est rangé en boîtes métalliques. L’une ferme mal. Les larves de mite alimentaire y ont vécu, puis ont gagné la corniche. On jette le contenu, on lave la boîte, on retire les cocons en hauteur et l’on contrôle les voisines une à une.' },
      { t: 'La maison de famille avant la vente', x: 'Dossier type : plusieurs générations de linge, des tapis roulés, un grenier. Les héritiers veulent partager vite. Nous proposons un ordre, d’abord les pièces de laine à conserver, puis celles à donner, enfin le bâti, pour que les mites ne soient pas du partage.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Sceaux : propriétaire occupant, bailleur ou syndic, qui commande le traitement ?',
    paras: [
      'Près d’un Scéen sur deux est **propriétaire** du logement où il vit (48,4 % en 2018, d’après Wikipédia). Pour lui, pas d’intermédiaire : il appelle, il choisit, il règle le traitement. Une dépense utile, surtout si un tapis ou des lainages de prix sont en jeu.',
      'Le **locataire** paie en principe pour les mites arrivées avec ses achats ou ses textiles. Mais le propriétaire doit lui avoir remis un logement exempt d’espèces nuisibles et de parasites, selon la loi du **6 juillet 1989**, article 6, et répondant aux critères de décence rappelés par service-public.fr. Une moquette infestée laissée en place, un placard plein de cocons : ces constats se font dès l’arrivée, par écrit.',
      'Le **syndic** intervient pour ce qui se partage, combles communs, caves, toiture. Les frais de désinsectisation de ces espaces peuvent être récupérés par le bailleur au titre des charges. Notre attestation situe le foyer et peut être jointe à un courrier. Les cas limites sont expliqués dans [nuisibles : qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget faut-il pour un traitement contre les mites à Sceaux ?', a: 'Il débute à **120 € TTC** quand une seule pièce est concernée, cuisine ou penderie. Une maison avec grenier, plusieurs armoires ou un commerce demandent un devis, toujours gratuit. Ni le soir ni le dimanche ne l’augmentent ([tarifs mites](/tarifs/mites)).' },
    { q: 'Peut-on sauver un tapis ancien attaqué par les mites ?', a: 'Dans bien des cas, oui, si la trame tient. Il faut l’aspirer recto verso, puis choisir entre vapeur sèche et froid selon la teinture. Les fibres mangées ne repoussent pas : une réparation relève d’un restaurateur de tapis. Notre rôle est d’arrêter les larves, et de vous dire si l’effort en vaut la peine.' },
    { q: 'Je vis dans une maison en meulière près du parc : par où entrent les mites des vêtements ?', a: 'Par un objet, ou par le toit. Un lainage infesté est la première hypothèse. La seconde est un nid abandonné sous la couverture, dont les plumes nourrissent les larves. Celles-ci passent ensuite dans les chambres hautes. L’inspection des combles fait partie de la visite quand on peut y monter.' },
    { q: 'Les arbres du parc de Sceaux envoient-ils des mites dans les logements ?', a: 'Non. Les mites de la maison vivent de denrées sèches ou de fibres animales, pas de feuillage. D’autres papillons peuvent entrer un soir d’été sans conséquence pour vos pulls. Une photo permet de séparer le visiteur de l’occupant.' },
    { q: 'Mon immeuble est dans le centre ancien : l’insecticide risque-t-il d’abîmer le parquet ?', a: 'Nous n’en répandons pas sur un parquet. Entre les lames, l’aspiration passe d’abord. Si une application est nécessaire, elle se limite à une fente ou à l’arrière d’une plinthe, en quantité mesurée. Une boiserie peinte ou cirée est signalée avant le début du traitement.' },
    { q: 'J’ai hérité de fourrures : comment les protéger des mites ?', a: 'Faites-les nettoyer par un professionnel, puis rangez-les en housse fermée, dans un placard contrôlé. La fourrure figure parmi les matières que mangent les larves. Si vous repérez des poils qui se détachent par plaques ou de la soie à la base, isolez la pièce et montrez-la-nous en photo.' },
    { q: 'Dois-je déplacer ma bibliothèque pour contrôler le tapis ?', a: 'Pas seul, si elle est lourde. Glissez une lampe au ras du sol et photographiez le bord caché. Une zone usée en ligne droite sous un meuble ne vient pas du passage : ce peut être un indice de larves. Le technicien verra avec vous ce qui doit être déplacé.' },
    { q: 'Je reviens à Sceaux après plusieurs semaines d’absence : que vérifier en premier ?', a: 'La cuisine, plafond compris, puis la penderie la moins ouverte. Après une absence, les insectes ont eu la paix. Comptez les papillons, ouvrez les denrées entamées, examinez un lainage à plat sur un drap clair. Photographiez toute trace avant de ranger.' },
    { q: 'J’achète du vrac au marché : comment ne pas contaminer ma réserve ?', a: 'Une denrée nouvelle va dans un récipient propre et vide, à fermeture étanche, jamais sur l’ancienne. Si un doute existe, gardez-la à part deux semaines, ou passez un petit sachet quatre jours à **−18 °C**. Une larve enfermée dans un seul bocal ne gâche que ce bocal.' },
    { q: 'La mite des vêtements s’attaque-t-elle aux rideaux, aux livres, aux meubles ?', a: 'Elle vise les fibres animales. Un rideau de laine ou de soie est exposé, un voilage synthétique ne l’intéresse pas. Un siège garni de laine, de plumes ou de feutre peut l’abriter. Pour des trous dans du bois ou du papier, un autre insecte est à chercher.' },
    { q: 'Les chapeaux de feutre et les objets en cuir sont-ils menacés aussi ?', a: 'Oui, le feutre et le cuir font partie de ce que mangent les larves, avec la laine, la soie, la plume et la fourrure. Un chapeau oublié sur une étagère haute est même une source classique. Regardez la bordure intérieure, là où la peau a laissé sa trace, puis rangez-le propre, en boîte fermée.' },
    { q: 'Combien de fois par an faut-il inspecter une garde-robe ?', a: 'Une vraie vérification au changement de saison est un bon rythme, avec un coup d’œil supplémentaire pour les pièces rares. Dépliez, regardez cols et coutures, passez l’aspirateur dans l’armoire. Un lainage propre, sorti de temps en temps, est déjà bien défendu.' },
    { q: 'Un congélateur domestique convient-il pour traiter une pièce fragile ?', a: 'Oui, s’il descend entre **−18 et −20 °C** et si l’objet y entre sans être plié de force. Sac étanche, air chassé, deux semaines au minimum, puis retour lent à température, toujours emballé. Pour une étoffe précieuse ou peinte, demandez d’abord l’avis d’un restaurateur textile.' },
    { q: 'Pourquoi ne pulvérisez-vous rien sur les vêtements ?', a: 'Parce que l’université du Kentucky le déconseille, comme sur la literie, et que d’autres moyens existent. Un vêtement touche la peau. Il se lave, se nettoie à sec, se passe au sèche-linge ou au froid. Le traitement insecticide, lui, reste dans le bâti.' },
    { q: 'Des larves au plafond de la cuisine, est-ce la même espèce que dans mon armoire ?', a: 'Non. Celles qui grimpent au plafond de la cuisine sont des larves de mite alimentaire en quête d’un coin pour leur cocon. Celles de l’armoire restent sur l’étoffe, dans un tube de soie. Le [comparatif des deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les montre côte à côte.' },
    { q: 'Puis-je consommer des noix qui ont voisiné avec un paquet infesté ?', a: 'Si leur emballage est intact et leur contenu net, oui. Ouvrez, versez dans une assiette, cherchez de la soie ou des grains collés. À la moindre trace, le paquet part dehors. En cas de doute sur votre santé après en avoir mangé, un pharmacien ou un médecin vous répondra.' },
    { q: 'Quelle différence entre un piège à phéromones et un traitement ?', a: 'Le premier observe, le second supprime. Le piège retient quelques mâles et laisse femelles et larves en place. Le traitement retire la source, assainit les fentes et soigne les textiles. Nous employons le premier pour vérifier le second.' },
    { q: 'Les mites partent-elles si je laisse la lumière allumée dans le placard ?', a: 'La mite des vêtements évite la clarté, mais elle changera simplement de pli. Les larves restent dans la fibre. Aérer et éclairer aident à les voir, pas à les éliminer. Il faut traiter le textile, le meuble et le sol dans un même élan.' },
    { q: 'Quelles villes limitrophes de Sceaux traitez-vous contre les mites ?', a: 'Les six : [Antony](/mites/antony), [Bagneux](/mites/bagneux), [Bourg-la-Reine](/mites/bourg-la-reine), [Châtenay-Malabry](/mites/chatenay-malabry), [Fontenay-aux-Roses](/mites/fontenay-aux-roses) et [Le Plessis-Robinson](/mites/le-plessis-robinson). Les autres sont réunies sur notre page [service mites](/services/mites).' },
    { q: 'Comment vous confier le dossier ?', a: 'Une vue générale, un gros plan, la matière de l’objet et sa place habituelle : envoyez ces éléments sur WhatsApp ou appelez le **07 68 07 72 19**. Un **exterminateur** examine le tout, vous donne un avis et prépare un devis gratuit, sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Sceaux (Hauts-de-Seine)', 'secteurs, patrimoine, rue piétonne, logement, RER B'),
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
      titre: 'Se débarrasser des mites à Sceaux (92330) : la fiche de conservation en 7 lignes',
      points: [
        '**Objets menacés** : laine, soie, fourrure, plumes, feutre, cuir ; à l’office, farines, noix, thé, chocolat.',
        '**Coupable** : la larve. Le papillon ne fait que l’annoncer.',
        '**Premier geste** : isoler sans secouer, photographier, ne rien pulvériser.',
        '**Soins** : aspiration, vapeur sèche, froid, lavage ; insecticide réservé aux fentes.',
        '**Prix du traitement** : dès 120 € TTC pour une pièce, sinon devis gratuit ([tarifs](/tarifs/mites)).',
        '**Disponibilité** : tous les jours, **urgence** comprise, sans majoration.',
        '**Suite** : garantie d’un an, attestation, piège de contrôle.',
      ],
    },
    barometre: 'Comme un cartel sous une œuvre, chaque donnée a sa source au bas de la page. Deux dossiers prolongent la visite : [d’où vient la mite des vêtements](/blog/mites-vetements-origine-traitement-prevention) et [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Vous avez l’insecte mais pas son nom ? L’outil [identifier un nuisible](/identifier-nuisible) rassemble les espèces de la maison, photos à l’appui.',
    methodes: {
      titre: 'Quel soin pour quelle matière ? Les méthodes d’élimination des mites',
      intro: 'La règle d’or tient en trois mots : ne pas nuire. Le technicien choisit le moyen le plus doux capable d’atteindre toutes les larves.',
      items: [
        { t: 'Tapis et moquettes', x: 'Aspiration lente des deux faces, bords compris, puis vapeur sèche si les couleurs tiennent. Le sol dessous est traité en même temps, sans quoi l’insecte remonterait.' },
        { t: 'Soies, fourrures, feutres', x: 'Le froid, et lui seul, quand le lavage est exclu. Enveloppe étanche, durée respectée, ouverture seulement après retour à la température de la pièce.' },
        { t: 'Lainages courants', x: 'Lavage à chaud ou nettoyage à sec, selon l’étiquette. C’est vous ou votre pressing qui agissez ; nous indiquons l’ordre et les pièces prioritaires.' },
        { t: 'Bois, plâtre, plinthes', x: 'Ici peut intervenir l’insecticide ciblé, appliqué par un titulaire du Certibiocide au creux d’une fente, en complément du traitement mécanique. Le meuble est vide, et vous savez quand le remplir.' },
        { t: 'Étagères de l’office', x: 'Tri, aspiration des perçages, vapeur sur les tablettes. Aucun produit au contact des denrées. Un piège surveille ensuite les vols de mâles.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi des Scéens nous confieraient leurs lainages : six engagements',
      items: [
        { t: 'Examiner avant d’agir', x: 'Le constat précède le traitement, sur photo puis sur place.' },
        { t: 'Respecter l’objet', x: 'Une matière fragile n’est ni chauffée ni mouillée sans essai préalable.' },
        { t: 'Dire la vérité sur l’état', x: 'Certaines pièces sont perdues. Mieux vaut l’apprendre avant de payer pour les soigner.' },
        { t: 'Chiffrer sans surprise', x: 'Dès 120 € TTC pour une pièce, ou un devis gratuit que vous étudiez à tête reposée.' },
        { t: 'Rester discret', x: 'Un véhicule banalisé peut être demandé. Personne n’a besoin de connaître le contenu de vos armoires.' },
        { t: 'Assurer la veille', x: 'La garantie court un an, avec nouveau passage si besoin et conseils de rangement.' },
      ],
    },
    attente: {
      titre: 'Premiers secours à vos textiles et à vos réserves avant notre venue à Sceaux',
      faire: [
        'Laisser le tapis **à plat** et photographier ses bords.',
        'Envelopper la pièce atteinte dans un **sac hermétique**.',
        'Noter la **matière** de chaque objet touché.',
        'Séparer les **denrées ouvertes** des denrées closes.',
        'Dégager l’accès au **grenier** et à la cave.',
      ],
      eviter: [
        'Brosser un lainage infesté au-dessus du **lit**.',
        'Exposer une **soie** au fer ou au radiateur pour la sauver.',
        'Entasser les objets suspects dans la **chambre d’amis**.',
        'Garder une **farine** qui file en espérant la tamiser.',
        'Remplir l’armoire de **sachets parfumés** et refermer.',
      ],
      note: 'Vous hésitez à jeter ? Attendez notre avis. Un objet isolé dans un sac fermé ne contamine plus rien, et une décision prise à froid évite des regrets.',
    },
    tarifsIntro: 'Pour établir le prix à Sceaux, nous regardons le nombre de pièces, l’espèce et les matières à préserver. Une penderie de laine courante et un salon garni de tapis anciens ne demandent pas la même attention.',
    garantie: {
      titre: 'Un an de veille contre les mites à Sceaux : comment fonctionne la garantie',
      paras: [
        'Au cours des semaines qui suivent le traitement, un adulte peut encore apparaître, né d’un cocon que rien ne laissait voir. Consignez la date et poursuivez l’observation. Une altération ancienne, en revanche, n’évolue plus : photographiez les trous existants, vous distinguerez aisément un nouveau d’un vieux.',
        'Si un trou nouveau se forme ou si une denrée récente se couvre de soie, le dossier est rouvert. Dans la limite d’**une année**, le technicien vient réexaminer et traiter si besoin. Nous vous demandons de tenir la laine propre, les bocaux clos, et de nous signaler tout objet entré depuis notre visite.',
      ],
    },
    pros: {
      titre: 'Boutiques, établissements et lieux d’accueil de Sceaux : protéger un stock ou un fonds',
      intro: 'Un professionnel a lui aussi des réserves à préserver, denrées ou textiles. Nos passages se font aux heures creuses, sur devis, avec un document à classer.',
      items: [
        { t: 'Antiquaires et galeries', x: 'Tapis, sièges, tentures : chaque arrivage mérite un temps d’isolement. Nous contrôlons la réserve et adaptons le soin aux pièces fragiles.' },
        { t: 'Cafés, traiteurs, épiceries', x: 'Farine, cacao, thés, fruits secs : tri des lots, nettoyage des étagères, piège de contrôle. Nous vous aidons à répondre au règlement (CE) n° 852/2004 sur la maîtrise des nuisibles.' },
        { t: 'Établissements scolaires', x: 'Costumes de théâtre, feutres d’atelier, réserve de cantine : trois inventaires, une seule visite, programmée pendant que les élèves sont absents.' },
        { t: 'Compagnies et chœurs', x: 'Tenues de scène en laine rangées d’une saison à l’autre : lavage, housses, contrôle des cartons et traitement du local.' },
      ],
    },
    prevention: {
      titre: 'Conserver sans mites : cinq principes empruntés aux gardiens de collections',
      items: [
        { t: 'Tout ce qui entre est examiné', x: 'Vêtement d’occasion, tapis donné, sachet au poids : un contrôle à la lumière avant de rejoindre le reste.' },
        { t: 'Tout ce qui dort est propre', x: 'La crasse invisible d’un col attire plus sûrement que la laine elle-même. Nettoyer, puis fermer.' },
        { t: 'Rien ne reste sans regard', x: 'Chaque armoire, chaque malle a sa date de visite. Écrivez-la sur une étiquette, à l’intérieur de la porte.' },
        { t: 'Le bâtiment fait partie de la collection', x: 'Plinthes aspirées, nid vide retiré après la saison, tapis soulevés : le contenant compte autant que le contenu.' },
        { t: 'Les réserves sont compartimentées', x: 'Un bocal par denrée, une housse par lainage de valeur. Un accident reste alors un petit accident.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Sceaux (92330) : une pièce de valeur ou une cuisine en danger',
      paras: [
        'Un tapis de famille qui se dégarnit à vue d’œil, une robe de baptême percée, des larves dans la réserve d’un traiteur à la veille d’une réception : l’**urgence** se juge à ce que l’on risque de perdre. Nous prenons ces appels tous les jours, soirées et dimanches compris, sans facturer davantage.',
        'Joignez-nous au **07 68 07 72 19** ou par photo sur WhatsApp. Avant même le rendez-vous, l’**exterminateur** vous indique comment envelopper l’objet, où le poser et ce qu’il ne faut surtout pas vaporiser. Le traitement suit, foyer compris.',
      ],
    },
    mairieNote: 'La **mairie** de Sceaux veille sur le patrimoine de la commune, pas sur les armoires des particuliers. Pour des mites chez vous, l’occupant, le **bailleur** ou le **syndic** décident. Le service d’hygiène n’a de rôle qu’en présence d’un logement insalubre ou d’un local abandonné.',
  },
}

export default fiche
