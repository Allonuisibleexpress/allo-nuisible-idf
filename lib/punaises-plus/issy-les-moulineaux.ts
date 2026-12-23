import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92040',
  signes: {
    titre: 'Punaises de lit à Issy-les-Moulineaux : lire les indices comme un technicien',
    intro: 'Nos techniciens commencent toujours par la même chose : ils s’accroupissent et se taisent. Prenez leur place cinq minutes. Regardez la chambre depuis la hauteur du matelas, puis comparez ce que vous voyez à ces six clichés.',
    items: [
      'Le corps semble écrasé entre deux plaques de verre, ce qui lui permet d’entrer dans une fente de l’épaisseur d’une carte. Aux **Épinettes**, dans un appartement à placards intégrés, vérifiez la feuillure des portes côté lit.',
      'Regardez-les sur un papier blanc : elles avancent, s’arrêtent, repartent. Une peluche ne le fait pas. C’est le meilleur moyen de lever un doute sur une larve de deux millimètres.',
      'Ils éclosent en 7 à 15 jours. Leur coque ouverte reste collée au bois et prouve un passage ancien, sans dire si le nid est encore actif.',
      'Le technicien les suit à rebours, de la plus fraîche à la plus dense. Dans les immeubles anciens de **Corentin-Celton**, la piste remonte parfois du sommier vers une moulure basse.',
      'Utiles pour dater le début de l’histoire, insuffisantes pour nommer l’insecte. Apportez-nous plutôt la réponse à cette question : qui dort de quel côté ?',
      'Trois générations sur deux centimètres carrés. Gardez votre calme, éteignez, refermez la chambre et prévenez les autres habitants du logement avant de toucher au linge.',
    ],
  },
  chiffres: {
    titre: 'Issy-les-Moulineaux vue par le recensement : neuf mesures pour situer le risque de punaises de lit',
    intro: 'Une ville qui construit, qui loue et qui héberge. Ces trois verbes reviennent dans les colonnes de l’Insee et dessinent les moments où une literie change de mains.',
    lignes: [
      { i: 'Ensemble des logements', v: '37 608, contre 27 146 en 1999', x: 'Plus de dix mille logements ajoutés en une génération : ici, le voisinage se recompose sans cesse.' },
      { i: 'Constructions de 2006 à 2020', v: '5 749 résidences principales, soit 18,2 %', x: 'Des chambres aux murs nets, où l’on inspecte d’abord les meubles puis les arrivées de câbles.' },
      { i: 'Constructions de 1919 à 1945', v: '4 615, soit 14,6 %', x: 'L’autre visage de la ville : parquet, plinthes hautes, conduits oubliés. La recherche y demande plus de patience que dans le neuf.' },
      { i: 'Résidences secondaires et occasionnelles', v: '2 483, plus du double de 2012', x: 'On en comptait 1 219 en 2012. Un lit occupé par à-coups se contrôle à chaque arrivée, pas une fois par an.' },
      { i: 'Résidences de tourisme et assimilées', v: '4 établissements, 1 848 places', x: 'Quatre adresses seulement, mais de grande taille. Le ménage de départ est le bon moment pour vérifier.' },
      { i: 'Hôtels', v: '14 établissements, 1 285 chambres', x: 'De 2 à 5 étoiles, tous exposés de la même façon : l’insecte voyage dans les bagages, quel que soit leur prix.' },
      { i: 'Logements vacants', v: '2 932 en 2023, 1 864 en 2017', x: 'Une hausse sensible. Avant de reprendre un logement vide, demandez la date du dernier départ.' },
      { i: 'Propriétaires', v: '13 121 ménages, soit 40,8 %', x: 'Une part en progression, de 37,8 % en 2012. Beaux projets de travaux en vue, à placer après le contrôle des chambres.' },
      { i: 'Ménages d’une personne', v: '14 464, soit 44,7 %', x: 'On se parle à soi-même, on relativise. Un avis extérieur, même par photo, évite de laisser filer un mois.' },
    ],
    note: 'Chiffres communaux de l’Insee (recensement 2023, hébergements au 1er janvier 2026). Ils ne disent rien du nombre de logements touchés, que nul ne mesure à cette échelle. Pour les ordres de grandeur nationaux : [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Des Îles au Fort d’Issy : quelle intervention contre les punaises de lit dans votre logement ?',
    intro: 'La pente change la vue, les matériaux changent la méthode. Trouvez votre situation et préparez uniquement ce qui figure dans la dernière colonne.',
    lignes: [
      { l: 'Appartement ancien à Corentin-Celton', risque: 'Joints du parquet, moulures basses, cheminée', methode: '**Vapeur sèche** sur les bois, cryogénie sur la literie', preparer: 'Rouler les tapis, ôter les cadres près du lit' },
      { l: 'Logement récent du Fort ou du Val de Seine', risque: 'Lit, meubles en kit, arrivées de câbles', methode: '**Cryogénie**, puis contrôle au second passage', preparer: 'Retirer les tiroirs du lit, laisser le reste monté' },
      { l: 'Étage aux Terrasses de Rodin', risque: 'Colonne technique, placard, canapé du séjour', methode: 'Protocole **mixte**, logements de la même colonne signalés', preparer: 'Obtenir le contact du gestionnaire et le créneau d’ascenseur' },
      { l: 'Cabinet installé dans l’appartement', risque: 'Divan, fauteuils des visiteurs, rideau de séparation', methode: 'Froid sur les assises, chambre et cabinet vus le même jour', preparer: 'Bloquer l’agenda, enlever les coussins amovibles' },
      { l: 'Logement social rénové des années 1960', risque: 'Chambres mitoyennes, gaine, trappe condamnée', methode: 'Vapeur et insecticide localisé dans les vides', preparer: 'Envoyer au bailleur un plan de l’étage' },
      { l: 'Studio d’étudiant près d’une école', risque: 'Lit unique, chaise de bureau, sac de cours', methode: 'Neige carbonique sur l’ensemble de la pièce à dormir', preparer: 'Laver le linge de lit, libérer le dessous du bureau' },
    ],
    fin: 'Un studio ou un T1 coûte à partir de 290 € TTC, second passage compris. Au-delà, comptez sur un devis gratuit, établi d’après vos photos et le nombre de couchages. La grille de lecture se trouve sur la page [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Issy-les-Moulineaux côté pratique : sept gestes de tous les jours face aux punaises de lit',
    intro: 'Ville d’ingénieurs, de familles et d’indépendants : on y questionne une application, on y reçoit des clients, on y partage un local à poussettes. Chaque habitude a son bon usage.',
    blocs: [
      {
        t: '« L’application dit que c’est une punaise, presque sûr »',
        paras: [
          'Photographier un insecte et laisser un logiciel répondre est devenu un réflexe. Pour une fleur, l’erreur ne coûte rien. Pour un lit, elle peut déclencher une nuit blanche ou, pire, vous rassurer à tort. Ces outils apprennent sur de belles images nettes ; ils peinent devant une larve floue, une mue ou une bestiole écrasée sur un drap froissé.',
          'Servez-vous d’eux comme d’un premier tri, puis complétez avec **trois observations qu’aucune machine ne fait à votre place** : la taille mesurée à la règle, l’endroit de la trouvaille, la présence de points noirs alentour. Un insecte de 6 mm trouvé dans la cuisine, seul, au pied de la fenêtre, raconte une autre histoire que le même au bord du matelas.',
          'Méfiez-vous aussi des réponses qui enchaînent sur un produit à commander. Une identification n’a pas à être suivie d’un panier. Envoyez votre photo à une personne qui voit ces insectes en vrai, avec la règle dans le cadre. Nous vous répondrons « oui », « non » ou « il m’en faut une autre ». Si c’est une punaise des bois, un anthrène ou un psoque, vous l’apprendrez sans rien payer. Les ressemblances les plus trompeuses sont réunies dans [reconnaître une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        ],
      },
      {
        t: 'Trois heures du matin, une lampe : faut-il aller les surprendre ?',
        paras: [
          'L’idée est bonne sur le papier. L’insecte sort la nuit, donc on l’attend la nuit. Certains règlent un réveil, se relèvent, soulèvent la couette d’un coup. Résultat : la lumière et la secousse font fuir ce qui était là, et l’on se recouche avec le cœur qui bat. Une chasse improvisée épuise plus qu’elle ne renseigne.',
          'Si vous tenez à essayer, faites-le une seule fois, proprement. Couchez-vous normalement, posez la lampe et le téléphone à portée de main. Au moment choisi, **n’allumez pas le plafonnier** : balayez lentement la tête de lit, la taie et le mur, sans bouger le matelas.Si quelque chose bouge, photographiez, coincez-le sous un ruban adhésif, recouchez-vous.',
          'Vous n’avez rien vu ? Cela ne prouve pas l’absence, car toutes ne sortent pas chaque nuit. Repassez alors à la méthode de jour, plus fiable et moins nerveuse : lit ouvert, coutures, bois. Et préservez votre sommeil. Une inspection de plus n’apportera rien si vous êtes épuisé, tandis qu’un technicien trouvera les cachettes en plein jour, où l’insecte passe d’ailleurs l’essentiel de son temps. Notre article sur le [cycle de vie de la punaise](/blog/cycle-de-vie-punaise-de-lit) explique ces rythmes. Le traitement des punaises de lit se décide sur des preuves, pas sur le nombre d’heures passées à guetter.',
        ],
      },
      {
        t: 'La crèche appelle, l’école écrit : garder la bonne mesure',
        paras: [
          'Un mot dans le cahier, « présence de punaises signalée », et la discussion des parents s’emballe. Reprenez les faits. Une salle de classe n’a pas de lits ; les enfants y passent la journée, éveillés, en mouvement. L’insecte peut y arriver sur un sac ou un doudou, il y trouve peu de raisons de rester. Le dortoir d’une crèche ou d’une petite section mérite plus d’attention, à cause des couchettes et des draps empilés.',
          'De votre côté, faites simple. Le manteau et le cartable restent dans l’entrée, la couverture de sieste est lavée à 60 °C avant de revenir. **Regardez le lit de votre enfant une fois**, le soir même, puis une fois par semaine pendant un mois. Rien d’autre. Ni traitement préventif, ni insecticide sur le cartable.',
          'Si l’alerte vient de chez vous, prévenez la direction avec des éléments utiles : la date, le fait qu’un traitement est prévu, l’objet qui a pu voyager. Demandez la discrétion sur votre nom, elle va de soi. Votre enfant peut continuer à venir, avec des vêtements propres et sans doudou commun. Les parents délégués, eux, rendront service en transmettant la consigne plutôt que la rumeur. Un message bref et daté, envoyé tôt, évite aussi que d’autres familles traitent leur maison pour rien, ou qu’elles renoncent à en parler le jour venu.',
        ],
      },
      {
        t: 'Psychologue, professeur de piano, coiffeuse : recevoir chez soi quand on dort à côté',
        paras: [
          'Le cabinet est au salon, la chambre derrière la cloison. Pour des indépendants installés à domicile, une punaise de lit prend une dimension professionnelle : que dire aux clients, faut-il fermer ? Commençons par la réalité du risque. Une personne assise une heure sur une chaise n’est pas exposée comme un dormeur. Le point sensible, ce sont **les assises rembourrées et le portemanteau**.',
          'Prenez trois mesures dans la journée. Remplacez le divan ou les fauteuils par des sièges nus, éloignez les manteaux de la chambre, gardez la porte de communication fermée. Puis prévoyez une inspection des deux espaces à la fois ; le traitement des punaises de lit, s’il est nécessaire, suivra le même périmètre. Si le cabinet est indemne, l’activité peut reprendre selon les consignes données ; s’il est touché, quelques rendez-vous en visio ou à l’extérieur comblent le trou.',
          'Que raconter ? La vérité, au bon moment. Un client n’a pas à être inquiété pour une chambre qu’il ne voit pas, mais il doit être prévenu si le siège où il s’assoit était en cause. Gardez l’attestation et la facture à votre nom professionnel, votre comptable vous dira comment les classer. Nous pouvons venir le soir ou le dimanche pour ne pas empiéter sur vos consultations, avec un véhicule discret si vous le demandez. L’article [punaises de lit au travail](/blog/punaises-de-lit-au-travail) complète ces conseils.',
        ],
      },
      {
        t: 'Le local à poussettes, ce grand oublié du rez-de-chaussée',
        paras: [
          'Dans une résidence familiale, il abrite dix poussettes serrées comme au parking, des trottinettes et deux sièges auto que personne ne réclame. Le nid d’ange de l’une repose sur la capote de l’autre. Rien ne dit qu’un insecte s’y trouve, et l’endroit, sans dormeur, ne l’intéresse guère. Mais c’est un lieu de contact entre des textiles qui, eux, passent la nuit **près d’un berceau**.',
          'Prenez l’habitude de remonter tout ce qui est en tissu : chancelière, coussin réducteur, couverture. La poussette elle-même, châssis et toile tendue, peut rester en bas. Un crochet sur le guidon évite qu’elle touche ses voisines. Une fois par saison, passez les coutures de l’assise à la lampe, retirez les miettes et lavez les housses à la température indiquée.',
          'Si une infestation est signalée dans l’immeuble, demandez que le local soit vidé des objets abandonnés. Le syndic affiche une date, chacun reprend ses affaires, le reste est évacué emballé. Pas besoin de traiter la pièce par principe. En revanche, ne prenez pas la poussette « encore très bien » laissée avec un mot. Un modèle plié dont on ignore l’histoire se contrôle comme un fauteuil, ou se refuse. Les couvertures reviennent dans la poussette une fois sèches, et votre enfant ne se sera aperçu de rien. Pour les tout-petits, notre page [punaises de lit et bébé](/blog/punaises-de-lit-bebe) répond aux questions les plus délicates.',
        ],
      },
      {
        t: 'Aménager une chambre que l’on peut vérifier en deux minutes',
        paras: [
          'Vous venez d’acheter, la pièce est vide, tout est possible. C’est rare, profitez-en. Une chambre facile à surveiller n’est ni triste ni clinique ; elle répond à quelques choix de départ. Un lit sur pieds hauts plutôt qu’un bloc posé au sol. Une tête de lit **accrochée comme un tableau**, que l’on soulève d’un geste. Un matelas dont les poignées et les coutures sont claires.',
          'Autour, laissez respirer. Une table de nuit fermée retient moins de choses à terre qu’une étagère ouverte. Le tapis s’arrête avant les pieds du lit. Les rideaux finissent au-dessus de la plinthe, sans traîner. Les prises placées derrière le sommier sont pratiques pour la lampe, mais difficiles à contrôler : déplacez-les de vingt centimètres pendant les travaux, l’électricien ne vous comptera pas cher ce détail.',
          'Évitez les panneaux de bois brut vissés à même le mur, les palettes transformées en sommier et les capitons profonds, à moins d’accepter de les ouvrir de temps à autre. Et prévoyez la lumière : une liseuse orientable éclaire un matelas aussi bien qu’un roman. Le jour où vous aurez un doute, vous le lèverez avant le café, sans déplacer un meuble. Une housse intégrale complète l’ensemble si vous voyagez régulièrement. Notre avis sur les modèles se trouve dans [housse anti-punaises de lit](/blog/housse-anti-punaises-de-lit).',
        ],
      },
      {
        t: 'Après le second passage : reboucher, visser, jointoyer',
        paras: [
          'Le traitement des punaises de lit est terminé, le technicien est reparti, vous avez de nouveau envie de vous occuper de votre appartement. Bonne nouvelle, c’est maintenant qu’il faut sortir le pistolet à joint. Avant, vous auriez enfermé des insectes et masqué leurs traces. Désormais, **chaque fente fermée est une cachette en moins**, pour cette fois et pour la suivante.',
          'Travaillez par priorité, en vous éloignant du lit. D’abord la plinthe derrière la tête de lit, en haut et en bas. Puis les plaques de prises desserrées, courant coupé, et le passage des tuyaux de chauffage. Ensuite les trous de cheville inutiles, les éclats de plâtre, le bord décollé du papier peint. Un tube de mastic acrylique et une soirée suffisent pour une chambre.',
          'Dans un immeuble ancien, laissez au parquet la possibilité de bouger : un joint souple tient mieux qu’un enduit dur. Dans une tour, ne condamnez jamais une trappe technique et n’obstruez pas une ventilation ; signalez plutôt le jour au gestionnaire. Prenez deux photos avant et après, rangez-les avec l’attestation. Elles montreront, en cas de question du bailleur ou d’un futur acheteur, que vous avez fait votre part. Prévoyez enfin un contrôle des joints au printemps suivant : le bois travaille avec le chauffage, et une fente refermée à l’automne peut s’être rouverte de quelques millimètres.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un couple d’Issy-les-Moulineaux, un trois-pièces, des punaises de lit : un exemple type raconté à l’envers',
    intro: 'Situation type racontée à l’envers, depuis la fin de la garantie. On comprend mieux chaque étape quand on sait à quoi elle a servi.',
    etapes: [
      { t: 'Avant tout : la bonne photo', x: 'L’application hésitait, la règle posée à côté de l’insecte a tranché. Le couple nous a écrit avec le plan de l’appartement griffonné sur une enveloppe.' },
      { t: 'La décision', x: 'Un devis gratuit pour la chambre et le séjour, reçu par écrit. Ils ont choisi le froid et la vapeur, sans insecticide près du lit.' },
      { t: 'Deux soirées de préparation', x: 'La première pour les textiles, la seconde pour le pourtour du lit. Les cartons de la cave n’ont pas bougé.' },
      { t: 'La visite du samedi', x: 'Foyer découvert dans la feuillure du placard, et non dans le matelas. Sans cette recherche, le traitement aurait manqué sa cible.' },
      { t: 'Le contrôle, dix à quinze jours après', x: 'Trois larves dans la rainure de la porte, puis plus rien. Le technicien a désigné les joints à refaire.' },
      { t: 'Les mois calmes', x: 'Mastic posé, chambre réaménagée, attestation rangée avec l’acte d’achat. La garantie d’un an s’est achevée sans avoir servi.' },
    ],
  },
  choisir: {
    titre: 'Issy-les-Moulineaux : comparer les entreprises de traitement des punaises de lit en six critères concrets',
    intro: 'Les belles pages se ressemblent. Ces six points, eux, se vérifient avec un document, une date ou une réponse précise.',
    criteres: [
      { t: 'Une réponse humaine', x: 'Quelqu’un a regardé votre image et vous parle de votre chambre. Une société de désinsectisation n’a pas à vous vendre un traitement si l’insecte n’en relève pas.' },
      { t: 'Un devis stable', x: 'Le montant est annoncé avant le déplacement et ne varie pas selon l’heure, le jour ou l’étage découvert à l’arrivée.' },
      { t: 'Une inspection visible', x: 'L’exterminateur vous montre où il cherche, puis où il a trouvé. Demandez-lui une photo du foyer, elle appartient à votre dossier.' },
      { t: 'Un choix de méthodes', x: 'Froid, vapeur, produit réservé aux titulaires du **Certibiocide** : la combinaison doit être justifiée, surtout avec un bébé ou une activité à domicile.' },
      { t: 'Un intervalle respecté', x: 'Dix à quinze jours entre deux visites, ni trois ni trente. Ce délai suit l’éclosion des œufs, il ne dépend pas d’un agenda commercial.' },
      { t: 'Un suivi nominatif', x: 'Un numéro, un dossier, une garantie d’un an et une attestation : vous devez pouvoir reprendre la conversation là où elle s’était arrêtée.' },
    ],
  },
  faq: [
    { q: 'Une application peut-elle identifier une punaise de lit de façon fiable ?', a: 'Elle donne une piste, pas une certitude. Les larves, les mues et les photos floues la trompent facilement. Ajoutez une règle dans l’image et notez l’endroit de la trouvaille. Faites ensuite confirmer par un professionnel avant toute dépense. Notre réponse sur photo est gratuite, y compris quand il s’agit d’un tout autre insecte.' },
    { q: 'J’exerce à domicile à Issy : dois-je fermer mon cabinet pendant le traitement ?', a: 'Pas forcément. Tout dépend de la pièce touchée et de la méthode. Si le foyer se limite à la chambre, vous pouvez suspendre les rendez-vous une journée seulement. Retirez les sièges rembourrés en attendant et gardez la porte fermée. Nous proposons des passages en soirée ou le week-end pour limiter la gêne.' },
    { q: 'Mon enfant peut-il aller à la crèche si nous avons des punaises de lit ?', a: 'Oui, avec quelques précautions. Habillez-le de vêtements lavés et gardés dans un sac fermé, laissez son doudou habituel à la maison ou lavez-le à 60 °C. Informez la direction qu’un traitement est prévu. Elle pourra surveiller les couchettes et vous rendre le linge de sieste plus régulièrement.' },
    { q: 'Quand puis-je reboucher les fissures de ma chambre ?', a: 'Après le second passage, et pas avant l’accord du technicien. Fermer trop tôt enfermerait des insectes ou des œufs. Commencez par la plinthe derrière le lit, puis les prises et les tuyaux. Choisissez un joint souple dans un bâtiment ancien. Laissez les trappes et les grilles d’aération dégagées, quel que soit l’immeuble.' },
    { q: 'Mettre un réveil la nuit permet-il de trouver les punaises de lit ?', a: 'Parfois, mais l’inspection de jour donne de meilleurs résultats. La lumière soudaine les fait fuir et elles ne sortent pas toutes chaque nuit. Si vous essayez, bougez peu, éclairez la tête de lit et gardez du ruban adhésif à portée de main. Ensuite, dormez : votre fatigue n’aide pas à trouver la cachette.' },
    { q: 'Qui prévenir en urgence dans une tour d’Issy-les-Moulineaux ?', a: 'Le gestionnaire de l’immeuble et votre propriétaire, par écrit, puis un professionnel. Précisez la colonne et l’étage : ces deux informations permettent de savoir quels logements contrôler. Nous répondons au 07 68 07 72 19, tous les jours. Le 0806 706 806 renseigne aussi les locataires sur leurs droits.' },
  ],
}
export default plus
