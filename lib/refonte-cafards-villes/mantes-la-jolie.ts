// Cafards à Mantes-la-Jolie (78200) : page écrite le 23/12/2026 pour la ville. Fil conducteur : le carnet (noter, dater, prévenir la bonne personne, suivre).
// Faits : geo.api.gouv.fr (78361), Insee RP 2023, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/mantes-la-jolie.txt).
// Écartés par prudence : passages sur la sécurité et la population du Val Fourré, chiffres manquants de l’article, calendrier de l’écoquartier, hôpital, caves voûtées du centre (non sourcées).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('78361', 'Mantes-la-Jolie')
const INSEE = { label: 'Insee, dossier complet, Mantes-la-Jolie (78361) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78361' }
const WIKI_MANTES = wiki('Mantes-la-Jolie', 'quartiers, reconstruction du centre après 1944, Gassicourt, Val Fourré, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une date, une pièce, une photo : trois lignes dans un carnet valent mieux que trois bombes insecticides. À Mantes-la-Jolie, où plus de huit logements sur dix sont des appartements, un cafard se combat aussi avec de l’information, celle que l’on donne au bailleur, au syndic, au voisin et au technicien. Commencez à noter, nous faisons le reste.',
  societe: {
    titre: 'Société de désinsectisation à Mantes-la-Jolie (78200) : des faits notés, puis un traitement ciblé',
    paras: [
      'Mantes-la-Jolie rassemble **43 526 habitants** sur **9,43 km²** et compte **14 884 appartements** pour 3 068 maisons (Insee, 2023). Dans un appartement, une question revient sans cesse : suis-je le seul ? Elle décide de tout, du nombre de visites comme de la personne à prévenir. On n’y répond pas au jugé. On y répond avec des observations datées, étage par étage.',
      'Voilà la méthode de notre **société de désinsectisation**. Avant la visite, vous notez ce que vous voyez. Pendant la visite, le technicien ajoute ce que vous ne pouviez pas voir : dépôts au fond d’un rail de tiroir, mues derrière un four, capsules vides dans un coffre. Après la visite, le document sert encore, parce qu’il permet de comparer la première semaine et la cinquième. Le traitement cesse d’être une affaire d’impressions.',
      'Mantes est à l’ouest de l’Île-de-France et notre base à **Saint-Maurice**, au sud-est de Paris. Nous préparons donc chaque déplacement avec vos photos, pour arriver avec le bon matériel, sept jours sur sept et sans supplément le soir. Autre insecte, autre page : [punaises de lit à Mantes-la-Jolie](/punaises-de-lit/mantes-la-jolie), [puces à Mantes-la-Jolie](/puces/mantes-la-jolie), [acariens à Mantes-la-Jolie](/acariens/mantes-la-jolie), [fourmis à Mantes-la-Jolie](/fourmis/mantes-la-jolie). Pour un rongeur, voyez [souris à Mantes-la-Jolie](/souris/mantes-la-jolie).',
    ],
  },
  chiffres: [
    { valeur: '67,5 %', texte: 'des ménages mantais sont locataires (11 540 sur 17 085). Pour eux, le premier geste n’est pas d’acheter un produit, c’est d’écrire au bailleur.', source: INSEE },
    { valeur: '9 528', texte: 'enfants de moins de 15 ans vivent à Mantes-la-Jolie, soit 21,9 % de la population. L’emplacement des appâts se décide en pensant à eux.', source: INSEE },
    { valeur: '7 jours ou plus', texte: 'avant qu’un gel appât fasse nettement baisser le nombre de blattes. Inscrivez la date de pose, elle évitera de juger trop tôt.', source: UC_IPM },
    { valeur: '3 mm', texte: 'environ à la naissance, sans ailes et de couleur sombre : une jeune blatte germanique passe pour une poussière tant qu’elle ne bouge pas.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Le carnet des quartiers : que noter contre les cafards à Mantes-la-Jolie, de Saint-Maclou au Val Fourré',
    intro: 'D’est en ouest, la ville passe d’un centre dense et commerçant aux pavillons de Gassicourt, puis au grand ensemble du Val Fourré ; plus loin s’étendent les Hautes Garennes, un secteur que Wikipédia décrit comme non urbanisé. À chaque secteur, sa ligne à ajouter au carnet.',
    zones: [
      {
        nom: 'Autour de la tour Saint-Maclou : noter les jours de livraison',
        texte: 'Le centre-ville est décrit par Wikipédia comme **dense et commercial**. Si vous habitez au-dessus d’une boutique ou d’un restaurant, relevez les jours où vous voyez des insectes et ceux où les marchandises arrivent. Une coïncidence n’est pas une preuve, mais elle indique au technicien quel mur éclairer. Côté commerce, nous vérifions la réserve et l’endroit où les cartons attendent. Côté logement, la cuisine et les passages de tuyaux dans le plancher.',
        photo: photoVille('mantes-la-jolie', 'saint-maclou.jpg', 'La tour Saint-Maclou à Mantes-la-Jolie, haute tour gothique isolée sur une place', 'La **tour Saint-Maclou**, au centre : entre commerces et logements, un relevé de dates aide à trouver le bon mur.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_%2878%29_Tour_Saint-Maclou_469.jpg'),
      },
      {
        nom: 'Près de la Seine : noter la pièce la plus froide',
        texte: 'Les bombardements de **1944** ont détruit une grande partie du centre historique, puis les anciens bas-quartiers du bord de Seine ont laissé la place, au début des années 1960, à des immeubles disposés en barres et en plots. Le bâti change donc d’une rue à l’autre, mais un local en contrebas se contrôle toujours sur les mêmes points : température, humidité, bonde, regard. Écrivez laquelle de vos pièces ou de vos caves reste fraîche en été, c’est là que nous chercherons une **blatte orientale**.',
        photo: photoVille('mantes-la-jolie', 'quai-cordeliers.jpg', 'Le quai des Cordeliers à Mantes, bordé d’arbres au-dessus de la Seine', 'Le **quai des Cordeliers** : près du fleuve, on note l’état des caves et des évacuations avant celui des placards.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Quai_des_Cordeliers_%C3%A0_Mantes.jpg'),
      },
      {
        nom: 'Gassicourt : noter ce qui sort du garage',
        texte: 'Ancien village rattaché à Mantes en **1930**, Gassicourt mêle maisons bourgeoises, pavillons et quelques immeubles d’environ quatre étages construits près des axes. Dans une maison, il n’y a pas de voisin de palier à interroger. Le carnet suit plutôt les objets : sac de croquettes, glacière, barbecue électrique, réfrigérateur d’appoint. Si les blattes sont apparues après la remise en service de l’un d’eux, nous commençons par lui. La visite débute donc par la porte du garage, pas par celle de l’entrée.',
        photo: photoVille('mantes-la-jolie', 'sainte-anne-facade.jpg', 'La façade de l’église Sainte-Anne de Gassicourt à Mantes-la-Jolie', 'L’église **Sainte-Anne**, au cœur de Gassicourt : dans les maisons du quartier, le garage et la buanderie passent avant les chambres.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_-_%C3%89glise_Sainte-Anne_de_Gassicourt03.jpg'),
      },
      {
        nom: 'Le Val Fourré : noter l’étage et le côté de la cuisine',
        texte: 'Les premiers bâtiments du **Val Fourré** datent de **1963**, et ses secteurs portent les noms des Peintres, des Médecins, des Explorateurs ou des Aviateurs. Dans un immeuble de ce type, deux informations font gagner du temps : l’étage, et le mur sur lequel est posé l’évier. Trois voisins qui donnent la même réponse désignent une gaine. Le relevé part alors chez le gestionnaire, qui peut faire contrôler les logements concernés au lieu de répondre à chacun séparément.',
        photo: photoVille('mantes-la-jolie', 'val-fourre.jpg', 'Des immeubles du quartier du Val Fourré à Mantes-la-Jolie', 'Le **Val Fourré** : un étage et un mur notés par plusieurs voisins suffisent à situer une gaine à contrôler.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_Val_Fourre01.jpg'),
      },
      {
        nom: 'La gare et les voies : noter ce que l’on rapporte',
        texte: 'Les voies ferrées ferment la ville au sud, et la gare relie Mantes à Paris-Saint-Lazare. Repas à emporter, sac qui traîne sous un bureau, micro-ondes acheté à un collègue : un insecte peut faire le trajet avec vous. Rien d’alarmant, mais si votre lieu de travail connaît un problème de cafards, écrivez-le. Nous vous conseillerons de poser votre sac sur un carrelage dégagé, et de placer un piège à cet endroit précis.',
        photo: photoVille('mantes-la-jolie', 'gare.jpg', 'Le bâtiment voyageurs de la gare de Mantes-la-Jolie', 'La **gare de Mantes-la-Jolie** : un sac, une gamelle, un appareil acheté d’occasion, l’insecte voyage sans billet.', 'Tomtom24', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_sncf_mantes_la_jolie.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Fiches d’identité des cafards de Mantes-la-Jolie : taille, couleur, lieu, conduite à tenir',
    intro: 'Quatre fiches à garder sous la main. Pour chacune, écrivez dans votre carnet ce que vous avez vu, même incomplet : « petit, clair, sous l’évier, mardi soir » suffit déjà à orienter la visite.',
    items: [
      {
        nom: 'Fiche 1 : blatte germanique',
        texte: 'Taille : **13 à 16 mm**. Couleur : brun clair, avec deux raies foncées à l’avant. Lieu : cuisine, salle de bains, électroménager. Habitude : sort la nuit, court vers l’ombre. Conduite à tenir : photographier, ne pas pulvériser, repérer la fente où elle disparaît. C’est l’espèce que nous cherchons en premier dans un appartement.',
        photo: { ...PH_GERMANIQUE, legende: 'Fiche 1, la **blatte germanique** : claire, rapide, avec deux raies foncées bien visibles de dessus.' },
      },
      {
        nom: 'Fiche 2 : blatte orientale',
        texte: 'Taille : **18 à 29 mm**. Couleur : marron foncé à noir, reflets brillants. Lieu : cave, égout, canalisation. Habitude : marche lentement, ne vole pas. Conduite à tenir : signaler au gestionnaire si elle vient d’une partie commune, et noter la bonde la plus proche. Un gel posé dans la cuisine ne changera rien si la bête vit deux niveaux plus bas.',
        photo: { ...PH_ORIENTALE, legende: 'Fiche 2, la **blatte orientale** : grande, noire, brillante, à signaler avec l’emplacement de l’évacuation voisine.' },
      },
      {
        nom: 'Fiche 3 : oothèque',
        texte: 'Taille : **6 mm** environ pour l’espèce germanique. Contenu : une trentaine d’œufs en général, de **18 à 50**. Lieu : portée par la femelle, puis abandonnée vide près de l’abri. Conduite à tenir : ramasser avec un ruban adhésif, coller dans le carnet, dater. Ce petit objet ridicule prouve une reproduction ([tout sur les oothèques](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Fiche 3, l’**oothèque** : une fois vide, elle se colle dans le carnet comme une pièce à conviction.' },
      },
      {
        nom: 'Fiche 4 : jeunes blattes',
        texte: 'Taille : à partir de **3 mm**. Couleur : sombre, sans ailes. Lieu : à quelques centimètres du refuge. Habitude : se regroupent. Conduite à tenir : compter approximativement, photographier de près et ne rien déplacer. Un enfant les remarque parfois avant les adultes, parce qu’il regarde le sol ([bébé cafard : l’identifier](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Fiche 4, de **jeunes blattes germaniques** : leur nombre se note, leur emplacement encore plus.' },
      },
    ],
  },
  local: {
    titre: 'Familles, locations, immeubles bas ou hauts : ce que les cafards trouvent dans les logements mantais',
    paras: [
      'L’espace est compté dans certains logements. À Mantes-la-Jolie, l’Insee calcule **1,3 pièce par personne** en moyenne, et **2 684 familles** sont monoparentales. Quand un seul adulte gère les repas, les devoirs et les lessives, tirer le four toutes les semaines n’est pas réaliste. Nous adaptons donc nos demandes : libérer un meuble, fermer les paquets, essuyer l’évier. Trois tâches de quelques minutes, pas une journée de ménage.',
      'Les **trois-pièces** arrivent en tête, avec **5 083 résidences principales**, suivis des quatre-pièces, 4 397. Dans ces surfaces, la cuisine n’est jamais bien loin des autres pièces. L’évier, le chauffe-eau et le lave-linge peuvent partager deux mètres de mur. Une blatte germanique y dispose de chaleur et d’eau sans jamais traverser une pièce. Le technicien dessine ce mur au dos de la fiche, avec chaque appareil, et indique au crayon où le gel a été déposé.',
      'Les logements mantais n’ont pas tous le même âge. L’Insee attribue **5 710 résidences principales** à la période 1946-1970, 4 731 aux vingt années suivantes et **2 336** aux années 2006 à 2020. Un immeuble récent du bord de Seine ou de Gassicourt n’est pas exempté : une cuisine livrée neuve reçoit elle aussi des cartons, des meubles et des appareils venus d’ailleurs. La date du bâtiment nous dit où regarder ; elle ne dit pas s’il y a des insectes.',
      'Enfin, le silence coûte cher. On se tait parfois par gêne, alors que la propreté n’explique pas tout. Parler de cafards à son voisin, c’est lui donner l’occasion de vérifier avant que la colonie ne s’étende. Un mot neutre suffit : « J’ai trouvé un insecte sous l’évier le 12, avez-vous vu quelque chose ? » S’il répond non, posez-lui un piège. S’il répond oui, vous venez de gagner plusieurs semaines ([causes et solutions en appartement](/blog/cafards-appartement-causes-solutions)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Mantes-la-Jolie (78200) : le calendrier, de la semaine zéro à la semaine cinq',
    etapes: [
      { t: 'Semaine zéro : votre relevé, notre devis', x: 'Vous envoyez vos photos et vos notes par WhatsApp. Nous identifions l’espèce, posons deux ou trois questions et préparons un devis gratuit. Le traitement débute à **120 € TTC pour un T1 ou un T2**. Pour un logement plus grand, un commerce ou une cage d’escalier, le chiffre dépend du relevé ([ce qui fait varier le tarif](/tarifs/cafards)).' },
      { t: 'Semaine un : la première visite', x: 'Le technicien confronte vos notes à ses propres constats, puis traite. Le **gel appât** va dans les rails, les charnières et les coffres. La **vapeur sèche** s’attaque aux joints. L’**insecticide professionnel** intervient quand plusieurs refuges sont actifs, appliqué par un titulaire du **Certibiocide** pendant que la pièce est vide.' },
      { t: 'Semaines deux et trois : vous tenez le carnet', x: 'Photographiez chaque piège le même jour de la semaine. Ne le changez pas de place. Des insectes lents ou retournés annoncent que l’appât travaille. Si, au contraire, les captures augmentent d’un seul côté, prévenez-nous : le mur voisin est peut-être en cause.' },
      { t: 'Semaines quatre et cinq : le bilan', x: 'Les derniers œufs ont eu le temps d’éclore, le résultat devient lisible. La visite de contrôle a lieu si votre devis la mentionne. Nous fermons les passages repérés, remettons l’attestation et rappelons la **garantie d’un an** sur les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Mantes-la-Jolie (78200) : cinq pages de carnet, en guise d’exemples',
    cas: [
      { t: 'Exemple imaginé : « lundi, deux sous l’évier, un au plafond »', x: 'Une locataire du Val Fourré note tout pendant dix jours. Le plafond l’intrigue : il borde le coffre des tuyaux. Le voisin du dessus, interrogé, cherche et trouve. Le bailleur reçoit deux relevés identiques et programme les deux logements à la même date. Sans le carnet, on aurait traité une seule cuisine.' },
      { t: 'Exemple imaginé : « jeudi, sortie du four pendant la cuisson »', x: 'À Gassicourt, une famille voit des blattes fuir la chaleur. Elles se cachent derrière la façade du four. L’appareil est débranché, refroidi, puis avancé. Le gel est posé dans le meuble qui l’entoure, jamais dans l’enceinte où l’on cuit.' },
      { t: 'Exemple imaginé : « samedi, une noire dans le local à vélos »', x: 'Une copropriété du centre croit à une invasion. Les pièges montrent une seule espèce, orientale, et un seul angle, près d’un regard mal posé. Le syndic fait refermer le regard et traiter le bas des murs. Aucun appartement n’a eu besoin d’intervention.' },
      { t: 'Exemple imaginé : « mercredi, dans le cartable »', x: 'Un parent découvre un jeune insecte au fond du sac d’école, avec des biscuits écrasés. Le cartable est vidé dehors, aspiré, puis suspendu. Deux pièges restent vides dans la cuisine pendant trois semaines : rien ne s’est installé, et nous n’avons rien à traiter.' },
      { t: 'Exemple imaginé : « dimanche, avant l’ouverture de la boutique »', x: 'Un commerçant alimentaire aperçoit une blatte près de sa vitrine froide. Il photographie, isole les denrées ouvertes et retrouve le bon de la dernière livraison. L’appât est placé au moteur, le relevé rejoint le classeur d’hygiène, et le fournisseur est prévenu.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards en location à Mantes-la-Jolie : le bon courrier, à la bonne personne, au bon moment',
    paras: [
      'Deux ménages mantais sur trois louent leur logement, et **6 247** d’entre eux occupent un HLM loué vide (Insee, 2023). La loi du 6 juillet 1989, article 6, s’applique dans le parc privé comme dans le parc social : le bailleur doit remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Le courrier part donc chez lui, ou chez le gestionnaire indiqué sur votre avis d’échéance.',
      'Un bon courrier tient en cinq lignes : votre adresse avec l’étage, la date de la première observation, les pièces concernées, les photos jointes, la question « quand un passage est-il prévu ? ». Demandez une réponse écrite et laissez entrer le technicien envoyé. Le loyer continue d’être versé pendant ces échanges. Sans réponse, l’**ADIL** vous explique gratuitement les recours, et un **conciliateur de justice** peut proposer une solution amiable, que chacun reste libre d’accepter.',
      'Pour les **5 240 ménages propriétaires**, le partage est différent. Votre appartement est à votre charge, la gaine, le hall et le local à déchets à celle de la copropriété, par l’intermédiaire du **syndic**. La désinsectisation des parties communes peut ensuite figurer dans les charges récupérables auprès d’un locataire, selon service-public.fr. Conservez votre carnet : il montre si l’insecte est né chez vous ou venu du couloir ([le détail des responsabilités](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Que faut-il écrire exactement quand on voit un cafard à Mantes-la-Jolie ?', a: 'La date, l’heure, la pièce, la taille approximative et l’endroit où l’insecte a disparu. Ajoutez l’étage et une photo si possible. Quatre ou cinq observations suffisent pour orienter une visite. Un simple téléphone convient, inutile d’acheter un cahier.' },
    { q: 'J’habite une tour du Val Fourré : le bailleur doit-il traiter tout l’immeuble ?', a: 'Pas nécessairement. Le périmètre se décide à partir des signalements et des captures. Lorsque des logements superposés sont touchés, un traitement commun est bien plus logique que des visites dispersées. Votre relevé, rapproché de celui des voisins, aide le gestionnaire à choisir les bons étages.' },
    { q: 'Mon bailleur envoie déjà une entreprise : puis-je vous appeler quand même ?', a: 'Oui pour un avis ou une identification sur photo. Avant tout nouveau produit, laissez cependant finir le traitement en cours : superposer deux appâts ou ajouter un aérosol brouille le résultat. Demandez à l’entreprise le compte rendu et la date du prochain contrôle.' },
    { q: 'Les cafards du restaurant d’en bas montent-ils dans les appartements du centre-ville ?', a: 'Ils le peuvent si un passage existe entre les deux, par exemple autour d’un conduit. L’inverse est vrai aussi : un appartement peut infester un commerce. Seuls des pièges posés de chaque côté permettent de trancher. L’exploitant est par ailleurs tenu d’avoir des procédures de lutte contre les nuisibles.' },
    { q: 'Les immeubles neufs du bord de Seine peuvent-ils avoir des cafards ?', a: 'Oui. Un bâtiment récent n’a pas d’insectes à lui, mais les déménagements en apportent. La première année est la bonne période pour refermer les passages de tuyaux et contrôler les appareils. Signalez les défauts d’étanchéité au constructeur ou au syndic tant que les recours liés à la livraison sont ouverts.' },
    { q: 'À Gassicourt, faut-il traiter le jardin contre les cafards ?', a: 'Non en règle générale. La blatte germanique vit à l’intérieur. Pour une blatte orientale, on s’intéresse au pied de la maison, aux regards et à la cave, pas à la pelouse. Pulvériser des plates-bandes ne protégerait pas la cuisine et toucherait d’autres insectes.' },
    { q: 'La blatte trouvée près du lac de Gassicourt est-elle la même que chez moi ?', a: 'Probablement pas. Dehors vivent d’autres insectes bruns, y compris des espèces qui ne s’installent pas dans nos logements. Une photo de dessus, nette, avec un repère de taille, nous permet de répondre. Tant que rien n’est vu à l’intérieur, il n’y a pas de traitement à prévoir.' },
    { q: 'Comment expliquer aux enfants qu’il ne faut pas toucher aux pièges ?', a: 'Montrez-leur l’endroit une fois, expliquez que c’est une colle, et confiez-leur une mission : prévenir s’ils voient un insecte. Nous installons de toute façon pièges et gel hors d’atteinte, derrière les appareils ou dans des meubles fermés. Pour les plus petits, dites-nous à quelle hauteur ils accèdent.' },
    { q: 'Vais-je connaître le prix avant que vous veniez jusqu’à Mantes ?', a: 'Oui. Le devis est établi avant la visite, à partir de vos photos, et rien ne commence sans votre accord. Le tarif de départ est de **120 € TTC pour un T1 ou un T2**. La distance nous pousse surtout à bien préparer le matériel ([page des tarifs](/tarifs/cafards)).' },
    { q: 'Je vis seul avec des enfants et peu de temps : quel est le minimum à préparer ?', a: 'Trois choses : le meuble sous l’évier vidé, la nourriture ouverte dans des boîtes, l’accès au réfrigérateur dégagé. Le reste peut attendre notre arrivée. Nous préférons une cuisine habitée et honnête à un grand rangement de dernière minute qui efface les traces.' },
    { q: 'Au bout de combien de temps pourrai-je refermer mon carnet ?', a: 'Attendez cinq semaines après la pose de l’appât, avec des pièges vides sur les deux dernières. Ce délai laisse aux œufs présents le temps d’éclore, puisque l’incubation dure environ trente jours. Conservez tout de même vos notes pendant la garantie.' },
    { q: 'Un cafard mort dans la cuisine, est-ce une bonne ou une mauvaise nouvelle ?', a: 'Après un traitement, c’est attendu. Sans traitement, c’est un indice qui mérite deux pièges et quelques nuits de patience. Regardez sa taille et sa couleur, puis conservez-le dans un sachet. Un insecte complet s’identifie bien mieux qu’un insecte écrasé.' },
    { q: 'Peut-on attraper une maladie à cause des cafards ?', a: 'L’effet que nos sources décrivent concerne les allergies : leurs débris contiennent des allergènes qui peuvent aggraver l’asthme. Par prudence, jetez aussi les aliments qu’ils ont touchés et lavez les surfaces. Pour une question de santé, votre médecin ou votre pharmacien reste le bon interlocuteur.' },
    { q: 'Pourquoi en ai-je encore vu un hier alors que le gel est posé depuis cinq jours ?', a: 'Parce que cinq jours ne suffisent pas. L’université de Californie évoque **sept jours et plus** pour une baisse nette. Notez-le, vérifiez qu’il ne s’agit pas d’un jeune, et patientez. En revanche, si les gouttes ont disparu, dites-le-nous : l’appât a peut-être besoin d’être complété.' },
    { q: 'Le chat a vidé un piège collant : que faire ?', a: 'Retirez doucement la colle des poils avec un peu d’huile alimentaire, puis lavez, et appelez votre vétérinaire si l’animal en a avalé. Replacez ensuite un piège derrière un appareil ou sous une boîte percée. Signalez-nous la présence d’un animal curieux avant la visite, nous choisirons d’autres emplacements.' },
    { q: 'Êtes-vous disponibles en urgence à Mantes-la-Jolie le dimanche ?', a: 'Oui, notre numéro répond tous les jours, le **07 68 07 72 19**. Le délai dépend de la route et des visites en cours ; nous vous le donnons sans l’enjoliver. En **urgence**, décrivez d’abord la personne fragile ou le commerce concerné, nous commencerons par des mesures à prendre immédiatement.' },
    { q: 'Vaut-il mieux jeter un meuble de cuisine infesté ?', a: 'Rarement. Un meuble solide se traite, surtout s’il est accessible. S’il doit partir, emballez-le avant de le sortir et inscrivez « infesté » dessus, afin que personne ne le récupère sur le trottoir. Faites traiter la cuisine d’abord, sinon la colonie se déplacera vers le meuble suivant.' },
    { q: 'Un hôtel ou un foyer mantais peut-il vous confier un suivi régulier ?', a: 'Oui, avec un contrat établi sur devis. Nous fixons les zones, la fréquence des contrôles et le nom du référent sur place. Chaque passage laisse une trace : pièges relevés, produit employé, points à corriger. Les Ehpad et les foyers reçoivent un protocole adapté à leurs résidents.' },
    { q: 'Les communes voisines de Mantes ont-elles une page cafards ?', a: 'Pas encore : Limay, Mantes-la-Ville, Buchelay ou Rosny-sur-Seine sont limitrophes, et nous pouvons y étudier votre demande par téléphone. En remontant la Seine, nos pages les plus proches sont [Les Mureaux](/cafards/les-mureaux) et [Poissy](/cafards/poissy). La vue d’ensemble est sur [cafards dans les Yvelines](/cafards/yvelines).' },
    { q: 'Pouvez-vous fournir un justificatif pour mon bailleur ou mon assurance ?', a: 'Nous remettons une attestation et une facture détaillée. Le bailleur y trouve l’espèce, les pièces et la date. Pour l’assurance, tout dépend de votre contrat : interrogez-la avant l’intervention, car nous ne pouvons pas vous dire si elle prend en charge ce type de dépense.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_MANTES,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Mantes-la-Jolie (78200), cafards : la fiche à coller sur le réfrigérateur',
      points: [
        '**Noter** : date, étage, pièce, taille. Quatre mots par observation suffisent.',
        '**Photographier** : l’insecte, puis l’endroit où il s’est réfugié.',
        '**Prévenir** : le bailleur en location, le syndic pour la gaine, le voisin dans tous les cas.',
        '**Ne pas pulvériser** : un aérosol disperse la colonie et gêne l’appât.',
        '**Compter** : traitement dès 120 € TTC en T1 ou T2, devis gratuit au-delà ([tarifs](/tarifs/cafards)).',
        '**Patienter** : premier effet net après une semaine au moins, bilan vers la cinquième.',
        '**Garder** : attestation, relevés, garantie d’un an.',
      ],
    },
    barometre: 'Un locataire, un trois-pièces, un enfant : l’Insee compte des ménages mantais, il ne recense pas les cafards. Ne lisez donc pas ces pourcentages comme un classement des quartiers. Ils nous servent à savoir à qui parler et comment préparer une visite, rien de plus.',
    interventionNote: 'La galerie placée plus loin rassemble des clichés pris pendant nos interventions. Comparez-les avec les vôtres : les dépôts sombres dans un angle se ressemblent d’une cuisine à l’autre. La page [cafards et blattes, notre service](/services/cafards-blattes) décrit l’ensemble de la prise en charge.',
    methodes: {
      titre: 'Choisir le traitement anti-cafards à Mantes-la-Jolie d’après ce que racontent vos relevés',
      intro: 'Peu de captures, captures d’un côté, captures partout, insecte noir en bas : chaque résultat appelle un outil. Voici notre grille de lecture, telle que le technicien vous l’expliquera.',
      items: [
        { t: 'Peu d’insectes, toujours au même endroit', x: 'Le **gel appât** seul peut suffire. L’université de Californie le place devant les pulvérisations pour l’efficacité. On en met peu, tout près de l’abri, et l’on garde la surface sèche autour.' },
        { t: 'Des traces dans un appareil ou un tiroir', x: 'La **vapeur sèche** nettoie et détruit à la fois, sans dépôt de produit. Elle convient aux rails, aux soufflets, aux charnières. Le tiroir est vidé, traité, essuyé, puis remis en place dans l’heure.' },
        { t: 'Des captures dans plusieurs pièces', x: 'La colonie s’est divisée. Un **insecticide professionnel**, appliqué dans les fentes et jamais sur les plans de travail, vient compléter l’appât. Les occupants sortent, la pièce est ventilée, la durée figure sur le compte rendu.' },
        { t: 'Un seul mur, toujours le même', x: 'Le problème est mitoyen. Nous proposons au gestionnaire de traiter les deux logements, puis nous fermons le passage. Reboucher d’un seul côté, sans prévenir, ne fait qu’envoyer les insectes ailleurs.' },
        { t: 'Une grande blatte noire au sous-sol', x: 'La recherche se déplace vers les bondes, les regards et le pied des murs. Un appât de cuisine n’est pas la bonne réponse ; une évacuation remise en état l’est bien davantage ([d’où viennent les blattes noires](/blog/cafard-noir-maison)).' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation et vos cafards de Mantes-la-Jolie : ce qui change concrètement',
      items: [
        { t: 'Vous parlez à quelqu’un qui a lu vos notes', x: 'Le technicien arrive en sachant où l’insecte a été vu. La visite commence au bon endroit.' },
        { t: 'Vous recevez un document utilisable', x: 'Clair, daté, sans jargon : il peut rejoindre le dossier d’un bailleur, d’un syndic ou d’un commerce.' },
        { t: 'Vous n’êtes pas jugé', x: 'Aucune remarque sur le ménage. Nous parlons d’eau, de chaleur, de passages et de gestes possibles.' },
        { t: 'Vos enfants sont pris en compte', x: 'Hauteur des appâts, jouets, sieste, allergies : nous posons ces questions avant d’ouvrir la valise.' },
        { t: 'Vous connaissez la qualification', x: 'Le **Certibiocide** est requis pour les insecticides professionnels, et nos techniciens le possèdent.' },
        { t: 'Vous choisissez votre jour', x: 'Mercredi avec les enfants, samedi, soirée ou dimanche : le tarif accepté ne varie pas.' },
      ],
    },
    attente: {
      titre: 'Cafards à Mantes-la-Jolie : la liste du soir, avant la visite du technicien',
      faire: [
        'Prendre la **même photo** de chaque piège, le même jour.',
        'Vider le **meuble de l’évier** et poser son contenu sur la table.',
        'Glisser un **mot daté** au voisin du dessus et à celui du dessous.',
        'Rincer les **biberons et les gourdes** avant la nuit.',
        'Garder le **numéro du gestionnaire** à portée de main.',
      ],
      eviter: [
        'Changer les **pièges de place** en cours de route.',
        'Décoller le **revêtement** ou percer un coffre soi-même.',
        'Donner à un proche un **appareil** pris dans la cuisine touchée.',
        'Mettre du **poivre ou des huiles** autour des points de gel.',
        'Attendre la **fin du bail** pour en parler.',
      ],
      note: 'Votre gel du commerce semble sans effet ? Les raisons possibles sont expliquées dans [pourquoi le gel ne marche pas](/blog/gel-anti-cafard-ne-marche-pas).',
    },
    tarifsIntro: 'Pour établir un prix juste à Mantes-la-Jolie, nous partons de vos relevés : nombre de pièces, espèce, logements concernés, présence d’une cave. Un traitement pour un seul appartement et une opération menée avec un gestionnaire font l’objet de deux devis distincts. Les deux sont gratuits et détaillés.',
    garantie: {
      titre: 'Garantie anti-cafards à Mantes-la-Jolie : douze pages de plus dans le carnet',
      paras: [
        'Une page par mois, une ligne par page : « rien vu » est la plus belle. Si une autre phrase s’impose, envoyez-la-nous avec une photo. Dans l’année qui suit, nous venons contrôler la pièce traitée et reprenons le traitement si la colonie n’a pas été éliminée. Vous n’avez pas à démontrer d’où vient l’insecte, c’est notre travail.',
        'Il arrive que la lecture du carnet révèle autre chose : un nouvel occupant à côté, une gaine ouverte par des travaux, un appareil reçu en cadeau. La **garantie d’un an** concerne les pièces traitées, pas le logement d’à côté, mais nous vous remettons alors un constat à transmettre au gestionnaire.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants, hôtel et bureaux mantais : un registre anti-cafards qui sert vraiment',
      intro: 'Un professionnel tient déjà des registres. Celui des nuisibles ne doit pas devenir un classeur mort : une page par passage, un plan, une action à faire. L’hôtel recensé par l’Insee dans la commune compte **44 chambres** ; une boutique, parfois une seule réserve. L’outil s’ajuste.',
      items: [
        { t: 'Restaurants et alimentation', x: 'Procédures écrites exigées par le règlement (CE) n° 852/2004, relevés datés, visite avant le service. Notre guide [restaurant : plan de lutte](/blog/restaurant-plan-lutte-nuisibles) donne la structure du dossier.' },
        { t: 'Hôtels', x: 'Une fiche par chambre signalée, l’office et la lingerie en plus. La chambre voisine et celle du dessous sont contrôlées avant de rouvrir.' },
        { t: 'Bureaux et commerces du centre', x: 'Tisanerie, réserve, local à déchets. Un référent reçoit le relevé, évitant que chacun ajoute son propre produit.' },
        { t: 'Foyers et Ehpad', x: 'Cuisine collective, salles communes, chambres : les horaires et les produits sont décidés avec l’équipe soignante ou éducative.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement, cinq lignes à relire contre les cafards à Mantes-la-Jolie',
      items: [
        { t: '« Goûter à table »', x: 'Une seule pièce pour les biscuits et les jus. Le canapé et les chambres restent sans miettes, donc sans intérêt.' },
        { t: '« Poubelle fermée, poubelle descendue »', x: 'Un sac noué posé une nuit sur le balcon ou le palier attire aussi. Descendez-le, même à moitié plein.' },
        { t: '« Tiroir du bas, une fois par mois »', x: 'Celui des sacs et des torchons. On le vide, on l’éclaire, on le remet. Deux minutes, et une réponse sûre.' },
        { t: '« Trou vu, trou signalé »', x: 'Autour d’un tuyau ou d’un radiateur, prévenez le propriétaire ou le gestionnaire. Un trou photographié se rebouche plus vite.' },
        { t: '« Occasion, inspection »', x: 'Avant d’acheter un appareil ou une table à langer, demandez à voir le dessous. Un vendeur sérieux comprend la question.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Mantes-la-Jolie (78200) : trois informations, un appel',
      paras: [
        'Un nouveau-né dans l’appartement, des insectes sur le plan de travail à midi, un contrôle d’hygiène annoncé : appelez sans attendre d’avoir rempli dix lignes. Trois informations suffisent dans une **urgence** : l’adresse avec l’étage, la pièce, la personne ou l’activité à protéger. Entre-temps, fermez la nourriture et tenez les enfants hors de la cuisine.',
        'Notre numéro, le **07 68 07 72 19**, fonctionne aussi sur WhatsApp. Un **exterminateur** vous rappelle pour préciser le matériel, puis vous indique quand il peut prendre la route vers Mantes. Le traitement commence par la pièce la plus sensible, et le reste du logement est contrôlé dans la foulée.',
      ],
    },
    mairieNote: 'Pour des cafards dans un logement, la mairie de Mantes-la-Jolie n’est pas le premier contact : écrivez au **bailleur**, au **gestionnaire** ou au **syndic**. Gardez vos relevés et vos courriers. Si l’hygiène de l’immeuble se dégrade sans réponse, ils appuieront un signalement auprès des services municipaux.',
  },
}

export default fiche
