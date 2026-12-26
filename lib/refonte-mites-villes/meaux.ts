// Mites à Meaux (25/12/2026). Angle : couper la boucle. La Marne dessine un méandre que le canal Cornillon coupe : une infestation tourne aussi en rond, et l’on cherche l’endroit où la couper.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/meaux.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77284', 'Meaux')
const INSEE = { label: 'Insee, dossier complet, Meaux (77284) : logements et statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77284' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'À Meaux, la Marne fait une boucle, et un canal la coupe tout droit. Une infestation de mites tourne de la même façon : le papillon pond, la larve mange, le cocon s’ouvre, et tout recommence. Nous cherchons l’endroit où votre boucle peut être coupée, puis nous traitons à cet endroit précis.',
  societe: {
    titre: 'Société de désinsectisation à Meaux (77100) : trouver où couper la boucle des mites',
    paras: [
      'Écraser un papillon, c’est retirer une goutte d’eau à la rivière. Le cycle, lui, continue ailleurs, dans un sachet ou sous un tapis. Le métier d’une **société de désinsectisation** consiste à repérer le point du circuit où tout passe forcément : la **nourriture des larves**. Privée d’elle, la génération suivante n’existe pas. C’est ce point que nos techniciens cherchent en premier, avant de sortir le moindre appareil.',
      'Deux circuits distincts peuvent tourner chez vous. L’un passe par la farine, les noix, le cacao ou les croquettes : c’est celui de la **mite alimentaire**. L’autre passe par la laine, la soie, les plumes et le cuir : c’est celui de la **mite des vêtements**. Dans une commune de **56 905 habitants** (Insee) où **80 %** des logements sont des appartements, ils se croisent parfois à trois mètres de distance, sans jamais se nourrir de la même chose.',
      'Nous venons de Saint-Maurice par l’A4, tous les jours de la semaine, soirée et dimanche compris. Chaque technicien détient le **Certibiocide**. Si vos photos montrent un autre insecte, nous vous orientons : des bêtes plates et rapides sous l’évier renvoient à nos conseils sur les [cafards à Meaux](/cafards/meaux), une file de petites ouvrières sur le carrelage à la page [fourmis à Meaux](/fourmis/meaux).',
    ],
  },
  chiffres: [
    { valeur: '80 %', texte: 'des logements meldois sont des appartements (20 979 sur 26 235 en 2023). Dans un immeuble, la boucle peut commencer dans une autre cuisine que la vôtre.', source: INSEE },
    { valeur: '50 jours', texte: 'c’est un tour de cycle typique pour la mite alimentaire. Selon la chaleur et la nourriture, il va de 30 à 300 jours.', source: WIKI_EN_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle chez la mite des vêtements : peu de papillons suffisent à relancer un tour complet dans une armoire.', source: UKY_609 },
    { valeur: '20 °C', texte: 'environ : au-dessous, le papillon de la mite alimentaire n’apparaît pas. Un logement chauffé lui offre donc un hiver entier de reproduction.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Meaux : le point de coupure change d’un quartier à l’autre',
    intro: 'La boucle est toujours la même, mais elle ne passe pas par les mêmes objets. Immeuble ancien, grand ensemble, île ou pavillon : voici, secteur par secteur, ce que nous ouvrons d’abord.',
    zones: [
      {
        nom: 'Le quartier du Marché, au creux du méandre',
        texte: 'La Marne entoure ce quartier et son **marché couvert**. Acheter en vrac n’a rien d’un défaut, à condition que la marchandise ne reste pas dans son sachet. Une poignée de noix ou de semoule déjà porteuse d’œufs peut lancer le cycle dès le retour à la maison. Le point de coupure se trouve donc entre le cabas et l’étagère : un récipient à joint, rempli le soir de l’achat, enferme le problème avec le produit.',
        photo: photoVille('meaux', 'pont-marche-quais.jpg', 'Pont à arches de brique sur la Marne, quais et immeubles derrière lui, dans le quartier du Marché à Meaux', 'Le **pont du Marché** : entre le cabas et le placard, un bocal fermé coupe la route des mites alimentaires.', 'Florian Grossir', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_du_March%C3%A9_%28Meaux%29.jpg'),
      },
      {
        nom: 'Le centre historique et ses caves',
        texte: 'Rues piétonnes, commerces, immeubles anciens et caves voûtées : ici, le circuit textile a de quoi faire un détour. Un **tapis roulé** descendu à la cave, un carton de couvertures, un ancien chapeau de feutre nourrissent des larves que personne ne voit. Traiter la penderie sans descendre l’escalier laisse alors la moitié de la boucle en marche. Nous demandons toujours la clé de la cave avant de commencer.',
        photo: photoVille('meaux', 'tour-arbaletriers.jpg', 'La tour des Arbalétriers de Meaux, tour ronde en pierre au toit conique de tuiles', 'La **tour des Arbalétriers**, vestige des remparts : dans les immeubles anciens voisins, un tapis oublié en cave peut entretenir des mites.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Meaux_%2877%29%2C_tour_des_Abal%C3%A9triers_XVe_si%C3%A8cle%2C_boulevard_Jean-Rose.jpg'),
      },
      {
        nom: 'Beauval et Dunant, la boucle à plusieurs étages',
        texte: 'Aucun secteur meldois ne loge plus d’habitants que **Beauval**, au bord du canal. Les grands ensembles des années 1960 y ont été en partie démolis et remplacés. Dans un immeuble collectif, une cuisine saine peut recevoir des papillons nés chez quelqu’un d’autre : ils volent, une porte s’ouvre, une gaine relie deux étages. Si vos provisions sont toutes sous couvercle et que l’insecte revient, le point de coupure n’est pas chez vous. Il faut alors prévenir le palier et le bailleur.',
        photo: photoVille('meaux', 'canal-beauval.jpg', 'Chemin bordant un canal rectiligne et ses arbres, près du quartier de Beauval à Meaux', 'Le **canal de l’Ourcq** au sud de Beauval : en immeuble, un papillon peut venir d’une autre cuisine de la même cage d’escalier.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Canal_de_l%27Ourcq_%C3%A0_Meaux_au_sud_du_quartier_de_Beauval.jpg'),
      },
      {
        nom: 'La Grande-Île et le Luxembourg',
        texte: 'Médiathèque, théâtre et **IUT** : ce secteur entouré d’eau accueille aussi des étudiants. Dans une chambre ou un studio, le placard à pâtes et la penderie partagent la même cloison. Les deux circuits se frôlent, ce qui égare le diagnostic : un papillon posé sur un manteau n’y vit pas forcément. Regardez ses ailes avant d’accuser la laine. Bicolores, elles vous ramènent à la cuisine ; dorées, elles vous laissent devant l’armoire.',
        photo: photoVille('meaux', 'marne-grande-ile-quai.jpg', 'Large rivière, pont et maisons claires photographiés d’un quai de la Grande-Île, à Meaux', 'La **Grande-Île** vue du quai : dans un petit logement, mites de cuisine et mites de penderie se confondent vite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Marne_vue_depuis_quai_Grande_%C3%8Ele_Meaux_1.jpg'),
      },
      {
        nom: 'Les Hauts de Chantereine et la Corniche',
        texte: 'Les **Hauts de Chantereine** se composent uniquement de pavillons, et la **Corniche** domine une partie de la ville. Une maison allonge le circuit : garage, cellier, grenier, abri. Le sac de **graines pour oiseaux** ou de croquettes peut se trouver à deux portes de la cuisine où volent les papillons. Sous le toit, un nid abandonné offre ses plumes aux larves de l’autre espèce. Nous suivons la boucle jusqu’à ces annexes avant de conclure.',
        photo: photoVille('meaux', 'canal-ourcq-1.jpg', 'Pavillon et arbres au-dessus d’un canal aux berges couvertes de neige, à Meaux', 'Un **pavillon** au bord du canal de l’Ourcq : garage et grenier font partie du circuit à inspecter contre les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Ourcq_-_Meaux_(FR77)_-_2024-01-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Meaux : quatre images pour situer votre insecte sur la boucle',
    intro: 'Papillon vivant, papillon mort, dégât : chaque image correspond à un moment du cycle. Savoir où vous en êtes, c’est savoir ce qui se prépare.',
    items: [
      {
        nom: 'Le papillon de cuisine : un tour s’achève, un autre démarre',
        texte: 'La **pyrale des fruits secs** se reconnaît posée : moitié avant des ailes gris clair, moitié arrière couleur de cuivre. Elle vient de sortir de son cocon. Si c’est une femelle, elle cherche où déposer ses **100 à 300 œufs**, prêts à éclore en 2 à 14 jours. Sa présence ne dit pas quand l’histoire a commencé, mais elle prouve qu’un cycle complet a déjà eu lieu quelque part.',
        photo: { ...PH_PYRALE, legende: 'Une **mite alimentaire** adulte : quand elle vole, ses larves ont déjà mangé quelque part dans le logement ou à côté.' },
      },
      {
        nom: 'Le papillon mort : la suite est peut-être assurée',
        texte: 'Trouvé derrière un bocal ou dans un plafonnier, il ne marque pas la fin du problème. Il a pu pondre avant. Prenez-le comme un repère : autour de lui, inspectez les paquets entamés, cherchez une **toile fine** dans la farine et des grains agglutinés. Plus vous comptez d’insectes, plus l’infestation est ancienne, d’après l’université du Kentucky.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, ailes encore bicolores : son cycle est fini, celui de ses œufs commence peut-être.' },
      },
      {
        nom: 'Le papillon doré de l’armoire',
        texte: 'De **7 à 10 mm**, uni, à reflets dorés, il **fuit la lumière** et ne mange rien. Vous le surprenez en décrochant un manteau, puis il disparaît dans un pli. Son cycle peut durer **un mois** comme **deux ans** : la boucle de la penderie tourne plus lentement et plus discrètement que celle de la cuisine, ce qui retarde sa découverte.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un cycle lent, à l’abri de la lumière, qui passe inaperçu jusqu’au premier trou.' },
      },
      {
        nom: 'La laine rongée : le moment où tout se joue',
        texte: 'Seule la **larve** abîme, et ce stade est aussi celui où l’on agit le mieux. Cherchez-la dans un col, un revers, une couture, là où la transpiration a imprégné la fibre. Elle laisse des **fourreaux ou des plaques de soie** et des crottes teintées comme le tissu. Aucun fil de soie, mais des peaux velues ? Vous avez affaire à l’anthrène, qui mange les mêmes lainages.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : la fibre manque et de petites crottes restent prises dans la trame, preuve du passage des larves.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites tournent en rond dans un logement meldois',
    paras: [
      'Une boucle a l’avantage de pouvoir se couper n’importe où, et l’inconvénient de se refermer si la coupure est incomplète. Vous jetez la farine infestée : bon geste. Mais une fois nourrie, la larve a déjà quitté le paquet pour **grimper dans l’angle du mur et du plafond**, où elle tisse son cocon. Quelques semaines plus tard, un papillon en sort, trouve un sachet de lentilles mal clos et repart pour un tour. Il manquait une seconde coupure, là-haut.',
      'Côté penderie, la boucle se referme par les **textiles que l’on ne porte pas**. Un pull mis chaque semaine est rarement atteint ; une écharpe oubliée au fond d’un sac, si. Le lavage de la pièce trouée règle le sort de cette pièce, pas celui du tapis voisin ni du chapeau de feutre posé au-dessus. Il faut passer en revue tout ce qui est d’origine animale dans la même pièce, le même jour.',
      'Meaux compte **37 %** de ménages propriétaires, donc une large part de locataires. Les déménagements ouvrent de nouveaux circuits : un placard repris avec ses cocons, un canapé récupéré, un carton de lainages qui a dormi dans un garage. Si vous venez d’arriver et que des papillons volent déjà, le cycle a démarré avant vous. La date de votre emménagement compte alors autant que la photo de l’insecte.',
      'Le chauffage efface enfin les saisons. Au-dessus d’environ **20 °C**, la mite alimentaire donne des papillons en janvier comme en juillet. Attendre que « le froid les arrête » ne coupe rien dans un appartement chauffé. En revanche, le froid du **congélateur**, lui, fait partie des vrais points de coupure, parce qu’il agit à −18 °C et pendant plusieurs jours.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Meaux (77100) : quatre coupures dans le cycle',
    etapes: [
      { t: 'Première coupure : le doute', x: 'Une photo sur WhatsApp ou un appel, et nous disons de quel circuit il s’agit. Vient ensuite le montant : **dès 120 € TTC** si le cycle tient dans une seule pièce, sur devis s’il occupe tout le logement ou un local d’activité. Les détails figurent sur la page [tarifs des traitements anti-mites](/tarifs/mites).' },
      { t: 'Deuxième coupure : la nourriture', x: 'Avec vous, le technicien ouvre les paquets un à un, soulève les tapis, contrôle les lainages et les annexes. Ce qui nourrit les larves est jeté, lavé, mis au froid ou isolé. À partir de là, plus aucune larve nouvelle ne trouve à manger.' },
      { t: 'Troisième coupure : les cachettes', x: 'L’**aspiration** retire œufs, larves et cocons des fissures. La **vapeur sèche** passe sur les étagères et les textiles d’ameublement qui la supportent. Si l’infestation s’est étendue, un **insecticide professionnel** est déposé dans les fentes et derrière les plinthes, à l’écart des denrées, des habits et de la literie.' },
      { t: 'Quatrième coupure : le retour', x: 'Des **pièges à phéromones** indiquent si des mâles circulent encore. Vous gardez une liste de consignes et, sur demande, une attestation. La **garantie 1 an** permet de rouvrir le dossier au moindre signe : nous repassons si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Meaux (77100) : cinq boucles types et leur point faible',
    cas: [
      { t: 'La boucle du sachet de noix', x: 'Imaginons un paquet de cerneaux ouvert pour un gâteau, puis refermé avec une pince. Des larves s’y développent, sortent, puis colonisent la semoule d’à côté. Point faible : l’étagère entière, pas le seul sachet. Nous vidons, trions, aspirons les trous de fixation et passons la vapeur.' },
      { t: 'La boucle du tapis roulé', x: 'Situation type d’un immeuble ancien : un tapis de laine attend à la cave, des pulls se trouent à l’étage. On traite l’armoire, les trous reviennent. Point faible : la cave. Le tapis est examiné sur ses deux faces, nettoyé ou évacué dans un emballage fermé, sans traverser le salon à découvert.' },
      { t: 'La boucle du voisin de palier', x: 'Un locataire range tout en bocaux et voit encore des papillons. Dans ce scénario, l’insecte arrive de la cage d’escalier. Point faible : le signalement. Un courrier au bailleur, une visite des deux cuisines, et le traitement a enfin lieu là où se trouvent les larves.' },
      { t: 'La boucle de la gamelle', x: 'Dans un pavillon imaginé, le sac de croquettes de quinze kilos reste ouvert au garage. Les papillons, eux, se montrent autour de la lampe de la cuisine. Point faible : le garage. Le sac est éliminé, le suivant ira dans un bidon à couvercle, les fentes de la pièce sont traitées.' },
      { t: 'La boucle de la réserve professionnelle', x: 'Supposons un commerce de bouche avec farine, épices et fruits secs sur la même palette. Une livraison infestée suffit à contaminer le rayon. Point faible : la réception. Lots isolés, réserve inspectée en dehors du service, pièges de contrôle et compte rendu écrit complètent l’intervention.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Meaux : qui règle le traitement, selon l’endroit où la boucle a commencé ?',
    paras: [
      'La question du paiement se ramène à celle de l’origine. Une infestation partie de vos achats, de vos croquettes ou de vos lainages incombe en principe à **l’occupant**, qu’il soit locataire ou propriétaire. Personne ne peut trier vos placards à votre place.',
      'Si des papillons volaient dès la remise des clés, la charge se déplace. La **loi du 6 juillet 1989**, dans son article 6, interdit de louer un logement infesté d’espèces nuisibles ou de parasites, et la définition du logement décent donnée par service-public.fr va dans le même sens. Écrivez sans tarder à votre propriétaire ou à votre bailleur social, joignez des photos datées et gardez une copie.',
      'Lorsque la source se trouve dans une partie commune, un local à l’abandon ou un nid sous la toiture par exemple, le **syndic** ou le bailleur prend la main. Le coût de cette désinsectisation peut ensuite être réparti dans les charges des locataires. Chaque cas de figure est repris dans notre article [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre des mites à Meaux ?', a: 'Le traitement d’une pièce démarre à **120 € TTC**. Pour un appartement entier, une maison ou une réserve de commerce, nous chiffrons gratuitement d’après vos photos. Le détail du traitement figure dans nos [tarifs contre les mites](/tarifs/mites).' },
    { q: 'J’achète en vrac au marché couvert de Meaux : dois-je arrêter ?', a: 'Non. Le vrac n’est pas en cause, le sachet ouvert l’est. Versez la marchandise dans un bocal à joint dès votre retour. Pour un petit sachet qui vous inquiète, un séjour de quatre jours au congélateur à −18 °C vient à bout des œufs et des larves.' },
    { q: 'Je vis à Beauval et mes placards sont propres : d’où viennent ces papillons ?', a: 'La propreté n’entre pas en ligne de compte. Contrôlez d’abord les oubliés : croquettes, tisanes, décor en fleurs séchées. Si tout est sain, la source est sans doute dans un autre logement. Signalez-le par écrit à votre bailleur pour que l’immeuble soit examiné.' },
    { q: 'Ma cave du centre ancien peut-elle nourrir des mites des vêtements ?', a: 'Oui, si elle abrite de la laine, du feutre, des plumes ou du cuir. Obscure et calme, elle convient aux larves. Remontez les textiles un par un, dans des sacs fermés, et montrez-nous en photo ce qui paraît rongé avant de l’installer dans une chambre.' },
    { q: 'Mon fils étudie à l’IUT et trouve des vers dans ses pâtes : que lui conseiller ?', a: 'De tout sortir du placard, de jeter les paquets atteints dans un sac noué et d’aspirer les angles. Dans un studio, mieux vaut des petites quantités et des boîtes à joint. Si des papillons étaient là à son arrivée, il doit prévenir son propriétaire.' },
    { q: 'Les bords de Marne rendent-ils un logement plus sensible aux mites ?', a: 'Rien ne permet de l’affirmer. La mite alimentaire dépend de ce que contient votre placard, la mite des vêtements de ce que contient votre armoire. La rivière n’apporte ni farine ni laine : cherchez plutôt un paquet ou un tapis.' },
    { q: 'Dans mon pavillon des Hauts de Chantereine, faut-il traiter aussi le grenier ?', a: 'Seulement si le grenier participe au cycle. Un nid vide, un édredon de plumes ou des cartons de laine peuvent justifier un traitement sous le toit. Le technicien monte vérifier quand l’accès le permet, et vous évite de payer pour une pièce saine.' },
    { q: 'Mon train part tôt vers Paris : pouvez-vous intervenir en soirée à Meaux ?', a: 'Oui, nous proposons des créneaux le soir, le samedi et le dimanche, sans majoration. Précisez vos contraintes dès le premier message. La visite est plus courte si les placards sont déjà vidés et les lainages rassemblés sur le lit.' },
    { q: 'Combien de temps faut-il pour casser le cycle des mites alimentaires ?', a: 'Un tour typique dure 50 jours et peut descendre à 25 dans une pièce chaude. Des papillons isolés peuvent donc encore sortir de cocons anciens pendant plusieurs semaines. Le signe attendu est une baisse régulière, puis plus aucune larve.' },
    { q: 'Par quel aliment commencer mes recherches ?', a: 'Par ce qui est ouvert depuis longtemps : farine complète, semoule, noix, chocolat, lait en poudre. La mite alimentaire préfère les farines grossières. Viennent ensuite les épices, le thé, le café, les légumes secs, puis la nourriture des animaux.' },
    { q: 'Une larve monte le long de mon mur : est-ce une mite des vêtements ?', a: 'Dans une cuisine, c’est presque sûrement une larve de mite alimentaire qui a fini de manger et cherche un angle pour son cocon. Celle de la mite des vêtements reste cachée dans la fibre, dans un tube de soie. Notre comparatif [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) montre les deux.' },
    { q: 'Comment se débarrasser des mites dans une penderie sans abîmer la laine ?', a: 'La laine fine supporte mal l’eau très chaude, mais bien le froid : placez-la dans un sac étanche au congélateur, entre −18 et −20 °C, pendant quinze jours au moins. Le nettoyage à sec convient aussi. L’étiquette d’entretien reste votre guide, et le meuble, lui, relève de notre traitement.' },
    { q: 'Pourquoi un piège collant ne règle-t-il pas le problème ?', a: 'Parce qu’il attire uniquement les **mâles**. Les femelles déjà fécondées pondent, les larves mangent, la boucle tourne. Nous posons ces pièges pour mesurer l’activité et confirmer le résultat, jamais comme seul moyen d’élimination.' },
    { q: 'Le bois de cèdre protège-t-il mes pulls ?', a: 'Rarement, selon l’université du Kentucky. Un vêtement lavé puis rangé dans une housse close est bien mieux protégé que par n’importe quel parfum. Ne remettez pas non plus en service d’anciennes boules : leur ancien composant, le paradichlorobenzène, a perdu son autorisation de biocide en Europe en 2008.' },
    { q: 'Un traitement anti-mites oblige-t-il à quitter son logement ?', a: 'Cela dépend de la méthode. Aspiration, vapeur et froid ne demandent pas de vous absenter. Un produit déposé dans les fentes impose en revanche d’attendre un peu avant de rouvrir la pièce, et la durée vous est précisée sur place. Enfants, asthme, animaux : dites-le avant la visite.' },
    { q: 'Les mites peuvent-elles rendre malade ?', a: 'On ne leur connaît ni piqûre ni maladie transmise. Une allergie reste possible avec la mite des vêtements. Jetez l’aliment où vous trouvez des fils ou des larves, et parlez à un médecin de tout symptôme.' },
    { q: 'Des boutons au réveil et des trous dans un pull : même coupable ?', a: 'Non, puisque les mites ne piquent pas. Les boutons orientent vers une autre recherche, par exemple les [punaises de lit à Meaux](/punaises-de-lit/meaux) ou les [puces à Meaux](/puces/meaux). Décrivez les deux problèmes au téléphone, ils se contrôlent pendant la même visite.' },
    { q: 'Faut-il jeter un canapé dont le tissu est en laine ?', a: 'Pas d’emblée. Le dessous, les replis et l’arrière des coussins se passent à l’aspirateur, puis à la vapeur sèche si le revêtement l’accepte. Le technicien juge l’état de la fibre et vous dit si la pièce vaut la peine d’être gardée.' },
    { q: 'Vous déplacez-vous dans les communes autour de Meaux ?', a: 'Oui, dans l’agglomération meldoise et dans toute la Seine-et-Marne, avec le même prix de départ. La méthode complète et les villes déjà présentées se trouvent sur la page [traitement contre les mites en Île-de-France](/services/mites).' },
    { q: 'Quelles informations donner pour obtenir un rendez-vous ?', a: 'Une photo nette de l’insecte ou du trou, la pièce concernée, votre quartier et ce que vous avez déjà jeté. WhatsApp convient très bien ; au téléphone, c’est le **07 68 07 72 19**. Nous répondons par un prix et une proposition de date.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Meaux', 'boucle de la Marne, canaux, quartiers, logement'),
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
      titre: 'Se débarrasser des mites à Meaux (77100) : sept repères avant de commencer',
      points: [
        '**Une boucle, quatre moments** : œuf, larve, cocon, papillon. Un seul mange : la larve.',
        '**Le meilleur point de coupure** est la nourriture, denrée sèche ou fibre animale.',
        '**La seconde coupure** vise les cocons, dans les angles, les fentes et les plis.',
        '**Prix** : une pièce se traite dès 120 € TTC, le reste se chiffre sur devis ([grille des tarifs](/tarifs/mites)).',
        '**Moyens employés** : tri, aspiration, vapeur sèche, froid, insecticide localisé, pièges de contrôle.',
        '**Zones exclues de tout produit** : aliments, vêtements, literie.',
        '**Urgence** : une réponse tous les jours, sans supplément, et une garantie d’un an.',
      ],
    },
    barometre: 'Chaque durée et chaque nombre de cette page provient d’une source publique listée plus bas. Pour suivre le cycle en détail, lisez [mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine), puis [origine et traitement des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Rien ne correspond aux quatre photos ? Essayez notre [outil d’identification](/identifier-nuisible) : il présente les autres petites bêtes que l’on prend pour des mites.',
    methodes: {
      titre: 'Élimination des mites à Meaux : quelle méthode coupe quoi ?',
      intro: 'Aucune technique n’agit sur toute la boucle à la fois. Nous en associons deux ou trois, choisies pour les moments du cycle présents chez vous.',
      items: [
        { t: 'Trier : coupe l’alimentation', x: 'Retirer la source prive les larves de tout avenir. C’est l’étape la moins spectaculaire et la plus décisive, dans un placard comme dans une armoire.' },
        { t: 'Aspirer : coupe la relève', x: 'Un embout étroit atteint l’angle du plafond, la rainure de l’étagère et la bordure du tapis. Œufs, larves et cocons partent dans un sac sorti du logement sans attendre.' },
        { t: 'Chauffer : coupe tous les stades à la fois', x: 'La **vapeur sèche** agit au contact, sur les surfaces et les tissus résistants. Elle ne laisse aucune protection derrière elle : la zone doit être couverte entièrement.' },
        { t: 'Refroidir : coupe sans abîmer', x: 'Quatre jours à −18 °C pour un petit sac de graines, au moins deux semaines pour un textile. Le froid convient à la soie, à la fourrure et aux lainages fragiles.' },
        { t: 'Traiter les fentes : coupe les retours', x: 'L’**insecticide** professionnel s’applique en filet dans les interstices où les larves se dispersent. Le technicien Certibiocide ne l’emploie que si le reste ne suffit plus.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation quand la boucle repart',
      items: [
        { t: 'Un diagnostic avant un produit', x: 'Nous cherchons d’abord d’où part le cycle. Le choix de la technique vient ensuite, jamais l’inverse.' },
        { t: 'Des annexes visitées', x: 'Cave, garage, cellier, combles : l’inspection suit l’insecte, même hors de la pièce où il se montre.' },
        { t: 'Un tarif annoncé', x: 'Vous connaissez le montant avant le déplacement, et le dimanche ne le modifie pas.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’emploi des produits professionnels. Ils sont dosés, localisés et expliqués.' },
        { t: 'Une venue discrète', x: 'Sur simple demande, le véhicule ne porte aucune marque. Votre immeuble n’a pas à connaître vos soucis de placard.' },
        { t: 'Un an pour vérifier', x: 'La garantie couvre plusieurs tours de cycle de la mite alimentaire : largement de quoi voir si la coupure a tenu.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Meaux : ralentir la boucle sans brouiller les pistes',
      faire: [
        'Prendre en photo l’insecte, la larve ou le trou **avant tout nettoyage**.',
        'Enfermer les denrées douteuses dans un **sac noué**, puis les sortir.',
        'Passer l’aspirateur dans les **angles du plafond** de la cuisine.',
        'Regrouper les lainages suspects dans des **sacs fermés**, à part des autres.',
        'Vérifier la **cave et le garage**, graines et croquettes comprises.',
      ],
      eviter: [
        'Pulvériser un **aérosol** au-dessus des aliments ou des assiettes.',
        'Se contenter d’**écraser les papillons** pendant des semaines.',
        'Déplacer un tapis infesté **de pièce en pièce** sans l’emballer.',
        'Refaire le plein de provisions **avant le traitement**.',
        'Donner ou prêter un vêtement **troué** sans l’avoir assaini.',
      ],
      note: 'Votre lainage est percé mais vous ne trouvez aucun fil de soie ? Lisez notre article sur [les anthrènes](/blog/anthrenes-origine-traitement) : leur larve laisse des mues velues à la place.',
    },
    tarifsIntro: 'À Meaux, trois éléments font le prix : l’espèce, le nombre de pièces où passe le cycle et les objets à préserver. Une photo et une courte description nous permettent de vous répondre avant tout déplacement.',
    garantie: {
      titre: 'La boucle s’est refermée ? Notre garantie d’un an à Meaux',
      paras: [
        'Dans les semaines qui suivent, un papillon peut encore sortir d’un cocon ancien. Il ne signifie pas que le traitement a échoué, à condition qu’aucun autre ne prenne la relève. Notez simplement le jour et la pièce où vous l’avez vu.',
        'Si de nouvelles larves apparaissent, une source nous a échappé ou une autre est entrée. Appelez : la **garantie 1 an** est là pour cela. Nous reprenons l’inspection au début du circuit et nous traitons encore une fois si besoin.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels et établissements de Meaux : couper le cycle avant la réserve',
      intro: 'Pour un professionnel, la boucle passe par les livraisons. La lutte contre les nuisibles y est une obligation d’hygiène, posée par le règlement (CE) n° 852/2004, et chacun de nos passages laisse une trace écrite.',
      items: [
        { t: 'Commerces de bouche', x: 'Farines, fruits secs, chocolat : contrôle des lots, traitement des fissures hors denrées et pièges de surveillance dans la réserve.' },
        { t: 'Restaurants du centre', x: 'Inspection avant ou après le service, sous les étagères et derrière les congélateurs, puis conseils de rotation des stocks secs.' },
        { t: 'Hôtels', x: 'L’Insee recense quatre hôtels à Meaux. Moquettes, couvertures et rideaux de laine se contrôlent chambre par chambre, à la vapeur sèche si besoin.' },
        { t: 'Résidences et bailleurs', x: 'Visite de plusieurs logements reliés par une même gaine, attestation pour le dossier, conseils à transmettre aux occupants ([espace professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Après le traitement anti-mites : garder la boucle ouverte',
      items: [
        { t: 'Transvaser le soir de l’achat', x: 'Farine, semoule, riz et noix passent dans des boîtes à joint. Un paquet infesté reste ainsi un problème unique et visible.' },
        { t: 'Acheter à la mesure du placard', x: 'Une denrée consommée vite ne laisse pas à une génération le temps de se développer.' },
        { t: 'Ranger propre et fermé', x: 'Un manteau nettoyé, sec, dans une housse close, n’offre ni sueur ni accès aux larves.' },
        { t: 'Rouvrir ce qui dort', x: 'Une fois par saison, on déplie les couvertures, on retourne les tapis et l’on aère les cartons de laine.' },
        { t: 'Penser aux animaux', x: 'Graines et croquettes vont dans un bidon étanche, loin du garde-manger et de la penderie.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Meaux (77100) : la boucle s’accélère, appelez',
      paras: [
        'Des larves chaque matin sur le plan de travail, un stock de pâtisserie menacé, un costume de cérémonie attaqué à quelques jours de l’événement : ce sont de vraies raisons d’appeler en **urgence**. Nous répondons sept jours sur sept, au même tarif.',
        'Une photo sur WhatsApp ou un appel au **07 68 07 72 19** déclenche tout. Un **exterminateur** formé vous indique le geste immédiat, vous annonce le prix et fixe une date de passage à Meaux.',
      ],
    },
    mairieNote: 'Des mites dans une cuisine ou une armoire relèvent de la sphère privée : la **mairie** de Meaux ne traite pas les logements. Voyez votre **bailleur** ou votre **syndic**. Le service communal d’hygiène n’entre en scène que pour un logement insalubre ou un local abandonné qui alimente tout un immeuble en insectes.',
  },
}

export default fiche
