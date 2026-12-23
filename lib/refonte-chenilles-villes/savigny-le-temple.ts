// Chenilles processionnaires à Savigny-le-Temple : refonte des pages chenilles par ville (23/12/2026).
// Angle de la page : une ville nouvelle dont les maisons datent des années 1970 à 2000 ; l’arbre d’ornement de lotissement, la limite avec le
// voisin, les familles avec enfants, les lacs artificiels, la lisière de la forêt de Rougeau et les champs du sud.
// Faits sur la ville : geo.api.gouv.fr (77445, 31 148 habitants, 12,02 km²), dossier maquettes/outils/derat-blocs/dossiers/savigny-le-temple.txt
// (extrait Wikipédia : ville nouvelle de Sénart, sept quartiers, ru de Balory, forêt de Rougeau, occupation des sols 2018, parcs et jardins
// en 1999, coupure par la RD 346 et la voie ferrée, Templiers, La Grange-la-Prévôté), Insee RP 2023, OpenStreetMap (parc des Tourailles),
// IGN BD Forêt V2 (0 ha), photos Commons.
// Écartés : distances et altitudes (absentes de l’extrait), zone de sécurité prioritaire, rang démographique, essences de la forêt de Rougeau
// et du parc du château (inconnues), emplacement du parc des Tourailles, communes limitrophes (liste vide dans le dossier, seule Réau est citée).
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('77445', 'Savigny-le-Temple')
const WIKI_SLT = wiki('Savigny-le-Temple', 'ville nouvelle, quartiers, morphologie urbaine, occupation des sols, ru de Balory, forêt de Rougeau, histoire')
const INSEE_SLT: Source = { label: 'Insee, dossier complet, Savigny-le-Temple (77445) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77445' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un petit pin planté le jour de l’emménagement, trente ou quarante ans plus tôt, dépasse aujourd’hui le toit. À Savigny-le-Temple, ville nouvelle entre la forêt de Rougeau et les champs, c’est là que nous cherchons d’abord les nids de chenilles processionnaires. Envoyez une photo : nous nommons l’espèce, annonçons le prix, puis venons retirer les nids avant que la colonie ne descende sur la pelouse.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Savigny-le-Temple (77176) : des arbres qui ont grandi avec la ville',
    paras: [
      'Village agricole jusqu’au début des années 1970, Savigny-le-Temple a changé d’échelle avec la **ville nouvelle de Sénart**. L’Insee en garde la trace : **5 093 résidences principales** ont été achevées entre 1971 et 1990, puis 3 165 entre 1991 et 2005. À elles deux, ces périodes pèsent 78,8 % du parc. Un arbre mis en terre à la même époque que la maison est donc un adulte. S’il s’agit d’un pin ou d’un cèdre, sa cime peut porter un nid que personne ne voit depuis la terrasse.',
      'La commune loge **31 148 habitants** sur **12,02 km²** (Insee) et se partage presque à égalité entre maisons et appartements. La BD Forêt de l’IGN ne recense pas de forêt de pins à Savigny-le-Temple. L’alerte vient alors de résineux isolés : celui du jardin, celui de la résidence, celui de la rue. Le ministère de l’Agriculture décrit précisément ce penchant : les papillons vont vers une silhouette d’arbre qui se détache sur un fond clair. Un pin seul devant un champ ou un plan d’eau remplit la condition.',
      'Allo Nuisible IDF, **société de lutte contre les chenilles processionnaires** basée à Saint-Maurice (94), se déplace à Savigny sept jours sur sept. Le **traitement** est mécanique : nids retirés et détruits, colliers sur les troncs, pièges à phéromones l’été. Il débute à **89 € TTC** pour un nid accessible ; notre page [chenilles processionnaires : le service](/services/chenilles-processionnaires) en présente toutes les étapes. Un doute sur ce qui habite l’arbre ? Une boule grise en papier n’est pas de la soie : pensez aux [frelons à Savigny-le-Temple](/destruction-nid-frelon/savigny-le-temple).',
    ],
  },
  chiffres: [
    { valeur: '48,6 %', texte: 'des résidences principales de Savigny-le-Temple ont été achevées de 1971 à 1990. L’Insee date les murs, pas les plantations ; mais l’âge de votre maison donne une bonne idée de la hauteur qu’a pu prendre l’arbre d’origine.', source: INSEE_SLT },
    { valeur: '7 468', texte: 'habitants ont moins de 15 ans, soit 24,0 % de la population. Un enfant ramasse, touche, puis se frotte les yeux : la première protection tient dans une règle simple, on ne touche pas une chenille à poils.', source: INSEE_SLT },
    { valeur: '13,2 %', texte: 'du territoire était couvert de forêts en 2018, et 20,8 % de terres arables. Entre les deux et les maisons courent des bordures, le type d’endroit où se concentre la processionnaire du pin.', source: WIKI_SLT },
    { valeur: '5 à 6 km', texte: 'peuvent séparer un papillon du pin de l’arbre où il est né, en milieu ouvert. Un jardin propre une année peut donc recevoir une ponte venue d’ailleurs l’été suivant.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Où surveiller les chenilles processionnaires à Savigny-le-Temple : de Plessis-le-Roi au ru de Balory',
    intro: 'La RD 346 coupe la commune en deux : la ville au nord, un paysage resté rural au sud, avec la voie ferrée et ses zones d’activités à l’est (Wikipédia). Sept quartiers s’y répartissent. Voici cinq paysages, et pour chacun la question utile : quel arbre regarder, à quel moment, et qui appeler ?',
    zones: [
      {
        nom: 'Plessis-le-Roi et Plessis-la-Forêt, les jardins à contrôler',
        texte: 'Plessis-le-Roi, déjà cité dans un écrit de **1220**, réunit Sciences et Techniques, les Arcades, le Mistral et la Tramontane autour du Miroir d’eau. Son voisin de nom, **Plessis-la-Forêt**, était composé à 73 % de logements individuels en 1995, selon Wikipédia. Dans ces rues de maisons, le contrôle se fait en deux fois : les résineux en décembre, depuis l’étage ; les chênes en mai, en regardant le tronc et les grosses branches.',
        photo: photoVille('savigny-le-temple', 'plessis-roi.jpg', 'Les toits du quartier de Plessis-le-Roi à Savigny-le-Temple vus depuis une prairie', 'Les toits de **Plessis-le-Roi** vus de la prairie : reculer ainsi de quelques dizaines de pas permet d’apercevoir une cime que l’on ne voit jamais depuis son jardin.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Plessis_le_roiSLT.jpg'),
      },
      {
        nom: 'Le Centre-Ville et l’étang de la Justice, côté résidences',
        texte: 'Gare, mairie, commerces, immeubles : le **Centre-Ville** concentre l’habitat collectif, 85 % de ses logements en 1995. Les lacs artificiels font aussi partie du paysage de la ville nouvelle. Autour de l’**étang de la Justice**, un arbre a trois propriétaires possibles : la commune, une copropriété, un bailleur. Avant de demander un traitement, cherchez une clôture, un panneau, un numéro de bâtiment ; ce détail oriente le bon signalement.',
        photo: photoVille('savigny-le-temple', 'etang-justice.jpg', 'Un immeuble au bord de l’étang de la Justice à Savigny-le-Temple', 'L’**étang de la Justice** et ses immeubles clairs : au bord de l’eau, relevez le nom de la résidence avant de signaler un nid.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Slt3.jpg'),
      },
      {
        nom: 'Le Bourg et le lac du Couleuvrain',
        texte: 'Le village d’origine garde son église Saint-Germain, sa ferme du **Couleuvrain** et, à côté, un lac bordé d’arbres. Le Bourg est resté un secteur de maisons. Une rive donne envie de marcher en famille ou avec un chien. Alors, entre janvier et mai sous les pins, entre avril et juillet sous les chênes, on garde l’animal près de soi et l’on choisit un banc dégagé plutôt qu’une place au pied d’un tronc.',
        photo: photoVille('savigny-le-temple', 'lac-couleuvrain.jpg', 'Le lac du Couleuvrain à Savigny-le-Temple, rives boisées et flèche de l’église en reflet', 'Le **lac du Couleuvrain** et la flèche de Saint-Germain : sur une rive boisée, nous regardons les troncs avant les feuillages.', 'Tej', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Laccouleuvrain.jpg'),
      },
      {
        nom: 'La Grange-la-Prévôté et la Grange du Bois',
        texte: 'Deux noms proches, deux réalités. **La Grange-la-Prévôté** est un château dont le parc a été embelli par ses anciens propriétaires, selon Wikipédia. **La Grange du Bois** est un quartier de la ville nouvelle, avec le Clocher, la Résistance et les Droits-de-l’Homme, ces deux derniers comptant plus de 70 % de maisons en 1995. Dans un parc, vous signalez ; dans votre jardin, vous décidez. Les chenilles, elles, passent de l’un à l’autre par le vol du papillon.',
        photo: photoVille('savigny-le-temple', 'grange-3.jpg', 'Le château de la Grange à Savigny-le-Temple vu depuis la route, au bout de son allée', 'Le **château de la Grange** entre ses grands arbres : dans un parc, un nid aperçu se signale à l’entrée ou en mairie, sans quitter l’allée.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_Grange_ch%C3%A2teau.jpg'),
      },
      {
        nom: 'Les Cités-Unies et la plaine du ru de Balory',
        texte: 'Au sud, la ville s’arrête et les cultures commencent. Le **ru de Balory**, principal cours d’eau de la commune, y file entre deux talus avec quelques arbres pour seule compagnie. Aux **Cités-Unies**, une photographie montre encore un champ de blé mûr. Un pin planté en bout de parcelle, face à la plaine, est à la fois ensoleillé et très visible : deux qualités pour un jardin, et deux raisons de vérifier ses branches chaque hiver.',
        photo: photoVille('savigny-le-temple', 'balory-3.jpg', 'Un arbre penché au-dessus du ru de Balory à Savigny-le-Temple', 'Le **ru de Balory** et son arbre penché au milieu des cultures : en plaine, chaque silhouette isolée se remarque de loin, y compris par un papillon.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Sltrubalory.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pin, cèdre ou chêne : quelles chenilles processionnaires dans votre jardin de Savigny-le-Temple ?',
    intro: 'Commencez par l’arbre, vous aurez déjà la moitié de la réponse. Aiguilles et boule blanche : processionnaire du pin. Feuilles à lobes arrondis et plaque de soie sur l’écorce : processionnaire du chêne. Si la chenille vient d’une haie, d’un rosier ou d’un fruitier, il s’agit d’autre chose ; notre page [identifier un nuisible](/identifier-nuisible) aide à trier.',
    items: [
      {
        nom: 'Sur la pelouse, une corde vivante de chenilles brunes',
        texte: 'Tête contre queue, elles avancent d’un seul tenant. Brunâtres, tachées de rougeâtre, elles atteignent **40 mm** au plus (ARS Île-de-France). Elles viennent de quitter le pin et cherchent une terre meuble. L’ARS d’Auvergne-Rhône-Alpes situe ce voyage entre février et avril. Dans un jardin de lotissement, il peut finir sous une haie, dans un potager ou chez le voisin : notez la direction prise, sans intervenir.',
        photo: { ...PH_PROCESSION, legende: 'La **procession du pin** au ras du sol : dans un jardin savignien, rentrez les enfants, fermez la porte-fenêtre et photographiez à travers la vitre.' },
      },
      {
        nom: 'En cime, un cocon blanc tourné vers le soleil',
        texte: 'Ce nid d’hiver apparaît avec les premiers froids de novembre. Wikipédia signale des pontes de 150 à 220 œufs, collés en paquet ; le ministère de l’Agriculture compte des colonies de **200 chenilles** en moyenne à l’éclosion. La soie reste blanche et compacte tout l’hiver, bien visible quand les feuillus sont nus. Pins noirs et sylvestres en portent, les cèdres parfois. Pour suivre son année mois par mois, lisez [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver** au bout d’un rameau de pin : à Savigny-le-Temple, cherchez-le en décembre sur les branches les plus ensoleillées, jumelles en main.' },
      },
      {
        nom: 'Contre l’écorce, une plaque de soie et des centaines d’occupantes',
        texte: 'La processionnaire du chêne ne mange rien d’autre que des feuilles de chêne. Jaunâtre, dos rayé d’une ligne foncée, elle peut mesurer **50 mm** d’après l’ARS Île-de-France. Son nid ressemble moins à une boule qu’à un vieux feutre collé sur le tronc ou sous une charpentière. Un seul en abrite des centaines (Wikipédia).',
        photo: { ...PH_CHENE_NID, legende: 'Le **nid collectif du chêne**, plaqué contre le bois : au printemps, faites le tour du tronc du regard, à plusieurs mètres.' },
      },
      {
        nom: 'Le long du tronc, des rangs serrés entre le printemps et l’été',
        texte: 'Cette espèce se déplace sur son arbre et ne descend pas s’enterrer : sa métamorphose a lieu dans le nid, en juin. Le vent est son véritable allié, car il emporte ses poils sur plusieurs dizaines à centaines de mètres, d’après Wikipédia. Une balançoire accrochée au chêne, une table dessous, du linge à côté : voilà ce qu’il faut déplacer tout de suite.',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **chenilles du chêne en rangs** sur l’écorce : décrochez la balançoire et fermez l’accès à l’arbre en attendant le traitement.' },
      },
    ],
  },
  local: {
    titre: 'Forêt de Rougeau, lacs et lotissements : les chenilles processionnaires dans la vie savignienne',
    paras: [
      'Une partie de la **forêt de Rougeau** se trouve sur la commune, au nord de la RD 346 et à l’ouest des voies. Sa présence ne prouve rien sur les chenilles : seuls comptent les pins, les cèdres et les chênes. La règle de promenade, elle, vaut dans tout bois francilien : d’avril à juillet, on reste sur le sentier, on évite de s’adosser à un chêne et l’on porte des manches longues. L’ARS conseille aussi de se laver les mains au retour et de ne pas se frotter les yeux.',
      'Les espaces verts tiennent une grande place dans le dessin de la ville : parcs, jardins et équipements sportifs occupaient **25,5 % du territoire** en 1999, selon Wikipédia. OpenStreetMap y recense par exemple le parc des Tourailles. Pour un parent, la conséquence est pratique. Avant de poser le goûter, un coup d’œil vers le haut, puis vers le tronc. Une soie suspecte, et l’on change de pelouse ; une photo part ensuite vers la mairie.',
      'Un lotissement a ses usages : clôtures basses, haies partagées, ballons qui passent. Une procession aussi traverse. Quand le pin pousse chez l’un et que les chenilles sortent chez l’autre, prévenir compte davantage qu’accuser. Montrez la photo du nid au voisin, proposez un rendez-vous commun : un seul déplacement peut servir à examiner plusieurs jardins, et chacun reçoit le devis de ses propres arbres.',
      'Reste le chien, premier exposé parce qu’il flaire tout au ras du sol. L’ARS Île-de-France décrit des atteintes graves de la langue, avec un risque de nécrose. S’il bave, se frotte le museau ou refuse sa gamelle après une sortie au bord d’un lac, enfilez des gants, ne frottez pas et partez chez le vétérinaire. Les centres antipoison vétérinaires répondent chaque jour, de 8 h 30 à minuit, au 04 78 87 10 40 et au 02 40 68 77 40.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Savigny-le-Temple (77176) : ce qui se passe, de la photo au dernier nid',
    etapes: [
      { t: 'Vous photographiez, nous chiffrons', x: 'Il nous faut trois vues : l’arbre entier avec la maison pour l’échelle, le nid en zoom, le pied du tronc et son accès. Un portillon étroit, une véranda dessous, un abri de jardin : dites-le. Le prix est de **89 € TTC** au départ pour un nid accessible et de **149 € TTC** en hauteur, à la perche télescopique. Au-delà (nacelle, série d’arbres, résidence), le devis est gratuit.' },
      { t: 'Nous isolons le dessous de l’arbre', x: 'Jeux, coussins, gamelles et étendoir s’éloignent avant l’arrivée du technicien. Il s’équipe à l’écart : combinaison, gants, masque, lunettes. Les fenêtres proches restent closes le temps du **traitement**.' },
      { t: 'Nous retirons les nids et les détruisons', x: 'Chaque nid est détaché puis détruit de façon sécurisée, afin que les poils ne se dispersent pas. L’hiver est la bonne saison pour le pin, avant la descente ; le printemps et l’été pour le chêne.' },
      { t: 'Nous équipons ce qui reste', x: 'Un nid trop haut, une colonie déjà prête à descendre ? L’**écopiège**, un collier fixé au tronc, barre la route des chenilles du pin. Vous gardez un calendrier pour l’année suivante et une garantie d’**un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Savigny-le-Temple (77176) : cinq situations types en ville nouvelle',
    cas: [
      { t: 'Le pin d’origine, plus haut que le faîtage', x: 'Situation type d’une maison des années 1980 : l’arbre a été offert en pot, il domine le toit. Un cocon apparaît en cime. S’il est accessible à la perche depuis le jardin, l’échenillage coûte **149 € TTC**. Sinon, devis pour une nacelle, ou écopiège pour intercepter la colonie avant la pelouse.' },
      { t: 'Une file sort de la haie mitoyenne', x: 'On ignore d’où viennent les chenilles. Nous remontons la piste jusqu’au tronc avant tout traitement. L’arbre est chez le voisin ? C’est à lui de donner son accord. Chez vous, le passage de la file reste interdit aux enfants et aux animaux.' },
      { t: 'Un chêne au-dessus de l’aire de jeux d’une résidence', x: 'Juin, soie sur une grosse branche. Le gestionnaire ferme l’accès, nous transmet des photos et reçoit un devis. Après le **retrait des nids**, il conserve notre attestation de traitement.' },
      { t: 'Une boule blanche… qui n’est pas un nid', x: 'Toiles d’araignée, chrysalides d’une autre espèce, coton de peuplier accroché : la photo évite un déplacement inutile. Si le doute persiste, on n’y touche pas et l’on demande un second cliché, plus net, pris du même endroit.' },
      { t: 'Une cour d’établissement privé avec deux pins', x: 'La direction prévoit l’opération un jour sans enfants. Nids décrochés, colliers en place : le traitement se termine avant le printemps, période où les chenilles touchent terre.' },
    ],
  },
  quiPaie: {
    titre: 'Lotissement, copropriété, espace public : qui finance le traitement des chenilles à Savigny-le-Temple ?',
    paras: [
      'Près de six ménages sur dix possèdent leur logement à Savigny : **6 449 propriétaires**, 59,8 % des résidences principales (Insee, 2023). Pour l’arbre de son propre terrain, chacun commande et règle l’intervention. L’ARS Île-de-France recommande alors une entreprise spécialisée. Dans un lotissement, vérifiez d’abord si la bande plantée devant chez vous vous appartient ou relève d’une association de propriétaires : le règlement ou l’acte de vente le précise.',
      'Les locataires sont **4 216 ménages**, dont 2 630 en logement HLM. Ils préviennent leur bailleur par un écrit daté, avec une photo et l’emplacement de l’arbre. Si personne ne répond, l’ADIL renseigne gratuitement et le conciliateur de justice peut aider à trouver un accord. En copropriété, c’est le syndic qui fait établir le devis pour les pelouses communes.',
      'Sur le domaine public, agents municipaux formés et maire prennent le relais. Depuis le **décret n° 2022-686** du 25 avril 2022, les deux processionnaires figurent parmi les espèces nuisibles à la santé humaine. Le préfet peut fixer des mesures par arrêté, et le maire veille à leur application. Avant d’affirmer qu’une obligation existe à Savigny-le-Temple, posez la question en mairie : la règle locale dépend des arrêtés en vigueur.',
    ],
  },
  faq: [
    { q: 'Combien coûte le retrait d’un nid de chenilles à Savigny-le-Temple ?', a: 'Comptez **89 € TTC** pour un nid accessible et **149 € TTC** pour un nid en hauteur, décroché à la perche télescopique. Une nacelle, plusieurs arbres ou une résidence demandent un devis de traitement, gratuit sur photo. Les cas sont détaillés dans [nos tarifs chenilles](/tarifs/chenilles-processionnaires).' },
    { q: 'Ma maison date de 1985 et le pin aussi : dois-je m’inquiéter ?', a: 'Pas sans nid, mais l’arbre mérite un contrôle chaque hiver. À cet âge, la cime échappe au regard depuis la terrasse. Reculez dans la rue ou montez à l’étage en décembre, puis cherchez une boule blanche sur les branches les mieux exposées.' },
    { q: 'Le nid est chez mon voisin, les chenilles arrivent chez moi : que faire ?', a: 'Parlez-lui et montrez-lui une photo : seul le propriétaire de l’arbre peut commander l’intervention sur cet arbre. Gardez vos enfants et vos animaux à l’écart de la file. Si le dialogue échoue, écrivez-lui, puis demandez conseil à la mairie ou au conciliateur de justice.' },
    { q: 'Peut-on grouper plusieurs jardins d’une même rue ?', a: 'Oui, et c’est même judicieux quand les parcelles se touchent. Chaque foyer nous envoie ses photos, nous établissons un devis par propriétaire et organisons les traitements ensemble. L’avantage est technique : les arbres d’un même secteur sont examinés la même saison.' },
    { q: 'La forêt de Rougeau envoie-t-elle des chenilles vers Plessis-la-Forêt ?', a: 'Rien ne permet de l’affirmer. Un papillon femelle du pin peut toutefois parcourir quelques kilomètres pour pondre, d’après le ministère de l’Agriculture. Un jardin proche d’un bois ne se juge donc pas à la distance, mais à ses arbres : pin, cèdre ou chêne.' },
    { q: 'Les lacs artificiels de la ville favorisent-ils les processionnaires ?', a: 'Non, l’eau n’y est pour rien. Les chenilles dépendent d’un arbre hôte. La rive a seulement un effet visuel : elle dégage l’espace autour des troncs, et les papillons du pin se dirigent vers les silhouettes d’arbres sur fond clair.' },
    { q: 'Un nid a été vu près de l’étang de la Justice : à qui l’indiquer ?', a: 'Au propriétaire du terrain, c’est-à-dire la commune, un syndic ou un bailleur selon la pelouse concernée. En cas d’hésitation, la mairie peut vous orienter. Donnez une photo d’ensemble, le côté de l’étang et le bâtiment le plus proche.' },
    { q: 'Que vérifier dans un jardin des Cités-Unies ouvert sur les champs ?', a: 'Les résineux isolés, en premier lieu celui du fond de parcelle. Face à la plaine, un pin se voit de loin et reçoit du soleil toute la journée. Regardez ses extrémités de branches de novembre à février, puis la terre au pied de l’arbre au début du printemps.' },
    { q: 'Mes enfants jouent sous un chêne du jardin : quand faut-il regarder ?', a: 'D’avril à juillet, avant chaque installation prolongée sous l’arbre. Cherchez une plaque de soie sur le tronc ou au départ des grosses branches. Si vous en trouvez une, déplacez les jeux et le bac à sable, fermez le secteur et demandez un traitement.' },
    { q: 'Comment expliquer le danger à un enfant sans l’effrayer ?', a: 'Une phrase suffit : « les chenilles à poils, on les regarde de loin et on appelle un adulte ». Montrez-lui une image de la file et une du nid. Ajoutez un geste : mains lavées en rentrant, jamais de doigts dans les yeux après avoir joué au sol.' },
    { q: 'La tondeuse est passée sur une procession : quels gestes ?', a: 'Arrêtez l’appareil et quittez la zone. Douchez-vous en rinçant aussi les cheveux (conseil de Santé.fr), puis lavez les vêtements au-dessus de 60 °C, comme le recommande l’ARS d’Auvergne-Rhône-Alpes. Ne soufflez pas l’herbe coupée : elle peut contenir des poils. Au moindre trouble respiratoire, appelez le 15 ou le 112.' },
    { q: 'Faut-il jeter les légumes d’un potager placé sous un pin infesté ?', a: 'Non, mais lavez-les soigneusement : l’ARS Île-de-France le demande pour les fruits et légumes proches d’arbres touchés. Récoltez avec des gants, évitez de bêcher là où une file s’est enterrée et faites sécher le linge ailleurs.' },
    { q: 'Le coton blanc des peupliers est-il un nid de processionnaires ?', a: 'Non. Ce duvet vole, se pose partout et ne contient pas de chenilles. Un nid du pin est une boule de soie fixée à une branche à aiguilles ; celui du chêne adhère à l’écorce d’un chêne. Aucune des deux espèces ne tisse sur un peuplier.' },
    { q: 'Puis-je planter un pin dans un petit jardin de Savigny ?', a: 'Mieux vaut y réfléchir si des enfants ou des animaux y jouent. La Ville de Paris réserve cette plantation aux endroits où l’exposition du public est faible. Pour un terrain modeste, un feuillu autre que le chêne évite les deux processionnaires.' },
    { q: 'Un collier sur le tronc remplace-t-il le retrait du nid ?', a: 'Non, il le complète. L’écopiège arrête les chenilles du pin quand elles descendent, mais le nid garde ses poils dans la branche. Il est précieux quand la cime reste hors de portée. Il ne sert pas contre la processionnaire du chêne, qui ne va pas s’enterrer.' },
    { q: 'Quel est le rôle des pièges à phéromones en été ?', a: 'Ils attirent et capturent les papillons mâles du pin. Moins de mâles, c’est moins de pontes possibles. On les pose pendant les vols, que le ministère de l’Agriculture situe de fin juin à mi-août. Ils ne font rien contre un nid déjà installé.' },
    { q: 'Un nid vide depuis le printemps peut-il rester dans l’arbre ?', a: 'Mieux vaut l’enlever. Les poils y demeurent irritants plusieurs années, même sans chenilles, selon l’ARS Île-de-France. Un coup de vent ou une taille peut les libérer. Prévenez votre élagueur avant tout chantier sur un arbre qui a porté des nids.' },
    { q: 'Mon pin a perdu ses aiguilles : est-il condamné ?', a: 'Non, pas à cause des chenilles seules. Le ministère de l’Agriculture indique qu’une défoliation, même totale, ne tue pas l’arbre. Retirez les nids, surveillez la repousse et demandez l’avis d’un spécialiste des arbres si le tronc ou les racines semblent abîmés.' },
    { q: 'Quelles villes proches de Savigny-le-Temple desservez-vous ?', a: 'Toute la Seine-et-Marne, à commencer par la ville nouvelle et ses alentours. Le RER D relie Savigny à Melun : voyez les [chenilles processionnaires à Melun](/chenilles-processionnaires/melun). Un peu plus loin, consultez aussi nos pages [Combs-la-Ville](/chenilles-processionnaires/combs-la-ville) et [Dammarie-les-Lys](/chenilles-processionnaires/dammarie-les-lys). Réau, qui touche la commune, est également desservie.' },
    { q: 'Que faire si des chenilles envahissent l’allée un dimanche ?', a: 'Appelez-nous au 07 68 07 72 19 : nous répondons sept jours sur sept, soirs et week-ends compris. En attendant, passez par une autre porte, tenez le chien à l’intérieur et ne balayez pas. Une photo prise de loin permet d’évaluer l’**urgence** et de fixer le prix.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_SLT, WIKI_SLT, IGN_BDFORET, ARS_IDF, ARS_IDF_DEPLIANT, DSF_PIN, WIKI_PIN, WIKI_CHENE, SANTE_FR, ARS_ARA, PARIS_CHENILLES, SENAT_DECRET],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Savigny-le-Temple (77176) : ce qu’un propriétaire doit savoir',
      points: [
        '**L’arbre à contrôler** : le pin ou le cèdre isolé, le chêne du fond du terrain.',
        '**Deux rendez-vous** : décembre pour les cimes des résineux, mai pour les troncs de chêne.',
        '**Aucune forêt de pins** recensée par l’IGN dans la commune : tout se joue arbre par arbre.',
        '**Tarif de départ** : 89 € TTC pour un nid accessible, 149 € TTC à la perche ([grille complète](/tarifs/chenilles-processionnaires)).',
        '**Chez soi**, le propriétaire décide ; sur une pelouse commune, le syndic ou le bailleur ; dans un parc public, la mairie.',
        '**Sous l’arbre** : pas de jeux, pas de linge, pas de chien, jusqu’au retrait.',
        '**Après l’intervention** : garantie d’un an et calendrier de surveillance.',
      ],
    },
    barometre: 'Les données de logement viennent de l’Insee, le portrait de la commune de Wikipédia, les consignes de santé des agences régionales. Aucune ne mesure le nombre de chenilles à Savigny-le-Temple, et nous n’en donnerons pas d’estimation. Envie d’aller plus loin ? Notre article [cycle et dangers des processionnaires](/blog/chenilles-processionnaires-cycle-dangers) reprend les deux espèces, saison après saison.',
    interventionNote: 'À quoi ressemble le travail à la perche ? Nous l’avons filmé à Versailles, dans un pin puis dans des cèdres, sans nacelle. Le principe est le même devant une maison savignienne : rester au sol, viser le point d’attache, garder tout le monde à distance.',
    methodes: {
      titre: 'Nids, colliers, phéromones : quelle méthode contre les chenilles pour un jardin de Savigny-le-Temple ?',
      intro: 'La hauteur de l’arbre et le mois décident. Un même jardin peut demander deux gestes la même année : l’échenillage en janvier, un piège à papillons en juillet.',
      items: [
        { t: 'De novembre à la descente : l’échenillage du pin', x: 'Les chenilles sont groupées dans leur cocon. Le retrait des nids vide l’arbre avant la procession : c’est le traitement le plus direct. À la main équipée ou à la perche, selon la hauteur.' },
        { t: 'En fin d’hiver : l’écopiège', x: 'Le collier entoure le fût et conduit les chenilles vers un sac où elles restent prisonnières. Il doit être en place avant leur départ ; il ne rattrape pas une file déjà au sol.' },
        { t: 'Au printemps et en été : les nids du chêne', x: 'La soie est décollée de l’écorce avec précaution, puis détruite. Notre dossier sur [le retrait manuel d’un nid de chêne](/blog/nid-processionnaire-du-chene-retrait-manuel) explique pourquoi ce geste ne s’improvise pas.' },
        { t: 'Pendant les vols : le piège à phéromones', x: 'Suspendu près des pins l’été, il capture les mâles. On l’emploie pour limiter les pontes, en complément du retrait hivernal.' },
        { t: 'À l’année : les mésanges', x: 'Un nichoir bien placé invite un prédateur au jardin. La Ville de Paris évoque jusqu’à 500 chenilles mangées par jour et par oiseau. C’est un renfort, jamais l’élimination des nids à lui seul.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses arbres à notre société de lutte contre les chenilles à Savigny-le-Temple',
      items: [
        { t: 'Un prix lisible', x: 'Deux tarifs annoncés, 89 et 149 € TTC, et un devis gratuit pour tout le reste.' },
        { t: 'Une réponse sur photo', x: 'Avant de nous déplacer, nous vérifions qu’il s’agit bien d’un nid de processionnaires.' },
        { t: 'Du matériel pour grands arbres', x: 'La perche télescopique atteint des nids qu’une échelle de jardin ne permet pas de traiter correctement.' },
        { t: 'Un jardin respecté', x: 'Pas d’insecticide pulvérisé : nos moyens sont mécaniques, du décrochage aux colliers.' },
        { t: 'Un papier pour le gestionnaire', x: 'Une attestation d’intervention est remise au syndic ou au bailleur qui la demande.' },
        { t: 'Des conseils de plantation', x: 'Nous vous aidons à choisir l’essence qui remplacera un arbre ou complétera une haie.' },
      ],
    },
    attente: {
      titre: 'Chenilles repérées à Savigny-le-Temple : comment protéger la maison en attendant ?',
      faire: [
        'Tracer une **limite visible** (ruban, chaises) autour de l’arbre.',
        'Mettre les **jeux d’enfants** à l’autre bout du terrain.',
        'Prévenir les **voisins** dont la clôture est proche.',
        'Garder les **fenêtres fermées** du côté du nid, surtout par vent.',
        'Noter l’endroit où une file **disparaît dans la terre**.',
      ],
      eviter: [
        'Secouer la branche ou **tirer au jet d’eau** sur le nid.',
        'Écraser les chenilles, même avec des **bottes**.',
        'Passer le **souffleur** ou la tondeuse au pied de l’arbre.',
        'Mettre un nid tombé dans le **bac de déchets verts**.',
        'Laisser le chat ou le chien **dormir dessous**.',
      ],
      note: 'Quels gestes à quel moment ? Notre guide [traitement et prévention des processionnaires](/blog/chenilles-processionnaires-traitement-prevention) répond saison par saison.',
    },
    tarifsIntro: 'À Savigny-le-Temple, le devis dépend de trois éléments : la hauteur atteinte par l’arbre, le nombre de nids et l’espace libre autour du tronc. Un jeune pin de jardinet se traite depuis le sol. Un sujet plus vieux que la maison, coincé entre une véranda et une clôture, demande davantage de préparation.',
    garantie: {
      titre: 'Un an de garantie contre les chenilles à Savigny-le-Temple : comment elle s’applique',
      paras: [
        'La garantie porte sur les arbres traités et dure **un an**. Si un nid réapparaît sur l’un d’eux, envoyez une photo avec la date et la branche concernée : nous comparons avec l’intervention et convenons de la suite, dans les conditions du devis.',
        'Elle ne promet pas l’absence de papillons dans le quartier. Le ministère de l’Agriculture le dit nettement : aucune lutte n’empêche une nouvelle pullulation. D’où l’intérêt du contrôle de décembre, garantie ou non.',
      ],
    },
    pros: {
      titre: 'Résidences, écoles, zones d’activités : le traitement des chenilles processionnaires pour les gestionnaires savigniens',
      intro: 'Appartements du Centre-Ville, espaces verts partagés, entreprises installées à l’est des voies : un gestionnaire a plusieurs arbres, plusieurs usages et un seul budget. Commencer par la liste des arbres simplifie tout.',
      items: [
        { t: 'Syndics et conseils syndicaux', x: 'Photos des résineux et des chênes, devis présenté en assemblée si besoin, retrait puis attestation.' },
        { t: 'Bailleurs', x: 'Un même devis peut réunir plusieurs adresses, avec le détail par résidence et par arbre.' },
        { t: 'Écoles et crèches privées', x: 'Intervention programmée hors présence des enfants. Pour un établissement public, c’est la collectivité gestionnaire qui commande.' },
        { t: 'Entreprises et bureaux', x: 'Parkings plantés, aires de pause, abords d’entrepôt : l’échenillage d’hiver évite de neutraliser un cheminement au printemps.' },
      ],
    },
    prevention: {
      titre: 'Chenilles processionnaires à Savigny-le-Temple : l’agenda d’un jardin tranquille',
      items: [
        { t: 'Décembre : la photo de référence', x: 'Prenez chaque pin sous le même angle, tous les ans. Une boule nouvelle saute aux yeux quand on compare.' },
        { t: 'Janvier : la décision', x: 'Nid présent ? On programme son retrait. Trop haut ? On prévoit le collier avant la descente.' },
        { t: 'Mai : le tour des chênes', x: 'Tronc et charpentières, à bonne distance, par temps calme. Un feutrage grisâtre justifie une photo.' },
        { t: 'Juillet : les papillons', x: 'C’est la période du piège à phéromones, si le pin a porté des nids l’hiver précédent.' },
        { t: 'Automne : les plantations', x: 'Pose des nichoirs à mésanges et choix des essences, avant d’ajouter un pin ou un chêne près de la terrasse.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles à Savigny-le-Temple (77176) : une colonie au sol, qui appeler ?',
      paras: [
        'D’abord les personnes. Gêne pour respirer, gonflement du visage, malaise : le **15** ou le **112**. Pour une rougeur ou un œil irrité, un médecin ou le centre antipoison (**01 40 05 48 48**). L’ARS d’Auvergne-Rhône-Alpes rappelle qu’une éruption peut n’apparaître qu’au bout de une à douze heures.',
        'Ensuite l’arbre. Une file devant la porte, un nid tombé dans l’aire de jeux, une maison où l’on garde des enfants : ces **urgences** se signalent au **07 68 07 72 19** ou par WhatsApp. Notre exterminateur organise sa venue rapidement, soir et week-end compris, avec un prix accepté avant le début du traitement.',
      ],
    },
    mairieNote: 'Pour un arbre de rue, de parc ou d’école publique, adressez-vous à la mairie de Savigny-le-Temple avec une photo et un repère précis. Pour un arbre de votre terrain, la commune peut vous renseigner sur les règles en vigueur, mais l’intervention reste à votre charge.',
  },
}
export default fiche
