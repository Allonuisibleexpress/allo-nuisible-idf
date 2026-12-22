import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94033',
  signes: {
    titre: 'Punaises de lit : les six indices que laisse l’insecte dans un logement de Fontenay-sous-Bois',
    intro: 'Tout le monde pense au matelas, l’insecte pense au chemin le plus court. Imaginez un cercle de deux mètres autour de l’oreiller et fouillez-le avant le reste, avec ces images en tête.',
    items: [
      'Dos strié, corps aplati, pattes fines : l’adulte se laisse voir quand on soulève un cadre ou une applique. Dans une maison proche du **bois de Vincennes**, il ne vient pas des arbres, il vient d’un bagage.',
      'Elles ressemblent à des adultes en miniature, en plus clair. Tirez doucement la fermeture d’une housse de couette : les larves aiment le repli du tissu près du curseur.',
      'Déposés un à un, puis collés, ils résistent au souffle et au plumeau. Contrôlez l’envers d’une latte cintrée, dans l’embout de caoutchouc, surtout sur un sommier récent.',
      'Le long d’une fissure, elles forment une bordure de points comme un feutre qui aurait bavé. Dans un appartement des **Larris**, vérifiez aussi l’angle du placard mural le plus proche du lit.',
      'Une photo de vos boutons ne permet jamais une certitude. Elle dit seulement quand commencer à chercher, et de quel côté du lit vous dormez.',
      'Des insectes, des mues et des œufs dans le même creux : c’est le point de départ du traitement des punaises de lit. Marquez-le d’un morceau d’adhésif coloré posé à côté, sans le gratter.',
    ],
  },
  chiffres: {
    titre: 'Fontenay-sous-Bois et les punaises de lit : ce que dit le recensement des chambres et des familles',
    intro: 'Une moitié de propriétaires, des familles installées, de grands logements et deux grands hôtels : voici les traits qui distinguent Fontenay et orientent notre travail.',
    lignes: [
      { i: 'Propriétaires occupants', v: '11 519, soit 50,2 %', x: 'Ils étaient 9 981 en 2012. Un foyer sur deux décide seul de l’entreprise, de la date et de la méthode.' },
      { i: 'Installés depuis dix ans ou davantage', v: '11 973 ménages, soit 52,2 %', x: 'Le canapé a l’âge des enfants et le sommier aussi. Leurs dessous n’ont parfois jamais vu la lumière.' },
      { i: 'Logements de 1971 à 1990', v: '7 459, soit 33,0 %', x: 'La période du Val de Fontenay. Placards intégrés et cloisons sèches y multiplient les vides peu visibles.' },
      { i: 'Quatre pièces', v: '5 352, soit 23,3 %', x: 'En général trois chambres, donc trois lits à vérifier avant de conclure que « c’est seulement chez le petit ».' },
      { i: 'Cinq pièces ou plus', v: '4 466, soit 19,5 %', x: 'Maisons et grands appartements où un bureau équipé d’un convertible compte comme une chambre.' },
      { i: 'Couples avec enfants', v: '6 592 ménages, soit 28,6 %', x: 'Clubs, sorties et nuits chez les copains : les sacs de sport passent plus de temps dehors que les adultes.' },
      { i: 'Hôtels 4 étoiles', v: '2 établissements, 233 chambres', x: 'Sur 253 chambres d’hôtel au total. La réputation d’une adresse se joue sur la vitesse de réaction.' },
      { i: 'Ancienneté en HLM', v: '18,1 ans en moyenne', x: 'Des locataires qui connaissent leur immeuble mieux que personne et peuvent aider à dresser la carte des appartements touchés.' },
      { i: 'Emménagements récents', v: '2 434 ménages en moins de deux ans, soit 10,6 %', x: 'Un renouvellement modéré : l’insecte arrive ici par les séjours et les objets comme par les déménagements.' },
    ],
    note: 'Références : Insee, recensement de la population 2023 et parc hôtelier au 1er janvier 2026. Un pourcentage de propriétaires ou d’hôtels ne prédit pas une infestation. Il aide seulement à savoir qui décide, combien de lits inspecter et par où l’insecte peut entrer. La situation française est décrite dans le [Baromètre 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Des Larris aux villas du bois : quel traitement des punaises de lit à Fontenay-sous-Bois ?',
    intro: 'La colline fontenaysienne aligne des adresses qui n’ont ni les mêmes murs ni les mêmes meubles. Chaque ligne donne la piste, l’outil et le geste utile.',
    lignes: [
      { l: 'Étage élevé aux Larris', risque: 'Placard mural, cloison de la colonne technique', methode: 'Insecticide aux jonctions, **vapeur** sur les lits', preparer: 'Alerter le bailleur, garder le mobilier à l’étage' },
      { l: 'Villa près du bois de Vincennes', risque: 'Bureau avec convertible, chambres sur plusieurs niveaux', methode: 'Inspection complète, puis **froid** sur la literie touchée', preparer: 'Numéroter les chambres sur un croquis' },
      { l: 'Maison du Village', risque: 'Escalier en bois, poutres proches du lit', methode: '**Vapeur sèche** sur les assemblages', preparer: 'Dégager la cage d’escalier, signaler le bois ciré' },
      { l: 'Deux-pièces aux Rigollots', risque: 'Lit contre le radiateur, plinthes anciennes', methode: 'Cryogénie et vapeur dans la même séance', preparer: 'Couper le chauffage de la chambre la veille' },
      { l: 'Appartement d’un salarié en déplacement', risque: 'Valise cabine, dressing ouvert', methode: 'Traitement du couchage et contrôle du bagage', preparer: 'Laisser la valise fermée dans la chambre' },
      { l: 'Chambre d’hôtel au Val de Fontenay', risque: 'Tête de lit fixée, banquette, rideaux', methode: 'Neige carbonique, vérification des chambres mitoyennes', preparer: 'Sortir la chambre du planning, garder le linge en sac' },
    ],
    fin: 'Le prix dépend du nombre de pièces et de l’étendue, jamais de l’heure ni du jour. Comptez dès 290 € TTC pour un studio ou un T1 ; ailleurs, le devis est gratuit. Pour comprendre les écarts d’un logement à l’autre, voyez [les tarifs détaillés](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Fontenay-sous-Bois sans punaises de lit : déplacements, bureaux, adolescents et idées reçues',
    intro: 'Entre une réunion à l’autre bout de la France, un film le samedi et une vidéo « miracle » vue sur un téléphone, la vie courante offre bien des occasions de se tromper. Sept mises au point utiles.',
    blocs: [
      {
        t: 'Voyager pour le travail : la valise cabine et ses quinze nuits par an',
        paras: [
          'Le Val de Fontenay concentre des bureaux, donc des salariés qui partent. Deux nuits ici, une là, toujours le même bagage. La valise cabine a un défaut : elle se pose sur le lit, car on y prend un chargeur, une chemise, un dossier. À l’hôtel, installez-la dans la salle de bains dès la porte franchie et laissez la housse à vêtements pendue au rail de douche.',
          'Vient ensuite l’inspection de deux minutes. On tire le drap à la tête du lit, on éclaire la couture, on passe la main derrière le dosseret. Rien ? On s’installe. **Une trace ?** On photographie, on referme tout, on demande une chambre éloignée. L’hôtelier préfère cette conversation à vingt-deux heures plutôt qu’un avis publié le lendemain.',
          'Au retour, la valise ne franchit pas le seuil de la chambre. Videz-la dans l’entrée, retournez la doublure, aspirez les roulettes et les glissières. Rangez-la ensuite dans une housse fermée, dans un placard sans lit à proximité. Si vous partez chaque semaine, choisissez un modèle rigide, clair à l’intérieur : un insecte brun s’y voit immédiatement. Et si l’entreprise réserve toujours le même hôtel, signalez toute trace à la personne qui s’occupe des voyages : un collègue dormira là la semaine suivante.',
        ],
      },
      {
        t: 'Au bureau : un signalement ne doit pas devenir une affaire',
        paras: [
          'Une salariée trouve un insecte sur la banquette de la salle de repos. En une heure, la rumeur a fait le tour de l’étage. La bonne réaction tient en trois gestes : capturer, photographier, prévenir une seule personne, le responsable des locaux. Un open space sans dormeur convient mal à une colonie. Un insecte isolé y est un voyageur, pas un résident. Inutile donc d’évacuer les bureaux ou de pulvériser quoi que ce soit pendant le déjeuner.',
          'Pour l’employeur, il faut regarder les endroits où l’on s’assied longtemps ou s’allonge : canapé d’accueil, fauteuils de pause, infirmerie, vestiaire. Un contrôle ciblé un soir suffit en général à savoir. **Le nom de la personne qui a parlé reste confidentiel.** À défaut, plus personne ne signalera rien et le prochain cas sera découvert trop tard.',
          'De son côté, le salarié concerné inspecte son lit, puis garde son manteau sur un crochet plutôt que sur le dossier d’un siège en tissu. Il n’a pas à cesser de travailler. Si des casiers existent, ils servent enfin à quelque chose. La conduite à tenir pour chacun est rappelée dans [punaises de lit au travail](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'La chambre de l’adolescent : négocier plutôt que fouiller',
        paras: [
          'Fontenay compte 6 612 habitants de 15 à 24 ans, et quelques portes de chambre bien fermées. Derrière l’une d’elles s’empilent un sac de sport, une guitare, une couette par terre et des vêtements de trois amis différents. Entrer d’autorité avec un aspirateur garantit une dispute. Expliquer ce que l’on cherche, photo à l’appui, donne de meilleurs résultats.',
          'Proposez un marché. Vous ne touchez ni au bureau ni au téléphone ; lui retourne son matelas, dégage le sol et regarde les coutures avec sa propre lampe. Il connaît ses nuits mieux que vous. Demandez-lui aussi **chez qui il a dormi** depuis un mois, sans commentaire. Un copain piqué la même semaine, un séjour au ski, un matelas gonflable emprunté : la réponse arrive en général en faisant autre chose. Cette information vaut plus que l’état de la chambre.',
          'Un lit bas posé sur des palettes, très à la mode, mérite une remarque. Le bois brut est plein de fentes et le matelas touche presque le sol. Conservez l’idée, changez l’exécution : un cadre lisse, quatre pieds, un espace derrière. Pour les draps, une machine à 60 °C par semaine, lancée par l’intéressé, règle deux questions d’éducation à la fois. Le sac de sport suit le même chemin : vidé le soir, aéré, accroché, jamais poussé sous le lit.',
        ],
      },
      {
        t: 'Se séparer d’un meuble dans un immeuble avec ascenseur',
        paras: [
          'Vous habitez en hauteur et le vieux canapé est condamné. Le descendre à la hâte, un soir, laisse des insectes dans la cabine, sur le palier du troisième et devant le local à encombrants. Commencez par demander l’avis du technicien : un meuble que l’on croit perdu peut se traiter, et un meuble à jeter se traite **avant** de voyager.',
          'S’il doit partir, enveloppez-le dans la pièce où il se trouve. Un film étirable, plusieurs tours, les coussins à l’intérieur, un adhésif sur les bords. Écrivez en grand la raison de son départ. Rendez-le aussi inutilisable, en ouvrant le tissu de l’assise, car un passant de bonne foi pourrait l’adopter. Prévenez enfin le gardien et convenez de l’heure d’enlèvement. Dans les tours des Larris, ce coup de fil évite qu’un meuble passe la nuit dans le hall.',
          'Le meuble de remplacement attendra. Un canapé livré le jour où l’ancien descend prend sa place, son mur et ses éventuels occupants. Patientez jusqu’au contrôle du second passage, puis montez le nouveau sans son carton. Pour un matelas, posez-vous d’abord la question du [faut-il vraiment le jeter](/blog/punaises-de-lit-faut-il-jeter-son-matelas) : la réponse est en général non.',
        ],
      },
      {
        t: 'Remèdes d’internet : ce qui aide un peu, ce qui complique tout',
        paras: [
          'Une vidéo promet la fin des insectes avec de l’huile de lavande, une autre avec du bicarbonate, une troisième avec un appareil à ultrasons. Aucune ne montre les œufs. Or c’est là que tout se joue : un parfum peut gêner un adulte, il ne traverse pas une coque collée au fond d’une rainure. Nous avons fait le point sur les [répulsifs](/blog/repulsif-punaises-de-lit).',
          'La terre de diatomée demande plus de nuances. Elle dessèche l’insecte qui la traverse, lentement, à condition d’être fine et sèche. Répandue à la cuillère sur la moquette, elle devient une poussière que toute la famille respire, et elle encrasse les fentes que nous devrons traiter. Lisez les précautions [dans ce dossier](/blog/terre-de-diatomee-punaises-de-lit) avant d’ouvrir le sac.',
          'Que reste-t-il d’utile ? Le lavage chaud, le grand froid du congélateur pour les petits objets, l’aspirateur suivi d’un sac jeté dehors, la housse intégrale. **Ces gestes préparent, ils ne remplacent pas** un traitement des punaises de lit. Notez ce que vous avez déjà employé, même une bombe vidée en cachette : le technicien doit le savoir pour choisir sa méthode. Il ne vous fera aucun reproche, tout le monde a essayé quelque chose.',
        ],
      },
      {
        t: 'Cinéma, bibliothèque, salle d’attente : sortir sans se méfier de tout',
        paras: [
          'Faut-il renoncer au film du samedi ? Non. Le risque de rapporter un insecte d’un fauteuil existe, il reste faible, et quelques habitudes le réduisent encore. Gardez votre manteau sur vos genoux ou dans un sac fermé, posez votre écharpe dans une manche, évitez le sol pour les affaires. Une fois assis, oubliez le sujet et profitez de l’écran. En salle d’attente, préférez la chaise en plastique au fauteuil en tissu.',
          'En rentrant, un geste suffit : la veste reste dans l’entrée. Pas de désinfection, pas de douche brûlante, pas de lessive à minuit. Pour un livre emprunté, feuilletez-le à table et regardez le dos de la couverture ; **un livre n’abrite un insecte que s’il a dormi près d’un lit**. Rendez-le avec un mot au personnel si vous remarquez une trace.',
          'Avec des enfants, transformez cela en routine sans en faire une peur. On accroche, on se lave les mains, on passe à table. Une famille qui sort chaque semaine et contrôle ses lits une fois par mois est mieux protégée qu’une famille inquiète qui ne regarde jamais. Le cas particulier des salles obscures est traité dans [punaises de lit au cinéma](/blog/punaises-de-lit-cinema).',
        ],
      },
      {
        t: 'Propriétaire à Fontenay : le vrai prix de l’hésitation',
        paras: [
          'Quand on possède son logement, personne ne vous écrit pour fixer un rendez-vous. On se donne une semaine, puis une autre, on achète un appareil, on change un oreiller. L’Anses estime à 866 € par an la dépense moyenne d’un foyer touché. Une bonne part de cette somme part en essais successifs, pendant que l’insecte, lui, ne change pas de programme.',
          'Fixez-vous une limite claire : **une preuve, un appel**. Pas de preuve, on surveille le lit avec un drap clair pendant quinze jours. Une preuve, on arrête les achats et l’on demande un devis. Une infestation prise dans une seule chambre se prépare en une soirée ; répartie sur trois niveaux, elle mobilise toute la maison. Le calcul est vite fait, et il porte aussi sur vos nuits.',
          'Pensez aussi à la mémoire du logement. Dans un classeur, gardez le devis, les dates des visites, l’attestation et les photos des foyers. Si vous vendez, si vous louez une chambre ou si un doute revient dans six mois, vous saurez exactement ce qui a été fait. Une maison se transmet avec ses factures de toiture ; celle-ci mérite la même pochette.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Fontenay-sous-Bois : une maison, trois niveaux, six rendez-vous avec la tranquillité',
    intro: 'Prenons une maison en pente douce vers le bois : parents au premier, deux enfants au second, bureau avec convertible en bas. Le père revient d’un déplacement, une semaine plus tard il se gratte.',
    etapes: [
      { t: 'Le constat', x: 'Taches sur le cadre du lit parental, mue sous l’oreiller. La valise, restée au pied du lit, est refermée sans être déplacée.' },
      { t: 'La demande', x: 'Six photos et un croquis des trois niveaux nous parviennent par WhatsApp. Le devis gratuit précise ce qui sera inspecté et ce qui sera traité.' },
      { t: 'La veille au soir', x: 'Draps des trois chambres à 60 °C, dessous de lits dégagé, enfants couchés comme d’habitude. Rien ne descend au sous-sol.' },
      { t: 'Le passage principal', x: 'La chambre parentale est traitée, ainsi que la valise et le convertible, où deux larves se cachaient. Les chambres d’enfants sont vues et laissées intactes.' },
      { t: 'Le passage de contrôle', x: 'Il se tient dix à quinze jours après. Même parcours, mêmes repères sur le croquis, traitement des insectes nés entre-temps.' },
      { t: 'La vie reprend', x: 'La valise a désormais sa housse et son placard. La garantie d’un an protège les pièces traitées, l’attestation rejoint le classeur de la maison.' },
    ],
  },
  choisir: {
    titre: 'Choisir une société de désinsectisation à Fontenay-sous-Bois contre les punaises de lit : les bons signaux',
    intro: 'Particulier, copropriété ou hôtel, les exigences se ressemblent. Six signaux montrent que vous parlez à une équipe préparée.',
    criteres: [
      { t: 'On vous écoute d’abord', x: 'Déplacements récents, nombre de lits, essais déjà tentés : votre récit oriente le travail. Un interlocuteur qui coupe court vend un forfait, pas une solution.' },
      { t: 'On vous donne un ordre de prix', x: 'Dès **290 € TTC** pour un studio ou un T1, puis un devis personnalisé. Le chiffre définitif doit être connu avant le rendez-vous.' },
      { t: 'On sait se passer d’insecticide', x: 'Quand le foyer est limité, le froid et la vapeur peuvent suffire. Un bon exterminateur vous dira aussi quand ils ne suffisent pas.' },
      { t: 'On respecte votre tranquillité', x: 'Créneau en soirée, le week-end, véhicule discret : ces demandes sont courantes et ne doivent rien ajouter au total.' },
      { t: 'On revient sans discuter', x: 'La deuxième visite est prévue dès la première. Vérifiez que le devis la mentionne, avec son délai de dix à quinze jours.' },
      { t: 'On signe ce que l’on a fait', x: 'Titulaire du **Certibiocide**, l’intervenant remet une attestation. Ajoutez la garantie écrite d’un an, et le dossier est complet.' },
    ],
  },
  faq: [
    { q: 'Mon employeur doit-il savoir que j’ai des punaises de lit chez moi ?', a: 'Vous n’avez pas d’obligation générale de raconter votre vie privée. Si vous travaillez auprès de personnes fragiles, si vous dormez sur place ou si un insecte a été vu dans les locaux, prévenir discrètement le bon interlocuteur est utile. Faites traiter votre logement et gardez un sac réservé au travail pendant cette période.' },
    { q: 'Les appareils à ultrasons font-ils fuir les punaises de lit ?', a: 'Nous ne les recommandons pas : ils ne touchent ni les œufs ni les insectes à l’abri dans une fente, et l’on perd du temps à les essayer. Consacrez ce budget à une housse intégrale et à des sacs fermés. Pour supprimer la colonie, il faut agir directement sur les cachettes, en deux passages.' },
    { q: 'Comment inspecter une chambre d’hôtel en deux minutes ?', a: 'Laissez les bagages dans la salle de bains, écartez le drap côté tête et éclairez les coutures du matelas. Regardez ensuite derrière la tête de lit, puis le dessous de la banquette à valises. Des points noirs ou une peau vide justifient un changement de chambre. Prenez une photo avant d’appeler la réception.' },
    { q: 'Peut-on acheter un nouveau canapé avant la fin du traitement des punaises de lit ?', a: 'Attendez le second passage et quelques semaines sans trace. Un meuble neuf placé trop tôt risque d’être occupé à son tour. Si vous n’avez plus d’assise, utilisez des chaises en bois ou en métal, faciles à contrôler. Demandez aussi au technicien si l’ancien canapé peut être sauvé avant de payer son enlèvement.' },
    { q: 'La terre de diatomée peut-elle gêner votre intervention ?', a: 'Oui, si elle a été répandue en couche. Elle bouche les fentes, vole sous le souffle des appareils et irrite les voies respiratoires. N’en ajoutez pas après avoir pris rendez-vous. Indiquez-nous où elle se trouve ; nous vous dirons s’il faut l’aspirer avant la visite et avec quelle protection.' },
    { q: 'Intervenez-vous en urgence dans une maison de Fontenay-sous-Bois ?', a: 'Oui, sept jours sur sept, sur appel au 07 68 07 72 19 ou par WhatsApp. Un croquis des niveaux et quelques photos accélèrent le devis. L’urgence concerne la date, pas la qualité : l’inspection reste complète et le second passage est maintenu. Le soir et le week-end, le tarif ne change pas.' },
  ],
}
export default plus
