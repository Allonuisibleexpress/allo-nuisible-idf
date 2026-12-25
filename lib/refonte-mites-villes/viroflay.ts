// Mites à Viroflay (25/12/2026). Angle : les deux versants. La ville tient entre un coteau au soleil et un coteau à l’ombre ; un logement a lui aussi son versant tiède et clair (la cuisine) et son versant sombre (la penderie, le tapis), et chaque mite a choisi le sien.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/viroflay.txt et Insee (RP 2023) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78686', 'Viroflay')
const INSEE = { label: 'Insee, comparateur de territoires, Viroflay (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-78686' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Viroflay s’étire au fond d’une vallée, un coteau en plein soleil d’un côté, un coteau à l’ombre de l’autre. Votre logement a aussi ses deux versants : la cuisine tiède où prospère la mite des provisions, le recoin sombre où la mite des vêtements ronge la laine. Dites-nous de quel côté vous les voyez, nous savons par où monter.',
  societe: {
    titre: 'Société de désinsectisation à Viroflay (78220) : un logement, deux versants, deux mites',
    paras: [
      'Au nord, la pente de Fausses-Reposes regarde le midi ; au sud, celle de la forêt de Meudon lui tourne le dos. La végétation n’y est pas la même, et les mites obéissent à une logique voisine. La **mite alimentaire** a besoin de chaleur pour devenir papillon et de grain pour grandir. La **mite des vêtements** fuit la clarté et s’enfonce dans la laine. Notre **société de désinsectisation** commence par situer le problème sur l’un ou l’autre versant.',
      'La méthode en dépend. Côté tiède, on ouvre des paquets, on inspecte le voisinage du four et du radiateur, on lève les yeux vers le plafond. Côté sombre, on retourne un tapis, on déplie un manteau, on éclaire le bas d’une armoire. Viroflay compte **8 100 logements**, pour les deux tiers des appartements (Insee, 2023) : les deux pentes n’y sont parfois séparées que par un couloir.',
      'Les techniciens, titulaires du **Certibiocide**, viennent de Saint-Maurice tous les jours, week-end compris. Pour d’autres visiteurs, deux pages complètent celle-ci : la [dératisation à Viroflay](/deratisation/viroflay), si des emballages sont rongés, et les [punaises de lit à Viroflay](/punaises-de-lit/viroflay), si vous vous grattez au réveil.',
    ],
  },
  chiffres: [
    { valeur: '4 955', texte: 'habitants par km² à Viroflay, une densité élevée pour une commune dont près de 40 % du territoire est boisé : les logements se serrent au fond de la vallée.', source: GEO },
    { valeur: '20 °C', texte: 'environ : la température à partir de laquelle la mite alimentaire donne des papillons. Une cuisine chauffée les laisse donc naître en plein hiver.', source: WIKI_PLODIA },
    { valeur: '28 °C', texte: 'la chaleur qui convient le mieux aux larves de la mite des vêtements : de quoi surveiller la penderie collée à une conduite de chauffage.', source: WIKI_TINEOLA },
    { valeur: '48,1 %', texte: 'des ménages de Viroflay occupent leur logement depuis dix ans ou plus : assez pour qu’un placard ait son versant oublié.', source: INSEE },
  ],
  quartiers: {
    titre: 'Mites à Viroflay : du fond de vallée aux lisières, où se tient chaque espèce',
    intro: 'La route de Paris à Versailles suit le creux, les maisons grimpent de part et d’autre, les voies ferrées enjambent le tout. Cinq secteurs, cinq façons de se tromper de côté.',
    zones: [
      {
        nom: 'Le fond de vallée et l’avenue du Général-Leclerc',
        texte: 'Le ru qui coulait ici est enterré, la grande route est restée, avec ses immeubles et ses commerces. En appartement, la cuisine donne parfois dans le séjour, sans porte : le papillon né d’un paquet de riz traverse la pièce et se pose près du dressing, ce qui fait accuser à tort les pulls. Regardez l’aile avant de vider l’armoire. Deux couleurs, c’est la cuisine ; un doré uni, c’est la laine.',
      },
      {
        nom: 'Les arcades du viaduc et la Rive-Droite',
        texte: 'La gare de **Rive-Droite** dessert le nord de la ville, au pied du coteau ensoleillé. Dans un logement dont la cuisine reçoit le soleil de l’après-midi, une étagère au-dessus de la plaque réunit les conditions que recherche la **mite alimentaire** : de la chaleur, de la farine, du calme. Nous conseillons de déplacer les denrées sèches vers le mur le plus frais, en bocaux, et nous traitons les trous de l’ancienne étagère.',
        photo: photoVille('viroflay', 'arcades.jpg', 'Les arcades en pierre du viaduc ferroviaire de Viroflay', 'Les **arcades de Viroflay** : dans une cuisine tiède, la farine rangée au-dessus de la plaque attire la mite alimentaire.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Viroflay_Arcades3.jpg'),
      },
      {
        nom: 'La Rive-Gauche et ses résidences',
        texte: 'Trains, RER et tramway se croisent à la **gare de Rive-Gauche**. Aux alentours, les résidences disposent de caves et de parkings où l’obscurité est totale, versant sombre par excellence. Un tapis debout contre un mur, une malle de manteaux, une poussette garnie d’une peau de mouton : si votre cave en contient, une visite à la lampe s’impose avant d’accuser la chambre. Nous l’incluons dans la recherche dès que vous en avez une.',
        photo: photoVille('viroflay', 'gare-rive-gauche.jpg', 'La façade de la gare de Viroflay-Rive-Gauche', 'La **gare de Viroflay-Rive-Gauche** : dans une cave de résidence, un tapis de laine passe l’année dans le noir, à la merci des larves.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Viroflay-Rive-Gauche_02.jpg'),
      },
      {
        nom: 'Saint-Vigor et les rues de maisons',
        texte: 'Une maison a davantage de versants qu’un appartement : combles sous les tuiles, côté sud ; sous-sol enterré dans la pente, côté nord. Les premiers peuvent cacher un **nid d’oiseau vide**, dont les plumes alimentent la mite des lainages. Le second accueille volontairement ou non des croquettes, des graines, un vieux fauteuil. Le technicien fait le tour des deux, puis relie ce qu’il y trouve à ce que vous voyez dans les étages.',
        photo: photoVille('viroflay', 'saint-vigor.jpg', 'Le pavillon Saint-Vigor à Viroflay, entouré de verdure', 'Le **pavillon Saint-Vigor** : dans une maison voisine, on inspecte les combles et le sous-sol avant de traiter la penderie.', 'Peter Potrowl', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Viroflay_-_Pavillon_Saint-Vigor_-_1.jpg'),
      },
      {
        nom: 'Les lisières de Fausses-Reposes et de Meudon',
        texte: 'Ici, la rue s’arrête et la forêt commence. Quand on nourrit les oiseaux depuis une terrasse, le **sac de graines** se garde plutôt à l’abri du gel, donc dans la maison ou le garage. C’est l’un des aliments préférés de la mite des provisions selon l’université du Kentucky. Un bidon métallique à joint, sur le sol froid du garage, vaut mieux qu’un sac plié près du chauffe-eau.',
        photo: photoVille('viroflay', 'foret.jpg', 'La forêt de Fausses-Reposes en hiver à Viroflay', 'La **forêt de Fausses-Reposes** : les graines destinées aux oiseaux se gardent en bidon fermé, loin de la cuisine.', 'Loup2020', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:For%C3%AAt_de_Fausses-Reposes_%C3%A0_Viroflay_-_Hiver.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Viroflay : côté cuisine, côté penderie, quatre images pour trancher',
    intro: 'Deux photos pour le versant tiède, deux pour le versant sombre. Si votre insecte ne ressemble à aucune, envoyez-nous un cliché : il y a d’autres petits papillons et d’autres mangeurs de laine.',
    items: [
      {
        nom: 'Versant tiède : la pyrale des fruits secs',
        texte: 'Sur un mur blanc, on dirait une écharde bicolore : **claire près de la tête**, **cuivre rouge vers la pointe**. On la remarque le soir, dans la pièce éclairée. Sa présence n’abîme rien par elle-même. Elle annonce qu’une ponte, jusqu’à **300 œufs**, a eu lieu ou va avoir lieu près d’une denrée sèche.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée : pointe d’aile cuivrée, base gris clair, un signe distinctif visible à l’œil nu.' },
      },
      {
        nom: 'Versant tiède, plus tard : le papillon tombé',
        texte: 'Dans le globe d’une lampe ou au fond du tiroir à épices, on retrouve l’insecte sec. Observez ses voisins : une **toile fine** dans le sachet, une poudre qui forme des paquets, une larve pâle, parfois **rosée**, en route vers le haut du mur. La dépouille donne le nom, la toile désigne l’adresse.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** : le contraste des ailes persiste, ce qui permet encore de l’identifier.' },
      },
      {
        nom: 'Versant sombre : la mite des vêtements',
        texte: 'Elle est plus petite, **7 à 10 mm**, et d’une seule teinte, celle de la paille. Écartez deux vestes : elle court se cacher au lieu de s’envoler vers la fenêtre. Elle ne se nourrit pas à l’état adulte. En revanche, chacune de ses larves peut passer **un mois à deux ans** dans l’épaisseur d’un lainage.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclat doré qui disparaît dans le pli dès qu’on allume.' },
      },
      {
        nom: 'Versant sombre, la preuve : le tissu creusé',
        texte: 'Le poil du tissu est tondu, la trame apparaît, puis un trou se forme. À la loupe, on distingue des **grains de la couleur du fil**, qui sont des crottes, et des **étuis soyeux** collés dans une couture. Les larves suivent la transpiration : encolure, aisselle, poignet. Des mues poilues sans trace de soie dénoncent plutôt un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué** : les larves ont tondu la surface avant de percer la trame.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites changent de versant dans un logement viroflaysien',
    paras: [
      'Le vocabulaire entretient la confusion. On dit « mites » pour les deux, on achète un produit pour l’une et l’on souffre de l’autre. Or **aucune ne mange à la table de sa cousine** : la larve de cuisine n’attaque pas un pull, celle de la penderie ne touche pas à la semoule. Vous pouvez voir un papillon alimentaire dans une chambre, il y est seulement de passage.',
      'Le chauffage efface les saisons. Dehors, un coteau reste à l’ombre quand l’autre prend le soleil ; dedans, le thermostat maintient une douceur constante. La **mite alimentaire** s’y reproduit en décembre comme en juin. Une cuisine sans fenêtre, un placard qui longe un tuyau d’eau chaude, le dessus d’un réfrigérateur forment de petits coteaux exposés au sud, douze mois sur douze.',
      'L’ombre, elle, s’accumule avec les années. Viroflay possède un parc de tous les âges, dont **plus d’un quart** des résidences principales bâties avant 1946 (Insee, 2023). Dans un logement ancien, un placard profond, une alcôve ou une cave creusée dans la pente conservent ce que l’on n’éclaire plus. Le vieux fauteuil, le chapeau de feutre, l’écharpe tombée derrière une étagère : ce sont des réserves, au sens propre, pour les larves.',
      'Reste la circulation entre les deux. Un manteau humide mis à sécher près du four, puis rangé tel quel ; un panier de croquettes posé dans la penderie faute de place ; un tapis de cuisine en laine. En mélangeant les versants, on invite les deux espèces au même endroit. Séparer les matières est une mesure simple, et le **traitement** en devient plus court.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Viroflay (78220) : l’itinéraire, d’une pente à l’autre',
    etapes: [
      { t: 'Le repérage à distance', x: 'Une photo du papillon, une autre de la pièce, l’orientation si vous la connaissez. Nous vous répondons avec un nom d’insecte et un montant, **dès 120 € TTC** pour la cuisine ou la penderie. Plusieurs pièces, une boutique, un restaurant : le devis est établi à part ([consulter les prix](/tarifs/mites)).' },
      { t: 'La montée côté tiède', x: 'Si l’espèce est alimentaire, le technicien part des points de chaleur : four, réfrigérateur, chaudière, conduite. Il ouvre les denrées qui les entourent, sonde les perforations des meubles, puis examine le haut des murs, où les larves vont tisser leur cocon.' },
      { t: 'La descente côté sombre', x: 'Si l’espèce est textile, il commence par ce qui est loin des fenêtres : bas d’armoire, dessous de lit, revers de tapis, cave. L’**aspiration** puis la **vapeur sèche** nettoient les supports. L’**insecticide**, quand il est utile, se limite aux fentes et n’atteint ni linge ni nourriture.' },
      { t: 'Le belvédère', x: 'Une fois le foyer supprimé, on prend du recul. Des **plaquettes à phéromones** renseignent sur les mâles qui restent, une feuille de consignes reprend ce qui doit être lavé ou refroidi. La **garantie d’un an** permet un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Viroflay (78220) : cinq erreurs de versant, à titre d’exemple',
    cas: [
      { t: 'On vide le dressing, la source est dans la cuisine', x: 'Situation type : trois papillons dans la chambre, tout le linge lavé, et rien ne s’arrête. L’aile photographiée porte bel et bien deux couleurs. La piste mène à un sachet de noisettes ouvert, au-dessus du four. Nettoyage du meuble, traitement des fentes, et le dressing est innocenté.' },
      { t: 'On jette la farine, la source est sous le tapis', x: 'À l’inverse, imaginons un papillon doré vu près du plan de travail. Les bocaux sont intacts. Le tapis du séjour, lui, présente des fils de soie sous le bahut. Aspirer l’envers, passer la vapeur, traiter la plinthe : la cuisine n’avait rien à se reprocher.' },
      { t: 'La penderie adossée à la salle de bains', x: 'Un mur chaud, un placard fermé, des costumes serrés. Dans ce cas de figure, les larves disposent à la fois de l’ombre et de la tiédeur. Nous sortons les vêtements un par un, nous orientons vers le pressing ce qui le supporte et nous traitons le fond du placard.' },
      { t: 'Le studio loué, versant unique', x: 'Imaginons vingt mètres carrés, où un paquet de pâtes voisine avec un bonnet de laine. Les deux espèces peuvent s’y croiser. L’ordre compte alors plus que la place : denrées dans une caisse étanche, lainages dans une autre, puis un seul passage pour toute la pièce.' },
      { t: 'La boutique de l’avenue', x: 'Pour un commerce de bouche ou de vêtements, l’arrière-boutique combine parfois chaleur d’un moteur et obscurité. Le technicien vient avant l’ouverture, écarte les lots atteints avec le responsable, traite les plinthes et laisse une attestation avec la carte des pièges.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Viroflay : occupant, bailleur ou copropriété, de quel côté penche la note ?',
    paras: [
      'Près de **63 %** des ménages viroflaysiens possèdent leur logement (Insee, 2023) : pour eux, la question est vite tranchée à l’intérieur de l’appartement. Un locataire assume lui aussi, en général, un traitement rendu nécessaire par ses courses ou par ses vêtements.',
      'La balance s’inverse si l’infestation était installée à la remise des clés. Louer un logement exempt de nuisibles et de parasites est une obligation du bailleur, posée par l’article 6 de la loi du 6 juillet 1989 et reprise dans les critères de décence. Agissez vite : quelques jours après l’entrée, un papillon peut encore être attribué à l’occupant précédent, six mois plus tard c’est bien plus discutable.',
      'En copropriété, un nid sous la toiture commune ou un local partagé rempli de vieux tapis concerne le **syndic**. Une désinsectisation des parties communes fait partie des dépenses que le propriétaire bailleur peut répercuter sur ses locataires. Notre compte rendu précise de quel côté se trouvait le foyer ([le guide complet sur la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Ma cuisine est plein sud à Viroflay : est-elle plus exposée aux mites ?', a: 'L’exposition ne crée pas l’infestation, il faut un aliment contaminé. Mais une pièce chaude raccourcit le cycle de la mite alimentaire, qui peut se boucler en **25 jours** environ. Rangez farine, semoule et fruits secs sur le mur le plus frais et contrôlez-les plus régulièrement l’été.' },
    { q: 'Et une maison côté forêt de Meudon, plus à l’ombre, est-elle à l’abri ?', a: 'Non. L’ombre convient à la **mite des vêtements**, qui craint la lumière et non la fraîcheur du quartier. À l’intérieur, le chauffage compense de toute façon l’orientation. Ce sont les lainages immobiles et les placards peu ouverts qui font la différence.' },
    { q: 'Combien faut-il prévoir pour un traitement anti-mites à Viroflay ?', a: 'Le premier prix est de **120 € TTC**, pour une cuisine ou une penderie. Au-delà d’une pièce, ou pour un professionnel, nous rédigeons un devis gratuit. Retrouvez les cas courants sur notre page [prix du traitement des mites](/tarifs/mites).' },
    { q: 'J’ai vu un papillon dans la chambre et un autre dans la cuisine : ai-je les deux espèces ?', a: 'Peut-être, mais commencez par comparer leurs ailes. Deux papillons bicolores signalent un seul foyer, en cuisine, dont les adultes se promènent. Si l’un est entièrement doré, il faut chercher aussi du côté des lainages. Notre guide [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à trancher.' },
    { q: 'Ma cave près de la gare Rive-Gauche contient des tapis : que vérifier ?', a: 'Déroulez-les à la lumière du jour, hors du logement. Regardez les bords et l’envers : fils de soie, zones rasées, petites crottes. Un tapis intact se nettoie puis s’emballe dans une housse étanche. Un tapis attaqué reste où il est, sous plastique, jusqu’à notre réponse.' },
    { q: 'Les trains et le tramway peuvent-ils apporter des mites chez moi ?', a: 'Rien ne permet de l’affirmer. Le transport qui compte se fait dans vos sacs : un paquet contaminé, un vêtement d’occasion, un coussin offert. Examinez ce que vous rapportez au moment où vous le déballez, surtout s’il doit dormir longtemps dans un placard.' },
    { q: 'Je fais sécher des bouquets et des champignons cueillis en forêt : dois-je m’inquiéter ?', a: 'Les **fleurs séchées** figurent parmi les supports possibles de la mite alimentaire. Pour toute denrée séchée à la maison, la prudence est la même : un bocal à joint, une date, un coup d’œil de temps en temps. Un décor poussiéreux dont les tiges portent des fils se jette.' },
    { q: 'Pourquoi trouver des larves au plafond alors que mes placards sont en bas ?', a: 'Parce qu’elles montent. Une fois nourrie, la larve quitte l’aliment et cherche un angle entre mur et plafond pour y tisser son cocon. L’enlever règle le sort de celle-là. La denrée qui l’a nourrie, elle, reste la vraie cible du traitement.' },
    { q: 'Une armoire de famille en bois de cèdre protège-t-elle mes pulls ?', a: 'Pas réellement. L’université du Kentucky juge le cèdre **rarement efficace** contre les mites des vêtements. L’odeur donne confiance, les larves restent. Un pull lavé, sec, enfermé dans une housse étanche est mieux défendu que dans la plus belle des armoires.' },
    { q: 'Faut-il éclairer la penderie pour éloigner les mites ?', a: 'La mite des vêtements fuit la lumière, mais une ampoule ne tue ni œuf ni larve, et l’insecte se réfugie dans le pli voisin. L’éclairage sert surtout à voir. Ouvrez, sortez, secouez dehors, aspirez : ce dérangement régulier lui convient bien moins qu’une lampe.' },
    { q: 'Comment venir à bout des mites sur un manteau de fourrure ?', a: 'Pas de vapeur, pas de spray. La fourrure se confie à un nettoyage adapté ou se met au froid, dans un sac étanche, au moins **deux semaines entre −18 et −20 °C**. L’armoire, elle, reçoit son traitement pendant ce temps. Ne remettez le manteau en place qu’après.' },
    { q: 'Les mites sont-elles un risque pour un bébé qui rampe sur le tapis ?', a: 'Elles ne piquent pas et ne transmettent pas de maladie connue. Une réaction allergique à la mite des vêtements reste possible. Signalez la présence d’un jeune enfant dès l’appel : nous privilégions alors l’aspiration et la vapeur, et nous vous indiquons quand la pièce redevient disponible.' },
    { q: 'Dois-je jeter des pâtes fermées restées à côté d’un paquet infesté ?', a: 'Un carton ou un film fin ne sont pas une barrière sûre. Transvasez le contenu dans un saladier clair et cherchez des fils, des grumeaux, une larve. S’il n’y a rien, passez-le en bocal et regardez-le de nouveau la semaine suivante. Au moindre voile de soie, sac fermé et poubelle extérieure.' },
    { q: 'Un sac de graines suspect peut-il être sauvé ?', a: 'S’il est petit, oui : **quatre jours au congélateur à −18 °C**, selon l’université du Kentucky. Un gros sac se remplace. Dans les deux cas, le contenant suivant doit fermer vraiment.' },
    { q: 'Les pièges collants que j’ai achetés se remplissent : est-ce bon signe ?', a: 'C’est un signe de présence. Ils ne retiennent que des **mâles**, tandis que les femelles pondent toujours. Notez l’endroit où ils se remplissent le plus vite, l’information nous sera précieuse, et faites chercher la denrée ou le lainage qui alimente la série.' },
    { q: 'Traitez-vous un appartement occupé, sans que je doive partir plusieurs jours ?', a: 'Oui. L’aspiration, la vapeur sèche et le tri n’imposent pas de quitter les lieux. Quand un insecticide est posé dans les fentes, le technicien vous communique le temps d’attente propre à la pièce traitée, et le reste du logement demeure utilisable.' },
    { q: 'La vapeur sèche fonctionne-t-elle sur un vieux tapis ?', a: 'Elle convient aux fibres qui la supportent, après un essai dans un angle. Sur une teinture instable ou une soie, nous choisissons le froid ou l’aspiration répétée des deux faces. Le traitement porte ensuite sur la zone du sol qu’il recouvrait.' },
    { q: 'Pouvez-vous intervenir le dimanche en cas d’urgence mites à Viroflay ?', a: 'Oui, l’équipe travaille sept jours sur sept, et le prix ne change pas le week-end. Une cuisine de restaurant ou un lainage de valeur passent avant un papillon isolé. Expliquez-nous la situation, nous vous disons honnêtement si elle peut attendre.' },
    { q: 'Quelles communes voisines de Viroflay sont couvertes ?', a: 'Quatre communes limitrophes ont leur page : [Chaville](/mites/chaville), [Vélizy-Villacoublay](/mites/velizy-villacoublay), [Versailles](/mites/versailles) et [Ville-d’Avray](/mites/ville-d-avray), même si l’on ne rejoint cette dernière que par les bois. Toute la région est présentée sur la page [anti-mites](/services/mites).' },
    { q: 'Que dire au téléphone pour gagner du temps ?', a: 'Trois informations : la pièce, la couleur de l’aile, ce que vous avez déjà jeté ou lavé. Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp. L’**exterminateur** vous donne une première consigne tout de suite et un devis gratuit après vos photos.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Viroflay', 'relief, coteaux et ensoleillement, forêts, gares, ancienne route nationale'),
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
      titre: 'Se débarrasser des mites à Viroflay (78220) : sept repères pour choisir le bon versant',
      points: [
        '**Aile à deux tons** : inspectez la cuisine, et d’abord ses coins chauds.',
        '**Aile dorée unie** : inspectez la laine, et d’abord ses coins sombres.',
        '**Une pièce traitée dès 120 € TTC**, devis gratuit pour le reste ([grille des prix](/tarifs/mites)).',
        '**Un papillon voyage**, sa larve non : la pièce où il vole n’est pas toujours la bonne.',
        '**Vapeur et aspiration** en premier, traitement insecticide dans les seules fentes, si nécessaire.',
        '**Deux semaines de grand froid** pour un textile, quatre jours pour un petit sac de graines.',
        '**Urgence** : appel possible sept jours sur sept, garantie de douze mois après le traitement.',
      ],
    },
    barometre: 'Températures, pontes, durées : nous n’avançons aucun nombre sans son origine, listée en fin de page. Pour le versant tiède, voyez [les mites de cuisine, de l’achat au traitement](/blog/mites-alimentaires-cuisine) ; pour le versant sombre, [les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Papillon, coléoptère, simple moucheron ? Avant de choisir un versant, comparez votre photo à celles de l’outil [identifier un nuisible](/identifier-nuisible). C’est gratuit et cela évite un appel inutile.',
    methodes: {
      titre: 'Quel traitement pour l’élimination des mites selon l’endroit : chaud, froid, clair ou sombre',
      intro: 'Nous possédons tout le matériel et nous l’accordons au support. Une fente derrière un four ne se traite pas comme un châle.',
      items: [
        { t: 'La lampe et l’aspirateur', x: 'La première révèle, le second retire. Trous d’étagère, glissières, plinthes, franges de tapis : l’embout étroit y récupère ce que le chiffon laisse derrière lui.' },
        { t: 'La vapeur sèche, du côté sombre comme du côté tiède', x: 'Un jet chaud et peu mouillant détruit œufs et larves au contact. Il ne protège pas pour la suite, c’est pourquoi nous l’associons toujours à la suppression du foyer.' },
        { t: 'Le froid, pour ce que la chaleur abîme', x: 'Soie, cachemire, plume, feutre : emballés sans fuite, puis laissés au moins deux semaines à la température voulue. La patience remplace le produit.' },
        { t: 'L’insecticide, au pinceau plutôt qu’au nuage', x: 'Un dépôt mince dans une rainure atteint les larves en déplacement. Pas de brouillard dans la pièce, rien sur les denrées, le linge ou le matelas.' },
        { t: 'Les phéromones, pour lire la pente', x: 'Des captures qui baissent annoncent la fin, des captures qui montent obligent à repartir en recherche. C’est un indicateur, jamais un remède.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société contre les mites à Viroflay : ce que vous y gagnez',
      items: [
        { t: 'Le bon côté du premier coup', x: 'Confondre les espèces coûte un week-end de lessive. Une photo et quelques questions évitent cet aller-retour.' },
        { t: 'Un prix stable', x: 'Dès 120 € TTC, le même le mardi matin et le dimanche soir. Il vous est confirmé avant le déplacement.' },
        { t: 'Une visite des extrêmes', x: 'Combles et cave sont examinés quand ils existent, parce que les pièces de vie ne racontent que la moitié de l’histoire.' },
        { t: 'Des produits maniés avec retenue', x: 'Le Certibiocide impose de savoir quand s’en passer. Nous vous expliquons chaque application, avant et non après.' },
        { t: 'Un passage discret', x: 'Dans une ville où les façades se touchent, un véhicule banalisé peut être demandé lors de la prise de rendez-vous.' },
        { t: 'Un écrit en fin de visite', x: 'Attestation pour le bailleur, le syndic ou un contrôle d’hygiène, avec l’espèce identifiée et les zones traitées.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Viroflay : que faire de chaque côté du logement ?',
      faire: [
        'Côté cuisine, réunir les **denrées ouvertes** sur une table et les examiner une à une.',
        'Côté chambre, mettre chaque **lainage percé** dans son propre sac.',
        'Relever la **pièce la plus chaude**, elle nous aide à estimer la durée du cycle.',
        'Aspirer les **angles du plafond**, puis sortir le sac de l’appareil.',
        'Garder **un spécimen** entre deux morceaux de ruban adhésif transparent.',
      ],
      eviter: [
        'Faire sécher un manteau taché de **sueur** puis le ranger sans lavage.',
        'Diffuser un **aérosol** au-dessus du plan de travail.',
        'Déplacer les **croquettes** dans la penderie pour libérer la cuisine.',
        'Croire l’affaire finie après **trois jours** sans papillon.',
        'Monter un tapis de cave dans le **salon** pour mieux le regarder.',
      ],
      note: 'Vos lainages sont troués sans aucune trace de soie ni papillon doré ? Un autre insecte s’en nourrit : faites connaissance avec [l’anthrène des tapis et des musées](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Viroflay, un studio près des gares et une maison en lisière ne demandent pas le même temps. L’estimation part de vos photos, elle tient compte de l’espèce, du nombre de pièces et des textiles à ménager.',
    garantie: {
      titre: 'Les mites reviennent à Viroflay ? Douze mois de garantie, quel que soit le versant',
      paras: [
        'Côté cuisine, comptez avec les retardataires : un cocon tissé la veille du traitement donnera encore son papillon. Leur nombre doit diminuer d’une semaine à l’autre. Côté penderie, le silence peut durer plus longtemps, puisque certaines larves se développent sur plusieurs saisons.',
        'La garantie couvre **un an** entier. Une nouvelle toile dans un paquet, un trou récent dans un pull que vous saviez intact : envoyez-nous l’image. Nous reprenons l’enquête, si besoin sur l’autre versant, et nous retraitons ce qui doit l’être.',
      ],
    },
    pros: {
      titre: 'Commerces et bureaux de Viroflay : protéger un stock, une cuisine, une moquette',
      intro: 'La ville aligne ses commerces le long de la route de Paris à Versailles et accueille des entreprises. Nous adaptons l’horaire au vôtre ([espace professionnels](/professionnels)).',
      items: [
        { t: 'Métiers de bouche', x: 'Le règlement (CE) n° 852/2004 oblige à empêcher l’entrée et l’installation des nuisibles. Nous contrôlons les réserves de farine, de fruits secs et de cacao, puis nous documentons chaque passage.' },
        { t: 'Prêt-à-porter, pressing, retouche', x: 'Les vêtements en attente sont les plus fragiles. Examen des portants, de la réserve et des cartons de retours, puis traitement des plinthes après la fermeture.' },
        { t: 'Bureaux et salles de réunion', x: 'Une moquette de laine sous une armoire basse, un coin café avec des biscuits : les deux versants dans une seule pièce. Intervention possible le samedi.' },
        { t: 'Gestionnaires et syndics', x: 'Pour des caves ou des combles communs, nous établissons un état des lieux, un devis et une attestation utilisable en assemblée générale.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des mites à Viroflay : cinq réglages durables',
      items: [
        { t: 'Refroidir le garde-manger', x: 'Éloignez les denrées sèches du four et du réfrigérateur. Un placard frais ralentit un cycle, un bocal étanche l’enferme.' },
        { t: 'Mettre de l’air dans la penderie', x: 'Des vêtements serrés créent des plis sombres. Espacez-les, sortez les lainages de temps en temps et brossez-les dehors.' },
        { t: 'Laver ce qui a été porté, même une heure', x: 'Une trace de transpiration suffit à désigner un pull aux femelles. Il se range propre, sec et sous housse.' },
        { t: 'Tenir les deux mondes séparés', x: 'Ni biscuits dans la chambre, ni lainages dans la cuisine : si une espèce s’installe, elle ne brouille plus la recherche de l’autre.' },
        { t: 'Visiter les bouts du logement', x: 'Combles et cave, deux fois par an, avec une bonne lampe. Un nid vide, une malle, un sac de graines : on règle en cinq gestes ce qui prendrait un traitement complet.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Viroflay (78220) : appelez avant que la pente ne s’accentue',
      paras: [
        'Un nuage de papillons à l’ouverture d’un placard, un tapis ancien qui perd ses franges, une inspection sanitaire annoncée : chacune de ces situations justifie une **urgence**. Nous y répondons le soir et le week-end, sans majoration.',
        'Un message au **07 68 07 72 19** avec une photo et le nom de la pièce suffit pour lancer la recherche. Vous recevez les premières consignes, un prix, puis un créneau pour Viroflay.',
      ],
    },
    mairieNote: 'Les mites d’un appartement viroflaysien ne sont pas du ressort de la **mairie**, sauf logement insalubre signalé au service d’hygiène. Le **syndic** répond des combles et des caves communes, le **bailleur** de l’état du logement au moment de la location.',
  },
}

export default fiche
