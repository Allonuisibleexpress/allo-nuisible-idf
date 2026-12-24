// Puces en Seine-et-Marne (77) : page département écrite le 24/12/2026. Fil conducteur : l’espace (grandes maisons, annexes, bourgs, lisières,
// villes nouvelles, animaux de plein air) et ce qu’il change à la recherche du foyer de puces.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et villes comparées), dossier maquettes/outils/derat-blocs/dossiers/seine-et-marne.txt
// (superficie, agriculture, régions, départements limitrophes). L’Insee mesure des logements et des ménages, jamais des puces, des jardins ni des animaux.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('77', 'Seine-et-Marne')
const COMMUNES = { label: 'Insee, dossiers complets des villes de Seine-et-Marne comparées ici : types de logements, nombre de pièces, périodes de construction, statut d’occupation (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_77 = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 507 communes de Seine-et-Marne', url: 'https://geo.api.gouv.fr/departements/77/communes?fields=nom,code,population' }
const WIKI_77 = wiki('Seine-et-Marne', 'superficie, part du territoire agricole, Brie et Gâtinais, départements limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Quatre chambres, un cellier, une niche, un abri au fond du terrain et un chat qui ne dit jamais où il va : en Seine-et-Marne, la puce n’est pas plus forte qu’ailleurs, elle a seulement plus d’endroits où s’installer. Avant de traiter, il faut réduire la carte. Voici comment nous passons d’un grand espace à quelques mètres carrés.',
  societe: {
    titre: 'Société de désinsectisation en Seine-et-Marne (77) : trouver le foyer de puces quand la place ne manque pas',
    paras: [
      'À elle seule, la Seine-et-Marne occupe la moitié de la superficie de l’Île-de-France (Wikipédia). On y compte **507 communes**, 1 468 108 habitants et 661 580 logements, dont **55,2 %** de maisons (Insee, 2023). Pour une **société de désinsectisation**, ce paysage pose une question très concrète : où regarder d’abord ? Dans un deux-pièces, on fait vite le tour. Dans une maison de bourg avec cellier, combles et remise, on peut traiter le mauvais bout du terrain.',
      'La puce, elle, ne voyage guère par ses propres moyens. Son saut atteint **33 cm** de long. Tout le reste du trajet, elle le fait sur un animal : chat de la maison, chien de promenade, visiteur nocturne, rongeur de passage. L’espace ne l’éloigne donc pas de vous, il allonge simplement la liste des lieux où elle a pu descendre. Notre travail consiste à raccourcir cette liste avec vous, par quelques questions, avant de sortir le moindre produit.',
      'Notre base se trouve à **Saint-Maurice**, dans le Val-de-Marne, département qui touche la Seine-et-Marne à l’ouest. Les techniciens ont le **Certibiocide** et travaillent tous les jours, soirs et week-ends compris. L’animal est confié au vétérinaire, le logement à nous. Pour d’autres insectes ou des rongeurs, voyez les pages [punaises de lit du 77](/punaises-de-lit/seine-et-marne), [souris du 77](/souris/seine-et-marne) ou l’ensemble de nos [services en Seine-et-Marne](/zones/seine-et-marne).',
    ],
  },
  chiffres: [
    { valeur: '365 163', texte: 'maisons en Seine-et-Marne, soit 55,2 % des logements. Étages, garage, sous-sol : la recherche commence par un choix, celui des endroits que l’on n’ira pas traiter.', source: INSEE },
    { valeur: '43,1 % / 12,6 %', texte: 'part des résidences principales d’au moins cinq pièces : 43,1 % à Ozoir-la-Ferrière, 12,6 % à Melun. Une même puce, deux chantiers de tailles sans rapport.', source: COMMUNES },
    { valeur: '21 438', texte: 'résidences secondaires et logements occasionnels dans le département. Une porte fermée plusieurs semaines n’arrête pas un cocon, elle lui laisse du temps.', source: INSEE },
    { valeur: '33 cm', texte: 'la longueur d’un saut de puce. À l’échelle d’un corps de ferme, c’est presque rien : cherchez l’animal qui a fait la route, vous trouverez l’endroit où elle en est descendue.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces en Seine-et-Marne : huit territoires, du campus de l’ouest aux maisons du Loing',
    intro: 'Ces huit ensembles se distinguent par la place dont disposent les gens et leurs bêtes. Repérez le vôtre, puis ouvrez la page de ville qui parle de votre problème, même si ce n’est pas celle de votre commune : une bonne méthode vaut autant à Provins qu’à Meaux.',
    zones: [
      {
        nom: 'Champs-sur-Marne, Noisiel, Torcy, Lognes : peu de mètres, vite parcourus',
        texte: 'La partie la plus proche de Paris contredit l’image d’un département de maisons. À Champs-sur-Marne, **16,2 %** des résidences principales se résument à une pièce ; à Noisiel, 15,7 %. À Lognes et à Torcy, au moins trois logements sur quatre sont des appartements. Ici, le foyer n’est jamais loin du lit : tapis, panier, dessous de canapé. La difficulté vient plutôt de la vie en étage et des occupants qui se succèdent. Vous changez la moquette ou vous remettez un studio en état ? La page [puces à Champs-sur-Marne](/puces/champs-sur-marne) indique dans quel ordre placer les travaux et le traitement.',
        photo: photoVille('noisiel', 'ferme-buisson.jpg', 'Long bâtiment de brique et de pierre de la Ferme du Buisson à Noisiel, au bord d’une pelouse plantée de grands arbres', 'La **Ferme du Buisson** à Noisiel : un corps de ferme au milieu de la ville nouvelle. Tout autour, on vit surtout en appartement, et la recherche tient en quelques pas.', 'Davric', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_du_Buisson_cour.jpg'),
      },
      {
        nom: 'Bussy-Saint-Georges, Montévrain et Lagny : le récent, l’ancien, la même surprise',
        texte: 'À Montévrain, près de deux résidences principales sur trois datent des années 2006 à 2020, et **17,4 %** des ménages ont emménagé il y a moins de deux ans. Lagny-sur-Marne possède un cœur bien plus âgé. Dans le premier cas, on s’étonne d’avoir des puces ; dans le second, on accuse le plancher. Or c’est l’animal, ou le meuble arrivé avec les cartons, qui fait la différence. Les idées reçues sur le logement neuf sont démontées une à une sur la page [puces à Bussy-Saint-Georges](/puces/bussy-saint-georges).',
        photo: photoVille('bussy-saint-georges', 'allee-ifs.jpg', 'Allée entre deux maisons de ville beiges, bordée d’une haie de laurier et d’une haie fleurie, à Bussy-Saint-Georges', 'L’**allée des Ifs** à Bussy-Saint-Georges, avec ses deux haies face à face. D’un côté à l’autre, un chat n’a que quelques bonds à faire pour changer de famille.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Ifs_-_Bussy-Saint-Georges_(FR77)_-_2025-07-31_-_1.jpg'),
      },
      {
        nom: 'Chelles et Vaires-sur-Marne : la maison de ville et le chemin de halage',
        texte: 'Un peu plus de quatre logements sur dix sont des maisons à Chelles (41,3 %), presque autant à Vaires-sur-Marne (39,8 %). Quand les clôtures se touchent et que le canal sert de promenade, on soupçonne à la fois le chien, le chat d’en face et l’ancien propriétaire. Pour trier ces hypothèses et garder les bonnes preuves au moment d’une location ou d’un achat, lisez [puces à Chelles](/puces/chelles) : états des lieux, photographies et courriers y tiennent la première place.',
        photo: photoVille('chelles', 'canal-arbre.jpg', 'Grand arbre sans feuilles penché au bord du canal de Chelles, le long d’un chemin de promenade', 'Le **canal de Chelles** en hiver et son chemin. Si votre chien y passe chaque matin, contrôlez son pelage avant qu’il ne retrouve le tapis.', 'Benoît Vicart', 'CC0', 'https://commons.wikimedia.org/wiki/File:Canal_Chelles_Arbre.jpg'),
      },
      {
        nom: 'Villeparisis, Mitry-Mory, Claye-Souilly : quand le champ touche le lotissement',
        texte: 'Mitry-Mory rassemble **64,4 %** de maisons, la part la plus haute des trente villes que nous avons comparées, et se partage en plusieurs noyaux séparés par la plaine. Claye-Souilly suit avec 53,4 %, puis Villeparisis avec 42,5 %. Au bout de la rue, un chemin agricole ; au bout du jardin, parfois une autre propriété. Demandez-vous jusqu’où va votre chat, puis où il se repose en route. La page [puces à Villeparisis](/puces/villeparisis) fait la tournée des endroits que l’on néglige dans une maison : buanderie, garage, cellier, coffre de voiture.',
        photo: photoVille('mitry-mory', 'bourg.jpg', 'Vue aérienne du bourg de Mitry-Mory entouré de champs moissonnés', 'Le **bourg de Mitry-Mory** au milieu des champs. Vu d’en haut, l’espace paraît immense ; le foyer de puces, lui, se cache là où un animal s’allonge.', 'Marcofecit', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mitry-Mory,_le_bourg.JPG'),
      },
      {
        nom: 'Meaux, Coulommiers et la Brie de l’est : la ville serrée, le hameau étiré',
        texte: 'Meaux loge en étage : **80,0 %** d’appartements. Coulommiers, au bord du Grand Morin, en compte 64,3 %. Passé leurs limites, le décor s’ouvre sur des villages, des fermes et des maisons de famille, jusqu’à **La Ferté-sous-Jouarre** ou **Provins**. Dans un bourg où tout le monde se connaît, on peut hésiter à appeler, et le problème vieillit. La page [puces à Meaux](/puces/meaux) apprend justement à dater une infestation, du premier bouton au sixième mois. C’est une lecture utile quand on ne sait plus si tout a commencé en juin ou à la Toussaint.',
        photo: photoVille('coulommiers', 'commanderie.jpg', 'Logis de la commanderie des Templiers de Coulommiers, tourelle à bandes de brique et de pierre et grand toit de tuiles', 'La **commanderie de Coulommiers**, ses murs épais et sa tourelle. Dans une maison ancienne de la Brie, ce sont les sols et les recoins occupés par un animal qui nous intéressent.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Commanderie_Coulommiers_logis.jpg'),
      },
      {
        nom: 'Pontault-Combault, Roissy-en-Brie, Ozoir, Brie-Comte-Robert : la maison en lisière',
        texte: 'Entre les forêts de Notre-Dame et d’Armainvilliers, Roissy-en-Brie forme une clairière habitée. Avec Ozoir-la-Ferrière (**59,2 %** de maisons), elle représente bien ce secteur de pavillons où l’on part en balade sans prendre la voiture. Brie-Comte-Robert préfère l’appartement, à 61,6 %. Pontault-Combault hésite, et sa page en tire parti : [puces à Pontault-Combault](/puces/pontault-combault) compare emménagement, jardin, lisière et immeuble. Un mulot rapporté par le chat, un sous-bois après la pluie : notez ce qui s’est passé dehors la semaine précédente.',
        photo: photoVille('roissy-en-brie', 'vue-2006.jpg', 'Vue aérienne de Roissy-en-Brie en 2006, quartiers de pavillons entourés de forêts et traversés par la voie ferrée', '**Roissy-en-Brie** vue du ciel en 2006, entre deux massifs boisés. La forêt compte moins que ce que le chien en ramène dans l’entrée.', 'Vertounoir', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Roissy_en_Brie_2006.jpg'),
      },
      {
        nom: 'Sénart : Savigny-le-Temple, Combs-la-Ville, Moissy-Cramayel et Lieusaint',
        texte: 'La ville nouvelle a posé des familles au milieu des terres. À Savigny-le-Temple, **50,9 %** des logements sont des maisons ; à Combs-la-Ville, 50,7 %. Deux pages se complètent. [Puces à Savigny-le-Temple](/puces/savigny-le-temple) examine l’extérieur : niche, abri, dessous de terrasse, haie. [Puces à Combs-la-Ville](/puces/combs-la-ville) accompagne l’arrivée d’un chaton ou d’un chien, moment où un foyer passe de zéro à une puce sans le savoir. À Lieusaint et à Moissy-Cramayel, où l’appartement est plus présent, commencez par la seconde.',
        photo: photoVille('savigny-le-temple', 'balory-2.jpg', 'Le ru de Balory rectiligne entre deux bandes d’herbe et des champs, à Savigny-le-Temple', 'Le **ru de Balory** dans la plaine de Savigny-le-Temple. Un lieu si dégagé, en plein soleil, convient mal aux jeunes puces ; l’ombre d’une niche leur va mieux.', 'Tej', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Rubalorysudslt.jpg'),
      },
      {
        nom: 'Melun, Dammarie-les-Lys, Fontainebleau et le sud : de la préfecture au Gâtinais',
        texte: 'Avec **68,5 %** de ménages locataires, Melun voit passer des occupants qui ne connaissent pas l’histoire de leur logement. La page [puces à Melun](/puces/melun) propose une fouille pièce par pièce. Sa voisine prend le problème plus tard, quand tout semblait réglé : [puces à Dammarie-les-Lys](/puces/dammarie-les-lys) explique pourquoi elles reviennent après un grand ménage. Au-delà, **Fontainebleau**, **Avon**, **Nemours** et **Montereau-Fault-Yonne** ouvrent sur la forêt, le Loing et le Gâtinais. Beaux jardins, maisons occupées par intermittence, longues promenades : l’enquête y suit l’animal autant que le calendrier.',
        photo: photoVille('nemours', 'fromonville.jpg', 'Rangée de maisons aux toits de tuiles au bord du Loing, sous une colline boisée, à Nemours', 'Les maisons du **quai de Fromonville** à Nemours, entre le Loing et le bois. Devant l’eau comme derrière, un animal qui rentre passe toujours par une porte : commencez par là.', 'Baidax', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:2025-05-10_13-11-44_-_Nemours_-_Loing.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les puces dans une grande maison de Seine-et-Marne : quatre traces à suivre de pièce en pièce',
    intro: 'Quand la surface est importante, chaque stade joue un rôle dans l’enquête. L’adulte alerte, la larve localise, le cocon explique la durée, la piqûre indique un passage. Lisez-les dans cet ordre et la moitié de la maison sort de la liste des suspects.',
    items: [
      {
        nom: 'La puce adulte : l’alerte, pas l’adresse',
        texte: 'Un insecte brun sombre, sans ailes, de **1 à 3 mm**, si plat sur les côtés qu’il glisse entre deux poils. Plus de neuf puces sur dix trouvées sur les chiens et les chats appartiennent à l’espèce dite « du chat », y compris sur un épagneul. En voir une dans le couloir ne prouve pas que le couloir est touché : elle a pu tomber d’un animal qui traversait. Marquez l’endroit, continuez à chercher.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte. Dans une maison à étages, celle que vous voyez est peut-être née deux pièces plus loin.' },
      },
      {
        nom: 'La larve : la vraie localisation',
        texte: 'Un petit ver blanchâtre, privé de pattes, qui vit au sol et non dans le pelage. La larve reste près de l’endroit où l’œuf est tombé, à l’abri du jour. La trouver revient donc à mettre le doigt sur le foyer. Regardez l’envers des tapis, le fond du panier, la couture entre la dalle et le mur du cellier. Une lampe tenue très bas et une feuille blanche font gagner un temps précieux.',
        photo: { ...PH_LARVE, legende: 'La **larve de puce**, sans pattes. Elle quitte peu son coin : c’est la meilleure boussole dans un grand logement.' },
      },
      {
        nom: 'Le cocon : le temps mis en réserve',
        texte: 'Habillé de poussière et de fibres, il passe pour une saleté ordinaire. À l’intérieur, au frais, une puce achevée peut attendre jusqu’à **douze mois**. Chambre d’amis, étage non chauffé, maison de vacances : ce sont les pièces calmes qui le protègent le mieux. Un foyer peut ainsi rester muet tout un hiver, puis se réveiller sous les pas des premiers invités du printemps.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** au pied d’une plinthe. Dans la chambre où personne ne dort, regardez aussi derrière la porte.' },
      },
      {
        nom: 'La piqûre : une trace de passage',
        texte: 'Des boutons rouges, rapprochés, placés bas : mollets, chevilles, parfois avant-bras si l’on a joué au sol. Demandez à chacun où il se trouvait dans l’heure précédente, et si l’on portait des chaussures. Un doute avec d’autres insectes ? Comparez grâce à [notre guide des piqûres](/blog/piqures-punaise-puce-ou-moustique-difference). Une peau qui gonfle fortement ou un malaise relèvent du médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** regroupées. Reportez l’heure et la pièce sur un plan : les croix finissent par se rapprocher.' },
      },
    ],
  },
  local: {
    titre: 'Ce que l’espace change à la recherche des puces en Seine-et-Marne : pièces, annexes, voisins, lisière',
    paras: [
      '**Plus de pièces, donc des pièces oubliées.** Dans le département, **222 295** résidences principales ont au moins cinq pièces, soit 37,2 %. Les ménages installés depuis dix ans ou plus en occupent 4,6 en moyenne. Avec le temps, les enfants partent, une chambre devient bureau, une autre débarras, et le chat s’attribue la dernière. Personne n’y entre sauf lui. Notre premier réflexe consiste à demander quelles portes restent ouvertes la nuit. Fermer les pièces saines n’est pas inutile, à condition d’avoir vérifié qu’elles le sont.',
      '**Plus de bâtiments, donc plusieurs couchages.** Cellier, garage, remise, appentis : l’animal choisit selon la météo. Un chien qui dort dehors en juillet et près de la chaudière en novembre possède deux lits, parfois trois. Or les œufs tombent là où il se repose longtemps, pas là où il court. Le grand terrain compte donc très peu ; les cinq ou six places où l’herbe est couchée, où le coussin est creusé, où la poussière garde une empreinte, comptent énormément. Photographiez-les, et vous aurez dessiné notre itinéraire.',
      '**Moins de murs partagés, davantage de visiteurs.** Dans un hameau, aucune gaine ne vous relie au palier d’en face. En revanche, les chats circulent d’une cour à l’autre, les hérissons traversent, les rongeurs longent les haies. Le NPIC rappelle que des animaux sauvages et des rongeurs peuvent introduire des puces. Un bol laissé dehors le soir nourrit toute cette compagnie. Rentrez-le, fermez l’abri quand il est vide, et parlez-en au voisin : son chat a peut-être déjà vu le vétérinaire, ou pas.',
      '**La lisière et la plaine ne se valent pas.** Une jeune puce se dessèche au soleil et profite de l’ombre humide. Un champ ouvert, une cour gravillonnée, une pelouse rase l’accueillent mal ; un dessous de haie, un tas de planches ou une niche tournée au nord, bien davantage. Avant d’imaginer traiter mille mètres carrés, cherchez donc l’ombre où une bête s’allonge. Le problème extérieur tient parfois dans une brouette. Le reste se joue à l’intérieur, sur les sols et les tissus, là où le traitement a toute son utilité.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces en Seine-et-Marne (77) : du plan de la propriété au bon mètre carré',
    etapes: [
      { t: 'Un plan, même maladroit', x: 'Dessinez les niveaux, le garage et les annexes sur une feuille, avec une croix à chaque lieu de sommeil de l’animal. Envoyez la photo par WhatsApp ou appelez le **07 68 07 72 19**. Nous précisons ce qui manque et préparons un devis gratuit : **dès 120 € TTC** en appartement, sur devis pour une maison ou un local professionnel.' },
      { t: 'Une inspection qui élimine', x: 'Sur place, le technicien cherche des preuves de présence et des preuves d’absence. Couchages, bas de murs, lames de parquet, dessous de tapis, canapés, puis caves et combles si un animal ou des rongeurs les visitent. Chaque pièce est classée : touchée, douteuse, écartée.' },
      { t: 'Un traitement concentré', x: 'L’insecticide professionnel et son régulateur de croissance sont appliqués sur les sols et les textiles concernés. La vapeur sèche complète le travail sur un matelas ou un canapé. Vous et vos animaux restez à distance le temps que nous vous indiquons.' },
      { t: 'Un entretien réaliste', x: 'Personne n’aspire cent cinquante mètres carrés tous les matins. Nous vous désignons les zones à passer chaque jour ou un jour sur deux, et celles qui peuvent attendre. Des puces peuvent encore sortir des cocons durant deux semaines environ ; un second passage est organisé si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces en Seine-et-Marne (77) : cinq situations types où l’on cherchait trop loin',
    cas: [
      { t: 'Situation type : tout le jardin accusé', x: 'Un couple de Claye-Souilly veut faire traiter sa pelouse. En parlant, il apparaît que le chien ne s’y couche jamais : il préfère un vieux tapis, sous l’établi du garage. Le tapis part dans un sac fermé, le garage et l’entrée sont traités, la pelouse n’a besoin que d’une tondeuse.' },
      { t: 'Situation type : l’étage condamné', x: 'À Ozoir-la-Ferrière, deux chambres ne servent plus depuis des années. La famille est piquée au salon et ne pense pas à les citer. Le chat, lui, monte par l’escalier chaque après-midi. Des cocons attendent près du radiateur. L’étage est rouvert, aspiré, traité comme le reste.' },
      { t: 'Situation type : le corps de ferme partagé', x: 'Trois logements autour d’une cour, quatre chats, aucun propriétaire déclaré. Un seul foyer se plaint, les autres « n’ont rien remarqué ». On compare les dates, on demande à chacun où les chats dorment, on s’accorde pour les conduire chez le vétérinaire. Le logement touché est traité, la discussion évite le recommencement.' },
      { t: 'Situation type : la résidence de ville nouvelle', x: 'À Noisiel, un étudiant adopte un chaton en octobre. Trente mètres carrés, une couette posée au sol, des chevilles rouges en novembre. L’espace réduit joue pour lui : un sac de linge, un sol dégagé en une heure, un traitement complet du logement et un rendez-vous chez le vétérinaire dans la même semaine.' },
      { t: 'Situation type : la maison du Gâtinais ouverte à Pâques', x: 'Personne depuis novembre, pas d’animal, et malgré cela des piqûres dès la première soirée. Sous l’escalier, un ancien passage de rongeur et une couverture oubliée. La couverture disparaît, la maison est inspectée puis traitée, et la question des rongeurs est abordée séparément, trou par trou.' },
    ],
  },
  quiPaie: {
    titre: 'Maison, bail rural ou immeuble : qui prend en charge les puces en Seine-et-Marne ?',
    paras: [
      'Ici, l’occupant est d’abord un propriétaire : **61,1 %** des ménages possèdent leur résidence principale. Dans ce cas, aucune autorisation à demander, aucune répartition à négocier, sinon avec un voisin de cour. Le revers, c’est que personne ne vous alertera. Faites établir un devis dès que les piqûres se répètent : une intervention limitée à trois pièces se prépare mieux qu’une maison entière envahie.',
      'Les locataires représentent **37,1 %** des ménages, et la proportion varie fortement : 68,5 % à Melun, 32,7 % à Ozoir-la-Ferrière. Pour eux, l’article 6 de la loi du 6 juillet 1989 sert de point de départ : le bailleur doit fournir un logement décent, sans infestation d’espèces nuisibles ou parasites. Informez-le par un écrit daté. Quand un bail porte aussi sur des terres ou des bâtiments agricoles, faites relire le contrat par l’**ADIL** ou un conseil spécialisé.',
      'En copropriété, le partage dépend du lieu. L’appartement relève de ceux qui l’habitent ou le louent, le hall et les caves communes du **syndic**. Service-public.fr classe la désinsectisation des parties communes dans les charges que le locataire rembourse. Pour les cas moins nets, par exemple un chat nourri par tout l’immeuble, notre article sur [les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) donne des repères.',
    ],
  },
  faq: [
    { q: 'Venez-vous jusqu’à Provins, Nemours ou La Ferté-sous-Jouarre pour des puces ?', a: 'Oui, tout le département est desservi, y compris les communes de l’est et du sud. Donnez-nous l’adresse complète, le nom du hameau et un repère pour trouver l’entrée. Nous fixons ensemble un créneau, en semaine, le soir ou le week-end. Aucun horaire ne vous sera annoncé avant d’avoir regardé le planning.' },
    { q: 'Le prix augmente-t-il si j’habite à l’autre bout du 77 ?', a: 'Votre devis gratuit indique le prix avant toute intervention, vous savez donc à quoi vous en tenir. Un appartement est traité dès 120 € TTC. Pour une maison, ce sont surtout la surface concernée, les textiles et les annexes occupées par des animaux qui font varier le chiffrage.' },
    { q: 'Faut-il traiter toutes les pièces d’une grande maison ?', a: 'Non, pas automatiquement. L’inspection sépare les pièces où l’animal vit de celles où il n’entre jamais. En revanche, ne décidez pas seul d’en exclure une : une chambre vide mais accessible au chat reste suspecte. En cas de doute, elle est traitée avec les autres.' },
    { q: 'Les puces vivent-elles dans les champs autour de la maison ?', a: 'Pas vraiment : un terrain dégagé et ensoleillé leur est défavorable. Elles ont besoin d’un hôte pour se nourrir et d’un coin abrité pour se développer. Le bord d’une haie, un terrier ou une remise où dorment des chats posent plus de questions qu’une parcelle de blé.' },
    { q: 'Mes chats vivent dehors et chassent : comment éviter qu’ils ramènent des puces ?', a: 'Demandez au vétérinaire une protection adaptée à des animaux qui chassent, et respectez ses dates de renouvellement. Offrez-leur un seul couchage, facile à laver, plutôt que trois vieux cartons. Transportez la couverture en sac fermé jusqu’à la machine, à 60 °C. Un chat suivi et un lit propre réduisent nettement le risque.' },
    { q: 'Nous avons des poules, des lapins et un âne : faut-il en parler au téléphone ?', a: 'Oui, citez tous les animaux présents et l’endroit où ils dorment. Chaque espèce peut avoir ses propres parasites, et l’insecte trouvé près d’un poulailler n’est pas forcément une puce du chat. Le vétérinaire s’occupe des bêtes et vous conseille pour leur abri ; de notre côté, nous examinons votre habitation.' },
    { q: 'Le chien garde la cour et n’entre pas : comment expliquer des puces au salon ?', a: 'Vous faites la navette entre lui et le canapé. Un pantalon frotté contre son pelage, un plaid rapporté de la voiture, un enfant qui s’assoit près de la niche suffisent à introduire quelques puces. Vérifiez également les chats de passage et les rongeurs. Le couchage du chien doit être nettoyé en même temps que la maison.' },
    { q: 'Une forêt comme Fontainebleau est-elle un nid à puces pour les chiens ?', a: 'Non, il ne faut pas voir la forêt ainsi. Un chien peut y croiser un congénère porteur ou fouiller le gîte d’un animal sauvage, mais une balade n’entraîne pas forcément un traitement de la maison. Au retour, peignez-le sur le pas de la porte et regardez les poils en contre-jour. Surveillez aussi les tiques, qui sont un autre sujet pour le vétérinaire.' },
    { q: 'J’habite une ville nouvelle et mon logement a dix ans : est-ce possible ?', a: 'Tout à fait, l’âge des murs ne protège pas. Un tapis, une chaleur régulière et un animal de passage réunissent déjà les conditions utiles. Le bon côté, c’est qu’un logement récent offre moins de fentes à inspecter. Notre page [Bussy-Saint-Georges](/puces/bussy-saint-georges) répond aux objections courantes à ce sujet.' },
    { q: 'J’habite Provins, Torcy ou Coulommiers : quelle page de ville lire ?', a: 'Celle qui décrit votre problème. Un jardin et une niche : [Savigny-le-Temple](/puces/savigny-le-temple). Un animal adopté depuis peu : [Combs-la-Ville](/puces/combs-la-ville). Des puces revenues après le ménage : [Dammarie-les-Lys](/puces/dammarie-les-lys). Aucun animal chez vous : la fouille proposée à [Melun](/puces/melun).' },
    { q: 'Que faire de la paille, du foin ou de la vieille laine où dormaient les chats ?', a: 'Sortez cette litière, enfermez-la dans des sacs et évacuez-la sans traverser les pièces à vivre. Portez des vêtements lavables et des bottes, puis changez-vous avant de rentrer. Remplacez-la par une couverture qui supporte 60 °C. Si le tas est important, montrez-le-nous en photo avant de le remuer.' },
    { q: 'Puis-je dormir dans une autre aile de la maison en attendant ?', a: 'Mieux vaut l’éviter. En changeant de chambre, vous emmenez vos textiles, votre animal et peut-être des puces vers une partie saine. Restez dans votre lit habituel, éloignez les tapis, aspirez autour et portez des chaussettes hautes. Ce petit inconfort épargne parfois une aile entière au traitement.' },
    { q: 'La maison héritée de mes parents est vide : comment savoir s’il y a des puces ?', a: 'Marchez-y une dizaine de minutes en chaussettes blanches, en insistant près des lits et du chauffage. Tapez du pied, car les vibrations réveillent les adultes cachés dans les cocons. Si un chat ou un chien y vivait, prévoyez une inspection avant de trier les textiles ou de confier des meubles à la famille.' },
    { q: 'Combien de temps faut-il pour traiter une propriété avec dépendances ?', a: 'Cela dépend des surfaces retenues après l’inspection, pas de la taille du terrain. Dégagez les sols et regroupez les textiles lavés : la préparation pèse lourd dans la durée. Le technicien vous précise sur place quand vous pouvez remarcher sur les surfaces traitées et faire rentrer les animaux.' },
    { q: 'Une pulvérisation dans tout le terrain serait-elle plus sûre ?', a: 'Non, elle toucherait d’autres insectes sans atteindre l’intérieur, où se trouvent les œufs et les cocons. Le NPIC souligne l’effet desséchant du soleil sur les jeunes puces. Coupez l’herbe, taillez bas les arbustes, retirez les tissus humides. Le traitement utile se fait dans la maison, avec un nettoyage soigné des places de repos au dehors.' },
    { q: 'Les fumigènes sont-ils adaptés aux grands volumes comme une grange aménagée ?', a: 'Non, et la hauteur sous plafond n’y change rien. L’université du Kentucky ne recommande pas ces appareils contre les puces. Dans une grange devenue logement, le problème se situe au ras du sol, sous les tapis et le long des murs. C’est là qu’un technicien applique le traitement.' },
    { q: 'Mon village accueille des chats sans propriétaire : la mairie peut-elle agir ?', a: 'Signalez-lui la situation, c’est le bon interlocuteur pour des animaux errants. Précisez le lieu, le nombre approximatif et l’état des chats, sans les attraper vous-même. De votre côté, évitez de laisser nourriture et couvertures contre la maison. La commune ne traitera pas votre logement, mais elle peut vous orienter.' },
    { q: 'Je loue des chambres près d’un parc de loisirs : que faire après une plainte ?', a: 'Fermez la chambre, gardez les draps et le tapis à l’intérieur, puis notez la date et les occupants. Ne transférez pas le client avec ses bagages posés sur un autre lit. Envoyez-nous une photo de l’insecte ou des taches. Nous confirmons qu’il s’agit de puces avant de proposer un traitement.' },
    { q: 'Mes enfants jouent dans la paille et avec les chats : les puces peuvent-elles les rendre malades ?', a: 'Le désagrément habituel, ce sont des piqûres qui démangent. Plus rarement, un enfant qui avale une puce peut attraper un ténia, Dipylidium caninum, que l’on connaît surtout chez le chien et le chat. Faites laver les mains après le jeu et parlez-en au médecin si quelque chose vous inquiète.' },
    { q: 'Une attestation peut-elle être remise à mon bailleur ou au notaire ?', a: 'Oui, une attestation d’intervention peut être fournie. Elle indique que le logement a reçu un traitement ; elle ne raconte pas l’origine des puces. Conservez-la avec vos courriers, vos photos et la facture. Pour une vente ou un litige, demandez au notaire ou à l’ADIL quelles pièces ajouter.' },
    { q: 'À quel moment puis-je estimer que les puces ont quitté la maison ?', a: 'Quand vos contrôles restent vides plusieurs semaines de suite, dans les pièces chaudes comme dans les pièces froides. Quelques adultes tardifs sont normaux au début. Si vous en voyez encore au bout de quatre semaines, reprenez contact : l’université du Kentucky indique qu’un nouveau traitement peut alors être nécessaire.' },
    { q: 'Intervenez-vous dans les départements voisins de la Seine-et-Marne ?', a: 'Oui, dans ceux d’Île-de-France : le [Val-de-Marne](/puces/val-de-marne), la [Seine-Saint-Denis](/puces/seine-saint-denis), le [Val-d’Oise](/puces/val-d-oise) et l’[Essonne](/puces/essonne) la bordent à l’ouest. Si l’animal partage son temps entre deux adresses, donnez-nous les deux.' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, GEO_77, WIKI_77, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces en Seine-et-Marne (77) : sept repères pour ne pas chercher partout',
      points: [
        '**Où** : là où un animal dort longtemps, rarement là où il se promène.',
        '**Dedans d’abord** : environ 95 % d’une population de puces vit hors de l’animal, dans son lieu de repos et de vie.',
        '**Dehors** : l’ombre abritée compte, la pelouse au soleil très peu.',
        '**Prix** : appartement dès 120 € TTC, maison sur devis gratuit.',
        '**Équipe** : techniciens Certibiocide, tous les jours, soirs et week-ends.',
        '**Garantie** : un an sur le traitement, attestation possible.',
        '**À envoyer** : un plan rapide, une photo et la commune, au 07 68 07 72 19.',
      ],
    },
    barometre: 'Les nombres de maisons, de pièces et de ménages viennent du recensement de l’Insee, celui de 2023. Ils aident à imaginer la surface à inspecter, ils ne comptent ni les puces, ni les animaux, ni les jardins. Les données sur le cycle et le saut de l’insecte sont tirées des sources universitaires et encyclopédiques citées plus bas.',
    interventionNote: 'Avant de dessiner votre plan, vous pouvez vérifier l’insecte avec notre outil [identifier un nuisible](/identifier-nuisible). La méthode complète est décrite sur la page [traitement des puces](/services/puces), et les éléments qui composent un devis sur [les tarifs puces](/tarifs/puces).',
    methodes: {
      titre: 'Se débarrasser des puces dans une maison de Seine-et-Marne : cinq actions, de la plus large à la plus précise',
      intro: 'Le principe ne varie pas : large pour chercher, étroit pour traiter. Chaque action ci-dessous réduit un peu le terrain laissé à l’insecte.',
      items: [
        { t: 'Fermer des portes', x: 'Limitez la circulation de l’animal à quelques pièces faciles à nettoyer jusqu’au rendez-vous. Vous évitez d’étendre la zone pendant que vous attendez le technicien.' },
        { t: 'Vider les coins sombres', x: 'Sous l’escalier, derrière la machine à laver, au fond du cellier : retirez les vieux tissus, aspirez, refermez le sac et jetez-le dehors.' },
        { t: 'Traiter les surfaces retenues', x: 'Un insecticide professionnel tue les adultes, le régulateur de croissance interrompt le développement des plus jeunes. Le technicien choisit l’application selon le sol.' },
        { t: 'Passer la vapeur sèche', x: 'Elle s’adresse aux textiles que l’on ne peut ni laver ni jeter, si leur matière la supporte : fauteuil hérité, matelas, banquette.' },
        { t: 'Couper la route aux rongeurs', x: 'Quand des crottes ou un nid accompagnent les puces, la source se trouve là. Notre page [dératisation en Seine-et-Marne](/deratisation/seine-et-marne) explique la suite.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi demander à un professionnel l’élimination des puces quand on a de l’espace ?',
      items: [
        { t: 'Pour ne pas traiter au hasard', x: 'Une propriété étendue multiplie les fausses pistes. L’inspection écarte ce qui n’a pas besoin de produit.' },
        { t: 'Pour un avis avant déplacement', x: 'Vos photos et votre plan permettent déjà d’orienter le devis, qui reste gratuit.' },
        { t: 'Pour un produit bien employé', x: 'Nos techniciens sont titulaires du Certibiocide et vous donnent des consignes claires pour les animaux et les enfants.' },
        { t: 'Pour traiter aussi la cause', x: 'Chat de passage, meuble ancien, souris au cellier : nous vous disons ce qui a pu tout déclencher.' },
        { t: 'Pour un rendez-vous compatible', x: 'Ceux qui travaillent loin de chez eux peuvent choisir une soirée, un samedi ou un dimanche.' },
        { t: 'Pour rester tranquille au village', x: 'Un véhicule banalisé peut être demandé. Vos voisins de rue n’ont pas à deviner le motif de la visite.' },
      ],
    },
    attente: {
      titre: 'Avant la visite : rétrécir la zone au lieu de l’agrandir',
      faire: [
        'Suivre l’animal **une journée entière** et relever chacune de ses siestes.',
        'Aspirer les **trois couchages principaux**, sac fermé puis sorti de la maison.',
        'Laver à **60 °C** coussins, plaids et tapis qui le supportent.',
        'Rassembler les **clés des annexes** et dégager leur entrée.',
        'Marcher en **chaussettes blanches** dans les pièces peu utilisées et noter le résultat.',
      ],
      eviter: [
        'Transporter un **fauteuil suspect** du salon vers la grange.',
        'Arroser l’**herbe ou la niche** d’insecticide, l’animal y retournera.',
        'Allumer une **bombe fumigène**, procédé déconseillé contre les puces.',
        'Confier le **chien à la voisine** sans la prévenir des puces.',
        'Brûler les **vieux tapis** au fond du jardin : mettez-les en sac fermé.',
      ],
      note: 'La maison restait close avant l’apparition des puces ? Notre article sur [les retours de vacances et les logements vides](/blog/puces-retour-de-vacances-logement-vide) décrit ce réveil et les premiers gestes à faire en arrivant.',
    },
    tarifsIntro: 'Pour un appartement de Seine-et-Marne, le traitement des puces démarre à 120 € TTC. Pour une maison, inutile de mesurer le terrain : nous avons surtout besoin de connaître les pièces, les annexes où dort l’animal et la nature des sols. Le devis est gratuit et vous restez libre de le refuser.',
    garantie: {
      titre: 'Un an de garantie contre les puces en Seine-et-Marne : surveiller peu d’endroits, mais les bons',
      paras: [
        'Notre traitement est garanti **un an**. Pour en profiter pleinement, choisissez quatre points de contrôle : le couchage de l’animal, l’entrée par laquelle il rentre, le canapé, la pièce où l’on va le moins. Une vérification hebdomadaire de ces endroits vaut mieux qu’une fouille générale tous les trois mois. Écrivez la date et ce que vous voyez, même quand il n’y a rien.',
        'Si des puces se manifestent de nouveau, regardez ce qui a bougé dans le décor : un chaton recueilli, une remise vidée, une malle descendue du grenier, des souris revenues avec le froid. Prévenez-nous avec ces indices. Nous repartirons de votre relevé et du plan de départ, ce qui évite de recommencer l’enquête à la première page.',
      ],
    },
    pros: {
      titre: 'Hôtels, résidences, commerces et foyers du 77 : traiter une zone sans arrêter tout le site',
      intro: 'La taille des lieux complique aussi la vie des professionnels. Une plainte dans une aile n’oblige pas à fermer l’autre, si l’on sait qui est passé, où et avec quel animal.',
      items: [
        { t: 'Hôtels', x: 'La Seine-et-Marne réunit **130 hôtels** et 15 304 chambres (Insee, 1er janvier 2026). Isolez la chambre signalée, puis contrôlez celles que le même animal ou le même chariot de linge a pu visiter.' },
        { t: 'Copropriétés et bailleurs', x: 'Placez les appels sur un plan de l’immeuble. Regroupés autour d’une cave, ils orientent vers un chat ou des rongeurs ; éparpillés, vers des situations propres à chaque logement.' },
        { t: 'Restaurants, commerces et bureaux', x: 'Une réserve vaste et peu visitée peut accueillir un chat à l’insu de tous. Montrez-nous les cartons, le quai, la moquette du bureau et le coin où quelqu’un pose une gamelle.' },
        { t: 'Foyers et Ehpad', x: 'Entre les chambres, le salon et le jardin commun, un animal de compagnie rend visite à tout le monde. Retracez sa journée avec l’équipe avant de décider quelles pièces inspecter.' },
      ],
    },
    prevention: {
      titre: 'Éviter les puces quand on vit au large : cinq habitudes pour la Seine-et-Marne',
      items: [
        { t: 'Un animal, un lit', x: 'Choisissez un couchage unique et lavable, puis supprimez les paniers de secours laissés dans le garage ou sur la terrasse.' },
        { t: 'Une tournée des annexes', x: 'À chaque changement de saison, ouvrez la remise, sortez les textiles, cherchez poils et crottes. Un quart d’heure suffit pour un abri.' },
        { t: 'Une porte bien close', x: 'Vérifiez le bas du portail de garage et la trappe de cave. Un jour sous une porte laisse entrer plus d’un locataire à moustaches.' },
        { t: 'Un sas pour les affaires du dehors', x: 'Bottes, couverture de voiture, manteau de promenade : gardez-les dans l’entrée, sur un sol facile à laver.' },
        { t: 'Un œil sur le mobilier chiné', x: 'Avant d’installer un tapis ou un fauteuil acheté en vide-grenier, examinez-le dehors, aspirez les coutures et l’envers.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces en Seine-et-Marne (77) : que faire quand on ne sait plus où poser le pied ?',
      paras: [
        'Certaines situations n’attendent pas : un tout-petit couvert de boutons, une personne âgée alitée, une location qui commence samedi, une maison dont chaque pièce semble touchée. Appelez le **07 68 07 72 19** et dites dès le début qu’il s’agit d’une **urgence**. Repliez-vous dans une pièce au sol dur, sans y transporter de textiles. Pour une réaction de la peau importante ou un essoufflement, le médecin passe avant nous.',
        'Notre exterminateur vous posera trois questions : où avez-vous été piqué, où dort l’animal, quelle pièce est restée fermée ? Répondez même approximativement. Dans l’**urgence**, on a tendance à vider toute la maison sur la terrasse ; laissez plutôt chaque objet à sa place. Un espace en désordre brouille les indices, un espace intact raconte ce qui s’est passé.',
      ],
    },
    mairieNote: 'Une mairie de Seine-et-Marne, grande ou petite, ne se charge pas des puces dans les habitations. Elle est utile pour signaler des chats errants ou un problème sur l’espace public. Chez vous, contactez le propriétaire si vous louez, le syndic pour un local commun, et notre équipe pour l’inspection et le traitement.',
  },
}

export default fiche
