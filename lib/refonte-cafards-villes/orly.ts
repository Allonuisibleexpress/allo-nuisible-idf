import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94054', 'Orly')
const WIKI_ORLY = wiki('Orly', 'quartiers, grand ensemble, logement, transports, histoire')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Tours des Aviateurs et de la Pierre au Prêtre, pavillons de Grignon et de la Cité Jardin, maisons du Vieil Orly, entrepôts du SENIA : à Orly, le cafard n’est pas le même d’une rue à l’autre. Nous identifions l’espèce sur photo, puis nous traitons là où elle pond, pas seulement là où elle se montre.',
  societe: {
    titre: 'Société de désinsectisation à Orly (94310) : entre les pistes et la Seine, deux sortes de blattes',
    paras: [
      'Orly compte **24 658 habitants** sur **6,69 km²** (Insee), mais une bonne part de ce territoire est occupée par l’**aéroport de Paris-Orly**, sur le plateau, à l’ouest. Les logements se serrent donc entre les pistes et la **Seine**, sur le coteau et dans la plaine alluviale. D’après Wikipédia, **80,4 %** d’entre eux sont des appartements, et la ville a changé de visage à partir de **1956**, quand les champs de blé, de plantes médicinales et les vignes ont laissé place aux immeubles. Ce bâti collectif, chauffé tout l’hiver et traversé de colonnes d’eau, est le terrain favori de la **blatte germanique**.',
      'Orly n’est pourtant pas qu’une ville de grands ensembles. Le **Vieil Orly**, autour de l’église Saint-Germain, garde ses maisons anciennes ; des centaines de pavillons ont été construits entre **1910 et 1938**, et la ville compte plusieurs quartiers pavillonnaires : Grignon, les Sentiers, le Parc de la Cloche, le Bas Clos, Georges-Méliès, la Cité Jardin. Dans ces maisons, l’insecte à redouter au sous-sol est la **blatte orientale**, grosse et sombre, qui peut monter d’une cave ou d’un siphon. Notre **société de désinsectisation** commence toujours par distinguer les deux, car on ne les élimine pas avec le même traitement.',
      'Nos techniciens partent de **Saint-Maurice** et rejoignent Orly en longeant la Seine, tous les jours de la semaine, y compris le soir et le week-end, sans supplément. Sur la commune, nous luttons aussi contre d’autres nuisibles : [rats et souris à Orly](/deratisation/orly), [punaises de lit à Orly](/punaises-de-lit/orly), [puces à Orly](/puces/orly) et [fourmis à Orly](/fourmis/orly).',
    ],
  },
  chiffres: [
    { valeur: '80,4 %', texte: 'des logements d’Orly sont des appartements, d’après Wikipédia (2019). Dans un immeuble, les cuisines se superposent, reliées par les mêmes descentes d’eau et les mêmes gaines : un réseau tout tracé pour la blatte germanique.', source: WIKI_ORLY },
    { valeur: '3 686 hab/km²', texte: 'en moyenne sur la commune (24 658 habitants pour 6,69 km²), alors qu’une partie du territoire est prise par l’aéroport : dans les quartiers habités, les logements sont bien plus serrés que ce chiffre ne le laisse croire.', source: GEO },
    { valeur: '15 °C', texte: 'en dessous de cette température, les jeunes blattes germaniques n’arrivent plus à devenir adultes, selon l’université Rutgers. Dans un immeuble chauffé d’Orly, ce seuil n’est jamais atteint : la reproduction ne s’arrête pas l’hiver.', source: RUTGERS_1322 },
    { valeur: '18 à 50', texte: 'œufs dans une seule capsule de blatte germanique, une trentaine en moyenne. La femelle la garde accrochée à son abdomen jusqu’à l’éclosion ou presque, ce qui la protège en partie des aérosols vendus en magasin.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Orly : cinq secteurs, cinq façons de chercher le nid',
    intro: 'Le grand ensemble à l’est, le vieux bourg au centre, les pavillons au nord et à l’ouest, le fleuve d’un côté et les zones d’activités de l’autre : nous n’inspectons pas une maison de la **Cité Jardin** comme un appartement des **Hautes Bornes**. Voici par où commence le technicien dans chaque partie de la ville.',
    zones: [
      {
        nom: 'Le grand ensemble : Pierre au Prêtre, Aviateurs, Calmette, Tilleuls',
        texte: 'À l’est de la commune, ces quartiers d’habitat collectif (comme les Hautes Bornes) sont en **rénovation**. Quand on démonte une cuisine, qu’on ouvre un coffrage ou qu’on vide un appartement pour les travaux, les blattes qui y vivaient ne disparaissent pas : elles cherchent un abri tout proche, par exemple chez le voisin de palier ou dans la colonne. Nous traitons le logement touché, notons les passages de tuyaux par lesquels elles circulent et vous remettons un constat à transmettre au **bailleur**.',
        photo: photoVille('orly', 'vue-aerienne-grand-ensemble.jpg', 'Vue aérienne des quartiers est d’Orly et du parc des sports du Grand-Godet', 'Les quartiers est d’Orly vus du ciel : dans ces immeubles, une seule cuisine infestée peut alimenter toute une **colonne** de logements.', 'Suaudeau', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue-aerienne-Orly-Grand-godet-Choisy-le-Roi-au-fond.jpg'),
      },
      {
        nom: 'Le Vieil Orly, autour de l’église Saint-Germain',
        texte: 'Le centre ancien, place du Maréchal-Leclerc et dans les rues voisines, réunit des maisons de village, des murs de pierre et des réseaux d’évacuation dont nous vérifions l’état. Ici, un gros cafard noir qui traverse la cuisine la nuit nous envoie d’abord en bas : **cave**, regard de cour, siphon de sol oublié dans une buanderie. Avant tout produit, le technicien suit le trajet de l’eau, du sous-sol jusqu’aux pièces humides.',
        photo: photoVille('orly', 'lavoir-louis-bonin.jpg', 'Ancien lavoir couvert de tuiles avec bassin de pierre, rue Louis-Bonin dans le Vieil Orly', 'Le lavoir de la **rue Louis-Bonin**, dans le Vieil Orly : dans le vieux bourg, caves et canalisations anciennes conviennent à la **blatte orientale**.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Rue_Louis_Bonin_-_Orly_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Grignon, les Sentiers et le Parc de la Cloche',
        texte: 'Au nord, le quartier de **Grignon**, dont le hameau s’étend aussi sur Thiais, et celui des **Sentiers** sont pavillonnaires, tout comme le **Parc de la Cloche** au sud, près de la gare Orly-Ville. Quand la maison a un sous-sol (garage, chaufferie, buanderie), les cafards y trouvent un abri derrière la chaudière ou le lave-linge, puis peuvent monter par l’escalier intérieur. Un appareil d’occasion ou un carton stocké des mois au sous-sol fait aussi partie des points de départ que nous contrôlons.',
        photo: photoVille('orly', 'chateau-grignon.jpg', 'Grille d’entrée, mur de pierre et façade du château de Grignon à Orly', 'Le **château de Grignon**, au nord de la ville : dans les pavillons du quartier, le sous-sol chauffé est la première pièce à inspecter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Grignon_-_Orly_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'La Cité Jardin, entre l’aéroport et le SENIA',
        texte: 'À l’extrême ouest, la **Cité Jardin** est un îlot de pavillons coincé entre l’aéroport au sud et la zone d’activités du **SENIA** à l’est ; au sud-ouest et à l’ouest, les **Chaudronniers** et le **Clos Pantin** sont à proximité directe de l’aéroport. Entrepôts, quais, cuisines d’entreprise et restauration rapide reçoivent chaque jour des palettes et des cartons, qui peuvent transporter des oothèques. Pour une entreprise, nous posons un plan de lutte avec registre et attestation ; pour un pavillon voisin, nous vérifions surtout les entrées sous les portes et les gaines.',
        photo: photoVille('orly', 'cite-jardin-rue-goujon.jpg', 'Pavillons à toits de tuiles et haies de la Cité Jardin, rue Pierre-Goujon à Orly', 'La **rue Pierre-Goujon**, dans la Cité Jardin : près des zones d’activités, nous inspectons d’abord les **cartons** et les marchandises.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pierre_Goujon_-_Orly_(FR94)_-_2022-04-14_-_1.jpg'),
      },
      {
        nom: 'La plaine alluviale et les bords de Seine',
        texte: 'À l’est, la commune descend jusqu’à la **Seine**, dans la plaine alluviale, et la ville prévoit la reconquête de ses bords de fleuve. Près de l’eau, les rez-de-chaussée et les sous-sols sont plus humides, et les réseaux d’égout passent en contrebas. C’est le milieu de la blatte orientale, l’espèce des caves et des égouts. Nous contrôlons les siphons, les regards et les joints autour des canalisations, puis traitons la cave et les pièces d’eau.',
        photo: photoVille('orly', 'chemin-de-halage.jpg', 'Sentier gravillonné bordé de hautes herbes et d’arbres sur le chemin de halage à Orly', 'Le **chemin de halage**, le long de la Seine : en bas de la ville, sous-sols humides et égouts favorisent le **gros cafard noir**.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Halage_-_Orly_(FR94)_-_2022-06-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à Orly ? 4 photos pour l’identifier avant le traitement',
    intro: 'Petit et clair dans la cuisine d’un appartement des Aviateurs, gros et noir dans la buanderie d’une maison de Grignon : à Orly, l’espèce change avec le logement, et la méthode aussi. Comparez avec ces quatre photos, ou envoyez la vôtre sur WhatsApp, nous vous répondons avec le nom de l’insecte.',
    items: [
      {
        nom: 'La blatte germanique, petite et brun clair',
        texte: 'Elle mesure **13 à 16 mm**, a la couleur d’un caramel clair et porte **deux traits sombres** sur le dos, juste derrière la tête. Elle ne vit qu’en intérieur, au chaud et près de l’eau : moteur du réfrigérateur, dessous d’évier, joints de la salle de bains. Dans les immeubles du grand ensemble comme dans les studios du centre, c’est elle que nous rencontrons le plus, et elle se traite d’abord au **gel appât**.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte : l’hôte habituel des cuisines d’appartement à Orly.' },
      },
      {
        nom: 'La blatte orientale, grosse et presque noire',
        texte: 'Nettement plus grande, entre **18 et 29 mm**, d’un brun tirant sur le noir et comme laquée, elle marche lentement et ses ailes ne lui permettent **pas de voler**. Elle recherche les sous-sols frais, les égouts, les tuyauteries, et surgit dans un logement par une bonde desséchée ou un trou mal rebouché. Dans le Vieil Orly, sous les pavillons et vers la Seine, c’est la première espèce à laquelle nous pensons.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : c’est elle qui sort des sous-sols et des caves orlysiennes.' },
      },
      {
        nom: 'L’oothèque, ou capsule d’œufs',
        texte: 'Un petit étui brun en forme de haricot. Chez la germanique, il fait **environ 6 mm** et renferme une trentaine d’œufs (de 18 à 50) ; la femelle le porte presque jusqu’à l’éclosion, qui survient après **une trentaine de jours**. La blatte orientale, elle, dépose le sien (12 à 18 œufs) près de sa nourriture. Une capsule trouvée au fond d’un tiroir prouve que la colonie se reproduit sur place ([les œufs de cafards en photos](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle de **blatte germanique** et son **oothèque** : une capsule, une trentaine de jeunes à venir.' },
      },
      {
        nom: 'Les jeunes blattes, ou nymphes',
        texte: 'Elles sortent de l’oothèque à **3 mm environ**, foncées et **sans ailes**, et grandissent par mues successives. Un enfant les prendrait pour des fourmis ou des petites araignées. Si vous voyez des individus de plusieurs tailles en même temps, plusieurs générations vivent déjà chez vous : le traitement doit viser les cachettes, pas seulement les insectes visibles ([reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : quelques millimètres, foncées, sans ailes.' },
      },
    ],
  },
  local: {
    titre: 'Orly au quotidien : rénovation, aéroport, tramway et cafards',
    paras: [
      'Les quartiers du grand ensemble vivent une **rénovation urbaine** de longue haleine. Pour les blattes, chaque chantier compte : relogements temporaires, appartements vidés puis réoccupés, cuisines remplacées, coffrages ouverts. Si vous voyez apparaître des cafards juste après des travaux dans votre cage d’escalier, notez la date et prévenez le gestionnaire par écrit : c’est une information utile pour organiser un traitement de l’immeuble, et pas seulement de votre logement.',
      'L’hiver ne règle rien. L’université Rutgers indique que les nymphes de blatte germanique cessent de devenir adultes **sous 15 °C** ; or dans un appartement chauffé, la cuisine reste bien au-dessus toute l’année, et l’arrière d’un réfrigérateur encore plus. Un cafard aperçu en décembre à Orly n’a donc rien d’anormal, et il ne partira pas tout seul au printemps.',
      'Orly vit aussi au rythme de l’aéroport et de ses zones d’activités : le **SENIA**, les **Chaudronniers**, le **Clos Pantin**. Les blattes ne viennent pas des avions, mais elles voyagent très bien dans les **cartons**, les palettes et les cagettes. Pour les cuisines d’entreprise, les commerces de bouche et les restaurants, le règlement européen sur l’hygiène des denrées alimentaires impose des procédures de lutte contre les nuisibles : contrôler les livraisons à la réception reste le geste le plus efficace.',
      'Enfin, la ville est très bien desservie : RER C aux **Saules** et à **Orly-Ville**, tramways **T7** et **T9**, métro **14** à Thiais-Orly. On y vient et on en repart facilement, et d’après Wikipédia seuls **32,5 %** des habitants sont propriétaires de leur logement. Les cafards ne prennent pas le tram tout seuls : ils arrivent dans un carton de déménagement, un micro-ondes d’occasion ou un meuble de cuisine récupéré. Inspectez ces objets à la lampe avant de les installer.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Orly (94310) : comment se passe notre visite',
    etapes: [
      { t: 'Vous nous montrez l’insecte', x: 'Il suffit d’un cliché : l’insecte, ses déjections (on dirait du poivre moulu) ou une capsule d’œufs. Nous savons alors si c’est une **germanique** ou une **orientale**, et vous communiquons le tarif avant de nous déplacer : **à partir de 120 € TTC** pour un T1 ou un T2, sur devis gratuit au-delà ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'Le repérage des cachettes', x: 'Lampe frontale et miroir télescopique : le technicien regarde sous l’évier, derrière la plaque de cuisson, dans les charnières des meubles hauts, sous le lave-vaisselle et autour des arrivées d’eau. En pavillon, il descend au **sous-sol** ; en immeuble, il repère les passages de la colonne et les coffrages.' },
      { t: 'Le traitement adapté à l’espèce', x: 'Contre la germanique, **gel appât** professionnel déposé en petits points le long de ses trajets. Si la colonie est importante, une **pulvérisation ciblée** d’insecticide professionnel par un technicien **Certibiocide** complète le gel. Contre l’orientale, traitement de la cave, des regards et des pièces d’eau. La **vapeur sèche** sert là où l’on veut éviter tout produit.' },
      { t: 'Le suivi et l’attestation', x: 'Des jeunes peuvent encore éclore des capsules après le passage : un contrôle est prévu selon ce que dit le devis, avec un complément de traitement si besoin. **Garantie d’un an** sur les pièces traitées, attestation remise pour votre propriétaire, votre bailleur ou un contrôle sanitaire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Orly (94310) : cinq situations types',
    cas: [
      { t: 'L’appartement voisin d’un chantier de rénovation', x: 'Dans une résidence en travaux du grand ensemble, les blattes chassées d’un logement vidé gagnent les appartements mitoyens. Le traitement de votre cuisine marche s’il est accompagné d’un colmatage des passages de tuyaux et d’un signalement au **bailleur**, pour que les logements voisins soient traités dans la foulée.' },
      { t: 'Le gros cafard noir dans le sous-sol d’un pavillon', x: 'À Grignon, aux Sentiers ou au Parc de la Cloche, la blatte orientale aime la buanderie, la chaufferie et le siphon de sol du garage. Nous traitons le sous-sol et les pièces d’eau, et vous montrons quels siphons remplir régulièrement et quels trous boucher ([cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'La cuisine d’entreprise près de l’aéroport', x: 'Self d’entreprise, sandwicherie ou stockage de denrées au SENIA ou aux Chaudronniers : fours allumés toute la journée, bacs de plonge, arrivages chaque matin. Nos passages se font hors service ; nous laissons un plan de lutte, tenons le registre et fournissons l’attestation réclamée lors des audits ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Les cafards découverts en emménageant', x: 'Vous venez de prendre un logement et les blattes sortent dès la première semaine : elles étaient probablement là avant vous. Photographiez-les avec la date, écrivez au propriétaire en recommandé et gardez une copie. Notre attestation détaille ce que nous avons trouvé, ce qui appuie votre demande de prise en charge.' },
      { t: 'La salle de bains d’un rez-de-chaussée', x: 'En bas de la ville, vers la Seine, des cafards qui apparaissent près de la douche ou de la bonde orientent vers une évacuation mal étanche. Nous traitons les recoins de la salle de bains et vérifions les joints autour des tuyaux ([cafards dans la salle de bains](/blog/cafards-salle-de-bain-canalisations)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Orly : qui règle la facture, le locataire, le propriétaire ou le bailleur ?',
    paras: [
      'Sur la commune, d’après Wikipédia, à peine un habitant sur trois (**32,5 %**) possède son logement. Pour ceux qui louent, l’article 6 de la loi du 6 juillet 1989 est clair : le bailleur doit livrer un logement qu’aucune **espèce nuisible ni aucun parasite** n’infeste. Si les blattes étaient là à l’état des lieux, ou se manifestent dans les toutes premières semaines, c’est à lui d’agir, preuves à l’appui (photos avec date, lettre recommandée).',
      'Une fois le bail en cours, tout dépend de l’origine. Une infestation limitée à votre appartement et liée à l’usage du logement est en général à votre charge. Une infestation qui touche plusieurs foyers, les caves, les locaux à déchets ou les gaines relève du **bailleur** ou du **syndic**, qui doit organiser une désinsectisation collective. D’après service-public.fr, la désinsectisation des parties communes fait partie des **charges récupérables** : elle se répercute ensuite sur les charges des locataires.',
      'Dans le grand ensemble, le plus utile est de se regrouper : plusieurs locataires d’une même cage qui écrivent ensemble au gestionnaire donnent plus de poids à la demande d’un traitement par colonne. Notre attestation indique les pièces traitées, l’espèce et les points d’entrée repérés, ce qui donne un appui concret à votre courrier ([qui paie les nuisibles en location ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les cafards à Orly ?', a: 'Pour un studio, un T1 ou un T2, le traitement démarre à **120 € TTC**. Un pavillon avec sous-sol, un appartement familial ou un local d’entreprise font l’objet d’un devis gratuit, établi d’après une photo ou un appel, que vous validez avant notre passage ([grille des prix](/tarifs/cafards)).' },
    { q: 'Ma résidence des Aviateurs ou de la Pierre au Prêtre est en travaux : est-ce pour cela que les cafards arrivent ?', a: 'C’est possible. Quand des logements sont vidés ou des cuisines démontées, les blattes qui y vivaient cherchent un autre abri à proximité. Signalez-le au bailleur par écrit, avec la date des premiers cafards, et faites traiter votre logement en colmatant les passages de tuyaux pour qu’elles ne reviennent pas par le même chemin.' },
    { q: 'J’habite aux Hautes Bornes ou à Calmette : pourquoi les cafards reviennent-ils malgré mes produits ?', a: 'Parce que la colonie ne vit pas forcément chez vous. Dans un immeuble, les blattes circulent le long des descentes d’eau et des gaines entre les cuisines superposées. Les sprays tuent celles que vous voyez, pas celles des cloisons. Un traitement au gel, un colmatage et une action du bailleur sur la colonne règlent le problème durablement.' },
    { q: 'Un gros cafard noir sort du sous-sol de mon pavillon à Grignon : que faire ?', a: 'Selon toute vraisemblance, une **blatte orientale** : grande, sombre, amatrice de sous-sols et de tuyauteries. Versez de l’eau dans les bondes du garage et de la buanderie, rebouchez les jours laissés autour des tuyaux et prenez-la en photo pour nous. Ici, on traite le niveau bas de la maison plutôt que la cuisine.' },
    { q: 'Dans une maison ancienne du Vieil Orly, par où passent les cafards ?', a: 'Surtout par le bas : cave, regard de cour, siphon d’un évier peu utilisé, fissure autour d’une évacuation. Les murs anciens laissent aussi des interstices le long des plinthes. Nous suivons le trajet de l’eau depuis le sous-sol, puis traitons les zones de passage et vous indiquons les ouvertures à fermer.' },
    { q: 'Habiter près de l’aéroport attire-t-il les cafards ?', a: 'Non. Ni le bruit ni les pistes n’y sont pour quelque chose : une blatte cherche de la chaleur, de l’eau et de la nourriture. Ce qui joue à Orly, c’est la proximité des zones logistiques et des commerces, où les insectes voyagent dans les cartons et les palettes. Méfiez-vous des emballages stockés longtemps.' },
    { q: 'Traitez-vous les entreprises du SENIA, des Chaudronniers ou du Clos Pantin ?', a: 'Oui. Cuisines d’entreprise, restauration, entrepôts et bureaux : nous passons en dehors de l’activité, établissons un plan de lutte et un registre, et remettons une attestation pour vos audits et les contrôles d’hygiène. Le rythme des visites dépend de l’activité et du niveau d’infestation.' },
    { q: 'Je vis en rez-de-chaussée près de la Seine : les cafards viennent-ils du fleuve ?', a: 'Pas du fleuve lui-même, mais de l’humidité et des réseaux qui passent en bas de la ville. La blatte orientale vit dans les égouts et remonte par les évacuations mal étanches ou les siphons secs. Faites couler l’eau chaque semaine dans les points peu utilisés et faites contrôler les joints autour des tuyaux.' },
    { q: 'Vous déplacez-vous en urgence à Orly un dimanche ou en soirée ?', a: 'Oui, nous travaillons tous les jours, soirs et week-ends compris, et le tarif reste le même. Pour une **urgence**, envoyez une photo sur WhatsApp : nous confirmons l’espèce et vous proposons le premier créneau libre. Pour un commerce, nous pouvons venir avant l’ouverture ou après la fermeture.' },
    { q: 'Je viens d’emménager près de la gare des Saules et j’ai déballé mes cartons : comment éviter d’importer des cafards ?', a: 'Videz les cartons dès l’arrivée, dans une pièce claire, puis sortez-les sans attendre. Retournez l’électroménager d’occasion et regardez la grille du moteur à la lampe. Si vous voyez des capsules brunes ou de petites crottes noires, ne rangez rien et envoyez-nous une photo.' },
    { q: 'Comment savoir si j’ai une blatte germanique ou une blatte orientale ?', a: 'La germanique est petite (13 à 16 mm), brun clair, avec deux traits sombres derrière la tête ; elle court vite dans la cuisine. L’orientale est grosse (18 à 29 mm), presque noire et lente ; elle sort des caves et des évacuations. Notre article sur le [petit cafard marron clair](/blog/petit-cafard-marron-clair) détaille les différences.' },
    { q: 'Dois-je sortir de chez moi pendant l’intervention ?', a: 'Pas avec le gel appât, déposé en petits points hors de portée. Si une pulvérisation est nécessaire, le technicien vous demande de quitter le logement quelques heures et d’aérer au retour, surtout en présence d’un nourrisson, d’une personne enceinte ou d’animaux. Il vous donne la durée précise selon le produit utilisé.' },
    { q: 'Au bout de combien de temps les cafards disparaissent-ils ?', a: 'Le gel agit progressivement : l’université de Californie compte **7 jours ou plus** avant une baisse nette. Les premiers jours, vous verrez peut-être davantage de blattes, qui sortent pour manger l’appât. Le résultat se juge sur deux à trois semaines, et le contrôle prévu au devis permet de traiter les éclosions tardives.' },
    { q: 'Puis-je utiliser un aérosol en attendant votre passage ?', a: 'Mieux vaut s’en abstenir. Les aérosols et les fumigènes repoussent les blattes au fond des cloisons ou chez les voisins, et un gel posé sur une surface traitée risque d’être boudé. Si vous en avez déjà utilisé, dites-le-nous pour que nous adaptions le traitement ([gel anti-cafard qui ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'J’ai ramassé une petite capsule brune dans le placard : qu’est-ce que c’est ?', a: 'Sans doute une oothèque, l’étui qui contient les œufs : environ 6 mm chez la germanique, avec une trentaine d’œufs à l’intérieur. Mettez-la dans un sac bien fermé avant de la jeter, et prenez-la en photo pour nous. Sa présence confirme qu’il faut traiter les cachettes, pas seulement les adultes.' },
    { q: 'Les cafards posent-ils un problème de santé ?', a: 'Ils passent des poubelles aux plans de travail et souillent les aliments. Leurs déjections et leurs mues contiennent aussi des **allergènes** capables d’aggraver l’asthme, en particulier chez l’enfant. C’est une bonne raison d’agir dès les premiers signes, surtout dans un logement familial.' },
    { q: 'Que couvre votre garantie à Orly ?', a: 'Elle dure **un an** sur les pièces traitées. Si des blattes réapparaissent, nous revenons constater, chercher la cause et retraiter. Elle suppose que les consignes ont été suivies (nourriture fermée, pas d’aérosol sur le gel) et que vous nous prévenez rapidement.' },
    { q: 'Que dois-je faire avant l’arrivée du technicien ?', a: 'Videz le dessous de l’évier et les placards bas de la cuisine, rangez la vaisselle, dégagez si possible l’arrière du réfrigérateur et de la cuisinière. Passez l’aspirateur sans lessiver les plinthes et ne mettez aucun produit les jours précédents. Les aliments vont dans des boîtes hermétiques.' },
    { q: 'Intervenez-vous dans les communes voisines d’Orly ?', a: 'Oui, notamment dans les communes limitrophes : [Choisy-le-Roi](/cafards/choisy-le-roi), [Thiais](/cafards/thiais), [Villeneuve-le-Roi](/cafards/villeneuve-le-roi) et [Villeneuve-Saint-Georges](/cafards/villeneuve-saint-georges), de l’autre côté de la Seine, ainsi que dans le reste du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment obtenir un devis pour des cafards à Orly ?', a: 'Par téléphone au **07 68 07 72 19**, ou en envoyant sur WhatsApp la photo d’un insecte, de ses traces ou d’une capsule. Nous identifions l’espèce, estimons l’étendue du problème et vous envoyons un prix écrit, gratuit et sans engagement, avant tout déplacement.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    WIKI_ORLY,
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
      titre: 'Traitement des cafards à Orly (94310) : ce qu’il faut retenir en 7 points',
      points: [
        '**Prix annoncé d’avance** : à partir de 120 € TTC pour un T1 ou un T2, devis gratuit pour un pavillon, un grand logement ou une entreprise ([nos tarifs](/tarifs/cafards)).',
        '**Deux espèces à Orly** : la germanique dans les appartements du grand ensemble, l’orientale dans les sous-sols du Vieil Orly, des pavillons et du bas de la ville.',
        '**Recherche du nid** avant tout produit : électroménager, évier, coffrages, colonne d’eau, buanderie, siphons.',
        '**Gel appât** en premier, **pulvérisation ciblée** sur une forte infestation, **vapeur sèche** quand on veut éviter tout insecticide.',
        '**Résidence en rénovation** : faites traiter votre logement et prévenez le bailleur, car les voisins peuvent être concernés.',
        '**Garantie d’un an** et attestation pour le propriétaire, le bailleur ou l’inspection sanitaire.',
        '**Tous les jours**, soirs et week-ends inclus, au même tarif, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Seuil de 15 °C, contenu d’une oothèque, semaine d’attente avant l’effet du gel : rien n’est inventé, tout provient d’universités, de Wikipédia ou de textes officiels. Le développement de l’insecte est expliqué dans notre article sur le [cycle de vie du cafard](/blog/cycle-de-vie-cafard), et l’ensemble de nos méthodes sur la page [cafards et blattes](/services/cafards-blattes).',
    interventionNote: 'Plus bas, des photos de cuisines prises après nos traitements. Si vous hésitez sur l’insecte que vous avez vu, comparez avec notre guide des [insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) ou lisez [cafard dans la chambre : que faire](/blog/cafard-dans-la-chambre).',
    methodes: {
      titre: 'Quel traitement des cafards choisir à Orly : gel, pulvérisation ou vapeur ?',
      intro: 'Une cuisine d’appartement aux Tilleuls, la buanderie d’une maison des Sentiers et l’office d’une entreprise du SENIA n’appellent pas la même réponse. Le technicien vous explique sur place pourquoi il retient telle méthode plutôt qu’une autre.',
      items: [
        { t: 'Le gel appât', x: 'De minuscules gouttes de gel insecticide sont déposées là où passent les blattes. Elles le mangent, retournent dans leurs abris et y meurent, en contaminant leurs congénères. L’université de Californie juge les appâts plus efficaces que les pulvérisations contre la blatte germanique.' },
        { t: 'La pulvérisation localisée', x: 'Réservée aux infestations installées, elle est faite par un technicien **Certibiocide** avec un insecticide professionnel rémanent, dans les fentes, sous les meubles et le long des gaines, jamais sur les surfaces alimentaires. Le gel prend ensuite le relais.' },
        { t: 'La vapeur sèche', x: 'Projetée à haute température avec très peu d’eau, elle détruit insectes et oothèques dans les joints de faïence, sous les plinthes ou au pied du lave-linge, sans le moindre produit. Idéale près des denrées et chez ceux qui préfèrent limiter les insecticides.' },
        { t: 'Le colmatage des passages', x: 'Trous autour des tuyaux sous l’évier, coffrages descellés, gaines ouvertes : tant qu’ils restent ouverts, les blattes du logement voisin reviennent. Nous les repérons et vous disons comment les fermer, ou le faisons pendant la visite.' },
        { t: 'Les produits à éviter', x: 'Aérosols et fumigènes du commerce dispersent la colonie au lieu de l’éliminer, et rendent le gel moins attirant. Résultat : le problème se déplace et le traitement professionnel prend plus de temps ([fumigène anti-cafard : nos réserves](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation pour vos cafards à Orly',
      items: [
        { t: 'Un tarif connu avant la visite', x: 'À partir de 120 € TTC pour un T1 ou un T2, devis gratuit au-delà, établi sur photo. Le prix ne change pas une fois sur place.' },
        { t: 'Une identification sérieuse', x: 'Germanique ou orientale : nous nommons l’espèce avant de traiter, car l’une vit derrière le frigo et l’autre dans le sous-sol.' },
        { t: 'Un vrai travail de recherche', x: 'Nous démontons les caches, regardons sous les appareils et suivons les canalisations pour atteindre les colonies que les produits du commerce ne touchent pas.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du **Certibiocide**, ils utilisent des produits autorisés en France, placés hors de portée des enfants et des animaux.' },
        { t: 'Des documents utiles', x: 'Attestation détaillée pour le propriétaire, le bailleur ou un contrôle d’hygiène : pièces traitées, espèce, points d’entrée.' },
        { t: 'Une équipe proche', x: 'Basés à Saint-Maurice, nous connaissons Orly, du Vieil Orly aux bords de Seine, et revenons facilement pour le contrôle.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Orly : ce qu’il faut faire et ce qu’il faut éviter',
      faire: [
        'Mettre **céréales, farine, sucre et croquettes** dans des boîtes qui ferment bien.',
        'Laver la vaisselle et **essuyer l’évier** avant d’aller dormir.',
        'Descendre la **poubelle** tous les soirs, dans un sac fermé.',
        'Remplir d’eau les **siphons** peu utilisés (buanderie, garage, douche d’appoint).',
        '**Photographier** un cafard, des crottes ou une capsule pour le devis.',
      ],
      eviter: [
        'Les **aérosols** et les **fumigènes**, qui éparpillent la colonie.',
        'Lessiver les plinthes et l’intérieur des placards **la veille** du traitement.',
        'Garder des **cartons** vides au sous-sol ou sous le lit.',
        'Changer de pièce un **appareil** où vivent des blattes.',
        'Compter sur **l’hiver** pour s’en débarrasser : le chauffage les garde actives.',
      ],
      note: 'Pour comprendre pourquoi un appartement se fait coloniser : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'Le prix d’un traitement des cafards à Orly varie selon la taille du logement, les pièces infestées, l’espèce en cause et l’importance de la colonie. Nous le fixons à partir de votre photo ou d’un échange téléphonique, et vous le connaissez avant de nous voir arriver.',
    garantie: {
      titre: 'Les cafards réapparaissent à Orly ? Comment fonctionne notre garantie',
      paras: [
        'Un retour de blattes a toujours une cause, et nous la cherchons avant de retraiter. À Orly, ce peut être un appartement voisin resté infesté, une cage d’escalier en travaux, des capsules qui ont éclos après le passage, un siphon de sous-sol à sec ou un aérosol pulvérisé sur le gel.',
        'Pendant **douze mois**, une réapparition dans les pièces traitées nous fait revenir, constater et traiter de nouveau. Lorsque l’origine se trouve chez un voisin ou dans les parties communes, notre constat écrit vous sert à demander au **bailleur** ou au **syndic** une intervention sur l’ensemble de l’immeuble.',
      ],
    },
    pros: {
      titre: 'Entreprises, commerces et bailleurs d’Orly : un plan contre les cafards',
      intro: 'Près de l’aéroport, la restauration, la logistique et les commerces de bouche sont exposés aux blattes qui voyagent avec les marchandises. Le règlement européen sur l’hygiène alimentaire impose d’avoir des procédures de lutte contre les nuisibles.',
      items: [
        { t: 'Restauration et cuisines d’entreprise', x: 'Plonge, fours, chambres froides, réserves : traitement hors service, plan de localisation, registre et attestation.' },
        { t: 'Entrepôts et zones d’activités', x: 'SENIA, Chaudronniers, Clos Pantin : contrôle des zones de réception, des palettes et des locaux sociaux, avec passages réguliers.' },
        { t: 'Commerces du centre', x: 'Boulangeries, épiceries, snacks : gel dans les zones chaudes, inspection des livraisons et suivi selon l’activité.' },
        { t: 'Bailleurs et syndics', x: 'Traitement par cage d’escalier ou par immeuble, locaux à déchets et caves compris, coordonné avec les chantiers de rénovation.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder Orly sans cafards',
      items: [
        { t: 'Couper l’accès à l’eau', x: 'Réparez les fuites, essuyez l’évier et la douche le soir, remplissez les siphons de sol : une blatte privée d’eau ne tient que peu de temps.' },
        { t: 'Fermer la nourriture', x: 'Boîtes hermétiques, gamelles rangées la nuit, miettes ramassées sous le grille-pain et autour des plaques.' },
        { t: 'Boucher les passages', x: 'Mastic autour des tuyaux, plaques sur les coffrages ouverts : c’est le chemin des blattes de l’appartement voisin ou du sous-sol.' },
        { t: 'Se méfier des cartons et du matériel d’occasion', x: 'Videz les cartons dès réception et inspectez un appareil récupéré avant de le brancher.' },
        { t: 'Surveiller', x: 'Une plaque engluée sous l’évier et une derrière le réfrigérateur montrent tout de suite si quelques blattes reviennent.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Orly (94310) : notre société de désinsectisation arrive vite',
      paras: [
        'Blattes en plein jour dans la cuisine, restaurant qui attend un contrôle sanitaire, chambre d’enfant envahie : ces situations d’**urgence** passent en priorité dans notre planning, tous les jours de la semaine.',
        'Le plus simple : une photo de l’insecte par WhatsApp, ou un coup de fil au **07 68 07 72 19**. Nous revenons vers vous avec un montant et une heure de passage. Notre **exterminateur de cafards** prend la route depuis Saint-Maurice, gel, pulvérisateur et vapeur dans le véhicule, de quoi traiter sans attendre une seconde visite.',
      ],
    },
    mairieNote: 'À Orly, quand les caves, le local poubelles ou les gaines d’une résidence grouillent de blattes, c’est au **bailleur** ou au **syndic** qu’il faut écrire en premier. Sans réponse, et si l’état sanitaire de l’immeuble se dégrade, la mairie peut être sollicitée : elle veille à l’application des règles d’hygiène sur la commune.',
  },
}
export default fiche
