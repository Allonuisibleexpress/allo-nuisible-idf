// Cafards à Paris 4e (75004) : page écrite pour l’arrondissement le 23/12/2026.
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-4.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75104', 'Paris 4e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 4e Arrondissement (75104) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75104' }
const WIKI_P4 = wiki('4e arrondissement de Paris', 'quartiers, îles, Paris Centre, emploi')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Caves du Marais, cours du village Saint-Paul, quais de l’île Saint-Louis, pied-à-terre fermés une partie de l’année : dans le 4e, des cafards peuvent vivre longtemps derrière une porte que personne n’ouvre. Nous remontons leur piste, de votre cuisine jusqu’au logement vide ou à la réserve d’où ils arrivent, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Paris 4e (75004) : traiter les cafards quand le voisin est absent',
    paras: [
      'Le 4e arrondissement réunit **27 332 habitants** sur **1,60 km²** (Insee), répartis entre Saint-Merri, Saint-Gervais, l’Arsenal et Notre-Dame. Sa particularité se lit dans le recensement : sur **23 077 logements**, **4 530** sont des résidences secondaires ou des logements occasionnels, et **2 776** sont vacants. Autrement dit, sur un même palier, une porte peut rester close pendant des semaines. Cela ne dit rien du nombre de cafards, mais cela change la façon de les chercher.',
      'Une blatte germanique n’a pas besoin de compagnie. Un réfrigérateur laissé branché, un joint qui goutte, un paquet de biscuits oublié : le studio inoccupé du troisième peut nourrir une colonie sans que son propriétaire, parti à l’étranger, en sache rien. Les voisins risquent alors de voir les insectes avant lui. Notre **société de désinsectisation** raisonne donc à l’échelle de la cage d’escalier : qui habite là, qui n’y habite pas, et quels tuyaux relient les uns aux autres ?',
      'Nos techniciens viennent de **Saint-Maurice**, dans le Val-de-Marne, tous les jours de la semaine, soirées et week-ends compris, sans supplément. Dans l’arrondissement, nous nous occupons aussi des rongeurs, des punaises et des hyménoptères : [dératisation à Paris 4e](/deratisation/paris-4), [punaises de lit à Paris 4e](/punaises-de-lit/paris-4), [nids de guêpes à Paris 4e](/destruction-nid-guepes/paris-4), et du [nettoyage de logements très encombrés](/nettoyage-diogene/paris-4).',
    ],
  },
  chiffres: [
    { valeur: '4 530', texte: 'résidences secondaires et logements occasionnels dans le 4e, sur 23 077 logements : derrière ces portes, une fuite ou un début de colonie peut passer inaperçu jusqu’au retour de l’occupant.', source: INSEE },
    { valeur: '65,1 %', texte: 'des résidences principales du 4e (parmi celles bâties avant 2021) ont été achevées avant 1919. Dans un immeuble de cet âge, nous vérifions l’état des planchers, les coffrages et le tour des tuyaux.', source: INSEE },
    { valeur: '30 jours', texte: 'environ d’incubation pour l’oothèque de la blatte germanique, que la femelle garde sur elle presque jusqu’à l’éclosion : voilà pourquoi un résultat se vérifie quelques semaines après le passage.', source: UC_IPM },
    { valeur: '18 à 29 mm', texte: 'pour une blatte orientale adulte, sombre et luisante : c’est elle qu’il faut suspecter dans une cave du bord de Seine, et non le petit cafard brun des cuisines.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Du Marais aux deux îles : où chercher les cafards dans Paris 4e',
    intro: 'Le 4e change de visage tous les trois cents pas : une grande artère commerçante, une ruelle médiévale, une place à arcades, un quai silencieux. Les cachettes des blattes changent aussi. Voici, secteur par secteur, l’endroit par lequel notre technicien commence.',
    zones: [
      {
        nom: 'Saint-Merri, la tour Saint-Jacques et l’Hôtel de Ville',
        texte: 'Entre le **square de la Tour-Saint-Jacques** et l’**Hôtel de Ville**, les cafés, les restaurants et les commerces de la rue de Rivoli côtoient les logements. Ici, nous partons du bas quand c’est possible : cuisine, réserve, local où attendent les sacs. Puis nous regardons si une évacuation commune monte vers les étages. Quand le locataire du deuxième étage nous appelle, la première question porte sur l’activité du rez-de-chaussée et sur l’heure à laquelle il voit les insectes.',
        photo: photoVille('paris-4', 'square-tour-saint-jacques.jpg', 'Le square de la Tour-Saint-Jacques et sa tour gothique', 'La **tour Saint-Jacques** et son square : autour, quand un restaurant occupe le pied de l’immeuble, nous vérifions s’il partage une évacuation avec les logements.', 'LPLT', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Square_de_la_Tour-Saint-jacques.JPG'),
      },
      {
        nom: 'Le sud du Marais et la place des Vosges',
        texte: 'Autour de la **place des Vosges**, à cheval sur le 3e et le 4e, le quartier mêle hôtels particuliers, cours pavées, restaurants et boutiques. Dans votre immeuble, nous cherchons à savoir si la cuisine a été déplacée et si ses tuyaux courent derrière une boiserie ou un faux plafond. Un trajet caché peut servir de couloir aux blattes. Nous suivons l’eau : arrivée, siphon, évacuation, et nous ouvrons les trappes accessibles sans abîmer les décors.',
        photo: photoVille('paris-4', 'arcades-place-des-vosges.jpg', 'Les arcades de brique et de pierre, les balcons et la grille du square de la place des Vosges à Paris 4e', 'Les arcades de la **place des Vosges** : dans les immeubles voisins, nous regardons par où passe la plomberie avant de choisir où poser l’appât.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Vosges_-_Paris_IV_(FR75)_-_2024-08-19_-_3.jpg'),
      },
      {
        nom: 'Saint-Gervais, la rue François-Miron et le village Saint-Paul',
        texte: 'Les maisons à pans de bois de la **rue François-Miron**, les emmarchements de la **rue des Barres**, les cours pavées du **village Saint-Paul** : voilà un secteur où nous prenons le temps d’examiner les supports. Nous regardons si le plancher ou l’enduit présente des fentes à la mesure d’une blatte. Si c’est le cas, la vapeur sèche et le gel posé à la pointe y rendent plus de services qu’une pulvérisation large. Nous regardons aussi les réserves des boutiques, quand elles ouvrent sur une cour.',
        photo: photoVille('paris-4', 'maisons-francois-miron.jpg', 'Les pignons et les pans de bois de deux maisons médiévales aux 11 et 13, rue François-Miron à Paris', 'Deux maisons à pans de bois **rue François-Miron** : face à un décor ancien, nous examinons d’abord l’état des bois et des enduits, puis nous traitons fente par fente.', 'John Samuel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:11_et_13_rue_Fran%C3%A7ois_Miron_(4).jpg'),
      },
      {
        nom: 'L’île Saint-Louis et l’est de la Cité',
        texte: 'L’**île Saint-Louis** aligne des immeubles du XVIIe siècle au ras du fleuve ; à côté, la pointe est de la Cité entoure **Notre-Dame**. Des caves anciennes y sont proches de la Seine. Quand l’une d’elles est fraîche et humide, elle convient à la **blatte orientale**. Un gros insecte noir au bas de l’escalier nous envoie d’abord vers le sous-sol : regards, siphons de sol à sec, passages de tuyaux. Les étages ne sont contrôlés qu’ensuite, et le traitement du sous-sol passe en premier.',
        photo: photoVille('paris-4', 'ile-saint-louis.jpg', 'Les immeubles du quai d’Orléans sur l’île Saint-Louis', 'Le quai d’Orléans, sur l’**île Saint-Louis** : la cave est à inspecter avant les cuisines quand l’insecte est gros et noir.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_4e_%C3%8Ele_Saint-Louis_Quai_d%27Orl%C3%A9ans_867.jpg'),
      },
      {
        nom: 'L’Arsenal, vers la Bastille et le port',
        texte: 'À l’est, le quartier de l’**Arsenal** touche la Bastille et le **port de l’Arsenal**, qui relie le canal Saint-Martin à la Seine. Tous les immeubles n’ont pas le même âge : l’Insee compte dans l’arrondissement **1 762** résidences principales de 1946 à 1970 et **1 228** de 1971 à 1990. Nous demandons donc d’abord la date du bâtiment, puis s’il possède une gaine technique. Si oui, nous faisons ouvrir la trappe et le local à déchets, deux passages possibles d’un étage à l’autre.',
        photo: photoVille('paris-4', 'cour-de-l-ile-louviers.jpg', 'Les voûtes de béton en enfilade, le dallage et le massif planté de la cour de l’Île-Louviers à Paris 4e', 'La cour de l’**Île-Louviers**, dans le quartier de l’Arsenal : avant de traiter un logement du secteur, nous demandons si l’immeuble possède une gaine technique et qui en a la clé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_%C3%8Ele_Louviers_-_Paris_IV_(FR75)_-_2022-06-02_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Brun ou noir, vif ou lent : identifier un cafard à Paris 4e en 4 photos',
    intro: 'Petit et brun dans la cuisine, gros et noir dans l’escalier de la cave : dans le 4e, l’endroit de la rencontre donne déjà un indice. Regardez la taille, la couleur et l’allure, puis envoyez-nous votre propre photo sur WhatsApp si le doute persiste.',
    items: [
      {
        nom: 'La blatte germanique, installée près de l’évier',
        texte: 'Un insecte brun clair, rapide, long de **13 à 16 mm**, marqué de **deux bandes sombres** juste derrière la tête : vous avez la blatte germanique. Elle passe toute sa vie dans les bâtiments, collée aux moteurs tièdes et aux arrivées d’eau. Un pied-à-terre où le réfrigérateur ronronne en votre absence lui convient très bien ([le petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte : cherchez-la derrière le réfrigérateur et sous l’évier, jamais sur les quais.' },
      },
      {
        nom: 'La blatte orientale, familière des caves fraîches',
        texte: 'Marron très foncé à noire, brillante, longue de **18 à 29 mm**, elle avance lentement et ne vole pas. Caves, égouts et canalisations sont son domaine. Sa capsule contient **12 à 18 œufs** et reste posée près d’une source de nourriture. Dans un immeuble du quai, sa présence au rez-de-chaussée oriente vers un siphon sec ou un trou dans le sol de la cave ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes et jeunes : leur place est au sous-sol, près de l’humidité.' },
      },
      {
        nom: 'L’oothèque, preuve d’une reproduction sur place',
        texte: 'On dirait un grain de café allongé, brun et strié, d’**environ 6 mm** pour l’espèce germanique. Il renferme une trentaine d’œufs, parfois jusqu’à cinquante. Une capsule vide au fond d’un tiroir de cuisine indique qu’une génération est née chez vous. Ne la balayez pas sans la photographier : c’est l’indice le plus parlant que vous puissiez nous montrer ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Femelle de **blatte germanique** portant son **oothèque** : tant qu’elle la porte, les œufs voyagent avec elle.' },
      },
      {
        nom: 'Les jeunes, que l’on prend pour des fourmis',
        texte: 'Ils mesurent **environ 3 mm** à la naissance, sont sombres, sans ailes, et filent dès que la lumière s’allume. Au retour d’une longue absence, en trouver sur le plan de travail d’un appartement resté fermé veut dire que la colonie a prospéré sans témoin. Leur taille variée renseigne sur l’ancienneté du problème, et donc sur l’ampleur du traitement à prévoir ([bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : quelques millimètres, aucune aile, une course très vive.' },
      },
    ],
  },
  local: {
    titre: 'Pied-à-terre, murs d’avant 1919, réserves de boutique : le terrain des cafards dans le 4e',
    paras: [
      'Le bâti d’abord. D’après l’Insee, **10 247** résidences principales de l’arrondissement datent d’avant 1919, soit 65,1 % de celles construites avant 2021. L’âge d’un immeuble ne dit pas comment il a été aménagé depuis. Nous vérifions donc si une cuisine ou une salle de bains a été ajoutée, et si ses tuyaux ont été coffrés. Un coffrage peut offrir un espace tiède, obscur et sans dérangement. S’il montre des traces, c’est là que nous plaçons les premiers points de gel.',
      'Les surfaces ensuite. Le 4e compte **4 281** résidences principales d’une seule pièce et **4 523** de deux pièces. Dans un studio, la plaque de cuisson, le lit et le bac de douche tiennent dans un mouchoir de poche : les blattes trouvent tout au même endroit et l’occupant en croise jusque dans la penderie. L’avantage, c’est qu’un petit logement s’inspecte entièrement en une visite. Il reste ensuite à savoir si la colonie s’arrête à vos murs.',
      'Les allées et venues comptent aussi. Un logement occupé par intermittence accumule de petits oublis : poubelle non descendue, vaisselle dans l’évier, siphon de douche qui s’assèche. Un siphon à sec ne fait plus barrage aux odeurs ni aux insectes des canalisations ([cafards, salle de bains et canalisations](/blog/cafards-salle-de-bain-canalisations)). Avant de fermer pour plusieurs semaines, videz et entrouvrez le réfrigérateur débranché, jetez les denrées entamées et versez de l’eau dans chaque évacuation.',
      'Le travail, enfin. Wikipédia relève **39 783 emplois** dans l’arrondissement en 2023, davantage que d’habitants. Bureaux, hôtels, cuisines et boutiques reçoivent chaque matin des cartons, et le carton est un excellent abri pour une blatte. Un livreur, un traiteur, une armoire réfrigérée d’occasion : l’insecte entre par la porte de service avant de découvrir l’escalier. Déballer dehors ou dans la cour, puis évacuer l’emballage aussitôt, aide à couper cette voie d’arrivée.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 4e (75004) : de la première photo au dernier contrôle',
    etapes: [
      { t: 'Vous décrivez, nous chiffrons', x: 'Une photo de l’insecte et quelques mots sur l’immeuble (étage, commerce en bas, voisin absent) suffisent pour ouvrir le dossier. Un studio ou un deux-pièces se traite **dès 120 € TTC** ; pour une surface supérieure, une réserve ou un hôtel, le devis est gratuit ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'La piste de l’eau et de la chaleur', x: 'Sur place, le technicien suit les tuyaux à la lampe : dessous d’évier, dos du réfrigérateur, habillage de baignoire, trou percé dans le plancher. Il note par quels points votre logement communique avec le palier, la cave ou l’appartement d’à côté.' },
      { t: 'Un traitement ajusté au bâti', x: 'Dans une pièce à boiseries ou à poutres, nous privilégions le **gel appât** et la **vapeur sèche**. Si la colonie est dense, un technicien **Certibiocide** ajoute un insecticide professionnel en pulvérisation ciblée, limité aux plinthes, gaines et arrières de meubles.' },
      { t: 'La vérification et l’écrit', x: 'Un retour de contrôle a lieu selon ce que prévoit le devis, le temps que les dernières capsules éclosent. Vous gardez une **attestation** qui décrit les pièces traitées et les accès repérés, ainsi qu’une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 4e (75004) : cinq situations types et notre réponse',
    cas: [
      { t: 'Situation type : le voisin du dessus ne vient que l’été', x: 'Imaginons des blattes qui descendent le long de la colonne de cuisine, alors que l’appartement supérieur est fermé depuis des mois. Nous traitons chez vous et posons du gel autour du tuyau. Le rapport décrit le point d’arrivée. Avec lui, vous pouvez demander au syndic de joindre le propriétaire absent pour qu’il fasse ouvrir et contrôler son logement.' },
      { t: 'Situation type : le retour de voyage', x: 'Vous rouvrez votre pied-à-terre du Marais et des insectes détalent derrière la cafetière. Laissez la bombe insecticide au placard : photographiez, laissez les meubles en place et appelez. Une colonie qui a grandi au calme peut se tenir encore groupée autour de quelques refuges, ce qui facilite le travail au gel.' },
      { t: 'Situation type : la cave d’un immeuble de l’île', x: 'De grosses blattes noires sont signalées près du compteur d’eau. Traiter les cuisines du premier étage ne servirait à rien. Nous inspectons le sous-sol avec le gardien ou le syndic, repérons les regards et les siphons désamorcés, traitons les murs bas et indiquons les ouvertures à reboucher.' },
      { t: 'Situation type : une cuisine de restaurant au pied d’un immeuble ancien', x: 'Bacs de plonge, moteur de vitrine froide, dessous des pianos de cuisson : les refuges ne manquent pas. Nous passons après le dernier service ou avant la mise en place, tenons un registre des visites et proposons au syndic de vérifier la même semaine les logements branchés sur la même évacuation.' },
      { t: 'Situation type : le studio repris par un nouveau locataire', x: 'Le bail vient de commencer et des blattes sortent du meuble sous évier. Il faut dater la découverte, prévenir le propriétaire par écrit avec des photos et lui demander d’organiser la désinsectisation. Nous pouvons établir le devis à son nom. Notre page sur [la prise en charge en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille la marche à suivre.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Paris 4e : qui règle la facture quand l’origine est chez un absent ?',
    paras: [
      'Le principe est posé par l’article 6 de la loi du 6 juillet 1989 : le bailleur remet un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Dans le 4e, **9 248** ménages sont locataires (58,6 %), ils sont donc directement concernés. Si vous découvrez des blattes en arrivant, écrivez sans tarder à votre propriétaire, photos et date à l’appui. En cours de bail, la réponse dépend de l’origine du problème et de l’entretien du logement.',
      'Quand les insectes proviennent des caves, d’une colonne ou du local à ordures, l’affaire relève du **syndic**, car il s’agit de parties communes. Le coût de leur désinsectisation fait partie des **charges récupérables** auprès des locataires (service-public.fr). Quand ils proviennent d’un lot privé inoccupé, le syndic reste l’interlocuteur utile : lui seul dispose en général des coordonnées du copropriétaire et peut lui transmettre un constat.',
      'Personne ne répond ? Gardez vos courriers, les dates de vos observations et notre attestation. L’**ADIL** de Paris renseigne gratuitement locataires et propriétaires sur leurs droits, et un **conciliateur de justice** peut rapprocher les parties. Ni l’un ni l’autre ne rend de jugement, mais un échange bien documenté débloque des situations que la colère sur le palier ne fait qu’envenimer.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les cafards à Paris 4e ?', a: 'Le tarif commence à **120 € TTC** pour un studio, un T1 ou un T2. Un appartement familial de la place des Vosges, une cave entière ou une cuisine professionnelle demande un devis, toujours gratuit et transmis avant notre venue. Le détail des critères figure sur la page [tarifs cafards](/tarifs/cafards).' },
    { q: 'L’appartement voisin est vide toute l’année : peut-il abriter des cafards ?', a: 'Oui, c’est possible. Une blatte germanique se contente de chaleur, d’un peu d’eau et de quelques restes. Un appareil laissé branché ou une fuite lente peut suffire. L’Insee recense 2 776 logements vacants et 4 530 résidences secondaires ou occasionnelles dans le 4e, ce qui ne veut pas dire qu’ils sont infestés. Signalez vos observations au syndic pour que le propriétaire soit prévenu.' },
    { q: 'Comment laisser mon pied-à-terre du Marais sans attirer les blattes ?', a: 'Videz le réfrigérateur, débranchez-le et laissez sa porte entrouverte. Emportez la poubelle et tous les aliments entamés. Fermez les robinets d’arrêt, versez de l’eau dans les siphons juste avant de partir et glissez un piège collant sous l’évier. À votre retour, ce piège vous dira en un coup d’œil si quelqu’un a profité de l’absence.' },
    { q: 'Je vis sur l’île Saint-Louis : la Seine attire-t-elle les cafards ?', a: 'Non, pas le fleuve lui-même. La blatte germanique ne vit que dans les bâtiments. Ce que la proximité de l’eau peut favoriser, c’est l’humidité des sous-sols, qui convient à la **blatte orientale**. Surveillez donc la cave, les siphons de sol et les passages de canalisation plutôt que les fenêtres sur le quai.' },
    { q: 'Mon immeuble de la rue François-Miron a des murs à pans de bois : le traitement peut-il les abîmer ?', a: 'Mal choisi, oui. C’est pourquoi nous travaillons par petites touches : gel déposé à la pointe dans les fentes proches de l’eau, et vapeur seulement sur des surfaces qui la supportent. Le technicien évite les bois peints ou cirés et vous montre chaque zone avant d’agir. Prévenez-nous si le décor est ancien ou protégé, afin que nous adaptions le matériel.' },
    { q: 'Un commerce ouvre sur la cour du village Saint-Paul : d’où viennent ses cafards ?', a: 'Trois pistes en premier : les cartons livrés, un appareil réfrigéré d’occasion, ou la tuyauterie partagée avec les logements. Dans une réserve fermée la nuit, les blattes restent près du moteur le plus tiède. Nous contrôlons la réserve, les sanitaires du personnel et le mur commun avec l’escalier voisin, puis nous fixons un traitement hors des heures de vente.' },
    { q: 'Les cuisines des cafés autour de l’Hôtel de Ville peuvent-elles infester les étages ?', a: 'Oui, si une évacuation, une gaine ou un faux plafond relie le commerce aux logements. La présence d’un établissement ne prouve pas pour autant qu’il est à l’origine du problème : l’inverse se produit aussi. Seule une inspection des deux côtés permet de le savoir et de cibler le traitement, d’où l’intérêt de prévenir le syndic avant d’accuser quelqu’un.' },
    { q: 'Traitez-vous les hôtels de Paris 4e ?', a: 'Oui. L’arrondissement compte 40 hôtels et 1 171 chambres (Insee). Pour un établissement, nous regardons l’office des étages, la salle du petit déjeuner, la lingerie et les minibars avant les chambres. Les passages se font aux heures creuses, avec une communication limitée à la direction et une attestation à classer dans vos documents d’hygiène.' },
    { q: 'Intervenez-vous sur une péniche habitée amarrée dans le secteur ?', a: 'Oui pour une **péniche habitée**, qui se traite comme un petit logement : coin cuisine, cale, gaines électriques et réserves d’eau. L’espace y est étroit et la ventilation compte, nous choisissons donc le produit et la durée d’absence en conséquence. En revanche, nous n’intervenons pas sur les bateaux de plaisance.' },
    { q: 'Le syndic de mon immeuble du 4e ne réagit pas : que puis-je faire ?', a: 'Adressez-lui un écrit daté, avec photos, étages touchés et noms des occupants d’accord pour témoigner. Demandez l’inscription d’une désinsectisation à l’ordre du jour. Sans réponse, l’ADIL peut vous expliquer vos recours et un conciliateur peut être saisi. De notre côté, nous fournissons un constat qui décrit les parties communes concernées.' },
    { q: 'Venez-vous en urgence le dimanche ou tard le soir dans Paris 4e ?', a: 'Oui, nous travaillons sept jours sur sept, soirées et week-ends inclus, au même tarif. En cas d’**urgence**, joignez-nous au **07 68 07 72 19** et précisez s’il y a un nourrisson, une personne fragile ou un service de restauration à assurer : nous proposons alors le premier créneau disponible.' },
    { q: 'Un seul cafard dans la salle de bains, faut-il s’inquiéter ?', a: 'Cela mérite une vérification, pas une panique. Notez sa taille et sa couleur. Petit et brun, il peut signaler une colonie proche de l’eau ; gros et noir, il a pu remonter d’une canalisation. Posez un piège collant au sol pendant quelques nuits, faites couler l’eau dans les siphons et envoyez-nous la photo.' },
    { q: 'Au bout de combien de temps le gel agit-il ?', a: 'L’université de Californie parle de **sept jours ou plus** avant une baisse nette des blattes. Pendant cette période, vous en verrez encore, et c’est attendu : elles doivent sortir pour manger l’appât. Le bilan se fait après quelques semaines, une fois passées les éclosions des capsules présentes au début du traitement.' },
    { q: 'Pourquoi mon gel acheté en magasin n’a-t-il rien donné ?', a: 'L’emplacement compte plus que la quantité. Une ligne de gel sur un plan de travail propre n’est sur le trajet d’aucune blatte, alors qu’un point minuscule dans une charnière peut l’être. Un spray utilisé à côté rend aussi l’appât moins attirant. Nous expliquons ces ratés dans [pourquoi le gel anti-cafard ne marche pas](/blog/gel-anti-cafard-ne-marche-pas).' },
    { q: 'Dois-je quitter mon logement pendant l’intervention ?', a: 'Pour une pose de gel, non : vous pouvez rester. Après une pulvérisation, il faut laisser le logement libre quelques heures, puis aérer. La durée exacte dépend du produit employé et vous est donnée sur place. Signalez-nous à l’avance une grossesse, un bébé, un asthme, un aquarium ou un animal.' },
    { q: 'Les blattes présentent-elles un danger pour ma famille ?', a: 'Elles passent des évacuations aux assiettes et peuvent souiller les aliments. Leurs déjections et leurs mues contiennent des **allergènes** capables d’aggraver un asthme. Dans un petit deux-pièces où l’on cuisine et dort à quelques mètres, il est raisonnable d’agir dès les premiers signes, de jeter les denrées ouvertes et de laver les surfaces.' },
    { q: 'Que faut-il préparer avant l’arrivée du technicien ?', a: 'Dégagez le dessous de l’évier et le pourtour du réfrigérateur, rassemblez la nourriture dans des boîtes closes et réservez-nous l’accès à la salle d’eau. Si vous avez les clés de la cave, gardez-les à portée de main. Inutile de lessiver : les petites traces noires laissées par les blattes nous montrent leurs passages.' },
    { q: 'Un traitement à la vapeur peut-il suffire, sans aucun insecticide ?', a: 'Oui, sur un foyer limité et accessible, comme un joint de carrelage ou un dessous de meuble : la vapeur détruit les blattes et les capsules qu’elle atteint. Elle ne parcourt pas toute une gaine ni l’épaisseur d’un plancher. Dans ce cas, nous l’associons à quelques points de gel, après vous en avoir expliqué la raison.' },
    { q: 'Quels arrondissements voisins couvrez-vous autour du 4e ?', a: 'Tous ceux qui l’entourent : le [1er](/cafards/paris-1) à l’ouest, le [3e](/cafards/paris-3) au nord, le [11e](/cafards/paris-11) et le [12e](/cafards/paris-12) à l’est, et le [5e](/cafards/paris-5) de l’autre côté de la Seine. Pour les autres secteurs, consultez notre page [cafards à Paris](/cafards/paris).' },
    { q: 'Comment obtenir un devis si je ne suis pas à Paris en ce moment ?', a: 'Envoyez par WhatsApp les photos prises par un voisin, le gardien ou la personne qui détient vos clés. Nous chiffrons à distance et convenons d’un rendez-vous avec cette personne. L’attestation et les explications vous sont ensuite adressées par écrit. Par téléphone, c’est le **07 68 07 72 19**, et le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P4,
    wiki('Port de l’Arsenal', 'liaison entre le canal Saint-Martin et la Seine'),
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Paris 4e (75004) : sept repères avant de nous appeler',
      points: [
        '**Budget** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour toute autre surface ([voir les tarifs](/tarifs/cafards)).',
        '**Logement voisin fermé** : signalez-le dès l’appel, il peut expliquer des retours répétés.',
        '**Au bord de la Seine**, un gros cafard noir se cherche à la cave avant la cuisine.',
        '**Bâti d’avant 1919** : gel précis et vapeur sèche plutôt que produit répandu.',
        '**Restaurants, boutiques, hôtels** : visites hors ouverture, registre et attestation.',
        '**Parties communes** : la demande passe par le syndic, par écrit.',
        '**Tous les jours**, soir et week-end, au même tarif, avec une garantie d’un an.',
      ],
    },
    barometre: 'Les données de logement citées ici proviennent de l’Insee, celles sur les blattes d’universités et d’encyclopédies : elles sont listées en bas de page. Pour replacer votre cas dans un cadre plus large, lisez notre dossier [cafards et blattes en Île-de-France](/services/cafards-blattes) ou suivez les étapes de vie de l’insecte dans [le cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    interventionNote: 'Des photos de nos chantiers réels sont visibles plus bas. Si votre insecte ne ressemble à aucune des quatre images de cette page, vérifiez d’abord notre comparatif des [insectes que l’on confond avec un cafard](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Murs anciens, caves, gaines : quelle méthode contre les cafards à Paris 4e ?',
      intro: 'Une poutre ancienne ne se traite pas comme un placard technique des années 1970. Le choix du traitement se fait devant le support, avec l’espèce en tête, et le technicien vous dit pourquoi il écarte telle ou telle option.',
      items: [
        { t: 'Gel appât, à la pointe', x: 'Quelques points minuscules dans les charnières, au bord d’un tuyau, derrière une plinthe. Les blattes s’en nourrissent puis regagnent leur abri. L’université de Californie obtient de meilleurs résultats avec les appâts qu’avec les pulvérisations. La méthode reste discrète sur un décor ancien.' },
        { t: 'Vapeur sèche', x: 'Très chaude et peu humide, elle s’attaque aux joints, aux dessous de meubles et aux fissures accessibles, capsules d’œufs comprises. Nous la réservons aux surfaces qui tolèrent la chaleur : carrelage, inox, pierre. Une boiserie peinte ou un papier ancien reste à l’écart du jet.' },
        { t: 'Pulvérisation ciblée', x: 'Réservée aux colonies installées de longue date ou aux sous-sols, elle vise les bas de murs, les gaines et les dos de meubles. Seul un technicien titulaire du **Certibiocide** l’applique, avec un délai de retour dans les lieux expliqué avant de commencer.' },
        { t: 'Colmatage des passages', x: 'Un trou autour d’un tuyau relie deux cuisines aussi sûrement qu’une porte. Nous bouchons ce qui peut l’être pendant la visite et dressons la liste du reste pour le propriétaire ou le syndic. Dans un immeuble où des lots restent vides, c’est votre meilleure protection.' },
        { t: 'Ce que nous déconseillons', x: 'Le fumigène, surtout. Il pousse les insectes vers la gaine, donc vers l’appartement inoccupé où personne ne les verra, et il gâte l’appât posé ensuite. Même remarque pour la bombe aérosol vidée sous l’évier la veille du rendez-vous ([fumigène anti-cafard : le vrai bilan](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte aux habitants de Paris 4e',
      items: [
        { t: 'Une enquête d’escalier', x: 'Nous ne nous arrêtons pas à votre porte : étages, cave, commerce et logements fermés entrent dans le raisonnement.' },
        { t: 'Un tarif annoncé tôt', x: 'La photo, le nombre de pièces, puis un montant écrit. Vous décidez avant que quiconque se déplace.' },
        { t: 'Le respect des lieux', x: 'Boiseries, tomettes, pierre : la technique s’adapte au support et non l’inverse.' },
        { t: 'Des applicateurs formés', x: 'Certibiocide en règle, produits homologués, points de gel placés hors d’atteinte des enfants et des animaux.' },
        { t: 'Un rapport qui sert', x: 'Lisible par un syndic, un bailleur ou un propriétaire à distance, il indique où sont les accès et ce qu’il reste à fermer.' },
        { t: 'Des horaires de centre-ville', x: 'Avant l’ouverture d’une boutique, après le service d’un restaurant, un dimanche : le créneau suit votre activité.' },
      ],
    },
    attente: {
      titre: 'Cafards dans votre logement du 4e : quoi faire avant notre venue',
      faire: [
        'Photographier l’insecte **à côté d’une pièce de monnaie** pour l’échelle.',
        'Demander au **gardien** ou aux voisins quels appartements sont inoccupés.',
        'Faire couler l’eau dans les **siphons** peu utilisés.',
        'Mettre farine, biscuits et nourriture d’animaux dans des **récipients hermétiques**.',
        'Éponger **évier et douche** avant la nuit.',
      ],
      eviter: [
        'Vider un **aérosol** dans la gaine ou sous l’évier.',
        'Arracher un **coffrage ancien** pour voir ce qu’il y a derrière.',
        'Entreposer des **cartons** de livraison dans la cuisine.',
        'Déplacer un **appareil suspect** vers la cave ou le palier.',
        'Accuser un commerce ou un voisin **sans constat**.',
      ],
      note: 'À lire en patientant : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'Dans le 4e, trois éléments font varier le prix d’un traitement : la surface à traiter, l’espèce en cause et l’accès aux zones voisines (cave, gaine, logement fermé). Une photo et deux ou trois réponses par message nous permettent de chiffrer à distance.',
    garantie: {
      titre: 'Et si les cafards reparaissent après le traitement, dans votre logement du 4e ?',
      paras: [
        'La garantie court pendant **un an** sur les pièces traitées. Vous revoyez des blattes ? Prévenez-nous dès la première, sans rien pulvériser. Un technicien reprend l’enquête là où elle s’était arrêtée : appât consommé ou non, nouveau point d’eau, passage resté ouvert.',
        'Il arrive que le retour ait une cause extérieure au traitement : un propriétaire absent n’a pas fait ouvrir son logement, ou la cave n’a pas été traitée. Notre compte rendu le dit clairement. Il vous sert alors à relancer le **syndic** avec un document technique plutôt qu’avec une simple impression.',
      ],
    },
    pros: {
      titre: 'Restaurants, hôtels, boutiques et bureaux du 4e : prévenir les cafards toute l’année',
      intro: 'Le règlement européen 852/2004 demande aux exploitants du secteur alimentaire de disposer de procédures contre les nuisibles. Pour les autres activités, c’est l’image de l’établissement qui est en jeu, surtout dans un arrondissement aussi visité.',
      items: [
        { t: 'Cuisines et salons de thé', x: 'Inspection de la plonge, des vitrines froides et des arrivées de marchandises, gel dans les zones tièdes, passages consignés dans un registre ([plan de lutte pour un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Hôtels', x: 'Offices, lingerie, espace petit déjeuner, puis chambres au-dessus et au-dessous de celle qui est touchée. Intervention discrète, en accord avec la réception.' },
        { t: 'Boutiques et galeries', x: 'Peu de nourriture sur place, mais des cartons, une kitchenette et une cave : nous surveillons ces trois points et la porte sur cour.' },
        { t: 'Bureaux', x: 'Tisanerie, distributeur de boissons, corbeilles à déjeuner : un traitement au gel en dehors des heures de présence, avec des consignes simples pour l’équipe d’entretien.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement sans cafards dans Paris 4e, même en votre absence',
      items: [
        { t: 'Organiser le départ', x: 'Réfrigérateur vide, poubelle descendue, eau coupée, siphons remplis : une courte routine à répéter avant chaque longue absence.' },
        { t: 'Désigner un relais', x: 'Un gardien, un proche ou un voisin qui entre de temps en temps repère une fuite ou un insecte bien avant votre retour.' },
        { t: 'Fermer autour des tuyaux', x: 'Mastic sous l’évier et derrière les toilettes, plaque ajustée sur la trappe de gaine : l’appartement devient moins facile à rejoindre.' },
        { t: 'Trier ce qui entre', x: 'Un meuble chiné ou un petit appareil d’occasion se retourne et s’éclaire à la lampe avant de franchir le seuil.' },
        { t: 'Poser deux témoins', x: 'Un piège collant sous l’évier, un autre derrière le réfrigérateur. Datez-les au feutre pour savoir depuis quand ils sont en place.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 4e (75004) : appelez, nous fixons un créneau',
      paras: [
        'Des blattes en pleine salle avant l’ouverture, une chambre d’hôtel à relouer, un bébé qui rampe dans la cuisine : dites-le dès les premiers mots. Ces **urgences** passent devant les autres demandes, y compris le samedi et le dimanche.',
        'Le numéro est le **07 68 07 72 19**, et WhatsApp accepte vos photos à toute heure. Notre **exterminateur** arrive de Saint-Maurice avec gel, vapeur et pulvérisateur, afin de commencer le traitement dès la première visite. Une adresse précise, un code d’entrée et le nom du gardien nous font gagner du temps dans les cours du Marais.',
      ],
    },
    mairieNote: 'Les 1er, 2e, 3e et 4e arrondissements partagent depuis 2020 une même mairie, **Paris Centre**. Pour des cafards dans un immeuble privé, commencez toutefois par le **propriétaire** ou le **syndic** : c’est à eux d’agir dans les caves, les gaines et les locaux communs. Si l’insalubrité s’installe malgré vos courriers, la mairie peut vous indiquer le service de la Ville à saisir.',
  },
}

export default fiche
