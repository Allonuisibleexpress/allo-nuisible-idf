import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94003',
  signes: {
    titre: 'Punaises de lit à Arcueil : ce que révèlent six détails, du sommier à la valise',
    intro: 'Ne cherchez pas partout à la fois. Suivez le trajet de l’insecte : le matelas, son support, le mur, puis ce que vous avez rapporté de l’extérieur. Six images, six endroits où regarder dans un logement arcueillais.',
    items: [
      'Elle marche, elle ne saute pas et ne vole pas. Dans un appartement récent, soulevez le tissu noir agrafé sous le sommier tapissier : l’adulte y passe la journée, à plat contre le bois.',
      'Plus claires, plus petites, elles se nourrissent comme les adultes. Le bourrelet du matelas bébé et la fermeture éclair d’une housse de canapé méritent une lampe tenue tout près.',
      'La femelle les cimente un par un, 200 à 500 au cours de sa vie. Dans une maison de la **Cité-jardins**, regardez l’arrière des baguettes et des cadres accrochés au-dessus du lit.',
      'Comme des piqûres de feutre fin, en paquets serrés. Sur un mur peint en blanc, elles descendent en général du bas d’une affiche ou du cache d’une applique.',
      'La démangeaison peut survenir plusieurs jours après la morsure. Remontez donc le fil : hôtel, train de nuit, week-end chez des amis, meuble livré la semaine d’avant.',
      'Toutes les tailles réunies, des plus pâles aux plus brunes : plusieurs générations cohabitent. Photographiez avant de toucher, puis isolez la literie sans la traîner dans l’entrée.',
    ],
  },
  chiffres: {
    titre: 'Arcueil en neuf mesures : ce que le logement change dans la lutte contre les punaises de lit',
    intro: 'Deux villes se superposent ici. Celle des résidents, locataires pour l’essentiel, et celle des passants, qui dorment une nuit près de leur réunion du lendemain. Les tableaux de l’Insee éclairent les deux.',
    lignes: [
      { i: 'Chambres d’hôtel au 1er janvier 2026', v: '252, dans 2 établissements', x: 'Un trois étoiles et un quatre étoiles : le confort ne protège pas des valises, seul le contrôle le fait.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 120 places de lit', x: 'On y reste plusieurs nuits, avec cuisine et placards : la visite entre deux séjours doit aller au-delà du lit.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '358', x: 'Ils n’étaient que 69 en 2012. Un pied-à-terre occupé deux nuits par semaine laisse les traces passer inaperçues.' },
      { i: 'Locataires', v: '7 016 ménages, soit 68,1 %', x: 'Plus de deux foyers sur trois : le premier courrier part vers un bailleur, privé ou social.' },
      { i: 'Logements achevés de 2006 à 2020', v: '2 323, soit 22,9 %', x: 'Murs droits, plinthes collées, placards intégrés : moins de fentes, mais des vides derrière les coffrages.' },
      { i: 'Logements achevés avant 1946', v: '1 198 de 1919 à 1945 et 446 avant 1919', x: 'Escaliers en bois et cloisons reprises cent fois. La vapeur y prend plus de temps qu’ailleurs.' },
      { i: 'Trois-pièces', v: '3 512, soit 34,1 %', x: 'Le format le plus répandu de la ville : un salon, deux chambres, et bien vite un convertible pour les amis.' },
      { i: 'Habitants de 25 à 39 ans', v: '5 353, soit 24,1 %', x: 'L’âge des missions, des vols de week-end et du premier enfant : trois raisons de surveiller son sac.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '1 288, soit 12,5 %', x: 'Un sur huit. Pour eux, la première nuit sur place mérite un drap blanc et une lampe.' },
    ],
    note: 'Les données de logement sont celles du recensement 2023, l’hébergement touristique est arrêté au 1er janvier 2026 ; toutes proviennent de l’Insee. Elles décrivent un cadre de vie et ne disent rien du nombre de foyers infestés. Les estimations nationales figurent dans le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'À chaque adresse d’Arcueil son traitement contre les punaises de lit',
    intro: 'Un pavillon accolé à ses voisins se comporte presque comme un immeuble, une chambre d’hôtel presque comme un hall de gare. Le tableau associe chaque lieu à la méthode que nous proposerions en premier.',
    lignes: [
      { l: 'Studio près de la gare de Laplace', risque: 'Canapé-lit, sac de sport, penderie ouverte', methode: '**Froid** sur le convertible, vapeur le long des murs', preparer: 'Suspendre les manteaux hors de la pièce, vider le dessous du lit' },
      { l: 'Trois-pièces récent avec bébé', risque: 'Lit à barreaux, table à langer, fauteuil d’allaitement', methode: '**Cryogénie** dans la chambre d’enfant, sans produit', preparer: 'Laver tours de lit et gigoteuses à 60 °C' },
      { l: 'Pavillon accolé de la Cité-jardins', risque: 'Mur mitoyen, escalier, petites chambres sous le toit', methode: 'Vapeur sur les boiseries, contrôle proposé au voisin', preparer: 'Ouvrir les placards sous pente et les trappes' },
      { l: 'Appartement social au Chaperon-Vert', risque: 'Passages de tuyaux, bas de porte, fauteuils', methode: 'Protocole **mixte** après inspection de la montée', preparer: 'Joindre au message du bailleur la date des premiers signes' },
      { l: 'Pied-à-terre de semaine', risque: 'Valise à demeure, couette jamais changée', methode: 'Recherche approfondie, puis froid sur la literie', preparer: 'Donner la date de la dernière nuit passée sur place' },
      { l: 'Chambre d’hôtel ou de résidence de tourisme', risque: 'Tête de lit fixe, porte-bagages, banquette', methode: 'Neige carbonique et contrôle des chambres autour', preparer: 'Retirer la chambre de la vente avant tout ménage' },
    ],
    fin: 'Un cas ne rentre dans aucune case : le logement en travaux, avec cloisons ouvertes et meubles sous bâche. Attendez notre passage avant de refermer les doublages. Pour estimer la dépense selon le nombre de pièces, lisez [le tarif d’un traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Bureau, hôtel, berceau, mur mitoyen : tenir les punaises de lit à distance à Arcueil',
    intro: 'Sept chapitres indépendants. Ouvrez celui qui vous concerne aujourd’hui, gardez les autres pour le prochain déplacement ou le prochain chantier.',
    blocs: [
      {
        t: 'Une nuit d’hôtel pour le travail : le contrôle des cinq premières minutes',
        paras: [
          'Avec 252 chambres et une résidence de tourisme de 120 places, Arcueil héberge des voyageurs toute l’année. Vous êtes peut-être l’un d’eux, ou un habitant qui dort ailleurs deux soirs par mois. Le réflexe est identique. Gardez la valise fermée sur le carrelage de la salle de bains. Tirez le drap à un angle, côté tête, observez la couture. Éclairez ensuite la fente entre le mur et la tête de lit.',
          'Rien à signaler ? Posez votre bagage sur le porte-valise, à distance du lit, et laissez vos vêtements dedans plutôt que dans les tiroirs. Un point suspect ? N’effacez rien, prenez une photo, appelez la réception et demandez une chambre qui ne soit ni voisine, ni au-dessus, ni au-dessous. Un hôtelier attentif vous remerciera de ce signalement.',
          'Au retour, l’ordre des gestes compte davantage que leur nombre. D’abord le linge en machine, ensuite l’aspirateur dans les poches de la valise, enfin son rangement loin de la chambre. Une housse de costume se secoue et se vérifie au col, près des coutures. Le déroulé complet est dans [punaises de lit à l’hôtel, que faire](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Hôteliers et gérants : une chambre bloquée coûte moins qu’un étage traité',
        paras: [
          'Un client se plaint à neuf heures, la chambre est relouée à quinze. Entre les deux, une décision. Bloquer la chambre fait perdre une nuitée ; la remettre en vente expose le suivant, puis les pièces mitoyennes. Écrivez la règle avant d’en avoir besoin : **une plainte, un contrôle, une fermeture jusqu’à la réponse**. Le personnel de nuit n’a plus à improviser, et la réception sait quoi répondre au client suivant sans inventer une panne de douche.',
          'Équipez l’office de deux lampes et d’un cahier. On y inscrit la date, le numéro, ce qui a été vu, par qui. Le linge de la chambre suspecte descend dans un sac à part, jamais sur le chariot commun. Les rideaux et la banquette restent en place : les sortir dans le couloir ferait voyager ce que l’on cherche à contenir.',
          'Notre visite vise la chambre signalée et son entourage : les côtés, le dessus, le dessous. La cryogénie rend la pièce sans dépôt de produit sur les tissus, un avantage quand un client arrive le lendemain du second passage. Chaque traitement des punaises de lit donne lieu à une attestation, que vous pouvez présenter à un client ou à votre enseigne. Les [offres aux professionnels](/professionnels) détaillent la façon d’organiser des contrôles réguliers.',
        ],
      },
      {
        t: 'Open space et télétravail : la chaise de bureau n’est pas un lit',
        paras: [
          'La ville accueille de grands employeurs, et ses bureaux se remplissent chaque matin. Un collègue annonce des punaises chez lui, l’étage s’inquiète. Gardons la mesure. L’insecte suit un dormeur, il quitte rarement une chambre pour un siège où l’on reste éveillé en pleine lumière. Un sac peut toutefois en transporter une d’un point à un autre.',
          'La bonne réponse d’un service du personnel tient en trois mots : écouter, isoler, contrôler. On remercie celui qui parle, on lui propose un casier ou un sac fermé pour ses affaires, on regarde le fauteuil et la moquette autour de son poste. Pas de courriel collectif avec un prénom. L’anonymat encourage les suivants à parler. Pas non plus de pulvérisation générale décidée un vendredi soir, qui traiterait la peur plutôt que l’insecte.',
          'Chez vous, le télétravail apporte un avantage inattendu : vous voyez votre logement de jour. Profitez d’une pause pour ouvrir le canapé en pleine lumière. Si vous travaillez sur votre lit, rangez l’ordinateur et les dossiers ailleurs le soir. Le sujet, côté salarié et côté employeur, est traité dans [punaises de lit au travail](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'Pavillons groupés de la Cité-jardins : quand la maison touche la suivante',
        paras: [
          'Il y a un siècle, on a bâti ici des pavillons assemblés par deux, parfois jusqu’à six. Certains tiennent encore debout dans leur forme d’origine. Un jardin devant, un mur partagé sur le côté : le charme du village, avec une contrainte d’immeuble. Une poutre, une gaine, un comble continu peuvent relier deux chambres dont les portes donnent sur des rues différentes.',
          'Si vous trouvez des traces du côté mitoyen, prévenez l’autre famille avant même de fixer une date. Il ne s’agit pas de chercher un coupable. Demandez-lui simplement de déplacer son lit et de regarder la plinthe opposée. Les deux familles gagnent à regarder leurs murs avec la même lampe et le même soir, puis à comparer. Deux inspections la même semaine valent mieux que deux traitements à trois mois d’écart. Le devis de chacun reste séparé, comme la facture.',
          'Avant de refaire l’isolation ou de coffrer un mur, contrôlez ce qui se trouve derrière. Une cloison fermée sur une colonie transforme une recherche simple en puzzle. À l’inverse, un chantier bien mené joue pour vous : rainures rebouchées, plinthes jointées, prises posées au ras du plâtre. Demandez à l’artisan de vous laisser voir le mur nu, une lampe à la main, avant la pose des plaques de plâtre.',
        ],
      },
      {
        t: 'Bébé arrive : préparer la chambre sans peur et sans produit',
        paras: [
          'On vous donne un berceau, des bodies, un fauteuil. Les cadeaux de seconde main font du bien au portefeuille, à condition de passer par une petite douane. Le bois du berceau se démonte et s’essuie sur un drap blanc. Les vêtements vont au lavage à 60 °C s’ils le supportent, ou au congélateur à −20 °C pendant 72 heures au moins. Le matelas, lui, s’achète neuf.',
          'Laissez le lit à distance du mur et des rideaux. Pas de tour de lit épais, pas de coffre à peluches coincé dessous : la sécurité du sommeil et la surveillance y gagnent ensemble. Un nourrisson ne peut pas dire qu’il se gratte. Regardez ses joues, ses mains, le pli du drap au moment du change, puis montrez tout bouton inhabituel au médecin.',
          'Si vous découvrez des punaises pendant la grossesse ou après la naissance, dites-le dès le premier message : nous traitons la demande comme une urgence et cherchons un créneau proche. Nous privilégions alors le froid et la vapeur autour de l’enfant, et nous expliquons pièce par pièce ce qui sera fait. L’insecte ne transmet pas de maladie connue, rappelle l’Anses. Il vole du sommeil, ce qui suffit à justifier une réaction rapide. Conseils détaillés : [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Un pied-à-terre vide cinq jours sur sept : la fausse tranquillité',
        paras: [
          'Le nombre de logements occasionnels est passé de 69 à 358 entre 2012 et 2023. Derrière ce chiffre, des consultants, des grands-parents venus aider, des couples à distance. On arrive le mardi, on repart le jeudi. On attribue les boutons au trajet, à la chaleur, à la couette. Deux mois passent sans que personne ne voie le lit à la lumière du jour.',
          'L’absence n’affame pas l’insecte assez longtemps pour le tuer. Il attend, bien plus patient que votre abonnement de train. Prenez une habitude de marin : en quittant le studio, tirez la couette jusqu’au pied, laissez le drap blanc apparent, notez la date sur un papier. À votre retour, lisez le drap avant de vous coucher dessus.',
          'En cas de trace, pensez à votre autre maison. Le même sac relie les deux adresses, avec la même trousse et le même pyjama. Un traitement des punaises de lit limité au studio ne servirait à rien si l’insecte vous attend dans l’autre chambre. Contrôlez les deux literies le même week-end, celle où vous dormez le moins en premier, puis laissez un change dans chaque logement jusqu’à la fin du traitement. Pour l’intervention, les clés peuvent être confiées à une personne de confiance, dès lors que vous avez donné votre accord et décrit les lieux.',
        ],
      },
      {
        t: 'Prévenir le bailleur : la lettre qui obtient une réponse',
        paras: [
          'Près de sept ménages arcueillais sur dix sont locataires (68,1 %). Le premier message a donc un destinataire tout trouvé. Écrivez court. Une phrase pour l’adresse et l’étage, une pour la date des premiers boutons, une pour ce que vous demandez : un contrôle, puis un traitement des punaises de lit par un professionnel. Joignez deux photos, l’une de près, l’autre du lit entier.',
          'Évitez les reproches et les diagnostics sur le voisin. Un gestionnaire a besoin de situer le problème, pas de l’arbitrer. Si la résidence a un gardien, prévenez-le aussi, de vive voix. Proposez deux plages horaires et précisez si un enfant en bas âge, un animal ou une personne fragile vit dans le logement ; ces détails orientent la méthode.',
          'Le silence s’installe ? Relancez par courrier recommandé, en rappelant la date de votre premier message, et citez l’article 6 de la loi du 6 juillet 1989, qui impose un logement exempt de nuisibles. Le numéro 0806 706 806 oriente ensuite les occupants vers les bons interlocuteurs. Pendant ce temps, dormez dans votre lit et tenez un petit relevé des nuits : il donnera du poids à votre dossier.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Arcueil : comment se passent les semaines d’un trois-pièces',
    intro: 'Imaginons un couple, un bébé de six mois et un salon où dort parfois un ami. Retour de déplacement, premiers boutons, puis tout s’organise.',
    etapes: [
      { t: 'Jour de la photo', x: 'Le couple envoie l’image d’un insecte trouvé dans la fermeture de la valise. Nous demandons où elle a été ouverte, et si le bébé dort dans la même pièce.' },
      { t: 'Prix et accord', x: 'Le devis gratuit précise la méthode prévue dans chaque chambre. Le propriétaire le reçoit en copie et donne son accord écrit.' },
      { t: 'Mise en ordre', x: 'Linge de lit et gigoteuses à 60 °C, valise en sac fermé, dessus de meubles dégagé. Le berceau reste monté à sa place.' },
      { t: 'Passage numéro un', x: 'La chambre des parents d’abord, celle du bébé au froid, puis le canapé. Nous montrons les endroits trouvés et ceux qui sont propres.' },
      { t: 'Passage numéro deux', x: 'Dix à quinze jours ont passé. Nous reprenons chaque cachette et examinons la valise une seconde fois, compartiments compris.' },
      { t: 'Une année couverte', x: 'Attestation en main, le couple garde un drap clair au canapé. Si une trace revient dans les pièces traitées, un appel suffit pour activer la garantie.' },
    ],
  },
  choisir: {
    titre: 'Quel professionnel contre les punaises de lit à Arcueil ? Les six réponses à obtenir',
    intro: 'Peu importe que vous dirigiez un hôtel ou louiez vingt mètres carrés : les bonnes questions sont les mêmes. Une société de désinsectisation doit pouvoir y répondre sans consulter personne.',
    criteres: [
      { t: 'Combien, exactement ?', x: 'Un prix donné avant le déplacement, puis confirmé par écrit. Chez nous, **dès 290 € TTC** pour un studio ou un T1 et sur devis ensuite.' },
      { t: 'Que ferez-vous dans la chambre du bébé ?', x: 'La réponse doit nommer une méthode, pas seulement rassurer. Froid et vapeur sèche travaillent sans insecticide sur la literie.' },
      { t: 'Qui vient ?', x: 'Un technicien titulaire du **Certibiocide**, dont vous pouvez lire le certificat. C’est la règle pour utiliser un produit professionnel.' },
      { t: 'Et les œufs ?', x: 'Un exterminateur précis parle de leur éclosion et prévoit de revenir. Nos deux passages figurent dès le départ sur le devis.' },
      { t: 'Pouvez-vous rester discrets ?', x: 'Pour un hôtel, un commerce ou un palier bavard, demandez un véhicule sans marquage visible. Nous le proposons sur demande.' },
      { t: 'Quelle trace écrite ?', x: 'Une attestation avec l’adresse et les dates, et une garantie d’un an dont les conditions se lisent en quelques lignes.' },
    ],
  },
  faq: [
    { q: 'Une chambre d’hôtel quatre étoiles peut-elle avoir des punaises de lit ?', a: 'Oui, car l’insecte arrive dans les bagages et ne regarde pas le classement. La différence se joue sur la surveillance et la vitesse de réaction de l’établissement. À votre arrivée, inspectez une couture du matelas et la tête de lit. En cas de doute, demandez une autre chambre, éloignée de la première, et gardez vos photos.' },
    { q: 'Mon entreprise doit-elle fermer si un salarié a des punaises chez lui ?', a: 'Non, un cas au domicile n’impose pas de fermer un bureau. Commencez par inspecter son poste, son fauteuil et le vestiaire. Proposez un sac fermé pour ses affaires. Un traitement ne se justifie que si l’on trouve l’insecte ou ses traces sur place. Dans le doute, une détection canine est possible sur devis.' },
    { q: 'Peut-on acheter un canapé d’exposition sans crainte ?', a: 'Le risque est faible pour un canapé jamais utilisé la nuit, mais il se vérifie quand même. Ouvrez les fermetures, soulevez les coussins, regardez l’envers du tissu agrafé. Interrogez le vendeur sur d’éventuels retours de clients. Un meuble d’occasion demande un examen plus poussé, car il a accompagné des dormeurs. Voir aussi [punaises et canapé](/blog/punaises-de-lit-canape).' },
    { q: 'Une vieille maison en pierre est-elle plus exposée qu’un immeuble neuf ?', a: 'Pas à l’arrivée de l’insecte, qui dépend des bagages et des meubles. La différence apparaît ensuite : le bâti ancien offre plus de fentes, donc une recherche plus longue. Un logement neuf a moins de cachettes dans les murs, mais les lits y restent tout aussi accueillants. Le traitement s’adapte, le nombre de passages ne change pas.' },
    { q: 'Que faire si une punaise apparaît dans la voiture après un déplacement ?', a: 'Aspirez les sièges, les rails et le coffre, puis jetez aussitôt le sac fermé dehors. Retirez les plaids et lavez-les à 60 °C. Une voiture n’est pas un lieu de repos habituel, mais elle peut relier deux logements. Surveillez surtout votre lit dans les semaines suivantes. Marche à suivre : [punaises dans la voiture](/blog/punaises-de-lit-voiture).' },
    { q: 'Un chat ou un chien ramène-t-il des punaises de lit de l’extérieur ?', a: 'Rarement, car l’insecte ne vit pas sur le pelage. Un animal qui se gratte fait d’abord penser aux puces, à montrer au vétérinaire. Son panier, en revanche, peut servir de cachette s’il est posé près du lit. Contrôlez les coutures, lavez la housse à 60 °C et signalez sa présence avant l’intervention.' },
  ],
}
export default plus
