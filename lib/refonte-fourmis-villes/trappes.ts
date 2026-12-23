// Fourmis à Trappes (78190), refonte du 23/12/2026. Fil de la page : le garde-manger (ce que la fourmi vient chercher, et l’appât
// comme dernier plat servi à la reine). La page souris de la ville suit un autre fil (l’art de placer le piège).
// Faits sur la ville : geo.api (78621 : 34 689 habitants, 13,69 km²), Insee RP 2023 (13 610 logements, 11 175 appartements, 2 220 maisons,
// 8 619 habitants de moins de 15 ans, 4 173 ménages d’une personne, 6 084 HLM soit 47,5 %, 2 hôtels et 117 chambres) et article Wikipédia
// du dossier derat-blocs (plateau, grandes fermes, grenier à sel devenu cinéma, marchés, cités cheminotes, Boissière, Aérostat, RN 10).
// Limitrophe avec page fourmis : Montigny-le-Bretonneux. Page /fourmis/yvelines absente.
// Écartés : toponymie (déjà le fil de la page souris), taux de pauvreté, noms de commerces, hôpital privé, photos vue-colline et
// vue-revanche (contenu et légende d’origine inversés), fourmis dans un lieu nommé.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('78621', 'Trappes')
const INSEE_TRA = { label: 'Insee, dossier complet, Trappes (78621) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78621' }
const WIKI_VILLE = wiki('Trappes', 'plateau, grandes fermes, grenier à sel, marchés, cités cheminotes, HBM de l’avenue Marceau, quartiers, étang de Saint-Quentin, route nationale 10, climat, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une fourmi n’entre pas chez vous par curiosité. Elle vient pour le miel mal refermé, la miette sous la chaise haute, la gamelle du chat. À Trappes, ville d’anciennes fermes, d’un grenier à sel et de deux marchés, nous cherchons d’abord ce qui la nourrit, puis nous ajoutons à son menu l’appât que les ouvrières porteront à leur reine.',
  societe: {
    titre: 'Société de désinsectisation à Trappes (78190) : découvrir ce que la fourmi vient manger',
    paras: [
      'Ouvrez le placard du petit-déjeuner. Si la file s’arrête au paquet de sucre, vous connaissez déjà la moitié de l’histoire. L’autre moitié se joue plus loin, dans un nid où des larves et une reine attendent ce que les ouvrières rapportent. Une **société de désinsectisation** se sert de ce va-et-vient au lieu de le combattre : elle remplace la nourriture volée par un appât, et la colonie fait elle-même la livraison.',
      'Trappes réunit **34 689 habitants** et **13 610 logements**, dont **11 175 appartements** et **2 220 maisons** (Insee, 2023). Les cuisines n’y ont pas toutes le même voisinage. Dans une maison de la Boissière, le jardin commence derrière la porte. Au quatrième étage d’une résidence, le sucre se trouve à une cloison de celui du voisin. La question posée au départ reste identique : qu’est-ce qui se mange ici, et par où y arrive-t-on ?',
      'Nos techniciens, titulaires du **Certibiocide**, viennent de Saint-Maurice tous les jours de la semaine, soirées et week-ends compris. Si l’insecte du placard est brun, plat et s’enfuit à la lumière, consultez plutôt notre page [cafards à Trappes](/cafards/trappes). Si ce sont des grains noirs et un paquet rongé, voyez [souris à Trappes](/souris/trappes). Une photo du paquet et du visiteur suffit pour vous aiguiller.',
    ],
  },
  chiffres: [
    { valeur: '8 619', texte: 'habitants de Trappes ont moins de quinze ans, soit près d’un sur quatre (Insee, 2023). Cela fait des goûters, des compotes et des biscuits qui voyagent jusque dans les chambres : la recherche des miettes ne s’arrête pas à la cuisine.', source: INSEE_TRA },
    { valeur: '11 175', texte: 'logements trappistes sont des appartements, soit 82,1 % du total (Insee, 2023). Quand une fourmi vit dans l’immeuble, plusieurs placards peuvent servir la même colonie sans que leurs propriétaires se parlent.', source: INSEE_TRA },
    { valeur: '5 000 à 15 000', texte: 'individus dans une colonie de fourmis noires des jardins, selon la saison. Écraser vingt convives devant le sucrier ne change donc rien au nombre de bouches à nourrir.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'pour voir nettement moins de fourmis avec un appât, d’après l’université de Californie. La colonie entière peut réclamer plusieurs semaines : elle doit avoir le temps de manger.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Trappes : cinq secteurs, cinq garde-manger à surveiller',
    intro: 'Longtemps village de grandes fermes, Trappes a reçu des lotissements dans les années 1920, des cités cheminotes dans les années 1930, puis de grands ensembles à partir des années 1960 (Wikipédia). Chaque époque a ses cuisines. Voici où nous regardons selon le lieu, sans supposer qu’un quartier serait plus touché qu’un autre : aucun relevé public ne le mesure.',
    zones: [
      {
        nom: 'Le centre et le grenier à sel',
        texte: 'Le **grenier à sel** ne garde plus rien à manger : il abrite la salle de cinéma de la ville (Wikipédia). Autour, le quartier de la gare réunit des commerces de proximité et un marché le **dimanche matin**. Pour un logement situé au-dessus d’une boutique, nous vérifions les deux niveaux, car une gaine ou un tuyau peut relier une réserve à une cuisine. Et si vous rentrez du marché avec des fruits mûrs, ne les laissez pas au fond du cabas.',
        photo: photoVille('trappes', 'grenier-sel.jpg', 'Le haut pignon en pierre meulière du grenier à sel de Trappes, ses ouvertures et une lanterne d’angle sous un ciel bleu', 'Le **grenier à sel** de Trappes : les réserves d’aujourd’hui sont dans nos placards, et c’est là que commence l’enquête.', 'Romainbehar', 'CC0', 'https://commons.wikimedia.org/wiki/File:Trappes_-_Le_Grenier_%C3%A0_Sel_-_Fa%C3%A7ades_c%C3%B4t%C3%A9_ouest.jpg'),
      },
      {
        nom: 'Le Village et ses anciennes fermes',
        texte: 'Des édifices de caractère rappellent ici le temps des **grandes fermes du plateau** (Wikipédia). Dans une vieille maison, le cellier, l’arrière-cuisine ou la remise servent encore à ranger des conserves, des pommes ou des croquettes. Un mur de moellons aux joints creusés offre des passages à la fourmi noire des jardins. Nous longeons donc ces pièces froides avec une lampe, du sol jusqu’à la première étagère, avant de regarder la cuisine elle-même.',
        photo: photoVille('trappes', 'ferme.jpg', 'Maison à façade grise et volets clairs derrière un muret de pierre et un arbre, à Trappes', 'Un **muret de pierre** au bord d’une rue de Trappes : dehors, un nid dans ses joints ne gêne personne ; près d’un cellier, on vérifie le passage.', 'Colette PARENT', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_227599064_3115972715345755_2248733297707221_n.jpg'),
      },
      {
        nom: 'Les Dents de Scie, côté rue et côté cour',
        texte: 'Cette cité cheminote des **années 1930** aligne ses maisons blanches en décrochés, avec des plantes au pied des murs. La distance entre la terre et la table y est courte. Nous cherchons le jour sous la porte, le bas de la fenêtre, le tour d’un tuyau. Un arbuste collé à la façade peut servir de pont : l’université de Californie conseille d’écarter la végétation des murs, et c’est une mesure qui ne coûte qu’un coup de sécateur.',
        photo: photoVille('trappes', 'dents-plantes.jpg', 'Maisons blanches en décrochés réguliers, avec auvents de béton et plantes grimpantes, cité des Dents de Scie à Trappes', 'Aux **Dents de Scie**, des plantes montent contre les façades : écartées des murs, elles ne mènent plus aux fenêtres.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dents_de_Scie_Trappes_03.jpg'),
      },
      {
        nom: 'Les immeubles de brique de l’avenue Marceau',
        texte: 'Les habitations à bon marché de l’**avenue Marceau** datent elles aussi des années 1930 (Wikipédia). Un balcon sert à prendre le café, parfois à garder les oignons ou les bouteilles vides. En présence de fourmis à l’étage, nous commençons par là : jardinière, sac de terreau, bac de tri, seuil de la porte-fenêtre. Nous passons ensuite à l’évier. Si rien ne vient du dehors, la gaine technique devient la piste suivante, et le voisin un témoin utile.',
        photo: photoVille('trappes', 'avenue-marceau.jpg', 'Un immeuble de briques rouges à balcons de l’avenue Marceau à Trappes, derrière une haie basse', '**Avenue Marceau** : sur un balcon, une jardinière ou un bac de tri mérite un regard avant de démonter la cuisine.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:N%C2%B029_avenue_Marceau_Trappes.jpg'),
      },
      {
        nom: 'Autour de l’étang et de l’île de loisirs',
        texte: 'Un pique-nique attire du monde, y compris à six pattes. Sur une pelouse, c’est la règle du jeu : une fourmi y est chez elle, et nous n’avons rien à y traiter. Le problème commence quand elle rentre avec vous. Secouez la nappe avant de la plier, videz la glacière dehors, ne laissez pas le panier fermé dans le coffre ou dans l’entrée jusqu’au week-end suivant.',
        photo: photoVille('trappes', 'base-pelouse.jpg', 'Chemin de gravier contournant une pelouse jusqu’à un bâtiment à coupole blanche, à la base de loisirs de Trappes', 'Une **pelouse de l’île de loisirs** : dans l’herbe, une fourmi a sa place ; dans le panier que vous rapportez, non.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Base_r%C3%A9gionale_de_loisirs_de_Saint-Quentin-en-Yvelines_%C3%A0_Trappes_le_4_mai_2016_-_56.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Qui s’est invité à table ? Les quatre fourmis possibles à Trappes',
    intro: 'Le sucrier ne dit pas le nom de celle qui s’y sert. Avant de choisir un appât, nous regardons la taille, la couleur et l’endroit du repas. Une photo nette, avec une pièce de monnaie à côté, permet déjà d’écarter deux ou trois des candidates qui suivent.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'C’est l’invitée des premiers beaux jours. Son ouvrière brun noir mesure **3 à 5 mm**. Elle arrive en file, se sert, repart par le même chemin. Le nid est dehors dans le cas le plus courant : une terrasse, un muret, un massif. Une reine vit environ vingt ans, et tant qu’elle pond, la colonie remplace les ouvrières perdues. Voilà pourquoi nous préférons une file bien nourrie d’appât à un carrelage nettoyé à la bombe.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Trappes, elle fait l’aller et retour entre un massif et le placard à sucre.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Elle est si petite, **1,5 à 2,5 mm**, et si pâle qu’on la confond avec une miette. Elle vit toute l’année dans les bâtiments chauffés : immeubles, hôpitaux, résidences. L’hiver ne ferme donc pas son restaurant. Une file jaune en janvier, autour d’un évier ou d’un micro-ondes, doit vous faire penser à elle. Dans ce cas, un seul appartement traité ne suffit pas toujours, et nous demandons ce que voient les paliers voisins.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une cuisine d’immeuble chauffé à Trappes, elle passe pour une miette qui bouge.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La plus grande des quatre : **7 à 15 mm** pour l’ouvrière, environ **19 mm** pour la reine. On la voit parfois près des aliments, mais l’indice sérieux est ailleurs, dans la fine sciure tombée au pied d’une boiserie. Elle creuse le bois humide ou abîmé. Sa présence nous conduit donc sous l’évier, vers un bas de meuble gonflé, un appui de fenêtre ou une porte de cellier, à la recherche d’une fuite.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une maison de Trappes, un tas de sciure compte davantage qu’une miette.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Brun foncé, trapue, elle habite les pelouses, les dalles et les pavés. Vous la croisez en mangeant dehors, sur une couverture ou au bord d’une allée. Elle n’a rien à faire dans la cuisine, sauf si un joint ouvert et une assiette oubliée lui en donnent l’occasion. Dehors, nous la laissons en paix. Au seuil, le traitement tient en peu de choses : un appât posé au bon endroit, puis un joint refait.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : une convive de pique-nique, que l’on arrête seulement à la porte de la maison.' },
      },
    ],
  },
  local: {
    titre: 'Du champ de blé à l’étagère : ce qui nourrit les fourmis à Trappes',
    paras: [
      '**Une cuisine pleine de vie.** Les couples avec enfants forment **4 606 ménages** à Trappes, soit 36 % du total (Insee, 2023). Personne ne leur demandera un sol de laboratoire. Il suffit de connaître les trois oublis classiques : le rehausseur du petit dernier, le dessous du grille-pain et le fond du sac d’école. Une compote ouverte dans un cartable entretient une file aussi bien qu’un pot de confiture.',
      '**Une cuisine pour une personne.** À l’autre bout, **4 173 ménages** ne comptent qu’un seul occupant (Insee, 2023). On y mange parfois sur un plateau, dans la pièce où l’on dort. Des fourmis peuvent alors se montrer près du canapé ou du lit, et l’on soupçonne à tort la literie. Si vous avez des piqûres au réveil et aucune fourmi visible, la bonne page est celle des [punaises de lit à Trappes](/punaises-de-lit/trappes).',
      '**Le ciel et le chauffage.** Trappes accueille un observatoire de météorologie fondé en **1896**, et Météo-France classe la ville sous un climat océanique altéré, à hiver froid et printemps peu arrosé (Wikipédia). La fourmi du jardin dépend de ce temps-là. La pharaon, elle, dépend du radiateur. Notez donc la date de la première file : elle éclaire l’espèce presque aussi bien qu’une loupe.',
      '**Ce que le jardin offre.** Une fourmi trouve aussi à manger dehors, sans rien vous demander. Au potager, elle aère la terre et recycle les débris, rappelle l’université du Kentucky, qui recommande de traiter seulement quand elle entre ou abîme. Dans un pavillon de la Boissière, nous ne chercherons pas à vider la pelouse de ses habitantes. Nous fermerons l’accès au buffet, ce qui est plus simple et plus utile qu’un traitement du terrain.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Trappes (78190) : le menu de la reine en quatre services',
    etapes: [
      { t: 'La commande', x: 'Vous nous envoyez sur WhatsApp la photo de la fourmi et celle de ce qu’elle mange, ou vous décrivez la scène au **07 68 07 72 19**. Nous vous donnons l’espèce probable et un prix : **dès 120 € TTC** pour un appartement, devis gratuit pour une maison, un commerce ou un hôtel. Le détail se trouve sur la page [tarif du traitement des fourmis](/tarifs/fourmis).' },
      { t: 'L’inventaire', x: 'Le technicien inspecte les placards bas, le dessous de l’évier, la poubelle, les gamelles et l’arrière de l’électroménager. Il suit ensuite les ouvrières chargées, celles qui repartent, car ce sont elles qui rentrent au nid. Leur route le mène à une plinthe, un seuil ou un tuyau.' },
      { t: 'Le plat unique', x: 'Une fois les autres aliments rangés, le **gel appât professionnel** devient ce qu’il y a de plus intéressant sur le trajet. Il est choisi selon l’espèce et déposé en gouttes, hors de portée. Les ouvrières le transportent, le partagent, la reine en reçoit : c’est ainsi que s’obtient l’élimination de la colonie. Un nid accessible reçoit en plus un traitement direct.' },
      { t: 'L’addition et la fermeture', x: 'La file diminue en général sous **48 h**. Nous contrôlons le résultat et revenons si besoin. Le passage est ensuite calfeutré, ou signalé s’il relève de l’immeuble. Vous recevez une attestation pour votre bailleur, votre syndic ou un contrôle d’hygiène, et les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Trappes (78190) : cinq cas types, cinq aliments oubliés',
    cas: [
      { t: 'La file qui monte à la chaise haute', x: 'Cas type d’une cuisine familiale : la table est propre, mais le rehausseur garde de la purée séchée dans ses plis. Les fourmis longent la plinthe et grimpent par un pied de chaise. L’assise part au lavage, l’appât reste au sol derrière un meuble fixe, hors d’atteinte des petites mains.' },
      { t: 'Le paquet de croquettes ouvert dans l’entrée', x: 'Dix kilos dans un sac roulé, à côté de la porte du palier. La file ne traverse même pas la cuisine. On transvase les croquettes dans un bac à couvercle, on relève la gamelle entre les repas, puis on place le gel sur le trajet, là où l’animal ne passe pas le museau.' },
      { t: 'Le voisin du dessous mange aussi', x: 'Deux appartements superposés, deux files jaune pâle, une même colonne d’eau. Chacun croyait que l’autre était négligent. L’hypothèse de la pharaon explique la situation tout autrement. Nous conseillons de prévenir le gestionnaire, pour que le traitement concerne les logements reliés entre eux et non un seul placard.' },
      { t: 'La réserve après le marché', x: 'Un petit commerce stocke des cagettes à même le sol. Du jus de fruit a coulé dessous, une fissure du carrelage fait le reste. L’appât est placé loin des denrées, les cagettes passent sur une étagère et le sol est rincé au bon moment, c’est-à-dire après la disparition de la file.' },
      { t: 'Rien à manger, mais de la sciure', x: 'Dans ce dernier cas type, aucune fourmi près des aliments, et pourtant un petit tas clair sous le meuble évier. Le siphon goutte depuis longtemps, le panneau a gonflé. Nous vérifions la présence de galeries, traitons si la charpentière y vit, et le plombier fait le reste du travail.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Trappes : bailleur, locataire, copropriété, qui règle l’addition ?',
    paras: [
      'Presque un ménage trappiste sur deux loue un logement **HLM** (47,5 %, soit 6 084 résidences principales, Insee, 2023). Pour lui comme pour un locataire du privé, la **loi du 6 juillet 1989** prévoit un logement décent, et service-public.fr compte l’absence de nuisibles et de parasites parmi les critères. Prévenez le bailleur par écrit, avec la date, la pièce et des photos. Une colonie logée dans une gaine ou une cloison ne se traite pas avec une éponge.',
      'Et si la file ne vient que d’un paquet de sucre renversé ? L’entretien courant reste l’affaire de l’occupant. La frontière n’est pas toujours nette, et une fourmi n’apporte pas de facture avec elle. C’est pourquoi l’espèce et le point d’entrée comptent : le technicien vous les montre sur place, et la discussion repart sur des constats. En cas de blocage, l’ADIL renseigne gratuitement locataires et propriétaires.',
      'En copropriété, le hall, les gaines et le local à poubelles dépendent du **syndic**. La désinsectisation des parties communes figure parmi les charges récupérables décrites par service-public.fr. Une maison, elle, relève de la personne qui la possède ou l’occupe selon l’origine du problème. Pour préparer votre courrier, appuyez-vous sur notre article [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Que viennent chercher les fourmis dans une cuisine où tout semble propre ?', a: 'De quoi manger ou de quoi boire, dans un endroit que l’on ne voit pas. Regardez sous le grille-pain, au fond du tiroir à couverts, autour du bouchon de miel et dans le bac de tri. Si vous ne trouvez rien, suivez une ouvrière jusqu’à son arrêt : elle connaît l’adresse mieux que nous.' },
    { q: 'Faut-il jeter un paquet de sucre ou de farine visité par des fourmis ?', a: 'Un paquet ouvert et parcouru par une file se jette, sans hésiter. Un bocal fermé, une conserve ou un sachet intact se gardent après un coup de chiffon. Mettez le paquet dans un sac noué et sortez-le tout de suite, car une poubelle de cuisine laisse la table servie.' },
    { q: 'Combien coûte un traitement contre les fourmis dans un appartement de Trappes ?', a: 'À partir de **120 € TTC**, avec un prix annoncé avant notre venue. Il dépend de l’espèce, du nombre de pièces et des accès à contrôler. Pour une maison, un commerce ou un hôtel, nous préparons un devis gratuit sur photos. La page [tarifs fourmis](/tarifs/fourmis) présente les éléments du calcul.' },
    { q: 'J’habite aux Merisiers ou à la Plaine de Neauphle, en étage : d’où viennent mes fourmis ?', a: 'D’un balcon, d’une gaine ou d’un nid installé dans le bâtiment. La couleur aide à trancher : noire et en file au printemps, elle vient probablement du dehors ; jaune pâle toute l’année, elle peut vivre dans l’immeuble. Demandez à vos voisins de palier s’ils voient la même chose, puis écrivez au gestionnaire.' },
    { q: 'Mon logement est dans l’Aérostat, un quartier récent : est-ce étonnant d’y voir des fourmis ?', a: 'Non, l’âge du bâtiment ne les arrête pas. Un quartier bâti sur d’anciens terrains vagues reste entouré de sol, de plantations et de jardinières. Un seuil mal fini ou un fourreau de câble suffit. Photographiez l’endroit où la file disparaît : la reprise de ce détail peut concerner le constructeur ou le syndic.' },
    { q: 'Dans une maison des Dents de Scie, peut-on traiter sans dégrader la façade ?', a: 'Oui, l’appât se pose en gouttes dans des fentes existantes ou des boîtes, sans percer ni peindre. Nous intervenons surtout à l’intérieur et au pied des ouvertures. Si un joint extérieur doit être repris, demandez d’abord au propriétaire ou à la mairie si l’aspect de la cité impose une teinte ou un matériau particulier.' },
    { q: 'Je possède un pavillon à la Boissière avec un potager : dois-je traiter les allées ?', a: 'Non, pas si les fourmis restent entre les rangs. Elles y retournent la terre et font disparaître des débris. Nous traitons les colonies qui entrent dans la maison ou qui attaquent un bois. Gardez simplement une bande dégagée entre les plantations et le mur de la cuisine, pour voir venir la prochaine file.' },
    { q: 'Je vends des produits alimentaires sur un marché de Trappes : que faire de mes cagettes ?', a: 'Contrôlez-les avant de les rentrer dans un local. Une cagette poisseuse posée au sol toute la nuit nourrit n’importe quelle ouvrière de passage. Rincez, séchez, stockez en hauteur. Si une file s’installe dans la réserve, nous posons des appâts protégés, à distance des denrées, et vous remettons une attestation.' },
    { q: 'Après une journée au bord de l’étang, des fourmis sont sorties du panier : est-ce grave ?', a: 'Non, quelques ouvrières égarées ne justifient aucun traitement. Videz le panier dehors, secouez la couverture et passez l’aspirateur dans le coffre. Appelez-nous seulement si vous revoyez une file organisée plusieurs jours de suite, toujours au même endroit.' },
    { q: 'Pourquoi ne pas simplement affamer la colonie en rangeant tout ?', a: 'Parce qu’elle a d’autres tables, dans le jardin ou chez le voisin. Ranger est utile, car l’appât devient plus attirant, mais cela ne touche pas la reine. Les deux gestes vont ensemble : moins de nourriture à disposition, et du gel là où passent les ouvrières. L’un sans l’autre fait durer le problème.' },
    { q: 'Le gel appât peut-il attirer des fourmis supplémentaires chez moi ?', a: 'Oui, et c’est bon signe pendant un court moment. Les ouvrières signalent la trouvaille et la file grossit autour des gouttes. Ne la dispersez pas. Chaque ouvrière qui se sert fait circuler l’appât dans le nid. La file s’éclaircit ensuite, en général sous 48 h.' },
    { q: 'Puis-je continuer à cuisiner pendant le traitement ?', a: 'Oui, la cuisine reste utilisable. Les gouttes sont placées derrière une plinthe, sous un meuble ou dans une boîte, jamais sur le plan de travail. Essuyez vos surfaces après le repas, sans laver le trajet des fourmis. Nous vous montrons chaque emplacement pour que l’éponge n’y passe pas par mégarde.' },
    { q: 'Mon chat boit et mange au ras du sol : où placez-vous l’appât ?', a: 'Là où il ne peut ni lécher ni poser la patte : fente étroite, dessous de meuble fixe, boîte fermée. Signalez-nous l’animal dès la prise de rendez-vous, ainsi que l’endroit de ses gamelles. Nous vous conseillerons peut-être de les déplacer d’un mètre pendant quelques jours.' },
    { q: 'Vinaigre, craie, marc de café : ces recettes règlent-elles le problème ?', a: 'Non, parce qu’aucune ne parvient à la reine. Au mieux, la file contourne l’obstacle. Au pire, l’odeur ou le nettoyage efface le trajet que nous devons lire. Si vous avez déjà essayé, dites-nous où : nous éviterons cette zone pour poser le gel et chercherons le nouveau passage.' },
    { q: 'Les fourmis volantes de juin mangent-elles dans les placards ?', a: 'Elles ne sont pas là pour cela : les ailées quittent leur nid pour se reproduire et former de nouvelles colonies. Une sortie dans le jardin ne demande aucune intervention. Si elles apparaissent à l’intérieur, une fourmilière se trouve peut-être dans un mur ou une boiserie. Notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) vous guide.' },
    { q: 'Un hôtel de Trappes trouve des fourmis dans la salle du petit-déjeuner : que proposez-vous ?', a: 'Une visite en dehors du service, avec un examen du buffet, de l’office et du local à linge. Nous choisissons des appâts en boîtes, posés hors de la vue des clients. Le véhicule peut être banalisé sur demande, et le traitement se poursuit sans fermer la salle.' },
    { q: 'Peut-on vous appeler un dimanche soir, en urgence, à Trappes ?', a: 'Oui, nous travaillons 7 jours sur 7, soirs et week-ends compris. Appelez le **07 68 07 72 19** et dites-nous ce qui est touché : un lit d’enfant, un biberon, un étal, une salle à manger. Nous cherchons alors le créneau possible. En attendant, couvrez les aliments et laissez la file tranquille.' },
    { q: 'La file a disparu au bout de deux jours : puis-je retirer les boîtes d’appât ?', a: 'Pas encore, attendez notre feu vert. Le calme visible précède la fin de la colonie, qui peut demander plusieurs semaines. Retirer le plat trop tôt laisserait une reine en état de pondre. Laissez les emplacements en place, continuez à ranger le sucre et prévenez-nous si une ouvrière réapparaît.' },
    { q: 'Quelles sont les communes voisines de Trappes où vous traitez les fourmis ?', a: 'Toutes celles qui touchent la ville : Bois-d’Arcy, Magny-les-Hameaux, Le Mesnil-Saint-Denis, Saint-Lambert-des-Bois, Élancourt et Plaisir. À l’est, une page est consacrée aux [fourmis à Montigny-le-Bretonneux](/fourmis/montigny-le-bretonneux). La méthode complète figure sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'La garantie d’un an joue-t-elle si je laisse à nouveau traîner des aliments ?', a: 'Elle couvre les zones traitées pendant un an, et nous revenons contrôler si la fourmi y reparaît. Personne ne viendra inspecter vos placards avec un carnet de notes. Ranger reste votre meilleur allié, car une cuisine sans réserve ouverte intéresse moins les colonies du voisinage.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_TRA, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Trappes (78190) : la liste de courses',
      points: [
        '**Des bocaux** : sucre, miel, biscuits et croquettes sous couvercle dès ce soir.',
        '**Une photo** : la fourmi, une pièce de monnaie et l’aliment visité.',
        '**De la patience** : ne coupez pas la file, elle conduira l’appât au nid.',
        '**Zéro bombe** : elle tue les ouvrières visibles et laisse la reine à table.',
        '**Un prix de départ** : 120 € TTC en appartement, devis gratuit pour le reste ([tarifs](/tarifs/fourmis)).',
        '**Un an de garantie** sur les zones traitées, attestation comprise.',
        '**Un numéro** : 07 68 07 72 19, tous les jours, ou WhatsApp.',
      ],
    },
    barometre: 'Nombre d’habitants, de logements, taille des ouvrières, délai d’un appât : les données chiffrées de cette page proviennent de l’Insee, d’universités et d’encyclopédies, listées plus bas. Personne n’a compté les fourmis de Trappes, et nous ne ferons pas semblant du contraire.',
    interventionNote: 'Un petit insecte dans la farine n’est pas forcément une fourmi. Comparez-le avec notre outil [identifier un nuisible](/identifier-nuisible), puis avec les portraits de la page [espèces de fourmis](/fourmis). Dans le doute, l’image par WhatsApp reste le plus court chemin.',
    methodes: {
      titre: 'Traitement anti-fourmis à Trappes : ce que l’on sert, ce que l’on retire',
      intro: 'Traiter des fourmis revient à modifier leur carte. On enlève les plats qui les occupent, on en ajoute un, puis on ferme la salle. Dans un traitement, l’ordre des cinq opérations compte autant que les produits.',
      items: [
        { t: 'Retirer la concurrence', x: 'Un appât posé à côté d’une confiture ouverte perd d’avance. Nous vous disons quoi ranger, et pendant combien de jours. Ce travail ne coûte rien et change le résultat.' },
        { t: 'Servir le bon appât', x: 'Le gel est choisi pour l’espèce reconnue. Un produit boudé après observation est remplacé, plutôt que rajouté en quantité.' },
        { t: 'Aller au nid quand on peut', x: 'Sous une dalle libre, dans une jardinière ou une planche creusée, un traitement direct complète le gel. Dans une gaine fermée, l’appât fait le voyage à notre place.' },
        { t: 'Laisser la bombe au magasin', x: 'L’université de Californie rappelle que les pulvérisations tuent les ouvrières visibles sans atteindre le nid. Les diffuseurs automatiques, eux, manquent les insectes cachés, d’après l’université du Kentucky.' },
        { t: 'Fermer la salle', x: 'Quand plus personne ne circule, on calfeutre le seuil, le tour du tuyau ou le passage de câble. Fermé trop tôt, ce passage serait remplacé par un autre que nous devrions chercher.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Trappes : des réponses simples à table',
      items: [
        { t: 'On regarde avant de vendre', x: 'Si trois fourmis viennent d’une jardinière, nous vous dirons de la déplacer, pas de signer un devis.' },
        { t: 'On nomme l’espèce', x: 'Le traitement d’une pharaon d’immeuble ne ressemble pas à celui d’une noire de terrasse.' },
        { t: 'On vise la colonie', x: 'Le succès se juge à l’absence de nouvelle file, pas au nombre d’insectes au sol.' },
        { t: 'On respecte la cuisine', x: 'Peu de gouttes, bien cachées, et chaque emplacement montré à l’occupant avant notre départ.' },
        { t: 'On écrit le prix', x: 'Le devis est gratuit et il arrive avant le technicien.' },
        { t: 'On laisse une trace', x: 'Une attestation précise l’intervention, utile face à un bailleur, un syndic ou un contrôleur.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Trappes : débarrasser la table, garder la file',
      faire: [
        'Enfermer les **aliments ouverts** dans des boîtes ou au réfrigérateur.',
        'Photographier le **repas des fourmis** avant de le jeter.',
        'Vider la **poubelle** et le bac de tri chaque soir.',
        'Repérer le trajet des ouvrières qui **repartent chargées**.',
        'Demander aux **voisins** s’ils voient les mêmes fourmis.',
      ],
      eviter: [
        'Passer l’**éponge** sur toute la longueur de la file.',
        'Laisser un **piège du commerce** à côté du futur gel.',
        'Pulvériser un **insecticide** dans le placard à provisions.',
        'Boucher l’**entrée** avec du mastic avant la visite.',
        'Déplacer le **réfrigérateur** seul, au risque de rompre un tuyau.',
      ],
      note: 'Pour les gestes du soir, repas après repas, lisez notre article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser). Il complète ce que nous ferons sur place.',
    },
    tarifsIntro: 'À Trappes, le prix d’un appartement part de 120 € TTC. Pour une maison, un commerce de bouche ou un hôtel, le devis tient compte des pièces où l’on mange et où l’on stocke, de l’espèce et des accès extérieurs. Joignez une vue du placard concerné et une vue du sol : nous chiffrerons sans vous déranger.',
    garantie: {
      titre: 'Fourmis à Trappes : un an de garantie après le dernier service',
      paras: [
        'La garantie dure un an et porte sur les zones traitées, inscrites sur votre attestation. Si une file revient au même endroit, envoyez-nous une image et ne sortez pas l’aérosol. Nous vérifierons s’il s’agit de la même espèce, puis nous compléterons le traitement si besoin.',
        'Une autre colonie peut s’intéresser un jour à une autre pièce : c’est le propre d’une ville où les jardins, les pelouses et les immeubles se côtoient. Nous vous dirons alors franchement ce qui relève de la garantie et ce qui demande un nouvel examen. Le rangement des denrées, lui, protège toutes les pièces à la fois.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, foyers et bureaux de Trappes : protéger la nourriture des autres',
      intro: 'Servir des repas ou vendre des denrées oblige à rendre des comptes. Le règlement (CE) 852/2004 demande aux commerces alimentaires de maîtriser les nuisibles. Notre exterminateur travaille avant l’ouverture ou après la fermeture, et vous laisse de quoi répondre lors d’un contrôle.',
      items: [
        { t: 'Métiers de bouche', x: 'Réserve sèche, trancheuse, bac à graisse, livraison du matin : nous suivons le parcours des denrées. Les appâts restent enfermés et loin des plans de préparation.' },
        { t: 'Hôtels et petits-déjeuners', x: 'Le buffet se nettoie, le chariot d’étage s’oublie. Nous regardons aussi les plateaux en attente dans les couloirs et les minibars.' },
        { t: 'Foyers et Ehpad', x: 'Des biscuits dans une table de nuit, une cuisine commune, du chauffage toute l’année : la recherche de la fourmi pharaon commence par ces trois points, avec l’accord de la direction.' },
        { t: 'Bureaux et pépinière d’entreprises', x: 'Un tiroir à gâteaux suffit à attirer une file. Nous visitons la salle de pause, le distributeur et les postes de travail concernés.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Trappes : tenir son garde-manger en cinq habitudes',
      items: [
        { t: 'Transvaser au retour des courses', x: 'Sucre, farine, céréales et croquettes passent du carton au bocal. Le geste prend cinq minutes et retire l’essentiel de l’appel.' },
        { t: 'Manger au même endroit', x: 'Un goûter à table laisse des miettes à un seul endroit. Un goûter promené en laisse dans trois pièces.' },
        { t: 'Rincer avant de trier', x: 'Une canette ou un pot de yaourt vide contient encore un repas. Un filet d’eau suffit avant le bac.' },
        { t: 'Contrôler les bords', x: 'Chaque printemps, passez la main sous la porte et autour des tuyaux. Un courant d’air indique un joint à reprendre.' },
        { t: 'Reculer le jardin', x: 'Paillage, bacs de fleurs et branches se tiennent à distance des murs, comme le conseille l’université de Californie.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Trappes (78190) : quand le repas ne peut pas attendre',
      paras: [
        'Des fourmis dans le berceau ou autour d’un biberon, un buffet à dresser demain matin, une vitrine alimentaire envahie, des ailées sorties d’un mur : ces situations justifient un appel en **urgence**. Une file sur le balcon ou dans la cour peut attendre un rendez-vous ordinaire, et nous vous le dirons.',
        'Composez le **07 68 07 72 19**, tous les jours, ou envoyez une photo par WhatsApp. Indiquez l’étage, la pièce et ce que mangent les fourmis. Notre **exterminateur** saura quel appât préparer. Protégez les aliments, éloignez l’enfant ou l’animal, et laissez la piste visible jusqu’à son arrivée.',
      ],
    },
    mairieNote: 'La ville de Trappes entretient ses rues, ses parcs et ses bâtiments. Des fourmis sous un trottoir ne causent en général aucun dommage et n’appellent pas d’intervention. Pour un logement, adressez-vous au propriétaire, au bailleur ou au syndic ; si un problème d’hygiène grave reste sans réponse, la mairie peut vous orienter.',
  },
}

export default fiche
