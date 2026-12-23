// Cafards à Thiais (94320), page refondue le 18/12/2026 sur le modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94073) et dossier maquettes/outils/derat-blocs/dossiers/thiais.txt (extraits Wikipédia).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94073', 'Thiais')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Restaurants de Belle Épine et de Thiais Village, entrepôts de la Senia, immeubles des Grands Champs, maisons du vieux village et pavillons de Grignon : à Thiais, les blattes arrivent autant avec les marchandises qu’avec les canalisations. Nous trouvons d’abord la porte d’entrée, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Thiais (94320) : un plateau commercial, un coteau, une vallée',
    paras: [
      'Thiais compte **32 918 habitants** sur **6,42 km²** (Insee), environ **5 120 habitants au km²**. D’après Wikipédia, la commune s’étend sur **trois milieux** : le **plateau de Longboyau**, autrefois agricole et aujourd’hui couvert de commerces, du cimetière parisien et du grand ensemble des **Grands Champs** ; le **coteau** de la vallée de la Seine, où est né le village ; et la **vallée alluviale**, aux sols sablonneux, où se sont développés les quartiers du sud et de l’est, dont **Grignon**.',
      'Ce découpage compte pour les cafards. Sur le plateau, galeries marchandes, cuisines de restaurant et entrepôts voient défiler palettes et cartons du matin au soir, et la **blatte germanique** profite du voyage. Dans les résidences, elle colonise l’arrière de l’électroménager puis emprunte les gaines. Plus bas, dans les maisons anciennes et les pavillons, la **blatte orientale** trouve refuge dans les caves et les réseaux d’eaux usées. Notre **société de désinsectisation** commence toujours par situer l’insecte dans ce paysage.',
      'Nos équipes partent de **Saint-Maurice** et se rendent à Thiais chaque jour de la semaine, tard le soir compris. La ville a aussi ses pages pour les autres nuisibles : [dératisation à Thiais](/deratisation/thiais), [souris à Thiais](/souris/thiais), [fourmis à Thiais](/fourmis/thiais) et [anthrènes à Thiais](/anthrenes/thiais).',
    ],
  },
  chiffres: [
    { valeur: '5 120 hab/km²', texte: 'à Thiais (32 918 habitants sur 6,42 km²). Entre résidences et pavillons mitoyens, une colonie installée chez un voisin trouve vite le chemin d’un autre foyer.', source: GEO },
    { valeur: '3 milieux', texte: 'géographiques, selon Wikipédia : plateau, coteau et vallée alluviale. Commerces et immeubles en haut, maisons à cave plus bas : la germanique domine sur le plateau, l’orientale se rencontre davantage sur le coteau et dans la vallée.', source: wiki('Thiais', 'relief, géologie et hydrographie') },
    { valeur: '18 à 50', texte: 'œufs par capsule chez la blatte germanique, avec une moyenne proche de trente. Enfermés dans cette enveloppe, les embryons échappent aux insecticides : voilà pourquoi une visite isolée laisse parfois une nouvelle génération éclore.', source: WIKI_GERMANIQUE },
    { valeur: '30 000', texte: 'individus : la descendance qu’une unique femelle de blatte germanique peut engendrer en douze mois quand elle a chaud et à manger, d’après l’université de Californie. Dans une réserve de magasin ou une cuisine de restaurant, ces conditions sont réunies toute l’année.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Thiais : nos repères du plateau commercial à la vallée',
    intro: 'Des enseignes alignées le long de la **RD7** aux immeubles des **Grands Champs**, du **vieux village** et de sa fontaine-lavoir au pôle **Thiais-Orly**, jusqu’aux rues du **Pavé de Grignon**, chaque secteur pose des questions différentes. Voici où nos techniciens regardent en premier.',
    zones: [
      {
        nom: 'Belle Épine, Thiais Village et la RD7',
        texte: 'À l’ouest, l’ancienne nationale 7 marque la limite occidentale de la commune. Le long de cet axe, le centre commercial **Belle Épine** et celui de **Thiais Village** forment, selon Wikipédia, l’un des grands pôles économiques du département. Restaurants, comptoirs de restauration rapide et réserves y réunissent tout ce qui fait prospérer la blatte germanique : chaleur, humidité, nourriture. Chez ces commerçants, nos passages ont lieu quand les rideaux sont baissés, et chacun donne lieu à un document écrit utilisable lors d’une inspection.',
        photo: photoVille('thiais', 'rd7-belle-epine.jpg', 'La RD7 à Thiais vue depuis la passerelle de Belle Épine', 'La **RD7** vue de la passerelle de Belle Épine : le long de cet axe, cuisines et réserves des commerces sont les premières cibles des blattes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_D7_vue_depuis_Passerelle_Belle_%C3%89pine_-_Thiais_(FR94)_-_2021-12-31_-_1.jpg'),
      },
      {
        nom: 'Les Grands Champs, sur le plateau',
        texte: 'Le grand ensemble des **Grands Champs** fait l’objet d’un réaménagement soutenu par l’Agence nationale pour la rénovation urbaine, destiné à l’ouvrir sur le reste de la ville. Dans les barres d’immeubles, les cuisines sont superposées autour des mêmes colonnes ; quand une démolition ou une rénovation commence, les blattes chassées des logements vidés cherchent refuge chez les voisins encore occupés. Pendant cette période, un traitement coordonné par bâtiment évite que l’infestation se déplace au gré du chantier.',
        photo: photoVille('thiais', 'rue-des-grands-champs.jpg', 'La barre d’immeubles aux volets roulants et les résidences récentes de la rue des Grands-Champs à Thiais', 'La **rue des Grands-Champs** : quand un immeuble est en travaux, les blattes délogées gagnent les logements voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Grands_Champs_-_Thiais_(FR94)_-_2022-04-14_-_1.jpg'),
      },
      {
        nom: 'Le vieux village, sur le coteau',
        texte: 'Le coteau est le berceau de la paroisse : autour de l’**église Saint-Leu-Saint-Gilles**, classée monument historique, de l’ancienne mairie de la place du Général-Leclerc et de la **fontaine-lavoir** de la rue Robert-Laporte, subsistent des maisons anciennes avec caves et cours. Quand un tel sous-sol est frais et que ses canalisations sont âgées, il convient à la blatte orientale. Le cœur de ville est aussi en réaménagement depuis la fin de 2018 : les chantiers voisins peuvent déloger des insectes installés de longue date.',
        photo: photoVille('thiais', 'fontaine-lavoir.jpg', 'La fontaine-lavoir du vieux Thiais', 'La **fontaine-lavoir** du vieux Thiais : dans les maisons anciennes du coteau, caves et réseaux humides font le lit de la blatte orientale.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Le_lavoir_(6499516531).jpg'),
      },
      {
        nom: 'Thiais-Orly, le métro et le tramway',
        texte: 'La **ligne 14** dessert la commune par les stations Thiais-Orly et Chevilly-Larue, et le **tramway T7** y compte cinq stations, de Moulin Vert à La Belle Épine en passant par Porte de Thiais - Marché International. Autour de ces arrêts, comme partout où l’on emménage et déménage, meubles et cartons changent de main. C’est l’occasion idéale pour une oothèque de voyager. Au moindre insecte suspect après un emménagement, une photo nous permet de confirmer l’espèce avant que la colonie grossisse.',
        photo: photoVille('thiais', 'station-thiais-orly.jpg', 'Les abords de la station de métro Thiais-Orly', 'Les abords de la **station Thiais-Orly** : déménagements et cartons transportent des oothèques d’un logement à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Nord_Station_Thiais_Orly_M%C3%A9tro_Paris_-_Thiais_(FR94)_-_2026-07-28_-_1.jpg'),
      },
      {
        nom: 'Grignon, le Pavé de Grignon et la vallée',
        texte: 'Au sud et à l’est, dans la vallée de la Seine, la ville s’est étendue au XXe siècle sur des sols sablonneux : cités des **Vergers de Grignon**, quartiers du **Pressoir** et du **Pavé de Grignon**, jardins ouvriers. **Grignon**, hameau attesté dès le Moyen Âge et partagé avec Orly, a gardé une activité agricole jusqu’aux années 1980. Résidences et pavillons y voisinent, avec leurs garages, sous-sols et buanderies : nous y rencontrons les deux espèces, et nous adaptons le traitement à chacune.',
        photo: photoVille('thiais', 'rue-du-pave-de-grignon.jpg', 'Le long mur de moellons et les pavillons de la rue du Pavé-de-Grignon à Thiais', 'La **rue du Pavé-de-Grignon** : dans les maisons avec sous-sol et buanderie, nous vérifions siphons et traversées de murs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pav%C3%A9_Grignon_-_Thiais_(FR94)_-_2022-04-14_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier un cafard à Thiais : les 4 photos à comparer',
    intro: 'Un cafard pris en photo dans la réserve d’un restaurant de Belle Épine et celui qui sort d’un siphon dans une maison du coteau ne relèvent pas de la même espèce, ni du même traitement. Voici comment les distinguer ; si l’hésitation persiste, une image envoyée sur WhatsApp règle la question.',
    items: [
      {
        nom: 'Blatte germanique : le cafard des cuisines et des commerces',
        texte: 'Sa couleur blond-brun et ses **deux traits sombres** parallèles, sur le bouclier qui couvre la tête, la trahissent ; adulte, elle fait **13 à 16 mm**. Elle meurt vite à l’extérieur et recherche les moteurs chauds : réfrigérateurs, vitrines réfrigérées, lave-vaisselle, caisses enregistreuses. Dans les résidences du plateau et les commerces de la RD7, c’est l’espèce que nous recherchons en premier ([pourquoi des cafards dans un appartement](/blog/cafards-appartement-causes-solutions)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte : petite, claire, deux traits sombres derrière la tête.' },
      },
      {
        nom: 'Blatte orientale : l’insecte noir des sous-sols',
        texte: 'Elle atteint **18 à 29 mm**, est **marron foncé ou noire**, au corps brillant, et marche d’un pas lourd ; elle **ne vole pas**. On la trouve partout où règnent fraîcheur et humidité : caves, vides sanitaires, regards, conduites d’évacuation. Dans les maisons anciennes du vieux village et les sous-sols de la vallée, elle apparaît à la nuit tombée près d’un siphon ou d’une grille d’évacuation ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes sombres et jeunes plus rougeâtres.' },
      },
      {
        nom: 'Oothèque : la capsule qui contient la génération suivante',
        texte: 'Une petite enveloppe brune, allongée, d’**environ 6 mm** chez la blatte germanique, avec **18 à 50 œufs**. La femelle la garde sur elle jusqu’aux derniers jours d’incubation, soit à peu près quatre semaines ; la blatte orientale, elle, dépose la sienne (12 à 18 œufs) près de la nourriture. En trouver une dans un tiroir ou derrière un carton de réserve, c’est la preuve que l’insecte se reproduit sur place.',
        photo: { ...PH_OOTHEQUE, legende: 'Capsule d’œufs encore fixée à l’abdomen d’une **blatte germanique** : la génération suivante voyage avec la mère.' },
      },
      {
        nom: 'Jeunes blattes : minuscules, sombres et sans ailes',
        texte: 'Les jeunes sortent de l’oothèque à **environ 3 mm**, avec un corps foncé et sans ailes ; ils muent plusieurs fois avant de devenir adultes. À cette taille, on les confond facilement avec des fourmis ou des punaises. En voir de toutes les tailles signifie que plusieurs générations cohabitent déjà ([le cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_JEUNES, legende: 'Des **larves de blatte germanique**, encore dépourvues d’ailes : signe d’une reproduction sur place.' },
      },
    ],
  },
  local: {
    titre: 'Thiais au quotidien : marchandises, travaux et maisons à sous-sol',
    paras: [
      'Thiais se trouve au centre d’un bassin d’emploi tourné vers le commerce et la logistique : Belle Épine et Thiais Village, la **zone commerciale et d’entrepôts de la Senia**, le **Marché international de Rungis** juste à côté et l’aéroport d’Orly à quatre kilomètres, selon Wikipédia. Pour les blattes, c’est un réseau de transport idéal. Elles ne se déplacent pas seules sur de longues distances, mais une palette, un carton ou un appareil qui a séjourné dans un local infesté suffit à les introduire dans une réserve ou une cuisine.',
      'Le premier rempart est donc la **réception des marchandises**. Ouvrir les cartons à l’extérieur de la zone de stockage, les vider vite, ne pas les empiler contre un mur chaud et jeter ceux qui ne servent plus : ces gestes simples réduisent nettement les introductions. Dans une cuisine de restaurant, la règle est la même pour les caisses de légumes et les sacs de farine, que l’on transvase dans des bacs fermés.',
      'Côté habitations, la ville connaît plusieurs chantiers : le **réaménagement des Grands Champs** et celui du **cœur de ville**, engagé fin 2018 avec un centre de loisirs, un gymnase et une voie piétonne. Démolir ou rénover dérange les colonies cachées dans les cloisons et les faux plafonds. Si des blattes apparaissent dans votre immeuble pendant des travaux proches, ne les traitez pas seul à la bombe : signalez-le au gestionnaire et faites traiter votre logement avec un gel, qui ne pousse pas les insectes ailleurs.',
      'Enfin, sur le coteau et dans la vallée, nombre d’habitations possèdent un **sous-sol**, un garage ou une buanderie équipée d’un siphon de sol. En été, quand ces siphons sèchent, l’odeur et les insectes du réseau remontent. La blatte orientale, qui vit dans les égouts et les caves, en profite. Un peu d’eau versée chaque semaine dans les évacuations peu utilisées et un mastic autour des tuyaux qui traversent les murs contribuent à lui fermer la porte ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Thiais (94320) : notre méthode, du devis au contrôle',
    etapes: [
      { t: 'Identifier avant de chiffrer', x: 'Vous nous montrez sur WhatsApp, ou nous décrivez au 07 68 07 72 19, ce que vous avez trouvé : insecte, crottes, capsule. Une fois l’espèce et l’étendue estimées, le prix tombe : il commence **à 120 € TTC** pour un T1 ou un T2, tandis qu’une maison, un commerce ou un entrepôt reçoivent un devis sans frais ([nos tarifs](/tarifs/cafards)).' },
      { t: 'Repérer les refuges', x: 'Une fois chez vous, notre intervenant passe au crible tout ce qui est tiède et humide : moteurs d’appareils, dessous d’évier, charnières, plinthes, faux plafonds. Dans un commerce, il examine aussi la réserve, la plonge et les caisses de livraison ; dans une maison du coteau, la cave et les siphons.' },
      { t: 'Traiter au plus près', x: 'Nous plaçons un **gel appât** professionnel dans les fissures et les passages, là où les blattes circulent. Quand la colonie est très étendue, s’y ajoute un **insecticide professionnel** pulvérisé de façon localisée par un technicien **Certibiocide**. La **vapeur sèche** nettoie sans produit les zones proches des aliments, et nous indiquons les trous à **colmater**.' },
      { t: 'Vérifier le résultat', x: 'Les œufs abrités dans les oothèques peuvent éclore après la première visite. Le retour de contrôle, selon ce que prévoit le devis, sert à compléter si nécessaire. Vous gardez une **attestation** écrite, et les pièces traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Thiais (94320) : cinq exemples types',
    cas: [
      { t: 'Le restaurant d’une galerie marchande', x: 'Des blattes repérées sous la plonge ou autour du four, parfois par un client. Dans une cuisine ouverte de longues heures, la chaleur ne retombe jamais. Le technicien vient quand la salle est fermée, glisse le gel dans les moteurs et les joints, rédige le plan de lutte, ouvre le registre et laisse l’attestation que réclament les inspecteurs ([le plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'L’entrepôt ou la réserve de magasin', x: 'Des insectes trouvés entre des palettes ou dans des cartons tout juste livrés. Le risque est de contaminer la marchandise expédiée ensuite. Nous traitons les zones de stockage, conseillons sur la réception et le stockage, et proposons des passages réguliers adaptés au rythme des livraisons.' },
      { t: 'L’appartement d’une résidence des Grands Champs', x: 'Le locataire a déjà essayé un aérosol, sans succès : les blattes reviennent par la gaine ou par le logement d’à côté. Nous traitons au gel, notons les passages à boucher et rédigeons un constat que vous pouvez joindre à votre demande auprès du bailleur.' },
      { t: 'La maison du vieux village', x: 'Un insecte noir et lent dans la cave ou la salle de bains du rez-de-chaussée : une **blatte orientale**. Elle arrive par les canalisations anciennes ou un regard. Nous intervenons au sous-sol puis dans la salle d’eau, remettons les siphons en eau et colmatons les tuyaux qui percent les murs.' },
      { t: 'Le cafard isolé dans la chambre', x: 'Une blatte aperçue près du lit, loin de la cuisine. Ce n’est pas anodin : soit la colonie a déjà grandi, soit l’insecte suit un passage de gaine ou de radiateur. Nous cherchons la source, en commençant par la cuisine et la salle d’eau voisine ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Thiais : locataire, propriétaire ou syndic, qui règle le traitement ?',
    paras: [
      'Un bailleur ne peut pas louer un appartement infesté : selon la loi du 6 juillet 1989 (article 6), le bien doit être **exempt de toute infestation d’espèces nuisibles et parasites**. Quand les blattes sont présentes dès l’état des lieux d’entrée, ou se manifestent dans les semaines qui suivent, c’est à lui de prendre en charge le traitement. Envoyez-lui un courrier daté, avec des photos.',
      'Pendant le bail, la répartition dépend de la source. Une infestation née chez vous, faute de rangement ou de ménage, vous revient. Si elle provient des **parties communes** ou touche plusieurs logements de la résidence, c’est au bailleur ou au syndic d’agir ; la dépense, quand elle porte sur les parties communes, est rangée parmi les **charges récupérables** (service-public.fr) et refacturée aux occupants.',
      'Pour un commerçant locataire de son local, le contrat de bail commercial est le premier document à relire pour savoir qui entretient quoi ; mais l’exploitant reste tenu, au titre du règlement (CE) n° 852/2004, d’avoir des procédures de lutte contre les nuisibles. Quelle que soit la situation, le document que nous remettons après le passage vaut justificatif ([qui paie les nuisibles en location](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour traiter des cafards à Thiais ?', a: 'Pour un T1 ou un T2, la facture débute **à 120 € TTC**. Maison, grand appartement, réserve de magasin ou entrepôt : nous chiffrons gratuitement, à partir de photos ou d’un appel, et vous connaissez le montant avant notre venue ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Je gère un restaurant à Belle Épine ou à Thiais Village : comment organisez-vous le suivi ?', a: 'Nous passons en dehors des heures de service, avec un plan de lutte, un registre des interventions et une attestation après chaque visite. La fréquence dépend de votre activité et de l’état initial. Le règlement européen sur l’hygiène des denrées alimentaires impose ces procédures à tout exploitant.' },
    { q: 'Des cafards dans un entrepôt de la Senia : par où commencer ?', a: 'Par la zone de réception et les palettes les plus anciennes, puis les locaux sociaux (cuisine, vestiaires) où le personnel mange. Nous traitons au gel et en pulvérisation localisée selon l’ampleur, et vous conseillons sur le contrôle des arrivages pour éviter de nouvelles introductions.' },
    { q: 'J’habite aux Grands Champs : les travaux de rénovation vont-ils faire venir des cafards chez moi ?', a: 'C’est possible. Quand des logements se vident ou que des cloisons s’ouvrent, les blattes délogées cherchent un nouvel abri, y compris chez les voisins restés sur place. Fermez les passages autour des tuyaux, rangez la nourriture et signalez toute apparition au bailleur : un traitement par bâtiment est plus efficace qu’une suite d’interventions isolées.' },
    { q: 'Les cafards viennent-ils du cimetière parisien ?', a: 'Non. La blatte germanique, celle des cuisines, reste confinée dans les bâtiments et n’a rien à faire dans un espace arboré. La blatte orientale vient des égouts, des caves et des canalisations. Un grand espace vert n’explique donc pas une infestation : il faut chercher dans le logement ou l’immeuble.' },
    { q: 'Ma maison est dans le vieux village, près de l’église : pourquoi ce gros cafard noir à la cave ?', a: 'Une cave fraîche et des canalisations âgées, comme on peut en trouver dans une maison ancienne, sont ce que la **blatte orientale** affectionne. Elle s’invite par un regard, une évacuation asséchée ou l’interstice qui entoure une canalisation. Le sous-sol et les pièces humides sont traités, puis nous vous montrons les ouvertures à fermer.' },
    { q: 'Je vis dans un pavillon de la Vallée verte ou de Green Valley : que surveiller ?', a: 'Dans ces lotissements des années 1980, les points sensibles sont le garage, la buanderie et les siphons de sol peu utilisés, ainsi que les gaines qui traversent les murs. Gardez les siphons en eau, bannissez les piles de cartons du sous-sol et vérifiez l’arrière de l’électroménager de cuisine, où la blatte germanique trouve chaleur et cachettes.' },
    { q: 'J’ai un jardin ouvrier à Grignon et je vois des insectes qui ressemblent à des cafards : faut-il s’inquiéter ?', a: 'Pas forcément. Plusieurs insectes de jardin ressemblent de loin à des blattes sans jamais entrer dans les maisons. Ce qui doit alerter, c’est un insecte vu à l’intérieur, la nuit, près de la cuisine ou d’une salle d’eau. Envoyez une photo, nous vous dirons ce que c’est ([insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Je viens d’emménager près de la station Thiais-Orly et je vois des cafards : que faire ?', a: 'Gardez des clichés datés et adressez un courrier au bailleur : une infestation antérieure à votre entrée dans les lieux est à sa charge. Vérifiez aussi vos cartons de déménagement et l’électroménager apporté. Notre attestation de passage servira de preuve dans vos échanges.' },
    { q: 'Venez-vous en urgence à Thiais le soir ou le week-end ?', a: 'Oui : samedi, dimanche ou tard en soirée, nous appliquons le même prix qu’en semaine. Pour un commerce, nous pouvons intervenir après la fermeture ou avant l’ouverture.' },
    { q: 'Blatte germanique ou blatte orientale : quelle différence pour le traitement ?', a: 'La germanique (13 à 16 mm, brun clair, deux traits sombres) vit dans les cuisines : on la traite surtout au gel, près de l’électroménager et des points d’eau. L’orientale (18 à 29 mm, noire, ne vole pas) vit dans les caves et les réseaux : il faut traiter le sous-sol, les siphons et les traversées de canalisations ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).' },
    { q: 'Le traitement est-il compatible avec un bébé ou un animal à la maison ?', a: 'Oui, avec des précautions. Le gel est déposé en très petites quantités, dans des fentes inaccessibles. Après une pulvérisation, on laisse les pièces vides quelques heures avant d’ouvrir grand les fenêtres. Signalez-nous un nourrisson, une grossesse, un chat ou un oiseau : la méthode sera ajustée en conséquence.' },
    { q: 'Pourquoi vois-je plus de cafards juste après le traitement ?', a: 'Parce que le gel les fait sortir : attirées, les blattes quittent leur cachette pour s’en nourrir, puis meurent. Comptez **une semaine au minimum** avant un recul net, selon les observations de l’université de Californie. Ne remettez surtout pas d’insecticide par-dessus : vous gâcheriez l’appât.' },
    { q: 'Le gel acheté en grande surface ne marche pas : pourquoi ?', a: 'Trois erreurs reviennent : de gros cordons au lieu de petites gouttes, des emplacements trop visibles, et un aérosol utilisé à côté qui le rend répulsif. Les colonies installées dans les moteurs et les gaines ne sont alors jamais atteintes. Un professionnel cible les refuges et combine plusieurs méthodes ([gel anti-cafard qui ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Quels risques pour la santé avec des cafards dans la cuisine ?', a: 'Les blattes circulent entre poubelles, siphons et surfaces de préparation, ce qui peut contaminer la nourriture. Leurs crottes et leurs restes de mue contiennent des **allergènes** reconnus comme facteurs d’aggravation de l’asthme. Dans une cuisine familiale comme dans un restaurant, mieux vaut agir dès les premiers signes.' },
    { q: 'Peut-on se débarrasser des cafards sans produit chimique ?', a: 'Partiellement. La **vapeur sèche** tue blattes et œufs là où on l’applique, sans laisser de produit, ce qui convient près des aliments. Elle ne pénètre pas dans les gaines ni derrière les cloisons : sur une infestation installée, nous la combinons avec un gel posé dans les refuges.' },
    { q: 'Comment me préparer à votre visite ?', a: 'Le meuble sous l’évier doit être vide, la nourriture enfermée, le réfrigérateur et le four accessibles ; ne pulvérisez rien dans les jours qui précèdent. Pour un commerce, prévoyez l’accès à la réserve et aux locaux du personnel.' },
    { q: 'Que couvre votre garantie à Thiais ?', a: 'Douze mois, pour chaque pièce traitée. Si les insectes réapparaissent, un technicien revient évaluer la situation et refait le nécessaire. Elle suppose que les conseils remis soient suivis : nourriture rangée, poubelles fermées, aucun aérosol sur le gel.' },
    { q: 'Intervenez-vous aussi dans les communes voisines de Thiais ?', a: 'Oui, dans celles qui la bordent : [Vitry-sur-Seine](/cafards/vitry-sur-seine) au nord, [Choisy-le-Roi](/cafards/choisy-le-roi) à l’est, [Rungis](/cafards/rungis) et [Chevilly-Larue](/cafards/chevilly-larue) à l’ouest, [Orly](/cafards/orly) au sud, et partout ailleurs dans le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment obtenir un devis rapidement ?', a: 'Une photo par WhatsApp ou un coup de fil au **07 68 07 72 19** : en retour, vous recevez le nom de l’espèce suspectée, la technique envisagée et un tarif écrit. Le devis ne coûte rien et ne vous oblige à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Thiais', 'géographie, communes limitrophes, transports, aménagements, économie'),
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Thiais (94320) : les 7 points clés',
      points: [
        '**À partir de 120 € TTC** pour un T1 ou un T2 ; devis gratuit pour une maison, un commerce ou un entrepôt ([tarifs](/tarifs/cafards)).',
        '**Germanique** dans les cuisines, les résidences et les commerces ; **orientale** dans les caves du vieux village et les sous-sols de la vallée.',
        '**Inspection d’abord** : moteurs, plonge, réserve, gaines, siphons.',
        '**Gel appât** en priorité, insecticide professionnel ciblé si besoin, **vapeur sèche** près des aliments.',
        '**Commerces et entrepôts** : plan de lutte, registre et attestation pour les contrôles.',
        '**Garantie d’un an** sur les pièces traitées, attestation pour le bailleur ou le syndic.',
        '**Tous les jours**, soirées et week-ends compris, sans majoration.',
      ],
    },
    barometre: 'Dimensions, nombre d’œufs, durée avant effet du gel : nous ne citons que des données publiées par des universités ou tirées de textes officiels. Pour en savoir plus sur l’insecte, voyez notre page [cafards et blattes](/services/cafards-blattes) et le guide [œufs de cafards : reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
    interventionNote: 'Les photos de cuisines traitées, envoyées par nos clients, figurent plus bas. Avant d’essayer un produit vous-même, lisez [ce que valent les fumigènes anti-cafards](/blog/fumigene-anti-cafard).',
    methodes: {
      titre: 'Quel traitement contre les cafards à Thiais : gel, pulvérisation ou vapeur ?',
      intro: 'Une cuisine de restaurant ouverte sept jours sur sept, une réserve pleine de cartons et la cave d’une maison du coteau n’appellent pas la même réponse. Nous choisissons la méthode avec vous, selon l’espèce et le lieu.',
      items: [
        { t: 'Gel appât', x: 'Déposé en points minuscules dans les fissures, il attire les blattes, qui le consomment et contaminent leurs congénères dans le nid. Pour l’université de Californie, c’est plus efficace qu’une pulvérisation ; c’est notre outil de base.' },
        { t: 'Pulvérisation ciblée', x: 'Réservée aux fortes populations et aux caves où niche la blatte orientale : notre technicien **Certibiocide** dirige un **insecticide professionnel** rémanent vers les plinthes, les faux plafonds et les gaines, en épargnant les surfaces alimentaires.' },
        { t: 'Vapeur sèche', x: 'Le jet brûlant, quasi dépourvu d’humidité, élimine adultes et capsules au fond des joints, sous les meubles et dans le matériel de cuisine. Comme il ne laisse rien derrière lui, il convient bien aux cuisines de restaurant.' },
        { t: 'Colmatage', x: 'Fermer les fentes, les trous de passage de tuyaux et les jours sous les plinthes, c’est retirer aux blattes leurs refuges et leurs couloirs. Nous signalons chaque point à traiter.' },
        { t: 'Bombes et fumigènes : non', x: 'Ils dispersent les insectes dans les cloisons et chez les voisins sans atteindre le nid, et rendent ensuite le gel répulsif. Mieux vaut ne rien utiliser avant notre passage.' },
      ],
    },
    pourquoi: {
      titre: 'Thiais : ce qui distingue notre société de désinsectisation, en six points',
      items: [
        { t: 'Un tarif clair', x: 'Dès 120 € TTC pour un T1 ou un T2, devis gratuit au-delà, communiqué avant le déplacement.' },
        { t: 'L’habitude des commerces', x: 'Restaurants, réserves, entrepôts : interventions hors des heures d’activité, plan de lutte et registre fournis.' },
        { t: 'L’espèce identifiée', x: 'Germanique ou orientale : la méthode change, nous ne traitons pas une cave comme une cuisine.' },
        { t: 'Une vraie inspection', x: 'Nous démontons les caches et regardons les moteurs, car c’est là que se cachent les colonies.' },
        { t: 'Des professionnels certifiés', x: 'Chaque intervenant détient le **Certibiocide** et utilise des produits homologués, placés à l’abri des mains d’enfants et des museaux.' },
        { t: 'Un suivi documenté', x: 'Une attestation suit chaque visite ; elle vous servira face à un propriétaire, une copropriété ou un inspecteur.' },
      ],
    },
    attente: {
      titre: 'Cafards à Thiais : les bons réflexes en attendant le technicien',
      faire: [
        'Transvaser **céréales, pâtes, farine** et croquettes dans des contenants fermés.',
        'Essuyer **plans de travail et évier** chaque soir.',
        'Sortir les **déchets** quotidiennement, couvercle fermé.',
        'Ouvrir et vider les **cartons** reçus, puis les jeter.',
        'Conserver un **cliché** de l’insecte ou de ses crottes.',
      ],
      eviter: [
        'Utiliser une **bombe** ou un fumigène avant notre visite.',
        'Nettoyer à fond les **plinthes** juste avant le passage.',
        'Écraser une femelle chargée d’une **oothèque** sans récupérer la capsule.',
        'Changer de pièce un **appareil** où grouillent des blattes.',
        'Croire que **l’hiver** suffira : une cuisine chauffée garde les blattes actives.',
      ],
      note: 'Pour éviter les fausses bonnes idées : [acide borique, bicarbonate et autres remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate).',
    },
    tarifsIntro: 'À Thiais, le prix d’un traitement dépend du type de lieu (logement, commerce, entrepôt), de l’espèce et du nombre de pièces concernées. Il vous est donné avant toute intervention.',
    garantie: {
      titre: 'Les cafards réapparaissent à Thiais ? Ce que prévoit la garantie',
      paras: [
        'Pendant les douze mois suivant le traitement, toute réapparition dans les pièces concernées nous fait revenir, constater et intervenir de nouveau. Prévenez-nous dès les premiers insectes, et n’utilisez pas d’aérosol entre-temps.',
        'Un retour a toujours une raison : œufs éclos après le premier passage, arrivage de marchandises contaminées dans un commerce, logement voisin non traité dans une résidence, chantier qui a délogé une colonie. Nous l’identifions et vous remettons un constat si l’origine est extérieure à chez vous.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants et entrepôts de Thiais : un plan de lutte contre les cafards',
      intro: 'Avec Belle Épine, Thiais Village et la Senia, Thiais concentre restaurants, magasins et entrepôts. Depuis le règlement (CE) n° 852/2004, tout exploitant qui manipule des aliments doit pouvoir montrer comment il tient les nuisibles à distance.',
      items: [
        { t: 'Restauration en galerie marchande', x: 'Cuisines, plonges, vitrines réfrigérées : passages hors des heures d’ouverture, registre tenu à jour, attestation à chaque visite.' },
        { t: 'Entrepôts et plateformes', x: 'Zones de réception, palettes, locaux du personnel : traitement des refuges et conseils pour contrôler les arrivages.' },
        { t: 'Commerces de proximité', x: 'Boulangeries, épiceries, primeurs du centre : gel dans les zones chaudes, contrôle des réserves, fréquence adaptée.' },
        { t: 'Résidences et syndics', x: 'Traitement coordonné par bâtiment, notamment pendant les travaux de rénovation, avec un compte rendu logement par logement.' },
      ],
    },
    prevention: {
      titre: 'Comment éviter le retour des cafards à Thiais après le traitement',
      items: [
        { t: 'Contrôler les arrivages', x: 'Cartons, sacs de courses en gros, appareils d’occasion : inspectez-les avant de les ranger.' },
        { t: 'Supprimer l’eau', x: 'Réparez les fuites, séchez l’évier le soir, gardez les siphons en eau pour qu’ils fassent barrière.' },
        { t: 'Fermer les boîtes', x: 'Aliments, croquettes, sucre : tout ce qui peut nourrir une blatte doit être dans un contenant fermé.' },
        { t: 'Boucher les accès', x: 'Mastic autour des tuyaux, joints de plinthes refaits, trappes de visite bien fermées.' },
        { t: 'Surveiller', x: 'Des pièges collants sous l’évier, derrière le frigo et dans la réserve révèlent tout retour avant qu’il ne s’installe.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Thiais (94320) : notre société de désinsectisation se déplace vite',
      paras: [
        'Un restaurant qui attend l’inspection, un entrepôt qui doit charger, une cuisine où les blattes se promènent en plein jour : ces cas d’**urgence** sont placés en tête de liste, dimanche compris.',
        'Un message WhatsApp avec photo, ou un appel au **07 68 07 72 19**, et vous savez combien et quand. L’**exterminateur de cafards** chargé de votre dossier transporte gel, pulvérisateur et générateur de vapeur : il agit dès son premier passage.',
      ],
    },
    mairieNote: 'À Thiais, des blattes dans le hall, la cave ou le local à poubelles d’une résidence concernent avant tout le bailleur ou le syndic. Lorsque rien ne bouge et que la salubrité du bâtiment est menacée, la mairie, chargée de veiller à l’hygiène publique sur la commune, peut être alertée.',
  },
}

export default fiche
