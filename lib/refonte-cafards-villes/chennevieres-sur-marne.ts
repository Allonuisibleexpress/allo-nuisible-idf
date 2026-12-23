import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

// Chennevières-sur-Marne (94430) : faits tirés de infos_caf.py (geo.api.gouv.fr) et de l’article Wikipédia repris dans
// maquettes/outils/derat-blocs/dossiers/chennevieres-sur-marne.txt. Rédigé le 18/12/2026.
const GEO = geo('94019', 'Chennevières-sur-Marne')
const WIKI = wiki('Chennevières-sur-Marne', 'relief, six quartiers, logement, galeries du sous-sol, économie, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Bourg ancien serré autour de l’église Saint-Pierre, sentiers des coteaux qui dévalent vers la Marne, résidences du Bois-l’Abbé, ateliers de la zone d’activités, plateau des Bordes : à Chennevières-sur-Marne, chaque quartier cache ses blattes à sa façon. Nous les identifions, remontons jusqu’au nid et traitons en conséquence.',
  societe: {
    titre: 'Société de désinsectisation à Chennevières-sur-Marne (94430) : une ville en balcon sur la Marne',
    paras: [
      'Perchée à **104 mètres** au-dessus de la rive gauche de la Marne, dans le prolongement de la plaine de la Brie, Chennevières-sur-Marne compte **18 710 habitants** sur **5,22 km²** (Insee). Son nom viendrait des champs de chanvre qui prospéraient jadis sur ses terres humides. En 1709, le village ne réunissait que 164 habitants autour de son église ; il en reste un bourg resserré, entouré depuis de résidences et de quartiers pavillonnaires qui s’étagent du bord de l’eau jusqu’au plateau.',
      'La ville est découpée en **six quartiers**, dotés de comités depuis 2015 : Moulin - Coteaux Sud, Bords de Marne, Centre-Ville - Belvédère - Zone d’activités, Paris Chennevières - le Fort - Mon Idée, Bois-l’Abbé (partagé avec Champigny-sur-Marne), et Hauts-de-Chennevières - les Bordes. D’un secteur à l’autre, le terrain de chasse change : cuisines reliées par les colonnes d’eau dans les immeubles, sous-sols et regards dans les maisons, réserves et vestiaires dans les locaux d’activité.',
      'Notre **société de désinsectisation** rayonne depuis **Saint-Maurice**, de l’autre côté de la boucle de la Marne, tous les jours de la semaine, soirées et week-ends compris, au même prix. À Chennevières, nos techniciens prennent aussi en charge : [les rats et les souris](/deratisation/chennevieres-sur-marne), [les punaises de lit](/punaises-de-lit/chennevieres-sur-marne), [les acariens](/acariens/chennevieres-sur-marne) et [les anthrènes](/anthrenes/chennevieres-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '57,6 %', texte: 'des ménages canavérois étaient propriétaires de leur résidence principale en 2014 (d’après Wikipédia). Pour plus d’un foyer sur deux, le traitement des blattes est donc une décision prise et payée par l’occupant lui-même.', source: WIKI },
    { valeur: '3 600 hab/km²', texte: 'environ, pour 18 710 habitants répartis sur 5,22 km² (Insee) : une densité modérée, qui laisse une large place aux coteaux classés, aux jardins et aux espaces verts.', source: GEO },
    { valeur: '6 mm', texte: 'c’est à peu près la longueur de la capsule d’œufs de la blatte germanique. Si petite qu’on la prend pour une graine, elle contient pourtant une trentaine de futurs cafards.', source: WIKI_GERMANIQUE },
    { valeur: '30 000', texte: 'descendants en une année : ce qu’une seule femelle de blatte germanique peut engendrer quand chaleur, eau et nourriture ne manquent pas, d’après l’université de Californie. Attendre ne joue jamais en votre faveur.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Chennevières-sur-Marne : nos repérages, des berges au plateau',
    intro: 'Entre les **berges** et leurs îles, les **coteaux** classés, le **bourg** de l’église, les résidences du **Bois-l’Abbé** et le plateau des **Bordes**, la commune juxtapose des bâtis d’époques très différentes. Voici ce que nous inspectons d’abord dans chacun de ces secteurs.',
    zones: [
      {
        nom: 'Le bourg, l’église Saint-Pierre et le centre-ville',
        texte: 'Autour de l’**église Saint-Pierre**, bâtie au XIIIe siècle et classée monument historique, subsiste le cœur du vieux village et ses maisons anciennes, aujourd’hui rattaché au quartier du centre-ville. Wikipédia mentionne sous la ville un **réseau de galeries maçonnées**, probablement creusées pour extraire le calcaire. Sans en faire un repaire à insectes, retenez qu’une maison ancienne dotée d’une cave reliée aux évacuations offre à la blatte orientale le frais et l’humidité qu’elle recherche.',
        photo: photoVille('chennevieres-sur-marne', 'eglise-saint-pierre.jpg', 'Chevet de l’église Saint-Pierre de Chennevières-sur-Marne', 'Le chevet de l’**église Saint-Pierre** : dans le bourg qui l’entoure, caves et évacuations anciennes sont nos premiers points de contrôle.', 'Melusane', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Eglise_Ss_Pierre_et_Paul_de_Chennevi%C3%A8res.jpg'),
      },
      {
        nom: 'Le Moulin et les coteaux',
        texte: 'Les **coteaux de Chennevières**, site classé, sont parcourus d’escaliers et de sentiers piétons qui relient les rues étagées et offrent la vue sur la vallée. Une maison bâtie dans une pente peut comporter un niveau à demi enterré côté amont. C’est dans ce niveau, près de la chaudière, du cumulus ou du lave-linge, que nos techniciens cherchent d’abord la grosse blatte sombre, montée par une évacuation dont le siphon s’est asséché.',
        photo: photoVille('chennevieres-sur-marne', 'escalier-croix-saint-vincent.jpg', 'L’escalier entre le chemin de la Croix-Saint-Vincent et le sentier des Hélaines, avec vue sur la vallée', 'L’escalier de la **Croix-Saint-Vincent** : sur les coteaux, les maisons bâties dans la pente ont des pièces à demi enterrées, appréciées des blattes orientales.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Escalier_Liaison_Chemin_Croix_Saint_Vincent_Sentier_H%C3%A9laines_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_1.jpg'),
      },
      {
        nom: 'Les bords de Marne et les îles',
        texte: 'À l’ouest, la commune touche la Marne et possède deux îles, l’**île des Vignerons** et l’**île d’Amour**. Le paysage a été peint dès les années 1860, comme le montre la toile ci-contre. Côté cafards, la rivière elle-même n’amène rien : la blatte germanique dépend des logements chauffés, et l’orientale circule par les réseaux d’assainissement. Mais les maisons basses, plus exposées à l’humidité, demandent une attention particulière aux sous-sols et aux regards.',
        photo: photoVille('chennevieres-sur-marne', 'pissarro-la-marne-a-chennevieres.jpg', 'La Marne à Chennevières, tableau de Camille Pissarro (1864-1865)', '**La Marne à Chennevières**, toile des années 1860 : au bord de l’eau, ce sont les sous-sols humides et les regards qu’il faut surveiller.', 'Camille Pissarro, Galeries nationales d’Écosse', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Camille_Pissarro_-_The_Marne_at_Chennevi%C3%A8res_-_Google_Art_Project.jpg'),
      },
      {
        nom: 'Le Bois-l’Abbé',
        texte: 'Partagé avec Champigny-sur-Marne, le **Bois-l’Abbé** est desservi par la ligne de bus 208S, qui le relie à la gare de Champigny - Saint-Maur. Dans un immeuble collectif, une colonie de petites blattes brunes ne s’arrête pas à la porte palière : elle suit les colonnes d’eau, les vide-ordures quand il y en a et les coffrages techniques. Nous traitons le logement qui nous appelle, notons par écrit les passages suspects et vous aidons à alerter le gestionnaire pour une action d’ensemble.',
        photo: photoVille('chennevieres-sur-marne', 'bois-l-abbe-villa-ile-de-france.jpg', 'Villa Île-de-France, quartier du Bois-l’Abbé à Chennevières-sur-Marne', 'La **villa Île-de-France**, au Bois-l’Abbé : dans un immeuble, une colonie suit les colonnes d’eau d’un appartement à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_%C3%8Ele_France_-_Chennevi%C3%A8res-sur-Marne_(FR94)_-_2022-04-09_-_1.jpg'),
      },
      {
        nom: 'Les Hauts-de-Chennevières et les Bordes',
        texte: 'Au sud-est, le plateau des **Bordes** s’ouvre vers la Brie, avec le parc départemental de la plaine des Bordes et l’ancienne ferme du même nom. Les habitants proches du parc nous écrivent parfois au sujet d’un insecte brun trouvé sur un rebord de fenêtre : avant tout traitement, une photo permet de vérifier qu’il s’agit bien d’une blatte, et non d’un insecte de passage venu des espaces verts ([les sosies du cafard](/blog/insectes-qui-ressemblent-aux-cafards)).',
        photo: photoVille('chennevieres-sur-marne', 'plaine-des-bordes.jpg', 'Les grands arbres dorés à l’automne du parc départemental de la plaine des Bordes', 'Le **parc de la plaine des Bordes** : près des espaces verts, faites identifier l’insecte avant de traiter.', 'Eunostos', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_d%C3%A9partemental_de_la_plaine_des_Bordes,_Chennevi%C3%A8res-sur-Marne_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier votre cafard à Chennevières-sur-Marne : les 4 photos qui tranchent',
    intro: 'Au Bois-l’Abbé ou dans une résidence du centre, on pense d’abord à la petite espèce des cuisines. Dans le niveau enterré d’une maison des coteaux, on pense plutôt à la grande espèce sombre. Comparez avec ces images ; si le doute persiste, votre photo sur WhatsApp suffit pour que nous la nommions.',
    items: [
      {
        nom: 'La blatte germanique, le cafard des logements chauffés',
        texte: 'Un corps fin de **13 à 16 mm**, couleur noisette, et sur le dos, juste derrière la tête, **deux rayures foncées** bien nettes. Cet insecte ne sait pas vivre dehors : il colonise les recoins tièdes d’une cuisine ou d’une salle de bains, du compresseur du frigo à l’arrière du four. Son traitement repose d’abord sur l’appât en gel ([petit cafard marron clair : que faire ?](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'Les deux rayures sombres derrière la tête signent la **blatte germanique**.' },
      },
      {
        nom: 'La blatte orientale, la grande sombre des niveaux bas',
        texte: 'Plus massive, **18 à 29 mm**, d’un brun profond virant au noir, la carapace luisante. Elle se déplace sans hâte et reste au sol : elle ne vole pas. Ses milieux sont humides et frais, égouts, caves, canalisations. Dans les maisons des coteaux et des bords de Marne, elle surgit la nuit dans la pièce la plus basse ([le gros cafard noir à la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : grandes, foncées, typiques des sous-sols humides.' },
      },
      {
        nom: 'L’oothèque, petite mais lourde de conséquences',
        texte: 'On croirait une graine brune et striée. Chez la germanique, elle mesure environ **6 mm** et protège **une trentaine d’œufs**, jusqu’à 50 parfois ; la femelle la conserve sur elle presque jusqu’à l’éclosion, environ **30 jours** plus tard. L’orientale, au contraire, laisse la sienne (**12 à 18 œufs**) près d’une réserve de nourriture. Trouver ces étuis vides ou pleins confirme une reproduction sur place.',
        photo: { ...PH_OOTHEQUE, legende: 'Au bout de l’abdomen de cette femelle : l’**oothèque**, où se développent une trentaine d’œufs.' },
      },
      {
        nom: 'Les nymphes, ces « bébés cafards »',
        texte: 'Les jeunes sortent de l’œuf à **environ 3 mm**, **sans ailes**, presque **noirs**. On les prend aisément pour des fourmis ou des punaises, et l’appel s’en trouve retardé. Des tailles différentes visibles le même soir indiquent que plusieurs pontes ont déjà abouti : la colonie est en place ([bébé cafard : comment le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes** de quelques millimètres : sombres, sans ailes, très mobiles.' },
      },
    ],
  },
  local: {
    titre: 'Chennevières-sur-Marne en pratique : pentes, brocantes, ateliers et bus',
    paras: [
      'Construire sur un coteau impose des compromis : une partie de la maison s’appuie sur le terrain, l’autre est en surplomb. Le niveau inférieur, quand il abrite un garage, une buanderie ou une chaufferie, peut recevoir les évacuations de toute la maison. Un siphon de sol qui ne voit jamais d’eau finit par se vider et ouvre un passage direct vers le réseau. C’est la porte d’entrée classique de la blatte orientale dans les pavillons canavérois, bien plus que les fenêtres ou les jardins.',
      'La **brocante du centre-ville**, organisée en mai et en octobre, fait partie des rendez-vous de la commune. On y trouve de belles affaires, mais un buffet de cuisine, un micro-ondes ou un petit frigo d’occasion peuvent aussi transporter des oothèques collées dans un recoin. Avant de rentrer un appareil chez vous, retournez-le, éclairez les grilles et le compartiment moteur, et passez l’aspirateur dans les rainures : deux minutes de vérification évitent un traitement complet.',
      'D’après Wikipédia, la commune comptait **1 601 établissements** actifs fin 2015, dont près d’un sur cinq dans le commerce et la réparation automobile, et une part importante dans la construction. Garages, ateliers et entrepôts de la zone d’activités ont leurs coins repas, leurs vestiaires chauffés et leurs distributeurs de boissons : ce sont des endroits où une blatte apportée dans un carton ou un sac de chantier peut s’installer. Pour ces locaux, nous proposons un passage hors des heures de travail.',
      'La ville n’a pas de gare sur son territoire : on rejoint le RER à **La Varenne - Chennevières**, sur la commune voisine de Saint-Maur-des-Fossés, ou par les bus 208B, 208S et 308 et les lignes du réseau local. Les blattes ne s’accrochent pas aux voyageurs comme les punaises de lit, mais elles circulent avec les cartons, les courses en vrac et les colis. Le réflexe utile : déballer dès l’arrivée et sortir les emballages au lieu de les entasser au garage.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Chennevières-sur-Marne (94430) : notre méthode en 4 temps',
    etapes: [
      { t: 'Le chiffrage sur image', x: 'Une photo du cafard, de ses traces noires ou d’une capsule, envoyée par WhatsApp, nous suffit pour nommer l’espèce et vous annoncer un montant. Un T1 ou un T2 se règle **à partir de 120 € TTC** ; pour une maison de coteau sur plusieurs niveaux ou un atelier, le devis est gratuit ([grille de prix](/tarifs/cafards)).' },
      { t: 'La recherche du nid', x: 'Lampe frontale et miroir télescopique, le technicien explore l’arrière des appareils, les meubles bas, les plinthes, les traversées de tuyaux. Dans une maison, il descend au niveau inférieur et contrôle chaque siphon, chaque regard, le pied de la chaudière. En immeuble, il examine la gaine technique et les coffrages de la cuisine.' },
      { t: 'L’application', x: 'L’appât en **gel** est déposé en petits points sur les chemins empruntés par les insectes, qui l’emportent dans leurs cachettes. Si la colonie est dense, un technicien **Certibiocide** traite en complément les fissures et les vides techniques avec un **insecticide professionnel** rémanent. Là où l’on préfère éviter tout produit, la **vapeur sèche** fait le travail.' },
      { t: 'Le contrôle et la couverture', x: 'Les capsules restées intactes donnent naissance à de nouveaux jeunes dans les semaines suivantes : un passage de contrôle est donc prévu selon ce que prévoit le devis. Vous gardez une **attestation** écrite, et la **garantie** court **un an** sur les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Chennevières-sur-Marne (94430) : 5 situations typiques',
    cas: [
      { t: 'La maison sur la pente et sa buanderie', x: 'Une grande blatte foncée, la nuit, entre le lave-linge et la chaudière du niveau bas. Le diagnostic type tient en deux points : **blatte orientale** et siphon sec. Nous traitons la pièce et les évacuations, puis vous montrons comment fermer la route ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'L’appartement où les insectes reviennent par la gaine', x: 'Au Bois-l’Abbé comme dans les résidences du centre, un locataire traite seul, voit les blattes disparaître une semaine, puis revenir. Elles vivent dans la colonne commune. Nous traitons votre logement, bouchons les passages accessibles et rédigeons un constat à transmettre au bailleur pour un traitement par colonne.' },
      { t: 'Le meuble de brocante', x: 'Un buffet ou un petit électroménager acheté d’occasion, et quelques semaines plus tard, de petits cafards bruns autour de lui. Les oothèques ont voyagé avec l’objet. Nous traitons le meuble et la pièce, et vérifions que la colonie ne s’est pas étendue à la cuisine.' },
      { t: 'Le garage ou l’atelier de la zone d’activités', x: 'Des blattes dans le coin repas, derrière la machine à café ou dans les vestiaires. Nous intervenons en dehors des horaires, posons le gel près des sources de chaleur et d’eau, et remettons une attestation pour votre dossier d’entreprise.' },
      { t: 'Le restaurant ou le commerce de bouche du centre-ville', x: 'Une blatte surprise derrière un fourneau ou dans la réserve. Traitement après la fermeture, plan de lutte écrit, registre des passages : le règlement européen sur l’hygiène alimentaire exige ces procédures ([plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Chennevières-sur-Marne : qui prend en charge le traitement ?',
    paras: [
      'Selon Wikipédia, **57,6 %** des ménages canavérois possédaient leur résidence principale en 2014. Pour eux, la réponse est simple : la dépense incombe à l’occupant-propriétaire. Côté locataires, c’est la loi n° 89-462 du 6 juillet 1989 qui s’applique : son article 6 exige un logement **exempt de toute infestation d’espèces nuisibles et parasites** au moment de la remise des clés. Insectes déjà présents à l’emménagement, ou apparus dans la foulée : la note revient en principe au propriétaire.',
      'En cours de location, tout dépend de l’origine. Un foyer limité à un logement, lié à son usage, se traite généralement aux frais de l’occupant. Dès que les insectes viennent des **parties communes** (gaines, caves, local à déchets) ou touchent plusieurs logements d’une même résidence, c’est au **bailleur** ou au **syndic** de lancer une désinsectisation globale, dont le coût peut ensuite être réparti dans les **charges récupérables** (service-public.fr).',
      'Le bon réflexe, quelle que soit votre situation : des photos datées, un courrier ou un courriel au propriétaire ou au gestionnaire, et l’attestation que nous remettons après le passage. Notre article [qui paie en location et en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie) passe en revue les principaux cas de figure.',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des cafards à Chennevières-sur-Marne ?', a: 'Le tarif démarre à **120 € TTC** pour un T1 ou un T2. Pour une maison de coteau sur plusieurs niveaux, un grand appartement ou un local professionnel, nous établissons un devis gratuit selon la surface et le degré d’infestation. Le montant est fixé avant de venir ([nos tarifs cafards](/tarifs/cafards)).' },
    { q: 'Venez-vous en urgence à Chennevières, en soirée ou le week-end ?', a: 'Oui. Nos équipes tournent toute la semaine, dimanche inclus, et le tarif du soir est celui de la journée. Chennevières est à deux pas de notre base de Saint-Maurice. Pour un restaurant ou un atelier, nous calons le rendez-vous en dehors de vos horaires d’activité.' },
    { q: 'Ma maison est construite dans la pente des coteaux : pourquoi des cafards au niveau bas ?', a: 'Parce que ce niveau reçoit toutes les évacuations et reste frais et humide. Une **blatte orientale** remonte facilement par un siphon de sol à sec ou un regard mal ajusté. Versez de l’eau dans chaque évacuation peu utilisée, puis faites-nous parvenir une photo : nous traitons la pièce et les points d’entrée.' },
    { q: 'J’habite le bourg, dans une maison ancienne avec cave : est-ce un risque ?', a: 'Une cave ancienne reliée aux évacuations attire surtout l’espèce orientale, qui aime le frais et l’humidité. Le risque baisse nettement si les regards ferment bien, si les traversées de tuyaux sont rebouchées et si rien ne s’y décompose. Nous inspectons la cave lors de notre passage.' },
    { q: 'Je suis locataire au Bois-l’Abbé : à qui signaler des cafards ?', a: 'D’abord à votre bailleur, par écrit et avec photos. Si les insectes viennent des gaines, des caves ou du local à déchets, ou s’ils touchent vos voisins, c’est à lui d’organiser un traitement de l’immeuble. Si le logement était infesté à votre arrivée, la loi du 6 juillet 1989 le rend responsable.' },
    { q: 'Habiter près de la Marne attire-t-il les cafards ?', a: 'Pas directement. La rivière n’abrite pas de blattes de cuisine, qui ne vivent que dans les bâtiments chauffés. Ce sont plutôt les sous-sols humides et les réseaux d’assainissement qui favorisent l’espèce orientale. Dans les maisons basses des bords de Marne, surveillez donc les siphons et les regards.' },
    { q: 'J’ai acheté un meuble à la brocante du centre-ville : comment éviter d’importer des cafards ?', a: 'Inspectez-le avant de le rentrer : retournez-le, éclairez les angles, les tiroirs et, pour un appareil, le compartiment moteur. Passez l’aspirateur dans les rainures et jetez le sac aussitôt. Une petite capsule brune collée dans un recoin est une oothèque : dans le doute, envoyez-nous une photo.' },
    { q: 'Traitez-vous les garages et ateliers de la zone d’activités ?', a: 'Oui. Coins repas, vestiaires, machines à café et réserves chauffées attirent les blattes dans les locaux professionnels. Nous intervenons hors des heures de travail, avec un gel posé près des sources de chaleur et d’eau, et remettons une attestation pour votre dossier.' },
    { q: 'Mon restaurant est dans le centre : que doit contenir mon plan de lutte ?', a: 'Le règlement (CE) n° 852/2004 impose aux exploitants alimentaires des procédures contre les nuisibles. Concrètement : un prestataire identifié, un plan des points de contrôle, un calendrier de passages, un registre et les attestations, à présenter en cas d’inspection. Nous le construisons avec vous.' },
    { q: 'Je possède ma maison : est-ce à moi de payer le traitement ?', a: 'Oui, si vous l’occupez. C’est la situation de plus d’un foyer canavérois sur deux (57,6 % de ménages propriétaires en 2014, selon Wikipédia). Si vous la louez, en revanche, des blattes présentes à l’entrée du locataire sont en principe à votre charge.' },
    { q: 'Petite blatte noisette ou grande blatte noire : quelle différence pour le traitement ?', a: 'La petite (**13 à 16 mm**, deux rayures sombres derrière la tête) est la germanique : elle se traite au gel, dans la cuisine et la salle de bains. La grande (**18 à 29 mm**, presque noire) est l’orientale : on agit sur les évacuations, la cave et le niveau bas de la maison.' },
    { q: 'En combien de temps le gel fait-il effet ?', a: 'D’après l’université de Californie, il faut **7 jours ou plus** pour constater une nette diminution, et deux à trois semaines pour en voir la fin. Les insectes aperçus juste après le passage sont en train de consommer l’appât : ne les écrasez pas près des gouttes ([quand le gel ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Je vois de minuscules cafards noirs : sont-ils dangereux ou différents ?', a: 'Ce sont très probablement des **jeunes blattes**, de 3 mm environ, sans ailes. Leur présence signifie que la colonie se reproduit dans le logement. Ils se traitent comme les adultes, mais demandent de surveiller les éclosions suivantes, d’où l’intérêt du passage de contrôle.' },
    { q: 'Bicarbonate, acide borique, huiles : ces remèdes suffisent-ils ?', a: 'Contre une colonie installée, rarement. Ils touchent une partie des adultes, lentement, et laissent intacts les œufs abrités dans leurs capsules. Ils peuvent servir à surveiller un tout début de problème, pas à le régler ([ce que valent les remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Des cafards jusque dans la chambre : que faut-il en conclure ?', a: 'Que la colonie a grossi et cherche de nouveaux abris, ou qu’elle suit une gaine ou une canalisation qui longe la pièce. Repérez une source de chaleur ou d’eau à proximité et ne gardez aucun aliment dans la chambre ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    { q: 'Les cafards peuvent-ils rendre malade ?', a: 'Ils transportent des saletés depuis les évacuations jusqu’aux surfaces de cuisine. Leurs déjections et leurs mues libèrent aussi des **allergènes** qui peuvent aggraver un asthme, surtout chez les enfants. Mieux vaut donc agir dès les premiers signes.' },
    { q: 'Doit-on quitter le logement le temps de l’intervention ?', a: 'Avec le gel, non : il reste posé hors de portée. En cas de pulvérisation, nous vous demandons de laisser les pièces fermées quelques heures et de bien aérer ensuite, notamment s’il y a un bébé, une femme enceinte ou des animaux à la maison.' },
    { q: 'Et si, deux mois plus tard, un cafard ressort derrière le frigo ?', a: 'Vous êtes couvert **un an** : un appel, et nous revenons examiner puis retraiter les pièces concernées. Cette garantie suppose que les conseils donnés soient suivis : nourriture enfermée, siphons en eau, aucun aérosol posé sur le gel.' },
    { q: 'Vous déplacez-vous dans les communes autour de Chennevières ?', a: 'Oui, dans toutes les communes limitrophes : [Saint-Maur-des-Fossés](/cafards/saint-maur-des-fosses), [Champigny-sur-Marne](/cafards/champigny-sur-marne), [Le Plessis-Trévise](/cafards/le-plessis-trevise), [La Queue-en-Brie](/cafards/la-queue-en-brie), [Ormesson-sur-Marne](/cafards/ormesson-sur-marne) et [Sucy-en-Brie](/cafards/sucy-en-brie), ainsi que dans tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment recevoir un devis pour Chennevières-sur-Marne ?', a: 'Téléphonez au **07 68 07 72 19** ou envoyez une photo par WhatsApp, en précisant le type de logement et les pièces concernées. Nous identifions l’insecte et vous adressons un prix écrit, gratuitement et sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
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
      titre: 'Traitement des cafards à Chennevières-sur-Marne (94430) : 7 points clés',
      points: [
        '**Prix canavérois** : 120 € TTC au minimum pour un T1 ou un T2, devis gratuit pour une maison sur plusieurs niveaux ou un local ([nos prix](/tarifs/cafards)).',
        '**Identifier avant d’agir** : la germanique dans les cuisines d’immeuble, l’orientale dans les niveaux bas des maisons de coteau.',
        '**Chercher le nid** : électroménager, meubles bas, gaines, puis siphons, regards et chaufferie.',
        '**Gel en première intention**, insecticide localisé pour les colonies denses, vapeur sèche quand on veut éviter les produits.',
        '**Un an de garantie** et une attestation pour le bailleur, le syndic ou l’inspection d’hygiène.',
        '**Brocante, colis, cartons** : on vérifie ce qui entre dans la maison.',
        '**Disponibles chaque jour**, soirs et week-ends sans supplément, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Longueur des blattes, contenu des oothèques, descendance d’une femelle, délai d’action du gel : ces repères viennent d’universités, de Wikipédia ou de textes officiels, jamais d’estimations maison. Pour aller plus loin : [comprendre le cycle de vie du cafard](/blog/cycle-de-vie-cafard) et notre page [cafards et blattes en Île-de-France](/services/cafards-blattes).',
    interventionNote: 'Plus bas, des photos de cuisines prises par nos clients après intervention. Pour reconnaître une capsule d’œufs trouvée dans un placard, voyez [oothèques : les reconnaître](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
    methodes: {
      titre: 'Quelle méthode contre les cafards à Chennevières-sur-Marne ?',
      intro: 'Une cuisine d’appartement au Bois-l’Abbé, la buanderie d’une maison sur les coteaux et le coin repas d’un atelier ne se traitent pas avec les mêmes outils. Le technicien vous explique son choix sur place.',
      items: [
        { t: 'L’appât en gel', x: 'Des points minuscules, posés sur les trajets : les blattes s’en nourrissent, regagnent leur abri et y meurent, transmettant le produit au reste du groupe. L’université de Californie le considère plus efficace qu’une pulvérisation, et c’est notre point de départ en cuisine.' },
        { t: 'L’insecticide localisé', x: 'Pour une colonie dense ou des vides inaccessibles au gel (coffrages, gaines, fentes de plinthes), un technicien **Certibiocide** applique un produit professionnel à effet durable, toujours loin des surfaces de préparation des repas.' },
        { t: 'La vapeur sèche', x: 'Très chaude et peu chargée en eau, elle tue insectes et capsules dans les joints, derrière les appareils et autour des évacuations, sans rien laisser derrière elle. Utile près des aliments et des espaces des enfants.' },
        { t: 'L’obturation des passages', x: 'Dans les maisons de coteau, ce sont les regards, les siphons et les traversées vers le niveau bas ; en immeuble, les trous autour des tuyaux sous l’évier. Nous vous les montrons et indiquons comment les fermer durablement.' },
        { t: 'Les pièges à éviter', x: 'Aérosols et fumigènes du commerce dispersent la colonie dans les murs ou vers les voisins, et laissent un film qui détourne les insectes du gel. Résultat : un traitement plus long ([les limites du fumigène](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Six bonnes raisons de faire appel à notre société de désinsectisation à Chennevières',
      items: [
        { t: 'Un montant écrit d’avance', x: 'Fixé sur photo, à partir de 120 € TTC pour un petit logement, et jamais revu une fois sur place.' },
        { t: 'Le bon diagnostic', x: 'Germanique, orientale ou simple insecte des jardins : notre exterminateur nomme l’intrus avant de proposer quoi que ce soit.' },
        { t: 'Une vraie inspection', x: 'Démontage des caches, niveau bas de la maison, gaine de l’immeuble : nous cherchons le nid au lieu de pulvériser au hasard.' },
        { t: 'Des produits encadrés', x: 'Techniciens titulaires du **Certibiocide**, spécialités autorisées en France, posées hors de portée des enfants et des animaux.' },
        { t: 'Une attestation détaillée', x: 'Ce qui a été traité, par où passaient les insectes, ce qu’il reste à faire : un papier que propriétaire, gestionnaire ou inspecteur peuvent lire sans vous.' },
        { t: 'Une équipe voisine', x: 'De Saint-Maurice aux coteaux de Chennevières, le trajet est court : le passage de contrôle s’organise sans difficulté.' },
      ],
    },
    attente: {
      titre: 'En attendant notre visite à Chennevières-sur-Marne : les bons réflexes',
      faire: [
        'Verser de l’**eau dans les siphons** des pièces peu utilisées, en particulier au niveau bas.',
        'Mettre **céréales, pâtes, sucre et croquettes** dans des boîtes qui ferment.',
        'Ne laisser **ni vaisselle, ni miettes** sur le plan de travail le soir.',
        'Déballer les **colis et cartons** et les sortir sans attendre.',
        'Prendre une **photo** nette de l’insecte, de ses traces ou d’une capsule.',
      ],
      eviter: [
        'Les **aérosols** et **fumigènes**, qui dispersent les blattes.',
        'Laver plinthes et meuble sous l’évier **à grande eau** la veille.',
        'Transporter un appareil infesté **dans une autre pièce** ou au garage.',
        'Rentrer un **meuble d’occasion** sans l’avoir inspecté.',
        'Écraser une femelle chargée d’une **oothèque** et laisser la capsule sur place.',
      ],
      note: 'Pourquoi une cuisine attire les blattes, et comment la rendre moins accueillante : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Chennevières-sur-Marne, le prix varie selon le logement (appartement ou maison sur plusieurs niveaux), l’espèce et le nombre de pièces touchées. Il vous est communiqué sur photo ou par téléphone, avant tout déplacement.',
    garantie: {
      titre: 'Retour des cafards à Chennevières-sur-Marne ? Ce que prévoit notre garantie',
      paras: [
        'Si des blattes reparaissent, nous commençons par en chercher la raison. Dans les maisons des coteaux, le premier suspect est un **siphon redevenu sec** au niveau bas ; dans les résidences, un **appartement voisin** resté infesté ; ailleurs, des capsules écloses après le passage, des aliments laissés à découvert ou un aérosol vaporisé sur le gel.',
        'La couverture dure **douze mois** : un insecte revu dans une pièce traitée, et notre exterminateur repasse, constate, complète. Lorsque l’origine est collective (gaine, cave, logement mitoyen), le compte rendu que nous rédigeons sert d’appui pour réclamer au gestionnaire une campagne sur tout le bâtiment.',
      ],
    },
    pros: {
      titre: 'Commerces, ateliers et résidences de Chennevières-sur-Marne : un suivi contre les cafards',
      intro: 'Pour les métiers de l’alimentation, la lutte contre les nuisibles est une obligation réglementaire : le règlement européen sur l’hygiène des denrées alimentaires exige des procédures écrites. Les autres locaux professionnels y gagnent aussi.',
      items: [
        { t: 'Restaurants et commerces de bouche', x: 'Fourneaux, plonge, groupes froids, réserves : traitement après la fermeture, plan de lutte, registre et attestation à chaque passage.' },
        { t: 'Garages et ateliers de la zone d’activités', x: 'Coins repas, vestiaires, distributeurs : gel près des points chauds, visite en dehors des heures de travail, attestation pour l’entreprise.' },
        { t: 'Bailleurs et syndics', x: 'Traitement par colonne ou par bâtiment, gaines, caves et local à déchets compris, avec un compte rendu par logement.' },
        { t: 'Établissements scolaires et associatifs', x: 'Offices, cuisines collectives, salles de réunion : passages planifiés en dehors des heures d’accueil, rapport pour le gestionnaire.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder Chennevières-sur-Marne sans cafards chez vous',
      items: [
        { t: 'Les évacuations', x: 'Une fois par semaine, faites couler de l’eau dans chaque siphon peu utilisé, surtout au niveau bas des maisons de coteau.' },
        { t: 'Les regards', x: 'Vérifiez que les couvercles ferment bien et que les traversées de tuyaux vers la cave ou le garage sont rebouchées.' },
        { t: 'Les aliments', x: 'Boîtes hermétiques, miettes ramassées, gamelles vidées le soir, poubelle fermée et sortie régulièrement.' },
        { t: 'Ce qui entre', x: 'Meubles d’occasion inspectés, cartons déballés et jetés dès l’arrivée, appareils récupérés vérifiés à la lampe.' },
        { t: 'Le guet', x: 'Une plaque engluée derrière le réfrigérateur et une autre au niveau bas permettent de repérer tout de suite un éventuel retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Chennevières-sur-Marne (94430) : une société de désinsectisation réactive',
      paras: [
        'Des cafards en plein jour, un restaurant à la veille d’une inspection, un bébé dans un logement infesté : voilà des **urgences** qui passent devant le reste du planning, week-end compris. Une **urgence** se traite d’abord par une identification rapide, puis par un créneau proche.',
        'Composez le **07 68 07 72 19**, ou adressez une image par WhatsApp : montant et horaire vous sont confirmés dans la foulée. L’**exterminateur de cafards** qui monte sur les coteaux depuis Saint-Maurice a dans son véhicule appât, pulvérisateur et générateur de vapeur : le traitement commence dès sa première visite.',
      ],
    },
    mairieNote: 'Cage d’escalier, local à ordures ou caves envahis dans une résidence canavéroise : écrivez d’abord au gestionnaire (bailleur ou syndic), photos à l’appui. S’il reste sans réponse et que l’hygiène du bâtiment se détériore, l’hôtel de ville peut être saisi, la salubrité publique relevant de ses missions.',
  },
}

export default fiche
