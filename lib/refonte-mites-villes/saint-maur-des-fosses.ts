// Mites à Saint-Maur-des-Fossés (25/12/2026) : mites alimentaires et mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-maur-des-fosses.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94068', 'Saint-Maur-des-Fossés')

const fiche: RefontePun = {
  maj: '2026-12-25',
accroche: 'Une maison, un jardin, un garage, un grenier : à Saint-Maur-des-Fossés et à La Varenne, les mites disposent de plus de cachettes que dans n’importe quel appartement. Nous faisons le tour complet, de l’abri aux combles, pour trouver le sac de graines ou le tapis roulé qui les nourrit.',
  societe: {
    titre: 'Mites à Saint-Maur-des-Fossés (94100 et 94210) : traiter la maison, pas seulement le placard',
    paras: [
      'Sur la presqu’île, la maison individuelle pèse lourd : **33,7 % des logements** en 2021, selon Wikipédia, pour **76 572 habitants** et **11,26 km²** (Insee). Une maison, c’est un cellier, une buanderie, un atelier, un abri au fond du jardin et des combles. Les provisions et les lainages y sont dispersés, et leurs parasites aussi. Se débarrasser des mites commence ici par une question simple : combien d’endroits stockent de la nourriture ou de la laine sous votre toit ?',
      'Les réponses surprennent. Les **graines des poules**, le mélange pour mésanges, les croquettes, l’avoine du petit déjeuner : tout cela nourrit la **mite alimentaire**. La couverture du chien, la toison achetée pour feutrer, le tapis de l’entresol, les plumes d’un ancien nid : tout cela nourrit la **mite des vêtements**. Une seule de ces réserves suffit à entretenir des papillons dans la cuisine ou des trous dans l’armoire.',
      'Notre **société de désinsectisation** est voisine, à **Saint-Maurice**. Les techniciens, titulaires du **Certibiocide**, travaillent toute la semaine et ne majorent ni le soir ni le week-end. Pour les autres mangeurs de laine de la maison, consultez [anthrènes à Saint-Maur-des-Fossés](/anthrenes/saint-maur-des-fosses) ; pour ceux du jardin qui rentrent par la terrasse, [fourmis à Saint-Maur-des-Fossés](/fourmis/saint-maur-des-fosses).',
    ],
  },
  chiffres: [
    { valeur: '33,7 %', texte: 'des logements de Saint-Maur-des-Fossés sont des maisons (2021) : garage, combles et abri s’ajoutent à la liste des endroits à inspecter.', source: wiki('Saint-Maur-des-Fossés', 'habitat et logement') },
    { valeur: '12 à 14 mm', texte: 'la longueur d’une chenille de mite alimentaire prête à filer son cocon : bien visible sur un mur clair, invisible dans un sac de graines.', source: WIKI_PLODIA },
    { valeur: '76 572', texte: 'habitants sur 11,26 km² de presqu’île, répartis en huit quartiers et deux codes postaux.', source: GEO },
    { valeur: '1,3 cm', texte: 'environ : la taille maximale d’une larve de mite des vêtements, crème, cachée dans un tube de soie.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Saint-Maur et à La Varenne : le tour de la presqu’île en cinq arrêts',
    intro: 'Vieux Saint-Maur, Saint-Maur-Créteil, le Parc, Adamville, Champignol, La Varenne, les Mûriers, La Pie : **huit quartiers** que l’on appelle aussi des villages. Nous y entrons par le jardin, par la cave ou par l’ascenseur.',
    zones: [
      {
        nom: 'La Varenne et les Mûriers (94210), le garage et l’abri',
        texte: 'Ici, la visite débute dehors. Dans une **maison avec jardin**, l’abri contient le sac de tournesol des oiseaux, la litière et la paille ; le garage, un second réfrigérateur et des cartons de vêtements d’enfants. Une larve de mite alimentaire peut boucler tout son cycle dans le sac de graines, puis le papillon rejoint la cuisine par la porte de service. Tant que cette porte n’est pas dans notre plan, le traitement de la cuisine ne tient pas.',
        photo: photoVille('saint-maur-des-fosses', 'rue-des-pavillons.jpg', 'Une rue bordée de maisons à Saint-Maur-des-Fossés', 'Une rue de maisons à **Saint-Maur** : le sac de graines de l’abri de jardin peut alimenter les mites de la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pavillons_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-03-25_-_1.jpg'),
      },
      {
        nom: 'Le Vieux Saint-Maur, les combles et les malles',
        texte: 'Près de l’**abbaye** et de la **place d’Armes**, un toit ancien laisse parfois entrer les oiseaux. Les plumes d’un nid vide s’ajoutent aux couvertures montées là « en attendant ». La **mite des vêtements** y trouve tout ce qu’il lui faut, puis descend par la trappe. Nous demandons une échelle, une lampe et de la patience : on ne traite pas des combles depuis le couloir.',
        photo: photoVille('saint-maur-des-fosses', 'abbaye-vieux-saint-maur.jpg', 'Les vestiges de pierre de l’abbaye du Vieux Saint-Maur', 'Les vestiges de l’**abbaye** : sous les toits anciens du quartier, un nid abandonné peut entretenir des mites des vêtements.', 'Melusane', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Abbaye_de_Saint-Maur-des-Foss%C3%A9s.jpg'),
      },
      {
        nom: 'Adamville, entre commerces et appartements',
        texte: 'Autour de la **place d’Adamville** et du cinéma **Le Lido**, on fait ses courses à pied et l’on habite au-dessus. La source est plus classique : un achat entamé, rangé debout, oublié. Boulanger, primeur ou épicier peuvent être touchés de leur côté. Dans un immeuble à commerces, nous regardons les deux, car une réserve infestée au rez-de-chaussée renvoie des papillons dans l’escalier à chaque ouverture de porte.',
        photo: photoVille('saint-maur-des-fosses', 'adamville-cinema-lido.jpg', 'La façade du cinéma Le Lido à Adamville, Saint-Maur-des-Fossés', 'Le **Lido**, à Adamville : dans les immeubles à commerces, une réserve infestée peut diffuser des mites jusque dans les étages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cin%C3%A9ma_Lido_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-23_-_2.jpg'),
      },
      {
        nom: 'Saint-Maur-Créteil et La Pie, côté résidences',
        texte: 'Au sud, face au barrage, les **immeubles** sont plus présents. La surface de rangement se réduit, le box en sous-sol prend le relais : poussette, tapis, valises, skis avec leurs bonnets. La mite des vêtements s’installe dans la valise en feutre ou le tapis debout contre le mur. Quand plusieurs box sont mitoyens, un seul tapis infesté menace la rangée. Une affichette dans le hall, avec l’accord du syndic, permet de les vérifier le même jour.',
        photo: photoVille('saint-maur-des-fosses', 'marne-passerelle-barrage.jpg', 'La passerelle du barrage de Créteil sur la Marne, vue côté Saint-Maur', 'La **passerelle du barrage** : dans les résidences voisines, le box en sous-sol cache des tapis que les larves de mites apprécient.', 'Akiry', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Barrage_de_cr%C3%A9teil_-_mars_2015_(4).jpg'),
      },
      {
        nom: 'Le Parc et Champignol, les maisons agrandies',
        texte: 'De part et d’autre du **RER A**, imaginez une maison qui a gagné une véranda, un étage ou un sous-sol aménagé. À chaque étape, un placard perdu : sous l’escalier, dans une soupente, derrière un coffrage. On y pousse les bottes fourrées, la machine à tricoter et ses pelotes, les nappes de laine. Personne ne sait plus ce qu’il contient. C’est l’adresse favorite des larves, et le premier endroit où nous glissons une lampe et un miroir.',
        photo: photoVille('saint-maur-des-fosses', 'maison-avenue-des-erables.jpg', 'Une maison en pierre au toit mansardé, avenue des Érables à Saint-Maur-des-Fossés', 'Une maison de l’**avenue des Érables** : soupentes et dessous d’escalier abritent des lainages que l’on finit par oublier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_15_Avenue_%C3%89rables_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mite de la cuisine, mite de l’armoire : les distinguer dans une maison saint-maurienne',
    intro: 'Dans une grande maison, l’insecte voyage et se perd. Un papillon vu dans l’escalier ne dit rien de sa pièce d’origine. Fiez-vous à son aspect plutôt qu’à l’endroit.',
    items: [
      {
        nom: 'L’adulte de la mite alimentaire',
        texte: 'Aile en deux moitiés, **grise** puis **cuivrée**, repliée le long du corps. Dans une maison, on la voit aussi au garage, près du néon, ou dans la buanderie. Comptez les observations par pièce pendant trois soirs : celle qui l’emporte est la plus proche du sac ou du paquet que nous cherchons.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : au garage comme en cuisine, l’aile coupée en deux couleurs la trahit.' },
      },
      {
        nom: 'Un cadavre dans la réserve',
        texte: 'Au fond d’un bidon de graines ou sur le couvercle d’un congélateur, le papillon mort a l’air d’une paille grise. Tournez-le : l’extrémité des ailes reste plus foncée. S’il est accompagné de graines **collées en grappe**, n’ouvrez pas le sac dans la maison. Sortez-le au jardin, fermé, et prenez votre photo dehors.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : au fond d’un bidon de graines, elle signe l’origine de l’infestation.' },
      },
      {
        nom: 'L’adulte de la mite des vêtements',
        texte: 'Minuscule, **jaune doré**, sans aucun motif. Elle préfère courir sur la laine et fuit dès qu’on l’éclaire. Dans un grenier, elle se tient sur les rouleaux d’isolant couverts de plumes, les tapis et les vieux matelas de laine, pas sur les poutres.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un petit papillon doré, à chercher sur les tapis et matelas de laine du grenier.' },
      },
      {
        nom: 'La marque des larves',
        texte: 'Sur un matelas ancien, une couverture de cheval ou un tapis berbère, les dégâts avancent en **nappe** : une zone rase bordée de soie, semée de grains secs. Passez un ruban adhésif sur la zone et regardez ce qui reste collé. Soie et crottes, c’est la mite. Peaux velues sans un fil, c’est un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une étoffe de **laine** entamée : la soie et les crottes séparent la mite de l’anthrène.' },
      },
    ],
  },
  local: {
    titre: 'Jardin, poulailler, grenier : pourquoi une maison de Saint-Maur nourrit les mites',
    paras: [
      'Commençons par les **animaux**. Un couple de poules, un chien, un chat, des mangeoires pour l’hiver : on achète en sacs de dix ou vingt kilos, parce que c’est plus commode. Le sac reste ouvert des semaines dans une dépendance. L’université du Kentucky classe graines pour oiseaux et croquettes parmi les aliments que la mite alimentaire infeste. Un bidon métallique à couvercle, posé à l’extérieur de la maison, vaut mieux que n’importe quelle étagère de garage.',
      'Viennent ensuite les **oiseaux libres**. Un nid sous une tuile, dans un conduit de cheminée, au-dessus d’un volet roulant : après l’envol, il reste des plumes, du duvet, parfois un oisillon mort. Les larves de la mite des vêtements s’en contentent, avant de gagner une chambre par un spot encastré ou une trappe. On cherche l’insecte dans le dressing, il vient du plafond. Attendre la fin de la nidification, puis nettoyer, fait partie de nos conseils.',
      'Il y a aussi la **place disponible**. Dans un appartement, on finit par jeter. Dans une maison, on monte ou on descend. Le berceau et sa couverture, les rideaux de l’ancien salon, l’équitation de la cadette, les laines d’une grand-mère tricoteuse : rien n’est abandonné, tout est différé. Une mite des vêtements dont le cycle peut durer **deux ans** a largement le temps de s’y établir avant le prochain vide-grenier.',
      'Et l’eau ? Autour de la **Marne**, certains sous-sols craignent les crues, et l’on remonte alors tapis et cartons à la hâte dans les chambres. Ce déménagement interne disperse ce qui dormait en bas. Si vous videz un sous-sol, faites une halte dans le garage : ouvrir, secouer, trier, puis seulement monter. Les larves qui restent en route ne sont pas celles que vous retrouverez dans l’armoire.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Saint-Maur-des-Fossés : le tour de la maison, étape par étape',
    etapes: [
      { t: 'La liste des réserves', x: 'Au téléphone, nous dressons avec vous l’inventaire : cuisine, cellier, garage, abri, grenier, box. Vos photos complètent. Une pièce seule est traitée **dès 120 € TTC** ; pour une maison entière, vous recevez un devis gratuit, poste par poste ([ce que coûte un traitement](/tarifs/mites)).' },
      { t: 'Le parcours extérieur, puis intérieur', x: 'Abri, poulailler, garage, sous-sol, étages, combles : le technicien suit ce trajet pour ne pas ramener d’insectes vers les chambres. Il cherche d’abord les **stocks**, ensuite les cocons, enfin les papillons. Une réserve saine est cochée et refermée, une réserve atteinte est mise de côté.' },
      { t: 'L’élimination au bon endroit', x: 'Sacs infestés évacués, tablettes et sols aspirés, vapeur sèche sur les surfaces et les tapis solides, froid pour les étoffes fines. Un insecticide professionnel peut être nécessaire sous un escalier ou dans une soupente : il est posé en ligne dans la fente, loin des animaux, des gamelles et du linge.' },
      { t: 'Le retour au calme, vérifié', x: 'Un piège à phéromones par zone, garage compris, indique où il reste des mâles. Vous nous transmettez les relevés en photo. Pendant **un an**, une reprise d’activité déclenche une nouvelle inspection, avec traitement si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Maur-des-Fossés et La Varenne : cinq maisons types',
    cas: [
      { t: 'La maison aux trois poules', x: 'Imaginons un grain concassé stocké dans la buanderie. Chaque matin, on en prend une mesure, chaque soir un papillon tourne autour du lave-linge. La cuisine, triée deux fois, n’y est pour rien. Le sac quitte la maison, la buanderie est aspirée puis traitée, et le nouveau grain loge dehors, dans un fût fermé.' },
      { t: 'La chambre sous le toit', x: 'Imaginons un adolescent qui retrouve ses pulls troués, alors que le dressing des parents est intact. Au-dessus de son lit, une trappe, et derrière, un nid ancien. Nous retirons le nid vide, aspirons l’isolant en surface, traitons le pourtour de la trappe, puis la chambre. L’armoire des parents reste sous surveillance.' },
      { t: 'L’atelier de laine', x: 'Imaginons une passionnée de tricot et de feutre : cinquante pelotes, trois toisons, un rouet. Tout ne peut pas partir au pressing. On trie par lots, le froid traite les pelotes par rotation dans le congélateur, l’atelier est aspiré et passé à la vapeur. Des boîtes transparentes à joint remplacent les paniers.' },
      { t: 'Le pavillon vendu avec ses meubles', x: 'Imaginons des acquéreurs qui gardent les tapis et les rideaux. Trois mois plus tard, la moitié du salon perd ses fibres. Le vendeur n’est plus là, les mites si. Nous inspectons chaque textile hérité, nous écartons ce qui ne se sauve pas et nous traitons les sols avant la pose d’un nouveau revêtement.' },
      { t: 'La boutique d’Adamville', x: 'Imaginons une petite épicerie fine : riz, thés, chocolats, bougies décorées d’épis. Les bougies étaient en vitrine, personne n’y pensait. Le décor infesté est jeté, la réserve et la vitrine sont traitées un jour de fermeture, et un suivi daté est remis pour le classeur d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites dans une maison ou un immeuble de Saint-Maur : à qui de payer ?',
    paras: [
      '**Votre maison, votre décision.** En pavillon, le propriétaire occupant règle le traitement et choisit son étendue. Vous pouvez limiter le traitement à la pièce atteinte, puis élargir ; nous vous dirons si ce découpage est raisonnable ou s’il vous fera payer deux fois. Une source chez le voisin, un poulailler mitoyen par exemple, se règle d’abord par une conversation.',
      '**Une maison ou un appartement loués.** Le bailleur a dû remettre les lieux sans infestation (loi du 6 juillet 1989, article 6), combles et dépendances comprises si elles figurent au bail. Le locataire, lui, répond de ses sacs de graines et de ses tapis. Un état des lieux qui mentionne le grenier et l’abri évite des discussions ; service-public.fr rappelle les critères d’un logement décent.',
      '**Une résidence.** Couloirs de box, local à vélos, toiture : la copropriété commande et finance par l’intermédiaire du syndic. Le bailleur peut récupérer sur son locataire la part de désinsectisation des parties communes. Le mode d’emploi se trouve dans l’article [frais de nuisibles : location, copropriété et partage](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mes graines pour les poules sont pleines de fils : puis-je encore les donner ?', a: 'Mieux vaut ne pas les conserver : tant que le sac est là, il produit des papillons. Évacuez-le fermé, brossez le fond du bidon et laissez-le vide quelques jours. Pour l’alimentation des volailles elles-mêmes, demandez conseil à votre vétérinaire.' },
    { q: 'Venez-vous à La Varenne-Saint-Hilaire (94210) comme à Saint-Maur (94100) ?', a: 'Oui, c’est la même commune et le même tarif. Indiquez simplement le bon code postal et, pour une maison, l’accès au garage ou au jardin. Il est utile que quelqu’un puisse ouvrir l’abri et la trappe des combles.' },
    { q: 'Combien faut-il compter pour traiter une maison entière contre les mites ?', a: 'Le premier palier est de **120 € TTC**, pour une pièce. Au-delà, le devis dépend du nombre de réserves atteintes, pas du nombre de chambres. Une maison de six pièces avec un seul foyer au garage peut se limiter à deux zones. Voir [nos tarifs contre les mites](/tarifs/mites).' },
    { q: 'Les mites peuvent-elles vivre dans mon abri de jardin en hiver ?', a: 'La mite alimentaire peut y patienter : dans de mauvaises conditions, son cycle s’étire jusqu’à 300 jours. Le froid d’un abri n’est ni assez vif ni assez long pour l’éliminer à coup sûr. Un abri sans nourriture ni laine, lui, ne pose aucun problème.' },
    { q: 'Faut-il retirer un nid d’oiseau de mon toit à Saint-Maur ?', a: 'Une fois vide et la saison de nidification passée, oui, c’est préférable. Un nid occupé ne se déplace pas. Après le retrait, bouchez l’accès avec une grille, aspirez les plumes et contrôlez les lainages de la pièce du dessous.' },
    { q: 'Mon sous-sol a pris l’eau et j’ai tout remonté dans les chambres : que vérifier ?', a: 'Les tapis et les cartons de textiles en premier. Un tapis mouillé doit sécher vite, à plat, hors des pièces à vivre ; un tapis sec avec de la soie au revers doit être isolé. Ne rangez rien dans les armoires avant ce contrôle, même si le désordre pèse.' },
    { q: 'La laine de verre de mes combles attire-t-elle les mites ?', a: 'Non, c’est du verre filé, sans aucune valeur nutritive. Les isolants en fibres animales sont un autre sujet, à nous signaler avant la visite. Dans les deux cas, ce sont les plumes et la poussière tombées dessus qui peuvent nourrir des larves.' },
    { q: 'Je tricote et je garde des dizaines de pelotes : comment les protéger ?', a: 'Gardez-les visibles, dans des boîtes fermées et peu remplies, et ouvrez chacune une fois par mois. Toute laine achetée d’occasion passe par le froid avant de rejoindre les autres. Si une boîte montre de la soie, isolez-la et appelez-nous avant d’ouvrir la suivante.' },
    { q: 'Peut-on traiter un vieux matelas de laine attaqué par les mites ?', a: 'C’est délicat, parce que les larves vivent dans l’épaisseur, hors de portée de la vapeur. Nous ne pulvérisons aucun insecticide sur une literie. Un matelassier peut parfois ouvrir et recarder la laine ; sinon, il faut s’en séparer, emballé, sans traverser la maison à découvert.' },
    { q: 'Mon chien dort sur une couverture de laine : dois-je m’en méfier ?', a: 'Lavez-la régulièrement, et tout ira bien. Poils, salive et miettes de croquettes en font une cible si elle reste des mois sans lavage. Vérifiez également le dessous du panier et la plinthe derrière, là où les poils s’accumulent.' },
    { q: 'Comment les mites entrent-elles dans un bocal en verre ?', a: 'Elles n’y entrent guère quand le joint est en bon état. Le plus simple est qu’elles y étaient : des œufs versés avec la farine. Un couvercle à vis mal serré laisse aussi passer une très jeune larve. Changez les joints craquelés et ne remplissez jamais un bocal sans l’avoir lavé.' },
    { q: 'Le congélateur règle-t-il une infestation de mites alimentaires ?', a: 'Pour un petit sachet, quatre jours à −18 °C suffisent d’après l’université du Kentucky. Un sac de dix kilos gèle mal à cœur et ne devrait pas suivre ce chemin. Et le congélateur n’agit que sur ce qu’il contient : cocons et larves du placard demandent un vrai traitement.' },
    { q: 'Est-il utile de traiter le jardin contre les mites ?', a: 'Non. Ni la mite alimentaire ni celle des vêtements ne vit sur vos plantes ou votre pelouse. Seuls comptent les stocks et les nids. Si des chenilles défilent sur un pin, c’est tout autre chose : voyez [chenilles processionnaires à Saint-Maur](/chenilles-processionnaires/saint-maur-des-fosses).' },
    { q: 'Les fleurs séchées et les couronnes de blé sont-elles un vrai foyer ?', a: 'Oui, l’université du Kentucky signale les décorations en épis et en fleurs séchées. Secouez-les au-dessus d’une feuille blanche : grains percés, poudre ou petites chenilles tranchent la question. Une couronne atteinte ne se nettoie pas, elle se jette dehors.' },
    { q: 'À quoi ressemble une larve de mite des vêtements ?', a: 'À un petit ver blanc **crème**, long d’environ 1,3 cm au maximum. On voit plutôt son étui que son corps. Si votre larve est rayée, trapue et couverte de soies, vous avez affaire à un anthrène, pour lequel les gestes de rangement se ressemblent mais pas les cachettes.' },
    { q: 'Le traitement est-il compatible avec un potager et des poules ?', a: 'Oui, parce que tout se passe à l’intérieur et dans des fentes. Aucun produit n’est appliqué dans le poulailler, sur le grain ou au jardin. Pour ces endroits, nous nous en tenons au retrait, à l’aspiration et au rangement étanche. Signalez-nous vos animaux dès le premier appel.' },
    { q: 'Que risque-t-on à ne rien faire ?', a: 'Pas de piqûre ni de maladie connue, mais une facture qui grimpe : tapis perdu, garde-robe trouée, stocks jetés, pièces voisines atteintes. Une infestation prise dans un seul placard reste un petit chantier. La même, un an plus tard, occupe la maison.' },
    { q: 'Quelles communes autour de la boucle de la Marne traitez-vous ?', a: 'Tout le tour : [Joinville-le-Pont](/mites/joinville-le-pont), [Champigny-sur-Marne](/mites/champigny-sur-marne), [Chennevières-sur-Marne](/mites/chennevieres-sur-marne), [Bonneuil-sur-Marne](/mites/bonneuil-sur-marne) et [Créteil](/mites/creteil). Les autres villes et notre façon de travailler sont sur la page [désinsectisation des mites](/services/mites).' },
    { q: 'Pouvez-vous traiter une location saisonnière entre deux voyageurs ?', a: 'Oui, si vous nous donnez l’heure de départ et celle d’arrivée. Nous privilégions l’aspiration et la vapeur sèche, qui laissent la pièce disponible rapidement. Profitez-en pour retirer les denrées laissées par les hôtes, première cause à examiner dans ce type de logement.' },
    { q: 'Comment prendre rendez-vous à Saint-Maur-des-Fossés ?', a: 'Au **07 68 07 72 19** ou par WhatsApp, sept jours sur sept. Préparez la liste de vos réserves et deux ou trois photos. Nous vous disons quel insecte est en cause, combien coûte le traitement et ce qu’il vaut mieux ne pas toucher d’ici là.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Saint-Maur-des-Fossés', 'quartiers, habitat et logement, codes postaux, Marne'),
    UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Mites en maison à Saint-Maur (94100, 94210) : sept points avant d’appeler',
      points: [
        '**Compter les réserves** : cuisine, cellier, garage, abri, grenier, box.',
        '**Penser aux animaux** : grain, croquettes et litières nourrissent la mite alimentaire.',
        '**Lever les yeux** : un nid vide sous le toit entretient la mite des vêtements.',
        '**Prix** : 120 € TTC au départ pour une pièce, maison sur devis gratuit ([voir la page prix](/tarifs/mites)).',
        '**Outils** : aspirateur, vapeur sèche, froid, insecticide dans les seules fentes.',
        '**Animaux et potager** : rien n’est appliqué sur le grain, la gamelle ou le jardin.',
        '**Urgence** : sept jours sur sept sans majoration, garantie d’un an.',
      ],
    },
    barometre: 'Tailles, durées, aliments à risque : nous renvoyons vers les organismes qui les ont publiés, à la fin de cette page. À lire ensuite selon votre pièce : [mites dans la cuisine, causes et remèdes](/blog/mites-alimentaires-cuisine) ou [mites dans les vêtements et les tapis](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Votre maison héberge peut-être un tout autre visiteur : charançon du riz, anthrène, psoque. La page [identifier un nuisible](/identifier-nuisible) vous aide à écarter les faux suspects avant notre venue.',
    methodes: {
      titre: 'Du garage aux combles : nos méthodes d’élimination des mites à Saint-Maur',
      intro: 'Une maison juxtapose le béton brut, le carrelage, le parquet et l’isolant. Voici ce que nous utilisons dans chaque volume, et pourquoi.',
      items: [
        { t: 'Garage, cellier, abri', x: 'Évacuation des sacs atteints, balayage puis aspiration du sol et des rayonnages, traitement des joints de mur si des cocons s’y trouvent. Le béton supporte bien la vapeur, les cartons, non : ils partent.' },
        { t: 'Cuisine et arrière-cuisine', x: 'Tablettes passées à la vapeur sèche, perçages aspirés un à un, dessus de meubles dégraissé. Rien n’est pulvérisé sur un plan de travail ni près d’une denrée.' },
        { t: 'Chambres, dressing, tapis', x: 'Aspiration lente du bord des murs et de l’envers des tapis, chaleur sur les tissus qui l’acceptent. Les vêtements suivent la voie de leur étiquette : machine, pressing ou sac au congélateur, deux semaines au moins, entre −18 et −20 °C.' },
        { t: 'Combles et soupentes', x: 'Retrait du nid vide et des plumes, aspiration, puis insecticide professionnel déposé autour de la trappe et dans les fentes quand des larves sont confirmées. Masque et protection pour le technicien, accès fermé ensuite.' },
        { t: 'Toute la maison, après', x: 'Un réseau de pièges à phéromones, numérotés par pièce. Ils capturent des mâles et dessinent une carte : la zone qui prend encore est celle où retourner.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi notre société de désinsectisation convient aux maisons de Saint-Maur-des-Fossés',
      items: [
        { t: 'Nous sortons au jardin', x: 'Abri, bûcher, poulailler : les dépendances font partie de l’inspection, pas d’une option.' },
        { t: 'Nous montons au grenier', x: 'Échelle, lampe, combinaison : quand l’accès est praticable, le dessous du toit est vu.' },
        { t: 'Nous chiffrons par zone', x: 'Vous savez ce que coûte chaque pièce traitée et vous décidez de l’ordre. Aucun supplément pour un samedi.' },
        { t: 'Nous composons avec vos animaux', x: 'Poules, chiens, chats, poissons : le plan de traitement les prend en compte dès le devis.' },
        { t: 'Nous restons joignables', x: 'Un an de garantie, des relevés de pièges que nous lisons à distance, un nouveau passage si besoin.' },
        { t: 'Nous passons inaperçus', x: 'Une rue de pavillons remarque tout. Sur demande, le véhicule ne porte aucune inscription.' },
      ],
    },
    attente: {
      titre: 'En attendant l’exterminateur à Saint-Maur : fermer, isoler, ne pas disperser',
      faire: [
        'Fermer la porte entre le **garage** et la maison.',
        'Transvaser le grain sain dans un **fût métallique** à couvercle.',
        'Repérer la **trappe** des combles et dégager son accès.',
        'Noter ce qui a **changé d’étage** depuis un an.',
        'Prévenir les personnes qui **gardent vos animaux**.',
      ],
      eviter: [
        'Vider l’abri **dans la buanderie** pour trier au chaud.',
        'Déloger un nid **occupé**, même gênant.',
        'Brûler ou composter un sac **infesté** sans précaution.',
        'Étaler les pelotes et tapis suspects au **salon**.',
        'Fumiger les combles avec un **aérosol** du commerce.',
      ],
      note: 'Des lainages troués et, au printemps, de petits coléoptères tachetés sur les fleurs du jardin ? Les deux sont liés : lisez [comment l’anthrène passe du jardin à l’armoire](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Entre un studio près du RER et une maison de La Varenne avec dépendances, l’écart de travail est grand. Nous l’affichons franchement : une base par pièce, puis un devis gratuit qui liste les zones à inclure dans le traitement contre les mites.',
    garantie: {
      titre: 'Garantie sur le traitement des mites à Saint-Maur-des-Fossés : un an, dépendances incluses',
      paras: [
        'Une maison a de la mémoire : une boîte oubliée dans une soupente peut se rappeler à vous des mois après. La garantie d’**un an** tient compte de cette lenteur. Vous voyez une chenille, un fil, une capture inhabituelle ? Dites-nous dans quelle pièce, et nous reprenons le tour à partir de là, avec un nouveau traitement si besoin.',
        'Elle porte sur les zones inspectées, garage et combles compris s’ils figuraient au devis. Pensez à nous signaler un nouvel arrivage : grain, meuble de famille, laine brute. Ce n’est pas un piège contractuel, juste le moyen de savoir si l’ancien foyer s’est réveillé ou si un second vient d’entrer.',
      ],
    },
    pros: {
      titre: 'Commerces, gîtes et associations de Saint-Maur : traiter les mites sans fermer longtemps',
      intro: 'Sur la presqu’île, les commerces se regroupent autour des places et des gares. Quand la réserve est petite et les livraisons serrées, un traitement bien préparé évite de bloquer l’activité.',
      items: [
        { t: 'Boulangers, traiteurs, épiceries d’Adamville et de La Varenne', x: 'Inspection des sacs et des décors de vitrine, traitement un jour de repos. Le règlement (CE) n° 852/2004 vous demande de tenir les nuisibles à l’écart des denrées : notre rapport en garde la trace.' },
        { t: 'Animaleries et vendeurs de graines', x: 'Rotation des lots, palettes décollées du mur, pièges relevés chaque semaine. Un sac percé se retire de la vente et du magasin dans la même heure.' },
        { t: 'Locations meublées et chambres d’hôtes', x: 'Contrôle des plaids, des tapis et du placard à condiments entre deux séjours, avec attestation pour rassurer le voyageur suivant.' },
        { t: 'Troupes, conservatoires, clubs', x: 'Costumes, feutres de piano, tapis de scène, tenues : autant que possible, nous intervenons hors saison, sur devis ([mites et nuisibles chez les professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Maison sans mites à Saint-Maur-des-Fossés : cinq règles de rangement',
      items: [
        { t: 'Rien d’ouvert sur le sol du garage', x: 'Un fût pour le grain, un autre pour les croquettes, et la mesure rangée à l’intérieur. Un sac vide se jette aussitôt, il contient toujours quelques grains.' },
        { t: 'Une étiquette par carton', x: 'Contenu, matière, date. La laine ne monte au grenier qu’en boîte rigide, propre, avec un joint.' },
        { t: 'Une visite du toit par an', x: 'À l’automne, quand les nids sont vides : on retire, on grille, on aspire. C’est aussi l’occasion de vérifier une tuile.' },
        { t: 'Une réserve alimentaire à taille humaine', x: 'Trois paquets de pâtes suffisent à une famille. Le stock de vingt n’est jamais vérifié et vieillit au fond du cellier.' },
        { t: 'Un sas pour ce qui entre', x: 'Tapis chiné, fauteuil d’un proche, sac de laine : une semaine d’observation au garage, emballé, avant d’être admis au salon.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Saint-Maur-des-Fossés et La Varenne : le bon moment pour appeler',
      paras: [
        'Un déménagement dans la semaine, des hôtes attendus, un tapis de valeur en train de se vider : l’**urgence** existe aussi en maison. La règle est de ne rien déplacer d’une pièce à l’autre. Refermez, notez, appelez. Nous vous guidons pour contenir le foyer jusqu’au passage.',
        'Votre **exterminateur** est au **07 68 07 72 19**, samedi et dimanche inclus, et sur WhatsApp pour les photos. Il connaît le prix de départ, vous explique ce qui peut le faire varier, et prend la route depuis Saint-Maurice une fois l’heure fixée avec vous.',
      ],
    },
    mairieNote: 'La **mairie de Saint-Maur-des-Fossés** ne prend pas en charge les mites d’une maison ou d’un appartement. Adressez-vous au **propriétaire**, ou au **syndic** pour une résidence. Un terrain abandonné ou une habitation insalubre qui attire des nuisibles chez les riverains peut, en revanche, lui être signalé.',
  },
}

export default fiche
