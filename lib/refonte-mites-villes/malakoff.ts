// Mites à Malakoff (25/12/2026). Angle : les passe-temps et les ateliers. Tricot, couture, feutre, costumes, pâtisserie maison, vide-greniers : les matières que l’on collectionne nourrissent les deux mites.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/malakoff.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92046', 'Malakoff')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une corbeille de pelotes, une boîte de chutes de feutre, un tiroir de pépites de chocolat pour les gâteaux du dimanche : à Malakoff, ancienne ville d’ateliers, vos loisirs créatifs peuvent faire le bonheur des mites. Nous retrouvons la réserve touchée, nous sauvons ce qui peut l’être, puis le traitement assainit la pièce.',
  societe: {
    titre: 'Mites à Malakoff (92240) : une société de désinsectisation pour la cuisine, la penderie et l’atelier',
    paras: [
      'Qui tricote garde des pelotes, qui coud garde des coupons, qui pâtisse garde des farines. Ces stocks de passionnés ont un point commun : on y puise un peu, puis on les referme pour des mois. La **mite des vêtements** vise la laine, la soie, le feutre, la plume et le cuir. La **mite alimentaire** préfère les farines, les amandes, le cacao et les fruits secs. Une même maison peut ainsi nourrir les deux, dans deux boîtes voisines.',
      'Malakoff porte encore la trace de son passé **industriel** : constructions en brique, petites usines, maisons du XIXe siècle parmi des immeubles plus récents. Un ancien atelier devenu logement, une cour, une remise peuvent servir de rangement à toute une vie de projets. Notre **société de désinsectisation** y cherche le foyer avec soin, sans déballer une collection pour le plaisir de la déballer.',
      'Les techniciens, titulaires du **Certibiocide**, viennent de **Saint-Maurice** tous les jours, soirs et week-ends inclus, au tarif annoncé. Envoyez-leur d’abord une photo de l’insecte ou de la matière abîmée. Et si vos visiteurs sont de petites bêtes qui marchent sur le sucre, c’est notre page [fourmis à Malakoff](/fourmis/malakoff) qu’il vous faut.',
    ],
  },
  chiffres: [
    { valeur: '30 557', texte: 'habitants à Malakoff sur 2,07 km² : une ville serrée, où l’atelier du dimanche se loge dans un coin de séjour, une cave ou une remise.', source: GEO },
    { valeur: '14 %', texte: 'de maisons et 83,9 % d’appartements en 2018 : selon le cas, les fournitures dorment sous un toit, sous un lit ou au sous-sol.', source: wiki('Malakoff', 'logement en 2018 : 83,9 % d’appartements, 14 % de maisons') },
    { valeur: '1,3 cm', texte: 'environ, la longueur maximale d’une larve de mite des vêtements : elle tient sans peine au cœur d’une pelote.', source: UKY_609 },
    { valeur: '−18 °C', texte: 'la température citée pour les deux cas : quatre jours pour un petit sac de graines, deux semaines au moins pour un textile (English Heritage).', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Des anciens ateliers à la coulée verte : où logent les mites de Malakoff',
    intro: 'L’Insee découpe la commune en onze secteurs, du **Nord** au **Fort**. Nous en retenons cinq visages, avec pour chacun la réserve que nous demandons à voir en premier.',
    zones: [
      {
        nom: 'Les impasses et les anciens ateliers',
        texte: 'Héritage des petites usines, des **impasses**, des cours et des bâtiments de brique se glissent entre les maisons. Un grand volume sous verrière donne envie de tout garder à portée de main : tissus, cartons, fauteuils à restaurer. Si un siège garni de laine ou de plumes attend son tour depuis des années, commencez par lui. **À voir en premier** : la garniture sous le tissu, puis le sol au pied du meuble, car les larves tombent et s’y réfugient.',
        photo: photoVille('malakoff', 'impasse-puzin.jpg', 'Une impasse bordée de murs anciens et d’immeubles à Malakoff', 'L’**impasse Puzin** : dans un ancien atelier, un fauteuil en attente de restauration peut devenir un foyer de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Impasse_Puzin_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
      {
        nom: 'Le Centre et l’avenue Pierre-Larousse',
        texte: 'Autour de l’avenue **Pierre-Larousse** et de la place du **11-Novembre-1918**, commerces et immeubles de toutes les époques se côtoient. Les vide-greniers de printemps y font circuler tapis, manteaux et chapeaux. Un objet chiné n’est pas suspect par principe, il mérite seulement un examen avant d’entrer. **À voir en premier** : le dernier textile de laine rapporté à la maison, coutures ouvertes et envers retourné, sous une lampe forte.',
        photo: photoVille('malakoff', 'avenue-pierre-larousse.jpg', 'L’avenue Pierre-Larousse à Malakoff, avec ses commerces et ses immeubles', 'L’**avenue Pierre-Larousse** : un manteau ou un tapis de seconde main se contrôle avant de rejoindre la penderie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Pierre_Larousse_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
      {
        nom: 'Le Nord et le boulevard Camélinat',
        texte: 'Vers Paris, les petits immeubles dominent. Les cuisines y sont compactes, et le matériel du pâtissier amateur partage l’étagère des provisions : poudre d’amande, noisettes, chocolat, farines spéciales. Tout cela convient à la **mite alimentaire**, dont les larves ont un faible pour les moutures grossières. **À voir en premier** : la boîte à gâteaux, avec ses sachets entamés pour une recette et jamais finis.',
        photo: photoVille('malakoff', 'boulevard-camelinat.jpg', 'Le boulevard Camélinat et ses immeubles à Malakoff', 'Le **boulevard Camélinat** : dans une petite cuisine, les ingrédients de pâtisserie sont une réserve de choix pour les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Cam%C3%A9linat_-_Malakoff_(FR92)_-_2026-02-07_-_1.jpg'),
      },
      {
        nom: 'Les abords de la coulée verte',
        texte: 'La **coulée verte du Sud-Parisien** relie Paris à Massy et longe la ligne à grande vitesse à travers la ville. Des résidences et des jardins la bordent. Un balcon avec mangeoire, une remise à outils, un bouquet d’herbes séchées cueilli en promenade : voilà des réserves dont on oublie qu’elles se mangent. **À voir en premier** : les **graines pour oiseaux** et les compositions sèches, avant les placards de la cuisine.',
        photo: photoVille('malakoff', 'coulee-verte-entree.jpg', 'L’entrée de la coulée verte à Malakoff, square du Douanier-Rousseau', 'La **coulée verte** au square du Douanier-Rousseau : graines de mangeoire et bouquets secs peuvent attirer la mite alimentaire.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:30_entr%C3%A9e_de_la_coul%C3%A9e_verte_%C3%A0_Malakoff_square_du_Douanier_Rousseau.jpg'),
      },
      {
        nom: 'Le sud résidentiel, vers le Fort',
        texte: 'Du côté de **Clamart** et de **Châtillon**, la ville devient surtout résidentielle, avec des maisons, des jardins et d’étroits **sentiers** entre les clôtures. Un pavillon peut offrir une chambre de couture sous les combles, une malle à déguisements, un établi au garage. **À voir en premier** : la malle, puis la toiture au-dessus d’elle, puisqu’un nid délaissé fournit lui aussi des plumes aux larves.',
        photo: photoVille('malakoff', 'sentier-des-bas-garmants.jpg', 'Chemin de gravier entre des clôtures et un hibiscus en fleurs, pavillons à toits de tuiles au fond, sentier des Bas-Garmants à Malakoff', 'Le **sentier des Bas-Garmants** : sous les toits des pavillons, une malle de costumes en laine intéresse la mite des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Bas_Garmants_-_Malakoff_(FR92)_-_2023-08-11_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mite du pâtissier, mite de la couturière : les distinguer à Malakoff',
    intro: 'Le surnom est de nous, la distinction est sérieuse : chaque espèce reste fidèle à sa matière. Regardez la boîte où vous l’avez trouvée, puis comparez.',
    items: [
      {
        nom: 'Dans la boîte à gâteaux : la mite alimentaire',
        texte: 'Amandes effilées, noix de pécan, cacao, flocons : la **pyrale des fruits secs** a les goûts d’un bon pâtissier. L’insecte adulte se reconnaît à son aile **claire à l’épaule, cuivrée à la pointe**. La larve grandit dans l’ingrédient jusqu’à **12 à 14 mm**, puis s’en va. Un sachet entamé et mal replié lui sert de porte d’entrée comme de sortie.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : épaules claires, pointes cuivrées, et un penchant pour les amandes et le chocolat.' },
      },
      {
        nom: 'Entre deux moules : la même, desséchée',
        texte: 'Le matériel que l’on sort deux fois par an conserve les preuves. Au fond d’un moule à kouglof ou d’un cul-de-poule, un papillon sec attend la prochaine recette. Lavez l’ustensile, gardez l’insecte. Sa présence loin des denrées montre que des adultes ont **circulé dans tout le meuble**, et que le contrôle doit suivre le même chemin.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : trouvée dans un moule, elle élargit la recherche au meuble entier.' },
      },
      {
        nom: 'Au fond de la corbeille à laine : la mite des vêtements',
        texte: 'Soulevez les pelotes du dessus : un petit papillon **doré** s’enfuit en courant. La **mite des vêtements** ne tisse ni ne tricote, mais ses larves défont fort bien le travail des autres. Elle pond **40 à 50 œufs** dans les replis. L’adulte, qui **ne mange pas**, vit caché. Une corbeille ouverte, garnie d’écheveaux sans emploi, réunit tout ce qu’elle recherche.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : on la découvre en vidant une corbeille de laine jusqu’au fond.' },
      },
      {
        nom: 'Sur l’ouvrage : fils coupés et soie étrangère',
        texte: 'Une pelote qui se rompt tous les vingt centimètres a probablement été rongée. Sur un tricot fini, cherchez des mailles coupées net, des **fourreaux de soie** et des grains de la même couleur que le fil. Ne confondez pas avec l’usure du coude, qui amincit sans couper. Des poils et des peaux vides sans soie désignent l’**anthrène**.',
        photo: { ...PH_DEGATS, legende: 'Un **ouvrage de laine abîmé par des mites** : la soie et les crottes distinguent l’attaque d’une simple usure.' },
      },
    ],
  },
  local: {
    titre: 'Pelotes, feutre, farines, costumes : les stocks que les mites visitent à Malakoff',
    paras: [
      '**La laine à tricoter.** Une pelote ressemble à un abri : dense, sombre, comestible. Les larves entrent, tissent leur **tube** et travaillent de l’intérieur. L’extérieur peut paraître intact. Pour contrôler, déroulez les premiers mètres au-dessus d’un drap clair. Un fil déjà coupé, une poussière colorée ou un voile entre deux tours suffisent à placer tout le lot en sac fermé, étiqueté, en attendant l’avis du technicien.',
      '**Le feutre, la soie et la plume.** Coupons, rubans, doublures, garnitures de chapeau : ces matières se gardent en petits morceaux, dans des boîtes que l’on n’ouvre qu’au besoin. Le feutre et le cuir figurent parmi les nourritures de la larve, on y pense rarement. La boîte en carton laisse passer les insectes par ses angles. Un bac rigide à joint, lui, protège les chutes et limite un problème à un seul contenant.',
      '**Les ingrédients de pâtisserie.** Une recette réclame trente grammes de poudre de noisette, le reste attend. Un sachet acheté sain peut être rejoint par une larve venue d’à côté, un autre peut être contaminé depuis le début. La mite alimentaire boucle un cycle en **25 jours** au plus court : entre deux anniversaires, elle a eu le temps de s’installer. Regroupez les fonds de paquet et finissez-les, plutôt que de les empiler.',
      '**Les costumes et les vêtements de scène.** Une cape de laine, un col de fourrure, un chapeau à plumes se portent un soir et reposent une année. La **transpiration** qui les imprègne attire les larves, davantage que la matière neuve. Un déguisement devrait donc être nettoyé après la fête et non avant la suivante. Le rangement idéal se résume ainsi : propre, sec, enfermé, visible.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Malakoff (92240) : le plan de travail en quatre gestes',
    etapes: [
      { t: 'Prendre les mesures', x: 'Photo de l’insecte, nature du stock, nombre de boîtes, pièce concernée : ces quatre renseignements nous permettent de donner un prix. Comptez **dès 120 € TTC** pour une cuisine ou une penderie ; un atelier, une maison ou un commerce reçoit un devis gratuit ([voir les tarifs](/tarifs/mites)).' },
      { t: 'Découdre avec précaution', x: 'Le technicien ouvre les contenants dans l’ordre, isole les lots suspects et garde les autres hors de portée. Il regarde aussi sous le meuble, le long des plinthes et au plafond. Aucun ouvrage n’est jeté sans que vous l’ayez vu.' },
      { t: 'Traiter pièce par pièce', x: 'Meubles et sols : **aspiration** puis **vapeur sèche**. Laines et soies : **froid** ou nettoyage selon l’étiquette. Fentes : **insecticide ciblé**, si l’on ne peut faire autrement. Les fournitures, les aliments et les lits ne sont jamais pulvérisés.' },
      { t: 'Faire les finitions', x: 'Nous plaçons des **pièges à phéromones** pour surveiller, conseillons un rangement adapté et rédigeons l’attestation si elle vous est utile. La **garantie d’un an** prévoit un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Malakoff (92240) : cinq passions, cinq situations types',
    cas: [
      { t: 'La tricoteuse et ses quarante pelotes', x: 'Imaginons une corbeille où trois pelotes sur quarante montrent des fils coupés. Jeter le tout serait excessif. Les trois partent, les autres sont mises au froid par lots, en sacs étanches, et le meuble est aspiré puis traité à la vapeur. La collection revient dans des bacs fermés.' },
      { t: 'Le pâtissier du dimanche', x: 'Des papillons apparaissent la veille d’un gâteau d’anniversaire. Situation type : un reste de pralin, oublié derrière les moules. Les ingrédients ouverts sont triés, le meuble vidé, les trous d’étagère traités. La recette se fera avec des produits neufs, rangés ailleurs en attendant.' },
      { t: 'La troupe d’amateurs et sa malle de scène', x: 'Supposons une association qui ressort ses costumes pour une première. Deux capes sont percées, une troisième paraît saine. Toutes sont contrôlées, car elles ont partagé la même malle. Le local reçoit un traitement, et des housses faciles à inspecter remplacent la malle.' },
      { t: 'Le fauteuil à regarnir', x: 'Un bricoleur retire la toile d’un siège ancien et découvre des larves dans la garniture. Le bon réflexe consisterait à refermer la toile, emballer le siège et cesser le travail. Nous décidons ensuite avec lui de ce qui se sauve et traitons le sol de la pièce.' },
      { t: 'L’atelier de couture professionnel', x: 'Une cliente dépose un manteau, et quelques semaines après, deux rouleaux de lainage sont atteints. Il faudrait alors isoler les rouleaux, examiner les vêtements en attente et traiter les rayonnages hors ouverture. Un portant réservé aux arrivées éviterait la récidive.' },
    ],
  },
  quiPaie: {
    titre: 'Mites dans un logement ou un atelier de Malakoff : à qui revient la dépense ?',
    paras: [
      'Lorsque le foyer se trouve dans vos fournitures, vos vêtements ou vos provisions, le traitement est en principe à **votre charge**, que vous soyez propriétaire ou locataire. L’origine est liée à vos biens, pas au bâtiment.',
      'Un **locataire** ne paie pas pour ce qu’il n’a pas apporté. Des larves sous une moquette fixe ou dans un placard mural, constatées à l’entrée dans les lieux, relèvent du bailleur : l’article 6 de la **loi du 6 juillet 1989** vise un logement exempt d’infestation, et les critères de décence le confirment. Prenez des photos, écrivez, conservez une copie.',
      'Si vous louez une cave ou un local commun de l’immeuble pour vos activités, prévenez aussi le **syndic**, surtout quand d’autres occupants y rangent des textiles. La désinsectisation des parties communes compte au nombre des charges récupérables. Les cas particuliers sont expliqués dans [qui paie quand un nuisible s’installe](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mes pelotes de laine peuvent-elles avoir des mites sans que cela se voie ?', a: 'Oui. Les larves travaillent à l’intérieur et l’extérieur reste joli. Déroulez quelques mètres sur un fond clair : fils coupés, poussière de la couleur de la laine ou petit fourreau de soie doivent vous alerter. Fermez alors le lot dans un sac et envoyez-nous une photo.' },
    { q: 'À combien revient un traitement anti-mites à Malakoff ?', a: 'Le tarif commence à **120 € TTC** pour une pièce, cuisine ou penderie. Un ancien atelier, une maison ou un local professionnel est chiffré sur devis gratuit, d’après la surface et le volume de textiles. Plus d’informations sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'J’ai acheté un tapis à un vide-grenier de Malakoff : que vérifier avant de le poser ?', a: 'L’envers, les bords et les franges, à la recherche de zones râpées, de soie ou de larves. Faites ce contrôle hors des chambres et gardez le tapis emballé en cas de doute. Un nettoyage adapté à la fibre avant installation reste la meilleure habitude.' },
    { q: 'Je vis dans un ancien atelier de Malakoff avec de grands volumes : le traitement est-il plus compliqué ?', a: 'La hauteur ne change pas tout, car le foyer occupe rarement plus d’un ou deux points. Nous cherchons d’abord les réserves de textile et de nourriture, puis les fentes proches. Une surface ouverte demande en revanche davantage de temps d’inspection, ce que reflète le devis.' },
    { q: 'Les immeubles proches de la ligne 13 ont-ils des problèmes de mites particuliers ?', a: 'Rien n’indique que le métro ou la voie ferrée y soit pour quelque chose. Les mites dépendent de la nourriture et de la chaleur du logement. À Malakoff comme ailleurs, la bonne question reste celle du paquet, de la pelote ou du tapis où elles se nourrissent.' },
    { q: 'Ma cave près de la place du 11-Novembre contient des tissus : est-ce risqué ?', a: 'Pour des coupons de laine, de soie ou de feutre, oui, car l’endroit est sombre et peu visité. Remontez ces matières après contrôle et laissez en bas ce qui ne contient aucune fibre animale. Un vieux tapis de cave figure parmi les sources citées par l’université du Kentucky.' },
    { q: 'Les herbes et fleurs séchées rapportées de la coulée verte attirent-elles les mites ?', a: 'Les fleurs séchées et les épis font partie des supports où la mite alimentaire peut se développer. Un petit bouquet n’impose pas un traitement de la maison, mais surveillez-le : poudre au pied du vase, fil entre les tiges, larve claire. Au premier signe, il sort dans un sac fermé.' },
    { q: 'Pouvez-vous traiter le local d’une association à Malakoff ?', a: 'Oui, sur devis. Il nous faut une personne pour ouvrir, une idée du matériel stocké et un créneau sans activité. Costumes, coussins et tapis sont contrôlés, le local est traité, et l’association reçoit une attestation pour ses adhérents ou le propriétaire des lieux.' },
    { q: 'Comment sauver un tricot auquel je tiens ?', a: 'Isolez-le dans un sac étanche. S’il supporte le lavage à chaud ou le sèche-linge, l’étiquette le dira. Sinon, le froid est indiqué, **au moins deux semaines entre −18 et −20 °C**. Les mailles coupées se réparent ensuite, une fois la penderie assainie.' },
    { q: 'Le feutre synthétique et l’acrylique intéressent-ils les larves ?', a: 'La larve de la mite des vêtements recherche des matières d’origine animale : laine, soie, plume, fourrure, cuir. Vérifiez la composition de vos fournitures et concentrez le contrôle sur celles-là. Dans une boîte mélangée, videz tout, car des œufs peuvent se trouver entre les morceaux.' },
    { q: 'Ma poudre d’amande a des fils : puis-je la tamiser et l’utiliser ?', a: 'Non, jetez-la. La soie révèle la présence de larves, de mues et de crottes que le tamis ne retient pas toutes. Contrôlez ensuite les sachets rangés autour, chocolat, noix et farine compris. Un ingrédient intact, dans une boîte hermétique, peut rester.' },
    { q: 'Le chocolat peut-il vraiment contenir des mites alimentaires ?', a: 'Oui, il figure dans la liste des denrées touchées, comme le cacao, les fruits secs et le lait en poudre. Regardez les replis de l’emballage et la surface de la tablette. Sans fil, sans larve et sans crotte, rien ne permet d’accuser une mite.' },
    { q: 'Pourquoi des mites alors que je nettoie l’atelier chaque semaine ?', a: 'Parce que le ménage passe devant les boîtes, pas dedans. Les larves vivent dans la matière et dans les fentes. La présence de mites ne dit rien de la propreté du lieu ; elle signale une réserve fermée trop longtemps ou un apport récent.' },
    { q: 'Les blocs de cèdre protègent-ils un stock de laine ?', a: 'Pas de façon fiable : leur efficacité est rarement au rendez-vous selon l’université du Kentucky. Le bois parfume, il ne détruit pas des larves installées. La protection repose sur des fournitures propres, un bac étanche et un contrôle périodique. Le traitement vient en plus si un foyer existe.' },
    { q: 'La vapeur sèche peut-elle passer sur mes fournitures ?', a: 'Sur un meuble, un tapis ou un fauteuil, oui, après examen. Sur des pelotes, du feutre ou de la soie, la chaleur peut déformer la fibre. Pour ces matières, nous préférons le froid ou un nettoyage conforme à l’étiquette. Le technicien vous donne son avis lot par lot.' },
    { q: 'Utilisez-vous un insecticide dans une pièce où l’on coud et où l’on cuisine ?', a: 'Seulement dans les fentes, et si les autres moyens ne viennent pas à bout du foyer. Les tissus, les plans de travail et les denrées sont protégés ou sortis. Vous connaissez le délai avant de réutiliser la pièce, et vous pouvez nous demander une solution sans produit.' },
    { q: 'Combien de temps laisser un lot de laine en quarantaine ?', a: 'Le temps d’être sûr qu’il est sain, ce qui peut être long : le cycle de cette mite va d’**un mois à deux ans**. Le passage au froid raccourcit l’attente. Sans lui, gardez le sac transparent fermé et observez-le régulièrement, en cherchant de la soie ou des larves.' },
    { q: 'Faut-il craindre des allergies en manipulant une laine infestée ?', a: 'Des réactions allergiques sont possibles avec la mite des vêtements. Glissez l’ouvrage dans un sac sans le secouer et laissez le traitement au technicien. En cas de gêne respiratoire ou de réaction sur la peau, arrêtez et consultez un médecin. L’insecte lui-même ne pique pas.' },
    { q: 'Traitez-vous les mites chez les voisins de Malakoff ?', a: 'Oui, dans chaque commune limitrophe : [Vanves](/mites/vanves), [Montrouge](/mites/montrouge), [Châtillon](/mites/chatillon) et [Clamart](/mites/clamart), sans oublier le [14e](/mites/paris-14) et le [15e arrondissement](/mites/paris-15) de Paris. Retrouvez toute la zone couverte sur la page [nos traitements contre les mites](/services/mites).' },
    { q: 'Que montrer à l’exterminateur pour un devis à Malakoff ?', a: 'L’insecte ou le dégât de près, le meuble ou la boîte, puis la pièce. Précisez la matière et ce à quoi vous tenez le plus. Le devis est gratuit, sur WhatsApp ou au **07 68 07 72 19**, et nous vous indiquons comment protéger le reste du stock.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Malakoff', 'passé industriel, onze secteurs, vide-greniers, coulée verte, logement en 2018'),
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
      titre: 'Se débarrasser des mites à Malakoff (92240) : 7 conseils aux passionnés',
      points: [
        '**Sachez laquelle vous avez** : ingrédients touchés ou fibres touchées, l’espèce n’est pas la même.',
        '**Ouvrez les boîtes de projets** : pelotes, chutes, costumes, fonds de sachet.',
        '**Isolez par lot** : un sac fermé et une étiquette plutôt qu’un grand carton.',
        '**Faites traiter la pièce** : aspiration, vapeur sèche, froid, produit dans les fentes.',
        '**Connaissez le prix** : dès 120 € TTC, devis gratuit pour un atelier ([tarifs](/tarifs/mites)).',
        '**Ne pulvérisez rien** sur la laine, les vêtements ou la nourriture.',
        '**En cas d’urgence**, appelez : 7j/7, sans majoration, avec un an de garantie.',
      ],
    },
    barometre: 'Tailles de larves, températures et durées renvoient aux sources publiques énumérées en bas de page. Pour en savoir plus sur vos deux réserves : [la cuisine et ses mites alimentaires](/blog/mites-alimentaires-cuisine), [les lainages et leurs mites](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un insecte trouvé dans une boîte de couture n’est pas forcément une mite de la laine. Notre article sur [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aide à vérifier.',
    methodes: {
      titre: 'Traitement anti-mites à Malakoff : à chaque matière son outil',
      intro: 'Un bon artisan choisit son outil d’après la matière. Nous faisons de même pour l’élimination des mites, selon ce que vous voulez garder.',
      items: [
        { t: 'Bois, mélamine, carrelage : l’aspiration', x: 'Rainures, tasseaux, dessous de tiroir. L’embout fin décolle les cocons et enlève la poussière de fibre, sans quoi aucun autre moyen ne donne son plein effet.' },
        { t: 'Tapis et sièges : la vapeur sèche', x: 'Elle traverse la surface et atteint les larves logées dans l’épaisseur. Un tissu qui déteint ou une colle ancienne nous font choisir autre chose.' },
        { t: 'Laine, soie, plumes : le froid', x: 'Les pelotes et les costumes en sacs étanches, à température stable, pour deux semaines ou plus. C’est la méthode la plus respectueuse de la fibre.' },
        { t: 'Fissures et plinthes : l’insecticide', x: 'Une application étroite, réalisée par un professionnel certifié, là où l’embout ne passe pas. Les fournitures reviennent une fois le délai écoulé.' },
        { t: 'La pièce entière : le piège témoin', x: 'Suspendu ou posé, il attire des mâles d’une espèce donnée. Sa lecture dit si la population faiblit. Il ne protège pas la laine à lui seul.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte aux ateliers et logements de Malakoff',
      items: [
        { t: 'Le respect du stock', x: 'Vos réserves ont une valeur, parfois sentimentale. Nous les trions avec vous, pièce après pièce.' },
        { t: 'Une lecture des matières', x: 'Laine, coton, feutre, plume : reconnaître la fibre, c’est savoir où la larve peut être.' },
        { t: 'Un prix clair', x: 'Le coût du traitement est fixé avant le rendez-vous, et il est identique le soir et le dimanche.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’emploi des produits. Il n’oblige pas à en utiliser, et nous nous en passons quand c’est possible.' },
        { t: 'Une venue sans bruit', x: 'Un véhicule banalisé peut se garer devant votre impasse, si vous le souhaitez.' },
        { t: 'Un an de suivi', x: 'Vous rouvrez une boîte six mois plus tard et trouvez une larve ? La garantie est encore là.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Malakoff : protéger ses réserves des mites',
      faire: [
        'Séparer les **boîtes atteintes** des boîtes qui semblent saines.',
        'Étiqueter chaque sac : **contenu**, date, pièce d’origine.',
        'Suspendre les **projets en cours** et fermer l’ouvrage à part.',
        'Garder un **échantillon** du fil coupé ou de l’ingrédient voilé.',
        'Dresser la liste des **matières précieuses** à traiter en priorité.',
      ],
      eviter: [
        'Offrir des **pelotes douteuses** à une amie tricoteuse.',
        'Passer une **soie au four** ou une laine à l’eau bouillante.',
        'Recouvrir un **siège infesté** d’un tissu neuf.',
        'Vaporiser un **insecticide ménager** sur la corbeille à ouvrage.',
        'Ranger la **farine neuve** à côté des sachets non contrôlés.',
      ],
      note: 'Votre ouvrage est troué, mais vous ne trouvez que des peaux velues ? L’[anthrène](/blog/anthrenes-origine-traitement) aime les mêmes laines. Mettez une peau dans un sachet et montrez-la au technicien.',
    },
    tarifsIntro: 'À Malakoff, le prix du traitement tient compte de la pièce, du volume de fournitures et des matières à préserver. Un placard de cuisine et un atelier de quarante bacs n’ont pas le même devis. Il est établi gratuitement, à partir de vos photos.',
    garantie: {
      titre: 'Une larve dans une pelote après le traitement ? La garantie à Malakoff',
      paras: [
        'Un stock se redécouvre au fil des projets. Il est possible que vous rouvriez au printemps une boîte passée inaperçue à l’automne. Si elle contient des larves, refermez-la et appelez-nous. La **garantie d’un an** couvre cette situation : nous contrôlons la pièce et refaisons un traitement si besoin.',
        'Après un traitement, elle suppose de votre part deux habitudes : tenir à l’écart les nouveautés, le temps d’un examen, et remettre dans des bacs fermés tout ce qui a été assaini. Un papillon seul, juste après notre passage, provient en général d’un cocon ancien. Notez-le, et observez la suite avant de tout ressortir.',
      ],
    },
    pros: {
      titre: 'Artisans, commerces et scènes de Malakoff : quand les mites touchent l’outil de travail',
      intro: 'Pour un professionnel, la matière est un capital. Une ville née de ses petites usines le sait bien. Nous intervenons sur devis, à des horaires qui laissent travailler.',
      items: [
        { t: 'Couturiers, tapissiers, modistes', x: 'Contrôle des rouleaux, des garnitures et des pièces confiées par les clients. Le traitement porte sur le mobilier et le sol, les étoffes sont isolées ou passées au froid.' },
        { t: 'Théâtres et compagnies', x: 'Les réserves de costumes se visitent portant par portant. Nous proposons un ordre de passage qui préserve les répétitions, puis des pièges pour suivre l’année.' },
        { t: 'Pâtissiers et chocolatiers', x: 'Fruits secs, cacao, farines : les réserves sont inspectées et les fentes traitées sans toucher aux denrées. Le règlement (CE) n° 852/2004 demande de prévenir ces contaminations.' },
        { t: 'Friperies et dépôts-ventes', x: 'Chaque arrivage est une inconnue. Une zone de contrôle avant la mise en rayon et un traitement du local limitent la diffusion d’un vêtement à l’autre.' },
      ],
    },
    prevention: {
      titre: 'Ranger un atelier sans mites à Malakoff : cinq bonnes pratiques',
      items: [
        { t: 'Le bac transparent', x: 'À joint, avec la date du dernier contrôle. Vous voyez la soie ou la poussière sans rien déplier.' },
        { t: 'La règle du projet fini', x: 'Une fois l’ouvrage terminé, ses restes se trient avant de ranger les aiguilles.' },
        { t: 'Le sas des trouvailles', x: 'Tapis, manteau ou coussin chiné : emballé et examiné avant de rejoindre les vôtres.' },
        { t: 'La recette de placard', x: 'Une fois par mois, un gâteau avec les fonds de sachet. Les mites y perdent leur garde-manger.' },
        { t: 'Le costume lavé', x: 'Nettoyé dès la fin de la fête, puis mis en housse close. La sueur ne reste pas dans la laine.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Malakoff (92240) : sauver la matière d’abord',
      paras: [
        'Un costume attendu sur scène, un rouleau de lainage commandé par un client, une vitrine de chocolats : chaque jour compte quand les larves mangent. L’**urgence** commence par une mise à l’abri des pièces saines, que nous vous guidons à faire par téléphone.',
        'Le **07 68 07 72 19** répond tous les jours, et WhatsApp accepte vos photos à toute heure. Votre **exterminateur de mites** donne le prix du traitement, fixe le passage à Malakoff et arrive avec de quoi traiter la cuisine comme l’atelier.',
      ],
    },
    mairieNote: 'Des mites dans un logement ou un atelier privé ne sont pas du ressort de la **mairie** de Malakoff. Voyez avec votre **bailleur** ou votre **syndic**, selon l’origine du foyer. Le service d’hygiène peut être prévenu lorsqu’un local insalubre pose problème à l’ensemble d’un immeuble.',
  },
}

export default fiche
