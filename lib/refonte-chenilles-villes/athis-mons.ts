// Chenilles processionnaires à Athis-Mons : refonte des pages chenilles par ville (23/12/2026).
// Angle : la ville en pente (coteau boisé de l’Orge, plateau, plaine basse). Faits sur la ville : geo.api.gouv.fr (91200 : 36 613
// habitants, 8,61 km², 4 254 hab/km²), Insee RP 2023 (4 737 maisons, 10 960 appartements, 8 009 locataires), dossier
// maquettes/outils/derat-blocs/dossiers/athis-mons.txt (Wikipédia : fusion de 1817, massif forestier sur le coteau de l’Orge, plaine
// herbue de l’aéroport, altitudes, quartiers, Seine 3,5 km, Orge 2,5 km, limites communales), OpenStreetMap via infos.py (parcs et
// squares), IGN BD Forêt V2 (0 ha). Aucune essence d’arbre connue : ni pin ni chêne affirmé dans un lieu nommé.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('91027', 'Athis-Mons')
const WIKI_ATHIS = wiki('Athis-Mons', 'situation, relief, hydrographie, quartiers')
const INSEE = { label: 'Insee, dossier complet, Athis-Mons (91027) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91027' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Athis-Mons est une ville en pente : trente-deux mètres d’altitude au bord de la Seine, quatre-vingt-douze à l’autre bout du plateau, et entre les deux un coteau encore boisé. Dans un tel relief, un nid de chenilles processionnaires peut pendre au-dessus d’un jardin et se trouver à hauteur de fenêtre pour la maison d’en haut. Nous identifions l’espèce sur photo, choisissons le bon côté pour atteindre l’arbre, retirons les nids et les détruisons, sans insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Athis-Mons (91200), du quai de Seine au plateau',
    paras: [
      'Deux villages de coteau, Athis et Mons, n’en font qu’un depuis 1817. La commune réunit aujourd’hui **36 613 habitants** sur **8,61 km²** (Insee). Wikipédia la décrit urbanisée à près de 70 %, avec moins de 20 % d’espaces dits ruraux : un **massif forestier sur le coteau de l’Orge** et une grande plaine herbue du côté de l’aéroport d’Orly. Pour qui s’intéresse aux chenilles, cette phrase compte : là où un bois rencontre des jardins, il y a une lisière, et la lisière est l’endroit où la processionnaire du pin se concentre, d’après le ministère de l’Agriculture.',
      'Cela ne veut pas dire que le coteau est couvert de pins. La BD Forêt de l’IGN ne recense pas de forêt de pins à Athis-Mons, et nous n’avons trouvé aucun inventaire public des essences, arbre par arbre. Le premier travail consiste donc à regarder : des aiguilles ou des feuilles lobées, une boule blanche au bout d’un rameau ou une plaque de soie contre l’écorce. De cette réponse dépendent la saison du traitement, le matériel et le prix.',
      'Allo Nuisible IDF, **société de lutte contre les chenilles processionnaires** installée à Saint-Maurice (94), se déplace à Athis-Mons sept jours sur sept. Un nid accessible se traite **dès 89 € TTC**, retrait et destruction compris ; notre page [chenilles processionnaires](/services/chenilles-processionnaires) présente la prestation en détail. Et si la boule repérée dans l’arbre est grise, cartonneuse et survolée par de gros insectes, il s’agit peut-être d’un autre occupant : voyez [les nids de frelons à Athis-Mons](/destruction-nid-frelon/athis-mons).',
    ],
  },
  chiffres: [
    { valeur: '4 737', texte: 'maisons à Athis-Mons, soit 29,6 % des logements. L’Insee compte des logements et non des jardins, mais le chiffre donne une idée du nombre de propriétaires qui décident seuls pour leurs arbres.', source: INSEE },
    { valeur: '10 960', texte: 'appartements, 68,4 % des logements de la commune. Au pied d’un immeuble, l’arbre appartient à la copropriété ou au bailleur : c’est à eux que l’on signale un nid.', source: INSEE },
    { valeur: '60 m', texte: 'de dénivelé entre la rive de la Seine et l’extrémité ouest du plateau, d’après les altitudes données par Wikipédia. L’accès à l’arbre se prépare avec la pente.', source: WIKI_ATHIS },
    { valeur: '150 à 220', texte: 'œufs dans une seule ponte de processionnaire du pin. Une femelle suffit à installer une colonie sur un arbre jusque-là épargné.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Où chercher les nids de chenilles processionnaires à Athis-Mons, de la rivière au plateau',
    intro: 'La municipalité découpe la ville en cinq quartiers : Ozonville, le Val d’Athis, Mons et la Plaine basse, le Plateau et la Pyramide, le Noyer-Renard. Nous les parcourons ici du plus bas au plus haut. Aucun des lieux cités n’est signalé comme infesté : il s’agit de dire quoi regarder, à quel moment, et vers qui se tourner.',
    zones: [
      {
        nom: 'Le Val d’Athis et les rives de l’Orge',
        texte: 'Le bras nord de l’**Orge** entre par Juvisy et suit le pied du coteau sur deux kilomètres et demi, jusqu’à la Seine. En contrebas, on voit mal la cime des arbres : le regard bute sur les branches basses, alors que les nids du pin se logent au bout des rameaux ensoleillés. Prenez du recul, si possible depuis la rive opposée, et examinez le côté exposé au soleil. Au pied des chênes, c’est l’écorce qu’il faut observer dès avril.',
        photo: photoVille('athis-mons', 'orge.jpg', 'L’Orge entre ses berges arborées à Athis-Mons', 'L’**Orge et ses berges arborées** à Athis-Mons : depuis la rive d’en face, on distingue mieux le haut des arbres que depuis leur pied.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Orge_-_Athis-Mons_(FR91)_-_2024-04-14_-_3.jpg'),
      },
      {
        nom: 'Mons et la Plaine basse, dans la boucle de la Seine',
        texte: 'Au nord-est, près d’Ablon, le village de **Mons** domine le fleuve. Dans le nord de la commune, le terrain grimpe vite : la Grande Rue se trouve quarante-six mètres au-dessus du quai, à quatre cents mètres de lui seulement. Un arbre planté en bas de parcelle peut donc présenter sa cime à hauteur de la terrasse voisine. C’est parfois une chance, car le nid devient visible de près ; c’est aussi une raison de fermer les fenêtres et de ne rien étendre dehors si des chenilles l’occupent.',
        photo: photoVille('athis-mons', 'vue-aerienne-mons.jpg', 'Vue aérienne du quartier de Mons à Athis-Mons et du méandre de la Seine', 'Le quartier de **Mons vu du ciel**, au-dessus du méandre de la Seine : sur une parcelle en pente, nous cherchons d’abord d’où l’arbre s’atteint le mieux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_A%C3%A9rienne_Mons_-_Athis-Mons_%28FR91%29_-_2021-08-25_-_1.jpg'),
      },
      {
        nom: 'Le centre-ville et le parc de l’hôtel de ville',
        texte: 'L’**hôtel de ville** occupe l’ancien château d’Avaucourt, et son parc conserve des pelouses et de grands arbres. Un grand sujet se contrôle avec des jumelles plutôt qu’en s’approchant. Si vous remarquez une soie blanche en hauteur ou un feutrage sur un tronc, ne cherchez pas à vérifier de plus près : notez l’allée, prenez une photo de loin et prévenez l’accueil de la mairie, qui a la charge des arbres communaux.',
        photo: photoVille('athis-mons', 'parc-mairie-2.jpg', 'Les pelouses et les grands arbres du parc de l’hôtel de ville d’Athis-Mons', 'Les **grands arbres du parc de l’hôtel de ville** : dans un espace communal, une photo prise de loin et le nom de l’allée suffisent pour un signalement utile.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Athis-Mons_%2891%29%2C_h%C3%B4tel_de_ville%2C_parc_2.JPG'),
      },
      {
        nom: 'Les rues de pavillons, leurs haies et leurs arbres isolés',
        texte: 'Avant les grands ensembles, Athis-Mons s’est couverte de **pavillons de banlieue**, puis de lotissements. Dans ces rues, un résineux planté autrefois pour décorer dépasse parfois tous les toits. Sa silhouette se détache sur le ciel, et c’est précisément ce que recherchent les papillons du pin au moment de pondre, explique le ministère de l’Agriculture. Un tour de jardin en décembre, tête levée, prend peu de temps et laisse tout l’hiver pour agir.',
        photo: photoVille('athis-mons', 'pavillons-chanoine-laurent.jpg', 'Pavillons de meulière à toits de tuiles, haies et arbres d’alignement rue du Chanoine-Laurent à Athis-Mons', '**Pavillons, haies et arbres de rue** à Athis-Mons : côté trottoir, l’arbre relève de la voirie ; derrière la haie, il relève du propriétaire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Chanoine_Laurent_-_Athis-Mons_(FR91)_-_2024-04-14_-_1.jpg'),
      },
      {
        nom: 'Le plateau : Ozonville, la Pyramide et le Noyer-Renard',
        texte: 'Les trois quarts ouest de la ville s’étendent sur le **plateau du Hurepoix**, coupé par l’ancienne nationale 7. On y trouve les ensembles d’**Ozonville** et du **Noyer-Renard**, des résidences, et le parc d’Ozonville recensé par OpenStreetMap. Ici, l’arbre concerne tout un immeuble : enfants qui jouent, chiens promenés, fenêtres ouvertes. Nous demandons au gestionnaire un plan des espaces verts, puis nous comptons les nids sujet par sujet avant de chiffrer.',
        photo: photoVille('athis-mons', 'vue-aerienne.jpg', 'Vue aérienne du plateau d’Athis-Mons et de la vallée de la Seine', 'Le **plateau d’Athis-Mons et la vallée** : en haut, les résidences ; plus bas, le coteau et le fleuve. Chaque étage de la ville a ses propres accès.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Athis-Mons_-_Vue_aerienne_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pin ou chêne ? Identifier les chenilles processionnaires dans un arbre d’Athis-Mons',
    intro: 'Deux insectes portent le nom de processionnaire en Île-de-France. Ils ne mangent pas les mêmes feuilles, ne tissent pas au même endroit et ne se traitent pas au même moment. Voici les quatre images à garder en tête avant de nous envoyer la vôtre ; en cas de doute avec une autre bestiole, la page [identifier un nuisible](/identifier-nuisible) aide à trancher.',
    items: [
      {
        nom: 'La file au sol : le pin se vide de ses chenilles',
        texte: 'Une chenille brunâtre tachée de roux, une autre collée derrière, puis dix, puis cinquante : la colonie quitte le pin pour s’enterrer. L’ARS d’Auvergne-Rhône-Alpes situe cette descente entre février et avril. Dans une rue en pente, la file peut suivre une bordure, une marche ou un caniveau. On la contourne largement, on rappelle le chien, et l’on ne sort surtout pas le balai.',
        photo: { ...PH_PROCESSION, legende: 'Une **procession de chenilles du pin** : sur le coteau d’Athis-Mons, elle peut descendre un talus ou longer une bordure avant de s’enfouir.' },
      },
      {
        nom: 'Le cocon d’hiver, blanc et tourné vers le soleil',
        texte: 'De novembre à la fin de l’hiver, la colonie du pin vit dans une poche de soie accrochée à l’extrémité d’une branche. L’ARS Île-de-France cite les pins noirs, sylvestres et maritimes, parfois les cèdres. Le cocon se voit de loin parce qu’il occupe la partie la plus lumineuse de l’arbre. C’est la meilleure période pour intervenir : les chenilles sont rassemblées, et rien ne court encore dans l’herbe.',
        photo: { ...PH_NID_PIN, legende: 'Un **cocon d’hiver** au bout d’un rameau de pin : à Athis-Mons, cherchez-le depuis le point le plus haut de votre terrain.' },
      },
      {
        nom: 'La plaque de soie collée au chêne',
        texte: 'Rien ne pend, cette fois. Les chenilles du chêne s’entassent sous un tissu grisâtre, plaqué contre le tronc ou une grosse branche, que l’on confond facilement avec de la mousse ou une vieille toile d’araignée. Un nid en contient des centaines, selon Wikipédia. L’ARS donne une taille maximale de 50 mm, une teinte jaunâtre et une ligne foncée sur le dos. Le guide complet : [la processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne sur leur nid** : près d’un bois comme celui du coteau, un feutrage gris sur l’écorce mérite une photo, jamais un contact.' },
      },
      {
        nom: 'La colonne qui monte et descend le tronc',
        texte: 'Les chenilles du chêne se déplacent sur l’arbre pour aller manger, puis regagnent leur abri. Elles ne descendent pas s’enterrer, et la Ville de Paris indique que leurs processions sont rares au sol. Le risque vient donc d’en haut : des poils d’environ 200 microns, détachés du nid et emportés par l’air. Une table de jardin sous un chêne occupé se déplace, le temps du traitement.',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **chenilles du chêne en colonne** sur l’écorce : on ne s’adosse pas à ce tronc, même pour une pause sur un chemin du coteau.' },
      },
    ],
  },
  local: {
    titre: 'Pente, vent et jardins étagés : ce qui change à Athis-Mons face aux chenilles processionnaires',
    paras: [
      'Sur un terrain plat, un arbre a un pied et une cime, et l’on travaille depuis le pied. Sur le coteau d’Athis-Mons, il peut avoir deux accès : le jardin du bas, et celui du dessus, d’où les branches paraissent soudain à portée de perche. Avant de déplacer du matériel, nous demandons donc une photo de chaque côté. Il arrive qu’un accord avec le voisin d’en haut soit plus utile qu’une longue perche : c’est une simple question à poser, et nous vous aidons à la formuler.',
      'La hauteur compte aussi pour les poils. Les poils de la processionnaire du chêne sont portés par l’air sur plusieurs dizaines à centaines de mètres (Wikipédia), et ceux du pin peuvent provoquer des effets **sans contact direct**, rappelle Santé.fr. Une maison située sous un arbre infesté, un balcon ouvert à la hauteur de sa cime : ces logements sont concernés même si l’arbre ne leur appartient pas. Avant un **traitement**, nous vous disons quelles fenêtres garder closes et quel espace laisser vide.',
      'Le sol compte pour la suite. Les chenilles du pin cherchent une terre meuble et chaude, où elles s’enfoncent de quelques centimètres. Wikipédia décrit un sous-sol de meulière, de limon, d’argile et de calcaire, visible sur les bords érodés du coteau ; dans un jardin, c’est surtout la plate-bande travaillée ou le potager au soleil qui leur convient. Si une file y a disparu, notez l’endroit de loin et n’y jardinez plus avant d’avoir pris conseil : les poils restent présents dans les lieux d’enfouissement, selon l’ARS Île-de-France.',
      'Reste la vie quotidienne. L’Insee recense **8 107 habitants de moins de quinze ans** à Athis-Mons, et les parcs, les pieds d’immeubles et les jardins sont leurs terrains de jeu. Une règle courte se retient bien : une chenille poilue ne se touche pas, une file ne se piétine pas, et l’on prévient un adulte. Pour les animaux, la laisse de janvier à juillet évite bien des ennuis, car un chien explore avec la gueule, et l’ARS signale chez lui des atteintes graves de la langue pouvant aller jusqu’à la nécrose.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Athis-Mons (91200) : de la photo au retrait des nids',
    etapes: [
      { t: 'Deux photos, prises de deux endroits', x: 'Une vue de l’arbre entier, une autre du nid, sans vous placer dessous. Si le terrain est en pente, ajoutez une photo depuis le haut. Nous en tirons l’espèce, le nombre de nids, la hauteur et l’accès, puis le prix : **dès 89 € TTC** pour un nid accessible, **149 € TTC** à la perche télescopique, sur devis pour une nacelle, plusieurs arbres ou une résidence.' },
      { t: 'La mise à l’écart', x: 'À l’arrivée, on dégage le dessous de l’arbre : jouets, coussins, gamelles, linge. Les animaux restent à l’intérieur. Le technicien enfile combinaison, gants, masque et lunettes avant d’approcher, y compris pour un nid qui paraît vide.' },
      { t: 'Le retrait et la destruction', x: 'Le nid est détaché puis détruit de façon sécurisée, afin que les poils ne se dispersent pas. Pour le pin, l’hiver est la bonne saison, avant la descente. Pour le chêne, le **traitement** se fait au printemps et en été, quand la colonie est installée sur l’écorce.' },
      { t: 'La barrière et les conseils', x: 'Si un nid reste hors d’atteinte, un **écopiège** posé autour du tronc avant la descente récupère les chenilles du pin. Vous recevez les conseils pour l’année suivante : période à surveiller, **pièges à phéromones** l’été, nichoirs à mésanges. L’intervention est garantie un an, et une attestation peut être remise à un syndic ou à un bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Athis-Mons (91200) : cinq situations types',
    cas: [
      { t: 'Le nid est au niveau de la terrasse du dessus', x: 'Situation type d’un jardin de coteau : l’arbre pousse en bas, sa cime arrive chez le voisin. Le propriétaire de l’arbre commande le **traitement**, le voisin autorise l’accès. Selon la distance, le nid se retire à la main ou à la perche ; la photo prise d’en haut permet de le savoir avant de venir.' },
      { t: 'Le pin a perdu ses aiguilles et son propriétaire veut l’abattre', x: 'Avant de prendre une décision définitive, retirons les nids. Le ministère de l’Agriculture indique qu’une défoliation, même totale, ne tue pas l’arbre. Après le retrait, un collier sur le tronc et une surveillance l’hiver suivant montrent si l’abattage a encore un intérêt.' },
      { t: 'Une file traverse l’allée d’une résidence du plateau', x: 'Le gardien ou un habitant éloigne les passants, pose un obstacle visible et prévient le syndic ou le bailleur. Nous cherchons ensuite l’arbre de départ : la file est un symptôme, le nid est la cause. L’**échenillage** des arbres communs fait l’objet d’un devis global.' },
      { t: 'Une toile grise sur un chêne en bordure du bois', x: 'Premier point : savoir à qui appartient l’arbre. Une limite de parcelle passe parfois à un mètre du tronc. S’il est à vous, nous intervenons ; s’il pousse sur un terrain public, le signalement part à la mairie. En attendant, ne déposez pas de bois ni d’herbe coupée à son pied.' },
      { t: 'Le chien a reniflé une chenille au bord de l’Orge', x: 'Le vétérinaire d’abord, tout de suite, et sans frotter la gueule. C’est une **urgence**, même si l’animal semble seulement baver un peu. L’arbre viendra ensuite : s’il est sur la berge, prévenez la mairie ; s’il est dans votre jardin, envoyez-nous une photo.' },
    ],
  },
  quiPaie: {
    titre: 'À qui revient le traitement d’un arbre à chenilles processionnaires à Athis-Mons ?',
    paras: [
      'Commencez par situer l’arbre. Rue, square, parc communal : la mairie. L’ARS Île-de-France rappelle que, sur le domaine public, l’intervention revient à des agents communaux formés et équipés. Jardin, cour, espace vert de résidence : l’arbre est privé, et l’ARS renvoie vers une entreprise spécialisée ou un professionnel qualifié. Pour une emprise particulière, comme les abords des voies ferrées ou de l’aéroport, la mairie peut vous indiquer le gestionnaire.',
      'En copropriété, les arbres des espaces communs relèvent du syndicat des copropriétaires, et le syndic fait établir le devis. Dans le parc locatif, écrivez au bailleur. L’Insee compte **8 009 ménages locataires** à Athis-Mons, dont 4 437 en logement HLM loué vide : si vous louez, prévenez par un écrit daté, avec une photo et l’emplacement de l’arbre. En cas de désaccord sur la prise en charge, l’**ADIL** renseigne gratuitement, et le conciliateur de justice peut aider à trouver une issue.',
      'Côté règles, les deux espèces figurent depuis le décret n° 2022-686 du 25 avril 2022 parmi celles dont la prolifération nuit à la santé humaine. Le préfet peut fixer des mesures par arrêté, et le maire les fait appliquer. Des communes ont aussi leur propre texte : à Fresnes, dans le Val-de-Marne, un arrêté du 30 juin 2026 impose une surveillance régulière aux propriétaires et aux gestionnaires. Cet exemple ne vaut que pour Fresnes ; la mairie d’Athis-Mons vous dira ce qui s’applique chez vous.',
    ],
  },
  faq: [
    { q: 'Le bois du coteau attire-t-il les chenilles processionnaires vers les jardins d’Athis-Mons ?', a: 'Il peut créer une lisière favorable, mais tout dépend des essences. La processionnaire du pin a besoin de pins ou de cèdres, celle du chêne ne mange que du chêne. Si votre jardin touche le bois, observez les arbres les plus proches de la limite, en hiver pour les résineux, dès avril pour les chênes.' },
    { q: 'Mon terrain est très en pente : pouvez-vous quand même intervenir ?', a: 'Oui, après avoir vu les accès en photo. La pente oblige à choisir une position stable pour le technicien et sa perche, parfois depuis le terrain du dessus. Si l’arbre demande une nacelle, nous vérifions d’abord qu’un engin peut s’en approcher, puis nous établissons un devis.' },
    { q: 'L’arbre infesté est chez le voisin d’en dessous : que puis-je faire ?', a: 'Parlez-lui, puis écrivez-lui. Une photo prise de votre fenêtre lui montrera peut-être un nid qu’il ne voit pas depuis son jardin. Si rien ne bouge, la mairie peut vous renseigner sur les règles locales, et le conciliateur de justice sur le différend entre voisins.' },
    { q: 'Combien coûte le retrait d’un nid de chenilles à Athis-Mons ?', a: 'À partir de **89 € TTC** pour un nid accessible, et **149 € TTC** lorsqu’il faut la perche télescopique. Un grand arbre, plusieurs sujets ou une résidence se chiffrent sur devis gratuit. Le détail figure sur la page [prix du traitement des chenilles](/tarifs/chenilles-processionnaires).' },
    { q: 'Peut-on se promener au bord de l’Orge au printemps ?', a: 'Oui, en restant attentif. L’ARS Île-de-France conseille d’éviter de se promener sous les pins de janvier à mai et sous les chênes d’avril à juillet. Le long de la rivière, gardez le chien en laisse, ne vous asseyez pas contre un tronc couvert de soie et contournez toute file de chenilles.' },
    { q: 'Qui prévenir pour un nid dans le parc de l’hôtel de ville ?', a: 'La mairie, installée sur place. Donnez l’allée la plus proche, la date et une photo prise de loin. Les agents décident du mode de retrait et, si besoin, de l’écart à laisser autour de l’arbre.' },
    { q: 'Y a-t-il des forêts de pins à Athis-Mons ?', a: 'Non, la BD Forêt de l’IGN n’en recense pas. Cette base décrit des boisements, pas les arbres plantés un par un dans les jardins et les résidences. L’absence de pinède n’exclut donc pas un nid : la processionnaire du pin s’installe très bien sur un sujet isolé.' },
    { q: 'Je vis au Noyer-Renard ou à Ozonville : à qui signaler un nid près de l’immeuble ?', a: 'Au gardien, au bailleur ou au syndic, selon votre résidence. Faites-le par écrit et précisez le bâtiment, l’entrée et le côté de l’arbre. Si l’arbre se trouve sur le trottoir ou dans un square public, prévenez plutôt la mairie.' },
    { q: 'Un nid est visible depuis ma fenêtre du troisième étage : faut-il la garder fermée ?', a: 'Oui, tant que l’arbre n’est pas traité, surtout par temps sec et venteux. Les soies peuvent agir sans contact direct, précise Santé.fr. Évitez aussi de faire sécher du linge de ce côté, et transmettez votre photo au gestionnaire : elle est prise du meilleur endroit.' },
    { q: 'Les arbres d’Athis-Mons peuvent-ils être touchés depuis Vigneux ou Draveil, malgré la Seine ?', a: 'C’est possible pour la processionnaire du pin. La femelle sait voler sur quelques kilomètres pour choisir un arbre, d’après le ministère de l’Agriculture : c’est bien plus que la largeur du fleuve. C’est pourquoi un arbre nettoyé se surveille à nouveau l’hiver suivant.' },
    { q: 'Combien de temps faut-il se méfier d’un vieux nid ?', a: 'Plusieurs années. L’ARS Île-de-France précise que les poils restent irritants longtemps, y compris dans les nids vides. Un cocon tombé dans l’escalier ou sur la pelouse ne se ramasse donc pas à la main et ne rejoint pas le compost.' },
    { q: 'Faut-il prévoir le traitement en décembre ou attendre le printemps ?', a: 'Pour un pin, n’attendez pas : l’hiver permet de retirer les nids pendant que les chenilles y sont encore. Pour un chêne, la nouvelle colonie n’est pas encore née en décembre, les œufs éclosent au printemps ; on surveille donc à partir d’avril et l’on intervient au printemps ou en été.' },
    { q: 'Un jet d’eau ou un feu de jardin peuvent-ils détruire le nid ?', a: 'Non, ces gestes vous placent juste sous le nid, là où tombent les poils, sans garantir sa destruction. Le bon **traitement** reste mécanique : un nid détaché en tenue de protection, puis détruit de façon sécurisée.' },
    { q: 'Mon enfant a des plaques rouges après avoir joué sous un arbre : que faire ?', a: 'Retirez ses vêtements, douchez-le en rinçant bien les cheveux et empêchez-le de se frotter les yeux. Appelez un médecin ou le centre antipoison au **01 40 05 48 48**. S’il respire mal ou si son visage gonfle, composez le **15** ou le **112** sans attendre.' },
    { q: 'Quand les symptômes apparaissent-ils après un contact ?', a: 'Dans les huit heures pour la peau et en une à quatre heures pour les yeux, d’après Santé.fr. Une démangeaison du soir peut donc venir d’une promenade de l’après-midi. Racontez au médecin où vous étiez et sous quel arbre.' },
    { q: 'À quoi sert un écopiège sur un pin de jardin ?', a: 'Il intercepte les chenilles au moment où elles descendent le tronc. Ce collier se pose avant la descente, de préférence avant février, et il complète le retrait quand un nid est trop haut. Il ne sert pas contre la processionnaire du chêne, qui ne descend pas s’enterrer.' },
    { q: 'Traitez-vous avec un produit pulvérisé ?', a: 'Non. Il existe une bactérie, le Bacillus thuringiensis, employée contre les jeunes chenilles, mais nous ne proposons pas ce traitement. Notre travail repose sur le retrait des nids, les écopièges et les pièges à phéromones.' },
    { q: 'Mon arbre a été traité l’an dernier, puis-je oublier les chenilles ?', a: 'Non, gardez un contrôle par an. Les populations du pin connaissent des pics de un à trois ans, séparés de périodes calmes de cinq à huit ans, selon le ministère de l’Agriculture. Notre garantie dure un an ; votre coup d’œil de décembre, lui, reste utile bien après.' },
    { q: 'Vous déplacez-vous aussi autour d’Athis-Mons ?', a: 'Oui, dans tout le secteur. Consultez nos pages pour [Savigny-sur-Orge](/chenilles-processionnaires/savigny-sur-orge), au sud-ouest, et [Vigneux-sur-Seine](/chenilles-processionnaires/vigneux-sur-seine), sur l’autre rive du fleuve. Juvisy-sur-Orge, Paray-Vieille-Poste, Ablon-sur-Seine, Villeneuve-le-Roi et Draveil touchent également la commune.' },
    { q: 'Peut-on vous appeler le week-end pour des chenilles à Athis-Mons ?', a: 'Oui, sept jours sur sept, le soir et le week-end compris. Pour une **urgence**, comme une file dans une cour ou un nid tombé près d’une entrée, appelez le 07 68 07 72 19 ou envoyez une photo sur WhatsApp. Le prix vous est annoncé avant le déplacement.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_ATHIS, IGN_BDFORET, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, WIKI_PIN, WIKI_CHENE, PARIS_CHENILLES, SENAT_DECRET, FRESNES_ARRETE],
  blocs: {
    essentiel: {
      titre: 'L’essentiel sur les chenilles processionnaires à Athis-Mons (91200)',
      points: [
        '**Une ville étagée** : l’arbre se photographie d’en bas et, si possible, d’en haut.',
        '**Pas de pinède recensée** par l’IGN, mais des arbres isolés à contrôler et un coteau boisé.',
        '**Sous les pins** : prudence de janvier à mai ; **sous les chênes** : d’avril à juillet.',
        '**Retrait et destruction d’un nid accessible** : dès 89 € TTC ; à la perche : 149 € TTC.',
        '**Arbre de la rue ou du parc** : mairie ; **arbre du jardin** : propriétaire ; **résidence** : syndic ou bailleur.',
        '**Aucun insecticide** : nids retirés, écopièges, pièges à phéromones.',
        '**Garantie d’un an** et devis gratuit sur photo, 7j/7.',
      ],
    },
    barometre: 'Les tailles, les dates et les délais cités ici viennent de l’ARS, de Santé.fr, du ministère de l’Agriculture et de Wikipédia ; les données de logement, de l’Insee. Les références complètes sont listées en bas de page. Pour comprendre l’année de la chenille mois par mois : [cycle et dangers des processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'À quoi ressemble un retrait à la perche ? Notre vidéo tournée à **Versailles** le montre, sans nacelle, dans un pin puis dans des cèdres. C’est notre exemple réel ; les situations décrites sur cette page servent, elles, à illustrer les cas que l’on peut rencontrer à Athis-Mons.',
    methodes: {
      titre: 'Retrait à la main, à la perche, collier ou piège : quelle méthode à Athis-Mons ?',
      intro: 'Sur un terrain en pente, la méthode dépend de l’endroit où le technicien peut se tenir autant que de la hauteur de l’arbre. Voici comment nous choisissons.',
      items: [
        { t: 'À la main, quand le nid est à portée', x: 'Branche basse, jeune pin, cime accessible depuis une terrasse : le nid est retiré directement, en tenue complète. C’est la formule la plus simple, dès 89 € TTC.' },
        { t: 'À la perche télescopique', x: 'Elle permet de travailler depuis le sol quand le nid est haut. Le tarif est de 149 € TTC. Il faut un appui plat et un espace libre sous l’arbre : deux points que nous vérifions sur vos photos.' },
        { t: 'Avec une nacelle', x: 'Pour un grand sujet ou une série d’arbres de résidence, sur devis. Largeur du passage, portance du sol et stationnement sont examinés avant de retenir cette solution.' },
        { t: 'Avec un écopiège', x: 'Il capture les chenilles du pin qui descendent. C’est la solution d’appoint quand l’**élimination des nids** ne peut pas être complète. À lire aussi : [traitement et prévention des processionnaires](/blog/chenilles-processionnaires-traitement-prevention).' },
        { t: 'Avec un piège à phéromones', x: 'Posé l’été, il attire les papillons mâles et limite les pontes. Il prépare la saison suivante et ne fait rien contre un nid déjà en place.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos arbres d’Athis-Mons à notre équipe',
      items: [
        { t: 'Un prix annoncé avant de venir', x: 'Vos photos servent à chiffrer : 89 € TTC, 149 € TTC ou un devis écrit.' },
        { t: 'Une lecture du terrain', x: 'Pente, murs, accès du haut ou du bas : nous en parlons avant le rendez-vous.' },
        { t: 'Des techniciens protégés', x: 'Combinaison, gants, masque et lunettes, pour un nid vide comme pour un nid habité.' },
        { t: 'Un nid détruit, pas déplacé', x: 'Il ne finit ni au pied de l’arbre ni dans votre bac de déchets verts.' },
        { t: 'Un écrit pour le gestionnaire', x: 'Une attestation d’intervention est possible pour un syndic ou un bailleur.' },
        { t: 'Une garantie d’un an', x: 'Elle accompagne nos interventions contre les chenilles processionnaires.' },
      ],
    },
    attente: {
      titre: 'Chenilles repérées à Athis-Mons : que faire avant notre arrivée ?',
      faire: [
        'Fermer les **fenêtres** qui donnent sur l’arbre.',
        'Rentrer **jouets, coussins et gamelles** posés dessous.',
        'Prévenir le **voisin du dessus** et celui du dessous.',
        'Prendre les **photos** depuis un endroit dégagé.',
        'Doucher et changer toute **personne exposée**.',
      ],
      eviter: [
        'Secouer la branche ou **gauler le nid**.',
        'Passer la **tondeuse** près d’une file.',
        'Grimper sur un **muret** ou une échelle pour mieux voir.',
        'Jeter une branche portant un nid dans les **déchets verts**.',
        'Frotter la **gueule d’un chien** qui bave.',
      ],
      note: 'Pour un animal exposé, l’ARS cite deux centres antipoison vétérinaires, le 04 78 87 10 40 et le 02 40 68 77 40, ouverts tous les jours de 8 h 30 à minuit. Pour mieux connaître l’insecte : [la processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    },
    tarifsIntro: 'À Athis-Mons, deux arbres de même taille peuvent demander un travail différent : l’un se traite depuis une terrasse, l’autre depuis le bas d’un talus. Le prix dépend de la hauteur à atteindre, du nombre de nids et de l’espèce. Envoyez vos photos, le devis est gratuit.',
    garantie: {
      titre: 'Un an de garantie sur le traitement des chenilles à Athis-Mons',
      paras: [
        'Notre intervention est garantie **un an**. Conservez le devis et vos photos d’avant et d’après : ils permettent de savoir vite quel arbre a été traité et où se trouvait le nid. Si une boule de soie réapparaît, écrivez-nous avec une nouvelle image.',
        'Aucune méthode n’empêche un papillon venu d’ailleurs de pondre un été prochain, et le ministère de l’Agriculture le dit clairement. La garantie va donc de pair avec les conseils de prévention : regarder en décembre, poser le collier à temps, piéger les papillons l’été.',
      ],
    },
    pros: {
      titre: 'Copropriétés, bailleurs et entreprises d’Athis-Mons : organiser l’échenillage des arbres',
      intro: 'Du Val d’Athis aux zones d’activités des Guyards et Édouard-Vaillant, un arbre infesté peut toucher des logements comme des locaux de travail. Un gestionnaire a intérêt à contrôler tous les siens en même temps.',
      items: [
        { t: 'Syndics', x: 'Un devis qui distingue chaque arbre, facile à présenter au conseil syndical, et une attestation après le **traitement**.' },
        { t: 'Bailleurs', x: 'Des nids comptés résidence par résidence, avec un interlocuteur sur place pour ouvrir les accès aux espaces verts.' },
        { t: 'Bureaux, commerces et hôtels', x: 'Parking planté, terrasse ou entrée bordée d’arbres : nous convenons d’un créneau compatible avec le passage du public.' },
        { t: 'Gestionnaires d’écoles, de crèches et d’Ehpad', x: 'Les arbres de cour et de jardin se contrôlent en hiver pour les pins, dès avril pour les chênes. L’accès se ferme pendant le retrait.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des chenilles processionnaires dans un jardin d’Athis-Mons',
      items: [
        { t: 'Regarder depuis le point le plus haut', x: 'Une fenêtre d’étage ou le haut du terrain montre la cime mieux que la pelouse.' },
        { t: 'Tenir une petite liste des arbres', x: 'Essence, hauteur, année du dernier nid : trois lignes suffisent pour savoir lesquels revoir.' },
        { t: 'Poser les colliers avant la descente', x: 'Les chenilles du pin peuvent gagner le sol dès février : anticipez.' },
        { t: 'Accueillir les mésanges', x: 'Une mésange peut manger jusqu’à 500 chenilles par jour, selon la Ville de Paris. Le nichoir complète le **traitement**, sans le remplacer.' },
        { t: 'Réfléchir avant de planter un pin', x: 'La Ville de Paris n’en plante que là où peu de public est exposé. Près d’une aire de jeux, préférez une autre essence.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Athis-Mons (91200) : qui appeler, dans quel ordre',
      paras: [
        'D’abord la santé. Gêne pour respirer, gonflement, malaise : le **15** ou le **112**, et le 114 par écrit pour les personnes sourdes ou malentendantes. Pour un chien, un chat ou un cheval qui bave ou dont la langue gonfle, le vétérinaire, immédiatement.',
        'Ensuite l’arbre. Isolez le dessous, puis joignez-nous au **07 68 07 72 19** ou par WhatsApp. Un **exterminateur de chenilles processionnaires** se déplace rapidement, 7j/7, avec la tenue et le matériel adaptés à la hauteur du nid. Face à une **urgence**, une photo nette et l’indication de l’accès, par le haut ou par le bas, font gagner un temps précieux.',
      ],
    },
    mairieNote: 'La mairie d’Athis-Mons est votre contact pour les arbres des rues, des squares et des parcs communaux. Indiquez le nom de la rue et le côté du coteau où se trouve l’arbre. L’ARS Île-de-France rappelle aussi qu’un dispositif national de signalement existe.',
  },
}
export default fiche
