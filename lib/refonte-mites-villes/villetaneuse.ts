// Mites à Villetaneuse (25/12/2026). Angle : la récolte. Parcelles potagères, passé maraîcher, étagère d’étudiant : ce que l’on récolte, achète et met de côté (graines, noix, légumes secs, laine de jardin) se garde ou se perd selon la manière de l’abriter des mites.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villetaneuse.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93079', 'Villetaneuse')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Haricots secs, noix, épis de maïs, bouquet d’été suspendu la tête en bas : une récolte se garde des mois, à condition que les mites ne passent pas les premières. À Villetaneuse, ancienne terre de maraîchers, nous protégeons ce que vous mettez de côté, dans la cuisine comme dans l’armoire.',
  societe: {
    titre: 'Mites à Villetaneuse (93430) : la société de désinsectisation qui sauve les réserves',
    paras: [
      'Au début du XXe siècle, Villetaneuse vivait surtout de ses cultures maraîchères et de ses carrières de plâtre. Il en reste des sentiers, des jardins clos, et des **parcelles potagères** le long du chemin des Joncherolles. Tout jardinier le sait : récolter n’est que la moitié du travail, l’autre moitié consiste à conserver. C’est précisément là que la **mite alimentaire** se présente, car une graine sèche, une noix ou une farine grossière lui conviennent mieux qu’un repas frais.',
      'La seconde mite ne s’intéresse pas au grenier à grains. Elle vise la **laine** : le vieux pull du jardin, la couverture de l’abri, l’écharpe d’amphi restée dans un sac. Ses larves consomment aussi la soie, les plumes, le feutre, le cuir et la fourrure. Cette **mite des vêtements** et la pyrale de la cuisine n’ont ni la même table ni la même cachette, et l’une ne remplace pas l’autre.',
      'Notre **société de désinsectisation** se rend à Villetaneuse depuis Saint-Maurice, week-ends et soirées compris, avec des techniciens **Certibiocide**. Le nom de la ville nous amuse un peu : on trouve « Villa Tineosa » dans un texte des environs de 1120, et la mite des vêtements s’appelle Tineola en latin savant. Simple hasard de sonorités, sans doute : les origines avancées sont plutôt le tan des tanneurs ou des étangs.',
    ],
  },
  chiffres: [
    { valeur: '12 530', texte: 'habitants à Villetaneuse, sur 2,30 km² : des familles, des étudiants, et des réserves de toutes tailles.', source: GEO },
    { valeur: '73,1 %', texte: 'des logements de la commune sont des appartements, 24,1 % des maisons : on ne met pas ses provisions de côté de la même manière.', source: wiki('Villetaneuse', 'habitat et logement') },
    { valeur: '−18 °C', texte: 'pendant quatre jours, pour un petit sac de graines : le meilleur moyen de garder une semence sans garder ses larves.', source: UKY_612 },
    { valeur: '1,3 cm', texte: 'environ, taille d’une larve de mite des vêtements en fin de croissance : un ver blanc crème au milieu des mailles.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'De la parcelle au campus : les réserves à surveiller contre les mites à Villetaneuse',
    intro: 'Dans une même commune, on passe du jardin potager à la résidence universitaire en franchissant une voie ferrée. Nous avons classé les lieux selon ce qu’ils peuvent abriter comme réserves, comestibles ou textiles.',
    zones: [
      {
        nom: 'Le chemin des Joncherolles et ses potagers',
        texte: 'Cabanes, grillages, figuiers : ici, la réserve commence dehors. Si vous gardez dans un abri des **graines à semer**, des pois secs ou un reste de mélange pour oiseaux, vérifiez-les avant de les rapporter en cuisine. Un sac de papier kraft posé sur une planche ne protège de rien. Les gants de laine, le plaid et le chapeau de feutre qui passent l’hiver dans la même cabane forment, eux, un second garde-manger, destiné à l’autre mite.',
        photo: photoVille('villetaneuse', 'chemin-des-joncherolles.jpg', 'Un large chemin de terre entre des potagers grillagés et leurs cabanes, aux Joncherolles', 'Le **chemin des Joncherolles** : semences et légumes secs gardés en cabane peuvent rapporter des mites alimentaires jusque dans la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Joncherolles_-_Villetaneuse_(FR93)_-_2022-08-15_-_1.jpg'),
      },
      {
        nom: 'Le campus et les logements d’étudiants',
        texte: 'Le campus de l’**Université Sorbonne Paris Nord** occupe une trentaine d’hectares depuis 1971. Dans une chambre ou une cuisine partagée, la réserve est petite mais elle change de propriétaire : un fond de riz laissé par le précédent occupant, une étagère commune où personne ne sait à qui appartient la semoule. Nous conseillons une règle toute simple, une boîte fermée et un nom dessus. Le reste, orphelin, part à la poubelle avant que des larves n’en héritent.',
        photo: photoVille('villetaneuse', 'campus.jpg', 'Un bâtiment vitré, une pelouse et des arbres sur le campus de Villetaneuse', 'Le **campus de Villetaneuse** : dans une cuisine partagée, le paquet sans propriétaire est celui que les mites trouvent en premier.', 'PierreBoudes', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parvis_central_du_campus_de_Villetaneuse_de_l%27universit%C3%A9_Paris_13.jpg'),
      },
      {
        nom: 'Le centre et l’hôtel de ville',
        texte: 'Le centre a été déplacé près de l’université, avec une place, des commerces et des immeubles aux façades cernées de couleurs. En appartement, la récolte vient du magasin : sacs de riz, farine, lentilles, biscuits. Moins il y a de place, plus les réserves grimpent au-dessus des placards, là où il fait chaud. Un sac posé à côté d’une gaine de chauffage offre à la mite alimentaire la température qu’elle attend pour donner des papillons, même en février.',
        photo: photoVille('villetaneuse', 'place-hotel-de-ville.jpg', 'Des façades aux fenêtres cerclées de rouge et de jaune autour de la place de l’hôtel de ville', 'La **place de l’hôtel de ville** : en appartement, une réserve posée en hauteur et au chaud convient aux mites toute l’année.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_H%C3%B4tel_Ville_-_Villetaneuse_(FR93)_-_2022-08-13_-_1.jpg'),
      },
      {
        nom: 'L’ancien bourg et la rue du Dépôt',
        texte: 'Le vieux bourg a été largement refait à partir de 1975, mais des maisons basses et des clôtures subsistent dans plusieurs rues. Une maison permet de stocker : garage, cellier, grenier, cave. On y garde plus, donc on y perd plus. Les noix de l’automne posées dans un cageot, les couvertures de famille dans une malle : voilà deux réserves qu’il faut ouvrir **ensemble**, parce que chacune peut nourrir une mite différente.',
        photo: photoVille('villetaneuse', 'rue-du-depot.jpg', 'Deux rangées de platanes et des maisons basses à volets bruns dans la rue du Dépôt', 'La **rue du Dépôt** : dans une maison avec garage et grenier, chaque réserve oubliée est un foyer de mites possible.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_D%C3%A9p%C3%B4t_-_Villetaneuse_(FR93)_-_2022-08-13_-_1.jpg'),
      },
      {
        nom: 'La Butte Pinson et ses lisières',
        texte: 'Au nord-est, la ville touche au vaste **parc de la Butte Pinson**. Vivre au bord des arbres veut dire vivre près des oiseaux. S’ils ont niché sous un toit ou dans un coffre de volet, le nid laissé vide contient des **plumes**, dont les larves de la mite des vêtements s’alimentent. Dans ce secteur, un lainage troué sans explication nous fait regarder les avant-toits. Nous ne touchons pas à un nid occupé : il attendra la fin de la saison.',
        photo: photoVille('villetaneuse', 'butte-pinson.jpg', 'Des arbres serrés dans un coin boisé du parc de la Butte Pinson', 'La **Butte Pinson** : en lisière, un nid abandonné sous une toiture peut nourrir des larves de mites des vêtements.', 'Claude Shoshany', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:VILLETANEUSE_Parc_d%C3%A9partemental.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Qui a goûté à votre réserve ? Reconnaître les mites à Villetaneuse',
    intro: 'Au jardin, on reconnaît le coupable à la feuille mangée. Dans la maison, on le reconnaît à l’aile et à la trace. Les images ci-dessous couvrent les deux espèces ; pour le reste, notre réponse par WhatsApp est gratuite.',
    items: [
      {
        nom: 'La mangeuse de graines',
        texte: 'Son nom courant, **pyrale des fruits secs**, dit une partie du menu. Le papillon, lui, se remarque à son aile partagée : une zone pâle, d’un gris doux, puis une zone couleur de **cuivre**. Il se pose sur un mur, près des provisions. Sa descendance, de **100 à 300 œufs**, se répartit dans ce qui est mal fermé.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : posée près d’un garde-manger, elle cherche où déposer ses œufs.' },
      },
      {
        nom: 'La même, au milieu d’une récolte perdue',
        texte: 'Un adulte mort dans un bocal de haricots n’est pas entré par hasard : il est né dedans, ou tout près. Videz le contenu sur un plateau. Des **filaments**, des graines agglutinées, une chenille pâle aux reflets rosés confirment la perte. La réserve atteinte se jette, le bocal se lave, et l’on contrôle ses voisins de tablette.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** dans une réserve : les graines autour d’elle sont à examiner une par une.' },
      },
      {
        nom: 'La mangeuse de laine',
        texte: 'Sept à dix millimètres, une robe **blonde et satinée**, aucune envie d’être vue. La **mite des vêtements** court plus qu’elle ne vole quand on la surprend. L’adulte jeûne jusqu’à sa mort ; ce sont ses larves, issues de **40 à 50 œufs**, qui vident les mailles. Une pelote ou un gilet jamais portés les hébergent très bien.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : blonde, minuscule, elle préfère la laine que l’on ne porte plus.' },
      },
      {
        nom: 'La récolte de l’armoire, une fois mangée',
        texte: 'Fil coupé, trou irrégulier, duvet rasé par plaques. Sur l’envers, de minces **fourreaux** et des grains qui ont pris le bleu, le rouge ou le brun du vêtement. Les coutures et les cols, marqués par la peau, partent les premiers. L’anthrène fait des trous comparables sans filer de soie, d’où l’utilité d’une photo avant de décider du traitement.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage entamé** par des larves : les grains teintés sont leurs crottes, à la couleur de la fibre.' },
      },
    ],
  },
  local: {
    titre: 'Comment une réserve se perd : quatre erreurs de conservation qui profitent aux mites',
    paras: [
      '**Garder trop longtemps.** Une denrée sèche se croit éternelle. En réalité, plus un sac patiente, plus il a de chances d’être visité, puis de servir de point de départ. L’université du Kentucky le résume ainsi : plus on voit d’insectes, plus on a affaire à une infestation ancienne. Mieux vaut trois petites réserves renouvelées qu’un grand sac dont on ne voit jamais le fond.',
      '**Mélanger l’ancien et le neuf.** Verser les lentilles du mois sur celles de l’an passé, dans le même pot, c’est offrir à une larve éventuelle une table remise à neuf. La même erreur existe à l’armoire, lorsqu’on pose un pull propre sur une pile déjà rongée. On vide, on contrôle, on nettoie le contenant, puis seulement on remplit.',
      '**Se fier à la vue du dessus.** La surface d’un sac peut paraître intacte alors que les fils se trouvent au milieu. Pour un tapis, c’est l’inverse : le dessus est beau, le dessous est mangé. Une réserve se juge en profondeur, à la lampe, en la retournant.',
      '**Attendre la mauvaise saison.** Au jardin, on compte sur le gel ; dans un placard, il ne vient jamais. À partir d’environ **20 °C** dans la pièce, la pyrale donne des papillons en toute saison, et les larves de la mite des vêtements sont au mieux vers **28 °C**. L’hiver ne fait pas le travail à votre place dans un logement chauffé.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Villetaneuse : trier, soigner, remettre en réserve',
    etapes: [
      { t: 'Un diagnostic à partir de vos images', x: 'Photographiez la réserve atteinte et l’insecte. Nous identifions l’espèce et vous annonçons un prix : à partir de **120 € TTC pour la pièce concernée**. Si le garage, le grenier ou tout l’appartement sont touchés, un devis gratuit prend le relais ([barème et explications](/tarifs/mites)).' },
      { t: 'Le tri des réserves, avec vous', x: 'Trois tas : ce qui est sain, ce qui se sauve, ce qui se jette. Le technicien justifie chaque décision, car un sac de riz intact n’a pas à finir à la benne. Il en profite pour remonter vers le foyer, qui n’est pas toujours dans la pièce où volent les papillons.' },
      { t: 'Le soin du contenant', x: 'Une étagère vide se traite bien mieux qu’une étagère pleine. Les fentes sont **aspirées**, les surfaces solides passées à la **vapeur sèche**. Les étoffes fragiles partent au **froid**. Un **insecticide**, déposé dans les interstices seulement, complète le travail si les larves se sont dispersées ; jamais sur la nourriture, le linge ou le lit.' },
      { t: 'La remise en réserve', x: 'On range ce qui est sain dans du verre ou du plastique épais, on ferme les housses, on installe un piège témoin pour les mâles. Notre **garantie d’un an** commence, avec un nouveau passage si besoin, et l’attestation est disponible sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Villetaneuse (93430) : cinq réserves en péril, situations types',
    cas: [
      { t: 'Les haricots du potager', x: 'Récoltés, séchés, versés dans un pot sans joint. Imaginons qu’en les ouvrant l’hiver suivant, leur propriétaire découvre des toiles. La récolte est à jeter, mais l’histoire peut s’arrêter là si les autres bocaux sont sains : contrôle du placard, aspiration des angles, et un vrai couvercle pour l’année d’après.' },
      { t: 'La cuisine partagée entre quatre étudiants', x: 'Une étagère commune, huit paquets de pâtes entamés. Situation type : personne ne jette rien, chacun pensant que c’est à l’autre. Nous viderions tout le même jour, avant de traiter le meuble. Chacun repart ensuite avec sa boîte, et la source commune disparaît.' },
      { t: 'La valise restée sous le lit depuis la rentrée', x: 'Elle contient un manteau, deux pulls et une paire de gants. À la première vague de froid, le manteau est troué. Dans ce scénario, la valise est à la fois l’abri et le repas : elle part au nettoyage avec son contenu, tandis que le sommier et la moquette reçoivent notre visite.' },
      { t: 'La réserve de la fête', x: 'Amandes, dattes, semoule et miel achetés en grande quantité pour recevoir. Quelques semaines plus tard, le surplus attire des papillons. Un foyer récent se traite vite : on isole les paquets ouverts, on garde les conserves et les pots scellés, puis on assainit le dessus du placard où ils attendaient.' },
      { t: 'La malle de couvertures du grenier', x: 'Une maison, une malle, des couvertures de laine superposées. Seule celle du dessus est regardée chaque année. Les larves occupent celles du dessous. Le traitement porterait sur la malle, le plancher autour d’elle, et un éventuel nid d’oiseau, avant tout retour dans les chambres.' },
    ],
  },
  quiPaie: {
    titre: 'Payer un traitement anti-mites à Villetaneuse, quand on loue sa chambre ou sa maison',
    paras: [
      'La commune compte peu de propriétaires occupants : **21,2 %** des ménages, d’après l’Insee. La question du bailleur se pose donc presque partout. Retenez d’abord la règle la plus simple : des mites apportées par vos courses, vos récoltes ou vos vêtements relèvent de votre budget.',
      'Un logement, meublé ou non, doit cependant être remis en bon état et sans parasites. La loi du **6 juillet 1989** l’écrit à son article 6. Si le placard d’une chambre étudiante contient des cocons au moment où vous recevez la clé, signalez-le par écrit le premier jour, clichés à l’appui, avant même de poser vos affaires.',
      'Dans une cité ou une copropriété, la cave commune et les locaux techniques reviennent au **gestionnaire**, qui peut répercuter la désinsectisation dans les charges. En colocation, mettez-vous d’accord avant l’intervention : une seule facture, une seule attestation, un partage convenu. Nous détaillons ces cas dans [logement loué ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)',
    ],
  },
  faq: [
    { q: 'Mes graines du potager ont des fils : puis-je encore les semer ?', a: 'Un petit lot peu atteint peut passer **quatre jours à −18 °C**, ce qui tue œufs et larves. Triez ensuite les graines creuses. Si le sac est tissé de part en part, jetez-le : il a déjà servi de réserve à plusieurs insectes.' },
    { q: 'Quel est le coût d’une intervention contre les mites à Villetaneuse ?', a: 'Pour une seule pièce, notre tarif commence à **120 € TTC**. Une colocation, une maison avec dépendances ou un local de travail reçoit un devis, gratuit lui aussi. Les critères sont exposés sur la page [prix du traitement mites](/tarifs/mites).' },
    { q: 'J’ai une chambre près du campus et presque pas de meubles : où se cachent les larves ?', a: 'Dans ce qui reste. Une boîte de céréales sur le bureau, le tapis, la valise, le trou d’une cheville dans le mur, la jonction du plafond. Une petite pièce a un avantage : on peut la contrôler entièrement en une seule visite.' },
    { q: 'Comment stocker les récoltes des Joncherolles sans attirer les mites ?', a: 'Séchez complètement, triez, puis fermez dans du verre avec un joint. Évitez le papier, la toile et les cageots pour ce qui doit durer. Gardez les réserves dans la maison plutôt que dans l’abri, à un endroit que vous ouvrez régulièrement.' },
    { q: 'Le tapis de prière ou de salon peut-il être mangé par des larves ?', a: 'S’il est en laine ou en soie, oui, surtout le long du mur et sous les meubles. Un tapis synthétique ne les nourrit pas. Retournez les bords à la lumière et cherchez des plaques de soie avant de décider quoi que ce soit.' },
    { q: 'Les maisons proches de la Butte Pinson ont-elles un problème particulier ?', a: 'La proximité du bois favorise les nids, et un nid déserté apporte des plumes à la mite des vêtements. Ce n’est qu’une hypothèse à vérifier, pas une fatalité. Nous contrôlons l’avant-toit et les combles lorsque les textiles sont atteints.' },
    { q: 'Le train et le tramway peuvent-ils apporter des mites chez moi ?', a: 'Rien n’indique que les transports soient en cause. Une mite arrive plutôt dans un achat alimentaire, un textile d’occasion ou un meuble. Cherchez du côté de ce qui est entré récemment dans le logement.' },
    { q: 'En colocation, comment faire quand un seul refuse de vider son étagère ?', a: 'Expliquez-lui qu’un paquet oublié annule le travail des autres. Le technicien peut le confirmer sur place et montrer les traces. À défaut, isolez au moins ses denrées dans un grand contenant fermé jusqu’au traitement.' },
    { q: 'Que deviennent les noix ramassées à l’automne ?', a: 'Les noix comptent parmi les aliments de la pyrale. Regardez les coquilles percées ou fendues, retirez-les, puis conservez le reste au sec dans un récipient clos. Une réserve en filet, suspendue au garage, est exposée.' },
    { q: 'Pourquoi des vers blancs se promènent-ils au-dessus de mes placards ?', a: 'Ils ont fini de manger et cherchent un coin tranquille pour tisser leur cocon. C’est la larve de la mite alimentaire, **12 à 14 mm**. Ne vous arrêtez pas au plafond : la réserve d’où elle vient se trouve plus bas.' },
    { q: 'Une bombe insecticide sauvera-t-elle ma réserve ?', a: 'Elle risque surtout de la rendre immangeable. Le nuage n’entre pas dans les paquets et laisse un produit là où vous rangez à manger. Retirer l’aliment atteint, puis faire traiter les fentes, reste le seul ordre logique.' },
    { q: 'Le poivre, le laurier ou le cèdre protègent-ils les provisions et la laine ?', a: 'Pour le cèdre, l’université du Kentucky parle d’une efficacité rare. Nous n’avons pas de source sérieuse en faveur du laurier. Les épices figurent même au menu de la pyrale. Fiez-vous à un couvercle qui ferme.' },
    { q: 'Quels textiles une larve de mite laisse-t-elle tranquilles ?', a: 'Le coton, le lin et les fibres synthétiques propres ne la nourrissent pas. Elle a besoin de matière animale : laine, soie, plume, fourrure, feutre, cuir. Elle ne pique pas : devant des piqûres, voyez plutôt [punaises de lit à Villetaneuse](/punaises-de-lit/villetaneuse).' },
    { q: 'Traitement par le froid : comment préparer un pull ?', a: 'Pliez-le sans le tasser, chassez l’air, fermez un sac bien étanche. Comptez **deux semaines au moins entre −18 et −20 °C**. À la fin, laissez-le revenir doucement à la température de la pièce, sac fermé.' },
    { q: 'Est-ce que mon chat risque quelque chose avec les mites ou avec le traitement ?', a: 'Les mites ne piquent ni les gens ni les animaux. Retirez sa gamelle et ses croquettes de la pièce avant le traitement. Si un produit est utilisé dans une fente, le technicien vous dira quand le chat pourra revenir.' },
    { q: 'J’ai déjà mangé des céréales infestées, que dois-je faire ?', a: 'Cessez d’en consommer et jetez le paquet. La mite alimentaire n’est pas connue pour transmettre une maladie. Si vous ressentez un trouble ou si vous êtes allergique, appelez un médecin ou un pharmacien.' },
    { q: 'Un piège rempli de papillons, est-ce bon signe ?', a: 'C’est surtout un signe utile : il y a encore des mâles, donc une réserve atteinte quelque part. Le piège ne prend ni les femelles ni les larves. Quand les prises baissent après notre traitement, alors oui, la nouvelle est bonne.' },
    { q: 'Un même technicien peut-il vérifier la cuisine et l’armoire ?', a: 'Oui, dans la même visite. Précisez-le à la réservation pour qu’il prévoie le matériel des deux chantiers et que le devis en tienne compte. Notre guide pour [différencier les deux espèces](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aide à préparer cette description.' },
    { q: 'Allez-vous aussi dans les communes autour de Villetaneuse ?', a: 'Oui. À nos pages [Épinay-sur-Seine](/mites/epinay-sur-seine), [Saint-Denis](/mites/saint-denis) et [Montmagny](/mites/montmagny), dans le Val-d’Oise, s’ajoute la présentation générale du [traitement des mites](/services/mites) en Île-de-France.' },
    { q: 'Que vous dire au téléphone pour gagner du temps ?', a: 'Dites-nous ce que vous stockez, où, et depuis quand. Une phrase comme « un sac de semoule au-dessus du four, ouvert depuis l’été » nous en apprend plus qu’un long historique. Le numéro : **07 68 07 72 19**, également sur WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Villetaneuse', 'maraîchage, Butte Pinson, campus, centre, formes anciennes du nom, logement'),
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
      titre: 'Se débarrasser des mites à Villetaneuse : sept règles pour garder ses réserves',
      points: [
        '**Sécher, trier, fermer** : une récolte sans couvercle est une invitation.',
        '**Une réserve, un âge** : ne jamais verser le neuf sur l’ancien.',
        '**Deux mites, deux garde-manger** : les denrées d’un côté, la laine et la plume de l’autre.',
        '**Le foyer d’abord** : sans lui, aucun traitement ne tient.',
        '**Pas de produit** sur ce qui se mange, se porte ou se met au lit.',
        '**Prix de départ** : 120 € TTC la pièce, [devis offert](/tarifs/mites) pour le reste.',
        '**Urgence** traitée chaque jour de la semaine, au même tarif, avec un an de garantie.',
      ],
    },
    barometre: 'Les valeurs citées proviennent de sources consultables, énumérées à la fin. Pour aller plus loin sur chaque réserve : [la cuisine et ses mites](/blog/mites-alimentaires-cuisine), puis [la garde-robe et les siennes](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Tout ce qui se promène dans une réserve n’est pas une mite. Avant de jeter, comparez avec notre [planche d’identification](/identifier-nuisible) ou envoyez une photo.',
    methodes: {
      titre: 'Élimination des mites : cinq façons de traiter une réserve sans la condamner',
      intro: 'Nous avons un principe : sauver ce qui peut l’être. Chaque technique ci-dessous répond à un type de support, de la graine à la fourrure.',
      items: [
        { t: 'Vider et aspirer', x: 'Le meuble se vide complètement, y compris le tiroir du bas. Un suceur étroit enlève les cocons, les toiles et les miettes tombées derrière les tasseaux.' },
        { t: 'Passer à la vapeur sèche', x: 'Tablettes, plinthes, dessous de tapis robustes : la chaleur agit sans laisser de résidu, un atout pour un meuble destiné à la nourriture. Elle ne dure pas, d’où l’importance du tri préalable.' },
        { t: 'Mettre au froid', x: 'Les semences en petit volume et les étoffes délicates s’y prêtent, mais avec des durées différentes : quatre jours pour les premières, deux semaines au moins pour les secondes.' },
        { t: 'Traiter une fente à l’insecticide', x: 'Le technicien certifié ne l’emploie que si l’infestation est installée hors des réserves, sous une plinthe ou au dos d’un meuble fixé. La pièce est rouverte après le délai qu’il indique.' },
        { t: 'Surveiller par phéromones', x: 'Un petit piège placé à l’écart montre si des mâles circulent encore. Il ne remplace aucune des quatre autres étapes.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi des Villetaneusiens nous appellent plutôt que de tout jeter',
      items: [
        { t: 'Parce qu’on ne jette pas à l’aveugle', x: 'Le tri fait avec un professionnel épargne les denrées et les lainages sains.' },
        { t: 'Parce que le prix est clair', x: 'Montant annoncé au vu des photos, valable le soir et le week-end sans supplément.' },
        { t: 'Parce que les petits budgets comptent', x: 'Une chambre reste une seule pièce : nous ne facturons pas un appartement entier pour un placard.' },
        { t: 'Parce que le produit n’est pas automatique', x: 'Un foyer bien délimité peut se régler au tri, à l’aspirateur, à la vapeur et au froid. Nous le disons quand c’est le cas.' },
        { t: 'Parce que le voisinage n’a pas à savoir', x: 'Le véhicule peut être anonyme, il suffit de le demander en réservant.' },
        { t: 'Parce que nous revenons si besoin', x: 'La garantie d’un an couvre une reprise de l’infestation, et l’attestation rassure un bailleur.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Villetaneuse : les bons et les mauvais réflexes',
      faire: [
        'Ouvrir et regarder **chaque réserve**, y compris celle du garage.',
        'Fermer hermétiquement tout ce qui est **suspect**, puis l’éloigner.',
        'Prendre en photo **l’étiquette** d’un lainage à soigner.',
        'Prévenir les **colocataires** et fixer un jour pour vider l’étagère.',
        'Rassembler les **bocaux à joint** qui serviront après le traitement.',
      ],
      eviter: [
        'Remettre une récolte triée dans son **ancien sac**.',
        'Traiter les denrées ou les **semences** avec un produit.',
        'Donner à un ami un tapis ou un vêtement **douteux**.',
        'Stocker les paquets neufs à côté des **anciens**.',
        'Vider le contenu infesté dans une **corbeille ouverte**.',
      ],
      note: 'Une larve velue au milieu des pelotes, et pas le moindre fil de soie : ce n’est plus une mite. L’article sur [l’anthrène](/blog/anthrenes-origine-traitement) vous dira où la chercher.',
    },
    tarifsIntro: 'Une étagère de studio, un cellier de maison ou la réserve d’une cantine : à Villetaneuse, l’écart de travail est grand, et le prix le reflète. Décrivez-nous ce que vous stockez, nous vous répondons par un montant.',
    garantie: {
      titre: 'Un an de garantie à Villetaneuse, le temps d’une nouvelle récolte',
      paras: [
        'Dans les semaines qui suivent le traitement, des adultes tardifs peuvent encore apparaître. Ils sortent de cocons déjà formés et ne trouvent plus rien où pondre si vos réserves sont closes. Notez-les sans vous alarmer.',
        'Une larve dans un bocal neuf ou un lainage fraîchement troué changent la donne. Dans l’**année** qui suit, nous reprenons alors l’inspection et, si besoin, le traitement. De votre côté, gardez les provisions sous couvercle et lavez la laine avant de la mettre de côté.',
      ],
    },
    pros: {
      titre: 'Professionnels et collectivités de Villetaneuse : des stocks à protéger des mites',
      intro: 'La ville accueille une université, des écoles et une zone d’activité née sur l’ancien domaine du château. Dès qu’un stock dort, une mite peut s’y intéresser. Devis après description des locaux.',
      items: [
        { t: 'Restauration collective', x: 'Farines, semoules, légumes secs en gros conditionnement : nous contrôlons les sacs, les palettes et les angles, dans le respect du règlement (CE) n° 852/2004 sur l’hygiène des denrées.' },
        { t: 'Résidences étudiantes', x: 'Entre deux occupants, une chambre vide se vérifie et se traite sans gêner personne. Un passage pendant les vacances évite une rentrée agitée.' },
        { t: 'Associations et jardins partagés', x: 'Une grainothèque ou un local commun rassemble les apports de chacun. Nous aidons à trier et à conserver au sec, dans des contenants fermés.' },
        { t: 'Entrepôts et ateliers', x: 'Textiles, feutres, emballages alimentaires : inspection du stock, traitement des fentes, pose de pièges de surveillance.' },
      ],
    },
    prevention: {
      titre: 'Cinq habitudes de jardinier contre les mites à Villetaneuse',
      items: [
        { t: 'Récolter moins, renouveler plus', x: 'Une réserve que l’on termine ne devient jamais un foyer. Achetez et stockez à la mesure de vos repas.' },
        { t: 'Étiqueter comme des semis', x: 'Nom, date, provenance : en cas d’infestation, on sait quel lot est en cause et quels bocaux contrôler.' },
        { t: 'Mettre la laine en dormance', x: 'Propre, sèche, dans une enveloppe close : voilà comment un pull passe l’été sans être entamé.' },
        { t: 'Désherber les fonds de placard', x: 'Le sachet de l’an dernier, le fond de croquettes, le bouquet terni. On les retire avant qu’ils ne servent.' },
        { t: 'Aérer la garde-robe', x: 'Un vêtement que l’on sort, que l’on aère et que l’on porte intéresse moins les larves qu’un vêtement immobile.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Villetaneuse : sauver ce qui peut l’être',
      paras: [
        'Quand un stock alimentaire est menacé, qu’un trousseau de laine part en lambeaux ou que les larves tombent sur la table d’un enfant, chaque jour de plus agrandit la perte. Nous traitons ces demandes en **urgence**, dimanches et jours fériés inclus, sans changer le prix.',
        'Au **07 68 07 72 19**, un **exterminateur** vous fait décrire la réserve touchée, vous indique ce qu’il faut enfermer en priorité et organise sa venue à Villetaneuse.',
      ],
    },
    mairieNote: 'La **mairie de Villetaneuse** n’assure pas de traitement contre les mites chez les particuliers. Selon votre logement, tournez-vous vers le **bailleur**, la **résidence** ou le **syndic**. Un signalement à la ville se comprend en revanche pour un logement dégradé ou un local à l’abandon.',
  },
}

export default fiche
