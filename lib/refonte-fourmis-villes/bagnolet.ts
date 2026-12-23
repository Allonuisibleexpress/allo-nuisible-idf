// Fourmis à Bagnolet (93170) : page refondue le 23/12/2026, écrite pour la ville. Angle : de quel côté du mur vit la colonie
// (pavillons et grands ensembles mêlés dans chacun des sept quartiers).
// Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/bagnolet.txt).
// Aucune mention de Tapinoma. Pas de lien vers la page département (absente).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('93006', 'Bagnolet')
const INSEE = { label: 'Insee, dossier complet, Bagnolet (93006) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93006' }
const WIKI_BGN = wiki('Bagnolet', 'relief et « fossé », gypse et anciennes carrières, climat, sept quartiers, autoroute A3, origine du nom')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un pavillon, une tour, une autoroute, d’anciens clos à pêches : à Bagnolet, tout se touche sur 2,57 km². Les fourmis de votre évier peuvent donc vivre sous votre terrasse, dans la cour d’à côté ou derrière une gaine commune. Notre premier travail est de savoir de quel côté du mur loge la colonie. Le second est de faire parvenir l’appât jusqu’à sa reine.',
  societe: {
    titre: 'Société de désinsectisation à Bagnolet (93170) : la maison et la tour partagent les mêmes fourmis',
    paras: [
      'Prenez la liste des sept quartiers de Bagnolet sur Wikipédia. Au centre, des pavillons côtoient de grands immeubles locatifs. Au plateau et au centre-sud, les grands ensembles voisinent avec un secteur pavillonnaire. La **Dhuys** et les **Coutures** sont pavillonnaires, les **Malassis** et **La Noue** plutôt collectifs. Avec **43 086 habitants** et près de **16 800 habitants au km²**, la ville laisse peu de vide entre une clôture et la suivante.',
      'Pour une **société de désinsectisation**, cette proximité change la première question à poser. Avant de parler produit, il faut savoir à qui appartient l’endroit où vit la colonie. Sous vos dalles, vous décidez seul. Sous la cour du voisin, il faut lui en parler. Dans une gaine d’immeuble, l’accord du syndic ou du bailleur devient nécessaire. Le traitement est différent dans chaque cas, et la facture n’arrive pas chez la même personne.',
      'Notre équipe part de **Saint-Maurice**, tous les jours, y compris le soir et le week-end. Nous traitons aussi d’autres nuisibles dans la commune : voyez nos pages [punaises de lit à Bagnolet](/punaises-de-lit/bagnolet), [dératisation à Bagnolet](/deratisation/bagnolet), [nid de guêpes à Bagnolet](/destruction-nid-guepes/bagnolet) et [nid de frelons à Bagnolet](/destruction-nid-frelon/bagnolet).',
    ],
  },
  chiffres: [
    { valeur: '89,5 %', texte: 'des logements de Bagnolet sont des appartements en 2023, soit 17 422 sur 19 466. En immeuble, la question « et chez le voisin ? » se pose dès la première fourmi.', source: INSEE },
    { valeur: '1 750', texte: 'maisons recensées la même année, 9 % du total. L’Insee ne dit rien de leurs jardins, mais une maison repose sur le sol, et c’est du sol que viennent les fourmis noires.', source: INSEE },
    { valeur: '20 ans', texte: 'environ : la durée de vie d’une reine de fourmi noire des jardins. Une colonie dont la reine pond encore peut donc revenir au même seuil bien après un coup de bombe.', source: WIKI_LASIUS },
    { valeur: '1,5 à 2,5 mm', texte: 'pour une ouvrière de fourmi pharaon, jaune pâle. Elle vit toute l’année dans les immeubles chauffés, et l’on peut la croiser longtemps avant de la reconnaître.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Bagnolet : cinq lieux où deux terrains se rencontrent',
    intro: 'Une église devant des immeubles, un parc au-dessus d’une autoroute, un escalier mangé par l’herbe : Bagnolet se comprend par ses points de contact. Ce sont aussi les endroits où nous cherchons les fourmis, car elles passent là où deux matériaux se rejoignent mal.',
    zones: [
      {
        nom: 'Le centre, au creux du « fossé »',
        texte: 'Le centre-ville s’est installé au fond de la vallée, autour de **Saint-Leu-Saint-Gilles**. Des pavillons y voisinent avec de grands immeubles locatifs. Quand une maison basse s’appuie contre un bâtiment plus haut, le raccord entre les deux façades est un bon endroit à inspecter : enduit fendu, solin décollé, descente d’eau qui déborde. Nous regardons si la file longe ce raccord avant d’entrer, et surtout dans quel sens les ouvrières rentrent chargées.',
        photo: photoVille('bagnolet', 'saint-leu-saint-gilles-clocher.jpg', 'Le clocher à toit pointu et le flanc de l’église Saint-Leu-Saint-Gilles devant des immeubles', 'Le clocher de **Saint-Leu-Saint-Gilles** devant des immeubles : au centre de Bagnolet, le bas et le haut vivent côte à côte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Sts_Leu_Gilles_Bagnolet_6.jpg'),
      },
      {
        nom: 'Au-dessus de l’A3, un parc posé sur du béton',
        texte: 'L’**A3** naît à la porte de Bagnolet et coupe la commune en deux parts inégales. Une portion couverte porte un parc, avec un dallage en éventail et des arbustes serrés. Les petites fourmis brunes aiment ce genre de sol : elles y creusent le sable des joints, à l’abri de la pierre. Rien à traiter à cet endroit. Dans une résidence dont l’allée ressemble à celle-ci, nous vérifions seulement si une piste quitte les pavés pour gagner un hall ou une loge.',
        photo: photoVille('bagnolet', 'parc-couverture-a3.jpg', 'Dallage de pavés en éventail devant des arbustes touffus, des lampadaires et des cubes d’acier, parc de la couverture de l’autoroute A3 à Bagnolet', 'Les pavés en éventail du **parc de la couverture de l’A3** : chaque joint sableux peut abriter une fourmi des gazons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Couverture_Autoroute_A3_-_Bagnolet_(FR93)_-_2021-04-30_-_2.jpg'),
      },
      {
        nom: 'Le sentier des Guillands et ses marches',
        texte: 'Des pavés, des touffes d’herbe dans les contremarches, un mur de meulière sur le côté : ce sentier résume le problème des maisons en pente. Une marche extérieure offre à une colonie un sol drainé, un toit de pierre et une sortie vers le soleil. Si votre perron ressemble à cet escalier, soulevez le paillasson et observez le pied de la dernière marche. La file qui entre dans le couloir part parfois de là, juste devant la porte.',
        photo: photoVille('bagnolet', 'sentier-des-guillands.jpg', 'Escalier de pavés envahi d’herbe entre deux rampes métalliques, longeant un mur de meulière et une maison de brique, sentier des Guillands à Bagnolet', 'Le **sentier des Guillands** : marches, herbe et meulière. Un perron privé se contrôle de la même façon, marche après marche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Guillands_-_Bagnolet_(FR93)_-_2021-05-01_-_1.jpg'),
      },
      {
        nom: 'Autour de Notre-Dame-de-Pontmain, l’entre-deux-guerres',
        texte: 'L’église de brique date de 1927 à 1931. À Bagnolet, **1 632 résidences principales** ont été achevées entre 1919 et 1945, d’après l’Insee. Un bâti de cet âge a connu plusieurs cuisines, plusieurs réseaux d’eau et bien des percements. Les anciens trous de tuyaux, masqués par un meuble ou une plinthe, deviennent des couloirs. Nous déplaçons donc volets de visite et plinthes amovibles avant de conclure que la file « sort du mur ».',
        photo: photoVille('bagnolet', 'notre-dame-de-pontmain.jpg', 'La façade de brique décorée et le portail en arc de Notre-Dame-de-Pontmain, à Bagnolet', '**Notre-Dame-de-Pontmain**, brique des années 1927 à 1931 : dans un logement de cette époque, cherchez les anciens percements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre-Dame_Pontmain_Bagnolet_1.jpg'),
      },
      {
        nom: 'Les impasses, où tout est mitoyen',
        texte: 'Dans l’impasse du Ruisseau, un haut mur de moellons fait face à une façade claire, à quelques pas seulement. Une ruelle aussi étroite illustre bien le cas du mur partagé : la colonie peut occuper un vide entre deux propriétés, sans qu’aucun des deux voisins ne l’ait attirée. Dans cette situation, l’appât a un avantage sur tout le reste. On le pose chez vous, et ce sont les ouvrières qui le portent de l’autre côté.',
        photo: photoVille('bagnolet', 'impasse-du-ruisseau.jpg', 'Ruelle étroite entre un haut mur de moellons noircis et une façade beige percée de pavés de verre, impasse du Ruisseau à Bagnolet', 'L’**impasse du Ruisseau** : quand deux murs se font face d’aussi près, une fourmi change de propriétaire en quelques secondes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Impasse_Ruisseau_-_Bagnolet_(FR93)_-_2021-04-30_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis de Bagnolet : l’espèce vous dit déjà où chercher le nid',
    intro: 'Chaque espèce a son adresse préférée. La reconnaître revient à éliminer la moitié des hypothèses : dehors ou dedans, dans la terre ou dans le bois, chez vous ou dans tout l’immeuble. Voici les quatre que nous gardons en tête, avec le terrain qui va avec.',
    items: [
      {
        nom: 'La fourmi noire des jardins, côté terre',
        texte: 'Ouvrière brun-noir de **3 à 5 mm**, elle vit en colonie de **5 000 à 15 000** individus selon la saison. Son nid se trouve dans le sol ou contre lui : terrasse, bordure, pied de mur, marche. Dans un pavillon de la Dhuys ou des Coutures, c’est notre première hypothèse. La file peut traverser une limite de propriété sans que personne ne s’en aperçoive, et reparaître chaque année au même angle de cuisine.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : elle ne lit pas le cadastre, et son nid peut se trouver chez votre voisin bagnoletais.' },
      },
      {
        nom: 'La fourmi pharaon, côté gaines',
        texte: 'Minuscule et jaune pâle, elle ne dépend ni du jardin ni de la saison. Elle vit dans les **bâtiments chauffés**, immeubles et résidences notamment. Si votre appartement est au huitième étage et que vous la voyez en février autour de l’évier, ne cherchez pas une fourmilière sur la pelouse. Parlez-en au voisin du dessus et à celui du dessous : leur réponse vaut un début de diagnostic.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble bagnoletais, sa présence se vérifie palier par palier.' },
      },
      {
        nom: 'La fourmi charpentière, côté bois mouillé',
        texte: 'De **7 à 15 mm** pour l’ouvrière, environ **19 mm** pour la reine : elle se remarque. Elle creuse le bois **humide ou abîmé**, et la sciure qui tombe au pied d’une boiserie la dénonce. On pense aux appuis de fenêtre, aux planchers sous une douche qui fuit, aux auvents. Ses individus ailés s’envolent surtout en mai et juin, parfois jusqu’en août. Trouver la fuite fait partie de la solution.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **charpentière** : une grosse fourmi dans une maison de Bagnolet, c’est une invitation à chercher l’eau.' },
      },
      {
        nom: 'La fourmi des gazons, côté pavés',
        texte: '**Tetramorium** est une petite fourmi brun foncé, chez elle dans les pelouses, sous les dalles et entre les pavés. Dans une cour commune, sa présence ne justifie aucun traitement général. Nous intervenons quand elle passe une porte, et seulement à cet endroit. Le reste de la cour peut lui être laissé sans regret.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sa place est entre les pavés de la cour, pas sur le carrelage de l’entrée.' },
      },
    ],
  },
  local: {
    titre: 'Un creux, des collines et du gypse : ce que le terrain de Bagnolet change pour les fourmis',
    paras: [
      'Bagnolet occupe une **dépression orientée nord-sud**, entre les collines de Romainville à l’est et celles de Ménilmontant et de Belleville à l’ouest. L’altitude tourne autour de 80 m et atteint **119 m** sur le plateau oriental. Une maison à flanc de coteau peut donc avoir une façade de plain-pied et une autre à moitié enterrée. Côté enterré, la terre touche le mur ; c’est là que nous commençons, avant même de regarder la cuisine.',
      'Le sous-sol a été exploité pour son **gypse**, et des galeries de carrières ont miné le flanc est du « fossé », rappelle Wikipédia. Marnes et argiles vertes complètent le tableau. Aucune fourmi ne s’installe à cause d’une carrière, soyons clairs. Mais un sol qui travaille peut ouvrir un joint de terrasse ou décoller un seuil, et l’ouvrière profite de l’ouverture. Une fissure qui progresse doit être montrée à un professionnel du bâtiment, avec ou sans fourmis.',
      'La ville tire son nom du latin « balneoletum », qui évoque un établissement de bains. Le clin d’œil nous plaît, car la salle de bains est l’une des pièces où l’on nous appelle pour des raisons très différentes. Une grosse fourmi sombre près d’un tablier de baignoire oriente vers un bois qui a pris l’eau. Une minuscule fourmi jaune au même endroit oriente vers la colonne de l’immeuble. Même pièce, deux diagnostics presque opposés.',
      'Côté climat, Météo-France décrit un printemps peu arrosé et un hiver froid. Les colonies du dehors ralentissent pendant la mauvaise saison, puis les files réapparaissent quand le sol se réchauffe. Si les vôtres ne disparaissent jamais, même par grand froid, c’est une information précieuse : notez-la et dites-la-nous. Pour les gestes immédiats dans la pièce touchée, lisez notre article [fourmis dans la cuisine, comment s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Bagnolet (93170) : quatre étapes, de la limite de terrain au nid',
    etapes: [
      { t: 'Le plan des lieux', x: 'Avec votre photo de fourmi, envoyez deux lignes : maison ou étage, pièce touchée, présence d’un voisin mitoyen ou d’une cour partagée. Ces détails nous font gagner du temps. Un appartement est traité **dès 120 € TTC** ; pour une maison, un jardin ou des locaux professionnels, le devis est gratuit ([voir les tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'La recherche des deux côtés', x: 'Le technicien confirme l’espèce, suit la file et marque son point d’entrée. Il ressort ensuite, si la configuration s’y prête, pour regarder ce qui se trouve derrière ce point : terrasse, jardinet, escalier, couloir commun. Quand la suite de la piste passe chez un voisin, nous vous l’expliquons, à vous de voir avec lui s’il nous ouvre sa porte.' },
      { t: 'L’appât, là où passent les ouvrières', x: 'Un **gel appât professionnel** adapté à l’espèce est posé au bord de la piste. Les ouvrières l’emportent jusqu’au nid et le distribuent, reine comprise. Cette méthode vise l’élimination de la colonie, même quand personne ne peut atteindre le nid. S’il est accessible, dans la terre ou dans une boiserie, il reçoit en plus un traitement ciblé, réalisé par un technicien titulaire du **Certibiocide**.' },
      { t: 'La fermeture et la preuve écrite', x: 'La baisse se voit en général sous **48 h** ; la colonie entière peut demander plusieurs semaines. Nous colmatons les entrées à notre portée et vous indiquons les autres. Un contrôle, puis un second passage, sont organisés si besoin. Une attestation précise l’espèce et les zones traitées, couvertes par une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Bagnolet (93170) : cinq cas types où la colonie n’est pas où l’on croit',
    cas: [
      { t: 'Cas type : la terrasse d’à côté', x: 'Deux pavillons partagent un mur bas. Chez l’un, des fourmis noires entrent sous la baie ; chez l’autre, personne n’a rien vu. En suivant la file, on découvre qu’elle passe sous la clôture. L’appât est posé au point d’entrée, chez celui qui subit les visites, et les ouvrières font le trajet retour. Le voisin est prévenu, sans qu’il soit question de faute.' },
      { t: 'Cas type : le sixième étage en janvier', x: 'De petites fourmis jaune pâle apparaissent derrière le lave-linge d’un appartement chauffé. La pelouse de la résidence est hors de cause. Après identification, le traitement au gel est proposé au gestionnaire pour tous les logements où l’on en voit, car une colonie de pharaon ne s’arrête pas à une cloison.' },
      { t: 'Cas type : le plancher de la salle d’eau', x: 'Une latte s’enfonce près de la douche, de la sciure sort du joint, de grosses fourmis circulent le soir. La charpentière s’est installée dans un bois gorgé d’eau. Le nid est traité, puis un plombier et un menuisier prennent le relais : sans réparation, le bois resterait à prendre.' },
      { t: 'Cas type : la porte palière d’une résidence', x: 'Une file court le long d’un couloir commun et disparaît sous une porte. L’occupant croit héberger la colonie. En réalité, elle peut venir d’un local technique ou d’une jardinière de hall. Le syndic doit alors être associé, puisque le point de départ se trouve dans les parties communes.' },
      { t: 'Cas type : le perron de meulière', x: 'Les fourmis semblent sortir de la façade. Une fois le paillasson soulevé, on repère de la terre fine au pied d’une marche. Le nid étant accessible par l’extérieur, il est traité sur place, et l’appât complète le travail dans l’entrée. La marche se rejointoie ensuite au mortier.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Bagnolet : qui paie quand le nid est chez le voisin, dans l’immeuble ou chez vous ?',
    paras: [
      'Commençons par la location, qui concerne **67,7 %** des ménages bagnoletais ; **39,2 %** occupent un logement HLM. L’article 6 de la loi du 6 juillet 1989 demande au bailleur un logement décent, exempt d’espèces nuisibles et de parasites. Le premier geste utile est un message **écrit et daté**, accompagné de photos. Dites depuis quand vous voyez des fourmis, dans quelle pièce, et si d’autres occupants en parlent.',
      'Ensuite, tout se joue sur l’origine. Un nid dans une gaine, un hall ou une cave relève de l’immeuble : le syndic ou le bailleur organise le traitement, et la désinsectisation des parties communes figure parmi les charges récupérables. Un nid sous votre terrasse privative reste votre affaire si vous êtes propriétaire. En cours de bail, une file attirée par un placard ouvert peut donner lieu à discussion ; l’ADIL renseigne gratuitement les deux parties.',
      'Et chez le voisin ? Une fourmilière au jardin n’est la faute de personne. Parlez-lui, montrez la photo, proposez une visite commune. Si le ton monte, un conciliateur de justice intervient sans frais. Notre article [location, copropriété : qui paie pour les nuisibles](/blog/nuisibles-location-copropriete-qui-paie) détaille les cas les plus délicats.',
    ],
  },
  faq: [
    { q: 'Mon voisin a une fourmilière dans son jardin à Bagnolet : peut-on traiter sans entrer chez lui ?', a: 'Oui, si les fourmis viennent chez vous. L’appât est posé sur votre côté de la piste et les ouvrières le rapportent au nid, où qu’il soit. Nous n’avons pas besoin de creuser chez lui. Le prévenir reste une bonne idée, surtout si vous partagez un mur.' },
    { q: 'À partir de quel prix traitez-vous des fourmis à Bagnolet ?', a: 'Un appartement est traité dès **120 € TTC**. Pour un pavillon, une cour, un commerce ou une copropriété, nous établissons un devis gratuit d’après vos photos. Les critères sont expliqués sur la page [tarif du traitement des fourmis](/tarifs/fourmis).' },
    { q: 'J’habite un pavillon des Coutures collé à deux autres : faut-il traiter les trois maisons ?', a: 'Pas d’office. Nous commençons par celle où la file entre. Si l’espèce est la fourmi noire des jardins, un appât bien placé chez vous peut suffire à atteindre la colonie. Un traitement groupé se justifie quand plusieurs maisons sont visitées par la même piste.' },
    { q: 'Une tour de La Noue peut-elle avoir des fourmis dans les étages ?', a: 'Tout immeuble chauffé le peut, à La Noue ou ailleurs. En étage, nous envisageons deux pistes : la fourmi pharaon, petite et jaune, ou une colonie de fourmis noires montée avec un bac de terre. La couleur sur la photo oriente la suite.' },
    { q: 'Les carrières de gypse sous Bagnolet attirent-elles les fourmis ?', a: 'Non. Une fourmi noire vit près de la surface, sous une dalle ou au pied d’un mur, pas dans une ancienne galerie. Le sous-sol compte autrement : un terrain qui bouge peut fissurer un seuil ou une terrasse, et ces fentes servent ensuite de passage.' },
    { q: 'Mon perron en pierre est plein de terre fine au printemps : que se passe-t-il ?', a: 'Une colonie rejette probablement la terre qu’elle déblaie sous la marche. Si les fourmis restent dehors, un coup de balai suffit. Si une file franchit la porte, envoyez-nous une photo de la marche et du seuil : ce type de nid est en général accessible.' },
    { q: 'Je loue un studio à Bagnolet et j’ai trois fourmis par jour : est-ce grave ?', a: 'Ce n’est pas grave, mais cela se surveille. Notez l’heure et l’endroit pendant quelques jours. Trois éclaireuses au ras d’une fenêtre en avril n’ont pas le même sens que trois fourmis jaunes dans la salle d’eau en décembre. Dans ce second cas, prévenez aussi votre bailleur.' },
    { q: 'Traitez-vous les hôtels de Bagnolet ?', a: 'Oui. L’Insee en recense six dans la commune, avec 1 630 chambres au total. Dans un hôtel, nous traitons au gel, chambre par chambre et dans les offices, à une heure convenue avec la direction. Une attestation est remise pour le dossier d’hygiène.' },
    { q: 'Notre immeuble est tout neuf, près de l’A3 : pourquoi des fourmis dès la première année ?', a: 'Parce que le terrain était habité avant vous. Des colonies vivent dans le sol des abords, et un passage de câble ou un seuil mal jointé leur suffit. Signalez-le au syndic : une entrée située dans les parties communes se traite à son initiative.' },
    { q: 'Vous déplacez-vous en urgence à Bagnolet le week-end ?', a: 'Oui, nous travaillons sept jours sur sept, soirs compris. Appelez le **07 68 07 72 19** en décrivant ce que vous voyez. Une file dans une chambre d’enfant, un commerce alimentaire touché ou un envol de fourmis ailées dans une pièce justifient de ne pas attendre.' },
    { q: 'Le gel appât convient-il si la fourmilière est introuvable ?', a: 'C’est même son principal intérêt. On n’a pas besoin de voir le nid : il suffit de trouver une piste active. Les ouvrières transportent l’appât jusqu’à la reine. En revanche, une pièce fraîchement lavée ou pulvérisée peut nous priver de cette piste, d’où nos consignes avant la visite.' },
    { q: 'Pourquoi une bombe insecticide ne règle-t-elle rien ?', a: 'Elle tue les ouvrières que vous voyez. Selon l’université de Californie, elle n’atteint pas le nid. La reine continue de pondre, et la colonie remplace ses pertes. De plus, un produit pulvérisé sur la piste détourne les fourmis de l’appât posé ensuite.' },
    { q: 'Au bout de combien de jours peut-on juger le résultat ?', a: 'La baisse est en général visible sous 48 h. Avec un appât, l’université de Californie parle d’un net recul en 5 à 10 jours, et de plusieurs semaines pour la colonie entière. Si la file reste aussi dense après une dizaine de jours, rappelez-nous.' },
    { q: 'Dois-je vider mes placards avant le passage du technicien ?', a: 'Non, sauf ceux que les fourmis visitent. Dégagez le bas de l’évier, l’accès aux plinthes et la zone où la file disparaît. Mettez le sucre, le miel et les céréales dans des boîtes fermées. Le reste de la cuisine peut rester en place.' },
    { q: 'J’ai un bébé qui marche à quatre pattes : où sera posé l’appât ?', a: 'Hors de sa portée : dans une fente, derrière un meuble, sous une plinthe ou dans une boîte fermée. Dites-le-nous dès l’appel. Le technicien vous montre chaque point avant de partir, afin que vous sachiez quoi ne pas toucher et où ne pas laver.' },
    { q: 'Des fourmis ailées sont sorties près de ma baignoire : que faire ?', a: 'Gardez-en deux dans un petit bocal et regardez s’il y a de la sciure ou une latte molle autour. Un envol dans une pièce indique qu’un nid se trouve probablement dans le bâtiment. Notre article sur les [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) vous aide à réagir.' },
    { q: 'Comment être sûr que ce sont bien des fourmis ?', a: 'Une photo nette, de profil, suffit en général. Vous pouvez aussi comparer vous-même avec notre [outil pour identifier un nuisible](/identifier-nuisible). En cas d’hésitation, envoyez l’image sur WhatsApp avant d’acheter le moindre produit.' },
    { q: 'La garantie joue-t-elle si les fourmis reviennent par une autre pièce ?', a: 'La garantie d’un an porte sur les zones traitées. Si la même espèce y réapparaît, nous revenons. Pour une pièce que nous n’avions pas traitée, prévenez-nous aussi : nous regardons s’il s’agit de la même colonie ou d’une nouvelle arrivée.' },
    { q: 'Quelles villes proches de Bagnolet couvrez-vous pour les fourmis ?', a: 'Nos pages voisines sont [Montreuil](/fourmis/montreuil) et [Les Lilas](/fourmis/les-lilas). Nous intervenons également à Romainville et dans le 20e arrondissement de Paris. La méthode reste la même, seule la recherche du nid change avec le bâti.' },
    { q: 'Que préparer avant de vous contacter depuis Bagnolet ?', a: 'Une photo de la fourmi près d’une pièce de monnaie, une photo de la file, le type de logement et le quartier. Précisez si un mur, une cour ou un couloir est partagé. Avec cela, nous pouvons vous répondre au **07 68 07 72 19** ou sur WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_BGN,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Bagnolet (93170) : les 7 repères à retenir',
      points: [
        '**Première question** : la colonie vit-elle chez vous, chez le voisin ou dans l’immeuble ?',
        '**Premier indice** : la taille et la couleur, visibles sur une photo prise de près.',
        '**Prix** : dès 120 € TTC pour un appartement, devis gratuit pour le reste.',
        '**Méthode** : un gel appât que les ouvrières portent elles-mêmes à la reine.',
        '**En immeuble** : une petite fourmi jaune en hiver se signale tout de suite au gestionnaire.',
        '**Dehors** : une colonie qui n’entre pas et n’abîme rien peut rester où elle est.',
        '**Après la visite** : attestation, garantie d’un an sur les zones traitées, contrôle si besoin.',
      ],
    },
    barometre: 'Les données sur les logements viennent de l’Insee, celles sur les fourmis d’encyclopédies et d’universités ; les références sont rassemblées en bas de page. Pour mettre un nom sur une fourmi qui ne ressemble à aucune des quatre décrites ici, parcourez notre guide des [espèces de fourmis](/fourmis).',
    interventionNote: 'Notre façon de travailler, espèce par espèce, est décrite sur la page [traitement des fourmis](/services/fourmis). Elle s’applique à un studio comme à un pavillon.',
    methodes: {
      titre: 'Chez vous, chez le voisin, dans l’immeuble : quel traitement anti-fourmis choisir à Bagnolet ?',
      intro: 'Nous ne choisissons pas une technique sur catalogue. Nous partons de l’endroit où vit la colonie et de ce que nous avons le droit d’y faire.',
      items: [
        { t: 'Nid sur votre terrain', x: 'C’est le cas le plus simple. S’il est accessible, sous une dalle ou au pied d’une marche, le technicien le traite directement, puis pose un appât à l’intérieur pour les ouvrières encore dehors.' },
        { t: 'Nid de l’autre côté du mur', x: 'Pas de travaux ni de conflit : le gel est déposé sur votre portion de piste. Les fourmis l’emportent chez elles, et nous fermons votre entrée une fois la file éteinte.' },
        { t: 'Nid dans les parties communes', x: 'Le traitement est commandé par le syndic ou le bailleur. Nous remettons une attestation qui indique les locaux vus et l’espèce trouvée, utile pour l’assemblée générale.' },
        { t: 'Nid réparti entre plusieurs logements', x: 'La fourmi pharaon impose cette organisation. Le même appât est placé chez tous les occupants concernés, et l’on évite soigneusement toute pulvérisation sur les pistes.' },
        { t: 'Nid dans une boiserie', x: 'Traitement local des galeries, puis réparation de la pièce de bois et de la fuite. Un diffuseur automatique n’y changerait rien : l’université du Kentucky constate que ces appareils n’atteignent pas les insectes cachés.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte aux Bagnoletais envahis par les fourmis',
      items: [
        { t: 'Une enquête avant un produit', x: 'La piste est suivie jusqu’au bout, dehors comme dedans, avant toute pose d’appât.' },
        { t: 'Des explications utiles au voisinage', x: 'Vous savez dire à votre voisin ou à votre syndic ce qui a été trouvé, et où.' },
        { t: 'Un devis avant la venue', x: 'Vos photos suffisent à chiffrer l’intervention, gratuitement.' },
        { t: 'Un travail certifié', x: 'Nos techniciens détiennent le **Certibiocide**, exigé pour les produits professionnels.' },
        { t: 'Une présence tous les jours', x: 'Soirées et week-ends compris, depuis notre base du Val-de-Marne.' },
        { t: 'Une arrivée discrète', x: 'Sur simple demande, le technicien se déplace dans un véhicule sans marquage.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Bagnolet : que faire, et ne pas faire, avant notre arrivée',
      faire: [
        'Demander au **voisin** de palier ou de mur s’il en voit aussi.',
        'Marquer au **crayon** l’endroit où la file disparaît.',
        'Enfermer le **sucre**, les fruits mûrs et les croquettes.',
        'Photographier la fourmi à côté d’une **pièce de monnaie**.',
        'Regarder sous le **paillasson** et derrière les pots.',
      ],
      eviter: [
        'Vaporiser un **insecticide** sur la file.',
        'Verser de l’**eau bouillante** entre les dalles ou au pied d’un mur.',
        'Boucher le **trou** avant que la colonie soit traitée.',
        'Déclencher un **fumigène** dans tout le logement.',
        'Déplacer un **bac de terre** habité vers une autre pièce.',
      ],
      note: 'Une question avant le rendez-vous ? Envoyez une photo sur WhatsApp : si la situation ne justifie pas de traitement, nous vous le dirons.',
    },
    tarifsIntro: 'À Bagnolet, le devis dépend de quatre éléments : l’espèce, le nombre de pièces visitées, la place du nid (dans le logement, dehors ou dans les parties communes) et l’accès à la zone à traiter. Vos photos permettent de les évaluer avant tout déplacement.',
    garantie: {
      titre: 'Traitement garanti un an à Bagnolet : ce qui est couvert contre les fourmis',
      paras: [
        'La garantie porte sur les **zones traitées**, pendant un an. Si la même fourmi y revient, vous nous prévenez et nous reprenons le traitement. L’attestation remise après la visite précise l’espèce et les pièces concernées : gardez-la avec vos papiers.',
        'Dans une ville aussi serrée, une nouvelle colonie peut toujours s’approcher depuis un terrain voisin. C’est pourquoi nous insistons sur les joints, les seuils et les tours de tuyaux. Une entrée refermée après le traitement protège mieux qu’un produit répandu « au cas où ».',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces et copropriétés de Bagnolet : gérer les fourmis à plusieurs',
      intro: 'Un établissement partage ses murs avec des clients, des salariés ou des résidents. Le traitement doit donc être aussi discret que bien documenté.',
      items: [
        { t: 'Hôtels et résidences', x: 'Chambres, office, salle de petit déjeuner : l’appât est placé hors de vue, à l’heure où l’étage est libre.' },
        { t: 'Restaurants et commerces alimentaires', x: 'Passage en dehors du service, gel loin des denrées et attestation : le règlement (CE) 852/2004 demande de maîtriser les nuisibles.' },
        { t: 'Copropriétés et bailleurs', x: 'Une visite des logements signalés et des locaux communs, puis un document clair sur ce qui a été traité.' },
        { t: 'Bureaux', x: 'Kitchenettes, salles de réunion et plantes d’intérieur sont vérifiées avant l’arrivée des équipes ou après leur départ.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des fourmis à Bagnolet : cinq points de contact à surveiller',
      items: [
        { t: 'Le mur mitoyen', x: 'Un joint creusé se regarnit au mortier, de préférence en accord avec le voisin.' },
        { t: 'Le seuil', x: 'Un bas de porte ajusté et un joint souple arrêtent les éclaireuses du printemps.' },
        { t: 'Le jardin et la façade', x: 'Laissez une bande dégagée entre les plantes, le paillage et le mur, comme le recommande l’université de Californie.' },
        { t: 'Les réseaux', x: 'Autour des tuyaux et des câbles, un trou rebouché proprement supprime un passage entre deux logements.' },
        { t: 'La salle d’eau', x: 'Une fuite réparée et un bois sec n’offrent plus rien à la fourmi charpentière.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Bagnolet (93170) : trois situations où il vaut mieux appeler tout de suite',
      paras: [
        'Des fourmis ailées sortent d’une cloison. Une cuisine professionnelle découvre une file peu avant le service. De la sciure tombe d’une poutre qui devrait être sèche. Ces trois cas relèvent de l’**urgence**, parce qu’ils signalent une colonie dans le bâtiment ou un risque pour votre activité.',
        'Le **07 68 07 72 19** répond tous les jours, soirs et week-ends compris. Décrivez les lieux, envoyez une photo, et un **exterminateur** vous propose un rendez-vous avec un prix annoncé. En attendant, ne pulvérisez rien : une piste intacte nous mène plus vite au nid.',
      ],
    },
    mairieNote: 'La mairie peut être contactée pour une question d’hygiène dans un immeuble de Bagnolet quand le bailleur ou le syndic, prévenu par écrit, ne réagit pas. Pour une fourmilière dans un jardin privé, voyez directement avec le propriétaire du terrain.',
  },
}

export default fiche
