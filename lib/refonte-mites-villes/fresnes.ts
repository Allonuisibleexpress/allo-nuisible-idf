// Mites à Fresnes (25/12/2026). Angle : isoler pour arrêter. Une ville découpée par l’A6 et l’A86, un logement que l’on découpe en compartiments étanches.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/fresnes.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94034', 'Fresnes')
const WIKI_VILLE = wiki('Fresnes (Val-de-Marne)', 'A6 et A86, secteurs, grands ensembles, logement en 2019, écoquartier, lotissements')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Deux autoroutes découpent Fresnes en morceaux. Contre les mites, c’est votre logement qu’il faut découper : une denrée par bocal, un lainage par sac, une pièce traitée à la fois. Nous repérons le compartiment où vivent les larves, nous le fermons, puis nous le traitons sans laisser l’infestation passer à côté.',
  societe: {
    titre: 'Mites à Fresnes (94260) : une société de désinsectisation qui ferme les portes derrière elle',
    paras: [
      'Une infestation de mites grandit par passages. Une larve sort d’un paquet, gagne l’étagère du dessus, s’installe dans un second sachet mal fermé. Un papillon doré quitte la penderie et pond sur le tapis du couloir. Couper ces passages est la première chose que fait notre **société de désinsectisation**, avant même de sortir un appareil : tant que tout communique, un traitement court après les insectes au lieu de les arrêter.',
      'La méthode parle aux Fresnois. Leur commune, **29 528 habitants** sur **3,55 km²** (Insee), est partagée par l’**A6** et l’**A86** : activités et plaine de Montjean à l’est, habitat à l’ouest, lui-même coupé en un nord et un sud. En 2019, **85,4 %** des logements étaient des appartements. Ici, l’unité de travail est donc la pièce, le placard, le palier, rarement la maison entière.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice** et interviennent tous les jours, soirées et week-ends inclus. Ils vérifient au passage que l’insecte est bien une mite : les trous d’un pull peuvent venir de l’anthrène ([anthrènes à Fresnes](/anthrenes/fresnes)), et une farine où rien ne file de soie peut héberger un autre insecte.',
    ],
  },
  chiffres: [
    { valeur: '29 528', texte: 'habitants à Fresnes sur 3,55 km² : 8 314 par km², répartis entre des secteurs que les autoroutes séparent.', source: GEO },
    { valeur: '85,4 %', texte: 'des logements fresnois étaient des appartements en 2019 : cloisons, paliers et gaines y font office de frontières.', source: WIKI_VILLE },
    { valeur: '2 à 14 jours', texte: 'suffisent à l’éclosion des œufs de mite alimentaire : le temps qu’il faut à un paquet ouvert pour en menacer un autre.', source: WIKI_EN_PLODIA },
    { valeur: '40 à 50', texte: 'œufs par femelle de mite des vêtements : une housse bien fermée évite qu’ils soient pondus sur le vêtement d’à côté.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Fresnes, secteur par secteur : où l’infestation passe et où elle s’arrête',
    intro: 'Nous suivons le découpage de la commune : le centre, l’ouest, le nord, le sud avec la Cerisaie, puis les maisons. Dans chacun, un point de passage des mites mérite d’être fermé avant les autres.',
    zones: [
      {
        nom: 'Le centre : Clos La Garenne, Val de Bièvre, Maurice-Ténine',
        texte: 'Le centre-ville réunit plusieurs grands ensembles. Dans une cuisine d’immeuble, le point de passage est la **colonne de placards** : des étagères percées, un fond qui ne touche pas le mur, un tuyau qui traverse. Une larve de **mite alimentaire** se glisse dans ces vides pour tisser son cocon. Nous démontons ce qui se démonte, nous aspirons les trous de taquets et nous traitons ce que la main ne peut pas atteindre.',
        photo: photoVille('fresnes', 'hotel-de-ville.jpg', 'Façade de l’hôtel de ville de Fresnes', 'L’**hôtel de ville**, au centre : dans les immeubles du secteur, le vide derrière les placards est le premier passage à condamner.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Fresnes_Val_Marne_1.jpg'),
      },
      {
        nom: 'L’ouest : la Peupleraie et les Anémones',
        texte: 'Les ensembles de l’ouest ont été bâtis dans les années 1960 et 1970 sur d’anciennes prairies de la **Bièvre**. Dans ces appartements, le couloir distribue tout : penderie d’un côté, chambres de l’autre. Un tapis de couloir en laine devient alors un pont pour la **mite des vêtements**, dont les larves vivent sous les bords. Nous le relevons en premier, puis nous vérifions les deux pièces qu’il relie.',
        photo: photoVille('fresnes', 'domaine-de-la-peupleraie.jpg', 'Pelouses et immeuble du domaine de la Peupleraie', 'Le **domaine de la Peupleraie** : en appartement, un tapis de couloir peut relier une penderie infestée aux chambres voisines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Domaine_Peupleraie_-_Fresnes_(FR94)_-_2022-05-29_-_1.jpg'),
      },
      {
        nom: 'Le nord : la Vallée aux Renards, les Groux, Charcot-Zola',
        texte: 'Entre la Bièvre et l’A86, le quartier nord mêle ensembles collectifs et programmes plus récents autour de la **place Charcot**. Quand plusieurs appartements ouvrent sur le même palier, la frontière utile est la porte d’entrée. Un papillon qui vole dans l’escalier ne dit pas d’où il vient ; un placard à provisions inspecté chez deux voisins, si. Nous proposons cette vérification croisée quand les signes le justifient.',
        photo: photoVille('fresnes', 'bievre-pres-de-la-bievre.jpg', 'La Bièvre à ciel ouvert dans le parc des Prés de la Bièvre', 'La **Bièvre au parc des Prés** : au nord de Fresnes, la question à poser est celle du palier, plus que celle du jardin.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fresnes_Bi%C3%A8vre_dans_le_parc_des_pr%C3%A9s_de_la_Bi%C3%A8vre.jpg'),
      },
      {
        nom: 'La Cerisaie, l’écoquartier et le parc Médicis',
        texte: 'Le long de l’**A6**, un immeuble allongé sert de mur antibruit à l’écoquartier, habité depuis la fin de 2014. De part et d’autre, des parcs d’activités. Dans un logement récent, les passages sont moins visibles : joint de plinthe, coulisse de placard, caisson d’évier. Dans un local professionnel, c’est le **rack** : une palette de denrées infestée touche la suivante. Nous raisonnons par travée, comme on isole une voie de circulation.',
        photo: photoVille('fresnes', 'autoroute-a6.jpg', 'Les voies de l’autoroute A6 vues depuis un pont à Fresnes', 'L’**A6 à Fresnes** : la route sépare les secteurs, un sac étanche sépare les stocks sains des stocks atteints.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Highway_A6_France_2011_03.jpg'),
      },
      {
        nom: 'Les pavillons et les lotissements anciens',
        texte: 'Les premiers lotissements datent des **années 1930**. Une maison ajoute des compartiments à l’appartement : cave, garage, comble. L’avantage, c’est qu’on peut y mettre un objet suspect à l’écart ; le piège, c’est qu’on l’y oublie. Un vieux tapis descendu « pour voir » à la cave est justement l’une des sources citées par l’université du Kentucky. Nous vous demandons d’ouvrir ces pièces, même celles où vous n’allez plus.',
        photo: photoVille('fresnes', 'allee-des-cepages.jpg', 'Pavillon à lucarnes derrière une haie taillée, allée des Cépages', 'Un pavillon de l’**allée des Cépages** : derrière une lucarne, un comble fermé peut garder longtemps un lainage oublié.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_C%C3%A9pages_-_Fresnes_(FR94)_-_2022-05-29_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel papillon franchit vos placards ? Les deux mites de Fresnes en photos',
    intro: 'Savoir laquelle vous avez, c’est savoir quel compartiment fermer. La mite alimentaire circule entre les paquets, la mite des vêtements entre les textiles, et l’une n’envahit jamais le territoire de l’autre.',
    items: [
      {
        nom: 'La pyrale, qui passe d’un paquet à l’autre',
        texte: 'Deux couleurs sur une même aile, **claire à la base, cuivrée au bout** : le papillon des provisions se reconnaît à l’œil nu. Il apparaît quand la pièce est à environ **20 °C**, donc aussi l’hiver dans un logement chauffé. Une ponte compte de 100 à 300 œufs. Un seul adulte dans une cuisine justifie d’ouvrir tous les paquets de denrées sèches.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** posée : aile bicolore, taille modeste, et un placard à vérifier dans la foulée.' },
      },
      {
        nom: 'Le cadavre qui trahit une étagère',
        texte: 'Un papillon mort au fond d’un tiroir fermé n’y est pas arrivé par hasard : il a grandi dedans ou juste à côté. Servez-vous-en comme d’un repère. Regardez l’étagère du dessous, puis les fentes voisines, à la recherche d’un **cocon** ou d’une larve claire de 12 à 14 mm. C’est ainsi que nous délimitons la zone à traiter dans une rangée de placards.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** au fond d’un tiroir : elle indique le placard où commencer.' },
      },
      {
        nom: 'Le papillon doré qui reste dans son coin',
        texte: 'De **7 à 10 mm**, uniformément doré, il se cache dès qu’on allume. Il ne cherche ni miettes ni farine, et sa bouche ne sert à rien : l’adulte ne se nourrit pas. Ses larves mangent laine, soie, plumes, fourrure, feutre et cuir. L’endroit où vous le voyez est donc une première indication : cherchez la matière animale la plus proche.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : vue dans une housse ou sous un tapis, elle désigne le textile à isoler.' },
      },
      {
        nom: 'Le trou, dernier signe à apparaître',
        texte: 'Quand le tissu est percé, les larves travaillent depuis un moment. Avant le trou viennent la surface rasée, les **tubes de soie** plaqués sur la fibre et les crottes teintées comme la laine. Cols, revers et coutures sont touchés d’abord, parce que la transpiration s’y dépose. Contrôlez aussi le vêtement pendu juste à droite et celui juste à gauche.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué** : le voisin de cintre est à contrôler le même jour.' },
      },
    ],
  },
  local: {
    titre: 'De quelle façon les mites se propagent dans un appartement fresnois',
    paras: [
      '**D’un paquet à l’autre.** Un sachet replié avec une pince n’est pas fermé. La larve sort, longe l’étagère, entre dans le sachet voisin. Farine, semoule, riz, pâtes, cacao, thé, épices : la liste des denrées concernées est longue, et un placard où tout se touche se comporte comme un seul grand paquet. Le bocal à joint, un par denrée, est la première cloison à dresser.',
      '**D’un vêtement à l’autre.** Une penderie serrée met tous les lainages en contact. Un manteau rangé avec des traces de sueur attire les larves, puis elles passent au revers voisin sans jamais se montrer. À l’inverse, un vêtement porté régulièrement est rarement atteint. Espacer, laver, mettre en housse ce qui ne servira pas avant l’hiver prochain : trois gestes qui transforment une rangée ouverte en cases séparées.',
      '**D’une pièce à l’autre.** C’est nous qui servons de transporteur. On emporte le paquet suspect au salon pour mieux voir, on pose le pull troué sur le lit, on promène l’aspirateur dont le sac n’a pas été changé. Un objet douteux doit être emballé **là où il se trouve**, avant tout déplacement. C’est la consigne que nous répétons au téléphone, et celle qui change le plus le résultat.',
      '**D’un logement à l’autre.** La mite alimentaire vole et peut franchir une porte ouverte. Dans un grand ensemble, cela ne signifie pas que tout l’immeuble soit pris : il peut n’y avoir qu’un seul foyer et quelques visiteurs. Le bon réflexe est de chercher lequel des logements abrite les larves. Des papillons sans larve, c’est une visite ; des larves dans la farine, c’est une adresse.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Fresnes (94260) : délimiter, isoler, traiter, surveiller',
    etapes: [
      { t: 'Délimiter', x: 'À partir de vos photos et de vos réponses, nous posons une première frontière : une étagère, une pièce, plusieurs. Le prix en découle, **120 € TTC au minimum pour une pièce**, avec un devis gratuit quand la zone est plus grande ([prix du traitement des mites](/tarifs/mites)).' },
      { t: 'Isoler', x: 'Sur place, avant tout traitement, les denrées atteintes partent en sacs noués et les textiles suspects en sacs individuels. Ce qui est sain est mis de côté, fermé, identifié. À partir de ce moment, plus rien ne circule entre les deux.' },
      { t: 'Traiter la zone, et elle seule', x: 'Le technicien aspire les fentes, passe la **vapeur sèche** sur les étagères, tapis et sièges adaptés, conseille le **froid** pour les pièces délicates et réserve l’**insecticide** aux interstices : plinthes, dos de meubles, trous de fixation. Ni vos assiettes, ni vos draps, ni vos pulls ne sont pulvérisés.' },
      { t: 'Surveiller la frontière', x: 'Un piège à phéromones placé en limite de zone montre si des mâles volent encore. Nous vous indiquons comment le lire. La garantie dure **un an** ; elle prévoit un nouveau passage si besoin, et l’attestation est disponible pour votre bailleur.' },
    ],
  },
  cas: {
    titre: 'Cinq passages que notre exterminateur de mites referme à Fresnes (94260)',
    cas: [
      { t: 'Le tiroir à goûters des enfants', x: 'Situation type : biscuits, chocolat et céréales entamés dans le même tiroir. Une larve trouvée dans un paquet condamne les emballages ouverts autour, pas les conserves. Tiroir vidé, glissières aspirées, vapeur sur le bois, denrées neuves en boîtes à joint. Si le reste de la cuisine est sain, le traitement se limite à ce meuble.' },
      { t: 'La penderie commune de deux adolescents', x: 'Imaginons deux garde-robes, une seule tringle, des trous dans les bonnets et les gros pulls. Nous séparons les textiles en sacs, nous distinguons ce qui se lave à chaud de ce qui passe au froid, puis nous traitons les angles du placard et la plinthe. Le partage des étagères reprend une fois tout contrôlé.' },
      { t: 'Des papillons dans la cage d’escalier', x: 'Imaginons trois étages qui se renvoient la question. Avec l’accord du syndic, nous regardons les locaux communs et les cuisines des volontaires. Si des larves sont trouvées dans un logement, c’est lui que l’on traite. Les autres reçoivent des consignes simples et, au besoin, un piège de contrôle.' },
      { t: 'Le box de garde-meuble que l’on vide', x: 'Un tapis, des couvertures et un fauteuil reviennent après des années. Tout remonter dans l’appartement serait une erreur. Dans ce cas type, chaque textile est examiné dans le sac, puis nettoyé, congelé ou écarté. Le logement n’a alors besoin d’aucun traitement, ce qui est la meilleure issue possible.' },
      { t: 'La travée d’un entrepôt alimentaire', x: 'Prenons un stock de fruits secs dans un parc d’activités. L’enjeu est d’éviter que l’infestation gagne les autres références. Lots mis à l’écart avec le responsable, rayonnages aspirés, fentes traitées hors contact avec les denrées, pièges par travée. Le compte rendu écrit trouve sa place dans votre dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Fresnes, copropriétés et locations : tracer aussi la limite des dépenses',
    paras: [
      'La règle suit les murs. Derrière votre porte, dans vos placards et vos vêtements, le traitement est en principe à votre charge, que vous soyez propriétaire occupant, comme **48,8 %** des habitants de la commune en 2019, ou locataire. Une mite arrivée avec les courses n’engage pas le bailleur.',
      'Elle se déplace si le problème existait avant le bail. La **loi de 1989, article 6**, impose de remettre un logement sans infestation d’espèces nuisibles ou parasites, et un logement décent n’en comporte pas, rappelle service-public.fr. Votre dossier tient en trois éléments : la date d’entrée, des photos horodatées, un courrier envoyé rapidement.',
      'Elle change encore dans les espaces partagés : escalier, local à vélos, gaine, cave commune. Le **syndic** ou le bailleur commande alors l’intervention, dont le coût entre dans les charges récupérables au titre de la désinsectisation des parties communes. Notre guide détaille [la répartition des frais en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour traiter des mites à Fresnes ?', a: 'Le tarif d’entrée est de **120 € TTC** pour une pièce. Deux pièces, un pavillon avec cave ou un local d’activité passent par un devis, toujours gratuit. Tout est expliqué sur la page [prix mites](/tarifs/mites).' },
    { q: 'Comment isoler un paquet infesté sans en mettre partout ?', a: 'Apportez le sac au paquet, pas l’inverse. Glissez-le dedans sans le secouer, chassez l’air, nouez, puis sortez le tout du logement. Passez ensuite l’aspirateur sur l’étagère et dans les trous. Les paquets voisins se contrôlent un à un, au-dessus d’une assiette claire.' },
    { q: 'Les mites peuvent-elles traverser un mur entre deux appartements ?', a: 'Un mur plein, non. Mais un passage de tuyau, une gaine ou une porte laissent circuler un papillon, et une larve peut se loger dans un interstice. Si vos denrées sont toutes sous bocal et que des adultes arrivent encore, cherchez l’ouverture la plus proche et parlez-en au voisin.' },
    { q: 'Une housse à fermeture éclair protège-t-elle vraiment un manteau ?', a: 'Oui, à condition que le manteau y entre propre et sain et que la housse soit fermée jusqu’au bout. Enfermer un vêtement déjà pondu revient à offrir aux larves une chambre particulière. Lavage ou nettoyage à sec d’abord, housse ensuite.' },
    { q: 'J’habite un grand ensemble du sud de Fresnes : dois-je prévenir le gardien ?', a: 'Prévenez-le si des papillons se montrent dans l’escalier, les gaines ou les caves. Pour quelques insectes dans votre seule cuisine, commencez par vos provisions. Un gardien informé peut faire le lien entre deux logements qui se croient chacun seuls touchés.' },
    { q: 'Peut-on condamner la cuisine le temps du traitement ?', a: 'C’est même utile. Après une application dans les fentes, le technicien vous donne un délai avant de réutiliser la pièce. Prévoyez le repas ailleurs et sortez la vaisselle des placards concernés. Si seule la vapeur sèche est employée, l’attente se limite au séchage.' },
    { q: 'Mon appartement de l’écoquartier est récent : suis-je à l’abri ?', a: 'La date de construction ne protège pas. Un logement neuf a moins de fentes, mais les mites voyagent dans les denrées et les lainages que l’on y apporte. L’avantage du neuf est ailleurs : il est plus facile à inspecter et à nettoyer à fond.' },
    { q: 'Où vont les larves quand elles quittent le paquet de farine ?', a: 'Vers le haut, le plus loin possible : jonction du mur et du plafond, dessus de meuble, rail de placard. Elles y tissent un cocon. Voilà pourquoi vider le garde-manger ne fait que la moitié du travail, et pourquoi nous examinons le pourtour de la pièce.' },
    { q: 'Mes trois chambres ont des placards : dois-je toutes les traiter ?', a: 'Pas forcément. Le traitement suit les traces, pas le nombre de portes. Nous vérifions chaque placard, et seuls ceux qui contiennent larves, soie ou crottes sont repris. Les autres reçoivent des consignes de rangement et un contrôle ultérieur si vous le souhaitez.' },
    { q: 'Une seule mite des vêtements dans la salle de bains, faut-il s’alarmer ?', a: 'Non, mais il faut chercher. Elle n’a rien à manger dans une salle de bains, donc elle vient d’à côté : peignoir de laine, tapis du couloir, panier de linge oublié. Commencez par ce qui se trouve à quelques mètres.' },
    { q: 'Les larves survivent-elles dans un sac fermé ?', a: 'Elles peuvent continuer à manger si le sac contient leur nourriture. Un sac isole, il ne tue pas. Il faut ensuite agir : jeter la denrée, laver ou nettoyer à sec le textile, ou le placer deux semaines au minimum entre −18 et −20 °C.' },
    { q: 'Pourquoi trier avant de traiter, et pas l’inverse ?', a: 'Parce qu’un aliment infesté laissé en place relance le cycle, quel que soit le soin apporté aux murs. L’université du Kentucky le souligne : tuer les adultes ne résout rien, il faut trouver et détruire la source. Le tri est la moitié du traitement.' },
    { q: 'Faut-il aussi vider les placards à conserves ?', a: 'Les boîtes métalliques et les bocaux intacts ne risquent rien pour leur contenu, mais une larve peut avoir choisi le dessous d’une boîte ou le pli d’une étiquette pour se transformer. On les sort, on les essuie, on aspire l’étagère, on les remet.' },
    { q: 'Quel est le rôle exact des pièges collants à phéromones ?', a: 'Ils informent. Seuls les mâles sont attirés ; les femelles fécondées continuent de pondre. En plaçant un piège par pièce, on voit quel compartiment est encore actif. Attendre d’eux qu’ils vident le logement serait une erreur, même en les multipliant.' },
    { q: 'Existe-t-il un traitement contre les mites sans insecticide ?', a: 'Oui : aspiration minutieuse, vapeur sèche, froid, lavage à chaud. Pour un foyer bien délimité, cela peut constituer tout le traitement. L’insecticide intervient lorsque des larves se sont réparties dans le bâti, et uniquement dans les fentes.' },
    { q: 'Les mites sont-elles liées à un manque d’hygiène ?', a: 'Non. Un paquet peut être contaminé avant l’achat, et un tapis ancien arriver avec ses œufs. Ce qui joue, c’est le temps pendant lequel l’objet reste immobile. Une maison très propre avec un placard jamais ouvert offre aux mites tout ce qu’elles demandent.' },
    { q: 'Je vois aussi de petites bêtes rapides sous l’évier : encore des mites ?', a: 'Une mite vole ou rampe lentement. Un insecte plat qui file à la lumière évoque plutôt un cafard ; voyez [cafards à Fresnes](/cafards/fresnes). Il est possible d’avoir les deux, et nous le vérifions pendant la même visite.' },
    { q: 'Dans quelles communes proches de Fresnes traitez-vous les mites ?', a: 'Nous allons chez vos voisins d’[Antony](/mites/antony), de [L’Haÿ-les-Roses](/mites/l-hay-les-roses), de [Chevilly-Larue](/mites/chevilly-larue) et de [Rungis](/mites/rungis), puis dans le reste de l’Île-de-France. Voir [notre service contre les mites](/services/mites).' },
    { q: 'Que se passe-t-il si les mites réapparaissent dans une autre pièce ?', a: 'Vous nous appelez. La garantie d’un an couvre l’infestation traitée : nous vérifions s’il s’agit d’un reste du premier foyer ou d’une nouvelle entrée, et nous repassons si besoin. Gardez l’insecte dans un petit pot, son espèce répondra à la moitié de la question.' },
    { q: 'Quelles informations donner au premier appel ?', a: 'La pièce, le type de denrée ou de tissu, le moment où tout a commencé, ce que vous avez déjà jeté. Avec une photo par WhatsApp, c’est encore mieux. Au **07 68 07 72 19**, nous vous guidons pour isoler la zone et nous fixons le prix du traitement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Fresnes (94260) : sept cloisons à poser',
      points: [
        '**Entre les denrées** : un bocal à joint pour chacune, sans exception.',
        '**Entre les lainages** : du propre, en housse, avec de l’espace.',
        '**Entre le sain et l’atteint** : un sac noué, rempli à l’endroit même.',
        '**Entre le produit et vous** : l’insecticide reste dans les fentes, loin des aliments et des tissus.',
        '**Entre deux pièces** : une seule traitée si une seule est touchée, dès 120 € TTC ([tarifs](/tarifs/mites)).',
        '**Entre deux logements** : une enquête commune quand l’escalier est concerné.',
        '**Entre aujourd’hui et l’an prochain** : douze mois de garantie, et une **urgence** entendue 7j/7.',
      ],
    },
    barometre: 'Les durées, les pontes et les températures mentionnées ici sont tirées des sources listées au bas de la page. Vous pouvez aussi comparer [les deux mites en sept points](/blog/mites-alimentaires-ou-mites-des-vetements-difference) ou lire [comment les mites arrivent dans la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Vous ne savez pas nommer l’insecte ? Rien de grave : placez-le dans un petit bocal, prenez-le en photo et comparez-le avec notre page [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des mites à Fresnes : un outil pour chaque type de passage',
      intro: 'Fente, fibre, étagère, volume d’une pièce : les larves et les adultes n’empruntent pas les mêmes chemins. Voici ce que nous employons pour chacun, et dans quel ordre.',
      items: [
        { t: 'Pour les fentes : l’embout fin', x: 'Rail, charnière, trou de taquet, jonction de plinthe : l’aspiration retire cocons, œufs et poussière nourricière. On commence par là, car tout produit appliqué sur de la saleté travaille mal.' },
        { t: 'Pour les surfaces : la vapeur sèche', x: 'Elle passe sur le bois verni, le carrelage, la mousse d’un siège ou un tapis qui la tolère. Pas de résidu, donc pas de contrainte durable pour la cuisine. Son action s’arrête quand l’appareil s’éteint : il faut couvrir toute la zone.' },
        { t: 'Pour les textiles délicats : le congélateur', x: 'Un sac étanche, −18 à −20 °C, au moins quatorze jours. Le procédé convient à la soie, à la fourrure et au cachemire. Pour les denrées en petite quantité, quatre jours à −18 °C sont indiqués.' },
        { t: 'Pour l’inaccessible : l’insecticide ciblé', x: 'Derrière un meuble fixé, sous une plinthe collée, le long d’une gaine. L’application est faite par un technicien Certibiocide, en faible quantité, placards vides, avec un délai de retour précisé.' },
        { t: 'Pour le volume : le piège témoin', x: 'Il ne ferme aucun passage mais montre ceux qui restent ouverts. Nous en posons un là où il renseigne, pas un sur chaque meuble.' },
      ],
    },
    pourquoi: {
      titre: 'Fresnes : ce que vous gagnez à confier vos mites à une société de désinsectisation',
      items: [
        { t: 'Une zone clairement définie', x: 'Vous savez ce qui est touché, ce qui ne l’est pas, et vous ne payez pas pour des pièces saines.' },
        { t: 'Moins de gaspillage', x: 'Isoler permet de garder les denrées intactes et les vêtements récupérables, au lieu de tout jeter dans la panique.' },
        { t: 'Un prix fixé avant la visite', x: 'Photos, échange, devis gratuit : le montant est connu avant que vous ne preniez votre décision.' },
        { t: 'Des horaires compatibles avec le travail', x: 'Soir, samedi, dimanche : nous venons sans majoration, y compris dans les parcs d’activités.' },
        { t: 'Un interlocuteur pour l’immeuble', x: 'Bailleur, syndic, gardien : nous pouvons leur expliquer la situation et leur remettre une attestation.' },
        { t: 'Un véhicule qui ne raconte rien', x: 'Banalisé si vous le demandez. Vos voisins de palier n’apprendront que ce que vous voudrez leur dire.' },
      ],
    },
    attente: {
      titre: 'À Fresnes, en attendant le technicien : contenir les mites sans les disperser',
      faire: [
        'Garder **fermée** la porte de la pièce concernée.',
        'Emballer chaque objet suspect **sur place**, puis nouer.',
        'Coller une étiquette sur les sacs : **contenu, date, pièce**.',
        'Changer le **sac de l’aspirateur** après chaque passage.',
        'Noter les endroits où il n’y a **aucun signe** : c’est utile aussi.',
      ],
      eviter: [
        'Porter les paquets ouverts **d’une pièce à l’autre**.',
        'Stocker les sacs suspects dans un **couloir commun**.',
        'Mélanger les pulls atteints et les pulls sains dans le **même bac**.',
        'Reboucher une fente **avant** qu’elle ait été aspirée et traitée.',
        'Compter sur une **bombe** pour vider l’appartement de ses mites.',
      ],
      note: 'Des piqûres pendant la nuit ne viennent pas des mites, qui ne piquent pas. Dans ce cas, consultez la page [punaises de lit à Fresnes](/punaises-de-lit/fresnes) avant de vider la penderie.',
    },
    tarifsIntro: 'À Fresnes, plus la zone est petite, plus l’addition l’est aussi. Voilà un argument de poids pour isoler tôt : un placard se traite au tarif d’une pièce, un appartement entier demande un devis.',
    garantie: {
      titre: 'Et si une mite repasse la frontière ? Notre garantie d’un an à Fresnes',
      paras: [
        'Après le traitement, un ou deux papillons peuvent encore sortir de cocons formés plus tôt. Le piège témoin les compte pour vous. Ce qui doit vous faire réagir, c’est une larve vivante, un nouveau voile de soie, ou une pièce jusque-là saine où des adultes se montrent.',
        'Dans ce cas, une photo suffit pour ouvrir le dossier. Nous reprenons la délimitation depuis le début et nous repassons si besoin, pendant **un an**. Les cloisons que vous avez posées, bocaux, housses, sacs, font partie de l’accord : si elles disparaissent, l’infestation retrouve ses chemins.',
      ],
    },
    pros: {
      titre: 'Entrepôts, cantines, commerces de Fresnes : contenir les mites par lot',
      intro: 'Parcs Médicis et de la Cerisaie, commerces du centre, place Charcot : dans un stock, le compartiment s’appelle un lot. Nous travaillons avec vos numéros, vos travées et vos horaires.',
      items: [
        { t: 'Plateformes et grossistes', x: 'Mise à l’écart des lots atteints, aspiration des rayonnages, traitement des fentes de structure, pièges numérotés par allée.' },
        { t: 'Cuisines collectives', x: 'Réserve sèche inspectée de la porte au fond. Le règlement (CE) n° 852/2004 oblige l’exploitant à maîtriser les organismes nuisibles ; notre compte rendu écrit montre ce qui a été fait.' },
        { t: 'Boulangeries et épiceries', x: 'Farine en sacs, vrac, biscuits : intervention tôt ou tard, hors contact avec les denrées, et conseils de rotation pour le personnel.' },
        { t: 'Garde-meubles et vestiaires', x: 'Tapis, couvertures, uniformes : contrôle des arrivées, traitement du local, remise de consignes aux usagers. Voir aussi [l’offre pour les professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Fresnes après les mites : conserver des compartiments étanches',
      items: [
        { t: 'Une quarantaine pour les arrivées', x: 'Tapis donné, farine en gros, manteau d’occasion : tout reste en sac jusqu’à ce qu’on l’ait examiné.' },
        { t: 'Un placard qui respire', x: 'Laissez voir le fond des étagères. Ce que l’on aperçoit se contrôle en une minute, ce qui est entassé jamais.' },
        { t: 'Un lavage avant la housse', x: 'Chaud si l’étiquette l’autorise, sinon nettoyage à sec. Le vêtement propre n’attire plus les larves par ses traces de sueur.' },
        { t: 'Une ronde sous les tapis', x: 'Bords, dessous, partie glissée sous l’armoire : l’aspirateur y va à chaque changement de saison.' },
        { t: 'Un stock de cave surveillé', x: 'Aucun lainage descendu sans nettoyage, aucune denrée sèche laissée en sac papier, et une visite de temps à autre.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Fresnes (94260) : bloquer la propagation dès l’appel',
      paras: [
        'Stock menacé avant une livraison, emménagement prévu dans un logement infesté, garde-robe de travail attaquée : la première réponse à une **urgence** est de dire quoi fermer, quoi emballer et quoi laisser en place. Nous vous le disons au téléphone.',
        'Composez le **07 68 07 72 19**, ou écrivez par WhatsApp. Un **exterminateur de mites** étudie vos photos et organise le traitement à Fresnes, en semaine comme le week-end, sans supplément de prix.',
      ],
    },
    mairieNote: 'Pour des mites chez soi, la **mairie de Fresnes** n’est pas compétente : le **propriétaire** répond d’un logement infesté à la remise des clés, le **syndic** ou le bailleur des espaces partagés. Le service communal d’hygiène peut être alerté lorsqu’un logement délaissé ou insalubre touche tout un immeuble.',
  },
}

export default fiche
