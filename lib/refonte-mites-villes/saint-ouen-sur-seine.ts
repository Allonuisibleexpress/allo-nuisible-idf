// Mites à Saint-Ouen-sur-Seine (25/12/2026). Mites alimentaires ET mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-ouen-sur-seine.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93070', 'Saint-Ouen-sur-Seine')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Des clés qui changent de main, des cartons empilés, un placard que l’on ouvre pour la première fois : c’est là que les mites se font remarquer. À Saint-Ouen-sur-Seine, nous contrôlons la cuisine et la penderie avant l’arrivée, pendant l’installation ou au moment de rendre le logement.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Ouen-sur-Seine (93400) : les mites au moment du déménagement',
    paras: [
      'Déménager, c’est vider des placards que l’on n’avait pas regardés depuis des années. On y découvre un paquet de lentilles plein de fils, ou un manteau troué au fond d’une housse. C’est aussi entrer dans une cuisine qui a servi à d’autres. La **mite alimentaire** voyage avec les provisions, la **mite des vêtements** avec les lainages et les tapis. Notre **société de désinsectisation** intervient à ces moments charnières, quand un logement vide ou des affaires encore en cartons rendent le traitement plus simple.',
      'La commune compte **53 615 habitants** sur **4,30 km²** (Insee). En 2020, d’après Wikipédia, **93 %** des logements étaient des appartements, **10,4 %** étaient vacants et un peu plus d’un habitant sur cinq possédait le sien. Entre location, logement social et résidences neuves des **Docks**, l’état des lieux est une étape connue. Autant l’utiliser pour regarder les angles de placard.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice** et travaillent aussi le soir et le week-end, sans majoration : pratique quand le camion est réservé un samedi. Profitez de la visite pour signaler ce que les cartons auraient pu apporter d’autre. Pour des traces sur un sommier, lisez [punaises de lit à Saint-Ouen](/punaises-de-lit/saint-ouen-sur-seine) ; pour des crottes derrière l’évier, [dératisation à Saint-Ouen](/deratisation/saint-ouen-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '53 615', texte: 'habitants à Saint-Ouen-sur-Seine, soit 12 461 par km² : des logements qui se libèrent, se relouent et changent de placards.', source: GEO },
    { valeur: '10,4 %', texte: 'des logements de la commune étaient vacants en 2020 : une cuisine sans occupant peut garder les cocons du précédent.', source: wiki('Saint-Ouen-sur-Seine', 'habitat et logement, 2020') },
    { valeur: '2 à 14 jours', texte: 'pour que les œufs de mite alimentaire éclosent : un paquet emballé avec soin peut arriver habité.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'au moins au congélateur, entre −18 et −20 °C, pour un lainage suspect que l’on refuse de déménager avec ses larves.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Arriver, partir, relouer : les mites dans les quartiers de Saint-Ouen-sur-Seine',
    intro: 'Sept quartiers administratifs, des immeubles anciens aux résidences livrées récemment. Selon l’adresse que vous quittez ou celle qui vous attend, voici les points à regarder avant de poser les cartons.',
    zones: [
      {
        nom: 'Les Docks : premier emménagement dans le neuf',
        texte: 'Un **écoquartier** construit sur d’anciennes usines, autour d’un grand parc et de ses bassins. Dans un appartement qui n’a jamais été habité, les placards n’ont pas de passé. Si des mites y apparaissent, le plus logique est de chercher dans ce qui vient d’entrer : farines, croquettes, bouquet d’épis séchés, tapis, couvertures. Ouvrez les cartons de cuisine un par un, versez les produits secs en bocaux, et vous saurez vite si l’un d’eux a fait le voyage avec des larves.',
        photo: photoVille('saint-ouen-sur-seine', 'docks.jpg', 'Bassins du grand parc des Docks et résidences récentes à l’arrière-plan', 'Le **grand parc des Docks** : dans un logement neuf, les mites arrivent avec les cartons plutôt qu’avec les murs.', 'Lektz', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_des_Docks_de_Saint-Ouen.jpg'),
      },
      {
        nom: 'Garibaldi et le centre-ville : reprendre un appartement ancien',
        texte: 'Autour de l’avenue **Gabriel-Péri** et de la mairie se succèdent commerces, immeubles de caractère et façades Art déco. Ici, un logement a pu voir passer plusieurs occupants. Avant d’accepter les clés, passez la main sous les tablettes et regardez les perçages, les charnières, la jonction du mur et du plafond : la larve de **mite alimentaire** quitte sa nourriture pour y tisser son cocon. Un placard peut donc sembler propre, vide, et libérer des papillons quelques semaines après votre arrivée.',
        photo: photoVille('saint-ouen-sur-seine', 'hotel-de-ville.jpg', 'Place dallée plantée d’arbres et façade jaune de l’hôtel de ville de Saint-Ouen-sur-Seine', 'L’**hôtel de ville** : dans les immeubles anciens du centre, inspectez les placards pendant l’état des lieux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Saint-Ouen-sur-Seine_(FR93)_-_2026-05-22_-_1.jpg'),
      },
      {
        nom: 'Le Vieux Saint-Ouen : changer d’appartement dans la même résidence',
        texte: 'Largement bombardé pendant la guerre, le quartier a été reconstruit dans les années **1960 et 1970**, avec des logements HLM, près du château et de l’ancienne église. Passer d’un étage à l’autre ne laisse pas les mites derrière soi si la commode de lainages suit sans contrôle. Une cave se vide aussi à cette occasion : le vieux **tapis** qui s’y trouvait est à inspecter en bas, pas dans la nouvelle chambre.',
        photo: photoVille('saint-ouen-sur-seine', 'vieux-saint-ouen.jpg', 'Façade claire, porte rouge et clocher pointu de l’église du Vieux-Saint-Ouen', 'L’église du **Vieux Saint-Ouen** : avant de changer de logement, la cave et ses vieux lainages méritent un contrôle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Ouen_Vieux_St_Ouen_Seine_1.jpg'),
      },
      {
        nom: 'Rosiers-Les Puces et Debain : maisons, logements et réserves',
        texte: 'Ces deux secteurs gardent des maisons et de petits immeubles, au contact des allées marchandes et de l’avenue Michelet. Quitter une maison demande de vider un grenier, un appentis, parfois un ancien atelier. Un **nid d’oiseau abandonné** ou un chapeau de feutre oublié peut y nourrir la mite des vêtements. Pour un commerce, un transfert de réserve pose la même question : le stock textile doit être contrôlé avant le transport, dans le local de départ.',
        photo: photoVille('saint-ouen-sur-seine', 'puces-stands.jpg', 'Grille ouverte sur une allée marchande des Puces, entre des immeubles récents', 'Une **allée des Puces** : avant de transférer une réserve, on contrôle lainages et tapis au point de départ.', 'Rc1959', 'CC0', 'https://commons.wikimedia.org/wiki/File:Quelques_vues_du_March%C3%A9_aux_Puces_de_Saint-Ouen_(48191).jpg'),
      },
      {
        nom: 'Pasteur-Zola : entre deux locataires',
        texte: 'Ancien secteur industriel réaménagé autour de la gare dans les années 1990 et 2000, le quartier conserve des immeubles ouvriers et des maisons. Pour un propriétaire, les jours où le logement est vide sont les meilleurs pour un traitement : étagères accessibles, aucune denrée à protéger, plinthes dégagées. Nous examinons la cuisine, l’intérieur des placards et les revêtements de laine s’il y en a, puis nous remettons une **attestation** à joindre au dossier de location.',
        photo: photoVille('saint-ouen-sur-seine', 'parc-francois-mitterrand.jpg', 'Allée dallée, stèle et grands arbres du parc François-Mitterrand', 'Le **parc François-Mitterrand**, dans le quartier Pasteur-Zola : un logement vide entre deux locations se traite plus facilement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Fran%C3%A7ois_Mitterrand_-_Saint-Ouen-sur-Seine_(FR93)_-_2026-03-14_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'En vidant les placards, sur quelle mite êtes-vous tombé ?',
    intro: 'Un déménagement met au jour des traces que le quotidien cachait. Avant de scotcher le carton, comparez votre trouvaille à ces quatre photos.',
    items: [
      {
        nom: 'Elle s’envole quand vous ouvrez le placard à épicerie',
        texte: 'Deux tons bien séparés, **gris clair** du côté du corps puis **cuivre** au bout : c’est la pyrale des fruits secs, autrement dit la **mite alimentaire**. Suspendez l’emballage de la cuisine. Chaque produit sec doit être ouvert avant de rejoindre un carton, car une femelle a pu laisser **entre 100 et 300 œufs** dans l’un d’eux.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : si elle vole pendant que vous videz la cuisine, vérifiez chaque paquet avant de l’emballer.' },
      },
      {
        nom: 'Vous la ramassez au fond d’une étagère vide',
        texte: 'Dans un logement que l’on visite, une mite sèche sur une tablette est une information, pas une simple poussière. Elle atteste qu’une infestation a existé. Reste à savoir si elle continue : cherchez des **cocons** dans les perçages, une larve blanc sale ou rosée, un reste de denrée glissé derrière un tiroir. Prenez une photo avant de signer.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** dans un placard vide : à photographier pendant l’état des lieux.' },
      },
      {
        nom: 'Elle s’échappe de la pile de couvertures',
        texte: 'De **7 à 10 mm**, dorée de la tête aux ailes, elle cherche l’ombre du placard. La mite des vêtements adulte ne mange rien, mais sa présence dans une pile de laine laisse craindre 40 à 50 œufs par femelle. La pile entière reste à part, dans un sac fermé. Elle ne monte pas dans le camion avec le reste du linge.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, petite et dorée : isolez la pile de lainages avant de la transporter.' },
      },
      {
        nom: 'Vous dépliez un manteau et il est percé',
        texte: 'Trous de taille inégale, zones râpées, **crottes** ton sur ton, tubes de soie : la larve a travaillé pendant que le vêtement dormait. Vérifiez tout ce qui partageait la même housse. Des dépouilles poilues, sans soie, feraient plutôt soupçonner un [anthrène](/blog/anthrenes-origine-traitement), qui se déménage tout aussi bien dans un lainage.',
        photo: { ...PH_DEGATS, legende: 'Un tissu rongé par des **larves de mites**, découvert au moment de faire les cartons.' },
      },
    ],
  },
  local: {
    titre: 'Avant, pendant, après le camion : comment les mites changent d’adresse à Saint-Ouen',
    paras: [
      '**Avant.** Le placard que l’on vide est le meilleur poste d’observation. Paquets entamés, thé oublié, légumineuses, cacao : la **mite alimentaire** accepte une longue liste de produits secs. Commencez par la cuisine deux ou trois semaines avant la date, consommez ce qui est sain, écartez ce qui contient des fils. Côté penderie, lavez ou faites nettoyer les lainages que vous emportez. Vous ferez voyager moins de choses, et surtout rien de vivant.',
      '**Pendant.** Un carton mélangé est un carton suspect. Si les épices partagent leur boîte avec un plaid de laine, on ne sait plus d’où vient l’insecte à l’arrivée. Séparez l’alimentaire du textile, écrivez le contenu sur chaque boîte, réservez un sac étanche aux pièces douteuses. Les cartons stockés en attente dans une cave ou un box restent immobiles et sombres : la mite des vêtements s’accommode très bien de ce genre de pause.',
      '**Après.** Trois semaines passent, la vie reprend, et des papillons tournent dans la cuisine. Deux pistes : un aliment apporté, ou des cocons laissés par les occupants précédents. Le lieu exact aide à trancher. Des cocons sous une étagère où vous n’avez posé que des assiettes accusent le logement ; une toile dans votre propre semoule accuse le carton. Notez les dates, car elles comptent aussi face au propriétaire.',
      '**Et les cartons jamais ouverts ?** Ils finissent au fond d’un placard, parfois jusqu’au déménagement suivant. Écharpe, bonnet de feutre, peluche garnie de laine : une larve y dispose de plusieurs mois, puisque le cycle va d’**un mois à deux ans**. Si vos trous apparaissent longtemps après l’installation, dites-nous combien de boîtes attendent encore. Nous les ouvrirons avec vous avant le traitement de la pièce.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Saint-Ouen-sur-Seine (93400) : caler l’intervention sur votre déménagement',
    etapes: [
      { t: 'Vous donnez deux dates et une photo', x: 'La remise des clés, le passage du camion et l’image de l’insecte nous permettent de choisir le bon moment. Le tarif débute à **120 € TTC** pour une pièce ; un logement complet ou un local d’activité fait l’objet d’un devis gratuit ([nos prix contre les mites](/tarifs/mites)).' },
      { t: 'Nous inspectons, vide ou meublé', x: 'Logement vide : tablettes, perçages, plafonds, plinthes, dessous des meubles fixes. Logement occupé : les provisions, les tapis et les penderies s’ajoutent à la liste, ainsi que les cartons en attente et l’annexe.' },
      { t: 'Nous traitons avant le rangement', x: 'Les fentes sont aspirées, les supports résistants reçoivent la **vapeur sèche**, les lainages délicats passent au **froid**. Un **insecticide** professionnel peut compléter dans les interstices, jamais sur les denrées, les habits ou les matelas.' },
      { t: 'Nous laissons un écrit et un témoin', x: 'L’attestation précise les pièces concernées, utile pour un bailleur ou un départ. Des **pièges à phéromones** surveillent la suite, et la **garantie d’un an** vous suit dans le logement traité, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Ouen-sur-Seine (93400) : cinq déménagements imaginés',
    cas: [
      { t: 'L’arrivée dans un appartement déjà occupé par les papillons', x: 'Imaginons un deux-pièces de Garibaldi, clés remises le matin. Des papillons sortent du meuble haut. L’occupante garde ses cartons fermés, photographie, prévient l’agence par écrit. Nous traitons la cuisine vide, puis elle range en bocaux.' },
      { t: 'Le départ avec une penderie infestée', x: 'Dans cette situation type, on découvre des trous la semaine du déménagement. Les pièces de laine sont mises en sacs étanches, triées entre nettoyage à sec, lavage chaud et froid. Le tapis est traité sur place, et le nouveau logement reste indemne.' },
      { t: 'Le garde-meuble entre deux adresses', x: 'Une famille stockerait tapis et couvertures le temps des travaux. À la sortie, un contrôle s’impose avant la livraison : envers des tapis, coutures, plis. Une pièce atteinte est isolée et reçoit son traitement à part, les autres rejoignent la maison après vérification.' },
      { t: 'La remise en location d’un studio', x: 'Le bailleur trouve des fils de soie dans un placard. Le studio est vide, c’est l’occasion d’aspirer chaque perçage, de passer la vapeur sur les tablettes et de traiter les fentes. Il transmet notre attestation au locataire suivant.' },
      { t: 'Le transfert de la réserve d’une épicerie', x: 'Changer de local avec un lot infesté reviendrait à contaminer le nouveau. Avec le commerçant, nous ouvrons les sacs avant le transport, isolons ceux qui portent une toile, contrôlons les rayonnages et traitons les fentes des deux locaux si c’est nécessaire.' },
    ],
  },
  quiPaie: {
    titre: 'État des lieux et mites à Saint-Ouen-sur-Seine : qui paie, l’entrant, le sortant ou le propriétaire ?',
    paras: [
      'Tout dépend de la date d’apparition, et un changement d’occupant permet justement de l’établir. Présentes **dès l’entrée**, les mites relèvent du propriétaire : il doit remettre un logement décent et sans infestation de nuisibles ni de parasites (loi du 6 juillet 1989, article 6). Le site service-public.fr mentionne la même exigence.',
      'Arrivées **avec vos affaires** ou plusieurs mois plus tard dans vos placards, elles restent en principe à votre charge. Faites donc inscrire tout cocon, toute mite morte et toute toile sur l’état des lieux. Si vous les découvrez quelques jours après, envoyez une lettre datée avec des photos. Au départ, une cuisine rendue traitée, attestation à l’appui, évite une discussion.',
      'Un local à vélos encombré de tapis, une gaine ou des combles communs concernent le **syndic** ou le bailleur social. Traiter les insectes dans ces parties communes fait partie des dépenses récupérables sur les locataires. Pour préparer vos courriers, lisez [qui paie contre les nuisibles, en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’emménage à Saint-Ouen-sur-Seine : que vérifier contre les mites pendant l’état des lieux ?', a: 'Le dessous des tablettes, les perçages, les charnières, l’angle du plafond de la cuisine et le fond des penderies. Notez toute trace de soie, cocon ou insecte mort. Cinq photos prises ce jour-là valent mieux qu’un long échange trois mois plus tard.' },
    { q: 'Quel tarif pour traiter un logement vide à Saint-Ouen ?', a: 'Comptez **dès 120 € TTC** pour une pièce, vide ou meublée. Pour l’ensemble du logement, envoyez la surface et quelques photos : le devis est gratuit ([détail des tarifs](/tarifs/mites)).' },
    { q: 'Des mites dans un appartement neuf des Docks, comment est-ce possible ?', a: 'Elles y arrivent dans un aliment, un tapis ou un vêtement. Un bâtiment récent n’a pas de cocons anciens à offrir, ce qui facilite l’enquête : passez en revue ce que vous avez apporté ou acheté depuis la remise des clés.' },
    { q: 'Je quitte un logement HLM du Vieux Saint-Ouen : dois-je signaler des mites ?', a: 'Oui, c’est plus simple pour tout le monde. Prévenez votre bailleur, traitez ce qui relève de vos placards et gardez l’attestation. Contrôlez aussi la cave avant de la rendre, car un tapis oublié peut entretenir l’infestation.' },
    { q: 'Mon futur appartement donne sur une allée des Puces : ai-je plus de risques de mites ?', a: 'La proximité d’un marché ne suffit pas à infester un logement. Ce qui compte, c’est ce que vous y faites entrer et l’état des placards à votre arrivée. Une inspection avant installation répond mieux qu’une supposition sur le voisinage.' },
    { q: 'Je stocke mes cartons dans une cave près de la mairie pendant les travaux : quelles précautions ?', a: 'N’y laissez ni nourriture, ni graines, ni croquettes. Lavez les lainages avant de les emballer, fermez-les dans un sac étanche et étiquetez-les. À la reprise, ouvrez-les un par un avant de les remonter.' },
    { q: 'Pouvez-vous intervenir à Pasteur-Zola entre deux locations ?', a: 'Oui, un traitement peut se faire sept jours sur sept, sans majoration. Donnez-nous la date de sortie et celle d’entrée, ainsi que le moyen de récupérer les clés. Après un insecticide, un délai de retour doit être respecté ; nous en tenons compte dans le rendez-vous.' },
    { q: 'Une maison du quartier Debain avec un ancien atelier : que contrôler avant de vendre ?', a: 'Les combles, l’appentis, les tapis roulés et tout textile de laine abandonné. Un nid d’oiseau vide fait aussi partie des sources possibles. Nous pouvons traiter la maison une fois débarrassée et vous remettre une attestation.' },
    { q: 'Puis-je emporter mes farines et mes pâtes dans le nouveau logement ?', a: 'Oui, si elles sont saines. Ouvrez-les à la lumière : pas de fil, pas de grumeau, pas de larve. Transvasez-les en bocaux avant le trajet. Tout paquet douteux part à la poubelle dans un sac noué, pas dans le camion.' },
    { q: 'Les mites peuvent-elles rester dans un placard que j’ai lessivé ?', a: 'Oui, sous forme de cocons ou de larves dans les trous et les fentes. L’éponge glisse dessus. L’embout fin de l’aspirateur est plus utile, et un **traitement** professionnel complète quand les papillons reviennent.' },
    { q: 'Un vêtement en coton peut-il transporter des mites ?', a: 'Les larves se nourrissent de matières animales : laine, soie, plume, fourrure, feutre, cuir. Un coton propre ne les intéresse pas pour lui-même. S’il était plié contre un lainage atteint, contrôlez-le tout de même et lavez-le.' },
    { q: 'Combien de temps un appartement vide peut-il garder des mites ?', a: 'Longtemps : jusqu’à 300 jours pour le cycle de la mite alimentaire, jusqu’à deux ans pour celui de la mite des vêtements, selon les conditions. L’absence d’occupant ne remplace donc pas une inspection.' },
    { q: 'Le lavage à chaud suffit-il pour les vêtements que j’emporte ?', a: 'Il traite ceux qui le supportent, et le sèche-linge aussi. Pour une laine fine, une soie ou une fourrure, passez au nettoyage à sec ou au froid prolongé. Suivez l’étiquette, puis emballez les pièces propres loin des autres.' },
    { q: 'Traitez-vous un canapé ou un fauteuil avant le passage des déménageurs ?', a: 'Oui, si le garnissage ou le tissu contient une matière animale et montre des signes. L’aspiration des plis et la vapeur sèche se font sur place, quand le revêtement le permet. Prévoyez du temps pour un séchage complet.' },
    { q: 'Que valent les pièges à phéromones dans un logement que l’on vient d’occuper ?', a: 'Ils signalent des mâles, donc une activité en cours, sans désigner le foyer ni l’éliminer. Nous nous en servons pour suivre l’effet du traitement pendant les semaines qui suivent l’installation.' },
    { q: 'Les mites sont-elles dangereuses pour un bébé qui arrive dans le nouveau logement ?', a: 'Elles ne piquent pas et on ne leur attribue pas de maladie. Des allergies sont possibles avec la mite des vêtements. Prévenez-nous de sa présence, nous adapterons la méthode et le délai de retour ; pour un symptôme, consultez un médecin.' },
    { q: 'Est-ce une bonne idée de mettre des boules antimites dans les cartons ?', a: 'Non. Celles au paradichlorobenzène sont interdites comme biocide dans l’Union européenne depuis 2008, et aucun parfum ne remplace un lainage propre. Lavez, séchez, fermez, étiquetez : votre linge arrivera en meilleur état.' },
    { q: 'Votre garantie fonctionne-t-elle si je change encore d’adresse ?', a: 'Elle porte sur le logement traité, pendant un an. Si vous partez, parlez-nous de vos lainages et de vos provisions avant l’emballage : nous vous indiquerons ce qui peut suivre et ce qui mérite d’abord un traitement.' },
    { q: 'Intervenez-vous si je déménage de Saint-Ouen vers une commune voisine ?', a: 'Oui, au départ comme à l’arrivée : [Asnières-sur-Seine](/mites/asnieres-sur-seine), [Clichy](/mites/clichy), [L’Île-Saint-Denis](/mites/l-ile-saint-denis), [Saint-Denis](/mites/saint-denis), [Paris 17e](/mites/paris-17) et [Paris 18e](/mites/paris-18). Voir aussi notre [service mites](/services/mites) en Île-de-France.' },
    { q: 'Quand vous appeler pour ne pas retarder mon déménagement ?', a: 'Dès la première trace. Avec deux ou trois semaines d’avance, on peut même recourir au froid pour un lainage. Si le camion est demain, appelez quand même le **07 68 07 72 19** : nous vous dirons ce qu’il faut laisser à part.' },
  ],
  faqComplete: true,
  sources: [GEO, wiki('Saint-Ouen-sur-Seine', 'quartiers, morphologie urbaine, Docks, Puces'), UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Saint-Ouen-sur-Seine (93400) : la check-list en sept points',
      points: [
        '**À la visite** : regarder sous les étagères et dans l’angle du plafond.',
        '**À l’état des lieux** : faire noter cocons, toiles et mites mortes.',
        '**Avant les cartons** : ouvrir les produits secs, laver les lainages.',
        '**Logement vide** : le bon moment pour un traitement des fentes.',
        '**Prix** : dès 120 € TTC pour une pièce, devis gratuit sur photo ([tarifs](/tarifs/mites)).',
        '**Urgence** : 7j/7, même tarif le soir et le week-end.',
        '**Après l’installation** : pièges de surveillance et garantie d’un an.',
      ],
    },
    barometre: 'Les données sur la ville et sur les mites proviennent des références listées en bas de page. Si votre problème se limite à la cuisine, commencez par notre article [mites alimentaires : d’où viennent-elles ?](/blog/mites-alimentaires-cuisine)',
    interventionNote: 'Un insecte inconnu dans votre nouveau logement ? Avant de tout déballer, comparez-le avec les photos de la page [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Logement vide, meublé ou en cartons : quel traitement anti-mites choisir ?',
      intro: 'La même méthode ne rend pas les mêmes services selon l’état du logement. Voici comment nous raisonnons à chaque étape d’un déménagement.',
      items: [
        { t: 'Vide : aspiration intégrale', x: 'Aucun obstacle, chaque perçage est accessible. Nous aspirons tablettes, plinthes, placards et plafonds, y compris derrière la cuisinière si elle est partie.' },
        { t: 'Vide ou meublé : vapeur sèche', x: 'Elle passe sur les tablettes, les joints et les moquettes qui l’acceptent. Il n’en reste rien une fois la surface sèche, et la pièce peut ensuite être rangée.' },
        { t: 'Vide de préférence : insecticide ciblé', x: 'Appliqué dans les fentes avant l’arrivée des meubles, il est plus précis. Le technicien Certibiocide fixe le délai à respecter avant d’entreposer quoi que ce soit.' },
        { t: 'En cartons : froid pour les textiles', x: 'Un pull, un foulard, une petite couverture se traitent au congélateur, en sac étanche, deux semaines ou plus, pendant que le reste s’installe.' },
        { t: 'Installé : pièges de contrôle', x: 'Posés dans la cuisine ou près de la penderie, ils vérifient qu’aucun adulte ne reprend le vol. Ils complètent le traitement, ils n’en sont pas un.' },
      ],
    },
    pourquoi: {
      titre: 'Mites et changement de logement : ce que notre société de désinsectisation vous apporte à Saint-Ouen',
      items: [
        { t: 'Un rendez-vous qui suit vos dates', x: 'Soir, samedi, dimanche : nous cherchons un créneau entre l’état des lieux et le camion.' },
        { t: 'Une preuve à joindre au dossier', x: 'L’attestation indique l’espèce, les pièces et la date du traitement. Elle parle aussi bien à un bailleur qu’à un acquéreur.' },
        { t: 'Un devis sans visite préalable', x: 'Des photos suffisent en général. À partir de 120 € TTC pour une cuisine ou une penderie.' },
        { t: 'Un œil sur les annexes', x: 'Cave, box, appentis : ce que l’on vide en dernier est aussi ce que l’on contrôle le moins.' },
        { t: 'Une arrivée discrète', x: 'Vous rencontrez vos voisins pour la première fois ? Demandez un véhicule banalisé.' },
        { t: 'Des méthodes combinées', x: 'Vapeur, froid, aspiration ou produit ciblé, dans l’ordre que permet votre calendrier.' },
      ],
    },
    attente: {
      titre: 'Des mites en plein déménagement à Saint-Ouen : que faire avant l’inspection ?',
      faire: [
        'Garder les **cartons de cuisine** fermés tant que les placards n’ont pas été vus.',
        'Écrire **« laine »** ou **« épicerie »** sur les boîtes concernées.',
        'Envoyer un **courrier** au bailleur si les mites étaient là à l’entrée.',
        'Mettre les textiles troués dans un **sac étanche** séparé.',
        'Prévoir l’accès aux **annexes** et aux placards fixes.',
      ],
      eviter: [
        'Remplir les étagères **le premier soir** sans les avoir regardées.',
        'Abandonner un tapis atteint dans les **parties communes**.',
        'Repeindre un placard sur des **cocons** encore en place.',
        'Vider une **bombe insecticide** dans un logement encombré de cartons.',
        'Mélanger **croquettes et couvertures** dans une même boîte.',
      ],
      note: 'Vous hésitez entre les deux espèces au milieu des cartons ? Notre guide [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les compare point par point.',
    },
    tarifsIntro: 'Pour un traitement contre les mites à Saint-Ouen-sur-Seine, le prix tient compte de la surface, de l’espèce et de l’état du logement, vide ou meublé. Il est établi avant l’intervention.',
    garantie: {
      titre: 'Installé depuis peu à Saint-Ouen et une mite réapparaît : que prévoit la garantie ?',
      paras: [
        'Regardez d’abord où elle se trouve. Un papillon seul, près d’un placard déjà traité, peut provenir d’un cocon resté à l’abri. Laissez les pièges et surveillez les bocaux pendant quelques semaines.',
        'Si une toile se forme dans un aliment ou si un nouveau trou apparaît, contactez-nous avec une photo. Pendant **un an**, nous recherchons ce qui a échappé au premier contrôle, cartons oubliés compris, et nous repassons si besoin. L’entretien reste de votre ressort : denrées closes, lainages lavés avant rangement.',
      ],
    },
    pros: {
      titre: 'Bailleurs, agences, commerces de Saint-Ouen-sur-Seine : éviter que les mites suivent les clés',
      intro: 'Une relocation, une ouverture de boutique, un changement de réserve : chaque transfert est une occasion de contrôler. Nous travaillons sur devis pour les [professionnels](/professionnels), avec attestation.',
      items: [
        { t: 'Agences et bailleurs', x: 'Contrôle du logement après la sortie, traitement anti-mites des placards si des traces sont trouvées, document remis avant l’entrée suivante.' },
        { t: 'Restaurants et épiceries', x: 'À la reprise d’un local, nous inspectons rayonnages et réserve avant la première livraison. Le règlement (CE) n° 852/2004 fait de la lutte contre les nuisibles une obligation d’hygiène.' },
        { t: 'Marchands de tapis et de textiles', x: 'Avant un transport, nous examinons l’envers, les franges et les plis. Une pièce atteinte est isolée, puis soignée par la chaleur ou le froid selon sa fibre.' },
        { t: 'Meublés et hôtels', x: 'Entre deux séjours, contrôle des couvertures, des rideaux de laine et du coin cuisine, puis traitement à la vapeur sèche si nécessaire.' },
      ],
    },
    prevention: {
      titre: 'Bien s’installer à Saint-Ouen, sans les mites : cinq habitudes à prendre dès les premiers jours',
      items: [
        { t: 'Des bocaux avant les courses', x: 'Achetez-les en même temps que les étagères. Chaque produit sec y passe dès le premier plein.' },
        { t: 'Une penderie aspirée à vide', x: 'Cinq faces, les rails, la plinthe du bas. Ensuite seulement, les vêtements propres.' },
        { t: 'Une date limite pour les cartons', x: 'Fixez-vous une échéance : ce qui n’est pas ouvert à ce moment-là est inspecté, pas reporté.' },
        { t: 'Un tapis posé des deux côtés', x: 'Aspirez l’envers avant de le dérouler, puis soulevez les bords de temps à autre, surtout sous les meubles.' },
        { t: 'Une cave tenue à l’œil', x: 'Ni nourriture ni laine sale en bas. Un coup d’œil à chaque visite suffit à repérer un problème tôt.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Saint-Ouen-sur-Seine (93400) : les clés demain, des papillons aujourd’hui',
      paras: [
        'Un camion réservé, un locataire qui arrive, une ouverture de commerce : le calendrier ne laisse pas toujours de marge. Signalez-nous l’**urgence** et vos horaires, nous répondons 7 jours sur 7 sans changer le tarif.',
        'Le **07 68 07 72 19** et WhatsApp vous mettent en relation avec un **exterminateur de mites**. Il vous aide à décider ce qui part, ce qui attend et quand traiter à Saint-Ouen-sur-Seine.',
      ],
    },
    mairieNote: 'Pour des mites découvertes en entrant dans un logement de Saint-Ouen-sur-Seine, écrivez d’abord au **bailleur** ou à l’**agence**, pas à la **mairie**. Le service communal d’hygiène peut être sollicité si le logement est insalubre.',
  },
}

export default fiche
