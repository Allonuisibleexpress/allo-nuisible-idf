// Puces à Villiers-sur-Marne : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villiers-sur-marne.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94079', 'Villiers-sur-Marne')
const WIKI = wiki('Villiers-sur-Marne', 'hydrographie, marne bleue, quartiers, logement, occupation des sols, espaces verts, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Immeuble des Hautes-Noues, pavillon des années 1930 au Bois de Gaumont, chien promené au bois Saint-Martin, trois-pièces à côté de la gare du RER E : à Villiers-sur-Marne, les puces ne se contentent pas du chat, elles colonisent le logement. Avant le moindre traitement, nous identifions qui les a fait entrer.',
  societe: {
    titre: 'Société de désinsectisation à Villiers-sur-Marne (94350) : sur le plateau, des puces cachées dans les planchers',
    paras: [
      'Premier geste quand le chat se lèche les flancs sans arrêt : lui acheter une pipette. Utile, mais incomplet. Dans un foyer infesté, l’animal ne transporte qu’une puce sur vingt (**5 %**) ; les dix-neuf autres (**95 %**), encore œufs, larves ou cocons, ont élu domicile au sol. Moquette, lattes, assises, couchage : voilà le gisement que notre **société de désinsectisation** vise à Villiers-sur-Marne.',
      'Villiers rassemble **33 162 habitants** sur **4,32 km²**, d’après l’Insee. Paradoxe noté par Wikipédia : malgré son nom, la commune ne voit pas couler la rivière, qui serpente à 800 mètres au plus, vers Bry. Le nom viendrait d’une **marne bleue**, glaise du sous-sol qui gonfle puis se rétracte et fissure les constructions. Les quartiers racontent deux époques : lotissements des années 1930, comme au **Bois de Gaumont**, puis quartiers neufs des années 1960 et 1970, nés avec la ville nouvelle de Marne-la-Vallée (Portes de Villiers, **Hautes-Noues**, Boutareines, Luats).',
      'Depuis notre dépôt de **Saint-Maurice**, les techniciens **Certibiocide** gagnent Villiers tous les jours, soirées et week-ends inclus. Lorsqu’une souris ou un rat a amené les puces, nous prenons aussi en charge les [souris à Villiers-sur-Marne](/souris/villiers-sur-marne) ou une [dératisation à Villiers-sur-Marne](/deratisation/villiers-sur-marne) ; et si vos boutons évoquent plutôt les [punaises de lit à Villiers-sur-Marne](/punaises-de-lit/villiers-sur-marne), nous savons aussi les traiter.',
    ],
  },
  chiffres: [
    { valeur: '7 682 hab/km²', texte: 'à Villiers-sur-Marne (33 162 habitants pour 4,32 km²) : des logements rapprochés, des paliers partagés, et des chats d’appartement qui ne quittent jamais la chaleur des sols.', source: GEO },
    { valeur: '32,1 %', texte: 'de maisons individuelles en 2020, pour 65,7 % d’appartements (Wikipédia) : un logement sur trois a un jardin, une cave ou un vide sous plancher à faire entrer dans l’inspection.', source: WIKI },
    { valeur: '50 / 35 / 10 / 5', texte: 'soit la part, en pourcentage, des œufs, des larves, des cocons et des adultes dans une population de puces : ce que vous voyez sauter ne représente qu’un vingtième du problème.', source: WIKI_FLEA },
    { valeur: '1 000 à 2 000', texte: 'œufs sur une vie de femelle de puce du chat, au rythme d’environ 25 quotidiens : laissez filer trois semaines et un tapis devient pouponnière.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Villiers-sur-Marne : Hautes-Noues, Bois de Gaumont, bois Saint-Martin, parcs et centre',
    intro: 'Wikipédia énumère une douzaine de quartiers, des Portes de Villiers aux Morvrains, des Ponceaux aux Fontaines Giroux. D’un secteur à l’autre, nous ne cherchons pas les puces au même endroit : grand immeuble avec caves et paliers, pavillon des années 1930 sur un sol qui bouge, maison voisine d’un bois, appartement près de la gare.',
    zones: [
      {
        nom: 'Les Hautes-Noues, aux portes de Noisy-le-Grand',
        texte: 'Bâti pendant l’essor de la ville nouvelle, le quartier des **Hautes-Noues** touche Noisy-le-Grand. Classé quartier prioritaire en 2015, il réunissait en 2020 près d’un quart des habitants de la commune, selon Wikipédia. Dans ces grands immeubles, les puces empruntent deux chemins : l’appartement remis à un nouveau locataire alors que l’ancien avait un chat, et les rez-de-chaussée piqués sans aucun animal, quand une souris ou un chat errant circule dans les caves. Or, pour le NPIC, rongeurs et faune sauvage figurent au nombre des animaux qui véhiculent des puces : d’où un passage par le sous-sol avant tout chiffrage.',
        photo: photoVille('villiers-sur-marne', 'hautes-noues.jpg', 'Des immeubles du quartier des Hautes-Noues vus depuis un arrêt de bus à Villiers-sur-Marne', 'Les **immeubles des Hautes-Noues** : quand un appartement change de mains, les cocons du chat de l’occupant sortant restent parfois tapis sous les plinthes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Arr%C3%AAt_Bus_Ferdinand_Buisson_Boulevard_Bishop%27s_Stortford_-_Villiers-sur-Marne_(FR94)_-_2022-03-17_-_3.jpg'),
      },
      {
        nom: 'Le Bois de Gaumont, les Perroquets et les lotissements des années 1930',
        texte: 'D’après Wikipédia, c’est dans les années 1930 que de vastes lotissements, au **Bois de Gaumont** notamment, ont changé le village en petite ville de banlieue. Les maisons de cette époque reposent sur la fameuse marne bleue, qui fait travailler murs et dallages ; une fissure au ras du sol peut laisser passer une souris, et avec elle ses puces. À l’intérieur, les vieux parquets offrent leurs rainures aux larves. Le traitement anti-puces d’un pavillon de ce secteur couvre donc les pièces de vie, le couchage de l’animal, et le sous-sol ou le vide sous plancher quand il est accessible.',
        photo: photoVille('villiers-sur-marne', 'cottage-perroquets.jpg', 'Une ruelle bordée de pavillons et de jardins au Cottage des Perroquets à Villiers-sur-Marne', 'Une **ruelle du Cottage des Perroquets** : derrière les clôtures, un appentis ombragé peut servir de dortoir au chat du quartier, et de nurserie à ses puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cottage_Perroquets_-_Villiers-sur-Marne_(FR94)_-_2022-03-14_-_1.jpg'),
      },
      {
        nom: 'Le bois Saint-Martin, au sud-est',
        texte: 'Au sud-est s’étend le **bois Saint-Martin**, massif commun, dit Wikipédia, à cinq communes : Villiers, Noisy-le-Grand, Émerainville, Pontault-Combault et Le Plessis-Trévise. Pour un chien promené sous les arbres, le contact avec la faune sauvage est la vraie question : le NPIC mentionne les animaux sauvages parmi les sources possibles de puces. Les sous-bois humides et ombragés leur conviennent bien davantage qu’une prairie en plein soleil. Rentré à la maison, le chien laisse les œufs récoltés sur le paillasson, dans sa corbeille, sur le sofa : notre inspection démarre précisément là.',
        photo: photoVille('villiers-sur-marne', 'bois-saint-martin-chemin.jpg', 'Allée forestière bordée de troncs nus en hiver, bois Saint-Martin', 'Une **allée du bois Saint-Martin**, l’hiver : en flairant les fourrés, le chien croise une faune qui peut lui céder quelques puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bois_Saint_Martin_-_Noisy-le-Grand_(FR93)_-_2022-01-24_-_5.jpg'),
      },
      {
        nom: 'Les parcs de la ville : Bois-Saint-Denis, Cézanne, Gervaise, Friedberg',
        texte: 'Parmi les espaces verts communaux, Wikipédia nomme le **Bois-Saint-Denis**, puis les parcs **Gervaise** et **Cézanne** ; le **parc Friedberg** figure sur la photo ci-dessous. En 2017, champs, bois et friches ne couvraient toutefois que 1,58 % du sol communal, face à 85,87 % de surfaces bâties. Pour la puce, une grande pelouse dégagée reste peu accueillante, le soleil desséchant ses jeunes stades ; massifs touffus, haies et coins d’herbe toujours humide lui conviennent mieux. Le risque vient moins du parc que des animaux qui s’y reposent à l’ombre.',
        photo: photoVille('villiers-sur-marne', 'parc-friedberg.jpg', 'Les jeunes arbres et la prairie du parc Friedberg à Villiers-sur-Marne', 'La **prairie du parc Friedberg** et ses jeunes arbres : une herbe exposée au soleil ne convient guère aux jeunes puces, qui tiennent mieux sous des arbustes humides.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Friedberg_-_Villiers-sur-Marne_(FR94)_-_2022-03-17_-_2.jpg'),
      },
      {
        nom: 'Le Centre, la gare du RER E et le ru de la Lande',
        texte: 'Le Centre regroupe, selon Wikipédia, un cinéma, l’église, la mairie (élevée en 1873 à la place d’un ancien pavillon de chasse), la bibliothèque et la poste. Place Pierre-Semard s’arrêtent les trains du **RER E**, en gare de Villiers - Le Plessis-Trévise. Sous la voie ferrée coule désormais en égout l’ancien **ru de la Lande**. Dans les immeubles et maisons de ce secteur, les puces arrivent par l’animal de la famille, par un logement repris, ou par une souris remontée du sous-sol ; si les rongeurs sont en cause, traitement des puces et lutte contre les souris marchent ensemble.',
        photo: photoVille('villiers-sur-marne', 'square-du-19-mars-1962.jpg', 'L’allée dallée du square du 19-Mars-1962 menant à un monument blanc, entre pelouses et conifères', 'Le **square du 19-Mars-1962**, l’un des espaces verts de la ville : pelouses au soleil, peu propices aux puces ; pieds de conifères à l’ombre, davantage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_19_Mars_1962_-_Villiers-sur-Marne_(FR94)_-_2022-03-13_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier les puces à Villiers-sur-Marne : quatre stades, quatre indices',
    intro: 'On voit rarement une puce tranquille ; on remarque plutôt ses piqûres, ou une larve sous le tapis. Ces photos servent d’étalon. Un doute ? Prenez l’objet du délit en photo et envoyez-le par WhatsApp : notre avis est gratuit.',
    items: [
      {
        nom: 'Puce adulte : petite, brune, taillée pour se faufiler',
        texte: 'Longueur : **1 à 3 mm**. Robe : brun foncé. Ailes : aucune. Silhouette : écrasée latéralement, comme une graine de lin. Son bond atteint **33 cm** de long et **18 cm** de haut. Parmi les puces trouvées sur chiens et chats, plus de **90 %** sont des **puces du chat**, quel que soit l’animal. N’oubliez pas la proportion : les adultes ne comptent que pour **5 %** de la population.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : celle qui pique aux Hautes-Noues comme dans un pavillon du Bois de Gaumont.' },
      },
      {
        nom: 'Larve : invisible sur l’animal, abondante au sol',
        texte: 'Blanche, fine, **sans pattes**, la larve ne vit pas dans le pelage mais dans les fibres, sous les meubles, dans le panier et dans les fentes du parquet. Plus d’un tiers des effectifs (**35 %**) en sont. Sur une moquette, l’aspirateur cueille autour de **90 % des œufs** mais à peine **15 à 27 %** des larves : sans traitement du sol, le gros de la relève survit.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un appartement de Villiers, elle se loge dans la moquette ou sous le lit, jamais sur le chat.' },
      },
      {
        nom: 'Cocon : la salle d’attente des futures puces',
        texte: 'Vient le **cocon**, coincé contre une plinthe ou sous une commode, qui regroupe un dixième (**10 %**) de la colonie. L’adulte qui s’y est formé patiente **un an** au besoin, pourvu qu’il fasse frais (université de Californie). D’où ces puces qui surgissent encore une **quinzaine de jours** après notre pulvérisation : elles s’étaient enfermées avant notre arrivée.',
        photo: { ...PH_COCONS, legende: 'Alignés au bas d’un mur, des **cocons de puces** : un appartement vide de Villiers peut en garder jusqu’à l’entrée du locataire suivant.' },
      },
      {
        nom: 'Piqûres : un chapelet de points rouges sur les jambes',
        texte: 'Points rouges serrés, démangeaisons, localisation basse (chevilles, mollets) : la puce s’élance du sol et ne monte guère au-delà de 18 cm. Moustique et punaise de lit laissent un autre dessin ([puce, punaise ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference)). Bouton qui suppure, gêne qui inquiète : un médecin ou un pharmacien vous conseillera.',
        photo: { ...PH_PIQURES, legende: 'Une grappe de **piqûres de puces** : ici comme dans le reste du département, le bas des jambes trinque en premier.' },
      },
    ],
  },
  local: {
    titre: 'Villiers-sur-Marne au quotidien : locations, sous-sols, bois, chauffage',
    paras: [
      'En 2020, **50,9 %** des habitants étaient propriétaires (Wikipédia) : près d’un sur deux ne l’est donc pas, et la commune respecte son quota de 25 % de logements sociaux. Les remises de clés se succèdent donc, en résidence comme en pavillon. Un chat parti avec son maître peut laisser derrière lui des cocons sous les plinthes ; selon l’université du Kentucky, un local inhabité peut retenir l’émergence des adultes jusqu’à ce que de nouveaux résidents s’y installent. Piqué dès la première semaine ? Photos datées, courrier au bailleur, puis devis : la loi encadre ce cas, comme expliqué plus bas.',
      'Deuxième source locale, les sous-sols. Le ru de la Lande, canalisé en égout sous la voie ferrée, et la marne bleue qui fissure murs et dalles créent des passages pour les rongeurs, que le NPIC range parmi les animaux qui apportent des puces. Dans un pavillon sans animal, des boutons au rez-de-chaussée font donc soupçonner la cave ou le vide sous plancher. Nous vérifions la présence de [souris à Villiers-sur-Marne](/souris/villiers-sur-marne) avant tout traitement, et notre article [puces sans chien ni chat à la maison](/blog/puces-maison-sans-animal) détaille les autres pistes, comme la commode d’occasion.',
      'Troisième terrain, les espaces boisés : bois Saint-Martin au sud-est, parc du Bois-Saint-Denis, jardins des pavillons. Ombre moite, jeunes puces à l’aise ; plein soleil, jeunes puces desséchées : c’est le constat du NPIC. Un chien qui se roule dans un sous-bois ou dort sous une haie peut rapporter des œufs au salon. Pipette prescrite par le vétérinaire, haie dégarnie à la base : le circuit se coupe.',
      'Enfin, la saison. Le climat local, océanique altéré à l’hiver froid d’après Wikipédia, freine les puces du jardin ; celles du salon, elles, profitent du radiateur. De l’œuf à l’adulte, comptez **12 à 174 jours**, selon chaleur et humidité ambiantes. Une invasion repérée en septembre ne s’éteindra donc pas aux premières gelées : un traitement rapide s’impose.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Villiers-sur-Marne (94350) : de votre appel à notre dernier contrôle',
    etapes: [
      { t: 'Premier contact : l’enquête', x: 'Chat ou chien sous votre toit ? Emménagement il y a peu ? Valises tout juste défaites, buffet récupéré sur un trottoir, grattements derrière la chaudière ? Chaque réponse oriente le traitement. Grâce à votre cliché, nous éliminons les sosies et fixons le montant : **dès 120 € TTC** l’appartement, devis pour un pavillon ou un commerce ([grille tarifaire](/tarifs/puces)).' },
      { t: 'La visite des refuges', x: 'Arrivé chez vous, notre homme part du panier et piste l’animal : sofa, descente de lit, chambres, rainures, bas des murs. Dans un pavillon, il ouvre cave, vide sous plancher, garage, cabane ; dans une résidence, il scrute les abords des caves à la recherche de crottes de souris. Sans animal chez vous, c’est cette visite qui oriente vers la cause.' },
      { t: 'L’application sur sols et textiles', x: 'Nous projetons sur planchers, plinthes et tissus un **produit professionnel qui marie insecticide et régulateur de croissance**, ce dernier empêchant œufs et larves d’atteindre l’âge adulte ; la **vapeur sèche** finit le travail sur fauteuils et coussin du chien. L’animal, c’est l’affaire du vétérinaire : nous calons nos dates pour attaquer la colonie sur les deux fronts.' },
      { t: 'L’après-passage', x: 'Quinze jours durant, les derniers cocons s’ouvrent. Aspirateur chaque jour (un jour sur deux, à la rigueur), sac sorti aussitôt, sols jamais détrempés. Toujours des puces **après 4 semaines** ? Un deuxième traitement peut alors se justifier : nous repassons **si besoin**, sous **garantie 1 an**, et votre bailleur ou syndic reçoit l’attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Villiers-sur-Marne (94350) : cinq cas tirés du terrain local',
    cas: [
      { t: 'Le logement attribué aux Hautes-Noues', x: 'Une famille emménage, sans animal ; au bout de quelques nuits, les enfants ont les chevilles piquées. L’ancien locataire avait un chat, et ses cocons dormaient sous les plinthes. Nous traitons l’appartement entier et remettons l’attestation que le bailleur demandera.' },
      { t: 'Le pavillon fissuré du Bois de Gaumont', x: 'Pas de chat, pas de chien, mais des boutons au rez-de-chaussée. Une fissure au pied du mur laisse entrer des souris, dont les traces jalonnent le sous-sol. Nous traitons la maison et conseillons une [dératisation à Villiers-sur-Marne](/deratisation/villiers-sur-marne), avec rebouchage des passages, pour ne pas revoir les puces.' },
      { t: 'Le chien qui rentre du bois Saint-Martin', x: 'Promené chaque dimanche sous les arbres, il se gratte de plus en plus. Son antiparasitaire avait expiré, et le panier, le tapis d’entrée et le canapé abritent désormais larves et cocons. Le vétérinaire renouvelle la protection ; nous traitons le logement à la même période.' },
      { t: 'L’appartement près de la gare au retour d’août', x: 'Trois semaines de vacances, le chat confié à un proche, et des démangeaisons dès la première soirée. Les puces adultes attendaient dans leurs cocons que quelqu’un revienne. Le traitement couvre chaque pièce où dormait le chat, chambre parentale comprise.' },
      { t: 'Le studio loué après un départ précipité', x: 'Le propriétaire reloue vite un studio dont l’occupant avait deux chats. Le nouveau locataire se gratte dès la deuxième nuit. Après le traitement, l’attestation précise la cause probable, et la facture revient en principe au bailleur, comme le prévoit la loi.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Villiers-sur-Marne : bailleur social, propriétaire privé ou locataire, qui paie ?',
    paras: [
      'Que vous louiez à un office HLM ou à un particulier, le texte est le même : la loi du 6 juillet 1989, en son article 6, veut un logement **exempt de toute infestation d’espèces nuisibles et parasites** au jour de la remise des clés, et service-public.fr compte l’absence d’animaux nuisibles parmi les conditions de décence. Locataire sans animal piqué dès l’installation ? En principe, la note est pour le **propriétaire**. Envoyez-lui un courrier daté, clichés joints.',
      'En cours de bail, des puces apportées par votre chien ou votre chat restent généralement à vos frais. Origine collective (souris des caves, chat errant du local à vélos) ? Le **bailleur** ou le **syndic** commande alors la désinsectisation des communs, une dépense classée parmi les **charges récupérables**, refacturées aux locataires.',
      'Aux Hautes-Noues comme dans une copropriété du Centre, signaler ensemble au gestionnaire plusieurs logements touchés accélère la recherche de la source. Notre attestation liste les pièces concernées et la source supposée ; tous les cas de figure sont repris dans [location, copropriété, nuisibles : qui règle ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Se débarrasser des puces à Villiers-sur-Marne : quel budget ?', a: 'Un appartement se traite pour **120 € TTC** au plancher, montant confirmé gratuitement avant le rendez-vous. Pavillon et jardin, colonie installée de longue date, local commercial : on établit un devis ([nos prix](/tarifs/puces)).' },
    { q: 'Un samedi à 21 h, une urgence puces à Villiers : vous décrochez ?', a: 'Oui. L’équipe de Saint-Maurice tourne sept jours sur sept, tard le soir compris. Un bébé couvert de boutons, un état des lieux le lendemain matin : dites-le d’emblée, le créneau suivra.' },
    { q: 'On vient de nous attribuer un appartement aux Hautes-Noues et nous sommes piqués : que faire ?', a: 'Sans animal chez vous, la piste mène à l’occupant précédent : un appartement vacant peut garder ses puces enfermées jusqu’à ce qu’un occupant franchisse la porte (université du Kentucky). Photographiez les boutons, notez la date de remise des clés et écrivez au bailleur.' },
    { q: 'Notre pavillon du Bois de Gaumont a des fissures : peuvent-elles expliquer des puces sans animal ?', a: 'Indirectement : la marne bleue fissure murs et dallages, et une fente au ras du sol suffit à une souris. Et les rongeurs, rappelle le NPIC, peuvent transporter des puces. Nous vérifions le sous-sol, traitons les puces et proposons de reboucher les passages.' },
    { q: 'Chaque dimanche, balade au bois Saint-Martin avec le chien : faut-il craindre les puces ?', a: 'Un peu : la faune sauvage, citée par le NPIC parmi les sources possibles, et les fourrés humides jouent contre vous. Pipette à jour, brossage au retour, et le risque reste mince.' },
    { q: 'Les pelouses du parc du Bois-Saint-Denis ou du parc Cézanne présentent-elles un risque ?', a: 'Minime en plein gazon, la lumière grillant les jeunes stades. Il grimpe sous les buissons, dans l’herbe haute gorgée d’eau et quand votre chien flaire ses congénères.' },
    { q: 'J’habite près de la gare du RER E et je suis piqué la nuit sans avoir d’animal : d’où viennent ces puces ?', a: 'Trois suspects habituels : l’animal d’un ancien locataire, une souris du parking souterrain, un fauteuil de seconde main. Montrez-nous une piqûre ou l’insecte en photo, nous trions les hypothèses sans rien facturer.' },
    { q: 'L’ancien ru de la Lande passe en égout sous la voie ferrée : y a-t-il un lien avec des puces ?', a: 'Un lien indirect, via les rongeurs qui circulent dans les égouts et que le NPIC classe parmi les vecteurs possibles. Si des souris remontent dans votre cave, nous traitons les puces et organisons une intervention contre les [souris à Villiers-sur-Marne](/souris/villiers-sur-marne).' },
    { q: 'Je suis propriétaire d’un pavillon avec jardin aux Perroquets : faut-il traiter l’extérieur ?', a: 'Nous traitons l’intérieur, pas la pelouse. Dehors, supprimez les planques : bûches entassées, coussins oubliés, branches qui frôlent le sol, terrasse encombrée. La lumière s’occupe du reste.' },
    { q: 'Aux Luats, un chat errant dort dans le local à vélos de notre résidence : faut-il prévenir quelqu’un ?', a: 'Le gardien, puis le bailleur par lettre. Sa couche peut devenir un foyer de puces qui grimpe vers les rez-de-chaussée. Dès les premiers boutons chez vous, appelez : plus tôt on traite, moins les larves s’enracinent dans le parquet.' },
    { q: 'Faut-il synchroniser le chat et l’appartement ?', a: 'Oui, à quarante-huit heures près au maximum. Un chat soigné dans un logement non traité se réinfeste en marchant ; un logement traité accueille de nouveau les puces d’un chat non soigné. Pour le choix du produit vétérinaire, voyez votre praticien.' },
    { q: 'Doit-on quitter l’appartement, et pour combien de temps ?', a: 'Le temps que le produit sèche ; le technicien vous donne l’heure du retour. Le chat part en promenade avec vous, le poisson rouge reste sous un linge pompe coupée, et le petit dernier attend le sol sec pour crapahuter.' },
    { q: 'Dix jours après, des puces sautent encore : le traitement a-t-il échoué ?', a: 'Pas du tout : l’université de Californie décrit des émergences qui durent environ quinze jours. Gardez l’aspirateur sous la main ; au-delà d’un mois, téléphonez-nous, la garantie couvre une nouvelle visite si besoin.' },
    { q: 'Un diffuseur insecticide du commerce peut-il remplacer votre passage ?', a: 'Non : l’université du Kentucky ne conseille pas ces fumigènes contre les puces. Leur brume ne pénètre ni les fibres ni les rainures où se terrent larves et cocons, alors qu’une pulvérisation au contact les atteint.' },
    { q: 'Les puces peuvent-elles rendre malade mon chien ou mon enfant ?', a: 'Avalée par un chien ou un chat, une puce peut lui transmettre le ténia **Dipylidium caninum** ; un enfant y est exposé de la même façon, plus rarement. Animal : vétérinaire. Enfant : médecin ou pharmacien. Plus de puces dans le logement, plus de contamination.' },
    { q: 'Boutons en paquet aux chevilles : puce ou punaise de lit ?', a: 'Une concentration au bas des jambes accuse plutôt la puce, dont le saut culmine à 18 cm. Les punaises de lit piquent ailleurs et autrement : comparez avec [puce, punaise ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference), puis envoyez-nous une photo.' },
    { q: 'Je ne vois pas de puces, mais mon chien se gratte : faut-il traiter le logement ?', a: 'Commencez par une visite chez le vétérinaire. Une puce trouvée sur le chien suffit à soupçonner les autres stades chez vous, 95 % d’une colonie habitant le sol. Votre **exterminateur** inspecte alors couchage et sols ([le cycle de vie de la puce](/blog/cycle-de-vie-puce)).' },
    { q: 'Que faire en attendant votre venue ?', a: 'Aspirateur dans tout l’appartement, sac évacué, coussin du chat en machine à 60 °C, rendez-vous vétérinaire réservé. Évitez les bombes insecticides et ne déplacez pas le panier dans une autre pièce ([les puces, tout savoir](/blog/puces-tout-savoir)).' },
    { q: 'Et les villes qui bordent Villiers-sur-Marne ?', a: 'Nous y allons aussi : à [Bry-sur-Marne](/puces/bry-sur-marne), limitrophe à l’ouest ; à [Champigny-sur-Marne](/puces/champigny-sur-marne), avec qui Villiers partage le site de la future gare Villiers - Champigny - Bry ; à Noisy-le-Grand, voisine des Hautes-Noues, via notre page [Seine-Saint-Denis](/puces/seine-saint-denis) ; au [Plessis-Trévise](/puces/le-plessis-trevise) et à [Pontault-Combault](/puces/pontault-combault), qui se partagent avec elle le bois Saint-Martin ; et dans tout le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Quelles informations joindre à ma demande de devis ?', a: 'Trois ou quatre clichés (insecte, peau, panier, revêtement), le nom du quartier, la surface, l’animal éventuel. Par WhatsApp ou au **07 68 07 72 19**, estimation offerte.' },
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
      titre: 'Se débarrasser des puces à Villiers-sur-Marne (94350) : sept repères',
      points: [
        '**Tarif** : 120 € TTC minimum pour traiter un appartement, devis gratuit pour un pavillon ou un local ([tous les prix](/tarifs/puces)).',
        '**Le sol avant le pelage** : une puce sur vingt seulement vit sur l’animal.',
        '**La cause d’abord** : ancien locataire, souris au sous-sol, chien du bois, retour de vacances, meuble d’occasion.',
        '**Pulvérisation** d’un produit à régulateur de croissance sur planchers et tissus, finition à la vapeur sèche.',
        '**Le vétérinaire** traite l’animal ; notre passage se cale sur son rendez-vous.',
        '**Aspiration quotidienne** pendant deux semaines ; garantie d’un an et retour si besoin.',
        '**Urgence** : soirées, samedis et dimanches ; véhicule banalisé à la demande.',
      ],
    },
    barometre: 'Hauteur du bond, nombre d’œufs, durée du cycle, proportion de chaque stade : aucun chiffre ici sans sa référence, rassemblée en fin de page. Envie d’en savoir plus ? Direction notre page [traitement des puces en Île-de-France](/services/puces) ou l’article [les puces, tout savoir](/blog/puces-tout-savoir).',
    interventionNote: 'L’aspirateur deux semaines après notre visite, pourquoi ? La réponse tient au [cycle de vie de la puce](/blog/cycle-de-vie-puce). Pas sûr de l’insecte ? Essayez [l’identification guidée](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Villiers-sur-Marne : ce que nous combinons',
      intro: 'Quatre stades, quatre planques : nous empilons les techniques, chacune ayant sa mission.',
      items: [
        { t: 'Le pulvérisateur', x: 'Notre technicien Certibiocide y verse un insecticide doublé d’un régulateur de croissance ; il en couvre planchers, bas de murs et tissus. Les adultes meurent, les jeunes stades cessent de grandir : la colonne vertébrale du traitement.' },
        { t: 'Le générateur de vapeur', x: 'Sa vapeur brûlante, presque sans eau, passe sur le canapé, les coussins et le panier, sans aucune molécule ajoutée.' },
        { t: 'Votre aspirateur', x: 'Neuf œufs sur dix partent avec lui, mais près des trois quarts des larves, voire davantage, restent dans la moquette (15 à 27 % seulement aspirées) : un allié, pas une solution.' },
        { t: 'Votre machine à laver', x: 'Programme à 60 °C pour la couverture du chat, les draps, les housses, la veille de notre venue ; les tissus fragiles attendent la vapeur.' },
        { t: 'Le fumigène, jamais', x: 'Déconseillé contre les puces par l’université du Kentucky : sa brume reste en surface, quand larves et cocons se terrent dans les fentes.' },
      ],
    },
    pourquoi: {
      titre: 'Villiers-sur-Marne : ce que notre société de désinsectisation vous garantit face aux puces',
      items: [
        { t: 'Pas de surprise sur la facture', x: 'Appartement : 120 € TTC pour commencer. Pavillon : estimation gratuite d’après vos photos, figée avant notre arrivée.' },
        { t: 'Une recherche d’origine', x: 'Locataire précédent, souris, chien promené au bois : une cause oubliée ramène les puces. Nous la cherchons à chaque fois.' },
        { t: 'Aucune pièce oubliée', x: 'Partout où l’animal circule ou dort, tissus compris, sans oublier la cave quand il y descend.' },
        { t: 'Une certification', x: 'Nos techniciens détiennent le Certibiocide et laissent une fiche de consignes pour les enfants et les animaux.' },
        { t: 'De la discrétion', x: 'Une voiture sans logo si vous préférez que le voisinage l’ignore, aux Hautes-Noues comme au Bois de Gaumont.' },
        { t: 'Des papiers en règle', x: 'Douze mois de garantie, un retour si nécessaire, un justificatif pour votre bailleur ou votre syndic.' },
      ],
    },
    attente: {
      titre: 'Préparer votre logement de Villiers-sur-Marne avant le traitement anti-puces',
      faire: [
        'Un grand coup d’**aspirateur** jusque sous les lits et le long des plinthes, sac aussitôt sorti.',
        'Une machine à **60 °C** pour le linge de lit et le coussin de l’animal.',
        'Un créneau chez le **vétérinaire** calé sur notre date.',
        'Ramasser ce qui traîne au **sol** : jouets, chaussures, cartons.',
        'Prendre en photo l’**insecte**, les **piqûres** ou le panier.',
      ],
      eviter: [
        'Allumer une **bombe** fumigène achetée en grande surface.',
        'Inonder le carrelage à la **serpillière** juste avant.',
        'Le déménagement du panier dans une **autre pièce**.',
        'L’oubli du **traitement** de l’animal chez le vétérinaire.',
        'Le stockage des coussins suspects à la **cave** : les cocons y attendraient.',
      ],
      note: 'Ni chien ni chat, et des démangeaisons ? Un cliché d’abord : avant de parler traitement, nous voulons être certains qu’il s’agit de puces.',
    },
    tarifsIntro: 'Quatre paramètres fixent le coût d’un traitement anti-puces à Villiers-sur-Marne : les mètres carrés, les pièces où vit l’animal, la nature du revêtement et, pour un pavillon, la cave ou le vide sous plancher. Vous connaissez la somme avant de nous ouvrir.',
    garantie: {
      titre: 'Encore des puces après notre passage à Villiers-sur-Marne : la garantie',
      paras: [
        'Croiser une puce ou deux la semaine suivante fait partie du scénario : les cocons se vident sur une quinzaine, et l’université du Kentucky signale que des retardataires se montrent parfois plus longtemps. L’aspirateur reste votre allié.',
        'Si la situation n’a pas changé **un mois** après (4 semaines), un second traitement peut se justifier. La garantie court sur **douze mois** : nous revenons si besoin, en commençant par chercher le grain de sable, qu’il s’agisse d’un chien sans pipette, d’une souris en cave, d’un chat errant ou d’une chambre délaissée.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics, professionnels de Villiers-sur-Marne : quand plusieurs logements se grattent',
      intro: 'Une source logée dans une cave peut toucher plusieurs logements d’une même cage d’escalier. Rapport détaillé et attestation après chaque intervention.',
      items: [
        { t: 'Organismes HLM', x: 'Enquête au sous-sol et dans les locaux techniques, désinsectisation des communs et des appartements atteints, dératisation au besoin.' },
        { t: 'Copropriétés', x: 'Désinsectisation des espaces partagés et des lots signalés ; rapport présentable en assemblée ou au conseil syndical.' },
        { t: 'Investisseurs locatifs', x: 'Intervention entre deux baux, quand le sortant vivait avec un chien ou un chat, justificatif à verser au dossier.' },
        { t: 'Toilettage, pension, clinique', x: 'Contrat de suivi des sols et textiles, à un rythme défini ensemble, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Villiers-sur-Marne : rester sans puces une fois le traitement terminé',
      items: [
        { t: 'L’antiparasitaire', x: 'Renouvelé au rythme fixé par le vétérinaire, surtout si le chien se promène au bois.' },
        { t: 'L’aspirateur du samedi', x: 'Chaque semaine, planchers, plinthes et sofa : une partie des œufs disparaît à chaque séance.' },
        { t: 'Le panier', x: 'Une machine à 60 °C par mois pour la couverture et le coussin.' },
        { t: 'Le jardin', x: 'Coins d’ombre dégagés, tas de bois rangés : moins d’humidité pour les jeunes puces.' },
        { t: 'Les fissures et le sous-sol', x: 'Rebouchez les fentes au ras du sol et signalez toute trace de souris : elles peuvent rapporter des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Villiers-sur-Marne (94350) : une société de désinsectisation joignable 7j/7',
      paras: [
        'Nourrisson criblé de piqûres, remise des clés compromise, aïeul qui ne ferme plus l’œil : nous classons ces cas en **urgences**, traitées avant les autres, tard le soir et le dimanche compris.',
        'Écrivez-nous sur WhatsApp, photo à l’appui, ou composez le **07 68 07 72 19** : tarif et heure de passage vous sont donnés tout de suite. Notre **exterminateur de puces** quitte Saint-Maurice, pulvérisateur et vapeur dans le coffre, et règle le logement entier en un déplacement.',
      ],
    },
    mairieNote: 'Souris ou chat errant installés dans les communs, et puces qui en découlent : la première lettre va au **bailleur** ou au **syndic**. Sans réaction et si l’immeuble devient insalubre, la mairie de Villiers-sur-Marne peut être saisie.',
  },
}

export default fiche
