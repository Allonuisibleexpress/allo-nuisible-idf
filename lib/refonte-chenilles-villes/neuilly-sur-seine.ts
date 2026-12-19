// Chenilles processionnaires à Neuilly-sur-Seine : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (92200 : 59 538 habitants, 3,72 km², 16 017 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/neuilly-sur-seine.txt (extrait Wikipédia : bordée à l’est et au sud par Paris, portes de
// Villiers, des Ternes, Maillot et bois de Boulogne, à l’ouest par la Seine face à Courbevoie et Puteaux, au nord par
// Levallois-Perret ; grande partie de l’île de la Jatte et île du Pont ; avenue Charles-de-Gaulle (RN 13) et projet des Allées de
// Neuilly, dix hectares de contre-allées sur plus de deux kilomètres ; boulevard Bineau (RD 908) ; quais (RD 1) ; métro 1, T3b,
// RER C et E ; quatre grands quartiers Insee et onze quartiers de la mairie ; pas de véritable centre-ville ; avenues à larges
// trottoirs plantés d’arbres, trottoirs de l’avenue du Roule végétalisés ; 6,8 % de logements sociaux en 2023 ; folie
// Saint-James, domaine planté d’arbres en 1777, lycée construit dans le parc dans les années 1950 ; ancien château de Madrid en
// bordure de la forêt de Rouvray, dont le bois de Boulogne est la partie subsistante ; bac de 1140 et ponts successifs ;
// Villiers-la-Garenne), OpenStreetMap via infos.py (parc de la Folie Saint-James, square Daniel-Rops, square Alfred-Sisley),
// IGN BD Forêt V2 (0 ha ; aucune forêt de pins dans le 92 : faits-chenilles.md, section 0), Ville de Paris (pin et chêne dans
// le bois de Boulogne, nichoirs au Pré Catelan et à Bagatelle), photos (parc Saint-James, petit bras de la Seine, île du Pont,
// cèdre du square Daniel-Rops, boulevard Bineau, villa des Tilleuls).
// Écartés : part d’appartements (texte de notre page dératisation, absent de l’extrait), classement des communes aisées, « secteur
// le plus prisé » (palmarès), coût et polémiques des Allées de Neuilly, amendes SRU, personnages historiques, journal et
// association nommés. Communes limitrophes (Paris, Levallois-Perret, Courbevoie, Puteaux) sans page chenilles ; page
// département des Hauts-de-Seine absente : aucun lien. Pas d’arrêté cité.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('92051', 'Neuilly-sur-Seine')
const WIKI_NEUILLY = wiki('Neuilly-sur-Seine', 'limites, île de la Jatte, Allées de Neuilly, quartiers, folie Saint-James, logement social')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Le bois de Boulogne de l’autre côté du boulevard, un cèdre géant dans un square, des berges boisées autour de l’île de la Jatte, des avenues bordées d’arbres jusqu’au pont : à Neuilly-sur-Seine, ville dense mais très plantée, pin et chêne offrent chacun le gîte à leur processionnaire. Sur photo, nous nommons l’espèce ; sur place, nous ôtons les nids en tenue intégrale, puis cerclons les troncs et posons des pièges, insecticide exclu.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Neuilly-sur-Seine (92200) : une ville entre bois et Seine',
    paras: [
      'Neuilly-sur-Seine loge **59 538 habitants** sur **3,72 km²**, soit plus de **16 000 personnes au km²** (Insee). Pourtant la ville respire : Wikipédia lui donne pour limites Paris à l’est et au sud, du côté des portes de Villiers, des Ternes et Maillot puis du **bois de Boulogne**, la **Seine** à l’ouest, face à Courbevoie et Puteaux, et Levallois-Perret au nord. Elle englobe aussi la plus grande partie de l’**île de la Jatte** et la pointe de l’île de Puteaux qu’on appelle **île du Pont**.',
      'Ces contours comptent pour qui surveille les chenilles. Côté parisien, la mairie de la capitale recense l’espèce du pin dans le bois de Boulogne, et ne connaît celle du chêne que dans deux massifs : Boulogne et Vincennes. Neuilly vit donc à la lisière d’un massif où les deux espèces sont installées. Côté ville, les nids du pin se cachent dans les cèdres de squares, les conifères de jardins privés et les arbres de résidences ; ceux du chêne, sur les grands chênes des parcs et des propriétés.',
      'Depuis **Saint-Maurice**, notre **société de lutte contre les chenilles processionnaires** traite ces arbres à la demande des propriétaires et des syndics. Le point de départ : une photo. On y lit l’espèce, la hauteur, le nombre de nids, d’où découlent la date et le prix du traitement, à partir de **89 € TTC** si le nid se laisse atteindre ([présentation du service chenilles](/services/chenilles-processionnaires)). Les mêmes jardins accueillent parfois d’autres visiteurs : consultez nos pages [destruction de nid de guêpes à Neuilly-sur-Seine](/destruction-nid-guepes/neuilly-sur-seine) et [nid de frelons à Neuilly-sur-Seine](/destruction-nid-frelon/neuilly-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '16 017 hab/km²', texte: 'la densité de Neuilly-sur-Seine (Insee). Dans une ville aussi serrée, un seul arbre porteur de nids concerne vite une cour d’immeuble, une école, un trottoir passant.', source: GEO },
    { valeur: '0 ha', texte: 'de pinède dans l’inventaire forestier de l’IGN pour Neuilly, pas plus qu’ailleurs dans les Hauts-de-Seine. Ici, la chenille du pin s’installe dans des conifères plantés un par un : squares, jardins, cours de résidence.', source: IGN_BDFORET },
    { valeur: '10 ha', texte: 'de contre-allées concernées par le projet des Allées de Neuilly, sur plus de deux kilomètres entre la porte Maillot et La Défense, d’après Wikipédia. De longues promenades plantées, à garder à l’œil au printemps.', source: WIKI_NEUILLY },
    { valeur: '2 espèces', texte: 'installées dans le bois de Boulogne d’après la Ville de Paris, celle du pin comme celle du chêne. Les rues de Neuilly qui longent le bois en sont les plus proches voisines.', source: PARIS_CHENILLES },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Neuilly-sur-Seine : cinq lieux à inspecter, de Saint-James à l’île du Pont',
    intro: 'Wikipédia le note : Neuilly n’a pas vraiment de centre, mais des quartiers bien distincts, de la place du Marché-Sablonville à Bagatelle-Saint-James, du quartier du Pont à l’île de la Jatte. L’Insee en compte quatre grands, la mairie onze. Pour une colonie de chenilles, ce découpage pèse peu face à deux questions : l’arbre est-il exposé, et qui passe dessous ?',
    zones: [
      {
        nom: 'Saint-James, Bagatelle et la bordure du bois de Boulogne',
        texte: 'Le grand quartier **Saint-James-Madrid** doit son nom à deux domaines disparus ou transformés. En 1777, un trésorier de la marine fit aménager la **folie Saint-James**, un domaine planté d’arbres et d’essences recherchées ; un lycée y a été bâti dans les années 1950. Le château de Madrid, démoli en 1793, s’élevait en bordure de la forêt de Rouvray, dont le **bois de Boulogne** est le reste. Ici, les jardins approchent le bois : chênes d’avril à juillet, conifères en hiver.',
        photo: photoVille('neuilly-sur-seine', 'allee-parc-saint-james.jpg', 'Une allée de gravier sinueuse, une pelouse couverte de feuilles mortes et de jeunes arbres dans le parc de la Folie Saint-James à Neuilly-sur-Seine', 'Une **allée du parc de la Folie Saint-James** à l’automne : les grands arbres d’agrément d’un tel domaine se surveillent du sol, jumelles en main.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_de_la_Folie_Saint-James,_Neuilly-sur-Seine_2.jpg'),
      },
      {
        nom: 'L’île de la Jatte et ses berges boisées',
        texte: 'L’**île de la Jatte**, dont Neuilly possède la plus grande part, était autrefois industrielle ; Wikipédia la décrit aujourd’hui comme un secteur résidentiel où des commerces se sont développés dans les années 2010. Ses rives sont boisées. Sur une île, rien ne freine le vent, qui promène loin sur les berges les soies arrachées aux toiles du chêne. Les jardins de résidences, eux, se regardent comme partout, conifère par conifère.',
        photo: photoVille('neuilly-sur-seine', 'petit-bras-seine.jpg', 'Le petit bras de la Seine à Neuilly-sur-Seine, la rive boisée de l’île de la Jatte à gauche et un mur de quai à droite', 'Le **petit bras de la Seine** et la rive boisée de l’île de la Jatte : au-dessus de l’eau, les soies du chêne filent sans obstacle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Petit_Bras_Fleuve_Seine_-_Neuilly-sur-Seine_(FR92)_-_2023-07-01_-_1.jpg'),
      },
      {
        nom: 'Le quartier du Pont, l’île du Pont et l’avenue Charles-de-Gaulle',
        texte: 'Neuilly est née d’un passage sur la Seine : un bac dès 1140, un pont de bois en 1609, un pont de pierre en 1772, l’ouvrage métallique actuel en 1942. Au pied du pont, l’**île du Pont** garde ses arbres et ses berges. L’**avenue Charles-de-Gaulle**, qui prolonge les Champs-Élysées vers La Défense, a été repensée avec le projet des **Allées de Neuilly**, engagé en 2019 : des contre-allées converties en lieux de promenade. Sous ces alignements, les arbres méritent un regard chaque printemps.',
        photo: photoVille('neuilly-sur-seine', 'ile-du-pont.jpg', 'Arbres et berges de l’île du Pont à Neuilly-sur-Seine', 'Les **arbres de l’île du Pont** : un îlot boisé face aux tours de La Défense, à inspecter avant les beaux jours.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_du_Pont,_Neuilly-sur-Seine_2-1.jpg'),
      },
      {
        nom: 'Les squares de quartier : Daniel-Rops, Alfred-Sisley, square du Château',
        texte: 'OpenStreetMap recense le **square Daniel-Rops** et le **square Alfred-Sisley** ; une photo montre aussi les massifs du **square du Château**. Au square Daniel-Rops, un **grand cèdre** domine bancs et cabane de jeux, devant un immeuble à balcons. Or la processionnaire du pin, si elle préfère les pins noirs, pond aussi en dernier recours sur les cèdres. Un tel arbre, au-dessus d’une aire de jeux, appelle une inspection chaque hiver et, au premier nid, un traitement commandé par son gestionnaire.',
        photo: photoVille('neuilly-sur-seine', 'cedre-square-daniel-rops.jpg', 'Un grand cèdre, des bancs verts et une cabane de jeux au square Daniel-Rops à Neuilly-sur-Seine, devant un immeuble à balcons', 'Le **cèdre du square Daniel-Rops** au-dessus de la cabane de jeux : un conifère de ce gabarit se vérifie en décembre, quand les nids d’hiver se voient.', 'Thomon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Daniel-Rops.jpg'),
      },
      {
        nom: 'Le boulevard Bineau, les avenues plantées et les voies privées',
        texte: 'Wikipédia souligne que les avenues de Neuilly sont bordées de **larges trottoirs plantés d’arbres** ; sur l’**avenue du Roule**, les trottoirs ont même été végétalisés entre 2010 et 2014. Le **boulevard Bineau**, de la porte de Champerret à l’île de la Jatte, aligne immeubles et arbres. Ajoutez les voies privées arborées, comme la **villa des Tilleuls**, et les jardins de maisons : la ville forme un maillage d’arbres isolés, exactement ce que repèrent les femelles du pin en été.',
        photo: photoVille('neuilly-sur-seine', 'boulevard-bineau.jpg', 'Immeubles et arbres du boulevard Bineau à Neuilly-sur-Seine', 'Le **boulevard Bineau**, ses immeubles et ses arbres : sous un alignement, un nid de chêne concerne tous les passants du trottoir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Bineau_-_Neuilly-sur-Seine_(FR92)_-_2023-04-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Neuilly-sur-Seine : quatre photos pour ne plus confondre les chenilles processionnaires',
    intro: 'Les deux processionnaires d’Île-de-France vivent à deux pas de Neuilly, dans le bois de Boulogne. Leurs arbres, leurs saisons et leur traitement diffèrent : aiguilles ou feuilles, c’est le premier indice. Pour lever le doute, essayez notre [page d’identification des nuisibles](/identifier-nuisible).',
    items: [
      {
        nom: 'Le cortège du pin, tête contre queue sur le sol',
        texte: 'De quelques millimètres jusqu’à **40 mm**, brune et piquetée de rouge, couverte de poils : c’est le portrait qu’en dresse l’ARS. Au printemps, la colonie quitte l’arbre en file et cherche un sol meuble et chaud pour s’y enfouir ; dans la capitale voisine, on en voit jusqu’aux derniers jours d’avril, voire début mai. Ni coup de balai ni coup de pied : chaque contact libère des poils.',
        photo: { ...PH_PROCESSION, legende: 'Le **cortège de la processionnaire du pin** : à Neuilly, on le rencontre vers mars sur une allée de square ou au pied d’un conifère de résidence.' },
      },
      {
        nom: 'Le nid d’hiver, boule soyeuse sur un conifère',
        texte: 'Aux premières gelées, la colonie construit son gîte pour l’hiver, orienté vers la lumière. L’ARS en décrit l’aspect : un amas de soie blanche **au bout des branches**, sur les pins noir, sylvestre ou maritime, parfois sur un cèdre. Pour les forestiers du ministère, c’est un capteur de chaleur. Inhabité, le nid conserve son pouvoir urticant.',
        photo: { ...PH_NID_PIN, legende: 'Une **boule soyeuse sur un conifère** : dans un square ou une cour d’immeuble de Neuilly, elle se repère depuis les fenêtres des étages.' },
      },
      {
        nom: 'La colonie du chêne, regroupée contre l’écorce',
        texte: 'Teinte jaunâtre, trait sombre le long du dos, **50 mm** au plus selon l’ARS. Elle ne s’attaque qu’aux chênes et tisse ses nids à même le tronc ou sur les grosses branches ; un seul abrite des **centaines** de chenilles, selon Wikipédia. Elle se change en chrysalide sur place, en juin ; l’adulte s’envole en juillet. Notre [dossier sur la processionnaire du chêne](/blog/chenille-processionnaire-du-chene) détaille ce cycle.',
        photo: { ...PH_CHENE_NID, legende: 'Une **colonie du chêne contre l’écorce** : d’avril à juillet, ce motif se cherche sur les grands chênes des jardins voisins du bois de Boulogne.' },
      },
      {
        nom: 'La montée en rangs serrés sur un tronc de chêne',
        texte: 'Dans les espaces parisiens, les premières processions du chêne apparaissent entre mai et mi-juillet, rarement au sol : selon la Ville de Paris, c’est le vent, avec les nids eux-mêmes, qui fait le danger. Ces chenilles ne s’enterrent pas, la transformation a lieu dans la soie. Poils emportés par la brise, nids parfois bas : c’est sous l’arbre que l’on s’expose.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **montée en rangs serrés sur un chêne** : près du bois de Boulogne, on ne s’installe pas sous l’arbre qui la porte.' },
      },
    ],
  },
  local: {
    titre: 'Bois de Boulogne, écoles, chiens : vivre avec les chenilles processionnaires à Neuilly-sur-Seine',
    paras: [
      'Deux fenêtres de risque selon l’ARS : les pins de **janvier à mai**, les chênes d’**avril à juillet** ; « de janvier à juillet, restons vigilants », résume son dépliant. À Neuilly, cela donne un hiver consacré aux cèdres et aux conifères des squares et des jardins, puis un printemps tourné vers les chênes des parcs et des propriétés. Entre la fin juin et la mi-août, les papillons du pin s’accouplent et pondent, préparant les nids de novembre ; c’est pourquoi notre traitement ne s’arrête pas au retrait des nids, mais prévoit colliers avant la descente et pièges à phéromones l’été.',
      'Écoles, crèches et lycées ont leurs arbres, jusqu’au lycée construit dans les années 1950 au cœur du parc de la Folie Saint-James. Interrogé au Sénat, le ministère de la Santé a donné deux exemples de lieux où l’on peut rendre obligatoire l’enlèvement des nids face à un impact sanitaire manifeste : la **cour d’école** et le **parc municipal**. Chaque établissement dépend de son propriétaire pour ses arbres. Consigne aux élèves : on observe de loin, on ne ramasse ni chenille ni morceau de soie.',
      'Côté bois de Boulogne, les promeneurs de chiens sont légion. Selon l’ARS, un chien, un chat ou un cheval qui touche ces chenilles peut voir sa **langue** et ses muqueuses gravement atteintes, parfois nécrosées. L’animal qui bave, enfle ou respire mal se prend avec des gants, sans frotter, direction la clinique vétérinaire. Pour un conseil, deux numéros antipoison animaliers fonctionnent chaque jour de 8 h 30 à minuit : **04 78 87 10 40**, **02 40 68 77 40**.',
      'Les pullulations ne sont pas régulières. Le pin connaît des flambées d’un à trois ans, séparées de cinq à huit années tranquilles ; celles du chêne peuvent durer quatre ou cinq ans d’affilée. Un arbre épargné cette année peut porter des nids l’an prochain, d’autant qu’une femelle du pin parcourt quelques kilomètres pour trouver où pondre. La vigilance se renouvelle chaque saison, square après square, et le traitement suit le premier nid repéré.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Neuilly-sur-Seine (92200) : comment se déroule notre intervention',
    etapes: [
      { t: 'Le cliché et l’évaluation', x: 'Un cliché pris depuis une fenêtre ou le trottoir, transmis par WhatsApp, et nous savons à quelle espèce nous avons affaire, combien de nids traiter et par où passer. Le prix tombe avant le déplacement : **89 € TTC** quand on atteint le nid sans peine, **149 € TTC** quand il faut la perche télescopique, **sur devis** pour une nacelle, un parc de copropriété ou plusieurs arbres.' },
      { t: 'La coupe et la destruction des nids', x: 'Protégé des pieds à la tête (combinaison, gants, masque, lunettes), le technicien détache chaque nid et le détruit sur place, sans que la moindre soie retombe dans la cour. Le pin s’échenille l’hiver, pendant que les chenilles dorment au nid ; le chêne, entre le printemps et l’été.' },
      { t: 'La pose d’écopièges et de phéromones', x: 'Quand la perche ne suffit pas, un **écopiège** ceinture le tronc et cueille la colonie à la descente. L’été venu, des **pièges à phéromones** détournent les papillons mâles et freinent la reproduction.' },
      { t: 'Le suivi, l’attestation et la garantie', x: 'Nous laissons un planning pour la saison prochaine et des conseils sur les **nichoirs à mésanges** ou les arbres à planter. Notre traitement est garanti **un an**, et le syndic, le gérant ou le bailleur reçoit sur demande une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Neuilly-sur-Seine (92200) : cinq cas neuilléens',
    cas: [
      { t: 'Des boules blanches dans le cèdre d’une cour d’immeuble', x: 'Janvier, le syndic reçoit la photo d’un copropriétaire. Notre exterminateur confirme la processionnaire du pin, compte les nids, et les retire à la perche si la hauteur le permet ; au-delà, une nacelle se chiffre sur devis. Un collier sur le tronc complète, avec attestation pour l’assemblée.' },
      { t: 'Un chêne de jardin couvert de soie en mai, près du bois', x: 'Dans un jardin de Saint-James, des toiles plaquées contre le tronc. C’est un chêne privé : son propriétaire commande le traitement, que nous réalisons en tenue intégrale. Si les nids sont sur un arbre du bois de Boulogne, de l’autre côté de la limite communale, on signale sans intervenir.' },
      { t: 'Une colonne qui longe un muret de la villa des Tilleuls', x: 'Mars, direction une plate-bande. On rentre enfants et animaux, on photographie de loin, on ne balaie pas. L’**élimination des nids** se fait sur l’arbre d’où elle est descendue, et un collier est posé pour l’hiver suivant.' },
      { t: 'Un chien revenu du bois, la gueule qui bave', x: 'C’est une **urgence** vétérinaire, avant toute chose : gants, aucun frottement, vétérinaire tout de suite. Nous ne sommes utiles qu’ensuite, si la colonie vient de votre propre jardin.' },
      { t: 'Un nid vide oublié dans un pin d’une résidence de l’île de la Jatte', x: 'Desséché, grisâtre, il paraît sans intérêt. Erreur : d’après l’ARS, ses soies piquent encore des années après le départ des chenilles. Nous l’enlevons dans la même tenue que pour un nid habité, avec la même rigueur.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Neuilly-sur-Seine : préfet, maire, propriétaire ou syndic, à qui revient la charge ?',
    paras: [
      'En 2022, ces chenilles ont changé de statut. Le **décret n° 2022-686 du 25 avril 2022** les a inscrites, toutes deux, à l’article D. 1338-1 du code de la santé publique, qui énumère les espèces dont la prolifération menace notre santé. Depuis, c’est au **préfet** de prescrire par arrêté prévention et lutte dans chaque département touché (article R. 1338-4), et au **maire** de veiller à leur respect dans sa commune (article R. 1338-8). L’ARS insiste : on réduit un risque, on ne cherche pas à éliminer une espèce indigène.',
      'À Neuilly, les arbres de voirie, de squares municipaux et d’écoles publiques relèvent de la commune. Le bois de Boulogne, lui, se trouve sur le territoire de Paris, hors de la commune : un nid qui y est repéré se signale, sans intervention de votre part. Pour les arbres privés (jardins, cours d’immeubles, voies privées), l’ARS oriente vers une entreprise spécialisée ou un professionnel qualifié, et c’est le propriétaire qui commande le traitement.',
      'Dans un immeuble en copropriété, les arbres des parties communes dépendent du **syndic** ; dans un logement social (**6,8 %** du parc en 2023 d’après Wikipédia), du bailleur. Le locataire prévient son gestionnaire par écrit, photo datée. Aucun arrêté propre à Neuilly n’est cité ici faute de source : renseignez-vous auprès de la mairie.',
    ],
  },
  faq: [
    { q: 'Neuilly-sur-Seine : quel tarif pour enlever un nid de chenilles processionnaires ?', a: 'Un nid bas se traite pour **89 € TTC**, un nid haut que seule la perche télescopique atteint pour **149 € TTC**. Grand cèdre à la nacelle, arbres multiples, parc de résidence : nous chiffrons gratuitement, avant de venir ([grille tarifaire chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'J’habite près du bois de Boulogne, côté Saint-James : mon jardin est-il plus exposé ?', a: 'Sans doute : les deux espèces vivent dans le bois tout proche, et celle du pin affectionne bordures et arbres solitaires. Regardez vos conifères en décembre et l’écorce de vos chênes à partir d’avril, et appelez-nous dès le premier nid.' },
    { q: 'Un nid dans le bois de Boulogne : à qui le signaler ?', a: 'Ce n’est ni à vous ni à Neuilly : le bois est situé sur le territoire de Paris. Photographiez l’arbre et faites remonter l’information ; la mairie de Neuilly saura vous orienter. L’ARS mentionne aussi un dispositif de déclaration national.' },
    { q: 'Le grand cèdre du square Daniel-Rops peut-il porter des chenilles processionnaires ?', a: 'C’est possible : faute de pin noir, maritime, sylvestre ou d’Alep, la femelle se rabat sur un cèdre. Un square relève de son gestionnaire ; si vous voyez une boule soyeuse sur l’arbre, signalez-la à la mairie plutôt que de vous en approcher.' },
    { q: 'Notre copropriété du boulevard Bineau a un pin dans sa cour : qui décide du traitement ?', a: 'Le **syndic**, puisque l’arbre est en partie commune. Un copropriétaire ou un locataire lui envoie une photo datée ; nous établissons un devis arbre par arbre et remettons une attestation après l’intervention.' },
    { q: 'Les berges de l’île de la Jatte sont-elles concernées au printemps ?', a: 'Comme toute rive boisée. Entre avril et juillet, ce sont les nids de chêne qui posent problème, dont les soies peuvent parcourir, d’après Wikipédia, plusieurs dizaines à centaines de mètres dans l’air. Évitez de pique-niquer sous un arbre qui porte des toiles soyeuses.' },
    { q: 'Les nouvelles promenades des Allées de Neuilly sont plantées : faut-il s’inquiéter ?', a: 'Pas plus qu’ailleurs, mais des contre-allées transformées en promenade attirent du monde sous les arbres. Si vous remarquez un nid sur un arbre de l’espace public, prévenez la mairie : c’est elle qui fait traiter le domaine communal.' },
    { q: 'Mon fils est au lycée de la Folie-Saint-James, dans le parc : qui surveille les arbres ?', a: 'Le propriétaire de l’établissement et le gestionnaire du parc. Une cour d’établissement scolaire fait partie des lieux où l’enlèvement des nids peut être imposé, selon le ministère de la Santé. Si un élève remarque un nid, il prévient la vie scolaire, sans s’approcher.' },
    { q: 'Pas de pinède à Neuilly selon l’IGN : la chenille du pin peut-elle s’y installer ?', a: 'Oui, potentiellement. La BD Forêt ne compte pas les arbres isolés : cèdres de squares, pins de jardins, conifères de cours. Or ces sujets solitaires sont justement ceux que choisissent les femelles, qui peuvent parcourir quelques kilomètres pour pondre.' },
    { q: 'Un nid sur un arbre d’alignement de l’avenue du Roule : qui appeler ?', a: 'La mairie, car les arbres de voirie relèvent de la commune. Le maire fait appliquer sur son territoire la réglementation sur les processionnaires. Envoyez la photo avec l’adresse exacte, sans tenter de déloger le nid.' },
    { q: 'J’ai un appartement avec terrasse plantée : un pin en bac peut-il attirer les papillons ?', a: 'Tout pin bien exposé peut attirer une femelle en été, surtout s’il se détache sur un fond clair. La surveillance est la même : regard sur les extrémités des branches en hiver, traitement dès la première boule soyeuse.' },
    { q: 'Existe-t-il un arrêté municipal sur les chenilles à Neuilly-sur-Seine ?', a: 'Nous n’avons pas de source publiée sur un tel texte. Les règles viennent de la préfecture et sont appliquées par le maire. Pour connaître une éventuelle règle locale, interrogez directement la mairie.' },
    { q: 'Puis-je tailler moi-même la branche qui porte le nid ?', a: 'C’est déconseillé : couper une branche secoue le nid et libère des poils, même s’il paraît vide. Les forestiers du ministère de l’Agriculture conseillent de se protéger des soies pour toute destruction manuelle ; nos techniciens interviennent en combinaison, masque, gants et lunettes.' },
    { q: 'Pourquoi le pin ne meurt-il pas, alors qu’il est dévoré ?', a: 'D’après la fiche forestière du ministère, un pin entièrement dénudé survit. Abattre n’est donc pas la réponse : ce sont les nids, pas l’arbre, qui exposent les riverains.' },
    { q: 'Les nids du chêne se retirent-ils en même temps que ceux du pin ?', a: 'Non, leurs calendriers diffèrent : hiver pour le pin, avant que la colonie ne quitte l’arbre ; printemps et été pour le chêne. Dans ses espaces ouverts au public, Paris détruit les toiles du chêne à la fin du printemps ou au début de l’été.' },
    { q: 'Un produit pulvérisé ne serait-il pas plus simple ?', a: 'Le Bacillus thuringiensis, pulvérisé sur les jeunes chenilles avant les processions, est un produit phytosanitaire ; il ne fait pas partie de notre traitement, qui reste mécanique, sans insecticide, par retrait des nids, écopièges, phéromones et nichoirs.' },
    { q: 'Des nichoirs à mésanges ont-ils un sens dans une ville aussi dense ?', a: 'Oui, en complément. Juste à côté, au Pré Catelan et à Bagatelle, deux jardins du bois de Boulogne, la Ville de Paris a posé des nichoirs ; elle estime à **500** le nombre de chenilles qu’une mésange peut dévorer en un jour. Ces oiseaux ne remplacent pas le retrait des nids.' },
    { q: 'Quels numéros garder si un enfant a été touché par des poils ?', a: 'Si l’enfant respire mal ou fait une réaction allergique sévère : **15** ou **112** (**114** pour les personnes sourdes et malentendantes). Rougeurs, œil qui pleure : médecin, ou centre antipoison au **01 40 05 48 48**. Puis douche, shampoing, et linge passé à plus de 60 °C.' },
    { q: 'Et dans les villes autour de Neuilly-sur-Seine ?', a: 'Nous y venons aussi. Neuilly touche Paris et Levallois-Perret, et regarde Courbevoie et Puteaux par-dessus la Seine ; ces communes n’ont pas encore de page chenilles dédiée, mais nous y intervenons.' },
    { q: 'Venez-vous en urgence à Neuilly-sur-Seine le week-end ?', a: 'Samedi, dimanche, soirée : nous répondons 7j/7. Un toboggan sous un nid, des chenilles en cortège dans une cour de récréation, voilà une **urgence**. Envoyez votre photo sur WhatsApp ou téléphonez au 07 68 07 72 19, et le montant vous est donné avant notre arrivée.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_NEUILLY,
    IGN_BDFORET,
    PARIS_CHENILLES,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    SANTE_FR,
    ARS_ARA,
    SENAT_DECRET,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Neuilly-sur-Seine (92200) : l’essentiel en 7 points',
      points: [
        '**Deux espèces voisines** : le pin et le chêne sont présents dans le bois de Boulogne (Ville de Paris).',
        '**Calendrier ARS** : de janvier à juillet, pins d’abord, chênes ensuite.',
        '**Arbres à surveiller** : cèdres de squares, conifères de cours, chênes de jardins proches du bois, alignements.',
        '**Tarif** : 89 € TTC le nid bas, 149 € TTC le nid haut, devis pour les chantiers plus lourds ([détail des prix](/tarifs/chenilles-processionnaires)).',
        '**Sans insecticide** : échenillage, colliers, pièges à phéromones, mésanges.',
        '**Responsabilités** : la commune pour la voirie et les squares, le syndic pour les parties communes, le propriétaire pour son jardin.',
        '**Traitement garanti un an**, attestation remise au syndic, équipe mobile 7j/7 au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Mesures, périodes de risque, durée de vie des poils, réflexes à avoir : nos sources (agences régionales de santé, ministère de l’Agriculture, Ville de Paris, IGN) sont listées sous la FAQ. Pour comprendre tout le cycle, lisez [la processionnaire du pin, de l’œuf au papillon](/blog/chenille-processionnaire-du-pin).',
    interventionNote: 'Notre vidéo de référence a été tournée à Versailles : un pin puis des cèdres débarrassés de leurs nids depuis le sol, à la perche télescopique, sans nacelle. Les cèdres des cours neuilléennes se traitent de la même manière.',
    methodes: {
      titre: 'Chenilles processionnaires à Neuilly-sur-Seine : nos outils, de la perche aux nichoirs',
      intro: 'Un cèdre de cour d’immeuble, un chêne de jardin à Saint-James, un pin en bac sur une terrasse : à Neuilly, le traitement s’adapte à l’arbre, à l’espèce et à l’accès, parfois étroit entre deux immeubles.',
      items: [
        { t: 'Le retrait des nids', x: 'Perche télescopique en main, nous tranchons le support du nid et le détruisons dans la foulée. Le pin se traite l’hiver, idéalement au matin d’une nuit froide ; le chêne, lorsque mai cède la place à juin ([retirer un nid de chêne du tronc](/blog/nid-processionnaire-du-chene-retrait-manuel)).' },
        { t: 'L’écopiège', x: 'Ce collier enserre le fût et récupère la colonie qui cherche la terre. Il sert sur les conifères dont un nid reste hors de portée, et se pose avant la fin de l’hiver.' },
        { t: 'Les pièges à phéromones', x: 'Accrochés en juillet, ils trompent les mâles ; moins de femelles fécondées signifie moins de nids en novembre.' },
        { t: 'Les nichoirs à mésanges', x: 'Ils accueillent des oiseaux friands de chenilles âgées. Des gîtes à chauves-souris complètent, contre les papillons de nuit.' },
        { t: 'Ce que nous ne faisons pas', x: 'Pas de Bacillus thuringiensis, produit phytosanitaire absent de nos prestations, et jamais un nid abandonné sous l’arbre.' },
      ],
    },
    pourquoi: {
      titre: 'Six atouts de notre société de lutte contre les chenilles processionnaires pour les arbres de Neuilly-sur-Seine',
      items: [
        { t: 'Un devis clair, sur photo', x: 'Nid bas : 89 € TTC. Nid haut : 149 € TTC. Le reste : devis gratuit.' },
        { t: 'Une identification sûre', x: 'Dès la photo, nous savons s’il s’agit du pin ou du chêne, et quand intervenir.' },
        { t: 'Des interventions discrètes', x: 'Cours d’immeubles, jardins privés, voies privées : nous travaillons proprement, sans laisser de poils.' },
        { t: 'Une tenue intégrale', x: 'Masque, lunettes, gants et combinaison, systématiquement.' },
        { t: 'Un plan pour l’hiver prochain', x: 'Colliers, phéromones, nichoirs et dates de surveillance.' },
        { t: 'Une équipe disponible', x: 'Depuis Saint-Maurice, nous rejoignons Neuilly rapidement, 7j/7.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Neuilly-sur-Seine : réflexes à adopter face aux chenilles',
      faire: [
        'Prendre une photo de l’arbre et du nid **depuis une fenêtre** ou à distance.',
        'Éloigner **enfants et chiens** du pied de l’arbre.',
        'Laver **fruits et légumes** cueillis près de l’arbre.',
        'Ne pas faire sécher de **linge** près de l’arbre.',
        'Passer en machine chaude les **habits** portés dessous.',
      ],
      eviter: [
        'Balayer ou **aspirer** une procession dans une cour.',
        'Secouer la **branche** qui porte le nid.',
        'Ramasser une chenille ou un bout de nid, **même sec**.',
        'Porter la main aux **yeux** en revenant du jardin.',
        'Laisser un chien **renifler** les chenilles.',
      ],
      note: 'Pour la prévention au fil des mois, voyez [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Neuilly-sur-Seine, espèce, nombre et hauteur des nids fixent le coût du traitement, et l’accès compte aussi : un cèdre au fond d’une cour fermée ne se traite pas comme un pin de jardin en bord de rue. Le montant est fixé sur photo, avant le déplacement.',
    garantie: {
      titre: 'Nouveaux nids à Neuilly-sur-Seine ? Le fonctionnement de notre garantie',
      paras: [
        'Neuilly touche un bois où les deux espèces vivent : un nouveau nid dans un arbre traité peut venir d’une femelle arrivée de quelques kilomètres. Notre premier travail est de comprendre d’où elle vient.',
        'Douze mois durant, tout nid réapparu dans un arbre traité nous fait revenir, selon les termes du devis.',
      ],
    },
    pros: {
      titre: 'Cours, jardins de résidence, établissements : un traitement des chenilles processionnaires pour les gestionnaires de Neuilly-sur-Seine',
      intro: 'Immeubles à cours plantées, résidences avec jardin, établissements scolaires : à Neuilly, les gestionnaires sont nos premiers interlocuteurs.',
      items: [
        { t: 'Syndics de copropriété', x: 'Liste des arbres communs, chiffrage individuel, échenillage, attestation présentable en assemblée générale.' },
        { t: 'Propriétaires de maisons et de jardins privés', x: 'Intervention discrète, calendrier annuel de surveillance, colliers posés à la bonne date.' },
        { t: 'Écoles privées, crèches et lycées', x: 'Venue planifiée avant janvier ou avril selon l’arbre, quand les élèves sont absents.' },
        { t: 'Bureaux et commerces', x: 'Arbres de cours, terrasses plantées, parkings : écopièges, phéromones et retrait des nids.' },
      ],
    },
    prevention: {
      titre: 'Neuilly-sur-Seine : prévenir le retour des chenilles processionnaires après notre traitement',
      items: [
        { t: 'L’inspection d’hiver', x: 'En décembre et janvier, les nids du pin se voient bien sur les conifères : c’est le moment de nous appeler.' },
        { t: 'Le collier avant mars', x: 'Il intercepte les chenilles des nids restés hors de portée avant qu’elles ne gagnent le sol.' },
        { t: 'Des pièges pendant le vol', x: 'De fin juin à mi-août, ils capturent des mâles et font baisser les pontes.' },
        { t: 'Les nichoirs en automne', x: 'Installés avant le printemps, ils font venir les mésanges jusque dans les cours.' },
        { t: 'Le choix des arbres', x: 'D’après l’ARS, la chenille du pin vit sur les pins et parfois les cèdres, celle du chêne uniquement sur les chênes : à savoir avant de planter près d’une aire de jeux.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Neuilly-sur-Seine (92200) : intervention rapide, 7j/7',
      paras: [
        'Un nid suspendu au-dessus de la cabane d’un square, un cortège qui traverse un préau, un chien qui rentre du bois après avoir flairé des chenilles : on parle alors d’**urgence**. Une personne ou un animal atteint passe avant tout : 15, 112 ou vétérinaire.',
        'Ensuite seulement, l’arbre : une photo par WhatsApp ou un appel au **07 68 07 72 19**. Notre **exterminateur de chenilles processionnaires** prend la route de Saint-Maurice, perche et tenue dans le camion, après vous avoir annoncé le coût du traitement.',
      ],
    },
    mairieNote: 'Arbres de rue, squares municipaux, écoles publiques : à Neuilly-sur-Seine, un nid repéré sur ces arbres remonte à la **mairie**, garante de la réglementation sur son territoire. Le bois de Boulogne étant à Paris, un nid aperçu là se signale également ; l’ARS évoque en outre un dispositif national de déclaration.',
  },
}
export default fiche
