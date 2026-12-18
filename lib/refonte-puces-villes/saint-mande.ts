// Puces à Saint-Mandé : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-mande.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94067', 'Saint-Mandé')
const WIKI_SM = wiki('Saint-Mandé', 'superficie, logement en 2022, chaussée de l’Étang, bois de Vincennes, hôpital Bégin, transports')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Un chien qui rentre d’une balade au bord du lac, un pied-à-terre rouvert après l’hiver, un studio repris près de la ligne 1, un fauteuil chiné qui gratte : dans cette commune d’immeubles serrés contre le bois de Vincennes, chaque infestation de puces a sa porte d’entrée. Nous la retrouvons, puis nous traitons sols et textiles dans tout l’appartement.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Mandé (94160) : des puces en appartement, à la lisière du bois',
    paras: [
      'Une commune minuscule et très peuplée : l’Insee y recense **21 071 habitants** pour **0,91 km²**, plus de **23 000 personnes au kilomètre carré**, et seules quatre communes franciliennes ont une superficie inférieure, selon Wikipédia. En 2022, on y comptait **95,7 %** d’appartements contre **2,8 %** de maisons. Une infestation de puces se joue donc ici entre parquet, moquette, canapé et panier du chat, dans des immeubles aux caves, cours et escaliers partagés.',
      'Sur l’animal, on n’aperçoit que la pointe de l’iceberg. Dans un foyer touché, à peine **5 %** des puces se tiennent sur le chien ou le chat, quand **95 %** restent dans l’habitat, à l’état d’œuf, de larve ou de cocon, d’après l’article de Wikipédia consacré à la puce du chat. Notre **société de désinsectisation** traque cette réserve invisible ; l’animal, lui, relève du vétérinaire. Les deux se calent ensemble.',
      'Basés à **Saint-Maurice**, nos techniciens **Certibiocide** se déplacent sept jours sur sept, soirées, samedis et dimanches compris. Sur place, nous luttons également contre les rongeurs, capables d’amener des puces dans un immeuble ([souris à Saint-Mandé](/souris/saint-mande), [dératisation à Saint-Mandé](/deratisation/saint-mande)), et contre les [punaises de lit à Saint-Mandé](/punaises-de-lit/saint-mande), dont les boutons trompent parfois les familles.',
    ],
  },
  chiffres: [
    { valeur: '23 283 hab/km²', texte: 'pour 21 071 habitants répartis sur 0,91 km² : caves, cours et paliers communs permettent à une infestation de puces de déborder d’un appartement sur ses voisins.', source: GEO },
    { valeur: '9,1 %', texte: 'de logements vacants en 2022, auxquels s’ajoutent 3,7 % de résidences secondaires (Wikipédia) : des appartements clos des semaines durant, où des puces formées patientent sans bruit.', source: WIKI_SM },
    { valeur: '12 mois', texte: 'au plus, c’est le temps qu’une puce adulte peut passer enfermée dans son cocon quand la pièce reste fraîche (université de Californie) : un pied-à-terre fermé depuis le printemps n’en est pas vidé.', source: UC_IPM_PUCES },
    { valeur: '5 %', texte: 'seulement d’une population de puces sont des adultes ; le reste se partage entre œufs (50 %), larves (35 %) et cocons (10 %), invisibles à l’œil nu sur un tapis.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Saint-Mandé : cinq secteurs d’une commune d’un kilomètre carré',
    intro: 'Moins d’un kilomètre carré, et des rues qui ne se ressemblent pas : lisière du **bois de Vincennes** et du **lac**, **chaussée de l’Étang**, centre desservi par la **ligne 1**, **avenue de Paris** avec l’**hôpital Bégin**, squares glissés entre les résidences. Privée du Bel-Air, intégré à Paris en 1860, puis du bois, rattaché à la capitale en 1929, la ville a gardé un tissu d’immeubles très resserré. Chaque secteur pose aux puces une question différente.',
    zones: [
      {
        nom: 'La lisière du bois et les allées autour du lac',
        texte: 'Ce plan d’eau et la futaie qui l’entoure appartiennent au bois de Vincennes, donc à la Ville de Paris, mais c’est là que les habitants de la commune promènent leurs chiens. Les pelouses exposées en plein midi ne valent rien aux jeunes puces, que le soleil assèche ; les allées de terre, le sous-bois et les berges humides leur conviennent davantage (NPIC). Au contact d’autres animaux, un chien peut y récolter quelques adultes, qui iront pondre sur le tapis de l’entrée et dans sa corbeille.',
        photo: photoVille('saint-mande', 'route-du-lac-bois.jpg', 'Chemin de terre bordé de grands arbres dans le bois de Vincennes, non loin du lac de Saint-Mandé', 'Un **chemin ombragé du bois** : sur cette terre humide, un chien en promenade peut récolter des puces adultes et les ramener sur son coussin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Lac_Saint_Mand%C3%A9_-_Paris_XII_(FR75)_-_2021-01-22_-_6.jpg'),
      },
      {
        nom: 'La chaussée de l’Étang, entre façades et arbres',
        texte: 'La **chaussée de l’Étang** reprend le tracé du fossé qui longeait le mur d’enceinte élevé en 1274 pour agrandir le domaine de chasse royal ; elle suit aujourd’hui le bois au niveau du lac. D’un côté les arbres, de l’autre une rangée d’immeubles, dont un bâtiment Art déco au 90 bis ; au 44 se dresse une maison de garde à pans de bois bâtie au XIXe siècle. Dans ces constructions anciennes, nous examinons d’abord les **parquets**, dont les jointures abritent larves et cocons, puis les **caves** : un sous-sol où passent des rongeurs ou un chat errant peut renvoyer des puces vers les logements du bas.',
        photo: photoVille('saint-mande', 'chaussee-de-l-etang.jpg', 'Façades d’immeubles alignées face aux arbres du bois sur la chaussée de l’Étang', 'Cette **rue historique** : dans ses immeubles anciens, les jointures des vieux parquets offrent un abri sûr aux larves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chauss%C3%A9e_%C3%89tang_-_Saint-Mand%C3%A9_(FR94)_-_2023-03-23_-_1.jpg'),
      },
      {
        nom: 'Autour des stations Saint-Mandé et Bérault',
        texte: 'La **ligne 1** du métro dessert la commune par les stations **Saint-Mandé** et **Bérault**, et l’**avenue du Général-de-Gaulle** la traverse du nord au sud ; l’**église Notre-Dame**, bâtie de 1883 à 1885, s’élève au n° 84. Ici comme ailleurs, les appartements changent de mains : un locataire part avec son chat, le logement reste clos quelques semaines, et les cocons attendent le suivant sous la moquette. L’université du Kentucky l’a observé : dans un local inoccupé, l’éclosion des adultes peut se faire attendre jusqu’au retour d’une présence humaine.',
        photo: photoVille('saint-mande', 'station-metro-saint-mande.jpg', 'Entrée de la station de métro Saint-Mandé devant une rangée d’immeubles', 'La **station Saint-Mandé**, sur la ligne 1 : dans un studio repris non loin, les cocons laissés par l’ancien locataire guettent le nouveau.', 'Contributeur Wikimedia Commons', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:St-mande_13.JPG'),
      },
      {
        nom: 'Bégin et l’axe de l’avenue de Paris',
        texte: 'L’**avenue de Paris** (RN 34) traverse la ville d’est en ouest, et l’**hôpital d’instruction des armées Bégin**, construit de 1855 à 1858, en occupe le n° 69. Sur une partie de son terrain, **120 logements sociaux** ont été livrés en 2021, dont la moitié réservée à des familles de militaires. Un immeuble neuf n’a pas de puces à lui : elles y entrent avec un animal ou un meuble d’occasion. Dans une résidence récente, nous cherchons donc la source dans les affaires apportées et du côté de l’animal, avant de soupçonner le bâtiment.',
        photo: photoVille('saint-mande', 'hopital-begin.jpg', 'Bâtiment à dôme de l’hôpital d’instruction des armées Bégin, vu à travers sa grille', 'L’**hôpital Bégin**, avenue de Paris : dans les logements neufs bâtis sur son terrain, les puces arrivent avec un animal ou un meuble, jamais avec les murs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4pital_B%C3%A9gin_-_Saint-Mand%C3%A9_(FR94)_-_2021-12-02_-_1.jpg'),
      },
      {
        nom: 'Les squares au pied des résidences',
        texte: 'Entre les immeubles, de petits squares comme celui des **Ormes** ou celui des **Catalpas** alignent pelouses, haies basses et bancs. Les chats de passage s’y couchent à l’ombre, et des rongeurs peuvent nicher sous les massifs. Un chat qui rentre par la fenêtre d’un rez-de-chaussée, un chien qui flaire les haies : quelques puces suffisent, car une femelle dépose une vingtaine d’œufs chaque jour, soit un à deux milliers sur toute son existence. Pour les logements bas, nous contrôlons aussi les caves et les locaux communs où un animal errant a pu dormir.',
        photo: photoVille('saint-mande', 'square-des-ormes.jpg', 'Pelouses, haies basses et allée humide du square des Ormes, entouré de résidences', 'Le **square des Ormes** : sous ses haies basses, un chat de passage peut abandonner des œufs que votre chien rapportera.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Ormes_-_Saint-Mand%C3%A9_(FR94)_-_2021-01-23_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Saint-Mandé : les repérer sur l’animal, au sol et sur la peau',
    intro: 'Minuscule et vive, la puce disparaît dans le pelage avant qu’on ait pu l’observer. Ces quatre images vous aident à confirmer un soupçon ; un cliché net envoyé sur WhatsApp nous suffit pour vous répondre, gratuitement.',
    items: [
      {
        nom: 'L’insecte adulte, brun et sans ailes',
        texte: 'Longueur : **1 à 3 mm**. Couleur : brun foncé. Silhouette **aplatie latéralement**, idéale pour se faufiler entre les poils, et aucune aile. Ses pattes arrière le projettent à **18 cm** de hauteur et à **33 cm** devant lui. Qu’on les prélève sur un chien ou sur un chat, plus de **90 %** des spécimens récoltés appartiennent à l’espèce **puce du chat**. Les adultes ne pesant que **5 %** de la colonie, celui que vous croisez sur un plaid en cache bien d’autres.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : c’est elle qui se cache dans le pelage d’un chat d’intérieur comme d’un chien promené au bois, à Saint-Mandé.' },
      },
      {
        nom: 'La larve, qui fuit la lumière',
        texte: 'Blanchâtre, en forme de petit ver **sans pattes**, elle vit au ras du sol dans l’ombre : fond de corbeille, dessous de canapé, rainures du plancher. Elle forme **35 %** de la population. Sur une moquette, l’aspirateur n’en emporte que **15 à 27 %**, alors qu’il ramasse neuf œufs sur dix environ (Wikipédia, puce du chat) : faute de produit au sol, la génération suivante se prépare en silence.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : au fond d’une corbeille ou dans les rainures d’un plancher ancien, jamais accrochée au pelage.' },
      },
      {
        nom: 'Le cocon, abri du futur adulte',
        texte: 'Pour se métamorphoser, la larve s’entoure d’un **cocon** logé contre une plinthe, sous un meuble bas ou dans un angle. Ce stade, **10 %** de la population, réserve des surprises : au frais, l’insecte formé y reste **jusqu’à 12 mois**, et dans un logement inoccupé il peut ne sortir qu’au retour des habitants (université du Kentucky). Voilà pourquoi des puces se montrent encore une quinzaine de jours après notre passage, même avec un régulateur de croissance.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** blottis contre une plinthe : dans un pied-à-terre saint-mandéen clos depuis l’hiver, ils n’attendent qu’un pas sur le parquet.' },
      },
      {
        nom: 'Les boutons au bas des jambes',
        texte: 'Petites papules rouges, groupées, qui grattent, autour des chevilles et sur les mollets : la puce pique à la hauteur où elle atterrit. Moustiques et punaises de lit laissent des traces d’un autre aspect, comme le montre [notre comparatif des piqûres](/blog/piqures-punaise-puce-ou-moustique-difference). Une lésion qui s’infecte ou une réaction inhabituelle justifie de consulter un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** groupées en grappe : à hauteur de chevilles, là où l’insecte retombe après son bond.' },
      },
    ],
  },
  local: {
    titre: 'Saint-Mandé côté puces : logements fermés, chats d’intérieur et caves partagées',
    paras: [
      'Premier trait local : la part des appartements qui restent clos. En 2022, Wikipédia relève **9,1 %** de logements vides, plus **3,7 %** de résidences secondaires ou occasionnelles, quand le Val-de-Marne n’en compte que 2,1 % pour ces dernières. Un pied-à-terre où vivait un chat, un logement entre deux baux : les puces formées dorment dans leurs cocons tant que rien ne bouge, puis surgissent quand la porte se rouvre (université du Kentucky). Nos conseils pour ce cas : [que faire face aux puces après des vacances ou dans un logement vide](/blog/puces-retour-de-vacances-logement-vide).',
      'Deuxième trait : en appartement, le chat ne sort guère, et l’on s’imagine qu’il ne peut pas attraper de puces. Elles trouvent cependant d’autres chemins : un chien de retour du bois, l’ancien occupant et son animal, un fauteuil de brocante, un carton remonté de la cave. Une fois là, elles pondent où l’animal passe ses journées, et les œufs roulent au sol et dans les tissus.',
      'Troisième trait : des immeubles aux caves, cours et locaux à poubelles communs. D’après le NPIC, rongeurs et animaux sauvages figurent parmi les porteurs de puces. Des boutons dans un logement bas sans animal invitent donc à descendre au sous-sol : une [dératisation à Saint-Mandé](/deratisation/saint-mande) des parties communes, décidée avec le syndic, s’ajoute alors au traitement de l’appartement. D’autres hypothèses sont passées en revue dans [puces à la maison sans animal](/blog/puces-maison-sans-animal).',
      'Reste la météo. La commune connaît un climat océanique altéré, à l’hiver froid : dehors, la saison fraîche ralentit les puces. Mais un immeuble chauffé garde parquets et moquettes à bonne température, et le cycle complet, bouclé en 12 jours au mieux et en 174 au plus selon la chaleur et l’humidité, continue de tourner.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Saint-Mandé (94160) : les quatre temps de notre visite',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Un animal au foyer ? Un emménagement récent, un séjour loin de chez vous, une trouvaille de brocante ? Vos réponses orientent le traitement avant même que nous sonnions. Un cliché de l’insecte ou des boutons nous permet de valider le diagnostic et d’annoncer le tarif : **dès 120 € TTC** pour un appartement, devis à part pour une maison ou un commerce ([combien coûte un traitement anti-puces](/tarifs/puces)).' },
      { t: 'La visite pièce par pièce', x: 'Notre technicien part de l’endroit où dort l’animal, puis suit ses habitudes : canapé, tapis, dessous des lits, plinthes, jointures du plancher. En immeuble ancien, il descend à la cave et note les indices de rongeurs ; sous les toits, il inspecte les combles s’il y en a. Quand aucun animal ne vit là, c’est cette tournée qui désigne la source.' },
      { t: 'Produit, vapeur et textiles', x: 'Nous pulvérisons au sol, au bas des murs et sur les tissus un **insecticide professionnel couplé à un régulateur de croissance** : il tue les adultes et condamne œufs et larves à ne jamais grandir. La **vapeur sèche** prend le relais sur le canapé, les coussins et la couchette de l’animal. Le chien ou le chat reçoit son propre soin chez le vétérinaire, si possible à la même date.' },
      { t: 'Le suivi des semaines suivantes', x: 'Durant une quinzaine de jours, des adultes quittent encore les cocons tissés avant notre venue. Aspirez quotidiennement ou un jour sur deux, videz le sac hors de chez vous et ne lessivez pas les carrelages à grande eau. Des puces encore actives après **4 semaines** ? Nous repassons **si besoin**, au titre de la **garantie 1 an**. Une attestation est laissée pour le propriétaire ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Saint-Mandé (94160) : cinq histoires d’appartements',
    cas: [
      { t: 'Le pied-à-terre rouvert après l’hiver', x: 'Un appartement occupé quelques semaines par an, où le chat de la famille a séjourné l’été précédent. Le soir du retour, les boutons se multiplient au salon : les adultes attendaient au frais dans leurs cocons. Nous traitons chaque pièce où circulait l’animal, pas seulement celle où l’on est piqué, et laissons un calendrier d’aspiration pour la quinzaine qui suit.' },
      { t: 'Le chien qui rentre du bois', x: 'Promené matin et soir autour du lac, le chien se gratte malgré sa pipette. Le vétérinaire révise la protection ; de notre côté, nous traitons l’appartement, où des semaines de ponte ont rempli de larves et de cocons la corbeille, le paillasson et le canapé. Sans ce volet, l’animal se réinfeste chez lui.' },
      { t: 'Un rez-de-chaussée piqué, sans animal', x: 'Ni chien ni chat dans l’appartement, et des chevilles constellées de boutons. Dans un immeuble ancien, nous descendons à la cave : des indices de rongeurs ou le passage d’un chat errant expliquent ces puces. Nous traitons l’appartement, transmettons nos constats au syndic, et nous l’orientons vers une intervention contre les [souris à Saint-Mandé](/souris/saint-mande) si nécessaire.' },
      { t: 'Le studio repris près de la ligne 1', x: 'Le nouveau locataire découvre des boutons dès sa première semaine dans un studio pourtant impeccable. Son prédécesseur avait un chat. Nous traitons sols et tissus, rédigeons une attestation, et le locataire adresse un courrier à son propriétaire, tenu par la loi de livrer un logement sans parasites.' },
      { t: 'Le fauteuil de brocante', x: 'Depuis l’arrivée d’un fauteuil ancien au salon, les piqûres se succèdent. Vapeur sèche et insecticide sur le meuble, puis sur le sol alentour, règlent l’affaire. Pour la prochaine trouvaille : aspirateur minutieux et quelques jours de quarantaine sur le balcon.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Saint-Mandé : locataire, propriétaire ou syndic, qui règle la facture ?',
    paras: [
      'Selon l’article 6 de la loi du 6 juillet 1989, le bailleur loue un logement que n’infestent ni nuisibles ni parasites, et les critères du logement décent écartent la présence d’animaux nuisibles (service-public.fr). Si des puces piquent dès l’emménagement alors que vous n’avez pas d’animal, le traitement revient donc en principe au **propriétaire**. Prévenez-le par courrier, photos des boutons et date d’arrivée à l’appui.',
      'Quand les puces viennent de votre propre chien ou chat, en cours de bail, la dépense vous revient en principe. La situation s’inverse si l’origine est collective : rongeurs au sous-sol, chat errant installé dans une cour ou un local. Dans une ville d’immeubles, c’est alors au **syndic**, ou au bailleur, d’organiser le traitement des parties communes, une désinsectisation que la réglementation range dans les **charges récupérables** auprès des locataires.',
      'Notre attestation mentionne les pièces traitées, les produits utilisés et la source probable : un document utile face au propriétaire, à l’agence ou au conseil syndical. Pour le détail des règles, lisez [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’un traitement contre les puces dans un appartement de Saint-Mandé ?', a: 'Comptez **120 € TTC** minimum pour un appartement, avec un devis gratuit établi avant tout déplacement. Maison, local professionnel ou infestation touchant plusieurs logements : le montant est fixé sur devis ([nos prix pour les puces](/tarifs/puces)).' },
    { q: 'Venez-vous en urgence à Saint-Mandé, un soir de semaine ou un dimanche ?', a: 'Oui. Nous partons de Saint-Maurice chaque jour de la semaine, soirées et week-ends inclus. Signalez au téléphone un nourrisson piqué ou un déménagement prévu le lendemain : le créneau en tiendra compte.' },
    { q: 'Mon chien fait le tour du lac de Saint-Mandé chaque jour : peut-il en revenir avec des puces ?', a: 'C’est possible dans les allées ombragées et près de l’eau, au contact d’autres animaux ; les pelouses brûlées de soleil s’y prêtent peu, la chaleur desséchant les jeunes puces. Voyez avec votre vétérinaire la protection qui convient, et surveillez son coussin.' },
    { q: 'Mon pied-à-terre de Saint-Mandé est resté fermé des mois : pourquoi des piqûres dès le premier soir ?', a: 'Au frais, l’insecte formé patiente jusqu’à **12 mois** dans son cocon, d’après l’université de Californie, et l’université du Kentucky observe qu’il peut attendre le retour des occupants pour sortir. Le jour de votre retour, aspirez toutes les pièces et sortez le sac ; si les boutons continuent, appelez-nous.' },
    { q: 'Je viens de m’installer près de la station Bérault et mes chevilles sont couvertes de boutons : que faire ?', a: 'Sans animal chez vous, pensez d’abord au locataire précédent : l’université du Kentucky explique qu’un logement vacant peut retenir ses puces au cocon jusqu’à l’arrivée de nouveaux habitants. Photographiez les boutons, conservez la date d’entrée et écrivez au propriétaire.' },
    { q: 'J’habite un immeuble ancien de la chaussée de l’Étang : la cave doit-elle être inspectée ?', a: 'Oui, en particulier si vous vivez en bas de l’immeuble ou si vous n’avez pas d’animal. Un sous-sol visité par des rongeurs ou un chat errant peut expliquer vos puces ; nous le contrôlons pendant la visite, avec l’accord du syndic.' },
    { q: 'Notre chat n’a jamais mis une patte dehors : d’où viennent ses puces ?', a: 'D’un autre animal de la maison, d’un ancien occupant, d’un meuble d’occasion ou de rongeurs présents dans l’immeuble. Pendant que le vétérinaire s’occupe du chat, nous traitons l’appartement, griffoir, corbeille et rebord de fenêtre inclus dans la tournée.' },
    { q: 'Peut-on trouver des puces dans un logement neuf près de l’hôpital Bégin ?', a: 'Oui : le bâtiment n’en abrite pas au départ, mais un animal, un tapis ou un canapé arrivés avec le déménagement suffisent. Nous cherchons alors l’origine dans vos affaires et du côté de l’animal plutôt que dans les murs.' },
    { q: 'Les chats qui dorment dans les squares saint-mandéens peuvent-ils me ramener des puces ?', a: 'Ils en laissent là où ils se couchent : sous une haie, sur un muret, dans une cour. Un chat qui entre par une fenêtre basse, ou votre chien qui renifle ces recoins, peut ensuite les ramener. Un chat installé dans les parties communes se signale au gestionnaire.' },
    { q: 'Le vieux parquet de mon appartement, dans un immeuble ancien de Saint-Mandé, abrite-t-il des puces ?', a: 'Les jointures entre les lames protègent œufs, larves et cocons de la brosse de l’aspirateur. Nous y appliquons le produit en insistant sur les fentes et le bas des plinthes ; ensuite, passez le suceur plat dans ces interstices quotidiennement ou un jour sur deux.' },
    { q: 'Les caves de ma copropriété saint-mandéenne sont en cause : à qui de jouer ?', a: 'Au syndic, puisque les caves relèvent des parties communes. Adressez-lui un courrier illustré et demandez une recherche de l’origine (rongeurs, chat installé). Votre appartement fait l’objet d’un traitement distinct si les puces y sont montées.' },
    { q: 'Doit-on avertir ses voisins de palier en cas de puces ?', a: 'Oui si l’origine peut être collective : chat qui passe d’un logement à l’autre, rongeurs dans le bâtiment, chat errant installé dans la cour. Des voisins piqués eux aussi désignent les parties communes, donc le syndic.' },
    { q: 'Aquarium, chat, enfants : comment s’organiser le jour du traitement ?', a: 'Faites sortir l’animal pendant la pulvérisation et le séchage, couvrez l’aquarium en arrêtant sa pompe, et attendez des sols bien secs avant de laisser un enfant y jouer. Le technicien vous indique quand revenir, selon le produit utilisé.' },
    { q: 'Pourquoi des puces réapparaissent-elles juste après la visite du technicien ?', a: 'Pendant une quinzaine de jours, des adultes quittent encore des cocons formés avant le traitement (université de Californie). C’est attendu : continuez d’aspirer chaque jour ou un jour sur deux. Passé 4 semaines, prévenez-nous.' },
    { q: 'Faut-il se séparer d’un canapé ou d’un tapis infestés ?', a: 'Rarement. Vapeur sèche et insecticide traitent les tissus d’ameublement, et tout ce qui va en machine se lave à 60 °C. Jeter un canapé sans traiter le reste ne sert à rien : l’essentiel des puces vit dans les sols.' },
    { q: 'Une puce avalée peut-elle donner des vers à un animal ou à un enfant ?', a: 'Oui, indirectement : l’animal qui gobe une puce en se toilettant peut héberger le ténia **Dipylidium caninum** ; l’enfant n’est touché que rarement. En cas de doute, consultez le vétérinaire pour l’animal et un médecin pour l’enfant ; supprimer les puces interrompt la transmission.' },
    { q: 'L’hiver suffit-il à calmer les puces dans un appartement chauffé ?', a: 'Non. Si le froid les freine dehors, un logement chauffé garde des sols tièdes où le cycle suit son cours. Une infestation constatée en décembre réclame le même traitement qu’en plein été.' },
    { q: 'Des boutons uniquement aux jambes : est-ce forcément une affaire de puces ?', a: 'C’est un bon indice, la puce ne sautant guère au-delà de 18 cm, mais pas une preuve. Piégez l’insecte sur un ruban adhésif et photographiez-le : nous l’identifions sans frais, et l’outil [identifier un nuisible](/identifier-nuisible) peut vous aider. Votre **exterminateur** saura ensuite quoi traiter.' },
    { q: 'Vos techniciens couvrent-ils aussi les communes qui bordent Saint-Mandé ?', a: 'Oui : à [Vincennes](/puces/vincennes), dans les [12e](/puces/paris-12) et [20e](/puces/paris-20) arrondissements de Paris, à Montreuil, côté [Seine-Saint-Denis](/puces/seine-saint-denis), et sur l’ensemble du [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Quelles photos joindre à une demande de devis ?', a: 'L’insecte si vous parvenez à le capturer, les boutons, la couchette de l’animal, le revêtement de sol. Précisez la surface, l’éventuel animal et l’adresse, puis expédiez le tout par WhatsApp. Le **07 68 07 72 19** répond aussi, et l’estimation est offerte.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_SM,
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
      titre: 'Se débarrasser des puces à Saint-Mandé (94160) : sept repères',
      points: [
        '**Tarif** : appartement à partir de 120 € TTC, maison ou commerce sur devis ([détail des prix](/tarifs/puces)).',
        '**Les sols avant l’animal** : neuf puces sur dix, et même davantage, vivent hors du pelage, dans l’habitat.',
        '**Une origine à trouver** : animal, ancien occupant, pied-à-terre rouvert, meuble chiné, rongeurs des caves.',
        '**Insecticide professionnel et régulateur de croissance** pulvérisés sur parquets et tissus, canapé passé à la vapeur.',
        '**Animal soigné par le vétérinaire** à la même date que le logement.',
        '**Aspirateur chaque jour** pendant une quinzaine ; en cas de besoin, nouvelle visite couverte un an.',
        '**Urgence** : départ de Saint-Maurice sept jours sur sept, tard le soir compris ; véhicule sans logo sur demande.',
      ],
    },
    barometre: 'Taille de l’insecte, hauteur de saut, rythme de ponte, durée du cycle, rendement de l’aspirateur : les chiffres de cette page s’appuient sur des sources publiques listées plus bas. Vue d’ensemble dans [les puces, tout savoir](/blog/puces-tout-savoir) et sur notre page [service puces](/services/puces).',
    interventionNote: 'Pour comprendre pourquoi nous visons surtout les sols, suivez [le cycle de vie de la puce](/blog/cycle-de-vie-puce), de l’œuf jusqu’au cocon.',
    methodes: {
      titre: 'Contre les puces à Saint-Mandé : ce que fait chaque méthode d’élimination',
      intro: 'Œufs, larves, cocons et adultes occupent des recoins distincts et ne cèdent pas aux mêmes moyens : nous associons donc plusieurs méthodes et vous expliquons à quoi sert chacune.',
      items: [
        { t: 'Le produit au régulateur de croissance', x: 'Appliqué par un technicien Certibiocide sur parquets, plinthes et tissus, il élimine les adultes et interrompt la croissance des stades jeunes : c’est lui qui atteint ce que l’œil ne voit pas.' },
        { t: 'La vapeur sèche', x: 'Brûlante, presque sans eau, cette vapeur assainit coussins, canapé, matelas et corbeille de l’animal, là où l’on préfère réduire la pulvérisation.' },
        { t: 'L’aspirateur', x: 'Il avale neuf œufs sur dix, mais moins d’une larve sur trois : précieux avant et après notre passage, il ne remplace pas le produit.' },
        { t: 'La machine à 60 °C', x: 'Plaid, draps, housses et couverture de l’animal se lavent à 60 °C la veille de notre venue ; le reste reçoit la vapeur.' },
        { t: 'Les fumigènes, à oublier', x: 'L’université du Kentucky les déconseille contre les puces : mieux vaut viser directement les fentes du plancher et le dessous des meubles, où se tapissent larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier vos puces à notre société de désinsectisation à Saint-Mandé',
      items: [
        { t: 'Un tarif connu d’avance', x: 'Pour un appartement, à partir de 120 € TTC ; ailleurs, une estimation gratuite sur photo, communiquée avant de vous déplacer.' },
        { t: 'Une origine identifiée', x: 'Animal, locataire précédent, logement fermé, rongeurs, meuble chiné : sans s’attaquer à la cause, on revoit les puces. Nous la recherchons systématiquement.' },
        { t: 'L’appartement entier', x: 'Chaque pièce où passe l’animal, ses tissus et sa couchette, et pas seulement la chambre où l’on se réveille piqué.' },
        { t: 'Des techniciens Certibiocide', x: 'Des produits professionnels autorisés, des gestes maîtrisés et des consignes claires pour enfants et animaux.' },
        { t: 'Un passage discret', x: 'Sur demande, un véhicule sans logo : dans un immeuble où chacun se croise, cela compte.' },
        { t: 'Un engagement écrit', x: 'Garantie d’un an, nouveau passage si besoin, attestation pour le propriétaire, l’agence ou le syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Saint-Mandé : préparer l’appartement contre les puces',
      faire: [
        'Passer l’**aspirateur** dans toutes les pièces, plinthes et dessous de lits compris, puis descendre le **sac noué** dans une poubelle de la rue ou de la cour.',
        'Mettre à **60 °C** draps, housses, plaids et couverture de l’animal.',
        'Fixer chez le **vétérinaire** un rendez-vous à la même date que notre passage.',
        'Dégager le **plancher** : jouets, sacs, chaussures et cartons.',
        'Prévoir l’accès à la **cave** et prévenir le gardien ou le syndic si besoin.',
      ],
      eviter: [
        'Les **diffuseurs** et fumigènes de supermarché.',
        'Lessiver les sols à **grande eau** la veille.',
        'Changer de pièce la **couchette** de l’animal, ce qui agrandit la zone à traiter.',
        'Négliger le **soin vétérinaire** de l’animal en misant sur le seul traitement du logement.',
        'Ranger à la **cave** des tissus infestés : les puces les y attendront.',
      ],
      note: 'Des boutons sans animal à la maison ? Notre article [puces à la maison sans animal](/blog/puces-maison-sans-animal) vous éclaire, et une photo nous aide à trancher.',
    },
    tarifsIntro: 'À Saint-Mandé, le prix d’un traitement anti-puces varie selon la surface de l’appartement, le nombre de pièces où vit l’animal et le revêtement (parquet ancien, moquette, carrelage). Vous le connaissez sur photo ou au téléphone, avant que nous ne venions.',
    garantie: {
      titre: 'Des puces encore là après le traitement à Saint-Mandé ? Ce que prévoit la garantie',
      paras: [
        'Croiser quelques puces dans les semaines suivantes n’a rien d’anormal : des adultes émergent pendant une quinzaine de jours ; l’université du Kentucky note que certaines peuvent se montrer quelques semaines. Gardez le rythme d’aspiration et laissez agir le produit.',
        'Si elles persistent plus de **4 semaines**, un nouveau traitement peut s’imposer. Pendant **un an**, nous repassons constater et retraiter si besoin, après avoir cherché ce qui entretient l’infestation : animal sans protection, rongeurs au sous-sol, pièce oubliée.',
      ],
    },
    pros: {
      titre: 'Syndics, agences et propriétaires de Saint-Mandé : les puces à l’échelle de l’immeuble',
      intro: 'Dans une commune d’immeubles, les puces débordent parfois d’un seul logement. Nous intervenons sur devis, avec un compte rendu et une attestation après chaque visite.',
      items: [
        { t: 'Syndics de copropriété', x: 'Caves, cours, locaux communs : recherche de l’origine (rongeurs, chat installé), traitement des parties communes et des lots concernés, articulation avec la dératisation.' },
        { t: 'Agences et gestion locative', x: 'Traitement d’un appartement entre deux baux lorsque l’occupant sortant avait un animal, attestation à verser au dossier.' },
        { t: 'Propriétaires de pieds-à-terre', x: 'Contrôle et traitement d’un logement occupé par intermittence, avant votre retour ou l’arrivée d’un locataire.' },
        { t: 'Métiers de l’animal', x: 'Toilettage, garde, pension : suivi des sols et des tissus, programmé en dehors des heures d’ouverture.' },
      ],
    },
    prevention: {
      titre: 'Saint-Mandé : cinq habitudes pour que les puces ne reviennent pas',
      items: [
        { t: 'Une protection sans trou', x: 'Le produit choisi avec votre vétérinaire, renouvelé à la bonne date, protège l’animal et, par ricochet, votre intérieur.' },
        { t: 'L’aspirateur en routine', x: 'Sols, plinthes, canapé et corbeille : en emportant les œufs, il coupe le cycle avant le stade larvaire.' },
        { t: 'Une couchette propre', x: 'Couverture et coussin de l’animal passent en machine à 60 °C chaque semaine.' },
        { t: 'Le retour de balade', x: 'Après une sortie au bois, un coup de brosse sur le balcon ou le palier limite ce que le chien rapporte au salon.' },
        { t: 'L’œil sur les caves', x: 'Toute trace de souris ou de rat dans les parties communes se signale au syndic, avant que des puces ne remontent dans les étages.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Saint-Mandé (94160) : une société de désinsectisation disponible 7j/7',
      paras: [
        'Un nourrisson couvert de boutons, une installation repoussée, un parent âgé privé de sommeil : ces **urgences** passent devant, y compris tard le soir et le week-end.',
        'Photo par WhatsApp ou appel au **07 68 07 72 19** : vous obtenez prix et horaire. Notre **exterminateur de puces** part de Saint-Maurice équipé d’un pulvérisateur et d’un générateur de vapeur, de quoi traiter l’appartement entier en une seule visite.',
      ],
    },
    mairieNote: 'Rongeurs ou chat errant dans les parties communes, à l’origine de vos puces ? Le premier interlocuteur est le **syndic**, ou le **bailleur** en location. Pour un souci sur la voie publique, adressez-vous à la **mairie de Saint-Mandé** ; pour le bois et son lac, à la **Ville de Paris**, qui en a la charge.',
  },
}

export default fiche
