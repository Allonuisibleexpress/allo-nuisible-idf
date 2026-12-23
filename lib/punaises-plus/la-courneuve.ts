import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93027',
  signes: {
    titre: 'La Courneuve : six images pour savoir si ce sont bien des punaises de lit',
    intro: 'Montrez ces photos à toute la maisonnée, enfants compris : plusieurs paires d’yeux valent mieux qu’une. Sous chacune, un endroit précis à vérifier dans un appartement ou une maison d’ici.',
    items: [
      'Six pattes, deux antennes, un dos rouille et plat. Elle marche vite dès qu’on soulève sa cachette : prenez la photo avant d’appuyer dessus. Commencez par le lit le plus proche du radiateur.',
      'Les jeunes ressemblent à l’adulte en miniature, en plus pâle. Quand un matelas est posé au sol, elles se tiennent dessous, près du bord, où la moquette garde la chaleur.',
      'La femelle en dépose 200 à 500 au cours de sa vie. Ouvrez les fermetures éclair des housses de coussin : leurs replis en gardent une rangée.',
      'Une salissure de mouche reste isolée, celles-ci se suivent. Dans une chambre à plusieurs lits, comparez les murs : le plus taché désigne le couchage à traiter en priorité.',
      'Le visage, les mains, les épaules : tout ce qui sort de la couverture. Chez un tout-petit, un bouton peut gonfler davantage, montrez-le à un médecin si la peau s’abîme.',
      'Ne cherchez pas un nid comme celui des fourmis. C’est plutôt un attroupement, dans une vis creuse, un **angle de sommier** ou le revers d’un tapis roulé.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à La Courneuve : neuf chiffres pour comprendre comment on y dort',
    intro: 'Ici, l’Insee décrit d’abord des logements bien remplis. C’est cette donnée, plus que l’âge des murs, qui guide l’organisation d’une intervention.',
    lignes: [
      { i: 'Pièces par personne chez les arrivants récents', v: '0,9', x: 'Moins d’une pièce chacun, en moyenne. Le salon peut alors servir de chambre une partie du temps : son canapé compte comme un lit.' },
      { i: 'Couples avec enfants', v: '5 942 ménages, 26 196 personnes', x: 'C’est la première forme de foyer de la ville. Un planning de lessive aide davantage qu’une grande lessive.' },
      { i: 'Ménages d’une personne', v: '4 426, soit 27,4 %', x: 'Un peu plus d’un foyer sur quatre. Le lit unique simplifie la recherche, l’isolement complique l’alerte.' },
      { i: 'Trois-pièces', v: '5 719, soit 35,3 %', x: 'Le format le plus répandu : deux chambres, un séjour, un couloir étroit où tout le monde passe.' },
      { i: 'Locataires', v: '72,0 % des ménages', x: 'La demande de traitement transite par un propriétaire ou un bailleur. Datez votre premier message.' },
      { i: 'Ancienneté moyenne des locataires', v: '10,6 ans', x: 'Dix ans dans le même appartement, et des armoires que l’on n’a pas bougées depuis le premier jour : éclairez derrière.' },
      { i: 'Jeunes de 15 à 24 ans', v: '7 025, soit 14,9 % des habitants', x: 'Lycée, études, premiers départs : ils circulent avec un sac, une couette, un lit démontable.' },
      { i: 'Immeubles de 2006 à 2020', v: '3 425 résidences principales, soit 21,3 %', x: 'Un cinquième du parc date de ces quinze années. Les meubles qui y entrent, eux, ont parfois vécu ailleurs.' },
      { i: 'Constructions de 1919 à 1945', v: '1 750, soit 10,9 %', x: 'Les maisons des Quatre-Routes appartiennent à cette période. Escaliers cirés et cloisons de plâtre réclament une main légère.' },
    ],
    note: 'Ces valeurs sont celles du recensement de 2023 publié par l’Insee. L’institut ne compte aucun hôtel dans la commune au 1er janvier 2026. Un logement très occupé n’est pas un logement infesté : il demande juste plus de méthode. Voir aussi les [chiffres nationaux sourcés](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à La Courneuve : le traitement adapté à votre type de logement',
    intro: 'Un même insecte, mais pas les mêmes contraintes selon qu’on vit à six dans une barre ou seul dans une chambre meublée. Voici comment nous procédons.',
    lignes: [
      { l: 'Appartement des 4000 à deux ou trois chambres', risque: 'Lits rapprochés, matelas d’appoint, séjour', methode: 'Protocole **mixte**, tous les couchages le même jour', preparer: 'Compter les couchages réels, prévenir le gardien' },
      { l: 'Chambre en résidence étudiante', risque: 'Lit scellé, bureau, étagère au-dessus de l’oreiller', methode: '**Neige carbonique**, sans produit dans la pièce', preparer: 'Avertir la direction, laisser les affaires dans la chambre' },
      { l: 'Maison Art déco des Quatre-Routes', risque: 'Chambres à l’étage, placards d’angle, parquet', methode: 'Vapeur sèche à faible débit sur les bois vernis', preparer: 'Protéger les bibelots, ouvrir les placards' },
      { l: 'Logement neuf du quartier de la Gare', risque: 'Canapé d’angle, lit coffre, plinthes clipsées', methode: '**Cryogénie** sur le mobilier, contrôle des plinthes', preparer: 'Vider le coffre du lit dans des sacs' },
      { l: 'Appartement où l’on héberge un proche', risque: 'Banquette, valises, pile de couvertures', methode: 'Froid sur la banquette et les bagages', preparer: 'Garder les bagages fermés jusqu’à la visite' },
      { l: 'Studio meublé loué', risque: 'Sommier fourni, rideaux lourds, fauteuil', methode: 'Froid et vapeur, constat pour le propriétaire', preparer: 'Photographier l’état du mobilier fourni' },
    ],
    fin: 'Pour un T1 ou un studio, le premier prix est de **290 € TTC**. Pour une famille, indiquez le nombre de personnes et de lits : le devis est gratuit et ne vous engage pas. Les explications sont réunies sur la page [prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Guide courneuvien : héberger, voyager, étudier, partager une chambre sans punaises de lit',
    intro: 'On parle ici de générosité et de débrouille : on loge un cousin, on se prête une valise, on se passe des vêtements. Rien à changer sur le fond. Tout se joue dans la manière.',
    blocs: [
      {
        t: 'Quatre enfants dans une chambre : le plan de nuit',
        paras: [
          'Deux lits superposés, un couloir de cinquante centimètres, une armoire qui ferme mal. Dans cette configuration, reculer chaque lit du mur est impossible. Inutile de culpabiliser. Choisissez une seule action efficace : **supprimer les ponts**. Un drap qui pend sur le lit du dessous, une guirlande, une écharpe accrochée au montant relient les couchages entre eux. Rentrez, décrochez, repliez.',
          'Numérotez les lits et donnez à chacun son sac de linge, d’une couleur différente. Le lundi, le sac bleu ; le mercredi, le rouge. En étalant ainsi les lavages à 60 °C, la machine suit, et l’on sait toujours quel couchage a été vérifié. Un matelas posé au sol se relève le matin contre le mur, face visible vers la pièce.',
          'Quand le technicien vient, il traite la chambre comme un ensemble : montants, échelles, lattes, bas d’armoire. Prévoyez que les enfants soient à l’école ou chez une voisine durant la visite, puis faites-leur montrer leur lit au retour. Ils retrouvent leur place et leurs repères, ce qui compte autant que le résultat. Pour un petit de moins de deux ans, nos réponses sont dans [punaises de lit et bébé](/blog/punaises-de-lit-bebe). Si un seul se gratte, ne l’éloignez surtout pas dans le séjour. Il y serait suivi, et le canapé deviendrait le cinquième lit à traiter.',
        ],
      },
      {
        t: 'Héberger un proche quelques semaines, sans gêne ni imprudence',
        paras: [
          'Un neveu qui commence un emploi, une sœur entre deux logements : la banquette du salon se déplie et la question des bagages paraît déplacée. Elle ne l’est pas, si vous la posez à tout le monde de la même façon. « Chez nous, les sacs passent d’abord par la salle de bains. » Une règle de maison ne vise personne.',
          'Proposez une première machine dès l’arrivée. C’est un geste d’accueil autant qu’une précaution. Prêtez un drap clair, dégagez un tiroir, et laissez les valises vides **hors de la pièce où l’on dort**, sur le balcon ou dans un placard d’entrée, fermées. L’hôte dispose alors d’un vrai coin à lui, et vous d’une banquette facile à examiner.',
          'Au bout de deux semaines, ouvrez ce couchage ensemble. S’il y a des taches, personne n’accuse personne : l’insecte a pu entrer par l’un ou se trouver là avant l’autre. Un traitement des punaises de lit limité à un séjour reste rapide à organiser. En revanche, demander à l’hébergé de partir ailleurs avec ses affaires déplacerait le problème chez un troisième parent. Pensez aussi à la literie que vous lui avez prêtée : elle se lave en même temps que la sienne, et la banquette se referme une fois sèche. Gardez-le au même endroit jusqu’au second passage, puis fêtez son installation l’esprit tranquille.',
        ],
      },
      {
        t: 'Deux mois au pays : préparer le départ autant que le retour',
        paras: [
          'Les longs séjours d’été ont une logique particulière. Les valises sont grandes, parfois empruntées à trois familles, et reviennent chargées de tissus et de cadeaux. L’appartement, lui, reste vide des semaines. Contrairement à une idée répandue, cette absence n’affame pas une colonie : un adulte supporte plusieurs mois sans repas.',
          'Avant de partir, contrôlez les lits et changez tous les draps. Vous saurez au retour si un point noir est nouveau. **Une valise prêtée se vérifie dans les deux sens**, à la réception comme à la restitution : doublure, poches, roulettes. Glissez un sac plastique autour des textiles offerts, vous n’aurez pas à tout rouvrir le premier soir.',
          'Le soir de l’arrivée, chacun est épuisé et veut son lit. Autorisez-vous le minimum : les bagages fermés dans la salle d’eau, une tenue propre sortie de l’armoire, et le reste attend le lendemain. Lavez ensuite par paquets, à 60 °C pour ce qui le supporte. Les étoffes brodées ou fragiles peuvent séjourner 72 heures au congélateur, à −20 °C. Surveillez les coutures pendant un mois, la durée qu’il faut environ à un œuf pour donner un adulte dans une chambre chauffée ([le cycle complet](/blog/cycle-de-vie-punaise-de-lit)). Et si vos voisins de voyage découvrent quelque chose, qu’ils vous le disent vite : leur message vaut toutes les loupes.',
        ],
      },
      {
        t: 'La chambre d’étudiant : neuf mètres carrés et un seul coupable possible',
        paras: [
          'Dans une résidence, les murs se ressemblent, les meubles sont vissés et le voisin change chaque année. Quand un locataire s’inquiète, sa première crainte porte sur la caution. Qu’il se rassure : signaler tôt prouve sa bonne foi. Un courriel à la direction, avec une photo et le numéro de la chambre, lance la procédure en deux minutes.',
          'Le mobilier fixe présente un avantage, car il n’y a presque rien à déplacer. Restent trois endroits à scruter : le bord du lit contre le mur, l’arrière du bureau, l’étagère au-dessus de l’oreiller. **Les livres de cours ne partent pas à la poubelle.** Le froid passe sur les tranches sans les mouiller, et les notes de l’année survivent.',
          'Attention au dimanche soir. On rentre chez ses parents avec un sac de linge et l’on repart avec une boîte de repas. Tant que la chambre n’est pas traitée, ce sac doit voyager noué et se vider dans le tambour familial, jamais sur un lit. Prévenez vos parents, même si cela vous coûte ; ils préféreront le savoir. Pour une chambre de cette taille, le traitement des punaises de lit reste court, et le mobilier scellé n’a pas à être démonté. Enfin, évitez d’aller dormir chez un camarade « en attendant ». Deux chambres atteintes au lieu d’une, et c’est tout le couloir qu’il faudra visiter la semaine suivante.',
        ],
      },
      {
        t: 'Poudres, huiles, ampoules : les remèdes qui circulent dans l’escalier',
        paras: [
          'Chacun a le sien. La voisine du deuxième jure par l’huile de lavande, un collègue par une poudre blanche, une vidéo conseille de surchauffer la pièce. Ces recettes ont un point commun : elles soulagent celui qui agit, pas celui qui dort. Une odeur forte peut détourner quelques insectes d’un drap ; elle les envoie alors dans la plinthe d’à côté.',
          'La terre de diatomée mérite une mention à part. Cette poudre minérale abîme la carapace des insectes qui la traversent, mais lentement, et à condition de rester sèche. Répandue à pleines poignées sous un lit d’enfant, elle vole et se respire. Nous en parlons [dans un article détaillé](/blog/terre-de-diatomee-punaises-de-lit). Quant aux produits **interdits à la vente**, encore proposés sous le manteau, refusez-les net : [le Sniper 1000](/blog/insecticide-interdit-sniper-1000-danger) met en péril ceux qui respirent dans la pièce, pas seulement les insectes.',
          'Que faire, alors, en attendant le rendez-vous ? Laver, aspirer les coutures, jeter le sac dehors, dormir au même endroit. C’est modeste et cela suffit. Dites-nous aussi ce qui a déjà été essayé, sans rien cacher. Le technicien ne vous reprochera rien ; il a seulement besoin de savoir si une surface a reçu un produit avant d’y passer la vapeur. Une urgence se gère mieux avec la vérité qu’avec un flacon.',
        ],
      },
      {
        t: 'Se faire comprendre quand les mots manquent',
        paras: [
          'Dans certaines familles, c’est l’enfant de douze ans qui appelle, traduit le devis et répond au gardien. Il s’en sort bien, mais la charge est lourde pour lui, et des détails se perdent. Une image règle une bonne moitié du problème. Photographiez l’insecte, le lit, la boîte du produit utilisé, le plan de l’appartement griffonné sur une feuille.',
          'Pour la préparation, transformez la consigne en gestes. Un thermomètre dessiné avec 60 °C sur la machine à laver. Une croix de ruban adhésif au sol, là où les meubles ne doivent pas bouger. Des sacs marqués « propre » et « à laver », avec deux couleurs. **Ce balisage visuel sert à tout le monde**, y compris à ceux qui lisent parfaitement, un soir de fatigue.',
          'Le jour venu, demandez à un adulte de confiance d’être présent ou joignable au téléphone. Notre technicien montre ce qu’il trouve et refait la démonstration si besoin. Il indique du doigt les endroits traités, la date du retour, la housse à laisser en place. Avant de partir, il remet des documents écrits. Conservez-les dans une pochette avec le bail : même si personne ne les relit chez vous, le bailleur, l’assistante sociale ou une association sauront s’en servir.',
        ],
      },
      {
        t: 'Vêtements passés de main en main : le bon circuit',
        paras: [
          'Les sacs d’habits d’enfants voyagent d’une sœur à l’autre, d’un palier à l’autre, puis reviennent quand le dernier a grandi. Cette solidarité est précieuse et ne pose pas de difficulté tant qu’un sac ne transite pas par une chambre atteinte. L’insecte n’habite pas les vêtements portés ; il profite d’une pile restée près d’un lit.',
          'Instaurez une étape unique, la machine. Tout ce qui arrive passe à 60 °C avant d’être essayé, même si le linge sent le propre. Pour un manteau ou des chaussures, regardez l’intérieur des poches, les ourlets, la doublure, puis laissez l’article **deux ou trois jours au congélateur** s’il est assez petit. Le détail des durées se trouve dans [notre fiche textile](/blog/traiter-vetements-punaises-de-lit).',
          'Et quand c’est vous qui donnez ? Attendez la fin du traitement, second passage compris, puis lavez une dernière fois et fermez le sac aussitôt. Mettez un mot dedans avec la date de lavage. Refuser un don pendant cette période n’a rien d’impoli : dites que vous le gardez au chaud pour le mois prochain. Vos proches recevront des affaires sûres, et vous éviterez de les appeler, trois semaines plus tard, avec une nouvelle embarrassante.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'La Courneuve : comment se déroule un traitement des punaises de lit pour une famille de six',
    intro: 'Situation type : un quatre-pièces au nord des 4000, six personnes, huit couchages en comptant la banquette et un matelas au sol.',
    etapes: [
      { t: 'Compter avant de chiffrer', x: 'La mère envoie une photo par couchage. Huit images, huit réponses : trois lits portent des traces, les autres seront contrôlés.' },
      { t: 'Le papier pour le bailleur', x: 'Notre devis gratuit indique les pièces, la méthode et le total. Il accompagne le courrier de la famille, qui en garde un double.' },
      { t: 'La semaine de préparation', x: 'Une couleur de sac par personne, une machine par jour. Le soir précédent, le couloir est vide et les prises des chambres sont accessibles.' },
      { t: 'Le premier passage', x: 'Deux pièces au froid, une à la vapeur, puis un insecticide professionnel dans les fentes si l’infestation est ancienne. La banquette est ouverte et vérifiée.' },
      { t: 'La deuxième visite', x: 'Programmée dix à quinze jours après, elle complète le traitement des punaises de lit en atteignant les larves nées entre-temps. Les huit couchages repassent sous la lampe.' },
      { t: 'La vie qui reprend', x: 'Les sacs de couleur restent, l’inquiétude s’en va. Pendant douze mois, un simple message déclenche la garantie si une trace revient dans une pièce traitée.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit : six preuves à demander à une entreprise avant de signer à La Courneuve',
    intro: 'Une promesse s’oublie, un document reste. Voici ce qu’un client peut exiger et vérifier par lui-même, sans connaissance technique.',
    criteres: [
      { t: 'La preuve du prix', x: 'Un montant écrit, reçu avant tout déplacement. Si la somme change devant votre porte, vous avez le droit de refuser et de refermer.' },
      { t: 'La preuve du métier', x: 'Le **Certibiocide** du technicien, nominatif. Une société de désinsectisation le montre sans qu’il faille insister.' },
      { t: 'La preuve du suivi', x: 'La date du second passage, notée sur le devis. Chez nous il est compris, et fixé dix à quinze jours après le premier.' },
      { t: 'La preuve de l’écoute', x: 'Nombre de dormeurs, nourrisson, asthme, grossesse, animaux : un exterminateur attentif pose ces questions avant de choisir sa technique.' },
      { t: 'La preuve du travail', x: 'Une attestation datée, avec l’adresse et les pièces. Elle appuie votre dossier auprès du bailleur ou de la résidence étudiante.' },
      { t: 'La preuve dans la durée', x: 'Une garantie d’un an, écrite, et un numéro qui répond : le 07 68 07 72 19, soirs et week-ends compris, sans supplément.' },
    ],
  },
  faq: [
    { q: 'Comment traiter une chambre où dorment quatre enfants à La Courneuve ?', a: 'Tous les lits sont traités le même jour, y compris le matelas d’appoint. Le technicien emploie en priorité le froid et la vapeur, puis vérifie échelles et montants. De votre côté, lavez les draps par lots à 60 °C et rangez les peluches en sac. Les enfants retrouvent leur propre lit, sans changer de pièce, ce qui évite de disperser l’insecte.' },
    { q: 'La terre de diatomée est-elle une bonne solution contre les punaises de lit ?', a: 'Seule, non. Cette poudre agit lentement, uniquement sur les insectes qui la traversent, et n’atteint pas les œufs. Elle devient aussi irritante quand elle vole dans une chambre. Si vous en avez déjà mis, ne la balayez pas à sec : aspirez-la, signalez-le lors de l’appel, et laissez le technicien décider de la suite.' },
    { q: 'Les punaises de lit meurent-elles si l’appartement reste vide tout l’été ?', a: 'Non, il ne faut pas y compter. Un adulte peut jeûner plusieurs mois, et certains réapparaissent dès la première nuit du retour. Contrôlez plutôt les lits avant de partir et changez les draps. En rentrant, toute tache nouvelle sera visible, et vous pourrez envoyer une photo sans attendre que la famille soit piquée.' },
    { q: 'Un étudiant doit-il payer le traitement de sa chambre en résidence ?', a: 'Prévenez d’abord la direction par écrit, car le logement loué doit être exempt de nuisibles selon la loi du 6 juillet 1989. Le gestionnaire commande en général l’intervention, surtout si plusieurs chambres sont à contrôler. En cas de désaccord, le 0806 706 806 renseigne les locataires. Gardez votre courriel et vos photos datées.' },
    { q: 'Peut-on dormir par terre pour éviter les punaises de lit ?', a: 'Non, le sol ne protège pas. Une punaise marche sur un parquet ou une moquette sans difficulté et retrouve le dormeur à sa respiration. Vous ajouteriez un couchage de plus à traiter. Restez dans votre lit, relevez les draps qui touchent terre et attendez le passage du technicien, prévu au plus vite.' },
    { q: 'Puis-je recevoir de la famille pendant le traitement ?', a: 'En journée, oui, en gardant manteaux et sacs dans l’entrée. Pour la nuit, patientez jusqu’au second passage. Un proche déjà hébergé chez vous reste au même endroit et suit les mêmes consignes que tout le monde. Son linge et ses bagages sont examinés avec les vôtres, ce qui évite d’emporter l’insecte à sa prochaine adresse.' },
  ],
}
export default plus
