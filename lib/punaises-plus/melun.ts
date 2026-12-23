import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77288',
  signes: {
    titre: 'Punaises de lit à Melun : les six preuves à réunir avant de nous appeler',
    intro: 'Ne cherchez pas une bête qui court : cherchez ce qu’elle laisse. Chaque légende désigne un endroit précis des appartements melunais, des tours du plateau aux étages de l’île Saint-Étienne.',
    items: [
      'Un ovale brun rouge, plat comme une lentille, long de 5 à 7 mm. Dans une chambre de **Montaigu**, inspectez la jonction entre le sommier et le mur, là où la lumière du plafonnier n’arrive jamais.',
      'Pâles, minuscules, presque de la couleur du drap : elles foncent après un repas. Soulevez la housse du matelas par la fermeture éclair, elles se tiennent dans son dernier centimètre.',
      'Des perles d’un millimètre, posées dans un creux bien abrité. Au centre-ville, visez les **moulures basses** et les fentes d’un vieux parquet, avec une lampe rasante.',
      'Une ponctuation sombre sur la toile du sommier, plus dense près de la tête. Ce sont des déjections de sang digéré, l’indice le plus facile à photographier.',
      'Rouges, en ligne ou en petit groupe, sur les zones que le pyjama découvre. Tout le monde ne réagit pas : dans un couple, un seul peut être marqué alors que les deux ont été piqués.',
      'Adultes, jeunes, œufs et mues dans la même fente de tête de lit. À ce stade, on ne nettoie plus soi-même : on ferme la porte, on photographie, on appelle.',
    ],
  },
  chiffres: {
    titre: 'Melun, ville de locataires : neuf chiffres pour comprendre l’enjeu des punaises de lit',
    intro: 'Ici, on loue plus qu’on n’achète, et les arrivées récentes pèsent lourd dans la vie des immeubles. Voici ce que l’Insee décrit, et ce que nous en tirons quand un appartement est signalé.',
    lignes: [
      { i: 'Locataires', v: '13 519 ménages, soit 68,5 %', x: 'Deux foyers sur trois ont un bailleur. Le premier courrier part vers lui, avec des photos, avant tout achat de produit.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '3 182, soit 16,1 %', x: 'Presque un ménage sur six a récemment porté son matelas dans un escalier melunais. Cette étape se prépare.' },
      { i: 'Ménages installés depuis deux à quatre ans', v: '5 730, soit 29,0 %', x: 'Avec la ligne précédente, on voit une ville qui tourne : le voisin d’hier n’est plus forcément celui d’aujourd’hui.' },
      { i: 'Appartements', v: '18 446, soit 84,4 %', x: 'L’enquête se mène en trois dimensions : à côté, au-dessus, en dessous.' },
      { i: 'Logements de trois pièces', v: '6 900, soit 35,0 %', x: 'C’est le format le plus courant à Melun : deux chambres, un séjour, et parfois un troisième lit déplié le soir.' },
      { i: 'Logements vacants', v: '1 884', x: 'Un appartement inoccupé mérite une inspection avant la remise des clés, car l’insecte adulte supporte plusieurs mois de jeûne.' },
      { i: 'Familles monoparentales', v: '3 084, soit 15,6 % des ménages', x: 'Un seul adulte pour préparer toute la maison : nous adaptons la liste des tâches à ce qu’une personne peut faire en deux soirées.' },
      { i: 'Habitants de 25 à 39 ans', v: '11 577, soit 25,2 %', x: 'L’âge des premiers postes, des meublés et des meubles achetés d’occasion.' },
      { i: 'Accueil de passage', v: '1 hôtel (75 chambres), 1 auberge ou centre sportif (156 places)', x: 'Des dortoirs et des lits partagés : le sac se contrôle au retour, quelle que soit la qualité de l’accueil.' },
    ],
    note: 'Valeurs Insee : recensement de 2023, et 1er janvier 2026 pour les hébergements. Elles parlent de logements et d’habitants, jamais du nombre de foyers touchés. Pour les estimations nationales, ouvrez le [Baromètre 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Appartement par appartement : quel traitement des punaises de lit choisir à Melun ?',
    intro: 'Un quatorzième étage et un rez-de-chaussée sur cour ne se traitent pas avec les mêmes gestes. Ces six situations types vous donnent une idée de ce qui vous attend.',
    lignes: [
      { l: 'T3 dans une tour de Montaigu', risque: 'Deux chambres, gaine technique, lit d’appoint du séjour', methode: 'Protocole **mixte**, fentes et passages de tuyaux traités finement', preparer: 'Relever les numéros d’étage touchés, écrire au bailleur' },
      { l: 'Meublé près de la gare', risque: 'Literie du propriétaire, fauteuil, tringle à rideaux', methode: '**Cryogénie** sur les tissus, sans trace sur le mobilier loué', preparer: 'Relire l’inventaire, photographier chaque meuble' },
      { l: 'Étage ancien de l’île Saint-Étienne', risque: 'Parquet, lambris, cheminée, portes de placard', methode: '**Vapeur sèche** passée lentement le long des boiseries', preparer: 'Décrocher les cadres, libérer le pied des murs' },
      { l: 'Appartement d’une barre de l’Almont', risque: 'Chambre d’enfants, matelas empilés, couloir', methode: 'Traitement des couchages, puis contrôle des voisins', preparer: 'Rassembler les doudous, prévoir le congélateur' },
      { l: 'Maison de Saint-Liesne ou de l’Ermitage', risque: 'Chambres à l’étage, bureau, buanderie', methode: 'Vapeur et froid, pièce après pièce', preparer: 'Garder les portes fermées entre les chambres' },
      { l: 'Studio d’un agent en poste pour l’année', risque: 'Lit simple, sac de voyage du dimanche soir', methode: 'Neige carbonique, deux passages', preparer: 'Laisser le sac hors de la chambre, linge à 60 °C' },
    ],
    fin: 'La méthode définitive se décide lampe en main, chez vous. Ce tableau sert surtout à préparer la conversation et à éviter les gestes qui compliquent tout. Pour comprendre comment le froid agit sur l’insecte, lisez notre article sur la [cryogénie](/blog/cryogenie-punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Melun : le guide du locataire, du voisin et du nouvel arrivant',
    intro: 'Préfecture, ville d’études, plateau de grands ensembles et centre médiéval : Melun change de visage en quelques rues. Le guide suit ce découpage, avec des gestes que l’on peut faire le soir même.',
    blocs: [
      {
        t: 'Au quatorzième étage : penser en croix, pas en ligne',
        paras: [
          'Deux tours de **quatorze étages** ont été bâties à Montaigu. Sur un immeuble pareil, un logement touche au moins trois autres : celui du dessus, celui du dessous, celui d’à côté. Dessinez une croix sur une feuille, inscrivez votre porte au centre et remplissez les branches avec ce que vous savez. Quelqu’un se gratte-t-il ? Quelqu’un a-t-il déménagé récemment ? Un appartement est-il vide ?',
          'Cette croix est la première chose que nous demandons, parce qu’elle fixe l’ordre des visites. Une branche silencieuse n’est pas une branche saine ; elle signifie seulement que personne n’a posé la question. Glissez un mot sous la porte, sans dramatiser, avec une date et votre prénom. La réponse arrive parfois sur le palier, dès le lendemain, et elle tient en une phrase : « Tiens, chez moi aussi. » Mieux vaut l’entendre en semaine deux qu’au troisième mois.',
          'Le reste se joue avec le bailleur. Un message qui annonce « deux logements concernés, trois à vérifier, photos jointes » se traite plus vite qu’une plainte générale. Demandez un rendez-vous **groupé** : visiter cinq portes dans la même matinée empêche l’insecte de se replier chez celui qu’on a oublié. Pensez à indiquer aussi le code de l’entrée, l’étage où l’ascenseur s’arrête et l’heure à laquelle les enfants rentrent : ces détails font tenir un planning. Pour le déroulement dans le parc social, voyez [punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Vous prenez un poste à Melun : le meublé des premiers mois',
        paras: [
          'La préfecture, l’hôtel du Département et la cité administrative font venir du monde. On signe vite, un meublé « en attendant », avec un lit déjà fait et une armoire déjà pleine de cintres. C’est commode. C’est aussi un logement où dix inconnus ont pu dormir avant vous.',
          'Consacrez votre première demi-heure à la chambre. Ôtez les draps fournis, retournez le matelas, dévissez si possible un pied de lit et regardez dans le trou. Tirez le fauteuil près de la fenêtre et passez deux doigts sous l’assise. Si tout est net, prenez malgré tout quatre photos datées. Si vous voyez des points noirs, **envoyez l’image au propriétaire avant de ranger vos vêtements**, puis laissez votre valise fermée dans l’entrée. Un bailleur averti le premier jour comprend que l’insecte vous a précédé ; averti au bout de deux mois, il se posera la question, et vous aussi.',
          'Pour ceux qui rentrent dans leur région chaque fin de semaine, le sac fait l’aller et le retour. Donnez-lui une place fixe, une chaise de cuisine par exemple, et jamais le bord du lit. Une punaise n’a pas besoin de plus qu’un ourlet pour changer de ville. L’article [voyage, meubles, voisins : comment les attrape-t-on](/blog/comment-attrape-t-on-des-punaises-de-lit) fait le tour des portes d’entrée possibles.',
        ],
      },
      {
        t: 'Rue du Presbytère, île, vieux quais : quand la maison date du Moyen Âge',
        paras: [
          'Le quartier Saint-Aspais conserve des maisons de pierre médiévales, et l’île ses immeubles anciens autour de la collégiale. On y loue des étages de charme, avec poutres, niches et planchers qui chantent. Pour l’insecte, chaque irrégularité est une chambre d’hôtel : une punaise adulte est assez plate pour se loger dans une **fente de l’épaisseur d’une carte**.',
          'La tentation serait de tout reboucher au plâtre. Attendez. Enfermer une colonie derrière une couche d’enduit ne la tue pas, puisqu’elle peut patienter plusieurs mois. L’ordre logique d’un traitement des punaises de lit est inverse : repérer, traiter, vérifier au second passage, et seulement ensuite colmater, quand vous savez que plus rien ne sort. Même prudence avec les travaux de peinture ou un ponçage de parquet : signalez-les-nous, pour que le calendrier des uns ne contrarie pas celui des autres.',
          'Dans ces logements, la vapeur sèche rend de grands services. Elle entre dans le joint sans le noyer et agit par la chaleur, ce qui convient aux vieux bois. Nous travaillons lentement, à la vitesse d’un doigt qui suit une ligne. Les tentures, les fauteuils de famille et les rideaux doublés, eux, reçoivent le froid, qui ne mouille ni ne tache. Prévenez-nous si un plafond est peint ou si un mur est fragile. Notre fiche sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) explique pourquoi elle atteint aussi les œufs.',
        ],
      },
      {
        t: 'Seul adulte à la maison : préparer sans s’épuiser',
        paras: [
          'Plus de trois mille familles melunaises reposent sur un seul parent. Quand une consigne de préparation tient sur trois pages, elle est faite pour quelqu’un qui dispose d’un week-end et d’un coup de main. Voici une version tenable, en **deux soirées**, après le coucher des enfants.',
          'Premier soir, le linge. Draps, pyjamas et housses de couette partent à 60 °C ; ce qui est propre va dans des sacs fermés, un par personne, avec le prénom dessus. Les peluches préférées passent au congélateur, à −20 °C, pour 72 heures au moins : lancez-les en premier et expliquez aux petits qu’elles sont parties au pôle Nord.',
          'Second soir, l’espace. On écarte les lits du mur, on dégage ce qui traîne dessous, on range les jouets dans des bacs. C’est tout. Inutile de vider les penderies, de démonter l’armoire ou de lessiver les murs avant notre avis. Aux enfants, dites la vérité avec des mots simples : de petites bêtes se cachent, elles piquent la nuit, quelqu’un vient les enlever. Un enfant prévenu montre ses boutons ; un enfant inquiet les cache. Si quelque chose vous manque, du temps, des sacs, des bras, dites-le quand vous appelez : la visite s’organise aussi un samedi ou en soirée, au même tarif.',
        ],
      },
      {
        t: 'Retour de stage, de tournoi ou de colonie : le sas de la salle de bains',
        paras: [
          'Melun possède un hébergement collectif de **156 places**, auberge ou centre sportif selon la catégorie de l’Insee. Ses propres clubs, eux, partent dormir ailleurs. Dans les deux cas, des sacs passent la nuit côte à côte au pied de lits que d’autres occupaient la veille. Le risque ne vient pas du sport, il vient du dortoir.',
          'Au retour, tout le monde est fatigué et le sac finit sur le lit. C’est précisément ce qu’il faut éviter. Faites de la salle de bains un sas : le carrelage clair montre ce qui tombe, la baignoire retient ce qui marche. On vide, on trie, on lance la machine, puis on brosse les coutures du sac au-dessus de l’émail avant de le ranger loin des chambres. Dix minutes, pas plus, et la routine devient aussi banale que de vider la gourde.',
          'Pensez aux objets que l’on ne lave pas : la trousse, le livre, l’oreiller de voyage, le sac de couchage roulé dans sa housse. Un examen sous la lampe suffit pour les premiers. Le sac de couchage, lui, se déroule entièrement, fermeture ouverte, capuche retournée. Si des piqûres apparaissent dans la quinzaine, contrôlez le lit concerné en premier, puis celui du frère ou de la sœur qui partage la pièce.',
        ],
      },
      {
        t: 'Au bureau, au vestiaire : que dire et que faire ?',
        paras: [
          'Une ville de services publics aligne des bureaux, des casiers et des manteaux suspendus côte à côte. Si vous avez des punaises chez vous, la crainte d’en apporter au travail arrive vite. Rassurez-vous sur un point : l’insecte s’installe là où quelqu’un dort. Un bureau occupé le jour ne lui offre guère ce qu’il cherche.',
          'Reste le transport accidentel. Rangez les vêtements du lendemain dans un sac fermé, sortez-les au moment de partir, et ne posez ni veste ni sacoche sur votre lit. Au bureau, gardez vos affaires sur un cintre à part ou sur une chaise en plastique. Ces précautions valent jusqu’au second passage du traitement. Si vous portez une tenue de travail, changez-vous sur place quand c’est possible, et rapportez-la dans un sac qui ira directement au lavage.',
          'Faut-il en parler ? Si un collègue a trouvé un insecte sur un fauteuil, oui : une photo, une date, un lieu, et le service concerné peut faire contrôler la pièce. S’il s’agit seulement de votre logement, c’est à vous de juger. Notre article [punaises de lit au travail](/blog/punaises-de-lit-au-travail) détaille les situations. Nous intervenons aussi dans les bureaux et les foyers, avec un planning écrit pour les [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Le carnet du locataire : dater, photographier, transmettre',
        paras: [
          'Dans une ville où deux ménages sur trois louent, la mémoire d’une infestation tient rarement à une seule personne. Le gardien change, le gestionnaire aussi, et le premier courriel se perd. Tenez donc un carnet, sur papier ou dans votre téléphone. À chaque ligne, **une date, une pièce, un fait** : « 4 mars, chambre du fond, trois points noirs sur le drap ». Pas d’adjectif, pas de reproche.',
          'Joignez-y les images, classées dans un dossier à part. Une photo utile montre d’abord l’ensemble du lit, puis le détail, avec une pièce de monnaie ou une règle à côté. Notez également ce que vous avez entrepris : lessive, aspirateur, produit acheté, appel au bailleur. Vous serez surpris, un mois plus tard, de ce que l’on oublie quand on dort mal.',
          'Ce carnet sert trois fois. Il aide votre propriétaire à prendre la mesure du problème. Il nous montre la progression, donc l’endroit par lequel commencer. Et il vous protège du doute, celui qui vient quand les piqûres cessent quelques jours puis reprennent. Après le second passage, continuez encore quelques semaines : une page blanche, datée elle aussi, est la meilleure conclusion possible.',
        ],
      },
      {
        t: 'Quitter Melun, ou changer d’étage : ne pas emmener la colonie',
        paras: [
          'Dans une ville où 16,1 % des ménages ont emménagé depuis moins de deux ans, le déménagement devient un moment clé. Le réflexe de celui qui a des punaises est de partir plus vite. Mauvais calcul : la colonie voyage dans les lattes, les ourlets et le carton de livres de chevet, et le nouveau bail commence avec l’ancien problème.',
          'Traitez **avant** de charger le camion. Si le calendrier vous coince, prévenez-nous des deux dates, celle de l’état des lieux et celle de l’emménagement : la première visite peut avoir lieu dans l’appartement que vous quittez, et le contrôle se faire à la nouvelle adresse. Marquez les cartons venus de la chambre d’une croix de couleur. Ils s’ouvriront en dernier, un par un, sur un sol clair. Quant au matelas, une housse fermée le protège pendant le transport et vous évite de le frotter contre les murs de deux cages d’escalier.',
          'Un mot enfin pour celui qui vous succède. Dire au bailleur qu’un traitement des punaises de lit a eu lieu, attestation à l’appui, ne vous accuse de rien. Cela permet de surveiller les lieux et protège l’immeuble. Un logement dont l’histoire est connue inquiète moins qu’un logement dont personne ne veut parler. Pour choisir le bon moment et la bonne méthode, voyez notre page [traitement des punaises de lit](/services/punaises-de-lit).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Melun : les étapes d’un traitement dans un appartement loué, exemple type',
    intro: 'Situation type : une locataire et ses deux enfants, un T3 au sixième étage sur le plateau nord, des piqûres depuis trois semaines et un bailleur à informer.',
    etapes: [
      { t: 'Jour de la découverte', x: 'Un insecte sous adhésif, trois photos, un message sur WhatsApp. Nous l’identifions, et vous écrivez au bailleur avec les mêmes images.' },
      { t: 'Le chiffrage', x: 'Le devis arrive par écrit, gratuit, au nom de celui qui paiera. Pour un T3, il se calcule selon les pièces atteintes et l’ancienneté du foyer.' },
      { t: 'Les voisins sont contactés', x: 'Dessus, dessous, palier. Le bailleur propose un créneau commun ; ceux qui n’ont rien vu sont simplement contrôlés.' },
      { t: 'La visite', x: 'Le matériel monte par l’ascenseur. Nous vérifions les trois couchages, puis traitons les deux chambres au froid et les plinthes à la vapeur. Les fentes profondes reçoivent un insecticide si nécessaire.' },
      { t: 'Le retour, dix à quinze jours après', x: 'Même équipement, mêmes pièces. Ce rendez-vous cible les éclosions récentes et ne fait l’objet d’aucune facture supplémentaire.' },
      { t: 'La clôture du dossier', x: 'La locataire garde une attestation, le bailleur aussi. Pendant un an, une trace nouvelle dans une chambre traitée déclenche notre retour au titre de la garantie.' },
    ],
  },
  choisir: {
    titre: 'Six repères pour choisir une société de désinsectisation contre les punaises de lit à Melun',
    intro: 'Vous êtes fatigué, vous dormez mal, et quelqu’un vous presse de signer. Prenez dix minutes de plus : ces points se contrôlent sans connaissance technique.',
    criteres: [
      { t: 'Un interlocuteur qui questionne', x: 'Étage, surface, nombre de lits, date des premières piqûres : un professionnel qui ne demande rien ne peut pas chiffrer sérieusement.' },
      { t: 'Un montant connu d’avance', x: 'Le nôtre est communiqué avant le déplacement. Pour un studio ou un T1 melunais, il commence à **290 € TTC**.' },
      { t: 'Deux visites écrites sur le devis', x: 'Cherchez la ligne. Si elle manque, demandez qu’on l’ajoute : les œufs éclosent après la première.' },
      { t: 'Une certification présentée', x: 'Le **Certibiocide** autorise l’usage professionnel des biocides. Notre exterminateur l’a sur lui : demandez à le voir.' },
      { t: 'Une solution pour les pièces sensibles', x: 'Chambre d’enfant, matériel informatique, livres : la réponse doit exister sans insecticide, par le froid ou la vapeur.' },
      { t: 'Des preuves à transmettre', x: 'Attestation et garantie d’un an vous seront réclamées par un bailleur ou un gestionnaire. Vérifiez qu’elles sont prévues avant de dire oui.' },
    ],
  },
  faq: [
    { q: 'Le bailleur peut-il demander à visiter mon logement avant le traitement ?', a: 'Il a tout intérêt à voir les traces, ou à mandater quelqu’un pour les constater. Proposez-lui des photos datées, puis une date de visite. Pour toute question sur vos droits et vos obligations de locataire, le 0806 706 806 informe le public. De notre côté, nous pouvons échanger directement avec lui sur le devis et le planning.' },
    { q: 'Les punaises de lit montent-elles jusqu’au dernier étage d’une tour ?', a: 'Oui, la hauteur ne les arrête pas. Elles voyagent dans les bagages et les meubles, donc par l’ascenseur, puis de logement en logement par les gaines et les plinthes. Un quatorzième étage n’est ni plus exposé ni mieux protégé qu’un premier. Ce sont les couchages et les voisins directs qui guident l’inspection.' },
    { q: 'Faut-il jeter la literie fournie dans un meublé melunais ?', a: 'Non, pas sans l’accord du propriétaire, puisqu’elle lui appartient. Un matelas et un sommier peuvent être traités au froid ou à la vapeur, sur place. Prenez des photos avant et après, conservez l’attestation, et ne descendez rien sur le trottoir : vous risqueriez de semer l’insecte dans l’escalier et d’en offrir à celui qui récupérerait le tout.' },
    { q: 'Mon enfant est piqué mais pas moi : est-ce possible ?', a: 'Oui. La réaction de la peau varie d’une personne à l’autre, et certaines n’ont aucun bouton visible. Il se peut aussi que le foyer se trouve dans sa chambre seulement. Commencez par son lit, sommier compris, puis contrôlez le vôtre. Pour une réaction forte ou une piqûre qui s’infecte, consultez un médecin.' },
    { q: 'Peut-on faire traiter un appartement un soir de semaine à Melun ?', a: 'Oui, nous venons sept jours sur sept, soirées et week-ends compris, sans majoration. C’est utile à ceux qui travaillent en horaires décalés ou qui élèvent seuls leurs enfants. Indiquez vos créneaux dès le premier message, avec l’étage et la surface. En cas d’urgence, précisez ce qui presse : nourrisson, état des lieux, retour d’un proche.' },
    { q: 'Une punaise de lit isolée suffit-elle à lancer un traitement ?', a: 'Elle suffit à lancer une inspection. Un seul insecte peut être arrivé la veille dans un sac, ou annoncer un foyer installé. Conservez-le sous adhésif, contrôlez le lit et ses abords, et envoyez-nous le tout. Une femelle pond de 200 à 500 œufs dans sa vie : mieux vaut lever le doute sans attendre.' },
  ],
}
export default plus
