import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77337',
  signes: {
    titre: 'À quoi ressemblent les punaises de lit dans un logement de Noisiel ? Six preuves en images',
    intro: 'Au Luzard comme au bord de la Marne, on commence par le même meuble : celui où l’on dort. Prévoyez dix minutes, un bon éclairage et un téléphone chargé. Chaque photo ci-dessous a son équivalent quelque part autour de votre matelas.',
    items: [
      'Un copeau de chocolat noir avec des pattes, voilà l’image la plus juste. Dans un studio, rabattez l’assise du convertible et regardez les ressorts, puis la barre du milieu.',
      'Plus claires, plus petites, elles muent en laissant derrière elles une enveloppe vide. On en trouve au fond des glissières, avec les miettes et les élastiques perdus.',
      'Une ponte ressemble à un dépôt de sucre qui refuserait de fondre. Le bout du doigt ne la décolle pas : passez une lampe sous les lattes et au revers des renforts.',
      'Des taches brunes sur l’angle d’une taie, sur le papier peint, au bord d’une prise. Dans un immeuble des **Deux-Parcs**, notez de quel mur il s’agit : cela compte.',
      'Quelques boutons sur une cheville peuvent venir de n’importe où. Quand frère et sœur se plaignent le même matin, inspectez les deux couchettes, celle du haut comprise.',
      'Un angle sombre où tout se mêle, vivants et débris. Dans une maison de brique de la **cité ouvrière**, éclairez la jonction entre l’escalier et la chambre.',
    ],
  },
  chiffres: {
    titre: 'Noisiel, ville de studios et de longs baux : les chiffres qui comptent face aux punaises de lit',
    intro: 'Deux villes se superposent dans ces tableaux. La première ne déménage pas. La seconde, faite de petites surfaces, vient d’apparaître. Le recensement ne parle jamais d’insectes, mais il montre où les conseils habituels tombent à côté.',
    lignes: [
      { i: 'Logements d’une pièce', v: '1 065, contre 479 en 2012', x: 'Le lit y voisine avec la cuisine et le bureau : on ne peut pas « isoler la chambre », il faut penser autrement.' },
      { i: 'Ménages d’une personne', v: '2 872, contre 1 456 en 2012', x: 'Personne pour regarder votre dos ni votre côté du lit. L’appareil photo remplace le conjoint.' },
      { i: 'Logements achevés de 1971 à 1990', v: '4 291, soit 66,5 %', x: 'Deux tiers du parc sortis de terre avec la ville nouvelle : mêmes plans, mêmes gaines, mêmes points faibles.' },
      { i: 'Ancienneté moyenne en logement HLM', v: '17,9 ans', x: 'Des enfants y ont grandi, les armoires s’en souviennent : la préparation se fait par étapes, pas en une nuit.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '19,5 ans', x: 'Ceux qui ont vu grandir le quartier connaissent les travaux passés, donc les murs qui communiquent.' },
      { i: 'Locataires', v: '3 668, soit 54,2 % des ménages', x: 'Leur bailleur doit être informé par écrit dès la découverte, avant même le choix d’une méthode.' },
      { i: 'Couples avec enfants', v: '1 802, soit 26,4 % des ménages', x: 'Une chambre pour deux ou trois enfants : quand l’un se gratte, les autres lits passent à la lampe.' },
      { i: 'Habitants de 15 à 24 ans', v: '2 421, soit 15,1 %', x: 'L’âge du premier logement ailleurs, et des retours du dimanche avec un sac de linge.' },
      { i: 'Logements vacants', v: '149, contre 194 en 2017', x: 'Peu de portes restent closes : entre deux occupants, le temps d’inspection est court, il se réserve.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun', x: 'La famille de passage dort dans votre séjour. Le couchage déplié mérite un coup d’œil avant et après.' },
    ],
    note: 'Insee, recensement de la population 2023 et capacité d’hébergement au 1er janvier 2026. La taille ou l’âge d’un logement ne disent pas s’il est touché. Le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) rassemble, lui, les études consacrées à l’insecte.',
  },
  logements: {
    titre: 'Punaises de lit à Noisiel : six portraits de logements et la réponse qui va avec',
    intro: 'Un plan de vingt mètres carrés et une maison ouvrière n’imposent pas les mêmes gestes. Repérez-vous, puis lisez la troisième information de la ligne : c’est la méthode de départ.',
    lignes: [
      { l: 'Studio du Luzard, une pièce pour tout faire', risque: 'Convertible, bureau collé au lit, rideaux longs', methode: '**Cryogénie** du couchage aux rideaux, vapeur au pied des murs', preparer: 'Garder un sac pour le propre, un autre pour ce qui doit être lavé' },
      { l: 'Quatre-pièces familial des Deux-Parcs', risque: 'Lits superposés, canapé d’angle, gaine', methode: 'Protocole **mixte**, logements voisins inspectés', preparer: 'Prévenir le bailleur et dresser la liste des lits' },
      { l: 'Maison de brique de la cité ouvrière', risque: 'Escalier de bois, plinthes, mur partagé', methode: '**Vapeur sèche** marche par marche, froid sur la literie', preparer: 'Dégager l’escalier, décrocher les manteaux du palier' },
      { l: 'Appartement occupé depuis vingt ans au Bois-de-la-Grange', risque: 'Sommier d’origine, placards comblés, tapis', methode: 'Vapeur et froid en suivant un ordre de priorité', preparer: 'Trier la chambre seule, laisser le séjour pour plus tard' },
      { l: 'Séjour où dort un parent de passage', risque: 'Matelas roulé, banquette, dessous de tapis', methode: 'Neige carbonique sur les textiles, contrôle des chambres', preparer: 'Laisser le matelas déroulé, ne pas le ranger au placard' },
      { l: 'Petit logement entre deux locataires', risque: 'Meuble laissé, prises, angle de l’ancien lit', methode: 'Inspection à vide, vapeur si des traces apparaissent', preparer: 'Prévoir la visite avant l’état des lieux d’entrée' },
    ],
    fin: 'Ces repères ne valent pas diagnostic : un même immeuble peut réunir quatre situations sur un palier. Envoyez une image du couchage et l’étage, nous affinerons. Pour comprendre pourquoi un studio et un quatre-pièces n’ont pas le même coût, consultez les [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Noisiel : sept chapitres pour comprendre les punaises de lit et reprendre la main chez soi',
    intro: 'La ville a été bâtie autour d’une usine, puis d’une gare. Elle abrite aujourd’hui des familles installées depuis longtemps et des habitants arrivés avec deux valises. À chacun son chapitre, exemples types compris.',
    blocs: [
      {
        t: 'La chaîne de production : comprendre l’insecte comme on visite une usine',
        paras: [
          'Au bord de la Marne, la chocolaterie transformait des fèves en tablettes, poste après poste. La punaise de lit travaille de la même façon, à son échelle. Premier poste, l’œuf : un millimètre, sept à quinze jours d’attente. Viennent ensuite cinq stades de larve, chacun séparé du suivant par une mue. Au bout, un adulte de 5 à 7 mm. **Un mois environ suffit à faire tourner la ligne**, entre 21 et 27 °C, c’est-à-dire dans une chambre ordinaire.',
          'Cette cadence explique presque tout, y compris le calendrier d’un traitement des punaises de lit. Pourquoi l’on se croit débarrassé après une grande lessive, puis plus du tout trois semaines plus tard. Pourquoi une bombe, qui touche les insectes de sortie, laisse la réserve intacte. Et pourquoi nos interventions vont par deux : la première arrête l’atelier, la seconde, dix à quinze jours après, attrape ceux qui étaient encore en fabrication.',
          'Retenez aussi le chiffre de la matière première. Une femelle peut pondre de 200 à 500 œufs au cours de sa vie. Plus vous signalez tôt, plus la ligne est courte, moins il y a de recoins à reprendre. Si vous aimez les schémas, le [cycle de vie de la punaise de lit](/blog/cycle-de-vie-punaise-de-lit) est détaillé dans un article illustré, stade après stade.',
        ],
      },
      {
        t: 'Vingt mètres carrés : quand la chambre est aussi la cuisine et le bureau',
        paras: [
          'Le nombre de logements d’une pièce a plus que doublé à Noisiel depuis 2012. Or presque tous les conseils supposent une chambre avec une porte. Dans un studio, il n’y a pas d’ailleurs où poser les affaires. Créez donc des zones. **Un coin sain, un coin à traiter**, séparés par le seul espace carrelé, en général l’entrée ou la salle d’eau.',
          'Le coin sain accueille ce qui a été lavé à 60 °C et enfermé aussitôt, le sac de cours ou de travail, le manteau. Le reste ne bouge pas. Dégagez trente centimètres autour du couchage, relevez les rideaux, glissez les câbles hors du sommier. Le bureau collé au lit s’écarte d’une main ; ses pieds et son dessous seront inspectés comme ceux d’un chevet.',
          'Pensez aussi en hauteur : étagère au-dessus du lit, patères, rideau de penderie. Tout ce qui pend près de l’oreiller fait partie du couchage. La petite surface a un avantage. Le traitement des punaises de lit couvre tout le logement pendant la même visite, sans pièce oubliée. Un studio ou un T1 commence à 290 € TTC, avec les deux passages. Vous n’avez pas besoin de louer un box ni de vider vos placards dans la voiture d’un ami : déplacer les objets vous coûterait plus de soucis que le traitement lui-même. Un [sommier traité à la cryogénie](/blog/cryogenie-punaises-de-lit-sommier) vous donnera une idée du résultat.',
        ],
      },
      {
        t: 'Dix-huit ans au même étage : alléger la chambre sans y laisser son dos',
        paras: [
          'Un locataire HLM noisiélien occupe son logement depuis 17,9 ans en moyenne. Il y a élevé des enfants, gardé des souvenirs, empilé des couettes. Quand on lui remet une liste de préparation de deux pages, il renonce. C’est humain. Commencez plutôt par une question : **qu’est-ce qui touche votre lit ?** Les couvertures, le tapis, la pile de magazines, la boîte dessous. Rien d’autre pour ce soir.',
          'Le lendemain, une seule porte de placard, celle qui se trouve face à l’oreiller. Un sac, un nœud, une étiquette « à laver » ou « lavé ». À ce rythme, une chambre se prépare en trois ou quatre soirées, avec des pauses. Si un genou ou une épaule vous limite, dites-le quand vous appelez : nous conviendrons ensemble de ce que le technicien déplace.',
          'Les enfants devenus grands peuvent aider, à une condition. Qu’ils n’emportent rien chez eux pour « faire de la place ». Les albums photo, les peluches de naissance ou la couverture de grand-mère resteront dans la pièce jusqu’à la seconde visite. Un traitement des punaises de lit se passe bien mieux dans une chambre dégagée à moitié que dans un appartement retourné par la panique. Et si le bailleur organise un contrôle de l’étage, demandez la date par écrit : vous saurez combien de soirées il vous reste.',
        ],
      },
      {
        t: 'Rendez-vous à la gare : acheter entre particuliers sans rapporter un passager',
        paras: [
          'Une annonce, un message, un échange devant le RER. Le Luzard voit passer des lampes, des poussettes, des sacs entiers de vêtements d’enfant. La transaction dure deux minutes, trop peu pour examiner quoi que ce soit. Demandez les photos avant, et précisez lesquelles : **le dessous, l’arrière, l’intérieur des coutures**. Un vendeur honnête s’exécute ; un silence vous renseigne tout autant. Demandez enfin dans quelle pièce se trouvait l’objet : une lampe de salon et une lampe de chevet n’ont pas eu le même voisinage.',
          'Sur place, prenez l’objet au-dessus du sol, tournez-le, tapotez-le contre votre paume. Pour les textiles, demandez un sac fermé et n’y mettez pas la main dans la rame. Chez vous, le lot reste dans l’entrée. Les vêtements passent directement à 60 °C, sans séjour sur une chaise. Une poussette se déhousse, une peluche va au congélateur 72 heures au moins, à −20 °C.',
          'Certains achats ne valent pas le risque. Un matelas, un surmatelas ou un sommier tapissier dont vous ignorez l’histoire coûtera peut-être plus cher qu’un neuf au bout du compte. Et si vous vendez à votre tour, soyez celui que vous auriez aimé rencontrer : annoncez qu’un traitement a eu lieu, montrez l’attestation. L’acheteur appréciera, et votre conscience aussi.',
        ],
      },
      {
        t: 'Trois enfants, une chambre : organiser la recherche comme un jeu de piste',
        paras: [
          'Un lit superposé, un matelas tiroir, des peluches en garnison. Dans une chambre partagée, le premier enfant piqué n’est pas forcément celui dont le lit abrite l’insecte. La punaise se déplace d’un dormeur à l’autre et certains ne réagissent pas. Inspectez donc **tous les couchages le même après-midi**, y compris celui du frère qui dort « comme un loir ».',
          'Confiez un rôle à chacun. L’aîné tient la lampe, le deuxième compte les vis, le petit met ses doudous dans un sac pour leur « voyage au pôle Nord », c’est-à-dire au congélateur. Le ton compte : un enfant qui a peur de son lit dort mal bien après la fin du problème. Expliquez que l’insecte est embêtant, qu’il ne transmet pas de maladie connue, qu’un spécialiste s’en occupe.',
          'Ne redistribuez pas les places pour la nuit. Un enfant dans le lit des parents, un autre au salon, et l’on se retrouve avec trois pièces à surveiller. Le traitement des punaises de lit dans une chambre d’enfants peut se faire au froid et à la vapeur, sans insecticide. Si vous hésitez entre punaise et autre démangeaison, notre comparatif [gale ou punaises de lit](/blog/gale-ou-punaises-de-lit-difference) vous aidera à savoir quand consulter un médecin.',
        ],
      },
      {
        t: 'Le grand départ : équiper le premier studio d’un fils ou d’une fille',
        paras: [
          'À dix-neuf ans, on quitte Noisiel avec le vieux matelas, la couette de l’internat et la lampe du grenier. Le coffre est plein, l’ambiance joyeuse. Prenez une demi-heure la semaine d’avant. Tout ce qui part a dormi quelque part : vérifiez-le ici, chez vous, avec de la lumière et du temps, plutôt que là-bas dans un escalier. **Un départ propre protège deux logements d’un coup.**',
          'Glissez dans les cartons une housse de matelas claire, un rouleau de sacs, un ruban adhésif transparent et ce conseil : photographier la literie fournie avant de faire le lit. Un jeune locataire hésite à se plaindre, craint de déranger, attend les vacances. Dites-lui que vous préférez un message à minuit pour rien plutôt qu’un silence de deux mois.',
          'Reste le retour du dimanche. Le sac de linge arrive, s’ouvre sur le lit de l’ancienne chambre, et les habits se mélangent à ceux de la maison. Changez l’itinéraire : du sac à la machine, sans étape. Si son logement est touché, qu’il continue à y dormir et qu’il vienne déjeuner sans bagage. C’est moins triste qu’il n’y paraît, et cela dure quelques semaines. Pensez à demander des nouvelles du logement, pas seulement des examens.',
        ],
      },
      {
        t: 'Retrouver le sommeil : après l’insecte, l’inquiétude',
        paras: [
          'On en parle peu, et c’est dommage. Le technicien est passé, les traces ont disparu, mais vous allumez encore la lumière à trois heures du matin pour un pli de drap. Cette vigilance est normale au début. Donnez-lui un cadre : **un contrôle par semaine, à heure fixe, de jour**, puis on referme la chambre et l’on passe à autre chose.',
          'Appuyez-vous sur des faits simples. Un drap blanc sans point nouveau. Une housse claire sans tache. Aucun insecte sous l’adhésif. Notez-les dans votre téléphone, une ligne à chaque fois. Au bout d’un mois de lignes identiques, vous aurez une preuve plus solide que n’importe quel discours. Et si une piqûre vous réveille, regardez avant de conclure : l’été, au bord de la Marne, les moustiques aussi ont faim.',
          'Ne restez pas seul avec un vrai doute, cependant. La garantie d’un an sert précisément à cela : si une punaise réapparaît dans une pièce traitée, nous revenons. Appelez dès la première photo, sans attendre d’en avoir dix. Pour savoir ce qui est normal dans les semaines qui suivent, lisez [combien de temps faut-il pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Noisiel : le parcours d’un studio du Luzard, jour après jour',
    intro: 'Exemple type : un locataire de vingt-six ans, une seule pièce, un convertible, un bureau, deux semaines de démangeaisons. Suivons-le.',
    etapes: [
      { t: 'Jour 1 : la preuve', x: 'Il ouvre le convertible en grand, voit des taches au pli, capture un insecte sous un adhésif. Deux photos partent, l’une vers nous, l’autre vers son propriétaire.' },
      { t: 'Jour 2 : le devis', x: 'Surface, étage, type de canapé, âge de l’immeuble : quatre réponses suffisent. Il reçoit un prix écrit, couvrant la pièce entière et les deux visites.' },
      { t: 'La veille : les deux zones', x: 'Linge à 60 °C, puis en sacs dans la salle d’eau. Le reste demeure à sa place. Il dort une dernière fois dans son lit, comme d’habitude.' },
      { t: 'La première visite', x: 'Froid sur le convertible, les rideaux et la chaise rembourrée ; vapeur le long des plinthes et autour des prises. L’origine probable lui est expliquée, plan du studio à l’appui.' },
      { t: 'La deuxième visite', x: 'Entre dix et quinze jours plus tard. La chaîne s’arrête là : les larves sorties entre-temps sont cherchées dans les mêmes plis et les mêmes fentes.' },
      { t: 'La suite', x: 'Une attestation pour le propriétaire, une garantie d’un an, un contrôle personnel chaque dimanche matin. Au bout de quelques semaines, il oublie d’y penser.' },
    ],
  },
  choisir: {
    titre: 'Noisiel : à quoi reconnaît-on une entreprise fiable contre les punaises de lit ?',
    intro: 'Aux réponses qu’elle donne quand rien ne presse. Voici six points sur lesquels nous acceptons d’être jugés, et que vous pouvez opposer à n’importe quelle proposition.',
    criteres: [
      { t: 'Le premier contact est utile', x: 'En trois minutes, vous devez savoir si votre photo montre une punaise ou autre chose. Une réponse honnête peut être : « Non, ce n’est pas ça. »' },
      { t: 'Le prix précède la visite', x: 'Notre repère est public : **290 € TTC** pour débuter, studio ou T1. Tout logement plus vaste fait l’objet d’un devis gratuit, lisible, pièce par pièce.' },
      { t: 'Le cycle de l’insecte est respecté', x: 'Une société de désinsectisation qui promet un résultat en une seule fois oublie les œufs. Les deux passages, à dix ou quinze jours d’écart, doivent être compris.' },
      { t: 'La certification se vérifie', x: 'Le **Certibiocide** concerne la personne qui manipule le produit. Demandez-le au technicien présent chez vous, pas seulement au standard.' },
      { t: 'Le matériel correspond au logement', x: 'Un exterminateur venu avec du froid, de la vapeur et un produit de précision peut adapter son travail à une chambre d’enfant comme à un escalier de bois.' },
      { t: 'La relation continue après', x: 'Garantie d’un an, attestation, numéro joignable. Une urgence un dimanche ? Le tarif reste celui de la semaine, et la réponse aussi.' },
    ],
  },
  faq: [
    { q: 'Comment traiter des punaises de lit dans un studio où l’on ne peut rien déplacer ?', a: 'On traite toute la pièce en une fois. Séparez simplement le linge propre, lavé à 60 °C et enfermé, du reste, puis écartez le lit du mur. Le technicien travaille autour des meubles, avec le froid pour les textiles et la vapeur pour les bas de murs. Vous n’avez besoin ni d’un box ni de stocker vos affaires chez un ami.' },
    { q: 'Mon fils étudiant a des punaises : peut-il rentrer le week-end à Noisiel ?', a: 'Il vaut mieux qu’il continue à dormir dans son logement jusqu’au second passage. S’il doit venir, qu’il apporte le minimum, dans un sac vidé directement dans la machine à 60 °C. Ses vêtements restent hors des chambres, y compris la sienne. Vérifiez ensuite le lit utilisé pendant plusieurs semaines, et prévenez son bailleur si rien n’a été engagé.' },
    { q: 'Pourquoi un seul de mes enfants est-il piqué alors qu’ils partagent la chambre ?', a: 'Parce que tout le monde ne réagit pas de la même façon, et parce que l’insecte choisit le dormeur le plus accessible. L’enfant sans bouton peut aussi avoir été piqué sans marque visible. Contrôlez chaque couchage : matelas, cadre, échelle, tiroir. Le traitement concerne la chambre dans son ensemble, pas seulement le lit de celui qui se gratte.' },
    { q: 'Les travaux du quartier du Luzard peuvent-ils faire sortir des punaises de lit ?', a: 'Un chantier de voirie ou de façade n’a pas d’effet direct : la punaise vit près des lits, pas dans le sol. Des travaux dans un logement occupé, en revanche, peuvent déranger une colonie déjà installée derrière une plinthe. Si un artisan découvre des insectes, faites arrêter le démontage dans cette pièce et envoyez-nous une photo.' },
    { q: 'Faut-il vider tous les placards avant le passage du technicien ?', a: 'Non, pas par principe. Nous nous intéressons d’abord au lit et à ce qui se trouve autour. Un placard éloigné, sans trace, peut rester plein. Celui qui touche la tête de lit sera examiné, donc préparez-le en premier, en sacs fermés. La consigne exacte dépend des photos : attendez-la avant de vous lancer dans un grand déballage.' },
    { q: 'Peut-on utiliser le local à vélos ou la cave pour isoler un matelas ?', a: 'Non. Vous transporteriez le problème à travers l’immeuble sans le régler, et un adulte peut y patienter plusieurs mois. Gardez le matelas dans la pièce : il sera traité au froid, sur place. S’il doit vraiment être jeté, enveloppez-le hermétiquement avant de franchir la porte et inscrivez dessus qu’il ne doit pas être récupéré.' },
  ],
}
export default plus
