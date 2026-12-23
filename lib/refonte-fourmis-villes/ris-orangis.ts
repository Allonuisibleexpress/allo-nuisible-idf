// Fourmis à Ris-Orangis (91130), refonte du 23/12/2026. Fil de la page : la vie continue pendant le traitement (enfants, animaux, ménage,
// invités, vacances), c’est-à-dire comment vivre avec l’appât sans le gêner. La page souris de la ville suit un autre fil (les étages).
// Faits sur la ville : geo.api (91521 : 31 189 habitants, 8,36 km²), Insee RP 2023 (12 465 logements, 9 109 appartements, 3 294 maisons,
// 7 519 habitants de moins de 15 ans, 3 852 couples avec enfants, 3 731 ménages d’une personne, 3 406 HLM, 1 hôtel de 52 chambres) et
// article Wikipédia du dossier derat-blocs (Ris dans la vallée et Orangis sur le plateau, réunis en 1793, lac des Docks, quartiers, climat).
// Limitrophe avec page fourmis : Évry-Courcouronnes seulement. Page /fourmis/essonne absente.
// Écartés : lieu exact du jardin enneigé et de l’église (non précisés), nom des établissements de soins et de l’usine, marché public de 2024.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('91521', 'Ris-Orangis')
const INSEE_RIS = { label: 'Insee, dossier complet, Ris-Orangis (91521) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91521' }
const WIKI_VILLE = wiki('Ris-Orangis', 'réunion de Ris et d’Orangis en 1793, Seine et lac des Docks, quartiers, grands ensembles du Plateau et du Moulin à Vent, Grand Bourg, zones d’activités, climat, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Le petit dernier rampe, le chien inspecte tout, la machine tourne et il reste un gâteau d’anniversaire à préparer. On ne met pas une maison en pause pour des fourmis. À Ris-Orangis, nous posons l’appât là où la famille ne passe pas, puis nous vous expliquons comment vivre à côté : quoi laver, quoi laisser, quoi ranger jusqu’à la disparition de la colonie.',
  societe: {
    titre: 'Société de désinsectisation à Ris-Orangis (91130) : traiter les fourmis sans arrêter la maison',
    paras: [
      'Un traitement réussi se remarque à peine. Le café coule le matin, les devoirs se font sur la table, et derrière une plinthe des ouvrières emportent un gel vers leur nid. Notre **société de désinsectisation** travaille pour obtenir ce calme. Elle ne vous demande ni de vider les placards ni de dormir ailleurs. Elle vous demande de connaître quelques règles simples, valables le temps que l’appât atteigne la reine.',
      'Ces règles s’adaptent à la façon dont on habite ici. Ris-Orangis compte **31 189 habitants** et **12 465 logements** : **9 109 appartements** et **3 294 maisons** (Insee, 2023). Un appartement du Moulin à Vent, sans porte sur l’herbe, ne se vit pas comme un pavillon de Grand Bourg ouvert sur son terrain. Dans le premier, on cherche un coin que personne ne touche. Dans le second, on surveille aussi la porte que les enfants laissent ouverte.',
      'Nos techniciens, titulaires du **Certibiocide**, arrivent de Saint-Maurice chaque jour de la semaine, y compris le soir et le week-end, quand tout le monde est là pour raconter ce qu’il a vu. Si les démangeaisons vous inquiètent plus que les miettes, vérifiez d’abord la piste des [punaises de lit à Ris-Orangis](/punaises-de-lit/ris-orangis) ou celle des [puces à Ris-Orangis](/puces/ris-orangis). Une fourmi dans un couloir n’explique pas des boutons au réveil.',
    ],
  },
  chiffres: [
    { valeur: '7 519', texte: 'habitants de Ris-Orangis ont moins de quinze ans, soit 24,1 % de la population (Insee, 2023). C’est la première raison de choisir un appât caché dans une fente plutôt qu’un produit répandu sur le sol.', source: INSEE_RIS },
    { valeur: '3 731', texte: 'ménages rissois se composent d’une seule personne (Insee, 2023). Quand on vit seul et que l’on part travailler, personne ne surveille la file : une note sur le réfrigérateur et deux photos par semaine y suffisent.', source: INSEE_RIS },
    { valeur: '5 à 10 jours', texte: 'c’est le temps qu’il faut compter avec un appât pour voir nettement moins de fourmis, selon l’université de Californie. Une grosse semaine de vie quotidienne, donc, à organiser autour de quelques gouttes.', source: UC_IPM_FOURMIS },
    { valeur: 'Environ 20 ans', texte: 'de vie pour une reine de fourmi noire des jardins, avec un record de 28 ans et 8 mois en laboratoire. À l’échelle d’une famille, elle peut voir un enfant entrer à la crèche puis passer son permis.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Ris-Orangis : cinq façons d’habiter, cinq façons de cohabiter avec un traitement',
    intro: 'Ris se trouvait dans la vallée, Orangis sur le plateau. Les deux communes ont été réunies en **1793** (Wikipédia), et l’on y mène encore des vies assez différentes selon que l’on ouvre sa fenêtre sur la Seine, un parking ou un cerisier. Les cinq secteurs qui suivent ne sont pas classés par risque. Ils montrent seulement ce que nous adaptons.',
    zones: [
      {
        nom: 'Le centre et l’église Notre-Dame : des journées minutées',
        texte: 'On dépose les enfants, on file au train, on rentre avec du pain. Dans un logement où l’on ne fait que passer en semaine, une file peut s’installer sans témoin entre huit heures et dix-huit heures. Nous conseillons alors un geste du soir, toujours le même : un coup d’œil à la plinthe derrière la poubelle et au bas de la fenêtre. Le rendez-vous se prend au moment où quelqu’un peut nous montrer l’endroit exact, soirée ou samedi compris.',
        photo: photoVille('ris-orangis', 'nd-parvis.jpg', 'L’église Notre-Dame de Ris-Orangis vue de trois quarts, sa nef et son clocher pointu', 'L’**église Notre-Dame** donne l’heure à la ville : la meilleure pour nous recevoir est celle où vous êtes chez vous.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Ris-Orangis_IMG_5374.jpg'),
      },
      {
        nom: 'Les Docks de Ris et la Seine : retour de promenade',
        texte: 'Une passerelle de bois suit la rive, et le **lac des Docks**, ancienne réserve d’eau contre l’incendie, a été aménagé en **2013** (Wikipédia). On y marche, on y goûte, on rentre avec un sac où traîne un reste de brioche. Quelques fourmis arrivées dans un panier ne fondent pas une colonie dans votre entrée. Videz le sac, secouez le plaid sur l’herbe et oubliez-les. Notre avis devient utile si une file régulière s’installe ensuite, au même endroit, plusieurs jours de suite.',
        photo: photoVille('ris-orangis', 'seine-amont.jpg', 'Une promenade en bois sur pilotis le long de la Seine à Ris-Orangis', 'La **promenade de bois au bord de la Seine** : au retour, un sac vidé dehors évite d’héberger des voyageuses.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fleuve_Seine_-_Ris-Orangis_%28FR91%29_-_2023-10-21_-_3.jpg'),
      },
      {
        nom: 'Grand Bourg et les pavillons : le jardin fait partie de la maison',
        texte: 'L’abri, la terrasse, le vélo posé contre le mur : dans un quartier de maisons, on entre et on sort vingt fois par jour. Il serait absurde de vous demander de tout garder fermé. Nous cherchons plutôt le passage que les fourmis utilisent vraiment, qui peut se trouver à deux mètres de la porte. Un abri de bois mérite un contrôle à part : si le plancher touche une terre humide, une fourmi charpentière peut y creuser, et cela se surveille à l’occasion d’un rangement.',
        photo: photoVille('ris-orangis', 'escalier-neige.jpg', 'Un escalier de jardin enneigé et un abri de bois à Ris-Orangis', 'Un **jardin de Ris-Orangis sous la neige** : la saison calme est le bon moment pour vérifier le plancher de l’abri.', 'Romu91', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Neige_9-12-2010_-_panoramio.jpg'),
      },
      {
        nom: 'Orangis, l’Aunette et le Plateau : la cour, le palier, les voisins',
        texte: 'Autour de l’ancien domaine d’Orangis, sa cour de ferme et son pigeonnier rond rappellent une époque où bêtes, gens et provisions vivaient côte à côte. Au Plateau, grand ensemble bâti sur la même hauteur, la cohabitation est verticale. Un appât posé dans une cuisine travaille moins bien si l’appartement d’à côté vaporise un aérosol sur la même file. Parlez-en sur le palier avant notre visite : deux phrases échangées avec le voisin valent parfois un second passage.',
        photo: photoVille('ris-orangis', 'lot-dependances.jpg', 'Cour d’anciennes dépendances à Ris-Orangis, avec un pigeonnier rond en pierre, des massifs bordés de cailloux et des pots au pied d’une façade', 'La **cour des dépendances du château d’Orangis** : massifs, pots et pied de mur, un décor que l’on observe sans rien y présumer.', 'Thor19', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ris-Orangis_Ch%C3%A2teau_Lot_d%C3%A9pendances.jpg'),
      },
      {
        nom: 'Le parc de l’hôtel de ville : les fourmis ont aussi leur vie',
        texte: 'Une pelouse, des saules, une pièce d’eau. Si vous y croisez une fourmi, vous êtes l’invité et elle la résidente. Dans le sol d’un parc ou d’un square, ces insectes aèrent la terre et recyclent les débris, explique l’université du Kentucky. Un enfant qui les observe apprend plus qu’un enfant qui les écrase. Gardez la même distance chez vous : dehors, on regarde ; à l’intérieur, on traite, et seulement la colonie qui entre.',
        photo: photoVille('ris-orangis', 'parc-saule.jpg', 'Les saules pleureurs et l’obélisque blanc du parc de l’hôtel de ville de Ris-Orangis', 'Les **saules du parc de l’hôtel de ville** : dans l’herbe, une fourmi s’observe à genoux et ne se traite pas.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Ris-Orangis_IMG_5370.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle fourmi partage votre quotidien à Ris-Orangis ? Quatre colocataires possibles',
    intro: 'Toutes ne dérangent pas les mêmes moments de la journée ni les mêmes pièces. Repérez celle qui ressemble à votre visiteuse, puis envoyez-nous une image pour confirmation : l’appât et les consignes de vie en dépendent.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'C’est celle du petit-déjeuner. Brun noir, **3 à 5 mm**, elle arrive de la terrasse ou du balcon et se dirige vers ce qui a été oublié. Sa colonie rassemble **5 000 à 15 000** individus selon la saison, de quoi rendre vaine une chasse à la pantoufle. Pendant le traitement, vous continuez à déjeuner au même endroit ; seule la table change, essuyée tout de suite, tandis que la file au sol reste libre de circuler jusqu’à l’appât.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans une maison de Ris-Orangis, elle s’invite dès que la porte du jardin reste ouverte.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Une colocataire à l’année. Longue de **1,5 à 2,5 mm**, jaune pâle, elle vit dans les bâtiments chauffés : immeubles, résidences, hôpitaux. On la croise autour d’un lavabo, près d’un biberon qui sèche ou derrière une machine. Avec elle, les consignes concernent plusieurs foyers à la fois, car les murs communiquent. Un aérosol prêté par une voisine bien intentionnée peut compromettre des jours de travail : mettez-vous d’accord avant de commencer.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble chauffé de Ris-Orangis, elle ne prend pas de vacances d’hiver.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La plus voyante, avec **7 à 15 mm** pour l’ouvrière et près de **19 mm** pour la reine. Elle fait sursauter les invités, mais ce sont les bois humides ou abîmés qui l’intéressent. Vous pouvez vivre normalement dans la pièce. Évitez simplement de repeindre, de poncer ou de passer l’aspirateur sur la petite sciure avant que nous l’ayons vue : ce tas insignifiant indique l’endroit où elle creuse.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : au jardin comme sous une fenêtre, elle conduit vers un bois qui a pris l’eau.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Celle des jeux dehors. Brun foncé, elle niche sous les pelouses, les dalles et les pavés, là où l’on installe la pataugeoire et la balançoire. Déplacez la couverture d’un mètre et le conflit s’arrête. Nous ne proposons de traitement que si elle passe un seuil ou un joint pour entrer. Dans ce cas, l’appât se place au bord de l’ouverture, à l’abri des mains, et la pelouse n’est pas concernée.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sur une pelouse rissoise, il suffit de décaler le goûter, pas de traiter l’herbe.' },
      },
    ],
  },
  local: {
    titre: 'Une maison habitée n’est pas un laboratoire : quatre foyers de Ris-Orangis face aux fourmis',
    paras: [
      '**Ceux qui sont cinq à table.** Les couples avec enfants forment **3 852 ménages** à Ris-Orangis, un sur trois (Insee, 2023). Chez eux, il y a toujours une compote en cours. Nous ne donnons donc pas de consigne impossible à tenir. Un bac pour les goûters, une poubelle fermée, un sol balayé après le dîner : c’est assez pour que l’appât garde l’avantage. Le reste du temps, laissez vivre la cuisine.',
      '**Ceux qui sont seuls.** Presque un tiers des ménages ne compte qu’une personne (Insee, 2023). Le ménage y est vite fait, parfois trop bien : une lingette passée chaque soir sur la file empêche les ouvrières de retrouver le gel. Si vous êtes de cette école, choisissez une zone interdite à l’éponge, marquez-la d’un ruban adhésif et nettoyez tout le reste à votre guise.',
      '**Ceux qui ont un jardin et des habitudes.** Un printemps peu arrosé, un hiver froid : c’est le climat océanique altéré décrit pour la commune (Wikipédia). Aux premiers beaux jours, on ressort la table, on plante contre la façade, on laisse la baie ouverte. L’université de Californie recommande d’éloigner la végétation et le paillage des murs. Décaler le bac d’aromatiques de cinquante centimètres ne gâche aucun déjeuner et retire un pont.',
      '**Ceux qui travaillent sur place.** Zone du Bois de l’Épine, Orme Pomponne, Terres Saint-Lazare : à Ris-Orangis, on passe aussi ses journées dans des bureaux et des ateliers (Wikipédia). Le coin repas y ressemble à une cuisine que personne ne se sent chargé de nettoyer. Une feuille affichée près de l’évier, indiquant l’emplacement de l’appât et la date de la visite, évite qu’un collègue consciencieux ne fasse tout disparaître.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Ris-Orangis (91130) : ce que nous faisons, ce que vous continuez à faire',
    etapes: [
      { t: 'Avant : vous vivez, vous notez', x: 'Une photo de la fourmi et une phrase sur la maison suffisent : combien de personnes, quel âge pour les plus petits, quels animaux. Envoyez-les par WhatsApp ou appelez le **07 68 07 72 19**. Le tarif part de **120 € TTC pour un appartement**, avec un devis gratuit pour une maison ou un local. Tous les cas figurent sur notre page [prix du traitement des fourmis](/tarifs/fourmis).' },
      { t: 'Pendant : nous cherchons, vous restez', x: 'Le technicien nomme l’espèce, suit les ouvrières jusqu’à leur entrée et repère le nid quand il est accessible. Vous pouvez assister à tout. Il pose des questions qui semblent banales : où dort le chat, qui se lève la nuit, quel placard ne s’ouvre jamais. Les réponses dessinent les emplacements possibles.' },
      { t: 'Après la pose : une zone calme', x: 'Le **gel appât professionnel**, choisi selon l’espèce, est déposé en gouttes dans des fentes, sous un meuble fixe ou dans une boîte. Les ouvrières le rapportent à la reine, et l’élimination de la colonie commence. Autour, tout reprend. On cuisine, on se douche, on reçoit. On évite seulement de laver, de vaporiser ou de colmater le passage indiqué.' },
      { t: 'La suite : un contrôle, puis la fermeture', x: 'Les fourmis se font plus rares en général sous **48 h**. Un contrôle permet de décider d’un second passage si besoin, puis de fermer l’entrée autour du tuyau, du seuil ou de la fenêtre. Vous recevez une attestation pour votre bailleur ou votre syndic. La garantie est d’**un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Ris-Orangis (91130) : cinq cas types, cinq maisons qui ne s’arrêtent pas',
    cas: [
      { t: 'La maison où l’on marche à quatre pattes', x: 'Cas type : un enfant de dix mois explore le salon, bouche ouverte, et la file longe justement la plinthe. Rien ne se pose au sol accessible. Le technicien remonte la piste jusqu’à l’arrière du meuble bas et traite là. Le tapis d’éveil déménage pour quelques jours dans la pièce voisine, et la vie reprend au ras du parquet.' },
      { t: 'La maison où deux chats commandent', x: 'Les gamelles sont pleines en permanence, dans un angle, sur un journal. Les fourmis ont retenu l’adresse. On passe à deux repas servis puis retirés, on place la réserve de croquettes dans un bac fermé, et l’appât s’installe derrière la machine à laver, là où aucune patte ne se glisse. Les chats protestent un peu, la colonie davantage.' },
      { t: 'La maison où l’on reçoit samedi', x: 'Vingt invités, un buffet, une file sous la baie. Le calendrier de la reine ne suivra pas celui de la fête. L’appât se pose d’abord, et la soirée s’organise autour : table loin de l’entrée des fourmis, boissons sucrées dans un bac, passage protégé par une chaise. Dimanche, les ouvrières travaillent encore, et c’est voulu.' },
      { t: 'L’appartement vide en journée', x: 'La personne qui l’habite travaille avec des horaires décalés et ne voit les fourmis qu’en rentrant. Le rendez-vous se cale sur ce moment-là. Le technicien montre chaque emplacement, et un mot collé dans un placard aide à s’en souvenir. Une photo prise chaque fin de semaine dit si la file baisse, sans qu’il faille monter la garde.' },
      { t: 'La maison que l’on quitte pour deux semaines', x: 'Départ demain, valises dans le couloir, et voilà des ouvrières dans l’arrière-cuisine. Vaut-il mieux attendre ? Pas forcément. Une maison vide, aux placards rangés et à la poubelle sortie, laisse l’appât sans concurrence. Il faut seulement que les gouttes soient posées avant le départ et que la personne qui arrose les plantes soit prévenue.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Ris-Orangis : la facture se partage-t-elle comme les tâches ménagères ?',
    paras: [
      'Pas tout à fait. Près d’un ménage rissois sur deux est locataire (**49,0 %**), et **3 406** résidences principales sont des HLM loués vides (Insee, 2023). Dans tous les cas, la **loi du 6 juillet 1989** prévoit la remise d’un logement décent, et l’absence de nuisibles et de parasites fait partie des critères présentés par service-public.fr. Si les fourmis sortent d’une cloison, d’une gaine ou d’un bois pourri, prévenez le bailleur sans tarder, par écrit.',
      'Le quotidien, lui, reste votre domaine. Ranger, essuyer, sortir la poubelle : personne ne le fera à votre place, et un propriétaire peut demander si cela a été fait. Restez factuel. Notez la date de la première file, la pièce, ce que vous avez déjà essayé. L’ADIL donne gratuitement un avis sur la répartition des frais quand le dialogue se tend.',
      'Dans une copropriété ou une résidence, une colonie qui se promène entre le hall, les gaines et les paliers concerne le **syndic** ou le gestionnaire. Selon service-public.fr, la désinsectisation des parties communes peut entrer dans les charges récupérables. Propriétaire occupant, vous décidez seul, et vite. Pour les situations mêlées, gardez sous la main notre article [fourmis et autres nuisibles : bailleur, locataire ou copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Puis-je passer la serpillière pendant un traitement contre les fourmis ?', a: 'Oui, partout sauf sur le trajet que nous vous montrons. Les ouvrières ont besoin de retrouver l’appât, et un sol lavé à cet endroit les désoriente. Gardez une bande de quelques centimètres au pied du mur, frottez le reste comme d’habitude. Nous vous dirons quand cette bande peut repartir au seau.' },
    { q: 'Et l’aspirateur, le robot, le lave-vaisselle : faut-il les arrêter ?', a: 'Non, à une nuance près : le robot. Il ignore nos consignes et longe justement les plinthes. Fermez-lui la pièce ou programmez une zone interdite. L’aspirateur classique passe où il veut, sauf sur les gouttes et sur une éventuelle sciure. Le lave-vaisselle peut tourner, porte fermée entre deux chargements.' },
    { q: 'Mon enfant a touché une goutte de gel : que dois-je faire ?', a: 'Lavez-lui les mains à l’eau et au savon, puis regardez s’il en a porté à la bouche. Au moindre doute, appelez un centre antipoison, ou le 15 en cas de malaise, avec le nom du produit employé (demandez-le-nous dès la pose). Prévenez-nous ensuite, afin que l’emplacement soit changé. Le but est évidemment qu’il ne puisse pas l’atteindre.' },
    { q: 'Combien coûte un traitement des fourmis à Ris-Orangis ?', a: 'Pour un appartement, à partir de **120 € TTC**. Une maison, un local professionnel ou un hôtel reçoit un devis gratuit, préparé selon l’espèce, la surface et la facilité d’accès au nid. Vous connaissez le montant avant de fixer la visite. Les repères sont réunis sur la page [tarifs fourmis](/tarifs/fourmis).' },
    { q: 'Nous habitons le Moulin à Vent, à cinq dans un quatre-pièces : où cacher un appât ?', a: 'Dans les endroits que l’on n’ouvre jamais : derrière un socle de cuisine, sous une baignoire, à l’arrière d’un meuble fixé au mur. Même un logement très occupé en possède trois ou quatre. Le technicien fait le tour avec vous et retient ceux qui se trouvent sur la route des fourmis.' },
    { q: 'Au Plateau, ma voisine utilise une bombe : cela gêne-t-il mon traitement ?', a: 'Oui, si vos deux logements partagent la même colonie. L’aérosol tue des ouvrières qui auraient transporté l’appât, sans atteindre le nid. Proposez-lui d’attendre la fin de votre traitement, ou de nous recevoir le même jour. Le gestionnaire peut aussi coordonner plusieurs appartements quand le problème s’étend.' },
    { q: 'Notre pavillon de Grand Bourg reste ouvert tout l’été : le traitement servira-t-il à quelque chose ?', a: 'Oui, car il vise une colonie et non chaque fourmi qui passe la porte. Une ouvrière égarée dans l’entrée n’a pas d’importance. La file organisée, elle, suit un accès précis que nous cherchons. Continuez à aérer ; surveillez seulement la fente ou le joint que nous aurons repéré.' },
    { q: 'Le lac des Docks de Ris ou la Seine expliquent-ils mes fourmis ?', a: 'Non, pas à eux seuls. Un plan d’eau ne pousse pas une file vers votre sucrier. Près de la rive comme ailleurs, regardez le terreau, les dalles, les fentes et les aliments ouverts. Un bois resté humide compte davantage : il peut intéresser une fourmi charpentière, à deux pas du fleuve ou tout en haut de la ville.' },
    { q: 'Je loge dans une résidence des Hameaux de la Roche : dois-je prévenir quelqu’un avant votre venue ?', a: 'Votre bailleur si vous êtes locataire, surtout si vous comptez lui demander de prendre en charge les frais. Le syndic si les fourmis circulent dans une partie commune. Pour un appartement dont vous êtes propriétaire, aucun accord n’est nécessaire tant que nous restons chez vous.' },
    { q: 'Ai-je le droit de cuisiner dans la pièce traitée le soir même ?', a: 'Oui, le plan de travail n’est pas traité. Les gouttes se trouvent dans des recoins, à l’écart des aliments et de la vaisselle. Essuyez vos surfaces après usage et refermez les paquets. Si une ouvrière traverse la planche à découper, déposez-la dehors et rincez la planche, sans courir après les autres.' },
    { q: 'J’ai des plantes d’intérieur partout : faut-il s’en séparer ?', a: 'Non, mais soulevez-les. Un pot qui a passé l’été dehors peut avoir ramené des locataires dans son terreau. Si des fourmis sortent au moment de l’arrosage, isolez-le sur un balcon ou au jardin et montrez-nous une photo. Les autres pots restent à leur place, un peu écartés du mur.' },
    { q: 'Nous partons en vacances : traiter avant ou après ?', a: 'Avant, si la file est déjà là et que l’on peut encore nous montrer son trajet. Rangez les aliments, videz la poubelle et laissez les emplacements d’appât tranquilles. Si vous découvrez les fourmis la main sur la poignée de la valise, prenez deux photos et appelez-nous au retour : elles auront peut-être déjà changé de route.' },
    { q: 'Mes beaux-parents arrivent demain et la file est dans la chambre d’amis : une urgence ?', a: 'Une contrariété plus qu’une urgence, sauf si le lit est envahi ou si des fourmis ailées sortent du mur. Écartez le lit de la cloison, retirez toute nourriture et envoyez une image. Nous sommes joignables tous les jours au **07 68 07 72 19** et vous dirons quel créneau reste ouvert.' },
    { q: 'Je travaille de nuit et je dors le jour : à quel moment pouvez-vous passer ?', a: 'En soirée ou le week-end, comme en semaine : nous intervenons 7 jours sur 7. Précisez vos heures de sommeil dans votre premier message. La visite demande que quelqu’un nous ouvre et nous montre la file ; le traitement lui-même est silencieux et ne vous obligera pas à changer de rythme ensuite.' },
    { q: 'Que dire à un enfant qui a peur des fourmis ?', a: 'Qu’elles cherchent à manger pour leur famille et ne s’intéressent pas à lui. Montrez-lui une fourmi au jardin, avec une loupe si vous en avez une. Puis confiez-lui une mission : fermer la boîte à gâteaux. Pour nourrir les questions suivantes, notre article sur [la vie d’une colonie](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) se lit à deux.' },
    { q: 'La file a disparu : quand reprend-on les vieilles habitudes ?', a: 'Pour le ménage, dès notre accord. Pour le sucre ouvert sur le comptoir, si possible jamais. La baisse se voit en général sous **48 h**, mais la fin complète d’une colonie peut prendre plusieurs semaines. Retirer l’appât ou relaver la zone trop tôt laisse une chance à la reine.' },
    { q: 'Des fourmis dans une chambre d’hôtel ou de foyer : comment intervenez-vous ?', a: 'Discrètement, chambre libre ou résident prévenu, avec des boîtes d’appât fermées, posées hors de vue. Nous vérifions les chambres voisines, l’office et les gaines quand le bâtiment en possède. La direction reçoit une attestation, et le véhicule peut être banalisé si vous le demandez.' },
    { q: 'Un collègue a jeté les boîtes d’appât du bureau en rangeant : faut-il tout recommencer ?', a: 'Pas nécessairement. Dites-nous depuis combien de temps elles étaient en place et si la file a repris. Nous décidons alors d’une nouvelle pose ou d’une simple surveillance. Une étiquette sur la boîte et un mot à l’équipe évitent la répétition : la propreté des uns ne doit pas défaire le travail des autres.' },
    { q: 'Faut-il fermer le trou par lequel elles entrent dès ce soir ?', a: 'Attendez. Une entrée bouchée trop vite peut priver l’appât de ses porteuses, ou les faire sortir ailleurs. Repérez l’endroit, collez un bout de ruban à côté et n’y touchez plus. L’université du Kentucky recommande bien de calfeutrer seuils, fenêtres et passages de tuyaux ; nous le faisons une fois le calme revenu.' },
    { q: 'Vous déplacez-vous dans les communes autour de Ris-Orangis ?', a: 'Oui. Au sud, la ville touche Évry-Courcouronnes, qui a sa page : [traitement des fourmis à Évry-Courcouronnes](/fourmis/evry-courcouronnes). Draveil et Soisy-sur-Seine se trouvent de l’autre côté du fleuve, Grigny, Fleury-Mérogis et Bondoufle sur les autres limites. Pour la méthode en détail, consultez la page [service fourmis](/services/fourmis).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_RIS, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Ris-Orangis (91130) : le règlement intérieur en 7 lignes',
      points: [
        '**On reste chez soi** : la cuisine, la salle de bains et les chambres servent pendant toute la durée du traitement.',
        '**On garde une bande intacte** : la file mène l’appât à la reine, l’éponge attendra.',
        '**On connaît le prix avant** : dès 120 € TTC en appartement, devis gratuit pour une maison ou un local ([tarifs fourmis](/tarifs/fourmis)).',
        '**On parle des enfants et des animaux** : leur présence décide des emplacements.',
        '**On oublie la bombe** : elle vide le carrelage, pas le nid.',
        '**On regarde à deux jours, puis à deux semaines** : la file baisse en général sous 48 h, la colonie demande plus longtemps.',
        '**On est couvert un an** sur les zones traitées, avec une équipe joignable 7j/7.',
      ],
    },
    barometre: 'Nous citons l’Insee pour les logements et les familles, des universités pour l’action des appâts, une encyclopédie pour la taille et la longévité des fourmis. Aucun de ces chiffres ne dit combien de foyers rissois sont touchés. Les photos des espèces se comparent à loisir sur la page [fourmis d’Île-de-France](/fourmis).',
    interventionNote: 'Un insecte brun file sous le réfrigérateur quand vous allumez ? Ce n’est pas le comportement d’une file de fourmis : voyez [cafards à Ris-Orangis](/cafards/ris-orangis). Pour tout autre visiteur, notre [outil d’identification](/identifier-nuisible) vous oriente.',
    methodes: {
      titre: 'Traitement anti-fourmis à Ris-Orangis : cinq gestes qui respectent votre intérieur',
      intro: 'Chaque technique a un effet sur la fourmi et un effet sur vos journées. Nous pesons les deux avant de choisir.',
      items: [
        { t: 'Le gel en gouttes', x: 'Pour la fourmi : une nourriture à rapporter au nid. Pour vous : quelques points invisibles et une zone à ne pas laver. C’est le cœur du traitement dans un logement occupé.' },
        { t: 'La boîte fermée', x: 'Même principe, avec une coque autour. Nous la préférons quand un enfant fouille, quand un animal lèche ou dans un lieu ouvert au public.' },
        { t: 'Le traitement du nid', x: 'S’il est accessible, dehors ou dans une boiserie, il est traité directement par un technicien Certibiocide. Nous vous indiquons alors quelle partie du jardin ou de la pièce laisser tranquille, et jusqu’à quand.' },
        { t: 'Le colmatage', x: 'Un joint autour d’un tuyau, un bas de porte refait. L’opération se fait à la fin et ne vous privera pas de votre cuisine.' },
        { t: 'Ce que nous écartons', x: 'Les fumigènes automatiques remplissent la pièce de produit et, d’après l’université du Kentucky, ne parviennent pas aux insectes cachés. Le dérangement serait pour vous, pas pour elles.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Ris-Orangis : une société de désinsectisation qui s’adapte à votre foyer, pas l’inverse',
      items: [
        { t: 'Des questions sur la vie avant le produit', x: 'Âge des enfants, animaux, horaires, allergies signalées : l’intervention se construit autour de ces réponses.' },
        { t: 'Des consignes que l’on peut tenir', x: 'Trois ou quatre règles, expliquées de vive voix, valent mieux qu’une page d’interdictions.' },
        { t: 'Des emplacements montrés un à un', x: 'Vous savez où se trouve chaque goutte ou chaque boîte. Personne ne tombe dessus par hasard.' },
        { t: 'Un technicien certifié', x: 'Le Certibiocide encadre l’emploi des produits professionnels ; toute notre équipe le possède.' },
        { t: 'Une venue sans bruit', x: 'Le véhicule est banalisé sur demande. Dans l’escalier, vous dites ce que vous voulez.' },
        { t: 'Un papier utile', x: 'L’attestation mentionne la prestation réalisée et se transmet au syndic ou au bailleur qui la demande.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Ris-Orangis : tenir la maison jusqu’au rendez-vous',
      faire: [
        'Mettez **biscuits et céréales** dans une boîte qui ferme.',
        'Servez la **gamelle** à heure fixe, puis retirez-la.',
        'Déplacez le **tapis de jeu** loin de la plinthe concernée.',
        'Marquez d’un **ruban adhésif** l’endroit où la file disparaît.',
        'Prévenez **toute la famille**, y compris celle qui range à votre place.',
      ],
      eviter: [
        'Laver la file à **grande eau** la veille de notre venue.',
        'Laisser un **robot aspirateur** longer le mur.',
        'Installer des **pièges du commerce** à côté du futur appât.',
        'Boucher l’entrée avec du **dentifrice ou du mastic**.',
        'Allumer un **fumigène** puis rentrer avec les enfants.',
      ],
      note: 'Des ailes sur un rebord de fenêtre ou une nuée au jardin ? Rien ne presse forcément : notre article sur les [fourmis volantes à la maison](/blog/fourmis-volantes-maison) aide à faire la différence.',
    },
    tarifsIntro: 'Une maison de Ris-Orangis se chiffre sur devis gratuit. Indiquez le nombre d’occupants, les animaux, l’accès au jardin et l’endroit de la file : ces précisions changent la pose, donc le temps à prévoir, plus sûrement que la surface seule.',
    garantie: {
      titre: 'Un an de garantie contre les fourmis à Ris-Orangis : la vie reprend, la couverture reste',
      paras: [
        'Pendant **un an**, si l’espèce traitée se montre à nouveau dans une **zone traitée**, vous nous prévenez et nous reprenons l’intervention à cet endroit. Pas besoin d’avoir mené une existence de moine. Une miette sous la table ne fait pas tomber la garantie ; un insecticide vaporisé sur l’appât, en revanche, empêche le traitement de jouer son rôle.',
        'La couverture ne s’étend pas à une pièce jamais inspectée ni à une autre espèce arrivée depuis. Dans ce cas, nous regardons la nouvelle situation et vous proposons une solution adaptée. Gardez l’attestation avec les papiers du logement : la date et les zones y sont notées, et la mémoire familiale n’est pas un document officiel.',
      ],
    },
    pros: {
      titre: 'Foyers, hôtel, bureaux et commerces de Ris-Orangis : le service continue, les fourmis non',
      intro: 'Un lieu de travail ou d’accueil ne ferme pas plus facilement qu’une maison. Nous traitons entre deux services.',
      items: [
        { t: 'Hôtellerie', x: 'L’Insee recense un hôtel à Ris-Orangis, avec 52 chambres. Dans ce type d’établissement, une chambre libre se traite pendant que les autres vivent, et l’office fait partie du contrôle.' },
        { t: 'Restaurants et commerces alimentaires', x: 'Passage après le service, appâts protégés, attestation : trois éléments utiles face aux exigences du règlement (CE) 852/2004 sur la lutte contre les nuisibles.' },
        { t: 'Ehpad et foyers', x: 'Une personne âgée range parfois un biscuit dans sa table de nuit. Avec l’équipe du lieu, nous choisissons des emplacements hors de portée et des consignes simples à suivre.' },
        { t: 'Bureaux et ateliers', x: 'Le coin café concentre les miettes, et personne n’en a la charge. Une affichette datée et des boîtes repérées suffisent à protéger l’intervention.' },
      ],
    },
    prevention: {
      titre: 'Vivre sans fourmis à Ris-Orangis : cinq habitudes qui ne gâchent pas la vie',
      items: [
        { t: 'Le tour de table', x: 'Un coup d’éponge après le dernier repas, sous la chaise du plus jeune aussi. Le reste de la journée, détendez-vous.' },
        { t: 'Le sac vidé dans l’entrée', x: 'Goûter oublié, bouteille de jus, emballage collant : ce qui rentre du square ressort directement à la poubelle.' },
        { t: 'Le bac d’aromatiques décalé', x: 'Du thym oui, mais pas contre le mur de la cuisine. Une bande dégagée prive les ouvrières d’un raccourci.' },
        { t: 'La fuite réparée', x: 'Une goutte sous l’évier ou un appui de fenêtre gonflé peut abîmer le bois. Réparer tôt retire à la charpentière une raison de s’installer.' },
        { t: 'Le joint du printemps', x: 'Quand les meubles de jardin sortent, regardez le seuil. Une fente fine se reprend avant l’apéritif.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Ris-Orangis (91130) : quand la vie de la maison est vraiment bloquée',
      paras: [
        'Il y a **urgence** quand on ne peut plus se servir d’un lieu : un berceau parcouru, un lit envahi, une cuisine professionnelle à l’arrêt, des ailées qui jaillissent d’un mur dans une pièce à vivre. Éloignez les enfants et les aliments, fermez la porte et laissez les insectes sur place. Une photo prise depuis le seuil nous suffit pour commencer.',
        'Composez le **07 68 07 72 19** ou écrivez sur WhatsApp, un soir de semaine comme un dimanche. Notre **exterminateur** vous donne les premiers gestes, le créneau possible et le prix avant de se déplacer. Dans tous les autres cas, respirez : une file dans l’entrée supporte d’attendre un rendez-vous normal.',
      ],
    },
    mairieNote: 'Les fourmis d’un square, d’une école ou d’un trottoir de Ris-Orangis se signalent à la mairie. Celles d’un hall ou d’une gaine relèvent du syndic ou du bailleur. Celles de votre logement se règlent avec le propriétaire, par écrit, si vous êtes locataire.',
  },
}

export default fiche
