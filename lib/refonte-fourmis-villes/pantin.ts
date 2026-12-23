// Fourmis à Pantin (93500) : page refondue le 23/12/2026, écrite pour la ville. Angle : une ville d’appartements, où l’étage
// et le sol (pavés, dalles, bandes d’herbe) orientent le diagnostic.
// Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/pantin.txt).
// Aucune mention de Tapinoma. Pas de lien vers la page département (absente).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('93055', 'Pantin')
const INSEE = { label: 'Insee, dossier complet, Pantin (93055) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93055' }
const WIKI_PAN = wiki('Pantin', 'canal de l’Ourcq, quartiers, grands ensembles, aménagement du site du port, histoire industrielle, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À quel étage habitez-vous ? C’est la première question que nous posons à un Pantinois qui a des fourmis. Au rez-de-chaussée, la colonie vit probablement dehors, sous un pavé ou une bordure. Au quatrième, elle partage peut-être l’immeuble avec vous. Le traitement change du tout au tout, et la réponse tient en une photo.',
  societe: {
    titre: 'Société de désinsectisation à Pantin (93500) : près de 19 logements sur 20 sont des appartements',
    paras: [
      'Pantin tient sur **5 km²** entre les portes de Paris et Bobigny, avec **61 929 habitants**. En 2023, l’Insee y dénombre 27 391 appartements pour 1 037 maisons. Les fourmis pantinoises sont donc, avant tout, une affaire d’immeubles : balcons, halls, gaines, locaux de tri, commerces au pied des façades. Le jardin individuel reste l’exception.',
      'La ville s’est construite autour du **canal de l’Ourcq** et de la voie ferrée, qui la coupaient déjà en deux au XIXe siècle : le Village d’un côté, les Quatre-Chemins de l’autre. Les usines ont suivi, puis les grands ensembles et, plus récemment, les résidences du port. Une **société de désinsectisation** y passe en une journée d’une façade de brique à un hall vitré, et ne cherche pas la fourmi au même endroit.',
      'Nous venons de **Saint-Maurice** par le périphérique, tous les jours de la semaine, en soirée également. Votre visiteur n’a pas six pattes, ou il pique ? Voyez plutôt [punaises de lit à Pantin](/punaises-de-lit/pantin), [dératisation à Pantin](/deratisation/pantin), [guêpes à Pantin](/destruction-nid-guepes/pantin) ou [frelons à Pantin](/destruction-nid-frelon/pantin).',
    ],
  },
  chiffres: [
    { valeur: '94,7 %', texte: 'des logements pantinois sont des appartements (Insee, 2023). Ce chiffre ne dit rien des insectes, mais il explique notre premier réflexe : demander l’étage et interroger le palier.', source: INSEE },
    { valeur: '9 859', texte: 'ménages occupent leur logement depuis moins de cinq ans, plus d’un sur trois. En arrivant, on ignore si des fourmis passaient déjà par là : une question au gardien ou au voisin fait gagner du temps.', source: INSEE },
    { valeur: '1,5 à 2,5 mm', texte: 'pour une ouvrière de fourmi pharaon, la spécialiste des immeubles chauffés. À cette taille, on croit voir une miette qui se déplace.', source: WIKI_PHARAON },
    { valeur: '20 ans', texte: 'environ de vie pour une reine de fourmi noire. Elle peut rester plus longtemps dans la résidence que bien des locataires : c’est elle que l’appât doit atteindre.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Pantin, du pavé au dernier étage : où la colonie se cache dans la ville',
    intro: 'Wikipédia distingue cinq quartiers : Mairie-Hoche, Quatre-Chemins, Petit Pantin-Les Limites, Église et Les Courtillières. Plutôt que de les réciter, nous avons retenu cinq décors, car le sol et la hauteur en disent plus long sur les fourmis que le nom de la rue.',
    zones: [
      {
        nom: 'Aux Quatre-Chemins : le commerce en bas, les logements au-dessus',
        texte: 'Ce quartier né de l’autre côté du canal s’est développé avec l’industrie. Lorsqu’une boutique alimentaire occupe le rez-de-chaussée, une file aperçue au premier étage pose une question simple : monte-t-elle de la réserve ou descend-elle d’un appartement ? Nous observons dans quel sens les ouvrières portent leur nourriture. Celles qui sont chargées rentrent au nid, et nous n’avons plus qu’à les suivre. Dans les deux cas, le commerçant et l’habitant ont intérêt à être informés en même temps.',
        photo: photoVille('pantin', 'sainte-marthe-facade.jpg', 'Le clocher pointu et la façade de l’église Sainte-Marthe des Quatre-Chemins sous un ciel bleu', '**Sainte-Marthe des Quatre-Chemins** : autour de l’église, on regarde le rez-de-chaussée avant les étages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Sainte_Marthe_Quatre_Chemins_-_Pantin_(FR93)_-_2021-04-25_-_2.jpg'),
      },
      {
        nom: 'Au bord de l’Ourcq : des pavés, encore des pavés',
        texte: 'Les espaces publics du site du port ont gardé un esprit minéral, avec de longues bandes d’herbe entre les immeubles. Pour la petite fourmi des gazons, un joint entre deux pavés et un ruban de pelouse composent un logis parfait. Elle n’a aucune raison de monter chez vous. Les appartements en rez-de-jardin restent les plus concernés : on y vérifie le rail de la baie, la grille d’aération et le bas des cloisons.',
        photo: photoVille('pantin', 'place-de-la-pointe.jpg', 'La place de la Pointe à Pantin, une grande esplanade pavée, des arbres et des immeubles au fond', 'La **place de la Pointe** : une vaste étendue de pavés, où une petite fourmilière ne dérangerait personne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Pointe_-_Pantin_(FR93)_-_2021-04-25_-_1.jpg'),
      },
      {
        nom: 'Dans les squares : la dalle, le massif et la fourmi',
        texte: 'Une dalle de béton garde la chaleur, un massif garde la fraîcheur : entre les deux, la fourmi noire des jardins trouve son compte. Le square Montgolfier offre ce mélange, avec ses plaques disjointes bordées d’arbustes. Un square relève de la mairie, et nous n’y intervenons pas à la demande d’un riverain. Le même décor existe pourtant en miniature au pied de certaines résidences, le long d’une allée ou d’une rampe d’accès. C’est là que notre recherche commence.',
        photo: photoVille('pantin', 'square-montgolfier.jpg', 'Chemin de grandes dalles de béton disjointes entre un mur incliné et des massifs d’arbustes, square Montgolfier à Pantin', 'Le **square Montgolfier** : dalles irrégulières et arbustes, le genre de décor qu’apprécie la fourmi noire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Montgolfier_-_Pantin_(FR93)_-_2021-04-25_-_1.jpg'),
      },
      {
        nom: 'Derrière les façades de brique',
        texte: 'Rue Théophile-Leducq, la brique dessine des losanges au-dessus du trottoir. Un mur de ce type se compose de centaines de joints, et il suffit qu’un seul soit creusé près d’une fenêtre pour offrir un accès. Dans une maison ou un petit immeuble ancien, nous examinons aussi l’appui des fenêtres en bois : si l’eau y stagne, la charpentière peut s’y intéresser. Repeindre un appui fatigué à temps évite d’avoir à le remplacer. Côté rue comme côté cour, le contrôle se fait par temps sec, quand les ouvrières sortent et que les fentes se voient bien.',
        photo: photoVille('pantin', 'maisons-rue-leducq.jpg', 'Façades de maisons en brique rouge et jaune à motifs, persiennes blanches, jardinières de géraniums et cheminées, rue Théophile-Leducq à Pantin', 'La **rue Théophile-Leducq** et sa brique à motifs : sur ce type de façade, chaque joint se contrôle à l’œil.', 'Artvill', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_4,_6,_8,_10_Rue_Th%C3%A9ophile_Leducq,_Pantin_juin_2020_1.jpg'),
      },
      {
        nom: 'Dans les tours et les grands ensembles',
        texte: 'Les Courtillières, la cité des Pommiers, la cité des Auteurs : Pantin compte plusieurs grands ensembles. Une tour superpose des salles de bains identiques, reliées par les mêmes conduits. Si la fourmi pharaon s’y trouve, elle circule de l’une à l’autre sans mettre une patte dehors. Avant tout traitement, nous conseillons donc de sonner chez les voisins du dessus et du dessous. Leur réponse décide de la taille de l’intervention : un logement, une colonne entière ou, plus rarement, tout un hall.',
        photo: photoVille('pantin', 'rue-du-pont-de-pierre.jpg', 'Des tours d’habitation aux façades ocre de la rue du Pont-de-Pierre, au-dessus d’une avenue', 'Des tours **rue du Pont-de-Pierre** : dans un immeuble haut, la colonne de tuyaux compte plus que la pelouse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Immeubles_Rue_Pont_Pierre_-_Pantin_(FR93)_-_2023-03-28_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les fourmis de Pantin selon l’étage, la saison et la taille',
    intro: 'Trois indices valent un long discours : la hauteur du logement, le mois de l’année et la longueur de l’insecte. Croisez-les avec les portraits suivants, puis envoyez-nous un cliché pour confirmation.',
    items: [
      {
        nom: 'Fourmi noire des jardins : le rez-de-chaussée et le balcon',
        texte: 'Lasius niger mesure **3 à 5 mm** et porte bien son nom : elle niche en terre. Au pied d’un immeuble, elle passe de la bordure au rail de la baie vitrée. Plus haut, un grand bac de balcon peut lui convenir. Une colonie adulte réunit **5 000 à 15 000** fourmis, ce qui explique la vitesse à laquelle une goutte de sirop se couvre d’ouvrières.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Pantin, demandez-vous d’abord ce qui pousse sur le balcon.' },
      },
      {
        nom: 'Fourmi pharaon : tous les étages, toute l’année',
        texte: 'Minuscule, jaune pâle, elle vit dans les **bâtiments chauffés** et se moque du calendrier. Des fourmis en décembre au sixième étage doivent faire penser à elle. Il est inutile de l’attendre sous une dalle de jardin : sa colonie se tient près d’une source de tiédeur, derrière une plinthe ou le long d’un tuyau. Un appât qu’elle accepte et un voisinage prévenu font la différence, alors qu’une bombe ne supprime que les promeneuses du jour.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : une ouvrière de 2 mm sur un lavabo pantinois passe aisément pour un grain de semoule.' },
      },
      {
        nom: 'Fourmi charpentière : là où le bois a pris l’eau',
        texte: 'Camponotus ligniperda joue dans une autre catégorie, avec des ouvrières de **7 à 15 mm**. Elle creuse le bois **humide ou abîmé** : cadre de fenêtre ancien, plancher sous une douche qui fuit, bac à fleurs en planches. Elle essaime principalement en mai et juin. Un petit monticule de sciure sous une fenêtre mérite donc un coup de téléphone, même si vous n’avez aperçu qu’une seule fourmi.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans un immeuble ancien de Pantin, elle met sur la piste d’un bois mouillé.' },
      },
      {
        nom: 'Fourmi des gazons : la voisine des pavés',
        texte: 'Tetramorium est petite, brun foncé, et vit entre les pavés, sous les dalles ou dans les pelouses. Elle occupe les cours, les allées et les terrasses sans rien demander à personne. Nous ne la traitons que lorsqu’elle s’invite dans un hall, un commerce ou un séjour en rez-de-jardin.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : une habitante discrète des cours pavées de Pantin.' },
      },
    ],
  },
  local: {
    titre: 'Canal, béton et balcons : comment vivent les fourmis dans une ville aussi minérale que Pantin',
    paras: [
      'On imagine la fourmi à la campagne. Elle s’accommode pourtant très bien d’une ville dense, et Pantin compte **12 375 habitants au km²**. Un pavé descellé, une fosse d’arbre, une jardinière de deux mètres lui suffisent. Elle trouve même en ville ce qui lui manque ailleurs : des miettes sur un banc, un pot de confiture sur une étagère, une poubelle de cuisine à hauteur d’antenne.',
      'Le canal, mis en service au début du XIXe siècle, a attiré l’industrie puis les promeneurs. Il n’apporte pas de fourmis, puisqu’aucune de nos quatre espèces ne vit dans l’eau. Il rappelle en revanche que l’humidité se surveille : une fenêtre en bois exposée à la pluie, un caillebotis de balcon jamais sec, un parquet voisin d’une fuite. Ces trois supports sont ceux que nous examinons quand une fourmi de plus d’un centimètre nous est signalée.',
      'Plus de la moitié des résidences principales, **57,7 %**, ont été achevées entre 1946 et 1990 (15 275 sur 26 454, constructions d’avant 2021). Les appartements s’y empilent, et avec eux les conduits. Le passage d’un tuyau sous l’évier est parfois dissimulé par une rosace que personne n’a soulevée depuis la pose. Nous la soulevons. Une piste qui s’interrompt net au pied d’un meuble y trouve en général son explication. L’université du Kentucky cite d’ailleurs ces passages de tuyaux et de câbles, avec les seuils et les fenêtres, parmi les ouvertures à calfeutrer.',
      'Pantin change vite : la ville comptait 26 554 logements en 2017 et 28 931 six ans plus tard. Un appartement neuf peut voir des fourmis dès son premier printemps, car la terre des plantations et les joints de façade existent avant même les rideaux. Signalez-le au promoteur ou au syndic si le défaut concerne la construction, et ne bouchez rien avant d’avoir vu où passe la file.',
      'Dernier paramètre pantinois : le mouvement. On emménage, on rend les clés, on récupère une plante ou un meuble de balcon chez le précédent occupant. Une colonie en pot voyage ainsi d’une adresse à l’autre, bien emballée. Avant de rentrer une grande jardinière, posez-la une heure sur un carton clair, tapotez le bac et regardez ce qui sort. Quelques fourmis isolées ne sont rien ; une agitation générale, avec des œufs ou des larves blanches transportés en hâte, signale un nid qu’il vaut mieux ne pas installer dans le séjour.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Pantin (93500) : une visite en quatre temps, de la rue à l’évier',
    etapes: [
      { t: 'L’étage, la photo, le devis', x: 'Écrivez-nous sur WhatsApp avec l’image de la fourmi, l’étage et la pièce. Pour un appartement, nos interventions débutent à **120 € TTC**. Une boutique, un hall ou une maison appelle un devis gratuit : les critères figurent sur la page [tarifs fourmis](/tarifs/fourmis).' },
      { t: 'Un tour par l’extérieur', x: 'Au rez-de-chaussée, le technicien commence sur le trottoir ou dans la cour : pavés, bordures, bas de façade. En étage, il regarde le balcon et les jardinières. Il entre ensuite et suit la piste jusqu’à la plinthe, la rosace ou la grille qui l’avale.' },
      { t: 'Des gouttes au bon endroit', x: 'Il applique un **gel appât professionnel** sélectionné selon l’espèce. Les ouvrières le consomment, l’emportent et le redistribuent jusqu’à la reine. Un nid découvert sous une dalle ou dans une boiserie reçoit un traitement localisé. L’ensemble est réalisé par un titulaire du **Certibiocide**.' },
      { t: 'Les fentes, puis le bilan', x: 'Les passages accessibles sont colmatés. Vous constatez en général une nette accalmie sous **48 h**, et l’extinction de la colonie se poursuit dans l’ombre. Si besoin, un second passage est organisé. L’attestation remise mentionne l’intervention, couverte par **un an de garantie**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Pantin (93500) : cinq cas types, classés du rez-de-chaussée au dernier étage',
    cas: [
      { t: 'Cas type au rez-de-jardin : la baie sur pelouse', x: 'Une résidence récente, une terrasse de six dalles, une bande d’herbe. Les fourmis entrent par le trou d’évacuation du rail. Le gel est déposé à cet endroit précis, le nid traité sous la dalle s’il est visible, et le rail reçoit une petite grille fine.' },
      { t: 'Cas type en boutique : le présentoir à pâtisseries', x: 'Chaque matin, la commerçante trouve une file entre le mur et la vitrine. L’intervention se fait rideau baissé. Le socle est déplacé, l’appât mis hors de contact des aliments, et le sac de sucre de la réserve passe dans un seau à couvercle.' },
      { t: 'Cas type au troisième : le bac à oliviers', x: 'Des fourmis noires se promènent dans le salon, alors qu’aucune piste ne monte de la rue. Il faut alors soulever le grand bac du balcon : sa terre peut abriter toute une colonie. L’élimination de la colonie passe alors par le bac : on le traite ou on remplace sa terre, loin de l’appartement, et l’entrée sous la porte-fenêtre est calfeutrée.' },
      { t: 'Cas type au septième : la salle de bains en février', x: 'Il gèle dehors et de minuscules fourmis jaunes se promènent sur la tablette. La saison écarte le jardin. Photo à l’appui, le gestionnaire est averti et les appartements de la même colonne sont contrôlés avant la pose d’un appât commun.' },
      { t: 'Cas type sous les toits : la lucarne qui fuit', x: 'Une grosse fourmi brune, puis deux, puis de la sciure sur l’oreiller. L’encadrement de la lucarne est mou sous le doigt. Les galeries sont traitées ; le propriétaire fait reprendre l’étanchéité et changer la pièce de bois.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, HLM ou copropriétaire à Pantin : comment répartir les frais d’un traitement anti-fourmis',
    paras: [
      'À Pantin, **70,4 %** des ménages louent leur logement et 36,1 % habitent un HLM. La règle de départ est la même pour tous : le logement remis au locataire doit être décent, ce qui suppose l’absence d’espèces nuisibles et de parasites (loi du 6 juillet 1989, article 6). Un message daté au bailleur ou à l’agence, avec photo, ouvre donc le dossier.',
      'Vous venez d’arriver et les fourmis étaient déjà là ? Relisez l’état des lieux et signalez-le sans tarder. Vous habitez depuis longtemps et la file mène au paquet de sucre ? Le bailleur peut estimer que l’entretien courant est en cause. L’ADIL de votre département aide à y voir clair, et le conciliateur de justice intervient gratuitement si le dialogue se bloque. Dans tous les cas, ne laissez pas la situation s’étirer : une colonie de printemps prend de l’ampleur pendant que les courriers se croisent.',
      'En copropriété, chacun règle ce qui se passe chez lui, tandis que le syndic s’occupe des gaines communes, du hall ou de la cour. Dans un immeuble loué, la désinsectisation des parties communes peut être répercutée dans les charges. Notre guide [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend chaque situation.',
    ],
  },
  faq: [
    { q: 'Je vis au rez-de-chaussée près du canal de l’Ourcq : les fourmis viennent-elles de la berge ?', a: 'Pas forcément. Un nid très proche est plus probable : sous une dalle de terrasse, dans une bordure ou au pied de la façade. Nous suivons les ouvrières chargées de nourriture, car elles rentrent chez elles et nous montrent la direction.' },
    { q: 'Quel est le prix d’un traitement des fourmis dans un appartement pantinois ?', a: 'Il commence à **120 € TTC**. Une grande surface, plusieurs logements ou un commerce demandent un devis, gratuit et basé sur vos photos. Vous le recevez avant de prendre votre décision.' },
    { q: 'Des fourmis au cinquième étage d’une tour, est-ce vraiment possible ?', a: 'Oui, de deux façons. La fourmi pharaon vit dans l’immeuble lui-même, au chaud. La fourmi noire peut, elle, occuper un gros bac de balcon ou grimper le long d’une façade végétalisée. La couleur et la taille permettent de choisir entre les deux.' },
    { q: 'Mon appartement neuf au bord du port a déjà des fourmis : est-ce un défaut de construction ?', a: 'Leur présence ne le prouve pas. Les plantations et les joints extérieurs offrent des abris dès la livraison. Si nous trouvons un passage mal fermé en façade, photographiez-le et transmettez-le au syndic ou au promoteur avant de le faire reprendre.' },
    { q: 'J’habite une maison de brique à Pantin : faut-il refaire tous les joints ?', a: 'Non, seulement ceux que les fourmis utilisent ou qui laissent entrer l’eau. Le bon ordre consiste à traiter la colonie, attendre l’arrêt de la file, puis reprendre le joint. Un rejointoiement trop précoce les envoie chercher une autre ouverture.' },
    { q: 'Les fourmis de la cour pavée de notre immeuble peuvent-elles abîmer les pavés ?', a: 'Elles sortent un peu de sable des joints, ce qui se voit surtout au printemps. Regarnir et balayer suffit en général. Un pavé qui s’enfonce franchement a une autre cause, que le syndic peut faire vérifier.' },
    { q: 'Je suis locataire en HLM aux Courtillières : puis-je commander moi-même le traitement ?', a: 'Contactez d’abord votre bailleur par écrit : il peut disposer d’un prestataire et doit savoir si d’autres logements sont touchés. Rien n’interdit de nous demander un devis pour information, mais n’avancez pas de frais sans avoir reçu sa réponse.' },
    { q: 'La boulangerie en bas de chez moi attire-t-elle les fourmis dans les étages ?', a: 'Rien ne permet de l’affirmer sans suivre la file. Une piste peut très bien naître dans une gaine ou une jardinière et n’avoir aucun lien avec le commerce. Parlez-en au syndic, qui pourra proposer une visite commune.' },
    { q: 'Intervenez-vous sur une péniche habitée amarrée sur l’Ourcq ?', a: 'Oui, si elle sert de logement. Le bois humide y fait l’objet d’une attention particulière, ainsi que les amarres et les plantes de pont, que des fourmis peuvent emprunter. Indiquez-nous l’emplacement et envoyez des photos pour le devis.' },
    { q: 'Notre local d’activité dans une ancienne usine a des fourmis près de la kitchenette : que prévoir ?', a: 'Une visite en dehors des heures de travail, le meuble d’évier vidé et la liste des endroits où l’on mange. Le gel se pose sans arrêter l’activité. Un simple tiroir à biscuits partagé explique bien des colonnes de fourmis. Prévenez aussi l’équipe de ménage, pour qu’elle n’essuie pas les points de gel le soir même.' },
    { q: 'Comment joindre l’exterminateur en urgence à Pantin ?', a: 'Par téléphone, au **07 68 07 72 19**, tous les jours et le soir. Dites tout de suite s’il s’agit de fourmis ailées, de sciure, d’une chambre de bébé ou d’un commerce alimentaire : ces situations changent l’organisation de la visite.' },
    { q: 'Puis-je poser des boîtes appâts du supermarché avant votre visite ?', a: 'Mieux vaut attendre. Deux appâts en concurrence compliquent la lecture de la piste, et un produit que l’espèce boude ne sert à rien. Si une boîte est déjà en place, laissez-la et dites-le au technicien, avec le nom du produit si l’emballage n’a pas été jeté.' },
    { q: 'Faut-il quitter l’appartement pendant l’intervention ?', a: 'Pour une pose de gel, non. Si un nid demande un traitement localisé, le technicien vous précise quelle zone éviter et combien de temps. Il vous montre ensuite les points d’appât à ne pas laver.' },
    { q: 'Combien de temps les ouvrières mettent-elles à disparaître ?', a: 'Le recul est en général visible sous 48 h. Selon l’université de Californie, un appât donne une forte baisse en 5 à 10 jours, et une colonie complète peut demander plusieurs semaines. Quelques retardataires ne signifient donc pas un échec. Si la file reste aussi dense au bout de deux semaines, appelez-nous pour un contrôle.' },
    { q: 'Une fourmi seule sur le mur annonce-t-elle une invasion ?', a: 'Elle peut être une éclaireuse en quête de nourriture. Capturez-la, photographiez-la, essuyez les surfaces et rangez les aliments sucrés. Si d’autres empruntent le même trajet le lendemain, vous avez une piste, et il est temps de nous l’envoyer.' },
    { q: 'Les fumigènes vendus en magasin nettoient-ils un appartement entier ?', a: 'Non. L’université du Kentucky explique que ces diffuseurs n’atteignent pas les insectes cachés, or le nid l’est toujours. Vous vaporisez un produit dans tout le logement, et la reine continue de pondre.' },
    { q: 'Comment différencier une fourmi ailée d’un termite ?', a: 'Regardez la silhouette : la fourmi a la taille fine et des antennes coudées, le termite un corps presque droit. Un doute sur un bois attaqué mérite une confirmation. Commencez par notre [outil pour identifier un nuisible](/identifier-nuisible), puis envoyez l’image.' },
    { q: 'Votre garantie couvre-t-elle un appartement où les voisins n’ont pas été traités ?', a: 'Elle couvre pendant un an les zones que nous avons traitées chez vous. Avec la fourmi pharaon, un étage oublié peut toutefois entretenir le problème : nous vous le dirons dès le diagnostic, pour que le gestionnaire puisse agir à la bonne échelle.' },
    { q: 'Dans quelles villes autour de Pantin traitez-vous les fourmis ?', a: 'Nous avons une page pour [Les Lilas](/fourmis/les-lilas) et pour [Bobigny](/fourmis/bobigny). Nos techniciens se déplacent aussi au Pré-Saint-Gervais, à Aubervilliers, à Romainville et dans le nord-est de Paris.' },
    { q: 'Quelles informations noter avant de vous appeler depuis Pantin ?', a: 'L’étage, la pièce, la date de la première file et le nombre de logements touchés à votre connaissance. Avec une photo de l’insecte, ces éléments suffisent pour préparer un devis gratuit au **07 68 07 72 19** ou sur WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_PAN,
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
      titre: 'Fourmis à Pantin (93500) : sept réponses courtes avant d’aller plus loin',
      points: [
        '**D’où viennent-elles ?** Du dehors en rez-de-chaussée, parfois de l’immeuble lui-même en étage.',
        '**Combien cela coûte-t-il ?** Dès 120 € TTC pour un appartement ; devis gratuit pour les autres lieux.',
        '**Avec quoi traitez-vous ?** Un gel appât professionnel, que les ouvrières rapportent à la reine.',
        '**Quand voit-on un résultat ?** Sous 48 h en général, davantage pour éteindre la colonie.',
        '**Faut-il prévenir les voisins ?** Oui, surtout si les fourmis sont jaunes et minuscules.',
        '**Et si elles reviennent ?** Un an de garantie sur les zones traitées.',
        '**Qui appeler ?** Le 07 68 07 72 19, sept jours sur sept, ou WhatsApp avec une photo.',
      ],
    },
    barometre: 'Nous séparons les faits des impressions : l’Insee fournit les données sur les logements pantinois, les universités et l’encyclopédie celles sur les insectes. Les références sont en bas de page, et les espèces se comparent sur notre page [toutes les fourmis](/fourmis).',
    interventionNote: 'Cette visite suit le protocole présenté sur notre page [traitement contre les fourmis](/services/fourmis), adapté ici aux immeubles de Pantin.',
    methodes: {
      titre: 'Quel traitement contre les fourmis selon votre logement à Pantin ?',
      intro: 'Un rez-de-jardin et un septième étage n’ont ni les mêmes fourmis ni les mêmes accès. Retrouvez votre situation.',
      items: [
        { t: 'Rez-de-chaussée sur cour ou jardin', x: 'Appât à l’intérieur, recherche du nid à l’extérieur, puis fermeture du rail, du seuil ou de la grille empruntée. C’est la configuration la plus rapide à comprendre.' },
        { t: 'Étage avec balcon', x: 'Les bacs et les soucoupes sont inspectés avant les murs. Si la colonie loge dans la terre, inutile de traiter la cuisine entière.' },
        { t: 'Étage sans plante ni balcon', x: 'La recherche s’oriente vers les conduits et les logements voisins. Le gel se pose autour des arrivées d’eau, derrière les plinthes et sous les meubles bas.' },
        { t: 'Maison ou petit immeuble ancien', x: 'Façade, joints et boiseries sont passés en revue. Un bois atteint reçoit un soin localisé, et la cause de l’humidité vous est signalée.' },
        { t: 'Hall, cave ou local commun', x: 'L’accord du syndic ou du bailleur est nécessaire. Le traitement vise la source commune, et chaque occupant est invité à ranger les denrées chez lui.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que les Pantinois peuvent attendre de notre société de désinsectisation face aux fourmis',
      items: [
        { t: 'Une réponse claire à la photo', x: 'Nous vous disons s’il faut traiter, attendre ou simplement déplacer une jardinière.' },
        { t: 'L’habitude des immeubles', x: 'Codes, gardien, voisins absents : l’organisation compte autant que le gel.' },
        { t: 'Un appât choisi, pas un produit unique', x: 'Une fourmi de 2 mm et une autre de 12 mm n’appellent pas la même réponse.' },
        { t: 'Le respect de votre intérieur', x: 'Les points de gel sont discrets, et les meubles déplacés retrouvent leur place.' },
        { t: 'Des papiers en règle', x: 'Devis gratuit, attestation, technicien titulaire du **Certibiocide** : votre bailleur dispose de tout.' },
        { t: 'Des horaires de ville active', x: 'Fin de journée ou week-end, nous venons quand vous êtes chez vous.' },
      ],
    },
    attente: {
      titre: 'Avant le rendez-vous à Pantin : cinq gestes qui aident, cinq qui brouillent la piste des fourmis',
      faire: [
        'Demandez au **palier** si quelqu’un d’autre voit des fourmis.',
        'Soulevez les **pots du balcon** et regardez dessous.',
        'Repérez dans quel sens vont les fourmis **chargées**.',
        'Videz le **meuble sous évier** pour dégager les tuyaux.',
        'Fermez **miel, sirops et céréales** dans des boîtes.',
      ],
      eviter: [
        'Nettoyer la **piste** juste avant notre arrivée.',
        'Déclencher un **fumigène** dans la salle de bains.',
        'Jeter une **jardinière** pleine de fourmis dans le local de tri.',
        'Démonter une **trappe commune** sans l’accord du syndic.',
        'Attendre l’**hiver** en espérant que tout s’arrête.',
      ],
      note: 'En cuisine, quelques habitudes limitent déjà les visites : elles sont réunies dans notre article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Pour un appartement pantinois, le traitement commence à 120 € TTC. Le devis évolue si plusieurs logements sont concernés, si un nid extérieur doit être traité ou s’il s’agit d’un commerce. Il reste gratuit dans tous les cas.',
    garantie: {
      titre: 'Une garantie d’un an contre le retour des fourmis dans votre logement de Pantin',
      paras: [
        'Les zones que nous traitons sont garanties un an. Si vous revoyez la même espèce à ces endroits, prenez une photo et contactez-nous : le technicien recherche ce qui a changé et reprend le traitement là où c’est nécessaire.',
        'Des fourmis dans une autre pièce ou d’une autre espèce racontent une histoire différente, qui demande un nouveau diagnostic. Pour profiter pleinement de la garantie, laissez le gel en place, évitez les bombes insecticides et conservez votre attestation.',
      ],
    },
    pros: {
      titre: 'Boutiques, hôtels, bureaux et résidences : traiter les fourmis chez les professionnels de Pantin',
      intro: 'L’Insee recense huit hôtels et 735 chambres dans la commune, auxquels s’ajoutent bureaux, restaurants et commerces de quartier. Chacun a ses horaires, et le traitement s’y plie.',
      items: [
        { t: 'Hôtels et hébergements', x: 'Un plateau oublié ou un minibar mal fermé suffit à lancer une file. Nous traitons la chambre, contrôlons ses voisines et vérifions l’office de l’étage.' },
        { t: 'Restaurants, boulangeries, épiceries', x: 'Le passage se cale hors service. L’attestation trouve sa place dans le dossier demandé au titre du règlement (CE) 852/2004.' },
        { t: 'Bureaux', x: 'Tisanerie, cafétéria, tiroirs personnels : une courte note aux salariés sur les denrées ouvertes facilite le travail de l’appât.' },
        { t: 'Gestionnaires d’immeubles', x: 'Un planning par colonne d’appartements, un seul type de gel et des consignes identiques pour tous évitent les traitements dispersés.' },
      ],
    },
    prevention: {
      titre: 'Vivre à Pantin sans fourmis dans la cuisine : cinq habitudes selon votre étage',
      items: [
        { t: 'En rez-de-jardin', x: 'Gardez vingt centimètres dégagés entre les plantations et la façade, et brossez le rail de la baie au printemps.' },
        { t: 'Sur un balcon', x: 'Surélevez les bacs, videz les soucoupes et rempotez dehors si vous voyez des fourmis dans la terre.' },
        { t: 'En étage courant', x: 'Une rosace bien plaquée et un joint propre autour des tuyaux ferment la voie la plus discrète. Profitez d’un changement de robinet ou de lave-vaisselle pour y jeter un œil.' },
        { t: 'Sous les toits', x: 'Contrôlez les lucarnes après les grosses pluies : un bois sec ne tente pas la charpentière.' },
        { t: 'Partout', x: 'Une éponge rincée, une poubelle fermée et un sucrier à couvercle retirent aux éclaireuses leur motif de visite.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Pantin (93500) : un numéro, sept jours sur sept',
      paras: [
        'Une nuée de fourmis ailées dans un séjour, une file qui atteint un berceau, une vitrine alimentaire envahie un samedi matin : dans ces cas d’**urgence**, téléphonez plutôt que d’écrire. Le **07 68 07 72 19** répond aussi en soirée et le dimanche.',
        'Gardez votre calme et vos fourmis : un insecte intact dans un verre retourné nous apprend plus qu’un carrelage aspergé de produit. Notre **exterminateur** pourra ainsi confirmer l’espèce dès son arrivée et choisir l’appât qui convient. Si l’urgence tombe en pleine nuit, fermez la pièce, mettez les aliments à l’abri et envoyez votre photo : elle sera lue avec votre message.',
      ],
    },
    mairieNote: 'Les fourmis d’un square ou d’un quai de Pantin concernent le gestionnaire de l’espace public. Pour un appartement, un hall ou une cour privée, tournez-vous vers le propriétaire, le bailleur ou le syndic.',
  },
}

export default fiche
