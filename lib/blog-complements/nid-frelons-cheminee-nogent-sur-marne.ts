import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Quand peut-on rallumer la cheminée après un nid de frelons ?" },
    { t: 'p', x: "**Après trois feux verts : plus aucun frelon, un conduit ramoné, une attestation en main.** Le traitement règle le problème de la colonie, pas celui du conduit. Un nid mort reste un bouchon de papier sec au milieu du passage des fumées. Même tombé en morceaux, il peut se coincer dans un coude ou au-dessus de l'insert, là où personne ne le voit. L'ordre des visites compte donc autant que les visites elles-mêmes." },
    { t: 'table', head: ["Étape", "Qui", "Feu vert pour la suite"], rows: [
      ["1. Traiter la colonie", "Exterminateur de frelons", "Nid localisé et traité"],
      ["2. Surveiller le haut du conduit", "Vous, depuis le jardin", "Aucun vol, à plusieurs moments d'une journée douce"],
      ["3. Prendre rendez-vous", "Vous", "Le ramoneur sait qu'il y a eu un nid traité"],
      ["4. Ramoner sur toute la longueur", "Ramoneur qualifié", "Conduit dégagé de haut en bas"],
      ["5. Vérifier la sortie sur le toit", "Ramoneur ou couvreur", "Souche, mitre et chapeau en état"],
      ["6. Rallumer", "Vous", "Attestation reçue, petit feu surveillé"],
    ] },
    { t: 'p', x: "Prévenez vraiment le ramoneur. Sans cette information, il ouvre la trappe et reçoit sur les bras des alvéoles, des insectes morts et peut-être un reste d'insecticide. Donnez-lui la date du traitement et montrez-lui notre attestation d'intervention. S'il aperçoit encore du mouvement, il s'arrête et vous nous rappelez : la garantie sur les nids de frelons est de **3 mois**." },
    { t: 'img', src: '/blog/frelon-europeen-sur-galette-nid-cheminee.jpg', alt: "Frelon européen brun-roux et jaune posé sur le bord d'une galette d'alvéoles brune, une autre galette au-dessus", legende: "Un **frelon européen** sur une galette d'alvéoles. D'après l'auteur de la photo, ce nid se trouvait dans une cheminée et était en cours de déplacement.", credit: 'Umsiedlungen', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Hornissenarbeiterin.jpg' },

    { t: 'h2', x: "Conduit resté longtemps inutilisé : le ramonage est-il obligatoire ?" },
    { t: 'p', x: "**Oui, avant la première utilisation.** Le décret du 20 juillet 2023, entré en vigueur le 1er octobre 2023, fixe la règle pour tout le pays : un ramonage au moins tous les **12 mois**. Si l'installation n'a pas servi du tout pendant au moins douze mois, aucun ramonage n'est exigé durant cette période. Il le devient avant de s'en servir à nouveau. C'est exactement le cas de bien des cheminées où une colonie s'installe : décoratives pendant des années, puis rallumées un soir de décembre." },
    { t: 'ul', items: [
      "**Un vrai ramonage est mécanique.** Le texte demande un nettoyage par action directe sur la paroi et la vacuité du conduit **sur toute sa longueur**. Une bûche à brûler ne sort pas un nid.",
      "**Le feu et les explosifs sont interdits** pour ramoner. L'idée de « brûler le nid une bonne fois » est donc interdite autant que dangereuse.",
      "**La souche et les accessoires** comme la mitre ou le mitron sont vérifiés à cette occasion, et remis en état si nécessaire.",
      "**L'attestation arrive sous quinze jours ouvrés.** Elle précise les conduits ramonés et leur vacuité. Gardez-la au moins deux ans.",
      "**Après un feu de cheminée**, l'usage est interdit tant que le conduit n'a pas été examiné et remis en état.",
    ] },
    { t: 'p', x: "Un arrêté local peut imposer plusieurs passages par an. Votre mairie vous le dira, tout comme votre assureur vous dira quelles pièces il demande. Et comme beaucoup de foyers appellent le ramoneur en octobre, un nid trouvé en août a un avantage : il laisse le temps de tout faire dans l'ordre." },

    { t: 'h2', x: "Foyer ouvert, insert, poêle ou chaudière : les gestes changent selon l'appareil" },
    { t: 'p', x: "« Fermez la trappe » ne veut rien dire quand il n'y a pas de trappe. Et surtout, **on ne bouche jamais l'évacuation d'un appareil en service**. Un chauffe-eau ou une chaudière à gaz peut fonctionner tout l'été dans la cuisine, avec un conduit qui sort à côté de celui de la cheminée. Avant de fermer quoi que ce soit, identifiez à quoi sert chaque sortie de toit." },
    { t: 'table', head: ["Votre installation", "Risque principal", "En attendant le traitement"], rows: [
      ["Foyer ouvert sans trappe", "Les frelons descendent dans la pièce", "Pièce fermée, lampes éteintes le soir"],
      ["Foyer ouvert avec trappe", "Trappe qui ferme mal, débris dessus", "La fermer une fois, ne plus y toucher"],
      ["Insert ou foyer fermé", "Entrée par les grilles d'air chaud", "Vitre fermée, ne pas ouvrir pour regarder"],
      ["Poêle à bois ou à granulés", "Fumées refoulées si le conduit est pris", "Ne pas l'allumer, même une minute"],
      ["Chaudière ou chauffe-eau à gaz", "Monoxyde de carbone", "Arrêt de l'appareil, appel au chauffagiste"],
      ["Conduit abandonné", "Colonie que personne ne remarque", "Le signaler, ne pas le murer avec le nid"],
    ] },
    { t: 'p', x: "N'installez pas non plus un aspirateur sous l'âtre pour « récupérer ceux qui tombent » : le moteur vibre et l'appareil se remplit d'insectes vivants. Une serviette roulée au bas de la porte du salon fait mieux l'affaire. Si des frelons arrivent dans une autre pièce, le nid n'est peut-être pas dans le conduit mais à côté de lui, sous la toiture. Le cas ressemble alors à celui du [gros nid dans les combles](/blog/gros-nid-frelons-combles-grenier)." },
    { t: 'callout', tone: 'warn', title: "Maux de tête, nausées, vertiges près d'un appareil allumé", x: "Pensez au **monoxyde de carbone**, un gaz que l'on ne sent pas. Un conduit obstrué fait partie des causes citées par l'Agence régionale de santé. Ouvrez portes et fenêtres, sortez, puis appelez le **112**, le **18** ou le **15** (le **114** pour les personnes sourdes ou malentendantes). Ne rentrez pas avant l'avis des secours ou d'un professionnel du chauffage." },

    { t: 'h2', x: "Frelons, abeilles ou oiseaux : qui habite vraiment votre conduit ?" },
    { t: 'p', x: "Tous les bruits de cheminée ne viennent pas d'un nid de frelons, et la réponse change la personne à appeler. Reculez dans le jardin jusqu'à bien voir la souche. **Regardez qui entre et ce qu'il transporte**, pendant dix minutes, en plein jour." },
    { t: 'table', head: ["Ce que vous voyez ou entendez", "Occupant probable", "Qui appeler"], rows: [
      ["Gros insectes roux et jaunes, aussi le soir", "Frelon européen", "Désinsectiseur"],
      ["Insectes sombres, bout des pattes jaune, de jour", "Frelon asiatique", "Désinsectiseur"],
      ["Petits insectes jaune vif, vol nerveux", "Guêpes", "Désinsectiseur"],
      ["Nuage brun et velu, posé en grappe puis disparu", "Essaim d'abeilles", "Apiculteur, sans attendre"],
      ["Brindilles dans l'âtre, cris rauques au printemps", "Choucas des tours", "Ramoneur, après avis sur la nichée"],
      ["Battements d'ailes isolés, affolés", "Oiseau tombé dans le conduit", "Ramoneur ou centre de soins"],
    ] },
    { t: 'p', x: "Le **choucas des tours**, petit corbeau à l'œil clair, figure sur la liste des oiseaux protégés de l'arrêté du 29 octobre 2009. On n'enlève donc pas son nid occupé pour pouvoir allumer un feu. Demandez conseil à l'Office français de la biodiversité avant toute intervention. Quant aux abeilles, elles laissent de la cire et du miel dans la cavité : ne laissez personne pulvériser un produit avant d'avoir une photo nette. Entre guêpe et frelon, [nos 6 indices](/blog/nid-guepes-ou-frelons-reconnaitre) suffisent en général à trancher." },
    { t: 'img', src: '/chantiers/intervention-toit-cheminee.jpg', alt: "Technicien en tenue de protection noire, debout près d'une cheminée en brique sur un toit d'ardoise, une échelle de toit posée à côté", legende: "Travail **au pied d'une souche en brique**, avec une échelle de toit à crochets. On distingue l'ouverture du conduit, tout en haut.", credit: 'Allo Nuisible IDF', licence: 'photo de chantier' },

    { t: 'h2', x: "Chapeau, grille ou conduit fermé : quelle protection choisir ensuite ?" },
    { t: 'p', x: "**Tout dépend d'une question : la cheminée servira-t-elle encore ?** Une grille assez fine pour arrêter une reine de frelon s'encrasse vite sur un conduit où passent des fumées. Une grille assez large pour ne pas gêner le tirage arrête un choucas, pas forcément un insecte. Il n'existe donc pas de modèle parfait. Voici comment raisonner avec le ramoneur :" },
    { t: 'ul', items: [
      "**Cheminée utilisée chaque hiver** : un chapeau adapté au conduit, contre la pluie et les oiseaux, et un ramonage calé en fin de saison ou en début d'automne. Le va-et-vient au printemps se surveille à l'œil.",
      "**Cheminée d'agrément, deux feux par an** : la même protection, avec un contrôle du conduit avant chaque remise en route.",
      "**Conduit qui ne servira plus** : demandez une mise hors service propre, fermée en haut et en bas en gardant une petite aération grillagée contre l'humidité.",
      "**Conduit de gaz ou de ventilation** : ne posez rien vous-même. Toute grille ajoutée peut gêner l'évacuation.",
    ] },
    { t: 'p', x: "Faites poser la protection **après** le ramonage, jamais avant : elle enfermerait les débris, ou une colonie encore active. Demandez au couvreur de regarder en même temps le solin et les joints de la souche. Des briques disjointes offrent à une reine un abri voisin de celui que vous venez de fermer. Un coup d'œil depuis la rue, une fois par mois de mai à juillet, complète la surveillance." },

    { t: 'h2', x: "Locataire, propriétaire, copropriété : qui s'occupe du conduit ?" },
    { t: 'p', x: "**Pour un foyer individuel, l'occupant fait ramoner**, sauf si le bail prévoit autre chose. C'est écrit dans le décret de 2023, et Service Public range aussi ce ramonage parmi l'entretien courant du locataire. La réparation de la toiture ou de la souche, elle, revient en principe au propriétaire. La destruction du nid se situe entre les deux et aucun texte ne la tranche : parlez-en avant d'engager la dépense." },
    { t: 'p', x: "Dans un immeuble, plusieurs logements peuvent partager une même souche, voire un même conduit. Prévenez le syndic avant toute intervention et demandez-lui quels appartements y sont reliés. Il doit aussi pouvoir prévenir les voisins, pour que personne n'allume un feu ce jour-là. Pour une installation collective, l'entretien et le ramonage relèvent du propriétaire, du syndicat des copropriétaires ou de l'exploitant. Les autres cas de partage des frais sont dans [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)." },
    { t: 'img', src: '/blog/rangees-conduits-cheminee-meme-souche.jpg', alt: "Toits d'ardoise avec trois souches en brique portant chacune une longue rangée de conduits en terre cuite", legende: "Sur ces toits anglais, chaque souche porte **une rangée entière de conduits**. Savoir lequel dessert votre foyer évite de se tromper de sortie.", credit: 'GeorgeLouis', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Row_of_chimney_pots_on_English_rooftops.jpg' },
    { t: 'p', x: "Vous entendez bourdonner dans votre cheminée à Nogent-sur-Marne, au Perreux ou à Joinville ? Appelez le 07 68 07 72 19 en précisant trois choses : le type d'appareil, le nombre de conduits sur le toit et la pente de la toiture. Notre société de désinsectisation prépare alors l'accès, par le toit ou à la perche. Voir [la destruction de nids de guêpes et de frelons](/services/guepes-frelons) et nos pages [Joinville-le-Pont](/destruction-nid-frelon/joinville-le-pont), [Bry-sur-Marne](/destruction-nid-frelon/bry-sur-marne) et [Vincennes](/destruction-nid-frelon/vincennes)." },
  ],
  faq: [
    { q: "Combien de temps attendre entre le traitement et le ramonage ?", a: "Attendez que plus aucun frelon n'entre ni ne sorte, ce qui demande en général jusqu'à 48 heures, puis suivez le délai donné par le technicien pour le produit utilisé. Fixez le rendez-vous avec le ramoneur quelques jours plus tard, pour garder une marge." },
    { q: "Une bûche de ramonage peut-elle éliminer le nid ?", a: "Non. Elle agit sur les dépôts de suie, il faut l'allumer, et elle ne retire aucun objet du conduit. Sur un nid, elle ajoute un risque d'incendie. Le ramonage demandé par le décret de 2023 est un nettoyage mécanique." },
    { q: "Le nid peut-il tomber tout seul dans le foyer ?", a: "Oui, un morceau peut se détacher, surtout quand le papier vieillit ou prend l'eau. Si cela arrive, fermez la pièce et regardez à travers la vitre si des insectes bougent. Ne ramassez rien tant que la colonie n'a pas été traitée." },
    { q: "Mon insert est neuf et étanche : un nid est-il encore possible ?", a: "Oui, car l'étanchéité concerne la porte de l'appareil, pas la sortie sur le toit. Une reine entre par le haut du conduit, au printemps, quand le chauffage est arrêté. La vitre fermée protège la pièce, pas la cheminée." },
    { q: "Le ramoneur accepte-t-il d'enlever un nid encore actif ?", a: "Non, et il a raison : il se trouverait face à la colonie, sur un toit ou la tête dans l'âtre. Faites d'abord traiter le nid par un professionnel certifié. Les deux métiers se suivent, ils ne se remplacent pas." },
    { q: "Y a-t-il un danger si des frelons morts brûlent dans le premier feu ?", a: "Quelques insectes ne posent pas de problème particulier, un nid entier si. Le papier sec s'enflamme d'un coup et peut mettre le feu aux suies. Faites donc vider et ramoner le conduit avant, même si les frelons sont morts depuis longtemps." },
    { q: "Dois-je installer un détecteur de monoxyde de carbone ?", a: "C'est une bonne sécurité supplémentaire près d'un appareil à combustion. Il ne remplace ni le ramonage ni l'aération de la pièce, et il ne détecte pas la fumée : gardez aussi le détecteur de fumée du logement en état." },
    { q: "Peut-on utiliser une seconde cheminée de la maison ?", a: "Seulement si elle possède son propre conduit et une sortie bien séparée. Deux conduits réunis dans la même souche sont trop proches : la fumée et la chaleur iraient déranger la colonie. Dans le doute, n'allumez rien avant l'intervention." },
  ],
  sources: [
    { label: "Décret n° 2023-641 du 20 juillet 2023, entretien des foyers et ramonage (AIDA, Ineris)", url: 'https://aida.ineris.fr/reglementation/decret-ndeg-2023-641-200723-relatif-a-lentretien-foyers-appareils-chauffage-cuisine' },
    { label: "ARS Grand Est, éviter les intoxications au monoxyde de carbone", url: 'https://www.grand-est.ars.sante.fr/comment-eviter-les-intoxications-au-monoxyde-de-carbone-grand-public' },
    { label: "ARS Bretagne, le monoxyde de carbone", url: 'https://www.bretagne.ars.sante.fr/monoxyde-de-carbone-3' },
    { label: "Service Public, entretien courant et réparations locatives", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F31697' },
    { label: "Arrêté du 29 octobre 2009, oiseaux protégés (AIDA, Ineris)", url: 'https://aida.ineris.fr/reglementation/arrete-291009-fixant-liste-oiseaux-proteges-lensemble-territoire-modalites' },
    { label: "Wikipédia, Vespa crabro (lieux de nidification)", url: 'https://fr.wikipedia.org/wiki/Frelon_europ%C3%A9en' },
  ],
}

export default complement
