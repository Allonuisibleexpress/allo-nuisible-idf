import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94043', 'Le Kremlin-Bicêtre')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'L’avenue de Fontainebleau et ses commerces, un grand hôpital, des écoles, des logements sociaux et des pavillons serrés sur 1,54 km² : au Kremlin-Bicêtre, la blatte germanique trouve partout chaleur et nourriture. Nous localisons la colonie, nous identifions l’espèce, puis nous traitons.',
  societe: {
    titre: 'Société de désinsectisation au Kremlin-Bicêtre (94270) : une ville de locataires à la porte d’Italie',
    paras: [
      'Le Kremlin-Bicêtre compte **24 110 habitants** sur **1,54 km²** (Insee), soit plus de **15 600 habitants au km²**. La commune jouxte Paris au niveau de la **porte d’Italie** et, d’après Wikipédia, son territoire est construit à plus de **90 %**, sans champ ni forêt. Sur une surface aussi petite et aussi bâtie, les immeubles se touchent et partagent réseaux, caves et locaux techniques : une colonie de blattes n’a jamais loin à aller pour trouver un nouveau logement.',
      'Le profil des habitants compte aussi. En 2020, **93,6 %** des logements étaient des appartements, **31,2 %** des résidences principales étaient des logements sociaux, et seuls **28,2 %** des habitants étaient propriétaires de leur logement, contre 44,8 % dans le Val-de-Marne (Wikipédia). Dans une ville où l’on est rarement propriétaire, une question revient vite : qui doit payer le traitement ? Notre **société de désinsectisation** y répond clairement, et remet à chaque passage une attestation utilisable face au bailleur.',
      'Nos techniciens viennent de **Saint-Maurice**, 7 jours sur 7, y compris en soirée et le week-end. Dans la commune, nous traitons aussi les rats, les punaises de lit, les souris, les fourmis et les acariens : [dératisation au Kremlin-Bicêtre](/deratisation/le-kremlin-bicetre), [punaises de lit au Kremlin-Bicêtre](/punaises-de-lit/le-kremlin-bicetre), [souris au Kremlin-Bicêtre](/souris/le-kremlin-bicetre), [fourmis au Kremlin-Bicêtre](/fourmis/le-kremlin-bicetre) et [acariens au Kremlin-Bicêtre](/acariens/le-kremlin-bicetre).',
    ],
  },
  chiffres: [
    { valeur: '15 600 hab/km²', texte: 'et plus au Kremlin-Bicêtre (24 110 habitants sur 1,54 km²) : une densité de grande ville, où les logements se touchent.', source: GEO },
    { valeur: '93,6 %', texte: 'des logements de la ville étaient des appartements en 2020, selon Wikipédia. Le terrain privilégié de la blatte germanique, qui ne vit que dans les bâtiments chauffés.', source: wiki('Le Kremlin-Bicêtre', 'habitat et logement') },
    { valeur: '30 000', texte: 'descendants environ : ce que peut produire en un an une seule femelle de blatte germanique dans de bonnes conditions, d’après l’université de Californie. Attendre coûte cher.', source: UC_IPM },
    { valeur: '3 mm', texte: 'à peu près, pour une jeune blatte qui sort de l’oothèque : sombre, sans ailes, facile à confondre avec une fourmi. La voir signifie que la colonie se reproduit chez vous.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards au Kremlin-Bicêtre : nos points de contrôle, de l’avenue à l’hôpital',
    intro: 'De l’**avenue de Fontainebleau** aux pavillons qui s’étendent jusqu’à l’**hôpital Bicêtre**, du centre autour de la **mairie** jusqu’au **fort**, la ville tient en quelques rues, mais chaque secteur a ses bâtiments et ses habitudes. Voici où les blattes peuvent s’installer, et ce que nous inspectons d’abord.',
    zones: [
      {
        nom: 'L’avenue de Fontainebleau, de la porte d’Italie au sud',
        texte: 'L’ancienne **route nationale 7**, aujourd’hui la D7, traverse la ville du nord au sud. Wikipédia rappelle qu’elle était bordée de dépôts de tramways et d’**immeubles de rapport**, et qu’elle accueillait un important marché. Elle reste l’artère commerçante : restaurants, commerces de bouche, logements au-dessus des boutiques. Une cuisine de restaurant infestée peut contaminer les appartements des étages par les gaines ; nous traitons les deux, en coordination.',
        photo: photoVille('le-kremlin-bicetre', 'avenue-de-fontainebleau.jpg', 'L’avenue de Fontainebleau au Kremlin-Bicêtre', 'L’**avenue de Fontainebleau** : commerces en rez-de-chaussée et logements au-dessus, reliés par les mêmes gaines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Fontainebleau_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2021-10-24_-_1.jpg'),
      },
      {
        nom: 'L’hôpital Bicêtre et la station de la ligne 14',
        texte: 'L’histoire de la ville se confond avec celle de l’**hôpital de Bicêtre**, fondé en 1632 sur les ruines d’un château, aujourd’hui un important centre hospitalier universitaire avec sa faculté de médecine et son institut de formation en soins infirmiers. Depuis l’ouverture de la station **Hôpital Bicêtre** sur la ligne 14, le secteur vit au rythme des soignants, des étudiants et des visiteurs. Pour un studio, une colocation ou un petit logement à kitchenette, nous savons où chercher : dans ces cuisines compactes, un frigo et un micro-ondes suffisent à abriter une colonie.',
        photo: photoVille('le-kremlin-bicetre', 'hopital-bicetre.jpg', 'Le bâtiment Bourneville de l’hôpital Bicêtre au Kremlin-Bicêtre', 'L’**hôpital Bicêtre** : autour, studios d’étudiants et de soignants, où la kitchenette est la première cachette des blattes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:B%C3%A2timent_D%C3%A9sir%C3%A9e_Magloire_Bourneville_H%C3%B4pital_Bic%C3%AAtre_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2026-10-04_-_1.jpg'),
      },
      {
        nom: 'Les pavillons et lotissements entre l’avenue et l’hôpital',
        texte: 'À l’arrière de l’avenue, et jusqu’à l’hospice, s’est développé un **habitat pavillonnaire** (Wikipédia), complété au XXe siècle par plusieurs lotissements. Ses rues portent des noms de la Révolution et de la Commune : Danton, Delescluze, Élisée-Reclus. Ces maisons de meulière ou de brique ont des **caves** et des canalisations anciennes. On y rencontre la germanique dans les cuisines, mais aussi la **blatte orientale**, qui remonte par un siphon de cave ou un regard.',
        photo: photoVille('le-kremlin-bicetre', 'lotissement-delescluze.jpg', 'Maison en meulière à frises de briques bleues, avant-toit et persiennes, derrière une grille, rue Delescluze au Kremlin-Bicêtre', 'Une maison de la **rue Delescluze** : dans les pavillons, la cave et les vieilles canalisations sont à contrôler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Lotissement_Rue_Delescluze_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2023-08-24_-_1.jpg'),
      },
      {
        nom: 'Le centre, la mairie de 1903 et son jardin',
        texte: 'La commune n’existe que depuis **1896**, et sa mairie a été construite en **1903** (Wikipédia). La ville compte aussi des écoles, des cantines, une médiathèque et un espace culturel. Les cuisines collectives, les cantines et les offices sont des lieux sensibles : chaleur, eau et restes alimentaires toute la journée. Chez les particuliers, ce sont surtout les immeubles anciens à colonnes d’eau communes qui posent problème.',
        photo: photoVille('le-kremlin-bicetre', 'mairie-et-jardin.jpg', 'La mairie du Kremlin-Bicêtre et son jardin', 'La **mairie** et son jardin : dans le centre, immeubles anciens et cuisines collectives demandent un traitement coordonné.', 'Guillaume « Frozman » Calas', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Kremlin-bicetre-france-mairie-02.jpg'),
      },
      {
        nom: 'Autour du fort de Bicêtre',
        texte: 'Le **fort de Bicêtre**, construit entre 1841 et 1845 avec l’enceinte de Thiers, donne son nom au terminus de la ligne de bus 47. Le fort lui-même n’est pas un lieu d’habitation, mais les immeubles collectifs du secteur, comme partout dans la ville, partagent leurs caves, leurs locaux à déchets et parfois un **vide-ordures**. Lorsqu’une résidence est touchée, nous traitons les logements signalés et indiquons au gestionnaire les parties communes à inclure.',
        photo: photoVille('le-kremlin-bicetre', 'fort.jpg', 'Le fort de Bicêtre au Kremlin-Bicêtre', 'Le **fort de Bicêtre** : dans les résidences du secteur, caves et locaux à déchets se traitent avec les logements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Bic%C3%AAtre_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2021-11-06_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Blatte germanique ou orientale au Kremlin-Bicêtre ? 4 photos pour la reconnaître',
    intro: 'La réponse change tout : la première se traite dans la cuisine, la seconde à la cave et dans les pièces d’eau. Au Kremlin-Bicêtre, la germanique domine dans les immeubles ; l’orientale se montre surtout dans les pavillons et les rez-de-chaussée. Comparez avec ces photos, ou envoyez-nous la vôtre.',
    items: [
      {
        nom: 'La germanique : petite, claire, rayée',
        texte: '**13 à 16 mm** à l’âge adulte, couleur brun clair, **deux bandes sombres** longitudinales derrière la tête. Elle vit exclusivement à l’intérieur, près de la chaleur et de l’humidité : réfrigérateur, four, lave-linge, évier, joints de salle de bains. Elle court vite et se cache dès que la lumière s’allume.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : la plus courante dans les appartements du Kremlin-Bicêtre.' },
      },
      {
        nom: 'L’orientale : grande, sombre, lente',
        texte: '**18 à 29 mm**, marron foncé à noire, d’aspect brillant. Elle ne vole pas et se déplace lentement. Elle vit dans les **caves**, les égouts et les canalisations, et entre dans les logements par le bas : siphon desséché, regard mal ajusté, passage de tuyau non jointoyé.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : grosse et noire, elle remonte des caves et des réseaux.' },
      },
      {
        nom: 'L’oothèque : les œufs en capsule',
        texte: 'La capsule de la germanique, longue d’**environ 6 mm**, abrite de 18 à 50 œufs, une trentaine en général ; la mère ne s’en sépare qu’au moment de l’éclosion ou presque, après **une trentaine de jours** d’incubation. L’orientale, elle, abandonne la sienne (**12 à 18 œufs**) à côté de ce qui peut nourrir ses petits. Comme les produits pénètrent mal cette enveloppe, un contrôle après le premier passage est indispensable ([reconnaître les œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle de **blatte germanique** porte son **oothèque** : une trentaine de jeunes à venir.' },
      },
      {
        nom: 'Les jeunes : de minuscules blattes foncées',
        texte: 'À l’éclosion, ils mesurent **environ 3 mm**, sont foncés et dépourvus d’ailes. On les prend d’abord pour des fourmis, des punaises ou des petits coléoptères. Leur présence, surtout si l’on voit plusieurs tailles, indique que la colonie est en pleine croissance ([bébé cafard : comment le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes germaniques**, foncées et sans ailes, de quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'Le Kremlin-Bicêtre en pratique : logement social, sous-sol creusé et ville sans rivière',
    paras: [
      'Aucun cours d’eau ne traverse la commune (Wikipédia), mais ce n’est pas une protection contre la blatte orientale : elle vit dans les **égouts** et les **caves**, pas dans les rivières. Le sous-sol de la ville a été creusé de **carrières de calcaire grossier**, souterraines et à ciel ouvert, et, dans la vallée, de carrières d’argile. Les maisons et immeubles anciens bâtis sur ce terrain méritent un contrôle complet, cave et murs de fondation compris : une fissure suffit à un insecte qui cherche la fraîcheur.',
      'Le logement social occupe une place importante : **31,2 %** des résidences principales en 2020 selon Wikipédia, un taux supérieur au seuil légal. Dans un ensemble collectif, une infestation se règle rarement logement par logement. Les blattes suivent les **colonnes d’eau**, les **vide-ordures** quand il en reste, les gaines de ventilation. Le bailleur doit traiter les parties communes et coordonner les logements touchés : un locataire qui traite seul son appartement risque de voir les cafards revenir de chez le voisin.',
      'Les immeubles chauffés n’offrent aucune trêve hivernale. L’université Rutgers note que le développement de la blatte germanique devient presque nul sous **15 °C** ; aucune cuisine d’appartement n’en approche en plein hiver. Une colonie aperçue en janvier continuera donc de grandir. Pour comprendre les étapes, de l’oothèque à l’adulte, lisez notre [guide du cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
      'La ville est un carrefour : périphérique et A6b, ligne 7 à la station Le Kremlin-Bicêtre, ligne 14 à Hôpital Bicêtre, bus vers la porte d’Italie, et la gare de Gentilly sur le RER B à proximité. Les étudiants des écoles d’informatique et de la faculté de médecine renouvellent sans cesse les occupants des studios. Or les blattes voyagent dans les **cartons**, l’**électroménager d’occasion** et les meubles de cuisine : avant d’installer un réfrigérateur récupéré, inspectez l’arrière et le moteur à la lampe ([d’où viennent les cafards en appartement](/blog/cafards-appartement-causes-solutions)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards au Kremlin-Bicêtre (94270) : le déroulé de notre intervention',
    etapes: [
      { t: 'Le devis gratuit', x: 'Par téléphone ou sur WhatsApp, à partir d’une photo (un insecte, ses déjections, une capsule d’œufs), nous identifions l’espèce et estimons l’ampleur du problème. Pour un T1 ou un T2, le traitement commence **à 120 € TTC** ; pour le reste, le prix écrit est donné avant le déplacement ([prix anti-cafards](/tarifs/cafards)).' },
      { t: 'La recherche du foyer', x: 'Le technicien inspecte les recoins chauds et humides : dessous d’évier, arrière des appareils, charnières, plinthes, gaines. Au Kremlin-Bicêtre, il vérifie aussi les passages vers les logements voisins et, dans un pavillon, la **cave** et les siphons de sol.' },
      { t: 'Le traitement ciblé', x: 'Un **gel appât** professionnel déposé en points sur les trajets des blattes, qui le ramènent dans leurs refuges. Si l’infestation est importante, un technicien **Certibiocide** applique une **pulvérisation ciblée** d’insecticide professionnel dans les fissures et les gaines. La **vapeur sèche** permet de traiter sans produit les zones proches des aliments.' },
      { t: 'Le suivi et l’attestation', x: 'Un contrôle est prévu selon ce que prévoit le devis, pour atteindre les jeunes sortis des oothèques après le premier passage. Vous recevez une **attestation** à transmettre au bailleur ou au syndic, et le traitement est **garanti un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards au Kremlin-Bicêtre (94270) : nos interventions types',
    cas: [
      { t: 'Le studio d’étudiant près de l’hôpital', x: 'Quelques blattes le soir autour de la plaque, puis davantage. Nous ouvrons la recherche par le **réfrigérateur sous plan** et le **micro-ondes**, deux abris chauds à portée des miettes. Un gel bien placé, l’appareil nettoyé et les miettes supprimées sont les trois clés d’un petit logement ; le contrôle suit ce que prévoit le devis.' },
      { t: 'L’appartement en logement social', x: 'Le locataire a déjà essayé les produits du commerce, sans résultat : la colonie peut vivre dans la gaine et circuler entre plusieurs logements. Nous traitons l’appartement, notons les accès et rédigeons un constat pour demander au **bailleur** une intervention sur la cage d’escalier ou la colonne.' },
      { t: 'Le restaurant de l’avenue de Fontainebleau', x: 'Fourneaux, plonge, moteurs de froid : la chaleur et l’humidité ne s’arrêtent jamais. Traitement hors service, plan de lutte, registre et attestations, comme l’exige le règlement européen sur l’hygiène alimentaire ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le pavillon et sa cave', x: 'De gros cafards noirs au rez-de-chaussée, près de la salle d’eau ou de l’escalier de cave : c’est le profil de la **blatte orientale**. Nous traitons la cave et les pièces d’eau, vérifions siphons et regards, et indiquons les passages à colmater ([cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'Des blattes dans la salle de bains', x: 'Elles sortent de la bonde ou longent le tuyau du lavabo : soit une germanique attirée par l’humidité, soit une orientale venue du réseau. Nous identifions l’espèce, traitons au bon endroit et vous montrons les joints à refaire ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards au Kremlin-Bicêtre : qui doit payer, bailleur social, propriétaire ou locataire ?',
    paras: [
      'Ici, plus de sept habitants sur dix ne possèdent pas leur logement : savoir qui finance la désinsectisation devient vite le premier sujet. La loi du 6 juillet 1989, dans son article 6, demande au bailleur, qu’il soit social ou privé, de louer un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Si les blattes sont là quand vous recevez les clés, ou se montrent très vite, la facture revient normalement au **propriétaire** : gardez des photos datées et adressez-lui un courrier.',
      'Plus tard dans le bail, un problème cantonné à votre appartement et lié à la façon dont il est occupé reste d’ordinaire à votre charge. Tout change quand plusieurs foyers sont touchés, ou quand les blattes occupent les **gaines**, les **caves**, le **local à déchets** ou le **vide-ordures** : le **bailleur** ou le **syndic** doit alors lancer une désinsectisation collective. D’après service-public.fr, celle des parties communes fait partie des **charges récupérables**, refacturables aux locataires.',
      'En logement social, le plus efficace est de signaler le problème au gardien et au bailleur, par écrit, en précisant si des voisins sont touchés. Une action collective par cage d’escalier ou par colonne donne de meilleurs résultats qu’une série de traitements isolés. Notre attestation, qui précise l’espèce, les pièces traitées et les accès repérés, appuie votre demande ([nuisibles en location : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour un traitement anti-cafards au Kremlin-Bicêtre ?', a: 'Pour un T1 ou un T2, comptez **120 € TTC** au départ. Une infestation sévère, un pavillon avec sa cave ou un local commercial font l’objet d’un devis gratuit, chiffré sur photo ou au téléphone avant tout déplacement ([tous nos tarifs cafards](/tarifs/cafards)).' },
    { q: 'Je suis locataire d’un logement social au Kremlin-Bicêtre : qui paie le traitement ?', a: 'Si les cafards étaient là à votre arrivée, ou si plusieurs logements et les parties communes sont touchés, c’est au **bailleur** d’agir. Signalez-le par écrit, avec photos, au gardien et au bailleur. Si l’infestation est apparue chez vous seul en cours de bail, le traitement peut rester à votre charge.' },
    { q: 'Je loue un studio près de l’hôpital Bicêtre : comment se passe le traitement ?', a: 'Le technicien inspecte la kitchenette, puis pose le gel ; un contrôle suit si le devis le prévoit. Dégagez l’accès à l’évier, au réfrigérateur et au micro-ondes. Avec le gel, vous n’avez pas à quitter le logement ; après une pulvérisation, il faut sortir quelques heures. Si les blattes étaient déjà là à l’emménagement, prévenez le propriétaire.' },
    { q: 'Traitez-vous les restaurants et commerces de l’avenue de Fontainebleau ?', a: 'Oui. Nous passons avant l’ouverture ou après la fermeture, laissons un plan écrit, notons chaque visite dans un registre et fournissons une attestation que vous montrerez à l’inspecteur. Pour un exploitant alimentaire, ces procédures sont exigées par le règlement (CE) 852/2004.' },
    { q: 'J’ai un pavillon avec cave : par où entrent les gros cafards noirs ?', a: 'Par le bas, en général : siphon de sol desséché, regard mal fermé, trou autour d’une canalisation, fissure dans un mur de cave. Ce sont des **blattes orientales**. Faites couler de l’eau chaque semaine dans les siphons peu utilisés et rebouchez les passages de tuyaux ; nous traitons la cave et les pièces d’eau.' },
    { q: 'La ville n’a pas de rivière : la blatte orientale est-elle quand même présente ?', a: 'Oui. Elle ne dépend pas d’une rivière mais des **égouts**, des caves et des canalisations, présents partout. Au Kremlin-Bicêtre, on la rencontre surtout dans les pavillons, les rez-de-chaussée et les sous-sols d’immeubles anciens.' },
    { q: 'Mon immeuble a encore un vide-ordures : est-ce un risque ?', a: 'Oui, c’est un point faible connu : le conduit relie tous les étages, reste tiède et reçoit des déchets alimentaires. Fermez bien vos sacs, ne jetez rien en vrac, et signalez au gestionnaire tout conduit sale ou infesté : son traitement relève des parties communes.' },
    { q: 'Intervenez-vous dans les cantines, crèches ou cuisines collectives ?', a: 'Oui. Pour ces lieux, nous intervenons en dehors des heures d’accueil, privilégions le gel et la vapeur sèche dans les zones de préparation, et remettons un compte rendu détaillé à chaque passage.' },
    { q: 'En combien de temps les cafards disparaissent-ils ?', a: 'Selon l’université de Californie, un gel appât fait nettement baisser le nombre de blattes en **sept jours ou plus**. Le résultat complet se juge sur deux à trois semaines. Quelques individus visibles juste après le passage sont normaux : ils viennent consommer l’appât.' },
    { q: 'Le produit utilisé est-il compatible avec des enfants ou des animaux ?', a: 'Les gouttes de gel sont minuscules et placées hors d’atteinte. Si l’on pulvérise, les pièces concernées restent vides quelques heures, puis on aère. Prévenez-nous dès le premier appel si un enfant, une femme enceinte ou un animal vit chez vous : la méthode et les délais seront ajustés.' },
    { q: 'J’ai déjà utilisé une bombe insecticide : est-ce un problème ?', a: 'Cela peut ralentir le traitement : la bombe disperse les blattes dans les murs et chez les voisins, et ses résidus rendent le gel moins attractif. Ne recommencez pas d’ici notre passage et dites-nous quel produit vous avez utilisé, pour que le technicien en tienne compte ([fumigènes et bombes : pourquoi éviter](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards sont-ils un danger pour la santé ?', a: 'En allant des poubelles et des égouts aux plans de travail, ils salissent la nourriture. D’après Wikipédia, les allergènes de la blatte germanique, présents dans ses excréments et ses exuvies, peuvent aggraver l’asthme, surtout chez l’enfant. Raison de plus pour ne pas attendre dans un logement familial.' },
    { q: 'Le gel acheté en magasin ne donne rien : pourquoi ?', a: 'Vérifiez comment il a été appliqué : trop loin des cachettes, en trop grosses gouttes, ou contaminé par une bombe utilisée avant. Dans un immeuble, il ne touche pas non plus les colonies voisines. Le technicien place l’appât au plus près des foyers et ajoute une autre méthode si besoin ([pourquoi le gel du commerce ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    { q: 'Peut-on traiter les cafards sans insecticide ?', a: 'Oui, en partie, avec la **vapeur sèche** : sa très haute température tue blattes et oothèques dans les joints, derrière les appareils et dans les recoins accessibles. Pour une colonie installée dans une gaine ou un doublage de mur, elle doit en général être complétée par un gel.' },
    { q: 'Comment préparer le logement avant le passage du technicien ?', a: 'Videz le placard sous l’évier, rangez les aliments dans des contenants fermés, dégagez l’accès aux appareils de cuisine, passez l’aspirateur sans laver les plinthes à grande eau. Évitez tout produit insecticide dans les jours qui précèdent.' },
    { q: 'Que couvre votre garantie si les cafards reviennent ?', a: 'Pendant **un an**, si des blattes réapparaissent dans les pièces traitées, nous revenons constater et retraiter. Nous recherchons aussi la cause : logement voisin, oothèques écloses, aliments accessibles. Il suffit de nous prévenir rapidement et d’avoir suivi les consignes laissées après le passage.' },
    { q: 'Les remèdes de grand-mère, bicarbonate ou acide borique, suffisent-ils ?', a: 'Ils peuvent aider à surveiller un tout début de problème, mais ils agissent lentement, sur une partie des adultes, et pas du tout sur les œufs. Face à une colonie déjà installée, ils font perdre du temps ([remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Des cafards dans la chambre d’un enfant : que faut-il faire ?', a: 'Ne laissez ni nourriture ni boisson dans la chambre, éloignez le lit du mur et appelez-nous : une blatte loin de la cuisine peut trahir une colonie déjà grande ou une gaine qui relie les pièces. Nous traitons tout le logement, pas seulement la chambre ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
    { q: 'Intervenez-vous dans les communes voisines du Kremlin-Bicêtre ?', a: 'Oui, notamment dans celles qui touchent la ville : [Gentilly](/cafards/gentilly), [Villejuif](/cafards/villejuif), [Ivry-sur-Seine](/cafards/ivry-sur-seine) et le [13e arrondissement de Paris](/cafards/paris-13), de l’autre côté de la porte d’Italie. Nous intervenons dans l’ensemble du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment vous contacter pour des cafards au Kremlin-Bicêtre, même en urgence ?', a: 'Par téléphone au **07 68 07 72 19**, ou par WhatsApp avec une photo. L’équipe travaille tous les jours, en soirée comme le week-end, sans majoration. Une **urgence** (cuisine professionnelle avant contrôle, tout-petit à la maison, blattes de jour) passe devant.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    wiki('Le Kremlin-Bicêtre', 'géologie, logement, transports, histoire, hôpital'),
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
      titre: 'Traitement des cafards au Kremlin-Bicêtre (94270) : 7 informations utiles',
      points: [
        '**Tarif écrit avant le passage** : un T1 ou un T2 démarre à 120 € TTC ; pavillon, grand logement ou commerce sur devis gratuit ([tarifs](/tarifs/cafards)).',
        '**Germanique en appartement**, orientale dans les pavillons et les caves : on identifie avant de traiter.',
        '**Ville de locataires** : en logement social ou en location, le bailleur doit fournir un logement exempt de nuisibles (loi de 1989, article 6).',
        '**Gel appât** d’abord, **pulvérisation ciblée** si nécessaire, **vapeur sèche** sans produit dans les zones alimentaires.',
        '**Garantie un an** et attestation pour le bailleur, le syndic ou un contrôle d’hygiène.',
        '**Parties communes** (gaines, caves, vide-ordures) : à traiter par le bailleur ou le syndic, en même temps que les logements.',
        '**7 jours sur 7**, soirs et week-ends, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Les données citées ici (dimensions des espèces, œufs par capsule, rythme de reproduction, efficacité du gel) proviennent d’universités, de Wikipédia et de textes officiels. Pour approfondir : notre page [cafards et blattes en Île-de-France](/services/cafards-blattes) et l’article sur le [petit cafard marron clair](/blog/petit-cafard-marron-clair).',
    interventionNote: 'Des photos de cuisines après traitement, envoyées par nos clients, sont plus bas. Avant de nous écrire, vérifiez qu’il s’agit bien d’une blatte avec notre guide des [insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Quelle méthode de traitement des cafards au Kremlin-Bicêtre ?',
      intro: 'Un studio d’étudiant, un appartement en logement social, un pavillon avec cave et un restaurant de l’avenue n’appellent pas la même réponse. Le technicien choisit après avoir vu les lieux, et vous explique pourquoi.',
      items: [
        { t: 'Gel appât professionnel', x: 'Déposé en petits points dans les charnières, sous l’évier et derrière les appareils, il est consommé puis rapporté dans les cachettes, où il atteint d’autres blattes. L’université de Californie le juge plus performant que les pulvérisations.' },
        { t: 'Pulvérisation ciblée', x: 'Quand la colonie est importante ou nichée dans une gaine ou une cave, un technicien **Certibiocide** applique un insecticide professionnel rémanent au fond des fentes et le long des plinthes, en évitant toujours les plans de préparation.' },
        { t: 'Vapeur sèche', x: 'Une vapeur très chaude et peu humide qui tue adultes et œufs dans les joints et les recoins, sans produit : adaptée aux cuisines collectives et aux foyers avec de jeunes enfants.' },
        { t: 'Colmatage', x: 'Passages de tuyaux, coffrages, fissures de cave : nous repérons les accès et vous indiquons comment les fermer, pour que les blattes du voisin ou du sous-sol ne reviennent pas.' },
        { t: 'Ce qu’il ne faut pas faire', x: 'Bombes et fumigènes du commerce : ils dispersent les blattes, n’atteignent pas les oothèques et rendent le gel moins attractif. En immeuble, ils aggravent la situation chez les voisins.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation au Kremlin-Bicêtre : 6 engagements',
      items: [
        { t: 'Un prix donné avant de venir', x: 'Devis gratuit sur photo, à partir de 120 € TTC pour un T1 ou un T2, sans surprise le jour du passage.' },
        { t: 'Le bon diagnostic', x: 'Germanique ou orientale, cuisine ou cave : nous identifions avant de traiter, parce que l’endroit à traiter en dépend.' },
        { t: 'L’habitude des logements collectifs', x: 'Gaines, colonnes, vide-ordures : nous savons où chercher dans un immeuble dense et comment en parler au bailleur.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du **Certibiocide**, ils utilisent des produits autorisés, hors de portée des enfants et des animaux.' },
        { t: 'Une attestation solide', x: 'Elle décrit l’espèce, les pièces traitées et les accès repérés : un appui concret pour un locataire face à son bailleur.' },
        { t: 'Une équipe proche', x: 'Depuis Saint-Maurice, nous revenons facilement au Kremlin-Bicêtre pour un contrôle ou un retour sous garantie.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue au Kremlin-Bicêtre : à faire et à éviter',
      faire: [
        'Placer **farine, céréales, biscuits et croquettes** dans des boîtes fermées.',
        'Ne laisser **aucune vaisselle** dans l’évier la nuit et essuyer le plan de travail.',
        'Fermer et descendre la **poubelle** chaque jour.',
        'Prévenir le **gardien** ou le bailleur si vous êtes en logement collectif.',
        'Photographier l’insecte, des **crottes** ou une capsule d’œufs pour le devis.',
      ],
      eviter: [
        'Les **bombes** et **fumigènes**, qui dispersent les blattes chez les voisins.',
        'Lessiver le dessous d’évier et les plinthes **juste avant** notre passage.',
        'Conserver des **cartons** de livraison dans la cuisine ou à la cave.',
        'Emporter un appareil infesté **chez quelqu’un d’autre**.',
        'Attendre que le **froid** règle le problème : l’immeuble est chauffé.',
      ],
      note: 'Pour reconnaître ce que vous voyez sur un mur ou une plinthe : [bébé cafard, comment le reconnaître](/blog/bebe-cafard-reconnaitre).',
    },
    tarifsIntro: 'Au Kremlin-Bicêtre, le prix d’un traitement anti-cafards dépend de la surface, de l’espèce, du nombre de pièces touchées et de la présence d’une cave à traiter. Il est donné par écrit avant le déplacement.',
    garantie: {
      titre: 'Cafards revenus au Kremlin-Bicêtre ? Comment fonctionne notre garantie',
      paras: [
        'Une réapparition a une cause précise. Dans une ville aussi dense, nous la cherchons d’abord dans un **logement voisin** non traité, une **gaine** ou un **vide-ordures** infesté ; ailleurs, il peut s’agir d’oothèques qui ont éclos après le passage, d’aliments laissés à l’air libre ou d’un appât recouvert d’un produit du commerce.',
        'Douze mois durant, des blattes revues dans les pièces traitées déclenchent notre retour : constat, recherche de la source, nouveau traitement. Et si la colonie vient d’ailleurs que de chez vous, notre rapport sert à réclamer au bailleur ou au syndic une action sur toute la colonne ou toute la résidence.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces et bailleurs du Kremlin-Bicêtre : la lutte anti-cafards organisée',
      intro: 'Pour toute entreprise qui manipule des denrées, le règlement européen 852/2004 rend obligatoire une lutte organisée contre les nuisibles. Nous la bâtissons avec vous, sans gêner votre activité.',
      items: [
        { t: 'Restaurants et snacks de l’avenue', x: 'Cuisine, plonge, chambres froides, réserves : passages hors service, plan de lutte, registre et attestation pour les contrôles.' },
        { t: 'Commerces alimentaires', x: 'Épiceries, boulangeries, traiteurs : contrôle des livraisons, gel dans les zones chaudes, calendrier de visites sur mesure.' },
        { t: 'Bailleurs et syndics', x: 'Traitement par cage d’escalier ou par colonne, caves, locaux à déchets et vide-ordures compris, avec un compte rendu par logement.' },
        { t: 'Établissements recevant du public', x: 'Cantines, crèches, foyers et résidences étudiantes : interventions hors des heures d’accueil, méthodes adaptées aux zones sensibles.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des cafards au Kremlin-Bicêtre après le traitement',
      items: [
        { t: 'L’humidité', x: 'Réparez les fuites, essuyez l’évier le soir et gardez en eau les siphons de cave peu utilisés : sans eau, les blattes ne tiennent pas.' },
        { t: 'Les aliments', x: 'Contenants hermétiques, gamelle rangée la nuit, miettes ramassées sous le grille-pain et autour des plaques.' },
        { t: 'Les accès', x: 'Un joint de mastic autour des tuyaux et dans les fissures coupe la route des blattes venues du voisin ou de la cave.' },
        { t: 'Le stockage', x: 'Pas de cartons accumulés : ils gardent chaleur et humidité, et les femelles y fixent leurs oothèques.' },
        { t: 'La surveillance', x: 'Deux ou trois plaques engluées, placées derrière le frigo et sous l’évier comme le préconise l’université du Kentucky, révèlent tout retour avant qu’il ne prenne de l’ampleur.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards au Kremlin-Bicêtre (94270) : votre exterminateur 7 jours sur 7',
      paras: [
        'Inspection d’hygiène annoncée dans un restaurant, cafards visibles en pleine lumière, bébé ou personne asthmatique dans le logement : ce sont les **urgences** que nous faisons passer avant le reste, week-end compris.',
        'Un message WhatsApp avec une photo, ou un coup de fil au **07 68 07 72 19**, et vous connaissez le tarif ainsi que l’heure de passage. Notre **exterminateur de cafards** part de Saint-Maurice équipé pour tout faire en une fois : appâts, pulvérisateur et appareil à vapeur.',
      ],
    },
    mairieNote: 'Gaines, caves ou vide-ordures envahis au Kremlin-Bicêtre : prévenez d’abord par écrit le **bailleur** (ou le **syndic** en copropriété). Faute de réaction, et si la salubrité du bâtiment est atteinte, la mairie peut être sollicitée, car elle est chargée de faire appliquer les règles d’hygiène locales.',
  },
}
export default fiche
