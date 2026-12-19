// Puces à Villecresnes : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : infos.py (Insee : 11 647 habitants, 5,62 km², 2 072 hab/km²) ; extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/villecresnes.txt et article complet (maquettes/outils/villes/villecresnes/wiki.txt) :
// plateau briard, communes limitrophes, altitude 50 à 111 m (étoile de Bellevue, bois Prie-Dieu ; sortie du Réveillon vers Yerres),
// Réveillon affluent de l’Yerres, 21 km du centre de Paris, RN 19, D253, Francilienne proche, aucune gare (fermée en 1953),
// coulée verte au-dessus du tunnel de 2 500 m entre le bois de la Grange et le mont Ézard, occupation des sols 2008 (espace rural
// 48,11 %, 270 ha), lieux-dits Cerçay et Bois d’Auteuil, quartiers, écoquartier du Bois d’Auteuil (350 logements prévus),
// toponymie (« village de la chaumière »), huit fiefs dont l’Hôtel des Jardins (château de Villecresnes, orangerie), église
// Notre-Dame (XIe, clocher refait en 2004), chemin de fer en 1875, école des Merles en 1907, urbanisation d’après-guerre sur les
// terres agricoles (20 ha cultivés sur 300), vigne puis roses et bois de chauffage, halles du marché (jeudi et dimanche matin),
// vide-greniers le premier dimanche de septembre. Impasse du Village, chemin de lisière, champ de colza, sentier des Maçons :
// descriptions des photos.
// Limitrophes (article de la commune) : Limeil-Brévannes, Boissy-Saint-Léger, Marolles-en-Brie, Santeny, Mandres-les-Roses
// (Brunoy et Yerres, en Essonne, sans page puces).
// Écartés : personnalités (dont l’inventeur supposé de la cuisson à la vapeur), noms d’entreprises, de promoteurs, d’associations,
// de la clinique et de la maison de retraite, rang national des producteurs de roses (palmarès), « plus ancien fief » (superlatif).
// Photos : 5 jamais utilisées sur les pages fourmis et chenilles de la ville (impasse du Village, château, chemin de lisière,
// champ de colza, sentier des Maçons) ; le château et le Fief sont deux fichiers Commons différents.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94075', 'Villecresnes')
const WIKI = wiki('Villecresnes', 'plateau briard, relief, Réveillon, transports, occupation des sols, quartiers, Bois d’Auteuil, toponymie, histoire, économie, patrimoine, festivités')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Maison de bourg aux murs épais, pavillon d’après-guerre bâti sur d’anciennes terres agricoles, logement récent du Bois d’Auteuil, jardin qui descend vers le Réveillon ou bute sur un bois : Villecresnes mêle ville et campagne, et les puces savent profiter des deux. Nous repérons leur point de départ, puis notre traitement les poursuit dans chaque lame de parquet.',
  societe: {
    titre: 'Société de désinsectisation à Villecresnes (94440) : la chasse aux puces entre bourg, bois et plateau briard',
    paras: [
      'Vous avez posé un antiparasitaire sur le chat, les grattages se sont calmés quelques jours, puis tout a recommencé. Rien d’étonnant : l’animal ne porte qu’une petite fraction de la colonie. Chez la puce du chat, elle se répartit ainsi : **95 %** au sol et dans les tissus de la maison, sous forme d’œufs, de larves et de cocons, et **5 %** seulement dans le poil. Notre **société de désinsectisation** traite donc l’habitat en profondeur, en parallèle du soin que votre vétérinaire apporte à l’animal.',
      'Villecresnes rassemble **11 647 habitants** sur **5,62 km²**, d’après l’Insee. Wikipédia la situe sur le plateau briard, une partie de la plaine de Brie, à 21 km du centre de Paris, le long de la RN 19. Elle est traversée par le Réveillon, petit cours d’eau tributaire de l’Yerres. Point haut : 111 mètres, au carrefour de l’étoile de Bellevue en plein bois Prie-Dieu ; point bas : 50 mètres, à la sortie du ruisseau côté Yerres. En 2008, près de la moitié du territoire restait de l’espace rural.',
      'Faute de gare (la dernière a fermé en 1953), nos techniciens **Certibiocide** rejoignent Villecresnes en voiture depuis **Saint-Maurice**, du lundi au dimanche, avec des créneaux en soirée. Si un rongeur a introduit les puces, nous poursuivons avec la [dératisation à Villecresnes](/deratisation/villecresnes) ou la page [souris à Villecresnes](/souris/villecresnes). Et si les boutons apparaissent en rangée sur le haut du corps, regardez plutôt du côté des [punaises de lit à Villecresnes](/punaises-de-lit/villecresnes).',
    ],
  },
  chiffres: [
    { valeur: '48 %', texte: 'du territoire de Villecresnes relevait encore de l’espace rural en 2008, soit environ 270 hectares (Wikipédia, d’après l’Iaurif) : champs et bois touchent les jardins, et leur petite faune avec.', source: WIKI },
    { valeur: '2 072 hab/km²', texte: 'en moyenne à Villecresnes (11 647 habitants, 5,62 km², Insee) : une commune résidentielle et aérée, où maisons et jardins se succèdent jusqu’aux lisières.', source: GEO },
    { valeur: '95 %', texte: 'de la population vit hors de l’animal, dans les sols et les textiles du logement : soigner le chat sans s’occuper de la maison laisse intact l’essentiel du problème.', source: WIKI_FELIS },
    { valeur: '12 mois', texte: 'd’attente possible dans le cocon pour une puce formée, quand il fait frais (université de Californie) : une maison fermée tout l’hiver peut réserver une mauvaise surprise au printemps.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Villecresnes : vieux bourg, château, lisières, champs et sentiers',
    intro: 'Villecresnes s’est construite autour d’un bourg ancien et de huit fiefs, puis s’est étendue sur les terres agricoles après la Seconde Guerre mondiale, en gardant bois, champs et sentiers. Voici cinq décors de la commune, et la manière dont les puces s’y invitent.',
    zones: [
      {
        nom: 'Le vieux bourg et ses passages',
        texte: 'Au cœur de la commune, l’**église Notre-Dame**, construite au XIe siècle et remaniée au XVIIIe, a reçu un nouveau clocher en 2004, rapporte Wikipédia ; non loin, les halles accueillent le marché le jeudi et le dimanche matin. Dans le vieux bourg, d’étroits passages filent entre de hauts murs, comme l’**impasse du Village**. Ces ruelles et leurs murets sont le domaine des chats, qui y somnolent au soleil puis rentrent chez eux. Dans une maison ancienne, les vieux parquets, les escaliers de bois et les caves gardent les larves à l’abri de la lumière et de l’aspirateur.',
        photo: photoVille('villecresnes', 'derat-impasse-du-village.jpg', 'Passage étroit entre deux hauts murs dans le vieux bourg de Villecresnes', 'L’**impasse du Village**, entre ses hauts murs : les chats du bourg y circulent, et leurs puces regagnent ensuite les maisons voisines.', 'Chabe01 (passant flouté)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Impasse_Village_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Autour du château et des anciennes demeures',
        texte: 'Wikipédia rappelle que le territoire de Villecresnes comptait jadis huit fiefs, réunis en 1777 sous un seul seigneur. Parmi eux, l’**Hôtel des Jardins**, propriété des seigneurs du lieu, est devenu le **château de Villecresnes**, dont l’orangerie reçoit aujourd’hui expositions et concerts. Autour de ce type de demeure, la commune conserve d’anciennes maisons de maître, avec dépendances, remises et greniers. Ces volumes peu chauffés attirent souris et chats ; une puce y trouve un hôte, puis une chambre.',
        photo: photoVille('villecresnes', 'chateau.jpg', 'La façade claire du château de Villecresnes, avec perron et cheminées', 'Façade du **château de Villecresnes** : près des vieilles demeures, remises et greniers peuvent loger des souris chargées de puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Villecresnes_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Les lisières des bois',
        texte: 'Villecresnes est bordée de bois : le **bois Prie-Dieu**, où se trouve le point culminant de la commune, le **bois d’Auteuil**, qui a donné son nom au nouveau quartier, et, au-delà de la coulée verte, le bois de la Grange. Les premières habitations du village auraient d’ailleurs été construites dans les bois ou à leur lisière, selon Wikipédia. La faune sauvage qui y vit compte parmi les porteurs possibles de puces, d’après le NPIC. Le chien fouineur ou le chat qui guette au bord du sentier en ramènent parfois : l’échange de parasites se fait sans bruit.',
        photo: photoVille('villecresnes', 'chemin-lisiere.jpg', 'Un chemin de lisière à Villecresnes, entre une haie haute et un talus herbeux', 'Un **chemin de lisière** entre haie et talus : herbe haute et ombre gardent les jeunes puces au frais.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Lisi%C3%A8re_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Les champs du plateau briard',
        texte: 'Longtemps, Villecresnes a vécu de la terre : cultures pour nourrir Paris, puis vigne au XIXe siècle jusqu’au phylloxéra, enfin bois de chauffage et roses. Après-guerre, l’urbanisation a gagné les anciennes zones agricoles, et Wikipédia indique qu’il ne reste qu’une vingtaine d’hectares cultivés sur les 300 d’avant-guerre. Champs et friches voisins abritent mulots et petits rongeurs, que le NPIC cite parmi les porteurs de puces. Les maisons en bordure les voient parfois s’approcher d’un garage ou d’un abri, et le chat chasseur rapporte ses proies jusqu’au seuil.',
        photo: photoVille('villecresnes', 'colza.jpg', 'Un champ de colza en fleurs bordé d’un bosquet près de Villecresnes', 'Un **champ de colza** près de Villecresnes : mulots et petits rongeurs des cultures peuvent porter des puces jusqu’aux jardins en lisière.', 'Romain.D.C', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Champs_de_colza_-_panoramio_(1).jpg'),
      },
      {
        nom: 'Les sentiers entre haies et palissades',
        texte: 'Wikipédia note qu’on peut visiter la commune entière grâce aux espaces verts et aux passages des anciens grands domaines. Le **sentier des Maçons**, entre une haie de thuyas et une palissade, en donne un exemple. Pour un chat du quartier, ces sentiers sont des autoroutes entre les jardins ; il s’y couche à l’ombre des thuyas, là où l’herbe reste fraîche. Les œufs tombés de son pelage y éclosent, et les larves, protégées du soleil, y grandissent tranquillement. Tondre ras le pied de sa propre haie limite cette réserve.',
        photo: photoVille('villecresnes', 'sentier-macons.jpg', 'Le sentier des Maçons à Villecresnes, entre une haie de thuyas et une palissade', 'Le **sentier des Maçons** : à l’ombre des thuyas, les œufs perdus par un chat de passage peuvent éclore.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Ma%C3%A7ons_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Villecresnes : à quoi ressemblent-elles ?',
    intro: 'Vous ne verrez jamais toutes les puces de la maison : en général, seuls l’animal agité et vos piqûres trahissent leur présence. Ces quatre repères vous aideront ; une photo par WhatsApp, et nous confirmons gratuitement.',
    items: [
      {
        nom: 'L’adulte : petite, brune, sauteuse',
        texte: 'Longue de 1 à 3 mm, couleur chocolat, dépourvue d’ailes, elle a le corps aplati de gauche à droite (NPIC) et file entre les poils comme dans une forêt. Au sol, on la repère à sa détente : un bond de **18 cm** à la verticale et de **33 cm** vers l’avant suffit à atteindre une cheville depuis le tapis. Elle n’incarne que **5 %** de l’effectif : pour une puce visible, dix-neuf autres attendent au sol sous forme d’œuf, de larve ou de cocon.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** : dans une maison de Villecresnes, elle saute du coussin de l’animal jusqu’aux jambes des habitants.' },
      },
      {
        nom: 'La larve, petite chenille blanche',
        texte: 'Fine, claire, apode, elle évite la lumière et s’abrite dans les fentes de parquet, sous le canapé, dans les recoins de plinthe ou le panier. Les larves forment **35 %** d’une population. Contre elles, l’aspirateur reste un outil partiel, avec **15 à 27 %** de larves retirées d’une moquette selon les données sur la puce du chat ; seule l’application d’un produit adapté sur les sols en vient à bout.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : à Villecresnes, dans les vieux planchers comme dans les logements récents, elle se terre loin de la lumière.' },
      },
      {
        nom: 'Le cocon, ennemi patient',
        texte: 'La larve achève son développement dans un **cocon** soyeux qu’enrobent poussière et débris, si bien qu’on le confond avec la saleté d’une plinthe. Par temps frais, l’adulte peut y rester **12 mois** (université de Californie). L’université du Kentucky ajoute que, dans un logement inoccupé, les adultes peuvent attendre le retour d’habitants pour sortir. Une maison de famille rouverte après des mois, une location restée vide : deux occasions de piqûres en série.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** au pied d’un mur : dans une maison de Villecresnes fermée tout un hiver, ils attendent les occupants.' },
      },
      {
        nom: 'Les piqûres, en bouquet aux chevilles',
        texte: 'Plusieurs boutons rouges très prurigineux, serrés sur le dessus des pieds, les chevilles, les mollets : l’insecte mord à l’endroit où il atterrit. Un enfant qui joue au sol peut en avoir sur les bras ou les cuisses. Moustique, punaise de lit ou puce ? Notre article [piqûres : puce, punaise ou moustique ?](/blog/piqures-punaise-puce-ou-moustique-difference) liste les indices pour trancher ; une plaque qui gonfle ou s’infecte mérite l’avis d’un médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : les Villecresnois les découvrent d’abord sur les chevilles et les mollets.' },
      },
    ],
  },
  local: {
    titre: 'Puces à Villecresnes : ce que la campagne proche et les maisons changent',
    paras: [
      'Une commune où la nature touche les jardins. D’après Wikipédia, l’espace rural représentait encore 48 % de Villecresnes en 2008, et la commune se trouve entourée de bois et de champs du plateau briard. Ce voisinage fait le charme des lieux ; il signifie aussi que mulots, petits mammifères et chats chasseurs circulent entre la campagne et les terrains habités. Le NPIC range justement ces animaux parmi les hôtes capables d’introduire des puces. Un chat qui chasse, une souris réfugiée au garage, et le cycle démarre dans la maison.',
      'Une vallée humide, ensuite. Le Réveillon traverse la commune et rejoint l’Yerres ; Wikipédia mentionne d’ailleurs un quartier dit « Réveillon et Gare ». Les jardins qui descendent vers le ruisseau gardent des coins frais et ombragés, appréciés des jeunes puces, qui craignent le dessèchement au soleil (NPIC). Une niche installée en fond de terrain, un abri de jardin peu aéré, un tas de bois humide : chacun de ces recoins mérite un contrôle, voire une place dans le traitement si l’animal y dort.',
      'Un vide-greniers qui fait circuler les objets. Chaque premier dimanche de septembre, la brocante de Villecresnes voit passer meubles, tapis et textiles d’occasion, selon Wikipédia. Rien d’inquiétant en général ; mais un fauteuil ou un tapis provenant d’un foyer infesté peut transporter des cocons dans ses fibres. Inspectez, aspirez et passez à la vapeur tout textile acheté d’occasion avant de l’installer, surtout si un animal vit déjà chez vous.',
      'Des logements de toutes les époques, enfin. Maisons du vieux bourg, pavillons bâtis après-guerre sur les anciennes terres agricoles, logements récents du Bois d’Auteuil, où Wikipédia mentionne 350 logements prévus : chaque type de bâti a ses cachettes, des vieux planchers aux moquettes neuves. Et quand une famille sans animal se fait piquer, la piste d’un rongeur ou d’un ancien occupant s’impose ; les deux scénarios sont expliqués dans [des puces chez moi alors que je n’ai pas d’animal](/blog/puces-maison-sans-animal).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Villecresnes (94440) : du premier message au dernier coup d’aspirateur',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Votre chat chasse-t-il ? Avez-vous rouvert une maison fermée, rapporté un meuble de brocante, entendu courir au grenier ? Ces détails nous orientent avant même de venir. Un cliché de l’insecte, de vos boutons ou du coussin de l’animal nous suffit pour lever le doute et annoncer le coût : le traitement d’un appartement commence à **120 € TTC**, celui d’une maison fait l’objet d’un devis ([nos tarifs puces](/tarifs/puces)).' },
      { t: 'L’inspection de la maison et du terrain', x: 'Arrivé chez vous, le technicien examine d’abord l’endroit où dort l’animal, puis les lieux où il aime se poser : canapé, chambre, escalier, tapis. Il éclaire les joints de parquet, les plinthes, le dessous des meubles. À Villecresnes, il ne néglige ni la cave, ni le garage, ni l’abri de jardin, ni la niche, et vérifie les combles quand c’est possible, à la recherche de rongeurs.' },
      { t: 'Sols et tissus traités', x: 'Sur chaque sol, le long des plinthes et sur tapis et textiles, nous pulvérisons un **insecticide professionnel** doublé d’un **régulateur de croissance** : il supprime les adultes et condamne les œufs comme les larves à ne jamais se transformer. La **vapeur sèche** vient en appui sur les canapés, matelas et coussins. Votre compagnon, lui, passe entre les mains du vétérinaire : nous n’intervenons pas sur l’animal, nous harmonisons seulement les dates.' },
      { t: 'Les quinze jours suivants', x: 'Des puces vont encore sortir des cocons déjà formés pendant environ deux semaines, comme l’indique l’université de Californie. Aspirez chaque jour, ou au moins tous les deux jours, et videz le sac à l’extérieur. Au-delà de **4 semaines** d’activité, appelez-nous : nous revenons **si besoin**, dans le cadre de la **garantie 1 an**. Vous recevez enfin une attestation, que vous pourrez transmettre à votre propriétaire ou à votre copropriété.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Villecresnes (94440) : cinq cas que l’on peut rencontrer',
    cas: [
      { t: 'La maison de famille rouverte au printemps', x: 'Une maison du vieux bourg, inoccupée depuis l’automne, retrouve ses propriétaires. Le premier soir, piqûres en série aux chevilles. Le chat de la famille y avait vécu avant la fermeture : les cocons attendaient. Nous traitons tous les niveaux, cave comprise, et conseillons une aspiration quotidienne pendant deux semaines.' },
      { t: 'Le tapis de la brocante', x: 'Un tapis acheté au vide-greniers de septembre trône dans le salon ; trois semaines plus tard, le chien se gratte et les enfants aussi. Vapeur sèche sur le tapis, traitement du salon et des pièces voisines, soin du chien chez le vétérinaire : en trois volets, l’affaire est réglée.' },
      { t: 'Le chat chasseur des champs', x: 'Un chat qui patrouille en bordure des cultures rapporte régulièrement des mulots. Sa protection n’était plus à jour : les puces ont colonisé son panier puis le canapé. Le vétérinaire relance le soin, nous traitons la maison, et nous conseillons de garder l’antiparasitaire actif toute l’année.' },
      { t: 'Les souris de la remise', x: 'Pas d’animal, mais des piqûres dans une chambre donnant sur le jardin. Des crottes de souris sont repérées dans la remise et le garage. Nous désinsectisons les pièces touchées et les annexes, puis la lutte contre les [souris à Villecresnes](/souris/villecresnes) tarit la source.' },
      { t: 'Le locataire du Bois d’Auteuil', x: 'Un locataire emménage dans un appartement du nouveau quartier, quitté par un précédent occupant qui avait un chien. Après quelques nuits, ses jambes sont couvertes de boutons. Nous traitons le logement entier ; l’attestation lui permet de demander la prise en charge au bailleur.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Villecresnes : à qui revient la facture ?',
    paras: [
      'Si vous êtes propriétaire de la maison ou de l’appartement que vous occupez, la désinsectisation est à votre charge, sauf quand l’infestation part des parties communes d’une copropriété. Pour un locataire, il faut distinguer selon la date d’apparition des puces.',
      'Des puces découvertes à l’emménagement, héritées de l’animal du précédent occupant, engagent le bailleur : l’article 6 de la loi sur les baux d’habitation du 6 juillet 1989 l’oblige à louer un bien indemne de toute infestation, nuisibles comme parasites, et le site service-public.fr reprend cette exigence dans sa présentation du logement décent. Signalez-le-lui rapidement par écrit en joignant photos et date d’emménagement. Si l’infestation survient bien plus tard, liée à votre propre chat ou chien, le coût vous incombe.',
      'Dans une copropriété, une cave ou un local commun à l’origine des puces relève du syndic, qui commande la désinsectisation des parties communes ; ces frais font partie des charges que l’on peut répercuter sur les locataires. Les lieux traités et l’origine constatée figurent sur notre attestation. Pour aller plus loin, consultez notre article [logement loué ou copropriété : qui doit payer contre les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’une désinsectisation anti-puces à Villecresnes ?', a: 'Comptez à partir de **120 € TTC** en appartement. Les maisons avec jardin, garage ou abri reçoivent un devis gratuit, établi sur photos ou au fil d’un appel ([grille tarifaire](/tarifs/puces)).' },
    { q: 'Villecresnes n’a pas de gare : comment venez-vous ?', a: 'Par la route : la RN 19 traverse la commune et la Francilienne passe à proximité, d’après Wikipédia. Nos techniciens arrivent de Saint-Maurice avec tout leur matériel, en voiture banalisée si vous le souhaitez, y compris pour une urgence en soirée ou le week-end.' },
    { q: 'J’ai acheté un meuble au vide-greniers de septembre : peut-il contenir des puces ?', a: 'Oui, s’il sort d’une maison infestée : cocons et larves se logent dans les tissus et les rembourrages. Inspectez-le, aspirez-le et passez les parties textiles à la vapeur avant de lui trouver une place ; au moindre bouton suspect, envoyez-nous une photo.' },
    { q: 'Notre jardin descend vers le Réveillon : les puces y trouvent-elles un terrain favorable ?', a: 'En partie : le NPIC explique que le soleil dessèche les stades juvéniles, alors que l’ombre humide les ménage. Un bas de terrain frais près du ruisseau leur convient donc mieux qu’une pelouse dégagée. Évitez d’y installer la niche, et guettez crottes ou terriers de rongeurs sur la berge.' },
    { q: 'Nous habitons en lisière du bois Prie-Dieu : faut-il mieux protéger le chien ?', a: 'Oui, la faune des bois peut porter des puces. Gardez sa protection antiparasitaire active toute l’année, selon l’avis du vétérinaire, et examinez son pelage après les promenades en sous-bois, surtout aux beaux jours.' },
    { q: 'Le quartier du Bois d’Auteuil est récent : un logement neuf peut-il avoir des puces ?', a: 'Oui, dès qu’elles y entrent : un chiot adopté, un canapé de seconde main, une caisse remontée du sous-sol, un chat errant près des entrées. Le traitement suit la même méthode que dans une maison ancienne.' },
    { q: 'Promener le chien sur la coulée verte qui recouvre le tunnel du TGV présente-t-il un risque ?', a: 'Un risque modéré, comme sur tout espace vert parcouru par la petite faune. Les talus ombragés conviennent mieux aux jeunes puces que les pelouses en plein soleil. Une protection régulière de l’animal suffit en règle générale.' },
    { q: 'Ma maison du centre, près de l’église Notre-Dame, a une cave et un grenier : faut-il les traiter ?', a: 'Uniquement si votre animal y descend ou y monte, ou si des rongeurs s’y sont installés. Le technicien les inspecte et les inclut au traitement quand c’est justifié ; une pièce où rien ne passe n’a pas besoin d’être traitée.' },
    { q: 'Des mulots viennent des champs jusqu’au jardin : peuvent-ils amener des puces ?', a: 'Oui, les rongeurs figurent parmi les porteurs de puces selon le NPIC, et un chat qui les chasse les ramène parfois à la maison. Si des traces apparaissent au garage ou au grenier, nous combinons désinsectisation et [dératisation à Villecresnes](/deratisation/villecresnes).' },
    { q: 'Le chat dort dans l’abri de jardin : que faut-il faire ?', a: 'Traiter l’abri en même temps que la maison, laver son coussin à 60 °C et, si possible, lui aménager un couchage dans un endroit plus sec et plus lumineux. Sinon, l’abri continuera d’alimenter la maison en puces.' },
    { q: 'Peut-on rester dans la maison pendant le traitement ?', a: 'Non : les occupants et les animaux sortent pendant l’application et attendent que les surfaces soient sèches. Le technicien vous indique le délai selon le produit utilisé ; couvrez l’aquarium et coupez sa pompe.' },
    { q: 'Puces ou punaises de lit : comment faire la différence ?', a: 'Regardez où sont les boutons et ce que fait l’insecte : la puce bondit et vise les jambes ; la punaise marche, ne saute jamais et pique plutôt le haut du corps pendant le sommeil. Pour confirmer, consultez la page [punaises de lit à Villecresnes](/punaises-de-lit/villecresnes) ou envoyez-nous une photo.' },
    { q: 'Combien de temps faut-il aspirer après votre passage ?', a: 'Environ deux semaines, chaque jour ou au minimum un jour sur deux, comme le conseille l’université de Californie. L’aspirateur retire les œufs et stimule la sortie des adultes, qui rencontrent alors le produit déposé au sol.' },
    { q: 'Pourquoi des puces sortent-elles encore une semaine plus tard ?', a: 'Parce que les cocons déjà formés continuent d’éclore ; l’université du Kentucky considère que quelques survivantes sur plusieurs semaines font partie du processus. Toujours là après **4 semaines** ? Appelez votre **exterminateur** : nous repassons si besoin, garantie d’un an oblige.' },
    { q: 'Notre chat vit en appartement sans jamais sortir : d’où viennent ses puces ?', a: 'D’un relais extérieur : une souris dans la cave, un animal en visite, un textile d’occasion, ou un logement où vivait auparavant un animal infesté. Notre enquête de départ sert justement à identifier cette origine.' },
    { q: 'Les puces piquent-elles aussi les humains ?', a: 'Oui. Leur hôte favori reste le chat ou le chien, mais elles se rabattent sur nos chevilles et nos mollets, à portée de saut, en particulier quand l’animal s’absente. Dans bien des foyers, ces boutons sont d’ailleurs le premier signal d’alerte.' },
    { q: 'Les puces peuvent-elles donner des vers à mon chien ?', a: 'C’est le cas du ténia **Dipylidium caninum**, que l’animal contracte en avalant une puce pendant sa toilette ; un enfant peut l’attraper, mais rarement. Le vétérinaire vous dira comment traiter et protéger votre compagnon.' },
    { q: 'Un second passage est-il prévu d’office ?', a: 'Non, il n’est pas systématique. Après un traitement complet et deux semaines d’aspiration, la colonie n’a plus de relève ; si des puces persistent au-delà de 4 semaines, nous revenons si besoin, au titre de la garantie annuelle.' },
    { q: 'Travaillez-vous aussi chez nos voisins ?', a: 'Oui, dans les cinq communes val-de-marnaises limitrophes : [Limeil-Brévannes](/puces/limeil-brevannes), [Boissy-Saint-Léger](/puces/boissy-saint-leger), [Marolles-en-Brie](/puces/marolles-en-brie), [Santeny](/puces/santeny) et [Mandres-les-Roses](/puces/mandres-les-roses). Le reste du département se trouve sur [la page Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que nous envoyer pour obtenir un prix à Villecresnes ?', a: 'Sur WhatsApp, une photo de puce (piégée sur un ruban adhésif), une de vos piqûres et une de l’endroit où dort l’animal, en précisant la surface de la maison et le nombre de niveaux ; ou composez le **07 68 07 72 19** : réponse gratuite, sans aucune obligation.' },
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
      titre: 'Villecresnes (94440) : se débarrasser des puces, l’essentiel en bref',
      points: [
        '**Tarif** : dès 120 € TTC pour un appartement ; maisons, abris et dépendances sur devis gratuit ([tarifs](/tarifs/puces)).',
        '**Le vrai foyer** : la maison, qui abrite près de 95 % des puces, loin devant l’animal.',
        '**Origines possibles ici** : chat chasseur, faune des bois et des champs, souris de remise, maison longtemps fermée, textile d’occasion.',
        '**Protocole** : pulvérisation professionnelle qui empêche les larves d’évoluer, puis vapeur sèche.',
        '**Votre animal** : soigné par le vétérinaire, en même temps.',
        '**Après** : deux semaines d’aspiration ; retour si besoin pendant un an, au titre de la garantie.',
        '**Urgence** : 7j/7, soir et week-end compris, véhicule discret sur demande.',
      ],
    },
    barometre: 'Dimensions de l’insecte, hauteur de saut, nombre d’œufs, durée de développement, poids respectif des œufs, larves, cocons et adultes : chaque donnée chiffrée renvoie aux publications listées dans les sources. Notre protocole complet est présenté sur la page [désinsectisation des puces](/services/puces).',
    interventionNote: 'Comprendre le cycle aide à comprendre le traitement : notre article [de l’œuf à l’adulte : le développement de la puce](/blog/cycle-de-vie-puce) explique pourquoi les cocons expliquent les éclosions tardives. Pour un doute sur l’espèce, essayez [notre outil d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Villecresnes : une réponse adaptée à chaque stade',
      intro: 'Œuf qui tombe, larve qui se cache, cocon qui protège, adulte qui saute : aucun geste isolé ne suffit. Voici comment nous combinons nos outils.',
      items: [
        { t: 'Régulateur de croissance', x: 'Associé à l’insecticide et appliqué par nos techniciens Certibiocide, il empêche les jeunes stades de devenir adultes.' },
        { t: 'Vapeur sèche', x: 'Sur les canapés, coussins, matelas et couchages, sans les détremper.' },
        { t: 'Aspiration', x: 'Bonne contre les œufs, limitée contre les larves (15 à 27 %) : elle complète le traitement, elle ne le remplace pas.' },
        { t: 'Lessive à 60 °C', x: 'Couverture de la niche, coussin du chat, plaids et housses, avant notre passage.' },
        { t: 'Aucun fumigène', x: 'L’université du Kentucky ne le retient pas contre les puces ; un traitement pulvérisé dans chaque cachette fait mieux.' },
      ],
    },
    pourquoi: {
      titre: 'Puces à Villecresnes : nos engagements de société de désinsectisation',
      items: [
        { t: 'Prix annoncé', x: 'Appartement dès 120 € TTC ; estimation sans frais pour une maison, sur simple envoi de photos.' },
        { t: 'Recherche de l’origine', x: 'Chat chasseur, faune des bois, souris de remise, brocante, maison fermée : nous supprimons la cause.' },
        { t: 'Maison et terrain', x: 'Pièces de vie, cave, garage, abri, niche : le traitement couvre tous les lieux où l’animal se couche.' },
        { t: 'Certibiocide', x: 'Techniciens certifiés, produits professionnels, consignes écrites remises à la famille.' },
        { t: 'Discrétion', x: 'Voiture sans logo sur simple demande.' },
        { t: 'Garantie 1 an', x: 'Retour si besoin pendant douze mois, attestation remise pour le bailleur ou le syndic.' },
      ],
    },
    attente: {
      titre: 'Villecresnes : préparer la maison avant notre venue',
      faire: [
        'Aspirer toute la maison, recoins et plinthes compris, puis jeter le **sac** dans la poubelle extérieure.',
        'Lancer une lessive à **60 °C** : draps, plaids, housses, coussin du chat ou du chien.',
        'Réserver une consultation chez le **vétérinaire** autour de la date prévue.',
        'Dégager les **sols** et le dessous des lits.',
        'Rendre accessibles la **cave**, le garage, l’abri et la niche.',
      ],
      eviter: [
        'Déclencher une **bombe fumigène**.',
        'Passer la serpillière à grande eau la **veille**.',
        'Changer de place le **couchage** de l’animal avant notre visite.',
        'Repousser la visite **vétérinaire** à plus tard.',
        'Ranger le linge à laver dans l’**abri** ou le garage.',
      ],
      note: 'Pour tout comprendre sur ces parasites, de leurs hôtes à leur cycle, notre guide [les puces : tout savoir](/blog/puces-tout-savoir) fait le point ; une photo de vos piqûres nous permet ensuite de confirmer.',
    },
    tarifsIntro: 'À Villecresnes, le coût d’un traitement anti-puces se calcule d’après la superficie, les niveaux, des pièces où vit l’animal et des annexes à inclure (cave, garage, abri, niche). Nous vous l’indiquons avant de nous déplacer, par message ou au téléphone.',
    garantie: {
      titre: 'Puces encore présentes après notre passage à Villecresnes ? La garantie joue',
      paras: [
        'Les puces visibles dans les deux semaines suivant le traitement proviennent de cocons antérieurs à l’intervention ; l’université du Kentucky juge banal d’en croiser quelques-unes plusieurs semaines durant. Ne relâchez pas l’aspiration quotidienne.',
        'Passé **4 semaines** d’activité, il faut parfois repasser. Durant toute l’année de garantie, nous revenons, identifions ce qui relance la colonie (chien ou chat sans protection, souris, matou du quartier, abri de jardin négligé) et reprenons le traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Puces à Villecresnes : nos prestations pour propriétaires bailleurs, syndics et professionnels',
      intro: 'Logements loués, petites copropriétés, maisons à vendre, métiers liés aux animaux : chaque intervention fait l’objet d’un rapport écrit, sur devis.',
      items: [
        { t: 'Bailleurs', x: 'Traitement du logement avant le nouvel occupant lorsque l’ancien vivait avec un animal, preuve écrite incluse.' },
        { t: 'Syndics', x: 'Inspection des caves et des locaux communs, puis traitement coordonné avec les logements touchés.' },
        { t: 'Maisons inoccupées', x: 'Succession, vente, maison de famille : désinsectisation avant de rouvrir ou de faire visiter.' },
        { t: 'Métiers de l’animal', x: 'Toiletteurs, pensions, éleveurs : intervention en dehors des heures d’accueil.' },
      ],
    },
    prevention: {
      titre: 'Éviter que les puces reviennent à Villecresnes',
      items: [
        { t: 'Antiparasitaire toute l’année', x: 'Pour chaque chien et chat du foyer, sans interruption, même l’hiver.' },
        { t: 'Abris et remises fermés', x: 'Ni rongeur ni chat errant ne doit pouvoir s’y installer.' },
        { t: 'Coins d’ombre dégagés', x: 'Pied des haies tondu, feuilles ramassées, niche déplacée au soleil.' },
        { t: 'Textiles d’occasion contrôlés', x: 'Aspirés et passés à la vapeur avant d’entrer dans la maison.' },
        { t: 'Maison fermée surveillée', x: 'Au retour après une longue absence, un contrôle rapide évite les mauvaises surprises.' },
      ],
    },
    urgence: {
      titre: 'Puces en urgence à Villecresnes (94440) : notre société de désinsectisation mobilisable 7j/7',
      paras: [
        'Nourrisson couvert de boutons, nuits hachées, bail qui commence dans quelques jours : ces **urgences** passent en tête de liste, en soirée comme le samedi et le dimanche.',
        'Pour caler l’intervention, envoyez une image sur WhatsApp ou téléphonez au **07 68 07 72 19**. Votre **exterminateur de puces** arrive avec pulvérisateur, produit et générateur de vapeur, et traite toute la maison au cours de la même visite.',
      ],
    },
    mairieNote: 'À Villecresnes, la **mairie** veille à la salubrité : signalez-lui un terrain délaissé ou une maison vide qui attire matous errants et rongeurs. Dans un immeuble en copropriété, le premier contact reste le **syndic**.',
  },
}

export default fiche
