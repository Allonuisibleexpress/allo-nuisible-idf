// Mites à Alfortville (25/12/2026). Angle : une ville entièrement inondable, où l’on range en hauteur ; garde-manger, dessus d’armoire, bail en location.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/alfortville.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94002', 'Alfortville')
const WIKI_VILLE = wiki('Alfortville', 'confluent, zone inondable, logements en 2020, quartiers')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'À Alfortville, entre Seine et Marne, on évite de laisser ses affaires au sous-sol : valises, couvertures et réserves de riz finissent au-dessus des placards, au chaud et dans l’oubli. Les mites n’en demandent pas davantage. Nous repérons ce qui les nourrit, nous l’éliminons, et nous traitons autour.',
  societe: {
    titre: 'Votre société de désinsectisation à Alfortville (94140) contre les mites de cuisine et de penderie',
    paras: [
      'Une bande de terre entre deux cours d’eau et une voie ferrée : Alfortville loge **45 531 habitants** sur **3,67 km²** (Insee). Toute la commune est classée en **zone inondable** depuis les années 2010 (Wikipédia). Si cela vous a poussé à ranger vos réserves en hauteur, regardez-y de plus près : le haut d’un placard est tiède, sombre, et l’on n’y regarde qu’une fois par an.',
      'Dans le garde-manger, cela profite à la **mite alimentaire** : un paquet de boulgour repoussé au fond, une boîte de noix de l’hiver dernier. Sur l’armoire, cela profite à la **mite des vêtements** : une couette en plume, une valise de pulls. Le travail d’une **société de désinsectisation** consiste d’abord à faire redescendre tout cela, à le regarder sous une bonne lampe, puis à décider du traitement.',
      'Nos techniciens **Certibiocide** arrivent de **Saint-Maurice**, sur l’autre rive de la Marne. Du lundi au dimanche, tôt ou tard, le tarif ne varie pas. Une précision utile : si ce sont de petits insectes ronds sur le rebord de la fenêtre et des larves poilues dans la laine, vous avez affaire à l’[anthrène à Alfortville](/anthrenes/alfortville), pas à une mite.',
    ],
  },
  chiffres: [
    { valeur: '30,6 %', texte: 'des Alfortvillais étaient propriétaires de leur logement en 2020 : ici, une affaire de mites se règle donc d’abord entre locataire et bailleur.', source: WIKI_VILLE },
    { valeur: '12 401', texte: 'habitants par km² à Alfortville : une cuisine infestée a des voisines de tous les côtés.', source: GEO },
    { valeur: '20 °C', texte: 'le seuil approximatif à partir duquel la mite alimentaire devient papillon : un haut de placard l’atteint même en janvier.', source: WIKI_PLODIA },
    { valeur: '2 semaines', texte: 'au minimum, entre −18 et −20 °C et sous emballage étanche, pour assainir un textile par le froid.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Alfortville, du confluent au Port-à-l’Anglais',
    intro: 'La ville est tout en longueur, 4,5 km du nord au sud. En la remontant, on croise des immeubles récents, des cités de brique, des tours et des maisons de meulière. À chaque bâti, son étagère du haut.',
    zones: [
      {
        nom: 'Le confluent : appartements d’eau et de bureaux',
        texte: 'À la pointe nord, là où la **Marne** rejoint la Seine, les logements côtoient des immeubles de bureaux. Peu de caves, des celliers sur le palier, des dressings sans fenêtre. Un **dressing fermé** réunit trois conditions qui plaisent à la mite des vêtements : le noir, le calme et des lainages serrés. Nous écartons les cintres un par un, puis nous passons les rails et le joint du sol.',
        photo: photoVille('alfortville', 'chinagora-confluent.jpg', 'Le complexe de Chinagora à la rencontre de la Seine et de la Marne', 'Le **confluent** : dans les immeubles du nord de la ville, le dressing sans fenêtre remplace la cave, et les mites s’y plaisent.', 'Benj54', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Chinagora-alfortville.jpg'),
      },
      {
        nom: 'Les cités ouvrières : murs partagés, cuisines jumelles',
        texte: 'La **villa Saint-Louis** et les rues voisines gardent leurs petites maisons de brique accolées, leurs cours communes, leurs ateliers transformés. On y vit mur contre mur, fenêtres ouvertes sur le même passage. Une **mite alimentaire** partie d’une cuisine en visite trois autres en une soirée d’été. Nous conseillons un tri simultané, porte à porte, le même week-end : c’est gratuit, et le traitement devient plus court.',
        photo: photoVille('alfortville', 'villa-saint-louis.jpg', 'Les petites maisons de brique de la villa Saint-Louis', 'La **villa Saint-Louis** : des maisons accolées, des fenêtres face à face, et des mites alimentaires qui passent de l’une à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Ouvri%C3%A8re_Villa_Saint_Louis_-_Alfortville_(FR94)_-_2021-03-05_-_1.jpg'),
      },
      {
        nom: 'Chantereine et le Grand Ensemble : rénover sans emporter les mites',
        texte: 'Ces quartiers changent : démolitions, reconstructions, relogements. Quand une famille déménage, tout voyage, y compris les œufs. Un tapis roulé, un sac de riz entamé, un meuble de cuisine démonté suffisent à recommencer l’histoire ailleurs. Avant de fermer les cartons, une heure de contrôle évite une infestation dans le nouvel appartement. Le bailleur peut nous solliciter pour plusieurs logements d’un même hall.',
        photo: photoVille('alfortville', 'allee-des-jardins.jpg', 'L’allée des Jardins, une résidence à balcons d’un côté et des tours au loin', 'L’**allée des Jardins** : lors d’un relogement, les cartons de cuisine et les tapis se contrôlent avant de changer d’adresse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Jardins_-_Alfortville_(FR94)_-_2021-03-05_-_1.jpg'),
      },
      {
        nom: 'Le centre : boulangers, chocolatiers et étages habités',
        texte: 'Autour de la mairie et des squares, le centre aligne boulangeries, chocolatiers, épiceries et supérettes. Farine, cacao, fruits secs : la carte entière de la mite alimentaire tient dans une rue. Les professionnels ont leurs procédures ; les habitants du dessus, eux, rapportent leurs achats. Transvasez dès le retour, et gardez l’emballage d’origine : le numéro de lot aide si un produit est en cause.',
        photo: photoVille('alfortville', 'square-berthelot.jpg', 'Des immeubles de brique autour de la pelouse du square Berthelot', 'Le **square Berthelot** et ses immeubles de brique : farine, cacao et noix se transvasent dès le retour des courses.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Berthelot_-_Alfortville_(FR94)_-_2021-03-23_-_1.jpg'),
      },
      {
        nom: 'Le sud et le Port-à-l’Anglais : maisons de meulière et combles',
        texte: 'Vers le **barrage-écluse**, des maisons de brique et de meulière. Leurs habitants se méfient de l’eau et montent leurs affaires sous le toit. Un comble peu isolé devient chaud l’été, et la larve de la mite des vêtements apprécie une température proche de **28 °C**. Des entrepôts de stockage existent aussi dans l’extrême sud de la ville : un garde-meuble n’arrête pas les mites si le tapis y est entré déjà habité.',
        photo: photoVille('alfortville', 'maison-meuliere-rue-du-parc.jpg', 'Une maison de brique claire sur soubassement de meulière, rue du Parc', '**Rue du Parc** : dans une maison où tout se range sous le toit, les combles se contrôlent avant l’armoire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_12_Rue_Parc_-_Alfortville_(FR94)_-_2021-01-30_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mettre un nom sur la mite d’Alfortville : quatre images à garder',
    intro: 'Montez sur un tabouret et regardez l’angle du plafond de la cuisine. Un petit cocon blanc ? C’est l’une. Rien au plafond, mais des fils sous le col d’un manteau ? C’est l’autre.',
    items: [
      {
        nom: 'La gourmande : ailes grises, bouts cuivrés',
        texte: 'Une bande grise, une bande cuivre, la séparation bien droite. La **mite alimentaire** se pose à plat contre un mur et n’en bouge plus de la journée. Elle n’a pas d’appétit particulier pour la saleté, seulement pour les denrées sèches : une cuisine briquée avec un paquet de pois chiches ouvert lui convient parfaitement. Ses œufs, **100 à 300** par femelle, sont trop petits pour être vus.',
        photo: { ...PH_PYRALE, legende: 'La **gourmande** : posée à plat, immobile, avec une limite nette entre le gris et le cuivre.' },
      },
      {
        nom: 'La gourmande, après sa mort',
        texte: 'On la retrouve sur l’étagère du haut, celle que l’on dépoussière à l’aveugle. Elle signale qu’une génération au moins est arrivée à terme. Descendez alors tout, même les boîtes en métal, et secouez chaque produit au-dessus d’un plat. Un grain qui reste collé à la paroi, une **chenille beige rosé** sous le rabat du carton : vous tenez l’aliment d’origine.',
        photo: { ...PH_PLODIA, legende: 'Trouvée sur l’**étagère du haut** : une mite alimentaire morte invite à descendre et ouvrir toutes les boîtes.' },
      },
      {
        nom: 'La discrète : un reflet d’or sous la couette',
        texte: 'Dépliez la couette rangée sur l’armoire. Quelque chose de jaune et de brillant glisse vers l’ourlet : c’est la **mite des vêtements**, longue de 7 à 10 mm. Sa vie d’adulte est courte et sans repas. Le danger vient de ses petits, qui mastiquent plume, laine et soie à l’abri d’un tube. Leur développement va d’un mois à deux ans.',
        photo: { ...PH_TINEOLA, legende: 'La **discrète** : elle ne tourne pas autour de l’ampoule, elle glisse sous l’ourlet le plus proche.' },
      },
      {
        nom: 'Son œuvre : la valise de pulls',
        texte: 'Ouvrez la valise près d’une fenêtre. Si la fibre s’effiloche en cercles irréguliers et que des grains couleur du tricot roulent au fond, les larves ont eu le temps de s’installer. Leurs places favorites : **poignets, col, dessous de bras**, là où la sueur a laissé une trace. Un jean ou une chemise en coton posés dans la même valise en sortent intacts.',
        photo: { ...PH_DEGATS, legende: 'Ce que l’on trouve dans une **valise de lainages** : fibres effilochées et grains sombres au creux de la trame.' },
      },
    ],
  },
  local: {
    titre: 'Réserves rangées en hauteur à Alfortville : pourquoi les mites y trouvent leur compte',
    paras: [
      'Le **haut du placard** est l’endroit le plus chaud d’une cuisine. L’air tiède du four et de la plaque y monte, la buée aussi. On y pose ce qui sert rarement : farine de maïs, dattes, décoration de fêtes en épis, thé offert. Une mite alimentaire qui naît là-haut a déjà tout sous la main, la denrée pour ses larves et l’angle du plafond pour les cocons. En bas, vos étagères du quotidien restent propres, ce qui trompe tout le monde.',
      'Le **dessus de l’armoire** joue le même rôle pour les textiles. La housse en plastique fin s’est fendue, le carton n’a pas de couvercle, et la poussière donne à l’ensemble un air de grenier. Pour une mite des vêtements, une couette en duvet est à la fois un toit et un repas. Les larves descendent ensuite le long du meuble et passent aux manteaux.',
      'Les **changements d’occupant** ajoutent leur part. Dans une ville où la location domine, un placard peut servir à plusieurs ménages en dix ans. Des cocons laissés dans les perforations d’une étagère n’ont pas de nom sur la boîte aux lettres. Prenez l’habitude d’inspecter le meuble de cuisine avant le premier ravitaillement, lampe rasante et aspirateur à portée de main.',
      'Un mot enfin sur l’**humidité**. Vivre près de deux rivières ne crée pas de mites : ces insectes cherchent une nourriture sèche ou une fibre animale, pas une berge. Un linge rangé humide et porteur de sueur les intéresse en revanche bien plus qu’un linge propre. Si de minuscules insectes sans ailes courent sur un mur moite, nous serons devant un autre problème, et la photo le montrera.',
    ],
  },
  intervention: {
    titre: 'Mites : notre traitement à Alfortville (94140), étagère après étagère',
    etapes: [
      { t: 'Reconnaître', x: 'WhatsApp reçoit vos photos, un technicien les lit. Mite de cuisine, mite de penderie ou sosie : vous le savez sans payer. S’il faut intervenir, le prix démarre à **120 € TTC la pièce**. Logement complet ou commerce : nous rédigeons un devis gratuit, sur la base des [prix du traitement anti-mites](/tarifs/mites).' },
      { t: 'Faire descendre', x: 'Tout ce qui dort en hauteur est mis à plat : boîtes, sacs, valises, couettes. Le tri est fait devant vous, en trois tas, à garder, à assainir, à jeter. Puis viennent les parois vides, les perforations, les corniches, les angles du plafond.' },
      { t: 'Traiter', x: 'La buse retire œufs et cocons, la **vapeur sèche** prend le relais sur les surfaces qui l’acceptent. Plumes et laines fines sont confiées au **froid**. Un **insecticide professionnel** peut être injecté dans une rainure ou derrière une corniche si des larves s’y sont réfugiées, jamais sur ce qui se mange, se porte ou touche la peau la nuit.' },
      { t: 'Contrôler', x: 'Un **piège à phéromones** est accroché en hauteur, là où l’on ne regarde pas d’ordinaire. Vous nous envoyez son image. L’année qui suit est couverte par la **garantie**, et le locataire reçoit une attestation à transmettre à son bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Alfortville (94140) : situations types, du placard au garde-meuble',
    cas: [
      { t: 'La couette sur l’armoire', x: 'Une chambre d’enfant, des trous dans les gilets, et rien dans la commode. Situation type : la source est au-dessus des yeux, dans une couette en duvet qui ne sert qu’aux invités. Elle est emballée, traitée ou jetée ; le sommet de l’armoire, ses joints et le mur sont aspirés et passés à la vapeur.' },
      { t: 'Le sac de riz de dix kilos', x: 'Acheté en grand format, rangé ouvert près du radiateur. Les larves se comptent par dizaines dans le fond. Il sort du logement en double emballage. Nous traitons ensuite l’emplacement et les angles hauts, car celles qui ont fini de manger sont déjà parties.' },
      { t: 'Le relogement en cours', x: 'Trois semaines avant la remise des clés, des papillons apparaissent. Imaginons que rien ne soit fait : le nouvel appartement serait touché dès l’ouverture des cartons. On assainit les textiles et les denrées avant le départ, et l’on repart avec des contenants fermés.' },
      { t: 'Le tapis revenu du garde-meuble', x: 'Déposé propre en apparence, récupéré dégarni. Il ne rentre pas au salon tel quel. Selon sa taille et sa valeur, il passe au froid ou à la vapeur, et la pièce qui l’a accueilli quelques jours est vérifiée.' },
      { t: 'L’atelier de chocolat ou de pâtisserie', x: 'Amandes, noisettes, pralin : la mite alimentaire s’appelle aussi pyrale des fruits secs, et ce n’est pas un hasard. Les lots sont isolés avec le chef, le laboratoire est traité vide, et chaque piège est daté pour le dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire à Alfortville : qui paie le traitement contre les mites ?',
    paras: [
      'La règle tient en une phrase : **le bailleur répond de ce qui existait à votre arrivée, vous répondez de ce qui est venu avec vous**. La loi du 6 juillet 1989 (article 6) interdit de remettre un logement infesté par des espèces nuisibles et des parasites. À l’inverse, une mite sortie d’un sac de semoule acheté le mois dernier reste votre affaire.',
      'Tout l’enjeu est donc de **dater**. Un cocon poussiéreux dans une perforation, une aile prise dans la peinture, des dégâts sur une moquette fournie parlent en votre faveur. Photographiez avant de nettoyer, écrivez au propriétaire ou à l’organisme gestionnaire, et proposez deux créneaux de visite. Le guide [nuisibles : locataire, bailleur ou copropriété](/blog/nuisibles-location-copropriete-qui-paie) contient les étapes.',
      'Pour un hall, une gaine ou un local commun, la décision revient au gestionnaire de l’immeuble, et la dépense fait partie des charges que l’on peut récupérer. Notre attestation mentionne l’espèce, les zones atteintes et leur état : un document neutre, que chacun peut verser au dossier.',
    ],
  },
  faq: [
    { q: 'Je suis locataire à Chantereine et j’ai des mites alimentaires : qui dois-je appeler d’abord ?', a: 'Commencez par écrire à votre bailleur si les papillons étaient là dès l’emménagement ou si des voisins de hall en ont aussi. Sinon, appelez-nous directement : identification gratuite sur photo, puis devis. Dans les deux cas, gardez un paquet infesté sous double sac, il servira de preuve.' },
    { q: 'La zone inondable favorise-t-elle les mites à Alfortville ?', a: 'Pas l’eau elle-même. L’effet est indirect : on stocke sur les armoires et sous les toits, donc dans des lieux chauds que l’on surveille peu. C’est là que nous cherchons en priorité, avant d’incriminer la Seine ou la Marne.' },
    { q: 'Ma maison de la villa Saint-Louis est mitoyenne : dois-je prévenir les voisins ?', a: 'Pour la mite alimentaire, oui, car elle franchit une cour en quelques secondes. Convenez d’un même jour pour ouvrir les placards. Pour la mite des vêtements, c’est moins pressant, sauf si des combles communs relient les maisons.' },
    { q: 'J’ai mis mes meubles en garde-meuble au sud de la ville : comment les récupérer sans mites ?', a: 'Déballez les textiles dehors ou dans une pièce vide, en pleine lumière. Cherchez de la soie dans les coutures du canapé et sur l’envers des tapis. Une pièce suspecte reste sous film étanche jusqu’à son traitement ; n’ouvrez pas les autres cartons à côté d’elle.' },
    { q: 'Que contrôler dans la cuisine avant de quitter un logement du Grand Ensemble ?', a: 'Les denrées entamées, le dessus des meubles hauts et l’intérieur des perforations. Finissez les paquets ouverts au lieu de les emporter, et transportez le reste en boîtes rigides. Vous partirez avec moins de poids et sans passagers.' },
    { q: 'Des mites dans un bureau près du confluent : intervenez-vous après la journée de travail ?', a: 'Oui, le soir ou le week-end, au même tarif. Les sources habituelles sont la moquette de laine, un tiroir à biscuits ou une plante en décor séché. L’équipe retrouve ses postes une fois le délai indiqué par le technicien écoulé.' },
    { q: 'J’achète des épices et des légumes secs au poids : faut-il arrêter ?', a: 'Non, mais fractionnez. De petites quantités, transvasées tout de suite, tournent vite et se surveillent d’un regard. Si vous doutez d’un sachet, quatre jours à −18 °C sont conseillés par l’université du Kentucky pour un petit volume de graines.' },
    { q: 'La mairie d’Alfortville peut-elle traiter mon appartement contre les mites ?', a: 'Non, un logement privé relève de son occupant, de son propriétaire ou de son gestionnaire. La commune peut être saisie d’une situation d’insalubrité. Pour un traitement, adressez-vous à une entreprise certifiée comme la nôtre.' },
    { q: 'Quel est le tarif d’un traitement de mites à Alfortville ?', a: 'Pour une seule pièce, **dès 120 € TTC**. Le chiffrage tient ensuite compte des mètres d’étagères, du nombre d’armoires et des tapis. Il vous parvient par écrit et vous restez libre de le refuser.' },
    { q: 'Où pondent les mites alimentaires ?', a: 'Sur la denrée ou juste à côté : pli du sachet, dessous de couvercle, miettes au fond du placard. Les jeunes larves rejoignent ensuite la nourriture. Voilà pourquoi essuyer l’étagère sans jeter le paquet ne donne rien.' },
    { q: 'Pourquoi trouve-t-on des cocons loin de la nourriture ?', a: 'Parce que la larve repue s’éloigne. Elle peut traverser la cuisine et grimper en haut du mur avant de tisser. Un cocon dans le couloir ne veut donc pas dire que votre couloir est infesté, mais qu’il est sur son chemin.' },
    { q: 'Les plumes de mon oreiller peuvent-elles attirer des mites ?', a: 'Un oreiller utilisé et lavé chaque saison risque peu. Celui qui attend des invités dans un sac ouvert, davantage. Protégez-le d’une housse zippée et ne le pulvérisez jamais : on ne traite pas chimiquement ce sur quoi on dort.' },
    { q: 'Puis-je me débarrasser des mites avec une bombe du commerce ?', a: 'Vous tuerez les papillons touchés, pas les œufs ni les larves abritées dans la farine, une couture ou une fente. Vous risquez en plus de souiller des aliments. Une infestation demande une recherche de la source et un traitement ciblé, réalisé par un professionnel.' },
    { q: 'Les anciennes boules blanches sont-elles encore autorisées ?', a: 'Celles à base de paradichlorobenzène ne le sont plus comme biocide dans l’Union européenne, et ce depuis 2008. N’en remettez pas dans vos valises de lainages. Un vêtement lavé, sec et bien enfermé est mieux protégé qu’un vêtement parfumé.' },
    { q: 'Comment choisir entre lavage, froid et vapeur ?', a: 'Par l’étiquette et par la taille. Une écharpe en laine épaisse passe au lavage chaud si elle le supporte, un pull en soie au congélateur, un tapis sous la vapeur. Quand rien ne convient, reste le nettoyage à sec. Le technicien vous guide pièce par pièce.' },
    { q: 'Combien de temps dois-je garder le piège après votre départ ?', a: 'Au moins le temps d’un cycle, soit une cinquantaine de jours en temps ordinaire pour la mite alimentaire. Ne le placez pas près d’une fenêtre ouverte, il attirerait des mâles du dehors. Une photo toutes les deux semaines suffit à suivre l’évolution.' },
    { q: 'Mon enfant a touché une larve : y a-t-il un risque ?', a: 'Elle ne pique pas, ne mord pas et n’est liée à aucune maladie connue. Lavez-lui les mains, simplement. Une personne allergique peut réagir aux mites des vêtements : parlez-en à votre médecin si une gêne persiste.' },
    { q: 'Je vois des insectes, mais sont-ils vraiment des mites ?', a: 'S’ils ont des ailes poudrées et des antennes fines, probablement. S’ils courent la nuit autour de l’évier, regardez du côté des [cafards à Alfortville](/cafards/alfortville). S’ils sautent, ce sont plutôt des [puces](/puces/alfortville).' },
    { q: 'Allez-vous dans les villes de l’autre côté de l’eau et des rails ?', a: 'Oui. Par le pont, [Charenton-le-Pont](/mites/charenton-le-pont) ; derrière la voie ferrée, [Maisons-Alfort](/mites/maisons-alfort) ; au sud, [Créteil](/mites/creteil) et [Choisy-le-Roi](/mites/choisy-le-roi) ; au-delà de la Seine, [Vitry-sur-Seine](/mites/vitry-sur-seine) et [Ivry-sur-Seine](/mites/ivry-sur-seine). Même équipe, même [service anti-mites](/services/mites).' },
    { q: 'Quelles informations donner pour un devis à Alfortville ?', a: 'Le type de logement, les pièces concernées, votre statut de locataire ou de propriétaire, et trois photos : l’insecte, l’étagère ouverte, la pièce. Envoyez le tout au **07 68 07 72 19** par WhatsApp, ou appelez si vous préférez décrire de vive voix.' },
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
      titre: 'Anti-mites à Alfortville (94140) : sept repères avant d’agir',
      points: [
        '**Regardez en haut** : dessus d’armoire, dernière étagère, angle du plafond.',
        '**Séparez les cas** : denrées sèches d’un côté, laine et plumes de l’autre.',
        '**Datez les indices** : utile pour un locataire face à son bailleur.',
        '**Prévoyez le budget** : 120 € TTC pour commencer, devis gratuit au-delà d’une pièce ([tarifs des mites](/tarifs/mites)).',
        '**Oubliez les bombes** : elles manquent les œufs et salissent les placards.',
        '**Comptez sur cinq méthodes** : tri, vapeur sèche, froid, insecticide ciblé, pièges.',
        '**Appelez en urgence** si besoin : ligne ouverte sept jours sur sept, garantie d’un an.',
      ],
    },
    barometre: 'Seuil de température, durée de congélation, statut d’occupation des logements : tout est référencé plus bas. Pour poursuivre côté cuisine, ouvrez notre guide des [mites alimentaires](/blog/mites-alimentaires-cuisine) ; côté armoire, celui des [mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous n’avez qu’une aile ou qu’une peau vide ? Cela peut suffire. Servez-vous d’abord de la page [identifier un nuisible](/identifier-nuisible), puis envoyez-nous un gros plan sur fond blanc.',
    methodes: {
      titre: 'Traitement contre les mites à Alfortville : cinq outils, et la limite de chacun',
      intro: 'Une méthode a toujours un point faible. Le connaître évite les déceptions, et explique pourquoi nous en associons deux ou trois.',
      items: [
        { t: 'Le tri : efficace si rien n’est épargné', x: 'Il retire la nourriture des larves. Sa limite : une seule boîte oubliée sur l’armoire annule l’effort. D’où notre insistance à tout descendre.' },
        { t: 'La vapeur sèche : immédiate, sans mémoire', x: 'Elle détruit ce qu’elle touche, œufs compris, et ne laisse rien derrière elle. Un papillon entré le lendemain n’en sentira pas l’effet.' },
        { t: 'Le froid : sûr pour la fibre, lent', x: 'Duvet, soie, cachemire en ressortent intacts. Il faut un appareil assez grand, un emballage hermétique et quinze jours devant soi.' },
        { t: 'L’insecticide : précis, réservé', x: 'Il atteint la larve réfugiée derrière une corniche. Il n’a rien à faire près d’un aliment ou d’un lit, et seul un applicateur certifié le manipule chez vous.' },
        { t: 'Le piège à phéromones : bavard, pas tueur', x: 'Il renseigne sur la présence de mâles. Les femelles l’ignorent. Un piège vide rassure ; un piège plein ne guérit rien.' },
      ],
    },
    pourquoi: {
      titre: 'Mites à Alfortville : ce que vous gagnez à nous appeler',
      items: [
        { t: 'Un regard vers le haut', x: 'Escabeau et lampe frontale sortent en premier. Aucun traitement ne commence tant que le sommet des meubles n’a pas été vu.' },
        { t: 'Des papiers en ordre', x: 'Attestation nominative, zones décrites, espèce nommée : de quoi discuter calmement avec un bailleur.' },
        { t: 'Un montant qui ne dépend pas du jour', x: 'La pièce démarre à 120 € TTC, le 14 juillet comme un mercredi.' },
        { t: 'Un déménagement sain', x: 'Contrôle des cartons, des tapis et des réserves avant le départ, pour ne pas inaugurer le nouveau logement avec des mites.' },
        { t: 'Un produit en dernier recours', x: 'Nous expliquons ce qui peut se faire sans insecticide et ce qui ne le peut pas.' },
        { t: 'Un technicien qui revient', x: 'Pendant un an, si l’activité reprend, vous appelez et nous reprenons le dossier où il en était.' },
      ],
    },
    attente: {
      titre: 'Mites à Alfortville : les gestes utiles la veille de notre passage',
      faire: [
        'Descendre une **valise** à la fois, dans une pièce sans tapis.',
        'Noter la **date** à laquelle vous avez pris le logement.',
        'Garder l’**emballage** du produit infesté, avec son lot.',
        'Débrancher le **réfrigérateur** seulement le jour de la visite.',
        'Prévenir le **gardien** si plusieurs étages sont concernés.',
      ],
      eviter: [
        'Écraser les **cocons** sur la peinture avant de les photographier.',
        'Faire cuire une **farine infestée** pour ne pas la perdre.',
        'Installer des **lampes** pour attirer la mite des vêtements : elle les fuit.',
        'Emporter un **sac ouvert** dans le nouveau logement.',
        'Pulvériser un produit sur une **couette** ou un matelas.',
      ],
      note: 'Pas de soie, mais des dépouilles brunes et poilues entre les plumes ? Voici [comment reconnaître et traiter l’anthrène](/blog/anthrenes-origine-traitement), le concurrent direct de la mite des vêtements.',
    },
    tarifsIntro: 'Pour une cuisine d’Alfortville, comptez le tarif de base ; pour un logement où tout est stocké sous le toit, un devis. Dans les deux cas, vos photos nous permettent de répondre sans vous faire attendre une visite.',
    garantie: {
      titre: 'Garantie anti-mites d’un an à Alfortville : ce qui est couvert',
      paras: [
        'La période sensible se situe juste après le traitement : les derniers cocons s’ouvrent et quelques papillons errent, sans rien trouver à coloniser si le tri a été complet. Laissez-les venir au piège et patientez.',
        'Passé ce délai, une nouvelle larve doit vous alerter. Envoyez-nous sa photo : nous contrôlons à nouveau les pièces traitées et renouvelons l’intervention si besoin, dans l’année. Vos obligations restent simples : ne pas remettre de denrée ouverte en hauteur, ne pas ranger un textile porté.',
      ],
    },
    pros: {
      titre: 'Artisans, bailleurs et bureaux d’Alfortville : des réponses adaptées aux mites',
      intro: 'Du laboratoire de pâtisserie à la résidence hôtelière, la mite ne menace pas la même chose. Nous partons de votre contrainte, horaire ou sanitaire, pour écrire le devis.',
      items: [
        { t: 'Métiers de bouche', x: 'Cacao, amandes, farine : inventaire des lots, traitement du laboratoire vide et relevé des pièges, en cohérence avec les règles d’hygiène du règlement (CE) n° 852/2004.' },
        { t: 'Bailleurs et gestionnaires', x: 'Un hall, une cage, plusieurs logements : calendrier de traitement unique, consigne affichée en termes simples, et un bilan par appartement.' },
        { t: 'Garde-meubles et déménageurs', x: 'Contrôle des box déclarés suspects, traitement du sol et des parois, conseils d’emballage à remettre aux clients.' },
        { t: 'Résidences hôtelières et bureaux', x: 'Couvertures de réserve, moquettes et coins café : nous intervenons entre deux occupations, avec un véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Continuer à ranger en hauteur, sans mites : cinq conseils pour Alfortville',
      items: [
        { t: 'Une boîte, une étiquette', x: 'Contenu et date sur la tranche. Ce que l’on identifie depuis le sol ne tombe pas dans l’oubli.' },
        { t: 'Rien d’entamé au dernier étage', x: 'Le haut du placard accueille les conserves et la vaisselle. Les produits secs ouverts restent à hauteur d’yeux.' },
        { t: 'Une housse rigide pour la plume', x: 'Bac à couvercle ou housse épaisse à glissière, après lavage et séchage complets de la couette.' },
        { t: 'Un tour d’armoire au printemps', x: 'On descend tout, on dépoussière le sommet, on regarde le mur. C’est aussi le bon moment pour donner.' },
        { t: 'Un état des lieux avec lampe', x: 'Au moment de louer, dix perforations d’étagère examinées valent mieux qu’un an de courriers.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Alfortville (94140) : soir, week-end et jours fériés',
      paras: [
        'Un camion de déménagement réservé, un laboratoire qui doit livrer, un nourrisson dont le lait en poudre grouille de larves : décrivez l’**urgence**, nous cherchons le premier créneau possible, au tarif ordinaire.',
        'Un numéro, le **07 68 07 72 19**, pour parler à un **exterminateur** de métier. Il vous dit quoi descendre, quoi enfermer et quand le traitement peut commencer.',
      ],
    },
    mairieNote: 'La **mairie d’Alfortville** n’envoie pas d’équipe pour des mites chez un particulier. Écrivez au **bailleur** ou au **gestionnaire** de l’immeuble, en gardant une copie. Si le logement présente aussi une insalubrité manifeste, les services communaux peuvent alors être informés.',
  },
}

export default fiche
