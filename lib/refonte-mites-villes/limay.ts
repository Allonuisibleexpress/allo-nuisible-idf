// Mites à Limay (25/12/2026). Angle : la literie. Dans une ville qui a une usine de matelas, on part de la chambre : couette de plumes, couverture de laine, lit d’appoint, descente de lit, puis la cuisine et ses « couchettes » de soie.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/limay.txt et Insee (RP 2023) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78335', 'Limay')
const INSEE = { label: 'Insee, comparateur de territoires, Limay (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-78335' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un édredon de plumes au fond d’un coffre, une couverture de laine pliée pour les invités, un lit d’appoint que personne n’ouvre : voilà de quoi loger une famille de mites sans que vous le sachiez. À Limay, nous commençons par la chambre, nous passons ensuite à la cuisine et à ses paquets, puis nous traitons l’endroit précis où les larves ont fait leur lit.',
  societe: {
    titre: 'Société de désinsectisation à Limay (78520) : qui dort dans votre couverture ?',
    paras: [
      'La zone industrielle de Limay a son **usine de matelas** (Wikipédia). Le clin d’œil est facile, mais il mène au bon endroit : la chambre à coucher réunit ce que la **mite des vêtements** mange le mieux, laine des couvertures, plumes des couettes, soie d’un couvre-lit, descente de lit épaisse. Notre **société de désinsectisation** y regarde donc de près, sans jamais pulvériser quoi que ce soit sur un drap ou un oreiller.',
      'La **mite alimentaire**, elle, ignore la chambre. Elle grandit dans la farine, les noix, le cacao, les croquettes, et ne quitte son paquet que pour s’installer au calme dans un angle. Deux insectes, deux adresses, deux façons de faire : la ville compte **7 146 logements**, avec à peine plus d’appartements que de maisons, et dans chacun la première question reste de savoir quelle porte ouvrir.',
      'Nos techniciens **Certibiocide** partent de Saint-Maurice, tous les jours de la semaine, soirées comprises. Vous vous réveillez avec des boutons ? Ce n’est pas une mite, aucune des deux espèces ne pique : regardez plutôt notre page [punaises de lit à Limay](/punaises-de-lit/limay). Des sacs percés avec des crottes noires en grain de riz orientent vers la [dératisation à Limay](/deratisation/limay).',
    ],
  },
  chiffres: [
    { valeur: '17 885', texte: 'habitants à Limay, répartis sur 11,46 km² entre la Seine et le plateau du Vexin : la source est donc à chercher d’abord chez soi, chambre après chambre.', source: GEO },
    { valeur: '31,4 %', texte: 'des résidences principales de Limay ont cinq pièces ou plus en 2023 : une chambre d’amis y trouve sa place, et ses couvertures aussi.', source: INSEE },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements : une seule ponte dans un édredon peut occuper tout un hiver.', source: UKY_609 },
    { valeur: '50 jours', texte: 'environ pour un cycle typique de mite alimentaire, du grain au papillon, avec des écarts allant de 30 à 300 jours.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Limay : du bourg au plateau, les cachettes changent de lit',
    intro: 'Limay s’étage en amphithéâtre face à la Seine : une plaine au bord du fleuve, une pente, puis un plateau. Les logements ne se ressemblent pas d’un gradin à l’autre, et l’endroit où dorment les larves non plus.',
    zones: [
      {
        nom: 'Le bourg ancien, entre l’église et le fleuve',
        texte: 'C’est le **noyau ancien** de la commune, avec ses maisons de pierre. Quand une chambre y garde une armoire héritée, un coffre à couvertures ou un parquet aux lames disjointes, les larves de la **mite des vêtements** disposent d’ombre et de laine au même endroit. Nous retirons les tiroirs du bas, nous passons l’embout fin entre les lames, et nous demandons à voir la literie d’hiver, celle que l’on ne sort plus.',
        photo: photoVille('limay', 'maison.jpg', 'Une maison de pierre à volets bleus dans le bourg de Limay', 'Une **maison de pierre à Limay** : derrière des volets fermés, une couverture de laine jamais dépliée peut nourrir des larves de mites.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Limay_(78)_Maison_844.jpg'),
      },
      {
        nom: 'Le vieux pont et ses abords',
        texte: 'Des arches rompues, une ancienne maison de passeur, la berge : le **vieux pont** a inspiré des peintres. Dans les logements proches de l’eau, si vous avez une cave ou un cellier, pensez à ce qui y attend : sac de graines pour oiseaux, noix de l’automne, vieux tapis roulé. L’un convient à la mite des placards, l’autre à celle des lainages. Nous ouvrons le premier, nous déroulons le second, et nous traitons les fentes de la pièce plutôt que les objets.',
        photo: photoVille('limay', 'vieux-pont.jpg', 'Les arches conservées du vieux pont de Limay au bord de la Seine', 'Le **vieux pont de Limay** : dans un cellier voisin, un tapis roulé et un sac de graines attirent chacun leur mite.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vieux_pont_de_Limay01.jpg'),
      },
      {
        nom: 'La gare et les immeubles collectifs',
        texte: 'La **ligne J** s’arrête au sud de la commune, et des immeubles collectifs se mêlent aux lotissements autour du centre. En appartement, le lit sert parfois de rangement : caisses de pulls dessous, valise de couvertures, sac de plumes. Poussière, obscurité, chaleur du chauffage : la recette est complète. Dans la cuisine, à quelques pas, un paquet de semoule entamé joue le même rôle pour l’autre espèce. Un seul **traitement** peut couvrir les deux pièces, au cours du même passage.',
        photo: photoVille('limay', 'gare.jpg', 'Les quais de la gare de Limay sur la ligne J', 'La **gare de Limay** : dans un appartement, une caisse de pulls glissée sous le lit reste dans le noir pendant des mois.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Limay_-_Gare01.jpg'),
      },
      {
        nom: 'Les rives, l’île et les maisons qui les regardent',
        texte: 'Une bonne partie de l’**île de Limay** appartient à la commune, et les maisons de la rive ont vue sur elle. Si des oiseaux ont niché sous votre toit, le **nid abandonné** mérite un coup d’œil : ses plumes font un matelas idéal pour les larves de mites, qui descendent ensuite vers les penderies de l’étage. Un nid occupé, en revanche, se laisse tranquille. Nous contrôlons les combles quand la trappe est accessible, puis le traitement s’étend à la chambre située juste dessous.',
        photo: photoVille('limay', 'vieux-pont2.jpg', 'La Seine et les arches du vieux pont vues depuis Limay', 'La **Seine à Limay** : sous un toit de la rive, les plumes d’un nid vide peuvent abriter des mites des vêtements.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Limay_(78)_Vieux_Pont_843.jpg'),
      },
      {
        nom: 'La plaine des Bouleaux et les lotissements du plateau',
        texte: 'Les constructions récentes ont gagné le **plateau**, le long de la route du Vexin. Une maison y offre un garage, un dressing, une chambre qui attend les invités. Ces pièces ont un point commun : on y passe, on n’y vit pas. Un clic-clac garni d’un plaid de laine, une caisse de croquettes près de la chaudière, et chaque mite a son gîte. Nous demandons la liste des lits de la maison, y compris ceux du chien et du chat.',
      },
    ],
  },
  especes: {
    titre: 'Mites à Limay : quatre portraits, de la cuisine à la chambre',
    intro: 'Inutile d’attraper l’insecte : une photo nette suffit. Notez surtout la pièce, puis comparez avec ces quatre images. La couleur de l’aile fait le reste.',
    items: [
      {
        nom: 'La mite alimentaire, dormeuse de plafond',
        texte: 'Posée, la **pyrale des fruits secs** replie ses ailes le long du corps : la moitié avant est **gris clair**, la moitié arrière **cuivrée**. Elle se repose sur un mur de cuisine, la porte d’un placard, le haut d’un rideau. Ne la croyez pas affamée : ce sont ses descendants qui mangeront, après l’éclosion de **100 à 300 œufs** en deux à quatorze jours.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** au repos : deux teintes sur l’aile, et un paquet infesté quelque part dans la cuisine.' },
      },
      {
        nom: 'L’exemplaire retrouvé dans un bocal vide',
        texte: 'Un papillon mort garde assez de couleur pour être reconnu, même sans ses écailles les plus fragiles. Regardez aussi ce qui l’entoure : voile de soie au ras du couvercle, grains agglutinés, chenille **claire à rosée** qui n’excède pas 14 mm. Un seul de ces indices désigne le récipient, ou son voisin immédiat.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : gardez-la dans un papier plié, elle aide à nommer l’espèce.' },
      },
      {
        nom: 'La mite des vêtements, celle de la chambre',
        texte: 'Un reflet de paille dorée, **moins d’un centimètre**, une fuite rapide dès que la lampe s’allume : voilà la **Tineola**. L’adulte n’a pas d’appétit. Ses larves, blanc crème, travaillent dans les plis d’une couverture, sous un tapis, au fond d’un coffre. Si le papillon tourne autour de votre lampe de chevet, il s’agit plutôt d’un autre insecte.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dorée, discrète, elle préfère le dessous du lit à la lampe de chevet.' },
      },
      {
        nom: 'Une couverture mangée, vue de près',
        texte: 'La fibre manque par plaques, le tissu devient transparent, puis s’ouvre. Des **crottes rondes** de la teinte de la laine et des **fourreaux de soie** restent accrochés. Sur une couette, cherchez le long des coutures, là où une plume dépasse. Si vous ne voyez pas de soie mais des peaux velues, c’est la signature d’un autre mangeur de laine, l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé** : sur une couverture, ces plages claires se voient en la tenant devant une fenêtre.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une literie oubliée entretient les mites dans une maison limayenne',
    paras: [
      'Un couchage qui sert chaque nuit n’intéresse guère les mites : on le secoue, on le lave, on le déplace. L’université du Kentucky note la même chose pour les habits, **rarement attaqués quand ils sont portés régulièrement**. Le problème commence avec la couverture de rechange, le duvet de camping, l’édredon trop chaud. Rangés sans lavage, ils gardent des traces de sueur, et la sueur attire les femelles vers la laine.',
      'À Limay, **un ménage sur deux** habite son logement depuis dix ans ou plus (Insee, 2023). Dix ans, c’est le temps qu’il faut pour qu’un placard à linge se remplisse par le devant et s’oublie par le fond. Aucune faute là-dedans, seulement une géographie : ce qui est derrière ne voit plus ni la main, ni l’air, ni la lumière. Lors d’un traitement, nous vidons ce fond avant toute autre chose.',
      'La cuisine a aussi ses endroits où l’on dort. Une fois repue, la larve de la mite alimentaire **abandonne le paquet** et grimpe se tisser une couchette de soie, dans l’angle du plafond, une charnière, un trou d’étagère. De là sortira le papillon, à condition qu’il fasse environ **20 °C** : autrement dit, toute l’année dans une pièce chauffée. Un placard nettoyé et des papillons huit jours plus tard, ce n’est pas une nouvelle invasion, ce sont les derniers dormeurs qui se réveillent.',
      'Enfin, les objets voyagent. Un matelas d’occasion, un canapé convertible donné par un proche, un sac de linge rapporté d’une maison de famille : chacun peut contenir des œufs. Avant de les monter dans une chambre, ouvrez les housses, regardez les coutures, passez l’aspirateur sur la garniture. Une laine déjà atteinte reste à l’écart, dans un sac fermé, jusqu’à ce que vous nous ayez envoyé une photo.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Limay (78520) : le déroulé, de la lampe de chevet au placard',
    etapes: [
      { t: 'Vous racontez, nous nommons', x: 'Où l’avez-vous vue, à quelle heure, près de quoi ? Avec une image envoyée sur WhatsApp, cela suffit pour distinguer l’espèce et vous donner un prix : **dès 120 € TTC** pour une cuisine ou une penderie. Une maison entière ou un local de travail passe par un devis ([détail des prix](/tarifs/mites)).' },
      { t: 'Nous défaisons les lits', x: 'Sommier, tiroirs, coffre, dessous de tapis, puis étagères, charnières et réserves de cuisine. Chaque textile et chaque denrée reçoit une destination : garder, laver, mettre au froid, sortir. Tant que le foyer reste inconnu, le traitement ne commence pas.' },
      { t: 'Nous traitons la pièce, pas les draps', x: 'L’**aspiration** enlève cocons et larves dans les fentes. La **vapeur sèche** passe sur le sommier, les plinthes, les étagères et les tapis capables de la supporter. Un **insecticide ciblé** complète si l’infestation le demande, dans les interstices uniquement. Oreillers, couettes, habits et aliments n’en reçoivent jamais.' },
      { t: 'Nous refaisons le point avec vous', x: 'Quelques **pièges à phéromones** surveillent la suite et l’on vous explique comment les lire. Vous gardez une attestation, une liste de consignes pour le linge et une **garantie d’un an**. Si des larves réapparaissent, nous reprenons la recherche.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Limay (78520) : cinq scènes imaginées pour vous repérer',
    cas: [
      { t: 'L’édredon de la chambre d’amis', x: 'Imaginons des invités qui arrivent le soir, et un édredon qui perd ses plumes par une dizaine de petits trous. Il rejoint un sac étanche, le coffre est vidé, aspiré, passé à la vapeur. L’édredon ira au froid pendant deux semaines au moins, si son état le justifie. Les autres couvertures sont examinées une par une.' },
      { t: 'Le lit du chat, garni d’un vieux pull', x: 'Situation type : un pull en laine recyclé en coussin, des poils, un coin tranquille près d’un radiateur. Les larves y trouvent le couvert et la chaleur. Le pull part à la lessive chaude ou à la poubelle, le panier est vidé, le sol et la plinthe derrière sont traités après avoir éloigné l’animal.' },
      { t: 'La cuisine propre et les dormeurs du plafond', x: 'Tout est en bocaux depuis trois semaines, pourtant un papillon apparaît chaque soir. Dans ce scénario, les cocons sont en hauteur, dans la gorge du plafond et derrière une corniche de meuble. L’aspirateur les décroche, la vapeur termine, et un contrôle des croquettes écarte une seconde source.' },
      { t: 'Le canapé convertible reçu d’un proche', x: 'Un beau meuble, un plaid assorti, puis de petites chenilles blanches sur la housse. Si la garniture contient de la laine ou de la plume, nous l’ouvrons autant que possible pour juger. Un meuble trop atteint peut coûter plus cher à sauver qu’à remplacer, et nous vous le disons.' },
      { t: 'Une réserve de produits secs près du port', x: 'Supposons un local d’activité où des cartons de denrées attendent leur départ. Quelques papillons cuivrés suffisent pour bloquer un lot. Le technicien délimite la zone, écarte avec vous les cartons suspects, traite le sol et les racks vides, puis installe des pièges numérotés pour suivre la baisse.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location à Limay : à qui revient la facture du traitement ?',
    paras: [
      'Les locataires représentent **51,5 %** des ménages de Limay (Insee, 2023), dont près d’un tiers des ménages en HLM : la question revient donc vite. Des mites nées dans une couverture ou un paquet qui vous appartient restent en principe **à votre charge**, que le bailleur soit public ou privé.',
      'Il en va autrement lorsque les insectes précèdent votre arrivée. L’article 6 de la loi du 6 juillet 1989 demande au bailleur un logement exempt d’espèces nuisibles et parasites, et cette exigence figure aussi dans la définition du logement décent. Moquette percée le jour de l’état des lieux, cocons dans les placards fournis : faites noter le constat, joignez des photos, envoyez un courrier.',
      'Quand la source se trouve dans un grenier commun ou un local partagé, le **syndic** ou le gestionnaire doit être saisi. Le traitement des parties communes peut ensuite figurer dans les charges récupérables. Notre attestation indique l’espèce et les pièces concernées, ce qui évite de discuter dans le vide ([propriétaire, locataire, copropriété : le partage des frais](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Les mites peuvent-elles s’installer dans mon matelas à Limay ?', a: 'Dans un matelas de mousse ou de ressorts sans laine, elles n’ont rien à manger. Avec une garniture de **laine** ou de **plumes**, c’est possible, surtout s’il ne sert plus. Vérifiez les coutures et le dessous. Pour un couchage utilisé chaque nuit, le risque se situe plutôt autour : tapis, coffre, caisse sous le lit.' },
    { q: 'Quel est le prix d’un traitement contre les mites à Limay ?', a: 'Une pièce, cuisine ou penderie, est traitée **dès 120 € TTC**. Pour plusieurs chambres, une maison du plateau ou un local professionnel, un devis gratuit précise le coût du traitement. La page [tarifs mites](/tarifs/mites) explique ce qui entre dans le calcul.' },
    { q: 'Ma couette en plumes est trouée : puis-je la garder ?', a: 'Oui, si l’enveloppe tient encore et si les larves sont tuées. Mettez-la dans un sac étanche et montrez-nous les trous. Selon l’étiquette, elle ira au lavage à chaud, au sèche-linge ou au froid. Une couette vidée de ses plumes par endroits se remplace.' },
    { q: 'Ma maison de pierre du bourg a un parquet ancien : que risquent mes tapis ?', a: 'Les larves aiment le bord et l’envers d’un tapis de laine, surtout sous un meuble. Entre les lames, la poussière mêlée de poils complète leur menu. Retournez vos tapis à chaque saison et aspirez les joints du parquet. Le **traitement** vise ces interstices quand des larves y sont vues.' },
    { q: 'Je stocke des céréales pour mes poules sur le plateau : est-ce un problème pour ma cuisine ?', a: 'Cela peut le devenir, car le grain nourrit la mite alimentaire et le papillon vole. Un bidon à joint, loin de la porte de la maison, réduit nettement la menace. Si des fils de soie collent les grains, isolez le sac et appelez-nous avant d’en ouvrir un autre.' },
    { q: 'Un camping-car ou un duvet stocké l’hiver peut-il attirer des mites ?', a: 'Le duvet garni de plumes, oui, ainsi que les plaids de laine et les coussins fourrés. Ajoutez un paquet de biscuits oublié et les deux espèces y trouvent leur compte. Videz les provisions, lavez les textiles, rangez-les dans des housses qui ferment vraiment.' },
    { q: 'J’habite un immeuble près de la gare de Limay : dois-je prévenir mes voisins ?', a: 'S’il s’agit de mites alimentaires et que votre cuisine a déjà été vidée et contrôlée, un mot sur le palier est utile : le papillon passe par une porte ou une gaine. Pour des mites des vêtements, vérifiez d’abord votre cave et vos propres caisses, la source y est plus probable.' },
    { q: 'Le port de Limay reçoit des céréales : est-ce la cause de mes mites ?', a: 'Rien ne permet de l’affirmer. Dans un logement, l’insecte arrive en général caché dans un paquet acheté, un sac de croquettes ou un objet donné. Cherchez d’abord dans vos placards, puis dans le garage. C’est plus près, et c’est là que l’on peut agir.' },
    { q: 'Les draps en coton sont-ils menacés ?', a: 'Pas en tant que tels : les larves de la mite des vêtements se nourrissent de fibres animales. Un drap propre ne les tente pas. Un mélange avec de la laine, une bordure de soie ou une tache de transpiration change la donne, d’où l’intérêt de laver avant de plier.' },
    { q: 'Puis-je dormir dans la chambre après le passage du technicien ?', a: 'Oui, une fois respecté le délai qu’il vous indique si un insecticide a été appliqué dans les fentes. Après un traitement par aspiration et vapeur sèche, il faut surtout laisser sécher. La literie elle-même ne reçoit aucun produit.' },
    { q: 'Comment laver une couverture de laine où j’ai vu des larves ?', a: 'Lisez l’étiquette. Si le lavage à chaud est permis, il convient, comme le sèche-linge. Sinon, confiez-la au nettoyage à sec. Transportez-la dans un sac noué, et profitez de son absence pour vider et aspirer l’endroit où elle était rangée.' },
    { q: 'Le congélateur fonctionne-t-il pour un oreiller en plumes ?', a: 'Oui, s’il y tient. English Heritage conseille au moins **deux semaines** entre **−18 et −20 °C** pour des textiles, dans un emballage étanche. Laissez l’oreiller se réchauffer dans son sac avant de l’en sortir.' },
    { q: 'Combien de temps met une mite alimentaire pour envahir un placard ?', a: 'Le cycle le plus court connu est d’environ **25 jours**, selon l’université du Kentucky. Il s’étire jusqu’à plusieurs mois dans une pièce fraîche. Voir voler une dizaine de papillons signifie donc que l’affaire a commencé plusieurs semaines plus tôt.' },
    { q: 'Quels aliments faut-il vérifier en premier ?', a: 'Commencez par ce qui est ouvert et peu utilisé : farine complète, semoule, noix, amandes, chocolat, lait en poudre, tisanes, épices. Passez ensuite aux croquettes et aux graines pour oiseaux. Notre article sur [les mites de cuisine](/blog/mites-alimentaires-cuisine) donne d’autres pistes.' },
    { q: 'Une bombe insecticide dans la chambre réglerait-elle le problème ?', a: 'Non. Elle atteint les papillons visibles, pas les larves abritées dans leurs fourreaux ni les œufs déposés dans un pli. De plus, une literie ne doit pas être pulvérisée. Trouver le textile nourricier, puis traiter les fentes, voilà un traitement que l’aérosol ne remplace pas.' },
    { q: 'Que faire de boules antimites anciennes trouvées dans un coffre à couvertures ?', a: 'Ne les réutilisez pas. Le paradichlorobenzène qu’elles pouvaient contenir n’est plus autorisé comme biocide dans l’Union européenne depuis **2008**. Aérez le coffre, lavez le linge qui s’y trouvait et demandez à la déchèterie comment vous en défaire.' },
    { q: 'Les mites donnent-elles des allergies ?', a: 'Des réactions allergiques sont possibles avec la mite des vêtements. Aucune des deux espèces n’est connue pour transmettre une maladie. Si une personne du foyer tousse ou se gratte sans raison claire, l’avis d’un médecin passe avant celui d’un technicien.' },
    { q: 'Comment préparer la chambre avant votre venue ?', a: 'Laissez les textiles suspects dans des sacs fermés, dégagez un passage autour du lit et de l’armoire, évitez de tout déménager dans le salon. Pour la cuisine, ne jetez pas le premier paquet infesté avant de l’avoir photographié : il raconte d’où vient le problème.' },
    { q: 'Venez-vous aussi traiter les mites sur l’autre rive, en face de Limay ?', a: 'Oui, les deux communes limitrophes ont leur page : [mites à Mantes-la-Jolie](/mites/mantes-la-jolie) et [mites à Mantes-la-Ville](/mites/mantes-la-ville). Pour le reste de la région, tout est expliqué sur la page du [service mites](/services/mites).' },
    { q: 'Comment obtenir un devis contre les mites sans attendre une visite ?', a: 'Écrivez-nous sur WhatsApp ou appelez le **07 68 07 72 19** avec deux images : l’insecte ou le dégât, puis la pièce. Dites si le logement est une maison ou un appartement, et combien de chambres sont concernées. Le devis est gratuit et l’**exterminateur** vous indique quoi mettre à l’abri.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Limay', 'relief, bourg ancien, plaine des Bouleaux, gare, port, usine de matelas, vieux pont'),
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
      titre: 'Se débarrasser des mites à Limay (78520) : sept points à garder sur la table de nuit',
      points: [
        '**La chambre d’abord** si vos lainages sont percés, **la cuisine d’abord** si le papillon a l’aile cuivrée.',
        '**Le linge de réserve** est plus exposé que celui de tous les jours.',
        '**Aucun insecticide** sur un drap, un oreiller, un habit ou un aliment.',
        '**À partir de 120 € TTC** la pièce, devis gratuit au-delà ([voir les tarifs](/tarifs/mites)).',
        '**Les derniers papillons** sortent de cocons déjà formés : on surveille avant de s’alarmer.',
        '**Le froid** pour la plume et la laine fine, la vapeur pour le sommier et les plinthes.',
        '**Urgence** possible le soir, le samedi et le dimanche, au même prix, avec une garantie d’un an.',
      ],
    },
    barometre: 'Chaque nombre cité ici vient d’une université, de l’Insee ou d’une encyclopédie, et son origine figure en bas de page. Deux lectures prolongent celle-ci : [distinguer les deux mites en sept différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et [soigner et protéger ses lainages](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Ce que vous avez trouvé dans le lit ne ressemble à aucune de ces images ? Passez par l’outil [identifier un nuisible](/identifier-nuisible) : quelques photos comparées, et vous saurez s’il s’agit d’une mite, d’une punaise ou d’un petit coléoptère.',
    methodes: {
      titre: 'Traitement et élimination des mites : à chaque élément de la chambre ou de la cuisine sa méthode',
      intro: 'Un sommier en bois, une couette, un tapis et une étagère de cuisine ne supportent pas le même traitement. Voici comment nous répartissons les outils.',
      items: [
        { t: 'Pour le coffre et le sommier : l’aspirateur', x: 'Brosse douce sur les tissus, embout étroit dans les assemblages. Œufs, larves et fourreaux partent dans un sac que l’on ferme et que l’on sort. Ce geste précède tous les autres.' },
        { t: 'Pour les tapis et les plinthes : la vapeur sèche', x: 'La chaleur agit sans produit, dans la fibre comme dans les joints. Nous faisons un essai de couleur dans un coin et nous évitons la soie, qui la supporte mal.' },
        { t: 'Pour la plume et la laine fine : le froid', x: 'Un emballage étanche, une température d’au moins −18 °C, deux semaines minimum. C’est lent, sans produit, et la fibre garde sa tenue.' },
        { t: 'Pour les fentes : l’insecticide ciblé', x: 'Le technicien Certibiocide l’applique en filet, derrière une plinthe ou dans un trou d’étagère, lorsque des larves se sont dispersées. Vous connaissez le délai à respecter avant de revenir.' },
        { t: 'Pour vérifier : la plaquette à phéromones', x: 'Elle capture des mâles d’une seule espèce. Une plaquette vide ne prouve pas tout, une plaquette qui se remplit dit qu’il faut chercher encore.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous ouvrir votre chambre et vos placards à Limay',
      items: [
        { t: 'Une literie respectée', x: 'Rien n’est aspergé, rien n’est jeté sans votre accord. Chaque couverture est regardée avant d’être condamnée.' },
        { t: 'Deux espèces, une équipe', x: 'Le même technicien sait lire un paquet de semoule et l’ourlet d’un plaid. Vous n’avez pas à choisir votre spécialiste.' },
        { t: 'Un montant annoncé tôt', x: 'Dès 120 € TTC la pièce, sans supplément pour un soir ou un dimanche.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage des insecticides professionnels : dose, emplacement, consignes de retour.' },
        { t: 'Une arrivée sans enseigne', x: 'Sur simple demande, le véhicule est banalisé. Vos voisins n’ont pas à connaître le contenu de votre armoire.' },
        { t: 'Un an de recul', x: 'La garantie couvre toute une année, donc un hiver complet de couvertures ressorties.' },
      ],
    },
    attente: {
      titre: 'Ce soir, avant notre passage à Limay : cinq gestes à faire, cinq à éviter',
      faire: [
        'Glisser la **couverture trouée** dans un sac bien noué, sans la secouer.',
        'Passer l’aspirateur **sous le lit** et le long de la tête de lit.',
        'Regarder à la lampe le fond du **placard à farine**.',
        'Prendre en photo la **larve** à côté d’une pièce de monnaie.',
        'Laver à chaud ce que l’étiquette autorise, en commençant par les **plaids**.',
      ],
      eviter: [
        'Vaporiser un produit sur l’**oreiller** ou le matelas.',
        'Étaler le linge suspect sur les **autres lits** de la maison.',
        'Entasser la literie atteinte dans le **garage** pour gagner du temps.',
        'Remplir le placard de **provisions neuves** avant le contrôle.',
        'Arracher un **nid occupé** sous le toit.',
      ],
      note: 'Vous trouvez de petites larves poilues dans les plis, mais aucun fil de soie ? Lisez d’abord [comment reconnaître et traiter l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Une cuisine de la gare, une chambre du bourg, une maison entière du plateau : ce n’est pas le même travail. Voici les repères de prix à Limay, le chiffre exact suivant vos photos.',
    garantie: {
      titre: 'Garantie d’un an contre les mites à Limay : ce qu’elle change quand vous ressortez les couvertures',
      paras: [
        'Le cycle de la mite des vêtements peut durer d’un mois à deux ans. Une larve bien cachée en juin peut donc se manifester à la Toussaint, quand la couette d’hiver revient sur le lit. C’est la raison d’être d’une garantie longue : pendant **un an**, un doute vous vaut un appel, une photo, puis un nouveau passage si besoin.',
        'Pour la cuisine, l’attente est plus brève. Quelques papillons peuvent éclore après le traitement, puis leur nombre décroît. S’il remonte, ne remettez pas tout le contenu des placards à la poubelle : appelez-nous, nous reviendrons sur les endroits que la première recherche n’avait pas désignés.',
      ],
    },
    pros: {
      titre: 'Entreprises et établissements de Limay : literie, denrées, textiles sous surveillance',
      intro: 'Entre le port fluvial, plus de cent hectares de zones d’activités et les commerces du bourg, les mites trouvent des volumes plus grands que chez un particulier. Nous proposons un devis sur visite ou sur photos ([offre aux professionnels](/professionnels)).',
      items: [
        { t: 'Entrepôts et logistique', x: 'Contrôle des palettes de denrées sèches, nettoyage des racks, suivi par pièges. La zone touchée est isolée pour que le reste de l’activité continue.' },
        { t: 'Résidences et lieux d’hébergement', x: 'Couvertures de réserve, tapis, lingerie : nous inspectons les stocks de textile et traitons les pièces vides, chambre après chambre.' },
        { t: 'Restaurants, boulangeries, cantines', x: 'Farines, riz, fruits secs : le règlement européen n° 852/2004 demande une lutte organisée contre les nuisibles. Notre compte rendu se range avec vos documents d’hygiène.' },
        { t: 'Magasins de meubles et dépôts-ventes', x: 'Un fauteuil infesté peut contaminer tout un rayon. Nous examinons les arrivages rembourrés et traitons la réserve en dehors des heures de vente.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : faire son lit et son placard sans y inviter les mites',
      items: [
        { t: 'Laver la couverture avant l’été, pas après', x: 'C’est au moment de la ranger qu’elle doit être propre et sèche. Une housse étanche prend ensuite le relais.' },
        { t: 'Faire tourner la literie de réserve', x: 'Changez de temps en temps la couverture d’amis avec celle du salon. Ce qui sert se voit, ce qui se voit ne nourrit personne.' },
        { t: 'Vider le dessous du lit', x: 'Des caisses fermées par un vrai couvercle, et assez d’espace pour l’aspirateur. Les sacs ouverts sont à bannir.' },
        { t: 'Mettre les provisions en verre', x: 'Dès l’achat, farine, semoule et noix passent dans un récipient à joint. Si l’un d’eux était infesté, il reste le seul.' },
        { t: 'Inspecter ce qui entre dans la chambre', x: 'Tapis chiné, fauteuil donné, valise de famille : un examen des coutures à la lumière du jour avant de franchir le couloir.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Limay (78520) : quand la nuit ne peut pas attendre',
      paras: [
        'Des chenilles qui tombent du plafond au-dessus du plan de travail, un tapis de famille qui se défait, des invités qui arrivent dans une chambre infestée : dans une **urgence** de ce genre, appelez-nous sept jours sur sept. Le tarif du soir est celui de la journée.',
        'Au **07 68 07 72 19**, ou par WhatsApp avec une photo, vous savez quoi emballer et quelle pièce laisser fermée. Le technicien prépare ensuite le bon matériel, vapeur ou embouts fins, avant de prendre la route de Limay.',
      ],
    },
    mairieNote: 'La **mairie** de Limay ne traite pas les mites d’une chambre ou d’une cuisine privée. Adressez-vous à votre **bailleur** si l’insecte était là avant vous, ou au **syndic** pour un grenier commun. Le service d’hygiène peut être alerté lorsqu’un logement très dégradé menace la santé de ses occupants.',
  },
}

export default fiche
