// Mites au Plessis-Trévise (25/12/2026). Angle : l’âge. Dans la plus jeune commune du Val-de-Marne, quel âge ont le paquet, le tapis, la maison, l’infestation ? La réponse oriente la recherche et le traitement.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/le-plessis-trevise.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94059', 'Le Plessis-Trévise')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Quel âge a ce paquet de semoule ? Et le tapis du salon ? Et l’infestation elle-même ? Au Plessis-Trévise, plus jeune commune du Val-de-Marne, nous datons les choses avant de sortir le matériel : une cuisine envahie depuis quinze jours et une penderie grignotée depuis deux ans n’appellent pas le même traitement contre les mites.',
  societe: {
    titre: 'Société de désinsectisation au Plessis-Trévise (94420) : d’abord, donner un âge aux mites',
    paras: [
      'Le Plessis-Trévise n’existe comme commune que depuis **1899**. C’est peu pour une ville, c’est immense pour un insecte : la **mite alimentaire** peut enchaîner les générations en quelques semaines, la **mite des vêtements** prend parfois deux ans pour une seule. Quand un habitant nous appelle, notre **société de désinsectisation** pose donc une question inattendue : depuis quand ? La réponse dit où chercher, et jusqu’où.',
      'L’université du Kentucky donne un repère simple pour la cuisine : plus on voit d’insectes, plus l’infestation est **ancienne**. Deux papillons en une semaine parlent d’un sachet récent. Une nuée au-dessus des placards raconte un oubli qui dure. Avec **21 112 habitants** sur **4,32 km²** (Insee), des résidences au centre et des pavillons autour, la ville réunit des logements d’époques très différentes, et chacun a ses vieux recoins.',
      'Nos techniciens titulaires du **Certibiocide** partent de **Saint-Maurice**, tous les jours de la semaine, le soir et le dimanche compris. Ils savent aussi reconnaître les imposteurs. Une larve poilue dans un lainage, sans un fil de soie autour, oriente vers l’[anthrène au Plessis-Trévise](/anthrenes/le-plessis-trevise). Un insecte brun et plat qui détale sous l’évier renvoie plutôt à notre page [cafards au Plessis-Trévise](/cafards/le-plessis-trevise).',
    ],
  },
  chiffres: [
    { valeur: '1899', texte: 'année de naissance de la commune, la plus jeune du Val-de-Marne ; ses maisons, elles, ont commencé à sortir de terre dès le lotissement de 1857.', source: wiki('Le Plessis-Trévise', 'création de la commune, lotissement de 1857, logement') },
    { valeur: '67,7 %', texte: 'des logements plesséens étaient des appartements en 2018, et 32 % des maisons : deux façons de stocker, deux façons d’oublier.', source: wiki('Le Plessis-Trévise', 'création de la commune, lotissement de 1857, logement') },
    { valeur: '50 jours', texte: 'environ, la durée typique d’un cycle de mite alimentaire, avec des écarts de 30 à 300 jours selon les conditions.', source: WIKI_EN_PLODIA },
    { valeur: '2 ans', texte: 'c’est l’âge que peut atteindre une génération de mites des vêtements avant de donner des papillons, quand le minimum est d’un mois.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites au Plessis-Trévise : cinq secteurs, cinq époques de logement',
    intro: 'Entre une maison du premier lotissement et une résidence du centre, il y a plus d’un siècle d’écart. Nous lisons la ville par **date de construction**, car l’âge du bâti annonce les cachettes : combles, garage, cuisine équipée, cave.',
    zones: [
      {
        nom: 'L’avenue de la Villa-Trévise et les premiers lotissements',
        texte: 'En **1857**, les héritiers de la duchesse de Trévise font morceler le domaine, et des villas s’élèvent là où il n’y avait que des arbres. Dans une demeure de cette génération, les combles et les dépendances ont pu voir passer plusieurs familles. Un **chapeau de feutre**, un manteau de fourrure ou un tapis roulé peuvent y dormir depuis plus longtemps que les propriétaires actuels n’y vivent. Nous y cherchons d’abord la **mite des vêtements**, et la date du dernier objet déplacé.',
        photo: photoVille('le-plessis-trevise', 'avenue-villa-trevise.jpg', 'Haies, murets, grilles et grand cèdre le long de l’avenue de la Villa-Trévise', 'L’**avenue de la Villa-Trévise** : dans une maison ancienne, un lainage peut attendre sous le toit depuis plusieurs occupants.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Villa_Tr%C3%A9vise_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Le centre-ville et ses résidences',
        texte: 'Le cœur de ville a été aménagé **à partir de 1984**. Si votre cuisine équipée a l’âge de l’immeuble, ses caissons, ses trous de réglage et ses plinthes ont pu prendre du jeu. Une larve de **mite alimentaire** n’a pas besoin de plus : sortie du paquet, elle se glisse dans l’interstice ou grimpe au plafond pour tisser son cocon. Un placard impeccable peut ainsi relâcher des papillons.',
        photo: photoVille('le-plessis-trevise', 'centre-ville.jpg', 'Le centre-ville du Plessis-Trévise et ses résidences', 'Le **centre-ville** : dans une cuisine équipée, les joints de caissons et les trous d’étagère se traitent un par un.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Le_Plessis-Tr%C3%A9vise_-_Centre_ville.jpg'),
      },
      {
        nom: 'La halle du marché et l’avenue Ardouin',
        texte: 'Autour du **marché couvert** et de l’**avenue Ardouin**, l’âge qui compte est celui du stock. Amandes, lentilles, farine de sarrasin : un achat au poids arrive sans date d’ouverture, et on l’oublie plus vite qu’un paquet imprimé. Pour un commerçant, la règle est la même, en plus grand. Nous contrôlons les lots les plus anciens, les fonds de bacs et l’arrière-boutique, à une heure où le rideau est baissé.',
        photo: photoVille('le-plessis-trevise', 'marche-couvert.jpg', 'La halle du marché couvert en bois rouge et la place pavée avec sa fontaine au Plessis-Trévise', 'Le **marché couvert** : une date écrite sur le bocal, le jour de l’achat, évite de nourrir des mites sans le savoir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_Couvert_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'La place Challoy et les quartiers de pavillons',
        texte: 'La ville a grandi par lotissements successifs, avec une poussée dans les années **1970**. Un pavillon, c’est un garage, un sous-sol ou un abri, donc de la place pour garder. Un sac de **graines pour oiseaux** ouvert l’hiver dernier, des **croquettes** achetées pour un chien disparu : ces réserves vieillissent sans témoin. Quand les papillons volent dans la cuisine et que rien n’y cloche, nous descendons voir ce qui traîne depuis le plus longtemps.',
        photo: photoVille('le-plessis-trevise', 'place-challoy.jpg', 'Pelouse fleurie, pins et pavillons de l’espace vert de la place Challoy au Plessis-Trévise', 'La **place Challoy** et ses pavillons : au garage, un sac de graines entamé de longue date peut fournir la cuisine en papillons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Espace_Vert_Place_Challoy_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
      {
        nom: 'Le Bois Saint-Martin et le côté Plessis-Saint-Antoine',
        texte: 'Au milieu du XIXe siècle, presque tout le territoire était boisé ; une partie du **Bois Saint-Martin** l’est restée. Près des arbres, un nid d’oiseau sous une tuile ou dans un conduit n’a rien d’étonnant. Récent, il est occupé et on le laisse tranquille. **Abandonné**, il devient un amas de plumes dont les larves de la mite des vêtements se nourrissent, avant de gagner les chambres. L’âge du nid décide de ce que l’on fait.',
        photo: photoVille('le-plessis-trevise', 'foret-plessis-saint-antoine.jpg', 'Une route qui entre sous de grands arbres, côté Plessis-Saint-Antoine, au Plessis-Trévise', 'Du côté du **Plessis-Saint-Antoine** : un vieux nid resté sous le toit peut nourrir des mites pendant des saisons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:For%C3%AAt_Plessis_Saint_Antoine_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Œuf, larve, papillon : reconnaître les mites du Plessis-Trévise à chaque âge de leur vie',
    intro: 'Les deux insectes passent par les mêmes âges, mais ne se montrent pas au même moment. En cuisine, c’est l’adulte qui se fait remarquer. Dans la penderie, c’est l’œuvre des jeunes. Ces quatre photos aident à situer votre cas ; une image envoyée sur WhatsApp fait le reste.',
    items: [
      {
        nom: 'L’adulte de la cuisine, en deux tons',
        texte: 'La **pyrale des fruits secs** porte des ailes **gris clair** près du corps et **cuivrées** à l’extrémité, comme trempées dans la peinture. Arrivée à cet âge, elle ne touche plus vos provisions : elle s’accouple et pond, de **100 à 300 œufs**. Sa présence signifie qu’une génération complète a déjà grandi chez vous, ou tout près. Il lui faut environ **20 °C** pour devenir papillon, ce qu’une cuisine chauffée offre en toute saison.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire adulte** : au Plessis-Trévise comme ailleurs, son vol annonce une génération déjà élevée dans un paquet.' },
      },
      {
        nom: 'L’adulte mort, un indice d’ancienneté',
        texte: 'Un seul cadavre dans la rainure d’un tiroir peut venir d’un vieil épisode réglé tout seul, une fois le paquet fini. Une dizaine, avec des **toiles** entre les biscottes et des larves **blanc sale à rosées** de 12 à 14 mm, signalent un foyer toujours actif. Avant de balayer, regardez ce qui accompagne le papillon : c’est l’entourage qui date la scène.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** : seule, elle parle du passé ; avec des toiles fraîches, elle parle du présent.' },
      },
      {
        nom: 'Le papillon doré qui ne vit pas pour manger',
        texte: 'La **mite des vêtements**, Tineola bisselliella, mesure **7 à 10 mm** et brille d’un or pâle sans dessin. Adulte, elle n’avale plus rien. Elle fuit la lumière et se faufile entre deux manteaux dès qu’on ouvre la porte. La femelle laisse **40 à 50 œufs** sur la laine, le feutre, la soie ou la plume. On la croise peu, et c’est bien le problème : une penderie peut vieillir avec ses mites sans que personne ne les voie.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : l’adulte se cache et ne mange pas, ses larves le font pour elle.' },
      },
      {
        nom: 'L’étoffe rongée, travail de plusieurs mois',
        texte: 'Un col éclairci, un revers percé, des grains de la **teinte exacte du tissu**, des fourreaux de soie collés dans une couture : l’étoffe garde la mémoire des larves. La **sueur** les attire, si bien qu’un gilet remisé sans lavage est choisi avant les autres. Le vêtement porté chaque semaine, lui, est rarement touché. Des peaux velues abandonnées, sans soie, accusent l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : l’étendue des zones rasées renseigne sur la durée de l’infestation.' },
      },
    ],
  },
  local: {
    titre: 'Récente ou ancienne : ce que l’âge change à une infestation de mites au Plessis-Trévise',
    paras: [
      '**Moins d’un mois.** Un ou deux papillons, un seul paquet suspect, aucune larve sur les murs. Dans ce cas, l’université du Kentucky rappelle l’essentiel : trouver l’aliment touché et le détruire, car écraser les adultes ne sert à rien. Les paquets voisins s’ouvrent, se regardent et passent en **bocaux fermés**. Si le calme revient, tant mieux. Si un papillon réapparaît, c’est que le compte à rebours avait commencé plus tôt que vous ne le pensiez.',
      '**Quelques mois.** Les papillons ont changé de pièce, une chenille monte le long du carrelage, des toiles garnissent un coin du plafond. Plusieurs générations se sont succédé, et les cocons ne sont plus près de la nourriture. À ce stade, le tri seul laisse derrière lui des insectes déjà cachés dans le meuble. C’est le moment où une **recherche complète** et un traitement des fentes font gagner du temps.',
      '**Plusieurs années.** C’est l’affaire de la laine. Avec un cycle qui va d’**un mois à deux ans**, la mite des vêtements peut occuper une malle sans que personne s’en doute, surtout si l’écharpe ou le tapis en question n’est jamais bougé. L’université du Kentucky cite d’ailleurs le chapeau oublié et le vieux tapis de cave parmi les sources classiques. Dans une ville où **56,8 %** des ménages étaient propriétaires en 2018 (Wikipédia), une maison gardée longtemps peut aussi garder longtemps ses secrets.',
      '**Impossible à dater.** Vous venez d’acheter, de louer ou d’hériter, et vous ignorez tout du passé des lieux. Nous partons alors des indices : poussière sur les toiles, taille des larves, nombre de pièces touchées. Le vieux n’est pas forcément pire que le neuf. Un foyer ancien mais unique, dans une malle, se règle mieux qu’un foyer jeune réparti dans dix paquets ouverts.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites au Plessis-Trévise (94420) : du premier papillon vu au dernier contrôle',
    etapes: [
      { t: 'La date et la photo', x: 'Quand avez-vous vu la première mite ? Combien depuis ? Avec ces deux réponses et un cliché, nous nommons l’insecte et nous chiffrons : **dès 120 € TTC** pour une pièce, cuisine ou penderie, et devis gratuit pour un pavillon entier ou un commerce. Le détail se trouve sur la page des [tarifs contre les mites](/tarifs/mites).' },
      { t: 'Du plus vieux au plus neuf', x: 'Sur place, le technicien commence par ce qui n’a pas bougé depuis longtemps : fond du placard du haut, sac du garage, carton des combles, dessous du buffet. Les achats de la semaine viennent en dernier. Ce sens de recherche mène plus vite au foyer que l’inspection étagère après étagère.' },
      { t: 'Une réponse à la mesure', x: 'Foyer jeune : sortie du paquet, **aspiration** soigneuse, **vapeur sèche** dans les joints. Foyer installé : on y ajoute un **insecticide ciblé** au fond des fentes, hors de portée des aliments, des vêtements et du lit. Les lainages précieux prennent le chemin du **froid**, les autres celui du lavage à chaud si l’étiquette l’accepte.' },
      { t: 'La preuve par le temps', x: 'Des **pièges à phéromones** restent en surveillance. Comme un cocon peut s’ouvrir après notre venue, c’est la courbe des captures qui compte, pas le premier papillon. L’intervention est couverte par une **garantie 1 an**, avec un nouveau passage si besoin et une attestation pour qui la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites au Plessis-Trévise (94420) : cinq cas types, du plus récent au plus ancien',
    cas: [
      { t: 'Le sachet d’amandes de la semaine', x: 'Situation type : trois papillons, un sachet rapporté du marché, des fils entre les fruits. L’histoire est courte. On jette le sachet fermé dans un autre sac, on ouvre tout ce qui le touchait, et nous vérifions si des larves ont déjà pris le chemin du plafond.' },
      { t: 'Le placard trié ce printemps, réoccupé cet été', x: 'Imaginons une famille qui a tout vidé, puis tout rangé, et qui revoit des ailes deux mois plus tard. La durée du cycle explique ce retour : les insectes du second épisode pouvaient déjà être là, en cocon, pendant le premier ménage. Nous traitons les trous, les charnières et l’arrière du meuble.' },
      { t: 'La penderie d’un hiver à l’autre', x: 'Un manteau rangé sans être nettoyé, sorti un an après avec deux trous au col. Une génération a eu le temps de grandir. Dans ce scénario, nous examinons chaque lainage voisin, les bords de la moquette et le haut de l’armoire avant de passer aux plinthes.' },
      { t: 'Le tapis de la grand-mère', x: 'Il a l’âge de la famille, il est posé sous un meuble lourd, et son bord se dégarnit. Personne ne veut le perdre. Nous l’aspirons sur ses deux faces, nous choisissons entre vapeur sèche et froid selon la fibre, et nous traitons le sol dessous. Si la trame est trop abîmée, nous le disons.' },
      { t: 'La maison rouverte après des années', x: 'Prenons un pavillon resté fermé, avec ses armoires pleines et un nid vide sous les tuiles. Les deux mites peuvent s’y trouver ensemble. L’élimination avance alors par étapes : les combles, les textiles, puis la cuisine, sans rien déplacer d’une pièce vers l’autre avant le feu vert du technicien.' },
    ],
  },
  quiPaie: {
    titre: 'Mites au Plessis-Trévise : la facture dépend de ce qui était là avant vous',
    paras: [
      'Ici, l’âge du problème devient un argument. Si les mites sont arrivées **après** votre emménagement, avec un paquet ou un lainage à vous, l’entretien courant vous revient et le traitement aussi. Propriétaire occupant, la question ne se pose même pas : c’est votre budget, et votre choix de méthode.',
      'Si elles étaient là **avant**, la loi du 6 juillet 1989 (article 6) joue en faveur du locataire : le logement doit être remis exempt d’infestation d’espèces nuisibles, et service-public.fr le répète à propos du logement décent. Encore faut-il le montrer. Un message daté des tout premiers jours, avec des photos de placards encore vides, vaut mieux qu’un long récit six mois après.',
      'Dans une résidence, un nid abandonné sous la toiture ou un local commun encombré concerne le **syndic** ou le **bailleur**, et la désinsectisation des parties communes entre dans les charges récupérables. Sur demande, notre attestation indique l’insecte, les pièces et l’ancienneté probable du foyer. Pour préparer votre courrier, lisez [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement anti-mites au Plessis-Trévise ?', a: 'Comptez **à partir de 120 € TTC** pour une pièce, que ce soit la cuisine ou une penderie. Un pavillon complet, plusieurs pièces ou un local professionnel font l’objet d’un devis gratuit, établi sur photos ([voir les tarifs mites](/tarifs/mites)).' },
    { q: 'Comment savoir depuis combien de temps j’ai des mites dans ma cuisine ?', a: 'Regardez le nombre et l’étendue. Peu d’insectes et un seul paquet abîmé : le début est récent. Des papillons dans plusieurs pièces, des toiles au plafond, des larves loin des provisions : plusieurs générations sont passées. C’est le repère que donne l’université du Kentucky.' },
    { q: 'Ma cuisine équipée date des années 1980, dans une résidence du centre : est-elle plus exposée aux mites ?', a: 'Ce n’est pas l’âge du meuble qui les attire, c’est ce qu’il contient. En revanche, des panneaux qui ont pris du jeu offrent des fentes où les larves font leur cocon. Lors du traitement, l’embout d’aspiration passe dans chacune d’elles.' },
    { q: 'J’ai acheté une vieille maison plesséenne avec des tapis laissés sur place : que faire avant d’emménager ?', a: 'Ne les roulez pas dans une autre pièce. Soulevez les bords, regardez l’envers, photographiez les zones rasées ou les fils de soie. Tant que la maison est vide, l’inspection et le traitement sont bien plus simples qu’une fois vos propres lainages installés.' },
    { q: 'Le bois tout proche envoie-t-il des mites dans les pavillons ?', a: 'Un petit papillon entré par la fenêtre un soir d’été n’est pas forcément une mite. Le lien réel avec les arbres passe par les **nids** : une fois abandonnés, leurs plumes nourrissent des larves de mites des vêtements. Envoyez la photo de l’insecte avant de vous inquiéter.' },
    { q: 'Peut-on acheter au marché du Plessis-Trévise des denrées en vrac sans ramener de mites ?', a: 'Oui, en leur donnant dès le retour un contenant étanche et une date. Un petit sachet de graines ou de noix dont vous doutez peut passer **4 jours au congélateur à −18 °C**, repère de l’université du Kentucky. Le reste est affaire de rotation.' },
    { q: 'Les croquettes gardées au garage depuis l’an dernier sont-elles un foyer possible ?', a: 'Tout à fait. Les croquettes et les graines pour oiseaux figurent parmi les aliments de la mite alimentaire. Ouvrez le sac dehors, cherchez des fils et des grumeaux. S’il est touché, fermez-le dans un second sac et sortez-le de la propriété.' },
    { q: 'Mon pull troué a dix ans : les trous peuvent-ils être anciens eux aussi ?', a: 'Oui, et rien n’oblige à traiter une armoire pour une cicatrice. Cherchez des signes de vie : larve crème, fourreau de soie, grains colorés frais qui reviennent après un coup d’aspirateur. Sans eux, un lavage et une surveillance peuvent se défendre. Avec eux, appelez-nous.' },
    { q: 'Combien de temps vit une mite alimentaire ?', a: 'Tout dépend de la chaleur et du menu. Le cycle complet peut se boucler en 25 jours dans de bonnes conditions, tourne en général autour de 50 et peut s’étirer jusqu’à 300. Voilà pourquoi un placard calme depuis un mois n’est pas encore un placard guéri.' },
    { q: 'Quels aliments vérifier en premier ?', a: 'Les plus âgés, puis les plus appréciés : farines grossières, semoule, céréales, fruits secs, noix, chocolat, lait en poudre, légumes secs, thé, épices. N’oubliez pas les décors en épis ou en fleurs séchées. La liste complète figure dans notre article sur les [mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine).' },
    { q: 'Une date de péremption lointaine protège-t-elle des mites ?', a: 'Non. Elle parle de la qualité du produit, pas de l’étanchéité du sachet. Un paquet encore valable un an peut être infesté dès l’achat ou une semaine après son ouverture. Seul le contenant fermé fait barrage.' },
    { q: 'Les mites de la cuisine passent-elles dans les vêtements en vieillissant ?', a: 'Non, ce sont deux espèces distinctes, à tout âge. Celle des placards reste aux denrées, celle des penderies à la laine, à la soie, au cuir, au feutre et aux plumes. Notre comparatif montre [comment les différencier](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Y a-t-il un risque pour un bébé ou une personne âgée ?', a: 'Les mites ne piquent pas et aucune maladie connue ne leur est attribuée. La mite des vêtements peut toutefois provoquer des **réactions allergiques**. En cas de gêne respiratoire ou d’éruption, consultez un médecin, et signalez-nous la situation pour que la méthode en tienne compte.' },
    { q: 'Faut-il se séparer d’un vieux manteau de fourrure infesté ?', a: 'Pas d’office. Isolez-le dans un sac étanche et montrez-le-nous. Le froid, **au moins deux semaines entre −18 et −20 °C**, convient à des textiles que la chaleur abîmerait. La décision se prend sur l’état réel de la pièce, pas sur son année.' },
    { q: 'J’ai retrouvé d’anciennes boules antimites dans une malle : sont-elles encore bonnes ?', a: 'Laissez-les de côté. Le paradichlorobenzène que contenaient certaines d’entre elles n’est plus autorisé comme biocide dans l’Union européenne depuis **2008**. Quant au cèdre, il est rarement efficace selon l’université du Kentucky. Ni l’un ni l’autre ne règle une infestation.' },
    { q: 'À quoi servent les pièges à phéromones si les femelles n’y vont pas ?', a: 'À prendre la température. Ils n’attirent que des **mâles** : ils ne vident donc pas un placard. Mais relevés à intervalles réguliers après le traitement, ils montrent si la population faiblit ou repart, ce que l’œil seul ne voit pas.' },
    { q: 'Combien de temps faut-il attendre pour ranger de nouveau les placards ?', a: 'Le technicien vous donne le délai selon la méthode employée. Après une aspiration et une vapeur sèche, il est court. Après un insecticide ciblé, on respecte le temps indiqué, puis on remet les denrées en bocaux, jamais dans leurs anciens paquets.' },
    { q: 'Intervenez-vous un dimanche ou un jour férié au Plessis-Trévise ?', a: 'Oui, notre **exterminateur** se déplace 7 jours sur 7, et le tarif ne change ni le soir ni le week-end. Sur demande, le véhicule arrive sans inscription : vos voisins n’ont pas à connaître l’âge de vos mites.' },
    { q: 'Traitez-vous les mites autour du Plessis-Trévise ?', a: 'Oui, notamment les [mites à Villiers-sur-Marne](/mites/villiers-sur-marne), à [Champigny-sur-Marne](/mites/champigny-sur-marne), à [Chennevières-sur-Marne](/mites/chennevieres-sur-marne), à [La Queue-en-Brie](/mites/la-queue-en-brie), à [Noisy-le-Grand](/mites/noisy-le-grand) et à [Pontault-Combault](/mites/pontault-combault). La démarche générale est décrite sur notre page [service mites](/services/mites).' },
    { q: 'Que vous dire au téléphone pour gagner du temps ?', a: 'La date du premier papillon, la pièce, l’année approximative du logement et ce que vous avez déjà jeté. Au **07 68 07 72 19** ou par WhatsApp, ces quatre informations et une photo permettent d’annoncer un prix et de préparer le bon matériel.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Le Plessis-Trévise', 'création de la commune, lotissement de 1857, logement'),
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
      titre: 'Se débarrasser des mites au Plessis-Trévise (94420) : 7 repères de temps',
      points: [
        '**Premier jour** : une photo du papillon ou du trou, avant tout ménage.',
        '**25 jours** : le cycle le plus court de la mite alimentaire, donc le délai avant une nouvelle vague.',
        '**4 jours à −18 °C** : pour un petit sac de graines ou de fruits secs douteux.',
        '**2 semaines au moins** : pour un lainage confié au froid.',
        '**Jusqu’à 2 ans** : la patience possible des mites dans une malle de laine.',
        '**7 jours sur 7** : nos passages en **urgence**, au même tarif le soir et le week-end, dès 120 € TTC ([prix](/tarifs/mites)).',
        '**1 an** : la garantie qui suit le traitement.',
      ],
    },
    barometre: 'Les durées citées sur cette page viennent d’universités et de références publiques, listées en bas. Pour suivre le fil côté penderie, notre dossier explique [d’où viennent les mites des vêtements et comment les traiter](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un insecte trouvé dans un paquet n’est pas toujours une mite, jeune ou vieille. La page [identifier un nuisible](/identifier-nuisible) permet de comparer en images avant de nous écrire.',
    methodes: {
      titre: 'Quel traitement anti-mites au Plessis-Trévise selon l’ancienneté du foyer ?',
      intro: 'Aucune méthode n’est meilleure dans l’absolu. Ce qui les départage, c’est la durée pendant laquelle les larves ont pu se disperser, et l’âge des matières à préserver.',
      items: [
        { t: 'Tri et aspiration, à tout âge', x: 'Tout commence par là. On retire la source, puis l’embout étroit passe dans les rainures, sous les plinthes et au bord des tapis. Le sac de l’aspirateur sort de chez vous à la fin, noué.' },
        { t: 'Vapeur sèche pour un foyer jeune', x: 'Tant que les larves restent groupées, la chaleur dirigée sur les joints, les étagères et les tissus résistants donne de bons résultats, sans produit. Elle agit sur le moment et ne laisse pas de protection derrière elle.' },
        { t: 'Froid pour les textiles d’âge respectable', x: 'Fourrure, soie, laine fine, chapeau : ce que la chaleur ferait feutrer passe au froid, sous emballage étanche, pendant deux semaines au minimum. Une nuit au congélateur ne compte pas.' },
        { t: 'Insecticide ciblé pour un foyer ancien', x: 'Lorsque plusieurs générations se sont réparties dans les fentes, le technicien applique un produit professionnel en des points précis. Vos provisions, votre garde-robe et votre literie n’en reçoivent jamais.' },
        { t: 'Pièges à phéromones pour la suite', x: 'Ils ne traitent rien. Ils tiennent le journal de l’après : combien de mâles cette semaine, combien la suivante. C’est ainsi que l’on sait si l’histoire est terminée.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte aux Plesséens face aux mites',
      items: [
        { t: 'Un diagnostic qui remonte le temps', x: 'Nous ne nous arrêtons pas au papillon d’aujourd’hui : nous cherchons l’objet ou l’aliment par lequel tout a commencé.' },
        { t: 'Un tarif annoncé avant la visite', x: 'Vos photos, quelques questions, un prix. À partir de 120 € TTC pour une pièce, au même niveau un mardi matin ou un dimanche soir.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage des produits professionnels. Le geste reste mesuré : au bon endroit, et seulement si c’est utile.' },
        { t: 'Le respect des vieilles choses', x: 'Tapis, fourrures, meubles de famille : chaque matière est regardée avant de choisir entre chaleur, froid ou aspiration.' },
        { t: 'Une base dans le département', x: 'Nous partons de Saint-Maurice, et nous intervenons aussi bien dans une résidence du centre que dans un pavillon de lisière.' },
        { t: 'Un document à garder', x: 'Une attestation datée, utile au bailleur, au syndic ou lors d’un contrôle d’hygiène, et une garantie valable un an.' },
      ],
    },
    attente: {
      titre: 'Mites au Plessis-Trévise : que faire entre votre appel et notre venue ?',
      faire: [
        'Écrire la **date** du premier papillon et le nombre vu depuis.',
        'Sortir du placard **le paquet le plus ancien** et l’ouvrir en premier.',
        'Enfermer les denrées atteintes dans un **sac noué**, puis les évacuer.',
        'Glisser chaque lainage abîmé dans **son propre sac**, sans le secouer.',
        'Demander aux proches ce qui dort **au garage ou sous le toit**.',
      ],
      eviter: [
        'Conclure que tout est réglé après **une semaine** sans papillon.',
        'Pulvériser un aérosol sur des **provisions** ou des **vêtements**.',
        'Donner ou vendre un tapis **sans l’avoir examiné**.',
        'Mélanger les courses du jour avec le **vieux stock** douteux.',
        'Déloger un nid encore **occupé** par des oiseaux.',
      ],
      note: 'La laine s’abîme mais vous ne trouvez que des petites peaux poilues ? Notre article sur [l’origine et le traitement des anthrènes](/blog/anthrenes-origine-traitement) vous évitera une fausse date de naissance.',
    },
    tarifsIntro: 'Au Plessis-Trévise, une infestation jeune et cantonnée à une pièce coûte moins cher qu’une présence ancienne répartie dans toute la maison. Le prix se fixe à partir de vos photos, avant tout déplacement.',
    garantie: {
      titre: 'Un an de garantie : comment la surveillance des mites se passe au Plessis-Trévise',
      paras: [
        'Les premières semaines, un papillon peut encore sortir d’un cocon tissé avant le traitement. Notez-le sans vous alarmer. Il appartient à l’ancienne génération, et ce qui nous intéresse est l’existence, ou non, d’une nouvelle.',
        'Des larves fraîches, des toiles neuves, des pièges qui se remplissent davantage : là, il faut nous rappeler. La garantie court pendant **un an** et permet de reprendre la recherche, puis le traitement si besoin. En échange, nous vous demandons de garder les denrées sous couvercle et de ne plus remiser de lainage non nettoyé.',
      ],
    },
    pros: {
      titre: 'Commerces et établissements du Plessis-Trévise : l’âge des stocks face aux mites',
      intro: 'Pour un professionnel, la rotation est déjà un réflexe. Les mites profitent du moment où elle se grippe : un lot mis de côté, un carton retourné, une réserve que l’on n’inventorie plus.',
      items: [
        { t: 'Boulangeries et restaurants', x: 'La farine renversée derrière une étagère vieillit plus que celle du sac. Nous inspectons les réserves, traitons les fentes sans approcher les denrées et suivons par pièges. Le règlement (CE) n° 852/2004 demande de maîtriser les nuisibles autour des aliments.' },
        { t: 'Étals et épiceries', x: 'Fruits secs, légumineuses, épices au poids : nous vous aidons à repérer les bacs les plus anciens, à écarter les lots atteints et à nettoyer avant de réapprovisionner.' },
        { t: 'Ateliers et lieux d’exposition', x: 'Le château des Tourelles abrite des ateliers d’artistes. Partout où l’on conserve du feutre, de la laine ou des tentures, un contrôle des réserves textiles évite les mauvaises surprises.' },
        { t: 'Gestionnaires de résidences', x: 'Un nid ancien en toiture, un local encombré : nous intervenons dans les parties communes et rédigeons l’attestation attendue par le conseil syndical. Autres besoins sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : empêcher les mites de vieillir chez vous, au Plessis-Trévise',
      items: [
        { t: 'Dater chaque ouverture', x: 'Un trait de feutre sur le bocal : jour d’achat, jour d’ouverture. Ce qui n’a pas de date finit au fond, et le fond appartient aux mites.' },
        { t: 'Finir avant d’acheter', x: 'De petites quantités, terminées, valent mieux qu’un grand sac entamé trois fois. La remarque vaut aussi pour les croquettes et les graines du jardin.' },
        { t: 'Faire sortir les lainages', x: 'Un vêtement porté régulièrement est rarement attaqué. Ceux qui ne servent plus se lavent, se sèchent et se rangent dans une housse hermétique, ou se donnent propres.' },
        { t: 'Lever les tapis', x: 'L’aspirateur va aussi sur l’envers, sur les bords et sous les gros meubles. C’est là que le temps travaille pour les larves.' },
        { t: 'Revoir une fois l’an les endroits oubliés', x: 'Combles, garage, cave : ouvrir les cartons, vérifier la laine, retirer un nid que les oiseaux ont quitté.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites au Plessis-Trévise (94420) : quand il ne faut pas laisser passer une semaine',
      paras: [
        'Certaines situations supportent mal d’attendre : larves dans l’alimentation d’un nourrisson, réserve de boulangerie touchée, déménagement prévu avec une penderie infestée. Dites-le dès les premiers mots, nous traitons l’appel comme une **urgence**, tous les jours, sans supplément le soir ni le dimanche.',
        'Le numéro est le **07 68 07 72 19**, et WhatsApp accepte vos photos à toute heure. Vous saurez quoi isoler, ce que coûtera le traitement et quand le technicien peut passer. Pendant ce temps, ne déplacez pas les objets suspects : chaque pièce épargnée raccourcit le travail.',
      ],
    },
    mairieNote: 'La **mairie du Plessis-Trévise** n’intervient pas dans vos placards ni dans vos penderies. Pour des mites chez vous, adressez-vous au **bailleur**, au **syndic** ou à nous. Son service d’hygiène peut en revanche être saisi lorsqu’un logement dégradé ou un local abandonné attire des insectes dans tout un immeuble.',
  },
}

export default fiche
