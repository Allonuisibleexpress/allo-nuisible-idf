// Mites à Vigneux-sur-Seine (25/12/2026). Angle : le point bas. La commune possède le point le plus bas de l’Essonne : tout ce qui tombe finit quelque part (fond de tiroir, bas de penderie, dessous de tapis, cale). La page suit la gravité, de la miette au foyer, puis la larve qui remonte.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/vigneux-sur-seine.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('91657', 'Vigneux-sur-Seine')
const INSEE = { label: 'Insee, dossier complet, Vigneux-sur-Seine (91657) : logements et ménages en 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91657' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le point le plus bas de l’Essonne se trouve à Vigneux-sur-Seine, sur la rive du fleuve. Chez vous aussi, il existe un point bas : le fond du tiroir où roulent les grains de riz, le plancher de la penderie où glisse une écharpe. Les mites y mangent en paix. Nous descendons les chercher là, puis nous traitons la pièce.',
  societe: {
    titre: 'Société de désinsectisation à Vigneux-sur-Seine (91270) : regarder en bas avant de lever les yeux',
    paras: [
      'Vous apercevez un papillon et vous levez la tête. Réflexe logique, mauvaise direction. Ce qui nourrit les mites obéit à la pesanteur : la semoule coule d’un sachet fendu, une amande roule sous le meuble, un bonnet de laine tombe derrière les chaussures. La **larve** s’installe là où cela s’est arrêté. Une **société de désinsectisation** qui ne traiterait que l’étagère du milieu laisserait le repas servi en dessous.',
      'Vigneux-sur-Seine s’étend sur **8,97 km²** entre la Seine et la forêt de Sénart, et compte **31 466 habitants** (Insee). **55,2 %** des logements sont des appartements, **42,6 %** des maisons, et quelques foyers vivent sur l’eau, au Port Premier. Le point bas change donc de forme d’une adresse à l’autre : socle de cuisine, sous-sol, coffre de banquette. La question que nous posons reste la même, qu’est-ce qui a pu y tomber et y rester ?',
      'Nos techniciens **Certibiocide** descendent de Saint-Maurice par la N6, soirs et week-ends compris, au tarif de la semaine. Au ras du sol, d’autres insectes se rencontrent : ceux qui sautent aux chevilles sont traités sur la page [puces à Vigneux-sur-Seine](/puces/vigneux-sur-seine), ceux qui défilent le long de la plinthe sur la page [fourmis à Vigneux-sur-Seine](/fourmis/vigneux-sur-seine). Les mites, elles, se trahissent par la soie.',
    ],
  },
  chiffres: [
    { valeur: '42,6 %', texte: 'des logements de Vigneux-sur-Seine sont des maisons : un garage ou un sous-sol peut y recueillir tout ce que l’étage n’utilise plus.', source: INSEE },
    { valeur: '35,5 %', texte: 'des ménages sont des couples avec enfants. Biscuits écrasés, céréales renversées, peluches de laine : la table du bas se garnit vite.', source: INSEE },
    { valeur: '40 à 50 œufs', texte: 'pondus par une femelle de mite des vêtements. Une seule écharpe tombée au fond d’un placard peut accueillir toute la fratrie.', source: UKY_609 },
    { valeur: '50 jours', texte: 'environ pour un cycle ordinaire de mite alimentaire, de l’œuf au papillon : le temps entre une miette oubliée et le premier vol.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Vigneux-sur-Seine : le point bas de chaque quartier',
    intro: 'Le territoire descend en pente douce de la forêt au fleuve. Lisons la carte dans le même sens, en cherchant pour chaque type de logement l’endroit où les choses finissent par s’arrêter.',
    zones: [
      {
        nom: 'La lisière de Sénart, l’Oly et les Bergeries',
        texte: 'En haut de la pente, la **forêt de Sénart**, des résidences des années 1960 et des programmes récents. Un logement neuf n’a pas de vieux plancher, mais il a un **socle de cuisine** : la plinthe se clipse, l’espace derrière ne se voit jamais. Une poignée de croquettes poussée par un balai y tient longtemps. Nous déposons ce bandeau, nous aspirons, et la source se montre parfois à ce moment-là.',
        photo: photoVille('vigneux-sur-seine', 'senart-bois-coupe.jpg', 'Des rondins empilés au bord d’un chemin de la forêt de Sénart, côté Vigneux-sur-Seine', 'La **forêt de Sénart** : un papillon des bois n’est pas une mite, tandis que des croquettes tombées sous un meuble en nourrissent.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Forêt_de_Sénart,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'La Croix-Blanche et les Castors',
        texte: 'Longtemps, les tours de la **Croix-Blanche** ont dominé la ville ; elles sont démolies ou remodelées au fil du renouvellement urbain. Un déménagement remue ce qui dormait : le fond d’un carton, l’envers d’un tapis, le bas d’une armoire démontée. Avant de quitter un appartement comme avant d’en investir un autre, videz ces fonds. Une **mite des vêtements** ne fait aucune différence entre l’ancienne adresse et la nouvelle.',
        photo: photoVille('vigneux-sur-seine', 'croix-blanche-tours.jpg', 'Tours de la Croix-Blanche en travaux derrière un rideau d’arbres, à Vigneux-sur-Seine', 'Les tours de la **Croix-Blanche** pendant leur réhabilitation : un déménagement est l’occasion de vérifier le fond des cartons et des armoires.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Remodelage_de_la_tour_27,_Croix_Blanche_ou_Concorde,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'Le centre, le Gros-Buisson et les rues de pavillons',
        texte: 'De part et d’autre du boulevard commerçant, les maisons basses se serrent autour du parc du **Gros-Buisson** et du lac Frayé. Le garage y joue le rôle de fond de vallée. Si des sacs de graines pour oiseaux, un tapis roulé ou une valise de lainages y ont atterri, c’est par eux que nous commençons. Le trajet de l’insecte vers la cuisine passe ensuite par une porte que l’on ouvre dix fois par jour.',
        photo: photoVille('vigneux-sur-seine', 'portail-gros-buisson.jpg', 'Grille de fer forgé entre deux piliers de meulière, à l’entrée du parc du Gros-Buisson de Vigneux-sur-Seine', 'Le portail du **Gros-Buisson** : dans les pavillons du centre, le garage reçoit ce qui n’a plus sa place à l’étage.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Portail_du_parc_du_Gros_Buisson,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'La gare, Courcel et la rive basse',
        texte: 'Derrière la gare du **RER D** se succèdent des lieux-dits en bord de Seine : le Petit Noisy, la Saussaie, Courcel. Une partie de la commune est en zone inondable, et l’on peut préférer y laisser le sous-sol vide. Dans ce cas, le point bas remonte d’un étage : il devient le bas du buffet, le dessous de l’escalier, le coffre du palier. Une couverture de laine qui y passe l’année est à déplier d’urgence.',
        photo: photoVille('vigneux-sur-seine', 'chateau-courcel.jpg', 'Façade de brique et de pierre du château de Courcel, à Vigneux-sur-Seine', 'Le **château de Courcel**, près du fleuve : quand le sous-sol reste vide, les réserves se logent sous l’escalier ou au bas d’un buffet.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_ch%C3%A2teau_de_Courcel,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'Le Port Premier et ses péniches',
        texte: 'Des bateaux-logements amarrés, des immeubles récents, une base de loisirs à côté : le **Port Premier** ne ressemble à aucun autre quartier. Sur un bateau, on peut avoir du rangement sous les planchers, dans les coffres et les banquettes. Une couverture de laine ou un sac de riz posé tout au fond y échappe au regard. Pour ce traitement, nous vidons compartiment par compartiment, et la **vapeur sèche** se règle sur la nature des bois et des tissus.',
        photo: photoVille('vigneux-sur-seine', 'port-premier.jpg', 'Rangée de péniches-logements amarrées au Port Premier, à Vigneux-sur-Seine', 'Des **péniches habitées** au Port Premier : coffres et dessous de plancher sont les premiers endroits où chercher des mites.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Port-Premier,_Vigneux-sur-Seine.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Vigneux-sur-Seine : ce que l’on trouve en haut, ce que l’on trouve en bas',
    intro: 'Le papillon se voit à hauteur d’œil, la larve tout en bas ou tout en haut selon son âge. Quatre photos pour mettre de l’ordre. Si la vôtre ne ressemble à rien de tout cela, envoyez-la sur WhatsApp, nous la regarderons.',
    items: [
      {
        nom: 'En l’air : la pyrale, papillon de cuisine',
        texte: 'Elle se pose sur le carrelage ou la porte d’un placard, ailes repliées, moitié **gris clair**, moitié **cuivre**. Elle n’a rien mangé et ne mangera rien de vos réserves : elle pond. **100 à 300 œufs** par femelle, posés sur une denrée sèche, éclosent en 2 à 14 jours. Écraser l’adulte ne retire donc que le messager, et ne remplace pas un traitement.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale** posée, ailes repliées : sa moitié cuivrée la sépare sans hésitation de la mite des lainages.' },
      },
      {
        nom: 'Au sol : la même, arrivée au bout de sa vie',
        texte: 'Le balai la ramène avec la poussière, près d’une plinthe ou sous la table. Regardez-la avant de la jeter, puis passez la lampe **sous les meubles**. Une chenille **blanc sale à rosée**, longue de 12 à 14 mm, se déplace peut-être dans un reste de riz. Des fils de soie dans un sachet du bas confirment que le foyer est encore ravitaillé.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** ramassée au balai : la lampe doit maintenant passer sous les meubles.' },
      },
      {
        nom: 'Dans les plis : la mite dorée',
        texte: 'Petite, **7 à 10 mm**, d’un ton de paille brillante, elle descend dans les profondeurs d’une penderie au lieu d’aller vers l’ampoule. Ne comptez pas sur elle pour se montrer. L’adulte ne se nourrit pas ; ses larves, si. Une fourrure posée au fond d’un placard, un feutre dans sa boîte, un coussin de plumes leur conviennent.',
        photo: { ...PH_TINEOLA, legende: 'La **mite dorée** des lainages : elle plonge dans les plis quand on ouvre la porte du placard.' },
      },
      {
        nom: 'Sur le tissu : le relevé des dégâts',
        texte: 'Une surface tondue par endroits, des perforations sans forme, des **fourreaux de soie** et des grains que l’on prendrait pour du sable, à la couleur du tricot près. L’ourlet et le bas du vêtement comptent autant que le col : c’est ce qui touche le plancher de l’armoire. Des dépouilles velues, sans un fil, indiqueraient plutôt l’**anthrène**.',
        photo: { ...PH_DEGATS, legende: 'De la **laine rongée** : les petits grains sombres ne sont pas du sable, mais les crottes des larves.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites peuvent revenir par le bas à Vigneux-sur-Seine',
    paras: [
      'Suivons un paquet de semoule. On l’ouvre, on le plie, on le range debout. Quelques grains passent par le pli, glissent le long de la porte et s’arrêtent sur le socle. Personne ne les voit, une femelle les trouve. Six semaines après, les bocaux de l’étagère sont impeccables et des papillons volent quand même. Le tri a été bien fait, **un étage trop haut**. Voilà pourquoi nous démontons ce qui se démonte avant de conclure qu’une cuisine est saine.',
      'Suivons une écharpe. Elle tombe d’un cintre en mars, disparaît derrière une paire de bottes, et l’hiver suivant on en achète une autre. Pendant ce temps, l’obscurité, le calme et la laine font leur œuvre : le cycle de la mite des vêtements dure d’**un mois à deux ans**. L’université du Kentucky cite justement l’**écharpe ou le chapeau oublié** parmi les sources d’infestation. Un plancher de penderie vide est une protection modeste, et réelle.',
      'Suivons enfin la larve de cuisine, car c’est elle qui brouille les pistes. Une fois nourrie, elle fait le chemin **inverse** : elle quitte le bas, grimpe le long du mur et tisse son cocon à la jonction du plafond. On nettoie alors la corniche, puisque c’est là que l’on voit des vers. Il faut le faire. Il faut aussi redescendre jusqu’à l’aliment, sinon la relève se prépare.',
      'Les choses s’accumulent avec les années. **52 %** des ménages de la commune occupent leur logement depuis dix ans ou plus (Insee), et un quart des résidences principales datent de **2006 à 2020**. Ancienne ou récente, une habitation finit par avoir ses fonds : caisson d’angle, coffre de lit, boîte de décorations avec ses épis de blé. Le jour où l’insecte s’y met, un traitement de surface ne sert à rien, seule la profondeur importe.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Vigneux-sur-Seine (91270) : quatre paliers, du haut vers le bas',
    etapes: [
      { t: 'Premier palier : l’image et le montant', x: 'Une photo prise au téléphone nous donne l’espèce dans bien des cas. Nous vous communiquons ensuite un prix, qui débute à **120 € TTC pour une seule pièce**. S’il faut intervenir dans toute une maison, sur un bateau ou dans un commerce, un devis gratuit est préparé ([traitement des mites : les tarifs](/tarifs/mites)).' },
      { t: 'Deuxième palier : la descente', x: 'Le technicien inspecte le plafond, les étagères, puis tout ce qui se trouve dessous : tiroirs sortis, plinthe de cuisine déposée, bas de penderie dégagé, tapis soulevé. Il s’arrête quand il tient le foyer, ou quand il a cerné la zone d’où viennent les larves.' },
      { t: 'Troisième palier : le traitement', x: 'On retire d’abord : **aspiration** des grains, des soies, des larves. On assainit ensuite à la **vapeur sèche**, sur les matériaux qui l’acceptent, et par le **froid** pour les textiles fragiles. Un **insecticide ciblé** complète dans les joints et sous les plinthes, s’il le faut, loin des aliments, des habits et des matelas.' },
      { t: 'Quatrième palier : le contrôle', x: 'Un piège à phéromone reste sur place et compte les mâles. Vous recevez des consignes simples sur les endroits à garder dégagés, ainsi qu’une attestation si un tiers la réclame. Le tout est **garanti un an**, avec une nouvelle visite si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Vigneux-sur-Seine (91270) : cinq points bas imaginés',
    cas: [
      { t: 'La plinthe d’une cuisine équipée', x: 'Imaginons des placards vidés deux fois et des papillons fidèles au rendez-vous. Le bandeau du bas se décroche : riz, pâtes cassées et croquettes forment un tapis relié par de la soie. L’aspirateur fait place nette, la vapeur passe dans les angles, puis les cocons du plafond sont retirés à leur tour.' },
      { t: 'Le coffre de lit d’une chambre d’enfant', x: 'Sous le matelas, un coffre reçoit les couvertures, une veste de laine trop petite et des peluches. La situation type : la veste nourrit des larves, le reste sert de refuge. Chaque pièce est triée par matière, le coffre est aspiré et traité à la vapeur, et rien n’est pulvérisé près du couchage.' },
      { t: 'La banquette d’un bateau-logement', x: 'Prenons une péniche où la réserve de farine partage un caisson avec des plaids. Deux espèces peuvent alors cohabiter à trente centimètres l’une de l’autre. Nous séparons aliments et textiles, nous identifions chaque insecte, puis nous traitons le caisson vide avant de décider de ce qui y retourne.' },
      { t: 'Le bas de penderie d’un appartement repris', x: 'Le bail vient de commencer et des grains sombres s’étalent sur le plancher du placard. Rien n’a encore été accroché. Il s’agit peut-être d’une trace ancienne, peut-être d’un foyer actif : la photo datée part chez le bailleur, et le contrôle du dessous de l’étagère tranche.' },
      { t: 'La réserve d’une épicerie', x: 'Dans une réserve type, les sacs abîmés se retrouvent au sol, contre le mur. Leur contenu s’échappe et alimente ce que l’on cherche à éviter. Nous proposons de sortir ces lots, de nettoyer la base des rayonnages, de traiter les fissures du bas de mur, puis d’installer des pièges. Devis préalable, horaires au choix.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, bailleur ou copropriété à Vigneux-sur-Seine : sur qui retombe la facture des mites ?',
    paras: [
      'À Vigneux-sur-Seine, **50,7 %** des ménages louent leur logement, et **35 %** vivent en HLM (Insee). Lorsque l’insecte a grandi dans leurs provisions ou leurs vêtements, la facture leur revient en règle générale. Ce n’est pas une sanction : le bailleur n’a tout simplement aucune prise sur le contenu d’un tiroir.',
      'Elle revient au **propriétaire** quand la situation précède l’occupant. Louer un logement décent suppose qu’il soit indemne d’espèces nuisibles et de parasites, comme le prévoit la loi du 6 juillet 1989 en son article 6. Des larves sous l’évier le jour où l’on reçoit les clés, cela se photographie, cela s’inscrit à l’état des lieux et cela se notifie par courrier.',
      'Elle se partage enfin lorsque la source est **commune** : local à vélos encombré, cave collective, gaine. Le bailleur ou le syndic mandate l’intervention, dont le coût entre dans les charges récupérables pour la désinsectisation des communs. Notre attestation indique où le foyer a été trouvé. Pour les cas limites, voir [qui paie quoi en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour des mites à Vigneux-sur-Seine ?', a: 'Pour une pièce, le traitement est proposé **dès 120 € TTC**. Le montant exact dépend de l’étendue, et nous vous le donnons avant la visite. Pavillon, bateau, commerce : devis gratuit, d’après vos photos. La page [tarifs mites](/tarifs/mites) donne le détail.' },
    { q: 'Peut-il y avoir des mites derrière la plinthe de ma cuisine équipée ?', a: 'Oui, dès que des grains ou des croquettes ont glissé dessous. Vous n’avez pas à la démonter vous-même : signalez-nous ce que vous voyez à la lampe, au ras du sol. Le technicien dépose le bandeau, aspire, puis choisit le traitement selon ce qu’il découvre.' },
    { q: 'Je vis sur une péniche au Port Premier : pouvez-vous traiter à bord ?', a: 'Oui. Dites-nous comment l’on accède au bateau, si la chaudière ou le poêle chauffe la cuisine et où sont les coffres. Aspiration et vapeur sèche conviennent bien à de petits compartiments. Le tarif est donné sur devis, avant notre venue.' },
    { q: 'Mon sous-sol près de la Seine a pris l’eau : les textiles mouillés attirent-ils les mites ?', a: 'C’est la laine qui les intéresse, mouillée ou non. Un tapis qui a pris l’eau se sèche et se nettoie au plus vite, puis se conserve à l’étage, propre et emballé. Laissé en tas, il devient un abri de plus, et son traitement sera plus long qu’un séchage.' },
    { q: 'J’emménage dans un logement neuf en lisière de Sénart : suis-je à l’abri des mites ?', a: 'Des murs neufs n’ont pas de passé, vos cartons si. Un sachet de farine entamé ou une malle de lainages transporte l’insecte d’un logement à l’autre. Faites le tri avant le départ, et posez vos provisions dans des bocaux dès la première semaine.' },
    { q: 'À la Croix-Blanche, des papillons volent sur mon palier : qui dois-je prévenir ?', a: 'Votre bailleur ou le gardien, avec une photo et la date. Vérifiez votre propre cuisine dans la foulée, bas de placard inclus. Si plusieurs portes sont concernées, une visite groupée permet de trouver le logement où se trouvent les larves.' },
    { q: 'Mon garage de pavillon contient des graines pour les oiseaux du lac : est-ce un problème ?', a: 'Seulement si le sac reste ouvert. Ces graines font partie des aliments appréciés de la mite alimentaire. Un seau à couvercle vissé résout la question. Pour un petit sachet douteux, quatre jours à −18 °C suffisent, selon l’université du Kentucky.' },
    { q: 'Intervenez-vous pour les commerces du boulevard et du marché ?', a: 'Oui. Une visite avant l’installation ou après la fermeture évite de croiser la clientèle. Nous contrôlons la réserve de bas en haut, nous vous aidons à écarter les lots suspects et nous laissons un compte rendu écrit.' },
    { q: 'Pourquoi vois-je des vers au plafond si le foyer est en bas ?', a: 'Parce que la larve de mite alimentaire change de logement quand elle a fini de manger. Elle monte se transformer dans l’angle du mur. Le ver au plafond et le reste de farine au sol appartiennent à la même histoire, prise à deux moments.' },
    { q: 'Passer l’aspirateur suffit-il à se débarrasser des mites ?', a: 'C’est le début du traitement, pas la fin. L’appareil retire œufs, larves et cocons accessibles ; il ne vide pas un paquet infesté et n’atteint pas le fond d’une fissure. Jetez le sac de l’aspirateur dehors après chaque passage, puis cherchez la source.' },
    { q: 'Un tapis synthétique risque-t-il quelque chose ?', a: 'Les larves de la mite des vêtements se nourrissent de matières animales : laine, soie, fourrure, plumes, feutre, cuir. Une fibre synthétique n’en fait pas partie. Vérifiez tout de même l’étiquette, car un mélange peut contenir de la laine, et le feutre d’une sous-couche aussi.' },
    { q: 'Où regarder dans une penderie, concrètement ?', a: 'D’abord au plancher : chaussures, sacs, objets tombés. Ensuite le bas des vêtements longs, les ourlets, les poches. Enfin les cols et les coutures, où la transpiration s’est déposée. Terminez par le dessous du tapis le plus proche.' },
    { q: 'Les sachets de lavande au fond du tiroir protègent-ils mes pulls ?', a: 'Ils parfument les pulls. Des larves déjà présentes continuent de manger à côté. Même le bois de cèdre donne rarement un résultat, d’après l’université du Kentucky. Ce qui protège, c’est un pull propre dans un contenant étanche, et un tiroir aspiré.' },
    { q: 'J’ai retrouvé des boules antimites chez mes parents : puis-je les réutiliser ?', a: 'Non. Le paradichlorobenzène qu’elles peuvent contenir est banni des biocides dans l’Union européenne depuis 2008. Tenez-les loin des enfants et des chambres, et demandez à la déchetterie comment vous en défaire.' },
    { q: 'Que risque un bébé si une larve se trouve dans son lait en poudre ?', a: 'La mite alimentaire n’est liée à aucune maladie connue. Une boîte souillée ne s’utilise plus pour autant : jetez-la et ouvrez-en une neuve. Pour toute question sur la santé de votre enfant, le pharmacien ou le médecin est la bonne personne.' },
    { q: 'Mes habits vont-ils recevoir de l’insecticide ?', a: 'Jamais. Vêtements et literie se traitent autrement : machine à chaud, sèche-linge, pressing, vapeur ou froid, selon ce que dit l’étiquette. Le produit, lorsqu’il est utile, est déposé dans les fentes du meuble et le long du mur.' },
    { q: 'Quand puis-je remettre mes provisions dans les placards ?', a: 'Après une simple aspiration et de la vapeur, dès que les étagères sont sèches. Si un insecticide a servi, respectez le délai que le technicien vous indique. Dans tous les cas, rangez en contenants fermés, et rien à même le fond.' },
    { q: 'Comment savoir si l’infestation est ancienne ?', a: 'Par le nombre. Selon l’université du Kentucky, plus les insectes sont visibles en quantité, plus l’installation remonte loin. Un vol isolé et un placard sain évoquent un début. Des papillons chaque soir, des cocons à plusieurs endroits et des paquets tissés signalent un foyer établi.' },
    { q: 'Vous déplacez-vous aussi dans les villes proches de Vigneux-sur-Seine ?', a: 'Oui. Nos pages locales existent pour [Villeneuve-Saint-Georges](/mites/villeneuve-saint-georges), [Villeneuve-le-Roi](/mites/villeneuve-le-roi), [Ablon-sur-Seine](/mites/ablon-sur-seine) et [Athis-Mons](/mites/athis-mons). Pour le reste de la région, consultez [notre service contre les mites](/services/mites).' },
    { q: 'Quelles photos vous envoyer depuis Vigneux-sur-Seine ?', a: 'L’insecte, puis l’endroit le plus bas de la pièce où vous le voyez : dessous de meuble, socle, plancher de placard. Ajoutez une vue d’ensemble. WhatsApp convient très bien, et le **07 68 07 72 19** aussi si vous préférez parler à un **exterminateur** de vive voix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Vigneux-sur-Seine', 'relief, quartiers, Port Premier, Croix-Blanche, transports'),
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
      titre: 'Se débarrasser des mites à Vigneux-sur-Seine (91270) : sept points, du sol au plafond',
      points: [
        '**Sous les meubles d’abord** : grains, croquettes et miettes nourrissent la mite alimentaire.',
        '**Au fond des penderies ensuite** : un lainage tombé fait vivre la mite des vêtements.',
        '**La larve remonte** pour tisser son cocon : un ver au plafond ne désigne pas la source.',
        '**Prix de départ** : 120 € TTC la pièce, devis gratuit pour le reste ([tarifs](/tarifs/mites)).',
        '**Outils** : aspirateur, vapeur sèche, froid, insecticide dans les fentes, pièges de suivi.',
        '**Aliments, habits et literie** ne reçoivent jamais de produit.',
        '**Urgence** : 7j/7, même prix le soir et le week-end, traitement garanti un an.',
      ],
    },
    barometre: 'Nous n’avançons aucune donnée sans la relier à une source, listée en bas de page. Pour creuser un sujet : [l’origine des mites alimentaires et leur traitement](/blog/mites-alimentaires-cuisine), ou [tout sur les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'La bestiole ramassée au balai n’a pas d’ailes ? Passez par [identifier un nuisible](/identifier-nuisible) : charançon, anthrène et mite y sont montrés côte à côte.',
    methodes: {
      titre: 'Élimination des mites : cinq méthodes pour atteindre le fond',
      intro: 'Chaque technique a une profondeur. L’une travaille en surface, l’autre entre les fibres, la troisième au creux d’une fente. Nous les enchaînons selon l’endroit où les larves se sont arrêtées.',
      items: [
        { t: 'Aspirer jusqu’au socle', x: 'Tiroirs déposés, bandeau retiré, embout étroit dans les angles. On enlève à la fois la nourriture et une partie des insectes, ce qu’aucun produit ne fait.' },
        { t: 'Passer la vapeur dans l’épaisseur', x: 'Un tapis, une assise ou un joint gardent des œufs sous la surface. La vapeur sèche les atteint par la chaleur, avec peu d’eau, si la matière le permet.' },
        { t: 'Mettre au froid ce qui est précieux', x: 'Châle, fourrure, chapeau de feutre : un sac étanche, −18 à −20 °C, quinze jours pleins au moins. C’est lent, et bien plus doux qu’un lavage à chaud pour ces matières.' },
        { t: 'Traiter la fissure', x: 'Quand des larves ont gagné le dessous d’une plinthe ou une rainure, un insecticide professionnel est déposé à cet endroit et nulle part ailleurs, par un technicien Certibiocide.' },
        { t: 'Laisser une sentinelle', x: 'Le piège à phéromone ne retient que des mâles. Son utilité est de dire, après coup, si le traitement anti-mites a tari la source ou s’il faut poursuivre.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Vigneux-sur-Seine : ce que vous pouvez en attendre',
      items: [
        { t: 'Des genoux au sol', x: 'Le contrôle commence sous les meubles, lampe à la main. C’est moins confortable et plus instructif que de regarder voler un papillon.' },
        { t: 'Un chiffre clair', x: 'Le montant est communiqué d’avance, dès 120 € TTC pour une cuisine ou une penderie, sans supplément pour un dimanche.' },
        { t: 'De l’expérience des annexes', x: 'Garage, sous-sol, coffre, cale : nous incluons ces volumes dans la recherche, puisque les réserves oubliées s’y trouvent.' },
        { t: 'Le moins de produit possible', x: 'Un foyer aspiré et passé à la vapeur ne demande pas toujours d’insecticide. Quand il en faut, nous vous expliquons où et pourquoi.' },
        { t: 'Une présence sans enseigne', x: 'Le véhicule peut venir banalisé si vous le souhaitez. Vos voisins n’ont pas besoin de savoir ce que vous avez trouvé sous l’évier.' },
        { t: 'Une trace écrite', x: 'Attestation d’intervention et consignes restent dans votre dossier, pour un bailleur, un syndic ou un contrôle sanitaire. La garantie court douze mois.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Vigneux-sur-Seine : dégagez le bas, gardez les preuves',
      faire: [
        'Sortir les **tiroirs du bas** et photographier ce qu’il y a derrière.',
        'Vider le **plancher de la penderie**, objet par objet.',
        'Enfermer dans un **sac noué** toute denrée où l’on voit des fils.',
        'Noter si des **larves montent** au mur, et de quel côté.',
        'Garder un **insecte** dans un petit pot fermé pour l’identification.',
      ],
      eviter: [
        'Balayer les grains **sous le meuble** pour s’en occuper demain.',
        'Vaporiser à l’aveugle un **aérosol** derrière la plinthe.',
        'Empiler les lainages suspects **à même le sol** d’une autre pièce.',
        'Donner un sac de vêtements **sans l’avoir contrôlé**.',
        'Refermer un placard **sans avoir aspiré** le fond.',
      ],
      note: 'Vous hésitez entre les deux espèces ? Le lieu, l’aile et la trace suffisent, comme l’explique notre comparatif [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    },
    tarifsIntro: 'À Vigneux-sur-Seine, le prix du traitement se calcule à partir de l’espèce, des pièces concernées et du volume de textiles à soigner. Dites-nous aussi s’il y a un garage, une cave ou des coffres, pour que le devis les prenne en compte.',
    garantie: {
      titre: 'Garantie d’un an : si les mites remontent, nous redescendons',
      paras: [
        'Pendant les douze mois qui suivent, tout retour de larves ou de papillons dans les pièces traitées nous concerne. Un message suffit. Nous reprenons l’enquête au point le plus bas, nous cherchons ce qui a échappé à la première visite et nous traitons encore si besoin.',
        'À quoi s’attendre, en pratique ? Quelques adultes peuvent sortir de cocons formés avant l’intervention. Leur nombre décroît ensuite. Un piège qui se remplit de nouveau ou une chenille fraîche dans un bocal sont les deux signes qui doivent vous faire décrocher le téléphone.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Vigneux-sur-Seine : la réserve se contrôle au ras du sol',
      intro: 'Commerces du boulevard, marché, zones d’activités de la Pierre à Mousseaux et de la Fosse Montalbot : là où des sacs se posent et se déchirent, un contrôle régulier du bas des murs évite de mauvaises surprises.',
      items: [
        { t: 'Restauration et traiteurs', x: 'Le dessous des étagères et l’arrière des congélateurs reçoivent farine et semoule. Nous les traitons cuisine fermée, dans l’esprit du règlement (CE) n° 852/2004 sur l’hygiène des denrées.' },
        { t: 'Marchands de produits secs', x: 'Épices, riz, fruits secs en vrac : les lots en cours sont examinés un à un, et la base du rayonnage est aspirée puis traitée si des larves s’y cachent.' },
        { t: 'Bailleurs sociaux et syndics', x: 'Passage dans plusieurs logements d’une même entrée, caves incluses, avec un relevé pour chacun. L’organisation est décrite sur notre page [professionnels](/professionnels).' },
        { t: 'Associations et salles', x: 'Costumes de scène, tapis de sol, réserves de goûters : un placard collectif n’a pas de responsable attitré, et les mites en tirent parti. Inspection et traitement sur devis.' },
      ],
    },
    prevention: {
      titre: 'Ne rien laisser au fond : cinq gestes pour tenir les mites à distance',
      items: [
        { t: 'Un bac sous les sachets', x: 'Placez les paquets souples dans une boîte rigide à couvercle. Ce qui coule reste dedans, et la boîte se lave.' },
        { t: 'Un plancher de penderie nu', x: 'Chaussures sur une grille, sacs suspendus, rien d’autre. Une écharpe qui tombe se remarque tout de suite.' },
        { t: 'Le meuble que l’on tire', x: 'Deux fois l’an, déplacez buffet et canapé pour aspirer le sol et le bord du tapis qu’ils recouvrent.' },
        { t: 'Des lainages remontés propres', x: 'Rien ne descend au garage sans avoir été lavé, séché et mis en housse étanche. Le mieux reste de garder la laine à l’étage.' },
        { t: 'Des réserves à taille humaine', x: 'Après le traitement, achetez moins à la fois. Un kilo de semoule terminé en un mois présente moins d’intérêt pour les larves que cinq kilos qui attendent.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Vigneux-sur-Seine (91270) : appelez avant de tout vider',
      paras: [
        'Des chenilles sur le plan de travail un soir de fête, des grains sombres dans la valise d’un départ imminent, un contrôle d’hygiène annoncé : une **urgence** se gère mieux avec un ordre de marche. Nous vous disons quoi isoler, quoi laisser en place, puis nous fixons l’heure.',
        'Composez le **07 68 07 72 19**, ou envoyez vos images par WhatsApp, n’importe quel jour de la semaine. Un **exterminateur** se met en route depuis Saint-Maurice, et votre traitement coûte le même prix un dimanche qu’un jeudi.',
      ],
    },
    mairieNote: 'Contre des mites, inutile de solliciter la **mairie** de Vigneux-sur-Seine pour un logement en bon état : l’occupant, le bailleur ou le syndic décide. Les services municipaux ont un rôle à jouer lorsqu’un local délaissé ou une habitation insalubre entretient des insectes au détriment des voisins.',
  },
}

export default fiche
