// Cafards en Seine-et-Marne (77) : page département écrite le 23/12/2026. Fil conducteur : l’échelle. Du département à la fente, on resserre la recherche cran par cran.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et 30 communes), dossier maquettes/outils/derat-blocs/dossiers/seine-et-marne.txt (superficie, rivières, gares, limites).
// Écartés par prudence : crue de 2016 (aucun lien établi avec les blattes), parcs de loisirs et sites industriels nommés.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, RUTGERS_1322, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('77', 'Seine-et-Marne')
const INSEE_OZOIR = { label: 'Insee, dossier complet, Ozoir-la-Ferrière (77350) : nombre de pièces des résidences principales, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77350' }
const INSEE_CHAMPS = { label: 'Insee, dossier complet, Champs-sur-Marne (77083) : nombre de pièces des résidences principales, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77083' }
const COMMUNES = { label: 'Insee, dossiers complets par commune : logements des autres villes de Seine-et-Marne citées, RP 2023, hôtels au 1er janvier 2026', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_DEP = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 507 communes de Seine-et-Marne et leur surface', url: 'https://geo.api.gouv.fr/departements/77/communes?fields=nom,code,population,surface' }
const WIKI_77 = wiki('Seine-et-Marne', 'superficie, Brie et Gâtinais, gares, départements limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Environ 5 915 kilomètres carrés pour le département, quelques millimètres pour la cachette. Chercher des cafards en Seine-et-Marne, c’est changer d’échelle : la commune, le bâtiment, la pièce, le meuble, puis la fente. Cette page descend les crans un par un et vous passe le relais, en chemin, vers la page de votre ville.',
  societe: {
    titre: 'Société de désinsectisation en Seine-et-Marne (77) : un vaste département, une recherche de cafards très resserrée',
    paras: [
      'La Seine-et-Marne occupe la moitié de l’Île-de-France : **507 communes**, **1 468 108 habitants**, **661 580 logements** (Insee, 2023). C’est aussi une terre de maisons, qui forment **55,2 %** du parc, contre 43,5 % pour les appartements. Beaux volumes, garage, cellier, étage : l’insecte a de la place. Il n’en profite guère. Une blatte germanique cherche une fissure tiède, un peu d’eau, quelques miettes, et s’en éloigne le moins possible.',
      'Le travail de notre **société de désinsectisation** consiste à trouver ce point-là sans retourner toute la maison. Nous partons de loin : quelle ville, quel type de bâtiment ? Puis nous approchons : quelle pièce, quel appareil, quelle plinthe ? Chaque réponse élimine des mètres carrés. À la fin, le traitement tient dans une zone que l’on peut éclairer d’une seule lampe.',
      'L’équipe part de **Saint-Maurice**, dans le Val-de-Marne, un département limitrophe. Elle travaille toute la semaine, dimanche compris, au même tarif en soirée. Si l’insecte sous vos yeux n’est pas une blatte, changez de porte : [punaises de lit en Seine-et-Marne](/punaises-de-lit/seine-et-marne), [puces](/puces/seine-et-marne), [souris](/souris/seine-et-marne), [rats](/deratisation/seine-et-marne), ou [la liste de nos services dans le 77](/zones/seine-et-marne).',
    ],
  },
  chiffres: [
    { valeur: '222 295', texte: 'résidences principales de Seine-et-Marne ont cinq pièces ou plus, soit 37,2 % du total. Dans un grand logement, délimiter la zone touchée compte plus que la quantité de produit.', source: INSEE },
    { valeur: '43,1 %', texte: 'des résidences principales d’Ozoir-la-Ferrière atteignent cette taille. Entre la cuisine et le garage, il faut choisir où poser les premiers pièges.', source: INSEE_OZOIR },
    { valeur: '16,2 %', texte: 'de celles de Champs-sur-Marne n’ont qu’une pièce. À cette échelle, on saute deux crans : la recherche démarre directement au meuble.', source: INSEE_CHAMPS },
    { valeur: '6 mm', texte: 'environ : la longueur d’une capsule d’œufs de blatte germanique. C’est l’un des plus petits indices à repérer, et on le balaie facilement sans le voir.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Premier cran, la carte : huit morceaux de Seine-et-Marne pour localiser vos cafards',
    intro: 'Dix villes du département ont leur propre page. Pour les autres, ce découpage indique à quel cran commencer : par l’immeuble, par l’étage, par la pièce ou par un appareil. Les pourcentages décrivent les logements, ils ne disent rien des infestations.',
    zones: [
      {
        nom: 'Champs-sur-Marne, Noisiel, Lognes, Torcy : commencer par l’étage',
        texte: 'Quatre gares du RER A, trois quarts d’appartements ou presque, et un même âge : 66,5 % des résidences principales de **Noisiel**, 57,5 % de celles de **Torcy** et 56,0 % à **Lognes** ont été achevées de 1971 à 1990. [Champs-sur-Marne](/cafards/champs-sur-marne) et Noisiel ajoutent une forte part de logements d’une pièce, 16,2 % et 15,7 %. Notez l’étage et la position de la cuisine : avec ces deux repères, la recherche passe tout de suite à la gaine et à l’électroménager. La taille du logement fait le reste, et la page de Champs y consacre ses explications.',
        photo: photoVille('torcy', 'carre-fleuri.jpg', 'La résidence du Carré Fleuri dans la ville nouvelle de Torcy', 'Le **Carré Fleuri** à Torcy : dans une ville où trois logements sur quatre sont des appartements, l’étage est le premier renseignement utile.', 'Griolin', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_r%C3%A9sidence_le_Carr%C3%A9_Fleuri.JPG'),
      },
      {
        nom: 'Bussy-Saint-Georges, Montévrain, Lagny : commencer par ce qui vient d’arriver',
        texte: 'À **Montévrain**, 65,4 % des résidences principales ont été livrées entre 2006 et 2020 et 17,4 % des ménages sont là depuis moins de deux ans. À [Bussy-Saint-Georges](/cafards/bussy-saint-georges), la tranche 1991 à 2005 pèse 58,4 %. Chez un ménage installé depuis peu, l’enquête ouvre d’abord les derniers cartons et le dernier appareil branché. **Lagny-sur-Marne** suit un autre calendrier, avec 28,1 % de logements d’après-guerre. Bussy et Montévrain réunissent huit hôtels et 862 chambres : là, le premier cran est le registre des chambres.',
        photo: photoVille('montevrain', 'jardins-terrasses.jpg', 'Un chemin des jardins en terrasses entre les résidences de Montévrain', 'Entre les résidences de **Montévrain** : près de deux résidences principales sur trois datent de 2006 à 2020, on interroge donc les arrivages avant les murs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Jardins_Terrasses_Mont%C3%A9vrain_-_Mont%C3%A9vrain_(FR77)_-_2025-08-09_-_2.jpg'),
      },
      {
        nom: 'Chelles, Vaires, Villeparisis, Claye-Souilly, Mitry-Mory : commencer par la question « maison ou immeuble ? »',
        texte: 'Dans ce nord-ouest, le nom de la ville ne suffit pas. [Chelles](/cafards/chelles) compte 41,3 % de maisons, [Villeparisis](/cafards/villeparisis) 42,5 %, **Vaires-sur-Marne** 39,8 %. Les maisons passent devant à **Claye-Souilly** (53,4 %) et surtout à **Mitry-Mory** (64,4 %). Deux abonnés de la même gare peuvent donc demander deux recherches opposées. En immeuble, on regarde qui se trouve de l’autre côté de la cloison ; en maison, on compte les points d’eau, du sous-sol à la salle de bains du haut.',
        photo: photoVille('claye-souilly', 'beuvronne.jpg', 'La rivière Beuvronne entre les maisons de Claye-Souilly', 'La **Beuvronne** à Claye-Souilly : ici, un peu plus d’un logement sur deux est une maison, avec ses propres évacuations à passer en revue.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Beuvronne_-_Claye-Souilly_(FR77)_-_2022-10-16_-_1.jpg'),
      },
      {
        nom: 'Meaux, Coulommiers et les bourgs de l’est : commencer par le bâtiment',
        texte: '[Meaux](/cafards/meaux) est la ville la plus peuplée du département, avec 56 905 habitants et 80,0 % d’appartements ; elle garde tout de même 4 781 maisons. **Coulommiers** penche moins nettement vers l’immeuble (64,3 %) et 10,9 % de ses résidences principales ont été construites de 1919 à 1945. À Coulommiers comme vers **La Ferté-sous-Jouarre**, Nangis ou **Provins**, aucune page de ville n’existe encore. Décrivez-nous le bâtiment : nombre de logements, commerce au rez-de-chaussée ou non, cave ou terre-plein. Ce portrait en trois lignes remplace la page manquante.',
        photo: photoVille('coulommiers', 'theatre.jpg', 'La façade du théâtre municipal de Coulommiers', 'Le **théâtre de Coulommiers** : à l’est du 77, une description précise du bâtiment fait gagner la première étape.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Coulommiers_theatre.jpg'),
      },
      {
        nom: 'Pontault-Combault, Roissy-en-Brie, Ozoir, Brie-Comte-Robert : commencer par compter les pièces',
        texte: 'Sur la ligne du RER E, le logement prend ses aises : cinq pièces ou plus pour 38,1 % des résidences principales de **Roissy-en-Brie** et 43,1 % de celles d’**Ozoir-la-Ferrière**. [Pontault-Combault](/cafards/pontault-combault) se partage presque à égalité entre appartements (51,4 %) et maisons (48,1 %). **Brie-Comte-Robert**, à l’écart de cette ligne, change la donne : 61,6 % d’appartements, et un quart de deux-pièces ou presque (23,7 %). Dans une maison de six pièces, dressez la liste de celles où l’insecte n’a jamais été vu. C’est la façon la plus rapide de rétrécir la visite.',
        photo: photoVille('roissy-en-brie', 'vue-2024.jpg', 'Vue aérienne de Roissy-en-Brie en 2024', '**Roissy-en-Brie** vue du ciel : de cette hauteur, on ne voit que des toits. Le technicien, lui, finira à genoux devant un meuble.', 'Matgrt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Roissy-en-Brie_Vue_a%C3%A9rienne_(2024).jpg'),
      },
      {
        nom: 'Savigny-le-Temple, Combs-la-Ville, Moissy-Cramayel, Lieusaint : commencer par la pièce d’eau',
        texte: 'Dans le secteur de Sénart, 48,6 % des résidences principales de [Savigny-le-Temple](/cafards/savigny-le-temple), 46,6 % de celles de **Moissy-Cramayel** et 44,1 % à [Combs-la-Ville](/cafards/combs-la-ville) datent de 1971 à 1990. Savigny et Combs comptent un peu plus de maisons que d’appartements. **Lieusaint** est plus jeune (34,0 % de 2006 à 2020) et compte davantage de logements d’une pièce (12,2 %). Un point commun à vérifier partout : l’évacuation que l’on ne voit jamais, derrière la machine à laver ou sous le receveur de douche.',
        photo: photoVille('lieusaint', 'canal.jpg', 'Le canal central de Carré Sénart bordé d’immeubles à Lieusaint', 'Le **canal de Carré Sénart** à Lieusaint : dans un secteur bâti pour une bonne part après 1970, la pièce d’eau est un bon premier arrêt.', 'Poudou99', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Canaux_de_Carr%C3%A9_S%C3%A9nart_-_Canal_Sud_et_canal_central_Sud_-_IMG_0102.jpg'),
      },
      {
        nom: 'Melun, Dammarie-les-Lys, Le Mée-sur-Seine, Saint-Fargeau-Ponthierry : commencer par le gestionnaire',
        texte: '[Melun](/cafards/melun) détient la part d’appartements la plus haute des trente villes que nous avons comparées dans le 77 : 84,4 %. Les locataires y représentent 68,5 % des ménages. Au **Mée-sur-Seine**, 36,8 % des ménages louent un logement HLM vide ; à [Dammarie-les-Lys](/cafards/dammarie-les-lys), 32,6 %. Un seul gestionnaire peut donc avoir la vue d’ensemble qui manque à chaque locataire. **Saint-Fargeau-Ponthierry**, avec 51,4 % de maisons, revient à une recherche menée chez soi, du compteur d’eau à l’évier.',
        photo: photoVille('le-mee-sur-seine', 'plein-ciel.jpg', 'La tour et les immeubles du quartier Plein-Ciel au Mée-sur-Seine', 'Le quartier **Plein-Ciel** au Mée-sur-Seine : le gestionnaire voit l’ensemble des signalements, chaque habitant n’en voit qu’un.', 'Popolon', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Le_M%C3%A9e-sur-Seine.Plein_ciel.jpg'),
      },
      {
        nom: 'Fontainebleau, Avon, Nemours, Montereau et le Gâtinais : commencer par la porte la plus ancienne',
        texte: '**Fontainebleau** garde 23,2 % de résidences principales d’avant 1919, **Nemours** 15,8 %. La première accueille aussi 12 hôtels, plus qu’aucune autre des trente villes comparées, et 51,5 % de ménages d’une seule personne. **Avon** est surtout faite d’appartements (77,2 %), **Montereau-Fault-Yonne** de locataires (71,7 %). Aucune de ces villes n’a de page cafards à ce stade, mais nous y intervenons. Dans une maison ancienne, demandez-vous quelle ouverture n’a jamais été reprise : trappe, soupirail, passage de tuyau. La recherche peut partir de là.',
        photo: photoVille('nemours', 'fromonville.jpg', 'Les résidences du quai de Fromonville le long du Loing à Nemours', 'Le **quai de Fromonville** à Nemours : au sud du département, un détail de construction en dit plus long que l’adresse.', 'Baidax', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:2025-05-10_13-11-44_-_Nemours_-_Loing.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Dernier cran, l’insecte : quatre échelles pour identifier un cafard en Seine-et-Marne',
    intro: 'Deux adultes, un étui, un jeune : voici ce que l’on peut trouver dans un logement du 77, avec sa taille. La taille est un bon juge : posez une pièce de monnaie ou une règle à côté avant de photographier, et l’hésitation disparaît.',
    items: [
      {
        nom: 'Un centimètre et demi : la blatte germanique',
        texte: 'De 13 à 16 mm à l’âge adulte, d’un brun clair, avec deux bandes foncées en arrière de la tête. Elle vit à l’intérieur : cuisine, salle de bains, socle d’un appareil. Sa force est le nombre : l’UC IPM évalue à plus de **30 000** la descendance possible d’une femelle en une année. Un seul individu mérite un piège, même dans une grande maison ([portrait du petit cafard marron](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: '**Blatte germanique** : elle tient sur un ongle, et son territoire se réduit parfois à un seul meuble.' },
      },
      {
        nom: 'Jusqu’à trois centimètres : la blatte orientale',
        texte: 'Comptez **18 à 29 mm**, une robe marron foncé à noire et une allure traînante. Elle ne vole pas. Cave, égout, canalisation : elle aime les niveaux bas. Avec elle, inutile de démonter la cuisine en premier. On part de la bonde du garage, du regard, de la buanderie. Une espèce mal identifiée envoie la recherche au mauvais étage ([tout sur le cafard noir](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: '**Blatte orientale**, jeunes et adultes : sa présence fait descendre l’enquête d’un niveau.' },
      },
      {
        nom: 'Six millimètres : l’oothèque',
        texte: 'Une petite gousse brune que l’on prend pour un grain de blé ou un éclat de bois. Celle de la blatte germanique renferme une trentaine d’œufs, 18 à 50 selon les pontes. La femelle la transporte jusqu’aux abords de l’éclosion, au terme d’environ trente jours. Vous en trouvez une ? Scotchez-la sur une feuille et marquez l’endroit exact ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** encore accrochée à sa mère : six millimètres qui expliquent une réapparition un mois plus tard.' },
      },
      {
        nom: 'Trois millimètres : la jeune blatte',
        texte: 'Sombre, dépourvue d’ailes, vive malgré sa taille. C’est l’indice le plus précieux de la série, car une si petite bête ne s’aventure pas loin de son abri. Trois jeunes sous le même tiroir, et la maison de sept pièces se résume à un caisson. Un téléphone en mode macro suffit pour les montrer ([à quoi ressemble un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : plus l’insecte est petit, plus la cachette est proche.' },
      },
    ],
  },
  local: {
    titre: 'De la maison à la fente : comment réduire la zone à fouiller quand on a de l’espace en Seine-et-Marne',
    paras: [
      '**La maison, d’abord.** Le département en compte **365 163**. Sur le papier, chacune offre des dizaines de recoins. En pratique, trois questions en écartent la plus grande part : où y a-t-il de l’eau, où fait-il tiède jour et nuit, où trouve-t-on à manger ? Une chambre d’amis froide et vide n’a aucune des trois réponses. La cuisine les réunit toutes. Entre les deux viennent la buanderie, le cellier et le garage où tourne un deuxième réfrigérateur.',
      '**La pièce, ensuite.** Posez les pièges aux quatre coins de la carte, pas au hasard : un sous l’évier, un derrière le réfrigérateur, un près du lave-linge, un au garage. Datez-les. Après quelques nuits, l’un sera plus garni que les autres, et les pièges vides sont tout aussi utiles. Ils vous disent où ne pas traiter. Une maison de Combs et un appartement de Melun suivent la même logique, seul le nombre de plaquettes change.',
      '**Le meuble, après.** Dans la pièce désignée, on ouvre l’appareil ou le caisson le plus proche du piège rempli. On cherche des points noirs semblables à du café moulu, des mues translucides, une capsule. Les traces convergent vers un angle, une charnière, le joint d’une porte. À ce stade, la recherche en Seine-et-Marne n’a plus rien de départemental : elle mesure soixante centimètres de large.',
      '**La fente, enfin.** C’est là que l’appât travaille. Quelques points au bon endroit pèsent plus lourd qu’un tube entier étalé dans toute la maison. L’inverse existe aussi : une colonie ancienne peut occuper plusieurs refuges, et il faut alors remonter d’un cran pour vérifier la pièce voisine, ou le logement d’à côté en immeuble. Descendre, remonter, comparer : voilà toute la méthode ([d’où viennent les cafards d’un logement](/blog/cafards-appartement-causes-solutions)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards en Seine-et-Marne (77) : quatre crans, du téléphone à la plinthe',
    etapes: [
      { t: 'À distance : écarter l’inutile', x: 'Commune, maison ou immeuble, nombre de pièces, photo de l’insecte et du lieu où il était. Ces éléments permettent de nommer l’espèce la plus probable et de préparer le matériel. Un T1 ou un T2 se traite **dès 120 € TTC** ; une maison ou un local fait l’objet d’un devis gratuit ([détail des tarifs](/tarifs/cafards)).' },
      { t: 'Sur place : délimiter', x: 'Le technicien commence par vos pièges ou, à défaut, par les trois points chauds de la cuisine. Il élargit tant que des traces apparaissent, puis il s’arrête. Vous savez alors quelles pièces sont concernées et lesquelles ne le sont pas.' },
      { t: 'Dans la zone : traiter', x: 'Le **gel appât** est déposé au plus près des refuges. La **vapeur sèche** complète le travail sur les matériaux qui la supportent. Une **pulvérisation ciblée** d’insecticide professionnel peut s’ajouter en sous-sol ou sur un foyer étendu. Le technicien est titulaire du Certibiocide.' },
      { t: 'Après : vérifier puis fermer', x: 'Le calendrier de contrôle est celui de votre devis. Quand les captures cessent, les fentes repérées sont colmatées. Vous conservez une **attestation** et une **garantie d’un an** sur les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards en Seine-et-Marne (77) : cinq exemples types où la recherche se resserre',
    cas: [
      { t: 'Exemple type : six pièces, un seul coupable', x: 'Imaginons une maison d’Ozoir où l’on a vu un insecte au salon, un autre dans l’escalier. Tout semble pris. Quatre pièges plus tard, un seul se remplit, au garage, contre le vieux congélateur. Le salon n’était qu’un lieu de passage. Le traitement concerne l’appareil et son mur, pas l’étage.' },
      { t: 'Exemple type : le studio où tout se touche', x: 'Chambre d’étudiant, plaque de cuisson à un mètre du lit. Inutile de chercher la bonne pièce, il n’y en a qu’une. Le technicien ouvre le caisson de la plaque et le bas du réfrigérateur. Deux refuges, un traitement en quelques points de gel, un lit que l’on écarte du mur.' },
      { t: 'Exemple type : l’immeuble qui paraît entièrement touché', x: 'Sept signalements dans une résidence, trois cages d’escalier. Reportés sur un plan, cinq s’alignent sur la même descente d’eau. Le gestionnaire fait contrôler cette colonne en premier. Les deux signalements isolés ont chacun leur explication, et le traitement ne s’étend pas aux trois cages.' },
      { t: 'Exemple type : le grand hôtel et le petit local', x: 'Un client se plaint d’un insecte au deuxième étage. Fermer tout le niveau semblerait logique. Les relevés conduisent pourtant à l’office où l’on range les bouilloires et les plateaux. Le traitement porte sur ce local et la chambre signalée.' },
      { t: 'Exemple type : la maison ouverte le samedi', x: 'Dans le Gâtinais, une famille ne vient que deux jours sur sept. Les pièges restent en place la semaine et livrent leur réponse le week-end suivant. L’absence, ici, sert l’enquête : personne n’a déplacé une plaquette ni renversé une gamelle.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards en Seine-et-Marne : qui règle la note, selon l’endroit où s’arrête la zone touchée ?',
    paras: [
      'Avec **364 813 ménages propriétaires** de leur logement, soit 61,1 % (Insee, 2023), le cas de figure le plus simple domine : la zone touchée s’arrête aux murs de la maison, et celui qui la possède commande le traitement. En copropriété, la limite est la porte palière. Au-delà commencent la gaine, le hall et la cave commune, dont le syndic a la charge.',
      'Le département compte aussi **221 366 ménages locataires**, dont 95 523 dans un HLM loué vide. Pour eux, l’article 6 de la loi du 6 juillet 1989 oblige le bailleur à remettre un logement décent, exempt de toute infestation de nuisibles et de parasites. Prévenez-le par écrit, avec la date, les photos et la pièce. Un signalement précis (« sous l’évier, trois soirs de suite ») obtient une réponse plus utile qu’un « il y a des cafards ».',
      'Traiter les parties communes a un coût, que le règlement des charges permet de récupérer auprès des locataires, selon service-public.fr. En cas de désaccord sur l’origine, faites-vous expliquer vos droits par l’**ADIL**, gratuitement, ou saisissez un **conciliateur de justice**, qui aide à trouver une entente sans rendre de jugement ([locataire, propriétaire, copropriété : les règles](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Par quelle pièce commencer quand on cherche des cafards dans une grande maison du 77 ?', a: 'Par la cuisine, puis par toute pièce qui réunit de l’eau et un moteur tiède : buanderie, cellier, garage équipé d’un congélateur. Les chambres viennent en dernier. Si vous avez vu l’insecte ailleurs, notez l’endroit, mais posez quand même les pièges près des appareils.' },
    { q: 'Quelles sont les dix villes de Seine-et-Marne qui ont leur page cafards ?', a: '[Meaux](/cafards/meaux), [Chelles](/cafards/chelles), [Melun](/cafards/melun), [Pontault-Combault](/cafards/pontault-combault), [Savigny-le-Temple](/cafards/savigny-le-temple), [Bussy-Saint-Georges](/cafards/bussy-saint-georges), [Champs-sur-Marne](/cafards/champs-sur-marne), [Villeparisis](/cafards/villeparisis), [Dammarie-les-Lys](/cafards/dammarie-les-lys) et [Combs-la-Ville](/cafards/combs-la-ville). Les 497 autres communes sont desservies aussi.' },
    { q: 'Venez-vous jusqu’à Provins, Nemours ou Montereau-Fault-Yonne ?', a: 'Oui, tout le département est desservi, de la limite du Val-d’Oise à celle de l’Yonne. Nous vous indiquons au téléphone quand un passage est possible. Pour les secteurs les plus éloignés, une bonne description et deux ou trois photos évitent de revenir avec un autre matériel.' },
    { q: 'Le prix dépend-il du nombre de kilomètres depuis Saint-Maurice ?', a: 'Le tarif de départ est le même partout dans le 77 : dès 120 € TTC pour un T1 ou un T2. Une maison, un immeuble ou un commerce passent par un devis gratuit, chiffré selon les pièces à traiter. Vous connaissez la somme complète avant de donner votre accord.' },
    { q: 'Faut-il vider toute la maison avant la visite ?', a: 'Non, et mieux vaut l’éviter. Déménager des placards entiers déplace les insectes et brouille les traces. Dégagez seulement le dessous de l’évier, les abords du réfrigérateur et l’endroit des observations. Le technicien vous dira s’il faut ouvrir autre chose.' },
    { q: 'J’ai un deuxième réfrigérateur au garage : peut-il abriter des cafards ?', a: 'Oui. Son moteur dégage de la chaleur et son bac recueille de l’eau, deux choses que recherche la blatte germanique. Tirez-le de trente centimètres, éclairez la grille arrière et glissez un piège dessous. S’il vient d’une autre maison, commencez même par lui.' },
    { q: 'Un cafard peut-il arriver chez moi dans le coffre de la voiture ?', a: 'C’est possible, caché dans un carton de courses, une glacière ou un appareil acheté d’occasion. Il ne s’agit pas de traiter la voiture, mais de contrôler ce qui en sort. Ouvrez les emballages près de la porte, pliez-les aussitôt et ne les gardez pas au cellier.' },
    { q: 'Une maison avec assainissement individuel est-elle davantage exposée ?', a: 'Nous ne connaissons aucune mesure qui l’établisse. La blatte orientale vit dans les canalisations et les endroits humides, quel que soit le système. Vérifiez que les regards ferment bien, que les siphons contiennent de l’eau et qu’aucune évacuation abandonnée ne reste ouverte.' },
    { q: 'Faut-il jeter les croquettes et les graines stockées au cellier ?', a: 'Pas forcément. Inspectez le sac, sa couture et le sol dessous. Si rien n’y vit, versez le contenu dans un bac rigide à couvercle. Un sac entamé posé par terre offre à la fois le repas et l’abri ; un bac fermé, surélevé, retire les deux.' },
    { q: 'Dans une maison à étage, combien de pièges faut-il installer ?', a: 'Commencez par un piège à chaque point d’eau et un à côté de chaque appareil toujours branché. Pour une maison de deux niveaux, cela en fait six à huit. Numérotez-les et reportez-les sur un croquis : sans plan, on oublie vite lequel était vide.' },
    { q: 'J’habite un studio près du campus de Champs ou à Noisiel : la recherche est-elle plus rapide ?', a: 'La zone est plus petite, donc oui, en général. Mais un studio partage ses murs et ses tuyaux avec d’autres logements. Signalez l’insecte au bailleur ou au gestionnaire de la résidence en même temps que vous nous écrivez, pour qu’il puisse interroger les voisins de colonne.' },
    { q: 'À Melun ou à Meaux, un appartement traité seul peut-il suffire ?', a: 'Oui, si les logements qui l’entourent n’ont pas d’activité. Quelques pièges chez les voisins immédiats le montrent. Sinon, il faut remonter d’un cran et raisonner par colonne avec le gestionnaire. La décision se prend sur des captures, pas sur la réputation d’un immeuble.' },
    { q: 'Notre résidence compte plusieurs bâtiments : comment savoir lequel traiter ?', a: 'Reportez chaque signalement sur un plan, avec l’étage et la porte. Les points se regroupent, ou non. Un groupe désigne une cage à contrôler ; des points dispersés appellent des visites séparées. Le gestionnaire reçoit ensuite un devis fondé sur les logements retenus.' },
    { q: 'Comment inspecter un hôtel de cent chambres sans tout fermer ?', a: 'On part de la chambre signalée, de ses voisines et des locaux qui les desservent : lingerie, office, bagagerie. Le département compte 130 hôtels et 15 304 chambres, soit près de 118 par établissement en moyenne. À cette taille, ouvrir toutes les portes n’aurait pas de sens.' },
    { q: 'Mon entreprise occupe un très grand bâtiment : où chercher les cafards ?', a: 'Là où des personnes mangent et boivent. Salle de pause, distributeurs, vestiaires, local à poubelles : ces quelques mètres carrés passent avant le reste du site. Donnez-nous le plan et les horaires des équipes. Nous plaçons des pièges, puis le traitement suit ce qu’ils indiquent.' },
    { q: 'Je ne suis chez moi que le week-end : peut-on organiser un traitement ?', a: 'Oui, l’équipe se déplace le samedi et le dimanche sans supplément. Laissez les pièges en place entre deux séjours et photographiez-les en arrivant. Pensez au contrôle : convenez dès le devis d’une date où quelqu’un pourra ouvrir.' },
    { q: 'La maison a passé l’hiver sans chauffage : la recherche est-elle encore utile ?', a: 'Oui. Selon l’université Rutgers, les jeunes blattes germaniques n’arrivent plus à l’âge adulte au-dessous de 15 °C. Cela freine une colonie, sans prouver qu’elle est éteinte. Contrôlez en priorité ce qui est resté branché, puis laissez des pièges pendant tout votre séjour.' },
    { q: 'Peut-on mettre du gel dans toutes les pièces pour être tranquille ?', a: 'Ce serait du gaspillage. Loin des refuges, l’appât sèche sans être consommé, et personne ne sait plus où regarder. Mieux vaut peu de points, bien placés, que l’on peut recontrôler. Notre article explique [pourquoi un gel anti-cafard échoue](/blog/gel-anti-cafard-ne-marche-pas).' },
    { q: 'Au bout de combien de temps la zone touchée commence-t-elle à diminuer ?', a: 'Avec un gel, l’UC IPM parle de sept jours ou davantage avant une baisse nette. Une capsule présente avant le traitement peut encore éclore plus tard. Le bon signe est un piège qui reste vide plusieurs semaines, dans la zone traitée comme à sa périphérie.' },
    { q: 'Que faire si les insectes réapparaissent dans une autre pièce ?', a: 'Photographiez et datez, sans rien pulvériser. Il peut s’agir d’un second refuge, d’un objet déplacé ou d’une nouvelle entrée. La garantie d’un an concerne les pièces traitées ; pour une pièce restée hors du devis, nous vous disons clairement ce qui change avant d’intervenir.' },
    { q: 'J’habite près d’une limite départementale : quelle page me concerne ?', a: 'Au nord-ouest, voyez [les cafards en Seine-Saint-Denis](/cafards/seine-saint-denis) et [dans le Val-d’Oise](/cafards/val-d-oise) ; à l’ouest, [le Val-de-Marne](/cafards/val-de-marne) et [l’Essonne](/cafards/essonne). Le numéro reste le même, le tarif de départ aussi.' },
  ],
  faqComplete: true,
  sources: [INSEE, INSEE_OZOIR, INSEE_CHAMPS, COMMUNES, GEO_DEP, WIKI_77, WIKI_GERMANIQUE, WIKI_ORIENTALE, UC_IPM, RUTGERS_1322, LOI_89_CAF, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Cafards en Seine-et-Marne (77) : l’échelle en sept barreaux',
      points: [
        '**Le département** : 507 communes, toutes desservies, dont dix avec une page dédiée.',
        '**Le bâtiment** : une maison se fouille de bas en haut, un immeuble se lit par colonne.',
        '**La pièce** : eau, chaleur et nourriture réunies, voilà la première à piéger.',
        '**Le meuble** : le piège le plus rempli désigne le caisson à ouvrir.',
        '**La fente** : c’est là que se joue le traitement, avec très peu d’appât.',
        '**Le prix** : dès 120 € TTC en T1 ou T2, devis gratuit au-dessus.',
        '**La suite** : contrôle prévu au devis, attestation, un an de garantie.',
      ],
    },
    barometre: 'Nous citons ici des surfaces, des pièces, des dates et des hôtels. Ce sont des données de l’Insee sur le logement. Il n’existe pas, à notre connaissance, de carte des cafards en Seine-et-Marne, et cette page n’en dessine pas une. Un pourcentage élevé signale une façon de chercher, jamais une ville à éviter.',
    interventionNote: 'Ces clichés de chantier ont été pris en Île-de-France et ne désignent aucune commune du 77. Regardez-les pour ce qu’ils montrent : l’étroitesse des cachettes. Notre page [traitement des cafards et des blattes](/services/cafards-blattes) reprend chaque geste.',
    methodes: {
      titre: 'À chaque échelle son outil : comment nous traitons les cafards dans une maison ou un immeuble du 77',
      intro: 'Certains outils servent à voir large, d’autres à agir petit. Employés dans le désordre, ils se gênent et le traitement traîne. Voici leur place, de la vue d’ensemble au dernier millimètre.',
      items: [
        { t: 'Le croquis : pour la maison entière', x: 'Une feuille, les niveaux, les points d’eau, les appareils branchés en continu. Il paraît modeste. Il évite cependant de fouiller deux fois la même pièce et d’en oublier une troisième.' },
        { t: 'Le piège collant : pour choisir la pièce', x: 'Il capture quelques insectes, mais on l’installe surtout pour comparer. Même modèle, même nuit, plusieurs emplacements : l’écart entre deux plaquettes vaut mieux qu’une intuition.' },
        { t: 'Le gel appât : pour le meuble et la fente', x: 'L’insecte le consomme près de son abri. D’après l’UC IPM, il donne de meilleurs résultats que les pulvérisations. Il faut le laisser en place et ne rien vaporiser autour.' },
        { t: 'La vapeur ou la pulvérisation ciblée : pour une surface limitée', x: 'La vapeur sèche convient au carrelage, au métal et aux joints sains. L’insecticide professionnel concerne plutôt un sous-sol, un local bas ou un foyer étendu, avec une consigne d’accès donnée avant de commencer.' },
        { t: 'Le mastic : pour le dernier millimètre', x: 'Une fois la zone calme, on bouche le tour du tuyau, l’angle du meuble, la fissure de plinthe. Fermer trop tôt pousserait les survivants à ressortir par un autre côté.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous confier vos cafards quand on vit dans le plus vaste département francilien',
      items: [
        { t: 'On trie avant de rouler', x: 'Photos et questions précèdent le rendez-vous. Si l’image montre un autre insecte, vous le savez sans payer de visite.' },
        { t: 'On vous montre la limite', x: 'Vous voyez jusqu’où vont les traces. Les pièces indemnes restent en dehors du traitement et du devis.' },
        { t: 'On garde le même tarif d’un bout à l’autre', x: 'Soir, week-end, bourg de l’est ou ville de l’ouest : le prix de départ ne bouge pas.' },
        { t: 'On emploie des produits réservés à des personnes formées', x: 'Le **Certibiocide** est la certification exigée pour les biocides professionnels, et nos techniciens la détiennent.' },
        { t: 'On écrit ce qui a été fait', x: 'L’attestation mentionne la date, les pièces et le traitement. Un bailleur, un syndic ou un acheteur peut la lire sans explication.' },
        { t: 'On reste joignable un an', x: 'La garantie couvre douze mois. Si l’activité reprend dans une pièce traitée, une photo rouvre le dossier.' },
      ],
    },
    attente: {
      titre: 'Avant le rendez-vous en Seine-et-Marne : resserrer la piste des cafards sans la brouiller',
      faire: [
        'Dessiner la **maison ou l’appartement** et y placer chaque observation.',
        'Marquer d’un bout de ruban l’**endroit exact** où l’insecte a disparu.',
        'Relever la **marque de l’appareil** suspect et la façon dont il s’ouvre.',
        'Vérifier la **pièce que l’on oublie** : local de chaudière, arrière-cuisine, atelier.',
        'Préparer un **passage libre** jusqu’au mur, sur la largeur d’une personne.',
      ],
      eviter: [
        'Répartir du **gel dans toute la maison** pour se rassurer.',
        'Déplacer le **réfrigérateur du garage** vers la cuisine avant le contrôle.',
        'Secouer un **carton douteux** à l’intérieur, même au-dessus d’une bassine.',
        'Allumer un **fumigène** dans une seule pièce en fermant la porte.',
        'Nettoyer les **points noirs** avant de les avoir pris en photo.',
      ],
      note: 'Le fumigène donne l’impression d’agir partout à la fois. C’est justement son défaut : il disperse au lieu de resserrer. Voir [ce que fait vraiment un fumigène anti-cafard](/blog/fumigene-anti-cafard).',
    },
    tarifsIntro: 'En Seine-et-Marne, six résidences principales sur dix ont quatre pièces ou plus (22,8 % en ont quatre, 37,2 % cinq ou davantage). Pour ces logements, un prix à la surface serait injuste : une seule pièce peut être touchée. Le devis gratuit chiffre donc la zone réelle. Les petits logements disposent d’un tarif de départ connu.',
    garantie: {
      titre: 'Un an de garantie contre les cafards dans le 77 : le périmètre, noir sur blanc',
      paras: [
        'Une garantie vaut par sa précision. La nôtre court pendant un an et porte sur les pièces inscrites au traitement. Gardez le croquis avec l’attestation : si une blatte se montre dans la zone, nous savons immédiatement où reprendre. Si elle se montre ailleurs, le plan dit que la piste est nouvelle.',
        'En Seine-et-Marne, **288 995 ménages** vivent dans le même logement depuis dix ans ou plus. À ce rythme, on oublie vite quel mur a été percé et quel meuble est venu de chez un proche. Rangez les papiers du traitement avec ceux de la chaudière : on les cherche rarement, mais on sait où ils sont.',
      ],
    },
    pros: {
      titre: 'Professionnels de Seine-et-Marne : cibler les locaux où les cafards ont de quoi vivre',
      intro: 'Zones d’activité, tourisme, bourgs commerçants : les bâtiments du 77 peuvent être très grands. La surveillance, elle, se concentre sur quelques locaux. Nos [services aux professionnels](/professionnels) s’adaptent à vos horaires.',
      items: [
        { t: 'Hôtels', x: 'Fontainebleau aligne 12 établissements, Torcy 5, Bussy, Meaux et Montévrain 4 chacune. Quelle que soit la taille, la surveillance suit trois lieux : les chambres signalées, la lingerie et le petit-déjeuner.' },
        { t: 'Restaurants et métiers de bouche', x: 'Le règlement (CE) 852/2004 impose des procédures contre les nuisibles. Le plan des pièges désigne la plonge, le froid et la réserve ; les relevés datés se rangent avec vos documents d’hygiène ([construire un plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Bailleurs et syndics', x: 'Un plan par résidence, un point par signalement, puis un devis limité aux cages concernées. L’assemblée ou le conseil syndical voit d’un coup d’œil pourquoi on traite ici et pas là.' },
        { t: 'Bureaux, foyers, Ehpad', x: 'Tisanerie, cuisine d’étage et local de plonge passent les premiers. L’horaire est fixé avec le responsable du site, qui reçoit la liste des pièces à libérer.' },
      ],
    },
    prevention: {
      titre: 'Garder de l’espace sans loger de cafards : cinq habitudes pour les maisons et appartements du 77',
      items: [
        { t: 'Réserver un coin à l’inspection', x: 'Une table près de l’entrée ou du garage, une bonne lampe. Tout appareil d’occasion y passe avant de rejoindre une pièce chauffée.' },
        { t: 'Limiter les réserves au sol', x: 'Packs, sacs et cartons montent sur une étagère. Le balai passe dessous, et un intrus n’a plus de toit.' },
        { t: 'Visiter le garage une fois par saison', x: 'Tirer le congélateur, vider le bac d’eau, regarder la bonde. Dix minutes suffisent, et c’est l’endroit que l’on néglige le plus facilement.' },
        { t: 'Faire couler l’eau dans la salle de bains d’amis', x: 'Un siphon sec laisse un conduit ouvert. Un verre d’eau tous les quinze jours maintient la barrière ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
        { t: 'Garder deux pièges témoins', x: 'L’un sous l’évier, l’autre à côté de l’appareil le plus ancien. Tant qu’ils restent vides, vous n’avez rien à chercher.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards en Seine-et-Marne (77) : d’abord la pièce sensible, le reste après',
      paras: [
        'Une **urgence** se mesure à la pièce touchée, pas au nombre de kilomètres. Cuisine de restaurant avant l’ouverture, chambre d’un nourrisson, logement d’une personne asthmatique (les blattes produisent des allergènes) : isolez cette pièce, retirez la nourriture, écartez le lit du mur. Puis téléphonez au **07 68 07 72 19**, tous les jours de la semaine.',
        'Dites la commune en premier, la pièce en second. L’**exterminateur** pourra vous proposer le créneau disponible et vous indiquer quoi faire d’ici là. Pour une **urgence** en immeuble, joignez aussi le gardien ou le syndic, qui peuvent faire ouvrir la gaine et la cave.',
      ],
    },
    mairieNote: 'Dans les 507 communes de Seine-et-Marne, la mairie agit sur la voie publique et dans ses bâtiments ; l’intérieur d’un logement relève du **propriétaire** ou du **bailleur**, et les parties communes du **syndic**. Pour un immeuble dont l’état général inquiète, demandez à votre mairie quel service reçoit les signalements d’hygiène.',
  },
}

export default fiche
