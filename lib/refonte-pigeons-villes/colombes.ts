// Dépigeonnage à Colombes (26/12/2026). Angle : la maison individuelle, du toit au jardin, dans la première commune pavillonnaire de la petite couronne.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/colombes.txt et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('92025', 'Colombes')
const INSEE = { label: 'Insee, dossier complet, Colombes (92025), RP 2023 : types de logement et statut d’occupation', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92025' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Cinq heures du matin, ça roucoule dans la gouttière. À huit heures, la voiture est constellée de blanc. Dans un pavillon, pas de gardien ni de syndic à prévenir : le toit, c’est vous. À Colombes, nous montons voir ce que vous ne voyez pas du jardin, nous nettoyons, et nous fermons la maison aux pigeons.',
  societe: {
    titre: 'Société de dépigeonnage à Colombes (92700) : une maison, quatre façades, un seul décideur',
    paras: [
      'Une maison se défend autrement qu’un appartement. Elle a un faîtage, deux pentes, des gouttières, un garage, un auvent, une lucarne, parfois une véranda. Chaque élément est à portée d’aile. L’avantage, c’est que personne n’a besoin de voter : **vous décidez, nous intervenons**. Notre **société de dépigeonnage** traite les toitures comme les balcons, avec un accès étudié au devis et une nacelle si le terrain le permet et l’exige.',
      'Le bâti de Colombes s’y prête. La ville est présentée comme la **première commune pavillonnaire de la petite couronne**, avec des rues de maisons au Plateau, autour de la rue Saint-Denis ou de la Petite-Garenne. Mais elle a aussi ses grands ensembles au nord et ses immeubles serrés contre les gares. Cette page leur réserve une place, car un oiseau chassé d’un toit regarde celui d’à côté.',
      'Basés à **Saint-Maurice**, nous passons à Colombes le jour qui vous arrange, week-end compris, sans rallonge sur la facture. Pendant que vous faites le tour du jardin, jetez un regard aux arbres et à l’abri : un va-et-vient d’insectes au même endroit relève plutôt de notre page [nid de guêpes à Colombes](/destruction-nid-guepes/colombes).',
    ],
  },
  chiffres: [
    { valeur: '9 312', texte: 'maisons recensées à Colombes en 2023, près d’un logement sur quatre. Chacune possède son toit, ses gouttières et ses petites ouvertures.', source: INSEE },
    { valeur: '17 095', texte: 'ménages y sont propriétaires de leur résidence principale. Pour une maison, une seule signature suffit alors pour lancer les travaux.', source: INSEE },
    { valeur: '7 à 8', texte: 'nichées possibles en une année pour un même couple de bisets. Dans des combles, cela peut se dérouler sans que personne ne le remarque.', source: WIKI_BISET },
    { valeur: '3 éléments', texte: 'bouchent une gouttière : fientes, plumes et morceaux de nid. La Ville de Paris y ajoute les cadavres d’oiseaux.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pavillons, gares et grands ensembles : où regardent les pigeons à Colombes',
    intro: 'Commençons par les toits de maison, puisqu’ils font la réputation de la ville, puis élargissons aux bâtiments qui les entourent.',
    zones: [
      {
        nom: 'Le Plateau et ses rangées de toits',
        texte: 'Tuiles rouges, pignons rapprochés, cheminées, chiens-assis et quelques toitures plates : du ciel, le quartier du **Plateau** ressemble à un clavier. Un pigeon y saute d’une maison à l’autre en deux coups d’aile. Le point à inspecter est la **jonction**, là où deux toits se touchent et où l’on ne sait plus très bien à qui appartient le chéneau. Une tuile déplacée à cet endroit donne accès aux combles des deux voisins.',
        photo: photoVille('colombes', 'quartier-du-plateau.jpg', 'Vue sur les toits des pavillons du quartier du Plateau à Colombes', 'Les toits du **Plateau** : entre deux pavillons mitoyens, la jonction des couvertures mérite un contrôle.', 'AL', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Colombesplateau.JPG'),
      },
      {
        nom: 'Les maisons à jardin près du Centre nature',
        texte: 'Une mare, des saules, des buissons, et tout autour des maisons avec petits balcons et avancées de bois. La verdure convient au **ramier**, qui bâtit dans les branches et peut essayer un bac de fleurs. Une grande baie, une pergola ou un toit d’abri lui servent de reposoir. Dans un jardin, on ne chasse pas l’oiseau des arbres : on protège la terrasse, la table et le seuil, et l’on apprend à vivre avec le reste.',
        photo: photoVille('colombes', 'centre-nature-mare.jpg', 'Mare entourée de joncs et de graminées, pelouse, saule aux rameaux jaunes et pavillons à balcons, Centre nature de Colombes', 'Près du **Centre nature** : jardins, balcons et arbres se touchent, un décor à la mesure du pigeon ramier.', 'Gérald Garitan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Centre_nature_1559562.jpg'),
      },
      {
        nom: 'La gare de Colombes et les immeubles anciens',
        texte: 'Depuis l’ouverture de la gare en **1854**, un habitat plus dense s’est construit autour des voies. Des immeubles à petits balcons dressent leurs pignons au-dessus des rails. Côté train, une façade est difficile d’accès et se laisse oublier. Si votre chambre donne de ce côté, contrôlez vos appuis vous-même : aucun passant ne lèvera la tête pour vous. Toute intervention à proximité des voies se prépare selon les règles du site.',
        photo: photoVille('colombes', 'gare-de-colombes.jpg', 'Les voies ferrées et les immeubles près de la gare de Colombes', 'Près de la **gare de Colombes** : côté voies, une salissure en hauteur peut passer longtemps inaperçue.', 'Clicsouris', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Colombes_01.jpg'),
      },
      {
        nom: 'Les Côtes d’Auty et les grands ensembles du nord',
        texte: 'Des barres claires, des toits plats, des fenêtres alignées. Le contraste avec le pavillon est complet : ici, le toit appartient à tous et personne n’y monte sans raison. Une **terrasse technique** encombrée d’édicules et d’évacuations peut accueillir des oiseaux à l’abri des regards. La demande part des habitants du dernier étage, puis le bailleur commande. Nous intervenons sur ces toitures, sur devis.',
        photo: photoVille('colombes', 'cite-cotes-d-auty.jpg', 'Les immeubles de la cité des Côtes d’Auty à Colombes', 'La cité des **Côtes d’Auty** : de vastes toits plats où un relevé vaut mieux qu’une supposition.', 'AL', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_c%C3%B4te_d%27Auty.JPG'),
      },
      {
        nom: 'L’usine des eaux et les grandes halles de brique',
        texte: 'Une nef de brique et de métal, de hautes baies, une toiture en courbe : ce patrimoine industriel rappelle que les pigeons apprécient les volumes. Un hangar, un atelier ou un gymnase leur ouvre la porte dès qu’elle reste entrebâillée. Une fois sous la charpente, ils occupent les **poutres** et salissent tout ce qui se trouve dessous. On cherche l’entrée avant de penser aux perchoirs.',
        photo: photoVille('colombes', 'usine-eaux-2.jpg', 'La grande halle de brique et de métal de l’usine élévatrice des eaux de Colombes au crépuscule', 'L’**usine élévatrice des eaux** : dans une grande halle, la première question est celle de l’entrée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Usine_%C3%89l%C3%A9vatrice_Eaux_-_Colombes_(FR92)_-_2024-04-13_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Toit, arbre ou gouttière : qui roucoule chez vous à Colombes ?',
    intro: 'Le nom de la ville prête à sourire, votre toiture moins. Quatre observations, faites depuis le jardin, permettent de savoir à qui vous avez affaire.',
    items: [
      {
        nom: 'Sur le faîtage, le biset',
        texte: 'Il se tient en ligne avec ses compagnons, gris sur fond de ciel, et glisse sous une tuile dès que la place s’y prête. Son cou brille de **vert et de mauve**. Dans la version sauvage de l’espèce, le nid se trouve en falaise ; dans la vôtre, sur la laine de verre. Un aller-retour régulier au même endroit du toit trahit l’ouverture.',
        photo: { ...PH_BISET, legende: 'Un **couple de bisets** au sol : suivez leur vol, il vous montrera la tuile concernée.' },
      },
      {
        nom: 'Dans le cerisier, le ramier',
        texte: 'Large d’épaules, plastron rose, **virgule blanche** sur chaque côté du cou chez l’adulte. Il niche dans les arbres et n’a pas besoin de vos combles. Son bruit d’ailes surprend, ses fientes tombent sur la table de jardin. Le bon traitement tient au déplacement du mobilier ou à une protection de la pergola, pas à une chasse à l’oiseau.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** au nid : tant que la nichée dure, laissez la haie et l’arbre en paix.' },
      },
      {
        nom: 'Sous la tuile, le nid',
        texte: 'Vous entendez des sifflements aigus et des pas légers ? Il y a peut-être des **jeunes**. Refermer le trou maintenant les condamnerait et enfreindrait l’article L. 424-10 du code de l’environnement, qui protège nids et œufs. On patiente, le temps que les petits volent, puis on nettoie et l’on grillage. Votre isolation attendra quelques semaines de plus.',
        photo: { ...PH_NID, legende: 'Un **nid avec ses deux œufs** : en pot comme en grenier, il reste en place jusqu’au départ des jeunes.' },
      },
      {
        nom: 'Dans la gouttière, le bouchon',
        texte: 'Des plumes, des tiges, de la matière claire. À la première averse, l’eau déborde le long du mur. Quand le dépôt a séché dans les combles ou sur un plancher, il devient poudreux : **on n’y passe pas l’aspirateur**, on ne marche pas dedans. L’inhalation de ces particules peut provoquer une ornithose, d’où le masque et l’eau.',
        photo: { ...PH_FIENTES, legende: 'Un **dépôt épais** sur une maçonnerie : dans un grenier, le même amas demande une méthode humide.' },
      },
    ],
  },
  local: {
    titre: 'Une maison colombienne vue par un pigeon : le tour du propriétaire, de haut en bas',
    paras: [
      '**Tout en haut, le faîtage et la cheminée.** L’oiseau s’y réchauffe, surveille, attend. À lui seul, ce perchoir ne pose pas de vrai problème : la pluie le lave et rien n’y niche. Il devient gênant quand il surplombe une terrasse, une verrière ou une voiture. On décide alors selon ce qui se trouve **dessous**, et non selon ce qui se passe dessus.',
      '**Un mètre plus bas, la toiture et ses jours.** Une tuile fendue, un solin décollé, une chatière dont la grille a rouillé. C’est l’étage le plus sérieux, celui qui mène aux combles. Les maisons de Colombes ont des âges variés, et plus d’un quart des résidences principales de la ville date d’avant 1946. Un toit de cette époque a pu être repris en plusieurs fois : ce sont ces **raccords** que nous regardons.',
      '**À mi-hauteur, la gouttière, l’auvent, le balcon.** Voilà le royaume des petites avancées. La gouttière recueille ce que le toit rejette, l’auvent offre un dessous sec, le balcon un sol plat. Un garde-corps du premier étage, juste au-dessus de la porte, peut salir toute l’entrée. Une protection de moins de deux mètres change parfois la vie quotidienne d’une famille.',
      '**En bas, le jardin.** Composteur ouvert, gamelle du chat, mangeoire à mésanges, semis tout frais : la table est mise. Aucun dispositif sur le toit ne compensera un repas servi chaque matin. À l’inverse, supprimer la nourriture sans fermer l’accès aux combles ne vide pas le nid. **Les deux bouts de la maison** se traitent ensemble, et c’est ce tour complet qui donne un résultat.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage d’un pavillon à Colombes (92700) : l’ordre des travaux',
    etapes: [
      { t: 'Le tour de la maison', x: 'Vous nous envoyez une photo par façade et une du toit, prise de loin. Nous pointons les ouvertures, les perchoirs et les traces. Pour un balcon ou un rebord, comptez **dès 150 € TTC**, pose comprise. Toiture, combles, terrasse et façade relèvent d’un devis gratuit, lié à l’accès ([comprendre les tarifs](/tarifs/pigeons)).' },
      { t: 'La vérification des combles', x: 'Rien ne se ferme avant de savoir qui se trouve à l’intérieur. Nous cherchons adultes, œufs, jeunes et espèces protégées. En présence d’une nichée, le chantier s’arrête là et une **date de reprise** est fixée avec vous.' },
      { t: 'Le nettoyage à l’eau', x: 'Matière mouillée, soulevée, ensachée, surface désinfectée. Le technicien travaille en combinaison, avec gants et protection respiratoire. Un isolant souillé est examiné à part : son **remplacement** appartient à votre artisan, pas à nous.' },
      { t: 'La fermeture', x: 'Grillage devant l’ouverture, pics sur l’avancée, filet au balcon, fil sur la rambarde. Vu du jardin, l’ensemble doit rester sobre. Vous disposez ensuite d’**un an de garantie** sur la pose, avec retour de l’équipe si un oiseau trouve un détour.' },
    ],
  },
  cas: {
    titre: 'Un pavillon à Colombes, zéro exterminateur : cinq histoires inventées mais plausibles',
    cas: [
      { t: 'Le roucoulement de la chambre d’enfant', x: 'Imaginons un bruit doux, chaque matin, derrière une cloison en pente. Du jardin, on voit une tuile soulevée près de la lucarne. Il n’y a pas d’œufs, seulement deux adultes de passage. On attend qu’ils soient dehors, on contrôle, on grillage, on nettoie le rampant. Un couvreur remet la tuile en place.' },
      { t: 'La voiture sous le chêne', x: 'Cas fictif : des fientes tous les jours sur le capot, un couple de ramiers dans l’arbre. Ici, notre conseil ne se facture pas. On gare la voiture ailleurs pendant la nidification, ou on la couvre d’une housse. Aucun matériel n’aurait de sens sur une branche.' },
      { t: 'La maison mitoyenne', x: 'Supposons deux voisins, un seul chéneau et une dispute qui couve. Les oiseaux nichent côté droit et salissent côté gauche. Une visite commune, un devis discuté à deux, une fermeture d’un bord à l’autre : chacun paie ce qui protège sa toiture, et la conversation reprend.' },
      { t: 'La véranda opaque', x: 'Situation type : une véranda adossée au salon, un rebord de toit juste au-dessus. Laver le vitrage sans agir sur le rebord condamne à recommencer. On place des pics sur toute l’avancée, après nettoyage, et l’on s’assure que l’eau s’écoule encore librement vers la descente.' },
      { t: 'L’appartement du dernier étage', x: 'Exemple dans une résidence du nord : des pas au plafond, une tache qui s’étend, un toit plat au-dessus. L’occupant ne peut rien décider seul. Il prévient le bailleur, avec heure et photo. Nous relevons la terrasse, distinguons nids et simples reposoirs, et chiffrons la toiture en conséquence.' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire, locataire, voisin : qui paie le dépigeonnage d’une maison à Colombes ?',
    paras: [
      '**Vous possédez la maison ?** La dépense est à vous, la décision aussi. Vous n’avez pas d’assemblée à convaincre, mais vérifiez tout de même le règlement si votre pavillon fait partie d’un lotissement ou d’une copropriété horizontale. Regroupez le dépigeonnage et l’entretien du toit dans la même période : votre couvreur réparera ce que nous aurons repéré.',
      '**Vous la louez ?** Les réparations locatives comprennent le dégorgement des gouttières et le nettoyage habituel des terrasses et auvents. En revanche, une tuile cassée ou une ouverture dans le toit relève du propriétaire. Écrivez-lui sans tarder, car un trou qui laisse entrer un oiseau laisse aussi entrer la pluie. Joignez une photo et la date de votre premier constat.',
      '**Le souci vient d’à côté ?** Une maison inoccupée ou un voisin qui jette du grain ne se règle pas par un filet chez vous seulement. Commencez par en parler. L’article 120 du règlement sanitaire départemental interdit la nourriture qui attire les pigeons, y compris dans une cour privée. Pour un appartement, consultez [les règles de partage entre bailleur, syndic et occupant](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Des pigeons nichent sous mon toit à Colombes : par quoi commencer ?', a: 'Par l’observation, depuis le jardin. Notez la tuile ou l’ouverture utilisée, puis les heures. Ne montez pas et ne bouchez rien. Nous vérifions la présence éventuelle d’une nichée, nettoyons quand elle est partie et posons un grillage.' },
    { q: 'Vos équipes montent-elles vraiment sur les toitures ?', a: 'Oui, nous faisons les toits et les façades nous-mêmes, en plus des balcons et des cours. L’accès se détermine au moment du devis, avec une nacelle si besoin. La pente, la hauteur et l’espace disponible autour de la maison sont pris en compte.' },
    { q: 'Quel budget prévoir pour le dépigeonnage d’un pavillon ?', a: 'Tout dépend du nombre de points à traiter. Un seul rebord ou balcon débute à **150 € TTC**, pose comprise. Une toiture ou des combles demandent un devis gratuit. Vous pouvez étaler les travaux en commençant par l’ouverture la plus grave. [Prix détaillés](/tarifs/pigeons).' },
    { q: 'Est-ce le vent, un loir ou un pigeon dans mes combles ?', a: 'Un roucoulement est assez facile à reconnaître, des pas saccadés en plein jour aussi. Un bruit nocturne de grignotage oriente ailleurs. Pour affiner, écoutez à différentes heures et consultez [notre guide des bruits au-dessus du plafond](/blog/bruits-faux-plafond-quel-animal).' },
    { q: 'Ma gouttière déborde à cause d’un nid : la débouchez-vous ?', a: 'Nous retirons le nid vide, les plumes et les fientes que nous trouvons sur place. Une descente obstruée plus bas ou une gouttière percée demande un couvreur ou un plombier. Si le nid est occupé, l’écoulement devra patienter, sauf solution provisoire trouvée avec cet artisan.' },
    { q: 'La maison voisine est vide et pleine de pigeons, que puis-je faire ?', a: 'Cherchez à joindre le propriétaire, puis écrivez-lui. S’il y a un problème de salubrité, adressez-vous à la mairie. De votre côté, protégez les points de votre toit et de votre balcon qui touchent au sien : le passage se fait par là.' },
    { q: 'Le chat du quartier suffira-t-il à éloigner les pigeons ?', a: 'Il peut les faire quitter le gazon, pas la charpente. Un oiseau installé en hauteur se sait hors de portée. Évitez en plus de laisser sa gamelle dehors, car elle finira par nourrir ceux que vous vouliez faire partir.' },
    { q: 'Mon potager est picoré : est-ce le même traitement ?', a: 'Non. Un voile ou un filet de culture bien tendu, contrôlé chaque jour, protège les semis. Notre métier concerne le bâti : toit, façade, balcon, terrasse. Nous ne posons rien dans un potager, où un oiseau pourrait se prendre dans des mailles mal suivies.' },
    { q: 'Que faire des fientes tombées sur l’isolant du grenier ?', a: 'Ne le déplacez pas. Un isolant sec et souillé libère des poussières dès qu’on le soulève. Fermez la trappe, photographiez depuis l’ouverture et envoyez l’image. Les principes de protection sont exposés dans [fientes de pigeon, les précautions](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Puis-je boucher le trou un soir, quand tout est silencieux ?', a: 'Le silence ne prouve rien : un adulte couve sans bruit et des petits dorment. Enfermer des oiseaux conduit à une mort lente, à une odeur et à une infraction. Une double vérification, à des moments différents, est indispensable avant la pose.' },
    { q: 'Quand les jeunes quitteront-ils le nid ?', a: 'Chez le biset, les premiers vols ont lieu vers 35 à 37 jours. Ajoutez une marge et regardez si les adultes continuent d’apporter à manger. Vous trouverez les étapes, photos à l’appui, dans [nid de pigeon : ce que l’on peut faire](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Le nom de Colombes a-t-il un rapport avec les pigeons ?', a: 'La question revient avec le sourire. Nous ne sommes pas historiens et nous laissons l’origine du nom aux spécialistes. Ce qui est sûr, c’est qu’un pigeon ne lit pas les panneaux : il choisit un toit pour son abri, pas pour son adresse.' },
    { q: 'J’habite près du stade Yves-du-Manoir, y a-t-il un risque particulier ?', a: 'Un grand équipement et ses abords peuvent offrir des charpentes et des restes de repas. Cela ne suffit pas à prédire ce qui se passera chez vous. Contrôlez vos ouvertures de toit, supprimez les graines du jardin, et agissez si vous constatez des traces.' },
    { q: 'Les pics tiennent-ils sur des tuiles ?', a: 'Nous préférons les fixer sur des éléments stables : rive, bandeau, dessus de mur, avancée. Percer une tuile n’est pas une bonne idée. Sur un faîtage, la solution se discute après visite, en fonction de ce que l’on veut protéger au-dessous.' },
    { q: 'Votre méthode fait-elle souffrir les oiseaux ?', a: 'Non. Pas de poison, pas de cage, pas de colle. Nous attendons la fin des nichées, puis nous fermons. Le pigeon se cherche un autre abri. Vous évitez aussi le sort réservé aux oiseaux enfermés par un bouchage trop hâtif.' },
    { q: 'Les rats et les pigeons mangent-ils au même endroit ?', a: 'Cela peut arriver autour d’un composteur ouvert, d’un poulailler ou d’une mangeoire. Les uns viennent de jour, les autres surtout la nuit. Si vous repérez un terrier au pied de l’abri, voyez [notre page dératisation à Colombes](/deratisation/colombes).' },
    { q: 'Vous déplacez-vous aussi à Bois-Colombes et à Argenteuil ?', a: 'Oui. Argenteuil, [Asnières-sur-Seine](/depigeonnage/asnieres-sur-seine), Bezons, Bois-Colombes, Gennevilliers, La Garenne-Colombes et [Nanterre](/depigeonnage/nanterre) partagent une limite avec Colombes, et nous y allons. Pour l’ensemble de la région, partez de [cette présentation générale](/services/pigeons).' },
    { q: 'À quelle saison faire contrôler son toit ?', a: 'Dès que vous entendez un bruit inhabituel, sans attendre un mois précis. Pour un contrôle préventif, choisissez une période où aucun nid n’est actif. Profitez du passage d’un couvreur pour lui demander si toutes les ouvertures ont leur grille.' },
    { q: 'Combien de temps dure le dépigeonnage d’une maison ?', a: 'Un simple appui se protège en peu de temps. Une ouverture de combles avec nettoyage demande davantage, et une toiture dépend de l’accès. Le devis indique la durée envisagée, une fois que nous savons exactement ce qu’il y a à faire.' },
    { q: 'Comment demander un devis pour une maison à Colombes ?', a: 'Faites le tour avec votre téléphone : quatre façades, le toit, la trace la plus marquée. Envoyez la série au **07 68 07 72 19** sur WhatsApp ou appelez. Précisez si un véhicule peut entrer dans la cour. Le chiffrage est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Colombes', 'habitat pavillonnaire, gares, grands ensembles, quartiers'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons d’une maison à Colombes (92700) : l’aide-mémoire',
      points: [
        '**Depuis le jardin**, repérez la tuile ou le rebord visité.',
        '**Dans les combles**, contrôlez avant de fermer.',
        '**Des petits à l’intérieur** : aucun bouchage avant leur envol.',
        '**Une gouttière qui déborde** peut cacher un nid.',
        '**Un arbre occupé** par des ramiers se laisse tranquille.',
        '**Composteur et mangeoire** : à couvrir ou à rentrer.',
        '**Prix de départ** de 150 € TTC pour un rebord ou un balcon, pose incluse et garantie un an ; la toiture se chiffre à part ([nos tarifs](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Nombre de maisons, de propriétaires, âge du bâti : recensement de l’Insee. Vie du pigeon et gouttières bouchées : encyclopédie en ligne et Ville de Paris. Vous pouvez tout vérifier grâce aux liens placés en bas. Et pour juger notre façon de faire, regardez [notre chantier de balcon, du nettoyage au filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Sous les tuiles, un moineau ou un martinet peut occuper la place que vous attribuez au pigeon. Ces oiseaux et leurs nids sont protégés : l’ouverture reste libre. Filmez l’entrée quelques minutes, puis [demandez-nous de quel animal il s’agit](/identifier-nuisible).',
    methodes: {
      titre: 'Toit, auvent, balcon, combles : le bon traitement anti-pigeons pour chaque partie de la maison',
      intro: 'Sur un pavillon, on combine en général deux protections plutôt qu’une. La liste suit le trajet de l’eau, du haut vers le bas.',
      items: [
        { t: 'Combles et sous-toiture : le grillage', x: 'Il ferme une chatière, un jour de rive, un espace sous une tuile. L’air continue de passer, ce qui préserve la charpente. La pose n’a lieu qu’après inspection et départ des occupants.' },
        { t: 'Avancées et rebords : les pics', x: 'Dessus d’auvent, bandeau, muret, appui de lucarne. En acier inoxydable, ils couvrent la largeur entière. On évite les endroits où un enfant pourrait mettre la main.' },
        { t: 'Balcons et terrasses couvertes : le filet', x: 'Une maille tendue sur câble ferme le volume sans l’assombrir. Il protège aussi le linge et la table. La porte-fenêtre s’ouvre comme avant.' },
        { t: 'Rambardes et traverses : le fil', x: 'Presque invisible depuis la rue, il suffit lorsque l’oiseau ne fait que se poser. Il convient au garde-corps du premier étage, juste au-dessus de l’entrée.' },
        { t: 'Sols, planchers et murs : le nettoyage', x: 'Il précède toute pose. Dans un grenier, il se fait trappe fermée côté habitation, avec humidification et sacs clos, puis désinfection des surfaces accessibles.' },
      ],
    },
    pourquoi: {
      titre: 'Confier le dépigeonnage de sa maison à Colombes : ce que vous y gagnez',
      items: [
        { t: 'Vous restez au sol', x: 'Une échelle posée sur une terrasse humide est plus dangereuse qu’un pigeon. La hauteur, c’est notre affaire.' },
        { t: 'Vous avez un seul interlocuteur', x: 'La même équipe inspecte, nettoie et ferme. Elle vous dit aussi ce qui revient au couvreur.' },
        { t: 'Vous choisissez l’ordre', x: 'Combles d’abord, auvent ensuite, balcon l’an prochain : un devis par poste permet d’avancer à votre rythme.' },
        { t: 'Vous êtes prévenu franchement', x: 'Un ramier dans un arbre ne justifie aucun chantier, et nous vous le dirons au téléphone.' },
        { t: 'Vous payez le même prix le dimanche', x: 'Quand on travaille en semaine, c’est le seul jour où l’on peut faire le tour du toit ensemble.' },
        { t: 'Vous dormez sans remords', x: 'Les jeunes ont quitté la toiture, personne n’a été blessé, et le roucoulement a changé de quartier.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite à Colombes : préparer la maison, le jardin et les voisins',
      faire: [
        'Garder la **trappe des combles** fermée.',
        'Reculer la **table de jardin** du dessous des perchoirs.',
        'Couvrir le **composteur** et la réserve de graines.',
        'Repérer où pourrait se garer une **nacelle**.',
        'Avertir le **voisin mitoyen** de la visite.',
      ],
      eviter: [
        'Monter sur le toit **pour vérifier**.',
        'Fermer une **chatière** sans savoir ce qu’elle abrite.',
        'Envoyer de l’eau **sous les tuiles**.',
        'Marcher dans un **grenier souillé** sans protection.',
        'Tailler la haie où un **nid** est actif.',
      ],
      note: 'Vous hésitez entre un nid et un tas de feuilles dans la gouttière ? Une photo zoomée depuis une fenêtre haute répond en général à la question, sans que vous ayez à grimper.',
    },
    tarifsIntro: 'À Colombes, le devis d’une maison dépend du nombre d’ouvertures, de la pente et de l’espace pour approcher un engin. Un balcon accessible depuis l’étage reste au tarif d’entrée ; un grenier souillé se chiffre après photos ou visite.',
    garantie: {
      titre: 'Après le dépigeonnage d’un pavillon à Colombes : une année de recul',
      paras: [
        'Écoutez votre maison pendant les premières semaines. Le couple délogé peut revenir se poser au même endroit et gratter le grillage. S’il renonce, tout va bien. S’il insiste jusqu’à écarter un bord, dites-le-nous : la **garantie de pose d’un an** sert précisément à renforcer ce point. Prenez vous-même une photo le jour des travaux, elle aidera à comparer.',
        'Notre garantie concerne ce que nous avons fixé, pas les tuiles, la gouttière ni la charpente. Après un fort coup de vent, regardez l’ensemble depuis le trottoir d’en face. Une **tuile qui a glissé** un mètre plus loin crée une nouvelle porte : le couvreur la remet en place, et nous complétons la protection si nécessaire.',
      ],
    },
    pros: {
      titre: 'Bailleurs, ateliers, clubs, commerces : les autres toits de Colombes',
      intro: 'La ville ne se résume pas à ses pavillons. Un hangar, une tribune ou une barre d’immeuble posent la même question à plus grande échelle : par où entrent-ils ?',
      items: [
        { t: 'Bailleurs et syndics', x: 'Relevé de la toiture-terrasse, des évacuations et des derniers étages. Les logements touchés sont listés pour séparer les balcons des parties communes ; voir [notre page copropriétés](/professionnels/coproprietes).' },
        { t: 'Ateliers et parcs d’activités', x: 'Portes hautes, lanterneaux, charpente apparente. L’entrée est traitée en priorité, puis les poutres au-dessus des machines et des stocks.' },
        { t: 'Clubs et équipements sportifs', x: 'Tribunes, préaux, vestiaires. Les gradins souillés se nettoient à l’humide avant l’arrivée du public, et les appuis situés au-dessus sont fermés.' },
        { t: 'Commerces près des gares', x: 'Enseigne, store, avancée de toit. Le passage se fait tôt, tard ou un jour de repos, à tarif constant. Autres situations sur [la page réservée aux professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Une maison de Colombes qui n’attire plus les pigeons : cinq rendez-vous à noter',
      items: [
        { t: 'Le tour du toit aux jumelles', x: 'Deux fois par an, depuis la rue et le fond du jardin. Cherchez une ligne de tuiles interrompue, une plume coincée, une trace blanche.' },
        { t: 'La gouttière après les feuilles', x: 'Faites-la dégager à la fin de l’automne. Un lit de feuilles sèches au creux d’un angle offre un matelas tout prêt.' },
        { t: 'Le garage refermé', x: 'Une porte laissée ouverte tout un après-midi suffit à une première visite. Vérifiez les poutres avant de la refermer pour la nuit.' },
        { t: 'Les graines comptées', x: 'Si vous nourrissez les mésanges en hiver, choisissez un distributeur que les pigeons ne peuvent pas utiliser et ramassez ce qui tombe. Le reste intéresse [les rongeurs du jardin](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
        { t: 'Les travaux contrôlés', x: 'Après la pose d’une antenne, d’une fenêtre de toit ou d’un conduit, demandez une photo du raccord. C’est l’endroit que l’oiseau testera en premier.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Colombes (92700) : trois appels à ne pas reporter',
      paras: [
        'Un oiseau tombé dans la maison et qui s’affole derrière une vitre, une gouttière obstruée qui déverse l’eau dans le mur, un plafond de chambre qui se tache sous un nid : voilà des motifs d’**urgence**. Dans le premier cas, ouvrez grand la fenêtre, éteignez la lumière et sortez de la pièce. Laissez-lui le temps de trouver la sortie.',
        'Pour le reste, faites le **07 68 07 72 19**, y compris un dimanche ou un jour férié, sans majoration. Dites « **urgence** toiture » dès le début, puis décrivez ce que vous voyez depuis le sol. Nous vous indiquons ce qui dépend de nous, ce qui revient au couvreur, et ce qu’il vaut mieux ne pas toucher.',
      ],
    },
    mairieNote: 'La **mairie de Colombes** n’assure pas le dépigeonnage d’un pavillon ou d’un immeuble privé. Elle peut être alertée pour un bâtiment abandonné et insalubre ou pour un nourrissage répété sur la voie publique. Dans le logement social, prévenez votre **bailleur**.',
  },
}

export default fiche
