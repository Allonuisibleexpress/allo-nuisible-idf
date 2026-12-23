// Cafards à Saint-Germain-en-Laye (78100, Fourqueux 78112) : page écrite le 23/12/2026 pour la ville.
// Fil conducteur : les logements qui changent de mains (emménagement, location, meublé) et le relief, du plateau au vallon.
// Faits : geo.api.gouv.fr (78551), Insee RP 2023 et hébergements, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/saint-germain-en-laye.txt).
// Écartés par prudence : station d’épuration, hôtels particuliers (non sourcés), âge du bâti de Fourqueux, déplacement du marché.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('78551', 'Saint-Germain-en-Laye')
const INSEE = { label: 'Insee, dossier complet, Saint-Germain-en-Laye (78551) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78551' }
const WIKI_SGL = wiki('Saint-Germain-en-Laye', 'plateau, ru de Buzot, noyau historique, cités isolées, Fourqueux')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un camion se gare près du Marché-Neuf, des cartons montent, et avec eux, qui sait, un passager que personne n’a invité. À Saint-Germain-en-Laye, ville de départs et d’arrivées, un cafard se découvre parfois au moment de poser ses valises. Nous intervenons avant l’installation, pendant le bail ou à la veille de rendre les clés.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Germain-en-Laye (78100) : agir au bon moment du bail',
    paras: [
      'Sur les **20 642 ménages** saint-germanois, **7 642** occupent leur logement depuis moins de cinq ans, et les locataires y restent **8,6 ans** en moyenne, contre 17,8 ans pour les propriétaires (Insee, 2023). Chaque changement d’occupant ouvre une fenêtre utile : placards vides, murs visibles, appareils débranchés. C’est le meilleur jour pour chercher des blattes, et celui où l’on y pense le moins.',
      'Une **société de désinsectisation** n’arrive pourtant pas toujours à ce moment idéal. L’appel arrive plutôt dans la situation inverse : la famille est installée, la cuisine sert trois fois par jour, le premier insecte vient de traverser l’évier. Nous savons travailler dans un logement plein. Il faut simplement choisir des appâts bien placés, préserver les affaires rangées et découper la visite en zones courtes.',
      'Le déplacement se fait depuis **Saint-Maurice**, tous les jours, au même tarif le mardi matin et le dimanche soir. Et si la bête aperçue n’avait rien d’un cafard ? Comparez avec nos pages [punaises de lit à Saint-Germain-en-Laye](/punaises-de-lit/saint-germain-en-laye), [fourmis à Saint-Germain-en-Laye](/fourmis/saint-germain-en-laye), [puces à Saint-Germain-en-Laye](/puces/saint-germain-en-laye) et [souris à Saint-Germain-en-Laye](/souris/saint-germain-en-laye).',
    ],
  },
  chiffres: [
    { valeur: '2 732 ménages', texte: 'avaient emménagé depuis moins de deux ans à Saint-Germain-en-Laye en 2023, soit 13,2 %. À chaque fois, des meubles et des appareils ont changé d’adresse : c’est l’occasion de les contrôler.', source: INSEE },
    { valeur: '78,5 %', texte: 'des logements saint-germanois sont des appartements (17 689). Le voisinage compte donc dans l’enquête, même lorsque la première blatte semble arrivée avec le déménagement.', source: INSEE },
    { valeur: '18 à 50 œufs', texte: 'dans l’étui d’une blatte germanique. Une seule femelle cachée au dos d’un micro-ondes suffit à fonder une colonie dans une cuisine neuve.', source: WIKI_GERMANIQUE },
    { valeur: '18 à 29 mm', texte: 'pour une blatte orientale, amatrice de caves et de canalisations. Elle voyage peu dans les cartons : sa présence interroge le bâtiment, pas le camion.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Du rebord du plateau au village de Fourqueux : les cafards de Saint-Germain-en-Laye par altitude et par usage',
    intro: 'La commune est la plus vaste des Yvelines, avec **53,09 km²**, mais la forêt en occupe l’essentiel. On habite surtout le sud, entre le château et la vallée du ru de Buzot. Cinq étapes, de haut en bas puis vers les bois.',
    zones: [
      {
        nom: 'Sur le plateau : le noyau ancien et le Marché-Neuf',
        texte: 'Le centre historique s’est étendu peu à peu depuis le château, avec des rues étroites et un tissu dense. **2 889 résidences principales** de la commune ont été achevées avant 1919. Quand un logement change de locataire, nous conseillons de regarder trois points avant de vider le premier carton : le dessous de l’évier, le tour de la colonne d’eau, le fond du placard laissé en place par l’occupant précédent. Un quart d’heure à vide remplace une demi-journée de démontage plus tard.',
        photo: photoVille('saint-germain-en-laye', 'marche-neuf.jpg', 'Les immeubles à volets bleus et lucarnes de la place du Marché-Neuf à Saint-Germain-en-Laye', 'La **place du Marché-Neuf** : dans le centre, l’inspection idéale a lieu entre deux occupants, placards encore vides.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_March%C3%A9_Neuf_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_1.jpg'),
      },
      {
        nom: 'Au terminus du RER A : meublés, hôtels et séjours courts',
        texte: 'La ligne s’arrête ici, et une partie des voyageurs reste dormir. L’Insee recense **six hôtels**, soit 300 chambres, et une résidence de tourisme de **166 places**. Dans une kitchenette de passage, il suffit d’un fond de paquet oublié et d’une petite blatte que personne n’a signalée. Nous proposons un contrôle entre deux séjours, avec un piège derrière le réfrigérateur et un autre contre l’arrivée d’eau.',
        photo: photoVille('saint-germain-en-laye', 'gare-rer.jpg', 'L’entrée de la gare du RER A à Saint-Germain-en-Laye', 'La **gare du RER A**, terminus de la ligne : pour un meublé ou un hôtel, on contrôle entre un départ et une arrivée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Saint_Germain_Laye_RER_IdF_Ligne_A_-_Saint-Germain-en-Laye_(FR78)_-_2026-09-05_-_1.jpg'),
      },
      {
        nom: 'Dans le vallon du ru de Buzot : les grands collectifs d’après-guerre',
        texte: 'La vallée du **ru de Buzot** a été urbanisée plus tard que le centre, d’abord par de grands immeubles, puis par des lotissements. Le ruisseau est aujourd’hui en grande partie canalisé et enterré, d’après Wikipédia. Nous n’en tirons aucune conclusion sur les insectes : dans un immeuble, ce sont la gaine, le vide sous baignoire et le local technique qui parlent. Un emménagement dans la même cage d’escalier, au printemps, nous intéresse davantage que le tracé d’un cours d’eau.',
        photo: photoVille('saint-germain-en-laye', 'immeubles-avenue.jpg', 'Long immeuble à balcons face à une maison ancienne et à un mur, le long d’une avenue, à Saint-Germain-en-Laye', 'La **rue Albert-Priolet** : dans un long immeuble, les mouvements d’occupants d’une même cage font partie de l’enquête.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Albert_Priolet_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_1.jpg'),
      },
      {
        nom: 'À Fourqueux (78112) : la maison que l’on achète ou que l’on hérite',
        texte: 'Le village a rejoint Saint-Germain-en-Laye en **2019** et a conservé son code postal. Dans une maison reprise après des années, il reste des bocaux au cellier, un vieux buffet, une buanderie où l’eau ne coule plus. Avant de lancer la rénovation, faites inspecter ces trois endroits. Un chantier commencé sur une colonie la pousse vers les pièces voisines, puis on la referme derrière une cuisine toute neuve.',
        photo: photoVille('saint-germain-en-laye', 'fourqueux.jpg', 'L’église du vieux village de Fourqueux', 'L’église de **Fourqueux** : dans une maison reprise, cellier et buanderie se contrôlent avant l’arrivée des artisans.', 'Henrysalome', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fourqueux_%C3%89glise1.JPG'),
      },
      {
        nom: 'Côté bois : la lisière et les cités isolées du nord',
        texte: 'Quelques groupes de logements se trouvent loin du centre : le **Grand-Cormier**, au milieu de la forêt, la **Garenne**, face à Conflans-Sainte-Honorine, ou **Fromainville**, au nord de Maisons-Laffitte. Loin des commerces, on peut être tenté de stocker. Or une réserve bien garnie retient une blatte arrivée par hasard. Bocaux, bacs fermés, étagères décollées du mur : le rangement y remplace avantageusement un traitement. Quant aux insectes de la forêt, ils se reconnaissent sur photo et repartent d’eux-mêmes.',
        photo: photoVille('saint-germain-en-laye', 'route-foret.jpg', 'Route forestière étroite bordée d’herbes hautes et d’une vieille clôture, à Saint-Germain-en-Laye', 'La **route des Mares** : loin des commerces, c’est la réserve alimentaire que l’on protège en premier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Mares_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Passager du carton ou hôte des murs : identifier les cafards à Saint-Germain-en-Laye',
    intro: 'Deux espèces, deux origines. L’une se laisse transporter, l’autre tient au bâtiment. Avant d’appeler le déménageur, l’ancien occupant ou le syndic, vérifiez à laquelle vous avez affaire.',
    items: [
      {
        nom: 'La voyageuse : la blatte germanique',
        texte: 'Elle a tout pour prendre la route : **13 à 16 mm**, un corps plat, le goût des appareils et du carton ondulé. Son dos brun clair porte **deux raies foncées** juste après la tête. Elle vit à l’intérieur et passe de l’un à l’autre par le camion, puis l’ascenseur. Dans une cuisine tout juste occupée, cherchez-la dans le dernier appareil branché ([la petite marron clair en détail](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : plate et discrète, elle passe d’un logement à l’autre avec les appareils.' },
      },
      {
        nom: 'La sédentaire : la blatte orientale',
        texte: 'Plus lourde, plus sombre, elle atteint **29 mm** et préfère marcher. Les caves, les égouts et les conduites forment son territoire. Si vous la trouvez le jour de votre arrivée, elle était probablement là avant vous. Notez-le, photographiez-la à côté d’une clé, et prévenez celui qui vous a remis le logement.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : elle signale un accès par le sous-sol, que le locataire n’a pas apporté dans ses bagages.' },
      },
      {
        nom: 'Le bagage : l’oothèque',
        texte: 'C’est la valise de l’espèce : un étui de **6 mm** environ pour la germanique, porté par la femelle pendant une trentaine de jours. Voilà comment un appareil sans aucun insecte visible peut tout de même apporter une famille entière. Passez une lampe sur les grilles et sous les caoutchoucs avant de signer un achat d’occasion ([photos et explications sur les oothèques](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** au bout de l’abdomen : une femelle transportée, ce sont des dizaines d’œufs qui déménagent.' },
      },
      {
        nom: 'Les nouveaux arrivants : les nymphes',
        texte: 'Mesurant **3 mm** à l’éclosion, foncées et dépourvues d’ailes, elles ne vont pas loin. En trouver dans un tiroir indique que l’éclosion a eu lieu tout près. Leur découverte plusieurs semaines après votre installation est compatible avec un étui apporté le premier jour, sans que cela suffise à désigner un responsable.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : elles sont nées ici, reste à savoir comment leur mère est arrivée.' },
      },
    ],
  },
  local: {
    titre: 'Ce que le va-et-vient des logements de Saint-Germain-en-Laye offre aux cafards',
    paras: [
      'Commençons par les très petits espaces. **2 485 résidences principales** n’ont qu’une pièce, et **3 504** en ont deux. On peut les prendre pour une mission, des études, un premier emploi, et l’on repart. D’un occupant à l’autre, le réfrigérateur reste, la plaque aussi. Un bailleur attentif profite de la vacance pour tirer ces appareils et poser un piège huit jours. C’est peu de travail, et le locataire suivant commence sur de bonnes bases.',
      'À l’autre bout de l’échelle, **5 958 résidences principales** ont cinq pièces ou plus. Un déménagement familial y apporte une cave entière : appareils de rechange, cartons conservés depuis l’adresse précédente, garde-meuble vidé d’un coup. La tentation est forte de tout entasser au garage « pour plus tard ». Ouvrez au moins ce qui vient d’une cuisine. Un robot ménager, une cafetière ou une friteuse méritent un regard avant de rejoindre l’étagère.',
      'Les logements intermittents ont grandi en nombre : **936 résidences secondaires ou logements occasionnels** en 2023, contre 566 en 2012. Entre deux visites, le ménage est fait mais l’eau ne coule plus et la bouche d’aération n’est pas surveillée. Le remède n’est pas un insecticide préventif. Il tient dans une fiche plastifiée laissée sur le plan de travail : vider, sécher, faire couler, relever le piège, noter la date.',
      'Une dernière observation sur le relief. Le centre occupe le plateau, et la ville descend ensuite vers la vallée du ru de Buzot. Quand un logement possède un niveau bas donnant sur une cour et un niveau haut donnant sur la rue, nous vérifions les deux, car l’évacuation passe par le plus bas. Une blatte noire dans une salle d’eau en contrebas et une blatte beige dans la cuisine du dessus sont deux affaires séparées, qui appellent deux traitements ([des blattes dans la salle de bains](/blog/cafards-salle-de-bain-canalisations)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Saint-Germain-en-Laye (78100) : logement vide ou habité, le même sérieux',
    etapes: [
      { t: 'Fixer l’échéance', x: 'Remise des clés vendredi, arrivée d’un enfant, réouverture d’un meublé : votre date commande l’organisation. Avec une photo et le nombre de pièces, nous préparons un devis gratuit. Le traitement d’un studio ou d’un deux-pièces commence à **120 € TTC** ([les tarifs en détail](/tarifs/cafards)).' },
      { t: 'Séparer l’apporté du déjà là', x: 'Le technicien examine d’abord ce qui vient d’arriver, puis ce qui n’a pas bougé : colonne d’eau, coffrage, bouche d’extraction. Déjections anciennes et sèches, étuis poussiéreux ou nymphes toutes fraîches ne racontent pas la même chronologie. Nous écrivons ce que nous voyons, sans inventer de coupable.' },
      { t: 'Traiter selon l’occupation', x: 'Logement vide : accès complet, **vapeur sèche** sur les joints, **pulvérisation** ciblée si l’infestation le demande, par un technicien **Certibiocide**. Logement habité : priorité au **gel appât**, posé derrière les façades et sous les appareils, sans vider toute la cuisine.' },
      { t: 'Transmettre', x: 'À la fin, vous disposez d’une attestation, d’une liste des passages à fermer et de la date du contrôle si le devis en prévoit un. Ces papiers servent au bailleur, à l’agence, au locataire suivant. La **garantie d’un an** court sur les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Saint-Germain-en-Laye (78100) : cinq situations types, clés en main',
    cas: [
      { t: 'Situation type : l’état des lieux du samedi', x: 'Le locataire ouvre un placard, deux blattes en sortent. L’agent et lui l’inscrivent sur le document, photo jointe. Le bailleur accepte un traitement avant la livraison des meubles. En logement vide, l’accès aux murs est total et la cuisine redevient utilisable rapidement.' },
      { t: 'Situation type : la famille venue de l’étranger', x: 'Le conteneur a voyagé plusieurs semaines. Un appareil de cuisine en sort avec des taches sombres sur sa grille. On l’isole dans un grand sac fermé, on pose des pièges autour des cartons ouverts et l’on n’étend le traitement que si l’un d’eux attrape quelque chose.' },
      { t: 'Situation type : le meublé loué à la semaine', x: 'Un commentaire en ligne parle d’un « insecte marron ». Le propriétaire bloque trois nuits. Kitchenette, coffre du canapé, salle d’eau : l’inspection trouve un foyer au dos du réfrigérateur. Appât, piège témoin, fiche de contrôle pour la personne chargée du ménage.' },
      { t: 'Situation type : le restaurant repris avec son matériel', x: 'Le nouveau gérant récupère les fours et les armoires froides. Avant les travaux, nous ouvrons les compartiments moteurs. Mieux vaut traiter une salle fermée que perdre un service en pleine saison. Le plan de lutte est rédigé avant l’ouverture.' },
      { t: 'Situation type : le départ après quinze ans', x: 'En tirant la cuisinière, le couple découvre des étuis vides et des mues. Aucun insecte vivant. S’agit-il d’une vieille histoire ? Des pièges posés avant la remise des clés donnent la réponse, et évitent une contestation trois mois plus tard.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à l’entrée, pendant ou à la sortie du bail : qui paie à Saint-Germain-en-Laye ?',
    paras: [
      '**À l’entrée**, le texte est net. L’article 6 de la loi du 6 juillet 1989 oblige le bailleur à remettre un logement décent, **sans infestation d’espèces nuisibles et parasites**. Des insectes trouvés le premier jour doivent figurer dans l’état des lieux ou faire l’objet d’un courrier très rapide, daté et illustré. Saint-Germain-en-Laye compte **9 535 ménages locataires** (Insee, 2023), et un état des lieux précis protège les deux parties.',
      '**Pendant le bail**, tout se joue sur les circonstances. Une gaine infestée ou un défaut du bâtiment regarde le bailleur et la copropriété. Un doute sur l’entretien ou sur un appareil apporté se discute, preuves en main. Écrivez, demandez une réponse sous un délai raisonnable, continuez à régler le loyer. L’**ADIL** informe chacun gratuitement ; le **conciliateur de justice** rapproche les points de vue, mais ne décide pas.',
      '**À la sortie**, signalez ce que vous savez au lieu de le cacher : un logement remis avec une attestation de traitement prête moins à dispute. Pour les parties communes, c’est le **syndic** qui agit, et la dépense peut entrer dans les charges récupérables selon service-public.fr. En résidence de tourisme ou à l’hôtel, l’exploitant gère l’ensemble ([qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'J’emménage à Saint-Germain-en-Laye la semaine prochaine, dois-je faire traiter contre les cafards par précaution ?', a: 'Non, pas sans indice. Demandez plutôt à visiter la cuisine vide, lampe à la main, et posez deux pièges la veille de l’arrivée des meubles. S’ils capturent quelque chose, le traitement se fera dans les meilleures conditions, avant les cartons.' },
    { q: 'Comment empêcher les cafards de monter dans mon camion de déménagement ?', a: 'Préférez des cartons neufs à ceux d’un supermarché, videz et nettoyez les appareils de cuisine, scotchez-les une fois propres. Si votre ancien logement était infesté, dites-le au déménageur et faites-le traiter avant de charger. Mieux vaut supprimer une colonie que lui offrir le voyage.' },
    { q: 'Combien facturez-vous le traitement d’un appartement à Saint-Germain-en-Laye ?', a: 'Pour un T1 ou un T2, **dès 120 € TTC**. Au-delà, le devis tient compte des pièces concernées, de l’accès aux gaines et de l’état d’occupation. Il est gratuit et valable aussi pour un logement vide entre deux locataires ([voir la page tarifs](/tarifs/cafards)).' },
    { q: 'Je loue un meublé près du château, un voyageur a vu un cafard : que faire en premier ?', a: 'Remerciez-le, demandez l’heure et la pièce, puis bloquez la prochaine réservation si vous le pouvez. Ne vaporisez rien : le locataire suivant dormirait dans l’odeur et les insectes changeraient de cachette. Un contrôle entre deux séjours suffit pour savoir s’il faut traiter.' },
    { q: 'Mon fils est interne ou étudiant à Saint-Germain, peut-il rapporter des cafards le week-end ?', a: 'Le risque existe avec un sac où restent des biscuits ou une petite bouilloire. Demandez-lui de garder ses provisions dans une boîte dure et de vider son sac dans l’entrée. S’il voit des insectes dans sa chambre, c’est au responsable de l’hébergement qu’il doit le signaler.' },
    { q: 'La forêt de Saint-Germain est à deux pas : ses insectes peuvent-ils devenir un problème de cuisine ?', a: 'Pas à la manière des cafards d’intérieur. Un insecte de sous-bois entré par la fenêtre cherche à ressortir. La blatte germanique, elle, ne vit pas en forêt. Photographiez la bête sur fond clair : si elle vient des bois, un verre et une feuille de papier règlent l’affaire.' },
    { q: 'Le ru de Buzot passe sous terre dans mon quartier : cela attire-t-il les blattes noires ?', a: 'Nous n’avons aucun élément qui le prouve. La blatte orientale recherche les endroits humides et les canalisations, ce qui conduit à contrôler votre siphon de sol, votre cave et le regard de l’immeuble. Ce sont ces accès, et non le ruisseau, qui décident de sa venue chez vous.' },
    { q: 'J’achète une maison ancienne à Fourqueux : quand prévoir l’inspection cafards ?', a: 'Après la signature et avant les premiers coups de masse. Maison vide, on accède aux évacuations, au cellier et à l’arrière des meubles restants. Si nous trouvons un foyer, il est traité avant que les gravats ne lui offrent d’autres abris.' },
    { q: 'Mon propriétaire affirme que j’ai apporté les cafards dans mes cartons, que répondre ?', a: 'Restez factuel. Rassemblez la date de votre arrivée, celle du premier insecte, les photos et, si possible, le témoignage d’un voisin. Un constat écrit de notre part décrit les traces et leur emplacement, sans désigner de fautif. L’ADIL peut ensuite vous éclairer sur vos droits.' },
    { q: 'Traitez-vous un logement vide sans que j’aie à me déplacer ?', a: 'Oui, si les clés sont confiées à une agence, à un gardien ou à un proche. Il nous faut votre accord sur le devis, l’eau et l’électricité en service, et un contact joignable. Le compte rendu et l’attestation vous parviennent ensuite à distance.' },
    { q: 'Le réfrigérateur fourni avec la location abrite des blattes, puis-je le remplacer moi-même ?', a: 'Demandez d’abord l’accord du bailleur, car l’appareil lui appartient. En attendant, ne le déplacez pas dans une autre pièce. Bien des fois, un traitement à l’arrière du moteur suffit. S’il doit partir, il faudra l’emballer et prévenir la filière qui le reprend.' },
    { q: 'Combien de temps après mon arrivée un cafard peut-il encore venir du déménagement ?', a: 'Un étui d’œufs met une trentaine de jours à éclore, puis les jeunes restent cachés et grandissent. Un délai de quelques semaines n’a donc rien d’anormal. Passé plusieurs mois, l’origine devient difficile à établir, et l’essentiel est de repérer le foyer actuel.' },
    { q: 'Puis-je installer mes meubles le lendemain du traitement ?', a: 'Avec un gel, oui, en laissant les emplacements marqués accessibles. Après une pulvérisation, attendez l’accord du technicien et une bonne aération. Laissez les meubles à dix centimètres du mur la première quinzaine : nous pourrons relever les pièges sans tout déplacer.' },
    { q: 'Les cafards s’attaquent-ils aux livres, aux vêtements ou aux tableaux ?', a: 'Ils cherchent surtout de quoi se nourrir et peuvent salir ce qui les abrite. Un carton de livres laissé dans une cuisine infestée se contrôle page de garde et tranche comprises. Des trous dans un pull de laine désignent un autre insecte : envoyez une photo, ou comparez avec [les insectes que l’on confond avec le cafard](/blog/insectes-qui-ressemblent-aux-cafards).' },
    { q: 'Un appartement propre et rénové peut-il être infesté ?', a: 'Oui. Une rénovation change les surfaces, pas forcément ce qui se trouve derrière. Un appareil livré, une réservation non rebouchée ou un voisin touché suffisent. La propreté aide le traitement, parce que l’appât devient la seule chose à manger, mais elle ne constitue pas une barrière.' },
    { q: 'Quels produits utilisez-vous chez des personnes âgées ou fragiles ?', a: 'Nous préférons les appâts enfermés dans les interstices et la vapeur sèche sur les zones accessibles. Une pulvérisation n’est envisagée que si la personne peut s’absenter le temps voulu. Signalez un traitement respiratoire, un appareil médical ou une aide à domicile avant notre venue.' },
    { q: 'Peut-on obtenir une intervention cafards en urgence avant une remise de clés ?', a: 'Oui, dans la limite des créneaux disponibles, soir et week-end inclus, sans supplément. Donnez-nous la date exacte et la personne qui détient les clés. Si l’échéance est trop proche pour terminer, l’attestation indiquera honnêtement ce qui a été fait et ce qui reste à contrôler.' },
    { q: 'Le premier passage suffit-il toujours ?', a: 'Non. Un petit foyer peut s’éteindre en une fois, une colonie ancienne demande un contrôle après l’éclosion des derniers œufs. Le nombre de visites est inscrit dans votre devis. Entre-temps, vos pièges nous disent si le traitement avance comme prévu.' },
    { q: 'Et si mon problème de cafards se trouve à Poissy ou à Conflans ?', a: 'Nous y allons aussi. À l’ouest, [Poissy](/cafards/poissy) ; au nord, de l’autre côté de la Seine, [Conflans-Sainte-Honorine](/cafards/conflans-sainte-honorine). Pour Le Pecq, Mareil-Marly, Chambourcy ou Le Mesnil-le-Roi, partez de la page [cafards dans les Yvelines](/cafards/yvelines).' },
    { q: 'Quelles informations envoyer si je suis encore à l’étranger ?', a: 'Un message WhatsApp au **07 68 07 72 19** suffit : photos transmises par l’agence, plan du logement, date d’arrivée, nom de la personne sur place. Le devis gratuit vous est adressé par écrit, et le rendez-vous se cale sur le calendrier de la livraison.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_SGL,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Saint-Germain-en-Laye (78100) : votre mémo, de l’arrivée au départ',
      points: [
        '**Avant d’emménager** : un quart d’heure dans la cuisine vide, avec une lampe et deux pièges.',
        '**Le jour J** : les appareils de cuisine se contrôlent sur le palier, pas dans l’appartement.',
        '**Premier insecte** : photo, date, pièce, puis message au bailleur si vous louez.',
        '**Prix** : dès 120 € TTC jusqu’au T2, devis gratuit au-dessus ([détails](/tarifs/cafards)).',
        '**Logement habité** : gel appât en priorité ; logement vide : vapeur et pulvérisation possibles.',
        '**Meublé, hôtel** : contrôle entre deux séjours, fiche de suivi pour le ménage.',
        '**Au départ** : l’attestation et la garantie d’un an se rangent avec le bail.',
      ],
    },
    barometre: 'Les durées d’occupation publiées par l’Insee nous renseignent sur les déménagements des Saint-Germanois. Elles ne prouvent pas que les nouveaux venus apportent des blattes, et nous ne le prétendons pas. Elles montrent seulement combien d’occasions se présentent, chaque année, de regarder derrière un réfrigérateur.',
    interventionNote: 'Les clichés affichés plus loin viennent de logements habités, avec leurs placards remplis et leurs appareils en service. C’est la réalité de nos journées. Le déroulement complet se lit sur la page [désinsectisation des cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Traitement anti-cafards à Saint-Germain-en-Laye : le bon outil, selon que le logement est plein ou vide',
      intro: 'La même colonie ne se traite pas de la même façon dans une cuisine en service et dans un appartement sans meubles. Voici ce que change la présence des occupants pour chaque technique.',
      items: [
        { t: 'Gel appât : l’allié du logement habité', x: 'Il travaille pendant que vous vivez. Les blattes le mangent la nuit et meurent au refuge. L’université de Californie juge les appâts plus performants que les pulvérisations, avec une semaine ou davantage avant une chute visible des effectifs.' },
        { t: 'Vapeur sèche : à l’aise partout', x: 'Dans un logement vide, elle parcourt les angles, les rails et les bas de cloison. Dans un logement meublé, elle se limite aux appareils et à la salle d’eau. Elle atteint aussi les œufs, pour peu que la buse puisse s’en approcher.' },
        { t: 'Pulvérisation : de préférence entre deux occupants', x: 'Sans meubles ni vaisselle, l’insecticide professionnel est appliqué au plus juste, dans les fentes, puis la pièce est ventilée. Si des personnes vivent sur place, il faut organiser une absence. Seul un titulaire du **Certibiocide** s’en charge.' },
        { t: 'Isolement : pour l’objet suspect', x: 'Sac épais, ruban, étiquette, et l’appareil attend son examen à l’écart. Ce geste simple évite de traiter une cuisine entière pour une seule cafetière.' },
        { t: 'Colmatage : avant la pose des meubles', x: 'Un mur nu se rebouche en quelques minutes ; derrière une colonne de fours, il faudra tout sortir. Profitez du vide pour fermer le tour des tuyaux et poser une grille fine sur les orifices inutiles.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société face aux cafards de Saint-Germain-en-Laye : six engagements simples',
      items: [
        { t: 'Tenir compte de votre calendrier', x: 'Nous partons de la date qui compte pour vous et disons aussitôt si elle est réaliste.' },
        { t: 'Écrire des constats neutres', x: 'Espèce, emplacement, état des traces : rien de plus, rien de moins. Bailleur et locataire peuvent s’y référer.' },
        { t: 'Travailler à distance avec vous', x: 'Photos, devis, compte rendu : tout circule par message, pratique quand le propriétaire vit loin.' },
        { t: 'Employer du personnel certifié', x: 'Le **Certibiocide** de nos techniciens peut être présenté sur place ou à votre gestionnaire.' },
        { t: 'Respecter un intérieur meublé', x: 'Surfaces protégées, objets remis à leur place, emplacements des appâts notés sur une feuille.' },
        { t: 'Rester joignable après', x: 'La garantie dure un an, et une question posée au troisième mois mérite la même attention que le premier appel.' },
      ],
    },
    attente: {
      titre: 'Cartons ouverts, cafards aperçus : tenir jusqu’au rendez-vous à Saint-Germain-en-Laye',
      faire: [
        'Regrouper les **cartons de cuisine** au centre d’une pièce, loin des murs.',
        'Étiqueter chaque **appareil** : apporté, trouvé sur place, acheté depuis.',
        'Rassembler l’**état des lieux** et vos premières photos.',
        'Conserver un insecte dans un **sachet transparent** fermé.',
        'Prévenir l’**agence ou le gardien** du passage du technicien.',
      ],
      eviter: [
        'Vider toute la **vaisselle** dans des placards non contrôlés.',
        'Envoyer les cartons suspects au **garde-meuble**.',
        'Traiter à la **bombe** le matin de l’état des lieux.',
        'Donner un **appareil infesté** sans prévenir celui qui le reçoit.',
        'Accuser le **voisin** ou l’ancien occupant sans élément écrit.',
      ],
      note: 'Un cafard est passé près des lits montés la veille ? Notre article [cafard dans la chambre](/blog/cafard-dans-la-chambre) vous aide à garder la tête froide.',
    },
    tarifsIntro: 'Un studio à rendre lundi, une villa pleine de cartons, un meublé loué toute l’année : l’occupation du logement compte presque davantage que ses mètres carrés. Le devis gratuit précise la technique retenue, les visites prévues et ce que vous aurez à préparer. Aucune somme n’est due pour l’avoir demandé.',
    garantie: {
      titre: 'Garantie cafards à Saint-Germain-en-Laye : un an, même si le locataire change',
      paras: [
        'La garantie s’attache aux pièces traitées. Si l’occupant s’en va au bout de six mois, transmettez l’attestation au suivant : elle indique la date, l’espèce et les emplacements. Une blatte qui reparaît dans ces pièces avant la fin de l’année déclenche un nouvel examen, puis une reprise du traitement.',
        'Nous vous demanderons ce qui est entré depuis notre passage. Un canapé convertible, un second réfrigérateur, trois cartons sortis du box : la réponse se trouve parfois dans cette courte liste. Si l’infestation vient d’un autre appartement, notre relevé aidera le syndic à élargir les recherches.',
      ],
    },
    pros: {
      titre: 'Agences, hôtels, restaurants et établissements de Saint-Germain-en-Laye : prévoir les cafards au planning',
      intro: 'Une rotation d’occupants se prépare : ménage, clés, inventaire. Ajoutez-y un contrôle des nuisibles et vous éviterez l’appel paniqué du premier soir. Nous proposons un traitement et un suivi écrits, adaptés à votre activité.',
      items: [
        { t: 'Gestion locative', x: 'Inspection entre deux baux, constat transmis au dossier, traitement lancé avant l’entrée du locataire. Un seul contact pour plusieurs logements.' },
        { t: 'Hôtels et résidences de séjour', x: 'Kitchenettes, offices, bagagerie : un circuit de pièges relevé à dates fixes, et une chambre immobilisée seulement si les traces l’imposent.' },
        { t: 'Restaurants et commerces du centre', x: 'Reprise de fonds, matériel d’occasion, livraisons en rue étroite : nous écrivons le plan demandé par le règlement (CE) 852/2004 et montrons à l’équipe comment lire un piège ([modèle de plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Bureaux, foyers et Ehpad', x: 'Arrivée d’un résident avec ses meubles, déménagement d’un service : un contrôle des appareils à l’entrée protège tout l’étage.' },
      ],
    },
    prevention: {
      titre: 'Emménager sans cafards à Saint-Germain-en-Laye : cinq étapes à cocher',
      items: [
        { t: 'Une semaine avant', x: 'Jetez les fonds de paquets, lavez les appareils, laissez-les sécher portes ouvertes. Ce qui part propre arrive propre.' },
        { t: 'La veille', x: 'Dans le nouveau logement, faites couler l’eau partout et photographiez le dessous de l’évier. Deux pièges pour la nuit.' },
        { t: 'Le matin du camion', x: 'Désignez une zone de tri près de l’entrée. Tout ce qui a servi à cuisiner y passe avant la cuisine.' },
        { t: 'La première semaine', x: 'Évacuez les cartons vides au fur et à mesure. Une pile oubliée derrière une porte devient un abri tranquille.' },
        { t: 'Le mois suivant', x: 'Relevez les pièges une dernière fois. S’ils sont vides, rangez-en un derrière le réfrigérateur et passez à la suite de votre vie.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Saint-Germain-en-Laye (78100) : les clés sont demain, les blattes sont là',
      paras: [
        'Deux situations ne peuvent pas attendre : un logement que l’on doit occuper ou louer dans les heures qui viennent, et une cuisine où les insectes se montrent en plein jour. Fermez la pièce, regroupez les aliments dans un sac hermétique, prenez des photos datées. Laissez les meubles dans le camion si c’est encore possible.',
        'Au **07 68 07 72 19**, nous vous disons quel créneau reste libre et ce que l’**exterminateur** pourra faire dans le délai imparti. Une **urgence** bien décrite permet de charger le bon matériel. Le complément de traitement, s’il en faut un, est planifié avant notre départ.',
      ],
    },
    mairieNote: 'La mairie de Saint-Germain-en-Laye, compétente aussi pour Fourqueux, ne traite pas les cafards d’un logement privé. Adressez-vous au **bailleur**, à l’**agence** ou au **syndic**. Si un immeuble se dégrade et que vos démarches écrites restent vaines, demandez aux services municipaux vers qui vous tourner.',
  },
}

export default fiche
