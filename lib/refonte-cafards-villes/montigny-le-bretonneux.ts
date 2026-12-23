// Cafards à Montigny-le-Bretonneux (78180) : page refondue le 23/12/2026, écrite pour la ville.
// Faits : geo.api.gouv.fr (78423), Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/montigny-le-bretonneux.txt).
// Écartés par prudence : entreprises, centres commerciaux et architectes nommés, taux de logements sociaux, étymologie.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('78423', 'Montigny-le-Bretonneux')
const INSEE = { label: 'Insee, dossier complet, Montigny-le-Bretonneux (78423) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78423' }
const WIKI_MONTIGNY = wiki('Montigny-le-Bretonneux', 'ville nouvelle, neuf quartiers, gare, étudiants et emplois, bassin de la Sourderie')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Montigny-le-Bretonneux a poussé d’un coup : 229 résidences principales en 1968, 9 855 en 1990. Des milliers de logements y ont donc à peu près le même âge, et peuvent réclamer les mêmes réparations. Studio d’étudiant, chambre d’hôtel, salle de pause ou pavillon du Manet, nous adaptons le traitement des cafards à l’usage du lieu.',
  societe: {
    titre: 'Société de désinsectisation à Montigny-le-Bretonneux (78180) : une ville récente, des cafards bien actuels',
    paras: [
      'On associe facilement la blatte aux vieux immeubles. À Montigny, c’est le récent qui domine : **67 %** des résidences principales datent de 1971 à 1990, et seulement 1,3 % d’avant 1919 (Insee, 2023). Or un bâtiment de quarante ans peut offrir tout ce qu’une colonie recherche : des gaines, des doublages, des trappes de visite, des appareils encastrés. L’insecte ne lit pas la date sur la façade.',
      'La ville a une autre particularité, elle vit à plusieurs vitesses. On y dort, on y étudie, on y travaille, on y passe une nuit entre deux trains. Notre **société de désinsectisation** commence par là : qui utilise la pièce, à quelle heure, et qui a la clé ? Un bureau vide à dix-neuf heures et un studio occupé jour et nuit n’acceptent ni le même calendrier, ni la même méthode.',
      'Au départ de **Saint-Maurice**, l’A86 et la N 12 nous mènent à Montigny tous les jours, week-end inclus, et le tarif ne bouge pas après dix-huit heures. Vous cherchez un autre nuisible ? Voici nos pages [punaises de lit à Montigny-le-Bretonneux](/punaises-de-lit/montigny-le-bretonneux), [souris à Montigny-le-Bretonneux](/souris/montigny-le-bretonneux), [dératisation à Montigny-le-Bretonneux](/deratisation/montigny-le-bretonneux) et [fourmis à Montigny-le-Bretonneux](/fourmis/montigny-le-bretonneux).',
    ],
  },
  chiffres: [
    { valeur: '9 755', texte: 'résidences principales achevées à Montigny entre 1971 et 1990, sur 14 569 datées. À cet âge, un joint de baignoire ou une traversée de tuyau mérite un regard neuf.', source: INSEE },
    { valeur: '565', texte: 'chambres réparties dans 7 hôtels. Un voyageur ne signale pas toujours un insecte à la réception : la surveillance doit exister avant la remarque.', source: INSEE },
    { valeur: '13 à 16 mm', texte: 'pour une blatte germanique adulte, de quoi tenir sur l’ongle du pouce. Elle vit à l’intérieur, dans l’ancien comme dans le récent.', source: WIKI_GERMANIQUE },
    { valeur: '18 à 50 œufs', texte: 'selon les femelles, dans un seul étui de blatte germanique, avec une trentaine en général. D’où l’intérêt d’agir au premier insecte plutôt qu’au dixième.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Étudier, travailler, habiter, se réunir : les cafards de Montigny-le-Bretonneux selon l’usage des lieux',
    intro: 'Montigny est faite de neuf quartiers aux rôles bien séparés. Nous en avons retenu cinq, chacun pour une activité, parce que c’est elle qui décide de l’heure de passage et de l’endroit où poser le premier piège.',
    zones: [
      {
        nom: 'Étudier : le canal et le quartier Saint-Quentin',
        texte: 'Autour du canal, bâtiments universitaires, immeubles et commerces forment le centre de la ville nouvelle. Un studio y rassemble bureau, lit et plaques de cuisson. La colonie n’a pas besoin d’aller loin, nous non plus : le réfrigérateur sous le plan de travail, le bloc kitchenette, la gaine de la salle d’eau. Nous convenons d’un horaire entre deux cours et laissons une consigne d’une page, que l’on peut afficher au-dessus de l’évier.',
        photo: photoVille('montigny-le-bretonneux', 'canal.jpg', 'Le canal du quartier Saint-Quentin à Montigny-le-Bretonneux, ses gradins de pierre, deux grands anneaux d’acier et des immeubles modernes', 'Le **canal du quartier Saint-Quentin** : dans un studio, tout se joue autour du bloc kitchenette.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bassin_Montigny-le-Bretonneux.jpg'),
      },
      {
        nom: 'Travailler : la gare et le Pas du Lac',
        texte: 'RER C, lignes N et U : la gare dessert des plateaux de bureaux où l’on déjeune parfois devant l’écran. Le Pas du Lac, au nord, regroupe la principale zone d’entreprises. Dans ces locaux, le cafard s’installe là où personne n’est responsable du ménage : dessous de distributeur, tiroir collectif, local de la machine à café. Nous venons quand les équipes sont parties et nous rendons un plan des pièges numérotés.',
        photo: photoVille('montigny-le-bretonneux', 'gare.jpg', 'Les voies et les immeubles de bureaux de la gare de Saint-Quentin-en-Yvelines', 'Les bureaux près de la **gare de Saint-Quentin-en-Yvelines** : la salle de pause est la première pièce contrôlée.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Saint-Quentin-en-Yvelines_2013_-_08.jpg'),
      },
      {
        nom: 'Habiter ensemble : la Sourderie et les Arcades du Lac',
        texte: 'Les immeubles à colonnes des Arcades du Lac plongent dans le bassin de la Sourderie, le quartier le plus peuplé de la ville. L’eau du bassin attire le regard, mais elle ne livre pas de blattes au troisième étage. Dans un appartement, nous nous intéressons à la salle de bains, au tablier de baignoire et à la gaine technique, quand il y en a une. Le voisin qui partage cette gaine est le premier à prévenir.',
        photo: photoVille('montigny-le-bretonneux', 'arcades-lac.jpg', 'Les immeubles ocre à colonnes des Arcades du Lac à Montigny-le-Bretonneux, leur pied plongeant dans le bassin de la Sourderie', 'Les **Arcades du Lac** : la gaine technique nous intéresse plus que le plan d’eau.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Arcades_du_Lac_05.jpg'),
      },
      {
        nom: 'Habiter un vieux mur : le Village et Saint-Martin',
        texte: 'L’église, l’ancienne mairie-école, le château de la Couldre : le Village est le secteur le plus ancien de la commune. Les logements d’avant 1919 y sont l’exception, avec **183 résidences principales** pour toute la ville. Dans une maison de cet âge, nous regardons si une cave existe, si elle est ventilée et par où sort l’eau de la cuisine. La blatte orientale y est une hypothèse sérieuse, plus qu’ailleurs dans Montigny.',
        photo: photoVille('montigny-le-bretonneux', 'saint-martin-porche.jpg', 'L’église Saint-Martin de Montigny-le-Bretonneux, son clocher de pierre à horloge et son porche couvert d’un auvent en bois', 'L’**église Saint-Martin** : dans une maison ancienne du Village, l’inspection commence par le bas.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montigny-le-Bretonneux_2012_080.jpg'),
      },
      {
        nom: 'Se réunir et rentrer chez soi : le Manet et ses pavillons',
        texte: 'La ferme du Manet accueille aujourd’hui spectacles et congrès, au milieu d’un quartier en grande partie pavillonnaire. Une réception, c’est un traiteur, des caisses et des restes en fin de soirée ; un pavillon, c’est une cuisine, un cellier et un garage. Pour les deux, notre question est identique : où dorment les emballages ? La réponse désigne en général le premier endroit où placer un piège.',
        photo: photoVille('montigny-le-bretonneux', 'ferme-manet-logis.jpg', 'Le logis de la ferme du Manet à Montigny-le-Bretonneux, une maison claire à deux étages devant une cour bordée de bornes', 'La **ferme du Manet** : après un événement, l’office et les caisses vides se contrôlent avant les salles.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montigny-le-Bretonneux_Ferme_du_Manet_08.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fiche d’identité des cafards de Montigny-le-Bretonneux, en quatre clichés',
    intro: 'Que vous soyez étudiant, parent ou gestionnaire, personne ne vous demande d’être entomologiste. Ces quatre fiches vous évitent les hésitations ; et si un doute demeure, votre photo nous suffit.',
    items: [
      {
        nom: 'Fiche 1 : blatte germanique, adulte',
        texte: 'Taille : **13 à 16 mm**. Couleur : brun clair. Signe particulier : **deux bandes foncées** derrière la tête. Domicile : l’intérieur chauffé, de la cuisine à la salle de bains. Dans une ville dont le parc est surtout composé d’appartements, c’est elle que nous nous attendons à trouver. Elle a des ailes, mais préfère courir.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : claire, fine, à l’aise dans un immeuble des années 1980.' },
      },
      {
        nom: 'Fiche 2 : blatte orientale, adulte',
        texte: 'Taille : **18 à 29 mm**. Couleur : marron foncé à noire, brillante. Signe particulier : une démarche lente et aucun vol. Domicile : cave, égout, canalisation. À Montigny, on y pense dans un sous-sol, un local technique ou une maison ancienne. Un seul individu près d’une bonde invite à vérifier le siphon avant de parler d’invasion.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : plutôt parking et local technique que placard de cuisine.' },
      },
      {
        nom: 'Fiche 3 : l’étui d’œufs',
        texte: 'Taille : environ **6 mm**. Forme : un petit sac à main brun et strié. Propriétaire : la femelle germanique, qui ne le lâche qu’aux derniers instants, après une trentaine de jours. Où le trouver : fond de tiroir, dos de meuble, charnière. Un aspirateur sans sac peut le garder intact, videz donc le bac dehors et fermez la poubelle ([les oothèques expliquées](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** : à ramasser et à jeter dans un sac fermé, jamais à laisser au fond d’un tiroir.' },
      },
      {
        nom: 'Fiche 4 : la nymphe',
        texte: 'Taille : **3 mm** à la naissance. Couleur : sombre. Signe particulier : pas d’ailes, une vitesse surprenante. Domicile : à quelques dizaines de centimètres de l’étui vide. Dans une salle de pause, on la remarque sous la cafetière ; dans un studio, derrière le micro-ondes. Voir plusieurs tailles ensemble signifie que la reproduction dure depuis un moment ([du bébé à l’adulte](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_JEUNES, legende: 'Les **nymphes** : des tailles mélangées indiquent plusieurs éclosions successives.' },
      },
    ],
  },
  local: {
    titre: 'Une ville bâtie en vingt ans : ce que cela change pour les cafards de Montigny-le-Bretonneux',
    paras: [
      'De **229** résidences principales en 1968 à **4 449** en 1982, puis **9 855** en 1990 : la commune a changé d’échelle en une génération. Conséquence pratique, des ensembles entiers peuvent arriver en même temps à l’âge des remplacements. On change la robinetterie, on refait la salle de bains, on pose une cuisine neuve. À chaque fois, quelqu’un ouvre un passage. Demandez à votre artisan de le refermer, puis prenez-le en photo : le prochain technicien vous remerciera.',
      'Les petits logements progressent vite, de **841** résidences principales d’une pièce en 2012 à **1 545** en 2023. D’après Wikipédia, le nord de la ville concentre 15 000 étudiants et 40 000 emplois. Des bagages arrivent en septembre, repartent en juin, et avec eux des plaques chauffantes, des bouilloires et des caisses prêtées. Aucun de ces objets n’est coupable d’avance. Il suffit de les regarder à la lumière avant de les ranger.',
      'Une autre évolution se lit dans les âges : les habitants de 65 à 79 ans étaient 1 949 en 2012, ils sont **4 026** en 2023. Une personne qui vit seule depuis longtemps dans son pavillon ne voit pas forcément un insecte de trois millimètres, ni n’ose en parler. Si vous rendez visite à un parent, jetez un œil sous l’évier et derrière le grille-pain. Le sujet s’aborde mieux avec une photo qu’avec une remarque.',
      'Enfin, **39,1 %** des ménages se composent d’une seule personne (5 730 sur 14 667). Une cuisine peu utilisée semble à l’abri, mais elle reste chaude, avec un moteur qui ronronne et un paquet de riz entamé. Un colocataire absent la semaine, un cadre en déplacement, un étudiant rentré chez ses parents : les blattes profitent de ces silences. Un piège daté surveille à votre place ([cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Montigny-le-Bretonneux (78180) : qui fait quoi, vous et nous',
    etapes: [
      { t: 'Vous signalez, nous identifions', x: 'De votre côté : une photo, la surface et l’usage du lieu. Du nôtre : le nom de l’espèce, une première hypothèse et un devis gratuit. Un T1 ou un T2 se traite **dès 120 € TTC**. Un pavillon, un hôtel ou un plateau de bureaux reçoit un chiffrage sur devis ([barème des traitements cafards](/tarifs/cafards)).' },
      { t: 'Vous ouvrez, nous inspectons', x: 'De votre côté : l’accès à la gaine, au local technique ou au garage, avec les badges nécessaires. Du nôtre : une recherche à la lampe dans les appareils encastrés, les coffres et les faux plafonds accessibles, puis la pose de pièges numérotés sur un plan.' },
      { t: 'Vous laissez en place, nous traitons', x: 'De votre côté : ne rien déplacer de la pièce touchée. Du nôtre : **gel appât** près des refuges, **vapeur sèche** sur les surfaces délicates et, pour une colonie étendue, **insecticide professionnel** appliqué par un technicien titulaire du **Certibiocide**.' },
      { t: 'Vous observez, nous concluons', x: 'De votre côté : une photo des pièges si quelque chose bouge. Du nôtre : les contrôles inscrits au devis, le rebouchage des passages accessibles, l’attestation. Les pièces traitées profitent d’une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Montigny-le-Bretonneux (78180) : cinq situations types, badge ou clé en main',
    cas: [
      { t: 'Imaginons un studio rendu en juin', x: 'L’étudiant est parti, le suivant arrive à la fin du mois d’août. Le bailleur découvre des points noirs dans le bloc kitchenette. L’été est un bon créneau : le réfrigérateur est débranché, déplacé, traité, et les pièges travaillent tranquillement jusqu’à la remise des clés.' },
      { t: 'Imaginons une chambre d’hôtel signalée à minuit', x: 'La réception change le client de chambre et ferme la porte sans rien pulvériser. Le lendemain, nous contrôlons la salle d’eau, le minibar et les deux chambres voisines. Si l’insecte venait d’une valise, l’affaire s’arrête vite. S’il venait de la gaine, l’étage entier est suivi.' },
      { t: 'Imaginons une salle de pause pour deux cents salariés', x: 'Trois micro-ondes, un distributeur, un évier. Les blattes logent dans l’habillage du distributeur, dont le gestionnaire garde la clé. Nous coordonnons la date, posons du gel dans le socle, puis affichons une règle simple : aucun aliment ouvert dans les tiroirs pendant un mois.' },
      { t: 'Imaginons une cuisine d’origine au Plan de l’Église', x: 'Le pavillon et ses meubles ont le même âge, et le caisson de l’évier touche presque le sol. Une grille d’aération découpée dans la plinthe sert d’entrée. Nous traitons derrière, puis nous conseillons une grille à mailles fines, bien moins coûteuse qu’une cuisine neuve.' },
      { t: 'Imaginons un parking souterrain et ses gros insectes', x: 'Des **blattes orientales** sont vues près d’un siphon de sol, au dernier niveau. Le conseil syndical craint pour les appartements. Pièges à chaque niveau, traitement des bords et des regards, remise en eau du siphon : les étages ne sont traités que si une capture le justifie.' },
    ],
  },
  quiPaie: {
    titre: 'Studio meublé, pavillon, bureaux : la prise en charge des cafards à Montigny-le-Bretonneux',
    paras: [
      'Un studio loué, même pour une année d’études, reste un logement. S’il s’agit d’une résidence principale, l’article 6 de la loi du 6 juillet 1989 demande au bailleur de le remettre **exempt de toute infestation d’espèces nuisibles et parasites**. Montigny compte **6 320 ménages locataires** (Insee, 2023). À l’entrée, ouvrez les placards et photographiez-les ; en cours de bail, envoyez un signalement daté dès la première blatte. Pour un contrat particulier (foyer, résidence avec services), relisez d’abord vos conditions.',
      'Les **8 165 propriétaires occupants** paient le traitement de leur logement et choisissent leur prestataire. En immeuble, ils gagnent à alerter aussi le **syndic**, qui a la main sur les gaines, les halls et les parkings. D’après service-public.fr, la désinsectisation des parties communes peut être répercutée sur les locataires au titre des charges récupérables : demandez à voir la ligne correspondante.',
      'Pour des bureaux ou un commerce, c’est le bail professionnel qui répartit les obligations entre propriétaire et exploitant. Et si deux parties ne s’entendent pas sur un logement ? L’**ADIL** délivre une information juridique gratuite, et un **conciliateur de justice** peut les réunir sans imposer de solution. Le loyer, lui, continue de courir. Nos attestations décrivent des faits, ce qui sert tout le monde ([nuisibles : qui paie en location ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un studio infesté de cafards à Montigny-le-Bretonneux ?', a: 'Le traitement d’un studio ou d’un deux-pièces commence à **120 € TTC**. Le devis, gratuit, précise le montant et ce qu’il comprend, surtout si l’infestation est étendue. Si vous êtes étudiant et locataire, parlez-en d’abord au bailleur : la dépense peut lui revenir.' },
    { q: 'Mon immeuble date des années 1980 : est-il trop récent pour avoir des cafards ?', a: 'Non. La blatte germanique se moque de l’ancienneté, elle a besoin de chaleur, d’eau et d’une fente. Un immeuble de cette époque peut lui offrir des gaines et des coffres où circuler. Nous cherchons donc les trappes de visite, qui permettent d’y placer un appât sans rien casser.' },
    { q: 'Les Arcades du Lac ont les pieds dans l’eau : cela favorise-t-il les blattes ?', a: 'Nous n’avons aucun élément pour le dire. Le bassin attire des moucherons et des oiseaux, tandis que les blattes d’intérieur cherchent un appareil tiède. Si votre cave ou votre local est humide, faites-le contrôler ; sinon, regardez plutôt la salle de bains et la cuisine.' },
    { q: 'Je gère un hôtel près de la gare : comment intervenir sans alerter les clients ?', a: 'Nos techniciens peuvent venir en milieu de journée, entre les départs et les arrivées, avec un matériel peu encombrant. Nous passons par l’entrée que vous choisissez. Les chambres traitées au gel sont remises en location selon nos consignes écrites, étage par étage.' },
    { q: 'Des blattes dans nos bureaux du Pas du Lac : faut-il fermer le plateau ?', a: 'En général, non : nous traitons la salle de pause et ses abords après le départ des équipes. Le gel ne demande pas d’évacuation prolongée. Une pulvérisation se programme un vendredi soir, pour laisser le local vide puis aéré avant la reprise.' },
    { q: 'Mon fils arrive dans un studio à Saint-Quentin : que vérifier le premier jour ?', a: 'L’intérieur du bloc kitchenette, le dos du petit réfrigérateur, le haut des placards et la grille de la salle d’eau. Prenez des photos datées, même si tout est propre. Laissez un piège collant pendant deux semaines : c’est l’état des lieux le plus honnête.' },
    { q: 'Le quartier des Prés est-il plus concerné que les autres ?', a: 'Aucune donnée publique ne le montre, et nous ne classons pas les quartiers. Dans un ensemble de logements collectifs, le voisinage compte davantage que l’adresse. Si vous trouvez des blattes, demandez au gardien ou au bailleur si d’autres signalements ont été faits dans la même entrée.' },
    { q: 'Ma maison du Manet donne sur les bois : cet insecte brun est-il un cafard ?', a: 'Pas nécessairement, car des espèces de lisière entrent par les fenêtres ouvertes. Regardez s’il a deux bandes sombres derrière la tête. S’il s’endort au soleil sur votre rideau, ce n’est pas une blatte de cuisine ([les sosies du cafard](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Traitez-vous une salle après une réception, au Manet ou ailleurs ?', a: 'Oui, s’il s’agit d’un local professionnel et que des insectes ont été vus. Nous contrôlons l’office, les réserves et les points d’eau une fois la salle vidée. Demandez au traiteur de reprendre toutes ses caisses : elles peuvent repartir avec le problème, ou l’avoir apporté.' },
    { q: 'La VMC peut-elle faire circuler les cafards d’un appartement à l’autre ?', a: 'Les conduits et les gaines peuvent servir de chemin, surtout près des cuisines. Dépoussiérez la bouche, mais ne la bouchez jamais : le logement a besoin de respirer. Une grille fine adaptée et un traitement dans la gaine donnent un meilleur résultat qu’un ruban adhésif.' },
    { q: 'Puis-je dormir dans mon studio la nuit qui suit le traitement ?', a: 'Avec du gel seul, oui, en respectant les points indiqués. Avec une pulvérisation, il faut attendre la fin du délai donné par le technicien et bien aérer. Dans une pièce unique, nous préférons donc le gel et la vapeur sèche, pour ne pas vous envoyer dormir ailleurs.' },
    { q: 'Un ordinateur ou une imprimante peut-il abriter des blattes ?', a: 'Oui, si la machine reste allumée et que l’on mange à proximité. N’y pulvérisez aucun produit. Éteignez-la, posez un piège dessous et un autre derrière, puis montrez-nous les captures. L’appât est placé dans le mobilier, pas dans le boîtier.' },
    { q: 'Faut-il prévenir tous les étudiants d’une même résidence ?', a: 'Un message collectif est utile dès que deux logements sont touchés. Il doit rester neutre : ce que l’on a vu, où le signaler, ce qu’il ne faut pas vaporiser. Le gestionnaire obtient ainsi une carte des foyers, et le traitement se fait par groupes de studios voisins.' },
    { q: 'Mes parents âgés ont des cafards : comment organiser la visite ?', a: 'Avec un proche présent ou joignable au téléphone. Nous expliquons chaque geste, sans faire porter de charge à la personne. Le gel est déposé hors de vue et de portée, et les consignes tiennent en trois lignes sur le réfrigérateur. Rien à vider, rien à laver avant.' },
    { q: 'J’ai utilisé un aérosol hier soir : dois-je vous le dire ?', a: 'Oui, c’est même la première information utile. L’aérosol repousse les insectes et peut souiller les surfaces où nous voulions poser l’appât. Le technicien choisira d’autres emplacements ou fera nettoyer une zone. Mieux vaut un détail de trop qu’un traitement qui part de travers.' },
    { q: 'Quelles preuves garder pour l’assurance ou le bailleur ?', a: 'Des photos datées, les courriels échangés, un insecte dans un sachet et notre attestation. Pour l’assurance, vérifiez votre contrat, car nous ne pouvons pas vous dire ce qu’il couvre. Pour le bailleur, un dossier court et chronologique est le plus efficace.' },
    { q: 'Après combien de temps ne verra-t-on plus aucun cafard ?', a: 'Comptez au moins **sept jours** pour un recul net avec le gel, puis plusieurs semaines pour les derniers-nés. Les apparitions s’espacent avant de cesser. Si le nombre remonte après un mois, c’est le signe d’une source voisine : prévenez-nous, la garantie est là pour cela.' },
    { q: 'Proposez-vous un rendez-vous d’urgence le dimanche à Montigny-le-Bretonneux ?', a: 'Oui, le dimanche fait partie de nos jours ouvrés, au même tarif. Pour une **urgence** en hôtel, en restauration ou auprès d’un bébé, donnez l’information dès les premiers mots au **07 68 07 72 19**. Nous vous annonçons un horaire réaliste, quitte à commencer par un conseil à distance.' },
    { q: 'Dans quelles communes voisines traitez-vous les cafards ?', a: 'À l’ouest, la limite de commune mène à [Trappes](/cafards/trappes), qui a sa page. Nous venons aussi à Guyancourt, à Voisins-le-Bretonneux et à Saint-Cyr-l’École. Un peu plus loin, consultez [cafards à Versailles](/cafards/versailles) ou la page du département, [cafards dans les Yvelines](/cafards/yvelines).' },
    { q: 'Comment réserver un passage si le logement est géré par une agence ?', a: 'Donnez-nous le contact de l’agence en même temps que vos photos, au **07 68 07 72 19** ou sur WhatsApp. Nous lui adressons le devis et fixons la date avec la personne qui détient les clés. Vous recevez la même information, pour savoir quand la porte sera ouverte.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_MONTIGNY,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Montigny-le-Bretonneux (78180) : votre situation en une ligne',
      points: [
        '**Vous louez un studio** : photos datées, message au bailleur, traitement dès 120 € TTC ([grille complète](/tarifs/cafards)).',
        '**Vous possédez un appartement** : votre logement d’abord, la gaine avec le syndic ensuite.',
        '**Vous habitez un pavillon** : cuisine, cellier, garage, sur devis gratuit.',
        '**Vous dirigez un hôtel** : contrôle par étage, discret, avec un relevé écrit.',
        '**Vous gérez des bureaux** : passage le soir ou le samedi, plan des pièges fourni.',
        '**Vous avez déjà pulvérisé** : dites-le-nous, le choix du traitement en dépend.',
        '**Dans tous les cas** : attestation, garantie d’un an, réponse 7j/7 en urgence.',
      ],
    },
    barometre: 'Une ville jeune, des studios en hausse, des hôtels : ces constats viennent de l’Insee et de Wikipédia, et ils décrivent Montigny, pas ses insectes. Aucune administration ne publie de décompte des blattes par commune. Les repères sur la vie de l’insecte, eux, sont tirés de Wikipédia et de travaux universitaires dont vous trouverez les adresses en fin de page.',
    interventionNote: 'La suite de la page montre des clichés de nos chantiers en Île-de-France, avec des appareils et des meubles semblables aux vôtres. Pour une présentation complète du service, lisez [notre intervention contre les cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Quelle méthode contre les cafards à Montigny-le-Bretonneux, d’après la pièce et ses horaires ?',
      intro: 'Une pièce que l’on peut fermer un week-end et une pièce où l’on dort ce soir n’ont pas les mêmes contraintes. L’horaire guide donc le choix du traitement autant que l’insecte.',
      items: [
        { t: 'Pièce occupée jour et nuit : le gel appât', x: 'Il ne demande ni déménagement ni longue absence. Déposé dans les fentes d’un bloc kitchenette, il agit pendant que vous vivez à côté. L’université de Californie le donne plus performant que les pulvérisations.' },
        { t: 'Pièce libre deux heures : la vapeur sèche', x: 'Chambre d’hôtel entre deux clients, salle de bains de famille : on chauffe joints, coffres et charnières, on laisse sécher, on rend la clé. Aucun insecticide n’est déposé lors de cette étape.' },
        { t: 'Pièce vide tout un soir : l’insecticide professionnel', x: 'Réservé aux infestations étendues, il s’applique dans les fissures d’un local fermé, par un technicien **Certibiocide**. La réouverture se fait après le délai prescrit et une aération complète.' },
        { t: 'Pièce que personne ne surveille : le piège numéroté', x: 'Parking, local serveur, archives, réserve : une plaque collante datée y fait la ronde. Son relevé montre si l’activité baisse et déclenche une visite quand il le faut.' },
        { t: 'Pièce en travaux : le colmatage', x: 'Cloison ouverte, meuble déposé, tuyau à nu : c’est l’occasion de fermer les traversées avec un matériau adapté. Une heure d’artisan à ce moment-là vaut mieux qu’une recherche à l’aveugle plus tard.' },
      ],
    },
    pourquoi: {
      titre: 'Six engagements de notre société de désinsectisation à Montigny-le-Bretonneux',
      items: [
        { t: 'Respecter vos horaires', x: 'Cours, réunions, arrivées de clients : nous bâtissons la visite autour, y compris tôt le matin ou un dimanche.' },
        { t: 'Rester discrets', x: 'Pas de discussion dans le hall, un matériel compact, un échange avec la seule personne que vous désignez.' },
        { t: 'Rendre des documents lisibles', x: 'Plan des pièges, relevé, attestation : une page chacun, sans vocabulaire de laboratoire.' },
        { t: 'Employer du personnel certifié', x: 'La certification **Certibiocide** conditionne l’usage des produits professionnels, et nos techniciens la détiennent.' },
        { t: 'Dire ce qui dépend de vous', x: 'Un tiroir à vider, une bouilloire à déplacer, un syndic à prévenir : vous repartez avec une liste courte.' },
        { t: 'Assumer le résultat', x: 'Pendant un an, un retour dans une pièce traitée nous fait revenir, sans que vous ayez à argumenter.' },
      ],
    },
    attente: {
      titre: 'D’ici au rendez-vous à Montigny-le-Bretonneux : gestes utiles et gestes à oublier',
      faire: [
        'Prévenir la personne qui a les **badges** et les clés du local technique.',
        'Ranger les **biscuits de bureau** dans une boîte à couvercle.',
        'Laisser le **réfrigérateur** à sa place et dégager ses côtés.',
        'Prendre en photo la **trappe de la gaine**, porte ouverte.',
        'Noter la date d’**arrivée du dernier appareil** ou du dernier colis volumineux.',
      ],
      eviter: [
        'Obstruer la **bouche de VMC** avec un chiffon.',
        'Prêter votre **micro-ondes** au voisin pendant l’épisode.',
        'Envoyer un message alarmant à **toute la résidence** avant l’identification.',
        'Vaporiser un **insecticide** sur un clavier ou une multiprise.',
        'Quitter le **studio** en été sans avoir vidé la poubelle.',
      ],
      note: 'Un petit insecte clair vous intrigue depuis des semaines ? Notre article [petit cafard marron clair](/blog/petit-cafard-marron-clair) vous aide à trancher.',
    },
    tarifsIntro: 'Deux critères font varier un devis à Montigny : le nombre de pièces à traiter et le temps pendant lequel on peut y accéder. Les T1 et les T2 entrent dans le prix de départ. Hôtels, plateaux de bureaux et pavillons reçoivent une proposition écrite, gratuite, avec les visites prévues.',
    garantie: {
      titre: 'Cafards et garantie d’un an à Montigny-le-Bretonneux : même si l’occupant change',
      paras: [
        'Un studio peut changer de locataire deux fois en douze mois. Notre garantie suit les pièces traitées, pas le nom sur la boîte aux lettres : transmettez l’attestation au nouvel arrivant ou à l’agence. **Pendant un an**, un signalement avec photo déclenche un contrôle et, si le foyer a repris, un nouveau traitement.',
        'Il reste un cas à part, celui d’un appareil infesté apporté après notre passage. Nous le vérifions sans polémique, à partir des pièges : des captures concentrées autour d’un réfrigérateur arrivé la semaine précédente parlent d’elles-mêmes. L’important est de traiter vite, avant que la gaine ne soit atteinte.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, restauration : organiser la lutte contre les cafards à Montigny-le-Bretonneux',
      intro: 'Avec **7 hôtels** et la principale zone d’entreprises au Pas du Lac, la ville reçoit chaque jour des personnes qui n’y habitent pas. Côté cuisine, le règlement (CE) n° 852/2004 oblige les exploitants à prévoir une procédure contre les nuisibles. Côté bureaux, c’est le bon sens qui commande.',
      items: [
        { t: 'Hôtels', x: 'Un étage par visite, une fiche par chambre contrôlée, et un code couleur pour la gouvernante : libre, à surveiller, à traiter.' },
        { t: 'Restauration collective et restaurants', x: 'Laverie, chariots, quai de livraison, zone de tri : la chaîne est suivie dans l’ordre du service ([préparer son plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Bureaux et coworking', x: 'Contrôle des kitchenettes et des casiers hors présence, relevé envoyé au responsable du site, passages espacés selon les captures.' },
        { t: 'Résidences, foyers et Ehpad', x: 'Appartements témoins, offices, laverie : le calendrier se construit avec la direction, et le gel reste hors d’atteinte des résidents.' },
      ],
    },
    prevention: {
      titre: 'Emménager, déménager, voyager : cinq bonnes habitudes contre les cafards à Montigny-le-Bretonneux',
      items: [
        { t: 'À l’arrivée', x: 'Inspectez le réfrigérateur fourni avant d’y ranger quoi que ce soit, grille arrière comprise.' },
        { t: 'Au quotidien', x: 'Une seule zone de repas dans le studio ou au bureau : les miettes se nettoient mieux quand elles tombent au même endroit.' },
        { t: 'À la réception d’un colis', x: 'Ouvrez, déballez, aplatissez, descendez. Le carton n’a aucune raison de devenir une étagère.' },
        { t: 'Avant les vacances', x: 'Videz la poubelle, fermez les bondes et laissez un piège daté sous l’évier. Vous lirez son verdict au retour.' },
        { t: 'Au départ', x: 'Nettoyez derrière les appareils et signalez tout insecte à l’agence. Le locataire suivant fera peut-être la même chose pour vous ailleurs.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Montigny-le-Bretonneux (78180) : la nuit, l’hôtel, l’examen du lendemain',
      paras: [
        'On ne révise pas bien avec des blattes sur le bureau, et l’on ne loue pas une chambre où l’une d’elles vient de passer. Si vous vivez une **urgence**, isolez la pièce, gardez un insecte sous un verre retourné et prévenez la personne responsable du bâtiment. Ce témoin vaut toutes les descriptions.',
        'Le **07 68 07 72 19** fonctionne tous les jours, soirée comprise. Dites-nous l’heure à laquelle la pièce doit resservir : l’**exterminateur** choisit le traitement en fonction de ce délai, gel et vapeur s’il est court, pulvérisation si le local peut rester fermé.',
      ],
    },
    mairieNote: 'La mairie de Montigny-le-Bretonneux n’est pas chargée d’éliminer les cafards d’un studio, d’un hôtel ou d’un pavillon. Contactez l’**agence** ou le bailleur en location, le **syndic** pour la gaine et le parking. Si un immeuble se dégrade sans que personne ne réagisse, le service municipal compétent peut recueillir votre signalement.',
  },
}

export default fiche
