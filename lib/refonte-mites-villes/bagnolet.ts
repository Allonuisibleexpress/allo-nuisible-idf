// Mites à Bagnolet (25/12/2026). Mites alimentaires ET mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/bagnolet.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93006', 'Bagnolet')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Vingt degrés dans la cuisine, et la mite alimentaire vole en décembre. Vingt-huit derrière un radiateur, et la larve de la mite des vêtements est à son aise. À Bagnolet, nous lisons votre logement comme une carte des températures, puis nous retournons la chaleur et le froid contre les mites.',
  societe: {
    titre: 'Mites à Bagnolet (93170) : une société de désinsectisation qui raisonne en degrés',
    paras: [
      'Une mite ne regarde pas le calendrier, elle suit le thermomètre. Le papillon de la **mite alimentaire** a besoin d’environ **20 °C** pour sortir de son cocon ; les larves de la **mite des vêtements** se développent au mieux vers **28 °C** (Wikipédia). Un logement chauffé leur fournit ces conditions en toute saison. C’est pourquoi notre **société de désinsectisation** demande où il fait chaud chez vous, avant même de demander ce que contiennent vos placards.',
      'Bagnolet se prête bien à cette lecture : **43 086 habitants** sur **2,57 km²** (Insee), et tout ce que le bâti peut offrir de contrastes. Au creux de la vallée, le centre ; sur les hauteurs, les grands ensembles des **Malassis** ; à la **Dhuys** et aux **Coutures**, des pavillons. Une tour, une maison de lotissement et un ancien atelier ne gardent pas la chaleur aux mêmes endroits, donc les foyers non plus.',
      'Les techniciens **Certibiocide** arrivent de **Saint-Maurice**, tous les jours, sans supplément le soir ni le week-end. Ils savent aussi écarter une fausse piste : des files d’insectes minuscules sur le carrelage chaud renvoient à nos conseils sur les [fourmis à Bagnolet](/fourmis/bagnolet), et des boutons au réveil aux [punaises de lit à Bagnolet](/punaises-de-lit/bagnolet), puisque les mites ne piquent pas.',
    ],
  },
  chiffres: [
    { valeur: '43 086', texte: 'habitants à Bagnolet, soit 16 789 par km² : des cuisines chauffées les unes contre les autres, du rez-de-chaussée au dernier étage.', source: GEO },
    { valeur: '20 °C', texte: 'environ : le seuil à partir duquel la mite alimentaire devient papillon. En dessous, elle attend.', source: WIKI_PLODIA },
    { valeur: '28 °C', texte: 'la température où les larves de la mite des vêtements se développent le mieux, comme près d’une source de chaleur.', source: WIKI_TINEOLA },
    { valeur: '−18 à −20 °C', texte: 'pendant deux semaines au moins : le froid nécessaire pour traiter un textile infesté, en sac étanche.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Bagnolet du chaud au froid : où les mites trouvent leur température',
    intro: 'La commune compte **sept quartiers** officiels. Nous les avons regroupés par type de logement, parce que c’est lui qui répartit la chaleur : une colonne montante, des combles sous les tuiles, une cave fraîche ou un ancien atelier.',
    zones: [
      {
        nom: 'Le centre-ville, au creux de la vallée',
        texte: 'Autour de l’église **Saint-Leu-Saint-Gilles** se mêlent des maisons et de grands immeubles locatifs. Dans une petite cuisine, le four, le réfrigérateur et le placard à provisions partagent le même mètre carré. Une étagère tiède contre un moteur d’appareil peut suffire à maintenir la **mite alimentaire** au-dessus de ses 20 °C. Nous passons la main derrière les meubles, nous vérifions l’arrière des tiroirs, et nous commençons par l’étagère la plus chaude, pas par la plus haute.',
        photo: photoVille('bagnolet', 'saint-leu-saint-gilles-sud.jpg', 'Clocher carré et façade claire de l’église Saint-Leu-Saint-Gilles sous un ciel dégagé', 'L’église **Saint-Leu-Saint-Gilles** : dans les cuisines du centre, l’étagère la plus tiède est la première que nous ouvrons.', 'Poulpy', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Leu-Saint-Gilles,_Bagnolet_-_View_from_South.jpg'),
      },
      {
        nom: 'Notre-Dame-de-Pontmain et ses lotissements',
        texte: 'L’église de brique date de **1927 à 1931** ; autour, des lotissements et de petits immeubles de l’entre-deux-guerres. Une maison de cette époque superpose trois climats : une cave fraîche, des pièces de vie chauffées, des combles qui montent en température l’été. Un lainage rangé sous le toit traverse donc une période favorable aux larves. En bas, le froid relatif ralentit les choses sans rien régler : un tapis de laine à la cave reste une source possible.',
        photo: photoVille('bagnolet', 'notre-dame-de-pontmain.jpg', 'Portail en arc et brique décorée de l’église Notre-Dame-de-Pontmain', '**Notre-Dame-de-Pontmain** : dans les maisons voisines, combles chauds et cave fraîche se contrôlent tous les deux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre-Dame_Pontmain_Bagnolet_1.jpg'),
      },
      {
        nom: 'La Dhuys et le plateau, côté pavillons',
        texte: 'La **Dhuys** suit le tracé de l’ancien aqueduc ; le **plateau**, près des Lilas, associe pavillons et logements sociaux. Un garage ou un abri non chauffé rassure à tort. Un sac de graines pour oiseaux y passe l’hiver, puis on le rentre dans la cuisine, et la chaleur relance ce qui dormait. Avant de rapporter une réserve dans la maison, ouvrez-la dehors et cherchez des fils de soie ou des larves. Dans le doute, une photo nous suffit.',
        photo: photoVille('bagnolet', 'passage-fleuri.jpg', 'Le passage Fleuri, entre un mur de parpaings, des maisons basses et des rideaux métalliques', 'Le **passage Fleuri** : garages et annexes froides peuvent cacher un aliment infesté que la chaleur de la cuisine réveille.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Passage_Fleuri_-_Bagnolet_(FR93)_-_2021-04-30_-_1.jpg'),
      },
      {
        nom: 'Les Malassis et La Noue, dans les tours',
        texte: 'À l’est, les **Malassis** ont remplacé d’anciens clos à pêches par de grands ensembles ; au sud-est, **La Noue** s’étend entre l’autoroute A3 et le parc Jean-Moulin. Dans un appartement en étage, la neige dehors ne dit rien de l’air du placard. Si la pièce reste à 20 °C, un cycle de mite alimentaire peut se dérouler au cœur de l’hiver. Derrière un radiateur, une bande de moquette en laine ou le bas d’un rideau offrent aux larves de la penderie un coin plus chaud encore.',
        photo: photoVille('bagnolet', 'tour-de-la-noue.jpg', 'Tours de La Noue et arbres couverts de neige à Bagnolet', '**La Noue sous la neige** : à l’intérieur, un appartement chauffé permet aux mites de continuer leur cycle.', 'Grook Da Oger', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Tour_de_la_Noue_sous_la_neige_-_2004.JPG'),
      },
      {
        nom: 'Les Coutures et le centre-sud',
        texte: 'Les **Coutures** étaient un quartier de menuisiers et de ferrailleurs, devenu pavillonnaire ; le **centre-sud**, le long de l’A3, réunit grands ensembles et maisons. Une construction ancienne comporte des parquets, des recoins, des conduits qui passent d’une pièce à l’autre. Les zones tièdes y sont moins évidentes que dans une tour. Nous suivons donc les tuyaux de chauffage le long des plinthes et regardons la poussière accumulée dans les fentes, surtout sous les armoires à lainages.',
        photo: photoVille('bagnolet', 'parc-couverture-a3.jpg', 'Pavés en éventail, arbustes et lampadaires au parc de la couverture de l’autoroute A3', 'Le **parc de la couverture de l’A3** : au sud de Bagnolet, maisons et immeubles n’ont pas les mêmes coins chauds.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Couverture_Autoroute_A3_-_Bagnolet_(FR93)_-_2021-04-30_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mite de cuisine ou mite de laine : quatre photos prises à température ambiante',
    intro: 'Les deux espèces aiment la tiédeur, mais elles ne se croisent guère : l’une vit au-dessus des aliments, l’autre dans l’ombre des textiles. Ces images vous aident à les séparer avant de nous écrire.',
    items: [
      {
        nom: 'Le papillon de la cuisine tiède',
        texte: 'Base des ailes **gris clair**, extrémité **cuivrée** : la pyrale des fruits secs ne se confond pas avec sa cousine dorée. Quand elle apparaît, c’est que la pièce a atteint la bonne température et qu’une larve a trouvé de quoi grandir. La ponte compte **de 100 à 300 œufs**. L’éclosion peut survenir au bout de deux jours, ou en demander quatorze.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** adulte : sa sortie indique une cuisine à 20 °C environ et un aliment infesté.' },
      },
      {
        nom: 'La mite sèche dans le luminaire',
        texte: 'On la remarque en changeant une ampoule ou en soulevant le couvercle d’un bocal vide. La teinte pâlit, le dessin des ailes tient bon. Cet insecte ne pondra plus, mais il a eu le temps de le faire. Partez de là et explorez les étagères voisines : **grains agglomérés**, toile fine, larve de 12 à 14 mm en route vers l’angle du plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : l’adulte est mort, le foyer peut rester actif quelques étagères plus bas.' },
      },
      {
        nom: 'L’hôte discret de la penderie',
        texte: 'Un reflet **doré**, une taille de **7 à 10 mm**, et une nette préférence pour l’obscurité. La femelle confie 40 à 50 œufs à un lainage, puis meurt sans s’être nourrie. Selon la chaleur et la nourriture, la génération suivante demande **d’un mois à deux ans**. Voilà pourquoi une armoire contre un mur froid peut cacher une infestation très lente.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : ses larves se développent plus vite dans une penderie chaude.' },
      },
      {
        nom: 'Le tissu mangé',
        texte: 'La larve, blanc crème, mesure au plus **1,3 cm**. Elle laisse des plaques de soie, des trous sans forme régulière et des crottes qui prennent la couleur de l’étoffe. Cherchez-la dans les coutures, sous les revers, au bord d’un tapis proche d’un radiateur. Une dépouille velue sans soie désigne un autre insecte, l’[anthrène](/blog/anthrenes-origine-traitement).',
        photo: { ...PH_DEGATS, legende: 'Laine attaquée par des **larves de mites** : trous irréguliers et crottes prises dans les fibres.' },
      },
    ],
  },
  local: {
    titre: 'La chaleur du logement, alliée des mites à Bagnolet',
    paras: [
      'Prenons un paquet de semoule contaminé, rangé dans une cuisine à **20 °C**. Le cycle de la mite alimentaire peut s’y boucler en **25 jours** dans les conditions les plus favorables, selon l’université du Kentucky ; d’autres sources donnent une fourchette de 30 à 300 jours, avec une valeur typique de 50. La différence tient aux conditions, dont la chaleur. Un même paquet peut donc rester discret dans un cellier froid et envahir une cuisine en quelques semaines.',
      'Côté laine, la fourchette est plus large encore. **Un mois à deux ans** pour la mite des vêtements : une armoire adossée à un mur extérieur et un placard traversé par un tuyau de chauffage n’avancent pas au même pas. Quand un Bagnoletais nous dit « ces trous sont apparus d’un coup », nous cherchons ce qui a pu réchauffer l’endroit, puis le textile immobile qui s’y trouve. Les vêtements portés régulièrement, eux, sont rarement atteints.',
      'Baisser le chauffage n’est pas un **traitement**. Une pièce plus fraîche ralentit les insectes, elle ne les supprime pas. À l’inverse, une chaleur vive appliquée au bon endroit, ou un froid profond maintenu assez longtemps, devient un outil. Toute la nuance est là : une température moyenne entretient les mites, une température extrême les élimine, à condition de toucher l’ensemble du foyer.',
      'Reste la question des immeubles. Une cuisine de La Noue ou des Malassis a des voisines au-dessus, au-dessous et sur les côtés. Un papillon peut entrer par une fenêtre ouverte ou une porte palière. Avant d’incriminer qui que ce soit, passez vos propres aliments en revue, y compris les épices et les croquettes. Si tout est propre et que des adultes arrivent encore, signalez-le au gardien ou au gestionnaire, puis à nous.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Bagnolet (93170) : quatre étapes, du relevé au contrôle',
    etapes: [
      { t: 'Relever les indices et les zones tièdes', x: 'Vous nous adressez une photo de l’insecte et deux ou trois vues de la pièce, radiateurs et appareils visibles. Nous identifions la mite et fixons le prix : **dès 120 € TTC** pour une pièce, sur devis au-delà ([grille des tarifs mites](/tarifs/mites)).' },
      { t: 'Trouver le foyer', x: 'Sur place, l’inspection part de l’endroit le plus chaud et s’élargit : paquets, étagères, plafonds, puis penderies, tapis, combles ou cave. Un technicien ne sort aucun produit avant d’avoir localisé ce que mangent les larves.' },
      { t: 'Appliquer le chaud, le froid ou le produit', x: 'La **vapeur sèche** passe sur les étagères, les plinthes et les tapis qui la tolèrent. Les lainages fragiles partent au **froid**. Si le foyer s’est étendu, un **insecticide** est déposé dans les fentes, hors de portée des aliments, des vêtements et de la literie.' },
      { t: 'Contrôler dans la durée', x: 'Des **pièges à phéromones** restent en place pour savoir si des mâles volent encore. La **garantie** court pendant un an, un nouveau passage est organisé si besoin, et une attestation peut être remise au bailleur ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Bagnolet (93170) : cinq lieux, cinq températures',
    cas: [
      { t: 'L’étagère au-dessus du réfrigérateur', x: 'Situation type dans une cuisine du centre. On y pose le riz et les fruits secs, l’appareil réchauffe la tablette, et la mite alimentaire s’installe. Le traitement consiste à vider l’étagère, écarter ce qui est atteint, aspirer les fentes, passer la vapeur, puis déplacer les provisions.' },
      { t: 'Le placard traversé par un tuyau', x: 'Imaginons un appartement des Malassis où le tuyau de chauffage longe la penderie. Un manteau de laine immobile touche presque la paroi tiède. Nous contrôlons chaque col et chaque revers, envoyons les pièces atteintes au nettoyage et traitons les plinthes du placard.' },
      { t: 'Les combles en plein été', x: 'Une maison de la Dhuys garderait des couvertures de laine sous le toit. Si la chaleur monte, les larves en profitent. Nous examinons les couvertures, cherchons un éventuel nid d’oiseau vide, puis associons aspiration et traitement des fentes du plancher.' },
      { t: 'Le garage glacé et le sac de croquettes', x: 'Rien ne bouge de tout l’hiver, puis des papillons surgissent au printemps. Dans ce scénario, le foyer est dans le garage depuis longtemps et le retour de la douceur le révèle. Le sac est emballé et sorti, le sol et les étagères sont nettoyés, la cuisine est vérifiée à son tour.' },
      { t: 'La réserve près du four d’un commerce', x: 'Un restaurateur ou un boulanger stockerait sa farine à deux pas de la chaleur de cuisson. Nous contrôlons les sacs, isolons les lots suspects avec le responsable, traitons les fentes sans approcher les denrées et conseillons un emplacement plus frais.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, bailleur social, copropriété : qui prend en charge les mites à Bagnolet ?',
    paras: [
      'Le chauffage de l’immeuble favorise les mites, mais il n’en fait pas une affaire de propriétaire. Quand l’origine est un aliment ou un vêtement de l’occupant, le coût du traitement lui revient en général, qu’il loue ou qu’il possède son appartement.',
      'Il en va autrement d’un logement déjà infesté à l’entrée dans les lieux. La **loi de 1989 sur les rapports locatifs**, à son article 6, met à la charge du bailleur la remise d’un logement exempt de nuisibles et de parasites. Service-public.fr retient le même critère pour définir un **logement décent**. Signalez les faits par écrit, avec des photos datées, au bailleur privé ou à l’organisme de logement social.',
      'Pour un local commun, des combles partagés ou une gaine technique, c’est au **syndic** ou au gestionnaire de décider l’intervention ; la désinsectisation de ces parties communes entre dans les charges récupérables. Vous trouverez les démarches dans notre article [nuisibles en location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À quelle température les mites se développent-elles dans un appartement de Bagnolet ?', a: 'La mite alimentaire donne des papillons à partir d’environ **20 °C**, et les larves de la mite des vêtements préfèrent **28 °C** (Wikipédia). Une cuisine chauffée ou l’arrière d’un radiateur s’en rapprochent en plein hiver.' },
    { q: 'Si je baisse le chauffage, les mites vont-elles partir ?', a: 'Non. La fraîcheur ralentit leur cycle, elle ne détruit ni les œufs, ni les larves, ni l’aliment infesté. Dès que la pièce se réchauffe, le développement reprend. Il faut retirer le foyer et traiter.' },
    { q: 'Quel budget prévoir contre les mites à Bagnolet ?', a: 'Le tarif débute à **120 € TTC** pour une cuisine ou une penderie. Les logements entiers et les locaux professionnels sont chiffrés sur devis gratuit, à partir de vos photos ([prix d’un traitement anti-mites](/tarifs/mites)).' },
    { q: 'Je vis dans une tour de La Noue : pourquoi des papillons en janvier ?', a: 'Parce que la température extérieure ne compte plus une fois la porte fermée. Si votre cuisine est à 20 °C et qu’un aliment sec est contaminé, la mite alimentaire se reproduit tout l’hiver. Ouvrez farines, semoules, fruits secs et croquettes.' },
    { q: 'Ma maison de la Dhuys a des combles très chauds l’été : est-ce un risque pour mes lainages ?', a: 'Oui, si vous y rangez de la laine, de la soie ou des plumes sans nettoyage préalable. La chaleur accélère le développement des larves. Contrôlez les couvertures et les cols, puis choisissez un endroit accessible, que vous aérez et aspirez.' },
    { q: 'Le sous-sol frais d’un immeuble des Malassis protège-t-il un tapis des mites ?', a: 'Non. Un vieux tapis à la cave fait partie des sources citées par l’université du Kentucky. Le développement y est plus lent, pas impossible. Un tapis se nettoie avant d’être descendu, et s’inspecte avant d’être remonté.' },
    { q: 'Faut-il éviter de ranger la farine près du four dans une petite cuisine du centre ?', a: 'C’est préférable. La chaleur raccourcit le cycle si le paquet est contaminé. Un **bocal fermé**, placé loin des appareils, limite les conséquences : ce qui s’y trouve ne se répand pas dans le placard.' },
    { q: 'Intervenez-vous dans les anciens ateliers et les maisons des Coutures ?', a: 'Oui. Les volumes et les matériaux y diffèrent d’une adresse à l’autre, nous demandons donc quelques photos des sols, des plinthes et des rangements. Le devis reste gratuit.' },
    { q: 'La vapeur sèche tue-t-elle les œufs de mites ?', a: 'La chaleur vive agit sur les œufs et les larves qu’elle atteint directement. Elle ne laisse aucune protection derrière elle, et un recoin oublié reste infesté. Le passage doit donc être lent, complet et réservé aux surfaces qui la supportent.' },
    { q: 'Puis-je passer un pull infesté au sèche-linge ?', a: 'Oui, si l’étiquette l’autorise : la chaleur du sèche-linge fait partie des moyens reconnus, comme le lavage à chaud et le nettoyage à sec. Pour une laine qui feutre ou une soie, le froid est mieux adapté.' },
    { q: 'Combien de jours au congélateur pour un aliment et pour un vêtement ?', a: 'Deux durées à ne pas confondre. Un petit sac de graines : **4 jours à −18 °C**. Un textile : **au moins 2 semaines entre −18 et −20 °C**, enfermé dans un sac étanche. Ne raccourcissez pas ces délais.' },
    { q: 'Mettre un manteau sur le balcon en hiver suffit-il ?', a: 'Non. Une nuit de gel en ville n’approche ni la température ni la durée nécessaires. Le manteau revient dans la penderie avec ses œufs, et l’on croit le problème réglé. Un nettoyage à sec ou un vrai congélateur sont les bonnes pistes.' },
    { q: 'Des larves se cachent-elles derrière mon radiateur ?', a: 'Cela peut arriver s’il s’y trouve de la laine, des plumes ou le bord d’un tapis. Aspirez l’arrière et la plinthe, puis cherchez de petits tubes de soie. Une photo nous permettra de confirmer.' },
    { q: 'Les mites alimentaires rendent-elles malade ?', a: 'On ne leur connaît pas de maladie transmise et elles ne piquent pas. Un aliment rempli de fils et de crottes se jette tout de même. Pour un nourrisson, une allergie ou des symptômes, adressez-vous à un médecin ou à un pharmacien.' },
    { q: 'Quelle différence entre une mite et un anthrène dans un placard chauffé ?', a: 'La larve de mite est claire et file de la soie. Celle de l’anthrène est velue et abandonne ses mues sans soie. Les deux attaquent la laine. Montrez-nous le tissu et ce que vous trouvez au fond du tiroir.' },
    { q: 'Vos pièges indiquent-ils à quelle vitesse les mites se reproduisent ?', a: 'Ils indiquent si des mâles circulent, et si leur nombre baisse ou monte. C’est un outil de surveillance après le traitement. Il ne capture pas les femelles et n’élimine pas une infestation.' },
    { q: 'Le paradichlorobenzène de mes anciennes boules est-il encore autorisé ?', a: 'Non, l’Union européenne ne l’accepte plus comme biocide depuis **2008**. N’en suspendez pas dans une armoire, encore moins dans une pièce chauffée où l’on dort. Seul un vrai traitement du foyer règle le problème.' },
    { q: 'Combien de temps attendre avant de ranger à nouveau la cuisine ?', a: 'Le technicien vous l’indique selon la méthode. Après un nettoyage à la vapeur, il suffit que les étagères soient sèches. Après un insecticide dans les fentes, un délai de retour s’applique et nous vous le précisons sur place.' },
    { q: 'Allez-vous aussi traiter les mites à côté de Bagnolet ?', a: 'Oui, dans les communes et l’arrondissement qui la touchent : [Les Lilas](/mites/les-lilas), [Montreuil](/mites/montreuil), [Romainville](/mites/romainville) et [Paris 20e](/mites/paris-20). Notre page [mites](/services/mites) présente la démarche pour toute l’Île-de-France.' },
    { q: 'Comment joindre un exterminateur de mites à Bagnolet un dimanche ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp, photo à l’appui. Le dimanche est un jour travaillé et facturé comme les autres. Précisez l’étage et ce qui se trouve près de vos radiateurs.' },
  ],
  faqComplete: true,
  sources: [GEO, wiki('Bagnolet', 'quartiers, morphologie urbaine, Dhuys, Malassis, La Noue'), UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Mites à Bagnolet (93170) : sept points, du plus chaud au plus froid',
      points: [
        '**28 °C** : la température préférée des larves de la mite des vêtements.',
        '**20 °C** : à ce niveau, la mite alimentaire vole, même en hiver.',
        '**La cave fraîche** ralentit une infestation, elle ne la règle pas.',
        '**−18 °C** : quatre jours pour un petit sac de graines, deux semaines au moins pour un textile.',
        '**Traitement** : vapeur sèche, froid, aspiration, insecticide ciblé si nécessaire.',
        '**Tarif** : dès 120 € TTC la pièce, devis gratuit sur photo ([détail](/tarifs/mites)).',
        '**Urgence** : une réponse 7j/7, au même prix le soir, et une garantie d’un an.',
      ],
    },
    barometre: 'Chaque température et chaque durée de cette page provient d’une source publique, listée plus bas. Pour le détail du cycle en cuisine, consultez [nos explications sur les mites alimentaires](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Un insecte apprécie votre chauffage, mais vous ignorez lequel ? L’outil [identifier un nuisible](/identifier-nuisible) vous permet de comparer avant de demander un devis.',
    methodes: {
      titre: 'Chaleur, froid, aspiration, produit : l’élimination des mites degré par degré',
      intro: 'Deux de nos méthodes jouent directement sur la température, les autres les complètent. Le choix dépend de la matière, de la surface et de l’étendue du foyer.',
      items: [
        { t: 'La vapeur sèche, côté chaud', x: 'Elle porte la chaleur là où les larves se tiennent : joints d’étagère, plinthes, envers d’un tapis. Peu d’eau, aucun biocide, mais un support qui doit résister.' },
        { t: 'Le congélateur, côté froid', x: 'Réservé aux textiles délicats et à de petites quantités d’aliments. La durée compte plus que tout le reste, et l’emballage doit être étanche.' },
        { t: 'L’aspiration, à toute température', x: 'Elle retire œufs, cocons, larves et poussière avant tout le reste. Elle prépare le passage de la vapeur ou du produit, quand le traitement en prévoit un.' },
        { t: 'L’insecticide ciblé, pour les fentes', x: 'Quand les larves se sont dispersées dans plusieurs pièces, un technicien Certibiocide traite les interstices et l’arrière des meubles. Les aliments, le linge et les lits en sont exclus.' },
        { t: 'Le piège à phéromones, pour mesurer', x: 'Il ne soigne rien. Il compte des mâles et nous aide à suivre l’effet du traitement au fil des semaines.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Bagnolet : six raisons de nous confier vos mites',
      items: [
        { t: 'Une inspection qui a du sens', x: 'Nous allons d’abord là où l’insecte a chaud et de quoi manger, au lieu de vider la maison au hasard.' },
        { t: 'Le chaud et le froid à disposition', x: 'La méthode s’adapte à la matière : un tapis, une étagère et un châle de soie ne reçoivent pas le même traitement.' },
        { t: 'Un tarif lisible', x: 'À partir de 120 € TTC pour une pièce. Pas de supplément le soir, le week-end ou un jour férié.' },
        { t: 'Des techniciens Certibiocide', x: 'Le produit n’est employé que s’il est utile, au bon endroit et avec des consignes claires.' },
        { t: 'Un passage discret', x: 'Sur demande, nous venons en véhicule banalisé, en pavillon comme au pied d’une tour.' },
        { t: 'Un an de recul', x: 'La garantie dure douze mois, assez pour traverser une saison de chauffe entière et un été.' },
      ],
    },
    attente: {
      titre: 'Mites chez vous à Bagnolet : que faire avant le passage du technicien ?',
      faire: [
        'Repérer les **points chauds** : radiateur, four, réfrigérateur, tuyau apparent.',
        'Ouvrir les **aliments secs** qui se trouvent à côté.',
        'Glisser les lainages troués dans un **sac étanche**, sans attendre le tri complet.',
        'Prendre en photo **l’insecte et l’emplacement**, avec un objet pour l’échelle.',
        'Libérer l’accès aux **plinthes** et à l’arrière des meubles légers.',
      ],
      eviter: [
        'Monter le **chauffage** en espérant étouffer les larves.',
        'Laisser un **sac d’aspirateur** plein dans un placard tiède.',
        'Sortir un lainage du **congélateur** après une seule nuit : ce n’est pas un traitement.',
        'Passer un **appareil à vapeur** domestique sur une soie ou une fourrure.',
        'Pulvériser un produit au-dessus de la **farine** ou des couverts.',
      ],
      note: 'Pour savoir comment traiter une pièce de laine sans l’abîmer, notre dossier [mites des vêtements : origine, traitement, prévention](/blog/mites-vetements-origine-traitement-prevention) passe en revue les solutions.',
    },
    tarifsIntro: 'Le prix d’un traitement contre les mites à Bagnolet varie avec la surface, la matière à soigner et l’étendue du foyer. Envoyez vos photos : nous l’annonçons avant de venir.',
    garantie: {
      titre: 'Une saison de chauffe pour vérifier : la garantie d’un an contre les mites à Bagnolet',
      paras: [
        'Un cocon oublié dans un angle peut encore livrer un papillon après le traitement, surtout si la pièce est chaude. Ce n’est pas une rechute tant que les observations se raréfient et qu’aucun aliment neuf n’est touché.',
        'Si elles repartent, la **garantie** d’un an s’applique : vous nous appelez, nous cherchons le point resté tiède et nous retraitons si besoin. De votre côté, des bocaux fermés, des lainages propres et un coup d’aspirateur derrière les radiateurs entretiennent le résultat.',
      ],
    },
    pros: {
      titre: 'Cuisines, réserves et chambres d’hôtel à Bagnolet : des locaux chauffés à surveiller',
      intro: 'Un local professionnel cumule chaleur, stock et passage. À Bagnolet, nous établissons un devis après visite ou sur photos, avec des horaires qui respectent votre activité ([offre aux professionnels](/professionnels)).',
      items: [
        { t: 'Boulangeries et restaurants', x: 'La réserve de farine près du four est le premier point de contrôle. Le règlement européen n° 852/2004 sur l’hygiène des denrées prévoit la maîtrise des nuisibles ; nous fournissons l’attestation.' },
        { t: 'Commerces de la zone sud', x: 'Biscuits, graines, aliments pour animaux : nous inspectons les rayons bas, les palettes et l’arrière-boutique, puis traitons les fentes du sol.' },
        { t: 'Hébergements', x: 'Une chambre chauffée avec tapis ou rideaux de laine se traite à la vapeur sèche, entre deux occupations, sans déposer de produit sur les textiles.' },
        { t: 'Gestionnaires d’immeubles', x: 'Pour un local commun ou des combles, nous intervenons à la demande du syndic ou du bailleur et indiquons les pièces concernées dans l’attestation.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement tempéré sans garder les mites : cinq repères pour Bagnolet',
      items: [
        { t: 'Éloigner la réserve de la chaleur', x: 'Farines, noix et chocolat vivent mieux loin du four et du dessus du réfrigérateur, chacun dans son bocal.' },
        { t: 'Décoller les lainages des tuyaux', x: 'Laissez un espace entre la penderie et une paroi tiède, et déplacez de temps en temps ce que vous ne portez pas.' },
        { t: 'Laver avant le repos', x: 'La transpiration attire les larves. Un manteau propre, séché puis mis à l’abri les intéresse moins.' },
        { t: 'Aspirer sous et derrière', x: 'Radiateurs, bords de tapis, dessous d’armoire : un passage d’embout fin retire ce dont les larves se nourrissent.' },
        { t: 'Contrôler ce qui revient du froid', x: 'Tapis de cave, graines du garage, valise des combles : on inspecte à l’entrée, avant que la pièce ne les réchauffe.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Bagnolet (93170) : quand la situation s’emballe',
      paras: [
        'Des papillons chaque soir au-dessus du four, une réserve professionnelle à contrôler, un châle de famille qui se troue : appelez sans attendre la fin de la semaine. Notre ligne d’**urgence** fonctionne tous les jours, sans majoration.',
        'Au **07 68 07 72 19** ou sur WhatsApp, votre **exterminateur** vous indique d’abord quoi isoler du reste, puis vous propose un prix et un créneau de traitement à Bagnolet.',
      ],
    },
    mairieNote: 'La **mairie** de Bagnolet n’intervient pas pour des mites dans une cuisine ou une penderie privée. Adressez-vous au **propriétaire**, au **bailleur social** ou au **syndic** selon l’origine ; le service d’hygiène concerne les logements et locaux insalubres.',
  },
}

export default fiche
