// Fourmis à Châtillon (92320) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : le visible et le caché. Une ancienne carrière souterraine, un puits, un treuil : ce que l’on voit d’une fourmilière et ce qu’elle cache.
// Faits sur la ville : geo.api.gouv.fr (92020 : 36 705 habitants, 2,92 km², 12 554 hab/km²) ; Insee RP 2023 (logements, types, périodes de
// construction, emménagement, statut, ménages, hôtels) ; Wikipédia (treuil de la carrière Auboin, quartier des Boulottes, restauration à
// partir de 1983, nom repris en 1983, Coulée verte, onze îlots Insee, tour Biret et glacière, ateliers ferroviaires, terminus du métro 13
// et du tramway T6, parcs, climat, communes limitrophes).
// Écartés par prudence : profondeur de la carrière et dates manquantes dans l’extrait, entreprises et personnes nommées, batailles de 1870,
// emplacement du château. Aucun lien affirmé entre les carrières et les fourmis.
// Page département fourmis absente : aucun lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92020', 'Châtillon')
const WIKI_CHA = wiki('Châtillon (Hauts-de-Seine)', 'treuil et carrière souterraine Auboin, quartier des Boulottes, Coulée verte, îlots de l’Insee, tour Biret et ancienne glacière, ateliers ferroviaires, métro 13 et tramway T6, parcs, climat, communes limitrophes')
const INSEE_CHA = { label: 'Insee, dossier complet, Châtillon (92020) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92020' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À Châtillon, un treuil de bois et de pierre rappelle qu’une carrière se creusait sous les pieds des habitants. En surface, un cheval et une corde ; en dessous, tout le reste. Une fourmilière fonctionne un peu ainsi : dix ouvrières sur l’évier, et des milliers d’autres que vous ne verrez pas. C’est à cette part cachée que s’adresse un traitement réussi.',
  societe: {
    titre: 'Société de désinsectisation à Châtillon (92320) : s’occuper des fourmis que vous ne voyez pas',
    paras: [
      'Châtillon tient sur **2,92 km²** et compte **36 705 habitants** (geo.api.gouv.fr). Dans le quartier des Boulottes, Wikipédia décrit le treuil de la carrière Auboin, dressé à l’aplomb d’un puits : un cheval le faisait tourner pour remonter des blocs de calcaire de plusieurs tonnes. Des démonstrations ont lieu chaque année aux Journées du patrimoine. Cette machine n’explique en rien la présence de fourmis, mais elle donne une bonne image de notre métier.',
      'Une **société de désinsectisation** travaille en effet par un point étroit pour agir plus loin. Le passage d’un tuyau, un joint fendu, une goutte d’appât : voilà notre puits. Écraser ce qui sort ne vide pas ce qui se trouve derrière. Nous cherchons donc d’abord à comprendre où mène la file, puis nous confions le produit à celles qui connaissent le chemin, les ouvrières.',
      'Nos techniciens partent de **Saint-Maurice** et se rendent à Châtillon tous les jours, soirs et week-ends compris. D’autres hôtes discrets nous y appellent : [punaises de lit](/punaises-de-lit/chatillon), [frelons](/destruction-nid-frelon/chatillon) ou [guêpes](/destruction-nid-guepes/chatillon) dont le nid se cache dans un coffre ou une haie. Pour des bruits dans une cloison, consultez la page [dératisation à Châtillon](/deratisation/chatillon).',
    ],
  },
  chiffres: [
    { valeur: '5 000 à 15 000', texte: 'fourmis composent une colonie de fourmi noire des jardins, selon la saison. Rapportez ce nombre aux quinze ou vingt que vous comptez sur le carrelage : presque tout se passe hors de votre vue.', source: WIKI_LASIUS },
    { valeur: '16 032 appartements', texte: 'recensés à Châtillon par l’Insee en 2023, face à 2 415 maisons. Derrière chaque cuisine d’immeuble, des gaines et des doublages que l’occupant n’a jamais eu l’occasion d’ouvrir.', source: INSEE_CHA },
    { valeur: '45,3 %', texte: 'des résidences principales châtillonnaises antérieures à 2021 ont été achevées à partir de 1991. Un logement assez récent cache ses réseaux avec soin : c’est plus joli, et plus long à inspecter.', source: INSEE_CHA },
    { valeur: '20 ans environ', texte: 'c’est la durée de vie d’une reine de fourmi noire des jardins. Elle ne sort pas chercher de miettes. Vous pouvez donc nettoyer pendant des années sans jamais croiser celle qui repeuple le nid.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Châtillon : cinq lieux, ce qu’ils montrent et ce qu’il faudrait soulever',
    intro: 'République, Guynemer, Stade, Ponceau, Sablons : l’Insee partage Châtillon en onze îlots. Nous en avons retenu cinq images. À chacune, une double lecture : la surface, que tout passant peut voir, et l’envers, que le technicien irait vérifier si vous aviez le même décor à la maison.',
    zones: [
      {
        nom: 'Le treuil de la carrière Auboin : la corde et le puits',
        texte: '**En surface :** deux massifs de pierre, des poutres, un gros tambour où s’enroule la corde, un cheval qui tourne. **En dessous :** une carrière de calcaire. Transposé à votre logement, le tambour est la file que vous voyez aller et venir. Couper la corde n’a jamais vidé une carrière. Quand vous balayez une piste, la circulation s’interrompt un moment, puis reprend par le même trou ou par son voisin.',
        photo: photoVille('chatillon', 'treuil-auboin.jpg', 'Le treuil à manège de la carrière Auboin à Châtillon, avec ses piles de pierre, ses poutres, sa corde et un cheval de trait', 'Le **treuil Auboin** : la corde est visible, la carrière ne l’est pas. Une file de fourmis se lit de la même manière.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Chatillon_treuil_carriere_Auboin.jpg'),
      },
      {
        nom: 'L’allée des Chalets : clôtures, murets et bas-côtés',
        texte: '**En surface :** une rue étroite, des maisons à toits de tuiles, un chèvrefeuille en fleur qui déborde d’un grillage, de l’herbe dans les fissures du trottoir. **En dessous :** le pied des murets, que personne ne regarde. Chez vous, écartez les feuilles à la base de la clôture et observez les premiers centimètres de terre. Une suite de petits trous y passe inaperçue tant que l’on reste debout.',
        photo: photoVille('chatillon', 'allee-des-chalets.jpg', 'Rue étroite bordée de maisons à toits de tuiles, d’un muret à clôture grise, d’un grillage vert et d’un chèvrefeuille en fleur, allée des Chalets à Châtillon', 'L’**allée des Chalets** : pour chercher des fourmis au pied d’un muret, il faut s’accroupir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Chalets_-_Ch%C3%A2tillon_(FR92)_-_2023-08-15_-_1.jpg'),
      },
      {
        nom: 'Le square Aliette-Coutelle : sous les copeaux',
        texte: '**En surface :** un large massif couvert de copeaux de bois, des graminées, une barrière de lattes et une pergola. **En dessous :** une terre que ce tapis recouvre. Au milieu d’un square, le procédé ne gêne personne. Contre la façade d’une maison, l’université de Californie conseille de tenir le **paillage** à distance. Repoussez-le, regardez le bas du mur, et laissez cette bande dégagée : vous verrez désormais qui passe.',
        photo: photoVille('chatillon', 'square-aliette-coutelle.jpg', 'Massif couvert de copeaux, graminées et fleurs derrière une barrière de lattes de bois, avec une pergola et un cèdre, square Aliette-Coutelle à Châtillon', 'Le **square Aliette-Coutelle** : un beau paillis au jardin public, mais pas contre le mur de votre cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Aliette_Coutelle_-_Ch%C3%A2tillon_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'Le sentier des Tibyrs : un passage entre deux murs',
        texte: '**En surface :** un couloir de béton coupé de longues fentes, un mur crépi, une clôture grise, une porte brune au fond. **En dessous :** ce que ces fentes recouvrent. Un tel passage longe parfois une cuisine ou un garage sans que l’occupant y mette jamais les pieds. Si une file entre chez vous par le bas d’un mur, demandez-vous ce qu’il y a **de l’autre côté** et qui peut vous y donner accès.',
        photo: photoVille('chatillon', 'sentier-des-tibyrs.jpg', 'Passage de béton étroit et fissuré entre une clôture grise plantée d’un arbuste et un mur crépi, avec une porte brune, sentier des Tibyrs à Châtillon', 'Le **sentier des Tibyrs** : l’explication d’une file se trouve parfois derrière le mur que l’on ne longe jamais.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Tybyrs_-_Ch%C3%A2tillon_(FR92)_-_2023-08-15_-_1.jpg'),
      },
      {
        nom: 'La Coulée verte : ce que les haies dérobent au regard',
        texte: '**En surface :** une piste lisse, deux cyclistes, des arbustes si touffus que l’on devine à peine les immeubles. **En dessous :** un sol que les fourmis aèrent sans nous demander la permission, et c’est très bien. L’université du Kentucky réserve le traitement aux cas où elles entrent dans un bâtiment ou causent des dégâts. Habiter le long de la promenade n’est donc pas un problème en soi. Contrôlez plutôt l’arrière de votre propre haie.',
        photo: photoVille('chatillon', 'coulee-verte-haies.jpg', 'Piste goudronnée de la Coulée verte à Châtillon entre des arbustes épais et des arbres, avec deux cyclistes au loin', 'La **Coulée verte** : on y laisse les fourmis à leur ouvrage ; seule compte celle qui passe votre fenêtre.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:42_Ch%C3%A2tillon_Coul%C3%A9e_verte_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis possibles à Châtillon : ce que chacune laisse voir, ce qu’elle garde pour elle',
    intro: 'Une espèce se trahit par un détail. Encore faut-il savoir lequel regarder, et ne pas confondre l’absence d’indice avec l’absence de colonie.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Visible :** une procession sombre, des ouvrières de 3 à 5 mm, un trajet qui se répète d’un jour à l’autre. **Caché :** la reine, le couvain et l’essentiel de la troupe, en terre ou dans un joint creux. C’est la moins secrète des quatre, car elle nous conduit elle-même jusqu’à son entrée. Encore faut-il la laisser marcher.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Châtillon comme ailleurs, sa file est un fil à suivre plutôt qu’à couper.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Visible :** à peine quelques points jaune pâle, de 1,5 à 2,5 mm, près d’un tuyau ou d’un bord de baignoire. **Caché :** tout le reste, dans la chaleur du bâtiment. Elle passe l’année entière dans les immeubles chauffés, résidences et hôpitaux compris. Un seul appartement en signale, et l’on doit déjà penser aux logements qui le touchent, même si leurs occupants n’ont rien remarqué.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : la plus dissimulée des quatre, dans un immeuble châtillonnais chauffé.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Visible :** une ouvrière de 7 à 15 mm qui se promène seule et, au sol, un peu de sciure. **Caché :** les galeries, dans un bois humide ou abîmé dont la surface peut paraître intacte. Appuyez avec un tournevis : une latte saine résiste, une latte abîmée s’enfonce. La reine, longue d’environ 19 mm, reste à l’intérieur.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : à Châtillon, une pergola peinte de frais peut dissimuler un pied de poteau pourri.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Visible :** des ouvrières brun foncé, petites, entre des pavés ou au ras d’une pelouse. **Caché :** un nid sous la dalle, que rien n’oblige à déranger. Son secret peut rester entier aussi longtemps qu’elle vit dehors. Si la dalle touche une porte-fenêtre et que la file la franchit, nous reprenons l’enquête au niveau du seuil.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous une dalle de jardin châtillonnaise, elle ne réclame aucun traitement.' },
      },
    ],
  },
  local: {
    titre: 'La face cachée d’une fourmilière à Châtillon : quatre questions pour raisonner juste',
    paras: [
      '**Combien sont-elles vraiment ?** Personne ne peut le dire en regardant un évier. Le nombre d’ouvrières visibles dépend de ce qui traîne, de l’heure, du temps qu’il fait. Une colonie de fourmis noires peut réunir 15 000 individus et n’en montrer que douze. Inversement, une file impressionnante sur une goutte de sirop ne signifie pas que la maison est envahie. Le chiffre qui nous intéresse est celui des **points d’entrée** : c’est là que se joue le traitement.',
      '**Où est la reine ?** Hors de portée, dans le nid. Elle peut vivre une vingtaine d’années, et un record de 28 ans et 8 mois a été atteint en laboratoire. Tant qu’elle pond, les ouvrières supprimées sont remplacées. Cela explique pourquoi un ménage énergique rassure sans rien résoudre, et pourquoi nous utilisons un appât : il est le seul produit que la colonie transporte d’elle-même jusqu’à la pondeuse.',
      '**Pourquoi un logement récent n’est-il pas plus simple ?** Près de la moitié des résidences principales de Châtillon datent des années 1990 ou d’après. Tuyaux encastrés, baignoires habillées, cuisines intégrées : tout est propre, lisse et fermé. Une ouvrière, elle, se contente du jour laissé autour d’un siphon. Avant de démonter quoi que ce soit, nous regardons les **trappes** existantes, les plinthes amovibles et le dos des meubles bas.',
      '**Que se passe-t-il pendant le traitement ?** Des allées et venues, puis le calme, puis parfois quelques retardataires. L’essentiel a lieu hors champ. L’université de Californie donne un repère de 5 à 10 jours pour constater nettement moins de fourmis, et de plusieurs semaines pour l’ensemble de la colonie. Si vous voyez des insectes munis d’ailes sortir d’une cloison, c’est au contraire le caché qui devient visible : lisez [pourquoi des fourmis volent dans la maison](/blog/fourmis-volantes-maison) et prévenez-nous.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Châtillon (92320) : de la surface au nid, quatre étapes',
    etapes: [
      { t: 'Ce que vous nous montrez', x: 'Une photo de l’insecte, une autre du lieu, et ce que vous savez du bâtiment : année approximative, rez-de-chaussée ou étage, jardin ou non. Le devis est gratuit. Comptez à partir de **120 € TTC** pour un appartement ; une maison, un jardin ou un local font l’objet d’un devis ([nos prix](/tarifs/fourmis)).' },
      { t: 'Ce que nous allons chercher', x: 'Lampe à la main, le technicien confirme l’espèce et remonte la piste jusqu’au trou. Il regarde derrière, dessous, de l’autre côté. Selon les cas, il sonde une boiserie, soulève un pot ou demande l’ouverture d’une trappe.' },
      { t: 'Ce que les fourmis emportent', x: 'De petites touches de **gel professionnel**, adaptées à l’espèce, sont déposées le long du trajet. Les ouvrières les ramènent au nid et la reine finit par en recevoir. Un nid accessible peut être traité directement. Nos techniciens possèdent le **Certibiocide**.' },
      { t: 'Ce qui reste à refermer', x: 'L’amélioration se remarque en général sous **48 h**, mais la fin de la colonie peut demander des semaines. Contrôle, retour si besoin, puis colmatage des passages repérés. Vous recevez une attestation, et les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Châtillon (92320) : cinq cas types où l’essentiel était caché',
    cas: [
      { t: 'La cuisine intégrée sans une miette', x: 'Cas type : tout brille, et pourtant une file sort de sous le lave-vaisselle. La source n’est pas une saleté, c’est un passage. Le technicien retire la plinthe basse, suit le tuyau et trouve le jour par lequel les ouvrières arrivent. L’appât se pose là, à l’abri des regards.' },
      { t: 'La baignoire et son coffrage', x: 'Cas type : de très petites fourmis claires le long du joint, un mois de janvier. Le coffrage possède une trappe que l’occupant prenait pour un décor. Derrière, tuyaux et tiédeur. L’hypothèse de la pharaon conduit à prévenir le gestionnaire avant de se croire seul concerné.' },
      { t: 'La terrasse aux dalles sur plots', x: 'Cas type : aucune fourmi sur les dalles, une dizaine au pied de la baie. En soulevant un angle, on découvre de la terre accumulée et tout un va-et-vient. Le nid étant accessible, un traitement ciblé peut compléter le gel placé à l’entrée.' },
      { t: 'Le poteau repeint l’an dernier', x: 'Cas type : belle peinture, bois mou. Un exterminateur attentif gratte la base et trouve de la sciure et une grosse fourmi sombre. Il traite les galeries, puis indique la pièce à remplacer et l’eau à détourner. Repeindre une seconde fois n’aurait fait que masquer le problème.' },
      { t: 'La file qui vient du sentier voisin', x: 'Cas type : des fourmis entrent au ras du sol, dans une pièce dont le mur donne sur un passage étroit. À l’intérieur, rien n’explique leur présence. Après accord du propriétaire du passage, un coup d’œil de l’autre côté montre un joint creusé et de l’herbe collée au crépi.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis en location à Châtillon : un vice caché, un défaut d’entretien ou une affaire commune ?',
    paras: [
      'Un locataire n’est pas censé connaître ce qui se trouve derrière une cloison. Quand la cause tient au bâtiment, il est normal d’en parler d’abord au **bailleur**, que la loi du 6 juillet 1989 (article 6) charge de fournir un logement décent. Service-public.fr précise que l’absence de nuisibles en fait partie. Décrivez ce que vous voyez, sans accuser : une date, une pièce, un tuyau.',
      'L’entretien courant reste l’affaire de l’occupant, et le partage n’est pas toujours évident. À Châtillon, 7 510 ménages habitent leur logement depuis dix ans au moins, d’après l’Insee : après tout ce temps, un joint fatigué peut se discuter des deux côtés. En cas de désaccord, l’**ADIL** donne un avis gratuit. Le conciliateur de justice, gratuit lui aussi, vient ensuite si nécessaire.',
      'Une gaine technique, une cave ou un vide-ordures appartiennent au domaine du **syndic** ou de l’organisme gestionnaire. Le traitement de ces parties communes contre les insectes compte parmi les charges récupérables. Demandez que la visite inclue les trappes, que seul le gardien sait parfois ouvrir. Tous les cas courants sont détaillés dans [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À partir de quel prix traitez-vous les fourmis à Châtillon ?', a: 'Le prix débute à **120 € TTC** pour un appartement. Une maison avec jardin, une copropriété ou un local professionnel sont chiffrés sur devis, sans frais. Le coût du traitement dépend surtout de l’accès au nid et du nombre de pièces, pas du nombre de fourmis aperçues.' },
    { q: 'Les anciennes carrières de Châtillon ont-elles un lien avec les fourmis ?', a: 'Non, rien ne permet de le dire. Une fourmilière de jardin vit près de la surface, dans la terre, sous une dalle ou dans un joint. Les carrières nous servent ici d’image, pas d’explication. Si votre sol bouge ou se fissure, parlez-en à un spécialiste du bâtiment, puis montrez-nous les fentes où passent les insectes.' },
    { q: 'Je ne trouve pas le nid : pouvez-vous traiter quand même ?', a: 'Oui, et c’est tout l’intérêt de l’appât. Les ouvrières connaissent l’adresse et y portent le gel. Localiser la fourmilière aide, car on peut alors la traiter directement, mais ce n’est pas une condition. Ce qu’il nous faut absolument, en revanche, c’est une piste encore active.' },
    { q: 'Faut-il casser un mur ou démonter ma cuisine pour atteindre les fourmis ?', a: 'Non, ce n’est pas notre façon de faire. Nous utilisons les ouvertures existantes : trappe de baignoire, plinthe clipsée, fond de meuble, siphon. Le gel voyage ensuite sans nous. Si une boiserie est abîmée par la charpentière, sa réparation se décide après coup, avec un artisan.' },
    { q: 'Mon immeuble de Châtillon a moins de trente ans : d’où peuvent venir des fourmis ?', a: 'Du sol ou des plantations, si vous êtes en bas ; d’une gaine chauffée, si l’espèce est la pharaon ; d’un bac sur la terrasse, à tout étage. L’âge du bâtiment ne tranche pas. Un joint de baie ou un tour de tuyau peuvent être imparfaits dès la livraison, sans que cela saute aux yeux.' },
    { q: 'La Coulée verte passe sous mes fenêtres : dois-je m’attendre à des fourmis chaque année ?', a: 'Pas nécessairement. Des fourmis y vivent, comme dans tout espace planté, et y restent tant que rien ne les amène chez vous. Vérifiez les branches qui frôlent la façade, les joints du rez-de-chaussée et le contenu du rebord de fenêtre. Ce sont ces détails qui font la différence d’une année sur l’autre.' },
    { q: 'Le paillage de mon jardin de Châtillon peut-il cacher une fourmilière ?', a: 'Oui, il peut la dissimuler sans que vous vous en doutiez. Gardez-le au potager si vous l’aimez, mais retirez-le le long des murs, comme le recommande l’université de Californie. Une bande de terre nue devant la façade vous permettra de repérer une file en un coup d’œil.' },
    { q: 'Des fourmis sortent d’une prise ou d’un interrupteur : est-ce grave ?', a: 'Cela indique un passage dans la cloison, à prendre au sérieux sans s’affoler. N’y mettez ni gel, ni spray, ni objet métallique : il y a du courant. Notez l’heure et l’endroit, puis appelez-nous. Nous cherchons un emplacement voisin pour l’appât. Un boîtier endommagé relève, lui, d’un électricien.' },
    { q: 'J’habite près des ateliers ferroviaires ou du terminus de la ligne 13 : cela change-t-il le traitement ?', a: 'Non, la méthode reste la même. Aucune information ne permet de relier vos fourmis au métro, au tramway ou aux voies. Nous examinons votre bâtiment : pieds de murs, réseaux, plantations. Pensez seulement à nous signaler un accès difficile ou un stationnement compliqué près de la station.' },
    { q: 'Comment regarder derrière un meuble sans perdre la piste ?', a: 'Avec un téléphone et une lampe, en glissant la main sans déplacer le meuble. Filmez lentement, dix secondes suffisent. Si vous devez tirer un appareil, faites-le de quelques centimètres et bien droit. Vous garderez ainsi les ouvrières sur leur trajet, ce qui nous servira davantage qu’un sol dégagé.' },
    { q: 'J’ai rebouché le trou et les fourmis sont sorties ailleurs : qu’ai-je manqué ?', a: 'Vous avez fermé une porte, la colonie en a trouvé une autre. Le colmatage est utile, mais en dernier. Tant que la reine pond, le nid continue de chercher des issues. Nous reprenons dans l’ordre inverse : appât d’abord, joint une fois la file éteinte.' },
    { q: 'Peut-on détecter un nid de fourmis avec un appareil ?', a: 'Nous nous fions surtout à l’observation. Les ouvrières indiquent elles-mêmes la direction, à condition de prendre quelques minutes pour les suivre. Lampe, miroir, tournevis et patience couvrent l’essentiel des situations. L’université du Kentucky recommande d’ailleurs de remonter la piste jusqu’à l’entrée.' },
    { q: 'Pourquoi ne pas vider une bombe insecticide dans le trou ?', a: 'Parce qu’elle touche les fourmis proches de l’ouverture et laisse le nid en place, rappelle l’université de Californie. Vous perdriez aussi votre meilleur repère, la file. Les diffuseurs automatiques ne valent pas mieux : selon l’université du Kentucky, ils n’atteignent pas les insectes cachés.' },
    { q: 'Comment savoir si le nid est mort, puisque je ne le vois pas ?', a: 'On le déduit de l’absence de circulation dans la durée. Une journée sans fourmi ne prouve rien ; plusieurs semaines calmes, par temps doux, sont bien plus parlantes. Le contrôle sert à cela. Si des ouvrières réapparaissent en zone traitée, la garantie prend le relais.' },
    { q: 'Le gel est-il visible une fois posé ?', a: 'Presque pas. Les gouttes sont minuscules et logées dans des interstices ou des supports fermés. Demandez au technicien de vous montrer chaque emplacement, surtout si un enfant ou un animal vit avec vous. Vous saurez ainsi quoi éviter en passant l’éponge.' },
    { q: 'Pouvez-vous intervenir en urgence à Châtillon un soir de semaine ?', a: 'Oui, nos horaires comprennent la soirée, le samedi et le dimanche. Téléphonez au **07 68 07 72 19** plutôt que d’attendre une réponse écrite. Dites ce que vous voyez, depuis quand et dans quelle pièce : nous vous proposerons un créneau et les bons gestes jusque-là.' },
    { q: 'Votre garantie couvre-t-elle une partie de mur que l’on ne voit pas ?', a: 'Elle porte sur les zones que nous avons traitées, pendant **un an**. Si des fourmis ressortent à cet endroit, nous revenons, que le passage soit apparent ou non. Une autre pièce, un autre logement ou un bois resté humide sortent de ce cadre ; nous vous l’expliquerons sur place.' },
    { q: 'Quelles villes voisines de Châtillon desservez-vous contre les fourmis ?', a: 'Toutes celles qui la touchent : [Montrouge](/fourmis/montrouge) au nord-est, [Malakoff](/fourmis/malakoff) au nord-ouest, [Bagneux](/fourmis/bagneux) à l’est, [Clamart](/fourmis/clamart) à l’ouest et [Fontenay-aux-Roses](/fourmis/fontenay-aux-roses) au sud. La méthode de traitement est identique dans chacune, seul le terrain change.' },
    { q: 'Comment en savoir plus sur la vie du nid ?', a: 'Notre article sur [le mode de vie et la reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) vous emmène à l’intérieur. Pour comparer les espèces de la région, ouvrez la page [fourmis d’Île-de-France](/fourmis). Vous comprendrez mieux pourquoi une file ne raconte que le début de l’histoire.' },
    { q: 'Dois-je traiter si je ne vois plus de fourmis depuis trois jours ?', a: 'Attendez avant de décider. La file a pu s’arrêter faute de nourriture, ou se déplacer. Rangez, surveillez les mêmes endroits pendant deux semaines et gardez vos photos. Si elle revient, appelez-nous à ce moment-là : une piste active nous permet de poser l’appât au bon endroit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_CHA,
    WIKI_CHA,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Châtillon (92320) : l’envers du décor en 7 points',
      points: [
        '**La file** n’est que la partie visible d’une colonie de plusieurs milliers d’individus.',
        '**La reine** reste au nid : tant qu’elle pond, tout recommence.',
        '**Le gel** voyage sans nous jusqu’à elle, porté par les ouvrières.',
        '**Le trou** se rebouche à la fin, jamais au début.',
        '**La bombe** ne tue que ce qui se montre.',
        '**Le prix** : dès 120 € TTC en appartement, devis gratuit ([détail des tarifs](/tarifs/fourmis)).',
        '**La garantie** : un an sur les zones traitées, attestation comprise.',
      ],
    },
    barometre: 'Puisque cette page parle de ce que l’on ne voit pas, précisons d’où viennent ses chiffres. Taille des colonies et âge des reines : encyclopédie. Effet des appâts, limites des fumigènes : universités américaines. Logements : Insee. Aucun organisme ne compte les fourmilières de Châtillon, et nous n’en avançons donc aucun nombre.',
    interventionNote: 'Vous hésitez encore sur l’insecte ? L’outil [identifier un nuisible](/identifier-nuisible) aide à trancher. La page [traitement des fourmis](/services/fourmis) montre comment se déroule une visite.',
    methodes: {
      titre: 'Traitement anti-fourmis à Châtillon : cinq façons d’agir là où l’œil ne va pas',
      intro: 'Chaque outil répond à une question simple : comment atteindre une colonie sans ouvrir les murs ?',
      items: [
        { t: 'Se faire livrer', x: 'Le gel est transporté par les ouvrières. Nous choisissons sa composition selon l’espèce, puis nous le plaçons sur leur route et les laissons faire.' },
        { t: 'Entrer par les trappes', x: 'Plinthe basse, coffrage de baignoire, fond de placard : nous profitons des accès prévus avant d’imaginer autre chose.' },
        { t: 'Traiter le nid découvert', x: 'Sous un pot, une dalle mobile ou dans un bois creusé, la fourmilière peut être visée directement. L’élimination de la colonie s’en trouve accélérée.' },
        { t: 'Condamner les passages', x: 'L’université du Kentucky cite les seuils, les fenêtres, les traversées de tuyaux et de câbles. Nous les comblons lorsque plus rien n’y circule.' },
        { t: 'Refuser le nuage', x: 'Un fumigène remplit la pièce, pas la cloison. Il donne l’impression d’avoir agi partout et n’agit guère où il faudrait.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Châtillon : ce que vous ne voyez pas non plus dans une bonne intervention',
      items: [
        { t: 'Le temps passé à regarder', x: 'Avant de poser quoi que ce soit, le technicien observe. Ces minutes sans geste apparent décident de la suite.' },
        { t: 'Une qualification', x: 'Le Certibiocide ne se remarque pas, demandez à le voir. Il est exigé pour manier des biocides professionnels.' },
        { t: 'Une quantité mesurée', x: 'Un traitement par appât emploie peu de produit. Une pièce trempée n’est pas une pièce mieux traitée.' },
        { t: 'Un prix donné avant', x: 'Le devis est écrit, gratuit, et couvre ce qui a été décrit ensemble.' },
        { t: 'Un véhicule sans enseigne', x: 'Sur simple demande, rien n’indique aux voisins la raison de notre venue.' },
        { t: 'Une trace écrite', x: 'L’attestation nomme les pièces traitées, utile face à un bailleur, un syndic ou un service d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant le technicien à Châtillon : regarder derrière sans tout bousculer',
      faire: [
        'Repérer les **trappes** et la façon de les ouvrir.',
        'Filmer **dessous et derrière** avec la lampe du téléphone.',
        'Demander aux voisins de palier **s’ils ont vu** quelque chose.',
        'Mettre le **sucre**, les fruits et les croquettes sous couvercle.',
        'Dire au technicien quels produits ont **déjà servi**.',
      ],
      eviter: [
        'Percer une cloison **pour voir**.',
        'Injecter un **aérosol** dans une fente ou une prise.',
        'Remplir le trou de **mastic** dès le premier jour.',
        'Retirer un **parquet** ou une dalle sans avis.',
        'Conclure que tout est fini **au premier soir calme**.',
      ],
      note: 'Si la file part de l’évier ou des placards, notre article [des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous donnera de quoi tenir jusqu’au rendez-vous.',
    },
    tarifsIntro: 'Le nombre de fourmis aperçues ne fixe pas le prix. Comptent l’espèce, les pièces touchées et l’accès au nid. À Châtillon, un appartement se traite dès 120 € TTC ; maisons, jardins, immeubles et locaux professionnels reçoivent un devis gratuit.',
    garantie: {
      titre: 'Si les fourmis ressortent à Châtillon : la garantie d’un an, côté pile et côté face',
      paras: [
        '**Côté pile**, c’est simple. Une zone a été traitée, des fourmis y reviennent dans les douze mois, vous nous appelez et nous revenons. Vous n’avez pas à prouver où se trouve le nid ni à deviner ce qui a résisté : cette recherche nous appartient.',
        '**Côté face**, une garantie ne remplace pas une réparation. Un seuil fendu, un poteau pourri, une haie qui pousse contre le crépi restent des invitations. Nous vous les montrons le jour de la visite, afin que rien de tout cela ne demeure caché.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, bureaux et immeubles de Châtillon : inspecter les coulisses',
      intro: 'Le client voit la salle, l’occupant voit le hall. Les fourmis, elles, connaissent la réserve. L’Insee recense à Châtillon **deux hôtels**, soit 174 chambres, auxquels s’ajoutent commerces, bureaux et copropriétés.',
      items: [
        { t: 'Restaurants, boulangeries, épiceries', x: 'Pieds d’étagères, dessous de comptoir, arrivée d’eau : nous passons par l’arrière, en dehors du service. L’attestation accompagne les documents exigés par le règlement (CE) 852/2004.' },
        { t: 'Hôtels', x: 'Têtes de lit, coffrages de salle de bains, office d’étage. Une chambre signalée s’inspecte avec celles qui partagent ses tuyaux.' },
        { t: 'Bureaux et ateliers', x: 'Tisanerie, local d’entretien, passages de câbles. Prévoyez la clé des placards techniques, sans quoi la moitié de la visite se fait devant une porte close.' },
        { t: 'Syndics, bailleurs, foyers et Ehpad', x: 'Quand la pharaon est en cause, un logement isolé dit peu de choses. Nous conseillons d’examiner la colonne entière avant de choisir l’étendue du traitement.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Châtillon : cinq endroits à regarder, justement parce qu’on les oublie',
      items: [
        { t: 'Le dessus des meubles hauts', x: 'Un sachet de bonbons d’un ancien anniversaire peut y dormir depuis des mois. Montez sur un tabouret une fois par saison.' },
        { t: 'L’arrière du réfrigérateur', x: 'Miettes et gouttes s’y rassemblent. Aspirez, puis vérifiez le trou du tuyau ou du câble.' },
        { t: 'Le dessous des pots', x: 'Une soucoupe sale et une terre tassée forment un petit monde à part. Lavez l’une, changez l’autre.' },
        { t: 'Le bas des boiseries dehors', x: 'La peinture fait illusion. Appuyez avec l’ongle ou un tournevis aux endroits qui touchent la terre.' },
        { t: 'Le joint sous la porte', x: 'Couchez-vous au sol, lumière éteinte côté intérieur : le jour qui filtre dessine l’entrée à combler.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Châtillon (92320) : quand ce qui était caché se montre d’un coup',
      paras: [
        'Des dizaines d’ailées sortent d’une plinthe, une file apparaît dans la chambre d’un nourrisson, un commerçant découvre une réserve touchée avant l’ouverture. Dans une **urgence** de ce type, composez le **07 68 07 72 19**. Nous répondons en semaine comme le week-end et fixons avec vous le premier créneau possible.',
        'Fermez la porte, mettez un linge en bas, écartez aliments et enfants. Ne vaporisez rien dans la fente : l’**exterminateur** a besoin de savoir d’où elles sortent pour choisir son traitement. Un aspirateur suffit pour les ailées déjà posées ; videz ensuite le sac dehors. Le traitement du nid viendra après, une fois son accès repéré.',
      ],
    },
    mairieNote: 'La mairie de Châtillon ne se déplace pas pour des fourmis dans un appartement : le bailleur, le syndic ou vous-même restez les premiers décideurs. Si l’état général du logement inquiète et que vos courriers restent sans effet, elle pourra vous indiquer le service à saisir.',
  },
}

export default fiche
