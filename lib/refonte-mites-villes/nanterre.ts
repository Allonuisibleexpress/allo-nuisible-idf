// Mites à Nanterre (25/12/2026). Angle : les réserves (sacs de riz et de semoule, garage, jardin, chambre d’étudiant), location et bailleurs.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/nanterre.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92050', 'Nanterre')
const WIKI_VILLE = wiki('Nanterre', 'quartiers, logement en 2018, université, Groues, parcs')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un sac de dix kilos de riz sous l’évier, des croquettes au garage, une couverture de laine en haut de l’armoire : à Nanterre, les réserves familiales sont utiles, et les mites le savent. Nous retrouvons le sac ou le textile en cause, nous sauvons ce qui peut l’être et nous traitons la pièce où elles se sont installées.',
  societe: {
    titre: 'Société de désinsectisation à Nanterre (92000) : les mites se cachent dans les réserves',
    paras: [
      'Acheter en grande quantité coûte moins cher, à condition de tout consommer. Un gros sac de semoule ouvert en septembre nourrit la maison jusqu’à Noël, et parfois une colonie de **mites alimentaires** avec elle. Les larves vivent à l’intérieur, invisibles sous la surface, pendant que l’on continue à puiser dedans. Quand les papillons se montrent, elles sont déjà dans le paquet d’à côté. Notre **société de désinsectisation** commence donc toujours, à Nanterre, par le plus grand contenant de la cuisine.',
      'Le même raisonnement vaut pour les textiles. La couverture en laine gardée pour les invités, le tapis roulé derrière l’armoire, le manteau des grandes occasions sortent deux fois l’an. La **mite des vêtements** apprécie ce calme. Avec **97 783 habitants**, des tours, des résidences étudiantes et des pavillons, la ville offre toutes les sortes de rangements, du placard de neuf mètres carrés au grenier.',
      'Nos techniciens **Certibiocide** viennent de **Saint-Maurice** en semaine, le samedi et le dimanche. Un doute sur l’insecte se lève en photo, avant toute dépense. Et si vos marques sont sur la peau plutôt que dans la laine, ce ne sont pas des mites : lisez plutôt notre page [punaises de lit à Nanterre](/punaises-de-lit/nanterre).',
    ],
  },
  chiffres: [
    { valeur: '97 783', texte: 'habitants à Nanterre, préfecture des Hauts-de-Seine, sur 12,22 km², soit environ 8 000 par km² : la ville a gardé de la place pour des garages et des jardins, donc pour des réserves.', source: GEO },
    { valeur: '26,6 %', texte: 'des Nanterriens étaient propriétaires de leur logement en 2018. Pour les autres, la question du bailleur se pose dès les premières mites.', source: WIKI_VILLE },
    { valeur: '300 œufs', texte: 'au maximum pour une seule femelle de mite alimentaire : un unique sac peut contaminer toute une réserve.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'environ, la taille maximale d’une larve de mite des vêtements, cachée dans un tube de soie au cœur de la laine.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Nanterre : cuisine, cave, garage ou grenier, à chaque quartier sa réserve',
    intro: 'La commune compte dix quartiers et un onzième en construction. Plutôt que de les réciter, voici où chacun a tendance à stocker, et donc où nous cherchons.',
    zones: [
      {
        nom: 'Le Parc et les tours Aillaud',
        texte: 'Dans le quartier prioritaire le plus peuplé de la ville, au pied du **parc André-Malraux**, les appartements familiaux n’ont pas toujours de cellier. Les gros sacs se rangent où ils peuvent : sous l’évier, sur le balcon fermé, au pied du lit. Une réserve éclatée est la plus difficile à surveiller. Pour préparer le traitement, nous rassemblons tout sur une bâche au milieu du séjour, nous trions en une fois, puis nous traitons les emplacements **vides**.',
        photo: photoVille('nanterre', 'tours-aillaud-parc-malraux.jpg', 'Les tours Aillaud vues depuis le parc André-Malraux à Nanterre', 'Les **tours Aillaud** : quand les gros sacs sont répartis dans tout l’appartement, les mites passent de l’un à l’autre.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Tours_Aillaud_@_Parc_Andr%C3%A9_Malraux_@_La_D%C3%A9fense_@_Paris_(34799539710).jpg'),
      },
      {
        nom: 'Le Centre et le Vieux-Pont',
        texte: 'Autour du **vieux bourg** et du parc des Anciennes-Mairies, maisons de ville et petits immeubles ont des caves, des cagibis, des escaliers à placard. On y trouve des conserves maison, du fruit séché, des bouquets suspendus tête en bas. Les **fleurs séchées** et les épis décoratifs sont de vraies denrées pour la mite alimentaire. Nous les vérifions avant les placards, parce que personne ne pense à les accuser.',
        photo: photoVille('nanterre', 'rue-du-vieux-pont.jpg', 'Des maisons de ville et des murets le long de la rue du Vieux-Pont à Nanterre', 'La **rue du Vieux-Pont** : dans les maisons de ville, un bouquet séché accroché dans l’escalier peut héberger des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Vieux_Pont_-_Nanterre_(FR92)_-_2023-09-14_-_1.jpg'),
      },
      {
        nom: 'Le Plateau, le mont Valérien et la Boule',
        texte: 'Ici dominent les **pavillons** avec jardin, abri et garage. C’est là que l’on entrepose graines de gazon, mélange pour oiseaux, nourriture du chien ou du lapin. Un garage mitoyen de la cuisine communique par une porte, et les papillons la franchissent. Sous le toit, un ancien nid ou des sacs de vêtements pour les petits derniers entretiennent l’autre espèce. Deux foyers distincts dans une même maison appellent deux traitements.',
        photo: photoVille('nanterre', 'place-de-la-boule.jpg', 'Le carrefour de la place de la Boule à Nanterre, entouré de maisons et de petits immeubles', 'La **place de la Boule** : dans les pavillons voisins, les mites de la cuisine viennent parfois du garage.', 'Auteur inconnu', 'CC0', 'https://commons.wikimedia.org/wiki/File:Place_de_la_Boule_de_Nanterre_dans_les_ann%C3%A9es_2010.jpeg'),
      },
      {
        nom: 'Le Chemin de l’Île, l’Université et ses studios',
        texte: 'Entre les bords de Seine et le **campus**, les logements sont petits et les séjours courts. Un étudiant arrive avec un carton de pâtes, de céréales et d’épices préparé par ses parents ; il en laisse la moitié en juin. Le carton passe l’été dans le placard. En septembre, le suivant ouvre la porte et les papillons sortent. Une chambre se vérifie en quelques minutes, à condition de regarder **derrière la kitchenette** et sous le lit.',
        photo: photoVille('nanterre', 'chemin-de-l-ile-roselieres.jpg', 'Un bassin entouré de roseaux dans le parc du Chemin de l’Île à Nanterre', 'Le **parc du Chemin de l’Île** : dans les studios du secteur, un carton de provisions laissé l’été devient un élevage de mites.', 'Gwenlune', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:ParcDuCheminDeLIleNanterre1.jpg'),
      },
      {
        nom: 'Les Groues et le Petit-Nanterre',
        texte: 'Aux **Groues**, les premiers logements ont été livrés en 2025 et le chantier doit durer jusqu’en 2032. Les emménagements s’y font par vagues, avec des cartons venus de partout. L’immeuble est neuf, le contenu ne l’est pas. Ouvrez en priorité les boîtes marquées « cuisine » et « hiver », avant de les ranger. Côté **Petit-Nanterre**, en plein réaménagement, un relogement est aussi l’occasion de ne pas emporter les larves.',
        photo: photoVille('nanterre', 'chantier-les-groues.jpg', 'Des grues et des immeubles en construction dans le quartier des Groues à Nanterre', 'Les **Groues** en construction : dans un logement neuf, les mites arrivent dans les cartons du déménagement.', 'CrayzC00kie', 'CC0', 'https://commons.wikimedia.org/wiki/File:Construction_Les_Groues.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Petit papillon à Nanterre : mite de la réserve ou mite de la laine ?',
    intro: 'Demandez-vous d’abord ce qu’il y a à manger près de l’insecte. Des grains, de la poudre, des croquettes ? Ou bien de la laine, de la plume, du cuir ? Nos quatre images confirment ensuite, et un message WhatsApp lève le dernier doute.',
    items: [
      {
        nom: 'Celle qui sort du sac de semoule',
        texte: 'Elle a deux couleurs, comme trempée dans la peinture : **cendre** sur les épaules, **rouille** sur le reste. Quand vous secouez le sac, elle s’envole en zigzag. La voir ne veut pas dire que tout est perdu : elle désigne simplement un secteur. Ses larves préfèrent les moutures grossières, les noix et la nourriture sèche des animaux.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : épaules cendre, ailes rouille, elle s’envole quand on déplace un sac de céréales.' },
      },
      {
        nom: 'Celle que l’on ramasse au garage',
        texte: 'Morte sur l’établi ou collée à une toile d’araignée, elle indique que la **réserve secondaire** est touchée. Si vous en trouvez au garage et dans la cuisine, commencez par le garage : c’est en général là que sont les gros volumes. Gardez un exemplaire dans un pot de confiture vide pour le technicien.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : découverte au garage, elle mène aux croquettes ou aux graines.' },
      },
      {
        nom: 'Celle qui dort dans la couverture',
        texte: 'D’un **doré** mat, minuscule, elle se laisse glisser au sol quand on déplie la laine. Aucune bande sur l’aile, aucune envie de lumière. Elle ne se nourrit plus, elle cherche un pli pour ses quarante ou cinquante œufs. Dépliez toujours une couverture stockée au-dessus d’un drap clair, jamais sur votre lit.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dépliez les couvertures stockées sur un drap clair pour la repérer.' },
      },
      {
        nom: 'Le textile qu’elle a visité',
        texte: 'La laine s’éclaircit par endroits, puis se perce. On sent sous les doigts une **matière sableuse** : ce sont les crottes, assorties à la couleur du tissu. De fins tuyaux de soie courent le long d’une couture ou d’une bordure. Cuir et feutre peuvent être entamés également. Un trou au milieu d’un drap en fibre végétale a une autre cause.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage visité par les larves** : la matière sableuse dans la trame, ce sont leurs crottes.' },
      },
    ],
  },
  local: {
    titre: 'Gros sacs, garages, cartons : les quatre portes d’entrée des mites à Nanterre',
    paras: [
      '**Le sac entamé.** Un emballage de dix kilos ne se referme jamais bien. On roule le bord, on pose une pince, et l’air passe, les insectes aussi. En dessous de la surface, la semoule reste chaude et sombre. Transvaser une semaine de consommation dans un bocal, et conserver le reste dans un **bidon alimentaire à couvercle vissé**, change le rapport de force : le sac contaminé, s’il y en a un, ne contamine plus rien.',
      '**Le cadeau de famille.** Épices du marché, dattes, pois chiches, amandes rapportées dans une valise : ce sont de bons produits, sans emballage industriel. Ils peuvent contenir des œufs que personne ne voit. Une règle simple permet d’en profiter sans crainte, le **congélateur** à −18 °C pendant quatre jours pour les petits sachets, puis le bocal. Les plus gros volumes se contrôlent à la passoire, sur une assiette blanche.',
      '**La pièce annexe.** Garage, cave, cellier, balcon fermé : tout ce qui n’est pas la cuisine échappe au ménage hebdomadaire. Un sac de graines y reste d’un printemps à l’autre. Les papillons qui en sortent cherchent la lumière et trouvent la cuisine, où vous les combattez pendant des mois au mauvais endroit. Avant chaque traitement, nous demandons les clés de **toutes les dépendances**.',
      '**Le vêtement transmis.** Manteaux d’enfants, couvertures, tapis passent d’une sœur à une cousine, d’un étage à l’autre. C’est une excellente habitude, qui mérite un détour par la machine à laver. L’université du Kentucky rappelle qu’un simple lainage oublié, écharpe ou chapeau, peut être à l’origine d’une infestation entière. Lavez à l’arrivée, puis rangez : dans cet ordre, le don reste un cadeau.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Nanterre (92000) : trier, soigner, réorganiser',
    etapes: [
      { t: 'Votre message', x: 'Une image de l’insecte, une autre de la réserve ou du textile, le type de logement. Nous indiquons l’espèce et le coût : **pièce unique dès 120 € TTC**, devis offert pour un pavillon, plusieurs pièces ou un commerce. La page [tarifs contre les mites](/tarifs/mites) donne les repères.' },
      { t: 'Le grand tri', x: 'Tout ce qui se mange est posé sur une bâche. Le technicien ouvre, tamise, sent, sépare en trois tas : à garder, à congeler, à jeter. Les textiles suivent, dépliés un par un. Garage, cave et grenier sont visités dans le même élan.' },
      { t: 'Le soin des emplacements', x: 'Placards et dessous d’évier vides sont **aspirés**, puis passés à la **vapeur sèche**. Les lainages vont à la machine, au pressing ou au **froid**. Un **insecticide** professionnel peut être posé dans une fissure, au pied d’une cloison, derrière un meuble fixe. Il reste à distance de la nourriture, des habits et des matelas.' },
      { t: 'Une réserve remise en ordre', x: 'Avant de partir, nous vous montrons où replacer chaque chose et dans quel contenant. Des **pièges à phéromones** gardent la cuisine et la dépendance sous surveillance. Vous disposez d’une attestation pour votre bailleur et d’un an de garantie, avec nouvelle visite si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Nanterre (92000) : cinq foyers imaginés, cinq solutions',
    cas: [
      { t: 'Le sac de riz sous l’évier', x: 'Imaginons dix kilos de riz ouverts depuis l’été, et des grains agglomérés par des fils. Il part en entier, dans un sac noué. Le reste de la réserve est tamisé. Sous l’évier, nous aspirons le tour des tuyaux, passons la vapeur, puis traitons la fente du mur où les larves avaient filé.' },
      { t: 'La maison où la cuisine n’y est pour rien', x: 'Placards vides de tout insecte, papillons tous les soirs. Un coup d’œil au garage du pavillon révèle un sac de graines pour oiseaux percé. Dans cette situation type, le traitement porte sur le garage, la cuisine n’a besoin que d’un nettoyage et d’un piège de contrôle.' },
      { t: 'La chambre près du campus', x: 'Le nouvel arrivant trouve des vers dans une étagère qu’il n’a jamais utilisée. Le traitement a lieu avant l’installation, meuble vide, et nous rédigeons un constat qu’il transmet au gestionnaire de la résidence. Le voisin de couloir reçoit une fiche avec les bons gestes.' },
      { t: 'La couverture des invités', x: 'Sortie pour un mariage, elle est percée au centre. Nous cherchons la malle ou l’étagère d’origine, où d’autres textiles attendent leur tour. Les pièces saines passent à la machine. Celles qui sont trop fines pour l’eau chaude vont au congélateur, en sac étanche, au moins quinze jours.' },
      { t: 'Le stock d’une association', x: 'Une banque de vêtements ou une épicerie solidaire reçoit des dons sans pouvoir tout examiner. Nous proposons un sas : table claire, lampe, sacs fermés, quarantaine courte. Le local est traité un jour sans distribution, sur devis, et les bénévoles repartent avec une procédure d’une page.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire à Nanterre : le bailleur doit-il payer le traitement contre les mites ?',
    paras: [
      'La réponse courte : cela dépend de l’**origine**. Dans une ville où une large part des ménages loue son logement, la confusion est courante. Des mites nées dans un sac de farine ou dans un tapis qui vous appartient ne sont pas un défaut de l’appartement. Le traitement revient alors à l’occupant, chez un bailleur social comme chez un bailleur privé.',
      'La réponse change si les insectes **précédaient votre arrivée** ou proviennent du bâtiment. La loi du 6 juillet 1989, article 6, impose de louer un logement exempt de nuisibles et de parasites ; service-public.fr reprend cette exigence dans sa fiche sur le logement décent. Écrivez au gardien et au bailleur, demandez un accusé de réception, gardez une copie des photos.',
      'Pour un hall, un local poussettes ou un couloir de caves, c’est le **gestionnaire** qui commande. La désinsectisation des parties communes peut ensuite figurer dans vos charges, ce qui est normal. Notre attestation indique le lieu exact du foyer : c’est la pièce qui évite les discussions sans fin. Pour préparer votre courrier : [nuisibles en location, qui doit payer](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon sac de semoule de dix kilos est infesté : puis-je en sauver une partie ?', a: 'Non, jetez-le en entier. Les œufs et les jeunes larves ne se voient pas et se répartissent dans la masse. Tamiser enlève les plus grosses, pas les autres. Fermez le sac dans un second, sortez-le aussitôt, puis contrôlez tous les produits stockés à moins d’un mètre.' },
    { q: 'Combien coûte une intervention contre les mites à Nanterre ?', a: 'Une seule pièce : **120 € TTC et plus** selon l’état des lieux. Une maison avec garage, un logement entier ou une réserve de commerce : devis sans frais. Vous connaissez la somme avant de décider ([tarifs détaillés](/tarifs/mites)).' },
    { q: 'Je loue à un bailleur social à Nanterre : à qui signaler des mites ?', a: 'Au gardien, puis au bailleur par écrit, surtout si vous venez d’emménager ou si plusieurs voisins sont touchés. Joignez une image et la date. Si le foyer est dans vos propres provisions, le traitement sera pour vous, mais l’information reste utile à tout l’escalier.' },
    { q: 'Je suis étudiant près de l’université de Nanterre, puis-je régler ça sans tout jeter ?', a: 'Dans une chambre, le stock est petit : ouvrez chaque paquet, gardez ce qui est intact dans des bocaux, jetez le reste. Aspirez ensuite les étagères et leurs trous. S’il y a des cocons au plafond ou chez le voisin, prévenez la résidence, c’est à elle d’organiser la suite.' },
    { q: 'Les croquettes de mon chien dorment au garage : est-ce un problème ?', a: 'Oui si le sac est ouvert. La nourriture pour animaux fait partie des produits les plus exposés. Versez-la dans un bidon hermétique et n’achetez que la quantité d’un mois. Regardez aussi sous la gamelle et derrière le bidon, où des croquettes tombées suffisent aux larves.' },
    { q: 'Mon appartement des Groues est tout neuf : d’où viennent ces mites ?', a: 'De ce que vous y avez apporté, presque à coup sûr. Cherchez dans les derniers cartons non ouverts. Une boîte de cuisine fermée au printemps et rangée au chaud laisse le temps à une génération de naître. Traiter un meuble neuf ne sert à rien si le carton reste dans l’entrée.' },
    { q: 'J’ai un poulailler ou des oiseaux dans mon jardin du mont Valérien : que surveiller ?', a: 'Deux choses. Le grain, qui attire la mite alimentaire et doit rester dans un seau métallique fermé. Et les plumes accumulées dans un nid ou un abri, qui peuvent nourrir la mite des vêtements. Gardez les deux loin des chambres, et nettoyez l’abri à chaque saison.' },
    { q: 'Peut-on garder des sacs de riz sur un balcon fermé ?', a: 'Seulement dans un récipient rigide et étanche. Au soleil, un balcon vitré monte vite en température et accélère le cycle des insectes. Le froid de l’hiver nanterrien, lui, n’est pas assez fort ni assez long pour les tuer. Un placard frais à l’intérieur est préférable.' },
    { q: 'Les épices rapportées de voyage peuvent-elles contenir des mites ?', a: 'Oui, comme les fruits secs, le thé ou les légumineuses. Ouvrez, regardez, passez les petits sachets au congélateur pendant quatre jours à −18 °C, puis versez-les dans un pot en verre. Ce passage par le froid ne change rien à votre cuisine et protège le reste de la réserve.' },
    { q: 'Des mites peuvent-elles vivre dans un tapis de laine posé au mur ?', a: 'Oui, sur sa face cachée. Un tapis mural n’est ni foulé ni aspiré, et l’arrière reste noir. Décrochez-le deux fois par an, brossez-le dehors et passez l’aspirateur sur le mur. En cas de trous, laissez-le emballé jusqu’au traitement.' },
    { q: 'Un vêtement en polyester peut-il être mangé par les mites ?', a: 'Ce n’est pas ce que cherchent les larves, attirées par la laine, la soie, la plume, le feutre ou le cuir. Une doublure tachée de sueur dans un manteau en laine reste toutefois exposée. Pour un vêtement synthétique troué, pensez d’abord à l’usure ou à la machine.' },
    { q: 'Que deviennent les larves une fois sorties du paquet ?', a: 'Celles de la mite alimentaire partent en promenade : elles montent aux murs et s’arrêtent dans un angle, derrière un cadre, sous le rebord d’un meuble haut. Là, elles tissent un cocon et deviennent papillon. Aspirez ces petites boules de soie dès que vous les voyez.' },
    { q: 'Faut-il une seule visite ou plusieurs contre les mites ?', a: 'Tout dépend de la taille de la réserve et du nombre de foyers. Si la source est retirée et les emplacements bien traités, un seul traitement peut suffire. Les pièges nous renseignent ensuite. Nous revenons quand la situation le demande, dans le cadre de la garantie d’un an.' },
    { q: 'Est-ce que les mites contaminent le lait en poudre du bébé ?', a: 'Le lait en poudre figure dans la liste des produits qu’elles peuvent infester. Refermez la boîte avec son couvercle d’origine après chaque dose et rangez-la à part. Au moindre fil ou ver, n’utilisez plus la boîte et ouvrez-en une neuve. Pour toute question de santé, voyez votre pédiatre.' },
    { q: 'Traitez-vous sans produit quand il y a des enfants ou des animaux ?', a: 'Oui, chaque fois que la situation le permet : tri, aspiration, vapeur, froid. Quand un insecticide reste nécessaire, il est placé dans une fente hors de portée, et la pièce reste fermée le temps indiqué. Signalez poissons, oiseaux et rongeurs domestiques dès le premier appel.' },
    { q: 'La cave sent encore la naphtaline ou l’antimite d’autrefois : que faire ?', a: 'Aérez, puis cherchez les boules restantes dans les malles et les poches. Le paradichlorobenzène, présent dans certains anciens produits, est interdit comme biocide dans l’Union européenne depuis 2008. Portez ces restes en déchetterie et ne les réutilisez pas, même si des mites sont revenues.' },
    { q: 'Comment laver une grosse couverture de laine infestée ?', a: 'Lisez l’étiquette : si le lavage à chaud est possible, une machine de grande capacité fera l’affaire. Sinon, le nettoyage à sec. Transportez-la dans un sac fermé et prévenez le personnel. Au retour, ne la remettez pas dans la malle d’origine avant que celle-ci ait été aspirée.' },
    { q: 'Un papillon posé sur le linge qui sèche est-il une mite des vêtements ?', a: 'Peu probable. La mite des vêtements évite la clarté et recherche des lainages au repos, pas une lessive en plein jour. Regardez les ailes : deux couleurs nettes, c’est la mite alimentaire ; un dessin compliqué, c’est sans doute un visiteur du jardin.' },
    { q: 'Vous déplacez-vous dans les communes proches de Nanterre ?', a: 'Oui, notamment pour des [mites à Rueil-Malmaison](/mites/rueil-malmaison), à [Suresnes](/mites/suresnes), à [Puteaux](/mites/puteaux), à [Courbevoie](/mites/courbevoie), à [La Garenne-Colombes](/mites/la-garenne-colombes) et à [Colombes](/mites/colombes).' },
    { q: 'Que faut-il vous dire pour obtenir un prix rapidement ?', a: 'Appartement ou maison, avec ou sans garage, ce que vous stockez et depuis quand vous voyez des insectes. Deux photos par WhatsApp complètent le tout. Si vous préférez parler à quelqu’un, appelez le **07 68 07 72 19**, y compris le week-end.' },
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
      titre: 'Se débarrasser des mites à Nanterre (92000) : la méthode en sept phrases',
      points: [
        'Le **plus gros sac** de la maison est le premier à ouvrir.',
        'Le **garage, la cave et le balcon** comptent autant que la cuisine.',
        'Une **couverture stockée** se déplie sur un drap clair, jamais sur un lit.',
        'Un **petit sachet douteux** passe quatre jours à −18 °C, un lainage au moins deux semaines.',
        'Une pièce coûte **dès 120 € TTC** à traiter, le reste est sur devis gratuit ([voir](/tarifs/mites)).',
        'Un **constat écrit** aide à discuter avec le bailleur, privé ou social.',
        'Une **urgence** se signale tous les jours, dimanche compris, et le résultat est garanti un an.',
      ],
    },
    barometre: 'Population, logement, biologie des insectes : chaque nombre cité a sa source au bas de la page. Vous stockez en quantité ? Notre dossier [mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) passe en revue les produits à surveiller.',
    interventionNote: 'Il y a d’autres amateurs de farine et de laine que les mites. Notre outil [identifier un nuisible](/identifier-nuisible) les présente en images, du charançon à l’anthrène.',
    methodes: {
      titre: 'Traitement anti-mites : ce que nous faisons du sac, du placard, du tapis et du garage',
      intro: 'Chaque emplacement a sa technique. Nous les combinons selon ce que le tri a révélé, sans en imposer une par principe.',
      items: [
        { t: 'Le sac et les denrées : le tri', x: 'Rien ne remplace l’élimination de l’aliment infesté. Tamis, assiette blanche, lampe : nous vous montrons comment faire, pour que vous puissiez recommencer seul.' },
        { t: 'Le placard : aspiration et vapeur sèche', x: 'Trous d’étagères, joints du fond, dessous de tiroir. L’air enlève, la chaleur achève. Le meuble est utilisable dès qu’il est sec et refroidi.' },
        { t: 'Le tapis et la couverture : lavage ou froid', x: 'L’étiquette décide. Machine chaude, pressing, ou congélation prolongée en sac étanche pour les laines fragiles. Aucune pulvérisation sur ces textiles.' },
        { t: 'Le garage et la cave : insecticide dans les fissures', x: 'Murs bruts, angles, seuils de porte : les larves dispersées s’y logent. Une application limitée, par un technicien Certibiocide, une fois la réserve évacuée.' },
        { t: 'Toute la maison : les pièges de contrôle', x: 'Un en cuisine, un dans la dépendance, un près des lainages si besoin. Ils comptent les mâles, ils ne remplacent ni le tri ni le traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Nanterre, au service des familles et des bailleurs',
      items: [
        { t: 'Nous jetons le moins possible', x: 'Trier prend plus de temps que vider, mais une réserve familiale a un coût. Ce qui est sain reste chez vous.' },
        { t: 'Nous visitons les dépendances', x: 'Cave, garage, cabanon, balcon fermé : une réserve oubliée ruinerait le travail fait en cuisine.' },
        { t: 'Nous chiffrons avant d’agir', x: 'Vous acceptez ou non, en connaissance de cause. Même somme le mardi matin et le dimanche soir.' },
        { t: 'Nous écrivons pour votre dossier', x: 'Lieu du foyer, espèce, date : l’attestation se transmet telle quelle au gardien, au bailleur ou au syndic.' },
        { t: 'Nous expliquons les gestes', x: 'À la famille, à la colocation, aux bénévoles : la meilleure prévention est celle que chacun a comprise.' },
        { t: 'Nous revenons si nécessaire', x: 'La garantie dure un an. Et si vous préférez la discrétion, le véhicule peut être sans inscription.' },
      ],
    },
    attente: {
      titre: 'Avant l’intervention à Nanterre : préparez le tri, sans aggraver les choses',
      faire: [
        'Rassembler toutes les **réserves** dans une seule pièce, fermées.',
        'Étendre une **bâche ou un drap clair** dans le séjour.',
        'Retrouver les **clés** de la cave, du garage et du cabanon.',
        'Prévoir des **sacs épais** et quelques bocaux propres.',
        'Demander aux **proches** à qui vous avez donné du riz ou des habits de vérifier chez eux.',
      ],
      eviter: [
        'Donner ou partager un **paquet suspect**.',
        'Vider les restes infestés au **compost** ou dans le jardin.',
        'Transvaser un vieux sac dans un **bocal neuf** sans l’examiner.',
        'Passer un **insecticide** sur les sacs, même fermés.',
        'Étaler la couverture trouée sur le **canapé** pour la montrer.',
      ],
      note: 'Trous dans la laine, garage propre, aucune mite nulle part ? La piste suivante est l’**anthrène**, dont les larves velues mangent les mêmes fibres : [comment la reconnaître et la traiter](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Studio d’étudiant, quatre-pièces au Parc ou pavillon du Plateau : le prix d’un traitement contre les mites à Nanterre suit le nombre de pièces et de dépendances. Nous le donnons avant de nous déplacer, à partir de vos photos.',
    garantie: {
      titre: 'Garantie d’un an : ce qu’elle couvre à Nanterre, ce qu’elle demande',
      paras: [
        'Elle couvre les emplacements que nous avons traités : placard, chambre, garage. Si de nouvelles larves y apparaissent, vous nous écrivez, nous revenons examiner la réserve et nous traitons de nouveau si besoin. Les papillons sortis de vieux cocons durant les premières semaines font partie du déroulement attendu.',
        'Elle demande un peu de méthode de votre côté : des contenants rigides, des dons lavés avant d’être rangés, et pas de retour du vieux sac « encore bon » récupéré à la cave. En échange, vous avez un interlocuteur unique pendant douze mois, au même numéro.',
      ],
    },
    pros: {
      titre: 'Écoles, commerces, restaurants de Nanterre : protéger un stock contre les mites',
      intro: 'Un stock professionnel, c’est la réserve familiale multipliée par cent. Le principe reste identique : isoler, trier, traiter le local, surveiller ([notre offre professionnels](/professionnels)).',
      items: [
        { t: 'Restaurants et cuisines collectives', x: 'Farines, riz, légumes secs sur palette : contrôle à réception et rotation des lots. Le règlement (CE) n° 852/2004 fait de la lutte contre les nuisibles une obligation d’hygiène.' },
        { t: 'Épiceries et grossistes', x: 'Un sac percé sous une pile peut infester la rangée. Nous repérons la palette d’origine, l’isolons et traitons sols et angles hors ouverture.' },
        { t: 'Résidences étudiantes et foyers', x: 'Visite des chambres libérées pendant l’été, avant la rentrée : placards ouverts, traitement des kitchenettes, pièges dans les cuisines partagées.' },
        { t: 'Associations et ressourceries', x: 'Vêtements, tapis et denrées donnés : un sas d’examen à l’entrée protège l’ensemble du local et les personnes que vous aidez.' },
      ],
    },
    prevention: {
      titre: 'Acheter en quantité sans nourrir les mites : cinq règles nanterriennes',
      items: [
        { t: 'Un bidon pour le gros, un bocal pour la semaine', x: 'Le bidon ne s’ouvre qu’une fois tous les sept jours. Moins d’ouvertures, moins d’occasions pour les insectes.' },
        { t: 'Un lieu, et un seul', x: 'Toutes les provisions sèches au même endroit. Ce qui est dispersé finit oublié, et ce qui est oublié finit habité.' },
        { t: 'Un sac fini avant le suivant', x: 'Ne versez jamais le nouveau riz sur l’ancien. Videz, essuyez, séchez, remplissez.' },
        { t: 'Un lavage à l’arrivée', x: 'Vêtement donné, couverture reçue, tapis acheté au vide-grenier : la machine ou l’aspirateur avant l’armoire.' },
        { t: 'Un tour du garage à chaque saison', x: 'Graines, croquettes, vieux tissus : on ouvre, on vérifie, on jette ce qui ne servira plus.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Nanterre (92000) : une réserve entière en jeu',
      paras: [
        'Un stock de restaurant, l’épicerie d’une association la veille d’une distribution, les provisions d’une famille avec un nouveau-né : quand la nourriture d’un grand groupe est menacée, l’**urgence** est réelle. Nous y répondons du lundi au dimanche, sans majoration.',
        'Téléphonez au **07 68 07 72 19** et décrivez ce que vous stockez. L’**exterminateur** vous aide à isoler les sacs un à un, vous annonce le prix et organise la venue de l’équipe depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'La **mairie** de Nanterre n’a pas à traiter les mites d’un logement occupé. Le bon ordre est le suivant : le **gardien**, le **bailleur** ou le **syndic**, puis, si un logement insalubre reste sans réponse, le service communal d’hygiène avec la copie de vos courriers.',
  },
}

export default fiche
