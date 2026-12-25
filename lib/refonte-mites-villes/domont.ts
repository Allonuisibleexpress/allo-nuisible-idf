// Mites à Domont (25/12/2026). Angle : le panier de poires. Les vergers valurent à la commune le surnom de « Domont-les-Poires » : quand un fruit se gâte, on le retire et l’on examine ceux qui le touchaient. Contre les mites, on raisonne de même, par contact et par cercles (l’objet atteint, ses voisins, le meuble, la pièce).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/domont.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95199', 'Domont')
const INSEE = { label: 'Insee, comparateur de territoires, Domont (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95199' }
const WIKI = wiki('Domont', 'relief, vergers, briqueteries, marché, gare')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'On l’appela « Domont-les-Poires », du temps des vergers. Qui a tenu un panier de fruits sait quoi faire d’une poire gâtée : la retirer, puis tourner et retourner celles qui la touchaient. Avec les mites, c’est pareil. Nous trouvons le paquet ou le lainage atteint, nous contrôlons ses voisins, puis nous traitons le panier.',
  societe: {
    titre: 'Société de désinsectisation à Domont (95330) : retirer la poire gâtée, sauver le reste du panier',
    paras: [
      'Une infestation de **mites** commence par un seul objet. Un sachet de noisettes, un sac de croquettes, une écharpe. S’il reste en place, ses voisins y passent : le riz posé contre la farine, le pull plié sous l’écharpe. À l’inverse, vider toute la maison pour un seul paquet revient à jeter le verger. Le travail de notre **société de désinsectisation** à Domont se tient entre ces deux excès. Il consiste à trouver l’objet de départ et à mesurer jusqu’où il a gagné.',
      'Il y a deux paniers, et ils ne se mélangent pas. Celui de la cuisine appartient à la **mite alimentaire** : céréales, graines, fruits secs, chocolat, thé, épices. Celui de la chambre et du salon appartient à la **mite des vêtements** : laine, soie, fourrure, feutre, cuir, plumes. Une farine envahie ne menace pas vos manteaux, et un tapis troué ne gâtera jamais votre semoule.',
      'Nos techniciens **Certibiocide** prennent la route à **Saint-Maurice** et passent par l’A86 et l’A1, du lundi au dimanche. Si le panier renversé l’a été par un rongeur, reportez-vous à la [dératisation à Domont](/deratisation/domont). Si les piqûres viennent du lit, la page [punaises de lit à Domont](/punaises-de-lit/domont) vous sera plus utile que celle-ci.',
    ],
  },
  chiffres: [
    { valeur: '52,8 %', texte: 'des logements domontois sont des appartements et 47 % des maisons (Insee, 2023). Placards voisins d’un côté, garages et greniers de l’autre.', source: INSEE },
    { valeur: '31,4 %', texte: 'des ménages de la commune se composent d’une seule personne. Un grand paquet entamé y reste ouvert plus longtemps, contre ses voisins d’étagère.', source: INSEE },
    { valeur: '30 à 300 jours', texte: 'c’est l’amplitude du cycle de la mite alimentaire. Dans un placard tiède, l’objet voisin est rejoint sans traîner.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'au minimum entre −18 et −20 °C : la durée qu’il faut au froid pour assainir un textile emballé dans un sac étanche.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Domont : cinq secteurs, cinq paniers à trier',
    intro: 'La ville descend de **194 mètres** au fort à **96 mètres** à la gare. Du Haut au Bas Domont, ce que les réserves contiennent change moins que l’endroit où l’on pose le panier.',
    zones: [
      {
        nom: 'Les « nouveaux villages » et les lotissements',
        texte: 'Dans les années 1980 et 1990, des pavillons et de petits collectifs ont comblé les espaces libres. Une cuisine ouverte, un cellier, un garage : trois réserves pour un seul foyer, reliées par des allées et venues. Un paquet infesté au cellier passe en cuisine le jour où l’on en a besoin. Nous retraçons ce trajet et contrôlons chaque étagère où l’objet a séjourné, pas seulement celle où on l’a trouvé.',
        photo: photoVille('domont', 'vue-aerienne.jpg', 'Vue du ciel d’un quartier de pavillons à Domont, avec ses jardins et une coulée verte', 'Un **quartier pavillonnaire domontois** : cellier, cuisine et garage forment un même panier quand les paquets circulent.', 'Mairie de Domont', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_Poiriers.jpg'),
      },
      {
        nom: 'Le vieux village, près de la mairie',
        texte: 'Murs de clôture, maisons anciennes, rues étroites. Une armoire pleine s’y transmet parfois avec la maison. Les lainages y sont serrés les uns contre les autres, et c’est précisément ce contact qui aide les larves : elles passent d’un pli à l’autre sans jamais traverser la lumière. Si vous soulevez une pile, commencez par le milieu, pas par le dessus.',
        photo: photoVille('domont', 'rue-mairie.jpg', 'Une rue du vieux Domont entre des murs de clôture et des maisons anciennes', 'Une rue du **vieux village** : dans une armoire serrée, la larve change de pull sans se montrer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Mairie_-_Domont_(FR95)_-_2024-10-13_-_1.jpg'),
      },
      {
        nom: 'Les résidences des années 1960 et 1970',
        texte: 'Petits immeubles collectifs, logements sociaux, voie ferrée non loin. Le panier devient ici un palier. Une mite de cuisine peut entrer par une porte ouverte, et l’appartement d’à côté compte dans le premier cercle. Nous conseillons d’en parler tôt, sans gêne : deux réserves vérifiées ensemble évitent que l’une regarnisse l’autre.',
        photo: photoVille('domont', 'stade-jean-jaures.jpg', 'Vue du ciel d’un stade de Domont entouré d’immeubles et de pavillons, avec la voie ferrée au premier plan', '**Immeubles et pavillons** près de la voie ferrée : d’un palier à l’autre, les réserves se touchent presque.', 'Mairie de Domont', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Stade_Jean_Jaur%C3%A8s.jpg'),
      },
      {
        nom: 'Autour de l’étang d’Ombreval',
        texte: 'Des maisons, des résidences, un plan d’eau privé réservé aux pêcheurs. Un abri de jardin peut y garder des graines, des granulés pour poissons ou volailles, une vieille couverture. Les croquettes et les graines pour oiseaux comptent parmi les denrées qu’une mite alimentaire recherche. Le sac de l’abri touche le mur, le mur touche la maison : c’est une chaîne courte.',
        photo: photoVille('domont', 'etang-ombreval-ciel.jpg', 'L’étang d’Ombreval vu du ciel, cerné d’arbres, de maisons et de résidences, à Domont', 'L’**étang d’Ombreval** : dans un abri voisin, un sac de graines entamé peut gâter les réserves de la maison.', 'Mairie de Domont', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_%C3%A9tang_d%27Ombreval.jpg'),
      },
      {
        nom: 'Le parc des Coquelicots, entre Haut et Bas',
        texte: 'Huit hectares de pelouses relient les deux moitiés de la ville. Les logements qui l’entourent vont du petit collectif au pavillon. Le point commun est la chambre où l’on empile : couettes d’appoint, plaids, coussins de plume dans le même coffre. Un seul contaminé, et le coffre entier doit être ouvert. Nous sortons chaque pièce séparément, sur un drap clair, à la lampe.',
        photo: photoVille('domont', 'parc-coquelicots.jpg', 'Le parc des Coquelicots à Domont, ses allées sous les saules et un banc sur la pelouse', 'Le **parc des Coquelicots** : dans les logements alentour, un coffre à couettes se trie pièce par pièce.', 'Mairie de Domont', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_des_coquelicots.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Domont : quel fruit s’est gâté ? Quatre images pour le savoir',
    intro: 'Avant de trier, il faut savoir quel panier ouvrir. Un papillon et une trace suffisent, à condition de les regarder de près.',
    items: [
      {
        nom: 'Celle du garde-manger',
        texte: 'Une aile à deux tons, **claire en haut, cuivrée en bas**, repliée sur le dos. Elle signale un aliment sec touché quelque part. Le papillon a pu parcourir la pièce avant de se poser : ne condamnez pas le paquet le plus proche, cherchez celui qui contient des fils. Une femelle y laisse **100 à 300 œufs**.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : elle désigne le panier de la cuisine, pas encore le fruit.' },
      },
      {
        nom: 'Celle que l’on trouve sans vie',
        texte: 'Tombée derrière une boîte ou coincée dans un joint de porte. Posez-la sur une feuille blanche. Si elle se trouvait dans un paquet fermé, le paquet est votre poire gâtée, et ses voisins immédiats sont à ouvrir. Si elle était au sol, l’information est maigre et la recherche commence à l’étagère la plus haute.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : l’endroit où on la ramasse compte plus que son état.' },
      },
      {
        nom: 'Celle de la laine',
        texte: 'Un petit corps **doré**, 7 à 10 mm, qui glisse à l’abri au moindre mouvement. Elle ne mange pas ; ses œufs, 40 à 50, sont déposés à même la nourriture des larves. Le vêtement où elle se cache et ceux qui l’encadrent forment le premier cercle. Sortez-les ensemble, sans les secouer.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : quand elle sort d’une pile, c’est toute la pile que l’on examine.' },
      },
      {
        nom: 'Celle que l’on devine au dégât',
        texte: 'Les larves, blanc crème, peuvent atteindre 1,3 cm. Elles rasent la fibre, percent, filent des tubes de **soie** et sèment des crottes de la teinte de l’étoffe. Un trou sur le pull du dessus, deux sur celui du dessous : la tache s’élargit vers le cœur de la pile. En l’absence de soie, pensez à la larve velue de l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : le dégât voisin, plus discret, se trouve au point de contact.' },
      },
    ],
  },
  local: {
    titre: 'D’une poire à l’autre : comment les mites gagnent du terrain dans un logement domontois',
    paras: [
      '**Le premier contact se fait au magasin ou au marché.** Domont a le sien les jeudis et dimanches, et la ville ne manque pas de commerces. Un produit sec peut être contaminé avant l’achat, sans que personne soit en faute. Rien ne se passe tant qu’il est consommé vite ou enfermé. Tout commence lorsque ce sachet est posé, à peine replié, contre cinq autres. Les larves percent les emballages minces, et l’étagère devient un cageot.',
      '**Le deuxième contact se fait à la brocante.** La commune a une brocante de printemps, une foire d’automne, une bourse aux jouets en novembre. Un ours en peluche rembourré de laine, un tapis, un chapeau de feutre : ces objets ont une histoire que le vendeur ne connaît pas toujours. Glissés dans une armoire sans quarantaine, ils touchent d’emblée vos propres lainages. Un sac fermé, le temps de les examiner et de les soigner, coupe court.',
      '**Le troisième contact, c’est le temps qui passe.** Près de la moitié des ménages domontois, **47,6 %**, vivent au même endroit depuis dix ans ou plus. Les piles se tassent, les fonds s’oublient. Ce qui est au milieu ne voit ni lumière ni aspirateur. L’université du Kentucky observe que les vêtements portés régulièrement sont rarement atteints : la larve choisit ce que l’on ne remue pas.',
      '**Le contact que l’on imagine, et qui n’existe pas.** Une cuisine infestée n’est pas une menace pour la penderie. Un tapis mangé n’annonce pas des vers dans la farine. Les deux espèces peuvent cohabiter dans un logement, par hasard, sans se transmettre quoi que ce soit. Inutile donc de vider la chambre quand le problème tient dans un paquet de polenta.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Domont (95330) : par cercles, du fruit gâté au bord du panier',
    etapes: [
      { t: 'Nommer', x: 'Une image sur WhatsApp, un appel, trois précisions. Nous disons de quel panier il s’agit et nous donnons le prix : la pièce unique est traitée **à partir de 120 € TTC**, l’ensemble plus vaste sur devis ([combien coûte un traitement anti-mites](/tarifs/mites)).' },
      { t: 'Retirer', x: 'Le technicien cherche l’objet d’origine : celui où les larves sont les plus grosses, la soie la plus dense. Il l’extrait sans le promener dans la maison. Puis il ouvre ce qui le touchait, puis ce qui partageait l’étagère, puis la pièce. Il s’arrête au premier cercle intact.' },
      { t: 'Nettoyer et traiter', x: 'À l’intérieur du cercle atteint : **aspiration** des joints, **vapeur sèche** sur les surfaces qui l’acceptent, passage au **froid** pour les textiles délicats. L’**insecticide** intervient en complément, dans les fissures, à distance des denrées, des habits et des matelas.' },
      { t: 'Vérifier le bord', x: 'Les **pièges à phéromones** se posent au-delà de la zone traitée. Muets, ils confirment que le cercle était bien tracé. La **garantie de 12 mois** permet un second passage si besoin. L’attestation vous est remise si vous la demandez.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Domont (95330) : cinq paniers types, du plus petit au plus grand',
    cas: [
      { t: 'Le paquet de noisettes au fond du tiroir', x: 'Situation type : une toile légère au-dessus des fruits secs, trois voisins percés, le reste intact. Le tiroir est démonté, les quatre sachets partent, le meuble est aspiré et traité. Le placard d’en face, fermé et sain, n’est pas touché.' },
      { t: 'L’ours en peluche rapporté d’une bourse aux jouets', x: 'Imaginons un jouet ancien garni de laine, posé sur une étagère avec d’autres. Le voisin de gauche perd son feutre. On isole la rangée, on congèle ce qui est fragile, on nettoie l’étagère. Les jouets en plastique n’intéressent pas les larves et reprennent leur place.' },
      { t: 'La pile de pulls d’une armoire ancienne', x: 'Le dessus est impeccable, le milieu est mité. Dans ce cas type, nous dépilons pièce par pièce et faisons trois tas : propre, à soigner, perdu. Le fond du meuble et ses rainures sont aspirés avant tout retour. Un pull sain ne retrouve sa pile qu’une fois le meuble traité.' },
      { t: 'Le sac de croquettes entre garage et cuisine', x: 'Le sac dort au garage, la gamelle est à la cuisine, la mesure va de l’un à l’autre. Les papillons aussi. Le traitement type comprend les deux pièces et la porte qui les relie. Les croquettes neuves arrivent ensuite, dans un bac fermé.' },
      { t: 'Le rayon d’épicerie', x: 'Vingt références de vrac côte à côte, un bac contaminé. Fermer le magasin n’aide personne. Nous délimitons les bacs à retirer, inspectons l’arrière-boutique et traitons rails, joints et plinthes, hors ouverture et sur devis.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Domont : à qui revient la facture quand le panier est partagé ?',
    paras: [
      'Plus d’un ménage domontois sur trois est locataire, **36,9 %** d’après l’Insee. La règle d’usage est simple : celui qui a apporté le fruit gâté s’en occupe. Provisions, tapis, vêtements personnels relèvent de l’occupant, qu’il possède les murs ou non.',
      'Le partage s’inverse si le logement était déjà touché. Placards habités à l’arrivée, nid dans la toiture, moquette de laine posée par le bailleur : celui-ci doit agir, puisque l’**article 6 de la loi n° 89-462 du 6 juillet 1989** exige un logement exempt d’infestation. La page de service-public.fr consacrée au logement décent mentionne elle aussi l’absence d’animaux nuisibles. Écrivez vite, décrivez, joignez vos images.',
      'Restent les logements qui se touchent. Quand le foyer se trouve dans un local commun, le **syndic** mandate l’entreprise et la dépense de désinsectisation suit le régime des charges récupérables. Quand il est chez un voisin, une conversation règle plus de choses qu’une lettre recommandée. Nous avons réuni les cas de figure dans [l’article sur les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Un seul paquet infesté dans ma cuisine à Domont : dois-je jeter tout le placard ?', a: 'Non. Retirez ce paquet, puis ouvrez ceux qui le touchaient et ceux de la même étagère. Un produit sans fil, sans grumeau et sans larve se conserve, dans un bocal. Les boîtes de conserve et les contenants à joint n’ont pas à partir.' },
    { q: 'Quel est votre prix contre les mites à Domont ?', a: 'Le traitement d’une pièce débute à **120 € TTC**. Pour plusieurs pièces ou pour un commerce, le devis est gratuit et s’établit sur photos. Retrouvez les explications sur la page [prix d’une désinsectisation contre les mites](/tarifs/mites).' },
    { q: 'Le voisin de palier a des mites alimentaires : que dois-je contrôler chez moi ?', a: 'Vos produits secs, un par un, et l’angle du plafond de la cuisine. Si tout est sain, enfermez-les sans attendre. Le papillon vole et peut profiter d’une porte ouverte, mais il lui faut un aliment accessible pour s’installer.' },
    { q: 'Je chine à la brocante de Domont : comment éviter de rapporter des mites ?', a: 'Regardez l’envers, les coutures et le rembourrage avant de payer. À la maison, laissez l’objet textile dans un sac clos, à part. Selon l’étiquette et l’état : lavage à chaud, nettoyage à sec, ou deux semaines au moins de congélation. Il rejoint ses voisins seulement après.' },
    { q: 'Les jouets anciens peuvent-ils être mangés ?', a: 'Oui, ceux qui contiennent de la laine, du feutre, de la plume ou du cuir. Une peluche synthétique ou une petite voiture ne risque rien. Pour une collection, séparez les matières animales du reste et gardez-les sous housse fermée.' },
    { q: 'Ma maison du Haut Domont est au bord de la forêt, est-ce un facteur de risque ?', a: 'Seulement si un nid d’oiseau est resté sous la toiture ou si vous stockez des graines. Les larves de la mite des vêtements se nourrissent des plumes d’un nid abandonné. Les arbres eux-mêmes n’y sont pour rien.' },
    { q: 'J’ai des poires séchées et des noix du jardin : comment les garder ?', a: 'En bocal hermétique, après un tri attentif. La mite alimentaire porte aussi le nom de pyrale des fruits secs, ce n’est pas un hasard. Un petit lot douteux passe quatre jours au congélateur à −18 °C avant d’être rangé.' },
    { q: 'Dans une pile de pulls, lesquels inspecter en priorité ?', a: 'Ceux du centre et ceux que vous ne portez plus. Contrôlez les cols, les revers et les coutures. Dès qu’une pièce montre de la soie, celle d’au-dessus et celle d’en dessous passent dans le tas à soigner, même sans trou visible.' },
    { q: 'Un pull sain qui a touché un pull mité est-il perdu ?', a: 'Pas du tout. Il peut porter des œufs, trop petits pour être vus à coup sûr. Un lavage à chaud ou un passage au sèche-linge, si la laine le tolère, ou à défaut le froid, suffisent à le remettre dans le bon tas.' },
    { q: 'Les mites peuvent-elles passer de la cuisine à la chambre ?', a: 'L’insecte peut voler jusque-là, l’infestation non. La larve de la cuisine vit de denrées sèches et n’a rien à faire d’une armoire. Des dégâts dans les deux pièces signifient deux espèces, à traiter chacune à sa façon.' },
    { q: 'Pourquoi trouve-t-on des larves loin de tout aliment ?', a: 'Parce qu’elles ont fini de manger. Arrivées à 12 ou 14 mm, celles de la mite alimentaire quittent le panier et grimpent vers un angle pour y filer un cocon. Leur présence sur un mur nu indique donc un foyer à proximité, plus bas.' },
    { q: 'Est-ce grave d’en avoir avalé sans le savoir ?', a: 'Aucune maladie n’est associée à ces insectes à ce jour, et ils ne piquent pas. Cessez simplement de consommer le produit. Une personne allergique ou qui se sent mal doit demander conseil à un professionnel de santé.' },
    { q: 'Un traitement sans insecticide est-il envisageable ?', a: 'Oui, quand le cercle est petit. Tri, aspiration, chaleur sèche ou froid peuvent suffire. Si les larves ont quitté l’objet pour se loger dans les murs ou les meubles, un produit ciblé dans les fissures complète le travail. Nous en discutons avant de commencer.' },
    { q: 'Les pièges à phéromones protègent-ils mes placards ?', a: 'Ils informent plus qu’ils ne protègent. Seuls les mâles s’y collent. Une femelle peut pondre à vingt centimètres du piège sans y toucher. C’est pourquoi nous les plaçons autour de la zone traitée, pour vérifier qu’elle n’a pas débordé.' },
    { q: 'Dois-je mettre des boules antimites dans chaque tiroir ?', a: 'Non. Celles d’autrefois pouvaient contenir une substance, le paradichlorobenzène, que l’Union européenne n’admet plus comme biocide depuis 2008. Les bois parfumés déçoivent aussi. Une housse fermée autour d’un lainage propre protège mieux qu’une odeur.' },
    { q: 'Comment transporter un objet infesté sans contaminer la voiture ?', a: 'Dans un sac épais, fermé avant de quitter la pièce, et posé seul. Ne l’ouvrez pas en route. À l’arrivée au pressing ou au congélateur, prévenez que l’objet est atteint. Le sac ne revient pas dans la maison.' },
    { q: 'Faut-il laver les murs du placard à grande eau ?', a: 'Mieux vaut d’abord aspirer. L’eau glisse sur les cocons cachés dans un perçage ou sous un rail. Une fois les creux nettoyés, un coup d’éponge sur les tablettes suffit, puis on laisse sécher avant de regarnir.' },
    { q: 'Combien de temps surveiller après le traitement ?', a: 'Le cycle de la mite alimentaire tourne autour de 50 jours dans un cas typique, celui de la mite des vêtements s’étire davantage. Gardez l’œil ouvert sur plusieurs mois. La garantie couvre une année complète, vous avez donc de la marge.' },
    { q: 'Venez-vous à Montmorency et dans les communes proches de Domont ?', a: 'Oui. Montmorency, limitrophe, dispose de sa propre page : [traitement des mites à Montmorency](/mites/montmorency). Le reste du secteur est couvert de la même façon, comme l’indique la page [mites, méthode et zones d’intervention](/services/mites).' },
    { q: 'Que préparer avant d’appeler pour un traitement ?', a: 'La photo de l’objet le plus abîmé, celle de ses voisins, et le nom de la pièce. Avec cela, au **07 68 07 72 19** ou sur WhatsApp, nous pouvons estimer l’étendue et le prix. Laissez le reste en place jusqu’à notre réponse.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI,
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
      titre: 'Mites à Domont (95330) : sept règles pour ne pas perdre tout le panier',
      points: [
        '**Un point de départ** : une infestation naît d’un objet, il faut le trouver.',
        '**Le contact** : ce qui touche l’objet gâté se contrôle en premier.',
        '**Deux paniers séparés** : cuisine et textiles n’ont pas la même mite.',
        '**Garder ce qui est sain** : jeter tout coûte cher et ne règle pas les fentes.',
        '**Prix** : 120 € TTC pour commencer, devis gratuit pour une surface plus grande ([tarifs détaillés](/tarifs/mites)).',
        '**Traitement complet** : aspiration, vapeur ou froid, insecticide ciblé si besoin, pièges au bord.',
        '**Urgence et suite** : disponibles sept jours sur sept, garantie d’un an.',
      ],
    },
    barometre: 'Les nombres de cette page se vérifient : chacun mène à l’Insee, à une université ou à une fiche encyclopédique listée en bas. Pour faire la différence entre les deux paniers, lisez [mite de la cuisine ou mite de la penderie](/blog/mites-alimentaires-ou-mites-des-vetements-difference) ; pour les lainages, [comprendre et prévenir les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte marche, saute ou n’a pas d’ailes ? Il n’est peut-être pas de ce panier. Notre [guide d’identification en photos](/identifier-nuisible) vous oriente vers la bonne espèce.',
    methodes: {
      titre: 'Élimination des mites à Domont : cinq traitements pour soigner un panier',
      intro: 'Tout dépend de la distance à l’objet de départ. Au centre, on retire. Autour, on soigne. Au bord, on surveille.',
      items: [
        { t: 'Au centre : l’évacuation', x: 'Le paquet tissé de soie et le lainage en lambeaux sortent les premiers, dans un sac clos. Tant qu’ils sont là, chaque heure de nettoyage est perdue.' },
        { t: 'Contre l’objet : l’aspiration', x: 'L’emplacement exact qu’il occupait, les perçages, les rainures, le dessous de la planche supérieure. Nous y passons un embout étroit, lentement, puis le sac est jeté dehors.' },
        { t: 'Sur le meuble : la vapeur sèche', x: 'Elle atteint les œufs et les larves présents dans un joint ou un tissu épais, sans laisser d’eau stagnante. Nous l’évitons sur les colles sensibles et les teintures qui bougent.' },
        { t: 'Pour les voisins fragiles : le froid', x: 'Un châle qui touchait le pull mité n’est pas condamné. Emballé, gelé assez longtemps entre −18 et −20 °C, il revient dans l’armoire sans avoir reçu ni chaleur ni produit.' },
        { t: 'En lisière : l’insecticide et le piège', x: 'Un trait de produit professionnel dans les fissures si des larves se sont échappées, un piège à phéromones un peu plus loin. L’un ferme le passage, l’autre signale une fuite.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte à un foyer domontois',
      items: [
        { t: 'La juste mesure', x: 'Ni placard vidé par principe, ni foyer sous-estimé : nous traçons la limite du traitement avec vous.' },
        { t: 'Le tri expliqué', x: 'Chaque objet écarté l’est pour une raison visible, que nous vous montrons.' },
        { t: 'Un montant annoncé tôt', x: 'Le prix du traitement est fixé sur vos photos. Il reste identique le soir, le samedi ou un jour férié.' },
        { t: 'Des mains certifiées', x: 'Le Certibiocide atteste la formation des techniciens à l’emploi des biocides professionnels.' },
        { t: 'Une réponse pour chaque matière', x: 'Mélaminé, laine bouclée, fourrure, osier : nous avons la méthode qui correspond.' },
        { t: 'Une visite sans enseigne', x: 'Demandez un véhicule banalisé si vous préférez que le voisinage n’en sache rien.' },
      ],
    },
    attente: {
      titre: 'En attendant l’intervention à Domont : protéger les fruits sains',
      faire: [
        'Retirer l’**objet atteint** et le fermer dans un sac, sans le secouer.',
        'Mettre ses **voisins directs** à part, dans un second sac.',
        'Placer les **produits sains** en bocaux ou en boîtes à joint.',
        'Laisser les **étagères vides** telles quelles, sans les repeindre ni les tapisser.',
        'Photographier l’**emplacement** avant et après le retrait.',
      ],
      eviter: [
        'Mélanger dans un même carton le **sain** et le douteux.',
        'Répartir une pile suspecte dans **plusieurs armoires**.',
        'Donner un paquet entamé à un **voisin** ou aux oiseaux du parc.',
        'Traiter soi-même les **vêtements** avec un aérosol.',
        'Remettre un **tapis** au garage sans l’avoir examiné.',
      ],
      note: 'Un tapis dégarni, des larves poilues, aucun fil : ce serait plutôt [l’anthrène, dont voici les habitudes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Domont, un traitement contre les mites se chiffre en regardant l’étendue du cercle : une étagère, une pièce, deux niveaux. Plus vous appelez tôt, plus il est étroit. L’estimation est gratuite.',
    garantie: {
      titre: 'Une mite reparaît à Domont : que couvre la garantie ?',
      paras: [
        'Elle couvre **un an** à partir du traitement. Si un aliment ou un lainage montre de nouvelles larves, nous revenons examiner la zone, si besoin avec un cercle plus large que la première fois. Vous n’avez rien à prouver, une photo suffit pour ouvrir la discussion.',
        'Un adulte isolé, dans les premières semaines, ne signifie pas que le panier se gâte de nouveau. Il a pu se former dans un cocon que rien ne laissait voir. Attendez de savoir s’il est seul : le piège voisin vous le dira. Et prévenez-nous sans hésiter si deux ou trois autres le suivent.',
      ],
    },
    pros: {
      titre: 'Professionnels de Domont : ne pas laisser un lot gâter le stock',
      intro: 'Marché, commerces, zone artisanale, établissements pour personnes âgées : partout où des produits se côtoient, la question du contact revient. Nous intervenons selon vos horaires, avec un devis préalable.',
      items: [
        { t: 'Étals et boutiques d’alimentation', x: 'Un bac de fruits secs touché condamne rarement la boutique. Il faut en revanche isoler le lot, contrôler ses voisins et traiter le rayonnage, dans l’esprit du règlement (CE) n° 852/2004 sur l’hygiène des denrées.' },
        { t: 'Cuisines de restaurant', x: 'Le sac de riz posé contre le sac de farine est le premier contact à défaire. Réserve inspectée sac par sac, fentes traitées cuisine fermée.' },
        { t: 'Maisons de retraite et résidences', x: 'Couvertures, gilets, fauteuils : la vapeur ou le froid sont étudiés en premier, avec le personnel, chambre par chambre.' },
        { t: 'Loueurs de costumes et associations', x: 'Un costume rentré d’un prêt patiente à l’écart avant de rejoindre les autres. Nous décrivons nos prestations sur la page [désinsectisation pour les professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Garder un panier sain : cinq principes contre les mites à Domont',
      items: [
        { t: 'De l’air entre les paquets', x: 'Des contenants rigides et fermés séparent les produits mieux que n’importe quelle distance. Un aliment atteint reste alors prisonnier de son bocal.' },
        { t: 'Des piles basses', x: 'Trois lainages superposés se visitent, douze s’oublient. Rangez moins haut, sortez plus tôt, aérez les plis.' },
        { t: 'Une quarantaine pour les nouveaux', x: 'Tapis chiné, manteau donné, peluche de vide-grenier : un sac clos, un examen, un nettoyage, et l’armoire seulement après.' },
        { t: 'Une laine toujours propre', x: 'La sueur au col d’un pull désigne aux larves le fruit le plus mûr. On lave ou l’on fait nettoyer avant l’été.' },
        { t: 'Un tour du propriétaire', x: 'Garage, abri, combles : les sacs entamés, les nids vides et les couvertures en vrac se contrôlent à chaque saison.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Domont (95330) : quand la contagion gagne l’étagère voisine',
      paras: [
        'Un stock de vente menacé, une buanderie de résidence touchée, un vestiaire de scène à rendre lundi : l’**urgence** se mesure à ce qui se trouve juste à côté du foyer. Dites-le-nous en premier. Nous répondons tous les jours de la semaine, sans supplément de soirée ni de dimanche.',
        'Au **07 68 07 72 19** ou par WhatsApp, un **exterminateur de mites** vous indique quoi séparer sur-le-champ, puis vous communique le prix du traitement et l’heure possible du passage à Domont.',
      ],
    },
    mairieNote: 'À Domont, la **mairie** ne se déplace pas pour un placard ou une penderie atteints par des mites. C’est à l’occupant, au **propriétaire** ou au **syndic** de décider du traitement. Signalez-lui toutefois un local abandonné dont les déchets attirent des insectes dans les logements voisins : l’hygiène publique entre dans ses compétences.',
  },
}

export default fiche
