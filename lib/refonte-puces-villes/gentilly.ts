// Puces à Gentilly : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/gentilly.txt (extrait Wikipédia) et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94037', 'Gentilly')
const WIKI = wiki('Gentilly', 'quartiers, Bièvre couverte, logement, histoire industrielle, voies et transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Tour du Chaperon-Vert, logement de la cité Gabriel-Péri, maison du Plateau à deux rues de Montrouge, appartement du centre au-dessus de la Bièvre enterrée : à Gentilly, la puce arrive avec un chat, un ancien locataire ou une souris de cave. Nous identifions le vecteur avant d’engager le traitement, sols et tissus compris.',
  societe: {
    titre: 'Société de désinsectisation à Gentilly (94250) : les puces se cachent au sol, pas dans le poil',
    paras: [
      'Le chat se gratte, alors on l’accuse. Il n’héberge pourtant qu’un vingtième de la colonie (**5 %**), quand le gros des troupes, **95 %**, grouille au ras du sol sous trois formes immatures : œuf, larve, nymphe. Tapis, rainures de parquet, coussins, corbeille : voilà le réservoir que notre **société de désinsectisation** s’attache à assécher dans les logements gentilléens.',
      'Coincée entre le **périphérique**, côté Paris, et les deux branches de l’autoroute du Sud (**A6a** et **A6b**), la commune rassemble **19 963 habitants** sur **1,18 km²** (Insee). Wikipédia y compte **90,6 %** d’appartements et seulement **22,3 %** d’habitants propriétaires : on vit ici surtout en immeuble, et en location. Grands ensembles du **Chaperon-Vert** ou de **Reine-Blanche**, immeubles du centre, pavillons du **Plateau** et du **Val-de-Bièvre** : chaque type de logement a ses cachettes et ses voies d’entrée.',
      'Nos techniciens **Certibiocide** rejoignent Gentilly depuis **Saint-Maurice**, sept jours sur sept, en journée comme en soirée. Si la piste mène à des rongeurs, nous associons le traitement des puces à une [dératisation à Gentilly](/deratisation/gentilly) ou à une intervention contre les [souris à Gentilly](/souris/gentilly). Et si vos boutons ressemblent davantage à ceux d’une punaise, comparez avec notre page [punaises de lit à Gentilly](/punaises-de-lit/gentilly).',
    ],
  },
  chiffres: [
    { valeur: '16 906 hab/km²', texte: 'à Gentilly, 19 963 personnes sur 1,18 km² : une concentration de logements chauffés où chats et chiens d’appartement côtoient de près les larves du plancher.', source: GEO },
    { valeur: '22,3 %', texte: 'de propriétaires occupants à Gentilly, quand le département en aligne 44,8 % (Wikipédia). Ici, on loue : et chaque bail qui s’achève peut léguer au suivant les cocons d’un chat disparu.', source: WIKI },
    { valeur: '35 %', texte: 'd’une colonie de puces vit au stade de larve, au fond des fibres et des interstices, à côté de 50 % d’œufs et de 10 % de cocons : l’adulte visible n’en représente que 5 %.', source: WIKI_FLEA },
    { valeur: '12 à 174 jours', texte: 'séparent la ponte de l’insecte adulte, l’écart tenant au thermomètre et à l’hygrométrie. Radiateurs allumés, une tour de Gentilly offre aux puces un éternel printemps.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Gentilly : cinq secteurs vus par un désinsectiseur, de la Bièvre aux autoroutes',
    intro: 'Huit quartiers se partagent ce petit territoire selon Wikipédia, du Chaperon-Vert au Val-de-Bièvre, en passant par Victor-Hugo, Frileuse, Reine-Blanche, Gabriel-Péri, le centre et le Plateau. La puce ne choisit pas un code postal mais un hôte et un abri. Voici ce que nous observons d’un secteur à l’autre.',
    zones: [
      {
        nom: 'Saint-Saturnin et l’allée René-Cassin, sur le lit de la Bièvre',
        texte: 'La rivière longeait autrefois l’**église Saint-Saturnin**, monument classé dont le chœur conserve des vitraux anciens. Depuis le pont de l’avenue Jean-Jaurès, son lit recouvert est devenu une promenade, l’**allée René-Cassin**, jusqu’à la rue de la République. Aux alentours, un appartement ancien peut encore garder un plancher de bois et une cave. Là, les lames écartées servent de nurserie aux larves : le traitement s’applique le long de chaque jointure, puis l’embout fin de l’aspirateur prend le relais pendant deux semaines.',
        photo: photoVille('gentilly', 'saint-saturnin.jpg', 'Girouette au sommet du clocher de l’église Saint-Saturnin de Gentilly', 'La girouette de **Saint-Saturnin** : dans les vieilles maisons du centre, les jointures des parquets abritent œufs et larves de puces.', 'Ibex73', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Saturnin_de_Gentilly_(1).jpg'),
      },
      {
        nom: 'L’avenue Raspail et l’ancien domaine des jésuites',
        texte: 'Au sud-est du vieux village, un collège parisien de jésuites possédait une maison de campagne autour de l’actuelle **avenue Raspail**, parcourue d’un canal et d’un plan d’eau alimentés par la Bièvre ; un bras artificiel, la **Bièvre vive**, coulait de l’autre côté de l’avenue. Il n’en reste que des tracés, dont un dallage derrière des maisons de l’avenue. Pour la puce, ce passé d’eau n’a plus d’effet direct : ce qui compte aujourd’hui, c’est l’animal du foyer, la cave et la présence éventuelle de rongeurs dans les sous-sols voisins.',
        photo: photoVille('gentilly', 'plan-jesuites.jpg', 'Plan ancien de la maison de campagne des jésuites à Gentilly', 'Le **domaine des jésuites** sur un plan ancien : l’eau a disparu sous la ville, la puce, elle, dépend de l’animal et des caves.', 'Corentin Guérin', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Gentilly_AN_propri%C3%A9t%C3%A9_J%C3%A9suites_-_Copie.jpg'),
      },
      {
        nom: 'Parc du Coteau : 2022, la rivière refait surface',
        texte: 'Partout ailleurs sous dalle, un morceau de **Bièvre** est rendu à la lumière depuis 2022, de part et d’autre de la limite avec Arcueil, dans le **parc du Coteau** et son long toboggan accroché à une pente boisée. Berges plantées, talus, bordures de rondins : un décor frais et ombragé. C’est précisément le genre de recoin humide qui convient aux jeunes puces quand un animal y passe ses nuits, alors que les pelouses exposées au soleil les dessèchent. Au retour de promenade, un coup de brosse sur le chien vaut mieux qu’une semaine de démangeaisons au salon.',
        photo: photoVille('gentilly', 'toboggan-parc-coteau.jpg', 'Long toboggan métallique dans une pente boisée, talus de terre et bordure de rondins au parc du Coteau à Gentilly', 'Le toboggan du **parc du Coteau** : à l’ombre des talus boisés, l’humidité ménage les jeunes puces, que le plein soleil assèche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Toboggan_Parc_Coteau_Bi%C3%A8vre_-_Gentilly_(FR94)_-_2026-11-01_-_1.jpg'),
      },
      {
        nom: 'Les cités de l’est : « le 162 » et Reine-Blanche',
        texte: 'Collée à l’**A6b**, au sud-est, se dresse la cité **Gabriel-Péri**, qu’on appelle « le 162 » ; à l’est de la ville, la cité **Reine-Blanche** longe la même autoroute et fait partie des rénovations urbaines programmées. Ces résidences partagent caves, locaux communs et cages d’escalier. Deux scénarios s’y présentent : un animal de compagnie infesté dans un appartement, ou des rongeurs et des chats errants installés au sous-sol, qui déposent leurs puces près des logements du bas. Dans le second cas, le traitement d’un seul appartement ne règle rien sans action du bailleur sur les parties communes.',
        photo: photoVille('gentilly', 'cite-gabriel-peri.jpg', 'Tour d’habitation claire et grand arbre, cité Gabriel-Péri à Gentilly', 'La cité **Gabriel-Péri** : en résidence, des puces au rez-de-chaussée sans animal font chercher du côté des caves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lotissement_162_Rue_Gabriel_P%C3%A9ri_-_Gentilly_(FR94)_-_2026-10-04_-_1.jpg'),
      },
      {
        nom: 'Chaperon-Vert : un grand ensemble partagé avec Arcueil',
        texte: 'Séparé du reste de Gentilly par la tranchée de l’**A6a**, le **Chaperon-Vert** déborde aussi sur la commune d’Arcueil. Comme dans tout grand ensemble, les baux s’y succèdent d’une année sur l’autre. Quand un locataire part avec son chat, les cocons restés dans la moquette peuvent attendre l’arrivant suivant : dans un logement inoccupé, la sortie des adultes est parfois retardée jusqu’au retour d’habitants (université du Kentucky). À la remise des clés, un état des lieux précis et des photos datées vous protègent.',
        photo: photoVille('gentilly', 'allee-parc.jpg', 'Allée résidentielle bordée de bornes et d’arbres entre des immeubles d’habitation à Gentilly', 'L’**allée du Parc**, entre deux immeubles : dans un appartement repris, les cocons laissés par le locataire précédent peuvent se réveiller à l’emménagement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Parc_-_Gentilly_(FR94)_-_2021-11-06_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier une puce à Gentilly : adulte, larve, cocon et piqûre en images',
    intro: 'On se gratte bien avant de voir le coupable. Pour lever le doute, comparez ce que vous observez avec ces quatre clichés. Vous pouvez aussi nous transmettre votre propre photo par WhatsApp : l’identification est offerte.',
    items: [
      {
        nom: 'L’adulte : 1 à 3 mm de muscle et de détente',
        texte: 'Brune, plate vue de face, dépourvue d’ailes, elle file entre les poils et bondit de **18 cm** à la verticale, de **33 cm** à l’horizontale. Sur les chats comme sur les chiens, plus de neuf puces sur dix (**plus de 90 %**) appartiennent à l’espèce du chat. Si vous en voyez quelques-unes, souvenez-vous qu’elles ne forment que **5 %** de l’ensemble : le reste attend au sol.',
        photo: { ...PH_PUCE, legende: 'Puce du chat, espèce reine sur les compagnons de Gentilly, qu’ils miaulent ou qu’ils aboient.' },
      },
      {
        nom: 'La larve : blanche, aveugle aux poils, fidèle au sol',
        texte: 'Ce petit asticot clair, sans pattes, ne s’aventure jamais dans le pelage. Il s’enfouit dans la moquette, sous un meuble bas ou entre deux lames, et compte pour **35 %** des effectifs. Sur ce stade, l’aspirateur n’en capture que **15 à 27 %**, alors qu’il emporte environ **90 %** des œufs : d’où un traitement appliqué au sol pour les atteindre.',
        photo: { ...PH_LARVE, legende: 'Larve de puce : à Gentilly comme ailleurs, son territoire se limite au tapis et aux rainures du plancher.' },
      },
      {
        nom: 'Le cocon : la salle d’attente de la puce',
        texte: 'La larve tisse ensuite une enveloppe que l’on confond avec un flocon de poussière, au pied des plinthes ou sous le lit. Bien calée, la puce achevée y reste **jusqu’à 12 mois** dans une pièce fraîche (université de Californie). D’où ces adultes qui surgissent encore dans la quinzaine suivant la pulvérisation du régulateur de croissance : ils sortent de cocons déjà formés.',
        photo: { ...PH_COCONS, legende: 'Cocons alignés au pied d’une plinthe : volets clos pendant les congés, ils guettent le premier pas dans l’appartement.' },
      },
      {
        nom: 'La piqûre : des grappes sur les chevilles',
        texte: 'Plusieurs boutons rouges rapprochés, qui grattent, entre la cheville et le genou : la puce pique là où son saut la dépose. Moustiques et punaises de lit ont d’autres signatures ([comparer piqûres de puce, de punaise et de moustique](/blog/piqures-punaise-puce-ou-moustique-difference)). Une lésion qui gonfle ou suinte mérite l’avis d’un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Boutons de puces en chapelet sur un mollet, hauteur maximale de son bond.' },
      },
    ],
  },
  local: {
    titre: 'Gentilly au fil des saisons : baux, retours de congés, caves et jardins du Plateau',
    paras: [
      'Avec à peine plus d’un habitant sur cinq propriétaire de son logement, Gentilly change de locataires à un rythme soutenu. Le piège classique : un appartement remis à neuf, mais dont l’ancien occupant avait un chat. Les cocons ont traversé le nettoyage de sortie et s’ouvrent quand les cartons arrivent. Photos datées, état des lieux d’entrée et courrier au propriétaire : ce trio suffit à faire valoir vos droits. Pour la marche à suivre, voyez notre guide [logement inoccupé, retour de congés : que faire contre les puces](/blog/puces-retour-de-vacances-logement-vide).',
      'Les congés produisent le même effet. L’animal part en pension, l’appartement reste clos tout l’été, et les puces déjà formées attendent leur heure. Au retour, la première soirée se termine en démangeaisons. Une coque de puce résiste un an au frais : un été entier loin de chez soi ne l’épuise donc pas. Le premier geste : aspirer chaque pièce dès l’arrivée et sortir le sac immédiatement.',
      'Sous la ville, la **Bièvre** coule dans des ouvrages couverts, sous les pelouses du **parc Picasso** ou la rue Nicolas-Debray, construite sur son lit. Réseaux, caves et parkings offrent des refuges aux rongeurs, et le NPIC, organisme d’information de l’université d’État de l’Oregon, rappelle que rongeurs et animaux sauvages peuvent apporter des puces dans les habitations. Des piqûres au premier niveau d’un immeuble sans animal domestique justifient un contrôle des sous-sols avant tout traitement. Pour les autres pistes (fauteuil chiné, ancien locataire), lisez [des puces sans animal à la maison](/blog/puces-maison-sans-animal).',
      'Les deux quartiers **pavillonnaires**, le **Plateau**, que l’on appelait plateau Mazagran, aux portes de Montrouge, puis le **Val-de-Bièvre**, ont leurs propres scénarios : jardinets, terrasses, abris où dorment les chats du voisinage. Ces maisons ne représentent que **8,3 %** des logements, mais elles ajoutent une source que les étages ignorent : le jardin. Le soleil dessèche les jeunes puces : ce sont les coins d’ombre humides, sous une terrasse ou au pied d’une haie, qu’il faut dégager.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Gentilly (94250) : le déroulé de notre visite',
    etapes: [
      { t: 'Le questionnaire de départ', x: 'Un animal à la maison ? Une arrivée récente, un long séjour ailleurs, un meuble acheté d’occasion ? Ces quatre questions orientent tout. D’après une photo de l’insecte ou des piqûres, nous validons la présence de puces et vous communiquons le montant : **dès 120 € TTC** pour un appartement ; chiffrage spécifique s’il s’agit d’un pavillon ou de bureaux ([nos prix contre les puces](/tarifs/puces)).' },
      { t: 'L’inspection guidée par l’animal', x: 'Tout commence au panier ou au coussin où dort la bête, puis le technicien suit ses trajets : canapé, tapis, jointures du parquet, pied des plinthes, dessous de lit. En pavillon du Plateau, cave et combles sont inspectés ; en résidence, il note les traces de rongeurs repérées près des parties communes.' },
      { t: 'Le traitement proprement dit', x: 'Le produit est un **insecticide professionnel** mêlé à un **régulateur de croissance**, molécule qui stoppe la transformation des œufs et des larves, sur les sols et les tissus d’ameublement. La **vapeur sèche** traite ensuite canapé, coussins et couchage. Nous ne soignons pas l’animal : le vétérinaire s’en occupe, et nous calons notre rendez-vous sur le sien.' },
      { t: 'L’après-passage', x: 'Une quinzaine durant, des puces neuves se montrent : aspirez au quotidien (au pire tous les deux jours), laissez seau et serpillière au placard, sortez le sac aussitôt. Toujours des puces après **4 semaines** ? Notre **garantie 1 an** couvre alors un retour **si besoin**. Le propriétaire ou le syndic reçoit de notre part une attestation écrite.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Gentilly (94250) : cinq histoires de puces à la gentilléenne',
    cas: [
      { t: 'Le studio repris près de la gare RER', x: 'Emménagement un lundi, premières piqûres le mercredi, aucun animal dans les bagages. L’ancien locataire avait un chat, et ses puces attendaient dans la moquette. Nous traitons, rédigeons une attestation, et le nouvel arrivant écrit au propriétaire, qui devait remettre un logement indemne de parasites.' },
      { t: 'Le chat d’intérieur d’une tour du Chaperon-Vert', x: 'Il n’a jamais mis une patte dehors, mais il se gratte. Origine possible : un rongeur dans les caves, un meuble d’occasion, un ancien occupant. Le vétérinaire soigne le chat ; le traitement de la corbeille, du griffoir, du canapé et du dessous des lits suit dans la même semaine, sans quoi le chat se réinfeste au sol.' },
      { t: 'Le retour d’août dans un appartement du centre', x: 'Fermé six semaines, le logement paraît sain ; dès le premier soir, les chevilles chauffent au salon. Les puces formées n’attendaient qu’un signe de vie. Nous intervenons dans chaque pièce où séjournait l’animal avant le départ, pas uniquement là où l’on est piqué.' },
      { t: 'Des piqûres au rez-de-chaussée de Reine-Blanche', x: 'Pas d’animal, mais des démangeaisons à répétition. En résidence, on pense à une souris ou à un chat sans maître réfugié au sous-sol. L’appartement est traité, les indices relevés sont signalés au bailleur, et une intervention contre les [souris à Gentilly](/souris/gentilly) au sous-sol évite la rechute.' },
      { t: 'Le pavillon du Plateau et son chien de jardin', x: 'Le chien est protégé, mais rapporte des puces : sous la terrasse ou derrière l’abri, les chats des maisons voisines ont semé des œufs à l’ombre. Toute la maison y passe, puis nous désignons les recoins à ouvrir au soleil et les vieux coussins à remiser.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Gentilly : la facture revient-elle au bailleur, au locataire ou au syndic ?',
    paras: [
      'Côté droit, l’article 6 du texte de juillet 1989 sur les rapports locatifs impose au propriétaire de louer un bien sans infestation de nuisibles ni de parasites ; les critères du logement décent, rappelés par service-public.fr, excluent eux aussi les animaux nuisibles. Concrètement, si les puces se manifestent dans les premiers jours de votre bail, le traitement incombe en principe au **bailleur**. Faites-le savoir par écrit, en joignant vos photos et la date d’entrée.',
      'Vos puces sont arrivées avec votre chien, bien après la signature ? La règle générale veut que vous payiez. Autre cas de figure : la source est commune à tout l’immeuble (rongeurs des caves, matou installé dans le local à vélos ou la cour). La désinsectisation des parties communes revient alors au **syndic** ou au **bailleur**, et figure dans la liste des **charges récupérables** sur les locataires.',
      'Dans les grands ensembles de Gentilly, prévenez en même temps le gardien et vos voisins : inutile d’assainir un logement si la cave réensemence l’escalier. Sur notre attestation figurent les pièces concernées et l’origine supposée ([location, copropriété : qui règle la note des nuisibles](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Gentilly : combien coûte un traitement contre les puces en appartement ?', a: 'Pour un appartement, la facture part de **120 € TTC**, devis offert avant tout rendez-vous. Pavillon, infestation ancienne ou local d’activité : le chiffrage se fait au cas par cas ([nos prix](/tarifs/puces)).' },
    { q: 'Pouvez-vous intervenir en urgence à Gentilly, même un dimanche ?', a: 'Oui : 7j/7, dimanche compris et jusqu’en soirée, nos équipes partent de Saint-Maurice. Un bébé couvert de piqûres, une remise de clés imminente ? Signalez-le d’entrée, la date retenue en tiendra compte.' },
    { q: 'J’ai emménagé au Chaperon-Vert et je me fais piquer aux jambes : l’ancien locataire est-il en cause ?', a: 'Sans animal chez vous, c’est la piste numéro un : selon l’université du Kentucky, les adultes peuvent différer leur sortie tant que personne n’habite les lieux. Conservez des clichés des boutons et informez votre bailleur par courrier.' },
    { q: 'J’habite la cité Gabriel-Péri et j’ai des puces sans animal : d’où viennent-elles ?', a: 'En résidence avec caves, pensez aux **rongeurs** et aux **chats errants**, capables d’apporter des puces près des logements bas (NPIC). Autre piste : un meuble d’occasion. Si des souris sont confirmées, une [dératisation à Gentilly](/deratisation/gentilly) des sous-sols s’impose.' },
    { q: 'La Bièvre enterrée sous Gentilly favorise-t-elle les puces ?', a: 'Pas directement : la puce a besoin d’un hôte à sang chaud, pas d’une rivière. En revanche, les réseaux et les caves qui l’accompagnent abritent des rongeurs, eux-mêmes porteurs possibles. Le lien passe donc par les souris et les rats, pas par l’eau.' },
    { q: 'Je promène mon chien au parc du Coteau : risque-t-il d’attraper des puces ?', a: 'Les talus ombragés et humides leur conviennent mieux que les pelouses en plein soleil, qui dessèchent les jeunes puces. Un antiparasitaire prescrit par le vétérinaire, renouvelé à date, reste la parade de base, complétée par un brossage au retour.' },
    { q: 'Ma maison du Plateau a un jardin : les chats du quartier peuvent-ils m’amener des puces ?', a: 'Tout à fait. Le matou qui fait la sieste sous votre terrasse sème des œufs ; quelques semaines plus tard, votre compagnon rentre au salon avec les adultes issus de cette ponte. Dégagez ces recoins, laissez entrer la lumière et faites soigner l’animal en même temps que nous traitons la maison.' },
    { q: 'Mon appartement près de l’église Saint-Saturnin a un vieux parquet : est-ce un problème ?', a: 'Un plancher ancien multiplie les cachettes : chaque sillon entre deux lattes peut loger une petite colonie. Le pulvérisateur suit donc toutes les jointures et le bas des murs. À vous ensuite de glisser le suceur fin dans ces rainures, quotidiennement si possible.' },
    { q: 'Je loue en cité HLM à Gentilly : qui doit traiter les puces de la cave ?', a: 'C’est l’affaire du bailleur : une cave relève des parties communes. Écrivez-lui, avec des photos, et demandez une recherche de la source (rongeurs, chat installé). Votre logement se traite séparément si les puces y sont montées.' },
    { q: 'Rentré de vacances à Gentilly, je suis piqué dès le premier soir : pourquoi ?', a: 'D’après l’université de Californie, la nymphe achevée tient **jusqu’à 12 mois** dans sa coque par temps frais, et en sort quand le logement se réanime. Aspirez toutes les pièces dès le retour et appelez-nous si les piqûres se poursuivent au-delà de quelques jours ([les puces, tout savoir](/blog/puces-tout-savoir)).' },
    { q: 'Le marché de Frileuse ou les commerces du centre peuvent-ils transmettre des puces ?', a: 'Le risque est très faible : la puce reste là où dort un animal, pas sur un étal ou dans un sac de courses. Si vous êtes piqué après une sortie, cherchez plutôt chez vous, du côté du couchage de l’animal ou d’un tapis.' },
    { q: 'Faut-il soigner l’animal et traiter le logement en même temps ?', a: 'Oui, idéalement à un ou deux jours près. Un animal soigné seul se recontamine au sol, un logement traité seul récupère des puces vivantes sur le pelage. C’est le vétérinaire qui choisit le produit adapté à votre compagnon.' },
    { q: 'Après votre passage, quand peut-on rentrer avec un bébé ou un chat ?', a: 'Une fois les surfaces bien sèches : le technicien vous précise le délai selon le produit employé. Sortez l’animal pendant l’intervention, protégez l’aquarium en coupant sa pompe, et gardez le bébé loin du sol jusqu’au séchage complet.' },
    { q: 'Pourquoi aspirer chaque jour après le traitement ?', a: 'Parce que des puces continuent d’émerger de leurs cocons pendant environ deux semaines (université de Californie), et que l’aspiration enlève près de 90 % des œufs d’une moquette. Videz le bac ou le sac dans une poubelle extérieure à chaque fois.' },
    { q: 'Une puce peut-elle transmettre un ver à mon chat ?', a: 'C’est le cas du **Dipylidium caninum**, un ténia que le chat ou le chien attrape en avalant une puce porteuse ; l’enfant, plus rarement. Le vétérinaire ou le médecin confirme et traite ; éliminer les puces du logement coupe la transmission à la source.' },
    { q: 'Encore des puces quatre semaines après le traitement : que faire ?', a: 'Quelques puces pendant quelques semaines, c’est attendu. Au-delà de quatre semaines, un nouveau passage peut être nécessaire (université du Kentucky) : appelez-nous, nous revenons dans le cadre de la garantie après avoir cherché la cause.' },
    { q: 'Les piqûres sur les chevilles prouvent-elles la présence de puces ?', a: 'Elles orientent fortement, la puce sautant jusqu’à 18 cm, sans être une certitude. Capturez l’insecte sur un adhésif et envoyez-en la photo : l’identification est gratuite, et votre **exterminateur** ajuste le traitement en conséquence ([identifier un nuisible](/identifier-nuisible)).' },
    { q: 'Un diffuseur insecticide du commerce peut-il remplacer votre intervention ?', a: 'L’université du Kentucky ne conseille pas ces fumigènes face aux puces. Nous préférons poser le produit à la main au pied des plinthes, dans les rainures et sur le canapé, là où se terrent larves et nymphes.' },
    { q: 'Travaillez-vous contre les puces dans les communes voisines de Gentilly ?', a: 'Oui, dans les communes limitrophes : [Arcueil](/puces/arcueil), [Le Kremlin-Bicêtre](/puces/le-kremlin-bicetre), [Montrouge](/puces/montrouge) et le [13e arrondissement de Paris](/puces/paris-13), et plus largement sur le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que mettre sur la photo pour un devis express ?', a: 'L’insecte s’il a été attrapé, vos boutons, le panier du compagnon, un aperçu du sol (lattes, moquette, carrelage). Ajoutez la superficie et le nom de votre cité ou de votre rue : le tout part par WhatsApp, ou bien composez le **07 68 07 72 19**. Le chiffrage ne coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Gentilly (94250) : sept points à retenir',
      points: [
        '**Budget** : 120 € TTC minimum en appartement ; pavillon ou local chiffré à part ([grille tarifaire](/tarifs/puces)).',
        '**Cible prioritaire** : le plancher et les tissus, qui abritent dix-neuf puces sur vingt.',
        '**Enquête sur l’origine** : compagnon à quatre pattes, ancien locataire, logement fermé l’été, souris de cave, chat de cour.',
        '**Double action** : pulvérisation avec régulateur de croissance, puis vapeur sèche sur les assises et la corbeille.',
        '**Soin vétérinaire** organisé en parallèle, nous ne touchons pas à l’animal.',
        '**Quinze jours** d’aspirateur assidu, retour sous garantie d’un an si nécessaire.',
        '**Urgence** : toute la semaine, soirées incluses, au départ de Saint-Maurice, voiture neutre sur simple demande.',
      ],
    },
    barometre: 'Millimètres, centimètres de saut, nombre d’œufs, mois passés au cocon : rien ici n’est approximatif, chaque valeur renvoie à une référence publique listée en pied de page. Pour creuser, lisez [les puces, tout savoir](/blog/puces-tout-savoir) ou découvrez notre [service anti-puces francilien](/services/puces).',
    interventionNote: 'Œuf, larve, cocon, adulte : notre article [le cycle de vie de la puce](/blog/cycle-de-vie-puce) montre ce que chaque stade supporte ou non. Encore hésitant sur la bestiole ? Le questionnaire [identifier un nuisible](/identifier-nuisible) tranche en quelques réponses.',
    methodes: {
      titre: 'Pulvérisation, vapeur et aspiration : comment se passe l’élimination des puces à Gentilly',
      intro: 'Chaque stade de la puce occupe une cachette différente, et aucune méthode ne les atteint toutes. Nous combinons donc plusieurs outils, en vous expliquant la fonction de chacun.',
      items: [
        { t: 'Le duo adulticide et régulateur', x: 'Le technicien Certibiocide l’applique sur parquet, moquette, bas de murs et fauteuils : les sauteuses meurent, et la relève reste bloquée au stade immature. Sans ce produit, impossible d’atteindre ce qui grouille hors de vue.' },
        { t: 'Le jet de vapeur', x: 'Une vapeur à haute température, pauvre en eau, passe sur le canapé, les coussins et le matelas du compagnon, là où l’on évite de pulvériser.' },
        { t: 'Le sac de l’aspirateur', x: 'Neuf œufs sur dix y finissent, mais seulement 15 à 27 % des larves. Allié du traitement, jamais son remplaçant.' },
        { t: 'Le tambour à 60 °C', x: 'Coussin de l’animal, plaids, housses, draps : une machine à 60 °C la veille, et ce qui ne supporte pas l’eau reçoit la vapeur.' },
        { t: 'Le fumigène, à laisser en rayon', x: 'Déconseillé contre les puces par l’université du Kentucky ; un produit posé avec précision au sol atteint larves et cocons là où ils se trouvent.' },
      ],
    },
    pourquoi: {
      titre: 'Six atouts de notre société de désinsectisation à Gentilly face aux puces',
      items: [
        { t: 'Aucune surprise de prix', x: '120 € TTC au minimum en appartement, et sinon un chiffrage gratuit à partir de vos photos, transmis avant le rendez-vous.' },
        { t: 'Une vraie enquête', x: 'Chat, bail précédent, congés, rongeurs, fauteuil d’occasion : tant que la source court, les puces reviennent, alors nous la cherchons.' },
        { t: 'Tout l’appartement', x: 'Chaque pièce parcourue par l’animal, ses tissus et sa corbeille, au-delà de la seule chambre qui démange.' },
        { t: 'Le Certibiocide', x: 'Une certification obligatoire pour manier les biocides professionnels, et des consignes données de vive voix pour enfants et animaux.' },
        { t: 'Un véhicule neutre', x: 'Sur demande, aucune inscription sur la voiture : le motif de notre venue reste entre vous et nous.' },
        { t: 'Des preuves écrites', x: 'Garantie d’un an, retour si nécessaire, attestation remise au bailleur ou au syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Gentilly : préparer le logement contre les puces',
      faire: [
        'Un passage d’**aspirateur** minutieux, plinthes et dessous de lit compris, sac noué puis sorti de chez vous.',
        'Une lessive à **60 °C** pour le coussin de l’animal, les plaids et la literie.',
        'Une consultation **vétérinaire** programmée à la même période que notre visite.',
        'Un **sol dégagé** : cartons, linge et chaussures montés sur les meubles.',
        'Une **photo** de l’insecte, des boutons ou du panier pour établir le prix.',
      ],
      eviter: [
        'Les **sprays et diffuseurs** vendus en supermarché.',
        'Une **serpillière détrempée** la veille du rendez-vous.',
        'Un **panier déménagé** d’une pièce à l’autre, qui élargit la zone.',
        'Un compagnon **privé de soin** sous prétexte que l’appartement sera traité.',
        'Des tissus douteux **descendus à la cave**, où les puces patienteront.',
      ],
      note: 'Des piqûres sans aucun animal ? Commencez par notre article [puces dans une maison sans animal](/blog/puces-maison-sans-animal), puis transmettez-nous une photo.',
    },
    tarifsIntro: 'Trois paramètres font le prix d’un traitement anti-puces à Gentilly : les mètres carrés, les pièces que l’animal a coutume d’occuper, la nature des revêtements. Le chiffre vous est donné sur photo ou par téléphone, avant toute visite.',
    garantie: {
      titre: 'Toujours des puces après notre intervention à Gentilly ? La garantie expliquée',
      paras: [
        'Une poignée de puces dans les jours qui suivent fait partie du scénario : les cocons se vident pendant une quinzaine, et l’université du Kentucky admet que des retardataires se manifestent quelques semaines. Ne lâchez pas l’aspirateur.',
        'Un mois plus tard, s’il en reste, c’est autre chose : un nouveau traitement peut s’imposer. Douze mois durant, nous revenons, cherchons le grain de sable (compagnon sans protection, souris, chat errant, pièce négligée) et repassons si besoin.',
      ],
    },
    pros: {
      titre: 'Bailleurs sociaux, syndics et gestionnaires de Gentilly : traiter les puces à l’échelle d’une résidence',
      intro: 'Tours, barres et cités : une seule cave infestée peut faire des victimes à tous les étages. Rapport et attestation écrits à l’issue de chaque visite.',
      items: [
        { t: 'Organismes HLM et copropriétés', x: 'Inspection des sous-sols, locaux à vélos et cours, recherche de rongeurs ou de chats installés, traitement des communs et des appartements piqués, dératisation coordonnée.' },
        { t: 'Foyers et résidences étudiantes', x: 'Chambre assainie entre deux résidents ou en cours d’année, fiche par logement.' },
        { t: 'Bailleurs privés et agences', x: 'Appartement vacant traité avant la remise des clés, attestation pour le dossier.' },
        { t: 'Toiletteurs, pensions, refuges', x: 'Passages programmés sur sols et tissus, chiffrés sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage à Gentilly : garder les puces à distance',
      items: [
        { t: 'Le compagnon protégé', x: 'Après le traitement du logement, pipette, collier ou comprimé prescrit par le vétérinaire, sans trou dans le calendrier.' },
        { t: 'L’aspirateur hebdomadaire au minimum', x: 'Plinthes, canapé et sols aspirés avec régularité perdent leurs œufs avant éclosion.' },
        { t: 'La corbeille en machine', x: 'Coussin et plaid du compagnon repassent à 60 °C à intervalles réguliers.' },
        { t: 'Le jardin éclairci', x: 'Au Plateau ou au Val-de-Bièvre, ouvrez au soleil le dessous des terrasses et le pied des haies : la lumière tue les jeunes puces par dessèchement.' },
        { t: 'Les sous-sols surveillés', x: 'Une crotte de rongeur en cave mérite un signalement au gardien, avant que des puces ne grimpent aux étages.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Gentilly (94250) : notre société de désinsectisation disponible 7j/7',
      paras: [
        'Bébé criblé, déménagement en suspens, grand-parent privé de sommeil : nous classons ces appels en **urgence** et leur réservons les premiers créneaux, soirées et week-ends inclus.',
        'Un message WhatsApp avec photo, ou le **07 68 07 72 19**, et le tarif tombe avec une date. L’**exterminateur de puces** quitte Saint-Maurice équipé de son pulvérisateur et de sa vapeur sèche, pour assainir l’appartement entier en une seule venue.',
      ],
    },
    mairieNote: 'Puces venues des caves ou d’une cour de cité : le bailleur ou le syndic est votre premier recours. S’il ne bouge pas et que l’immeuble se dégrade sur le plan sanitaire, les services municipaux de Gentilly chargés de l’hygiène peuvent prendre le relais.',
  },
}

export default fiche
