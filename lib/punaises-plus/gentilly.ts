import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94037',
  signes: {
    titre: 'Punaises de lit à Gentilly : apprendre à lire une photo, un drap, un mur',
    intro: 'La ville possède une maison de la photographie ; empruntez-lui sa patience. Approchez-vous, stabilisez la main, faites le point. Ces six sujets valent la peine d’être cadrés dans un appartement gentilléen.',
    items: [
      'Un ovale brun rayé en travers, six pattes, deux antennes courtes. Posez une pièce à côté pour l’échelle, puis vérifiez le **cadre du lit** du côté où vous dormez.',
      'On les prend pour des miettes jusqu’à ce qu’elles avancent. Entre deux coussins de convertible, passez une feuille blanche pliée : les larves s’y détachent par contraste.',
      'Groupés dans un angle sec, ils brillent un peu sous la lampe. Les vis d’un lit en kit et le carton du fond d’un chevet en abritent sans que rien ne dépasse.',
      'Une tache d’humidité s’étale en auréole ; celles-ci restent rondes, nettes, alignées. Dans un immeuble d’après-guerre, suivez le joint entre la plinthe et le **linoléum**.',
      'Photographiez la peau aussi, chaque matin, au même endroit. Une série d’images montre l’apparition de nouveaux boutons bien mieux qu’un souvenir de mauvaise nuit.',
      'Un nid serré derrière une tête de lit capitonnée, mues comprises. Reculez d’un pas pour une vue d’ensemble, avancez pour le détail, puis envoyez les deux clichés.',
    ],
  },
  chiffres: {
    titre: 'Gentilly, un kilomètre carré et des lits partout : les repères du logement face aux punaises',
    intro: 'Sur un territoire minuscule cohabitent des familles présentes depuis quinze ans, des studios loués pour une saison et des dortoirs de voyageurs. L’Insee permet de mesurer ce voisinage, colonne après colonne.',
    lignes: [
      { i: 'Places en auberge de jeunesse ou centre sportif', v: '485, dans 1 établissement', x: 'Des lits superposés et des sacs posés côte à côte : l’inspection à l’arrivée protège aussi ceux du dortoir.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 297 chambres', x: 'L’un d’eux concentre 283 chambres. Dans un grand établissement, la traçabilité par étage devient essentielle.' },
      { i: 'Studios et logements d’une pièce', v: '1 834, soit 18,9 %', x: 'Plus du double de 2012, où l’on en comptait 870. La table, le lit et la valise y partagent le même tapis.' },
      { i: 'Deux-pièces', v: '2 740, soit 28,3 %', x: 'Une chambre et un salon qui dépanne : les deux pièces se contrôlent, même si une seule gratte.' },
      { i: 'Locataires', v: '7 365 ménages, soit 76,0 %', x: 'Trois foyers sur quatre. L’accord du bailleur fait partie du calendrier dès le premier jour.' },
      { i: 'Dont logements HLM loués vides', v: '4 160, soit 42,9 % des ménages', x: 'Un interlocuteur commun à des étages entiers peut faire ouvrir plusieurs portes le même matin.' },
      { i: 'Appartements', v: '9 491, soit 90,6 % des logements', x: 'La cloison n’est jamais loin : on cherche toujours ce qui se passe de l’autre côté.' },
      { i: 'Maisons', v: '838, soit 8,0 %', x: 'Elles se concentrent surtout au Plateau et au Val-de-Bièvre, avec leurs chambres sous toit et leurs sous-sols.' },
      { i: 'Emménagés depuis moins de deux ans', v: '1 422 ménages, soit 14,7 %', x: 'Un ménage sur sept environ. Demandez à l’occupant sortant si la literie a déjà été traitée.' },
    ],
    note: 'Recensement Insee 2023 pour les habitants et leurs logements ; situation au 1er janvier 2026 pour les hôtels et autres hébergements. Aucun de ces chiffres ne compte des punaises. Pour les données de santé et l’ampleur nationale, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Quelle méthode contre les punaises de lit dans votre logement à Gentilly ?',
    intro: 'La surface compte moins que la manière d’habiter. Un studio où l’on reçoit tous les soirs se traite autrement qu’un trois-pièces calme. Lisez la première colonne comme un petit portrait.',
    lignes: [
      { l: 'Studio meublé d’un nouvel arrivant', risque: 'Deux grandes valises, lit en kit, rideaux du propriétaire', methode: '**Cryogénie** sur le lit et les bagages', preparer: 'Regrouper les valises vides près de l’entrée, ouvertes' },
      { l: 'Appartement en tour à la cité Frileuse', risque: 'Plinthes, sol souple, canapé d’angle', methode: 'Protocole **mixte**, fentes et textiles séparément', preparer: 'Donner au gardien les étages et les dates connues' },
      { l: 'Deux-pièces de couple récemment réuni', risque: 'Deux literies d’origines différentes, chevets anciens', methode: '**Vapeur sèche** sur les bois, froid sur le matelas gardé', preparer: 'Dire quel meuble vient de quel logement' },
      { l: 'Immeuble ancien autour de Saint-Saturnin', risque: 'Lattes de parquet, porte condamnée, papier peint décollé', methode: 'Vapeur lente, insecticide réservé aux fissures', preparer: 'Dégager les angles, ne pas arracher le papier' },
      { l: 'Pavillon du Plateau', risque: 'Chambre d’ado, bureau, lit d’appoint plié', methode: 'Inspection de tous les couchages, traitement ciblé', preparer: 'Déplier le lit d’appoint et le laisser où il se trouve' },
      { l: 'Chambre partagée ou dortoir', risque: 'Lits superposés, casiers, sacs au sol', methode: 'Neige carbonique lit par lit, contrôle des casiers', preparer: 'Changer les voyageurs de pièce sans leur literie' },
    ],
    fin: 'Votre portrait manque à la galerie ? Envoyez une vue large de la pièce et une autre du lit : cela suffit pour imaginer le matériel à emporter. Les facteurs qui influencent le devis sont décrits dans nos [prix contre les punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Petite ville, grands voyages : le guide gentilléen contre les punaises de lit',
    intro: 'On arrive à Gentilly de loin ou de la rue d’à côté. Ce guide commence donc par une valise, passe par un cadre photo et se termine dans le local à vélos.',
    blocs: [
      {
        t: 'Arriver de l’étranger avec deux valises et un studio vide',
        paras: [
          'Un premier logement à deux pas de la Cité universitaire commence parfois par un matelas posé au sol. C’est la pire position pour surveiller des punaises : aucune distance avec la plinthe, aucun dessous visible. Un cadre simple, à pieds métalliques, change la donne pour un prix modeste. En attendant, dressez le matelas contre un mur le matin et laissez ses deux faces voir le jour.',
          'Videz les valises en une seule fois, le premier soir. Ce qui se lave part à 60 °C, ce qui craint l’eau chaude attend dans un sac fermé. Retournez les poches, ouvrez la doublure, passez l’aspirateur le long de la coque. Faites-le sur le carrelage, porte de la chambre fermée. Une valise que l’on garde à moitié pleine pendant six mois sous le lit devient un meuble, et un meuble mal placé.',
          'Le logement appartient à quelqu’un d’autre : posez vos questions avant de signer. Le précédent occupant a-t-il signalé des piqûres ? Un traitement des punaises de lit a-t-il eu lieu, avec quel document ? Si le français vous fait hésiter, envoyez simplement des photos au propriétaire et à nous. Une image de l’insecte se comprend dans toutes les langues. Pour vous entraîner, regardez [à quoi ressemble une punaise](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        ],
      },
      {
        t: 'Réussir la photo qui évite un déplacement inutile',
        paras: [
          'Un flou brun sur un drap gris ne permet pas de conclure. Changez de méthode. Capturez l’insecte sous un ruban adhésif transparent, collez-le sur un papier blanc, posez une pièce de monnaie à côté. Tenez le téléphone à une dizaine de centimètres et touchez l’écran sur le sujet pour faire le point. La lumière vient d’une fenêtre ou d’une lampe latérale, le flash écrase les détails.',
          'Prenez trois plans. Le premier montre la pièce entière, avec le lit et les murs. Le deuxième cadre l’endroit précis, par exemple le coin d’une latte. Le troisième approche l’insecte ou la tache. Essuyez l’objectif au passage, un voile de doigt suffit à tout brouiller. Ces trois niveaux racontent une histoire complète : où l’on dort, où l’on trouve, ce que l’on trouve. Ajoutez la date et l’étage dans le message.',
          'Conservez ensuite ces images dans un album à part. Elles resserviront pour le bailleur, pour comparer avant et après, et pour vérifier au second passage que chaque foyer a été revu. Vous n’avez vu que des points, pas d’insecte ? Ils parlent aussi, à condition de les distinguer d’une moisissure ou d’un feutre. L’article sur les [taches noires des draps](/blog/taches-noires-draps-punaises-de-lit) donne les critères.',
        ],
      },
      {
        t: 'Dormir en dortoir, héberger en dortoir : la même règle des deux côtés',
        paras: [
          'Gentilly compte 485 places en auberge de jeunesse ou centre sportif. Un dortoir rassemble en une nuit six voyageurs, douze sacs et des trajets sans rapport entre eux, un festival pour l’un, un concours pour l’autre. L’ambiance invite à étaler ses affaires, le bon sens conseille le contraire. Rangez le sac dans le casier, fermez-le, et ne posez sur le lit que ce qui sert à dormir.',
          'Avant de grimper sur la couchette du haut, contrôlez le dessous du matelas voisin : vous l’avez justement devant les yeux. Les montants creux des lits superposés, leurs bouchons de plastique et leurs vis méritent un éclairage bref. Une trace ? Prévenez l’accueil sans alarmer la chambrée, demandez un autre lit, et gardez vos vêtements de la nuit dans un sac à part.',
          'Côté gestionnaire, la difficulté vient du nombre. Quand une couchette est suspecte, la chambre entière se ferme : les voyageurs changent de pièce, leurs draps et couvertures restent là. Nous traitons ensuite chaque lit, un par un, sans oublier les casiers. Le froid convient aux cadres métalliques comme aux matelas de mousse, et ne laisse pas de dépôt sur les surfaces que toucheront les prochains arrivants.',
        ],
      },
      {
        t: 'Vivre à deux : quand deux mobiliers se rencontrent',
        paras: [
          'L’un arrive avec un lit, l’autre avec un canapé, chacun garde sa table de nuit. On compare les couleurs, jamais l’histoire des meubles. Prenez dix minutes pour la raconter, un café à la main. Lequel a vécu en colocation ? Lequel a été acheté à un inconnu ? Lequel a passé un an dans un garde-meuble ? L’objet le plus voyageur se contrôle en premier, au bas de l’immeuble ou dans l’entrée.',
          'Si l’un des deux logements a connu des punaises, dites-le avant de louer le camion. L’aveu coûte moins qu’une chambre à recommencer. Demandez l’attestation du traitement passé, vérifiez que les deux interventions ont bien eu lieu, et lavez les textiles avant de les mélanger. Les coussins décoratifs et les plaids passent en dernier, car on les oublie dans tous les inventaires.',
          'La réaction de la peau varie d’une personne à l’autre. Dans un couple, le premier piqué est parfois accusé d’avoir apporté l’insecte, alors qu’il est simplement le plus sensible. Cherchez les traces dans le lit, pas la faute dans la vie d’avant. Un seul traitement des punaises de lit couvre la chambre et le salon, avec un devis au nom des deux si le bail l’est aussi.',
        ],
      },
      {
        t: 'Cinq portes sur un palier : la bonne distance entre voisins',
        paras: [
          'Dans une tour de Gabriel-Péri ou de Reine-Blanche, on entend la télévision du voisin mais on ignore son prénom. Les punaises, elles, ne s’arrêtent pas au nom sur la sonnette. Elles profitent d’un trou autour d’un tuyau, d’un bas de porte, d’un interrupteur dos à dos. Le traitement des punaises de lit d’un seul appartement peut suffire si le contrôle a couvert ce qui l’entoure.',
          'Vous découvrez l’insecte chez vous : glissez un mot signé, avec un numéro, sous les portes proches. Vous recevez ce mot : ne claquez pas la porte, regardez votre lit. Dans les deux cas, pas de poudre jetée le long du couloir ni de bombe vidée dans la gaine. Un produit mal dosé repousse la colonie vers l’appartement qui n’avait rien.',
          'Le bailleur peut réunir les réponses et organiser un passage commun. Facilitez-lui la tâche : une personne par logement, un téléphone, une plage horaire. Si vous partez en vacances, laissez les clés à quelqu’un. Prévenez aussi le voisin sourd ou celui qui travaille de nuit, que l’affichette du hall ne touche pas. Une porte close oblige à programmer une nouvelle date, et les logements déjà traités attendent. Les droits de chacun sont résumés dans [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Propriétaire d’un petit meublé : organiser la rotation des locataires',
        paras: [
          'Les logements d’une pièce sont passés de 870 à 1 834 entre 2012 et 2023. Derrière cette hausse, on trouve aussi des particuliers qui louent un studio et vivent ailleurs. Entre deux baux, on repeint, on change un rideau, on compte les verres. Ajoutez une ligne au programme : le lit sorti de sa place, le sommier retourné, les quatre angles photographiés.',
          'Choisissez un mobilier qui se laisse examiner. Un cadre à lattes vissées vaut mieux qu’un coffre capitonné ; une tête de lit indépendante, mieux qu’un panneau collé. Fournissez deux housses intégrales, une posée, une au placard. Dans le livret d’accueil, une phrase suffit : « En cas de piqûre ou de trace, prévenez-moi tout de suite, le traitement est organisé avec vous. »',
          'Votre locataire vous écrit un jeudi soir ? Répondez le vendredi, sans attendre que cela devienne une urgence, demandez une image et transmettez-la. Dès 290 € TTC pour une pièce, deux passages compris, le coût reste contenu tant que la chambre voisine n’est pas atteinte. L’attestation se range avec le bail et servira au prochain dossier. N’exigez pas que l’occupant jette ses affaires : un tri bien expliqué donne de meilleurs résultats qu’une benne remplie.',
        ],
      },
      {
        t: 'Caves, local à vélos, laverie : les pièces que tout le monde traverse',
        paras: [
          'Dans un kilomètre carré, le stockage se partage. Un matelas appuyé contre un vélo, un tapis roulé au fond du couloir, un fauteuil « pour plus tard » : la cave commune devient un musée sans étiquettes. L’insecte n’y trouve pas de dormeur, mais il peut y attendre plusieurs mois. Le jour où le fauteuil remonte, il retrouve un étage et un lit.',
          'Décidez en assemblée ou avec le bailleur d’une règle courte : aucun couchage dans les parties communes, un nom et une date sur chaque objet encombrant. Demandez un enlèvement pour ce qui reste. Avant de descendre un meuble infesté vers les déchets, emballez-le et marquez-le lisiblement, afin que personne ne le récupère en passant.',
          'La laverie de l’immeuble demande aussi un peu de méthode. Transportez le linge dans un sac noué, chargez la machine sans rien poser sur la table, jetez le sac. Un cycle à 60 °C traite ce qui est dans le tambour, pas ce qui est tombé à côté. Rapportez le linge propre dans un contenant neuf. Et si une voisine attend son tour, prévenez-la simplement que votre sac doit rester fermé. Ces détails ennuyeux sauvent parfois des mois d’efforts.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Comment avance un traitement des punaises de lit dans un appartement de Gentilly',
    intro: 'Situation type : un deux-pièces au quatrième étage d’une cité, un couple, un convertible apporté d’un précédent studio et deux voisins qui se grattent aussi.',
    etapes: [
      { t: 'Trois photos, un message', x: 'Le couple envoie son petit reportage : vue large, détail, insecte. Nous confirmons l’espèce et demandons si le convertible a déjà servi ailleurs.' },
      { t: 'Le devis et le bailleur', x: 'Le document écrit part aux locataires et, avec leur accord, au gestionnaire. Celui-ci interroge les deux voisins.' },
      { t: 'Le week-end de préparation', x: 'Le linge passe à 60 °C, la caisse sous le lit se vide, les rideaux restent accrochés. Personne ne dort au salon pour échapper aux piqûres.' },
      { t: 'La première journée', x: 'Nous ouvrons le convertible, traitons la chambre, contrôlons le mur du palier. Les logements voisins sont inspectés à la suite si le bailleur l’a décidé.' },
      { t: 'La vérification', x: 'Après dix à quinze jours, seconde intervention, déjà payée avec la première. Les photos du début guident le contrôle, point par point.' },
      { t: 'Le temps de la garantie', x: 'Une attestation clôt le dossier. Pendant douze mois, une photo suspecte prise dans les pièces traitées nous remet en route.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir son intervenant contre les punaises de lit à Gentilly : six preuves simples',
    intro: 'Une promesse s’oublie, une preuve se photographie. Avant de confier vos clés à une société de désinsectisation, rassemblez ces six éléments dans le même album que les images de l’insecte.',
    criteres: [
      { t: 'Le devis lisible', x: 'Adresse, surface, méthode, nombre de visites, total. Si une ligne vous échappe, demandez une phrase simple à la place du jargon.' },
      { t: 'L’avis donné sur image', x: 'Nous regardons vos photos gratuitement sur WhatsApp et disons franchement quand il ne s’agit pas d’une punaise.' },
      { t: 'La qualification', x: 'Le **Certibiocide** du technicien est valable pour l’emploi de produits professionnels. Photographiez-le avec votre devis.' },
      { t: 'Le plan pour l’immeuble', x: 'Un exterminateur qui travaille en étage doit évoquer les voisins, le gardien et le bailleur sans que vous ayez à y penser.' },
      { t: 'Le retour au calendrier', x: 'La date du second passage se fixe avant la fin du premier. Dix à quinze jours, pas trois mois.' },
      { t: 'La suite écrite', x: 'Une garantie d’un an et une attestation à votre nom, que vous soyez locataire, propriétaire ou gérant d’un hébergement.' },
    ],
  },
  faq: [
    { q: 'Peut-on faire identifier une punaise de lit à partir d’une photo ?', a: 'Oui, si l’image est nette et prise de près. La forme ovale, les rayures du ventre et la taille de 5 à 7 mm suffisent en général. Envoyez-la sur WhatsApp au 07 68 07 72 19 avec un objet pour l’échelle. Une photo trop floue ne permet pas de trancher : nous vous dirons alors quoi reprendre.' },
    { q: 'Comment dire à son propriétaire étranger ou absent qu’il y a des punaises ?', a: 'Écrivez-lui un courriel court avec des images datées et une demande claire : l’accord pour un traitement professionnel. Nous pouvons lui transmettre un devis détaillé et échanger avec son mandataire. Sa distance ne le dispense pas de fournir un logement exempt de nuisibles. Gardez une copie de chaque message, y compris ceux restés sans réponse.' },
    { q: 'Les livres et les photos encadrées abritent-ils des punaises de lit ?', a: 'Cela arrive quand ils se trouvent près du lit. Regardez le dos des cadres, la tranche des livres et l’étagère elle-même. Inutile de tout jeter : un objet rangé loin du couchage a peu de chances d’être touché. Ne chauffez pas une photo et ne la mettez pas au congélateur sans protection. Montrez les pièces précieuses au technicien.' },
    { q: 'Je pars vivre à Paris la semaine prochaine, faut-il traiter avant ou après ?', a: 'Avant, dans le logement de Gentilly, pour ne pas charger l’insecte dans le camion. Si les dates sont trop serrées, prévenez-nous : la literie peut être traitée au froid avant le départ et le nouveau logement contrôlé ensuite. Emballez séparément les affaires de la chambre touchée et inscrivez sur chaque carton la pièce d’origine.' },
    { q: 'Le bruit ou la lumière font-ils fuir les punaises de lit ?', a: 'Non. Dormir la lampe allumée ne protège pas : un insecte affamé finit par sortir. Les appareils à ultrasons n’offrent pas davantage de solution. Votre énergie sera mieux employée à inspecter le lit, laver les draps à 60 °C et faire confirmer l’espèce. Sur les idées reçues, lisez notre article [répulsifs et punaises](/blog/repulsif-punaises-de-lit).' },
    { q: 'Un enfant peut-il aller à la crèche ou à l’école pendant le traitement ?', a: 'Oui, il peut y aller normalement. Habillez-le avec des vêtements propres, gardés dans un sac fermé, et accrochez son manteau hors de la chambre. Prévenez l’équipe si une turbulette ou un doudou fait l’aller-retour. Le jour de la visite, l’école vous rend même service : la pièce est libre et le technicien travaille sans interruption.' },
  ],
}
export default plus
