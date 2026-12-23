// Cafards à Vigneux-sur-Seine (91270) : page écrite le 23/12/2026 pour la ville. Fil conducteur : l’inventaire (appareils, réserves, objets gardés), logement par logement.
// Faits : geo.api.gouv.fr (91657), Insee RP 2023, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/vigneux-sur-seine.txt).
// Écartés par prudence : nombre d’habitants des quartiers prioritaires (chiffre absent), état d’avancement des travaux de la Croix-Blanche, zone inondable (aucun lien établi avec les cafards).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, RUTGERS_1322, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('91657', 'Vigneux-sur-Seine')
const INSEE = { label: 'Insee, dossier complet, Vigneux-sur-Seine (91657) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91657' }
const WIKI_VIGNEUX = wiki('Vigneux-sur-Seine', 'quartiers, grands ensembles, Port Premier, gare, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Le vieux congélateur du garage, le micro-ondes donné par une cousine, les cartons jamais ouverts depuis l’emménagement : à Vigneux-sur-Seine, une recherche de cafards commence par la liste de ce que l’on garde. Pavillon, appartement ou péniche habitée, nous faisons cet inventaire avec vous avant de poser le moindre produit.',
  societe: {
    titre: 'Société de désinsectisation à Vigneux-sur-Seine (91270) : l’inventaire avant le produit',
    paras: [
      'On reste longtemps à Vigneux. Sur **11 734 résidences principales**, **6 097** sont occupées par le même ménage depuis dix ans ou plus, soit 52,0 % (Insee, 2023). En dix ans, une cuisine se remplit : un second réfrigérateur, un robot qui ne sert plus, des sacs pliés derrière la porte. Rien de tout cela ne fabrique des cafards. Mais chaque objet immobile, tiède ou en carton leur offre une cachette que personne ne dérange.',
      'Notre **société de désinsectisation** travaille donc avec une liste. Quels appareils restent branchés jour et nuit ? Lesquels sont arrivés d’occasion ? Où sont les croquettes, le riz, la litière, les bouteilles à rapporter ? Le technicien vérifie chaque ligne à la lampe, barre ce qui est propre et entoure ce qui porte des traces. À la fin, le traitement des cafards vise trois ou quatre points précis au lieu de couvrir toute la pièce.',
      'Nous partons de **Saint-Maurice**, dans le Val-de-Marne, et nous venons aussi en soirée, le samedi et le dimanche, sans changer de tarif. Si la photo montre autre chose qu’une blatte, voyez plutôt nos pages [punaises de lit à Vigneux-sur-Seine](/punaises-de-lit/vigneux-sur-seine), [fourmis à Vigneux-sur-Seine](/fourmis/vigneux-sur-seine), [puces à Vigneux-sur-Seine](/puces/vigneux-sur-seine) ou [souris à Vigneux-sur-Seine](/souris/vigneux-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '52,0 %', texte: 'des ménages de Vigneux occupent leur logement depuis dix ans ou plus (6 097 sur 11 734). Ce chiffre parle de stabilité, pas d’insectes : il explique pourquoi nous demandons l’âge des appareils.', source: INSEE },
    { valeur: '5 431 maisons', texte: 'et 7 034 appartements composent l’essentiel du parc vigneusien. Deux visites différentes : la première passe par le garage, la seconde par la cloison du voisin.', source: INSEE },
    { valeur: '30 000', texte: 'descendants, et même davantage, sont possibles en un an à partir d’une seule femelle de blatte germanique. Un appareil infesté oublié dans un coin peut donc relancer toute l’affaire.', source: UC_IPM },
    { valeur: '15 °C', texte: 'est la température sous laquelle les nymphes de blatte germanique n’arrivent plus à l’âge adulte. Un garage froid les freine, le moteur tiède d’un congélateur leur rend service.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'De la Croix-Blanche au Port Premier : ce que nous inscrivons sur la liste dans chaque quartier de Vigneux',
    intro: 'La ville mêle rues pavillonnaires, grands ensembles, résidences récentes et bateaux-logements. Pour chaque secteur, voici la première ligne de notre inventaire et la raison de ce choix.',
    zones: [
      {
        nom: 'La Croix-Blanche et les Castors',
        texte: 'Les grands ensembles de la **Croix-Blanche** datent de 1963, la cité des Castors de 1955, et le premier a connu depuis démolitions et réhabilitations, d’après Wikipédia. Première ligne de notre liste : ce qui a bougé. Un voisin parti, un logement vidé, un meuble laissé sur le palier, une cuisine refaite chez vous ou à côté. Nous demandons ensuite sur quel mur s’appuie votre évier et quel logement se trouve derrière. Un piège posé de ce côté pendant quelques nuits renseigne mieux qu’une longue discussion.',
        photo: photoVille('vigneux-sur-seine', 'croix-blanche-tours.jpg', 'Les tours de la Croix-Blanche en réhabilitation au-dessus des arbres à Vigneux-sur-Seine', 'Les **tours de la Croix-Blanche** pendant leur réhabilitation : après un déménagement ou des travaux, on note les dates avant de chercher les cafards.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Remodelage_de_la_tour_27,_Croix_Blanche_ou_Concorde,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'Le boulevard Henri-Barbusse et le centre',
        texte: 'Ce boulevard relie Draveil à Montgeron et concentre les principaux **commerces** de la commune. Première ligne ici : les livraisons. Pour un commerçant, nous voulons savoir où le carton est ouvert, combien de temps il reste, et qui l’emporte. Pour un habitant installé au-dessus d’une boutique ou d’un restaurant, nous regardons le passage des tuyaux dans le sol de la cuisine. Le boulevard est en plein renouvellement immobilier, d’après Wikipédia : nous demandons donc l’année de l’immeuble plutôt que de la deviner.',
        photo: photoVille('vigneux-sur-seine', 'eglise-saint-pierre.jpg', 'L’église Saint-Pierre en meulière et sa flèche à Vigneux-sur-Seine', 'L’**église Saint-Pierre**, en meulière : dans le centre, on contrôle l’endroit où les cartons s’ouvrent, chez soi comme en boutique.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Eglise_Saint_Pierre,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'Les Rouvres, les Bergeries et la lisière de Sénart',
        texte: 'Au sud, vers la **forêt de Sénart**, des rues de maisons côtoient l’ensemble des Bergeries, partagé avec Draveil. Première ligne : l’espèce. Un insecte brun trouvé en été sous une lampe de terrasse peut être une blatte de jardin ou un coléoptère, et n’appelle alors aucun traitement dans la cuisine. Si la photo confirme une blatte de maison, nous passons au garage, à la buanderie et au placard où l’on stocke la nourriture du chien.',
        photo: photoVille('vigneux-sur-seine', 'ecole-rouvres.jpg', 'École de meulière et pavillon bas à tuiles rouges derrière une grille, quartier des Rouvres à Vigneux-sur-Seine', 'Le quartier des **Rouvres** : près de la forêt, identifier l’insecte évite de traiter une cuisine pour un visiteur du jardin.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ecole_Les_Rouvres,_Vigneux-sur-Seine,_France.jpg'),
      },
      {
        nom: 'La gare, Courcel et le Petit Noisy',
        texte: 'Entre la voie ferrée du **RER D** et le fleuve s’étirent les lieux-dits de Courcel, du Petit Noisy et des Gobelins. Première ligne : la pièce la plus basse. Nous demandons s’il existe une cave, un sous-sol ou une buanderie, et depuis quand l’eau n’a pas coulé dans son évacuation. Un siphon sec laisse remonter les odeurs, et parfois une blatte orientale. Dans une maison louée après une période vide, ce contrôle prend deux minutes et peut éviter un traitement mal placé.',
        photo: photoVille('vigneux-sur-seine', 'chateau-courcel.jpg', 'Le château de Courcel, en brique et pierre, à Vigneux-sur-Seine', 'Le **château de Courcel**, côté Seine : dans les maisons du secteur, la visite démarre par l’évacuation la plus basse.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_ch%C3%A2teau_de_Courcel,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'Le Port Premier, ses péniches et ses immeubles récents',
        texte: 'Le **Port Premier** est un quartier fluvial : des péniches amarrées, des immeubles récents à côté, l’île de loisirs du Port-aux-Cerises pour voisine. Première ligne : le volume de rangement. À bord d’une **péniche habitée**, chaque vide peut servir de placard, et une cuisine peut avoir des trappes que l’occupant n’ouvre qu’une fois par an. Nous demandons à les voir toutes. Dans les résidences voisines, nous commençons par les appareils achetés d’occasion et par le tour des tuyaux.',
        photo: photoVille('vigneux-sur-seine', 'port-premier.jpg', 'Des péniches habitées amarrées au Port Premier de Vigneux-sur-Seine', 'Des **péniches habitées** au Port Premier : à bord, l’inspection passe par chaque trappe et chaque coffre de rangement.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Port-Premier,_Vigneux-sur-Seine.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier un cafard à Vigneux-sur-Seine : quatre lignes à remplir avant d’accuser la cuisine',
    intro: 'Notez la couleur, la longueur, la vitesse et la pièce. Avec ces quatre informations et une photo, le doute disparaît dans bien des cas. Les images ci-dessous servent de comparaison.',
    items: [
      {
        nom: 'Brun clair et rapide : la blatte germanique',
        texte: 'Entre **13 et 16 mm**, deux traits foncés sur le bouclier derrière la tête, une course qui finit toujours dans une fente. Elle habite à l’intérieur, près d’un moteur, d’un chauffe-eau ou d’un évier. Dans notre inventaire, elle désigne la cuisine et la salle de bains, puis les appareils que l’on peut débrancher et retourner. [Le petit cafard marron clair en détail](/blog/petit-cafard-marron-clair).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : si elle ressemble à cette photo, listez vos appareils électriques.' },
      },
      {
        nom: 'Noire et lente : la blatte orientale',
        texte: 'Plus massive, de **18 à 29 mm**, elle brille comme du cirage et ne sait pas voler. On la trouve dans les caves, les canalisations et les égouts. La croiser dans une buanderie de pavillon n’implique pas que la cuisine soit touchée : nous vérifions les deux séparément. Son étui à œufs contient **12 à 18 œufs**, laissés près d’une source de nourriture, par exemple un sac de croquettes ouvert.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : elle fait descendre l’enquête vers le sous-sol et les évacuations.' },
      },
      {
        nom: 'Un étui brun strié : l’oothèque',
        texte: 'On dirait un minuscule haricot, long d’environ **6 mm**. L’étui de la germanique renferme de **18 à 50 œufs** et reste accroché à la femelle presque jusqu’à l’éclosion. En trouver un au fond d’un carton d’appareil est une information de premier ordre : elle indique par quel objet la colonie voyage. Ne jetez pas le carton avant de l’avoir photographié sous tous ses angles.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** portée par la femelle : dans un carton stocké, elle signale l’objet à isoler.' },
      },
      {
        nom: 'Un point sombre qui détale : la jeune blatte',
        texte: 'Sans ailes, foncée, **3 mm** environ. Un parent la confond avec une fourmi, un autre avec une graine. Placez un verre dessus et glissez un papier dessous : vous aurez tout le temps de comparer. Plusieurs jeunes au même endroit indiquent des naissances récentes et donnent au technicien sa première zone de travail ([guide du bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** sans ailes : un verre retourné et une photo valent mieux qu’un coup de chiffon.' },
      },
    ],
  },
  local: {
    titre: 'Habiter longtemps, habiter à plusieurs, habiter neuf : trois réalités vigneusiennes face aux cafards',
    paras: [
      '**Habiter à plusieurs.** L’Insee compte à Vigneux **4 147 couples avec enfants**, 35,5 % des ménages, et 1 914 familles monoparentales. Quand on est cinq, la cuisine tourne du premier café au dernier yaourt : des miettes sous la chaise haute, un biscuit oublié dans un cartable, un verre de sirop près de l’ordinateur. Nous ne faisons la leçon à personne. Nous cherchons où la nourriture finit sa course, parce que l’appât doit être le repas le plus facile à trouver.',
      '**Habiter longtemps.** Les ménages installés depuis dix ans ou plus disposent en moyenne de **4,0 pièces**. Davantage de place, c’est aussi davantage de rangements, un garage qui sert de réserve, un appareil gardé au cas où. Nous proposons un tri rapide en trois tas : ce qui part à la déchetterie, ce qui passe en boîte fermée, ce qui doit être inspecté avant de revenir à sa place. Le technicien ne juge pas le désordre, il regarde les appareils tièdes et le carton.',
      '**Habiter neuf.** Voici le chiffre que l’on oublie : **3 007 résidences principales** ont été achevées entre 2006 et 2020, soit 25,8 % du parc construit avant 2021. Un immeuble récent peut-il avoir des cafards ? Oui, si un objet ou un voisin les apporte. Un bâtiment jeune ne protège pas d’un réfrigérateur acheté d’occasion. Nous y vérifions surtout le tour des tuyaux, que l’on peut refermer si un vide est resté ouvert.',
      '**Et la Seine, les lacs, la forêt ?** La question est logique, dans une commune bordée par l’eau et les arbres. Aucune donnée ne permet de dire que le lac Montalbot ou la forêt de Sénart envoient des blattes dans les cuisines. L’espèce des placards vit à l’intérieur. Pour l’espèce noire des caves, nous contrôlons les évacuations de votre bâtiment, pas la berge. Un environnement vert apporte surtout d’autres insectes, que l’on confond parfois avec elle.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Vigneux-sur-Seine (91270) : une liste, quatre colonnes',
    etapes: [
      { t: 'Colonne 1 : ce que vous avez vu', x: 'Une photo, une pièce, une heure, et ce que vous avez déjà vaporisé. Nous vous répondons avec l’espèce la plus probable et un tarif : **dès 120 € TTC pour un T1 ou un T2**, devis gratuit pour un pavillon, un grand appartement, une péniche ou un commerce ([tous nos tarifs](/tarifs/cafards)).' },
      { t: 'Colonne 2 : ce que nous trouvons', x: 'Le technicien ouvre, déplace, éclaire. Points noirs, mues, étuis, insectes vivants : chaque trace est rattachée à un appareil ou à un meuble. Vous suivez la visite et vous complétez, car vous seul savez d’où vient la cafetière du bureau.' },
      { t: 'Colonne 3 : ce que nous appliquons', x: 'Du **gel appât** près des refuges relevés. De la **vapeur sèche** sur les surfaces qui la supportent. Un **insecticide professionnel** en pulvérisation ciblée si la colonie est étendue, manié par un titulaire du **Certibiocide**. Tout est noté en face de l’endroit concerné.' },
      { t: 'Colonne 4 : ce qui reste à faire', x: 'Un trou à boucher, un joint à changer, un appareil à remplacer, un voisin à prévenir. Les contrôles prévus au devis servent à cocher ces lignes. L’attestation et la **garantie d’un an** accompagnent le document final.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Vigneux-sur-Seine (91270) : cinq situations types, cinq objets suspects',
    cas: [
      { t: 'Situation type : le congélateur du garage', x: 'La famille voit un insecte par semaine dans l’entrée, jamais dans la cuisine. L’entrée communique avec le garage, où un vieux congélateur ronronne depuis des années. Sa grille est sale, son moteur chaud. Une fois l’appareil vidé et débranché, nous traitons autour et surveillons l’entrée. La cuisine reçoit des pièges de contrôle, sans autre traitement.' },
      { t: 'Situation type : l’appareil donné par un proche', x: 'Un robot de cuisine arrive d’un autre logement, dans un sac. Dix jours plus tard, des petits insectes sortent de son socle. L’objet est enfermé dans un sac étanche et examiné. On traite le meuble où il était posé et ses voisins. Le proche mérite un appel : il ignore peut-être ce qu’il héberge.' },
      { t: 'Situation type : l’appartement à côté d’un logement vidé', x: 'Les anciens voisins sont partis, et les blattes apparaissent chez vous la semaine suivante. Coïncidence ou conséquence ? Un logement vide n’offre plus de repas, et les insectes peuvent se déplacer. Nous posons des pièges sur le mur commun et rédigeons un constat que le bailleur pourra utiliser pour faire ouvrir le logement vacant.' },
      { t: 'Situation type : la péniche et ses coffres', x: 'L’occupant range ses conserves sous un plancher de cabine. Des traces noires apparaissent près du réfrigérateur de bord. Nous vidons les coffres un à un, vérifions les cartons, puis appliquons le gel dans les fentes sèches. Les provisions repartent dans des boîtes à joint, et chaque trappe est notée sur la liste.' },
      { t: 'Situation type : le petit commerce et sa réserve', x: 'Une épicerie retrouve deux insectes sous une étagère de boissons. Les bouteilles consignées et les cartons à plat attendent dans le même angle. Nous proposons de séparer les deux stocks, nous traitons le pied du meuble réfrigéré et nous numérotons les pièges. Le responsable garde le relevé avec ses documents d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Pavillon à soi, logement social, bateau : qui prend en charge les cafards à Vigneux-sur-Seine ?',
    paras: [
      'Commençons par les locataires : ils sont **5 954 ménages**, 50,7 % du total, dont 4 108 dans un logement HLM loué vide (Insee, 2023). La loi du 6 juillet 1989, article 6, impose au bailleur de remettre un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites**. Écrivez-lui dès la première observation, avec la date, les pièces et une photo. Un organisme HLM a son propre circuit de demande : utilisez-le, puis confirmez par courrier et conservez le numéro du dossier.',
      'Si rien ne bouge, l’**ADIL** de l’Essonne vous renseigne gratuitement sur la suite à donner, et un **conciliateur de justice** peut réunir les deux parties. Il cherche un accord, il ne tranche pas. L’entretien courant du logement reste l’affaire du locataire : un bailleur peut contester s’il estime que l’infestation en découle. D’où l’intérêt d’un constat qui décrit les refuges et leur emplacement. Quant à la désinsectisation des parties communes, elle compte parmi les charges récupérables, selon service-public.fr.',
      'Les **5 610 ménages propriétaires** décident et paient pour leur logement. En copropriété, prévenez le syndic si l’insecte circule par la gaine ou la cave. En maison, tout vous revient, dépendances comprises. À bord d’une péniche louée, relisez le contrat d’occupation, car la réponse dépend de ce qu’il prévoit. Pour aller plus loin : [nuisibles en location et en copropriété, qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les cafards à Vigneux-sur-Seine ?', a: 'Pour un T1 ou un T2, le traitement débute à **120 € TTC**. Au-delà, un devis gratuit tient compte du nombre de pièces, des appareils à déplacer et des contrôles. Un pavillon ne coûte pas forcément cher si une seule pièce est touchée. Le détail figure sur la page [tarifs cafards](/tarifs/cafards).' },
    { q: 'Mon congélateur de garage peut-il abriter des cafards ?', a: 'Oui. Son moteur dégage de la chaleur, sa grille retient la poussière et personne ne le déplace. Éclairez l’arrière et le dessous avec une lampe, puis passez un papier blanc sous la grille : des grains noirs, semblables à du poivre, doivent vous alerter. Débranchez-le le temps de le déplacer, rebranchez-le aussitôt et ne pulvérisez rien dessus.' },
    { q: 'Je vis sur une péniche au Port Premier : intervenez-vous à bord ?', a: 'Oui, nous traitons les péniches habitées. Avant de venir, nous vous demandons la surface, le nombre de trappes, le mode de chauffage et une photo de la cuisine. Le gel appât convient bien aux espaces étroits. Si un produit pulvérisé est nécessaire, nous précisons avant la visite combien de temps il faudra quitter la cabine et l’aérer.' },
    { q: 'La réhabilitation d’une tour de la Croix-Blanche peut-elle déplacer des cafards ?', a: 'C’est possible lorsqu’un logement infesté est vidé ou que des cloisons sont ouvertes : les insectes cherchent un autre abri. Cela reste une hypothèse à vérifier dans chaque immeuble. Notez la date des travaux et celle de votre première observation, puis transmettez-les au bailleur. Des pièges placés sur le mur commun aideront à répondre.' },
    { q: 'Un logement neuf de Vigneux peut-il être infesté dès l’emménagement ?', a: 'Oui, si les insectes arrivent avec vos cartons ou votre électroménager. Un bâtiment récent n’a pas d’immunité. Inspectez le four, le micro-ondes et la cafetière avant de quitter l’ancien logement. Une fois installé, laissez deux pièges sous l’évier pendant un mois. S’ils se remplissent, signalez-le aussitôt au gestionnaire et envoyez-nous une image.' },
    { q: 'Les cafards viennent-ils du lac Montalbot ou de la forêt de Sénart ?', a: 'Non, la blatte des cuisines vit dans les bâtiments et arrive par un objet ou un logement voisin. Près des arbres, on rencontre d’autres insectes bruns, dont certaines blattes de plein air qui ne s’installent pas dans les placards. Une photo de dessus permet de trier. Voir aussi [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).' },
    { q: 'J’achète un réfrigérateur d’occasion à Vigneux : que vérifier avant de le rentrer ?', a: 'Retirez la grille arrière si elle se dévisse, regardez le bac d’évaporation, les joints de porte et le compartiment du moteur. Cherchez des points noirs et des étuis bruns. Demandez au vendeur s’il a eu des blattes. Au moindre indice, laissez l’appareil dehors ou renoncez : aucun prix d’ami ne compense une cuisine à traiter.' },
    { q: 'Je suis locataire HLM à l’Oly ou aux Bergeries : puis-je vous appeler directement ?', a: 'Vous pouvez nous demander un avis sur photo. Pour le traitement, prévenez d’abord votre bailleur, qui doit fournir un logement exempt d’infestation et connaît peut-être d’autres signalements dans l’immeuble. S’il nous mandate, nous intervenons à sa demande. Gardez la trace écrite de votre signalement, avec la date et les photos.' },
    { q: 'Mon épicerie est sur le boulevard Henri-Barbusse : comment éviter la fermeture ?', a: 'Un suivi régulier vous met dans une position bien plus confortable qu’une réaction de dernière minute. Le règlement (CE) 852/2004 demande des procédures contre les nuisibles. Nous posons des pièges numérotés, traitons les points positifs et rédigeons un relevé. La décision d’une administration, elle, ne dépend pas de nous et nous ne la promettons pas.' },
    { q: 'Les croquettes de mon chien attirent-elles les cafards ?', a: 'Oui, comme tout aliment laissé à l’air. Videz la gamelle le soir, rangez le sac dans un seau à couvercle et passez l’éponge sur le sol. Pendant le traitement, tenez l’animal à l’écart des points de gel. Dites-nous combien d’animaux vivent chez vous, y compris ceux en cage ou en terrarium.' },
    { q: 'Pourquoi demandez-vous depuis combien de temps j’habite là ?', a: 'Parce que la réponse change la recherche. Si vous venez d’arriver, nous regardons vos cartons, l’ancien logement et l’occupant précédent. Si vous êtes là depuis quinze ans, nous cherchons un événement récent : un appareil, une fuite, un nouveau voisin. Une date suffit parfois à écarter la moitié des pistes.' },
    { q: 'Faut-il jeter l’appareil où les cafards se sont installés ?', a: 'Pas toujours. Un petit appareil très infesté et peu coûteux peut être remplacé, à condition de l’emballer hermétiquement avant de le sortir. Un four ou un réfrigérateur se traite autour et par ses grilles d’accès. Attendez l’avis du technicien : un appareil déposé tel quel sur un palier déplace la colonie chez quelqu’un d’autre.' },
    { q: 'Mes enfants mangent partout : le traitement peut-il quand même fonctionner ?', a: 'Oui, si l’on organise quelques semaines un peu différentes. Choisissez une seule table pour les repas, passez l’aspirateur chaque soir dessous et videz les cartables. L’appât doit rester la nourriture la plus accessible pour les blattes. Montrez les points de gel aux plus grands et indiquez-nous l’âge des petits pour que nous choisissions les emplacements.' },
    { q: 'Peut-on congeler un objet pour tuer les cafards ?', a: 'Un froid intense et prolongé peut les tuer, mais nous ne vous conseillons pas de l’improviser avec un appareil électrique : la condensation l’abîmerait et la durée nécessaire est difficile à garantir chez soi. Pour un livre ou un petit objet, demandez-nous d’abord. Un simple garage froid ne suffit pas, il ralentit seulement les insectes.' },
    { q: 'J’ai mis du gel du commerce et j’en vois toujours : que s’est-il passé ?', a: 'Plusieurs causes possibles : gel posé loin du refuge, points trop rares, aérosol vaporisé dessus, aliments en libre-service. Il faut aussi laisser **sept jours ou plus** avant de voir une vraie baisse. Notez où vous l’avez mis sans le retirer, le technicien partira de là. Notre article sur [les échecs du gel anti-cafards](/blog/gel-anti-cafard-ne-marche-pas) passe chaque cause en revue.' },
    { q: 'Que se passe-t-il si j’éteins tout et que je pars une semaine ?', a: 'Pas grand-chose du côté des cafards. Une blatte trouve de l’eau dans un siphon et quelques miettes derrière un meuble. Votre absence leur laisse surtout le champ libre. Profitez-en plutôt pour programmer le traitement juste avant le départ : le gel agira dans une cuisine calme, sans vaisselle ni repas pour lui faire concurrence.' },
    { q: 'Le traitement est-il compatible avec une personne asthmatique ?', a: 'Dites-le-nous au premier appel. Les allergènes des blattes peuvent aggraver l’asthme, il est donc utile d’éliminer la colonie, puis de retirer mues et déjections à l’aspirateur. Nous privilégions l’appât, qui ne se disperse pas dans l’air. Si une pulvérisation s’impose, la personne s’absente pendant la durée indiquée, et son médecin reste le bon interlocuteur pour sa santé.' },
    { q: 'Que faire en urgence si un cafard sort du biberon ou du stérilisateur ?', a: 'Lavez et rincez tout ce qui touche la bouche du bébé, rangez-le dans une boîte fermée et changez de plan de travail. Ne vaporisez rien dans la pièce. Appelez ensuite le **07 68 07 72 19** en signalant l’âge de l’enfant : ce type d’**urgence** passe avant une observation isolée dans un garage.' },
    { q: 'Dans quelles communes autour de Vigneux-sur-Seine traitez-vous les cafards ?', a: 'De l’autre côté du fleuve, [Athis-Mons](/cafards/athis-mons), [Ablon-sur-Seine](/cafards/ablon-sur-seine) et [Villeneuve-le-Roi](/cafards/villeneuve-le-roi). Au nord-est, [Villeneuve-Saint-Georges](/cafards/villeneuve-saint-georges). Draveil et Montgeron sont aussi desservies : appelez-nous directement. La liste départementale se trouve sur la page [cafards dans l’Essonne](/cafards/essonne).' },
    { q: 'Comment obtenir un devis si je ne sais pas décrire l’insecte ?', a: 'Filmez-le dix secondes, ou photographiez l’endroit où il a disparu. Envoyez le tout par WhatsApp au **07 68 07 72 19**, avec le type de logement et la liste des appareils récents. Nous vous disons ce que nous reconnaissons, ce qui manque pour conclure, et le prix si un traitement est utile. Le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_VIGNEUX,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Vigneux-sur-Seine (91270) : la liste courte à garder sous les yeux',
      points: [
        '**À photographier** : l’insecte, l’étui ou les points noirs, puis l’appareil le plus proche.',
        '**À compter** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour un pavillon, une péniche ou un commerce ([tarifs](/tarifs/cafards)).',
        '**À retrouver** : la date d’arrivée du dernier appareil d’occasion.',
        '**À prévenir** : le bailleur ou le syndic, par écrit, si vous partagez un mur ou une gaine.',
        '**À laisser fermé** : l’aérosol et le fumigène, qui dispersent les insectes.',
        '**À attendre** : une semaine au minimum avant de juger le gel.',
        '**À conserver** : l’attestation et la garantie d’un an, avec la liste des points traités.',
      ],
    },
    barometre: 'Combien de cuisines vigneusiennes ont des cafards ? Personne ne le sait, et nous ne l’inventerons pas. Les données de cette page décrivent les logements et ceux qui y vivent. Les informations sur les insectes viennent d’universités et d’encyclopédies, listées en bas de page.',
    interventionNote: 'Plus bas, des photos de nos chantiers donnent un aperçu du travail sur place. Chez vous, pensez aux dessous d’appareils et aux charnières, que l’on oublie de regarder. Notre page [désinsectisation des cafards et blattes](/services/cafards-blattes) présente l’ensemble des techniques.',
    methodes: {
      titre: 'Réfrigérateur, trappe, joint, mur : à chaque ligne de l’inventaire sa méthode contre les cafards',
      intro: 'Une fois les refuges connus, le choix devient simple. Nous associons un outil à chaque endroit, en expliquant ce que nous écartons et pourquoi.',
      items: [
        { t: 'Autour des appareils : le traitement au gel appât', x: 'De petites gouttes près des pieds, des grilles et des fixations, sans toucher aux circuits. Les blattes mangent puis meurent plus loin. L’université de Californie juge l’appât plus performant que les pulvérisations, à condition de patienter.' },
        { t: 'Sur les joints et les carrelages : la vapeur sèche', x: 'Elle atteint des insectes et des œufs cachés dans un creux, au moment du passage. Nous l’écartons près des prises, sur le bois sensible et sur les panneaux gonflés par l’humidité.' },
        { t: 'Dans les zones basses : l’insecticide ciblé', x: 'Cave, vide technique, pied de mur de garage : une application étroite, réservée aux colonies installées ou à la blatte orientale. Le technicien indique la durée d’absence et les surfaces à ne pas laver.' },
        { t: 'Dans les réserves : les pièges collants', x: 'Ils ne règlent pas une infestation, mais ils disent si un angle est habité. Datés et numérotés, ils transforment une inquiétude en information. Nous en laissons dans les pièces que nous choisissons de ne pas traiter.' },
        { t: 'Autour des tuyaux : le colmatage final', x: 'Mastic, collerette ou mortier, une fois l’activité retombée. Dans un appartement, cette fermeture limite les échanges avec le logement voisin. Dans un pavillon, elle concerne surtout la buanderie et le garage.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre visite anti-cafards apporte à un foyer vigneusien, au-delà du produit',
      items: [
        { t: 'Un tri utile', x: 'Vous saurez quoi garder, quoi enfermer et quoi jeter. Personne ne vous demandera de vider la maison.' },
        { t: 'Des pièces épargnées', x: 'Une chambre sans trace ne reçoit aucun traitement. Un piège y suffit, et votre facture s’en ressent.' },
        { t: 'Un professionnel certifié', x: 'Le **Certibiocide** est obligatoire pour employer les produits réservés aux professionnels, et nos techniciens le détiennent.' },
        { t: 'Un interlocuteur pour le bailleur', x: 'Constat, photos et attestation sont rédigés pour être transmis tels quels à un organisme, une agence ou un syndic.' },
        { t: 'Des horaires de famille', x: 'Après l’école, après le bureau, le dimanche : le rendez-vous s’adapte et le tarif reste identique.' },
        { t: 'Un avis sincère', x: 'Si l’insecte vient du jardin, nous vous le dirons, et vous garderez votre argent.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Vigneux-sur-Seine : préparer l’inventaire des cafards sans tout déménager',
      faire: [
        'Dresser la **liste des appareils** qui restent branchés la nuit.',
        'Marquer d’un ruban les **objets arrivés** au cours des six derniers mois.',
        'Mettre **riz, farine et croquettes** dans des boîtes qui ferment.',
        'Dégager un accès au **garage, à la cave ou aux trappes** de bord.',
        'Demander aux **enfants** où ils ont vu l’insecte : ils ont l’œil.',
      ],
      eviter: [
        'Donner ou vendre un **appareil suspect** avant qu’il soit examiné.',
        'Laver à grande eau les **traces noires** autour des charnières.',
        'Empiler la **vaisselle propre** sur un meuble que nous devrons ouvrir.',
        'Ajouter de la **poudre** par-dessus un gel déjà posé.',
        'Transporter les **cartons du garage** dans les chambres.',
      ],
      note: 'Vous hésitez entre plusieurs explications ? Notre article sur [les causes des cafards en appartement](/blog/cafards-appartement-causes-solutions) les classe une par une.',
    },
    tarifsIntro: 'Le prix du traitement suit l’inventaire. Trois points à traiter dans un deux-pièces ne demandent pas le même travail qu’un pavillon avec sous-sol ou une péniche à douze trappes. Vous recevez un montant écrit avant l’intervention, contrôles éventuels inclus dans la description. Le soir et le week-end, rien ne change.',
    garantie: {
      titre: 'La garantie cafards à Vigneux-sur-Seine : douze mois, et une liste qui sert de mémoire',
      paras: [
        'Pendant **un an**, un retour des blattes dans les pièces traitées nous engage à revenir. Reprenez alors la liste remise après le traitement : l’insecte est-il apparu près d’un point déjà noté, ou près d’un objet nouveau ? Une photo et cette précision nous permettent d’arriver avec le bon matériel.',
        'Un achat d’occasion, un retour de vacances, un voisin qui s’en va : la vie continue après notre passage, et c’est normal. Ajoutez simplement une ligne avec la date. Si la source se trouve hors de chez vous, nous l’écrivons pour que le bailleur ou le syndic agisse de son côté.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants, bureaux et foyers de Vigneux-sur-Seine : tenir le registre des cafards',
      intro: 'L’Insee ne recense aucun hôtel dans la commune. L’activité à surveiller se trouve plutôt sur le boulevard, au marché et dans les deux zones d’activités, la Pierre à Mousseaux et la Fosse Montalbot.',
      items: [
        { t: 'Restaurants et vente à emporter', x: 'Friteuse, table réfrigérée, réserve de boissons : les visites se font cuisine fermée. Le relevé des pièges complète vos procédures d’hygiène ([modèle de plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Commerces alimentaires et stands de marché', x: 'Nous suivons le carton, de la livraison au départ vers le recyclage. Pour un commerçant du marché Anatole-France, le véhicule n’est pas traité, mais le local de stockage peut l’être.' },
        { t: 'Bureaux et ateliers', x: 'Réfrigérateur collectif, distributeur, tiroirs à goûter. Une personne référente relève les pièges et nous transmet une photo du résultat.' },
        { t: 'Foyers et Ehpad', x: 'Cuisine, offices et chambres sont listés avec la direction. Les horaires de soins et la fragilité des résidents décident de la méthode et de l’ordre des passages.' },
      ],
    },
    prevention: {
      titre: 'Après les cafards : cinq lignes à relire deux fois par an dans un logement de Vigneux',
      items: [
        { t: 'Le moteur du congélateur', x: 'Un coup d’aspirateur sur la grille et un regard derrière. Prévoyez-le au changement d’heure, vous n’oublierez plus.' },
        { t: 'Les cartons gardés', x: 'Remplacez-les par des bacs en plastique à couvercle. Le carton ondulé offre des fentes à la bonne taille.' },
        { t: 'Le sas des objets prêtés', x: 'Tout appareil qui revient chez vous passe une nuit sur un drap blanc, dans une pièce sans nourriture.' },
        { t: 'Les siphons oubliés', x: 'Garage, buanderie, douche d’amis : un verre d’eau chaque mois les garde fermés aux odeurs et aux insectes.' },
        { t: 'Le mot au voisin', x: 'En immeuble, un message simple au premier insecte. Celui qui se tait laisse à la colonie le temps de changer d’appartement.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Vigneux-sur-Seine (91270) : ce qui passe en premier sur la liste',
      paras: [
        'Un nourrisson, une personne malade, un commerce alimentaire, des insectes visibles en plein jour : voilà les **urgences** que nous plaçons en tête. En nous appelant, dites d’abord qui est exposé, ensuite où se trouvent les blattes. Protégez les aliments et les biberons, fermez la pièce, gardez un insecte dans un pot.',
        'Le **07 68 07 72 19** est ouvert toute la semaine, dimanche compris. L’**exterminateur** commence par la zone qui ne peut pas attendre, puis complète l’inventaire du reste du logement. Vous gardez une trace écrite de ce premier traitement et de ce qui reste programmé.',
      ],
    },
    mairieNote: 'La mairie de Vigneux-sur-Seine ne prend pas en charge les cafards d’un logement privé. Adressez-vous au **bailleur**, à l’organisme HLM ou au **syndic**. Si un immeuble se dégrade et que vos courriers restent sans effet, le service municipal chargé de l’hygiène peut être saisi, dossier et photos à l’appui.',
  },
}

export default fiche
