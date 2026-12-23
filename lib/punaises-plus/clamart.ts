import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92023',
  signes: {
    titre: 'Clamart : repérer des punaises de lit, du matelas à la multiprise',
    intro: 'Commencez là où la tête repose, puis descendez vers les pieds, enfin vers les murs. Cet ordre vaut dans un pavillon du Petit-Clamart comme dans un appartement de la Plaine. Les photos vous donnent la forme, les légendes le bon recoin.',
    items: [
      'Ovale, aplatie, couleur caramel foncé. Elle aime les trous de vis d’un **lit en kit** : retirez un cache en plastique et regardez au fond avec la lampe du téléphone.',
      'Elles ressemblent à l’adulte en miniature, le pigment en moins. Un doigt de poussière sous le lit suffit à les masquer : éclairez à ras du sol, sans balayer.',
      'Des grains d’un millimètre fixés dans un angle sec. Au centre ancien, passez en revue la tranche des portes de placard et le revers des plinthes en bois.',
      'Regroupées comme des points de stylo, elles signalent un endroit où l’insecte stationne. Derrière une table de nuit, vérifiez la prise et la rallonge.',
      'Leur dessin varie d’une personne à l’autre : simple rougeur chez l’un, plaque gonflée chez l’autre. Notez la date plutôt que de compter les boutons.',
      'Un nid regroupe toutes les tailles au même endroit. Dans un immeuble, il se trouve parfois contre la cloison du voisin : mesurez la distance et transmettez-la-nous.',
    ],
  },
  chiffres: {
    titre: 'Clamart, ses logements et les punaises de lit : neuf données pour comprendre',
    intro: 'La commune a gagné des milliers de logements en quelques années tout en gardant ses maisons et son parc social. Voici ce que l’Insee en dit, et ce que cela change pour une inspection.',
    lignes: [
      { i: 'Résidences principales', v: '25 709 en 2023, 22 216 en 2017', x: 'Une ville qui grandit voit passer des camions, des meubles donnés et des literies remontées à la hâte.' },
      { i: 'Appartements', v: '20 670, soit 73,4 %', x: 'Le plafond de l’un est le plancher de l’autre. On interroge toujours l’étage du dessus et celui du dessous.' },
      { i: 'Maisons', v: '7 191, soit 25,5 %', x: 'Un logement sur quatre se parcourt de haut en bas, sans oublier la pièce qui sert aux petits-enfants.' },
      { i: 'Logements HLM loués vides', v: '5 898, soit 22,9 %', x: 'Le bailleur commande et règle ; vous fournissez les photos, les dates et les heures où quelqu’un peut ouvrir.' },
      { i: 'Personnes seules', v: '10 272, soit 39,6 % des ménages', x: 'Elles étaient 7 083 en 2012. Un carnet de piqûres remplace le témoin que l’on n’a pas sous la main.' },
      { i: 'Deux-pièces', v: '5 279, soit 20,5 %', x: 'Une chambre, un convertible : deux couchages à inspecter, même si le second ne sert qu’aux amis.' },
      { i: 'Emménagés depuis moins de deux ans', v: '3 099 ménages, soit 12,1 %', x: 'Un lit remonté récemment a encore ses vis accessibles. C’est la meilleure période pour l’examiner.' },
      { i: 'Clamartois de moins de 15 ans', v: '10 639, soit 18,2 %', x: 'Cela fait bien des petits lits bas, des tiroirs à peluches et des nuits passées chez les grands-parents.' },
      { i: 'Hébergement touristique en 2026', v: '5 hôtels et 2 résidences, 560 places dans ces dernières', x: 'Des séjours de quelques semaines : la valise y reste ouverte, ce qui en fait le premier objet à vérifier.' },
    ],
    note: 'Origine : recensement de la population de 2023 et fichier des hébergements au 1er janvier 2026, Insee. Aucun de ces nombres ne compte des insectes ; pour cela, voyez les études réunies dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Haut ou bas de Clamart : quel traitement des punaises de lit selon votre adresse ?',
    intro: 'Le bois sépare deux façons d’habiter, et nos techniciens n’ouvrent pas la même mallette partout. Repérez votre logement ; si vous hésitez entre deux lignes, lisez les deux.',
    lignes: [
      { l: 'Trois-pièces à la cité de la Plaine', risque: 'Mur commun, gaine de la salle d’eau, lits des enfants', methode: 'Froid sur les couchages, vapeur aux passages de tuyaux', preparer: 'Signaler au gardien, noter les voisins gênés' },
      { l: 'Pavillon du Petit-Clamart', risque: 'Chambre d’amis, sous-sol occupé, combles', methode: '**Vapeur sèche** et neige carbonique, pièce par pièce', preparer: 'Laisser chaque matelas dans sa chambre' },
      { l: 'Appartement ancien près de l’hôtel de ville', risque: 'Joints de parquet, plinthes hautes, porte condamnée', methode: 'Vapeur lente sur les bois, lit démonté sur place', preparer: 'Enlever les tapis, vider le bas des placards' },
      { l: 'Logement récent du quartier de la Gare', risque: 'Lit, canapé, coffre de rangement', methode: '**Cryogénie** ciblée si la colonie est jeune', preparer: 'Rassembler le linge, sortir la boîte à outils' },
      { l: 'Colocation d’internes au Jardin-Parisien', risque: 'Plusieurs chambres fermées, salon partagé', methode: 'Toutes les pièces à dormir le même jour', preparer: 'Donner un double des clés, afficher la date' },
      { l: 'Appartement en résidence de tourisme', risque: 'Convertible, penderie, bagages', methode: 'Froid sans résidu, logements voisins contrôlés', preparer: 'Alerter la réception avant de changer de chambre' },
    ],
    fin: 'Le traitement des punaises de lit commence à 290 € TTC, pour un studio ou un T1, avec les deux passages compris. Au-delà, décrivez-nous le logement : la page [tarifs](/tarifs/punaises-de-lit) montre les éléments qui entrent dans le calcul.',
  },
  guide: {
    titre: 'Vivre à Clamart face aux punaises de lit : sept habitudes qui font la différence',
    intro: 'Un carnet, un tournevis, une multiprise, deux brosses à dents : le quotidien fournit de bons outils pour repérer tôt et ne rien aggraver.',
    blocs: [
      {
        t: 'Sept matins, sept lignes : le carnet qui remplace les suppositions',
        paras: [
          'La mémoire arrange les choses. Au bout de trois semaines, on ne sait plus si la première démangeaison date du retour de vacances ou de l’arrivée du nouveau canapé. Prenez une feuille, tracez cinq colonnes : la date, la pièce, le dormeur, l’endroit du corps, ce que montre le drap. Une ligne par matin, y compris quand il ne se passe rien. Les jours vides comptent aussi. Accrochez la feuille à l’intérieur d’un placard, un crayon au bout d’une ficelle : on la remplit en attendant le café.',
          'Au bout d’une semaine, un dessin apparaît. Des boutons qui reviennent par vagues, toujours dans la même chambre et toujours au réveil, orientent vers le lit. Des piqûres le soir au jardin, jamais au réveil, racontent plutôt un moustique. Quant aux [taches noires sur les draps](/blog/taches-noires-draps-punaises-de-lit), elles pèsent davantage que tout le reste. Une ligne avec une tache vaut dix lignes avec un bouton.',
          'Joignez cette feuille à votre demande de devis. Elle nous indique par où commencer et combien de temps la colonie a pu avoir pour s’installer. Gardez-la ensuite jusqu’au second passage : c’est elle qui dira, jour après jour, si les lignes se vident. Un suivi écrit rassure mieux qu’une impression, surtout quand on dort mal depuis longtemps.',
        ],
      },
      {
        t: 'Le lit en kit : là où le tournevis en apprend plus que la lampe',
        paras: [
          'Un lit à monter soi-même, c’est une trentaine de perçages, des tourillons, des équerres, des caches adhésifs. Chacun forme un petit puits sombre à bonne distance du dormeur. L’extérieur peut être irréprochable et la visserie occupée. Gardez la notice : elle liste tous les assemblages, donc toutes les cachettes, dans l’ordre où il faut les ouvrir. Si vous l’avez perdue, le nom du modèle figure parfois sur une étiquette, sous une traverse.',
          'Procédez un angle à la fois, matelas relevé, un drap blanc étalé dessous. Retirez les caches, regardez au fond, glissez un cure-dent dans le trou, observez ce qui revient. Pas besoin de tout démonter : si le premier angle montre des points noirs, arrêtez-vous, revissez et appelez. Le démontage complet se fait avec le technicien, qui traite chaque pièce au fur et à mesure. Un lit en morceaux dans le couloir, lui, sème des insectes à chaque voyage.',
          'Au remontage, profitez-en pour améliorer les choses. Un peu de mastic dans les trous inutilisés, des pieds visibles plutôt qu’un sommier posé au sol, un tiroir de moins. Le bois brut aggloméré, à l’endroit des coupes, mérite un ruban de chant. Ce sont dix minutes de bricolage qui simplifieront chaque inspection future, une fois la garantie en cours.',
        ],
      },
      {
        t: 'À la Plaine : par quel appartement commencer la tournée ?',
        paras: [
          'Soixante-dix-sept immeubles, et une colonie qui n’en connaît qu’un seul. Quand un logement est touché, la visite suit un ordre logique : les deux appartements du même palier, puis celui du dessus, puis celui du dessous. On regarde d’abord les pièces collées à la chambre atteinte. Un logement situé trois étages plus haut, sans piqûre ni trace, peut attendre. Il sera averti quand même, par politesse et par prudence.',
          'Votre rôle consiste à fournir une carte, pas une enquête. Indiquez sur quel mur s’appuie la tête de lit, où passe la gaine, qui dort de l’autre côté si vous le savez. Laissez les noms au bailleur. Un habitant qui apprend par la rumeur qu’il est soupçonné n’ouvrira pas ; le même, prévenu par un courrier clair, prépare sa chambre et participe. Le bois du lit, la plinthe et la prise la plus proche suffisent à un premier contrôle chez lui.',
          'Cinq mille huit cent quatre-vingt-dix-huit ménages clamartois louent un logement social vide. Pour eux, la commande revient à l’organisme propriétaire. Notre dossier sur les [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social) décrit les démarches. En attendant la date, gardez la trappe de la gaine fermée, les sacs hors du palier et vos meubles à l’intérieur.',
        ],
      },
      {
        t: 'Réveil, console, enceinte, chargeur : la table de chevet branchée',
        paras: [
          'La punaise ne se nourrit pas d’électricité et la chaleur d’un transformateur ne la fait pas naître. Elle apprécie seulement un boîtier tiède, immobile, percé de fentes, à portée d’un dormeur. Le radio-réveil d’un parent, la console d’un adolescent, le babyphone du petit : ces appareils se regardent, sans être ouverts au couteau ni arrosés d’un produit. La veilleuse en forme de lune et le haut-parleur portatif entrent dans la même famille.',
          'Débranchez, posez l’objet sur une feuille claire, éclairez les grilles d’aération. Des points noirs autour des fentes ? Enfermez-le dans un sac transparent et montrez-le au technicien. Le congélateur est à éviter pour les appareils à batterie ou à écran, car la condensation les abîme. Un aérosol insecticide pulvérisé dans une prise est pire encore : il risque le court-circuit et n’atteint pas les œufs.',
          'La multiprise posée au sol, entre le lit et la plinthe, est le vrai point à surveiller. Fixez-la au mur, dégagez les câbles, supprimez ceux qui ne servent plus. Vous verrez alors la plinthe, donc les traces. Le jour du [traitement par le froid](/services/cryogenie-punaises-de-lit), nous intervenons à sec, ce qui permet de travailler tout près des équipements débranchés. Pensez à noter les réglages du réveil et de la box avant de couper le courant.',
        ],
      },
      {
        t: 'Asthme, grossesse, nouveau-né : parlez santé avant de parler méthode',
        paras: [
          'Une information donnée dès l’appel change le protocole. Quelqu’un est asthmatique, une femme enceinte dort dans la pièce, un bébé a son berceau contre le lit des parents ? Dites-le avant le devis, pas le matin de la visite. Nous pouvons alors privilégier la neige carbonique et la vapeur, qui laissent la chambre sans produit déposé sur les tissus. Le traitement des punaises de lit s’adapte à la personne la plus fragile du foyer, jamais l’inverse.',
          'Si un insecticide reste nécessaire, au fond de fissures très atteintes, le technicien Certibiocide vous explique où il l’applique, combien de temps rester à l’écart et comment aérer. Rien ne vous empêche de demander l’avis de votre médecin ou de votre sage-femme avec le nom du produit en main. Une question posée la veille vaut mieux qu’une inquiétude pendant un mois.',
          'Côté santé toujours, l’Anses rappelle que la punaise de lit ne transmet pas de maladie connue. Elle gâche le sommeil, elle fait se gratter, elle use les nerfs : cela suffit à justifier une intervention. Pour le tout-petit, notre article [bébé et punaises de lit](/blog/punaises-de-lit-bebe) détaille la literie, les vêtements et les bons réflexes en attendant notre venue.',
        ],
      },
      {
        t: 'Deux soirs chez l’un, trois chez l’autre : l’amour et la brosse à dents',
        paras: [
          'On ne partage pas encore un bail, mais déjà un oreiller. Le jour où l’un des deux trouve une punaise, la tentation est de se taire, par gêne. Mauvais calcul : l’autre l’apprendra de toute façon, avec des boutons en prime. Une phrase suffit, dite tôt : « J’ai trouvé un insecte dans ma chambre, regarde ton lit ce soir, je fais venir quelqu’un. » Celui qui l’entend n’a plus qu’à soulever son matelas.',
          'Suspendez les nuits alternées jusqu’au premier passage, ou choisissez un seul lit et tenez-vous-y. Le sac de week-end est le voyageur le plus probable : videz-le dans le tambour, lavez son contenu à 60 °C et laissez-le ouvert sur le carrelage. Les sous-vêtements oubliés dans un tiroir, le chargeur, le pull prêté méritent le même traitement que le reste. Dressez la liste à deux : on oublie toujours l’écharpe accrochée derrière la porte.',
          'Un seul logement est atteint ? On ne traite que celui-là, mais on inspecte l’autre, matelas et chevet. Nous pouvons fixer les deux rendez-vous à des dates proches. Et si l’histoire devient une installation commune, attendez la seconde visite avant de choisir quel canapé garder. La discussion sera peut-être plus délicate que celle sur les punaises, mais elle peut attendre deux semaines.',
        ],
      },
      {
        t: 'Mercredi chez les grands-parents, de l’autre côté du bois',
        paras: [
          'Le bois sépare le haut du bas de la commune, et des enfants le contournent chaque semaine avec un doudou, un pyjama et une tablette. Si une chambre est touchée d’un côté, l’autre foyer doit regarder ses lits le soir même. Le petit lit de la sieste, plié six jours sur sept, passe en premier : charnières, toile, sac de rangement. Vient ensuite le canapé où l’on fait la lecture, puis le coffre à déguisements.',
          'Simplifiez les bagages. Un pyjama et une brosse à dents restent sur place, un doudou jumeau aussi si l’enfant l’accepte. Le sac n’entre pas dans la chambre, il se pose sur une chaise de cuisine. Ces règles valent toute l’année, sans qu’il soit question d’insectes, et les plus jeunes les adoptent vite quand on en fait un petit rituel d’arrivée.',
          'Aux aînés, demandez si leur propre lit est facile à inspecter. Un matelas lourd ne se soulève plus à soixante-quinze ans ; proposez de le faire ensemble, entre le goûter et le départ. Vous vérifierez en même temps le fauteuil où l’on lit les histoires. Trois minutes par trimestre épargnent une grande opération plus tard, et un traitement des punaises de lit pris au début se limite parfois à une pièce.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'De la première trace à l’attestation : un traitement type des punaises de lit à Clamart',
    intro: 'Prenons l’exemple d’un T3 en logement social, une mère et ses deux garçons, des piqûres chez le cadet depuis une dizaine de jours.',
    etapes: [
      { t: 'La feuille de suivi', x: 'La mère note les matins à boutons et trouve des points noirs sur une latte. Elle photographie, écrit au bailleur et nous appelle.' },
      { t: 'Le chiffrage écrit', x: 'Au 07 68 07 72 19 ou par WhatsApp, nous demandons la surface et le nombre de lits. Le devis, gratuit, part à l’organisme.' },
      { t: 'Le week-end utile', x: 'Lessives à 60 °C, sacs noués, dessous de lits vidés. Les garçons gardent leur chambre, ce qui évite d’attirer l’insecte au salon.' },
      { t: 'Le passage du technicien', x: 'Les deux chambres et le canapé sont inspectés, puis traités selon le résultat. Les murs mitoyens donnent lieu à une note pour le bailleur.' },
      { t: 'Le retour, à J+10 ou J+15', x: 'La feuille de suivi sert de guide : on revient d’abord là où une ligne a été remplie. Les jeunes larves sont éliminées.' },
      { t: 'Le classeur', x: 'Attestation, compte rendu, dates : tout est rangé avec le bail. La garantie d’un an couvre les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Clamart : six critères pour confier votre logement à la bonne entreprise',
    intro: 'Prenez le téléphone et un stylo. Une société de désinsectisation à l’aise dans son métier répond à ces six points sans détour ; faites-nous passer le même examen.',
    criteres: [
      { t: 'Elle pose des questions de santé', x: 'Bébé, asthme, grossesse, animal : si personne ne vous interroge, signalez-le vous-même et observez la réaction. Un silence ou une phrase toute faite doit vous alerter.' },
      { t: 'Elle démonte ce qu’il faut', x: 'Un lit vissé se vérifie outils en main. Demandez qui le démonte, qui le remonte et si cela figure au devis.' },
      { t: 'Elle annonce son prix d’abord', x: 'Le chiffre doit être connu avant le déplacement. Studio et T1 : dès **290 € TTC** chez nous ; au-delà, sur devis.' },
      { t: 'Elle revient', x: 'Une seule visite laisse éclore les œufs. Nos deux passages sont compris, à 10 ou 15 jours d’écart.' },
      { t: 'Elle est certifiée', x: 'Le **Certibiocide** est personnel : il doit être au nom de l’exterminateur qui se présente, pas seulement affiché au bureau.' },
      { t: 'Elle laisse une trace écrite', x: 'Attestation datée et garantie d’un an : ces deux documents comptent pour un bailleur, une crèche ou un futur acheteur.' },
    ],
  },
  faq: [
    { q: 'Combien de jours faut-il noter les piqûres avant de consulter un professionnel ?', a: 'Une semaine de notes suffit, et vous pouvez nous envoyer une photo dès le premier matin. Le carnet sert à préciser la chambre et le rythme, pas à retarder l’appel. Si vous trouvez un insecte, une mue ou des points noirs sur le sommier, n’attendez pas la fin de la semaine.' },
    { q: 'Les punaises de lit entrent-elles dans les appareils électroniques ?', a: 'Cela arrive, surtout dans un réveil, une enceinte ou une multiprise placés contre le lit. Débranchez l’appareil, isolez-le dans un sac transparent et montrez-le au technicien. Évitez l’aérosol et le congélateur pour tout ce qui contient une batterie. Loin d’un couchage, téléviseur et ordinateur sont rarement concernés.' },
    { q: 'Je suis enceinte : puis-je rester chez moi pendant le traitement ?', a: 'Avec la neige carbonique et la vapeur, aucun insecticide n’est déposé ; nous vous proposons malgré tout de patienter dans une autre pièce. Si un produit s’avère nécessaire, le technicien précise la durée d’absence et l’aération. Signalez votre grossesse à l’appel, et demandez conseil à votre médecin en cas de doute.' },
    { q: 'Dois-je dire à mon compagnon que j’ai des punaises de lit ?', a: 'Oui, et le plus tôt possible, pour qu’il inspecte son propre lit. Lavez à 60 °C les vêtements qui font la navette et gardez un seul lieu pour dormir jusqu’au premier passage. Si son logement présente aussi des traces, deux interventions rapprochées évitent que l’insecte revienne par un sac.' },
    { q: 'Peut-on remonter un lit en kit juste après l’intervention ?', a: 'Oui, le technicien le remonte ou vous indique comment faire avant de partir. Attendez le second passage pour boucher les perçages et coller des chants neufs, car il faut encore pouvoir inspecter ces endroits. Gardez les vis dans un petit sac étiqueté : elles se vérifient, elles aussi.' },
    { q: 'Quand parler d’urgence pour des punaises de lit à Clamart ?', a: 'Quand un nourrisson ou une personne fragile est piqué, quand plusieurs pièces sont prises ou quand personne ne dort plus. Dites-le au téléphone, 7j/7, au 07 68 07 72 19 : nous vous donnons le premier créneau disponible, au même tarif le soir et le week-end. Nous adaptons aussi la préparation à vos forces du moment.' },
  ],
}
export default plus
