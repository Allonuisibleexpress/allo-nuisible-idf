// Mites à Roissy-en-Brie (25/12/2026). Angle : la battue. Une légende locale raconte un sanglier surgi dans la forêt de Roissy : contre les mites, on n’attend pas que la bête charge, on avance de front, pièce après pièce, sans laisser de trou dans la ligne.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/roissy-en-brie.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77390', 'Roissy-en-Brie')
const INSEE = { label: 'Insee, dossier complet, Roissy-en-Brie (77390) : logements par type, nombre de pièces et époque de construction, statut et ancienneté d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77390' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une légende de Roissy-en-Brie met en scène un sanglier qui jaillit de la forêt. Les mites surgissent aussi sans prévenir, un soir au-dessus de l’évier ou en dépliant un pull. Courir après n’avance à rien. Nous organisons une battue : on identifie l’animal, on avance en ligne d’un bout à l’autre du logement, on ne laisse aucun angle derrière soi.',
  societe: {
    titre: 'Société de désinsectisation à Roissy-en-Brie (77680) : une battue en règle contre les mites',
    paras: [
      'Dans une battue, on ne poursuit pas au hasard. On connaît l’animal, on choisit un côté, on progresse au même pas. Contre les mites, cette discipline change le résultat : une cuisine fouillée à moitié laisse filer les larves vers l’autre moitié. Notre **société de désinsectisation** arrive avec un ordre de marche, décidé d’après l’espèce et le plan de votre logement.',
      'Le premier gibier est la **mite alimentaire**, qui se nourrit de denrées sèches et se découvre en cuisine, au cellier, au garage. Le second est la **mite des vêtements**, qui ne quitte pas les matières animales, laine, soie, plume, cuir, feutre, fourrure. On ne les cherche ni au même endroit ni avec les mêmes outils. Roissy compte **23 229 habitants** (Insee), et plus d’un logement sur deux y est une maison : la ligne de battue s’étend donc du grenier au garage.',
      'Partis de Saint-Maurice, nos techniciens **Certibiocide** se déplacent chaque jour, week-end compris. Ils vérifient aussi que vous ne chassez pas le mauvais animal. Si vos soupçons portent sur un rongeur entendu dans les combles, commencez par la page [dératisation à Roissy-en-Brie](/deratisation/roissy-en-brie) ; si ce sont des piqûres qui vous réveillent, par la page [punaises de lit à Roissy-en-Brie](/punaises-de-lit/roissy-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '38,1 %', texte: 'des résidences principales offrent cinq pièces ou plus : la battue est plus longue, et le moindre recoin sauté devient un refuge.', source: INSEE },
    { valeur: '57,1 %', texte: 'datent de 1971 à 1990, quand les lotissements ont remplacé les champs de blé. Garages attenants et combles perdus sont de cette époque.', source: INSEE },
    { valeur: '100 à 300 œufs', texte: 'par femelle de mite alimentaire : manquer un seul paquet revient à laisser passer toute une portée.', source: WIKI_EN_PLODIA },
    { valeur: 'Un mois à deux ans', texte: 'pour le cycle de la mite des vêtements. Le gibier peut rester tapi longtemps avant de se montrer.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Roissy-en-Brie : cinq terrains, cinq lignes de battue',
    intro: 'Une ville en clairière, des quartiers de pavillons, un grand ensemble, un bourg et une gare : le terrain décide du point de départ et du sens de la marche.',
    zones: [
      {
        nom: 'Les quartiers de pavillons',
        texte: 'Bâtis sur d’anciens champs, ils forment l’essentiel du paysage roisséen. La ligne part **du garage** et remonte vers la cuisine. Pourquoi dans ce sens ? Parce que les gros sacs, croquettes, graines, riz en promotion, s’y trouvent si vous manquez de place ailleurs. En commençant par la cuisine, on pousse la recherche vers une pièce saine et l’on garde le foyer pour la fin.',
        photo: photoVille('roissy-en-brie', 'vue-2024.jpg', 'Vue aérienne de Roissy-en-Brie en 2024', '**Roissy-en-Brie vue du ciel** : dans une rue de pavillons, la recherche des mites alimentaires part du garage.', 'Matgrt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Roissy-en-Brie_Vue_a%C3%A9rienne_(2024).jpg'),
      },
      {
        nom: 'La Renardière et les résidences',
        texte: 'Le grand ensemble de la **Renardière** et les petits collectifs demandent une battue courte, mais serrée. Une cuisine d’appartement se traverse en quatre pas : on la fouille étagère par étagère, de la porte vers la fenêtre, sans revenir en arrière. Au bout, on vérifie le plafond. Si rien n’a été trouvé, la ligne se prolonge dans l’entrée et le séjour, puis on interroge le palier. Prévenir le gestionnaire dès ce stade évite que deux voisins cherchent la même source chacun de son côté.',
      },
      {
        nom: 'Le bourg ancien',
        texte: 'Autour de l’ancienne mairie-école de **1857**, des maisons de village ont des murs épais, une cave, parfois une remise. Le textile y prend le pas sur la cuisine. On part **du grenier** et l’on descend : tapis roulé, couvertures, matelas de laine, puis l’armoire de la chambre. Descendre évite de ramener dans une pièce traitée ce que l’on n’a pas encore examiné plus haut.',
        photo: photoVille('roissy-en-brie', 'parc-des-sources.jpg', 'La boîte à livres du parc des Sources à Roissy-en-Brie', 'Le **parc des Sources** : dans les maisons proches du bourg, la recherche des mites des vêtements commence sous le toit.', 'Frangi Alain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Roissy-en-Brie_-_parc_des_sources_de_l%27ancien_chateau_-_bo%C3%AEte_%C3%A0_livres.jpg'),
      },
      {
        nom: 'Le secteur de la gare',
        texte: 'Autour de la gare du **RER E**, des petits immeubles et des commerces. Dans un logement que vous venez de prendre, la battue se mène **avant** d’ouvrir les cartons : étagères vides, perçages, angles hauts, dessous de l’évier. Une demi-heure d’aspirateur y vaut un après-midi de tri plus tard. Les affaires ne passent la porte des placards qu’une fois le terrain reconnu.',
        photo: photoVille('roissy-en-brie', 'gare.jpg', 'L’accès à la gare RER E de Roissy-en-Brie', 'La **gare de Roissy-en-Brie** : dans un logement qui change d’occupant, on contrôle les placards vides avant d’y ranger ses denrées.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Roissy_Brie_1.jpg'),
      },
      {
        nom: 'Les lisières, entre Notre-Dame et Armainvilliers',
        texte: 'Les bois couvrent près de la moitié de la commune. Pour une maison proche des arbres, la ligne commence **dehors** : avancée de toit, abri, appentis. Un nid déserté contient des plumes dont vivent les larves de la mite des vêtements ; une mangeoire suppose une réserve de graines. On inspecte ces deux points, puis on entre par la pièce la plus proche.',
        photo: photoVille('roissy-en-brie', 'vue-2006.jpg', 'Vue aérienne de Roissy-en-Brie entourée de forêts en 2006', '**Roissy dans sa clairière** : en lisière de forêt, nids vides et graines pour oiseaux sont examinés avant l’armoire.', 'Vertounoir', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Roissy_en_Brie_2006.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Roissy-en-Brie : connaître l’animal avant de lancer la battue',
    intro: 'Un bon rabatteur sait reconnaître une trace. Quatre photos suffisent pour distinguer les deux espèces, vivantes ou non, et leurs marques sur un tissu.',
    items: [
      {
        nom: 'Le gibier de cuisine, au repos',
        texte: 'Ailes repliées, il tient du petit bâtonnet : l’avant est d’un **gris clair**, l’arrière tire sur le **cuivre**. C’est une pyrale des fruits secs. Vous pouvez la voir en janvier comme en juillet, pourvu qu’il fasse autour de 20 °C dans la pièce. Dès cette rencontre, la battue des denrées est ouverte.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : une seule rencontre suffit pour ouvrir tous les paquets du garde-manger.' },
      },
      {
        nom: 'Le gibier de cuisine, tombé',
        texte: 'Trouvé mort au bas d’une étagère, l’insecte garde son **aile en deux teintes**. Relevez l’endroit. Trois insectes dans un coin de cellier et aucun ailleurs, cela fait un bon point de départ pour la ligne. Le nombre renseigne aussi sur l’ancienneté : plus il y en a, plus l’affaire dure.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : le coin où l’on en trouve plusieurs devient le premier à fouiller.' },
      },
      {
        nom: 'Le gibier d’armoire, qui se terre',
        texte: '**Doré**, de 7 à 10 mm, il ne se lance pas vers les lampes : il court se cacher. Vous le débusquez en déplaçant un vêtement plié ou une couverture, rarement en attendant. L’adulte ne mange pas et vit pour pondre 40 à 50 œufs. Pendant que vous le cherchez des yeux, ses larves poursuivent leur repas.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : on la débusque en déplaçant les lainages, elle fuit la lumière.' },
      },
      {
        nom: 'Les traces du repas',
        texte: 'Une étoffe broutée par endroits, des **fourreaux soyeux**, des crottes teintées comme la laine : l’animal s’est nourri là. Les bords protégés, revers, ourlets, coutures, sont les plus marqués. Si la trace comporte des poils et des enveloppes vides, sans soie, elle appartient à l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves de mites** sur la laine : on suit le bord protégé du tissu pour retrouver l’animal.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une battue incomplète laisse revenir les mites à Roissy',
    paras: [
      '**Un trou dans la ligne suffit.** Vous avez fouillé tous les placards, sauf celui du haut, « où il n’y a rien ». Il contient un paquet de tisane et une décoration en blé. La mite alimentaire accepte les deux. La battue n’a de valeur que complète, et la liste des lieux compte plus que la vigueur du ménage.',
      '**Le gibier recule quand on avance.** Une larve nourrie quitte son paquet et marche jusqu’à un angle. Si vous triez lundi une moitié de cuisine et samedi l’autre, elle a pu changer de camp dans l’intervalle. Mieux vaut bloquer une matinée entière qu’étaler l’effort sur deux semaines. Notre traitement suit le même principe : les zones reliées entre elles sont traitées au cours de la même visite, et la porte qui les sépare est contrôlée des deux côtés.',
      '**Le terrain est grand.** Avec 52,5 % de maisons (Insee), Roissy offre des garages, des combles et des chambres devenues débarras. Les occupants y sont installés depuis **15,6 ans** en moyenne : assez pour accumuler les manteaux des enfants, un tapis passé de mode, une couverture en laine « pour le camping ». L’armoire de la chambre est surveillée, ces dépôts ne le sont pas.',
      '**De nouvelles bêtes arrivent.** La ville accueille une brocante deux fois par an. Un fauteuil garni de plumes, un chapeau, un tapis de laine peuvent plaire, et porter des larves. Rien n’oblige à y renoncer : examinez l’objet en plein jour avant l’achat, isolez-le au retour, et ne le faites entrer dans la chambre qu’après nettoyage.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Roissy-en-Brie (77680) : le déroulé de la battue',
    etapes: [
      { t: 'Reconnaître la trace', x: 'Vous nous adressez une photo sur WhatsApp. L’espèce est confirmée et le prix fixé : pour une cuisine ou une penderie, à partir de **120 € TTC** ; pour toute la maison ou une activité, un devis gratuit ([nos prix contre les mites](/tarifs/mites)).' },
      { t: 'Déployer la ligne', x: 'Le technicien choisit un départ et un sens, garage vers cuisine ou grenier vers chambre. Chaque meuble est ouvert dans l’ordre. Un point contrôlé est noté, une denrée infestée est mise en sac noué et quitte le logement dès que la pièce est finie.' },
      { t: 'Resserrer', x: 'Dans la zone où l’animal se tient, le traitement se concentre : **aspiration** des fentes, **vapeur sèche** sur ce qui supporte la chaleur, **froid** pour les textiles précieux, **insecticide ciblé** au fond des interstices. Les aliments, les vêtements et la literie restent en dehors de toute application.' },
      { t: 'Garder les postes', x: 'Des **pièges à phéromones** occupent les passages qui restent à surveiller. Ils retiennent des mâles et nous renseignent, sans plus. Vous recevez l’attestation et une **garantie d’un an** ; si besoin, une nouvelle battue est menée.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Roissy-en-Brie (77680) : cinq battues types',
    cas: [
      { t: 'Le sac au fond du garage', x: 'Situation type : des papillons dans la cuisine, un tri impeccable, et des croquettes stockées derrière la tondeuse. La ligne partie du garage les atteint en premier. Le sac est évacué, le sol aspiré, la porte de communication et ses joints vérifiés, puis la cuisine traitée.' },
      { t: 'La chambre devenue débarras', x: 'Imaginons une chambre dont l’enfant est parti. Couette de plume, manteau de laine, peluche ancienne : trois refuges dans un seul placard. La pièce est vidée d’un mur à l’autre. Avant le traitement, le textile sain va en housse, le reste au lavage ou au froid, et les plinthes sont traitées.' },
      { t: 'Le fauteuil de brocante', x: 'Un fauteuil acheté au printemps perd une poudre fine. Dans ce cas type, des larves occupent la garniture sous l’assise. Il est isolé, traité à la vapeur sèche si le tissu y résiste, sinon écarté. Nous contrôlons le tapis sur lequel il reposait et les rideaux derrière lui.' },
      { t: 'L’appartement au milieu de l’immeuble', x: 'Dans un collectif, une cuisine saine reçoit des papillons par la fenêtre. Il faut alors prolonger la ligne sur le palier : le gestionnaire prévient les voisins, chacun ouvre ses réserves. La source trouvée, son logement et les cuisines proches peuvent recevoir un traitement concerté.' },
      { t: 'Le dépôt d’une association', x: 'Costumes de scène, tapis, rideaux de feutre s’entassent dans un local. Une larve sur un gilet donne l’alerte. On avance portant par portant, sans mélanger les pièces vues et celles à voir. Le devis dépend du volume, et le passage se cale entre deux activités.' },
    ],
  },
  quiPaie: {
    titre: 'À qui la facture des mites à Roissy-en-Brie ? Remonter la piste avant de payer',
    paras: [
      'La piste mène à vos courses, à votre garage ou à un objet que vous avez acheté : vous prenez le traitement en charge. Près de **deux ménages roisséens sur trois** possèdent leur logement (63,8 %, Insee) et n’ont à consulter personne.',
      'La piste remonte à une date antérieure à votre bail : le bailleur doit agir. Il est tenu par la **loi du 6 juillet 1989** (article 6) de proposer un logement que n’infestent ni nuisibles ni parasites. L’absence d’animaux nuisibles figure en outre dans la définition du logement décent donnée par l’administration. Datez vos photos et adressez-lui une lettre dès la découverte.',
      'La piste s’arrête dans une partie commune : le **syndic** ou le bailleur social fait intervenir une entreprise. Une désinsectisation réalisée dans ces espaces peut être récupérée sur les charges locatives. Les situations mêlées sont expliquées dans [notre article sur le partage de la facture](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Par quelle pièce commencer quand on cherche des mites dans un pavillon de Roissy ?', a: 'Par la plus éloignée de l’endroit où vous les voyez, si elle contient des réserves : le garage pour des papillons de cuisine, le grenier pour des pulls troués. Vous revenez ensuite vers la pièce de vie, sans sauter de placard. Notez au fur et à mesure ce qui a été ouvert : cette liste nous servira à préparer le traitement et à ne pas refaire deux fois le même chemin.' },
    { q: 'Combien coûte une intervention contre les mites à Roissy-en-Brie ?', a: 'Elle est facturée **à partir de 120 € TTC** lorsque la cuisine ou la penderie est seule en cause. Au-delà d’une pièce, nous établissons un devis gratuit d’après vos photos et la surface. Ni le soir ni le dimanche n’augmentent ce montant.' },
    { q: 'J’ai acheté un tapis de laine à la brocante : comment m’assurer qu’il est sain ?', a: 'Déroulez-le dehors, regardez les bordures et l’envers, passez l’aspirateur des deux côtés. Un nettoyage avant usage est une bonne précaution, même quand l’objet paraît impeccable sur le stand. Des fils de soie ou des zones rasées à l’envers : emballez-le et envoyez-nous une photo avant de le rentrer.' },
    { q: 'Les papillons viennent-ils de la forêt d’Armainvilliers ?', a: 'Des papillons sauvages peuvent entrer le soir par une fenêtre, mais cela ne fait pas d’eux des mites. Celles de votre cuisine vivent sur vos denrées, celles de l’armoire sur vos lainages. La couleur des ailes et le lieu répondent mieux que la proximité des arbres.' },
    { q: 'J’habite la Renardière, je suis locataire : par où commencer ?', a: 'Triez votre cuisine, mettez en bocaux, photographiez ce que vous trouvez. Signalez ensuite le problème au bailleur par écrit, surtout si vos denrées sont saines. Un traitement anti-mites décidé pour plusieurs logements a plus de sens qu’une succession de demandes isolées.' },
    { q: 'Mon garage communique avec la cuisine : les mites passent-elles sous la porte ?', a: 'Un papillon franchit une porte entrouverte et une larve sait marcher. Rangez les croquettes et les graines dans des bacs étanches, et contrôlez le bas de la porte. La vraie protection reste l’absence de denrée accessible au garage.' },
    { q: 'Les affaires des enfants partis sont dans des cartons : que faut-il vérifier ?', a: 'Les pulls en laine, les manteaux, les peluches garnies de matière animale, les déguisements à plumes. Sortez-les, regardez les coutures, lavez, puis remplacez les cartons par des housses closes. Donnez ce que personne ne portera, à condition qu’il soit sain.' },
    { q: 'Le blé d’une composition décorative peut-il contenir des larves ?', a: 'Oui. L’université du Kentucky cite les décorations végétales sèches parmi les foyers négligés. Un bouquet d’épis qui perd de la poudre ou retient des fils sort du logement en sac fermé. Aspirez l’emplacement et les alentours.' },
    { q: 'Doit-on fouiller toute la maison pour un seul papillon ?', a: 'Commencez par le nommer, l’aile donne la réponse. Notez aussi la pièce et l’heure, au cas où il ne serait pas seul. Selon l’espèce, fouillez une seule famille d’objets, soit les denrées sèches, soit les matières animales. Vous réduisez déjà la battue de moitié. Si un second se montre, passez à la recherche complète.' },
    { q: 'Pourquoi les papillons semblent-ils plus actifs le soir ?', a: 'Ce que l’on peut affirmer, c’est que la mite des vêtements évite la lumière et se cache quand on allume. Celle de la cuisine se remarque surtout quand vous êtes devant l’évier ou la table. Notez l’heure et l’endroit, cela aide notre recherche.' },
    { q: 'Une larve de mite alimentaire peut-elle percer un sachet ?', a: 'Un emballage souple ne doit pas être tenu pour une barrière. Vérifiez les soudures et les rabats, même sur un paquet jamais ouvert. Le verre et les boîtes rigides à joint protègent mieux, dans les deux sens : rien n’entre, rien ne sort.' },
    { q: 'La congélation remplace-t-elle votre intervention ?', a: 'Non. Elle traite un objet, pas la maison. Un petit sachet de graines passe quatre jours à −18 °C ; un lainage emballé, deux semaines au moins, jusqu’à −20 °C. Les cocons cachés dans le meuble n’en profitent pas et réclament leur propre traitement.' },
    { q: 'Peut-on se contenter de poser des pièges ?', a: 'Un piège à phéromones retient des mâles, tandis que les femelles, les œufs et les larves lui échappent. Seul, il donne une impression de progrès. Placé après la battue, il devient intéressant : il indique si un secteur mérite d’être repris.' },
    { q: 'La naphtaline et le bois de cèdre éloignent-ils les mites ?', a: 'Ne misez pas dessus pour un foyer installé. Le cèdre a rarement un effet suffisant, écrit l’université du Kentucky. Parmi les vieilles boules, celles au paradichlorobenzène contiennent une substance que l’Union européenne n’admet plus comme biocide depuis 2008.' },
    { q: 'Que risquent mes animaux si des mites sont dans leurs croquettes ?', a: 'Remplacez le sac, par précaution, et demandez conseil au vétérinaire si l’animal a changé de comportement. Lavez la gamelle, aspirez autour. Attendez la fin du traitement de la pièce, puis transvasez le nouveau sac dans un bac fermé, sans le verser sur un ancien fond.' },
    { q: 'Ces insectes transmettent-ils des maladies ?', a: 'Aucune n’est connue, et ils ne piquent pas. Un aliment souillé se jette par hygiène. Quelques personnes peuvent présenter une réaction allergique à la mite des vêtements ; en cas de toux ou d’irritation persistante, voyez un médecin.' },
    { q: 'Mes vêtements doivent-ils être sortis avant votre arrivée ?', a: 'Non, laissez-les en place : leur position nous guide. Le technicien les examine avec vous, puis indique le lavage à chaud, le pressing, le sèche-linge ou le froid. Aucun produit n’est pulvérisé dessus.' },
    { q: 'Au bout de combien de temps voit-on l’effet du traitement ?', a: 'Les captures et les apparitions doivent diminuer de semaine en semaine. Un adulte issu d’un cocon épargné peut se montrer après coup. Nous préférons vous donner un signe à surveiller, l’absence de larves nouvelles, plutôt qu’une date promise.' },
    { q: 'Intervenez-vous également dans les villes voisines de Roissy-en-Brie ?', a: 'Oui, à [Ozoir-la-Ferrière](/mites/ozoir-la-ferriere) comme à [Pontault-Combault](/mites/pontault-combault), avec une page dédiée à chacune. Pour une autre commune d’Île-de-France, le point d’entrée est la page [traitement des mites](/services/mites).' },
    { q: 'Comment vous décrire la situation en deux minutes ?', a: 'Donnez l’animal, le terrain et la piste : une photo de l’insecte, le type de logement avec ses annexes, la liste des lieux où vous l’avez vu. Écrivez ou appelez au **07 68 07 72 19**. Le devis est gratuit et ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Roissy-en-Brie', 'forêt, légende du sanglier, lotissements et Renardière, ferme d’Ayau, brocante, gare du RER E'),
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
      titre: 'Se débarrasser des mites à Roissy-en-Brie (77680) : la battue en 7 règles',
      points: [
        '**Nommer l’animal** avant de bouger un meuble.',
        '**Partir du plus loin** : garage ou grenier, puis la pièce de vie.',
        '**Avancer sans trou**, placard après placard, dans la même matinée.',
        '**Sortir la source** : c’est elle qui nourrit les larves, seules à causer les dégâts.',
        '**Traiter la zone** par aspiration, vapeur sèche, froid ou insecticide de fente.',
        '**Compter 120 € TTC** au départ pour une pièce, un devis au-delà ([tarif détaillé](/tarifs/mites)).',
        '**Alerter vite** : une urgence se signale 7j/7, sans surcoût, et le travail est garanti un an.',
      ],
    },
    barometre: 'Les mesures données sur cette page s’appuient sur des sources publiques, énumérées plus bas. Avant de lancer votre propre recherche, deux articles sont utiles : [les mites alimentaires, d’où elles viennent](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, de l’origine au traitement](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Une trace vous laisse perplexe ? Comparez-la d’abord aux images de l’outil [identifier un nuisible](/identifier-nuisible), qui passe en revue les petites bêtes de la maison.',
    methodes: {
      titre: 'Les outils de la battue : cinq moyens d’élimination des mites, et leur place dans la ligne',
      intro: 'Un traitement réussi ressemble à une équipe où chaque rabatteur a son poste. Employés dans le désordre, ces moyens se gênent ; dans l’ordre, ils se complètent.',
      items: [
        { t: 'En tête : le tri', x: 'Il ouvre le terrain. Les denrées et les lainages sont répartis en trois groupes : sain, à soigner, perdu.' },
        { t: 'Au centre : l’aspirateur', x: 'Il ramasse ce que le tri a mis à nu, dans les angles, les rails, la trame des tapis. Son sac est jeté dehors après usage.' },
        { t: 'Sur les ailes : la vapeur sèche', x: 'Elle balaie les bords, plinthes, assises, dessous de meubles. Son action s’arrête quand la chaleur retombe, d’où l’intérêt de ne pas laisser de blanc.' },
        { t: 'En réserve : le froid', x: 'Il prend en charge les textiles qui ne supportent ni chaleur ni brosse. Le séjour est long, et la housse doit rester étanche.' },
        { t: 'En dernier : l’insecticide et les pièges', x: 'Le premier va dans une fissure que rien n’atteint, de la main d’un technicien certifié. Les seconds montent la garde une fois le traitement fini.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier la battue à notre société de désinsectisation à Roissy-en-Brie',
      items: [
        { t: 'L’habitude du terrain', x: 'Maison, appartement, dépôt : chaque plan appelle son ordre de recherche, et nous le fixons dès l’arrivée.' },
        { t: 'L’animal identifié', x: 'Votre photo est regardée par un professionnel avant tout engagement.' },
        { t: 'Un prix dit à l’avance', x: 'Dès 120 € TTC, sans supplément de week-end, avec un devis pour les surfaces plus grandes.' },
        { t: 'Un choix de moyens', x: 'Un traitement avec insecticide ou sans, selon l’étendue, vos enfants, vos animaux et vos textiles.' },
        { t: 'Des voisins qui n’en sauront rien', x: 'Demandez un véhicule sans marquage, il est prévu pour cela.' },
        { t: 'Un dossier complet', x: 'L’attestation précise l’espèce trouvée et les pièces traitées. Elle reste utile lors d’une vente, d’une location ou d’un contrôle.' },
      ],
    },
    attente: {
      titre: 'En attendant la battue à Roissy-en-Brie : préparez le terrain',
      faire: [
        'Faire le **tour des annexes** et noter ce qu’elles contiennent.',
        'Emballer les **denrées infestées**, nouer le sac, le sortir.',
        'Photographier l’**insecte** et l’endroit où il se trouvait.',
        'Laisser les **lainages** à leur place, sans les secouer.',
        'Dégager l’accès au **garage** et à la trappe des combles.',
      ],
      eviter: [
        'Commencer un **grand tri** que l’on ne pourra pas terminer dans la journée.',
        'Transférer un **sac de graines** du garage vers le cellier.',
        'Traiter soi-même un **placard de cuisine** à l’aérosol.',
        'Poser un **objet de brocante** non contrôlé sur un tapis de laine.',
        'Relâcher l’attention après la **première capture**.',
      ],
      note: 'La trace montre des poils, pas de soie ? Ce n’est pas le même animal : rendez-vous sur [l’article qui décrit l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Roissy-en-Brie, nous calculons le prix d’après le terrain à couvrir : une pièce, plusieurs, ou la maison avec garage et combles. Un appel et quelques images suffisent pour vous le communiquer, sans obligation d’accepter.',
    garantie: {
      titre: 'Si une bête a franchi la ligne : notre garantie à Roissy-en-Brie',
      paras: [
        'Une battue bien menée peut laisser un cocon, et ce cocon donnera un papillon. L’événement est attendu et ne traduit pas un nouveau départ. Consignez-le, sans rouvrir tous les placards.',
        'Des larves neuves ou une denrée tissée de fils imposent en revanche de reprendre la recherche. Vous êtes couvert **un an** : dites-nous où, nous relançons la ligne depuis ce point, en repassant par les pièces voisines, et refaisons un traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels et associations de Roissy-en-Brie : une battue sans fermer longtemps',
      intro: 'Commerces du centre, restauration, équipements culturels : le terrain change, la rigueur demeure. Nous convenons avec vous d’une plage calme et d’un devis précis.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Réserve sèche, dessous de plans, arrière des bacs : la ligne avance du quai vers la cuisine. Le règlement (CE) n° 852/2004 impose des procédures contre les organismes nuisibles.' },
        { t: 'Boulangeries et épiceries', x: 'La farine et les fruits secs se contrôlent par lot. Un sac suspect quitte la rangée avant que l’on touche au suivant.' },
        { t: 'Salles, ateliers et associations', x: 'Costumes, tentures, tapis de scène : la laine et le feutre s’y conservent longtemps. L’inventaire précède le traitement, portant après portant.' },
        { t: 'Loueurs et agences', x: 'Entre deux locataires, un logement vide se contrôle vite. L’attestation accompagne ensuite l’état des lieux.' },
      ],
    },
    prevention: {
      titre: 'Après la battue, cinq habitudes pour que les mites ne reviennent pas à Roissy',
      items: [
        { t: 'Réduire le terrain', x: 'Moins de réserves au garage, moins de cartons au grenier : la prochaine inspection tiendra dans la matinée.' },
        { t: 'Fermer les greniers à grain', x: 'Riz, semoule, graines et croquettes vivent en bacs rigides, avec un couvercle qui joint.' },
        { t: 'Mettre les achats d’occasion à l’écart', x: 'Un objet de laine, de plume ou de cuir attend au garage, emballé, jusqu’à son nettoyage.' },
        { t: 'Faire une ronde par saison', x: 'Toujours dans le même ordre, pour ne rien sauter : dehors, garage, cuisine, chambres, combles.' },
        { t: 'Ranger propre', x: 'Un lainage lavé, sec, sous housse n’a plus l’odeur de transpiration qui attire les larves.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Roissy-en-Brie (77680) : l’animal est là, appelez',
      paras: [
        'Un service à assurer dans un restaurant, des costumes attendus pour une représentation, des larves dans les céréales du matin : ces **urgences** ne tombent pas toujours en semaine. Nous répondons tous les jours, soir compris, et la facture n’en est pas alourdie.',
        'Au bout du **07 68 07 72 19**, un **exterminateur** vous demande une image, vous indique par quel côté commencer et vous donne le prix du traitement. La date de la visite à Roissy-en-Brie est arrêtée pendant l’appel. Dites **urgence**, nous comprenons.',
      ],
    },
    mairieNote: 'Les mites d’un logement se règlent avec le **propriétaire** ou le **syndic**, non avec la **mairie de Roissy-en-Brie**. Celle-ci garde un rôle quand l’insalubrité d’un bâtiment touche d’autres habitants : son service d’hygiène peut alors être saisi.',
  },
}

export default fiche
