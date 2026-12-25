// Mites à Poissy (25/12/2026). Angle : le contrôle technique. Dans une ville marquée par la construction automobile, le logement passe sur le pont : points de contrôle, défaut mineur ou majeur, réparation, essai, contre-visite. Une page construite comme une fiche de contrôle.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/poissy.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78498', 'Poissy')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Poissy vit avec l’automobile depuis le début du XXe siècle, et tout le monde y sait qu’un voyant allumé ne se répare pas en cachant le tableau de bord. Un papillon dans la cuisine, c’est ce voyant. Nous passons votre logement au contrôle, point par point, nous trouvons la pièce en cause et nous traitons les mites.',
  societe: {
    titre: 'Société de désinsectisation à Poissy (78300) : vos mites passent au contrôle',
    paras: [
      'Un bon mécanicien écoute, regarde, puis ouvre le capot. Il ne remplace pas les quatre roues parce qu’un bruit vient de l’avant. Notre **société de désinsectisation** procède dans le même esprit : avant tout traitement, une liste de points à vérifier, dans l’ordre, avec une réponse pour chacun. Au bout de la liste, une cause est identifiée, et une seule réparation suffit bien plus sûrement que cinq essais au hasard.',
      'Le voyant peut désigner deux circuits. Le premier est **alimentaire** : farine, pâtes, noix, cacao, croquettes, occupés par la mite de cuisine et ses larves. Le second est **textile** : laine, soie, plumes, feutre, cuir et fourrure, occupés par la mite des vêtements. À Poissy, **40 983 habitants** sur **12,88 km²** (Insee), plus de huit logements sur dix sont des appartements d’après Wikipédia, mais les pavillons de brique et l’île de Migneaux ajoutent des garages et des combles à la liste.',
      'Nos techniciens **Certibiocide** arrivent de Saint-Maurice avec leur matériel, tous les jours, sans supplément de week-end. Si le contrôle montre que la panne est ailleurs, nous vous donnons la bonne adresse : la page [fourmis à Poissy](/fourmis/poissy) pour une colonne qui longe la plinthe, la page [punaises de lit à Poissy](/punaises-de-lit/poissy) pour des piqûres au réveil.',
    ],
  },
  chiffres: [
    { valeur: '40 983', texte: 'habitants à Poissy, sur un territoire de 12,88 km² en bord de Seine, soit 3 181 au km².', source: GEO },
    { valeur: '14 jours', texte: 'au plus tard, les œufs de la mite alimentaire ont éclos. Les plus rapides le font en deux jours.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'le régime préféré des larves de la mite des vêtements : une armoire contre un mur chaud s’en approche.', source: WIKI_TINEOLA },
    { valeur: '2 ans', texte: 'peuvent s’écouler entre l’œuf et l’adulte chez la mite des vêtements, ou un mois seulement si tout lui convient.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Poissy : la fiche de contrôle change avec le quartier',
    intro: 'Un modèle récent et un modèle ancien ne se contrôlent pas aux mêmes endroits. Du noyau historique aux résidences des années 1960, des maisons de brique à l’île habitée, voici les points que nous regardons d’abord.',
    zones: [
      {
        nom: 'Le centre ancien, le modèle à révision complète',
        texte: 'Des immeubles anciens y voisinent avec ceux des grands travaux engagés à partir de **1959**. Dans les premiers, le contrôle porte sur les placards muraux, les planchers et la cave ; dans les seconds, sur les gaines et les cloisons de cuisine. Un commerce au rez-de-chaussée ajoute un point à la liste, sans être coupable d’office. Nous vérifions d’abord vos propres denrées, puis nous remontons le circuit si elles sont saines.',
        photo: photoVille('poissy', 'immeuble-pignon.jpg', 'Immeuble d’angle en brique coiffé d’un pignon pointu à décor de bois blanc, à Poissy', 'Un **immeuble ancien** de Poissy : placard mural, plancher et cave forment les premiers points de contrôle contre les mites.', 'Hydrel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Immeuble,_6_rue_du_11-Novembre_(Poissy)_01.JPG'),
      },
      {
        nom: 'Les pavillons de brique et de meulière',
        texte: 'Entre la Seine et la ligne de Grande Ceinture, l’essor industriel a fait construire des pavillons en brique et en meulière, bas pour bon nombre d’entre eux. Tout y est à portée de main, y compris les annexes. Le sac de croquettes au garage, la cage à oiseaux dans la buanderie, le carton de lainages sous la toiture sont trois défauts possibles que l’on ne cherche pas quand le papillon vole au-dessus de l’évier. Le tour du bâtiment vient donc avant le tri des étagères.',
        photo: photoVille('poissy', 'maison-brique.jpg', 'Maison en brique à décor de losanges et volets bleu-gris, sous un large débord de toit, à Poissy', 'Une **maison en brique** pisciacaise : garage, buanderie et dessous de toit s’ajoutent aux points à vérifier quand des mites apparaissent.', 'Hydrel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maison,_24_Rue_de_la_Lib%C3%A9ration_(Poissy)_01.JPG'),
      },
      {
        nom: 'Beauregard, la Coudraie et les grandes résidences',
        texte: 'Sur le plateau de **Beauregard**, à la **Coudraie** ou aux **Buttes de la Croix verte**, l’immeuble collectif domine par endroits. Le modèle y est parfois produit en série, avec un placard identique au-dessus et au-dessous du vôtre. Un défaut chez l’un peut allumer le voyant chez l’autre. Si votre cuisine passe le contrôle sans observation, demandez si quelqu’un voit aussi des papillons dans la cage d’escalier avant de commander un deuxième traitement.',
        photo: photoVille('poissy', 'avenue-arbres.jpg', 'Grande avenue bordée d’arbres et de résidences à balcons, à Poissy', 'Des **résidences à balcons** à Poissy : quand la cuisine est saine, le contrôle s’étend au palier avant de recommencer un traitement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Cep_-_Poissy_(FR78)_-_2025-07-12_-_1.jpg'),
      },
      {
        nom: 'L’île de Migneaux et les rues proches du fleuve',
        texte: 'Seule île habitée de la commune, **Migneaux** est classée parmi les zones très exposées aux crues. Des affaires remontées en hâte forment un assemblage inattendu : le tapis du rez-de-chaussée posé contre le linge propre de l’étage. Une seule pièce atteinte suffit alors à dégrader les autres. Avant de les réunir, contrôlez chaque textile de laine recto et verso, puis emballez-le séparément.',
        photo: photoVille('poissy', 'migneaux.jpg', 'Le bras de Seine qui longe l’île de Migneaux à Poissy', 'L’**île de Migneaux** : des tapis montés à l’étage à la hâte doivent être contrôlés un par un, sous peine de partager leurs mites.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Poissy_-_Bras_de_l%27%C3%AEle_Migneaux01.jpg'),
      },
      {
        nom: 'La gare et les sites d’activité du nord',
        texte: 'Terminus d’une branche du **RER A**, la gare de Poissy relie la ville à Paris, et les zones d’activité s’étendent vers Achères. Horaires décalés, repas emportés, casiers : un vestiaire réunit les deux circuits, une veste de laine et un paquet de biscuits. Une entreprise a intérêt à faire vérifier d’un même geste la salle de pause et les armoires, en dehors des heures de présence du personnel.',
        photo: photoVille('poissy', 'pont.jpg', 'Le pont routier de Poissy au-dessus de la Seine', 'Le **pont de Poissy** : dans les vestiaires et les salles de pause des sites d’activité, les deux espèces de mites peuvent se côtoyer.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Poissy_-_Pont01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Poissy : quatre planches pour lire le tableau de bord',
    intro: 'Chaque voyant a sa forme et sa couleur. Celui de la cuisine est bicolore, celui de la penderie est doré, les deux autres montrent ce qui reste après leur passage.',
    items: [
      {
        nom: 'Voyant bicolore : la mite alimentaire',
        texte: 'Deux zones sur l’aile, sans dégradé : **gris clair** côté tête, **cuivre** côté pointe. Le papillon s’est probablement développé à quelques mètres de là. Lui-même ne consomme rien dans vos placards, mais une femelle peut y laisser **cent à trois cents œufs**. Allumé une fois, ce voyant demande un contrôle des denrées ; allumé tous les soirs, il ne se discute plus.',
        photo: { ...PH_PYRALE, legende: 'Le **voyant bicolore** : une mite alimentaire au repos, aile grise puis cuivrée, sur la surface où on la découvre.' },
      },
      {
        nom: 'Voyant éteint : la mite alimentaire morte',
        texte: 'Un insecte sec au fond d’un tiroir n’est pas une bonne nouvelle en soi. C’est une pièce usée, qui raconte un cycle terminé. La vraie question : la chaîne tourne-t-elle encore ? Secouez un paquet près de la lumière. Des **fils**, des amas, une petite chenille claire à reflet rose signalent que oui.',
        photo: { ...PH_PLODIA, legende: 'Un **voyant éteint** : cette mite alimentaire morte oblige à vérifier si d’autres larves sont encore à l’œuvre.' },
      },
      {
        nom: 'Voyant doré : la mite des vêtements',
        texte: 'Un centimètre au plus, une robe **dorée** sans motif, une fuite immédiate vers le noir. Elle ne vous dérangera jamais au dîner. On la croise en déplaçant un carton de pulls ou en tirant un manteau de sa housse. L’adulte ne mange pas, ses **quarante à cinquante** descendants si.',
        photo: { ...PH_TINEOLA, legende: 'Le **voyant doré** : la mite des vêtements, minuscule, qui se réfugie dans l’ombre d’une manche.' },
      },
      {
        nom: 'Pièce endommagée : la laine rongée',
        texte: 'Comme une pièce de frein, un lainage montre son usure. Celle des larves est **irrégulière** : zones amincies, perforations, soie en plaques ou en tubes, crottes teintées comme la fibre. Contrôlez le col, l’entrejambe, les coutures d’épaule. Des mues velues sans aucun fil renvoient à un autre fabricant de trous, l’**anthrène**.',
        photo: { ...PH_DEGATS, legende: 'Une **pièce endommagée** : fibres rongées et petites crottes sur un tissu de laine, défaut majeur à traiter.' },
      },
    ],
  },
  local: {
    titre: 'Défaut mineur ou défaut majeur ? Ce que révèle une infestation de mites dans un logement pisciacais',
    paras: [
      '**Défaut mineur** : un seul paquet touché, repéré tôt, aucune larve ailleurs. On le retire, on surveille, on range le reste en bocaux. Le voyant peut encore clignoter quelques semaines, le temps que les derniers cocons s’ouvrent. La difficulté tient à la certitude : pour affirmer qu’un seul paquet est en cause, il faut avoir ouvert tous les autres, y compris ceux que l’on croit neufs.',
      '**Défaut majeur** : plusieurs denrées, des larves au plafond, des papillons dans deux pièces. À ce stade, le cycle tourne tout seul. Il lui faut une cinquantaine de jours en temps ordinaire, et l’hiver ne l’arrête pas dans un logement chauffé. L’université du Kentucky ajoute un repère utile : plus on voit d’insectes, plus l’infestation est ancienne. Un tri rapide enlève quelques pièces du moteur sans l’éteindre.',
      '**Défaut caché** : c’est celui des textiles. Rien ne vole ou presque, aucun bruit, et l’on découvre un tapis rasé en poussant la bibliothèque. Les larves suivent la transpiration, la poussière, l’immobilité. Ce que l’on porte chaque semaine est rarement atteint. Notre contrôle vise donc ce qui est à l’arrêt depuis longtemps, à la manière d’une voiture laissée au garage dont on inspecte d’abord les durites.',
      '**Défaut importé** : le meuble d’occasion, le sac de graines, le tapis offert, le carton d’un déménagement. Chaque arrivée, chaque départ met des affaires en circulation. Rien n’interdit de les accepter. Il suffit de les garder à l’entrée, le temps d’un examen, comme on contrôle une voiture d’occasion avant de signer.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Poissy (78300) : le passage sur le pont, étape par étape',
    etapes: [
      { t: 'L’accueil et le premier diagnostic', x: 'Vous transmettez une image et trois renseignements : la pièce, la date, ce que vous avez déjà fait. Le tarif vous est donné tout de suite s’il s’agit d’une pièce, **dès 120 € TTC**, ou sous forme de devis pour un logement complet ou une entreprise ([consulter les tarifs mites](/tarifs/mites)).' },
      { t: 'Le contrôle des points', x: 'Cuisine : denrées, dessous et dessus de meubles, taquets, plafond. Chambres : penderies, tapis, literie, valises. Annexes : garage, cave, combles accessibles. Chaque point reçoit un avis, sain, à surveiller ou à traiter.' },
      { t: 'La réparation', x: 'La source part en premier. L’**aspiration** nettoie les rainures, la **vapeur sèche** traite les supports qui l’admettent, le **froid** s’occupe des étoffes délicates. Un **insecticide** est appliqué dans les fentes si des larves y circulent encore, jamais sur un aliment, un habit ou un lit.' },
      { t: 'L’essai sur route', x: 'Un **piège à phéromones** reste sur place et enregistre les mâles éventuels. Vous conservez les consignes, l’attestation à la demande, et **douze mois de garantie** avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Poissy (78300) : cinq pannes types',
    cas: [
      { t: 'Le voyant se rallume après chaque ménage', x: 'Situation type : étagères lavées, paquets jetés, et des papillons un mois plus tard. Le point oublié serait le dessus du meuble haut ou un taquet d’étagère creux. Nous reprendrions la liste depuis le début, puis le traitement viserait ces logements minuscules plutôt que les surfaces déjà propres.' },
      { t: 'La voiture au garage, les croquettes derrière', x: 'Imaginons un pavillon où le sac du chien est rangé près de la porte du garage. La chaleur y est moindre, la nourriture abondante. L’occupant ne voit que les papillons entrés par la cuisine. Remplacer le sac par un bac étanche et traiter les étagères du garage règleraient la panne à sa source.' },
      { t: 'Un déguisement en plumes et un coussin en feutre', x: 'Dans une chambre d’enfant, supposons un coffre à costumes jamais vidé. Les plumes et le feutre sont deux bons carburants pour les larves de la mite des vêtements. Le coffre serait vidé dehors, les pièces lavables lavées à chaud, les autres placées au froid ou jetées.' },
      { t: 'Une location meublée entre deux occupants', x: 'Cas de figure : le nouveau locataire trouve une aile dorée dans le placard de l’entrée. L’ancien avait laissé une couverture. Tant que l’armoire est vide, le contrôle est rapide et le traitement aussi. Attendre l’installation du nouvel arrivant compliquerait chaque étape du traitement.' },
      { t: 'Un fournil et ses sacs', x: 'Une boulangerie repère des fils au bord d’un sac de farine complète. Le lot est mis à l’écart, les sacs voisins ouverts, les joints de carrelage examinés. Dans ce scénario, nous interviendrions une fois la production arrêtée et laisserions des pièges pour contrôler la réserve.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des mites à Poissy : occupant, propriétaire, syndic, qui règle la facture ?',
    paras: [
      'Quand on use une pièce, on la remplace à ses frais. Pour les mites, c’est un peu pareil : l’**occupant** prend en charge le traitement si l’infestation découle de ses achats, de ses rangements ou de ses textiles. À Poissy, **41,6 % des ménages** possèdent leur logement ; pour les autres, la règle suivante compte tout autant.',
      'Le **bailleur** répond d’un vice présent à la livraison. La loi du 6 juillet 1989 l’oblige, article 6, à délivrer un logement exempt d’espèces nuisibles et de parasites ; le critère se retrouve dans la fiche « logement décent » de service-public.fr. L’état des lieux est votre carnet d’entretien : faites-y inscrire cocons, fils et mues, avec des clichés.',
      'Reste ce que personne ne possède seul, une cave commune, une gaine, une toiture. Le **syndic** y commande l’intervention, et la désinsectisation des parties communes peut être récupérée sur les locataires au titre des charges. L’attestation que nous remettons dit où se trouvait le défaut ([répartition des frais de nuisibles en location](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le coût d’un traitement anti-mites à Poissy ?', a: 'Le premier niveau est à **120 € TTC**, pour une cuisine ou une penderie. Un pavillon avec garage, un appartement entier ou un local d’entreprise nécessitent un devis, toujours gratuit. Le contenu de chaque niveau est expliqué dans les [tarifs contre les mites](/tarifs/mites).' },
    { q: 'J’habite un pavillon de brique : par où passent les papillons de la cuisine ?', a: 'Cherchez d’abord à l’intérieur, dans un endroit que vous ne rattachez pas à la cuisine : graines du garage, nourriture du chat, fleurs séchées de l’entrée. Une fois ces trois points contrôlés, passez aux étagères et au plafond.' },
    { q: 'Sur l’île de Migneaux, je mets mes tapis à l’étage par précaution : quelles vérifications ?', a: 'Une par face. Brossez dehors, aspirez l’envers et cherchez de la soie dans les franges. Un tapis douteux voyage dans une housse fermée et reste isolé en haut. Si vous découvrez des larves, ne le redescendez pas avant d’avoir pris conseil.' },
    { q: 'Dans ma résidence de Beauregard, le voisin a aussi des mites : faut-il traiter ensemble ?', a: 'C’est le plus efficace quand les deux cuisines sont actives. Chacun trie de son côté, puis les interventions sont calées à la même période. Si un seul logement contient une source, le traiter suffit et l’autre surveille.' },
    { q: 'Je travaille en horaires décalés : pouvez-vous venir en dehors de la journée ?', a: 'Oui. Les rendez-vous du soir, du samedi et du dimanche sont au même tarif que les autres. Précisez vos heures de repos lors de l’appel, ainsi que l’étage et les possibilités de stationnement.' },
    { q: 'Mon vestiaire d’entreprise a des vestes de laine trouées : est-ce une mite ou l’usure ?', a: 'Un frottement use toujours le même endroit, une larve attaque au hasard des plis et laisse de la soie. Photographiez l’intérieur du col et le fond du casier. Si des larves sont présentes, tous les casiers d’une même rangée sont à contrôler.' },
    { q: 'Quels points contrôler avant de louer un appartement près de la gare de Poissy ?', a: 'Le haut des placards, les charnières, l’arête du plafond de la cuisine, puis les coins de la penderie et le dessous d’une moquette décollée. Des étuis blancs ou des fils méritent une ligne dans l’état des lieux.' },
    { q: 'J’ai une cage avec des oiseaux : que faire de leurs graines ?', a: 'Gardez-les dans un récipient à joint et videz la mangeoire régulièrement. Elles comptent parmi les aliments préférés de la mite alimentaire. Pensez aussi au tiroir de la cage : graines tombées et plumes y nourrissent, chacune, une espèce différente.' },
    { q: 'Les hameaux du sud de Poissy sont-ils desservis ?', a: 'Oui, Béthemont et la Bidonnière comme le reste de la commune. Une maison isolée peut avoir une grange, un grenier, un stock de grain : signalez-le en demandant le devis, car ces volumes allongent le contrôle.' },
    { q: 'Comment reconnaître une larve de mite alimentaire ?', a: 'C’est une petite chenille de **12 à 14 mm**, blanc sale ou rosée. Elle avance sur un mur ou se tient dans un amas de denrée filée. Si vous en suivez une, vous la verrez chercher un angle en hauteur pour y tisser un cocon.' },
    { q: 'Le papillon est mort, le problème est-il réglé ?', a: 'Pas nécessairement. L’adulte a pu pondre avant. L’université du Kentucky insiste sur ce point : la solution consiste à localiser puis détruire l’aliment infesté. Tant qu’il reste en place, un nouveau papillon remplacera le précédent.' },
    { q: 'Peut-on garder un paquet de riz jamais ouvert ?', a: 'Oui s’il est intact et propre à l’intérieur. Observez-le à travers le film, retournez-le, cherchez des grains reliés entre eux. Transvasez-le ensuite. Un emballage carton doit être ouvert, faute de quoi l’on ne contrôle rien.' },
    { q: 'Pourquoi mes pulls sont-ils attaqués et pas mes chemises ?', a: 'Parce que la laine se digère, le coton non. Les larves suivent la matière et l’odeur : un pull porté puis rangé les attire davantage qu’un pull lavé. Vos chemises risquent surtout d’être voisines d’un foyer.' },
    { q: 'Une couette en plumes peut-elle abriter des mites ?', a: 'Oui, les plumes font partie de leur alimentation. Vérifiez les coutures de l’enveloppe et l’endroit où elle est rangée l’été. Un lavage à chaud, si l’étiquette le prévoit, ou un froid prolongé réglera le cas d’une couette encore saine en apparence.' },
    { q: 'Combien de temps dure le traitement d’un textile par le froid ?', a: 'Deux semaines au moins, entre **−18 et −20 °C**, d’après les consignes d’English Heritage. Sac hermétique, vêtement sec, retour lent à la température de la pièce. Une nuit au congélateur donne seulement bonne conscience.' },
    { q: 'Le bois de cèdre et la lavande forment-ils un bon entretien préventif ?', a: 'Ils parfument, ils n’entretiennent pas. Le cèdre est rarement efficace selon l’université du Kentucky. Un bon entretien se résume à trois mots, laver, fermer, vérifier. Pour des larves déjà présentes, il faut un traitement.' },
    { q: 'Les boules antimites d’autrefois sont-elles encore autorisées ?', a: 'Celles au paradichlorobenzène ne le sont plus : l’Union européenne n’admet plus cette substance comme biocide depuis 2008. Si vous en retrouvez au fond d’une malle, sortez-les, aérez, et ne les replacez pas parmi vos lainages.' },
    { q: 'Une mite peut-elle me piquer ou me rendre malade ?', a: 'Aucune des deux ne pique, et l’on ne connaît pas de maladie qu’elles transmettraient. Une allergie reste possible avec la mite des vêtements. Un avis médical s’impose si la gêne revient chaque fois que vous ouvrez l’armoire.' },
    { q: 'Quelles communes autour de Poissy desservez-vous contre les mites ?', a: 'Parmi celles qui touchent Poissy, [Saint-Germain-en-Laye](/mites/saint-germain-en-laye), [Achères](/mites/acheres) et, sur l’autre rive, [Carrières-sous-Poissy](/mites/carrieres-sous-poissy). Notre page [services mites](/services/mites) présente la méthode pour toute l’Île-de-France.' },
    { q: 'Que préparer avant de vous joindre ?', a: 'L’équivalent d’une carte grise : adresse, type de logement, pièces touchées, date du premier signe, photos. Appelez le **07 68 07 72 19** ou passez par WhatsApp. Un **exterminateur** vous donne un premier diagnostic, sans frais.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Poissy', 'construction automobile, île de Migneaux, Beauregard, pavillons de brique et de meulière, types de logements'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Poissy (78300) : la fiche de contrôle en 7 points',
      points: [
        '**Voyant** : aile bicolore, voir la cuisine ; aile dorée, voir la penderie.',
        '**Capot** : ouvrir tous les paquets, même neufs, et soulever tous les tapis.',
        '**Cause** : un aliment, un textile ou un nid, à retirer avant le traitement.',
        '**Réparation** : aspiration, vapeur sèche, froid, insecticide dans les fentes au besoin.',
        '**Tarif** : 120 € TTC pour démarrer, devis pour un logement ou une entreprise ([barème complet](/tarifs/mites)).',
        '**Essai** : pièges de contrôle et garantie d’un an.',
        '**Urgence** : assistance 7j/7, soirs et dimanches au même prix.',
      ],
    },
    barometre: 'Nos repères techniques sont vérifiables, chaque valeur ayant sa source en bas de page. Deux notices à garder sous la main : [mites des vêtements, origine et traitement](/blog/mites-vetements-origine-traitement-prevention) et [mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Le voyant n’a ni la bonne forme ni la bonne couleur ? Consultez [notre outil d’identification](/identifier-nuisible) : il passe en revue d’autres insectes que l’on prend pour des mites.',
    methodes: {
      titre: 'L’atelier : quels outils pour un traitement anti-mites à Poissy ?',
      intro: 'Chaque réparation a son outil, et aucun outil ne répare tout. Nous venons avec l’ensemble et choisissons après le contrôle, en fonction des matières et de l’accès.',
      items: [
        { t: 'L’aspirateur, l’outil de base', x: 'Il passe partout où un doigt ne va pas : trous de taquets, coulisses, coins de plafond, bordures de tapis. Il retire l’insecte à tous ses stades et permet de voir l’état réel du support.' },
        { t: 'La vapeur sèche, l’outil de chaleur', x: 'Une tête étroite pour les joints, une plus large pour les tapis et les fauteuils résistants. L’effet s’arrête quand la buse s’éloigne, si bien que la couverture de la zone doit être complète.' },
        { t: 'Le froid, l’outil des matières sensibles', x: 'Pour une étoffe que ni l’eau chaude ni la vapeur ne ménageraient. Le textile est emballé, daté, puis laissé deux semaines à basse température. C’est un traitement lent, mais doux.' },
        { t: 'L’insecticide, l’outil réglementé', x: 'Il se manie avec un Certibiocide et se limite aux endroits inaccessibles, fente de plinthe, arrière de caisson, joint creux. Les conditions de retour dans la pièce vous sont précisées.' },
        { t: 'Le piège à phéromones, le compteur', x: 'Comme un compteur, il mesure et ne répare pas. On le lit à intervalles réguliers, et le traitement est jugé bon quand le chiffre ne bouge plus.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos mites à notre société de désinsectisation à Poissy',
      items: [
        { t: 'Une liste, pas une impression', x: 'Chaque point est vu et commenté, ce qui évite de traiter une pièce sur un simple doute.' },
        { t: 'Un tarif lisible', x: 'À partir de 120 € TTC pour une pièce, communiqué avant le rendez-vous et valable le dimanche.' },
        { t: 'Des horaires d’équipe', x: 'Tôt, tard, le week-end : nous nous calons sur votre rythme de travail.' },
        { t: 'Une réparation mesurée', x: 'Vapeur ou froid quand ils suffisent, insecticide quand les fentes l’exigent, jamais sur vos vêtements.' },
        { t: 'Une allure banale', x: 'Un véhicule sans marquage est possible, il suffit de le demander.' },
        { t: 'Un document en fin de visite', x: 'L’attestation sert auprès d’un bailleur, d’un syndic ou d’un inspecteur, et la garantie dure un an.' },
      ],
    },
    attente: {
      titre: 'Mites à Poissy, avant le contrôle : préparer le logement sans dérégler l’enquête',
      faire: [
        'Photographier le **papillon à plat**, de dessus, avant de le déplacer.',
        'Retenir **l’heure et la pièce** de chaque observation pendant quelques jours.',
        'Regrouper les denrées suspectes dans un **sac étanche**, hors du logement.',
        'Placer les lainages atteints sous **housse**, sans les agiter.',
        'Rendre accessibles le **garage**, la cave et le dessus des meubles.',
      ],
      eviter: [
        'Jeter tout le contenu du placard **avant** d’avoir trouvé la source.',
        'Percer ou démonter des meubles **sans nécessité**.',
        'Vaporiser un produit sur des **denrées** ou de la vaisselle.',
        'Suspendre un vêtement atteint au milieu des **autres**.',
        'Reporter l’appel parce que le papillon **a disparu**.',
      ],
      note: 'Les trous sont là, la soie non : prenez deux minutes pour lire notre article sur [les anthrènes](/blog/anthrenes-origine-traitement), l’autre amateur de laine.',
    },
    tarifsIntro: 'À Poissy, trois données fixent le prix : l’espèce, le nombre de points à traiter, les matières en présence. Une image et quelques réponses par téléphone permettent de vous l’annoncer avant la visite.',
    garantie: {
      titre: 'Contre-visite : comment s’applique la garantie contre les mites à Poissy',
      paras: [
        'Après une réparation, un dernier hoquet est possible. Un papillon sorti d’un cocon ancien entre dans cette catégorie, et le piège vous dira s’il est seul. Un défaut qui revient se reconnaît autrement : larve en mouvement, denrée neuve filée, tapis de nouveau entamé.',
        'Vous avez alors **un an** pour demander la contre-visite. Nous rouvrons la fiche, contrôlons les points classés « à surveiller » et organisons un nouveau passage si besoin. L’entretien courant vous revient : bocaux fermés, textiles propres avant rangement, garage tenu à l’œil.',
      ],
    },
    pros: {
      titre: 'Ateliers, commerces, restauration collective : les mites chez les professionnels de Poissy',
      intro: 'Ville industrielle et commerçante, Poissy a des locaux de toutes tailles. Le contrôle suit un ordre établi avec vous, et le devis distingue chaque zone. En savoir plus : [nuisibles, notre offre aux professionnels](/professionnels).',
      items: [
        { t: 'Restauration d’entreprise', x: 'Réserve sèche, chariots, distributeurs : nous vérifions les points de stockage. La maîtrise des nuisibles fait partie des exigences du règlement (CE) n° 852/2004.' },
        { t: 'Boulangeries et épiceries', x: 'Farines, graines, fruits secs : nous isolons les lots douteux, aspirons les rayonnages et traitons les joints avant la reprise de l’activité.' },
        { t: 'Vestiaires et tenues de travail', x: 'Les vêtements chauds en laine et les chaussures en cuir demandent un contrôle des casiers. L’intervention est programmée entre deux équipes.' },
        { t: 'Garnissage, tapisserie, ameublement', x: 'Feutres, laines et plumes entrent dans la fabrication des sièges. Un rouleau contaminé doit être repéré à la livraison, et l’atelier surveillé ensuite.' },
      ],
    },
    prevention: {
      titre: 'Le carnet d’entretien d’un logement pisciacais : éviter les mites en cinq points',
      items: [
        { t: 'Les niveaux', x: 'Un bocal presque vide se termine avant qu’un neuf ne soit ouvert. Les fonds anciens nourrissent les larves.' },
        { t: 'Le lavage', x: 'Aucun lainage n’est remisé après usage sans nettoyage, même s’il paraît net.' },
        { t: 'Les joints', x: 'Vérifiez les couvercles, les housses, la porte de la penderie. Une fermeture qui bâille équivaut à une absence de fermeture.' },
        { t: 'Le garage', x: 'Graines et croquettes en bac rigide, cartons de textiles surélevés et ouverts deux fois par an.' },
        { t: 'Le toit', x: 'Si des oiseaux ont niché, attendez leur départ, ôtez le nid et rebouchez l’accès pour l’année suivante.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Poissy (78300) : un dépannage tous les jours',
      paras: [
        'Certaines pannes immobilisent : une réserve de restaurant inutilisable, des larves dans la chambre d’un nourrisson, une tenue de laine attendue lundi. Pour ces **urgences**, le standard reste ouvert le soir, le week-end et les jours fériés, sans changement de tarif.',
        'Le dépannage commence au téléphone, au **07 68 07 72 19**, ou par WhatsApp avec une image. L’**exterminateur de mites** vous indique quoi mettre à l’arrêt et réserve votre passage.',
      ],
    },
    mairieNote: 'À Poissy, une infestation de mites dans un logement ne se règle pas en **mairie**. Votre **propriétaire** ou votre **syndic** est le bon guichet, selon l’endroit touché ; le service d’hygiène communal intervient lorsque la salubrité d’un immeuble est en jeu.',
  },
}

export default fiche
