import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Santeny (refonte du 19/12/2026). Faits sur la ville : infos.py (geo.api.gouv.fr 94070 : 3 913 habitants, 10,03 km²,
// 390 hab/km²) et extrait Wikipédia du dossier maquettes/outils/derat-blocs/dossiers/santeny.txt (pas d’article complet dans
// maquettes/outils/derat-blocs/wiki/) : plateau briard en Brie française, forêt de Notre-Dame au nord, Réveillon qui traverse la
// commune, climat Météo-France, logement en 2020 (94,9 % de résidences principales, 4,6 % de logements vacants, 76,9 % de maisons,
// 22 % d’appartements, 75,6 % de propriétaires), RN 19 et Francilienne à 2 km, deux lignes de bus (destinations seulement),
// première mention en 1138, occupation anglaise de 1419 à 1439, fief de Montanglos et son portail, Templiers puis Hospitaliers et
// commanderie, propriété dite la Commanderie bâtie au XVIIIe siècle à la place de l’ancienne, prospérité au XIXe siècle, déclin des
// vignes à partir de 1875 et culture de la rose, château de Santeny (1868), lavoir communal (1881), église Saint-Germain reconstruite
// en 1880, écoles des 40-Arpents et un collège.
// Rue des Marais (abreuvoir), voie aux Vaches, mare de la forêt de Notre-Dame : descriptions des photos Commons.
// Voisines : Marolles-en-Brie (article Marolles : Santeny à l’est), Villecresnes (article Villecresnes : Santeny au sud-est),
// La Queue-en-Brie (article La Queue-en-Brie : Santeny au sud), Mandres-les-Roses (article Mandres : Santeny au nord-est),
// Sucy-en-Brie (dossier Sucy : limitrophe par des chemins du bois Notre-Dame). Orientations non écrites, faute de source directe.
// Écartés : distance à Notre-Dame (absente de l’extrait), nombre total de logements (chiffres manquants dans l’extrait), chevaliers
// et seigneurs nommés, ministre acquéreur de 1730-1732 (dates divergentes : écrit « au XVIIIe siècle »), grand-duc du château de
// Choigny, architecte de la rue des Marais et autres personnalités, nom du collège (nom de personne), réseaux et numéros de bus
// (opérateurs), « commune aux pins » et surfaces IGN (page chenilles, pas l’extrait), vierge à l’enfant et vitrail (sans lien utile).
// Photos : cinq inédites pour Santeny (lavoir, la Commanderie, château, mare de la forêt de Notre-Dame, voie aux Vaches) ; aucune
// n’est utilisée par les pages puces ou chenilles de la ville. lavoir.jpg (Fontaine_Lavoir_Richard) est un fichier Commons distinct
// de cour-du-lavoir.jpg (page puces) ; foret-de-notre-dame-mare.jpg (Thesupermat) est distinct de mare-aux-renards.jpg (page puces).
const GEO = geo('94070', 'Santeny')
const WIKI_VILLE = wiki('Santeny', 'Brie française, forêt de Notre-Dame, Réveillon, logement en 2020, RN 19, histoire de la commanderie, vignes et roses, patrimoine, écoles')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Vieilles pierres autour du lavoir, murs de la Commanderie, parc du château, maisons avec jardin le long du Réveillon et chemins qui filent vers les champs ou la forêt de Notre-Dame : Santeny est un terrain rêvé pour la souris grise. Nous localisons son gîte, installons pièges et boîtiers verrouillés, puis colmatons chaque ouverture de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Santeny (94440) : une commune de maisons entre forêt, rivière et champs',
    paras: [
      'Avec **3 913 habitants** répartis sur **10,03 km²** (Insee), Santeny reste peu dense : **390 habitants au km²** en moyenne. Wikipédia la place en Brie française, sur le **plateau briard** : la **forêt de Notre-Dame** la borde côté nord et le **Réveillon** la traverse. Côté bâti, **76,9 %** des logements sont des maisons individuelles et les trois quarts des habitants (75,6 %) possèdent leur logement, selon les chiffres 2020. Autrement dit, la souris a affaire ici à des maisons avec cave, garage, combles et jardin, rarement à des immeubles.',
      'Il ne lui faut pas plus de **6 mm** de jour pour s’introduire chez vous, et elle n’a pas à chercher d’eau : l’université de Californie explique que ses aliments couvrent ce besoin. Son terrain de vie se limite à quelque **9 mètres** autour du nid, d’après la même source. Notre **société de dératisation** part de ce trait : l’endroit où vous la voyez indique à peu près où elle dort, et le traitement se construit autour de cette cachette.',
      'Partis de **Saint-Maurice**, nos techniciens titulaires du **Certibiocide** rejoignent Santeny tous les jours, soirs et week-ends inclus. Des crottes nettement plus grosses, un terrier au jardin ? Voyez la [dératisation à Santeny](/deratisation/santeny). Des petites bêtes plates et brunes sous l’évier relèvent de la page [cafards à Santeny](/cafards/santeny), et un chat qui se gratte au retour du jardin de [puces à Santeny](/puces/santeny).',
    ],
  },
  chiffres: [
    { valeur: '390 hab/km²', texte: 'à Santeny selon l’Insee : une commune aérée où les maisons gardent de grands jardins, avec haies, potagers et remises, qui servent d’escales à une souris venue des champs ou de la lisière.', source: GEO },
    { valeur: '76,9 %', texte: 'des logements santenois étaient des maisons individuelles en 2020 (Wikipédia) : caves, vides sanitaires, garages et greniers forment l’essentiel des cachettes à inspecter.', source: WIKI_VILLE },
    { valeur: '4,6 %', texte: 'de logements vacants la même année (Wikipédia) : une maison fermée plusieurs mois laisse aux rongeurs tout le temps de s’y installer avant que quelqu’un s’en aperçoive.', source: WIKI_VILLE },
    { valeur: '5 ou 6 semaines', texte: 'après sa naissance, une souris peut déjà se reproduire, indique l’université de Californie, et la gestation ne dure que 18 à 21 jours : en un automne, un couple entré par un soupirail fonde une famille.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Santeny : lavoir, Commanderie, château, forêt et chemins des champs',
    intro: 'L’extrait Wikipédia ne découpe pas Santeny en quartiers. Il raconte en revanche un **vieux bourg** cité dès 1138, une **commanderie** passée des Templiers aux Hospitaliers, un **château** de 1868, un massif forestier, celui de **Notre-Dame**, côté nord, et une campagne longtemps plantée de **vignes** puis de **roses**. Nos cinq étapes reprennent ces paysages, chacun avec ses cachettes à souris.',
    zones: [
      {
        nom: 'Le vieux bourg et le lavoir communal',
        texte: 'Mentionnée pour la première fois en 1138, occupée par les Anglais de 1419 à 1439 pendant la guerre de Cent Ans, la commune garde au centre un **lavoir communal** daté de 1881 et l’**église Saint-Germain**, reconstruite en 1880 (Wikipédia). Autour, maisons anciennes, murs de pierre, cours et dépendances : un bâti où les joints s’usent et où les caves restent fraîches et calmes. Une souris y trouve sans peine une fente au pied d’un mur. Notre traitement débute par le tour des façades et des soupiraux.',
        photo: photoVille('santeny', 'lavoir.jpg', 'Le lavoir de Santeny, bassin couvert d’un toit de tuiles sur piliers de pierre', 'Le **lavoir de Santeny** et ses piliers de pierre : dans le vieux bourg, les maçonneries anciennes cachent des fentes que la souris repère vite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fontaine_Lavoir_Richard_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La Commanderie et ses hauts murs',
        texte: 'Les Templiers possèdent des biens à Santeny dès le Moyen Âge ; leur commanderie revient ensuite aux Hospitaliers, puis l’ancienne forteresse est rasée au XVIIIe siècle pour laisser place à l’actuelle propriété dite **la Commanderie**, ouverte sur la rue (Wikipédia). Haut mur clair, portail, bâtiments de service : derrière ce type d’enceinte, remises et greniers restent fermés des semaines entières. Une souris s’y installe dans les cartons et les vieux tissus, puis gagne les pièces chauffées par les gaines et les planchers.',
        photo: photoVille('santeny', 'commanderie.jpg', 'La maison dite la Commanderie à Santeny, haut mur clair et portail bleu', 'La **Commanderie**, son haut mur et son portail bleu : dans les dépendances d’une grande propriété, la souris profite des pièces que l’on ouvre rarement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Commanderie_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'Le château de 1868 et les grandes propriétés',
        texte: 'Wikipédia date le **château de Santeny** de 1868 ; parmi les anciens fiefs de la commune figure **Montanglos**, dont on voit encore le portail. Façade claire, toit d’ardoise à lucarnes, haie : ces demeures ont des combles vastes, des caves profondes et des communs. Le cheminement d’une souris y est long, de la cave à la toiture par les conduits et les doublages. Nous y travaillons étage par étage, en repérant les fils rongés et les isolants déchiquetés dans les combles.',
        photo: photoVille('santeny', 'chateau.jpg', 'Le château de Santeny, façade claire et toit d’ardoise à lucarnes au-dessus d’une haie', 'Le **château de Santeny**, toit d’ardoise et lucarnes : sous une toiture de cette ampleur, la souris trouve dans l’isolant de quoi bâtir son nid.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Santeny_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La forêt de Notre-Dame, au nord',
        texte: 'Au nord, Santeny est bordée par la **forêt de Notre-Dame** (Wikipédia). Les maisons voisines de la lisière vivent avec un réservoir de petits rongeurs à quelques pas. Wikipédia donne moins d’un an d’espérance de vie à une souris en plein air, mais deux à trois ans à l’abri. Cette différence explique son intérêt pour un garage tempéré ou une cave dès l’automne. Côté forêt, le traitement commence par les ouvertures basses : grille de vide sanitaire, seuil du garage, porte de l’abri de jardin.',
        photo: photoVille('santeny', 'foret-de-notre-dame-mare.jpg', 'Une mare dans la forêt de Notre-Dame, qui borde Santeny', 'Une **mare de la forêt de Notre-Dame** : le massif touche Santeny au nord, et les jardins de lisière reçoivent la visite des petits rongeurs.', 'Thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:For%C3%AAt_de_Notre-Dame_-_une_mare_-_001.jpg'),
      },
      {
        nom: 'La voie aux Vaches et les chemins des champs',
        texte: 'Au XIXe siècle, Santeny doit sa prospérité aux terres briardes ; dès 1875, la fin des vignes entraîne un recul de la population, que la conversion des terres à la **rose** ne compense pas (Wikipédia). Il en reste des chemins ruraux comme la **voie aux Vaches**, filet de terre entre herbes hautes et arbres. Talus, friches et bords de champs la nourrissent et la cachent l’été. Les pavillons qui donnent sur ces chemins surveillent l’automne venu leur abri de jardin, leur composteur et leurs réserves de graines.',
        photo: photoVille('santeny', 'voie-aux-vaches.jpg', 'La voie aux Vaches à Santeny, chemin étroit entre deux bandes d’herbe haute et des arbres', 'La **voie aux Vaches**, entre herbes hautes et arbres : sur ces chemins ruraux, la souris vit dehors l’été avant de se rapprocher des maisons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Vaches_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Santeny : quatre images pour l’identifier sans erreur',
    intro: 'Discrète, la souris domestique s’active à la brune et en fin de nuit ; l’université du Nebraska lui prête jusqu’à 40 allers-retours quotidiens hors du nid. Chez vous, ce sont donc ses dégâts qui parlent les premiers. Comparez avec ces clichés ; pour un avis, envoyez le vôtre par WhatsApp.',
    items: [
      {
        nom: 'L’animal : petit, gris, longue queue',
        texte: 'Taille totale **13 à 18 cm**, queue de **7,5 à 10 cm** incluse, selon l’université de Californie ; poids de **11 à 30 g** d’après Wikipédia. Un saut vertical d’environ **25 cm** est à sa portée (université du Nebraska). Le doute avec un jeune rat se lève avec quelques critères simples, réunis dans [notre comparatif rat et souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Petite, grise, oreilles rondes et queue fine : à Santeny, on la croise plutôt dans le garage ou la cave d’une maison qu’au grand jour.' },
      },
      {
        nom: 'Les crottes, indice numéro un',
        texte: 'Noires et fines, elles font **3 à 6 mm**, et chaque animal en produit **50 à 75** quotidiennement selon les chiffres de l’université du Nebraska : pied des murs, tiroirs, étagères du cellier. Pas de balai : Santé publique France compte la souris parmi les porteurs de **leptospirose**, quand l’université californienne évoque **salmonellose** et **chorioméningite lymphocytaire**. En images : [savoir lire une crotte de rongeur](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Ces **crottes**, posées à côté de pièces, donnent l’échelle : photographiez celles de votre cellier de la même façon pour nous permettre de trancher.' },
      },
      {
        nom: 'Les provisions entamées',
        texte: 'Paquet de riz percé, sac de graines pour oiseaux éventré dans le garage, lambeaux de papier essuie-tout au fond d’un meuble, **odeur musquée** persistante : la souris a pris ses habitudes. Elle bâtit son nid en déchiquetant papier, laine de verre ou textile, et le cache sous un meuble de cuisine, dans un doublage ou dans un carton de grenier. Que faire dès la découverte : [une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes contre la cloison d’un placard** : dans une maison de Santeny, cette piste mène en général au meuble d’évier ou à l’arrière du réfrigérateur.' },
      },
      {
        nom: 'Les interstices du bâti ancien',
        texte: 'Une ouverture de **6 mm** suffit. Dans les maisons de pierre du bourg comme dans les pavillons récents, les points faibles se ressemblent : joint creusé, soupirail sans grille, jour sous la porte du garage, tuyau traversant un mur, aération de vide sanitaire abîmée. Pour les obturer, l’université du Nebraska retient le cuivre en treillis, l’inox en fibre, le grillage à petites mailles et le mortier. Notre inventaire des entrées : [par où passent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris réfugiée entre un mur et une pierre** : le long des vieux murs du bourg, ces fentes sont nos premières cibles de rebouchage.' },
      },
    ],
  },
  local: {
    titre: 'Souris à Santeny : rivière, hiver, maisons fermées et trafic routier',
    paras: [
      'Le **Réveillon** traverse Santeny (Wikipédia). On croit parfois que l’eau attire les souris ; or l’université de Californie précise que cette espèce se passe de boire. Ce qui compte pour elle, ce sont les jardins, les haies et les remises des maisons riveraines. Au bord de l’eau, des terriers ou des crottes de grande taille signalent plutôt un rat, traité sur la page [dératisation à Santeny](/deratisation/santeny).',
      'Wikipédia rattache Santeny, d’après Météo-France, au climat océanique altéré : printemps assez sec, hiver froid. Une cave tiède ou une chaufferie deviennent alors un abri recherché. À couvert, les naissances s’enchaînent : l’université de Californie compte **5 à 10 portées annuelles**, de 5 ou 6 souriceaux en moyenne. C’est pourquoi le traitement doit démarrer dès les premières crottes, avant que plusieurs générations ne se soient succédé dans la maison.',
      'En 2020, Wikipédia relevait **4,6 %** de logements vacants. Une maison inoccupée, une résidence en attente de vente ou une dépendance que l’on ne visite plus offrent à la souris un abri que personne ne dérange. À la réouverture, on découvre des nids dans les matelas, des câbles grignotés et des réserves souillées. Avant une remise en location ou une vente, une inspection suivie d’un traitement évite les mauvaises surprises au nouvel occupant.',
      'Santeny se trouve sur la **RN 19** et à deux kilomètres de la **Francilienne** (N104), et deux lignes de bus la relient à Créteil d’un côté, à Boissy-Saint-Léger et Brie-Comte-Robert de l’autre (Wikipédia). Livraisons, colis, sacs de terreau achetés en jardinerie : une souris peut aussi arriver cachée dans un carton. Vider les emballages dehors et ranger les sacs entamés dans des bacs fermés fait partie de la prévention, au même rang que le rebouchage.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Santeny (94440) : notre protocole en quatre étapes',
    etapes: [
      { t: 'L’estimation à distance', x: 'Une photo des dégâts transmise par WhatsApp, ou un échange au **07 68 07 72 19**, et nous savons à quel rongeur nous avons affaire. Le tarif vous est annoncé sans déplacement : **dès 120 € TTC** pour un appartement, devis gratuit pour une maison, une dépendance ou un local professionnel ([tous nos tarifs](/tarifs/deratisation)).' },
      { t: 'Le repérage complet', x: 'Notre technicien visite la maison de bas en haut : cave, vide sanitaire, garage, cuisine, combles, abri de jardin. Il suit crottes et traces de grignotage jusqu’au nid et recense, dedans comme dehors, toutes les ouvertures atteignant 6 mm.' },
      { t: 'La mise en place des pièges', x: 'Pièges mécaniques ou connectés posés en binômes, à 3 mètres d’intervalle tout au plus le long des chemins de la souris (université de Californie), plaques engluées contre les plinthes, **postes d’appâtage** verrouillés au biocide professionnel. Pour un traitement sans raticide, nous installons le [piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Colmatage, contrôle, garantie', x: 'Quand plus rien ne se prend, nous obturons chaque passage avec le matériau qui convient au support. Nous revenons ensuite mesurer l’efficacité du traitement, et prévoyons un second passage si besoin. Vous gardez une attestation, et notre **garantie d’un an** couvre les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Santeny (94440) : cinq situations rencontrées en Brie',
    cas: [
      { t: 'La maison de pierre du bourg', x: 'Crottes dans le cellier, grattements dans le plancher : la souris remonte de la cave par un joint de pierre creusé ou le passage d’une canalisation. Nous traitons cave et rez-de-chaussée, puis rebouchons au mortier les ouvertures relevées le long des murs.' },
      { t: 'Le pavillon en lisière de forêt', x: 'Graines pour oiseaux attaquées dans le garage, puis traces dans la buanderie aux premiers froids. Pièges au garage et dans la maison, grillage fin sur les aérations basses, seuil de porte calfeutré, conseils pour éloigner bûches et composteur de la façade.' },
      { t: 'La maison restée fermée', x: 'Au retour après plusieurs mois d’absence : nids dans un placard à linge, câbles grignotés, odeur forte. Nous traitons toutes les pièces, signalons les fils abîmés (l’université de Californie cite un risque d’incendie) et refermons les entrées avant la réinstallation.' },
      { t: 'Le grenier d’une grande propriété', x: 'Laine de verre déchiquetée, bruits au-dessus des chambres : sous une vaste toiture, la souris circule entre solives et conduits. Pièges posés sur les passages des combles, postes sous clé aux points stratégiques, puis bouchage des accès entre greniers et étages.' },
      { t: 'L’école ou le commerce alimentaire', x: 'Cantine scolaire, collège, commerce de bouche : toute activité alimentaire relève du règlement (CE) 852/2004 et doit prouver qu’elle tient les nuisibles à distance. Nous passons hors des heures d’accueil, numérotons chaque dispositif et tenons un cahier de relevés que l’inspecteur peut consulter.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Santeny : bailleur, locataire, propriétaire, qui prend en charge ?',
    paras: [
      'À Santeny, 75,6 % des habitants possèdent leur logement (Wikipédia) et règlent donc eux-mêmes le traitement. Si vous louez, retenez l’article 6 de la loi de 1989 sur les rapports locatifs : le propriétaire doit livrer un logement sans infestation de nuisibles ni de parasites, et service-public.fr fait de l’absence d’animaux nuisibles un critère de décence. Des souris dès l’emménagement ? Un courrier au bailleur, accompagné de photos, s’impose.',
      'Dans les résidences de la commune, qui regroupent environ un logement sur cinq (22 % d’appartements en 2020, Wikipédia), caves, locaux à poubelles et vides techniques sont des parties communes. C’est au syndic de les faire dératiser, la dépense pouvant ensuite être répercutée sur les locataires dans les charges, précise service-public.fr. Prévenez le gestionnaire sans tarder : une colonie installée au sous-sol remonte vers les appartements.',
      'Bailleur d’une maison, vous avez intérêt à faire traiter entre deux locations et à conserver notre attestation, qui détaille les pièces traitées et les passages refermés. Le partage des frais est expliqué dans [notre article sur la prise en charge des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour se débarrasser des souris à Santeny ?', a: 'Un appartement démarre à **120 € TTC**. Les maisons, qui forment l’essentiel du parc santenois, font l’objet d’un devis gratuit établi sur photos ou lors d’une visite, selon la surface, les dépendances et le nombre de passages à reboucher. Vous connaissez le prix avant notre déplacement ([tarifs](/tarifs/deratisation)).' },
    { q: 'Un samedi soir, des souris dans la maison : venez-vous en urgence à Santeny ?', a: 'Oui, nous travaillons 7j/7, y compris le soir. Un rongeur près d’un lit d’enfant, une gaine grignotée à côté du compteur, un contrôle sanitaire imminent : un message ou un appel suffit pour caler l’horaire, et un exterminateur quitte Saint-Maurice.' },
    { q: 'Ma maison borde la forêt de Notre-Dame : comment limiter les visites ?', a: 'En rendant la maison hermétique : grillage fin sur les aérations du vide sanitaire, seuils de portes ajustés, bûches stockées loin des murs sur un support, aliments pour animaux sous couvercle. Une fois le traitement fait, c’est cette étanchéité qui tient les souris dehors.' },
    { q: 'J’habite près du Réveillon : la rivière amène-t-elle des souris ?', a: 'Non : d’après l’université de Californie, ses aliments lui fournissent toute l’eau nécessaire. Les jardins et remises de bord de rivière l’intéressent, pas la rivière elle-même. Des terriers sur la berge, des crottes épaisses : pensez plutôt au rat et voyez la [dératisation à Santeny](/deratisation/santeny).' },
    { q: 'Ma maison ancienne près du lavoir a une cave : par où entrent les souris ?', a: 'Par le soupirail, la porte de cave, les joints de pierre creusés et les traversées de canalisations. Six millimètres lui ouvrent le passage. Nous listons ces points de la cave aux combles et rebouchons au mortier ou au treillis métallique, en respectant la maçonnerie ancienne.' },
    { q: 'Notre maison de Santeny est restée vide plusieurs mois : que vérifier en rentrant ?', a: 'Placards à linge, matelas, cartons, arrière de l’électroménager et combles : cherchez crottes, papiers déchiquetés et câbles grignotés. Ne nettoyez rien à sec. Une inspection avant la réinstallation permet de traiter et de refermer les entrées avant que les souris ne se dispersent.' },
    { q: 'Je vends ou je loue ma maison à Santeny : faut-il un traitement avant ?', a: 'C’est prudent si vous avez vu des traces. En location, la loi impose de remettre un logement sans nuisibles ; notre attestation, qui liste les pièces traitées et les passages refermés, vous servira de justificatif auprès du locataire.' },
    { q: 'Les chemins ruraux et les champs autour de Santeny expliquent-ils mes souris ?', a: 'Ils offrent un réservoir proche à la belle saison, comme les talus et les haies. Encore faut-il que la maison lui laisse un passage et des vivres : notre diagnostic porte donc d’abord sur vos ouvertures, vos réserves et vos déchets.' },
    { q: 'Traitez-vous les écoles des 40-Arpents et les bâtiments publics de Santeny ?', a: 'Oui, à la demande du gestionnaire. Les écoles maternelle et élémentaire des 40-Arpents et le collège (Wikipédia) reçoivent nos techniciens en dehors des heures de cours ; chaque piège ou poste y est verrouillé, fixé au sol ou au mur et repéré sur un schéma remis à la direction.' },
    { q: 'Une grande propriété avec dépendances : comment organisez-vous le traitement ?', a: 'Par bâtiment. Nous visitons logis, communs, remises et combles, puis posons un réseau de pièges et de postes numérotés, relevés à chaque passage. Les dépendances peu utilisées reçoivent des pièges connectés, qui signalent une capture à distance.' },
    { q: 'Je cultive des roses et un potager : comment garder la remise sans souris ?', a: 'Rangez semences, bulbes et engrais dans des bidons fermés, posez les sacs sur des étagères et grillagez finement le bas de la porte. Si vous refusez tout raticide près du jardin, le [piège Ekomille](/services/deratisation-ecologique) capture sans produit.' },
    { q: 'Puis-je libérer dans la forêt une souris prise vivante ?', a: 'Ce serait peine perdue : l’université de Californie a constaté des retours de souris lâchées à 800 mètres environ, et la forêt jouxte la commune au nord. Capturer vivant n’a de sens qu’avec des entrées colmatées dans la foulée.' },
    { q: 'Quelles précautions pour nettoyer un placard visité ?', a: 'Une demi-heure d’aération d’abord, puis gants, et pulvérisation d’un mélange d’une part de Javel pour neuf d’eau sur les souillures ; cinq minutes de pose, essuyage au papier, et tout part en sac clos. Balai et aspirateur sont à proscrire, insistent les centres américains de contrôle des maladies ([leptospirose, les bons gestes](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Des bruits dans les combles le soir : souris ou autre animal ?', a: 'De petits grattements rapides au crépuscule et avant l’aube correspondent au rythme de la souris décrit par l’université du Nebraska. Trappe ouverte, nous fouillons l’isolant à la recherche des crottes et du nid, puis posons les pièges sur les passages ([les souris dans les murs](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Quelle différence entre une crotte de souris et une crotte de rat ?', a: 'La taille avant tout : une crotte de souris ne dépasse pas 6 mm (université du Nebraska), celle d’un rat est bien plus grosse. Posez une pièce de monnaie à côté et prenez une photo : nous vous répondons sur cette base.' },
    { q: 'Un boîtier à ultrasons peut-il remplacer votre intervention ?', a: 'Non, l’université de Californie n’y voit qu’un intérêt très réduit. Ce qui fonctionne, c’est la capture au bon endroit puis la fermeture des brèches ([les ultrasons à l’épreuve des faits](/blog/ultrasons-anti-rongeurs-efficaces)).' },
    { q: 'Les souris abîment-elles vraiment les installations électriques ?', a: 'Oui, elles rongent les gaines, ce qui peut aller jusqu’à l’incendie selon l’université de Californie. Pendant notre visite des combles et du garage, nous signalons tout câble entamé, à faire contrôler par un électricien.' },
    { q: 'Faut-il des semaines pour venir à bout des souris ?', a: 'Pas forcément : un piège attrape en général dans les premiers jours, tandis que l’appât d’un poste demande plusieurs jours, d’après l’université de Californie. Tout dépend de la taille de la colonie et des accès à fermer. Une visite de contrôle confirme la fin de l’activité, avec un second passage si besoin.' },
    { q: 'Intervenez-vous dans les communes qui entourent Santeny ?', a: 'Oui, dans ses voisines [Marolles-en-Brie](/souris/marolles-en-brie), [Villecresnes](/souris/villecresnes), [Mandres-les-Roses](/souris/mandres-les-roses), [La Queue-en-Brie](/souris/la-queue-en-brie) et [Sucy-en-Brie](/souris/sucy-en-brie), reliée à Santeny par les chemins du bois Notre-Dame, et dans le reste du [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Une souris réapparaît six mois après : êtes-vous couverts ?', a: 'Oui, la **garantie d’un an** joue : retour sur les lieux traités, recherche de l’accès oublié, nouveau traitement. Pour un devis gratuit, le **07 68 07 72 19** et WhatsApp sont à votre disposition ; un véhicule banalisé est possible sur demande.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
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
      titre: 'Souris à Santeny (94440) : notre mémo en 7 lignes',
      points: [
        '**Budget** : un appartement démarre à 120 € TTC ; maison et dépendances font l’objet d’un devis offert ([nos prix](/tarifs/deratisation)).',
        '**6 mm de jour** : assez pour qu’une souris entre ; chaque passage est colmaté après les captures.',
        '**Un nid tout proche** : guère plus de 9 mètres le sépare des lieux où la souris se montre.',
        '**Des maisons avant tout** : cave, vide sanitaire, garage, combles et abri de jardin sont inspectés.',
        '**Forêt, rivière, champs** : la lisière nourrit les visites, l’étanchéité de la maison décide du reste.',
        '**Pièges, plaques, postes sous clé** ou capture multiple sans raticide.',
        '**Équipe Certibiocide** 7j/7, soirs et week-ends, attestation et garantie d’un an.',
      ],
    },
    barometre: 'Côté biologie, nos références sont deux universités américaines (Californie, Nebraska), Santé publique France et Wikipédia ; pour Santeny, l’Insee et l’article Wikipédia de la commune. Notre démarche complète : [traitement des souris](/services/souris).',
    interventionNote: 'Une intervention réelle, du constat à la dernière capture : [des souris piégées à la plaque engluée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Votre maison accueille des vacanciers ? Voyez aussi [une souris dans un gîte, comment réagir](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Souris à Santeny : nos dispositifs, de la cave au grenier',
      intro: 'Cave du bourg, combles d’une grande propriété, remise au bout d’un jardin : chaque endroit réclame son équipement. Les outils de notre élimination des souris à Santeny :',
      items: [
        { t: 'Pièges à ressort et pièges connectés', x: 'Placés en binômes sur les trajets, jamais distants de plus de 3 mètres. Le modèle connecté envoie une notification à chaque déclenchement, utile dans une dépendance où l’on passe peu.' },
        { t: 'Plaques de glu', x: 'À plat contre les plinthes, sur les chemins de la souris, contrôlées à chaque visite et posées là où aucun enfant ni animal ne peut y accéder.' },
        { t: 'Postes d’appâtage verrouillés', x: 'Boîtier fermé à clé, biocide à usage professionnel, pose par un technicien Certibiocide ; l’appât met quelques jours à agir. Pour caves, garages et greniers.' },
        { t: 'Piège multicapture sans raticide', x: 'Le [système Ekomille](/services/deratisation-ecologique) attrape les rongeurs les uns après les autres sans produit, pratique près d’un potager, d’une roseraie ou d’animaux.' },
        { t: 'Colmatage des entrées', x: 'Les matériaux recommandés par l’université du Nebraska (cuivre, inox, grillage fin, mortier) ferment durablement chaque brèche.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Santeny : ce qui distingue notre société de dératisation',
      items: [
        { t: 'Un prix donné à l’avance', x: 'Un appartement coûte dès 120 € TTC ; pour une maison, le chiffrage sur photos ne vous coûte rien.' },
        { t: 'Un dératiseur qui cherche la source', x: 'Gîte, chemins, nourriture : le traitement s’appuie sur ces trois constats.' },
        { t: 'Le Certibiocide', x: 'Indispensable pour manier les biocides professionnels, et détenu par tous nos techniciens.' },
        { t: 'Des brèches colmatées', x: 'Une fois les captures finies, nous fermons les accès, faute de quoi une autre souris s’installerait.' },
        { t: 'Un rapport écrit', x: 'Pièces traitées, entrées refermées, dispositifs installés : utile face à un locataire, un syndic ou un service d’hygiène.' },
        { t: 'Une équipe voisine, même en urgence', x: 'Au départ de Saint-Maurice tous les jours, en voiture banalisée si vous le préférez.' },
      ],
    },
    attente: {
      titre: 'Avant la visite du technicien à Santeny : à faire, à éviter',
      faire: [
        'Placer farine, riz, graines et croquettes dans des **boîtes hermétiques**.',
        'Sortir la **poubelle** le soir, couvercle rabattu.',
        'Prendre en photo les **traces et les dégâts**, avec une pièce pour l’échelle.',
        'Noter où et quand vous **entendez gratter**.',
        'Laisser libre l’accès à la **cave**, au garage, à la remise et au grenier.',
      ],
      eviter: [
        'Balayer les crottes ou les **aspirer à sec**.',
        'Boucher les trous **avant le diagnostic** : ils guident notre recherche.',
        'Semer des **appâts achetés en jardinerie** dans les pièces de vie.',
        'Laisser **croquettes ou graines** dehors le soir.',
        'Se fier à un **répulsif à ultrasons**.',
      ],
      note: 'Vous voulez savoir où poser un piège de surveillance après notre passage ? Lisez [placer un piège au bon endroit](/blog/ou-poser-piege-a-souris).',
    },
    tarifsIntro: 'À Santeny, le tarif varie selon le bien (appartement, maison avec cave, propriété avec dépendances, local), le nombre de pièces à équiper et les passages à colmater. Comptez 120 € TTC minimum pour un appartement ; une maison se chiffre gratuitement.',
    garantie: {
      titre: 'Une souris réapparaît à Santeny ? Notre garantie d’un an',
      paras: [
        'Un retour trahit en général une entrée oubliée : soupirail derrière une haie, joint de pierre masqué par un meuble, porte de remise mal ajustée, ou maison voisine laissée sans traitement.',
        'Douze mois durant, nous revenons, localisons l’accès et refaisons le traitement des pièces prévues au devis. Si la cause vient d’un terrain voisin, notre compte rendu écrit vous aidera à le faire valoir.',
      ],
    },
    pros: {
      titre: 'Écoles, commerces et propriétés de Santeny : un suivi contre les souris',
      intro: 'Denrées gâchées, câbles abîmés, contrôle d’hygiène compromis : pour un établissement, une souris a des conséquences. Le rythme des visites s’adapte à votre activité.',
      items: [
        { t: 'Écoles et collège', x: 'Interventions hors temps scolaire, dispositifs verrouillés et fixés, plan remis au gestionnaire.' },
        { t: 'Commerces de bouche et restauration', x: 'Postes numérotés, registre des contrôles, attestation conforme au règlement (CE) 852/2004.' },
        { t: 'Grandes propriétés et lieux de réception', x: 'Logis, communs et dépendances suivis bâtiment par bâtiment, pièges connectés dans les espaces peu visités.' },
        { t: 'Bailleurs et gestionnaires', x: 'Traitement entre deux locations ou avant une remise sur le marché, avec rapport détaillé.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : une maison santenoise qui reste fermée aux souris',
      items: [
        { t: 'Les entrées', x: 'Deux fois par an, inspectez soupiraux, seuils, aérations et traversées de tuyaux ; colmatez toute fente de 6 mm et plus.' },
        { t: 'Le jardin', x: 'Bûches sur support loin des murs, pied des haies dégagé, composteur fermé à distance de la maison.' },
        { t: 'La remise et le garage', x: 'Étagères plutôt que sacs au sol, graines et engrais en bidons, porte ajustée.' },
        { t: 'Les absences', x: 'Avant de fermer la maison plusieurs semaines, videz les placards de toute nourriture et vérifiez seuils et aérations.' },
        { t: 'La surveillance', x: 'Un piège témoin le long d’un mur de cave trahit toute réinstallation.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Santeny (94440) : un exterminateur sur le pont 7j/7',
      paras: [
        'Une souris qui se faufile près d’un berceau, une gaine rongée qui sent le chaud derrière un compteur, une cantine qui trouve des crottes avant une inspection : ces **urgences** sont prises en priorité, même en soirée ou un dimanche.',
        'Une photo par WhatsApp ou un appel au **07 68 07 72 19**, et l’horaire comme le prix sont fixés. Notre technicien charge pièges, postes sous clé et matériaux de colmatage à Saint-Maurice : l’élimination démarre dès sa première visite.',
      ],
    },
    mairieNote: 'À Santeny, quand un terrain en friche ou une maison voisine délaissée entretient la présence de souris et que le propriétaire ne donne pas suite, il reste possible d’informer la mairie, garante de la salubrité locale.',
  },
}
export default fiche
