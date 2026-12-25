// Mites à Paris 9e (25/12/2026). Angle : les idées reçues sur les mites, corrigées une par une, des théâtres aux commerces de bouche.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-9.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75109', 'Paris 9e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: '« C’est la saleté », « un sachet de lavande et c’est réglé », « elles sortent de la laine et vont dans la farine » : sur les mites, presque tout ce que l’on répète est faux. Dans le 9e, nous remplaçons les idées reçues par une inspection, puis par un traitement qui vise les larves.',
  societe: {
    titre: 'Paris 9e (75009) : une société de désinsectisation contre les mites et les idées reçues',
    paras: [
      'Première idée à corriger : « la mite » n’existe pas. Il y en a deux dans nos logements. L’une, la **mite alimentaire**, grandit dans les céréales, le cacao ou les fruits secs. L’autre, la **mite des vêtements**, consomme la laine, la soie, les plumes et le feutre. Elles ne se succèdent pas, ne se transforment pas l’une en l’autre et n’échangent jamais leur menu. Notre **société de désinsectisation** commence toujours par trancher ce point.',
      'Deuxième idée : « il faut tuer les papillons ». L’adulte est un messager. Ce sont ses **larves** qui rongent et qui souillent, à l’abri d’un paquet ou d’un ourlet. Dans un arrondissement de **57 271 habitants** pour **2,18 km²** (Insee), où les immeubles anciens s’étagent des Grands Boulevards jusqu’aux premières pentes de la butte Montmartre, ces abris ne manquent pas : placards étroits, cours, caves, réserves de commerces.',
      'Troisième idée : « ça attendra ». Une génération de mites alimentaires peut se boucler en moins d’un mois quand il fait chaud. Nos techniciens **Certibiocide**, installés à **Saint-Maurice**, se déplacent 7 jours sur 7, soirs compris, sans supplément. Si l’insecte trotte au lieu de voler, ce n’est plus une affaire de mites : lisez [cafards à Paris 9e](/cafards/paris-9).',
    ],
  },
  chiffres: [
    { valeur: '26 298', texte: 'habitants au km² dans le 9e. On vit près de ses voisins, mais accuser celui du dessus sans avoir ouvert ses propres paquets reste une erreur classique.', source: GEO },
    { valeur: '40 à 50 œufs', texte: 'par femelle chez la mite des vêtements. Une seule visiteuse suffit donc à lancer une colonie : il n’y a pas de « petite » mite isolée à négliger.', source: UKY_609 },
    { valeur: '25 jours', texte: 'au plus court pour un cycle complet de mite alimentaire. L’idée que l’on a tout son temps ne résiste pas à ce chiffre.', source: UKY_612 },
    { valeur: '2008', texte: 'l’année depuis laquelle le paradichlorobenzène des vieilles boules est interdit comme biocide dans l’Union européenne.', source: WIKI_PDB },
  ],
  quartiers: {
    titre: 'Mites dans le 9e : cinq secteurs, cinq croyances à laisser à la porte',
    intro: 'Le sud de l’arrondissement est plat, le nord grimpe vers Montmartre. Du boulevard à la butte, chaque type de bâti a son préjugé favori sur les mites. En voici un par secteur, avec ce que nous vérifions à la place.',
    zones: [
      {
        nom: 'Rue des Martyrs : « tout vient du commerçant »',
        texte: 'Boulangeries, fromagers, primeurs et traiteurs font la réputation de la **rue des Martyrs**. Un sachet peut arriver avec des œufs, c’est vrai, d’où qu’il vienne. Mais l’infestation, elle, se construit chez vous, dans un paquet resté ouvert. Nous datons les produits avec vous, nous cherchons celui qui porte des **fils de soie**, puis nous aspirons les angles où les larves sont montées se transformer.',
        photo: photoVille('paris-9', 'rue-des-martyrs.jpg', 'La rue des Martyrs, ses commerces et ses passants', 'La **rue des Martyrs** : le sachet peut venir de n’importe où, c’est l’emballage laissé ouvert qui installe les mites.', 'A bit iffy', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_des_Martyrs,_Paris.jpg'),
      },
      {
        nom: 'Saint-Georges et la Nouvelle Athènes : « un bel immeuble n’a pas de mites »',
        texte: 'Hôtels particuliers, cités et immeubles du XIXe siècle entourent la **place Saint-Georges**. L’élégance d’une façade ne protège rien. Un tapis ancien, un rideau doublé, un chapeau dans son carton font même une excellente table pour les larves. Dans ce quartier de la **Nouvelle Athènes**, nous inspectons les textiles qui décorent autant que ceux que l’on porte.',
        photo: photoVille('paris-9', 'place-saint-georges.jpg', 'La place Saint-Georges, sa fontaine et ses immeubles', 'La **place Saint-Georges** : dans un intérieur soigné, les textiles de décoration nourrissent aussi les mites.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Saint-Georges,_Paris_9e.jpg'),
      },
      {
        nom: 'L’Opéra et les boulevards : « dans un bureau, rien à manger »',
        texte: 'Autour de l’**opéra Garnier**, restaurants, sièges sociaux, hôtels et salles de spectacle se partagent de vastes sous-sols. Rien à manger ? Une coupelle d’amandes à l’accueil, un placard de thé, une moquette de laine disent le contraire. Côté scènes, costumes, chapeaux et velours doublés patientent parfois d’une saison à l’autre. Nous traitons ces lieux aux heures où le public est absent.',
        photo: photoVille('paris-9', 'opera-garnier.jpg', 'La façade principale de l’Opéra de Paris', 'L’**opéra Garnier** : bureaux, hôtels et salles du quartier offrent aux mites des denrées et des étoffes.', 'Suicasmo', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Principal_facade_of_the_Op%C3%A9ra_Garnier_20150803.jpg'),
      },
      {
        nom: 'Rochechouart et le square d’Anvers : « elles entrent par la fenêtre »',
        texte: 'Le **square d’Anvers** et son kiosque font face à des immeubles d’habitation et à des commerces. Un papillon peut franchir une fenêtre ouverte, mais ce n’est pas l’arbre du square qui l’envoie. L’explication à vérifier en premier est intérieure : graines de l’oiseau en cage, croquettes, semoule en réserve. Nous n’accusons le dehors qu’après avoir visité le dedans, placard du palier compris.',
        photo: photoVille('paris-9', 'square-d-anvers.jpg', 'Le kiosque du square d’Anvers et le Sacré-Cœur au fond', 'Le **square d’Anvers** : la mite de la cuisine ne vit pas dans les arbres, elle vit dans une denrée sèche.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1150251_Paris_IX_square_d%27Anvers_rwk.jpg'),
      },
      {
        nom: 'Montholon et le Faubourg-Montmartre : « à la cave, il fait trop froid »',
        texte: 'Près du **square Montholon**, immeubles anciens, passages et commerces de gros reposent sur des caves qui peuvent communiquer. Les larves préfèrent la chaleur, mais un **vieux tapis rangé au sous-sol** reste une source reconnue de mites des vêtements. Nous demandons la clé de la cave au même titre que celle de l’appartement, et nous regardons ce qui est emballé, comment, et depuis quand.',
        photo: photoVille('paris-9', 'square-montholon.jpg', 'Un square vu d’en haut, entouré d’immeubles du Faubourg-Montmartre', 'Le **square Montholon** et ses immeubles : un tapis oublié en sous-sol peut entretenir des mites, même au frais.', 'Orodrigu', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:SquareMontholon.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Vrai ou faux ? Quatre photos de mites pour ne plus se tromper à Paris 9e',
    intro: 'Un avis lu quelque part ne vaut pas une aile bien regardée. Voici ce que chaque image confirme, et ce qu’elle dément.',
    items: [
      {
        nom: '« C’est une mite de laine, elle vole dans ma cuisine » : faux',
        texte: 'Celle qui tourne au-dessus de vos placards est la **mite alimentaire**. Ses ailes changent de teinte à mi-chemin : gris clair près du corps, **cuivre** ensuite. Elle se moque de vos tricots. Ses larves, elles, visent les pâtes, les légumineuses, le café, les épices ou les noix. Le bon placard est donc celui des provisions.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et ses ailes en deux tons : vos lainages ne l’intéressent pas.' },
      },
      {
        nom: '« Elle est morte, donc c’est fini » : faux',
        texte: 'L’adulte a terminé son rôle quand vous le ramassez : il a pu pondre avant. Un corps desséché sur une étagère, avec son dessin **clair puis brun cuivré**, indique une activité passée, peut-être en cours. Le vrai verdict se lit dans les paquets voisins, à la présence de **grumeaux tissés** et de larves blanc sale.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** ne clôt pas l’affaire : ses œufs peuvent se trouver dans le paquet d’à côté.' },
      },
      {
        nom: '« Je la vois, donc c’est elle qui mange mes pulls » : faux',
        texte: 'Ce petit papillon **doré, long de 7 à 10 mm**, n’avale rien. La mite des vêtements adulte se reproduit, c’est tout. Elle fuit la lampe, court dans les plis et vous révèle, par sa seule présence, que des larves se nourrissent tout près : manteau, plaid, tapis ou coussin de plumes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** adulte : elle ne troue rien, elle signale que ses larves sont à l’œuvre.' },
      },
      {
        nom: '« Un trou, c’est forcément une mite » : faux',
        texte: 'Une boucle de ceinture, une fermeture, un lavage raté font aussi des trous. L’attaque de larves s’accompagne de **soie** et de **crottes** assorties au tissu, sur des fibres d’origine animale. Si vous trouvez des peaux velues abandonnées, sans le moindre fil, l’anthrène devient le premier suspect.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu attaqué** : la soie et les grains sombres prouvent le passage de larves, le trou seul ne prouve rien.' },
      },
    ],
  },
  local: {
    titre: 'D’où viennent vraiment les mites d’un appartement du 9e ? Quatre croyances à l’épreuve',
    paras: [
      '**« C’est une question de propreté. »** Non. Une cuisine briquée tous les jours peut abriter un paquet de semoule contaminé avant l’achat, et un salon impeccable un tapis dont personne ne soulève le bord. Ce qui favorise les mites, c’est l’**immobilité** : un aliment entamé que l’on oublie, une étoffe que l’on ne porte plus. Personne n’a donc à rougir d’appeler, et le premier geste utile n’est pas la serpillière, c’est l’inventaire.',
      '**« L’hiver les tue. »** Pas chez vous. Dès que l’air atteint environ **20 °C**, le papillon de la mite alimentaire peut sortir de son cocon : un logement chauffé lui convient en toute saison. La mite des vêtements profite de la même tiédeur, avec un développement optimal vers **28 °C**. Un placard adossé à une conduite de chauffage est donc un point que nous contrôlons systématiquement.',
      '**« Les objets anciens sont sains, sinon cela se verrait. »** Le 9e a son hôtel des ventes, ses passages, ses adresses d’antiquités et de curiosités. Un fauteuil garni, un tapis ou une coiffe peuvent abriter des larves blanc crème, sans trace visible sur l’endroit. Il faut retourner, écarter, passer une lampe. Ce contrôle prend quelques instants avant l’achat ou à la livraison, et il épargne des mois de recherche.',
      '**« Si le voisin en a, je suis condamné. »** Pas davantage. La mite alimentaire peut circuler par une porte ou une gaine, mais elle ne s’établit que là où elle trouve une denrée accessible. Un placard en contenants étanches ne lui offre rien. La mite des vêtements, elle, voyage surtout avec les textiles. Prévenir son palier reste une bonne idée, attendre que le voisin agisse n’en est pas une.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Paris 9e (75009) : des faits, dans l’ordre',
    etapes: [
      { t: 'On vérifie l’identité', x: 'Photo du papillon, de la larve ou du tissu : nous répondons par un nom d’espèce, ou par une demande de cliché plus net. Le tarif d’entrée est de **120 € TTC pour une pièce** ; plusieurs pièces, un commerce ou une salle passent par un devis gratuit ([combien coûte un traitement](/tarifs/mites)).' },
      { t: 'On cherche la preuve', x: 'Pas de traitement « au cas où ». Le technicien doit trouver des larves, des fils, des cocons ou des crottes, et dire d’où ils viennent. Denrées, dessous d’étagère, bords de tapis, garnitures et cave passent à la lampe.' },
      { t: 'On applique le traitement à la source', x: 'Ce qui est perdu part en sac fermé. Le mobilier est aspiré, puis traité à la **vapeur sèche** lorsqu’il la supporte. L’**insecticide professionnel** vient en appoint dans les fissures, après retrait des denrées et des textiles. Les étoffes délicates prennent le chemin du froid.' },
      { t: 'On contrôle le résultat', x: 'Le piège à phéromones sert enfin à ce pour quoi il est fait : **mesurer**. Des captures qui baissent, puis s’arrêtent, valent mieux qu’une impression. Si la courbe remonte pendant l’année de garantie, nous reprenons le dossier avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 9e (75009) : cinq croyances mises à l’épreuve',
    cas: [
      { t: '« J’ai tout jeté, elles ne peuvent plus être là »', x: 'Situation type d’un couple qui a vidé sa cuisine en une soirée. Les larves étaient déjà montées dans l’angle du plafond et derrière la crédence. Sans aspiration de ces cocons, de nouveaux papillons sortent. Nous complétons le tri par le traitement des supports, puis les achats reprennent, en bocaux.' },
      { t: '« Le costume vient du pressing, il est protégé »', x: 'Nettoyé, oui ; protégé, non. Imaginons-le raccroché à côté d’une écharpe habitée : quelques semaines plus tard, il porte lui aussi des traces. Le traitement concerne le placard entier, avec tous ses occupants, sinon la pièce la moins atteinte redevient la source.' },
      { t: '« Le velours du théâtre a toujours été usé »', x: 'Dans une salle, l’usure a bon dos. Supposons qu’une doublure de laine ou de feutre s’amincisse au pied d’un rideau : la présence de tubes soyeux changerait le diagnostic. Nous examinons les bas de tentures et la réserve à costumes un jour de relâche, avant toute dépense de restauration.' },
      { t: '« C’est du papier peint qui cloque »', x: 'Sous le plafond d’une petite cuisine, de fins amas blanchâtres. En s’approchant, on distingue de la soie : des **cocons de mite alimentaire**. L’aliment en cause se trouve plus bas, parfois dans un placard que l’on n’ouvre plus. Le mur se nettoie après la photo, pas avant.' },
      { t: '« Dans ma boutique, je ne vends pas d’alimentaire »', x: 'Cas imaginé d’un commerce de décoration : bouquets secs, épis, coussins de plume. Les deux mites y trouvent leur part. Le stock est trié par matière, chaque lot suspect isolé, et le local traité après la fermeture. Les compositions végétales atteintes ne retournent pas en vitrine.' },
    ],
  },
  quiPaie: {
    titre: '« C’est au propriétaire de payer » : vrai ou faux, pour des mites dans le 9e ?',
    paras: [
      '**Vrai, si l’insecte vous attendait.** Le bailleur doit délivrer un logement sans infestation d’espèces nuisibles et parasites, selon l’article 6 de la loi du 6 juillet 1989. Service-public.fr range l’absence d’animaux nuisibles parmi les critères du logement décent. Des cocons déjà en place dans une cuisine vide, à l’état des lieux, vont dans ce sens. Un courrier et des photos datées fixent les choses.',
      '**Faux, si l’origine est dans vos affaires.** Des céréales mal refermées, un tapis que vous avez apporté, un lainage remisé sans lavage : l’entretien revient à celui qui occupe. Notre compte rendu ne juge pas, il décrit l’espèce, l’endroit et l’ancienneté apparente des traces.',
      '**À nuancer, dans l’immeuble.** Un nid vide dans les combles, un local commun encombré ou une cave collective dépendent du syndic. La désinsectisation des parties communes est ensuite récupérable sur les locataires, au titre des charges. En pratique, un accord écrit entre voisins évite que chacun traite dans son coin. Le détail se lit dans [notre guide location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Est-il vrai que les mites préfèrent les logements sales ?', a: 'Non. Elles choisissent une nourriture, pas un niveau de ménage. Un appartement du 9e très bien tenu peut héberger un paquet contaminé à l’achat ou un tapis rarement retourné. Le ménage aide surtout quand il atteint les **endroits cachés**.' },
    { q: 'La mite de la cuisine peut-elle passer dans mon armoire à pulls ?', a: 'Elle peut y voler, jamais y vivre. Ses larves ont besoin de denrées sèches. Si des lainages sont troués, il y a une seconde espèce chez vous, avec son propre foyer. Nos [repères pour les départager](/blog/mites-alimentaires-ou-mites-des-vetements-difference) évitent de traiter la mauvaise pièce.' },
    { q: 'J’ai acheté un fauteuil ancien aux enchères : dois-je le faire contrôler ?', a: 'Un examen est prudent avant qu’il n’entre au salon, et un traitement n’est utile que si l’on trouve des traces. Regardez la toile du dessous, les plis de l’assise, les passementeries. Laine, crin mêlé de laine et plumes méritent une lampe. En cas de trace suspecte, laissez-le à l’écart et envoyez-nous des photos.' },
    { q: 'Un traitement anti-mites à Paris 9e coûte combien ?', a: 'Le prix débute à **120 € TTC** pour une seule pièce, cuisine ou penderie. Vous recevez un devis gratuit dès qu’il y a plusieurs pièces, une cave ou un local commercial ([tous nos tarifs mites](/tarifs/mites)). Le soir et le week-end ne changent rien au montant.' },
    { q: 'La lavande éloigne-t-elle vraiment les mites ?', a: 'Elle parfume. Aucun sachet ne tue des larves protégées par leur soie, et le bois de cèdre n’est que rarement efficace, d’après l’université du Kentucky. Gardez la lavande si vous l’aimez, mais ne lui confiez pas la protection d’un manteau.' },
    { q: 'Mon logement est au-dessus d’un restaurant du Faubourg-Montmartre : est-il en cause ?', a: 'Peut-être, mais commencez par votre cuisine : c’est rapide et cela règle la question dans bien des situations. Si vos denrées sont saines et bien fermées, nous proposons au syndic et à l’exploitant une inspection de la réserve et des gaines.' },
    { q: 'Les mites peuvent-elles abîmer les fauteuils et rideaux d’un théâtre ?', a: 'Oui, si la garniture ou la doublure contient de la laine, du feutre ou des plumes. Un velours de coton ne les nourrit pas, son molleton parfois. Le contrôle se fait par sondage, rang après rang, un jour sans représentation.' },
    { q: 'Les mites piquent-elles la nuit ?', a: 'C’est une confusion courante. Ni l’une ni l’autre ne pique, à aucun moment. Des marques alignées au réveil renvoient plutôt vers les [punaises de lit à Paris 9e](/punaises-de-lit/paris-9). En revanche, des réactions allergiques à la mite des vêtements sont décrites.' },
    { q: 'Il paraît que le coton craint les mites : est-ce exact ?', a: 'Leur menu est animal : laine, soie, fourrure, plumes, feutre, cuir. Un tee-shirt en coton troué a donc le plus probablement une autre histoire, frottement ou lavage. Un mélange laine et coton, lui, peut être attaqué pour sa part de laine.' },
    { q: 'Une journée au congélateur tue-t-elle les larves d’un pull ?', a: 'Ce n’est pas assez. La recommandation pour les textiles est d’**au moins deux semaines**, entre −18 et −20 °C, dans un sac étanche. L’ennemi du froid domestique est l’impatience : une sortie trop tôt et tout est à recommencer.' },
    { q: 'On m’a dit de tuer les papillons à l’aspirateur : bonne méthode ?', a: 'Cela soulage l’œil, sans plus. L’aspirateur est précieux, à condition de viser les **fentes, les angles et les dessous**. C’est là que se trouvent les cocons et les larves. Videz ensuite le bac ou jetez le sac, bien fermé, hors du logement.' },
    { q: 'Les pièges collants prouvent-ils que l’infestation est terminée ?', a: 'Un piège vide pendant plusieurs semaines est un bon signe, pas un certificat. Il n’attire que des **mâles** et seulement ceux de l’espèce visée. Nous croisons ce relevé avec une recherche de larves fraîches avant de conclure.' },
    { q: 'Est-il vrai que la farine peut contenir des œufs dès l’achat ?', a: 'Oui, la contamination peut précéder l’achat. D’où l’intérêt des contenants fermés : si un paquet est touché, il est seul à l’être. Les **farines grossières** sont celles que la mite alimentaire recherche en premier.' },
    { q: 'J’habite une cité de la Nouvelle Athènes avec une cour : faut-il traiter dehors ?', a: 'Non, on ne traite pas une cour contre les mites. On y cherche des sources précises : local où dort un vieux tapis, nid abandonné sous une avancée de toit, réserve de graines pour oiseaux. Le traitement reste localisé à ce qui est infesté.' },
    { q: 'Une fumigation du logement est-elle nécessaire ?', a: 'Non, ce n’est pas ainsi que nous procédons. Un traitement précis, fente par fente, après recherche du foyer, atteint les larves là où elles vivent. Diffuser un produit dans tout le volume d’air ne remplacerait ni le tri des denrées ni le soin des textiles.' },
    { q: 'Mes enfants ont mangé des biscuits infestés, dois-je m’inquiéter ?', a: 'On ne connaît pas de maladie transmise par la mite alimentaire. Le paquet doit tout de même être jeté, car il contient de la soie et des déjections. En présence d’un trouble ou d’une allergie, prenez conseil auprès d’un professionnel de santé.' },
    { q: 'Doit-on laver toute sa garde-robe pour se débarrasser des mites ?', a: 'Pas toute : les **matières animales** du meuble touché, et ce qui les côtoyait. Lavage à chaud, sèche-linge ou nettoyage à sec, l’étiquette décide. Un jean ou un drap de coton stocké ailleurs n’a aucune raison d’y passer.' },
    { q: 'Vous déplacez-vous dans les arrondissements qui entourent le 9e ?', a: 'Bien sûr : [mites à Paris 18e](/mites/paris-18), [mites à Paris 10e](/mites/paris-10), [mites à Paris 2e](/mites/paris-2), [mites à Paris 1er](/mites/paris-1), [mites à Paris 8e](/mites/paris-8) et [mites à Paris 17e](/mites/paris-17). Partout ailleurs en Île-de-France, partez de [notre page service](/services/mites).' },
    { q: 'Peut-on être garanti contre le retour des mites ?', a: 'Contre un nouvel achat infesté, personne ne le peut. Contre un foyer que notre traitement n’aurait pas entièrement réglé, oui : la **garantie dure un an**. La différence se lit sur place, à l’âge des traces et à leur emplacement.' },
    { q: 'Que faire en premier, appeler ou nettoyer ?', a: 'Photographier, puis appeler. Un nettoyage trop rapide efface la piste. Au **07 68 07 72 19** ou sur WhatsApp, deux ou trois images suffisent pour savoir quelle mite vous occupe et ce que vous pouvez jeter sans attendre.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('9e arrondissement de Paris', 'relief, quartiers, théâtres, opéra Garnier, hôtel des ventes'),
    UKY_609,
    UKY_612,
    WIKI_PDB,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Paris 9e (75009) : sept vérités contre sept rumeurs',
      points: [
        '**Deux espèces**, deux menus : l’une ne devient jamais l’autre.',
        '**La propreté** n’est pas en cause, l’oubli oui.',
        '**L’adulte** ne mange ni vos pulls ni votre farine, sa larve si.',
        '**L’hiver** ne règle rien dans un logement chauffé.',
        '**Le coût** : 120 € TTC pour une première pièce, devis gratuit ensuite ([grille](/tarifs/mites)).',
        '**Le produit** reste dans les fentes, loin du linge et des denrées.',
        '**L’urgence** se traite 7j/7, et la garantie dure un an.',
      ],
    },
    barometre: 'Contre les rumeurs, des références : chaque chiffre de cette page est rattaché à un document cité plus bas. À lire ensuite : [ce qui attire les mites dans une cuisine](/blog/mites-alimentaires-cuisine) et [ce que les mites des vêtements mangent vraiment](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous pensez à une mite sans en être sûr ? L’[aide à l’identification](/identifier-nuisible) montre en images les insectes que l’on confond avec elle.',
    methodes: {
      titre: 'Remèdes de grand-mère ou traitement professionnel : ce qui agit sur les mites',
      intro: 'Une bonne méthode se juge à une seule question : atteint-elle la larve ? Voici les cinq que nous employons, avec ce qu’elles savent faire et leurs limites.',
      items: [
        { t: 'Aspiration : sous-estimée', x: 'Elle retire œufs, larves et cocons sans aucun produit. Sa limite est mécanique : elle n’atteint que ce que l’embout touche, d’où un travail lent et systématique.' },
        { t: 'Vapeur sèche : rapide, sans mémoire', x: 'La chaleur agit au passage et ne laisse rien derrière elle. Parfaite sur une étagère ou un tapis solide, exclue sur une soie ou une colle ancienne.' },
        { t: 'Froid : efficace, si l’on patiente', x: 'La voie des étoffes fragiles. Le résultat dépend de la durée et de l’étanchéité du sac, deux points sur lesquels on ne transige pas.' },
        { t: 'Insecticide : utile, à sa place', x: 'Il prolonge l’action dans une fissure ou sous une plinthe. Appliqué partout, il serait inutile. Nous l’employons quand les larves se sont dispersées.' },
        { t: 'Phéromones : un compteur', x: 'Elles attirent les mâles et renseignent sur l’activité. Croire qu’elles éliminent une population est une erreur : elles accompagnent le traitement, elles ne le remplacent pas.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons vérifiables de nous confier vos mites dans le 9e',
      items: [
        { t: 'Un diagnostic argumenté', x: 'Nous montrons la larve, le cocon ou la trace. Vous voyez ce que nous voyons avant de décider.' },
        { t: 'Un prix écrit', x: 'La première pièce est à 120 € TTC. Toute surface supplémentaire figure sur un devis que vous acceptez ou non.' },
        { t: 'Un titre professionnel', x: 'Le **Certibiocide** n’est pas un slogan : il conditionne l’accès aux biocides réservés aux professionnels.' },
        { t: 'Un vrai choix de méthodes', x: 'Avec produit ou sans, selon vos matières. Nous disons aussi quand une solution plus légère suffit.' },
        { t: 'De la réserve', x: 'Un véhicule sans marquage peut être envoyé. Sur le palier, nous restons un simple rendez-vous.' },
        { t: 'Une trace pour vos démarches', x: 'L’attestation détaille l’espèce et les lieux. Elle parle au bailleur, au syndic ou au service d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Bons réflexes et fausses bonnes idées avant l’arrivée du technicien dans le 9e',
      faire: [
        '**Vrai réflexe** : photographier avec un objet pour l’échelle.',
        '**Ouvrir** chaque denrée sèche sous une bonne lumière.',
        '**Emballer** le textile atteint, seul dans son sac.',
        '**Retourner** les tapis par un coin et regarder l’envers.',
        '**Retrouver** la date des derniers achats de seconde main.',
      ],
      eviter: [
        '**Fausse bonne idée** : vaporiser un antimite dans tout l’appartement.',
        '**Accrocher** dix pièges et attendre.',
        '**Donner** les vêtements troués à une association sans les traiter.',
        '**Peindre** par-dessus des cocons au plafond.',
        '**Garder** « pour les oiseaux » une farine infestée.',
      ],
      note: 'Autre idée reçue : toute larve de lainage serait une mite. [L’anthrène](/blog/anthrenes-origine-traitement) fait les mêmes dégâts, avec des poils et sans soie.',
    },
    tarifsIntro: '« Une entreprise, c’est hors de prix » : encore une idée à vérifier. À Paris 9e, le prix d’un traitement dépend du nombre de pièces et des textiles concernés, et vous l’avez sous les yeux avant de fixer un rendez-vous.',
    garantie: {
      titre: '« Elles reviennent toujours » : ce que dit notre garantie sur les mites à Paris 9e',
      paras: [
        'Elles reviennent quand le foyer est resté. C’est pourquoi nous garantissons le **traitement pendant un an** dans les pièces concernées. Une larve fraîche, un nouveau cocon, des captures qui repartent : vous nous écrivez, nous comparons avec l’état initial et nous repassons si besoin.',
        'Un malentendu à lever tout de suite : un papillon aperçu peu après notre visite ne signifie pas que rien n’a marché. Il peut provenir d’un cocon tissé auparavant. Ce qui compte est la suite, semaine après semaine. Des bocaux fermés et des lainages propres font le reste du chemin.',
      ],
    },
    pros: {
      titre: 'Scènes, tables, bureaux et boutiques du 9e : les mites sans légende',
      intro: 'Théâtres, cinémas, hôtels, restaurants, sièges sociaux : l’arrondissement travaille du matin au dernier rappel. Nous nous glissons dans les heures creuses.',
      items: [
        { t: 'Salles de spectacle', x: 'Réserves de costumes, coiffes, tapis de scène, garnitures de sièges. Inspection un jour de relâche, tri par matière, traitement des locaux vides.' },
        { t: 'Commerces de bouche', x: 'Croire qu’un stock tourne trop vite pour être infesté est risqué. Le règlement (CE) n° 852/2004 attend de vous une maîtrise des nuisibles : nous contrôlons fonds de bacs et réserves.' },
        { t: 'Hôtels des Grands Boulevards', x: 'Plaids, moquettes et couvre-lits sont examinés chambre par chambre, à partir de celle qui a été signalée et de l’armoire à linge.' },
        { t: 'Antiquités, décoration, seconde main', x: 'Une zone de quarantaine et une lampe valent mieux qu’un parfum d’ambiance. Nous intervenons sur le dépôt et conseillons sur l’isolement des pièces douteuses.' },
      ],
    },
    prevention: {
      titre: 'Cinq gestes qui marchent vraiment pour garder le 9e sans mites',
      items: [
        { t: 'Enfermer, plutôt que parfumer', x: 'Un joint qui ferme protège une farine ou un cachemire. Une odeur agréable ne ferme rien.' },
        { t: 'Nettoyer avant de remiser', x: 'La trace de sueur invisible au col est un signal pour les larves. Un lainage part au placard propre, ou n’y part pas.' },
        { t: 'Acheter moins, plus régulièrement', x: 'Une petite quantité de semoule est finie avant de vieillir. Les grands sacs sont ceux que l’on oublie.' },
        { t: 'Contrôler l’ancien', x: 'Tapis, siège, coiffe, plaid de brocante : l’objet reste isolé jusqu’à ce que l’envers ait été examiné.' },
        { t: 'Faire bouger les choses', x: 'Porter, aérer, secouer, déplacer : ce que l’on dérange régulièrement est rarement attaqué.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 9e (75009) : « ce n’est qu’un papillon », vraiment ?',
      paras: [
        'Un papillon, non. Des larves dans un plat, un vestiaire de costumes atteint avant une première, une vitrine de boulanger touchée un samedi : oui, c’est une **urgence**. Appelez, même tard. Nous vous dirons franchement si l’affaire peut patienter ou s’il faut agir sans délai.',
        'Un **exterminateur** formé prépare alors l’intervention avec vous. Une photo sur WhatsApp ou un appel au **07 68 07 72 19** lance le devis, gratuit, et les gestes d’isolement à faire dans l’intervalle.',
      ],
    },
    mairieNote: '« La **mairie du 9e** va s’en occuper » : pour un logement privé, non. Votre interlocuteur est le **propriétaire** pour un défaut présent dès l’entrée, le **syndic** pour une cave ou des combles communs. La Ville de Paris peut être alertée quand un immeuble pose un vrai problème de salubrité.',
  },
}

export default fiche
