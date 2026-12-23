import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78358',
  signes: {
    titre: 'Punaises de lit à Maisons-Laffitte : l’examen en main, de la tête de lit aux pieds',
    intro: 'Un cavalier passe la main sur les jambes de son cheval avant de seller. Prenez la même habitude avec un lit : un tour complet, toujours dans le même ordre, sans rien sauter.',
    items: [
      'À la tête : l’adulte, robe baie brune, corps aplati, six pattes. Dans une villa du **Parc**, vérifiez le dos des lits capitonnés, là où le tissu est agrafé au châssis.',
      'À l’encolure du matelas : les jeunes, pâles et rapides. Dépliez le passepoil entre deux doigts ; c’est la première stalle où elles se rangent.',
      'Au flanc : les œufs, collés sur le bois du cadre. Un lit ancien a des mortaises et des chevilles, regardez à l’intérieur de chaque assemblage plutôt que sur la face vernie.',
      'Sous le ventre : des points noirs sur la toile noire du sommier. Difficile à voir ; passez un mouchoir blanc humide, il se teinte de brun si c’est du sang digéré.',
      'Sur le cavalier : des boutons, en ligne ou en bouquet. Après une journée au manège ou en forêt, d’autres insectes sont possibles. La peau donne l’alerte, elle ne rend pas le verdict.',
      'Aux pieds : l’écurie au complet, adultes, larves et mues dans un même angle. Refermez, photographiez, et ne changez pas de chambre ce soir.',
    ],
  },
  chiffres: {
    titre: 'Maisons-Laffitte : dix chiffres du logement à connaître face aux punaises de lit',
    intro: 'La cité du cheval est aussi une ville d’appartements, de petites surfaces et de départs. Le portrait officiel surprend ceux qui n’imaginent ici que des villas.',
    lignes: [
      { i: 'Logements d’une seule pièce', v: '1 339, soit 12,6 %', x: 'Presque deux fois plus qu’en 2012, où l’on en comptait 678. La chambre indépendante et le studio sont devenus une réalité mansonnienne.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 895, soit 27,3 %', x: 'À l’autre bout de l’échelle, des maisons où l’on peut ignorer ce qui se passe deux couloirs plus loin.' },
      { i: 'Appartements', v: '8 939, soit 74,7 %', x: 'Trois logements sur quatre. L’image des grandes demeures ne doit pas faire oublier les cloisons partagées du centre.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '1 464, soit 13,8 %', x: 'Chaque arrivée passe par un état des lieux : le bon moment pour regarder les plinthes, avant d’y pousser un lit.' },
      { i: 'Ancienneté moyenne des locataires', v: '7,1 ans', x: 'Dix ans de moins que les propriétaires, qui en sont à 17,4. Les locations tournent, les villas demeurent.' },
      { i: 'Logements bâtis avant 1919', v: '932, soit 8,9 %', x: 'Parquets en point de Hongrie, corniches, portes doubles : de belles choses, avec des joints partout.' },
      { i: 'Logements bâtis de 1946 à 1970', v: '3 557, soit 34,1 %', x: 'Le plus gros contingent. Dans une petite copropriété sans gardien, l’information passe mal d’un étage à l’autre.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 235 places', x: 'Une capacité bien supérieure à celle de l’hôtel. Retours de l’étranger, stages et missions peuvent s’y succéder.' },
      { i: 'Hôtel', v: '1 hôtel, 89 chambres', x: 'Un trois étoiles, seul de sa catégorie dans la commune : une chambre en contrôle s’y remplace dans la même maison.' },
      { i: 'Personnes vivant seules', v: '4 273, soit 40,1 % des ménages', x: 'Dans un studio comme dans une grande maison, l’inspection se fait mieux à deux. Appelez un ami, il tiendra la lampe.' },
    ],
    note: 'Références : Insee, recensement de 2023, et capacités touristiques au 1er janvier 2026. Ces lignes décrivent les logements. Elles ne disent pas combien abritent des punaises, et personne ne le sait à l’échelle de la commune.',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Maisons-Laffitte : à chaque logement son allure',
    intro: 'Au pas pour les boiseries, au trot pour un studio, avec un arrêt à chaque chambre pour une villa. Ce tableau vous dit à quoi ressemblera la visite chez vous.',
    lignes: [
      { l: 'Villa du Parc à plusieurs niveaux', risque: 'Chambres d’amis, tentures, lits anciens, paliers', methode: '**Vapeur sèche** sur les bois, froid sur les étoffes', preparer: 'Ouvrir toutes les chambres, même celles qui ne servent plus' },
      { l: 'Studio aménagé dans une dépendance', risque: 'Lit pliant, meubles rapportés, mur contre le garage', methode: '**Cryogénie** du couchage, inspection des meubles', preparer: 'Distinguer ce qui vient de la maison et ce qui vient d’ailleurs' },
      { l: 'Deux-pièces près de la gare', risque: 'Chambre sur cour, prises, voisin de palier', methode: 'Froid sur le lit, vapeur en plinthe', preparer: 'Écrire au syndic pour avoir les coordonnées des voisins' },
      { l: 'Chambre partagée de jeunes en formation', risque: 'Deux lits, casiers, vêtements de travail', methode: 'Les deux couchages au cours de la même visite', preparer: 'Séparer la tenue d’écurie du linge de nuit' },
      { l: 'Petite copropriété d’après-guerre', risque: 'Chambres empilées, colonne, parquet collé', methode: 'Protocole **mixte** si plusieurs étages sont atteints', preparer: 'Établir la liste des occupants par étage' },
      { l: 'Maison du vieux village', risque: 'Alcôve, plancher irrégulier, lit contre un mur épais', methode: 'Vapeur dans chaque lame, froid sur la literie', preparer: 'Déplacer les tapis d’un côté, sans les sortir' },
    ],
    fin: 'Le studio et le T1 partent de 290 € TTC avec deux passages compris. Une villa se chiffre sur devis gratuit : comptez vos lits, pas vos pièces, et joignez une photo de chacun.',
  },
  guide: {
    titre: 'Du garde-meuble au manège : le guide mansonnien contre les punaises de lit',
    intro: 'Sept obstacles sur un même parcours. Aucun n’est infranchissable, à condition de le regarder venir et de ne pas tirer sur les rênes au dernier moment.',
    blocs: [
      {
        t: 'Retour d’expatriation : ouvrir le conteneur sans ouvrir la porte à l’insecte',
        paras: [
          'Cinq ans à l’étranger, un établissement international pour les enfants, puis le retour dans la maison du Parc ou l’appartement du centre. Les affaires arrivent en deux vagues : les valises avec la famille, le mobilier des semaines plus tard. Entre les deux, une partie a peut-être dormi dans un entrepôt, parmi celles d’inconnus.',
          'Demandez au déménageur l’inventaire caisse par caisse et repérez celles qui contiennent de la literie. Faites-les déposer dans une pièce sans lit, garage ou salon vide. **Ouvrez-les une par une, le jour, au-dessus d’un drap blanc.** Les housses, les coutures de matelas et le dessous des sommiers passent en premier. Les livres et la vaisselle attendront sans dommage.',
          'Pour les valises, le délai ne joue pas en votre faveur : elles arrivent au moment où tout le monde est épuisé. Décidez à l’avance qu’elles ne monteront pas à l’étage le premier soir. Un sac par personne avec un pyjama lavé et une brosse à dents, et le reste demain. Si vous louez un logement de séjour en attendant le mobilier, contrôlez-le à l’arrivée et au départ. Une punaise adulte peut rester plusieurs mois sans se nourrir ; un voyage en mer ou un hiver en entrepôt ne valent donc pas un certificat. En cas de trace, gardez les caisses ouvertes dans la même pièce et écrivez-nous. Rien ne vous oblige à tout déballer en une semaine ; une caisse par jour, bien regardée, avance plus sûrement qu’un salon submergé.',
        ],
      },
      {
        t: 'Au pair, étudiante, gardien : le logement au fond du jardin',
        paras: [
          'Une ancienne dépendance devient un studio, et quelqu’un s’y installe pour l’année en échange de quelques heures auprès des enfants. Le lit vient du grenier, l’armoire d’une chambre d’amis, le reste d’une annonce. Dans cette pièce unique se rencontrent l’histoire de la maison et celle d’une jeune personne qui a traversé un continent avec deux bagages.',
          'Soignez le lit au moins autant que le bouquet de bienvenue. Matelas inspecté, housse intégrale, draps lavés à 60 °C. Montrez-lui le résultat à son arrivée, puis expliquez où poser ses valises. **Ce geste n’accuse personne, il la rassure sur vous.** Donnez-lui aussi le mot dans sa langue, avec une image : on hésite à parler d’un insecte dont on ignore le nom.',
          'Prévoyez ensuite une règle de circulation. Le linge de la dépendance se lave-t-il avec celui de la maison ? Les enfants y font-ils la sieste ? Le panier passe-t-il d’un bâtiment à l’autre ? Si une alerte survient, ces réponses nous diront quels lits contrôler. Et n’imaginez pas que la distance protège : trente pas de gravier n’arrêtent pas un sac posé sur un lit. Une seule visite peut couvrir la dépendance et les chambres des enfants, avec un devis qui distingue les deux. Le traitement des punaises de lit suit alors le même calendrier dans les deux bâtiments, et la jeune personne n’a pas à gérer seule un problème qu’elle découvre dans un pays étranger.',
        ],
      },
      {
        t: 'Bombe, tapis, couverture : l’équipement du cavalier ne dort pas dans la chambre',
        paras: [
          'Après le manège, une partie du matériel rentre à la maison. Le casque sur la commode, le gilet sur la chaise, un tapis de selle qui sèche au bout du lit d’une adolescente passionnée. La punaise de lit ne vient pas du cheval ; elle suit les gens et leurs bagages. En revanche, chaque textile entassé près d’un matelas ajoute une cachette et complique l’inspection.',
          'Attribuez à cet équipement un coin sec, cellier, garage ou placard d’entrée. Une barre pour les tapis, une patère pour la veste, une caisse pour les bandes. La chambre redevient lisible, et toute la famille y gagne aussi sur le plan des odeurs. **Moins il y a de tissu autour du lit, plus un indice saute aux yeux.**',
          'Pour les stages avec nuit sur place, appliquez la routine des voyages. Duvet et vêtements de nuit au lavage chaud, sac retourné, casque essuyé et éclairé à l’intérieur. Si vous trouvez un insecte dans une sellerie ou une litière, ne lui donnez pas de nom trop vite : les bâtiments d’élevage hébergent quantité d’espèces sans rapport avec votre lit. Une photo nette, de dessus, permet de trancher. L’article [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble) montre les détails à cadrer.',
        ],
      },
      {
        t: 'Le fauteuil qui part chez le tapissier, puis qui revient',
        paras: [
          'Dans les maisons anciennes, on refait un siège plutôt que de le remplacer. Le fauteuil du grand-père quitte la chambre, passe un mois dans un atelier, au milieu d’autres assises ouvertes, et revient tendu de neuf. Ce voyage mérite deux contrôles, un à l’aller et un au retour, par respect pour votre maison comme pour celle de l’artisan.',
          'À l’aller, couchez le siège sur le côté, regardez la toile de fond et la ligne de clous, écartez les plis sous les accoudoirs. Si vous voyez des points noirs, **ne l’envoyez pas** : prévenez l’atelier et faites traiter la pièce avant. À l’intérieur d’une garniture ancienne, crin et sangles composent un labyrinthe ; le professionnel qui l’ouvrirait sans être averti répandrait le problème sur son établi.',
          'Au retour, posez-le deux semaines dans un endroit où personne ne dort, sur un drap clair, puis jetez un regard au drap. Vous pouvez ensuite l’installer près de la cheminée sans arrière-pensée. Pour les sièges que l’on garde dans leur tissu d’origine, le froid agit sans mouiller ni tacher ; le technicien décide sur place selon l’étoffe. Ce travail se prévoit au devis, alors glissez une photo du fauteuil avec celle du lit. Précisez l’époque du siège si vous la connaissez. Notre page sur la [cryogénie](/services/cryogenie-punaises-de-lit) décrit la méthode en détail, avec ses limites.',
        ],
      },
      {
        t: 'Visiter un appartement à louer : dix minutes, trois regards, une question',
        paras: [
          'Imaginons une annonce près de la gare qui attire du monde : la visite se fait en file indienne. Vous n’aurez pas le temps de démonter une plinthe. Vous pouvez tout de même observer l’essentiel pendant que les autres candidats mesurent la cuisine. Entrez d’abord dans la chambre, elle est vide de monde.',
          'Premier regard, le mur où se trouve le lit, ou l’emplacement qu’il occupait : des points sombres en bas du papier peint, une ligne le long de la baguette. Deuxième regard, les prises de part et d’autre. Troisième regard, le parquet dans l’angle, surtout si un tapis vient d’être retiré. Puis **la question, posée d’un ton égal** : « l’appartement a-t-il déjà été traité contre des punaises de lit, et existe-t-il une attestation ? »',
          'Une réponse franche vaut mieux qu’un silence embarrassé. Un logement qui a été traité et suivi n’est pas à fuir ; un propriétaire capable de montrer le document inspire plutôt confiance. Si vous signez, refaites le même contrôle le jour de l’état des lieux, à la lampe, et joignez les photos. Votre bailleur doit fournir un logement exempt de nuisibles, selon l’article 6 de la loi du 6 juillet 1989. Plus tard, si un traitement des punaises de lit s’impose, ces images serviront de repère à tout le monde, y compris à vous.',
        ],
      },
      {
        t: 'Dix lots, pas de gardien : quand la copropriété doit s’organiser seule',
        paras: [
          'Un logement mansonnien sur trois date des années 1946 à 1970. Prenons l’immeuble type de cette époque : une porte vitrée, une cour, quatre étages. On s’y croise peu : l’un part tôt, l’autre vit la moitié de l’année ailleurs, le deuxième étage est loué. Quand une punaise de lit y est découverte, il n’existe ni loge où déposer un mot, ni panneau que l’on lise.',
          'Désignez une personne relais. Peu importe son étage, pourvu qu’elle réponde au téléphone. Elle recueille les constats, contacte le syndic et tient un tableau à trois colonnes : appartement, inspecté ou non, date. **Aucun nom sur la porte vitrée, aucun soupçon dans le tableau.** Les occupants absents reçoivent un message avec une demande claire : qui peut ouvrir ?',
          'La relation avec le technicien en devient plus simple. Au lieu de quatre appels, il en reçoit un, et les visites s’enchaînent dans l’ordre des étages. Si deux logements seulement sont atteints, les autres auront appris à regarder, ce qui servira longtemps. La personne relais transmet aussi la date du second passage : un traitement des punaises de lit interrompu parce que personne n’a ouvert la porte vitrée serait une bien mauvaise économie. Conservez le tableau et les attestations dans le classeur de la copropriété. Aux assemblées, une simple ligne suffit : « contrôle effectué, retour fait, garantie jusqu’à telle date ». Les règles de partage des frais sont résumées dans [qui paie, bailleur ou copropriétaire](/blog/nuisibles-location-copropriete-qui-paie), et nos services aux syndics sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Jours de courses, week-ends d’affluence : des lits prêtés de la tribune au salon',
        paras: [
          'Une réunion hippique, un concours, un mariage : la ville se remplit pour deux jours. L’hôtel affiche complet, on propose alors le canapé à un ami d’ami, la chambre du fils à un couple de passage. Rien de plus agréable. Il suffit de préparer la suite avant que les invités n’arrivent.',
          'Sortez de l’armoire un jeu de draps unis réservé à ces occasions. Uni et clair, il parle au matin : une trace s’y voit. Installez un banc ou une malle solide pour les bagages, et prenez le temps de demander d’où viennent vos hôtes et où ils ont dormi la veille. **Cela s’appelle la conversation, personne ne s’en offusque.**',
          'Après leur départ, laissez le lit ouvert jusqu’au soir. Draps au lavage à 60 °C, tour des coutures à la lampe, coussins du canapé soulevés un à un. Répétez ce coup d’œil deux fois dans le mois. Les exploitants de chambres, eux, travaillent à une autre cadence : contrôle au départ de chaque client, registre par chambre, blocage immédiat au moindre signalement. Un traitement par le froid entre deux séjours ne laisse pas de résidu sur la literie et permet de remettre la chambre en service. L’urgence, dans ce métier, consiste à ne pas relouer trop vite ; quelques nuits perdues coûtent moins qu’un étage entier à inspecter. Voir aussi [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement type des punaises de lit à Maisons-Laffitte, du départ au poteau d’arrivée',
    intro: 'Situation type : une famille du Parc loge une étudiante dans la dépendance. L’étudiante a des boutons depuis deux semaines, l’enfant de quatre ans y fait la sieste le mercredi.',
    etapes: [
      { t: 'Au départ', x: 'L’étudiante montre une photo d’insecte à la mère, qui nous l’envoie au 07 68 07 72 19. Confirmation, puis trois questions : quels lits, quel linge commun, depuis quand ?' },
      { t: 'La reconnaissance du parcours', x: 'Le devis gratuit prévoit le studio de la dépendance et l’inspection de la chambre de l’enfant. La famille l’accepte par écrit.' },
      { t: 'Le paddock', x: 'Le linge des deux bâtiments est lavé à 60 °C, séparément. L’étudiante garde ses affaires dans son logement, dans des sacs fermés.' },
      { t: 'Le premier tour', x: 'Le lit pliant et l’armoire de la dépendance sont traités par le froid et la vapeur. Dans la chambre de l’enfant, rien n’est trouvé ; elle reste sous surveillance.' },
      { t: 'Le second tour', x: 'Dix à quinze jours plus tard, même parcours. Quelques larves étaient sorties des derniers œufs, elles sont éliminées. La sieste du mercredi reprend.' },
      { t: 'L’arrivée', x: 'Une attestation datée pour la famille, une copie pour l’étudiante. La garantie d’un an couvre les pièces traitées, nommées une à une sur le document.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Maisons-Laffitte : six points à examiner avant de seller',
    intro: 'On ne choisit pas un cheval sur sa robe, ni un prestataire sur sa première phrase. Voici ce qui se vérifie, dans l’ordre où les questions viennent.',
    criteres: [
      { t: 'Les origines', x: 'Une société de désinsectisation a une adresse, un numéro et des techniciens identifiés. Demandez le nom de celui qui viendra chez vous.' },
      { t: 'Le dossier vétérinaire', x: 'Ici, il s’appelle **Certibiocide**. Le technicien qui utilise un insecticide professionnel doit le posséder et accepter de le présenter.' },
      { t: 'L’allure', x: 'Comment compte-t-on traiter un parquet ancien, une tenture, un lit sculpté ? L’exterminateur doit distinguer les matières et adapter son rythme.' },
      { t: 'Le prix annoncé', x: 'Il se donne avant le déplacement. Le nôtre commence à **290 € TTC** pour un studio ou un T1 ; une villa reçoit un devis écrit, sans frais.' },
      { t: 'L’endurance', x: 'Un seul passage ne suffit pas toujours à atteindre les œufs. Chez nous, les deux sont compris, à dix ou quinze jours d’écart.' },
      { t: 'Le papier de vente', x: 'Garantie d’un an, attestation, pièces concernées. Dans une grande maison, exigez que chaque chambre traitée soit nommée.' },
    ],
  },
  faq: [
    { q: 'Un garde-meuble peut-il transmettre des punaises de lit ?', a: 'Le risque vient des objets entreposés, surtout des literies et des sièges rembourrés, et non du local lui-même. Au retour de vos affaires, déballez-les dans une pièce sans lit, à la lumière du jour, au-dessus d’un drap clair. Inspectez matelas, sommiers et canapés en premier. Si vous voyez une trace, laissez la caisse ouverte sur place et envoyez une photo.' },
    { q: 'Les punaises de lit peuvent-elles vivre dans une écurie ?', a: 'Elles s’installent près des personnes qui dorment, pas dans les boxes. Un logement de personnel ou une chambre de garde situés à côté peuvent en revanche être touchés, comme n’importe quelle chambre. Si vous trouvez un insecte plat dans la paille ou la sellerie, photographiez-le : plusieurs espèces se ressemblent et le traitement dépend de l’identification.' },
    { q: 'Que demander à un propriétaire avant de louer ?', a: 'Demandez si le logement ou ses voisins ont connu un traitement contre les punaises de lit au cours des derniers mois et s’il existe une attestation. Observez ensuite la chambre : bas des murs, prises, angle du parquet. Un traitement passé, documenté et suivi n’est pas un mauvais signe. À l’entrée, faites vos photos et joignez-les à l’état des lieux.' },
    { q: 'Peut-on traiter des rideaux doublés et des tentures murales ?', a: 'Oui, sur place. Le technicien contrôle d’abord les ourlets, les plis et le haut de la tringle, puis choisit selon la matière ; le froid convient à bien des étoffes parce qu’il ne mouille pas. Ne décrochez rien avant la visite : en tombant, un rideau peut semer des insectes. Signalez les tissus fragiles ou anciens dès la demande de devis.' },
    { q: 'Faut-il inspecter la voiture après avoir transporté un lit ?', a: 'Oui, si le lit était touché. Passez la lampe sur la banquette, les tapis et les bords du coffre, puis aspirez et sortez aussitôt le contenu dans un sac fermé. Une couverture utilisée pour protéger le meuble se lave à 60 °C. Pour un lit sain, un simple coup d’œil suffit. Notre article consacré à la [voiture](/blog/punaises-de-lit-voiture) détaille les endroits à voir.' },
    { q: 'Combien de temps surveiller une maison après la fin du traitement ?', a: 'Soyez attentif pendant un mois environ, soit le temps d’un cycle de l’œuf à l’adulte entre 21 et 27 °C. Gardez des draps clairs et regardez les coutures une fois par semaine, dans toutes les chambres occupées. Ensuite, un contrôle après chaque voyage ou visite suffit. La garantie d’un an reste valable tout ce temps sur les pièces traitées.' },
  ],
}
export default plus
