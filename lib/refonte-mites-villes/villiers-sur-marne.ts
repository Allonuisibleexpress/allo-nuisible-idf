// Mites à Villiers-sur-Marne (94350). Angle : enquête en famille, chacun a sa réserve (animal, enfant, couture, malle, bricolage).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villiers-sur-marne.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94079', 'Villiers-sur-Marne')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le chien a ses croquettes, l’enfant sa boîte à goûter, la grand-mère sa malle de laine : dans une famille, chacun a sa petite réserve, et les mites n’en demandent pas plus. À Villiers-sur-Marne, notre enquête commence par faire parler toute la maisonnée.',
  societe: {
    titre: 'Mites à Villiers-sur-Marne (94350) : une société de désinsectisation qui interroge toute la famille',
    paras: [
      'Vous avez vidé la cuisine, et les papillons volent encore. Vous avez lavé vos pulls, et un nouveau trou est apparu. Avant de soupçonner le voisin, demandez à chacun ce qu’il garde, et où. Un sachet de graines pour le hamster dans une chambre, un collier de pâtes rapporté de l’école, des pelotes dans un panier : voilà des réserves que l’adulte chargé du tri ne connaît pas toujours. Notre **société de désinsectisation** pose ces questions avant d’ouvrir la mallette.',
      'Deux insectes peuvent être en cause. La **mite alimentaire** se développe dans les produits secs, qu’ils soient destinés aux humains ou aux animaux. La **mite des vêtements** se nourrit, à l’état de larve, de laine, de soie, de plumes, de feutre et de cuir. Le **traitement** n’est pas le même, et la personne qui détient la réserve non plus.',
      'Villiers rassemble **33 162 habitants** sur **4,32 km²** (Insee), avec une part de maisons proche du tiers. Nos techniciens **Certibiocide** partent de **Saint-Maurice** et y viennent 7 jours sur 7. Si vos lainages sont troués sans la moindre trace de soie, ouvrez la page [anthrènes à Villiers-sur-Marne](/anthrenes/villiers-sur-marne) ; pour de minuscules bêtes en file vers le sucrier, voyez les [fourmis à Villiers-sur-Marne](/fourmis/villiers-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '33 162', texte: 'habitants à Villiers-sur-Marne, soit 7 682 par km² : des foyers à étudier logement par logement, sans recette unique.', source: GEO },
    { valeur: '32,1 %', texte: 'des logements étaient des maisons en 2020, contre 65,7 % d’appartements. Garage, comble et jardin s’ajoutent alors à la recherche.', source: wiki('Villiers-sur-Marne', 'habitat et logement, 2020') },
    { valeur: '4 jours à −18 °C', texte: 'au congélateur pour un petit sac de graines suspect : un geste utile pour la réserve d’un oiseau ou d’un rongeur de compagnie.', source: UKY_612 },
    { valeur: '1,3 cm', texte: 'environ, la taille maximale de la larve de la mite des vêtements. Blanc crème, elle se confond avec la laine claire.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Des Hautes-Noues au Bois de Gaumont : qui garde quoi, et où les mites s’installent',
    intro: 'Grands ensembles des années 1960 et 1970, lotissements des années 1930, centre plus ancien : Villiers mélange les époques. Dans chaque secteur, nous cherchons les rangements qui échappent à celui qui fait le ménage.',
    zones: [
      {
        nom: 'Les Hautes-Noues',
        texte: 'Près d’un quart des habitants de la commune vit dans ce quartier limitrophe de Noisy-le-Grand. En appartement familial, les réserves peuvent se répartir entre la cuisine, un placard d’entrée et les chambres. Nous demandons donc à voir **la boîte à goûter, le cartable et le tiroir à biscuits** aussi bien que le meuble à farine. Si l’immeuble met une cave à votre disposition, elle s’ajoute à la visite. Le but est de localiser une seule source, pas de traiter chaque pièce par principe.',
        photo: photoVille('villiers-sur-marne', 'hautes-noues.jpg', 'Immeubles du quartier des Hautes-Noues à Villiers-sur-Marne', 'Les **Hautes-Noues** : dans un appartement familial, un paquet de biscuits oublié en chambre peut nourrir les mites alimentaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Arr%C3%AAt_Bus_Ferdinand_Buisson_Boulevard_Bishop%27s_Stortford_-_Villiers-sur-Marne_(FR94)_-_2022-03-17_-_3.jpg'),
      },
      {
        nom: 'Le Cottage des Perroquets',
        texte: 'Une ruelle, des pavillons serrés : dans ce genre de maison, chacun peut avoir **son coin**. Atelier, buanderie, chambre d’amis. C’est là que nous cherchons le feutre d’un bricolage, une paire de chaussons de laine, un coussin de plumes délaissé. L’armoire principale est surveillée ; la penderie de la chambre d’amis, elle, peut rester des mois sans être ouverte, ce qui convient parfaitement à la mite des vêtements.',
        photo: photoVille('villiers-sur-marne', 'cottage-perroquets.jpg', 'Ruelle pavillonnaire du Cottage des Perroquets à Villiers-sur-Marne', 'Le **Cottage des Perroquets** : la chambre d’amis, si elle sert peu, est un bon endroit pour chercher des mites textiles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cottage_Perroquets_-_Villiers-sur-Marne_(FR94)_-_2022-03-14_-_1.jpg'),
      },
      {
        nom: 'Le Bois de Gaumont et ses lotissements',
        texte: 'Construits dans les années 1930, ces lotissements reposent sur un sous-sol argileux : la **marne bleue** gonfle, se rétracte et peut fissurer les murs, rapporte Wikipédia. Une fissure de placard ne crée pas les mites, mais elle leur donne une cachette pour les cocons. Nous repérons ces fentes en priorité, parce que ni l’éponge ni le tri des paquets ne les atteignent. Elles seront aspirées, puis traitées si l’activité s’y maintient.',
        photo: photoVille('villiers-sur-marne', 'chapelle-sacre-coeur-gaumont.jpg', 'La chapelle du Sacré-Cœur de Gaumont, son auvent de tuiles et sa pelouse à Villiers-sur-Marne', 'La **chapelle du Bois de Gaumont** : dans les maisons des années 1930, une fissure de placard peut cacher des cocons de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chapelle_Sacr%C3%A9_C%C5%93ur_-_Villiers-sur-Marne_(FR94)_-_2022-03-14_-_1.jpg'),
      },
      {
        nom: 'L’avenue du Bois-Saint-Martin',
        texte: 'Du côté du bois, la question à poser est celle des **animaux** : ceux de la maison et ceux que l’on nourrit dehors. Croquettes au garage, boules et mélanges de graines près de la baie vitrée : la mite alimentaire apprécie les deux. Quant à la mite des vêtements, elle peut se développer dans un **nid d’oiseau délaissé** sous le toit. Un même jardin peut donc nous mettre sur deux pistes, que nous séparons dès l’identification.',
        photo: photoVille('villiers-sur-marne', 'avenue-bois-saint-martin.jpg', 'Avenue du Bois-Saint-Martin, pavillons à Villiers-sur-Marne', 'L’**avenue du Bois-Saint-Martin** : graines pour oiseaux au garage, nid vide sous le toit, deux points de départ pour des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Bois_Saint_Martin_-_Villiers-sur-Marne_(FR94)_-_2021-10-02_-_1.jpg'),
      },
      {
        nom: 'Le Centre, autour de la mairie et du musée',
        texte: 'Un logement ancien peut contenir des objets plus vieux que ses occupants : malle, tapis, fourrure, uniforme. S’ils restent rangés sans contrôle, ils deviennent vulnérables. L’université du Kentucky rappelle qu’un **chapeau ou une écharpe oubliés** suffisent à entretenir une population. Si vous gardez de tels souvenirs, sortez-les pour notre visite. Nous examinons les coutures et les doublures avant de proposer un nettoyage, un passage au froid ou un simple changement de housse.',
        photo: photoVille('villiers-sur-marne', 'musee-emile-jean.jpg', 'La maison au belvédère du musée Émile-Jean, murs de moellons et cyprès, à Villiers-sur-Marne', 'Le **musée Émile-Jean** : chez soi aussi, un textile ancien se conserve propre, housse fermée et contrôlé, loin des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_%C3%89mile_Jean_-_Villiers-sur-Marne_(FR94)_-_2022-03-13_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Montrez ces quatre photos à toute la famille : quelle mite a été vue à la maison ?',
    intro: 'Les enfants ont de bons yeux, et ils ont peut-être aperçu l’insecte avant vous. Faites défiler les images, demandez où et quand, puis envoyez-nous le meilleur cliché : nous validons l’identification sans frais.',
    items: [
      {
        nom: '« Il a le bout des ailes marron » : mite alimentaire',
        texte: 'C’est la description que l’on peut attendre d’un enfant, et elle est juste. L’aile est **pâle au départ, cuivrée à l’arrivée**. On la voit sur un mur de cuisine, au-dessus de la gamelle ou près d’un sac de graines. Ce papillon ne grignote pas les biscuits, mais sa descendance s’en charge : une ponte compte **de 100 à 300 œufs**.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : « le bout des ailes marron » est un excellent signalement.' },
      },
      {
        nom: '« Celui-là ne bouge plus » : un indice à garder',
        texte: 'Un papillon mort dans la boîte à céréales ou derrière une peluche vaut une photo. La séparation des couleurs demeure reconnaissable. Demandez surtout **où** il a été ramassé, car l’endroit compte autant que l’espèce. Cherchez alentour des filaments, des miettes qui tiennent ensemble ou une larve **blanchâtre teintée de rose**.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : notez l’endroit précis avant de la jeter.' },
      },
      {
        nom: '« Il brille et il se cache » : mite des vêtements',
        texte: 'Moins d’un centimètre, une teinte **miel doré** d’un bout à l’autre, et une course rapide vers l’intérieur d’un pli. Personne ne la verra tourner autour de l’abat-jour. La femelle confie **40 à 50 œufs** à un textile d’origine animale ; l’adulte, lui, ne prend aucune nourriture. Un seul individu près d’un panier de laine justifie de tout sortir.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : brillante, minuscule, toujours pressée de retrouver l’obscurité.' },
      },
      {
        nom: '« Mon doudou a un trou » : dégâts à examiner',
        texte: 'Une usure de frottement est lisse. Le passage des larves laisse des **fibres sectionnées, un voile de soie** et de petits grains assortis au tissu. Regardez les plis, les coutures et les parties qui ont touché la peau. Peluche en laine, bonnet, plaid : ces objets passent d’une pièce à l’autre, ils se contrôlent donc ensemble.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu en laine abîmé par des larves** : la trame coupée et les grains font la différence avec l’usure.' },
      },
    ],
  },
  local: {
    titre: 'Les réserves que l’on oublie de déclarer dans une maison de Villiers-sur-Marne',
    paras: [
      '**La réserve de l’animal.** Croquettes et graines s’achètent en grand format, et le sac peut rester ouvert pendant des semaines. Or ces produits figurent au menu de la mite alimentaire. Si les papillons apparaissent dans la cuisine alors que la gamelle est au garage, inversez l’enquête. Un bac rigide, un couvercle qui joint, et l’on sait enfin si l’aliment est la source ou une victime.',
      '**La réserve de l’enfant.** Goûter, bonbons au chocolat, tableau de graines, collier de pâtes, couronne d’épis : une activité manuelle peut contenir ce qu’une larve recherche. Le conseil n’est pas de tout interdire, mais de donner à ces créations une boîte transparente ou une date de départ. Une décoration en végétaux séchés, chez un adulte, mérite le même traitement.',
      '**La réserve du passionné.** Pelotes, chutes de feutre, plumes, cuir : celui qui coud, tricote ou restaure des meubles conserve des matières dont les larves de la mite des vêtements se nourrissent. Si c’est votre cas, rangez par petites boîtes fermées plutôt que dans un grand panier. Une matière infestée se repère ainsi avant d’avoir gagné tout le stock.',
      '**La réserve de personne.** C’est la plus difficile à trouver : le carton du dernier déménagement, le tapis hérité, le manteau d’un parent, le sac de riz acheté pour un repas de fête. Faute de propriétaire désigné, nul ne pense à l’ouvrir. Comme la mite textile peut mettre jusqu’à **deux ans** à achever son cycle, l’objet peut entretenir le problème bien après son arrivée. Dressez-en la liste ensemble avant notre passage.',
    ],
  },
  intervention: {
    titre: 'Le déroulé du traitement contre les mites dans un foyer de Villiers-sur-Marne (94350)',
    etapes: [
      { t: 'Le tour de table', x: 'Au téléphone, nous vous demandons qui vit là, quels animaux, quels loisirs, quels rangements. Une photo complète la description. Vous connaissez ensuite le prix : **dès 120 € TTC la pièce**, cuisine ou penderie, et un devis gratuit s’il faut traiter toute la maison ([tarifs des traitements contre les mites](/tarifs/mites)).' },
      { t: 'Le tour de la maison', x: 'Le technicien suit la liste que vous avez préparée, de la cuisine aux annexes accessibles. Il ouvre, soulève, éclaire. Une réserve saine est refermée et rayée de la liste ; une réserve douteuse est mise en sac sans attendre.' },
      { t: 'Le traitement des lieux', x: 'Le foyer retiré, il reste les cachettes. L’**aspirateur** vide les fentes, la **vapeur sèche** passe sur les supports adaptés, le **froid** reçoit les textiles délicats. Un **insecticide localisé** peut clore l’opération, hors de portée des enfants et des animaux, loin des aliments, des vêtements et des lits.' },
      { t: 'Le mode d’emploi pour tous', x: 'Chacun repart avec une consigne simple : où ranger, quoi laver, quoi signaler. Un **piège à phéromones** permet de suivre les mâles. La **garantie est d’un an**, et nous revenons si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Villiers-sur-Marne (94350) : cinq familles imaginées, cinq réserves retrouvées',
    cas: [
      { t: 'La famille au cochon d’Inde', x: 'Imaginons des papillons dans le salon et une cuisine irréprochable. Le mélange de graines est stocké sous la cage. Le sac est évacué, la cage nettoyée, et les fentes du meuble voisin sont aspirées. L’animal est installé ailleurs pendant l’opération.' },
      { t: 'La famille qui fait des couronnes de blé', x: 'Situation type d’un couloir décoré : les larves sortent d’un bouquet d’épis et montent vers le plafond. Trier les placards n’y change rien. On retire la décoration dans un sac clos, on traite la corniche, on surveille.' },
      { t: 'La famille au panier de tricot', x: 'Dans ce cas type, les trous touchent une seule chambre, celle où l’on tricote. Le panier contient des pelotes entamées depuis des années. Chaque pelote est examinée ; les saines sont mises en boîte, les autres passent au froid ou sont jetées. Le tapis suit.' },
      { t: 'La famille qui vide la maison d’un parent', x: 'Supposons des cartons empilés au garage, avec fourrures et couvertures. Rien ne doit entrer dans la maison avant contrôle. Nous ouvrons sur place, séparons les pièces atteintes et traitons la zone de stockage. Les souvenirs que l’on garde changent d’emballage.' },
      { t: 'La famille qui rentre de vacances', x: 'On ouvre la porte, une dizaine de papillons s’envolent. Avec un cycle qui peut se réduire à **25 jours**, une absence d’été laisse le temps à une génération de sortir. Dans cette hypothèse, le premier paquet à ouvrir est celui que l’on avait entamé juste avant le départ.' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire ou locataire à Villiers-sur-Marne : le partage des frais en cas de mites',
    paras: [
      'Un peu plus de la moitié des habitants, **50,9 %**, étaient propriétaires de leur logement en 2020 (Wikipédia). Pour eux, l’intervention est une dépense d’entretien comme une autre. Vérifiez seulement que la source n’est pas dans une partie collective, si vous vivez en copropriété.',
      'Pour un locataire, il faut établir **qui a apporté la réserve**. Si c’est un membre du foyer, le coût lui revient en règle générale. Si la réserve était là avant lui, placards garnis, moquette attaquée, nid sous toiture, il peut invoquer la loi du 6 juillet 1989, dont l’article 6 exige un logement sans infestation de nuisibles ni de parasites, ainsi que les règles du logement décent (service-public.fr).',
      'Lorsqu’un local partagé est en cause, contactez le **syndic ou le bailleur** en précisant l’endroit et la date de vos observations. Les frais de désinsectisation des parties communes peuvent être intégrés aux charges récupérables. Pour savoir quoi écrire et à qui, consultez [nuisibles en copropriété ou en location : le partage des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Les croquettes de mon chien peuvent-elles remplir ma maison de mites ?', a: 'Oui, la nourriture sèche pour animaux convient aux larves de la mite alimentaire. Videz le sac dans un bac clair et cherchez des filaments. S’il est atteint, jetez-le hors de la maison, nettoyez le bac, puis faites contrôler les fentes autour de l’endroit où il était posé.' },
    { q: 'Mon pavillon du Bois de Gaumont a des fissures : les mites passent-elles par là ?', a: 'Une fissure n’attire pas les mites, elle leur sert d’abri pour se transformer. Les faire reboucher peut aider, une fois le traitement terminé. Fermer trop tôt une fente occupée ne remplace pas la recherche de la denrée ou du textile qui les nourrit.' },
    { q: 'Habiter près du bois Saint-Martin augmente-t-il le risque de mites ?', a: 'Rien dans nos sources ne le montre. Les papillons qui entrent un soir d’été par la fenêtre ne sont pas forcément des mites. Ce qui compte, c’est ce que vous stockez : graines, croquettes, lainages. Un cliché de l’insecte au repos permet de lever le doute.' },
    { q: 'Nous vivons à six dans un appartement des Hautes-Noues : comment organiser le tri ?', a: 'Répartissez les rôles. Une personne ouvre les produits secs, une autre inspecte les chambres, une troisième tient les sacs. Notez ce qui a été vérifié. L’important est de tout contrôler le même jour, sinon un paquet sain peut se retrouver à côté d’un paquet encore douteux.' },
    { q: 'Mon enfant a rapporté de l’école un tableau de graines : faut-il s’en séparer ?', a: 'Pas si vous n’y voyez ni fil, ni poussière, ni larve. Gardez-le sous un couvercle transparent et regardez-le de temps à autre. Si un papillon en sort, prenez une photo souvenir puis mettez l’objet en sac fermé, hors du logement.' },
    { q: 'J’ai entassé des affaires dans mon garage près de la gare RER : lesquelles contrôler ?', a: 'Celles qui contiennent de la laine, du cuir, des plumes ou du feutre, et toutes les denrées, même destinées aux animaux. Les outils et la vaisselle peuvent rester. Commencez par le carton le plus ancien, ou par celui dont personne ne se rappelle le contenu.' },
    { q: 'Je couds et je garde des tissus : comment éviter les mites des vêtements ?', a: 'Séparez les fibres animales des autres. Laine, soie et feutre vont dans des boîtes fermées de petite taille, propres et étiquetées. Un coupon d’occasion se lave ou se congèle avant de rejoindre le stock. Ouvrez chaque boîte régulièrement, à la lumière.' },
    { q: 'Quel est le tarif d’un traitement contre les mites à Villiers-sur-Marne ?', a: 'Pour une pièce, cuisine ou penderie, comptez **à partir de 120 € TTC**. Une maison avec annexes ou un local professionnel se chiffre sur devis, gratuitement. Le prix est le même un mardi matin et un dimanche soir. Voir la [page tarifs](/tarifs/mites).' },
    { q: 'Où chercher un foyer de mites alimentaires que l’on ne trouve pas ?', a: 'Hors de la cuisine. Bureau avec tiroir à biscuits, sac de sport, réserve de l’animal, décoration en végétaux secs, paquet glissé derrière un meuble. Suivez aussi les larves au plafond : la pièce où vous en voyez le plus est la première à fouiller.' },
    { q: 'Les larves de mites alimentaires peuvent-elles entrer dans un bocal ?', a: 'Un bocal à joint, bien fermé, protège son contenu. En revanche, si la farine versée dedans contenait déjà des œufs, l’insecte s’y développera à l’abri. Observez les denrées avant de les transvaser et surveillez le verre pendant les semaines qui suivent.' },
    { q: 'Est-ce grave d’avoir mangé des larves sans le savoir ?', a: 'La mite alimentaire n’est associée à aucune maladie connue. L’idée est désagréable, sans plus. Écartez le produit, et demandez l’avis d’un professionnel de santé si une personne allergique ou un très jeune enfant présente une réaction.' },
    { q: 'Comment savoir depuis quand les mites sont là ?', a: 'Le nombre aide : pour la mite alimentaire, plus vous voyez d’insectes, plus l’installation est ancienne. Pour la mite textile, l’étendue des dégâts et les fourreaux de soie donnent une idée, sans date certaine. Notez votre première observation, elle nous sera utile.' },
    { q: 'Les mites des vêtements s’attaquent-elles au cuir et au feutre ?', a: 'Oui, ces deux matières figurent parmi leurs aliments, avec la laine, la soie, la fourrure et les plumes. Pensez aux chapeaux, aux sous-mains, aux instruments et aux semelles intérieures. Un objet que l’on utilise tous les jours est bien moins exposé qu’un objet remisé.' },
    { q: 'Peut-on passer une peluche en laine au congélateur ?', a: 'Oui, sèche et enfermée dans un sac étanche, pendant deux semaines au moins, entre −18 et −20 °C. Prévenez l’enfant que l’absence sera longue. Une peluche lavable à chaud retrouvera sa place plus vite par la machine ou le sèche-linge.' },
    { q: 'Le traitement est-il compatible avec des enfants et des animaux ?', a: 'Nous le construisons en fonction d’eux. Aspiration, vapeur sèche et froid n’apportent aucun produit. Si un insecticide est nécessaire, il reste cantonné à des fentes et le technicien précise le délai avant de revenir dans la pièce. Signalez un aquarium, un oiseau ou un asthme.' },
    { q: 'Pourquoi ne pas utiliser simplement une bombe du commerce ?', a: 'Elle touche les papillons visibles, pas les larves enfermées dans un paquet ou un ourlet. Le problème continue, et vous avez un produit dans la pièce. Nous partons à l’inverse : trouver la réserve, la supprimer, puis traiter les seules cachettes qui le demandent.' },
    { q: 'À quoi sert le piège que vous laissez après le passage ?', a: 'À compter. Sa phéromone attire les mâles d’une espèce donnée. Quelques captures peu après le traitement s’expliquent par des cocons restants ; elles doivent ensuite cesser. Posez-le hors d’atteinte des plus jeunes et envoyez-nous une photo si le chiffre remonte.' },
    { q: 'Travaillez-vous aussi à Champigny, Bry ou Noisy-le-Grand ?', a: 'Oui, les quatre voisines de Villiers sont couvertes : [Champigny-sur-Marne](/mites/champigny-sur-marne), [Bry-sur-Marne](/mites/bry-sur-marne), [Noisy-le-Grand](/mites/noisy-le-grand) et [Le Plessis-Trévise](/mites/le-plessis-trevise). Notre [service contre les mites](/services/mites) s’étend à l’ensemble de la région.' },
    { q: 'Comment réserver un passage pour ma maison de Villiers ?', a: 'Écrivez sur WhatsApp ou appelez le **07 68 07 72 19**. Donnez la composition du foyer, les animaux, les pièces touchées et la liste de vos annexes. Le devis ne coûte rien, et vous choisissez entre semaine, soirée et week-end.' },
    { q: 'Doit-on jeter la boîte de rangement des aliments infestés ?', a: 'Pas si elle est rigide et lavable. Videz-la dehors, aspirez les rainures du couvercle, lavez, séchez, puis attendez la fin du traitement pour la remplir. Un carton ou une vannerie, qui garde des recoins, est plus difficile à assainir : mieux vaut le remplacer.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Villiers-sur-Marne', 'quartiers, logement, sous-sol de marne, lotissements'),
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
      titre: 'Se débarrasser des mites en famille à Villiers-sur-Marne (94350) : 7 consignes',
      points: [
        '**Demandez à chacun** ce qu’il garde de sec, de laineux ou de plumeux.',
        '**Montrez les photos** : bout d’aile cuivré pour la cuisine, doré uni pour les textiles.',
        '**N’oubliez ni l’animal, ni l’école, ni le garage** dans la liste des réserves.',
        '**Pièce traitée dès 120 € TTC**, maison entière sur devis gratuit ([tarifs mites](/tarifs/mites)).',
        '**Pas de bombe** dans une chambre d’enfant ni près d’une gamelle.',
        '**Méthodes combinées** par un technicien Certibiocide, garantie pendant un an.',
        '**Urgence le week-end** : même numéro, même prix.',
      ],
    },
    barometre: 'Les tailles, durées et températures indiquées proviennent de sources publiques, réunies au bas de cette page. Nos articles vont plus loin sur [l’origine des mites de cuisine](/blog/mites-alimentaires-cuisine) et sur [la protection des lainages](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Les témoignages divergent ? Installez la famille devant [notre outil pour identifier un nuisible](/identifier-nuisible) et mettez-vous d’accord sur une photo.',
    methodes: {
      titre: 'L’élimination des mites, expliquée simplement à toute la maisonnée',
      intro: 'Un traitement accepté est un traitement respecté. Voici, sans jargon, ce que fait le technicien et ce que cela change pour les habitants.',
      items: [
        { t: 'Il aspire les cachettes', x: 'Trous d’étagère, fissures, dessous de tapis : tout ce qui peut contenir un œuf ou un cocon est aspiré. Bruyant, sans produit. Le contenu du sac quitte la maison à la fin.' },
        { t: 'Il passe la vapeur', x: 'Sur les meubles et tissus qui l’acceptent, une vapeur peu humide atteint les larves par la chaleur. On garde les enfants à distance de l’appareil, puis la pièce se remet en ordre.' },
        { t: 'Il réserve le froid aux trésors', x: 'Fourrure d’un aïeul, soie, bonnet tricoté main : ces pièces supportent mal l’eau chaude. Emballées de façon étanche, elles restent deux semaines ou plus à −18 °C, voire −20 °C.' },
        { t: 'Il vise les fentes', x: 'Si des larves sont hors d’atteinte, un insecticide professionnel est déposé dans l’interstice, et nulle part ailleurs. La pièce peut être fermée un moment ; la durée vous est communiquée.' },
        { t: 'Il laisse un témoin', x: 'Le piège à phéromones ne fait pas le travail à sa place. Il dit à la famille si des mâles volent toujours, et depuis quand.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Villiers : pensée pour une maison habitée',
      items: [
        { t: 'Une enquête sans reproche', x: 'La source peut venir d’un achat, d’un héritage ou d’un cadeau. Nous cherchons un objet, pas un coupable.' },
        { t: 'La maison et ses annexes', x: 'Garage, combles accessibles, abri : ils sont évoqués au devis pour ne pas être découverts à la fin.' },
        { t: 'Une méthode choisie selon le foyer', x: 'Bébé, chat, oiseau, personne allergique : dites-le, le technicien adapte les moyens employés.' },
        { t: 'Un prix qui se comprend', x: 'Un seuil clair, 120 € TTC pour une pièce, et un devis détaillé dès que la surface augmente.' },
        { t: 'Une présence toute la semaine', x: 'Vous pouvez choisir un soir ou un samedi. Ces créneaux ne sont pas majorés.' },
        { t: 'Un technicien identifiable, un véhicule discret', x: 'Certibiocide en poche, il peut venir en véhicule banalisé si vous le demandez à la réservation.' },
      ],
    },
    attente: {
      titre: 'Mites à Villiers-sur-Marne : le rôle de chacun avant la visite',
      faire: [
        'Les adultes **ouvrent les paquets** et écartent ceux qui contiennent des fils.',
        'Les enfants **montrent leurs boîtes**, leurs goûters et leurs bricolages.',
        'Le maître du chien **vérifie les croquettes** et referme le sac dans un bac.',
        'Quelqu’un **photographie** l’insecte, les larves et les trous.',
        'Tous ensemble, vous **listez les cartons** du garage et du grenier.',
      ],
      eviter: [
        'Laisser un enfant **manipuler un sac infesté**.',
        'Appliquer un **aérosol** près d’une cage, d’une gamelle ou d’un jouet.',
        'Déplacer un carton de laine douteux vers **une chambre**.',
        'Secouer un plaid **au-dessus du panier de linge**.',
        'Racheter un grand sac de graines **avant la fin du traitement**.',
      ],
      note: 'La « chenille » décrite par votre fils ressemble à un minuscule hérisson ? Lisez [notre article sur l’anthrène](/blog/anthrenes-origine-traitement), l’autre amateur de laine.',
    },
    tarifsIntro: 'Le devis d’un traitement anti-mites à Villiers-sur-Marne reflète la réalité du foyer : pièces atteintes, annexes à ouvrir, textiles à sauver. Il est établi à partir de vos photos et de quelques questions, sans frais.',
    garantie: {
      titre: 'Garantie anti-mites à Villiers-sur-Marne : un an, avec la famille comme vigie',
      paras: [
        'Choisissez une personne qui relève le piège et regarde les plafonds. Un papillon dans les premières semaines peut sortir d’un cocon ancien. Si les captures cessent, le traitement a fait son effet. Si elles repartent, un simple message avec photo déclenche notre suivi.',
        'Durant **une année**, nous revenons si besoin sur les zones traitées et nous reprenons la liste des réserves. Un nouvel arrivant à la maison, animal, tapis ou carton d’héritage, doit nous être signalé : c’est peut-être lui qu’il faut examiner. Les aliments restent en boîtes fermées, la laine se range propre.',
      ],
    },
    pros: {
      titre: 'Cantines, commerces, entrepôts de Villiers-sur-Marne : quand les mites touchent une activité',
      intro: 'La commune compte des zones commerciales proches de l’A4 et des équipements pour les familles. Notre [offre pour les professionnels](/professionnels) prépare un devis après un échange sur vos stocks et vos horaires.',
      items: [
        { t: 'Structures d’accueil et cantines', x: 'Farine de cuisine, graines d’activités, tapis d’éveil : trois réserves pour un même lieu. L’intervention se fait en l’absence des enfants, avec une consigne de retour écrite.' },
        { t: 'Magasins et surfaces de stockage', x: 'Un lot suspect est isolé, les rayonnages sont aspirés et contrôlés, des pièges sont posés à la réception. Le suivi est prévu au devis selon la surface.' },
        { t: 'Restaurants et traiteurs', x: 'Nous examinons les poudres et graines, puis les fissures du local. Le règlement 852/2004 sur l’hygiène des denrées exige de maîtriser les nuisibles, ce que notre attestation aide à démontrer.' },
        { t: 'Ateliers textiles et associations', x: 'Laine, feutre, costumes : un inventaire par boîte limite la contamination. Nous traitons le local et vous indiquons les pièces à laver ou à refroidir.' },
      ],
    },
    prevention: {
      titre: 'Un pacte familial contre les mites : cinq engagements',
      items: [
        { t: 'Aucun aliment sec en chambre', x: 'Biscuits, graines et céréales vivent dans la cuisine, dans des boîtes qui ferment.' },
        { t: 'Un bac pour chaque animal', x: 'Croquettes et graines quittent leur sac d’origine. On lave le bac lorsqu’il est vide, avant de le remplir.' },
        { t: 'Un responsable par carton', x: 'Un nom et une date sur chaque boîte du garage. Celle que personne ne réclame est ouverte puis triée.' },
        { t: 'Une lessive avant le rangement', x: 'Bonnets, écharpes et pulls sont lavés à la fin de la saison froide, séchés et mis en housse.' },
        { t: 'Un ménage qui va sous les meubles', x: 'Le bord des tapis et l’arrière du canapé figurent sur la liste, au même titre que le milieu de la pièce.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Villiers-sur-Marne (94350) : la famille d’abord, nous arrivons ensuite',
      paras: [
        'Des larves dans le lait en poudre, un doudou irremplaçable attaqué, une fête prévue samedi dans une cuisine pleine de papillons : nous comprenons que cela presse. L’**urgence** est prise 7 jours sur 7, avec des consignes adaptées aux enfants et aux animaux présents.',
        'Le **07 68 07 72 19** répond aux appels et aux messages WhatsApp. Un **exterminateur** vous rassure sur l’espèce, vous donne le coût du traitement et fixe avec vous un passage à Villiers-sur-Marne.',
      ],
    },
    mairieNote: 'Pour des mites chez soi, la **mairie de Villiers-sur-Marne** n’est pas l’interlocuteur : contactez votre **propriétaire**, votre **syndic** ou un professionnel. Elle peut toutefois être informée d’un logement insalubre ou abandonné d’où les insectes gagnent les habitations voisines.',
  },
}

export default fiche
