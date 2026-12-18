import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Nogent-sur-Marne : refonte du 18/12/2026. Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/nogent-sur-marne.txt et infos.py ; faits sur la souris : sources de lib/refonte-souris-commun.ts.
const GEO = geo('94052', 'Nogent-sur-Marne')
const WIKI = wiki('Nogent-sur-Marne', 'coteau, Marne, port de plaisance, quartiers, logement, transports, viaduc, guinguettes, histoire')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Un coteau qui dévale jusqu’à la Marne, des maisons anciennes à caves dans le vieux Nogent, un marché couvert près du pavillon Baltard, des pontons et des guinguettes au bord de l’eau : à Nogent-sur-Marne, la souris change de logis en même temps que d’altitude. Nous trouvons son nid, la piégeons et fermons les fentes de 6 mm par où elle s’invite.',
  societe: {
    titre: 'Société de dératisation à Nogent-sur-Marne (94130) : une ville en pente, du fort jusqu’au port',
    paras: [
      'Sous-préfecture du Val-de-Marne, Nogent-sur-Marne compte **32 455 habitants** sur **2,80 km²** (Insee). Toute la ville s’étage sur un **coteau** tourné vers une boucle de la **Marne**, avec des rues très pentues (Wikipédia) : le sommet est aux **Maréchaux**, au nord-est, à côté du fort ; le bas, sur les berges et le **port de plaisance**. À l’ouest, la commune s’arrête au **bois de Vincennes**, qui fait partie de Paris.',
      'Le logement mêle les deux visages de la ville : **84,6 % d’appartements**, mais aussi **14,7 % de maisons** (Wikipédia). Pour une souris, cela fait deux terrains de jeu. Dans les immeubles, elle passe par les caves, les gaines et les colonnes ; dans les maisons du coteau, par les soupiraux, les vides sanitaires, les garages et les vieux murs de jardin. Et comme elle reste en général à moins de **9 mètres** de son nid (université de Californie), chaque abri compte.',
      'Notre **société de dératisation** envoie ses techniciens **Certibiocide** depuis **Saint-Maurice** : il suffit de traverser le bois, et nous travaillons tous les jours, tard le soir et le dimanche compris. Des terriers au bord de l’eau ou des crottes d’un centimètre et plus signalent plutôt un rat : la [dératisation à Nogent-sur-Marne](/deratisation/nogent-sur-marne) s’en charge. Un chat qui se gratte oriente vers les [puces à Nogent-sur-Marne](/puces/nogent-sur-marne), et un logement envahi par l’accumulation passe parfois d’abord par un [nettoyage Diogène à Nogent-sur-Marne](/nettoyage-diogene/nogent-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '11 597 hab/km²', texte: 'à Nogent-sur-Marne d’après l’Insee : une densité de ville, mais avec des jardins, des cours et des maisons qui offrent aux souris des abris dehors autant qu’à l’intérieur.', source: GEO },
    { valeur: '14,7 %', texte: 'des logements sont des maisons individuelles (Wikipédia) : caves, vides sanitaires et garages s’ajoutent aux parties communes des immeubles dans la liste des cachettes.', source: WIKI },
    { valeur: '18 à 21 jours', texte: 'de gestation, puis des jeunes adultes vers 5 ou 6 semaines, selon l’université de Californie : une souris entrée à l’automne dans une maison du coteau peut fonder une famille avant l’hiver.', source: UC_IPM_SOURIS },
    { valeur: '25 cm', texte: 'environ : la hauteur qu’une souris franchit d’un bond, d’après l’université du Nebraska. Une marche de perron ou un seuil de garage ne l’arrêtent pas.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Nogent-sur-Marne : du port sous la Lune au fort, cinq paysages à part',
    intro: 'Depuis 2008, Nogent est divisée en **six quartiers** dotés de conseils (Wikipédia) : Le Port sous la Lune, Beauté Baltard, Nogent Village, Plaisance avec les Maréchaux, Les Viselets et Le Bois-Porte de Nogent. Nous les regroupons en cinq paysages, du bas vers le haut du coteau, parce que la souris n’y trouve ni les mêmes abris ni les mêmes portes.',
    zones: [
      {
        nom: 'Le Port sous la Lune : pontons, guinguettes et berges',
        texte: 'Au sud, la Marne borde la commune sur toute sa longueur. Le **port de plaisance** (le deuxième de la région, après celui de l’Arsenal à Paris), ses pontons, le centre nautique et les **guinguettes** qui ont fait la réputation de Nogent concentrent restaurants et réserves. L’**île des Loups**, partagée avec Le Perreux-sur-Marne, prolonge les berges. Ici, le rat est chez lui près de l’eau ; la souris, elle, préfère les réserves sèches des restaurants, les locaux techniques et les caves des immeubles du bord de l’eau. L’eau ne l’attire pas : elle tire de sa nourriture toute l’humidité dont elle a besoin (université de Californie).',
        photo: photoVille('nogent-sur-marne', 'port-de-nogent-pontons.jpg', 'Pontons et bateaux amarrés dans le port de Nogent-sur-Marne, au printemps', 'Les **pontons du port de Nogent** : au bord de l’eau, ce sont les réserves des restaurants qui attirent la souris, les berges restant le domaine du rat.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Port_Nogent_-_Nogent-sur-Marne_(FR94)_-_2025-03-16_-_1.jpg'),
      },
      {
        nom: 'Beauté Baltard : le pavillon, le marché et la gare',
        texte: 'Autour du **pavillon Baltard**, du **marché central couvert** et de la gare du RER A, la ville commerce du matin au soir. Wikipédia signale que le marché, qui ne répond plus aux normes de sécurité, doit être reconstruit, et que les abords de la gare sont en chantier depuis 2016 pour des bureaux et des logements. Étals, cagettes, arrière-boutiques, déblais : la souris profite des chantiers comme des réserves.',
        photo: photoVille('nogent-sur-marne', 'pavillon-baltard.jpg', 'Le pavillon Baltard à Nogent-sur-Marne, sa charpente métallique et ses verrières', 'Le **pavillon Baltard** : tout autour, le marché couvert et les commerces de bouche offrent à la souris cartons, miettes et réserves tièdes.', 'Nogent94130', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Nogent-sur-Marne_Pavillon_Baltard_20110707.jpg'),
      },
      {
        nom: 'Nogent Village : l’église, les caves et les vieux murs',
        texte: 'Le cœur ancien, autour de l’**église Saint-Saturnin**, garde des maisons à flanc de coteau, des **caves**, des jardins en terrasses et de vieux murs de pierre. Quand Nogent était encore un pays de vignerons et d’agriculteurs, la bourgeoisie est venue s’y installer ; en 1814, les archives communales furent mises à l’abri dans une cave. Les caves du vieux Nogent sont toujours là : fraîches l’été, tempérées l’hiver, encombrées de cartons et de bois, elles conviennent parfaitement à une souris. Nous inspectons soupiraux, portes de cave et joints de murs, puis rebouchons au mortier.',
        photo: photoVille('nogent-sur-marne', 'eglise-saint-saturnin.jpg', 'Façade et clocher de Saint-Saturnin, l’église du vieux Nogent', 'Saint-Saturnin, **l’église du vieux Nogent** : autour, des maisons anciennes dont les caves et les murs de pierre se contrôlent un à un.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Saturnin_-_Nogent-sur-Marne_(FR94)_-_2023-02-27_-_1.jpg'),
      },
      {
        nom: 'Plaisance, les Maréchaux et les Viselets : vers le fort',
        texte: 'Au nord-est, le coteau atteint son sommet près du **fort de Nogent**, dans le quartier des Maréchaux. Le nom de Plaisance rappelle un château du Moyen Âge dont il ne reste qu’un pavillon de l’actuelle maison de santé, rue de Plaisance, et le bas du mur d’enceinte des jardins. Résidences avec caves et parkings, pavillons avec garage et jardin : ici, la souris passe d’un monde à l’autre. Les parties communes se traitent avec le syndic ou le bailleur ; la maison, du sous-sol aux combles.',
        photo: photoVille('nogent-sur-marne', 'clos-de-plaisance.jpg', 'Une prairie, un chemin paillé et une cabane en bois au Clos de Plaisance à Nogent-sur-Marne', 'Le **Clos de Plaisance**, sa prairie et sa cabane de bois : herbes hautes et abris de jardin, le point de départ d’une souris vers les maisons voisines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Clos_Plaisance_-_Nogent-sur-Marne_(FR94)_-_2026-10-17_-_5.jpg'),
      },
      {
        nom: 'Le Bois-Porte de Nogent et la ville verte : lisière, parcs et jardins familiaux',
        texte: 'À l’ouest, le quartier du Bois-Porte de Nogent longe le **bois de Vincennes**, entre la lisière et les voies du RER A. Sur le reste du coteau, parcs, squares et **jardins familiaux** prolongent ce couvert végétal jusqu’au cœur de la ville. Herbes hautes, tas de bois, cabanons remplis de sacs de graines : la souris y passe la belle saison, puis rejoint les sous-sols voisins quand les nuits fraîchissent. Wikipédia lui prête moins d’un an de vie en plein air, deux à trois ans sous un toit. Garder graines et engrais dans des bidons fermés coupe court à bien des installations.',
        photo: photoVille('nogent-sur-marne', 'jardins-familiaux-charles-v.jpg', 'Un portillon, un grillage couvert de ronces et des parcelles sur un talus aux jardins familiaux près de l’avenue Charles-V à Nogent-sur-Marne', 'Des **jardins familiaux** sur un talus, près de l’avenue Charles-V : ronces et cabanons servent d’abri d’été aux souris du coteau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardins_Familiaux_pr%C3%A8s_Avenue_Charles_V_-_Nogent-sur-Marne_(FR94)_-_2021-02-04_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Nogent-sur-Marne : quatre images pour la reconnaître, elle et ses traces',
    intro: 'Une souris se montre peu : elle sort jusqu’à 40 fois par jour, mais surtout au crépuscule et avant le lever du soleil (université du Nebraska). On la repère donc à ce qu’elle laisse, dans un appartement près de la gare comme dans le garage d’une maison du coteau. Ces quatre photos vous aident à trancher ; sinon, envoyez-nous la vôtre.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Avec sa queue, elle atteint **13 à 18 cm**, dont **7,5 à 10 cm** de queue seule (université de Californie), pour **11 à 30 g** (Wikipédia). Elle se faufile dans une fente de **6 mm**. Au bord de la Marne, la confusion avec un jeune rat est possible : notre article [rat ou souris, comment les reconnaître](/blog/rat-ou-souris-comment-reconnaitre) détaille les différences.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : on la croise à Nogent dans une cuisine du centre comme au fond d’un garage du quartier des Viselets.' },
      },
      {
        nom: 'Ses crottes, longues de quelques millimètres',
        texte: 'Noires, fines, de **3 à 6 mm**, au nombre de **50 à 75 par jour** et par animal (université du Nebraska). On les trouve sur les étagères du garage, au fond du placard sous l’évier, le long des plinthes. Santé publique France cite la souris parmi les réservoirs de la **leptospirose** ; l’université de Californie y ajoute **salmonellose** et **chorioméningite lymphocytaire**. Comparez avec notre [guide des crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'À côté de deux pièces, des **crottes de souris** : prenez la même photo dans votre cuisine nogentaise, c’est le meilleur moyen d’obtenir un prix sans attendre.' },
      },
      {
        nom: 'Les dégâts dans les placards et le nid',
        texte: 'Emballages percés, graines pour oiseaux répandues dans le cellier, papier réduit en charpie, **odeur musquée** : la souris a pris ses quartiers. Son nid, un amas de papier, d’isolant ou de tissu réduits en fibres, se cache dans un carton de cave, derrière un doublage ou dans l’isolant d’un garage ([souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons)).',
        photo: { ...PH_PLACARD, legende: 'Au fond d’un placard, des **crottes contre la paroi** : dans les maisons du vieux Nogent, nous regardons aussi le cellier et la cave.' },
      },
      {
        nom: 'Les fentes qui lui servent de porte',
        texte: 'Porte de garage qui ferme mal, soupirail nu, mur de pierre lézardé, gaine électrique, canalisation qui perce une fondation : à partir de **6 mm**, la souris passe. L’université du Nebraska conseille de boucher au **mortier**, au **treillis de cuivre**, à la **fibre d’inox** ou avec un **grillage à mailles de 6 mm** ([par où entrent les souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris dans une fente** au pied d’un mur : sur une maison ancienne du coteau, chaque joint de pierre abîmé se rebouche.' },
      },
    ],
  },
  local: {
    titre: 'Nogent-sur-Marne côté souris : le coteau, la rivière, les chantiers et les maisons',
    paras: [
      'La pente change tout. En haut du coteau, maisons et résidences ont des sous-sols secs, des garages et des jardins ; en bas, près de la Marne, les immeubles des quais et les restaurants voient passer davantage de rats que de souris. Entre les deux, les rues en pente, comme le bas de la rue Bauyn-de-Perreuse cité par Wikipédia, alignent des maisons dont la cave est à moitié enterrée côté rue et de plain-pied côté jardin, ce qui multiplie les entrées possibles. Le traitement commence par situer la maison sur le coteau.',
      'Nogent garde une vraie part de maisons : **14,7 %** du parc (Wikipédia). Une maison, c’est une cave, parfois un vide sanitaire, un garage, un abri de jardin, un composteur, des graines pour les oiseaux. La souris s’y installe à l’automne et s’y multiplie : une femelle peut avoir jusqu’à **dix portées** dans l’année, de 5 ou 6 petits chacune (université de Californie). Le traitement d’une maison se fait donc du sous-sol au grenier, avec un tour complet de la façade à la lampe, sur devis après visite.',
      'La ville se transforme aussi. Wikipédia rappelle que les abords de la gare du RER A sont en chantier depuis 2016, que le marché central couvert doit être reconstruit et que l’A86 passe en tunnel sous l’est de la commune. Or des travaux peuvent déranger les rongeurs installés dans un terrain, qui cherchent alors refuge dans les caves voisines. Un immeuble proche d’un chantier gagne à faire vérifier ses soupiraux et ses bas de portes.',
      'Enfin, Nogent est une ville qui reçoit : première commune du Val-de-Marne à obtenir le label « Commune touristique », elle attire promeneurs et clients des guinguettes, et les **10,5 % de logements vacants** relevés par Wikipédia incluent des appartements qui restent fermés entre deux occupants. Un logement inoccupé est un refuge calme pour une souris ; avant chaque nouvelle arrivée, un coup d’œil aux placards et aux plinthes évite les mauvaises surprises ([souris dans une location courte durée](/blog/souris-airbnb-saint-maur-des-fosses)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Nogent-sur-Marne (94130) : nos 4 étapes sur place',
    etapes: [
      { t: 'La photo et le devis', x: 'Vous nous montrez les traces en photo par WhatsApp, ou vous nous décrivez la situation au **07 68 07 72 19** : souris ou rat, nous tranchons et donnons le prix. Un appartement nogentais se traite **dès 120 € TTC** ; une maison, un restaurant ou des parties communes sur devis gratuit ([tarifs de la dératisation](/tarifs/deratisation)).' },
      { t: 'Le tour du logement, du bas vers le haut', x: 'Dans une maison, le technicien commence par la cave, le garage et le vide sanitaire, puis remonte jusqu’aux combles. Dans un appartement, il part de la cuisine et des colonnes, puis descend aux caves avec l’accord du syndic. Il cherche le nid et note chaque ouverture de 6 mm et plus.' },
      { t: 'La pose du dispositif', x: 'Pièges mécaniques ou connectés installés par paires, à **3 mètres** au plus les uns des autres sur les trajets (université de Californie) ; plaques engluées au pied des murs ; **postes d’appâtage sécurisés** verrouillés, garnis d’un biocide réservé aux professionnels, dans les caves et garages. Pour un jardin potager ou une famille avec animaux, le [piège Ekomille](/services/deratisation-ecologique) travaille sans raticide.' },
      { t: 'Les bouchages et la visite de contrôle', x: 'Une fois les captures arrêtées, les passages sont fermés au mortier, au grillage fin, au treillis ou à la fibre d’inox. Nous revenons ensuite contrôler, et repassons si besoin ou si le devis le prévoit. L’attestation fournie vaut pour le bailleur, le syndic ou l’inspecteur ; la **garantie d’un an** commence à courir.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Nogent-sur-Marne (94130) : cinq cas nogentais',
    cas: [
      { t: 'La maison à cave du vieux Nogent', x: 'Bruits dans le plafond de la cuisine, crottes sur l’établi de la cave : la souris entre par un soupirail ou une fissure du mur de pierre, niche dans les cartons et monte par les passages de tuyaux. Nous piégeons la cave et la cuisine, grillageons le soupirail et rebouchons les joints au mortier.' },
      { t: 'Le garage d’un pavillon vers le fort', x: 'Sac de graines éventré, isolant arraché, câbles de la voiture grignotés : le garage est devenu un garde-manger. Pièges le long des murs, poste verrouillé hors de portée des enfants, bas de porte doublé d’un joint ou d’une brosse, et rangement des sacs dans des bidons.' },
      { t: 'La réserve d’un restaurant des bords de Marne', x: 'Le règlement (CE) 852/2004 impose aux entreprises alimentaires des procédures contre les nuisibles. Dans une guinguette ou un restaurant du port, chaque poste reçoit un numéro, chaque contrôle une ligne dans le registre, et le traitement se fait hors service. Si les crottes dépassent le centimètre, voyez la [dératisation à Nogent-sur-Marne](/deratisation/nogent-sur-marne).' },
      { t: 'L’appartement près de la gare', x: 'Souris dans la cuisine d’un immeuble proche des chantiers du quartier de la gare : elle arrive par la cave ou la gaine. Nous traitons l’appartement, refermons les passages de canalisations et signalons au syndic les soupiraux à protéger tant que les travaux durent.' },
      { t: 'Le cabanon du jardin familial', x: 'Semences grignotées, nid dans un sac de terreau : sur une parcelle où jouent des enfants, nous privilégions des pièges fermés ou le piège multicapture, et conseillons des contenants métalliques pour les graines.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Nogent-sur-Marne : propriétaire, locataire ou syndic, qui règle le traitement ?',
    paras: [
      'Plus de la moitié des résidences principales de Nogent sont occupées par leur propriétaire (**52,7 %**, Wikipédia). Les autres sont louées : dans ce cas, la loi du 6 juillet 1989, en son article 6, oblige le bailleur à fournir un logement exempt de nuisibles et de parasites. Service-public.fr précise qu’un logement décent n’abrite pas d’animaux nuisibles. Souris dès votre arrivée ? Écrivez au bailleur, photos datées à l’appui, pour qu’il fasse intervenir un professionnel.',
      'En immeuble, caves, parkings, locaux à poubelles et gaines appartiennent à tous : il revient au syndic ou au bailleur social d’en commander la dératisation, une dépense que service-public.fr classe parmi les charges récupérables. Un appartement traité seul, au-dessus d’une cave infestée, reverra des souris : avertissez le gestionnaire en même temps que vos voisins.',
      'Propriétaire d’une maison, vous décidez seul et prenez le traitement à votre charge ; restaurateur ou commerçant, vous devez pouvoir présenter vos mesures contre les nuisibles. Notre attestation énumère les entrées trouvées et les zones traitées. Pour aller plus loin : [nuisibles en location et en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’une intervention contre les souris à Nogent-sur-Marne ?', a: '**Dès 120 € TTC** pour un appartement. Une maison avec cave et garage, un restaurant ou les parties communes d’une résidence se chiffrent sur devis gratuit, après photos ou visite ; le prix est connu avant le début du traitement ([tarifs](/tarifs/deratisation)).' },
    { q: 'J’habite une maison en pente sur le coteau : par où les souris entrent-elles ?', a: 'Par le niveau le plus bas : soupirail, porte de cave ou de garage, vide sanitaire, fissure dans un mur enterré, traversée de tuyau. Sur un terrain en pente, la cave est parfois de plain-pied côté jardin : sa porte devient alors l’entrée principale. Nous faisons le tour complet de la maison à la lampe et rebouchons tout ce qui dépasse 6 mm.' },
    { q: 'Les souris viennent-elles de la Marne ou du port ?', a: 'Pas directement : l’université de Californie précise qu’une souris domestique se passe d’eau. Au bord de l’eau, le rongeur typique est le rat ; la souris, elle, cherche des réserves sèches et chauffées. Dans un immeuble des quais, elle niche plutôt dans les caves et les locaux techniques. Pour des terriers sur la berge, voyez la [dératisation à Nogent-sur-Marne](/deratisation/nogent-sur-marne).' },
    { q: 'Je tiens un restaurant ou une guinguette au bord de l’eau : quelles obligations ?', a: 'Vous êtes tenu, par le règlement (CE) 852/2004, de prouver une lutte organisée contre les nuisibles. Nous installons des postes numérotés, tenons le registre et vous remettons une attestation. Les visites se font hors service, terrasse fermée.' },
    { q: 'Ma maison du vieux Nogent a une cave en pierre : comment la protéger ?', a: 'Grillage à mailles de 6 mm sur le soupirail, porte de cave bien ajustée, joints de pierre refaits au mortier, cartons et bois rangés sur des étagères plutôt qu’au sol. La paille de fer se dégrade vite à l’humidité : préférez le treillis de cuivre ou la fibre d’inox (université du Nebraska).' },
    { q: 'Un chantier a démarré près de chez moi, vers la gare : faut-il craindre les souris ?', a: 'Les terrassements et démolitions dérangent les rongeurs, qui cherchent un nouvel abri à proximité. Vérifiez les soupiraux, bas de portes et grilles de ventilation de votre immeuble pendant la durée des travaux. Si des crottes apparaissent, prévenez le syndic : mieux vaut traiter les caves tôt que laisser une colonie s’installer.' },
    { q: 'J’ai un jardin près du bois de Vincennes : comment éviter que les souris passent dans la maison ?', a: 'Éloignez de la façade le tas de bois, le composteur et la mangeoire à oiseaux, rangez les graines dans des bidons fermés, et vérifiez le bas de la porte de garage. Une souris qui ne trouve ni nourriture ni fente de 6 mm reste dehors. Le bois lui-même dépend de la Ville de Paris.' },
    { q: 'Mon cabanon des jardins familiaux est visité par des souris : que faire ?', a: 'Retirez semences, graines et engrais organiques, ou mettez-les dans des contenants métalliques, surélevez ce qui est posé au sol et fermez les interstices au grillage fin. Si un piégeage est nécessaire, nous utilisons des dispositifs fermés, adaptés aux enfants et aux animaux qui passent sur les parcelles.' },
    { q: 'Je loue un appartement meublé à Nogent à des visiteurs : comment éviter les souris entre deux séjours ?', a: 'Ne laissez aucune denrée ouverte dans les placards, sortez les poubelles à chaque départ et vérifiez les plinthes et le dessous de l’évier avant chaque arrivée. Un piège témoin derrière le réfrigérateur signale tout de suite une présence. Si un voyageur voit une souris, nous intervenons vite, en véhicule banalisé.' },
    { q: 'Les souris peuvent-elles s’installer dans le vide sanitaire de ma maison ?', a: 'Oui : il est sombre, tempéré et rarement visité. Elle y entre par une grille d’aération abîmée et remonte par les passages de canalisations. Nous inspectons le vide sanitaire quand il est accessible, posons pièges ou postes et doublons les grilles d’un grillage à mailles de 6 mm.' },
    { q: 'Puis-je relâcher au bord de la Marne une souris prise vivante ?', a: 'À éviter : relâchée à 800 mètres environ, une souris peut retrouver sa maison (université de Californie), et les berges sont bordées d’habitations. Fermez plutôt les passages juste après la capture.' },
    { q: 'Il y a des souris dans la cave de ma résidence vers les Viselets : qui doit organiser le traitement ?', a: 'Écrivez au gestionnaire de la résidence, syndic ou bailleur, en joignant vos photos : la cave est une partie commune. Retirez de votre box ce qui peut servir de nid (papier, textiles, cartons) et rangez les denrées dans des boîtes fermées. Le traitement du sous-sol entier évite que les souris remontent par les gaines.' },
    { q: 'Des grattements dans les combles de ma maison du coteau : est-ce bien une souris ?', a: 'Les crottes de souris mesurent 3 à 6 mm (université du Nebraska) et se trouvent le long des murs et des poutres. En cas de doute sur l’animal, envoyez-nous une photo des crottes avec une pièce de monnaie : nous l’identifions avant de proposer un traitement.' },
    { q: 'Où placer un piège à souris dans une maison ?', a: 'Contre les murs, par paires, sur les trajets marqués par les crottes : derrière le réfrigérateur, au garage le long de la plinthe, à la cave près du soupirail. L’université de Californie recommande 3 mètres d’écart au plus entre les pièges ([où poser un piège à souris](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Comment nettoyer les crottes de souris dans un garage ou une cave ?', a: 'Ouvrez en grand et laissez aérer 30 minutes, gants aux mains. Vaporisez une eau de Javel diluée à un volume pour neuf d’eau, laissez agir 5 minutes, ramassez avec du papier et jetez le tout dans un sac fermé. Les centres américains de contrôle des maladies proscrivent le balai et l’aspirateur à sec ([leptospirose : se protéger](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Des souris peuvent-elles abîmer les câbles de ma voiture au garage ?', a: 'Oui, et c’est dangereux : l’université de Californie associe les fils rongés par les souris à un risque d’incendie. Au garage, nous plaçons des pièges le long des murs, fermons les accès et vous conseillons de ne stocker aucune nourriture (croquettes, graines) à proximité du véhicule.' },
    { q: 'Les répulsifs à ultrasons suffisent-ils pour une maison ?', a: 'Non : l’université de Californie leur prête une utilité très limitée ([ultrasons anti-rongeurs, efficaces ?](/blog/ultrasons-anti-rongeurs-efficaces)). Dans une maison avec cave et garage, seuls la recherche du nid, le piégeage et le rebouchage des passages donnent un résultat durable.' },
    { q: 'En combien de temps une maison est-elle débarrassée de ses souris ?', a: 'Tout dépend du nombre de souris et des entrées à fermer. Les premières captures sont rapides ; l’appât des postes, lui, demande plusieurs jours (université de Californie). La visite de contrôle vérifie l’arrêt des captures, avec un second passage si besoin ; le rebouchage fait durer le résultat.' },
    { q: 'Intervenez-vous dans les communes voisines de Nogent-sur-Marne ?', a: 'Oui : au [Perreux-sur-Marne](/souris/le-perreux-sur-marne), à [Fontenay-sous-Bois](/souris/fontenay-sous-bois), à [Joinville-le-Pont](/souris/joinville-le-pont), sur l’autre rive à [Champigny-sur-Marne](/souris/champigny-sur-marne), ainsi que dans le [12e arrondissement](/souris/paris-12), dont dépend le bois de Vincennes. Tout le [Val-de-Marne](/souris/val-de-marne) est couvert.' },
    { q: 'Comment fonctionne la garantie d’un an ?', a: 'Si des souris réapparaissent dans les lieux traités pendant l’année, nous revenons constater, trouver le passage resté ouvert et reprendre le traitement. Le devis ne coûte rien : appelez le **07 68 07 72 19** ou envoyez vos photos sur WhatsApp. Nous pouvons venir dans un véhicule sans inscription.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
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
      titre: 'Souris à Nogent-sur-Marne (94130) : sept points à retenir',
      points: [
        '**À partir de 120 € TTC** pour un appartement ; maison, restaurant et parties communes sur devis gratuit ([tarifs](/tarifs/deratisation)).',
        '**Une ville sur un coteau** : en haut, caves et garages ; en bas, réserves des restaurants du port.',
        '**14,7 % de maisons** : vide sanitaire, garage et abri de jardin font partie de l’inspection.',
        '**6 mm suffisent** pour entrer : chaque fente trouvée est fermée après les captures.',
        '**Caves et locaux à poubelles** d’un immeuble relèvent du syndic ou du bailleur.',
        '**Pièges, plaques, postes verrouillés** ou piège Ekomille sans raticide pour les jardins.',
        '**Disponibles chaque jour**, soirées et week-ends compris ; Certibiocide, attestation, garantie 1 an.',
      ],
    },
    barometre: 'Tailles, portées, nombre de crottes, distances : chaque donnée de cette page renvoie à une source publique citée en bas de page. Nos méthodes générales : [souris en Île-de-France](/services/souris).',
    interventionNote: 'Un exemple concret de capture : [notre intervention à Paris 11e avec une plaque engluée](/blog/souris-plaque-engluee-paris-11). Pour une location saisonnière : [piège à glu dans un gîte, ce qu’il faut savoir](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Maison, restaurant ou appartement : nos méthodes de traitement contre les souris à Nogent-sur-Marne',
      intro: 'Une cave de pierre dans le vieux Nogent, une réserve de guinguette et un garage de pavillon ne se traitent pas de la même façon. Les outils de notre dératiseur pour l’élimination des souris :',
      items: [
        { t: 'Pièges mécaniques et connectés', x: 'Par deux, contre les murs, sur les trajets marqués par les crottes. Les modèles connectés alertent à distance : précieux pour un garage, une cave ou une résidence secondaire.' },
        { t: 'Plaques engluées', x: 'Au pied des parois, dans les zones fermées aux enfants et aux animaux, relevées à chaque passage du technicien.' },
        { t: 'Postes d’appâtage verrouillés', x: 'Un biocide professionnel enfermé dans un boîtier à clé, mis en place par un technicien Certibiocide ; il agit en plusieurs jours, idéal pour les sous-sols et les garages.' },
        { t: 'Piège Ekomille, sans raticide', x: 'Le [piège multicapture](/services/deratisation-ecologique) capture sans produit : adapté aux jardins familiaux, aux écoles et aux foyers avec animaux.' },
        { t: 'Fermeture des entrées', x: 'Une fois les captures arrêtées, chaque entrée est fermée avec un matériau que la souris ne ronge pas : c’est ce qui fait tenir le traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi notre société de dératisation pour vos souris à Nogent-sur-Marne',
      items: [
        { t: 'Un prix donné à distance', x: 'Le tarif est fixé avant notre venue : 120 € TTC minimum pour un appartement.' },
        { t: 'Une inspection complète', x: 'Du sous-sol aux combles pour une maison, de la cuisine aux caves pour un appartement.' },
        { t: 'Des techniciens Certibiocide', x: 'La certification exigée pour utiliser les produits biocides professionnels.' },
        { t: 'Des entrées refermées', x: 'Le rebouchage fait partie de notre méthode, pour éviter qu’une autre souris prenne la place.' },
        { t: 'Une attestation détaillée', x: 'Entrées repérées et zones traitées y figurent, utiles face au syndic, au bailleur ou lors d’une inspection.' },
        { t: 'Une équipe voisine, en cas d’urgence aussi', x: 'Notre base de Saint-Maurice n’est qu’à une traversée de bois ; véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Nogent-sur-Marne : bons réflexes et fausses bonnes idées',
      faire: [
        'Mettre farine, céréales, graines et croquettes dans des **contenants fermés**.',
        'Ranger les sacs de **graines et de terreau** du garage dans des bidons.',
        'Photographier les **crottes** près d’une pièce de monnaie.',
        'Repérer où se trouvent les traces : **cave, garage, cuisine, combles**.',
        'Dégager l’accès au **vide sanitaire**, au soupirail et au dessous de l’évier.',
      ],
      eviter: [
        'Balayer ou aspirer les crottes **sans les humidifier**.',
        'Boucher les trous **avant** notre visite.',
        'Disperser des **appâts du commerce** dans le garage ou la cuisine.',
        'Laisser la **gamelle** du chien ou du chat dehors la nuit.',
        'Utiliser de la **paille de fer** qui rouille dans une cave humide.',
      ],
      note: 'Vous entendez gratter dans une cloison ? Lisez [souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons).',
    },
    tarifsIntro: 'À Nogent-sur-Marne, le prix dépend du type de lieu (appartement, maison avec cave et garage, restaurant, parties communes), du nombre de pièces touchées et des entrées à fermer. Un appartement se traite dès 120 € TTC ; le reste fait l’objet d’un devis gratuit.',
    garantie: {
      titre: 'Garantie d’un an contre les souris à Nogent-sur-Marne : ce qu’elle couvre',
      paras: [
        'Quand une souris revient, c’est qu’une entrée a échappé à l’inspection ou s’est rouverte : grille de vide sanitaire, porte de garage, mur de cave, gaine commune ou maison voisine non traitée.',
        'Pendant **un an**, nous revenons sur place, cherchons ce passage et reprenons le traitement des zones prévues au devis. Quand le passage est dans les parties communes, notre constat vous permet de saisir le syndic ou le bailleur.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces et résidences de Nogent-sur-Marne : un suivi des souris',
      intro: 'Marchandises perdues, câbles rongés, contrôle d’hygiène défavorable : pour un professionnel, une souris coûte cher. Le suivi s’adapte au lieu et à l’activité.',
      items: [
        { t: 'Restaurants et guinguettes', x: 'Postes numérotés, registre, attestation, visites hors service, dans l’esprit du règlement 852/2004.' },
        { t: 'Commerces du centre', x: 'Réserves et arrière-boutiques contrôlées avant l’ouverture, cartons évacués chaque soir.' },
        { t: 'Syndics et bailleurs', x: 'Caves, parkings et locaux à poubelles traités ensemble, compte rendu zone par zone.' },
        { t: 'Écoles et équipements sportifs', x: 'Des boîtiers fermés ou une méthode sans raticide, avec des contrôles pendant les vacances scolaires.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder sa maison ou son appartement nogentais sans souris',
      items: [
        { t: 'Le tour de la maison', x: 'Une fois par saison, contrôlez soupiraux, grilles d’aération, bas de portes et passages de tuyaux ; refermez toute fente de 6 mm ou plus.' },
        { t: 'Le jardin', x: 'Tas de bois et composteur loin des murs, mangeoires rentrées l’hiver, graines en bidon.' },
        { t: 'La cuisine', x: 'Contenants fermés, plan de travail propre le soir, gamelles vidées avant la nuit.' },
        { t: 'La cave et le garage', x: 'Étagères et bacs fermés, rien de comestible stocké au sol.' },
        { t: 'Le piège témoin', x: 'Un piège laissé à la cave ou au garage signale tout de suite un retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Nogent-sur-Marne (94130) : un exterminateur disponible tous les jours',
      paras: [
        'Souris aperçue près d’un lit d’enfant, crottes découvertes dans la réserve d’une guinguette la veille d’un contrôle, câbles grignotés au garage : ces **urgences** passent en tête, soir et week-end compris. Une urgence souris ne doit pas attendre lundi.',
        'Un coup de téléphone au **07 68 07 72 19** ou une photo : prix et créneau vous sont donnés dans la foulée. Le technicien arrive de Saint-Maurice avec pièges, postes verrouillés et matériaux de rebouchage, de quoi commencer dès la première visite.',
      ],
    },
    mairieNote: 'Dans un immeuble nogentais, le premier à prévenir est le syndic ou le bailleur. Pour des rongeurs sur les quais ou la voie publique, la mairie est l’interlocutrice ; pour le bois de Vincennes, la Ville de Paris.',
  },
}
export default fiche
