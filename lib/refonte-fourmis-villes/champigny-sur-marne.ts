// Fourmis à Champigny-sur-Marne : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/champigny-sur-marne.txt (Wikipédia).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94017', 'Champigny-sur-Marne')
const WIKI_VILLE = wiki('Champigny-sur-Marne', 'Marne, quartiers, logement, histoire agricole, cités-jardins, zone d’activités, transports, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'La Marne longe Champigny des deux côtés, les tours du Bois-l’Abbé dominent le plateau et les pavillons de Coeuilly ont chacun leur jardin : trois mondes, trois fourmis. Une colonne noire sur la terrasse, des fourmis minuscules dans une salle de bains en haut d’une tour, des copeaux sous une poutre : nous identifions l’espèce avant de choisir l’appât qui atteindra la reine.',
  societe: {
    titre: 'Société de désinsectisation à Champigny-sur-Marne (94500) : des fourmis de la Marne au plateau',
    paras: [
      'Avec **78 072 habitants** sur **11,30 km²**, soit **6 907 au km²** (Insee), Champigny-sur-Marne occupe un territoire que la **Marne borde des deux côtés** : au nord, elle la sépare de Nogent et du Perreux, au sud de Saint-Maur-des-Fossés. Entre les deux rives, la ville monte vers un **plateau** longtemps cultivé. En 1945 encore, rappelle Wikipédia, les bords de Marne étaient aux maraîchers, les coteaux aux vignerons et le plateau aux céréales ; les jardins campinois d’aujourd’hui ont pris la place de ces terres travaillées.',
      'Le logement y mêle deux mondes. D’après Wikipédia, **30,9 % des logements** sont des maisons, et **37 %** des résidences principales sont des logements sociaux, avec des ensembles comme le Bois-l’Abbé ou les Mordacs. Pour notre **société de désinsectisation**, ce partage dicte la méthode : en pavillon, le nid se cache en général au jardin et l’on suit la file jusqu’à lui ; en immeuble, une fourmi minuscule qui circule tout l’hiver vit dans le bâtiment, et le traitement se discute avec le bailleur.',
      'Depuis notre base de **Saint-Maurice**, nos techniciens rejoignent Champigny par le pont de Joinville puis l’ancienne route nationale 4, qui traverse la ville dans sa longueur, le soir et le week-end compris. Sur la commune, nous intervenons aussi pour les [souris](/souris/champigny-sur-marne), les [punaises de lit](/punaises-de-lit/champigny-sur-marne), les [acariens](/acariens/champigny-sur-marne), les [nids de frelons](/destruction-nid-frelon/champigny-sur-marne) et la [dératisation à Champigny-sur-Marne](/deratisation/champigny-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '30,9 %', texte: 'c’est la part des maisons dans le parc de logements de Champigny en 2018, d’après Wikipédia : jardins, terrasses et abris, de Coeuilly au Plateau, où la fourmi noire niche à quelques mètres de la cuisine.', source: WIKI_VILLE },
    { valeur: '37 %', texte: 'des résidences principales sont des logements sociaux. Dans ces immeubles chauffés, une fourmi jaune pâle qui passe d’un appartement à l’autre se traite à l’échelle du bâtiment, avec le bailleur.', source: WIKI_VILLE },
    { valeur: 'mai et juin', texte: 'les mois où la fourmi charpentière essaime le plus, parfois jusqu’en août : de grands ailés qui sortent d’une boiserie, à cette saison, désignent un nid dans le bois.', source: WIKI_CAMPONOTUS },
    { valeur: 'plusieurs semaines', texte: 'peuvent être nécessaires pour venir à bout d’une colonie entière avec un appât, même si le nombre de fourmis baisse nettement en 5 à 10 jours, selon l’université de Californie.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Champigny-sur-Marne : des berges du Tremblay aux tours du Bois-l’Abbé, cinq secteurs',
    intro: 'Depuis 1996, la ville s’organise en conseils de quartier, **huit** aujourd’hui, du Tremblay au Bois-l’Abbé en passant par le Maroc, les Coteaux et Coeuilly. Pour la fourmi, ils se rangent en quelques grands types de terrain ; en voici cinq, avec ce qu’ils impliquent pour le traitement.',
    zones: [
      {
        nom: 'Tremblay, Polangis et le Plant : pelouses et pistes du bord de Marne',
        texte: 'Le long de la rivière, le **parc du Tremblay** déroule pelouses et rideaux d’arbres, relié par une piste cyclable aux guinguettes de Joinville-le-Pont. Les fourmis des gazons et les fourmis noires y vivent sans déranger personne. Les maisons voisines, elles, ont des terrasses, des allées et des abris de jardin, et c’est là que les pistes commencent : sous une dalle, au pied d’une clôture en bois, dans un bac à fleurs adossé à la façade.',
        photo: photoVille('champigny-sur-marne', 'parc-du-tremblay.jpg', 'Grande pelouse bordée d’arbres au parc du Tremblay, à Champigny-sur-Marne', 'Le **parc du Tremblay**, au bord de la Marne : ses colonies ne gênent personne tant qu’elles ne gagnent pas une maison voisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Tremblay_-_Champigny-sur-Marne_-_2012-07-17_-_1.jpg'),
      },
      {
        nom: 'Le Bois-l’Abbé et les Mordacs : tours, barres et anciens terrains humides',
        texte: 'Bâtie en 1968, la **tour Rodin** marque le cœur du Bois-l’Abbé ; le bois qui a donné son nom au quartier avait presque disparu après l’Occupation, coupé pour se chauffer. Aux Mordacs, décrits comme « marécageux » en 1945, s’élèvent aujourd’hui de grands ensembles. Dans ces immeubles chauffés en continu, une fourmi jaune pâle de deux millimètres, active tout l’hiver autour des points d’eau, est en général la pharaon : elle vit dans les cloisons et les gaines, pas dans les pelouses.',
        photo: photoVille('champigny-sur-marne', 'tour-rodin-bois-l-abbe.jpg', 'Silhouette de la tour Rodin au milieu des barres du quartier du Bois-l’Abbé, Champigny-sur-Marne', 'La **tour Rodin**, au cœur du Bois-l’Abbé : dans un immeuble chauffé, c’est la fourmi pharaon, minuscule et jaune pâle, qu’il faut savoir reconnaître.', 'Siciliathisma', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tour_Rodin.png'),
      },
      {
        nom: 'Coeuilly et le Village Parisien : pavillons autour d’un ancien hameau',
        texte: 'Mentionné dès le Moyen Âge, le hameau de **Cœuilly** garde son château aux toits d’ardoise, entouré aujourd’hui de rues pavillonnaires qui se prolongent jusqu’au Village Parisien. Pavillons, appentis, vérandas, clôtures en bois : c’est le terrain de la fourmi noire des jardins au printemps, et de la charpentière là où un bois reste humide, sous une gouttière qui déborde ou au ras d’une terre arrosée.',
        photo: photoVille('champigny-sur-marne', 'chateau-de-coeuilly.jpg', 'Toits d’ardoise et cheminées de brique du château de Cœuilly derrière sa grille, à Champigny-sur-Marne', 'Le **château de Cœuilly** : autour de l’ancien hameau, pavillons et boiseries sont le domaine des fourmis des jardins et de la charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_C%C5%93uilly_-_Champigny-sur-Marne_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'Le centre et les Coteaux : église Saint-Saturnin, place du Marché et commerces',
        texte: 'Au cœur du vieux Champigny, l’**église Saint-Saturnin**, gothique, est classée monument historique depuis 1913. Autour, les rues commerçantes et la **place du Marché** font l’objet du projet « Centre vit », qui prévoit logements, commerces et une halle gourmande. Restaurants, boulangeries et épiceries y occupent de vieux murs : une piste de fourmis dans une réserve se traite hors des heures d’ouverture, sans pulvérisation près des aliments.',
        photo: photoVille('champigny-sur-marne', 'eglise-saint-saturnin.jpg', 'Clocher et façade de l’église Saint-Saturnin dans le vieux Champigny', 'L’**église Saint-Saturnin**, dans le vieux Champigny : autour de la place du Marché, les commerces de bouche demandent un traitement discret.', 'Gabriel y Galan', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Champigny-sur-Marne_(94)_%C3%89glise_Saint-Saturnin.jpg'),
      },
      {
        nom: 'Le Plateau : parc départemental, zone d’activités et pavillons',
        texte: 'Terre de céréales en 1945, le **Plateau** accueille aujourd’hui le **parc départemental du Plateau**, des rues pavillonnaires et la zone industrielle, avec la ZAC des Nations et le parc d’activités des Grands Godets. Pelouses et allées du parc conviennent aux fourmis des gazons ; dans les entreprises, ce sont les salles de pause et les coins repas qui attirent les files, attirées par les miettes et les boissons sucrées.',
        photo: photoVille('champigny-sur-marne', 'parc-du-plateau.jpg', 'Chemin ombragé sous les arbres du parc départemental du Plateau, Champigny-sur-Marne', 'Le **parc départemental du Plateau** : fourmis des gazons sous les allées, fourmis noires sous les pelouses, sans conséquence tant qu’elles restent dehors.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Plateau_-_Champigny-sur-Marne_(FR94)_-_2021-05-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à reconnaître à Champigny-sur-Marne avant de traiter',
    intro: 'Une seule question décide du traitement : quelle fourmi ? Elles n’ont ni la même taille, ni le même nid, ni le même menu, et un produit choisi au hasard tue quelques ouvrières sans toucher la colonie. Voici les quatre espèces que nous rencontrons sur la commune, avec leurs signes distinctifs.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Longue de **3 à 5 mm**, brun-noir, elle niche en terre : pelouse, jardinière, joint de terrasse, pied de mur. Selon la saison, sa colonie rassemble de **5 000 à 15 000** fourmis, et la reine peut atteindre une vingtaine d’années. Elle fait irruption dans les cuisines aux beaux jours, en colonne serrée vers le sucre, les fruits ou les gâteaux.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins**, familière des pavillons de Coeuilly, du Plateau et des abords du parc du Tremblay.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'On la prend pour une poussière : **jaune pâle**, l’ouvrière ne dépasse pas **2,5 mm**, et les plus petites n’en font que 1,5. Elle vit en permanence dans les **bâtiments chauffés**, immeubles, hôpitaux, résidences, à l’abri des cloisons et des gaines, près des points d’eau. Un spray ne touche que les ouvrières visibles ; seul un appât adapté, posé dans les logements touchés, atteint les nids.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon**, à soupçonner dans les tours du Bois-l’Abbé et des Mordacs dès qu’une piste dure tout l’hiver.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La plus imposante : ses ouvrières vont de **7 à 15 mm** et sa reine approche **19 mm**. Elle creuse ses galeries dans le **bois humide ou abîmé** sans le manger : seuil, poutre, plancher d’abri, clôture. Les ailés quittent le nid de préférence en **mai-juin**, quelques-uns encore en août. La sciure fine qu’elle rejette au pied du bois est l’indice le plus sûr.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière**, qui trahit un bois humide dans un pavillon ancien ou un abri proche de la Marne.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Brun foncé et de petite taille, elle s’installe dans les gazons, sous les **dalles** et entre les **pavés**, où ses déblais forment de minuscules tas de sable. Tant qu’elle reste au jardin, elle ne pose aucun problème ; elle devient gênante quand un seuil abîmé lui ouvre un rez-de-chaussée ou une véranda.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons**, sous les allées du parc du Plateau comme entre les dalles des terrasses campinoises.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Champigny-sur-Marne : terres de maraîchers, cités-jardins et saisons',
    paras: [
      'Le quartier du **Maroc** devrait son nom aux « marécages » que travaillaient les maraîchers, et les Mordacs passaient eux aussi pour marécageux. De cette histoire restent des sols bas, proches de la Marne, et des jardins où l’eau s’attarde après la pluie. Là où un bois de clôture, une marche ou un plancher d’abri reste au contact d’une terre humide, la fourmi charpentière peut s’installer. Nous inspectons ces bois bas en priorité et indiquons ce qu’il faut assécher ou changer, sans quoi le nid sera réoccupé.',
      'Entre les deux guerres, la population a triplé et Champigny s’est dotée de **cités-jardins**, mêlant habitat individuel et collectif autour de jardins. Ces ensembles, comme les pavillons plus récents, posent le même problème : la végétation colle aux murs. Haies, plates-bandes, paillage et jardinières au pied de la façade servent de passerelle aux fourmis noires jusqu’aux fenêtres ; l’université de Californie conseille de les tenir à distance des murs, et c’est le premier geste que nous recommandons après un traitement anti-fourmis.',
      'Au printemps, les ailés emplissent l’air : reines et mâles quittent leur colonie pour en fonder une autre. Un essaimage au-dessus des pelouses du Tremblay ou du Plateau n’est pas un signe d’infestation chez vous ; des ailés qui sortent d’un placard, d’une plinthe ou d’une poutre, plusieurs jours de suite, trahissent un nid dans le logement. Notre page sur [les espèces de fourmis](/fourmis) vous aide à reconnaître ces ailés.',
      'Météo-France classe Champigny en climat **océanique altéré**, aux hivers froids. Au jardin, les colonies se figent à la mauvaise saison et les cuisines des pavillons retrouvent le calme. Dans les grands ensembles, le chauffage maintient une activité continue : une piste qui persiste en janvier dans un immeuble désigne plutôt une fourmi qui habite le bâtiment, la pharaon par exemple, et appelle un traitement concerté avec le bailleur.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Champigny-sur-Marne (94500) : notre protocole en quatre étapes',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Vous nous envoyez sur WhatsApp la photo d’une fourmi posée près d’une pièce de monnaie, puis celle de l’endroit où elle passe. L’espèce se reconnaît en général sur l’image, ce qui permet d’annoncer le tarif avant de venir : **dès 120 € TTC** en appartement ; pavillon, jardin, copropriété ou local professionnel font l’objet d’un devis gratuit ([voir les tarifs](/tarifs/fourmis)).' },
      { t: 'La remontée de la piste', x: 'Chez vous, le technicien suit la colonne d’ouvrières jusqu’à son passage : fissure de seuil, joint de carrelage, interstice de plinthe, traversée de tuyau, boîtier de prise. Dehors, il soulève dalles et pots, examine pieds de murs, clôtures et abris pour localiser le nid.' },
      { t: 'L’appât et le nid', x: 'Un **gel appât professionnel**, adapté à l’espèce, est posé en petites touches sur le trajet. Les ouvrières le ramènent dans le nid, où il est partagé jusqu’à la reine et au couvain. Quand le nid est à portée, dans la terre ou une boiserie, nous le traitons aussi. Tous nos techniciens ont le **Certibiocide**.' },
      { t: 'Le suivi', x: 'Nous colmatons ou signalons les entrées. Le résultat se voit en général sous **48 h**, et la colonie entière peut demander plusieurs semaines. Un second passage est prévu si besoin ; la **garantie court un an**, et une attestation peut être remise à votre bailleur, à votre syndic ou aux services d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Champigny-sur-Marne (94500) : cinq situations typiques',
    cas: [
      { t: 'Une colonne noire sous la porte de la véranda, à Coeuilly', x: 'Chaque jour, la file part d’une plate-bande et traverse la véranda jusqu’à la cuisine. Le nid est dehors. Appât posé sur le trajet et au seuil, joint de la véranda refait ou signalé, plate-bande écartée de la façade : la colonie s’éteint sans qu’on traite tout le jardin.' },
      { t: 'Des fourmis jaunes au Bois-l’Abbé, en plein mois de février', x: 'Elles circulent près de l’évier, du lavabo et des prises, et les voisins en voient aussi. C’est le profil de la pharaon. Gel dans les fentes, aucune pulvérisation, et un constat écrit pour que le bailleur fasse traiter tous les logements touchés en même temps.' },
      { t: 'De la sciure sous le plancher d’un abri près de la Marne', x: 'Des copeaux fins et de grosses fourmis sombres : la charpentière a élu domicile dans une planche gorgée d’eau. Le nid est traité dans la planche même, puis nous indiquons quelles planches changer et d’où vient l’eau, faute de quoi une nouvelle colonie reviendra. Pour comprendre comment une colonie se reconstitue, lisez [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).' },
      { t: 'Un traiteur près de la place du Marché', x: 'Des fourmis apparaissent au pied du plan de travail chaque matin. Nous traitons hors service, plaçons le gel à distance des préparations, bouchons le passage de la canalisation et remettons une attestation pour l’hygiène.' },
      { t: 'Un atelier de la ZAC des Nations', x: 'Les fourmis montent le long d’un mur jusqu’au coin café et aux distributeurs. Nous traitons la salle de pause et les accès du bâtiment, puis laissons un rapport daté au responsable, avec les points d’entrée à reboucher.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Champigny-sur-Marne : qui doit financer le traitement ?',
    paras: [
      'Locataire, vous avez droit à un logement **décent** : la loi du 6 juillet 1989, en son article 6, l’exige, et service-public.fr précise que cela exclut la présence d’insectes ou d’animaux nuisibles. Si les fourmis étaient là à votre arrivée ou profitent d’un défaut du bâtiment, le propriétaire doit prendre le traitement à sa charge ; signalez-le par écrit, photos datées à l’appui.',
      'Une piste apparue en cours de bail, limitée à votre cuisine, relève en principe de l’entretien courant, donc de vous. Au Bois-l’Abbé, aux Mordacs ou dans toute résidence où plusieurs logements sont touchés, ou quand la colonie émerge des parties communes, l’intervention incombe au **bailleur** ou au **syndic** ; les frais engagés pour ces parties communes peuvent ensuite être répercutés dans les charges des locataires.',
      'Propriétaire d’un pavillon, vous payez vous-même ; commerçant ou restaurateur, vous devez démontrer que vous maîtrisez les nuisibles, au titre du règlement (CE) 852/2004. Notre attestation, qui détaille l’espèce, les pièces traitées et les passages relevés, sert dans chacun de ces cas. Le point complet : [notre guide sur le partage des frais de désinsectisation](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il compter pour se débarrasser des fourmis à Champigny-sur-Marne ?', a: 'Un appartement : **dès 120 € TTC**. Pavillon et jardin, copropriété, commerce ou atelier : devis gratuit, établi à partir de vos photos, sans engagement ([grille des tarifs](/tarifs/fourmis)).' },
    { q: 'J’habite une tour du Bois-l’Abbé et des fourmis minuscules sortent de la salle de bains : que faire ?', a: 'Prévenez votre bailleur par écrit et envoyez-nous une photo. Minuscules et jaune pâle, ce sont probablement des fourmis pharaon, qui vivent dans les gaines et passent d’un logement à l’autre. N’utilisez pas de bombe : le traitement efficace se fait au gel, dans tous les logements touchés.' },
    { q: 'Mon pavillon du Maroc a un jardin humide : les fourmis charpentières sont-elles à craindre ?', a: 'Elles le sont là où un bois reste au contact de l’humidité : clôture, marche, plancher d’abri, bas de porte. Elles ne mangent pas le bois, elles y creusent leur nid. Une sciure fine au pied d’une boiserie et des fourmis sombres de 7 à 15 mm doivent vous alerter.' },
    { q: 'Notre maison de Coeuilly a une véranda : par où les fourmis entrent-elles ?', a: 'Par le seuil, les joints entre la dalle et les montants, ou les passages de câbles. Les plates-bandes et pots collés à la véranda leur servent de relais. Nous suivons la file pour trouver la fente exacte, posons l’appât et vous indiquons quoi calfeutrer.' },
    { q: 'Près du parc du Tremblay, mon allée se couvre de petits tas de sable : dois-je traiter ?', a: 'Pas tant que les fourmis restent dehors : c’est le sable rejeté par une colonie installée sous les dalles. Au jardin, selon l’université du Kentucky, ces fourmis ameublissent la terre et recyclent les débris. Nous intervenons si elles franchissent votre seuil.' },
    { q: 'Je tiens une épicerie près de la place du Marché : comment traiter sans fermer ?', a: 'Avant l’ouverture ou après la fermeture, en véhicule banalisé sur demande : le gel est placé hors de portée des denrées, et un document écrit vous est remis, à conserver pour les services d’hygiène (règlement (CE) 852/2004).' },
    { q: 'Notre atelier de la ZAC des Nations a des fourmis près du coin café : intervenez-vous pour les entreprises ?', a: 'Oui, sur devis : notre exterminateur se rend dans la zone industrielle du Plateau comme ailleurs. Nous traitons le coin repas, les vestiaires et les accès, puis remettons un compte rendu daté.' },
    { q: 'Une grande fourmi ailée est sortie d’une poutre de ma maison du vieux Champigny : est-ce grave ?', a: 'C’est un signe à prendre au sérieux : une grande fourmi ailée qui sort d’un bois, surtout en mai ou en juin, fait penser à la charpentière, qui essaime à cette saison. Le nid est probablement dans la poutre. Photographiez-la et cherchez de la sciure ; l’article [fourmis volantes : d’où viennent-elles ?](/blog/fourmis-volantes-maison) vous aidera.' },
    { q: 'Dans une cité-jardin, faut-il traiter chaque maison séparément ?', a: 'Cela dépend de l’espèce. La fourmi noire des jardins a son nid dans un jardin précis : on traite la maison touchée et sa piste. Si plusieurs voisins voient la même fourmi au même moment, mieux vaut coordonner les passages pour ne pas déplacer le problème d’un jardin à l’autre.' },
    { q: 'Nous habitons aux Mordacs, au rez-de-chaussée : les fourmis viennent-elles des pelouses ou de l’immeuble ?', a: 'Regardez leur couleur et leur taille : noires et longues de 3 à 5 mm, elles viennent sans doute des pelouses et entrent par le seuil ou une fenêtre. Jaune pâle et minuscules, elles vivent dans le bâtiment. Une photo nous permet de trancher et de choisir le bon appât.' },
    { q: 'Le soir, des fourmis envahissent la chambre de mon enfant, près de la gare des Boullereaux : venez-vous en urgence ?', a: 'Oui, tous les jours, soirées et week-ends compris : une chambre d’enfant est une urgence. Fermez la porte, retirez les aliments et ne pulvérisez rien près du lit, puis composez le **07 68 07 72 19** (ou envoyez une photo sur WhatsApp).' },
    { q: 'Les produits en bombe vendus en supermarché ont-ils un intérêt ?', a: 'Ils tuent les fourmis touchées mais laissent le nid intact, note l’université de Californie ; quant aux fumigènes, l’université du Kentucky observe qu’ils ne gagnent pas les recoins où se cachent les insectes. Pendant ce temps, la reine pond toujours, et la piste se reforme ailleurs.' },
    { q: 'Que se passe-t-il dans les jours qui suivent le traitement ?', a: 'Vous verrez d’abord des fourmis sur le gel : c’est voulu, elles le transportent au nid. En général, l’activité recule sous **48 h**. Pour l’université de Californie, il faut 5 à 10 jours avant un net recul, et parfois plusieurs semaines pour que toute la colonie disparaisse.' },
    { q: 'Dois-je ranger ma cuisine d’une façon particulière ?', a: 'Rangez sucre, miel, gâteaux, fruits mûrs et croquettes dans des contenants fermés, pour que le gel devienne la seule nourriture disponible. Ne lavez pas la piste et ne déplacez pas les gouttes d’appât.' },
    { q: 'Mes animaux risquent-ils quelque chose ?', a: 'Le gel est posé en minuscules quantités dans des fentes, derrière les meubles ou dans des boîtiers, hors de portée. Prévenez-nous si vous avez un chat, un chien, un rongeur ou des enfants en bas âge : le technicien en tient compte et vous montre les emplacements.' },
    { q: 'La fourmi des gazons et la fourmi noire, comment les différencier ?', a: 'La fourmi des gazons est petite et brun foncé, et se trahit par les monticules de sable entre les dalles ; la fourmi noire des jardins, brun-noir, mesure 3 à 5 mm et forme de longues files vers la cuisine. Comparez-les sur notre page [les espèces de fourmis](/fourmis).' },
    { q: 'Fourmis ou blattes : à quoi voir la différence ?', a: 'La fourmi marche en file, le corps étranglé à la taille ; la jeune blatte, plus large et plate, détale vers l’ombre dès qu’on allume. Si ce sont des blattes, le traitement change : consultez notre page [cafards à Champigny-sur-Marne](/cafards/champigny-sur-marne).' },
    { q: 'Que se passe-t-il si les fourmis reviennent après votre passage ?', a: 'Notre garantie dure **un an** : si la même espèce se remontre là où nous avons traité, nous revenons faire le constat et terminer le travail, à condition qu’aucun insecticide n’ait été pulvérisé sur l’appât entre-temps.' },
    { q: 'Travaillez-vous aussi autour de Champigny, de l’autre côté de la Marne ?', a: 'Oui. Rive nord, [Le Perreux-sur-Marne](/fourmis/le-perreux-sur-marne) et [Nogent-sur-Marne](/fourmis/nogent-sur-marne) ; rive sud, [Saint-Maur-des-Fossés](/fourmis/saint-maur-des-fosses) ; et tout près, [Joinville-le-Pont](/fourmis/joinville-le-pont), [Chennevières-sur-Marne](/fourmis/chennevieres-sur-marne), [Bry-sur-Marne](/fourmis/bry-sur-marne) ainsi que [Villiers-sur-Marne](/fourmis/villiers-sur-marne).' },
    { q: 'Comment obtenir un devis à Champigny-sur-Marne ?', a: 'Envoyez par WhatsApp une photo de la fourmi et du lieu de passage, ou appelez le **07 68 07 72 19** : l’espèce est identifiée, l’étendue du problème évaluée, et un tarif écrit vous parvient, sans frais.' },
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
      titre: 'Se débarrasser des fourmis à Champigny-sur-Marne (94500) : 7 points clés',
      points: [
        '**Tarif de départ** : un appartement se traite dès 120 € TTC ; pavillon, jardin, copropriété ou entreprise sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Deux cas de figure** : en pavillon, le nid est au jardin ; en immeuble chauffé, il peut être dans les murs.',
        '**Quatre espèces** sur la commune : la pharaon des immeubles, la fourmi noire et la fourmi des gazons des jardins, la charpentière des bois humides.',
        '**Gel appât** rapporté au nid par les ouvrières, pour atteindre la reine et obtenir l’élimination de la colonie.',
        '**Bois humide** : de la sciure sous une boiserie signale la charpentière.',
        '**Aucune bombe** ni fumigène avant notre venue.',
        '**Garantie 1 an**, attestation et interventions 7 jours sur 7.',
      ],
    },
    barometre: 'Nos données sur les fourmis viennent de deux universités américaines (Californie, Kentucky) et d’encyclopédies ; celles sur Champigny, de l’Insee et de Wikipédia. Toutes sont citées en bas de page, et les quatre espèces sont comparées en photos sur notre page [fourmis](/fourmis).',
    interventionNote: 'Pas sûr de l’insecte ? Notre [outil d’identification](/identifier-nuisible) vous oriente en quelques clics ; notre page [traitement contre les fourmis](/services/fourmis) détaille chaque étape.',
    methodes: {
      titre: 'Comment nous traitons les fourmis à Champigny-sur-Marne : appât, nid, colmatage',
      intro: 'Fourmi noire sous une véranda de Coeuilly, pharaon dans une tour du Bois-l’Abbé, charpentière dans un abri du bord de Marne : à chaque cas son approche.',
      items: [
        { t: 'Un gel choisi selon l’espèce', x: 'Les colonies ne recherchent pas toutes la même nourriture : sucre pour l’une, protéines pour l’autre, selon la saison. Nous choisissons le gel en conséquence et le posons sur la piste, pour qu’il soit rapporté au nid.' },
        { t: 'Le nid quand il est accessible', x: 'Dans la terre d’une plate-bande, sous une dalle, dans une poutre : le technicien **Certibiocide** traite le nid directement dès qu’il le localise.' },
        { t: 'Des entrées fermées', x: 'Bas de portes, seuils de vérandas, traversées de câbles et de tuyaux : suivre la piste puis calfeutrer, c’est la démarche que décrit l’université du Kentucky.' },
        { t: 'Une action concertée en résidence', x: 'Avec la pharaon, nous proposons au bailleur ou au syndic de programmer le même jour chaque appartement concerné ainsi que les parties communes.' },
        { t: 'Aucun traitement à l’aveugle', x: 'Pas de fumigène, aucun spray sur le trajet des ouvrières tant que le gel fait effet : la colonie survivrait et changerait de chemin.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation pour vos fourmis à Champigny',
      items: [
        { t: 'Un devis sur photo', x: 'Dès 120 € TTC pour un appartement ; pour le reste, un prix écrit et gratuit avant le déplacement.' },
        { t: 'Pavillons et grands ensembles', x: 'Nous traitons aussi bien un jardin de Coeuilly qu’un immeuble entier avec son bailleur.' },
        { t: 'L’identification d’abord', x: 'Nous nommons l’espèce avant de choisir le produit et les endroits à traiter.' },
        { t: 'Objectif : la reine', x: 'L’appât est fait pour être rapporté au nid, pas pour nettoyer la piste.' },
        { t: 'Des techniciens Certibiocide', x: 'Produits professionnels, doses minimes, emplacements hors de portée et montrés au client.' },
        { t: 'Une base proche', x: 'De Saint-Maurice à Champigny, quelques minutes suffisent pour revenir contrôler.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Champigny : les gestes utiles et ceux à proscrire',
      faire: [
        'Enfermer **sucre, miel, gâteaux** et céréales dans des contenants hermétiques.',
        'Retirer la **gamelle** des animaux une fois le repas fini.',
        'Observer d’où vient la **colonne** et où elle disparaît.',
        'Photographier une fourmi près d’une **pièce de monnaie**.',
        'Repérer d’éventuels **ailés** ou de la **sciure**.',
      ],
      eviter: [
        'Pulvériser du **spray** sur les fourmis qui passent.',
        'Utiliser un **fumigène** dans le logement.',
        'Frotter le trajet à l’**eau de Javel** ou au vinaigre.',
        'Poser vos propres **appâts** en même temps que les nôtres.',
        'Colmater l’**entrée** avant notre diagnostic.',
      ],
      note: 'Spécial cuisine : [que faire contre les fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Champigny-sur-Marne, le tarif varie selon l’espèce, l’étendue de la colonie, la surface et la présence d’un jardin. Nous l’établissons sur photo avant toute intervention.',
    garantie: {
      titre: 'Retour des fourmis à Champigny-sur-Marne : ce que couvre notre garantie',
      paras: [
        'Une réapparition s’explique : colonie voisine entrée par un autre passage, appartement mitoyen non traité dans une résidence touchée par la pharaon, bois toujours humide pour la charpentière, ou insecticide pulvérisé sur l’appât, qui a coupé le chemin vers le nid.',
        'Durant **un an**, une reprise de la même espèce dans les lieux traités nous fait revenir pour constater et achever le traitement. Lorsque l’origine se situe dans les parties communes ou chez un voisin, notre constat écrit appuie votre demande auprès du bailleur ou du syndic.',
      ],
    },
    pros: {
      titre: 'Entreprises, commerces et bailleurs de Champigny-sur-Marne : traiter les fourmis',
      intro: 'Zone industrielle du Plateau, commerces du centre, résidences du Bois-l’Abbé : nous adaptons horaires et méthode, et remettons un rapport à chaque visite.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Logements signalés puis parties communes, seule façon de venir à bout d’une pharaon, avec un rapport pour chaque appartement.' },
        { t: 'Commerces de bouche', x: 'Place du Marché, rues commerçantes du vieux Champigny : traitement hors service, gel loin des aliments, document écrit répondant aux exigences d’hygiène du règlement (CE) 852/2004.' },
        { t: 'Entreprises du Plateau', x: 'ZAC des Nations et Grands Godets : salles de pause, vestiaires, accès, avec compte rendu daté.' },
        { t: 'Lieux de soins et accueil du public', x: 'Bâtiments chauffés en continu, où la pharaon peut s’installer : identification soignée, gel discret, horaires adaptés.' },
      ],
    },
    prevention: {
      titre: 'Garder les fourmis dehors après le traitement, à Champigny',
      items: [
        { t: 'Seuils et vérandas', x: 'Refaites les joints entre dalle, montants et seuils ; bouchez les passages de câbles.' },
        { t: 'Façade dégagée', x: 'Éloignez des murs plates-bandes, paillage, pots et haies : une bande nue coupe les pistes.' },
        { t: 'Bois au sec', x: 'Réparez gouttières et fuites, changez les planches d’abri ou de clôture qui restent humides.' },
        { t: 'Cuisine rangée', x: 'Aliments sucrés fermés, plans de travail essuyés, poubelle sortie chaque soir.' },
        { t: 'Œil ouvert au printemps', x: 'En avril et en mai, inspectez terrasses, seuils et boiseries : une piste découverte tôt se traite plus facilement.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Champigny-sur-Marne (94500) : notre société de désinsectisation se déplace rapidement',
      paras: [
        'Ailés qui sortent d’un mur, colonie dans une cuisine de restaurant à l’approche d’un contrôle, fourmis dans un lit d’enfant : nous traitons ces **urgences** en priorité, soirs et week-ends compris.',
        'Photo par WhatsApp ou appel au **07 68 07 72 19** : vous recevez un tarif et un horaire. L’**exterminateur** part de Saint-Maurice, à quelques minutes, avec des appâts pour chacune des quatre espèces présentes à Champigny.',
      ],
    },
    mairieNote: 'À Champigny-sur-Marne, une colonie qui sort des caves, des gaines ou des halls concerne le bailleur ou le syndic, à alerter par écrit. Pour un parc, un square ou un bâtiment municipal, adressez-vous à la mairie.',
  },
}

export default fiche
