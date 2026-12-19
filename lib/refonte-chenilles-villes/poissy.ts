// Chenilles processionnaires à Poissy : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (78300 : 40 983 habitants, 12,88 km², 3 181 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/poissy.txt (extrait Wikipédia : rive gauche de la Seine dans la convexité d’un méandre,
// limitée à l’est par la forêt de Saint-Germain-en-Laye et à l’ouest par la Seine ; communes limitrophes Achères, Saint-Germain-en-Laye,
// Chambourcy, Aigremont, Feucherolles, Orgeval, Villennes-sur-Seine et Carrières-sous-Poissy, de l’autre côté de la Seine ; nord sur
// alluvions, sud sur un plateau dans le prolongement de la forêt de Marly, en bordure de la plaine de Versailles ; Seine longée
// sur environ cinq kilomètres, îles Saint-Louis, de Migneaux (seule habitée), du Grand-Motteau, du Petit-Motteau et îlot Blanc ;
// PPRI : zone verte pour les îles non bâties et le parc Meissonier ; sables et grès de Fontainebleau au sud de la RD 113,
// alluvions anciennes sur le plateau de Beauregard ; espace rural (37 %) au sud de la RN 13, hameaux de Bethemont et de la
// Bidonnière, fermes du Poult et de Poncy ; habitat étendu du centre historique jusqu’à la forêt ; parc Meissonier le long de la
// RD 153 ; pavillons en brique et meulière entre la Seine et la Grande Ceinture, cité-jardin avenue Robespierre ; HLM du Clos
// d’Arcy et des Buttes de la Croix verte ; 17,4 % de maisons, 81,1 % d’appartements, 33,5 % de logements sociaux, 42,2 % de
// propriétaires contre 58,6 % dans les Yvelines (2019) ; zones d’activités au nord jusqu’à Achères, usine automobile ; gare
// terminus du RER A5 et Transilien J ; A13 et A14 au sud), OpenStreetMap via infos.py (parc Meissonier, parc forestier de la
// Charmille, squares), IGN BD Forêt V2 (0 ha), arrêté préfectoral des Yvelines n° 2026-044 (exemple départemental), photos
// (descente vers la collégiale, parc Meissonier en automne, île du Petit-Motteau, avenue plantée, église de Beauregard).
// Écartés : « cinquième ville du département », « l’une des plus anciennes cités royales » (palmarès), rois et personnes
// nommées, nom des groupes automobiles, projet A104 abandonné, tramway en projet, sites pollués, distances et placements tirés
// du texte de notre page dératisation, emplacement de la Coudraie (non donné). Commune limitrophe avec page chenilles :
// Saint-Germain-en-Laye. Page département des Yvelines absente : aucun lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('78498', 'Poissy')
const WIKI_POISSY = wiki('Poissy', 'méandre de la Seine, îles, plateau, géologie, occupation du sol, logement')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Une ville coincée entre un méandre de la Seine et la forêt de Saint-Germain-en-Laye, des îles boisées, un grand parc au cœur du centre, des hameaux et des champs sur le plateau : Poissy offre aux deux processionnaires des lisières à chaque bout. Sur simple photo, nous identifions l’espèce, avant de décrocher les nids, de les neutraliser et de cercler les troncs : un traitement entièrement mécanique.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Poissy (78300) : entre méandre et forêt',
    paras: [
      'Avec **40 983 habitants** répartis sur **12,88 km²** (Insee), Poissy affiche **3 181 habitants au km²**, sur un territoire dont la superficie vaut une fois et demie la moyenne des communes yvelinoises, d’après Wikipédia. Bâtie sur la rive gauche, dans la courbe d’un méandre, la ville s’arrête à l’ouest au fleuve et à l’est aux premiers arbres du massif de **Saint-Germain-en-Laye**. Au nord, des terres d’alluvions ; au sud, un plateau qui prolonge la **forêt de Marly** et touche la plaine de Versailles.',
      'Ce relief compte pour une chenille. Le ministère de l’Agriculture rappelle que le papillon de la processionnaire du pin se pose de préférence sur les arbres qui se découpent contre le ciel, aux lisières et en sujets isolés. Poissy en aligne à chaque extrémité : orée de forêt à l’est, rives et îles à l’ouest, bords de champs au sud. La BD Forêt de l’IGN, en revanche, n’attribue aucune pinède à la commune : les pins d’ici sont plantés dans des jardins, des parcs, des résidences.',
      'Depuis **Saint-Maurice** (94), notre **société de lutte contre les chenilles processionnaires** dessert Poissy tous les jours. Avant de chiffrer le traitement, nous regardons l’arbre : conifère ou feuillu, la saison et la méthode changent. Le traitement d’un nid accessible coûte **89 € TTC** au minimum ([toutes nos méthodes](/services/chenilles-processionnaires)). Sur les mêmes arbres, nos équipes décrochent aussi les [nids de frelons de Poissy](/destruction-nid-frelon/poissy) et les [nids de guêpes](/destruction-nid-guepes/poissy).',
    ],
  },
  chiffres: [
    { valeur: '81,1 %', texte: 'des logements pisciacais sont des appartements (Wikipédia, 2019). Une bonne part des arbres de la ville pousse donc sur des terrains collectifs, dont le traitement se décide chez le syndic ou le bailleur.', source: WIKI_POISSY },
    { valeur: '0 ha', texte: 'de pinède sur la commune, selon la BD Forêt de l’IGN : à Poissy, la processionnaire du pin colonise des arbres plantés un à un.', source: IGN_BDFORET },
    { valeur: '37 %', texte: 'du territoire reste rural, au sud de la RN 13, selon Wikipédia : champs, hameaux et fermes isolées. Un chêne en bord de parcelle ou un pin près d’une ferme s’y détache nettement sur l’horizon.', source: WIKI_POISSY },
    { valeur: '5 à 6 km', texte: 'peuvent séparer une processionnaire du pin de son lieu de naissance en milieu ouvert, d’après Wikipédia. Entre plateau, forêt et Seine, aucun jardin de Poissy n’est hors de portée.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Poissy : de la collégiale au plateau de Beauregard, cinq paysages passés au crible',
    intro: 'Poissy s’étire sur près de huit kilomètres, du nord-est au sud-ouest, entre îles, centre historique, quartiers d’immeubles et plateau agricole. Chaque secteur a ses arbres et son gestionnaire : voici où regarder, et qui prévenir.',
    zones: [
      {
        nom: 'Le centre historique et la collégiale Notre-Dame',
        texte: 'À partir de 1959, de grands travaux ont transformé le cœur de Poissy, rappelle Wikipédia ; restent la **collégiale Notre-Dame**, des murs de pierre, des ruelles en pente qui descendent vers le fleuve. Les grands arbres y sont rares sur rue, mais cours, jardins clos et petits squares en abritent quelques-uns. Un cèdre ou un pin dépassant d’un mur clair, plein sud : voilà le genre d’arbre qu’une femelle vise en juillet.',
        photo: photoVille('poissy', 'collegiale-2025.jpg', 'La descente vers le centre de Poissy entre deux murs de pierre, avec les deux clochers de la collégiale et la vallée de la Seine au loin', 'La **descente vers la collégiale**, entre deux murs de pierre : derrière ces clôtures, un conifère de cour peut cacher une poche de soie tout l’hiver.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coll%C3%A9giale_Notre_Dame_-_Poissy_%28FR78%29_-_2025-07-12_-_1.jpg'),
      },
      {
        nom: 'Le parc Meissonier, poumon vert du centre',
        texte: 'Le **parc Meissonier** borde la RD 153 ; le plan de prévention des inondations le classe en zone verte, non bâtie et appelée à le rester. Feuillus, conifères et haies taillées s’y côtoient : un parc de ce type peut abriter les deux espèces. Promeneurs et parents surveillent surtout deux choses : les plaques soyeuses collées aux troncs au printemps, et les files qui traversent une allée en fin d’hiver. Tout nid aperçu doit être porté à la connaissance de la mairie.',
        photo: photoVille('poissy', 'automne.jpg', 'Le parc Meissonier à Poissy en automne, arbres aux feuillages roux et haies taillées', 'Le **parc Meissonier** à l’automne : quand les feuilles tombent, une boule de soie dans un conifère se voit de loin depuis les allées.', 'Stefi123', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1070406_Couleurs_d%27autmone_au_parc_Meissonier.JPG'),
      },
      {
        nom: 'Les îles et le bras de Migneaux',
        texte: 'La commune suit la Seine sur environ cinq kilomètres et englobe plusieurs îles : Saint-Louis au nord, **Migneaux**, la seule habitée, le Grand-Motteau qui s’y rattache, le **Petit-Motteau** à l’entrée du bras, l’îlot Blanc. Les îles non bâties sont, elles aussi, en zone verte. Sur Migneaux, les jardins privés relèvent de leurs propriétaires ; sur les autres îles et le long des berges, la végétation forme une longue lisière face au fleuve. Le vent peut y promener les soies du chêne bien au-delà de l’arbre porteur.',
        photo: photoVille('poissy', 'petit-motteau.jpg', 'L’île du Petit-Motteau à Poissy, couverte d’arbres, vue depuis un pont', 'L’**île du Petit-Motteau**, entièrement boisée : vue du pont, une lisière continue posée sur l’eau, exactement ce qu’aime la processionnaire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Petit_Motteau_-_Poissy_%28FR78%29_-_2025-07-12_-_1.jpg'),
      },
      {
        nom: 'Clos d’Arcy, Croix verte et avenues plantées',
        texte: 'Les grands travaux de 1959 ont conduit au relogement d’habitants dans les HLM du **Clos d’Arcy** et des **Buttes de la Croix verte**. Aujourd’hui, 81,1 % des logements sont des appartements et un tiers environ relève du parc social. Pelouses de résidence, alignements le long des avenues, parkings plantés : leur traitement revient au bailleur, au syndic ou à la ville, jamais au locataire. Il a pourtant un rôle clé : depuis son balcon, il voit le nid le premier et prévient le gestionnaire.',
        photo: photoVille('poissy', 'avenue-arbres.jpg', 'Grande avenue bordée d’arbres et de résidences à balcons, à Poissy', 'Une **avenue plantée** et ses résidences à balcons : d’en haut, les locataires repèrent parfois une plaque de soie avant tout le monde.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Cep_-_Poissy_(FR78)_-_2025-07-12_-_1.jpg'),
      },
      {
        nom: 'Le plateau de Beauregard et le sud rural',
        texte: 'Sur le **plateau de Beauregard**, au sud de la ville, d’anciennes alluvions recouvrent le calcaire. Plus loin, au-delà de la RD 113, l’habitat se réduit aux hameaux de **Bethemont** et de la **Bidonnière** et aux fermes du **Poult** et de **Poncy**. Au sud de la RD 113, le sous-sol est fait de sables et grès de Fontainebleau : des terrains sableux, du genre de terre légère que recherchent les chenilles du pin pour s’enfouir. Chênes de haie et pins de cour de ferme, isolés en pleine campagne, méritent un regard chaque hiver, et un traitement dès qu’un nid apparaît.',
        photo: photoVille('poissy', 'beauregard.jpg', 'L’église Saint-Louis de Beauregard à Poissy', 'L’**église Saint-Louis de Beauregard**, sur le plateau : au sud, les arbres isolés entre champs et hameaux sont ceux que la processionnaire repère le mieux.', 'Peter Potrowl', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Poissy_-_%C3%89glise_Saint-Louis_de_Beauregard_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Processionnaire du pin ou du chêne à Poissy : quatre images pour ne pas se tromper',
    intro: 'Le bon traitement dépend de l’espèce, et l’espèce se lit d’abord sur l’arbre : aiguilles ou feuilles ? Ensuite, la forme du nid et la couleur des chenilles confirment. En cas d’hésitation, notre [guide d’identification](/identifier-nuisible) puis une photo nous suffisent.',
    items: [
      {
        nom: 'Chenilles du pin en cortège au ras du sol',
        texte: 'Brun foncé piqueté de rougeâtre, couverte de poils, elle grandit jusqu’à **40 mm** d’après l’ARS Île-de-France. Son cinquième stade achevé, la colonie part, tête contre queue, à la recherche d’une terre tiède et légère pour s’y enterrer, en général en mars-avril (ministère de l’Agriculture). Laissez-la passer.',
        photo: { ...PH_PROCESSION, legende: 'Un **cortège de chenilles du pin** : chemin du plateau, allée de parc ou trottoir de résidence, il traverse Poissy à la sortie de l’hiver.' },
      },
      {
        nom: 'Poche blanche hivernale en bout de rameau',
        texte: 'Le nid du pin occupe l’extrémité des branches les mieux exposées (ARS). Tourné vers le soleil selon le ministère de l’Agriculture, il se tisse dès les premiers froids de novembre (Wikipédia). Pins noirs, maritimes, sylvestres, parfois cèdres : la liste des arbres porteurs est connue. Une poche désertée reste urticante longtemps ; elle se retire avec les mêmes protections.',
        photo: { ...PH_NID_PIN, legende: 'Une **poche blanche d’hiver** au bout d’un rameau : dans les jardins pisciacais, on la compte sans peine en décembre.' },
      },
      {
        nom: 'Nappe soyeuse des chenilles du chêne',
        texte: 'Teinte jaunâtre, bande sombre dorsale, taille maximale de **50 mm** (ARS) : la chenille du chêne ne mange rien d’autre que cet arbre. Ses colonies, fortes de plusieurs centaines d’individus, tapissent le tronc ou les grosses branches de plaques denses. Les pullulations peuvent durer quatre ou cinq ans de suite, selon Wikipédia. Notre article [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene) détaille son cycle.',
        photo: { ...PH_CHENE_NID, legende: 'Une **nappe de chenilles du chêne** : dans le parc Meissonier comme dans un jardin de Migneaux, ce type de plaque se cherche d’avril à juillet.' },
      },
      {
        nom: 'Rangs serrés du chêne sur un fût',
        texte: 'Sur l’écorce, les files du chêne vont et viennent, sans jamais s’enterrer ; ses cocons restent dans le nid, où la nymphose a lieu en juin. Le danger vient des soies : Wikipédia indique qu’elles voyagent par l’air sur plusieurs dizaines à centaines de mètres. Sur les berges ventées, un seul chêne colonisé suffit à gêner toute une promenade.',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **rangs serrés sur un fût de chêne** : au bord de la Seine, le vent emporte ces soies jusqu’aux bancs et aux chemins des berges.' },
      },
    ],
  },
  local: {
    titre: 'Vivre à Poissy avec les chenilles processionnaires : forêt, Seine, écoles et animaux',
    paras: [
      'À Poissy comme partout en Île-de-France, l’ARS fixe deux fenêtres : **janvier-mai** pour les pins, **avril-juillet** pour les chênes. Plus tard, de **fin juin à mi-août**, viennent les vols de papillons du pin et leurs pontes, qui éclosent cinq à six semaines après (ARS Auvergne-Rhône-Alpes). Notre traitement se cale dessus : échenillage des pins en hiver, colliers avant les descentes, nids du chêne retirés d’avril à l’été, pièges à phéromones au moment des vols.',
      'La forêt de Saint-Germain-en-Laye marque la limite est de la commune, d’après Wikipédia, et l’habitat s’est étendu jusqu’à elle. Pour un promeneur, la règle de la préfecture des Yvelines tient en une phrase : ne pas toucher chenilles, nids ou cocons, même morts, et rester sur les sentiers balisés. Pour un chien, une léchée suffit à abîmer la langue, parfois jusqu’à la nécrose (ARS). S’il salive fort, enfle ou respire mal, enfilez des gants, ne frottez rien et filez chez le vétérinaire ; les centres antipoison vétérinaires répondent au 04 78 87 10 40 et au 02 40 68 77 40, tous les jours jusqu’à minuit dès 8 h 30.',
      'Dans une école publique, le traitement des arbres de la cour incombe à la commune ; le ministère de la Santé donne justement l’exemple des cours d’école et des parcs municipaux, où la destruction peut être rendue obligatoire face à un impact sanitaire manifeste. Les squares de la ville (Léon-Deliance, André-Diez, des frères Rose) et le parc forestier de la Charmille se signalent de la même façon, à la mairie. Pour les enfants, une seule leçon : une chenille se regarde, ne se ramasse pas.',
      'Certaines années sont plus chargées : chez la processionnaire du pin, de courtes poussées de un à trois ans succèdent à cinq à huit années calmes. Dans les Yvelines, un arrêté préfectoral du 29 mai 2026 a fermé au public un secteur du massif de Rambouillet jusqu’au 1er juin, les processionnaires du chêne y proliférant de façon exceptionnelle. Ce texte ne vise pas Poissy, mais il montre que l’État peut fermer un lieu trop infesté. Pour toute mesure locale, adressez-vous à la mairie.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Poissy (78300) : quatre étapes, de l’image au suivi',
    etapes: [
      { t: 'Votre photo, notre diagnostic', x: 'Prenez l’arbre en entier, puis le nid, sans vous approcher, et envoyez les clichés sur WhatsApp. Ces images suffisent pour reconnaître l’insecte, compter ses abris, mesurer la hauteur et juger l’accès au tronc. Vous savez tout de suite ce que vous paierez : **89 € TTC** et plus pour un nid qu’on atteint du sol, **149 € TTC** si la perche télescopique est nécessaire, devis pour une nacelle, une série d’arbres ou une copropriété.' },
      { t: 'Le retrait des nids', x: 'Combinaison fermée, gants, masque, lunettes : notre intervenant tranche ou détache les poches de soie une à une et les détruit sans laisser filer de poils. Pin : l’hiver, tant que la colonie dort dans sa poche. Chêne : du printemps à l’été.' },
      { t: 'Les pièges de saison', x: 'Là où la perche ne passe pas, un **écopiège** posé sur le tronc avant la descente stoppe les colonnes. Fin d’été, les **pièges à phéromones** leurrent les mâles : moins de couples, moins de pontes.' },
      { t: 'Le suivi et la garantie', x: 'Nous laissons un calendrier pour l’hiver suivant, avec nos recommandations : **nichoirs à mésanges**, choix des essences près des terrasses et des jeux. Notre **traitement** est couvert pendant **douze mois**, et une attestation part chez le syndic ou le bailleur qui la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Poissy (78300) : cinq situations de terrain',
    cas: [
      { t: 'Trois boules de soie dans un pin de Migneaux', x: 'Janvier : on les voit depuis la berge, et la colonie hiberne encore à l’intérieur, période idéale. Perche, neutralisation, puis collier pour la branche inaccessible. Tarif d’un nid en hauteur : **149 € TTC** ; à partir de deux, devis.' },
      { t: 'Une colonne sur le trottoir d’une résidence du Clos d’Arcy', x: 'Mars, une file traverse l’allée vers une plate-bande. On éloigne enfants et chiens, on ne balaie pas, on photographie de loin, et on prévient le gardien ou le bailleur. Notre traitement porte ensuite sur l’arbre d’où vient la file : derniers nids enlevés, tronc équipé pour l’an prochain.' },
      { t: 'Un chêne couvert de plaques soyeuses près d’une aire de jeux', x: 'Mai : au-dessus d’un toboggan, l’écorce se couvre de nappes blanches. Si l’arbre est public, la mairie s’en charge ; s’il est dans une copropriété, le syndic commande le **retrait des nids**. Pour un grand chêne, la nacelle se chiffre sur devis.' },
      { t: 'Le chien revient de la forêt avec la gueule en feu', x: 'Une **urgence** vétérinaire avant toute autre démarche : gants, aucun frottement, consultation immédiate. Chenilles croisées en forêt : la mairie est prévenue. Chenilles du jardin : la photo de l’arbre nous est envoyée.' },
      { t: 'Un pin isolé près d’une ferme du plateau', x: 'Seul au milieu des champs, il porte une dizaine de poches de soie. Avec ce nombre et cette hauteur, la nacelle s’impose parfois : devis sur photo. Notre exterminateur retire et neutralise les nids, puis pose un écopiège avant la descente.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Poissy : préfet, commune, bailleur, syndic ou propriétaire, qui intervient ?',
    paras: [
      'Un texte de 2022 (décret n° 2022-686, 25 avril) range les processionnaires du pin et du chêne parmi les espèces dont la prolifération menace la santé humaine, liste tenue à l’article D. 1338-1 du code de la santé publique. Le **préfet** de chaque département où elles vivent arrête les mesures (R. 1338-4) ; le **maire** les fait respecter chez lui (R. 1338-8) et peut s’entourer de référents. L’ARS rappelle qu’on cherche à limiter le danger sanitaire, pas à éliminer des insectes indigènes.',
      'À Poissy, arbres de rue, écoles publiques, squares et parcs municipaux relèvent des agents communaux. Un arbre privé, lui, se confie à un professionnel, recommande l’ARS. Et comme 42,2 % seulement des Pisciacais possèdent leur logement, contre 58,6 % dans les Yvelines (Wikipédia), une large part des arbres d’habitation dépend de copropriétés ou de bailleurs.',
      'Concrètement, le **bailleur social** commande le traitement des espaces verts de ses résidences, le **syndic** celui des parties communes d’une copropriété, le propriétaire celui de son pavillon. Le locataire, lui, signale par écrit, photo et date à l’appui. Aucune règle propre à Poissy n’est connue de nous : la mairie vous dira si un arrêté municipal existe.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir à Poissy contre un nid de processionnaires ?', a: 'Comptez **89 € TTC** au moins si le nid s’atteint du sol, **149 € TTC** si la perche télescopique entre en jeu. Au-delà (nacelle, alignement, résidence), un devis gratuit vous parvient sur photo ([tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'J’habite sur l’île de Migneaux : mon jardin est-il plus exposé qu’en ville ?', a: 'Un jardin au bord de l’eau forme une lisière nette, que les papillons du pin repèrent facilement. Inspectez vos pins quand décembre arrive, vos chênes dès avril. Les îles non bâties voisines, en zone verte, ne vous appartiennent pas : un nid aperçu là-bas se signale à la mairie.' },
    { q: 'Un nid dans le parc Meissonier ou un square pisciacais : qui prévenir ?', a: 'La mairie, avec une photo et l’emplacement précis de l’arbre : c’est à elle de faire respecter les règles sur le territoire communal. Évitez de vous asseoir sous l’arbre en attendant, surtout s’il s’agit d’un chêne au printemps.' },
    { q: 'Mon pavillon touche la forêt de Saint-Germain-en-Laye : dois-je surveiller davantage ?', a: 'Oui : la processionnaire affectionne les orées de bois, et votre fond de jardin en est une. Inspectez vos pins au début de l’hiver et vos chênes au printemps ; la forêt elle-même n’est pas de votre ressort, mais un nid à la limite de votre terrain l’est.' },
    { q: 'Je suis locataire au Clos d’Arcy : à qui signaler un nid au pied de mon immeuble ?', a: 'Au bailleur, par courrier ou courriel, image datée en pièce jointe : ses espaces verts sont de son ressort. En attendant, tenez les enfants à distance et ne touchez à rien. Nous intervenons sur commande du bailleur et lui remettons une attestation.' },
    { q: 'Hameau de Bethemont ou de la Bidonnière : un chêne isolé en bord de champ est-il à risque ?', a: 'Un arbre seul au milieu des cultures se détache sur le ciel, ce que recherchent les papillons. Pour le chêne, regardez le tronc et les grosses branches d’avril à juillet ; pour un pin de cour de ferme, cherchez les boules blanches en décembre. Les soies du chêne voyagent loin avec le vent : ne laissez pas le linge sécher à proximité.' },
    { q: 'Le sol sableux du sud de Poissy aide-t-il les chenilles du pin ?', a: 'Les chenilles du pin cherchent un sol chaud et meuble pour s’enfouir (ministère de l’Agriculture). D’après Wikipédia, les sables et grès de Fontainebleau affleurent au sud de la RD 113 : une telle terre se creuse aisément. Le sol ne crée pas les nids, mais il facilite l’enfouissement : évitez de bêcher là où une file a disparu.' },
    { q: 'Je travaille dans une zone d’activités du nord de la ville : qui fait traiter les arbres du site ?', a: 'Le propriétaire des lieux ou l’entreprise qui les occupe, comme pour tout arbre privé. Nous proposons aux entreprises un calendrier annuel : retrait des nids, colliers, phéromones, attestation d’intervention. Les arbres de voirie, eux, relèvent de la commune.' },
    { q: 'Les berges de la Seine sont-elles concernées au printemps ?', a: 'Comme toute promenade arborée : d’avril à juillet, un chêne colonisé libère ses soies au moindre souffle, et Wikipédia rappelle qu’elles parcourent des distances de l’ordre de la centaine de mètres. Ne vous installez pas sous un arbre garni de plaques soyeuses et prévenez la mairie.' },
    { q: 'Quelle différence entre un écopiège et un piège à phéromones ?', a: 'L’écopiège est un collier fixé autour du tronc du pin : il arrête les chenilles qui descendent à la fin de l’hiver. Le piège à phéromones vise les papillons mâles, l’été, pour réduire les pontes. Le premier protège la saison en cours, le second prépare la suivante.' },
    { q: 'Mon voisin ne fait rien contre les nids de son pin : que puis-je faire ?', a: 'Commencez par lui parler, photo à l’appui : les poils ne s’arrêtent pas à la clôture. Sans réaction de sa part, informez la mairie, garante des règles sur la commune. Protégez votre côté : linge rentré, enfants et animaux à l’écart.' },
    { q: 'Un enfant a mis une chenille à la bouche : que faire ?', a: 'Santé.fr décrit les signes d’une ingestion : salivation abondante, vomissements, douleurs au ventre. Gêne pour respirer ou malaise : **15** ou **112**. Sinon, joignez un médecin ou le centre antipoison (**01 40 05 48 48**). Lavez ensuite aussitôt les vêtements exposés.' },
    { q: 'Peut-on réagir aux poils sans avoir touché une chenille ?', a: 'Oui. Santé.fr souligne que les soies sont transportées par le vent et agissent sans contact direct. Les symptômes cutanés apparaissent dans les 8 heures, la conjonctivite en 1 à 4 heures. C’est pourquoi un nid au-dessus d’un passage pose problème, même hors de portée de main.' },
    { q: 'Pourquoi trouve-t-on le nid du pin côté soleil ?', a: 'Parce qu’il chauffe la colonie : un « véritable radiateur solaire », écrit le ministère de l’Agriculture, où les chenilles passent nuits et hiver. Pour les repérer, regardez donc d’abord les branches tournées vers le sud de vos pins.' },
    { q: 'Le pin meurt-il quand les chenilles mangent toutes ses aiguilles ?', a: 'Non : le ministère de l’Agriculture précise qu’un pin entièrement dépouillé de ses aiguilles survit. Il souffre, perd de sa vigueur, mais repart. Abattre n’est donc pas la solution ; mieux vaut échenillage annuel et collier.' },
    { q: 'Existe-t-il une journée consacrée aux chenilles processionnaires ?', a: 'Oui, le **18 mai**, selon Wikipédia. C’est aussi le moment où les chênes entrent en pleine période à risque en Île-de-France : une bonne occasion de faire le tour de ses arbres et de rappeler aux enfants de ne rien toucher.' },
    { q: 'Proposez-vous un traitement par pulvérisation ?', a: 'Non. Le Bacillus thuringiensis, efficace sur les chenilles jeunes selon Wikipédia, est un produit phytosanitaire que nous n’employons pas. Nous agissons mécaniquement : retrait des nids, écopièges, phéromones, nichoirs, aucun insecticide.' },
    { q: 'Les mésanges suffisent-elles à protéger un jardin ?', a: 'Elles aident sans suffire : jusqu’à 500 chenilles avalées par jour et par mésange, selon la Ville de Paris, et des papillons chassés de nuit par les chauves-souris (Wikipédia). Un nichoir posé à l’automne complète l’échenillage d’hiver, il ne le remplace pas.' },
    { q: 'Quelles communes autour de Poissy desservez-vous ?', a: 'Toutes celles qui la bordent. Poissy est limitrophe de [Saint-Germain-en-Laye](/chenilles-processionnaires/saint-germain-en-laye) à l’est, d’Achères au nord-est, de Chambourcy et d’Aigremont au sud, de Feucherolles au sud-ouest, d’Orgeval et de Villennes-sur-Seine à l’ouest, et de Carrières-sous-Poissy, de l’autre côté du fleuve. Nous y intervenons. Plus loin dans le département, voyez aussi [Versailles](/chenilles-processionnaires/versailles) et [Les Mureaux](/chenilles-processionnaires/les-mureaux).' },
    { q: 'Venez-vous en urgence à Poissy le soir ou le week-end ?', a: 'Oui, chaque jour de la semaine. Colonne au pied d’un portail d’école, poche de soie au-dessus d’un banc de square ou d’un hall : c’est une **urgence**. Une image par WhatsApp, ou un appel au 07 68 07 72 19, et le tarif tombe avant que l’équipe ne prenne la route.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_POISSY,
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
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Poissy (78300) : sept repères pour les Pisciacais',
      points: [
        '**Deux saisons sensibles** pour l’ARS : l’hiver et le printemps sous les pins, le printemps et l’été sous les chênes.',
        '**Des lisières partout** : orée de la forêt de Saint-Germain-en-Laye, berges et îles de la Seine, champs du plateau.',
        '**Aucune pinède selon l’IGN** : les nids se trouvent sur des pins plantés, en jardin, parc ou résidence.',
        '**Retrait des nids** : 89 € TTC minimum, 149 € TTC avec perche, devis pour les grands chantiers ([grille tarifaire](/tarifs/chenilles-processionnaires)).',
        '**Méthodes mécaniques** : colliers, phéromones, nichoirs, aucun insecticide.',
        '**Arbre public** : la mairie. **Arbre de résidence** : bailleur ou syndic. **Pavillon** : propriétaire.',
        '**Traitement garanti douze mois**, attestation fournie, intervention rapide 7j/7.',
      ],
    },
    barometre: 'Tailles, périodes, effets des poils : nos chiffres sur les chenilles sont puisés aux sites des ARS, du ministère de l’Agriculture, de Santé.fr et de la Ville de Paris ; ceux sur la commune, à l’Insee, à Wikipédia et à l’IGN. Le cycle de vie complet : [chenilles processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Notre chantier filmé de référence s’est déroulé à Versailles, dans les Yvelines : un pin, puis des cèdres, libérés de leurs nids grâce à la seule perche télescopique. Pour comprendre l’espèce des conifères : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Comment se déroule notre traitement des chenilles processionnaires à Poissy : nids, colliers, leurres',
      intro: 'Pin sur l’île de Migneaux, chêne de résidence, arbre isolé sur le plateau : chaque cas appelle son propre geste.',
      items: [
        { t: 'L’élimination des nids', x: 'Chaque poche de soie est tranchée ou détachée, à bout de bras ou au bout d’une perche télescopique, puis neutralisée. Le pin se traite l’hiver, le chêne entre fin de printemps et début d’été, calendrier que suit aussi la Ville de Paris dans ses lieux publics.' },
        { t: 'Le collier d’interception', x: 'Fixé autour du tronc avant la descente, il arrête les chenilles du pin qui quittent l’arbre. C’est la solution pour les nids que la perche n’atteint pas.' },
        { t: 'Les phéromones', x: 'Suspendus dans les branches en été, ces leurres capturent les mâles ; faute de fécondation, les nids se raréfient l’hiver d’après.' },
        { t: 'Les nichoirs', x: 'Les mésanges charbonnières mangent les chenilles âgées (Wikipédia) ; la réponse du ministère de la Santé au Sénat cite aussi les nichoirs parmi les mesures de prévention. Un appoint durable, à poser à l’automne.' },
        { t: 'Notre limite', x: 'Aucune pulvérisation : le Bacillus thuringiensis n’entre pas dans nos prestations. Notre article [traitement et prévention des chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention) détaille les options.' },
      ],
    },
    pourquoi: {
      titre: 'Poissy : pourquoi choisir notre société de lutte contre les chenilles processionnaires, en six points',
      items: [
        { t: 'Un devis sur photo', x: 'Nid accessible, 89 € TTC minimum ; nid perché, 149 € TTC ; autre cas, chiffrage offert.' },
        { t: 'Une identification sûre', x: 'Pin ou chêne : la date et le matériel en découlent, nous le précisons dès la photo.' },
        { t: 'Aucune soie semée', x: 'Les nids sont neutralisés sur place, sans dispersion vers les jardins ou les balcons voisins.' },
        { t: 'Des techniciens protégés', x: 'Tenue intégrale, masque, lunettes et gants sur chaque chantier.' },
        { t: 'Un plan pour l’hiver suivant', x: 'Un calendrier vous est remis, avec colliers, leurres et nichoirs si besoin.' },
        { t: 'Une équipe disponible', x: 'Sept jours sur sept, y compris en soirée.' },
      ],
    },
    attente: {
      titre: 'Chenilles repérées à Poissy : que faire en attendant notre technicien',
      faire: [
        'Cadrer arbre et nid **sans s’approcher**.',
        'Tenir **enfants et animaux** éloignés du tronc et des files.',
        'Fermer les fenêtres côté arbre les **jours de vent**.',
        'Rentrer le **linge** qui sèche à proximité.',
        'Prendre une **douche** et laver ses vêtements après un passage sous l’arbre.',
      ],
      eviter: [
        '**Balayer, aspirer ou tondre** une procession.',
        'Arroser le nid pour le **faire tomber**.',
        'Ramasser une **chenille morte** ou un nid tombé.',
        'Se **frotter les yeux** ou le visage.',
        'Laisser le chien **fouiner** au pied du tronc.',
      ],
      note: 'Pourquoi le retrait d’un nid du chêne exige une protection intégrale : [notre article sur le retrait manuel](/blog/nid-processionnaire-du-chene-retrait-manuel). Ne le tentez pas sans équipement.',
    },
    tarifsIntro: 'Le prix d’un traitement à Poissy tient à l’espèce, au nombre de nids et à la hauteur : décrocher une poche à hauteur d’homme dans la cité-jardin de l’avenue Robespierre coûte moins que vider la cime d’un grand pin isolé sur le plateau. Nous le chiffrons sur photo.',
    garantie: {
      titre: 'Un nid revient à Poissy ? Notre garantie chenilles d’un an',
      paras: [
        'Un nouveau nid sur un arbre traité ne signifie pas forcément un échec : une femelle peut voler quelques kilomètres pour pondre, et la forêt comme les îles sont toutes proches. Première tâche : retrouver l’origine de la colonie.',
        'Durant **douze mois**, tout arbre traité qui porte de nouveaux nids nous voit revenir, aux conditions inscrites sur le devis.',
      ],
    },
    pros: {
      titre: 'Espaces verts pisciacais : traitement des chenilles processionnaires pour bailleurs, syndics et entreprises',
      intro: 'Un logement sur trois relève du parc social, quatre sur cinq sont des appartements : à Poissy, les arbres d’habitation dépendent d’abord de gestionnaires, à qui nous proposons un suivi annuel.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Inventaire des arbres par résidence, interventions groupées, attestation après chaque passage.' },
        { t: 'Syndics de copropriété', x: 'Chiffrage par arbre, échenillage des espaces communs, compte rendu pour l’assemblée générale.' },
        { t: 'Zones d’activités et industrie', x: 'Arbres de parkings et d’abords de sites : calendrier annuel, colliers et phéromones.' },
        { t: 'Établissements privés', x: 'Crèches, écoles, centres de loisirs : visite en décembre, enfants absents.' },
      ],
    },
    prevention: {
      titre: 'Limiter le retour des chenilles processionnaires à Poissy après notre traitement',
      items: [
        { t: 'Inspecter en décembre', x: 'Les poches du pin sont visibles : comptez-les et envoyez-nous une photo.' },
        { t: 'Cercler avant la descente', x: 'Un collier en fin d’hiver arrête les files issues des nids inaccessibles.' },
        { t: 'Piéger en été', x: 'Les phéromones réduisent les accouplements, donc les nids à venir.' },
        { t: 'Accueillir les mésanges', x: 'Un nichoir posé à l’automne attire ces mangeuses de chenilles âgées.' },
        { t: 'Planter avec discernement', x: 'Près d’une aire de jeux, demandez conseil avant de choisir un pin.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Poissy (78300) : nous intervenons 7j/7',
      paras: [
        'Chenilles massées contre la clôture d’une école, nid suspendu au-dessus d’un hall, chien qui a léché une colonne : voilà des **urgences**. Pour la personne ou l’animal touché, les secours (15, 112) ou le vétérinaire d’abord.',
        'Pour l’arbre, un message WhatsApp ou un appel au **07 68 07 72 19**. Notre **exterminateur de chenilles processionnaires** prend la route de Poissy, perche et protections dans le camion, et notre **société de lutte contre les chenilles processionnaires** vous aura donné le prix auparavant.',
      ],
    },
    mairieNote: 'Arbre de rue, de square, de parc ou d’école publique : à Poissy, le nid se déclare à la **mairie**, qui veille au respect des règles locales. Un dispositif national de signalement existe aussi, indique l’ARS.',
  },
}
export default fiche
