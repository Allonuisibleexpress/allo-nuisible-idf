// Mites à Saint-Mandé (25/12/2026) : mites alimentaires et mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-mande.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94067', 'Saint-Mandé')

const fiche: RefontePun = {
  maj: '2026-12-25',
accroche: 'Un cachemire percé au coude, un tapis hérité qui se dégarnit sous le buffet, ou des papillons beiges qui sortent du placard à biscuits : à Saint-Mandé, les mites touchent aussi bien ce que l’on porte que ce que l’on mange. Nous cherchons d’où elles partent, puis nous traitons en ménageant vos textiles.',
  societe: {
    titre: 'Mites des vêtements et mites alimentaires à Saint-Mandé (94160) : qui appeler ?',
    paras: [
      'Commençons par la garde-robe, car c’est là que la perte fait le plus mal. La **mite des vêtements** ne regarde pas le prix : sa larve veut de la kératine, celle de la laine, de la soie, des plumes, du feutre ou du cuir. Un manteau de grand-mère, une étole, un kilim roulé derrière une porte valent pour elle un repas de plusieurs mois. Quand le premier trou se voit, elle a déjà choisi d’autres pièces.',
      'Sa cousine, la **mite alimentaire**, ignore vos pulls. Elle s’installe dans la farine, les céréales, les amandes, le chocolat ou le thé, et ses chenilles finissent par grimper au plafond de la cuisine. À Saint-Mandé, **21 071 habitants** tiennent sur **0,91 km²** (Insee) : l’appartement est la règle, et les deux insectes peuvent vivre à quelques pas l’un de l’autre sans jamais se croiser.',
      'Une **société de désinsectisation** sert à cela : nommer l’insecte, remonter à la source, choisir le traitement qui respecte la matière. La nôtre est installée à **Saint-Maurice**, au bord du même bois, et ses techniciens possèdent le certificat **Certibiocide**. Pour un doute avec un petit coléoptère mangeur de laine, nous avons aussi une page [anthrènes à Saint-Mandé](/anthrenes/saint-mande).',
    ],
  },
  chiffres: [
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements, déposés un à un dans les plis : une seule écharpe peut lancer toute une penderie.', source: UKY_609 },
    { valeur: '95,7 %', texte: 'des logements saint-mandéens étaient des appartements en 2022 : dressings intérieurs, sans fenêtre, sombres toute la journée.', source: wiki('Saint-Mandé', 'habitat et logement') },
    { valeur: '2 semaines', texte: 'au moins, entre −18 et −20 °C, pour assainir un textile par le froid : la durée retenue pour des collections historiques.', source: EH_FROID },
    { valeur: '0,91 km²', texte: 'la superficie de Saint-Mandé, où vivent 21 071 personnes : on y partage murs, paliers et colonnes d’immeuble.', source: GEO },
  ],
  quartiers: {
    titre: 'Où se logent les mites à Saint-Mandé, de la chaussée de l’Étang à l’avenue de Paris',
    intro: 'Moins d’un kilomètre carré : on traverse la ville à pied en quelques minutes. Les logements, eux, ne se ressemblent pas, et la mite s’adapte à chacun.',
    zones: [
      {
        nom: 'La chaussée de l’Étang, face au lac',
        texte: 'D’un côté les arbres, de l’autre une rangée de **grands immeubles**. Si votre salon a des rideaux doublés, des fauteuils tapissés ou des tapis de laine, commencez par eux. Le danger vient de ce qui ne bouge jamais : l’ourlet posé au sol, le dessous d’un canapé, la bande de tapis coincée sous une commode. Les larves y mangent des mois durant sans déranger personne. Nous demandons de l’aide pour déplacer les meubles lourds, car c’est exactement là que se trouve la réponse.',
        photo: photoVille('saint-mande', 'chaussee-de-l-etang.jpg', 'La chaussée de l’Étang à Saint-Mandé, immeubles d’un côté et arbres du bois de l’autre', 'La **chaussée de l’Étang** : rideaux doublés et tapis sous les meubles sont les premiers endroits où chercher les mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chauss%C3%A9e_%C3%89tang_-_Saint-Mand%C3%A9_(FR94)_-_2023-03-23_-_1.jpg'),
      },
      {
        nom: 'La villa Carnot et la villa de la Tourelle',
        texte: 'Ces voies privées étroites gardent des immeubles resserrés, au calme. Dans un logement transmis au sein d’une famille, les armoires racontent plusieurs vies : trousseau brodé, uniforme, toque, plaid. On n’ose pas trier, on repousse au printemps suivant. Une malle fermée depuis dix ans peut pourtant nourrir une **colonie entière**. Nous l’ouvrons sur une bâche, en dehors de la chambre, et nous séparons ce qui se sauve de ce qui contamine le reste.',
        photo: photoVille('saint-mande', 'villa-carnot.jpg', 'La voie privée de la villa Carnot, bordée de façades, à Saint-Mandé', 'La **villa Carnot** : une malle de famille jamais ouverte peut contenir des larves de mites depuis plusieurs années.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Carnot_-_Saint-Mand%C3%A9_(FR94)_-_2025-06-23_-_1.jpg'),
      },
      {
        nom: 'Autour du métro Saint-Mandé, côté commerces',
        texte: 'Près des stations **Saint-Mandé** et **Bérault**, boulangeries, restaurants et épiceries occupent les rez-de-chaussée. Une réserve de farine mal fermée ou un stock de fruits secs qui tourne lentement attire la **mite alimentaire**, puis des papillons remontent par la cage d’escalier. Les habitants du premier étage en voient sans avoir rien à se reprocher. Dans ces immeubles mixtes, nous proposons de visiter la boutique et le logement la même semaine.',
        photo: photoVille('saint-mande', 'station-metro-saint-mande.jpg', 'Une bouche de la station de métro Saint-Mandé et les immeubles voisins', 'La station **Saint-Mandé** : au-dessus des commerces alimentaires, des mites peuvent gagner les cuisines du premier étage.', 'Contributeur Wikimedia Commons', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:St-mande_13.JPG'),
      },
      {
        nom: 'L’avenue du Général-de-Gaulle et le centre',
        texte: 'L’axe nord-sud de la ville traverse un centre d’appartements. Prenons une cuisine refaite à neuf : meubles sur mesure, plinthes clipsées, colonne de four : c’est propre, lisse, et plein de vides. Une chenille arrivée à maturité quitte le paquet et se glisse derrière la crédence pour filer son cocon. Trois semaines après le grand ménage, le papillon sort. Nous démontons les plinthes et vérifions les perçages, car le chiffon ne passe pas là.',
        photo: photoVille('saint-mande', 'eglise-notre-dame.jpg', 'Le clocher de l’église Notre-Dame de Saint-Mandé entre les arbres', 'L’église **Notre-Dame** et le centre : derrière une cuisine sur mesure, les cocons de mites alimentaires échappent au ménage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre_Dame_-_Saint-Mand%C3%A9_(FR94)_-_2026-08-11_-_1.jpg'),
      },
      {
        nom: 'Les résidences du square des Ormes et le secteur de Bégin',
        texte: 'Près de l’**hôpital Bégin**, des logements récents ont rejoint la ville en 2021, et d’autres résidences entourent le square des Ormes. Murs neufs, mais mobilier qui a voyagé : la mite des vêtements emménage avec un fauteuil, une couverture de déménageur, un carton jamais ouvert depuis le logement précédent. Un contrôle rapide des textiles à l’arrivée épargne une infestation à toute la famille ; plus tard, il faut inspecter chaque pièce.',
        photo: photoVille('saint-mande', 'square-des-ormes.jpg', 'Pelouses et haies basses du square des Ormes devant des résidences à Saint-Mandé', 'Le **square des Ormes** : dans une résidence récente, les mites arrivent avec un meuble ou un carton du logement précédent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Ormes_-_Saint-Mand%C3%A9_(FR94)_-_2021-01-23_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites à Saint-Mandé : ailes, larves et trous',
    intro: 'Un papillon de la taille d’un grain de riz, et deux enquêtes possibles. Prenez dix secondes pour l’observer posé, sans l’écraser : la couleur part avec les écailles.',
    items: [
      {
        nom: 'Dans la cuisine : la pyrale bicolore',
        texte: 'L’aile paraît trempée dans le bronze : base **claire**, moitié arrière **cuivrée**. Elle vole en zigzag en fin de journée et se pose haut. La ponte fait le reste : **100 à 300 œufs**, posés sur les aliments ou juste à côté. Tant qu’ils trouvent de quoi manger à l’éclosion, l’histoire continue sans elle.',
        photo: { ...PH_PYRALE, legende: 'La **mite de cuisine** posée : l’arrière cuivré tranche avec la base claire de l’aile.' },
      },
      {
        nom: 'Le même papillon, desséché',
        texte: 'On le balaie sans y penser, alors qu’il vaut un indice. Retrouvé dans une verrine, un tiroir à épices ou le globe d’une lampe, il a encore deux zones de couleur. Si vous en ramassez plusieurs au même endroit, tracez un cercle autour : le **paquet nourricier** n’est pas loin, avec ses grumeaux et ses fils.',
        photo: { ...PH_PLODIA, legende: 'Un **papillon de cuisine desséché** : plusieurs au même endroit signalent un aliment infesté à proximité.' },
      },
      {
        nom: 'Dans le dressing : la teigne dorée',
        texte: 'Corps allongé, reflets de paille, **7 à 10 mm**. Elle déteste la lumière et préfère marcher. Vous la verrez surtout en secouant un vêtement ou en tirant un tiroir. À ce stade adulte, elle ne mange plus rien ; ce sont ses larves, d’un blanc crème, longues d’environ **1,3 cm** à la fin, qui ont fait les trous.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** adulte : elle ne se nourrit pas, mais elle annonce des larves dans la laine.' },
      },
      {
        nom: 'Sur le tissu : la signature des larves',
        texte: 'Le trou net au milieu du dos est rare. On voit plutôt une zone amincie, comme râpée, avec une **gaze blanche** et des grains de sable colorés qui sont des excréments. Sur un tapis, les touffes se détachent quand on passe la main. Sur une fourrure, les poils tombent par mèches. Photographiez avant de brosser.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves** sur un lainage clair : fibres rongées en surface et grains sombres.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui favorise les mites dans une petite ville comme Saint-Mandé',
    paras: [
      'Une infestation de mites des vêtements est une histoire de **temps long**. D’un mois à deux ans pour un cycle, rappelle l’université du Kentucky : elle prospère donc chez ceux qui conservent. Le vestiaire d’hiver que l’on n’a pas mis cette année, le tapis prêté par un parent, la couette de plumes de la chambre d’amis. Rien à voir avec le ménage. Une maison impeccable avec un coffre oublié nourrit plus de larves qu’un logement encombré où tout sert.',
      'Il faut aussi compter avec les **logements qui restent fermés**. En 2022, Wikipédia recensait à Saint-Mandé **3,7 %** de résidences secondaires et logements occasionnels, et **9,1 %** de logements vacants. Volets clos, chauffage au minimum, personne pour aspirer sous les lits : la mite a la paix. On s’en aperçoit au retour, ou quand la vente impose de vider les placards.',
      'La cuisine suit un autre calendrier. Un cycle de mite alimentaire peut se boucler en **25 jours** dans de bonnes conditions, et le **chauffage** maintient en hiver la température qu’il lui faut. La source est banale : un reste de farine de châtaigne, du quinoa acheté pour une recette, le fond d’une boîte de cacao. Le paquet paraît fermé, son pli ne l’est pas. Quand les chenilles marchent au plafond, plusieurs aliments sont déjà atteints.',
      'Reste la **proximité du bois de Vincennes**. Elle n’apporte pas de mites par elle-même, mais des oiseaux, qui nichent dans une cheminée, un coffre de volet, une corniche. Une fois partis, ils laissent des plumes et des débris que les larves de la mite des vêtements savent exploiter. Si les dégâts se concentrent dans une pièce sous les toits ou contre un conduit, c’est une piste que nous suivons.',
    ],
  },
  intervention: {
    titre: 'Notre intervention contre les mites à Saint-Mandé (94160), de la photo au dernier contrôle',
    etapes: [
      { t: 'Décrire et estimer', x: 'Par WhatsApp ou au téléphone, vous montrez l’insecte ou le dommage et listez les matières touchées. Une pièce, dressing ou cuisine, se traite **dès 120 € TTC**. Un appartement entier ou une activité professionnelle demande un devis, toujours gratuit : voyez [combien coûte un traitement contre les mites](/tarifs/mites).' },
      { t: 'Délimiter la zone atteinte', x: 'Le technicien ouvre, retourne, soulève : tiroirs, housses, ourlets, sous-face des tapis, dossiers de fauteuil, puis réserves alimentaires si vous avez vu des papillons en cuisine. Chaque textile est classé : sain, à assainir, perdu. Ce tri écrit évite de tout envoyer au pressing.' },
      { t: 'Traiter les lieux, assainir les objets', x: 'Le lieu et l’objet ne reçoivent pas le même soin. Penderies, plinthes et rainures : aspiration, vapeur sèche, et insecticide ciblé si des larves s’y cachent. Vêtements et étoffes : lavage chaud, nettoyage à sec ou congélation prolongée selon l’étiquette, sans aucun produit pulvérisé dessus.' },
      { t: 'Refermer et surveiller', x: 'On ne remet en place que des textiles propres, dans des housses qui ferment. Un piège à phéromones sert de témoin pendant les semaines suivantes. Notre garantie d’**un an** prend le relais, et nous revenons si besoin. Une attestation est remise sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Mandé : cinq cas de figure, côté dressing et côté cuisine',
    cas: [
      { t: 'Situation type : le tapis d’Orient de la salle à manger', x: 'La table cache la moitié de la surface, et c’est cette moitié qui se dégarnit. Le poil tombe, la trame apparaît. On retire la table, on aspire l’endroit puis l’envers, et le technicien décide avec vous entre vapeur sèche et froid après avoir testé un coin. Le parquet dessous est traité lame par lame.' },
      { t: 'Situation type : une succession et trois armoires', x: 'Les héritiers veulent partager les vêtements, mais des papillons volent dans la chambre. Rien ne doit quitter les lieux avant le tri : une fourrure offerte à une nièce emporterait les larves. Nous assainissons d’abord, nous établissons la liste, puis chacun repart avec des pièces propres.' },
      { t: 'Situation type : la tenue de cérémonie avant un mariage', x: 'Jaquette et pantalon rayé dorment sous plastique depuis des années. La housse n’a pas protégé, elle a caché. Si le trou est au revers, un artisan peut le stopper ; encore faut-il que plus aucune larve ne vive dans la doublure. Voilà un cas où nous traitons en **urgence**.' },
      { t: 'Situation type : les chenilles au-dessus du four', x: 'Elles sortent chaque soir de la même rainure. Au bout de la piste, un paquet de couscous renversé derrière la colonne d’électroménager, invisible depuis la pose de la cuisine. Nous déposons la plinthe, aspirons les grains, passons la vapeur, puis traitons le vide avant de refermer.' },
      { t: 'Situation type : le pied-à-terre fermé tout l’hiver', x: 'Au retour, un fauteuil perd son velours de laine et des papillons courent sur le mur. Personne n’a dérangé les larves pendant cinq mois. Nous inspectons chaque pièce, traitons le fauteuil et les rideaux, puis nous laissons une liste de choses à faire avant la prochaine absence.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Saint-Mandé : la facture revient-elle au bailleur, au locataire ou à la copropriété ?',
    paras: [
      'Prenons les cas dans l’ordre. **Vous êtes propriétaire occupant** : la dépense est pour vous, du premier contrôle au dernier piège relevé. **Vous êtes locataire et les mites sont venues avec vos affaires** : même chose, le traitement vous incombe.',
      '**Vous louez et les mites vous attendaient.** Le bailleur doit remettre un logement décent, sans nuisibles ni parasites : c’est écrit à l’article 6 de la loi du 6 juillet 1989 et repris par service-public.fr. La moquette ancienne d’un logement resté vacant, les rideaux fournis avec un meublé sont des origines plausibles. Un constat dans l’état des lieux ou un courrier rapide vaut mieux qu’une dispute au départ.',
      '**La source est dans l’immeuble** : comble à pigeons, réserve de commerce, local encombré. Le conseil syndical fait inscrire la recherche et le traitement parmi les dépenses communes ; pour les locataires, la désinsectisation de ces parties figure dans la liste des charges récupérables. Notre article détaille [le partage des frais entre location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon pull en cachemire est troué : est-ce forcément une mite ?', a: 'Non. Une ceinture, un bijou ou un sac à dos usent la maille toujours au même endroit. La mite, elle, laisse des indices : soie, grains colorés, trous dispersés sur plusieurs vêtements. Une photo de l’envers, prise de près, nous permet de faire la différence.' },
    { q: 'Combien prenez-vous pour traiter un dressing à Saint-Mandé ?', a: 'Un dressing ou une penderie se traite à partir de **120 € TTC**. La recherche du foyer, le traitement des rangements et les consignes pour vos textiles en font partie. Des tapis ou des fauteuils à traiter en plus font l’objet d’un devis gratuit ([tous nos prix](/tarifs/mites)).' },
    { q: 'Faut-il jeter une fourrure attaquée par les mites ?', a: 'Pas avant de l’avoir examinée. Si le cuir est souple et que les poils tiennent, le froid prolongé arrête les larves et un fourreur peut réparer. Si elle se dégarnit à chaque mouvement, mieux vaut s’en séparer, dans un sac fermé. Ne la suspendez surtout pas à côté des autres en attendant.' },
    { q: 'Les immeubles de la chaussée de l’Étang ont-ils plus de mites à cause du lac ?', a: 'Aucune donnée ne le montre. Ni l’eau ni les arbres ne nourrissent ces deux espèces. Ce sont les tapis, les rideaux et les placards à provisions qui comptent, où que vous habitiez dans la ville. Des moucherons du lac peuvent en revanche entrer le soir : comparez avec nos photos.' },
    { q: 'J’ai un pied-à-terre à Saint-Mandé : que faire avant de fermer plusieurs mois ?', a: 'Videz les aliments secs, même neufs. Lavez les lainages et enfermez-les, relevez les tapis du sol, aspirez sous les lits et les canapés. Laissez un piège de surveillance daté. S’il a capturé quelque chose à votre retour, envoyez-nous la photo avant de déballer.' },
    { q: 'Nous vidons l’appartement d’un parent à Saint-Mandé et il y a des mites : par où commencer ?', a: 'Par ne rien emporter. Regroupez les textiles dans une seule pièce, fermez les sacs, et faites passer le technicien avant les déménageurs et l’antiquaire. Les meubles tapissés se contrôlent aussi. C’est le meilleur moment pour traiter, puisque tout sera ouvert.' },
    { q: 'Un commerce sous mon immeuble, près du métro, peut-il m’envoyer des mites alimentaires ?', a: 'Oui, si ses stocks de farine ou de fruits secs sont infestés, des papillons peuvent gagner les étages. Cherchez d’abord chez vous. Si votre cuisine est saine, parlez-en au commerçant puis au syndic, avec les dates. Nous savons intervenir des deux côtés sans désigner de responsable.' },
    { q: 'Le petit logement neuf où j’emménage près de Bégin peut-il être infesté ?', a: 'Le bâtiment, difficilement. Vos cartons, oui. Déballez les lainages en premier, secouez-les sur le balcon, lavez ce qui se lave. Le paquet de pâtes entamé qui a fait le trajet mérite aussi un regard, ou un départ pour la poubelle.' },
    { q: 'Puis-je congeler mes pulls moi-même ?', a: 'Oui, si votre congélateur descend à **−18 °C** et que vous patientez deux semaines pleines, sac hermétique et sec. Cette mesure assainit le vêtement, pas la penderie : remis dans un meuble où des larves vivent encore, il sera de nouveau mangé. Les deux se font ensemble.' },
    { q: 'La naphtaline ou les vieilles boules blanches de ma grand-mère sont-elles utilisables ?', a: 'Non. Certaines contiennent du **paradichlorobenzène**, retiré des usages biocides dans l’Union européenne en 2008. Leur odeur s’accroche aux vêtements et ne vous dit rien des larves déjà installées. Déposez-les en déchetterie, sans les mettre dans la poubelle ordinaire.' },
    { q: 'Un coffre en cèdre protège-t-il mes lainages ?', a: 'Bien peu. L’université du Kentucky note que le cèdre est rarement efficace contre les mites des vêtements. Le coffre peut rendre service s’il ferme parfaitement et si vous n’y mettez que du linge propre : c’est alors la fermeture qui protège, pas le parfum du bois.' },
    { q: 'Le pressing suffit-il à éliminer les larves ?', a: 'Il assainit le vêtement traité, rien de plus.  Les larves logées dans la rainure du placard, sous le tapis ou dans la doublure d’un autre manteau restent vivantes. Sans traitement du lieu, le costume rentré du pressing redevient une proie.' },
    { q: 'D’où viennent les mites qui sortent de mon placard à biscuits ?', a: 'L’hypothèse la plus simple est un achat : l’œuf était déjà dans le paquet. Les biscuits eux-mêmes sont parfois une victime collatérale ; cherchez du côté de la farine, des noix, du chocolat pâtissier et des graines pour oiseaux.' },
    { q: 'Combien de temps des chenilles peuvent-elles encore apparaître au plafond ?', a: 'Quelques jours après l’élimination du foyer, il ne devrait plus en monter de nouvelles. Des papillons, eux, peuvent sortir plus tard des cocons cachés. Si des chenilles descendent ou montent toujours au bout de deux semaines, un second aliment est atteint : prévenez-nous.' },
    { q: 'Mon enfant a croqué dans une barre de céréales habitée : que risque-t-il ?', a: 'On ne connaît pas de maladie transmise par la mite alimentaire. Jetez le reste et surveillez une éventuelle réaction, surtout s’il est allergique. Au moindre signe inhabituel, appelez votre médecin, qui est seul juge.' },
    { q: 'La vapeur sèche abîme-t-elle les tapis anciens ?', a: 'Elle peut faire migrer une teinture fragile : c’est pourquoi nous testons sur un angle caché avant toute chose. Soie, tapis très usés ou couleurs instables partent plutôt vers le froid. Le technicien vous explique son choix et ne traite qu’avec votre accord.' },
    { q: 'Des pièges collants suffisent-ils dans une penderie ?', a: 'Non, ils ne prennent que des **mâles** et laissent les femelles pondre. Attention aussi à l’espèce indiquée : un piège pour mites de cuisine reste vide dans un dressing infesté, ce qui rassure à tort. Nous les réservons au suivi, après le traitement.' },
    { q: 'Allez-vous aussi à Vincennes, à Montreuil et dans Paris ?', a: 'Oui. Saint-Mandé touche [Vincennes](/mites/vincennes), [Montreuil](/mites/montreuil), le [12e](/mites/paris-12) et le [20e arrondissement](/mites/paris-20). Notre technicien peut voir votre logement et celui d’un proche dans la même tournée. Le reste du secteur est présenté sur la page [services contre les mites](/services/mites).' },
    { q: 'Votre passage laisse-t-il une odeur ou des traces ?', a: 'La vapeur sèche et l’aspiration, non. Un insecticide appliqué en fente se remarque à peine et la pièce s’aère avant d’être réutilisée. Le technicien travaille sur bâche et remet les meubles en place. Dites-nous à l’avance si une personne asthmatique vit au foyer.' },
    { q: 'Que dois-je préparer avant la visite pour un traitement anti-mites ?', a: 'Laissez les choses comme elles sont pour l’inspection : un placard déjà vidé efface les pistes. Dégagez simplement l’accès aux meubles et prévoyez des sacs, des étiquettes et un feutre. Au **07 68 07 72 19**, nous adaptons ces consignes à votre cas.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Saint-Mandé', 'communes limitrophes, habitat et logement, métro, voies'),
    UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Laine, soie, farine : les mites à Saint-Mandé résumées en 7 lignes',
      points: [
        '**Vêtements, tapis, fourrures** : larves de la petite mite dorée, à l’abri de la lumière.',
        '**Farine, céréales, chocolat** : chenilles de la mite alimentaire, qui finissent au plafond.',
        '**Tarif** : à partir de 120 € TTC pour une pièce ([consulter les prix](/tarifs/mites)).',
        '**Vos étoffes** ne sont jamais aspergées : lavage, pressing, vapeur ou froid.',
        '**Ne rien donner ni déménager** avant que le tri soit fait.',
        '**Le lieu et l’objet** se traitent en même temps, sinon tout recommence.',
        '**Urgence** possible le week-end sans majoration, et un an de garantie.',
      ],
    },
    barometre: 'Nous citons nos sources pour chaque donnée, de la ponte à la durée de congélation. Deux lectures utiles en complément : [mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention) et [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Pas de papillon, juste un trou ? Comparez vos indices dans [notre outil d’identification](/identifier-nuisible) : usure, anthrène ou mite n’appellent pas la même réponse.',
    methodes: {
      titre: 'Traitement anti-mites et textiles délicats : ce que nous utilisons à Saint-Mandé',
      intro: 'Une étole en soie ne supporte pas ce qu’accepte une étagère. Nous raisonnons donc par matière avant de raisonner par insecte.',
      items: [
        { t: 'Laine épaisse et tapis solides', x: 'Aspiration sur les deux faces, puis vapeur sèche à passage lent. La chaleur pénètre dans l’épaisseur, là où se tiennent les larves, et le tapis sèche vite puisque l’apport d’eau est faible.' },
        { t: 'Soie, cachemire, fourrure, plumes', x: 'Le froid, et lui seul quand la pièce a de la valeur : emballage hermétique, au moins quinze jours à −18 °C, retour lent à la température de la pièce avant ouverture pour éviter la condensation.' },
        { t: 'Penderies, parquets et moulures', x: 'Le bois n’est pas mangé, mais il abrite. Suceur plat, brosse fine, vapeur ; puis, si l’infestation est ancienne, un insecticide professionnel déposé dans les joints par un technicien certifié.' },
        { t: 'Étagères et vides de cuisine', x: 'Les aliments sortent, les plinthes aussi. L’aspirateur retire grains et cocons, la chaleur assainit les tablettes. Un produit ne s’emploie que derrière les meubles, jamais au contact des denrées.' },
        { t: 'Surveillance après coup', x: 'Une plaquette à phéromones propre à chaque espèce, relevée et datée. Elle ne guérit rien : elle nous avertit, et elle vous évite de vivre en guettant le moindre insecte.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses mites à une société de désinsectisation à Saint-Mandé : six bonnes raisons',
      items: [
        { t: 'Un œil sur la matière', x: 'Avant d’allumer un appareil, le technicien lit les étiquettes, teste une couleur, et refuse un traitement qui abîmerait l’objet.' },
        { t: 'Un avis honnête', x: 'Si une pièce est perdue, nous le disons. Si un simple passage au pressing convient pour un vêtement isolé, nous le disons également.' },
        { t: 'Une adresse proche', x: 'Saint-Maurice et Saint-Mandé bordent le même bois : pas de frais cachés pour un long trajet, le montant est fixé d’avance.' },
        { t: 'Du tact', x: 'Successions, appartements de famille, voisinage : nous travaillons sans bruit, avec un véhicule neutre si vous le demandez.' },
        { t: 'Le calendrier de votre choix', x: 'Avant une cérémonie, un départ ou une remise de clés, soir et fin de semaine compris, au tarif habituel.' },
        { t: 'Une preuve du travail fait', x: 'Liste des pièces traitées, conseils de rangement, attestation et garantie d’un an : tout tient dans un seul document.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien à Saint-Mandé : protéger ce qui peut l’être',
      faire: [
        'Mettre à part, sous **sac étanche**, les vêtements qui comptent le plus.',
        'Laisser le tapis **en place** et marquer la zone dégarnie avec un ruban.',
        'Garder un **insecte entier** dans un petit pot fermé.',
        'Dresser la liste des **matières** : laine, soie, plumes, fourrure.',
        'Vérifier la date des **farines et céréales**, même si la cuisine semble calme.',
      ],
      eviter: [
        'Donner ou vendre un vêtement **avant le tri**.',
        'Brosser une fourrure au-dessus d’un **parquet ancien**.',
        'Pulvériser quoi que ce soit sur une **literie** ou une étoffe.',
        'Empiler les lainages dans un **coffre non nettoyé**.',
        'Attendre le **changement de saison** pour demander un traitement.',
      ],
      note: 'Si l’insecte trouvé est rond, tacheté et marche sur les rebords de fenêtre, c’est un autre dossier : lisez [notre article sur les anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Saint-Mandé, une penderie coûte moins cher à traiter qu’un salon garni de tapis. Dites-nous combien de pièces sont concernées et quelles matières sont en jeu : le prix du traitement contre les mites vous est communiqué avant tout déplacement.',
    garantie: {
      titre: 'Mites revenues à Saint-Mandé ? Ce que couvre notre garantie d’un an',
      paras: [
        'Dans une garde-robe, le doute dure plus longtemps qu’en cuisine : un cycle lent peut faire apparaître une larve bien après la visite. C’est la raison d’être d’une garantie longue. Pendant **un an**, une trace fraîche, de la soie récente ou une capture nouvelle vous donnent le droit de nous rappeler, et nous reprenons le traitement si besoin.',
        'Deux choses n’en font pas partie : les trous formés avant notre passage, que personne ne peut combler à distance, et l’arrivée d’un nouvel objet infesté. Un fauteuil chiné posé dans le salon remet le compteur à zéro. Montrez-le-nous en photo avant de l’installer.',
      ],
    },
    pros: {
      titre: 'Mites et activités professionnelles à Saint-Mandé : boutiques, cuisines, cabinets',
      intro: 'Dans une ville aussi dense, le local professionnel partage ses murs avec des logements. Traiter vite et consigner chaque étape protège votre activité autant que vos relations de voisinage.',
      items: [
        { t: 'Boulangeries et restaurants proches du métro', x: 'Contrôle des sacs, des tamis, du dessous des étagères, traitement après le service. Le règlement européen n° 852/2004 attend de vous des procédures contre les organismes nuisibles : notre relevé les documente.' },
        { t: 'Cuisines collectives', x: 'Les établissements qui servent des repas chaque jour stockent en volume. Nous découpons la réserve en zones, isolons les lots douteux et plaçons les témoins hors d’atteinte des équipes de nettoyage.' },
        { t: 'Décorateurs, tapissiers et antiquaires', x: 'Un siège ancien garni de crin et de laine peut infester tout l’atelier. Une inspection à la réception des pièces et un passage au froid ou à la vapeur sécurisent le stock.' },
        { t: 'Cabinets et bureaux moquettés', x: 'Rideaux, moquette de laine, fauteuils d’attente : le traitement se fait bureaux fermés, sur devis, avec un compte rendu pour le gestionnaire ([offre pour les professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Protéger sa garde-robe et sa cuisine des mites à Saint-Mandé, saison après saison',
      items: [
        { t: 'Au printemps, nettoyer avant de ranger', x: 'Chaque lainage passe au lavage ou au pressing, puis rejoint une housse à fermeture. La saleté attire la larve plus sûrement que la laine elle-même.' },
        { t: 'En été, ouvrir ce qui reste fermé', x: 'Malles, valises, tiroirs du bas : une heure de lumière et une bonne secousse dérangent les larves et vous font repérer les premières traces.' },
        { t: 'À l’automne, inspecter avant de porter', x: 'Cols, ourlets, dessous de bras, sous une lampe forte. Un trou découvert en octobre coûte moins qu’une armoire atteinte à Noël.' },
        { t: 'En hiver, vider le fond du placard', x: 'Les restes de pâtisserie des fêtes, noix, poudre d’amandes, chocolat, se conservent dans du verre, ou se finissent.' },
        { t: 'Toute l’année, faire tourner les tapis', x: 'Un quart de tour et un passage d’aspirateur sur l’envers à chaque saison : la zone sous la commode change, les larves n’ont pas le temps de s’installer.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Saint-Mandé (94160) : quand il ne faut pas attendre',
      paras: [
        'Un déménagement prévu dans quelques jours, une vente d’appartement, une collection de textiles, un restaurant dont la farine bouge : l’**urgence** ne vient pas de l’insecte mais du calendrier. Dans ces moments, chaque objet déplacé peut emporter des larves ailleurs. Appelez avant de bouger quoi que ce soit.',
        'Un **exterminateur** vous répond au **07 68 07 72 19**, y compris le samedi et le dimanche. Il vous indique les textiles à isoler, vous donne un prix et organise la venue du technicien à Saint-Mandé. WhatsApp fonctionne tout aussi bien si vous préférez envoyer des photos.',
      ],
    },
    mairieNote: 'Les mites d’un appartement saint-mandéen ne sont pas du ressort de la **mairie**. Commencez par l’**occupant**, le **propriétaire** ou le **syndic** selon l’endroit où se trouve le foyer. Un signalement en mairie se justifie pour un logement dégradé ou à l’abandon qui nuit aux voisins.',
  },
}

export default fiche
