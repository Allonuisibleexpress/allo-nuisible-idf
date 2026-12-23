// Cafards à Paris 17e (75017) : page écrite pour l’arrondissement le 23/12/2026.
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-17.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75117', 'Paris 17e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 17e Arrondissement (75117) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75117' }
const WIKI_P17 = wiki('17e arrondissement de Paris', 'quartiers, Clichy-Batignolles, marchés, limites')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: '« L’immeuble est neuf, ce ne peut pas être des cafards. » « C’est forcément le marché d’en bas. » Des Ternes à Clichy-Batignolles, le 17e collectionne les explications toutes faites. Nous préférons les indices : une trace, une capsule, un trou autour d’un tuyau. Une fois l’origine établie, le traitement va droit au but.',
  societe: {
    titre: 'Société de désinsectisation à Paris 17e (75017) : contre les cafards, des preuves avant les produits',
    paras: [
      'D’ouest en est, le 17e change plusieurs fois de visage. Les immeubles haussmanniens des **Ternes** cèdent la place aux rues de la **Plaine-Monceau**, puis au village des **Batignolles**, aux **Épinettes** et aux bâtiments récents élevés sur d’anciens terrains ferroviaires. **159 212 habitants** se partagent **5,66 km²**. Avec une telle variété, accuser l’ancien ou innocenter le neuf ne mène nulle part.',
      'Notre **société de désinsectisation** aborde donc chaque appel comme une petite enquête. Où l’insecte a-t-il été vu ? À quelle heure ? Qui vient d’emménager, de se faire livrer, d’ouvrir une cloison ? Ces questions prennent cinq minutes et évitent de badigeonner une cuisine saine pendant que la colonie prospère sous le meuble de la salle d’eau.',
      'L’équipe se déplace depuis **Saint-Maurice** du lundi au dimanche. Le tarif annoncé en journée vaut aussi le soir. Si l’enquête révèle un tout autre coupable, nous avons une page pour les [puces à Paris 17e](/puces/paris-17), les [punaises de lit à Paris 17e](/punaises-de-lit/paris-17), les [anthrènes à Paris 17e](/anthrenes/paris-17) et les [rongeurs à Paris 17e](/deratisation/paris-17).',
    ],
  },
  chiffres: [
    { valeur: '3 576', texte: 'résidences principales du 17e ont été achevées entre 2006 et 2020. Les murs sont récents ; le réfrigérateur ou les cartons qui y entrent ne le sont pas toujours.', source: INSEE },
    { valeur: '25 697', texte: 'logements habités à l’année comptent deux pièces, la taille la plus répandue dans l’arrondissement (30,6 %). Cuisine et séjour y partagent parfois le même mur, voire la même pièce.', source: INSEE },
    { valeur: '30 000', texte: 'descendants, et même davantage, peuvent être issus d’une seule femelle de blatte germanique en un an lorsque tout lui est favorable. C’est un calcul théorique, pas un inventaire de votre placard.', source: UC_IPM },
    { valeur: '30 jours', texte: 'environ séparent la formation des œufs de leur éclosion chez la blatte germanique. Une cuisine calme pendant deux semaines n’a donc pas encore prouvé qu’elle est débarrassée.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Paris 17e : cinq terrains d’enquête entre les Ternes et les Épinettes',
    intro: 'L’administration découpe le 17e en quatre quartiers : **Ternes**, **Plaine-de-Monceaux**, **Batignolles**, **Épinettes**. Nous isolons aussi Clichy-Batignolles, dont les bâtiments récents posent des questions différentes.',
    zones: [
      {
        nom: 'Les Ternes, entre commerces et cours de service',
        texte: 'L’**avenue des Ternes** aligne les vitrines, et le quartier possède un marché couvert. L’indice à relever n’est pas la foule sur le trottoir, mais ce qui passe par la cour : bacs, livraisons, porte de service laissée entrouverte. Nous examinons le local à déchets et la première cuisine reliée à cette cour. Si les pièges ne prennent rien de ce côté, l’hypothèse du commerce perd de sa force et l’enquête remonte vers les étages.',
        photo: photoVille('paris-17', 'avenue-des-ternes.jpg', 'Une avenue plantée d’arbres, bordée d’immeubles en pierre à balcons, dans le quartier des Ternes', 'L’**avenue des Ternes** : avant de soupçonner une vitrine, nous contrôlons la porte de service et le local à déchets.', 'Thomas Sauzedde', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Avenue_des_Ternes,_Paris_August_2011.jpg'),
      },
      {
        nom: 'La Plaine-Monceau et ses grands immeubles',
        texte: 'Entre le boulevard Malesherbes et l’avenue de Wagram, hôtels particuliers et immeubles en pierre de taille possèdent des sous-sols étendus. Une blatte aperçue dans la salle à manger peut venir d’une cuisine située à plusieurs mètres, le long d’un conduit. Nous dressons un schéma : pièce du constat, points d’eau, murs communs. Le premier appât se pose à l’endroit où ces trois informations se recoupent.',
        photo: photoVille('paris-17', 'rue-de-prony.jpg', 'Une rue bordée d’immeubles bourgeois menant à la rotonde du parc Monceau', 'La **rue de Prony**, vers le parc Monceau : dans un vaste appartement, un schéma des points d’eau guide la recherche.', 'Mbzt', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:P1050397_Paris_XVII_rue_de_Prony-parc_Monceau_rwk.JPG'),
      },
      {
        nom: 'Le village des Batignolles',
        texte: 'Autour de la **place du Docteur-Félix-Lobligeois**, cafés, petites rues et immeubles anciens composent un décor de village. Le marché couvert des Batignolles anime le secteur. En cas de doute sur une salle de café, nous vérifions le dessous du comptoir, le percolateur et le tuyau de vidange avant la cave. Pour un logement, nous demandons si la salle d’eau a été ajoutée après coup, car sa canalisation a pu créer un passage.',
        photo: photoVille('paris-17', 'place-lobligeois.jpg', 'Une petite place arborée au cœur du village des Batignolles', 'La **place du Docteur-Félix-Lobligeois** : au café, l’enquête commence sous le comptoir et le percolateur.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1160935_Paris_XVII_place_du_Docteur_F%C3%A9lix_Lobligeois_rwk.jpg'),
      },
      {
        nom: 'Clichy-Batignolles et le parc Martin-Luther-King',
        texte: 'Logements, bureaux et palais de justice sont sortis de terre autour du **parc Martin-Luther-King**. Dans un bâtiment récent, nous ouvrons la gaine palière, examinons le tour des fourreaux et descendons au parking. L’étanchéité entre deux lots peut être parfaite sur un plan et incomplète derrière un meuble. Un relevé précis donne au syndic un élément concret à transmettre au constructeur s’il souhaite faire reprendre un défaut.',
        photo: photoVille('paris-17', 'parc-martin-luther-king.jpg', 'Des cerisiers en fleur dans le grand parc de Clichy-Batignolles, devant les immeubles neufs', 'Le parc **Martin-Luther-King** et ses immeubles récents : la gaine palière et les fourreaux y sont nos premiers témoins.', 'Contrepoints.org', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cerisiers_en_fleur_au_Parc_Martin_Luther_King_(Clichy-Batignolles).jpg'),
      },
      {
        nom: 'Les Épinettes, jusqu’aux portes de Clichy et de Saint-Ouen',
        texte: 'Autour du **square des Épinettes** et de la rue de La Jonquière, l’enquête porte sur la vie de l’escalier : mêmes symptômes chez deux voisins, appareil passé d’un étage à l’autre, cuisine en travaux. Quand les signalements s’alignent sur une colonne, nous proposons une visite groupée. Quand ils sont dispersés, nous cherchons un objet commun, comme un local d’encombrants, une buanderie ou une cave où l’on stocke des cartons.',
        photo: photoVille('paris-17', 'square-des-epinettes.jpg', 'Le kiosque à musique vert du square des Épinettes entouré d’arbres dénudés', 'Le **square des Épinettes** : dans les rues qui l’entourent, comparer les signalements d’un même escalier fait gagner du temps.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Square_des_Epinettes_@_Epinettes_@_Paris_17_(32938303806).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Portraits-robots : quatre suspects pour un cafard vu à Paris 17e',
    intro: 'Un témoin parle d’une « grosse bête marron », un autre d’un « moucheron sans ailes ». Les deux peuvent avoir raison. Taille, couleur, vitesse et lieu du constat permettent de passer du souvenir à l’identification.',
    items: [
      {
        nom: 'Suspect n° 1 : la blatte germanique',
        texte: 'Signes distinctifs : **deux bandes sombres** derrière la tête et une robe brun clair. Taille : **13 à 16 mm**. Adresse habituelle : cuisine, salle de bains, électroménager. Elle laisse des points foncés près de ses passages et sort une fois la lumière éteinte. Notre fiche sur le [petit cafard marron clair](/blog/petit-cafard-marron-clair) complète ce signalement avec d’autres détails visibles à l’œil nu.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : ses deux bandes sombres sont l’indice le plus fiable sur une photo prise au téléphone.' },
      },
      {
        nom: 'Suspect n° 2 : la blatte orientale',
        texte: 'Plus massive, elle atteint **18 à 29 mm** et porte une robe marron très foncé ou noire. Elle marche sans se presser et ne vole pas. On la soupçonne à la cave, près d’un égout ou d’un tuyau. Retrouvée au rez-de-chaussée, elle invite à soulever la grille d’évacuation la plus proche. Le traitement de la cuisine seule risquerait de laisser le vrai passage grand ouvert.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale**, avec ses jeunes brun-rouge : l’enquête part de la grille d’évacuation la plus proche.' },
      },
      {
        nom: 'Pièce à conviction : l’oothèque',
        texte: 'Ce petit étui brun d’**environ 6 mm** pourrait passer pour un grain ou une graine. Il renferme pourtant la génération suivante, **entre 18 et 50 œufs** chez la blatte germanique. La femelle le transporte jusqu’à la veille de l’éclosion ou presque. Un étui vide coincé dans une charnière atteste qu’une naissance a eu lieu : photographiez-le en gros plan avant de l’enfermer dans un sachet.',
        photo: { ...PH_OOTHEQUE, legende: 'L’étui d’œufs porté par une **blatte germanique** : trouvé dans une charnière, il oriente la recherche vers les meubles voisins.' },
      },
      {
        nom: 'Les complices : des jeunes de quelques millimètres',
        texte: 'Longs d’**environ 3 mm** au départ, foncés et dépourvus d’ailes, ils échappent aux regards. On les confond avec des fourmis, des poussières qui bougent ou de petits coléoptères. Un piège collant posé contre le mur les départage en une nuit. Pour comparer votre capture avec des images commentées, ouvrez notre article sur le [bébé cafard](/blog/bebe-cafard-reconnaitre).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : sur un piège collant, leur nombre renseigne mieux qu’un insecte aperçu de loin.' },
      },
    ],
  },
  local: {
    titre: 'Quatre idées reçues sur les cafards du 17e, vérifiées une par une',
    paras: [
      '**« Dans un bâtiment neuf, c’est impossible. »** Faux. Une blatte n’a pas besoin d’un vieux mur : la chaleur d’un moteur, un peu d’eau et un interstice lui suffisent. Le 17e compte **3 576** résidences principales achevées de 2006 à 2020 et **32 260** antérieures à 1919 (Insee). Ces nombres décrivent le parc, rien d’autre. Dans le récent, nous vérifions les fourreaux ; dans l’ancien, les coffrages et les traces de vieux raccordements.',
      '**« C’est la faute du marché. »** À démontrer. Le 17e en a plusieurs, des Ternes aux Batignolles, en passant par les marchés Navier et Berthier. L’étal se démonte ou se nettoie ; votre cuisine, elle, offre un abri permanent. Une cagette conservée sous l’évier est une piste plus sérieuse que la proximité d’une halle. Nous cherchons l’objet, son trajet et l’endroit où il a séjourné.',
      '**« Je n’en ai jamais eu, donc ça vient du voisin. »** Possible, mais pas automatique. L’Insee recense **14 066 ménages** installés depuis moins de deux ans dans l’arrondissement. Un déménagement déplace des appareils et des cartons, chez vous comme chez lui. La comparaison des pièges de part et d’autre du mur répond mieux que les suppositions, et permet de se parler sans se fâcher.',
      '**« Il suffit d’être propre. »** Incomplet. Nettoyer retire la nourriture, ce qui aide l’appât à fonctionner. Mais une goutte sous un siphon et un moteur tiède restent disponibles dans une cuisine irréprochable. Nous traitons l’insecte et nous signalons l’eau. Les autres causes à examiner sont rassemblées dans [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 17e (75017) : de l’indice au dossier classé',
    etapes: [
      { t: 'Le témoignage', x: 'Vous racontez, nous posons les bonnes questions et regardons vos photos. Un **traitement de T1 ou de T2 démarre à 120 € TTC** ; pour le reste, un devis gratuit fixe le montant et ce qu’il couvre. La grille est expliquée sur la page [tarifs du traitement des cafards](/tarifs/cafards).' },
      { t: 'La scène', x: 'Le technicien inspecte les appareils, les points d’eau et les jonctions avec les voisins. Il écarte les fausses pistes à voix haute, afin que vous compreniez son raisonnement. Un logement sans trace n’est pas traité pour la forme.' },
      { t: 'L’action', x: 'L’appât en gel est placé au plus près du refuge identifié. La **vapeur** complète le travail sur les surfaces lavables. Si la colonie est étendue, le professionnel **Certibiocide** recourt à une **pulvérisation localisée**, après vous avoir indiqué les précautions.' },
      { t: 'Le rapport', x: 'Origine probable, zones contrôlées, points d’appât, défauts à réparer : tout est noté. Vous recevez aussi l’**attestation** et une **garantie d’un an**. Une vérification est programmée lorsque le devis la mentionne.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 17e (75017) : cinq enquêtes d’exemple et leur dénouement',
    cas: [
      { t: 'L’affaire du logement livré l’an dernier', x: 'Imaginons un couple près du parc Martin-Luther-King. Tout est récent, sauf le congélateur acheté d’occasion. Les traces s’arrêtent autour de lui et la gaine est propre. Nous traitons l’appareil et son périmètre, sans ouvrir de dossier contre le voisin ni demander une intervention sur tout l’étage.' },
      { t: 'Le mystère du mur commun', x: 'Deux cuisines aux Épinettes, dos à dos, et deux locataires persuadés que l’autre a commencé. Dans ce scénario type, un piège de chaque côté montre une activité identique autour du même tuyau. La question de la faute s’efface : les deux points sont traités lors du même passage et le trou est signalé au bailleur.' },
      { t: 'Le café sans cuisine', x: 'Exemple type aux Batignolles : on n’y sert que des boissons et des viennoiseries. Or des insectes sortent près de l’évier. Derrière la machine à glaçons, nous trouvons chaleur, eau et sucre. L’appât est déposé à la fermeture, puis la propriétaire reçoit une courte liste de nettoyage à faire chaque soir.' },
      { t: 'La salle à manger trop loin de l’eau', x: 'Dans ce cas imaginé à la Plaine-Monceau, une blatte apparaît près d’un buffet. Aucun point d’eau dans la pièce. Le schéma montre un conduit entre la cuisine et le couloir. Des pièges confirment le trajet, et le buffet n’a finalement besoin que d’un coup d’aspirateur.' },
      { t: 'L’hôtel aux deux signalements', x: 'Une chambre au deuxième étage, une autre au cinquième. Au lieu de fermer tous les niveaux, nous comparons dates, bagages et gaines pour ce cas d’école. Rien ne relie les deux constats : un traitement est fait dans la première, tandis que l’insecte de la seconde se révèle être un coléoptère.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards dans le 17e : faut-il connaître le responsable avant de demander un traitement ?',
    paras: [
      'Non, il faut d’abord prévenir. Dans le 17e, **60,8 %** des ménages sont locataires, soit **51 097** résidences principales (Insee). Le bailleur doit leur remettre un logement exempt d’espèces nuisibles et de parasites, selon l’article 6 de la loi du 6 juillet 1989. Un courriel daté fait partir le dossier, même si l’origine reste inconnue. Racontez les faits, pas vos soupçons.',
      'L’inspection aide ensuite à répartir les rôles. Une colonne collective, une cave ou un local à poubelles appellent l’intervention du **gestionnaire**. Ce type de désinsectisation appartient à la liste des **charges récupérables** pour les parties communes, d’après service-public.fr. Pour un défaut lié à l’usage du logement, la discussion porte sur l’entretien de l’occupant. Notre rapport décrit ce que nous voyons, sans distribuer de torts.',
      'Si personne ne répond, continuez à payer votre loyer et n’engagez pas une dépense à la place du propriétaire. Relancez par écrit pour obtenir le traitement, rassemblez les photos, puis demandez conseil à l’**ADIL**, un service gratuit. En cas de blocage, le **conciliateur de justice** aide les parties à s’entendre ; il n’impose pas la solution.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour traiter des cafards dans un deux-pièces du 17e ?', a: 'Le tarif commence à **120 € TTC** pour cette surface, comme pour un studio. L’étendue de la colonie peut modifier le devis, que nous rédigeons gratuitement à partir de vos photos. Pour un commerce, une colonne ou un appartement plus grand, le chiffrage suit ce qu’il faut réellement contrôler.' },
    { q: 'Mon immeuble de Clichy-Batignolles est récent : comment des cafards ont-ils pu entrer ?', a: 'Avec un appareil, un emballage, un meuble, ou par une gaine mal refermée. L’âge du bâtiment ne permet pas d’exclure ces voies. Notez la date du premier insecte et ce qui est arrivé chez vous dans les semaines précédentes. Nous confrontons ces informations aux traces avant de demander un contrôle plus large.' },
    { q: 'Le chantier d’à côté peut-il pousser des blattes dans mon appartement ?', a: 'Des travaux qui ouvrent une cloison ou une gaine peuvent déranger une colonie déjà présente. Le bruit seul ne prouve rien. Regardez si les insectes apparaissent le long du mur concerné et prévenez le gestionnaire. Un rebouchage après la dépose de tuyaux est utile, à condition d’avoir contrôlé le vide au préalable.' },
    { q: 'Les commerces de la rue de Lévis sont-ils responsables des blattes de notre immeuble ?', a: 'On ne peut pas le dire sans inspection. Une réserve située sous vos pieds est une hypothèse, tout comme un logement voisin ou un objet rapporté. Proposez au syndic une visite commune plutôt qu’un courrier accusateur. Les captures, relevées à des endroits comparables, désigneront mieux le secteur à traiter.' },
    { q: 'J’habite le long des voies de Saint-Lazare : les trains amènent-ils des cafards ?', a: 'Rien n’indique qu’un convoi qui passe infeste les immeubles riverains. Les blattes cherchent un bâtiment chauffé, de l’eau et une cachette. Nous vérifions plutôt la cave côté voies, les entrées de réseaux et les objets stockés. Un insecte tombé d’un talus peut aussi appartenir à une espèce sans rapport.' },
    { q: 'Le square des Batignolles peut-il être le point de départ d’une infestation ?', a: 'C’est peu vraisemblable pour la blatte germanique, liée aux intérieurs. Avant de condamner la fenêtre, faites une photo : à première vue, un insecte brun en vaut un autre. Notre comparatif des [insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) vous permet d’écarter plusieurs faux coupables.' },
    { q: 'Mon café aux Batignolles n’a qu’un évier et une machine : quel suivi demander ?', a: 'Un relevé simple convient pour commencer : évier, moteur, réserve de sucre et poubelle. Nous déterminons ensuite le rythme selon les captures. Même sans plats chauds, vous manipulez des denrées, et le règlement européen 852/2004 prévoit des procédures contre les nuisibles. Gardez les comptes rendus avec vos documents d’hygiène.' },
    { q: 'La colocation est infestée : comment découvrir la pièce d’origine ?', a: 'Placez un piège identique dans la cuisine, la salle d’eau et près des appareils installés dans les chambres. Écrivez la date dessus et ne les déplacez pas. Au bout de quelques nuits, les écarts parlent d’eux-mêmes. Ce test n’élimine pas la colonie, mais il nous indique où ouvrir en premier.' },
    { q: 'Un congélateur acheté aux Épinettes peut-il cacher des œufs malgré le froid ?', a: 'Oui, autour du moteur et dans les parties extérieures, qui restent tièdes. Le froid règne dans la cuve, pas derrière la grille. Inspectez aussi l’emballage et les pieds. Si vous découvrez une capsule, laissez l’appareil à l’écart de la cuisine et envoyez-nous une photo avant de le brancher.' },
    { q: 'Je loue pour quelques mois porte de Champerret : à qui signaler la présence de blattes ?', a: 'À la personne ou à l’agence qui vous loue le logement, par écrit et dès la découverte. Mentionnez les équipements fournis et joignez une vidéo si l’insecte bouge. La durée courte du séjour ne rend pas le signalement inutile. Demandez une date d’accès pour l’inspection et gardez une copie de l’échange.' },
    { q: 'Quelle preuve faut-il pour convaincre un syndic du 17e ?', a: 'Une série vaut mieux qu’une photo isolée : lieu, date, étage, insecte et nombre de captures. Ajoutez les réponses des voisins qui acceptent d’être cités. Notre rapport peut compléter ce dossier. Le syndic dispose alors d’une demande précise, par exemple contrôler une colonne de cuisines, au lieu d’un message d’inquiétude générale.' },
    { q: 'Pouvez-vous venir le jour où l’urgence se déclare ?', a: 'Cela dépend des créneaux ouverts, que nous vous communiquons franchement au **07 68 07 72 19**. Nous travaillons le week-end et en soirée sans majorer le tarif. Expliquez pourquoi la situation presse et ce qui a déjà été fait : ces deux réponses peuvent changer l’ordre de passage et le matériel emporté.' },
    { q: 'Une bombe anti-cafards ne m’aiderait-elle pas à trouver le nid ?', a: 'Elle risque de faire sortir les insectes dans toutes les directions et de brouiller la piste. Une partie reste au fond des fentes, l’autre peut gagner une pièce voisine. Lisez [ce qu’il faut savoir du fumigène](/blog/fumigene-anti-cafard) et préférez une lampe, un miroir et quelques pièges si vous voulez observer avant notre venue.' },
    { q: 'J’ai retrouvé un cafard mort : l’affaire est-elle close ?', a: 'Pas encore. Il peut s’agir d’un insecte de passage, d’un résultat du gel ou du premier signe d’une colonie. Observez les environs, sans retirer les appâts éventuels. D’autres morts, des jeunes ou des capsules changent la lecture. Datez votre découverte et contrôlez la même zone les jours suivants.' },
    { q: 'Pourquoi reste-t-il des jeunes après un premier traitement ?', a: 'Des œufs protégés dans leur étui ont pu éclore plus tard. C’est une étape à surveiller, car la durée d’incubation avoisine trente jours. Laissez le gel accessible et regardez l’évolution sur plusieurs semaines. Le [cycle de vie du cafard](/blog/cycle-de-vie-cafard) explique ce décalage étape par étape.' },
    { q: 'Le gel suffit-il pour une cuisine ouverte sur le séjour ?', a: 'Il peut suffire si les refuges sont accessibles et la colonie limitée. L’ouverture de la pièce n’oblige pas à traiter le canapé. Nous plaçons l’appât près de l’eau, du moteur et des fentes. Si l’inspection montre une activité plus large, nous vous présentons l’option complémentaire avant de modifier le devis.' },
    { q: 'Mes enfants jouent au sol : où sont placés les appâts ?', a: 'Dans des emplacements qu’ils ne peuvent pas toucher, comme l’intérieur d’une plinthe ou l’arrière d’un appareil fixe. Nous retirons les jouets de la zone et vous montrons chaque point. Une pulvérisation, si elle s’impose, entraîne un temps d’absence et des consignes de nettoyage que le technicien vous remet clairement.' },
    { q: 'Les cafards peuvent-ils transmettre leurs allergènes par la poussière ?', a: 'La blatte germanique produit des allergènes, et ses débris peuvent se retrouver dans la poussière. Ils sont susceptibles d’aggraver l’asthme. Aspirez les zones accessibles sans disperser les résidus au balai et prévenez-nous si quelqu’un est suivi pour des troubles respiratoires. Pour un symptôme, seul un professionnel de santé peut vous conseiller.' },
    { q: 'Quelles zones proches du 17e pouvez-vous rejoindre ?', a: 'Nous allons dans le [16e](/cafards/paris-16) et le [8e](/cafards/paris-8), au sud, puis dans le [18e](/cafards/paris-18), à l’est. Neuilly, Levallois et Clichy se trouvent dans les [Hauts-de-Seine](/cafards/hauts-de-seine), Saint-Ouen dans la [Seine-Saint-Denis](/cafards/seine-saint-denis). Les autres secteurs sont réunis sur [cafards à Paris](/cafards/paris).' },
    { q: 'Que doit contenir un bon message pour lancer l’enquête ?', a: 'Commencez par trois éléments : « où », « quand » et « depuis quand ». Ajoutez une photo nette, l’étage et les travaux ou livraisons récents. WhatsApp convient, tout comme un appel au **07 68 07 72 19**. Notre réponse comprend une identification lorsque l’image le permet et un devis gratuit adapté à votre logement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P17,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Paris 17e (75017) : sept questions pour avancer sans se tromper',
      points: [
        '**Quoi ?** Une photo de l’insecte, vu de dessus si possible.',
        '**Où ?** Cuisine, salle d’eau, cave ou local commun : le premier lieu compte.',
        '**Quand ?** La nuit, au retour d’un voyage, après une livraison ou des travaux.',
        '**Combien ?** Traitement dès 120 € TTC pour un T1 ou T2, [détail des tarifs](/tarifs/cafards).',
        '**Comment ?** Gel d’abord, autres techniques si les indices les justifient.',
        '**Qui prévenir ?** Le bailleur pour une location, le syndic pour un espace commun.',
        '**Et ensuite ?** Rapport, attestation, garantie pendant douze mois.',
      ],
    },
    barometre: 'Nous appliquons à nos chiffres la règle de nos enquêtes : une source ou rien. Le recensement de l’Insee éclaire la date des bâtiments, la taille des logements et les emménagements. Il ne donne aucun nombre d’appartements infestés. Pour la biologie et le droit, suivez les liens rassemblés en fin de page.',
    interventionNote: 'Les photos situées sous ce bloc viennent de nos interventions en Île-de-France, pas de votre rue. Pour la présentation générale de nos méthodes, voyez [cafards et blattes en Île-de-France](/services/cafards-blattes).',
    methodes: {
      titre: 'Quel traitement contre les cafards à Paris 17e ? L’indice choisit l’outil',
      intro: 'Un moteur occupé, un siphon actif et un mur traversé ne reçoivent pas la même réponse. Voici le lien entre ce que nous découvrons et ce que nous faisons.',
      items: [
        { t: 'Des traces près d’un appareil : gel appât', x: 'Nous le plaçons sur le chemin de l’insecte, sans toucher aux surfaces de préparation. Il agit après ingestion et demande de la patience. L’université de Californie juge ses résultats supérieurs à ceux des pulvérisations.' },
        { t: 'Des insectes dans un joint : vapeur sèche', x: 'La buse suit la rainure et traite ce que la chaleur atteint. L’opération convient à certaines bondes, charnières et plinthes lavables. Nous évitons le branchement électrique, le bois fragile et tout matériau susceptible de se décoller.' },
        { t: 'Une activité étendue : pulvérisation localisée', x: 'Lorsque plusieurs refuges communiquent, un insecticide professionnel peut compléter l’appât, à distance de celui-ci. Il est réservé aux zones cachées. Vous connaissez à l’avance les pièces à quitter, le temps d’attente et l’aération nécessaire.' },
        { t: 'Un jour autour d’un tuyau : colmatage', x: 'Nous attendons que l’activité cesse avant de fermer un passage privatif. Mastic, collerette ou mortier, le choix dépend du support. Si la traversée appartient à l’immeuble, le plan et la photo sont remis au responsable des travaux.' },
        { t: 'Aucun indice : surveillance avant traitement', x: 'Poser un produit par précaution ne prouve pas que les blattes étaient là. Quelques pièges bien situés, relevés à date fixe, offrent une réponse. Si une autre espèce apparaît, nous changeons de piste au lieu de poursuivre le mauvais traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous confier l’enquête sur vos cafards à Paris 17e ?',
      items: [
        { t: 'Le doute est permis', x: 'Si la photo montre autre chose qu’une blatte, nous vous le disons avant de proposer une désinsectisation.' },
        { t: 'Les fausses pistes sont notées', x: 'Une gaine propre ou un piège vide apporte aussi une information. Elle figure dans le compte rendu.' },
        { t: 'Le voisinage est ménagé', x: 'Nous décrivons un passage ou une activité, jamais un coupable. Cela facilite l’ouverture de la porte suivante.' },
        { t: 'Le geste est encadré', x: 'Nos techniciens possèdent le Certibiocide et adaptent leur matériel aux enfants, aux animaux et aux surfaces.' },
        { t: 'Le coût est annoncé', x: 'Devis avant l’intervention, prix de départ connu, aucune surprise liée à un rendez-vous du dimanche.' },
        { t: 'Le dossier reste lisible', x: 'Un syndic, une agence ou un restaurateur y retrouve la date, les pièces traitées et les réparations à prévoir.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue dans le 17e : préserver les indices, limiter les cafards',
      faire: [
        'Photographier les **traces** avec un objet qui donne l’échelle.',
        'Numéroter les **pièges** et noter l’heure à laquelle vous les posez.',
        'Établir la liste des **objets arrivés** depuis un mois.',
        'Ranger la **nourriture** et sécher le plan de travail.',
        'Demander aux **voisins volontaires** s’ils ont fait le même constat.',
      ],
      eviter: [
        'Changer les **pièges** de place chaque matin.',
        'Désigner un **responsable** dans l’ascenseur ou sur un groupe de messages.',
        'Recouvrir les fentes de **ruban adhésif** avant l’inspection.',
        'Mélanger plusieurs **produits du commerce**.',
        'Jeter la **capsule d’œufs** sans l’avoir photographiée.',
      ],
      note: 'Un seul insecte capturé, conservé dans un bocal fermé, vaut parfois mieux que dix photos floues : montrez-le au technicien avant tout traitement.',
    },
    tarifsIntro: 'Le 17e va du studio au grand appartement, du petit café à l’immeuble collectif. Notre prix suit les zones actives, leur accès et le contrôle prévu. L’enquête à distance et le devis sont gratuits ; un T1 ou un T2 bénéficie du tarif d’entrée.',
    garantie: {
      titre: 'Cafards de retour dans le 17e : nous rouvrons l’enquête sous garantie',
      paras: [
        'Un insecte réapparaît six semaines plus tard ? Reprenez le numéro du piège, l’endroit et la date. Un jeune né tardivement et une blatte venue d’un nouvel appareil ne racontent pas la même histoire. Votre **garantie d’un an** prévoit que nous revenions examiner les zones concernées et compléter le traitement si nécessaire.',
        'Nous relisons aussi la liste des réparations. Un tour de tuyau resté ouvert ou un joint qui goutte peut expliquer la reprise. Si l’activité apparaît désormais dans une partie commune, le rapport initial sert de comparaison et permet au gestionnaire d’agir sans recommencer tout l’historique.',
      ],
    },
    pros: {
      titre: 'Marchés, hôtels, restaurants et bureaux du 17e : garder une trace de chaque contrôle anti-cafards',
      intro: 'Pour un professionnel, l’absence d’insecte doit pouvoir s’expliquer elle aussi. Plan des pièges, date de relevé et mesures correctives forment un dossier simple à tenir.',
      items: [
        { t: 'Hôtels', x: 'Avec **123 hôtels** et **7 668 chambres**, le 17e accueille une offre importante (Insee). Nous croisons numéros de chambre, dates de séjour et colonnes techniques pour distinguer un cas isolé d’un problème partagé.' },
        { t: 'Commerçants de marché', x: 'La caisse de stockage, le meuble réfrigéré et le local de repli sont plus instructifs que l’étal vide. Le traitement est organisé hors de la vente, denrées retirées.' },
        { t: 'Restaurants et cafés', x: 'Un piège près de la plonge, un autre côté livraison, un relevé avant ouverture : le suivi met en évidence le point faible. Les conseils sont ensuite inscrits pour l’équipe.' },
        { t: 'Bureaux et foyers', x: 'Le coin repas, la buanderie et les cuisines partagées sont vérifiés avec un responsable. Nous informons les occupants sans exposer le nom de la personne qui a signalé l’insecte.' },
      ],
    },
    prevention: {
      titre: 'Éviter une nouvelle affaire de cafards à Paris 17e : cinq réflexes d’enquêteur',
      items: [
        { t: 'Interroger les objets d’occasion', x: 'D’où vient l’appareil ? Où a-t-il été stocké ? Un regard sous la grille complète les réponses du vendeur.' },
        { t: 'Garder un témoin sous l’évier', x: 'Un piège collant renouvelé régulièrement signale une arrivée discrète. Inutile d’en tapisser toute la cuisine.' },
        { t: 'Suivre l’eau', x: 'Une auréole, un gonflement du meuble ou une odeur de moisi annonce une fuite. Faites-la réparer sans attendre, même si aucun insecte ne se montre.' },
        { t: 'Inspecter les passages après travaux', x: 'Fibre, plomberie, électricité : prenez une photo du trou rebouché. Elle servira si un doute revient dans quelques mois.' },
        { t: 'Partager les faits', x: 'Dans un immeuble, une information datée vaut mieux qu’une rumeur. Transmettez-la au gestionnaire en joignant la photo.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 17e (75017) : les trois informations qui accélèrent la réponse',
      paras: [
        'Première information : le lieu touché. Deuxième : les personnes ou les denrées exposées. Troisième : l’heure d’accès. Une **urgence** en cuisine de restaurant ne s’organise pas comme une présence ancienne dans une cave vide. Ces précisions nous permettent d’envoyer l’exterminateur avec le matériel adapté.',
        'Appelez le **07 68 07 72 19** même un samedi soir. Donnez le nom de la rue et la porte la plus proche : Ternes, Champerret, Asnières ou Clichy ne se trouvent pas au même bout de l’arrondissement. En attendant, enfermez les aliments, séchez l’évier et laissez les traces utiles à l’inspection.',
      ],
    },
    mairieNote: 'La mairie du 17e n’enquête pas dans les logements privés pour une blatte. Le **bailleur** ou le **syndic** reçoit la première demande selon la zone concernée. Si l’absence d’entretien d’un immeuble menace sa salubrité malgré vos relances, renseignez-vous auprès de la Ville de Paris sur le service à saisir.',
  },
}

export default fiche
