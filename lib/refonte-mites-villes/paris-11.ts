// Mites à Paris 11e (25/12/2026). Angle : l’arrondissement le plus dense de Paris, la mite entre voisins, cours et commerces du rez-de-chaussée.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-11.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75111', 'Paris 11e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un papillon au-dessus de l’évier, un trou dans une écharpe : dans l’arrondissement le plus dense de Paris, la première question est « d’où vient-il ? ». De votre placard, de la cour, du commerce d’en bas ? Nous remontons jusqu’au foyer des mites, puis nous traitons, dans la cuisine comme dans la penderie.',
  societe: {
    titre: 'Société de désinsectisation à Paris 11e (75011) : trouver d’où viennent vos mites',
    paras: [
      'Près de **38 000 habitants au km²**, des immeubles anciens, des cours partagées, des bars et des épiceries en pied d’immeuble : dans le 11e, une cuisine n’est jamais loin d’une autre. Quand des mites apparaissent, la tentation est grande d’accuser le voisin. Notre **société de désinsectisation** commence pourtant par le plus proche : vos propres paquets, vos propres lainages. Si le foyer n’y est pas, nous élargissons, porte après porte.',
      'Encore faut-il savoir quel insecte on suit. La **mite alimentaire** grandit dans la farine, la semoule, les noix ou les croquettes. La **mite des vêtements** préfère la laine, la soie, les plumes et le feutre. Dans un studio où le coin cuisine fait face au portant, les deux peuvent se croiser dans la même pièce, sans jamais partager leur repas. Le traitement de l’une ne sert à rien contre l’autre.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice** et se déplacent 7 jours sur 7, soirs et week-ends au même tarif. Ils sont habitués aux insectes que l’on confond : l’[anthrène à Paris 11e](/anthrenes/paris-11), dont la larve velue troue aussi la laine, ou le [cafard à Paris 11e](/cafards/paris-11), qui court et se cache quand on allume la cuisine.',
    ],
  },
  chiffres: [
    { valeur: '138 170', texte: 'habitants dans le 11e : derrière chaque cloison, un autre placard à provisions et une autre penderie.', source: GEO },
    { valeur: '3,65 km²', texte: 'de surface seulement, d’où près de 38 000 habitants au km², la plus forte densité de Paris.', source: GEO },
    { valeur: '12 à 14 mm', texte: 'pour la larve de mite alimentaire arrivée à maturité : c’est elle que l’on voit grimper au mur de la cuisine.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements, déposés sur une fibre animale, à l’abri de la lumière.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites dans le 11e : cinq façons d’entrer, de la cour pavée au dernier étage',
    intro: 'Folie-Méricourt, Saint-Ambroise, Roquette, Sainte-Marguerite : les quatre quartiers administratifs n’ont pas le même bâti. Nous n’y ouvrons donc pas les mêmes portes en premier.',
    zones: [
      {
        nom: 'La Roquette et les cours du faubourg Saint-Antoine',
        texte: 'Les anciennes **cours d’artisans du bois** sont devenues logements, ateliers et bureaux. Autour des mêmes pavés, une cuisine, un bureau et un atelier peuvent ainsi se faire face. Un papillon qui sort par une fenêtre en trouve une autre à quelques mètres. Ici, nous demandons toujours quelles ouvertures donnent sur la cour, et si un voisin a vu la même chose que vous.',
        photo: photoVille('paris-11', 'cour-etoile-or.jpg', 'Les façades, les verrières d’ateliers et les arbres de la cour de l’Étoile-d’Or à Paris', 'La **cour de l’Étoile-d’Or** : quand plusieurs logements ouvrent sur la même cour, une mite alimentaire peut passer d’une fenêtre à l’autre.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_de_l%27%C3%A9toile_d%27or_au_fond.jpg'),
      },
      {
        nom: 'Oberkampf et la Folie-Méricourt',
        texte: 'La **rue Oberkampf** aligne bars, restaurants et épiceries au pied d’immeubles anciens. Farine, riz et épices stockés au rez-de-chaussée, cuisines d’habitation juste au-dessus : l’échange peut se faire dans les deux sens. Nous regardons la porte de service, la cage d’escalier et la réserve si le commerçant nous l’ouvre. Un traitement décidé d’un commun accord, en bas et à l’étage, fait gagner un temps précieux.',
        photo: photoVille('paris-11', 'rue-oberkampf.jpg', 'La rue Oberkampf, ses commerces et ses immeubles anciens', 'La **rue Oberkampf** : une réserve de denrées en bas, des cuisines au-dessus, et les mites alimentaires entre les deux.', 'Philipp Hertzog', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rue_Oberkampf.jpg'),
      },
      {
        nom: 'Le boulevard Richard-Lenoir et son marché',
        texte: 'Sur le terre-plein qui couvre le canal Saint-Martin depuis **1860** se tient le **marché Bastille**. Fruits secs, graines et légumineuses s’y achètent au poids, comme sur tout marché. Rien de suspect là-dedans, mais un sachet en papier n’arrête pas une larve. Entre le retour du marché et le rangement, c’est le contenant qui décide si un œuf invisible restera seul ou fera des petits dans tout le placard.',
        photo: photoVille('paris-11', 'marche-bastille.jpg', 'Les structures du marché Bastille sur le terre-plein du boulevard Richard-Lenoir', 'Le **marché Bastille** : les denrées achetées au poids passent en bocal dès le retour, avant de rejoindre l’étagère.', 'Patrick Nouhailler', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:March%C3%A9_Bastille,_boulevard_Richard-Lenoir,_30_June_2012.jpg'),
      },
      {
        nom: 'Voltaire, la place Léon-Blum et la mairie',
        texte: 'Immeubles **haussmanniens**, parquets, cheminées, commerces au rez-de-chaussée : le long du **boulevard Voltaire**, c’est la mite des vêtements qui retient notre attention. Les fentes d’un vieux parquet gardent poussières et peluches de laine, le bord d’un tapis repose sur une plinthe où l’aspirateur ne va pas. Nous soulevons les tapis avant même d’ouvrir la penderie.',
        photo: photoVille('paris-11', 'mairie-du-11e.jpg', 'La mairie du 11e arrondissement vue du boulevard Voltaire', 'La **mairie du 11e**, boulevard Voltaire : dans les appartements anciens du quartier, le dessous des tapis passe avant la penderie.', 'FLLL', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mairie_du_11e_vue_du_Bd_Voltaire.JPG'),
      },
      {
        nom: 'Sainte-Marguerite, vers la place de la Nation',
        texte: 'Entre la rue de Charonne et la **Nation**, l’église **Sainte-Marguerite** et ses squares voisinent avec des immeubles à toits et corniches où un pigeon peut nicher. Un **nid abandonné** contient des plumes et des débris dont la mite des vêtements se nourrit. Si vous logez sous les toits et que vos pulls se trouent sans raison, le foyer se trouve peut-être de l’autre côté du plafond.',
        photo: photoVille('paris-11', 'sainte-marguerite-square.jpg', 'Le clocher et les toits de l’église Sainte-Marguerite vus à travers les arbres du square Raoul-Nordling', 'Les toits autour de **Sainte-Marguerite** : un ancien nid d’oiseau peut nourrir des larves de mites des vêtements juste au-dessus d’une chambre.', 'Poulpy', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Sainte-Marguerite,_Paris_-_View_from_Square_Raoul-Nordling.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite partage votre logement du 11e ? Quatre portraits',
    intro: 'Dans une seule pièce à vivre, le lieu ne suffit plus à trancher : la cuisine et les vêtements sont au même endroit. Fiez-vous alors à l’aile, au vol et à la trace laissée.',
    items: [
      {
        nom: 'Le papillon de cuisine : une aile, deux teintes',
        texte: 'Gris pâle près de la tête, **cuivre** vers la pointe : ce contraste l’écarte aussitôt de la mite des vêtements. Il vole le soir et se pose sur un mur ou un plafond. S’il est là, c’est qu’une larve a trouvé de quoi manger et qu’il fait environ **20 °C** chez vous, le seuil à partir duquel les papillons sortent, chauffage aidant, même en plein hiver.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : ailes grises puis cuivrées, le signe qui l’écarte de la mite des vêtements.' },
      },
      {
        nom: 'Le papillon mort, trouvé au fond du placard',
        texte: 'Ne le balayez pas tout de suite. Même desséché, il renseigne : son aile garde sa **frontière de couleur**, et l’endroit où il gît indique une étagère à fouiller. Cherchez autour des **grains collés par un fil** ou un voile de soie à la surface de la semoule. Plus vous trouvez d’insectes, plus l’installation est ancienne.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : un indice à photographier avant de passer l’éponge dans le placard.' },
      },
      {
        nom: 'Le petit papillon doré qui file à l’ombre',
        texte: 'Plus court, de **7 à 10 mm**, uni et brillant comme de la paille, il s’éloigne de la lampe au lieu de s’en approcher. Vous le verrez surtout en décrochant un manteau. Il ne mange rien lui-même et ne pique pas. Ses larves, d’un blanc crème, vivent dans la fibre et peuvent y rester **d’un mois à deux ans** avant de devenir adultes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** fuit la lumière : on la surprend en déplaçant un manteau ou un tapis.' },
      },
      {
        nom: 'La trace : trous, soie et grains colorés',
        texte: 'La larve signe son passage. Un **fourreau de soie** collé au tissu, des grains minuscules de la même teinte que le pull, un trou au bord irrégulier sous un col : c’est une mite. Des **peaux velues** vides, sans aucun fil, orientent vers l’anthrène. Posez le vêtement à plat sous une lumière rasante et photographiez l’envers.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : fibres rasées et grains sombres laissés par les larves de mites.' },
      },
    ],
  },
  local: {
    titre: 'Vivre serrés, partager une cour : ce que la densité du 11e change face aux mites',
    paras: [
      'Dans une maison isolée, le foyer est forcément chez soi. Dans un immeuble du 11e, il existe **trois hypothèses** : votre logement, un logement voisin, un local du rez-de-chaussée. Nous les examinons dans cet ordre, parce que la première est la plus simple à vérifier. Un seul paquet de semoule ouvert, tombé derrière un meuble, explique déjà des semaines de papillons.',
      'La deuxième hypothèse demande un peu de diplomatie. La mite alimentaire adulte **vole** ; une fenêtre sur cour, une porte palière ou une gaine lui ouvrent la voie. Parler tôt à la voisine du dessous n’a rien d’humiliant : avoir des mites ne dit rien de l’hygiène d’une cuisine, l’insecte ayant pu entrer dans un paquet déjà fermé en magasin. Deux placards triés au même moment règlent ce qu’un seul ne règle pas.',
      'La mite des vêtements, elle, voyage autrement. Elle fuit la lumière et circule plutôt **avec les objets** : un manteau de seconde main, un tapis donné, un fauteuil hérité, un carton remonté de la cave. Si votre logement est petit et que vos affaires d’hiver attendent dans une valise ou sous un lit, c’est cet endroit calme et sombre que les larves choisissent, pas le pull que vous mettez chaque semaine.',
      'Il y a enfin l’effet du manque de place. Quand les placards débordent, on ne voit plus le fond : un sachet de graines oublié, une boîte de cacao entamée, un bouquet d’épis séchés posé en haut du meuble. Ces oublis sont le véritable moteur d’une infestation. Notre travail consiste à les retrouver un par un, avec vous, avant de sortir le moindre appareil.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Paris 11e (75011) : du premier message au dernier contrôle',
    etapes: [
      { t: 'Vous écrivez, nous identifions', x: 'Une image nette de l’insecte, des fils ou du trou suffit. Nous répondons par un nom, puis par un montant : **dès 120 € TTC pour une pièce**, devis gratuit pour le logement complet ou un commerce ([voir les tarifs mites](/tarifs/mites)). Dites-nous aussi s’il y a une cour, un commerce dessous ou une cave.' },
      { t: 'Nous fouillons, étagère par étagère', x: 'Paquets, dessous de tiroirs, trous de taquets, haut des meubles, angles du plafond : voilà pour la cuisine. Tapis, valises, dessous de lit, cols et coutures : voilà pour la laine. Vous restez à côté du technicien, car vous seul savez ce qui n’a pas bougé depuis un an.' },
      { t: 'Nous traitons, support par support', x: 'L’**aspiration** retire cocons et larves, la **vapeur sèche** passe sur les étagères et les tissus qui l’acceptent, le **froid** s’occupe des lainages fragiles. Un **insecticide** ne complète le travail que dans les fentes et les plinthes, loin des aliments, du linge porté et de la literie.' },
      { t: 'Nous vérifions, avec des témoins', x: 'Des **pièges à phéromones** captent les mâles encore en vol et donnent une mesure objective. S’ils se remplissent alors que votre logement est propre, l’hypothèse du voisin ou du local reprend du poids. La **garantie d’un an** permet de revenir si besoin, attestation à l’appui.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 11e (75011) : cinq scénarios d’immeuble',
    cas: [
      { t: 'Les papillons entrent par la fenêtre de la cour', x: 'Situation type : placards impeccables, tout est en bocaux, et pourtant un papillon se pose chaque soir près de la fenêtre. Nous contrôlons d’abord votre logement pour l’écarter, piège témoin à l’appui. S’il reste sain, notre compte rendu vous aide à parler au voisinage ou au syndic sans accuser personne.' },
      { t: 'Le studio où cuisine et penderie se touchent', x: 'Imaginons un portant à deux mètres des plaques de cuisson. Des papillons volent, un gilet est troué : le réflexe est d’y voir une seule cause. Or il peut y avoir deux espèces, ou une mite de cuisine et un accroc sans rapport. Nous identifions chaque trace avant de choisir le traitement.' },
      { t: 'L’épicerie et l’appartement du dessus', x: 'Cas imaginé : la réserve garde des sacs de légumineuses, l’occupant du dessus voit des larves au plafond. Traiter l’un sans l’autre reviendrait à vider une barque percée. Nous proposons deux visites rapprochées, un devis par partie et un suivi par pièges dans les deux locaux.' },
      { t: 'Le manteau chiné qui n’était pas seul', x: 'Un beau manteau de laine trouvé d’occasion rejoint la penderie. Quelques mois plus tard, trois pulls sont percés. Dans ce scénario, nous isolons la pièce d’origine, inspectons ses voisines une à une et traitons le fond du meuble, les rails et la plinthe pendant que les textiles partent au nettoyage.' },
      { t: 'L’atelier transformé en logement', x: 'Verrière, poutres, plancher ancien, meubles hauts : dans un volume de ce type, les cocons peuvent se loger loin de la source. On suivrait les murs depuis la cuisine jusqu’aux angles supérieurs, puis on contrôlerait tapis et tentures. Un traitement en hauteur se prévoit dès le devis, d’où l’intérêt d’une photo d’ensemble.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, bailleur, copropriété : qui paie le traitement anti-mites dans le 11e ?',
    paras: [
      'La règle la plus courante est simple : un foyer né dans vos provisions ou dans vos habits se traite **à vos frais**, que vous soyez locataire ou propriétaire occupant. Personne d’autre n’a la main sur le contenu de vos placards.',
      'Elle s’inverse quand le problème **précède votre arrivée**. L’article 6 de la loi du 6 juillet 1989 impose au bailleur de délivrer un logement exempt de toute infestation d’espèces nuisibles et parasites. Des cocons découverts à l’état des lieux, des papillons dans une cuisine vide : écrivez au propriétaire avec des photos datées, le jour où vous les constatez, sans commencer par tout nettoyer.',
      'Si la source est **commune** (nid sous la toiture, local partagé, réserve d’un commerce), la question revient au syndic ou au commerçant concerné. La désinsectisation des parties communes fait partie des charges que le bailleur peut répercuter. Notre attestation indique où se trouvait le foyer, ce qui évite de débattre à l’aveugle. À lire aussi : [nuisibles en location ou en copropriété, la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mes mites à Paris 11e viennent-elles de chez moi ou de chez le voisin ?', a: 'Commencez par chez vous : ouvrez tout, croquettes et épices comprises. Aucun fil, aucune larve, et des papillons continuent d’arriver ? La piste d’un autre logement devient sérieuse. Un piège témoin placé dans une cuisine vérifiée aide à le confirmer.' },
    { q: 'Ma cuisine donne sur une cour du faubourg Saint-Antoine : faut-il garder la fenêtre fermée ?', a: 'Fermer limite les entrées de papillons, mais ne supprime pas un foyer. Une mite qui entre chez vous ne trouvera où pondre que si des denrées sont accessibles. Des bocaux étanches comptent donc plus que la fenêtre.' },
    { q: 'J’habite au-dessus d’un restaurant rue Oberkampf : à qui parler en premier ?', a: 'Au restaurateur, simplement, puis au syndic si rien ne bouge. Un professionnel de l’alimentation est tenu par le règlement (CE) n° 852/2004 de maîtriser les nuisibles. Nous pouvons intervenir des deux côtés, avec un devis pour chacun.' },
    { q: 'Quel budget prévoir contre des mites dans un studio du 11e ?', a: 'Une seule pièce à traiter, cuisine ou penderie, démarre à **120 € TTC**. Si les deux mites sont présentes ou si le logement entier est concerné, le devis est gratuit et vous parvient avant notre venue ([grille des prix](/tarifs/mites)).' },
    { q: 'Les fruits secs du marché Bastille peuvent-ils contenir des œufs de mites ?', a: 'Comme ceux de n’importe quel commerce, c’est possible, sans que le vendeur s’en aperçoive. Transvasez dans un bocal fermé en rentrant. Pour un petit sachet douteux, **quatre jours à −18 °C** au congélateur suffisent, d’après l’université du Kentucky.' },
    { q: 'J’ai un appartement haussmannien boulevard Voltaire : le parquet peut-il abriter des mites ?', a: 'Oui, surtout sous un tapis ou le long d’une plinthe, où s’amassent les peluches de laine. Les larves y trouvent à la fois l’ombre et le repas. L’aspiration lente des joints fait partie de notre passage.' },
    { q: 'Je loge sous les toits près de la Nation : un nid de pigeon peut-il expliquer mes pulls troués ?', a: 'L’hypothèse tient debout : plumes et débris nourrissent la larve de la mite des vêtements, et celle de l’anthrène. Il faut un accès à la toiture, donc l’accord du syndic. Nous notons ce point dans le compte rendu pour l’appuyer.' },
    { q: 'Mon bar ou mon épicerie du 11e reçoit du public tard : pouvez-vous passer hors ouverture ?', a: 'Oui, le matin tôt, en soirée ou le week-end, sans supplément. Le montant se fixe sur devis après un point sur la surface et les stocks. Les denrées sont mises à l’écart avant tout traitement ([offre pour les professionnels](/professionnels)).' },
    { q: 'Les mites alimentaires peuvent-elles manger mes vêtements ?', a: 'Non. Leur larve se nourrit de denrées sèches, jamais de laine. Si vos habits sont troués en même temps, il s’agit d’un second insecte ou d’une simple usure. Notre article explique [comment distinguer les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Pourquoi reste-t-il des papillons après un grand ménage de la cuisine ?', a: 'Parce que la larve quitte l’aliment pour se transformer ailleurs : angle du plafond, charnière, fente du meuble. Vous avez jeté le garde-manger, pas les cocons. C’est ce qui reste à aspirer et à traiter.' },
    { q: 'Un paquet jamais ouvert peut-il être infesté ?', a: 'Oui, l’infestation peut dater d’avant l’achat, et une larve sait passer un carton ou un film mince. Regardez les plis et les coins : une fine toile ou un petit trou doivent alerter, même si la date de péremption est lointaine.' },
    { q: 'Quelles denrées contrôler en priorité ?', a: 'Les farines grossières et les semoules d’abord, puis les noix, les fruits secs, le chocolat, le lait en poudre, les croquettes et les graines pour oiseaux. Continuez par le riz, les pâtes, les légumineuses, le thé, le cacao et les épices.' },
    { q: 'Les pièges vendus pour les mites règlent-ils le problème ?', a: 'Non, ils n’attirent que des **mâles**. Les femelles déjà fécondées continuent de pondre dans vos paquets. Un piège sert à savoir, pas à supprimer : nous l’employons après le traitement, pour contrôler.' },
    { q: 'Quels vêtements les mites attaquent-elles dans une penderie ?', a: 'Laine, cachemire, soie, fourrure, plumes, feutre, cuir. Les pièces rangées sans lavage sont les plus exposées, car la transpiration attire les larves. Un habit que l’on porte chaque semaine est rarement touché.' },
    { q: 'La machine à laver tue-t-elle les larves de mites ?', a: 'Un **lavage à chaud** en vient à bout, tout comme le sèche-linge ou le nettoyage à sec. Trop chaud pour un cachemire ? Le froid prend le relais.' },
    { q: 'Combien de temps laisser un lainage au congélateur ?', a: 'Comptez **deux semaines au minimum**, entre −18 et −20 °C, dans un sac étanche. C’est la durée recommandée pour des textiles, plus longue que pour un petit paquet de graines, car il s’agit de protéger une fibre épaisse et ses replis.' },
    { q: 'Faut-il craindre pour la santé quand on vit avec des mites ?', a: 'Aucune des deux ne pique ni n’est connue pour transmettre une maladie. Des réactions allergiques sont possibles avec la mite des vêtements : parlez-en à un médecin si vous avez un doute. Si vous avez des boutons, vérifiez plutôt la piste des [punaises de lit à Paris 11e](/punaises-de-lit/paris-11).' },
    { q: 'Que dois-je préparer avant la venue du technicien ?', a: 'Gardez un échantillon de ce que vous avez trouvé, dans un sachet fermé, et libérez l’accès aux placards. Ne jetez pas tout la veille : un paquet infesté est une preuve qui nous mène au foyer.' },
    { q: 'Traitez-vous aussi les mites dans les arrondissements voisins du 11e ?', a: 'Oui : [Paris 3e](/mites/paris-3), [Paris 4e](/mites/paris-4), [Paris 10e](/mites/paris-10), [Paris 12e](/mites/paris-12) et [Paris 20e](/mites/paris-20). Notre méthode complète est décrite sur la page [traitement contre les mites](/services/mites).' },
    { q: 'Comment joindre rapidement un exterminateur de mites dans le 11e ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp, photo à l’appui. Indiquez l’étage, la présence d’une cour ou d’un commerce au rez-de-chaussée et ce que vous avez déjà trié. Le devis du traitement ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('11e arrondissement de Paris', 'densité, quartiers, faubourgs, limites'),
    wiki('Boulevard Richard-Lenoir', 'canal Saint-Martin couvert en 1860, marché Bastille'),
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
      titre: 'Se débarrasser des mites à Paris 11e (75011) : sept repères',
      points: [
        '**Chercher chez soi d’abord**, puis dans la cour, puis au rez-de-chaussée.',
        '**Deux mites, deux régimes** : denrées sèches pour l’une, fibres animales pour l’autre.',
        '**Écraser les papillons** ne remplace pas un traitement : le foyer continue de nourrir des larves.',
        '**Une pièce traitée** : dès 120 € TTC ; logement entier ou local, sur devis ([prix](/tarifs/mites)).',
        '**Quatre outils** : aspirateur, vapeur sèche, froid et insecticide ciblé, plus des pièges témoins.',
        '**Aliments, vêtements et literie** restent à l’écart de tout produit.',
        '**En urgence comme en semaine**, même tarif 7j/7, et une garantie d’un an.',
      ],
    },
    barometre: 'Densité, taille des larves, nombre d’œufs : ces données sont publiques et leurs sources figurent au bas de la page. Pour comprendre comment un paquet devient un foyer, lisez [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'L’insecte s’est envolé avant la photo ? Comparez de mémoire avec notre outil [identifier un nuisible](/identifier-nuisible) : la couleur et le lieu suffisent à réduire les possibilités.',
    methodes: {
      titre: 'Élimination des mites dans un immeuble : nos outils, du plus léger au plus ciblé',
      intro: 'Dans un petit logement, on ne vide pas une pièce sans savoir où poser ce qu’elle contient. Notre traitement commence donc par ce qui dérange le moins et ne va plus loin que si l’infestation l’exige.',
      items: [
        { t: 'Trier sans tout jeter', x: 'Chaque paquet passe à la lumière : sain, douteux, infesté. Le premier part en bocal, le deuxième au froid si sa taille le permet, le troisième dans un sac fermé hors de chez vous. Vous gardez ce qui peut l’être.' },
        { t: 'Aspirer ce que l’éponge oublie', x: 'Les cocons se collent dans les rainures et les perçages. Une buse étroite les arrache, là où un chiffon humide glisse dessus. Même geste pour les joints d’un parquet et la lisière d’un tapis.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Elle agit au contact, sur des étagères, une assise ou une moquette. Comme son effet s’arrête avec le jet, le technicien avance lentement et recoupe ses passages.' },
        { t: 'Refroidir les matières délicates', x: 'Une étole en soie ou un bonnet en mohair ne supportent pas la chaleur. Emballés et maintenus au grand froid le temps nécessaire, ils ressortent intacts, larves mortes.' },
        { t: 'Traiter les fentes', x: 'Dernier recours et non premier réflexe : un produit professionnel, appliqué en trait fin derrière un meuble fixe ou sous une plinthe, quand des larves ont quitté leur source.' },
      ],
    },
    pourquoi: {
      titre: 'Mites dans le 11e : six raisons de nous confier l’enquête',
      items: [
        { t: 'Une lecture d’immeuble', x: 'Cour, gaine, local commercial, toiture : nous ne raisonnons pas comme si votre appartement était seul au monde.' },
        { t: 'Un avis honnête', x: 'Si le foyer n’est pas chez vous, nous vous le disons et nous l’écrivons, au lieu de traiter pour rien.' },
        { t: 'Un tarif lisible', x: 'Le prix du traitement est annoncé sur photo, identique un mardi midi et un dimanche soir.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage des produits professionnels ; chacun de nos intervenants le détient.' },
        { t: 'De la retenue', x: 'Dans une cour où tout se voit, un véhicule banalisé peut être demandé au moment du rendez-vous.' },
        { t: 'Une trace écrite', x: 'Espèce, pièces visitées, origine probable, consignes : le document sert face au bailleur, au syndic ou à un contrôleur.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage dans le 11e : que faire, que laisser en place ?',
      faire: [
        'Prendre en photo la **trace** et l’endroit exact où elle se trouve.',
        'Fermer dans un **sac étanche** les denrées qui montrent des fils ou des larves.',
        'Demander à un **voisin de palier** s’il a vu les mêmes papillons.',
        'Mettre à part le **lainage percé** et ceux qui le touchaient.',
        'Lister vos **réserves discrètes** : valise, cave, haut des placards, gamelle du chat.',
      ],
      eviter: [
        'Vider un **aérosol** au-dessus de la vaisselle ou des paquets.',
        'Déposer un sac infesté **ouvert** dans la cour ou le local à poubelles.',
        'Suspendre le vêtement troué dans la **penderie commune** de la famille.',
        'Compter sur un **sachet parfumé** pour chasser des larves installées.',
        'Refaire le plein de farine avant que les **fentes** soient traitées.',
      ],
      note: 'Les trous se multiplient, mais aucun fil de soie ? Notre dossier sur [les anthrènes et leur traitement](/blog/anthrenes-origine-traitement) vous aidera à lire les bons indices.',
    },
    tarifsIntro: 'Dans le 11e, le prix se calcule sur le nombre de pièces à traiter et sur l’espèce, pas sur l’adresse. Il vous est communiqué avant tout déplacement, à partir de vos photos.',
    garantie: {
      titre: 'Un an de garantie : que se passe-t-il si une mite réapparaît dans le 11e ?',
      paras: [
        'Dans les semaines qui suivent, un adulte peut encore émerger d’un cocon resté caché. Notez-le, sans vous alarmer. Ce que nous surveillons, c’est la tendance : des captures de plus en plus rares, aucune larve fraîche dans les bocaux ni dans la laine.',
        'Si la courbe remonte, nous revenons examiner la situation et traiter de nouveau **si besoin**, dans l’année. Ce second regard sert aussi à trancher : reprise d’un foyer oublié chez vous, ou nouvelle arrivée depuis un local voisin. Après le traitement, garder les denrées closes et ranger des lainages propres fait partie du contrat, de votre côté.',
      ],
    },
    pros: {
      titre: 'Bars, épiceries, hôtels, ateliers du 11e : protéger un local contre les mites',
      intro: 'Un commerce du 11e vit au contact des étages. Un traitement engagé tôt et documenté évite un litige avec la copropriété autant qu’une perte de stock.',
      items: [
        { t: 'Cuisines de restaurant', x: 'Sacs de farine, riz, chapelure, épices : nous inspectons la réserve, les bas de rayonnage et les angles hauts, puis remettons un compte rendu utilisable lors d’un contrôle d’hygiène.' },
        { t: 'Épiceries et cavistes', x: 'Graines, biscuits, chocolats ou paniers garnis se surveillent lot par lot. Les pièges de suivi signalent une reprise avant que la clientèle ne la remarque.' },
        { t: 'Friperies et créateurs', x: 'Un arrivage de laine ou de fourrure devrait passer une étape de contrôle avant le portant. Nous traitons cabines, réserves et présentoirs hors des heures de vente.' },
        { t: 'Salles et hôtels', x: 'Rideaux, sièges, moquettes, costumes : la matière animale y dort dans le noir. Vapeur sèche sur les textiles fixes, conseils de rangement pour le reste, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Garder un petit logement du 11e à l’abri des mites : cinq réflexes',
      items: [
        { t: 'Acheter moins, finir plus vite', x: 'Une petite quantité consommée rapidement laisse peu de temps à un cycle complet. Le bocal vidé se lave avant d’être rempli de nouveau.' },
        { t: 'Fermer pour de bon', x: 'Une pince à linge ne retient pas une larve. Un couvercle vissé ou à joint, si.' },
        { t: 'Inspecter la seconde main', x: 'Manteau, tapis, fauteuil : on regarde coutures, revers et dessous avant de leur faire une place, et on lave ce qui se lave.' },
        { t: 'Sortir les valises', x: 'Si des lainages y passent l’été, aérez-les, nettoyez-les et remettez-les en housse close plutôt qu’en vrac.' },
        { t: 'Prévenir le palier', x: 'Dire tôt que l’on a trouvé un foyer permet à chacun de vérifier ses placards, avant que l’immeuble entier s’y mette.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 11e (75011) : ne laissez pas l’immeuble s’en mêler',
      paras: [
        'Larves tombant du plafond pendant un repas, stock de restaurant compromis avant le coup de feu, costume de cérémonie percé : l’**urgence** se juge à ce que vous risquez de perdre. Décrivez-nous la situation et nous vous dirons aussitôt quoi mettre sous sac.',
        'Un **exterminateur** Certibiocide vous répond au **07 68 07 72 19**, tous les jours, soirs et jours fériés sans majoration. Le traitement anti-mites est chiffré avant le départ de Saint-Maurice, et vous restez libre d’accepter ou non.',
      ],
    },
    mairieNote: 'La **mairie du 11e** ne traite pas les mites d’un appartement. Adressez-vous à votre **bailleur** si elles étaient là avant vous, à votre **syndic** si le foyer se trouve dans une partie commune. La Ville peut être alertée quand un logement voisin insalubre met tout l’immeuble en difficulté.',
  },
}

export default fiche
