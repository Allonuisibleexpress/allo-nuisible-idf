// Puces à Sucy-en-Brie : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/sucy-en-brie.txt (extrait Wikipédia) et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94071', 'Sucy-en-Brie')
const WIKI = wiki('Sucy-en-Brie', 'relief, Bois Notre-Dame, Morbras, quartiers, espaces verts, logement, gare')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Pavillon des Bruyères cerné par le bois Notre-Dame, logement de la Fosse-Rouge ou de la Cité-Verte, maison du vieux bourg, sous-sol dans le bas de la ville : à Sucy-en-Brie, chaque infestation de puces a son point de départ, animal de la famille, chat errant, rongeur ou ancien occupant. Nous le localisons, puis le logement entier passe au traitement, sols et tissus compris.',
  societe: {
    titre: 'Société de désinsectisation à Sucy-en-Brie (94370) : traiter le logement, car l’animal ne porte qu’une puce sur vingt',
    paras: [
      'Le pelage de votre animal n’est qu’une vitrine : il ne loge que **5 %** des puces de la maison. Le gros de la population, **95 %**, se tient au sol : œufs dans les rainures, larves dans les tapis, cocons au fond de la corbeille ou sous les coussins. À Sucy-en-Brie, c’est ce stock invisible que vise notre **société de désinsectisation**, faute de quoi l’antiparasitaire de l’animal ne suffit pas.',
      'Posée au rebord du plateau de Brie, au-dessus de la vallée de la Marne, la commune rassemble **27 764 habitants** sur **10,39 km²** (Insee). Wikipédia lui attribue **35 %** d’espaces verts, dont une partie de la forêt domaniale du **Bois Notre-Dame**, et une répartition presque égale entre maisons (**51,5 %**) et appartements (**48,1 %**). Pavillons du Grand-Val et des Bruyères, cités de la Fosse-Rouge et de la Cité-Verte, maisons du bourg historique : les puces ne prennent pas les mêmes chemins d’un secteur à l’autre.',
      'Au départ de **Saint-Maurice**, nos équipes **Certibiocide** viennent à Sucy-en-Brie sept jours sur sept, en soirée si vous le demandez. Si l’enquête désigne un rongeur, la [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie) ou la lutte contre les [souris à Sucy-en-Brie](/souris/sucy-en-brie) vient compléter notre passage. Pour écarter une confusion avec les punaises, voyez aussi la page [punaises de lit à Sucy-en-Brie](/punaises-de-lit/sucy-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '2 672 hab/km²', texte: 'à Sucy-en-Brie (27 764 habitants sur 10,39 km²) : une densité modérée, faite de pavillons à jardin et de cités, où l’animal partage sa vie entre dedans et dehors.', source: GEO },
    { valeur: '35 %', texte: 'du territoire sucycien en espaces verts selon Wikipédia, forêt, parcs et vallons : de l’ombre et de l’humidité, là où les jeunes puces se plaisent, à l’inverse des pelouses exposées au soleil.', source: WIKI },
    { valeur: '90 %', texte: 'au moins des puces trouvées sur un chien ou un chat sont des puces du chat (Ctenocephalides felis) : le même adversaire, que votre compagnon aboie ou miaule.', source: WIKI_CATFLEA },
    { valeur: '4 semaines', texte: 'c’est la limite fixée par l’université du Kentucky : au-delà, des puces encore actives appellent un nouveau traitement ; en deçà, quelques survivantes font partie du processus.', source: KENTUCKY_602 },
  ],
  quartiers: {
    titre: 'Puces à Sucy-en-Brie : forêt, vallon, cités, bourg, cinq visages de la ville',
    intro: 'Plateau boisé à l’est, coteau tourné vers la Marne, vallée du Morbras au nord, anciens marais au pied de la pente : le relief de Sucy-en-Brie dessine des quartiers très différents (Wikipédia). À l’adresse, nous préférons le type de logement comme indice ; chaque secteur garde néanmoins ses points sensibles.',
    zones: [
      {
        nom: 'Trois quartiers locatifs autour du Rond d’or',
        texte: 'Autour du **Rond d’or**, pôle commercial et associatif, les quartiers prioritaires de la **Fosse-Rouge**, de la **Cité-Verte** et des **Monrois** réunissent surtout des logements locatifs, sociaux pour une forte part (Wikipédia). Caves, locaux communs, appartements qui changent de locataire : c’est là que se croisent les deux sources de puces sans animal, le cocon laissé par un ancien occupant et le rongeur installé au sous-sol. Quand plusieurs foyers d’une même cage d’escalier se plaignent de piqûres, la piste commune passe avant le traitement d’un appartement isolé.',
        photo: photoVille('sucy-en-brie', 'cite-de-la-fosse-rouge.jpg', 'Immeubles de la cité de la Fosse-Rouge le long de l’allée Rubens, à Sucy-en-Brie', 'L’**allée Rubens**, à la cité de la Fosse-Rouge : en habitat collectif, des piqûres dans plusieurs logements orientent vers une source commune en cave.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Rubens_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Le Grand-Val, ses pavillons et son lac',
        texte: 'Situé dans la vallée du Morbras, le **Grand-Val** est un quartier surtout pavillonnaire, et le **lac du Grand-Val** appartient au chapelet d’espaces verts qui relie le bois Notre-Dame à la Marne (Wikipédia). Jardins, haies, berges ombragées : au bord de l’eau, les recoins frais et humides conviennent aux jeunes puces bien davantage que les pelouses en plein soleil (NPIC). Un chat du voisinage qui se couche sous une terrasse y laisse des œufs ; l’animal de la famille les rapporte ensuite dans sa corbeille.',
        photo: photoVille('sucy-en-brie', 'bernaches-lac-du-grand-val.jpg', 'Deux bernaches nageant sur le lac du Grand-Val à Sucy-en-Brie', 'Des **bernaches sur le lac du Grand-Val** : autour des berges ombragées, l’humidité convient aux jeunes puces que déposent les chats de passage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bernaches_Canada_Lac_Grand_Val_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Les Bruyères et la lisière du bois Notre-Dame',
        texte: 'Le quartier des **Bruyères** est situé dans le **bois de Notre-Dame**, forêt domaniale classée ZNIEFF de type 2 ; l’habitat y est pavillonnaire (Wikipédia). Allées forestières, sentiers, chemins de lisière : la promenade du chien traverse des sous-bois où vivent des animaux sauvages, qui peuvent porter des puces (NPIC). De retour à la maison, l’animal dépose ses passagers dans son couchage, et le cycle démarre. Un antiparasitaire donné sans interruption reste la première barrière.',
        photo: photoVille('sucy-en-brie', 'chemin-du-parc-aux-boeufs.jpg', 'Le chemin du Parc-aux-Bœufs sous les arbres en lisière de forêt à Sucy-en-Brie', 'Le **chemin du Parc-aux-Bœufs**, en lisière de forêt : sous les arbres, un chien en promenade peut croiser des puces laissées par la faune sauvage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Parc_B%C5%93ufs_-_Sucy-en-Brie_(FR94)_-_2022-05-02_-_2.jpg'),
      },
      {
        nom: 'Le centre-ville, bourg historique',
        texte: 'Le centre de Sucy correspond au **bourg historique**, avec ses vieilles rues, ses commerces de proximité et ses équipements culturels ; une charte de 811 mentionne déjà, à Sucy, une **église Saint-Martin** (Wikipédia). Entre 2018 et 2021, le bourg ancien a été restauré, parkings souterrains compris. Dans une maison ancienne, les lames de parquet disjointes, les escaliers de bois et les caves offrent aux larves des abris que l’aspirateur n’atteint pas ; c’est là que nous insistons, avec le coin où dort l’animal.',
        photo: photoVille('sucy-en-brie', 'eglise-saint-martin.jpg', 'L’église Saint-Martin de Sucy-en-Brie et son clocher', 'L’**église Saint-Martin**, dont le nom figure dans une charte de 811 : sous un vieux plancher, larves et cocons de puces trouvent des abris.', 'Mgiraud', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Sucy-en-Brie_-_%C3%89glise_Saint-Martin.jpg'),
      },
      {
        nom: 'Le Morbras, les anciens marais et le quartier de la gare',
        texte: 'Frontière avec Ormesson-sur-Marne sur une partie de son cours, le **Morbras** coule ensuite à travers le bas de la commune avant de rejoindre la Marne. Au pied du coteau, cette partie basse s’est bâtie sur d’anciens marais asséchés ; les fortes pluies y causaient des inondations, et un bassin de rétention a été aménagé à proximité de la **gare de Sucy - Bonneuil** (Wikipédia). Caves fraîches, sous-sols : un rongeur qui s’y installe apporte ses puces, et les logements du rez-de-chaussée sont exposés en premier. Pour les commerces du « centre gare », la vigilance porte aussi sur les réserves.',
        photo: photoVille('sucy-en-brie', 'ruisseau-du-morbras.jpg', 'Le ruisseau du Morbras près du chemin du Vallon à Sucy-en-Brie', 'Le **Morbras** près du chemin du Vallon : là où l’eau et l’ombre dominent, des rongeurs peuvent trouver refuge et transporter leurs puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruisseau_Morbras_pr%C3%A8s_Chemin_Vallon_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Sucy-en-Brie : quatre indices en images pour ne pas se tromper',
    intro: 'Rapide et minuscule, la puce échappe au regard ; on la débusque à ses traces. Voici les quatre images qui comptent. Envoyez-nous votre propre photo sur WhatsApp : nous confirmons sans frais l’identification.',
    items: [
      {
        nom: 'Puce adulte : entre 1 et 3 millimètres',
        texte: 'Brun sombre, aplatie de profil, privée d’ailes, elle saute à **18 cm** du sol et franchit **33 cm** d’un seul élan, ce qui la mène droit aux chevilles. Sur chiens et chats, l’espèce dominante est la **puce du chat**, avec plus de **90 %** des prélèvements. Comme les adultes représentent à peine **5 %** de l’effectif, trois ou quatre puces aperçues trahissent plusieurs dizaines d’œufs, de larves et de cocons au sol.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : chien de la Cité-Verte ou chat des Bruyères, la même espèce les parasite.' },
      },
      {
        nom: 'Larve : la vie au ras des fibres',
        texte: 'Blanche et sans pattes, la larve reste au sol, loin de l’animal : moquette, rainures du parquet, fond du panier. Elle représente environ **35 %** de la colonie. L’aspirateur enlève jusqu’à neuf œufs sur dix d’une moquette (**90 %**) mais seulement **15 à 27 %** des larves : sans traitement des sols, elles poursuivent leur développement.',
        photo: { ...PH_LARVE, legende: '**Larve de puce** : au bourg, entre les lattes d’un vieux parquet, elle grandit à l’abri.' },
      },
      {
        nom: 'Cocon : la phase d’attente',
        texte: 'La larve achève sa croissance en s’enfermant dans un **cocon**, collé contre une plinthe ou caché sous un meuble. Au frais, l’adulte enfermé dedans tient **jusqu’à 12 mois** avant de sortir. C’est cette réserve qui explique les puces visibles deux semaines encore après notre traitement : elles sortent de cocons antérieurs, pas d’une nouvelle infestation.',
        photo: { ...PH_COCONS, legende: 'Une ligne de **cocons** contre une plinthe : dans un pavillon du Grand-Val fermé pour l’été, ils restent en sommeil jusqu’au retour des habitants.' },
      },
      {
        nom: 'Piqûre : sur les jambes, en grappe',
        texte: 'De petits boutons rouges rapprochés, qui démangent, sur les pieds et le bas des jambes : c’est la hauteur de saut de la puce. Pour éviter la confusion avec la punaise de lit ou le moustique, notre comparatif [différencier les piqûres de puce, de punaise et de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) vous aide. Une piqûre qui s’infecte doit être montrée à un professionnel de santé.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** rapprochées sur la jambe : à Sucy comme ailleurs, la puce pique depuis le sol.' },
      },
    ],
  },
  local: {
    titre: 'Sucy-en-Brie au quotidien : forêt, cités, pavillons et logements repris',
    paras: [
      'Avec plus d’un tiers de son territoire en espaces verts, Sucy-en-Brie vit au contact des parcs et de la forêt. Autour du centre, les parcs Chaumoncel, Halévy et Montaleau occupent d’anciens parcs de châteaux ; entre le bois Notre-Dame et la Marne s’enchaînent la coulée verte, le parc de la Garennière et le parc départemental du Morbras (Wikipédia). Pour les puces, ces promenades peuvent servir de réservoir : la faune sauvage en porte, et les sous-bois humides protègent les jeunes stades, alors que les pelouses ensoleillées leur sont peu favorables. Un antiparasitaire à jour, choisi avec le vétérinaire, évite que la balade ne finisse dans le canapé.',
      '**65,7 %** des Sucyciens possèdent leur logement, d’après Wikipédia ; les autres louent, surtout dans les trois quartiers locatifs du Rond d’or. À chaque changement de locataire, le même risque se présente : l’ancien occupant avait un chat, le logement reste vide quelques semaines, et les cocons attendent. Un document de l’université du Kentucky le précise : dans un logement inoccupé, les adultes peuvent retarder leur sortie jusqu’à ce que quelqu’un emménage. Écrivez au bailleur dès les premières piqûres, photos datées à l’appui.',
      'Pas d’animal, et des boutons quand même ? Trois pistes reviennent : un rongeur installé dans une cave ou un vide sanitaire, un chat errant qui dort dans un local, un meuble ou un tapis acheté d’occasion. Les sous-sols de la partie basse, bâtie sur d’anciens marais, et ceux des cités méritent d’être vérifiés en premier. Les scénarios sont détaillés dans [des puces à la maison sans animal](/blog/puces-maison-sans-animal) ; si un rongeur est en cause, nous organisons la [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie) avec le gestionnaire.',
      'Côté saisons, ne comptez pas sur l’hiver. Un cycle complet varie de **12 à 174 jours** en fonction de la température et de l’hygrométrie, et un logement chauffé lui offre des conditions stables toute l’année. Dehors, la belle saison multiplie les sorties au jardin et en forêt, donc les occasions de ramener des puces. Une infestation constatée à l’automne se traite sans attendre le printemps.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Sucy-en-Brie (94370) : ce qui se passe, étape par étape',
    etapes: [
      { t: 'Un premier échange pour cerner la source', x: 'Un animal à la maison ? Une installation récente, des vacances, un achat d’occasion, des traces de souris ? Ces réponses délimitent les pièces concernées. Une photo de la bête ou des piqûres nous permet d’annoncer le prix : **120 € TTC** au départ pour un appartement ; une maison ou des locaux font l’objet d’un devis ([prix du traitement anti-puces](/tarifs/puces)).' },
      { t: 'Le diagnostic sur place', x: 'Le technicien inspecte d’abord la couche de l’animal, puis ses lieux de repos : canapé, tapis, rainures, plinthes, dessous de lit. En pavillon, il regarde aussi la cave, le garage et les combles ; en cité, les abords des caves, à la recherche d’indices de rongeurs. Sans animal, ce diagnostic oriente vers la vraie source.' },
      { t: 'L’application', x: 'Au programme : un insecticide professionnel sur les sols et le mobilier en tissu, renforcé par un **régulateur de croissance** qui bloque la croissance des œufs et des larves. La **vapeur sèche** s’applique au canapé, aux coussins et au couchage. Votre animal est confié au vétérinaire (nous ne le traitons pas) ; en calant les deux rendez-vous à la même période, on évite la recontamination.' },
      { t: 'Les quinze jours suivants', x: 'Une quinzaine de jours durant (**deux semaines** environ), de jeunes adultes continuent de quitter leurs cocons. Votre part : l’aspirateur quotidien (un jour sur deux au strict minimum), pas de lessivage des sols, et le contenu vidé à l’extérieur. Activité toujours visible passé **4 semaines** ? Un autre traitement peut s’imposer ; il entre **si besoin** dans notre **garantie 1 an**. Vous recevez une attestation à transmettre au propriétaire ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Sucy-en-Brie (94370) : cinq situations sucyciennes',
    cas: [
      { t: 'Un trois-pièces de la Cité-Verte repris après un locataire avec chat', x: 'Le logement a été rendu propre et repeint, et les nouveaux locataires se font piquer au bout de quelques jours. Les cocons laissés par le chat précédent étaient restés dans les sols. Nous traitons et remettons une attestation ; le locataire se tourne vers le bailleur, à qui la loi impose un logement sans parasites.' },
      { t: 'Des piqûres au rez-de-chaussée de la Fosse-Rouge, sans animal', x: 'Les traces de rongeurs relevées près des caves désignent la source. Nous traitons l’appartement, alertons le bailleur, et la lutte contre les [souris à Sucy-en-Brie](/souris/sucy-en-brie) dans les parties communes empêche la rechute.' },
      { t: 'Le chien des Bruyères qui revient de forêt', x: 'Antiparasitaire oublié depuis deux mois, promenades quotidiennes en lisière du bois : le chien se gratte, puis toute la famille. Le vétérinaire reprend la protection ; nous traitons la maison, corbeille, canapé et chambres où le chien dort.' },
      { t: 'Le pavillon du Grand-Val rouvert après l’été', x: 'Trois semaines d’absence, chat gardé chez des proches, et des piqûres dès le retour. Les adultes attendaient, enfermés. Toutes les pièces du chat reçoivent notre traitement, et l’aspiration quotidienne fait le reste.' },
      { t: 'La maison du bourg et son tapis ancien', x: 'Un tapis acheté d’occasion a pris place dans le séjour d’une maison ancienne du centre. Une semaine et demie après, des boutons apparaissent aux chevilles. Le tapis passe à la vapeur sèche, le parquet voisin est traité, et nous contrôlons les autres pièces.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Sucy-en-Brie : locataire, bailleur social, copropriété, qui doit payer ?',
    paras: [
      'Côté location, un texte fait foi : le bailleur doit remettre un logement que n’infeste aucun nuisible ni parasite (loi du 6 juillet 1989, son article 6), et la décence, rappelle service-public.fr, exclut la présence d’animaux nuisibles. Si les puces se manifestent dès votre arrivée, en logement social comme dans le privé, c’est en principe au propriétaire de financer l’intervention. Adressez-lui un écrit daté, accompagné de vos photos.',
      'Lorsque les puces proviennent de votre chien ou de votre chat, après des mois de bail, la facture vous revient en principe. Changement de payeur si l’origine est collective (rongeurs logés en cave, chat réfugié dans un local) : le **bailleur** ou le **syndic** commande alors l’intervention, et cette désinsectisation des espaces communs compte parmi les **charges récupérables**, refacturées ensuite aux locataires.',
      'Dans les résidences locatives du Rond d’or, alertez bailleur et voisins d’un même mouvement : un appartement traité seul, à côté d’une cave infestée, se recontamine. Sur l’attestation, nous mentionnons les pièces traitées et l’origine probable ; pour aller plus loin, lisez [qui paie le traitement des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte une intervention contre les puces à Sucy-en-Brie ?', a: 'Le traitement d’un appartement démarre à **120 € TTC**. Pavillon avec cave ou combles, infestation ancienne, local professionnel : devis gratuit sur photo, envoyé avant notre venue ([tarifs puces](/tarifs/puces)).' },
    { q: 'Êtes-vous joignables pour une urgence puces à Sucy-en-Brie le week-end ?', a: 'Oui, tous les jours de la semaine, samedi et dimanche inclus, et en soirée. Bébé piqué, personne âgée, emménagement le lendemain : indiquez-le au premier contact, nous adaptons le créneau.' },
    { q: 'Nous habitons la Cité-Verte et plusieurs voisins se plaignent de piqûres : que faire ?', a: 'Écrivez ensemble au bailleur. Quand plusieurs foyers d’un même immeuble sont piqués, la cause est sans doute partagée : souris au sous-sol, chat qui a élu domicile dans un local. Il faut alors inspecter les espaces communs avant ou pendant le traitement des logements.' },
    { q: 'Notre pavillon des Bruyères touche la forêt : le chien peut-il ramener des puces ?', a: 'Oui. Les animaux sauvages peuvent porter des puces, et un chien qui fouille les sous-bois en rapporte parfois. Maintenez son antiparasitaire sans interruption et inspectez sa corbeille régulièrement.' },
    { q: 'Une cave humide dans le bas de Sucy favorise-t-elle les puces ?', a: 'Pas directement : une cave ne crée pas de puces. Elle attire en revanche les rongeurs, qui en transportent, et un cocon y patiente longtemps au frais. Surveillez les crottes de souris et faites traiter la source si besoin.' },
    { q: 'Au Grand-Val, notre jardin descend vers le lac : faut-il s’inquiéter ?', a: 'Pas davantage qu’ailleurs, mais soyez attentifs aux recoins frais : berge ombragée, dessous de terrasse, haie. Si un chat du voisinage y dort, des œufs s’y accumulent. Dégagez, laissez entrer la lumière et faites protéger votre animal.' },
    { q: 'J’ai acheté une maison ancienne dans le centre-ville : les vieux parquets abritent-ils des puces ?', a: 'Ils le peuvent, si un animal y vivait. Larves et cocons se logent entre les lattes, hors de portée de l’aspirateur. Nous traitons les joints et les plinthes, puis vous aspirez chaque jour avec l’embout fin.' },
    { q: 'Nous emménageons près de la gare de Sucy - Bonneuil et sommes piqués : est-ce le logement ?', a: 'Si vous n’avez pas d’animal, c’est probable : un ancien occupant avait peut-être un chat, et des cocons ont attendu votre arrivée, comme le décrit l’université du Kentucky. Conservez des photos datées et alertez le bailleur par courrier.' },
    { q: 'Les parcs de Sucy, comme le parc départemental du Morbras, sont-ils à risque pour mon chien ?', a: 'Le risque tient aux zones ombragées et humides et au contact d’autres animaux, pas aux pelouses ensoleillées, que le soleil rend peu favorables aux jeunes puces. Faites prescrire un antiparasitaire par votre vétérinaire et renouvelez-le sans trou.' },
    { q: 'Je tiens un commerce dans le centre gare : comment éviter une infestation ?', a: 'Côté commerces, ce sont plutôt les rongeurs et les chats errants qui apportent des puces. Surveillez les réserves, faites traiter les rongeurs au premier signe et appelez-nous si votre personnel se plaint de piqûres.' },
    { q: 'Combien de temps la famille doit-elle rester dehors ?', a: 'Jusqu’à ce que le produit ait séché ; l’heure exacte vous est donnée par le technicien selon le produit. Animal dehors, aquarium couvert, pompe à l’arrêt, et aucun bambin au sol avant séchage complet.' },
    { q: 'Dix jours après votre passage, des puces sautent encore : est-ce un échec ?', a: 'Non. Selon l’université de Californie, l’éclosion des adultes se prolonge une quinzaine de jours après l’usage d’un régulateur de croissance. L’aspiration quotidienne permet de les retirer au fur et à mesure ; au-delà de quatre semaines, prévenez-nous.' },
    { q: 'Mon chien a des puces : dois-je aussi traiter la maison ?', a: 'Oui, puisque 95 % des puces se trouvent dans le logement. Sans traitement des sols et des tissus, l’animal se réinfeste au contact du sol. Faites coïncider le passage chez le vétérinaire et le nôtre.' },
    { q: 'Les puces peuvent-elles transmettre quelque chose à mes enfants ?', a: 'Avaler une puce peut transmettre le ténia **Dipylidium caninum** : cela concerne surtout chiens et chats, et rarement les enfants. Au moindre doute, demandez l’avis du médecin ou du vétérinaire.' },
    { q: 'Les fumigènes vendus en grande surface suffisent-ils ?', a: 'Non : ce type de produit fait partie de ceux que l’université du Kentucky déconseille face aux puces. Un traitement ciblé, avec régulateur de croissance, vise les stades cachés dans les sols et les tissus.' },
    { q: 'Combien de temps une puce peut-elle attendre sans hôte ?', a: 'Au frais, l’université de Californie indique qu’une puce prête à éclore peut rester douze mois enfermée. C’est pourquoi un logement resté vide, ou une maison fermée pour l’été, peut révéler des puces au retour ([puces au retour d’une absence](/blog/puces-retour-de-vacances-logement-vide)).' },
    { q: 'Pourquoi mes piqûres sont-elles toutes sur les chevilles ?', a: 'Parce que la puce attaque depuis le sol : son saut culmine à 18 cm. D’autres insectes piquent ailleurs ; en cas de doute, envoyez-nous une photo de l’insecte, nous l’identifions gratuitement, et votre **exterminateur** adaptera ensuite le traitement.' },
    { q: 'À quoi sert le régulateur de croissance ?', a: 'Il empêche les œufs et les larves d’atteindre le stade adulte. Associé à l’insecticide qui tue les adultes, il agit sur les stades cachés au sol, soit l’essentiel de la population.' },
    { q: 'Couvrez-vous aussi les villes qui touchent Sucy-en-Brie ?', a: 'Oui. Parmi les communes limitrophes : [Ormesson-sur-Marne](/puces/ormesson-sur-marne), séparée par le Morbras, [Noiseau](/puces/noiseau), au-delà du ru de la Fontaine de Villiers, [Chennevières-sur-Marne](/puces/chennevieres-sur-marne), puis, par des chemins du bois Notre-Dame, [Santeny](/puces/santeny) et [La Queue-en-Brie](/puces/la-queue-en-brie), et enfin [Saint-Maur-des-Fossés](/puces/saint-maur-des-fosses), sur l’autre rive de la Marne. Le reste du [Val-de-Marne](/puces/val-de-marne) est également couvert.' },
    { q: 'Comment obtenir un devis gratuit rapidement ?', a: 'Prenez en photo une puce (sur un adhésif), les piqûres, la corbeille de l’animal et votre sol ; indiquez la surface, le nombre de pièces et votre quartier. Expédiez ces éléments par WhatsApp, ou appelez-nous au **07 68 07 72 19** ; un **exterminateur** revient vers vous avec un tarif.' },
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
      titre: 'Se débarrasser des puces à Sucy-en-Brie (94370) : sept points clés',
      points: [
        '**Tarif** : 120 € TTC au départ pour un appartement ; sur devis pour une maison ou un local ([prix](/tarifs/puces)).',
        '**Cible principale** : le logement, qui abrite 95 % des puces.',
        '**Cause recherchée** : animal, logement repris, vacances, forêt, rongeurs en cave, chat errant.',
        '**Pulvérisation professionnelle avec régulateur de croissance** au sol et sur les tissus, complétée par la vapeur sèche.',
        '**L’animal chez son vétérinaire**, en parallèle de notre venue.',
        '**Quinze jours d’aspirateur**, chaque jour, retour possible si besoin, garantie 1 an.',
        '**Urgence** : tous les jours, soir compris, depuis Saint-Maurice ; véhicule banalisé sur demande.',
      ],
    },
    barometre: 'Taille, saut, ponte, cycle, stades : aucun chiffre de cette page sur la puce n’est donné sans sa source publique, à retrouver en bas. Le guide [les puces, tout savoir](/blog/puces-tout-savoir) fait le tour du sujet ; la page [puces : intervention en Île-de-France](/services/puces) présente notre méthode régionale.',
    interventionNote: 'Chaque étape ci-dessus correspond à un stade décrit dans [le cycle de vie de la puce](/blog/cycle-de-vie-puce). Un doute sur l’insecte ? Répondez aux questions de l’outil [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Sucy-en-Brie : cinq outils, cinq rôles',
      intro: 'L’adulte vit sur l’animal, la relève grandit au sol, le cocon attend dans un coin : à chaque stade son outil, et nous les associons.',
      items: [
        { t: 'Insecticide et régulateur', x: 'Un technicien Certibiocide les applique au sol, le long des plinthes et sur les tissus : les adultes meurent, la relève ne grandit plus.' },
        { t: 'Vapeur sèche', x: 'Une chaleur forte avec très peu d’eau, pour le canapé, les coussins et la couche de l’animal, sans ajouter de produit.' },
        { t: 'Aspirateur', x: 'Avant comme après notre venue, il enlève 90 % des œufs d’une moquette, contre 15 à 27 % des larves. Utile, jamais suffisant.' },
        { t: 'Machine à 60 °C', x: 'Linge de lit, couvertures, housses, coussin du chien ou du chat ; la vapeur traite ce qui ne passe pas en machine.' },
        { t: 'Fumigènes : non', x: 'Inutile de les tenter : l’université du Kentucky les écarte de ses recommandations contre les puces.' },
      ],
    },
    pourquoi: {
      titre: 'Sucy-en-Brie : six atouts de notre société de désinsectisation face aux puces',
      items: [
        { t: 'Un prix clair', x: 'Appartement : 120 € TTC au départ. Pavillon : chiffrage gratuit à partir de vos photos, connu avant tout déplacement.' },
        { t: 'L’origine avant tout', x: 'Animal, ancien locataire, forêt, rongeurs, chat errant : nous cherchons la source pour éviter la rechute.' },
        { t: 'Le logement en entier', x: 'Toutes les pièces où passe l’animal, la cave et le garage s’il y va, et les textiles.' },
        { t: 'Des techniciens Certibiocide', x: 'Des produits professionnels autorisés et des consignes précises pour la famille et les animaux.' },
        { t: 'La discrétion', x: 'Véhicule banalisé sur demande, en cité comme en pavillon.' },
        { t: 'La garantie', x: 'Douze mois de couverture, retour au besoin, et une attestation que vous pouvez transmettre.' },
      ],
    },
    attente: {
      titre: 'Préparer votre logement à Sucy-en-Brie avant notre visite',
      faire: [
        '**Aspirer** sols, plinthes, canapé et sommiers, puis jeter le **sac** dans la poubelle de l’immeuble ou de la rue.',
        'Passer en machine à **60 °C** le linge de lit et la couverture du chien ou du chat.',
        'Prévoir le passage chez le **vétérinaire** pour l’animal autour de notre date.',
        'Faire place nette au **sol** (jouets, sacs, cartons).',
        'Garder une **photo** d’une puce ou des piqûres pour établir le devis.',
      ],
      eviter: [
        'Utiliser un **fumigène** ou un aérosol du commerce avant notre venue.',
        'Passer la **serpillière** juste avant notre arrivée.',
        'Installer le panier dans une **nouvelle pièce**.',
        'Faire l’impasse sur le traitement de l’**animal**.',
        'Remiser coussins et plaids infestés à la **cave** : les cocons y patienteront.',
      ],
      note: 'Aucun chien, aucun chat, et des boutons ? Envoyez-nous une photo : nous examinerons les autres pistes avec vous.',
    },
    tarifsIntro: 'À Sucy-en-Brie, le prix d’un traitement anti-puces se calcule sur la surface, sur les pièces que l’animal occupe et sur la présence d’une cave ou de combles. Le chiffre vous est transmis à distance, avant de prendre rendez-vous.',
    garantie: {
      titre: 'Toujours des puces après notre traitement à Sucy-en-Brie ? Le fonctionnement de la garantie',
      paras: [
        'Des puces dans la quinzaine suivante ? Prévu : elles quittent des cocons déjà là avant nous, et quelques individus peuvent tenir plusieurs semaines, précise l’université du Kentucky. Continuez d’aspirer chaque jour.',
        'Après **4 semaines**, des puces encore actives peuvent justifier un second traitement. Durant **un an**, nous revenons, cherchons la cause de la persistance (chat errant, rongeurs, animal non protégé, pièce laissée de côté) et repassons le produit si besoin.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et gestionnaires de Sucy-en-Brie : quand les puces gagnent plusieurs logements',
      intro: 'Dans les quartiers d’habitat collectif, une source commune peut toucher plusieurs logements. Nous intervenons avec compte rendu et attestation.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Fosse-Rouge, Cité-Verte, Monrois ou ailleurs : recherche de la source en caves et locaux, traitement des logements touchés et des parties communes, coordination avec la dératisation.' },
        { t: 'Syndics de copropriété', x: 'Caves, locaux à vélos, cours : diagnostic, traitement et attestation pour l’assemblée.' },
        { t: 'Propriétaires bailleurs', x: 'Désinsectisation d’un appartement entre deux baux, quand l’ancien occupant avait un animal.' },
        { t: 'Accueil d’animaux', x: 'Toiletteurs, pensions, refuges : suivi régulier, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : tenir les puces à distance à Sucy-en-Brie',
      items: [
        { t: 'Protection de l’animal', x: 'Antiparasitaire prescrit par le vétérinaire, donné à intervalles réguliers, sans oubli au retour des beaux jours.' },
        { t: 'Aspiration', x: 'Un passage régulier au ras des plinthes, sur les sols et le canapé, élimine les œufs encore au sol.' },
        { t: 'Couchage', x: 'Le couchage de l’animal passe en machine chaude (60 °C) à intervalles fixes.' },
        { t: 'Jardin et lisière', x: 'Après une promenade en forêt, un coup de peigne fin ; au jardin, des recoins dégagés et ensoleillés.' },
        { t: 'Caves et sous-sols', x: 'Toute trace de rongeur se signale au gestionnaire ou se traite vite : les rongeurs ramènent des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Sucy-en-Brie (94370) : 7j/7, notre société de désinsectisation se déplace',
      paras: [
        'Un nourrisson couvert de boutons, une remise de clés bloquée, un aîné qui ne ferme plus l’œil à force de se gratter : ces **urgences** passent devant le reste du planning, soirs et week-ends compris.',
        'Par WhatsApp avec une photo, ou par téléphone au **07 68 07 72 19**, vous obtenez dans la foulée un prix et un créneau. Équipé pour pulvériser et vaporiser, votre **exterminateur de puces** prend la route à Saint-Maurice et traite le logement entier lors de son passage.',
      ],
    },
    mairieNote: 'À Sucy-en-Brie, lorsque souris de cave ou chats de cour sont à l’origine des puces, l’interlocuteur à saisir en premier est le **bailleur** ou le **syndic**, par écrit. Ce n’est qu’en cas d’inaction prolongée, avec un risque pour la salubrité de l’immeuble, qu’il devient utile de solliciter la mairie, chargée de l’hygiène publique à l’échelle de la commune.',
  },
}

export default fiche
