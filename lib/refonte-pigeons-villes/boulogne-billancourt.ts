// Dépigeonnage à Boulogne-Billancourt (26/12/2026). Angle : les lignes de l’architecture des années 1930 et des quais, une protection dessinée dans l’axe.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/boulogne-billancourt.txt et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('92012', 'Boulogne-Billancourt')
const INSEE = { label: 'Insee, dossier complet, Boulogne-Billancourt (92012), RP 2023 : période d’achèvement et types de logement', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92012' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Une façade des années 1930 tient à peu de chose : un trait horizontal, un angle arrondi, une rambarde nette. Un filet de travers, et le dessin s’effondre. À Boulogne-Billancourt, nous posons nos protections anti-pigeons comme un architecte tire une ligne : droite, fine, exactement à sa place.',
  societe: {
    titre: 'Société de dépigeonnage à Boulogne-Billancourt (92100) : suivre le trait de la façade',
    paras: [
      'Le pigeon et l’architecte moderne ont un goût commun : le **plan horizontal**. Toit plat, auvent sans décor, longue coursive, appui continu d’une fenêtre à l’autre. Ce que le second a voulu pour la lumière, le premier l’utilise pour dormir. Notre **société de dépigeonnage** lit donc votre immeuble comme un dessin, repère les lignes accueillantes et y place une barrière qui suit leur tracé au lieu de le couper.',
      'Boulogne-Billancourt possède un **riche patrimoine de l’entre-deux-guerres**, voisin d’immeubles haussmanniens, de maisons ouvrières en brique, de grands ensembles et de résidences récentes. Dans une même rue, il faut parfois changer de vocabulaire tous les dix mètres. Un fil presque invisible ici, un filet de loggia là, un grillage sous une toiture un peu plus loin. Le matériel change, l’exigence d’alignement reste.',
      'Nous venons de **Saint-Maurice** et travaillons aussi bien un samedi qu’un lundi, au même prix. Les appartements avec balcon forment le quotidien du métier, mais nos équipes montent également sur les toitures et traitent les façades, sur devis. Un ancien nid laisse parfois derrière lui des larves amatrices de plumes : la page [anthrènes à Boulogne-Billancourt](/anthrenes/boulogne-billancourt) vous aide à les reconnaître.',
    ],
  },
  chiffres: [
    { valeur: '8 331', texte: 'résidences principales de la ville ont été achevées entre 1919 et 1945. Des façades qui ont droit à une pose soignée.', source: INSEE },
    { valeur: '96,6 %', texte: 'des logements boulonnais étaient des appartements en 2023 : l’accord de la copropriété fait partie du travail, au même titre que la perceuse.', source: INSEE },
    { valeur: '2 œufs', texte: 'composent en général une ponte de pigeon biset. Posés sur une coursive, ils arrêtent tout projet de pose jusqu’à l’envol.', source: WIKI_BISET },
    { valeur: '3 espèces', texte: 'de pigeons vivent à Paris, aux portes de la ville : biset, ramier et colombin. Les deux premières s’intéressent aux balcons.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'De l’hôtel de ville aux quais : où les pigeons trouvent leur ligne à Boulogne-Billancourt',
    intro: 'Cinq architectures, cinq silhouettes. Pour chacune, voici le trait que l’oiseau risque de repérer et celui que nous évitons d’abîmer.',
    zones: [
      {
        nom: 'Le centre et l’hôtel de ville des années 1930',
        texte: 'Une façade lisse, des fenêtres groupées, un toit plat qui déborde : le bâtiment municipal donne le ton de toute une époque. Sur un immeuble privé de la même famille, le **débord de toiture** forme une étagère abritée et la dalle supérieure, un grand plateau tranquille. On protège la rive par l’arrière, là où la vue depuis la rue ne porte pas, et l’on garde la ligne d’ombre intacte.',
        photo: photoVille('boulogne-billancourt', 'hotel-de-ville.jpg', 'La façade des années 1930 de l’hôtel de ville de Boulogne-Billancourt', 'L’**hôtel de ville** : sur ce type d’architecture, un débord horizontal suffit à accueillir une rangée d’oiseaux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_Boulogne_Billancourt_1.jpg'),
      },
      {
        nom: 'Les quais de Seine et leurs longues façades',
        texte: 'Vus de la rive opposée, les immeubles du bord de l’eau dessinent des **rubans de balcons** superposés. Rien n’interrompt la course d’un pigeon qui longe l’étage. Un seul filet posé au milieu saute alors aux yeux. La bonne échelle est celle de la travée : un modèle unique, une teinte choisie à plusieurs, une même hauteur d’accroche. De près, chacun garde son fleuve ; de loin, la façade reste régulière.',
        photo: photoVille('boulogne-billancourt', 'quai-de-stalingrad.jpg', 'Immeubles du quai de Stalingrad au bord de la Seine à Boulogne-Billancourt', 'Le **quai de Stalingrad** : des balcons en rubans, où une protection isolée se remarque de l’autre rive.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulogne-Billancourt_(92)_Quai_de_Stalingrad_214.jpg'),
      },
      {
        nom: 'La route de la Reine et les immeubles sur commerces',
        texte: 'Platanes, terrasses, garde-corps ouvragés, souches de cheminées : on retrouve ici un paysage proche de celui de Paris. Le trait à surveiller se situe à **trois niveaux** : le store du commerce, l’appui des fenêtres hautes, la corniche. Quand le premier est encombré de miettes et le dernier de brindilles, protéger seulement celui du milieu n’a guère de sens. Nous chiffrons les trois, vous fixez l’ordre.',
        photo: photoVille('boulogne-billancourt', 'route-de-la-reine.jpg', 'La route de la Reine, immeubles et commerces à Boulogne-Billancourt', 'La **route de la Reine** : du store à la cheminée, trois lignes de perchage sur un même immeuble.', 'Benjism89', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Boulogne-Billancourt_-_Cours_de_la_Reine_-_2.JPG'),
      },
      {
        nom: 'L’allée des Blanchisseuses et les résidences à balcons arrondis',
        texte: 'Le nom rappelle un ancien métier de la ville, l’architecture est bien plus récente. Balcons courbes, terrasses en retrait, escalier métallique en spirale. Une **courbe** ne pardonne pas l’approximation : un câble tendu entre deux points la coupe tout droit et laisse un croissant ouvert. Il faut multiplier les attaches et couper le filet sur mesure. Pour le dessous d’un passage couvert, on regarde d’abord les retours de poutre.',
        photo: photoVille('boulogne-billancourt', 'allee-des-blanchisseuses.jpg', 'Cour avec escalier hélicoïdal métallique et résidence à balcons, allée des Blanchisseuses à Boulogne-Billancourt', 'L’**allée des Blanchisseuses** : sur un balcon arrondi, le filet doit épouser la courbe, pas la traverser.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Blanchisseuses_-_Boulogne-Billancourt_(FR92)_-_2023-09-01_-_1.jpg'),
      },
      {
        nom: 'La rue Reinhardt et les petites maisons de brique',
        texte: 'Porte cintrée, soubassement de pierre, appuis de fenêtre aux petites grilles de fer forgé : l’échelle devient domestique. Le pigeon y dispose de peu de place, mais une **lucarne** ou un chéneau encombré peut lui convenir. Ici, trente centimètres de pics mal choisis se voient autant qu’une enseigne. Un fil, une petite grille ou un simple appui laissé libre de bacs vides donnent un résultat plus juste.',
        photo: photoVille('boulogne-billancourt', 'rue-reinhardt.jpg', 'Maison de brique rouge à soubassement de pierre et porte cintrée, rue Reinhardt à Boulogne-Billancourt', 'Une maison de la **rue Reinhardt** : sur une façade à hauteur d’homme, chaque fixation se voit.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Reinhardt_-_Boulogne-Billancourt_(FR92)_-_2023-09-02_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pigeons de Boulogne-Billancourt : la silhouette d’abord, le détail ensuite',
    intro: 'À contre-jour sur un garde-corps, tous les pigeons se ressemblent. Quelques repères permettent de les distinguer, et de comprendre à quel stade vous en êtes.',
    items: [
      {
        nom: 'Le biset, amateur d’alignements',
        texte: 'Silhouette moyenne, robe grise, cou irisé de vert et de mauve. Ses congénères sauvages occupent des falaises ; lui se contente d’une **arête de béton**. Quand plusieurs se tiennent à intervalle régulier sur un acrotère, ils utilisent un poste de repos. Quand un seul revient avec une tige au bec, il prépare un logement. La seconde scène mérite un coup de téléphone.',
        photo: { ...PH_BISET, legende: 'Un **couple de bisets** : à deux, le projet n’est plus de se reposer mais de s’installer.' },
      },
      {
        nom: 'Le ramier, habitué des lisières',
        texte: 'Un gabarit nettement supérieur, un plastron rosé et, chez l’adulte, **deux taches claires au cou**. La ville touche le bois de Boulogne et possède le parc Edmond-de-Rothschild : les arbres ne lui manquent pas. S’il choisit pourtant votre bac de lavande, la protection doit envelopper le volume du balcon, pas seulement son bord.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** au nid : l’adulte porte le blanc au cou, ses deux petits n’en ont pas encore.' },
      },
      {
        nom: 'La ponte, qui suspend le dessin',
        texte: 'Un fond de jardinière, trois tiges croisées, deux coquilles blanches. Aucun argument esthétique ne passe avant la loi : le code de l’environnement protège les nids et les œufs contre toute destruction volontaire. Nous profitons de ce délai pour **prendre les mesures**, choisir la teinte et obtenir les accords, si bien que tout est prêt au départ des jeunes.',
        photo: { ...PH_NID, legende: 'Une **ponte sur un balcon** : la pose attend, la préparation avance.' },
      },
      {
        nom: 'La coulure, qui salit la perspective',
        texte: 'Sur un enduit clair, une traînée blanche ou grise casse la géométrie d’une façade plus sûrement qu’un filet. D’après la Ville de Paris, l’**acidité** des fientes attaque la pierre. Un amas sec pose un autre problème, celui des poussières que l’on inhale. Il se retire mouillé, avec masque et combinaison, jamais à la raclette sur support sec.',
        photo: { ...PH_FIENTES, legende: 'Des **fientes en couche** sur un rebord : la forme disparaît, le support souffre dessous.' },
      },
    ],
  },
  local: {
    titre: 'Toits plats, angles ronds, longs balcons : ce que l’architecture boulonnaise offre aux pigeons',
    paras: [
      'L’ornement ancien, avec ses volutes et ses consoles, propose au pigeon une multitude de petits sièges. L’architecture de l’entre-deux-guerres fait l’inverse : elle supprime le détail et allonge les surfaces. Moins de perchoirs, donc, mais des **perchoirs plus longs**. Un appui filant de huit mètres accueille à lui seul davantage d’oiseaux qu’une façade sculptée, et rien n’y indique où s’arrête votre fenêtre et où débute celle du voisin.',
      'Le toit-terrasse mérite un regard à part. Vu d’en bas, on ne soupçonne rien. Là-haut, pourtant, il peut y avoir de l’eau qui stagne, un édicule d’ascenseur qui coupe le vent, une évacuation où s’accumulent les plumes. Un **relevé de toiture** complète alors utilement celui de la façade. Nous intervenons sur ces toits, sur devis, avec un accès défini à ce moment et une nacelle si la configuration l’exige.',
      'Il faut ensuite accorder la protection au matériau. Un enduit fin, une plaquette de parement, une tôle ou un béton n’acceptent ni la même colle ni la même cheville. Un ferronnier d’avant-guerre a pu laisser une main courante plate, une autre ronde. Nous cherchons un ancrage **réversible quand c’est possible**, dans un joint, sur une structure métallique, plutôt qu’un trou au milieu d’un panneau lisse.',
      'Reste la règle du regard. Tenez-vous sur le trottoir d’en face, puis au pied de l’immeuble, puis à votre fenêtre. Une barrière réussie disparaît depuis la première position, se devine depuis la deuxième et ne gêne pas depuis la troisième. Si elle échoue à l’un de ces **trois essais**, c’est que la teinte, la hauteur ou l’alignement est à revoir, et mieux vaut le voir sur un plan que sur l’échelle.',
    ],
  },
  intervention: {
    titre: 'Un dépigeonnage dessiné avant d’être posé : la marche à suivre à Boulogne-Billancourt (92100)',
    etapes: [
      { t: 'Le croquis', x: 'À partir de vos images, prises de face et de profil, nous marquons les lignes utilisées par les oiseaux et l’emplacement prévu des attaches. Le coût d’un balcon ou d’un rebord débute à **150 € TTC**, pose comprise. Pour une toiture, une cour, une terrasse ou une façade, il fait l’objet d’un devis gratuit ; [les tarifs sont expliqués ici](/tarifs/pigeons).' },
      { t: 'L’accord', x: 'Un filet modifie parfois l’aspect d’un immeuble. Nous vous indiquons le matériel et la teinte pour que le **syndic** puisse se prononcer. Si le bâtiment est soumis à une protection particulière, c’est à vérifier auprès du service d’urbanisme avant toute fixation.' },
      { t: 'La préparation du support', x: 'Fientes et vieux nid vide sont mouillés puis enlevés, les surfaces désinfectées. C’est aussi l’instant où l’on découvre un enduit qui sonne creux ou un métal piqué. Mieux vaut **déplacer une attache** de dix centimètres que la planter dans un support fatigué.' },
      { t: 'La pose et le recul', x: 'Pics alignés au bord, fil parallèle à la main courante, filet sans vague : la pose se juge au cordeau. Puis on descend et on regarde l’ensemble. Notre travail bénéficie d’**un an de garantie** ; un oiseau qui trouve une faille nous fait revenir.' },
    ],
  },
  cas: {
    titre: 'L’exterminateur n’a rien à faire sur une façade : cinq études de cas à Boulogne-Billancourt',
    cas: [
      { t: 'La terrasse en retrait du dernier étage', x: 'Imaginons un appartement au sommet d’un immeuble d’avant-guerre, prolongé par une terrasse étroite. Les bisets se tiennent sur l’acrotère. Fermer tout le volume gâcherait la vue. On équipe la seule ligne de crête d’un double fil, on signale l’évacuation à dégager et l’on observe pendant une saison.' },
      { t: 'L’angle arrondi', x: 'Situation type : un balcon d’angle, une rambarde courbe, un filet acheté en jardinerie qui bâille aux deux extrémités. Nous repartons du câble, avec des points d’accroche rapprochés suivant le rayon. L’ancien filet, détendu, ne doit pas rester en place : un oiseau pourrait s’y coincer.' },
      { t: 'L’atelier d’artiste', x: 'Hypothèse : de grands vitrages, une traverse métallique au milieu, des fientes qui dégoulinent sur le verre. Dans ce cas, un traitement par pics larges ferait de l’ombre sur la table de travail. Un fil placé à l’aplomb de la traverse règle la question en gardant la lumière, à condition que l’on puisse encore laver les vitres.' },
      { t: 'La travée entière côté Seine', x: 'Supposons six balcons superposés, dont deux occupés par des nids. Les quatre autres peuvent être équipés tout de suite ; les deux derniers le seront après l’envol, avec un matériel identique. Le devis annonce ces deux temps dès le départ, pour que personne ne soit surpris par le calendrier.' },
      { t: 'Le hall sous auvent', x: 'Exemple imaginé : un porche en béton, une réglette lumineuse, un nid sur la réglette. On s’assure qu’il est vide et abandonné, le gardien coupe l’alimentation, on nettoie, puis on supprime l’appui. Quelques pics en inox, placés sur toute la longueur de la réglette, suffisent sans masquer la lumière.' },
    ],
  },
  quiPaie: {
    titre: 'Façade commune, balcon privé : qui finance le dépigeonnage à Boulogne-Billancourt ?',
    paras: [
      '**Ce qui se voit de la rue intéresse tout le monde.** Même quand vous payez seul la protection de votre balcon, son apparence peut relever du règlement de copropriété. Adressez au syndic une demande accompagnée d’un schéma et d’une teinte. Une réponse écrite vous protège mieux qu’un accord donné dans l’escalier, surtout si l’immeuble change ensuite de gestionnaire.',
      '**Ce qui appartient à l’immeuble se paie ensemble** : corniche, toit-terrasse, auvent d’entrée, pignon. Le syndic consulte, fait voter si nécessaire et répartit. Précisez dès la demande ce qui relève d’un balcon privé et ce qui relève de l’acrotère commun : la répartition en sera plus simple.',
      '**Ce qui relève de l’entretien revient à l’habitant** : garder sa terrasse propre et, le cas échéant, sa gouttière dégagée, selon la liste des réparations locatives. Si vous louez, une fixation dans le mur réclame l’autorisation du bailleur. Nous avons rassemblé les situations les plus courantes dans [l’article sur le partage des frais de nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon immeuble boulonnais date des années 1930 : peut-on y fixer un filet sans l’abîmer ?', a: 'Oui, si l’ancrage est choisi pour le support. Nous cherchons d’abord un joint, une partie métallique ou une surface peu visible. Le nettoyage préalable révèle l’état de l’enduit. Si celui-ci se décolle, nous vous le disons avant de percer.' },
    { q: 'Quel est le tarif d’un dépigeonnage à Boulogne-Billancourt ?', a: 'Comptez à partir de **150 € TTC** pour un rebord ou un balcon, fourniture et pose incluses. Le prix d’une terrasse, d’un toit ou d’une façade dépend de la longueur, de la hauteur et des accords à obtenir : il figure sur un devis gratuit. Repères sur [la page des prix](/tarifs/pigeons).' },
    { q: 'Un filet va-t-il gâcher ma vue sur la Seine ?', a: 'Votre œil accommode au loin et finit par l’oublier, surtout avec une maille fine de teinte sombre ou neutre. Si la vue est votre priorité, dites-le : sur une simple rambarde occupée comme perchoir, un fil tendu peut suffire et laisse l’horizon dégagé.' },
    { q: 'Que faire quand les pigeons occupent un toit plat dont personne n’a la clé ?', a: 'Demandez au syndic ou au gardien d’organiser une visite. Tant que l’on n’a pas vu la dalle, on ignore s’il s’agit d’un reposoir ou de nids. Nos équipes interviennent en toiture ; l’accès, avec nacelle si besoin, est étudié lors du devis.' },
    { q: 'Quelle couleur de filet demander au syndic ?', a: 'Une teinte proche de ce qui se trouve derrière lui, plus que de la façade elle-même. Une loggia vue de loin paraît sombre : un filet noir y disparaît mieux qu’un blanc. Proposez une seule référence, l’assemblée tranchera plus facilement.' },
    { q: 'Les pics se voient-ils depuis le trottoir d’en face ?', a: 'Peu, s’ils sont bien alignés et placés légèrement en retrait. Ce qui attire le regard, c’est l’irrégularité : une rangée interrompue, un élément penché. Sur un appui très mince, nous préférons parfois un fil.' },
    { q: 'Mon balcon est courbe, le filet tiendra-t-il ?', a: 'Oui, avec davantage de points d’accroche. Le câble suit alors l’arrondi par petits segments au lieu de couper au plus court. C’est un cas où les mesures prises sur place comptent plus que les dimensions indiquées sur un plan de vente.' },
    { q: 'Des ramiers viennent du bois de Boulogne : reviendront-ils chaque année ?', a: 'Rien ne permet de le dire à l’avance. Le ramier niche dans les arbres et adopte de plus en plus les jardinières. Évitez de laisser un grand bac vide et protégez le volume du balcon. Si un nid contient déjà des œufs, on patiente.' },
    { q: 'À partir de quand un nid de pigeon peut-il être retiré ?', a: 'Lorsqu’il est vide et réellement abandonné, et qu’il s’agit bien du pigeon des villes. Contrôlez-le à deux reprises sans le toucher. Nous expliquons les précautions dans [retirer un nid de pigeon sur son balcon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'La ville de Boulogne-Billancourt s’occupe-t-elle des pigeons d’un immeuble privé ?', a: 'La commune gère ses rues, ses parcs et ses bâtiments. Pour une façade privée, la responsabilité revient au propriétaire ou à la copropriété. Vous pouvez en revanche lui signaler des dépôts de nourriture répétés dans l’espace public.' },
    { q: 'Quels sont les risques d’un amas de fientes sur une coursive ?', a: 'La glissade, d’abord, quand il pleut. L’inhalation de poussières, ensuite, si quelqu’un le balaie à sec : elle peut transmettre l’ornithose. Une personne immunodéprimée ne doit pas s’en approcher. Marche à suivre détaillée dans [notre guide des fientes](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Peut-on associer un dépigeonnage à un ravalement ?', a: 'C’est une bonne idée d’y penser avant. Une façade refaite offre un support propre, et la teinte de la protection se choisit avec celle de l’enduit. Prévenez-nous assez tôt, afin de caler la pose après la fin des travaux.' },
    { q: 'Que risque un oiseau face à vos installations ?', a: 'Il perd un endroit où se poser, pas davantage. Un filet doit être bien tendu pour qu’aucune aile ne s’y prenne, et les pics servent d’obstacle. Nous n’employons ni appât toxique, ni glu, ni piège.' },
    { q: 'Les bandes réfléchissantes sont-elles une solution provisoire ?', a: 'Elles surprennent, puis lassent. Sur une façade soignée, elles se voient davantage que les pigeons. Pour attendre une pose, retirez plutôt les brindilles tant qu’il n’y a pas de ponte et sortez plusieurs fois dans la journée.' },
    { q: 'J’ai un rideau métallique et une enseigne route de la Reine : que protéger en premier ?', a: 'L’élément placé au-dessus de la porte, parce que c’est lui qui salit vos clients. Viennent ensuite les appuis latéraux. Nous évitons tout ce qui gênerait le mécanisme du rideau ou l’éclairage. La pose peut se faire tôt, tard ou un dimanche.' },
    { q: 'Est-ce que mon locataire peut commander la pose lui-même ?', a: 'Il peut demander le devis, mais il a besoin de votre feu vert pour toute fixation. En tant que propriétaire, vous gardez une trace du matériel installé et de la date. Pensez à transmettre ces éléments au locataire suivant.' },
    { q: 'Faut-il aussi se méfier des rongeurs quand il y a des pigeons ?', a: 'Les graines tombées au sol profitent à toute une faune. Si vous voyez des crottes allongées ou des trous au pied d’un massif, la question change de nature : consultez [notre page sur les rats et souris de Boulogne-Billancourt](/deratisation/boulogne-billancourt).' },
    { q: 'Travaillez-vous également à Issy, Sèvres ou Saint-Cloud ?', a: 'Oui. [Issy-les-Moulineaux](/depigeonnage/issy-les-moulineaux), Meudon, Saint-Cloud et Sèvres sont toutes limitrophes, et nous nous y rendons. Côté Paris, deux pages existent : [dépigeonnage à Paris 15e](/depigeonnage/paris-15) et [dépigeonnage à Paris 16e](/depigeonnage/paris-16). Présentation complète du service [par ici](/services/pigeons).' },
    { q: 'Un pigeon s’est coincé dans un filet ancien : qui appeler ?', a: 'Ne tirez pas sur les mailles. Couvrez-le d’un linge si vous pouvez l’atteindre sans vous pencher, et joignez un centre de soins pour la faune sauvage. Appelez-nous ensuite pour remplacer ou retendre le filet, qui n’aurait pas dû bâiller.' },
    { q: 'Quelles photos préparer pour un balcon de Boulogne-Billancourt ?', a: 'Une de face depuis la rue, une de profil depuis la fenêtre, une du détail qui vous inquiète. Ajoutez l’étage et la largeur approximative. Envoyez le tout au **07 68 07 72 19** sur WhatsApp : le devis arrive sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Boulogne-Billancourt', 'morphologie urbaine, patrimoine des années 1930, quartiers'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons à Boulogne-Billancourt (92100) sans toucher au dessin de l’immeuble',
      points: [
        '**Repérez la ligne** où ils se tiennent, pas seulement la salissure.',
        '**Un appui filant** se protège d’un bout à l’autre ou pas du tout.',
        '**Une courbe** demande des attaches rapprochées.',
        '**Une teinte unique** par façade, validée par le syndic.',
        '**Une ponte en cours** repousse la pose, jamais les préparatifs.',
        '**Un support nettoyé** à l’humide, puis désinfecté, avant toute fixation.',
        '**Budget** : dès 150 € TTC pour un rebord ou un balcon, pose comprise et garantie un an ([voir le détail](/tarifs/pigeons)).',
      ],
    },
    barometre: 'L’âge des logements est publié par l’Insee, les quartiers et l’architecture sont décrits par une encyclopédie en ligne, les données sur l’oiseau viennent aussi de la Ville de Paris. Toutes les références sont listées après les questions. Envie de voir une maille en place ? Regardez [ce chantier de balcon](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un nid de moineau derrière un coffre de volet, un martinet sous une dalle : la loi les protège, eux et leur nid. Rien ne sera fermé dans ces conditions. Un doute sur l’espèce ? Utilisez [l’outil qui aide à nommer un visiteur](/identifier-nuisible).',
    methodes: {
      titre: 'Quel traitement anti-pigeons pour quelle ligne de façade ?',
      intro: 'Chaque dispositif a sa géométrie. Un point, une ligne, une surface, un volume : trouvez la forme de votre souci, le choix en découle.',
      items: [
        { t: 'Le fil, pour une arête', x: 'Rambarde fine, bord d’acrotère, traverse de vitrage. Tendu entre de petits supports, il déséquilibre l’oiseau à l’atterrissage. C’est la réponse la plus légère, réservée aux endroits où l’on se pose sans nicher.' },
        { t: 'Les pics, pour une bande', x: 'Appui de fenêtre, dessus d’enseigne, débord étroit. En inox, posés parallèlement au bord. Si la bande est profonde, on ajoute une rangée au lieu d’espacer les éléments.' },
        { t: 'Le filet, pour un volume', x: 'Loggia, balcon, courette, terrasse couverte. Le câble dessine le cadre, la maille le remplit. Il protège à la fois le sol, les meubles et les plantes, contre toutes les tailles de pigeon.' },
        { t: 'Le grillage, pour une ouverture', x: 'Prise d’air de combles, vide sous toiture, interstice derrière un bandeau. Découpé aux dimensions, il laisse passer l’air. Personne n’est enfermé : nous contrôlons l’intérieur avant de le fixer.' },
        { t: 'Le lavage, pour la surface', x: 'Eau à faible pression, retrait progressif, désinfection. Sur un parement clair, un essai discret permet de savoir si la trace s’efface ou si la matière est déjà marquée.' },
      ],
    },
    pourquoi: {
      titre: 'Notre dépigeonnage à Boulogne-Billancourt, vu par un propriétaire exigeant',
      items: [
        { t: 'Rien n’est fixé au hasard', x: 'Vous savez avant la pose où se placent les attaches, et pour quelle raison.' },
        { t: 'Le même soin en haut qu’en bas', x: 'Balcon du deuxième ou toiture du dernier, l’équipe reste la nôtre. Façades et toits sont étudiés sur devis.' },
        { t: 'Un langage que le syndic comprend', x: 'Emplacement, type de protection, teinte : trois lignes claires au lieu d’un jargon de catalogue.' },
        { t: 'Un avis honnête', x: 'Si votre appui n’est qu’un perchoir occasionnel, un traitement léger vous sera proposé, pas l’équipement de tout l’étage.' },
        { t: 'Le calendrier de la nature', x: 'Une nichée passe avant notre planning. Nous le disons tout de suite, au lieu de le découvrir ensemble le matin de la pose.' },
        { t: 'Le même tarif sept jours sur sept', x: 'Votre semaine est chargée ? Nous venons le samedi, le dimanche ou en soirée.' },
      ],
    },
    attente: {
      titre: 'D’ici la pose à Boulogne-Billancourt : préparer un chantier propre',
      faire: [
        'Relever la **largeur** et la **profondeur** du balcon, même au mètre ruban.',
        'Demander au syndic si une **teinte** a déjà été acceptée ailleurs.',
        'Descendre les **bacs vides** à la cave.',
        'Guetter la première **tige** déposée dans un angle.',
        'Photographier la façade **par temps clair**, sans zoom.',
      ],
      eviter: [
        'Visser soi-même dans un **enduit ancien**.',
        'Nouer un **filet de jardin** à la rambarde.',
        'Racler une **croûte sèche** pour « voir dessous ».',
        'Étaler de la **glu** ou de la graisse sur un appui.',
        'Escalader un **parapet** pour prendre une mesure.',
      ],
      note: 'Un grattement régulier au-dessus du salon, sans aucune trace au balcon, mérite une autre enquête : [à quel animal attribuer un bruit de plafond](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'À Boulogne-Billancourt, deux balcons de même largeur peuvent recevoir des devis différents : l’un est droit, l’autre courbe ; l’un a une rambarde de fer, l’autre un parapet plein. La forme compte autant que la longueur.',
    garantie: {
      titre: 'Une ligne qui reste droite : la garantie d’un an, façon Boulogne-Billancourt',
      paras: [
        'Un câble travaille, surtout la première année. Il s’allonge un peu, un point d’accroche se tasse, une maille prend du mou. Regardez le filet de bias une fois par trimestre : une **vague** se repère bien sous cet angle. Signalez-la et nous retendons, au titre de la garantie de pose.',
        'Même vigilance pour les pics et les fils après des travaux. Un peintre, un laveur de vitres ou un antenniste a pu déplacer un élément sans le remettre exactement. Demandez-lui de vous prévenir. Une protection **décalée de quelques centimètres** suffit à rouvrir une place, et votre pigeon la connaît déjà.',
      ],
    },
    pros: {
      titre: 'Sièges sociaux, hôtels, commerces, copropriétés : le dépigeonnage des façades en vue',
      intro: 'Quand un bâtiment reçoit du public, une trace blanche au-dessus de l’entrée parle avant l’accueil. La correction doit être aussi discrète que rapide.',
      items: [
        { t: 'Bureaux du Point du Jour', x: 'Auvents, brise-soleil, terrasses techniques. Nous distinguons les appuis occupés des surfaces épargnées pour éviter d’équiper une façade entière sans motif.' },
        { t: 'Hôtels et résidences', x: 'Appuis de chambre, enseigne, patio. L’intervention commence loin des clients, aux heures creuses, et progresse chambre après chambre.' },
        { t: 'Restaurants et boutiques', x: 'Store, bandeau, terrasse. On retire la salissure, on ferme la ligne qui la produit, et l’on rappelle que les miettes d’hier sont l’invitation de demain.' },
        { t: 'Syndics d’immeubles anciens', x: 'Un ordre de priorité par façade, les nids à part, un matériel cohérent. Voyez aussi [notre offre pour les copropriétés](/professionnels/coproprietes).' },
      ],
    },
    prevention: {
      titre: 'Une façade boulonnaise sans pigeons : cinq habitudes d’esthète',
      items: [
        { t: 'Alléger les bords', x: 'Un appui nu se surveille. Un appui chargé de pots vides devient une cachette, puis un atelier de construction pour un couple pressé.' },
        { t: 'Soigner les absences', x: 'Volet baissé et balcon encombré envoient le même message : personne ne viendra. Avant l’été, rangez l’extérieur comme l’intérieur.' },
        { t: 'Vérifier l’eau du toit', x: 'Au conseil syndical, posez la question une fois par an : les évacuations de la terrasse supérieure ont-elles été vues ? Une flaque durable fait un abreuvoir.' },
        { t: 'Garder le grain pour soi', x: 'L’article 120 du règlement sanitaire départemental proscrit la nourriture déposée dehors quand elle attire les pigeons. Et [les rats passent à table juste après](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
        { t: 'Penser aux oiseaux avant les travaux', x: 'Nouvelle pergola, brise-vue, climatiseur : chaque ajout crée une arête. Demandez-vous si l’on peut s’y poser avant de le commander.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Boulogne-Billancourt (92100) : la beauté attendra, pas la sécurité',
      paras: [
        'Une tache sur un enduit clair agace, elle ne met personne en danger. Relèvent en revanche de l’**urgence** : un hall devenu patinoire, une évacuation de terrasse obstruée qui inonde le plafond du dessous, une rangée de pics décrochée au-dessus d’un trottoir. Éloignez les passants, prévenez le gardien, puis téléphonez.',
        'Au **07 68 07 72 19**, nous faisons le tri avec vous, dimanche et jours fériés compris, sans majoration. Certaines choses se règlent d’abord, d’autres demandent le départ d’une nichée. Indiquez le mot **urgence** et le nom de votre gestionnaire : la partie commune ne se traite pas sans lui.',
      ],
    },
    mairieNote: 'La **mairie de Boulogne-Billancourt** peut vous renseigner sur les règles d’urbanisme applicables à une façade. Elle n’a pas à équiper un immeuble privé : c’est l’affaire du **propriétaire** pour un balcon, du **syndic** pour ce qui est commun.',
  },
}

export default fiche
