import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Viry-Châtillon, refonte du 23/12/2026. Fil de la page : une ville d’eau (Seine, Orge, Morte Rivière, lac) où l’on accuse
// la rivière, alors que la souris n’a pas besoin de boire (UC IPM) : on suit donc la nourriture. Faits : infos.py (Insee 91687),
// Insee RP 2023, dossier derat-blocs (article Wikipédia : cinq quartiers, relief, port, nationale 7, Port-Aviation).
// Limitrophe avec page souris : Savigny-sur-Orge. Grigny, Juvisy, Draveil, Morsang n’en ont pas ; Ris-Orangis non limitrophe.
// Écartés : entreprise de sport automobile, marché public de 2024, date de 1633 du lavoir (absente de l’extrait), nombre d’habitants du QPV.
const GEO = geo('91687', 'Viry-Châtillon')
const WIKI_VILLE = wiki('Viry-Châtillon', 'Seine, Orge et Morte Rivière, lac, coteau, cinq quartiers, Port-Aviation, grands ensembles, nationale 7, port, communes voisines')
const INSEE_VIR = { label: 'Insee, dossier complet, Viry-Châtillon (91687) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91687' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un lac, un fleuve, une rivière et son bras mort : à Viry-Châtillon, on accuse l’eau dès qu’un rongeur apparaît. Pour la souris, c’est une fausse piste. Elle peut se passer de boire, pas de manger. Nous suivons donc les miettes, du paquet percé jusqu’au trou dans le mur, nous capturons l’animal sur ce trajet et nous fermons son garde-manger.',
  societe: {
    titre: 'Société de dératisation à Viry-Châtillon (91170) : pour trouver la souris, suivre la nourriture',
    paras: [
      'Viry-Châtillon réunit **30 838 habitants** sur **6,12 km²** (Insee), sur la rive gauche de la Seine. L’eau y est partout : le fleuve à l’est, l’**Orge** au nord, la **Morte Rivière** qui traverse le centre, un grand **lac** au sud-est. On y voit vite l’origine de tous les rongeurs. Or l’université de Californie est claire sur ce point : la souris domestique tire l’eau dont elle a besoin de ses aliments. Ce qui la fixe dans un logement, c’est ce qu’elle y mange.',
      'Notre **société de dératisation** a donc une façon bien à elle de mener l’enquête. Nous cherchons le repas avant le trou. Un sachet de semoule entamé, une gamelle de chat, un sac de graines au garage : chacun de ces points se trouve à quelques mètres du nid. De là, on remonte vers l’ouverture, large parfois de **6 mm** seulement. Le traitement s’organise ensuite sur cette ligne, entre la table et le lit de l’animal.',
      'Le technicien est certifié **Certibiocide** et part de Saint-Maurice, en semaine comme le week-end, en journée comme en soirée. Un rongeur qui nage ou qui creuse la berge est un rat : voyez [dératisation à Viry-Châtillon](/deratisation/viry-chatillon). Des insectes dans le même placard de cuisine ? Selon leur allure, ouvrez la page [cafards à Viry-Châtillon](/cafards/viry-chatillon) ou [fourmis à Viry-Châtillon](/fourmis/viry-chatillon).',
    ],
  },
  chiffres: [
    { valeur: '69,4 %', texte: 'des logements de la commune sont des appartements (Insee, 2023). Dans un immeuble, la cuisine où la souris mange n’est pas forcément celle où elle dort : nous regardons aussi les voisins de gaine.', source: INSEE_VIR },
    { valeur: '1946 à 1990', texte: 'la période de construction de 69,5 % des résidences principales (Insee, 2023). Dans un logement de cet âge, une colonne d’eau a pu être refaite ou une cuisine déplacée : chaque reprise est à inspecter au ras du sol.', source: INSEE_VIR },
    { valeur: '5 à 10', texte: 'portées possibles en un an pour une femelle, avec cinq ou six petits environ à chaque fois (université de Californie). Une réserve de nourriture accessible soutient ce rythme.', source: UC_IPM_SOURIS },
    { valeur: '6 mm', texte: 'la maille maximale du grillage qui arrête une souris, selon l’université du Nebraska. Une grille d’aération aux mailles plus larges laisse passer l’odeur du dîner et l’animal avec.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Viry-Châtillon : cinq quartiers, et ce qu’une souris trouve à manger dans chacun',
    intro: 'La ville organise sa vie locale en cinq parties : Centre-ville, Châtillon, Port-Aviation, Coteaux de l’Orge et Plateau (Wikipédia). Le coteau sépare le bas-Viry, près de l’eau, du plateau. Nous les parcourons avec une question que l’on pose rarement : où sont les réserves ?',
    zones: [
      {
        nom: 'Le centre-ville : celliers et arrière-cuisines',
        texte: 'Entre le lac et la **Morte Rivière**, le vieux Viry a conservé son église et un **lavoir** adossé à un haut mur de pierre. Dans une maison ancienne, les réserves se rangent au frais, sous l’escalier ou contre un mur enterré. La pierre y est irrégulière et la souris profite des creux. Nous vidons l’étagère du bas, suivons les crottes jusqu’au mur et reprenons le joint par lequel elle arrive. Chez un commerçant du centre, la même recherche commence dans la réserve, au niveau du sol.',
        photo: photoVille('viry-chatillon', 'lavoir-537.jpg', 'Le lavoir couvert de Viry-Châtillon adossé à un haut mur de pierre', 'Le **lavoir** et son grand mur de moellons : dans un cellier bâti ainsi, l’étagère du bas devrait rester vide, c’est la première que visite une souris.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Viry-Ch%C3%A2tillon_Lavoir_537.jpg'),
      },
      {
        nom: 'Châtillon, entre Seine et nationale 7 : stocks et livraisons',
        texte: 'L’ancienne commune de **Châtillon** mêle pavillons, résidences en bord de Seine et centres commerciaux le long de la **nationale 7** (Wikipédia). Là où l’on vend, on stocke. Palettes contre un mur, emballages alimentaires, porte de quai qui reste ouverte pendant un déchargement : le contrôle porte sur ces habitudes plutôt que sur le fleuve. Dans les résidences, nous regardons le local à déchets et le parking. Un logement à bord d’une péniche habitée se traite également, avec un matériel qui tient compte de l’humidité.',
        photo: photoVille('viry-chatillon', 'seine.jpg', 'La Seine au niveau du port de Viry-Châtillon', 'La **Seine au niveau du port** : le fleuve n’est pas ce qui nourrit une souris, une réserve mal fermée à cent mètres de là le fait bien mieux.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Viry-Chatillon_Seine.JPG'),
      },
      {
        nom: 'Port-Aviation : croquettes, graines et garage',
        texte: 'Un aérodrome y a ouvert en **1909**, puis le terrain a été loti entre les deux guerres : **Port-Aviation** est aujourd’hui un vaste quartier pavillonnaire. Le repas de la souris s’y trouve au garage ou dans l’entrée de service, dans le sac de croquettes de dix kilos roulé sur lui-même, la mangeoire vide que l’on rentre l’été, le sachet de gazon. Changer de contenant fait une vraie différence. Côté bâti, nous inspectons la porte basculante, les grilles du vide sanitaire et la sortie de hotte.',
        photo: photoVille('viry-chatillon', 'allee-lilas.jpg', 'Petite rue en courbe bordée d’une haie de thuyas et de pavillons aux toits de tuiles, à Viry-Châtillon', 'Une **rue pavillonnaire** de Viry-Châtillon et ses haies épaisses : une souris y circule à couvert, mais c’est le garage qui la nourrit.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Allée_Lilas_-_Viry-Châtillon_(FR91)_-_2024-04-20_-_1.jpg'),
      },
      {
        nom: 'Les Coteaux de l’Orge : du local à poubelles à la cuisine',
        texte: 'Au nord, barres et tours des **Coteaux de l’Orge** sont prises dans un programme de rénovation urbaine (Wikipédia). Dans un immeuble de cette taille, une souris peut se nourrir au rez-de-chaussée, au local à poubelles, et dormir plus haut, derrière une cuisine tiède. Des travaux ouvrent et referment des gaines : chaque percement provisoire doit être repris. Nous proposons au gestionnaire de traiter ensemble le sous-sol, le local à déchets et les logements d’une même colonne.',
        photo: photoVille('viry-chatillon', 'orge-2024-3.jpg', 'L’Orge entre des rives bétonnées et des maisons à Viry-Châtillon', 'L’**Orge** entre ses murs, des maisons au-dessus : des rives aussi minérales n’offrent guère de repas à une souris, qui regarde plutôt vers les cuisines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Orge_-_Viry-Ch%C3%A2tillon_%28FR91%29_-_2024-04-20_-_3.jpg'),
      },
      {
        nom: 'Le Plateau : farine, semoule et placards bas',
        texte: 'Un **moulin à vent** blanc rappelle que l’on a moulu du grain sur ces hauteurs, à environ **85 mètres** d’altitude. Aujourd’hui, le **Plateau** associe pavillons et logements collectifs, dont une petite partie de la **Grande Borne**, partagée avec Grigny. Ici comme ailleurs, un grand sac de riz ou de farine posé au sol est une invitation. Notre conseil tient en un mot, le couvercle. Le reste, pièges et rebouchage, relève du traitement et de l’accord du bailleur.',
        photo: photoVille('viry-chatillon', 'moulin.jpg', 'Le moulin à vent de Viry-Châtillon et ses ailes de bois', 'Le **moulin de Viry-Châtillon** : le grain a quitté le plateau, mais un paquet de farine ouvert fait toujours le bonheur d’une souris.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Viry-Chatillon_IMG_5556.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Viry-Châtillon : lire les restes d’un repas pour identifier l’animal',
    intro: 'Une souris qui a mangé laisse des preuves : un emballage percé, des grains noirs, un trajet le long du mur. C’est commode pour l’enquêteur. Dans une ville où le rat est aussi présent au bord de l’eau, ces quatre vérifications évitent de se tromper de cible et donc de traitement.',
    items: [
      {
        nom: 'La convive : petite, grise, légère',
        texte: 'Sur un plan de travail, elle paraît minuscule : **11 à 30 g** (Wikipédia), une longueur totale de **13 à 18 cm** dont **7,5 à 10** pour la queue (université de Californie). Elle bondit à **25 cm** et grimpe aux câbles, si bien qu’une corbeille de fruits sur une table n’est pas hors de portée. Si la bête aperçue vous a semblé lourde, avec une queue épaisse, consultez [rat ou souris, les différences](/blog/rat-ou-souris-comment-reconnaitre) avant de choisir un piège.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique**, oreilles rondes et corps menu : une miette de biscuit suffit à la faire sortir quand la cuisine est éteinte.' },
      },
      {
        nom: 'Les crottes, autour de la table plutôt que dessous',
        texte: 'Entre **50 et 75** par jour et par animal, de **3 à 6 mm** chacune (université du Nebraska). Elles se concentrent là où la souris grignote : dessus de réfrigérateur, tiroir à couverts, arrière du grille-pain. Tout aliment touché est à jeter, et tout ustensile à relaver. Les rongeurs peuvent transmettre la **salmonellose** (université de Californie) ; la **leptospirose** compte la souris parmi ses réservoirs (Santé publique France). Pour comparer les tailles : [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à l’échelle : sur un plan de travail de Viry-Châtillon, on peut les confondre avec des graines de pavot, d’où l’utilité de la photo.' },
      },
      {
        nom: 'Le placard à provisions, meuble du crime',
        texte: 'Un coin de sachet découpé en dentelle, une traînée de semoule, une **odeur musquée** : vous avez trouvé la salle à manger. La chambre est proche, faite de papier, d’isolant ou de tissu en charpie. Sortez tout et regardez l’angle du fond, là où le tuyau traverse. L’article [une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire) donne la marche à suivre pour trier, laver et tenir jusqu’au passage du technicien.',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au fond d’un placard** : retirez les paquets un par un, celui qui fuit indique l’étagère où la souris vient se servir.' },
      },
      {
        nom: 'La porte de service, à hauteur de plinthe',
        texte: 'Entre le repas et le nid, il y a un passage. Autour du siphon, derrière le four, au bas d’une cloison légère : tout vide de **6 mm** est suspect. L’université du Nebraska cite quatre matériaux qui tiennent, le **mortier**, le **treillis de cuivre**, la **fibre d’inox** et le **grillage** fin. Le ruban adhésif et le papier d’aluminium, eux, ne durent pas une nuit. Pour faire le tour de l’appartement : [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris au creux d’une fente** contre une façade : si vous nourrissez les oiseaux près du mur, commencez par vérifier ce genre d’interstice.' },
      },
    ],
  },
  local: {
    titre: 'Eau, commerces, travaux : ce qui attire vraiment les souris à Viry-Châtillon',
    paras: [
      'Commençons par le **lac**. La base nautique, la Seine et l’Orge font le charme de la ville, et l’on y croise des rongeurs de berge. Ce sont en premier lieu des rats, à l’aise dans l’eau et dans les terriers humides. Une souris domestique, elle, vit dans les bâtiments et reste en règle générale à moins de **9 mètres** de son nid (université de Californie). Un immeuble au bord de l’eau n’est donc pas condamné : son local à déchets en dit plus que sa vue.',
      'La **nationale 7** compte davantage, pour ce qu’elle a fait naître. Là où une zone commerciale vend de l’alimentation, les denrées arrivent et attendent. Un établissement bien tenu ne pose pas de problème. Un carton de biscuits oublié derrière un rayonnage en pose un, pour lui et pour les logements mitoyens. Quand un occupant voisin d’un commerce nous appelle, nous cherchons un passage commun, sans désigner de coupable avant d’avoir vu les traces.',
      'Le **chantier** est la troisième piste. Des immeubles ont été bâtis en série entre l’après-guerre et la fin des années 1980, et certains se rénovent aujourd’hui. Une gaine ouverte le temps de changer une colonne crée une route directe entre le sous-sol et les cuisines. Demandez, à la fin des travaux, que l’on vérifie derrière votre évier : reprendre un percement prend quelques minutes tant que le meuble est démonté.',
      'Reste le **froid**. Wikipédia, d’après Météo-France, signale un hiver froid dans ce secteur. Dehors, graines et insectes se raréfient ; dedans, les fêtes remplissent les placards de chocolats, de noix et de biscuits. Une boîte en métal avec couvercle protège mieux ces provisions qu’un tiroir. Et si vous avez aperçu une souris en décembre, vérifiez aussi le carton des décorations avant de le remonter.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Viry-Châtillon (91170) : du paquet percé au trou rebouché',
    etapes: [
      { t: 'Montrez-nous ce qu’elle a mangé', x: 'L’emballage rongé, l’étagère, les crottes : trois photos par WhatsApp ou un appel au **07 68 07 72 19** nous permettent de confirmer l’animal. L’appartement se traite **dès 120 € TTC** ; pour une maison, une péniche habitée ou un local professionnel, le devis est gratuit ([consulter les tarifs](/tarifs/deratisation)).' },
      { t: 'On remonte la piste', x: 'Sur place, le technicien part du dernier repas connu. Il démonte la plinthe de cuisine, éclaire l’arrière des appareils, suit les tuyaux jusqu’à la gaine ou au garage. Il distingue l’endroit où l’animal mange, celui où il dort et celui par lequel il est entré.' },
      { t: 'On remplace le menu', x: 'Une fois la nourriture enfermée, les pièges deviennent bien plus attirants. Nous les disposons par deux, au contact du mur, et complétons par des plaques engluées sur les passages étroits. L’appât biocide, réservé à certaines situations, reste dans un coffret fermé à clé.' },
      { t: 'On ferme la cuisine… et le mur', x: 'Les captures ont cessé : nous obturons les accès au mortier, au cuivre, à l’inox ou au grillage. Un autre passage a lieu si besoin, dans le cadre prévu par le devis. L’attestation est remise, et la **garantie** court pendant **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Viry-Châtillon (91170) : cinq cas types, classés par garde-manger',
    cas: [
      { t: 'Le sac de croquettes du garage', x: 'Cas type d’un pavillon : le sac est percé par-dessous, le chien n’a rien dit. Nous plaçons les pièges le long du mur du fond, hors de portée de l’animal, puis nous fermons l’angle de la porte par lequel la souris passait. La nourriture passe dans un bac rigide, sans quoi le traitement tourne en rond.' },
      { t: 'La cuisine ouverte d’un appartement', x: 'Des miettes sous l’îlot, des crottes sous le lave-vaisselle, aucun trou visible. La plinthe se démonte et révèle la traversée des tuyaux. Plaques engluées derrière le socle, fibre d’inox et mortier autour de la colonne, puis contrôle des logements contigus si les voisins sont d’accord.' },
      { t: 'Le local à déchets d’une résidence', x: 'Des sacs déposés à côté des bacs, une porte qui ne se referme plus. Avec le syndic, nous traitons le local et la gaine voisine, puis nous proposons un réglage de la porte et un affichage simple. Sans cela, chaque soir remet le couvert.' },
      { t: 'La réserve d’un magasin d’alimentation', x: 'Un paquet de céréales grignoté dans un lot. Nous intervenons hors ouverture, isolons le lot suspect, relevons les stocks du sol et repérons les accès côté livraison. Le commerçant conserve l’attestation avec ses procédures d’hygiène.' },
      { t: 'La cabine d’une péniche habitée', x: 'Un espace réduit, des planchers doublés, des provisions dans chaque coffre. Nous vidons les coffres un par un, posons des pièges mécaniques dans les fonds secs et protégeons le passage des câbles. L’amarre et la passerelle sont examinées comme des accès.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Viry-Châtillon : qui paie, l’occupant qui cuisine ou le propriétaire des murs ?',
    paras: [
      'La question tourne vite à la dispute : « c’est vous qui laissez traîner », « c’est votre mur qui est troué ». La loi du 6 juillet 1989, article 6, donne un point d’appui : le bailleur remet un logement exempt de toute infestation d’espèces nuisibles et de parasites. Service-public.fr range la même exigence parmi les critères de décence. À Viry-Châtillon, **45,7 %** des ménages sont locataires et **26,6 %** habitent un logement social (Insee, 2023).',
      'Locataire, informez le bailleur par un écrit daté, avec une photo du passage et une autre de l’emballage : la première montre l’état du bâti. Rangez vos denrées en attendant, votre bonne foi en sera d’autant plus claire. Si l’on vous oppose un défaut d’entretien, l’**ADIL** vous renseignera sur votre cas, et le conciliateur de justice peut rapprocher les deux parties.',
      'Propriétaire occupant, comme **52,6 %** des ménages, vous financez le traitement de votre logement, tandis que le syndic prend en main les parties communes. Leur dératisation est une charge récupérable auprès des locataires (Service-public.fr). Pour vous préparer à en discuter en assemblée, lisez [nuisibles : qui paie en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’habite face au lac de Viry-Châtillon : dois-je m’attendre à avoir des souris ?', a: 'Non, la vue sur l’eau n’est pas un critère. Une souris trouve l’humidité nécessaire dans ce qu’elle mange. Vérifiez plutôt le local à déchets, la cave et le tour des tuyaux de votre cuisine. En revanche, un gros rongeur aperçu sur la rive est sans doute un rat.' },
    { q: 'Je nourris les oiseaux dans mon jardin de Port-Aviation : faut-il arrêter ?', a: 'Pas nécessairement, mais éloignez la mangeoire de la façade, ne mettez que la quantité du jour et ramassez ce qui tombe. Gardez le sac de graines dans un bidon à couvercle. Si des crottes apparaissent dans le garage, suspendez le nourrissage pendant le traitement.' },
    { q: 'La crue de l’Orge ou de la Seine peut-elle envoyer des souris chez moi ?', a: 'Une montée d’eau chasse les rongeurs des endroits inondés, souris comprises, vers des locaux secs. Après un épisode, inspectez la cave et le garage, videz ce qui a pris l’eau et contrôlez les seuils. Si les trous sont larges et les crottes longues, pensez au rat.' },
    { q: 'Mon immeuble des Coteaux de l’Orge est en travaux : qui rebouche les percements ?', a: 'L’entreprise du chantier, sous la conduite du bailleur ou du maître d’ouvrage. Signalez par écrit tout trou resté ouvert derrière votre évier ou dans vos toilettes, photo à l’appui. S’il y a déjà des crottes, demandez que la dératisation soit faite avant la pose du nouveau coffrage.' },
    { q: 'Sur le Plateau, plusieurs voisins ont des souris : un seul traitement suffit-il ?', a: 'Il peut suffire s’il couvre la colonne et le sous-sol, pas s’il se limite à une cuisine. Prévenez le bailleur à plusieurs, en indiquant les étages. Nous organisons alors la pose le même jour dans les logements ouverts et dans les parties communes, avec un gestionnaire comme interlocuteur.' },
    { q: 'Traitez-vous les péniches habitées en bord de Seine ?', a: 'Oui, comme tout autre logement, sur devis gratuit. Donnez-nous l’emplacement, la longueur du bateau, l’accès à pied et la présence d’enfants ou d’animaux. Des pièges et des plaques placés au sec conviennent bien à ces volumes étroits, et la fermeture porte surtout sur les passages de câbles.' },
    { q: 'Mon commerce est au bord de la nationale 7 : quelles preuves dois-je garder ?', a: 'Le règlement (CE) 852/2004 demande aux exploitants du secteur alimentaire des procédures pour maîtriser les nuisibles. Conservez l’attestation d’intervention, le plan des dispositifs et vos propres relevés de contrôle. En dehors de l’alimentaire, ces documents restent utiles face à un bailleur ou un assureur.' },
    { q: 'Je tiens un hôtel à Viry-Châtillon : où une souris se nourrit-elle ?', a: 'Dans l’office du petit-déjeuner, près des distributeurs, puis dans les chambres où l’on grignote. Nous inspectons ces endroits hors de la présence des clients, avec un véhicule banalisé sur demande. Pour les petits hébergements, notre article [souris dans un gîte](/blog/souris-piege-glu-gite-location) donne d’autres repères.' },
    { q: 'La souris a goûté mon paquet de pâtes : puis-je garder le reste ?', a: 'Non, jetez le paquet entamé et ceux qui portent des traces d’urine ou de crottes. Les conserves en métal intactes se lavent. Nettoyez l’étagère à l’humide avant de la remplir. Gardez toutefois une photo de l’emballage rongé, utile pour le technicien et pour le bailleur.' },
    { q: 'Quel appât mettre dans un piège à souris ?', a: 'Une toute petite noix de pâte à tartiner ou de beurre de cacahuète, étalée pour que la souris doive insister. Un morceau de fromage se vole plus facilement. Retirez surtout les autres aliments, sinon l’appât n’a aucun intérêt. L’emplacement compte encore plus : [où le poser](/blog/ou-poser-piege-a-souris).' },
    { q: 'Si je range toute la nourriture, la souris partira-t-elle d’elle-même ?', a: 'N’y comptez pas. Il reste des miettes derrière le four, un sachet chez le voisin, une gamelle. Le rangement ne remplace pas le traitement, il le rend plus rapide, car une souris privée de choix s’intéresse davantage aux pièges. Il faut ensuite reboucher.' },
    { q: 'Une cuisine impeccable peut-elle recevoir une souris ?', a: 'Oui, et vous n’avez pas à en rougir. L’animal entre pour la chaleur, passe par une gaine et se contente de très peu. La propreté aide à le repérer plus tôt, puisque la moindre crotte se remarque. Nous ne jugeons personne : nous cherchons un trou.' },
    { q: 'Combien coûte un dératiseur pour des souris à Viry-Châtillon ?', a: 'Le traitement d’un appartement est facturé **dès 120 € TTC**. Maison, commerce, bateau-logement et immeuble sont sur devis, gratuit et sans engagement. Pour connaître les éléments qui font varier la somme, voyez la page [tarifs de la dératisation](/tarifs/deratisation).' },
    { q: 'Mon congélateur au garage a un câble mordu : que faire ?', a: 'Débranchez-le ou coupez le circuit, puis faites remplacer le câble avant de le remettre en service. L’université de Californie signale un risque d’incendie avec les fils rongés. C’est une urgence pour l’électricité, et un signe de présence régulière qui justifie de nous appeler.' },
    { q: 'La gamelle du chat reste pleine la nuit : est-ce un problème ?', a: 'Oui, c’est un repas servi à heure fixe. Retirez-la avant de vous coucher et passez une éponge autour. Un chat capture parfois une souris, mais il n’entre pas dans une cloison. Dites-nous où il circule, afin que les pièges soient placés hors de son atteinte.' },
    { q: 'Comment nettoyer un tiroir à couverts où une souris est passée ?', a: 'Aérez trente minutes, mettez des gants, mouillez le tiroir avec un volume d’eau de Javel pour neuf volumes d’eau et laissez agir cinq minutes. Essuyez au papier, puis lavez les couverts à l’eau chaude et au détergent. Ne soufflez pas dedans et ne secouez pas le bac à sec.' },
    { q: 'Les appareils à ultrasons protègent-ils un garde-manger ?', a: 'Nous ne vous le conseillons pas : leur utilité est très limitée d’après l’université de Californie. Des boîtes hermétiques coûtent moins cher et agissent tous les jours. Le détail de notre avis se trouve dans [ultrasons contre les rongeurs](/blog/ultrasons-anti-rongeurs-efficaces).' },
    { q: 'Peut-on vous appeler un samedi soir avant un repas de famille ?', a: 'Oui, nous répondons aussi le week-end et en soirée. Nous vous dirons quoi jeter, quoi laver et comment isoler la cuisine, puis nous fixerons un passage selon les disponibilités. Si l’urgence touche un enfant en bas âge ou un câble à nu, précisez-le dès le début.' },
    { q: 'Autour de Viry-Châtillon, où vous déplacez-vous ?', a: 'De l’autre côté de l’Orge, nous avons une page [souris à Savigny-sur-Orge](/souris/savigny-sur-orge). Nous recevons aussi les demandes de Grigny, Juvisy-sur-Orge, Draveil et Morsang-sur-Orge : la page [souris dans tout le département de l’Essonne](/souris/essonne) rassemble les informations utiles.' },
    { q: 'La garantie reste-t-elle valable si je recommence à stocker au garage ?', a: 'Oui, elle dure **un an** sur les zones traitées, et personne ne viendra compter vos paquets de pâtes. Nous vous demandons seulement de garder les denrées dans des contenants fermés et de nous prévenir vite. Une souris signalée le premier jour se reprend plus aisément qu’une nichée.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_VIR,
    WIKI_VILLE,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Viry-Châtillon (91170) : l’essentiel, sans accuser le lac',
      points: [
        '**La vraie cause** : de la nourriture accessible et un passage ouvert, pas la proximité de l’eau.',
        '**Le premier indice** : un emballage percé, puis des crottes de 3 à 6 mm autour.',
        '**La bonne question** : où mange-t-elle, où dort-elle, par où passe-t-elle ?',
        '**Le geste le plus rentable** : mettre les réserves sous couvercle rigide dès ce soir.',
        '**Le traitement** : pièges et plaques sur le trajet, appâts sous clé si la situation l’exige.',
        '**Le tarif** : dès 120 € TTC en appartement, devis gratuit dans les autres cas ([tarifs](/tarifs/deratisation)).',
        '**La fin du dossier** : accès fermés, attestation et un an de garantie.',
      ],
    },
    barometre: 'Nos sources : l’Insee pour la population et les logements castelvirois, Wikipédia pour les quartiers et les cours d’eau, les universités de Californie et du Nebraska pour l’alimentation, la reproduction et les accès de la souris, les CDC américains et Santé publique France pour l’hygiène. La présentation complète du [service souris](/services/souris) détaille le matériel utilisé.',
    interventionNote: 'Pour voir comment une souris se fait prendre entre son abri et son repas, lisez [notre chantier de Paris 11e](/blog/souris-plaque-engluee-paris-11). Les grattements viennent d’un doublage de cuisine ? [Souris dans les cloisons](/blog/souris-dans-les-murs-cloisons) vous aidera à trouver par où elle sort.',
    methodes: {
      titre: 'Dératiseur à Viry-Châtillon : quel moyen contre une souris bien nourrie ?',
      intro: 'Le meilleur piège échoue à côté d’un sac de riz ouvert. Nous commençons donc par réduire l’offre, puis nous choisissons le dispositif selon le lieu et les personnes qui y vivent.',
      items: [
        { t: 'Le piège mécanique, près du repas', x: 'Posé contre le mur entre le nid supposé et la nourriture, en double. C’est notre premier choix dans un garage, un cellier ou un arrière de magasin.' },
        { t: 'La plaque engluée, sur le trajet étroit', x: 'Derrière un socle de cuisine ou un réfrigérateur, au sec, collée à la paroi. Elle est contrôlée puis retirée, jamais oubliée en place.' },
        { t: 'Le piège connecté, là où l’on ne va pas', x: 'Faux plafond de boutique, local technique, logement inoccupé : l’alerte prévient de la capture et évite les ouvertures inutiles.' },
        { t: 'Le poste d’appâtage, sous clé', x: 'Pour une infestation étendue dans des parties communes. Le produit est réservé aux professionnels, l’effet demande plusieurs jours et l’emplacement est noté.' },
        { t: 'L’Ekomille, sans raticide', x: 'Une solution [multicapture](/services/deratisation-ecologique) qui convient aux abords d’un potager ou aux personnes qui refusent tout biocide.' },
      ],
    },
    pourquoi: {
      titre: 'Éliminer les souris à Viry-Châtillon : notre manière de faire en six points',
      items: [
        { t: 'Une enquête avant le matériel', x: 'Nous reconstituons le trajet entre nourriture, nid et accès. Le nombre de pièges en découle.' },
        { t: 'Le bon rongeur', x: 'Au bord de l’eau, la confusion avec le rat coûte du temps. L’identification est faite dès les premières photos.' },
        { t: 'Des conseils de rangement utiles', x: 'Concrets, sans leçon de morale : quel bocal, quelle étagère, quelle gamelle retirer.' },
        { t: 'Une qualification vérifiable', x: 'Le Certibiocide est exigé pour employer les produits professionnels ; nos techniciens l’ont tous.' },
        { t: 'Un rebouchage dans la foulée', x: 'Les accès sont fermés après les captures, avec un matériau choisi pour le support et l’humidité.' },
        { t: 'Un budget sans surprise', x: 'Devis gratuit avant le début du traitement, sur photos ou après une visite.' },
      ],
    },
    attente: {
      titre: 'Ce soir à Viry-Châtillon : couper les vivres à la souris avant notre venue',
      faire: [
        'Vider l’**étagère du bas** et passer les denrées sèches en bocaux.',
        'Sortir la **poubelle** et fermer son couvercle avant la nuit.',
        'Retirer **gamelles et fruits** entre le coucher et le petit-déjeuner.',
        'Garder **l’emballage rongé** en photo, puis le jeter dans un sac fermé.',
        'Tirer le **grille-pain et le four** pour voir ce qu’il y a derrière.',
      ],
      eviter: [
        'Laisser un **appât empoisonné** du commerce près des aliments.',
        'Relâcher la souris **au bord du lac** : à 800 mètres, elle peut revenir.',
        'Souffler ou balayer les **crottes** du plan de travail.',
        'Boucher avec du **papier d’aluminium** et penser l’affaire réglée.',
        'Déplacer le **sac de croquettes** du garage vers la cuisine.',
      ],
      note: 'La distance de 800 mètres est donnée par l’université de Californie. Pour les précautions pendant le ménage, reportez-vous à [la leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention), un article qui parle aussi des berges.',
    },
    tarifsIntro: 'Le traitement contre les souris est proposé dès 120 € TTC pour un appartement castelvirois. Une maison, une péniche habitée, une réserve de commerce ou un immeuble sont étudiés sur devis gratuit, selon les accès à fermer et les locaux à équiper.',
    garantie: {
      titre: 'Viry-Châtillon : une garantie d’un an contre le retour des souris',
      paras: [
        'Vous retrouvez un sachet percé dans une pièce déjà traitée ? Pendant les douze mois de garantie, nous reprenons l’enquête : même trajet, autre trou, ou simple crotte ancienne tombée d’un meuble. La réponse tient en une visite et, s’il le faut, en un nouveau traitement de la zone.',
        'Pour nous aider, gardez l’habitude d’un regard sur l’étagère du bas une fois par semaine. Un emballage intact et un sol net sont les meilleures preuves que les accès tiennent toujours.',
      ],
    },
    pros: {
      titre: 'Restaurants, hôtels, magasins et résidences de Viry-Châtillon : protéger les stocks des souris',
      intro: 'Un professionnel perd deux fois avec une souris : la marchandise, puis la confiance. Nous intervenons en dehors des heures d’accueil et adaptons les dispositifs à la place occupée par la nourriture.',
      items: [
        { t: 'Restaurants et métiers de bouche', x: 'De la livraison à la plonge, chaque endroit où un aliment attend est inspecté. L’attestation complète les procédures demandées par le règlement 852/2004.' },
        { t: 'Hôtels', x: 'La commune en compte trois, pour 166 chambres (Insee). L’office, la lingerie et les gaines sont les points à surveiller en premier dans ce type d’établissement.' },
        { t: 'Commerces et entrepôts', x: 'Palettes décollées des murs, quai refermé entre deux camions, coin repas du personnel tenu propre : nous joignons ces conseils au traitement.' },
        { t: 'Syndics, bailleurs et foyers', x: 'Local à déchets, colonnes et cuisines partagées sont traités dans un même devis, avec des dates convenues avec le gestionnaire.' },
      ],
    },
    prevention: {
      titre: 'Des placards sans souris à Viry-Châtillon : cinq réflexes à garder toute l’année',
      items: [
        { t: 'Au retour des courses', x: 'Ouvrez les cartons dans l’entrée et videz-les tout de suite. Un emballage déjà rongé repart avec la poubelle.' },
        { t: 'Au rangement', x: 'Verre, métal ou plastique épais pour la farine, le riz, les céréales, les biscuits et la nourriture des animaux.' },
        { t: 'Après le repas', x: 'Un coup d’éponge sous le grille-pain et un balai sous la table, sauf en présence de crottes, qui se ramassent mouillées.' },
        { t: 'Une fois par saison', x: 'Démontez la plinthe de cuisine et inspectez les tuyaux. Le mortier fissuré se reprend avant l’hiver.' },
        { t: 'Au jardin', x: 'Pas de pain ni de restes cuits dans le compost, des fruits tombés ramassés, un bidon pour les graines.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Viry-Châtillon (91170) : quand la cuisine doit servir demain',
      paras: [
        'Biberons sur le plan de travail, service du lendemain, fil dénudé derrière le four : certaines cuisines ne peuvent pas attendre. Signalez l’**urgence** au **07 68 07 72 19**, par téléphone ou sur WhatsApp, tous les jours et aussi le soir. Nous vous aidons à isoler la pièce, puis nous convenons du passage.',
        'Dites-nous ce qui a été rongé, dans quelle pièce et depuis quand. Avec ces trois réponses, l’exterminateur prépare les bons dispositifs. Il engage le traitement sur place, pendant que vous remettez les denrées saines à l’abri.',
      ],
    },
    mairieNote: 'Des rongeurs autour d’un banc, d’une aire de pique-nique ou d’une berge de Viry-Châtillon concernent l’espace public : prévenez la mairie en précisant le lieu et l’heure. Dans un logement, un commerce ou une copropriété, c’est au responsable du lieu de commander le traitement.',
  },
}
export default fiche
