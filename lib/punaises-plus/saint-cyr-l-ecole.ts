import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78545',
  signes: {
    titre: 'Punaises de lit à Saint-Cyr-l’École : six points de la visite avant décollage',
    intro: 'Avant de quitter la piste de l’aérodrome, un pilote fait le tour de son avion, toujours dans le même ordre. Adoptez cette discipline autour de votre lit : même sens, même lampe, aucun coin sauté.',
    items: [
      'Un corps plat, brun, de 5 à 7 mm, qui s’épaissit et rougit après son repas. Dans un deux-pièces de la gare, ouvrez la **charnière du clic-clac** : elle se tient dans le pli, jamais au milieu de l’assise.',
      'Les jeunes mesurent de 1,5 à 4,5 mm et ressemblent aux adultes, en plus pâle. Suivez du doigt la couture du matelas côté mur, puis regardez l’ourlet du rideau s’il touche la couette.',
      'Un millimètre à peine, d’un blanc laiteux, collé à son support. Cherchez au fond des trous de vis d’un **lit monté en kit**, là où le bois n’est pas verni.',
      'Des ponctuations sombres, groupées comme une constellation. Sur les murs lisses d’une résidence récente, elles ressortent au-dessus de la plinthe et autour du cache de la prise.',
      'Trois ou quatre boutons en ligne après une nuit chez soi peuvent alerter, sans suffire. Notez la date et la pièce, puis revenez au matelas : lui seul confirmera.',
      'Mues, taches et insectes serrés sur la largeur d’une main : voilà le repaire. Photographiez, remettez le drap et laissez la chambre en l’état pour que le technicien lise la scène intacte.',
    ],
  },
  chiffres: {
    titre: 'Le tableau de bord du logement à Saint-Cyr-l’École, lu pour prévenir les punaises de lit',
    intro: 'Dix cadrans, relevés par l’Insee, qui parlent d’habitat et jamais d’insectes. Ils racontent une ville qui a sorti de terre des rues entières en peu d’années, et où une partie des lits ne sert que quelques nuits par semaine.',
    lignes: [
      { i: 'Logements au total', v: '10 244', x: 'Ils étaient 7 654 en 2012. Derrière chaque programme livré, il y a eu des camions, des lits remontés et des meubles venus d’ailleurs.' },
      { i: 'Résidences principales bâties de 2006 à 2020', v: '2 769, soit 31,5 %', x: 'La première tranche d’âge du parc saint-cyrien. Joints nets, plinthes droites : les cachettes y sont surtout dans le mobilier.' },
      { i: 'Résidences principales bâties de 1946 à 1970', v: '2 549, soit 29,0 %', x: 'L’autre grand bloc du paysage, celui de la reconstruction. Les passages de tuyaux et les fentes de plinthe y demandent une vraie lampe.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '404', x: 'On en comptait 50 en 2012. Un lit utilisé par intermittence se contrôle à chaque arrivée, pas une fois par an.' },
      { i: 'Places en résidence de tourisme', v: '747 places, 2 établissements', x: 'Des séjours de quelques nuits ou de quelques mois, avec des bagages complets : la capacité d’accueil d’un petit village.' },
      { i: 'Hôtels au 1er janvier 2026', v: '4 hôtels, 236 chambres', x: 'De la petite chambre à une étoile à la catégorie trois étoiles, la bonne question reste la même : qui regarde derrière la tête de lit ?' },
      { i: 'Logements de deux pièces', v: '1 760, soit 19,4 %', x: 'Ils étaient 1 134 en 2012. La chambre touche le séjour, et le canapé se trouve à quelques pas de l’oreiller.' },
      { i: 'Ménages installés depuis deux à quatre ans', v: '2 554, soit 28,1 %', x: 'Des foyers encore en phase d’équipement : c’est l’âge du buffet acheté d’occasion et de la chambre d’enfant complétée petit à petit.' },
      { i: 'Ancienneté moyenne en logement social loué vide', v: '14,1 ans', x: 'Assez pour voir changer trois fois les voisins du dessus, donc pour savoir à qui parler quand un doute apparaît.' },
      { i: 'Couples avec enfants', v: '2 717, soit 29,7 % des ménages', x: 'Plusieurs dormeurs, plusieurs heures de coucher : la recherche commence par la chambre où l’on s’est gratté en premier.' },
    ],
    note: 'Recensement de 2023 pour le logement et les ménages, 1er janvier 2026 pour l’accueil touristique. Un studio neuf comme un appartement ancien peut n’avoir jamais vu une punaise. Pour les données qui concernent vraiment l’insecte, consultez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Votre logement à Saint-Cyr-l’École : quel traitement des punaises de lit prévoir ?',
    intro: 'Un même insecte, six plans de vol. Trouvez votre appareil dans la première colonne ; les trois autres vous diront où il faut regarder, comment nous travaillons et ce qui vous revient.',
    lignes: [
      { l: 'Deux-pièces récent, étage courant', risque: 'Lit coffre, prise de chevet, canapé du séjour', methode: '**Cryogénie** sur la literie et le canapé, vapeur au ras des murs', preparer: 'Vider le coffre du lit et ensacher ce qu’il contenait' },
      { l: 'Logement social des années d’après-guerre', risque: 'Plinthes, tuyaux de chauffage, cloison du voisin', methode: 'Froid et vapeur, **renfort insecticide** dans les fissures si la colonie est ancienne', preparer: 'Prévenir le bailleur, libérer le pourtour des pièces' },
      { l: 'Appartement de séjour en résidence', risque: 'Convertible, tête de lit fixée, placard à valises', methode: 'Neige carbonique, unités contiguës inspectées', preparer: 'Garder les bagages fermés sur place' },
      { l: 'Pied-à-terre occupé trois nuits par semaine', risque: 'Matelas resté couvert, sac toujours prêt', methode: 'Inspection lente, traitement du lit et de la penderie', preparer: 'Indiquer les dates de présence du dernier mois' },
      { l: 'Maison du centre, côté portail de l’abbaye', risque: 'Vieux planchers, escalier, armoire massive', methode: '**Vapeur sèche** le long des lames, froid sur les matelas', preparer: 'Relever les tapis, laisser l’armoire à sa place' },
      { l: 'Chambre d’interne pendant les vacances', risque: 'Malle, sac de sport, lit d’une personne', methode: 'Contrôle du bagage et du couchage, froid si l’insecte est là', preparer: 'Ouvrir la malle sur un sol dur, linge à 60 °C' },
    ],
    fin: 'Un studio ou un T1 démarre à 290 € TTC, les deux passages compris. Au-delà, le devis est gratuit et s’appuie sur vos photos. La page [prix du traitement](/tarifs/punaises-de-lit) explique ce que nous regardons pour chiffrer.',
  },
  guide: {
    titre: 'Saint-Cyr-l’École face aux punaises de lit : sept escales, du pied-à-terre à la soirée pyjama',
    intro: 'Une ville de correspondances, où l’on arrive pour un an et où l’on reste parfois quinze. Voici les moments de cette vie-là qui méritent dix minutes d’attention.',
    blocs: [
      {
        t: 'Le pied-à-terre du mardi : un lit qui dort plus que vous',
        paras: [
          'On travaille à Paris ou à La Défense, on vit en famille en province, et l’on garde près de la gare un petit appartement pour trois nuits par semaine. L’Insee recense 404 résidences secondaires et logements occasionnels à Saint-Cyr. Le lit y reste fait, le réfrigérateur presque vide, et personne ne remarque ce qui a changé depuis jeudi.',
          'Une punaise s’accommode très bien de cette vie en pointillé. Elle peut jeûner plusieurs mois, donc attendre le mardi suivant n’a rien d’une épreuve. Le piège, pour vous, est de découvrir les boutons à la maison le samedi et d’accuser la chambre familiale. **Tenez le compte des nuits par adresse** pendant trois semaines : la répartition des marques désignera le bon lit.',
          'En arrivant, tirez la couette avant d’allumer la télévision. Regardez les quatre angles du matelas, puis la fente entre le sommier et la tête de lit. Un sac de voyage qui fait la navette se range suspendu à l’entrée et se vide entièrement une fois par mois. Et si l’un des deux logements est atteint, dites-le à l’autre moitié de la famille le jour où vous l’apprenez : la valise ne choisit pas son camp. Avant une absence plus longue, retirez les draps et laissez le matelas à nu, visible de la porte : le premier coup d’œil du retour n’en sera que plus parlant.',
        ],
      },
      {
        t: 'Première assemblée générale : la résidence où tout le monde est arrivé en même temps',
        paras: [
          'Dans un programme livré récemment, les habitants ont un point commun : ils ont emménagé la même année. Pendant quelques semaines, l’ascenseur n’a transporté que des sommiers, des armoires et des fauteuils sortis d’une vingtaine de logements différents. Le bâtiment était neuf ; ce qui y entrait avait déjà une histoire.',
          'Cette arrivée groupée brouille les pistes. Quand un palier signale des piqûres, chacun soupçonne le dernier venu. Mieux vaut demander **depuis quand** que demander **qui**. Trois questions suffisent aux voisins directs : avez-vous des marques, un meuble de seconde main, un proche hébergé cet hiver ? Les réponses dessinent un périmètre, et le syndic sait quelles portes faire ouvrir.',
          'Profitez de la réunion annuelle pour convenir d’une règle, avant tout problème. Un signalement écrit au syndic, une inspection des logements situés autour, un message neutre dans le hall, sans indiquer d’étage. Fixez aussi la façon de financer et de planifier un traitement des punaises de lit dans les parties communes. La décision prend cinq minutes quand personne n’est concerné ; elle prend un trimestre quand la colère s’en mêle. Pour le partage des frais entre lots et parties communes, gardez sous la main notre page [qui paie en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'La malle de l’interne : ce qui se lave, ce qui se congèle, ce qui attend',
        paras: [
          'Aux vacances, un lycéen rentre avec deux semaines de linge, des chaussures de sport, un oreiller fétiche et une tenue qu’il ne faut surtout pas abîmer. Tout atterrit sur le tapis de la chambre. Rien ne dit que l’établissement ait le moindre souci ; dormir à plusieurs, dans des lits qui changent d’élève, justifie seulement un tri à l’arrivée.',
          'Installez trois piles dans la salle de bains. La première part au tambour à **60 °C** : draps, pyjamas, serviettes, chaussettes. La deuxième rassemble les petites pièces qui redoutent la chaleur ; elles passent au congélateur à −20 °C, dans un sachet fermé, pendant 72 heures au moins. La troisième contient ce qui ne va ni dans l’un ni dans l’autre, cahiers, ceinture, trousse : ouvrez, secouez au-dessus de la baignoire claire, observez.',
          'La malle elle-même se vérifie vide. Passez la lampe dans les angles métalliques, sous la doublure et autour des serrures, puis laissez-la dans l’entrée jusqu’au départ. Demandez enfin à votre enfant si un camarade s’est plaint de boutons. Il vous répondra plus facilement si la question arrive entre deux bouchées que sur le ton de l’enquête. Le mode d’emploi par matière figure dans [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Un séjour de trois mois en résidence, sans ramener de passager clandestin',
        paras: [
          'Avec 747 places dans deux résidences de tourisme, Saint-Cyr loge des stagiaires, des salariés en mission et des familles entre deux maisons. Ces séjours durent assez pour que l’on défasse vraiment ses affaires, trop peu pour que l’on inspecte les meubles. C’est dommage, car la vérification du premier soir ne prend que le temps d’un café.',
          'Posez la valise dans la douche, pas sur le lit. Soulevez l’alèse aux quatre coins, déplacez le convertible d’une largeur de pied, éclairez l’arrière de la table de chevet. **Un doute se signale avant de déballer** : la réception peut alors proposer un autre logement, situé ailleurs que sur le même mur. Une photo horodatée vaut mieux qu’une longue explication à l’accueil.',
          'À la fin de la mission, refaites ce contrôle dans l’autre sens. Regardez les coutures de la valise, lavez à chaud tout ce qui a servi pour dormir, laissez les cartons fermés quelques jours dans une pièce sans couchage. Côté gérant, un cahier où figurent la date du dernier contrôle et le nom de la personne qui l’a fait rassure davantage qu’un discours. Nos solutions pour les établissements sont décrites sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Quatorze ans au même étage : la force de ceux qui connaissent l’immeuble',
        paras: [
          'Dans le parc social de la ville, un locataire reste en moyenne 14,1 ans au même endroit. Il sait que la colonne de chauffage claque en octobre, que le troisième gauche a changé d’occupants au printemps, que la cave sent l’humidité. Cette mémoire est un outil précieux quand des punaises de lit apparaissent.',
          'Mettez-la par écrit avant la visite. Un simple croquis du palier, avec les chambres situées contre les vôtres, et deux dates : les premières marques chez vous, le dernier déménagement dans la cage. Si votre lit touche le mur du voisin, indiquez-le. Le technicien gagnera du temps, car l’insecte passe plus aisément par **une fente de plinthe ou un tuyau commun** que par la porte palière.',
          'Une longue occupation a son revers : les placards débordent, le dessous des lits sert de grenier. N’essayez pas de tout vider en un week-end. Dégagez d’abord un passage autour de chaque couchage, glissez ce qui en sort dans des sacs noués, notez dessus la pièce d’origine. Le reste se décide avec nous. Quant aux échanges avec le bailleur, conservez-en la copie dans une chemise à part ; le guide [punaises de lit en logement social](/blog/punaises-de-lit-hlm-logement-social) vous aide à les rédiger.',
        ],
      },
      {
        t: 'Soirée pyjama à l’Épi d’Or : cinq duvets sur la moquette',
        paras: [
          'Un anniversaire, cinq enfants, cinq sacs de couchage alignés dans le salon. Le lendemain, les duvets repartent roulés en boule, avec une chaussette qui n’appartient à personne. La fête n’a rien d’un danger, et il serait triste d’y renoncer. Elle demande juste un peu de méthode au moment du rangement.',
          'Avant, choisissez une pièce au sol dégagé et laissez les sacs des invités dans l’entrée. Après, secouez chaque duvet à la lumière du jour, sur le balcon ou dans la salle d’eau, et rendez-le ouvert plutôt que comprimé. **Le duvet de votre enfant passe au lavage chaud** si son étiquette l’accepte ; il ne retourne pas directement sous le lit superposé.',
          'Vous découvrez des traces la semaine suivante ? Prévenez les autres parents, tous ensemble, par un message court : « Nous avons trouvé un insecte, regardez le duvet et le lit, nous faisons traiter. » Personne ne vous en voudra d’avoir parlé tôt. Précisez que l’hygiène n’entre pas en ligne de compte et qu’aucune maladie connue n’est transmise par cette espèce, d’après l’Anses. Si l’un des enfants a aussi dormi ailleurs dans le mois, sa famille y pensera d’elle-même. Une liste d’invités et une date valent toutes les suppositions quand il faut retrouver le point de départ.',
        ],
      },
      {
        t: 'Vivre et télétravailler dans deux pièces : quand la chambre sert toute la journée',
        paras: [
          'Le deux-pièces a gagné du terrain à Saint-Cyr. On y dort, on y travaille, on y reçoit, et le bureau finit par s’installer au pied du lit. Les câbles courent derrière la tête de lit, le fauteuil accueille un plaid, le manteau attend sur la couette. Chaque objet ajouté offre un abri de plus, à moins d’un mètre du dormeur.',
          'Redonnez au lit un peu d’espace. Éloignez-le du mur d’une main, remontez la multiprise sur le bureau, gardez le dessous vide. Vous verrez alors une tache nouvelle dès qu’elle apparaît, au lieu de la découvrir en déménageant. Le plaid du fauteuil part à la machine avec les draps, et le manteau trouve une patère dans l’entrée. Le canapé, lui, mérite le même regard que le matelas : si l’un de vous s’y endort devant un film, **il devient le deuxième lit du logement**.',
          'Quand un foyer est confirmé, un petit volume se traite entièrement dans la même séance, bureau et canapé compris. Le traitement des punaises de lit y demande surtout de l’espace autour des meubles. Sauvegardez votre travail et fermez l’ordinateur, laissez les livres sur l’étagère, prévoyez une réunion ailleurs ce jour-là. Le froid ne mouille ni le papier ni les tissus ; notre page sur la [cryogénie](/services/cryogenie-punaises-de-lit) montre comment la neige carbonique est appliquée.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Saint-Cyr-l’École : le journal de bord d’une situation type',
    intro: 'Imaginons un couple installé depuis trois ans dans un T3 récent, avec un garçon interne qui rentre un week-end sur deux. Les taches ont été vues derrière le lit des parents.',
    etapes: [
      { t: 'Contact radio', x: 'Une photo part sur WhatsApp, au 07 68 07 72 19. Nous demandons la surface, les lits occupés et la date du dernier retour de l’internat.' },
      { t: 'Plan de vol', x: 'Un devis gratuit précise les pièces, la méthode retenue et le prix. Le couple l’accepte par écrit, puis choisit un créneau en soirée.' },
      { t: 'Préparation', x: 'Les draps tournent à 60 °C, les vêtements propres restent en sacs. La malle du garçon est ouverte dans la salle de bains, jamais dans sa chambre.' },
      { t: 'Première rotation', x: 'Le technicien inspecte les trois couchages, trouve un foyer derrière la tête de lit et traite par le froid et la vapeur. La chambre du fils est saine, mais contrôlée.' },
      { t: 'Deuxième rotation', x: 'Elle a lieu 10 à 15 jours plus tard. Les larves nées entre-temps sont visées à leur tour, et chaque point du premier relevé est revu.' },
      { t: 'Retour au hangar', x: 'L’attestation est remise. Pendant un mois, le couple dort sur un drap uni ; la garantie, elle, dure un an. Au moindre indice dans une pièce traitée, un message suffit.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir son entreprise contre les punaises de lit à Saint-Cyr-l’École : la check-list',
    intro: 'Six cases à cocher au téléphone, dans l’ordre que vous voulez. Une société de désinsectisation sérieuse y répond sans détour, et la nôtre se plie au même exercice.',
    criteres: [
      { t: 'Une question sur vos nuits', x: 'Même en urgence, avant de parler de prix, l’interlocuteur demande qui dort où, et depuis quand les marques sont là. Sans cela, il chiffre à l’aveugle.' },
      { t: 'Un tarif connu avant la porte', x: 'Vous devez pouvoir refuser sans avoir reçu personne. Nous annonçons **290 € TTC** pour un studio ou un T1 et un montant écrit pour toute surface plus grande.' },
      { t: 'Une réponse claire sur les œufs', x: 'Ils éclosent en 7 à 15 jours. Demandez ce qui est prévu pour les larves de la semaine suivante : chez nous, un second passage, déjà compris.' },
      { t: 'Une habilitation vérifiable', x: 'Dès qu’un insecticide professionnel est envisagé, l’exterminateur doit détenir le **Certibiocide**. Le document se montre ; il ne se promet pas.' },
      { t: 'Un choix de méthode argumenté', x: 'Froid sur la literie, vapeur dans les interstices, produit en dernier appui : exigez que l’on vous dise pourquoi, pièce après pièce.' },
      { t: 'Des papiers à la sortie', x: 'Attestation datée, garantie d’un an, conditions écrites. Rangez-les avec le bail ou l’acte de vente, elles vous serviront à la prochaine étape.' },
    ],
  },
  faq: [
    { q: 'Peut-on dormir dans un pied-à-terre de Saint-Cyr-l’École où l’on a trouvé des punaises ?', a: 'Oui, une nuit sur place reste possible en attendant le traitement, mais limitez ce qui en ressort. Gardez vos affaires dans un sac fermé, loin du lit, et lavez à 60 °C les vêtements portés dès votre retour dans l’autre logement. Donnez-nous vos jours de présence : le rendez-vous sera calé dessus, y compris un soir ou un week-end.' },
    { q: 'Un sac de couchage peut-il transporter des punaises de lit ?', a: 'Oui, s’il a été posé dans une chambre infestée. Ses plis et sa capuche offrent des cachettes sombres. Ouvrez-le entièrement, inspectez les coutures et le rabat de la fermeture, puis lavez-le à 60 °C si l’étiquette le permet. Un modèle compact peut aussi passer au congélateur à −20 °C pendant 72 heures au moins, dans un sachet bien fermé.' },
    { q: 'Les punaises de lit se cachent-elles dans un ordinateur ou une multiprise ?', a: 'Cela arrive quand l’appareil reste près du lit, dans une chambre déjà atteinte. Les abords d’une multiprise posée au sol sont étroits et peu dérangés. Ne pulvérisez aucun produit dessus et n’ouvrez rien vous-même. Débranchez, regardez l’extérieur à la lampe, laissez l’objet dans la pièce et montrez-le au technicien, qui adaptera son intervention.' },
    { q: 'Faut-il prévenir les parents après une soirée pyjama ?', a: 'Oui, dès que l’insecte est identifié. Un message commun, bref et factuel évite les rumeurs : la date de la soirée, ce que vous avez trouvé, le conseil de regarder le duvet et le lit de l’enfant. Attendez toutefois d’avoir une photo confirmée. Quelques boutons sans aucune trace dans la literie ne justifient pas d’inquiéter cinq familles.' },
    { q: 'Combien de temps surveiller son lit après une mission en résidence ?', a: 'Comptez environ un mois. C’est le temps que met l’insecte pour passer de l’œuf à l’adulte entre 21 et 27 °C. Regardez les coutures du matelas une fois par semaine, sur un drap clair, et gardez la valise hors de la chambre. Si aucune tache ni aucune piqûre nouvelle n’apparaît, vous pouvez reprendre vos habitudes.' },
    { q: 'Que répondre à un voisin qui nous accuse d’avoir amené les punaises ?', a: 'Répondez par des faits : vos dates, vos photos, le rendez-vous pris. L’origine d’une infestation est difficile à établir, et la chercher ne tue aucun insecte. Proposez plutôt que le syndic ou le bailleur fasse inspecter les logements mitoyens. L’attestation remise après notre intervention prouvera que votre appartement a été traité, ce qui clôt en général la discussion.' },
  ],
}
export default plus
