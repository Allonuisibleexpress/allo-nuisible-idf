// Mites à Vincennes (25/12/2026) : mites alimentaires et mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/vincennes.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94080', 'Vincennes')

const fiche: RefontePun = {
  maj: '2026-12-25',
accroche: 'À Vincennes, on vit en appartement, avec une cuisine compacte et des placards qui montent jusqu’au plafond. Les mites y trouvent leur compte : les unes dans le paquet de semoule, les autres dans le manteau de laine de l’entrée. Une photo nous suffit pour savoir laquelle vous avez et pour chiffrer le traitement.',
  societe: {
    titre: 'Mites à Vincennes (94300) : une société de désinsectisation habituée aux appartements',
    paras: [
      'Vincennes loge **48 193 habitants** sur **1,90 km²** (Insee), et Wikipédia y relève **93,7 % d’appartements** parmi les logements. Cette vie en hauteur change la donne face aux mites : pas de cellier, pas de buanderie, une penderie dans le couloir et des provisions rangées à un mètre des chaussures. Un même logement peut donc abriter les deux sortes de mites, chacune dans son placard, et l’on prend facilement l’une pour l’autre.',
      'Notre **société de désinsectisation** commence par séparer les deux affaires. Des papillons autour de la hotte, des fils collants dans un paquet de riz : c’est la **mite alimentaire**. Un petit papillon doré qui détale quand on décroche une veste, un trou au poignet : c’est la **mite des vêtements**. Le produit, le matériel et les pièces à inspecter ne sont pas les mêmes, et un traitement anti-mites lancé au mauvais endroit ne change rien.',
      'Nos techniciens titulaires du **Certibiocide** partent de **Saint-Maurice**, de l’autre côté du bois de Vincennes, tous les jours de la semaine. Le soir et le week-end sont au même prix. Vous avez plutôt aperçu une petite larve poilue sous une plinthe ? Lisez d’abord [anthrènes à Vincennes](/anthrenes/vincennes), car ce coléoptère s’attaque lui aussi à la laine.',
    ],
  },
  chiffres: [
    { valeur: '25 319', texte: 'habitants au km² à Vincennes : entre votre placard et celui du voisin, il n’y a parfois qu’une cloison.', source: GEO },
    { valeur: '93,7 %', texte: 'des logements vincennois sont des appartements (chiffre de 2009) : la mite s’y cherche en cuisine, en penderie et en cave.', source: wiki('Vincennes', 'logement') },
    { valeur: '50 jours', texte: 'c’est la durée typique d’une génération de mites alimentaires, avec des extrêmes de 30 à 300 jours selon les conditions.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la taille de la mite des vêtements : assez petite pour vivre des mois dans une penderie sans qu’on la remarque.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'De la rue de Fontenay au bois : les cachettes des mites à Vincennes',
    intro: 'Saint-Louis, Vignerons, République, Sorano, Centre-ville, Diderot, Domaine du bois : **sept quartiers**, et partout des étages, des paliers et des caves. Voici ce que nous vérifions selon l’endroit où vous habitez.',
    zones: [
      {
        nom: 'Le Centre-ville et la rue de Fontenay',
        texte: 'La rue de Fontenay suit la trace du vieux hameau de la **Pissotte**. Au-dessus des commerces de bouche, dès que la cuisine est étroite, les réserves s’empilent jusqu’en haut des meubles. C’est l’étagère du dessus, celle que l’on atteint avec un tabouret, qui nous intéresse en premier : un paquet de polenta ou de noix ouvert depuis l’an dernier y vieillit sans témoin. Nous descendons tout, nous regardons les coins des sachets, puis les trous qui portent les tablettes.',
        photo: photoVille('vincennes', 'rue-de-fontenay.jpg', 'Immeubles alignés au-dessus des commerces de la rue de Fontenay à Vincennes', 'La **rue de Fontenay** : dans les cuisines étroites du centre, le foyer de mites alimentaires se trouve sur l’étagère que l’on n’atteint jamais.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Fontenay_-_Vincennes_(FR94)_-_2021-04-22_-_1.jpg'),
      },
      {
        nom: 'Le quartier Diderot, autour de la place du marché',
        texte: 'La **place Diderot** a été réaménagée pour laisser sa place au marché. Fruits secs, graines, farines, épices : ces achats au poids voyagent dans des sacs en papier que rien ne ferme vraiment. Une larve de mite alimentaire n’a aucun mal à passer d’un sac à l’autre. À chaque retour de marché, transvasez dans du verre. Si des fils soyeux sont déjà là, ne cherchez pas le stand fautif, cherchez combien de paquets ont été touchés depuis.',
        photo: photoVille('vincennes', 'place-diderot.jpg', 'Les structures du marché sur la place Diderot à Vincennes', 'La **place Diderot** et ses structures de marché : fruits secs et farines en vrac se transvasent dès le retour à la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Diderot_-_Vincennes_(FR94)_-_2021-01-22_-_2.jpg'),
      },
      {
        nom: 'Le long du RER A, entre les jardins du Levant, du Midi et du Couchant',
        texte: 'Depuis la couverture des voies, trois jardins relient les résidences voisines de la gare. On y habite près des transports, et certains logements changent d’occupant. Quand un locataire part, son mobilier s’en va, pas les cocons fixés derrière la plinthe ni ceux de la rainure d’un placard. Le suivant découvre des papillons sans avoir ouvert un seul carton. Dans ce cas, nous datons l’infestation avec vous et nous traitons avant l’emménagement si les clés sont disponibles.',
        photo: photoVille('vincennes', 'jardin-du-midi-rer.jpg', 'Le jardin du Midi aménagé au-dessus des voies du RER A à Vincennes', 'Le **jardin du Midi**, sur les voies du RER A : dans les locations voisines, des cocons de mites peuvent survivre au départ de l’occupant.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Midi_-_Vincennes_(FR94)_-_2022-06-30_-_1.jpg'),
      },
      {
        nom: 'Saint-Louis, Vignerons et République, côté immeubles anciens',
        texte: 'Parquets à lames, plinthes hautes, cheminées condamnées : le bâti ancien offre des fentes où s’amassent poussière, cheveux et fibres de laine. Les larves de la **mite des vêtements** s’y nourrissent à l’abri du passage. Vous aspirez le milieu de la pièce, elles vivent au bord. Ici, l’embout plat et la vapeur sèche comptent davantage que la surface traitée, et nous soulevons le bord des tapis sur toute leur longueur.',
        photo: photoVille('vincennes', 'square-saint-louis.jpg', 'Le square Saint-Louis et les immeubles de brique qui l’entourent à Vincennes', 'Le **square Saint-Louis** : derrière les plinthes des immeubles anciens, la poussière mêlée de laine nourrit les larves de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Saint_Louis_-_Vincennes_(FR94)_-_2021-01-23_-_4.jpg'),
      },
      {
        nom: 'Le Domaine du bois et les rues proches du château',
        texte: 'Face au **bois de Vincennes**, on garde des vêtements chauds pour marcher, et ils restent accrochés dans l’entrée d’une saison à l’autre. Bonnet de laine, écharpe, gants doublés : ces accessoires jamais lavés concentrent la sueur que recherchent les larves. Sur les corniches et les balcons, un nid de pigeon abandonné ajoute des plumes au menu. Nous contrôlons l’entrée, les appuis de fenêtre et les malles avant même la chambre.',
        photo: photoVille('vincennes', 'square-avenue-du-chateau.jpg', 'Grands arbres et pelouse du square de l’avenue du Château à Vincennes', 'Le square de l’**avenue du Château** : près du bois, les écharpes et bonnets oubliés dans l’entrée attirent les mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Avenue_Ch%C3%A2teau_-_Vincennes_(FR94)_-_2021-01-23_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite vole dans votre appartement de Vincennes ? Comparez en photos',
    intro: 'Dans un trois-pièces, la mite de la cuisine finit parfois au salon et celle du couloir s’égare dans l’évier. Le lieu ne suffit donc pas : ce sont les ailes et les traces qui parlent.',
    items: [
      {
        nom: 'Mite alimentaire posée sur un mur',
        texte: 'Deux tons bien tranchés : **gris pâle** vers la tête, **cuivre** vers l’arrière. Elle se repose sur le carrelage, la hotte ou le haut des meubles. Les scientifiques l’appellent Plodia interpunctella, ou **pyrale des fruits secs**. Le papillon a déjà fini de manger : s’il est là, c’est qu’une larve a grandi dans un de vos paquets, et sans doute plusieurs.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** au repos : deux couleurs nettes, visibles à l’œil nu sur un mur clair.' },
      },
      {
        nom: 'Mite alimentaire trouvée morte',
        texte: 'Sur un rebord de fenêtre ou dans le rail d’un placard coulissant, elle perd ses écailles et vire au gris. Regardez le bout des ailes, resté plus foncé. Ce cadavre vous donne une piste : inspectez l’aplomb, au-dessus et en dessous, à la recherche de grains agglomérés et d’une chenille claire de **12 à 14 mm**.',
        photo: { ...PH_PLODIA, legende: 'Un spécimen de **Plodia** mort : gardez-le dans un bout de ruban adhésif, il facilitera l’identification.' },
      },
      {
        nom: 'Mite des vêtements dans les plis',
        texte: 'Un seul ton, **blond doré**, et une habitude : filer vers l’obscurité quand la porte s’ouvre. Elle ne tourne pas autour des ampoules. On la confond avec une poussière brillante. Une femelle laisse **40 à 50 œufs** dans la matière que mangeront ses larves : laine, soie, plumes, feutre, fourrure ou cuir.',
        photo: { ...PH_TINEOLA, legende: 'La **teigne des vêtements** : unie, dorée, elle court se cacher sous un col plutôt que de s’envoler.' },
      },
      {
        nom: 'Traces laissées dans un lainage',
        texte: 'Trous aux bords flous, surface pelée, petits fourreaux de soie collés à la maille, grains minuscules **de la même teinte que le fil**. Les coutures, le dessous des bras et l’intérieur du col sont touchés d’abord. Retournez le vêtement : l’envers raconte davantage que l’endroit.',
        photo: { ...PH_DEGATS, legende: 'Un lainage attaqué par des **larves de mites** : la fibre a disparu par plaques, les crottes sont restées.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un petit logement vincennois garde si bien ses mites',
    paras: [
      'D’abord parce que **tout est proche**. Dans une cuisine de quelques mètres carrés, la réserve touche le four, le lave-vaisselle et le mur de la salle de bains. Cette tiédeur constante arrange la mite alimentaire, dont les papillons sortent à partir de **20 °C environ** d’après Wikipédia. Décembre ne l’arrête pas : une génération suit l’autre tant que le chauffage tourne et qu’un paquet reste entamé.',
      'Ensuite parce que l’on **range en hauteur et en profondeur**. Dessus d’armoire, coffre de lit, valises emboîtées, cave en sous-sol : faute de mètres carrés, les lainages dorment là où personne ne passe. Or un vêtement que l’on met chaque semaine est rarement attaqué, rappelle l’université du Kentucky. La cible, c’est le costume d’un mariage ancien, la couverture d’un aïeul, le tapis que l’on n’a pas eu le cœur de jeter.',
      'Il y a aussi la **vie d’immeuble**. Portes palières, cour intérieure, fenêtres de cuisine qui se font face l’été : un papillon n’a pas besoin d’invitation. Cela ne veut pas dire que le voisin est coupable, ni qu’il est au courant. Un mot dans le hall, sans accuser personne, permet de savoir si d’autres étages en voient, et de traiter la colonne de cuisines plutôt qu’un maillon.',
      'Enfin, on s’épuise sur les **papillons**. On les écrase, on en compte moins, on se croit tiré d’affaire. Mais ceux que l’on voit ne sont que la dernière étape du cycle, et leur nombre indique surtout l’**ancienneté** du problème. Pendant ce temps, œufs et larves restent dans la farine ou dans la doublure. La seule question utile est celle-ci : où ont-elles mangé ?',
    ],
  },
  intervention: {
    titre: 'Se débarrasser des mites à Vincennes : le traitement d’un appartement en quatre temps',
    etapes: [
      { t: 'Trois photos et un prix', x: 'L’insecte, la trace, la pièce : envoyez ces trois images et indiquez l’étage. Vous recevez en retour le nom de la mite et le montant, **dès 120 € TTC** pour la cuisine ou pour la penderie. Pour tout l’appartement ou un commerce, le devis est gratuit ([voir les tarifs mites](/tarifs/mites)).' },
      { t: 'L’inspection de haut en bas', x: 'Le technicien commence par le plafond, où grimpent les larves de cuisine, puis descend : dessus des meubles, étagères, charnières, plinthes, dessous des tapis. La cave et le balcon suivent si vous y rangez des textiles, des croquettes ou des graines.' },
      { t: 'L’élimination, support par support', x: 'Aspirateur à embout fin dans les perçages, vapeur sèche sur les tablettes et les textiles d’ameublement résistants, mise au froid conseillée pour les pièces délicates. Si les larves sont dispersées dans les fentes, une application localisée d’insecticide professionnel complète le travail, placards vidés et textiles sortis.' },
      { t: 'Le contrôle dans la durée', x: 'Un piège à phéromones reste en place pour compter les mâles qui voleraient encore. Vous avez par écrit ce qui a été traité, comment ranger ensuite et, au besoin, l’attestation demandée par le syndic. La garantie court **un an** : si besoin, nous repassons.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Vincennes (94300) : cinq appartements imaginés, cinq réponses',
    cas: [
      { t: 'Imaginons un deux-pièces avec cuisine ouverte', x: 'Les papillons se posent sur l’écran, la famille accuse le tapis du salon. Fausse piste : ce sont des mites alimentaires attirées par la lumière. Le foyer est dans le meuble haut, au fond d’une boîte de muesli dont le sachet intérieur est percé. Le tapis est contrôlé, puis laissé tranquille ; la cuisine reçoit le traitement.' },
      { t: 'Imaginons une penderie de couloir', x: 'Manteaux serrés, porte coulissante, aucune lumière : le décor parfait pour la mite des vêtements. Deux vestes sont trouées, dix ne le sont pas encore. On sort tout, on trie par matière, on lave ou on confie au pressing, et nous traitons le caisson vide, rails compris, avant de le remplir.' },
      { t: 'Imaginons une location meublée entre deux séjours', x: 'Un voyageur signale des vers dans le placard à thé. Les provisions laissées par les séjours précédents, sucre, riz, café, ont fait le lien. Nous vidons, aspirons et passons à la vapeur entre deux arrivées ; ensuite, le propriétaire ne laisse que des bocaux ou des dosettes sous emballage.' },
      { t: 'Imaginons une cave remplie de cartons', x: 'Des pulls d’enfant y attendent le cadet. En les remontant, les parents découvrent des plaques de soie. Remonter les cartons a aussi remonté les larves : on isole le lot sur le palier de la cave, on traite les textiles un par un, puis les recoins du local où ils étaient entreposés.' },
      { t: 'Imaginons une épicerie en rez-de-chaussée', x: 'Un client rapporte un sachet de noix habité. La réserve donne sur la cour, les sacs touchent le mur. Nous venons porte fermée, avant l’ouverture ou après la dernière vente, pour isoler les lots, traiter les interstices loin des denrées et poser des pièges numérotés qui serviront lors d’un contrôle.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des mites à Vincennes : qui paie dans une ville de copropriétés ?',
    paras: [
      'D’après Wikipédia, **48,1 %** des résidences principales de Vincennes étaient occupées par leur propriétaire en 2009. Pour ceux-là, la réponse est simple : ce qui se passe dans la cuisine et la penderie est à leur charge. Pour les locataires, tout se joue sur **la date d’arrivée des mites**. Un paquet acheté la semaine dernière ou un pull rapporté d’une brocante relèvent de l’occupant.',
      'Des cocons présents le jour de l’état des lieux relèvent en revanche du bailleur. L’article 6 de la loi du 6 juillet 1989 lui demande de délivrer un logement sans infestation de nuisibles ni de parasites, et **service-public.fr** en fait un critère de décence. Écrivez-lui dès les premières heures, photos jointes : au bout de trois mois, l’origine devient difficile à prouver.',
      'Reste l’**immeuble** : local à vélos encombré de moquettes, combles où nichent des pigeons, cave collective jamais vidée. Prévenez le syndic, c’est lui qui commande le traitement des parties communes. Entre bailleur et locataire, la désinsectisation de ces espaces entre dans les charges récupérables. Le partage est expliqué cas par cas dans notre article [qui paie contre les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’ai une toute petite cuisine à Vincennes : faut-il vraiment la vider entièrement ?', a: 'Oui, et c’est l’affaire d’une heure. Dans une petite cuisine, chaque paquet est voisin de tous les autres. Une seule boîte oubliée derrière les épices suffit à relancer le cycle. Posez tout sur la table, ouvrez, regardez à la lampe, et ne remettez rien avant le traitement.' },
    { q: 'Quel est le prix pour éliminer des mites dans un appartement vincennois ?', a: 'À partir de **120 € TTC** pour une pièce, cuisine ou dressing. Si les deux sortes de mites sont présentes, ou si plusieurs chambres sont touchées, nous établissons un devis gratuit d’après vos photos ([grille des tarifs mites](/tarifs/mites)).' },
    { q: 'Des mites peuvent-elles arriver par la cour intérieure de mon immeuble ?', a: 'La mite alimentaire, oui : elle vole et une fenêtre de cuisine ouverte lui suffit. La mite des vêtements se déplace moins volontairement et voyage plutôt avec un textile. Une moustiquaire limite les entrées, mais si vous trouvez des **larves**, elles sont nées chez vous.' },
    { q: 'J’achète mes fruits secs au marché de la place Diderot : comment éviter les mites ?', a: 'Versez-les le jour de l’achat dans un bocal à joint et regardez le fond après une semaine. Un doute sur un petit sachet de graines ? Quatre jours au congélateur, à −18 °C, tuent les stades cachés selon l’université du Kentucky. Des larves dans plusieurs bocaux signifient que le foyer est ailleurs, et là il faut nous appeler.' },
    { q: 'Mon logement près du RER A vient d’être rénové : d’où sortent ces papillons ?', a: 'Une rénovation remplace les façades de meubles, pas toujours les fentes derrière. Des larves ont pu se loger dans l’angle du plafond ou sous une plinthe avant les travaux. L’autre piste, ce sont les cartons du déménagement, avec leur fond de placard emporté tel quel.' },
    { q: 'Les mites de ma penderie viennent-elles du bois de Vincennes ?', a: 'Rien ne permet de le dire. La mite des vêtements se développe sur des fibres animales, pas sur les arbres. Le lien possible avec l’extérieur, ce sont les **plumes** : un nid de pigeon délaissé sur un balcon ou une corniche. Commencez par vérifier vos étagères et vos rebords.' },
    { q: 'Puis-je stocker mes pulls dans ma cave d’immeuble à Vincennes ?', a: 'Nous le déconseillons s’ils ne sont pas lavés et enfermés dans une boîte étanche. La cave est sombre, calme, et vos voisins y entreposent aussi des tapis. Si vous n’avez pas d’autre place, inscrivez la date sur la boîte et ouvrez-la tous les trois mois.' },
    { q: 'Que faire si mes voisins de palier ont aussi des mites ?', a: 'Comparez vos observations : même insecte, mêmes semaines ? Si oui, groupez les rendez-vous. Nous pouvons enchaîner deux logements, chacun avec son compte rendu, et vérifier la gaine qui les relie. Le syndic n’intervient que si une partie commune est en cause.' },
    { q: 'Faut-il quitter l’appartement pendant le traitement anti-mites ?', a: 'Pour l’aspiration et la vapeur sèche, non, une pièce libre suffit. Si un insecticide est appliqué dans les fentes, le technicien vous indique combien de temps laisser la pièce fermée puis l’aérer. Signalez-nous un bébé, une grossesse, un chat ou un aquarium avant le rendez-vous.' },
    { q: 'Comment reconnaître une farine contaminée ?', a: 'Elle fait des paquets reliés par une toile et l’on voit parfois un ver clair avancer sur le bord. Secouez le sac : une farine saine glisse, une farine touchée se tient. Regardez aussi le pli du fond, où se logent les premiers fils.' },
    { q: 'Les mites alimentaires vont-elles dans les vêtements ?', a: 'Non. La pyrale des fruits secs mange des aliments d’origine végétale, du chocolat ou des croquettes, pas de la laine. Si l’une d’elles se pose sur votre gilet, elle s’est perdue. Notre comparatif [mites alimentaires ou mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) présente les indices côte à côte.' },
    { q: 'Mon chat a des croquettes en libre-service : est-ce un problème ?', a: 'Ce peut être le foyer. Les croquettes figurent sur la liste des aliments attaqués, et le sac de plusieurs kilos reste ouvert des semaines. Gardez-le dans un bac à couvercle vissé, lavez la gamelle chaque soir et vérifiez le fond du sac lors du tri.' },
    { q: 'Pourquoi trouve-t-on des trous dans un manteau et pas dans celui d’à côté ?', a: 'La larve choisit la matière et la tache. Un manteau en laine porté longtemps, avec des traces de sueur ou de nourriture, passe avant un manteau synthétique ou fraîchement nettoyé. Contrôlez les deux malgré tout : les œufs se déposent dans les plis sans laisser de trou.' },
    { q: 'Une bombe insecticide achetée en magasin règle-t-elle le problème ?', a: 'Non. Elle touche les papillons en vol et laisse œufs, larves et cocons dans les paquets ou les coutures. Dans une petite cuisine, elle dépose en plus du produit là où vous préparez vos repas. Trouver la source et traiter les fentes reste la seule voie qui tienne.' },
    { q: 'Combien de temps une mite des vêtements met-elle à grandir ?', a: 'D’**un mois à deux ans**, selon l’université du Kentucky. La chaleur accélère, une nourriture pauvre ralentit. Voilà pourquoi des dégâts découverts ce mois-ci peuvent venir d’une ponte bien plus ancienne, et pourquoi un seul coup d’œil dans la penderie ne suffit pas.' },
    { q: 'Je suis réveillé par des boutons : est-ce que ce sont les mites ?', a: 'Ni la mite de cuisine ni celle des vêtements ne pique. Wikipédia mentionne des réactions allergiques possibles avec la seconde, ce qui est différent. Pour des piqûres au réveil, consultez notre page [punaises de lit à Vincennes](/punaises-de-lit/vincennes) et montrez-les à un médecin.' },
    { q: 'Peut-on sauver un tapis de laine déjà attaqué ?', a: 'C’est possible tant que la trame tient. Nous aspirons les deux faces, puis la vapeur sèche ou le froid prend le relais selon la teinture et l’âge. Les poils mangés ne repoussent pas, mais le traitement stoppe l’attaque et un restaurateur de tapis peut reprendre la zone.' },
    { q: 'Traitez-vous Montreuil, Saint-Mandé et Fontenay-sous-Bois ?', a: 'Oui, ce sont les communes qui touchent Vincennes, et chacune a sa page : [mites à Montreuil](/mites/montreuil), [mites à Saint-Mandé](/mites/saint-mande), [mites à Fontenay-sous-Bois](/mites/fontenay-sous-bois). Pour les autres villes, passez par la page [service mites](/services/mites).' },
    { q: 'Le véhicule de l’exterminateur est-il reconnaissable dans la rue ?', a: 'Pas si vous le demandez : nous venons alors en véhicule banalisé. Dans un immeuble où tout le monde se croise, c’est une demande normale. Rappelez-la au téléphone, avec le code d’entrée et l’étage.' },
    { q: 'Quand vous appeler plutôt que d’essayer encore un tri ?', a: 'Quand vous avez déjà trié une fois et que des papillons ou des larves reviennent. Un second tri au même endroit donnera le même résultat. Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp : nous reprenons l’enquête là où vous l’avez laissée.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Vincennes', 'quartiers, logement, rue de Fontenay, place Diderot, jardins du RER A'),
    UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Mites en appartement à Vincennes (94300) : ce qu’il faut retenir',
      points: [
        '**Deux placards, deux insectes** : la cuisine pour la mite alimentaire, la penderie pour la mite des vêtements.',
        '**À partir de 120 € TTC** la pièce, prix annoncé d’après photo ([détail des tarifs](/tarifs/mites)).',
        '**Regarder en hauteur** : étagère du dessus, angle du plafond, dessus d’armoire.',
        '**Écraser les papillons** ne change rien tant que les larves mangent.',
        '**Le traitement** : vapeur sèche, aspiration et froid d’abord, insecticide localisé si le cas l’exige.',
        '**Voisins et syndic** : à prévenir si plusieurs étages sont concernés.',
        '**Urgence** : on répond sept jours sur sept, au même prix le soir, avec un an de garantie.',
      ],
    },
    barometre: 'Les chiffres de cette page viennent de l’Insee, d’universités et d’encyclopédies, listés plus bas. Pour la cuisine, poursuivez avec [mites alimentaires : origine et solutions](/blog/mites-alimentaires-cuisine) ; pour la penderie, avec [le guide des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte s’est échappé avant la photo ? Décrivez sa taille, sa couleur et son allure dans l’outil [identifier un nuisible](/identifier-nuisible), ou photographiez simplement le paquet ou le tissu abîmé.',
    methodes: {
      titre: 'Quel traitement anti-mites choisir dans un appartement vincennois ?',
      intro: 'On cuisine, on dort et on s’habille dans les mêmes mètres carrés : la méthode se choisit selon la pièce, les occupants et la matière, en commençant par ce qui n’utilise pas de produit.',
      items: [
        { t: 'Aspirer, puis jeter dehors', x: 'L’embout étroit entre dans les perçages d’étagères, sous les plinthes et le long des lames de parquet. Le sac part dans un conteneur extérieur : gardé dans le placard à balais, il rendrait ses occupants.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Tablettes, joints, canapé, tapis : la chaleur atteint œufs et larves sans laisser de résidu là où l’on cuisine. On écarte les placages fragiles et la soie, et l’on travaille lentement, bande après bande.' },
        { t: 'Refroidir les pièces fines', x: 'Un châle, un cachemire, une étole : sac hermétique et congélateur entre −18 et −20 °C pendant **au moins deux semaines**, durée recommandée pour les textiles de collection par English Heritage.' },
        { t: 'Appliquer un insecticide, au millimètre', x: 'Quand des larves vivent derrière une cuisine posée ou sous un parquet, seul un produit professionnel les atteint. Le technicien certifié le dépose dans la fente, jamais sur la nourriture, un matelas ou un vêtement.' },
        { t: 'Surveiller par phéromones', x: 'Le piège attire les mâles, il ne vide pas une infestation. Bien placé, il répond à une question précise : reste-t-il des adultes en vol trois semaines plus tard ?' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Vincennes, face aux mites',
      items: [
        { t: 'Nous connaissons l’étroitesse', x: 'Matériel compact, bâches, meubles déplacés à deux : on peut traiter une petite cuisine sans mettre le salon à l’envers.' },
        { t: 'Le montant arrive avant nous', x: 'Vos photos servent à fixer le prix. Vous dites oui ou non sans pression, depuis chez vous.' },
        { t: 'Les deux mites, un seul interlocuteur', x: 'Inutile d’appeler une personne pour la cuisine et une autre pour le dressing : l’inspection couvre les deux.' },
        { t: 'Des horaires de gens qui travaillent', x: 'Tôt, en soirée, le samedi ou le dimanche, sans supplément.' },
        { t: 'Un palier respecté', x: 'Voiture sans marquage si vous le souhaitez, sacs fermés dans l’ascenseur, parties communes laissées propres.' },
        { t: 'Un papier à remettre', x: 'Attestation nominative pour le bailleur ou le syndic, avec les zones traitées, et un an de garantie.' },
      ],
    },
    attente: {
      titre: 'Mites dans votre appartement de Vincennes : que faire avant notre venue ?',
      faire: [
        'Étaler les **paquets ouverts** sur une table et les photographier.',
        'Descendre les aliments touchés aux **poubelles de l’immeuble**, sac noué.',
        'Relever l’**angle du plafond** où se trouvent les cocons.',
        'Passer la main sous les **cols et coutures** des manteaux.',
        'Demander au **gardien** ou au voisin du dessus s’il voit des papillons.',
      ],
      eviter: [
        'Déplacer les provisions de la cuisine vers le **salon**.',
        'Peindre ou reboucher par-dessus des **cocons** en place.',
        'Entasser les lainages suspects sur le **lit**.',
        'Laisser le sac d’aspirateur **à l’intérieur** après usage.',
        'Compter sur la **lavande** ou un cintre en cèdre pour arrêter les larves.',
      ],
      note: 'Les fibres sont coupées net et vous trouvez des petites peaux brunes et velues ? La piste n’est plus la mite : voyez [l’origine et le traitement des anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Deux éléments fixent le prix d’un traitement des mites à Vincennes : le nombre de pièces concernées et ce qu’il faut protéger, denrées, tapis ou garde-robe. L’étage et l’heure du rendez-vous n’y changent rien, et le traitement ne démarre qu’avec votre accord.',
    garantie: {
      titre: 'Un an de garantie contre les mites à Vincennes, mode d’emploi',
      paras: [
        'Après le passage, attendez-vous à croiser encore quelques adultes. Ils se trouvaient déjà dans leur cocon, derrière un mur ou une gaine, et ne trouveront plus où se reproduire. Écrivez la date et le nombre sur un papier collé au frigo : cette petite liste nous en dira plus qu’une impression.',
        'La courbe remonte, ou un nouveau paquet se remplit de fils ? Prévenez-nous. La garantie d’**un an** prévoit une nouvelle inspection et, si besoin, un nouveau traitement. Votre part du contrat tient en deux gestes : des denrées sous couvercle et des lainages propres avant stockage.',
      ],
    },
    pros: {
      titre: 'Commerces et métiers de bouche de Vincennes : protéger le stock des mites',
      intro: 'Une boutique vincennoise dispose rarement d’une grande réserve : sacs, cartons et portants se touchent, et une infestation change vite de rayon. Nous adaptons l’heure et le compte rendu à votre activité.',
      items: [
        { t: 'Boulangers, traiteurs, restaurateurs', x: 'Farines et graines contrôlées sac par sac, dessous de pétrin aspiré, fissures traitées hors production. Vos obligations d’hygiène découlent du règlement (CE) n° 852/2004, qui vise aussi les insectes.' },
        { t: 'Commerçants de marché et épiceries fines', x: 'Noix, dattes, épices, thé : nous vérifions les stocks dormants et proposons un relevé de pièges daté, présentable à un contrôle.' },
        { t: 'Pressings, retoucheurs, friperies', x: 'Les vêtements des clients entrent sans carte d’identité. Une zone de quarantaine à l’arrivée et un traitement des portants évitent la contagion.' },
        { t: 'Meublés et hôtels', x: 'Rideaux épais, plaids, moquette d’étage : inspection chambre par chambre, intervention entre deux clients, devis pour l’établissement entier ([espace professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Garder un appartement vincennois sans mites : cinq réflexes',
      items: [
        { t: 'Acheter petit', x: 'Un kilo de semoule pour deux personnes dure trop longtemps. De petites quantités finies en un mois ne laissent pas à une génération le temps d’aboutir.' },
        { t: 'Rendre l’étagère haute à la vaisselle', x: 'Mettez les plats en haut et les aliments à hauteur d’yeux : ce que l’on voit chaque jour ne devient pas un foyer.' },
        { t: 'Faire respirer la penderie', x: 'Un vêtement par cintre, de l’espace entre deux, et une journée portes ouvertes chaque mois. Les larves aiment le noir et la tranquillité.' },
        { t: 'Tenir l’inventaire de la cave', x: 'Une feuille sur la porte, avec le contenu de chaque boîte. Ce qui n’a pas servi depuis deux hivers se donne, après lavage.' },
        { t: 'Contrôler les achats d’occasion', x: 'Pull de friperie, kilim, fauteuil en laine : lavage chaud si l’étiquette l’autorise, sinon isolement et froid avant de les faire entrer dans la chambre.' },
      ],
    },
    urgence: {
      titre: 'Mites à Vincennes, une urgence ? Appelez, même un dimanche',
      paras: [
        'Des vers au-dessus du plan de travail avant un repas de famille, un vestiaire de spectacle qui se troue, une vitrine d’épicerie à vider : certaines situations n’attendent pas lundi. Nous prenons les appels d’**urgence** sept jours sur sept, et la soirée ne coûte pas plus cher que l’après-midi.',
        'Au **07 68 07 72 19**, votre **exterminateur** vous fait décrire l’insecte, vous indique ce qu’il faut mettre en sac tout de suite et fixe le rendez-vous. Le prix est dit avant que le technicien ne traverse le bois.',
      ],
    },
    mairieNote: 'La **mairie de Vincennes** n’organise pas le traitement des appartements contre les mites. Voyez d’abord avec votre **bailleur** ou votre **syndic**. Son service d’hygiène peut en revanche être saisi pour un logement insalubre ou un local abandonné qui infeste l’immeuble.',
  },
}

export default fiche
