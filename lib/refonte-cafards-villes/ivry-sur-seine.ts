// Cafards à Ivry-sur-Seine (94200), page refondue le 18/12/2026 sur le modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94041) et dossier maquettes/outils/derat-blocs/dossiers/ivry-sur-seine.txt.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94041', 'Ivry-sur-Seine')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Immeubles en étoile du centre-ville, briques des HBM d’Ivry-Port, résidences neuves d’Ivry Confluences, caves du plateau creusé de carrières : à Ivry-sur-Seine, chaque immeuble cache les blattes à sa façon. Nous nommons l’espèce, remontons jusqu’au nid, et seulement ensuite posons gel, insecticide ou vapeur.',
  societe: {
    titre: 'Société de désinsectisation à Ivry-sur-Seine (94200) : une ville dense entre Seine et périphérique',
    paras: [
      'Ivry-sur-Seine réunit **65 064 habitants** sur **6,11 km²** (Insee), soit environ **10 600 habitants au km²**. D’après Wikipédia, **87,9 % des logements** de la commune sont des appartements et à peine 6,4 % des maisons. Pour un cafard, cette ville serrée entre la **Seine** et le **boulevard périphérique** est un terrain idéal : des cuisines collées les unes aux autres, chauffées l’hiver, reliées par les mêmes descentes d’eaux usées.',
      'Dans les appartements ivryens, la première suspecte est la **blatte germanique**, un petit insecte brun clair qui ne sort jamais des bâtiments. Près des quais, dans les caves des immeubles anciens et des maisons du plateau, on rencontre aussi la **blatte orientale**, plus grosse et presque noire, qui vit dans l’humidité des sous-sols et des canalisations. Notre **société de désinsectisation** commence toujours par nommer l’espèce, car le traitement de l’une ne convient pas à l’autre.',
      'Nos techniciens partent de **Saint-Maurice**, à quelques kilomètres, de l’autre côté de la Seine : Ivry fait partie de nos trajets de tous les jours, en soirée et le week-end compris. Sur la commune, nos équipes s’occupent également des rats, des punaises, des souris et des puces : [dératisation à Ivry-sur-Seine](/deratisation/ivry-sur-seine), [punaises de lit à Ivry-sur-Seine](/punaises-de-lit/ivry-sur-seine), [souris à Ivry-sur-Seine](/souris/ivry-sur-seine), [puces à Ivry-sur-Seine](/puces/ivry-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '10 600 hab/km²', texte: 'à Ivry-sur-Seine (65 064 habitants pour 6,11 km²) : des cuisines empilées et mitoyennes, où une colonie de blattes passe facilement d’un foyer au suivant.', source: GEO },
    { valeur: '87,9 %', texte: 'des logements ivryens sont des appartements (Wikipédia, recensement 2019) : la blatte germanique, insecte d’intérieur, y trouve chaleur et eau toute l’année.', source: wiki('Ivry-sur-Seine', 'habitat et logement') },
    { valeur: 'Une vingtaine', texte: 'd’arrêtés d’insalubrité pris chaque année par les services municipaux, selon Wikipédia. Fuites, humidité et recoins mal entretenus sont exactement ce que recherchent les cafards.', source: wiki('Ivry-sur-Seine', 'habitat et logement') },
    { valeur: '18 à 50 œufs', texte: 'peuvent sortir d’un seul étui de blatte germanique (une trentaine en moyenne). Une capsule oubliée derrière un meuble suffit à relancer l’infestation après un traitement mal suivi.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Ivry-sur-Seine : nos repères, du centre brutaliste aux quais',
    intro: 'Ivry se découpe en six quartiers : **Centre-ville**, **Ivry-Port**, **Louis-Bertrand-Mirabeau-Sémard**, **Marat-Parmentier**, **Monmousseau-Vérollot** et **Petit-Ivry**. Entre les terrasses du centre, les briques d’Ivry-Port, les caves du plateau et les sentiers bordés de pavillons, les blattes ne se cachent pas au même endroit. Voici ce que nous contrôlons en arrivant dans chaque secteur.',
    zones: [
      {
        nom: 'Le Centre-ville et les immeubles en étoile',
        texte: 'Le cœur d’Ivry a été rebâti dans les années 1970 par les architectes Jean Renaudie et Renée Gailhoustet : immeubles anguleux, **terrasses plantées**, **coursives**, parkings et **locaux techniques** partagés, autour de la mairie et du centre commercial **Jeanne-Hachette**. Ici, les appartements ne se ressemblent pas, et chaque angle de cuisine demande un coup de lampe. Nous suivons les arrivées d’eau de la cuisine et de la salle de bains jusqu’aux gaines communes, pour savoir si les blattes naissent chez vous ou arrivent d’à côté.',
        photo: photoVille('ivry-sur-seine', 'centre-ville-renaudie.jpg', 'L’hôtel de ville d’Ivry-sur-Seine et les immeubles anguleux du centre-ville', 'Le **centre-ville** d’Ivry : dans ces immeubles aux formes irrégulières, chaque logement a ses propres cachettes à blattes, reliées par les gaines communes.', 'H4stings', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_d%27Ivry_et_centre_ville.jpg'),
      },
      {
        nom: 'Ivry-Port, ses HBM de brique et Ivry Confluences',
        texte: 'Entre les voies ferrées et la Seine, l’ancien quartier industriel d’**Ivry-Port** mêle des immeubles de brique anciens, comme les **habitations à bon marché de l’Insurrection**, et les résidences neuves du projet **Ivry Confluences**, lancé en 2008. Dans le bâti ancien, les colonnes d’évacuation et les caves favorisent les deux espèces de blattes. Dans le neuf, les cafards voyagent avec les **cartons de déménagement** et l’électroménager : un logement livré propre peut être colonisé en quelques semaines.',
        photo: photoVille('ivry-sur-seine', 'hbm-insurrection.jpg', 'Deux immeubles de brique encadrant la grille d’entrée des habitations à bon marché de l’Insurrection à Ivry-sur-Seine', 'Les **HBM de l’Insurrection**, à Ivry-Port : dans les immeubles anciens, caves et colonnes d’eaux usées offrent abri et humidité aux cafards.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Habitations_Bon_March%C3%A9_Insurrection_-_Ivry-sur-Seine_(FR94)_-_2021-01-17_-_9.jpg'),
      },
      {
        nom: 'Le plateau, le fort et les anciennes carrières',
        texte: 'Au sud, vers le **fort d’Ivry**, et à l’ouest vers Villejuif et le Kremlin-Bicêtre, la ville monte sur le plateau. Son sous-sol a été creusé de **carrières de calcaire grossier**, exploitées jusqu’au début du XXe siècle, et nous demandons toujours si le petit immeuble ou la maison possède une **cave profonde**. Fraîche et humide, elle convient à la **blatte orientale**. Nous inspectons les soupiraux, les regards et les traversées de tuyaux, puis nous intervenons au sous-sol et dans la salle de bains du rez-de-chaussée.',
        photo: photoVille('ivry-sur-seine', 'fort-d-ivry.jpg', 'Les talus, les pelouses et les bâtiments du fort d’Ivry', 'Le **fort d’Ivry**, sur le plateau : dans ce secteur d’anciennes carrières, nous descendons à la cave pour y chercher la blatte orientale.', 'Formaloi', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_d%27Ivry.jpg'),
      },
      {
        nom: 'Les sentiers et les pavillons',
        texte: 'Ivry garde des **sentiers** étroits, bordés de vieux murs et de maisons, à l’écart des grands ensembles. Dans une maison, le problème vient rarement du voisin du dessus : il monte plutôt du **sous-sol**, d’un siphon de buanderie qui a séché ou d’un regard mal fermé. La **blatte germanique** peut aussi s’installer dans la cuisine si elle est arrivée avec des courses ou un meuble. Le traitement vise la pièce où l’eau et la nourriture se rencontrent, puis les accès par le bas.',
        photo: photoVille('ivry-sur-seine', 'sentier-des-herbeuses.jpg', 'Le sentier pavé des Herbeuses bordé de murs et de pavillons à Ivry-sur-Seine', 'Le **sentier des Herbeuses** : dans les pavillons, nous contrôlons d’abord les sous-sols et les siphons peu utilisés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Herbeuses_-_Ivry-sur-Seine_(FR94)_-_2021-03-09_-_1.jpg'),
      },
      {
        nom: 'L’hôpital Charles-Foix et les cuisines collectives',
        texte: 'Foyers, écoles, cantines, hôpital : Ivry compte de grands sites où l’on cuisine et l’on lave chaque jour en quantité, comme l’**hôpital Charles-Foix**. Une cuisine collective garde chaleur et humidité jour et nuit, avec des moteurs, des plonges et des chariots où les blattes se glissent. Pour les foyers, les Ehpad et les restaurants collectifs, nous proposons un **plan de lutte** écrit, des passages en dehors des heures de service, un registre tenu à jour et un justificatif remis aux services de contrôle.',
        photo: photoVille('ivry-sur-seine', 'hopital-charles-foix.jpg', 'La grande cour et la chapelle de l’hôpital Charles-Foix à Ivry-sur-Seine', 'L’**hôpital Charles-Foix** : un repère du quartier. Dans les immeubles voisins, nous contrôlons d’abord la cuisine et ses gaines.', 'Poulpy', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4pital_Charles-Foix,_Ivry-sur-Seine_-_Main_Courtyard.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à Ivry-sur-Seine ? Comparez avec ces 4 photos',
    intro: 'Le petit insecte brun qui court sur le plan de travail d’un appartement du centre et le gros insecte sombre qui sort d’un siphon de cave à Ivry-Port ne sont pas la même bête, et ne se traitent pas de la même manière. Mettez votre insecte à côté de ces quatre images ; en cas de doute, une photo par WhatsApp et nous vous disons de quelle blatte il s’agit.',
    items: [
      {
        nom: 'La blatte germanique, petite et brun clair',
        texte: 'Pas plus de **13 à 16 mm**, une robe brun clair et, juste derrière la tête, **deux traits sombres** parallèles. Cet insecte n’existe chez nous qu’à l’abri des murs, collé à une source de chaleur et d’humidité : sous l’évier, derrière le réfrigérateur, dans le moteur du lave-vaisselle ou la carcasse du micro-ondes. C’est l’espèce que nous cherchons en priorité dans les immeubles d’Ivry, et celle pour laquelle le **gel appât** donne les meilleurs résultats.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte, l’espèce la plus courante dans les appartements d’Ivry.' },
      },
      {
        nom: 'La blatte orientale, grosse et presque noire',
        texte: 'Bien plus massive (**18 à 29 mm**), d’un brun très foncé tirant sur le noir, luisante, elle avance sans se presser et reste au sol : elle ne vole pas. Son domaine, ce sont les **caves**, les égouts et les conduites ; elle gagne les pièces habitées quand un siphon n’a plus d’eau ou qu’un tuyau traverse un mur mal rebouché. À Ivry, on la croise surtout au rez-de-chaussée des immeubles anciens, près des quais et dans les maisons à cave du plateau ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : adultes noirs et jeunes plus rougeâtres, celles qui montent des sous-sols.' },
      },
      {
        nom: 'L’oothèque, l’étui qui protège les œufs',
        texte: 'Imaginez un grain de riz brun, un peu bombé et strié : chez la blatte germanique, cet étui fait **environ 6 mm** et contient **18 à 50 œufs**. La mère le transporte fixé à l’arrière de son corps presque jusqu’à l’éclosion, si bien que les produits l’atteignent mal. En trouver une vide dans un tiroir, c’est savoir que la colonie se reproduit déjà chez vous ([œufs de cafards : les reconnaître](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** portée par une femelle de blatte germanique : chaque capsule annonce une nouvelle génération.' },
      },
      {
        nom: 'Les jeunes blattes, minuscules et sans ailes',
        texte: 'Les nouveau-nés font **environ 3 mm**, presque noirs, privés d’ailes, et changent plusieurs fois de peau avant l’âge adulte. On peut les confondre, au premier regard, avec une fourmi ou une punaise ([insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)). Quand vous voyez des jeunes de tailles différentes, plusieurs générations vivent ensemble : la colonie est installée.',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes germaniques**, sombres et sans ailes, longues de quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'Ivry-sur-Seine au quotidien : la Seine, les chantiers et les logements anciens',
    paras: [
      'La **Seine** borde Ivry à l’est et au nord, jusqu’à sa confluence avec la Marne. La ville a été durement touchée par la crue de **1910**, puis de nouveau en **1956**. Les rues proches du fleuve sont basses, et l’humidité de leurs caves se vérifie avant tout traitement. La blatte orientale aime justement les sous-sols frais et mouillés : dans ce secteur, un gros cafard noir au pied d’un évier de rez-de-chaussée nous fait regarder du côté des canalisations avant la cuisine.',
      'Depuis 2008, **Ivry Confluences** transforme environ un cinquième de la ville autour de la place Gambetta, avec démolitions et constructions. Les chantiers délogent surtout les rongeurs ; la blatte germanique, elle, ne vit pas dehors. Ce qui la fait voyager, ce sont les **déménagements** qui accompagnent ces nouveaux immeubles : cartons stockés dans une cave, meubles de cuisine récupérés, frigo d’occasion. Un appareil récupéré mérite un coup de lampe sur sa face arrière et son compresseur avant d’être branché.',
      'Wikipédia relève que l’habitat ivryen compte **une part importante de logements insalubres**, avec plus d’une vingtaine d’arrêtés municipaux par an. Une fuite sous un évier jamais réparée, des joints décollés, des cloisons humides : ce sont les conditions où une colonie s’installe et résiste. Dans ces cas, le traitement des blattes ne suffit pas seul ; il faut aussi signaler le problème de fond au propriétaire, et à la mairie si rien ne bouge.',
      'La ville est aussi un lieu de passage : métro 7 à **Mairie d’Ivry** et **Pierre et Marie Curie**, RER C à la **gare d’Ivry-sur-Seine**, tramways **T3a** et **T9**, sans oublier les lignes de bus. Une blatte ne prend pas le métro sur votre manteau ; elle se déplace en revanche très bien dans les **livraisons**, les **marchandises** et les colis. Pour un commerce ou une épicerie, contrôler les cartons à la réception et ne pas les stocker en réserve est le premier geste de prévention.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Ivry-sur-Seine (94200) : comment nous procédons',
    etapes: [
      { t: 'Le devis sur photo', x: 'Un cliché de l’insecte, de ses traces (de minuscules points noirs) ou d’un étui d’œufs permet à nos techniciens de dire quelle blatte vous avez et combien il y en a à peu près. Vous connaissez le prix avant notre venue : **dès 120 € TTC** pour un T1 ou un T2, sur devis au-delà ([prix d’un traitement](/tarifs/cafards)).' },
      { t: 'L’inspection des cachettes', x: 'Avec une lampe et un miroir, le technicien contrôle l’arrière de l’électroménager, le dessous de l’évier, les charnières des placards, les plinthes et le passage des conduites. Dans un immeuble ivryen, il regarde aussi la **gaine technique**, la colonne d’eaux usées et, au besoin, la cave ou le local à déchets.' },
      { t: 'Le traitement ciblé', x: 'Le **gel appât professionnel** se pose en gouttes de la taille d’une lentille, là où les blattes circulent ; elles s’en nourrissent puis regagnent leur abri. Sur une infestation forte, un technicien **Certibiocide** complète par une pulvérisation localisée d’**insecticide professionnel** rémanent, loin des surfaces alimentaires. La **vapeur sèche** traite sans produit les joints et les recoins.' },
      { t: 'Le suivi et la garantie', x: 'Une oothèque qui éclot après notre venue peut relancer la colonie : c’est pourquoi un contrôle, et si besoin un complément de traitement, sont prévus selon ce qu’indique le devis. **Garantie 1 an** sur les pièces traitées, attestation remise pour le propriétaire, le syndic ou un contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Ivry-sur-Seine (94200) : cinq situations types',
    cas: [
      { t: 'L’appartement du centre relié aux voisins', x: 'Vous avez posé des pièges, acheté une bombe, et les blattes reviennent. Dans les immeubles du centre, les colonies circulent par les **gaines** et les passages de conduites. Nous traitons votre logement, repérons les points d’entrée (sous l’évier, derrière le coffrage des tuyaux) et rédigeons un constat que vous pouvez transmettre au gestionnaire pour un traitement à l’échelle de l’immeuble.' },
      { t: 'Le rez-de-chaussée d’un immeuble ancien d’Ivry-Port', x: 'De gros cafards sombres, lents, surtout la nuit, près de la salle de bains ou d’un siphon de sol. Ce profil correspond à la **blatte orientale**, qui sort du sous-sol ou des évacuations. Nous traitons les pièces d’eau et la cave, vérifions les siphons qui sèchent et les trous autour des tuyaux ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'L’emménagement dans une résidence neuve', x: 'Un logement neuf d’Ivry Confluences, et des petites blattes brunes après quelques semaines : un carton, un meuble ou un appareil d’occasion a pu les apporter. Un traitement précoce au gel est plus simple tant que la colonie est jeune. Plus vous attendez, plus elle gagne les logements voisins par les gaines.' },
      { t: 'La cuisine d’un restaurant ou d’une épicerie', x: 'Plonge, dessous des fourneaux, moteurs de vitrine et de chambre froide : une cuisine professionnelle offre de la chaleur jour et nuit. Nos passages se calent sur vos horaires de fermeture, avec un calendrier écrit et un cahier de suivi. Un exploitant alimentaire doit, selon le règlement (CE) 852/2004, pouvoir montrer comment il tient les nuisibles à distance ([plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le logement humide ou mal entretenu', x: 'Fuite sous l’évier, moisissures, joints décollés : un appartement dégradé nourrit une colonie que le gel seul ne viendra pas éliminer durablement. Nous traitons, nous notons sur l’attestation l’état des pièces d’eau et les défauts constatés, et nous vous expliquons comment les faire réparer par le propriétaire.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Ivry-sur-Seine : locataire, propriétaire ou syndic, qui règle la facture ?',
    paras: [
      'À Ivry, être propriétaire de son logement n’est pas la règle : d’après Wikipédia, seuls **30,6 %** des habitants occupent un logement dont ils sont propriétaires. Le point de départ est l’article 6 de la loi du 6 juillet 1989, qui impose au propriétaire de louer un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Si les blattes étaient là quand vous êtes entré, ou si elles apparaissent dans les tout premiers jours, demandez au propriétaire de prendre le traitement en charge, par écrit, avec des photos datées.',
      'Une fois installé, si l’infestation reste limitée à votre logement et vient de son usage (nourriture accessible, poubelle ouverte), le traitement est en général pour vous. Si elle touche **plusieurs appartements** ou des **parties communes** (caves, local à déchets, gaines), le **bailleur** ou le **syndic** doit faire intervenir une entreprise sur tout l’immeuble. Selon service-public.fr, ce que coûte la désinsectisation des parties communes peut ensuite être refacturé aux locataires dans les **charges récupérables**.',
      'La ville compte plus de 30 % de logements sociaux : dans ces immeubles, c’est le gestionnaire qui décide de tout ce qui touche les parties communes. Le plus efficace : prévenir en même temps le gardien, le gestionnaire et les voisins de palier, puis demander un traitement par colonne. Le document que nous remettons, avec les pièces traitées et les accès repérés, donne du poids à votre demande ([nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour se débarrasser des cafards à Ivry-sur-Seine ?', a: 'Le tarif démarre **à 120 € TTC** pour un T1 ou un T2. Pour une surface plus importante, une infestation étendue ou un local professionnel, le prix est fixé sur devis gratuit, toujours annoncé avant de venir, sur photo ou au téléphone ([nos tarifs cafards](/tarifs/cafards)).' },
    { q: 'Un dimanche soir, des cafards partout : venez-vous en urgence à Ivry-sur-Seine ?', a: 'Oui, nos créneaux couvrent toute la semaine, soirées et week-ends inclus, au tarif habituel. Ivry est à quelques kilomètres de notre base de Saint-Maurice. Un restaurateur peut aussi nous faire venir avant l’ouverture ou une fois le rideau baissé.' },
    { q: 'J’habite un immeuble du centre-ville d’Ivry : pourquoi les cafards passent-ils d’un logement à l’autre ?', a: 'Parce que les appartements partagent des **gaines techniques**, des colonnes d’eau et des locaux communs. Une colonie installée chez un voisin peut longer les conduites jusqu’à votre cuisine. Traiter votre logement reste utile, mais il faut aussi boucher les passages autour des tuyaux et alerter le gestionnaire pour que les logements voisins soient vérifiés.' },
    { q: 'Je vis au rez-de-chaussée d’un immeuble ancien d’Ivry-Port : d’où viennent ces gros cafards noirs ?', a: 'Très probablement des **caves** et du réseau d’évacuation : c’est la **blatte orientale**, qui aime les sous-sols humides et remonte par un siphon sec ou un trou autour d’une conduite. Remettez de l’eau dans les évacuations qui servent peu, colmatez le tour des tuyaux, et demandez que la cave soit traitée en même temps que la salle de bains.' },
    { q: 'Mon appartement neuf à Ivry Confluences a déjà des cafards : comment est-ce possible ?', a: 'Les blattes germaniques n’attendent pas qu’un immeuble vieillisse. Elles voyagent dans les **cartons**, les meubles et l’**électroménager** d’occasion, puis s’installent près de la chaleur des moteurs. Dans un immeuble récent, elles peuvent aussi venir d’un logement voisin emménagé plus tôt. Un traitement précoce au gel vise la colonie avant qu’elle ne gagne les gaines.' },
    { q: 'Les travaux d’Ivry Confluences font-ils fuir les cafards vers les immeubles voisins ?', a: 'Les démolitions et terrassements dérangent surtout les rongeurs. La blatte germanique vit à l’intérieur des bâtiments et ne migre pas d’un chantier vers un immeuble. En revanche, un bâtiment vidé avant démolition, ou des réseaux d’égout remaniés, peuvent déplacer des blattes orientales vers les caves proches. Surveillez les sous-sols et les siphons pendant les travaux voisins.' },
    { q: 'Habiter près de la Seine attire-t-il les cafards ?', a: 'La Seine elle-même, non, mais dans les quartiers bas proches des quais, une cave humide ou un regard d’assainissement mal fermé suffit à la **blatte orientale**. Dans un logement en étage, la blatte germanique dépend surtout de la cuisine et des voisins, pas du fleuve.' },
    { q: 'Mon logement est humide et dégradé : que faire à Ivry-sur-Seine ?', a: 'Faites traiter les cafards, mais signalez aussi les défauts au propriétaire par lettre recommandée : fuites, moisissures, joints, cloisons abîmées. Sans réparation, la colonie revient. Si le propriétaire ne réagit pas et que la salubrité est en cause, la mairie d’Ivry peut être saisie : ses services prennent chaque année des arrêtés d’insalubrité.' },
    { q: 'Traitez-vous les commerces du centre commercial Jeanne-Hachette et les restaurants d’Ivry ?', a: 'Oui : restaurants, snacks, boulangeries, épiceries et commerces de bouche. Les visites ont lieu boutique fermée, selon un programme écrit, avec un cahier de passages et un justificatif à montrer aux inspecteurs. Le règlement (CE) 852/2004 impose aux exploitants alimentaires des procédures de lutte contre les nuisibles.' },
    { q: 'J’ai une maison avec une cave profonde sur le plateau : par où entrent les cafards ?', a: 'Par le bas, en général : regard mal fermé, siphon de buanderie qui a séché, soupirail, trou autour d’une canalisation. Le plateau d’Ivry repose sur d’anciennes carrières et une cave fraîche et humide y offre à la blatte orientale tout ce qu’elle recherche. Le traitement vise la cave, les pièces d’eau et la fermeture de ces passages.' },
    { q: 'L’appartement voisin est vide depuis des mois : peut-il expliquer mes cafards ?', a: 'C’est possible. Dans un logement vacant, les **siphons s’assèchent** et laissent passer les blattes orientales venues des canalisations ; une colonie de blattes germaniques peut aussi s’y maintenir sans être vue. Signalez-le au gestionnaire de l’immeuble : un logement vide se traite comme les autres, et c’est à son propriétaire de le faire.' },
    { q: 'Intervenez-vous dans les foyers, les Ehpad et les cantines d’Ivry ?', a: 'Oui. Une cuisine collective, un office ou une buanderie se traitent hors des heures d’activité, avec des produits autorisés posés hors de portée, un plan de lutte écrit et un registre des passages. Nous réglons le rythme des visites sur le risque et remettons une attestation à chaque intervention.' },
    { q: 'Combien de jours avant de ne plus voir de cafards chez moi ?', a: 'Avec un gel appât, l’université de Californie indique qu’il faut **7 jours ou plus** avant de constater une baisse nette. Comptez deux à trois semaines pour juger du résultat. Voir quelques blattes au début est attendu : elles sortent pour manger le gel, puis meurent dans leurs abris.' },
    { q: 'Faut-il prévoir de dormir ailleurs le jour du passage ?', a: 'Non. Quand seul le gel est utilisé, vous restez chez vous. Si une pulvérisation est faite, sortez pendant quelques heures puis ouvrez grand les fenêtres en revenant, surtout avec un bébé, une personne fragile ou des animaux. Le technicien vous indique la durée selon le produit utilisé.' },
    { q: 'Puis-je utiliser une bombe insecticide avant votre venue ?', a: 'Mieux vaut éviter. Les bombes et fumigènes repoussent les blattes dans les cloisons et chez les voisins, et laissent des résidus qui rendent le gel moins attirant. Résultat : l’infestation se déplace et le traitement dure plus longtemps. Si vous en avez déjà utilisé, prévenez le technicien ([pourquoi le gel du commerce échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Mon enfant est asthmatique : les cafards peuvent-ils aggraver son asthme ?', a: 'Oui, c’est documenté : les excréments et les peaux de mue des blattes renferment des **allergènes** qui peuvent entretenir ou aggraver l’asthme, chez l’enfant surtout. Elles transportent aussi la saleté des évacuations jusqu’aux plans de travail. Une raison de plus pour agir tôt dans une cuisine.' },
    { q: 'Existe-t-il un traitement des cafards sans insecticide ?', a: 'Oui, en partie : la **vapeur sèche**, envoyée à très haute température, tue insectes et étuis d’œufs dans tout ce qu’on peut atteindre (joints, arrière de la cuisinière, dessous d’évier). Face à une colonie logée au fond d’une gaine, elle montre ses limites : le technicien vous dira clairement si un gel ou un insecticide est nécessaire.' },
    { q: 'Comment préparer mon appartement avant votre passage ?', a: 'Libérez le placard de l’évier, enfermez les aliments secs dans des contenants hermétiques, dégagez si possible l’arrière du réfrigérateur et du four, et passez l’aspirateur. Évitez de lessiver les plinthes la veille et de vaporiser quoi que ce soit : le gel doit rester la meilleure nourriture disponible.' },
    { q: 'Allez-vous aussi dans les villes qui touchent Ivry-sur-Seine ?', a: 'Bien sûr, nos techniciens interviennent aussi dans toutes les communes voisines : [Vitry-sur-Seine](/cafards/vitry-sur-seine), [Villejuif](/cafards/villejuif), [Le Kremlin-Bicêtre](/cafards/le-kremlin-bicetre), [Alfortville](/cafards/alfortville), [Charenton-le-Pont](/cafards/charenton-le-pont) et [Paris 13e](/cafards/paris-13), et plus largement partout dans le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Quelle est la marche à suivre pour un devis cafards à Ivry-sur-Seine ?', a: 'Une photo sur WhatsApp (insecte, traces ou étui d’œufs) et le nombre de pièces, ou un appel au **07 68 07 72 19**. En retour : le nom de l’espèce, une idée de l’ampleur et un prix écrit, gratuitement et sans obligation de commander.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Ivry-sur-Seine', 'quartiers, centre-ville, Ivry Confluences, carrières, crues, logement, transports'),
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
      titre: 'Traitement des cafards à Ivry-sur-Seine (94200) : ce qu’il faut retenir',
      points: [
        '**Tarif clair** : à partir de 120 € TTC pour un T1 ou un T2, devis offert pour une grande surface ou une boutique ([nos tarifs](/tarifs/cafards)).',
        '**Deux espèces à Ivry** : la blatte germanique dans les appartements, la blatte orientale dans les caves, près des quais et sur le plateau.',
        '**Le nid avant le produit** : électroménager, évier, gaines, colonnes d’eaux usées, caves.',
        '**Gel appât** d’abord, **pulvérisation localisée** sur une forte infestation, **vapeur sèche** dans les recoins sans produit.',
        '**Garantie 1 an** et attestation pour le propriétaire, le syndic ou un contrôle d’hygiène.',
        '**Plusieurs logements infestés** : caves, gaines et locaux communs sont l’affaire du gestionnaire de l’immeuble.',
        '**Toute la semaine**, soirées et week-ends inclus, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Chaque chiffre de cette page (taille, ponte, délai d’efficacité du gel) renvoie à une université ou à un texte officiel. Pour comprendre comment une colonie grandit, lisez le [cycle de vie du cafard](/blog/cycle-de-vie-cafard), et pour nos méthodes, la page [cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'Plus bas, des photos de cuisines envoyées par nos clients après traitement. Un doute sur ce que vous avez vu ? Lisez [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) et [reconnaître les œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
    methodes: {
      titre: 'Gel, insecticide ou vapeur : le bon traitement des cafards à Ivry-sur-Seine',
      intro: 'On ne traite pas un trois-pièces du centre-ville comme une cave d’Ivry-Port ou l’arrière-cuisine d’un snack. La méthode se décide sur place, avec vous, selon l’espèce, l’ampleur et les personnes présentes.',
      items: [
        { t: 'Le gel appât', x: 'Les blattes le mangent, retournent mourir dans leur cachette et contaminent celles qui s’y trouvent. L’université de Californie le juge plus efficace que les pulvérisations. Encore faut-il le poser au bon endroit et ne pas le souiller avec une bombe.' },
        { t: 'La pulvérisation localisée', x: 'Quand la population est trop forte pour le gel seul, un technicien **Certibiocide** applique un insecticide à action durable au ras des plinthes, dans les coffrages et à l’arrière du mobilier, à l’écart des zones de préparation. Les survivantes finissent sur le gel.' },
        { t: 'La vapeur sèche', x: 'Un jet très chaud, presque sans eau, qui brûle insectes et étuis d’œufs dans les fentes de carrelage et sous les meubles bas. Utile près des aliments et dans les logements où l’on veut limiter les insecticides.' },
        { t: 'Le rebouchage des passages', x: 'Dans les immeubles anciens comme dans les résidences neuves, les blattes passent par le pourtour des tuyaux et les coffrages. Nous montrons au locataire quelles ouvertures fermer, ou nous les colmatons sur place, pour couper la route depuis les logements voisins.' },
        { t: 'Les erreurs à éviter', x: 'Aérosols, fumigènes et diffuseurs poussent les blattes au fond des cloisons ou chez le voisin, et leur odeur détourne les insectes du gel. Le problème change de pièce au lieu de disparaître ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Ivry-sur-Seine : six raisons de choisir notre société de désinsectisation',
      items: [
        { t: 'Pas de surprise sur la facture', x: 'Le prix part de 120 € TTC pour un T1 ou un T2 et se fixe sur photo pour le reste, avant notre déplacement.' },
        { t: 'L’espèce identifiée', x: 'Germanique ou orientale : la première vit dans la cuisine, la seconde dans la cave. Nous ne traitons pas à l’aveugle.' },
        { t: 'Un vrai travail de recherche', x: 'Nos techniciens ouvrent les plinthes de cuisine, sortent l’électroménager et passent la lampe dans chaque coffrage avant de poser le moindre produit.' },
        { t: 'Des techniciens certifiés', x: 'Chaque intervenant détient le **Certibiocide** et n’emploie que des produits autorisés, appliqués là où enfants et animaux n’ont pas accès.' },
        { t: 'Une attestation exploitable', x: 'Pièces traitées, accès repérés, état des pièces d’eau : un document utile face au propriétaire, au syndic ou lors d’un contrôle.' },
        { t: 'Des voisins, pas des inconnus', x: 'Saint-Maurice est à deux pas : les immeubles d’Ivry, des terrasses du centre aux rues d’Ivry-Port, nous sont familiers, et repasser pour un contrôle ne pose aucune difficulté.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Ivry-sur-Seine : quoi faire, quoi éviter',
      faire: [
        'Transférer **riz, biscuits, sucre et aliments pour animaux** dans des bocaux qui ferment.',
        'Laver la vaisselle et **essuyer l’évier** chaque soir, sans laisser d’eau stagnante.',
        'Descendre les **déchets** tous les soirs, sac bien fermé.',
        'Faire couler un peu d’eau dans les **siphons peu utilisés** (cave, buanderie, douche d’appoint).',
        'Garder une **photo** nette de l’insecte, de ses traces ou d’un étui d’œufs pour établir le devis.',
      ],
      eviter: [
        'Les **aérosols** et **fumigènes** du supermarché, qui éparpillent la colonie.',
        'Un grand **lessivage des plinthes** juste avant le traitement.',
        'Garder des **cartons** vides sous le lit ou dans la cave.',
        'Déménager un **appareil infesté** dans une autre pièce ou chez un proche.',
        'Compter sur **l’hiver** pour s’en débarrasser : l’immeuble reste chauffé.',
      ],
      note: 'Pour comprendre d’où viennent les blattes qui remontent par les pièces d’eau : [cafards dans la salle de bains et les canalisations](/blog/cafards-salle-de-bain-canalisations).',
    },
    tarifsIntro: 'Pour un logement ou un commerce d’Ivry-sur-Seine, trois choses fixent le prix : combien de pièces sont touchées, quelle espèce, et à quel point. Vous le connaissez par écrit avant que nous nous déplacions.',
    garantie: {
      titre: 'Des cafards à nouveau à Ivry-sur-Seine ? Notre garantie',
      paras: [
        'Si des blattes réapparaissent après notre passage, nous cherchons d’abord la cause. À Ivry, nous examinons trois pistes, un **appartement voisin** jamais traité, une gaine commune, une cave humide, avant de penser aux oothèques écloses après l’intervention, à la nourriture restée accessible ou à un insecticide du commerce pulvérisé sur le gel.',
        'Durant les **douze mois** qui suivent, un retour des blattes dans une pièce traitée nous fait revenir pour vérifier et traiter à nouveau. Quand la source est chez le voisin ou dans les communs, nous le notons par écrit pour que le **gestionnaire** agisse sur tout le bâtiment.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et immeubles d’Ivry-sur-Seine : un suivi contre les cafards',
      intro: 'Restaurateur, épicier ou gestionnaire d’un office : vous devez pouvoir prouver votre lutte contre les nuisibles, exigence du règlement (CE) 852/2004.',
      items: [
        { t: 'Restaurants et snacks', x: 'Arrière des fourneaux, plonge, groupes froids : visites boutique fermée, calendrier de passages, cahier de suivi et justificatifs.' },
        { t: 'Épiceries et commerces de bouche', x: 'Réserves, vitrines réfrigérées, livraisons : contrôle des cartons, gel dans les zones chaudes, visites calées sur l’activité.' },
        { t: 'Bailleurs et syndics', x: 'Campagnes par cage d’escalier ou par colonne, sous-sols et locaux poubelles inclus, avec une fiche pour chaque appartement visité.' },
        { t: 'Établissements collectifs', x: 'Cuisines de foyers, cantines, offices d’Ehpad : passages hors activité, produits autorisés, traçabilité complète.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des cafards à Ivry-sur-Seine',
      items: [
        { t: 'Couper l’eau', x: 'Une fuite réparée prive la colonie de son point d’eau ; un évier sec au coucher et des siphons remplis chaque semaine font le reste.' },
        { t: 'Ranger la nourriture', x: 'Rien d’accessible la nuit : bocaux fermés, gamelle du chat rangée, plaques et dessous de la friteuse débarrassés des miettes.' },
        { t: 'Boucher les passages', x: 'Mastic ou plaque autour des tuyaux et des coffrages : c’est la porte d’entrée des blattes du logement voisin.' },
        { t: 'Ne pas garder de cartons', x: 'Le carton ondulé est un abri parfait, tiède et plein de recoins où se fixent les étuis d’œufs. Descendez-le au tri sans attendre.' },
        { t: 'Surveiller', x: 'Un piège collant derrière le réfrigérateur et un autre sous l’évier vous alertent dès les premiers individus.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Ivry-sur-Seine (94200) : notre société de désinsectisation se déplace vite',
      paras: [
        'Cafards qui sortent alors qu’il fait jour, inspection sanitaire annoncée dans un restaurant, insectes près du berceau : nous traitons ces **urgences** avant le reste, tous les jours de la semaine, y compris le soir.',
        'Un appel au **07 68 07 72 19** ou une photo par WhatsApp, et vous avez un tarif et une heure de passage. L’**exterminateur de cafards** qui vient chez vous depuis Saint-Maurice transporte tout son matériel (gels, pulvérisateur, vapeur) : le traitement commence à la première visite.',
      ],
    },
    mairieNote: 'À Ivry-sur-Seine, une invasion dans les communs se déclare en premier lieu, par courrier, au **bailleur** ou au **syndic**. Faute de réaction, et si l’hygiène du bâtiment est en jeu, vous pouvez solliciter la mairie, dont les services prennent chaque année des arrêtés d’insalubrité.',
  },
}

export default fiche
