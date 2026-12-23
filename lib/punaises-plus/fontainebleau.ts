import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77186',
  signes: {
    titre: 'Punaises de lit à Fontainebleau : six détails à examiner, de la boiserie au canapé-lit',
    intro: 'Dans un vieil appartement, l’œil se laisse distraire par les moulures. Oubliez le plafond : tout se joue entre le sol et la hauteur de l’oreiller. Voici les six détails qui comptent.',
    items: [
      'De 5 à 7 mm, brune, aussi fine qu’un ongle avant son repas. Dans les immeubles anciens de la **rue Grande**, elle se range dans la feuillure d’un lambris, côté tête de lit.',
      'Les larves sont pâles et rapides. Sur une bergère capitonnée, écartez deux coussinets du bout des doigts : elles aiment ce pli plus que l’assise.',
      'De loin, on prend les œufs pour des éclats de peinture sur la boiserie. De près, leur taille régulière, 1 mm, et leur alignement dans la rainure les trahissent.',
      'Un pointillé brun sur le galon d’un rideau ou l’ourlet d’un ciel de lit. Dans un **meublé**, vérifiez aussi la couture arrière du canapé-lit.',
      'Au retour de la forêt, une piqûre peut venir de dix insectes. Celle qui se répète au réveil, plusieurs matins de suite, mérite que l’on ouvre le lit.',
      'Des peaux par dizaines, des points noirs serrés, des insectes à tous les âges : vous avez trouvé le foyer. Reposez la moulure et laissez la pièce telle quelle.',
    ],
  },
  chiffres: {
    titre: 'Fontainebleau en données Insee : pourquoi les punaises de lit y trouvent des valises et de vieux planchers',
    intro: 'Une ville-clairière où l’on arrive, où l’on étudie, où l’on repart. Ses murs sont anciens et ses habitants changent vite : les données de l’Insee disent ce contraste mieux qu’un long discours.',
    lignes: [
      { i: 'Hôtels au 1er janvier 2026', v: '12 hôtels, 554 chambres', x: 'Du non classé au quatre étoiles, chaque lit change de dormeur au fil de la semaine. La vigilance y est un métier.' },
      { i: 'Bâti d’avant 1919', v: '1 822 résidences principales, soit 23,2 %', x: 'Près d’une sur quatre. Lambris, parquets et corniches multiplient les fentes à visiter à la vapeur.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '1 446, soit 18,1 %', x: 'Presque un foyer sur cinq vient de s’installer, avec des bagages parfois partis de très loin.' },
      { i: 'Ancienneté moyenne des locataires', v: '7,4 ans', x: 'Les propriétaires en sont à 16,5 ans. Un logement loué voit donc défiler davantage de matelas et de cartons.' },
      { i: 'Personnes vivant seules', v: '4 121, soit 51,5 % des ménages', x: 'Un ménage sur deux. Le premier témoin d’une infestation est donc aussi le seul.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '686, contre 306 en 2012', x: 'Des lits qui attendent des semaines entre deux séjours. Un adulte à jeun sait attendre aussi.' },
      { i: 'Logements vacants', v: '1 002 en 2023', x: 'Ils étaient 1 371 en 2012. Chacun s’inspecte avant la remise des clés, surtout quand le meublé a gardé ses sommiers.' },
      { i: 'Appartements', v: '7 296, soit 75,4 %', x: 'Le voisin du dessus fait partie du dossier dès que l’on trouve une trace près d’une gaine ou d’un plancher.' },
      { i: 'Habitants de 80 ans ou plus', v: '1 456, soit 9,3 %', x: 'Des intérieurs riches en tapis et en fauteuils, à préparer avec douceur et sans précipitation.' },
    ],
    note: 'Établi d’après le recensement de 2023 et le parc hôtelier au 1er janvier 2026 (Insee). Un grand nombre de chambres d’hôtel ne prouve pas la présence d’insectes : il indique où un contrôle régulier est utile. Voyez aussi le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Fontainebleau : quel traitement entre un hôtel, un studio et un appartement à moulures ?',
    intro: 'Ici, un même immeuble peut réunir un cabinet au rez-de-chaussée, un meublé au premier et une chambre d’étudiant sous le toit. Le tableau vous aide à trouver votre étage.',
    lignes: [
      { l: 'Appartement à boiseries du centre', risque: 'Lambris, parquet, alcôve, cheminée', methode: '**Vapeur sèche** le long des moulures, froid sur la literie', preparer: 'Écarter les rideaux du sol, ne pas cirer avant la visite' },
      { l: 'Studio meublé pour une année d’études', risque: 'Canapé-lit, valise longue distance, bureau', methode: '**Cryogénie** du couchage et des assises', preparer: 'Prévenir le bailleur, vider le coffre du canapé' },
      { l: 'Chambre d’hôtel', risque: 'Panneau de tête, banc, passe-câbles', methode: 'Froid sans résidu, inspection des chambres contiguës', preparer: 'Bloquer la chambre et sortir le planning de la semaine' },
      { l: 'Logement de fonction ou de mutation', risque: 'Cartons, literie transportée, lits d’enfants', methode: 'Contrôle dès l’arrivée, vapeur aux plinthes', preparer: 'Garder les cartons de chambre fermés dans l’entrée' },
      { l: 'Pied-à-terre en lisière', risque: 'Lits inoccupés, couvertures, sacs de randonnée', methode: 'Inspection avant la saison, traitement si besoin', preparer: 'Confier un jeu de clés à un proche' },
      { l: 'Chambre sous les toits', risque: 'Pente basse, plancher peint, voisin de cloison', methode: 'Vapeur dans les jours, **protocole mixte** si la colonie est ancienne', preparer: 'Éloigner le lit de la pente, retirer les affiches' },
    ],
    fin: 'Votre logement possède une valeur patrimoniale, un décor peint, un lit d’époque ? Signalez-le, nous en parlerons avant de sortir le moindre appareil. Le coût, lui, se comprend avec la page [prix d’un traitement des punaises](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Le guide bellifontain des punaises de lit : étudiants, hôteliers, familles mutées et amateurs de vieux meubles',
    intro: 'Peu importe la beauté du décor, l’insecte ne regarde que le dormeur. Voici sept façons de vivre à Fontainebleau, et ce que chacune demande de vigilance.',
    blocs: [
      {
        t: 'Une année d’études, deux continents, trois valises',
        paras: [
          'Les grandes écoles amènent ici des étudiants et des cadres venus de loin, pour dix mois ou pour un an. Ils visitent parfois leur logement sur un écran, signent à distance, posent leurs valises un dimanche soir. Le meublé est joli, les draps sont propres, le parquet craque. Personne ne leur a dit de **soulever le matelas avant de défaire les bagages**. C’est pourtant le premier geste à faire, avant même de chercher le mot de passe du réseau.',
          'En fin d’année, la ville change de visage. Les lampes, les bureaux, les couettes se revendent d’une promotion à l’autre en quelques messages. La table et le vélo se transmettent sans histoire. Le matelas et le fauteuil, eux, méritent un examen sous une bonne lampe, à l’adresse du vendeur. Demandez depuis quand il les possède et s’il a voyagé. Une hésitation n’est pas un aveu, mais elle justifie dix minutes de plus.',
          'En cas de doute, ne laissez pas la barrière de la langue vous isoler. Une photo se comprend dans tous les pays : envoyez-la par WhatsApp, nous confirmons l’insecte et nous vous indiquons la marche à suivre. Le propriétaire doit fournir un logement exempt de nuisibles, et le 0806 706 806 répond aux locataires. Avant de reprendre l’avion, lavez vos textiles à 60 °C et regardez les coutures de vos valises. Le prochain pays vous en saura gré.',
        ],
      },
      {
        t: 'Hôteliers : le quart d’heure qui suit la plainte',
        paras: [
          'Avec 12 hôtels et 554 chambres, l’accueil est ici une affaire sérieuse. Un matin, une cliente descend, montre son bras et pose une question. Ce qui se passe **dans les quinze minutes suivantes** décide de la suite, pour elle comme pour l’établissement. Écoutez d’abord. Ne niez pas, n’affirmez rien non plus : dites que la chambre va être regardée tout de suite, et proposez un café.',
          'Montez à deux, avec une lampe. Coutures du matelas, dos du panneau de tête, banc à bagages, cadres. Si vous trouvez quelque chose, photographiez sans déplacer le lit. La chambre quitte le planning, ses deux voisines aussi, le temps d’un contrôle. La cliente change d’étage, son linge peut être lavé à 60 °C, et ses valises attendent sur un sol dur. L’équipe de ménage est prévenue la première, car elle circule de porte en porte avec le même chariot.',
          'Puis vous nous appelez. Nous intervenons chambre par chambre, au froid, sans odeur ni résidu dans les tissus, et nous inspectons celles qui l’entourent. L’attestation datée appuie votre réponse à la cliente ou à une plateforme de réservation. Ensuite, réunissez l’équipe pour cinq minutes : montrer une vraie photo de mue vaut mieux que dix affiches dans la lingerie. Un cas instructif d’insecte introuvable est raconté dans notre article sur une [chambre d’hôtel et sa goulotte](/blog/punaises-de-lit-introuvables-goulotte-hotel).',
        ],
      },
      {
        t: 'Vivre derrière des lambris : l’élégance a des interstices',
        paras: [
          'Une hauteur sous plafond, une cheminée de marbre, des panneaux moulurés jusqu’à mi-mur. On tombe amoureux, on signe. Près d’un quart des résidences principales de la ville date d’avant 1919, et ces appartements ont été découpés, doublés, repeints. Derrière un lambris passe parfois un vide de deux doigts qui file d’une pièce à l’autre, voire **d’un logement à l’autre**.',
          'Cela n’impose pas de renoncer au charme, mais de placer le lit autrement. Évitez de l’appuyer contre une boiserie : une tête de lit autonome, à une main du mur, se contrôle des deux côtés. Dans une alcôve, laissez un accès latéral, même étroit. N’accrochez rien de lourd juste au-dessus de l’oreiller, car on ne décroche jamais ce que l’on a eu du mal à accrocher.',
          'Au moment d’un traitement des punaises de lit, l’ancien rassure plus qu’il n’inquiète. La vapeur sèche suit les moulures et les joints sans détremper le bois, la neige carbonique s’occupe de la literie et des sièges. Dites au technicien ce que vous savez des travaux passés : un doublage, une porte murée, un parquet posé sur un autre. Et si l’immeuble appartient à plusieurs propriétaires, prévenez le syndic, afin que le logement voisin soit visité par la même occasion. Un vide partagé se surveille à deux.',
        ],
      },
      {
        t: 'Mutation : la famille qui recommence tous les trois ans',
        paras: [
          'Fontainebleau abrite une école de gendarmerie et garde une mémoire de ville de garnison. Imaginons une famille mutée : un ordre, un camion, un logement découvert à la dernière minute, et des enfants qui demandent où est leur lit. Elle a un vrai savoir-faire du déménagement. Elle a aussi des matelas qui ont traversé quatre régions, et des cartons jamais ouverts depuis l’avant-dernière adresse.',
          'Ces cartons-là sont les premiers à examiner. Ouvrez-les un par un sur un drap clair, près d’une fenêtre. Ce que vous n’avez pas utilisé depuis deux mutations peut sans doute vous quitter. Pour les lits, tenez **un carnet de route** : date d’arrivée, état constaté, lieu du dernier contrôle. Trois lignes par adresse suffisent, et elles vous diront dans deux ans d’où vient un problème. Lors du chargement, la literie voyage dans des housses fermées, jamais posée nue contre celle d’une autre famille.',
          'Si le départ approche et qu’une trace apparaît, n’emportez pas l’affaire avec vous. Deux passages espacés de dix à quinze jours demandent un peu d’avance : appelez-nous dès l’annonce de la mutation, même pour un simple doute. L’attestation datée accompagne ensuite l’état des lieux de sortie. À l’arrivée, l’inspection se fait avant de monter les lits, pendant que les enfants explorent le jardin. Quand on déplace sa vie entière, il est agréable de laisser au moins une chose derrière soi.',
        ],
      },
      {
        t: 'Bergères, lits de repos et fauteuils chinés',
        paras: [
          'Une ville de château aime les meubles qui ont une histoire. On trouve une méridienne dans une vente, un fauteuil dans une boutique, un lit de repos chez un voisin qui part. Le bois se lit facilement. **Le siège garni, non** : sous le tissu, il y a du crin, des sangles, une toile, et un volume sombre que personne n’a ouvert depuis le dernier tapissier.',
          'Avant l’achat, retournez le siège. La toile de fond doit être entière ; une déchirure bordée de points bruns met fin à la visite. Passez une carte rigide dans la jonction entre l’assise et le dossier, puis regardez ce qu’elle ramène. Demandez dans quelle pièce il se trouvait. Un fauteuil de salon de musique inquiète moins qu’un fauteuil de chambre. Si le vendeur a fait refaire la garniture, une facture vaut mieux qu’un souvenir.',
          'Une fois la pièce chez vous, donnez-lui un purgatoire : l’entrée, la cuisine, une pièce où personne ne dort. Observez-la quelques semaines, posée sur un tissu clair. Si une trace apparaît, ne la sortez pas sur le trottoir. Un siège ancien se traite par le froid, sans mouiller le tissu ni la garniture, et garde sa valeur. Pour les autres assises de la maison, notre article sur le [canapé et les punaises](/blog/punaises-de-lit-canape) détaille les endroits à ouvrir, du mécanisme aux accoudoirs.',
        ],
      },
      {
        t: 'Le pied-à-terre que l’on ouvre au printemps',
        paras: [
          'L’Insee compte 686 résidences secondaires ou logements occasionnels à Fontainebleau, plus du double de 2012. Un studio pour les week-ends d’escalade, l’appartement d’une grand-mère gardé par la famille, une petite maison près de la lisière. Ces adresses ont un point commun : on y dort peu, à plusieurs, et chacun apporte son sac. Le lit y connaît des **hôtes successifs et des silences prolongés**.',
          'Le silence ne nettoie rien. Une punaise adulte peut rester plusieurs mois sans se nourrir, et la première nuit d’avril lui servira de réveil. Avant de vous coucher à la réouverture, faites le tour des matelas, puis seulement des volets. Un œuf éclos en mars n’a pas laissé de trace sur un drap plié dans l’armoire ; cherchez donc sur le sommier, les lattes, le bas des murs. Prévoyez une parure propre dans la voiture, au cas où.',
          'Entre amis ou cousins qui partagent le lieu, un tableau près de la porte règle la question. On y écrit les dates du séjour, le lit occupé, et la mention « rien vu » ou « à vérifier ». Le matériel de grimpe reste dans l’entrée, les sacs de couchage ne se rangent pas sous les lits. Si quelqu’un note un doute, on suspend les séjours suivants et l’on nous envoie une image. Une clé laissée à un voisin de confiance permet de traiter sans attendre le prochain week-end, avec un second passage organisé de la même façon.',
        ],
      },
      {
        t: 'Un ménage sur deux ne compte qu’une personne : trouver son binôme',
        paras: [
          'À Fontainebleau, 4 121 ménages se composent d’une seule personne, soit 51,5 % du total. Étudiante sous les toits, veuf au deuxième étage, cadre qui rejoint sa famille le vendredi : la solitude a plusieurs visages. Face à un insecte discret, elle a toujours la même conséquence. On hésite, on relit des forums à minuit, on laisse passer trois semaines.',
          'Choisissez **un binôme de confiance**, un voisin, une collègue, une sœur au téléphone. Le contrat est simple : le premier qui doute envoie une photo à l’autre, qui répond sans se moquer. À deux, on soulève mieux un matelas et l’on dramatise moins. Vous pouvez même vous croiser une fois par trimestre pour contrôler vos lits respectifs, puis dîner. C’est un rituel étrange, qui prend un quart d’heure et rend grand service.',
          'Pour les plus âgés, le binôme peut être un petit-enfant ou l’aide qui passe chaque matin. La commune compte 1 456 habitants de 80 ans ou plus, et leurs piqûres se confondent facilement avec une peau sèche ou un traitement mal supporté. Le drap, lui, ne se trompe pas. Si vous y lisez une série de points bruns, prévenez-nous par téléphone. Nous parlons lentement, nous répétons, et nous convenons d’un horaire où le binôme sera présent. L’article [où se cachent les punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit) peut servir de support à cette première recherche à deux.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Fontainebleau : du premier doute à la garantie, un traitement des punaises de lit pas à pas',
    intro: 'Exemple type : un deux-pièces meublé dans un immeuble ancien, loué pour l’année à une étudiante étrangère, avec un canapé-lit et un parquet du siècle dernier.',
    etapes: [
      { t: 'Une question en anglais', x: 'Elle envoie une photo et trois mots. L’image suffit : c’est une punaise adulte. Nous lui répondons simplement et l’invitons à prévenir son propriétaire.' },
      { t: 'Un accord à distance', x: 'Le propriétaire vit ailleurs. Il reçoit le devis gratuit, avec le détail du canapé, du lit et du parquet, et donne son accord par retour de message.' },
      { t: 'Une valise de linge', x: 'Tout ce qui se lave passe à 60 °C, puis reste en sacs. Les livres de cours ne bougent pas, le canapé-lit est laissé ouvert.' },
      { t: 'Un matin d’intervention', x: 'Le technicien retrouve le foyer dans la charnière du canapé. Neige carbonique, vapeur sur les lames et les plinthes, puis contrôle du palier avec le voisin.' },
      { t: 'Une révision, un second passage', x: 'Dix à quinze jours s’écoulent, le temps d’un examen. Le technicien revient, vérifie les mêmes points et traite les éclosions tardives, sans facture nouvelle.' },
      { t: 'Une clé rendue en juin', x: 'L’attestation figure au dossier de sortie. Les pièces traitées demeurent garanties un an, ce qui profite aussi au locataire suivant.' },
    ],
  },
  choisir: {
    titre: 'Choisir son exterminateur de punaises de lit à Fontainebleau : six exigences légitimes',
    intro: 'Que l’on gère un hôtel ou que l’on occupe une mansarde, on a droit aux mêmes égards. Voici ce que vous pouvez exiger, sans élever la voix.',
    criteres: [
      { t: 'De la discrétion', x: 'Un véhicule discret est possible sur demande, un horaire calme également. Un client d’hôtel ou un voisin n’a pas à deviner le motif de la visite.' },
      { t: 'De la clarté sur le prix', x: 'À partir de **290 € TTC** pour un studio ou un T1. Pour un grand appartement ou plusieurs chambres, un devis gratuit précède toujours le déplacement.' },
      { t: 'Du respect pour l’ancien', x: 'Boiserie, parquet, siège garni : demandez comment chacun sera traité. Une société de désinsectisation habituée à ces intérieurs répond sans chercher ses mots.' },
      { t: 'De la suite dans les idées', x: 'La seconde visite, dix à quinze jours plus tard, est comprise. Elle se réserve en même temps que la première, pas « si besoin ».' },
      { t: 'De la qualification', x: 'Le **Certibiocide** du technicien encadre l’emploi des insecticides professionnels. Il se montre à la réception comme sur le palier.' },
      { t: 'De l’écrit', x: 'Devis, attestation datée, garantie d’un an : trois documents à classer, que vous soyez hôtelier, bailleur, locataire ou propriétaire.' },
    ],
  },
  faq: [
    { q: 'Peut-on attraper des punaises de lit en forêt de Fontainebleau ?', a: 'Non, la punaise de lit ne vit pas dans les sous-bois ni sur les rochers. Elle a besoin d’un dormeur à proximité, dans un logement ou un hébergement. Le risque vient plutôt de la nuit passée sur place, dans un gîte ou une chambre partagée. Au retour, contrôlez le sac de couchage et lavez le textile à 60 °C.' },
    { q: 'Comment signaler des punaises de lit à mon propriétaire qui vit à l’étranger ?', a: 'Envoyez-lui un message écrit avec des photos datées, et conservez-le. Joignez notre devis dès que vous l’avez : il pourra donner son accord à distance. S’il a confié la gestion à quelqu’un, prévenez aussi cette personne. En l’absence de réponse, le 0806 706 806 vous informe sur vos droits de locataire.' },
    { q: 'Un hôtel doit-il fermer un étage pour une seule chambre touchée ?', a: 'Non, pas d’emblée. On bloque la chambre concernée et l’on inspecte celles qui la touchent, sur les côtés, au-dessus et au-dessous. Si elles sont indemnes, elles peuvent accueillir des clients. Le traitement par le froid ne laisse pas d’odeur. Une seconde visite confirme le résultat, et une attestation datée est remise à l’établissement.' },
    { q: 'La cire et l’encaustique protègent-elles un parquet des punaises ?', a: 'Non, elles nourrissent le bois sans gêner l’insecte, qui se loge entre les lames ou sous la plinthe. Évitez même de cirer juste avant notre visite, pour que les traces restent lisibles. Un aspirateur passé dans les joints aide à mieux voir. En présence d’indices, la vapeur sèche atteint ces fentes sans détremper le parquet.' },
    { q: 'Peut-on revendre un matelas d’étudiant en fin d’année ?', a: 'Oui, à condition de l’avoir examiné et d’être franc avec l’acheteur. Montrez-lui les deux faces, les coutures et les angles, à la lumière. Si le logement a connu des punaises, attendez la fin du second passage et fournissez l’attestation. Un matelas douteux ne se cède pas, même gratuitement : il se traite ou il s’emballe avant d’être jeté.' },
    { q: 'Une piqûre après une balade vient-elle d’une punaise de lit ?', a: 'Pas nécessairement. Moustiques, araignées et autres insectes piquent aussi, surtout en été. Observez le moment : une marque découverte au réveil, plusieurs jours de suite, oriente vers le lit. Une marque apparue pendant la promenade, non. Inspectez les coutures du matelas, et consultez un médecin ou un pharmacien si la réaction vous inquiète.' },
  ],
}
export default plus
