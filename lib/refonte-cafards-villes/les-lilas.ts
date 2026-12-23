// Cafards aux Lilas (93260) : page refondue le 23/12/2026, écrite pour la ville.
// Faits : geo.api.gouv.fr et dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/les-lilas.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, RUTGERS_1322, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('93045', 'Les Lilas')
const INSEE = { label: 'Insee, dossier complet, Les Lilas (93045) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93045' }
const WIKI_LILAS = wiki('Les Lilas', 'géographie, histoire du lotissement, théâtre, métro')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'On visite un appartement près du métro, on signe, on pose les cartons, et le premier soir un insecte brun traverse le plan de travail. Aux Lilas, une question sur les cafards commence donc par une date : achat, emménagement, travaux, mise en location ? Selon le moment, la bonne réponse n’est pas la même. Nous vous aidons à la trouver, dans une maison de passage comme dans un immeuble de la rue de Paris.',
  societe: {
    titre: 'Société de désinsectisation aux Lilas (93260) : des cafards à chaque étape de la vie d’un logement',
    paras: [
      'La ville est petite, **1,26 km²**, et bien remplie : **23 843 habitants** y vivent, sur la colline qui porte le point culminant de la Seine-Saint-Denis (131 mètres). Tout y est proche, la mairie, le théâtre, les écoles, le métro 11. Les logements, eux, racontent des histoires variées. Une maison tenue par la même famille depuis trente ans et un atelier transformé l’année dernière n’exposent pas leurs occupants aux mêmes surprises.',
      'C’est pourquoi notre première question porte sur le calendrier. Un cafard trouvé le jour de la remise des clés oriente vers l’ancien occupant ou l’immeuble. Le même insecte, après une livraison de meubles, fait penser à un passager. Après l’ouverture d’une cloison, on cherche du côté de la gaine. Une **société de désinsectisation** qui connaît la date connaît déjà la moitié de l’enquête.',
      'Depuis **Saint-Maurice**, notre équipe vient aux Lilas toute la semaine, dimanche compris, et le tarif reste identique en soirée. D’autres nuisibles accompagnent parfois un emménagement ; consultez alors nos pages [punaises de lit aux Lilas](/punaises-de-lit/les-lilas), [souris aux Lilas](/souris/les-lilas) ou [fourmis aux Lilas](/fourmis/les-lilas).',
    ],
  },
  chiffres: [
    { valeur: '1 256', texte: 'ménages lilasiens occupaient leur logement depuis moins de deux ans, soit 11,5 % du total. Un emménagement est un bon moment pour contrôler une cuisine encore vide.', source: INSEE },
    { valeur: '9,5 %', texte: 'des logements des Lilas sont des maisons : 1 133, à côté de 10 680 appartements. Deux types d’habitat, donc deux manières d’inspecter.', source: INSEE },
    { valeur: '15 °C', texte: 'est le seuil sous lequel les nymphes de blatte germanique ne deviennent plus adultes. Une maison laissée froide ralentit la colonie, puis la remise en chauffe relance tout.', source: RUTGERS_1322 },
    { valeur: '30 œufs', texte: 'environ dans un seul étui de blatte germanique. Un meuble d’occasion peut donc transporter une génération complète sans qu’aucun insecte ne soit visible.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Du rond-point en étoile à l’ancienne fabrique : où regarder contre les cafards aux Lilas',
    intro: 'La commune, créée en **1867**, est née d’allées tracées dans un bois autour d’un rond-point. En quelques minutes de marche, on passe de la maison bourgeoise à la barre d’immeuble. Cinq arrêts pour comprendre ce qui change.',
    zones: [
      {
        nom: 'La place du Général-de-Gaulle : la maison que l’on achète',
        texte: 'Autour du rond-point d’origine, des maisons bourgeoises rappellent le premier lotissement. Avant l’achat, on regarde la toiture et la chaudière ; ouvrez aussi le placard sous l’évier et la trappe de la cave. Des traces sombres dans une charnière, un étui brun derrière une plinthe : ces indices tiennent sur une photo, et se discutent plus facilement avant la signature qu’après.',
        photo: photoVille('les-lilas', 'place-charles-de-gaulle.jpg', 'Le rond-point planté de la place du Général-de-Gaulle, un lampadaire et des maisons bourgeoises', 'La **place du Général-de-Gaulle** : lors d’une visite, ouvrez aussi la cave et le meuble d’évier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Charles_Gaulle_-_Les_Lilas_(FR93)_-_2020-10-14_-_2.jpg'),
      },
      {
        nom: 'La rue de Paris et le Garde-Chasse : habiter au-dessus d’un commerce',
        texte: 'Axe principal de la commune, la **rue de Paris** relie boutiques, immeubles et théâtre. Si votre cuisine se trouve au premier étage, demandez ce qu’il y a dessous et par où passent les évacuations. Nous contrôlons le plancher autour des tuyaux avant d’évoquer un quelconque commerce. Un voisinage n’est pas une preuve ; une capture au bon endroit commence à en être une.',
        photo: photoVille('les-lilas', 'garde-chasse.jpg', 'La façade Belle Époque du théâtre du Garde-Chasse aux Lilas', 'Le **théâtre du Garde-Chasse**, rue de Paris : dans l’axe commerçant, on vérifie le plancher et les évacuations.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_Garde_Chasse_Lilas_5.jpg'),
      },
      {
        nom: 'Le passage des Panoramas : la maison mitoyenne',
        texte: 'Pignon orange, façade rose, quelques pas de large : dans ce genre de passage, deux maisons peuvent partager un mur. Une maison individuelle peut alors avoir le même souci que sa voisine, comme deux appartements d’un même palier. Nous longeons le mur commun pièce par pièce, puis nous sortons vérifier l’abri à poubelles, le seuil et le pied des descentes d’eau.',
        photo: photoVille('les-lilas', 'passage-des-panoramas.jpg', 'Passage étroit entre un pignon orange et une façade rose, maisonnette à tuiles, coffret technique et lanterne en fonte, passage des Panoramas aux Lilas', 'Le **passage des Panoramas** : mitoyenne ne veut pas dire infestée, mais le mur commun se contrôle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Passage_Panoramas_-_Les_Lilas_(FR93)_-_2021-04-27_-_1.jpg'),
      },
      {
        nom: 'L’ancienne fabrique de boutons : l’atelier devenu habitation',
        texte: 'Dans un ancien atelier, la cuisine a pu être ajoutée bien après les murs, parfois loin de la première arrivée d’eau. Quand un volume a changé d’usage, demandez le plan des réseaux au vendeur ou au syndic. Sans plan, nous suivons les tuyaux à la lampe, repérons les coffrages et plaçons un piège à chaque changement de direction.',
        photo: photoVille('les-lilas', 'fabrique-boutons.jpg', 'L’ancienne fabrique de boutons à verrière aux Lilas', 'L’**ancienne fabrique de boutons** : dans un volume reconverti, on suit d’abord le chemin de l’eau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fabrique_Boutons_Lilas_-_Les_Lilas_(FR93)_-_2021-05-03_-_1.jpg'),
      },
      {
        nom: 'Le square Henri-Dunant : l’immeuble où l’on emménage',
        texte: 'Une longue barre d’immeuble, bordée de massifs d’arbustes. À l’arrivée dans un immeuble collectif, posez deux pièges avant même de monter les étagères : l’un près de la gaine, l’autre sous l’évier. S’ils restent vides, vous partez sur de bonnes bases. S’ils capturent, vous disposez d’une date précise à transmettre au bailleur ou au syndic.',
        photo: photoVille('les-lilas', 'square-henri-dunant.jpg', 'Allée de béton le long de massifs d’arbustes, borne d’éclairage et lampadaire devant une longue barre d’immeuble, square Henri-Dunant aux Lilas', 'Le **square Henri-Dunant** : deux pièges dès l’arrivée, et l’on sait à quoi s’en tenir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Henri_Dunant_-_Les_Lilas_(FR93)_-_2021-05-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Un insecte dans un carton de déménagement aux Lilas : est-ce un cafard, et lequel ?',
    intro: 'Lors d’un emménagement, on croise toutes sortes de petites bêtes : araignées de cave, coléoptères, poissons d’argent. Ces quatre portraits servent à isoler la blatte, puis à deviner si elle est arrivée avec vous ou si elle vous attendait.',
    items: [
      {
        nom: 'La petite brune qui voyage : blatte germanique',
        texte: 'De **13 à 16 mm**, brun clair, reconnaissable à ses deux bandes sombres placées derrière la tête. Elle vit dans les cuisines, les salles de bains et l’électroménager. C’est la candidate la plus sérieuse quand l’insecte sort d’un micro-ondes ou d’une machine à café apportés de l’ancien logement. Isolez l’appareil dans un sac fermé avant de le brancher.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : elle peut arriver avec la machine à café.' },
      },
      {
        nom: 'La grande noire qui était là : blatte orientale',
        texte: 'Avec ses **18 à 29 mm**, sa couleur foncée et sa démarche lente, elle se rattache aux caves, aux canalisations et aux égouts. Peu de chances qu’elle ait pris le camion. Si vous la croisez dans une maison ancienne ou un rez-de-chaussée, notez l’endroit exact : une bouche d’évacuation, un pied d’escalier, un soupirail racontent déjà son trajet.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : plutôt une habitante du sous-sol qu’une passagère.' },
      },
      {
        nom: 'La gousse brune collée au meuble : oothèque',
        texte: 'Six millimètres environ, une teinte brune, une allure de graine que l’on balaie sans y penser. Retournez les tiroirs d’une commode d’occasion avant de la monter : c’est là qu’un étui se fait oublier. La femelle germanique le porte sur elle presque jusqu’au bout, si bien qu’un étui déposé annonce une éclosion proche ou déjà passée.',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle et son **oothèque** : à chercher sous les tiroirs d’un meuble d’occasion.' },
      },
      {
        nom: 'Les petits points mobiles : jeunes blattes',
        texte: 'Ils mesurent **3 mm**, sont sombres et courent déjà vite. En découvrir plusieurs dans une cuisine à peine occupée signifie que des œufs ont éclos récemment, dans la pièce ou dans un appareil. Notez depuis combien de jours vous habitez là : comparée à une incubation d’environ trente jours, cette durée aide à dater l’infestation ([reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : rapprochez leur présence de votre date d’arrivée.' },
      },
    ],
  },
  local: {
    titre: 'Acheter, emménager, rénover, louer : quatre moments où les cafards se révèlent aux Lilas',
    paras: [
      '**La visite avant l’achat.** Les Lilas comptent **4 344 ménages propriétaires** de leur résidence principale. Une visite dure vingt minutes, mille questions s’y bousculent, et celle des insectes passe à la trappe. Demandez simplement si un traitement a eu lieu et s’il existe une attestation. Ouvrez le meuble d’évier avec l’accord du vendeur. En cas de doute sérieux, votre notaire vous dira comment en tenir compte avant de signer.',
      '**Le camion et les cartons.** Une cuisine se déballe en premier, et ses cartons traînent des semaines contre un mur tiède. Déballez plutôt sur une table claire, pliez le carton et sortez-le aussitôt. Les appareils méritent une minute chacun : grille arrière, bac à miettes, dessous. Ce contrôle est ennuyeux, mais il évite de confondre une blatte apportée et une colonie installée depuis longtemps dans l’immeuble.',
      '**Le chantier.** On abat une cloison, on dépose l’ancienne cuisine, et des insectes surgissent. Les travaux ne les ont pas créés : ils ont supprimé leur abri. C’est même un excellent moment pour nous appeler, car les fentes sont visibles et les tuyaux accessibles. Traiter puis reboucher avant la pose des nouveaux meubles demande moins d’efforts que de démonter une plinthe neuve six mois plus tard.',
      '**La mise en location.** Un logement vide de quelques semaines, un chauffage baissé, puis un locataire qui rallume tout : la chaleur revient et l’activité aussi. Sous 15 °C, les jeunes blattes germaniques n’atteignent plus l’âge adulte (université Rutgers), ce qui ne signifie pas que tout a disparu. Quelques pièges pendant la vacance informent le bailleur avant l’état des lieux, plutôt que le locataire après.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards aux Lilas (93260) : quatre rendez-vous, du premier message au logement refermé',
    etapes: [
      { t: 'Le premier message', x: 'Envoyez l’image de l’insecte, la surface et la date de votre arrivée ou de vos travaux. Pour un **T1 ou un T2**, le traitement débute **à 120 € TTC** ; une maison ou un atelier se chiffre sur devis, toujours gratuit ([nos tarifs cafards](/tarifs/cafards)).' },
      { t: 'La visite de repérage', x: 'Nous reconstituons l’histoire du logement avec vous, puis nous ouvrons : coffrages, trappes, dessous d’appareils, cave. Si des meubles attendent encore dans l’entrée, nous les examinons avant qu’ils ne rejoignent la cuisine.' },
      { t: 'Le traitement', x: 'Le **gel appât** se place en gouttes discrètes, la **vapeur sèche** nettoie les joints et les assemblages de meubles. Quand la situation l’exige, un technicien titulaire du **Certibiocide** applique un insecticide professionnel dans les fentes, pièce évacuée.' },
      { t: 'La fermeture du dossier', x: 'Au contrôle inscrit dans le devis, les pièges confirment ou non la fin de l’activité. On bouche alors les passages, idéalement avant la pose d’un plan de travail neuf. Une attestation et une **garantie d’un an** complètent votre dossier de logement.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards aux Lilas (93260) : cinq situations types, des clés aux derniers travaux',
    cas: [
      { t: 'Exemple type : une blatte le soir de l’emménagement', x: 'Un couple dort sur un matelas au sol, entouré de cartons. Un insecte sort du bloc cuisine laissé par l’ancien occupant. Nous suspendons le déballage de la vaisselle, inspectons le bloc et traitons ses angles. Les cartons, stockés dans la chambre du fond, sont contrôlés puis évacués un par un.' },
      { t: 'Exemple type : la maison de passage et son mur commun', x: 'Imaginons une cuisine adossée à celle de la voisine. Chacune accuse la cave de l’autre. Deux pièges posés face à face tranchent la question en une dizaine de jours. Les deux foyers sont traités dans la même matinée et le trou autour d’un ancien tuyau est enfin refermé.' },
      { t: 'Exemple type : la cuisine déposée un vendredi', x: 'Le plombier retire l’évier et découvre une dizaine de blattes. Le chantier s’arrête, les nouveaux meubles attendent dans le salon. Nous passons avant la reprise, posons l’appât dans les réservations et convenons avec l’artisan de l’ordre des opérations : traitement, contrôle, rebouchage, montage.' },
      { t: 'Exemple type : la commode chinée et ses occupants', x: 'Un meuble rapporté d’un vide-grenier dort depuis huit jours dans une chambre d’enfant. De minuscules insectes filent sous le tiroir du bas. Le meuble est isolé sur le balcon, nettoyé à la vapeur, puis surveillé. La cuisine, elle, reste indemne : le traitement s’est limité à une pièce.' },
      { t: 'Exemple type : le restaurant qui change de propriétaire', x: 'Un repreneur visite une salle rue de Paris. Avant de commander sa vaisselle, il fait vérifier le piano, la chambre froide et les siphons de sol. Le rapport de visite lui indique ce qui doit être assaini avant l’ouverture et sert de première page à son plan de maîtrise sanitaire.' },
    ],
  },
  quiPaie: {
    titre: 'Vendeur, bailleur, locataire, syndic : qui prend en charge les cafards aux Lilas selon la date ?',
    paras: [
      '**Vous louez.** Comme **6 360 ménages** de la commune (58,2 %, Insee), vous bénéficiez de la loi du 6 juillet 1989 : l’article 6 impose au bailleur un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Si vous voyez des cafards dès l’entrée dans les lieux, signalez-le immédiatement par écrit et demandez que cela figure avec l’état des lieux. Chaque jour qui passe rend l’origine plus difficile à établir.',
      '**Vous venez d’acheter.** Vous décidez du traitement de vos pièces. Si vous pensez que l’infestation vous a été cachée, rassemblez les photos et les échanges, puis parlez-en au notaire ou à l’**ADIL** avant toute démarche : la réponse dépend du dossier, et nous ne sommes pas juristes. De notre côté, nous pouvons décrire ce que nous observons, sans dater avec certitude l’arrivée des insectes.',
      '**L’immeuble est concerné.** Gaine, cave commune, local à poubelles : prévenez le **syndic**, qui organise l’intervention. La désinsectisation des parties communes compte parmi les **charges récupérables** auprès des locataires (service-public.fr). Si les échanges se bloquent, un **conciliateur de justice** peut aider à renouer le dialogue. Le détail figure dans notre article [qui paie en cas de nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je viens d’emménager aux Lilas et je vois un cafard : que faire dans les premières 24 heures ?', a: 'Photographiez-le avec la date, prévenez votre propriétaire ou le syndic par écrit, puis arrêtez de déballer la cuisine. Posez un piège sous l’évier et un autre près de la gaine. Gardez les cartons fermés, loin des appareils. Ces gestes préservent les indices et évitent de disperser les insectes.' },
    { q: 'Combien coûte un traitement anti-cafards aux Lilas ?', a: 'Nos interventions démarrent **à 120 € TTC** pour un studio, un T1 ou un T2. Les maisons, ateliers et grands appartements reçoivent un devis gratuit, établi selon la surface et les accès. Le document indique les visites comprises et la durée de la garantie ([grille complète](/tarifs/cafards)).' },
    { q: 'L’ancien occupant peut-il m’avoir laissé des cafards ?', a: 'Oui, c’est possible, surtout si le logement comprenait une cuisine meublée. Mais une blatte peut aussi être venue avec vos affaires ou par une gaine. Regardez où se trouvent les traces les plus anciennes : fond de placard, charnières, moteur du réfrigérateur resté sur place. Leur emplacement parle davantage que la date seule.' },
    { q: 'Comment vérifier un appartement des Lilas avant de l’acheter ?', a: 'Ouvrez le meuble d’évier, regardez les charnières, la plinthe et le pourtour des tuyaux, puis demandez si un traitement a déjà eu lieu. Avec l’accord du vendeur, une visite de contrôle peut compléter ces observations. Elle décrit l’état constaté ce jour-là et ne vaut pas promesse pour l’avenir.' },
    { q: 'Ma maison est dans un passage pavé : les cafards viennent-ils de la voie ?', a: 'Rien ne l’indique au départ. Une blatte germanique vit dans les cuisines, pas entre les pavés. Si l’insecte est noir et lent, nous examinons la cave, le soupirail et les évacuations. Le mur mitoyen fait aussi partie du contrôle, car deux maisons accolées peuvent partager un trou de tuyau.' },
    { q: 'Nous rénovons la cuisine : faut-il traiter les cafards avant ou après les travaux ?', a: 'Entre les deux, si possible. Une fois les anciens meubles déposés, les refuges deviennent visibles et l’appât se place facilement. Le rebouchage suit, puis le montage de la cuisine neuve. Prévenez vos artisans : une pulvérisation de leur part ou un nettoyage du gel compromettrait le résultat.' },
    { q: 'Un loft dans un ancien atelier des Lilas est-il plus difficile à traiter ?', a: 'Plus long à inspecter, pas forcément plus difficile à traiter. Un grand volume a peu de cuisines, donc peu de points tièdes. Il faut en revanche suivre les tuyaux sur toute leur longueur. Une nacelle n’est pas nécessaire : une blatte de cuisine vit près de l’eau et de la nourriture, pas sous la verrière.' },
    { q: 'La station Mairie des Lilas ou le métro peuvent-ils apporter des blattes chez moi ?', a: 'Nous n’avons aucun élément pour le dire. Votre sac peut transporter un insecte depuis n’importe quel lieu, mais une colonie a besoin d’un abri durable. Cherchez donc la source chez vous, dans la gaine ou chez un voisin immédiat. Secouer son sac ne remplace pas un piège sous l’évier.' },
    { q: 'Notre enfant fait de l’asthme : les cafards peuvent-ils aggraver ses crises ?', a: 'Oui, leurs allergènes peuvent aggraver un asthme. Signalez-le-nous dès l’appel et consultez son médecin pour la partie médicale. Nous privilégions des appâts placés hors de portée. Une fois l’activité terminée, un nettoyage humide des placards retire les résidus que les insectes ont laissés.' },
    { q: 'Peut-on dormir dans la maison après le traitement des cafards ?', a: 'Après une pose de gel, oui, dès le premier soir. Si une pièce a été pulvérisée, elle reste fermée puis aérée pendant la durée indiquée par le technicien. Avec un nourrisson, une femme enceinte ou un animal, prévenez-nous avant le rendez-vous afin de choisir les produits et l’horaire.' },
    { q: 'J’ai acheté un réfrigérateur d’occasion : comment être sûr qu’il n’abrite rien ?', a: 'Laissez-le débranché dans l’entrée ou sur un balcon et inspectez la grille, le bac et le compartiment du moteur avec une lampe. Glissez un piège dessous pendant quelques jours. Au moindre insecte, ne le rentrez pas dans la cuisine et envoyez-nous une image du compartiment.' },
    { q: 'Le froid d’une maison vide aux Lilas suffit-il à éliminer les cafards ?', a: 'Non, pas de façon fiable. Sous 15 °C, les jeunes de la blatte germanique n’arrivent plus au stade adulte, d’après l’université Rutgers. Cela freine la colonie, sans garantir la mort des insectes ni celle des œufs. Une cave ou un mur tiède peut rester accueillant. Mieux vaut poser des pièges avant de remettre le chauffage.' },
    { q: 'Je loue un logement meublé aux Lilas : comment éviter une mauvaise surprise entre deux locataires ?', a: 'Installez trois pièges le jour du départ et relevez-les avant l’arrivée suivante. Faites vider le bac du réfrigérateur et contrôler les joints du four. En cas de capture, traitez pendant la vacance : le logement est accessible et personne n’est gêné. Gardez l’attestation avec l’état des lieux.' },
    { q: 'Un immeuble récent des Lilas peut-il avoir des cafards ?', a: 'Oui. L’Insee recense 916 résidences principales achevées entre 2006 et 2020 dans la commune, et l’âge d’un bâtiment ne ferme pas la porte à une blatte apportée dans un carton. Dans le neuf, nous regardons surtout les gaines, les parkings et les réservations restées ouvertes derrière les meubles.' },
    { q: 'Que valent les plaquettes et diffuseurs « anti-cafards » vendus pour les emménagements ?', a: 'Un diffuseur ne remplace pas une recherche de refuge, et rien ne permet de compter sur lui pour protéger une cuisine. Une boîte appât peut aider si elle se trouve près de l’abri. Avant d’acheter, identifiez l’insecte : le meilleur produit ne sert à rien sur la mauvaise cible.' },
    { q: 'Les cafards de la cuisine peuvent-ils gagner les chambres ?', a: 'Oui, quand la colonie grandit ou qu’un produit la dérange. Les cartons de déménagement restés au pied du lit leur offrent un relais tout trouvé. Débarrassez-les vite et évitez de manger dans la chambre. Un piège derrière la table de nuit dira si l’insecte aperçu était seul.' },
    { q: 'À quelle heure pouvez-vous intervenir pour une famille aux Lilas ?', a: 'Le créneau se choisit avec vous, en journée, le soir ou le week-end, sans supplément. Pensez à l’heure du goûter et de la sieste : la cuisine doit rester libre pendant la pose. Si personne ne peut s’absenter du travail, un proche muni des consignes peut nous ouvrir.' },
    { q: 'Est-il possible d’obtenir une intervention en urgence avant une remise de clés aux Lilas ?', a: 'Oui, si un créneau est libre. Donnez-nous la date de l’état des lieux et le moyen d’accéder au logement. Un appartement vide se contrôle vite. Sachez toutefois qu’un traitement au gel demande au moins une semaine avant une baisse nette : appelez dès le premier signe, pas la veille.' },
    { q: 'Traitez-vous les cafards à Paris et dans les villes proches des Lilas ?', a: 'Oui. En franchissant la porte des Lilas, vous trouverez nos pages [cafards à Paris 19e](/cafards/paris-19) et [cafards à Paris 20e](/cafards/paris-20). Pour Bagnolet, Pantin, Romainville ou Le Pré-Saint-Gervais, passez par la page du département : [cafards en Seine-Saint-Denis](/cafards/seine-saint-denis).' },
    { q: 'Comment reconnaître une société sérieuse pour des cafards aux Lilas ?', a: 'Elle demande une photo, détaille son devis, montre son Certibiocide et explique ce que couvre la garantie. Méfiez-vous d’une visite conclue en cinq minutes ou d’un total qui change sur place. Vous pouvez nous joindre au **07 68 07 72 19** et comparer notre réponse, sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_LILAS,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards aux Lilas (93260) : le mémo à glisser dans le dossier du logement',
      points: [
        '**À l’arrivée** : deux pièges posés avant les étagères, un écrit daté en cas de capture.',
        '**Coût** : 120 € TTC en point de départ pour un T1 ou un T2, devis gratuit pour une maison ([tarifs](/tarifs/cafards)).',
        '**Travaux** : traiter quand les anciens meubles sont déposés, avant de reboucher.',
        '**Occasion** : inspecter meubles et appareils dehors ou dans l’entrée.',
        '**Mitoyenneté** : le mur partagé se contrôle des deux côtés.',
        '**Location** : signaler au bailleur dès l’entrée dans les lieux.',
        '**Au bout** : attestation remise et garantie d’un an.',
      ],
    },
    barometre: 'Les données de l’Insee décrivent les logements lilasiens, leur âge et leurs occupants au recensement de 2023. Elles ne permettent pas de savoir combien abritent des cafards. Le seuil de température vient d’une fiche de l’université Rutgers ; les tailles et les œufs, des articles encyclopédiques indiqués en source.',
    interventionNote: 'Ces photos ont été prises sur nos interventions en Île-de-France. Avant un achat ou une rénovation, servez-vous-en comme d’un guide visuel : ce sont ces recoins qu’il faut éclairer. La méthode complète est décrite sur la page [traitement des cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Logement vide, occupé ou en chantier : choisir le bon traitement anti-cafards aux Lilas',
      intro: 'L’état du logement compte au même titre que sa surface. Voici comment nous choisissons, du plus discret au plus lourd.',
      items: [
        { t: 'Logement occupé : le gel appât', x: 'Des gouttes placées dans les fentes, pas de meubles à vider entièrement, une vie de famille qui continue. D’après l’université de Californie, les appâts donnent de meilleurs résultats que les pulvérisations. C’est notre base.' },
        { t: 'Meubles et appareils d’occasion : la vapeur sèche', x: 'Elle entre dans les rainures, les glissières de tiroir et les joints. Nous l’utilisons avant l’installation dans la pièce, sur un sol dégagé, en protégeant les bois fragiles et les circuits électriques.' },
        { t: 'Logement vide : la pulvérisation ciblée', x: 'Sans occupant ni vaisselle, un technicien **Certibiocide** peut appliquer un insecticide professionnel dans les plinthes et la cave si la colonie est étendue. L’aération se fait avant la remise des clés.' },
        { t: 'Chantier ouvert : le colmatage', x: 'Tuyaux visibles, cloison ouverte : l’occasion est trop belle pour laisser un trou derrière un meuble neuf. Nous le fermons après contrôle, avec un matériau adapté à la canalisation.' },
        { t: 'Dans tous les cas : les pièges', x: 'Datés et numérotés, ils servent de témoin entre deux occupants, avant un achat ou pendant des travaux. Ils ne traitent pas une colonie, ils disent où elle se trouve.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation change quand on vient de poser ses cartons aux Lilas',
      items: [
        { t: 'Un avis rapide sur photo', x: 'Araignée, carabe ou blatte : vous savez s’il faut suspendre le déballage ou continuer.' },
        { t: 'Un regard sur la chronologie', x: 'Nous comparons vos dates aux indices, avec prudence, pour distinguer une arrivée récente d’un vieux refuge.' },
        { t: 'Une coordination avec vos artisans', x: 'Plombier, cuisiniste, peintre : chacun sait quand intervenir et quelles surfaces ne pas nettoyer.' },
        { t: 'Un document qui reste avec le logement', x: 'L’attestation mentionne les pièces contrôlées. Elle sert au bailleur, au syndic ou au futur occupant.' },
        { t: 'Une approche de la maison entière', x: 'Cave, cuisine, buanderie, seuil : nous ne nous arrêtons pas au placard où l’insecte est apparu.' },
        { t: 'Des horaires de famille', x: 'Après l’école, le samedi, le dimanche : le rendez-vous se cale sur vous, au même tarif.' },
      ],
    },
    attente: {
      titre: 'Cartons ouverts et cafards aux Lilas : organiser les jours qui précèdent notre venue',
      faire: [
        'Regrouper les **cartons de cuisine** au centre d’une pièce claire.',
        'Garder les **photos de la visite** et l’état des lieux à portée de main.',
        'Demander à l’**ancien occupant** ou à l’agence si un traitement a eu lieu.',
        'Libérer l’accès à la **cave** et à la trappe des réseaux.',
        'Placer les appareils d’occasion **à l’écart**, débranchés.',
      ],
      eviter: [
        'Monter la **cuisine neuve** par-dessus un passage non traité.',
        'Vaporiser un insecticide sur les **jouets ou la literie**.',
        'Stocker des cartons vides **derrière le réfrigérateur**.',
        'Rendre un **meuble infesté** au vendeur sans l’avertir.',
        'Laisser l’artisan **reboucher la gaine** avant notre inspection.',
      ],
      note: 'Vous hésitez encore sur l’insecte aperçu ? Parcourez notre article sur les [insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) avant de repousser votre pendaison de crémaillère.',
    },
    tarifsIntro: 'Une cuisine d’appartement, une maison sur trois niveaux ou un atelier reconverti ne se parcourent pas à la même vitesse. Après vos photos, nous établissons gratuitement un devis qui nomme les pièces, les méthodes et les contrôles. Vous le lisez tranquillement, vous posez vos questions, puis vous décidez.',
    garantie: {
      titre: 'Garantie anti-cafards aux Lilas : un an pour vivre dans le logement, pas seulement pour l’essayer',
      paras: [
        'Les premiers mois dans un lieu réservent des découvertes : une trappe oubliée, un placard que l’on ouvre enfin. Si une blatte réapparaît pendant l’année qui suit le traitement, envoyez une photo et dites ce qui a changé depuis notre passage. La **garantie** permet un contrôle et, si la colonie traitée est toujours active, une nouvelle intervention.',
        'Un nouvel appareil d’occasion ou des travaux chez le voisin constituent une autre histoire, que nous examinerons avec la même attention. L’attestation d’origine sert alors de point de comparaison : on sait quelles pièces ne montraient plus d’activité, à quelle date, et l’on évite de tout recommencer.',
      ],
    },
    pros: {
      titre: 'Commerces de la rue de Paris, restaurants, bureaux et Ehpad des Lilas : prévenir les cafards dès l’installation',
      intro: 'Le règlement (CE) 852/2004 demande aux exploitants du secteur alimentaire des procédures contre les nuisibles. Le meilleur moment pour les mettre en place reste l’ouverture, ou la reprise d’un bail, quand les murs sont encore nus.',
      items: [
        { t: 'Reprise d’un restaurant', x: 'Contrôle du piano, des siphons, des chambres froides et du faux plafond, puis plan de pièges. À lire avant l’ouverture : [le plan de lutte contre les nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Boutique avec réserve', x: 'Livraisons, coin repas du personnel, sanitaires : nous vérifions les réseaux avant la pose du mobilier fixe.' },
        { t: 'Bureaux dans un ancien atelier', x: 'La kitchenette ajoutée après coup est le point à surveiller. Un piège et un référent suffisent en temps normal.' },
        { t: 'Ehpad, foyers et meublés', x: 'Chaque changement d’occupant est l’occasion d’un contrôle de la chambre et de ses appareils, avec des produits adaptés aux personnes présentes.' },
      ],
    },
    prevention: {
      titre: 'Un logement des Lilas sans cafards, de la remise des clés aux années suivantes',
      items: [
        { t: 'Le jour des clés', x: 'Lampe en main, regardez sous l’évier, derrière le four et autour de la gaine. Photographiez tout, même si rien ne vous inquiète.' },
        { t: 'La première semaine', x: 'Déballez, pliez, sortez. Un carton vide n’a plus rien à faire dans une cuisine le soir même.' },
        { t: 'À chaque achat d’occasion', x: 'Tiroirs retournés, dos décollé du mur, vis inspectées. L’objet attend dehors si un détail vous intrigue.' },
        { t: 'Pendant les travaux', x: 'Demandez à l’artisan de vous montrer les passages de tuyaux avant de les cacher, et faites-les reboucher proprement.' },
        { t: 'Au moment de partir', x: 'Videz les placards, signalez un traitement passé et laissez l’attestation. Le prochain occupant vous en saura gré.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards aux Lilas (93260) : les clés demain, le bébé bientôt, le chantier à l’arrêt',
      paras: [
        'Certaines dates ne se déplacent pas. Dans une **urgence**, donnez-nous d’abord la vôtre, puis l’état du logement : vide, meublé, occupé, en travaux. Nous vous dirons franchement ce qui peut être fait avant l’échéance et ce qui demandera quelques semaines de suivi, car un gel ne travaille pas plus vite sous la pression.',
        'Joignez-nous au **07 68 07 72 19** ou sur WhatsApp, tous les jours. L’**exterminateur** peut parfois rejoindre directement votre artisan ou l’agence sur place, si vous donnez votre accord et que l’accès est organisé. Pour un passage pavé étroit, précisez où stationner le matériel.',
      ],
    },
    mairieNote: 'La mairie des Lilas ne se charge pas des cafards d’une maison ou d’un appartement. Le **bailleur** répond du logement loué, le **syndic** des parties communes, l’occupant propriétaire de ses propres pièces. Si un logement loué vous paraît réellement dégradé et que vos courriers n’aboutissent pas, demandez à la mairie vers quel service vous tourner.',
  },
}

export default fiche
