// Fourmis à Fontenay-sous-Bois : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/fontenay-sous-bois.txt (Wikipédia).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94033', 'Fontenay-sous-Bois')
const WIKI_VILLE = wiki('Fontenay-sous-Bois', 'plateau de Belleville, sources et argile, carrières, marais, quartiers, Val de Fontenay, logement, transports, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Fontenay tient son nom des sources qui jaillissaient de l’argile de son coteau. Il en reste des pentes, des caves fraîches, des murets de pierre et une lisière boisée. Une colonne noire qui sort d’un muret de pierres sèches, quelques fourmis blondes dans une tour des Larris en février, de la sciure sous l’escalier de cave d’une maison de Fontenay-Bois : chaque versant a son espèce. Nous l’identifions, puis nous visons la reine.',
  societe: {
    titre: 'Société de désinsectisation à Fontenay-sous-Bois (94120) : des fourmis entre le bois, le coteau et les tours',
    paras: [
      'Commune la plus septentrionale du Val-de-Marne, Fontenay-sous-Bois compte **53 757 habitants** sur **5,56 km²**, soit **9 669 au km²** selon l’Insee. Elle s’adosse à la pointe du **plateau de Belleville**, une ligne de crête orientée du nord-ouest au sud-est qui partage les eaux entre Seine et Marne ; de part et d’autre, de fortes pentes descendent vers le **bois de Vincennes** et vers l’A86. L’altitude y varie de 44 à 111 mètres. En 2021, d’après Wikipédia, **75,7 %** des logements étaient des appartements et **23,5 %** des maisons.',
      'Wikipédia décrit une ville de contrastes, des maisons cossues qui touchent le bois jusqu’au grand ensemble des **Larris**, « ville verticale ». Les fourmis suivent ce relief social et géographique : colonies de jardin et de muret dans les quartiers de maisons, espèce d’intérieur possible dans les tours chauffées, cuisines professionnelles au **Val de Fontenay**. Notre **société de désinsectisation** commence par situer votre cas sur cette carte, parce que l’appât et le périmètre du traitement en dépendent.',
      'Depuis notre base de **Saint-Maurice**, nous rejoignons Fontenay par l’A86, qui dessert l’est de la ville, sept jours sur sept et jusqu’en soirée. Nous y traitons aussi les [punaises de lit](/punaises-de-lit/fontenay-sous-bois), les [cafards](/cafards/fontenay-sous-bois), les [puces](/puces/fontenay-sous-bois), les [acariens](/acariens/fontenay-sous-bois), les [nids de guêpes](/destruction-nid-guepes/fontenay-sous-bois) et les rongeurs ([dératisation à Fontenay-sous-Bois](/deratisation/fontenay-sous-bois)).',
    ],
  },
  chiffres: [
    { valeur: '23,5 %', texte: 'des logements fontenaysiens sont des maisons individuelles (Wikipédia, 2021) : jardins, terrasses, caves et boiseries, le terrain de la fourmi noire comme celui de la charpentière.', source: WIKI_VILLE },
    { valeur: '9 669 hab/km²', texte: 'à Fontenay-sous-Bois d’après l’Insee : entre maisons accolées du coteau et tours des Larris, une colonie trouve vite le chemin d’un logement voisin.', source: GEO },
    { valeur: '20 ans', texte: 'à peu près, l’espérance de vie d’une reine de fourmi noire des jardins ; en laboratoire, le record atteint 28 ans et 8 mois. Elle repeuple la colonie aussi longtemps qu’elle pond : c’est elle que l’appât doit atteindre.', source: WIKI_LASIUS },
    { valeur: 'mai-juin', texte: 'le pic d’envol des ailés de la fourmi charpentière, qui peut se prolonger jusqu’en août. Des ailés de grande taille qui sortent d’un mur au printemps peuvent signaler un nid logé dans le bois de la maison.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Fontenay-sous-Bois : du village aux Larris, cinq versants et cinq problèmes',
    intro: 'Organisée autour d’une colline, la ville accole des quartiers qui se ressemblent peu : **le Val**, **les Rigollots**, **le village**, **le Plateau**, **Fontenay-Bois**, sans oublier **les Larris** et **les Alouettes**. Sol, exposition, âge du bâti : tout change d’un versant à l’autre, et la méthode avec.',
    zones: [
      {
        nom: 'Le village, la mairie et le souvenir des fontaines',
        texte: 'L’hôtel de ville occupe l’emplacement de l’ancien château seigneurial, abattu en 1817, et la fontaine d’Emeris y coulait jadis ; non loin, celle de l’ancienne place d’Armes a été réinstallée en 2002. Autour de la mairie et du **marché Moreau-David**, le vieux Fontenay garde des caves anciennes, des cours et des commerces de bouche. Une cave humide où pourrit une marche de bois attire la charpentière ; une réserve d’épicerie ou une boulangerie attire la fourmi noire, venue d’une cour.',
        photo: photoVille('fontenay-sous-bois', 'parc-de-l-hotel-de-ville.jpg', 'Pelouses, arbres et bassin du parc de l’Hôtel-de-Ville à Fontenay-sous-Bois', 'Le **parc de l’Hôtel-de-Ville** et son bassin : sous les pelouses du centre, les colonies vivent sans gêner, jusqu’à ce qu’elles trouvent une cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_H%C3%B4tel_Ville_-_Fontenay-sous-Bois_(FR94)_-_2021-06-18_-_2.jpg'),
      },
      {
        nom: 'Les Larris, la « ville verticale »',
        texte: 'Au nord du Val, le **grand ensemble des Larris** empile des centaines de logements dans des tours chauffées tout l’hiver, avec gaines, colonnes et locaux communs. C’est le type de bâtiment où l’on apprend à reconnaître la pharaon, fourmi qui ne sort jamais : une piste blonde autour d’un évier en janvier la désigne. À l’inverse, des fourmis noires plus grandes, au deuxième étage, montent en général d’une jardinière de balcon. Les deux cas ne se traitent pas pareil, d’où la photo préalable.',
        photo: photoVille('fontenay-sous-bois', 'quartier-des-larris.jpg', 'Les immeubles du grand ensemble des Larris, vus de l’avenue Victor-Hugo à Fontenay-sous-Bois', 'Les **tours des Larris** vues de l’avenue Victor-Hugo : dans des immeubles chauffés comme ceux-ci, c’est la pharaon, minuscule et blonde, qu’il faut savoir reconnaître.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Quartier_Larris_depuis_Avenue_Victor_Hugo_Fontenay_Bois_4.jpg'),
      },
      {
        nom: 'Le Plateau, ses anciennes carrières et ses murets de pierre',
        texte: 'Sous 10 % du territoire s’étendent d’**anciennes carrières**, où l’on tirait gypse (pour le plâtre) et calcaire jusqu’en 1928. Sur le plateau, la mare aux Marchais a laissé place à la place Michelet. L’éco-parc des Carrières, avec son muret de pierres sèches et sa parcelle de vigne, résume un paysage que l’on retrouve dans les jardins du coteau : pierres chauffées au soleil, joints creux, herbes sèches. Lasius et Tetramorium adorent ces murets ; elles n’en sortent vers la maison que si un seuil leur ouvre la voie.',
        photo: photoVille('fontenay-sous-bois', 'eco-parc-des-carrieres.jpg', 'Un muret de pierres sèches et des herbes sèches le long d’une allée de l’éco-parc des Carrières à Fontenay-sous-Bois', 'Le **muret de pierres sèches de l’éco-parc des Carrières** : entre ces pierres chauffées par le soleil, les colonies de fourmis trouvent un nid parfait.', 'Oladeniro', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_Vigne_-_EcoParc_des_Carrieres_Fontenay_sous_Bois_1.JPG'),
      },
      {
        nom: 'Fontenay-Bois, sur la pente qui mène au bois de Vincennes',
        texte: 'Au sud-ouest, les maisons et villas de **Fontenay-Bois** descendent la pente jusqu’à la lisière du **bois de Vincennes**, avec jardin, cave et sous-sol. Haies, palissades et abris de jardin y exposent leur bois aux intempéries. Sous un lierre épais, une palissade sèche mal ; au bas d’une pente, une cave peut garder l’humidité. Deux situations où la charpentière s’installe, pendant que la fourmi noire, partie de la pelouse, explore la cuisine.',
        photo: photoVille('fontenay-sous-bois', 'vergers-de-l-ilot.jpg', 'La palissade en bois couverte de lierre et les arbres fruitiers en fleur des vergers de l’Îlot à Fontenay-sous-Bois', 'Aux **vergers de l’Îlot**, une palissade de bois sous le lierre : ce genre de clôture, qui reste humide, est à surveiller dans les jardins de la lisière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vergers_%C3%8Elot_Fontenay_Bois_1.jpg'),
      },
      {
        nom: 'Le Val de Fontenay et les Alouettes, sur les terres basses',
        texte: 'Né dans les années 1970 et 1980 sur la partie la plus basse de la ville, là où l’on cultivait la pomme de terre **Belle de Fontenay**, le **Val** réunit logements denses, bureaux, un centre commercial régional, des hôtels et les gares des **RER A et E**. Au nord-est, les **Alouettes** occupent une ancienne prairie humide de prés, de pâtures et d’oseraies, dont témoignent la rue des Marais ou la rue des Joncs-Marins. Pavés enherbés, platelages de bois, cuisines d’hôtel et de restaurant d’entreprise : les fourmis y trouvent abri et nourriture.',
        photo: photoVille('fontenay-sous-bois', 'square-dalayrac.jpg', 'Les massifs, les pavés enherbés et le platelage en bois du square Dalayrac à Fontenay-sous-Bois', 'Au **square Dalayrac**, pavés enherbés et platelage en bois : le décor qu’affectionne la fourmi des gazons, ici comme sous les terrasses privées.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Dalayrac_Fontenay_Bois_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Fontenay-sous-Bois : quelle espèce, quel nid, quel traitement ?',
    intro: 'Muret du plateau, tour des Larris, cave de Fontenay-Bois : chacun de ces lieux héberge une fourmi différente, et l’appât qui séduit l’une laisse l’autre de marbre. Photographiez l’insecte près d’une pièce de monnaie et comparez-le à ces quatre profils.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Mesurant **3 à 5 mm**, sombre, elle bâtit sous terre ou sous une pierre des colonies de **5 000 à 15 000 ouvrières** au fil des saisons, autour d’une reine qui peut atteindre une **vingtaine d’années**. Murets de pierres sèches, pelouses, potagers, pieds de haie : à Fontenay, les nids ne manquent pas. Au printemps, ses colonnes gagnent les cuisines de plain-pied en quête de sucre.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins**, reine des murets et des potagers du coteau fontenaysien.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Toute petite (**1,5 à 2,5 mm**) et d’un **jaune pâle** presque transparent, elle ne niche jamais au jardin. Sa vie entière se déroule dans des **bâtiments chauffés**, qu’il s’agisse d’immeubles, de résidences ou d’hôpitaux : derrière une plinthe, dans un doublage, autour d’une canalisation. Les sprays ne tuent que les ouvrières touchées et laissent le nid intact ; il faut un gel spécifique, posé partout où elle se montre.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une tour chauffée des Larris ou un grand bâtiment du Val, c’est l’espèce à identifier quand la piste dure tout l’hiver.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Avec **7 à 15 mm** pour l’ouvrière et près de **19 mm** pour la reine, elle impressionne. Elle ne dévore pas le bois : elle y découpe des loges, à condition qu’il soit **humide ou abîmé**. Envol des ailés surtout en **mai et juin**, parfois en août. Le petit cône de sciure sous une marche, une palissade ou un poteau la trahit.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière**, à chercher dans les caves et les palissades humides des maisons de Fontenay-Bois.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite et **brun foncé**, elle s’installe sous les **pavés**, les **dalles**, les pelouses et les platelages posés au sol. Ses déblais forment des cônes de sable fin entre les joints. Elle reste dehors tant qu’aucune fissure ne lui ouvre le rez-de-chaussée.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons**, sous les pavés enherbés et les terrasses dallées, du Val aux Alouettes.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Fontenay-sous-Bois : argile, sources disparues et pentes au soleil',
    paras: [
      'C’est l’**argile imperméable**, visible à flanc de coteau, qui faisait jaillir les sources de Fontenay, au point que la ville a pris pour devise « Querno Sub Tegmine Fontes », « sous la ramure d’un chêne, les fontaines ». Ces sources ont disparu au XXe siècle avec l’urbanisation, et la commune ne compte plus aucun cours d’eau ; seules la rue du Ruisseau ou la rue des Rieux en gardent la trace. Mais sur un coteau argileux, une cave ou un vide sanitaire peut rester humide : c’est là que nous cherchons d’abord les bois creusés par la charpentière.',
      'La ligne de crête du plateau sépare deux versants, l’un tourné vers le bois au sud-ouest, l’autre vers le nord. Talus herbeux, murets, jardins en pente prennent le soleil et se réchauffent vite au printemps, ce que les colonies de plein air apprécient. Aucune raison de les combattre au jardin : l’université du Kentucky rappelle qu’elles ameublissent le sol et éliminent les débris. On n’agit que si elles franchissent le seuil ou s’en prennent à une structure de la maison.',
      'Météo-France range Fontenay dans un climat **océanique altéré**, aux hivers froids et aux printemps peu pluvieux. Entre décembre et février, les colonies du dehors s’engourdissent. Une piste qui ne faiblit pas en plein hiver, dans une tour des Larris, un hôtel ou un immeuble de bureaux du Val, provient très probablement d’une espèce logée à l’intérieur, et la pharaon arrive en tête des suspects.',
      'Jusqu’aux années 1970, la partie basse de la ville était agricole ; la vigne de l’éco-parc des Carrières et les vergers de quartier rappellent ce passé. Potagers et vergers abritent des fourmis utiles. Le problème naît au contact de la maison : paillage plaqué contre le mur, bac à fleurs sur le seuil, lierre qui monte jusqu’aux fenêtres. L’université de Californie recommande de libérer ces abords, ce qui prolonge l’effet de tout traitement anti-fourmis.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Fontenay-sous-Bois (94120) : notre protocole en quatre étapes',
    etapes: [
      { t: 'L’identification sur photo', x: 'Vous nous envoyez l’image d’une ouvrière à côté d’une pièce, et celle de son trajet. Nous en déduisons l’espèce probable, Lasius, pharaon, charpentière ou Tetramorium, et vous annonçons le prix : **dès 120 € TTC** pour un appartement, sur devis gratuit pour une maison, un jardin, un hôtel ou des bureaux ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'La traque de l’entrée et du nid', x: 'Le technicien suit la colonne à rebours : fente de plinthe, rail de baie, traversée de tuyau, prise, seuil. Dans une maison du coteau, il descend à la cave, examine escaliers et étagères en bois, sonde les murets et les dalles du jardin ; dans une tour, il regarde gaines et colonnes.' },
      { t: 'Le gel qui remonte la colonie', x: 'Sur le trajet, nous déposons en gouttes un **gel appât professionnel dont la formule correspond à l’espèce**. Les ouvrières le chargent et le rapportent ; il passe ensuite d’individu en individu jusqu’à la reine, ce qui permet l’élimination de la colonie. Le nid repéré, dans une boiserie ou sous une pierre, reçoit en plus un traitement localisé. Techniciens **Certibiocide**.' },
      { t: 'Colmatage et suivi', x: 'Nous bouchons les entrées faciles à fermer et notons les autres. Les premiers résultats tombent en général sous **48 h** ; une colonie ancienne réclame parfois plusieurs semaines, avec un second passage si besoin. **Garantie 1 an**, attestation pour votre propriétaire, votre copropriété ou les services sanitaires.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Fontenay-sous-Bois (94120) : cinq interventions types',
    cas: [
      { t: 'Une colonne qui sort du muret du jardin', x: 'Sur le plateau, les fourmis noires quittent un muret de pierres sèches, traversent la terrasse et passent sous la porte-fenêtre. Nous posons le gel sur le trajet, traitons les joints du muret proches de la maison, et laissons le reste du jardin tranquille.' },
      { t: 'Des fourmis blondes dans une tour chauffée', x: 'Elles rôdent autour de l’évier et de la baignoire en plein février, et le voisin du dessous s’en plaint aussi. La pharaon est probable : gel sans pulvérisation, puis compte rendu pour le bailleur, qui doit traiter les logements touchés en même temps.' },
      { t: 'La salle des petits-déjeuners d’un hôtel du Val', x: 'Une piste longe le buffet jusqu’aux confitures. Intervention après le service, appâts placés hors de portée de la clientèle, entrées repérées et fermées, attestation pour les contrôles d’hygiène.' },
      { t: 'De la sciure sous l’escalier de cave, à Fontenay-Bois', x: 'Dans une maison en pente vers le bois, un petit tas de copeaux s’accumule sous une marche, et de grosses fourmis sombres circulent. Traitement de la marche creusée, puis conseils : aérer, supprimer l’arrivée d’eau, remplacer le bois atteint.' },
      { t: 'Une réserve près du marché Moreau-David', x: 'Cagettes de fruits, sacs de sucre, cartons : une colonie venue de la cour a trouvé le chemin de la réserve. Gel posé loin des denrées, seuil calfeutré, conseils de stockage, attestation remise au commerçant.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Fontenay-sous-Bois : propriétaire, locataire, bailleur ou syndic, qui paie ?',
    paras: [
      'D’après Wikipédia, Fontenay respecte l’obligation de la loi SRU de compter au moins 25 % de logements sociaux parmi ses résidences principales : bailleurs sociaux, syndics de copropriété et propriétaires de maison se partagent donc la question. Côté location, tout découle de l’article 6 de la loi de 1989 sur les rapports locatifs : le logement doit être **décent**, ce qui, selon service-public.fr, exclut nuisibles et parasites.',
      'Une colonie présente avant votre arrivée, ou entrée par un défaut du bâti (cave humide, boiserie pourrie, joints ouverts), est en principe à la charge du **propriétaire**. Quand la pharaon se répand dans plusieurs logements d’une tour, ou que les fourmis sortent du hall et des gaines, la commande d’une intervention globale incombe au **bailleur** ou au **syndic**, et ce qui touche les parties communes peut être refacturé en charges récupérables. Une petite piste née après votre emménagement, limitée à la cuisine, reste en principe à vos frais.',
      'Propriétaire d’une maison, vous réglez le traitement ; hôtelier, restaurateur ou commerçant, vous devez démontrer la maîtrise des nuisibles imposée par le règlement (CE) 852/2004. Espèce, zones traitées, entrées relevées : notre attestation consigne tout ([location, copropriété : qui règle la note ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'À Fontenay-sous-Bois, que coûte un traitement anti-fourmis ?', a: 'En appartement, **dès 120 € TTC**. Un pavillon avec jardin, un muret, un hôtel, un restaurant ou un immeuble sont chiffrés sur devis gratuit, à partir de vos photos ([tous nos tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Ma maison de Fontenay-Bois touche presque le bois de Vincennes : les fourmis viennent-elles du bois ?', a: 'Elles viennent plus sûrement de votre propre jardin : pelouse, haie, muret ou pied de façade. Ce qui compte, c’est le chemin entre le nid et la cuisine. Si elles sont grosses et sombres et qu’un peu de sciure apparaît près d’une boiserie, pensez à la charpentière et regardez la cave.' },
    { q: 'Mon jardin du Plateau a un vieux muret de pierres sèches plein de fourmis : faut-il le traiter ?', a: 'Pas tout entier. Ces murets chauffés au soleil abritent des colonies qui ne gênent personne. Nous traitons seulement la partie proche de la maison si les fourmis entrent par la terrasse ou la porte-fenêtre, et posons l’appât sur leur trajet.' },
    { q: 'Je vis dans une tour des Larris et je vois de minuscules fourmis jaunes en hiver : qui doit agir ?', a: 'Votre bailleur, que vous prévenez par écrit avec photos et dates. Des fourmis blondes actives en hiver dans un immeuble chauffé évoquent la pharaon, qui circule entre les logements. Le traitement n’est efficace que s’il couvre tous les appartements où elle se montre.' },
    { q: 'Je dirige un hôtel au Val de Fontenay : pouvez-vous traiter sans gêner la clientèle ?', a: 'Oui : intervention aux heures creuses ou la nuit, gel posé hors de vue et hors de portée, véhicule banalisé sur demande. Une attestation vous est laissée pour vos inspections (règlement (CE) 852/2004).' },
    { q: 'Mon commerce est près du marché Moreau-David : comment éviter le retour des fourmis ?', a: 'Stockez fruits, sucre et confiseries dans des bacs fermés, sortez les cagettes vides chaque soir et calfeutrez le seuil de la réserve. Après notre traitement, ces gestes limitent l’arrivée d’une nouvelle colonie depuis la cour ou la rue.' },
    { q: 'La cave de ma maison sur le coteau reste humide : est-ce un risque de fourmis ?', a: 'Un risque de charpentière, oui, si des bois y restent mouillés : escalier, étagères, porte, solives. L’argile imperméable du coteau, celle qui faisait naître les anciennes sources, n’y est pas étrangère. Surveillez la sciure fine au pied du bois ; aérer et assécher la cave fait partie du traitement.' },
    { q: 'Nos bureaux du Val de Fontenay ont des fourmis dans la salle de pause : intervenez-vous ?', a: 'Oui, sur devis. Notre exterminateur traite la cuisine du personnel et les points d’entrée, en dehors des heures de travail, puis remet un compte rendu daté. Demandez aux équipes de garder la nourriture dans des boîtes fermées.' },
    { q: 'J’habite aux Alouettes, sur un ancien marais : ma maison attire-t-elle davantage les fourmis ?', a: 'Le marais a disparu depuis longtemps sous les rues et les lotissements. Ce qui attire les fourmis aujourd’hui, c’est la nourriture et un passage ouvert. Vérifiez les seuils, les joints et les bois au contact du sol, en particulier sous une terrasse.' },
    { q: 'Ma palissade en bois est couverte de lierre et de grosses fourmis y circulent : que faire ?', a: 'Sous un lierre épais, le bois sèche mal et peut se ramollir, ce qui convient à la charpentière. Dégagez une partie du lierre, cherchez la sciure au pied des planches et envoyez-nous une photo. Si le bois est creusé, nous traitons la galerie.' },
    { q: 'Des fourmis volantes envahissent mon balcon au printemps : faut-il intervenir ?', a: 'Pas forcément : le printemps est la saison des essaimages, et les ailés arrivent parfois des jardins voisins. Si en revanche ils sortent toujours du même endroit chez vous, un placard, une plinthe, un coffre de volet, le nid est dans le logement. Notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) détaille les signes.' },
    { q: 'Vous déplacez-vous en urgence à Fontenay le soir ou le week-end ?', a: 'Oui, sans jour de fermeture, soirées comprises. Une urgence (nourrisson, cuisine d’hôtel ou de restaurant avant un contrôle) est traitée en priorité. Le **07 68 07 72 19** ou une photo sur WhatsApp, et l’horaire est fixé avec le prix.' },
    { q: 'Faut-il vider les placards de la cuisine avant votre venue ?', a: 'Non. Rangez simplement les aliments sucrés dans des boîtes fermées et laissez le technicien accéder sous l’évier, derrière l’électroménager et le long des plinthes. Évitez surtout de nettoyer la piste juste avant : il en a besoin pour remonter jusqu’à l’entrée.' },
    { q: 'Pourquoi ne pas simplement pulvériser un insecticide sur les fourmis ?', a: 'Parce que, selon l’université de Californie, la pulvérisation ne tue que les ouvrières atteintes et laisse le nid intact. Quant aux fumigènes, l’université du Kentucky constate qu’ils n’atteignent pas les insectes cachés. La reine continue de pondre, et la colonie revient.' },
    { q: 'Quand verrai-je la différence après votre passage ?', a: 'Une nette amélioration apparaît en général sous **48 h**. Pour les chercheurs californiens, l’appât produit un recul marqué en 5 à 10 jours, et la colonie entière s’éteint en plusieurs semaines. Les fourmis qui se pressent sur le gel au début travaillent pour vous.' },
    { q: 'Le gel présente-t-il un danger pour mon chat ou mes enfants ?', a: 'Nous en posons des quantités infimes, dans des fentes, sous les meubles ou dans des boîtiers clos, inaccessibles. Mentionnez enfants et animaux dès votre appel : le technicien choisit ses emplacements en conséquence et vous les montre.' },
    { q: 'Cafard ou fourmi : comment identifier ce qui court dans ma cuisine ?', a: 'La fourmi présente une taille très fine et des antennes coudées, et se déplace en file. Le jeune cafard, plat et plus large, file vers l’obscurité dès qu’on allume. Les cafards demandent une autre méthode, décrite sur notre page [cafards à Fontenay-sous-Bois](/cafards/fontenay-sous-bois).' },
    { q: 'Les fourmis sont revenues quelques mois après : êtes-vous couverts ?', a: 'Notre **garantie d’un an** s’applique si la même espèce réapparaît dans les zones traitées : nous revenons, cherchons l’origine et complétons le traitement. Condition : ne rien avoir pulvérisé sur l’appât et nous avoir prévenus sans tarder.' },
    { q: 'Intervenez-vous dans les villes qui touchent Fontenay-sous-Bois ?', a: 'Oui : à l’ouest, [Vincennes](/fourmis/vincennes) et, par le bois rattaché à Paris en 1929, le [12e arrondissement](/fourmis/paris-12) ; puis [Montreuil](/fourmis/montreuil), [Le Perreux-sur-Marne](/fourmis/le-perreux-sur-marne) et [Nogent-sur-Marne](/fourmis/nogent-sur-marne), qui bordent le Val de Fontenay à l’est. Nous couvrons aussi Rosny-sous-Bois et Neuilly-Plaisance, ses deux autres voisines côté Val.' },
    { q: 'Quelle démarche pour obtenir un devis fourmis à Fontenay-sous-Bois ?', a: 'Une photo de la fourmi, une de son passage, envoyées sur WhatsApp, ou un appel au **07 68 07 72 19**. En retour : espèce probable, méthode et montant écrit, sans frais ni engagement.' },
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
      titre: 'Se débarrasser des fourmis à Fontenay-sous-Bois (94120) : l’essentiel en 7 points',
      points: [
        '**Tarif** : dès 120 € TTC en appartement ; maison, jardin, hôtel ou bureaux sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Coteau et murets** : la fourmi noire niche dans les pierres et les jardins en pente.',
        '**Tours chauffées** : une piste blonde en hiver aux Larris oriente vers la pharaon.',
        '**Caves humides** : la sciure sous un escalier de bois signale la charpentière.',
        '**Gel appât** rapporté à la reine ; ni spray ni fumigène avant notre passage.',
        '**Professionnels du Val** : hôtels, restaurants, bureaux traités hors service, attestation remise.',
        '**Garantie 1 an**, interventions 7j/7 depuis Saint-Maurice.',
      ],
    },
    barometre: 'Les mesures et durées citées sur les fourmis proviennent d’universités et d’encyclopédies, les données sur Fontenay de l’Insee et de Wikipédia : la liste complète figure en bas de page. Pour comprendre comment naît et grandit une colonie, lisez [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'L’insecte reste un mystère ? Notre [outil d’identification des nuisibles](/identifier-nuisible) vous aide en quelques questions, et la page [traitement des fourmis](/services/fourmis) expose notre méthode en détail.',
    methodes: {
      titre: 'Gel, nid, abords et caves : notre manière de traiter les fourmis à Fontenay',
      intro: 'Un muret du plateau, une tour des Larris, une cave de Fontenay-Bois, une cuisine d’hôtel au Val : quatre terrains qui appellent quatre réponses.',
      items: [
        { t: 'Un gel pensé pour l’espèce', x: 'Sucres pour les unes, protéines pour les autres, et des préférences qui évoluent au fil de l’année : le gel est choisi en conséquence, puis déposé en gouttes sur la piste pour être emporté jusqu’au cœur de la colonie.' },
        { t: 'Le nid quand il est à portée', x: 'Joint de muret, dessous de dalle, marche de cave creusée : le technicien **Certibiocide** applique un traitement direct sur le nid trouvé, en plus du gel.' },
        { t: 'Les entrées calfeutrées', x: 'L’université du Kentucky recommande de remonter la piste puis de fermer seuils, bas de fenêtres et passages de câbles ou de tuyaux. Nous le faisons ou vous montrons comment.' },
        { t: 'La cave et l’humidité', x: 'Sur un coteau où l’eau peut stagner, la charpentière revient tant que le bois reste humide. Nous signalons infiltrations, défauts d’aération et pièces de bois à remplacer.' },
        { t: 'Les abords dégagés', x: 'Lierre, paillage, bacs contre la façade : l’université de Californie conseille d’éloigner la végétation des murs. Nous indiquons quoi déplacer pour couper la route aux fourmis.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Fontenay-sous-Bois : ce qui distingue notre société de désinsectisation',
      items: [
        { t: 'Un tarif transparent', x: 'Dès 120 € TTC pour un appartement ; ailleurs, devis gratuit établi sur photo.' },
        { t: 'Une lecture du terrain', x: 'Coteau, cave, muret, tour : nous savons où chercher le nid selon le quartier.' },
        { t: 'L’espèce avant le produit', x: 'Pharaon, Lasius, charpentière ou Tetramorium : chaque espèce a son appât.' },
        { t: 'La reine pour objectif', x: 'Nous visons la disparition de la colonie, pas un sol propre pour deux jours.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits professionnels, dosages réduits au minimum, emplacements sûrs.' },
        { t: 'Des professionnels servis', x: 'Hôtels, restaurants, bureaux et commerces : passages hors service et attestation pour vos contrôles.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Fontenay : à faire, à éviter',
      faire: [
        'Ranger **confiture, sucre, biscuits** et fruits dans des contenants fermés.',
        'Retirer la **gamelle** de l’animal après chaque repas.',
        'Noter où la **colonne** apparaît et où elle s’enfonce dans le mur ou le sol.',
        'Photographier une ouvrière avec une **pièce** de monnaie pour l’échelle.',
        'Repérer d’éventuels tas de **sciure** dans la cave ou près des boiseries.',
      ],
      eviter: [
        'Vaporiser une **bombe** sur le passage des fourmis.',
        'Faire tourner un **fumigène** dans la maison.',
        'Lessiver la piste au **vinaigre** avant le rendez-vous.',
        'Semer des **boîtes-appâts** du commerce dans chaque pièce.',
        'Mastiquer le trou d’entrée avant que le technicien l’ait vu.',
      ],
      note: 'Des fourmis autour de l’évier ? Notre article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) donne les premiers réflexes.',
    },
    tarifsIntro: 'À Fontenay-sous-Bois, le prix varie selon l’espèce, la surface concernée et la présence d’un jardin, d’un muret ou d’une cave à inclure. Nous l’établissons sur photo, avant de venir.',
    garantie: {
      titre: 'Des fourmis de nouveau à Fontenay-sous-Bois ? Ce que prévoit notre garantie',
      paras: [
        'Un retour s’explique : une colonie du jardin qui a trouvé un nouveau seuil, un logement voisin non traité dans une tour touchée par la pharaon, une marche de cave toujours humide, ou un spray qui a empêché les ouvrières de rapporter le gel.',
        'Durant **un an**, le retour de la même espèce dans les zones traitées déclenche une nouvelle visite : diagnostic de la cause, puis traitement complémentaire. Colonie venue des parties communes ou d’un voisin ? Notre rapport écrit appuie votre réclamation.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, commerces et bailleurs de Fontenay-sous-Bois : un plan contre les fourmis',
      intro: 'Pôle de bureaux et d’hôtels au Val, commerces du village, grands ensembles : chaque site impose ses horaires, et chaque passage est consigné par écrit.',
      items: [
        { t: 'Hôtels et restaurants', x: 'Salles de petit-déjeuner, cuisines, offices : traitement hors service, gel hors de portée, attestation pour le règlement (CE) 852/2004.' },
        { t: 'Bureaux et restaurants d’entreprise', x: 'Val de Fontenay : salles de pause et cuisines traitées hors des heures de travail, compte rendu daté pour le gestionnaire.' },
        { t: 'Bailleurs et syndics', x: 'Appartements concernés d’abord, halls et gaines ensuite : la seule façon de vaincre une pharaon ; un rapport par foyer.' },
        { t: 'Commerces de bouche', x: 'Autour du marché Moreau-David et dans le village : réserves, seuils, cours, avec conseils de stockage.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éloigner durablement les fourmis à Fontenay',
      items: [
        { t: 'Le pied des murs', x: 'Une bande de gravier sans paillage ni bac contre la façade, et le lierre taillé sous les fenêtres.' },
        { t: 'La cave', x: 'Aérez, réparez les infiltrations, remplacez marches et étagères qui pourrissent.' },
        { t: 'Les seuils', x: 'Refaites les joints des portes-fenêtres et des seuils côté jardin.' },
        { t: 'La cuisine', x: 'Plans de travail essuyés, sucre et fruits rangés, poubelle vidée le soir.' },
        { t: 'L’immeuble', x: 'Aux Larris comme ailleurs, signalez au bailleur toute nouvelle piste sur le palier.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Fontenay-sous-Bois (94120) : une intervention rapide',
      paras: [
        'Fourmis dans un lit de bébé, cuisine d’hôtel envahie avant une inspection, ailés qui sortent d’une boiserie : ces **urgences** passent en priorité, soirées et week-ends compris.',
        'Joignez-nous au **07 68 07 72 19** ou par WhatsApp, photo à l’appui : prix et créneau suivent. L’**exterminateur** arrive par l’A86, équipé pour les quatre espèces que l’on croise à Fontenay.',
      ],
    },
    mairieNote: 'À Fontenay-sous-Bois, des fourmis issues d’un hall, d’une cave commune ou d’une gaine relèvent du gestionnaire de l’immeuble : écrivez-lui en premier. Un nid dans un parc, un square ou un équipement de la ville concerne les services municipaux.',
  },
}

export default fiche
