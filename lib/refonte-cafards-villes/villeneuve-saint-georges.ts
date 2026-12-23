// Cafards à Villeneuve-Saint-Georges (94190), page refondue le 18/12/2026 sur le modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94078) et dossier maquettes/outils/derat-blocs/dossiers/villeneuve-saint-georges.txt (extraits Wikipédia).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94078', 'Villeneuve-Saint-Georges')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Confluent de la Seine et de l’Yerres, caves du centre ancien noyées par la crue de 1910, cités du quartier Nord et du Bois Matar, maisons de Blandin-Belleplace : à Villeneuve-Saint-Georges, la blatte germanique occupe les cuisines et la blatte orientale les sous-sols humides. Notre méthode : reconnaître l’insecte, trouver son nid, et traiter à cet endroit précis.',
  societe: {
    titre: 'Société de désinsectisation à Villeneuve-Saint-Georges (94190) : deux rivières, un plateau et des cuisines chauffées',
    paras: [
      'Villeneuve-Saint-Georges réunit **36 221 habitants** sur **8,07 km²** (Insee), soit près de **4 490 habitants au km²**. La commune se partage entre la plaine, au bord de la **Seine** et de l’**Yerres** qui s’y jette, et le **plateau de Brie**, où se dressent le fort, l’église Saint-Georges et plusieurs grands ensembles. D’après Wikipédia, **68,5 %** des logements sont des appartements et **27,8 %** des maisons : deux mondes, et deux façons très différentes de se retrouver avec des cafards.',
      'En appartement, le premier suspect est la **blatte germanique** : un insecte de 13 à 16 mm qui ne quitte jamais les bâtiments et se colle aux sources de chaleur (moteur du réfrigérateur, hotte, chauffe-eau). Dans les maisons de la plaine et les immeubles anciens du centre, on croise davantage la **blatte orientale**, noire et lente, qui remonte des caves et des canalisations. Notre **société de désinsectisation** ne pose aucun produit avant d’avoir répondu à deux questions : quelle espèce, et par où arrive-t-elle ?',
      'Nos techniciens viennent de **Saint-Maurice** en suivant la vallée de la Seine et passent à Villeneuve-Saint-Georges toute la semaine, y compris le soir et le dimanche. Sur place, la même équipe s’occupe des rongeurs, des punaises de lit, des puces et des acariens : [dératisation à Villeneuve-Saint-Georges](/deratisation/villeneuve-saint-georges), [punaises de lit à Villeneuve-Saint-Georges](/punaises-de-lit/villeneuve-saint-georges), [puces à Villeneuve-Saint-Georges](/puces/villeneuve-saint-georges) et [acariens à Villeneuve-Saint-Georges](/acariens/villeneuve-saint-georges).',
    ],
  },
  chiffres: [
    { valeur: '4 490 hab/km²', texte: 'à Villeneuve-Saint-Georges (36 221 habitants sur 8,07 km²). Une moyenne qui cache de grands contrastes : des cités entières où les cuisines partagent les mêmes colonnes d’eau, et des quartiers de pavillons.', source: GEO },
    { valeur: '68,5 %', texte: 'des logements de la commune sont des appartements, contre 27,8 % de maisons (Wikipédia, données 2023). La blatte germanique règne dans les premiers ; l’orientale vit plutôt dans les sous-sols des seconds.', source: wiki('Villeneuve-Saint-Georges', 'habitat et logement') },
    { valeur: '3,20 m', texte: 'd’eau relevés le 28 janvier 1910 à l’angle de la rue des Écoles et de l’avenue Carnot, d’après Wikipédia. Le centre a gardé des caves en contrebas, fraîches et humides, comme les aime la blatte orientale.', source: wiki('Villeneuve-Saint-Georges', 'crue de 1910') },
    { valeur: '30 jours', texte: 'environ : la durée d’incubation d’une oothèque de blatte germanique, que la femelle garde accrochée presque jusqu’à l’éclosion. Un traitement qui oublie les œufs laisse repartir la colonie un mois plus tard.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Villeneuve-Saint-Georges : de la Seine au plateau, nos points de contrôle',
    intro: 'La ville compte sept quartiers qui ne se ressemblent pas : un **centre** commerçant au bord de la Seine, **Villeneuve-Triage** coincé entre le fleuve et les voies, les cités du **quartier Nord** et du **Bois Matar**, les pavillons de **Blandin-Belleplace** et du **Val Saint-Georges**. Les blattes n’y vivent pas de la même façon, et nous ne les cherchons pas aux mêmes endroits.',
    zones: [
      {
        nom: 'Le centre ancien, la gare et le marché',
        texte: 'Au sud, le long de la **Seine**, le centre regroupe la gare du RER D, l’essentiel des commerces et le **marché** du mercredi et du samedi. Dans les immeubles anciens, nous demandons s’il y a des **caves** et dans quel état sont les évacuations ; le quartier bénéficie d’un programme national de requalification des quartiers anciens dégradés. Nous y cherchons les deux espèces : la germanique dans les cuisines des logements et des commerces de bouche, l’orientale dans les sous-sols et autour des descentes d’eaux usées. Le traitement part donc de la cave, puis remonte étage par étage.',
        photo: photoVille('villeneuve-saint-georges', 'crue-1910-place-de-la-gare.jpg', 'Carte postale de la place de la gare de Villeneuve-Saint-Georges inondée en 1910', 'La **place de la Gare** sous l’eau en 1910 : dans les caves basses du centre, la blatte orientale trouve l’ombre et l’humidité qu’elle recherche.', 'Carte postale ancienne, scan Claude_villetaneuse', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:ELD_-_CRUE_DE_LA_SEINE_-_VILLENEUVE-SAINT-GEORGES_-_Place_de_la_Gare.JPG'),
      },
      {
        nom: 'Villeneuve-Triage, entre le fleuve et les voies ferrées',
        texte: 'Bordé par la Seine à l’ouest et par l’ancienne **gare de triage** à l’est, le quartier n’est relié au reste de la ville que par sa gare et une **passerelle** de près de 400 mètres. On y trouve encore des immeubles d’habitations à bon marché, prévus à l’origine avec des boxes et un **lavoir**. Dans ce bâti ancien, les cafards voyagent le long des colonnes d’eau et des conduits anciens : un logement traité seul tient rarement si le reste de la cage d’escalier n’est pas vérifié.',
        photo: photoVille('villeneuve-saint-georges', 'eglise-sainte-genevieve-triage.jpg', 'L’église Sainte-Geneviève en pierre et brique avec son clocher, derrière un mur rouge, à Villeneuve-Triage', 'L’**église Sainte-Geneviève** de Villeneuve-Triage : autour, un bâti ancien où les blattes suivent les colonnes d’eau d’un logement à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Sainte_Genevi%C3%A8ve_Villeneuve_Triage_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-12_-_1.jpg'),
      },
      {
        nom: 'Le Bois Matar et les Hauts de Villeneuve',
        texte: 'Sur le **plateau**, le **Bois Matar** et la Cité SNCF forment un ensemble classé en quartier prioritaire, réhabilité de 2012 à 2015 ; depuis 2025, la station **Villa Nova** du Câble 1 le relie à la ligne 8 du métro. Les grands immeubles partagent des **gaines techniques**, des locaux à poubelles et parfois des **vide-ordures** : c’est par là que la blatte germanique passe d’une cuisine à l’autre. Une réhabilitation ne fait pas disparaître une colonie cachée dans un coffrage ; si les cafards reviennent après des travaux, il faut traiter la colonne entière, avec le bailleur.',
        photo: photoVille('villeneuve-saint-georges', 'chateau-d-eau-bois-matar.jpg', 'Le château d’eau cylindrique du Bois Matar, une pelouse et des immeubles à Villeneuve-Saint-Georges', 'Le **château d’eau du Bois Matar** et ses immeubles : dans les grands ensembles du plateau, les blattes empruntent les gaines communes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Eau_Bois_Matar_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-11_-_1.jpg'),
      },
      {
        nom: 'Le quartier Nord, du côté de Pompadour',
        texte: 'Au nord de la commune, près du carrefour **Pompadour** et jusqu’à la limite de Valenton, les grands ensembles des **Graviers**, de **Sellier**, de **La Passerelle**, de **Guynemer** et de **Thimmonier** côtoient quelques pavillons. Dans ces résidences, une blatte aperçue la nuit autour de l’évier signale en général une colonie déjà installée sous l’électroménager ou derrière le meuble de cuisine. Le bon réflexe : noter la date, l’étage et la pièce, prévenir les voisins de palier et faire remonter l’information au gestionnaire, car une infestation de cité se règle à l’échelle de la cage d’escalier.',
        photo: photoVille('villeneuve-saint-georges', 'quartier-nord.jpg', 'Rue Jean-Guyonnet dans le quartier Nord de Villeneuve-Saint-Georges', 'La **rue Jean-Guyonnet**, dans le quartier Nord : en résidence, une infestation se traite pour toute la cage d’escalier, pas pour un seul logement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Jean_Guyonnet_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-11_-_1.jpg'),
      },
      {
        nom: 'Blandin-Belleplace, le Val Saint-Georges et l’Yerres',
        texte: 'Au sud-est, **Blandin-Belleplace**, à la limite de Montgeron et de Crosne, et le **Val Saint-Georges**, voisin du parc départemental de la **Saussaie-Pidoux**, sont surtout pavillonnaires. Une maison n’a pas les gaines d’un immeuble, mais elle peut avoir un **sous-sol**, un regard dans le jardin et des siphons de sol qui sèchent l’été. C’est le terrain de la blatte orientale, qui préfère les pièces basses et humides, près de l’**Yerres** comme partout où le réseau d’eaux usées a vieilli. Nous contrôlons siphons, traversées de tuyaux et pied des murs avant de traiter.',
        photo: photoVille('villeneuve-saint-georges', 'communs-belleplace.jpg', 'Maison ancienne à toit de tuiles derrière un mur de moellons, communs du château de Belleplace à Villeneuve-Saint-Georges', 'Les **communs du château de Belleplace** : dans les maisons anciennes à sous-sol, la blatte orientale remonte par les canalisations.', 'Artvill', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Communs_du_Ch%C3%A2teau_de_Belleplace_(Villeneuve-Saint-Georges)_octobre_2022_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à Villeneuve-Saint-Georges ? Comparez avec ces 4 photos',
    intro: 'Une cuisine du Bois Matar et le sous-sol d’une maison du Val Saint-Georges n’abritent pas le même insecte. Avant de choisir un traitement, regardez la taille, la couleur et l’endroit où vous l’avez surpris ; en cas de doute, envoyez-nous l’image sur WhatsApp et nous trancherons.',
    items: [
      {
        nom: 'La blatte germanique, couleur café au lait',
        texte: 'L’adulte atteint **13 à 16 mm** ; on repère sur son bouclier, à l’arrière de la tête, **deux bandes sombres** bien parallèles. Incapable de survivre dehors, elle s’installe dans les recoins chauds et humides : arrière du réfrigérateur, dessous de l’évier, charnières des placards, moteur du lave-linge. Dans les appartements du plateau et du quartier Nord, c’est elle que nous cherchons en premier ([le petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : le cafard des cuisines d’appartement, reconnaissable à ses deux bandes sombres.' },
      },
      {
        nom: 'La blatte orientale, noire et incapable de voler',
        texte: 'Plus grosse (**18 à 29 mm**), **marron foncé à noire** et luisante, elle avance sans se presser et **ne vole pas**. Elle recherche la fraîcheur et l’humidité : caves, regards, vides sous plancher, canalisations. Dans le centre bas et les maisons proches de l’Yerres ou de la Seine, c’est à elle qu’il faut penser quand un gros insecte sombre apparaît au rez-de-chaussée, au pied d’un siphon ou d’un mur de cave. Sa capsule de 12 à 18 œufs, la femelle l’abandonne à proximité d’un point de nourriture au lieu de la transporter.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes noirs et jeunes brun-rouge : l’espèce des sous-sols humides.' },
      },
      {
        nom: 'L’oothèque, la preuve d’une colonie qui se reproduit',
        texte: 'Chez la blatte germanique, c’est une petite capsule brune d’**environ 6 mm**, qui abrite en moyenne **une trentaine d’œufs**, parfois 18, parfois 50. La mère la transporte fixée à l’arrière de son corps jusqu’à peu avant l’éclosion, environ un mois plus tard. Des capsules vides retrouvées derrière un meuble signifient que plusieurs générations sont déjà nées chez vous ([les œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle de **blatte germanique** avec son **oothèque** encore accrochée sous l’abdomen.' },
      },
      {
        nom: 'Les jeunes, sans ailes et très sombres',
        texte: 'À la sortie de l’œuf, une jeune blatte mesure **environ 3 mm**, paraît presque noire et n’a pas d’ailes. On la prend facilement pour une fourmi ou un petit coléoptère. Plusieurs tailles de jeunes réunies au même endroit, c’est le signe d’une colonie installée depuis des semaines ([reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques**, sombres et sans ailes, de quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'Villeneuve-Saint-Georges en pratique : crues, bâti ancien et immeubles réhabilités',
    paras: [
      'La ville vit avec ses rivières. En janvier 1910, la Seine a envahi la gare, sa place, l’avenue Carnot et la rue de Paris, au point que l’on s’y déplaçait en bateau ; des repères de cette crue restent visibles dans la commune (Wikipédia). Pour les blattes, ce passé se lit dans les **sous-sols** : caves en contrebas, murs qui retiennent l’humidité, réseaux d’eaux usées anciens. La blatte orientale s’y plaît. Si vous en voyez une au rez-de-chaussée, examinez d’abord les siphons de sol, les regards et les passages de tuyaux de la cave.',
      'Dans les immeubles collectifs chauffés, à l’inverse, ni la crue ni l’hiver ne changent grand-chose. Sous **15 °C**, la blatte germanique ne se développe pratiquement plus (université Rutgers), mais une cuisine d’immeuble ne descend jamais à cette température. Une blatte croisée en février au Bois Matar n’est donc pas une rescapée de l’été : la colonie se reproduit toute l’année et ne partira pas d’elle-même ([le cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
      'Le centre ancien est en pleine **requalification** depuis 2009 : logements anciens rénovés, nouveaux équipements, espaces publics transformés. Les chantiers ouvrent des cloisons, des faux plafonds et des coffrages ; ils dérangent des colonies installées là depuis longtemps, qui gagnent alors les logements voisins. Si des cafards apparaissent pendant ou juste après des travaux dans votre immeuble, prévenez le syndic ou le bailleur : mieux vaut traiter l’ensemble avant que les logements neufs ne soient habités.',
      'La ville est enfin un **nœud de transports** : deux gares du RER D, la route nationale 6 qui traverse le centre, plusieurs lignes de bus et, depuis 2025, le Câble 1. Les blattes ne s’accrochent pas aux voyageurs, mais elles arrivent dans les **cartons de déménagement**, l’électroménager d’occasion et les livraisons des commerces. Avant de brancher un frigo ou un four récupéré, inspectez la grille du moteur et l’arrière à la lampe ; pour une boutique du centre, ouvrez les cartons à la réception et ne les gardez pas en réserve.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Villeneuve-Saint-Georges (94190) : comment se déroule notre passage',
    etapes: [
      { t: 'Le devis sur photo', x: 'Une image de l’insecte, de ses déjections ou d’une capsule d’œufs, transmise sur WhatsApp, ou un appel au 07 68 07 72 19 : il ne nous en faut pas plus pour reconnaître l’espèce et chiffrer. Le tarif démarre **à 120 € TTC** pour un T1 ou un T2 ; une maison, un grand logement ou un commerce font l’objet d’un devis gratuit ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'L’inspection', x: 'Le technicien commence par chercher, pas par pulvériser : lampe torche, miroir, ouverture des caches de plinthes et des trappes de visite. En appartement, il suit les **colonnes d’eau** et passe en revue l’électroménager ; dans une maison de Blandin-Belleplace ou du Val Saint-Georges, il descend au **sous-sol** et contrôle siphons et regards.' },
      { t: 'Le traitement ciblé', x: 'Quelques gouttes de **gel appât** professionnel, placées le long des chemins empruntés par les blattes, sont rapportées jusque dans leurs abris. Face à une population importante, notre technicien **Certibiocide** ajoute un **insecticide professionnel**, appliqué uniquement dans les fentes, les plinthes et les gaines. Près des aliments, on préfère la **vapeur sèche**, sans produit ; le **colmatage** termine le travail.' },
      { t: 'Le suivi et l’attestation', x: 'À l’abri de leur capsule, certains œufs éclosent après la visite : un contrôle, selon ce que prévoit le devis, permet d’achever le traitement. L’**attestation** remise liste les pièces traitées, et la **garantie d’un an** court à partir de l’intervention.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Villeneuve-Saint-Georges (94190) : cinq situations types',
    cas: [
      { t: 'La cuisine d’une cité du quartier Nord', x: 'Des blattes autour de l’évier et dans le placard à vaisselle, une bombe du commerce qui n’a rien changé. Dans une tour, nous cherchons le foyer dans le coffrage de la colonne et sous le meuble d’évier, d’où les insectes peuvent passer chez les voisins. Nous traitons au gel, repérons les passages de tuyaux à boucher et remettons un constat qui aide à demander au bailleur une intervention sur toute la colonne.' },
      { t: 'Le gros cafard noir au sous-sol d’une maison', x: 'Un insecte noir, lent, de 2 cm ou plus, vu près de la chaudière ou d’un siphon : ce portrait est celui de la **blatte orientale**, qui remonte du réseau. Sous-sol et pièces d’eau sont traités, les siphons remis en eau et les traversées de murs rendues étanches ([le cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'Le commerce de bouche près du marché', x: 'Boulangerie, épicerie, traiteur ou snack du centre : fours chauds, compresseurs de vitrines, plonge humide et cartons de livraison offrent tout ce qu’il faut aux blattes. Le technicien vient en dehors des heures de vente et laisse un plan de lutte, un registre et une attestation pour les services d’hygiène ([le plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le logement rénové où les blattes reviennent', x: 'Cuisine refaite à neuf, et malgré tout des cafards quelques semaines plus tard. Les colonies cachées dans les cloisons ou chez les voisins n’ont pas disparu avec les travaux. Nous cherchons d’abord d’où elles reviennent (gaine, faux plafond, logement mitoyen), sinon le même scénario se répète après chaque traitement.' },
      { t: 'La salle de bains d’un immeuble ancien', x: 'Des cafards qui sortent de la bonde de douche ou de l’évacuation du lave-linge : dans le bâti ancien du centre ou de Triage, les canalisations servent de couloir. Le traitement des passages de tuyaux, un siphon toujours en eau et, au besoin, une intervention dans la cave règlent le problème ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Villeneuve-Saint-Georges : à qui revient la facture du traitement ?',
    paras: [
      'Le texte qui s’applique est l’article 6 de la loi du 6 juillet 1989 : le propriétaire doit remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Si vous découvrez des blattes en emménageant, ou dans les toutes premières semaines, la dépense revient en principe au propriétaire. Faites-le constater par écrit, photos à l’appui, sans tarder.',
      'Après quelques mois de location, la vraie question est celle de la provenance. Des insectes cantonnés à votre cuisine, sans signe ailleurs dans l’immeuble : la facture est en principe pour vous. Des blattes qui sortent du local à poubelles, des caves ou des gaines, ou que les voisins voient aussi : l’organisation incombe au bailleur ou au syndic, et la dépense est ensuite récupérable dans les **charges locatives** (service-public.fr), puisqu’elle concerne les **parties communes**.',
      'Dans une commune où 68,5 % des logements sont des appartements et où le parc social représente au moins un quart des résidences principales (loi SRU, d’après Wikipédia), un traitement coordonné évite que les blattes passent d’un logement à l’autre. Sur notre attestation figurent les pièces traitées et les accès repérés : joignez-la à votre courrier au gestionnaire, elle appuie la demande ([qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte une désinsectisation contre les blattes à Villeneuve-Saint-Georges ?', a: 'Le premier prix est de **120 € TTC**, valable pour un T1 ou un T2. Maison avec sous-sol, quatre pièces, commerce ou colonie ancienne : nous établissons un devis gratuit, communiqué avant de venir, d’après vos photos ou un échange téléphonique ([détail des tarifs](/tarifs/cafards)).' },
    { q: 'Mon immeuble est dans le centre ancien, près de la Seine : pourquoi ai-je deux sortes de cafards ?', a: 'Parce que le bâti ancien du centre cumule des cuisines chauffées, où vit la **blatte germanique**, et des **caves** humides reliées à de vieux réseaux, où vit la **blatte orientale**. Les deux se traitent séparément : gel dans les cuisines pour la première, intervention dans la cave et sur les passages de canalisations pour la seconde.' },
    { q: 'Les crues de la Seine et de l’Yerres ont-elles un lien avec les cafards ?', a: 'Un lien indirect. Les blattes ne sortent pas de la rivière, mais les secteurs bas inondés en 1910, autour de la gare et de l’avenue Carnot, ont gardé des caves humides et des réseaux anciens que la blatte orientale apprécie. Après de fortes pluies, jetez un œil aux siphons de sol et aux regards du sous-sol.' },
    { q: 'J’habite au Bois Matar : la réhabilitation des immeubles a-t-elle réglé le problème des cafards ?', a: 'Pas forcément. Les travaux de 2012 à 2015 ont rénové les bâtiments, mais une colonie de blattes germaniques peut survivre dans une gaine ou chez un voisin, puis recoloniser les logements. Si vous en voyez, écrivez au bailleur en précisant la date et l’étage, puis faites traiter votre cuisine sans attendre.' },
    { q: 'Graviers, Sellier, Guynemer : comment éviter que les cafards reviennent après le traitement ?', a: 'En traitant votre logement **et** en condamnant les accès qu’empruntent ceux des voisins : jour autour d’une évacuation, coffrage mal refermé, plinthe décollée. Si plusieurs appartements de la cage sont touchés, demandez au gestionnaire une intervention coordonnée : c’est la seule façon d’arrêter le va-et-vient d’un logement à l’autre.' },
    { q: 'Villeneuve-Triage est isolé du reste de la ville : y intervenez-vous facilement ?', a: 'Oui. Le quartier a sa propre gare du RER D et nos techniciens s’y rendent par la route comme partout ailleurs dans la commune. Dans les immeubles anciens de Triage, nous regardons de près les colonnes d’eau et les caves, quand elles sont partagées par toute la cage d’escalier.' },
    { q: 'Je vis dans un pavillon du Val Saint-Georges : par où entrent les blattes ?', a: 'D’abord par le bas : siphon de sol de la buanderie ou du garage qui s’assèche, regard de visite mal fermé, fissure au pied d’un mur, gaine de câble qui traverse la façade. Une fois par semaine, faites couler de l’eau dans les évacuations rarement utilisées et rebouchez les traversées de murs ; un piège collant au sous-sol vous dira si le problème persiste.' },
    { q: 'Je tiens un commerce près du marché du centre : quelles obligations contre les cafards ?', a: 'Si vous manipulez des denrées, le règlement européen (CE) n° 852/2004 vous impose des **procédures de lutte contre les nuisibles**. Concrètement : un plan de prévention, des passages réguliers d’un professionnel, un registre et des attestations à montrer lors d’un contrôle. Nous venons en dehors de vos horaires d’ouverture, jours de marché compris.' },
    { q: 'Des cafards dans mon logement social : qui dois-je prévenir ?', a: 'Votre **bailleur**, par écrit (courrier ou formulaire de réclamation), avec photos et dates. S’il y a des blattes dans les parties communes ou chez plusieurs voisins, c’est à lui d’organiser le traitement de l’immeuble. Pour votre propre logement, gardez une copie de tous vos échanges.' },
    { q: 'Pouvez-vous venir en urgence à Villeneuve-Saint-Georges le dimanche ?', a: 'Oui : dimanche, jour férié ou soirée, le tarif ne change pas. Une photo nous aide à préparer le matériel adapté, puis nous vous proposons la première plage horaire disponible.' },
    { q: 'Comment savoir si c’est bien une blatte et pas un autre insecte ?', a: 'Corps plat, longues antennes fines, fuite éclair vers l’ombre quand la lumière s’allume : voilà une blatte. Poissons d’argent, grillons ou certains coléoptères peuvent tromper au premier coup d’œil ; notre guide des [insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) détaille les différences, et une photo suffit pour lever le doute.' },
    { q: 'Doit-on sortir de chez soi pendant le traitement ?', a: 'Pas avec le gel : les gouttes sont minuscules et logées dans des fentes. Quand nous devons pulvériser, les pièces concernées restent fermées quelques heures, puis on aère largement. Le délai dépend du produit ; nous l’allongeons s’il y a un nourrisson, une personne âgée ou un animal dans le foyer.' },
    { q: 'Quand ne verrai-je plus de cafards ?', a: 'Pas le lendemain : attirés par l’appât, les insectes se montrent parfois plus qu’avant pendant quelques jours. Une baisse nette demande **7 jours ou plus** selon l’université de Californie ; il faut ensuite plusieurs semaines pour que les jeunes nés des dernières capsules disparaissent eux aussi.' },
    { q: 'J’ai pulvérisé un aérosol du supermarché : est-ce gênant ?', a: 'Un peu. Ce genre de produit pousse les blattes à se réfugier plus loin, dans les cloisons ou chez les voisins, et ses résidus les détournent du gel. Donnez-nous le nom du produit et la date d’utilisation : les appâts seront placés en conséquence ([les limites du fumigène](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards transmettent-ils des maladies ?', a: 'Les blattes font la navette entre la poubelle, le siphon et le plan de travail, et salissent ce qu’elles touchent. Leurs déjections et les peaux laissées à chaque mue sont par ailleurs allergisantes : ces **allergènes** peuvent aggraver un asthme, chez l’enfant en particulier (Wikipédia). Dans une pièce où l’on cuisine, cela justifie d’agir vite.' },
    { q: 'Existe-t-il une solution sans insecticide ?', a: 'Pour une petite infestation dans des recoins accessibles, oui : la **vapeur sèche** à haute température tue blattes et œufs dans les jointures du carrelage, sous les appareils et dans les glissières de tiroirs, sans aucun produit. Associée au colmatage et à un bon rangement, elle suffit parfois. Si la colonie vit dans une gaine, nous vous le dirons et proposerons un gel.' },
    { q: 'Que préparer avant votre arrivée ?', a: 'Videz le meuble sous l’évier, écartez si possible le réfrigérateur du mur, enfermez les denrées dans des boîtes et laissez les plinthes telles quelles les jours précédents, sans lessivage. Si vous avez des animaux, prévoyez de les tenir à l’écart pendant le passage.' },
    { q: 'Que se passe-t-il si les blattes réapparaissent après votre passage ?', a: 'Appelez-nous : pendant **un an**, nous revenons voir ce qui se passe dans les pièces traitées et retraitons si nécessaire. Nous cherchons aussi la cause (logement voisin, colis, nourriture accessible), car c’est elle qui décide de la suite.' },
    { q: 'Travaillez-vous aussi autour de Villeneuve-Saint-Georges ?', a: 'Oui, dans les communes qui la bordent : [Valenton](/cafards/valenton), [Limeil-Brévannes](/cafards/limeil-brevannes), [Villeneuve-le-Roi](/cafards/villeneuve-le-roi) de l’autre côté de la Seine, [Ablon-sur-Seine](/cafards/ablon-sur-seine) et [Choisy-le-Roi](/cafards/choisy-le-roi), et plus largement dans le reste du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment vous joindre pour un devis ?', a: 'Le plus simple : une photo envoyée sur WhatsApp (insecte, traces ou recoin où vous l’avez vu), ou un appel au **07 68 07 72 19**. Le devis écrit vous parvient avant la prise de rendez-vous ; il est gratuit et ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    wiki('Villeneuve-Saint-Georges', 'quartiers, crue de 1910, logement, transports'),
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Villeneuve-Saint-Georges (94190) : sept repères avant d’appeler',
      points: [
        '**Prix d’appel** : 120 € TTC pour un petit logement (T1 ou T2) ; maison, grand appartement et commerce sur devis gratuit ([voir les prix](/tarifs/cafards)).',
        '**Deux espèces** : la germanique dans les cuisines d’appartement, l’orientale dans les sous-sols humides du centre et des pavillons.',
        '**Recherche du nid** avant tout traitement : électroménager, évier, colonnes d’eau, caves, siphons.',
        '**Gel appât** d’abord, pulvérisation localisée si nécessaire, **vapeur sèche** sans produit pour les recoins.',
        '**Cités du Nord et du Bois Matar** : une action coordonnée par cage d’escalier évite les retours.',
        '**Un an de garantie**, avec un document écrit à remettre au bailleur, au syndic ou aux services d’hygiène.',
        '**Sept jours sur sept** : nous arrivons de Saint-Maurice, y compris le soir, sans surcoût.',
      ],
    },
    barometre: 'Aucun chiffre de cette page n’est inventé : dimensions des blattes, œufs par capsule et délai d’efficacité des appâts proviennent d’universités ou de textes officiels. Pour connaître l’insecte en détail, consultez notre page [cafards et blattes](/services/cafards-blattes) et l’article [pourquoi des cafards en appartement](/blog/cafards-appartement-causes-solutions).',
    interventionNote: 'Nos clients nous envoient des photos de leur cuisine une fois traitée : elles sont réunies plus bas. Une blatte surprise loin de la cuisine ? Lisez [un cafard dans la chambre : que faire](/blog/cafard-dans-la-chambre).',
    methodes: {
      titre: 'Cafards à Villeneuve-Saint-Georges : gel, insecticide ou vapeur, quel traitement choisir ?',
      intro: 'Le choix dépend de l’espèce, de l’endroit et de l’ampleur de l’infestation : une cuisine de cité, un sous-sol de pavillon et un fournil de boulangerie ne demandent pas les mêmes outils.',
      items: [
        { t: 'Le gel appât', x: 'C’est la base de nos interventions contre la blatte germanique. Les blattes le consomment, regagnent leur cachette et y meurent ; d’autres s’intoxiquent à leur contact. L’université de Californie constate de meilleurs résultats avec les appâts qu’avec les pulvérisations, à condition de les poser au bon endroit ([pourquoi le gel du commerce déçoit](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'L’insecticide en pulvérisation localisée', x: 'Réservé aux infestations importantes et aux sous-sols où vit la blatte orientale. Le technicien **Certibiocide** traite fentes, plinthes, gaines et passages de tuyaux, jamais les surfaces où l’on prépare les repas, puis complète au gel.' },
        { t: 'La vapeur sèche', x: 'Brûlante et presque sans eau, elle tue adultes, jeunes et capsules d’œufs partout où la buse peut passer : jointures, glissières, arrière des appareils. Rien ne reste sur les surfaces, ce qui la rend précieuse dans une boutique alimentaire ou chez une famille qui préfère éviter l’insecticide.' },
        { t: 'Le colmatage', x: 'Mastic autour des tuyaux, plaque sur un coffrage ouvert, grille sur un regard : sans fermer les passages, les blattes du voisin ou du réseau reviennent. Nous vous montrons les points à boucher.' },
        { t: 'Ce que nous déconseillons', x: 'Bombes et diffuseurs en grande surface chassent la colonie vers l’intérieur des murs et vers le palier. Pendant quelques jours on croit avoir gagné ; ensuite les insectes ressortent, répartis dans plus de pièces qu’avant ([fumigène anti-cafard : notre avis](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Villeneuve-Saint-Georges : 6 raisons',
      items: [
        { t: 'Le prix avant la visite', x: 'Dès 120 € TTC pour un T1 ou un T2 ; au-delà, un devis écrit et gratuit sur photo. Aucun supplément découvert sur place.' },
        { t: 'Un diagnostic d’espèce', x: 'Blatte des cuisines ou blatte des caves : nous identifions l’insecte, parce que le bon traitement en dépend.' },
        { t: 'Du temps passé à chercher', x: 'Démontage des caches, inspection des moteurs et des colonnes : le nid se trouve rarement là où l’on voit les cafards.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du **Certibiocide**, ils emploient des produits professionnels autorisés, posés là où ni un enfant ni un animal ne peut les atteindre.' },
        { t: 'Un document pour vos démarches', x: 'L’attestation remise après l’intervention sert auprès du bailleur, du syndic ou lors d’un contrôle d’hygiène.' },
        { t: 'Une équipe proche', x: 'Saint-Maurice n’est qu’à quelques kilomètres au nord : un retour pour vérifier le résultat ne pose aucun problème d’organisation.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Villeneuve-Saint-Georges : les gestes utiles et les erreurs',
      faire: [
        'Enfermer farine, riz, biscuits et croquettes dans des **bocaux** ou des boîtes à couvercle.',
        'Ne rien laisser tremper : évier **vide et essuyé** au moment du coucher.',
        'Sortir le **sac d’ordures** le soir plutôt que le lendemain.',
        'Verser un fond d’eau dans les **évacuations** oubliées : buanderie, garage, lavabo du sous-sol.',
        'Garder une **photo** nette de l’insecte ou des traces trouvées.',
      ],
      eviter: [
        'Vaporiser un **aérosol** ou déclencher un fumigène.',
        'Récurer à grande eau les **recoins** où passent les blattes la veille du passage.',
        'Garder des **cartons** vides dans la cuisine ou à la cave.',
        'Transporter un micro-ondes ou un grille-pain infesté vers **une autre pièce**.',
        'Miser sur l’**hiver** : dans un appartement chauffé, la colonie ne ralentit pas.',
      ],
      note: 'Pour aller plus loin : [les remèdes maison face aux cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate), ce qu’ils peuvent faire et ce qu’ils ne font pas.',
    },
    tarifsIntro: 'À Villeneuve-Saint-Georges, le prix tient compte de la surface touchée, de l’espèce (cuisine d’appartement ou sous-sol de maison) et de l’importance de la colonie. Il vous est communiqué avant que nous venions.',
    garantie: {
      titre: 'Retour des cafards à Villeneuve-Saint-Georges : comment fonctionne la garantie',
      paras: [
        'Les pièces traitées restent garanties douze mois. Au moindre retour, nous repassons, constatons et retraitons ; il suffit de nous prévenir rapidement et de ne rien pulvériser en attendant.',
        'À chaque retour, nous cherchons la cause : œufs éclos après le premier passage, logement voisin non traité dans une cité, siphon resté à sec dans une maison, carton ou appareil rapporté. Si la source se trouve hors de votre logement, le compte rendu que nous rédigeons appuie votre demande auprès du gestionnaire.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et bailleurs à Villeneuve-Saint-Georges : un suivi régulier contre les blattes',
      intro: 'Autour du marché, de la gare et de la nationale 6, les commerces se suivent, et une partie d’entre eux vend ou prépare des aliments. Pour ceux-là, le règlement européen sur l’hygiène des denrées impose une lutte organisée contre les nuisibles.',
      items: [
        { t: 'Restauration et snacks', x: 'Fourneaux, hottes, plonge, compresseurs de chambre froide : visites en dehors du service, plan écrit, cahier de suivi et attestation à chaque passage.' },
        { t: 'Boulangeries et épiceries', x: 'Fournils chauds, réserves, cartons de livraison : contrôle à la réception, gel dans les zones à risque, fréquence adaptée à l’activité.' },
        { t: 'Bailleurs et syndics', x: 'Campagnes organisées montée par montée, sous-sols et locaux poubelles inclus, avec un bilan pour chaque appartement visité.' },
        { t: 'Cuisines collectives', x: 'Offices, cantines, locaux techniques d’établissements de soins ou d’enseignement : interventions planifiées pour ne pas gêner l’activité.' },
      ],
    },
    prevention: {
      titre: 'Une fois traité : tenir les blattes à distance à Villeneuve-Saint-Georges',
      items: [
        { t: 'Les siphons', x: 'Dans une maison ou un rez-de-chaussée, un siphon sec est une porte ouverte sur le réseau : un verre d’eau chaque semaine suffit à la refermer.' },
        { t: 'Les miettes', x: 'Grille-pain, dessous du four, gamelles : ce sont les restes oubliés qui nourrissent une colonie naissante.' },
        { t: 'Les fuites', x: 'Un joint qui goutte sous l’évier abreuve les blattes toute la nuit. Faites-le réparer sans attendre.' },
        { t: 'Les traversées', x: 'Bouchez au mastic les trous autour des tuyaux et des câbles, surtout dans les immeubles où les cuisines sont empilées.' },
        { t: 'Le contrôle', x: 'Deux ou trois plaques engluées, l’une derrière le frigo, l’autre au sous-sol : au premier insecte collé, vous saurez qu’il faut nous rappeler.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Villeneuve-Saint-Georges (94190) : un exterminateur 7 jours sur 7',
      paras: [
        'Un commerce alimentaire à la veille d’une inspection, une cuisine envahie en pleine journée, un logement où vit un nourrisson ou une personne asthmatique : dans ces cas d’**urgence**, nous réorganisons la tournée pour venir au plus tôt, week-end compris.',
        'Décrivez la situation au **07 68 07 72 19** ou par WhatsApp : vous connaîtrez le tarif et l’heure de passage. L’**exterminateur de cafards** qui se déplace emporte gel, pulvérisateur et générateur de vapeur, si bien que le traitement commence dès son arrivée.',
      ],
    },
    mairieNote: 'À Villeneuve-Saint-Georges, pour des blattes dans les parties communes, le premier interlocuteur est le bailleur ou le syndic, à qui l’on écrit. Si l’immeuble reste dans un état d’hygiène dégradé malgré vos démarches, la mairie, compétente en matière de salubrité, peut être saisie ; l’Agence régionale de santé peut l’être pour un logement insalubre.',
  },
}

export default fiche
