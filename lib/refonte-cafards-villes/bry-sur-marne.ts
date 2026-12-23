import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

// Bry-sur-Marne (94360) : faits tirés de infos_caf.py (geo.api.gouv.fr) et de l’article Wikipédia repris dans
// maquettes/outils/derat-blocs/dossiers/bry-sur-marne.txt. Rédigé le 18/12/2026.
const GEO = geo('94015', 'Bry-sur-Marne')
const WIKI = wiki('Bry-sur-Marne', 'village du port, lotissements de 1859 à 1899, logement en 2020, RER A, INA, studios')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Vieux village de la Grande Rue et de la rue du Four, maisons des quais face aux îles, pavillons des coteaux issus des lotissements du XIXe siècle, bureaux et écoles des hauts de Bry : à Bry-sur-Marne, la blatte ne choisit pas le même refuge partout. Nous l’identifions, localisons son abri et adaptons le traitement.',
  societe: {
    titre: 'Société de désinsectisation à Bry-sur-Marne (94360) : du port médiéval aux hauts de Bry',
    paras: [
      'Bry-sur-Marne compte **18 503 habitants** sur **3,34 km²** (Insee), soit environ **5 500 habitants au km²**. La Marne la borde **au nord et à l’ouest**, et deux îles lui appartiennent, l’**île d’Amour** et l’**île du Moulin**. Son nom viendrait d’un mot celtique désignant un pont ou un passage sur l’eau : le village s’est formé au Moyen Âge autour d’un **port** et d’un **bac**, là où se trouve le pont actuel, avec une église élevée en 1130 et des maisons alignées le long de la Grande Rue et de la rue du Four.',
      'En **1859**, le domaine seigneurial, qui couvrait alors les deux tiers de la commune, est loti ; suivent la Pépinière (1892), le parc du château (1896) et la Garenne (1899), d’abord occupés par des résidences secondaires de Parisiens attirés par les coteaux. D’après Wikipédia, en 2020, **35,3 %** des logements étaient des **maisons** et **61,6 %** des **appartements**. Deux mondes pour la blatte : le sous-sol et les évacuations d’une maison ancienne d’un côté, les cuisines superposées d’un immeuble de l’autre.',
      'Notre **société de désinsectisation** part de **Saint-Maurice** et traverse la Marne jusqu’à Bry tous les jours, y compris en soirée, le samedi et le dimanche, sans changer de tarif. À Bry, nous traitons également : [les rongeurs](/deratisation/bry-sur-marne), [les punaises de lit](/punaises-de-lit/bry-sur-marne), [les souris](/souris/bry-sur-marne) et [les fourmis](/fourmis/bry-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '35,3 %', texte: 'des logements bryards sont des maisons individuelles (2020, d’après Wikipédia). Pour plus d’un tiers des foyers, la chasse aux blattes commence donc au sous-sol, près des évacuations, plutôt que dans la cuisine.', source: WIKI },
    { valeur: '64,4 %', texte: 'des habitants de Bry sont propriétaires de leur logement, contre 44,8 % dans le Val-de-Marne (d’après Wikipédia). Dans ces foyers, c’est l’occupant qui commande et règle le traitement.', source: WIKI },
    { valeur: '13 à 16 mm', texte: 'la longueur d’une blatte germanique adulte, couleur miel avec deux traits sombres derrière la tête. C’est l’espèce des cuisines d’appartement, celle que nous cherchons en premier dans les immeubles de la commune.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'au minimum avant qu’un appât en gel fasse nettement reculer les cafards, selon l’université de Californie. Le résultat s’apprécie sur deux ou trois semaines : la patience fait partie du traitement.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Bry-sur-Marne : nos inspections, quartier par quartier',
    intro: 'Le **vieux village** du port, les **quais** qui regardent les îles, les **coteaux** lotis entre 1859 et 1899, le **centre civique** autour de la mairie et les **lieux de travail et d’études** : la commune réunit des bâtis de toutes les époques, du Moyen Âge à nos jours. Voici ce que notre technicien contrôle en priorité dans chacun.',
    zones: [
      {
        nom: 'Le vieux village : Grande Rue et rue du Four',
        texte: 'C’est le noyau médiéval de Bry, formé autour du port et du bac : la **Grande Rue**, la **rue du Four** et le bas de l’avenue du Général-Leclerc gardent la trace des demeures bourgeoises et des maisons paysannes d’autrefois. Dans un bâti de cet âge, nous regardons si les évacuations ont été reprises au fil des rénovations : un raccord mal jointé ou une traversée de mur restée ouverte suffisent à laisser monter la blatte orientale depuis le réseau.',
        photo: photoVille('bry-sur-marne', 'grande-rue.jpg', 'La Grande Rue de Bry-sur-Marne', 'La **Grande Rue**, cœur du village ancien : dans ces maisons d’un autre âge, on vérifie évacuations et raccords.', 'Aridd', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bry-sur-Marne_grande_rue.jpg'),
      },
      {
        nom: 'Les quais de Marne et les îles',
        texte: 'Le long des quais **Adrien-Mentienne** et **Louis-Ferber**, les maisons font face à la rivière et aux îles d’Amour et du Moulin. La Marne n’envoie pas de cafards chez vous : la blatte des cuisines vit uniquement dans les bâtiments chauffés. En revanche, un rez-de-chaussée ou un sous-sol proche de l’eau peut rester plus humide, ce qui convient à l’espèce orientale. Nous y contrôlons les siphons, les regards et le pied des canalisations.',
        photo: photoVille('bry-sur-marne', 'quai-adrien-mentienne-marne.jpg', 'Le quai Adrien-Mentienne au bord de la Marne à Bry-sur-Marne', 'Le **quai Adrien-Mentienne** : face à la Marne, les sous-sols humides sont le premier endroit à inspecter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_Adrien_Mentienne_-_Bry-sur-Marne_(FR94)_-_2021-10-04_-_1.jpg'),
      },
      {
        nom: 'Les coteaux et les lotissements du XIXe siècle',
        texte: 'Sur les pentes, les rues tracées lors du découpage de l’ancien domaine, puis de la Pépinière, du parc du château et de la Garenne, sont bordées de **pavillons** à toits de tuiles et de haies. Quand ces maisons, nées comme villégiatures, possèdent un niveau inférieur (cave, chaufferie, buanderie), c’est là que tout se joue. Lorsqu’une blatte sombre et lente y apparaît la nuit, elle vient en général d’une évacuation, pas du jardin.',
        photo: photoVille('bry-sur-marne', 'rue-des-coudrais.jpg', 'Rue en pente bordée de pavillons à toits de tuiles et de haies, rue des Coudrais à Bry-sur-Marne', 'La **rue des Coudrais**, sur les coteaux : dans ces pavillons, la blatte orientale arrive par le niveau bas.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Coudrais_-_Bry-sur-Marne_(FR94)_-_2022-02-13_-_1.jpg'),
      },
      {
        nom: 'La mairie, l’hôtel de Malestroit et le centre civique',
        texte: 'Face à la mairie, construite en 1866, l’**hôtel de Malestroit**, dont la façade est classée, abrite un centre culturel avec conservatoire, expositions et spectacles. Pour un restaurant ou un commerce de bouche du centre, nous passons hors des heures d’ouverture, posons le gel au plus près des sources de chaleur et laissons un document conforme aux exigences d’hygiène.',
        photo: photoVille('bry-sur-marne', 'hotel-de-malestroit.jpg', 'Façade claire à toit mansardé et lucarnes de l’hôtel de Malestroit à Bry-sur-Marne', 'L’**hôtel de Malestroit**, en face de la mairie : dans le centre, restaurants et commerces se traitent rideau baissé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Malestroit_Bry_Marne_1.jpg'),
      },
      {
        nom: 'Écoles, studios et lieux de travail des hauts de Bry',
        texte: 'Bry accueille le collège et l’école élémentaire **Henri-Cahn**, le groupe scolaire Paul-Barillet dans les hauts de Bry, le siège de l’**INA**, lui aussi dans les hauts de Bry, et les **studios de Bry** (huit plateaux sur 13 hectares). Cantines, offices, salles de pause et cafétérias réunissent chaleur, eau et nourriture, comme une cuisine familiale. Un insecte signalé par un agent ou un salarié appelle une intervention discrète, en dehors des heures de présence, avec un rapport écrit.',
        photo: photoVille('bry-sur-marne', 'ecole-henri-cahn.jpg', 'Façade en briques avec porte cintrée et fenêtres en arc de l’école Henri-Cahn à Bry-sur-Marne', 'L’**école Henri-Cahn** : dans les établissements et lieux de travail, offices et salles de pause se traitent hors des heures de présence.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cole_Cahn_Bry_Marne_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À quel cafard avez-vous affaire à Bry-sur-Marne ? 4 photos de référence',
    intro: 'Dans un appartement près du RER, la petite blatte des cuisines est la première suspecte. Dans la cave d’une maison de la Grande Rue ou des coteaux, nous pensons plutôt à la grande blatte foncée. Ces quatre images aident à faire la différence ; votre propre photo, envoyée sur WhatsApp, nous permet de confirmer.',
    items: [
      {
        nom: 'La blatte germanique, discrète et couleur miel',
        texte: 'Elle ne dépasse pas **13 à 16 mm** une fois adulte. Teinte miel, silhouette aplatie et, signe qui ne trompe pas, **deux lignes noires** longitudinales sur le pronotum, la plaque située derrière la tête. Elle ne s’aventure jamais dehors et s’installe dans les fentes tièdes d’une cuisine : arrière de la hotte, moteur du réfrigérateur, cadre du lave-vaisselle ([le cafard brun clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'Une **blatte germanique** : les deux lignes noires du thorax suffisent à la reconnaître.' },
      },
      {
        nom: 'La blatte orientale, l’habitante des caves',
        texte: 'Bien plus grande, **18 à 29 mm**, elle va du brun-noir au noir franc, avec un éclat huileux. Elle marche lentement et ne vole pas. Son milieu : les **égouts**, les **caves**, les **canalisations**, tout ce qui est frais et humide. Dans les maisons anciennes du village et des quais, c’est elle que l’on découvre en allumant la lumière du sous-sol ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes noirs et jeunes plus clairs, telles qu’on les trouve dans les caves.' },
      },
      {
        nom: 'L’oothèque, réserve d’œufs blindée',
        texte: 'Une coque brune et dure, nervurée, qui ressemble à un minuscule porte-monnaie. Celle de la germanique, longue d’environ **6 mm**, contient **une trentaine d’œufs** (18 à 50) ; la mère la promène accrochée à son abdomen jusqu’à quelques heures de l’éclosion, après **une trentaine de jours** d’incubation. L’orientale dépose la sienne, de **12 à 18 œufs**, près de ce qu’elle mange. Les produits n’atteignent pas l’intérieur de la coque, d’où l’importance du contrôle ([les œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** portée par sa mère : à l’intérieur, les œufs échappent aux insecticides.' },
      },
      {
        nom: 'Les jeunes, minuscules et pressés',
        texte: 'À l’éclosion, ils mesurent **environ 3 mm**, sont **noirâtres** et **dépourvus d’ailes**. Ils filent dès que la lumière s’allume et passent aisément pour des fourmis. Si vous en voyez de plusieurs tailles, la colonie compte déjà plusieurs générations et se renouvelle chez vous : le traitement s’impose ([bébé cafard : le repérer](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes germaniques** : noirâtres, sans ailes, longues de quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'Bry-sur-Marne au quotidien : maisons anciennes, logements fermés, RER et livraisons',
    paras: [
      'Les lotissements successifs, de 1859 à 1899, ont laissé à Bry des maisons conçues à l’origine comme villégiatures. Ce patrimoine fait le charme de la ville, mais une maison de cet âge peut avoir ses fragilités : sous-sol à demi enterré, évacuations raccordées à différentes époques, traversées de murs pas toujours rebouchées. La blatte orientale profite de chacune de ces failles. Avant de traiter, nous suivons le trajet de l’eau usée, de la cuisine au regard, pour trouver le point d’entrée.',
      'D’après Wikipédia, **5,9 %** des logements de Bry étaient vacants en 2020, et **2,8 %** étaient des résidences secondaires, une proportion supérieure à celle du département. Un logement fermé plusieurs semaines a un point faible bien connu : l’eau des siphons s’évapore, et la garde d’eau qui bloque les remontées des égouts disparaît. Au retour, faites couler de l’eau dans chaque évacuation avant même de défaire vos valises ; c’est la meilleure barrière contre l’espèce orientale.',
      'Dans les immeubles, le problème est différent. La blatte germanique, celle des cuisines, a besoin d’une température élevée et reste active toute l’année dans un logement chauffé. Une colonie installée derrière l’évier d’un appartement peut gagner les logements voisins par les passages de canalisations et les coffrages. Nous traitons votre cuisine et votre salle de bains, et nous vous disons franchement quand une action à l’échelle de l’immeuble est nécessaire ([cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions)).',
      'Entre la gare du **RER A**, sur la branche de Marne-la-Vallée - Chessy, et la station **Villiers - Champigny - Bry** de la ligne 15, prévue au sud de la commune, Bry est bien reliée, et chaque emménagement apporte son lot de cartons. Les cafards ne voyagent pas sur les gens, mais dans les **cartons de déménagement**, les colis et l’électroménager d’occasion. Ouvrez les cartons dès l’arrivée, inspectez à la lampe l’arrière des appareils récupérés, et ne laissez pas s’accumuler les emballages à la cave ou au garage.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Bry-sur-Marne (94360) : le déroulé de notre intervention',
    etapes: [
      { t: 'L’estimation sur photo', x: 'Envoyez-nous par WhatsApp l’image d’un insecte, de petites crottes noires ou d’une capsule d’œufs. Nous reconnaissons l’espèce et annonçons le prix avant de bouger : **dès 120 € TTC** pour un T1 ou un T2, devis gratuit pour une maison des coteaux ou un commerce de la Grande Rue ([nos tarifs](/tarifs/cafards)).' },
      { t: 'L’enquête sur place', x: 'Le technicien éclaire et examine l’arrière des appareils, les caissons de cuisine, les plinthes et les trous de tuyaux. Dans une maison, il suit les évacuations jusqu’au sous-sol, ouvre les regards, vérifie les siphons de sol et le pied de la chaudière. En immeuble, il observe les coffrages et la gaine technique.' },
      { t: 'La mise en œuvre', x: 'D’abord le **gel appât** professionnel, déposé goutte à goutte sur les passages repérés. Quand la population est forte, un technicien **Certibiocide** complète avec un **insecticide professionnel** rémanent dans les fissures et les vides, à l’écart des surfaces alimentaires. Pour les recoins où l’on refuse tout produit, la **vapeur sèche**.' },
      { t: 'Le contrôle et l’attestation', x: 'Les jeunes qui sortent des capsules après le premier passage expliquent bien des échecs : nous revenons contrôler, selon ce que prévoit le devis. Une **attestation** vous est remise et les pièces traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Bry-sur-Marne (94360) : cinq situations types',
    cas: [
      { t: 'La cave d’une maison du vieux village', x: 'De grandes blattes noires près de la chaudière ou du compteur d’eau, surtout la nuit. C’est l’**espèce orientale**, remontée par une évacuation. Nous traitons la cave et les pièces d’eau, repérons le raccord ou le regard défaillant et vous indiquons comment le fermer ([le cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'Le retour après plusieurs semaines d’absence', x: 'Résidence secondaire ou logement resté fermé : au retour, des cafards au rez-de-chaussée. Les siphons se sont vidés, ouvrant la voie aux remontées. Nous traitons, remettons les gardes d’eau en état et vous expliquons comment éviter que cela recommence au prochain départ.' },
      { t: 'L’appartement relié à ses voisins', x: 'De petites blattes brunes sous l’évier qui reviennent malgré les produits du commerce. La colonie circule par les passages de tuyaux de l’immeuble. Nous traitons, colmatons ce qui est accessible et rédigeons un constat pour le syndic ou le bailleur afin d’obtenir un traitement de la colonne.' },
      { t: 'Le restaurant ou le commerce de bouche du centre', x: 'Un insecte aperçu derrière un plan froid ou dans la réserve. Intervention hors service, plan de lutte écrit, registre des passages et attestation : les exigences du règlement européen sur l’hygiène alimentaire ([plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'La salle de pause d’une entreprise', x: 'Bouilloire, micro-ondes, réfrigérateur partagé : la salle de pause d’un bureau des hauts de Bry ressemble à une petite cuisine. Nous passons en dehors des horaires, traitons au gel et remettons une attestation pour le responsable des locaux.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Bry-sur-Marne : à qui revient la facture du traitement ?',
    paras: [
      'À Bry, **64,4 %** des habitants possèdent leur logement (Wikipédia) : dans ces foyers, l’occupant paie lui-même et garde l’attestation, utile en cas de vente ou de mise en location. Côté location, le texte de référence reste l’article 6 de la loi du 6 juillet 1989 : le logement remis au locataire doit être **exempt de toute infestation d’espèces nuisibles et parasites**. Blattes repérées à la remise des clés, ou surgies très peu de temps après : c’est en principe au bailleur de régler l’intervention.',
      'Une fois le bail en cours, on regarde l’origine. Si l’infestation reste cantonnée à un logement et découle de son usage, l’occupant règle la note. Si elle part des **parties communes** (gaines, caves, local à ordures) ou concerne plusieurs appartements, le **syndic** ou le **bailleur** doit faire traiter l’ensemble ; la dépense peut ensuite être répercutée dans les **charges récupérables** (service-public.fr).',
      'Dans tous les cas, des photos datées et un courrier envoyé tôt facilitent les choses. Pour une maison louée, le plus simple reste de faire traiter entre deux occupants. Nos explications détaillées : [nuisibles en location et en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour un traitement des cafards à Bry-sur-Marne ?', a: 'Comptez **120 € TTC** au minimum pour un T1 ou un T2. Pour une maison avec cave, un grand appartement ou un local professionnel, le prix est établi sur devis gratuit, en fonction des pièces touchées et de l’importance de la colonie. Vous le connaissez avant notre arrivée ([nos tarifs cafards](/tarifs/cafards)).' },
    { q: 'Intervenez-vous en urgence à Bry, tard le soir ou le dimanche ?', a: 'Oui, nous travaillons tous les jours, soirées et week-ends compris, au tarif habituel. Bry est tout près de notre base de Saint-Maurice. Pour les restaurants et les bureaux, nous proposons des créneaux en dehors des heures d’ouverture.' },
    { q: 'Ma maison est sur les quais, face à la Marne : la rivière amène-t-elle des cafards ?', a: 'Non, la blatte des cuisines ne vit que dans les bâtiments chauffés et ne vient pas de la rivière. Mais un sous-sol proche de l’eau garde facilement l’humidité, ce qui plaît à l’espèce orientale, venue des réseaux. Surveillez les siphons, les regards et les traversées de canalisations.' },
    { q: 'J’habite une maison ancienne de la Grande Rue : pourquoi des blattes dans la cave ?', a: 'Dans un bâti ancien, les évacuations ont pu être modifiées au fil du temps. Un raccord fissuré, un regard qui ferme mal ou un trou autour d’un tuyau laissent passer la **blatte orientale** depuis le réseau. Nous les repérons, traitons la cave et vous indiquons quoi reboucher.' },
    { q: 'Je rentre après des semaines d’absence et je trouve des cafards : que s’est-il passé ?', a: 'L’eau des siphons s’est évaporée pendant votre absence, et la barrière qui bloque les remontées des égouts a disparu. Faites couler de l’eau dans toutes les évacuations, puis envoyez-nous une photo. Avant votre prochain départ, un bouchon sur les siphons peu utilisés limite le risque.' },
    { q: 'Mon pavillon des coteaux date de la fin du XIXe siècle : faut-il un traitement particulier ?', a: 'Pas un produit particulier, mais une inspection plus large. Dans ces maisons, le niveau inférieur reçoit toutes les évacuations : chaufferie, buanderie, cave. C’est là que nous cherchons d’abord, avant de traiter la cuisine et les salles d’eau.' },
    { q: 'J’ai un restaurant dans le centre de Bry : quelles obligations ?', a: 'Le règlement (CE) n° 852/2004 oblige les exploitants du secteur alimentaire à mettre en place des procédures contre les nuisibles. Il vous faut un suivi documenté : passages réguliers, registre, attestations. Nous intervenons après le service ou avant l’ouverture.' },
    { q: 'Traitez-vous les bureaux et salles de pause des hauts de Bry ?', a: 'Oui. Une salle de pause avec réfrigérateur, micro-ondes et évier offre aux blattes les mêmes conditions qu’une cuisine. Nous intervenons hors des heures de présence, avec du gel posé hors de portée, et remettons un rapport au gestionnaire des locaux.' },
    { q: 'Je suis propriétaire occupant : est-ce à moi de payer ?', a: 'Oui, vous êtes dans le même cas que près de deux Bryards sur trois (64,4 % de propriétaires selon Wikipédia). Gardez l’attestation : elle prouve qu’un traitement professionnel a été réalisé.' },
    { q: 'J’habite un appartement près du RER : pourquoi les voisins en ont-ils aussi ?', a: 'Parce que, dans un immeuble, les cuisines communiquent par les passages de canalisations et les coffrages. Une colonie installée chez un voisin peut gagner votre logement. Faites traiter le vôtre, bouchez les trous autour des tuyaux et prévenez le syndic pour une action sur la colonne.' },
    { q: 'Germanique ou orientale : comment trancher soi-même ?', a: 'Tout se joue sur le gabarit et la teinte. **13 à 16 mm**, couleur miel, deux lignes noires derrière la tête : germanique, l’espèce des cuisines, traitée surtout au gel. **18 à 29 mm**, brun-noir et luisante : orientale, l’espèce des caves, traitée au niveau des évacuations.' },
    { q: 'Le gel agit-il tout de suite ?', a: 'Non. L’université de Californie table sur une bonne semaine, **7 jours** au moins, avant un recul visible, et l’on parle de fin du problème au bout de quinze jours à trois semaines. Les blattes aperçues les premiers jours viennent manger l’appât : laissez-les faire ([pourquoi le gel du commerce déçoit](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Puis-je pulvériser un insecticide du commerce avant votre passage ?', a: 'Évitez-le. Aérosols et fumigènes font fuir les blattes vers les murs, la cave ou les voisins, et rendent l’appât moins attirant. Si vous l’avez déjà fait, signalez-le au technicien ([fumigène anti-cafard : nos réserves](/blog/fumigene-anti-cafard)).' },
    { q: 'J’ai trouvé une petite coque brune derrière un meuble : est-ce une oothèque ?', a: 'Très probablement. C’est l’étui où se développent les œufs de blatte, une trentaine chez la germanique. Jetez-la dans un sac fermé après l’avoir photographiée et envoyez-nous la photo : elle confirme que les insectes se reproduisent chez vous.' },
    { q: 'Faut-il craindre pour la santé de la famille ?', a: 'Une blatte qui sort d’un regard puis traverse le plan de travail y dépose ce qu’elle a ramassé en chemin. S’y ajoutent les **allergènes** présents dans ses crottes et ses mues, qui peuvent rendre un asthme plus difficile à contrôler, chez les plus jeunes surtout. Une bonne raison d’agir vite.' },
    { q: 'Doit-on sortir pendant le traitement ?', a: 'Pas avec le gel seul. Si une pulvérisation est nécessaire, nous vous demandons de quitter les pièces traitées quelques heures et de les aérer avant d’y revenir, en particulier avec un bébé, une femme enceinte ou des animaux.' },
    { q: 'Comment se préparer à votre visite ?', a: 'Videz le meuble sous l’évier, rangez les aliments dans des boîtes, dégagez l’accès à la cave, à la chaudière et aux regards. Passez l’aspirateur sans lessiver les plinthes juste avant, et n’utilisez aucun produit les jours précédents.' },
    { q: 'Votre garantie couvre quoi, exactement ?', a: 'Toutes les pièces traitées, durant douze mois. Un insecte revu, un coup de fil, et l’exterminateur repasse pour examiner et compléter. Trois conditions de bon sens : denrées enfermées, gardes d’eau maintenues, aucun spray sur les gouttes de gel.' },
    { q: 'Intervenez-vous aussi autour de Bry-sur-Marne ?', a: 'Oui, notamment dans les communes qui touchent Bry : [Le Perreux-sur-Marne](/cafards/le-perreux-sur-marne), [Champigny-sur-Marne](/cafards/champigny-sur-marne) et [Villiers-sur-Marne](/cafards/villiers-sur-marne), ainsi que dans l’ensemble du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment obtenir un chiffrage pour Bry-sur-Marne ?', a: 'Par WhatsApp, avec une image de l’insecte, ou par téléphone au **07 68 07 72 19**. Précisez maison ou appartement, étage ou sous-sol : la proposition écrite arrive vite, gratuite, sans obligation.' },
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
      titre: 'Traitement des cafards à Bry-sur-Marne (94360) : le résumé en 7 points',
      points: [
        '**Prix bryard** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour une maison avec cave ou un commerce ([nos prix](/tarifs/cafards)).',
        '**L’espèce compte** : germanique dans les cuisines d’immeuble, orientale dans les caves des maisons anciennes et des quais.',
        '**Le trajet de l’eau** : nous suivons les évacuations jusqu’au sous-sol pour trouver l’entrée.',
        '**Gel appât** d’abord, **insecticide ciblé** si besoin, **vapeur sèche** pour les zones sans produit.',
        '**Garantie d’un an** et attestation pour le syndic, le bailleur ou l’inspection d’hygiène.',
        '**Logement fermé longtemps** ? Remplissez les siphons dès votre retour.',
        '**Disponibles 7 jours sur 7**, soirs et week-ends au même prix, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Taille des espèces, œufs par capsule, temps d’action du gel : nous ne reprenons que des chiffres publiés par des universités, par Wikipédia ou par des textes officiels. Pour aller plus loin : [le cycle de vie du cafard](/blog/cycle-de-vie-cafard) et notre page [cafards et blattes en Île-de-France](/services/cafards-blattes).',
    interventionNote: 'Des photos de cuisines prises après nos interventions figurent plus bas sur la page. Un insecte trouvé dehors ou sur une fenêtre n’est pas toujours une blatte : voyez [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Gel, insecticide ou vapeur : quel traitement contre les cafards à Bry-sur-Marne ?',
      intro: 'La cave d’une maison du vieux village, la cuisine d’un appartement près du RER et la salle de pause d’un bureau des hauts de Bry ne réclament pas les mêmes moyens. Le technicien combine ces cinq leviers selon ce qu’il trouve.',
      items: [
        { t: 'Le gel appât professionnel', x: 'Déposé en gouttelettes sur les passages, il est mangé par les blattes, qui meurent dans leur cachette et intoxiquent leurs congénères. L’université de Californie le juge plus efficace que la pulvérisation : il reste notre base en cuisine.' },
        { t: 'L’insecticide en application ciblée', x: 'Pour les colonies importantes et les vides techniques (coffrages, gaines, fissures de plinthes), un technicien **Certibiocide** applique un produit professionnel rémanent, jamais sur les surfaces où l’on cuisine.' },
        { t: 'La vapeur sèche', x: 'Une vapeur très chaude et presque sans eau détruit adultes, jeunes et capsules dans les joints et derrière les appareils, sans laisser de produit. Pratique dans les cuisines d’enfants ou près des denrées.' },
        { t: 'La fermeture des passages', x: 'Raccords d’évacuation, regards, traversées de murs dans les maisons ; trous autour des tuyaux sous l’évier dans les immeubles. Nous vous montrons chaque passage et la façon de le boucher.' },
        { t: 'Ce qu’il vaut mieux éviter', x: 'Aérosols et fumigènes du commerce : ils éparpillent la colonie et rendent le gel moins appétissant, ce qui rallonge le traitement. Le meilleur service à vous rendre est de ne rien pulvériser avant notre visite.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de choisir notre société de désinsectisation à Bry-sur-Marne',
      items: [
        { t: 'Un prix donné à l’avance', x: 'Sur photo, dès 120 € TTC pour un petit logement, sur devis gratuit au-delà, sans supplément une fois sur place.' },
        { t: 'Une identification fiable', x: 'Germanique, orientale ou simple insecte égaré : nous savons ce que nous traitons avant d’ouvrir la mallette.' },
        { t: 'Une inspection jusqu’à la cave', x: 'Dans les maisons de Bry, le foyer peut se cacher au niveau bas : nous suivons les évacuations jusqu’au regard.' },
        { t: 'Des produits autorisés', x: 'Techniciens **Certibiocide**, produits homologués en France, appliqués hors de portée des enfants et des animaux.' },
        { t: 'Une attestation complète', x: 'Pièces traitées, passages repérés, conseils de prévention : un document valable pour le syndic, le bailleur ou un contrôle.' },
        { t: 'Une équipe proche', x: 'Depuis Saint-Maurice, Bry n’est qu’à un pont de distance : le passage de contrôle s’organise facilement.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Bry-sur-Marne : ce qui aide, ce qui nuit',
      faire: [
        'Remplir d’eau les **siphons** de la cave, de la buanderie et des pièces peu utilisées.',
        'Ranger **pâtes, riz, biscuits et croquettes** dans des contenants fermés.',
        'Ne rien laisser traîner sur le **plan de travail** la nuit.',
        'Ouvrir et jeter les **cartons** de livraison ou de déménagement.',
        'Faire une **photo** de l’insecte, de ses crottes ou d’une coque d’œufs.',
      ],
      eviter: [
        'Les **aérosols** et **fumigènes**, qui dispersent la colonie.',
        'Lessiver plinthes et dessous d’évier **à grande eau** juste avant le traitement.',
        'Déplacer un appareil infesté vers la **cave** ou une autre pièce.',
        'Laisser la **gamelle** de l’animal pleine pendant la nuit.',
        'Partir plusieurs semaines sans **boucher les siphons** peu utilisés.',
      ],
      note: 'Pour les cafards qui s’aventurent loin de la cuisine : [cafard dans la chambre, que faire ?](/blog/cafard-dans-la-chambre).',
    },
    tarifsIntro: 'À Bry-sur-Marne, le prix dépend du logement (appartement ou maison avec cave), de l’espèce et du nombre de pièces concernées. Il vous est donné sur photo ou par téléphone, avant tout rendez-vous.',
    garantie: {
      titre: 'Des cafards de retour à Bry-sur-Marne ? Ce que couvre notre garantie',
      paras: [
        'Quand des blattes reviennent, nous cherchons la cause avant de retraiter. Dans les maisons anciennes de Bry, nous pensons d’abord à un **siphon vidé** ou à un raccord d’évacuation défaillant au sous-sol ; en immeuble, à un **logement voisin** non traité ; ailleurs, à des capsules écloses après le passage ou à un aérosol vaporisé sur le gel.',
        'Douze mois durant, notre exterminateur revient sur simple appel si un insecte se remontre dans une pièce couverte. Quand la source est collective, le rapport rédigé lors de la visite donne au syndic ou au bailleur de quoi engager une campagne sur tout le bâtiment.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces, bureaux et copropriétés de Bry-sur-Marne : un suivi contre les cafards',
      intro: 'Pour les métiers de bouche, le règlement européen sur l’hygiène des denrées alimentaires rend obligatoires des procédures contre les nuisibles. Les autres locaux professionnels ont tout intérêt à s’en inspirer.',
      items: [
        { t: 'Restaurants et commerces du centre', x: 'Fourneaux, plonge, plans froids, réserves : traitement hors service, plan de lutte, registre et attestation à chaque visite.' },
        { t: 'Bureaux et lieux de travail', x: 'Salles de pause, cafétérias, offices : gel posé hors de portée, passage hors des heures de présence, rapport pour le gestionnaire.' },
        { t: 'Syndics et bailleurs', x: 'Traitement par colonne ou par immeuble, caves, gaines et local à ordures compris, avec un compte rendu par logement.' },
        { t: 'Établissements scolaires et culturels', x: 'Cantines, offices, locaux techniques : interventions planifiées pendant les fermetures, avec un rapport écrit.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder les cafards loin de votre logement à Bry-sur-Marne',
      items: [
        { t: 'Les siphons', x: 'Chaque semaine, un peu d’eau dans les évacuations peu utilisées ; avant une longue absence, un bouchon sur les siphons de sol.' },
        { t: 'Les évacuations et les regards', x: 'Faites vérifier les raccords fissurés et les regards qui ferment mal, surtout dans les maisons anciennes.' },
        { t: 'La cuisine', x: 'Aliments en boîtes, miettes ramassées, évier séché le soir, poubelle fermée et sortie régulièrement.' },
        { t: 'Les emballages', x: 'Pas de stock de cartons à la cave ou au garage : les capsules d’œufs s’y fixent facilement.' },
        { t: 'Le contrôle', x: 'Une plaque engluée sous l’évier et une autre au sous-sol : le moindre retour se voit immédiatement.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Bry-sur-Marne (94360) : notre société de désinsectisation se déplace vite',
      paras: [
        'Des blattes visibles en plein jour, un restaurant qui attend un contrôle, un nourrisson dans un logement infesté : ce sont des **urgences**, et nous leur donnons la priorité tous les jours de la semaine. En cas d’**urgence**, envoyez d’abord une photo : l’identification fait gagner du temps sur place.',
        'Un message WhatsApp ou un appel au **07 68 07 72 19**, et vous savez combien et quand. L’**exterminateur de cafards** qui passe le pont depuis Saint-Maurice apporte appât, pulvérisateur et vapeur : le traitement démarre dès qu’il a trouvé le nid.',
      ],
    },
    mairieNote: 'Caves, gaines ou local à ordures colonisés dans une copropriété bryarde : le syndic ou le bailleur doit être averti en premier, courrier et photos à l’appui. S’il ne se passe rien et que la propreté de l’immeuble se dégrade, tournez-vous vers l’hôtel de ville, bâti en 1866 face à l’hôtel de Malestroit, compétent pour la salubrité locale.',
  },
}

export default fiche
