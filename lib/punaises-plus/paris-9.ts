import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75109',
  signes: {
    titre: 'De l’Opéra à Rochechouart : les indices de punaises de lit que l’on prend pour autre chose',
    intro: 'Une croûte de sang, une graine de quinoa, un éclat de vernis : le cerveau préfère toujours l’explication rassurante. Voici de quoi trancher sans se raconter d’histoires.',
    items: [
      'Posez l’insecte sur une feuille à petits carreaux : un adulte, de 5 à 7 mm, dépasse à peine de sa case. Dans un studio de **Rochechouart**, regardez l’intérieur du caisson d’un lit escamotable.',
      'Une larve affamée est quasi incolore. Sur un drap blanc, c’est son ombre que l’on voit bouger, plus que son corps.',
      'Ronds d’un côté, plats de l’autre, collés par lots. Le revers des lés de tissu mural, dans un appartement de la **Nouvelle Athènes**, en cache parfois sous la baguette.',
      'Du poivre moulu se balaie, ces taches non. Elles ont pénétré la toile et restent après un coup de brosse.',
      'Elles démangent davantage le soir, ce qui fait croire à une piqûre fraîche. Entourez-les au stylo : le lendemain, vous saurez lesquelles sont nouvelles.',
      'Le mécanisme d’un lit qui se replie, vu de côté. La colonie occupe le pli, juste là où l’on n’a jamais passé la main.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit et logement à Paris 9e : dix valeurs Insee, du berceau à la chambre d’hôtel',
    intro: 'Le 9e est jeune, touristique et familial à la fois. Trois publics, trois manières de faire entrer un insecte sans le savoir. Les données ci-dessous aident à les distinguer.',
    lignes: [
      { i: 'Hôtels au 1er janvier 2026', v: '183 hôtels, 8 633 chambres', x: 'De quoi changer d’adresse chaque nuit pendant six mois. Leurs murs mitoyens sont aussi ceux d’appartements habités.' },
      { i: 'Habitants de 25 à 39 ans', v: '17 697, soit 30,9 %', x: 'L’âge où l’on achète un premier vrai lit, où l’on prépare une chambre de bébé, où l’on change d’adresse.' },
      { i: 'Familles monoparentales', v: '2 244, contre 2 070 en 2012', x: 'Leur nombre augmente. Deux foyers pour un enfant, c’est deux lits à surveiller et un seul calendrier.' },
      { i: 'Enfants de moins de 15 ans', v: '7 019, soit 12,3 %', x: 'Anniversaires, siestes, lits superposés : la chambre d’enfant accueille plus de monde que celle des parents.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '5 640, soit 18,1 %', x: 'Près d’un sur cinq. Demandez à votre nouveau voisin s’il a tout ce qu’il lui faut : c’est aussi ainsi que l’on apprend.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '17,6 ans', x: 'Les locataires restent 7,4 ans en moyenne. Chez les premiers, on inspecte des meubles anciens ; chez les seconds, des meubles arrivés récemment.' },
      { i: 'Logements de trois pièces', v: '6 770, contre 6 355 en 2012', x: 'La taille familiale par excellence : une chambre pour les grands, une pour les petits, un canapé pour les autres.' },
      { i: 'Résidences secondaires et occasionnelles', v: '6 202, contre 4 036 en 2012', x: 'Plus de deux mille logements supplémentaires, occupés par épisodes, dans des immeubles habités toute l’année.' },
      { i: 'Auberges de jeunesse et centres sportifs', v: '2 établissements, 260 places', x: 'Une offre modeste, à surveiller lit par lit, comme toute chambre partagée.' },
      { i: 'Logements achevés avant 1919', v: '21 098, soit 67,7 %', x: 'Plafonds hauts et tuyauteries rajoutées : regardez le trou autour du tuyau avant la rosace du plafond.' },
    ],
    note: 'Source unique : Insee, avec le recensement 2023 et la statistique du tourisme au 1er janvier 2026. Ces effectifs renseignent sur les occupants et leurs logements, pas sur les insectes. Pour la prévalence publiée par l’Anses et d’autres repères, lisez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement contre les punaises de lit : que prévoir dans votre logement du 9e ?',
    intro: 'Le 9e aime les meubles qui se plient, se glissent et disparaissent. Chaque mécanisme crée un angle mort. Voici comment nous l’abordons.',
    lignes: [
      { l: 'Studio avec lit escamotable', risque: 'Caisson, vérins, sangles, dos du panneau', methode: '**Vapeur** dans le caisson, **froid** sur le matelas', preparer: 'Laisser le lit ouvert depuis la veille' },
      { l: 'Trois-pièces familial, rue des Martyrs', risque: 'Lits superposés, coffre à jouets, chambre des parents', methode: 'Cryogénie des literies d’enfants, vapeur sur les montants', preparer: 'Mettre les peluches en sac, laver ce qui supporte 60 °C' },
      { l: 'Appartement contre un hôtel', risque: 'Mur mitoyen, placard adossé, conduit', methode: 'Traitement du couchage, inspection du mur des deux côtés', preparer: 'Écrire à la direction de l’hôtel et au syndic' },
      { l: 'Salon ancien de la Nouvelle Athènes', risque: 'Méridienne, tissu mural, rideaux doublés', methode: '**Neige carbonique** sur les étoffes, sans contact humide', preparer: 'Dégager les murs, signaler les tissus restaurés' },
      { l: 'Loge ou local d’artistes', risque: 'Canapé, malles, cintres rembourrés', methode: 'Protocole **mixte** un jour de relâche', preparer: 'Séparer les costumes des affaires personnelles' },
      { l: 'Chambre sous les toits', risque: 'Lit contre la pente, vasistas, tapis', methode: 'Froid sur le lit, vapeur sèche dans les angles', preparer: 'Débarrasser le sol, garder les sacs dans la pièce' },
    ],
    fin: 'Première tranche de prix d’un traitement des punaises de lit : 290 € TTC, pour un studio ou un T1, visite de rappel comprise. Le trois-pièces, l’hôtel ou la loge font l’objet d’un devis gratuit. La page [prix du traitement des punaises](/tarifs/punaises-de-lit) indique ce qui fait monter ou descendre le total.',
  },
  guide: {
    titre: 'Le guide du 9e : acheter un lit, attendre un bébé, partir en tournée, et tenir les punaises de lit à distance',
    intro: 'Les moments où l’on change de lit sont rares dans une vie. Ce sont aussi ceux où l’on fait le moins attention. Le 9e, avec ses jeunes ménages et ses métiers de nuit, les concentre.',
    blocs: [
      {
        t: 'Cent nuits pour essayer un matelas : et la nuit d’avant ?',
        paras: [
          'Vous commandez un matelas en ligne, il arrive roulé dans un carton, vous avez cent nuits pour changer d’avis. Très bien. D’autres clients aussi ont changé d’avis. Que devient ce qui est rendu ? Cela dépend du vendeur, et la question mérite d’être posée avant le paiement : « Est-ce un article neuf, d’exposition ou remis en état ? » **Exigez la réponse par écrit.**',
          'À la réception, regardez l’emballage. Un film intact, soudé en usine, est bon signe. Un sac refermé au ruban, sans numéro, appelle un examen avant d’entrer dans la chambre. Déroulez le matelas dans le séjour, sur un drap blanc, et passez les coutures à la lampe tant qu’il reprend sa forme. Gardez le carton trois jours au lieu de le déchirer dans l’enthousiasme.',
          'L’autre question est celle du sommier. On pose un matelas neuf sur une base que l’on n’a jamais regardée, et le confort retombe en quinze jours. Si vous changez de literie parce que vous vous grattez la nuit, arrêtez tout : l’achat ne supprimera pas la cause. Faites d’abord examiner le cadre, puis [traiter le sommier](/blog/cryogenie-punaises-de-lit-sommier) s’il est atteint. Vous choisirez ensuite votre confort, et votre période d’essai servira vraiment à juger le matelas.',
        ],
      },
      {
        t: 'Préparer une chambre de bébé avec des meubles d’occasion',
        paras: [
          'Le berceau vient d’une collègue, la commode d’un site d’annonces, le fauteuil d’allaitement d’une cousine. Rien de plus sensé : ces objets servent quelques mois. Accordez-leur seulement un sas. Pendant les semaines où la pièce est vide, chaque meuble passe par le même contrôle, tiroirs sortis, vis dévissées d’un tour, toile du dessous éclairée.',
          'Hiérarchisez. Un lit à barreaux en bois se nettoie et s’inspecte en dix minutes. Un **matelas de berceau d’occasion**, non : achetez-le neuf. Le fauteuil rembourré se situe entre les deux, il se regarde longuement et, au moindre point noir, il reste sur le palier de votre collègue. Les vêtements reçus en sac passent à 60 °C quand l’étiquette le permet.',
          'Et si des punaises apparaissent pendant la grossesse ou après la naissance ? Pas de panique, et pas d’aérosol. Les méthodes par le froid et la vapeur évitent d’introduire un insecticide près de l’enfant. Dites au téléphone la date du terme ou l’âge du bébé, nous construirons le planning autour des siestes. Notre article sur [les punaises et les tout-petits](/blog/punaises-de-lit-bebe) répond aux questions qui restent.',
        ],
      },
      {
        t: 'De l’autre côté de votre tête de lit, un hôtel',
        paras: [
          'Avec 183 hôtels recensés par l’Insee, le 9e fait dormir côte à côte des habitants et des voyageurs qui ne se verront jamais. Votre chambre touche peut-être celle d’un couple de Milan arrivé hier. Un mur de briques, un ancien conduit, une gaine électrique commune : c’est mince, à l’échelle d’un insecte. Cela ne signifie pas que l’hôtel a un problème, ni que vous en aurez un.',
          'Si des traces se concentrent sur ce mur, demandez un rendez-vous au directeur, sans passer par la réception un samedi soir. Apportez les photos et un croquis avec les hauteurs. **Il a intérêt à savoir avant ses clients.** Proposez que les deux côtés soient inspectés le même jour. Un professionnel de l’hôtellerie comprendra tout de suite l’économie que cela représente.',
          'L’inverse arrive aussi : l’hôtel découvre un foyer et cherche à prévenir la copropriété. Accueillez l’information comme un service rendu. En attendant les visites, écartez votre tête de lit du mur, calfeutrez provisoirement le tour de l’applique avec un ruban, et contrôlez chaque semaine. Évitez de percer, d’enduire ou de pulvériser : vous déplaceriez les insectes de quelques centimètres, dans une direction inconnue.',
        ],
      },
      {
        t: 'Musiciens, comédiens, techniciens : quand le métier change de lit tous les soirs',
        paras: [
          'Lille lundi, Dijon mardi, retour à Pigalle mercredi à quatre heures du matin. Le sac de tournée ne se défait jamais complètement. On dort dans des chambres choisies par quelqu’un d’autre, on s’assoupit dans le canapé d’une loge où cinquante personnes se sont assises avant nous. Un théâtre n’est pas un nid, un [fauteuil de salle](/blog/punaises-de-lit-cinema) non plus. **Le canapé de la loge, lui, sert parfois de lit.**',
          'Emportez une housse légère où glisser la valise ouverte, et faites de l’inspection du soir un réflexe de métier, comme l’accord d’un instrument. Coutures, tête de lit, table de nuit : trois minutes. De retour, l’étui et le matériel restent dans l’entrée. Le linge passe directement à la machine. La veste de scène, si elle craint l’eau, attend dans une housse zippée.',
          'Dans la compagnie, la parole circule vite, et la gêne encore plus vite. Désignez une personne à qui l’on peut signaler un hébergement douteux sans mettre tout le monde mal à l’aise. Si l’un de vous traite son logement, adaptez ses dates : le second passage, dix à quinze jours après, tombe forcément pendant la tournée. Un proche muni d’une clé et d’un numéro de téléphone règle la question.',
        ],
      },
      {
        t: 'Le lit qui rentre dans le mur',
        paras: [
          'Le matin, on pousse, et la chambre redevient un salon. Dans les petites surfaces du 9e, le lit escamotable change la vie. Il change aussi la manière de chercher. Quand il est relevé, le matelas se retrouve à la verticale, tête en bas, dans un caisson obscur chauffé par le mur. La literie n’y voit la lumière que lorsque quelqu’un s’apprête à dormir.',
          'Une fois par mois, un matin de congé, laissez-le ouvert deux heures. Éclairez le fond du caisson, les sangles qui retiennent la couette, le dos du panneau décoratif, les coins où les vérins sont fixés. Passez l’aspirateur dans la rainure basse, là où les miettes et la poussière descendent. **Un point noir à cet endroit vaut dix piqûres douteuses.**',
          'Le jour d’une intervention, indiquez le modèle et le mode de fixation. Personne ne doit démonter un vérin sous tension pour attraper un insecte. Nous travaillons lit ouvert, puis à mi-course si le mécanisme peut être bloqué. Le matelas, généralement mince, réagit bien au froid. Ne refermez pas le lit avant d’avoir demandé quand le faire : l’air doit circuler, et le contrôle suivant commence par ce que l’on voit à l’ouverture.',
        ],
      },
      {
        t: 'Huiles essentielles, poudre blanche, boules odorantes : l’essai du dimanche',
        paras: [
          'Avant d’appeler, on essaie quelque chose. Une vaporisation de lavande sur l’oreiller, un cordon de poudre autour des pieds du lit, une recette lue à minuit. Au réveil, moins de piqûres : victoire. Trois jours plus tard, elles reviennent, un peu plus loin. L’insecte n’a pas été tué, il a changé de rive.',
          'Un répulsif éloigne, il n’élimine pas. Dans un appartement, éloigner signifie pousser vers le canapé ou vers le voisin. Quant à la terre de diatomée, elle agit lentement, se disperse au moindre courant d’air et irrite les voies respiratoires quand on en met trop. Nos articles sur les [répulsifs](/blog/repulsif-punaises-de-lit) et sur la [terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit) font le tri entre usage raisonnable et fausse bonne idée.',
          'Ce que vous pouvez faire utilement tient sans produit. Laver à 60 °C, enfermer, aspirer les coutures puis jeter le sac dehors, écarter le lit, photographier. **Et noter tout ce que vous avez déjà appliqué**, avec le nom exact. Dites-le au technicien, même si vous en rougissez. Une poudre oubliée sous une plinthe modifie le traitement des punaises de lit à prévoir, et un spray récent peut masquer les traces que nous cherchons.',
        ],
      },
      {
        t: 'Se séparer : qui part avec le lit ?',
        paras: [
          'On partage les livres, la vaisselle, la plante. Le lit pose une question à part. L’un n’en veut plus, l’autre n’a pas les moyens d’en racheter un. S’il y a des punaises, le conflit sentimental gagne un chapitre dont personne n’avait besoin : qui les a apportées, qui paie, qui les emporte. Réglez ce chapitre-là en premier, il est le seul à empirer avec le temps.',
          'Traitez **avant le partage des meubles**. Un logement, une facture, deux passages, une attestation dont chacun garde une copie. Après seulement, les cartons partent dans deux directions. Faire l’inverse, c’est créer deux infestations, deux factures et une dispute supplémentaire. Si l’un des deux a déjà quitté l’appartement, il contrôle ses affaires à la nouvelle adresse et le dit franchement.',
          'Avec des enfants, une règle commune évite bien des messages amers. Les deux parents reçoivent les mêmes photos, le même devis, le même compte rendu. Les peluches voyagent propres. Aucun des deux ne retient le doudou en otage au nom de l’hygiène. Le traitement des punaises de lit n’a pas à entrer dans un dossier de garde : c’est un incident domestique, qui se termine. Une dernière chose : si le lit reste chez l’un des deux, changez-le de mur. Le geste est symbolique, il a aussi une vertu pratique, celle de montrer enfin la plinthe que personne n’avait vue depuis l’emménagement.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Paris 9e : un traitement type en six temps, avant l’arrivée d’un bébé',
    intro: 'Situation type : un trois-pièces de la rue des Martyrs, un terme prévu dans deux mois, un fauteuil d’occasion et des points noirs découverts sous son assise.',
    etapes: [
      { t: 'Isoler le suspect', x: 'Le fauteuil reste dans la pièce où il se trouve, sous une housse fermée. Une photo de l’envers part sur WhatsApp.' },
      { t: 'Parler du calendrier', x: 'La date du terme est donnée dès le premier échange. Le devis, gratuit, propose une méthode sans insecticide dans la future chambre.' },
      { t: 'Laver par petites charges', x: 'Le trousseau reçu en sac passe à 60 °C. Le futur père porte les sacs et vide la commode ; la future mère tient la liste et ne soulève rien.' },
      { t: 'Agir une première fois', x: 'Le fauteuil est traité au froid, la plinthe à la vapeur, le lit des parents contrôlé. Aucun autre foyer n’est repéré.' },
      { t: 'Confirmer', x: 'De dix à quinze jours après, le second passage reprend le fauteuil et regarde le berceau. La chambre peut être finie de décorer.' },
      { t: 'Accueillir', x: 'L’enfant arrive, l’attestation est dans le tiroir, la garantie court un an. Un drap uni permet de garder un œil sur le matelas.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir sa société de désinsectisation à Paris 9e en cas de punaises de lit',
    intro: 'Une vitrine bien placée ou un site rapide ne disent rien du travail. Six habitudes de client averti, à appliquer avant de donner votre code d’immeuble.',
    criteres: [
      { t: 'Décrire, puis se taire', x: 'Racontez votre situation et laissez parler. Un exterminateur expérimenté rebondit sur les détails : le mur de l’hôtel, le lit pliant, le bébé.' },
      { t: 'Faire répéter le prix', x: 'Le total doit être le même au téléphone et sur le devis. Chez nous, il part de **290 € TTC** pour un studio ou un T1.' },
      { t: 'Demander ce qui se passe après', x: 'La bonne réponse mentionne un second passage déjà compris, puis une garantie écrite. La nôtre est d’un an.' },
      { t: 'Vérifier le certificat', x: 'Nom, organisme, date : le **Certibiocide** se lit en trois secondes. Il est exigé pour employer un insecticide professionnel.' },
      { t: 'Annoncer vos contraintes', x: 'Travail de nuit, relâche le lundi, sieste à quatorze heures. Si personne n’en tient compte à l’oral, personne n’en tiendra compte sur place.' },
      { t: 'Garder les papiers ensemble', x: 'Devis signé, facture, attestation, photos : un seul dossier, partagé avec votre bailleur ou votre syndic si besoin.' },
    ],
  },
  faq: [
    { q: 'Un matelas neuf livré roulé peut-il contenir des punaises de lit ?', a: 'C’est très peu probable s’il sort d’usine sous film soudé. Le doute existe pour un article retourné, d’exposition ou remis en état. Demandez l’origine par écrit, ouvrez l’emballage dans le séjour et contrôlez les coutures. Pensez aussi au camion qui reprend l’ancien : le vieux matelas doit descendre sous housse fermée, avant l’arrivée du neuf.' },
    { q: 'Comment traiter un lit escamotable sans abîmer le mécanisme ?', a: 'Lit ouvert, en commençant par le matelas, puis le caisson et la face arrière du panneau. La vapeur vise les joints en bois, le froid les textiles et les sangles. Les vérins ne se démontent pas. Transmettez une photo du mécanisme et du mode de fixation : elle permet de prévoir l’accès et d’éviter une manœuvre risquée.' },
    { q: 'Puis-je rester chez moi enceinte pendant l’intervention ?', a: 'Avec le froid ou la vapeur, aucun insecticide n’est diffusé dans la pièce. Parlez-en à votre médecin et signalez votre grossesse dès l’appel, afin que la méthode soit choisie en conséquence. Le plus confortable est de patienter dans une autre pièce ou de sortir marcher. Ne portez ni matelas ni sacs lourds pendant la préparation.' },
    { q: 'L’hôtel voisin a eu des punaises : dois-je faire traiter mon appartement ?', a: 'Pas sans indice. Faites plutôt inspecter le mur mitoyen, votre lit et le placard qui s’y adosse. Si rien n’apparaît, un contrôle hebdomadaire pendant un mois suffit : c’est environ la durée du passage de l’œuf à l’adulte à température d’appartement. Demandez à la direction la date de son second passage pour caler votre propre vérification.' },
    { q: 'La terre de diatomée suffit-elle contre une petite infestation ?', a: 'Non, il ne faut pas compter dessus seule. Elle demande un contact prolongé, n’atteint pas les insectes cachés et peut gêner la respiration si elle est respirée. Un cordon mal placé pousse aussi les punaises ailleurs. Si vous en avez déjà mis, laissez-la en place, n’en rajoutez pas et indiquez-nous exactement les endroits concernés.' },
    { q: 'Je pars en tournée demain : mon traitement peut-il commencer sans moi ?', a: 'Oui, le traitement des punaises de lit peut démarrer si une personne de confiance nous ouvre et si la préparation est faite. Laissez une note avec l’emplacement des traces. C’est une urgence raisonnable, à condition de voyager avec du linge lavé à 60 °C et une valise saine. Prévoyez d’être présent ou représenté au second passage, dix à quinze jours après le premier.' },
  ],
}
export default plus
