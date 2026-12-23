import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78126',
  signes: {
    titre: 'La Celle-Saint-Cloud : six traces de punaises de lit, comme on lit un sentier',
    intro: 'En forêt de Fausses-Reposes, on devine l’animal à ses empreintes avant de le voir. Dans une chambre, la méthode est identique : avancez lentement, regardez au ras du sol, et ne piétinez pas les indices.',
    items: [
      'Un insecte sans ailes utilisables, brun châtaigne, de 5 à 7 mm. Dans un appartement d’Élysée 2, glissez la lampe entre le **pied du lit et la porte du placard** : ce couloir étroit est rarement regardé.',
      'Cinq tailles se succèdent avant l’adulte, de 1,5 à 4,5 mm. Leur robe claire se confond avec le bois blond ; approchez la lumière de côté, leur ombre les dénonce.',
      'Des œufs gros comme une tête d’épingle, fixés dans une fente. Voyez l’intérieur des **montants de lits superposés**, à l’endroit où l’échelle s’accroche.',
      'Une piste de points foncés qui descend le long de la plinthe, puis s’arrête à la prise. Elle mène plus sûrement au repaire qu’un matelas retourné au hasard.',
      'La peau raconte peu : rougeur chez l’un, rien chez l’autre. Dessinez l’emplacement des boutons sur une silhouette, vous verrez si la zone découverte la nuit est toujours la même.',
      'Le gîte : mues, œufs et insectes blottis dans la même anfractuosité. À ce stade, ne touchez à rien d’autre qu’à votre appareil photo, et refermez la porte sans courant d’air ni remue-ménage.',
    ],
  },
  chiffres: {
    titre: 'Neuf repères sur l’habitat cellois, utiles à qui redoute les punaises de lit',
    intro: 'Ici, on reste. C’est le trait qui ressort des tableaux de l’Insee, et il change la façon de mener une recherche : moins d’inconnus sur le palier, davantage de meubles qui n’ont pas bougé depuis longtemps.',
    lignes: [
      { i: 'Ancienneté moyenne dans le logement', v: '17,0 ans', x: 'Tous ménages confondus. Chez les propriétaires, elle atteint 18,7 ans : un dressing se remplit, un dessous de lit aussi.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '4 699, soit 55,1 %', x: 'Plus d’un foyer sur deux connaît ses voisins par leur prénom. C’est un avantage sérieux pour organiser une visite groupée.' },
      { i: 'Résidences principales bâties de 1946 à 1970', v: '5 738, soit 67,4 %', x: 'Deux sur trois environ datent des grands chantiers d’après-guerre. Les étages y sont superposés à l’identique, chambre sur chambre.' },
      { i: 'Logements de quatre pièces', v: '2 423, soit 28,4 %', x: 'Trois chambres en enfilade dans bien des plans : on commence par celle du premier dormeur piqué et l’on suit la cloison.' },
      { i: 'Appartements', v: '6 852, soit 74,3 %', x: 'Trois logements sur quatre environ ont quelqu’un au-dessus, au-dessous ou à côté. L’inspection se pense en volume.' },
      { i: 'Familles monoparentales', v: '1 117, soit 13,0 % des ménages', x: 'Elles étaient 958 en 2012. Un sac fait la route chaque semaine entre deux adresses, et mérite un vidage à chaque retour.' },
      { i: 'Habitants de 15 à 24 ans', v: '2 526, soit 12,3 %', x: 'L’âge du sac jeté sur la couette, des nuits chez les amis et de la chambre où personne n’est autorisé à entrer.' },
      { i: 'Hôtels et résidences de tourisme', v: '0 établissement', x: 'Au 1er janvier 2026, l’Insee n’en recense aucun. Les visiteurs dorment donc chez l’habitant, sur le canapé ou dans la chambre d’amis.' },
      { i: 'Locataires d’un logement social loué vide', v: '2 534 ménages, soit 29,7 %', x: 'Un gestionnaire unique pour toute une cage peut réunir les accords et fixer une même matinée.' },
    ],
    note: 'Ces valeurs proviennent du recensement de 2023 ; la ligne sur l’hébergement est arrêtée au 1er janvier 2026. L’Insee observe des logements, pas des insectes. Pour des données sur les infestations elles-mêmes, lisez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'De la chambre de service au cinq-pièces : traiter les punaises selon le logement, à La Celle-Saint-Cloud',
    intro: 'Six portes, six manières d’entrer. La colonne du milieu dit ce que nous faisons ; la dernière, ce que vous pouvez avancer sans vous épuiser ni compliquer la suite.',
    lignes: [
      { l: 'Chambre de service en haut d’immeuble', risque: 'Lit étroit, étagère au-dessus de l’oreiller, porte palière', methode: '**Cryogénie** dans toute la pièce, chambres contiguës vérifiées', preparer: 'Dire qui l’occupe et qui en possède la clé' },
      { l: 'Quatre-pièces dans une grande résidence', risque: 'Trois chambres sur le même mur, placards', methode: 'Froid sur les couchages, **vapeur** en pied de cloison', preparer: 'Avertir le gardien et le syndic du numéro d’escalier' },
      { l: 'Appartement en rénovation', risque: 'Meubles entassés dans une seule pièce', methode: 'Traitement avant la peinture, contrôle du mobilier regroupé', preparer: 'Laisser un passage autour de l’empilement' },
      { l: 'Maison du domaine Saint-François-d’Assise', risque: 'Chambre d’amis, lit d’adolescent, palier', methode: 'Chaque lit inspecté, froid et vapeur là où il le faut', preparer: 'Obtenir l’accord de l’adolescent, dégager le sol' },
      { l: 'Logement social à Beauregard', risque: 'Plinthes, passages de tuyaux, appartement mitoyen', methode: 'Protocole **mixte** si l’installation est ancienne', preparer: 'Joindre au courrier les photos et les dates' },
      { l: 'Petite maison du vieux bourg', risque: 'Plancher, soupente, vieux sommier tapissier', methode: 'Vapeur lente dans le bois, froid sur la toile', preparer: 'Laisser les tapis roulés dans la pièce concernée' },
    ],
    fin: 'Une chambre de service, un studio ou un T1 : dès 290 € TTC, deux passages compris. Pour davantage de pièces, le devis est gratuit. Les critères sont exposés sur la page [coût d’un traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'À chaque pièce sa cellule : le guide cellois pour tenir tête aux punaises de lit',
    intro: 'La ville doit son nom à une « cella », petite chambre de religieux. L’insecte cherche justement une cellule à sa mesure, close, sombre, à deux pas d’un dormeur. Sept situations où il croit l’avoir trouvée.',
    blocs: [
      {
        t: 'La chambre du haut, annexe discrète de l’appartement du bas',
        paras: [
          'Élysée 2 compte 353 chambres de service, d’après Wikipédia. Certaines sont louées, d’autres servent de bureau, de débarras ou de pièce pour l’étudiant de la famille. Dans ce dernier cas, la chambre n’a pas de cuisine digne de ce nom ni de machine à laver : on descend dîner, on remonte avec du linge propre, on redescend avec un sac.',
          'Ces allers-retours relient deux lits que l’ascenseur semble séparer. Si l’un est touché, l’autre doit être regardé **le même soir**, avec la même lampe. Faites circuler le linge dans un sac fermé qui se vide directement dans le tambour. Gardez deux oreillers, un par étage. Et si la chambre abrite aussi les valises de toute la famille, trouvez-leur une place loin du lit.',
          'Quand elle est louée à une personne extérieure, le lien se fait par l’information. Donnez à l’occupant votre numéro et demandez-lui de signaler tout doute sans attendre, par écrit, avec une image. De votre côté, prévenez-le si votre appartement est concerné. Le traitement des punaises de lit d’une pièce unique reste simple, à condition que quelqu’un puisse ouvrir et que les chambres voisines du même couloir aient été contrôlées. Un simple plan du palier, griffonné au dos d’une enveloppe, évite des coups de sonnette inutiles.',
        ],
      },
      {
        t: 'Mille voisins, un panneau de liège : faire circuler la bonne information',
        paras: [
          'Dans une très grande résidence, la rumeur prend l’ascenseur avant l’insecte. Au deuxième, on parle d’un appartement touché ; au sixième, il y en a dix. Le jour de l’assemblée, plus personne ne sait ce qui est vrai. Une copropriété gagne à décider d’un circuit simple, écrit une fois pour toutes.',
          'Le signalement part de l’occupant vers le gardien ou le syndic, avec une photo et le numéro d’escalier. Le syndic contacte les logements placés de part et d’autre, au-dessus et au-dessous. Chacun répond en deux lignes : traces ou pas de traces, dates possibles. **L’affichage vient ensuite, et reste muet sur les noms.** Il rappelle la date de la visite, la consigne de laisser les matelas en place et celle de ne pas vider de bombe insecticide.',
          'Quand plusieurs lots sont atteints, ils ont intérêt à être traités pendant la même période. Le syndic obtient un calendrier, les occupants savent quand préparer leur linge, et le technicien peut comparer les étages. Gardez les attestations par lot dans un dossier commun : lors d’une vente ou d’un changement de gestionnaire, il servira de mémoire. Le partage des frais entre parties privatives et communes est expliqué dans [qui paie les nuisibles en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'Un correspondant étranger pour dix jours : accueillir, puis refaire le lit',
        paras: [
          'Avec ses lycées, ses collèges et une école bilingue, la ville reçoit des correspondants venus d’ailleurs. Le vôtre arrive avec un sac énorme, des cadeaux emballés dans des pulls et une nuit d’autocar derrière lui. L’essentiel est de lui faire bon accueil ; le reste se règle avec simplicité, sans discours sur l’hygiène.',
          'Montrez-lui un endroit précis pour son bagage : une chaise, un porte-valise, le bas d’une penderie vide. Pas le lit, pas la moquette de la chambre partagée. Proposez une lessive commune dès le lendemain, présentée comme une habitude de la maison. À **60 °C**, les affaires de nuit et les serviettes sont réglées, et votre invité repartira avec du linge propre, ce que ses parents apprécieront.',
          'Après son départ, défaites la literie en repliant les draps vers l’intérieur. Regardez la tranche du matelas, les lattes, le dessous de la table de nuit, puis recommencez huit jours plus tard. Votre enfant part à son tour ? Donnez-lui deux consignes tenant sur une main : valise loin du lit, photo du matelas le premier soir. S’il découvre quelque chose, il doit savoir que vous ne le gronderez pas. L’article [à quoi ressemble une punaise](/blog/punaise-de-lit-a-quoi-ca-ressemble) peut voyager dans son téléphone.',
        ],
      },
      {
        t: 'Chambre d’adolescent : entrer sans forcer la porte',
        paras: [
          'Il y a un écriteau, un tapis de vêtements, une guitare et trois tasses. L’adolescent se gratte depuis quinze jours mais n’en parle pas : il a lu que c’était honteux, ou il redoute que l’on touche à ses affaires. Deux semaines de silence, et des œufs pondus au début ont déjà eu le temps d’éclore.',
          'Parlez-lui d’égal à égal. Expliquez que l’insecte se nourrit de sang, qu’il cherche un dormeur et non une chambre mal rangée, et qu’il ne transmet pas de maladie connue selon l’Anses. Puis passez un marché : il garde la main sur ses tiroirs, **vous inspectez ensemble le lit et le mur**. Dix minutes, porte ouverte, sans commentaire sur le reste. Commencez par le matelas, continuez par les lattes, terminez par la prise où il recharge son téléphone.',
          'Si une trace apparaît, confiez-lui un vrai rôle. C’est lui qui photographie, qui trie ses vêtements par sacs, qui note les nuits passées chez des copains. Le jour de l’intervention, il choisira ce qui reste sur l’étagère. Console, manette et casque ne se rangent pas dans la chambre de sa sœur : ils demeurent en place et seront regardés. Une chambre préparée par son occupant est mieux préparée qu’une chambre vidée en son absence, et la porte se rouvre plus facilement la fois suivante.',
        ],
      },
      {
        t: 'De cinq pièces à deux : alléger sa vie sans éparpiller une colonie',
        paras: [
          'Les enfants sont loin, l’escalier fatigue, on vend la maison pour un appartement près de la gare. Après dix-huit ans quelque part, il faut choisir : ce buffet pour l’un, ce lit pour l’autre, le reste donné. En quelques jours, le mobilier d’une seule adresse se disperse dans cinq foyers. Si une chambre était touchée sans que personne ne le sache, toute la famille la reçoit en héritage.',
          'C’est justement pour cela qu’une inspection doit précéder le partage. Commencez par les chambres, y compris celles que l’on n’utilise plus. Retournez les tables de chevet, ouvrez les lits à coffre, éclairez les cadres de sommier. **Une demi-journée de vérification protège tous les destinataires.** Si vous trouvez une trace, suspendez les dons, même promis, et faites traiter sur place : une maison encore meublée se comprend mieux qu’un camion. Un traitement des punaises de lit dans le logement d’origine vaut mieux que cinq interventions chez les enfants.',
          'Dans l’appartement d’arrivée, préférez un emménagement en deux temps. D’abord le lit et le linge lavé, puis les meubles, contrôlés un à un devant une fenêtre. Mesurez avant de partir ; un lit trop large finit contre deux murs, et l’on ne peut plus en faire le tour. Laissez trente centimètres de chaque côté si la pièce le permet. Vous dormirez mieux, vous changerez les draps sans vous tordre le dos, et le moindre point noir se verra dès que vous ferez le lit.',
        ],
      },
      {
        t: 'Refaire une chambre d’après-guerre : la peinture passe en dernier',
        paras: [
          'Deux résidences principales sur trois environ datent ici de 1946 à 1970. Un appartement de cet âge a pu connaître plusieurs couches de papier peint, un doublage, un nouveau revêtement de sol. Chaque campagne de travaux recouvre la précédente et referme de petits vides, invisibles ensuite. Le locataire ou le propriétaire suivant hérite d’une chambre impeccable en surface et ignore ce que cachent les couches du dessous.',
          'Avant d’appeler le peintre, offrez-vous un état des lieux personnel. Décollez l’angle d’une bande de papier derrière le lit, regardez sous la barre de seuil, éclairez la jonction entre le mur et la plinthe. Des points noirs regroupés doivent faire repousser le chantier. **Peindre par-dessus ne règle rien** : l’insecte loge derrière, il trouvera une autre sortie.',
          'Durant les travaux, on empile le mobilier dans une pièce, et l’on dort au milieu. Placez alors le lit loin du tas, sur un espace dégagé, et ne posez rien dessus la journée. Si vous découvrez une colonie en cours de route, demandez à l’artisan de laisser les baguettes démontées : la vapeur sèche accédera directement aux joints. Le calendrier des travaux se cale alors sur le traitement des punaises de lit, et non l’inverse : prévoyez la reprise après le second passage. Pour savoir où regarder avant de refermer, gardez sous les yeux notre article [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit).',
        ],
      },
      {
        t: 'Fêtes de famille dans une ville sans hôtel : six matelas pour une nuit',
        paras: [
          'Aucun hôtel, aucune résidence de tourisme dans la commune : quand on fête un baptême ou des noces d’or, tout le monde dort sur place. On sort le matelas gonflable, on emprunte celui des voisins, on couche les cousins tête-bêche. Le lendemain, une pile de couvertures attend dans le couloir, et nul ne sait plus à qui appartient l’oreiller à fleurs.',
          'Préparez la nuit comme un dortoir bien tenu. À chaque couchage, un drap clair et un sac portant un prénom. Les valises sont regroupées dans une seule pièce sans lit. Au matin, chacun remet son linge dans son sac, et rien ne transite par votre propre chambre. **Les couvertures communes passent au lavage chaud** avant de regagner l’armoire.',
          'Vérifiez ensuite les matelas dégonflés, surtout la surface floquée et la valve, puis pliez-les de jour. Le canapé-lit doit rester ouvert quelques heures, le temps d’éclairer sa mécanique. Si un cousin vous appelle dix jours plus tard pour raconter ses piqûres, prenez-le au sérieux sans paniquer : une infestation chez lui ne prouve rien chez vous. Une inspection attentive, répétée chaque semaine pendant un mois, suffira à lever le doute. Notre article sur les [taches sur les draps](/blog/taches-noires-draps-punaises-de-lit) vous dira lesquelles comptent.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'La Celle-Saint-Cloud, situation type : le traitement des punaises de lit d’une famille et de sa chambre de service',
    intro: 'Imaginons un quatre-pièces au troisième étage, avec une chambre sous le toit pour l’aîné, étudiant. Les premières taches sont repérées en haut ; en bas, personne ne se plaint.',
    etapes: [
      { t: 'Deux photos, un message', x: 'L’étudiant photographie son matelas, ses parents le leur. Tout arrive par WhatsApp au 07 68 07 72 19, et nous demandons qui dort où depuis un mois.' },
      { t: 'Une seule proposition', x: 'Le devis gratuit réunit la chambre du haut, à traiter, et l’appartement, à inspecter. Le prix est connu avant que l’on sonne.' },
      { t: 'L’étage au calme', x: 'Le fils ne redescend pas dormir. Son linge voyage en sac noué vers la machine, réglée sur 60 °C, et le sac vide est jeté.' },
      { t: 'La visite', x: 'Le froid est appliqué sur le lit, l’étagère et la penderie de la chambre haute. En bas, un point suspect sur le canapé conduit à le traiter aussi.' },
      { t: 'Le retour', x: 'Dix à quinze jours après, les larves tardives sont recherchées aux deux étages. Le gardien, prévenu, a vérifié que la chambre voisine était accessible.' },
      { t: 'La veille attentive', x: 'Deux attestations sont remises, une par logement. La garantie dure un an ; les draps clairs, un bon mois.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à La Celle-Saint-Cloud : six preuves à demander avant de choisir votre entreprise',
    intro: 'Une promesse ne se vérifie pas, un document si, y compris un soir d’urgence. Voici ce que vous pouvez exiger de toute société de désinsectisation, nous compris, avant puis après son passage.',
    criteres: [
      { t: 'Le devis daté', x: 'Adresse, pièces, méthode, nombre de visites : tout y figure. S’il manque une ligne, demandez-la avant de signer, pas après.' },
      { t: 'Le premier prix', x: 'Chez nous, **290 € TTC** pour une chambre de service, un studio ou un T1. Les surfaces familiales sont étudiées gratuitement sur photos.' },
      { t: 'La date du second passage', x: 'Elle se fixe dès la première visite, dix à quinze jours plus tard. Ce retour est compris et ne donne lieu à aucune ligne supplémentaire.' },
      { t: 'La carte Certibiocide', x: 'Un exterminateur la détient s’il manipule des insecticides professionnels. Une copie peut être jointe au dossier de la copropriété.' },
      { t: 'La méthode écrite', x: 'Froid, vapeur ou protocole mixte : le choix est motivé pour votre literie, vos sols et vos enfants. Vous devez pouvoir le répéter à un voisin.' },
      { t: 'L’attestation et la garantie', x: 'Un document par logement, avec la date et les pièces, puis une couverture d’un an. Le syndic, le bailleur ou l’acheteur vous les demanderont.' },
    ],
  },
  faq: [
    { q: 'Une chambre de service peut-elle contaminer l’appartement de la même famille ?', a: 'Oui, par le linge, les oreillers et les sacs qui montent et descendent. Les punaises ne prennent pas l’ascenseur seules, mais elles profitent d’un textile. Inspectez les deux logements le même jour, transportez le linge dans un sac fermé et ne déplacez pas l’étudiant vers l’appartement. Les deux adresses peuvent figurer sur un seul devis.' },
    { q: 'Comment convaincre un adolescent de laisser inspecter sa chambre ?', a: 'Expliquez-lui d’abord que la propreté n’est pas en cause et que seul le lit vous intéresse. Proposez-lui de tenir la lampe et de prendre les photos. Limitez la recherche à dix minutes : matelas, lattes, tête de lit, plinthe. S’il garde la maîtrise de ses tiroirs, il parlera plus vite de ses piqûres, et la chambre sera mieux préparée.' },
    { q: 'Peut-on repeindre une chambre où il y a eu des punaises de lit ?', a: 'Oui, après le second passage et une dernière vérification. Avant, la peinture boucherait des fentes que le technicien doit atteindre. Profitez de l’intervalle pour laisser les plinthes accessibles et photographier les angles. Une peinture claire et lisse aidera ensuite à surveiller : une tache nouvelle s’y remarque bien mieux que sur un papier à motifs.' },
    { q: 'Un matelas gonflable peut-il abriter des punaises de lit ?', a: 'C’est possible s’il a servi dans une chambre infestée, même si ses surfaces lisses offrent moins de cachettes qu’un matelas cousu. Contrôlez la face floquée, la valve, les soudures et surtout le sac de rangement. Lavez ce sac à 60 °C s’il le supporte. N’utilisez aucun aérosol sur un couchage où quelqu’un respirera toute la nuit.' },
    { q: 'Que mettre sur l’affiche du hall quand un appartement est infesté ?', a: 'Restez factuel : la date de la visite, les gestes utiles et la personne à contacter. N’indiquez ni nom ni numéro de porte. Demandez aux occupants de signaler leurs doutes, de ne pas descendre de matelas sans housse et de ne pas pulvériser d’insecticide. Une affiche brève, retirée après le second passage, informe sans désigner personne.' },
    { q: 'Faut-il inspecter la maison avant de donner ses meubles ?', a: 'Oui, c’est le moment idéal, car tout est encore à sa place. Regardez les chambres en priorité, puis les canapés et les fauteuils. Retournez les tiroirs et éclairez les assemblages. En cas de trace, attendez la fin du traitement avant de distribuer quoi que ce soit. L’attestation datée pourra accompagner les meubles et rassurer ceux qui les reçoivent.' },
  ],
}
export default plus
