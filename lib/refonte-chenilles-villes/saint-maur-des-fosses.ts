// Chenilles processionnaires à Saint-Maur-des-Fossés : refonte des pages chenilles par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94068 : 76 572 habitants, 11,26 km², 6 803 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/saint-maur-des-fosses.txt (Wikipédia : presqu’île dans le dernier méandre de la Marne,
// codes postaux 94100 et 94210, deux anciens villages jusqu’en 1791, bois et champs avant le chemin de fer, huit quartiers et
// leurs repères, 33,7 % de maisons et 65,3 % d’appartements en 2021, sept ponts et deux passerelles, piste du quai de la Pie,
// chemin de halage, abbaye fondée en 639 sur un éperon, avenue des Érables, places des Marronniers et des Tilleuls, stades
// Chéron et des Corneilles, lycée Condorcet à La Varenne), OpenStreetMap via infos.py (square des Lacs, parc Simone-Veil),
// photos de infos.py, IGN BD Forêt V2 (0 ha de forêt de pins). Saint-Maurice : 4,2 km (dossier).
// Limitrophes confirmées par un dossier : Champigny-sur-Marne (dossier de Champigny, la Marne marque la limite),
// Chennevières-sur-Marne (dossier de Chennevières), Sucy-en-Brie (dossier de Sucy, sans accès direct), Créteil (dossier de
// Créteil, sans page chenilles). Joinville-le-Pont, Bonneuil-sur-Marne et Saint-Maurice : non confirmées, non citées comme voisines.
// Photo réutilisée : lycee-teilhard-place-d-armes.jpg (aussi sur la page fourmis), seule photo libre du Vieux Saint-Maur ;
// les quatre autres photos ne figurent sur aucune autre page refondue de la ville.
// Écarté : citations et chiffres attribués au maire (logements réalisés, « 80 % de zones pavillonnaires »), pénalités SRU,
// personnes de l’histoire (cardinal, écrivain), « quatre îles réserves », altitude et distances absentes de l’extrait,
// emplacement des squares dans un quartier (non donné par le dossier), quartier prioritaire.
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94068', 'Saint-Maur-des-Fossés')
const WIKI_SM = wiki('Saint-Maur-des-Fossés', 'méandre de la Marne, quartiers, logement, ponts, toponymie')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Une ville entière logée dans l’ultime boucle de la Marne, des pavillons derrière leurs grilles, des squares et des rives plantées : à Saint-Maur-des-Fossés comme à La Varenne, la processionnaire du pin file ses boules de soie l’hiver, puis celle du chêne colonise les troncs au printemps. Diagnostic de l’arbre, nids coupés et détruits, colliers posés sur les pins : un traitement mécanique, sans pulvérisation.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Saint-Maur-des-Fossés (94100) : la presqu’île aux huit quartiers',
    paras: [
      'Avec **76 572 habitants** pour **11,26 km²**, Saint-Maur-des-Fossés atteint **6 803 habitants au km²** (geo.api.gouv.fr). Wikipédia la décrit comme une presqu’île : la commune occupe en entier l’ultime méandre que dessine la **Marne** avant de rejoindre la Seine. Saint-Maur et **La Varenne-Saint-Hilaire** furent deux villages séparés jusqu’en 1791, d’où deux codes postaux encore en usage, **94100** et **94210**. Au temps des diligences, des bois et des champs occupaient l’essentiel des terres ; le rail puis les lotissements y ont dessiné une ville de jardins.',
      'Les maisons individuelles représentaient en 2021 **un tiers du parc** (33,7 %, d’après Wikipédia). Côté arbres, la BD Forêt de l’IGN ne recense pas de forêt de pins à Saint-Maur-des-Fossés : la processionnaire du pin colonise ici des sujets plantés un par un, au fond d’un terrain, devant une résidence ou le long d’une rue. Sa femelle, explique le ministère de l’Agriculture, choisit les silhouettes qui se dessinent sur un ciel clair : l’arbre seul et la bordure d’un massif passent avant le cœur d’un bosquet. La **processionnaire du chêne** ne mange que du chêne et tisse son nid à même l’écorce.',
      'Basée à **Saint-Maurice**, à 4,2 kilomètres, notre **société de lutte contre les chenilles processionnaires** commence chaque visite par l’essence de l’arbre. Pin ou cèdre d’un côté, chêne de l’autre : saison, geste et tarif diffèrent. Comptez **89 € TTC** au minimum quand le nid se décroche sans matériel de hauteur ([présentation du service](/services/chenilles-processionnaires)). Sur ces mêmes terrains, nous enlevons aussi les [nids de guêpes à Saint-Maur](/destruction-nid-guepes/saint-maur-des-fosses) et les [nids de frelons saint-mauriens](/destruction-nid-frelon/saint-maur-des-fosses) cachés dans les branches et les haies.',
    ],
  },
  chiffres: [
    { valeur: '6 803 hab/km²', texte: 'sur la presqu’île, d’après geo.api.gouv.fr. Les terrains se touchent : un pin chargé de nids chez l’un concerne les jardins mitoyens.', source: GEO },
    { valeur: '33,7 %', texte: 'des logements saint-mauriens sont des maisons, selon le décompte de 2021 que cite Wikipédia. Sur ces parcelles privées, c’est le propriétaire qui décide du traitement de ses arbres.', source: WIKI_SM },
    { valeur: '0 ha', texte: 'de pinède dans la BD Forêt de l’IGN pour la commune. Les nids du pin se trouvent sur des sujets isolés, chez les particuliers ou en bordure de résidence.', source: IGN_BDFORET },
    { valeur: '1 à 3 ans', texte: 'pour une poussée de processionnaires du pin, que suivent cinq à huit années calmes (ministère de l’Agriculture). Un hiver sans nid ne promet rien pour le suivant.', source: DSF_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Saint-Maur-des-Fossés : rives, places et squares, cinq lieux sous surveillance',
    intro: 'La Pie, les Mûriers, La Varenne, Champignol, Adamville, le Parc, Saint-Maur-Créteil et le Vieux Saint-Maur : Wikipédia compte huit quartiers, que l’on appelle parfois des « villages ». Une chenille ignore ces frontières ; elle a besoin d’un pin bien dégagé ou d’un chêne. Avant tout traitement, voici cinq lieux où lever la tête.',
    zones: [
      {
        nom: 'Les rives de la Marne, ses ponts et le halage',
        texte: 'Cinq ponts routiers, deux ponts ferroviaires et deux passerelles franchissent la rivière autour de la presqu’île (Wikipédia). En contrebas, le **chemin de halage** fait le tour des berges, et une piste à double sens longe le **quai de la Pie**, entre le pont de Bonneuil et la passerelle du Halage. Sur ces rives arborées, la menace descend des cimes : arrachés à un nid de chêne, les poils voyagent sur des dizaines, parfois des centaines de mètres (Wikipédia). Mieux vaut observer les écorces que le sol.',
        photo: photoVille('saint-maur-des-fosses', 'pont-de-saint-maur.jpg', 'Le pont de Saint-Maur au-dessus de la Marne', 'Un **pont sur la Marne** à Saint-Maur : d’avril à juillet, sur les rives boisées, on évite de pique-niquer au pied d’un chêne soyeux.', 'Lecheminlu', 'FAL', 'https://commons.wikimedia.org/wiki/File:Pont_St-Maur.jpg'),
      },
      {
        nom: 'Le Vieux Saint-Maur, entre l’abbaye et la place d’Armes',
        texte: 'Place d’Armes, lycée Teilhard-de-Chardin et abbaye : Wikipédia place ces trois repères dans le Vieux Saint-Maur. L’abbaye, fondée en 639, se dressait sur un éperon dont la pente raide vers la Marne explique le mot « Fossés ». Murs de pierre, cours et jardins en gradins : un cèdre ou un pin qui dépasse d’une clôture, en plein soleil, présente au papillon la silhouette idéale. Devant un établissement scolaire, le premier interlocuteur reste la direction.',
        photo: photoVille('saint-maur-des-fosses', 'lycee-teilhard-place-d-armes.jpg', 'Façade de brique et de pierre du lycée Teilhard-de-Chardin, au bord de la place d’Armes pavée, à Saint-Maur-des-Fossés', 'La **place d’Armes** devant le lycée Teilhard-de-Chardin : aux abords d’une école, une chenille sur le pavé se signale tout de suite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lyc%C3%A9e_Teilhard_Chardin_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2020-08-24_-_1.jpg'),
      },
      {
        nom: 'Le square des Lacs et ses bassins',
        texte: 'OpenStreetMap recense le **square des Lacs**, dont les bassins s’entourent de roseaux, de bambous et de grands arbres. Roseaux et bambous laissent indifférentes les deux processionnaires ; un chêne ou un conifère de la rive, non. Au printemps, on choisit un banc éloigné de tout tronc voilé de soie, et l’on avertit la mairie dès qu’un nid se montre sur un arbre public.',
        photo: photoVille('saint-maur-des-fosses', 'square-des-lacs-bassin.jpg', 'Un bassin bordé de roseaux, de bambous et de grands arbres au square des Lacs à Saint-Maur-des-Fossés', 'Le **bassin du square des Lacs** : les bambous ne risquent rien, les grands arbres du bord se surveillent entre avril et juillet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bassin_Sud_Square_Lacs_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-23_-_1.jpg'),
      },
      {
        nom: 'Le square Gambetta, entre pelouse et allée sablée',
        texte: 'Une pelouse, une allée de sable, des bancs, des haies taillées : le **square Gambetta** a le profil d’un jardin public de voisinage. Quand la colonie du pin a terminé son cinquième stade, elle réclame une terre chaude et meuble où s’enfouir à quelques centimètres (ministère de l’Agriculture) ; un liseré sablé ou une plate-bande exposée lui suffit. Une file qui coupe l’allée ? On éloigne les enfants, on n’y touche pas, et l’on prévient les services municipaux.',
        photo: photoVille('saint-maur-des-fosses', 'square-gambetta-pelouse.jpg', 'Une pelouse, une allée sablée, des bancs et des haies au square Gambetta à Saint-Maur-des-Fossés', 'L’**allée sablée du square Gambetta** : en mars, une colonne de chenilles qui file vers la terre meuble se contourne de loin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Gambetta_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-03-25_-_1.jpg'),
      },
      {
        nom: 'Le jardin Simone-Veil et les immeubles neufs',
        texte: 'Le **jardin Simone-Veil** déroule ses allées tapissées de lierre entre des immeubles récents. Les appartements forment **65,3 %** des logements de la ville (Wikipédia, 2021), et chaque résidence neuve s’accompagne de plantations. En copropriété, l’arbre d’une pelouse commune appartient à l’ensemble des copropriétaires : l’échenillage se commande par le **syndic**, jamais par un résident seul. Un jeune pin planté en plein soleil au milieu d’un gazon attire les pontes comme un vieil arbre.',
        photo: photoVille('saint-maur-des-fosses', 'jardin-simone-veil.jpg', 'Une allée bordée de lierre dans le jardin Simone-Veil entre des immeubles récents', 'Le **jardin Simone-Veil** au pied d’immeubles neufs : dans une résidence, c’est le syndic qui fait retirer les nids des arbres communs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Simone_Veil_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2025-01-26_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier les chenilles processionnaires à Saint-Maur-des-Fossés : aiguilles ou feuilles, quatre photos',
    intro: 'Sur la presqu’île, on regarde l’arbre avant la bête. Des aiguilles désignent la processionnaire du pin ; des feuilles lobées, celle du chêne. De là découlent la période à risque et le traitement. En cas de doute : notre [outil pour identifier un nuisible](/identifier-nuisible).',
    items: [
      {
        nom: 'Le cortège brunâtre venu du pin',
        texte: 'Une chenille de **40 mm** au plus, brunâtre, piquetée de taches rougeâtres, au corps hérissé (ARS Île-de-France). À la sortie de l’hiver, toute la colonie descend du pin tête contre queue et part en quête d’un sol où disparaître ; l’ARS Auvergne-Rhône-Alpes la signale au sol de février à avril. On la regarde passer de loin.',
        photo: { ...PH_PROCESSION, legende: 'Un **cortège de processionnaires du pin** : à Saint-Maur, il coupe en fin d’hiver un trottoir, une allée de pavillon ou le halage.' },
      },
      {
        nom: 'Le cocon blanc perché en bout de rameau',
        texte: 'Quand **novembre** apporte les premiers froids, les chenilles s’enferment dans une poche de soie blanche au bout d’un rameau exposé au sud. Selon le ministère de l’Agriculture, les pondeuses préfèrent le pin noir, puis le maritime, le sylvestre et le pin d’Alep ; le cèdre ne vient qu’en dernier. Désertée au printemps, la poche garde ses poils urticants plusieurs années (ARS Île-de-France).',
        photo: { ...PH_NID_PIN, legende: 'Un **cocon d’hiver en bout de rameau de pin** : depuis les trottoirs saint-mauriens, on le distingue dès que les érables ont perdu leurs feuilles.' },
      },
      {
        nom: 'La grappe jaunâtre accrochée au chêne',
        texte: 'La chenille du chêne atteint **50 mm**, jaunâtre, un trait foncé courant sur le dos (ARS). Elle se nourrit seulement de feuilles de chêne et s’entasse par **centaines** dans une nappe soyeuse plaquée sur le tronc ou une charpentière. Ses touffes réunissent des poils d’environ 200 microns ; la nymphose se fait sur place, en juin ([la processionnaire du chêne en détail](/blog/chenille-processionnaire-du-chene)).',
        photo: { ...PH_CHENE_NID, legende: 'Ces **chenilles du chêne en grappe sur leur nid** se cherchent entre avril et juillet sur l’écorce d’un chêne de square ou de jardin, du regard, jamais de la main.' },
      },
      {
        nom: 'Le défilé du chêne sur l’écorce',
        texte: 'Les chenilles du chêne progressent en rangs larges sur le fût, montent, redescendent, et ne s’enterrent jamais (ARS Auvergne-Rhône-Alpes). Pour la Ville de Paris, leurs processions débutent entre mai et mi-juillet et touchent rarement le sol. Le vent fait le reste : il détache les poils et les dépose bien au-delà de l’arbre.',
        photo: { ...PH_CHENE_TRONC, legende: 'Chenilles du chêne **en défilé sur un fût** : au bord de la Marne, la brise disperse leurs poils vers les pelouses voisines.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Saint-Maur-des-Fossés : saisons, établissements scolaires, animaux de compagnie',
    paras: [
      'Transposé à Saint-Maur, le calendrier régional donne cinq rendez-vous. **Novembre** : les colonies du pin bouclent leur abri. **De janvier à mai** : les pins deviennent la zone à risque, les colonies descendant au printemps. **D’avril à juillet** : place aux chênes, toujours d’après l’ARS Île-de-France. **De fin juin à mi-août** : vol nocturne des papillons du pin, chaque ponte groupant 150 à 220 œufs (Wikipédia). **Août** : l’ARS Auvergne-Rhône-Alpes conseille d’accrocher les pièges à phéromones. Notre traitement suit cette horloge.',
      'Dans sa réponse à un sénateur, le ministère de la Santé prend deux exemples, la **cour d’école** et le **parc municipal** : si l’impact sanitaire y est manifeste, détruire les nids peut devenir une obligation. Saint-Maur accueille des lycées du Vieux Saint-Maur (Teilhard-de-Chardin) à La Varenne (Condorcet), et des écoles dans chaque quartier. Le traitement d’un arbre public incombe à la collectivité qui le gère ; une crèche ou une école privée s’adresse à une entreprise spécialisée. Pour les enfants, une règle : jamais de chenille poilue dans la main, même inerte.',
      'Halage, squares, trottoirs plantés : les chiens saint-mauriens sortent matin et soir. S’il lèche une procession, la langue peut se nécroser, et les chats aussi sont exposés (ARS Île-de-France). Bave abondante, babines gonflées, souffle court : on le saisit ganté, sans frictionner, et l’on file chez le vétérinaire. Deux numéros de centre antipoison vétérinaire, 04 78 87 10 40 et 02 40 68 77 40, répondent tous les jours entre 8 h 30 et minuit.',
      'D’une année sur l’autre, les populations varient. La processionnaire du chêne peut proliférer quatre ou cinq ans d’affilée (Wikipédia). En 2026, les Yvelines en ont fait l’expérience : fin mai, la préfecture a interdit au public un secteur de la forêt de Rambouillet, envahi par cette espèce, jusqu’au 1er juin. Le ministère de l’Agriculture prévient qu’aucune technique ne bloque une nouvelle pullulation : l’inspection des arbres revient chaque hiver, avant tout nouveau traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Saint-Maur-des-Fossés (94100) : de la photo au planning, notre méthode',
    etapes: [
      { t: 'L’image, puis le chiffrage', x: 'Depuis le trottoir ou le fond du jardin, photographiez l’arbre en entier puis le nid, et envoyez le tout sur WhatsApp. Nous en tirons quelle espèce, combien de nids, à quelle hauteur, par où passer. Le tarif tombe avant tout déplacement : **89 € TTC** au minimum quand le nid se décroche depuis le sol, **149 € TTC** lorsqu’il réclame la perche télescopique ; nacelle, rangée d’arbres ou copropriété passent **sur devis**.' },
      { t: 'Le décrochage en combinaison', x: 'Équipé d’une combinaison, de gants, d’un masque et de lunettes, le technicien coupe la branche qui porte le nid ou l’en sépare, puis procède à sa destruction sécurisée, sans dispersion des poils. Pour le pin, mieux vaut agir l’hiver, avant que les colonies descendent ; le chêne se traite à la belle saison.' },
      { t: 'Le collier et les phéromones', x: 'Un nid de pin trop haut pour la perche ? Le tronc reçoit un **écopiège** : sa collerette barre la route aux chenilles qui descendent et les fait tomber dans un sac de terre où elles s’enfouissent sans atteindre la pelouse. Aux beaux jours, nous suspendons des **pièges à phéromones** qui leurrent les papillons mâles.' },
      { t: 'Le calendrier et la garantie', x: 'Vous gardez un planning pour l’an prochain et des conseils pour installer des **nichoirs à mésanges** et choisir les essences d’une haie ou d’une terrasse. Ce **traitement** reste garanti **1 an** ; syndic et bailleur reçoivent, s’ils le souhaitent, une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Saint-Maur-des-Fossés (94100) : cinq scènes de la presqu’île',
    cas: [
      { t: 'Trois cocons au sommet d’un pin de La Varenne', x: 'Décembre : trois poches blanches tout en haut d’un pin plus grand que la maison. Les chenilles sont encore à l’abri, moment parfait pour l’échenillage. Traitement à la perche, destruction des nids, puis collier à la fin de l’hiver si un rameau échappe à l’outil. Un nid perché revient à **149 € TTC** ; dès deux nids, nous chiffrons un devis.' },
      { t: 'Un cortège au pied d’un muret, rue de pavillons', x: 'Mars : des chenilles en file longent un mur vers un massif. Faites rentrer enfants et animaux, ne marchez pas dessus, ne la détournez pas, prenez une photo de loin. Le traitement porte ensuite sur le pin d’origine, chez vous ou à côté : nids restants retirés, tronc équipé pour l’hiver d’après. Le carré de terre où elle a plongé, lui, se tient à l’écart des enfants.' },
      { t: 'Une nappe de soie sur le chêne d’une résidence', x: 'Juin : un nid collé à l’écorce surplombe le chemin du parking. Un copropriétaire alerte le syndic, cliché daté joint ; le syndic nous passe commande pour l’**élimination des nids** et garde l’attestation pour l’assemblée. Un chêne très haut se traite à la nacelle, chiffrée sur devis.' },
      { t: 'Le chien de retour du halage, babines enflées', x: 'L’**urgence** est d’abord pour l’animal : mains gantées, aucune friction, cabinet vétérinaire sans délai. L’arbre passe après : s’il pousse dans votre jardin, nous venons ; s’il borde une berge ou un square, la mairie doit être prévenue.' },
      { t: 'Une ancienne poche grise dans un cèdre du Vieux Saint-Maur', x: 'Elle semble morte ; elle ne l’est pas pour la peau. Les poils d’un nid abandonné restent irritants pendant des années, avertit l’ARS Île-de-France. Pour la processionnaire du pin, le cèdre reste un pis-aller, mais un pis-aller habitable. Nous la retirons avec l’équipement complet, comme un nid occupé.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Saint-Maur-des-Fossés : État, commune, propriétaire, syndic, qui doit agir ?',
    paras: [
      'Le code de la santé publique range les deux processionnaires sur sa liste d’espèces nuisibles à la santé humaine (article D. 1338-1), où les a fait entrer le décret n° 2022-686 d’avril 2022. Au **préfet** du département revient, d’après l’article R. 1338-4, d’arrêter prévention et lutte ; au **maire**, selon l’article R. 1338-8, de veiller sur place à leur respect, avec la possibilité de nommer des référents. L’ARS Île-de-France insiste : ces chenilles sont indigènes, l’objectif est de réduire le risque, non de les rayer de la carte.',
      'À Saint-Maur, la réponse dépend du propriétaire de l’arbre. Rue, square, école publique : la collectivité gestionnaire fait intervenir ses agents formés et équipés. Jardin privé : l’ARS renvoie vers un professionnel spécialisé, que le propriétaire de la maison mandate et rémunère pour le **traitement** de ses arbres. Avec un logement sur trois en maison, ce cas de figure revient sans cesse sur la presqu’île.',
      'Pour une copropriété, les arbres des espaces partagés dépendent du **syndic** ; dans un immeuble social, du bailleur. La commune de Fresnes, par exemple, oblige depuis l’été 2026 (arrêté n° 2026-206 du 30 juin) propriétaires, syndics et bailleurs à surveiller leurs arbres puis, si l’infestation présente un risque, à mandater une entreprise spécialisée. Saint-Maur-des-Fossés a-t-elle un texte du même genre ? Posez la question en mairie.',
    ],
  },
  faq: [
    { q: 'Les tarifs changent-ils entre La Varenne-Saint-Hilaire (94210) et Saint-Maur (94100) ?', a: 'Non : une seule commune, une seule grille. **89 € TTC** au minimum si l’on atteint le nid sans matériel, **149 € TTC** s’il faut la perche télescopique, devis gratuit au-delà ([tous nos tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'Avenue des Érables, place des Marronniers, place des Tilleuls : ces essences attirent-elles les processionnaires ?', a: 'Non. La chenille du chêne ne mange que du chêne ; celle du pin pond sur les pins et, faute de mieux, sur un cèdre ou un autre conifère. Érables, marronniers et tilleuls sont hors de leur menu. Un pin ou un chêne planté à proximité peut en revanche porter des nids.' },
    { q: 'Je pédale sur la piste du quai de la Pie : que changer entre janvier et juillet ?', a: 'Contourner largement toute colonne au sol, ne pas faire de pause sous un arbre voilé de soie, garder des manches longues. Au retour, une douche qui rince bien les cheveux (Santé.fr) et une lessive très chaude, plus de 60 °C, comme le recommande l’ARS Auvergne-Rhône-Alpes.' },
    { q: 'Le pin de mon jardin de La Varenne dépasse la toiture : faudra-t-il une nacelle ?', a: 'Pas nécessairement. Notre chantier filmé à Versailles le montre : les nids d’un pin, puis ceux de plusieurs cèdres, ont été décrochés à la perche, sans recours à la nacelle. Si la perche ne suffit pas, la nacelle fait l’objet d’un devis tenant compte de la hauteur et du nombre de nids.' },
    { q: 'Un nid au-dessus des bancs du square des Lacs ou du square Gambetta : à qui le dire ?', a: 'Aux services de la ville, qui gèrent les squares publics et y envoient leurs agents. Donnez l’emplacement précis de l’arbre et joignez une photo ; en attendant, tenez les enfants à distance du tronc.' },
    { q: 'Les chenilles de mon jardin arrivent-elles du bois de Vincennes ?', a: 'La Ville de Paris signale la processionnaire du pin dans le bois de Vincennes, et celle du chêne uniquement dans les bois de Vincennes et de Boulogne. Mais le ministère de l’Agriculture indique qu’une pondeuse peut chercher son arbre à quelques kilomètres : un jardin voisin est une origine tout aussi plausible.' },
    { q: 'La Marne fait-elle barrière aux papillons ?', a: 'Non. Selon Wikipédia, l’espèce s’éloigne jusqu’à 5 à 6 km de l’endroit où elle est née, en terrain ouvert. Une rivière ne l’arrête pas.' },
    { q: 'Des arbres bordent le stade Adolphe-Chéron ou celui des Corneilles : que faire si des chenilles approchent ?', a: 'Alertez le gestionnaire du stade, la mairie s’il est municipal. En saison, pas d’étirements adossés à un tronc soyeux, et les sacs restent loin des arbres porteurs de nids.' },
    { q: 'Locataire à Saint-Maur-Créteil, qui fait retirer le nid du chêne de la résidence ?', a: 'Le syndic en copropriété, le bailleur dans un logement social. Envoyez-lui une photo datée de l’arbre. Après l’échenillage, il reçoit l’attestation d’intervention, utile pour le suivi de la résidence.' },
    { q: 'Mon voisin laisse son pin couvert de nids : quels recours ?', a: 'D’abord la discussion, photos en main. Ensuite la mairie : le maire fait appliquer sur la commune les mesures arrêtées par le préfet (articles R. 1338-4 et R. 1338-8 du code de la santé publique) et vous indiquera les règles en vigueur à Saint-Maur.' },
    { q: 'Mon terrain du Vieux Saint-Maur descend vers la Marne : où les chenilles s’enterrent-elles ?', a: 'Dans une terre meuble et ensoleillée, à quelques centimètres de profondeur, selon le ministère de l’Agriculture : un talus exposé, un massif fraîchement bêché. Ces sites d’enfouissement restent irritants plusieurs années (ARS Île-de-France) ; on n’y jardine pas sans gants.' },
    { q: 'Mon linge et mes salades risquent-ils quelque chose si je ne touche pas l’arbre ?', a: 'Oui. Santé.fr le souligne : le vent transporte les soies, qui irritent sans qu’on ait touché quoi que ce soit. L’ARS Île-de-France recommande de ne pas étendre de linge près d’un arbre infesté et de bien rincer la récolte du potager.' },
    { q: 'Combien de temps après l’exposition une réaction peut-elle survenir ?', a: 'Selon Santé.fr, moins de 8 heures pour la peau et 1 à 4 heures pour une conjonctivite. L’ARS Auvergne-Rhône-Alpes évoque des symptômes cutanés persistant 10 à 18 jours. Personne sourde ou malentendante : le 114. Gêne pour respirer : 15 ou 112.' },
    { q: 'Pourquoi trouve-t-on les nids du pin du côté du soleil ?', a: 'Le nid d’hiver fonctionne comme un chauffage : le ministère de l’Agriculture le décrit orienté vers le soleil, à la manière d’un radiateur. L’ARS Île-de-France situe ces nids en bout de branche, bien exposés. On inspecte donc d’abord la face sud du pin.' },
    { q: 'Comment un écopiège arrête-t-il les chenilles ?', a: 'Une collerette encercle le tronc : en descendant, les chenilles butent contre elle et glissent vers un sac de terre, où elles s’enfouissent sans rejoindre le jardin. Posé avant la descente, il accompagne le décrochage des nids sans s’y substituer.' },
    { q: 'Un produit à pulvériser existe-t-il contre ces chenilles ?', a: 'Il existe un produit phytosanitaire, le Bacillus thuringiensis, que l’on applique sur des chenilles encore jeunes, avant leurs processions (ARS Auvergne-Rhône-Alpes). Nous ne l’employons pas : notre lutte passe par le retrait des nids, les colliers, les phéromones et les nichoirs.' },
    { q: 'Mon chat a joué avec une chenille : quels signes guetter ?', a: 'Salivation marquée, gonflement de la langue ou de la face, gêne respiratoire, yeux irrités (préfecture des Yvelines). Prenez-le avec des gants, ne frottez rien et appelez le vétérinaire ou le centre antipoison vétérinaire.' },
    { q: 'Pourquoi le 18 mai revient-il quand on parle de chenilles processionnaires ?', a: 'D’après Wikipédia, c’est la journée des chenilles processionnaires. Elle tombe en pleine saison du chêne : bon prétexte pour faire le tour du jardin.' },
    { q: 'Intervenez-vous dans les communes limitrophes de Saint-Maur-des-Fossés ?', a: 'Oui. Sur l’autre rive, [Champigny-sur-Marne](/chenilles-processionnaires/champigny-sur-marne) au nord et [Chennevières-sur-Marne](/chenilles-processionnaires/chennevieres-sur-marne) ont leur page, de même que [Sucy-en-Brie](/chenilles-processionnaires/sucy-en-brie), voisine sans accès direct. Créteil, limitrophe aussi, est desservie depuis Saint-Maurice.' },
    { q: 'Un dimanche soir à Saint-Maur-des-Fossés, une intervention d’urgence contre les chenilles est-elle possible ?', a: 'Oui : nous travaillons 7j/7, y compris en soirée et le week-end. Une colonne de chenilles devant une école, un nid qui pend au-dessus du sable où jouent les petits : l’**urgence** est évidente. Une photo par WhatsApp ou un appel (07 68 07 72 19), et vous connaissez le prix avant que nous prenions la route.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SM,
    IGN_BDFORET,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    SANTE_FR,
    ARS_ARA,
    PARIS_CHENILLES,
    SENAT_DECRET,
    PREF78_RAMBOUILLET,
    FRESNES_ARRETE,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Saint-Maur-des-Fossés (94100) : sept points à retenir',
      points: [
        '**Pin puis chêne** : l’ARS Île-de-France fixe le risque de janvier à mai pour le premier, d’avril à juillet pour le second.',
        '**Pas de forêt de pins** selon l’IGN : les nids du pin se logent sur des arbres de jardin isolés.',
        '**Une maison sur trois logements** (Wikipédia) : le propriétaire commande le traitement de ses arbres.',
        '**Prix** : 89 € TTC minimum pour un nid à portée, 149 € TTC si la perche devient nécessaire, devis au-delà ([grille chenilles](/tarifs/chenilles-processionnaires)).',
        '**Lutte mécanique** : décrochage des nids, colliers, phéromones, nichoirs.',
        '**Arbre public** : la collectivité ; **arbre privé** : propriétaire, syndic ou bailleur.',
        '**Un an de garantie**, attestation fournie au syndic qui la demande, équipe installée à Saint-Maurice (4,2 km).',
      ],
    },
    barometre: 'Les données de cette page viennent toutes de sources publiques listées plus bas : l’IGN, Wikipédia, la Ville de Paris, le ministère de l’Agriculture, Santé.fr et deux agences régionales de santé. La vie d’une colonie, depuis la ponte jusqu’à sa descente sous terre, est racontée dans [la processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    interventionNote: 'À Versailles, nous avons filmé un chantier où la perche télescopique a suffi : un pin d’abord, des cèdres ensuite, aucune nacelle. Les risques liés à chaque stade sont détaillés dans [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    methodes: {
      titre: 'Perche, collerette, leurres : nos méthodes de traitement des chenilles processionnaires à Saint-Maur-des-Fossés',
      intro: 'Un pin de La Varenne, un chêne de copropriété à Saint-Maur-Créteil, un cèdre derrière un mur du Vieux Saint-Maur : à chaque arbre sa saison et son outil, selon l’espèce et la hauteur.',
      items: [
        { t: 'Décrocher, puis détruire', x: 'Avec ou sans perche télescopique, chaque nid est détaché puis détruit sans que les poils s’échappent. Wikipédia recommande d’écheniller le pin au lendemain d’une nuit fraîche ; la Ville de Paris enlève ceux du chêne à la fin du printemps ou à l’entrée de l’été.' },
        { t: 'L’écopiège', x: 'La collerette fait le tour du pin, et les chenilles qui dévalent le tronc finissent dans un sac empli de terre. Elle s’installe en fin d’hiver sur un arbre dont un nid reste inaccessible.' },
        { t: 'Les phéromones', x: 'Accrochés près des arbres l’été, les pièges leurrent les papillons mâles. Chaque mâle capturé, c’est une ponte de moins pour l’hiver suivant.' },
        { t: 'Les alliés à plumes et à ailes', x: 'Les mésanges avalent les chenilles âgées, les chauves-souris chassent les papillons. Un complément au jardin, qui ne dispense jamais d’écheniller.' },
        { t: 'Ce que nous écartons', x: 'Le Bacillus thuringiensis, que l’on pulvérise : un produit phytosanitaire bien réel, absent de nos prestations. Aucun nid secoué non plus au-dessus d’un potager.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de faire appel à une société de lutte contre les chenilles processionnaires proche de Saint-Maur-des-Fossés',
      items: [
        { t: 'Un prix connu à l’avance', x: '89 € TTC minimum, 149 € TTC avec la perche, devis gratuit sur photo dans les autres cas.' },
        { t: 'L’essence vérifiée', x: 'Pin, cèdre ou chêne : la saison et le geste du traitement en dépendent, nous le vérifions d’abord.' },
        { t: 'Aucun poil semé au jardin', x: 'Les nids partent à la destruction, jamais secoués au-dessus des massifs.' },
        { t: 'Des techniciens équipés', x: 'Combinaison, gants, masque et lunettes à chaque passage.' },
        { t: 'Une saison préparée', x: 'Planning, colliers, phéromones et nichoirs visent l’hiver qui suit.' },
        { t: 'Une base à 4,2 km', x: 'De Saint-Maurice, nous gagnons la presqu’île rapidement, 7j/7.' },
      ],
    },
    attente: {
      titre: 'Des chenilles à Saint-Maur-des-Fossés : que faire avant notre arrivée',
      faire: [
        'Prendre l’arbre en photo **de loin**, sans passer sous les branches.',
        'Garder **enfants, chiens et chats** loin du tronc.',
        'Décrocher le **linge** étendu dans le jardin.',
        'Rincer à grande eau la **récolte** du potager.',
        'Laver très chaud (plus de 60 °C) les **habits** que l’on portait sous l’arbre.',
      ],
      eviter: [
        '**Aspirer, balayer ou tondre** une colonne en marche.',
        'Viser le nid au **tuyau d’arrosage** ou au manche à balai.',
        'Ramasser chenilles, cocons ou nids, **même desséchés**.',
        'Porter les mains aux **yeux** en rentrant.',
        'Laisser le chien **fouiner** au pied de l’arbre.',
      ],
      note: 'Calendrier de prévention et gestes utiles, saison après saison : [notre article sur le traitement et la prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'Sur la presqu’île, le coût d’un traitement se calcule d’après trois critères, quelle espèce, combien de nids, à quelle hauteur : un nid à hauteur d’épaule aux Mûriers ne mobilise pas le matériel qu’exige la cime d’un grand pin. Le montant est communiqué sur photo.',
    garantie: {
      titre: 'Saint-Maur-des-Fossés : que prévoit notre garantie chenilles si un nid revient ?',
      paras: [
        'Voir revenir un nid sur un arbre déjà passé au traitement ne veut pas dire que le travail a échoué : une pondeuse du pin franchit parfois quelques kilomètres, et la Marne ne la retient pas. Nous recherchons d’abord la provenance de la colonie.',
        'La garantie court **un an** : de nouveaux nids sur un arbre traité, et nous repassons pour le constat puis l’intervention, dans les conditions inscrites au devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, établissements : un calendrier de traitement contre les chenilles processionnaires à Saint-Maur-des-Fossés',
      intro: 'Près de deux logements sur trois sont des appartements à Saint-Maur (Wikipédia) : ceux qui gèrent des arbres en commun gagnent à prévoir l’année.',
      items: [
        { t: 'Copropriétés', x: 'Relevé des arbres touchés, prix arbre par arbre, échenillage des espaces communs, attestation pour le syndic.' },
        { t: 'Logement social', x: 'Passages programmés sur les pelouses et les cours des résidences, attestation transmise au gestionnaire.' },
        { t: 'Écoles privées, crèches, clubs', x: 'Intervention avant la saison à risque, hors des heures de présence, cours et terrains d’abord.' },
        { t: 'Commerces et bureaux', x: 'Parkings plantés et abords des vitrines : programme sur l’année, colliers et leurres à phéromones.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : cinq gestes contre le retour des chenilles processionnaires à Saint-Maur-des-Fossés',
      items: [
        { t: 'Décembre, l’inventaire', x: 'Nids du pin formés, érables dénudés : on compte les poches depuis la fenêtre.' },
        { t: 'Février, la collerette', x: 'Elle bloque les colonies hors d’atteinte avant leur départ.' },
        { t: 'Août, les leurres', x: 'Les pièges à phéromones réduisent les pontes à venir.' },
        { t: 'Octobre, le nichoir', x: 'Installé avant le printemps, il retient les mésanges charbonnières, friandes de chenilles âgées.' },
        { t: 'À la plantation', x: 'Au bord d’une terrasse ou d’un bac à sable, on plante un arbre dont aucune des deux processionnaires ne veut.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Saint-Maur-des-Fossés (94100) : nous venons vite, 7j/7',
      paras: [
        'Une colonne de chenilles sous le préau, un nid au-dessus du toboggan de la résidence, un chien qui vient d’en mâchouiller une : chacun de ces cas relève de l’**urgence**. Si quelqu’un respire mal, le 15 ou le 112 passent avant nous.',
        'Côté arbre, la **société de lutte contre les chenilles processionnaires** chiffre le traitement à distance, sur simple cliché WhatsApp ou au **07 68 07 72 19**. Puis l’**exterminateur de chenilles processionnaires** de l’équipe prend la route depuis Saint-Maurice, perche et tenue de protection chargées.',
      ],
    },
    mairieNote: 'Arbre de voirie, de square ou d’école publique : à Saint-Maur-des-Fossés, le signalement va à la **mairie**, qui fait appliquer la réglementation localement. On peut doubler l’alerte sur la plateforme nationale que relaie l’ARS Île-de-France.',
  },
}
export default fiche
