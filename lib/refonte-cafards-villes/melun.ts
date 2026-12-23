// Cafards à Melun (77000) : page écrite le 23/12/2026 pour la ville. Fil conducteur : le dossier, pièce après pièce, dans une ville-préfecture où deux ménages sur trois louent.
// Faits : geo.api.gouv.fr (77288), Insee RP 2023, hôtels et hébergements, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/melun.txt).
// Écartés par prudence : part de 60 % des habitants au nord (citation ancienne), centre de détention, ancien hôpital, caves de l’île (non sourcées).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('77288', 'Melun')
const INSEE = { label: 'Insee, dossier complet, Melun (77288) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77288' }
const WIKI_MELUN = wiki('Melun', 'île Saint-Étienne, Montaigu, Almont, Saint-Liesne, Saint-Aspais, préfecture')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Melun est une ville de guichets, de formulaires et de tampons. Contre les cafards, un bon dossier compte aussi : une photo, une date, un relevé de pièges, une attestation. Nous réunissons les preuves, nous traitons la colonie, et vous repartez avec des documents que votre bailleur, votre syndic ou un inspecteur peut lire.',
  societe: {
    titre: 'Société de désinsectisation à Melun (77000) : des preuves, un traitement, un compte rendu',
    paras: [
      'Préfecture de Seine-et-Marne, Melun loge **45 995 habitants** sur 8 kilomètres carrés. **13 519 ménages**, soit 68,5 %, y sont locataires, contre 27,7 % de propriétaires (Insee, 2023). Quand un cafard sort d’un placard, deux conversations commencent donc en même temps : l’une avec l’insecte, l’autre avec le bailleur. La première demande un appât bien posé, la seconde demande des faits.',
      'Une **société de désinsectisation** utile à Melun doit savoir mener les deux. Nos techniciens identifient l’espèce, situent le refuge, choisissent la méthode, puis consignent le tout dans un document clair. Pas de jargon, pas d’accusation : le logement, l’étage, les pièces, les indices relevés, ce qui a été posé et ce qui reste à faire par l’immeuble.',
      'Notre base est à **Saint-Maurice** et notre planning couvre les sept jours de la semaine, soirées incluses, sans supplément. Votre dossier concerne une autre espèce ? Il se poursuit sur [punaises de lit à Melun](/punaises-de-lit/melun), [dératisation à Melun](/deratisation/melun), [puces à Melun](/puces/melun) ou [fourmis à Melun](/fourmis/melun).',
    ],
  },
  chiffres: [
    { valeur: '68,5 %', texte: 'des ménages melunais sont locataires (13 519). Pour eux, un constat daté vaut presque autant que le gel : il permet de saisir la bonne personne.', source: INSEE },
    { valeur: '18 446', texte: 'appartements, soit 84,4 % des logements de la ville. Une même colonne d’eau dessert plusieurs cuisines : le relevé se lit donc par étage.', source: INSEE },
    { valeur: '18 à 50', texte: 'œufs dans une seule oothèque germanique. Un étui plein joint au dossier annonce des naissances à surveiller, même quand on ne voit plus d’adultes.', source: WIKI_GERMANIQUE },
    { valeur: 'Une semaine', texte: 'au minimum pour observer une chute nette avec un appât, d’après l’université de Californie. Inutile de conclure le dossier le lendemain de notre venue.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Melun, de l’île au plateau : cinq secteurs, cinq constats à dresser',
    intro: 'La Seine se partage autour de l’île Saint-Étienne, le plateau s’étend au nord, l’Almont descend à l’est. Le type d’immeuble change, le contenu du constat aussi. Voici ce que nous notons selon l’adresse.',
    zones: [
      {
        nom: 'L’île Saint-Étienne : constater par le bas',
        texte: 'La collégiale Notre-Dame, la médiathèque et une annexe universitaire partagent cette île entre deux bras de Seine. Pour un logement situé là, nous commençons par le niveau le plus bas auquel vous avez accès : bonde, regard, arrivée d’eau. Le fleuve n’est pas un élevage de blattes, et la proximité de l’eau ne prouve rien. En revanche, un siphon vide ou un tampon mal ajusté se photographie, se répare et explique une visite de blattes orientales.',
        photo: photoVille('melun', 'berges-ile-saint-etienne.jpg', 'Les maisons et la collégiale de l’île Saint-Étienne à Melun au-dessus d’un mur de quai sur la Seine', 'L’**île Saint-Étienne** : le constat débute au niveau le plus bas, par les siphons et les regards.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ile_st_etienne_melun_2006.jpg'),
      },
      {
        nom: 'Saint-Aspais : distinguer le commerce du logement',
        texte: 'Mairie, boutiques, rues piétonnes et anciennes maisons de la rue du Presbytère : le centre se vit au rez-de-chaussée comme à l’étage. Lorsqu’un restaurant et un appartement partagent un plancher, chacun soupçonne l’autre. Notre constat tient en deux colonnes, une par local, avec la date de pose et le nombre de captures. Celui qui relève le plus d’insectes n’est pas coupable pour autant ; il est simplement le premier à traiter.',
        photo: photoVille('melun', 'portes-presbytere.jpg', 'Deux portes cochères en bois sous des arcs de pierre, dans une rue pavée du centre ancien de Melun', 'La **rue du Presbytère** : entre un commerce et un logement, deux relevés parallèles remplacent les suppositions.', 'Grefeuille', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Melun15ruepresbyther.jpg'),
      },
      {
        nom: 'Montaigu et l’Almont : cartographier la tour',
        texte: '**Montaigu** a été décidé en 1957 et réalisé pour l’essentiel dans les années 1960, avec deux tours de quatorze étages ; l’**Almont**, de 1962 à 1976, réunit barres et tours. Dans un tel ensemble, un constat isolé ne pèse pas lourd. Celui qui aligne le 3e, le 5e et le 6e étage du même côté désigne une gaine. Nous préparons un tableau simple que les voisins remplissent eux-mêmes : étage, porte, pièce, date, espèce supposée.',
        photo: photoVille('melun', 'montaigu.jpg', 'Les immeubles du quartier Montaigu à Melun vus depuis Marché-Marais', '**Montaigu** : dans une tour, un tableau par étage fait apparaître la gaine que les cafards utilisent.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Immeubles_montaigu_melun.jpg'),
      },
      {
        nom: 'Saint-Liesne : la maison, dossier allégé',
        texte: 'Sur la côte que longe l’Almont jusqu’à la Seine, **Saint-Liesne** est surtout résidentiel. Melun compte **3 105 maisons**, 14,2 % de ses logements. Si vous possédez la vôtre, le dossier se réduit à un croquis et à une facture : personne à convaincre, tout à décider. Nous y notons les points d’eau du bas, l’état du seuil, l’appareil le plus tiède et le chemin entre les trois, puis nous fixons le traitement avec vous dès la fin de la visite.',
        photo: photoVille('melun', 'lavoir-saint-liesne.jpg', 'Le lavoir de la fontaine Saint-Liesne à Melun', 'Le **lavoir Saint-Liesne** : dans une maison du quartier, le constat suit les points d’eau du niveau bas.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Saint_Liesne.jpg'),
      },
      {
        nom: 'Préfecture, cité administrative, gare : la pause-café au dossier',
        texte: 'À **Saint-Barthélemy** se trouvent la préfecture et l’hôtel du département ; à **Saint-Ambroise**, la cité administrative des années 1960 et la gare. On y travaille en nombre, on y mange sur le pouce. Dans un bureau, l’insecte se montre près du distributeur, de la bouilloire ou d’un tiroir à biscuits. Le constat est alors collectif : une adresse de messagerie pour les signalements, un plan des coins repas, un relevé des pièges confié à une seule personne. Le traitement se cale ensuite en fin de journée, quand les couloirs sont vides.',
        photo: photoVille('melun', 'prefecture.jpg', 'L’hôtel de la préfecture de Seine-et-Marne, ancienne abbaye Saint-Père, à Melun', 'La **préfecture** : dans un quartier de bureaux, le coin café est le premier point à inspecter.', 'Maxime Folschette', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_pr%C3%A9fecture_Seine-et-Marne_abbaye_Saint-P%C3%A8re_Melun.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Pièce d’identité des cafards de Melun : taille, couleur, adresse habituelle',
    intro: 'Tout dossier commence par une identité. Écrire « des insectes » dans un courrier n’engage personne ; écrire « blatte germanique, photo jointe, cuisine, 22 heures » oblige à répondre précisément.',
    items: [
      {
        nom: 'Blatte germanique, domiciliée en cuisine',
        texte: 'Taille : **13 à 16 mm**. Teint : brun clair. Signe particulier : **deux bandes sombres** derrière la tête. Adresse : cuisine, salle de bains, électroménager. Elle passe toute sa vie dans le bâtiment. Si plusieurs logements superposés la signalent, pensez à la gaine avant de penser au ménage de chacun.',
        photo: { ...PH_GERMANIQUE, legende: '**Blatte germanique** : deux bandes sombres, robe claire, adresse connue dans la cuisine.' },
      },
      {
        nom: 'Blatte orientale, domiciliée au sous-sol',
        texte: 'Taille : **18 à 29 mm**. Teint : marron foncé à noir, aspect verni. Signe particulier : lente et incapable de voler. Adresse : caves, canalisations, égouts. Quand elle est vue dans un hall ou un local à vélos, le signalement s’adresse au gestionnaire de l’immeuble plus qu’à un locataire précis.',
        photo: { ...PH_ORIENTALE, legende: '**Blatte orientale** : observée dans un hall ou un sous-sol, elle relève d’abord du gestionnaire.' },
      },
      {
        nom: 'Oothèque, pièce à conviction',
        texte: 'Étui brun d’**environ 6 mm** chez la germanique, porté par la femelle presque jusqu’à la naissance. C’est l’indice le plus solide, parce qu’il ne s’enfuit pas. Photographiez-le avec une règle, notez le meuble, placez-le dans une enveloppe. L’article [reconnaître les œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre) évite de le confondre avec une graine.',
        photo: { ...PH_OOTHEQUE, legende: 'Femelle et **oothèque** : un étui photographié à côté d’une règle est l’indice le plus facile à transmettre.' },
      },
      {
        nom: 'Jeune blatte, née sur place',
        texte: 'Taille : **3 mm** au départ. Teint : foncé. Signe particulier : pas d’ailes, quel que soit son âge de larve. Sa présence répond à la question que tout bailleur pose : « Est-ce un insecte isolé ? » Non, une naissance a eu lieu tout près, et le traitement doit viser un refuge plutôt qu’un passant. Prenez-en deux ou trois sur du ruban adhésif transparent collé à une feuille blanche ([aide à l’identification du bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: '**Jeunes blattes germaniques** : elles indiquent une naissance toute proche, donc un refuge à trouver.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les dossiers de cafards se perdent à Melun : départs, étages, logements partagés',
    paras: [
      '**Les occupants changent.** 3 182 ménages melunais ont emménagé depuis moins de deux ans, et 5 730 depuis deux à quatre ans. Ensemble, **8 912 ménages**, soit 45,2 %. Chaque départ emporte une mémoire : qui avait signalé quoi, à quel étage, avec quel résultat ? Le nouvel arrivant recommence de zéro pendant que la colonie, elle, n’a pas déménagé. Un carnet conservé par le gardien ou le conseil syndical évite cette perte.',
      '**Les étages se parlent peu.** **8 257 personnes** vivent seules à Melun, 41,9 % des ménages. On croise son voisin dans l’ascenseur, on n’évoque pas ses blattes. Par gêne, chacun achète son produit et garde le silence. Résultat : cinq logements commencent cinq traitements à cinq dates différentes, et la colonie passe de l’un à l’autre. Une affichette neutre, sans nom ni numéro de porte, suffit à faire sortir les signalements. Nous pouvons en proposer le texte.',
      '**Les immeubles ont une histoire technique.** 5 034 résidences principales datent de 1946 à 1970 et 6 018 de 1971 à 1990, soit plus de la moitié des résidences principales construites avant 2021. Des colonnes ont pu être remplacées, d’autres non. Lorsque nous ouvrons une trappe, nous notons si le tour du tuyau est refermé. Cette ligne, dans un compte rendu, vaut parfois mieux qu’un deuxième traitement identique au premier.',
      '**La cuisine se partage.** Colocation, foyer, auberge de jeunesse : l’Insee mentionne à Melun un établissement de cette dernière catégorie, avec **156 places**. Un frigo pour dix personnes n’a pas de propriétaire désigné, donc pas de nettoyeur désigné. Nous recommandons un responsable par semaine, une étagère par occupant et un piège numéroté, dont le relevé est affiché à côté du planning des poubelles.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Melun (77000) : un dossier ouvert, instruit, traité, classé',
    etapes: [
      { t: 'Ouverture : votre signalement', x: 'Un message au **07 68 07 72 19** avec une photo, l’étage et votre situation (locataire, propriétaire, gérant). Nous chiffrons aussitôt : **dès 120 € TTC pour un T1 ou un T2**, devis gratuit pour toute autre surface ([le détail des tarifs](/tarifs/cafards)).' },
      { t: 'Instruction : le constat sur place', x: 'Le technicien examine les refuges, collecte les indices et sépare ce qui relève de votre logement de ce qui relève de l’immeuble. Il vous lit ses observations avant de commencer. Vous pouvez les compléter ou les corriger.' },
      { t: 'Décision : la méthode retenue', x: 'Le **gel appât** est le choix de départ. La **vapeur sèche** convient aux surfaces en contact avec les repas. L’**insecticide professionnel**, appliqué par un technicien **Certibiocide**, répond aux foyers profonds ou étendus. La raison du choix figure sur le document, avec la durée probable du traitement et les précautions à suivre dans les jours suivants.' },
      { t: 'Classement : la preuve du résultat', x: 'Au contrôle prévu dans le devis, les captures sont comparées à celles du premier jour. Quand la courbe est retombée, on ferme les passages, on signe l’attestation et l’on ouvre la **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Melun (77000) : cinq dossiers types, du studio au restaurant',
    cas: [
      { t: 'Dossier type n° 1 : la tour et le tableau', x: 'Une habitante voit des blattes chaque nuit et pense être la seule. Un tableau circule : quatre logements du même côté répondent. Le gestionnaire reçoit un document unique au lieu de quatre appels. Le traitement est programmé sur la colonne, appartement vacant compris.' },
      { t: 'Dossier type n° 2 : le studio d’un stagiaire', x: 'Il est là pour quelques mois et hésite à se plaindre. Le propriétaire vit loin et doute. Trois photos à la règle et un piège daté mettent fin à la discussion : il donne son accord pour le traitement. Le studio est traité, la plaque chauffante descellée puis remise, et le double du compte rendu part par messagerie.' },
      { t: 'Dossier type n° 3 : le restaurant avant contrôle', x: 'Le cahier d’hygiène existe, la page « nuisibles » est vide depuis des mois. On inspecte la plonge, le dessous des tiroirs réfrigérés, la réserve sèche. Quatre insectes sont trouvés, le gel est posé, la page est remplie avec honnêteté : ce qui a été vu, fait et prévu.' },
      { t: 'Dossier type n° 4 : la colocation sans responsable', x: 'Quatre occupants, un seul évier, aucune décision. Le technicien réunit tout le monde cinq minutes : une étagère chacun, un sac-poubelle sorti chaque soir, zéro aérosol. Le gel est placé sous leurs yeux et le relevé confié à celui qui se couche le plus tard.' },
      { t: 'Dossier type n° 5 : le service d’accueil', x: 'Une blatte traverse le comptoir pendant les heures de réception. Les agents rangent les gobelets, l’administration bloque un créneau après la fermeture. Le foyer se trouve sous le meuble de la machine à café : gel dans le socle, deux pièges sous le comptoir, bac à capsules vidé chaque soir. Le public n’en saura rien, le registre interne, si.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Melun : quelle pièce envoyer, à qui, et qui règle à la fin ?',
    paras: [
      '**Première pièce, le courrier au bailleur.** L’article 6 de la loi du 6 juillet 1989 prévoit la remise d’un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites**. À Melun, 6 364 ménages occupent un logement HLM loué vide, et 7 155 autres un logement privé ou meublé : la démarche est la même. Un texte court, l’adresse complète, les dates, les photos, une demande de traitement. Envoyez-le de façon à garder une preuve de réception.',
      '**Deuxième pièce, l’avertissement au syndic ou au gestionnaire.** Hall, gaine, cave, local à déchets : ces lieux ne dépendent pas de vous. Leur désinsectisation peut être comptée parmi les **charges récupérables**, selon service-public.fr. Le propriétaire occupant prend en charge son propre appartement. **735 ménages** melunais sont logés gratuitement ; pour eux, la réponse se trouve dans la convention d’occupation ou auprès de la personne qui prête le logement.',
      '**Troisième pièce, si la réponse tarde.** L’**ADIL** examine votre situation sans frais et vous indique les recours. Le **conciliateur de justice** peut réunir les deux parties autour d’une solution amiable, qu’il n’impose pas. Continuez à payer votre loyer et laissez entrer le technicien mandaté : un dossier où chacun a rempli ses obligations se défend mieux ([qui paie, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Je suis locataire à Melun et j’ai des cafards : que dois-je écrire à mon propriétaire ?', a: 'Écrivez le lieu, la date de la première observation, les pièces touchées et le nombre approximatif d’insectes. Joignez deux ou trois photos nettes et demandez un traitement. Restez factuel, sans chercher un coupable. Conservez une copie et la preuve d’envoi dans le même dossier que votre bail.' },
    { q: 'Quel est le prix pour traiter des cafards dans un deux-pièces à Melun ?', a: 'Le tarif débute à **120 € TTC** pour un T1 ou un T2. Au-delà, ou pour un local professionnel, nous rédigeons un devis gratuit avec les surfaces et les contrôles prévus. Rien n’est ajouté sans votre accord écrit ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'J’habite une tour de Montaigu : mon traitement servira-t-il si les voisins ne font rien ?', a: 'Oui, il réduira les insectes chez vous, mais d’autres peuvent revenir par la gaine. C’est pourquoi nous notons les passages et vous remettons un relevé à transmettre au gestionnaire. L’appât placé près des tuyaux continue de travailler pendant que l’immeuble s’organise.' },
    { q: 'Combien de logements faut-il inspecter dans une barre de l’Almont ?', a: 'Au départ, ceux qui entourent le signalement : dessus, dessous, à côté. Si l’un d’eux est touché, on inspecte ses propres voisins, et ainsi de suite. La zone grandit avec les preuves, pas avec les rumeurs. Le gestionnaire connaît ainsi le périmètre avant de commander le traitement.' },
    { q: 'Les bords de Seine attirent-ils les cafards sur l’île Saint-Étienne ?', a: 'Nous n’avons aucune donnée qui l’indique. La blatte germanique vit à l’intérieur des bâtiments, pas sur les berges. L’orientale préfère les sous-sols et les canalisations, dans n’importe quelle ville. Vérifiez vos évacuations après une période sans usage ; c’est un contrôle plus utile que la distance au fleuve.' },
    { q: 'Un cafard a été vu dans un bureau près de la préfecture : faut-il fermer le service ?', a: 'Pas d’emblée. Un traitement au gel, posé en dehors des heures d’accueil, suffit dans bien des cas et permet de rouvrir ensuite. Si une pulvérisation est nécessaire, les lieux restent vides pendant la durée annoncée. Prévenez les agents par une note courte et rangez les denrées.' },
    { q: 'Je loge des étudiants à Melun, comment surveiller entre deux locations ?', a: 'Profitez du logement vide : trois pièges pendant quelques nuits, un regard sous la plaque et derrière le réfrigérateur, des photos datées. Joignez une fiche d’accueil avec le numéro à appeler dès le premier insecte. Un signalement précoce coûte moins cher qu’une colonie découverte en juin.' },
    { q: 'En colocation, qui doit appeler le technicien ?', a: 'N’importe lequel des occupants peut nous écrire, mais le bailleur doit être informé et donner son accord s’il finance. Désignez un interlocuteur unique pour les photos et le rendez-vous. Les autres préparent leur étagère et vident le meuble sous l’évier. Une consigne contradictoire suffit à gâcher un appât, d’où l’intérêt de décider ensemble.' },
    { q: 'Peut-on prouver depuis combien de temps les cafards sont là ?', a: 'Pas avec une date exacte. On peut toutefois distinguer un foyer jeune d’une occupation installée : quantité de déjections, mues accumulées, étuis vides, plusieurs refuges. Nous décrivons ces éléments dans le compte rendu. L’interprétation juridique, elle, revient à un conseiller ou à un juge.' },
    { q: 'Votre compte rendu a-t-il une valeur officielle ?', a: 'C’est un document professionnel, pas un acte officiel. Il atteste ce que le technicien a constaté et réalisé à une date donnée. Il aide à dialoguer avec un bailleur, un syndic ou un service de contrôle. Pour un litige avancé, un commissaire de justice peut établir un constat.' },
    { q: 'Un restaurant de Melun doit-il avoir un registre pour les nuisibles ?', a: 'Le règlement européen 852/2004 demande des procédures adéquates de lutte contre les organismes nuisibles. Un registre avec plan, dates et actions est la manière la plus simple de les démontrer. Nous le remplissons à chaque passage. Notre [guide pour les restaurants](/blog/restaurant-plan-lutte-nuisibles) en présente la composition.' },
    { q: 'Mon commerce du centre partage un mur avec un logement : comment procéder ?', a: 'Proposez au voisin de poser des pièges aux mêmes dates que vous, puis comparez les relevés. Si le mur commun est un passage, deux traitements rapprochés valent mieux qu’un seul répété. Chacun reçoit son propre document, ce qui préserve la confidentialité de l’activité comme celle de l’habitant.' },
    { q: 'Pourquoi vos techniciens demandent-ils de ne pas nettoyer avant la visite ?', a: 'Parce que les traces indiquent les refuges. Lavez le plan de travail, sortez les déchets, mais laissez les charnières et les angles des meubles en l’état. Après le constat et la pose du gel, nous vous dirons quelles zones frotter et lesquelles épargner.' },
    { q: 'Que faire si les cafards mangent le gel et reviennent ?', a: 'Signalez-le au lieu d’en racheter. Le point d’appât peut être épuisé, mal situé ou concurrencé par des miettes, et des œufs ont pu éclore depuis. Nous changeons l’emplacement ou la formule selon le relevé. L’article [gel anti-cafard : pourquoi il ne marche pas](/blog/gel-anti-cafard-ne-marche-pas) passe ces causes en revue.' },
    { q: 'Faut-il absolument être présent pendant l’intervention ?', a: 'Vous, ou une personne de confiance munie des clés. Il faut ouvrir, répondre à deux ou trois questions et signer le document. Un gardien peut accompagner le technicien dans les parties communes. Le reste du traitement ne demande pas votre surveillance : vous pouvez travailler dans une autre pièce pendant la pose du gel. Pour les pièces privées, nous préférons que l’occupant ait dit oui par écrit.' },
    { q: 'Les cafards peuvent-ils aggraver l’asthme de ma fille ?', a: 'Oui, les blattes laissent des allergènes qui peuvent aggraver un asthme, mieux vaut donc ne pas les laisser s’installer. Indiquez-nous sa situation avant le traitement : nous éviterons si possible la pulvérisation et préciserons le temps d’aération. Son médecin reste la bonne personne pour un avis de santé.' },
    { q: 'Traitez-vous une urgence cafards à Melun en soirée ?', a: 'Oui, tous les soirs de la semaine, week-end compris, au tarif habituel. Donnez-nous l’adresse, le nombre d’insectes vus et la raison de l’**urgence**. Nous vous répondons avec un créneau réel. En attendant, protégez les aliments et laissez les traces en place.' },
    { q: 'Allez-vous aussi à Dammarie-les-Lys et au Mée-sur-Seine ?', a: 'Oui. [Dammarie-les-Lys](/cafards/dammarie-les-lys) touche Melun et dispose de sa page. Pour Le Mée-sur-Seine, Vaux-le-Pénil, La Rochette, Rubelles ou Maincy, contactez-nous directement. Un peu plus au nord, voyez [Savigny-le-Temple](/cafards/savigny-le-temple), et pour tout le département [cafards en Seine-et-Marne](/cafards/seine-et-marne).' },
    { q: 'Comment savoir que le problème est vraiment terminé ?', a: 'Par une série de pièges vides, relevés à des dates différentes, et par l’absence de traces fraîches. Un seul soir calme ne suffit pas. Comme une oothèque germanique met une trentaine de jours à éclore, prolongez la surveillance au-delà de ce délai avant de ranger les pièges.' },
    { q: 'Combien de temps dois-je conserver les documents ?', a: 'Au minimum pendant l’année de garantie, et aussi longtemps que vous occupez le logement si vous le louez. Une version numérique avec les photos d’origine est pratique : elle garde la date de prise de vue et se transmet en quelques secondes. Au départ, ces pièces montreront ce qui a été signalé, traité et réglé.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_MELUN,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Melun (77000) : les sept pièces d’un dossier qui avance',
      points: [
        '**La photo** : insecte vu de dessus, avec une règle ou une pièce de monnaie.',
        '**La date** : jour, heure et pièce de chaque observation.',
        '**Le relevé** : trois pièges numérotés, posés le même soir.',
        '**Le courrier** : au bailleur ou au syndic, avec preuve de réception.',
        '**Le devis** : gratuit, dès 120 € TTC pour un T1 ou un T2 ([tarifs](/tarifs/cafards)).',
        '**L’attestation** : pièces traitées, méthode, produits, date.',
        '**La garantie** : un an, et un seul numéro, le 07 68 07 72 19.',
      ],
    },
    barometre: 'L’Insee fournit les chiffres sur les locataires, les appartements et les emménagements. Aucun ne mesure la présence de cafards, et nous n’avons pas trouvé de recensement public pour Melun. Les mécanismes qui favorisent une colonie en immeuble sont expliqués dans [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions).',
    interventionNote: 'Un dossier parle mieux avec des images. Les photos de chantier qui suivent ont été prises par nos équipes pendant de vraies interventions en région parisienne. La présentation générale de nos techniques se trouve sur la page [désinsectisation des cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Cinq méthodes contre les cafards à Melun, et le motif qui justifie chacune',
      intro: 'Nous ne choisissons pas un produit par habitude. Chaque ligne du compte rendu répond à une question : pourquoi ici, pourquoi maintenant, pourquoi pas autre chose ?',
      items: [
        { t: 'Le gel appât, motif : refuge localisé', x: 'Il atteint des insectes que l’on ne voit pas, parce qu’ils viennent à lui. L’UC IPM le place devant la pulvérisation pour l’efficacité. Condition à respecter : aucun aérosol ni détergent à proximité.' },
        { t: 'La vapeur sèche, motif : surface alimentaire', x: 'Plonge, tiroir à couverts vidé, dessous de table : la chaleur tue ce qu’elle touche et ne dépose pas d’insecticide. Son action s’arrête avec le jet, elle accompagne donc une autre méthode. Nous ne l’employons pas sur un bois fragile ni près d’une prise.' },
        { t: 'La pulvérisation ciblée, motif : foyer étendu', x: 'Plusieurs pièces touchées, sous-sol occupé, présence en plein jour : le technicien applique un insecticide réservé aux professionnels sur des lignes précises. Le délai avant retour est écrit et affiché sur la porte.' },
        { t: 'Le piège numéroté, motif : doute', x: 'Il ne remplace pas un traitement, il l’oriente. Un numéro, une date, un emplacement, et la discussion entre voisins quitte le terrain des impressions.' },
        { t: 'Le rebouchage, motif : récidive', x: 'Un pourtour de tuyau ouvert, un bas de cloison décollé, une trappe qui bâille. On referme en dernier, puis on photographie. Dans une partie commune, la réparation est proposée au gestionnaire.' },
      ],
    },
    pourquoi: {
      titre: 'Six engagements écrits de votre société anti-cafards à Melun',
      items: [
        { t: 'Un vocabulaire que chacun comprend', x: 'Le même document sert à la locataire, au gardien et au gestionnaire. Pas besoin de traducteur.' },
        { t: 'Des constats sans parti pris', x: 'Nous écrivons ce qui est visible. Nous ne prenons pas position dans un désaccord entre un bailleur et son locataire.' },
        { t: 'Un devis qui tient en une page', x: 'Pièces, méthode, contrôle éventuel, total. Vous le lisez en une minute et vous le signez si vous le voulez.' },
        { t: 'La discrétion entre voisins', x: 'Un tableau d’étage circule sans noms, avec l’accord des occupants. Personne n’est montré du doigt dans l’ascenseur.' },
        { t: 'Une habilitation vérifiable', x: 'Le **Certibiocide** est nominatif. Demandez à le voir, le technicien n’en prendra pas ombrage.' },
        { t: 'Un suivi pendant douze mois', x: 'La garantie est rattachée au dossier : inutile de tout raconter de nouveau si vous nous rappelez.' },
      ],
    },
    attente: {
      titre: 'Cafards à Melun, avant l’arrivée du technicien : constituer la preuve, éviter la bévue',
      faire: [
        'Numéroter **trois pièges** et écrire la date au dos.',
        'Photographier les **grains sombres** dans les charnières.',
        'Demander aux **voisins de colonne** s’ils ont vu la même chose.',
        'Rassembler le **bail**, les courriers et les réponses reçues.',
        'Prévoir l’accès aux **trappes** et au local technique.',
      ],
      eviter: [
        'Coller une **affiche avec un nom** dans le hall.',
        'Jeter les **insectes capturés** avant de les avoir photographiés.',
        'Mélanger **trois produits** achetés en magasin.',
        'Refuser l’accès au **prestataire du bailleur** sans explication.',
        'Repousser le **signalement** par peur d’être jugé.',
      ],
      note: 'Vous vous demandez à quelle vitesse la situation peut évoluer ? Consultez [le cycle de vie du cafard](/blog/cycle-de-vie-cafard), de l’étui à l’adulte.',
    },
    tarifsIntro: 'Le trois-pièces est le format le plus répandu à Melun : **6 900** résidences principales, soit 35,0 %. Notre prix de départ concerne les T1 et les T2 ; au-dessus, un devis gratuit précise l’étendue du traitement, pièce par pièce. Si le bailleur ou le syndic paie, nous l’établissons à son nom, avec l’adresse du logement et votre contact pour le rendez-vous.',
    garantie: {
      titre: 'Garantie d’un an contre les cafards à Melun : rouvrir le dossier, simplement',
      paras: [
        'Un insecte réapparaît dans une pièce traitée avant la fin des **douze mois** ? Envoyez la photo et rappelez l’adresse. Nous retrouvons le relevé initial, comparons les emplacements et fixons un nouveau passage. Vous n’avez pas à démontrer quoi que ce soit : la date de l’attestation fait foi.',
        'Dans un immeuble, une réapparition peut venir d’un logement non traité. Nous le disons alors clairement, plan à l’appui, et rédigeons une observation destinée au gestionnaire, en indiquant les étages où un contrôle serait utile. La garantie reste valable pour votre appartement, et ce document donne une raison concrète d’élargir l’action.',
      ],
    },
    pros: {
      titre: 'Restaurateurs, administrations, hôtel, foyers de Melun : un registre anti-cafards prêt à être montré',
      intro: 'Dans une ville-préfecture, les documents se demandent et se présentent. Un registre à jour rassure un inspecteur, un usager ou une famille bien davantage qu’une promesse.',
      items: [
        { t: 'Restaurants et commerces alimentaires', x: 'Plan des pièges, relevé signé, actions correctives : trois feuilles qui aident à démontrer les procédures demandées par le règlement (CE) 852/2004. La date du dernier traitement y figure en tête.' },
        { t: 'Bureaux et services recevant du public', x: 'Intervention après la fermeture, note pour les agents, contrôle des distributeurs et des salles de réunion où l’on déjeune.' },
        { t: 'Hôtel et hébergement collectif', x: 'Pour les **75 chambres** d’hôtel recensées par l’Insee comme pour une auberge, un registre par étage et un modèle de réponse au client.' },
        { t: 'Foyers et Ehpad', x: 'Horaires choisis avec l’encadrement, points d’appât inaccessibles aux résidents, compte rendu remis à la direction.' },
      ],
    },
    prevention: {
      titre: 'Clore le dossier cafards à Melun pour de bon : cinq habitudes à archiver chez soi',
      items: [
        { t: 'Une page par logement', x: 'Dates de travaux, appareils achetés, signalements. Elle se transmet au suivant avec les clés, et la mémoire ne part plus en camion.' },
        { t: 'Un piège permanent', x: 'Sous l’évier, changé quand la colle s’empoussière. Vide, il rassure ; occupé, il date le début du problème et permet de nous alerter avant que la cuisine entière ne soit touchée.' },
        { t: 'Une étagère fermée', x: 'Les aliments secs rejoignent des boîtes. En cuisine partagée, chacun la sienne, avec son prénom dessus.' },
        { t: 'Une poubelle qui sort', x: 'Avant la nuit, sac noué. Dans une tour, regardez l’état du local à déchets et signalez une porte qui ne ferme plus.' },
        { t: 'Une réparation demandée par écrit', x: 'Joint, siphon, trou autour d’un tuyau : un message daté laisse une trace, ce qu’un mot échangé dans l’escalier ne fait pas.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Melun (77000) : le dossier prioritaire et ses trois cases à cocher',
      paras: [
        'Case une : des insectes en nombre, en pleine lumière. Case deux : un bébé, une personne malade ou très âgée dans le logement. Case trois : une cuisine professionnelle qui sert demain. Une seule case suffit pour parler d’**urgence** au **07 68 07 72 19**, tous les jours de la semaine.',
        'L’**exterminateur** qui vient réduit d’abord la présence visible, met la zone des repas au propre et pose l’appât. Les formalités attendent : le compte rendu est rédigé une fois le calme revenu. Vous pourrez le transmettre ensuite au bailleur, avec les photos prises avant et après le traitement.',
      ],
    },
    mairieNote: 'Melun abrite la préfecture, la mairie et le département, mais aucun de ces guichets ne traite une cuisine privée. Écrivez au **bailleur** ou au **syndic** en premier. Quand un immeuble se dégrade et que rien ne bouge, la mairie peut vous orienter vers le service chargé de l’habitat indigne : votre dossier daté sera alors votre meilleur appui.',
  },
}

export default fiche
