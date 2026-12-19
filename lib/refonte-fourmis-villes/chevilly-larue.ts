// Fourmis à Chevilly-Larue (94550) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94021), dossier Insee complet (94021, logements 2023) et, l’extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/chevilly-larue.txt ne portant que sur le marché, l’article Wikipédia « Chevilly-Larue »
// complet (relief, limitrophes, secteurs, logement 2022, cités, quartier prioritaire, géothermie, transports, monastère, sanatorium,
// fête du jardinage) et l’article « Marché d’intérêt national de Rungis » (partage, ouverture, superficie, horaires, secteurs).
// Voisines retenues (« Communes limitrophes ») : L’Haÿ-les-Roses, Villejuif, Vitry-sur-Seine, Thiais, Rungis, Fresnes.
// Photos : quatre jamais utilisées sur les pages cafards, souris et puces de la ville (monastère Saint-Michel, ferme de la rue
// Henri-Cretté, promenade Maurice-Chevalier, théâtre André-Malraux) ; une reprise faute d’autre photo du secteur de Larue
// (portail du sanatorium, déjà sur la page puces).
// Écartés par prudence : formules de palmarès sur le marché et sur le réseau de chaleur, part du marché « aux 2/3 » (contredit
// l’article du marché), noms du bailleur, des entreprises, des briqueteries, des maires et des personnalités, quartier
// prioritaire situé dans un secteur (non précisé), portes du marché (localisées seulement par des noms de fichiers),
// projets (parc du Bon-Pasteur, déménagement de la mairie, fin des travaux vers 2030), revenus et taux de pauvreté, climat.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94021', 'Chevilly-Larue')
const WIKI_CL = wiki('Chevilly-Larue', 'plateau de Longboyau sans cours d’eau, communes limitrophes, trois secteurs, logement en 2022, cités des Trente Glorieuses, quartier prioritaire, réseau de chaleur géothermique, transports, monastère Saint-Michel, sanatorium de Larue, fête du jardinage')
const WIKI_MIN = wiki('Marché d’intérêt national de Rungis', 'emprise partagée entre deux communes, mise en service en 1969, superficie, horaires nocturnes, produits vendus')
const INSEE_CL: Source = { label: 'Insee, dossier complet de la commune de Chevilly-Larue (94021) : logements au recensement 2023 (période d’achèvement, statut d’occupation, mode de chauffage)', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94021' }

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Sur le plateau de Longboyau, Chevilly-Larue n’a ni rivière ni coteau : des pavillons à l’ouest, des halles de gros au milieu, des immeubles et des maisons à l’est. Les fourmis épousent ce découpage. Celles des pelouses entrent par un seuil, celles des bâtiments chauffés voyagent dans les gaines. Notre premier travail consiste à savoir laquelle vous rend visite.',
  societe: {
    titre: 'Fourmis à Chevilly-Larue (94550) : société de désinsectisation entre Larue, le marché et le vieux village',
    paras: [
      'D’après geo.api.gouv.fr, **19 826 personnes** vivent sur **4,22 km²**, soit **4 694 habitants au km²**. Selon Wikipédia, la ville occupe le **plateau de Longboyau**, posé entre deux vallées, celle de la Seine et celle de la Bièvre, à sept kilomètres de la capitale ; l’altitude y oscille seulement entre 83 et 94 mètres, sans le moindre ruisseau. Trois secteurs la composent. À l’ouest, **Larue**, surtout pavillonnaire ; au centre, la **partie nord du marché d’intérêt national**, zone d’accès réglementé où se regroupent les entreprises ; à l’est, **Chevilly**, collectif dans sa partie nord et pavillonnaire au sud.',
      'L’encyclopédie compte **80,1 %** d’appartements parmi les logements de 2022, et la commune participe depuis 1985 à un réseau de chaleur géothermique. Un immeuble tempéré tout l’hiver peut loger une fourmi d’intérieur qui ne voit jamais le jour, quand un jardin de Larue abrite des fourmilières à ciel ouvert. Voilà pourquoi notre **société de désinsectisation** refuse de traiter une file de fourmis sans avoir vu l’insecte.',
      'Basés à **Saint-Maurice**, nous venons chaque jour de la semaine, y compris le soir et le dimanche. Sur la commune, d’autres pages présentent nos interventions contre les [nids de guêpes](/destruction-nid-guepes/chevilly-larue), les [acariens](/acariens/chevilly-larue), les [blattes](/cafards/chevilly-larue), les [puces](/puces/chevilly-larue) et les [punaises de lit](/punaises-de-lit/chevilly-larue) ; les rongeurs ont leur page [dératisation à Chevilly-Larue](/deratisation/chevilly-larue).',
    ],
  },
  chiffres: [
    { valeur: '80,1 %', texte: 'd’appartements parmi les logements recensés en 2022 (Wikipédia), pour 15,1 % de maisons. Une colonie logée dans une cloison d’immeuble dessert plusieurs paliers : traiter un appartement isolé laisse aux fourmis des réserves chez les voisins.', source: WIKI_CL },
    { valeur: '232 hectares', texte: 'pour le marché d’intérêt national, dont plus de 72 hectares couverts, d’après Wikipédia ; sa moitié nord occupe le centre de la commune.', source: WIKI_MIN },
    { valeur: '5 à 10 jours', texte: 'avant un recul net des fourmis une fois l’appât déposé, d’après les entomologistes de l’université de Californie ; venir à bout de toute la colonie peut prendre plusieurs semaines. Pendant ce délai, une seule pulvérisation sur la piste coupe la chaîne de ravitaillement vers le nid.', source: UC_IPM_FOURMIS },
    { valeur: '28 ans et 8 mois', texte: 'en élevage : c’est le record de longévité d’une reine Lasius niger cité par Wikipédia, une vie ordinaire durant une vingtaine d’années. Supprimer des ouvrières sans atteindre cette pondeuse revient à attendre la génération suivante.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Chevilly-Larue en cinq images : du monastère au portail de Larue',
    intro: 'Wikipédia décrit une commune longtemps rurale, qui vivait du maraîchage et des cultures florales, puis où se sont ajoutés de 1954 à 1962 des pavillons par centaines, des tours et des barres par dizaines, à la place des champs, des fermes et des pépinières. Le quartier prioritaire des Sorbiers-Lallier comptait 3 619 habitants en 2020 sur 13 hectares. Cinq décors, et ce qu’une fourmi peut y trouver.',
    zones: [
      {
        nom: 'Le monastère Saint-Michel, au nord de la place de l’église',
        texte: 'La place triangulaire de l’église Sainte-Colombe a gardé sa forme depuis le Moyen Âge, rapporte Wikipédia. Au nord, elle est bordée par une ancienne ferme et par le **monastère Saint-Michel**, bâti en 1906 pour des religieuses qui s’y installent en 1907. Il réunit aujourd’hui une communauté, une **maison de retraite** et un centre d’observation et de rééducation. Dans un lieu pareil, cuisine collective, offices et chambres chauffées sont les points sensibles : une file d’ouvrières vers un chariot de repas appelle un traitement discret, au gel, sans le moindre aérosol.',
        photo: photoVille('chevilly-larue', 'monastere-saint-michel.jpg', 'Façade et cour d’entrée du monastère Saint-Michel, Chevilly-Larue', 'Le **monastère Saint-Michel** : maison de retraite et cuisine collective, deux raisons d’agir sans pulvériser, avec un gel posé hors de portée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Monast%C3%A8re_St_Michel_Chevilly_Larue_2.jpg'),
      },
      {
        nom: 'Une ferme de la rue Henri-Cretté, trace du village agricole',
        texte: 'Derrière un mur de moellons, cette maison de ferme enduite et coiffée de tuiles rappelle le Chevilly que décrit l’encyclopédie, celui des cultivateurs et des maraîchers. Les vieux murs maçonnés offrent des interstices aux colonies : la fourmi noire des jardins peut nicher à leur pied, entre deux pierres, puis longer la façade jusqu’à une porte de cuisine. Dans une maison ancienne, les menuiseries et les poutres exposées à l’humidité méritent aussi un regard, puisque la charpentière ne creuse que le bois mouillé ou abîmé.',
        photo: photoVille('chevilly-larue', 'ferme-rue-henri-crette.jpg', 'Ancienne maison de ferme aux murs enduits, protégée par une clôture de moellons, rue Henri-Cretté (Chevilly-Larue)', 'Une **ferme de la rue Henri-Cretté** : vieux mur et seuil usé, l’itinéraire type d’une colonne de fourmis noires en route vers un garde-manger.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_11-13_Rue_Henri_Crett%C3%A9_-_Chevilly-Larue_(FR94)_-_2022-05-25_-_1.jpg'),
      },
      {
        nom: 'La promenade Maurice-Chevalier, pelouses et haies basses',
        texte: 'Une allée ombragée entre une haie taillée et des pelouses : c’est sur cette promenade que la ville organise chaque printemps une **fête du jardinage**, précise Wikipédia. Sous le gazon et au pied des haies, les fourmilières retournent la terre et digèrent feuilles et brindilles, utilité que souligne l’université du Kentucky ; elles ne justifient aucun traitement.',
        photo: photoVille('chevilly-larue', 'promenade-maurice-chevalier.jpg', 'Allée sous les arbres entre une haie basse et des pelouses, promenade Maurice-Chevalier à Chevilly-Larue', 'La **promenade Maurice-Chevalier** : sous les pelouses, des fourmis utiles au sol, qu’on laisse vivre tant qu’elles ne franchissent aucun seuil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Maurice_Chevalier_-_Chevilly-Larue_(FR94)_-_2022-05-25_-_1.jpg'),
      },
      {
        nom: 'Le théâtre et cinéma André-Malraux, un lieu ouvert au public',
        texte: 'Grande façade aveugle, escaliers d’accès, plates-bandes au pied du mur : ce bâtiment culturel résume les contraintes d’un **établissement recevant du public**. Coins repas du personnel, réserves et locaux techniques chauffés sont les recoins qu’une piste d’ouvrières vient explorer. Nous intervenons en dehors des séances, glissons le gel dans des fentes que le public ne peut atteindre et remettons un compte rendu au gestionnaire.',
        photo: photoVille('chevilly-larue', 'theatre.jpg', 'Le théâtre et cinéma André-Malraux de Chevilly-Larue', 'Le **théâtre André-Malraux** : dans un lieu public, le traitement des fourmis se cale entre deux séances, sans aucune pulvérisation.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cin%C3%A9ma_Th%C3%A9%C3%A2tre_Andr%C3%A9_Malraux_Chevilly_Larue_1.jpg'),
      },
      {
        nom: 'Le portail de l’ancien sanatorium, côté Larue',
        texte: 'L’histoire communale retient qu’un orphelinat ouvre à **Larue** en 1875, remplacé en 1903 par un **sanatorium**, aujourd’hui centre de pneumologie. Derrière le portail de fer forgé, des arbres et une bande de terre nue. Larue reste dominé par les pavillons, et un marché campagnard s’y tient à l’automne, selon Wikipédia. Jardinets, allées dallées, terrasses et vérandas : le décor habituel de la fourmi noire, qui niche dehors et entre par le bas.',
        photo: photoVille('chevilly-larue', 'sanatorium.jpg', 'Grille de fer forgé de l’ancien sanatorium, secteur de Larue, à Chevilly-Larue', 'Le **portail du sanatorium de Larue** : terre nue, massifs et arbres, le domaine des fourmis de plein air, à tenir loin des seuils.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Portail_Sanatorium_Larue_-_Chevilly-Larue_(FR94)_-_2022-06-03_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chevilly-Larue : quatre fourmis, quatre façons de conduire le traitement',
    intro: 'Taille, couleur, saison, point de départ : quatre fourmis se distinguent assez bien quand on les observe de près. Un cliché net de l’insecte, une pièce posée à côté pour l’échelle, puis un deuxième montrant son trajet nous permettent en général de dire si la colonie loge dans la terre, dans un mur tiède ou dans une boiserie.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Elle mesure **3 à 5 mm**, porte une livrée brun-noir et vit en sociétés de **5 000 à 15 000** membres, effectif qui varie avec les saisons. Pelouses, allées et pieds de mur forment son domaine. Une reine tient une vingtaine d’années, jusqu’à **28 ans et 8 mois** pour la doyenne suivie en laboratoire ; tant qu’elle pond, la colonie remplace ses pertes. À Chevilly-Larue, elle concerne d’abord les maisons avec jardin et les rez-de-chaussée qui donnent sur un espace vert.',
        photo: { ...PH_LASIUS, legende: 'Lasius niger : sortie d’une pelouse ou d’un joint de dallage, elle suit le soubassement jusqu’au premier seuil mal fermé.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Cette ouvrière couleur paille ne dépasse pas **1,5 à 2,5 mm** et ne quitte jamais les **bâtiments chauffés**, qu’il s’agisse d’immeubles, d’hôpitaux, de maisons de retraite ou de résidences. Ses colonnes empruntent les gaines, les doublages et le pourtour des tuyaux. Dans une commune où quatre logements sur cinq sont des appartements, une file très fine et claire aperçue en janvier oriente vers elle, et doit exclure tout spray, qui n’atteindrait jamais son nid.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : une fourmi d’intérieur des immeubles chauffés, que seul un appât rapporté au nid peut atteindre.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Ouvrières de **7 à 15 mm**, reine proche de **19 mm** : la charpentière ne passe pas inaperçue. Elle taille son logis dans un bois **humide ou abîmé**, qu’elle ne mange pas, et rejette une sciure qui s’amasse sous la boiserie. Ses essaims volent principalement de **mai à juin**, avec des retardataires en août. Sa présence dans une fenêtre ancienne, un abri de jardin ou une poutre mouillée signale d’abord un problème d’eau à régler.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : un bois détrempé ou pourri l’attire, et le petit tas de sciure à son pied la trahit.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Brun sombre et menue, elle creuse sous le **gazon**, sous les **dalles** ou entre les **pavés**. Cette espèce ne dégrade rien et reste à l’extérieur tant que les seuils sont étanches. Dans l’allée d’un pavillon ou sous les pelouses d’un parc, aucun traitement ne s’impose : on ne s’en occupe que si une colonne franchit une porte-fenêtre ou une baie mal jointe.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : pavés, dalles et pelouses lui suffisent ; on ne s’en soucie que si elle passe la porte.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Chevilly-Larue : ce que changent le marché, les cités rénovées et la géothermie',
    paras: [
      'Le **marché d’intérêt national**, ouvert en mars 1969, est partagé à parts quasi égales avec Rungis, rappelle Wikipédia. Son activité culmine en pleine nuit, autour de 3 ou 4 heures, puis les étals se vident vers 11 heures. Primeurs, carcasses, marée, fromages, fleurs coupées et plantes en pot, ces dernières abritées dans des bâtiments chauffés : là où l’on stocke des denrées, une colonie trouve une table servie.',
      'Habités surtout par des employés des PTT, les ensembles des **Sorbiers** et de la **Saussaie**, sortis de terre pendant les Trente Glorieuses, ont été entièrement réhabilités ou reconstruits, indique l’encyclopédie. La cité Anatole-France a cédé la place au quartier **Anatole-Les Meuniers**, où les premiers immeubles ont accueilli leurs habitants à la fin de 2016. D’après l’Insee, **30,7 %** des résidences principales datent de 1946 à 1970 et **21,0 %** de 2006 à 2020. Dans un immeuble récent, les fourmis profitent des gaines mal calfeutrées et des espaces verts fraîchement plantés ; dans un immeuble des années 1960, de joints de carrelage fatigués et de passages de tuyaux restés ouverts.',
      'Depuis 1985, Chevilly-Larue participe avec L’Haÿ-les-Roses et Villejuif à un **réseau de chaleur géothermique** qui dessert environ 45 000 habitants (Wikipédia). Un logement chauffé régulièrement tout l’hiver offre à une fourmi d’intérieur ce qu’elle recherche : la pharaon n’a besoin ni de jardin ni de belle saison. Une infestation hivernale dans un immeuble se traite donc comme un problème collectif, avec le bailleur ou le syndic.',
      'À la croisée de l’**A6**, près de l’**A86** et bordée à l’est par la **N7**, la commune est aussi un nœud de transports : la **ligne 14** dessert la station Chevilly-Larue depuis 2024, le **tramway T7** y marque cinq arrêts depuis 2013, et le Trans-Val-de-Marne suit la RN 186 d’est en ouest. En 2023, selon Wikipédia, 51,8 % des habitants avaient moins de 40 ans : écoles et gymnases réclament des interventions sans pulvérisation. Une file sur le plan de travail en attendant ? Lisez notre guide [fourmis dans la cuisine : s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Chevilly-Larue (94550) : notre méthode en quatre temps',
    etapes: [
      { t: 'Vos photos, notre diagnostic', x: 'Une ouvrière photographiée de très près, une pièce de monnaie pour l’échelle, puis le trajet de la file : transmettez ces images par WhatsApp, ou composez le **07 68 07 72 19**. Ces clichés nous suffisent en général pour nommer l’espèce et chiffrer : à partir de **120 € TTC** en appartement, devis offert pour un pavillon, un commerce, un entrepôt ou un immeuble ([grille de nos tarifs](/tarifs/fourmis)).' },
      { t: 'La piste remontée jusqu’à sa source', x: 'Sur place, le technicien suit les ouvrières depuis l’endroit où vous les voyez jusqu’à leur porte d’entrée : plinthe, crédence, prise ou interrupteur, habillage de tuyau, appui de fenêtre, bas de porte-fenêtre. Dehors, il passe en revue massifs, dallages, bordures et pied de façade, démarche que recommande l’université du Kentucky.' },
      { t: 'Un appât que la colonie se partage', x: 'Il dépose ensuite de petites touches de **gel appât professionnel**, choisi pour l’espèce. Transporté par les ouvrières, il nourrit ensuite le couvain et la pondeuse : c’est l’**élimination de la colonie** par l’intérieur. Si le nid est accessible (sous une dalle, dans une plate-bande, au cœur d’une boiserie), notre technicien **Certibiocide** y ajoute un traitement ciblé.' },
      { t: 'Accès refermés, contrôle et garantie', x: 'Quand l’appât a été emporté, les entrées sont colmatées, ou signalées au propriétaire, au bailleur ou au syndic lorsque les travaux leur reviennent. En général, le passage des fourmis faiblit nettement sous **48 h**, alors que la colonie peut tenir plusieurs semaines. Un contrôle suit (second passage si besoin) ; la garantie court sur **un an** et une attestation peut être délivrée.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Chevilly-Larue (94550) : cinq demandes typiques',
    cas: [
      { t: 'Des fourmis claires sur plusieurs étages en plein hiver', x: 'Plusieurs locataires d’un immeuble collectif signalent de minuscules fourmis jaunâtres autour des éviers et des radiateurs. Le profil évoque la pharaon : gel exclusivement, aucun aérosol, et une note au bailleur pour traiter les logements concernés et les gaines sur une même période.' },
      { t: 'Une colonne noire dans la cuisine d’un pavillon de Larue', x: 'Partie d’une plate-bande, la file longe le soubassement et se faufile sous la porte de service. Gel posé sur le trajet, seuil rejointoyé une fois l’appât emporté, et conseil d’éloigner la jardinière plaquée contre la façade.' },
      { t: 'Un local de stockage alimentaire près du marché', x: 'Une piste traverse un quai jusqu’à des cagettes de fruits. Intervention entre deux rotations, gel placé loin des denrées, plan des points de pose et rapport pour le dossier d’hygiène de l’exploitant.' },
      { t: 'L’office d’une maison de retraite', x: 'Les ouvrières montent le long d’une canalisation jusqu’à l’office. Visite hors des repas, gel hors de portée des résidents, puis calfeutrage du passage.' },
      { t: 'De la sciure sous une vieille fenêtre', x: 'Grosses fourmis noires sur l’appui, poussière de bois sous la menuiserie d’une maison ancienne : une charpentière installée dans un bois humide. Traitement des galeries et conseil de faire reprendre la pièce abîmée.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Chevilly-Larue : propriétaire, bailleur ou locataire, qui règle la facture ?',
    paras: [
      'D’après l’Insee, **59,0 %** des résidences principales étaient louées en 2023, dont **33,5 %** en HLM : la question du payeur se pose vite. Le texte de référence est la loi du 6 juillet 1989 : son article 6, expliqué sur service-public.fr, impose au propriétaire de louer un logement **décent**, sans nuisibles ni parasites. Si la fourmilière était déjà là quand vous avez reçu les clés, ou si un vice du bâtiment la nourrit (fuite, boiserie pourrie, gaine béante), c’est à lui d’agir. Prévenez-le par écrit, photos et dates à l’appui.',
      'Une infestation apparue après votre arrivée et limitée à votre logement relève plutôt de vous. En revanche, dès que les fourmis gagnent plusieurs appartements ou proviennent des caves et des gaines, la main passe au **bailleur** ou au **syndic**, qui pourra répercuter la désinsectisation des espaces communs dans les charges.',
      'En pavillon, à Larue comme dans le sud de Chevilly, le propriétaire paie sa propre intervention. Les entreprises du marché et les commerces alimentaires doivent pouvoir justifier de leur lutte contre les nuisibles (règlement (CE) 852/2004) ; le document que nous remettons indique l’espèce, les zones visitées et les accès fermés. Le sujet est développé dans [location, copropriété : qui prend en charge les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À Chevilly-Larue, quel tarif pour chasser les fourmis d’un appartement ?', a: 'Comptez **dès 120 € TTC** pour un traitement anti-fourmis en appartement. Pavillon avec jardin, local commercial, entrepôt ou immeuble : nous chiffrons gratuitement à partir de vos images ([tous nos tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'J’habite aux Sorbiers et mes voisins voient aussi de petites fourmis jaunâtres : comment réagir ?', a: 'Plusieurs logements touchés par une fourmi très petite et claire évoquent une fourmi d’intérieur du type pharaon, qui se déplace dans les conduits. N’utilisez aucun aérosol et écrivez ensemble au bailleur en listant les appartements concernés : le traitement doit couvrir ces logements en même temps, puis les parties communes si besoin.' },
    { q: 'Le chauffage géothermique de notre résidence favorise-t-il les fourmis ?', a: 'Ce n’est pas la source de chaleur qui compte, mais la tiédeur régulière d’un immeuble, qui convient aux fourmis d’intérieur comme la pharaon. Le traitement se fait alors au gel, logement par logement, en lien avec le gestionnaire.' },
    { q: 'Je travaille dans un entrepôt du marché de Rungis, côté Chevilly-Larue : intervenez-vous ?', a: 'Oui, dans les bureaux, salles de pause, vestiaires et zones de stockage. Nous venons entre deux rotations ou hors des horaires d’activité, plaçons le gel à distance des denrées et remettons un plan des points de pose avec un rapport pour vos audits d’hygiène.' },
    { q: 'Ma maison de Larue a une terrasse dallée : par où passent les fourmis ?', a: 'En général par le joint entre la terrasse et la façade, par le seuil de la porte-fenêtre ou par le passage d’une évacuation. Les colonies logent sous les dalles et explorent le pied du mur. Nous suivons la file jusqu’à cette brèche, y déposons l’appât, puis la colmatons quand les ouvrières ont fini de le transporter.' },
    { q: 'Chevilly-Larue n’a aucun cours d’eau : d’où viennent les fourmis charpentières ?', a: 'Elles n’ont pas besoin d’une rivière, seulement d’un bois humide ou abîmé : fuite sous un évier, gouttière qui déborde sur une poutre, abri de jardin posé sur la terre. Sur ce plateau sans ruisseau, la cause se trouve donc dans la maison elle-même : on règle l’eau, puis on traite les galeries.' },
    { q: 'Je viens d’emménager à Anatole-Les Meuniers : pourquoi des fourmis dans un immeuble neuf ?', a: 'Un chantier bouleverse le sol et chasse des fourmilières, qui partent à la découverte des bâtiments voisins ; les finitions oublient parfois un fourreau de câble ou un joint de fenêtre. Après le gel, nous listons ces défauts pour que le bailleur les fasse reprendre.' },
    { q: 'Intervenez-vous dans les maisons de retraite et établissements de soins de Chevilly-Larue ?', a: 'Oui : la commune accueille notamment une maison de retraite au monastère Saint-Michel et un centre de pneumologie à Larue. Nous passons en dehors des repas et des soins, sans aucune pulvérisation, avec un gel glissé hors de portée des résidents, et laissons un compte rendu à la direction.' },
    { q: 'Je tiens un commerce alimentaire à Chevilly-Larue : pouvez-vous venir hors des heures d’ouverture ?', a: 'Oui : avant l’ouverture, après la fermeture ou votre jour de repos. Le règlement (CE) 852/2004 impose aux métiers de bouche de maîtriser les nuisibles ; les gouttes de gel restent éloignées des marchandises et un certificat d’intervention rejoint votre classeur d’hygiène.' },
    { q: 'Une école ou un gymnase de Chevilly-Larue envahi par les fourmis : à qui revient la commande ?', a: 'Le gestionnaire de l’équipement, en général la commune. Nous passons quand les lieux sont vides, sans pulvérisation, avec un gel placé dans des interstices hors d’atteinte des enfants, et transmettons un compte rendu.' },
    { q: 'Des fourmis dans mon potager de Larue : sont-elles un problème ?', a: 'Rarement : l’université du Kentucky leur reconnaît un rôle d’aération du sol et de recyclage des déchets végétaux. Un traitement ne se justifie qu’en cas d’intrusion dans la maison ou de dégâts. Pensez surtout à écarter paillage et végétation du pied des murs.' },
    { q: 'Au printemps, des fourmis à ailes surgissent d’une plinthe : est-ce grave ?', a: 'Un essaim qui jaillit d’une cloison signale une colonie dans le bâtiment. Ne pulvérisez rien et photographiez un insecte. Pour distinguer cet essaimage d’ailées venues du jardin, voyez [notre article consacré aux fourmis volantes](/blog/fourmis-volantes-maison).' },
    { q: 'Pourquoi la bombe achetée en grande surface ne suffit-elle pas ?', a: 'Parce qu’elle ne tue que les fourmis qu’elle touche : le nid, lui, reste hors d’atteinte, note l’université de Californie. Même constat pour les diffuseurs fumigènes, impuissants contre les insectes abrités selon l’université du Kentucky. Pire, l’insecticide déposé au sol éloigne les ouvrières de l’appât qui aurait gagné la chambre royale.' },
    { q: 'Combien de jours avant de ne plus voir de fourmis ?', a: 'En général, l’activité baisse franchement sous **48 h** ; l’université de Californie évoque cinq à dix jours pour un net recul et plusieurs semaines pour la colonie entière. Quelques ouvrières groupées autour du gel les premiers jours, c’est bon signe : elles s’en nourrissent.' },
    { q: 'Comment ne pas gâcher le traitement après votre passage ?', a: 'Laissez les points de gel en place : ni éponge, ni serpillière, ni spray. Fermez sucre, gâteaux, fruits mûrs et croquettes : privée d’autres ressources, la fourmilière n’a plus que le gel à se mettre sous la dent.' },
    { q: 'Bébé, chien, chat : le gel pose-t-il problème à la maison ?', a: 'Chaque goutte est minuscule et placée dans un recoin inaccessible : fente de plinthe, dessous d’électroménager, boîtier technique. Signalez bébé et animaux quand vous prenez rendez-vous ; le technicien choisit ses emplacements en conséquence et vous les désigne en fin de visite.' },
    { q: 'Des fourmis réapparaissent au printemps suivant : êtes-vous encore là ?', a: 'Oui, durant **un an** la garantie couvre l’espèce traitée : retour du technicien, recherche de la nouvelle brèche, reprise du traitement. D’ici là, ne pulvérisez rien et appelez-nous dès les premières éclaireuses.' },
    { q: 'Une invasion un samedi soir : venez-vous en urgence à Chevilly-Larue ?', a: 'Oui, la semaine, le soir, le samedi et le dimanche. Cuisine professionnelle, chambre de nourrisson ou établissement de soins passent en priorité. Un message WhatsApp avec photo ou un coup de fil au **07 68 07 72 19**, et un horaire vous est proposé.' },
    { q: 'Quelles communes voisines de Chevilly-Larue couvrez-vous ?', a: 'Toutes ses limitrophes : [L’Haÿ-les-Roses](/fourmis/l-hay-les-roses) au nord-ouest, [Villejuif](/fourmis/villejuif) au nord, [Vitry-sur-Seine](/fourmis/vitry-sur-seine) au nord-est, [Thiais](/fourmis/thiais) à l’est, [Rungis](/fourmis/rungis) au sud et [Fresnes](/fourmis/fresnes) au sud-ouest.' },
    { q: 'Par quoi commencer pour faire chiffrer mon problème de fourmis à Chevilly-Larue ?', a: 'Par deux images : la fourmi en gros plan, puis sa piste. Envoyez-les sur WhatsApp ou décrivez la situation au **07 68 07 72 19**. En retour : l’espèce supposée, l’étendue du problème et un devis écrit qui ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_CL,
    WIKI_MIN,
    INSEE_CL,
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
      titre: 'Se débarrasser des fourmis à Chevilly-Larue (94550) : l’essentiel en sept points',
      points: [
        '**Budget** : 120 € TTC au minimum en appartement ; pour un pavillon, un commerce, un entrepôt ou un immeuble, devis offert ([détail des tarifs](/tarifs/fourmis)).',
        '**Quatre fourmis à distinguer** : la noire des pelouses, la pharaon des immeubles chauffés, la charpentière nichée dans le bois humide, la minuscule brune des allées.',
        '**Remonter la file** : l’entrée se cherche avant tout dépôt de produit.',
        '**Viser la reine** : le gel rapporté au nid entraîne l’élimination de la colonie.',
        '**Aucun aérosol, aucun fumigène** en nous attendant : ils tuent quelques ouvrières et épargnent le nid.',
        '**Douze mois de garantie**, attestation fournie à qui en a besoin (propriétaire, copropriété, inspection).',
        '**Tous les jours de la semaine**, y compris le soir, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Ouvrières, reines, délais d’action des appâts : chaque donnée chiffrée de cette page provient d’une université ou d’une encyclopédie citée dans la liste des sources. Pour suivre une fourmilière de sa fondation à l’essaimage, consultez [notre article sur la vie des colonies de fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Un doute sur la bestiole ? Notre [assistant pour identifier un nuisible](/identifier-nuisible) vous guide ; vous pouvez aussi parcourez [la galerie des espèces de fourmis](/fourmis) ou découvrez [comment nous traitons les fourmis](/services/fourmis).',
    methodes: {
      titre: 'Nos méthodes de traitement des fourmis à Chevilly-Larue',
      intro: 'Pavillon de Larue, immeuble chauffé, entrepôt du marché ou maison ancienne du village : la fourmi diffère d’un lieu à l’autre, et la réponse aussi.',
      items: [
        { t: 'Le bon appât pour la bonne fourmi', x: 'Selon l’espèce et la saison, une colonie réclame du sucre ou des protéines. Le gel retenu suit cette préférence ; il est posé en petites gouttes que les ouvrières relaient jusqu’à la reine.' },
        { t: 'Frapper le nid s’il est à portée', x: 'Fourmilière localisée sous une dalle, dans un massif ou dans une pièce de bois ? Notre technicien **Certibiocide** la traite directement, en complément de l’appât ; chez la charpentière, il injecte le produit au cœur des galeries.' },
        { t: 'Les entrées refermées', x: 'Une fois la file remontée, son point d’entrée est bouché : seuil, gaine, coffrage, traversée de câble. L’université du Kentucky détaille cette démarche.' },
        { t: 'L’immeuble pris d’un bloc', x: 'Quand l’espèce vit dans les murs chauffés, le gestionnaire reçoit de notre part un plan couvrant tous les logements signalés et les parties communes sur une même série de visites.' },
        { t: 'Rien pour la galerie', x: 'Tant que le gel circule, les pistes restent sans aérosol et la pièce sans fumigène : quelques fourmis mortes ne prouvent rien tant que la reine pond.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Chevilly-Larue : six raisons de confier le problème à notre société de désinsectisation',
      items: [
        { t: 'Un prix connu d’avance', x: '120 € TTC minimum pour un appartement ; pour les autres lieux, chiffrage écrit sans frais.' },
        { t: 'Une identification sérieuse', x: 'Le gel doit convenir à l’espèce en cause, faute de quoi les ouvrières l’ignorent.' },
        { t: 'La colonie entière visée', x: 'Les fourmis visibles ne sont qu’une petite partie de la population ; tout se joue autour de la reine.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, gels autorisés, quantités infimes placées hors de portée.' },
        { t: 'Des rapports utiles', x: 'Compte rendu remis au propriétaire, à la copropriété ou au responsable qualité d’une entreprise du marché.' },
        { t: 'Un suivi jusqu’au bout', x: 'Contrôle et retour sous garantie, de Larue au vieux village de Chevilly.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Chevilly-Larue : que faire, et que ne surtout pas faire, avant notre visite',
      faire: [
        'Mettre **sucre, confitures, biscuits et céréales** sous couvercle hermétique.',
        'Ne remplir la **gamelle** de l’animal qu’au moment du repas.',
        'Observer d’où part la **colonne** et où elle se perd.',
        'Photographier une **ouvrière** de près, avec une pièce à côté.',
        'Avertir le **gestionnaire** si d’autres logements sont touchés.',
      ],
      eviter: [
        'Vaporiser un **aérosol** sur la colonne de fourmis.',
        'Faire fonctionner un **diffuseur** automatique.',
        'Effacer la piste au **vinaigre** ou à la Javel.',
        'Multiplier les **boîtes-pièges** du commerce.',
        'Boucher la **fissure** d’où sortent les fourmis.',
      ],
      note: 'Pas sûr de l’espèce ? Comparez vos photos avec [nos fiches illustrées des fourmis](/fourmis) en attendant le passage du technicien.',
    },
    tarifsIntro: 'À Chevilly-Larue, trois critères fixent le prix d’un traitement anti-fourmis : quelle fourmi, combien de mètres carrés, et s’il faut inclure jardin, communs ou zones de stockage. Vous le connaissez dès réception de vos photos.',
    garantie: {
      titre: 'Chevilly-Larue : des fourmis à nouveau dans l’année, comment réagissons-nous ?',
      paras: [
        'Trois pistes en cas de retour : une autre colonie (logement mitoyen, plate-bande, gaine partagée) a trouvé un accès ; un bois resté mouillé a attiré une nouvelle charpentière ; ou une bombe utilisée trop vite a fauché les ouvrières chargées de gel.',
        'Durant l’année qui suit, un retour de la même espèce dans les pièces traitées nous fait revenir : constat, puis nouveau traitement. Et quand l’origine est chez un voisin ou dans les communs, notre rapport appuie votre demande auprès du gestionnaire de l’immeuble.',
      ],
    },
    pros: {
      titre: 'Entreprises du marché, bailleurs, commerces et établissements de Chevilly-Larue : la lutte contre les fourmis',
      intro: 'Un marché de gros partagé avec Rungis, quatre logements sur cinq en appartement, une maison de retraite, des écoles et des gymnases : chaque intervention professionnelle s’accompagne d’un rapport.',
      items: [
        { t: 'Entrepôts et grossistes', x: 'Notre exterminateur nomme l’espèce, garde le gel à distance des marchandises et des quais, intervient hors des heures d’activité et fournit un plan des points de pose.' },
        { t: 'Bailleurs et syndics', x: 'Visite de chaque logement signalé, puis des caves, halls et gaines : face à une fourmi de bâtiment chauffé, un traitement partiel ne règle rien.' },
        { t: 'Commerces alimentaires', x: 'Passage rideau baissé, appâts tenus à l’écart des produits, attestation pour l’inspection (règlement (CE) 852/2004).' },
        { t: 'Établissements de soins et écoles', x: 'Intervention hors des repas et des cours, sans pulvérisation, gel placé hors d’atteinte, compte rendu pour l’établissement.' },
      ],
    },
    prevention: {
      titre: 'Chevilly-Larue : fermer la porte aux fourmis une fois le traitement terminé',
      items: [
        { t: 'Colmater', x: 'Seuils, passages de tuyaux et de câbles, plinthes décollées : un cordon de mastic coupe la route aux éclaireuses.' },
        { t: 'Dégager le pied des murs', x: 'Écarter du mur paillis, bacs à fleurs et haies : l’université de Californie insiste sur ce point.' },
        { t: 'Assécher les bois', x: 'Fuite réparée, abri surélevé, planche pourrie remplacée.' },
        { t: 'Ne rien laisser traîner', x: 'Miettes balayées, aliments fermés, poubelle sortie chaque soir.' },
        { t: 'Guetter les premiers beaux jours', x: 'Au printemps, surveillez seuils, appuis de fenêtre et bas des portes-fenêtres.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Chevilly-Larue (94550) : une société de désinsectisation disponible sept jours sur sept',
      paras: [
        'Restaurant qui attend une inspection, entrepôt alimentaire, maison de retraite, chambre de nourrisson, essaim d’ailées sorti d’une cloison : ces **urgences** passent avant les autres demandes, jusque tard le soir et le week-end.',
        'Photo par WhatsApp ou appel au **07 68 07 72 19** : tarif et horaire vous sont donnés aussitôt. L’**exterminateur** envoyé quitte Saint-Maurice équipé pour les quatre fourmis présentées plus haut.',
      ],
    },
    mairieNote: 'À Chevilly-Larue, quand les fourmis proviennent des sous-sols, des conduits ou des circulations d’un immeuble, le premier interlocuteur est son gestionnaire, à saisir par écrit. S’il ne bouge pas et que l’immeuble se détériore, alertez les services de la mairie.',
  },
}

export default fiche
