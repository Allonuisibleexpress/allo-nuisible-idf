// Mites à Paris 17e (25/12/2026). Angle : l’enquête sur la porte d’entrée (achat, carton, voisin, objet), entre immeubles anciens et quartier neuf.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-17.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75117', 'Paris 17e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une mite n’apparaît pas par magie : quelqu’un ou quelque chose l’a fait entrer. Un sachet du marché, un pull de seconde main, un carton jamais ouvert depuis le déménagement. Des Ternes aux Épinettes, nous menons l’enquête, nous confondons le coupable et nous traitons les lieux.',
  societe: {
    titre: 'Société de désinsectisation à Paris 17e (75017) : retrouver ce qui a apporté les mites',
    paras: [
      'La scène est toujours un peu la même. Vous écrasez un papillon, vous nettoyez, un autre arrive. La question utile n’est pas « comment le tuer ? » mais **« par où est-il entré ? »**. Pour la mite alimentaire, le suspect est une denrée. Pour la mite des vêtements, c’est un textile ou un nid d’oiseau. Une **société de désinsectisation** qui ne cherche pas la porte d’entrée traite un symptôme.',
      'Le 17e offre un terrain d’enquête varié. À l’ouest, les **immeubles haussmanniens** des Ternes et de la Plaine-Monceau. Au centre, l’ancien **village des Batignolles**. Au nord, des bâtiments neufs sur d’anciens terrains ferroviaires. Le tout pour **159 212 habitants** sur **5,66 km²** (Insee). Le même insecte y entre par des chemins opposés : l’armoire de famille d’un côté, le carton de déménagement de l’autre.',
      'Nos enquêteurs sont des techniciens **Certibiocide**, basés à Saint-Maurice et présents chaque jour dans Paris, week-end compris. Ils savent aussi innocenter la mite quand elle n’y est pour rien : des lainages troués sans fil de soie désignent plutôt les [anthrènes à Paris 17e](/anthrenes/paris-17), et des insectes qui fuient sous l’évier relèvent de notre page [cafards à Paris 17e](/cafards/paris-17).',
    ],
  },
  chiffres: [
    { valeur: '28 124', texte: 'habitants par km² : dans le 17e, un papillon n’a que quelques mètres à faire pour changer de cuisine.', source: GEO },
    { valeur: '30 à 300 jours', texte: 'l’écart entre le cycle le plus court et le plus long relevé pour la mite alimentaire dans cette source : un sachet acheté l’an dernier peut encore être en cause.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'environ : la chaleur que préfèrent les larves de la mite des vêtements. Le fond d’un dressing contre une colonne chaude s’en rapproche.', source: WIKI_TINEOLA },
    { valeur: '4 jours à −18 °C', texte: 'le séjour au congélateur conseillé pour mettre hors de cause un petit sac de graines.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'L’enquête mites dans le 17e : cinq quartiers, cinq portes d’entrée',
    intro: '**Ternes, Plaine-de-Monceaux, Batignolles, Épinettes** : l’arrondissement s’étire d’ouest en est, et chaque morceau a son suspect habituel.',
    zones: [
      {
        nom: 'Les Ternes : le cabas du marché couvert',
        texte: 'Avenue commerçante, **marché couvert**, commerces de bouche : on mange bien aux Ternes, et on stocke. Le suspect numéro un est un produit de qualité, acheté en petite quantité et entamé une seule fois : pignons, farine de sarrasin, fruits secs, thé en feuilles. Nous demandons ce qui a été acheté dans les trois derniers mois, puis nous ouvrons dans cet ordre. Le foyer se trouve parfois en moins de dix paquets.',
        photo: photoVille('paris-17', 'avenue-des-ternes.jpg', 'Une avenue plantée d’arbres, bordée d’immeubles en pierre à balcons, dans le quartier des Ternes', 'L’**avenue des Ternes** : la mite alimentaire arrive dans un produit sec entamé, puis oublié derrière les autres.', 'Thomas Sauzedde', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Avenue_des_Ternes,_Paris_August_2011.jpg'),
      },
      {
        nom: 'La Plaine-Monceau : l’héritage',
        texte: 'Hôtels particuliers et immeubles en pierre de taille descendent jusqu’au **parc Monceau**. Ici, l’insecte est entré avec un objet de famille : tapis reçu d’un oncle, manteau de laine d’une grand-mère, coiffe de plumes. L’objet a passé des années dans un sous-sol avant de changer de main. Nous reconstituons son **parcours dans l’appartement**, pièce après pièce, car il a pu laisser des larves partout où il a séjourné.',
        photo: photoVille('paris-17', 'rue-de-prony.jpg', 'Une rue bordée d’immeubles bourgeois menant à la rotonde du parc Monceau', 'La **rue de Prony**, vers le parc Monceau : un tapis reçu en héritage peut faire entrer les mites des vêtements.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1050397_Paris_XVII_rue_de_Prony-parc_Monceau_rwk.JPG'),
      },
      {
        nom: 'Le village des Batignolles : la seconde main',
        texte: 'Petites rues, cafés, immeubles anciens autour de la **place du Docteur-Félix-Lobligeois**. On y aime la fripe, l’échange, l’achat entre particuliers. Un gilet de laine d’occasion est une bonne affaire, à condition de ne pas filer directement au portemanteau. Les œufs sont minuscules, et l’étiquette du vendeur n’en parle pas. Notre recherche part du **dernier vêtement arrivé**, puis s’élargit à ses voisins de cintre.',
        photo: photoVille('paris-17', 'place-lobligeois.jpg', 'Une petite place arborée au cœur du village des Batignolles', 'La **place du Docteur-Félix-Lobligeois**, aux Batignolles : un lainage d’occasion se lave ou se congèle avant d’entrer dans l’armoire.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1160935_Paris_XVII_place_du_Docteur_F%C3%A9lix_Lobligeois_rwk.jpg'),
      },
      {
        nom: 'Clichy-Batignolles : le carton du déménagement',
        texte: 'Autour du **parc Martin-Luther-King**, les immeubles sont neufs et les habitants étonnés : « il n’y a pourtant jamais eu personne avant nous ». Justement, l’insecte est venu avec les cartons. Un fond de farine emballé à la hâte, une couette en plumes compressée, un tapis roulé, et le logement neuf hérite de l’ancien. Nous inspectons les **cartons restés fermés**, y compris ceux du box de parking, avant même les placards.',
        photo: photoVille('paris-17', 'parc-martin-luther-king.jpg', 'Des cerisiers en fleur dans le grand parc de Clichy-Batignolles, devant les immeubles neufs', 'Le **parc Martin-Luther-King** et ses immeubles neufs : dans un logement récent, les mites arrivent avec les cartons.', 'Contrepoints.org', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cerisiers_en_fleur_au_Parc_Martin_Luther_King_(Clichy-Batignolles).jpg'),
      },
      {
        nom: 'Les Épinettes : le palier d’en face',
        texte: 'Aux **Épinettes**, les immeubles sont serrés et les logements plus petits. Quand une cuisine est vidée, nettoyée, mise en bocaux, et que des papillons entrent malgré tout, l’enquête sort de l’appartement : porte palière, fenêtre sur cour, gaine. Nous ne sonnons pas chez les gens à votre place, mais nous vous donnons un **constat écrit** à transmettre au syndic ou à montrer au voisin. Le ton change quand on parle avec un document.',
        photo: photoVille('paris-17', 'square-des-epinettes.jpg', 'Le kiosque à musique vert du square des Épinettes entouré d’arbres dénudés', 'Le **square des Épinettes** : dans les immeubles alentour, la mite alimentaire passe parfois d’une cuisine à l’autre.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Square_des_Epinettes_@_Epinettes_@_Paris_17_(32938303806).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Portrait-robot des mites à Paris 17e : deux suspects, deux scènes',
    intro: 'Une bonne enquête commence par une identité. Voici quatre pièces à conviction ; comparez-les avec ce que vous avez relevé chez vous.',
    items: [
      {
        nom: 'Suspect n° 1, vu en cuisine',
        texte: 'Signe particulier : une aile qui semble **trempée dans le cuivre** sur sa moitié extérieure, tandis que la base reste gris clair. Nom : pyrale des fruits secs. Complices : la chaleur et un emballage mal clos. Elle s’installe dans les biscuits, les noisettes, le cacao et les graines, jamais vos pulls.',
        photo: { ...PH_PYRALE, legende: 'Suspect n° 1, la **mite alimentaire** : gris clair à la base, cuivre à l’extrémité.' },
      },
      {
        nom: 'La pièce à conviction, retrouvée sèche',
        texte: 'Un insecte mort au fond d’un saladier ou sur l’appui d’une fenêtre peut suffire à l’identifier. Ne l’écrasez pas, ne le balayez pas : posé sur une feuille blanche et photographié de près, il **parle encore**. Notez l’endroit exact, car un papillon meurt rarement très loin de la pièce où il a vécu.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sèche** : photographiée sur fond blanc, elle permet une identification fiable.' },
      },
      {
        nom: 'Suspect n° 2, aperçu dans l’armoire',
        texte: 'Petit gabarit, **7 à 10 mm**, tenue dorée sans motif, fuite immédiate dès que la lampe s’allume. L’adulte ne mord pas l’étoffe, il y dépose une cinquantaine d’œufs au plus. Ceux qui mangent portent un autre visage : des **larves crème** abritées dans un étui de soie, presque invisibles sur une laine claire.',
        photo: { ...PH_TINEOLA, legende: 'Suspect n° 2, la **mite des vêtements** : dorée, sans motif, prompte à fuir la lampe.' },
      },
      {
        nom: 'La scène de crime',
        texte: 'Regardez les coutures, l’envers du col, le bord du tapis. Fils collants, fibres coupées net, petits grains assortis au tissu : la mite est passée par là. Une **moquette rasée sous un meuble** entre dans la même catégorie. Si la scène ne montre que des peaux velues, il faut chercher un autre coupable.',
        photo: { ...PH_DEGATS, legende: 'La **scène de crime** : laine coupée et petits grains sombres laissés par les larves de mites.' },
      },
    ],
  },
  local: {
    titre: 'Par où entrent les mites dans un logement du 17e ? Quatre pistes à vérifier',
    paras: [
      '**La piste alimentaire.** L’arrondissement compte plusieurs marchés, dont ceux des Batignolles, des Ternes et le marché Berthier. Les produits secs y sont comme partout : parfois porteurs d’œufs que personne ne peut voir. Une femelle en pond de **100 à 300**, et sa descendance préfère les farines grossières, les noix, le chocolat ou le lait en poudre. L’indice à rechercher : un paquet dont le contenu s’agglomère. Le paquet voisin est toujours suspect par association.',
      '**La piste textile.** Un vêtement d’occasion, un tapis hérité, un plaid prêté. L’objet arrive, paraît sain, puis reste immobile : c’est cette immobilité qui le condamne. L’université du Kentucky cite l’**écharpe ou le chapeau oublié** comme source typique. Dans un immeuble haussmannien, cherchez au-dessus des armoires et dans les placards d’entrée ; dans un logement neuf, dans les housses sous vide que l’on croit hermétiques et qui se sont regonflées.',
      '**La piste aérienne.** Un nid abandonné sur une corniche, sous un toit de zinc ou contre un conduit : plumes et débris nourrissent la mite des vêtements avant qu’elle ne trouve une fenêtre entrouverte. Côté cuisine, ce sont les **graines du balcon** qui jouent ce rôle pour la mite alimentaire. Beaux arbres et squares voisins rendent ces deux habitudes courantes, il suffit de les surveiller.',
      '**La piste du voisinage.** On la cite en premier, elle devrait venir en dernier. Elle est crédible quand trois conditions sont réunies : vos denrées sont toutes en boîtes, vos meubles ont été aspirés jusque dans les trous de taquets, et les papillons surgissent près d’une porte ou d’une grille. Dans ce cas seulement, un **traitement coordonné** entre deux logements a plus d’effet que deux traitements séparés.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Paris 17e (75017) : de l’indice au résultat',
    etapes: [
      { t: 'L’interrogatoire, au téléphone', x: 'Qu’avez-vous acheté, reçu, rangé, déménagé ces derniers mois ? Avec vos réponses et une photo, nous désignons l’espèce et fixons le prix : **dès 120 € TTC la pièce**, ou devis gratuit pour un logement entier et les professionnels ([barème mites](/tarifs/mites)).' },
      { t: 'La perquisition, sur place', x: 'Cuisine : denrées, tiroirs, socle, luminaires, angles du plafond. Chambres : cintres, housses, valises, tapis, sommiers coffres. Annexes : cave, box, cartons. Chaque endroit est noté **sain ou atteint**, et vous suivez l’avancée avec le technicien.' },
      { t: 'La neutralisation', x: 'Source évacuée ou isolée, cocons aspirés, supports passés à la **vapeur sèche**, lainages délicats dirigés vers le **froid**. Dans les fentes où des larves se sont réfugiées, un produit professionnel est appliqué à petite dose. Cuisine et garde-robe en sont tenues à l’écart, contenu compris.' },
      { t: 'Le classement du dossier', x: 'Il n’intervient qu’après une période de contrôle avec **pièges à phéromones**. Vous recevez les explications sur l’origine du problème, une attestation si votre bailleur la réclame, et **un an de garantie**, avec retour du technicien si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 17e (75017) : cinq enquêtes imaginées, cinq coupables',
    cas: [
      { t: 'L’affaire de la couronne de blé', x: 'Imaginons une cuisine des Ternes, irréprochable, tout en bocaux. Les papillons persistent. Au mur, une décoration en **épis séchés** achetée pour les fêtes. Personne ne l’avait comptée comme un aliment ; les larves, si. Elle part, les fentes du meuble sont traitées, l’affaire est classée.' },
      { t: 'L’affaire du gilet à petit prix', x: 'Situation type aux Batignolles : un gilet de laine d’occasion, trois autres pulls troués deux mois plus tard. Le premier arrivé est le porteur. Lavage à chaud ou **congélation** pour les textiles, aspiration et vapeur pour le placard, et une nouvelle règle à la maison : quarantaine pour toute trouvaille.' },
      { t: 'L’affaire de l’appartement neuf', x: 'À Clichy-Batignolles, un couple soupçonne le promoteur. Le coupable est un carton « cuisine, divers », scotché depuis l’ancien logement et rangé au box. Il contient des flocons d’avoine et une vingtaine de cocons. Le traitement porte sur le **box et la cuisine**, les pièces à vivre n’en ont pas besoin.' },
      { t: 'L’affaire du sac de tournesol', x: 'Des mésanges bien nourries, un balcon, un sac entamé posé près de la porte-fenêtre. Les papillons entrent dès qu’on aère. Autre situation type : le foyer est **dehors**, à un mètre du salon. Graines en bidon étanche, seuil et coffre de volet aspirés, et le défilé cesse.' },
      { t: 'L’affaire de la réserve de costumes', x: 'Une salle de spectacle, des portants, de la laine et du feutre dans le noir. Une pièce empruntée, revenue sans contrôle, a suffi. Nous procédons **portant par portant**, avec froid ou vapeur selon la matière, et le vestiaire rouvre par sections.' },
    ],
  },
  quiPaie: {
    titre: 'Mites dans le 17e : quand l’origine décide de qui paie',
    paras: [
      'L’enquête a aussi une utilité financière. **Trouver la source, c’est savoir à qui présenter la note.** Un achat, un vêtement ou un carton apporté par l’occupant : le traitement lui revient. C’est vrai pour un locataire comme pour un propriétaire, dans l’ancien comme dans le neuf.',
      'Si les cocons étaient déjà là à votre arrivée, le bailleur est tenu par la loi du 6 juillet 1989, qui exige un logement **indemne d’espèces nuisibles et parasites**. Service-public.fr reprend ce point dans la définition du logement décent. Une cuisine équipée louée avec ses placards fait partie du logement, et ses placards aussi. Signalez, photographiez, conservez un spécimen.',
      'Quand l’origine est collective, une gaine, un local, un nid sur la toiture, le **syndic** doit être saisi par écrit. Les frais de désinsectisation des parties communes peuvent ensuite être récupérés en charges sur les locataires. Notre constat mentionne la source identifiée, sans accuser personne. Repères complets dans [notre dossier sur qui doit payer](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon immeuble de Clichy-Batignolles est neuf : comment peut-il y avoir des mites ?', a: 'Parce que l’insecte vit dans les objets, pas dans les murs. Il est arrivé avec un carton de cuisine, une couette, un tapis ou les courses du premier jour. Commencez par les cartons **encore fermés**, chez vous comme dans le box de parking.' },
    { q: 'J’achète des vêtements d’occasion aux Batignolles : quelle précaution prendre contre les mites ?', a: 'Aucun lainage ne rejoint l’armoire avant un lavage à chaud, un nettoyage à sec ou **deux semaines de congélation** en sac étanche. En attendant, gardez-le emballé dans l’entrée. Le coton et le synthétique intéressent bien moins les larves.' },
    { q: 'À combien revient un traitement anti-mites à Paris 17e ?', a: 'Nos interventions commencent à **120 € TTC pour une pièce**. Le devis est gratuit pour plusieurs pièces, une cave en plus, une boutique ou un restaurant. Vous trouverez les explications sur [la page des prix](/tarifs/mites).' },
    { q: 'Je fais mes courses au marché des Ternes ou des Batignolles : quels produits surveiller ?', a: 'Les secs : farines à grain grossier, noix, fruits séchés, légumineuses, épices, thé, chocolat. Les produits frais ne sont pas concernés. Regardez le fond du sachet à la lumière, puis transvasez dans un récipient à joint.' },
    { q: 'Un tapis hérité est posé dans mon salon de la Plaine-Monceau : dois-je le faire contrôler ?', a: 'C’est prudent, surtout s’il sort d’un sous-sol. Soulevez les quatre coins et regardez l’envers avec une lampe rasante. Zones râpées, fils blancs, petits grains : n’attendez pas, photographiez et appelez-nous avant de le déplacer.' },
    { q: 'Comment prouver que les mites viennent de l’appartement voisin ?', a: 'Par élimination. Vos réserves sont sous verre, vos meubles vérifiés, et un piège posé près de la porte palière capture plus que celui de la cuisine. Un constat professionnel vaut mieux qu’une dispute, et le syndic peut alors proposer une visite des deux logements.' },
    { q: 'Mes cartons sont stockés dans une cave des Épinettes : que faut-il en retirer ?', a: 'Tout ce qui se mange et tout ce qui est en laine, plume, soie ou fourrure. Le reste ne risque rien du côté des mites. Si l’humidité ou des trous apparaissent, faites aussi vérifier la présence de rongeurs : [dératisation à Paris 17e](/deratisation/paris-17).' },
    { q: 'Assurez-vous le traitement des réserves de costumes d’une salle de spectacle ?', a: 'Oui, sur devis. Nous avançons par portants pour ne pas bloquer une production, en choisissant le froid, la vapeur ou un traitement du local. Prévoyez la liste des matières et le calendrier des représentations.' },
    { q: 'Peut-on avoir des mites alimentaires sans avoir de farine chez soi ?', a: 'Bien sûr. Tisanes, noisettes, croquettes, chocolat, lait en poudre, graines, épis décoratifs leur conviennent aussi. Quand aucun paquet n’est en cause, regardez les tiroirs où l’on range les bougies, les sachets de graines à semer et les bouillottes garnies de grains.' },
    { q: 'Combien d’œufs une mite pond-elle ?', a: 'Entre **100 et 300** pour la mite alimentaire, **40 à 50** pour la mite des vêtements. La première va vite et se remarque ; la seconde est plus lente et plus discrète. Les deux suffisent, seules, à lancer une infestation.' },
    { q: 'Que deviennent les larves une fois sorties du paquet ?', a: 'Celles de cuisine partent à la recherche d’un coin tranquille, en hauteur : joint de plafond, tringle, cadre, trou de cheville. C’est pourquoi jeter le paquet arrive parfois trop tard. Il faut suivre leur piste et aspirer les cocons un par un.' },
    { q: 'Une housse sous vide protège-t-elle mes pulls ?', a: 'Elle empêche un adulte d’entrer, tant qu’elle reste étanche. En revanche, si le pull était déjà porteur d’œufs, elle les enferme avec leur nourriture. Le nettoyage **avant** la mise sous housse reste l’étape qui compte.' },
    { q: 'Comment être certain qu’il ne s’agit pas d’un autre insecte ?', a: 'Un petit coléoptère qui marche dans la farine n’est pas une mite, un moucheron près des fruits non plus. Regardez les ailes, la soie et l’endroit. Notre article sur [mites de cuisine et mites de penderie](/blog/mites-alimentaires-ou-mites-des-vetements-difference) récapitule les critères.' },
    { q: 'Le vinaigre et le laurier font-ils partir les mites alimentaires ?', a: 'Le vinaigre nettoie, le laurier parfume. Ni l’un ni l’autre n’atteint une larve au milieu d’un paquet ou un cocon dans un trou de taquet. Gardez-les pour l’entretien, et réglez d’abord la question du foyer.' },
    { q: 'Et les pièges collants vendus en ligne ?', a: 'Ils attirent des mâles, d’une espèce précise. Un carton couvert de papillons rassure à tort : les femelles, elles, continuent de pondre. Un **exterminateur** s’en sert comme témoin, pour confirmer une présence puis vérifier la fin du problème.' },
    { q: 'Y a-t-il un danger à vivre avec des mites pendant quelques jours ?', a: 'Elles ne piquent pas, et aucune maladie connue ne leur est attribuée. Des personnes sensibles peuvent réagir à la mite des vêtements. Ne consommez pas les produits souillés. En cas de gêne respiratoire ou de réaction, demandez un avis médical.' },
    { q: 'Traitez-vous sans insecticide sur demande ?', a: 'Oui, c’est une option sérieuse quand le foyer est bien délimité : évacuation, aspiration, vapeur sèche, froid. Nous vous dirons aussi quand elle nous semble insuffisante, par exemple si des larves se sont dispersées sous un parquet ou derrière un meuble scellé.' },
    { q: 'Quelles sont vos pages pour les voisins du 17e ?', a: 'À l’ouest, [mites à Neuilly-sur-Seine](/mites/neuilly-sur-seine) et [mites à Levallois-Perret](/mites/levallois-perret) ; au nord, [mites à Clichy](/mites/clichy) et [mites à Saint-Ouen-sur-Seine](/mites/saint-ouen-sur-seine) ; dans Paris, [mites à Paris 8e](/mites/paris-8), [mites à Paris 16e](/mites/paris-16) et [mites à Paris 18e](/mites/paris-18).' },
    { q: 'Le technicien doit-il voir toutes les pièces ?', a: 'Pour un traitement efficace, oui, même celles qui semblent hors de cause. Une source se cache précisément là où l’on affirme qu’il n’y a rien. Si une chambre ne peut pas être ouverte, prévenez-nous : nous y laisserons un piège témoin.' },
    { q: 'Quels éléments réunir pour aider l’enquête ?', a: 'Une photo de l’insecte, une autre du contenu suspect, la liste des objets arrivés depuis six mois et un croquis des pièces où vous en voyez. Envoyez le tout sur WhatsApp ou appelez le **07 68 07 72 19** : le devis ne coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('17e arrondissement de Paris', 'quartiers, marchés, limites, Clichy-Batignolles, Ateliers Berthier'),
    UKY_612,
    UKY_609,
    WIKI_EN_PLODIA,
    WIKI_PLODIA,
    WIKI_TINEOLA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Paris 17e (75017) : les sept conclusions de l’enquête',
      points: [
        '**Elle est entrée avec un objet** : aliment sec, lainage, carton ou nid.',
        '**Le neuf n’immunise pas** : un déménagement transporte aussi les cocons.',
        '**La seconde main** passe par le lavage ou le congélateur, sans exception.',
        '**Le voisin** est la dernière hypothèse, pas la première.',
        '**Coût** : 120 € TTC au minimum pour une pièce, devis gratuit ailleurs ([les tarifs](/tarifs/mites)).',
        '**Traitement** : source retirée, cocons aspirés, vapeur, froid, produit dans les fentes seulement.',
        '**Urgence** : une réponse chaque jour de l’année, sans surcoût, et une garantie d’un an.',
      ],
    },
    barometre: 'Une enquête sans preuve ne vaut rien : nos données proviennent des références citées en fin de page. Deux lectures complémentaires : [le parcours des mites alimentaires jusqu’à la cuisine](/blog/mites-alimentaires-cuisine) et [l’origine des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Le suspect ne ressemble à aucune de ces images ? La page [identifier un nuisible](/identifier-nuisible) en présente d’autres, du charançon à l’anthrène.',
    methodes: {
      titre: 'Élimination des mites à Paris 17e : la bonne arme pour chaque indice',
      intro: 'Le lieu où l’on trouve la larve dicte le traitement. Voici la logique que suit le technicien, une fois l’origine établie.',
      items: [
        { t: 'Des fils dans un paquet : l’évacuation', x: 'Le contenant part sous double sac, et tout ce qui le touchait est ouvert. C’est la mesure la plus rapide, et celle sans laquelle les suivantes ne servent à rien.' },
        { t: 'Des cocons dans un angle : l’aspiration', x: 'Brosse douce, puis embout étroit, puis lampe pour vérifier. Tringles, cadres, coffres de volets et trous de chevilles reçoivent la même attention que les étagères.' },
        { t: 'Des larves dans une moquette : la vapeur', x: 'La chaleur traverse les brins sans laisser de résidu. Ce traitement convient aux sols textiles et aux sièges stables. Le passage est lent, bande après bande, meubles déplacés.' },
        { t: 'Des œufs possibles dans un pull : le froid', x: 'On ne les voit pas, on les suppose. Sac hermétique, température basse et constante, deux semaines minimum : l’étoffe ressort intacte et le doute est levé.' },
        { t: 'Une fuite sous une plinthe : l’insecticide', x: 'Quand la larve a gagné un vide inaccessible, un produit réservé aux professionnels est déposé à l’entrée de ce vide, dans une pièce préparée.' },
      ],
    },
    pourquoi: {
      titre: 'Six qualités d’une bonne équipe anti-mites dans le 17e',
      items: [
        { t: 'Elle pose des questions', x: 'Achats, cadeaux, travaux, déménagement : cinq minutes de conversation font gagner une heure de recherche.' },
        { t: 'Elle s’adapte au bâti', x: 'Moulures et placards d’entrée d’un côté, cuisine intégrée et box de l’autre : l’inspection n’est pas la même.' },
        { t: 'Elle chiffre avant de venir', x: 'Le devis précède la visite, et le montant ne grimpe pas parce que l’on est dimanche.' },
        { t: 'Elle explique l’origine', x: 'Vous savez ce qui a apporté l’insecte. C’est la meilleure assurance contre une rechute.' },
        { t: 'Elle sait rester neutre', x: 'Entre voisins, ou entre bailleur et locataire, son constat décrit des faits et rien d’autre.' },
        { t: 'Elle est qualifiée', x: 'Certibiocide pour les produits, matériel professionnel pour la vapeur et l’aspiration, véhicule neutre si vous préférez.' },
      ],
    },
    attente: {
      titre: 'Mites dans le 17e : préserver les indices avant notre visite',
      faire: [
        'Placer l’insecte sur une **feuille blanche** et le photographier de près.',
        'Lister les **objets entrés** chez vous depuis six mois.',
        'Laisser le paquet suspect dans un **sac transparent** fermé, pour l’identification.',
        'Vérifier les **cartons** jamais ouverts et les housses qui se sont regonflées.',
        'Repérer l’**heure** et le mur où les papillons se posent le soir.',
      ],
      eviter: [
        'Tout vider à la benne : la **preuve** disparaît avec.',
        'Interpeller le voisin **sans vérification** préalable chez soi.',
        'Échanger ou prêter des **lainages** pendant l’enquête.',
        'Gazer le placard, ce qui **disperse** les larves et souille les denrées.',
        'Remettre à la cave un carton où l’on a vu des **fils blancs**.',
      ],
      note: 'Les trous sont là, mais ni fil ni papillon ? Ouvrez une seconde piste avec notre page sur [l’anthrène et ses larves velues](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Retrouver la source rapidement, c’est limiter le nombre de pièces à traiter. Le prix dépend donc de l’étendue : une cuisine aux Ternes, un dressing, ou un logement complet avec son box. Vous êtes fixé avant que nous nous déplacions.',
    garantie: {
      titre: 'Dossier rouvert ? La garantie après un traitement des mites à Paris 17e',
      paras: [
        'Un papillon solitaire, dans les premiers temps, ne rouvre pas l’enquête : il provient d’un cocon que rien ne laissait voir. Relevez le jour, laissez le piège en place et gardez vos contenants fermés.',
        'De nouveaux fils, une chenille ou des captures répétées constituent en revanche un **élément nouveau**. Pendant **douze mois**, nous revenons examiner ce qui a changé et reprendre le traitement si besoin. Avant ce second traitement, dites-nous franchement ce qui est entré dans le logement depuis : un cadeau, un tapis ou un sac de graines explique parfois tout.',
      ],
    },
    pros: {
      titre: 'Commerces, théâtres et bureaux du 17e : les mites côté professionnel',
      intro: 'Des halles des Ternes aux scènes du quartier Berthier, l’arrondissement mêle denrées et tissus. Nous adaptons l’enquête au métier.',
      items: [
        { t: 'Étals et boutiques alimentaires', x: 'Contrôle à la réception, zone d’attente pour les lots douteux, nettoyage des bacs. Le règlement (CE) n° 852/2004 fait de la lutte contre les nuisibles une obligation d’hygiène.' },
        { t: 'Restaurants de l’avenue des Ternes et des Batignolles', x: 'Réserve sèche inspectée hors service, traitement des fentes, pièges suivis et registre tenu à jour en vue d’un contrôle.' },
        { t: 'Scènes et loueurs de costumes', x: 'Laine, feutre, plumes, velours : chaque retour de prêt est un risque d’entrée. Nous proposons une procédure de quarantaine et un traitement par section.' },
        { t: 'Bureaux et résidences gérées', x: 'Moquettes, coin café, armoires de fournitures : une tournée régulière évite la surprise. Demandez un devis sur [notre page professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Fermer la porte aux mites dans le 17e : cinq contrôles à l’entrée',
      items: [
        { t: 'Le sas des courses', x: 'Avant de ranger, on retourne le sachet et on regarde le fond. Dix secondes par produit sec, puis direction la boîte étanche.' },
        { t: 'La douane des lainages', x: 'Occasion, prêt, héritage : lavage, pressing ou congélateur d’abord, cintre ensuite. La règle vaut aussi pour les peluches garnies de laine.' },
        { t: 'Le tri d’avant déménagement', x: 'Ne transportez ni paquet entamé ni tapis non aspiré. Un carton de moins à porter, une colonie de moins à loger.' },
        { t: 'La vigie du balcon', x: 'Graines en bidon, mangeoire nettoyée, corniche inspectée à l’automne : on ferme la voie des airs.' },
        { t: 'La ronde des oubliés', x: 'Deux fois par an, ouvrez ce que vous n’avez pas ouvert depuis la dernière ronde. C’est là que l’insecte aurait élu domicile.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 17e (75017) : une piste, un appel',
      paras: [
        'Cartons à livrer demain, réserve de restaurant contaminée, costumes attendus sur scène : quand l’**urgence** est réelle, nous prenons l’affaire le soir, le samedi ou un jour férié, au tarif habituel.',
        'Un numéro, le **07 68 07 72 19**, et une messagerie WhatsApp pour les photos. L’**exterminateur** au bout du fil vous dit quel indice protéger, quel objet isoler, et planifie le traitement dans le 17e avec vous.',
      ],
    },
    mairieNote: 'La **mairie du 17e** ne mène pas ce genre d’enquête. Pour un logement loué, écrivez au **propriétaire** ; pour un nid sur la toiture ou un local infesté, au **syndic** ; pour un appartement laissé à l’abandon dans l’immeuble, aux services d’hygiène de la Ville.',
  },
}

export default fiche
