import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92072',
  signes: {
    titre: 'Comment identifier des punaises de lit à Sèvres, du studio de la Grande-Rue à la maison du coteau',
    intro: 'Avant de soupçonner le matelas, regardez ce qui l’entoure : la moquette, le tableau, le fil de la lampe. Ces six repères se lisent comme une petite enquête, pièce par pièce, sans rien démonter.',
    items: [
      'Six pattes, deux antennes, un corps plat couleur acajou. Décrochez le **tableau** au-dessus du lit et retournez-le : l’arrière du cadre est une cachette que l’on oublie.',
      'Entre l’œuf et l’adulte, l’insecte mue cinq fois et laisse à chaque étape une enveloppe vide, légère, couleur miel. Ces dépouilles s’accumulent dans le rail d’un lit gigogne.',
      'Ils mesurent un millimètre et se fondent dans la poussière claire. Suivez au doigt, puis à la lampe, l’arête où la **moquette** rejoint la plinthe.',
      'Elles ressemblent à un trait de feutre fin répété. Sur un mur peint, on les voit autour du crochet du tableau ou le long du fil de la lampe de chevet.',
      'Trois boutons rapprochés sur l’épaule évoquent la punaise, sans la démontrer. Demandez aux autres dormeurs : un conjoint peut être piqué sans rien sentir.',
      'Le regroupement principal se tient près de la tête du dormeur. Si vous le découvrez, reposez le drap, fermez la chambre et gardez vos chaussons à l’intérieur.',
    ],
  },
  chiffres: {
    titre: 'Portrait de Sèvres en chiffres : petites surfaces, grandes maisons et punaises de lit',
    intro: 'La commune s’étire entre deux façons d’habiter : un studio qui change d’occupant, une maison que l’on garde toute une vie. L’Insee permet de mesurer les deux, et chacune a son point faible.',
    lignes: [
      { i: 'Logements d’une pièce', v: '1 130, soit 11,2 %', x: 'Ils étaient 765 en 2012. Davantage de petites locations, donc davantage de lits qui passent d’une personne à une autre.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 295, soit 22,8 %', x: 'Près d’un logement sur quatre. On y compte les lits avant les mètres carrés, y compris ceux qui ne servent qu’à Noël.' },
      { i: 'Maisons', v: '2 060, soit 18,5 %', x: 'Aucun voisin au-dessus, mais un escalier qui relie toutes les chambres et un sous-sol où l’on range vite.' },
      { i: 'Personnes vivant seules', v: '4 055, soit 40,2 % des ménages', x: 'Un tiers des ménages en 2012, plus de deux sur cinq aujourd’hui. Parlez-en à quelqu’un dès le premier doute.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '17,7 ans', x: 'Le temps d’acheter trois matelas et d’en garder un quatrième au grenier. C’est lui qu’il faut examiner.' },
      { i: 'Logements achevés de 1971 à 1990', v: '3 473, soit 34,7 %', x: 'Moquettes tendues, placards en façade, coffrages : on soulève les bords avant de regarder le centre de la pièce.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '468 en 2023', x: 'Leur nombre a plus que doublé depuis 2017, où l’on en comptait 223. Entre deux séjours, personne ne regarde les draps.' },
      { i: 'Habitants de 80 ans ou plus', v: '1 435, soit 6,4 %', x: 'Un proche ou une aide à domicile peut contrôler le lit une fois par mois, en changeant les draps.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 hôtel quatre étoiles, 131 chambres', x: 'La taille compte plus que le standing : plus il y a de chambres, plus la méthode de contrôle doit être régulière.' },
    ],
    note: 'Chiffres de l’Insee, recensements de 2012, 2017 et 2023, tourisme en 2026. Ils mesurent des logements et des ménages sévriens. Le nombre de foyers touchés par l’insecte, lui, n’est publié pour aucune commune.',
  },
  logements: {
    titre: 'Punaises de lit à Sèvres : quel traitement pour quel logement, entre la Seine et les Bruyères',
    intro: 'Une pente, deux gares, des immeubles de quatre époques : le matériel reste le même, l’ordre de travail change. Repérez votre situation dans la première colonne.',
    lignes: [
      { l: 'Studio loué dans la Grande-Rue', risque: 'Lit contre un mur ancien, rideau, unique placard', methode: '**Vapeur sèche** dans le parquet, froid sur le couchage', preparer: 'Mettre le contenu du placard en sacs, laisser le lit en place' },
      { l: 'Appartement des années 1970 le long de la RD 910', risque: 'Moquette, coffrage du radiateur, cloison du voisin', methode: 'Protocole **mixte**, contrôle au-dessus et au-dessous', preparer: 'Dégager les bords de moquette sur vingt centimètres' },
      { l: 'Maison de coteau sur trois niveaux', risque: 'Chambre du bas, palier, bureau transformé en chambre', methode: 'Niveau par niveau, vapeur sur l’escalier', preparer: 'Lister les couchages de chaque étage' },
      { l: 'Chambre d’un ancien adolescent', risque: 'Lit gigogne, posters, matelas jamais retourné', methode: '**Cryogénie** du lit et des coussins', preparer: 'Sortir le lit du bas, retirer les affiches du mur' },
      { l: 'Pied-à-terre près d’une gare', risque: 'Draps restés en place plusieurs semaines', methode: 'Inspection, puis traitement des seuls foyers trouvés', preparer: 'Laisser les clés et la date du prochain séjour' },
      { l: 'Appartement d’une personne âgée', risque: 'Fauteuil relax, couvertures empilées, chevet', methode: 'Froid et vapeur, sans pulvérisation', preparer: 'Prévenir l’aide à domicile de l’heure de la visite' },
    ],
    fin: 'Pour un T1 ou un studio, le prix de départ est de 290 € TTC pour deux visites. Les maisons du coteau et les grands appartements font l’objet d’un devis gratuit, [selon ces critères](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Habiter Sèvres et garder les punaises de lit dehors : sept réponses à des questions de tous les jours',
    intro: 'Accueillir un correspondant, louer le studio du bas, retrouver confiance dans son lit : ce guide suit les moments où l’on hésite, et donne chaque fois un geste concret.',
    blocs: [
      {
        t: 'La chambre du fils parti faire ses études',
        paras: [
          'Il a quitté la maison, sa chambre est restée. Le lit est fait, la porte fermée, et il revient un week-end sur trois avec un sac de linge. Dans une ville où près d’un logement sur quatre compte cinq pièces ou plus, cette pièce à demi habitée existe forcément. Elle concentre deux inconvénients : elle reçoit des affaires venues d’ailleurs, et personne ne la regarde.',
          'Le sac se vide au sous-sol ou dans la salle d’eau, directement dans la machine, et ne monte pas. Demandez à votre enfant s’il a remarqué quelque chose dans sa chambre d’étudiant ; posée sans ironie, la question obtient une réponse. S’il partage un appartement, elle vaut aussi pour les colocataires. En cas de doute, examinez son lit **avant** le prochain retour, quand la pièce est calme et rangée.',
          'Entre deux visites, laissez le lit nu, avec une simple housse claire sur le matelas. Une tache s’y voit tout de suite. Gardez aussi le lit gigogne tiré de quelques centimètres : un espace visible se contrôle, un espace oublié se peuple. Et s’il emporte un jour ce lit dans son premier appartement, inspectez-le ensemble avant de le charger.',
        ],
      },
      {
        t: 'Recevoir un correspondant étranger sans gâcher la rencontre',
        paras: [
          'Les sections internationales de Sèvres font vivre des échanges toute l’année. Un élève arrive d’Allemagne ou d’ailleurs, fatigué, avec une valise faite par ses parents. Il dormira une semaine ou deux dans la chambre de votre enfant. Cette hospitalité mérite un minimum de préparation : un porte-manteau dans l’entrée, un emplacement carrelé pour le bagage, un lit que vous aurez vous-même contrôlé la veille.',
          'Montrez la salle de bains, proposez une lessive et annoncez la règle de la maison : les valises ne vont pas sur les lits. Dite à tous, elle ne vexe personne. Si votre enfant part à son tour, glissez dans son sac une petite lampe et deux grands sacs plastique, l’un pour le linge sale, l’autre pour les chaussures.',
          'Un bouton au troisième jour ? Prévenez l’autre famille avec des faits : ce que vous avez vu, la photo, ce que vous comptez faire. N’attendez pas le départ. Les deux maisons ont le même intérêt, et l’établissement peut avertir les autres foyers sans donner de nom. Pour distinguer une punaise d’une puce ou d’un moustique, comparez avec [ces trois types de piqûres](/blog/piqures-punaise-puce-ou-moustique-difference).',
        ],
      },
      {
        t: 'Louer un studio : ce que le bailleur gagne à regarder entre deux baux',
        paras: [
          'Le nombre de logements d’une pièce est passé de 765 à 1 130 en onze ans. Derrière chacun, il y a un propriétaire qui remet des clés tous les deux ou trois ans. Le jour de la sortie, on note l’état de la peinture et du robinet, rarement celui du sommier. Ajoutez une ligne au document, avec une photo du **matelas retourné** et une autre de la plinthe côté lit.',
          'Ces images rendent service aux deux parties. Le nouveau locataire sait dans quoi il s’installe. Vous savez, si un problème survient plus tard, à quel moment le logement était sain. Louer meublé demande un peu plus : housse intégrale, tête de lit sans tissu, sommier dont on voit les lattes. Le mobilier simple se surveille en deux minutes, et le locataire peut le contrôler lui-même sans outil ni appréhension.',
          'Si le locataire vous prévient, répondez dans la journée. La loi du 6 juillet 1989, article 6, vous demande un logement exempt de nuisibles, et chaque semaine perdue agrandit le chantier. Nous pouvons établir le devis à partir de ses photos, vous l’envoyer, puis fixer la visite avec lui. Entre deux occupants, une [détection par un chien](/blog/detection-canine-punaises-de-lit) reste possible, sur devis.',
        ],
      },
      {
        t: 'Moquettes, coffrages, radiateurs : les immeubles de la fin du siècle dernier',
        paras: [
          'Plus d’un tiers des logements sévriens date des années 1971 à 1990. On y trouve des chambres moquettées, des radiateurs habillés de bois, des placards dont le fond est une simple plaque. Rien de vétuste, seulement des matières qui offrent des bords. Or la punaise vit dans les bords : elle glisse son corps plat là où deux matériaux se rejoignent mal.',
          'Commencez par la bande de moquette située sous la tête de lit. Soulevez délicatement l’angle s’il se décolle déjà, éclairez, prenez une photo. N’arrachez pas la suite. Le coffrage du radiateur s’ouvre en général avec deux vis ; attendez que l’appareil soit froid. Quant au placard, passez la lampe à l’intérieur, au ras du sol, porte refermée derrière vous si vous le pouvez : la lumière révèle les jours.',
          'Pour ces endroits, le technicien combine les moyens. La vapeur pénètre l’arête de la moquette sans la noyer, le froid traite un tissu collé, et un insecticide professionnel peut protéger un vide inaccessible. Le shampoing de moquette, lui, n’a jamais remplacé un traitement des punaises de lit : il nettoie la surface et laisse les œufs dans l’angle. Nos explications sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) complètent ce point.',
        ],
      },
      {
        t: 'Quand le terrain est en pente, la maison a deux rez-de-chaussée',
        paras: [
          'Sur le coteau, on entre par un étage et l’on ressort dans le jardin par un autre. La pièce du bas a servi d’atelier, puis de salle de jeux, puis de chambre pour un beau-parent. Son histoire est rarement écrite, et le canapé qui s’y trouve encore vient du premier appartement du couple. C’est par ce niveau que nous vous conseillons de commencer la visite.',
          'Le trajet compte aussi. Un seul escalier relie la chambre du bas et celles du haut ; la main courante, les contremarches et le tapis maintenu par des barres sont sur le passage de tout le monde. Éclairez le dessous de chaque nez de marche en descendant à reculons, prudemment. Inutile de lessiver l’ensemble : cherchez des points noirs, photographiez, continuez.',
          'Ne transformez pas ce niveau en zone de stockage pendant l’infestation. L’idée paraît logique, elle est mauvaise : descendre un matelas, c’est offrir un nouvel étage à l’insecte. Laissez chaque objet dans sa pièce d’origine jusqu’au passage. Le devis distingue les niveaux traités et les niveaux contrôlés, si bien que vous ne payez pas une maison entière pour une chambre. Pensez enfin à la porte du jardin : dites-nous si le matériel peut passer par le bas, cela évite de traverser les étages encore sains.',
        ],
      },
      {
        t: 'Quatre minutes dans une chambre d’hôtel avant de défaire sa valise',
        paras: [
          'Beaux établissements ou petites adresses, la règle est la même partout, et elle commence avant le confort. Laissez le bagage dans la salle de bains, allumez toutes les lampes. Tirez le drap au pied du lit, puis à la tête. Regardez l’angle du matelas, l’étiquette, le haut du sommier. Ensuite la **tête de lit** : une photo prise en glissant le téléphone derrière elle montre ce que l’œil ne voit pas.',
          'Un point noir isolé ne condamne pas la chambre. Une série de points, une mue ou un insecte, si. Demandez alors un autre logement, situé ailleurs dans le bâtiment et non derrière la même cloison. Signalez-le à la réception avec calme et gardez vos images. Vous rendez service au personnel, qui préfère l’apprendre d’un client poli que d’un avis en ligne.',
          'Au retour à Sèvres, terminez le travail : linge à 60 °C, valise aspirée puis rangée loin des chambres, trousse et livres inspectés. Notre article [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) détaille les démarches. Côté exploitants, nous menons aussi le traitement des punaises de lit en chambre d’hôtel, et l’attestation remise porte la date et le numéro de la chambre.',
        ],
      },
      {
        t: 'Après le traitement : réapprendre à dormir tranquille',
        paras: [
          'On en parle peu, et c’est dommage. L’insecte a disparu, mais on rallume à trois heures du matin, on inspecte un grain de poussière, on se gratte sans bouton. Cette inquiétude s’explique : le lit était un refuge, il a cessé de l’être pendant quelques semaines. Elle s’apaise avec des repères précis plutôt qu’avec des contrôles permanents.',
          'Choisissez un jour fixe, le dimanche matin par exemple. Drap clair, lampe, quatre coins du matelas, tête de lit : cinq minutes, puis **plus rien jusqu’au dimanche suivant**. Notez la date et le résultat sur une feuille. Au bout de six lignes identiques, la feuille rassure davantage qu’un discours. Si un doute précis apparaît, envoyez la photo ; nous préférons répondre à dix fausses alertes qu’arriver trop tard.',
          'Des démangeaisons persistantes ou un sommeil durablement perturbé justifient un avis médical. Le médecin peut chercher une autre cause, une allergie ou la gale par exemple, dont les signes diffèrent. Enfin, gardez votre housse intégrale et l’attestation : l’une facilite la surveillance, l’autre vous rappelle que la garantie d’un an continue de courir pendant que vous vous rendormez.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traiter des punaises de lit dans une maison de Sèvres : six étapes pour ne rien oublier',
    intro: 'Situation type : un couple de retraités, une maison sur trois niveaux, deux petits-enfants chaque mercredi. Les piqûres ont commencé dans la chambre du bas.',
    etapes: [
      { t: 'Le mercredi des boutons', x: 'La petite-fille se réveille de la sieste avec quatre marques. Le grand-père soulève le matelas, voit des points noirs et envoie deux photos au 07 68 07 72 19.' },
      { t: 'Le tour de la maison', x: 'Par message, nous demandons la liste des lits, étage par étage, et la date des dernières nuits. Le couple répond avec un croquis. Le devis suit, gratuit.' },
      { t: 'Une semaine de gestes simples', x: 'Les siestes se font ailleurs que dans la maison. Draps et doudous passent à 60 °C. L’escalier est libéré, la chambre du bas reste close.' },
      { t: 'La visite du matin', x: 'Le technicien commence par le bas, remonte, inspecte tout. Neige carbonique sur les deux lits touchés, vapeur sur les plinthes et les marches.' },
      { t: 'La visite de contrôle', x: 'Dix à quinze jours ont passé. Les œufs restants ont éclos ; le second passage atteint les larves. Les chambres du haut, toujours saines, sont de nouveau regardées.' },
      { t: 'Le retour des mercredis', x: 'Les petits-enfants reviennent dormir. L’attestation est classée avec les factures de la maison, et la garantie accompagne la famille pendant un an.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Sèvres : six preuves de sérieux à réclamer',
    intro: 'Le moment où l’on cherche une société de désinsectisation pour un traitement des punaises de lit est rarement celui où l’on réfléchit bien. Voici une liste à garder près du téléphone.',
    criteres: [
      { t: 'Elle regarde avant de vendre', x: 'Une photo demandée d’emblée est bon signe. Si vos taches viennent d’un autre insecte, on doit vous le dire, même si aucune intervention ne suit.' },
      { t: 'Elle parle de votre maison', x: 'Combien de niveaux, quel escalier, de la moquette ou du parquet ? Un exterminateur qui ignore ces détails ne peut pas choisir sa méthode.' },
      { t: 'Elle écrit deux dates', x: 'La première séance et le retour, espacés de dix à quinze jours. Les **deux passages** sont compris dans nos prix.' },
      { t: 'Elle montre son certificat', x: 'Le Certibiocide prouve que l’utilisateur du produit a été formé. Demandez-le, puis demandez dans quelles fentes le produit sera mis.' },
      { t: 'Elle accepte les horaires de la famille', x: 'Un samedi, une fin de journée, un dimanche : chez nous, le tarif ne bouge pas, et nous l’écrivons.' },
      { t: 'Elle laisse une trace', x: 'Attestation datée, pièces traitées, durée de garantie. Une promesse orale disparaît avec le véhicule ; un document reste **douze mois** dans votre tiroir.' },
    ],
  },
  faq: [
    { q: 'Dormir avec la lumière allumée empêche-t-il les punaises de lit de piquer ?', a: 'Non. L’obscurité les met à l’aise, mais une punaise affamée sort aussi dans une pièce éclairée si quelqu’un y dort. Vous perdriez en sommeil sans gagner en protection. Écartez plutôt le lit du mur, retirez les plaids qui touchent le sol et envoyez une photo. Le problème se règle par un traitement des punaises de lit, pas par une ampoule.' },
    { q: 'La lavande ou les huiles parfumées éloignent-elles les punaises de lit ?', a: 'Pas de façon fiable, et une odeur forte ne détruit ni les adultes ni les œufs. Au mieux, l’insecte change de cachette ; au pire, le dormeur respire un produit irritant toute la nuit. Gardez cet argent pour une housse intégrale. Notre avis détaillé se trouve dans l’article sur les [répulsifs](/blog/repulsif-punaises-de-lit).' },
    { q: 'Je vends ma maison à Sèvres et elle a été traitée : dois-je garder les papiers ?', a: 'Oui, gardez le devis, les dates des deux visites et l’attestation. Un acheteur qui découvre d’anciennes taches dans un placard posera la question, et ces documents y répondent. Pour vos obligations d’information, rapprochez-vous du notaire chargé de la vente. Si vous le souhaitez, un contrôle avant la signature est possible, sur devis.' },
    { q: 'Comment savoir si des taches noires sont anciennes ou récentes ?', a: 'À l’œil nu, on ne peut pas toujours trancher. Nettoyez une petite zone, photographiez-la, puis revenez chaque matin : une tache nouvelle au même endroit indique une présence actuelle. Des marques sèches qui ne se renouvellent pas peuvent dater d’un épisode terminé. Voyez aussi notre article sur les [taches noires des draps](/blog/taches-noires-draps-punaises-de-lit).' },
    { q: 'Faut-il annuler la venue du kinésithérapeute ou de l’aide à domicile ?', a: 'Non, mais prévenez-les avant leur arrivée. Proposez une chaise en bois pour leur sac et un crochet dans l’entrée pour leur veste. Les soins peuvent se faire dans une pièce où personne ne dort. Indiquez-leur la date du traitement afin qu’ils adaptent l’horaire. Leur regard peut aussi vous aider à repérer une trace nouvelle.' },
    { q: 'Quand une infestation devient-elle une urgence à Sèvres ?', a: 'Quand elle prive une personne de sommeil, touche un nourrisson ou un malade, ou menace un logement qui doit être rendu. Dites-le dès le premier message. Nous répondons tous les jours, soirs et week-ends compris, sans supplément. Le prix est donné avant la venue, et vous gardez le temps de lire le devis avant d’accepter.' },
  ],
}
export default plus
