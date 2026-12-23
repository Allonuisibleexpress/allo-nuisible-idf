import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

// Villiers-sur-Marne (94350) : faits tirés de infos_caf.py (geo.api.gouv.fr) et de l’article Wikipédia repris dans
// maquettes/outils/derat-blocs/dossiers/villiers-sur-marne.txt. Rédigé le 18/12/2026.
const GEO = geo('94079', 'Villiers-sur-Marne')
const WIKI = wiki('Villiers-sur-Marne', 'ru de la Lande, sous-sol de marne, quartiers, Hautes-Noues, logement, RER E, ligne 15')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Immeubles des Hautes-Noues, pavillons des Perroquets et du Bois de Gaumont, maisons fissurées par la marne, commerces des Boutareines : à Villiers-sur-Marne, le cafard trouve un abri dans chaque type de bâti. Nous identifions la blatte, localisons son nid, puis choisissons le traitement adapté.',
  societe: {
    titre: 'Société de désinsectisation à Villiers-sur-Marne (94350) : une ville entre tours et pavillons',
    paras: [
      'Avec **33 162 habitants** sur **4,32 km²** (Insee), Villiers-sur-Marne dépasse les **7 600 habitants au km²**. D’après Wikipédia, le parc de logements y est mixte : **65,7 % d’appartements** et **32,1 % de maisons** en 2020. Pour qui traque les cafards, cela veut dire deux métiers : la cuisine d’un immeuble reliée à ses voisines par les canalisations, et la maison individuelle dont les caves et les sous-sols communiquent avec le réseau d’eaux usées.',
      'La commune a une histoire souterraine particulière. Son ancien ruisseau, le **ru de la Lande**, a été **canalisé et transformé en égout**, sous la voie ferrée. Et son nom vient de la **marne bleue** du sous-sol, une glaise qui gonfle puis se rétracte au fil des sécheresses : les bâtiments bougent, des **fissures** apparaissent. Pour une blatte orientale qui remonte des égouts, chaque fente en pied de mur est un passage. Avant de sortir le moindre produit, notre **société de désinsectisation** dresse la carte de ces chemins.',
      'Nos techniciens rayonnent depuis **Saint-Maurice** toute la semaine, et le tarif reste identique le soir comme le samedi ou le dimanche. À Villiers, nous traitons aussi les rongeurs et les autres insectes du logement : [dératisation à Villiers-sur-Marne](/deratisation/villiers-sur-marne), [punaises de lit à Villiers-sur-Marne](/punaises-de-lit/villiers-sur-marne), [souris à Villiers-sur-Marne](/souris/villiers-sur-marne) et [puces à Villiers-sur-Marne](/puces/villiers-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '65,7 %', texte: 'des logements villiérains sont des appartements (2020, d’après Wikipédia) : près de deux logements sur trois peuvent partager canalisations et gaines avec des voisins, ce qui conditionne tout traitement contre les blattes.', source: WIKI },
    { valeur: '7 682 hab/km²', texte: 'pour 33 162 habitants sur 4,32 km² (Insee) : une densité de ville dense, qui rapproche les cuisines et facilite le passage des cafards d’un logement à l’autre.', source: GEO },
    { valeur: 'Une trentaine', texte: 'd’œufs par capsule chez la blatte germanique (entre 18 et 50 selon les cas). Tant que la mère la transporte, cette réserve d’œufs échappe aux insecticides : un seul passage ne suffit donc jamais à tout éliminer.', source: WIKI_GERMANIQUE },
    { valeur: '15 °C', texte: 'sous ce seuil, d’après l’université Rutgers, une nymphe de blatte germanique cesse de progresser vers le stade adulte. Les pièces chauffées des immeubles et pavillons de Villiers restent bien au-dessus, hiver compris.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards à Villiers-sur-Marne : ce que nous inspectons selon le quartier',
    intro: 'Villiers compte une douzaine de quartiers, nés pour certains des lotissements des **années 1930**, pour d’autres de la ville nouvelle de **Marne-la-Vallée** dans les années 1960 et 1970. Les cachettes des blattes changent avec l’âge et la forme des bâtiments : voici nos points de contrôle, secteur par secteur.',
    zones: [
      {
        nom: 'Les Hautes-Noues, à la limite de Noisy-le-Grand',
        texte: 'Quartier prioritaire depuis **2015**, les Hautes-Noues réunissent près d’**un quart de la population** de la commune, d’après Wikipédia. Dans ces immeubles des années 1960 et 1970, les cuisines superposées partagent les mêmes chutes d’eaux usées. Quand un locataire voit des blattes sortir derrière l’évier, la question à poser est simple : le voisin du dessous en a-t-il aussi ? Nous traitons le logement et listons, dans notre compte rendu, les points qu’il appartient au **bailleur** de faire vérifier.',
        photo: photoVille('villiers-sur-marne', 'hautes-noues.jpg', 'Immeubles du quartier des Hautes-Noues à Villiers-sur-Marne', 'Les **Hautes-Noues** : le long des chutes d’eaux usées, la blatte germanique gagne les cuisines des étages voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Arr%C3%AAt_Bus_Ferdinand_Buisson_Boulevard_Bishop%27s_Stortford_-_Villiers-sur-Marne_(FR94)_-_2022-03-17_-_3.jpg'),
      },
      {
        nom: 'La gare du RER E et le chantier de la ligne 15',
        texte: 'Autour de la gare **Villiers-sur-Marne - Le Plessis-Trévise** et de la place Pierre-Semard, c’est sous la voie ferrée que passe l’ancien **ru de la Lande**, devenu égout. Non loin, la future gare **Villiers - Champigny - Bry** de la ligne 15 se construit. Dans les immeubles et pavillons de ce secteur, nous regardons de près les **regards**, les **siphons de sol** et les rez-de-chaussée, par où la blatte orientale remonte des réseaux.',
        photo: photoVille('villiers-sur-marne', 'chantier-ligne-15.jpg', 'Chantier de la gare Villiers - Champigny - Bry de la ligne 15 à Villiers-sur-Marne', 'Le chantier de la **ligne 15**, non loin de l’égout du ru de la Lande : regards et siphons des rez-de-chaussée sont nos premiers contrôles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chantier_Station_M%C3%A9tro_Ligne_15_Bry_Villiers_Champigny_Villiers_Marne_10.jpg'),
      },
      {
        nom: 'Les Perroquets et le Bois de Gaumont',
        texte: 'Ces lotissements, comme ceux du **Bois de Gaumont** bâtis dans les **années 1930**, alignent des maisons avec **vides sanitaires**, sous-sols et anciennes canalisations. La marne qui travaille peut ouvrir des fissures dans les dallages et autour des traversées de tuyaux : c’est là que nous cherchons d’abord le gros cafard noir. Le traitement porte sur la cave, la buanderie et les pièces d’eau, puis sur le **colmatage** des passages repérés.',
        photo: photoVille('villiers-sur-marne', 'cottage-perroquets.jpg', 'Ruelle pavillonnaire du Cottage des Perroquets à Villiers-sur-Marne', 'Le **Cottage des Perroquets** : maisons anciennes, sous-sols et fissures de marne, le terrain favori de la blatte orientale.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cottage_Perroquets_-_Villiers-sur-Marne_(FR94)_-_2022-03-14_-_1.jpg'),
      },
      {
        nom: 'Les pavillons du bois Saint-Martin',
        texte: 'Au sud-est, le **bois Saint-Martin**, partagé avec Noisy-le-Grand, Le Plessis-Trévise, Émerainville et Pontault-Combault, borde des rues de maisons avec garages et abris. La forêt elle-même n’est pas un réservoir de blattes d’appartement : la blatte germanique ne vit pas dehors. En revanche, un **garage chauffé**, une **chaufferie** ou un **cellier** où s’entassent cartons et bouteilles peut héberger une colonie entière. Nous les inspectons avec la cuisine.',
        photo: photoVille('villiers-sur-marne', 'avenue-bois-saint-martin.jpg', 'Avenue du Bois-Saint-Martin, pavillons à Villiers-sur-Marne', 'L’**avenue du Bois-Saint-Martin** : ici, les blattes logent moins au jardin qu’au garage, près de la chaudière et des réserves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Bois_Saint_Martin_-_Villiers-sur-Marne_(FR94)_-_2021-10-02_-_1.jpg'),
      },
      {
        nom: 'Le Centre, l’église et les commerces',
        texte: 'Le quartier du **Centre** regroupe, d’après Wikipédia, le cinéma Le Casino, l’église Saint-Jacques-Saint-Christophe, la mairie, la bibliothèque et le bureau de poste. Autour, commerces de bouche et restauration occupent des **rez-de-chaussée**, et nous demandons s’il y a une réserve et une cave. Une cuisine professionnelle sous des logements, c’est un risque pour tout l’immeuble : nous traitons volet baissé, en dehors du service, et laissons une **attestation** prête pour l’inspecteur.',
        photo: photoVille('villiers-sur-marne', 'eglise-saint-jacques-saint-christophe.jpg', 'Le clocher de pierre de l’église Saint-Jacques-Saint-Christophe de Villiers-sur-Marne', 'L’église **Saint-Jacques-Saint-Christophe** domine le Centre, où réserves et caves des boutiques méritent une visite.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villiers-sur-Marne_(94)_%C3%89glise_Saint-Jacques-Saint-Christophe_486.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à Villiers-sur-Marne ? Les 4 photos pour l’identifier',
    intro: 'Le bon traitement dépend de l’insecte. Un appartement des Hautes-Noues et la cave d’une maison du Bois de Gaumont n’abritent généralement pas la même blatte. Regardez ces quatre images ; au moindre doute, un cliché transmis par WhatsApp nous permet de trancher.',
    items: [
      {
        nom: 'La blatte germanique, l’hôte des cuisines villiéraines',
        texte: 'Longue de **13 à 16 mm**, couleur caramel, elle se signale par **deux traits sombres** parallèles sur le bouclier situé derrière sa tête. Jamais elle ne s’aventure dehors : elle vit collée au moteur du réfrigérateur, au caisson humide de l’évier et aux miettes du plan de travail. Dans les immeubles de Villiers, c’est de très loin l’espèce la plus courante, et le **gel appât** en vient à bout.',
        photo: { ...PH_GERMANIQUE, legende: 'Une **blatte germanique** adulte : couleur caramel et deux traits sombres, l’espèce des cuisines d’immeuble.' },
      },
      {
        nom: 'La blatte orientale, le cafard noir des sous-sols',
        texte: 'Plus grande (**18 à 29 mm**), elle est marron très foncé à noire, brillante, lente, et ne vole pas. Elle recherche la fraîcheur humide des **caves**, des **égouts**, des regards et des vides sanitaires. À Villiers, où l’ancien ru de la Lande coule désormais dans un égout, elle peut remonter par un siphon sec ou un joint de dallage fendu par les mouvements de la marne.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, noires une fois adultes, brun-rouge quand elles sont jeunes : on les croise surtout au sous-sol.' },
      },
      {
        nom: 'L’oothèque, ou capsule d’œufs',
        texte: 'C’est une petite capsule brune, allongée comme un grain de café. Chez l’espèce germanique, elle avoisine **6 mm** et renferme **une trentaine d’œufs**, qui éclosent au terme d’**environ 30 jours**. Celle de la blatte orientale renferme **12 à 18 œufs** et reste collée près d’une source de nourriture. Une oothèque trouvée dans un tiroir signifie que les blattes se reproduisent sur place ([les oothèques en photos](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **blatte germanique** femelle transporte sa capsule d’œufs au bout de l’abdomen jusqu’à l’éclosion ou presque.' },
      },
      {
        nom: 'Les nymphes, ces bébés cafards',
        texte: 'Les jeunes sortent de l’oothèque en mesurant **environ 3 mm**. Ils sont **sombres**, **sans ailes**, et on les prend facilement pour des fourmis noires ou des punaises. Repérer côte à côte des minuscules et des grands signifie que plusieurs générations vivent déjà chez vous : le traitement ne doit plus attendre ([reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique** : quelques millimètres, sombres et sans ailes.' },
      },
    ],
  },
  local: {
    titre: 'Villiers-sur-Marne au quotidien : sous-sol mouvant, égout et grandes surfaces',
    paras: [
      'Le **sous-sol de marne bleue** est la grande singularité de Villiers. D’après Wikipédia, cette glaise humidifiée par les eaux souterraines rend le sol instable après une sécheresse suivie de pluies, et les constructions s’en trouvent fragilisées. Pour nous, cela se traduit très concrètement : joints de carrelage ouverts, plinthes décollées, gaines qui ne sont plus étanches au passage d’un plancher. Une blatte se glisse dans chacune de ces fentes. Dans une maison fissurée, le **colmatage** fait partie intégrante du traitement.',
      'La blatte germanique est un insecte tropical d’origine. L’université Rutgers indique que sous **15 °C** ses nymphes ne parviennent plus à l’âge adulte. Dans un appartement chauffé ou dans la cuisine d’un pavillon, cette limite n’est jamais atteinte, même en janvier. Inutile donc d’espérer que l’hiver règle le problème : un cafard vu en décembre continuera de pondre ([le cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
      'Villiers est aussi une ville commerçante. Les **Boutareines**, vers Champigny-sur-Marne, accueillent de grandes enseignes, les **Portes de Villiers** un espace commercial le long de l’**A4**, et les **Armoiries** un centre commercial. Les cafards ne se déplacent pas sur les vêtements, mais ils voyagent très bien dans les **cartons**, sous les **palettes** et dans l’**électroménager** d’occasion. Un frigo acheté d’occasion mérite un examen minutieux, arrière et compresseur compris, sur le palier plutôt que dans la cuisine.',
      'Côté statut, **50,9 %** des habitants sont propriétaires de leur logement (2020, d’après Wikipédia), et la ville respecte le seuil de **25 % de logements sociaux** fixé par la loi SRU. Cela compte au moment de savoir qui paie : propriétaire occupant, locataire d’un bailleur social, copropriétaire d’une résidence du Centre. Nous expliquons plus bas qui fait quoi, et notre attestation sert de pièce justificative dans chacun de ces cas.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Villiers-sur-Marne (94350) : comment se passe notre visite',
    etapes: [
      { t: 'Identifier sans se déplacer', x: 'Un cliché de l’insecte, de ses crottes en forme de grains de poivre ou d’une capsule d’œufs nous renseigne en général sur l’espèce. Le montant est fixé d’avance : à partir de **120 € TTC** pour un T1 ou un T2, chiffrage gratuit pour un pavillon ou un local ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'L’inspection du logement', x: 'Le technicien éclaire chaque recoin : dessous et arrière de l’électroménager, caisson de l’évier, charnières, plinthes, coffrages. À Villiers, il regarde aussi les **fissures** du dallage, les traversées de tuyaux et, en maison, la cave et le vide sanitaire.' },
      { t: 'Le traitement choisi', x: 'Gouttes de **gel appât** professionnel le long des passages ; quand la population est forte, un technicien **Certibiocide** applique un insecticide professionnel par **pulvérisation ciblée** au creux des plinthes et dans les gaines, à l’écart des surfaces alimentaires. La **vapeur sèche** s’attaque ensuite, sans aucun produit, aux joints et aux compresseurs.' },
      { t: 'Le suivi', x: 'Des œufs encore à l’abri éclosent dans les semaines suivantes : une visite de contrôle, si le devis la mentionne, permet de compléter le traitement. Les pièces traitées restent **garanties un an**, et vous recevez une attestation à présenter au bailleur, au syndic ou aux services d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Villiers-sur-Marne (94350) : cinq situations types',
    cas: [
      { t: 'L’appartement des Hautes-Noues où ça revient', x: 'Bombes, pièges, rien n’y fait. La colonie se nourrit chez vous mais se reproduit derrière le coffrage des canalisations, et ressort dès que l’odeur du produit s’estompe. Nous posons le gel au bon endroit, bouchons les passages sous l’évier et vous remettons un écrit à faire suivre au **bailleur**, qui pourra traiter la colonne entière.' },
      { t: 'La maison du Bois de Gaumont et ses blattes noires', x: 'Trois ou quatre gros insectes noirs qui traînent le soir près de la machine à laver, au sous-sol : signature typique de la **blatte orientale**, venue du réseau par un siphon à sec ou une fente du dallage. Nous traitons sous-sol et sanitaires, vérifions chaque évacuation et colmatons ([le cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'Le commerce de bouche du Centre', x: 'Une épicerie, une boulangerie ou un restaurant avec cave et réserve : les blattes s’installent près des moteurs de froid et sous les étagères. Nous venons tôt le matin ou après le dernier client, et laissons un plan de lutte et un registre à jour, conformément aux exigences européennes en matière d’hygiène des aliments.' },
      { t: 'Le pavillon dont le garage est infesté', x: 'Le garage sert de cellier : packs de boissons, croquettes, cartons. Avec la chaudière à côté, la blatte germanique y trouve chaleur et nourriture, puis gagne la cuisine. Nous traitons les deux pièces et vous aidons à réorganiser le stockage pour que le problème ne revienne pas.' },
      { t: 'Le logement où l’on vient d’arriver', x: 'Des cafards dès la première semaine dans une location : l’infestation précédait votre entrée. Gardez des clichés datés et adressez un courrier au bailleur, tenu par la loi de louer sans nuisibles. Notre attestation décrit précisément l’état constaté ([qui paie en location](/blog/nuisibles-location-copropriete-qui-paie)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Villiers-sur-Marne : à qui revient la facture du traitement ?',
    paras: [
      'Tout part de l’**article 6** de la loi n° 89-462 : un propriétaire bailleur ne peut remettre les clés que d’un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Des blattes découvertes dans les premiers jours ? La dépense lui revient en principe. Gardez une trace écrite, photos à l’appui, et envoyez-la vite.',
      'Une infestation née en cours de bail et cantonnée à votre appartement reste en général à vos frais. Mais dès qu’elle s’étend à plusieurs logements, aux caves, aux gaines ou au local à poubelles, l’initiative passe au **bailleur** ou au **syndic**, à l’échelle du bâtiment. La désinsectisation des parties communes compte parmi les **charges récupérables** auprès des locataires, rappelle service-public.fr.',
      'Propriétaire d’un pavillon aux Perroquets ou près du bois Saint-Martin ? La dépense est la vôtre, mais si le problème est pris tôt et limité à une ou deux pièces, le devis s’en ressent. Dans une copropriété, prévenez le syndic dès que plusieurs voisins sont concernés : une seule intervention coordonnée vaut mieux que plusieurs traitements dispersés.',
    ],
  },
  faq: [
    { q: 'Que coûte la désinsectisation d’un logement à Villiers-sur-Marne ?', a: 'Un T1 ou un T2 démarre à **120 € TTC**. Maison avec sous-sol, grand appartement ou boutique : le montant se calcule au cas par cas, gratuitement, à partir de vos photos ou d’un appel ([nos tarifs](/tarifs/cafards)).' },
    { q: 'Je vis aux Hautes-Noues : pourquoi mes voisins ont-ils aussi des cafards ?', a: 'Un immeuble empile les cuisines autour des mêmes chutes d’eaux usées et des mêmes gaines techniques, et les blattes circulent derrière les coffrages. Traitez votre appartement, rebouchez les passages sous l’évier, puis prévenez le bailleur pour qu’il intervienne sur toute la cage d’escalier.' },
    { q: 'Ma maison est fissurée à cause de la marne : est-ce que les cafards entrent par là ?', a: 'C’est possible. Le sous-sol de marne de Villiers peut faire bouger les constructions et ouvrir des fentes dans les dallages et autour des tuyaux. La blatte orientale, qui vit dans les réseaux et les caves, peut les emprunter. Nous repérons ces passages pendant l’inspection et vous indiquons lesquels reboucher.' },
    { q: 'L’ancien ru de la Lande, devenu égout, attire-t-il les cafards ?', a: 'Les égouts sont l’habitat de prédilection de la blatte orientale, et le ru de la Lande est aujourd’hui canalisé sous la voie ferrée. Cela ne signifie pas que tout le quartier de la gare est infesté, mais un siphon qui sèche ou un regard mal fermé suffit à laisser passer quelques individus. Remettez de l’eau régulièrement dans les évacuations rarement sollicitées.' },
    { q: 'Intervenez-vous dans les pavillons des Perroquets et du Bois de Gaumont ?', a: 'Oui. Dans ces maisons des années 1930, nous contrôlons la cave, le vide sanitaire et les canalisations anciennes. Nous y cherchons la blatte orientale au sous-sol, et la blatte germanique dans la cuisine. Le prix dépend du nombre de pièces à traiter et se fixe sur devis.' },
    { q: 'Le chantier de la ligne 15 peut-il faire venir des cafards chez moi ?', a: 'Nous n’avons aucune donnée qui le démontre. Ce qui est sûr, c’est que les blattes orientales vivent dans les réseaux souterrains, et que tout ce qui ouvre un passage vers un rez-de-chaussée (siphon sec, regard descellé) leur facilite l’accès. Si vous en voyez près du secteur de la gare, montrez-nous l’insecte en photo.' },
    { q: 'Traitez-vous les commerces des Boutareines, des Portes de Villiers et du Centre ?', a: 'Oui. Calendrier calé sur vos horaires, venue avant ou après l’ouverture, registre tenu à chaque passage et attestation remise : le règlement (CE) n° 852/2004 oblige tout exploitant alimentaire à organiser la lutte contre les nuisibles ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    { q: 'J’ai des cafards dans mon garage près du bois Saint-Martin : est-ce que ça vient de la forêt ?', a: 'Très peu probable. La blatte germanique ne vit pas en forêt, seulement dans les bâtiments chauffés. Un garage avec chaudière, cartons et réserves de nourriture lui suffit. Il faut traiter le garage et la cuisine en même temps, et ranger les denrées dans des contenants fermés.' },
    { q: 'Venez-vous en urgence à Villiers-sur-Marne le soir ou le dimanche ?', a: 'Oui : du lundi au dimanche, en soirée comprise, au tarif habituel. Une **urgence** comme une cuisine de restaurant envahie ou un enfant asthmatique à la maison passe devant les autres demandes ; un appel ou un message suffit pour fixer l’heure.' },
    { q: 'Petit cafard clair ou gros cafard noir : ce n’est pas le même traitement ?', a: 'Non. La **blatte germanique** (13 à 16 mm, brun clair) vit en cuisine et se combat surtout au gel appât. La **blatte orientale** (18 à 29 mm, noire) vient des caves et des égouts : on traite le sous-sol, les siphons et les passages de tuyaux ([le petit cafard marron clair](/blog/petit-cafard-marron-clair)).' },
    { q: 'Dois-je partir de chez moi pendant votre passage ?', a: 'Si seul le gel est utilisé, restez chez vous sans souci. En cas de pulvérisation, nous demandons une absence de quelques heures puis une bonne aération, a fortiori avec un nourrisson, une grossesse en cours ou un animal. La durée précise dépend du produit : le technicien vous l’indique.' },
    { q: 'Au bout de combien de temps les cafards disparaissent-ils ?', a: 'Selon l’université de Californie, l’effet d’un gel appât devient net après une semaine ou davantage. En croiser encore quelques-uns les premiers jours est attendu : ils viennent consommer l’appât. Le bilan se fait vers la troisième semaine, pièges collants à l’appui.' },
    { q: 'J’ai déjà vaporisé un insecticide de supermarché : faut-il vous le dire ?', a: 'Oui, c’est important. Ce type de produit chasse les blattes vers l’intérieur des cloisons ou chez le voisin, et rend les surfaces repoussantes pour le gel. Nous déplaçons alors les points d’appât ([pourquoi le gel du commerce échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Pourquoi ne pas cohabiter avec quelques cafards ?', a: 'Parce qu’ils font la navette entre poubelles et plans de travail, souillant au passage la nourriture. Leurs excréments et leurs mues sont chargés d’**allergènes** susceptibles d’aggraver un asthme, notamment chez les plus jeunes. Mieux vaut intervenir tôt.' },
    { q: 'Avez-vous une solution sans insecticide ?', a: 'Pour les zones accessibles, oui : la **vapeur sèche** tue blattes et capsules d’œufs dans les joints, derrière la gazinière ou dans un compresseur. Face à une colonie retranchée dans les gaines, elle ne fait pas tout le travail seule, et nous préférons vous le dire.' },
    { q: 'Comment préparer mon logement avant le traitement ?', a: 'Libérez le meuble sous l’évier, enfermez les aliments dans des récipients clos, rendez le frigo et le four accessibles. Un coup d’aspirateur suffit : ne lavez pas les plinthes à l’eau savonneuse, et n’employez aucun produit dans les jours qui précèdent.' },
    { q: 'Que couvre votre garantie d’un an ?', a: 'Tout retour de blattes dans les pièces traitées au cours des douze mois nous fait revenir, constater et retraiter. En contrepartie, nous vous demandons de suivre nos recommandations (denrées fermées, aucun spray sur les appâts) et de nous alerter sans tarder.' },
    { q: 'Les remèdes de grand-mère peuvent-ils suffire ?', a: 'Bicarbonate, acide borique ou huiles essentielles n’atteignent ni les œufs protégés dans l’oothèque, ni les colonies cachées dans les gaines. Ils peuvent servir de surveillance, pas de traitement ([remèdes maison : ce qu’il faut savoir](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Intervenez-vous dans les communes autour de Villiers-sur-Marne ?', a: 'Oui, dans les communes qui touchent Villiers : [Champigny-sur-Marne](/cafards/champigny-sur-marne), [Bry-sur-Marne](/cafards/bry-sur-marne), [Le Plessis-Trévise](/cafards/le-plessis-trevise) et [Chennevières-sur-Marne](/cafards/chennevieres-sur-marne), et plus largement partout dans le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment demander un devis pour des cafards à Villiers-sur-Marne ?', a: 'Composez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp avec une photo. Précisez appartement ou maison, étage, pièces concernées : vous recevez sans frais le nom probable de l’espèce et un montant écrit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Villiers-sur-Marne (94350) : les 7 points à retenir',
      points: [
        '**Budget** : 120 € TTC minimum pour un T1 ou un T2, chiffrage gratuit pour un pavillon, un grand appartement ou une boutique ([tarifs](/tarifs/cafards)).',
        '**Deux espèces** à Villiers : la germanique dans les cuisines d’immeuble, l’orientale au sous-sol des pavillons.',
        '**Sous-sol de marne** : les fissures des maisons servent de passage, le colmatage fait partie du traitement.',
        '**Méthodes** : gel appât en premier, pulvérisation localisée en renfort, vapeur sèche quand on veut éviter tout produit.',
        '**Un an de garantie**, avec un écrit utilisable auprès du bailleur, du syndic ou des services sanitaires.',
        '**Colonne entière touchée** ? Le bailleur ou le syndic doit organiser le traitement collectif.',
        '**Toute la semaine**, y compris en soirée et le dimanche, sans majoration, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Taille des blattes, nombre d’œufs, délai d’action du gel : ces chiffres proviennent d’universités et de textes officiels. Le détail figure sur notre page consacrée aux [blattes en Île-de-France](/services/cafards-blattes) et dans l’article [cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions).',
    interventionNote: 'Un insecte vous intrigue sans ressembler tout à fait aux photos ? Comparez-le aux [insectes que l’on confond avec les cafards](/blog/insectes-qui-ressemblent-aux-cafards) avant de nous l’envoyer.',
    methodes: {
      titre: 'Gel, pulvérisation, vapeur : quel traitement des cafards à Villiers-sur-Marne ?',
      intro: 'Une cuisine des Hautes-Noues, une cave du Bois de Gaumont et une réserve de commerce ne demandent pas la même réponse. Sur place, le technicien explique ce qu’il compte faire, et pourquoi.',
      items: [
        { t: 'Le gel appât', x: 'Quelques gouttes sur les trajets des blattes : elles s’en nourrissent, regagnent le nid et y contaminent leurs congénères. D’après l’université de Californie, cette technique surpasse les pulvérisations. En appartement, c’est notre base de travail.' },
        { t: 'La pulvérisation ciblée', x: 'Pour les fortes populations et les sous-sols : un insecticide professionnel rémanent, appliqué par un applicateur **Certibiocide** dans les fentes, derrière les plinthes et au fond des gaines. Le gel assure ensuite la relève.' },
        { t: 'La vapeur sèche', x: 'Sa chaleur intense, avec très peu d’eau, détruit insectes et capsules d’œufs au contact, sans produit. Parfaite à côté des denrées, dans les joints de faïence et autour des compresseurs.' },
        { t: 'Le colmatage des fissures', x: 'Sur un sol de marne qui travaille, c’est un volet à part entière : traversées de tuyaux, dallages fendus, plinthes décollées. Nous vous montrons les ouvertures à reboucher, ou nous les comblons au cours de la visite.' },
        { t: 'Les produits à éviter', x: 'Sprays et diffuseurs grand public éparpillent la colonie dans les murs et rendent les appâts moins attractifs : le problème change d’adresse sans disparaître ([le fumigène anti-cafard en question](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Villiers-sur-Marne',
      items: [
        { t: 'Un montant connu d’avance', x: '120 € TTC minimum pour un T1 ou un T2, chiffrage gratuit sur photo pour le reste. Aucune rallonge une fois le technicien chez vous.' },
        { t: 'Le diagnostic de l’espèce', x: 'Germanique en cuisine ou orientale au sous-sol : nous identifions la blatte, car le traitement n’est pas le même.' },
        { t: 'La recherche du nid', x: 'Lampe, miroir, démontage des caches : nous trouvons la colonie derrière l’électroménager ou dans un coffrage, là où les produits grand public n’arrivent pas.' },
        { t: 'Des applicateurs habilités', x: 'Chaque technicien détient le **Certibiocide** et emploie des produits homologués, disposés loin des mains des enfants et des museaux des animaux.' },
        { t: 'Un compte rendu écrit', x: 'Pièces traitées, passages repérés, conseils : un document utile face à un bailleur, un syndic ou un inspecteur.' },
        { t: 'Une équipe proche', x: 'Partis de Saint-Maurice, nous rejoignons Villiers par l’A4 et revenons sans difficulté pour le contrôle prévu au devis.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Villiers-sur-Marne : quoi faire, quoi éviter',
      faire: [
        'Transvaser **farine, riz, biscuits et croquettes** dans des bocaux qui ferment.',
        'Aller se coucher avec un **évier sec** et sans vaisselle en attente.',
        'Remettre de l’eau dans les **siphons** du sous-sol et des pièces délaissées.',
        'Sortir les **cartons** du garage ou du cellier.',
        'Photographier un cafard, une **oothèque** ou des traces noires pour le devis.',
      ],
      eviter: [
        'Vaporiser un **aérosol** ou déclencher un diffuseur insecticide.',
        'Récurer à grande eau **plinthes** et meuble d’évier juste avant notre arrivée.',
        'Transporter un **micro-ondes** ou un grille-pain infesté dans une autre pièce.',
        'Boucher les fissures **avant** notre passage : nous devons voir par où elles passent.',
        'Compter sur **l’hiver** : une cuisine chauffée reste à bonne température pour les blattes.',
      ],
      note: 'Des blattes repérées près du lit ? Notre article [cafard dans la chambre](/blog/cafard-dans-la-chambre) explique ce que cela révèle.',
    },
    tarifsIntro: 'À Villiers-sur-Marne, le prix varie selon la surface, l’espèce et le nombre de pièces touchées : un studio d’immeuble et un pavillon avec cave ne se chiffrent pas pareil. Le devis est donné avant tout déplacement.',
    garantie: {
      titre: 'Les cafards reviennent à Villiers-sur-Marne ? Ce que prévoit notre garantie',
      paras: [
        'Quand des blattes réapparaissent, on cherche d’abord l’origine. En immeuble, il s’agit surtout d’un **logement mitoyen** resté infesté ; en pavillon, d’une **fissure** de la marne rouverte vers le sous-sol ou d’un siphon à sec. Plus rarement, une capsule d’œufs a éclos tard, des denrées traînaient, ou quelqu’un a aspergé les appâts.',
        'Douze mois durant, un simple appel suffit : nous revenons examiner et retraiter les pièces garanties. Et si la source se situe chez un voisin ou dans les communs, nos constatations écrites appuient votre demande auprès du **bailleur** ou du **syndic** pour un traitement de tout l’immeuble.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et immeubles de Villiers-sur-Marne : un suivi anti-cafards',
      intro: 'Grandes surfaces des Boutareines, commerces du Centre, restauration des zones commerciales : partout où l’on stocke ou prépare des aliments, un plan de lutte contre les nuisibles est exigé par le règlement européen sur l’hygiène.',
      items: [
        { t: 'Restaurants et snacks', x: 'Plonge, pianos de cuisson, groupes froids : intervention entre deux services, plan écrit et registre consultable par les agents de contrôle.' },
        { t: 'Commerces alimentaires', x: 'Épiceries, boulangeries, primeurs : inspection des réserves et des arrivages, gel dans les zones chaudes, passages réguliers selon l’activité.' },
        { t: 'Entrepôts et surfaces de vente', x: 'Quais de réception et zones de stockage : contrôle des palettes et des cartons, points de surveillance, compte rendu à chaque visite.' },
        { t: 'Gestionnaires d’immeubles', x: 'Bailleurs et syndics : traitement cage par cage ou bâtiment entier, caves et locaux à déchets inclus, et une fiche par appartement visité.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des cafards à Villiers-sur-Marne après le traitement',
      items: [
        { t: 'Reboucher les fissures', x: 'Sur un sol de marne, de nouvelles fentes peuvent s’ouvrir : surveillez dallages et traversées de tuyaux, et rebouchez-les au mastic.' },
        { t: 'Garder les siphons en eau', x: 'Une bonde de cave ou de douche oubliée qui s’assèche ouvre la route à la blatte orientale : un seau d’eau par semaine la referme.' },
        { t: 'Priver les blattes d’eau', x: 'Une fuite au raccord du robinet, une éponge mouillée : supprimez ces points d’eau, la blatte germanique ne survit pas longtemps sans boire.' },
        { t: 'Stocker sans cartons', x: 'Au garage comme dans la cuisine, préférez des bacs plastiques fermés : le carton garde chaleur et humidité et accueille les oothèques.' },
        { t: 'Surveiller', x: 'Deux plaques engluées, l’une sous le meuble d’évier, l’autre au dos du frigo, trahissent la moindre reprise.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Villiers-sur-Marne (94350) : un exterminateur disponible 7j/7',
      paras: [
        'Des blattes qui circulent à la lumière du jour, un restaurant qui attend une inspection, un bébé ou un asthmatique dans le logement : nous traitons ces cas comme une **urgence**, y compris le soir et le week-end.',
        'Un appel au **07 68 07 72 19** ou une photo envoyée sur WhatsApp, et vous obtenez tarif et horaire. Notre **exterminateur de cafards** quitte Saint-Maurice équipé du gel, du pulvérisateur et de la vapeur : le traitement commence à la première visite.',
      ],
    },
    mairieNote: 'À Villiers-sur-Marne, des cafards dans les communs d’une résidence se signalent en premier lieu, par écrit, au gestionnaire (bailleur ou syndic). Faute de réponse, et si l’hygiène du bâtiment est compromise, la mairie, qui veille à la salubrité sur son territoire, peut être sollicitée.',
  },
}

export default fiche
