import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '91228',
  signes: {
    titre: 'Six traces de punaises de lit à savoir lire dans un logement d’Évry-Courcouronnes',
    intro: 'Un lit superposé aux Épinettes, un clic-clac d’étudiant, une chambre de pavillon à Courcouronnes : les cachettes changent, les traces restent les mêmes. Commencez par la tête du lit, volets fermés, avec une lumière rasante.',
    items: [
      'Brune, plate, longue de 5 à 7 mm, elle s’aligne dans le rebord cousu du matelas. Dans une chambre meublée d’étudiant, regardez aussi sous la planche qui porte le couchage.',
      'Couleur paille, puis rouge sombre après le repas. Les larves restent près du dormeur : la vis creuse d’un lit en kit leur suffit comme abri.',
      'Un millimètre, blanc nacré, collé au support. Sur un lit superposé, inspectez l’envers des lattes du haut, celui que voit l’enfant couché en dessous.',
      'On dirait des piqûres de feutre noir. Aux **Pyramides** comme ailleurs, elles se groupent à la jonction du mur et de la plinthe, côté oreiller.',
      'Trois ou quatre boutons en file sur l’avant-bras découvert orientent le regard vers le lit. Sans autre trace, ils n’autorisent aucune conclusion.',
      'Adultes, mues et taches serrés dans le même angle : la colonie a pris ses habitudes. Refermez le drap, photographiez, et laissez chaque meuble où il se trouve.',
    ],
  },
  chiffres: {
    titre: 'Une ville jeune, louée, bâtie d’un trait : les chiffres d’Évry-Courcouronnes utiles contre les punaises de lit',
    intro: 'Près de six logements sur dix sont sortis de terre en vingt ans. Peu de communes ont un parc aussi homogène, et cela se lit dans les données de l’Insee : mêmes immeubles, mêmes gaines, mais des occupants qui se renouvellent à des rythmes très différents.',
    lignes: [
      { i: 'Logements achevés de 1971 à 1990', v: '15 836, soit 59,1 %', x: 'La signature de la ville nouvelle : des étages superposés à l’identique, où la chambre du dessous a la même tête de lit au même endroit.' },
      { i: 'Logements achevés avant 1919', v: '202, soit 0,8 %', x: 'Le vieux village pèse peu dans le total, mais ses planchers demandent une recherche bien plus lente.' },
      { i: 'Locataires', v: '16 374, soit 60,5 %', x: 'Pour ces foyers, la première démarche est un courrier au bailleur, avant toute dépense.' },
      { i: 'Durée moyenne d’occupation des locataires', v: '9,8 ans', x: 'Une moyenne trompeuse : elle mélange la famille installée depuis l’enfance des aînés et l’étudiant qui repart au printemps.' },
      { i: 'Logements d’une pièce en 2012', v: '2 696', x: 'Le point de départ, à garder en tête pour lire la ligne suivante.' },
      { i: 'Logements d’une pièce en 2023', v: '3 768, soit 13,9 %', x: 'Plus d’un millier de studios occupés en supplément : dans chacun, on dort, on mange et on range son linge à deux mètres du même lit.' },
      { i: 'Habitants de 15 à 24 ans', v: '10 809, soit 16,2 %', x: 'L’âge des colocations, des stages et des matelas prêtés, trois occasions de transporter un insecte sans le savoir.' },
      { i: 'Couples avec enfants', v: '7 312, soit 26,6 % des ménages', x: 'Des chambres partagées, des lits gigognes et des doudous : le tri du linge y prend plus de temps que le traitement.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 322 places', x: 'Des séjours de quelques nuits ou de quelques mois, avec une valise ouverte au pied du lit dans les deux cas.' },
    ],
    note: 'Ces valeurs proviennent du recensement de 2023, et du relevé des hébergements au 1er janvier 2026. Elles disent comment on habite la ville, pas combien de foyers y ont des punaises. Le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) réunit les données nationales.',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Évry-Courcouronnes : six logements, six façons de travailler',
    intro: 'Un même appareil ne règle pas tout. Voici ce que nous regardons en premier selon l’adresse, et ce que vous pouvez avancer avant notre venue.',
    lignes: [
      { l: 'Chambre ou studio près de l’université', risque: 'Couchage d’une place, étagère au-dessus de l’oreiller, sac de cours', methode: '**Neige carbonique** sur tout le couchage, vapeur au ras du sol', preparer: 'Avertir le gestionnaire, regrouper les livres loin du lit' },
      { l: 'Appartement en gradins aux Pyramides', risque: 'Chambres, coffre de volet, mur commun avec la cage', methode: 'Protocole **mixte** après contrôle des logements contigus', preparer: 'Relever les numéros de porte du palier et du dessous' },
      { l: 'Quatre-pièces familial au Parc-aux-Lièvres', risque: 'Lits superposés, tiroirs-lits, fauteuil du séjour', methode: 'Froid sur les lits d’enfants, **vapeur sèche** sur les cadres', preparer: 'Un sac de linge par enfant, étiqueté et fermé' },
      { l: 'Maison ancienne d’Évry-Village', risque: 'Escalier de bois, lames disjointes, plinthes repeintes', methode: 'Vapeur lente, jointure après jointure', preparer: 'Retirer les tapis d’escalier, dégager les paliers' },
      { l: 'Pavillon à Courcouronnes', risque: 'Chambre d’un grand enfant revenu, bureau avec convertible', methode: 'Inspection de toutes les pièces à dormir, traitement ciblé', preparer: 'Lister qui a dormi où pendant les derniers mois' },
      { l: 'Appartement loué pour une mission', risque: 'Valise, penderie, tête de lit fixée au mur', methode: 'Cryogénie entre deux occupants', preparer: 'Suspendre l’arrivée suivante, garder les dates de séjour' },
    ],
    fin: 'Deux situations se croisent chez vous, par exemple un étudiant qui rentre le week-end dans le pavillon familial ? Dites-le dès le premier message. Le [détail des prix](/tarifs/punaises-de-lit) explique ce qui entre dans le calcul.',
  },
  guide: {
    titre: 'De la chambre d’étudiant au pavillon : vivre à Évry-Courcouronnes sans héberger de punaises de lit',
    intro: 'Huit situations que la forme de cette ville rend courantes, avec à chaque fois un geste utile et une erreur à éviter.',
    blocs: [
      {
        t: 'Septembre et juin : les deux portes d’entrée de la chambre étudiante',
        paras: [
          'En septembre, on arrive avec une couette neuve et l’on regarde le bureau, la fenêtre, le réseau. Regardez d’abord le lit. Soulevez le matelas du côté du mur, éclairez les angles du sommier, passez une feuille blanche derrière la plinthe. Dix minutes suffisent dans une pièce si petite, et le constat figure ensuite sur l’état des lieux d’entrée, daté, avec une photo.',
          'Juin est plus traître. Les affaires quittent la chambre dans des sacs de sport, passent l’été chez les parents et ressortent dans une autre ville. Si vous avez eu des boutons au printemps, ne vous dites pas que le déménagement réglera la question. Il risque de **l’envoyer à l’adresse suivante**. Lavez à 60 °C ce qui le supporte avant de fermer le sac, et inspectez la valise vide, coutures comprises.',
          'Un mot enfin pour ceux qui se taisent par peur d’être tenus pour responsables. Une punaise n’indique ni saleté ni faute ; elle voyage avec les gens. Le gestionnaire a tout intérêt à l’apprendre pendant qu’une seule chambre est concernée. Écrivez-lui le matin même, sans attendre la fin des partiels, et joignez l’image d’un insecte ou d’un drap taché. Pour savoir quoi photographier, voyez [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        ],
      },
      {
        t: 'Immeuble en escalier : votre voisin n’est pas forcément celui du palier',
        paras: [
          'Dans une tour classique, on désigne facilement l’appartement du dessus. Aux Pyramides, les étages reculent et les terrasses se décalent. Votre chambre peut donc toucher le séjour d’un logement desservi par une autre porte. Pour trouver d’où vient une punaise de lit, il faut raisonner en murs communs, pas en numéros.',
          'Faites un petit croquis avant d’appeler. Placez votre lit, la salle de bains, la gaine, puis écrivez ce que vous entendez à travers chaque cloison : une télévision, une chasse d’eau, des pas. Ce relevé d’oreille, aussi modeste soit-il, révèle les contacts réels entre logements. Transmettez-le au gardien ou au syndic, qui dispose des plans et pourra corriger.',
          'Le trajet de l’insecte reste court. Il profite d’un tuyau de chauffage mal rebouché, d’un passage de câble, d’un jour sous une porte. Il ne traverse pas une terrasse en plein vent pour le plaisir. Inutile, donc, de condamner le balcon ou de jeter les plantes. Rebouchez plutôt **le tour des canalisations** une fois le traitement des punaises de lit terminé, pas avant : un trou fermé trop tôt peut retenir des insectes dans la paroi.',
        ],
      },
      {
        t: 'Trois enfants, deux chambres : organiser la nuit sans mélanger les lits',
        paras: [
          'Imaginons une famille où l’aîné dort en haut, le deuxième en bas, et le petit sur un tiroir que l’on tire chaque soir. Ce tiroir roule au ras du sol, frotte la plinthe, avale les chaussettes et ne se vide jamais. C’est lui qu’il faut retourner en premier. Les roulettes, les rainures des côtés et l’agrafage du fond méritent chacun un coup de lampe.',
          'Quand un seul enfant se plaint, les parents déplacent le plaignant. Le réflexe est tendre, mais il brouille tout : le lit déserté n’attire plus personne et les insectes cherchent la respiration la plus proche. Laissez chacun à sa place. Écartez les lits d’une main par rapport au mur, bordez les draps pour qu’ils ne traînent pas, et notez sur un calendrier **qui a été piqué et quand**.',
          'Pour les peluches, une règle tient mieux qu’une longue liste : une seule reste dans le lit, les autres attendent dans un sac fermé. Les petites passent au congélateur à −20 °C, au moins 72 heures, par fournées. Le reste peut patienter. Notre page sur [les vêtements et le linge](/blog/traiter-vetements-punaises-de-lit) précise quoi laver, quoi sécher et quoi laisser tranquille.',
        ],
      },
      {
        t: 'Allées piétonnes et meubles à roulettes : ce que l’on rapporte à pied',
        paras: [
          'Dans un quartier sans voitures, un meuble se transporte à bras. On croise un voisin qui se débarrasse d’un fauteuil, on le pousse sur cent mètres, il est au salon avant que l’on ait réfléchi. Accordez-vous une halte. En bas de l’immeuble, à la lumière, renversez-le et décousez un coin de la toile noire agrafée dessous. Une dizaine de centimètres suffisent pour voir l’intérieur.',
          'Ce que vous cherchez n’est pas l’insecte, qui se cache le jour, mais ce qu’il laisse : des peaux vides couleur de miel, des points sombres sur le bois brut, un œuf collé dans une agrafe. Le moindre doute règle l’affaire, le fauteuil repart. S’il est propre, un aspirateur dans chaque pli et une nuit à l’écart des chambres complètent le contrôle.',
          'Pensez également au sens inverse. Un matelas infesté que l’on descend pendant la nuit et que l’on adosse près d’un passage piéton trouvera preneur avant l’aube. Il aura semé des insectes dans l’escalier, puis chez quelqu’un d’autre. **Ne sortez rien sans avis** : une literie que l’on croit perdue peut être traitée dans la chambre. L’article [faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas) aide à trancher.',
        ],
      },
      {
        t: 'Une chambre pour trois semaines : mission, stage, formation',
        paras: [
          'Préfecture, hôpital, université : on vient à Évry-Courcouronnes pour travailler quelque temps, et l’on y dort dans des lits qui ne sont à personne. L’Insee y relève quatre hôtels, soit 489 chambres, en plus des 322 places de la résidence de tourisme. Un séjour long mérite un contrôle à l’arrivée, puis un second au bout d’une semaine, quand on a cessé d’y penser.',
          'Posez la valise sur une surface lisse, table ou carrelage, jamais sur le second lit. Gardez-la fermée entre deux usages et ne rangez pas de linge propre dans le dernier tiroir de la commode, celui que l’on oublie. Si une tache suspecte apparaît, demandez une autre chambre, **ni contiguë ni située juste au-dessus**, et faites consigner votre remarque par écrit.',
          'Pour l’exploitant, la réaction des premières heures vaut mieux qu’un geste commercial. Fermer la chambre, conserver la literie en l’état, prévenir l’équipe d’étage : ces trois décisions limitent l’affaire à une porte. Une société de désinsectisation intervient ensuite par le froid, qui n’imprègne pas les tissus. Le guide [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) décrit les deux côtés du comptoir.',
        ],
      },
      {
        t: 'Courcouronnes, côté pavillons : quand la maison se remplit de nouveau',
        paras: [
          'La commune compte 4 260 maisons, et leurs chambres n’ont pas toutes le même destin. L’une devient bureau, l’autre reçoit un petit-fils un mercredi sur deux, la troisième retrouve un grand enfant après une séparation ou la fin d’un bail. Il revient avec son lit, ses cartons et parfois sa table de chevet achetée d’occasion. Accueillez la personne tout de suite, et ses meubles un peu plus tard.',
          'Le garage peut servir de sas, à condition de ne pas devenir un entrepôt. Ouvrez les cartons un par un, montez le linge directement vers la machine, essuyez les montants du lit avec un chiffon clair. Une demi-journée de patience évite de contrôler, trois mois après, chaque chambre de l’étage.',
          'Si l’insecte est déjà là, cherchez l’origine sans accuser. La question utile n’est pas « qui l’a rapporté ? » mais « **quel lit a été touché le premier ?** ». Le plus ancien foyer présente des taches superposées, des mues de plusieurs tailles, parfois des œufs éclos. Les lits atteints plus tard n’ont que deux ou trois points. Cette différence nous dit où insister et quelles chambres simplement surveiller. Le [cycle de vie de la punaise](/blog/cycle-de-vie-punaise-de-lit) aide à comprendre ce décalage.',
        ],
      },
      {
        t: 'Colocation : trois loyers, une salle de bains et une décision à prendre ensemble',
        paras: [
          'Dans un appartement partagé, chacun ferme sa porte et suppose que le problème s’arrête derrière. Or le canapé est commun, les manteaux se chevauchent dans l’entrée et l’on se prête un plaid pour regarder un film. Quand une chambre est touchée, les autres doivent être contrôlées, même si personne ne s’y gratte. Certains dormeurs ne réagissent pas aux piqûres et l’apprennent par la tache, jamais par le bouton.',
          'Fixez une règle dès l’installation, en même temps que le tour de ménage : **toute trace suspecte se dit le soir même**, sans plaisanterie ni reproche. Un message collectif, une photo, puis une visite des chambres à deux, lampe en main. Le colocataire absent laisse ses clés ou confie le contrôle à un autre. Attendre son retour ferait perdre une semaine à tout le monde.',
          'Reste la question de l’argent, qui brouille plus d’amitiés que l’insecte. Dans une location, écrivez ensemble au propriétaire, une seule lettre signée par tous, avec les dates et les images. Précisez qui dort où et depuis quand le lit de chacun est arrivé. Cette dernière information n’est pas un procès : elle sert au technicien à remonter la piste, et rien de plus. Le jour venu, toutes les portes doivent être ouvertes, y compris celle du colocataire qui « n’a rien vu ».',
        ],
      },
      {
        t: 'Un appartement des années 1980 refait à neuf : les cachettes sous la peinture',
        paras: [
          'Sol stratifié posé sur l’ancien, plinthe en plastique clipsée, faux plafond pour les spots : une rénovation légère ajoute des doubles fonds. Elle rend la chambre plus agréable, et plus difficile à lire. Une punaise n’a besoin que de l’épaisseur d’une carte postale pour disparaître derrière un habillage.',
          'Avant d’entreprendre des travaux dans une pièce où l’on est piqué, traitez. Déposer un parquet ou une moquette infestée fait circuler les insectes avec les gravats, de la chambre au couloir et du couloir à l’ascenseur. Prévenez aussi l’artisan : il pose ses outils, sa veste, son sac, et les emporte le soir.',
          'Une fois le traitement des punaises de lit achevé, le chantier peut reprendre dans le bon ordre. Un **joint souple entre plinthe et sol**, des caches de prises bien serrés, un cadre de lit qui ne touche pas la cloison : ces finitions ne chassent rien à elles seules, mais elles réduisent les refuges et rendent toute nouvelle trace visible. Profitez-en pour choisir une peinture claire derrière la tête de lit ; un point noir s’y repère à deux mètres.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Évry-Courcouronnes : l’exemple type d’un quatre-pièces en location',
    intro: 'Imaginons un couple et ses trois enfants, au quatrième étage d’un immeuble de la ville nouvelle. Une chambre est touchée à coup sûr, une autre peut-être.',
    etapes: [
      { t: 'Le doute devient une image', x: 'La mère retourne le tiroir-lit et trouve deux mues. Elle les photographie avec une règle, puis nous les envoie sur WhatsApp au 07 68 07 72 19.' },
      { t: 'Deux courriers partent', x: 'Le devis gratuit arrive chez les parents, qui le joignent à leur lettre au bailleur. Le montant est écrit, les deux passages aussi.' },
      { t: 'La famille se prépare', x: 'Linge de lit à 60 °C, sacs fermés par enfant, dessous des lits dégagé. Les armoires restent pleines tant que nous n’avons rien vu dedans.' },
      { t: 'La première visite', x: 'Le technicien contrôle les deux chambres, le canapé et l’entrée. Il traite les lits par le froid, passe la vapeur sur les cadres et note chaque foyer.' },
      { t: 'La quinzaine d’observation', x: 'De 10 à 15 jours pour laisser éclore les œufs restants. Chacun garde son lit ; les parents regardent les draps au petit matin.' },
      { t: 'Le retour et la suite', x: 'Le second passage atteint les jeunes larves. Le bailleur reçoit l’attestation, la famille conserve une copie, et la garantie s’étend sur un an.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit : comment juger une entreprise à Évry-Courcouronnes avant de lui ouvrir la porte',
    intro: 'Bailleur, parent ou étudiant, vous pouvez vérifier ces six points sans rien connaître au métier.',
    criteres: [
      { t: 'Elle chiffre à partir de faits', x: 'Surface, nombre de lits, photo des traces : cela suffit pour annoncer un prix avant le déplacement. Le nôtre commence à **290 € TTC** pour un studio.' },
      { t: 'Elle sait dire « ce n’en est pas une »', x: 'Un anthrène, une puce ou un moustique ne se traitent pas ainsi. Un bon exterminateur identifie l’insecte avant de vous vendre une séance.' },
      { t: 'Elle s’intéresse aux murs communs', x: 'Dans un immeuble de la ville nouvelle, on doit vous interroger sur les voisins. Une réponse limitée à votre porte serait incomplète.' },
      { t: 'Elle compte jusqu’à deux', x: 'Une séance, puis une autre 10 à 15 jours après. Chez nous, **deux passages compris** : la ligne figure sur le devis.' },
      { t: 'Elle justifie ses produits', x: 'Froid, vapeur ou insecticide : demandez pourquoi. Pour ce dernier, le technicien doit détenir le **Certibiocide**.' },
      { t: 'Elle s’engage après coup', x: 'Une garantie datée, une attestation lisible par un bailleur, un numéro qui répond aussi le dimanche, sans supplément. Voilà ce qui reste une fois la porte refermée.' },
    ],
  },
  faq: [
    { q: 'Peut-on rendre sa chambre étudiante d’Évry si l’on a eu des punaises de lit ?', a: 'Oui, à condition d’avoir prévenu le gestionnaire et de pouvoir montrer que la chambre a été traitée. Gardez vos messages, les dates de passage et l’attestation. Ne partez pas en laissant le prochain occupant découvrir le problème. Avant de quitter les lieux, contrôlez la valise, lavez le linge à 60 °C et laissez le matelas sur place.' },
    { q: 'Une terrasse ou un balcon peut-il laisser entrer des punaises de lit ?', a: 'C’est très improbable : l’insecte ne vole pas et vit près des dormeurs, à l’intérieur. Ce que l’on trouve sur une terrasse est plus probablement une punaise des plantes, plus grosse, en forme de bouclier. Photographiez-la avant de l’écraser. Un matelas ou un transat rembourré qui a séjourné dehors doit en revanche être inspecté avant de rentrer.' },
    { q: 'Les punaises de lit montent-elles dans les lits superposés ?', a: 'Oui, elles grimpent sans peine sur le bois et sur le métal brut, et passent d’un couchage à l’autre par les montants. Contrôlez l’échelle, les perçages et l’envers des lattes supérieures. Traiter uniquement le lit de l’enfant piqué laisserait des insectes dans la structure commune ; les deux niveaux se traitent toujours ensemble.' },
    { q: 'Faut-il prévenir le futur locataire d’un appartement traité ?', a: 'Oui, la franchise évite les litiges. Remettez-lui l’attestation avec la date des deux passages et les pièces concernées. Il saura quoi surveiller et vous préviendra plus tôt en cas de doute. Un bailleur peut aussi programmer un contrôle entre les deux baux, logement vide, quand les plinthes et les prises sont entièrement accessibles.' },
    { q: 'Le sol stratifié protège-t-il des punaises de lit ?', a: 'Non, il change seulement leurs cachettes. Une surface lisse prive l’insecte de fibres, mais le jeu laissé au bord des lames et la plinthe clipsée lui offrent un abri étroit. Passez l’aspirateur le long des murs, puis videz-le dehors dans un sac fermé. La vapeur sèche s’applique avec mesure sur ce matériau, qui craint l’humidité.' },
    { q: 'Que faire en urgence si l’on trouve une punaise un dimanche soir ?', a: 'Gardez l’insecte sous un ruban adhésif, prenez une photo nette et envoyez-la : nous répondons tous les jours, soirs et week-ends compris. En attendant, ne vaporisez rien et ne changez pas de chambre. Lavez les draps à 60 °C, écartez le lit du mur et recouchez-vous. Une nuit de plus ne change pas le traitement ; une fuite au salon, si.' },
  ],
}
export default plus
