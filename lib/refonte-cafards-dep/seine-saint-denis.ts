// Cafards en Seine-Saint-Denis (93) : page département écrite le 23/12/2026. Fil conducteur : une feuille de route de trente jours,
// et la première porte à ouvrir dans chacun des huit secteurs (39 communes citées ; seule Les Lilas a sa page cafards).
// Faits : Insee, dossiers complets du département et des communes (RP 2023, hôtels au 1er janvier 2026), Wikipédia (dossiers maquettes/outils/derat-blocs/dossiers).
// Écarté par prudence : noms de cités et de bailleurs, effet supposé des chantiers de métro sur les cafards.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, wiki, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('93', 'Seine-Saint-Denis')
const INSEE_COM = { label: 'Insee, dossiers complets des 39 communes de Seine-Saint-Denis : logements et ménages, RP 2023 ; exemple de Pantin (93055)', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93055' }
const WIKI_93 = wiki('Seine-Saint-Denis', 'canaux, relief, transports, communes')
const WIKI_SD = wiki('Saint-Denis (Seine-Saint-Denis)', 'commune nouvelle avec Pierrefitte-sur-Seine, halle du marché')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un cafard ce soir en Seine-Saint-Denis, et après ? Voici une feuille de route pour les trente prochains jours : quoi noter, qui prévenir, quand traiter, comment vérifier. Elle vaut pour un appartement de Bobigny, une maison de Livry-Gargan, un hôtel de Tremblay ou une boulangerie de Montreuil, avec la première porte à ouvrir dans chaque secteur.',
  societe: {
    titre: 'Société de désinsectisation en Seine-Saint-Denis (93) : un mois de méthode contre les cafards',
    paras: [
      'Pourquoi trente jours ? Parce que c’est le rythme de l’adversaire. L’étui d’œufs de la blatte germanique met environ **un mois** à éclore. Un **traitement** jugé réussi au bout de trois jours peut donc être démenti par une naissance tardive, et un traitement jugé raté au bout de trois jours peut être en train de fonctionner. Un calendrier vous évite les deux erreurs.',
      'Le département s’y prête bien, car les situations y sont très diverses. Il réunit **1 704 316 habitants** dans 39 communes et **728 182 logements** : 551 376 appartements et 160 836 maisons (Insee, 2023). Une même semaine peut commencer dans une grande résidence et finir dans un sous-sol de pavillon. Notre **société de désinsectisation** garde la même trame partout, puis change l’ordre des pièces, les interlocuteurs et les outils.',
      'L’équipe part de **Saint-Maurice**, dans le Val-de-Marne voisin, et se déplace chaque jour de la semaine, soirées comprises, sans majoration. Cette page suffit pour préparer votre intervention ; une page plus locale existe déjà pour [les cafards aux Lilas](/cafards/les-lilas). Pour d’autres nuisibles, voyez [punaises de lit en Seine-Saint-Denis](/punaises-de-lit/seine-saint-denis), [souris en Seine-Saint-Denis](/souris/seine-saint-denis) ou [dératisation en Seine-Saint-Denis](/deratisation/seine-saint-denis).',
    ],
  },
  chiffres: [
    { valeur: '407 483', texte: 'ménages du département sont locataires, soit 60,5 %. Pour eux, le premier jour de la feuille de route comporte toujours un message écrit au bailleur.', source: INSEE },
    { valeur: '94,7 % contre 33,1 %', texte: 'd’appartements : Pantin et Coubron sont les deux extrêmes du 93. Dans l’une, on interroge la colonne d’eau ; dans l’autre, plutôt la cave et le jardin.', source: INSEE_COM },
    { valeur: '30 jours', texte: 'environ d’incubation pour une oothèque de blatte germanique. C’est la durée minimale pendant laquelle il faut garder l’œil sur les pièges.', source: WIKI_GERMANIQUE },
    { valeur: '12 634 chambres', texte: 'dans 107 hôtels, dont 2 197 à Tremblay-en-France et 2 058 à Saint-Denis. Un établissement a besoin d’un suivi écrit autant que d’un bon produit.', source: INSEE },
  ],
  quartiers: {
    titre: 'Cafards en Seine-Saint-Denis : dans votre commune, quelle première porte ouvrir ?',
    intro: 'Les 39 communes sont réunies ici en huit secteurs. Pour chacun, nous indiquons l’endroit par lequel nous commencerions, au vu de l’habitat mesuré par l’Insee. Ce n’est qu’un point de départ : une photo de votre cuisine l’emporte toujours sur une moyenne.',
    zones: [
      {
        nom: 'Saint-Denis, Stains, Villetaneuse, Épinay-sur-Seine, L’Île-Saint-Denis : la porte de la gaine',
        texte: 'Au nord-ouest, entre Seine et canal Saint-Denis, le logement social pèse lourd : **50,3 %** des résidences principales de Stains, 51,8 % à Villetaneuse, 51,4 % à L’Île-Saint-Denis. Dans un immeuble géré d’un seul tenant, nous demandons d’abord au gardien d’ouvrir la gaine palière. À **Saint-Denis**, commune la plus peuplée du département, qui réunit désormais Pierrefitte-sur-Seine, s’ajoutent les commerces autour de la halle du marché. À **Épinay-sur-Seine**, 3 292 maisons imposent un autre départ : le sous-sol.',
        photo: photoVille('saint-denis', 'basilique.jpg', 'La façade ouest de la basilique de Saint-Denis', 'La **basilique de Saint-Denis** : à quelques rues, marché, commerces et immeubles se partagent les mêmes livraisons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Basilique_St_Denis_fa%C3%A7ade_ouest_St_Denis_Seine_St_Denis_20.jpg'),
      },
      {
        nom: 'Saint-Ouen-sur-Seine, Aubervilliers, Pantin, Le Pré-Saint-Gervais : la porte de la kitchenette',
        texte: 'Ces quatre villes touchent Paris et comptent plus de neuf appartements pour dix logements. **Aubervilliers** détient la plus forte part de logements d’une pièce du département, **18,6 %**. À **Saint-Ouen-sur-Seine**, 15,2 % des ménages sont arrivés depuis moins de deux ans. Dans un petit logement récemment repris, nous ouvrons le bloc cuisine avant tout le reste : dos du réfrigérateur, dessous de plaque, passage du siphon. À **Pantin** et au **Pré-Saint-Gervais**, comparez aussi vos dates avec celles du palier.',
        photo: photoVille('pantin', 'canal-ourcq-quai.jpg', 'Le canal de l’Ourcq à Pantin, un petit bateau sur l’eau, une passerelle et des immeubles neufs le long des quais', 'Le **canal de l’Ourcq à Pantin** : immeuble neuf ou ancien, la recherche commence dans le bloc cuisine.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Canal_de_l%27Ourcq_@_Pantin_(28957801435).jpg'),
      },
      {
        nom: 'Bobigny, La Courneuve, Noisy-le-Sec, Bondy : la porte du voisin de colonne',
        texte: 'Autour de la préfecture, l’appartement domine, mais la maison reste présente : 26,9 % des logements à **Bondy**, 17,3 % à **Noisy-le-Sec**. À **Bobigny**, près d’un ménage sur deux est installé depuis dix ans ou plus (48,9 %). Cette stabilité est précieuse : un voisin peut dater le début du problème. Nous sonnons donc au-dessus et au-dessous, avec votre accord et celui du gestionnaire. À **La Courneuve**, où seuls 27,4 % des ménages ne comptent qu’une personne, on organise la visite autour des repas de famille.',
        photo: photoVille('la-courneuve', 'centre.jpg', 'Vue des immeubles du centre-ville de La Courneuve', 'Le **centre-ville de La Courneuve** : dans un immeuble, deux témoignages du même côté valent mieux que dix suppositions.', 'Hegor', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Centre_Ville_LC.jpg'),
      },
      {
        nom: 'Montreuil, Bagnolet, Les Lilas, Romainville : la porte de la réserve',
        texte: 'Sur ce plateau et ses pentes se mêlent logements, ateliers et commerces de quartier. **Montreuil** réunit 45 412 appartements et 7 720 maisons ; **Romainville** a bâti 29,8 % de ses résidences principales entre 2006 et 2020 ; **Bagnolet** accueille 1 630 chambres d’hôtel. Première question : que reçoit-on en carton, et où le pose-t-on ? Réserve de boutique, entrée d’immeuble, garage servant de cellier. Pour la commune la plus haute du département, lisez [traitement des cafards aux Lilas](/cafards/les-lilas).',
        photo: photoVille('montreuil', 'castors-clair-logis.jpg', 'Haie persistante taillée devant un petit immeuble à toit de tuiles, balcons à jardinières et grand arbre, lotissement des Castors du Clair-Logis à Montreuil', 'Un **petit immeuble de Montreuil** : l’endroit où l’on ouvre les colis mérite un piège autant que la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lotissement_Castors_Clair_Logis_Montreuil_Seine_St_Denis_1.jpg'),
      },
      {
        nom: 'Drancy, Le Blanc-Mesnil, Le Bourget, Dugny : la porte entre maison et immeuble',
        texte: 'Dans ce secteur bordé par l’aéroport du Bourget, deux façons d’habiter se côtoient. **Drancy** compte 10 963 maisons, **Le Blanc-Mesnil** 8 299, tandis que **Dugny** affiche la plus forte part de logements HLM du département, **64,1 %**. **Le Bourget**, lui, a 17 % de logements d’une pièce. Avant de nous déplacer, une seule question nous oriente : votre évacuation rejoint-elle celle d’un voisin ? Si oui, on raisonne à plusieurs. Si non, on descend au point le plus bas de la maison.',
        photo: photoVille('drancy', 'cite-jardin-maisons-2.jpg', 'Maisons accolées de l’ancienne cité-jardin de Drancy, toits de tuiles orangées, rond-point fleuri et colonne de pots suspendus', 'L’**ancienne cité-jardin de Drancy** : des maisons accolées, donc un mur commun à inspecter des deux côtés.', 'Ykmyks', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons_de_l%27ancienne_cit%C3%A9-jardin_2.jpg'),
      },
      {
        nom: 'Aulnay-sous-Bois, Sevran, Villepinte, Tremblay-en-France : la porte de la buanderie ou celle de l’office',
        texte: 'Au nord-est, la maison revient en force : **13 095** à **Aulnay-sous-Bois**, le total le plus élevé du 93, et un logement sur deux à **Tremblay-en-France**. À **Sevran**, 53,8 % des ménages sont là depuis dix ans au moins. Côté habitation, nous partons de la buanderie, qui réunit eau, tiédeur et tranquillité. Côté hôtels, à **Villepinte** et surtout à Tremblay, voisine de l’aéroport Paris-Charles-de-Gaulle, nous partons de l’office d’étage et du local à bagages.',
        photo: photoVille('villepinte', 'avenue-du-parc.jpg', 'Des immeubles clairs de cinq étages et des arbres taillés en têtard le long de l’avenue du Parc à Villepinte', 'L’**avenue du Parc à Villepinte** : maisons, résidences et hôtels se suivent, chacun avec son point de départ.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Parc_-_Villepinte_(FR93)_-_2023-04-08_-_1.jpg'),
      },
      {
        nom: 'Le Raincy, Villemomble, Gagny, Livry-Gargan, Les Pavillons-sous-Bois, et les hauteurs de Clichy-sous-Bois à Coubron : la porte de la cave',
        texte: 'Neuf communes, et de forts contrastes. **Coubron** est faite de maisons aux deux tiers (66,5 %), **Montfermeil** à 56,3 %, **Gagny** à 43,9 %, alors que **Clichy-sous-Bois** a 77,3 % d’appartements. Au **Raincy**, à **Villemomble**, à **Livry-Gargan**, aux **Pavillons-sous-Bois** et à **Vaujours**, les deux se partagent les rues. Un insecte noir au bas d’un escalier fait penser à la blatte orientale : porte de cave, siphon de sol, arrivée des tuyaux. En étage, on revient à la cuisine.',
        photo: photoVille('le-raincy', 'allee-hetres.jpg', 'L’allée des Hêtres au Raincy, des platanes alignés, des murs de meulière et une maison de moellons derrière sa grille', 'L’**allée des Hêtres au Raincy** : dans une maison, l’inspection commence en bas et finit à la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_H%C3%AAtres_Raincy_1.jpg'),
      },
      {
        nom: 'Rosny-sous-Bois, Noisy-le-Grand, Neuilly-Plaisance, Neuilly-sur-Marne, Gournay-sur-Marne : la porte du local technique',
        texte: 'Au sud-est, la Marne et une génération d’immeubles des années 1971 à 1990, qui représente **41,4 %** des résidences principales de **Noisy-le-Grand** et 39,9 % de celles de **Neuilly-sur-Marne**. Nous demandons le plan des réseaux et l’accès au local technique. **Gournay-sur-Marne** est surtout une commune de maisons (58,9 %) ; **Neuilly-Plaisance** et **Rosny-sous-Bois** mélangent les deux. Côté Val-de-Marne, des pages existent pour [Bry-sur-Marne](/cafards/bry-sur-marne) et [Villiers-sur-Marne](/cafards/villiers-sur-marne), voisines de Noisy-le-Grand.',
        photo: photoVille('noisy-le-grand', 'ancienne-mairie.jpg', 'L’ancienne mairie de Noisy-le-Grand et son horloge', 'L’**ancienne mairie de Noisy-le-Grand** : pour les résidences de la commune, un plan des réseaux fait gagner une visite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancienne_Mairie_Noisy_Grand_11.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Jour 1, identifier : quatre images de cafards à comparer avec la vôtre, partout dans le 93',
    intro: 'Tout le calendrier dépend de cette étape. Une blatte de cuisine appelle un appât près des appareils, une blatte de cave une recherche vers les évacuations. Photographiez l’insecte à côté d’une pièce de monnaie, puis cherchez le portrait le plus proche.',
    items: [
      {
        nom: 'Brun clair, deux traits sombres : blatte germanique',
        texte: 'Longue de **13 à 16 mm**, elle court vite et disparaît dès que l’ampoule s’allume. Elle reste à l’intérieur des bâtiments, dans la cuisine, la salle de bains et les appareils ménagers. Si votre insecte correspond, la feuille de route complète s’applique, du piège du premier soir au contrôle du trentième jour ([mieux reconnaître ce petit cafard](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte : c’est elle qui impose un suivi d’au moins un mois.' },
      },
      {
        nom: 'Noire, luisante, lente : blatte orientale',
        texte: 'De **18 à 29 mm**, elle ne vole pas et préfère les caves, les égouts et les canalisations. On la rencontre au pied d’un pavillon comme dans le sous-sol d’une résidence. Le premier jour, contrôlez l’eau des siphons et le bas des portes ; dans un immeuble, prévenez aussi le gardien ([cafard noir, d’où vient-il](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : son point d’entrée se cherche en bas, près des évacuations.' },
      },
      {
        nom: 'Une petite valise brune : oothèque',
        texte: 'Environ **6 mm** pour la germanique, avec 18 à 50 œufs, une trentaine en général. Elle voyage au bout de l’abdomen de la mère. Une capsule trouvée le vingtième jour n’est pas forcément un échec : elle peut être vide et ancienne. Envoyez-nous sa photo avant de tirer une conclusion ([oothèques : pleine ou vide ?](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** portée par la femelle : elle fixe la durée de la surveillance.' },
      },
      {
        nom: 'Minuscule, foncée, sans ailes : jeune blatte',
        texte: 'À **3 mm**, on la confond avec une fourmi ou un grain de café. Regardez ses antennes, longues et fines, et sa course en ligne brisée. Des jeunes au début du mois confirment une colonie sur place ; des jeunes en fin de mois, après le **traitement**, peuvent sortir d’un étui oublié et justifient un appel ([les étapes de la vie du cafard](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : la date de leur apparition compte autant que leur nombre.' },
      },
    ],
  },
  local: {
    titre: 'Ce que l’habitat de Seine-Saint-Denis change dans un calendrier anti-cafards',
    paras: [
      'D’abord, on y vit en famille. **61,4 %** des ménages du département sont des familles, et **202 025** sont des couples avec enfants. Une cuisine y sert plusieurs fois par jour : biberon, goûter, dîner, repas décalé de celui qui rentre tard. Le créneau idéal pour traiter se choisit donc en famille, tout comme la règle du mois, qui tient en une phrase : aucune nourriture ouverte après le dernier repas, même quand on est fatigué.',
      'Ensuite, l’immeuble a un gestionnaire bien identifié. L’Insee recense **209 032 ménages** en logement HLM loué vide, soit 31 % des résidences principales, contre 18,1 % à Paris. L’avantage est réel : un seul interlocuteur peut ouvrir les gaines, les locaux et les logements voisins. L’inconvénient l’est aussi : sans écrit, votre demande se perd entre l’accueil, l’agence et le prestataire. Notez le numéro ou la date de chaque signalement dès le premier jour.',
      'Le neuf n’est pas à l’écart. **111 941 résidences principales** ont été achevées de 2006 à 2020, soit 17 % du parc décrit par l’Insee, quand cette part n’est que de 3,5 % à Paris. Ces logements reçoivent des meubles, des appareils et des cartons comme les autres. Un mur récent ne repousse pas une blatte ; il offre simplement moins de vieux trous, à condition que les passages de tuyaux aient été refermés. C’est le premier point à regarder à la remise des clés.',
      'Enfin, il y a l’eau. Le canal de l’Ourcq, le canal Saint-Denis, le canal de Chelles, la Seine et la Marne traversent ou bordent le département. Rien ne prouve qu’habiter près d’un quai augmente le nombre de cafards, et nous ne le prétendrons pas. En revanche, dans toutes les communes, un siphon sec ou une bonde descellée ouvre un passage entre le réseau et la maison. Un tour des évacuations prend dix minutes ([le guide des canalisations](/blog/cafards-salle-de-bain-canalisations)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards en Seine-Saint-Denis (93) : votre feuille de route sur trente jours',
    etapes: [
      { t: 'Jours 1 et 2 : photographier, piéger, prévenir', x: 'Prenez l’insecte en photo, placez deux pièges collants (évier et réfrigérateur) et rangez tout insecticide. Locataire, écrivez au bailleur. Envoyez-nous les images : le devis est gratuit et le **traitement** démarre **dès 120 € TTC pour un T1 ou un T2**, quelle que soit la commune ([voir les tarifs cafards](/tarifs/cafards)).' },
      { t: 'Jour de la visite : trouver, puis traiter', x: 'Le technicien lit les pièges, éclaire les appareils et cherche déjections, mues et capsules. Il pose le **gel appât** au plus près des cachettes, passe la **vapeur sèche** sur les zones dures et réserve l’**insecticide professionnel** en pulvérisation ciblée aux foyers étendus. Vous recevez les consignes par écrit.' },
      { t: 'La semaine suivante : laisser agir', x: 'Ne lavez pas les points de gel, ne déplacez pas les pièges. Des insectes désorientés peuvent se montrer en plein jour. Selon l’université de Californie, il faut **sept jours ou plus** pour constater une baisse nette avec un appât. Notez simplement ce que vous voyez, une fois par soir.' },
      { t: 'Vers le trentième jour : vérifier et fermer', x: 'Les étuis présents au départ ont, en principe, eu le temps d’éclore. Envoyez une photo des pièges : vides, nous passons au colmatage des tuyaux et à la prévention ; actifs, nous reprenons la recherche. Les passages de contrôle suivent le devis, et la **garantie d’un an** couvre les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards en Seine-Saint-Denis (93) : cinq exemples types, jour après jour',
    cas: [
      { t: 'Exemple type : la famille en appartement social', x: 'Jour 1, un message au gardien et une photo. Jour 4, visite : le foyer se trouve derrière la cuisinière. Jour 12, les captures chutent chez la famille, mais le voisin du dessous en signale. Le gestionnaire ouvre la gaine, le second logement est traité. À la fin du mois, les deux cuisines ont des pièges vides.' },
      { t: 'Exemple type : le pavillon avec cuisine d’été au sous-sol', x: 'Trois grosses blattes sombres près d’un évier rarement utilisé. Le siphon était à sec. On remet de l’eau, on traite le pourtour de l’évacuation, on pose un bas de porte. Aucun produit n’est appliqué dans les chambres : les pièges de l’étage sont restés vides toute la semaine.' },
      { t: 'Exemple type : l’hôtel proche d’un aéroport', x: 'Les clients arrivent à toute heure. La direction choisit un étage par jour, l’équipe technique bloque trois chambres à la fois. L’office est traité en premier. Deux semaines plus tard, le tableau des pièges montre un seul point encore actif, la bagagerie, qui reçoit un appât supplémentaire.' },
      { t: 'Exemple type : la boulangerie et l’appartement du dessus', x: 'Le commerçant et l’habitante pensent chacun que l’autre est à l’origine. Un relevé identique des deux côtés du plancher met fin au débat : l’insecte circule le long d’une canalisation. Une seule date de **traitement**, deux attestations, un tuyau rebouché.' },
      { t: 'Exemple type : le retour après une première tentative', x: 'Une bombe utilisée le soir même, puis une autre le lendemain. Les blattes ont quitté la cuisine pour le couloir. On arrête les aérosols, on nettoie les surfaces traitées, on attend quelques jours avant la pose du gel. Le calendrier du **traitement** repart alors du premier jour.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards en HLM, en location privée ou en maison : les démarches à faire dès la première semaine dans le 93',
    paras: [
      '**Vous êtes locataire d’un organisme HLM ou d’un particulier.** La loi du 6 juillet 1989, dans son article 6, demande au bailleur de remettre un logement exempt de toute infestation d’espèces nuisibles et parasites. Demandez l’intervention par écrit, en joignant photos, dates et pièces concernées. Dans le parc social, vérifiez aussi si un contrat d’entretien couvre déjà la désinsectisation : l’accueil de l’agence ou le gardien peut vous le dire.',
      '**Le bailleur ne répond pas ou renvoie la responsabilité sur vous.** Restez sur les faits. Un défaut d’entretien peut être invoqué, mais une infestation visible chez plusieurs voisins raconte autre chose. L’**ADIL de Seine-Saint-Denis** explique gratuitement vos droits ; le **conciliateur de justice** aide à trouver un accord, sans décider à la place des parties. Une association de locataires peut regrouper plusieurs signalements du même bâtiment.',
      '**Vous êtes propriétaire.** Les **253 015 ménages** du département qui possèdent leur logement décident pour leur maison ou leur appartement. En copropriété, le **syndic** prend le relais dès que l’insecte touche une gaine, une cave ou un couloir. Ces interventions dans les parties communes entrent dans les charges récupérables indiquées par service-public.fr. Un guide complet répond aux cas particuliers : [nuisibles, location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Vous déplacez-vous contre les cafards dans les 39 communes de Seine-Saint-Denis ?', a: 'Oui, de L’Île-Saint-Denis à Gournay-sur-Marne et de Montreuil à Tremblay-en-France. Le tarif de départ est le même partout. Donnez simplement la commune, l’étage et la nature du lieu, pour que nous placions votre visite dans une tournée cohérente.' },
    { q: 'Ma ville n’a pas sa propre page cafards : que dois-je lire ?', a: 'Cette page est faite pour cela. Repérez votre commune dans l’un des huit secteurs, puis suivez la feuille de route de trente jours. Pour voir un exemple très local, la page des [Lilas](/cafards/les-lilas) montre comment nous raisonnons dans une ville du département.' },
    { q: 'Combien coûte un traitement contre les cafards dans le 93 ?', a: 'Le prix commence à **120 € TTC** pour un T1 ou un T2. Un grand appartement, une maison, un commerce ou plusieurs logements demandent un devis, toujours gratuit et remis avant l’intervention. Les visites de contrôle prévues y sont écrites noir sur blanc ([détail des tarifs](/tarifs/cafards)).' },
    { q: 'Pourquoi attendre un mois avant de dire que les cafards sont éliminés ?', a: 'Parce qu’un étui d’œufs peut éclore environ trente jours après sa formation. Sans insecte visible au bout d’une semaine, vous êtes sur la bonne voie ; sans capture au bout d’un mois, la conclusion devient solide. Gardez les pièges en place jusque-là.' },
    { q: 'J’habite un logement HLM : dois-je appeler une entreprise moi-même ?', a: 'Commencez par votre bailleur, par écrit. Il a peut-être déjà un prestataire, et lui seul peut faire traiter les gaines et les logements voisins. Si vous nous envoyez une photo, nous pouvons identifier l’insecte et vous aider à décrire la situation dans votre courrier.' },
    { q: 'Mon voisin refuse l’accès au technicien, que se passe-t-il ?', a: 'Personne ne peut entrer de force. Le gestionnaire peut lui écrire et proposer une nouvelle date. Pendant ce temps, nous traitons votre côté, puis nous refermons le pourtour des tuyaux une fois le calme revenu et nous laissons des pièges près du mur commun. Leur relevé aidera à justifier la demande.' },
    { q: 'Un pavillon peut-il être infesté autant qu’un appartement ?', a: 'Oui, si la blatte germanique y trouve une cuisine chaude et de quoi manger. L’avantage d’une maison est qu’il n’y a pas de voisin au-dessus. L’inconvénient est le nombre de recoins : cellier, buanderie, sous-sol, garage. Nous posons des pièges à chaque niveau avant de choisir où traiter.' },
    { q: 'Je viens d’emménager dans un immeuble neuf et je vois un cafard : est-ce possible ?', a: 'Oui. L’insecte peut être arrivé dans vos cartons, dans ceux d’un voisin ou avec un appareil. Relisez votre état des lieux, prenez une photo et regardez la plinthe de la cuisine. Signalez aussi tout trou béant autour d’un tuyau, car c’est le moment de le faire corriger.' },
    { q: 'Les cafards peuvent-ils passer par le vide-ordures ?', a: 'Oui, si l’immeuble en possède un et que des restes y collent. La trappe, la colonne et le local en bas doivent alors être regardés ensemble. Un nettoyage seul ne suffit pas en présence d’insectes ; prévenez le gardien et évitez d’y jeter des déchets sans sac fermé.' },
    { q: 'J’achète au marché plusieurs fois par semaine : comment éviter d’en rapporter ?', a: 'Laissez les cagettes sur place, transvasez les légumes dans votre propre sac et secouez les feuilles au-dessus de l’évier. Le risque vient surtout du carton et du contenant, pas de la tomate. Si vous tenez un étal, contrôlez aussi les caisses qui restent empilées la nuit.' },
    { q: 'Nous sommes six à la maison : comment tenir la cuisine propre pendant le traitement ?', a: 'Donnez une mission courte à chacun : un ferme les paquets, un vide la poubelle, un passe l’éponge sur la table et le plan de travail. Personne ne touche aux points de gel. Affichez la liste à hauteur des enfants ; cinq minutes par soir pendant un mois suffisent.' },
    { q: 'Faut-il jeter la nourriture après avoir vu des cafards ?', a: 'Jetez ce qui était ouvert ou souillé, gardez les conserves et les bocaux bien fermés après les avoir essuyés. Les farines, céréales et croquettes en sachet entamé sont les plus exposées. Une boîte hermétique coûte peu et servira longtemps après la fin du traitement.' },
    { q: 'Le gel est-il compatible avec des enfants ou des animaux à la maison ?', a: 'Oui, à condition que l’on organise sa pose : dans des fentes, derrière des caches, en boîte fermée, toujours hors d’atteinte. Il s’agit d’un biocide, donc signalez l’âge des enfants et la présence d’animaux avant la visite. Le technicien vous montre ensuite chaque emplacement.' },
    { q: 'Je vis sur une péniche amarrée le long d’un canal du 93 : pouvez-vous m’aider ?', a: 'Oui, nous traitons les péniches habitées. La cuisine de bord est petite, les parois peuvent être doublées et chaque coffre peut servir de cachette. Indiquez le lieu d’amarrage, le moyen d’accès et la position des appareils. Le gel y est particulièrement pratique, car il se place en points précis.' },
    { q: 'Les grands travaux de transport font-ils venir des cafards dans les immeubles ?', a: 'Nous n’avons aucune donnée qui permette de l’affirmer. Un chantier proche peut inquiéter, mais une photo et un piège renseignent mieux qu’une rumeur. En revanche, des travaux dans votre propre immeuble, avec gaines ouvertes, méritent une surveillance pendant quelques semaines.' },
    { q: 'Je gère des immeubles dans plusieurs villes du département : comment vous organiser ?', a: 'Envoyez-nous la liste des adresses, le nombre d’étages et les signalements reçus. Nous proposons un ordre de passage, un plan par bâtiment et un tableau commun qui indique, pour chaque logement, la date de traitement et l’état des pièges. Vous repérez ainsi les accès manquants d’un coup d’œil.' },
    { q: 'Je tiens un restaurant à Saint-Ouen ou à Aulnay : à quel moment intervenir ?', a: 'Quand la cuisine est fermée et les denrées à l’abri : après le service ou un jour de repos. Nous complétons votre dossier d’hygiène avec le plan des pièges et l’attestation. Le règlement européen 852/2004 demande des procédures contre les nuisibles, que vous devez pouvoir expliquer.' },
    { q: 'Les cafards sont-ils un risque pour l’asthme de mon enfant ?', a: 'Leurs allergènes peuvent aggraver un asthme existant. Parlez-en au médecin et prévenez-nous avant la visite. Nous privilégierons un appât plutôt qu’une pulvérisation dans son environnement, et nous indiquerons quand aspirer puis laver les zones où se trouvaient les déjections.' },
    { q: 'Est-ce une punaise de lit ou un jeune cafard que j’ai trouvé près du canapé ?', a: 'La jeune blatte a de longues antennes, court vite et fuit la lumière. La punaise de lit est plus arrondie, brun rougeâtre, et se cache dans les coutures. En cas de doute, ne traitez rien : comparez avec [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) et envoyez une photo.' },
    { q: 'Pouvez-vous venir en urgence un soir ou un jour férié dans le 93 ?', a: 'Oui, nos horaires couvrent les soirées et les week-ends sans supplément. Pour un jour férié, appelez : nous vous dirons quel créneau reste ouvert. Une **urgence** se juge aussi à la situation, par exemple un commerce qui ouvre le lendemain ou une personne fragile dans le logement.' },
    { q: 'J’habite près de la limite du département : vers quelle autre page me tourner ?', a: 'Depuis Montreuil, regardez aussi [Vincennes](/cafards/vincennes) ; depuis Pantin ou Le Pré-Saint-Gervais, [Paris 19e](/cafards/paris-19) ; depuis Noisy-le-Grand, la page [Val-de-Marne](/cafards/val-de-marne) ou [Seine-et-Marne](/cafards/seine-et-marne). Au nord, voyez [le Val-d’Oise](/cafards/val-d-oise).' },
    { q: 'Que faut-il envoyer pour lancer la feuille de route dès ce soir ?', a: 'Une photo de l’insecte ou des traces, une vue du meuble sous évier, votre commune et le nombre de pièces, au **07 68 07 72 19** par WhatsApp ou par téléphone. Vous recevez une première identification, un devis gratuit et les gestes à faire avant le **traitement**.' },
  ],
  faqComplete: true,
  sources: [
    INSEE,
    INSEE_COM,
    WIKI_93,
    WIKI_SD,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards en Seine-Saint-Denis (93) : la feuille de route en sept lignes',
      points: [
        '**Ce soir** : une photo, deux pièges, aucun aérosol.',
        '**Demain** : un écrit au bailleur ou au syndic si vous vivez en immeuble.',
        '**Le devis** : gratuit, dès 120 € TTC pour un T1 ou un T2 dans les 39 communes ([tarifs](/tarifs/cafards)).',
        '**La visite** : gel appât, vapeur ou pulvérisation ciblée selon ce que l’on trouve.',
        '**La première semaine** : on n’efface rien, on observe.',
        '**Le trentième jour** : les pièges doivent rester vides, sinon la recherche reprend.',
        '**L’année qui suit** : garantie sur les pièces traitées, attestation à conserver.',
      ],
    },
    barometre: 'Les pourcentages cités ici mesurent l’habitat, commune par commune, d’après l’Insee. Une ville où l’on compte davantage d’appartements ou de logements sociaux n’est pas une ville qui a davantage de cafards : ces chiffres nous disent à qui parler et par où commencer, rien d’autre. Il n’existe pas de comptage public des blattes en Seine-Saint-Denis.',
    interventionNote: 'Tiroirs, dessous d’appareils, angles de meubles : les clichés de cette page proviennent de nos chantiers franciliens. Comparez-les avec ce que vous voyez chez vous, puis consultez [notre service cafards et blattes](/services/cafards-blattes) pour le détail des techniques.',
    methodes: {
      titre: 'Cinq outils contre les cafards, et le jour où chacun sert dans une maison ou un appartement du 93',
      intro: 'Un bon produit utilisé trop tôt ou trop tard déçoit. Voici l’ordre dans lequel nous sortons les nôtres, de la première nuit de surveillance au dernier joint.',
      items: [
        { t: 'Avant tout : le piège collant', x: 'Il ne supprime pas une colonie, il la situe. Un piège par point d’eau, un par appareil chaud, avec la date au feutre. Une photo le lendemain matin aide déjà à préparer le **traitement**.' },
        { t: 'Dès la visite : le gel appât', x: 'Déposé en gouttelettes dans les fentes, il est mangé pendant la nuit. L’UC IPM juge ses résultats meilleurs que ceux des pulvérisations. C’est le cœur du **traitement** dans une cuisine familiale.' },
        { t: 'Au même passage : la vapeur sèche', x: 'Elle agit immédiatement par la chaleur, sur le carrelage, les joints et le métal. Nous la passons avant de poser le gel, afin de ne pas abîmer l’appât.' },
        { t: 'Si la colonie déborde : la pulvérisation ciblée', x: 'Cave, gaine, local technique ou infestation installée : un insecticide professionnel est appliqué sur une zone délimitée. Le technicien précise combien de temps rester à l’écart.' },
        { t: 'Quand tout est calme : le colmatage', x: 'Mastic, mortier ou collerette autour des tuyaux. Refermer trop tôt enfermerait des insectes vivants de l’autre côté de la cloison ; nous attendons que les pièges se taisent.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous confier vos cafards en Seine-Saint-Denis, du pavillon à la grande résidence',
      items: [
        { t: 'Un calendrier remis dès le départ', x: 'Vous savez quoi faire aujourd’hui, dans une semaine et dans un mois. Moins d’inquiétude, moins de gestes inutiles.' },
        { t: 'Des consignes faciles à partager', x: 'Phrases courtes, emplacements montrés sur place : toute la famille ou toute l’équipe peut suivre.' },
        { t: 'Des produits maniés par des certifiés', x: 'Nos techniciens possèdent le **Certibiocide**, exigé pour les biocides à usage professionnel.' },
        { t: 'Un prix annoncé par écrit', x: 'Le même point de départ à Clichy-sous-Bois et au Raincy. Le devis détaille ce qui est compris, contrôles inclus s’ils sont prévus.' },
        { t: 'Un dossier utile à votre bailleur', x: 'Pièces touchées, dates, photos, plan : de quoi soutenir une demande d’intervention dans les logements voisins.' },
        { t: 'Une équipe disponible le soir', x: 'Dans un département où l’on travaille en horaires décalés, pouvoir fixer une visite après la journée change tout.' },
      ],
    },
    attente: {
      titre: 'Entre l’appel et la visite cafards : occuper utilement ces quelques jours en Seine-Saint-Denis',
      faire: [
        'Dater chaque **piège** et le photographier le matin.',
        'Écrire la **liste des voisins** qui ont vu un insecte, avec l’étage.',
        'Remplir les **siphons** peu utilisés, au sous-sol comme à l’étage.',
        'Transférer les denrées entamées dans des **bocaux ou des boîtes**.',
        'Dégager **cinquante centimètres** devant les appareils de cuisine.',
      ],
      eviter: [
        'Répandre de la **poudre** ou un mélange trouvé en ligne.',
        'Donner ou vendre un **micro-ondes** qui a servi de refuge.',
        'Laver à grande eau les **indices** que nous devons lire.',
        'Dormir avec des **aliments** dans la chambre.',
        'Supposer que le **gardien** a déjà prévenu l’agence.',
      ],
      note: 'Tenté par le bicarbonate ou l’acide borique ? Lisez d’abord ce que valent [les remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate) : certains gênent le traitement qui suit.',
    },
    tarifsIntro: 'Un deux-pièces de Saint-Ouen et un deux-pièces de Sevran partent du même montant. Pour une maison sur trois niveaux, un hôtel ou une montée d’escalier, le devis tient compte des pièces à inspecter et des contrôles. Il vous est remis avant tout engagement, avec la liste de ce qu’il comprend.',
    garantie: {
      titre: 'Après les trente jours : une garantie cafards d’un an dans tout le 93',
      paras: [
        'Le calendrier ne s’arrête pas au dernier piège vide. Pendant **un an**, une nouvelle observation dans une pièce traitée vous donne droit à notre retour. Envoyez une photo avec la date ; nous comparons avec le premier relevé, afin de distinguer une reprise d’une introduction nouvelle.',
        'Pour que cette année soit tranquille, gardez deux pièges et changez-les au début de chaque saison. Prévenez-nous aussi d’un dégât des eaux ou d’une rénovation de cuisine : un tuyau déplacé peut rouvrir un chemin que nous avions fermé.',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces de bouche, foyers et bailleurs du 93 : un calendrier cafards pour les professionnels',
      intro: 'Le particulier raisonne sur un mois, le professionnel sur une année. Nous fixons des dates de relevé, un responsable et un document unique, adaptés à votre activité.',
      items: [
        { t: 'Hôtels d’affaires et d’aéroport', x: 'Contrôle tournant des offices, de la bagagerie et du petit déjeuner. Les chambres d’une même colonne sont vues ensemble pour limiter les immobilisations.' },
        { t: 'Boulangeries, épiceries, restaurants', x: 'Relevé avant l’ouverture, consigne sur les cartons, point sur les réserves. Le guide [plan de lutte pour restaurant](/blog/restaurant-plan-lutte-nuisibles) détaille les pièces du dossier.' },
        { t: 'Foyers et Ehpad', x: 'Cuisines partagées et tisaneries sont suivies avec l’équipe, à des heures choisies pour ne pas déranger les résidents. Les méthodes tiennent compte des personnes fragiles.' },
        { t: 'Bailleurs, syndics et bureaux', x: 'Un tableau par bâtiment, avec les logements vus, ceux à revoir et ceux restés fermés. La relance des absents fait partie du plan.' },
      ],
    },
    prevention: {
      titre: 'Une année sans cafards en Seine-Saint-Denis : cinq rendez-vous à noter dans l’agenda',
      items: [
        { t: 'Janvier : le grand tour des appareils', x: 'Réfrigérateur, four et lave-vaisselle tirés ou éclairés par-dessous, miettes aspirées, joints essuyés. Une fois par an au minimum.' },
        { t: 'Avril : les tuyaux', x: 'Une lampe sous chaque évier et chaque lavabo. Un vide autour d’un tuyau se signale au bailleur ou se rebouche.' },
        { t: 'Juillet : le départ en vacances', x: 'Denrées fermées, poubelle sortie, gamelles rincées. Deux pièges restent de garde pendant votre absence.' },
        { t: 'Septembre : cartons et rentrée', x: 'Meubles, fournitures, petit électroménager : on déballe près de la porte et les emballages partent au tri le soir même.' },
        { t: 'Novembre : la cave et le garage', x: 'Bas de porte, siphon de sol, réserves de nourriture pour animaux. Dix minutes avant l’hiver suffisent.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards en Seine-Saint-Denis (93) : quand le calendrier doit s’accélérer',
      paras: [
        'Un contrôle annoncé, une ouverture demain matin, un nouveau-né ou une personne malade, des insectes visibles en plein jour dans plusieurs pièces : voilà des raisons de sauter des étapes. Protégez les aliments, fermez la cuisine et gardez les animaux à l’écart. N’essayez pas de tout nettoyer en une nuit.',
        'Composez le **07 68 07 72 19** et commencez par le mot **urgence**, suivi de votre commune. Nous vous donnons le premier créneau disponible, sans promettre une heure que nous ne pourrions tenir. L’**exterminateur** s’occupe d’abord de la pièce la plus sensible, puis fixe avec vous la suite du **traitement**.',
      ],
    },
    mairieNote: 'Chaque commune du 93 a son organisation, et une désinsectisation chez un particulier relève d’abord du **bailleur**, du **propriétaire** ou du **syndic**. Si un bâtiment entier se dégrade et que vos demandes écrites n’aboutissent pas, contactez le service de votre mairie chargé de l’hygiène ou de l’habitat, avec vos courriers et vos photos.',
  },
}

export default fiche
