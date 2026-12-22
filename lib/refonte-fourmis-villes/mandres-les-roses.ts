// Fourmis à Mandres-les-Roses (94520) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94047 : 4 922 habitants, 3,37 km², 1 463 hab/km²) ; extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/mandres-les-roses.txt complété par l’article complet (maquettes/outils/derat-blocs/wiki/mandres-les-roses.txt) :
// environ 25 km au sud-est de Paris, plateau de Brie, territoire encore aux deux tiers rural, centre à 90 m, de 39 m (Yerres) à 97 m
// (limite de Santeny), zone de transition entre banlieue et plaines de Seine-et-Marne, bus (ligne 23 du réseau Pays Briard depuis Créteil
// et Boissy-Saint-Léger, lignes C, M et S depuis Brunoy), climat (station sur la commune : 11,9 °C et 698,3 mm sur 1991-2020 ;
// 11,3 °C et 660 mm sur 1971-2000), toponymie (mandre : étable, bergerie), menhir du Gros Grès sur la place du monument aux morts
// (ancien carrefour du Gros Grès), cartulaire de 1117, coteau de l’Yerres et plaine des Vinots, cours dont les travées regroupaient les
// maisons bordées de jardins, paroisse de 1475 (Bout-d’en-Bas et Bout-d’en-Haut), village ravagé en 1652, première activité horticole,
// ferme des Tours Grises dite de Monsieur (bien national en 1791, abandonnée après 1962, sauvée, opération de 1980), cahier de doléances
// de 1789 (pigeons), roses en plein champ dès les années 1860, gare de Mandres (1876-1953, aujourd’hui logement privé, voie ferrée
// devenue chemin pédestre et cyclable), serres vitrées et chauffées dès les années 1930, lotissements horticoles et maraîchers Rosebrie
// et Roseval, trois établissements scolaires (maternelle, élémentaire, collège), monuments (église Saint-Thibault, mûrier des Charmilles
// planté en 1606, cours, puits, ancienne mairie-école devenue médiathèque, parc Beauséjour et sa demeure).
// Voisines : infobox « Communes limitrophes » de l’article complet (Santeny, Servon, Périgny, Boussy-Saint-Antoine, Épinay-sous-Sénart,
// Brunoy, Villecresnes) ; liens vers Santeny, Périgny et Villecresnes (pages fourmis existantes), les autres sans lien.
// Pas de page département fourmis : aucun lien /fourmis/val-de-marne.
// Photos : cour du Pressoir, ancienne gare, demeure du parc Beauséjour, sentier des Sources-des-Vinots, monument aux morts (aucune n’est
// utilisée sur les pages chenilles ou cafards de Mandres-les-Roses ; fichiers Commons tous différents).
// Écartés par prudence : personnes nommées (seigneurs, prince, famille de négociants, préfet, personnalités, auteur de l’ouvrage cité,
// noms des écoles portant un nom de personne, propriétaire de la demeure du parc Beauséjour), société immobilière de 1962 et association
// de sauvegarde, hôpital auxiliaire de 1914-1918, congrès d’espéranto, part de logements (absente de l’article), commerces actuels.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94047', 'Mandres-les-Roses')
const WIKI_MR = wiki('Mandres-les-Roses', 'plateau de Brie, territoire aux deux tiers rural, relief, bus, climat et station de Mandres, toponymie, Gros Grès, cours anciennes, coteau de l’Yerres et plaine des Vinots, ferme de Monsieur, roses, gare, serres, Rosebrie et Roseval, écoles, monuments, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Des roses cultivées en plein champ dès les années 1860, des serres chauffées à partir des années 1930, des cours pavées serrées autour de l’église Saint-Thibault : Mandres-les-Roses garde, selon Wikipédia, un territoire encore rural aux deux tiers. Ici, la fourmi qui s’invite dans une cuisine sort en règle générale d’un massif, d’un pot ou d’un vieux mur ; nous remontons sa trace jusqu’au nid avant de nourrir la colonie d’un appât qui atteindra sa reine.',
  societe: {
    titre: 'Société de désinsectisation à Mandres-les-Roses (94520) : fourmis des cours, des massifs et des fermes briardes',
    paras: [
      'Selon geo.api.gouv.fr, **4 922 Mandrions** vivent sur **3,37 km²**, ce qui donne **1 463 habitants au km²**. Wikipédia situe le village sur le **plateau de Brie**, à quelque 25 km au sud-est de Paris, à la charnière entre la banlieue urbanisée (Brunoy, Yerres, Boissy-Saint-Léger) et les grandes cultures seine-et-marnaises. Du bord de l’**Yerres** (39 m) à la limite de Santeny (97 m), le relief encadre un centre perché vers 90 m.',
      'Pour notre **société de désinsectisation**, ce paysage de champs, de serres et de jardins clos change la donne. Les colonies vivent d’abord dehors : sous les pavés d’une cour, au pied d’un rosier, dans la terre d’une jardinière ou entre les pierres d’un mur de clôture. Elles n’entrent dans une maison que par un défaut, seuil fendu, joint creusé ou bois pourri, et c’est ce défaut que nous cherchons avant de poser le moindre gel. La pharaon, fourmi des bâtiments chauffés, ne se pose en question que dans un logement collectif ou un établissement tenu au chaud.',
      'Depuis **Saint-Maurice**, nos véhicules montent chaque jour jusqu’au plateau briard, y compris le dimanche et en soirée. Mandres-les-Roses a aussi ses pages pour les [souris](/souris/mandres-les-roses), les [puces](/puces/mandres-les-roses), les [anthrènes](/anthrenes/mandres-les-roses) et les [frelons](/destruction-nid-frelon/mandres-les-roses) ; pour un encombrement extrême, voyez le [nettoyage Diogène](/nettoyage-diogene/mandres-les-roses), et pour les rats, notre [dératisation à Mandres-les-Roses](/deratisation/mandres-les-roses).',
    ],
  },
  chiffres: [
    { valeur: 'deux tiers', texte: 'du territoire de Mandres-les-Roses restent ruraux, d’après Wikipédia. Champs, serres et jardins entourent les maisons : les fourmis qui y vivent n’ont rien à se reprocher tant qu’elles ne franchissent pas un seuil.', source: WIKI_MR },
    { valeur: '39 à 97 m', texte: 'd’altitude entre les rives de l’Yerres et la limite de Santeny (Wikipédia). Sur un coteau, une maison en contrebas garde un sous-sol plus frais où un bois humide peut attirer la charpentière.', source: WIKI_MR },
    { valeur: '5 000 à 15 000', texte: 'fourmis dans une colonie de Lasius niger, la fourmi noire des jardins, selon la saison. Sous une seule dalle de cour, c’est toute une population qui se renouvelle autour de sa reine.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'pour constater une nette baisse après la pose d’un appât, indique l’université de Californie ; il faut parfois des semaines pour éteindre le nid entier, d’où l’intérêt d’un contrôle après le traitement.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Mandres-les-Roses : de la cour pavée à l’ancienne voie ferrée, cinq lieux à part',
    intro: 'Wikipédia raconte qu’au Moyen Âge la mise en culture des terres humides vers Santeny, Servon et Périgny attira de nouveaux venus, installés dans des **cours** dont les travées réunissaient les maisons, bordées de jardins cultivés. Le village s’est ensuite constitué en paroisse vers 1475, en unissant le Bout-d’en-Bas et le Bout-d’en-Haut. De ce passé restent des lieux très différents les uns des autres, que nous abordons chacun à sa manière.',
    zones: [
      {
        nom: 'Les cours anciennes : la cour du Pressoir',
        texte: 'Allée pavée, pots de fleurs alignés, boîtes aux lettres groupées, auvent de bois : la cour du Pressoir montre ce que Wikipédia décrit pour le vieux Mandres, des maisons serrées autour d’un espace partagé. Dans ce décor, une colonie de fourmis noires peut nicher sous un pavé descellé ou dans la terre d’une jardinière, puis visiter plusieurs cuisines à la fois. Le traitement gagne alors à être organisé entre voisins, faute de quoi la file change simplement de porte. Quant à l’auvent, il ne concerne la charpentière que si ses poteaux prennent l’eau.',
        photo: photoVille('mandres-les-roses', 'cour-du-pressoir.jpg', 'Une cour ancienne de Mandres-les-Roses : allée pavée, pots de fleurs, boîtes aux lettres et auvent en bois', 'La **cour du Pressoir**, ses pavés et ses pots fleuris : une colonie installée là peut desservir plusieurs maisons de la cour.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_Pressoir_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'L’ancienne gare et la voie devenue chemin',
        texte: 'Ouverte en 1876, la gare de Mandres a vu passer le train qui emportait les roses vers les Halles de Paris ; fermée en 1953, elle sert aujourd’hui de logement privé, et l’ancienne voie a été convertie en chemin pour piétons et cyclistes, rapporte Wikipédia. Une emprise ferroviaire reconvertie, c’est un long ruban de talus, d’herbes et d’arbustes en fleurs. Les colonies y prospèrent loin des maisons ; ce sont les jardins qui touchent ce corridor vert qui doivent surveiller leurs seuils et leurs façades au printemps.',
        photo: photoVille('mandres-les-roses', 'ancienne-gare.jpg', 'Ancienne gare de Mandres-les-Roses, façade à oculus, toits de tuiles et arbustes en fleurs', 'L’**ancienne gare** et ses arbustes en fleurs : le long de l’ex-voie ferrée, les fourmis du sol vivent dehors, à surveiller seulement quand elles approchent des maisons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Mandres_-_Mandres-les-Roses_(FR94)_-_2022-05-22_-_2.jpg'),
      },
      {
        nom: 'Le parc Beauséjour et sa demeure',
        texte: 'Wikipédia range le **parc Beauséjour** et sa demeure parmi les lieux notables de la commune, au côté de l’église Saint-Thibault et du mûrier des Charmilles planté en 1606. Une grande maison ancienne entourée d’arbres pose deux questions face aux fourmis : ses menuiseries, planchers et appuis de fenêtres restent-ils secs, et ses soubassements laissent-ils passer une file venue du parc ? Un bois sain n’intéresse pas la charpentière ; un appui pourri par une gouttière défaillante, si. Nous regardons d’abord l’eau, ensuite le bois.',
        photo: photoVille('mandres-les-roses', 'beausejour.jpg', 'La demeure du parc Beauséjour à Mandres-les-Roses', 'La **demeure du parc Beauséjour** : sur une maison de cet âge, menuiseries et appuis de fenêtres exposés à la pluie sont les premiers points examinés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Beaus%C3%A9jour_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Haies épaisses : le sentier des Sources-des-Vinots',
        texte: 'Son nom renvoie aux Vinots ; Wikipédia mentionne une **plaine des Vinots** que des ermites, installés près de l’église, auraient mise en valeur avec le coteau de l’Yerres. Le sentier file aujourd’hui entre deux haies épaisses. Pour les fourmis, une haie dense est un abri parfait, et une haie plaquée contre une maison devient une passerelle jusqu’aux fenêtres. L’université de Californie conseille d’écarter feuillages et paillis des murs : un simple vide d’une main entre la végétation et la façade coupe déjà bien des chemins.',
        photo: photoVille('mandres-les-roses', 'derat-sentier-des-sources-des-vinots.jpg', 'Sentier des Sources-des-Vinots entre deux haies épaisses à Mandres-les-Roses', 'Le **sentier des Sources-des-Vinots** entre ses haies : un refuge pour les colonies, qui devient un pont vers la maison si la haie touche la façade.', 'Chabe01 (plaque floutée)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Sources_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'L’ancien carrefour du Gros Grès : le monument aux morts',
        texte: 'Un menhir appelé le **Gros Grès** se dressait autrefois sur la place du monument aux morts, que l’on nommait alors carrefour du Gros Grès, indique Wikipédia. La pierre a disparu ; restent des massifs fleuris et des arbres taillés. Ce type d’aménagement, terre meuble, bordures, paillis, convient aux fourmis noires comme aux Tetramorium des dallages. Pour un espace public, la règle est la même que chez un particulier : on ne traite que si une colonie gêne, et on le fait au gel, loin des passants.',
        photo: photoVille('mandres-les-roses', 'monument-aux-morts.jpg', 'Monument aux morts de Mandres-les-Roses entre des massifs de fleurs et des arbres taillés', 'Le **monument aux morts**, sur l’ancien carrefour du Gros Grès : massifs et bordures abritent des fourmis que l’on ne combat qu’en cas de gêne réelle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Monument_Morts_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Mandres-les-Roses : identifier l’espèce avant tout traitement',
    intro: 'Rosiers, potagers, cours pavées, granges : le village offre des abris à plusieurs fourmis qui n’ont ni le même régime ni le même nid. Le bon gel dépend de ce diagnostic. Posez une règle graduée ou une allumette à côté de l’insecte, faites une photo nette, et rapprochez-la des quatre descriptions qui suivent.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Ouvrière sombre de **3 à 5 mm**, elle forme des sociétés de **5 000 à 15 000** membres au gré des saisons. Sa reine peut vivre une vingtaine d’années, et l’on a vu en laboratoire une longévité de 28 ans et 8 mois. Le nid se cache sous une dalle, au pied d’un rosier, dans un pot ou un vieux mur ; les éclaireuses repèrent ensuite le sucre d’une cuisine et y tracent une route. Dans une maison à jardin du plateau briard, c’est par elle que commence notre enquête.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans une cour mandrionne, elle niche sous les pavés ou dans les jardinières avant de viser les cuisines.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Ses ouvrières, longues de **1,5 à 2,5 mm**, ont la teinte d’une paille très claire, et elle n’a aucune vie au jardin : elle habite en permanence les **bâtiments chauffés** (immeubles, hôpitaux, résidences), dans les doublages, les gaines et autour des canalisations. Dans un village de maisons comme Mandres, on la soupçonne surtout dans un logement collectif ou un établissement chauffé toute l’année. L’aérosol n’atteint que les ouvrières visibles ; un appât accepté, partagé jusqu’aux reines, vient à bout de la colonie.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : à Mandres-les-Roses, elle ne sort pas des massifs mais d’un bâtiment chauffé en permanence.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'On la reconnaît à son gabarit : l’ouvrière fait **7 à 15 mm**, la reine environ **19 mm**. Elle aménage ses galeries dans un bois **humide ou déjà abîmé** : poteau d’auvent, poutre de grange, linteau, plancher de véranda. Les ailés prennent leur envol surtout en **mai-juin**, quelques-uns jusqu’en août. Une sciure fine qui se reforme au pied d’une pièce de bois trahit son travail.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une ferme ou une maison ancienne de Mandres, elle trahit une infiltration dans le bois.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite fourmi **brun foncé**, Tetramorium occupe les **pelouses**, les **dalles** et les **pavés**. Dans les cours et les allées du village, elle trouve donc de quoi s’installer sans jamais gêner. Elle ne devient un sujet qu’en passant sous une porte-fenêtre ou par un seuil fissuré.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, la **fourmi des gazons** : chez elle entre les pavés des cours, elle ne se traite qu’au seuil de la maison.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Mandres-les-Roses : roses, serres et printemps secs',
    paras: [
      'Dans les années 1860, rapporte Wikipédia, des descendants de vignerons se mirent à cultiver la rose en plein champ ; les fleurs coupées partaient vers les Halles de Paris. Dans les années 1930 apparaissent des serres vitrées chauffées ; plus tard, deux lotissements voués à l’horticulture et au maraîchage, **Rosebrie** et **Roseval**, sont tracés sur des terres de culture. Pour un exploitant, une colonie de fourmis devient un sujet lorsqu’elle gagne un local de conditionnement, un bureau ou un logement attenant : nous y intervenons hors des heures de travail.',
      'Une station Météo-France est installée sur la commune. Wikipédia y relève **11,9 °C** de moyenne annuelle et **698,3 mm** de pluie sur 1991-2020, contre 11,3 °C et 660 mm sur 1971-2000. Le climat est classé **océanique altéré**, printemps sec, hiver froid. Les colonies du jardin dorment l’hiver et repartent dès les premières journées tièdes ; avril et mai nous apportent ainsi les premiers clichés de files dans les cuisines.',
      'La **ferme des Tours Grises**, dite de Monsieur, a connu bien des vies : déclarée bien national en 1791, abandonnée après 1962, dégradée, puis sauvée et retenue en 1980 parmi les opérations de l’Année du patrimoine. Ses bâtiments accueillent la municipalité. Une charpente ou une grange de cet âge n’attire la charpentière que si l’eau s’y infiltre : l’université du Kentucky rappelle que cette fourmi recherche le bois mouillé ou altéré, et la sciure est le signe qui doit alerter.',
      'Au jardin, les fourmis travaillent pour vous : elles aèrent la terre et décomposent les débris, souligne l’université du Kentucky, qui conseille de ne pas les combattre tant qu’elles restent dehors sans abîmer quoi que ce soit. Nous partageons ce point de vue. Une fourmilière au pied d’un rosier n’appelle aucun produit ; une colonne qui traverse le carrelage de la cuisine, oui. Pour comprendre comment vit une colonie, lisez [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Mandres-les-Roses (94520) : comment nous procédons',
    etapes: [
      { t: 'Diagnostic sur image', x: 'Vous nous adressez sur WhatsApp une photo nette de l’insecte, avec un objet de taille connue, et nous dites où il passe : plan de travail, salle d’eau, cour, véranda. La silhouette et la teinte permettent en règle générale de nommer l’espèce. Le montant vous est donné à l’avance : **120 € TTC** au minimum pour un appartement ; maison, jardin, cour commune ou local horticole sur devis ([grille des tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Remonter la file', x: 'Le technicien suit les ouvrières jusqu’à leur porte d’entrée : joint de carrelage, plinthe, gaine électrique, seuil de porte-fenêtre. Dans une maison mandrionne, la piste se prolonge presque à chaque fois dehors, vers un pavé, une jardinière, un mur de clôture ou un abri de bois, où nous localisons la fourmilière quand elle est accessible.' },
      { t: 'Appât et nid', x: 'Le **gel appât professionnel**, sélectionné pour l’espèce, est déposé en petits points sur le chemin des ouvrières, qui le ramènent au nid et en nourrissent couvain et reine. C’est ce partage qui conduit à l’élimination de la colonie. Un nid atteignable, en terre ou dans un bois, reçoit en complément un traitement ciblé. Nos techniciens sont certifiés **Certibiocide**.' },
      { t: 'Colmater, contrôler, garantir', x: 'Nous bouchons les accès repérés, ou vous les montrons s’ils relèvent de travaux. Le résultat est en général visible sous **48 h**, alors que la disparition de tout le nid peut demander des semaines. Nous repassons vérifier et, si besoin, effectuons un second passage. Douze mois de **garantie** couvrent le traitement, attesté par un document destiné au bailleur, à la copropriété ou au contrôle sanitaire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Mandres-les-Roses (94520) : cinq cas tirés de la vie du village',
    cas: [
      { t: 'Une cour partagée où toutes les cuisines sont visitées', x: 'Trois maisons d’une même cour voient passer des fourmis noires venues d’un nid sous les pavés. Traiter une seule cuisine ne ferait que déplacer la file. Nous proposons un passage commun, gel posé à chaque entrée et au départ de la piste, puis le rejointoiement des pavés descellés.' },
      { t: 'Une grange dont une poutre perd sa sciure', x: 'Dans une dépendance ancienne, une poutre posée près d’une gouttière percée laisse tomber de la sciure, et de grosses fourmis sombres y circulent. Le traitement vise les galeries de la charpentière ; nous signalons la gouttière à réparer et la pièce à changer si elle est trop atteinte.' },
      { t: 'Un rosier au pied de la façade', x: 'Un massif de rosiers collé au mur abrite une fourmilière, et les ouvrières montent jusqu’à la fenêtre de la cuisine. Traitement au gel sur le rebord, joint de fenêtre refait, et conseil d’écarter le paillis du soubassement : la colonie du massif peut rester, la route vers l’intérieur est coupée.' },
      { t: 'Un local horticole envahi', x: 'Dans le bureau attenant à une exploitation, des fourmis apparaissent autour d’un point d’eau et d’une machine à café. Intervention en dehors des heures d’activité, gel placé hors des zones de travail, et note écrite pour l’exploitant.' },
      { t: 'Des fourmis claires dans un logement chauffé', x: 'Dans un petit collectif, de minuscules fourmis jaune pâle sortent d’une plinthe de salle de bains en plein mois de janvier. Profil de la pharaon : nous travaillons exclusivement au gel et prévenons le propriétaire si d’autres logements sont concernés.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Mandres-les-Roses : à qui revient la facture ?',
    paras: [
      'En location, un logement doit être **décent** : la loi du 6 juillet 1989 le prévoit dans son article 6, et service-public.fr y rattache l’absence d’animaux nuisibles et de parasites. Une colonie qui précède la signature du bail, ou entretenue par un défaut de la maison (bois pourri, mur fissuré, seuil abîmé), relève donc en principe du **bailleur**. Écrivez-lui en joignant des photos datées.',
      'Une infestation apparue en cours de location et limitée à votre logement est en général à la charge du locataire, comme le reste de l’entretien. Dans une cour commune ou un petit immeuble, c’est au **syndic**, au **bailleur** ou aux copropriétaires de s’entendre sur un traitement global ; les frais liés aux parties communes entrent dans les charges récupérables.',
      'Propriétaire occupant, vous assumez seul la dépense. Une boutique alimentaire ou une exploitation qui conditionne des produits doit pouvoir montrer qu’elle maîtrise les nuisibles, comme l’impose le règlement (CE) 852/2004 aux exploitants alimentaires : notre rapport nomme l’espèce, situe les zones de traitement et recense les passages obturés. Pour le détail des cas, voyez [location, copropriété : qui paie contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À partir de quel prix traitez-vous les fourmis à Mandres-les-Roses ?', a: 'Un appartement démarre à **120 € TTC**. Les maisons avec jardin, les cours communes et les locaux professionnels sont chiffrés sur devis gratuit, établi d’après vos photos ([tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'Nous vivons dans une cour ancienne avec plusieurs voisins : faut-il traiter ensemble ?', a: 'C’est préférable. Une colonie logée sous les pavés d’une cour dessert plusieurs maisons ; traiter une seule cuisine pousse la file vers la porte d’à côté. Un passage groupé, avec gel à chaque entrée, donne un résultat durable.' },
    { q: 'Mes rosiers sont pleins de fourmis : faut-il les traiter ?', a: 'Pas tant qu’elles restent au jardin, où elles aèrent la terre selon l’université du Kentucky. Si elles montent le long de la façade jusqu’à une fenêtre, écartez le massif et le paillis du mur ; un traitement du point d’entrée suffit ensuite.' },
    { q: 'Notre maison est sur le coteau de l’Yerres, avec un sous-sol : la charpentière peut-elle s’y installer ?', a: 'Seulement si un bois y reste humide : escalier, huisserie, étagère contre un mur qui suinte. Ventilez, réglez l’infiltration, puis guettez la sciure ; si elle réapparaît, envoyez-nous une photo.' },
    { q: 'J’ai une grange ou un ancien bâtiment de ferme : que surveiller ?', a: 'Les poutres et poteaux proches d’une gouttière, d’une toiture abîmée ou d’un sol humide. La charpentière ne creuse que le bois mouillé ou altéré ; supprimer l’eau est la moitié du traitement.' },
    { q: 'Je suis horticulteur à Mandres-les-Roses : intervenez-vous dans les locaux d’une exploitation ?', a: 'Oui, dans les bureaux, locaux de conditionnement et logements attenants. Nous passons hors des heures de travail, plaçons le gel loin des zones de production et laissons une attestation écrite.' },
    { q: 'Mon jardin longe l’ancienne voie ferrée devenue chemin : les fourmis viennent-elles de là ?', a: 'Les talus d’un corridor vert abritent des colonies, comme n’importe quel jardin. Peu importe leur origine : nous trouvons par où elles entrent chez vous, concentrons le traitement sur ce passage et vous montrons quoi calfeutrer.' },
    { q: 'Les haies du sentier touchent notre pignon : est-ce un problème ?', a: 'Oui, une haie collée au mur sert d’échelle. L’université de Californie recommande d’éloigner la végétation des façades ; une taille qui laisse un espace libre réduit nettement les passages vers les fenêtres.' },
    { q: 'Les écoles et le collège de la commune peuvent-ils vous solliciter ?', a: 'Oui. Mandres-les-Roses compte une école maternelle, une école élémentaire et un collège. Le traitement se fait hors temps scolaire, sans pulvérisation, avec un gel hors de portée, et remettons un compte rendu.' },
    { q: 'Venez-vous en urgence un dimanche à Mandres-les-Roses ?', a: 'Oui, notre équipe tourne le week-end et les soirs. Une colonne dans une chambre d’enfant ou une sortie d’ailés dans la maison passe en tête de liste ; le **07 68 07 72 19** et WhatsApp répondent tous les jours. Une **urgence** de commerce avant inspection suit le même circuit.' },
    { q: 'Pourquoi les produits du commerce n’ont-ils pas suffi ?', a: 'Un spray tue les ouvrières qu’il touche, jamais le nid, note l’université de Californie, et l’université du Kentucky rappelle que les fumigènes n’atteignent pas les insectes cachés. La reine continue donc de pondre. Pire, un produit répandu sur la piste détourne les fourmis du gel que nous posons ensuite.' },
    { q: 'Après votre venue, combien de jours avant une cuisine sans fourmis ?', a: 'Moins de fourmis sous **48 h** en général. Avec un appât, la baisse devient nette en 5 à 10 jours d’après l’université de Californie, et parfois plusieurs semaines pour le nid entier, d’où notre visite de contrôle.' },
    { q: 'Quelles consignes suivre une fois le gel posé ?', a: 'Ne touchez pas aux gouttes, ne nettoyez pas le trajet et n’utilisez aucun insecticide. Enfermez sucre, confitures, fruits et nourriture des animaux : les ouvrières doivent se rabattre sur l’appât.' },
    { q: 'Avec un jeune enfant ou un animal, comment posez-vous le gel ?', a: 'En quantités infimes, glissé au fond d’une fente, sous un meuble lourd ou dans une station close que ni l’enfant ni l’animal ne peut ouvrir. Signalez-nous l’enfant ou l’animal dès le premier contact : nous en tenons compte et vous montrons chaque emplacement.' },
    { q: 'Grosse fourmi noire ou petite fourmi brune : comment savoir à qui j’ai affaire ?', a: 'Une grosse fourmi noire de plus de 7 mm près d’un bois évoque la charpentière, qui signale une humidité à corriger. Une petite brune entre les pavés est en général Tetramorium, sans conséquence pour la maison tant qu’elle reste dehors. Comparez les photos sur notre page [espèces de fourmis](/fourmis).' },
    { q: 'Des fourmis volantes sortent d’une plinthe : que faire ?', a: 'Si l’essaimage a lieu dans la maison, un nid s’y trouve. Recueillez quelques individus, prenez une photo et vérifiez avec notre [outil d’identification](/identifier-nuisible), puis envoyez-nous l’image pour un avis.' },
    { q: 'Que garantit votre intervention ?', a: 'Pendant douze mois, toute réapparition de l’espèce traitée dans les pièces concernées nous fait revenir compléter le traitement. Il faut simplement ne pas avoir pulvérisé d’insecticide sur le gel et nous prévenir rapidement.' },
    { q: 'Votre traitement est-il compatible avec un potager ?', a: 'Oui : nous ne traitons pas le potager lui-même, où les fourmis sont utiles. Le gel se place à l’entrée de la maison ou dans le nid quand il est accessible, à l’écart des cultures.' },
    { q: 'Couvrez-vous les communes autour de Mandres-les-Roses ?', a: 'Oui. Nous intervenons à [Santeny](/fourmis/santeny), à [Périgny](/fourmis/perigny) et à [Villecresnes](/fourmis/villecresnes), dans le Val-de-Marne, ainsi qu’à Servon en Seine-et-Marne et à Brunoy, Boussy-Saint-Antoine et Épinay-sous-Sénart en Essonne, toutes limitrophes. Le détail de la méthode est sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Comment recevoir un devis pour des fourmis à Mandres-les-Roses ?', a: 'Prenez en photo la fourmi et l’endroit où elle passe, puis envoyez-la par WhatsApp ; le **07 68 07 72 19** fonctionne aussi. Le devis écrit suit l’identification ; il est gratuit et vous laisse libre.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_MR,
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
      titre: 'Se débarrasser des fourmis à Mandres-les-Roses (94520) : 7 repères',
      points: [
        '**Coût** : 120 € TTC minimum en appartement ; maison, cour ou local horticole sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Quatre suspectes** : fourmi noire des cours et des massifs, pharaon des bâtiments chauffés, charpentière des bois mouillés, Tetramorium des pavés.',
        '**La piste avant le produit** : tant que l’entrée n’est pas trouvée, rien ne se pose.',
        '**L’appât jusqu’à la reine** : un gel professionnel accordé à l’espèce, partagé dans tout le nid.',
        '**Aucun aérosol** avant notre venue, il protège le nid et gâche l’appât.',
        '**Garantie de douze mois**, attestation remise sur demande au propriétaire, au syndic ou à un inspecteur.',
        '**7j/7**, soir compris, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Tailles, durée de vie des reines, délais d’action des appâts : ces données proviennent des universités et encyclopédies listées plus bas. Pour comprendre le cycle d’une colonie, de l’essaimage à la fondation, parcourez [le cycle de vie des fourmis expliqué](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Insecte non identifié ? Notre [guide d’identification](/identifier-nuisible) aide à le reconnaître, et notre page [traitement des fourmis](/services/fourmis) décrit chaque étape de l’intervention.',
    methodes: {
      titre: 'Gel, nid, joints, végétation : notre traitement anti-fourmis à Mandres-les-Roses',
      intro: 'Colonie sous une cour pavée, charpentière dans une grange, pharaon dans un logement chauffé : à Mandres, nous adaptons la méthode à chaque cas.',
      items: [
        { t: 'Un gel adapté', x: 'Sucre pour l’une, protéines pour l’autre, et des goûts qui varient selon le mois. Le gel retenu est déposé en points discrets sur la piste ; les ouvrières le livrent au couvain et à la reine.' },
        { t: 'Le nid quand il est accessible', x: 'Sous un pavé, au pied d’un rosier ou dans une poutre, notre technicien **Certibiocide** traite directement la fourmilière accessible, en appui du gel. Pour la charpentière, ce sont ses galeries qu’il cible.' },
        { t: 'Les passages refermés', x: 'Une fois la piste remontée jusqu’à l’entrée, l’université du Kentucky recommande de calfeutrer seuils, fenêtres et traversées de tuyaux ou de câbles. Nous dressons cette liste avec vous.' },
        { t: 'Massifs, haies et eau', x: 'Un paillis éloigné du mur, une haie taillée à distance, une gouttière réparée : l’université de Californie conseille de dégager les façades, et un bois sec ne retient plus la charpentière.' },
        { t: 'À proscrire', x: 'Vaporiser la piste en plein travail du gel, ou enfumer une pièce sans toucher le nid : ils offrent quelques jours de répit, puis la colonie emprunte une autre voie.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Mandres-les-Roses : pourquoi faire appel à notre société de désinsectisation',
      items: [
        { t: 'Le prix annoncé', x: 'Appartement dès 120 € TTC ; maison, cour ou local chiffrés gratuitement par écrit.' },
        { t: 'Une identification soignée', x: 'Chaque espèce a son appât : nous la nommons avant de traiter.' },
        { t: 'La reine en ligne de mire', x: 'Notre but reste l’élimination de la colonie entière, reine comprise.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits autorisés, petites quantités placées hors de portée.' },
        { t: 'Des conseils pour la maison', x: 'Pavés, haies, gouttières : vous saurez pourquoi la colonie est entrée.' },
        { t: 'Un suivi assuré', x: 'Depuis Saint-Maurice, nous revenons contrôler jusque sur le plateau briard.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Mandres-les-Roses : à faire, à éviter',
      faire: [
        'Fermer les boîtes de **sucre, céréales, biscuits**.',
        'Ranger la **nourriture des animaux** après chaque repas.',
        'Suivre la **colonne** jusqu’à sa fente d’entrée.',
        'Photographier une fourmi près d’une **allumette** ou d’une règle.',
        'Repérer d’éventuels tas de **sciure** ou des fourmis ailées.',
      ],
      eviter: [
        'Asperger les fourmis d’**insecticide**.',
        'Déclencher un **fumigène**.',
        'Récurer la piste à la **javel** juste avant notre arrivée.',
        'Multiplier les **appâts du commerce** dans la maison.',
        'Reboucher la **fente** avant notre diagnostic.',
      ],
      note: 'Fourmis sur le plan de travail ? Notre article [fourmis dans la cuisine : s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser) donne des gestes simples à adopter tout de suite.',
    },
    tarifsIntro: 'À Mandres-les-Roses, le prix d’un traitement anti-fourmis tient compte de l’espèce, de la taille du logement et des extérieurs à traiter (cour, jardin, véranda, dépendance). Envoyez-nous quelques photos pour un devis.',
    garantie: {
      titre: 'Fourmis revenues à Mandres-les-Roses : notre garantie',
      paras: [
        'Un retour tient en général à l’une de ces raisons : une colonie voisine a découvert un nouvel accès, une jeune reine de Camponotus s’est logée dans une poutre mouillée, ou une bombe employée prématurément a décimé les porteuses de gel.',
        '**Un an** durant, nous reprenons le traitement si la même fourmi refait surface dans les pièces traitées. Lorsque le nid se trouve chez un voisin de la cour ou dans des parties communes, notre compte rendu vous aide à obtenir un traitement commun.',
      ],
    },
    pros: {
      titre: 'Exploitations, écoles et logements de Mandres-les-Roses : un plan anti-fourmis pour les pros',
      intro: 'Exploitations horticoles, établissements scolaires, bailleurs, commerces : chaque intervention professionnelle s’accompagne d’un compte rendu.',
      items: [
        { t: 'Horticulture et maraîchage', x: 'Bureaux, locaux de conditionnement et logements attenants traités hors heures de travail, gel tenu loin des cultures.' },
        { t: 'Écoles et collège', x: 'Passage en l’absence des élèves, aucune pulvérisation, gel inaccessible, bilan écrit.' },
        { t: 'Bailleurs et copropriétés', x: 'Logements signalés et parties communes traités ensemble, sinon la pharaon change d’appartement.' },
        { t: 'Commerces et artisans', x: 'Notre exterminateur identifie l’espèce, intervient après la fermeture et vient en véhicule banalisé sur demande, attestation conforme au règlement (CE) 852/2004 pour l’alimentaire.' },
      ],
    },
    prevention: {
      titre: 'Mandres-les-Roses : garder les fourmis dehors',
      items: [
        { t: 'Rejointoyer', x: 'Pavés descellés, seuils fendus, bas de murs : un joint neuf ferme la voie aux éclaireuses.' },
        { t: 'Écarter', x: 'Rosiers, haies et paillis à bonne distance des façades.' },
        { t: 'Sécher', x: 'Gouttières, toitures de granges et auvents entretenus, bois pourri remplacé.' },
        { t: 'Ranger', x: 'Fruits, miettes, gamelles et poubelles fermées : rien à glaner pour les ouvrières.' },
        { t: 'Inspecter', x: 'Dès les premiers beaux jours, un tour de la cour, des seuils et des dépendances révèle une nouvelle piste.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Mandres-les-Roses (94520) : notre société de désinsectisation 7j/7',
      paras: [
        'Fourmis autour d’un berceau, ailés surgissant d’une plinthe, local alimentaire envahi avant une inspection : nous plaçons ces **urgences** devant le reste, dimanche et soirée compris.',
        'Le **07 68 07 72 19** ou un message WhatsApp illustré : tarif et heure d’arrivée vous sont indiqués sur-le-champ. Notre **exterminateur** quitte Saint-Maurice équipé contre chacune des quatre espèces, dans un véhicule neutre si vous préférez.',
      ],
    },
    mairieNote: 'À Mandres-les-Roses, des fourmis qui partent d’une cour commune ou des parties communes d’un immeuble concernent d’abord le bailleur ou la copropriété : prévenez-les par écrit. Sans effet de leur côté, et devant une hygiène qui se détériore, un signalement en mairie reste possible.',
  },
}

export default fiche
