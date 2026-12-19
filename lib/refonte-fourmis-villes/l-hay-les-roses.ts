// Fourmis à L’Haÿ-les-Roses (94240) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94038) et dossier maquettes/outils/derat-blocs/dossiers/l-hay-les-roses.txt (extrait Wikipédia).
// Voisines retenues (extrait Wikipédia de L’Haÿ, hydrographie) : Fresnes (Bièvre « recouverte […] dans sa partie nord à partir de
// Fresnes ») et Cachan (Bièvre enterrée « en aval de l’ancien moulin jusqu’à Cachan ») : continuité le long de la rivière, formulée
// ainsi. La rubrique « Communes limitrophes » de l’extrait est vide : Chevilly-Larue, Villejuif, Antony, Bourg-la-Reine non retenues.
// Photos : trois jamais utilisées sur les pages souris, puces et cafards de L’Haÿ (roseraie, hôtel de ville, square du Centenaire) ;
// la Bièvre de l’avenue Flouquet et le pigeonnier des Tournelles sont repris une fois, aucune photo inédite ne couvrant ces secteurs
// (les trois autres photos inédites montrent toutes le parc de la Roseraie).
// Écartés par prudence : longueur du tronçon rouvert en 2016 et nombre de rosiers (valeurs absentes de l’extrait), date de création
// de la roseraie (1892-1894 ou 1899 selon les passages), noms du créateur de la roseraie, du gestionnaire de l’usine d’eau, des
// personnalités, du groupe scolaire et de la chapelle, incendie de 2005 et émeutes de 2023, chantiers autour de la ligne 14
// (ancienne page seulement), situation des pavillons dans tel ou tel quartier (non précisée).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94038', 'L’Haÿ-les-Roses')
const WIKI_VILLE = wiki('L’Haÿ-les-Roses', 'vallée de la Bièvre et plateau de Longboyau, rivière couverte puis rouverte en 2016, espaces verts, six quartiers, logement en 2021, géothermie, nom adopté en 1914, rue des Tournelles et pigeonnier, roseraie, écoles')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'La ville a pris son nom à une roseraie, et la moitié de son territoire descend vers la Bièvre, rivière longtemps enterrée qui reparaît le long de l’avenue Flouquet. Massifs, squares, pavillons, résidences chauffées par la géothermie : à L’Haÿ-les-Roses, les fourmis ont l’embarras du choix. Notre travail consiste à reconnaître celle qui s’est invitée chez vous, puis à faire transporter un appât jusque dans sa fourmilière.',
  societe: {
    titre: 'Société de désinsectisation à L’Haÿ-les-Roses (94240) : fourmis des rosiers, des berges et des immeubles tièdes',
    paras: [
      'Chef-lieu d’arrondissement depuis 1972, posée sur la frange occidentale du Val-de-Marne là où commencent les Hauts-de-Seine, la ville abrite **31 188** Haÿssiens sur **3,90 km²** : **8 006** personnes par kilomètre carré, calcule geo.api.gouv.fr. Son sol se partage, dit l’encyclopédie, entre le fond de vallée de la Bièvre et le rebord du plateau de Longboyau ; la D920, ancienne route nationale 20, la borde côté ouest, l’A6a et l’A6b côté est.',
      'Côté fourmis, ce relief mixte se traduit par deux familles de problèmes. D’une part, les colonies de plein air des jardins, des squares et des quelque quarante hectares d’espaces verts recensés par l’encyclopédie, qui finissent parfois par trouver une porte. D’autre part, les espèces qui vivent à l’abri des immeubles chauffés et circulent de logement en logement. Notre **société de désinsectisation** commence par trancher entre les deux, car le traitement n’a rien de commun.',
      'Notre camionnette part de **Saint-Maurice** chaque jour, soir compris. Sur la commune, nous nous chargeons aussi des [acariens](/acariens/l-hay-les-roses), des [punaises de lit](/punaises-de-lit/l-hay-les-roses), des [frelons](/destruction-nid-frelon/l-hay-les-roses), des [puces](/puces/l-hay-les-roses) et de la [dératisation à L’Haÿ-les-Roses](/deratisation/l-hay-les-roses).',
    ],
  },
  chiffres: [
    { valeur: '40 hectares', texte: 'environ d’espaces verts, selon Wikipédia, pour une commune de 3,90 km². Pelouses, massifs et bosquets abritent des colonies qui n’ont rien de nuisible tant qu’elles restent hors des murs.', source: WIKI_VILLE },
    { valeur: '25,6 %', texte: 'des logements sont des maisons individuelles, et 71,7 % des appartements, d’après les chiffres de 2021 repris par l’encyclopédie. Une ville partagée entre fourmis de jardin et fourmis d’immeuble.', source: WIKI_VILLE },
    { valeur: '8 006 hab/km²', texte: 'source Insee via geo.api.gouv.fr. Dans une résidence dense, une colonie logée dans les gaines touche plusieurs portes à la fois : le traitement doit suivre le même chemin qu’elle.', source: GEO },
    { valeur: '28 ans et 8 mois', texte: 'ont été atteints en élevage par une reine de Lasius niger, record de longévité ; dans la nature, elle approche les vingt ans (Wikipédia). Supprimer des ouvrières sans atteindre cette pondeuse ne règle rien.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis haÿssiennes : roseraie, Bièvre, pigeonnier, mairie et square, cinq endroits en images',
    intro: 'Wikipédia compte six quartiers : le Centre, les Blondeaux, le Petit Robinson, Lallier-Bicêtre, le Jardin Parisien et la Vallée-aux-Renards. Les cinq photos ci-dessous ne prétendent pas en faire le tour ; elles montrent des lieux bien distincts, chacun avec ses fourmis possibles.',
    zones: [
      {
        nom: 'La roseraie du Val-de-Marne, origine du nom de la ville',
        texte: 'C’est en 1914 que la commune devient officiellement **L’Haÿ-les-Roses**, en hommage à sa **roseraie**, rappelle Wikipédia. Aujourd’hui intégrée au parc départemental, elle aligne pergolas fleuries, plates-bandes et gazon. Dans des massifs bien paillés, la terre reste meuble et fraîche, une aubaine pour les fourmis noires qui y installent leurs chambres. Pour qui cultive des rosiers au pied de sa maison, une règle vaut avant tout traitement : un paillage collé à la façade forme une rampe vers les fenêtres basses.',
        photo: photoVille('l-hay-les-roses', 'roseraie.jpg', 'Pergolas de rosiers en fleurs, plates-bandes et gazon dans la roseraie départementale de L’Haÿ-les-Roses', 'La **roseraie du Val-de-Marne** : sous les massifs paillés, les fourmis creusent sans dommage ; chez soi, on garde le paillis à distance du mur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Roseraie_Val_Marne_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2024-05-19_-_1.jpg'),
      },
      {
        nom: 'Avenue Flouquet : la Bièvre dans son chenal herbeux',
        texte: 'Enfouie par tronçons (en 1910 vers l’aval, au début des années 1950 sur la partie nord), la **Bièvre** a retrouvé le ciel en 2016 : c’est au **parc La Fontaine**, en bordure de l’**avenue Flouquet**, que l’encyclopédie situe cette réouverture. La photo la montre entre deux talus d’herbe, sous une passerelle, avec des immeubles au loin. Ces talus ensoleillés conviennent aux fourmilières de terre, qui ne menacent personne. La charpentière, elle, ne cherche pas l’eau de la rivière : elle cherche une boiserie qui pourrit, quelle que soit la distance au cours d’eau.',
        photo: photoVille('l-hay-les-roses', 'bievre-avenue-flouquet.jpg', 'Chenal de la Bièvre bordé de talus en herbe, garde-corps et passerelle, le long de l’avenue Flouquet', 'Avenue Flouquet, la **Bièvre** rouverte : les talus herbeux abritent des colonies de plein air, sans incidence pour les logements voisins bien fermés.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:L%27Ha%C3%BF-les-Roses_Bi%C3%A8vre_av._Flouquet.jpg'),
      },
      {
        nom: 'Le pigeonnier des Tournelles, dernier témoin d’un château',
        texte: 'Tour ronde en moellons et silex, chaînages de pierre claire, toit conique : ce **pigeonnier** est tout ce qui subsiste du château de la Tournelle, fief attesté dès 829 selon Wikipédia. Autour, la **rue des Tournelles**, voie la plus ancienne du territoire, a servi de berceau au village. Dans ces maçonneries irrégulières, chaque joint creusé fait une niche possible pour les petites fourmis des pavés. Dans les maisons anciennes alentour, on surveille aussi les poutres et les linteaux : un bois resté humide peut accueillir une charpentière.',
        photo: photoVille('l-hay-les-roses', 'pigeonnier.jpg', 'Tour ronde en moellons et silex coiffée d’un toit conique : le pigeonnier des Tournelles', 'Vestige d’un château, le **pigeonnier des Tournelles** : entre moellons et silex, les joints anciens offrent des cachettes aux fourmis des pavés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pigeonnier_Tournelles_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2026-10-24_-_1.jpg'),
      },
      {
        nom: 'Mairie haÿssienne : verre, parement orange et parterres fleuris',
        texte: 'Large perron, façade vitrée, parement orangé et tour de verre arrondie, encadrés de deux bâtiments plus anciens aux façades claires : voici l’**hôtel de ville** d’une commune devenue sous-préfecture en 1972. Des fleurs garnissent les parterres de chaque côté des marches. Des bureaux chauffés offrent aux espèces des bâtiments tièdes les mêmes conditions qu’un immeuble d’habitation. Et des plates-bandes au ras d’une façade fournissent aux fourmis de jardin un point de départ tout trouvé.',
        photo: photoVille('l-hay-les-roses', 'hotel-de-ville.jpg', 'Perron de pierre, façade vitrée et parement orangé de la mairie de L’Haÿ-les-Roses', 'Mairie et **hôtel de ville** : parterres au pied des murs et locaux chauffés, deux situations que les fourmis savent exploiter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2022-05-20_-_1.jpg'),
      },
      {
        nom: 'Square du Centenaire : murets de pierre et gazon',
        texte: 'Une allée goudronnée traverse un gazon roussi par l’été, bordé de haies basses et de **murets de pierre** ; de grands arbres ferment la perspective. Ce petit square résume ce que les fourmis aiment en ville : une terre peu dérangée et des pierres posées où la chaleur s’accumule. Tetramorium comme Lasius niger peuvent y prospérer. Selon l’université du Kentucky, ces colonies aèrent le sol et participent à la dégradation des débris ; on ne les combat que si elles entrent dans un logement ou y causent des dégâts.',
        photo: photoVille('l-hay-les-roses', 'square-du-centenaire.jpg', 'Une allée, une pelouse, des murets de pierre et des haies basses sous les arbres au square du Centenaire à L’Haÿ-les-Roses', 'Le **square du Centenaire** : murets chauds et gazon peu foulé, un habitat de choix pour les fourmis, qui y rendent service.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Centenaire_Hay_Roses_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2022-05-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'L’Haÿ-les-Roses : quatre portraits de fourmis pour orienter le traitement',
    intro: 'Teinte, longueur, trajet : trois indices suffisent en général. Un cliché net de l’insecte flanqué d’une pièce, pris là où la colonne passe, nous permet de savoir si le nid est dans la terre, dans les murs d’un immeuble chauffé ou dans une boiserie fragilisée.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Chez cette espèce noir brunâtre, l’ouvrière fait **3 à 5 mm** et la société atteint **5 000 à 15 000** individus au fil des saisons. Sa reine vit une vingtaine d’années, et le record établi en élevage s’élève à **28 ans et 8 mois**. Nid sous une pierre, dans un pot ou dans la terre d’un massif, colonnes régulières vers le sucre : c’est la fourmi qu’on attend dans le quart des logements que forment les maisons individuelles.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à L’Haÿ-les-Roses, elle peut partir d’un massif de rosiers pour gagner une cuisine.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Minuscule et jaunâtre (**1,5 à 2,5 mm**), elle ne met jamais une patte dehors. Son univers, ce sont les **bâtiments chauffés** sans interruption (immeubles, hôpitaux, résidences), dont elle emprunte doublages, gaines et colonnes d’eau. Une ville dont plus de sept logements sur dix sont des appartements, et dont une partie est desservie par un réseau de chaleur, offre ce type de bâtiment ; sa présence, elle, se confirme sur photo, au cas par cas.',
        photo: { ...PH_PHARAON, legende: 'Pharaon, la fourmi des murs tièdes : une file jaune pâle en étage trahit une colonie logée dans l’immeuble lui-même.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'On ne peut pas la rater : **7 à 15 mm** pour l’ouvrière, autour de **19 mm** pour la reine. Elle évide le bois pour y loger, et uniquement un **bois humide ou altéré** ; elle ne s’en nourrit pas. Ses vols nuptiaux se concentrent en **mai-juin** et s’étirent parfois jusqu’en août. Un dépôt de sciure fine sous une boiserie, un dormant ou une marche d’escalier est le signe à photographier.',
        photo: { ...PH_CAMPONOTUS, legende: 'Camponotus, dite **charpentière** : sous une vieille toiture du village, elle signalerait un bois mouillé.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Petite, brun très sombre, elle s’établit dans les **pelouses**, sous les **dalles** et parmi les **pavés**, où l’on repère ses déblais de sable en minuscules cônes. Au square ou au jardin, elle ne fait aucun dégât. Le jour où une colonie installée sous une terrasse découvre la fente d’un seuil, elle devient l’affaire de la maison.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, petite **fourmi des gazons** : terrasses dallées et murets de square lui suffisent, et personne ne la remarque.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à L’Haÿ-les-Roses : vallée, plateau, résidences et réseau de chaleur',
    paras: [
      'L’histoire de la Bièvre à L’Haÿ est celle d’une rivière cachée. Wikipédia indique qu’en 2019 elle reste enterrée sur une centaine de mètres au nord du parc des Prés de la Bièvre, sous des jardins privés puis sous l’avenue Victor-Hugo ; plus en aval, dans le parc de la Bièvre, l’ancien bras vif qui alimentait un moulin court toujours sous terre, mais un dallage en dessine le tracé jusqu’à l’avenue Larroumès, près de l’ancien moulin devenu centre municipal d’accueil. Une rivière souterraine n’envoie pas de fourmis dans les caves ; ce sont les boiseries qui restent humides, dans les maisons du fond de vallée comme ailleurs, qui comptent pour la charpentière.',
      'En 2021, l’encyclopédie relève **71,7 %** d’appartements, **25,6 %** de maisons et 91,7 % de résidences principales ; au moins un quart des résidences principales sont des logements sociaux, conformément à la loi SRU, et la commune compte en 2024 cinq quartiers prioritaires de la politique de la ville, parmi lesquels les Jardins Parisiens et la Vallée-aux-Renards. Dans les grandes résidences, une colonie de bâtiment se traite avec le bailleur, logement après logement ; dans une maison, la fourmi noire du jardin se règle porte par porte.',
      'Un réseau de chaleur géothermique commun à trois villes (L’Haÿ, Chevilly-Larue, Villejuif) fonctionne depuis 1985, alimenté par une eau puisée très profond dans l’aquifère du Dogger ; en 2017, une centrale photovoltaïque a été posée sur le réservoir de l’usine d’eau potable. Le mode de chauffage ne change rien pour les fourmis ; ce qui compte, c’est qu’un immeuble reste tiède tout l’hiver. Dans ces conditions, une espèce de bâtiment chauffé garde le même rythme de janvier à décembre, alors que les colonies du dehors marquent une longue pause.',
      'Côté météo, la typologie de Météo-France retient un **océanique altéré** : froid l’hiver, peu arrosé, notamment au printemps. Les fourmilières de plein air se réveillent avec les premières douceurs, et les vols d’ailés du printemps et de l’été correspondent à l’essaimage, quand reines et mâles partent fonder de nouvelles colonies. Un essaim au-dessus de la roseraie ne vous regarde pas ; des ailés surgis jour après jour d’une plinthe, davantage (voir [nos explications sur les fourmis volantes](/blog/fourmis-volantes-maison)). L’université de Californie conseille enfin de tenir végétation et paillage à distance des murs.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à L’Haÿ-les-Roses (94240) : du premier cliché à la visite de contrôle',
    etapes: [
      { t: 'Le cliché qui oriente tout', x: 'Un gros plan de l’insecte (une pièce à côté donne l’échelle), puis une vue de sa colonne, transmis par WhatsApp ; le **07 68 07 72 19** reste ouvert si vous préférez parler. L’espèce s’identifie en général ainsi, et le tarif tombe avant tout trajet : plancher de **120 € TTC** en appartement, devis gracieux pour maison avec jardin, boutique, école ou résidence ([tous les tarifs](/tarifs/fourmis)).' },
      { t: 'Remonter jusqu’à la brèche', x: 'Sur place, le technicien prend la colonne à contresens : bas de porte-fenêtre, joint de faïence, passage de vidange, gaine de radiateur, tableau électrique, appui de fenêtre. Au jardin, il déplace pots et dalles, observe le pied des murs et les massifs jusqu’à trouver la fourmilière.' },
      { t: 'Le gel, transporté par les ouvrières', x: 'Notre **gel appât professionnel**, sélectionné d’après la fourmi reconnue, jalonne son itinéraire en gouttelettes. Les ouvrières le prélèvent et le rapportent ; partagé dans la fourmilière, il finit par toucher la reine, ce qui conduit à l’élimination de la colonie. Lorsque le nid est atteignable, au jardin ou dans une boiserie, il fait l’objet d’un traitement ciblé supplémentaire. Le technicien est certifié **Certibiocide**.' },
      { t: 'Fermer les accès et vérifier', x: 'Les entrées découvertes sont colmatées, ou vous sont indiquées si la réparation vous revient. En général, l’activité baisse sous **48 h** ; l’extinction du nid réclame parfois des semaines. Nous repassons contrôler (second passage si besoin) ; l’engagement couvre **un an**. Un justificatif écrit peut être établi à l’intention d’un propriétaire, d’une copropriété ou d’un inspecteur sanitaire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à L’Haÿ-les-Roses (94240) : rosiers, résidences, vieux bois, boutique et Bièvre',
    cas: [
      { t: 'Une colonne venue d’un massif de rosiers', x: 'Au pied d’une maison, un massif paillé touche la façade ; les fourmis noires montent le long du mur et entrent par la porte de la cuisine. Gel sur leur trajet, joint de seuil repris, et conseil de dégager une bande de terre nue entre le paillage et le mur.' },
      { t: 'Une piste jaune pâle dans une résidence chauffée', x: 'Les fourmis apparaissent près de l’évier, puis chez le voisin du dessous. Ce portrait colle à la pharaon : traitement au gel exclusivement, et un courrier type pour le bailleur, car tous les appartements touchés doivent être traités dans un même temps.' },
      { t: 'De la sciure sous un linteau, rue des Tournelles ou ailleurs dans le vieux village', x: 'Une maison ancienne, un tas de copeaux sous une fenêtre, de grandes fourmis noires : une charpentière s’est logée dans un bois qui prend l’eau. Ses galeries sont traitées, puis nous cherchons l’infiltration à corriger, faute de quoi le bois attirerait une autre colonie.' },
      { t: 'Une invasion dans une boutique alimentaire', x: 'Une colonne longe la vitrine réfrigérée jusqu’à la réserve. Venue à l’aube ou rideau tiré le soir, appâts loin des produits, véhicule banalisé à la demande, attestation pour le dossier d’hygiène exigé par le règlement (CE) 852/2004.' },
      { t: 'Des fourmis dans un pavillon au-dessus de la Bièvre enterrée', x: 'Un jardin sous lequel coule encore la rivière, une file qui passe sous la baie du séjour. La rivière n’y est pour rien : la colonie vit dans la pelouse et a trouvé une fente. Gel, colmatage, et contrôle des boiseries basses pour écarter la charpentière.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à L’Haÿ-les-Roses : la facture revient-elle au locataire, au bailleur ou au syndic ?',
    paras: [
      'Locataire ? Service-public.fr, s’appuyant sur la loi de 1989 relative aux rapports locatifs (article 6), rappelle qu’un logement **décent** ne doit héberger ni nuisibles ni parasites. Une colonie installée avant votre arrivée, ou nourrie par un défaut du logement (menuiserie qui pourrit, joint ouvert sur l’extérieur), doit donc être prise en charge par le bailleur. Envoyez-lui un courrier daté avec photos.',
      'Apparue après l’emménagement et confinée chez vous, l’invasion vous incombe en principe. Dans les grandes résidences, dès que plusieurs foyers sont touchés ou que la colonne émerge d’un couloir commun, c’est au **bailleur** ou au **syndic** de mandater un traitement global ; la désinsectisation des espaces communs peut ensuite entrer dans les charges récupérables.',
      'Le propriétaire d’une maison règle sa prestation, et un commerce alimentaire doit justifier de sa maîtrise des nuisibles. Nos attestations décrivent l’espèce rencontrée, les pièces traitées et les accès colmatés. À lire aussi : [location, copropriété : qui paie contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel montant prévoir pour des fourmis dans un appartement haÿssien ?', a: 'À partir de **120 € TTC**. Maison et jardin, boutique, école, copropriété : vos photos nous suffisent pour bâtir un devis offert ([les tarifs](/tarifs/fourmis)).' },
    { q: 'Je cultive des rosiers au pied de ma maison : attirent-ils les fourmis à l’intérieur ?', a: 'Le massif en lui-même ne pose pas de problème, et les fourmis qui y nichent travaillent la terre. Le risque vient d’un paillage ou de branches qui touchent la façade : elles servent de chemin vers une fenêtre basse. Laissez une bande dégagée au pied du mur ; si une colonne entre malgré tout, nous assurons le traitement de son trajet.' },
    { q: 'La Bièvre coule encore sous mon jardin : explique-t-elle mes fourmis ?', a: 'Non, une rivière souterraine n’envoie pas de fourmis. La colonie vit dans votre pelouse ou sous une dalle, comme dans n’importe quel jardin, et entre par une fente. En revanche, si un plancher bas ou une boiserie reste humide, vérifiez l’absence de sciure : c’est ce que recherche la charpentière.' },
    { q: 'Dans ma résidence, au Jardin Parisien, tout l’escalier a des fourmis : que faire ?', a: 'Si ce sont de minuscules fourmis jaune pâle, pensez à la pharaon, qui voyage dans les gaines d’un bâtiment chauffé. Écrivez au bailleur, à plusieurs si possible, appartements et dates à l’appui : seul un traitement simultané de chaque foyer touché, suivi des couloirs et locaux communs, atteint le nid.' },
    { q: 'Notre immeuble est chauffé par le réseau de géothermie : la chaleur favorise-t-elle les fourmis ?', a: 'La source de chaleur n’a aucune importance ; c’est la température stable toute l’année qui permet à une espèce de bâtiment chauffé, comme la pharaon, de rester active en hiver. Des fourmis en décembre dans une cuisine d’immeuble ne viennent sans doute pas du dehors : une photo nous aide à confirmer l’espèce.' },
    { q: 'Riverain des talus de la Bièvre rouverte, dois-je craindre leurs fourmis ?', a: 'Ils abritent des fourmilières, comme tout talus herbeux, et c’est très bien ainsi. Ces colonies ne gagnent un logement que si elles trouvent un passage : seuil fendu, soupirail, jardinière plaquée contre le mur. Nous agissons sur votre bâtiment et sur ce passage, jamais dans le parc.' },
    { q: 'Ma maison jumelée ancienne a un plancher en bois : risque-t-il d’héberger une charpentière ?', a: 'Uniquement s’il a souffert de l’eau : poutre sous une fuite, lame posée sur un sol qui transpire, dormant pourri. Repérez la sciure fine et les fourmis noires de plus de 7 mm, et envoyez-nous une photo. Nous traitons les galeries et vous montrons la pièce à assainir.' },
    { q: 'Des fourmis dans une école de L’Haÿ-les-Roses : qui s’en charge, et comment ?', a: 'Wikipédia cite les écoles du Centre, des Blondeaux, de la Vallée-aux-Renards et du Jardin Parisien. La décision appartient à la commune ou au gestionnaire du bâtiment. Nous intervenons hors présence des enfants (vacances, mercredi), sans aérosol, avec un gel dans des interstices inaccessibles et un compte rendu écrit.' },
    { q: 'Épicier ou boulanger, puis-je éviter de fermer pour un traitement ?', a: 'Oui : nous venons aux heures creuses (aube, soir, jour de repos), en véhicule banalisé sur demande. Le gel reste à l’écart de la marchandise et un justificatif écrit vous est laissé ; le droit européen (règlement (CE) 852/2004) exige des commerces de bouche qu’ils tiennent les nuisibles en échec.' },
    { q: 'Les fourmis du square du Centenaire ou de la roseraie doivent-elles être éliminées ?', a: 'Non. Dans un espace vert, elles brassent la terre et accélèrent la décomposition des feuilles, souligne l’université du Kentucky, et la commune ou le département gère ces lieux. Notre intervention commence là où une colonne pénètre dans un logement.' },
    { q: 'Pourquoi un aérosol ne vient-il pas à bout d’une colonie ?', a: 'Il tue les ouvrières qu’il atteint, pas le nid, qui reste hors de portée (université de Californie). Les fumigènes ne touchent pas davantage les insectes cachés (université du Kentucky). Et le produit répandu sur la piste éloigne ensuite les fourmis du gel.' },
    { q: 'Sous quel délai l’appât donne-t-il des résultats ?', a: 'Moins de fourmis en général dès **48 h** ; un vrai creux vers le cinquième ou le dixième jour selon l’université de Californie ; la fin du nid parfois au bout de semaines. Une foule autour du gel les premiers temps prouve qu’il est apprécié.' },
    { q: 'Le gel est posé : quelles erreurs ne pas commettre ?', a: 'Retirer les gouttes, laver la piste ou pulvériser quoi que ce soit. Enfermez sucre, miel, biscuits et croquettes : la colonie doit trouver le gel plus facilement que toute autre nourriture.' },
    { q: 'Le gel est-il un problème avec un bébé ou un animal de compagnie ?', a: 'Il est posé en quantité minime, dans des fentes, sous les appareils ou derrière les meubles, hors d’atteinte. Prévenez-nous si un bébé, un chien ou un chat partage le logement : nous choisissons les emplacements en conséquence et vous les indiquons.' },
    { q: 'Ces petites bêtes sous l’évier sont-elles des fourmis ou des blattes ?', a: 'Taille fine, antennes en coude, déplacement en file : fourmi. Corps compact d’un seul bloc, fuite éclair dans l’obscurité : blatte, et dans ce cas direction [notre page cafards de L’Haÿ](/cafards/l-hay-les-roses).' },
    { q: 'Et si les fourmis reviennent dans quelques mois ?', a: 'La garantie d’**un an** joue si l’espèce traitée reparaît dans les pièces visitées : nous revenons constater et compléter. Prévenez-nous dès les premières ouvrières, sans pulvériser en attendant.' },
    { q: 'Dimanche, 21 h, une crèche envahie : peut-on vous joindre en urgence ?', a: 'Oui, notre planning couvre les sept jours de la semaine et les soirées. Crèche, chambre de nourrisson, cuisine de restaurant sont servies d’abord. Laissez un message WhatsApp illustré ou composez le **07 68 07 72 19**.' },
    { q: 'J’ai trouvé leur fissure : je la rebouche ce soir ?', a: 'Patience : une fourmilière privée d’un accès s’en creuse un autre, parfois introuvable. Le gel doit d’abord être emporté ; viendra ensuite le calfeutrement des seuils, des menuiseries et des percements techniques, étape que l’université du Kentucky place après le repérage de la piste.' },
    { q: 'Vous déplacez-vous aussi chez les voisins de L’Haÿ ?', a: 'Oui, notamment à [Fresnes](/fourmis/fresnes), d’où arrive la Bièvre avant de traverser L’Haÿ, et à [Cachan](/fourmis/cachan), vers laquelle la rivière poursuit sa route en aval de l’ancien moulin. Côté ouest, la commune touche les Hauts-de-Seine.' },
    { q: 'Quelle est la démarche pour un devis haÿssien ?', a: 'Deux images par WhatsApp (l’insecte, son parcours) ou un appel au **07 68 07 72 19**. Retour rapide : nom probable de l’espèce, ampleur supposée de la colonie, montant écrit, offert, que vous restez libre de refuser.' },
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
      titre: 'Se débarrasser des fourmis à L’Haÿ-les-Roses (94240) : sept choses à savoir',
      points: [
        '**Combien** : plancher de 120 € TTC en appartement ; maison, boutique, école ou résidence chiffrées gratuitement ([tarifs](/tarifs/fourmis)).',
        '**Quelle fourmi** : celle des massifs, la pharaon des immeubles tièdes, la charpentière des boiseries mouillées ou la minuscule des dallages.',
        '**Par où** : la brèche se cherche avant tout traitement.',
        '**Comment** : un gel que les porteuses livrent à la reine, chemin obligé vers l’élimination de la colonie.',
        '**Ce qu’on évite** : bombes et fumigènes, qui laissent le nid indemne et dégoûtent les fourmis de l’appât.',
        '**Après** : douze mois de garantie et un justificatif écrit si vous le souhaitez.',
        '**Quand** : du lundi au dimanche, soirées incluses, avec une équipe basée à Saint-Maurice.',
      ],
    },
    barometre: 'Mensurations des ouvrières, longévité des reines, vitesse d’action des gels : tout ce que nous chiffrons ici renvoie à l’encyclopédie ou à des fiches universitaires énumérées en bas de page. Envie de comprendre comment naît et grandit une fourmilière ? Lisez [notre article sur la vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Un insecte que vous n’arrivez pas à nommer ? Notre [outil de reconnaissance](/identifier-nuisible) et [nos fiches espèces](/fourmis) vous aident ; la démarche complète figure sur [la page traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Nos méthodes contre les fourmis à L’Haÿ-les-Roses',
      intro: 'Une colonne sortie d’un rosier, une pharaon cachée dans la gaine d’une résidence, une charpentière nichée dans un linteau du vieux village : trois problèmes, trois manières de faire.',
      items: [
        { t: 'Le bon menu pour la fourmilière', x: 'Sucré pour telle espèce, protéiné pour telle autre, et des besoins qui changent avec la saison : la colonie ne mange pas n’importe quoi. Nous accordons le gel à ses besoins du moment, puis le semons en points si fins qu’ils passent de mandibule en mandibule jusqu’à la reine.' },
        { t: 'L’action directe sur la colonie', x: 'Logée sous une dalle, dans une jardinière ou dans le bois, une fourmilière localisée reçoit en plus un traitement ciblé, appliqué par un technicien **Certibiocide**. Chez la charpentière, ce sont ses galeries qu’on vise.' },
        { t: 'Le bouchage des entrées', x: 'Bas de porte, menuiseries, percements de câbles et de canalisations : une fois la file suivie jusqu’au bout, ces passages sont refermés, conformément à la méthode de l’université du Kentucky.' },
        { t: 'L’assèchement et le recul du végétal', x: 'Nous vous montrons la gouttière qui déborde, la fuite sous l’évier, le massif qui touche le crépi. L’université de Californie insiste : un bois sec et un pied de façade nu réduisent les intrusions.' },
        { t: 'Nos interdits', x: 'Aucun insecticide sur la piste tant que le gel est consommé, aucun fumigène : on voit des cadavres, mais la reine continue de pondre.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à L’Haÿ-les-Roses : six raisons de nous confier le problème',
      items: [
        { t: 'Transparence', x: 'Un appartement démarre à 120 € TTC ; ailleurs, un devis offert, rédigé sur photo, précède toute visite.' },
        { t: 'Diagnostic', x: 'Nommer la fourmi d’abord : c’est elle qui dicte l’appât, et un mauvais choix reste intact sur la piste.' },
        { t: 'Efficacité', x: 'Nous visons la pondeuse et son couvain, pas seulement la file qui traverse la cuisine.' },
        { t: 'Sécurité', x: 'Techniciens Certibiocide, gels professionnels autorisés, glissés en très petite quantité là où ni enfant ni animal ne fouille.' },
        { t: 'Conseil', x: 'Notre société de désinsectisation vous indique joints, seuils, paillis ou boiseries à corriger pour éviter une rechute.' },
        { t: 'Suivi', x: 'Nous revenons vérifier, que vous habitiez les Blondeaux, le Centre ou le Petit Robinson.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite à L’Haÿ-les-Roses : bonnes pratiques et erreurs courantes',
      faire: [
        'Enfermer dans des bocaux **sucre, confitures, gâteaux et céréales**.',
        'Retirer l’écuelle de **pâtée ou de croquettes** dès que l’animal a fini.',
        'Suivre des yeux la **colonne** jusqu’au point où elle s’évanouit.',
        'Prendre un **cliché rapproché** d’une fourmi, une pièce posée à côté.',
        'Prendre note de toute **sciure** et de tout **ailé**.',
      ],
      eviter: [
        'Asperger les ouvrières d’une **bombe** insecticide.',
        'Faire fonctionner un **fumigène**.',
        'Récurer le trajet avec du **vinaigre** ou de l’eau de Javel juste avant notre passage.',
        'Semer des **boîtes-pièges** du commerce dans chaque pièce.',
        'Reboucher la **fente** d’arrivée avant que nous l’ayons vue.',
      ],
      note: 'L’évier attire toutes les fourmis de la maison ? Notre guide [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) rassemble les réflexes utiles.',
    },
    tarifsIntro: 'À L’Haÿ-les-Roses, trois éléments fixent le prix d’un traitement anti-fourmis : l’espèce, la surface du logement et les abords à inclure (jardin, terrasse, communs). Vos photos suffisent à l’établir, sans visite préalable.',
    garantie: {
      titre: 'Retour des fourmis à L’Haÿ-les-Roses : notre garantie d’un an',
      paras: [
        'Si des fourmis se remontrent, la cause est en général identifiable : colonie voisine qui a percé ailleurs (massif, maison mitoyenne, gaine), poutre toujours humide qui rappelle une charpentière, ou coup de bombe donné trop tôt, avant que les porteuses aient livré le gel.',
        'Pendant **un an**, le retour de la même espèce dans les pièces traitées déclenche une nouvelle visite : constat, puis reprise du traitement. Lorsque la colonie descend des parties communes ou monte de chez un voisin, le compte rendu remis lors de notre passage étaye votre demande auprès du bailleur ou du syndic.',
      ],
    },
    pros: {
      titre: 'Bailleurs, écoles, commerces de L’Haÿ-les-Roses : organiser la lutte contre les fourmis',
      intro: 'Résidences, équipements publics, boutiques : chaque lieu a ses contraintes. Chaque traitement professionnel se conclut par un rapport.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Visite de chaque appartement signalé, puis des circulations et locaux techniques : contre une pharaon des gaines, rien de partiel ne tient.' },
        { t: 'Boutiques de bouche', x: 'Venue en dehors des heures d’accueil, gel tenu loin de la marchandise, document à produire lors d’une inspection au titre du règlement (CE) 852/2004.' },
        { t: 'Écoles, crèches', x: 'Créneau sans enfants (congés, mercredi), points de pose inatteignables, rapport adressé à la direction ou à la mairie.' },
        { t: 'Bureaux et équipements publics', x: 'Locaux tièdes à longueur d’année, tisaneries : identification de l’espèce, pose discrète en dehors de l’accueil du public.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement des fourmis à L’Haÿ-les-Roses : tenir les fourmis dehors',
      items: [
        { t: 'Étanchéité', x: 'Joint de seuil fendu repris, pourtour des tuyaux comblé, plinthe recollée : ce sont des portes en moins.' },
        { t: 'Une bande nue', x: 'Entre le crépi et les massifs, paillis ou pots, gardez une lisière de terre ou de gravier : la rampe disparaît.' },
        { t: 'Le bois au sec', x: 'Gouttière réparée, salle d’eau ventilée, planche pourrie remplacée : la charpentière ne trouve plus de logis.' },
        { t: 'Pas de festin', x: 'Plan de travail essuyé, fruits sous cloche, sac-poubelle sorti le soir.' },
        { t: 'Le rendez-vous d’avril', x: 'Aux premières douceurs, un regard sur les bas de portes et les rebords de fenêtres.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à L’Haÿ-les-Roses (94240) : quand il faut un technicien sans attendre',
      paras: [
        'Restaurant envahi la veille d’une inspection, chambre de bébé colonisée, essaim d’ailés jailli d’une cloison : ces **urgences** doublent le reste du planning, y compris un soir de semaine ou un dimanche.',
        'Un message WhatsApp avec photo ou un appel au **07 68 07 72 19**, et vous obtenez un tarif et un horaire de passage. Notre **exterminateur** part de Saint-Maurice avec de quoi traiter chacune des quatre fourmis décrites sur cette page.',
      ],
    },
    mairieNote: 'À L’Haÿ-les-Roses, une colonie qui émerge des couloirs, caves ou gaines d’un immeuble se signale en premier, par écrit, au bailleur ou au syndic. Si rien ne se passe et que l’hygiène de la résidence se dégrade, la mairie peut être saisie.',
  },
}

export default fiche
