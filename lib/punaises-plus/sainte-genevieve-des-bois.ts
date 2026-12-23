import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '91549',
  signes: {
    titre: 'Six preuves de punaises de lit à rechercher dans une chambre de Sainte-Geneviève-des-Bois',
    intro: 'Mettez vos lunettes, retirez les coussins, ouvrez les volets. Une inspection réussie se fait assis par terre, à hauteur de sommier, et non debout au pied du lit. Prévoyez un quart d’heure par couchage.',
    items: [
      'Couleur de noisette grillée quand elle est à jeun, presque lie-de-vin après s’être nourrie. Dans un pavillon du **Perray**, cherchez-la sous les patins du lit, là où le bois touche le parquet.',
      'La plus jeune mesure un millimètre et demi, à peine plus qu’une tête d’épingle. Une loupe de couture posée sur le passepoil change tout.',
      'Le grain de riz est trop gros, le grain de sel trop petit : l’œuf se situe entre les deux. Il adhère au bois brut des traverses, côté invisible.',
      'Sur un sommier tapissier, elles suivent la ligne des agrafes. Humectez un coton : une trace brun rouge qui déteint mérite que l’on poursuive la recherche.',
      'Rouges, plates ou gonflées, elles varient d’une personne à l’autre. Demandez à toute la maisonnée, y compris à celui qui assure « ne jamais rien sentir ».',
      'Tout est réuni sous le même coin de tissu : mues, œufs, adultes. Remettez le drap comme il était et changez de pièce les mains vides, sans rien emporter.',
    ],
  },
  chiffres: {
    titre: 'Sainte-Geneviève-des-Bois, ville de longue présence : ses chiffres face aux punaises de lit',
    intro: 'Un ménage sur deux habite là depuis plus de dix ans, et moins d’un sur dix vient d’arriver. Dans une ville aussi stable, l’insecte entre rarement par le camion de déménagement. Regardons par où il passe.',
    lignes: [
      { i: 'Ménages installés depuis dix ans ou plus', v: '7 876, soit 53,1 %', x: 'Ils occupent 4,3 pièces en moyenne. Des chambres se sont vidées, elles servent désormais à tout et à personne.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '1 296, soit 8,7 %', x: 'Un taux faible. Le nouveau venu gagne à se présenter : ses voisins connaissent l’histoire de l’immeuble.' },
      { i: 'Appartements et maisons', v: '51,6 % et 48,1 %', x: 'Deux moitiés presque égales. Même insecte, mais une enquête horizontale ici et verticale là.' },
      { i: 'Habitants de 65 à 79 ans', v: '4 514, soit 12,7 %', x: 'Ils étaient 3 765 en 2012. Des retraités mobiles, une maison de famille, des petits-enfants : les bagages circulent.' },
      { i: 'Habitants de 80 ans ou plus', v: '2 018, soit 5,7 %', x: 'Pour eux, le passage d’un proche chaque semaine vaut mieux qu’un grand contrôle annuel.' },
      { i: 'Couples sans enfant à la maison', v: '3 418, soit 23,1 % des ménages', x: 'Deux dormeurs, parfois deux chambres. Quand l’un change de lit pour cause de ronflement, l’insecte peut suivre.' },
      { i: 'Ancienneté moyenne des locataires HLM', v: '14,3 ans', x: 'Un long bail crée une relation. Le bailleur connaît le logement, utilisez ce lien dès le premier signe.' },
      { i: 'Logements de 1946 à 1970', v: '5 165, soit 35,2 %', x: 'Pavillons et grands ensembles de la même génération : parquet collé, plinthes de bois, placards maçonnés.' },
      { i: 'Hébergements touristiques', v: 'aucun hôtel, aucune résidence', x: 'L’insecte arrive donc plutôt avec ceux que l’on aime et que l’on reçoit qu’avec un client de passage.' },
    ],
    note: 'Tous ces chiffres sortent du dossier Insee de la commune, recensement de 2023, avec un rappel de 2012. Ils ne mesurent aucune infestation. Pour des données sur l’insecte lui-même, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Sainte-Geneviève-des-Bois : un traitement des punaises de lit par type de maison et d’immeuble',
    intro: 'Le tableau se lit de gauche à droite, comme une visite : on entre, on repère, on choisit l’outil, on vous dit quoi faire la veille.',
    lignes: [
      { l: 'Pavillon en meulière du Perray', risque: 'Doublage des murs, lit de bois, palier', methode: '**Vapeur sèche** en pied de doublage, froid sur la literie', preparer: 'Déplacer les coffres du palier, pas les lits' },
      { l: 'Appartement d’une tour de Saint-Hubert', risque: 'Chambre côté gaine, placard maçonné', methode: 'Protocole **mixte**, avec contrôle des étages au contact', preparer: 'Vider la partie basse du placard proche du lit' },
      { l: 'Maison de bourg autour du donjon', risque: 'Planches larges, escalier, alcôve', methode: 'Vapeur lente dans les vides du plancher', preparer: 'Rouler les descentes de lit, les garder sur place' },
      { l: 'Logement avec lit médicalisé', risque: 'Articulations métalliques, matelas spécial, fauteuil', methode: '**Cryogénie** sur le cadre, sans humidité près du moteur', preparer: 'Prévenir le loueur du lit, prévoir un fauteuil de repos' },
      { l: 'Résidence des Bois Clairs', risque: 'Canapé-lit, tapis, tête de lit capitonnée', methode: 'Froid sur les capitons, vapeur sous les plinthes', preparer: 'Débrancher les lampes de chevet, libérer les prises' },
      { l: 'Maison avec chambre reconvertie en bureau', risque: 'Banquette, tissus stockés, fauteuil de lecture', methode: 'Inspection de la banquette, traitement si trace', preparer: 'Rassembler les tissus dans des bacs fermés' },
    ],
    fin: 'Pour un pavillon, comptez les lits, pas les étages. Pour un appartement, indiquez l’étage et la position de la chambre par rapport à la gaine. Avec ces éléments et une photo, le devis gratuit est rapide à établir. Repères : [nos tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'La vie génovéfaine en huit chapitres : garder ses habitudes, pas les punaises de lit',
    intro: 'Ce guide s’adresse à ceux qui restent : propriétaires de longue date, locataires fidèles, grands-parents très occupés. Et à ceux qui les aident.',
    blocs: [
      {
        t: 'La chambre du cadet est devenue atelier : attention à la banquette',
        paras: [
          'Le bureau a remplacé le lit, puis la machine à coudre a remplacé le bureau. Reste la banquette, gardée « au cas où », recouverte de coupons de tissu et d’un chat qui n’a rien demandé. Cette pièce sans nom échappe à tous les plans de ménage. On y dort trois nuits par an, assez pour qu’un insecte s’y nourrisse, trop peu pour qu’on s’en aperçoive.',
          'Donnez-lui une fonction claire et un calendrier. Si la banquette sert encore, elle doit rester accessible : rien dessus, rien dessous, une housse qui se retire en deux gestes. Si elle ne sert plus depuis deux hivers, séparez-vous-en **après l’avoir inspectée**, pour ne pas offrir un souci à quelqu’un d’autre. Les tissus, eux, se rangent dans des bacs transparents, loin du couchage.',
          'Même remarque pour le vélo d’appartement et la table à repasser : ils ne craignent rien, mais ils bouchent la vue. Une inspection commence toujours par l’espace. Dans une maison où l’on vit à deux après y avoir vécu à cinq, deux pièces bien dégagées valent mieux que cinq pièces à moitié pleines. Vous y gagnerez aussi une chambre digne de ce nom pour Noël. Profitez du rangement pour noter, au dos de la porte, la date du dernier contrôle : dans une pièce où l’on ne dort presque jamais, c’est la seule mémoire fiable.',
        ],
      },
      {
        t: 'Écrire à son bailleur : la lettre, phrase par phrase',
        paras: [
          'Un appel se perd, une lettre se classe. Commencez par le nécessaire : votre nom, le bâtiment, l’étage, la porte. Continuez avec un fait et une date, par exemple « le 3 mars, j’ai trouvé un insecte sur le sommier de la chambre ». Évitez « l’immeuble est infesté » ; vous n’en savez rien, et cette phrase déclenche des discussions au lieu d’une visite.',
          'Ajoutez les pièces. Trois photos numérotées, le devis si vous l’avez déjà, la liste des pièces où l’on dort. Rappelez ensuite, sans menace, que le logement loué doit être exempt de nuisibles selon **l’article 6 de la loi du 6 juillet 1989**. Terminez par une demande précise : un traitement des punaises de lit en deux passages et le contrôle des logements voisins.',
          'Gardez une copie, notez le jour d’envoi, laissez vos disponibilités. En l’absence de réponse, le numéro public 0806 706 806 vous indique la suite. Pendant cette attente, n’engagez pas de travaux et ne jetez pas vos meubles, car ils font partie du dossier. Une lettre claire aide aussi l’employé qui la reçoit : il peut la transmettre telle quelle, sans rappeler pour comprendre. Voyez notre page sur [le logement social](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Modèle d’exposition, retour client, fin de série : le neuf qui a déjà vécu',
        paras: [
          'Un canapé vendu moins cher parce qu’il a servi de démonstration n’a pas passé ses nuits sous un dormeur : le risque est faible. Un matelas « retourné sous trente jours », c’est autre chose. Il a connu une chambre, peut-être plusieurs. L’étiquette parle de reconditionnement, elle ne raconte pas toujours en quoi il consiste.',
          'Posez la question au vendeur avant de payer : la literie retournée est-elle inspectée, traitée, réemballée, et par qui ? Une réponse écrite vaut mieux qu’un signe de tête. À la livraison, vérifiez que le film est **fermé sur les quatre côtés** et signalez toute déchirure sur le bon. Vous avez le droit de prendre dix minutes, même si le livreur regarde sa montre.',
          'Déballez dans une pièce claire et observez les coutures avant de poser le matelas sur le sommier. Un doute ? Refermez, photographiez, contactez le magasin. Ne dormez pas dessus « pour voir ». Et pendant que vous y êtes, inspectez l’ancien sommier : installer un matelas neuf sur une base douteuse revient à repeindre une façade sans réparer la fuite. L’article sur [le sommier et le froid](/blog/cryogenie-punaises-de-lit-sommier) montre ce que l’on y trouve.',
        ],
      },
      {
        t: 'Convalescence à la maison : quand un lit médicalisé arrive au salon',
        paras: [
          'Une hanche opérée, et le séjour change de fonction. Le lit loué prend la place de la table basse, les visiteurs s’assoient dessus, les coussins font la navette. Le matériel médical est nettoyé entre deux locations ; demandez simplement ce qui est fait et gardez le bon de livraison. Puis traitez ce lit comme n’importe quel autre, avec un regard hebdomadaire.',
          'Les points à surveiller diffèrent. Articulations, dessous des barrières, câbles gainés, housse du matelas à air : ces recoins restent tièdes et tranquilles. Passez la lampe lors du changement de draps, quand la personne est au fauteuil. N’appliquez **aucun produit sur ce matériel**, ni aérosol ni eau de Javel, et laissez le moteur loin de toute vapeur.',
          'Si une punaise est trouvée, prévenez dans l’ordre le proche qui coordonne les soins, le loueur du lit et une entreprise. Dites-nous la date de l’opération et les horaires des soignants : nous venons entre deux soins, y compris le soir ou le dimanche. La neige carbonique convient à ces structures parce qu’elle n’apporte pas d’eau. La personne alitée n’a pas à quitter la maison ; il faut seulement prévoir un siège confortable dans une autre pièce le temps de la visite.',
        ],
      },
      {
        t: 'Deux maisons, un seul coffre : le linge qui fait la route',
        paras: [
          'Une petite maison de famille en province, un pavillon à Sainte-Geneviève-des-Bois, et entre les deux des sacs de draps qui voyagent à chaque pont. La maison lointaine reste fermée des semaines ; des cousins l’utilisent, chacun rapporte un oreiller, personne ne tient de registre. Le jour où l’on se gratte ici, l’origine peut très bien se trouver là-bas.',
          'La solution tient en un mot : dédoubler. Un jeu de linge complet dans chaque maison, qui n’en sort pas. Ce que vous rapportez à laver voyage dans un sac fermé et va **du coffre au tambour**, sans escale au salon. Laissez sur place les couvertures, les coussins, les matelas de camping. Vous porterez moins, et vous saurez où chercher.',
          'Affichez dans la maison de vacances une fiche pour les occupants successifs : dates, chambres utilisées, remarques. Une ligne « deux boutons ce matin, chambre bleue » vaut de l’or trois mois plus tard. Et si un foyer est découvert dans l’une des maisons, inspectez l’autre dans la même semaine. L’insecte à jeun patiente plusieurs mois ; une maison fermée tout l’hiver n’est donc pas une maison débarrassée. Nous traitons votre logement génovéfain ; pour l’autre adresse, transmettez au professionnel local les mêmes photos et les mêmes dates.',
        ],
      },
      {
        t: 'Meulière et isolation : ce qui se passe derrière le doublage',
        paras: [
          'Les pavillons de meulière gardent le froid, on les a donc isolés. Une ossature, un panneau, un bel enduit, et entre la pierre et la plaque quelques centimètres de vide. Une punaise de lit n’ira pas y vivre par goût. Elle préfère de loin votre sommier. Mais si on la dérange, le jour sous la plinthe lui ouvre un refuge.',
          'Voilà pourquoi la bombe insecticide est une si mauvaise idée dans ce type de chambre. Elle vide le lit **sans vider la pièce**. Pendant quelques jours, tout semble réglé ; puis les insectes ressortent, un peu plus loin, chez l’enfant d’à côté. Un traitement des punaises de lit bien construit fait l’inverse : il commence par le lit, sans provoquer de fuite, et passe ensuite la vapeur au pied du doublage, sur toute la longueur.',
          'Une prise électrique mal fixée joue le même rôle qu’un trou dans la plinthe. Ne la démontez pas vous-même. Signalez-la, nous l’examinerons courant coupé. Quand tout sera terminé, faites poser des cadres ajustés et un cordon de joint en bas des plaques. L’isolation y gagnera, la facture de chauffage aussi, et votre chambre aura retrouvé de vrais murs. Pour comparer les méthodes, lisez [avec ou sans insecticide](/blog/punaises-de-lit-sans-insecticide).',
        ],
      },
      {
        t: 'À Saint-Hubert, arrêter la rumeur avant qu’elle n’arrête l’ascenseur',
        paras: [
          'Dans une tour, la nouvelle monte plus vite que l’insecte. Au rez-de-chaussée, on parle d’un appartement ; au cinquième, de tout un étage ; au dixième, on dort déjà avec la lumière. La rumeur a deux effets fâcheux. Elle pousse les uns à se cacher, les autres à vaporiser au hasard. Les deux compliquent le travail.',
          'Opposez-lui des faits, avec l’accord de la personne concernée. Combien de logements ont été **inspectés**, combien sont touchés, à quelle date a lieu le second passage. Trois chiffres dans l’ascenseur calment mieux qu’un discours. Rappelez aussi une vérité simple : cet insecte s’installe chez des gens très soigneux, parce qu’il cherche un dormeur et non de la poussière.',
          'Proposez enfin quelque chose à faire. Chacun peut vérifier son lit le même dimanche et répondre par un mot dans une boîte : « vérifié, rien » ou « vérifié, à voir ». Le gardien relève, le bailleur organise. En une journée, l’immeuble passe de la peur à la carte précise des logements à visiter. Voilà l’information qui manque dans tous les couloirs, et celle qui nous fait gagner le plus de temps. Une fois les visites terminées, affichez aussi la fin de l’histoire : les habitants retiennent mieux une issue qu’une alerte, et ils préviendront plus tôt la prochaine fois.',
        ],
      },
      {
        t: 'Colonie, camp, classe verte : le trousseau qui revient incomplet',
        paras: [
          'La liste du trousseau tient sur une page : six paires de chaussettes, un duvet, une lampe. Au retour, il manque la lampe et il y a un pull qui n’appartient à personne. Les affaires se mélangent pendant deux semaines, c’est même tout l’intérêt du séjour. Il faut en tenir compte sans transformer l’arrivée en contrôle de douane.',
          'Embrassez l’enfant, puis envoyez-le sous la douche. Pendant ce temps, le sac est ouvert **sur le carrelage de l’entrée**, son contenu part au lave-linge à 60 °C ou, pour le fragile, au congélateur à −20 °C pour 72 heures au moins. Le pull inconnu suit le même chemin avant de retrouver son propriétaire. Le sac, vide, est aspiré puis suspendu au garage.',
          'Regardez ses bras en lui servant à dîner, sans commentaire. Des piqûres de moustique sont l’explication la plus simple après un séjour en forêt. Si de nouvelles marques apparaissent alors qu’il dort à la maison depuis une semaine, inspectez son lit. Et prévenez l’organisateur, qui pourra avertir les autres familles : un message envoyé à temps évite dix chambres à traiter. Notre page [reconnaître les piqûres](/blog/piqures-de-punaises-de-lit) vous aidera à ne pas confondre.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement des punaises de lit à Sainte-Geneviève-des-Bois : exemple type chez un couple de retraités',
    intro: 'Imaginons un pavillon du Perray. Madame dort dans la grande chambre, monsieur dans l’ancienne chambre de leur fille. Les deux lits sont peut-être concernés.',
    etapes: [
      { t: 'Le café du matin', x: 'Il a des boutons, elle non. Leur fille, en visite, soulève les deux matelas et trouve des points noirs sous un seul. Une photo nous parvient avant midi.' },
      { t: 'L’appel, sans jargon', x: 'Nous demandons les traitements médicaux en cours, l’étage, l’état du sol. Le devis est envoyé par écrit, gratuitement, à l’adresse de leur choix.' },
      { t: 'Une aide pour la veille', x: 'La fille lave les draps à 60 °C et dégage le tour des lits. Personne ne soulève d’armoire ni ne vide de grenier : ce ne serait pas utile.' },
      { t: 'La visite, à leur rythme', x: 'Le technicien inspecte toute la maison, traite la chambre atteinte, contrôle l’autre lit de près et montre ce qu’il a trouvé. Ils restent au salon et posent leurs questions à la fin.' },
      { t: 'Dix à quinze nuits', x: 'Chacun garde son lit, sans échanger. Un appel de la fille le dimanche suffit pour noter une piqûre éventuelle ou, mieux, pour ne rien noter.' },
      { t: 'La visite de clôture', x: 'Second passage compris dans le prix, attestation, consignes pour les prochaines visites familiales. La garantie d’un an est rangée avec le carnet de santé de la maison.' },
    ],
  },
  choisir: {
    titre: 'Choisir contre les punaises de lit à Sainte-Geneviève-des-Bois : le bon sens en six points',
    intro: 'Vous choisiriez un couvreur en regardant son échelle, ses assurances et sa façon de vous parler. Appliquez la même attention à celui qui traitera votre chambre.',
    criteres: [
      { t: 'Il répond à une vraie personne', x: 'Un parent âgé doit pouvoir comprendre au téléphone ce qui sera fait. Si le discours est pressé ou confus, passez votre chemin.' },
      { t: 'Il refuse d’inquiéter', x: 'Un exterminateur sérieux n’annonce pas une catastrophe d’après trois boutons. Il demande une image, puis il se prononce.' },
      { t: 'Il chiffre avant de rouler', x: 'Le prix se connaît à distance : **290 € TTC** au départ pour un studio ou un T1, devis gratuit pour un pavillon. Aucun supplément le samedi.' },
      { t: 'Il connaît plusieurs méthodes', x: 'Froid, vapeur, insecticide par un titulaire du **Certibiocide** : le lit médicalisé et le vieux parquet n’appellent pas le même outil.' },
      { t: 'Il revient sans qu’on le rappelle', x: 'La seconde visite, dix à quinze jours plus tard, est fixée dès la première. Notre société de désinsectisation l’inclut dans le même prix.' },
      { t: 'Il signe ce qu’il fait', x: 'Une attestation, une garantie d’un an, un compte rendu lisible par vos enfants comme par votre bailleur.' },
    ],
  },
  faq: [
    { q: 'Un lit médicalisé peut-il être traité contre les punaises de lit ?', a: 'Oui, avec une méthode adaptée au moteur et aux articulations. La neige carbonique n’apporte pas d’eau et agit au contact du métal comme des tissus. Prévenez l’organisme qui loue le lit, car il peut avoir ses propres consignes. Prévoyez un fauteuil dans une autre pièce pour la personne concernée pendant la durée de la visite.' },
    { q: 'Les punaises de lit peuvent-elles vivre dans une maison en meulière ?', a: 'Oui. La pierre ne les attire ni ne les repousse : seule compte la présence de dormeurs. Dans ces maisons, les cachettes se trouvent dans le lit, puis sous les plinthes et au pied des cloisons de doublage. La vapeur sèche permet d’y accéder sans démontage lourd. Les murs extérieurs et la cave ne demandent pas de traitement particulier.' },
    { q: 'Comment aider un parent âgé à se débarrasser de punaises de lit ?', a: 'Occupez-vous de trois choses : la photo, l’appel et le linge à 60 °C. Laissez les meubles en place et rassurez-le, il n’a rien fait de mal. Le jour de la visite, soyez présent si possible. Entre les deux passages, téléphonez-lui pour savoir s’il a de nouvelles marques et regardez ses draps lors de votre venue.' },
    { q: 'Peut-on dormir dans deux chambres séparées pendant le traitement ?', a: 'Oui si c’est déjà votre habitude ; dans ce cas, les deux lits sont inspectés. Ne changez rien en cours de route. S’installer soudain dans une autre chambre y attirerait les insectes et créerait un second foyer. Gardez votre place, éloignez chaque lit du mur et signalez au technicien toutes les pièces où quelqu’un a dormi récemment.' },
    { q: 'Un matelas reconditionné est-il un achat raisonnable ?', a: 'Il peut l’être si le vendeur explique par écrit comment il l’a contrôlé et si l’emballage arrive intact. À défaut, le risque dépasse l’économie. Examinez les coutures, l’étiquette et la fermeture avant de l’installer. Une housse intégrale posée le premier jour facilite la surveillance, mais elle ne remplace pas l’inspection à la livraison.' },
    { q: 'Qui appeler en urgence quand on trouve des punaises un week-end ?', a: 'Vous pouvez nous joindre sept jours sur sept au 07 68 07 72 19, ou envoyer une photo sur WhatsApp. Le tarif du week-end est celui de la semaine. Si vous louez, avertissez aussi votre bailleur par écrit sans attendre lundi, avec les images. En attendant notre visite, lavez les draps et ne vaporisez rien.' },
  ],
}
export default plus
