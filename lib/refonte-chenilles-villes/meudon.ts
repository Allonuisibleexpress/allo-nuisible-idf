// Chenilles processionnaires à Meudon : refonte des pages chenilles par ville (19/12/2026).
// Faits sur la ville : geo.api.gouv.fr (92190 : 46 334 habitants, 9,94 km², 4 660 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/meudon.txt (extrait Wikipédia : rive gauche de la Seine, 3 km de la porte de Saint-Cloud ;
// la moitié du territoire couverte par une forêt domaniale ; coteaux et fortes pentes, forêt sur les hauteurs, ville en contrebas ;
// Bas-Meudon (Meudon-sur-Seine) face à l’île Seguin et à l’île Saint-Germain, quais en D7 ; Bellevue et centre à mi-pente ;
// Meudon-la-Forêt isolé sur le plateau de Vélizy-Villacoublay, urbanisé au début des années 1960 sur un plateau céréalier, environ un
// tiers de la population, immeubles de dix étages presque tous, inspiration des plans d’eau et parcs de Versailles ; étangs de
// Meudon, Villebon, Trivaux, Chalais, la Garenne, source de la Coulette aux Moines ; ru d’Arthelon enterré ; RN 118 dans la forêt ;
// route du Pavé des Gardes par Bellevue ; RER C (Meudon - Val Fleury), ligne N (Meudon, Bellevue, viaduc), T2 (Meudon-sur-Seine,
// Brimborion), T6 (Meudon-la-Forêt, Georges Millandy) ; quartiers Centre-Ville, Bellevue, Val-Fleury, Bas-Meudon, Meudon-la-Forêt ;
// panorama du parc de l’Observatoire ; 85,1 % d’appartements, 52,5 % des logements construits entre 1946 et 1970 ; communes
// limitrophes Sèvres, Boulogne-Billancourt, Issy-les-Moulineaux, Clamart, Vélizy-Villacoublay, Chaville), OpenStreetMap via infos.py
// (Forêt domaniale de Meudon, Parc de l’Observatoire, Parc forestier du Tronchet), IGN BD Forêt V2 (0 ha de forêt de pins ; aucune
// forêt de pins dans le 92, bois de chênes : faits-chenilles.md, section 0), photos (allée de platanes de la terrasse, conifères du
// potager du Dauphin).
// Écartés : altitudes 28 m et 179 m et code postal 92360 (texte de notre page dératisation), « point culminant de la petite couronne »
// et « fait rare » (palmarès), personnalités, éco-quartier de la pointe de Trivaux (projet). Aucune commune limitrophe n’a de page
// chenilles ; page département des Hauts-de-Seine absente : aucun lien. Pas d’arrêté cité (ni Rambouillet, ni Fresnes).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('92048', 'Meudon')
const WIKI_MEUDON = wiki('Meudon', 'relief, forêt domaniale, étangs, quartiers, logement, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Une forêt domaniale qui couvre la moitié de la commune, des coteaux en terrasses, des étangs sous les feuillus, un plateau de grandes résidences : à Meudon, la processionnaire du chêne trouve son terrain, et celle du pin s’invite dans les jardins. Nous identifions la chenille, décrochons puis détruisons les nids et posons colliers et pièges : aucun insecticide n’entre dans notre traitement.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Meudon (92190) : une commune à moitié forestière',
    paras: [
      'Meudon rassemble **46 334 habitants** sur **9,94 km²**, soit **4 660 habitants au km²** selon l’Insee. Elle borde la rive gauche de la Seine, à 3 km de la porte de Saint-Cloud. D’après Wikipédia, une **forêt domaniale** recouvre **la moitié** de son territoire : les bois occupent les hauteurs, la ville descend les pentes vers le fleuve. Du Bas-Meudon au plateau de Meudon-la-Forêt, on est rarement loin d’un bois, d’un parc ou d’un étang.',
      'Aucune forêt de pins n’apparaît à Meudon dans l’inventaire BD Forêt de l’IGN, ni nulle part dans les Hauts-de-Seine : les bois du département y sont classés comme bois de chênes. Pour les chenilles, la conséquence est claire : l’espèce du chêne, qui se nourrit exclusivement de ses feuilles et colle ses nids contre l’écorce, dispose ici d’un vaste garde-manger. L’espèce du pin, elle, se cantonne aux pins et aux cèdres plantés çà et là : fond de jardin, pelouse de résidence, rangée d’arbres.',
      'Pour gagner Meudon, notre **société de lutte contre les chenilles processionnaires** part de **Saint-Maurice**. Au premier échange, une question décide de tout : l’arbre porte-t-il des aiguilles ou des feuilles ? Le calendrier et le geste du traitement en découlent. Le retrait d’un nid facile d’accès est facturé **dès 89 € TTC** ([présentation du service](/services/chenilles-processionnaires)). Les mêmes arbres de coteau abritent parfois d’autres hôtes : nous intervenons aussi contre les [guêpes qui nichent dans les haies](/destruction-nid-guepes/meudon) et les [frelons installés dans les branches](/destruction-nid-frelon/meudon).',
    ],
  },
  chiffres: [
    { valeur: '46 334', texte: 'Meudonnais sur 9,94 km² (Insee), répartis du bord de Seine jusqu’au plateau.', source: GEO },
    { valeur: 'La moitié', texte: 'du territoire communal est couverte par une forêt domaniale, indique Wikipédia. Des rues entières de maisons longent ses lisières.', source: WIKI_MEUDON },
    { valeur: '0 ha', texte: 'de pins en peuplement forestier à Meudon selon l’inventaire de l’IGN, qui n’en relève pas non plus dans le reste des Hauts-de-Seine : leurs bois sont des bois de chênes. Les pins meudonnais sont des arbres plantés un par un.', source: IGN_BDFORET },
    { valeur: '4 ou 5 ans', texte: 'de pullulation d’affilée : c’est ce que peut durer une poussée de processionnaire du chêne, d’après Wikipédia. Dans un massif de feuillus, une saison chargée peut donc en précéder d’autres.', source: WIKI_CHENE },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Meudon : forêt, plateau, coteaux, bord de Seine et jardins publics, cinq terrains',
    intro: 'OpenStreetMap nomme à Meudon la forêt domaniale, le parc de l’Observatoire et le parc forestier du Tronchet ; Wikipédia ajoute cinq étangs, de Villebon à Chalais. Entre le fleuve et le plateau, le dénivelé découpe la ville en étages bien distincts. Revue de détail, du haut vers le bas.',
    zones: [
      {
        nom: 'La forêt domaniale et ses étangs',
        texte: 'Sur les hauteurs s’étend la **forêt de Meudon**, traversée par la RN 118 et par la route qui monte vers Meudon-la-Forêt. Les étangs de **Villebon**, de **Trivaux**, de **Meudon**, de **Chalais** et de **la Garenne** en ponctuent les vallons. Dans les Hauts-de-Seine, les bois sont des bois de chênes : c’est le milieu de la processionnaire du chêne. D’avril à juillet, ses nids se cherchent sur les fûts qui bordent routes forestières, allées et rives d’étangs. Dans la forêt, on signale ; on ne décroche pas.',
        photo: photoVille('meudon', 'route-des-bois-plantes.jpg', 'Une large route forestière en terre entre de hauts arbres, barrée de poteaux en bois, dans la forêt de Meudon', 'La **route des Bois-Plantés**, en forêt de Meudon : entre avril et juillet, inspectez l’écorce d’un chêne avant de poser votre sac à son pied.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Bois_Plant%C3%A9s_-_Meudon_(FR92)_-_2023-08-20_-_1.jpg'),
      },
      {
        nom: 'Meudon-la-Forêt, ses résidences et ses plans d’eau',
        texte: 'Bâti au début des années 1960 sur un ancien **plateau céréalier**, Meudon-la-Forêt forme un quartier à part, posé sur le plateau de Vélizy-Villacoublay et desservi par le tramway T6. Ses immeubles sont presque tous hauts de dix étages, et le projet initial prenait modèle sur les étendues d’eau et les parcs de Versailles. Environ un tiers des Meudonnais y vivent. Arbres d’agrément au bord des pelouses, conifères de résidence, lisière forestière toute proche : l’inspection de ces arbres communs revient au **syndic** ou au **bailleur**.',
        photo: photoVille('meudon', 'residence-du-lac.jpg', 'Les immeubles en pierre de la résidence du Lac à Meudon-la-Forêt', 'La **résidence du Lac**, à Meudon-la-Forêt : dans les espaces verts des grands ensembles, l’échenillage est commandé par le gestionnaire, pas par chaque locataire.', 'Jmdigne', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Meudon_La_For%C3%AAt_,_Meudon,_R%C3%A9sidence_du_Lac,_France.jpg'),
      },
      {
        nom: 'Bellevue et les jardins à mi-pente',
        texte: 'À mi-coteau, **Bellevue** regarde la vallée ; la route du **Pavé des Gardes**, vieil axe de Paris à Versailles, la traverse, et la ligne N y dessert une gare. Maisons, villas et jardins en terrasses dominent la Seine. Un pin ou un cèdre planté seul sur une terrasse dégagée, silhouette nette sur le ciel, attire la femelle de la processionnaire du pin en été. Ici, l’accès décide du prix : escaliers, murets et pentes compliquent parfois l’approche de la perche.',
        photo: photoVille('meudon', 'notre-dame-assomption.jpg', 'L’église Notre-Dame-de-l’Assomption dans le quartier de Bellevue à Meudon', 'Bellevue et son **église Notre-Dame-de-l’Assomption** : sur ce coteau, un conifère isolé dans un jardin en terrasse mérite un coup d’œil quand décembre dénude les feuillus.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre_Dame_Assomption_-_Meudon_(FR92)_-_2023-08-26_-_1.jpg'),
      },
      {
        nom: 'Le Bas-Meudon, aujourd’hui Meudon-sur-Seine',
        texte: 'Sur les premières pentes, face à l’**île Seguin** et à l’**île Saint-Germain**, le **Bas-Meudon** accueillait jadis des guinguettes ; les quais portent désormais une départementale à deux fois deux voies et le tramway T2, aux stations Meudon-sur-Seine et Brimborion. Berges plantées et talus bordent le fleuve. Or les soies de la processionnaire du chêne, emportées par l’air, retombent à plusieurs dizaines, voire centaines de mètres de leur nid.',
        photo: photoVille('meudon', 'bas-meudon-tramway.jpg', 'L’ancienne gare du Bas-Meudon devenue station du tramway T2', 'L’**ancienne gare du Bas-Meudon**, aujourd’hui station du T2 : au bord du fleuve, le vent peut rabattre des soies urticantes jusque sur le quai.', 'Poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_du_Bas-Meudon_-_20130821_165724.jpg'),
      },
      {
        nom: 'Les jardins publics : potager du Dauphin, Observatoire et Tronchet',
        texte: 'Le **potager du Dauphin** aligne massifs et haies taillées sous de grands conifères ; le parc de l’**Observatoire** ouvre un panorama sur Paris, et sa terrasse aligne des platanes ; le **parc forestier du Tronchet** mêle chemins de terre et grands arbres. Les platanes ne figurent pas parmi les hôtes cités par l’ARS ; les conifères, en revanche, se regardent de près, car pins et cèdres peuvent porter les nids du pin. Ces lieux publics relèvent de leurs gestionnaires : si vous y voyez un nid, la mairie fera suivre.',
        photo: photoVille('meudon', 'potager-du-dauphin.jpg', 'Une allée en pente entre une haie taillée, des massifs et de grands conifères, vers une demeure blanche et rose, au potager du Dauphin à Meudon', 'Le **potager du Dauphin** et ses grands conifères : en hiver, une sphère blanche accrochée à un rameau signerait la présence de l’espèce du pin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Potager_Dauphin_-_Meudon_(FR92)_-_2023-08-26_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chêne ou pin ? Reconnaître en quatre images les chenilles processionnaires de Meudon',
    intro: 'En Île-de-France, deux espèces de processionnaires urticantes se répartissent les arbres : le pin et le cèdre d’un côté, le chêne de l’autre. À Meudon, la seconde dispose de la forêt entière, la première des jardins. Un doute ? Notre [guide pour identifier un nuisible](/identifier-nuisible) vous oriente.',
    items: [
      {
        nom: 'Une ligne brune sur le sol : l’espèce du pin',
        texte: 'Teinte brunâtre semée de taches rougeâtres, taille de quelques millimètres à **40 mm**, pilosité dense : voilà le signalement donné par l’agence régionale de santé. Au printemps, la colonie quitte le conifère en une seule ligne et cherche une terre ensoleillée et meuble pour s’y enterrer. Sur une terrasse de Bellevue ou une allée de Meudon-la-Forêt, cette ligne mouvante indique un pin colonisé à proximité.',
        photo: { ...PH_PROCESSION, legende: 'Une **ligne de chenilles du pin** : à Meudon, on la croise au printemps sur une allée de jardin, entre un conifère isolé et une plate-bande.' },
      },
      {
        nom: 'Le nid soyeux à l’extrémité d’un rameau de pin',
        texte: 'Les premiers froids de **novembre** déclenchent la construction du nid d’hiver, tourné vers le soleil au bout d’une branche, véritable « radiateur solaire » selon la fiche des forestiers. Faute de pin noir, de pin maritime ou de pin sylvestre, la femelle se rabat sur le cèdre. Même vidé de ses occupantes, ce nid conserve des soies urticantes.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid soyeux au bout d’un rameau de pin** : dans un jardin meudonnais, il se repère le mieux quand les chênes voisins ont perdu leurs feuilles.' },
      },
      {
        nom: 'Les chenilles du chêne massées sur leur nid',
        texte: 'Longue de **50 mm** au plus, d’un jaune terne avec une bande foncée sur l’échine, précise l’ARS : c’est l’espèce qui compte à Meudon. Elle ne mange que du chêne et installe contre l’écorce des plaques denses qui hébergent chacune des centaines de chenilles. Ses soies, longues d’environ 200 microns, se groupent en touffes que le vent détache.',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne massées sur leur nid** : d’avril à juillet, les chênes de lisière et de parc méritent un examen attentif à Meudon.' },
      },
      {
        nom: 'La procession du chêne à même l’écorce',
        texte: 'Cette espèce reste sur l’arbre : ses files grimpent et redescendent le long du tronc, et c’est à l’abri du nid, au mois de juin, qu’elles deviennent chrysalides, d’après Wikipédia. Le papillon sort le mois suivant et pond en juillet ; l’éclosion attend le printemps. Le risque se concentre dans les nids et dans l’air qui les balaie.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **procession du chêne sur l’écorce** : en forêt de Meudon, ces files restent sur le tronc, mais leurs soies voyagent avec le vent.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Meudon : calendrier, écoliers, promeneurs de la forêt et animaux',
    paras: [
      'L’ARS Île-de-France recommande la vigilance de janvier à juillet : sous les pins jusqu’en mai, sous les chênes à partir d’avril. Sur une commune à moitié boisée de feuillus, le second créneau pèse le plus. **D’avril à juillet**, les chênes de la forêt, des parcs et des jardins de lisière portent leurs nids. **En juin**, les chenilles s’y transforment en chrysalides ; **en juillet**, les papillons pondent. **De novembre à mai**, il reste à surveiller les pins et cèdres isolés des jardins et des résidences. Notre traitement suit ces deux horloges.',
      'Avec **85,1 %** d’appartements (Wikipédia), Meudon vit en grande partie en résidence : cours, pelouses communes, écoles. Interrogé au Sénat, le ministère de la Santé a donné deux exemples d’endroits où un impact sanitaire manifeste peut rendre la destruction obligatoire : une **cour d’école**, un **parc municipal**. Dans un établissement public, la commune intervient ; une école privée ou une crèche passe par un professionnel. Aux enfants, la règle est simple : on regarde une chenille, on ne la touche pas.',
      'Joggeurs, cyclistes et promeneurs de chiens arpentent la forêt et le tour des étangs. Un chien qui lèche ou mord une chenille risque, selon Wikipédia, une lésion de la **langue** pouvant tourner à la **nécrose** ; le frotter empire la situation. Gants, vétérinaire immédiat ; deux centres antipoison vétérinaires prennent le relais tous les jours, numéros plus bas. Entre janvier et juillet, gardez-le attaché aux abords des arbres colonisés.',
      'La réponse ministérielle au Sénat prévoit aussi la **fermeture temporaire** de lieux fortement infestés. Nulle technique n’interdit le retour d’une pullulation, préviennent les forestiers : chez l’espèce du pin, une à trois années de forte présence précèdent cinq à huit années plus tranquilles, et l’espèce du chêne peut se maintenir à haut niveau quatre ou cinq saisons. Une saison calme dans la forêt de Meudon ne dispense donc pas de regarder les troncs l’année suivante.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Meudon (92190) : diagnostic, retrait, colliers, suivi',
    etapes: [
      { t: 'Le cliché et l’estimation', x: 'Photographiez l’arbre en entier, de loin, et transmettez l’image par WhatsApp. Grâce à elle, nous savons quelle espèce occupe l’arbre, combien de nids sont en place et si l’accès, parfois acrobatique sur les coteaux, demandera du matériel. Le tarif du traitement est connu avant toute visite : à partir de **89 € TTC** quand le nid est à portée, **149 € TTC** lorsqu’il faut monter la perche télescopique ; nacelle, copropriété ou groupe d’arbres font l’objet d’un **devis**.' },
      { t: 'L’élimination des nids', x: 'Combinaison, gants, masque et lunettes : notre intervenant décroche les nids un à un et les neutralise sur place, sans laisser une soie s’envoler. Le retrait des nids du pin se fait en hiver, avant la descente ; celui du chêne au printemps et en été, quand les plaques sont formées.' },
      { t: 'Les colliers et les phéromones', x: 'Quand un pin garde des nids hors de portée, nous ceinturons son fût d’un **écopiège** qui piège la colonne à la descente. L’été venu, le traitement se prolonge avec des **pièges à phéromones** : les papillons mâles s’y prennent, et les pontes diminuent.' },
      { t: 'Le suivi et la garantie', x: 'Avant de partir, nous remettons un calendrier pour l’an prochain, avec nos idées de **nichoirs à mésanges** et d’essences à privilégier. Une garantie d’**un an** couvre le **traitement**, et les syndics ou bailleurs du plateau comme du centre reçoivent, s’ils le souhaitent, une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Meudon (92190) : cinq situations types',
    cas: [
      { t: 'Un chêne en fond de jardin, côté forêt', x: 'En mai, des plaques blanchâtres apparaissent sur le tronc d’un chêne qui touche la lisière. Nous retirons et détruisons les nids accessibles, puis indiquons au propriétaire les autres chênes de la parcelle à surveiller jusqu’à juillet. Au-delà de la perche, une nacelle se chiffre sur devis.' },
      { t: 'Un cèdre isolé sur une terrasse de Bellevue', x: 'En janvier, deux boules de soie au sommet. Les chenilles sont encore dans leur abri : c’est le bon moment pour l’**échenillage**. Retrait à la perche, destruction sur place, collier pour le nid que l’outil n’atteint pas. Un nid perché revient à **149 € TTC**.' },
      { t: 'Des nids dans un pin de résidence à Meudon-la-Forêt', x: 'Un habitant prévient le gardien, qui transmet au **syndic** ou au bailleur. Celui-ci commande le traitement des arbres des parties communes ; nous chiffrons chaque sujet touché et remettons une attestation après l’**élimination des nids**.' },
      { t: 'Le chien qui a mâchonné une chenille près d’un étang', x: 'Bave abondante, langue qui gonfle : c’est une **urgence** vétérinaire, sans discussion. Gants, aucun frottement, consultation immédiate. Si l’arbre en cause est en forêt domaniale, prévenez la mairie ; s’il est chez vous, notre **exterminateur** s’en charge ensuite.' },
      { t: 'Un vieux nid sec tombé sur une pelouse', x: 'Sec et gris, il semble éteint ; il ne l’est pas : l’ARS indique que les soies gardent leur effet irritant plusieurs années, même dans un nid vide. Ne le ramassez pas à mains nues, ne le passez pas à la tondeuse. Notre technicien le retire équipé, comme un nid occupé.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Meudon : forêt d’État, arbres communaux, jardins privés, résidences, qui doit agir ?',
    paras: [
      'Un texte national encadre la question : publié le 25 avril 2022, le décret n° 2022-686 inscrit les deux processionnaires sur la liste de l’article D. 1338-1 du code de la santé publique. L’article R. 1338-4 donne au **préfet** le pouvoir de fixer, département par département, ce qu’il faut faire ; l’article R. 1338-8 charge le **maire** d’y veiller localement. Espèces indigènes, rappelle l’ARS : on protège les habitants, on n’éradique pas les insectes.',
      'À Meudon, la forêt domaniale appartient à l’État ; un nid repéré au bord d’une route forestière ou d’un étang se signale à la mairie, qui oriente vers le gestionnaire. Alignements, cours d’écoles publiques et squares municipaux reviennent à la commune et à ses agents formés. Pour un **arbre privé**, l’agence régionale de santé recommande de faire appel à un professionnel : la facture du **traitement** revient alors au propriétaire.',
      'Sur une commune où **85,1 %** des logements sont des appartements, la vie en immeuble est la règle : chaque arbre des espaces partagés relève du **syndic**, ceux des résidences sociales du bailleur. Locataire, adressez une photo datée au gestionnaire. L’ARS rappelle enfin qu’un dispositif national de signalement existe ; pour savoir si un arrêté local encadre les chenilles à Meudon, la mairie reste l’interlocuteur.',
    ],
  },
  faq: [
    { q: 'À combien revient l’enlèvement d’un nid de processionnaires à Meudon ?', a: 'Le traitement d’un nid à portée de main débute **dès 89 € TTC** ; s’il faut la perche télescopique, prévoyez **149 € TTC**. Un grand chêne à la nacelle, une résidence ou plusieurs arbres sur un terrain en pente se chiffrent **sur devis**, gratuit et envoyé avant la visite ([les tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'La moitié de Meudon est boisée : comment se fait-il que l’IGN n’y voie aucune forêt de pins ?', a: 'Ces bois sont des feuillus : l’inventaire de l’IGN classe les bois des Hauts-de-Seine parmi les bois de chênes et n’y relève aucun peuplement de pins. C’est la processionnaire du chêne qui y trouve sa nourriture. Les pins de Meudon sont des arbres isolés, de jardin ou de résidence.' },
    { q: 'Ma maison touche la forêt de Meudon : dois-je m’attendre à des nids ?', a: 'Vous êtes en première ligne. Les chênes de lisière portent leurs nids d’avril à juillet, et les poils du chêne voyagent dans l’air. Faites le tour de vos propres chênes dès avril ; pour les arbres de la forêt elle-même, signalez les nids à la mairie sans y toucher.' },
    { q: 'Peut-on pique-niquer au bord des étangs de Villebon ou de Trivaux au printemps ?', a: 'Oui, à condition de choisir sa place. Évitez de vous installer sous un chêne qui porte des plaques soyeuses sur son tronc, entre avril et juillet. Si vous en repérez une, éloignez enfants et chiens et prévenez la mairie, qui transmettra.' },
    { q: 'J’habite une résidence de Meudon-la-Forêt : qui doit faire retirer les nids du pin de la pelouse ?', a: 'Le **syndic** ou le bailleur, puisque l’arbre se trouve dans les espaces communs. Signalez-le au gardien ou au gestionnaire, photo à l’appui. Après notre traitement, le gestionnaire reçoit une attestation arbre par arbre.' },
    { q: 'Mon jardin en terrasses à Bellevue complique-t-il l’intervention ?', a: 'Il peut la compliquer : escaliers, murets et pentes allongent la mise en place de la perche, et un grand sujet peut exiger une nacelle. C’est pourquoi nous demandons une photo de l’arbre et de son accès avant de fixer le prix.' },
    { q: 'Les platanes de la terrasse de l’Observatoire portent-ils des chenilles processionnaires ?', a: 'Le platane ne figure pas parmi les arbres hôtes que cite l’ARS : la processionnaire du chêne ne vit que sur les chênes, celle du pin sur les pins et parfois les cèdres. En revanche, un chêne ou un conifère voisin peut héberger des nids : si vous en voyez un, prévenez la mairie.' },
    { q: 'Je longe la Seine au Bas-Meudon : suis-je concerné ?', a: 'Indirectement. Sur les berges plantées, ce sont les soies portées par le vent qui posent problème, surtout de mai à juillet sous les chênes. Ne restez pas sous un arbre garni de nids, et douchez-vous en rentrant si vous avez senti des démangeaisons.' },
    { q: 'Le potager du Dauphin a de grands conifères : faut-il s’en méfier ?', a: 'Il faut les regarder. Pins et cèdres peuvent porter les nids d’hiver de la processionnaire du pin, visibles comme des boules blanches au bout des branches. S’il y en a, signalez-les à la mairie et tenez-vous à distance de janvier à mai.' },
    { q: 'Que fait la commune si un nid surplombe une cour d’école publique ?', a: 'C’est un arbre communal : la ville mobilise ses propres équipes. Le ministère de la Santé a d’ailleurs pris la cour d’école comme exemple de lieu où détruire les nids peut devenir obligatoire. Une photo, un mot à la direction, un autre à la mairie.' },
    { q: 'À Meudon, faut-il guetter des processions du chêne sur le sol, comme pour le pin ?', a: 'Rarement. Contrairement à l’espèce du pin, celle du chêne ne s’enterre pas, précise l’ARS Auvergne-Rhône-Alpes : elle se transforme dans le nid. Le danger reste en hauteur, dans les nids et dans l’air, ce qui n’empêche pas des poils de retomber au sol.' },
    { q: 'En combien de temps une réaction apparaît-elle après un passage sous un arbre infesté ?', a: 'Selon Santé.fr, la peau réagit dans les huit heures, les yeux en une à quatre heures. L’ARS Auvergne-Rhône-Alpes décrit une éruption qui peut se déclarer en une à douze heures et durer dix à dix-huit jours. Pour décoller les poils de la peau, elle conseille un ruban adhésif.' },
    { q: 'Un nid vide de l’an dernier est-il encore dangereux ?', a: 'Oui. Plusieurs années après le départ des chenilles, nids et cocons gardent leur pouvoir irritant, rappelle l’ARS Île-de-France. Ne le jetez pas au compost et ne le manipulez pas : faites-le retirer avec la protection adaptée.' },
    { q: 'L’écopiège suffit-il à protéger un pin ?', a: 'Il protège le sol, pas l’arbre. Le collier intercepte les chenilles du pin à la descente, mais les soies déjà présentes dans les nids y restent. Sur un pin accessible, nous combinons retrait des nids en hiver et collier ; sur un pin trop haut, le collier limite la casse.' },
    { q: 'Utilisez-vous un produit contre les jeunes chenilles ?', a: 'Non. Avant les processions, certains appliquent du Bacillus thuringiensis sur les jeunes stades ; ce produit phytosanitaire ne figure pas à notre catalogue. Chez nous, le traitement passe par les mains et la perche : nids retirés, colliers, phéromones, nichoirs.' },
    { q: 'Des nichoirs à mésanges près de la forêt, est-ce une bonne idée ?', a: 'Oui, en complément. D’après la Ville de Paris, chaque mésange peut engloutir jusqu’à 500 chenilles quotidiennement ; Paris a d’ailleurs équipé de nichoirs le Pré Catelan et Bagatelle. Les chauves-souris, elles, chassent les papillons. Ces auxiliaires ne remplacent pas l’échenillage.' },
    { q: 'Quels numéros noter avant le printemps ?', a: 'Détresse respiratoire ou allergie sévère : **15** ou **112** (et **114** si vous êtes sourd ou malentendant). Éruption, conjonctivite : centre antipoison, **01 40 05 48 48**. Chien ou chat exposé : les lignes vétérinaires **04 78 87 10 40** et **02 40 68 77 40** répondent chaque jour, de 8 h 30 jusqu’à minuit.' },
    { q: 'Faut-il couper un chêne dont les nids reviennent chaque année ?', a: 'Pas forcément : l’abattage ne protège pas des chênes voisins, et le retrait régulier des nids, au printemps et en été, réduit le risque sans sacrifier l’arbre. À propos du pin, les forestiers précisent même qu’une défoliation totale ne le tue pas.' },
    { q: 'Intervenez-vous dans les communes voisines de Meudon ?', a: 'Oui. Meudon est limitrophe de Sèvres, de Chaville, de Clamart, d’Issy-les-Moulineaux, de Vélizy-Villacoublay et, de l’autre côté de la Seine, de Boulogne-Billancourt : nous y intervenons dans les mêmes conditions, avec un prix annoncé sur photo.' },
    { q: 'Venez-vous en urgence à Meudon le soir ou le week-end ?', a: 'Oui, tous les jours de la semaine, y compris tard le soir et le dimanche. Une poche suspendue au-dessus des jeux d’une résidence, une procession contre le mur d’une école : ces cas relèvent de l’**urgence**. Écrivez-nous sur WhatsApp, photo jointe, ou composez le 07 68 07 72 19 : le prix est fixé avant que le technicien ne prenne la route.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_MEUDON,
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
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Meudon (92190) : sept points pour une ville sous les chênes',
      points: [
        '**La processionnaire du chêne domine** : les bois des Hauts-de-Seine sont des bois de chênes, d’après l’IGN.',
        '**Saison chêne d’avril à juillet**, saison pin de janvier à mai (ARS Île-de-France).',
        '**Lisières, parcs et étangs** d’abord, puis pins et cèdres isolés des jardins et résidences.',
        '**Prix annoncé sur photo** : nid accessible dès 89 € TTC, nid perché 149 € TTC, devis pour les cas lourds ([tarifs détaillés](/tarifs/chenilles-processionnaires)).',
        '**Retrait des nids, colliers, phéromones, nichoirs** : un traitement sans insecticide.',
        '**Forêt domaniale** : signalement à la mairie. **Arbre privé** : propriétaire, syndic ou bailleur.',
        '**Un an de garantie**, attestation sur demande, équipe joignable 7j/7.',
      ],
    },
    barometre: 'Tailles, calendrier, persistance des poils, délais d’apparition des symptômes : les données citées ici proviennent des agences régionales de santé, de Santé.fr, des forestiers du ministère de l’Agriculture, de la Ville de Paris et de l’IGN (liste complète en pied de page). L’espèce dominante à Meudon est détaillée dans notre article [la chenille processionnaire du chêne](/blog/chenille-processionnaire-du-chene).',
    interventionNote: 'En vidéo, notre intervention de Versailles montre la perche télescopique à l’œuvre, d’abord dans un pin, ensuite dans des cèdres, le tout sans nacelle. Le cas d’un nid de chêne collé à l’écorce est traité dans [notre article sur son retrait à la main](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Chênes, pins, cèdres : nos méthodes de traitement des chenilles processionnaires à Meudon',
      intro: 'Un chêne de lisière, un pin de résidence sur le plateau et un cèdre de terrasse à Bellevue n’appellent pas la même réponse. L’espèce, la saison, la hauteur et l’accès décident de la méthode.',
      items: [
        { t: 'Le retrait des nids du chêne', x: 'Les plaques soyeuses collées au tronc et aux charpentières se retirent entre la fin du printemps et le cœur de l’été, une fois bien formées, puis se détruisent sans dispersion des poils.' },
        { t: 'L’échenillage du pin et du cèdre', x: 'L’hiver, idéalement au matin d’une nuit froide, nous sectionnons les poches en bout de rameau, à bout de bras ou avec la perche, colonie encore à l’intérieur ([traitement et prévention, saison par saison](/blog/chenilles-processionnaires-traitement-prevention)).' },
        { t: 'L’écopiège sur le tronc', x: 'Fixé en fin d’hiver sur un pin dont les nids restent inaccessibles, il bloque les chenilles qui quittent l’arbre pour s’enterrer.' },
        { t: 'Les pièges à phéromones', x: 'Installés en été, ils attirent les papillons mâles. Moins d’accouplements, moins d’œufs sur les rameaux.' },
        { t: 'Ce que nous laissons de côté', x: 'Aucun traitement au Bacillus thuringiensis, produit phytosanitaire que nous ne proposons pas. Aucun nid abandonné dans l’herbe ou mêlé aux déchets verts.' },
      ],
    },
    pourquoi: {
      titre: 'Meudonnais : six atouts de notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Une estimation sur photo', x: 'Le prix arrive avant nous : à partir de 89 € TTC pour un nid simple, 149 € TTC à la perche, devis gratuit sinon.' },
        { t: 'L’espèce avant le geste', x: 'Chêne ou pin : la période et l’outil diffèrent, et nous le précisons d’emblée.' },
        { t: 'Des nids détruits proprement', x: 'Aucun poil semé sur la pelouse, la terrasse ou le parking de la résidence.' },
        { t: 'Des équipes protégées', x: 'Nos techniciens enfilent combinaison, gants, masque et lunettes avant de toucher un nid.' },
        { t: 'Un accompagnement annuel', x: 'Calendrier, colliers, pièges et nichoirs pour anticiper la saison suivante.' },
        { t: 'Une disponibilité 7j/7', x: 'Soirs et week-ends compris, au départ de Saint-Maurice.' },
      ],
    },
    attente: {
      titre: 'Nid repéré à Meudon : bons et mauvais réflexes avant notre arrivée',
      faire: [
        'Prendre une **photo de loin**, l’arbre et son accès dans le cadre.',
        'Tenir **enfants et chiens** loin du tronc.',
        'Mettre à l’abri le **linge** qui sèche dehors.',
        'Laver les **légumes et fruits** du potager voisin.',
        'Faire tourner à plus de 60 °C les **vêtements** portés dehors.',
      ],
      eviter: [
        '**Tondre, balayer ou souffler** les poils tombés au sol.',
        'Arroser le nid au **jet** pour le faire tomber.',
        'Toucher chenilles, nids ou cocons, **même secs**.',
        'Mettre un vieux nid au **compost**.',
        'Se **frotter les yeux** après un passage sous l’arbre.',
      ],
      note: 'Pour tout comprendre du cycle et des risques : [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    },
    tarifsIntro: 'À Meudon, quatre facteurs pèsent sur le prix du traitement : espèce, nombre de nids, hauteur et, coteaux obligent, accès. Une poche que l’on cueille au ras d’une haie, sur un terrain plat, n’a rien à voir avec un chêne de lisière perché au sommet d’un jardin en pente. Photo d’abord, chiffre ensuite.',
    garantie: {
      titre: 'Recolonisation à Meudon : ce que couvre notre garantie',
      paras: [
        'Avec une forêt de chênes sur la moitié de la commune, un arbre traité peut être recolonisé à partir des sujets voisins : les femelles du pin parcourent quelques kilomètres, et les poussées du chêne durent plusieurs années. Nous commençons par chercher l’origine de la colonie.',
        '**Douze mois** durant, un arbre traité qui se couvre de nouveaux nids nous fait revenir : nous constatons, puis nous agissons dans le cadre fixé par le devis.',
      ],
    },
    pros: {
      titre: 'Résidences du plateau et du centre : un plan de traitement des chenilles processionnaires pour les gestionnaires de Meudon',
      intro: 'Plus de la moitié des logements meudonnais datent de 1946 à 1970 (52,5 %, Wikipédia) : un parc de résidences d’après-guerre et leurs espaces verts, que nous suivons sur l’année.',
      items: [
        { t: 'Syndics de copropriété', x: 'Recensement des sujets en parties communes, chiffrage individuel, échenillage, puis attestation transmise au conseil syndical.' },
        { t: 'Bailleurs sociaux', x: 'Interventions planifiées sur les espaces verts des grands ensembles du plateau et du centre, attestation remise.' },
        { t: 'Écoles privées, crèches, centres de loisirs', x: 'Nous passons avant que la saison ne démarre, quand les enfants ne sont pas là, en commençant par les cours et les jeux.' },
        { t: 'Entreprises et terrains privés', x: 'Parkings arborés et sites en lisière : calendrier annuel, colliers et phéromones.' },
      ],
    },
    prevention: {
      titre: 'Garder les chenilles processionnaires à distance à Meudon, saison après saison',
      items: [
        { t: 'Inspecter les chênes en avril', x: 'Les premières plaques apparaissent sur les troncs : signalez-les tôt, avant que les poils ne se dispersent.' },
        { t: 'Compter les nids du pin en décembre', x: 'Les boules blanches se voient bien sur les conifères isolés, une fois les feuillus dénudés.' },
        { t: 'Poser le collier avant la descente', x: 'En février au plus tard, autour des pins dont les nids sont trop hauts.' },
        { t: 'Installer les pièges en été', x: 'Pour capturer les papillons mâles et réduire les pontes de juillet.' },
        { t: 'Accueillir les mésanges', x: 'Des nichoirs posés à l’automne, prêts pour la saison suivante.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Meudon (92190) : une équipe joignable 7j/7',
      paras: [
        'Poche suspendue au-dessus d’un bac à sable, colonne de chenilles au pied d’un préau, chien qui a mordillé une chenille : voilà des **urgences**. En cas de contact chez une personne ou un animal, appelez d’abord le 15, le 112 ou votre vétérinaire.',
        'L’arbre vient ensuite : envoyez une photo sur WhatsApp ou téléphonez au **07 68 07 72 19**. Le prix du traitement vous est annoncé, puis notre **exterminateur de chenilles processionnaires** se met en route, perche télescopique et protections dans le véhicule.',
      ],
    },
    mairieNote: 'Les Meudonnais qui repèrent un nid sur un arbre de voirie, dans une école publique ou dans un square de la ville préviennent la **mairie**, responsable de l’application des règles sur la commune. Pour un arbre de la forêt domaniale ou d’un parc public, elle oriente vers le gestionnaire concerné.',
  },
}
export default fiche
