// Puces dans le Val-d’Oise (95) : page département écrite le 24/12/2026. Fil conducteur : de la ville au village, maisons, jardins, forêts et portes restées fermées.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et 30 communes), Wikipédia (Val-d’Oise, puce du chat), universités du Kentucky et de Californie, NPIC.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, wiki, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('95', 'Val-d’Oise')
const INSEE_JOUY = { label: 'Insee, dossiers complets, Jouy-le-Moutier (95323) et Cergy (95127) : types de logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-95323' }
const COMMUNES = { label: 'Insee, dossiers complets par commune : logements et emménagements des villes du Val-d’Oise citées ici, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_DEP = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 183 communes du Val-d’Oise', url: 'https://geo.api.gouv.fr/departements/95/communes?fields=nom,code,population' }
const WIKI_95 = wiki('Val-d’Oise', 'Oise et Seine, vallée de Montmorency, plaine de France, Vexin français, bois et forêts')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Plus on s’éloigne des immeubles, plus la puce a de portes d’entrée : terrasse, garage, niche, grange, volets clos depuis l’automne. Dans le Val-d’Oise, un même département va du studio de Cergy à la maison de village du Vexin. Nous cherchons où dort l’animal, ce qui est resté fermé, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation dans le Val-d’Oise (95) : contre les puces, du studio à la maison de village',
    paras: [
      'Le Val-d’Oise réunit **183 communes** et **1 281 653 habitants** (Insee). À Sarcelles, plus de huit logements sur dix sont des appartements ; à Jouy-le-Moutier, plus de six sur dix sont des maisons. Entre les deux, il y a des vallées, des coteaux, des forêts et des villages. Une infestation de puces n’a pas la même allure quand elle tient dans trente mètres carrés ou quand elle commence dans une remise au fond du terrain.',
      'La base du problème reste pourtant la même. La fiche Wikipédia de la puce du chat place autour de **95 %** de la population dans l’habitat et 5 % sur l’animal. Le chien qui se gratte est donc un messager. Le **vétérinaire** s’occupe de lui ; notre **société de désinsectisation** s’occupe des sols, des tapis, des fauteuils et des recoins où les jeunes puces grandissent sans se montrer.',
      'Notre équipe est installée à Saint-Maurice, en [Val-de-Marne](/puces/val-de-marne), et intervient dans tout le 95, y compris le soir et le week-end. Pour une première idée de la marche à suivre, lisez [notre service contre les puces](/services/puces). Si votre visiteur creuse, grignote ou bourdonne, regardez plutôt [les autres services proposés dans le Val-d’Oise](/zones/val-d-oise).',
    ],
  },
  chiffres: [
    { valeur: '228 316', texte: 'maisons dans le Val-d’Oise, soit 41,8 % des logements. Plusieurs niveaux, un garage, une terrasse : la préparation s’étend au-delà du salon.', source: INSEE },
    { valeur: '8 587', texte: 'résidences secondaires et logements occasionnels. Quand on y revient après des semaines, des puces formées en silence peuvent profiter du retour.', source: INSEE },
    { valeur: '67,4 % et 15,8 %', texte: 'de maisons : Jouy-le-Moutier d’un côté, Cergy de l’autre. Deux communes d’une même agglomération, deux façons de préparer un traitement.', source: INSEE_JOUY },
    { valeur: '12 mois', texte: 'au maximum pour une puce déjà formée qui attend au frais dans son cocon. Une maison fermée tout l’hiver n’est donc pas une maison assainie.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces dans le Val-d’Oise : sept étapes, de la ville dense au dernier village',
    intro: 'Suivez le trajet comme une promenade : on part des studios et des grands immeubles, on traverse les rues de pavillons, on longe la forêt et l’on arrive aux granges. À chaque étape, une question différente aide à remonter jusqu’aux puces et à préparer le traitement.',
    zones: [
      {
        nom: 'Cergy et Pontoise : on emménage, on repart, les cocons restent',
        texte: 'À **Cergy**, 16,3 % des ménages sont installés depuis moins de deux ans et 16,7 % des résidences principales ont une seule pièce. **Pontoise** suit de près, avec 15,1 % d’arrivées récentes. Étudiants, jeunes couples et familles se succèdent entre les mêmes murs. La question de cette étape est donc : qui vivait là avant, et avec quel animal ? Si le studio est resté vide l’été, faites un tour en chaussettes claires avant d’installer le lit. Un sol nu, bien éclairé, vous en apprendra plus que l’état des lieux.',
        photo: photoVille('cergy', 'axe-2020.jpg', 'La vue depuis le haut de l’Axe majeur de Cergy, les étangs, la passerelle rouge et les forêts jusqu’à l’horizon', 'Depuis **l’Axe majeur de Cergy**, les étangs puis les bois : en un regard, on passe de la ville étudiante à la campagne du 95.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Axe_Majeur_-_Cergy_(FR95)_-_2020-09-05_-_1.jpg'),
      },
      {
        nom: 'Sarcelles, Garges, Villiers-le-Bel, Gonesse : l’appartement et ses dessous',
        texte: 'Dans l’est urbain, l’immeuble domine : 82,8 % d’appartements à **Sarcelles**, 81,0 % à **Garges-lès-Gonesse**, 79,5 % à **Villiers-le-Bel**. **Gonesse** garde une maison sur trois. Question de l’étape : que se passe-t-il en dessous ? Un logement sans animal peut être piqué parce qu’un chat s’abrite à la cave ou que des souris y circulent. Descendez avec une lampe, regardez les box, puis parlez-en au gestionnaire. S’il n’y a rien en bas, revenez au tapis, au canapé et aux visiteurs récents : l’explication la plus simple est aussi la moins spectaculaire.',
        photo: photoVille('villiers-le-bel', 'boulevard-de-gaulle.jpg', 'Boulevard Charles-de-Gaulle à Villiers-le-Bel, résidence de brique derrière des arbres d’automne à gauche, pavillons et haies taillées à droite', 'Le **boulevard Charles-de-Gaulle**, à Villiers-le-Bel : la résidence à gauche, les pavillons à droite, et deux enquêtes différentes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Charles_Gaulle_-_Villiers-le-Bel_(FR95)_-_2023-11-19_-_1.jpg'),
      },
      {
        nom: 'D’Argenteuil à Herblay : la Seine en bas, les buttes en haut',
        texte: 'Entre le fleuve et les buttes, la ville se desserre peu à peu. **Argenteuil** et **Bezons** comptent environ sept logements sur dix en appartement, comme **Sannois** ; **Franconville** monte à 77,7 %. Puis la maison prend l’avantage à **Cormeilles-en-Parisis** (51,5 %) et à **Herblay-sur-Seine** (53,6 %), tandis que **Montigny-lès-Cormeilles** en garde 43,0 %. Question de l’étape : le chat sort-il ? Celui qui passe ses après-midi dehors visite des terrasses que vous ne voyez pas. Observez où il se couche en rentrant : c’est là que le traitement commence, avant l’étage et le garage.',
        photo: photoVille('franconville', 'avenue-marais.jpg', 'L’avenue des Marais à Franconville, pavillons aux toits de tuiles, haies taillées et colline boisée au fond', 'L’**avenue des Marais**, à Franconville : des pavillons, une butte boisée derrière. Le chat, lui, ne lit pas les limites de propriété.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Franconville_-_Avenue_des_Marais.jpg'),
      },
      {
        nom: 'La vallée de Montmorency : pavillons anciens, cours et petits immeubles',
        texte: '**Montmorency**, **Deuil-la-Barre**, **Soisy-sous-Montmorency**, **Montmagny** et **Eaubonne** ont chacune entre 33 et 42 % de maisons ; **Ermont** et **Saint-Gratien** sont plus collectives. Question de l’étape : quel âge a votre plancher, et que cache-t-il ? Une demeure rénovée peut conserver ses lames d’origine sous un revêtement récent. Un escalier recouvert de tapis, une chambre d’amis fermée, un sous-sol aménagé pour le chien : chaque ajout crée un bord de plus. Photographiez ces bords. Ils nous intéressent davantage que la façade.',
        photo: photoVille('soisy-sous-montmorency', 'chemin-beau-vallon.jpg', 'Le chemin du Beau Vallon à Soisy-sous-Montmorency, haie taillée très haute, clôtures couvertes de lierre et bois au fond', 'Le **chemin du Beau Vallon**, à Soisy-sous-Montmorency : une haute haie d’un côté, du lierre de l’autre, deux abris possibles pour un chat de passage.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Soisy-sous-Montmorency_-_Chemin_du_Beau_Vallon_01.jpg'),
      },
      {
        nom: 'Taverny, Saint-Leu, Domont, Saint-Brice : au retour de la forêt',
        texte: 'La forêt de Montmorency attire les marcheurs et leurs chiens. **Saint-Leu-la-Forêt** compte 56,0 % de maisons, **Domont** 47,0 %, **Taverny** 44,7 % et **Saint-Brice-sous-Forêt** 41,0 %. Question de l’étape : où va le chien à peine la porte franchie ? S’il traverse le salon pour rejoindre un lit, l’itinéraire à inspecter est tout tracé. La forêt n’est pas à traiter et la promenade n’est pas à supprimer. Une serviette près de l’entrée, un seul couchage et l’avis du vétérinaire aident à remettre de l’ordre dans ce retour quotidien.',
        photo: photoVille('taverny', 'allee-camp.jpg', 'Une allée forestière bordée d’arbres, allée du Camp de César, en forêt de Montmorency', 'L’**allée du Camp de César**, en forêt de Montmorency : la balade reste un plaisir, le contrôle se fait à la maison, sur le couchage.', 'Eric Bajart', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_du_Camp_de_Jules_C%C3%A9sar_(for%C3%AAt_de_Montmorency)_-_panoramio_-_Eric_Bajart.jpg'),
      },
      {
        nom: 'Vauréal, Jouy, Osny et les rives de l’Oise : une maison, plusieurs territoires',
        texte: '**Jouy-le-Moutier** atteint 67,4 % de maisons, **Vauréal** 61,6 %, **Osny** 59,0 %. Sur l’autre bord, **Éragny-sur-Oise** en compte 40,3 % et **Saint-Ouen-l’Aumône** 28,8 %. Question de l’étape : combien d’endroits l’animal considère-t-il comme à lui ? Le panier, le dessus du canapé, le tapis de la buanderie, un coussin au garage, un creux sous la terrasse. Faites-en la liste avec les enfants, qui connaissent parfois mieux que les parents les siestes du chat. Nous l’utilisons pour choisir les pièces et ne pas oublier l’annexe.',
        photo: photoVille('jouy-le-moutier', 'chemin-miettes.jpg', 'Promenade du chemin des Miettes bordée d’arbres, escalier de brique, arbre couvert de lierre et cabanon de jardin à Jouy-le-Moutier', 'Le **chemin des Miettes**, à Jouy-le-Moutier : un cabanon à droite, une maison à gauche. L’un et l’autre peuvent servir de chambre à un chat.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_des_Miettes_%C3%A0_Jouy-le-Moutier.jpg'),
      },
      {
        nom: 'Goussainville, la plaine de France et le Vexin : la grange compte autant que la chambre',
        texte: '**Goussainville**, où 57,9 % des logements sont des maisons, touche aux champs de la plaine de France. À l’autre bout du département, le **Vexin français** garde ses villages et ses fermes ; vers le nord, **Persan** et **Beaumont-sur-Oise** bordent la rivière. Question de la dernière étape : qu’est-ce qui n’a pas été ouvert depuis longtemps ? Une grange, un grenier, une maison de famille, une chambre du fond. Un chat sans maître peut y avoir élevé ses petits. Ouvrez en plein jour, ne remuez pas les vieux textiles à mains nues, et prenez une photo avant de vider.',
        photo: photoVille('goussainville', 'charretterie.jpg', 'Les communs des écuries du château de Goussainville, portes cintrées en bois, grange au toit de tuiles et anciennes voitures à cheval', 'Les **communs du château de Goussainville** : porches, grange et recoins. Dans une dépendance, on commence par regarder ce qui sert de litière.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Goussainville_(95),_%C3%A9curies_du_ch%C3%A2teau,_charretterie_et_grange,_vue_depuis_le_nord-est.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Du panier à la terrasse : repérer la puce à chacun de ses âges dans le 95',
    intro: 'Œuf, larve, cocon, adulte : chaque âge a son endroit. Wikipédia (en anglais) donne une répartition parlante : 50 % d’œufs, 35 % de larves, 10 % de cocons et 5 % d’adultes. Ce que l’on voit sauter est donc la plus petite part.',
    items: [
      {
        nom: 'L’adulte : sur l’animal, puis sur vos jambes',
        texte: 'Passez un peigne fin dans le pelage du chat ou du chien, au-dessus d’un papier humide. Des grains noirs qui laissent une auréole rouge sont des déjections de puces. L’insecte lui-même mesure **1 à 3 mm**, brun foncé et sans ailes. Si l’animal est un chien, ne cherchez pas forcément une « puce du chien » : celle du chat est trouvée dans plus de **90 %** des cas, sur les deux espèces.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat**, vue de côté : un corps mince, fait pour avancer entre les poils, à la ville comme à la ferme.' },
      },
      {
        nom: 'La larve : à l’ombre, près du couchage',
        texte: 'Elle a besoin d’obscurité et d’un peu d’humidité. Sous une terrasse, dans une niche ou au bord d’un panier, elle est mieux qu’au milieu de la pelouse : le soleil dessèche les jeunes puces, rappelle le NPIC. À l’intérieur, retournez le tapis et regardez son envers. Un fil blanc de quelques millimètres qui se replie quand on l’éclaire mérite une photo.',
        photo: { ...PH_LARVE, legende: 'La **larve** ne saute pas et ne pique pas : dans une niche ou un panier, elle grandit loin des regards.' },
      },
      {
        nom: 'Le cocon : dans la pièce que l’on n’ouvre plus',
        texte: 'Il s’accroche aux fibres et se couvre de débris. L’insecte qui l’occupe peut attendre des mois. Dans une chambre d’amis ou une maison de week-end, personne ne vient le réveiller, et tout semble en ordre. Le premier soir du retour, les adultes sortent. Examinez donc les plinthes d’une pièce fermée avec la même attention que celles du salon.',
        photo: { ...PH_COCONS, legende: 'Des **cocons au ras d’une plinthe** : dans une pièce inoccupée, ils peuvent passer inaperçus jusqu’à votre retour.' },
      },
      {
        nom: 'La piqûre : après la sieste, le jardin ou l’arrivée',
        texte: 'Une puce peut bondir à **33 cm** de distance et à 18 cm de haut environ. Le bas des jambes est donc sa cible la plus simple. Au jardin, d’autres petites bêtes piquent aussi en fin d’été : regardez si la gêne continue les jours où vous restez dedans. L’article [reconnaître une piqûre](/blog/piqures-punaise-puce-ou-moustique-difference) aide à comparer. Pour une réaction étendue, demandez l’avis d’un pharmacien ou d’un médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres attribuées à des puces** : demandez-vous où vous étiez assis, puis inspectez cet endroit.' },
      },
    ],
  },
  local: {
    titre: 'Maison fermée, maison ouverte : ce que le temps change aux puces du Val-d’Oise',
    paras: [
      '**La porte qu’on referme en septembre.** Une maison de famille, un logement entre deux locataires, un appartement dont l’occupant est parti plusieurs mois : l’absence a mille raisons. Le Val-d’Oise compte **33 049 logements vacants**, en plus des résidences occasionnelles. Privée de passages, une puce déjà formée peut rester dans son cocon. L’université du Kentucky signale que l’émergence peut être retardée dans un logement vide jusqu’à l’arrivée d’occupants. Attendre ne remplace donc pas le traitement.',
      '**La porte toujours entrouverte.** En été, le chat entre et sort, les enfants traversent la terrasse, le chien change de place selon le soleil. Les œufs tombent là où l’animal se repose, pas là où il court. C’est une bonne nouvelle : on peut classer les zones. Une allée empruntée deux fois par jour passe après le coussin de la véranda. Au jardin, l’ombre sous un escalier vaut un contrôle ; la pelouse ouverte, bien moins de temps.',
      '**La porte du voisin.** Au village, le chat a trois maisons et quatre gamelles. En lotissement, il saute les clôtures. Vous ne pouvez pas décider pour lui, mais vous pouvez parler : à qui est-il, voit-il un vétérinaire, où dort-il la nuit ? Une conversation cordiale règle plus de choses qu’un bac de croquettes retiré en cachette. S’il n’a pas de maître, la mairie peut vous orienter.',
      '**La porte de la grange.** Paille, couvertures, vieux canapé, sac de grain : une dépendance rassemble de quoi loger un animal et attirer des souris. Les bois et les forêts occupent environ un cinquième du département (Wikipédia), et la faune passe tout près de certaines maisons. Si vous y trouvez des crottes, occupez-vous aussi des rongeurs, grâce à notre page [souris dans le Val-d’Oise](/souris/val-d-oise). Traiter la chambre en laissant la remise en l’état ne ferait que déplacer la date du prochain appel.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces dans le Val-d’Oise (95) : préparer une maison sans rien oublier',
    etapes: [
      { t: 'Un croquis avant le devis', x: 'Dessinez le logement sur une feuille, niveau par niveau, et marquez d’une croix les siestes de l’animal et les pièces fermées. Envoyez ce croquis avec vos photos sur WhatsApp, ou décrivez-le-nous au **07 68 07 72 19**. L’estimation est gratuite. Un appartement se traite **dès 120 € TTC** ; une maison reçoit un prix sur devis ([comprendre nos tarifs](/tarifs/puces)).' },
      { t: 'Du haut vers le bas', x: 'Commencez l’aspirateur à l’étage et terminez par le garage ou le sous-sol. Vous éviterez de ramener de la poussière dans une pièce déjà faite. Le sac part dans une poubelle extérieure. Les textiles de l’animal passent à **60 °C** s’ils le supportent. Dans une maison peu utilisée, ouvrez les volets : on ne prépare bien que ce que l’on voit.' },
      { t: 'Le passage du technicien', x: 'Il suit le croquis, le corrige, inspecte les bords de sols, l’escalier, les tapis, les fauteuils et les annexes utiles. Puis il applique un insecticide professionnel avec régulateur de croissance sur les surfaces retenues, et de la vapeur sèche sur les textiles qui s’y prêtent. L’animal n’est pas traité par nos soins : son rendez-vous se prend chez le vétérinaire.' },
      { t: 'La maison remise en mouvement', x: 'Vivez dans les pièces, passez l’aspirateur chaque jour ou tous les deux jours, observez. Dans une résidence secondaire, prévoyez d’être présent un certain temps plutôt que de refermer le soir même : le ménage régulier fait partie du résultat. Si des puces persistent, contactez-nous. Un second passage a lieu si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces dans le Val-d’Oise (95) : cinq cas types derrière cinq portes',
    cas: [
      { t: 'Cas type : la maison de famille rouverte au printemps', x: 'Les volets s’ouvrent, on aère, on pose les valises. Le soir, tout le monde se gratte. Le chien de la cousine était venu en octobre. On évite de refaire les lits dans chaque chambre, on garde les bagages fermés dans une pièce, et l’on note où les premières puces ont sauté. Les sols dégagés sont ensuite traités ensemble.' },
      { t: 'Cas type : le studio repris à la rentrée', x: 'Vingt mètres carrés, un clic-clac, aucun animal. L’étudiante pense d’abord aux moustiques. Une puce prise sur une chaussette change la conversation. Elle écrit au propriétaire, demande si l’ancien locataire avait un chat et attend avant de monter les étagères. La petite surface aide, à condition que tout ne soit pas empilé au sol.' },
      { t: 'Cas type : le pavillon et la terrasse en bois', x: 'Le chat dort sous les lames, à l’abri de la pluie. Dans la maison, les piqûres suivent la baie vitrée puis le canapé. Le traitement concerne les pièces de vie ; dehors, on retire les feuilles et l’on vérifie qu’aucun animal n’est coincé avant de fermer l’accès. Un grillage posé trop vite pourrait enfermer une portée.' },
      { t: 'Cas type : la ferme et son fauteuil', x: 'Un vieux fauteuil attend dans la grange depuis des années. Deux chats s’y succèdent. Le jour où on le rapporte au salon, les puces font le voyage. Le meuble est isolé, le trajet entre la grange et la maison est inspecté, et les autres sièges sont contrôlés. L’élimination commence par renoncer à le changer une troisième fois de pièce.' },
      { t: 'Cas type : la cave d’un immeuble', x: 'Trois foyers d’une même entrée se plaignent. L’un a un chat, les deux autres non. Dans la cave, un box abrite du linge et des crottes de souris. Le syndic organise l’accès, les occupants préparent leurs sols. On ne sait pas encore qui a commencé, et cela importe moins que de couper la source commune.' },
    ],
  },
  quiPaie: {
    titre: 'Puces en maison louée, en appartement ou dans un logement vide du 95 : les bons réflexes',
    paras: [
      'Dans le Val-d’Oise, **275 093 ménages** sont propriétaires de leur résidence principale, soit 54,5 %. Quand la maison est à vous, la décision est simple : vous choisissez, vous préparez, vous réglez. Si vous venez d’acheter, relisez vos échanges avec le vendeur et gardez vos photos ; pour savoir si un recours est envisageable, demandez un avis juridique plutôt que de vous fier à une promesse faite sur le trottoir.',
      'Les locataires représentent 43,6 % des ménages, et l’on peut louer une maison autant qu’un appartement. Selon la loi du 6 juillet 1989, le bailleur doit remettre un logement décent, exempt de toute infestation d’espèces nuisibles et parasites. Une date d’entrée et une première photo aident à raconter l’histoire. Informez le propriétaire par écrit, demandez sa position, puis tournez-vous vers l’**ADIL** du Val-d’Oise ou un **conciliateur de justice** si rien n’avance.',
      'En immeuble, la cave et l’escalier relèvent du syndic ou du gestionnaire. Leur désinsectisation compte parmi les charges récupérables citées par service-public.fr. Pour l’intérieur, l’origine de l’infestation reste au centre de la discussion. L’article [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) présente les situations courantes. Une attestation d’intervention peut compléter vos échanges.',
    ],
  },
  faq: [
    { q: 'Vous déplacez-vous pour des puces dans tout le Val-d’Oise, villages compris ?', a: 'Oui, les 183 communes sont desservies, de la vallée de Montmorency au Vexin français. Pour un village, donnez un repère précis : hameau, portail, chemin privé, place pour se garer. Le créneau est fixé avec vous, tous les jours de la semaine, y compris le samedi et le dimanche.' },
    { q: 'Peut-on traiter une maison de week-end quand personne n’y vit ?', a: 'Oui, si quelqu’un nous ouvre et si les sols ont été préparés. Mais une maison refermée aussitôt après prive le traitement d’un allié, l’aspirateur passé régulièrement. Choisissez plutôt une période où vous pourrez rester ou revenir. Nous regardons cela ensemble avant de fixer la date.' },
    { q: 'Une maison vide depuis six mois peut-elle encore contenir des puces ?', a: 'Oui, puisqu’une puce peut attendre jusqu’à douze mois dans son cocon quand il fait frais. Il ne faut pas en déduire que toutes les maisons vides en contiennent. Demandez-vous si un animal y a dormi avant la fermeture. Puis entrez en chaussettes claires, pièce après pièce, avant d’y déposer matelas et bagages.' },
    { q: 'La forêt de Montmorency est-elle un réservoir de puces pour les chiens ?', a: 'Rien ne permet de désigner cette forêt en particulier. Des animaux sauvages peuvent transporter des puces, partout où ils vivent. Le chien peut aussi en recevoir d’un congénère, chez un ami ou dans son propre jardin. Votre vétérinaire vous dira comment le protéger pendant la saison des longues balades.' },
    { q: 'Quel est le prix d’un traitement anti-puces pour une maison dans le 95 ?', a: 'Il est donné sur devis, gratuitement, car une maison de plain-pied et un pavillon à trois niveaux ne demandent pas le même travail. Le montant annoncé à partir de 120 € TTC concerne un appartement. Le croquis des pièces, les types de sols et la liste des annexes permettent une estimation plus juste.' },
    { q: 'Dois-je faire traiter la terrasse, la niche et l’abri de jardin ?', a: 'Pas systématiquement. On contrôle d’abord les endroits où l’animal se couche, surtout s’ils sont ombragés. Une niche se vide, ses tissus se lavent ou se jettent. Pour l’abri, tout dépend de ce qu’il contient et de qui l’occupe. Signalez ces lieux dès le devis au lieu de les découvrir à la fin.' },
    { q: 'Mes poules ou mes lapins peuvent-ils être à l’origine des puces de la maison ?', a: 'Un animal de basse-cour ou un rongeur peut avoir ses propres parasites, qu’il faut faire identifier. Ne concluez pas trop vite à la puce du chat. Conservez un insecte et montrez-le au vétérinaire, qui conseillera aussi pour l’enclos. De notre côté, nous regardons ce qui a pu passer dans la maison.' },
    { q: 'Un chat du village entre chez moi : que faire sans lui nuire ?', a: 'Fermez l’accès à la chambre et au garage, retirez la nourriture laissée dehors et cherchez à qui il appartient. Un message poli dans la rue suffit parfois. Ne lui appliquez aucun produit : c’est l’affaire de son maître et d’un vétérinaire. Lavez le tissu où il s’est couché et surveillez cet endroit.' },
    { q: 'Le chien revient de pension avec des puces : par quoi commencer ?', a: 'Par le vétérinaire et par le lieu où il se couche en rentrant. Prévenez aussi la pension, calmement, avec la date de retour. Si vous réagissez avant qu’il ait repris ses habitudes dans toutes les pièces, la surface à surveiller reste plus réduite. Lavez son couchage et sa couverture de transport.' },
    { q: 'Comment vérifier un pavillon acheté à des propriétaires qui avaient deux chats ?', a: 'Demandez où ils dormaient, puis inspectez ces pièces avant l’arrivée du camion. Soulevez les bords de moquette qui se détachent déjà, sans rien arracher. Regardez la chaufferie, les placards bas et l’escalier. Si une puce saute, repoussez l’installation des tapis et envoyez-nous une image du sol.' },
    { q: 'Faut-il arracher la moquette d’une vieille maison pour supprimer les puces ?', a: 'Non, ce n’est pas la première solution. Une moquette peut être aspirée, puis traitée avec un produit adapté si son état le permet. L’arracher sans précaution répand sa poussière dans les autres pièces. Si vous aviez prévu de la remplacer de toute façon, parlez-nous des travaux avant d’organiser le passage.' },
    { q: 'En immeuble à Sarcelles ou à Argenteuil, qui doit inspecter la cave ?', a: 'Le gestionnaire doit être averti, car il a les clés et peut faire ouvrir les locaux communs. Dites-lui ce que vous avez vu, l’endroit et le jour. Notre technicien pourra examiner la cave si l’accès est prévu. De votre côté, retirez de votre box les textiles posés à même le sol.' },
    { q: 'Les puces survivent-elles au gel dans un garage ou une grange ?', a: 'Un coup de froid ne garantit rien, car les jeunes stades sont abrités dans les tissus et les débris. L’insecte formé peut même patienter plus longtemps quand il fait frais. Ne comptez donc pas sur l’hiver pour nettoyer une dépendance. Videz-la, triez les textiles et demandez conseil si des puces y sautent.' },
    { q: 'Je loue une maison à Vauréal ou à Osny : dois-je prévenir le propriétaire ?', a: 'Oui, comme pour un appartement. Expliquez depuis quand vous êtes là, si vous avez un animal et ce que vous avez observé. Demandez son accord écrit avant d’engager une dépense que vous voudriez partager ou lui présenter. Prenez aussi une photo du sol : c’est lui, peut-être, qui en connaît l’âge et le revêtement d’origine.' },
    { q: 'Peut-on installer les bagages dans une chambre où l’on a vu une puce ?', a: 'Mieux vaut les laisser fermés, dans une pièce sans tapis, jusqu’à ce que le logement soit vérifié. Une valise ouverte sur la moquette devient un abri de plus. Si vous repartez, secouez vos vêtements dehors et lavez ce qui peut l’être, afin de ne pas transporter la gêne jusqu’à votre domicile principal.' },
    { q: 'Pourquoi les fumigènes sont-ils déconseillés dans une maison à plusieurs niveaux ?', a: 'L’université du Kentucky ne les recommande pas contre les puces, quelle que soit la taille du logement. Les œufs, les larves et les cocons occupent des endroits précis, qu’il faut atteindre un à un. Une maison multiplie ces endroits. Un traitement professionnel ciblé reste la bonne réponse.' },
    { q: 'Combien de temps faut-il passer l’aspirateur après l’intervention ?', a: 'Prévoyez au moins les deux semaines pendant lesquelles des adultes peuvent encore émerger, puis gardez un rythme régulier. Un passage quotidien ou tous les deux jours est conseillé par l’université de Californie. Insistez sur les bords, les marches et les places de l’animal, sans laver les zones traitées avant le feu vert du technicien.' },
    { q: 'Quel risque pour les enfants qui jouent par terre ?', a: 'Les piqûres et leurs démangeaisons sont le désagrément principal. Un ver, Dipylidium caninum, peut aussi se transmettre à l’enfant qui avale une puce, ce qui reste rare. Lavez les mains après les jeux avec l’animal et demandez l’avis du médecin en cas de doute. Le jour du traitement, suivez la consigne de retour.' },
    { q: 'Et si la bête trouvée dans la chambre d’amis n’est pas une puce ?', a: 'Envoyez une photo avant toute préparation. Une chambre peu occupée peut aussi abriter des punaises de lit, des anthrènes ou des psoques. Le traitement serait alors différent. L’outil [identifier un nuisible](/identifier-nuisible) aide à comparer, et une page est réservée aux [punaises de lit dans le Val-d’Oise](/punaises-de-lit/val-d-oise).' },
    { q: 'La garantie d’un an s’applique-t-elle à une maison de village ?', a: 'Oui, au même titre qu’à un appartement en ville. Si l’infestation persiste ou repart, vous nous rappelez et nous regardons ce qui a changé : animal, dépendance rouverte, meuble déplacé. Gardez votre croquis, il montre ce qui avait été traité et ce qui ne servait pas à l’époque.' },
    { q: 'Traitez-vous aussi les puces chez un proche, de l’autre côté de la limite du 95 ?', a: 'Oui, toute l’Île-de-France est couverte : [Yvelines](/puces/yvelines), [Hauts-de-Seine](/puces/hauts-de-seine), [Seine-Saint-Denis](/puces/seine-saint-denis), [Seine-et-Marne](/puces/seine-et-marne) ou [Paris](/puces/paris). Si le même animal séjourne dans les deux logements, dites-le au départ : il faudra observer les deux.' },
  ],
  faqComplete: true,
  sources: [INSEE, INSEE_JOUY, COMMUNES, GEO_DEP, WIKI_95, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces dans le Val-d’Oise (95) : à retenir avant d’ouvrir les volets',
      points: [
        '**Une maison vide** peut cacher des cocons ; le calme ne prouve pas l’absence.',
        '**Une maison habitée** se lit par les siestes de l’animal, du panier à la terrasse.',
        '**Un jardin** se vérifie à l’ombre, sans traiter toute la pelouse.',
        '**Une grange** se vide de ses vieux textiles avant que l’on parle de produit.',
        '**Un appartement** se traite dès 120 € TTC ; une maison, sur devis gratuit.',
        '**Un animal** voit le vétérinaire, le logement voit notre technicien.',
        '**Un doute** se règle avec une photo, sur WhatsApp ou au 07 68 07 72 19.',
      ],
    },
    barometre: 'L’Insee compte des maisons, des logements vacants et des résidences occasionnelles. Il ne compte ni les jardins, ni les chats, ni les puces. Lisez donc ces valeurs comme un décor : elles racontent la diversité du Val-d’Oise, pas une liste d’adresses infestées.',
    interventionNote: 'Pour comprendre ce qui se joue dans une pièce close, lisez [puces au retour de vacances et logement vide](/blog/puces-retour-de-vacances-logement-vide). Vous saurez pourquoi le premier soir est parfois le pire.',
    methodes: {
      titre: 'Traitement anti-puces en maison : quel moyen pour quelle pièce dans le 95 ?',
      intro: 'Une maison oblige à choisir un ordre. Nous allons de la pièce où l’animal dort vers celles qu’il traverse, puis vers les annexes si un indice le justifie.',
      items: [
        { t: 'Salon et pièces de vie', x: 'Canapé, tapis, bas des rideaux : ce trio réunit le repos de l’animal et celui de la famille. L’application vise les bords et les textiles compatibles, avec un produit qui agit aussi sur le développement des jeunes puces.' },
        { t: 'Escalier et couloirs', x: 'L’animal y passe, s’y arrête, y laisse tomber des œufs. Le tapis de marche se soulève sur les côtés pour être aspiré. Les angles entre marche et contremarche demandent de la patience et un embout étroit.' },
        { t: 'Chambres et chambre d’amis', x: 'Les housses et les couvertures vont à la machine à 60 °C quand l’étiquette l’accepte. La vapeur sèche peut traiter certains tissus restés en place. Une pièce fermée est ouverte et inspectée, elle aussi.' },
        { t: 'Véranda, garage, buanderie', x: 'Un coussin oublié y devient vite une adresse secondaire. On retire les tissus, on aspire, puis on décide. Si aucun animal n’y va et que personne n’y est piqué, le traitement n’a pas lieu d’être automatique.' },
        { t: 'Niche, abri et dépendance', x: 'Le nettoyage précède tout. Les paillages souillés, matelas et vieux tapis sont écartés. La recherche de rongeurs s’ajoute quand des crottes sont visibles, car la puce peut arriver avec eux.' },
      ],
    },
    pourquoi: {
      titre: 'Élimination des puces dans le Val-d’Oise : l’intérêt d’une visite préparée à deux',
      items: [
        { t: 'On évite de traiter au hasard', x: 'Une maison compte trop de recoins pour se passer d’un ordre. Votre connaissance de l’animal et notre inspection font gagner en précision.' },
        { t: 'On sait qui manipule quoi', x: 'Les insecticides professionnels sont appliqués par des techniciens Certibiocide. Vous vous chargez du rangement et du linge.' },
        { t: 'On parle aussi du dehors', x: 'Terrasse, haie, niche et remise entrent dans les conseils. Vous repartez avec des priorités, pas avec un jardin à raser.' },
        { t: 'On tient compte des absences', x: 'Une résidence du week-end n’a pas le rythme d’un domicile. La date se choisit pour que l’entretien d’après soit possible.' },
        { t: 'On garde une trace', x: 'Une attestation peut être fournie pour un propriétaire, un locataire ou un syndic. Elle date le passage.' },
        { t: 'On reste discret', x: 'Dans une petite rue où tout se remarque, un véhicule banalisé est possible sur demande.' },
      ],
    },
    attente: {
      titre: 'Se débarrasser des puces dans le 95 : la liste à cocher avant notre visite',
      faire: [
        'Ouvrir **les volets et les placards bas**, même dans les pièces peu utilisées.',
        'Suivre **l’animal pendant une journée** et noter ses lieux de repos.',
        'Aspirer **de l’étage au garage**, puis sortir le sac de la maison.',
        'Rassembler **les tissus du jardin** : coussins, plaids, tapis de niche.',
        'Prévoir **un accès dégagé** au portail, à la cave et à la dépendance.',
      ],
      eviter: [
        'Rapporter **un meuble de la grange** au salon la veille du rendez-vous.',
        'Boucher **le dessous de la terrasse** sans s’assurer qu’aucun animal n’y est réfugié.',
        'Traiter **le chat avec un produit prévu pour le sol** ou pour un autre animal.',
        'Compter sur **une nuit de gel** pour assainir le garage.',
        'Distribuer **les coussins suspects** entre plusieurs chambres.',
      ],
      note: 'Il vous manque une étape ou un mot de vocabulaire ? Notre guide [tout savoir sur les puces](/blog/puces-tout-savoir) reprend le sujet depuis le début, et [le cycle de la puce](/blog/cycle-de-vie-puce) en montre chaque stade.',
    },
    tarifsIntro: 'Le traitement contre les puces commence à 120 € TTC pour un appartement du Val-d’Oise. Pour une maison, une résidence occasionnelle ou un local professionnel, demandez un devis gratuit en précisant les niveaux, les sols et les annexes où l’animal se rend. Le prix est donc connu avant la visite de traitement.',
    garantie: {
      titre: 'Une garantie d’un an, à la ville comme au village',
      paras: [
        'Vous disposez d’**un an** de garantie après le traitement. Les toutes premières semaines, quelques sauts isolés s’expliquent par des adultes sortis tardivement. Au-delà d’un mois, ou si la gêne gagne une pièce jusque-là épargnée, contactez-nous. Nous reprenons le croquis et cherchons la place oubliée ou la source nouvelle.',
        'Dans une maison que vous n’occupez pas toute l’année, notez chaque ouverture et chaque visite d’animal après l’intervention. Un voisin serviable qui vient avec son chien, un chat entré par la chatière, un fauteuil descendu du grenier : ces détails reviennent plus vite en mémoire quand ils sont écrits sur le calendrier de la cuisine.',
      ],
    },
    pros: {
      titre: 'Hôtels, foyers, commerces et copropriétés du Val-d’Oise face aux puces',
      intro: 'De la chambre d’hôtel proche des pistes au restaurant de centre-ville, on commence par isoler le lieu du signalement. Notre page destinée [aux professionnels](/professionnels) détaille les activités concernées.',
      items: [
        { t: 'Hôtellerie', x: 'Le département recense 99 hôtels et 11 386 chambres (Insee, janvier 2026). Après le passage d’un animal, contrôlez la moquette, le bas des rideaux et le fauteuil avant de relouer la chambre signalée.' },
        { t: 'Restaurants et boutiques', x: 'Un chat de réserve ou un chien derrière le comptoir oriente la recherche. Relevez les banquettes, les tapis d’entrée et les vestiaires, puis choisissez une heure sans clients.' },
        { t: 'Foyers et Ehpad', x: 'Un fauteuil, une chambre, un animal en visite : cherchez le point commun des plaintes. La direction peut ensuite organiser le déplacement des résidents et l’accès aux textiles.' },
        { t: 'Bureaux et parties communes', x: 'Le salarié qui héberge un chat chez lui n’est pas forcément la cause. Dalles de moquette, cave et local de repos se comparent avec les dates avant de désigner un responsable.' },
      ],
    },
    prevention: {
      titre: 'Du portail à la chambre : cinq protections contre le retour des puces dans le 95',
      items: [
        { t: 'Au portail', x: 'Connaissez les chats qui passent et leurs maîtres. Un échange avec le voisin permet d’agir au même moment, sans transformer la rue en tribunal.' },
        { t: 'Sur la terrasse', x: 'Rangez les coussins le soir, balayez sous les marches et laissez entrer le soleil où c’est possible. L’ombre humide profite davantage aux jeunes puces.' },
        { t: 'Dans l’entrée', x: 'Après la forêt, brossez le chien dehors et utilisez toujours la même serviette, lavée avec régularité. Le tapis de seuil se secoue à l’extérieur, pas dans le couloir.' },
        { t: 'Dans la maison fermée', x: 'Avant de partir, lavez le couchage de l’animal et aspirez les pièces. Ne laissez pas un visiteur à quatre pattes dormir sur un lit dont personne ne s’occupera ensuite.' },
        { t: 'Au grenier et à la grange', x: 'Conservez les couvertures dans des bacs fermés. Donnez ou jetez celles qui ne servent plus. Un lieu vide se contrôle vite, un amas de tissus jamais tout à fait.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces dans le Val-d’Oise (95) : quand la maison devient inhabitable le premier soir',
      paras: [
        'Arriver dans une maison, voir des puces sauter sur ses jambes et ne pas savoir où coucher les enfants : l’**urgence** est bien réelle. Regroupez-vous dans la pièce la moins touchée, laissez les bagages fermés et évitez de tout déballer. Un animal sans énergie ou très parasité doit être vu par un vétérinaire. Pour une réaction inhabituelle chez une personne, contactez un médecin.',
        'Téléphonez ensuite au **07 68 07 72 19**, à n’importe quel jour de la semaine, soirée comprise. Dites depuis quand la maison était fermée, si un animal y a séjourné et combien de niveaux elle compte. Notre exterminateur vous guide pour la préparation et cherche le créneau possible. En situation d’**urgence**, une description honnête vaut mieux qu’un grand nettoyage qui effacerait les traces.',
      ],
    },
    mairieNote: 'En ville comme au village, la mairie peut renseigner sur les chats sans maître, les terrains délaissés et les services d’hygiène. Elle n’intervient pas dans les maisons privées à votre place. Indiquez l’adresse, la date et ce que vous avez vu, sans désigner un voisin comme responsable tant que rien ne le montre.',
  },
}

export default fiche
