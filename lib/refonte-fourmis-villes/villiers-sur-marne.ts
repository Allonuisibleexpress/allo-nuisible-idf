// Fourmis à Villiers-sur-Marne : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/villiers-sur-marne.txt (extrait Wikipédia).
// Voisines : Bry-sur-Marne (dossier de Bry : « Villiers-sur-Marne à l’est »), Le Plessis-Trévise (dossier du Plessis : liste
// Villiers parmi ses communes limitrophes), Champigny-sur-Marne (dossier de Bry : la future gare est à la fois dans l’ouest de
// Villiers et le nord de Champigny), Noisy-le-Grand (dossier de Noisy ; pas de page fourmis : cité sans lien).
// Photos : aucune de celles déjà prises par les pages cafards et souris de Villiers (vérifié le 18/12). La photo du bois
// Saint-Martin a été prise dans sa partie de Noisy-le-Grand : la légende le dit.
// Écartés par prudence : altitude (absente de l’extrait), nombre d’habitants des Hautes-Noues (chiffre manquant dans l’extrait),
// enseignes des Boutareines et groupe gestionnaire du centre de rééducation (sociétés), effet du chantier de la ligne 15 sur
// les fourmis (non sourcé), situation des parcs Friedberg et des Courts-Sillons dans un quartier (non précisée).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94079', 'Villiers-sur-Marne')
const WIKI_VILLE = wiki('Villiers-sur-Marne', 'Marne absente, ru de la Lande, sous-sol de marne bleue et fissures, occupation des sols en 2017, quartiers, lotissements des années 1930, ville nouvelle, logement en 2020, bois Saint-Martin, RER E, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Villiers-sur-Marne doit son nom non à la rivière, qui coule plus à l’ouest, mais à son sous-sol de marne bleue : une glaise qui gonfle puis se rétracte et finit par lézarder les murs. Pour une colonie de fourmis, chaque lézarde est une porte. Entre résidences chauffées, pavillons des années 1930 et lisière du bois Saint-Martin, nous nommons l’espèce, retrouvons sa brèche et faisons voyager un gel jusqu’à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Villiers-sur-Marne (94350) : des fourmis sur un sol qui travaille',
    paras: [
      'D’après les chiffres Insee repris par geo.api.gouv.fr, **33 162 habitants** vivent à Villiers sur **4,32 km²**, soit **7 682 au km²**. Wikipédia relève une curiosité : la Marne ne traverse pas la commune, la rivière coule à moins de 800 mètres, côté ouest, sur le territoire de Bry. Quant au nom, il vient du sol, fait en partie de **marne bleue**. Humidifiée par les eaux souterraines, cette glaise devient instable quand une sécheresse précède le retour de la pluie ; les constructions bougent, et des fissures plus ou moins larges s’ouvrent régulièrement.',
      'Une fente de façade, de dallage ou de soubassement relie en ligne droite une fourmilière enterrée sous la pelouse et le placard où dort le paquet de biscuits. Celles qui défilent sur le plan de travail sont des pourvoyeuses ; la reine ne voit jamais la lumière. D’où la démarche de notre **société de désinsectisation** : une enquête avant toute action, pour savoir quelle espèce, quelle fissure, quel appât elle acceptera de rapporter au nid.',
      'Nos équipes viennent de **Saint-Maurice** et gagnent Villiers chaque jour de la semaine, soirées et samedis-dimanches inclus. Sur place, elles s’occupent également des [punaises de lit](/punaises-de-lit/villiers-sur-marne), des [puces](/puces/villiers-sur-marne), des [anthrènes](/anthrenes/villiers-sur-marne), des [guêpes](/destruction-nid-guepes/villiers-sur-marne) et des rats ([dératisation à Villiers](/deratisation/villiers-sur-marne)).',
    ],
  },
  chiffres: [
    { valeur: '85,87 %', texte: 'du territoire de Villiers était classé en espaces construits en 2017, d’après Wikipédia. Dans une ville aussi bâtie, les colonies vivent au contact direct des logements : sous les dalles, au pied des résidences, dans les jardins de pavillon.', source: WIKI_VILLE },
    { valeur: '65,7 %', texte: 'des logements étaient des appartements en 2020 et 32,1 % des maisons (Wikipédia). Deux terrains pour les fourmis : jardins et terrasses d’un côté, immeubles chauffés de l’autre.', source: WIKI_VILLE },
    { valeur: '1,5 à 2,5 mm', texte: 'mesure une ouvrière de fourmi pharaon, jaune pâle. Habitante des bâtiments chauffés, elle ne marque pas de pause l’hiver : dans une résidence, une piste minuscule encore active en janvier doit alerter.', source: WIKI_PHARAON },
    { valeur: '7 à 15 mm', texte: 'pour l’ouvrière de fourmi charpentière, qui ne creuse que du bois humide ou abîmé. Une cave où l’humidité remonte par une fissure peut lui offrir une lambourde ou un pied d’escalier à son goût.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Villiers-sur-Marne : résidence, bois, esplanade, parc et haies, cinq cas de figure',
    intro: 'Wikipédia énumère les quartiers de Villiers, des **Hautes-Noues** aux **Fontaines Giroux**, du **Bois de Gaumont** aux **Boutareines**. Une partie est née des lotissements des années 1930, une autre de l’essor de Marne-la-Vallée, ville nouvelle dont Villiers forme le secteur 1, sur d’anciens terrains vides ou agricoles. Les cinq photos ci-dessous, prises dans la commune ou dans son bois, illustrent cinq situations différentes.',
    zones: [
      {
        nom: 'La résidence de la Pommeraie : balcons et arbres têtards',
        texte: 'Près des deux tiers des logements villiérains sont des appartements. La **résidence de la Pommeraie**, avec ses balcons superposés et son alignement d’arbres taillés en têtard, représente ce bâti collectif. Selon l’étage, on n’y cherche pas la même fourmi. Au niveau du sol, c’est la fourmi noire des jardins qui peut arriver des pelouses par un seuil ou une jardinière. Plus haut, une ouvrière blonde de deux millimètres ne grimpe pas du gazon : dans les immeubles chauffés, c’est la pharaon qu’il faut savoir identifier, et son traitement se fait logement par logement.',
        photo: photoVille('villiers-sur-marne', 'residence-de-la-pommeraie.jpg', 'Façade à balcons de la résidence de la Pommeraie, devant une rangée d’arbres taillés en têtard, à Villiers-sur-Marne', 'La **résidence de la Pommeraie** : en étage, dans un immeuble chauffé, une fourmi blonde vient du bâtiment, pas des pelouses.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Pommeraie_-_Villiers-sur-Marne_(FR94)_-_2022-03-14_-_1.jpg'),
      },
      {
        nom: 'Le bois Saint-Martin, forêt partagée au sud-est',
        texte: 'Au sud-est de la commune, le **bois Saint-Martin** s’étend aussi sur Pontault-Combault, Émerainville, Noisy-le-Grand et Le Plessis-Trévise, précise Wikipédia ; la photo a été prise côté Noisy. Souches, branches au sol, feuilles qui pourrissent : en forêt, la charpentière évide le bois mort détrempé et la fourmi noire recycle la litière. Dans un jardin voisin, un tas de bûches contre un mur ou une clôture pourrie par le bas sont des relais à éloigner de la maison.',
        photo: photoVille('villiers-sur-marne', 'bois-saint-martin.jpg', 'Troncs rapprochés et sous-bois du bois Saint-Martin en hiver, dans sa partie située à Noisy-le-Grand', 'Le **bois Saint-Martin**, ici côté Noisy-le-Grand : souches et bois mort humide, le terrain de prédilection de la charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bois_Saint_Martin_-_Noisy-le-Grand_(FR93)_-_2023-12-08_-_5.jpg'),
      },
      {
        nom: 'L’esplanade dallée du parc Friedberg',
        texte: 'Au **parc Friedberg**, une esplanade de dalles s’ouvre entre des massifs plantés. Chaque joint est une porte pour la fourmi des gazons, menue et sombre, qui creuse dessous et repousse à la surface ses déblais de sable. Les massifs voisins conviennent à la fourmi noire des jardins. Chez vous, la même association, une terrasse dallée qui bute contre un massif collé à la façade, conduit tout droit au seuil de la porte-fenêtre : c’est là que nous déposons l’appât.',
        photo: photoVille('villiers-sur-marne', 'parc-friedberg-esplanade.jpg', 'Esplanade dallée bordée de massifs plantés au parc Friedberg, à Villiers-sur-Marne', 'L’**esplanade du parc Friedberg** : joints de dalles pour la fourmi des gazons, terre des massifs pour la fourmi noire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Friedberg_-_Villiers-sur-Marne_(FR94)_-_2022-03-17_-_4.jpg'),
      },
      {
        nom: 'Le parc des Courts-Sillons : pelouses et allées sinueuses',
        texte: 'Le **parc des Courts-Sillons** dessine des allées courbes entre des pelouses ponctuées de bancs. Sous un tel gazon, une fourmilière de fourmi noire compte des milliers d’individus sans se montrer, sinon par ses ailés au printemps. Ces insectes, note l’université du Kentucky, ameublissent la terre et la débarrassent des débris. Pour votre propre pelouse, le bon réflexe consiste à laisser vivre la colonie sans traitement et à surveiller seulement les seuils de la maison.',
        photo: photoVille('villiers-sur-marne', 'parc-des-courts-sillons.jpg', 'Allées courbes, pelouses et bancs du parc des Courts-Sillons à Villiers-sur-Marne', 'Le **parc des Courts-Sillons** : sous ses pelouses, des colonies de fourmis noires utiles au sol, à laisser tranquilles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Courts_Sillons_-_Villiers-sur-Marne_(FR94)_-_2022-03-13_-_1.jpg'),
      },
      {
        nom: 'Le cimetière : gravier et haies taillées en cube',
        texte: 'Dans l’allée centrale du **cimetière**, le gravier court entre deux haies taillées au cordeau. Une haie dense sert d’autoroute aux fourmis. Au jardin, une haie mitoyenne ou un arbuste qui frôle la façade suffit à mener une colonne jusqu’à un appui de fenêtre. Couper ce pont végétal à quelques dizaines de centimètres du mur compte parmi les gestes que l’université de Californie recommande.',
        photo: photoVille('villiers-sur-marne', 'cimetiere-allee-centrale.jpg', 'Allée de gravier entre deux haies taillées en cube dans le cimetière de Villiers-sur-Marne', 'L’**allée du cimetière** et ses haies taillées : chez soi, une haie qui touche la façade sert de pont aux fourmis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cimeti%C3%A8re_-_Villiers-sur-Marne_(FR94)_-_2022-03-17_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Villiers-sur-Marne : quatre espèces à départager avant le traitement',
    intro: 'La colonne qui entre par une fissure de pavillon et la fourmi blonde d’un appartement en étage ne partagent ni leur gîte ni leur régime. Photographiez votre fourmi sur une feuille blanche, une pièce de monnaie à côté, puis confrontez-la aux portraits suivants.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Noirâtre, l’ouvrière mesure **3 à 5 mm**. Sa colonie oscille entre **5 000 et 15 000 individus** selon les mois et dépend d’une reine qui vit **vingt ans environ**. Le nid est dans la terre : pelouse, massif, pied de mur, dessous de dalle. Pour atteindre le sucre, elle emprunte la première fissure venue, de seuil ou de soubassement, ce qui en fait la candidate numéro un dans un pavillon à jardin.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : la fourmi des terrasses de pavillon, qui profite des fissures de façade pour entrer.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Jaune pâle**, **1,5 à 2,5 mm** : il faut se pencher pour l’apercevoir. Elle passe sa vie dans les **bâtiments chauffés** (immeubles, hôpitaux, résidences), nichée derrière les cloisons, dans les gaines techniques et des plinthes, près des points d’eau. Ses nids sont répartis dans le bâti ; une bombe n’en atteint aucun, alors qu’un gel posé appartement par appartement finit par toucher chaque foyer de la colonie.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une résidence chauffée de Villiers, une piste blonde qui dure l’hiver mérite d’être signalée.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Ouvrière longue de **7 à 15 mm**, reine voisine de **19 mm**. Elle installe son nid dans le bois sans le manger, à la seule condition qu’il soit **humide ou abîmé**. Ses essaimages se concentrent en **mai et juin** et débordent parfois sur l’été, jusqu’en août. Indice décisif : une sciure claire au pied d’une poutre, d’une plinthe, d’un poteau d’auvent ou d’un cadre de fenêtre.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une maison de Villiers, elle signale une pièce de bois restée mouillée.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Minuscule, d’un brun sombre, elle s’établit sous les pelouses, entre les **dalles** et sous les **pavés**, et ses galeries filent sous les terrasses ; ses déblais forment de petits cônes sableux. Au jardin, elle reste discrète et ne réclame une intervention qu’en franchissant le seuil d’une maison.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous les esplanades dallées et les terrasses de Villiers.' },
      },
    ],
  },
  local: {
    titre: 'Villiers-sur-Marne et ses fourmis : un sol qui se fissure, un ru enterré, deux époques de bâti',
    paras: [
      'Le sous-sol fait la singularité de la ville. Wikipédia explique que la marne bleue, gorgée par les eaux souterraines, rend le terrain instable lorsqu’une sécheresse est suivie d’une réhydratation : les bâtiments subissent ces mouvements et se fissurent. Pour nous, la visite change de nature. Dans une maison de Villiers, le technicien suit la colonne le long des murs jusqu’à la fente qu’elle traverse, parfois la seule entrée de la colonie, puis il vous indique comment la reboucher une fois l’appât consommé.',
      'L’eau a changé de place sans disparaître. Le **ru de la Lande**, l’un des petits ruisseaux qui coulaient autrefois sur la commune, a été canalisé puis transformé en égout souterrain sous la voie ferrée. Les eaux souterraines, elles, humidifient toujours la glaise. Dans une cave ou un vide sanitaire où l’humidité remonte, un plancher, une lambourde ou un pied d’escalier finissent par se dégrader, et un bois dégradé est précisément ce que cherche la charpentière.',
      'Le bâti raconte deux époques. Les lotissements des années 1930, notamment au Bois de Gaumont, ont laissé des maisons avec jardin, vérandas, appentis et murs de clôture. Ensuite, l’aménagement de Marne-la-Vallée a fait sortir de terre, dans les années 1960 et 1970, des quartiers neufs : Luats, Boutareines, Hautes-Noues, Portes de Villiers. Aux premiers la question du bois et des jardins, aux seconds celle des immeubles chauffés, où un traitement de la pharaon doit couvrir plusieurs appartements.',
      'Selon la typologie de Météo-France, Villiers connaît un climat **océanique altéré** : hiver froid, printemps sec. Les colonies de plein air se mettent en veille pendant la mauvaise saison et reprennent leurs allées et venues aux beaux jours ; les ailés de la charpentière s’envolent surtout en mai-juin. Au jardin, l’université du Kentucky ne conseille un traitement anti-fourmis que si les insectes entrent ou abîment quelque chose ; le reste du temps, ils travaillent le sol pour vous.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Villiers-sur-Marne (94350) : notre déroulé en quatre étapes',
    etapes: [
      { t: 'Identifier sur photo', x: 'Deux photos, celle d’une ouvrière à côté d’une pièce et celle de son itinéraire, nous permettent en général de reconnaître l’espèce. Vous obtenez aussitôt le tarif, **dès 120 € TTC** pour un appartement ; pavillon, jardin ou local professionnel sur devis gratuit ([grille de tarifs](/tarifs/fourmis)).' },
      { t: 'Trouver la fissure', x: 'Le technicien remonte la colonne jusqu’à son entrée : fente de façade ou de soubassement, joint de seuil, plinthe, trou de passage sous l’évier, prise électrique. Dehors, il cherche la fourmilière au pied des murs, sous les dalles, dans les massifs, ou dans un bois d’auvent, d’abri ou de terrasse.' },
      { t: 'Faire porter l’appât', x: 'Il pose un **gel appât professionnel sélectionné selon l’espèce**, en points discrets sur le trajet. Les ouvrières le ramènent et le partagent jusqu’à la reine. Une fourmilière accessible, logée dans un bois ou sous des dalles, reçoit en plus un traitement localisé. Nos intervenants détiennent le **Certibiocide**.' },
      { t: 'Reboucher et suivre', x: 'Fissures et passages sont colmatés ou notés pour être repris. Comptez en général **48 h** pour constater un changement, l’élimination de la colonie pouvant réclamer plusieurs semaines. Suivent un contrôle, un second passage si besoin, la **garantie 1 an** et une attestation destinée au bailleur, au syndic ou aux services d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Villiers-sur-Marne (94350) : cinq scénarios et nos réponses',
    cas: [
      { t: 'Une file qui sort d’une fissure de façade', x: 'Dans un pavillon, des fourmis noires surgissent chaque jour au même angle de mur, là où l’enduit s’est fendu. Leur fourmilière est dehors, sous la pelouse ou la terrasse. Le traitement : gel le long du trajet et contre la fente, puis conseils pour reboucher la fente quand la colonie s’est éteinte.' },
      { t: 'De minuscules fourmis jaunes en résidence', x: 'En étage, elles tournent autour de l’évier, de la baignoire ou d’une prise, même en plein hiver, et repartent de plus belle après chaque spray. Profil de la pharaon. Traitement au gel, sans aucune pulvérisation, et un mot pour le bailleur ou le syndic dès que d’autres logements sont concernés.' },
      { t: 'Une poussière de bois sous un auvent', x: 'Copeaux fins au pied d’un poteau d’auvent ou d’appentis, grosses fourmis sombres autour : des charpentières ont creusé un bois humide. Nous traitons les galeries, puis montrons ce qui maintient le bois mouillé (gouttière, contact avec la terre, fissure par laquelle l’eau entre).' },
      { t: 'Une nuée d’ailés dans le séjour, un jour de juin', x: 'Trois jours d’affilée, des fourmis ailées émergent du même coin de la pièce. Le nid est intérieur : plancher, doublage, encadrement. Une fois l’espèce établie, nous repérons la cavité et la traitons sur place.' },
      { t: 'Un jardin proche du bois couvert de pistes', x: 'Pistes sur la terrasse, sur le salon de jardin, jusqu’au seuil de la cuisine : la colonie vit sous les dalles ou dans une souche. Nous vérifions d’abord qu’elle entre vraiment ; si oui, appât au seuil et sur le parcours, sans répandre le moindre produit sur la pelouse.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Villiers-sur-Marne : qui règle le traitement, du locataire au bailleur ?',
    paras: [
      'En 2020, d’après Wikipédia, un peu plus d’un habitant sur deux (**50,9 %**) possédait son logement, et la commune atteint la part légale de **25 %** de logements sociaux prévue par la loi SRU. Locataire du parc social ou privé, copropriétaire, propriétaire d’un pavillon : la réponse dépend de votre situation.',
      'Dans un logement loué, le bailleur doit, selon la loi du 6 juillet 1989 (article 6), louer un logement **décent** ; service-public.fr précise que cela exclut animaux nuisibles et parasites. Si les fourmis vous attendaient à l’emménagement, ou si elles profitent d’une faiblesse de la construction (fissure, boiserie pourrie, joint ouvert), c’est en principe au **propriétaire** d’agir : écrivez-lui en joignant photos et dates. Une invasion née en cours de bail, sans lien avec le bâti et limitée à la cuisine, reste en général à votre charge.',
      'Une colonie de pharaon peut s’étendre à toute une résidence : il revient alors au **bailleur** ou au **syndic** de commander un passage global, dont la part liée aux parties communes entre dans les charges récupérables. Les commerces alimentaires doivent prouver qu’ils maîtrisent les nuisibles. Notre attestation liste espèce, zones et entrées ([qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'À partir de quel prix traitez-vous les fourmis d’un appartement à Villiers-sur-Marne ?', a: 'Le tarif plancher est de **120 € TTC** pour un appartement. Pavillon avec jardin, terrasse, commerce ou copropriété : devis gratuit, préparé sur photos avant que nous venions ([nos tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Ma maison se fissure à cause du sol de marne : les fourmis passent-elles par là ?', a: 'C’est un passage classique. Wikipédia rappelle que la marne bleue fait bouger les constructions et que des fissures apparaissent régulièrement. Une fente d’enduit ou de soubassement suffit à une colonne de fourmis noires. Le traitement vise d’abord la colonie avec l’appât, puis nous vous indiquons quelles fissures reboucher.' },
    { q: 'Je vis aux Hautes-Noues, en étage, et je vois de minuscules fourmis blondes : que faire ?', a: 'Si elles mesurent à peine deux millimètres et tirent sur le jaune pâle, pensez à la pharaon, qui vit dans les immeubles chauffés. Laissez la bombe au placard : elle disperse les ouvrières sans toucher les nids. Écrivez au bailleur, adressez-nous une photo : ce cas se règle au gel, de préférence chez tous les voisins concernés le même jour.' },
    { q: 'Au Bois de Gaumont, notre maison des années 1930 a une véranda en bois : la charpentière peut-elle s’y installer ?', a: 'Seulement si le bois est **humide ou abîmé**, condition de son installation. Inspectez pieds de poteaux, bas des montants et traverses qui touchent la maçonnerie. Une sciure claire au sol et des ouvrières noires de 7 à 15 mm qui rôdent autour sont les signaux à guetter.' },
    { q: 'Le ru de la Lande coule-t-il encore sous Villiers, et joue-t-il sur les fourmis ?', a: 'D’après Wikipédia, ce ruisseau ne coule plus à l’air libre : canalisé, il sert désormais d’égout sous la voie ferrée. Il n’attire pas les fourmis en tant que tel. Ce qui compte, ce sont les eaux souterraines qui humidifient la glaise : une cave humide fragilise les bois, et la charpentière ne creuse que du bois mouillé ou dégradé.' },
    { q: 'Mon jardin se trouve près du bois Saint-Martin : dois-je traiter les fourmis qui y vivent ?', a: 'Non, tant qu’elles restent dehors, où elles ameublissent et nettoient le sol (université du Kentucky). Éloignez plutôt souches, tas de bûches et vieilles clôtures de la maison, et appelez-nous si une piste entre chez vous ou si de la sciure apparaît sous un bois.' },
    { q: 'Je tiens un commerce aux Portes de Villiers ou aux Armoiries : pouvez-vous venir sans gêner la clientèle ?', a: 'Oui. Le règlement (CE) 852/2004 fait obligation aux professionnels de l’alimentation de contenir les nuisibles. Notre exterminateur vient rideau baissé, en véhicule banalisé sur demande, tient le gel à distance des denrées et vous remet une attestation, y compris pour une urgence avant un contrôle.' },
    { q: 'Notre copropriété des Luats a des fourmis dans plusieurs appartements : à qui de lancer le traitement ?', a: 'C’est le rôle du **syndic**, saisi par les copropriétaires. Si l’on ne traite qu’un appartement alors que la colonie emprunte les gaines, elle se réfugie à côté. Nous organisons une tournée complète : chaque logement signalé, puis les parties communes, et un document pour chaque foyer.' },
    { q: 'Des fourmis volantes au-dessus d’un parc de Villiers en juin : faut-il chercher un nid dans la maison ?', a: 'Pas forcément : ce sont des reproducteurs, reines et mâles, partis fonder ailleurs ; ils arrivent parfois d’une pelouse ou d’un bois voisin. Inquiétez-vous plutôt d’ailés qui émergent chaque jour du même placard ou de la même plinthe ([fourmis volantes dans la maison](/blog/fourmis-volantes-maison)).' },
    { q: 'Je loue un pavillon à Villiers et les fourmis entrent par une fissure : qui paie ?', a: 'La fissure est un défaut du bâti : en principe, c’est au **propriétaire** de faire traiter et reboucher, au titre du logement décent (loi du 6 juillet 1989). Envoyez-lui un courrier illustré de photos datées. Survenue plus tard sans rapport avec le bâti, l’invasion reste plutôt à votre charge.' },
    { q: 'Venez-vous le soir ou le week-end à Villiers ?', a: 'Oui, sept jours sur sept, soirées et week-ends compris. Cuisine de restaurant envahie, chambre de nourrisson : ces cas d’urgence passent devant. Le **07 68 07 72 19** répond, WhatsApp aussi : envoyez la photo, nous fixons l’heure.' },
    { q: 'Pourquoi les fourmis réapparaissent-elles après un fumigène ?', a: 'Un fumigène se répand dans l’air de la pièce sans pénétrer là où se cachent les insectes, constate l’université du Kentucky ; quant aux sprays, ils ne tuent que les ouvrières à découvert, selon l’université de Californie. La reine pond toujours, la colonie comble ses pertes, et le résidu laissé sur la piste détourne les fourmis de l’appât.' },
    { q: 'Sous combien de temps voit-on l’effet de l’appât ?', a: 'Un premier effet se voit en général sous **48 h**. Pour une chute franche, l’université de Californie avance **5 à 10 jours**, et plusieurs semaines pour venir à bout de la colonie entière. Des ouvrières attroupées sur le gel les premiers jours ? Elles font exactement ce qu’on attend d’elles.' },
    { q: 'Puis-je nettoyer la cuisine pendant que le gel agit ?', a: 'Oui, mais en épargnant la piste et les points de gel : ne les lavez pas, ne les déplacez pas, n’y vaporisez rien. Enfermez sucre, fruits et croquettes : le gel ne doit avoir aucun concurrent.' },
    { q: 'Avec un enfant ou un animal à la maison, où posez-vous le gel ?', a: 'Quelques gouttes seulement, glissées au fond des fentes, sous l’électroménager ou dans des boîtiers clos. Signalez-les à l’appel : le technicien choisira des emplacements inaccessibles et vous les montrera.' },
    { q: 'Comment différencier une fourmi pharaon d’une fourmi noire des jardins ?', a: 'Couleur paille et 2,5 mm au plus pour la pharaon, qui reste toute l’année dans les bâtiments chauffés ; teinte sombre et 3 à 5 mm pour la fourmi noire des jardins, qui niche dehors et se fait rare l’hiver. Comparez avec les photos de notre page [espèces de fourmis](/fourmis).' },
    { q: 'Fourmis ou blattes : comment trancher sur le plan de travail ?', a: 'Comptez les segments : la fourmi montre une tête, un thorax et un abdomen nettement séparés par une taille fine, avec des antennes pliées en coude, et elle avance en colonne. Le jeune cafard, lui, est d’une seule pièce, aplati, et disparaît sous un meuble à la lumière. S’il s’agit de blattes, voyez notre page [cafards à Villiers-sur-Marne](/cafards/villiers-sur-marne).' },
    { q: 'Les fourmis réapparaissent deux mois après : êtes-vous tenus de revenir ?', a: 'Oui, notre garantie court sur un an : même espèce, même zone, et nous revenons constater puis compléter le traitement. Une seule condition pratique : aucun insecticide en bombe sur le gel entre-temps, et un appel de votre part dès que les fourmis se remontrent.' },
    { q: 'Intervenez-vous dans les communes qui touchent Villiers-sur-Marne ?', a: 'Oui : [Le Plessis-Trévise](/fourmis/le-plessis-trevise), qui partage avec Villiers le bois Saint-Martin, [Champigny-sur-Marne](/fourmis/champigny-sur-marne), [Bry-sur-Marne](/fourmis/bry-sur-marne) côté ouest, et Noisy-le-Grand au nord, du côté des Hautes-Noues. Le reste du Val-de-Marne est également couvert.' },
    { q: 'Un devis pour des fourmis à Villiers-sur-Marne : comment faire ?', a: 'Deux options : WhatsApp, en joignant la photo d’une fourmi et celle de son passage, ou le **07 68 07 72 19**. Dès que nous avons reconnu l’espèce et jaugé la colonie, vous recevez un chiffrage écrit, sans frais ni obligation.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Villiers-sur-Marne (94350) : l’essentiel en sept lignes',
      points: [
        '**Coût** : 120 € TTC au minimum pour un appartement ; pavillon, jardin et clients professionnels : devis offert ([tarifs](/tarifs/fourmis)).',
        '**Quatre espèces** à départager : fourmi noire des jardins, pharaon des résidences chauffées, charpentière du bois mouillé, fourmi des gazons sous les dalles.',
        '**Les fissures d’abord** : sur un sol de marne, la colonne passe en général par une fente de façade ou de soubassement.',
        '**Un appât qui atteint la reine**, choisi selon l’espèce et rapporté au nid par les ouvrières.',
        '**Aucune bombe** avant notre visite : elle disperse la colonie et gâche l’appât.',
        '**Garantie d’un an**, et un document écrit utile face au bailleur, au syndic ou à l’inspection.',
        '**Sept jours sur sept**, urgences du soir comprises, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Les tailles, l’âge des reines et le délai d’action des appâts cités ici proviennent de travaux universitaires et d’encyclopédies listés en bas de page ; les données sur Villiers, de l’Insee et de Wikipédia. Le cycle d’une colonie, de l’essaimage au déclin, est raconté dans notre article [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Vous n’êtes pas certain d’avoir affaire à des fourmis ? La page [identifier un nuisible](/identifier-nuisible) vous oriente, et notre [service de traitement des fourmis](/services/fourmis) présente la méthode en détail.',
    methodes: {
      titre: 'Comment nous traitons les fourmis à Villiers-sur-Marne : appât, nid, fissures',
      intro: 'Une colonne sortie d’une lézarde de pavillon, une colonie de pharaon éclatée dans une résidence, des charpentières dans un auvent humide : à chaque problème sa manière de faire.',
      items: [
        { t: 'L’appât qui convient', x: 'Les fourmis ne cherchent pas toutes la même nourriture : sucre, protéines ou gras, variable d’une espèce et d’une saison à l’autre ; nous choisissons le gel en fonction, déposé par petites touches sur le trajet, puis réparti dans la colonie jusqu’à la reine.' },
        { t: 'Le nid visé directement', x: 'Lorsqu’on peut l’atteindre, sous une dalle, contre un mur ou dans un bois, le technicien **Certibiocide** traite la fourmilière en plus du gel. Chez la charpentière, ce sont les galeries creusées qui reçoivent le produit.' },
        { t: 'Fissures et seuils', x: 'Une fois la piste remontée, l’université du Kentucky préconise de boucher seuils, menuiseries, traversées de tuyaux et de câbles. À Villiers s’y ajoutent les fissures de façade : nous les repérons et vous disons lesquelles reprendre.' },
        { t: 'Humidité et végétation', x: 'La charpentière boude le bois sec ; un pied de mur dégagé offre moins de passerelles. Nous signalons fuites, gouttières, bois à changer et haies ou paillis à écarter des façades, suivant les conseils de l’université de Californie.' },
        { t: 'Les fausses bonnes idées', x: 'Vaporiser la piste pendant que l’appât travaille, enfumer la pièce : deux réflexes qui épargnent la fourmilière. Résultat, quelques jours de calme, puis la colonne revient par une autre fissure.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Villiers-sur-Marne : pourquoi appeler notre société de désinsectisation, en six points',
      items: [
        { t: 'Un tarif clair', x: '120 € TTC minimum en appartement, le reste chiffré gratuitement sur photo.' },
        { t: 'L’espèce nommée', x: 'Chaque fourmi a sa parade : nous l’identifions avant d’agir.' },
        { t: 'La reine en ligne de mire', x: 'Le traitement vise la colonie entière, pas une accalmie d’une semaine.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du Certibiocide, ils dosent le gel avec parcimonie et le placent hors d’atteinte.' },
        { t: 'Le bâti expliqué', x: 'Fissures dues à la marne, seuils, bois humide : vous savez par où entrent les fourmis.' },
        { t: 'Une équipe du Val-de-Marne', x: 'De Saint-Maurice, nous revenons contrôler à Villiers sans difficulté, du centre aux Hautes-Noues.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Villiers-sur-Marne : les gestes utiles et ceux qui gênent',
      faire: [
        'Mettre **sucre, miel, confitures** et biscuits dans des boîtes hermétiques.',
        'Ne pas laisser la **gamelle** de l’animal pleine entre les repas.',
        'Repérer la **fissure** ou le seuil par où arrive la colonne.',
        'Photographier une fourmi posée près d’une **pièce**.',
        'Signaler tout tas de **sciure** et toute fourmi ailée.',
      ],
      eviter: [
        'Asperger la piste d’un **spray** insecticide.',
        'Lancer un **fumigène** dans la pièce.',
        'Effacer la colonne au **vinaigre** juste avant notre visite.',
        'Multiplier les **appâts achetés en magasin**.',
        'Reboucher la fissure avant que nous ayons vu le passage.',
      ],
      note: 'Pour le cas de la cuisine, lisez notre article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser), riche en gestes simples.',
    },
    tarifsIntro: 'À Villiers-sur-Marne, le coût d’un traitement anti-fourmis dépend de trois choses : l’espèce, la superficie, et l’existence d’un jardin, d’une terrasse ou de plusieurs logements atteints. Nous fixons le montant sur photo, sans nous déplacer.',
    garantie: {
      titre: 'Des fourmis à nouveau à Villiers-sur-Marne ? Notre garantie en pratique',
      paras: [
        'Un retour de fourmis s’explique toujours : une autre colonie entrée par une nouvelle fissure (le sol de marne continue de travailler), un bois resté humide pour la charpentière, un logement voisin non traité, ou une bombe utilisée trop tôt, qui a décimé les porteuses avant la livraison du gel.',
        'Pendant **un an**, une rechute de la même espèce dans une zone traitée nous ramène chez vous pour reprendre le traitement. Et si l’origine se trouve dans une gaine partagée ou chez un voisin, le compte rendu que nous rédigeons vous sert d’appui face au bailleur ou au syndic.',
      ],
    },
    pros: {
      titre: 'Commerces, résidences et bailleurs de Villiers-sur-Marne : un plan contre les fourmis',
      intro: 'Espace commercial des Portes de Villiers, centre commercial des Armoiries, grandes surfaces des Boutareines, résidences nées avec Marne-la-Vallée : à Villiers, une piste dépasse vite un seul local. Nous adaptons l’intervention, avec un écrit à chaque passage.',
      items: [
        { t: 'Commerces de bouche et restauration', x: 'Traitement après le service, gel placé à l’écart des aliments, document prêt pour une inspection au titre du règlement (CE) 852/2004.' },
        { t: 'Bailleurs et syndics', x: 'Tournée de tous les appartements signalés, puis des parties communes ; avec la pharaon, c’est la seule méthode qui tienne. Un rapport par foyer.' },
        { t: 'Grandes surfaces et entrepôts', x: 'Réserves, quais, salles de pause : repérage des pistes, gel discret, passage en soirée ou hors ouverture.' },
        { t: 'Écoles, gymnases, établissements de santé', x: 'Bâtiments chauffés en continu : identification soignée, gel discret, véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Villiers-sur-Marne : cinq gestes pour que les fourmis ne reviennent pas après le traitement',
      items: [
        { t: 'Les fissures', x: 'Rebouchez les fentes de façade et de soubassement dès qu’elles apparaissent ; sur la marne, surveillez-les après chaque été sec.' },
        { t: 'Les joints intérieurs', x: 'Refaites les joints abîmés autour des seuils et du carrelage, colmatez le pourtour des canalisations.' },
        { t: 'Les haies', x: 'Taillez haies et arbustes pour qu’ils ne touchent ni la façade ni les appuis de fenêtre.' },
        { t: 'Les bois', x: 'Réparez fuites et gouttières, aérez cave et vide sanitaire, éloignez bûches et souches de la maison.' },
        { t: 'La cuisine', x: 'Pas de miettes ni de traces de sirop la nuit, fruits au réfrigérateur, sac poubelle descendu le soir.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Villiers-sur-Marne (94350) : notre société de désinsectisation se déplace rapidement',
      paras: [
        'Cuisine professionnelle envahie avant une visite d’hygiène, fourmis dans un berceau, essaim d’ailés au salon : ces **urgences** passent devant le reste, en soirée comme le dimanche.',
        'Une photo sur WhatsApp ou un appel au **07 68 07 72 19**, et nous vous rappelons avec un tarif et une heure. Notre **exterminateur** prend la route à Saint-Maurice avec, dans le coffre, de quoi traiter les quatre espèces de cette page.',
      ],
    },
    mairieNote: 'À Villiers-sur-Marne, les fourmis qui sortent des parties communes sont l’affaire du bailleur ou du syndic, à qui il faut écrire en premier. S’ils ne réagissent pas et que l’hygiène du logement en souffre, vous pouvez alerter la mairie.',
  },
}

export default fiche
