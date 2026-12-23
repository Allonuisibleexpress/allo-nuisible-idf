import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95607',
  signes: {
    titre: 'Punaises de lit à Taverny : le relevé d’indices, chambre après chambre',
    intro: 'Dans une grande maison, le risque est de chercher partout et de ne rien voir. Prenez les photos dans l’ordre, choisissez la pièce où quelqu’un se gratte, et n’en sortez pas avant d’avoir fini.',
    items: [
      'Large comme une lentille verte, brune, avec six pattes bien visibles à la loupe. Dans un pavillon de lotissement, elle reste toute proche du dormeur : regardez derrière le **cosy** ou l’étagère fixée au-dessus du lit.',
      'La plus petite dépasse à peine le millimètre et demi. Éclairez le galon du sommier par le côté, en rasant le tissu : c’est l’ombre qui la trahit, plus que sa couleur.',
      'Des perles blanches déposées une à une, dans un creux sec. Sur un lit en pin, examinez les nœuds du bois et l’intérieur des têtes de vis cruciformes.',
      'Elles ressemblent à des coups de feutre fin. Dans une chambre **lambrissée**, suivez la rainure entre deux lames, à la hauteur de l’oreiller, sur un mètre de chaque côté.',
      'Une rangée rouge sur le mollet ou la nuque ne désigne personne. À la **lisière de la forêt**, un aoûtat ou un moustique produit des marques voisines : le lit doit confirmer.',
      'Ici, plusieurs générations vivent ensemble. Si vous tombez sur une telle scène dans la chambre d’amis, refermez la porte et ne ramenez aucun coussin vers le salon.',
    ],
  },
  chiffres: {
    titre: 'Taverny à la loupe : maisons, chambres et punaises de lit en neuf données',
    intro: 'Grandes surfaces, propriétaires installés de longue date, quelques centaines de logements occupés par moments : la statistique tabernacienne raconte surtout une histoire de chambres vides et de placards profonds.',
    lignes: [
      { i: 'Cinq pièces ou davantage', v: '3 421 logements, soit 31,5 %', x: 'La taille la plus répandue de la commune. Une maison pareille compte parfois plus de lits que d’habitants, et ce sont les lits inutilisés que l’on oublie.' },
      { i: 'Propriétaires', v: '6 841 ménages, soit 63,1 %', x: 'Pas de bailleur à convaincre : la décision et la date vous appartiennent. Le coût aussi, d’où l’intérêt d’agir tôt.' },
      { i: 'Construits de 1971 à 1990', v: '4 511, soit 41,8 %', x: 'La grande époque des lambris, des placards à portes pliantes et des moquettes collées, trois décors qui offrent des fentes régulières.' },
      { i: 'Maisons', v: '5 261, soit 44,7 %', x: 'Aucun palier, mais un escalier : l’insecte change d’étage dans une corbeille de linge bien plus vite qu’à pied.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '250, contre 58 en 2012', x: 'On y dort par périodes. Une chambre fermée un trimestre peut encore abriter des adultes à jeun.' },
      { i: 'Logements vacants', v: '666', x: 'Avant d’y poser un lit, demandez depuis quand personne n’y a dormi et inspectez les plinthes des chambres.' },
      { i: 'Habitants de 15 à 24 ans', v: '3 694, soit 13,4 %', x: 'Ils étaient 3 105 en 2017. Études ailleurs, retour le vendredi : le sac de linge fait le trajet deux fois par semaine.' },
      { i: 'Occupants installés depuis dix ans ou plus', v: '5 769 ménages, soit 53,2 %', x: 'Plus de la moitié. Dans ces foyers, la literie change moins vite que les enfants ne grandissent.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 établissements, 169 chambres', x: 'Un trois étoiles et un quatre étoiles : des lits capitonnés, dont les panneaux doivent pouvoir se déposer.' },
    ],
    note: 'Insee, recensement de 2023 ; capacité hôtelière au 1er janvier 2026. Il s’agit de données sur le logement : elles éclairent les situations à risque, sans compter les logements infestés. Pour connaître l’ampleur nationale, reportez-vous au [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Taverny : une réponse par type de maison ou d’appartement',
    intro: 'De la rue qui monte vers les bois à la résidence proche de Vaucelles, les points de contrôle se déplacent. Ce tableau vous aide à préparer la visite et à comprendre notre choix de méthode.',
    lignes: [
      { l: 'Pavillon de lotissement, cinq pièces', risque: 'Lambris, placards à portes pliantes, moquette de l’étage', methode: '**Vapeur sèche** dans les lames, froid sur les couchages', preparer: 'Vider le sol des placards des chambres, laisser les étagères hautes' },
      { l: 'Maison du vieux bourg', risque: 'Escalier de bois, planchers irréguliers, alcôves', methode: 'Vapeur lente, inspection sous chaque tapis', preparer: 'Rouler les tapis vers l’intérieur, les laisser dans leur pièce' },
      { l: 'Demeure bourgeoise en lisière', risque: 'Anciennes chambres de service, tentures, lits hérités', methode: '**Cryogénie** sur les tissus et le bois sculpté', preparer: 'Lister les chambres où quelqu’un a dormi cette année' },
      { l: 'Appartement en petite copropriété à Vaucelles', risque: 'Mur du voisin, coffre de lit, canapé', methode: 'Protocole **mixte** quand plusieurs pièces sont atteintes', preparer: 'Informer le syndic, libérer l’accès aux prises' },
      { l: 'Studio indépendant dans un sous-sol ou un garage', risque: 'Clic-clac, cloison légère, cartons entreposés', methode: 'Froid sur le couchage, vapeur au pied des cloisons', preparer: 'Séparer ce qui est stocké de ce qui sert au quotidien' },
      { l: 'Logement occupé quelques semaines par an', risque: 'Literie restée en place, couvertures pliées', methode: 'Inspection complète, puis froid ou vapeur selon les traces', preparer: 'Ne rien secouer à l’ouverture, garder les couvertures sur le lit' },
    ],
    fin: 'Pour une maison, le nombre de chambres occupées compte plus que la surface totale. Donnez-le-nous avec une photo, vous recevrez un devis gratuit. La page [tarifs punaises de lit](/tarifs/punaises-de-lit) détaille la logique du prix.',
  },
  guide: {
    titre: 'Vivre en maison à Taverny et garder les punaises de lit dehors',
    intro: 'Escaliers, chambres libres, grands enfants de passage et sacs de sport dans l’entrée : une ville de familles a ses propres habitudes, donc ses propres points de vigilance.',
    blocs: [
      { t: 'La canicule, le sous-sol et la migration des dormeurs', paras: [
        'Juillet, trente degrés sous les combles. La famille descend : un matelas au salon, un autre au sous-sol, le petit dernier dans le bureau. En septembre, chacun remonte. Personne n’a pensé à une punaise, et pourtant ces allers-retours sont le plus sûr moyen de lui faire visiter toute la maison.',
        'La chaleur joue aussi sur le rythme de l’insecte. Entre 21 et 27 °C, un mois environ suffit pour qu’un œuf donne un adulte. Une petite colonie passée inaperçue en juin peut donc être bien installée à la rentrée. Si l’été vous oblige à changer d’étage, **déplacez les personnes, pas les matelas**. Un couchage d’appoint réservé au rez-de-chaussée, inspecté avant et après la saison, évite de traîner un sommier dans l’escalier.',
        'À la rentrée, faites le tour des chambres dans l’ordre inverse de la descente. Regardez en premier le lit resté vide au dernier étage. Un drap propre qui porte un point noir alors que personne n’y a dormi raconte une présence ancienne. Notez la date, laissez la literie en place et envoyez-nous l’image. L’article sur le [cycle de vie de la punaise](/blog/cycle-de-vie-punaise-de-lit) vous dira ce qui a pu se passer pendant ces semaines.',
      ] },
      { t: 'Le linge du vendredi soir : un étudiant et ses deux adresses', paras: [
        'Le train de Paris arrive, le sac tombe dans l’entrée, la machine tourne avant le dîner. Dans une commune où les 15 à 24 ans sont **3 694**, la scène est familière. L’étudiant dort la semaine dans une chambre meublée ou une colocation dont il ne choisit ni le lit, ni le précédent occupant.',
        'Tout se joue dans les dix mètres entre la porte et la buanderie. Un sac posé sur la couette d’un frère, ouvert, retourné, puis abandonné jusqu’au dimanche : voilà le trajet à supprimer. Remplacez-le par un circuit direct. Le linge sale voyage dans un sac fermé, il entre dans le tambour sans être trié au sol, et le sac vide suit le même lavage. La température utile est de 60 °C.',
        'Apprenez-lui aussi à examiner sa chambre là-bas. Une photo du sommier le jour de l’entrée dans les lieux, une autre un mois après. Si des traces apparaissent, qu’il prévienne son propriétaire par écrit et **suspende les allers-retours de couette**. Ce n’est pas le moment de rentrer dormir à Taverny « en attendant que ça passe ». Le linge peut revenir, à condition d’être enfermé ; l’oreiller et la peluche restent sur place jusqu’au traitement.',
      ] },
      { t: 'Bûches, lambris et feuilles mortes : trier les insectes de la lisière', paras: [
        'La forêt de Montmorency couvre le nord de la commune, et les maisons proches des arbres voient défiler toutes sortes de bêtes à l’automne. Certaines rentrent avec les bûches, d’autres cherchent la tiédeur d’un volet. Une punaise verte ou brune en forme de bouclier, capable de voler, n’a rien à voir avec votre matelas.',
        'La punaise de lit n’a pas d’ailes utilisables, elle ne vient pas du jardin et ne se pose pas sur une vitre. Elle se tient là où l’on dort. **L’endroit de la découverte en dit donc presque aussi long que l’insecte.** Sur un rideau de salon en octobre, pensez au dehors. Dans la couture d’un matelas en février, pensez au lit. Entre les deux, photographiez : dessus, dessous, avec une pièce de monnaie pour l’échelle.',
        'Évitez le réflexe de la bombe. Une punaise des bois se met dehors avec un verre et une carte. Une punaise de lit, elle, demande une vraie recherche. Un produit vaporisé au hasard sur un lambris repousse les adultes derrière les lames, dans l’isolant, là où il devient pénible d’aller les chercher. Pour les différencier en trente secondes, notre article sur [les punaises des bois dans la maison](/blog/punaises-des-bois-maison) montre les silhouettes côte à côte.',
      ] },
      { t: 'Sacs de sport, tournois et nuits en gymnase', paras: [
        'Handball, judo, natation, football : le week-end, les coffres se remplissent de sacs humides. Un entraînement d’une heure n’expose à peu près à rien. La question se pose après un tournoi lointain, quand l’équipe a dormi à l’hôtel, en internat ou sur des tapis alignés dans une salle.',
        'Pendant ces nuits, les affaires se mélangent. Un duvet touche l’autre, les chaussettes changent de propriétaire, le sac sert d’oreiller. Demandez à votre enfant de garder ses vêtements dans une poche plastique fermée et de poser son sac loin des couchages. Au retour, videz tout **dans la baignoire ou sur la terrasse**, retournez les poches, secouez la doublure. Le tatami de la chambre n’est pas le bon endroit.',
        'Si un autre parent signale des piqûres dans les jours qui suivent, transmettez l’information au club. Un message au groupe suffit : date du séjour, lieu, conseil de laver à chaud. Inutile de citer un prénom. Le duvet, trop volumineux pour certains tambours, tient parfois dans un grand congélateur ; à −20 °C, comptez au moins 72 heures. Pour le reste, une fouille du sommier chaque dimanche pendant un mois lèvera l’incertitude.',
      ] },
      { t: 'Lotissements d’il y a quarante ans : derrière les portes pliantes', paras: [
        'Plus de quatre résidences principales sur dix datent ici de 1971 à 1990. On y trouve un plan familier : un séjour en bas, trois ou quatre chambres en haut, un long placard mural dans chacune. Ce placard a un sol, souvenir de la moquette d’origine, et un rail métallique que l’on aspire rarement.',
        'Ouvrez-le entièrement. Retirez les chaussures, soulevez le bord de la moquette dans l’angle et passez la lampe le long du rail. Si la tête du lit s’appuie contre la porte, l’insecte n’a que quelques centimètres à parcourir. Une chambre d’enfant dont le placard contient aussi les valises de toute la famille cumule deux facteurs : un dormeur et des bagages.',
        'Le lambris demande un autre geste. Glissez une carte rigide dans la rainure, de haut en bas, sur la largeur du lit. Les peaux vides descendent avec la poussière. **N’arrachez pas les lames** : la dépose disperse ce qu’elles abritent, et la vapeur passe très bien par les joints. Une fois le traitement des punaises de lit terminé et la surveillance achevée, vous serez libre de moderniser la chambre. D’autres recoins à inspecter figurent dans [où se cachent les punaises de lit](/blog/ou-se-cachent-les-punaises-de-lit).',
      ] },
      { t: 'Acheter une maison habitée depuis trente ans', paras: [
        'Les propriétaires tabernaciens restent **17,8 ans** en moyenne. Quand la maison change de mains, elle a donc connu une longue histoire, et vous la découvrez en deux visites d’une demi-heure. Le vendeur parle de la chaudière et du toit. Posez aussi la question des insectes, simplement, comme vous demanderiez l’âge des volets. La réponse vous renseignera autant par son contenu que par la vitesse à laquelle elle arrive.',
        'Vous n’avez pas à soulever le matelas d’autrui. Vous pouvez en revanche regarder les murs autour des lits, le bas des plinthes, le papier peint près des prises. Un semis de points sombres à hauteur d’oreiller justifie une question. Si le vendeur laisse des meubles, demandez à les voir démontés ou refusez ceux des chambres. Le buffet du séjour ne présente pas le même risque qu’un lit à sommier cousu.',
        'Le meilleur moment se situe entre la remise des clés et l’arrivée du camion. La maison est vide, les murs parlent. Profitez-en pour un tour complet à la lampe, étage par étage. En cas de doute, un **traitement des punaises de lit** réalisé avant l’emménagement se fait sans meubles à contourner ni enfants à recoucher. Une recherche canine, sur devis, peut aussi départager un vieux stigmate d’une présence active.',
      ] },
      { t: 'Une adresse où l’on ne dort que de temps en temps', paras: [
        'L’Insee compte **250** résidences secondaires ou logements occasionnels à Taverny, contre 58 en 2012. Derrière ce terme, on trouve un pied-à-terre professionnel, la maison d’un parent parti vivre ailleurs, un appartement gardé pour les enfants. La vie s’y arrête puis reprend, et l’on revient dans des draps mis en septembre.',
        'Le vide n’assainit rien. Une punaise adulte endure plusieurs mois sans repas, immobile dans une couture. À votre retour, votre souffle suffit à la remettre en route. Quand vous rouvrez la maison, commencez donc par la chambre, avant même les volets du salon : on découvre le lit, on regarde les angles, on change le linge, et l’on range la valise ailleurs que sous le sommier.',
        'En partant, laissez le matelas nu, sous une housse claire, et les couvertures dans une caisse fermée. Tout ce qui est blanc et dégagé se contrôle vite. Demandez au voisin qui relève le courrier de ne pas prêter le lit à un ami de passage, ou au moins de vous le dire. **Un logement sans occupant peut avoir des visiteurs** dont personne ne vous parle, et c’est par eux que l’histoire commence.',
      ] },
      { t: 'Quand les parents prennent la chambre du bas', paras: [
        'Les genoux fatiguent, l’escalier devient haut. À Taverny, 3 026 habitants ont entre 65 et 79 ans et 1 356 en ont 80 ou plus. Bien des familles connaissent ce déménagement intérieur : le bureau du rez-de-chaussée reçoit un lit, le grand lit conjugal reste à l’étage, avec ses habitudes et ses secrets.',
        'Profitez de cette étape pour contrôler les deux couchages. Le lit du bas arrive parfois d’une vente en ligne ou d’un cousin ; celui du haut n’a peut-être pas bougé depuis l’achat. Installez le nouveau à vingt centimètres du mur, avec une lampe de chevet qui éclaire bien le drap. Une vue qui baisse a besoin de **draps clairs et unis**, faciles à lire.',
        'Si un traitement des punaises de lit est décidé, nous portons ce qui est lourd autour du lit et nous parlons à la personne, pas seulement à ses enfants. Elle sait où elle s’est grattée et depuis quand. Prévoyez un fauteuil dans une autre pièce, un proche au téléphone, et laissez de côté le grand tri des armoires. Il attendra. Entre les deux séances, un voisin ou une aide à domicile peut jeter un œil au drap le matin et vous envoyer une photo : c’est une surveillance légère, et elle évite à la personne de s’inquiéter seule devant une tache de café.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Taverny : six dates à retenir pour une maison familiale type',
    intro: 'Imaginons un pavillon de cinq pièces, deux parents, trois enfants dont l’aîné étudie à Paris. La mère découvre une peau vide sous le lit de la chambre d’amis, un lundi.',
    etapes: [
      { t: 'Lundi : fermer la porte', x: 'La chambre d’amis est condamnée, rien n’en sort. Une photo de la peau vide part sur WhatsApp, une autre de la pièce entière.' },
      { t: 'Le même soir : répondre au questionnaire', x: 'Qui a dormi là, à quelle date, qui se gratte ? Le retour de l’aîné, trois semaines plus tôt, oriente la recherche. Le prix est établi par écrit, sans frais.' },
      { t: 'Avant la visite : vérifier les autres lits', x: 'Quatre sommiers, quatre photos. Celles qui montrent un point noir nous sont transmises, pour ajuster le périmètre et non pour s’alarmer.' },
      { t: 'Premier passage : du haut vers le bas', x: 'Le technicien inspecte l’étage, puis le canapé du séjour. Il traite les pièces où des traces existent et explique pourquoi il laisse les autres.' },
      { t: 'La pause : observer sans déménager', x: 'Dix à quinze jours durant lesquels l’aîné garde sa literie à Paris et les plus jeunes leurs chambres. Une lampe et un carnet restent sur le palier.' },
      { t: 'Second passage : fermer le dossier', x: 'Les mêmes lits, les mêmes joints, les larves en moins. Vous signez, vous recevez l’attestation, et l’année de garantie débute.' },
    ],
  },
  choisir: {
    titre: 'Quel professionnel appeler contre les punaises de lit à Taverny ? Nos six conseils de propriétaires à propriétaires',
    intro: 'Quand on possède sa maison, on paie soi-même et l’on veut comprendre. Voici de quoi comparer deux offres ligne à ligne, y compris la nôtre.',
    criteres: [
      { t: 'Le périmètre', x: 'Quelles chambres sont traitées, lesquelles sont seulement inspectées ? Une offre pour « la maison » sans plus de détail mérite une question.' },
      { t: 'Le tarif et sa base', x: 'Pour un studio ou un T1, nous annonçons **dès 290 € TTC**. Une maison se chiffre sur devis gratuit, avec un prix connu avant notre venue.' },
      { t: 'La seconde visite', x: 'Elle doit figurer sur le papier, avec son délai de 10 à 15 jours. Chez nous elle fait partie du forfait : deux passages compris.' },
      { t: 'La justification du produit', x: 'Une société de désinsectisation doit dire pourquoi elle emploie, ou non, un insecticide. Un exterminateur certifié Certibiocide sait aussi s’en passer.' },
      { t: 'La disponibilité', x: 'En cas d’**urgence** un dimanche, la majoration ne devrait pas être une surprise. Nous n’en appliquons aucune, sept jours sur sept.' },
      { t: 'L’après', x: 'Un an de garantie, une attestation à classer avec les factures de la maison, un numéro qui répond : 07 68 07 72 19. C’est ce qui reste quand le camion est parti.' },
    ],
  },
  faq: [
    { q: 'Peut-on traiter une seule chambre dans une grande maison ?', a: 'Oui, si l’inspection montre que les autres sont saines. Nous contrôlons tous les couchages, puis nous limitons le traitement des punaises de lit aux pièces où des traces existent. C’est plus rapide et moins contraignant pour la famille. Les chambres épargnées restent sous surveillance jusqu’au second passage, avec un regard hebdomadaire sur le sommier.' },
    { q: 'La chaleur de l’été suffit-elle à éliminer les punaises sous les combles ?', a: 'Non. Une chambre à trente degrés accélère plutôt leur développement, et l’insecte se réfugie dans les parties les moins chaudes. Pour laver le linge, visez 60 °C. Pour le bois et les plinthes, il faut une chaleur appliquée au contact, comme la vapeur sèche professionnelle, et non l’air tiède d’un grenier.' },
    { q: 'Mon enfant revient d’un tournoi avec des boutons : que vérifier en premier ?', a: 'Son sac et son duvet, avant son lit. Ouvrez-les sur un sol lisse, cherchez des points noirs dans les coutures, puis lavez à 60 °C ce qui peut l’être. Regardez ensuite le matelas. Si rien n’apparaît, poursuivez la surveillance pendant quatre semaines ; demandez aussi aux autres parents si leurs enfants ont été piqués.' },
    { q: 'Le lambris d’une chambre doit-il être retiré ?', a: 'En règle générale, non. La [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) pénètre dans les rainures, et l’on évite de disperser les insectes en démontant les lames. Laissez aussi en place les baguettes d’angle. Si vous avez un projet de rénovation, attendez la fin du suivi : vous travaillerez dans une pièce contrôlée, sans transporter de lattes suspectes à travers la maison.' },
    { q: 'Le vendeur d’une maison doit-il me signaler des punaises de lit ?', a: 'S’il connaît le problème, il a tout intérêt à vous en parler, car le taire peut donner lieu à un litige. Posez la question par écrit avant la signature et conservez la réponse. Un notaire vous renseignera sur vos droits. Côté pratique, inspectez les chambres vides dès la remise des clés, avant l’arrivée de vos lits.' },
    { q: 'Les punaises peuvent-elles s’installer dans un sac de couchage ?', a: 'Oui, dans les coutures, la capuche et la poche de rangement. Un duvet roulé et stocké plusieurs mois sans contrôle peut transporter des œufs. Déroulez-le en pleine lumière, inspectez la fermeture à glissière et respectez l’étiquette de lavage. S’il craint la chaleur, enfermez-le 72 heures au moins à −20 °C.' },
  ],
}
export default plus
