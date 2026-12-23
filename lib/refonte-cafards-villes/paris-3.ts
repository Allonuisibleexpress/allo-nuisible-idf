// Cafards à Paris 3e (75003) : page refondue le 23/12/2026, écrite pour l’arrondissement.
// Faits : geo.api.gouv.fr et dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-3.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75103', 'Paris 3e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 3e Arrondissement (75103) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75103' }
const WIKI_P3 = wiki('3e arrondissement de Paris', 'quartiers, Marais, bâti ancien, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une porte cochère, une cour pavée, trois escaliers et une cave voûtée pour tout le monde : dans le haut Marais, une même adresse peut ressembler à un petit village. Quand des cafards s’y installent, la question n’est pas seulement « dans quelle cuisine ? » mais « dans quel bâtiment sur cour ? ». Nous dressons la carte, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Paris 3e (75003) : le Marais se traite cour par cour',
    paras: [
      'Le 3e, ou arrondissement du Temple, loge **32 179 habitants** sur **1,17 km²**, c’est-à-dire plus de **27 000 au km²** (Insee). Ses rues sont parmi les plus anciennes de Paris : Wikipédia y signale la plus vieille maison datée de la capitale, achevée en **1407**. Avant une visite dans le **Marais**, nous demandons donc ce que cache la porte sur rue : un seul immeuble, ou aussi une cour, un bâtiment au fond, un atelier ? Lorsque plusieurs cages d’escalier partagent la même évacuation, elles se contrôlent ensemble.',
      'La réponse oriente la recherche des insectes. La **blatte germanique** colonise une cuisine puis suit la conduite de son escalier ; la **blatte orientale** occupe plutôt le dessous, cave et canalisations de cour. Deux occupants d’une même adresse peuvent donc avoir deux problèmes différents. Avant tout traitement, notre **société de désinsectisation** demande la lettre du bâtiment, l’étage et l’emplacement des descentes d’eau.',
      'Notre point de départ est **Saint-Maurice**, dans le Val-de-Marne, avec des rendez-vous possibles toute la semaine, en journée comme en soirée, à tarif constant. Pour d’autres hôtes indésirables de votre cour, voyez [les rats à Paris 3e](/deratisation/paris-3), [les punaises de lit à Paris 3e](/punaises-de-lit/paris-3) et [les nids de frelons à Paris 3e](/destruction-nid-frelon/paris-3).',
    ],
  },
  chiffres: [
    { valeur: '13 132', texte: 'résidences principales du 3e ont été achevées avant 1919, soit 68,2 % de celles dont l’époque est connue. Nous y vérifions l’état des planchers et le trajet des conduites.', source: INSEE },
    { valeur: '40 %', texte: 'des ménages habitent leur logement depuis dix ans ou plus (7 699 sur 19 267). Cette mémoire des lieux est précieuse pour savoir quand et où les insectes sont apparus.', source: INSEE },
    { valeur: '18 à 29 mm', texte: 'la taille de la blatte orientale, brune très foncée à noire. Dans une cave voûtée, c’est elle que l’on cherche, et non le petit cafard clair des cuisines.', source: WIKI_ORIENTALE },
    { valeur: '18 à 50', texte: 'œufs par oothèque chez la blatte germanique. Une seule capsule oubliée derrière un coffrage peut relancer l’infestation d’une cuisine.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Paris 3e : des Enfants-Rouges à Sainte-Avoie, nos points d’inspection',
    intro: 'Les quartiers administratifs du 3e portent des noms chargés d’histoire : **Arts-et-Métiers**, **Enfants-Rouges**, **Archives**, **Sainte-Avoie**. Le marché, la halle, l’hôtel particulier, l’atelier et le passage privé demandent chacun un regard différent. Nous partons toujours du même principe : regarder ce que les logements d’une adresse ont en commun.',
    zones: [
      {
        nom: 'Le marché des Enfants-Rouges et la rue de Bretagne',
        texte: 'Créé en **1615**, ce marché couvert associe étals et stands de cuisine. Il s’ouvre sur la **rue de Bretagne**. Pour un stand, tout se joue à la fermeture : plan de cuisson dégraissé, évier sec, denrées sous couvercle. Pour l’immeuble d’en face, l’attention se porte sur le local à bacs et, s’il y a une cour, sur les cageots vides qui pourraient y attendre.',
        photo: photoVille('paris-3', 'marche-des-enfants-rouges.jpg', 'L’intérieur du marché couvert des Enfants-Rouges', 'Le **marché des Enfants-Rouges** : dans une cuisine de stand, l’heure de la fermeture compte plus que celle du coup de feu.', 'Popolon', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_III-March%C3%A9_des_Enfants-Rouges.jpg'),
      },
      {
        nom: 'Le Carreau et le square du Temple',
        texte: 'La halle du **Carreau du Temple** accueille aujourd’hui salons et événements. Les rues qui l’entourent mêlent restaurants, ateliers et immeubles d’habitation. Un local change de métier, une cuisine s’installe dans un sous-sol : si cela s’est produit chez vous, la chaleur et les déchets du bâtiment ont pu changer aussi. Nous les recherchons quand des blattes surgissent dans un escalier jusque-là tranquille.',
        photo: photoVille('paris-3', 'carreau-du-temple.jpg', 'La halle métallique du Carreau du Temple', 'Le **Carreau du Temple** : dans les immeubles des alentours, un nouvel usage au rez-de-chaussée peut changer la donne.', 'Carreau du Temple', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Carreau_du_Temple,_Paris_9_April_2014.jpg'),
      },
      {
        nom: 'Les Archives et les hôtels particuliers',
        texte: 'Les anciens **hôtels particuliers** du quartier ont parfois été divisés en appartements. Quand une cuisine y a été créée ou déplacée, ses tuyaux peuvent courir sous un parquet que personne ne veut soulever. Nous travaillons alors par les ouvertures existantes : trappe, plinthe amovible, passage de radiateur. Les boiseries, elles, ne reçoivent aucun produit.',
        photo: photoVille('paris-3', 'hotel-de-soubise.jpg', 'La cour d’honneur de l’hôtel de Soubise, sa colonnade en fer à cheval et sa pelouse plantée d’ifs taillés', 'La cour de l’**hôtel de Soubise** : autour des Archives, le bâti ancien impose de traiter sans abîmer.', 'Chatsam', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Hotel_de_Soubise_cour_d%27honneur_1.JPG'),
      },
      {
        nom: 'Arts-et-Métiers et Saint-Nicolas-des-Champs',
        texte: 'Entre la station Arts et Métiers et l’église **Saint-Nicolas-des-Champs**, commerces de gros, ateliers et restaurants occupent les rez-de-chaussée de rues étroites. Dans une réserve, un stock posé contre une conduite d’eau chaude réunit chaleur et carton. Notre premier conseil est simple : quinze centimètres entre la pile et le mur, pour voir et pour traiter.',
        photo: photoVille('paris-3', 'saint-nicolas-des-champs.jpg', 'Le clocher carré, le pignon et les toits d’ardoise de l’église Saint-Nicolas-des-Champs à Paris', '**Saint-Nicolas-des-Champs** : dans une réserve, une pile de cartons décollée du mur se contrôle d’un coup d’œil.', 'Velvet', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_st_nicolas_des_champs.jpg'),
      },
      {
        nom: 'Sainte-Avoie, ses passages et ses arrière-cours',
        texte: 'Le **passage Sainte-Avoie** s’ouvre par un porche voûté sur une cour pavée et plantée. Une cour peut avoir ses propres points d’humidité : un regard, un robinet d’arrosage, une remise. Lorsqu’une grosse blatte noire entre dans un rez-de-chaussée, nous relevons ces points avant d’accuser la cuisine, et vérifions le seuil des portes qui donnent sur les pavés.',
        photo: photoVille('paris-3', 'passage-sainte-avoie.jpg', 'Le porche voûté, les lanternes et la cour pavée plantée d’arbustes du passage Sainte-Avoie à Paris 3e', 'Le **passage Sainte-Avoie** : regards, seuils et remises d’une cour se vérifient comme les pièces d’un logement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Passage_Sainte_Avoie_-_Paris_III_(FR75)_-_2021-06-16_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cuisine ou cave du Marais : reconnaître l’espèce de cafard en quatre images',
    intro: 'À une même adresse du 3e, le voisin du quatrième et celui du rez-de-chaussée ne parlent pas toujours du même insecte. Comparer les photos évite de réunir une copropriété sur un malentendu. Demandez à chacun une image et le lieu de l’observation.',
    items: [
      {
        nom: 'Blatte germanique : l’hôte des étages',
        texte: 'Brun clair, plate, longue de **13 à 16 mm**, elle affiche deux traits foncés juste après la tête. Elle ne vit pas dehors : si vous l’avez vue dans la cour, elle vient d’un local. Dans un appartement ancien, elle affectionne le coffrage de l’évier, l’arrière de la gazinière et la niche où l’on a logé un lave-linge.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : claire, plate et marquée de deux traits, elle vit dans les logements chauffés.' },
      },
      {
        nom: 'Blatte orientale : l’hôte du sous-sol',
        texte: 'Plus massive (**18 à 29 mm**), sombre comme une châtaigne cirée, elle se déplace lentement et ne vole pas. Caves, canalisations et égouts forment son territoire. Si votre cave est humide et mal aérée, elle peut lui convenir. Le remède associe alors traitement du bas et fermeture des arrivées.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes et jeunes : à chercher sous la cour plutôt que sous l’évier.' },
      },
      {
        nom: 'Oothèque : la génération suivante',
        texte: 'La capsule de la germanique, d’**environ 6 mm**, reste fixée à la mère pendant l’essentiel d’une incubation d’une trentaine de jours. Celle de l’orientale contient de 12 à 18 œufs et se trouve déposée non loin de la nourriture. Notez de quelle pièce provient votre trouvaille : sur un plan d’immeuble, ce détail vaut une piste.',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** au bout de l’abdomen : la femelle déplace sa descendance avec elle.' },
      },
      {
        nom: 'Jeunes : la colonie est proche',
        texte: 'Sans ailes et d’une teinte foncée, les jeunes naissent à **3 mm** environ. Plusieurs tailles réunies au même endroit traduisent des naissances successives. Dans une copropriété, c’est l’information la plus utile à transmettre : elle distingue le logement où la colonie grandit de celui où un adulte ne fait que passer ([cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : leur présence désigne le logement où la colonie se développe.' },
      },
    ],
  },
  local: {
    titre: 'Haut Marais : comment les cafards profitent des cours, des caves et des immeubles partagés',
    paras: [
      'Dans une parcelle ancienne, le **plan** vaut mieux qu’un long discours. Bâtiment sur rue, bâtiment du fond, aile gauche, aile droite : chacun peut avoir son escalier, parfois ses propres descentes, parfois une évacuation commune qui traverse la cour. Nous demandons au gardien ou au syndic un croquis, même à main levée. Quand trois plaintes s’alignent sur la même colonne, la visite peut se limiter à cet escalier. Quand elles se dispersent, la cave ou le local à bacs devient la première étape.',
      'L’ancienneté des occupants joue en votre faveur. L’Insee estime que **7 699 ménages** du 3e, soit 40 %, sont dans leurs murs depuis dix ans ou davantage. Ils se souviennent de la fuite de l’an passé, de la cuisine refaite au deuxième ou du jour où la cave a été inondée. Ce sont des dates à rapprocher de l’arrivée des insectes. Un quart d’heure de conversation sur le palier fait parfois gagner une visite entière.',
      'Il faut aussi compter avec les absents : **4 583 logements** sur 26 437, soit 17,3 %, sont des résidences secondaires ou occasionnelles. Un appartement inoccupé au milieu d’une colonne doit pouvoir être ouvert le jour du passage collectif. Le syndic a donc intérêt à prévenir longtemps avant, avec deux dates possibles et un moyen de confier la clé, plutôt que de renoncer à l’étage.',
      'Le quartier vit enfin de ses rez-de-chaussée : galeries, boutiques, ateliers, restaurants. Certains n’ont ni aliments ni cuisine, mais un sanitaire, un chauffe-eau et quelques colis suffisent à retenir des blattes. Un vernissage laisse des verres et des restes de buffet pour la nuit. Vider l’évier et sortir le sac le soir de l’événement reste la protection la plus simple contre une visite de blattes ([petit cafard brun clair : que faire](/blog/petit-cafard-marron-clair)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 3e (75003) : du plan de l’immeuble au dernier contrôle',
    etapes: [
      { t: 'Situer', x: 'Bâtiment, escalier, étage, pièce : ces quatre mots accompagnent votre photo. Ils nous servent à préparer un devis gratuit et à repérer les voisins à prévenir. Pour un T1 ou un T2, comptez **dès 120 € TTC** ([nos tarifs détaillés](/tarifs/cafards)) ; pour une cage d’escalier, le chiffrage est global.' },
      { t: 'Examiner', x: 'Le technicien commence par le logement, continue par le palier, puis descend si les indices l’y invitent. Il regarde les trappes, les coffrages, les seuils sur cour et les traversées de voûte. Chaque trace est reportée sur le croquis. À la fin, on sait ce qui relève d’un appartement et ce qui relève de l’immeuble.' },
      { t: 'Traiter', x: 'En étage, la préférence va au **gel appât**, précis et compatible avec un intérieur ancien. En cave, une pulvérisation ciblée peut être décidée et confiée à un professionnel **Certibiocide**. La **vapeur sèche** complète le travail autour des fours, des joints et des plinthes sans charger la pièce en produit.' },
      { t: 'Confirmer', x: 'Des plaques de contrôle, numérotées par logement, montrent où l’activité persiste. Nous revenons dans les conditions fixées au devis, ajustons et remettons l’attestation. La **garantie d’un an** désigne les pièces ou parties communes prises en charge, pour éviter toute confusion entre voisins.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 3e (75003) : cinq exemples types autour d’une cour',
    cas: [
      { t: 'Exemple : trois plaintes, un seul escalier', x: 'Au deuxième, au troisième et au cinquième, les cuisines se superposent. Le quatrième ne dit rien, faute d’avoir été interrogé. La visite des quatre logements révèle, dans ce cas d’école, un foyer derrière l’évier de ce quatrième étage. Le traitement de la colonne se fait alors en un seul rendez-vous, sans déranger l’autre bâtiment.' },
      { t: 'Exemple : l’atelier d’artisan sur cour', x: 'Un petit frigo, une bouilloire et des chutes de carton dans un local chauffé. Les blattes sont sous l’établi, près de la prise. Nous protégeons les matières fragiles, plaçons l’appât hors des zones de travail et convenons d’un coin repas unique, facile à essuyer.' },
      { t: 'Exemple : la cave voûtée du bâtiment du fond', x: 'De grosses blattes noires près d’un regard, des cartons posés à même la terre battue. Le syndic fait dégager le sol et ouvrir les box. Nous traitons les bas de murs et la canalisation, puis signalons la réparation à prévoir. Les étages ne reçoivent un traitement que si la même espèce y est confirmée.' },
      { t: 'Exemple : le stand de cuisine sous une halle', x: 'Peu de place, un gril, un évier, des voisins de chaque côté. L’intervention se cale sur la fermeture et commence par un dégraissage du bloc de cuisson. Un gel posé sur une surface grasse n’attire personne. Le relevé est ensuite joint au dossier d’hygiène du commerçant.' },
      { t: 'Exemple : le grand appartement découpé en deux', x: 'Depuis la division, les deux cuisines s’adossent au même mur et chacun soupçonne l’autre. Nous visitons les deux côtés le même jour. Si l’abri se trouve dans la cloison, il n’appartient à personne en particulier : le gel est mis de part et d’autre et le passage rebouché.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards en copropriété à Paris 3e : qui décide du traitement, et sur quel budget ?',
    paras: [
      'Un peu plus d’un tiers des résidences principales, **34,5 %**, sont habitées par leur propriétaire (6 652 logements, Insee). Celui-ci finance le traitement de son appartement. Dès que la cave, la gaine ou le local à poubelles est en cause, il s’adresse au **syndic**, chargé des parties communes. Une description précise, avec photos et numéro d’escalier, a plus de poids qu’une phrase générale sur « des insectes dans l’immeuble ».',
      'Les locataires, eux, sont 11 416 ménages, dont 1 682 dans un logement social loué vide. La règle posée par l’article 6 de la loi du 6 juillet 1989 est la même pour tous ces baux d’habitation : le bailleur délivre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Alertez-le par écrit, conservez une copie et proposez des créneaux d’accès. Le coût d’une désinsectisation des parties communes peut ensuite figurer dans les **charges récupérables** (service-public.fr).',
      'Lorsque la cause est discutée, évitez les accusations dans le hall. Un compte rendu technique, l’avis de l’**ADIL** sur vos droits et, au besoin, une rencontre avec un **conciliateur de justice** permettent d’avancer. Ni l’un ni l’autre ne tranche le litige comme le ferait un juge. Entre-temps, le bail suit son cours, loyer compris. D’autres cas de figure sont détaillés dans notre guide [qui paie les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À combien revient une désinsectisation contre les cafards à Paris 3e ?', a: 'Pour un T1 ou un T2, le tarif part de **120 € TTC**. Une cage d’escalier, une cave ou un commerce fait l’objet d’un devis gratuit unique. Pour comparer, demandez toujours ce qui est compris : pièces, méthode, contrôle éventuel et garantie ([nos tarifs](/tarifs/cafards)).' },
    { q: 'Mon immeuble du Marais a trois bâtiments sur cour : faut-il tous les traiter contre les cafards ?', a: 'Pas forcément. On traite les logements et les locaux reliés entre eux, puis on contrôle les autres. Une enquête par escalier, avec date et photo, permet de limiter l’intervention au bâtiment concerné, ou d’élargir si la cave commune est touchée.' },
    { q: 'J’ai vu une grosse blatte noire dans la cour pavée : va-t-elle entrer chez moi ?', a: 'C’est possible au rez-de-chaussée, par un seuil disjoint ou une évacuation. La blatte orientale reste toutefois attachée aux endroits frais et humides, et ne vole pas. Signalez le regard ou la cave au syndic et posez un bas de porte si le jour passe dessous ([gros cafard noir](/blog/cafard-noir-maison)).' },
    { q: 'Je vis près du marché des Enfants-Rouges : mes fenêtres laissent-elles entrer des cafards ?', a: 'Ce n’est pas leur chemin habituel. La blatte germanique, celle des cuisines, circule à l’intérieur des bâtiments. Regardez plutôt les sacs de courses, les conduites et le local à bacs. Une fenêtre ouverte sur le marché n’explique pas une colonie sous l’évier.' },
    { q: 'Peut-on traiter un appartement d’hôtel particulier sans toucher aux boiseries ni au parquet ?', a: 'Oui dans le cas général, puisque l’appât se place derrière les appareils et dans les fentes techniques. Nous repérons avec vous les éléments fragiles et évitons de les démonter. Si une trappe manque pour atteindre une conduite, le propriétaire choisit l’artisan qui la créera.' },
    { q: 'Notre galerie prépare un vernissage et des cafards sont apparus : quelle solution ?', a: 'Prévenez-nous avec la date de l’événement. Un traitement au gel de la kitchenette et des sanitaires ne touche ni les murs d’exposition ni les œuvres. Il ne fera pas disparaître la colonie en une nuit : prévoyez un buffet éloigné du foyer et un ramassage des restes le soir même.' },
    { q: 'Je suis grossiste dans le quartier des Arts-et-Métiers : comment vérifier mes colis ?', a: 'Choisissez une table claire près de l’entrée, ouvrez un carton par lot et regardez les plis, les fonds et les bandes adhésives. Mettez de côté tout colis suspect dans un sac fermé et envoyez une photo. Les palettes propres se rangent ensuite à distance du mur et des tuyaux.' },
    { q: 'Le gardien peut-il coordonner l’accès aux logements ?', a: 'Oui, s’il est d’accord et mandaté par le syndic. Il peut afficher la date, noter les absents et ouvrir la cave. Les clés d’un appartement ne se confient qu’avec l’autorisation de son occupant. Nous préparons une feuille de passage pour savoir ce qui a été vu.' },
    { q: 'Que faire si un voisin refuse le traitement des cafards ?', a: 'Restez factuel : proposez-lui une simple inspection, puis transmettez votre constat au syndic ou à son bailleur. Nous n’entrons jamais sans accord. Votre logement peut être traité et ses passages rebouchés, mais le risque de retour demeure tant que l’autre côté reste inconnu.' },
    { q: 'Existe-t-il un bon moment de l’année pour traiter une cave voûtée du 3e ?', a: 'Le bon moment est celui où l’on observe des insectes et où les box peuvent être ouverts. Une cave change moins de température qu’un appartement. Profitez d’un nettoyage collectif ou d’un débarras pour programmer le passage, car un sol dégagé se traite bien mieux.' },
    { q: 'Je loue un logement social dans le 3e : puis-je vous appeler directement ?', a: 'Vous pouvez nous demander un avis ou un devis, mais commencez par prévenir votre bailleur par écrit. Il a peut-être déjà une entreprise attitrée ou un passage prévu dans l’immeuble. Donnez-lui la pièce, la date et une photo, et gardez la preuve de votre envoi.' },
    { q: 'Les immeubles proches de République ou du Temple ont-ils plus de cafards ?', a: 'Aucun chiffre public ne permet de comparer les rues de l’arrondissement. Une adresse se juge sur ses indices : jeunes blattes, capsules, déjections, plaintes sur une même colonne. Méfiez-vous des cartes qui classent les quartiers sans expliquer leur méthode.' },
    { q: 'Quelle différence entre une désinsectisation et une désinfection ?', a: 'La première élimine des insectes, la seconde réduit les microbes sur des surfaces. Après des cafards, un nettoyage au détergent des plans de travail et des placards est utile, une fois l’activité retombée. Il ne remplace pas le traitement, et le traitement ne lave pas la cuisine.' },
    { q: 'Le fumigène vendu en grande surface peut-il traiter tout un escalier ?', a: 'Non. La fumée n’entre pas correctement dans les planchers et les coffrages, et elle repousse les blattes vers d’autres étages. Le déclencher dans une cage commune expose aussi les voisins sans les avertir. Préférez une action décidée avec le syndic ([limites du fumigène](/blog/fumigene-anti-cafard)).' },
    { q: 'Comment savoir si le traitement fonctionne dans plusieurs appartements ?', a: 'Par un comptage identique partout : même type de plaque, même durée, un numéro par logement. L’université de Californie situe la baisse nette à une semaine ou plus avec un appât. Un seul étage qui ne suit pas la tendance devient le prochain à inspecter.' },
    { q: 'Ma cuisine est minuscule et sans fenêtre : l’humidité suffit-elle à attirer des cafards ?', a: 'Elle les aide à rester, mais il faut d’abord qu’ils arrivent. Essuyez l’évier, faites réparer le robinet et la ventilation, puis fermez le tour des tuyaux. Sans eau stagnante ni miettes, l’appât devient aussi bien plus attirant pour ceux qui restent.' },
    { q: 'Vieil immeuble et enfant asthmatique : faut-il traiter vite ?', a: 'Oui, il vaut mieux agir sans tarder et en parler au médecin de l’enfant. Les blattes laissent des **allergènes** susceptibles d’aggraver l’asthme. Signalez cette situation dès l’appel : nous privilégierons, lorsque c’est possible, le gel placé hors d’atteinte et la vapeur dans les joints.' },
    { q: 'Intervenez-vous en urgence le dimanche dans le Marais ?', a: 'Oui, l’équipe travaille aussi le dimanche et en soirée, au tarif habituel. Expliquez ce qui rend la situation urgente : service à assurer, bébé, invasion en plein jour. Nous fixons l’heure selon la tournée et vous donnons les bons gestes en attendant.' },
    { q: 'Quels arrondissements couvrez-vous autour du 3e pour les cafards ?', a: 'Tous ses voisins : [Paris 1er](/cafards/paris-1) et [Paris 2e](/cafards/paris-2) à l’ouest, [Paris 4e](/cafards/paris-4) pour le reste du Marais, [Paris 10e](/cafards/paris-10) au-delà de République et [Paris 11e](/cafards/paris-11) à l’est. La liste complète se trouve sur [cafards à Paris](/cafards/paris).' },
    { q: 'Quels éléments joindre pour un devis de copropriété ?', a: 'Le nombre d’escaliers, celui des logements signalés, l’accès aux caves et deux ou trois photos. Un croquis de la cour est un vrai plus. Envoyez le tout par WhatsApp ou exposez le dossier au **07 68 07 72 19** : le devis est gratuit et peut être présenté au conseil syndical.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P3,
    wiki('Marché des Enfants-Rouges', 'création en 1615'),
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
      titre: 'Traiter les cafards à Paris 3e (75003) : les sept choses à retenir',
      points: [
        '**Tarif de départ** : 120 € TTC pour un T1 ou un T2, devis gratuit pour un escalier ou une cour ([tarifs cafards](/tarifs/cafards)).',
        '**La bonne question** : quel bâtiment, quel escalier, quelle colonne d’eau ?',
        '**Deux espèces, deux étages** : la germanique dans les cuisines, l’orientale dans les caves.',
        '**Intérieurs anciens** : gel dans les fentes techniques, rien sur les boiseries.',
        '**Copropriété** : une enquête par palier avant de voter un traitement.',
        '**Commerces et ateliers** : une réserve décollée du mur et un coin repas unique.',
        '**Garantie d’un an**, attestation nominative, rendez-vous possibles tous les jours.',
      ],
    },
    barometre: 'L’âge des immeubles, la durée d’occupation et le nombre de résidences secondaires proviennent du recensement ; aucun de ces chiffres ne compte des cafards. Les repères historiques sont tirés de Wikipédia et les données sur les insectes, d’universités ou de fiches d’espèces. Pour connaître notre façon de travailler dans toute la région, ouvrez la page [désinsectisation des cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'Des images de nos passages en Île-de-France sont visibles plus bas. Vous avez ramassé une capsule dans un placard ou une cave ? Comparez-la avec notre article sur [les oothèques et leurs formes](/blog/oeufs-de-cafards-ootheques-reconnaitre) avant de la jeter.',
    methodes: {
      titre: 'Quel traitement anti-cafards choisir dans un immeuble ancien de Paris 3e ?',
      intro: 'Pierre, plâtre, bois et vieux enduits n’acceptent pas tout. Dans le 3e, une bonne méthode atteint les insectes et laisse l’immeuble intact. Voici comment nous répartissons les rôles entre la cuisine, la cour et la cave.',
      items: [
        { t: 'Le gel, du fond du placard à la gaine', x: 'Son format minuscule permet de viser derrière une moulure ou dans une charnière. Les blattes germaniques le consomment puis regagnent leur abri. C’est la solution que l’université de Californie place devant la pulvérisation, en rappelant qu’il faut compter une semaine ou plus.' },
        { t: 'La vapeur sèche, pour les matériaux qui la supportent', x: 'Carrelage, inox et joints sains s’y prêtent bien. Nous l’évitons sur un placage décollé ou un enduit friable. Là où elle convient, la chaleur détruit insectes et capsules au passage de la buse, sans laisser d’insecticide.' },
        { t: 'La pulvérisation, réservée au bas de l’immeuble ou aux gros foyers', x: 'Une cave à blattes orientales ou une colonie qui déborde peut la justifier. Le titulaire du **Certibiocide** délimite la zone, informe les occupants et respecte le délai de retour. La cour, les plantations et les surfaces alimentaires restent en dehors.' },
        { t: 'Le colmatage, pour séparer les logements', x: 'Un joint autour d’une conduite, une plaque sur une trappe, un seuil réglé : ces petits travaux évitent que deux voisins n’échangent leurs insectes. Nous fermons ce qui est à portée et listons le reste pour l’entreprise de la copropriété.' },
        { t: 'Le remède du voisin, à prendre avec prudence', x: 'Bicarbonate, laurier ou poudre retrouvée dans un tiroir : dans un immeuble, dix essais différents brouillent les pistes et peuvent détourner les insectes du gel. Mettez-vous d’accord sur une seule méthode ([les remèdes maison à l’épreuve](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
      ],
    },
    pourquoi: {
      titre: 'Cafards à Paris 3e : ce que notre société de désinsectisation apporte à un immeuble',
      items: [
        { t: 'Un regard d’ensemble', x: 'Nous dessinons les liens entre logements, cave et commerce, au lieu d’additionner des visites sans rapport entre elles.' },
        { t: 'Le respect des lieux', x: 'Protection des sols, démontage minimal, accord préalable avant toute ouverture : un appartement du Marais n’est pas un chantier.' },
        { t: 'Un devis lisible en assemblée', x: 'Chaque zone a sa ligne, avec la méthode et les passages prévus. Les copropriétaires savent ce qu’ils votent.' },
        { t: 'Une parole mesurée', x: 'Si un seul studio est touché, nous ne vendons pas le traitement de la cour. Si la cave est en cause, nous l’écrivons.' },
        { t: 'Des compétences vérifiables', x: 'Le **Certibiocide** de nos techniciens peut vous être présenté, comme les références des produits utilisés.' },
        { t: 'Des horaires souples', x: 'Occupants en journée, artisans le matin, restaurateurs la nuit : nous organisons la tournée autour de leurs présences.' },
      ],
    },
    attente: {
      titre: 'Cafards dans une cour ou un escalier de Paris 3e : préparer la visite ensemble',
      faire: [
        'Afficher dans le hall une **feuille d’observations** : date, étage, taille de l’insecte.',
        'Ouvrir le **box de cave** et soulever ce qui repose sur le sol.',
        'Rincer les **bacs à déchets** de la cour, puis refermer les couvercles.',
        'Dégager la **trappe** de la gaine et le dessous de l’évier.',
        'Désigner **une personne** qui accueillera le technicien au porche.',
      ],
      eviter: [
        'Traiter **un palier sur deux** avec des produits différents.',
        'Déposer un **meuble de cuisine** infesté dans la cour commune.',
        'Boucher un **aérateur** ou une ventilation en croyant fermer un passage.',
        'Laisser un **buffet** ou une vaisselle de réception jusqu’au lendemain.',
        'Désigner un **coupable** avant d’avoir vu les logements.',
      ],
      note: 'Pour animer la discussion entre voisins, partagez notre article sur les [cafards en appartement](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'Dans le 3e, le devis distingue ce qui se passe chez vous et ce qui concerne la cour, l’escalier ou la cave. Un appartement seul se chiffre sur photo ; une adresse à plusieurs bâtiments demande un croquis, le nombre de portes et un relevé des accès. L’étude est gratuite dans les deux cas.',
    garantie: {
      titre: 'Retour de cafards à Paris 3e : relire le plan, puis appliquer la garantie',
      paras: [
        'Conservez le croquis remis après le passage. En cas de nouvelle observation dans les **douze mois**, indiquez l’escalier, le logement et la pièce. Si la zone a été traitée, nous revenons la contrôler et la reprendre. Le nouveau point est ajouté au plan, ce qui montre si l’insecte suit le même chemin.',
        'Il arrive qu’un autre bâtiment prenne le relais, qu’un box soit resté fermé ou qu’un commerce ait changé d’activité. Ces lieux ne sont pas couverts par la garantie d’un appartement, mais ils peuvent expliquer le retour. Notre compte rendu le précise, afin que le **syndic** étende le traitement là où il manque.',
      ],
    },
    pros: {
      titre: 'Restaurants, ateliers, galeries et syndics de Paris 3e : un plan contre les cafards',
      intro: 'Une seule cour peut abriter un restaurant, un atelier et vingt logements. Le règlement (CE) 852/2004 s’adresse aux premiers, qui manipulent des denrées et doivent prévoir la lutte contre les nuisibles. Les autres ont intérêt à suivre le même calendrier.',
      items: [
        { t: 'Restaurants et stands de marché', x: 'Dégraissage, gel, relevé et attestation, avec un passage calé sur la fermeture. À compléter par la lecture de notre [guide du plan de lutte](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Ateliers et commerces de gros', x: 'Table de contrôle des colis, allée le long des murs, plaques de surveillance près des conduites et des sanitaires.' },
        { t: 'Galeries et boutiques', x: 'Intervention invisible pour le public, œuvres et tissus tenus à l’écart, surveillance renforcée après chaque réception.' },
        { t: 'Conseils syndicaux et gardiens', x: 'Enquête par escalier, dates annoncées, clés tracées et bilan par bâtiment à présenter lors de l’assemblée générale.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les cafards dans un immeuble du 3e : cinq règles à partager',
      items: [
        { t: 'Un signalement rapide', x: 'Un seul message au syndic avec une photo vaut mieux que six mois de conversations dans l’escalier.' },
        { t: 'Une cour débarrassée', x: 'Cartons et vieux meubles ne doivent pas y séjourner. Le regard et la grille restent visibles et accessibles.' },
        { t: 'Des caves rangées en hauteur', x: 'Quelques étagères et des caisses plastiques fermées laissent le sol libre et facilitent toute inspection.' },
        { t: 'Des travaux terminés proprement', x: 'Après une salle de bains refaite, demandez une photo du tour des tuyaux avant la pose du coffrage.' },
        { t: 'Un relevé deux fois par an', x: 'Une plaque collante par cuisine volontaire et une par cave : la copropriété détecte un retour avant qu’il ne gagne les étages.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 3e (75003) : quand tout un escalier attend une réponse',
      paras: [
        'Des insectes en pleine lumière, un stand qui doit ouvrir, un nouveau-né au fond de la cour : décrivez la situation sans la minimiser. Les **urgences** passent avant les visites de routine, tous les jours de la semaine, et un premier tri se fait à distance.',
        'Composez le **07 68 07 72 19** ou utilisez WhatsApp. Donnez l’adresse, le code du porche et la lettre du bâtiment : l’**exterminateur** envoyé de Saint-Maurice ira directement au bon escalier. Si d’autres occupants sont touchés, prévenez-les avant son arrivée afin qu’il puisse voir leur cuisine.',
      ],
    },
    mairieNote: 'La mairie de **Paris Centre**, qui réunit les quatre premiers arrondissements, est installée dans le 3e. Pour des cafards dans une cour, une cave ou un logement privé, le premier courrier va pourtant au **syndic** ou au **bailleur**. Si le bâtiment se dégrade et que rien ne bouge, la mairie peut vous indiquer la démarche à suivre.',
  },
}

export default fiche
