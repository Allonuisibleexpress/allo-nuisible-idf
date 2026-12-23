import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95500',
  signes: {
    titre: 'Reconnaître une punaise de lit à Pontoise, entre pierre, poutre et cloison',
    intro: 'La vieille ville accumule les époques, parfois dans une même chambre. Cela complique la vue, pas la méthode : partir de l’oreiller, puis agrandir le cercle. Six photos, six endroits à éclairer.',
    items: [
      'L’adulte, 5 à 7 mm, s’aplatit pour entrer dans une fente où un ongle ne passe pas. Près de **Saint-Maclou**, regardez l’assemblage à tenon d’un vieux lit et la feuillure d’une porte d’alcôve.',
      'Les larves, de 1,5 à 4,5 mm, paraissent vides quand elles n’ont pas mangé. Dans un studio, dépliez la housse du clic-clac et suivez la couture centrale avec un cure-dent.',
      'On compte les œufs par poignées, un millimètre pièce. Un enduit qui se soulève au-dessus de la plinthe, une corniche de bois, le revers d’une tapisserie leur conviennent.',
      'Les déjections sèchent en points bruns. Sur la **pierre apparente**, elles se confondent avec les défauts du calcaire : tamponnez avec un coton humide pour lever le doute.',
      'Les boutons en disent moins que la date. Notez la première nuit concernée, puis cherchez ce qui était nouveau la semaine d’avant : un sac, un visiteur, un meuble.',
      'Un foyer se devine à sa densité. Dans un immeuble des **Louvrais**, il tient derrière un cache-tuyau ; dans une maison de l’**Hermitage**, sous une latte fendue. On observe, on ne gratte pas.',
    ],
  },
  chiffres: {
    titre: 'Pontoise : neuf données de l’Insee pour comprendre où se glissent les punaises de lit',
    intro: 'Aucune autre lecture ne montre aussi bien les contrastes de la ville : des murs très anciens, des tours, des studios, des gens seuls et des locataires qui changent. L’institut compte les logements, pas les insectes. À vous de vous reconnaître.',
    lignes: [
      { i: 'Personnes vivant seules', v: '5 891 ménages, soit 42,2 %', x: 'Elles étaient 4 314 en 2012. Un seul dormeur, donc un seul foyer à chercher en premier : celui de son oreiller.' },
      { i: 'Construits avant 1919', v: '1 103, soit 8,1 %', x: 'Tous ont plus d’un siècle. Planchers de bois, alcôves, cheminées condamnées : le royaume de la fente.' },
      { i: 'Construits de 1971 à 1990', v: '5 263, soit 38,5 %', x: 'À l’autre bout de l’histoire, des ensembles réguliers où l’on peut prévoir le trajet d’une gaine rien qu’en lisant un plan.' },
      { i: 'Logements d’une pièce', v: '1 933, contre 1 366 en 2012', x: 'Quand un étage ancien est découpé en studios, la cloison ajoutée ne descend pas toujours jusqu’au plancher d’origine.' },
      { i: 'Emménagés depuis moins de deux ans', v: '2 104 ménages, soit 15,1 %', x: 'Des arrivées régulières, avec un lit acheté la veille ou récupéré la semaine d’avant. Le bon moment pour ouvrir l’œil.' },
      { i: 'Durée d’occupation des locataires', v: '9,7 ans en moyenne', x: 'Contre 16,4 ans pour les propriétaires. Demandez l’historique du logement à la personne qui l’a loué avant vous, quand c’est possible.' },
      { i: 'Ménages logés gratuitement', v: '786, soit 5,6 %', x: 'Un parent, un ami, un employeur met le toit à disposition. Qui prévient, qui paie ? La réponse se prépare avant le problème.' },
      { i: 'Logements vacants', v: '1 399, contre 815 en 2012', x: 'Dans un immeuble à planchers de bois, l’appartement vide du second intéresse aussi celui qui dort au troisième.' },
      { i: 'Hôtel', v: '1 établissement, 91 chambres', x: 'Un trois étoiles, au 1er janvier 2026. Les visiteurs logent aussi en meublé, chez des proches ou à Cergy, avec les mêmes valises.' },
    ],
    note: 'Chiffres du recensement 2023 publiés par l’Insee ; hôtellerie arrêtée au 1er janvier 2026. Ils servent à décrire un bâti et des modes de vie. La fréquence des infestations en France est abordée dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Pontoise : du XVe siècle aux années 1970, six cas',
    intro: 'Un même insecte peut demander une heure de vapeur dans un parquet ou un simple passage au froid sur un matelas. Tout dépend du décor. Voici ceux que l’on rencontre entre la falaise et le plateau.',
    lignes: [
      { l: 'Studio découpé dans un étage ancien', risque: 'Bas de cloison ouvert, plancher commun, mezzanine', methode: '**Vapeur sèche** au sol, froid sur le couchage', preparer: 'Dégager le pied de la cloison sur toute sa longueur' },
      { l: 'Appartement à poutres du centre', risque: 'Assemblages, volets intérieurs, armoire haute', methode: 'Vapeur appliquée au plus près du bois, sans ruissellement', preparer: 'Protéger les objets fragiles, laisser les meubles debout' },
      { l: 'Quatre-pièces aux Louvrais ou à Marcouville', risque: 'Cache-tuyaux, prises, chambre du dessous', methode: 'Protocole **mixte** et contrôle des voisins', preparer: 'Transmettre au bailleur l’étage et la position des lits' },
      { l: 'Maison de l’Hermitage avec atelier', risque: 'Divan, tissus stockés, grenier', methode: '**Neige carbonique** sur les tissus, vapeur sur l’escalier', preparer: 'Regrouper les étoffes dans des bacs fermés' },
      { l: 'Petite copropriété du plateau Saint-Martin', risque: 'Lit coffre, moquette ancienne', methode: 'Froid sur la literie, périphérie de moquette à la vapeur', preparer: 'Vider le coffre dans des sacs, sur place' },
      { l: 'Chambre prêtée chez un proche', risque: 'Convertible, valise à demeure', methode: 'Cryogénie si l’alerte est récente', preparer: 'Demander à l’hébergé la date de ses derniers voyages' },
    ],
    fin: 'Un doute sur l’époque de votre plancher ou sur la solidité d’un enduit ? Joignez une photo de près et une photo d’ensemble. Le devis, gratuit, précise la méthode retenue. Pour approfondir la technique la plus utile dans le bois, lisez [vapeur sèche et punaises de lit](/blog/vapeur-seche-punaises-de-lit).',
  },
  guide: {
    titre: 'Pontoise, vieille ville et grands ensembles : huit pages de conseils contre les punaises de lit',
    intro: 'Chaque bloc part d’un lieu ou d’une habitude que l’on trouve ici. Lisez celui qui vous ressemble, gardez les autres pour un voisin.',
    blocs: [
      { t: 'Une cloison d’hier sur un plancher d’avant-hier', paras: [
        'Prenez un étage noble, trois fenêtres, une cheminée. Un propriétaire y a tracé deux studios et une kitchenette. La nouvelle cloison s’arrête sur les vieilles lames, qui filent sous elle d’un logement à l’autre. Vu du lit, tout paraît séparé. Vu du parquet, c’est encore une seule pièce.',
        'Pour le vérifier, posez une lampe au sol contre la plinthe, le soir, volets fermés, et demandez au voisin s’il voit un filet de lumière. L’expérience amuse, et elle renseigne mieux qu’un plan. Si la lumière passe, l’air aussi, et l’insecte plat de même. Votre voisin devient alors un partenaire, pas un suspect.',
        'Dans ces configurations, traiter un seul côté laisse une porte entrebâillée. Proposez une visite des deux studios et prévenez les propriétaires, qui peuvent être différents. La vapeur sèche avance le long du bas de cloison, lentement, d’un bout à l’autre. Un joint souple posé **après le second passage** terminera l’ouvrage. Évitez la mousse expansée appliquée à la va-vite : elle gonfle, se fissure, et offre des alvéoles neuves à qui en cherche.',
      ] },
      { t: 'L’armoire du Vexin et le lit bateau : aimer l’ancien les yeux ouverts', paras: [
        'Un lit bateau a traversé quatre générations, une guerre et trois greniers. Il a des flancs doubles, un fond cloué, des tenons cachés, et parfois l’étiquette d’un marchand disparu. C’est un beau meuble, c’est aussi une boîte à fentes. Le refuser par principe serait dommage ; l’installer sans l’ouvrir serait naïf.',
        'Chez le vendeur, demandez à le voir démonté. Un lit ancien tient par quatre grosses vis ou des clavettes, et dix minutes suffisent. Regardez l’intérieur des mortaises, la rainure où glisse le panneau, le dessous des traverses. Un petit trou rond, net, avec de la sciure claire, signale un insecte du bois, sans rapport. Des points noirs autour d’une fente demandent une tout autre attention.',
        'Pour l’armoire, sortez les planches et passez la main derrière la corniche. Le papier qui tapisse les étagères se retire d’un coup, il ne vaut rien et cache tout. Transportez les éléments dans une couverture que vous laverez à 60 °C, puis laissez-les une journée dans une entrée carrelée avant de les monter. **Si une trace vous arrête**, renoncez ou faites-la voir avant de payer. Une tête de lit rembourrée d’époque, elle, cumule les inconvénients : nous en parlons dans [cryogénie d’une tête de lit](/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16).',
      ] },
      { t: 'Hébergé, logé, dépanné : quand le toit appartient à quelqu’un d’autre', paras: [
        'Un fils occupe l’appartement de son père, une salariée la chambre fournie par son employeur, un ami le canapé d’un ami. À Pontoise, l’Insee compte **786** ménages logés gratuitement. La gêne y est double : on craint de passer pour négligent et l’on ne veut pas créer de frais à celui qui rend service.',
        'Parlez dès la première trace. L’hébergeur préfère une mauvaise nouvelle de trois jours à une mauvaise nouvelle de trois mois. Dites ce que vous avez vu, montrez l’image, proposez de vous occuper des rendez-vous. S’il s’agit d’un logement lié à un emploi, écrivez à la personne qui gère le bâtiment et gardez une copie du message.',
        'Pour celui qui prête, un conseil d’organisation. Donnez une place à la valise dès le premier soir, une étagère dans l’entrée ou un coin de cuisine, et fournissez des draps clairs. Présenté comme un geste d’accueil, ce rangement ne blesse personne. Un crochet pour le manteau complète l’ensemble et libère le dossier du canapé. Au départ de l’invité, **dépliez le convertible en entier** et attendez un mois avant de le proposer à un autre : c’est à peu près le délai qu’il faut à un œuf pour devenir adulte, comme l’explique notre page sur le [cycle de vie](/blog/cycle-de-vie-punaise-de-lit). Le devis peut être établi au nom de l’un ou de l’autre, à vous de vous entendre avant la visite.',
      ] },
      { t: 'Une audience à neuf heures, une nuit sur place', paras: [
        'La cité judiciaire fait venir des avocats, des experts, des familles qui n’ont aucune envie d’être là. On réserve une chambre, on y pose une robe, un dossier et un trolley, on repart le lendemain. Ce voyageur-là pense à tout sauf à la literie. Trois gestes suffisent, et ils ne prennent pas sur le temps du dossier.',
        'Premier geste : la housse du costume se suspend à la barre de douche et non au dossier du fauteuil. Deuxième geste : le trolley reste fermé, debout, sur un sol dur. Troisième geste : on lève un angle du drap-housse, côté tête, avec la lampe du téléphone. Le reste de la conduite à tenir figure dans [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire). Aucun résultat ? Bonsoir. Un point noir qui bave ? Changez de chambre et signalez-le sans éclat.',
        'De retour au cabinet ou chez vous, la chemise va au lavage et la robe à l’inspection des plis. Un dossier cartonné n’intéresse pas l’insecte, à moins d’avoir passé la nuit sur la couverture. Et si une piqûre survient dans la semaine, notez le nom de l’établissement et la date : **un signalement précis** aide l’exploitant à contrôler la bonne chambre, là où une colère générale ne sert à personne.',
      ] },
      { t: 'La chambre de peintre : toiles, chiffons, divan et vieux rideaux', paras: [
        'L’Hermitage a gardé des maisons où l’on aime encore entasser des étoffes, des cadres, une malle de théâtre. Le lieu est charmant, encombré, et comporte presque à coup sûr un divan où quelqu’un fait la sieste. C’est ce divan qui compte. Sans lui, le reste ne serait que du désordre sans conséquence.',
        'Séparez l’atelier et le sommeil. Si le divan doit rester, isolez-le d’un mètre de tout empilement et choisissez une housse unie que l’on retire facilement. Les tissus gardés pour leurs couleurs se rangent dans des bacs transparents à couvercle ; vous verrez ce que vous possédez, et un insecte y serait visible contre la paroi.',
        'Les toiles tendues ont un envers : un châssis de bois, des clés, un pli de toile agrafé. On les contrôle sans les toucher, en les inclinant sous la lumière. Jamais de vapeur ni de produit sur une peinture, et prévenez le technicien si des œuvres se trouvent dans la pièce, qu’il puisse en tenir compte. Le chevalet, les bocaux et les carnets ne posent pas de difficulté particulière. Un rideau de velours hérité peut, lui, passer par le [froid](/services/cryogenie-punaises-de-lit) sans être mouillé, à condition que la fibre soit en bon état. **Montrez-le avant la visite**, sur une photo prise à l’endroit et une autre à l’envers.',
      ] },
      { t: 'Louvrais, Marcouville, Cordeliers : la colonne montante vue de votre lit', paras: [
        'Dans un grand ensemble, on parle d’étages. L’insecte, lui, pense en centimètres. Entre son abri et le dormeur, il fait le trajet le plus court et n’a aucune raison de voyager tant qu’il est nourri. C’est pourquoi une alerte précoce concerne en général un appartement et non une tour entière.',
        'Ce qui change tout, c’est la durée. Au bout de plusieurs mois, les abris proches sont pleins, et quelques individus suivent un tuyau vers le plafond ou le plancher. D’où une question que nous posons toujours : depuis quand ? Ne minimisez pas par pudeur. Répondre « depuis l’été » alors que nous sommes en décembre conduit simplement à contrôler deux logements de plus.',
        'Le bailleur a besoin d’éléments utilisables. Donnez-lui le bâtiment, l’étage, l’orientation de la chambre et l’image. Évitez les adjectifs, ils n’ouvrent pas de dossier. Si vous n’obtenez pas de réponse, le **0806 706 806** renseigne sur les démarches. Un traitement des punaises de lit mené dans les deux logements concernés à la même date vaut mieux que quatre visites dispersées sur un trimestre.',
      ] },
      { t: 'Sous les toits de la vieille ville : dormir à un mètre des tuiles', paras: [
        'Le studio mansardé a un charme fou et un angle mort. Le lit s’y glisse sous la pente, collé au rampant, parce qu’on ne tient debout nulle part ailleurs. Impossible d’en faire le tour, impossible de voir l’arrière du sommier. L’été, il y fait chaud, ce qui convient parfaitement au développement de l’insecte.',
        'Commencez par rendre le lit mobile. Quatre roulettes à frein, ou de simples patins, et vous le tirez une fois par semaine de cinquante centimètres. Vous découvrez la jonction entre le rampant et le plancher, la trappe d’accès aux combles perdus, la moulure en polystyrène posée par un ancien locataire. Cette dernière se décolle au doigt : si l’arrière est moucheté, vous tenez votre réponse.',
        'La literie d’un tel studio doit être simple et lavable, car il n’y a pas de place pour la stocker ailleurs. Un matelas dans sa housse claire, une couette que la machine accepte, pas de coussins décoratifs. Le jour du traitement, un accès dégagé vaut mieux qu’une pièce impeccable. Prévenez-nous si l’escalier est étroit ou si la rue interdit le stationnement : ce sont des détails d’organisation, pas des obstacles, et **le prix annoncé ne change pas** à l’arrivée.',
      ] },
      { t: 'La cave voûtée n’est pas un placard à literie', paras: [
        'Pontoise a des caves superbes, creusées dans le calcaire et mêlées à d’anciennes carrières. On y descend le vin, les skis, la poussette, puis un jour le matelas dont on doute. L’idée semble bonne : il fait frais, c’est loin, on verra plus tard. Ce plus tard dure un hiver, parfois trois.',
        'La fraîcheur d’une cave n’atteint pas le froid nécessaire pour tuer une punaise. Elle la ralentit, tout au plus. Un adulte supporte plusieurs mois sans repas, et l’humidité, elle, abîme sûrement la mousse. Vous risquez donc de perdre le matelas et de garder l’insecte, ce qui est le pire des deux résultats.',
        'Que faire du matelas ? Laissez-le sur le lit, faites-le examiner. La neige carbonique le traite en place, et l’on garde un couchage en bon état. S’il faut vraiment s’en défaire, enveloppez-le dans la chambre, fermez l’emballage au ruban et écrivez dessus **« punaises »** en grandes lettres avant de le confier au service des encombrants. Votre voisin de cave, lui, vous sera reconnaissant de ne pas avoir trouvé vos soucis derrière ses bouteilles.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Pontoise, un studio ancien et des punaises de lit : le fil des trois semaines',
    intro: 'Imaginons un jeune salarié, un deuxième étage de la vieille ville, un parquet disjoint et un clic-clac. Le voisin de cloison se gratte aussi.',
    etapes: [
      { t: 'Un point noir, une photo', x: 'Le message part sur WhatsApp avant le café. Réponse attendue : est-ce l’insecte, est-ce ancien, faut-il prévenir le voisin ?' },
      { t: 'Deux studios, deux devis', x: 'Chaque occupant reçoit le sien, gratuit, au nom du payeur. Pour cette surface, le prix commence à **290 € TTC**, les deux passages compris.' },
      { t: 'Une soirée de préparation', x: 'Linge à 60 °C, pied de cloison dégagé, clic-clac déplié. Les livres restent sur l’étagère, le vélo sort dans la cour.' },
      { t: 'Une première visite', x: 'Le froid pour le couchage, la vapeur pour le parquet et le bas du mur, un insecticide seulement si les fentes l’exigent.' },
      { t: 'Une quinzaine attentive', x: 'On dort sur place. Le drap uni sert de carnet : une trace, une date. Rien n’est vaporisé, rien n’est déplacé dans la cour.' },
      { t: 'Une seconde visite', x: 'Elle intervient 10 à 15 jours après et vise les éclosions. Chacun reçoit son attestation, et la garantie d’un an s’applique à chaque studio.' },
    ],
  },
  choisir: {
    titre: 'Six questions pour choisir une entreprise contre les punaises de lit à Pontoise',
    intro: 'Le bois ancien ne pardonne pas l’improvisation, un étage de tour non plus. Avant de lui confier un traitement des punaises de lit, interrogez la société de désinsectisation sur ces points.',
    criteres: [
      { t: 'Connaît-elle le bâti ancien ?', x: 'Demandez comment elle traite un parquet disjoint. La réponse attendue parle de chaleur sèche et de lenteur, pas d’inondation.' },
      { t: 'Dit-elle le prix d’abord ?', x: 'Nous le donnons avant la visite, à partir de vos photos. Rien ne s’ajoute pour un samedi, un dimanche ou une fin de journée.' },
      { t: 'Ses techniciens sont-ils certifiés ?', x: 'Un exterminateur qui emploie un produit professionnel doit détenir le **Certibiocide**. Le certificat se montre, il ne se raconte pas.' },
      { t: 'Revient-elle ?', x: 'Un second passage 10 à 15 jours plus tard fait partie de la méthode. Vérifiez qu’il est compris et non proposé en option.' },
      { t: 'Que laisse-t-elle derrière elle ?', x: 'Une attestation datée, des conseils écrits et une garantie d’un an. Gardez l’ensemble avec votre bail ou votre acte.' },
      { t: 'Sait-elle dire non ?', x: 'Si votre photo montre un autre insecte, elle doit vous le dire. Une fausse **urgence** ne mérite pas de facture.' },
    ],
  },
  faq: [
    { q: 'La vapeur abîme-t-elle un parquet ancien ou une poutre ?', a: 'La vapeur sèche contient très peu d’eau et s’applique par passages lents, ce qui convient au bois en bon état. Signalez les cires récentes, les vernis écaillés et les parties vermoulues avant la visite. Le technicien adapte la distance et peut préférer le froid sur les éléments les plus fragiles.' },
    { q: 'Les punaises de lit vivent-elles dans les murs en pierre ?', a: 'Elles peuvent occuper un joint creux proche du lit, mais la pierre n’a rien d’un habitat préféré. Bois, tissu et papier leur conviennent mieux. Écartez le lit de vingt centimètres, éclairez les joints à hauteur du matelas et ne rejointoyez qu’une fois le traitement terminé et la surveillance achevée.' },
    { q: 'Comment distinguer les trous de vrillette des traces de punaises ?', a: 'La vrillette perce des trous ronds et nets dans le bois et laisse une fine sciure. La punaise de lit ne creuse rien : elle utilise les fentes existantes et dépose des points noirs qui bavent à l’humidité. Trouver des trous ne signifie donc pas que votre lit abrite des punaises.' },
    { q: 'Un ami dort chez moi depuis un mois : dois-je lui parler des punaises de lit ?', a: 'Oui, et vite, puisqu’il peut en transporter sans le savoir ou en subir sans oser le dire. Choisissez un moment calme, montrez la trace, regardez ensemble son bagage et le convertible. L’objectif est de dater l’arrivée de l’insecte. Savoir qui l’a apporté ne change rien au traitement des punaises de lit.' },
    { q: 'Peut-on louer un studio à Pontoise juste après un traitement ?', a: 'Mieux vaut attendre le second passage et une période de surveillance. Un logement sans dormeur ne donne aucune alerte, alors une inspection avant la remise des clés est utile, avec détection canine sur devis si besoin. Transmettez l’attestation au locataire : elle montre que le nécessaire a été fait, et quand.' },
    { q: 'Faut-il déplacer le lit au milieu de la chambre ?', a: 'Écartez-le simplement du mur, d’une main ou deux, sans le changer de pièce. Repliez les couvertures pour qu’elles ne touchent plus le sol et gardez la table de nuit dégagée. Ce petit espace facilite l’observation. Il ne remplace pas le traitement, car l’insecte peut déjà se trouver dans le sommier.' },
  ],
}
export default plus
