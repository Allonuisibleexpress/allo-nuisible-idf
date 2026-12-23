// Souris dans le Val-d’Oise (95) : page département écrite le 23/12/2026. Fil conducteur : l’écoute. D’où vient le bruit (dessus,
// dessous, derrière le mur, nulle part) et comment, dans chaque secteur, il oriente la recherche.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et 30 communes), dossiers maquettes/outils/derat-blocs/dossiers/*.txt
// (géographie, Vexin, plaine de France, Oise, limites). L’Insee mesure des logements, jamais des souris.
// Écartés par prudence : données de pauvreté et de criminalité, entreprises nommées, lien entre l’aéroport ou une ville et les souris.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('95', 'Val-d’Oise')
const COMMUNES = { label: 'Insee, dossiers complets par commune : logements des trente villes du Val-d’Oise comparées ici, RP 2023, et hôtels au 1er janvier 2026', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_DEP = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 183 communes du Val-d’Oise', url: 'https://geo.api.gouv.fr/departements/95/communes?fields=nom,code,population' }
const WIKI_95 = wiki('Val-d’Oise', 'Oise et Seine, vallée de Montmorency, plaine de France, Vexin français, bois et forêts, départements limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Chut, écoutez. Un grattement au plafond à Taverny, un trottinement derrière l’évier à Sarcelles, plus rien du tout dans un studio de Cergy : une souris ne fait pas le même bruit partout, et ce bruit donne une direction. Dessus, dessous, derrière ? Dites-nous ce que vous entendez dans le Val-d’Oise, nous vous dirons où nous allons chercher.',
  societe: {
    titre: 'Société de dératisation dans le Val-d’Oise (95) : d’abord écouter, ensuite traiter',
    paras: [
      'La première personne à enquêter, c’est vous. Vous connaissez les bruits de votre logement : le réfrigérateur qui se relance, le bois qui travaille, l’ascenseur. Un son nouveau, léger, qui s’arrête quand on allume, mérite que l’on s’y attarde. L’université du Nebraska situe les heures les plus actives de la souris **après la tombée de la nuit et avant l’aube**. Ce sont donc les vôtres aussi, si vous tendez l’oreille.',
      'Notre **société de dératisation** part de ce témoignage. Le département réunit **183 communes**, **1 281 653 habitants** et **546 347 logements** (Insee, 2023) : impossible de chercher partout de la même manière. Un technicien titulaire du **Certibiocide** quitte notre base de **Saint-Maurice** (94) avec une hypothèse, combles, cave ou gaine, et la vérifie sur place. Nous travaillons tous les jours, soirées et week-ends compris.',
      'Cette page classe le Val-d’Oise selon les bruits et les cachettes que l’on peut y rencontrer. Un pas lourd, un trou dans la terre, de grosses crottes ? Ouvrez plutôt [rats dans le Val-d’Oise](/deratisation/val-d-oise). Pour un visiteur silencieux à six pattes, voyez [cafards](/cafards/val-d-oise), [punaises de lit](/punaises-de-lit/val-d-oise) ou [puces](/puces/val-d-oise). Tout le reste est rangé sur la page [nos services dans le 95](/zones/val-d-oise).',
    ],
  },
  chiffres: [
    { valeur: '82,8 % / 15,9 %', texte: 'd’appartements et de maisons à Sarcelles ; 32,4 % et 67,4 % à Jouy-le-Moutier. Dans la première ville, un bruit peut venir de chez le voisin ; dans la seconde, cherchez d’abord sous votre propre toit.', source: COMMUNES },
    { valeur: '147 087', texte: 'résidences principales du Val-d’Oise ont cinq pièces ou davantage, soit 29,1 %. Plus la maison est grande, plus il existe d’endroits où personne n’écoute.', source: INSEE },
    { valeur: '33 049', texte: 'logements étaient vacants dans le département en 2023. Entre quatre murs vides, un grattement n’a pas de témoin.', source: INSEE },
    { valeur: '40 sorties', texte: 'par jour, c’est ce que peut faire une souris selon l’université du Nebraska. Elle repasse par les mêmes endroits, ce qui vous laisse plusieurs chances de l’entendre.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris dans le Val-d’Oise : huit secteurs, huit façons de les entendre (ou pas)',
    intro: 'Le même animal gratte au-dessus d’un lit à Domont et court derrière un évier à Garges. La différence tient aux murs, aux étages et à l’âge du bâtiment. Trouvez votre commune, puis comparez avec ce que vous avez remarqué chez vous.',
    zones: [
      {
        nom: 'Cergy et Pontoise : la gaine d’un côté, le vieux mur de l’autre',
        texte: 'Deux voisines, deux acoustiques. À **Cergy**, 48,4 % des résidences principales datent de 1971 à 1990 et 16,7 % n’ont qu’une pièce : dans un studio, le moteur du réfrigérateur ronronne à deux mètres de l’oreiller et peut couvrir un grattement. À **Pontoise**, 8,1 % sont antérieures à 1919 ; un mur ancien doublé de plaques laisse un vide qui résonne. Au studio, fiez-vous aux crottes plutôt qu’à vos oreilles. Dans l’ancien, tapotez le doublage le soir : le bruit qui cesse vous montre l’endroit.',
        photo: photoVille('pontoise', 'carmel-toits.jpg', 'Toits de tuiles et d’ardoises du Carmel et des maisons voisines de Pontoise, vus depuis le jardin des Cinq Sens, avec un coteau boisé au fond', 'Les **toits du Carmel** et des maisons voisines à Pontoise : quand les bâtiments s’appuient les uns sur les autres, un bruit peut venir d’à côté.', 'P.poschadel', 'CC BY-SA 2.0 fr', 'https://commons.wikimedia.org/wiki/File:Pontoise_(95),_le_Carmel,_vue_depuis_le_jardin_des_Cinq_Sens_(rocher_du_ch%C3%A2teau).jpg'),
      },
      {
        nom: 'Vauréal, Jouy-le-Moutier, Osny : un seul foyer sous le toit, donc un seul suspect',
        texte: 'La maison domine sur ces communes de l’agglomération de Cergy-Pontoise : 61,6 % des logements à **Vauréal**, 67,4 % à **Jouy-le-Moutier**, 59,0 % à **Osny**. À Jouy, près de deux résidences principales sur trois ont été achevées entre 1971 et 1990. L’avantage d’une maison est réel : aucun voisin du dessus à soupçonner. Placez-vous dans le garage, lumière éteinte, cinq minutes. Puis dans la buanderie. Puis en haut de l’escalier. Nous faisons la même ronde, avec une lampe au ras du sol et un tour de la façade.',
        photo: photoVille('vaureal', 'cite-dames.jpg', 'Une maison de pierre à pignon dans le village de Vauréal, une lucarne, un garde-corps de bois blanc et un jardin en terrasse', 'Une **maison de pierre** dans le village de Vauréal : du jardin en terrasse à la lucarne, chaque niveau s’écoute séparément.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vaur%C3%A9al_(95),_cit%C3%A9_des_Dames_Gilles,_rue_des_Dames_Gilles.jpg'),
      },
      {
        nom: 'Éragny et Saint-Ouen-l’Aumône : au bord de l’Oise, ne pas confondre souris et rat',
        texte: 'L’Oise borde les deux communes ; au-dessus viennent les coteaux, les résidences et les zones d’activité. **Éragny-sur-Oise** compte 40,3 % de maisons, et 57,8 % de ses résidences principales datent de 1971 à 1990. **Saint-Ouen-l’Aumône** est plus collective, avec 69,2 % d’appartements. La rivière fait penser au rat, et l’on a raison de vérifier : un animal lourd se remarque, il pousse, il déplace. La souris, elle, trottine. Et comme elle n’a pas besoin de boire, c’est vers le cellier qu’il faut tendre l’oreille, pas vers l’eau.',
        photo: photoVille('saint-ouen-l-aumone', 'abbaye-batiment.jpg', 'Le grand bâtiment de l’abbaye de Maubuisson et sa pelouse, à Saint-Ouen-l’Aumône', 'L’**abbaye de Maubuisson** à Saint-Ouen-l’Aumône : dans un long bâtiment de pierre, on avance pièce par pièce avant de désigner un mur.', 'Reinhardhauke', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Ouen-l%27Aum%C3%B4ne_Abbaye_de_Maubuisson_2.JPG'),
      },
      {
        nom: 'Argenteuil et Bezons : la rumeur de la ville couvre les petits bruits',
        texte: '**Argenteuil** est la commune la plus peuplée du département, avec 106 130 habitants. Avec 32 591 appartements et 13 569 maisons, elle arrive en tête des trente villes comparées ici, pour les uns comme pour les autres. **Bezons**, sa voisine de Seine, compte 73,8 % d’appartements, et 22,6 % de ses résidences principales datent de 2006 à 2020. Près d’un axe passant ou d’un chantier, inutile de guetter en journée : attendez que la rue se calme, ou laissez vos yeux prendre le relais et inspectez le pied des murs au matin.',
        photo: photoVille('argenteuil', 'autour-moulin.jpg', 'Une prairie tondue et un chemin en courbe près du moulin d’Orgemont, des pavillons au loin', 'Autour du **moulin d’Orgemont**, à Argenteuil : quand l’herbe s’arrête au pied d’une maison, le bas des portes mérite un coup de lampe.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Orgemont-Autour_du_moulin.jpg'),
      },
      {
        nom: 'Les buttes du Parisis : Cormeilles, Montigny, Herblay, Sannois, Franconville',
        texte: 'Cinq villes au pied ou sur le flanc des buttes, et tous les dosages possibles. La maison l’emporte à **Herblay-sur-Seine** (53,6 %) et à **Cormeilles-en-Parisis** (51,5 %). Elle recule à **Montigny-lès-Cormeilles** (43,0 %), à **Sannois** (29,5 %) et à **Franconville** (22,1 %). Sur un terrain en pente, l’oreille se trompe : un garage creusé dans le talus peut se trouver sous une chambre, et le grattement que l’on croit au plancher vient d’en bas. Nous relevons donc les niveaux de la maison avant de poser quoi que ce soit.',
        photo: photoVille('sannois', 'avenue-damiette.jpg', 'Vue en surplomb de l’avenue Damiette à Sannois, chaussée courbe entre des haies, toits de tuiles rouges et immeubles au fond', 'L’**avenue Damiette** à Sannois, haies et toits de tuiles dans la pente : ici, vérifiez ce qui se trouve sous la pièce où vous entendez gratter.', 'Clicsouris', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Sannois_-_Avenue_Damiette_01.jpg'),
      },
      {
        nom: 'La vallée de Montmorency : Ermont, Eaubonne, Saint-Gratien, Soisy, Deuil, Montmagny, Montmorency',
        texte: 'Sept communes serrées, où l’on change de ville sans s’en apercevoir. À **Montmorency**, 10,7 % des résidences principales datent d’avant 1919, la part la plus élevée des trente villes comparées. **Saint-Gratien** (74,6 % d’appartements) et **Ermont** (71,6 %) penchent vers la résidence ; **Eaubonne**, **Deuil-la-Barre**, **Soisy-sous-Montmorency** et **Montmagny** gardent entre 36 et 42 % de maisons. Un pavillon s’appuie sur un petit immeuble, une boutique sur une cour. Demandez au voisin s’il entend la même chose, et à quelle heure : deux témoignages valent mieux qu’un.',
        photo: photoVille('saint-gratien', 'boulevard-republique-carrefour.jpg', 'Carrefour du boulevard de la République à Saint-Gratien, alignements de platanes, pavillon à toit de tuiles rouges et pilier de pierre et de brique', 'Le **boulevard de la République** à Saint-Gratien : pavillons et immeubles se côtoient, et un bruit nocturne peut avoir deux adresses.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_R%C3%A9publique_-_Saint-Gratien_(FR95)_-_2024-10-26_-_2.jpg'),
      },
      {
        nom: 'Taverny, Saint-Leu, Domont, Saint-Brice : du bruit au grenier, au pied de la forêt',
        texte: 'Près du massif de Montmorency, la première question est : qui est là-haut ? **Saint-Leu-la-Forêt** compte 56,0 % de maisons, **Domont** 47,0 %, **Taverny** 44,7 %, **Saint-Brice-sous-Forêt** 41,0 %. Un vacarme dans les combles, l’été, évoque plutôt le **lérot**, plus gros, plus bruyant, et qui hiberne. Un trottinement léger en plein mois de janvier désigne la souris, active toute l’année. Le mulot, lui, vit dehors et s’invite parfois au garage. Photo ou crottes à l’appui, nous tranchons avant de choisir le matériel.',
        photo: photoVille('domont', 'centre-ciel.jpg', 'Vue aérienne du centre de Domont, ses toits de tuiles, ses cours et un parking bordé de haies taillées', 'Le **centre de Domont** vu du ciel : sous un toit, le grenier est la pièce que l’on écoute le moins, jusqu’à la première nuit agitée.', 'Mairie de Domont', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_r%C3%A9publique.jpg'),
      },
      {
        nom: 'La plaine de France et le Vexin : du grand ensemble au silence des villages',
        texte: 'À l’est, **Sarcelles**, **Garges-lès-Gonesse** et **Villiers-le-Bel** comptent environ quatre logements sur cinq en appartement ; **Gonesse** garde 33,8 % de maisons et **Goussainville** passe de l’autre côté, avec 57,9 %. Au-delà s’ouvrent les grandes cultures de la plaine. À l’ouest, le **Vexin français** reste largement rural, avec ses élevages et ses céréales (Wikipédia). En immeuble, un son voyage le long des tuyaux et trompe sur l’étage. Au village, on entend tout, mais la réserve de grain peut se trouver dans la grange, où personne ne dort.',
        photo: photoVille('goussainville', 'charretterie.jpg', 'Les communs des écuries du château de Goussainville, leurs portes cintrées en bois, une grange au toit de tuiles et des voitures à cheval anciennes posées sur l’herbe', 'Les **communs du château de Goussainville**, portes de bois et toit de tuiles : dans une grange où personne ne dort, ce sont les traces qui parlent.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Goussainville_(95),_%C3%A9curies_du_ch%C3%A2teau,_charretterie_et_grange,_vue_depuis_le_nord-est.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Un bruit, et après ? Quatre preuves qu’il s’agit bien d’une souris dans votre logement du 95',
    intro: 'Le bois craque, une canalisation claque, une branche frotte une gouttière. Un son ne suffit pas à conclure. Allez voir à l’endroit d’où il semble venir, lampe en main, et cherchez l’un des quatre indices ci-dessous.',
    items: [
      {
        nom: 'La silhouette : un trait gris qui longe le mur',
        texte: 'Avec sa queue, elle mesure de **13 à 18 cm** (université de Californie) et pèse entre 11 et 30 g, ce qui explique un pas si discret. Un ventre blanc très net et de grands yeux orientent vers le mulot ; un masque noir autour de l’œil, vers le lérot. Si vous l’avez surprise, retenez **par où elle a filé** : ce point de fuite nous servira davantage que sa description. Notre [guide des rongeurs](/blog/guide-des-rongeurs) aide à comparer.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : si légère que l’on peut la voir avant de l’avoir jamais entendue.' },
      },
      {
        nom: 'Les crottes : la trace qui ne se tait pas',
        texte: 'Une seule souris en laisse **50 à 75 par jour**, longues de 3 à 6 mm (université du Nebraska). C’est l’indice à privilégier si vous dormez profondément, si vous travaillez de nuit ou si la rue est animée. Quelques grains isolés signalent un passage ; un tas serré dans un angle, une halte. Photographiez les deux. Vous hésitez avec le rat ? Voici [la comparaison en images](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près d’une pièce de monnaie : elles confirment, ou non, ce que vos oreilles soupçonnent.' },
      },
      {
        nom: 'Le placard : le petit froissement d’un paquet',
        texte: 'Un bruit de papier dans une cuisine vide est l’un des plus parlants. Ouvrez : un angle de sachet mordillé, des miettes, une **odeur musquée** confirment la visite. Elle mange ici, mais elle dort ailleurs, dans une boule de papier, de tissu ou d’isolant en charpie, à quelques mètres tout au plus. Le côté où les traces s’accumulent donne la direction de la cloison à examiner ([souris dans les murs](/blog/souris-dans-les-murs-cloisons)).',
        photo: { ...PH_PLACARD, legende: 'Le **fond d’un placard** au pied d’une cloison : collez-y l’oreille un soir, puis montrez-nous l’angle le plus souillé.' },
      },
      {
        nom: 'La fente : là où le bruit s’arrête net',
        texte: 'Vous avancez, le trottinement cesse : elle vient de passer de l’autre côté. Une ouverture d’environ **6 mm** lui suffit, l’épaisseur d’un crayon. Tuyau de chauffage à Garges, porte de cellier à Osny, jonction de deux murs à Montmorency : cherchez à cet endroit précis. Nous l’obturons après les captures, avec un matériau que les dents n’entament pas ([les accès à inspecter](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris dans l’interstice** entre un mur et une pierre : la sortie de secours que l’on découvre en suivant le bruit.' },
      },
    ],
  },
  local: {
    titre: 'Dessus, dessous, derrière, ou silence : lire les bruits de souris dans les logements du Val-d’Oise',
    paras: [
      '**Au-dessus.** Combles perdus, faux plafond, plancher du voisin : le son descend et s’étale. Dans une maison proche des bois, il faut départager la souris, le lérot et parfois un oiseau. Les forêts occupent **21 300 hectares** du département, soit 21 % de sa surface (Wikipédia), et les petits rongeurs sauvages y sont chez eux. Notez la saison : un locataire bruyant qui se tait tout l’hiver n’est probablement pas une souris.',
      '**En dessous.** Cave, vide sanitaire, garage enterré : le bruit monte par le plancher, étouffé. On l’entend mal, et le premier signe peut être une crotte sur une étagère de conserves. **Derrière.** C’est le cas le plus parlant en appartement : une gaine, un coffrage, un doublage. À **Sarcelles**, 51,1 % des résidences principales datent de 1946 à 1970 ; à **Cormeilles-en-Parisis**, 27,3 % de 2006 à 2020. La gaine maçonnée et la plaque de plâtre ne sonnent pas pareil, mais toutes deux offrent un couloir.',
      '**Rien du tout.** Le silence ne prouve pas l’absence. Une femelle peut mener **cinq à dix portées par an**, de cinq ou six petits en général (université de Californie), dans un cellier où l’on entre une fois par semaine. À l’inverse, un bruit entendu une seule fois ne justifie pas un traitement. Entre les deux, il y a une méthode simple : trois soirs d’écoute, un tour des placards et une photo de ce que vous trouvez.',
      'Enfin, votre ancienneté compte. Près de la moitié des ménages du département, **49,5 %**, occupent leur logement depuis dix ans au moins. Ils reconnaissent d’instinct un son qui n’a rien à faire là, et savent où passe l’ancienne évacuation. À Cergy, 16,3 % des ménages sont arrivés depuis moins de deux ans : pour eux, tout est nouveau, l’ascenseur comme le chauffage. Une question au gardien ou à la voisine de palier évite de prendre une chaudière pour une colonie.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris dans le Val-d’Oise (95) : du premier bruit au silence retrouvé',
    etapes: [
      { t: 'Vous racontez, nous orientons', x: 'Quel bruit, quelle pièce, quelle heure, depuis quand ? Le traitement commence au téléphone ou sur WhatsApp, avec une photo des crottes si vous en avez. Un appartement se traite **dès 120 € TTC** ; pour une maison, une ferme ou un immeuble, le devis est gratuit ([voir les tarifs](/tarifs/deratisation)).' },
      { t: 'Nous vérifions l’hypothèse', x: 'Le technicien part de l’endroit signalé et cherche la preuve matérielle : crottes, papier déchiqueté, emballage percé. Il ouvre les trappes, éclaire sous les socles, regarde la façade en pavillon. Comme une souris reste en général à moins de neuf mètres de son nid, la zone se resserre vite.' },
      { t: 'Nous posons, sans disperser', x: 'Pièges mécaniques ou connectés, plaques engluées contre les parois, ou **postes d’appâtage verrouillés** contenant un produit réservé aux professionnels : le choix dépend du lieu et des occupants. Les pièges vont par paires, à trois mètres les uns des autres au maximum, sur les trajets repérés.' },
      { t: 'Nous refermons, puis nous contrôlons', x: 'Une fois les prises terminées, les passages relevés sont bouchés. Un contrôle vérifie que le traitement a porté ; un second passage a lieu si besoin, selon ce que prévoit le devis. Vous recevez une attestation, et la **garantie d’un an** court sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris dans le Val-d’Oise (95) : cinq situations types, racontées par le bruit',
    cas: [
      { t: 'Situation type : « ça gratte au-dessus de mon lit »', x: 'Maison en lisière, bruit à deux heures du matin, en février. Le lérot dort à cette saison : la souris devient le suspect principal. La trappe des combles montre des crottes sur l’isolant et un passage de câble mal fermé. Pièges en haut, rebouchage côté toiture, et l’on vérifie aussi le garage.' },
      { t: 'Situation type : « la voisine l’entend aussi »', x: 'Deux cuisines superposées dans une résidence. L’une entend courir vers vingt-trois heures, l’autre un peu plus tard. Le trajet suit la gaine. Le gestionnaire la fait ouvrir, les deux logements sont équipés, et le tour des tuyaux est repris à chaque étage.' },
      { t: 'Situation type : « je n’entends rien, mais il y a des crottes »', x: 'Un studio, un réfrigérateur bruyant, un locataire qui rentre tard. Les grains s’alignent derrière l’appareil, au départ d’un tuyau. Deux pièges au bon endroit, une collerette, et une information au bailleur pour les logements qui partagent la même colonne.' },
      { t: 'Situation type : « le bruit vient de la grange »', x: 'Un corps de ferme, des sacs entamés, des bâches en pile. Personne n’y passe la nuit. Les traces se concentrent près de la porte et dans un ancien bureau, à l’opposé : trop loin l’une de l’autre pour un seul nid. Chaque bout reçoit son propre dispositif, et le grain passe en bidons.' },
      { t: 'Situation type : « finalement, c’était la gouttière »', x: 'Un frottement régulier, les nuits de vent seulement. Aucune crotte, aucun emballage percé, aucun passage au ras du sol. Une branche touche le chéneau. On la coupe, et aucun traitement n’est posé. Savoir s’abstenir fait partie du métier.' },
    ],
  },
  quiPaie: {
    titre: 'Souris dans le Val-d’Oise : qui paie quand le bruit vient de l’autre côté du mur ?',
    paras: [
      'Si vous possédez votre logement, comme **54,5 %** des ménages du département (Insee, 2023), le traitement de vos pièces est à votre charge. En maison, l’affaire s’arrête là. En copropriété, demandez-vous si l’animal circule dans une partie commune : gaine, cave, local à vélos. Dans ce cas, c’est le **syndic** qu’il faut saisir, en joignant vos photos.',
      'Les locataires forment **43,6 %** des ménages. La loi du 6 juillet 1989, article 6, prévoit que le bailleur remette un logement décent, exempt d’espèces nuisibles et de parasites. Écrivez-lui dès les premières traces, avec la date, la pièce et une image. Il pourra discuter l’origine du problème ; un courrier précoce et précis vous aidera à répondre.',
      'Le logement social pèse très différemment selon les villes : **52,6 %** des résidences principales à Sarcelles, 51,0 % à Villiers-le-Bel, 9,4 % à Saint-Leu-la-Forêt. Là où un même organisme gère toute la cage d’escalier, il peut faire traiter plusieurs logements et la gaine dans le même mouvement. La dératisation des parties communes figure parmi les charges récupérables auprès des locataires (service-public.fr). En cas de désaccord, l’**ADIL** renseigne gratuitement et le **conciliateur de justice** peut rapprocher les parties ([notre guide complet](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Vous déplacez-vous dans les 183 communes du Val-d’Oise, même les plus petites ?', a: 'Oui, du Vexin à la plaine de France, village ou grande ville. Indiquez-nous la commune et l’accès : cour partagée, chemin privé, digicode. Le jour et l’heure sont convenus avec vous au moment de l’appel, selon la tournée des techniciens.' },
    { q: 'Votre base est à Saint-Maurice : le traitement coûte-t-il plus cher pour Magny-en-Vexin ou Persan ?', a: 'Non, le tarif de départ est le même dans tout le département : **dès 120 € TTC** pour un appartement. Pour une maison ou un local, le devis gratuit tient compte de la surface, des accès à fermer et du matériel, et vous connaissez la somme avant toute intervention.' },
    { q: 'À quelle heure faut-il écouter pour savoir si l’on a des souris ?', a: 'Le soir, une fois la nuit tombée et le logement calme, puis juste avant l’aube : ce sont leurs moments les plus actifs d’après l’université du Nebraska. Coupez la télévision et la ventilation si vous le pouvez, restez immobile cinq minutes, et changez de pièce. Notez l’heure et l’endroit, pas seulement le bruit.' },
    { q: 'Le traitement est-il différent dans une tour de Garges et dans un pavillon de Goussainville ?', a: 'Les outils sont proches, l’organisation change. En tour, on vérifie les logements qui partagent la gaine et l’on prévient le gestionnaire. En pavillon, on contrôle les façades, le garage et le dessous de la maison. Garges compte 81,0 % d’appartements, Goussainville 57,9 % de maisons : les deux méthodes nous servent.' },
    { q: 'La forêt de Montmorency envoie-t-elle des souris dans les maisons de Taverny ou de Saint-Leu ?', a: 'La forêt abrite surtout des mulots et d’autres petits rongeurs sauvages, qui peuvent s’approcher des maisons à la mauvaise saison. La souris domestique, elle, vit au contact des habitations. Une photo permet de les distinguer. Dans les deux cas, on éloigne le bois et les graines de la façade, et l’on ferme les accès.' },
    { q: 'Les moissons de la plaine de France expliquent-elles les souris de septembre ?', a: 'Elles peuvent y contribuer pour les maisons en bordure de parcelle : le couvert disparaît, les petits animaux cherchent ailleurs. Pour un appartement du centre de Gonesse ou de Villiers-le-Bel, l’explication est ailleurs, dans la gaine, la cave ou un aliment accessible.' },
    { q: 'J’habite près du Croult, de la Viosne ou de l’Oise : dois-je penser au rat ?', a: 'Pensez-y, oui, puis vérifiez. Le rat aime les berges et laisse des crottes d’un centimètre au moins, ainsi que de vrais trous dans la terre. Si c’est ce que vous voyez, notre page [dératisation dans le Val-d’Oise](/deratisation/val-d-oise) prend le relais. Des grains de 3 à 6 mm ramènent à la souris, rivière ou non.' },
    { q: 'J’entends des bruits au quatrième étage : une souris peut-elle vraiment monter si haut ?', a: 'Oui. Elle grimpe le long d’une gaine, d’un câble ou d’un tuyau, et un étage élevé ne la décourage pas s’il y a de quoi manger. Dans un immeuble, nous cherchons donc à voir l’étage du dessus et celui du dessous lorsqu’ils sont accessibles, en plus du voisin de palier.' },
    { q: 'Le logement voisin est vide : est-ce par là qu’elles arrivent ?', a: 'C’est une hypothèse à vérifier, pas une certitude. Le département comptait 33 049 logements vacants en 2023, mais ce total ne dit rien de celui d’à côté. Demandez au syndic ou au bailleur de joindre le propriétaire. En attendant, écoutez de votre côté du mur et placez-y deux pièges : ils diront si quelque chose en sort.' },
    { q: 'Un immeuble livré il y a cinq ans à Bezons ou à Cormeilles peut-il avoir des souris ?', a: 'Oui. L’âge ne protège pas : les réseaux traversent les murs, une porte de parking peut rester ouverte et les cartons d’emménagement s’empilent. L’avantage du récent, c’est la documentation. Demandez au gestionnaire où passent les gaines, le technicien ira plus vite.' },
    { q: 'Combien de pièges faut-il pour une maison de cinq pièces ?', a: 'Le nombre compte moins que l’emplacement. Quatre pièges bien placés sur un trajet valent mieux que dix éparpillés dans les chambres. La règle pratique est d’en poser deux par deux, contre le mur, sans dépasser trois mètres d’écart ([bien choisir l’endroit](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Je l’ai relâchée au bout du jardin : va-t-elle revenir ?', a: 'C’est possible. L’université de Californie estime qu’une souris peut retrouver son abri depuis **800 mètres** environ. Le bout du jardin n’a donc rien d’un exil. Avant de penser à relâcher, il faut trouver l’entrée : sinon une autre prendra la place.' },
    { q: 'Les crottes ont été nettoyées avant votre visite : la piste est-elle perdue ?', a: 'Pas complètement. Les crottes reviennent vite si l’animal est encore là, et les nouvelles ont l’avantage d’être datées. Gardez les photos prises avant, évitez de déplacer les meubles, et montrez-nous où se trouvaient les tas. À l’avenir, nettoyez à l’humide, jamais au balai.' },
    { q: 'Peut-on traiter une péniche habitée amarrée sur l’Oise ?', a: 'Oui, nous intervenons dans les péniches habitées. L’espace est compact, ce qui facilite la recherche, mais les amarres et la passerelle offrent un accès direct depuis la berge. Nous vérifions d’abord s’il s’agit d’une souris ou d’un rat, puis les passages de câbles et de tuyaux.' },
    { q: 'Gérez-vous plusieurs sites à la fois, par exemple à Argenteuil, Sarcelles et Cergy ?', a: 'Oui. Un bailleur, un syndic ou une enseigne peut nous présenter plusieurs adresses dans la même demande. Chaque site reçoit son devis et son attestation, car les accès diffèrent. Envoyez-nous la liste, le type de locaux et le nom de la personne qui ouvre.' },
    { q: 'Un hôtel près de Roissy peut-il faire traiter une seule chambre ?', a: 'La chambre signalée est le point de départ, mais nous regardons aussi celles qui la touchent et le local de service le plus proche : un client entend le bruit, pas son origine. Le Val-d’Oise réunit 99 hôtels et 11 386 chambres (Insee, janvier 2026) : si vous souhaitez de la discrétion, demandez un véhicule banalisé.' },
    { q: 'Existe-t-il un traitement sans raticide pour une maison du Vexin avec des poules et un chien ?', a: 'Oui. Des pièges mécaniques placés hors de leur portée, ou l’Ekomille, un appareil multicapture qui fonctionne [sans raticide](/services/deratisation-ecologique). Stockez aussi le grain dans un contenant fermé et ramassez les restes du poulailler le soir : c’est ce qui fixe la souris à cet endroit.' },
    { q: 'La souris a rongé un fil : faut-il appeler un électricien avant vous ?', a: 'Coupez d’abord le circuit concerné. L’électricien remet l’installation en état, nous cherchons l’animal et son passage. Les deux sont nécessaires, car l’université de Californie signale que les fils rongés peuvent provoquer un incendie. Prenez une photo de la gaine avant la réparation : elle marque un trajet.' },
    { q: 'Les souris du 95 transmettent-elles des maladies ?', a: 'Comme partout, la prudence s’impose. Santé publique France range la souris parmi les réservoirs de la **leptospirose** ; l’université de Californie cite aussi la **salmonellose**. Portez des gants, jetez tout aliment entamé et, si vous êtes malade après un contact, parlez-en à votre médecin ([les bons réflexes](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Couvrez-vous aussi les départements qui touchent le Val-d’Oise ?', a: 'Oui, en Île-de-France : [Yvelines](/souris/yvelines), [Hauts-de-Seine](/souris/hauts-de-seine) et [Seine-Saint-Denis](/souris/seine-saint-denis) au sud, [Seine-et-Marne](/souris/seine-et-marne) à l’est. Nous travaillons aussi à [Paris](/souris/paris). Si vous déclarez un site de chaque côté de la limite, un seul appel suffit.' },
    { q: 'Que dois-je avoir sous la main quand je vous appelle ?', a: 'Quatre éléments : la commune et l’étage, le bruit entendu et son heure, ce qu’il y a de l’autre côté du mur, et une photo des traces. Ajoutez la présence d’enfants ou d’animaux. Avec cela, au **07 68 07 72 19**, nous pouvons déjà vous dire comment se présente le traitement.' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, GEO_DEP, WIKI_95, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris dans le Val-d’Oise (95) : sept réponses, à voix basse',
      points: [
        '**Quand l’entendre ?** Après la tombée de la nuit et juste avant l’aube.',
        '**Où chercher ?** À l’endroit où le bruit s’arrête quand vous approchez.',
        '**Et sans bruit ?** Des crottes de 3 à 6 mm suffisent à la trahir.',
        '**Quelles communes ?** Les 183 du département, sept jours sur sept.',
        '**Quel prix ?** Dès 120 € TTC en appartement, devis gratuit pour tout autre lieu ([tarifs](/tarifs/deratisation)).',
        '**Quel traitement ?** Pièges, plaques, postes fermés à clé ou appareil sans raticide, puis rebouchage.',
        '**Quelle garantie ?** Un an sur les zones traitées, avec une attestation.',
      ],
    },
    barometre: 'Les pourcentages de cette page décrivent des logements, tels que l’Insee les a recensés en 2023. Ils ne disent rien du nombre de souris dans une ville, que personne ne mesure. Les faits sur l’animal viennent d’universités et d’organismes de santé publics, listés en bas de page.',
    interventionNote: 'Ces photos ont été prises par nos techniciens en Île-de-France. Pour aller plus loin, lisez aussi le récit de [trois rongeurs capturés sur plaques](/blog/trois-rongeurs-captures-plaques-glu). Le métier complet est expliqué sur la page [traitement des souris](/services/souris).',
    methodes: {
      titre: 'Quel piège contre les souris selon l’endroit où vous les entendez dans le 95 ?',
      intro: 'Un même piège ne convient pas à un grenier froid, à une gaine d’immeuble et au dessous d’un évier. Voici comment nous choisissons, d’un appartement de Franconville à une grange de la plaine.',
      items: [
        { t: 'Bruit au plafond ou dans les combles : le piège mécanique', x: 'Il supporte le froid et la poussière. Le technicien le pose par deux près des passages, sur un support stable, et surtout pas au milieu de l’isolant où il se perdrait.' },
        { t: 'Bruit derrière un meuble : la plaque engluée', x: 'Plate, elle se glisse sous un socle ou derrière un réfrigérateur. Elle confirme aussi par quel côté l’animal circule. Elle demande un sol propre et sec : la poussière la rend inefficace.' },
        { t: 'Lieu où personne n’écoute : le piège connecté', x: 'Local fermé, résidence secondaire, réserve ouverte une fois par semaine : l’appareil prévient quand il se déclenche. Le département compte 8 587 résidences secondaires ou logements occasionnels ; c’est là qu’il rend service.' },
        { t: 'Bruit dans un vide inaccessible : le poste d’appâtage', x: 'Dans un vide technique ou un sous-sol étendu, un appât professionnel enfermé dans un boîtier à clé prend le relais. Son effet demande plusieurs jours. Seul un titulaire du Certibiocide le pose et le retire.' },
        { t: 'Le bruit a cessé : le rebouchage', x: 'Treillis de cuivre, fibre d’inox, grillage à mailles de 6 mm ou mortier, d’après les recommandations de l’université du Nebraska. Sans cette étape, le silence risque de ne durer qu’une saison.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des souris dans le Val-d’Oise avec nous : six engagements vérifiables',
      items: [
        { t: 'Une oreille au bout du fil', x: 'Votre description compte. Nous posons des questions précises avant de parler de produit ou de prix.' },
        { t: 'Un dératiseur certifié', x: 'Le Certibiocide est exigé pour les produits réservés aux professionnels, et nos techniciens en sont titulaires.' },
        { t: 'Un diagnostic avant un produit', x: 'Souris, mulot, lérot ou rat : l’identification passe la première, quitte à constater qu’un simple rebouchage suffit.' },
        { t: 'Une réponse tous les jours', x: 'Semaine, soir, samedi, dimanche : la ligne et WhatsApp restent ouverts pour poser une question ou envoyer une image.' },
        { t: 'Une venue discrète', x: 'Sur demande, le technicien arrive dans un véhicule sans inscription. Précisez-le à la réservation.' },
        { t: 'Un document en fin de traitement', x: 'L’attestation sert auprès du bailleur, du syndic ou lors d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite dans le Val-d’Oise : aidez-nous à trouver la souris plus vite',
      faire: [
        'Tenir un **carnet de bruits** : pièce, heure, durée, pendant deux ou trois soirs.',
        'Enregistrer le son avec un **téléphone** posé contre la cloison.',
        'Enfermer **céréales, croquettes et pain** dans du verre ou du métal.',
        'Retrouver la **clé** de la gaine, du vide sanitaire ou du local commun.',
        'Demander aux **voisins** ce qu’ils entendent, dessus comme dessous.',
      ],
      eviter: [
        'Taper dans le mur **toute la nuit** : elle changerait seulement de trajet.',
        'Boucher la fente **tout de suite** : vous pourriez enfermer l’animal chez vous.',
        'Semer des **appâts du commerce** à découvert.',
        'Nettoyer les crottes **à sec**, au balai ou à l’aspirateur.',
        'Compter sur un **appareil à ultrasons**, d’utilité très limitée ([pourquoi](/blog/ultrasons-anti-rongeurs-efficaces)).',
      ],
      note: 'Un nettoyage ne peut pas attendre, dans une cuisine par exemple ? Aérez trente minutes, mettez des gants, mouillez les crottes avec une part d’eau de Javel pour neuf parts d’eau, laissez cinq minutes, puis essuyez avec du papier jetable (CDC).',
    },
    tarifsIntro: 'Dans le Val-d’Oise, un appartement se traite dès 120 € TTC. Pour les 228 316 maisons du département comme pour un commerce ou une ferme, le devis est gratuit et suit trois critères simples : la surface à explorer, les endroits difficiles d’accès et les ouvertures à refermer.',
    garantie: {
      titre: 'Le bruit revient dans l’année ? Votre garantie contre les souris dans le Val-d’Oise',
      paras: [
        'La garantie porte sur les zones traitées et dure un an. Si vous y entendez ou y voyez de nouveau une souris, appelez-nous avec l’emplacement exact et, si possible, une photo. Le technicien compare avec le premier relevé : ancienne ouverture qui a cédé, ou nouveau passage créé depuis ? Il reprend alors le traitement dans ces zones.',
        'Une trace trouvée ailleurs, dans une annexe jamais ouverte ou chez un voisin, n’entre pas dans ces zones. Nous vous le disons franchement et nous établissons un devis distinct, gratuit. Gardez l’attestation avec vos papiers : elle décrit ce qui a été fait et où.',
      ],
    },
    pros: {
      titre: 'Souris en milieu professionnel dans le Val-d’Oise : hôtels, réserves, bureaux et immeubles',
      intro: 'Un local professionnel se vide le soir, au moment même où la souris s’active. Personne n’est là pour l’entendre, sauf l’équipe de nuit ou le personnel de ménage : interrogez-les. Le traitement se cale ensuite sur vos horaires. Notre page [professionnels](/professionnels) en dit davantage. Pour une réserve alimentaire ou une chambre d’hôtel, signalez l’urgence dès le premier message.',
      items: [
        { t: 'Hôtels', x: 'La chambre, ses voisines, l’office d’étage et la réserve du petit déjeuner forment un premier périmètre. La direction reçoit l’attestation et décide de la remise en service.' },
        { t: 'Restaurants et commerces alimentaires', x: 'Le règlement (CE) 852/2004 demande des procédures adaptées contre les nuisibles. Nous partons de la réserve et du quai, là où les cartons restent au sol, avant la salle.' },
        { t: 'Bailleurs et copropriétés', x: 'Un plan de la cage d’escalier avec les logements signalés montre par où l’animal circule. Il évite de traiter vingt portes quand quatre sont concernées, ou l’inverse.' },
        { t: 'Bureaux, foyers et Ehpad', x: 'Cuisine commune, distributeur, tiroirs à biscuits : la nourriture est dispersée. Nous privilégions les dispositifs fermés et les passages en dehors des heures d’accueil.' },
      ],
    },
    prevention: {
      titre: 'Des nuits tranquilles dans le Val-d’Oise : cinq réflexes pour garder les souris dehors',
      items: [
        { t: 'Sous le toit', x: 'Contrôlez chaque année les passages de câbles, les sorties de conduits et la trappe des combles. Ne stockez là-haut ni textile en vrac ni nourriture.' },
        { t: 'Dans la cuisine', x: 'Boîtes rigides pour tout ce qui se grignote, miettes ramassées sous le grille-pain, fond de meuble visible.' },
        { t: 'Autour des tuyaux', x: 'Passez la main derrière l’évier et le lave-linge. Un courant d’air trahit un trou ; un joint au mortier ou une collerette le règle.' },
        { t: 'Au bas des portes', x: 'Porte de service, de cellier, de garage : aucun rai de lumière ne doit filtrer. Une barre de seuil coûte peu et se remplace facilement.' },
        { t: 'Contre la façade', x: 'Tas de bois, compost, mangeoire à oiseaux et vieux mobilier de jardin gagnent à s’éloigner du mur, surtout en lisière.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris dans le Val-d’Oise (95) : fermer la porte, puis décrocher',
      paras: [
        'Une souris traverse la chambre du bébé, un aliment servi en collectivité a été souillé, une gaine électrique est entamée : ce sont de vraies **urgences**. Fermez la porte, calez un linge en bas, écartez la nourriture et coupez le courant si un fil est à nu. Vous venez de limiter le problème à une seule pièce.',
        'Joignez ensuite notre **exterminateur** au **07 68 07 72 19**, par téléphone ou WhatsApp, y compris le soir et le dimanche. Expliquez ce qui rend la situation pressante. Nous vous donnerons un créneau réel, sans promesse en l’air, et les gestes utiles jusqu’à notre arrivée.',
      ],
    },
    mairieNote: 'Dans le Val-d’Oise comme ailleurs, une commune s’occupe de ses bâtiments et de la voie publique, pas de votre cuisine. Si les souris semblent venir d’un terrain abandonné ou d’un immeuble dégradé, signalez-le à la mairie par écrit, avec l’adresse et des photos. Pour votre logement, le bon interlocuteur reste le bailleur, le syndic ou une entreprise de dératisation.',
  },
}

export default fiche
