// Mites à Limeil-Brévannes (25/12/2026). Angle : la consultation. Symptômes, examen, diagnostic, ordonnance, convalescence, rechute : la maison se soigne dans l’ordre, dans la ville de l’hôpital Émile-Roux.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/limeil-brevannes.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94044', 'Limeil-Brévannes')
const WIKI_VILLE = wiki('Limeil-Brévannes', 'hôpital Émile-Roux, forêt de la Grange, quartiers, Câble 1')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Des papillons au-dessus de l’évier, un pull qui se troue : ce sont des symptômes, pas la maladie. À Limeil-Brévannes, nous soignons une maison infestée de mites comme on mène une consultation. On écoute, on examine, on nomme l’insecte, on prescrit le traitement juste, puis on revient vérifier que la cuisine ou la penderie est bien remise.',
  societe: {
    titre: 'Société de désinsectisation à Limeil-Brévannes (94450) : un diagnostic avant l’ordonnance',
    paras: [
      'Le même mot sert pour deux affections de la maison. La **mite alimentaire** touche la cuisine : ses larves vivent dans la farine, les fruits secs, le chocolat ou les croquettes. La **mite des vêtements** touche les lainages, la soie, la fourrure, les plumes, le feutre et le cuir. Les confondre revient à soigner le mauvais organe. Notre **société de désinsectisation** pose donc un nom sur l’insecte, photo en main, avant de parler de méthode.',
      'Le terrain a son importance. Limeil-Brévannes rassemble **27 406 habitants** sur **6,95 km²** (Insee), de **Brévannes**, en bas, à **Limeil**, sur le plateau. Un pavillon proche de la **forêt de la Grange**, un appartement du quartier **Saint-Martin** et une résidence récente des **Temps Durables** n’offrent pas les mêmes cachettes. Nous adaptons l’examen au bâtiment, puis le **traitement** à ce que l’examen a montré.',
      'Nos techniciens **Certibiocide** arrivent de **Saint-Maurice**, sept jours sur sept, et les soirées comme les week-ends sont facturés au même tarif. Ils savent aussi réorienter. Des mues velues sur un tapis, sans la moindre soie, relèvent des [anthrènes à Limeil-Brévannes](/anthrenes/limeil-brevannes). Des boutons sur les bras font chercher du côté des [punaises de lit à Limeil-Brévannes](/punaises-de-lit/limeil-brevannes), car aucune mite ne pique.',
    ],
  },
  chiffres: [
    { valeur: '27 406', texte: 'habitants à Limeil-Brévannes pour 6,95 km², soit 3 945 par km² : pavillons, résidences et quartiers neufs s’y partagent le terrain.', source: GEO },
    { valeur: '110 hectares', texte: 'de forêt de la Grange, 18 % du territoire communal : un voisinage facile à accuser, à tort, quand un papillon vole dans la cuisine.', source: WIKI_VILLE },
    { valeur: '25 jours', texte: 'au plus court pour le cycle de la mite alimentaire : le temps qu’un simple oubli devienne une affaire installée.', source: UKY_612 },
    { valeur: '1 mois à 2 ans', texte: 'pour celui de la mite des vêtements : l’incubation peut dépasser une saison entière avant le premier trou remarqué.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Limeil-Brévannes : l’examen, du bas de Brévannes au plateau de Limeil',
    intro: 'Un bon examen dépend du patient. Voici, pour cinq secteurs de la ville, les points que nous palpons en premier et la raison qui nous y conduit.',
    zones: [
      {
        nom: 'Brévannes, autour de l’ancien château',
        texte: 'Le **château de Brévannes** est devenu un hospice, puis l’**hôpital Émile-Roux**, au milieu d’un parc arboré. Autour, on trouve des pavillons et des commerces. Dans une maison de ce secteur, l’examen débute par les textiles de garde : couverture de laine au pied d’un lit, manteau suspendu depuis longtemps, tapis sous une armoire. Ces matières restent immobiles, dans l’ombre, et c’est tout ce que demande la mite des vêtements. Nous retournons, nous éclairons, nous lisons les coutures.',
        photo: photoVille('limeil-brevannes', 'chateau-emile-roux.jpg', 'Le château de Brévannes, bâtiment central de l’hôpital Émile-Roux à Limeil-Brévannes', 'Le **château de Brévannes**, au cœur de l’hôpital Émile-Roux : pour les mites aussi, l’examen précède le traitement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_%C3%89mile_Roux_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Le vieux Limeil et ses maisons du plateau',
        texte: 'Sur la hauteur, près de l’**église Saint-Martin**, les maisons ont un toit de tuiles, un jardin, parfois un grenier. Si vos lainages s’abîment sans que la penderie livre d’explication, nous montons voir. Un **nid d’oiseau abandonné** contient des plumes, et les larves peuvent y vivre avant de gagner les chambres. C’est ce que l’on appellerait un foyer secondaire : tant qu’il n’est pas retiré, soigner l’armoire ne donne qu’un répit.',
        photo: photoVille('limeil-brevannes', 'ruelle-eglise-tourelle.jpg', 'Tour ronde en briques et moellons dans la ruelle de l’Église, au cœur du vieux Limeil à Limeil-Brévannes', 'La **ruelle de l’Église**, dans le vieux Limeil : sous un toit ancien, un nid vide peut relancer des mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tourelle_Ruelle_%C3%89glise_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'Le quartier Saint-Martin et ses résidences',
        texte: 'Ici, les logements partagent caves, parkings et locaux communs. La question de la **transmission** se pose donc plus vite : un papillon de mite alimentaire passe une porte et s’installe chez le voisin. Nous examinons votre cuisine de fond en comble, taquets et plafond compris. Si elle est saine, nous vous aidons à formuler un signalement précis au **bailleur**, pour que l’on cherche le premier appartement touché au lieu de traiter le vôtre une seconde fois.',
        photo: photoVille('limeil-brevannes', 'quartier-saint-martin.jpg', 'Immeubles de la rue du Docteur-Calmette dans le quartier Saint-Martin à Limeil-Brévannes', 'Le **quartier Saint-Martin** : en résidence, il faut parfois remonter à la première cuisine atteinte par les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Docteur_Calmette_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
      {
        nom: 'L’écoquartier des Temps Durables',
        texte: 'Un immeuble neuf n’est pas immunisé. La mite n’a pas besoin de vieilles pierres : un sachet de semoule contaminé ou un tapis de laine rapporté d’un ancien logement suffit. Dans une **résidence récente**, les cocons peuvent se loger derrière un panneau de placard ou dans un rail, là où les jonctions sont les plus discrètes. Nous démontons du regard avant de démonter vraiment, avec une lampe et un embout fin.',
        photo: photoVille('limeil-brevannes', 'temps-durables-vue.jpg', 'Balcons et loggias des résidences de l’écoquartier des Temps Durables à Limeil-Brévannes', 'Les **Temps Durables** : même dans un logement récent, un paquet ou un tapis peut introduire des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Quartier_Temps_Durables_-_Limeil-Br%C3%A9vannes_(FR94)_-_2025-12-18_-_1.jpg'),
      },
      {
        nom: 'La lisière de la forêt de la Grange',
        texte: 'Classée **forêt de protection**, elle attire les soupçons dès qu’un insecte vole au salon. Un papillon de passage ressort ou meurt sans suite. Une mite, elle, revient au même endroit, et c’est ce retour qui fait le diagnostic. Dans une maison proche des bois, nous examinons le **garage** et l’**abri** : graines pour oiseaux, croquettes, provisions de réserve. Un sac atteint là-bas explique très bien des papillons devant votre four.',
        photo: photoVille('limeil-brevannes', 'foret-de-la-grange.jpg', 'Allée forestière dans la forêt de la Grange à Limeil-Brévannes', 'La **forêt de la Grange** : le papillon de sous-bois ne revient pas dans la cuisine, la mite alimentaire si.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Grand_Wirtemberg_-_Limeil-Br%C3%A9vannes_(FR94)_-_2022-05-06_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Limeil-Brévannes : poser le bon diagnostic en quatre photos',
    intro: 'Un symptôme isolé trompe, deux qui concordent éclairent. Associez l’image la plus proche de votre trouvaille à la pièce où vous l’avez faite. En cas d’hésitation, WhatsApp nous sert de salle d’attente.',
    items: [
      {
        nom: 'Symptôme en cuisine : le papillon aux deux teintes',
        texte: 'Posé sur un carreau, il montre une aile **gris clair** qui vire au **cuivre** dans sa seconde moitié. C’est l’adulte de la **pyrale des fruits secs**, notre mite alimentaire. Lui ne mange pas vos réserves. Il pond, jusqu’à 300 œufs pour une femelle, et l’éclosion survient au bout de 2 à 14 jours. Le voir plusieurs soirs de suite justifie un examen des paquets.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : une aile à deux teintes suffit à orienter le diagnostic vers la cuisine.' },
      },
      {
        nom: 'Trace ancienne : l’insecte desséché',
        texte: 'Un papillon mort dans un placard renseigne sur le passé du logement. Il peut dater de la semaine dernière ou d’un épisode oublié. Pour savoir si l’affection est toujours active, cherchez du vivant : une larve **blanc sale à rosée**, un voile de soie souple, un paquet dont les grains s’agglutinent. Sans aucun de ces signes, un nettoyage et une surveillance peuvent suffire.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : reste à vérifier si des larves vivent encore dans les paquets.' },
      },
      {
        nom: 'Symptôme en chambre : le petit papillon doré',
        texte: 'Il mesure **7 à 10 mm**, n’a aucun dessin sur les ailes et se réfugie dans un pli dès que la lumière arrive. Sa présence peut annoncer une ponte, **40 à 50 œufs** déposés sur une matière animale. L’adulte jeûne, les larves mangent : c’est vers le textile le plus calme de la pièce qu’il faut se tourner.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : discrète et dorée, elle signale un lainage à examiner dans la même pièce.' },
      },
      {
        nom: 'Lésion : la laine rasée ou percée',
        texte: 'La larve, **blanc crème**, rase la fibre autant qu’elle la perce. On observe donc des zones amincies à côté des trous. Autour, des **tubes de soie**, des plaques feutrées, des crottes assorties au tissu. Le col, les revers et les coutures sont atteints en premier, surtout si le vêtement a été rangé avec des traces de transpiration.',
        photo: { ...PH_DEGATS, legende: 'Une **laine rongée par les mites** : les zones amincies et les crottes comptent autant que le trou.' },
      },
    ],
  },
  local: {
    titre: 'Mites à Limeil-Brévannes : comment le mal entre, couve et se propage',
    paras: [
      '**La porte d’entrée.** Pour la cuisine, c’est un aliment déjà porteur d’œufs ou de larves, acheté sans que rien ne le signale. Pour la chambre, un lainage de seconde main, un tapis hérité, un nid vide sous les tuiles. Aucune de ces portes n’a de rapport avec le soin que vous apportez à la maison. Elle s’ouvre une fois, et l’insecte fait le reste.',
      '**L’incubation.** Entre l’œuf et le premier papillon, il se passe des semaines sans signe visible. Le cycle de la mite alimentaire dure couramment une cinquantaine de jours et peut aller de 30 à 300. La chaleur l’accélère, d’où des vols en plein mois de février dans un logement chauffé. Quand le symptôme se déclare, la cause est donc plus vieille que vous ne le pensez, et le paquet responsable n’est pas forcément le dernier acheté.',
      '**La propagation.** Repues, les larves de mite alimentaire délaissent leur paquet pour l’angle du plafond, une charnière, une fente. Les adultes changent de pièce, voire d’appartement. Côté textile, les larves passent d’un pull au voisin de pile, puis au tapis. Isoler tôt ce qui est atteint a la même vertu qu’ailleurs : cela protège ce qui ne l’est pas encore.',
      '**Les remèdes qui masquent.** Une bombe fait tomber quelques adultes, un sachet parfumé rassure, un piège collant se remplit de mâles. Le symptôme recule, la cause demeure. L’université du Kentucky le rappelle pour les ravageurs du garde-manger : tuer les papillons ne règle rien si l’on ne trouve pas et ne détruit pas l’aliment infesté. C’est cette recherche de la cause qui occupe l’essentiel de notre visite.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Limeil-Brévannes (94450) : consultation, examen, soins, contrôle',
    etapes: [
      { t: 'La consultation à distance', x: 'Au téléphone ou sur WhatsApp, nous demandons depuis quand, où, et ce qui a déjà été tenté. Une photo complète l’échange. Vous connaissez alors l’espèce probable et le prix : **dès 120 € TTC pour la cuisine ou la penderie**, sur devis pour plusieurs pièces ou une activité professionnelle ([tarifs contre les mites](/tarifs/mites)).' },
      { t: 'L’examen du logement', x: 'Le technicien inspecte la zone douloureuse et ses voisines. Paquets, rails et plafond d’un côté ; cols, ourlets, sous-face des tapis et literie de l’autre. Il cherche le foyer principal, puis les foyers secondaires : garage, cave, grenier, carton jamais rouvert. Il vous montre ce qu’il trouve.' },
      { t: 'Les soins', x: 'On retire d’abord ce qui entretient le mal, denrée ou textile irrécupérable. L’**aspiration** nettoie fentes et recoins, la **vapeur sèche** traite les supports qui la tolèrent, le **froid** ménage les lainages fins. Un **insecticide** peut être prescrit en dose ciblée, au fond des fentes, sans jamais toucher un aliment, un vêtement ou un lit.' },
      { t: 'La convalescence', x: 'Des **pièges à phéromones** surveillent l’évolution, comme on relève une température. Vous recevez des consignes de rangement et, si nécessaire, une attestation. En cas de rechute dans l’année, la **garantie 1 an** joue, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Limeil-Brévannes (94450) : cinq dossiers types',
    cas: [
      { t: 'Le traitement maison qui n’a pas pris', x: 'Vinaigre, grand ménage, deux aérosols, et les papillons reviennent. Dans ce dossier type, rien n’a été mal fait, mais la source n’a pas été trouvée. Nous reprenons l’examen depuis le début en ouvrant ce qui semblait hors de cause : thé, chocolat à cuisiner, nourriture du chat, bouquet sec.' },
      { t: 'La penderie d’un parent âgé', x: 'Imaginons des manteaux gardés par attachement, dont plusieurs sont atteints. L’enjeu est de préserver ce qui compte. Nous évaluons chaque pièce avec la famille, nous séparons celles que le froid ou un nettoyage à sec peuvent sauver, et nous traitons le meuble vide avant d’y remettre quoi que ce soit.' },
      { t: 'Le nouvel appartement et le vieux tapis', x: 'Emménagement dans une résidence récente, tapis de laine posé au salon, papillons dorés quelques mois après. Le bâtiment n’y est pour rien. Le tapis est aspiré sur ses deux faces, puis traité selon sa fabrication ; les plinthes et le dessous du canapé sont contrôlés dans la même visite.' },
      { t: 'Le garage à deux pas des bois', x: 'Un seau de graines entamé, un couvercle perdu, des larves qui montent au mur. La cuisine, de l’autre côté de la porte, reçoit les adultes. Nous traitons ici le garage en premier et la cuisine en second, faute de quoi les soins seraient à refaire.' },
      { t: 'La cuisine d’un petit restaurant', x: 'Le cuisinier découvre un fil dans un bac de semoule pendant la mise en place. On isole le bac, on contrôle ses voisins et le sac d’origine. Le local est traité hors service, dans les fentes, et des pièges restent en place. Une attestation rejoint les documents d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Limeil-Brévannes : qui règle les soins, locataire, bailleur ou copropriété ?',
    paras: [
      'Le raisonnement suit celui des antécédents. Un logement **atteint avant votre arrivée** engage le bailleur : la loi du 6 juillet 1989 lui demande, à l’article 6, de remettre les lieux exempts de toute infestation de nuisibles et de parasites. La notion de logement décent, détaillée sur service-public.fr, écarte elle aussi la présence d’animaux nuisibles. Photographiez dès les premiers jours et écrivez-lui.',
      'Une affection **contractée ensuite**, par un paquet, un tapis ou un manteau, reste d’ordinaire à la charge de celui qui habite. Un propriétaire occupant se trouve dans la même situation, avec l’avantage de décider seul de la date et de la méthode.',
      'En résidence, au quartier Saint-Martin ou aux Temps Durables, les **parties communes** reviennent au bailleur ou au syndic. Le coût de leur désinsectisation compte parmi les charges que le locataire peut avoir à rembourser. Notre attestation décrit le diagnostic et les zones soignées, ce qui facilite les échanges. À lire : [nos explications sur la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les mites à Limeil-Brévannes ?', a: 'Le prix démarre à **120 € TTC pour une pièce**. Un pavillon complet, plusieurs pièces touchées ou un local professionnel passent par un devis gratuit, établi sur photos. Les critères sont présentés sur la page [combien coûte l’élimination des mites](/tarifs/mites).' },
    { q: 'Quels sont les premiers symptômes d’une infestation de mites ?', a: 'En cuisine : un papillon le soir, des grains qui collent, un fil dans un sachet, une petite chenille au mur. Dans la chambre : une zone de laine amincie, des crottes de la couleur du tissu, un papillon doré qui fuit. Un seul de ces signes mérite déjà une vérification.' },
    { q: 'Ma maison est près de la forêt de la Grange : les papillons viennent-ils des bois ?', a: 'Un papillon entré par la fenêtre ne revient pas chaque soir au même endroit. S’il se répète au-dessus du même meuble, cherchez un paquet ou un sac de graines infesté. Envoyez-nous une photo de l’aile : deux teintes, grise et cuivrée, désignent la mite alimentaire.' },
    { q: 'Peut-on avoir des mites dans un logement neuf des Temps Durables ?', a: 'Oui. L’âge du bâtiment n’intervient pas, seul compte ce que l’on y apporte. Un sachet déjà contaminé, un tapis de laine ou un carton de vêtements suffisent. Examinez ces objets avant de les ranger, en particulier ceux qui viennent d’un ancien logement ou d’une cave.' },
    { q: 'J’habite le quartier Saint-Martin : faut-il traiter tout l’immeuble contre les mites ?', a: 'Rarement d’emblée. On contrôle d’abord votre logement, puis ceux qui le touchent si des papillons continuent d’arriver. Le bailleur décide pour les parties communes. Un traitement étendu sans diagnostic coûte cher et peut manquer la cuisine d’où tout est parti.' },
    { q: 'Dans une maison du vieux Limeil, pourquoi inspecter le grenier ?', a: 'Parce qu’un nid délaissé, une malle de laine ou un tapis ancien peuvent y former un foyer secondaire. Les larves de la mite des vêtements se nourrissent aussi de plumes. Si le grenier reste infesté, la penderie traitée à l’étage inférieur sera de nouveau visitée.' },
    { q: 'Je m’occupe d’un proche âgé à Brévannes : comment préparer la visite ?', a: 'Repérez les placards que l’on n’ouvre plus et photographiez-les. Inutile de tout vider : cela fatigue et disperse les larves. Dites-nous si la personne sera présente, si elle a des allergies connues, et quels vêtements ont une valeur affective. Le technicien tiendra compte de ces éléments.' },
    { q: 'Un commerce proche du Câble 1 peut-il demander un passage hors ouverture ?', a: 'Oui, tôt, tard ou le week-end, sans supplément. Le devis précise les surfaces, les denrées à écarter et les horaires. Après l’inspection, les fentes sont traitées, des pièges de surveillance sont posés, et l’attestation vous est remise.' },
    { q: 'Mites alimentaires ou mites des vêtements : laquelle est la plus difficile à éliminer ?', a: 'Tout dépend du foyer. Un paquet se trouve et se jette vite. Des larves réparties entre un tapis, une penderie et un grenier demandent davantage de recherche. Dans les deux cas, plus on agit tôt, plus la zone à soigner est réduite. Voir [comment les distinguer](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Les mites sont-elles dangereuses pour une personne fragile ?', a: 'Elles ne piquent pas et on ne leur connaît pas de maladie transmise à l’homme. La mite des vêtements peut provoquer des réactions allergiques. Pour une personne sensible ou malade, demandez l’avis de son médecin, et signalez-nous la situation avant tout traitement.' },
    { q: 'Quel est le remède le plus efficace contre les mites de cuisine ?', a: 'La suppression de l’aliment infesté, suivie du traitement des fentes où des larves se sont retirées. Aucun produit ne compense un paquet oublié. Ouvrez farine, semoule, fruits secs, cacao, thé, épices et croquettes, puis enfermez ce qui est sain dans des boîtes à joint.' },
    { q: 'Et pour les mites des vêtements ?', a: 'Un ensemble de soins : aspirer meuble et tapis, laver à chaud ou nettoyer à sec ce qui le supporte, passer au froid les pièces délicates, traiter les fentes. Le sèche-linge convient à certains textiles, selon leur étiquette. Un seul geste isolé laisse des larves derrière lui.' },
    { q: 'Quelle est la durée du passage au congélateur pour un châle de soie ?', a: 'Comptez deux semaines au minimum, à une température située entre −18 et −20 °C, le châle étant enfermé dans un sac étanche. English Heritage applique cette règle à ses textiles de collection. Pour un petit sachet de graines, l’université du Kentucky se contente de quatre jours à −18 °C.' },
    { q: 'Puis-je pulvériser un insecticide dans mon armoire ?', a: 'Pas sur les vêtements ni la literie, l’université du Kentucky le déconseille. Un aérosol vidé dans un meuble plein touche les textiles et manque les larves protégées par leur soie. Laissez l’usage du produit au technicien, qui l’applique dans les fentes, meuble vidé.' },
    { q: 'Le piège à phéromones attrape des papillons tous les jours : est-ce bon signe ?', a: 'C’est surtout le signe qu’il y en a encore. Le piège attire les mâles, il ne soigne pas la cause. Des prises qui durent signalent un foyer actif. Notez leur nombre semaine après semaine, et appelez-nous si la baisse ne vient pas.' },
    { q: 'Que faire de boules antimites trouvées chez un parent ?', a: 'Ne les remettez pas en service. Celles à base de paradichlorobenzène sont interdites comme biocide dans l’Union européenne depuis 2008. Examinez plutôt les lainages qu’elles étaient censées protéger : c’est là que se trouve la réponse.' },
    { q: 'Une rechute après le traitement est-elle possible ?', a: 'Oui, si un foyer secondaire a échappé à l’examen ou si un nouvel aliment contaminé entre dans la maison. Un papillon isolé ne compte pas comme une rechute. Des larves, si. La garantie couvre douze mois, avec un nouveau passage si besoin.' },
    { q: 'Combien de papillons faut-il voir pour s’inquiéter ?', a: 'Un seul justifie d’ouvrir les paquets, puisque sa larve a mangé quelque part. Plusieurs par soir indiquent une infestation déjà ancienne, d’après l’université du Kentucky. Ne vous fiez pas à une accalmie : le cycle peut simplement se trouver entre deux générations.' },
    { q: 'Venez-vous traiter les mites à Créteil, Valenton ou Boissy-Saint-Léger ?', a: 'Oui, les communes qui jouxtent Limeil-Brévannes sont toutes desservies : [Créteil](/mites/creteil), [Valenton](/mites/valenton), [Boissy-Saint-Léger](/mites/boissy-saint-leger), [Bonneuil-sur-Marne](/mites/bonneuil-sur-marne) et [Villecresnes](/mites/villecresnes). Vue d’ensemble sur la page [service mites](/services/mites).' },
    { q: 'Comment obtenir un diagnostic à Limeil-Brévannes ce week-end ?', a: 'Envoyez une photo au **07 68 07 72 19** par WhatsApp ou appelez ce numéro, samedi et dimanche inclus. Un **exterminateur** vous pose quelques questions, donne son avis sur l’espèce et annonce le prix. Le devis est gratuit et le week-end n’est pas majoré.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des mites à Limeil-Brévannes (94450) : l’ordonnance en 7 lignes',
      points: [
        '**Diagnostic** : mite alimentaire en cuisine, mite des vêtements sur les matières animales.',
        '**Cause** : un aliment, un lainage ou un nid vide, jamais le papillon lui-même.',
        '**Soins** : aspiration et vapeur sèche, froid pour le fragile, insecticide dans les fentes.',
        '**Contre-indication** : aucun produit sur la nourriture, les habits ou la literie.',
        '**Coût** : dès 120 € TTC pour une pièce, devis offert pour le reste ([tarifs mites](/tarifs/mites)).',
        '**Surveillance** : pièges à phéromones, consignes écrites, garantie de 1 an.',
        '**Urgence** : quelqu’un répond 7j/7, soirée et dimanche sans majoration.',
      ],
    },
    barometre: 'Nos chiffres sur les mites ne sortent pas d’un carnet personnel : ils proviennent des sources affichées en fin de page. Deux articles les développent, [les mites alimentaires à la cuisine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, traitement compris](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un doute sur l’insecte ? Faites un premier autodiagnostic avec notre page [identifier un nuisible](/identifier-nuisible), puis envoyez-nous la photo pour confirmation.',
    methodes: {
      titre: 'Quel remède pour quelles mites ? Les traitements employés à Limeil-Brévannes',
      intro: 'Il n’existe pas de traitement unique, seulement des indications. Voici ce que chaque méthode soigne, et ses limites.',
      items: [
        { t: 'Aspiration : indiquée partout', x: 'Elle enlève cocons, larves et miettes des rainures, des plinthes et des bords de tapis. À elle seule, elle allège l’infestation ; associée aux autres soins, elle les rend efficaces.' },
        { t: 'Vapeur sèche : indiquée sur les surfaces résistantes', x: 'Étagères, sommiers, moquettes et tapis solides reçoivent une chaleur vive et peu d’eau. Effet immédiat, sans protection dans le temps : la source doit avoir été retirée avant.' },
        { t: 'Froid : indiqué pour les textiles délicats', x: 'Cachemire, soie, feutre, fourrure. La cure est longue, le sac doit rester étanche jusqu’au bout, et l’on attend le retour à température ambiante avant de l’ouvrir.' },
        { t: 'Insecticide : sur prescription seulement', x: 'Notre technicien Certibiocide le réserve aux cas étendus et aux fentes inaccessibles. Il précise la durée pendant laquelle le placard doit rester vide.' },
        { t: 'Phéromones : examen de contrôle', x: 'La plaque ne guérit rien. Elle attire des mâles et renseigne sur l’évolution, ce qui permet de décider si un nouveau passage se justifie.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi consulter notre société de désinsectisation à Limeil-Brévannes',
      items: [
        { t: 'Une écoute avant un produit', x: 'Vos observations orientent la recherche : heure, pièce, historique, essais déjà faits. Nous les prenons au sérieux.' },
        { t: 'Un diagnostic argumenté', x: 'Le technicien vous montre la soie, le cocon ou la larve qui fonde son avis, et vous dit quand il n’y a rien à traiter.' },
        { t: 'Une ordonnance mesurée', x: 'Ni plus de produit, ni plus de pièces que nécessaire. L’insecticide n’est jamais automatique.' },
        { t: 'Un tarif transparent', x: 'Le montant est fixé avant la visite, à partir de 120 € TTC, et ne bouge pas selon le jour.' },
        { t: 'Le respect de votre intimité', x: 'Un véhicule banalisé peut venir à votre demande : personne dans la rue ne saura pourquoi nous sommes là.' },
        { t: 'Un suivi jusqu’à guérison', x: 'Pièges, conseils, attestation et garantie d’un an accompagnent la remise en état.' },
      ],
    },
    attente: {
      titre: 'Premiers soins contre les mites à Limeil-Brévannes, avant notre arrivée',
      faire: [
        'Isoler l’aliment atteint dans un **sac bien noué**, hors de la cuisine.',
        'Enfermer séparément les **lainages percés** et ceux qui les touchaient.',
        'Garder une **photo datée** de chaque indice.',
        'Écrire l’**historique** : premier papillon, produits essayés, paquets jetés.',
        'Prévenir si une personne du foyer est **allergique** ou fragile.',
      ],
      eviter: [
        'Multiplier les **remèdes** au hasard avant l’identification.',
        'Vaporiser un produit sur la **literie** ou dans la réserve.',
        'Interrompre la recherche dès que les **papillons** se font rares.',
        'Transporter un tapis atteint vers le **grenier** ou le garage.',
        'Offrir ou vendre un lainage **non assaini**.',
      ],
      note: 'Mues poilues, pas de soie, pas de papillon ? Le diagnostic change. Notre article [anthrènes, origine et traitement](/blog/anthrenes-origine-traitement) décrit ce qu’il faut chercher.',
    },
    tarifsIntro: 'À Limeil-Brévannes, une cuisine de résidence et un pavillon avec grenier et garage ne demandent pas le même temps d’examen. Le prix en tient compte et vous est communiqué avant la visite, sans engagement.',
    garantie: {
      titre: 'Rechute de mites à Limeil-Brévannes : ce que couvre la garantie',
      paras: [
        'La convalescence a ses petites alertes. Un cocon formé avant les soins peut libérer un papillon après notre départ, sans gravité. Observez les pièges et vos paquets : si rien ne vit dans les denrées et si aucun lainage ne s’amincit, la maison se remet.',
        'De nouvelles larves appellent un nouvel examen. Pendant **douze mois**, la garantie nous engage à reprendre le dossier et à repasser si besoin. Deux conditions aident à tenir : des provisions en contenants à joint et des vêtements rangés propres, à l’abri dans des housses fermées.',
      ],
    },
    pros: {
      titre: 'Professionnels de Limeil-Brévannes : prévenir et soigner les mites sur le lieu de travail',
      intro: 'Établissements d’accueil, commerces, bureaux : l’insecte est le même, les contraintes diffèrent. Nous intervenons sur devis, avec un horaire choisi pour ne gêner ni le public ni l’équipe.',
      items: [
        { t: 'Établissements d’hébergement', x: 'Couvertures, vestiaires, réserves de cuisine : deux circuits à examiner séparément. Le linge atteint est isolé, le local traité en l’absence des résidents.' },
        { t: 'Restaurants et métiers de bouche', x: 'Contrôle des denrées sèches, soins dans les joints des rayonnages, suivi par pièges. La maîtrise des nuisibles fait partie des règles d’hygiène du règlement (CE) n° 852/2004.' },
        { t: 'Commerces de quartier', x: 'Un paquet d’épices ou de graines en fond de rayon suffit à contaminer ses voisins. Nous aidons à délimiter ce qui doit être retiré de la vente.' },
        { t: 'Syndics et gardiens', x: 'Quand plusieurs logements se plaignent, un examen coordonné évite des traitements dispersés. Nous indiquons par écrit où se trouve l’origine probable.' },
      ],
    },
    prevention: {
      titre: 'Prévention des mites à Limeil-Brévannes : mieux vaut prévenir que traiter',
      items: [
        { t: 'Un dépistage au retour des courses', x: 'Regardez les denrées sèches avant de les ranger, puis versez-les dans du verre ou une boîte à joint. Le mal, s’il existe, reste confiné.' },
        { t: 'Une bonne hygiène du textile', x: 'La transpiration attire les larves. On lave, on sèche, on enferme. Les vêtements portés régulièrement sont, eux, rarement atteints.' },
        { t: 'De l’exercice pour les tapis', x: 'Changez-les de sens, aspirez leurs bords et leur dessous. Un meuble déplacé de temps à autre ouvre une zone que les larves croyaient acquise.' },
        { t: 'Un bilan annuel de la maison', x: 'Grenier, garage, abri, cave : un passage par an pour repérer un nid vide, un sac ouvert, un carton de laine oublié.' },
        { t: 'Une réaction au premier signe', x: 'Un fil, un papillon, une fibre amincie : traiter une étagère demande peu, traiter une maison bien davantage.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Limeil-Brévannes (94450) : une ligne ouverte 7j/7',
      paras: [
        'Certaines situations ne supportent pas l’attente : une cuisine professionnelle à rouvrir, une chambre où les larves gagnent le lit, une pièce de famille en train de disparaître. Pour ces **urgences**, composez le **07 68 07 72 19**, le soir ou le week-end s’il le faut, sans surcoût.',
        'En attendant, isolez ce qui est atteint et ne pulvérisez rien. Notre **exterminateur de mites** établit un premier diagnostic à partir de vos images, vous annonce le prix, puis fixe avec vous le jour du traitement à Limeil-Brévannes.',
      ],
    },
    mairieNote: 'La **mairie** de Limeil-Brévannes ne prend pas en charge les mites d’un logement. Le **propriétaire**, le **bailleur** ou le **syndic** sont à prévenir selon l’origine. Le service d’hygiène municipal peut être alerté lorsqu’un bâtiment insalubre ou à l’abandon entretient des insectes au détriment des voisins.',
  },
}

export default fiche
