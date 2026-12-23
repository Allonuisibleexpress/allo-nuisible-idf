import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94043',
  signes: {
    titre: 'Six preuves de punaises de lit au Kremlin-Bicêtre, même quand on dort le jour',
    intro: 'Vous rentrez de garde à huit heures, vous tirez les volets, vous tombez de sommeil. Accordez cependant une minute au lit avant de vous y glisser : voici ce qu’il peut montrer dans un appartement kremlinois.',
    items: [
      'Rapide mais jamais bondissante, elle regagne une fente dès que la couette bouge. Soulevez vite l’angle du matelas, du côté de la **prise de chevet**.',
      'La même silhouette en réduction, presque sans couleur. Elles se tiennent près du dernier repas : ourlet de taie, bouton de matelas, pli du protège-sommier.',
      'Leur coque nacrée reste collée même après l’éclosion. Dans un immeuble de l’**avenue de Fontainebleau**, sondez les moulures et la tranche des portes de placard.',
      'Frottez avec un coton-tige mouillé : une trace brun rouge qui s’étale oriente vers la punaise. Regardez derrière le store, là où l’on tire le lit pour gagner de la place.',
      'Elles apparaissent parfois après un repos de jour, puisque l’insecte s’adapte au dormeur présent. Notez l’heure du coucher en même temps que les boutons.',
      'Peaux vides, points et insectes sur dix centimètres de latte. À ce stade, on ferme la chambre au rangement : ni aspirateur furieux, ni matelas sur le palier.',
    ],
  },
  chiffres: {
    titre: 'Le Kremlin-Bicêtre et les punaises de lit : ce que racontent dix lignes de recensement',
    intro: 'Des personnes seules dans un logement sur deux, des chambres à la nuit par centaines : la commune a un profil bien à elle. Les données de l’Insee dessinent une ville de passages, de petits appartements et de portes qui se ressemblent.',
    lignes: [
      { i: 'Personnes vivant seules', v: '6 055, soit 49,6 % des ménages', x: 'Un foyer sur deux ou presque. Personne, dans la pièce, ne confirme que ce point noir est nouveau.' },
      { i: 'Même mesure en 2012', v: '4 862, soit 41,0 %', x: 'La progression est nette en onze ans : le doute solitaire est devenu une situation ordinaire.' },
      { i: 'Chambres d’hôtel au 1er janvier 2026', v: '668, dans 6 hôtels', x: 'L’équivalent d’un second quartier, dont les habitants changent chaque matin.' },
      { i: 'Résidences de tourisme', v: '2 établissements, 481 places de lit', x: 'On y cuisine, on y range ses vêtements : le placard entre dans le périmètre du contrôle.' },
      { i: 'Auberge de jeunesse ou centre sportif', v: '1 établissement, 236 places de lit', x: 'Un lit à étage inspecté par en dessous donne sa réponse en quelques secondes.' },
      { i: 'Résidences principales de 1971 à 1990', v: '4 229, soit 35,3 %', x: 'La tranche la plus représentée ici. Cloisons creuses, plinthes rapportées et gaines verticales à éclairer.' },
      { i: 'Appartements', v: '12 737, soit 94,7 %', x: 'La maison fait figure d’exception, avec 593 logements : on raisonne donc par palier.' },
      { i: 'Logements vacants', v: '1 120', x: 'Ils étaient 718 en 2012. Un lit laissé dans un appartement vide n’est pas pour autant un lit sain.' },
      { i: 'Locataires', v: '8 072 ménages, soit 67,0 %', x: 'Deux foyers sur trois. Le devis circule entre l’occupant, l’agence et le propriétaire.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,3 ans', x: 'Ils tiennent la mémoire de l’immeuble : qui a rénové, quelle gaine a été ouverte, quel étage s’est déjà plaint.' },
    ],
    note: 'Source Insee : recensement de 2023, données de 2012 pour la comparaison, capacité d’accueil touristique au 1er janvier 2026. Ce sont des mesures d’habitat, sans aucun lien avec un décompte d’infestations. Celles-ci sont estimées à l’échelle nationale, voir le [Baromètre 2026 des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit au Kremlin-Bicêtre : un traitement pensé pour chaque rythme de vie',
    intro: 'Plutôt que la surface, partons de l’emploi du temps. Qui dort là, à quelle heure, avec quel sac posé près du lit ? Les réponses orientent la recherche plus sûrement qu’un nombre de mètres carrés.',
    lignes: [
      { l: 'Studio d’une soignante de nuit', risque: 'Rideaux occultants, lit collé au mur, sac de travail', methode: '**Froid** sur le couchage, vapeur derrière le rideau', preparer: 'Indiquer les heures de sommeil pour fixer le rendez-vous' },
      { l: 'Deux-pièces occupé par une personne seule', risque: 'Lit, fauteuil télé, second oreiller jamais utilisé', methode: '**Cryogénie** sur les deux assises, contrôle du salon', preparer: 'Demander à un proche de relire la liste' },
      { l: 'Appartement en copropriété de 1971 à 1990', risque: 'Coffrage de gaine, plinthe creuse, porte coulissante', methode: 'Protocole **mixte**, avec produit dans les vides du bâti', preparer: 'Prévenir le conseil syndical, laisser la trappe accessible' },
      { l: 'Chambre louée aux proches d’un patient', risque: 'Lit d’une place, chaise garnie, valise ouverte', methode: 'Neige carbonique, puis pause avant la location suivante', preparer: 'Noter les dates des trois derniers séjours' },
      { l: 'Immeuble ancien près de la ligne 7', risque: 'Parquet, moulures, porte de communication condamnée', methode: '**Vapeur sèche** sur les bois, brossage des joints', preparer: 'Écarter les bibliothèques d’une largeur de main' },
      { l: 'Chambre d’hôtel ou de résidence de tourisme', risque: 'Tête de lit fixée, rideaux doublés, banquette', methode: 'Froid sur les tissus, contrôle au-dessus et au-dessous', preparer: 'Suspendre la vente de la chambre et prévenir l’étage' },
    ],
    fin: 'Vos horaires changent chaque semaine ? Donnez-nous votre planning plutôt que votre nombre de pièces : nous plaçons les deux visites sans vous priver de repos. Le coût, lui, dépend surtout de la surface et de l’étendue, comme l’explique la page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit au Kremlin-Bicêtre : sept situations où un bon réflexe fait la différence',
    intro: 'Dormir de jour, vivre seul, acheter en étage, recevoir des voyageurs : chaque habitude ouvre une porte particulière. Et chaque porte a sa poignée.',
    blocs: [
      {
        t: 'Quand la nuit commence à neuf heures du matin',
        paras: [
          'Les métiers de l’hôpital décalent le sommeil. On raconte que la punaise ne sort que la nuit ; en réalité, elle suit le dormeur. Une chambre obscure en pleine journée, une personne immobile, un peu de chaleur : le décor lui convient. Un travailleur de nuit piqué après sa sieste ne doit donc pas écarter cette piste sous prétexte que le soleil était haut.',
          'Les rideaux occultants ajoutent des plis, une doublure et une tringle, à quelques centimètres de l’oreiller. Passez une lampe sur l’ourlet du bas chaque semaine. Si possible, laissez entrer la lumière avant de vous coucher, le temps de retourner la couette et de lire la surface du drap. Cette minute vaut mieux qu’une longue inspection un jour de fatigue.',
          'Pour le rendez-vous, parlez franchement de vos horaires. Un traitement des punaises de lit demande une chambre disponible et des draps retirés, pas un habitant épuisé qui attend dans la cuisine. Nous venons aussi le soir et le week-end, sans supplément. Si un insecticide est utilisé, prévoyez où vous reposer pendant l’aération et respectez le délai de retour indiqué par le technicien.',
        ],
      },
      {
        t: 'Blouse, casier, sac : la frontière entre le travail et la chambre',
        paras: [
          'Un vestiaire réunit des manteaux qui rentrent dans des villes différentes. Pas de quoi s’alarmer : l’insecte cherche un lit, pas un crochet. Deux habitudes coupent tout de même la route. Rangez vos affaires personnelles dans une pochette fermée au fond du casier, et ne posez jamais le sac de service sur votre couette en rentrant.',
          'À la maison, choisissez un point d’arrivée. Un tabouret lisse dans l’entrée, un bac en plastique, une patère haute. La tenue de la journée part au lavage à la température prévue par l’employeur ou l’étiquette ; les chaussures restent hors de la chambre. Ce sas domestique sert contre les punaises, et contre la fatigue de tout ranger en rentrant.',
          'Vous découvrez l’insecte chez vous alors que vous travaillez auprès de patients ? Prévenez votre encadrement avec simplicité. L’Anses rappelle que la punaise de lit ne transmet pas de maladie connue, ce qui remet la situation à sa juste place. Décrivez ce que vous avez fait : rendez-vous pris, tenue changée, sac isolé. Vous montrez ainsi que le problème est tenu, et l’équipe peut vérifier le vestiaire sans désigner personne.',
        ],
      },
      {
        t: 'Vivre seul sans enquêter seul',
        paras: [
          'Presque un ménage kremlinois sur deux compte une seule personne (49,6 %). Le soir, on se persuade que ce n’est rien. À trois heures du matin, on est certain du contraire. Entre ces deux extrêmes, donnez-vous une règle : pas de conclusion avant deux indices différents. Un bouton et une tache, par exemple, ou une peau vide et un œuf. Un insecte capturé, lui, suffit à lui seul.',
          'Empruntez ensuite les yeux d’un autre. Une amie en appel vidéo voit la rainure que l’angoisse vous fait éviter. Un technicien voit l’espèce sur une photo. Un traitement des punaises de lit ne se décide pas à trois heures du matin, sur une impression. Faites la recherche en début d’après-midi, reposé, avec de la musique. Commencez par la tête du lit, avancez d’un mètre, arrêtez-vous à la première preuve : inutile de démonter tout l’appartement pour confirmer ce que vous savez déjà.',
          'Le plus dur, parfois, consiste à continuer de recevoir. Vous n’êtes pas obligé de fermer votre porte pendant des semaines. Installez vos invités sur des chaises de cuisine, suspendez leurs manteaux dans l’entrée, reportez seulement les nuits sur le canapé. Et parlez du sujet : il pèse moins une fois dit, et la personne en face a peut-être connu la même chose. Pour préparer les pièces sans aide, suivez la [liste de préparation](/blog/preparer-logement-traitement-punaises-de-lit).',
        ],
      },
      {
        t: 'Acheter ou vivre en copropriété : inscrire l’insecte à l’ordre du jour',
        paras: [
          'Plus d’un tiers des résidences principales datent des années 1971 à 1990. Ces immeubles ont leur logique : une gaine pour les tuyaux, une autre pour les câbles, des coffrages minces entre deux séjours. L’acheteur visite le parking et lit le procès-verbal d’assemblée ; qu’il pose aussi la question des nuisibles au gardien et au vendeur. Une réponse calme et datée vaut mieux qu’un silence gêné.',
          'Une fois propriétaire, vous payez le traitement des punaises de lit dans votre appartement, le syndic s’occupe des parties communes si elles sont touchées. L’insecte ignore cette frontière comptable. D’où l’intérêt d’une décision simple, votée à froid : qui prévient, qui centralise, quels logements sont contrôlés autour d’un cas. Trois lignes dans un règlement évitent des semaines de courriels, et personne ne se sent visé quand la règle existait avant le cas.',
          'Un voisin loue son bien par une agence et ne répond pas ? Le syndic écrit au copropriétaire, qui reste tenu de fournir un logement exempt de nuisibles à son locataire. De votre côté, demandez que la trappe technique soit ouverte le jour de la visite. Un coup d’œil derrière un coffrage montre parfois un passage que trente centimètres de joint suffisent à fermer, après traitement.',
        ],
      },
      {
        t: 'Six hôtels, deux résidences, une auberge : tenir la chambre qui sera relouée ce soir',
        paras: [
          'Avec 668 chambres d’hôtel, la commune accueille des voyageurs, des accompagnants, des équipes en formation. L’établissement qui s’en sort le mieux n’est pas celui qui n’a jamais de cas, c’est celui qui le voit tôt. Donnez aux équipes d’étage un parcours identique dans chaque chambre : couture, tête de lit, banquette, porte-bagages. Une chambre par jour contrôlée à fond, et l’étage entier passe en revue au fil des semaines.',
          'Quand un client parle de piqûres, évitez deux erreurs. La première consiste à nier, la seconde à offrir la chambre d’en face. Proposez un étage différent, prenez ses coordonnées, bloquez la porte. Si l’insecte est confirmé, le contrôle s’étend aux chambres qui touchent la première, plafond et plancher compris. Le chariot de linge, lui, ne franchit plus le seuil.',
          'Un traitement des punaises de lit par le froid s’accorde avec une activité de ce type : pas d’eau dans la moquette, pas de produit sur les étoffes. Nous convenons d’un accès discret et d’un véhicule neutre si vous le demandez. Une goulotte électrique a déjà servi de cachette lors d’une intervention en hôtel, racontée dans [cet article](/blog/punaises-de-lit-introuvables-goulotte-hotel). La recherche vaut autant que l’appareil.',
        ],
      },
      {
        t: 'Accompagner un proche hospitalisé et dormir près de lui',
        paras: [
          'On fait un sac en dix minutes, on oublie les chaussettes, on dort où l’on peut. Chambre louée, hôtel, canapé d’une cousine : l’hébergement improvisé fait partie de ces semaines-là. Personne n’a envie d’y inspecter un matelas. Contentez-vous d’un seul geste, le plus rentable : le sac fermé, posé sur une chaise ou dans la salle d’eau, jamais contre le lit.',
          'Au retour, laissez passer la fatigue mais pas le linge. Il part directement en machine, à 60 °C pour ce qui le permet. Le sac vide attend dehors ou dans l’entrée. Si vous avez dormi sur place plusieurs nuits, secouez aussi le manteau et le plaid au-dessus de la baignoire. Regardez votre propre lit une fois par semaine pendant un mois : c’est le délai qui permet de voir naître une génération, s’il y avait quelque chose à voir.',
          'Un convalescent rentre chez lui ? Préparez sa chambre avant son arrivée plutôt que de la bouleverser ensuite. Draps propres, table de nuit dégagée, matelas contrôlé. Si une infestation existe déjà, dites-le à l’équipe qui organise le retour et à nous : nous privilégions le froid ou la vapeur autour du lit et cherchons avec la famille l’horaire le moins éprouvant. Le médecin reste l’interlocuteur pour toute réaction de peau.',
        ],
      },
      {
        t: 'Un appartement vide entre deux occupants : ce que cache le silence',
        paras: [
          'L’Insee compte 1 120 logements vacants dans la commune. Succession, travaux, location en attente : les volets restent clos, un sommier demeure au milieu de la chambre. On suppose qu’il n’y a plus rien à craindre. Un adulte peut pourtant patienter plusieurs mois sans repas, au fond d’une fente, et se réveiller à l’arrivée du premier dormeur.',
          'Avant de relouer, sortez le lit de l’équation. Examinez-le, traitez-le ou emballez-le pour l’évacuer, avec une étiquette bien visible. Passez ensuite les plinthes à la lampe, y compris dans la penderie. Notre page consacrée à la [cryogénie](/services/cryogenie-punaises-de-lit) montre comment une literie est traitée sur place. Si les murs sont à refaire, faites confirmer l’absence d’insecte avant l’enduit. Une chienne ou un chien dressé peut compléter la recherche dans des pièces nues ; cette détection se demande sur devis.',
          'Le nouvel occupant, de son côté, gagne à dormir la première semaine sur un drap clair, lit éloigné du mur. Il signale tout de suite un indice, avec l’heure et une image. Chacun protège ainsi l’autre : le bailleur prouve sa bonne foi, le locataire ne porte pas seul une histoire commencée avant lui. Pourquoi un problème réapparaît, c’est l’objet de [ce guide](/blog/punaises-de-lit-reviennent-apres-traitement).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traiter des punaises de lit au Kremlin-Bicêtre entre deux gardes : le programme',
    intro: 'Situation type : une infirmière vit seule dans un deux-pièces, travaille trois nuits par semaine et découvre des taches sur son rideau.',
    etapes: [
      { t: '8 h 30, retour de nuit', x: 'Elle photographie l’ourlet, envoie l’image et part dormir. Dans son lit, comme d’habitude, pour ne pas ouvrir un second front au salon.' },
      { t: 'L’échange', x: 'Nous confirmons l’espèce, demandons la surface et ses jours de repos. Le devis arrive par écrit, avec les deux visites et le total.' },
      { t: 'Le jour de repos', x: 'Lessives à 60 °C, rideau laissé en place, uniforme propre rangé à part. Trois sacs suffisent ; l’armoire entière n’a pas à bouger.' },
      { t: 'La première séance', x: 'En fin de journée, froid sur le lit et le fauteuil, vapeur sur la tringle et la plinthe. Elle voit chaque cachette avant de signer.' },
      { t: 'La seconde séance', x: 'Placée dix à quinze jours après, sur un autre jour sans garde. Elle vise les larves venues au monde dans l’intervalle.' },
      { t: 'Les mois suivants', x: 'Elle garde une habitude : une minute de lecture du drap au moment de le changer. L’attestation est classée, la garantie reste ouverte pendant un an.' },
    ],
  },
  choisir: {
    titre: 'Au Kremlin-Bicêtre, comment repérer une entreprise fiable contre les punaises de lit ?',
    intro: 'Une nuit blanche rend impatient, et l’urgence pousse à accepter la première voix aimable. Gardez cette fiche près du téléphone. Une société de désinsectisation sérieuse coche les six cases sans détour.',
    criteres: [
      { t: 'Elle écoute vos horaires', x: 'Soir, samedi, dimanche : nous travaillons 7j/7 et ces créneaux ne sont **pas majorés**. Faites-le inscrire si vous voulez être tranquille.' },
      { t: 'Elle annonce, puis elle vient', x: 'Le prix est connu avant le trajet. **290 € TTC** au départ pour un studio ou un T1, devis gratuit pour toute autre surface.' },
      { t: 'Elle montre son certificat', x: 'L’exterminateur qui sort un insecticide professionnel doit détenir le **Certibiocide**. Vérifiez le nom, pas le logo.' },
      { t: 'Elle explique ses limites', x: 'Un voisin non contrôlé, un meuble réintroduit : on doit vous dire ce qui pourrait compromettre le résultat, et comment l’éviter.' },
      { t: 'Elle revient', x: 'Deux passages compris, séparés de dix à quinze jours. La seconde date s’écrit sur votre planning dès la première rencontre.' },
      { t: 'Elle laisse un dossier', x: 'Facture, attestation, conditions de la garantie d’un an. De quoi répondre à un syndic, une agence ou un employeur.' },
    ],
  },
  faq: [
    { q: 'Une punaise de lit peut-elle piquer en plein jour ?', a: 'Oui, si quelqu’un dort à ce moment-là dans une pièce sombre. Elle sort surtout la nuit parce que nous dormons la nuit. Les personnes en horaires décalés peuvent donc être piquées pendant leur repos de journée. La recherche reste identique : coutures, sommier, tête de lit, puis rideau occultant et plinthe la plus proche.' },
    { q: 'Je suis infirmier et j’ai des punaises : puis-je continuer à travailler ?', a: 'En principe oui, car avoir l’insecte chez soi n’est pas une maladie. Suivez les consignes de votre établissement, prévenez votre encadrement et gardez vos affaires dans un sac fermé. Portez des vêtements lavés à 60 °C, rangés hors de la chambre. Faites traiter votre logement sans attendre, en indiquant vos jours de repos pour caler les visites.' },
    { q: 'Le syndic peut-il m’obliger à ouvrir mon appartement ?', a: 'Il ne peut pas entrer sans votre accord dans un logement privé. Il peut en revanche vous écrire, proposer une visite et rappeler le règlement de copropriété. Accepter un contrôle vous protège aussi : un appartement voisin infesté peut vous toucher. Demandez la date, le nom de l’entreprise et le but précis de la visite.' },
    { q: 'Un hôtel doit-il me rembourser si j’y ai été piqué ?', a: 'Rien n’est automatique : tout dépend des preuves et de l’échange avec l’établissement. Photographiez l’insecte ou les traces, prévenez la réception avant de partir et demandez une réponse écrite. Gardez la facture. Une fois rentré, lavez le linge à 60 °C et surveillez votre lit. Un signalement rapide aide aussi les clients suivants.' },
    { q: 'Quel fauteuil choisir quand on a déjà eu des punaises ?', a: 'Un modèle à structure apparente, avec coussins amovibles et housses lavables à 60 °C. Vous verrez les assemblages d’un seul regard. Évitez les assises entièrement capitonnées tant que la surveillance n’est pas terminée. Attendez le second passage avant de faire entrer un meuble neuf, puis placez-le à distance du lit pendant quelques semaines.' },
    { q: 'Faut-il désinfecter après un traitement contre les punaises de lit ?', a: 'Non, ce n’est pas nécessaire : un désinfectant vise les microbes, pas l’insecte. Attendez les consignes du technicien avant de laver les plinthes ou les fentes, surtout si un insecticide y a été posé. Vous pouvez en revanche aspirer les mues, nettoyer les taches du sommier et changer les draps selon le calendrier convenu.' },
  ],
}
export default plus
