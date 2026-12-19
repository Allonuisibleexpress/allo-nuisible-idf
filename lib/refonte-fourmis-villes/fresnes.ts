// Fourmis à Fresnes (94260) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94034) et dossier maquettes/outils/derat-blocs/dossiers/fresnes.txt (extrait Wikipédia).
// Voisines retenues : Antony (« la commune jouxte […] les Hauts-de-Seine (Antony) », extrait de Fresnes), Rungis (« à l’ouest,
// la voie des laitières matérialise la limite avec la commune de Fresnes », extrait de Rungis), L’Haÿ-les-Roses (la Bièvre y est
// « recouverte […] dans sa partie nord à partir de Fresnes », extrait de L’Haÿ : continuité le long de la rivière, formulée ainsi).
// Wissous (Essonne) est citée sans lien : pas de page fourmis.
// Photos : quatre jamais utilisées sur les pages souris, puces et cafards de Fresnes ; la Bièvre du parc des Prés (aucune photo
// inédite de ce secteur) est reprise une seule fois.
// Écartés par prudence : noms d’architectes, d’élus, de personnages et de l’école réhabilitée, coût du parc des Prés de la Bièvre,
// rôle d’écomusée de la ferme de Cottinville et emplacement des parcs André-Villette et municipal (absents de l’extrait Wikipédia),
// grands ensembles cités par l’ancienne page seulement (Tourvoie, Butte Fleurie), arrêté municipal sur les rongeurs (hors sujet),
// climat (aucune donnée dans l’extrait de Fresnes), prolongement de la ligne 4 (simple souhait d’élus).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94034', 'Fresnes')
const WIKI_VILLE = wiki('Fresnes', 'Bièvre rouverte en 2003 et ru de Rungis, anciens bras de la rivière, découpage par l’A6 et l’A86, grands ensembles par secteur, logement en 2019, écoquartier, histoire rurale, toponymie, centre pénitentiaire')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Fresnes doit son nom aux frênes, et sa géographie à deux cours d’eau : la Bièvre, revenue à l’air libre sur deux cents mètres, et le ru de Rungis. Par-dessus, deux autoroutes, des grands ensembles nés après 1950, des pavillons plus anciens et le mur du centre pénitentiaire. Les fourmis qui entrent chez vous n’ont pas toutes la même origine ; avant de poser le moindre gel, nous cherchons laquelle frappe à votre porte.',
  societe: {
    titre: 'Société de désinsectisation à Fresnes (94260) : des fourmis entre Bièvre, autoroutes et grands ensembles',
    paras: [
      'Sur **3,55 km²**, Fresnes loge **29 528 habitants**, ce qui la place à **8 314 habitants au km²** (geo.api.gouv.fr). L’encyclopédie insiste sur un trait : deux autoroutes, l’A6 et l’A86, hachent la commune. D’est en ouest se succèdent les champs de Montjean et la zone Médicis, puis l’écoquartier de la Cerisaie et ses zones d’activités, enfin le Fresnes résidentiel, sur la moitié occidentale ; l’A86 le coupe en un nord et un sud, et le domaine pénitentiaire isole encore un morceau du nord. La commune touche Antony, dans les Hauts-de-Seine, et Wissous, en Essonne.',
      'Côté résidentiel, des tours et des barres chauffées toute l’année, où une petite espèce jaune pâle peut circuler d’un étage à l’autre ; autour, des pelouses, des haies, des jardins de pavillons et les berges de deux cours d’eau, domaine des colonies de plein air. Notre **société de désinsectisation** cherche d’abord à savoir d’où elles partent, avant tout traitement.',
      'Nous venons de **Saint-Maurice**, sept jours sur sept, soirées comprises. À Fresnes, nos équipes s’occupent également des [puces](/puces/fresnes), des [anthrènes](/anthrenes/fresnes), des [nids de guêpes](/destruction-nid-guepes/fresnes), des logements encombrés ([nettoyage Diogène](/nettoyage-diogene/fresnes)) et des rongeurs, avec notre page [dératisation à Fresnes](/deratisation/fresnes).',
    ],
  },
  chiffres: [
    { valeur: '85,4 %', texte: 'correspond à la part des appartements dans le parc fresnois de 2019, d’après Wikipédia. Dans un tel parc, une colonie installée dans les gaines d’un bâtiment se moque des cloisons : elle passe d’un foyer à un autre.', source: WIKI_VILLE },
    { valeur: '8 314 hab/km²', texte: 'selon le découpage Insee publié par geo.api.gouv.fr. Quand les logements se serrent, un traitement isolé, entouré de voisins touchés, ne tient guère.', source: GEO },
    { valeur: '48,8 %', texte: 'des Fresnois sont propriétaires de leur logement, une part en recul par rapport à 2014 (53,5 %), selon Wikipédia. L’autre moitié loue, et doit savoir quand la facture revient au bailleur ou au syndic.', source: WIKI_VILLE },
    { valeur: '1,5 à 2,5 mm', texte: 'voilà la taille d’une ouvrière pharaon, de teinte paille, qui ne sort jamais des bâtiments chauffés (Wikipédia). On la confond avec une poussière jusqu’à repérer sa file, mince comme un fil, le long d’un joint de carrelage.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Fresnes : de la Bièvre à la ferme de Cottinville, cinq décors en photo',
    intro: 'Wikipédia énumère les grands ensembles de Fresnes en les rattachant à leur secteur : Clos La Garenne, Val de Bièvre « Les 32 » et Maurice-Ténine au centre-ville ; Thibaudes, Toit et Joie, Sablonière, Cerisaie, Gémeaux et Tourvoies au sud ; Peupleraie et Anémones à l’ouest ; Fosse aux Loups, Lutèce, Vallée aux Renards, Charcot-Zola, Groux, Bergonié-Frères-Lumière et Corsaires au nord. Entre eux, des parcs, des pavillons et quelques bâtiments anciens : cinq photos en donnent un aperçu.',
    zones: [
      {
        nom: 'Parc des Prés de la Bièvre : la rivière revenue au jour',
        texte: 'En 2003, la commune a rouvert **200 mètres** de **Bièvre** au cœur d’un espace vert aménagé pour l’occasion, le **parc des Prés de la Bièvre** (Wikipédia). Berges en pente douce, herbes hautes, sol meuble : un cadre où les colonies de fourmis noires creusent tranquillement leurs chambres souterraines. La présence de l’eau n’attire pas par elle-même la charpentière ; ce qui la fait venir, c’est une pièce de bois qui pourrit, passerelle, palissade, abri.',
        photo: photoVille('fresnes', 'bievre-pres-de-la-bievre.jpg', 'Berges plantées et eau courante de la Bièvre rouverte, au parc des Prés à Fresnes', 'Au **parc des Prés**, la Bièvre et ses berges : les fourmilières y vivent leur vie, et les riverains n’ont à s’en soucier que si elles entrent.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fresnes_Bi%C3%A8vre_dans_le_parc_des_pr%C3%A9s_de_la_Bi%C3%A8vre.jpg'),
      },
      {
        nom: 'Ferme de Cottinville : un bâtiment rural au pied des tours',
        texte: 'Toiture sombre, lucarne, porche couvert, murs enduits : la **ferme de Cottinville** rappelle le Fresnes d’avant la banlieue. Au début du XXe siècle, raconte Wikipédia, le village n’avait bâti que 10 de ses 341 hectares : 125 maisons, environ vingt ateliers, neuf fermes. Sur la photo, une barre d’immeuble se dresse juste derrière la ferme, et des conteneurs à déchets occupent le devant. Deux mondes pour les fourmis : poutres et linteaux anciens, à vérifier s’ils ont subi des infiltrations, et bâtiments collectifs chauffés, où d’autres espèces trouvent refuge.',
        photo: photoVille('fresnes', 'ferme-cottinville-2.jpg', 'Les bâtiments de la ferme de Cottinville à Fresnes, avec un immeuble à l’arrière-plan', 'La **ferme de Cottinville** : vieilles charpentes devant, immeuble chauffé derrière, deux habitats bien distincts pour les fourmis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_Cottinville_-_Fresnes_(FR94)_-_2022-05-30_-_3.jpg'),
      },
      {
        nom: 'Hôtel de ville : brique rouge et pierre claire',
        texte: 'Bandeaux de pierre claire, murs de brique rouge, horloge au fronton : l’**hôtel de ville** offre une façade où deux matériaux se rencontrent. Pour notre sujet, elle enseigne surtout une chose : entre brique et pierre, les joints vieillissent, et un joint qui s’effrite au ras du sol devient une porte d’entrée pour une file d’ouvrières venues d’une plate-bande.',
        photo: photoVille('fresnes', 'hotel-de-ville.jpg', 'Façade de brique et de pierre de l’hôtel de ville de Fresnes, avec son horloge', 'L’**hôtel de ville** : dans les façades de brique d’autrefois, les joints usés au pied du mur laissent passer les colonnes de fourmis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Fresnes_Val_Marne_1.jpg'),
      },
      {
        nom: 'Le parc municipal, entre gazon et haies basses',
        texte: 'Herbe épaisse, bancs de bois, chemin gravillonné et haie taillée : le **parc municipal** offre aux fourmis de plein air une terre peu piétinée et des bordures riches en débris. L’université du Kentucky rappelle que ces insectes ameublissent le sol et contribuent à la décomposition de la matière végétale : dans un parc, ils rendent service. Nous ne traitons jamais l’espace public ; si des fourmis remontent jusqu’à un rez-de-chaussée voisin, c’est la brèche côté logement qui nous intéresse.',
        photo: photoVille('fresnes', 'parc-municipal.jpg', 'Pelouse, bancs, chemin gravillonné, lampadaires rouges et grands arbres dans le parc municipal de Fresnes', 'Le **parc municipal** : sous l’herbe et au pied des haies, les fourmis travaillent la terre sans déranger personne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Municipal_-_Fresnes_(FR94)_-_2022-05-29_-_2.jpg'),
      },
      {
        nom: 'La fontaine du parc André-Villette et ses dalles',
        texte: 'Un mascaron de lion dans une niche de pierre, une vasque usée par les années, un sol de **dalles** : la fontaine du **parc André-Villette** illustre un autre habitat, celui des fourmis qui nichent sous les pavés et les dallages. La petite fourmi des gazons pousse ses déblais de sable entre deux dalles, sans aucun dommage pour la pierre. Sur une terrasse de pavillon, rien de grave, sauf si la dalle mène à la fente d’une porte-fenêtre.',
        photo: photoVille('fresnes', 'fontaine-villette.jpg', 'Fontaine de pierre à mascaron de lion et vasque sur un sol dallé, parc André-Villette à Fresnes', 'La **fontaine du parc André-Villette** : sous les dalles, la fourmi des gazons trouve sa place ; elle ne gêne qu’en entrant dans une maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fontaine_Parc_Andr%C3%A9_Villette_-_Fresnes_(FR94)_-_2022-05-29_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fresnes : quatre fourmis à distinguer avant de choisir un traitement',
    intro: 'Une fourmi se reconnaît à sa taille, à sa teinte et au chemin qu’elle suit. Mettez-en une sur un papier clair, à côté d’une pièce, et photographiez-la avec la piste en arrière-plan : cette image nous dit si le nid se cache en terre, derrière un carrelage chauffé ou dans une boiserie détrempée.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Ses ouvrières, brun-noir, mesurent entre **3 et 5 mm** ; suivant les mois, la fourmilière en rassemble entre **5 000 et 15 000**. Sa reine dure environ vingt ans ; en élevage, l’une d’elles a tenu **28 ans et 8 mois**. Le nid s’établit dans la terre, sous une pierre ou une jardinière, et les ouvrières se ravitaillent en colonnes serrées sur tout ce qui est sucré. À Fresnes, on peut la voir arriver par un jardin de pavillon ou par une pelouse qui borde un logement de plain-pied.',
        photo: { ...PH_LASIUS, legende: 'Lasius niger, la **fourmi noire des jardins** : sa colonie loge dans la terre, ses ouvrières savent trouver une porte-fenêtre.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Couleur paille, **1,5 à 2,5 mm** de long, cette fourmi passe toute l’année à l’intérieur des **bâtiments chauffés** : immeubles, hôpitaux, résidences. Doublages, gaines et canalisations lui servent de couloirs. Dans une ville où les appartements dominent à ce point, une piste jaune pâle en étage mérite toujours une photo avant toute autre chose.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : une file jaune pâle au troisième étage d’un grand ensemble fresnois ne vient sans doute pas du parc.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Ouvrières de **7 à 15 mm**, reine approchant **19 mm** : impossible de la manquer. Le bois n’est pas son repas mais son logement, qu’elle évide uniquement là où il est **humide ou abîmé**. Les ailés prennent leur envol surtout de **mai à juin**, plus rarement jusqu’en août. Une petite sciure claire sous une plinthe, un dormant ou un poteau de clôture doit vous alerter.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une vieille maison de Fresnes, elle désigne un bois qui a souffert de l’eau.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Brun foncé et menue, elle niche sous les tapis d’**herbe**, sous les **dalles** de terrasse et dans les jointures des **pavés**, d’où ressortent de petits tas de sable. Elle entre dans nos préoccupations quand une colonie logée sous un dallage trouve une fente dans un seuil ou une véranda.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous les dallages des terrasses et des parcs de Fresnes, elle reste discrète tant qu’elle reste dehors.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Fresnes : ce que la Bièvre, les grands ensembles et les chantiers changent',
    paras: [
      'Wikipédia retrace le passage de la Bièvre en deux bras venus d’Antony. Le **bras mort**, éclaté en multiples dérivations, serpentait dans les prairies qui portent aujourd’hui la Peupleraie et le Domaine du Moulin de Berny, édifiés au cours des années 1960-1970. Le **ru de Rungis** s’y jetait, à hauteur du carrefour actuel entre rue Yvon et boulevard Pasteur. Un modeste ru de Fresnes a disparu vers 1925 sous les lotissements. Ces anciens prés humides ne créent pas de fourmis ; c’est l’humidité qui s’installe dans un bâtiment qui crée les conditions d’une charpentière.',
      'Le logement fresnois, d’après les chiffres de 2019, se compose à **85,4 %** d’appartements et à **13,2 %** de maisons, avec 92,8 % de résidences principales. Les premiers lotissements datent des années 1930, sous la loi Loucheur ; à partir des années 1950, la commune devient une banlieue et les grands ensembles se multiplient. Deux logiques en découlent : la fourmi noire du pavillon, dont le traitement se règle chez soi, et la fourmi des immeubles chauffés, qui oblige à raisonner immeuble entier, bailleur compris.',
      'Fresnes se transforme encore. Un écoquartier proche du centre commercial de la Cerisaie est habité depuis la fin de 2014, avec l’Îlot K, immeuble allongé et arrondi qui fait office de grand mur antibruit le long de l’A6. Au nord, la ZAC Charcot-Zola a gagné en 2018 une place piétonne bordée de boutiques, la place Charcot. Plus récemment, un groupe scolaire construit entre 1959 et 1993 a été entièrement réhabilité : Wikipédia évoque des réseaux vétustes et une isolation insuffisante. Neuf ou ancien, tout bâtiment a ses passages de gaines et de tuyaux : notre inspection commence par eux.',
      'Le centre pénitentiaire, construit de 1895 à 1900, a marqué l’histoire de la ville. Berges du ru de Rungis, talus d’autoroute et parcs forment par ailleurs un réseau vert où les fourmis de plein air vivent sans gêner. L’université de Californie recommande seulement de garder les massifs et le paillage à distance des façades, pour ne pas leur offrir un pont vers l’intérieur. Pour tout savoir de leur organisation : [mode de vie et reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Fresnes (94260) : notre protocole en quatre temps',
    etapes: [
      { t: 'Une photo pour commencer', x: 'Un gros plan d’une ouvrière avec une pièce en guise d’échelle, puis une vue de la piste : transmettez-les par WhatsApp, ou décrivez la situation au **07 68 07 72 19** : l’espèce se reconnaît en général à distance, et le tarif suit aussitôt. Un appartement démarre à **120 € TTC** ; maison, commerce, école ou résidence reçoivent un devis gratuit ([grille des tarifs](/tarifs/fourmis)).' },
      { t: 'Sur le terrain, l’enquête', x: 'Notre intervenant part de l’endroit où les fourmis se montrent et suit leur colonne jusqu’à la brèche : jour sous une plinthe, joint de baignoire, passage de colonne d’eau, cache de prise, encadrement de fenêtre. Dans un jardin, il soulève les jardinières, inspecte les bordures et le pied des murs.' },
      { t: 'Le gel, cheval de Troie', x: 'Le **gel appât professionnel** retenu pour cette espèce est appliqué par points discrets sur la trajectoire des ouvrières. Elles le prélèvent, le ramènent et le partagent avec le couvain et la reine : c’est par ce relais que passe l’élimination de la colonie. Si le nid se laisse atteindre (terre, boiserie), il subit en plus un traitement ponctuel, effectué par un technicien titulaire du **Certibiocide**.' },
      { t: 'Colmatage, suivi et garantie', x: 'Les accès trouvés sont bouchés, ou signalés quand la réparation vous incombe. Un premier effet s’observe en général sous **48 h** ; l’extinction du nid peut demander quelques semaines. Nous revenons contrôler (second passage si besoin) et la prestation est garantie **un an**. Sur demande, nous rédigeons une attestation à produire devant votre bailleur, votre copropriété ou les services sanitaires.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Fresnes (94260) : cinq demandes typiques',
    cas: [
      { t: 'Une file jaune pâle dans un appartement de grand ensemble', x: 'Elle longe un joint de carrelage de la cuisine et réapparaît après chaque pulvérisation : le portrait correspond à la pharaon. Nous posons du gel uniquement et rédigeons une note pour le bailleur : si d’autres logements de la cage d’escalier sont touchés, il faut les traiter dans la même période.' },
      { t: 'Des fourmis noires entrant par la porte-fenêtre d’un pavillon', x: 'La colonne part d’une plate-bande, suit la façade et passe sous la menuiserie. Traitement au gel, en points sur le trajet, joint du seuil refait, et conseil de déplacer le bac à plantes posé contre le mur.' },
      { t: 'Des copeaux sous une boiserie dans une maison ancienne', x: 'Petit tas de sciure au pied d’un encadrement, grosses fourmis noires dépassant le centimètre : signe d’une charpentière dans un bois mouillé. Nous traitons les galeries et cherchons la source d’eau (gouttière, remontée d’humidité, fuite), sans quoi une autre colonie pourrait revenir.' },
      { t: 'Une invasion dans un commerce de bouche', x: 'Des fourmis dans une réserve ou derrière une vitrine réfrigérée. Nous intervenons rideau baissé, plaçons les appâts loin des aliments, venons en voiture sans logo sur demande et vous remettons un document à présenter lors d’un contrôle (règlement (CE) 852/2004).' },
      { t: 'Des fourmis dans un logement neuf de l’écoquartier', x: 'Premier printemps dans les murs, et une piste surgit d’un passage de gaine ou d’un seuil de baie. Gel sur le trajet, repérage des jours laissés par le chantier, signalement au syndic si un défaut de construction est en cause, puis colmatage.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Fresnes : qui prend en charge le traitement, du locataire au bailleur ?',
    paras: [
      'Une Fresnoise ou un Fresnois sur deux est locataire, et la règle de base figure à l’article 6 de la loi de 1989 sur les baux d’habitation, que service-public.fr explique : le bailleur doit louer un logement **décent**, sans nuisibles ni parasites. Si la colonie était déjà là à votre arrivée, ou qu’un vice du bâtiment l’entretient (joints ouverts, menuiserie dégradée), la dépense lui revient en principe. Envoyez-lui un courrier daté, photos jointes.',
      'Une colonie survenue après votre emménagement, limitée à votre appartement, reste en général à votre charge, comme l’entretien courant. Dans un grand ensemble, la situation change dès que plusieurs foyers sont touchés ou que les ouvrières sortent des parties communes : la commande passe au **bailleur** ou au **syndic**, et la désinsectisation de ces espaces peut être répercutée dans les charges récupérables.',
      'Le propriétaire d’un pavillon finance son intervention, et un commerce alimentaire doit pouvoir justifier de sa lutte contre les nuisibles. Sur notre attestation figurent la fourmi identifiée, les locaux visités et chaque brèche colmatée. Le sujet est développé dans [notre article sur la répartition des frais de désinsectisation](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement anti-fourmis pour un appartement de Fresnes ?', a: 'Comptez **120 € TTC** au minimum dès lors qu’il s’agit d’un appartement. Pavillon avec jardin, boutique, école ou résidence complète : nous chiffrons gratuitement d’après vos photos, sans visite préalable ([les tarifs en détail](/tarifs/fourmis)).' },
    { q: 'Au Clos La Garenne ou aux Thibaudes, nous sommes plusieurs voisins à voir de minuscules fourmis jaunes : que faire ?', a: 'Ce profil fait penser à la pharaon, fourmi des bâtiments chauffés qui se déplace dans les cloisons et les gaines. Ne vaporisez rien et prévenez ensemble le bailleur, appartements et dates à l’appui. Un traitement efficace couvre chaque logement touché dans la même période, puis les parties communes si nécessaire.' },
    { q: 'Notre pavillon date des lotissements des années 1930 : quels sont ses points faibles face aux fourmis ?', a: 'Surtout le bas des murs : seuils usés, joints de façade creusés, soupiraux, passages de canalisations. Si de grosses fourmis noires circulent près d’un plancher ou d’une boiserie avec un peu de sciure, pensez à la charpentière.' },
    { q: 'Je vis près du parc des Prés : est-ce que la Bièvre fait venir des fourmis chez moi ?', a: 'Pas directement. Les berges abritent des fourmilières qui restent dehors, et la charpentière n’est attirée que par du bois humide ou abîmé, pas par l’eau qui coule. Surveillez plutôt vos seuils, vos appuis de fenêtre et toute boiserie extérieure qui pourrirait.' },
    { q: 'Mon immeuble de la Peupleraie a été construit sur d’anciennes prairies de la Bièvre : y a-t-il un lien avec mes fourmis ?', a: 'Le terrain d’origine n’explique pas une invasion d’appartement. Des fourmis minuscules en étage relèvent plutôt d’une espèce de bâtiment chauffé ; des fourmis noires au rez-de-chaussée viennent en général des pelouses voisines. Une photo suffit pour savoir de quel cas il s’agit.' },
    { q: 'Nouveaux habitants de l’écoquartier de la Cerisaie, nous voyons des fourmis passer sous la baie vitrée : est-ce un défaut ?', a: 'Pas forcément : une terre récemment remuée et des espaces verts jeunes attirent des colonies en quête de place. De notre côté, nous traitons la colonie au gel puis refermons les accès.' },
    { q: 'Je tiens un commerce place Charcot : intervenez-vous en dehors des heures d’ouverture ?', a: 'Oui : au petit matin, rideau baissé le soir ou pendant votre jour de fermeture, y compris en urgence avant un contrôle. Tout exploitant alimentaire est tenu de maîtriser les nuisibles (règlement (CE) 852/2004) ; nous plaçons les appâts loin des produits et vous laissons une attestation pour votre dossier.' },
    { q: 'Des fourmis dans une école de Fresnes : qui doit faire intervenir et comment ?', a: 'La commune, ou le gestionnaire de l’établissement, commande le traitement. Nous la plaçons pendant les vacances scolaires ou un mercredi, sans pulvérisation, avec un gel déposé dans des interstices inaccessibles aux enfants, et nous remettons un compte rendu.' },
    { q: 'J’habite au bord du ru de Rungis : faut-il traiter les fourmis du talus ?', a: 'Non. Les fourmis des berges et des talus ameublissent la terre et recyclent les débris, rappelle l’université du Kentucky ; on n’intervient qu’en cas d’intrusion ou de dégât. Si une file gagne votre cuisine, nous agissons chez vous, sur son trajet, jamais sur la berge.' },
    { q: 'Près de l’église Saint-Éloi, ma maison est ancienne : la charpentière est-elle une menace ?', a: 'L’âge du bâti ne suffit pas : ce qui attire la charpentière, c’est un bois gorgé d’eau ou déjà gâté. Une vieille maison bien entretenue n’a rien à craindre ; une poutre sous une toiture qui fuit, ou un plancher bas exposé aux remontées d’humidité, si. Un dépôt de sciure sous un encadrement est l’indice à signaler.' },
    { q: 'Pourquoi le spray du supermarché ne suffit-il pas ?', a: 'Il abat les fourmis atteintes par le jet, sans toucher le nid caché (université de Californie). Un fumigène ne fait pas mieux : il n’atteint pas les insectes à l’abri, note l’université du Kentucky. Enfin, le produit qui reste au sol dissuade les ouvrières de goûter au gel.' },
    { q: 'Dans combien de temps la cuisine sera-t-elle libérée ?', a: 'Un premier recul apparaît en général dans les **48 h**. Il faut ensuite compter, selon l’université de Californie, entre cinq et dix jours pour une nette décrue, et quelques semaines avant que le nid ne s’éteigne. Des fourmis rassemblées sur le gel au début, c’est le signe qu’elles le consomment.' },
    { q: 'Que dois-je éviter de faire après la pose du gel ?', a: 'Le nettoyer, l’essuyer en lavant le sol ou vaporiser quoi que ce soit dessus. Rangez à l’abri sucre, confiture, gâteaux et nourriture pour animaux : l’appât doit rester la ressource la plus accessible pour la colonie.' },
    { q: 'Le gel est-il compatible avec un nourrisson, un chien ou un chat ?', a: 'Chaque goutte est minuscule et glissée dans un recoin inaccessible : fissure, dessous de réfrigérateur, boîtier technique. Dites-nous à l’avance qu’un bébé ou un animal vit chez vous ; le technicien en tient compte et vous indique chaque point de pose avant de partir.' },
    { q: 'Ce sont des fourmis ou des cafards, les petites bêtes de ma cuisine ?', a: 'Une fourmi a la taille étranglée, des antennes coudées et circule en file. Une jeune blatte est massive, d’un seul tenant, et détale vers un recoin sombre. Pour ces insectes-là, notre page [cafards à Fresnes](/cafards/fresnes) vous guide.' },
    { q: 'Les fourmis peuvent-elles revenir quelques mois après ?', a: 'C’est possible si une autre colonie trouve un nouvel accès. Notre garantie d’**un an** couvre ce cas pour l’espèce traitée : nous revenons voir, comprendre et compléter. Prévenez-nous dès les premières fourmis, sans pulvériser entre-temps.' },
    { q: 'Un samedi soir, des fourmis partout dans la cuisine : pouvez-vous venir à Fresnes en urgence ?', a: 'Oui, nous travaillons chaque jour, tard compris. Cuisine de restaurant, chambre de nourrisson ou crèche passent devant. Une image par WhatsApp ou un appel au **07 68 07 72 19** déclenche le rappel.' },
    { q: 'Dois-je colmater immédiatement la fissure d’où elles sortent ?', a: 'Mieux vaut attendre : bloquées, les ouvrières perceraient ailleurs, en un point plus difficile à localiser. Nous laissons d’abord les ouvrières emporter l’appât ; ensuite seulement, seuils, appuis de fenêtre et traversées de câbles et de tuyaux sont calfeutrés, comme le préconise l’université du Kentucky.' },
    { q: 'Couvrez-vous aussi les villes qui touchent Fresnes ?', a: 'Oui : [Antony](/fourmis/antony), que Fresnes jouxte côté Hauts-de-Seine, [Rungis](/fourmis/rungis), séparée par la voie des laitières, et [L’Haÿ-les-Roses](/fourmis/l-hay-les-roses), où la Bièvre s’écoule après avoir quitté Fresnes. Wissous, l’autre voisine essonnienne, n’a pas encore de page fourmis.' },
    { q: 'Comment obtenir un prix pour des fourmis à Fresnes ?', a: 'Deux photos (l’insecte, son itinéraire) par WhatsApp, ou un coup de téléphone au **07 68 07 72 19**. Nous vous indiquons l’espèce probable, l’étendue estimée de la colonie et un devis écrit, gratuit, sans obligation.' },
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
      titre: 'Se débarrasser des fourmis à Fresnes (94260) : le résumé en sept points clés',
      points: [
        '**Tarif** : 120 € TTC au minimum en appartement ; pavillon, commerce, école ou résidence sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Espèce d’abord** : noire des pelouses, pharaon des immeubles chauffés, charpentière du bois mouillé ou petite fourmi des dalles.',
        '**La piste avant le produit** : on repère la brèche, puis on agit.',
        '**L’appât pour la reine** : rapporté au nid par les ouvrières, il assure l’élimination de la colonie.',
        '**Aucun spray ni fumigène** en attendant notre venue : le nid s’en moque, et le gel perd son attrait.',
        '**Garantie un an**, attestation sur simple demande.',
        '**Disponibles chaque jour**, du matin jusque tard le soir, avec une équipe basée à Saint-Maurice.',
      ],
    },
    barometre: 'Les données de cette page sur les ouvrières, les reines et la vitesse d’action des appâts proviennent des sources universitaires et encyclopédiques listées en bas de page. Une poignée de fourmis autour de l’évier ? Notre guide [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) détaille les bons gestes.',
    interventionNote: 'Vous hésitez sur l’insecte ? Testez notre [aide à l’identification](/identifier-nuisible), parcourez [nos fiches sur les espèces de fourmis](/fourmis) ou découvrez la méthode sur [notre page traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'À Fresnes, nos méthodes de traitement contre les fourmis',
      intro: 'Grand ensemble chauffé, pavillon des années 1930, maison de pierre du vieux bourg, commerce de la place Charcot : on ne s’y prend pas de la même façon, parce qu’on n’y rencontre pas la même fourmi.',
      items: [
        { t: 'Un appât au goût de la colonie', x: 'Certaines fourmilières réclament du sucré, d’autres des protéines, et ce besoin bascule au fil des mois. Nous choisissons la formule en conséquence ; déposée en gouttelettes, elle voyage d’ouvrière en ouvrière jusqu’à la chambre royale.' },
        { t: 'Un traitement direct du nid', x: 'Quand la fourmilière est repérée sous une dalle, dans une jardinière ou dans une boiserie, notre technicien **Certibiocide** l’atteint directement, en appoint du gel. Chez la charpentière, le produit est injecté dans les couloirs creusés.' },
        { t: 'Les brèches refermées', x: 'La colonne une fois remontée, nous bouchons ce qui lui servait de porte : seuil, rail de baie, gaine, traversée de canalisation. L’université du Kentucky décrit précisément cette démarche.' },
        { t: 'Moins d’eau, moins de ponts', x: 'Gouttière percée, fuite sous un évier, massif plaqué contre la façade : nous vous les signalons, car l’université de Californie conseille de garder le bois sec et le pied des murs dégagé.' },
        { t: 'Les fausses bonnes idées', x: 'Pas de bombe sur la piste tant que le gel travaille, pas de diffuseur fumigène : on voit des fourmis mortes, mais le nid, lui, continue de pondre.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Fresnes : six atouts de notre société de désinsectisation',
      items: [
        { t: 'Le prix avant le trajet', x: 'Un appartement démarre à 120 € TTC ; tout autre lieu fait l’objet d’un devis écrit et offert.' },
        { t: 'Un diagnostic d’espèce', x: 'Chaque fourmi a ses goûts : un gel mal choisi reste intact sur la piste.' },
        { t: 'Le nid comme cible', x: 'Faire disparaître les ouvrières visibles ne suffit pas ; c’est la reine qu’il faut atteindre.' },
        { t: 'Des produits professionnels encadrés', x: 'Techniciens certifiés Certibiocide, gels autorisés, posés à dose minime dans des recoins inaccessibles.' },
        { t: 'Un regard sur le bâtiment', x: 'Nous montrons les joints, seuils et boiseries à reprendre pour que les fourmis ne retrouvent pas le chemin.' },
        { t: 'Un suivi de près', x: 'Partis de Saint-Maurice, nos techniciens reviennent vérifier le résultat, du Clos La Garenne aux Tourvoies.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Fresnes : vos gestes utiles et vos erreurs à éviter avant la visite',
      faire: [
        'Ranger **sucre, sirop, pâtisseries et céréales** dans des boîtes à couvercle.',
        'Enlever le bol de **nourriture du chat ou du chien** après le repas.',
        'Suivre la **file** du regard pour voir où elle disparaît.',
        'Faire un **gros plan** d’une fourmi à côté d’une pièce de monnaie.',
        'Signaler toute **sciure** ou tout **insecte ailé** aperçu.',
      ],
      eviter: [
        'Arroser les fourmis d’un **spray** acheté en grande surface.',
        'Allumer un **diffuseur** fumigène.',
        'Effacer la piste à grande eau, au **vinaigre** ou à l’eau de Javel.',
        'Empiler les **boîtes-appâts** du commerce un peu partout.',
        'Combler la **fissure** d’arrivée avant notre passage.',
      ],
      note: 'Des fourmis ailées sortent d’un mur ou d’une plinthe ? Lisez notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) pour savoir si la colonie habite chez vous.',
    },
    tarifsIntro: 'À Fresnes, nous fixons le prix du traitement anti-fourmis d’après la fourmi identifiée, la surface à couvrir et les extérieurs éventuels (jardin, cour, couloirs communs). Vous le recevez sur la seule base de vos photos.',
    garantie: {
      titre: 'Fresnes : que se passe-t-il si les fourmis reviennent pendant l’année ?',
      paras: [
        'Plusieurs causes possibles : une colonie voisine qui découvre une autre entrée (logement d’à côté, jardinière, gaine), une pièce de bois toujours mouillée qui rappelle la charpentière, ou un spray passé trop tôt, qui a tué les porteuses en chemin vers le nid.',
        'Durant **un an**, le retour de l’espèce traitée dans les pièces où nous avons travaillé nous fait revenir : constat, puis reprise du traitement. Si la colonie arrive des parties communes ou de chez un voisin, le compte rendu que nous vous avons laissé appuie votre demande au bailleur ou au syndic.',
      ],
    },
    pros: {
      titre: 'Bailleurs, commerces, écoles de Fresnes : organiser la lutte contre les fourmis',
      intro: 'Avec plus de quatre-vingt-cinq logements sur cent en appartement, une colonie de bâtiment concerne vite plusieurs portes. Chaque intervention professionnelle donne lieu à un rapport.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Visite de chaque foyer signalé, puis des circulations et des locaux techniques : face à la pharaon, un traitement partiel ne tient pas.' },
        { t: 'Commerces de bouche', x: 'Passage rideau fermé, gel tenu à distance des aliments, document à remettre aux inspecteurs dans le cadre du règlement (CE) 852/2004.' },
        { t: 'Écoles et crèches', x: 'Créneau sans enfants (congés, mercredi), points de pose inaccessibles, rapport transmis à la direction ou à la commune.' },
        { t: 'Entreprises des parcs d’activités', x: 'Bureaux chauffés en permanence, coins repas, réserves : diagnostic d’espèce et pose discrète hors des heures d’activité.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement des fourmis à Fresnes : verrouiller les passages',
      items: [
        { t: 'Calfeutrer', x: 'Refaites un joint de seuil fendu, comblez l’espace autour d’un tuyau de vidange, recollez une plinthe.' },
        { t: 'Éloigner le vert du mur', x: 'Paillis, pots et plantes grimpantes à un pas de la façade : les ouvrières perdent leur passerelle.' },
        { t: 'Assécher le bois', x: 'Une gouttière réparée, une pièce humide ventilée, une planche pourrie changée : la charpentière n’a plus où s’installer.' },
        { t: 'Ne rien laisser traîner', x: 'Plan de travail essuyé, fruits sous cloche, poubelle vidée chaque soir.' },
        { t: 'Surveiller avril', x: 'Les premières journées tièdes réveillent les colonies : regardez seuils et bas de baies.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Fresnes (94260) : une société de désinsectisation joignable chaque jour',
      paras: [
        'Restaurant envahi à la veille d’un contrôle sanitaire, crèche ou chambre de bébé colonisée, nuée d’ailés surgie d’un mur : ces **urgences** sont placées en tête du planning, soirs et week-ends compris.',
        'Une photo par WhatsApp ou un appel au **07 68 07 72 19** suffit : nous revenons vers vous avec un tarif et une heure. Notre **exterminateur** part de Saint-Maurice muni des gels qui conviennent à chacune des quatre fourmis décrites ici.',
      ],
    },
    mairieNote: 'À Fresnes, une colonie qui sort des couloirs, des caves ou des gaines d’une résidence se signale d’abord, par écrit, au bailleur ou au syndic. S’il ne bouge pas et que l’hygiène de l’immeuble se dégrade, la mairie peut être prévenue.',
  },
}

export default fiche
