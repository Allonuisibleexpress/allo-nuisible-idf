// Puces à Vitry-sur-Seine : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/vitry-sur-seine.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94081', 'Vitry-sur-Seine')
const WIKI_V = wiki('Vitry-sur-Seine', 'superficie et population, plateau et Seine, onze quartiers, logement en 2018, HLM, espaces verts, tram T9')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Pavillon de meulière au Port-à-l’Anglais, appartement d’une cité, deux-pièces récent le long du tram T9, maison jumelle au Moulin-Vert : à Vitry-sur-Seine, les puces n’entrent pas partout par la même porte. Nous cherchons d’abord par où elles sont arrivées, puis nous traitons le logement entier, sols, plinthes et textiles.',
  societe: {
    titre: 'Puces à Vitry-sur-Seine (94400) : une société de désinsectisation qui traite le sol avant de penser au pelage',
    paras: [
      'Première commune du Val-de-Marne par le nombre d’habitants comme par la superficie, d’après Wikipédia, Vitry réunit **93 963 Vitriots** sur **11,66 km²** (Insee). Entre le plateau de Longboyau et la **Seine**, son paysage passe sans transition des cités aux maisons de meulière, d’une cité-jardin à des immeubles tout juste livrés. Chaque type de logement a ses cachettes, et donc son plan de traitement.',
      'Une règle vaut pourtant partout : sur un chien ou un chat infesté, on ne voit qu’environ **5 %** des puces de la maison. Le reste, près de **95 %**, attend sous forme d’œufs, de larves ou de cocons dans la moquette, les rainures du plancher, le canapé et le panier (Wikipédia, puce du chat). Notre **société de désinsectisation** s’attaque à ce stock caché, pendant que le vétérinaire soigne l’animal.',
      'Nos techniciens **Certibiocide** rejoignent Vitry depuis **Saint-Maurice**, à quelque 5 km à vol d’oiseau, sept jours sur sept, y compris en soirée. Ici, nous nous occupons aussi des rongeurs qui introduisent des puces par les caves ([souris à Vitry-sur-Seine](/souris/vitry-sur-seine), [dératisation à Vitry-sur-Seine](/deratisation/vitry-sur-seine)) ainsi que des [punaises de lit à Vitry-sur-Seine](/punaises-de-lit/vitry-sur-seine), qu’on soupçonne parfois à la place des puces.',
    ],
  },
  chiffres: [
    { valeur: '8 059 hab/km²', texte: 'à Vitry-sur-Seine (93 963 habitants pour 11,66 km²) : des logements rapprochés, où chiens et chats vivent l’hiver sur des sols chauffés qui conviennent aux larves.', source: GEO },
    { valeur: '18,8 %', texte: 'des logements vitriots étaient des maisons individuelles en 2018, selon Wikipédia : jardins, terrasses et abris où dorment les chats du voisinage viennent s’ajouter aux appartements.', source: WIKI_V },
    { valeur: '25 œufs', texte: 'chaque jour, et jusqu’à 2 000 sur toute une vie : c’est la ponte d’une seule femelle de puce du chat, de quoi garnir en quelques semaines chaque pièce où va l’animal.', source: WIKI_FELIS },
    { valeur: '5 %', texte: 'seulement d’une colonie de puces se trouve au stade adulte ; la moitié est faite d’œufs, un gros tiers de larves, un dixième de cocons.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Vitry-sur-Seine : cinq secteurs, du bord de Seine au haut du plateau',
    intro: 'La ville compte **onze quartiers**, parmi lesquels le **Port-à-l’Anglais**, le **Plateau**, le **Centre-ville**, le **Moulin-Vert**, **Vitry Sud-Ardoines**, le **Fort** et **Coteau-Malassis**. L’insecte est partout le même ; seul change le chemin qu’il emprunte : un jardin, une cave commune, un logement qui vient de changer de locataire. Voici ce que nous contrôlons selon le secteur.',
    zones: [
      {
        nom: 'Le Port-à-l’Anglais, ses pavillons et la Seine',
        texte: 'Près du **pont suspendu** et du **barrage éclusé** terminé en 1864, ce quartier riverain compte des **pavillons**, dont certains en **pierre meulière**, avec garage et jardin. Les berges et les talus du quai hébergent des rongeurs, et selon le NPIC, rongeurs et animaux sauvages sont capables de laisser des puces aux abords des habitations. Au jardin, l’herbe en plein soleil leur réussit mal, la lumière desséchant les jeunes stades ; le dessous d’une terrasse, une haie touffue ou une niche ombragée leur réussissent bien.',
        photo: photoVille('vitry-sur-seine', 'maison-meuliere-port-a-l-anglais.jpg', 'Maison en pierre meulière aux volets verts, derrière une grille, rue Pierre-Sémard au Port-à-l’Anglais', 'Une **maison en meulière rue Pierre-Sémard** : derrière la grille, c’est le coin d’ombre du jardin, plus que la pelouse, qui retient les puces.', 'ArbennGallica', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_en_meuli%C3%A8re_au_5,_rue_Pierre_S%C3%A9mard_au_Port-%C3%A0-l%27Anglais_(Vitry-sur-Seine).jpg'),
      },
      {
        nom: 'Les cités et les grandes résidences : caves, vide-ordures, locaux communs',
        texte: 'Le parc HLM dépasse **40 %** des logements de Vitry, note Wikipédia, et près de six logements sur dix sortent des chantiers de **1949 à 1974**. Caves, colonnes de vide-ordures et locaux à poubelles y sont partagés ; souris et rats s’y installent, puces comprises. Un locataire du rez-de-chaussée ou du premier, piqué aux chevilles sans chien ni chat, nous fait descendre au sous-sol avant toute chose. Son appartement se traite, mais l’origine se règle avec le bailleur, au besoin par une intervention contre les [souris à Vitry-sur-Seine](/souris/vitry-sur-seine).',
        photo: photoVille('vitry-sur-seine', 'habitations-bon-marche.jpg', 'Façades de brique d’un ensemble de logements sociaux anciens à Vitry-sur-Seine', 'Des **habitations à bon marché**, dans un ensemble ancien : là où les caves sont communes, des piqûres sans animal font penser aux rongeurs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Habitations_Bon_March%C3%A9_D%C3%A9sir%C3%A9_Granet_-_Vitry-sur-Seine_(FR94)_-_2021-03-11_-_3.jpg'),
      },
      {
        nom: 'Le Plateau et le parc départemental des Lilas',
        texte: 'Sur le plateau, jadis creusé de **carrières**, dans une commune longtemps connue pour ses **pépinières** de lilas (Wikipédia), le **parc départemental des Lilas** offre aux chiens pelouses, noues et prairies d’herbes hautes. Le gazon ras sous le soleil garde peu de puces ; à l’inverse, les zones d’ombre humides, au pied des massifs ou sous les herbes folles, leur sont propices (NPIC), d’autant plus si des rongeurs ou des animaux sauvages y passent. Au retour, paillasson et panier recueillent les œufs.',
        photo: photoVille('vitry-sur-seine', 'parc-des-lilas-prairie.jpg', 'Herbes folles et jeunes arbres plantés dans le parc départemental des Lilas à Vitry', 'Une **prairie du parc des Lilas** : à l’ombre des herbes folles, les jeunes puces se dessèchent moins vite qu’au soleil.', 'albanG', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Parc_des_Lilas_-_panoramio.jpg'),
      },
      {
        nom: 'Le centre-ville, le tram T9 et les immeubles récents',
        texte: 'Près de la mairie et du **MAC VAL**, voué à l’art contemporain, le **tram T9** circule depuis avril 2021 sur le tracé de la départementale 5. Wikipédia relève que les nouveaux logements se concentrent le long de la **D5** et sur l’axe qui mène du centre-ville à la gare RER. Un appartement livré neuf n’héberge aucune puce, mais il en accueille dès qu’arrive un animal porteur, un tapis ou un fauteuil de seconde main.',
        photo: photoVille('vitry-sur-seine', 'mac-val.jpg', 'Le bâtiment blanc du MAC VAL, consacré à l’art contemporain, dans le cœur de Vitry', 'Le **MAC VAL**, au centre : dans les immeubles neufs alentour, les puces n’existent pas tant qu’un animal ou un meuble chiné ne les a pas apportées.', 'Didier B (Sam67fr)', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Vitry_-_Musee_d%27art_contemporain_00.jpg'),
      },
      {
        nom: 'La cité-jardin du Moulin-Vert et ses maisons jumelles',
        texte: 'Au **Moulin-Vert**, la cité-jardin aligne des **maisons jumelles** coiffées de tuiles, séparées par des haies et de petits jardins. Les chats sautent d’une parcelle à la suivante ; un abri à outils, une marche de perron ou une pile de bûches leur sert de lit. Leurs œufs y deviennent larves puis cocons, en attendant le prochain animal qui passera. Quand le chat d’un voisin est en cause, une discussion avec son maître évite de revenir.',
        photo: photoVille('vitry-sur-seine', 'cite-jardin-moulin-vert.jpg', 'Deux maisons jumelles à toit de tuiles et haie couverte de lierre au Moulin-Vert, à Vitry', 'La **rue des Jardins**, au Moulin-Vert : haies et jardinets entre les maisons jumelles servent de passage et de dortoir aux chats.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Rue_Jardins_Cit%C3%A9_Moulin_Vert_-_Vitry-sur-Seine_(FR94)_-_2021-03-12_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Vitry-sur-Seine : œuf, larve, cocon, adulte, les reconnaître en images',
    intro: 'Ces photos aident à reconnaître chaque stade. Un doute ? Un cliché sur WhatsApp, et nous identifions l’insecte gratuitement.',
    items: [
      {
        nom: 'L’adulte : 1 à 3 mm, sans ailes, bon sauteur',
        texte: 'Brun sombre, le corps **aplati de profil** pour filer entre les poils, sans ailes mais doté de pattes arrière puissantes, l’adulte bondit de **18 cm** vers le haut et de **33 cm** vers l’avant. Que l’hôte soit un chien ou un chat, la **puce du chat** représente plus de **90 %** des puces relevées sur l’animal.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : la même espèce sur le chien d’une maison du bord de Seine et sur le chat d’un immeuble du centre.' },
      },
      {
        nom: 'La larve : sans pattes, loin de la lumière',
        texte: 'Couleur crème, étirée, **privée de pattes**, la larve ne grimpe pas sur l’animal. Elle se faufile dans les fibres du tapis, sous les coussins, au fond du panier, dans les interstices du parquet, et forme **35 %** de la colonie. L’aspirateur en vient mal à bout : il capte autour de **90 % des œufs** d’une moquette mais **15 à 27 % des larves** seulement. C’est elle que vise le produit déposé au sol.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un logement vitriot, elle reste au ras du sol, dans les fibres et les fentes, jamais sur l’animal.' },
      },
      {
        nom: 'Les cocons : contre les plinthes et dans les angles',
        texte: 'Avant de devenir adulte, la larve s’enferme dans un **cocon** que personne ne remarque, au bas d’une plinthe, sous un meuble, au fond d’un angle. Au frais, la puce formée peut y patienter **jusqu’à un an** (université de Californie) ; dans un logement vacant, sa sortie peut être retardée jusqu’au retour d’occupants (université du Kentucky). D’où ces adultes qui surgissent encore une **quinzaine de jours** après un traitement avec régulateur de croissance : ils étaient déjà prêts lors de notre passage.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** au bas d’une plinthe : dans un appartement de Vitry inoccupé quelques mois, ils attendent le retour des habitants.' },
      },
      {
        nom: 'Les piqûres : chevilles et mollets d’abord',
        texte: 'Des boutons rouges qui grattent, réunis aux chevilles et sur les mollets : la portée du saut suffit à l’expliquer. Les différences avec les marques de punaises de lit ou de moustiques sont expliquées dans [comment distinguer piqûres de puce, de punaise et de moustique](/blog/piqures-punaise-puce-ou-moustique-difference). Une piqûre qui s’infecte ou qui inquiète justifie de consulter un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** regroupées : à Vitry comme partout, chevilles et mollets sont touchés en premier.' },
      },
    ],
  },
  local: {
    titre: 'Vitry-sur-Seine au quotidien : locataires, jardins, caves et saisons',
    paras: [
      'Premier facteur, le statut d’occupation. Wikipédia indique que **36,5 %** des Vitriots possédaient leur logement en 2018 : les autres sont locataires, en HLM ou dans le privé, et les déménagements s’enchaînent dans les immeubles. Celui qui s’en va avec son chat peut abandonner des cocons dans la moquette ou les rainures du sol, et dans un logement inoccupé, explique l’université du Kentucky, les adultes peuvent rester enfermés jusqu’à l’arrivée de quelqu’un. Les nouveaux venus en font les frais dès leurs premières nuits.',
      'Deuxième facteur, la verdure. Un quart de la superficie communale est en espaces verts selon Wikipédia, jardins privés inclus, et près d’un logement sur cinq est une maison : les chats du voisinage ne manquent pas de lits, du dessous de terrasse à la cabane à outils. Les puces y attendent à l’ombre et dans l’humidité, puisque le soleil dessèche les jeunes stades (NPIC).',
      'Troisième facteur, les rongeurs. Caves, locaux à déchets et fonds de jardin en hébergent parfois, et une souris ou un rat transporte ses puces, qui peuvent gagner les logements bas (NPIC). Faute d’animal chez vous, des piqûres au rez-de-chaussée nous mènent au sous-sol ; si des traces apparaissent, nous proposons une [dératisation à Vitry-sur-Seine](/deratisation/vitry-sur-seine) des parties communes. Meuble chiné, visite d’un chien, ancien occupant : les autres hypothèses figurent dans [des puces à la maison sans animal](/blog/puces-maison-sans-animal).',
      'Dernier facteur, les saisons. Selon la chaleur et l’humidité, un cycle complet prend **12 à 174 jours**. Mais un logement chauffé d’octobre à avril garde des sols tièdes, et rien ne s’interrompt : une infestation repérée en novembre sera toujours là au printemps. Les congés tendent un autre piège, celui de l’appartement clos en août dont les cocons s’ouvrent au retour des occupants ([les puces au retour de vacances](/blog/puces-retour-de-vacances-logement-vide)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Vitry-sur-Seine (94400) : ce qui se passe le jour de notre visite',
    etapes: [
      { t: 'Remonter la piste', x: 'Avant tout, un échange par téléphone ou WhatsApp : avez-vous un chien ou un chat ? Depuis quand vivez-vous ici ? Rentrez-vous de voyage ? Un meuble de seconde main est-il entré récemment ? La photo d’une puce ou de quelques boutons permet de confirmer et d’annoncer le prix : **120 € TTC** minimum pour un appartement, montant sur devis pour un pavillon, une maison ou un local ([grille des tarifs anti-puces](/tarifs/puces)).' },
      { t: 'Faire le tour des cachettes', x: 'Le technicien démarre au couchage de l’animal, puis suit ses trajets : canapé, fauteuils, tapis, chambres, interstices du plancher, plinthes, dessous des meubles. En pavillon, il visite aussi le sous-sol, le garage et, s’ils sont accessibles, les combles ; en résidence, il guette près des caves les traces de rongeurs.' },
      { t: 'Appliquer le produit et la vapeur', x: 'Nous pulvérisons au sol, le long des murs et sur les tissus un **insecticide réservé aux professionnels, doté d’un régulateur de croissance** : les adultes meurent, œufs et larves cessent de se développer. La **vapeur sèche** prend le relais sur canapé, coussins et panier. Nous ne soignons pas l’animal, c’est le rôle de votre vétérinaire ; nous plaçons seulement notre visite au plus près de sa consultation.' },
      { t: 'Tenir les deux semaines qui suivent', x: 'Une quinzaine de jours durant, de nouveaux adultes quittent leurs cocons. Un coup d’aspirateur quotidien, ou un jour sur deux, avec le sac jeté hors du logement et pas de lavage des sols à grande eau. Toujours des puces **passé un mois** ? Un nouveau traitement peut alors s’imposer, et nous revenons **si besoin**, couverts par la **garantie 1 an**. Une attestation est fournie pour le propriétaire ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Vitry-sur-Seine (94400) : cinq cas vitriots',
    cas: [
      { t: 'Le pavillon du bord de Seine et le chien du jardin', x: 'Le chien vit dehors la journée, entre pelouse et terrasse, et son antiparasitaire a été oublié. Un mois plus tard, toute la famille se gratte les mollets. Le vétérinaire reprend les soins ; nous traitons la maison, entrée, canapé et pièce où il dort en tête.' },
      { t: 'L’emménagement dans un logement social', x: 'Tout juste installé, sans animal, le nouveau locataire se réveille piqué dès la première semaine. Son prédécesseur vivait avec un chat ; les cocons dormaient dans les joints du sol. Sols et tissus traités, attestation remise : le document part chez le bailleur, tenu de livrer un logement sans parasites.' },
      { t: 'Le chat d’intérieur d’un immeuble du centre', x: 'Jamais dehors, et pourtant couvert de puces. Trois pistes à vérifier : un fauteuil de brocante, des souris en cave, le locataire précédent. Le chat part chez le vétérinaire ; nous traitons l’appartement aussitôt, arbre à chat, panier et dessous de lit compris, afin que le sol ne le réinfeste pas.' },
      { t: 'Le rez-de-chaussée sans animal', x: 'Aucun animal, mais des boutons aux chevilles dans un logement de plain-pied sur cour. Dans un immeuble à caves et vide-ordures, nous recherchons un rongeur ou un chat errant en sous-sol. L’appartement est traité, nos observations sont transmises au bailleur ou au syndic, et une action contre les rongeurs suit si elle se justifie.' },
      { t: 'La maison jumelle de la cité-jardin', x: 'Au Moulin-Vert, un matou du voisinage a élu domicile sous votre cabane de jardin, et votre propre chat, dont la pipette a expiré, revient chargé de puces. Nous traitons la maison, repérons avec vous les recoins d’ombre à dégager et suggérons d’en toucher un mot au maître du visiteur : sinon, la cabane restera un réservoir.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Vitry-sur-Seine : bailleur, locataire ou syndic, qui règle la facture ?',
    paras: [
      'Avec plus de 40 % de logements HLM (Wikipédia), le sujet touche bien des Vitriots. Selon l’article 6 de la loi du 6 juillet 1989, un logement loué doit être remis **sans infestation d’espèces nuisibles ni de parasites**, et service-public.fr rattache l’absence d’animaux nuisibles à la décence du logement. Des piqûres qui débutent juste après l’entrée dans les lieux font donc, en principe, peser le traitement sur le **propriétaire** : prévenez-le par écrit, avec vos clichés et la date de remise des clés.',
      'Des puces venues avec votre propre animal en cours de bail restent, en règle générale, à votre charge. Tout bascule si l’origine se situe dans les espaces communs : rongeurs en cave, chat réfugié dans un local ou sous un escalier. Le **bailleur** ou le **syndic** doit alors faire intervenir sur ces parties, dont la désinsectisation compte parmi les **charges récupérables** sur les locataires.',
      'En copropriété, le propriétaire occupant peut réclamer au syndic une action sur les caves si la source s’y cache. Notre attestation détaille les pièces traitées et l’origine supposée ([location, copropriété : qui paie contre les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'À Vitry-sur-Seine, combien faut-il prévoir pour traiter un appartement contre les puces ?', a: 'Un appartement se traite à partir de **120 € TTC**, devis offert et remis avant le déplacement. Pour une maison avec jardin, un pavillon sur plusieurs niveaux, un local ou une infestation très étendue, le montant se fixe sur devis ([tarifs puces](/tarifs/puces)).' },
    { q: 'Un samedi ou un soir de semaine, venez-vous en urgence à Vitry ?', a: 'Oui, nous sommes joignables tous les jours, en soirée comme le week-end, et nous partons de Saint-Maurice. Bébé couvert de boutons, parent âgé épuisé, clés à rendre ou à recevoir le lendemain : signalez-le en appelant, le créneau en tiendra compte.' },
    { q: 'J’habite un pavillon au Port-à-l’Anglais, près de la Seine : les puces viennent-elles du fleuve ?', a: 'Pas de l’eau elle-même : les berges hébergent des rongeurs, et le NPIC indique que rongeurs et animaux sauvages peuvent amener des puces jusqu’aux jardins, tout comme les chats du quartier.' },
    { q: 'Je viens d’obtenir un logement social à Vitry et je suis piqué dès la première semaine : que faire ?', a: 'Si vous n’avez pas d’animal, l’ancien occupant est le premier suspect : dans un logement inoccupé, les puces peuvent rester au cocon jusqu’à l’arrivée des suivants (université du Kentucky). Photographiez les boutons, gardez la date d’entrée et adressez un courrier au bailleur, qui doit organiser le traitement.' },
    { q: 'Ma résidence a des caves et un vide-ordures : peuvent-ils amener des puces chez moi ?', a: 'Par l’intermédiaire des rongeurs qui s’y installent, oui : ce sont eux qui portent les puces, et les logements proches du sous-sol sont touchés d’abord. Écrivez au bailleur ou au syndic ; si des souris sont confirmées, les parties communes doivent être traitées ([souris à Vitry-sur-Seine](/souris/vitry-sur-seine)).' },
    { q: 'Je promène mon chien au parc des Lilas : risque-t-il d’y attraper des puces ?', a: 'Le risque se situe dans les zones d’ombre humides et là où d’autres animaux passent ; le gazon ensoleillé leur est hostile, la lumière desséchant les jeunes puces (NPIC). Un antiparasitaire prescrit par le vétérinaire et renouvelé sans retard protège votre chien, et votre logement avec lui.' },
    { q: 'Nous habitons la cité-jardin du Moulin-Vert : le chat des voisins peut-il nous apporter des puces ?', a: 'S’il dort dans votre jardin, sous une marche ou dans un abri, oui : il y laisse des œufs, qui deviennent larves puis cocons, et votre animal les rapporte à l’intérieur.' },
    { q: 'Mon appartement neuf, près du tram T9, peut-il vraiment avoir des puces ?', a: 'À la livraison, non. Mais il suffit d’un animal porteur, d’un tapis ou d’un fauteuil d’occasion, ou d’un chien en visite pour en introduire. Stratifié et carrelage laissent peu d’interstices, mais un tapis, un canapé et le pied des plinthes suffisent à des larves.' },
    { q: 'Ma maison en meulière a un sous-sol et un garage : faut-il les traiter aussi ?', a: 'Oui dès que l’animal y vit ou que nous y trouvons des signes de rongeurs : sous-sol où dort le chien, garage où le chat a sa litière, buanderie avec un vieux tapis.' },
    { q: 'Près de la gare des Ardoines et de ses entrepôts, d’où peuvent venir des puces sans animal ?', a: 'D’animaux porteurs qui vivent près du logement : rongeurs des locaux à déchets, chats errants des cours et des quais. Si vous êtes piqué sans chien ni chat, nous inspectons le logement puis ses abords et vous orientons vers une [dératisation à Vitry-sur-Seine](/deratisation/vitry-sur-seine) si des rongeurs sont en cause.' },
    { q: 'Notre logement vitriot est resté fermé tout l’été : pourquoi sommes-nous piqués au retour ?', a: 'Parce qu’au frais, une puce formée peut attendre près d’un an dans son cocon (université de Californie) avant d’en sortir, au retour des habitants. Aspirez chaque pièce dès votre arrivée, sortez le sac du logement, et appelez-nous si les boutons continuent ([le cycle de vie de la puce](/blog/cycle-de-vie-puce)).' },
    { q: 'Le chien doit-il être soigné par le vétérinaire en même temps que le logement est traité ?', a: 'Idéalement, oui, à un jour ou deux près. Soigné seul, l’animal reprend des puces au sol ; traité seul, le logement voit revenir des adultes transportés par l’animal.' },
    { q: 'Combien de temps faut-il quitter l’appartement après le traitement ?', a: 'Jusqu’à ce que les sols soient secs : l’heure du retour vous est indiquée par le technicien selon le produit. Sortez l’animal, couvrez l’aquarium pompe arrêtée, et gardez les enfants hors du sol jusqu’au séchage.' },
    { q: 'Pourquoi voit-on encore quelques puces une semaine après votre passage ?', a: 'Des adultes sortent de leurs cocons pendant à peu près quinze jours après un traitement avec régulateur de croissance (université de Californie). L’université du Kentucky estime normal d’en voir encore quelques-unes durant plusieurs semaines ; passé un mois, un nouveau traitement peut se justifier.' },
    { q: 'Les puces de mon chat peuvent-elles donner des vers à mes enfants ?', a: 'C’est possible, mais rare chez l’enfant : le ténia **Dipylidium caninum** se contracte en avalant une puce, ce qui arrive d’abord à l’animal pendant sa toilette. En cas de doute, voyez le vétérinaire pour l’animal, un médecin ou un pharmacien pour l’enfant.' },
    { q: 'Un fumigène acheté en magasin peut-il suffire contre les puces ?', a: 'L’université du Kentucky le déconseille. Larves et cocons s’abritent dans les fentes, les tissus et sous les meubles : c’est là qu’il faut agir, avec l’aspiration et les soins de l’animal.' },
    { q: 'Puces ou punaises de lit : comment faire la différence chez soi ?', a: 'Les puces sautent depuis le sol et piquent le bas des jambes, en général dans un foyer qui a un animal ; les punaises de lit vivent dans la literie et piquent pendant le sommeil. Une photo de l’insecte lève le doute, gratuitement ([punaises de lit à Vitry-sur-Seine](/punaises-de-lit/vitry-sur-seine)).' },
    { q: 'Que photographier pour recevoir un devis par WhatsApp ?', a: 'Une puce capturée si possible, deux ou trois boutons, le panier de l’animal et le revêtement de sol. Ajoutez la surface, l’étage, votre quartier et la présence ou non d’un animal. Réponse et devis sans frais, ou appel au **07 68 07 72 19**.' },
    { q: 'Intervenez-vous dans les communes qui touchent Vitry-sur-Seine ?', a: 'Oui, dans toutes celles qui la bordent : [Ivry-sur-Seine](/puces/ivry-sur-seine) au nord, [Alfortville](/puces/alfortville) à l’est, sur l’autre rive, [Choisy-le-Roi](/puces/choisy-le-roi) et [Thiais](/puces/thiais) au sud, [Villejuif](/puces/villejuif) et [Chevilly-Larue](/puces/chevilly-larue) à l’ouest, et plus largement dans tout le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Votre exterminateur peut-il passer inaperçu dans une résidence ?', a: 'Oui. Sur simple demande, notre **exterminateur** se gare avec un véhicule banalisé, sans logo. Vous seul recevez l’attestation, libre à vous de la transmettre ensuite au bailleur ou au syndic.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_V,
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
      titre: 'Se débarrasser des puces à Vitry-sur-Seine (94400) : le résumé en 7 lignes',
      points: [
        '**Combien ?** 120 € TTC minimum pour un appartement ; pavillon, maison ou local sur devis gratuit ([nos prix](/tarifs/puces)).',
        '**Où sont-elles ?** Près de 95 % des puces d’un foyer vivent au sol, dans les tissus et le panier, très peu sur l’animal.',
        '**D’où viennent-elles à Vitry ?** Jardins des pavillons, caves des résidences, ancien locataire, logement resté clos en été.',
        '**Comment ?** Sols, plinthes et tissus traités avec un insecticide à régulateur de croissance, vapeur sèche sur les textiles.',
        '**Et l’animal ?** Le vétérinaire le soigne ; notre visite s’aligne sur son rendez-vous.',
        '**Ensuite ?** Aspirateur quotidien quinze jours durant ; second passage si besoin, garantie d’un an.',
        '**Urgence ?** Tous les jours, soir et week-end, depuis Saint-Maurice ; voiture banalisée si vous le souhaitez.',
      ],
    },
    barometre: 'Hauteur du saut, nombre d’œufs, durée du cycle, part des puces cachées au sol : chaque donnée chiffrée renvoie à une source publique, listée en bas de page. Pour aller plus loin : [les puces, le guide complet](/blog/puces-tout-savoir) et notre page [traitement contre les puces en Île-de-France](/services/puces).',
    interventionNote: 'Encore un doute sur l’insecte ? Répondez à quelques questions avec l’outil [identifier un nuisible](/identifier-nuisible). Et pour comprendre ce que vise chaque produit, de l’œuf à l’adulte, voyez [les étapes de la vie d’une puce](/blog/cycle-de-vie-puce).',
    methodes: {
      titre: 'Élimination des puces à Vitry-sur-Seine : quatre outils, et un à oublier',
      intro: 'L’œuf tombe sur le tapis, la larve gagne les joints, le cocon se colle à la plinthe, l’adulte saute sur l’animal : à chaque stade sa parade. Voici comment nous les associons.',
      items: [
        { t: 'Le produit à régulateur de croissance', x: 'Notre technicien Certibiocide le pulvérise au sol, au pied des murs et sur les tissus ; il tue les adultes et empêche œufs et larves d’atteindre le stade suivant.' },
        { t: 'La vapeur sèche', x: 'Brûlante et quasi sèche, elle passe sur le canapé, les coussins et le matelas du chien ou du chat : un appoint sans produit pour ce qui ne va pas en machine.' },
        { t: 'L’aspirateur', x: 'Il ramasse à peu près neuf œufs sur dix dans une moquette, mais seulement 15 à 27 % des larves. Avant notre venue puis pendant deux semaines, il est indispensable, sans jamais suffire seul.' },
        { t: 'Le lave-linge à 60 °C', x: 'Panier, plaids, housses et draps y passent avant notre arrivée ; ce qui ne supporte pas le lavage reçoit la vapeur.' },
        { t: 'Les fumigènes du commerce, à oublier', x: 'L’université du Kentucky les juge inadaptés aux puces ; nous visons plutôt directement les refuges des larves et des cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier vos puces à notre société de désinsectisation à Vitry-sur-Seine',
      items: [
        { t: 'Un montant connu d’avance', x: '120 € TTC minimum pour un appartement ; pour le reste, devis gratuit sur photo, avant toute visite.' },
        { t: 'Une enquête sur l’origine', x: 'Animal, ancien locataire, caves, jardin, meuble chiné : nous cherchons la cause avant de sortir le pulvérisateur.' },
        { t: 'Toutes les pièces concernées', x: 'Partout où passe l’animal, couchage et tissus compris, pas uniquement la chambre où vous êtes piqué.' },
        { t: 'Certibiocide', x: 'Des produits réservés aux professionnels, maniés par des techniciens certifiés, et des consignes nettes pour enfants et animaux.' },
        { t: 'Pas de publicité dans la résidence', x: 'Véhicule banalisé sur demande, pour que vos voisins ignorent la raison de notre visite.' },
        { t: 'Un engagement écrit', x: 'Garantie 1 an, retour si besoin, et attestation pour le bailleur ou le syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Vitry-sur-Seine : préparer votre logement',
      faire: [
        'Passer l’**aspirateur** sur les sols, les plinthes, le canapé et sous les lits, puis sortir le **sac noué** du logement.',
        'Laver à **60 °C** tout ce que l’animal utilise : panier, plaids, housses, et vos draps.',
        'Caler une consultation chez le **vétérinaire** autour de la date de notre passage.',
        'Dégager le **sol** de ce qui y traîne : jouets, chaussures, sacs, cartons.',
        'Prendre en **photo** une puce, quelques boutons ou le couchage.',
      ],
      eviter: [
        'Les **aérosols** et **fumigènes** de grande surface.',
        'Laver les sols à la **serpillière** mouillée la veille de notre venue.',
        'Installer le panier de l’animal dans une **nouvelle pièce**.',
        'Négliger les **soins de l’animal** en comptant sur le seul traitement de la maison.',
        'Entreposer les tissus infestés au **garage** ou en **cave**, où les puces attendront.',
      ],
      note: 'Piqué alors qu’aucun animal ne vit chez vous ? Parcourez d’abord [des puces à la maison sans animal](/blog/puces-maison-sans-animal), puis envoyez-nous une photo.',
    },
    tarifsIntro: 'À Vitry-sur-Seine, trois éléments fixent le prix d’un traitement anti-puces : la surface, les pièces où séjourne l’animal et le type de revêtement (parquet ancien, moquette, carrelage). Il vous est communiqué avant tout déplacement, sur photo ou au téléphone.',
    garantie: {
      titre: 'Encore des puces après notre traitement à Vitry-sur-Seine ? Ce que prévoit la garantie',
      paras: [
        'Apercevoir une puce de temps à autre pendant les semaines suivantes est attendu : l’université du Kentucky précise qu’il peut en subsister quelques-unes plusieurs semaines, pendant que s’ouvrent les derniers cocons.',
        'Si l’infestation persiste **au-delà d’un mois**, un nouveau traitement peut se justifier. Pendant **douze mois**, nous revenons constater, cherchons ce qui entretient l’infestation (animal non soigné, rongeurs en cave, chat d’un voisin, pièce oubliée) et traitons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et professionnels de Vitry-sur-Seine : traiter les puces à l’échelle d’un bâtiment',
      intro: 'Dans une ville où plus de 40 % des logements sont des HLM, une infestation se règle parfois à l’échelle de l’immeuble entier. Rapport écrit et attestation fournis.',
      items: [
        { t: 'Bailleurs sociaux et syndics', x: 'Caves, locaux à poubelles, vide-ordures : repérage des rongeurs ou des chats installés, traitement des espaces communs et des logements touchés, dératisation coordonnée au besoin.' },
        { t: 'Propriétaires et gestionnaires locatifs', x: 'Désinsectisation d’un logement quitté par un locataire et son animal, avant l’entrée du suivant, document écrit à l’appui.' },
        { t: 'Entrepôts et locaux d’activité', x: 'Autour des Ardoines, entrepôts et ateliers peuvent héberger rongeurs et chats errants, porteurs de puces : inspection et traitement sur devis, hors des heures de travail.' },
        { t: 'Toiletteurs, pensions, refuges', x: 'Passages programmés sur les sols et les tissus, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : tenir les puces à distance de votre logement vitriot',
      items: [
        { t: 'L’antiparasitaire', x: 'Choisi avec le vétérinaire et renouvelé sans retard, il protège l’animal et, avec lui, toute la maison.' },
        { t: 'L’aspiration', x: 'Une fois par semaine sur sols, plinthes et canapé, pour retirer les œufs avant qu’ils n’éclosent.' },
        { t: 'Le linge de l’animal', x: 'Panier et plaids en machine à 60 °C de façon régulière.' },
        { t: 'Le jardin', x: 'Éclaircissez les dessous de terrasse, les cabanes et les pieds de haie où dorment les chats du voisinage : la lumière ne réussit pas aux jeunes puces.' },
        { t: 'Les caves', x: 'Toute crotte de souris ou de rat mérite un signalement au bailleur ou au syndic : installée au sous-sol, une colonie finit par faire monter ses puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Vitry-sur-Seine (94400) : notre société de désinsectisation répond 7j/7',
      paras: [
        'Nourrisson criblé de boutons, parent âgé privé de sommeil, entrée dans les lieux compromise : nous considérons ces situations comme des **urgences** et leur donnons la priorité, le soir et le week-end compris.',
        'Un cliché envoyé sur WhatsApp ou un coup de téléphone au **07 68 07 72 19** suffit pour obtenir un tarif et une heure de passage. Pulvérisateur et appareil à vapeur dans le véhicule, notre **exterminateur de puces** quitte Saint-Maurice pour traiter l’ensemble du logement en une seule visite.',
      ],
    },
    mairieNote: 'À Vitry-sur-Seine, si les puces descendent de rongeurs ou de chats logés dans les sous-sols, les halls ou les locaux communs, adressez-vous en priorité au **bailleur** ou au **syndic**. Pour des rongeurs dans un parc ou un bâtiment public, la ville dispose d’un secteur Hygiène et Santé et de la plateforme Vitry Ma Rue.',
  },
}

export default fiche
