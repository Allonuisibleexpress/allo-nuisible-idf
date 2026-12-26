// Mites à Athis-Mons (25/12/2026). Angle : la cabane. Athis viendrait du gaulois « attegia », la cabane : les larves aussi se bâtissent un abri de soie (cocon au plafond, fourreau dans la laine). On cherche le chantier, on démolit l’abri, on retire les matériaux.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/athis-mons.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('91027', 'Athis-Mons')
const INSEE = { label: 'Insee, dossier complet, Athis-Mons (91027) : logements et ménages en 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91027' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Athis viendrait d’un mot gaulois qui veut dire « cabane ». Les mites, elles, en construisent encore : un cocon de soie dans l’angle d’une cuisine, un fourreau dans le col d’un manteau. À Athis-Mons, nous cherchons ces petits abris, nous les démontons, puis nous retirons ce qui permettait d’en bâtir d’autres : la farine ouverte ou la laine oubliée.',
  societe: {
    titre: 'Société de désinsectisation à Athis-Mons (91200) : démonter les cabanes des mites',
    paras: [
      'Le papillon attire l’œil, mais c’est sa larve qui bâtit. Celle de la **mite alimentaire** mange d’abord, puis quitte la nourriture et grimpe tisser son cocon entre le mur et le plafond. Celle de la **mite des vêtements** file ses tubes et ses plaques de soie sur place, au milieu de la laine qu’elle ronge. Deux façons de se loger, deux chantiers à ouvrir : notre **société de désinsectisation** commence par savoir laquelle des deux habite chez vous.',
      'Athis-Mons réunit **36 613 habitants** sur **8,61 km²** (Insee). Le plateau en occupe les trois quarts ouest, le coteau plonge vers la Seine et l’Orge, et l’on passe en quelques rues d’une maison de meulière à un grand ensemble. **68,4 %** des logements sont des appartements, **29,6 %** des maisons. Un cocon tient partout : derrière une corniche, dans un trou de taquet, sous le rabat d’une valise rangée au sous-sol.',
      'Depuis Saint-Maurice, nos techniciens **Certibiocide** prennent l’A86 puis la N7 pour vous rejoindre, 7j/7, sans majoration en soirée ni le week-end. Ils font aussi le tri entre les bâtisseurs : un insecte qui file entre les plinthes sans jamais tisser relève de la page [cafards à Athis-Mons](/cafards/athis-mons), une colonne de petites ouvrières vers le sucre de la page [fourmis à Athis-Mons](/fourmis/athis-mons).',
    ],
  },
  chiffres: [
    { valeur: '68,4 %', texte: 'des 16 024 logements d’Athis-Mons sont des appartements : cuisine et penderie y sont proches, et l’on peut inspecter l’ensemble en une visite.', source: INSEE },
    { valeur: '35,3 %', texte: 'des résidences principales datent de 1946 à 1970. Plinthes, placards et gaines de cette époque ont eu le temps de s’entrouvrir, et une fente suffit à loger un cocon.', source: INSEE },
    { valeur: '12 à 14 mm', texte: 'la taille de la larve de mite alimentaire. On la prend pour un ver ; c’est elle qui tisse, une fois rassasiée, au-dessus des placards.', source: WIKI_PLODIA },
    { valeur: '1,3 cm', texte: 'environ, au maximum, pour la larve de la mite des vêtements. Blanc crème, elle passe inaperçue dans un lainage clair, alors que son fourreau se voit.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Athis-Mons : où elles s’abritent, de la rive au plateau',
    intro: 'La ville est née de deux villages, Athis et Mons, réunis en 1817. Le relief a dessiné le reste : la rive, la pente, le plateau. À chaque étage du terrain correspond une façon d’habiter, donc une cachette probable pour nos deux insectes.',
    zones: [
      {
        nom: 'Mons et la Plaine basse',
        texte: 'Au nord-est, près d’Ablon-sur-Seine, l’ancien village de **Mons** garde un lavoir, une rue pavée et des murs de moellons. Une maison ancienne multiplie les creux : entre deux lattes, derrière une boiserie, sous une marche. Pour une larve de mite des vêtements, ce qui compte reste pourtant la nourriture. Nous cherchons donc d’abord le **lainage immobile** (couverture en haut d’armoire, tapis plié), puis la fente voisine où ses occupantes ont pu se disperser.',
        photo: photoVille('athis-mons', 'tour-moellons-mons.jpg', 'Vieille tour ronde en pierre, creusée de petits trous, dans le quartier de Mons', 'Une **tour de moellons** à Mons : comme ces trous dans la pierre, les fentes d’un placard ancien peuvent loger des cocons de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tour_Rue_Montagne_Mons_-_Athis-Mons_(FR91)_-_2024-04-14_-_1.jpg'),
      },
      {
        nom: 'Le Val d’Athis, entre l’Orge et la Seine',
        texte: 'Au pied du coteau, la gare du **RER C** voisine avec les voies de triage, l’Orge et le fleuve. Si vous évitez d’entreposer au sous-sol à cause de l’eau, vos réserves montent sans doute dans la cuisine ou le couloir. Riz en grande quantité, croquettes, semoule : au chaud, ces paquets conviennent mieux à la **mite alimentaire** qu’une cave fraîche. Remonter les provisions protège du fleuve ; il faut encore un contenant étanche pour les protéger des larves.',
        photo: photoVille('athis-mons', 'orge-2015.jpg', 'La rivière d’Orge et des immeubles derrière les arbres nus, à Athis-Mons', 'L’**Orge** au Val d’Athis : dans un appartement proche de l’eau, les provisions stockées au chaud sont le premier endroit à ouvrir.', 'Akiry', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Athis-mons_-_mars_2015_-_rivi%C3%A8re_orge.jpg'),
      },
      {
        nom: 'Le coteau et le centre-ville',
        texte: 'Il faut monter une cinquantaine de mètres pour passer de la rive au centre, et les escaliers du **coteau** le rappellent aux jambes. Dans les maisons de la pente, une pièce basse peut servir d’atelier, de cellier ou de débarras. La larve de cuisine y trouverait un sac de graines pour oiseaux, celle des lainages un vieux tapis. Nous visitons ces demi-niveaux avant la chambre, parce que la source y est à l’abri des regards.',
        photo: photoVille('athis-mons', 'escalier-coteau.jpg', 'Un escalier de béton grimpe le long d’une pelouse, sur la pente d’Athis-Mons', 'Un **escalier du coteau** : dans une maison construite en pente, la pièce du bas mérite d’être visitée la première.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Montagne_Athis_-_Athis-Mons_(FR91)_-_2024-04-14_-_2.jpg'),
      },
      {
        nom: 'Le Plateau, la Pyramide et l’ancienne nationale 7',
        texte: 'À l’ouest, l’ancienne **RN7** file tout droit, bordée de commerces, d’immeubles et d’un tramway depuis 2013. On y trouve aussi bien des cuisines de quelques mètres carrés que des réserves de boutique. Le point commun est le mur partagé : une mite alimentaire vole et s’invite par une porte ouverte. Si vos paquets sont sains et que les papillons continuent, la cabane est peut-être de l’autre côté de la **cloison**.',
        photo: photoVille('athis-mons', 'vue-aerienne.jpg', 'Athis-Mons photographiée d’avion, avec la vallée de la Seine au second plan', 'Le **plateau d’Athis-Mons** vu du ciel : maisons et immeubles s’y touchent, et une mite alimentaire passe de l’un à l’autre en volant.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Athis-Mons_-_Vue_aerienne_01.jpg'),
      },
      {
        nom: 'Le Noyer-Renard, Ozonville et les pavillons',
        texte: 'Aux extrémités ouest et nord-ouest, les grands ensembles du **Noyer-Renard** et d’**Ozonville** côtoient des rues de pavillons. En immeuble, le bailleur peut organiser un contrôle sur une cage d’escalier entière. En maison, l’abri de jardin devient un suspect sérieux : sacs de graines, coussins garnis de plumes, plaid de laine. L’un comme l’autre a son avantage, et aucun ne dispense d’ouvrir les paquets un par un.',
        photo: photoVille('athis-mons', 'pavillons-chanoine-laurent.jpg', 'Une rue d’Athis-Mons bordée de maisons en meulière et de haies', 'Des **pavillons de meulière** à Athis-Mons : combles, garage et abri de jardin s’ajoutent à la cuisine sur la liste des vérifications.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Chanoine_Laurent_-_Athis-Mons_(FR91)_-_2024-04-14_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites à Athis-Mons : le papillon, la larve et son abri',
    intro: 'Un constructeur se reconnaît à son ouvrage. Cocon isolé au plafond d’une cuisine : mite alimentaire. Fourreau ou toile dans un tissu : mite des vêtements. Les quatre images suivantes aident à mettre un nom, et votre propre photo, envoyée sur WhatsApp, fait le reste.',
    items: [
      {
        nom: 'La pyrale des fruits secs, locataire de la cuisine',
        texte: 'Deux teintes séparées net au milieu de l’aile : **gris clair** près du corps, **cuivre** vers la pointe. Le papillon apparaît seulement quand il fait environ **20 °C**, ce qu’un logement chauffé lui offre en toute saison. La femelle laisse **100 à 300 œufs** sur la nourriture ou tout près. Éclos en 2 à 14 jours, ils donnent les petites chenilles que l’on découvre dans la boîte de céréales.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : ses ailes de deux couleurs désignent la cuisine comme lieu de recherche.' },
      },
      {
        nom: 'La pyrale en fin de vie, sur un rebord',
        texte: 'Un cadavre dans le globe du plafonnier ou sur le dessus d’un meuble ne doit pas rassurer. Il prouve qu’au moins un cocon s’est ouvert **dans la maison ou chez un proche voisin**. Levez la tête : l’abri vide est peut-être dans l’angle, juste au-dessus. Baissez-la ensuite, car le garde-manger de la larve se trouvait plus bas, dans un paquet qu’il reste à identifier.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** : elle a quitté son cocon, et il faut maintenant savoir où elle avait grandi.' },
      },
      {
        nom: 'La mite des vêtements, qui fuit la lampe',
        texte: 'Toute dorée, longue de **7 à 10 mm**, elle disparaît dans un pli dès que l’on éclaire. Adulte, elle ne mange plus rien. Elle dépose **40 à 50 œufs**, et les larves s’installent sur la laine, la soie, la fourrure, les plumes, le feutre ou le cuir. Leur développement dure d’**un mois à deux ans** : la cabane que vous trouvez aujourd’hui a pu être commencée l’an dernier.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un reflet doré, aperçu une seconde quand on déplace un cintre.' },
      },
      {
        nom: 'Le chantier laissé dans un lainage',
        texte: 'Fibres coupées, **tubes de soie** collés au tissu, crottes de la même teinte que la laine : on dirait des poussières, ce sont des preuves. Regardez surtout sous le col, dans les revers et le long des coutures, où la transpiration a laissé sa trace. Si vous ne trouvez aucun fil, seulement de petites dépouilles poilues, le coupable est plutôt l’anthrène, dont la larve ne file pas.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine rongé** : les grains sombres sont des crottes de larves, posées là où elles ont mangé.' },
      },
    ],
  },
  local: {
    titre: 'Comment les mites bâtissent leur nid dans un logement d’Athis-Mons',
    paras: [
      'Il leur faut d’abord un **matériau**. Pour la mite alimentaire : farine complète, semoule, fruits secs, chocolat, lait en poudre, pâtes, thé, épices, graines pour oiseaux ou croquettes. Un sachet peut arriver déjà habité du magasin, sans que rien ne se voie. Tant que l’aliment reste dans son carton, l’insecte a la table et la porte ouverte. Versé dans un **bocal à joint**, le même contenu devient une pièce fermée : si des larves en sortent, vous les voyez, et elles s’arrêtent là.',
      'Il leur faut ensuite du **temps**. Le garde-manger de la mite des vêtements, c’est l’objet que l’on ne touche plus : écharpe au fond d’un sac, chapeau de feutre, tapis plié à la cave, bord de moquette sous un buffet. À Athis-Mons, **43,9 %** des ménages occupent leur logement depuis dix ans ou davantage (Insee). Dix ans, c’est assez pour oublier le contenu d’une malle, et bien plus que les deux ans d’un cycle très lent.',
      'Il leur faut enfin un **emplacement**. La larve de cuisine ne se transforme pas dans la farine : elle part, traverse le plafond et choisit un angle. Voilà pourquoi un placard vidé, lavé, irréprochable, peut encore livrer des papillons. Le ménage a visé l’étagère, le cocon était au-dessus de la hotte ou dans la charnière. Un aspirateur muni d’un embout étroit atteint ces recoins ; un coup d’éponge passe devant.',
      'Dernier point, le **voisinage**. Dans une ville où sept logements sur dix environ sont des appartements, il arrive qu’une cuisine saine reçoive les visiteuses d’une autre. Avant de soupçonner le palier, terminez votre propre inventaire, gamelle du chat et bouquet d’épis compris. S’il est net, parlez-en au gardien ou au syndic : nous pouvons contrôler plusieurs appartements dans la même visite.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Athis-Mons (91200) : un chantier de démolition en quatre phases',
    etapes: [
      { t: 'Le permis : identifier et chiffrer', x: 'Pas de traitement sans nom d’insecte. Envoyez le papillon, la larve ou le fil de soie en photo : nous répondons par une identification et un tarif, **dès 120 € TTC pour une pièce**. Un pavillon entier ou un local professionnel fait l’objet d’un devis ([prix d’un traitement contre les mites](/tarifs/mites)).' },
      { t: 'Le repérage : trouver l’aliment et l’abri', x: 'Le technicien note où vole l’insecte, puis remonte vers le bas des placards, les réserves, les lainages oubliés. Il inspecte séparément les cocons : corniche, arrière des cadres, dessus de meuble, trous d’étagère. L’aliment et l’abri peuvent se trouver à plusieurs mètres l’un de l’autre.' },
      { t: 'La démolition : aspirer, chauffer, refroidir, traiter', x: 'Aspiration des soies et des larves, puis **vapeur sèche** sur les supports qui l’acceptent. Les textiles délicats prennent la voie du **froid**. Si des larves se sont dispersées, un **insecticide ciblé** est appliqué dans les fentes et sous les plinthes, à l’écart des denrées, des vêtements et de la literie.' },
      { t: 'La réception : vérifier que plus rien ne se bâtit', x: 'Des **pièges à phéromones** restent en place pour signaler les mâles encore en vol. Vous gardez nos consignes de rangement et, si vous en avez besoin, une attestation. Un cocon épargné qui livrerait de nouvelles mites relève de la **garantie d’un an** : nous repassons si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Athis-Mons (91200) : cinq cabanes, cinq démontages',
    cas: [
      { t: 'Les vers au plafond d’une cuisine du Plateau', x: 'Situation type : le garde-manger a été rangé, et malgré cela de petites chenilles marchent encore le long de la corniche. Elles ont mangé avant le rangement et cherchent où s’installer. Nous retirons les cocons au plafond, puis nous reprenons les placards à la lampe pour retrouver le paquet d’origine, parfois glissé derrière un tiroir.' },
      { t: 'Le tapis de laine plié dans une cave', x: 'Imaginons un tapis descendu lors d’un emménagement et jamais remonté. En le dépliant, on découvre des plaques de soie et un motif dégarni. Il ne doit pas traverser l’appartement à l’air libre : housse fermée, aspiration des deux faces, puis vapeur ou froid selon les fibres. La cave est examinée en même temps.' },
      { t: 'Les graines d’un abri de jardin', x: 'Cas classique en pavillon : les papillons sont vus dans la cuisine, et la réserve de tournesol des mésanges dort dehors, dans un sac entrouvert. L’abri sert de nurserie. Le sac est éliminé, les parois sont aspirées, le nouveau stock passe dans un bidon étanche et la cuisine est traitée dans la foulée.' },
      { t: 'La penderie d’un manteau de famille', x: 'Un vêtement que l’on garde sans le porter est une adresse tranquille. Ici, le col présente des fourreaux et la doublure est intacte. Nous vérifions chaque pièce voisine, nous orientons le manteau vers le nettoyage à sec, et le traitement porte sur les parois, la tringle et le bas de l’armoire.' },
      { t: 'Une réserve de commerce le long de l’ancienne RN7', x: 'Supposons un sac de semoule infesté parmi vingt. Le règlement européen sur l’hygiène des denrées demande de maîtriser les nuisibles : on isole le lot, on ouvre ceux qui le touchaient, on traite les rayonnages vides. L’intervention se cale hors des heures d’ouverture, et les pièges disent ensuite si le stock est redevenu sain.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Athis-Mons : qui règle le traitement, l’habitant, le bailleur ou le syndic ?',
    paras: [
      'La commune compte **54 %** de locataires parmi ses ménages (Insee), et la question revient vite. Quand les mites sont entrées avec un achat ou se sont développées dans vos lainages, la dépense vous revient en général : le foyer se trouve dans vos affaires, pas dans les murs.',
      'Le raisonnement s’inverse si vous avez trouvé l’abri déjà construit. Le bailleur est tenu par la **loi du 6 juillet 1989** (article 6) de louer un logement décent, sans infestation d’espèces nuisibles ni parasites. Des cocons sous les étagères d’une cuisine que vous n’avez pas encore remplie se photographient le premier jour et se signalent par écrit, si possible avant d’avoir déballé un seul paquet.',
      'Pour une source située dans les **parties communes** (local encombré, comble partagé, nid abandonné), le syndic ou le bailleur social est le bon interlocuteur. Le coût de la désinsectisation des communs peut ensuite être récupéré dans les charges locatives. L’attestation que nous remettons nomme l’insecte et les pièces traitées ; les autres cas sont passés en revue dans notre article [nuisibles : qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Athis-Mons ?', a: 'Comptez à partir de **120 € TTC** si une seule pièce est touchée, cuisine ou penderie. Pour un pavillon entier, plusieurs foyers ou un local professionnel, nous préparons un devis gratuit d’après vos photos. Le détail figure sur la page [tarifs des mites](/tarifs/mites).' },
    { q: 'D’où viennent les petits cocons blancs dans les angles de ma cuisine ?', a: 'De larves de mite alimentaire qui ont fini de se nourrir. Elles quittent l’aliment, montent et tissent leur abri entre le mur et le plafond. Aspirez-les, mais ne vous arrêtez pas là : le paquet où elles ont grandi est resté dans un placard.' },
    { q: 'J’habite près de l’Orge, au Val d’Athis : l’humidité attire-t-elle les mites ?', a: 'Ce n’est pas elle qui les nourrit. La mite alimentaire vient pour des denrées sèches, celle des vêtements pour des fibres animales. Une cave humide où dort un tapis de laine reste un endroit à vérifier, à cause du tapis et non de la rivière.' },
    { q: 'Mon immeuble du Noyer-Renard a des papillons dans plusieurs cuisines : par où commencer ?', a: 'Par un signalement commun au bailleur, avec les numéros d’appartements et des photos. Chaque occupant inspecte ses réserves pendant ce temps. Notre technicien compare ensuite les logements : celui qui montre larves, soies et cocons à la fois est le candidat le plus sérieux pour la source.' },
    { q: 'Les vieux murs de Mons abritent-ils des mites ?', a: 'Un mur de pierre ne les nourrit pas. Il offre des fentes, utiles à une larve qui veut se cacher, à condition qu’il y ait de quoi manger à proximité. Un placard mural garni de lainages compte donc davantage que l’âge de la maison.' },
    { q: 'Un nid d’oiseau dans mes combles à Athis-Mons peut-il trouer mes pulls ?', a: 'Indirectement, oui. Un nid abandonné, avec ses plumes, figure parmi les sources connues de la mite des vêtements, selon l’université du Kentucky. Nous le cherchons quand la penderie seule n’explique pas les dégâts. Un nid encore habité reste en place jusqu’au départ des oiseaux.' },
    { q: 'Je pars chaque matin par le RER C : dois-je prendre un jour de congé pour l’intervention ?', a: 'Pas forcément. Nous proposons des passages le soir et le week-end, sans majoration. Il faut en revanche que quelqu’un nous ouvre les placards et nous raconte ce qui a été jeté, lavé ou déplacé depuis le premier papillon.' },
    { q: 'Mon commerce est près de la Pyramide : pouvez-vous traiter ma réserve hors ouverture ?', a: 'Oui, l’horaire se choisit avec vous. Préparez la liste des denrées sèches et mettez de côté les lots douteux. Les rayonnages doivent être vides là où un insecticide ciblé serait nécessaire, et aucun produit n’est appliqué sur la marchandise.' },
    { q: 'Je reprends une location à Athis-Mons et je trouve des fils de soie dans un placard : que faire ?', a: 'Ne rangez rien dedans. Photographiez, datez, prévenez le propriétaire par écrit. Un cocon peut avoir été laissé par l’occupant précédent sans qu’aucun papillon ne vole le jour de la visite. Un placard vide est aussi la situation la plus commode pour traiter.' },
    { q: 'La larve de cuisine s’attaque-t-elle aussi aux vêtements ?', a: 'Non. Ses goûts s’arrêtent aux denrées sèches ; laine, plumes et fourrure intéressent une autre espèce. Des ailes bicolores autour de l’évier et un gilet troué dans l’armoire, cela fait deux insectes et deux traitements : [les différences sont expliquées ici](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Pourquoi trouve-t-on des tubes de soie dans un pull ?', a: 'Ce sont les abris de la larve de la mite des vêtements. Elle les file là où elle mange et y ajoute des débris, ce qui leur donne la couleur du tissu. Isolez le pull dans un sac fermé et examinez ses voisins : l’abri signale un foyer proche.' },
    { q: 'Faut-il jeter un manteau attaqué par les mites ?', a: 'Pas d’office. Lisez l’étiquette : le lavage à chaud ou le nettoyage à sec, selon ce qu’elle autorise, débarrasse le vêtement de ses occupantes. Reste à juger l’état du tissu. Le jeter sans traiter la penderie ne ferait que déplacer les survivantes vers la veste d’à côté.' },
    { q: 'Quels aliments vérifier en premier ?', a: 'Les farines grossières, la semoule, les céréales, les fruits secs, le chocolat, le lait en poudre, puis les légumes secs, le thé, le cacao et les épices. Ajoutez la nourriture des animaux et les décorations en épis. Tout paquet montrant des grumeaux reliés par des fils sort du logement, dans un sac noué.' },
    { q: 'Le congélateur détruit-il les mites d’un paquet de graines ?', a: 'Oui, si l’on respecte la durée : **quatre jours à −18 °C** pour un petit sac de graines, d’après l’université du Kentucky. Un lainage demande bien davantage : il reste enfermé dans un sac étanche **deux semaines au minimum**, entre −18 et −20 °C. Le meuble, lui, ne passe pas au froid et doit être traité à part.' },
    { q: 'Vais-je devoir quitter mon logement pendant le traitement ?', a: 'Cela dépend de la méthode. Aspiration et vapeur sèche n’imposent pas de partir. Quand un insecticide est appliqué dans les fentes, le technicien vous indique avant de commencer le délai à respecter pour revenir dans la pièce et remettre les denrées.' },
    { q: 'Une bombe insecticide au plafond réglerait-elle les cocons ?', a: 'Elle toucherait quelques papillons et laisserait l’aliment infesté faire son œuvre. Une pulvérisation au-dessus d’un plan de travail expose en outre votre vaisselle et vos provisions. Il faut retirer la source, puis traiter les cachettes au bon endroit.' },
    { q: 'Les mites transmettent-elles des maladies ?', a: 'On ne leur connaît aucune maladie transmise, et ni l’une ni l’autre ne pique. Des réactions allergiques restent possibles avec la mite des vêtements. Un aliment souillé de soie et de crottes se jette. Pour un symptôme, voyez votre médecin ; pour des boutons au réveil, vérifiez plutôt les [punaises de lit](/punaises-de-lit/athis-mons).' },
    { q: 'Combien de temps peut-on encore voir des papillons après votre passage ?', a: 'Le temps que d’éventuels cocons oubliés s’ouvrent. Un cycle de mite alimentaire dure de 30 à 300 jours, 50 dans le cas typique : quelques sorties tardives restent possibles. Leur nombre doit diminuer. S’il remonte, appelez-nous, la garantie d’un an joue.' },
    { q: 'Traitez-vous aussi les mites dans les communes voisines d’Athis-Mons ?', a: 'Oui, notamment les [mites à Ablon-sur-Seine](/mites/ablon-sur-seine), à [Savigny-sur-Orge](/mites/savigny-sur-orge), à [Villeneuve-le-Roi](/mites/villeneuve-le-roi) et, sur l’autre rive, à [Vigneux-sur-Seine](/mites/vigneux-sur-seine). Les autres villes sont listées sur la page [traitement contre les mites](/services/mites).' },
    { q: 'Que faut-il vous envoyer pour obtenir un devis ?', a: 'Trois images : l’insecte ou sa larve, l’abri de soie s’il y en a un, la pièce entière. Ajoutez votre quartier et le type de logement. Sur WhatsApp comme au **07 68 07 72 19**, c’est un **exterminateur** qui examine le tout. Le devis est gratuit et vous restez libre de la suite.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Athis-Mons', 'toponymie, fusion de 1817, quartiers, relief, transports'),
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
      titre: 'Se débarrasser des mites à Athis-Mons (91200) : sept repères avant d’appeler',
      points: [
        '**La larve construit, le papillon s’envole** : c’est l’abri et l’aliment qu’il faut retirer.',
        '**Cocon au plafond** : mite alimentaire. **Tube de soie dans la laine** : mite des vêtements.',
        '**Un placard propre peut encore éclore**, car les cocons sont ailleurs que sur les étagères.',
        '**Budget** : une cuisine ou une penderie se traite dès 120 € TTC, le reste se chiffre sur devis ([grille des prix](/tarifs/mites)).',
        '**Moyens** : aspiration, vapeur sèche, froid, insecticide limité aux fentes, pièges pour le contrôle.',
        '**Aucun produit** sur les aliments, les vêtements ou la literie.',
        '**Urgence** : 7j/7 sans supplément, et une garantie d’un an sur le traitement.',
      ],
    },
    barometre: 'Tailles, nombre d’œufs, durées et températures viennent des sources publiques citées au bas de cette page. Deux lectures les prolongent : [ce qui amène des mites dans une cuisine](/blog/mites-alimentaires-cuisine) et [protéger ses lainages après un traitement](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un fil, une coque vide, une bestiole inconnue ? Comparez avec les photos de l’outil [identifier un nuisible](/identifier-nuisible), puis envoyez-nous la vôtre pour confirmation.',
    methodes: {
      titre: 'Quel outil pour quelle cabane ? Les cinq méthodes d’élimination des mites',
      intro: 'Une toile dans un tapis, un cocon derrière une hotte, des larves au fond d’une rainure : l’abri dicte l’outil. Nous en combinons deux ou trois, et nous vous disons pourquoi avant de les brancher.',
      items: [
        { t: 'L’aspirateur, pour arracher', x: 'Il décroche soies, cocons et larves des angles, des perçages et des bordures de tapis. C’est la première étape de tout traitement anti-mites. Le contenu part ensuite dans un sac fermé, hors de chez vous.' },
        { t: 'La vapeur sèche, pour atteindre', x: 'La chaleur entre dans l’épaisseur d’un tapis ou dans le joint d’une étagère, là où l’aspiration s’arrête. Elle ne laisse aucun produit, mais elle ne protège pas non plus pour la suite.' },
        { t: 'Le froid, pour épargner', x: 'Une étole de soie ou une toque de fourrure supporterait mal la chaleur. On l’enferme dans un sac étanche, à température très basse, pendant au moins deux semaines : le textile attend, les larves ne résistent pas.' },
        { t: 'L’insecticide ciblé, pour les fentes', x: 'Le technicien Certibiocide l’emploie quand les larves ont quitté le foyer et gagné les plinthes ou l’arrière des meubles. Il s’applique en des points précis, placards vides, avec un délai de retour.' },
        { t: 'Le piège, pour vérifier', x: 'Sa phéromone n’attire que les mâles d’une espèce. Il ne détruit pas une infestation : il indique si quelqu’un a encore quitté un cocon depuis la dernière visite.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Athis-Mons contre les mites',
      items: [
        { t: 'On cherche deux endroits, pas un', x: 'L’aliment et l’abri sont inspectés séparément. Oublier l’un des deux, c’est accepter de voir revenir l’insecte.' },
        { t: 'Un tarif donné sur photo', x: 'Vous connaissez le prix avant la visite, dès 120 € TTC pour une cuisine ou une penderie. Il est le même un mardi matin et un dimanche soir.' },
        { t: 'Des techniciens Certibiocide', x: 'Cette certification encadre l’usage professionnel des biocides. Elle va avec une règle simple : pas de produit là où une aspiration ou la vapeur font le travail.' },
        { t: 'Tous les types de logements', x: 'Maison de coteau, appartement du plateau, pavillon avec abri de jardin : la recherche s’adapte aux pièces que vous avez, sans oublier les annexes.' },
        { t: 'Une arrivée discrète', x: 'Sur simple demande, le véhicule est banalisé. Des mites entrent avec un paquet de farine, personne n’a à s’en justifier devant ses voisins.' },
        { t: 'Un document utile', x: 'Une attestation que l’on peut remettre au bailleur, au syndic ou à un contrôleur, et un traitement garanti un an.' },
      ],
    },
    attente: {
      titre: 'Avant la venue du technicien à Athis-Mons : ne bâtissez pas à leur place',
      faire: [
        'Photographier **cocons et fils** avant de passer l’aspirateur.',
        'Fermer les denrées saines dans du **verre ou une boîte à joint**.',
        'Sortir du logement les paquets **feutrés de soie**, dans un sac noué.',
        'Mettre le lainage troué **seul dans un sac**, sans le secouer.',
        'Dresser la liste des **réserves annexes** : cave, abri, coffre, dessus d’armoire.',
      ],
      eviter: [
        'Repeindre ou **reboucher un angle** où des larves viennent de s’installer.',
        'Déplacer un tapis atteint vers une **autre chambre**.',
        'Vider une **bombe** dans la cuisine en croyant viser les cocons.',
        'Remettre des provisions neuves sur une étagère **encore habitée**.',
        'Ressortir de vieilles **boules antimites** : le paradichlorobenzène de certaines n’a plus droit de cité comme biocide dans l’Union européenne depuis 2008.',
      ],
      note: 'Des dégâts sur la laine, mais ni fil ni fourreau ? Lisez d’abord notre article sur [l’anthrène, le mangeur de laine qui ne tisse pas](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix d’une intervention à Athis-Mons suit le nombre de pièces où l’insecte s’est abrité, l’espèce et les textiles à sauver. Une photo de l’abri et une autre de la pièce suffisent en général à l’établir.',
    garantie: {
      titre: 'Un nouveau cocon après le traitement ? Ce que couvre la garantie à Athis-Mons',
      paras: [
        'Pendant **un an**, une reprise de l’infestation dans les pièces traitées déclenche une nouvelle recherche. Nous repartons de vos observations et des pièges, nous vérifions les abris possibles et nous refaisons un traitement si besoin.',
        'Il est utile de distinguer un retardataire d’une reprise. Une mite solitaire, peu après notre passage, a pu achever sa transformation dans un recoin. Plusieurs larves en marche vers le plafond racontent autre chose : quelque part, un aliment les a nourries. Dans le doute, envoyez la photo, nous préférons regarder.',
      ],
    },
    pros: {
      titre: 'Professionnels d’Athis-Mons : ne pas laisser les mites s’installer dans l’activité',
      intro: 'Deux hôtels et cent cinquante chambres selon l’Insee, les commerces de l’ancienne RN7, les zones d’activités des Guyards et d’Édouard-Vaillant : les lieux diffèrent, la règle est la même, trouver l’abri avant le client.',
      items: [
        { t: 'Restaurants et fournils', x: 'Dessous d’étagères, bas de sacs, gaines : nous retirons larves et cocons sans toucher aux denrées. Le règlement (CE) n° 852/2004 vous demande de maîtriser les nuisibles, notre traitement en garde la trace écrite.' },
        { t: 'Alimentation générale', x: 'Un rayon de farines, de fruits secs et de graines réunit tout ce que la pyrale apprécie. Contrôle des lots, traitement des rayonnages vides, pièges de suivi.' },
        { t: 'Hôtels et meublés', x: 'Moquettes sous les lits, couvertures de réserve, rideaux épais : nous passons chambre par chambre, lingerie comprise, aux heures creuses.' },
        { t: 'Bailleurs et copropriétés', x: 'Inspection groupée d’une cage d’escalier, locaux communs compris, avec un compte rendu par logement visité. Voir nos [services aux professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Ne plus leur fournir de quoi construire : cinq habitudes contre les mites à Athis-Mons',
      items: [
        { t: 'Transvaser au retour des courses', x: 'Un joint de caoutchouc sépare deux mondes : à l’intérieur, un incident dans un bocal ; à l’extérieur, une cuisine tranquille.' },
        { t: 'Nettoyer avant de ranger', x: 'Un pull passe au lavage avant la housse, même porté une seule soirée. Sans trace de transpiration, il attire moins les larves.' },
        { t: 'Aspirer les hauteurs', x: 'Dessus de placards, corniches, angles : ce sont les emplacements préférés pour un cocon de mite alimentaire, et ceux que le ménage courant laisse de côté.' },
        { t: 'Déménager les tapis de temps en temps', x: 'Retourner, aspirer l’envers, changer le meuble de place. Une larve qui n’est jamais dérangée a tout loisir de s’installer.' },
        { t: 'Vider l’abri et la cave de leurs laines', x: 'Un plaid ou un tapis dont personne ne veut plus dans la maison n’a rien à faire au sous-sol. Donnez-le propre, ou séparez-vous-en.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Athis-Mons (91200) : nous répondons 7j/7',
      paras: [
        'Des larves au-dessus du lit d’un enfant, une réserve de restaurant touchée avant le service, une valise de lainages à emporter demain : toutes les **urgences** ne se ressemblent pas. Dites-nous ce qui presse, nous fixons le créneau en conséquence, soir et week-end sans supplément.',
        'Au **07 68 07 72 19** ou sur WhatsApp, un **exterminateur** examine votre photo, indique quoi enfermer et quoi laisser en place, puis donne le prix du traitement. Notre équipe vient de Saint-Maurice avec tout le matériel, de l’aspirateur à la vapeur.',
      ],
    },
    mairieNote: 'Des mites chez un particulier ne sont pas l’affaire de la **mairie** d’Athis-Mons. Prévenez votre bailleur ou votre syndic si la source semble venir d’un local commun. Le service communal chargé de l’hygiène se contacte quand l’état d’un logement ou d’un local abandonné met tout un immeuble en difficulté.',
  },
}

export default fiche
