// Mites à Bondy (25/12/2026). Angle : les barrières. Ce qui arrête une mite (joint, housse close, froid) et ce qui ne l’arrête pas (carton, élastique, cloison), dans une ville coupée par le canal, l’A3 et les voies ferrées.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/bondy.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93010', 'Bondy')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le canal de l’Ourcq, l’ancienne nationale et les voies ferrées découpent Bondy en morceaux. Les mites, elles, passent : sous un couvercle mal vissé, par une housse entrouverte, d’un garage à une cuisine. Nous cherchons la brèche, nous traitons le foyer, puis nous vous montrons ce qui les arrête pour de bon.',
  societe: {
    titre: 'Mites à Bondy (93140) : notre société de désinsectisation cherche la brèche',
    paras: [
      'Il existe deux mites domestiques, et chacune a sa frontière. La **mite alimentaire** ne prospère que si elle atteint une denrée sèche ; la **mite des vêtements**, que si elle touche une fibre animale. Tout le reste en découle. Quand un papillon tourne dans votre cuisine ou qu’un gilet se troue, la question n’est pas « pourquoi moi ? » mais « **par où sont-elles passées** ? ». C’est sous cet angle que notre **société de désinsectisation** examine un logement.',
      'Bondy réunit **50 595 habitants** sur **5,46 km²** (Insee). Wikipédia y recense **70,1 %** d’appartements et **28,1 %** de maisons en 2020 : grands ensembles au nord du canal, lotissements de brique et de meulière au sud. En immeuble, l’obstacle à examiner est la porte palière ou la gaine. En pavillon, c’est la porte du garage, le grenier, l’abri. Les brèches ne se ressemblent pas, et le **traitement** non plus.',
      'Nous venons de Saint-Maurice tous les jours, y compris le week-end, avec des techniciens titulaires du **Certibiocide**. Si votre visiteur est rayé de jaune, consultez plutôt la page [nid de guêpes à Bondy](/destruction-nid-guepes/bondy). Si vos boutons apparaissent la nuit, voyez [punaises de lit à Bondy](/punaises-de-lit/bondy).',
    ],
  },
  chiffres: [
    { valeur: '50 595', texte: 'habitants à Bondy, soit 9 262 par km² : peu de distance entre deux cuisines, et quelques portes ouvertes entre les deux.', source: GEO },
    { valeur: '2 à 14 jours', texte: 'pour qu’un œuf de mite alimentaire éclose. Un paquet mis en bocal trop tard peut donc enfermer les larves avec la farine.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'environ, la taille maximale d’une larve de mite des vêtements. À la naissance elle est minuscule : une fermeture à moitié tirée lui suffit.', source: UKY_609 },
    { valeur: '−18 à −20 °C', texte: 'pendant au moins deux semaines : le froid est une barrière que les larves cachées dans un lainage ne franchissent pas.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Du nord du canal à la Mare-à-la-Veuve : les passages des mites à Bondy',
    intro: 'Selon Wikipédia, le canal, l’ancienne RN 3, les autoroutes et les voies ferrées forment de vraies **coupures** dans la ville. À l’échelle d’un logement, nous cherchons l’inverse : les endroits où plus rien ne sépare l’insecte de sa nourriture.',
    zones: [
      {
        nom: 'Au nord du canal, les grands ensembles',
        texte: 'Construits à partir de la fin des années 1950, ces immeubles superposent les cuisines. La cloison fait écran ; le **passage des tuyaux**, la gaine et la porte palière, un peu moins. Une mite alimentaire en profite pour changer d’étage, mais elle ne reste que si elle trouve à manger. La meilleure protection est donc la vôtre : **des denrées inaccessibles**. Si les papillons persistent, le bailleur doit être informé.',
        photo: photoVille('bondy', 'canal.jpg', 'Le canal de l’Ourcq et ses peupliers vus depuis le pont de la Forêt à Bondy', 'Le **canal de l’Ourcq** sépare le nord du reste de Bondy. Entre deux appartements, les mites trouvent des passages plus discrets.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Ourcq_vu_depuis_Pont_For%C3%AAt_-_Bondy_(FR93)_-_2022-04-03_-_2.jpg'),
      },
      {
        nom: 'Le centre-bourg et l’ancienne mairie',
        texte: 'L’**ancienne mairie**, devenue conservatoire, l’église Saint-Pierre, des commerces et des maisons anciennes : le bourg a l’épaisseur du temps. Prenez un plancher aux lames disjointes, un placard mural, une cave : une larve de mite des vêtements peut y rester à l’abri de la lumière, entre un tapis et une armoire. Nous suivons le bas des murs à la lampe, puis nous aspirons chaque jour du plancher.',
        photo: photoVille('bondy', 'ancienne-mairie.jpg', 'La façade de l’ancienne mairie de Bondy, devenue conservatoire', 'L’**ancienne mairie** : dans les maisons du bourg, un plancher disjoint laisse passer les larves d’un tapis à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conservatoire_Musique_Bondy_4.jpg'),
      },
      {
        nom: 'Le Mainguy et les pavillons de brique',
        texte: 'Une carte postale ancienne montre déjà les maisons et les jardins du **Mainguy**. Dans un pavillon, la porte entre le **garage et la cuisine** est la frontière la plus poreuse de la maison. Croquettes, graines pour oiseaux ou farine achetée en grand format derrière elle, et les papillons finissent sur le plan de travail. Nous traitons la réserve et la pièce, jamais l’une sans contrôler l’autre.',
        photo: photoVille('bondy', 'mainguy-pavillons.jpg', 'Carte postale ancienne des maisons et jardins du quartier pavillonnaire du Mainguy à Bondy', 'Le **Mainguy** sur une carte postale ancienne : dans un pavillon, une réserve au garage peut nourrir les mites de la cuisine.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Bondy.Maingui.jpg'),
      },
      {
        nom: 'La gare de Bondy et ses immeubles',
        texte: 'RER E, tramway T4 : la **gare** voit passer du monde, et les logements proches changent parfois de mains. Chaque emménagement apporte ses cartons. Un paquet de riz entamé, une couverture roulée ou un coussin de plumes franchissent le seuil sans contrôle. Notre conseil tient en un geste : **ouvrir sur le palier ou le balcon** ce qui vient d’ailleurs, avant de le ranger avec le reste.',
        photo: photoVille('bondy', 'gare.jpg', 'Les quais de la gare de Bondy, sur la ligne du RER E', 'La **gare de Bondy** : à chaque emménagement, un carton non vérifié peut faire entrer des mites chez vous.', 'Maryanna', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Bondy_Gare.jpg'),
      },
      {
        nom: 'La Mare-à-la-Veuve et les jardins du sud',
        texte: 'Chemins verts, jardins et pavillons autour du parc du même nom. Ici, la limite à surveiller est celle du **dehors et du dedans**. Un nid vide contre une lucarne, un seau de graines dans l’abri, une couverture de laine oubliée sur un banc de jardin : trois points de départ possibles. Nous inspectons les annexes accessibles, puis la pièce qui les touche.',
        photo: photoVille('bondy', 'mare-veuve.jpg', 'Un chemin bordé de verdure dans le quartier de la Mare-à-la-Veuve à Bondy', 'Un chemin de la **Mare-à-la-Veuve** : côté jardin, graines et nids vides peuvent alimenter les mites de la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Mare_Veuve_-_Bondy_(FR93)_-_2022-04-02_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite a franchi votre porte à Bondy ? Quatre images pour trancher',
    intro: 'Avant de fermer une brèche, il faut savoir qui l’emprunte. Voici les deux espèces, l’état dans lequel on les trouve et la trace qu’elles laissent. Une photo sur WhatsApp suffit si vous n’êtes pas sûr de vous.',
    items: [
      {
        nom: 'Celle qui vise le garde-manger',
        texte: 'Au repos, la **pyrale des fruits secs** semble porter un manteau en deux morceaux : le haut est clair, le bas cuivré. Elle vole, et peut donc passer d’un appartement à l’autre. Son objectif est de pondre au contact de la nourriture. Un couvercle qui ferme vraiment la condamne à chercher ailleurs ; un pli de papier ou une pince à linge, non.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : son but est d’atteindre une denrée sèche. Un vrai joint l’en empêche, un pli de papier non.' },
      },
      {
        nom: 'Celle qui n’est pas allée plus loin',
        texte: 'Trouvée morte entre deux boîtes, elle a tout de même pu pondre avant. Regardez l’intérieur des paquets voisins à la lumière : la farine infestée forme de **petits amas retenus par des fils**. Une chenille claire, parfois rosée, grimpant vers le plafond, confirme que la barrière a cédé quelque part. L’adulte ne vous dira pas où ; les larves, si.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** sur une étagère : les paquets rangés autour d’elle sont les premiers à ouvrir.' },
      },
      {
        nom: 'Celle qui se faufile dans la penderie',
        texte: 'Entre **7 et 10 mm**, un reflet d’or pâle, une préférence marquée pour l’obscurité : la mite des vêtements ne traverse pas une pièce éclairée si elle peut l’éviter. Elle suit les plis, les ourlets, le dessous des meubles. Une porte d’armoire qui ferme bien ne la gêne pas si elle est déjà dedans, venue avec une écharpe ou un chapeau.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : petite et dorée, elle entre dans l’armoire avec un lainage plus que par la porte.' },
      },
      {
        nom: 'La trace de son passage',
        texte: 'Un trou net au bord d’un revers, une surface rasée comme au rasoir, de minces **tubes ou plaques de soie** : la larve a mangé là, à l’abri. Ses crottes prennent la teinte de l’étoffe et passent pour de la poussière. Si vous voyez à la place des peaux vides hérissées de poils, la coupable est la larve de l’**anthrène**, et la recherche se fait autrement.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine percée** : la soie et les petites crottes désignent la mite plutôt que l’anthrène.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui arrête une mite, et ce qui n’arrête rien du tout',
    paras: [
      'Prenons la cuisine. Un sachet replié, un élastique, une boîte en carton : à nos yeux, c’est fermé. Pour une larve qui vient d’éclore, c’est ouvert. Le **bocal à joint** et la boîte rigide au couvercle ajusté jouent leur rôle dans les deux sens : ils empêchent l’insecte d’entrer et, si le paquet était déjà contaminé à l’achat, ils l’empêchent de sortir. Vous perdez un bocal de semoule, pas une étagère.',
      'Dans la chambre, l’illusion s’appelle la **housse**. Une housse close protège un manteau propre ; elle enferme aussi, avec lui, les œufs qu’il portait déjà. L’ordre des opérations fait donc toute la différence : laver ou faire nettoyer, sécher, puis enfermer. La transpiration attire les larves, si bien qu’un pull « porté une seule fois » n’a rien d’un pull propre à leurs yeux.',
      'Certaines barrières sont de pure réputation. Le **bois de cèdre** est rarement efficace, d’après l’université du Kentucky. L’hiver ne sert pas de rempart non plus : la mite alimentaire se reproduit toute la saison froide dans un logement où il fait environ **20 °C**. Une cuisine impeccable, enfin, n’est pas protégée par sa seule propreté, car l’insecte arrive avec les courses.',
      'Reste la **barrière entre voisins**. Au nord du canal comme près de la gare, un étage infesté peut réalimenter les autres. On ne peut pas murer une porte palière, mais on peut faire en sorte que chaque cuisine soit une impasse : des denrées closes, des miettes aspirées, un piège de surveillance posé par le technicien. Un papillon qui ne trouve rien ne fonde pas de colonie.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Bondy (93140) : ouvrir, vider, traiter, refermer',
    etapes: [
      { t: 'Ouvrir le dossier', x: 'Vous nous adressez deux photos, l’une de l’insecte ou du dégât, l’autre de la pièce. Nous répondons avec l’espèce et le prix, à partir de **120 € TTC pour une pièce**. Au-delà, un devis gratuit précise ce qui sera traité ([prix du traitement des mites](/tarifs/mites)).' },
      { t: 'Vider la réserve de nourriture', x: 'Le technicien remonte jusqu’à ce que mangent les larves : paquet éventré, croquettes, lentilles tombées derrière un tiroir, écharpe au fond d’un sac, tapis roulé. Il vous dit ce qui se garde et ce qui sort du logement. **Tant que la source reste, aucune barrière ne tient.**' },
      { t: 'Traiter les passages', x: 'Fentes, trous d’étagères, jonction du mur et du plafond, dessous de plinthes : l’**aspirateur** passe en premier, la **vapeur sèche** ensuite sur les supports adaptés. L’**insecticide ciblé** intervient quand les larves sont éparpillées. Il ne touche ni vos aliments, ni vos vêtements, ni vos draps. Aux textiles délicats, nous réservons le **froid**.' },
      { t: 'Refermer, et vérifier', x: 'Vous rangez les denrées en contenants clos et les lainages propres en housses. Des **pièges à phéromones** montrent, semaine après semaine, si des mâles volent encore. Vous êtes couvert par une **garantie d’un an**, avec un nouveau passage si besoin et une attestation sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Bondy (93140) : cinq brèches que l’on imagine rarement',
    cas: [
      { t: 'La porte du garage', x: 'Situation type en pavillon : les placards de la cuisine ont été triés deux fois, et les papillons entrent toujours. Derrière la porte de communication, un grand sac de croquettes est fermé par une simple pince. Nous retirons le sac, nous traitons le coin du garage, et la suite de la réserve passe en bidon étanche.' },
      { t: 'Le couvercle de la jarre à biscuits', x: 'Elle est belle, elle est posée sur l’étagère, et son couvercle repose sans joint. Imaginons des larves dans le fond, sous les miettes. Une jarre se lave et resservira pour des objets ; les biscuits, eux, demandent un contenant qui ferme. Le traitement des angles du placard complète le nettoyage.' },
      { t: 'Le carton rapporté de chez un parent', x: 'Des manteaux, un feutre, deux édredons, posés dans l’entrée « pour l’instant ». Dans ce scénario, le carton est la brèche : la mite n’est pas entrée, on l’a portée. Tout passe en sacs étanches, puis au nettoyage ou au froid. L’entrée et la penderie voisine sont inspectées par précaution.' },
      { t: 'La gaine technique d’un immeuble', x: 'Imaginons quatre cuisines l’une au-dessus de l’autre et des papillons à chaque niveau. Cas type où le traitement d’un seul logement tourne en rond. Le gestionnaire coordonne un contrôle de la colonne ; nous repérons la cuisine d’origine, puis nous traitons celles qui en ont besoin.' },
      { t: 'Le rideau de la réserve', x: 'Dans une petite épicerie, la réserve n’est séparée de la vente que par un rideau. Un sac de fruits secs infesté derrière lui, et les papillons apparaissent devant les clients. On écarte le lot, on traite le local fermé, on range les vracs en bacs couverts. Le règlement (CE) n° 852/2004 va dans ce sens.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Bondy : la limite entre ce que paient le locataire et le propriétaire',
    paras: [
      'La limite passe par une question : **d’où vient l’insecte ?** S’il est né dans vos provisions ou dans votre armoire, la dépense est la vôtre. Un propriétaire occupant se trouve dans la même position qu’un locataire.',
      'S’il était dans les murs avant vous, la limite se déplace. Un bailleur doit livrer un logement **exempt d’infestation par des nuisibles et des parasites** : c’est l’article 6 de la loi du 6 juillet 1989, et le logement décent défini par service-public.fr suppose la même chose. Photographiez les cocons le jour de votre arrivée, envoyez un écrit, gardez une copie. Une attestation de notre part décrit ce qui a été trouvé.',
      'S’il vient d’une partie commune, cave, gaine ou toit, le **syndic** prend le relais, et la désinsectisation peut être récupérée dans les charges. Notre article détaille ces trois limites avec des exemples : [nuisibles, qui paie entre locataire, bailleur et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Une mite peut-elle traverser un sachet en plastique ?', a: 'Ne comptez pas sur un sachet fin pour l’arrêter, ni sur du carton. Une larve se glisse aussi par un pli ou un bord mal soudé. Le verre à joint et la boîte rigide bien ajustée sont les contenants à privilégier pour tout ce qui est sec.' },
    { q: 'J’habite au nord du canal à Bondy : les mites montent-elles par les gaines ?', a: 'Le papillon de la mite alimentaire peut emprunter une gaine, une porte ou une fenêtre. Il ne s’installe que s’il accède à une denrée. Contrôlez vos paquets ; si tout est clos et que des insectes arrivent encore, faites-le savoir à votre bailleur par écrit.' },
    { q: 'Dans mon pavillon du Mainguy, les mites viennent du garage : faut-il traiter les deux pièces ?', a: 'Il faut contrôler les deux, et traiter là où vivent les larves. Si le foyer est au garage, la cuisine peut n’avoir besoin que d’un tri et d’une aspiration des angles. Le devis distingue les deux, à partir de vos photos.' },
    { q: 'Quel tarif prévoir pour des mites à Bondy ?', a: 'À partir de **120 € TTC** si une seule pièce est touchée. Un appartement complet, une maison avec garage et grenier ou un commerce sont chiffrés sur devis, sans frais. Consultez la [grille des tarifs mites](/tarifs/mites).' },
    { q: 'Un tapis de laine sur parquet ancien, près de l’église Saint-Pierre : que surveiller ?', a: 'Les bords, l’envers et la partie prise sous un meuble. Soulevez-le à la belle saison comme en hiver, aspirez les deux faces et les lames du dessous. Si vous trouvez de la soie, ne le secouez pas au balcon : enfermez-le et envoyez-nous une image.' },
    { q: 'Je loge près de la gare et j’emménage : comment ne pas apporter de mites ?', a: 'Ouvrez les paquets entamés avant de les emballer, jetez ceux qui sont douteux, lavez les lainages et transportez-les en sacs fermés. À l’arrivée, jetez un regard aux trous d’étagères et au plafond de la cuisine. Vous saurez ainsi qui était là en premier.' },
    { q: 'Le jardin de la Mare-à-la-Veuve peut-il faire entrer des mites chez moi ?', a: 'Pas le jardin lui-même, plutôt ce qui peut y être rangé : graines pour oiseaux, couverture de laine dans l’abri, nid abandonné contre le toit. Rapprochez ces objets de votre liste de contrôle, et stockez les graines dans un contenant rigide.' },
    { q: 'Une boutique du centre de Bondy peut-elle être traitée sans fermer ?', a: 'Nous venons en dehors des heures d’ouverture, soirée et dimanche compris, au même tarif que le reste du temps. La réserve est traitée pendant que la boutique est vide, denrées et textiles protégés. Le devis est établi après examen des photos.' },
    { q: 'Mon paquet neuf contient des larves : est-ce le magasin ?', a: 'C’est possible, une denrée peut être contaminée avant l’achat. Si vous venez de l’ouvrir, photographiez-le et rapportez-le. S’il a passé des semaines sur l’étagère, il a tout aussi bien pu être atteint chez vous. Dans les deux cas, vérifiez ses voisins.' },
    { q: 'Mettre un paquet infesté dans un bocal, est-ce une bonne idée ?', a: 'Seulement pour l’isoler le temps de le jeter. Les larves enfermées continuent de manger. Le bocal protège une denrée saine ; il ne guérit pas une denrée atteinte. Pour un petit sac de graines encore propre, l’université du Kentucky indique 4 jours à −18 °C.' },
    { q: 'Pourquoi trouve-t-on la mite alimentaire en plein hiver ?', a: 'Parce que votre cuisine ignore l’hiver. Dès que la température avoisine 20 °C, les papillons émergent et la reproduction se poursuit. Le cycle peut tomber à **25 jours**, d’après l’université du Kentucky, quand toutes les conditions sont réunies.' },
    { q: 'Les larves de la cuisine vont-elles finir dans mon armoire ?', a: 'Non. Chacune des deux espèces reste fidèle à sa nourriture : céréales et fruits secs pour l’une, laine et plumes pour l’autre. Si les deux pièces sont touchées, vous avez deux problèmes distincts. Notre comparatif donne [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Comment protéger un manteau de laine jusqu’à l’hiver prochain ?', a: 'Nettoyez-le, laissez-le sécher, videz les poches, puis glissez-le dans une housse qui ferme sur toute sa longueur. Un vêtement porté régulièrement court peu de risques ; c’est celui que l’on ne touche plus qui en a besoin. Vérifiez-le une fois en cours de saison.' },
    { q: 'Un coussin en plumes peut-il être atteint ?', a: 'Oui, les plumes figurent au menu de la mite des vêtements, comme le feutre, la fourrure et le cuir. Observez les coutures de l’enveloppe. Si elles sont intactes et que rien ne tombe, un nettoyage selon l’étiquette suffit ; sinon, isolez-le dans un sac étanche.' },
    { q: 'Vos pièges empêchent-ils les mites d’entrer ?', a: 'Ils ne font pas barrage. Leur odeur attire des mâles déjà présents, d’une seule espèce, et nous renseigne sur l’activité. Une femelle fécondée passe à côté sans s’arrêter. L’élimination se joue dans le tri et le traitement des cachettes.' },
    { q: 'Le produit utilisé est-il posé partout dans la pièce ?', a: 'Non, uniquement dans les fentes et derrière les éléments fixes, une fois les denrées et les textiles sortis. S’il n’est pas nécessaire, nous nous en passons : aspiration, vapeur et froid règlent bien des foyers accessibles. Le délai de retour vous est précisé.' },
    { q: 'Les mites présentent-elles un danger pour la santé ?', a: 'Elles ne piquent pas et l’on ne connaît pas de maladie transmise par elles. Des allergies sont décrites avec la mite des vêtements. Un aliment envahi de soie et de déjections, lui, part à la poubelle. Pour toute réaction, votre médecin est le bon interlocuteur.' },
    { q: 'Les boules antimites forment-elles une bonne barrière ?', a: 'Non. Leur ancien composant, le paradichlorobenzène, est exclu des biocides autorisés dans l’Union européenne depuis 2008. Et une odeur, quelle qu’elle soit, ne détruit pas des larves déjà nourries. Lavage, séchage, housse close : voilà l’enchaînement utile.' },
    { q: 'Quelles villes proches de Bondy couvrez-vous contre les mites ?', a: 'Toutes ses voisines : [Bobigny](/mites/bobigny), [Drancy](/mites/drancy), [Le Blanc-Mesnil](/mites/le-blanc-mesnil), [Aulnay-sous-Bois](/mites/aulnay-sous-bois), [Les Pavillons-sous-Bois](/mites/les-pavillons-sous-bois), [Villemomble](/mites/villemomble), [Rosny-sous-Bois](/mites/rosny-sous-bois) et [Noisy-le-Sec](/mites/noisy-le-sec). La marche suivie est décrite sur la page [mites : notre service](/services/mites).' },
    { q: 'Comment obtenir une réponse rapide à Bondy ?', a: 'Par une photo WhatsApp ou un appel au **07 68 07 72 19**, n’importe quel jour. Indiquez ce que vous avez vu, ce que vous avez déjà fermé ou jeté, et si un voisin est concerné. Le devis ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Bondy', 'canal de l’Ourcq, quartiers, habitat, transports'),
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
      titre: 'Se débarrasser des mites à Bondy (93140) : 7 repères pour fermer la porte',
      points: [
        '**Deux espèces, deux frontières** : la denrée sèche d’un côté, la fibre animale de l’autre.',
        '**Ce qui ne ferme pas** : papier plié, carton, sachet fin, couvercle sans joint.',
        '**Ce qui ferme** : bocal à joint, boîte rigide, housse close sur un lainage propre.',
        '**La source d’abord** : enfermer un paquet infesté ne le soigne pas.',
        '**Prix** : dès 120 € TTC pour une cuisine ou une penderie ([tarifs](/tarifs/mites)).',
        '**Traitement** : aspiration, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Urgence** : 7j/7, soirées et week-ends au même prix, garantie 1 an.',
      ],
    },
    barometre: 'Nous n’avançons aucune donnée sans source : tailles, durées et températures sont tirées de documents publics, à retrouver en fin de page. La suite, côté cuisine, se lit dans [les mites alimentaires, de l’achat au traitement](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Pas de papillon, mais une bestiole au fond d’un bocal ? Confrontez-la aux photos de [l’outil d’identification](/identifier-nuisible) : tous les insectes de placard ne sont pas des mites.',
    methodes: {
      titre: 'Cinq méthodes d’élimination des mites, de la plus simple à la plus ciblée',
      intro: 'Aucune ne suffit isolément. Les deux premières retirent, la troisième et la quatrième atteignent ce qui reste, la dernière vérifie.',
      items: [
        { t: 'L’aspiration des fentes', x: 'Œufs, larves et soie quittent les lieux avec le sac. Un embout étroit suit les rainures que le chiffon survole. C’est le premier geste, dans la cuisine comme sous le tapis.' },
        { t: 'La vapeur sèche', x: 'Elle porte la chaleur dans une jointure, une trame de tapis, un dossier de fauteuil. Le technicien l’emploie sur ce qui la supporte et s’abstient ailleurs.' },
        { t: 'Le froid pour les étoffes', x: 'Une barrière de température, patiente et douce : laine fine, soie et fourrure y passent sans eau ni frottement, emballées de façon étanche.' },
        { t: 'L’insecticide dans les interstices', x: 'Il vise les larves que l’on n’atteint pas autrement. Son usage est réservé au technicien certifié, sur une zone dégagée, avec un délai avant le retour.' },
        { t: 'Le piège à phéromones', x: 'Un guetteur, pas un gardien. Il compte des mâles et nous apprend si la population décline. Sans traitement, il ne ferait que tenir les comptes de l’infestation.' },
      ],
    },
    pourquoi: {
      titre: 'Mites à Bondy : ce que vous gagnez à nous confier la recherche',
      items: [
        { t: 'Un regard extérieur', x: 'Vous vivez avec cette porte de garage depuis des années. Nous, nous la voyons pour la première fois.' },
        { t: 'Une cible unique', x: 'Le traitement porte sur le foyer et ses abords, pas sur tout l’appartement par précaution.' },
        { t: 'Un chiffrage immédiat', x: 'Dès 120 € TTC pour une pièce, après deux photos. Pas de visite payante pour obtenir un prix.' },
        { t: 'Des horaires larges', x: 'Matin, soir, samedi, dimanche : la date vous arrange, le tarif ne bouge pas.' },
        { t: 'Une arrivée discrète', x: 'Demandez le véhicule banalisé si vous préférez que rien ne se remarque dans la rue.' },
        { t: 'Un document exploitable', x: 'L’attestation remise après le passage sert auprès d’un bailleur, d’un syndic ou d’un contrôleur.' },
      ],
    },
    attente: {
      titre: 'D’ici notre passage à Bondy : isoler sans tout bouleverser',
      faire: [
        'Placer les denrées saines derrière un **vrai couvercle**.',
        'Garder **fermée** la porte entre le garage et la cuisine.',
        'Glisser chaque lainage troué dans **son propre sac**.',
        'Garder une **image** de tout ce qui part à la poubelle.',
        'Laisser **en place** les cocons du plafond : ils nous guident.',
      ],
      eviter: [
        'Déplacer un paquet douteux **de pièce en pièce**.',
        'Pulvériser un produit sur une **couverture ou un oreiller**.',
        'Enfermer un pull **non lavé** dans une housse neuve.',
        'Compter sur un **élastique** pour tenir un sachet clos.',
        'Donner des croquettes **suspectes** pour finir le sac.',
      ],
      note: 'Et si les larves velues trouvées dans la laine n’étaient pas des mites ? Notre fiche [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement) répond.',
    },
    tarifsIntro: 'Le prix d’un traitement à Bondy tient compte de l’étendue du foyer : un placard, une pièce, ou une pièce et son annexe. Nous l’établissons d’après vos images et vous le confirmons avant de prendre rendez-vous.',
    garantie: {
      titre: 'Une mite repasse la frontière ? Un an de garantie à Bondy',
      paras: [
        'Commencez par regarder ce qui est entré récemment : un achat, un colis, un vêtement prêté. Une nouvelle mite n’est pas forcément une ancienne qui a résisté. Quelques papillons issus de cocons formés avant le traitement peuvent d’ailleurs se montrer dans les premières semaines.',
        'Si le foyer traité redonne des larves, nous rouvrons l’enquête sans discuter : contrôle des mêmes fentes, recherche d’une source qui nous aurait échappé, nouveau traitement si besoin. En échange, tenez vos denrées closes et vos lainages propres. Une garantie ne remplace pas un couvercle.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Bondy : protéger la denrée, le stock, le client',
      intro: 'En entreprise, une brèche coûte un lot, parfois une réputation. Notre offre pour les [professionnels](/professionnels) part de la même idée que chez les particuliers : trouver le passage, puis le fermer.',
      items: [
        { t: 'Cuisines et boulangeries', x: 'Sacs de farine au contact du mur, bacs sans couvercle : nous contrôlons la réserve sèche, traitons les fissures vides de denrées et remettons un écrit.' },
        { t: 'Épiceries et vrac', x: 'La livraison est le point d’entrée. Nous vous aidons à définir une zone d’attente où ouvrir les colis avant de les mettre en rayon.' },
        { t: 'Prêt-à-porter et retouche', x: 'Un vêtement confié par un client peut être porteur. L’isoler à la réception protège tout le portant ; nous traitons la réserve quand la boutique est fermée.' },
        { t: 'Hôtels et résidences', x: 'Couvertures de laine, moquettes, fauteuils garnis de plumes : contrôle des chambres et de la lingerie, vapeur sèche, surveillance par pièges.' },
      ],
    },
    prevention: {
      titre: 'Cinq barrières simples pour que les mites ne reviennent pas',
      items: [
        { t: 'À l’entrée de la cuisine', x: 'Rien ne va dans le placard sans être passé par un contenant étanche, pas même le paquet que l’on finira demain.' },
        { t: 'À la porte du garage', x: 'Croquettes et graines dans un bidon à couvercle serré, vidé et essuyé avant chaque remplissage.' },
        { t: 'Au seuil de l’armoire', x: 'Un lainage n’entre que propre et sec. S’il vient d’ailleurs, il attend dans un sac fermé.' },
        { t: 'Au ras du sol', x: 'L’aspirateur longe les murs, passe sous les tapis et derrière le lit : les larves aiment les bordures tranquilles.' },
        { t: 'Sous le toit', x: 'Un nid que les oiseaux ont quitté s’enlève. Ses plumes sont la dernière réserve à laquelle on pense.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Bondy : ne laissez pas le foyer gagner la pièce voisine',
      paras: [
        'Le garde-manger de la famille envahi, une réserve à sauver avant l’ouverture, un costume à porter bientôt : dites-nous que c’est une **urgence** et pourquoi. Le **07 68 07 72 19** répond toute la semaine, dimanche inclus, sans supplément de soirée.',
        'L’**exterminateur** au bout du fil vous indique quelle porte fermer et quel paquet sortir, puis il fixe avec vous le jour du traitement. Une photo envoyée pendant l’appel lui permet d’être précis.',
      ],
    },
    mairieNote: 'La **mairie de Bondy** n’intervient pas contre les mites dans un appartement ou un pavillon : adressez-vous au **propriétaire**, au **bailleur** ou au **syndic** selon le cas. Les services d’hygiène de la ville peuvent être alertés quand un local insalubre menace tout un voisinage.',
  },
}

export default fiche
