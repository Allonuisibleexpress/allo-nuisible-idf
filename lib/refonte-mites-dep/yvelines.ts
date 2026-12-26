// Mites dans les Yvelines (78) : page département écrite le 25/12/2026. Fil conducteur : la matière attaquée (soie, plume, graine, farine, fruits secs, café et chocolat, tapis, laine).
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et communes), forêts (Wikipédia), universités et textes publics cités dans lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('78', 'Yvelines')
const COMMUNES = { label: 'Insee, dossiers complets par commune : maisons, appartements, statut d’occupation et hôtels des villes des Yvelines citées ici', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_78 = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 259 communes des Yvelines', url: 'https://geo.api.gouv.fr/departements/78/communes?fields=nom,code,population' }
const WIKI_78 = wiki('Yvelines', 'forêts du département')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Laine, soie, plume et cuir d’un côté ; farine, noix, graines et chocolat de l’autre. Une mite ne s’installe que là où sa larve trouve à manger. Dans les Yvelines, nous partons donc du menu : dites-nous quelle matière est attaquée, et la recherche du foyer commence au bon endroit, placard ou armoire.',
  societe: {
    titre: 'Société de désinsectisation dans les Yvelines (78) : la matière attaquée désigne la mite',
    paras: [
      'Posez deux objets sur une table : un paquet de farine et une écharpe en laine. Aucune mite ne s’intéresse aux deux. La **mite alimentaire** pond près des denrées sèches, et ses larves grandissent dedans. La **mite des vêtements** cherche des matières d’origine animale : laine, soie, fourrure, plumes, feutre, cuir. Notre **société de désinsectisation** commence par cette question simple, car elle sépare d’emblée deux insectes, deux recherches et deux traitements.',
      'Le département réunit **1 485 086 habitants** dans **259 communes** (Insee). On y trouve des immeubles anciens, de grandes résidences, des lotissements et des maisons au bord des bois. Ces décors changent la place des objets, pas l’appétit des larves. Un tapis de laine reste un repas possible à Trappes comme à Marly-le-Roi, et un sac de noix entamé vaut le même contrôle dans un studio que dans un cellier.',
      'Nos techniciens **Certibiocide** partent de Saint-Maurice, dans le Val-de-Marne, sept jours sur sept, avec le même tarif en soirée et le week-end. Cette page classe les villes du 78 par matière à surveiller et vous conduit vers celle qui vous concerne. Pour un autre nuisible, consultez [l’ensemble de nos services dans les Yvelines](/zones/yvelines).',
    ],
  },
  chiffres: [
    { valeur: '274 240', texte: 'maisons dans les Yvelines, soit 40,4 % des logements : à la cuisine et à la penderie peuvent s’ajouter un cellier, un garage ou des combles.', source: INSEE },
    { valeur: '18 096', texte: 'résidences secondaires et logements occasionnels : des lieux où une couverture et un reste de farine peuvent attendre longtemps sans être déplacés.', source: INSEE },
    { valeur: '10,1 % et 52,1 %', texte: 'de maisons parmi les logements, à Versailles puis à Conflans-Sainte-Honorine. Cet écart décrit l’habitat ; il ne mesure aucune infestation de mites.', source: COMMUNES },
    { valeur: '40 à 50 œufs', texte: 'pour une femelle de mite des vêtements : un lainage oublié peut devenir le premier repas de toute une ponte.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites dans les Yvelines : huit matières à surveiller, trente villes à consulter',
    intro: 'Associer une matière à un secteur est un moyen de s’y retrouver, pas un classement des villes les plus touchées. La plume existe à Mantes et la farine à Rambouillet. Lisez le paragraphe de votre commune, puis celui qui correspond à ce que vous avez trouvé rongé.',
    zones: [
      {
        nom: 'La soie et la fourrure : Versailles, Le Chesnay-Rocquencourt, Viroflay',
        texte: 'L’appartement domine à [Versailles](/mites/versailles) (88,7 % des logements) comme au [Chesnay-Rocquencourt](/mites/le-chesnay-rocquencourt) (85,3 %) ; [Viroflay](/mites/viroflay) compte 32,0 % de maisons. Dans une penderie d’appartement, les pièces fines partagent la barre avec les manteaux ordinaires. Une étole de soie, un col de fourrure ou une veste doublée se contrôlent à plat, côté envers. Ces étoffes supportent mal la chaleur : on les oriente plutôt vers le froid ou le nettoyage à sec, une fois l’étiquette lue.',
        photo: photoVille('versailles', 'avenue-paris.jpg', 'Le terre-plein central de l’avenue de Paris à Versailles, avec ses arbres d’alignement et sa piste cyclable', 'L’**avenue de Paris**, à Versailles : dans un appartement, une étole de soie peut côtoyer le manteau d’où viennent les larves.', 'Cadouf', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Versailles_avenue_de_Paris_terre-plein.jpg'),
      },
      {
        nom: 'La plume : Saint-Germain-en-Laye, Marly-le-Roi, Maisons-Laffitte, La Celle-Saint-Cloud',
        texte: 'Les forêts couvrent environ 30 % du département (Wikipédia), et ces quatre villes en ont une à leur porte. Le bois n’envoie pas de mites dans les armoires. En revanche, un **nid d’oiseau abandonné** sous un toit peut contenir des plumes que les larves peuvent manger. À [Marly-le-Roi](/mites/marly-le-roi), [Maisons-Laffitte](/mites/maisons-laffitte), [Saint-Germain-en-Laye](/mites/saint-germain-en-laye) ou [La Celle-Saint-Cloud](/mites/la-celle-saint-cloud), pensez aussi à l’oreiller et à l’édredon de la chambre d’amis : même matière, même intérêt pour l’insecte.',
        photo: photoVille('maisons-laffitte', 'portes-parc.jpg', 'Les portes monumentales du Parc de Maisons-Laffitte', 'Les **portes du Parc de Maisons-Laffitte** : sous le toit d’une maison, un nid vide peut offrir des plumes aux larves de mites.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons-Laffitte_Park_Doors_2011_05.jpg'),
      },
      {
        nom: 'La graine : Sartrouville, Houilles, Chatou',
        texte: '[Houilles](/mites/houilles) compte 42,1 % de maisons, [Sartrouville](/mites/sartrouville) 34,7 % et [Chatou](/mites/chatou) 27,9 %. Un jardin donne parfois envie d’y nourrir les mésanges, et le mélange de graines peut finir sur une étagère du garage ou de la buanderie. L’université du Kentucky range les **graines pour oiseaux** parmi les aliments de la mite de cuisine. Si des papillons volent près de l’évier alors que les placards sont nets, descendez voir ce sac avant de relaver les étagères une troisième fois.',
        photo: photoVille('sartrouville', 'avenue-plantee.jpg', 'Avenue bordée d’arbres taillés en boule, de pelouses et de barrières en bois, devant des pavillons, à Sartrouville', 'Une **avenue plantée de Sartrouville** : derrière un pavillon, le sac de graines du jardin se vérifie comme un paquet de cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Roger_Salengro_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'La farine : Poissy, Carrières-sous-Poissy, Achères, Conflans-Sainte-Honorine',
        texte: 'Fine ou complète, la farine est l’aliment auquel on pense d’abord, et la mite alimentaire préfère les moutures **grossières**. Le contrôle est le même dans les immeubles de [Poissy](/mites/poissy) (82,4 % d’appartements), de [Carrières-sous-Poissy](/mites/carrieres-sous-poissy) (72,6 %) et d’[Achères](/mites/acheres) (71,6 %) que dans les maisons de [Conflans-Sainte-Honorine](/mites/conflans-sainte-honorine). Versez le paquet sur un plateau clair. Des grumeaux reliés par des fils condamnent le contenu ; une poudre qui coule librement peut rejoindre un bocal.',
        photo: photoVille('conflans-sainte-honorine', 'centre-historique.jpg', 'Le centre historique de Conflans-Sainte-Honorine vu de la Seine, péniches à quai, maisons étagées, tour Montjoie et clocher', '**Conflans-Sainte-Honorine** vue de la Seine : en maison, en appartement ou à bord, un paquet de farine se verse avant de se juger.', 'Alexandrin', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Centre_historique_de_Conflans-Sainte-Honorine.Yvelines.France.jpg'),
      },
      {
        nom: 'Les fruits secs : Mantes-la-Jolie, Mantes-la-Ville, Limay, Les Mureaux, Verneuil-sur-Seine',
        texte: 'La mite alimentaire porte un nom sans détour : pyrale des fruits secs. Amandes, noix, raisins, abricots et graines à grignoter forment donc le premier rayon à sortir. La vallée de la Seine rassemble ici des habitats bien différents, de [Mantes-la-Jolie](/mites/mantes-la-jolie) (16,7 % de maisons) à [Limay](/mites/limay) (46,0 %), en passant par [Les Mureaux](/mites/les-mureaux), [Verneuil-sur-Seine](/mites/verneuil-sur-seine) et [Mantes-la-Ville](/mites/mantes-la-ville). Un sachet opaque se juge mal de l’extérieur : étalez les fruits sur une assiette, sous une lampe.',
        photo: photoVille('limay', 'maison.jpg', 'Une maison de pierre à volets bleus à Limay', 'Une **maison de pierre à Limay** : dans la cuisine, noix et raisins secs sont les premiers sachets à inspecter.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Limay_(78)_Maison_844.jpg'),
      },
      {
        nom: 'Le café, le thé et le chocolat : Vélizy-Villacoublay, Montigny-le-Bretonneux, Guyancourt',
        texte: 'Ces trois villes totalisent quinze hôtels et 1 516 chambres (Insee), et l’on y trouve aussi des bureaux. Une salle de pause, un plateau d’accueil ou un distributeur garde les mêmes denrées qu’une cuisine, sans qu’une personne précise les surveille. Or le cacao, le café et le thé peuvent convenir aux larves. À [Vélizy-Villacoublay](/mites/velizy-villacoublay), [Montigny-le-Bretonneux](/mites/montigny-le-bretonneux) et [Guyancourt](/mites/guyancourt), désignez un responsable du placard commun : c’est la moitié du travail.',
        photo: photoVille('velizy-villacoublay', 'tram.jpg', 'Une rame du tramway T6 sur l’avenue de l’Europe à Vélizy-Villacoublay', 'Le **tramway à Vélizy-Villacoublay** : au bureau, la boîte de thé collective mérite un regard avant celle de la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rame_Tramway_IdF_Ligne_6_Avenue_Europe_-_V%C3%A9lizy-Villacoublay_(FR78)_-_2021-01-03_-_3.jpg'),
      },
      {
        nom: 'Le tapis, le feutre et le cuir : de Trappes à Saint-Cyr-l’École',
        texte: 'La plaine et la ville nouvelle mêlent immeubles et lotissements : 82,1 % d’appartements à [Trappes](/mites/trappes), 82,0 % à [Saint-Cyr-l’École](/mites/saint-cyr-l-ecole), 68,5 % à [Bois-d’Arcy](/mites/bois-d-arcy), mais 35,0 % de maisons à [Plaisir](/mites/plaisir), 32,4 % à [Élancourt](/mites/elancourt), 39,0 % à [Maurepas](/mites/maurepas) et 42,5 % aux [Clayes-sous-Bois](/mites/les-clayes-sous-bois). Partout, la partie du tapis glissée sous un meuble est celle que l’on oublie. Ajoutez au contrôle le chapeau de feutre et les gants de cuir du placard d’entrée.',
        photo: photoVille('maurepas', 'friches.jpg', 'Des immeubles du quartier des Friches à Maurepas', 'Le **quartier des Friches**, à Maurepas : sous un canapé, le bord d’un tapis de laine peut être rongé sans que rien ne se voie.', 'Johann.d', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:WKPDJDA03.JPG'),
      },
      {
        nom: 'La laine : Rambouillet et les communes du sud',
        texte: 'La Bergerie nationale et ses moutons rappellent à [Rambouillet](/mites/rambouillet) d’où vient le pull. Une laine lavée et portée chaque semaine est rarement atteinte ; un plaid laissé plié pendant des mois l’est plus facilement. La ville compte 34,5 % de maisons et 64,4 % d’appartements. Autour, le département possède aussi de petites communes qui n’ont pas de page à leur nom : **notre équipe s’y déplace aussi**, avec la même méthode et le même tarif de départ. Indiquez simplement le nom du village au téléphone.',
        photo: photoVille('rambouillet', 'bergerie.jpg', 'La cour royale de la Bergerie nationale de Rambouillet et ses moutons', 'Les moutons de la **Bergerie nationale de Rambouillet** : une fois tricotée, leur laine devient la matière à surveiller en premier dans l’armoire.', 'Xenophôn', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_Royale_de_la_Bergerie_nationale_de_Rambouillet.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites du 78 : quatre photos à comparer avec ce que vous avez trouvé rongé',
    intro: 'La matière oriente, l’image confirme. Rapprochez l’insecte ou le dégât de ces quatre photos, puis envoyez la vôtre par WhatsApp si le doute persiste : le nom de l’espèce vous sera donné sans frais.',
    items: [
      {
        nom: 'Celle des denrées : une aile en deux teintes',
        texte: 'Gris clair près du corps, cuivre à l’extrémité : aucun autre détail n’est nécessaire pour soupçonner la **mite alimentaire**. Une femelle peut laisser 100 à 300 œufs. Dans une maison des Yvelines, le papillon aperçu au salon ne condamne pas le salon ; remontez vers tout ce qui se mange sec, y compris la gamelle de réserve du chien.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et ses ailes bicolores : cherchez une denrée sèche, pas un vêtement.' },
      },
      {
        nom: 'La même, retrouvée dans un emballage',
        texte: 'Un papillon sec au fond d’un sachet laisse penser qu’une génération est allée au bout. Regardez la farine ou les noix qui l’entourent : un voile, des amas, une larve blanc sale à rosée de 12 à 14 mm. Ne reversez pas le reste dans un autre récipient. Gardez une photo, fermez le sac, sortez-le du logement.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : dans un paquet, elle signale que l’aliment a servi de nourriture à ses larves.' },
      },
      {
        nom: 'Celle des étoffes : un doré uni, sans dessin',
        texte: 'La **mite des vêtements** mesure 7 à 10 mm et s’éloigne de la lumière. L’adulte ne mange rien ; tout le dégât vient de larves blanc crème, longues au plus d’environ 1,3 cm. Vous la verrez surtout en soulevant un plaid ou en décrochant un manteau. Dans ce cas, laissez la farine tranquille et ouvrez les housses.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, d’un doré uni : elle mène à la laine, à la soie, à la plume ou à la fourrure.' },
      },
      {
        nom: 'La matière elle-même, une fois goûtée',
        texte: 'Sur un lainage, cherchez des trous aux bords irréguliers, des tubes de soie et de minuscules crottes qui ont pris la couleur du tissu. Les cols, les revers et les coutures passent en premier. Des mues velues sans aucun fil évoquent plutôt [l’anthrène, l’autre mangeur de laine](/blog/anthrenes-origine-traitement), dont le traitement se prépare autrement.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué par des mites** : les grains sombres sont les crottes laissées par les larves.' },
      },
    ],
  },
  local: {
    titre: 'Quatre qualités qui font d’une matière un bon repas pour les mites des Yvelines',
    paras: [
      '**Elle est immobile.** Un gilet mis le lundi, lavé le samedi, ne laisse guère de répit aux larves. Le même gilet rangé pendant trois hivers leur laisse tout le temps nécessaire. Il en va ainsi d’un paquet de lentilles que l’on contourne pour atteindre les pâtes. Dans un département où les ménages installés depuis dix ans ou plus disposent en moyenne de **4,5 pièces** (Insee), la place ne manque pas pour les objets au repos. Commencez par ceux que personne ne réclame.',
      '**Elle est tachée ou entamée.** La transpiration attire la mite des vêtements : un manteau rangé après une saison sans nettoyage reste exposé. Côté cuisine, un sachet ouvert et pincé n’est pas fermé. Il laisse sortir les larves vers le paquet voisin et entrer les papillons. Une matière propre et bien close n’a rien d’invulnérable, mais elle retire à l’insecte ses deux facilités, la tache et l’accès.',
      '**Elle est au chaud.** Le papillon de la mite alimentaire n’apparaît qu’autour de **20 °C**, une température courante dans une cuisine en plein hiver. Les larves de la mite des vêtements se développent mieux vers **28 °C**, par exemple dans un placard collé à un conduit chaud. La réserve près du four et la penderie contre le radiateur méritent donc un examen avant l’étagère de l’entrée, à Vélizy comme à Limay.',
      '**Elle est cachée.** Près de 214 200 résidences principales du 78 ont **cinq pièces ou plus**, soit 34,5 % (Insee). Ce chiffre parle de surface, non d’insectes. Mais plus un logement a de recoins, plus la bonne matière peut se trouver loin du papillon : un épi décoratif dans le bureau, une couverture dans le coffre d’un lit, un tapis roulé dans les combles. Demandez-vous où se trouve la nourriture, pas où se pose l’insecte.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites dans les Yvelines (78) : de la matière rongée au contrôle final',
    etapes: [
      { t: 'Nommer la matière', x: 'Montrez-nous la farine, le pull ou le tapis atteint, sur WhatsApp ou en décrivant la scène au **07 68 07 72 19**. Avec le nom de votre commune, cela suffit pour identifier l’espèce et préparer un prix. La cuisine ou la penderie seule se traite **dès 120 € TTC** ; un ensemble plus vaste reçoit un devis gratuit ([détail des tarifs mites](/tarifs/mites)).' },
      { t: 'Suivre la piste', x: 'Le technicien recherche toutes les réserves de la même matière dans le logement. Un pull rongé conduit au tapis, au feutre et aux plumes ; une semoule infestée conduit aux noix, aux croquettes et aux bouquets séchés. Les cocons se cherchent plus haut, entre le mur et le plafond, et dans les trous des étagères.' },
      { t: 'Séparer, puis traiter', x: 'Ce qui est perdu sort du logement ; ce qui peut être sauvé change de circuit. L’aspirateur vide les rainures, la vapeur sèche passe sur les supports qui la tolèrent, le froid prend en charge les textiles délicats. Un insecticide professionnel complète le traitement si besoin, dans les fentes seulement, loin des denrées, du linge et de la literie.' },
      { t: 'Vérifier que le repas est terminé', x: 'Des pièges à phéromones montrent si des mâles circulent encore. Ils renseignent, ils n’éliminent pas. Vous gardez une liste d’objets à surveiller et, pour un bailleur ou un syndic, une attestation. La **garantie d’un an** commence, et nous revenons si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites dans les Yvelines (78) : cinq objets, cinq enquêtes imaginées',
    cas: [
      { t: 'L’édredon de la chambre du haut', x: 'Imaginons une maison à Marly-le-Roi. Les pulls sont intacts, mais de petits papillons dorés sortent d’un coffre. À l’intérieur, un édredon de plumes sert de réserve aux larves. On l’isole dans un sac clos, on aspire le coffre et les lames du parquet, puis on vérifie les autres couchages. La penderie, elle, n’avait rien.' },
      { t: 'Le bouquet d’épis sur le buffet', x: 'Situation type dans un appartement de Poissy : la cuisine a été triée deux fois, et des ailes cuivrées tournent encore autour de la lampe du séjour. L’exterminateur remarque une composition de blé séché. Personne ne la voyait plus comme de la nourriture. Une fois le bouquet sorti et les fentes du buffet traitées, la surveillance peut commencer.' },
      { t: 'Le tapis de l’entrée et son dessous', x: 'À Élancourt, on imagine un tapis de laine à demi caché par un meuble à chaussures. La partie visible est belle ; l’autre est rasée en bandes. Le technicien retourne la pièce, montre les tubes de soie et explique ce qui peut être sauvé. Les deux faces sont aspirées, puis la vapeur sèche est employée si la teinture le permet.' },
      { t: 'La maison ouverte aux beaux jours', x: 'Prenons une résidence secondaire près de Rambouillet. À la réouverture, une couverture est trouée et des fils relient un fond de farine. Deux matières, donc deux espèces à la fois. Chaque foyer reçoit son traitement propre, et rien ne passe d’une pièce à l’autre sans avoir été contrôlé. Le devis distingue clairement les deux recherches.' },
      { t: 'Le placard à café d’une société', x: 'Supposons une salle de pause à Guyancourt : cacao, thé, biscuits et sucre s’y accumulent. Des larves grimpent au mur derrière la machine. Les salariés vident l’étagère, nous traitons les joints du meuble en dehors des heures de travail, et le nouveau stock arrive dans des boîtes à joint. Le reste de l’étage est inspecté sans être traité d’office.' },
    ],
  },
  quiPaie: {
    titre: 'Mites dans une location des Yvelines : à qui appartient la matière attaquée ?',
    paras: [
      'La question paraît étrange, elle aide pourtant à raisonner. Votre farine, vos pulls, votre tapis sont à vous : quand les mites s’y sont installées pendant votre occupation, le **locataire** prend en général le traitement en charge. Le département compte 39,8 % de ménages locataires et 58,1 % de propriétaires (Insee, 2023). Ces derniers décident et règlent seuls, sauf si une partie commune est en cause.',
      'La moquette, le tapis d’un meublé ou le rideau de laine fournis avec le logement appartiennent au **bailleur**. Si des larves y vivaient avant votre arrivée, la loi du 6 juillet 1989 (article 6) vous donne un appui : le logement remis doit être exempt d’infestation d’espèces nuisibles et parasites. Le site service-public.fr retient la même idée pour le logement décent. Prenez des photos dès le premier jour, puis prévenez le propriétaire par écrit.',
      'Un nid sous la toiture d’un immeuble ou un local commun encombré concerne le **syndic** ou le bailleur social. La désinsectisation des parties communes fait partie des charges que le bailleur peut récupérer. Pour savoir qui prévenir et dans quel ordre, lisez [qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie). Notre attestation mentionne l’espèce et les pièces concernées.',
    ],
  },
  faq: [
    { q: 'Traitez-vous les mites dans les 259 communes des Yvelines ?', a: 'Oui. Trente villes ont une page détaillée, accessible dans la liste des matières ci-dessus. Pour les autres, y compris les petites communes, l’équipe se déplace aussi. La démarche ne change pas : une photo, une identification, un prix annoncé, puis un rendez-vous.' },
    { q: 'Je ne vois aucun papillon, seulement une matière abîmée : pouvez-vous quand même identifier l’insecte ?', a: 'Dans bien des cas, oui. Des fils dans une denrée évoquent la mite alimentaire. Des tubes de soie sur un lainage évoquent la mite des vêtements. Des mues velues sans fil font penser à l’anthrène. Photographiez la zone de près, puis l’objet entier, avec une pièce de monnaie pour l’échelle.' },
    { q: 'Une couette ou un oreiller en plumes peut-il nourrir des mites ?', a: 'Oui, la plume fait partie des matières que mangent les larves de la mite des vêtements. Inspectez les coutures et les angles. Le nettoyage dépend de l’étiquette. Nous ne pulvérisons jamais d’insecticide sur la literie, l’université du Kentucky le déconseille également.' },
    { q: 'Comment sauver un manteau de fourrure attaqué par des larves ?', a: 'Commencez par l’isoler dans un sac fermé, sans le brosser au-dessus du lit. La fourrure n’aime pas la chaleur, le froid est donc la piste habituelle : deux semaines au moins, entre −18 et −20 °C, sous emballage étanche. Un poil tombé ne repousse pas, mais l’attaque peut s’arrêter.' },
    { q: 'Le cuir d’un blouson ou d’un fauteuil est-il menacé ?', a: 'Il figure parmi les matières que la mite des vêtements peut consommer, avec le feutre et la fourrure. Sur un fauteuil, regardez aussi la garniture et les recoins sous l’assise. Montrez-nous l’objet avant d’appliquer un produit : une tache définitive serait pire que le trou.' },
    { q: 'J’habite près de la forêt de Rambouillet ou de Saint-Germain : les mites arrivent-elles des arbres ?', a: 'Rien ne permet de l’affirmer. Le point à vérifier est plus proche : un nid abandonné dans la toiture, dont les plumes nourrissent les larves. Côté cuisine, la forêt n’y est pour rien, c’est une denrée infestée qu’il faut retrouver. Un nid occupé, lui, ne se touche pas.' },
    { q: 'Y a-t-il davantage de mites dans les maisons de Conflans que dans les appartements de Versailles ?', a: 'Aucune donnée ne le montre. L’Insee compte 52,1 % de maisons à Conflans-Sainte-Honorine et 10,1 % à Versailles, sans rien dire des insectes. Une maison offre plus d’endroits où laisser dormir de la laine ou des graines. Un appartement concentre tout, ce qui facilite aussi la fouille.' },
    { q: 'Les croquettes du chien ou du chat peuvent-elles être le foyer ?', a: 'Oui, c’est un classique cité par l’université du Kentucky, avec le lait en poudre et les graines pour oiseaux. Videz le bac jusqu’au fond : des miettes anciennes peuvent y rester sous le sac neuf. Lavez, séchez, puis conservez les croquettes dans un contenant à couvercle étanche.' },
    { q: 'Une couronne de blé ou des fleurs séchées peuvent-elles abriter des mites alimentaires ?', a: 'Oui. Une décoration en épis reste une céréale aux yeux d’une larve. Examinez-la au-dessus d’un papier blanc et cherchez des fils entre les tiges. Si elle est atteinte, un sac noué et la poubelle extérieure valent mieux qu’un déménagement vers le garage.' },
    { q: 'Le thé, le café et les épices sont-ils vraiment concernés ?', a: 'Ils comptent parmi les denrées où la mite alimentaire peut se développer, tout comme le cacao, les pâtes et les légumineuses. On peut les oublier en les croyant à l’abri. Ouvrez chaque boîte, soulevez le sachet intérieur et regardez le dessous du couvercle.' },
    { q: 'Quel est le prix d’un traitement anti-mites dans les Yvelines ?', a: 'Dès 120 € TTC pour une pièce, cuisine ou penderie, à Houilles comme à Rambouillet. Plusieurs pièces, une maison complète ou un local professionnel donnent lieu à un devis gratuit. Le soir, le samedi et le dimanche n’ajoutent rien à la note.' },
    { q: 'Je gère des résidences à Trappes, aux Mureaux et à Mantes-la-Jolie : comment procéder ?', a: 'Envoyez-nous une ligne par logement : adresse, matière touchée, date du signalement, contact sur place. Deux farines infestées sur le même palier et un tapis rongé dans une autre ville ne relèvent pas du même travail. Nous chiffrons par site et remettons une attestation par intervention.' },
    { q: 'Le traitement est-il plus long dans une maison que dans un appartement ?', a: 'La recherche peut l’être, à cause des annexes. Vous gagnerez du temps en rassemblant à l’avance la liste des lainages, plumes et denrées gardés hors de la cuisine et des chambres. Ne les déplacez pas pour autant : leur emplacement d’origine renseigne le technicien.' },
    { q: 'Que laisser dans une maison de week-end entre deux séjours ?', a: 'Le moins de nourriture sèche possible, et aucun lainage porté sans avoir été nettoyé. Mettez les plaids propres sous housse et retirez les restes de farine, de biscuits ou de graines. À votre retour, ouvrez le coffre à couvertures avant de vous en servir.' },
    { q: 'Lavage, sèche-linge ou nettoyage à sec : que choisir pour quelle matière ?', a: 'L’étiquette tranche. Le lavage à chaud et le sèche-linge conviennent aux textiles qui les supportent. Le nettoyage à sec rend service pour un costume ou un manteau structuré. Si aucune de ces voies n’est permise, le froid prend le relais. L’essentiel est de traiter tout le lot, pas seulement la pièce trouée.' },
    { q: 'Pourquoi le congélateur demande-t-il quatre jours pour des graines et deux semaines pour un pull ?', a: 'Parce que ce sont deux recommandations différentes. L’université du Kentucky indique quatre jours à −18 °C pour un petit sac de graines. English Heritage conseille au moins deux semaines, entre −18 et −20 °C, pour des textiles emballés. Retenez la durée qui correspond à votre objet.' },
    { q: 'J’ai jeté la farine infestée : pourquoi des larves montent-elles encore au mur ?', a: 'Celles qui avaient fini de se nourrir étaient déjà parties se transformer ailleurs. Elles tissent leur cocon dans un angle ou une fente. Il se peut aussi qu’une seconde denrée soit touchée. Aspirez ce que vous voyez, gardez une photo et faites chercher ce que vous ne voyez pas.' },
    { q: 'Le cèdre, la lavande ou les boules protègent-ils la laine déjà attaquée ?', a: 'Non. Le cèdre est rarement efficace d’après l’université du Kentucky, et un parfum n’arrête pas des larves en place. Les vieilles boules au paradichlorobenzène sont à écarter : ce composé est interdit comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Les mites qui mangent mes affaires peuvent-elles me piquer ou me rendre malade ?', a: 'Elles ne piquent pas, et on ne leur connaît pas de maladie transmise. La mite des vêtements peut toutefois provoquer des réactions allergiques. Pour des boutons au réveil, voyez plutôt nos pages [punaises de lit dans les Yvelines](/punaises-de-lit/yvelines) et [puces dans les Yvelines](/puces/yvelines), et prenez un avis médical.' },
    { q: 'Mon logement se trouve à la limite du 78 : vers quelle page aller ?', a: 'Celle de votre département, même si votre voisin d’en face dépend d’un autre. Nous avons une page pour le [Val-d’Oise](/mites/val-d-oise), une pour les [Hauts-de-Seine](/mites/hauts-de-seine) et une pour l’[Essonne](/mites/essonne). Le numéro de téléphone est identique et la méthode aussi.' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, GEO_78, WIKI_78, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Mites dans les Yvelines (78) : le menu complet en 7 lignes',
      points: [
        '**Elles mangent du sec** : farine, noix, riz, chocolat, croquettes. C’est la mite alimentaire.',
        '**Elles mangent de l’animal** : laine, soie, plume, fourrure, feutre, cuir. C’est la mite des vêtements.',
        '**Aucune ne pique** : des boutons sur la peau demandent une autre recherche.',
        '**Le papillon signale, la larve dévore** : le chasser à la main ne vide pas le foyer.',
        '**Le traitement** suit la matière : aspiration, vapeur sèche, froid, produit ciblé dans les fentes.',
        '**Le prix** : dès 120 € TTC pour une pièce, devis gratuit au-delà.',
        '**La suite** : garantie d’un an, avec un nouveau passage si besoin.',
      ],
    },
    barometre: 'Les nombres de logements, de maisons et de chambres d’hôtel viennent de l’Insee ; ils décrivent les Yvelines, jamais la présence de mites. Ce que mangent les larves vient des universités et des pages de référence listées en bas. Pour approfondir le côté cuisine, lisez [notre article sur les mites alimentaires](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Un insecte brun qui court, une petite bête dure dans le riz, une larve à poils : tout ce qui se trouve près d’une matière rongée n’est pas une mite. [Comparez avec notre outil en photos](/identifier-nuisible), ou consultez [la page cafards des Yvelines](/cafards/yvelines) si l’animal file sous l’évier.',
    methodes: {
      titre: 'Élimination des mites : à chaque matière son traitement',
      intro: 'Une chaleur utile sur une étagère peut ruiner une soie. Voilà pourquoi nous ne venons pas avec une réponse unique, mais avec plusieurs outils et un ordre de priorité.',
      items: [
        { t: 'Denrées sèches : écarter, puis enfermer', x: 'Les paquets atteints partent dans un sac noué. Les sains passent en verre ou en boîte à joint. Aucun insecticide n’approche des aliments, ni avant ni après la visite.' },
        { t: 'Bois et mélaminé : aspirer, puis chauffer', x: 'Tablettes, charnières, trous de taquets et dessous de tiroirs reçoivent l’embout fin, puis la vapeur sèche. Un cocon coincé dans une rainure peut échapper à l’éponge ; ce traitement en deux temps va le chercher.' },
        { t: 'Tapis et tissus d’ameublement : travailler les deux faces', x: 'On retourne, on aspire les bords, on teste une zone discrète. La vapeur sèche n’est employée que si la fibre et la couleur la supportent. Le sol sous le tapis est traité dans le même temps.' },
        { t: 'Soie, fourrure, laine fine : choisir le froid', x: 'Le froid évite la chaleur et le produit. Il exige un emballage étanche et au moins deux semaines entre −18 et −20 °C. Le nettoyage à sec reste une option si l’étiquette l’autorise.' },
        { t: 'Fentes et plinthes : réserver l’insecticide', x: 'Quand les larves ont quitté la matière pour les interstices, le technicien Certibiocide peut y appliquer un produit, avec précision. Il vous indique ensuite quand réutiliser la pièce.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des mites dans le 78 avec une société de désinsectisation : six bonnes raisons',
      items: [
        { t: 'On cherche la nourriture', x: 'Un traitement posé là où volent les papillons rate sa cible. Le nôtre part de ce que les larves mangent.' },
        { t: 'On respecte l’objet', x: 'Un tapis ancien, une étole ou un fauteuil ne sont pas traités comme une plinthe. Chaque support a sa méthode.' },
        { t: 'On dit ce qui est perdu', x: 'Si une pièce est trop rongée, vous le saurez avant de payer pour la sauver.' },
        { t: 'On annonce le prix', x: 'Le montant est fixé avant l’intervention, sur photo ou sur devis gratuit, avec le même tarif tous les jours de la semaine.' },
        { t: 'On vient sans bruit', x: 'Véhicule banalisé si vous le demandez : le contenu de vos placards ne regarde pas la rue.' },
        { t: 'On laisse une preuve', x: 'L’attestation nomme l’espèce et les zones traitées. Elle sert auprès du bailleur, du syndic ou d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue dans les Yvelines : trier par matière, sans tout mélanger',
      faire: [
        'Réunir **sur une table claire** les denrées sèches ouvertes, garage compris.',
        'Photographier **la matière rongée** de près, puis dans son décor.',
        'Placer **le lainage touché** dans un sac fermé, à l’écart des autres.',
        'Faire la liste **des plumes, feutres et cuirs** que l’on ne sort jamais.',
        'Regarder **la ligne du plafond** au-dessus du placard à provisions.',
      ],
      eviter: [
        'Verser **un reste douteux** dans le bocal d’un aliment sain.',
        'Passer **un aérosol** sur un pull, un oreiller ou une étagère à biscuits.',
        'Monter **le tapis atteint** dans une autre pièce pour s’en débarrasser.',
        'Repasser ou chauffer **une soie** sans avoir lu son étiquette.',
        'Déloger **un nid occupé** : on attend le départ des oiseaux.',
      ],
      note: 'Pour préparer vos lainages, suivez [notre guide sur l’origine et la prévention des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention). Il explique aussi pourquoi un vêtement propre se conserve mieux.',
    },
    tarifsIntro: 'Le prix ne dépend ni de la valeur du tapis ni de la marque du manteau. Dans les Yvelines, il commence à 120 € TTC pour une pièce traitée. Le nombre de pièces, l’étendue du foyer et la diversité des matières peuvent demander un devis, toujours gratuit et remis avant l’intervention.',
    garantie: {
      titre: 'Un an de garantie dans le 78 : que surveiller, matière par matière ?',
      paras: [
        'La garantie court pendant **un an** après le traitement. Dans la cuisine, contrôlez de temps en temps la farine et les fruits secs. Dans la chambre, dépliez un lainage que vous ne portez pas. Un papillon isolé peut sortir d’un cocon formé avant notre visite : mettez-le de côté et notez le jour.',
        'Si une larve apparaît dans une matière jusque-là intacte, téléphonez. Nous comparons avec le premier constat, nous cherchons ce qui la nourrit et nous repassons si besoin. Vous n’avez pas à prouver d’où elle vient. Une photo de l’objet et de son emplacement nous aide simplement à démarrer plus vite.',
      ],
    },
    pros: {
      titre: 'Professionnels des Yvelines : quand la matière attaquée est votre stock',
      intro: 'Un sac de farine, un rouleau de laine ou une couverture d’hôtel représentent un outil de travail. Nos [interventions pour les entreprises](/professionnels) se préparent sur devis et se placent en dehors de vos heures d’activité.',
      items: [
        { t: 'Boulangeries, épiceries, restaurants', x: 'La réserve se contrôle sac par sac, puis étagère par étagère. Le règlement (CE) n° 852/2004 encadre l’hygiène des denrées ; notre attestation documente le traitement des locaux, jamais celui des aliments.' },
        { t: 'Hôtels et résidences', x: 'Les Yvelines comptent 123 hôtels et 7 637 chambres au 1er janvier 2026 (Insee). Tapis, couvertures de laine et oreillers de plume sont examinés avec la gouvernante, par lot plutôt que par étage entier.' },
        { t: 'Ateliers, boutiques et tapissiers', x: 'Laine, soie, feutre et cuir s’y croisent. Nous isolons l’arrivage suspect, puis nous inspectons les réserves et les sols. Le client récupère sa commande, pas des larves.' },
        { t: 'Centres équestres et vente d’aliments pour animaux', x: 'Grains et granulés se gardent en volume, tandis que feutres et cuirs occupent la sellerie. Deux nourritures, deux mites possibles : la visite sépare les zones dès le départ.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites dans les Yvelines : cinq matières, cinq gestes',
      items: [
        { t: 'La laine', x: 'Lavez-la avant de la ranger, même portée une seule fois. La housse vient après, sur un vêtement parfaitement sec.' },
        { t: 'La plume', x: 'Sortez les couettes de réserve et inspectez leurs coutures. Sous le toit, un nid vide se retire en dehors de la nidification.' },
        { t: 'La farine et le riz', x: 'Un bocal par produit, une date sur le couvercle, et rien d’ouvert derrière. Achetez moins, plus régulièrement.' },
        { t: 'La graine et la croquette', x: 'Un seau à couvercle étanche remplace le sac roulé. On le vide complètement avant de le remplir.' },
        { t: 'Le tapis', x: 'Déplacez les meubles quelques fois par an et passez l’aspirateur sur l’envers. Contrôlez d’abord les bords cachés.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites dans les Yvelines (78) : protéger d’abord ce qui a de la valeur',
      paras: [
        'Un tapis de famille qui se rase, une robe de mariée dans la penderie touchée, une réserve de commerce envahie de larves : l’**urgence** se mesure à ce que vous risquez de perdre. Joignez-nous au **07 68 07 72 19**, sept jours sur sept, soir et week-end inclus, sans supplément.',
        'Dites en premier quelle matière est menacée. Notre **exterminateur de mites** vous indiquera comment l’isoler sans l’abîmer, puis fixera le traitement avec vous. En attendant, éloignez les objets sains et laissez en place le meuble suspect. Une **urgence** se gère mieux avec un foyer intact qu’avec dix cartons remués.',
      ],
    },
    mairieNote: 'La **mairie** de votre commune ne traite pas les mites chez les particuliers. Un tapis infesté ou une cuisine touchée se règle avec l’occupant, le propriétaire ou le syndic, selon l’origine. Son service d’hygiène peut être saisi si un logement laissé à l’abandon attire durablement des insectes dans l’immeuble.',
  },
}

export default fiche
