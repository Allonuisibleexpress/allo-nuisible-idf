// Fourmis à Colombes (92700) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : la ville des maisons (parcelle, limite de propriété, extension, garage), puis les grands ensembles du nord.
// Faits sur la ville : geo.api.gouv.fr (92025) ; Insee RP 2023 ; Wikipédia via maquettes/outils/derat-blocs/dossiers/colombes.txt.
// Écartés par prudence : entreprises citées, hôpital, écoles, projets datés (écoquartier, stade, tramway T1), températures absentes de l’extrait.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92025', 'Colombes')
const INSEE = { label: 'Insee, dossier complet, Colombes (92025) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92025' }
const WIKI_CO = wiki('Colombes', 'première commune pavillonnaire de la petite couronne, formes d’habitat, plateau calcaire et bords de Seine, carrières, squares et parcs, gares')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À Colombes, la maison d’à côté n’est jamais bien loin : un mur, une clôture ou un garage la sépare de la vôtre. Les fourmis, elles, ne lisent pas le cadastre. Nous suivons leur file du portillon au fond du jardin, nous cherchons de quel côté de la limite se trouve le nid, puis un gel appât choisi pour l’espèce part vers la reine.',
  societe: {
    titre: 'Société de désinsectisation à Colombes (92700) : les fourmis dans la ville aux 9 312 maisons',
    paras: [
      'Wikipédia présente Colombes comme la première commune pavillonnaire de la petite couronne. L’Insee y dénombre **9 312 maisons** en 2023, pour **91 053 habitants** installés sur **7,78 km²** (geo.api.gouv.fr). Ces maisons ne se ressemblent guère : demeures bourgeoises au sud-est, autour de la rue Saint-Denis et de la Petite-Garenne, pavillons de la loi Loucheur à l’ouest, constructions isolées un peu partout. Chacune a son seuil, son allée et sa clôture.',
      'Pour une **société de désinsectisation**, une telle ville se travaille à la parcelle. Une file aperçue dans la cuisine peut venir de votre terrasse, du trottoir ou de la cour voisine, et la réponse change tout : on ne pose pas l’appât au même endroit, on ne prévient pas les mêmes personnes. Au nord, dans les grands ensembles, l’enquête quitte le jardin et passe par les gaines et les paliers.',
      'Notre base se trouve à **Saint-Maurice** et nous nous déplaçons à Colombes tous les jours, y compris le soir et le week-end. Tous nos techniciens détiennent le **Certibiocide**. Nous y traitons aussi les [puces](/puces/colombes), les [punaises de lit](/punaises-de-lit/colombes), les [nids de guêpes](/destruction-nid-guepes/colombes) et les [frelons](/destruction-nid-frelon/colombes) ; pour les rats et les souris, voyez la page [dératisation à Colombes](/deratisation/colombes).',
    ],
  },
  chiffres: [
    { valeur: '9 312', texte: 'maisons à Colombes en 2023, soit 22,7 % des logements (Insee). Pour chacune, une file se cherche dehors autant que dedans : seuil, allée, garage, limite avec le voisin.', source: INSEE },
    { valeur: '45,9 %', texte: 'des ménages colombiens habitent le même logement depuis dix ans ou plus, soit 17 353 ménages (Insee, 2023). Vous connaissez donc sans doute l’endroit où la file revient : dites-le-nous dès l’appel.', source: INSEE },
    { valeur: '5 à 10 jours', texte: 'c’est le délai au bout duquel un appât réduit nettement le nombre de fourmis, selon l’université de Californie. La colonie entière peut demander plusieurs semaines.', source: UC_IPM_FOURMIS },
    { valeur: '15 000', texte: 'ouvrières au plus fort de la saison dans une colonie de fourmi noire des jardins, 5 000 au plus bas. La file qui traverse votre carrelage n’en montre qu’une petite part.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Où chercher les fourmis à Colombes ? Du pavillon du Plateau à l’immeuble de la gare',
    intro: 'L’Insee partage la commune en quatre : Wiener, Centre-ville et Champarons ; Europe, Gare du Stade et Fossés-Jean ; Les Grèves, Plateau et Moslard ; Petit-Colombes. Nous avons retenu cinq paysages que tout Colombien reconnaîtra, avec pour chacun la première chose à regarder.',
    zones: [
      {
        nom: 'Le Plateau : des toits de tuile, des toits verts et des jardins serrés',
        texte: 'Vu d’en haut, le quartier du Plateau est une mosaïque de toits rouges, coupée par quelques immeubles bas à la toiture végétalisée. Entre les maisons, des arbres, des appentis et des garages collés les uns aux autres. Dans ce tissu, un nid peut se trouver à deux mètres de votre cuisine sans être chez vous. Nous longeons donc la limite de propriété avant de conclure. Si vous avez un toit planté ou une terrasse haute, signalez-le : la terre en hauteur se contrôle au même titre que la pelouse.',
        photo: photoVille('colombes', 'quartier-du-plateau.jpg', 'Vue sur les toits des pavillons du quartier du Plateau à Colombes, avec deux petits immeubles aux toitures plantées', 'Le **quartier du Plateau** : quand les parcelles se touchent, on regarde des deux côtés de la clôture avant de conclure.', 'AL', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Colombesplateau.JPG'),
      },
      {
        nom: 'La villa La Fontaine : une allée pavée partagée',
        texte: 'Des boîtes aux lettres groupées, une bande de pavés, des pots alignés des deux côtés : la villa La Fontaine appartient à ces passages où plusieurs foyers se croisent chaque jour. Entre deux pavés, un petit tas de terre fine et des allées et venues peuvent indiquer une fourmilière. Elle peut rester là sans gêner personne. Si une file gagne une porte, nous soulevons les pots les plus proches et regardons sous les soucoupes. Le traitement, lui, se décide à plusieurs, puisque le sol est commun.',
        photo: photoVille('colombes', 'villa-la-fontaine.jpg', 'Voie pavée étroite entre murs crème, arbustes en pots et rangée de boîtes aux lettres, villa la Fontaine à Colombes', 'La **villa La Fontaine** : pavés et pots de fleurs sont les deux points à examiner avant de traiter une porte d’entrée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Fontaine_-_Colombes_(FR92)_-_2024-04-06_-_1.jpg'),
      },
      {
        nom: 'La cité des Côtes d’Auty : un étage, une hypothèse',
        texte: 'Ici, on a longtemps extrait la pierre et le sable. Le nom de l’ancienne carrière est resté à une cité de longs immeubles clairs, avec des arbres à leur pied. Dans un immeuble de ce type, une file vue au rez-de-chaussée vient probablement du dehors, puisque la verdure est proche. Au troisième étage, une fourmi jaune et minuscule oriente vers les réseaux du bâtiment. Il faut alors avertir le bailleur par écrit : traiter une seule cuisine laisserait la colonie active chez les voisins.',
        photo: photoVille('colombes', 'cite-cotes-d-auty.jpg', 'Les immeubles de la cité des Côtes d’Auty à Colombes, façades claires et arbres au pied des bâtiments', 'La **cité des Côtes d’Auty** : l’étage où l’on voit la première fourmi est déjà un indice sur son origine.', 'AL', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_c%C3%B4te_d%27Auty.JPG'),
      },
      {
        nom: 'La coulée verte : du bois dehors, en toute saison',
        texte: 'Un merisier déborde sur l’allée, à côté d’une pergola aux poteaux grisés par les intempéries. Les promeneurs passent, les fourmis aussi, et c’est très bien ainsi : dans un espace vert, elles aèrent la terre et recyclent les débris. Ce décor sert surtout de rappel aux propriétaires de pergolas privées. Un poteau qui reste mouillé à sa base finit par s’abîmer, et la fourmi charpentière recherche ce bois-là. Une pointe de tournevis qui s’enfonce sans effort suffit à donner l’alerte.',
        photo: photoVille('colombes', 'coulee-verte-merisier.jpg', 'Grand merisier au feuillage dense débordant sur une allée, à côté d’une pergola de bois, coulée verte de Colombes', 'La **coulée verte** et sa pergola : chez vous, le pied des poteaux de bois mérite une inspection chaque printemps.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Merisier_de_la_coul%C3%A9e_verte_de_Colombes_-_fruits.jpg'),
      },
      {
        nom: 'Autour de la gare : des immeubles de rapport et leurs commerces',
        texte: 'La gare de Colombes a ouvert en 1854 et la ville a grandi autour. Le long des voies se dressent encore de hauts immeubles de pierre et de brique, avec balcons étroits et souches de cheminées. Wikipédia parle d’un habitat « moyennement dense » autour des gares. Dans un bâtiment de cet âge, un plancher, une plinthe ou une colonne d’eau rénovée par morceaux peut offrir des interstices. Nous demandons l’accès à la cave, puis à l’appartement du dessous, avant de juger d’où part la file.',
        photo: photoVille('colombes', 'gare-de-colombes.jpg', 'Les voies ferrées et les immeubles de brique et de pierre près de la gare de Colombes', 'Près de la **gare de Colombes** : dans un immeuble ancien, une plinthe décollée ou un tuyau remplacé peut servir de passage.', 'Clicsouris', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Colombes_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître une fourmi à Colombes : quatre espèces, quatre endroits de la maison',
    intro: 'Pas besoin d’être entomologiste. Notez la couleur, la taille et surtout la pièce : terrasse, salle d’eau, garage ou allée. Ces trois renseignements écartent déjà les mauvaises hypothèses et évitent d’acheter un produit qui n’intéressera pas la vôtre.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Endroit type : la porte-fenêtre qui ouvre sur la terrasse.** Elle est foncée et mesure de **3 à 5 mm**. Son nid est dans la terre, sous une dalle, contre une bordure. La reine peut vivre une vingtaine d’années, davantage que la terrasse elle-même parfois. Voilà pourquoi chasser les ouvrières au balai chaque mois de mai ne change rien : la pondeuse compense les pertes. L’appât, lui, parvient jusqu’à elle.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans un pavillon colombien, la porte de la terrasse est le premier endroit à contrôler.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Endroit type : la salle d’eau d’un immeuble chauffé.** Sa robe jaune pâle et ses **1,5 à 2,5 mm** la font passer pour une poussière qui avance. Elle vit toute l’année à l’intérieur des bâtiments collectifs, immeubles, hôpitaux ou résidences. À Colombes, où l’on compte 30 944 appartements (Insee), c’est en immeuble et non au jardin que l’on pense à elle. On ne la pulvérise pas, on l’appâte, et l’on vérifie les logements qui touchent le vôtre.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : elle concerne les immeubles chauffés de Colombes, pas les pelouses des pavillons.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Endroit type : l’appentis, la pergola, le châssis d’une véranda.** Une ouvrière atteint de **7 à 15 mm**, une reine environ **19 mm**. Elle ne mange pas la maison : elle creuse ses galeries dans un bois déjà **humide ou abîmé**. Une fine sciure tombée au même endroit chaque semaine la trahit. Le vrai problème est alors double, l’insecte et l’eau. Traiter l’un sans réparer l’autre prépare la prochaine visite.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : un appentis dont le bois ne sèche plus est le premier suspect dans un jardin colombien.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Endroit type : l’allée du garage.** Petite et brun foncé, elle loge sous les pavés, les dalles et l’herbe rase. La voir circuler dans un joint n’est pas un motif de traitement. Balayez, observez une semaine, et ne faites appel à nous que si elle passe sous la porte du garage pour rejoindre la buanderie ou la cuisine.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, la **fourmi des gazons** : dans les joints d’une allée de garage, on l’observe avant de décider quoi que ce soit.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Colombes : une ville de clôtures, d’extensions et de jardins qui se touchent',
    paras: [
      'Un pavillon colombien change au fil des familles. On ajoute une véranda, on ferme l’auvent, on transforme le garage en chambre. L’Insee compte **7 762 résidences principales** achevées de 1919 à 1945, soit 21,1 % de celles bâties avant 2021 : des murs qui ont pu recevoir une extension depuis. Or le raccord entre l’ancien et le neuf est une ligne fragile. Quand une file apparaît au milieu d’une pièce, loin de toute porte, c’est ce raccord que nous examinons d’abord.',
      'La limite de propriété mérite la même attention. Un muret, une haie, un grillage doublé d’une bordure de ciment : des deux côtés, la terre est la même. Les ouvrières franchissent cette frontière sans détour. Avant de soupçonner votre voisin, faites un simple relevé : heure, sens de marche, point de départ visible. Une photo prise ensemble, au-dessus du mur, vaut mieux qu’une lettre. Et si le nid est chez lui, nous pouvons déposer l’appât sur le trajet qui passe chez vous.',
      'Le sud de la commune repose sur un **plateau calcaire**, le nord sur les alluvions des bords de Seine, en **zone inondable** (Wikipédia). Pour les fourmis, retenez surtout ceci : près du fleuve, un bois au contact du sol a peu de chances de rester sec. Portillon, clôture, plancher d’abri, bas de porte de cave se surveillent. Sur le plateau, on regarde plutôt les dalles, les escaliers extérieurs et les joints de terrasse.',
      'Restent les espaces partagés. Colombes possède **dix-huit squares et deux parcs**, du square des Oiseaux au parc Pierre-Lagravère. Leurs fourmis n’ont rien à voir avec votre évier. L’université du Kentucky rappelle qu’au jardin elles aèrent le sol et recyclent les débris ; on n’intervient que si elles entrent ou abîment quelque chose. Cette règle vaut aussi derrière votre haie. Pour mieux connaître leur organisation, voyez [comment vit une fourmilière](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Colombes (92700) : du portillon à la cuisine, en quatre actes',
    etapes: [
      { t: 'Votre plan de la maison, même griffonné', x: 'Envoyez une photo de la fourmi et un croquis sur WhatsApp : où elle entre, où elle va, ce qu’il y a derrière le mur. Pour un appartement, le traitement démarre à **120 € TTC**. Pour un pavillon, un jardin ou un local, nous établissons un devis gratuit ([ce qui compose le tarif](/tarifs/fourmis)).' },
      { t: 'Le tour de la parcelle', x: 'Le technicien commence dehors : allée, bas de façade, terrasse, garage, limite avec le voisin. Il entre ensuite et reprend la file à l’envers, de la nourriture vers le trou. Quand les deux trajets se rejoignent, l’emplacement du nid se devine, et parfois se voit.' },
      { t: 'L’appât sur le trajet, le produit dans le nid', x: 'Un **gel appât professionnel**, choisi selon l’espèce, est posé en gouttes là où les ouvrières passent. Elles l’emportent et le partagent, jusqu’à la reine. Si la fourmilière est accessible, sous une dalle mobile ou dans une pièce de bois, elle reçoit en plus un traitement ciblé.' },
      { t: 'Les joints, puis le rendez-vous de contrôle', x: 'La file diminue en général sous **48 h**. Nous colmatons les entrées trouvées, nous contrôlons, et nous repassons si besoin. Les zones traitées sont couvertes par une **garantie d’un an**. Une attestation peut être établie pour votre bailleur, votre syndic ou un contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Colombes (92700) : cinq situations types entre voisins, garage et palier',
    cas: [
      { t: 'Cas type : la file qui passe sous la clôture', x: 'Elle sort d’une bordure, traverse votre allée et entre par la cuisine. Le nid est probablement de l’autre côté. Nous traitons au point de passage, nous vous donnons les mots pour en parler au voisin, et nous proposons une visite commune si la file revient.' },
      { t: 'Cas type : la chambre aménagée dans l’ancien garage', x: 'Le sol a été isolé, la grande porte remplacée par une cloison. Des fourmis noires apparaissent au pied de cette cloison à chaque printemps. On cherche le vide laissé par l’ancien seuil, on y place l’appât, puis on rend la jonction étanche.' },
      { t: 'Cas type : le châssis de véranda qui s’effrite', x: 'De grandes fourmis circulent le soir sur le châssis en bois, et une poudre claire se dépose sur le carrelage. L’eau de pluie s’infiltre par un joint de vitrage. Notre exterminateur traite les galeries ; le menuisier change ensuite la pièce et refait l’étanchéité.' },
      { t: 'Cas type : trois cuisines sur la même colonne', x: 'Dans un immeuble collectif, trois locataires découvrent de petites fourmis pâles autour de l’évier. Chacun pensait être le seul. Un message commun au bailleur, avec les étages et les dates, permet de traiter la colonne en une fois au lieu de poursuivre la file d’un logement à l’autre.' },
      { t: 'Cas type : l’abri de jardin rempli de graines', x: 'Un sac de nourriture pour oiseaux percé, des sachets ouverts, une planche posée à même la terre. Ici, le rangement compte autant que le produit. On met les graines en boîte, on surélève la planche, et l’on traite seulement si la file va plus loin que l’abri.' },
    ],
  },
  quiPaie: {
    titre: 'Des fourmis venues d’à côté : qui agit et qui règle à Colombes ?',
    paras: [
      'En location, la première question est celle de l’état du logement. Selon l’article 6 de la loi du 6 juillet 1989, le bailleur doit remettre un logement **décent** ; service-public.fr précise que cela suppose l’absence de nuisibles et de parasites. Si les fourmis étaient là avant vous, ou si elles profitent d’un défaut du bâtiment, adressez-vous au propriétaire. Colombes compte **19 970 ménages locataires**, dont 10 122 dans un logement HLM loué vide : pour ces derniers, l’interlocuteur est le bailleur social.',
      'Dans une résidence, tout dépend de l’endroit d’où part la file. Cave, hall, gaine ou pelouse commune : c’est au syndic ou au bailleur d’organiser l’intervention, et la désinsectisation de ces parties communes compte parmi les charges récupérables. Un courriel daté, deux photos et le numéro de l’étage suffisent pour ouvrir le dossier. Gardez-en une copie.',
      'Entre deux pavillons, aucune règle simple ne désigne un payeur. Chacun décide pour son terrain, et l’entente reste la voie la plus rapide. Proposez de partager les photos et de comparer les devis. Si la discussion se bloque, le conciliateur de justice peut aider ; pour une question de bail, l’**ADIL** renseigne les deux parties. Notre article [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie) aide à savoir qui finance le traitement.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les fourmis dans un pavillon de Colombes ?', a: 'Il est fixé sur devis, car une maison avec terrasse et garage ne demande pas le même travail qu’un studio. Le devis est gratuit et se prépare à partir de vos photos. Pour un appartement, le traitement commence à **120 € TTC** ; les critères sont détaillés sur la page [tarifs fourmis](/tarifs/fourmis).' },
    { q: 'Le nid est chez mon voisin : pouvez-vous quand même traiter chez moi ?', a: 'Oui. L’appât se pose sur le trajet des ouvrières, donc de votre côté, et ce sont elles qui le rapportent au nid. Nous n’entrons jamais sur la parcelle d’à côté sans l’accord de son occupant. S’il est d’accord, un traitement direct du nid peut compléter le travail.' },
    { q: 'Ma maison mitoyenne partage un mur avec une autre : les fourmis peuvent-elles le traverser ?', a: 'Oui, si une fissure ou un passage de tuyau relie les deux côtés. Demandez à votre voisin s’il voit une file à la même hauteur. Deux constats au même endroit, de part et d’autre, orientent vers le mur ; un seul oriente plutôt vers votre jardin ou votre plancher.' },
    { q: 'Nous voulons agrandir notre pavillon : faut-il traiter les fourmis avant les travaux ?', a: 'Mieux vaut le faire avant si une file entre déjà dans la maison. Une fois la cloison posée, l’accès au trou devient plus difficile. Montrez-nous le plan : nous repérons la piste, et l’entreprise prévoit un joint soigné entre l’ancien mur et l’extension.' },
    { q: 'Des fourmis sortent du sol de mon garage, est-ce inquiétant ?', a: 'Non, pas en soi : une dalle fissurée posée sur la terre laisse passer des ouvrières. Vérifiez ce qu’elles viennent chercher, croquettes, graines ou canettes sucrées. Si la porte intérieure du garage mène à la cuisine, faites traiter la file avant qu’elle ne prolonge son trajet.' },
    { q: 'J’habite un immeuble des Fossés-Jean ou des Grèves : que dois-je écrire au bailleur ?', a: 'Une phrase claire, avec l’adresse, l’étage, la date et la pièce concernée. Joignez une photo de la fourmi près d’une pièce de monnaie. Précisez si d’autres locataires sont touchés. Le bailleur peut alors nous demander un devis pour le logement seul ou pour toute la colonne.' },
    { q: 'Mon jardin est en bord de Seine : l’eau chasse-t-elle les fourmis vers la maison ?', a: 'Rien ne permet de l’affirmer. En revanche, après un épisode humide, regardez les bois proches du sol : portillon, abri, clôture. S’ils restent gorgés d’eau, la fourmi charpentière peut s’y intéresser. Une file qui entre dans la maison se traite de la même façon qu’ailleurs.' },
    { q: 'Notre toit-terrasse est planté : peut-il abriter une fourmilière ?', a: 'C’est possible, puisqu’il y a de la terre. Regardez si la file descend du plafond, d’une descente d’eau ou d’une fenêtre de l’étage. N’enfoncez rien dans le substrat, au risque de percer l’étanchéité. Nous posons l’appât à l’intérieur, au point d’arrivée, puis nous étudions l’accès au toit avec vous.' },
    { q: 'Une fourmilière dans l’allée pavée de notre passage doit-elle être supprimée ?', a: 'Non, pas si elle reste entre les pavés. Dans une voie partagée, attendez de voir si une file se dirige vers une porte. Si c’est le cas, l’occupant concerné peut faire traiter son seuil, et les autres riverains décident ensemble pour le sol commun.' },
    { q: 'L’eau bouillante dans les joints de la terrasse, est-ce une bonne idée ?', a: 'Non. Vous touchez les fourmis proches de la surface, pas forcément la reine, et vous risquez de vous brûler ou d’abîmer les plantes. Le nid peut repartir quelques semaines plus tard. Un appât sur la piste demande plus de patience, mais il atteint le cœur de la colonie.' },
    { q: 'Mes poules et mes lapins vivent au jardin : comment travaillez-vous ?', a: 'Nous commençons par repérer leurs parcours et nous excluons ces endroits. L’appât se place en intérieur ou dans une fente qu’un bec et un museau n’atteignent pas. Rentrez l’alimentation et couvrez les mangeoires. Si aucune place ne convient dehors, nous nous limitons à l’entrée de la maison.' },
    { q: 'Le traitement anti-fourmis agit-il aussi sur les autres insectes de la maison ?', a: 'Non, il vise les fourmis. L’appât est choisi pour l’espèce reconnue et posé à des endroits précis. Si vous voyez d’autres insectes, montrez-les-nous lors de l’appel : notre [outil d’identification](/identifier-nuisible) aide à mettre un nom dessus, et la réponse sera différente.' },
    { q: 'Que se passe-t-il si je lave la terrasse après la pose de l’appât ?', a: 'Vous risquez d’emporter les gouttes et d’effacer la piste. Attendez que la file ait disparu avant de sortir le nettoyeur à pression. À l’intérieur, nettoyez comme d’habitude, sauf aux quelques points indiqués par le technicien. En cas d’erreur, prévenez-nous plutôt que d’ajouter un autre produit.' },
    { q: 'Faut-il jeter la nourriture touchée par les fourmis ?', a: 'Un paquet ouvert où elles circulent part à la poubelle, dans un sac bien fermé que l’on sort sans tarder. Les conserves et les bocaux intacts se nettoient simplement. Transférez ensuite farine, sucre et céréales dans des boîtes à joint.' },
    { q: 'Je vois une grosse fourmi toute seule dans le salon : dois-je appeler ?', a: 'Pas tout de suite. Photographiez-la, puis cherchez d’autres indices pendant deux ou trois soirs : une deuxième fourmi, un peu de sciure, un bois taché. Une visiteuse isolée a pu entrer par la fenêtre. Plusieurs grandes ouvrières au même endroit justifient, elles, un diagnostic.' },
    { q: 'Que faire en urgence si des fourmis envahissent la cuisine un samedi ?', a: 'Retirez la nourriture, laissez la file en place et téléphonez au **07 68 07 72 19**. Nous répondons sept jours sur sept, le week-end et le soir aussi. Une photo prise avant tout nettoyage nous aide à préparer le bon appât.' },
    { q: 'La garantie d’un an couvre-t-elle tout mon jardin ?', a: 'Elle couvre les zones traitées. Si nous avons travaillé au seuil de la cuisine et sous la terrasse, ce sont ces deux endroits qui sont garantis. Un nid découvert plus tard au fond de la parcelle est un autre sujet, que nous regarderons sur photo avec vous.' },
    { q: 'Traitez-vous aussi les fourmis à La Garenne-Colombes, Nanterre ou Gennevilliers ?', a: 'Oui. Les pages [La Garenne-Colombes](/fourmis/la-garenne-colombes), [Nanterre](/fourmis/nanterre), [Gennevilliers](/fourmis/gennevilliers) et [Asnières-sur-Seine](/fourmis/asnieres-sur-seine) sont écrites pour ces voisines. Nous allons également à Bois-Colombes et, de l’autre côté du fleuve, à Bezons. La méthode commune est présentée sur [traitement des fourmis](/services/fourmis).' },
    { q: 'Puis-je assister au diagnostic et poser des questions ?', a: 'Oui, c’est même utile. Vous connaissez la maison, ses travaux et ses habitudes. Le technicien vous montre la piste, l’entrée retenue et les points d’appât. Prévoyez de lui ouvrir le garage, l’abri et, si possible, l’accès à la cour arrière.' },
    { q: 'Faut-il traiter chaque année, par précaution ?', a: 'Non. Sans file à l’intérieur ni bois abîmé, il n’y a rien à traiter. Une vérification des joints et des seuils au début du printemps suffit. Si vous revoyez des fourmis à l’endroit déjà garanti, appelez-nous au lieu de commander un nouveau traitement.' },
  ],
  faqComplete: true,
  sources: [
    GEO, INSEE, WIKI_CO, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS,
    KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Colombes (92700) : 7 points à lire avant de traiter',
      points: [
        '**Pavillon** : commencez par l’extérieur, la file vous mène à la terrasse, à l’allée ou au garage.',
        '**Immeuble** : une fourmi jaune très petite se signale au bailleur ou au syndic, sans attendre la deuxième.',
        '**Limite de propriété** : le nid peut être d’un côté et l’appât posé de l’autre.',
        '**Prix** : appartement à partir de 120 € TTC ; maison, jardin et local professionnel sur devis gratuit.',
        '**Produit** : un gel professionnel que les ouvrières emportent, le moyen d’atteindre une reine cachée.',
        '**Garantie** : un an sur les zones traitées, avec un second passage si besoin.',
        '**Contact** : 07 68 07 72 19 ou une photo par WhatsApp, sept jours sur sept.',
      ],
    },
    barometre: 'Les données de logement viennent de l’Insee, celles sur les fourmis d’universités américaines et d’articles encyclopédiques, toutes consultables au bas de cette page. Pour comparer les espèces en images, ouvrez [le guide des fourmis d’Île-de-France](/fourmis).',
    interventionNote: 'La méthode complète, de l’identification au contrôle, est décrite sur la page [traitement des fourmis](/services/fourmis). Si les insectes ont des ailes, commencez plutôt par l’article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison).',
    methodes: {
      titre: 'Traitement anti-fourmis à Colombes : que choisir pour une terrasse, un garage ou un étage ?',
      intro: 'Le même insecte ne se traite pas partout de la même façon. Voici ce que nous retenons selon le lieu, et ce que nous laissons de côté.',
      items: [
        { t: 'Sur la terrasse : viser une dalle, pas la surface', x: 'On repère la dalle d’où sortent les ouvrières, on la soulève si elle est mobile, et l’on traite à cet endroit. Arroser toute la terrasse ne sert à rien et touche des insectes utiles.' },
        { t: 'Au garage : le gel derrière l’obstacle', x: 'Les gouttes se glissent dans la fissure ou derrière la plinthe, hors du passage des roues et des chaussures. On dégage un mètre le long du mur pour garder la file sous les yeux.' },
        { t: 'À l’étage : la colonne d’eau comme guide', x: 'En immeuble, on suit les tuyaux de bas en haut. Le gel est placé au droit des traversées, puis la collerette est reprise quand il n’y a plus de passage.' },
        { t: 'Dans le bois : réparer autant que traiter', x: 'Le produit va dans les galeries de la charpentière. La fuite ou l’éclaboussure qui mouille la pièce doit cesser, faute de quoi le bois neuf subira le même sort.' },
        { t: 'Nulle part : le fumigène', x: 'L’université du Kentucky a montré les limites des diffuseurs automatiques : le brouillard n’atteint pas les insectes cachés. Un nid sous une dalle ne le remarque même pas.' },
      ],
    },
    pourquoi: {
      titre: 'Nous confier vos fourmis à Colombes : six raisons très concrètes',
      items: [
        { t: 'On regarde dehors', x: 'Pour une maison, le diagnostic comprend l’allée, la terrasse et le garage, pas uniquement l’évier.' },
        { t: 'On nomme l’espèce', x: 'Le choix de l’appât en dépend, et l’élimination de la colonie aussi.' },
        { t: 'On respecte la clôture', x: 'Aucun produit chez le voisin sans son accord, mais une explication claire à lui transmettre.' },
        { t: 'On chiffre avant', x: 'Le devis est gratuit et vous restez libre de le refuser.' },
        { t: 'On reste discret', x: 'Un véhicule banalisé est possible si vous le demandez en prenant rendez-vous.' },
        { t: 'On laisse une trace écrite', x: 'L’attestation sert au bailleur, au syndic ou au contrôle d’hygiène d’un commerce.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Colombes : ce qui aide et ce qui complique',
      faire: [
        'Dégager le **bas des murs** côté terrasse et côté garage.',
        'Demander au **voisin** s’il voit une file de son côté.',
        'Enfermer **graines, croquettes et sucre** dans des boîtes.',
        'Noter les **travaux récents** : dalle, véranda, cloison.',
        'Garder une **ouvrière** dans un petit pot fermé.',
      ],
      eviter: [
        'Verser de l’**eau bouillante** entre les dalles.',
        'Pulvériser un **insecticide** sur la file.',
        'Retourner toute la **bordure** pour trouver la reine.',
        'Mélanger plusieurs **appâts du commerce** au même endroit.',
        'Reboucher la **fissure** avant que nous l’ayons vue.',
      ],
      note: 'La file est dans la cuisine ? Notre article [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) liste les gestes utiles, placard par placard.',
    },
    tarifsIntro: 'À Colombes, le devis d’une maison dépend de ce qu’il y a autour : une allée courte et une cuisine se traitent vite, un pavillon avec véranda, garage et abri demande une inspection plus longue. Trois photos larges et une photo de près nous permettent de répondre.',
    garantie: {
      titre: 'La garantie d’un an contre les fourmis à Colombes, en deux exemples',
      paras: [
        'Premier exemple : nous avons traité le seuil de votre cuisine en avril, et la même fourmi y repasse en août. La garantie d’**un an** joue, puisque la zone est celle du traitement. Vous envoyez une photo, nous convenons d’un contrôle et nous complétons si nécessaire.',
        'Second exemple : la cuisine est tranquille, mais une fourmilière apparaît sous l’abri, au fond du terrain, là où nous n’avions rien posé. Cette zone n’était pas couverte. Nous regardons d’abord si elle gêne vraiment. Au jardin, la bonne décision est parfois de ne rien faire.',
      ],
    },
    pros: {
      titre: 'Boulangeries, bureaux, hôtels et résidences de Colombes : traiter les fourmis sans fermer',
      intro: 'L’Insee recense trois hôtels et 461 chambres dans la commune, auxquels s’ajoutent les commerces de la gare et les bureaux des grands axes. Le rythme de chacun décide de l’heure de notre passage.',
      items: [
        { t: 'Commerces de bouche', x: 'Une file près d’un sac de farine se traite après la fermeture. Le gel reste éloigné des plans de travail et des denrées. L’attestation complète votre dossier d’hygiène au titre du règlement (CE) 852/2004.' },
        { t: 'Hôtels', x: 'Nous contrôlons la chambre signalée, ses voisines et l’office du même étage. L’appât ne dégageant aucun brouillard, l’étage peut continuer à recevoir.' },
        { t: 'Bureaux', x: 'La cuisine commune, les jardinières et les tiroirs à goûter sont inspectés hors des heures de travail. Un court message aux équipes évite qu’un nettoyage trop zélé n’enlève l’appât.' },
        { t: 'Bailleurs et syndics', x: 'Envoyez-nous la liste des logements touchés, étage par étage. Nous proposons un traitement et un devis pour la colonne ou le bâtiment, avec un seul interlocuteur du début au contrôle.' },
      ],
    },
    prevention: {
      titre: 'Pavillon ou appartement colombien : cinq habitudes qui tiennent les fourmis dehors',
      items: [
        { t: 'Surveiller le raccord', x: 'Entre la maison et son extension, un joint craquelé se refait facilement et ferme une entrée discrète.' },
        { t: 'Garder le bois hors de terre', x: 'Une cale ou un pied métallique sous chaque poteau évite l’humidité permanente à la base.' },
        { t: 'Libérer le pied du mur', x: 'Sans plante, sans paillage ni pot contre la façade, une file se voit dès le premier jour.' },
        { t: 'Fermer les graines', x: 'Au garage comme dans l’abri, une boîte rigide remplace avantageusement le sac ouvert.' },
        { t: 'Parler au voisin', x: 'Deux jardins contrôlés le même week-end valent mieux que deux traitements décalés.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Colombes (92700) : la société de désinsectisation à joindre soirs et week-ends',
      paras: [
        'Un essaim d’ailés dans une chambre, une file dans le lit d’un bébé, une réserve de boulangerie envahie avant l’ouverture : ces situations sont de vraies **urgences**. Composez le **07 68 07 72 19**, tous les jours de la semaine, soirée incluse.',
        'Dites-nous s’il s’agit d’un pavillon ou d’un étage, puis envoyez la photo. En attendant, éloignez le lit du mur, enfermez les aliments et gardez les animaux hors de la pièce. Une fourmilière dans la pelouse, elle, peut attendre : ce n’est pas une urgence, et peut-être même pas un problème.',
      ],
    },
    mairieNote: 'Une fourmilière dans un square, un parc ou sur un trottoir de Colombes se signale à la mairie, si elle gêne vraiment. Dans un logement loué, prévenez le propriétaire ou le bailleur par écrit. Entre deux pavillons, commencez par en parler de vive voix, puis confirmez par un message daté.',
  },
}

export default fiche
