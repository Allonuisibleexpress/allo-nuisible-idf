import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Ormesson-sur-Marne (refonte du 22/12/2026). Faits sur la ville : infos.py (geo.api.gouv.fr 94055 : 10 977 habitants,
// 3,43 km², 3 197 hab/km²) et dossier maquettes/outils/derat-blocs/dossiers/ormesson-sur-marne.txt : Insee, recensement 2023
// (87,6 % de maisons, 63,8 % des résidences principales achevées de 1946 à 1990, 11 % avant 1946, 528 appartements contre 226 en
// 2012), article Wikipédia de la commune (Amboile, marquisat de 1758, nom de 1927, Morbras, parc départemental, climat, petite
// enfance, soins, limitrophes), articles « Château d’Ormesson » (fin du XVIe siècle, classement de 1889, 140 ha dont 66 de parc classé
// et 54 de golf, pièce d’eau), « Morbras » (limite avec Sucy-en-Brie), « Amboile » (moulin, rue d’Amboile limite de Chennevières) et
// « Église Notre-Dame-de-l’Assomption » (1764, agrandie en 1967-1968).
// Écartés : « chef-lieu d’arrondissement » (douteux), famille d’Ormesson et maires, 1 % de logements sociaux (2015, ancien), numéros
// de bus, ruine du moulin en 1892 (la photo montre une maison debout : état actuel non précisé), relief chiffré (sans source directe
// dans l’extrait), « basés à 7,7 km » (ancienne page). Emplacement du sentier devant la Ferme non précisé dans le texte.
// Photos : église, allée du château, sentier de Gournay et sentier devant la Ferme inédits dans les familles refondues ; le moulin
// d’Amboile sert aussi sur la page cafards, avec une autre légende (seule autre vue de ce secteur hors puces et chenilles).
const GEO = geo('94055', 'Ormesson-sur-Marne')
const WIKI_VILLE = wiki('Ormesson-sur-Marne', 'Amboile, marquisat de 1758, Morbras, parc départemental, climat, petite enfance, communes limitrophes')
const WIKI_CHATEAU = wiki('Château d’Ormesson', 'construction, classement, domaine, parc, golf, pièce d’eau')
const WIKI_MORBRAS = wiki('Morbras', 'limite entre Sucy-en-Brie et Ormesson-sur-Marne')
const WIKI_AMBOILE = wiki('Amboile', 'ancien nom de la commune, moulin, rue d’Amboile')
const WIKI_EGLISE = wiki('Église Notre-Dame-de-l’Assomption d’Ormesson-sur-Marne', 'commencée en 1764, agrandie en 1967-1968')
const INSEE: Source = { label: 'Insee, dossier complet d’Ormesson-sur-Marne (94055) : logements, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94055' }

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Pavillons serrés le long de sentiers étroits, jardins clos de murs, grand parc du château, rives du Morbras : Ormesson-sur-Marne se visite de clôture en clôture, et la souris domestique ne s’en prive pas. Nous découvrons son point d’entrée, vidons la maison de ses occupantes et scellons les ouvertures.',
  societe: {
    titre: 'Société de dératisation à Ormesson-sur-Marne (94490) : un métier de sous-sols, de clôtures et de recoins',
    paras: [
      'Voici une ville de maisons, au sens strict : **87,6 %** des logements ormessonnais en sont, d’après l’Insee (2023). Les **10 977 habitants** se partagent **3,43 km²**, ce qui rapproche les façades et multiplie les murs de jardin. Une souris n’a donc pas à courir loin pour changer d’adresse. Son itinéraire type : un sentier, un muret, une terrasse, puis la porte du garage.',
      'Physiquement, l’obstacle est mince. D’après l’université de Californie, **6 mm** lui suffisent pour passer, et elle bâtit sa vie dans un rayon de moins de **9 mètres** autour du nid. Un sous-sol de pavillon contient tout son univers : la chaleur du ballon d’eau, les cartons, le sac de croquettes. C’est pourquoi notre **société de dératisation** inspecte d’abord ce niveau bas, avant même la cuisine où vous l’avez aperçue.',
      'Titulaires du **Certibiocide**, nos techniciens arrivent de **Saint-Maurice** tous les jours, samedi et dimanche inclus. Pour un terrier sous une dalle ou une bête de la taille d’une main, rendez-vous à la page [dératisation à Ormesson-sur-Marne](/deratisation/ormesson-sur-marne). Des points noirs qui sautent sur les chaussettes : [puces à Ormesson-sur-Marne](/puces/ormesson-sur-marne). Une bestiole brune près de la machine à café : [cafards à Ormesson-sur-Marne](/cafards/ormesson-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '87,6 %', texte: 'de maisons parmi les logements d’Ormesson-sur-Marne (Insee, 2023) : pour la souris, cela signifie des garages, des bouts de jardin et des ouvertures à chaque numéro de la rue.', source: INSEE },
    { valeur: '63,8 %', texte: 'des résidences principales ont été achevées entre 1946 et 1990 (Insee) : l’époque des vides sanitaires, des sous-sols semi-enterrés et des portes basculantes.', source: INSEE },
    { valeur: '528', texte: 'appartements en 2023, contre 226 en 2012 (Insee) : la ville se densifie, et avec elle apparaissent des parkings, des gaines et des locaux à poubelles communs.', source: INSEE },
    { valeur: '18 à 21 jours', texte: 'de gestation chez la souris (université de Californie) : trois semaines d’hésitation, et une nouvelle portée a déjà vu le jour.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Ormesson-sur-Marne : l’église, le château, le moulin et deux sentiers à la loupe',
    intro: 'Le bourg s’appelait **Amboile** avant de prendre le nom d’Ormesson, après 1758 (Wikipédia). De ce village il reste une église, un moulin, un château et son domaine ; tout autour s’est étendue une ville de pavillons. Cinq arrêts pour comprendre où la souris s’installe.',
    zones: [
      {
        nom: 'Autour de Notre-Dame-de-l’Assomption',
        texte: 'Commencée en 1764, l’**église** a été agrandie en 1967-1968 (Wikipédia). Les constructions antérieures à 1946 sont minoritaires, **11 %** des résidences principales selon l’Insee, et méritent un regard à part : cave sous le salon, plancher ventilé, soupirail à barreaux sans grille. Une souris y descend par le jardin et remonte par la canalisation. Le traitement va donc de la cave vers le haut, jamais l’inverse.',
        photo: photoVille('ormesson-sur-marne', 'derat-eglise-notre-dame-de-l-assomption.jpg', 'Le haut de la façade et le clocheton à horloge de l’église Notre-Dame-de-l’Assomption, à Ormesson-sur-Marne', 'Le clocheton de **Notre-Dame-de-l’Assomption** : aux abords, les maisons les plus anciennes ont des caves dont chaque soupirail se grillage.', 'Benjism89', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ormesson-sur-Marne_-_Church_-_1.jpg'),
      },
      {
        nom: 'Le château, son parc et le golf',
        texte: 'Bâti à la fin du XVIe siècle et classé en 1889, le **château d’Ormesson** commande un domaine de **140 hectares**, dont 66 de parc classé et 54 de **golf** (Wikipédia). C’est une propriété privée, que l’on ne traite pas depuis son jardin. En revanche, on peut rendre sa maison étanche : quand l’herbe sèche et que les feuilles tombent, les petits rongeurs des lisières explorent les clôtures voisines. Garage, remise à tondeuse et local de piscine passent en tête de notre visite.',
        photo: photoVille('ormesson-sur-marne', 'parc-du-chateau.jpg', 'L’allée pavée bordée d’arbres du parc du château d’Ormesson, le château au fond', 'L’**allée pavée du château** : derrière ces pelouses et ces grands arbres commencent les jardins, première étape des souris de lisière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ch%C3%A2teau_Ormesson_Marne_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Le moulin d’Amboile et les rives du Morbras',
        texte: 'Au sud-est, le **Morbras** marque la limite avec Sucy-en-Brie, et l’ancien **moulin d’Amboile**, moulin à eau des seigneurs du lieu, se tenait sur sa rive droite (Wikipédia). Ce secteur demande de bien nommer l’animal. Une crotte minuscule dans un tiroir, c’est la souris. Une galerie dans la berge, c’est le rat. Les deux peuvent habiter la même rue, et leur traitement diffère. Dans les maisons proches du ruisseau, nous contrôlons les regards en plus des grilles et des seuils.',
        photo: photoVille('ormesson-sur-marne', 'moulin-d-amboile.jpg', 'Le moulin d’Amboile à Ormesson-sur-Marne, maison à toit de tuiles et lucarne à horloge derrière un portail de fer', 'Le **moulin d’Amboile**, toit de tuiles et lucarne à horloge : sur une bâtisse de ce type, nous vérifions les seuils, les volets et les rives du toit.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Amboile_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Le sentier de Gournay, entre deux murs',
        texte: 'Un ruban d’asphalte, un mur à gauche, un mur à droite : le **sentier de Gournay** résume l’Ormesson pavillonnaire. Personne ne s’y attarde, aucune voiture n’y passe. La souris le longe à l’abri, puis se glisse sous un portillon ou par un trou d’évacuation d’eau, au bas du mur. Chez les riverains, nous examinons le côté sentier, celui que l’on ne regarde jamais. Une barbacane se protège d’un petit grillage, sans gêner l’écoulement.',
        photo: photoVille('ormesson-sur-marne', 'derat-sentier-de-gournay.jpg', 'Le sentier de Gournay entre deux murs de jardins, à Ormesson-sur-Marne', 'Le **sentier de Gournay** : deux longs murs de clôture, un sol dégagé, et la souris qui trottine au ras de l’enduit une fois la nuit tombée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Gournay_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Le sentier devant la Ferme et les murs de brique creuse',
        texte: 'Le nom du **sentier devant la Ferme** évoque un passé rural ; ses bords, eux, montrent la ville d’après-guerre. D’un côté de la **brique creuse**, de l’autre des plaques de béton entre poteaux. La brique creuse est faite d’alvéoles : cassée à un angle, elle devient un couloir tout prêt. La plaque de béton, elle, laisse un vide quand le sol se tasse. Dans ces rues, le traitement comprend toujours un tour des clôtures et des murs de garage bâtis avec les mêmes matériaux.',
        photo: photoVille('ormesson-sur-marne', 'sentier-devant-la-ferme.jpg', 'Le sentier devant la Ferme à Ormesson-sur-Marne, entre un mur de briques creuses et une clôture en béton', 'Le **sentier devant la Ferme** : une brique creuse ébréchée offre à la souris un tunnel dans l’épaisseur même du mur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Devant_Ferme_-_Ormesson-sur-Marne_(FR94)_-_2022-05-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Ormesson-sur-Marne : quatre preuves à chercher dans un pavillon',
    intro: 'Commencez par le sous-sol, lampe rasante, puis montez. La souris suit toujours le même trajet et sort surtout quand la maison dort, en début de nuit et avant le lever du jour (université du Nebraska). Si une de ces quatre images vous rappelle quelque chose, photographiez et envoyez par WhatsApp.',
    items: [
      {
        nom: 'La silhouette : petit corps, longue queue',
        texte: 'Queue comprise, la souris grise mesure **13 à 18 cm** ; la queue seule fait **7,5 à 10 cm** (université de Californie). Elle ne pèse que **11 à 30 g** (Wikipédia). Vous l’avez vue une seconde, de dos ? Retenez la taille des oreilles et l’épaisseur de la queue, les deux détails qui départagent les espèces dans [notre fiche rat ou souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** sur du béton brut : dans un sous-sol ormessonnais, elle rase les murs entre la chaudière et l’étagère à conserves.' },
      },
      {
        nom: 'Les crottes : petites, pointues, partout',
        texte: 'L’université du Nebraska donne la mesure : **3 à 6 mm** l’unité, **50 à 75** par jour et par animal. Regardez sur la tuyauterie, sous l’escalier, dans la boîte à outils. Ne les touchez pas à main nue. Santé publique France classe la souris parmi les rongeurs qui hébergent la bactérie de la **leptospirose**, et la fiche californienne mentionne la **salmonellose** ainsi que la **chorioméningite lymphocytaire**. Pour vérifier : [les crottes de rongeurs en photos](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** avec deux pièces de monnaie : la même mise en scène, sur votre étagère de garage, nous fait gagner une visite.' },
      },
      {
        nom: 'Le buffet du sous-sol et la chambre d’à côté',
        texte: 'Les réserves de la maison sont en bas : pommes de terre, croquettes, graines de gazon. Un sac rongé par le dessous, une poussière de carton, un relent de **musc** : la souris dîne là. Elle dort à deux pas, dans une boule de fibres prélevées sur un vieux plaid, un isolant ou un journal. Si elle est déjà montée d’un étage, suivez [nos conseils pour une cuisine visitée](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes dans l’angle d’un placard** : en pavillon, le meuble situé au-dessus du garage est le premier que nous vidons.' },
      },
      {
        nom: 'Les failles : porte basculante, grille, terrasse',
        texte: 'Le pavillon d’après-guerre a ses classiques : coin de porte basculante qui bâille, grille de vide sanitaire arrachée, joint ouvert entre terrasse et façade, sortie de sèche-linge. Tout ce qui atteint **6 mm** se ferme, conseille l’université du Nebraska, avec du **grillage fin**, du **mortier**, de la **fibre d’inox** ou du **treillis de cuivre**. Pour ne rien oublier : [la carte des entrées possibles](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris réfugiée au pied d’un mur** : entre une terrasse et une façade, le même vide se forme quand la dalle s’affaisse.' },
      },
    ],
  },
  local: {
    titre: 'Souris à Ormesson-sur-Marne : quatre explications qui tiennent à la ville',
    paras: [
      'La première est la **continuité des jardins**. Les parcelles se touchent, les haies aussi. Un composteur ici, une mangeoire là, une gamelle sur la terrasse d’en face : pour la souris, la rue entière tient lieu de restaurant. Le voisin le plus soigneux peut donc recevoir de la visite. Ce n’est pas une question de propreté, mais de passage laissé ouvert.',
      'La deuxième est le **grand vert** qui borde les maisons : parc du château, golf, rives du Morbras, **parc départemental du Morbras** (Wikipédia). La belle saison y retient les rongeurs. L’hiver, froid dans cette partie du Bassin parisien selon Météo-France, les renvoie vers les murs tièdes. L’enjeu est de survivre : moins d’un an en plein air, deux ou trois ans sous un toit (Wikipédia).',
      'La troisième est le **sous-sol**. Dans une maison d’Ormesson, on y lave, on y bricole, on y stocke. La souris y trouve la paix de 9 heures à 18 heures, puis toute la nuit. Elle peut y élever **5 à 10 portées** dans l’année, de 5 ou 6 petits, eux-mêmes adultes en **5 ou 6 semaines** (université de Californie). Plus le traitement tarde, plus il faut remonter d’étages.',
      'La quatrième est récente : les **appartements**. Leur nombre a plus que doublé en onze ans, de 226 à 528 (Insee). Une résidence neuve n’est pas à l’abri, car un chantier remue la terre et peut déplacer les rongeurs des terrains voisins. Fourreaux non obturés, porte de parking ouverte, local à vélos relié aux gaines : mieux vaut faire vérifier ces points la première année.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Ormesson-sur-Marne (94490) : du sous-sol au grenier, sans rien sauter',
    etapes: [
      { t: 'Un échange pour cadrer', x: 'Au **07 68 07 72 19** ou sur WhatsApp, vous dites ce que vous voyez, nous disons ce que c’est. Puis vient le prix : **dès 120 € TTC** s’il s’agit d’un appartement, un devis gratuit s’il s’agit d’un pavillon, d’un commerce ou d’une résidence ([la grille des tarifs](/tarifs/deratisation)).' },
      { t: 'Un tour complet, dehors compris', x: 'Clôture, terrasse, évents, porte de garage, puis intérieur : le technicien reproduit le voyage de la souris. À la fin, il vous montre les ouvertures trouvées. Vous comprenez ainsi pourquoi le traitement se concentre à tel endroit et pas ailleurs.' },
      { t: 'Une capture ciblée', x: 'Des pièges **deux à deux**, avec un intervalle qui ne dépasse pas **3 mètres** (université de Californie), des plaques engluées sur les tracés étroits, et des **postes d’appâtage** cadenassés lorsque plusieurs pièces sont touchées, garnis d’un biocide à usage professionnel. Sans raticide, la solution s’appelle [Ekomille](/services/deratisation-ecologique).' },
      { t: 'Une maison refermée', x: 'La dernière souris prise, nous garnissons les trous et protégeons les grilles. Le contrôle qui suit dit si le traitement est terminé ; un second passage est organisé si besoin. Vous recevez l’attestation et la **garantie d’un an** prend effet.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Ormesson-sur-Marne (94490) : cinq adresses types, cinq plans d’action',
    cas: [
      { t: 'Le pavillon sur sous-sol', x: 'La chaufferie sent le musc, les graines de gazon ont disparu. Nous traçons la ligne qui va de la porte basculante à la buanderie, y alignons les pièges, puis refermons le bas de porte et le passage de l’évacuation. L’étage n’est équipé que si des traces y montent.' },
      { t: 'La maison voisine du golf ou du parc', x: 'Les visites reprennent chaque automne. Plutôt que de recommencer tous les ans, nous rendons étanches les quatre façades, éloignons bois et compost, et laissons un piège témoin dans la remise. Si la pelouse montre des trous profonds, il faut penser au rat : [voir la page dédiée](/deratisation/ormesson-sur-marne).' },
      { t: 'L’appartement d’une petite résidence', x: 'Bruits dans le coffrage de la salle de bains, au premier étage. L’origine se situe bien plus bas, au parking. Nous traitons le logement et remettons au syndic une note illustrée sur les fourreaux à obturer, faute de quoi le problème passerait simplement à l’étage voisin.' },
      { t: 'Le cabinet médical ou paramédical', x: 'La ville compte des praticiens de plusieurs spécialités (Wikipédia), installés parfois dans une maison. Dossiers papier, salle d’attente, câbles informatiques : la discrétion prime. Nous passons en dehors des consultations, avec du matériel masqué, et signalons toute gaine rongée, source possible d’incendie selon l’université de Californie.' },
      { t: 'La crèche, l’école ou le traiteur', x: 'Des enfants à protéger, des repas à servir : les denrées tombent sous le règlement (CE) 852/2004, qui demande des procédures contre les nuisibles. Dispositifs hors d’atteinte, visites sans public, fiche remplie à chaque contrôle. La direction garde le tout pour les services d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Ormesson-sur-Marne : la facture du pavillon, du bail et de la copropriété',
    paras: [
      'Dans une commune de maisons, la réponse la plus courante est simple : l’occupant propriétaire commande et paie. Un conseil si une clôture mitoyenne est en cause : parlez-en au voisin avant le rendez-vous. Boucher un mur d’un seul côté laisse l’autre ouvert, et partager ce petit chantier coûte moins cher que deux traitements successifs.',
      'Vous êtes locataire d’un pavillon ? Le bailleur doit, selon l’article 6 de la loi du 6 juillet 1989, vous remettre un logement qui n’est pas infesté de nuisibles ou de parasites, et l’administration rappelle sur service-public.fr qu’un logement décent n’en abrite pas. À vous, ensuite, d’entretenir les lieux et de le prévenir vite. Un courriel daté avec images vaut mieux qu’un appel sans trace.',
      'Pour les 528 appartements de la ville, il faut séparer deux choses : chez soi, et les parties communes. Parking, gaines, local à poubelles relèvent du syndic. Le coût de leur dératisation est récupérable sur les locataires, indique service-public.fr. Le mode d’emploi complet figure dans [notre article sur les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement souris pour un pavillon ormessonnais ?', a: 'Un pavillon se chiffre sur devis, gratuitement : le sous-sol, le garage et le nombre d’ouvertures à reprendre pèsent plus que la surface habitable. Un appartement coûte **dès 120 € TTC**. Dans les deux cas, le prix est connu avant l’intervention ([page tarifs](/tarifs/deratisation)).' },
    { q: 'Ma maison donne sur un sentier piéton : est-ce un point faible ?', a: 'Le sentier en lui-même, non ; le bas de votre mur, peut-être. Cherchez les trous d’évacuation d’eau, les briques cassées et le jour sous le portillon. Une grille fine sur chacun, et le couloir devient une impasse pour la souris.' },
    { q: 'Mon mur de garage est en brique creuse : une souris peut-elle vivre dedans ?', a: 'Elle peut y circuler, et parfois y nicher si une alvéole communique avec l’intérieur. Tapotez, cherchez des miettes de brique et des crottes au pied. Nous captons l’animal à sa sortie, puis scellons la brique au mortier.' },
    { q: 'Près du golf, les souris viennent-elles chaque année ?', a: 'Les grandes pelouses et leurs lisières abritent des rongeurs, qui se rapprochent des maisons au froid. Vous ne maîtrisez pas le golf, mais vous maîtrisez vos grilles, votre porte de garage et vos réserves. Un traitement suivi d’un vrai rebouchage, avant l’hiver, change la saison entière.' },
    { q: 'Urgence souris un samedi : comment se passe l’appel ?', a: 'Il est court. Où l’avez-vous vue, qui vit dans la maison, qu’a-t-elle abîmé ? Nous évaluons l’urgence, annonçons le prix et calons l’heure. Un exterminateur part ensuite de Saint-Maurice, le week-end comme en semaine.' },
    { q: 'Les travaux d’une résidence voisine peuvent-ils pousser les souris chez moi ?', a: 'C’est possible : un terrain retourné oblige ses occupants à chercher un autre abri. Pendant la durée du chantier, posez un piège de contrôle au garage, fermez le portail la nuit et ne laissez aucun sac au sol.' },
    { q: 'Ma porte de garage basculante laisse passer le jour : que mettre ?', a: 'Un joint de seuil sur toute la largeur, et surtout deux renforts dans les angles, là où le caoutchouc se rétracte. L’ouverture ne doit jamais atteindre 6 mm. Nous contrôlons ce point à chaque visite de pavillon.' },
    { q: 'La souris vient-elle du Morbras ?', a: 'Le ruisseau n’y est pour rien : cette espèce tire son eau de ce qu’elle mange, explique l’université de Californie. Si vous habitez côté Sucy-en-Brie et que vous voyez un gros rongeur au bord de l’eau, il s’agit d’un autre dossier, celui de la [dératisation à Ormesson-sur-Marne](/deratisation/ormesson-sur-marne).' },
    { q: 'Je viens d’emménager dans un appartement récent et je trouve des crottes : est-ce normal ?', a: 'Non, et ce n’est pas forcément votre logement qui est en cause. Un parking ou un fourreau mal bouché suffit. Écrivez au bailleur ou au syndic avec des photos, et demandez que les parties communes soient vérifiées en même temps.' },
    { q: 'Intervenez-vous dans les crèches et les écoles d’Ormesson-sur-Marne ?', a: 'Oui, à la demande du gestionnaire et sans enfant sur place. Les dispositifs sont verrouillés, posés en hauteur ou dans des locaux fermés à clé. Leur emplacement figure sur un plan, remis avec le compte rendu.' },
    { q: 'J’ai un local de piscine et une remise : faut-il les inclure ?', a: 'Oui si vous y gardez des coussins, du bois ou des graines. Un coffre à coussins fournit la garniture d’un nid pour tout l’hiver. Dites-le nous dès le premier message : le devis en tiendra compte.' },
    { q: 'Combien de temps faut-il pour retrouver une maison calme ?', a: 'Les pièges donnent leurs premiers résultats en quelques nuits ; un appât agit en plusieurs jours, précise l’université de Californie. Il faut ensuite fermer et vérifier. Un sous-sol dégagé accélère le traitement, un sous-sol encombré le ralentit.' },
    { q: 'Que faire si je trouve un nid dans un carton ?', a: 'Refermez le carton sans le secouer, portez-le dehors avec des gants et appelez-nous. Le nid révèle l’endroit où piéger, car la mère n’est jamais loin. Ne le déplacez pas dans une autre pièce.' },
    { q: 'Comment désinfecter une étagère souillée ?', a: 'Aérez d’abord trente minutes. Avec des gants, imbibez les crottes d’eau de Javel, une mesure pour neuf d’eau, et comptez cinq minutes avant d’essuyer. Le papier finit dans un sac noué. L’aspirateur et le balai restent au placard, rappellent les centres américains de contrôle des maladies ([les précautions face à la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Souris dans les cloisons en plaques de plâtre : faut-il casser ?', a: 'Rarement. La souris sort bien quelque part pour manger, derrière une plinthe ou une prise. Nous trouvons cette sortie et piégeons devant. L’article [souris dans les murs](/blog/souris-dans-les-murs-cloisons) explique comment la localiser au bruit.' },
    { q: 'Peut-on utiliser les pièges du commerce avant votre venue ?', a: 'Oui, un ou deux pièges mécaniques bien placés ne gênent pas notre travail. Évitez en revanche les sachets de poison ouverts. Pour le choix de l’emplacement, lisez [où installer un piège contre les souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Et si je relâche la souris dans le parc du Morbras ?', a: 'Vous risquez de la revoir. L’université de Californie signale des retours depuis environ 800 mètres, une distance vite atteinte dans une commune de 3,43 km². Sans rebouchage, une autre prendrait de toute façon la place.' },
    { q: 'Mes voisins de la rue d’Amboile ont des souris : dois-je m’inquiéter ?', a: 'Restez attentif, sans plus. Cette rue forme la limite avec Chennevières-sur-Marne (Wikipédia), et les rongeurs ne lisent pas les cartes. Vérifiez vos ouvertures, posez un piège témoin, et proposez aux voisins un traitement à la même période.' },
    { q: 'Dans quelles villes proches d’Ormesson-sur-Marne travaillez-vous ?', a: 'Dans les quatre communes qui l’entourent : [Chennevières-sur-Marne](/souris/chennevieres-sur-marne) au nord, [La Queue-en-Brie](/souris/la-queue-en-brie) à l’est, [Noiseau](/souris/noiseau) au sud-est, [Sucy-en-Brie](/souris/sucy-en-brie) au sud-ouest. Le reste du département est sur [souris Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Votre garantie est-elle valable si la souris entre par un nouveau trou ?', a: 'Oui, pour les pièces mentionnées au devis et pendant **un an**. Prévenez-nous au **07 68 07 72 19** dès le premier indice : nous revenons chercher la nouvelle ouverture et la condamner. Voiture sans logo si vous le souhaitez.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_VILLE, WIKI_CHATEAU, WIKI_MORBRAS, WIKI_AMBOILE, WIKI_EGLISE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Ormesson-sur-Marne (94490) : la fiche à garder sur le frigo',
      points: [
        '**Tarif** : pavillon sur devis gratuit, appartement dès 120 € TTC ([détail](/tarifs/deratisation)).',
        '**Zone à contrôler d’abord** : le sous-sol et le garage, avant la cuisine.',
        '**Ouverture critique** : 6 mm, soit l’angle d’une porte basculante un peu fatiguée.',
        '**Saison sensible** : l’automne, surtout près du parc, du golf et du Morbras.',
        '**Erreur classique** : boucher sans avoir capturé, ou capturer sans jamais boucher.',
        '**Options** : pièges, plaques engluées, coffrets sous clé, Ekomille sans raticide.',
        '**Garanties** : techniciens Certibiocide, attestation, un an de couverture, présence 7j/7.',
      ],
    },
    barometre: 'Sources de cette page : l’Insee pour les logements, Wikipédia pour l’histoire et les lieux d’Ormesson, Santé publique France et deux universités (Californie, Nebraska) pour la souris. Notre offre générale est décrite sur [la page souris du site](/services/souris).',
    interventionNote: 'Pour suivre une intervention pas à pas, lisez [comment nous avons capturé des souris à Paris 11e](/blog/souris-plaque-engluee-paris-11). Le décor change, pas les principes : la piste, la capture, le rebouchage.',
    methodes: {
      titre: 'Souris à Ormesson-sur-Marne : le bon outil à chaque étage du pavillon',
      intro: 'Un pavillon se traite comme une petite carte : en bas les réserves, au milieu les repas, en haut l’isolant. Chaque niveau reçoit son propre traitement.',
      items: [
        { t: 'Garage et chaufferie', x: 'Pièges mécaniques accolés au mur, par deux, et contrôle du bas de porte. C’est ici que se joue l’essentiel du traitement.' },
        { t: 'Vide sanitaire', x: 'Coffret d’appâtage verrouillé, accessible par la trappe, manipulé par un porteur du **Certibiocide**. Le biocide professionnel y agit en plusieurs jours, loin des habitants.' },
        { t: 'Cuisine et buanderie', x: 'Plaques engluées glissées sous les meubles, contre la paroi, retirées dès la fin des captures.' },
        { t: 'Combles', x: 'Pièges connectés près de la trappe : une notification évite d’y monter pour rien.' },
        { t: 'Jardin et abri', x: 'Le [multicapture Ekomille](/services/deratisation-ecologique), sans raticide, quand un chien, un hérisson ou des enfants profitent de la pelouse.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Ormesson-sur-Marne : ce que vous gagnez à nous appeler',
      items: [
        { t: 'De la clarté', x: 'Un prix, un plan, une date. Rien ne s’ajoute sans votre accord.' },
        { t: 'Un œil de dératiseur', x: 'Une trace de frottement sur un tuyau nous en dit plus qu’un placard entier.' },
        { t: 'Des matériaux qui tiennent', x: 'Mortier, inox, cuivre et grillage remplacent le ruban adhésif et la mousse.' },
        { t: 'Du respect pour la maison', x: 'Chaque meuble déplacé retrouve sa place, chaque dispositif vous est montré.' },
        { t: 'Un document utile', x: 'Une attestation de traitement pour le bailleur, le syndic, l’acheteur ou les services d’hygiène.' },
        { t: 'Une vraie disponibilité', x: 'Sept jours sur sept, soirées comprises, avec un véhicule banalisé si vous le demandez.' },
      ],
    },
    attente: {
      titre: 'D’ici notre arrivée à Ormesson-sur-Marne : les gestes qui aident, ceux qui compliquent',
      faire: [
        'Descendre au sous-sol et noter **où se concentrent les crottes**.',
        'Suspendre ou enfermer **pommes de terre, graines et croquettes**.',
        'Rentrer la **gamelle** du chien et vider la soucoupe des oiseaux chaque soir.',
        'Dégager la **trappe du vide sanitaire** et le pied des murs du garage.',
        'Relever l’**heure des bruits** pendant une ou deux nuits.',
      ],
      eviter: [
        'Donner un coup de **souffleur ou d’aspirateur** dans un garage souillé.',
        'Mastiquer les trous **le soir même**, souris à l’intérieur.',
        'Glisser du **poison** sous la terrasse, accessible aux chats du quartier.',
        'Bourrer les ouvertures de **paille de fer**, qui finit par rouiller.',
        'Miser sur un **appareil à ultrasons** ([voici pourquoi](/blog/ultrasons-anti-rongeurs-efficaces)).',
      ],
      note: 'Vous louez une partie de votre maison à des visiteurs de passage ? Lisez [que faire d’une souris dans un gîte](/blog/souris-piege-glu-gite-location) avant leur arrivée.',
    },
    tarifsIntro: 'Ormesson-sur-Marne étant une ville de pavillons, la règle est celle du devis gratuit : il tient compte du sous-sol, des annexes et des ouvertures à fermer. Seul l’appartement a un tarif de départ, fixé à 120 € TTC.',
    garantie: {
      titre: 'Garantie un an à Ormesson-sur-Marne : si la souris insiste, nous aussi',
      paras: [
        'Les maisons vivent : une terrasse s’affaisse, un livreur cogne la porte du garage, un technicien fait passer un nouveau câble. À chaque fois, une souris du quartier peut tenter sa chance.',
        'Pendant **les douze mois** qui suivent le traitement, un simple message déclenche notre retour dans les pièces concernées. Nous cherchons la faille, reprenons la capture si nécessaire et complétons le rebouchage.',
      ],
    },
    pros: {
      titre: 'Cabinets, commerces et crèches d’Ormesson-sur-Marne : la souris n’a pas sa place au travail',
      intro: 'À Ormesson-sur-Marne, les locaux professionnels occupent parfois d’anciennes maisons, avec les mêmes failles. Nous y ajoutons un suivi écrit et des horaires décalés.',
      items: [
        { t: 'Professions de santé', x: 'Visite entre deux journées de consultation, matériel invisible depuis la salle d’attente.' },
        { t: 'Alimentation et restauration', x: 'Postes numérotés, registre tenu à jour, attestation prête pour une inspection.' },
        { t: 'Petite enfance et enseignement', x: 'Dispositifs sous clé dans les locaux de service, plan transmis à la direction.' },
        { t: 'Équipements sportifs et espaces verts', x: 'Club-house, vestiaires et hangars à matériel : pièges connectés et contrôle renforcé en automne.' },
      ],
    },
    prevention: {
      titre: 'Prévention des souris à Ormesson-sur-Marne : le pavillon étanche en cinq chantiers',
      items: [
        { t: 'Le garage', x: 'Un joint neuf, deux angles renforcés, des sacs suspendus. Une heure de travail, un hiver tranquille.' },
        { t: 'Les clôtures', x: 'Brique cassée, plaque affaissée, trou d’eau : à reprendre côté jardin et côté sentier.' },
        { t: 'La terrasse', x: 'Surveillez le vide sous la dalle et le joint contre la façade. C’est un abri discret, à combler au mortier.' },
        { t: 'Le vide sanitaire', x: 'Des grilles intactes, à mailles de 6 mm, qui laissent passer l’air et rien d’autre.' },
        { t: 'Les habitudes', x: 'Compost fermé, croquettes rentrées, graines d’oiseaux en petite quantité, et un piège témoin au sous-sol.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Ormesson-sur-Marne (94490) : décrivez, nous nous organisons',
      paras: [
        'Certains cas ne souffrent pas de délai : chambre d’enfant, personne immunodéprimée dans la maison, fils entamés près du compteur, cuisine professionnelle. Précisez-le dès la première phrase, et votre **urgence** passe devant les visites de routine.',
        'Appel ou WhatsApp au **07 68 07 72 19**. Nous partons de Saint-Maurice, coffre chargé, pour commencer l’élimination dès la première visite. Vous voulez surtout vous débarrasser des souris une bonne fois ? Laissez-nous le temps de fermer derrière elles.',
      ],
    },
    mairieNote: 'Un jardin en friche ou une maison vide attire les rongeurs dans votre rue ? À Ormesson-sur-Marne, adressez-vous à la mairie : elle est compétente en matière de salubrité et peut écrire au propriétaire de la parcelle.',
  },
}
export default fiche
