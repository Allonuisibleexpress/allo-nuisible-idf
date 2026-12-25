// Mites à Saint-Brice-sous-Forêt (25/12/2026). Angle : le jeu des sept familles. La ville a sa ludothèque, dans le quartier des Vergers : la page distribue les sources de mites en sept familles (Farine, Graine, Douceur, Gamelle, Laine, Plume, Tapis) et montre qu’une carte trouvée oblige à demander les autres.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-brice-sous-foret.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95539', 'Saint-Brice-sous-Forêt')
const INSEE = { label: 'Insee, comparateur de territoires, Saint-Brice-sous-Forêt (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95539' }
const WIKI = wiki('Saint-Brice-sous-Forêt', 'quartiers, villégiature, marché couvert, brocante')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Dans la famille Farine, je demande la semoule. Dans la famille Laine, l’écharpe oubliée. À Saint-Brice-sous-Forêt, nous cherchons les mites comme on joue aux sept familles : une carte trouvée en appelle d’autres, jusqu’à ce que la main soit complète. Quand toutes les sources sont sur la table, le traitement peut commencer.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Brice-sous-Forêt (95350) : sept familles à réunir contre les mites',
    paras: [
      'Saint-Brice-sous-Forêt possède une ludothèque, et tout le monde y connaît la règle : on ne gagne pas avec une seule carte. Une personne envahie par les **mites** fait pourtant ce pari. Elle trouve un sachet de farine habité, le jette, et croit la partie finie. Or la même larve se plaît dans les pâtes, le cacao, les noix ou les croquettes. Tant que la famille n’est pas au complet, le jeu continue sans vous.',
      'Nous avons rangé les sources en **sept familles**. Quatre se jouent en cuisine, avec la **mite alimentaire** : Farine, Graine, Douceur, Gamelle. Trois se jouent dans les chambres et le salon, avec la **mite des vêtements** : Laine, Plume, Tapis. Notre **société de désinsectisation** demande les cartes une à une, au téléphone d’abord, sur place ensuite. Le jeu paraît enfantin ; il évite d’oublier le sac de graines ou le chapeau de feutre.',
      'Le meneur de jeu est un technicien **Certibiocide**, parti de **Saint-Maurice** et passé par l’A86 et l’A1, un jour de semaine ou un dimanche. S’il tombe sur une carte qui n’est pas du jeu, comme une crotte de souris ou un nid sous le toit, il vous renvoie vers la [dératisation à Saint-Brice-sous-Forêt](/deratisation/saint-brice-sous-foret) ou la [destruction de nid de guêpes à Saint-Brice-sous-Forêt](/destruction-nid-guepes/saint-brice-sous-foret).',
    ],
  },
  chiffres: [
    { valeur: '57,6 %', texte: 'des logements de la commune sont des appartements, 41 % des maisons (Insee, 2023). Les mêmes familles s’y cachent, dans des meubles différents.', source: INSEE },
    { valeur: '42,2 %', texte: 'des résidences principales datent de 1971 à 1990, l’époque où le quartier des Vergers est sorti de terre.', source: INSEE },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements : de quoi garnir plusieurs cartes de la famille Laine en une seule ponte.', source: UKY_609 },
    { valeur: '20 °C', texte: 'environ : la température qui permet à la mite alimentaire de devenir papillon, hiver compris, dans un logement chauffé.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Saint-Brice-sous-Forêt : cinq tables de jeu, du centre ancien aux Vergers',
    intro: 'Selon le secteur, certaines familles sortent avant les autres. Voici la carte que nous demandons en premier dans chacun.',
    zones: [
      {
        nom: 'La rue de Paris et le centre',
        texte: 'À la fin du XIXe siècle, on comptait dans la commune vingt-sept belles propriétés de villégiature. Une demeure de ce type peut avoir de grandes pièces de réception et des combles en enfilade. Première carte demandée : **Tapis**. Un grand tapis de laine sous un meuble lourd offre une bordure que l’aspirateur ne visite jamais. La deuxième, Plume, se trouve sous les ardoises, dans un vieux nid.',
        photo: photoVille('saint-brice-sous-foret', 'demeure.jpg', 'Demeure du XIXe siècle à façade claire, volets et lucarnes d’ardoise, à Saint-Brice-sous-Forêt', 'Une **demeure du XIXe siècle** : on y demande d’abord la famille Tapis, puis la famille Plume.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Brice-sous-For%C3%AAt_(95),_demeure_XIXe_si%C3%A8cle,_89_rue_de_Paris.jpg'),
      },
      {
        nom: 'Les abords de la rue de Montmorency',
        texte: 'Chalet à balcons de bois, maisons de brique, jardins tenus : le souvenir des séjours à la campagne. Une maison où l’on passait l’été peut avoir gardé son linge d’époque. Première carte demandée : **Laine**. Couvertures, gilets, nappes de drap brodé, jusqu’aux costumes d’un grand-parent. Si une malle existe, nous l’ouvrons dehors ou dans une pièce vide, jamais au-dessus d’un lit.',
        photo: photoVille('saint-brice-sous-foret', 'chalet.jpg', 'Un chalet à balcons de bois et toit débordant, derrière une treille, à Saint-Brice-sous-Forêt', 'Un **chalet de villégiature** : la famille Laine se cache dans le linge que l’on n’a pas osé trier.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Brice-sous-For%C3%AAt_(95),_chalet,_vers_1902,_20-22_rue_de_Montmorency.jpg'),
      },
      {
        nom: 'Les Vergers et les résidences des années 1970',
        texte: 'Des immeubles nés vers 1975 pour loger vite une population nouvelle. Dans une cuisine de cette génération, les caissons d’origine ont pu être recouverts, prolongés, rafistolés. Première carte demandée : **Farine**. Nous passons du sachet au meuble, car les larves repues se glissent dans les raccords. Entre logements superposés, la carte peut aussi se trouver dans la main du voisin.',
        photo: photoVille('saint-brice-sous-foret', 'hotel-de-ville.jpg', 'L’hôtel de ville vitré de Saint-Brice-sous-Forêt, sur une butte de gazon plantée d’arbustes', 'L’**hôtel de ville**, bâti vers 1970 comme une partie des résidences : derrière les caissons d’époque, la famille Farine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Saint-Brice-sous-For%C3%AAt_(FR95)_-_2024-10-13_-_1.jpg'),
      },
      {
        nom: 'Le Clos du Château et les Rougemonts',
        texte: 'Après 1918, le domaine du château a été découpé en lots, et des pavillons ont pris la place du parc. Qui dit pavillon dit garage, animal, mangeoire. Première carte demandée : **Gamelle**, avec son sac de croquettes ; la suivante est **Graine**, pour les oiseaux du jardin. Ces deux familles vivent hors de la cuisine et relancent la partie quand on la croit gagnée.',
        photo: photoVille('saint-brice-sous-foret', 'rue-brunard-haies.jpg', 'Une rue pavillonnaire de Saint-Brice-sous-Forêt entre une maison couleur saumon et des haies taillées', 'Une **rue pavillonnaire** : au garage, demandez les croquettes et les graines pour oiseaux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Brunard_-_Saint-Brice-sous-For%C3%AAt_(FR95)_-_2024-10-13_-_2.jpg'),
      },
      {
        nom: 'Les commerces et le marché couvert',
        texte: 'Une ancienne laiterie de brique rappelle le passé nourricier de la commune. La ville garde un **marché couvert** et trois zones d’activités. Première carte demandée : **Douceur**, c’est-à-dire chocolat, fruits secs, amandes, cacao. En boutique, elle s’étale au grand jour, et un seul bac atteint peut concerner tout un rayon.',
        photo: photoVille('saint-brice-sous-foret', 'laiterie.jpg', 'L’ancienne laiterie de brique rouge de Saint-Brice-sous-Forêt et ses grandes baies cintrées', 'L’**ancienne laiterie** : dans un commerce, la famille Douceur se contrôle bac par bac.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Brice-sous-For%C3%AAt_(95),_ancienne_laiterie,_80_rue_de_Paris.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Saint-Brice-sous-Forêt : à qui appartient cette carte ? Quatre portraits',
    intro: 'Le dos de la carte est toujours le même, un petit papillon pâle. Retournez-la : la couleur des ailes et la pièce donnent la famille.',
    items: [
      {
        nom: 'La mère de la cuisine',
        texte: 'Aile **claire du côté de la tête, cuivrée de l’autre**. Vous la croisez près d’une lampe ou sur la crédence. Elle ouvre le droit de demander quatre familles : Farine, Graine, Douceur et Gamelle. Ne vous arrêtez pas à la première bonne réponse, ses **100 à 300 œufs** ont pu être répartis dans plus d’un paquet.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : elle appartient aux quatre familles du garde-manger.' },
      },
      {
        nom: 'La carte retournée',
        texte: 'Un exemplaire mort, le ventre en l’air derrière un bocal. La partie n’est pas terminée pour lui ressembler. Observez le paquet voisin à contre-jour : des grains qui tiennent ensemble trahissent la soie, et une larve **blanchâtre ou rosée** peut mesurer jusqu’à 14 mm avant de filer vers le plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : la carte est jouée, le reste de la famille est peut-être dans le paquet d’à côté.' },
      },
      {
        nom: 'La mère de l’armoire',
        texte: 'Dorée, sans dessin, **7 à 10 mm**. Elle préfère le noir et court plus qu’elle ne vole. Les familles à réclamer sont Laine, Plume et Tapis, auxquelles s’ajoutent soie, cuir et fourrure. Elle-même ne mange rien : inutile de chercher sa bouche, cherchez ses enfants.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : trois familles à demander, toutes d’origine animale.' },
      },
      {
        nom: 'Les enfants, à leurs dégâts',
        texte: 'On les voit rarement, on lit leur travail. Une manche percée, un feutre pelé, un étui de **soie** collé dans l’ourlet, des grains de la couleur du fil. Si vous trouvez à la place une petite larve velue et des peaux vides, vous avez tiré la carte d’un autre jeu : l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts dans un lainage** : la signature des larves, reconnaissable à la soie et aux crottes.' },
      },
    ],
  },
  local: {
    titre: 'Les sept familles de mites, carte par carte, dans un logement saint-bricien',
    paras: [
      '**Farine et Graine.** La première rassemble blé, maïs, semoule, pâtes, flocons ; les moutures grossières ont la préférence de la mite alimentaire. La seconde réunit lentilles, haricots, riz, mais aussi les graines que l’on donne aux oiseaux. Leur piège commun est le fond de placard. Un paquet acheté en double, une promotion au kilo, un reste de couscous après une fête : la carte manquante est derrière celle que l’on voit.',
      '**Douceur et Gamelle.** Chocolat, cacao, amandes, noix, raisins secs, lait en poudre. Ces réserves-là se rangent ailleurs, dans une boîte à gâteaux, un tiroir de bureau, un sac d’école. La gamelle, elle, est au garage ou sous l’évier. Voilà deux familles que l’on oublie de citer au téléphone. Quand un placard est propre et que des papillons sortent encore, ce sont les deux premières cartes que nous réclamons.',
      '**Laine et Plume.** Pulls, manteaux, écharpes, bonnets ; couettes, oreillers, doudounes, et ce nid abandonné sous la toiture qui échappe à tout inventaire. Près de la moitié des ménages de la commune, **49,5 %**, occupent leur logement depuis dix ans ou plus. Une vieille doudoune et une couette d’appoint y ont leurs habitudes. L’odeur de sueur attire les larves : un vêtement porté puis remisé est une carte offerte.',
      '**Tapis.** La famille la plus sédentaire. Kilim, descente de lit, moquette de laine, tapis de piano, feutrine sous un objet lourd. Les larves en mangent les bords et le dessous, là où rien ne frotte. Une brocante a lieu en juin à Saint-Brice : un tapis d’occasion mérite un examen des deux faces avant de rejoindre la partie en cours dans votre salon.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Saint-Brice-sous-Forêt (95350) : une partie en quatre tours',
    etapes: [
      { t: 'Premier tour : la donne', x: 'Une photo, une pièce, vos premières observations. Nous annonçons la couleur : cuisine ou textiles, et le tarif qui va avec. Une pièce se traite **dès 120 € TTC**. Si plusieurs familles sont réparties sur deux étages, vous recevez un devis sans engagement ([règles du prix](/tarifs/mites)).' },
      { t: 'Deuxième tour : la pioche', x: 'Le technicien passe les sept familles en revue, même celles que vous jugez hors de cause. Il regarde sous, derrière, au-dessus. Chaque carte trouvée est posée à part. Le tour se termine quand il ne reste ni réserve ni étoffe animale à examiner dans la zone.' },
      { t: 'Troisième tour : le jeu se vide', x: 'Les sources perdues sortent en sac clos. Le reste est soigné selon sa nature : **vapeur sèche** pour les supports résistants, **froid** pour les fibres délicates, **aspiration** partout. Un traitement **insecticide professionnel** dans les interstices, si des larves s’y sont glissées. Rien sur la nourriture, rien sur ce que l’on porte, rien là où l’on dort.' },
      { t: 'Dernier tour : on compte', x: 'Des **pièges à phéromones** comptent les mâles restants pendant quelques semaines. La **garantie**, valable un an, autorise une revanche : un nouveau passage si besoin. Une attestation peut être établie pour votre propriétaire ou votre assemblée de copropriétaires.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Brice-sous-Forêt (95350) : cinq parties types',
    cas: [
      { t: 'Famille Douceur, dans une chambre d’enfant', x: 'Situation type : la cuisine est irréprochable, des papillons sortent d’une chambre. Au fond d’un tiroir, un reste de chocolat de Pâques et des amandes. Personne n’avait pensé à y chercher un garde-manger. On retire, on aspire le meuble, on traite la rainure, et la cuisine garde ses provisions.' },
      { t: 'Famille Tapis, sous un piano', x: 'Imaginons un instrument que nul n’a déplacé depuis l’emménagement. Sous ses pieds, un tapis dont la bordure s’effiloche. Le feutre nourrit aussi les larves, et un piano en contient : le technicien le signale, et l’instrument se confie à un spécialiste. Le tapis, le sol et la plinthe reçoivent notre traitement.' },
      { t: 'Famille Plume, au-dessus du plafond', x: 'De petits papillons dorés à l’étage, aucun lainage atteint. La réponse type se trouve dans les combles, avec un nid que les oiseaux ont quitté. Le nid est retiré hors période de nidification, le plancher aspiré, les passages vers les chambres examinés un par un.' },
      { t: 'Famille Gamelle, dans l’entrée', x: 'Un distributeur de croquettes toujours plein, jamais lavé. Les larves vivent sous le niveau de l’aliment, les adultes au plafond de la cuisine. Vider, laver, sécher, changer de contenant : l’animal garde sa gamelle, et le mur est traité le même jour.' },
      { t: 'Deux familles à la fois, dans un deux-pièces', x: 'Semoule d’un côté, manteau de l’autre, douze pas entre les deux. Dans ce cas type, on mène deux traitements distincts au cours d’une seule visite. La cuisine d’abord, porte fermée, puis la penderie, avec un autre outil et un autre sac.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Saint-Brice-sous-Forêt : dans la famille « facture », qui paie ?',
    paras: [
      'Je demande l’occupant. C’est lui qui règle le traitement lorsque les mites tiennent à ses courses, à son tapis ou à sa garde-robe. Il peut être propriétaire, comme **59,8 %** des ménages saint-briciens, ou locataire : l’usage est le même.',
      'Je demande le bailleur. Il entre en jeu si l’insecte occupait déjà le logement. L’obligation est posée par la **loi du 6 juillet 1989, article 6** : un logement loué doit être exempt d’infestation d’espèces nuisibles et de parasites. Service-public.fr en fait également un critère de décence. Un courrier dès les premiers jours, avec des images des cocons ou de la soie, met la bonne carte dans la bonne main.',
      'Je demande le syndic. Un nid dans une toiture commune, un local où traînent des sacs de graines, une cave collective pleine de vieux tapis : la copropriété doit agir, et la désinsectisation des parties communes compte ensuite parmi les charges que l’on peut récupérer. L’article [locataire, propriétaire, syndic : qui paie les nuisibles](/blog/nuisibles-location-copropriete-qui-paie) complète la donne.',
    ],
  },
  faq: [
    { q: 'Comment trouver la source des mites dans ma cuisine à Saint-Brice-sous-Forêt ?', a: 'Passez les quatre familles alimentaires dans l’ordre : farines et pâtes, graines et légumes secs, chocolat et fruits secs, croquettes. Ouvrez, inclinez vers la lumière, cherchez des fils. Continuez même après une première trouvaille, il peut y avoir plusieurs paquets atteints.' },
    { q: 'Combien coûte un traitement contre les mites à Saint-Brice-sous-Forêt ?', a: 'Notre tarif débute à **120 € TTC** pour une pièce. Maison sur deux niveaux, plusieurs penderies, commerce : un devis est rédigé sans frais. La page [prix de nos traitements anti-mites](/tarifs/mites) donne le détail.' },
    { q: 'Notre appartement des Vergers a sa cuisine d’origine : faut-il la remplacer ?', a: 'Pas pour cette raison. Un vieux caisson se traite très bien une fois démontées les tablettes et aspirés les raccords. Si vous aviez déjà prévu des travaux, faites intervenir le technicien avant la pose des nouveaux meubles, tant que le mur est accessible.' },
    { q: 'J’ai acheté un tapis à la brocante de juin : comment le contrôler ?', a: 'Déroulez-le dehors, envers contre le ciel. Bords rongés, plaques de soie, petites crottes : ne le rentrez pas. S’il paraît sain, un nettoyage reste préférable avant de le poser. En cas de doute, une photo nous suffit pour vous donner un avis.' },
    { q: 'Mon garage du Clos du Château sert de réserve : que faut-il y surveiller ?', a: 'Les sacs ouverts, en premier lieu croquettes et graines pour oiseaux. Ensuite les textiles entreposés, couverture de pique-nique en laine ou coussins de plumes. Un bac à couvercle étanche pour les uns, une housse close pour les autres.' },
    { q: 'Peut-on avoir les deux sortes de mites en même temps ?', a: 'Oui, par coïncidence. Aucune n’attire l’autre et leurs nourritures ne se croisent pas. Il faut alors deux recherches, deux tris et deux façons de traiter, que nous menons au cours du même rendez-vous.' },
    { q: 'Je loue mon logement et je découvre des mites dans les placards fournis : que faire ?', a: 'Prenez des photos avant de ranger quoi que ce soit, puis écrivez à votre bailleur. Précisez que vous n’avez pas encore apporté de denrées, si c’est le cas. Laissez les meubles fermés et vides jusqu’à sa réponse.' },
    { q: 'Mes doudounes et ma couette peuvent-elles nourrir des mites ?', a: 'Celles garnies de plumes, oui. Les garnitures synthétiques n’ont pas d’intérêt pour les larves. Lavez-les selon l’étiquette, un passage au sèche-linge aide, et rangez-les dans une housse fermée une fois bien sèches.' },
    { q: 'Le piano du salon est-il menacé ?', a: 'C’est possible : le feutre fait partie des matières que mangent les larves, et un piano en contient. Surveillez le tapis placé dessous et le sol alentour. Nous n’intervenons pas dans la mécanique, qui relève d’un spécialiste, mais nous traitons la pièce.' },
    { q: 'Pourquoi les mites aiment-elles mieux le col que le bas d’un manteau ?', a: 'Les traces de transpiration attirent les larves, et le col en retient. Il offre en plus un revers obscur où se cacher. Les coutures et les poches présentent le même avantage. Regardez ces endroits avant d’examiner le dos.' },
    { q: 'Un bocal fermé peut-il contenir des mites ?', a: 'Oui, si le produit était atteint avant d’y entrer. L’avantage du bocal est que rien n’en sort. En cas de papillon à l’intérieur, ne l’ouvrez pas dans la cuisine : sortez-le tel quel et videz-le dans un sac noué.' },
    { q: 'Un enfant a mangé des biscuits où il y avait des larves, est-ce inquiétant ?', a: 'On ne connaît pas de maladie transmise par la mite alimentaire. Retirez les biscuits et surveillez simplement. Si l’enfant est allergique ou présente un signe inhabituel, parlez-en à un médecin. Contrôlez ensuite toute la famille Douceur.' },
    { q: 'Les mites peuvent-elles nous piquer la nuit ?', a: 'Non, elles n’ont rien pour cela. Des boutons au réveil appellent une autre recherche, du côté du matelas : voyez les [punaises de lit à Saint-Brice-sous-Forêt](/punaises-de-lit/saint-brice-sous-foret). La mite des vêtements peut en revanche provoquer une allergie chez certaines personnes.' },
    { q: 'Faut-il un traitement insecticide pour en finir avec les mites ?', a: 'Pas dans tous les cas. Une source unique, retirée à temps, se règle par l’aspiration, la chaleur ou le froid. Quand les larves ont gagné plusieurs meubles, une application dans les fentes devient utile. Elle est faite par un professionnel, jamais sur les textiles.' },
    { q: 'Combien de temps faut-il congeler un sac de noix ou un pull ?', a: 'Un petit sac de graines ou de fruits secs : quatre jours à −18 °C. Un pull : deux semaines au moins, entre −18 et −20 °C. L’un et l’autre dans un emballage étanche, posé à plat, sans surcharger le tiroir.' },
    { q: 'Les pièges collants à phéromones suffisent-ils dans un appartement ?', a: 'Non, ils ne prennent que des mâles, d’une seule espèce par piège. Les œufs et les larves poursuivent leur développement dans la source. Ils nous rendent service après coup, pour vérifier qu’aucune famille n’a été oubliée.' },
    { q: 'Que valent les boules et les copeaux de cèdre de nos grands-parents ?', a: 'Peu de chose contre une infestation installée. L’université du Kentucky décrit le cèdre comme rarement efficace. Les boules anciennes au paradichlorobenzène sont hors jeu dans l’Union européenne depuis 2008. Un lainage propre dans une housse close reste la meilleure carte.' },
    { q: 'Combien de temps dure la partie après le traitement ?', a: 'Un adulte peut encore sortir d’un cocon pendant les premières semaines. Le cycle typique de la mite alimentaire est de 50 jours, celui de la mite des vêtements peut dépasser un an. Notre garantie d’un an accompagne cette période.' },
    { q: 'Vous déplacez-vous à Montmorency et à Sarcelles ?', a: 'Oui, ces deux villes touchent Saint-Brice-sous-Forêt. Leurs pages : [se débarrasser des mites à Montmorency](/mites/montmorency) et [se débarrasser des mites à Sarcelles](/mites/sarcelles). La liste complète se trouve sur la page [service mites](/services/mites).' },
    { q: 'Comment prendre rendez-vous ?', a: 'Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp, n’importe quel jour. Citez les familles déjà vérifiées, joignez une photo du papillon ou du dégât. Le devis est gratuit et vous gardez la main : rien n’est engagé sans votre accord.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI,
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
      titre: 'Mites à Saint-Brice-sous-Forêt (95350) : la règle du jeu en sept cartes',
      points: [
        '**Farine** : semoule, pâtes, flocons, moutures grossières en premier.',
        '**Graine** : lentilles, riz, haricots, mélange pour oiseaux.',
        '**Douceur** : chocolat, amandes, noix, lait en poudre, jusque dans les chambres.',
        '**Gamelle** : croquettes du garage ou de l’entrée, bac à laver entre deux sacs.',
        '**Laine, Plume** : lainages portés, couettes, fourrures, nid vide sous le toit.',
        '**Tapis** : bordure et envers, sous les meubles que rien ne déplace.',
        '**Joker** : une **urgence** ? Réponse 7 jours sur 7, dès 120 € TTC, garantie un an ([prix mites](/tarifs/mites)).',
      ],
    },
    barometre: 'Les règles de ce jeu ne sont pas de nous : elles viennent d’universités, d’encyclopédies et de l’Insee, dont les références ferment la page. Pour mieux connaître les joueuses, lisez [la mite des vêtements, ses origines et son traitement](/blog/mites-vetements-origine-traitement-prevention) et [les mites de cuisine, d’où elles sortent](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Une carte inconnue dans votre main ? Montrez-la à notre [outil pour identifier un insecte](/identifier-nuisible), puis envoyez-nous sa photo si le doute persiste.',
    methodes: {
      titre: 'Quel traitement anti-mites pour chaque famille, à Saint-Brice-sous-Forêt ?',
      intro: 'On ne soigne pas un sachet de lentilles comme une couette. À chaque famille, une méthode principale, et une autre en renfort.',
      items: [
        { t: 'Farine, Graine, Douceur : le retrait et l’aspiration', x: 'Tout paquet tissé de soie est perdu. Les autres passent en bocal. L’aspirateur s’occupe ensuite des taquets, des charnières, des glissières et de l’angle du plafond, où des cocons peuvent attendre.' },
        { t: 'Gamelle : le nettoyage et la vapeur', x: 'Le contenant se vide complètement et se lave. La vapeur sèche traite le recoin du mur, le dessous de l’étagère et le joint du carrelage, sans produit à proximité de l’animal.' },
        { t: 'Laine et Plume : le froid', x: 'Pull fin, étole, oreiller de duvet : une longue pause entre −18 et −20 °C, dans un sac étanche, deux semaines ou plus. Ceux qui supportent l’eau chaude peuvent prendre ce raccourci, étiquette à l’appui.' },
        { t: 'Tapis : les deux faces', x: 'L’envers d’abord, l’endroit ensuite. Aspiration appuyée, puis vapeur si les couleurs tiennent, froid dans le cas contraire. Le sol dégagé est traité avant que le tapis ne revienne.' },
        { t: 'Hors famille : les fentes et la surveillance', x: 'Aucune larve ne respecte les règles du classement : certaines s’installent dans une plinthe. Un insecticide ciblé les y attend, si nécessaire. Des pièges à phéromones, qui n’éliminent pas mais renseignent, closent la partie.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi jouer avec nous contre les mites à Saint-Brice-sous-Forêt',
      items: [
        { t: 'Nous demandons toutes les cartes', x: 'Garage, chambre d’enfant, combles, entrée : la liste des sept familles sert de garde-fou.' },
        { t: 'Nous ne trichons pas sur le prix', x: 'Donné avant la visite d’après vos images, il est le même un mardi ou un dimanche soir.' },
        { t: 'Nous connaissons les règles', x: 'Des techniciens certifiés Certibiocide, et un emploi du produit limité à ce qui est utile.' },
        { t: 'Nous avons plusieurs atouts', x: 'Aspiration, vapeur, froid, insecticide, pièges : aucun n’est joué par habitude.' },
        { t: 'Nous sommes beaux joueurs', x: 'Quand un objet peut être sauvé à la maison par un simple lavage, nous vous le disons.' },
        { t: 'Nous ne montrons pas votre jeu', x: 'Véhicule banalisé sur demande, attestation remise à vous seul.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien à Saint-Brice-sous-Forêt : préparer les cartes',
      faire: [
        '**Lister** les sept familles et cocher celles que vous possédez.',
        '**Photographier** chaque source trouvée avec son emballage.',
        '**Enfermer** les produits intacts dans des boîtes à joint.',
        '**Dégager** l’accès aux combles, au garage et au dessous du lit.',
        '**Isoler** le lainage atteint dans un sac, étiquette visible.',
      ],
      eviter: [
        '**S’arrêter** à la première trouvaille en pensant avoir gagné.',
        '**Transvaser** un paquet suspect dans un bocal propre.',
        '**Battre** un tapis sur le balcon ou dans la cage d’escalier.',
        '**Vaporiser** un produit sur l’oreiller, la couette ou les jouets.',
        '**Remettre** à plus tard : la partie avance même sans vous.',
      ],
      note: 'Vous avez tiré une larve velue plutôt qu’un fil de soie ? Changez de jeu avec notre page sur [les anthrènes, leur origine et leur traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Saint-Brice-sous-Forêt, le prix du traitement suit le nombre de familles atteintes et de pièces à visiter. Une seule famille, une seule pièce, et vous restez au tarif de départ. Le reste se chiffre sur photos.',
    garantie: {
      titre: 'Garantie à Saint-Brice-sous-Forêt : un an pour prendre sa revanche sur les mites',
      paras: [
        'Si la partie reprend, nous revenons à la table. La garantie dure **un an** après le traitement : de nouvelles larves dans une denrée, un trou frais dans un lainage, et le technicien repasse si besoin. Il commence par les familles restées muettes la première fois.',
        'Une mite solitaire, peu de jours après notre visite, n’est qu’une carte tardive : son cocon était déjà là. Posez-la à côté de la date sur un papier et regardez si d’autres la rejoignent. Ce relevé très simple nous fait gagner un temps précieux s’il faut intervenir de nouveau.',
      ],
    },
    pros: {
      titre: 'Professionnels de Saint-Brice-sous-Forêt : chaque métier a sa famille',
      intro: 'Rue de Paris, marché couvert, zones d’activités : la source probable change avec l’enseigne. Le devis est établi après visite ou photos, et nous travaillons quand le rideau est baissé.',
      items: [
        { t: 'Boulangers, restaurateurs, traiteurs : Farine et Douceur', x: 'Réserve, tiroirs à garnitures, dessus de four : nous inspectons, isolons et traitons les fentes. Le règlement (CE) n° 852/2004 demande de protéger les denrées contre les nuisibles.' },
        { t: 'Animaleries et jardineries : Graine et Gamelle', x: 'De gros volumes, des sacs percés, des ventes au détail. Le tri par lot limite les pertes et le rayonnage est traité vide.' },
        { t: 'Prêt-à-porter, retouche, dépôt-vente : Laine', x: 'Une réception mise de côté quelques jours, sous housse, protège le portant. Nous soignons la réserve et les cabines.' },
        { t: 'Salles, hôtels et bureaux : Tapis et Plume', x: 'Moquettes de laine, rideaux, coussins, couettes : inspection, vapeur sèche, attestation. Voir aussi notre page dédiée aux [entreprises et collectivités](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Garder la main après l’élimination des mites : cinq réflexes saint-briciens',
      items: [
        { t: 'Une famille, une boîte', x: 'Farines ensemble, graines ensemble, douceurs ensemble, chacune derrière un couvercle à joint. Un incident reste dans sa boîte.' },
        { t: 'Un tour de table à chaque saison', x: 'Quatre fois par an, on ouvre une carte de chaque famille. Celle que l’on n’a pas vue depuis un an est examinée en premier.' },
        { t: 'Le linge joue propre', x: 'Lavage, séchage complet, housse. Le vêtement porté une soirée compte comme un vêtement sale.' },
        { t: 'Les invités attendent dehors', x: 'Fauteuil chiné, tapis prêté, sac de vêtements reçus : on regarde, on nettoie, puis l’on fait entrer.' },
        { t: 'Rien ne reste sous les meubles', x: 'L’aspirateur passe au bord et au dos des tapis, sous le piano, derrière la commode. Une larve dérangée n’a pas le temps de devenir papillon.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Saint-Brice-sous-Forêt (95350) : un coup de fil et la partie s’accélère',
      paras: [
        'Un marché à approvisionner, un costume de scène troué, des larves dans le lait en poudre d’un nourrisson : pour une **urgence**, nous sautons un tour. Le soir, le week-end et les jours fériés sont ouverts, au prix de la semaine.',
        'Demandez l’**exterminateur de mites** au **07 68 07 72 19**, ou jouez votre première carte sur WhatsApp avec une photo. Il vous indique quoi isoler, fixe le prix du traitement et convient d’un horaire à Saint-Brice-sous-Forêt.',
      ],
    },
    mairieNote: 'À Saint-Brice-sous-Forêt, la **mairie** n’est pas l’interlocuteur pour des mites trouvées dans un logement privé : adressez-vous au **propriétaire** des murs ou au **syndic**, selon l’endroit de la source. Elle peut être alertée si un local à l’abandon attire des insectes et que personne n’y remédie.',
  },
}

export default fiche
