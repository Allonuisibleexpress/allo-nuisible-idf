import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78551',
  signes: {
    titre: 'Saint-Germain-en-Laye : apprendre à lire une chambre où vivent des punaises de lit',
    intro: 'Un œil exercé regarde moins l’insecte que ce qu’il laisse. Voici la lecture que fait un technicien, transposée aux intérieurs saint-germanois.',
    items: [
      'Six pattes, pas d’ailes, un corps aplati de 5 à 7 mm. Dans un appartement en enfilade du **centre ancien**, le premier spécimen se cache près du lit le plus proche du couloir.',
      'Translucides à la naissance, elles se colorent en grandissant, au fil de cinq stades. Regardez la couture du matelas gigogne et le pli d’un voilage qui traîne au sol.',
      'Ils tiennent dans une rainure de lambris ou sous la feutrine d’un cadre. Un ongle ne les décolle pas, ce qui les distingue d’une simple poussière de plâtre.',
      'Des grains d’encre en bordure de drap, plus denses du côté du mur. Dans une résidence des **années 1970**, suivez-les jusqu’au coffrage qui cache les tuyaux.',
      'Rougeurs groupées, démangeaisons au réveil plutôt qu’à l’heure du déjeuner. Le rythme en dit plus long que la forme du bouton.',
      'Un angle sombre où tout se mêle : œufs, mues, déjections, insectes. Prenez une photo d’ensemble avant le gros plan, car l’emplacement oriente le traitement.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit et habitat saint-germanois : dix repères de l’Insee pour comprendre Saint-Germain-en-Laye',
    intro: 'De grandes surfaces, des studios en hausse, un parc loué qui tourne vite : la ville cumule des profils opposés. Ces données publiques décrivent les logements, elles ne mesurent pas l’insecte.',
    lignes: [
      { i: 'Logements de cinq pièces ou plus', v: '5 958, soit 28,9 %', x: 'La part la plus forte du parc. Chaque chambre ajoutée est un couchage de plus à ouvrir, même s’il ne sert qu’à Noël.' },
      { i: 'Studios et une-pièce', v: '2 485, soit 12,0 %', x: 'Contre 1 924 en 2012. Un seul volume, un seul placard : l’insecte n’y a pas à marcher loin, notre technicien non plus.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '2 732, soit 13,2 %', x: 'Des lits remontés le soir même, des cartons ouverts à la hâte : personne ne pense à la lampe de poche.' },
      { i: 'Ancienneté moyenne des locataires', v: '8,6 ans', x: 'Les propriétaires en sont à 17,8 ans. Entre un locataire neuf et un voisin installé, les récits se complètent.' },
      { i: 'Appartements', v: '17 689, soit 78,5 %', x: 'La conversation de palier fait partie de l’enquête, y compris dans les résidences les plus feutrées.' },
      { i: 'Résidences principales de 1946 à 1970', v: '6 019, soit 29,8 %', x: 'Gaines verticales et colonnes communes : le logement du dessus mérite la même attention que celui d’à côté.' },
      { i: 'Résidences secondaires et occasionnelles', v: '936', x: 'Elles étaient 566 en 2012. Un lit utilisé par intermittence se contrôle au retour, pas au départ.' },
      { i: 'Personnes seules', v: '8 612 ménages, soit 41,5 %', x: 'Pour elles, un voisin de confiance ou une photo envoyée remplace le second avis qui manque.' },
      { i: 'Hôtels au 1er janvier 2026', v: '6 hôtels, 300 chambres', x: 'Quatre sont classés quatre étoiles. L’insecte s’invite avec les bagages, quel que soit le prix de la nuit.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 166 lits', x: 'Des séjours plus longs qu’à l’hôtel, donc des placards remplis : le contrôle s’étend au-delà du matelas.' },
    ],
    note: 'Origine des données : recensement de la population 2023 et capacité des hébergements au 1er janvier 2026, Insee. Ce qu’elles éclairent, c’est la manière de chercher. Pour les chiffres français sur l’infestation, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Centre royal, Pontel, Fourqueux : adapter le traitement des punaises de lit à Saint-Germain-en-Laye',
    intro: 'Six cas de figure, du plus petit au plus étendu. Chacun indique l’endroit où l’insecte aime attendre et l’outil que nous sortons en premier.',
    lignes: [
      { l: 'Studio près du terminus du RER A', risque: 'Lit, bureau et penderie sur le même mur', methode: '**Neige carbonique** sur textiles et literie', preparer: 'Vider le dessous du lit, fermer les sacs de linge' },
      { l: 'Chambre indépendante louée ou prêtée', risque: 'Porte commune, literie de récupération', methode: 'Froid, puis contrôle du logement attenant', preparer: 'Lister les occupants successifs de l’année' },
      { l: 'Quatre-pièces des années 1960 vers Pontel', risque: 'Coffrages, gaine des toilettes, moquette collée', methode: 'Protocole **mixte** en cas de colonie ancienne', preparer: 'Avertir le syndic et repérer les lits mitoyens' },
      { l: 'Grand appartement du centre ancien', risque: 'Boiseries, parquet, chambres sur un même couloir', methode: '**Vapeur sèche** sur le bois, froid sur les garnitures', preparer: 'Laisser ouvertes les portes de toutes les pièces à coucher' },
      { l: 'Maison de famille à Fourqueux', risque: 'Escalier, grenier aménagé, lits d’appoint pliés', methode: 'Inspection par niveau, seules les pièces atteintes traitées', preparer: 'Sortir les lits pliants de leur placard, sans les changer d’étage' },
      { l: 'Appartement de fonction ou meublé de longue durée', risque: 'Mobilier du bailleur, armoires jamais ouvertes', methode: 'Froid entre deux occupants ou en leur présence', preparer: 'Comparer avec l’inventaire d’entrée et ses photos' },
    ],
    fin: 'Le devis d’un traitement des punaises de lit nomme les pièces, la méthode et les deux visites. Vous pouvez donc le relire à tête reposée, le montrer à un bailleur ou à un employeur. Nos critères de prix sont publiés sur la page [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Saint-Germain-en-Laye : le guide des grandes maisons et des courts séjours',
    intro: 'Des chambres vides qui se remplissent d’un coup, une famille qui rentre de l’étranger, une copropriété qui hésite : suivez les situations qui vous ressemblent.',
    blocs: [
      {
        t: 'Deux occupants, cinq pièces : les chambres que plus personne ne regarde',
        paras: [
          'Les enfants ont quitté la maison, leurs lits sont restés faits. Dans une ville où 28,9 % des logements comptent cinq pièces ou davantage, la scène est banale. On ferme la porte, on coupe le radiateur, on n’y pense plus. Puis viennent les fêtes : trois chambres se rouvrent le même soir, avec des dormeurs venus de trois villes différentes.',
          'Le risque n’est pas dans la chambre vide, il est dans ce **remplissage soudain**. Prenez donc l’habitude d’un contrôle en deux temps. Avant : draps frais, coup de lampe aux quatre coins, dessus de couette replié pour que le matelas respire. Après : on défait tout le lendemain du départ, on lave à 60 °C, on regarde encore.',
          'Notez aussi qui a dormi dans quelle pièce. Si un petit-fils se plaint de piqûres une semaine plus tard, vous saurez quelle porte ouvrir. Et si la trace est confirmée, ne fermez pas la chambre à clé en vous disant que l’insecte mourra de faim : un adulte peut jeûner plusieurs mois, bien au-delà des vacances suivantes. Une chambre inoccupée se traite comme les autres, et le technicien a tout le temps d’y travailler.',
        ],
      },
      {
        t: 'Meubles sortis du garde-meuble : le retour d’expatriation',
        paras: [
          'On part trois ans, on confie la literie et les canapés à un entrepôt, on revient. Au milieu des formalités, les meubles arrivent un mardi matin et tout se remonte dans la journée. Or ces objets ont voyagé, attendu, côtoyé d’autres mobiliers. Ils ne sont pas suspects par principe, ils sont **inconnus**, ce qui appelle le même examen qu’un achat d’occasion.',
          'Demandez aux livreurs de déposer matelas, sommiers et fauteuils dans une seule pièce, protections encore en place. Déballez-les un par un, à la lampe. Cherchez dans les plis du plastique autant que sur le tissu : une mue s’y voit mieux que sur une toile à motifs. Les meubles en bois passent ensuite, tiroirs sortis, sans se presser.',
          'Une housse déchirée ou une trace sombre sur un galon ? Gardez l’emballage, prenez la photo, prévenez l’entreprise de transport par écrit et demandez-nous un avis avant de répartir le reste dans l’appartement. Le froid peut traiter un canapé dans le salon où il se trouve, sans nouveau transport ni solvant sur le tissu. Notre page sur les [punaises dans un canapé](/blog/punaises-de-lit-canape) montre les coutures à ouvrir.',
        ],
      },
      {
        t: 'Accueillir quelqu’un à domicile : au pair, correspondant, cousin en stage',
        paras: [
          'Le lycée international et les familles venues d’ailleurs font de Saint-Germain une ville où l’on héberge. Un correspondant pour dix jours, une jeune personne au pair pour l’année, un neveu le temps d’un stage : chacun arrive avec un bagage qui a dormi dans d’autres chambres. L’Anses cite d’ailleurs les voyages et le logement partagé parmi les facteurs de risque.',
          'Faites de l’accueil une occasion plutôt qu’un interrogatoire. Montrez la buanderie en même temps que la salle de bains, proposez une machine le soir même « pour le voyage », offrez un porte-manteau loin du lit et un support pour la valise. L’invité y voit de l’attention ; vous avez fait passer l’essentiel du linge à **60 °C** avant la première nuit.',
          'Dites aussi, dès les premiers jours, qu’un bouton ou une tache se signale sans gêne. Une personne logée chez des hôtes hésite longtemps avant de parler, par politesse ou faute de vocabulaire. Une photo de punaise collée dans la fiche des consignes de la maison, entre le code du portail et l’heure du dîner, règle la question. Le modèle peut venir de notre article [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        ],
      },
      {
        t: 'Copropriété des années 1960 ou 1970 : faire décider sans dramatiser',
        paras: [
          'Entre 1946 et 1990, la ville a construit plus de douze mille de ses résidences principales actuelles : 6 019 jusqu’en 1970, 6 424 ensuite. Ces immeubles bien tenus ont des planchers épais et des gaines communes. Quand un copropriétaire signale des punaises, la première réaction est le silence, par crainte pour l’image de la résidence. Ce silence coûte des étages.',
          'Proposez au conseil syndical une démarche en trois lignes. Un signalement écrit et anonymisé, avec l’étage et la date. Une demande d’accès aux appartements qui touchent celui du signalement. Un compte rendu unique remis au syndic. Personne n’est exposé, tout le monde sait où l’on en est, et la dépense collective se limite aux parties communes réellement concernées. Si l’assemblée générale approche, faites inscrire un simple point d’information : une minute de parole claire coupe court à des mois de murmures dans l’ascenseur.',
          'Au quotidien, trois objets partagés méritent l’attention : le local où l’on dépose les meubles dont on ne veut plus, la salle commune équipée de fauteuils, la cave où attend un matelas. Convenez d’une étiquette datée pour tout dépôt, et d’un retrait rapide. Le [partage des frais entre bailleur, locataire et copropriété](/blog/nuisibles-location-copropriete-qui-paie) fait l’objet d’un article à part, utile à joindre au courrier.',
        ],
      },
      {
        t: 'Séjour professionnel, hôtel, résidence : dormir ailleurs quatre nuits par semaine',
        paras: [
          'Avec six hôtels et une résidence de tourisme de 166 lits, la ville reçoit des salariés en mission autant que des promeneurs. À l’inverse, bien des habitants partent le lundi et rentrent le jeudi. Les uns et les autres vivent avec une valise ouverte. C’est elle, plus que le train, qui relie une chambre à une autre.',
          'À l’arrivée, laissez le bagage dans la salle d’eau pendant que vous inspectez. Drap relevé à la tête, regard sur les coutures, lampe derrière le panneau du lit. Deux minutes, avant de défaire quoi que ce soit. Pendant le séjour, refermez la valise chaque soir et gardez le linge porté dans un sac noué, pas en boule sur le fauteuil.',
          'De retour chez vous, inversez l’ordre habituel : la valise d’abord, la famille ensuite. Linge en machine, chaussures et trousse contrôlées, bagage rangé loin des chambres. Si vous gérez au contraire la résidence qui accueille, un signalement par écrit, une chambre bloquée et les pièces voisines contrôlées forment la bonne réponse. Nos formules pour gestionnaires sont décrites dans l’[espace professionnels](/professionnels).',
        ],
      },
      {
        t: 'Louer ou reprendre un meublé près du château : l’inventaire à regarder de près',
        paras: [
          'Dans un meublé, on signe pour des murs et pour un matelas dont on ne connaît pas l’histoire. L’inventaire dit « lit double, bon état ». Il ne dit rien des vis, du sommier ni de la tête de lit. Ajoutez vos propres lignes : une photo du matelas nu, une du dessous du sommier, une de chaque plinthe de la chambre, toutes prises **le jour des clés**.',
          'Ce dossier protège les deux parties. Si des traces figurent déjà sur les images, le propriétaire sait qu’elles précèdent votre arrivée. Si tout est net et qu’un problème surgit huit mois plus tard, la discussion part d’un état connu. Dans les deux cas, la loi de 1989 demande au bailleur un logement exempt de nuisibles, et le 0806 706 806 informe les locataires comme les propriétaires.',
          'Bailleur, vous pouvez vous simplifier la vie avec des équipements lisibles : sommier à lattes plutôt que coffre fermé, housse zippée blanche, tête de lit que l’on décroche. Le contrôle entre deux occupants devient un geste de cinq minutes, et une anomalie se voit avant la remise du trousseau. Pour choisir une protection adaptée, voyez [la housse anti-punaises de lit](/blog/housse-anti-punaises-de-lit).',
        ],
      },
      {
        t: 'Fourqueux et les lisières : la maison pleine, un soir d’été',
        paras: [
          'Dans une maison avec jardin, l’été installe des couchages partout. Un matelas pneumatique au grenier, un sac de couchage sur la mezzanine, une banquette sortie sur la terrasse et rentrée à la nuit. Ces lits d’un soir n’ont pas de place fixe, si bien qu’en septembre plus personne ne sait où ils ont servi.',
          'Donnez-leur un circuit. Chaque matelas d’appoint porte un numéro au feutre, dort dans son sac, et revient après lavage de sa housse. Les duvets passent en machine selon leur étiquette, puis attendent **suspendus et fermés**, pas tassés au fond d’une malle. Vous éviterez ainsi de réveiller en décembre un problème rapporté en juillet.',
          'Quand la maison entière semble touchée, gardez votre calme et une méthode : une pièce, une feuille, une photo. Nous vous demanderons cet inventaire avant de chiffrer : il peut montrer que deux chambres sur cinq seulement sont en cause. Le traitement des punaises de lit gagne à être ciblé ; c’est moins de linge à laver, moins de meubles à déplacer, et une surveillance plus simple ensuite.',
          'Le cas d’urgence se reconnaît à un détail : quelqu’un ne dort plus, ou un nourrisson est piqué. Dites-le en premier. Soirs et week-ends sont au même tarif, il n’y a donc aucune raison d’attendre le lundi pour envoyer votre message.',
        ],
      },
      {
        t: 'Une seule pièce pour tout faire : tenir bon dans un studio saint-germanois',
        paras: [
          'Les studios et une-pièce sont 2 485 dans la ville, à l’opposé des grandes surfaces du centre. On y mange, on y travaille, on y dort dans le même carré. Une punaise n’y manque de rien, et l’occupant ne peut pas « changer de chambre ». Voilà pourquoi une petite colonie s’y remarque tôt, à condition de savoir où poser les yeux.',
          'Dessinez trois cercles autour de l’oreiller. Le premier contient le matelas, le cadre, la prise et la lampe. Le deuxième prend le bureau, la chaise et le bas des rideaux. Le troisième atteint la porte d’entrée, les chaussures et le sac. Contrôlez du centre vers l’extérieur, un cercle par soir. Si le premier est vide de toute trace trois semaines de suite, le reste a peu de chances d’être en cause.',
          'En cas de découverte, l’exiguïté devient un atout. Tout est à portée de lampe, la neige carbonique passe sur le lit, le fauteuil et le bas de penderie dans la même visite, et vous n’avez qu’une pièce à préparer. Notre prix de départ, **290 € TTC**, correspond à ce format et comprend les deux passages. Pour l’étudiant ou le jeune salarié qui loue, le réflexe reste d’écrire au propriétaire **avant** de commander quoi que ce soit.',
          'Dernier conseil, valable après le traitement : laissez une largeur de main entre le lit et le mur, et ne rangez plus rien sous le sommier. Cet espace vide se surveille d’un seul regard en passant le balai.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'De la première photo à l’attestation : un traitement des punaises de lit à Saint-Germain-en-Laye',
    intro: 'Imaginons un appartement de cinq pièces en étage, parquet dans les chambres, un couple et un étudiant de retour pour l’été.',
    etapes: [
      { t: 'Vous doutez', x: 'Une tache sur le drap, un insecte dans un mouchoir. Vous envoyez l’image sur WhatsApp ; nous disons si c’est bien une punaise de lit.' },
      { t: 'Nous posons le cadre', x: 'Nombre de chambres, voyages récents, voisins mitoyens. Vous recevez un devis gratuit et un prix annoncé avant toute visite.' },
      { t: 'Vous rangez, sans déplacer', x: 'Les textiles proches des lits passent à 60 °C. Les peluches vont trois jours à −20 °C. Chaque chose reste dans sa pièce.' },
      { t: 'Le technicien ouvre toutes les portes', x: 'Il commence par la chambre signalée, puis suit le couloir. Vapeur sur les boiseries, neige carbonique sur les couchages, pièces saines notées.' },
      { t: 'Vous observez', x: 'Pendant dix à quinze jours, un drap clair sert de témoin. Notez sans vous alarmer : une larve tardive est prévue par le protocole.' },
      { t: 'Nous revenons conclure', x: 'La seconde visite, déjà comprise, cible ces éclosions. Attestation remise, garantie d’un an ouverte, conseils adaptés aux chambres d’appoint.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Saint-Germain-en-Laye : reconnaître une société sérieuse avant de signer',
    intro: 'Lisez le devis comme un contrat de travaux. Chacun de ces six points doit y trouver sa réponse, en clair.',
    criteres: [
      { t: 'Un périmètre écrit', x: 'Pièces traitées, pièces contrôlées, parties communes éventuelles : sans cette liste, impossible de savoir ce que vous achetez.' },
      { t: 'Une somme connue d’avance', x: 'Studio ou T1 : dès **290 € TTC** chez nous. Pour cinq pièces, le chiffre dépend de l’étendue et vous parvient avant le rendez-vous.' },
      { t: 'Une technique compatible avec vos matières', x: 'Boiseries, laine, cuir : demandez ce qui sera appliqué dessus. Le froid et la vapeur sèche évitent de déposer un produit sur les garnitures.' },
      { t: 'Un professionnel certifié', x: 'La société de désinsectisation doit employer des techniciens **Certibiocide** pour tout usage d’insecticide professionnel.' },
      { t: 'Deux visites sous un même prix', x: 'La seconde a lieu dix à quinze jours plus tard. Un exterminateur qui n’en parle pas laisse les œufs en dehors de la conversation.' },
      { t: 'Une garantie que l’on peut relire', x: 'Un an, par écrit, avec l’attestation de fin. Transmettez-en une copie au bailleur, au syndic ou au futur acquéreur.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit abîment-elles les meubles anciens ou les tapis ?', a: 'Non, elles ne mangent ni le bois ni la laine : leur seul repas est le sang. Elles peuvent en revanche tacher un tissu clair de points noirs. Si votre tapis présente des trous, cherchez un autre insecte. Montrez-nous une photo du dégât et une du lit, nous vous dirons s’il s’agit de deux problèmes distincts.' },
    { q: 'Une femme de ménage peut-elle transporter des punaises d’une maison à l’autre ?', a: 'C’est possible mais peu commun, car l’insecte ne s’accroche pas aux personnes. Un sac posé au pied d’un lit ou du linge emporté présentent plus de risques. Accordez-vous sur quelques gestes : affaires suspendues dans l’entrée, chiffons lavés sur place, et tout signe suspect montré aussitôt. C’est aussi la personne la mieux placée pour voir une trace.' },
    { q: 'Faut-il prévenir son employeur quand le logement est fourni par l’entreprise ?', a: 'Oui, par écrit et sans tarder, puisque c’est lui ou son bailleur qui gère le logement. Joignez deux photos datées et précisez depuis quand vous occupez les lieux. Vous pouvez demander qui commande le traitement et qui vous préviendra du rendez-vous. Nous remettons ensuite une attestation que chacun peut conserver dans son dossier.' },
    { q: 'Comment vérifier un lit d’hôtel à Saint-Germain-en-Laye en arrivant ?', a: 'Relevez le drap à la tête du lit et suivez la couture du matelas avec la lampe du téléphone. Regardez ensuite derrière le panneau mural, puis sur le porte-bagages. Gardez la valise dans la salle de bains pendant ce temps. Un point noir suspect se photographie et se signale à la réception, avant d’avoir déballé vos affaires.' },
    { q: 'Peut-on garder un rendez-vous de déménagement si une chambre est infestée ?', a: 'Oui, si le traitement a commencé et si la literie concernée voyage emballée. Le plus simple reste de traiter avant le départ, dans la chambre où l’insecte se trouve. Si la date est impossible à bouger, dites-le à l’appel : nous verrons avec vous quoi emporter, quoi laisser, et comment contrôler le nouveau logement.' },
    { q: 'Combien de temps faut-il surveiller une chambre d’amis après un invité ?', a: 'Un mois environ, soit le temps qu’un œuf devienne adulte entre 21 et 27 °C. Lavez les draps dès le départ, posez une literie blanche et regardez-la une fois par semaine. Rien au bout de ce délai ? La chambre reprend sa vie de chambre d’amis. Une tache apparaît ? Photographiez-la et laissez la porte fermée.' },
  ],
}
export default plus
