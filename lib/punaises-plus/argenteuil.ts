import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95018',
  signes: {
    titre: 'Punaises de lit à Argenteuil : six traces, et l’endroit où les chercher',
    intro: 'Du deux-pièces en étage à la maison de coteau, la fouille commence au même endroit : la tête du lit, côté mur. Voici ce que montre chaque photo, et où regarder dans un logement argenteuillais.',
    items: [
      'Brune, plate, longue de 5 à 7 mm, elle court mais ne saute pas. Dans une tour du **Val d’Argent**, soulevez la barre de seuil entre la chambre et le couloir : elle aime ce rail étroit.',
      'De 1,5 à 4,5 mm, couleur paille, rouges après un repas. Éclairez l’envers du traversin et la bande élastique du drap-housse, deux replis que la main ne sent pas.',
      'Un millimètre, blanc nacré, collés au support. Dans une maison ancienne du **centre**, regardez sous le nez des marches et dans les entailles du parquet, à la loupe.',
      'De l’encre séchée, posée en pointillé le long d’une couture. Derrière un cadre accroché au-dessus du lit, le mur en garde parfois une petite constellation.',
      'En ligne ou en paquet, sur la peau restée hors des draps. Sur les **berges**, l’été, le moustique brouille l’enquête : ne concluez pas sans une trace sur le lit.',
      'Mues, œufs et insectes de toutes tailles réunis au même endroit. Dans un convertible, c’est la charnière centrale qu’il faut ouvrir. Photographiez, puis refermez sans secouer.',
    ],
  },
  chiffres: {
    titre: 'Argenteuil face aux punaises de lit : neuf chiffres sur les logements de la ville',
    intro: 'Aucun registre public ne recense les punaises par commune. Le recensement, lui, dit comment on habite Argenteuil : combien de temps on reste, combien de pièces on occupe, avec qui. De quoi savoir où regarder.',
    lignes: [
      { i: 'Installés depuis dix ans ou plus', v: '22 006 ménages, soit 50,3 %', x: 'Un foyer sur deux n’a pas déménagé depuis une décennie. L’insecte n’y entre donc pas par le camion, mais par une valise, un invité ou un meuble.' },
      { i: 'Installés depuis moins de deux ans', v: '4 598 ménages, soit 10,5 %', x: 'Pour ceux-là, tout se joue la première semaine, tant que le lit est encore facile à écarter du mur.' },
      { i: 'Appartements', v: '32 591, soit 69,4 % du parc', x: 'Ils étaient 27 382 en 2012. Plus de voisins de palier, donc plus de portes à qui poser la question.' },
      { i: 'Logements d’une pièce', v: '4 287, contre 3 224 en 2012', x: 'On y dort, on y mange, on y reçoit. Un seul couchage à traiter, mais aucune pièce de repli pour stocker le linge propre.' },
      { i: 'Trois-pièces', v: '13 968, soit 32,0 %', x: 'Le format le plus courant de la ville : deux chambres et un canapé, donc trois endroits à ouvrir avant de conclure.' },
      { i: 'Bâtis entre 1946 et 1970', v: '13 266, soit 30,7 %', x: 'Plinthes rapportées, passages de tuyaux, huisseries repeintes dix fois : des joints qui se sont ouverts avec l’âge.' },
      { i: 'Familles monoparentales', v: '5 956', x: 'Un adulte pour tout préparer. Nous réduisons alors la liste à ce qui compte vraiment : le linge, le dessous des lits, l’accès aux murs.' },
      { i: 'Habitants de 65 à 79 ans', v: '10 759, soit 10,1 %', x: 'Ils étaient 8 194 en 2012. À cet âge, la réaction aux piqûres peut être discrète et retarder la découverte.' },
      { i: 'Hôtels au 1er janvier 2026', v: '5 établissements, 365 chambres', x: 'Un porte-bagages et une tête de lit vissée par chambre : deux points à vérifier à chaque départ de client.' },
    ],
    note: 'Source : Insee, recensement de 2023, et parc hôtelier au 1er janvier 2026. Ces données parlent de murs et de ménages, jamais du nombre de logements infestés. Pour l’état du problème à l’échelle du pays, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Votre logement à Argenteuil : quel traitement des punaises de lit lui correspond ?',
    intro: 'Six situations types, du studio du centre à la maison d’Orgemont. Pour chacune, le point faible du lieu, la technique que nous sortons d’abord et la seule préparation vraiment utile.',
    lignes: [
      { l: 'Studio près de la gare du centre', risque: 'Charnière du convertible, rideau qui touche le lit', methode: '**Froid** sur les tissus, vapeur sur les plinthes', preparer: 'Décrocher le rideau, le laver à 60 °C si l’étiquette l’admet' },
      { l: 'Grand appartement au Val d’Argent', risque: 'Deux ou trois chambres, barres de seuil, gaine de l’entrée', methode: 'Protocole **mixte**, toutes les chambres dans la séance', preparer: 'Numéroter les sacs de linge par chambre' },
      { l: 'Maison vigneronne du centre', risque: 'Marches, planchers disjoints, alcôve', methode: '**Vapeur sèche** à passage lent', preparer: 'Dégager l’escalier, retirer les tapis de marche' },
      { l: 'Pavillon des années 1960 au Val Notre-Dame', risque: 'Chambre du fond, lambris de l’étage', methode: 'Vapeur sur le bois, neige carbonique sur la literie', preparer: 'Vider le bas des placards qui touchent un lit, laisser le haut en l’état' },
      { l: 'Résidence récente des Coteaux', risque: 'Lit coffre, tête de lit en tissu', methode: '**Cryogénie** seule si l’alerte est jeune', preparer: 'Ouvrir le coffre et le laisser accessible' },
      { l: 'Chambre d’hôtel ou de foyer', risque: 'Porte-bagages, chevet fixé, sommier commun', methode: 'Froid chambre par chambre, contrôle des mitoyennes', preparer: 'Ne pas y remettre de client avant notre avis' },
    ],
    fin: 'Vous hésitez entre deux lignes ? Une photo du lit et le nombre de pièces suffisent pour un devis gratuit. Les éléments qui font bouger le prix sont expliqués sur la page [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit : le guide des Argenteuillais, de la berge à la butte',
    intro: 'Huit scènes ordinaires où l’insecte entre, se cache ou se fait oublier, avec ce qu’il faut faire et ce qui ne sert à rien.',
    blocs: [
      { t: 'Le canapé du salon travaille plus que votre lit', paras: [
        'On y regarde un film, on y fait la sieste, un cousin y passe trois nuits. À force, le canapé devient un deuxième couchage dont personne ne lave les draps, puisqu’il n’en a pas. Une punaise n’exige ni chambre ni oreiller : il lui faut quelqu’un d’immobile assez longtemps, dans la pénombre.',
        'Retournez-le une fois, sérieusement. Le voile noir agrafé dessous est la première chose à examiner : un coin décollé donne accès à toute la carcasse. Passez ensuite aux glissières des coussins, puis au repli entre l’assise et le dossier. Une carte rigide y descend mieux que les doigts et ramène miettes, pièces de monnaie et, le cas échéant, des peaux vides.',
        'Si vous trouvez quelque chose, ne le sortez pas sur le palier. Dans un trois-pièces, format qui représente **32,0 %** des logements de la ville, le salon touche les deux chambres : le trajet jusqu’à la porte sèmerait des insectes devant chacune. Laissez le meuble en place, dormez dans votre lit habituel et lisez notre article sur les [punaises de lit dans un canapé](/blog/punaises-de-lit-canape).',
      ] },
      { t: 'Tour du Val d’Argent : raisonner en colonne plutôt qu’en palier', paras: [
        'Dans une tour, les chambres sont empilées. La vôtre est posée sur celle du dessous, et le tuyau de chauffage qui la traverse continue vers le haut. On pense d’abord au voisin de palier parce qu’on le croise ; c’est parfois celui que l’on n’a jamais vu, un étage plus bas, qui partage le même passage de tuyau que vous.',
        'Avant de prévenir le gardien, faites un relevé simple : votre étage, la pièce touchée, le mur contre lequel se trouve le lit. S’il donne sur la cage d’escalier, notez-le aussi. Ajoutez la date des premières piqûres si vous l’avez. Ces quelques lignes orientent la visite. Une alerte isolée dans une chambre d’angle ne se traite pas comme deux plaintes l’une au-dessus de l’autre.',
        'De votre côté, une rondelle descellée autour d’un tube de radiateur mérite d’être signalée au bailleur. La refermer **après** le traitement complète le travail ; la reboucher avant enfermerait des insectes dans un vide que nous devons atteindre. Notre dossier sur les [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social) détaille la marche à suivre avec l’organisme.',
      ] },
      { t: 'Vous rénovez une vieille maison : ce que le parquet peut cacher', paras: [
        'Les maisons du centre et des pentes d’Orgemont changent de mains, puis de sols. L’Insee compte encore **4 864** résidences principales achevées entre 1919 et 1945 à Argenteuil. Quand on dépose une plinthe d’époque, on trouve de la poussière, des clous carrés, et parfois des points noirs groupés à hauteur de l’ancien lit.',
        'Pas de panique : des taches sèches peuvent dater d’il y a longtemps. Ce qui compte, c’est ce qui est frais. Humidifiez un coton, frottez ; une trace récente bave en brun rouge. Cherchez ensuite un insecte entier. Un adulte peut jeûner plusieurs mois, alors une maison vide depuis l’hiver ne prouve pas grand-chose.',
        'Faites passer le contrôle **avant** le ponçage et la peinture. Un enduit neuf masque les fentes sans tuer ce qui s’y trouve, et la vapeur sèche travaille mieux sur un joint ouvert. Demandez aussi à l’artisan de vous appeler avant de jeter une plinthe tachée : une photo prise sur le chantier vaut mieux qu’un souvenir. Si vous dormez sur place pendant les travaux, gardez un seul lit monté, au milieu de la pièce, loin des gravats et des cartons. Pour connaître les cachettes d’un intérieur ancien, voyez [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit).',
      ] },
      { t: 'Le mercredi chez grand-mère, le samedi chez un copain', paras: [
        'Un enfant d’Argenteuil peut dormir dans trois lits différents en une semaine sans que cela étonne personne. Le sac reste au pied du matelas, on le reprend le matin, on le pose sur la couette en rentrant. C’est ce dernier geste qu’il faut changer, pas la vie de famille.',
        'Donnez au sac une place fixe : un crochet, une chaise en métal, le rebord de la baignoire. Le pyjama part au lave-linge le soir du retour, à 60 °C si le tissu le supporte. La peluche favorite voyage dans une pochette fermée. L’hiver, le manteau a droit à la même patère, loin des lits où l’on entasse les vestes des invités. Trois règles, affichées à l’intérieur du placard de l’entrée, et l’enfant les applique mieux que les adultes.',
        'Et chez la grand-mère ? Proposez de changer les draps ensemble. C’est l’occasion de glisser un œil sous le matelas sans vexer. Un point brun sur la couture, une carapace transparente entre deux lattes : prenez une photo, montrez-la-nous. **Traiter les deux adresses en même temps** évite que l’insecte fasse la navette avec les vacances scolaires.',
      ] },
      { t: 'Trente ans dans la même chambre : l’habitude, meilleure cachette de toutes', paras: [
        'Les propriétaires argenteuillais occupent leur logement depuis **17,3 ans** en moyenne. À la longue, on ne voit plus sa chambre. Le lit a creusé quatre marques dans la moquette, l’armoire n’a jamais été décollée du mur, et la valise du dernier voyage sert de rangement pour les pulls.',
        'Prenez une demi-journée au printemps pour faire bouger les meubles de vingt centimètres. Pas pour nettoyer : pour regarder. Une lampe rasante le long de la plinthe, un coup d’œil au dos de la tête de lit, l’ouverture de la table de nuit tiroir par tiroir. Si le lit est ancien, les trous de vis inutilisés sont des alvéoles parfaites, à peine plus larges que l’insecte.',
        'Vous n’avez plus la force de déplacer une armoire ? N’essayez pas. Un voisin peut tenir la lampe, et une photo floue vaut mieux qu’un lumbago. Signalez-nous seulement les meubles lourds au moment du devis, pour que l’intervention soit préparée en conséquence. Profitez aussi de ce grand déplacement pour alléger le dessous du lit : une boîte fermée par saison de vêtements se contrôle d’un regard, dix sacs entassés ne se contrôlent jamais. Le **traitement des punaises de lit** va toujours plus vite dans une chambre où l’on peut faire le tour du matelas à pied.',
      ] },
      { t: 'Cinq hôtels et 365 chambres : le regard du client, celui de l’exploitant', paras: [
        'Côté client, la méthode tient en une minute. Entrez, gardez la valise à la main, ouvrez la salle de bains et posez-la dans la baignoire ou sur le carrelage. Revenez au lit, tirez le drap côté oreiller, regardez le cordon du matelas aux deux angles. Rien ? Installez-vous. Un doute ? Demandez une autre chambre, **ni mitoyenne, ni au-dessus**, et gardez une image datée.',
        'Côté exploitant, trois hôtels argenteuillais sont classés trois étoiles, avec **288** chambres. Plus la tête de lit est belle, plus elle est capitonnée, et plus elle offre de plis. Demandez à votre poseur des fixations qui se décrochent sans outil. L’équipe d’étage la soulève, passe la lampe, la repose ; l’affaire prend moins de temps qu’un lit à refaire.',
        'Si une chambre est touchée, le froid la remet en état sans odeur ni résidu, et nous examinons celles qui la bordent. Rédigez la consigne avant d’en avoir besoin : qui bloque la chambre, qui appelle, où va le linge. Affichez-la dans l’office et relisez-la avec chaque remplaçant, car la découverte tombe rarement sur la personne qui connaît la procédure. Ce que doit faire un voyageur piqué est résumé dans [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
      ] },
      { t: 'Le lit d’appoint sous l’escalier : l’objet que l’on prête à toute la famille', paras: [
        'Il se plie, il roule, il tient dans un coffre. On le sort à Noël, on le confie à une sœur installée à Sannois, il revient en février avec sa housse d’origine jamais ouverte. Ce lit-là a connu davantage de chambres que n’importe quel autre meuble de la maison, et aucun drap blanc ne l’a jamais trahi.',
        'Posez une étiquette sur le cadre avec deux colonnes : la date du départ, la date du retour. Au retour, on déplie tout, on inspecte les tubes creux, les sangles, les rivets, puis on lave la toile si elle se détache. Dix minutes sur la terrasse ou dans l’entrée carrelée suffisent, à condition de le faire **avant** de le ranger.',
        'Les tubes ouverts sont le vrai piège : on n’y voit rien. Un bouchon de plastique à chaque extrémité supprime la cachette pour quelques pièces. Si des taches apparaissent sur la toile, emballez l’ensemble dans un grand sac fermé et appelez avant de le prêter de nouveau. Chez l’emprunteur, le même examen s’impose : le lit plié contre une plinthe pendant trois semaines a eu tout le temps d’y laisser un passager. Prévenir la sœur de Sannois fait aussi partie du traitement des punaises de lit, même si la conversation est moins agréable que Noël.',
      ] },
      { t: 'Vous vendez un lit en ligne : la photo honnête protège tout le monde', paras: [
        'Le lit du petit est devenu trop court, vous le mettez en vente un dimanche soir. Avant de fixer le prix, démontez-le vous-même. Les lattes glissées dans leur fourreau de plastique, le dos des longerons, les perçages des anciennes barrières : ce sont les endroits que l’acheteur prudent demandera à voir, et ceux où une punaise passe inaperçue pendant des mois.',
        'Photographiez ces recoins de près, en pleine lumière, et joignez les images à l’annonce. Vous rassurez l’acheteur sérieux et vous gardez la preuve de l’état du meuble au départ. Si vous découvrez des points noirs, retirez l’annonce sans attendre. Vendre un sommier douteux revient à déplacer le problème de deux rues, et parfois à le voir revenir par un voisin.',
        'Vous êtes de l’autre côté de la transaction ? Demandez pourquoi le meuble part, dans quelle pièce il se trouvait et depuis quand il est démonté. Une vendeuse qui répond simplement vaut mieux qu’un rabais. Chargez les éléments un par un dans une bâche fermée, déposez-les sur un sol dur en arrivant, puis passez la lampe avant de remonter la première vis. Le matelas, lui, ne s’achète pas d’occasion : personne ne peut inspecter l’intérieur d’une mousse. Pour savoir à quoi ressemble ce que vous cherchez, gardez sous la main notre page [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
      ] },
    ],
  },
  calendrier: {
    titre: 'Du premier message au dernier contrôle : un cas type à Argenteuil',
    intro: 'Imaginons une mère et ses deux garçons dans un quatre-pièces du Val d’Argent. Une seule chambre semble touchée, celle des enfants.',
    etapes: [
      { t: 'Le soir de la découverte', x: 'Une photo du matelas part au 07 68 07 72 19. Personne ne change de lit, les draps restent en place jusqu’au lendemain matin.' },
      { t: 'Le chiffrage', x: 'Quatre pièces, un canapé, deux lits d’une place : le devis est gratuit, écrit, et couvre les deux passages. Le bailleur reçoit une copie si c’est lui qui paie.' },
      { t: 'La préparation, sans héroïsme', x: 'Une machine à 60 °C par soir, un sac fermé par enfant, et l’espace sous les lits vidé. Les jouets en plastique restent dans leur caisse.' },
      { t: 'La matinée du premier passage', x: 'Les lits passent au froid, les plinthes et les cadres à la vapeur. Avec l’accord du bailleur, les chambres du dessus et du dessous sont contrôlées.' },
      { t: 'L’attente active', x: 'Pendant 10 à 15 jours, chacun dort à sa place. Un drap clair sert de témoin : tout point noir nouveau est noté avec sa date.' },
      { t: 'Le second passage et l’année qui suit', x: 'Les larves écloses entre-temps sont traitées à leur tour. L’attestation est remise, et la garantie d’un an commence.' },
    ],
  },
  choisir: {
    titre: 'Choisir son entreprise contre les punaises de lit à Argenteuil : les six preuves à demander',
    intro: 'Confier le traitement des punaises de lit à quelqu’un, c’est lui ouvrir sa chambre. Une promesse ne coûte rien, un papier engage. Voici ce qu’une société de désinsectisation doit pouvoir vous montrer, et ce que nous montrons nous-mêmes.',
    criteres: [
      { t: 'Un devis que l’on comprend', x: 'Les pièces traitées y sont nommées, la méthode aussi. Si vous devez téléphoner pour savoir ce que recouvre une ligne, demandez une version plus claire.' },
      { t: 'Un prix donné à distance', x: 'Le nombre de pièces et une photo suffisent pour chiffrer. Chez nous, c’est **dès 290 € TTC** pour un studio ou un T1, et sur devis au-delà.' },
      { t: 'Deux dates, pas une', x: 'La première séance ne règle pas le sort de tous les œufs. Vérifiez que le retour, 10 à 15 jours après, est écrit et compris dans le total.' },
      { t: 'Un Certibiocide valide', x: 'Ce certificat encadre l’usage professionnel des insecticides. Le nom du technicien doit y figurer, demandez à le lire.' },
      { t: 'Une réponse à « et si ça revient ? »', x: 'La nôtre tient en une ligne : garantie d’un an, par écrit. Un exterminateur qui élude la question vous a déjà répondu.' },
      { t: 'Des horaires compatibles avec votre vie', x: 'Soir, samedi, dimanche : nous venons sept jours sur sept, sans majoration. En cas d’**urgence**, dites-le dès le premier message.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit remontent-elles les étages d’une tour toutes seules ?', a: 'Elles le peuvent, en suivant un tuyau ou une fente, mais elles marchent lentement et restent d’abord près du dormeur. Un étage gagné prend du temps, sauf si un meuble voyage dans l’ascenseur. C’est pourquoi un signalement rapide au bailleur limite le contrôle à quelques logements autour du vôtre.' },
    { q: 'Faut-il jeter les livres rangés dans la tête de lit ?', a: 'Non, un livre se contrôle et se garde. Feuilletez-le au-dessus d’un drap blanc, regardez le dos et la tranche. Les ouvrages suspects peuvent passer 72 heures au moins dans un congélateur réglé à −20 °C, dans un sac fermé. Laissez-les ensuite revenir à température ambiante sans ouvrir le sac.' },
    { q: 'Un chat ou un chien peut-il ramener des punaises de lit ?', a: 'C’est peu probable : l’insecte ne s’installe pas dans un pelage comme le fait une puce. En revanche, le panier posé contre votre lit est une cachette possible. Lavez la housse à 60 °C, inspectez les coutures, et prévenez-nous de la présence de l’animal au moment du devis.' },
    { q: 'Je pars en vacances demain et je viens d’en trouver une : que faire ?', a: 'Ne faites pas votre valise sur le lit et n’emportez que du linge sorti de la machine à 60 °C. Photographiez l’insecte, envoyez-nous l’image et convenons d’une date à votre retour. Votre absence ne les fera pas mourir : un adulte supporte plusieurs mois sans repas.' },
    { q: 'La vapeur d’un nettoyeur domestique peut-elle remplacer celle d’un professionnel ?', a: 'Elle rend service sur une couture isolée, rarement davantage. Un appareil ménager envoie de l’eau et refroidit vite, ce qui mouille le matelas et pousse les insectes plus loin. Notre [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) s’applique lentement, au contact, et s’accompagne d’un second passage contre les larves.' },
    { q: 'Combien de punaises faut-il pour parler d’infestation ?', a: 'Une seule femelle fécondée suffit pour commencer, puisqu’elle peut pondre de 200 à 500 œufs au cours de sa vie. Le nombre visible compte donc moins que la présence d’œufs ou de peaux vides. Un insecte isolé justifie déjà une photo, une fouille du lit et une surveillance pendant plusieurs semaines.' },
  ],
}
export default plus
