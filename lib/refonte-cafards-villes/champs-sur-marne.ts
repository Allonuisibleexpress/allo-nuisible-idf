// Cafards à Champs-sur-Marne (77420) : page écrite le 23/12/2026 pour la ville. Fil conducteur : la surface (du studio d’une pièce au pavillon), et ce qu’elle change pour l’insecte.
// Faits : geo.api.gouv.fr (77083), Insee RP 2023 et hôtels, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/champs-sur-marne.txt).
// Écartés par prudence : crues et pompes anti-crue (rien à voir avec les blattes), nombre d’étudiants (chiffre absent), établissement de soins du campus.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('77083', 'Champs-sur-Marne')
const INSEE = { label: 'Insee, dossier complet, Champs-sur-Marne (77083) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77083' }
const WIKI_CHAMPS = wiki('Champs-sur-Marne', 'quartiers, Cité Descartes, résidence des Pyramides, ru de Nesles, gare de Noisy-Champs')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Neuf mètres carrés près du campus, quatre pièces au Luzard, un pavillon côté Marne : à Champs-sur-Marne, les logements n’ont pas du tout la même taille. Le cafard, lui, vit dans une fente. Ce qui change avec la surface, c’est l’endroit où il se cache, le nombre de personnes à prévenir et la façon de le traiter. Retrouvez ci-dessous la situation qui ressemble à la vôtre.',
  societe: {
    titre: 'Société de désinsectisation à Champs-sur-Marne (77420) : un traitement à la mesure du logement',
    paras: [
      'En 2012, Champs-sur-Marne comptait 1 046 résidences principales d’une seule pièce. En 2023, l’Insee en recense **1 877**, soit 16,2 % du total. À l’autre bout de l’échelle, **2 429 logements** ont cinq pièces ou plus. Entre les deux vivent des familles, des colocataires, des retraités, des chercheurs de passage. Leur appliquer la même recette contre les cafards n’aurait aucun sens.',
      'Notre **société de désinsectisation** commence donc par une question toute bête : combien de mètres séparent votre évier de votre lit ? Dans un studio, la réponse tient en deux pas et chaque geste compte, car on dort à côté du refuge. Dans une maison, il faut au contraire réduire le terrain de recherche, sinon on traite dix endroits où l’insecte n’a jamais mis une patte.',
      'Nous partons de **Saint-Maurice** et rejoignons Champs-sur-Marne tous les jours de la semaine, week-end compris, sans supplément le soir. Un autre petit occupant vous tracasse ? Voyez nos pages [punaises de lit à Champs-sur-Marne](/punaises-de-lit/champs-sur-marne), [fourmis à Champs-sur-Marne](/fourmis/champs-sur-marne), [souris à Champs-sur-Marne](/souris/champs-sur-marne) et [puces à Champs-sur-Marne](/puces/champs-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '1 877', texte: 'résidences principales d’une seule pièce à Champs-sur-Marne (16,2 %). Le chiffre décrit des logements, pas des insectes : il explique pourquoi nous préparons un protocole spécial studio.', source: INSEE },
    { valeur: '4 518 ménages', texte: 'ont emménagé depuis moins de cinq ans : 1 804 depuis moins de deux ans, 2 714 depuis deux à quatre ans. À chaque départ, un contrôle de cuisine prend quelques minutes.', source: INSEE },
    { valeur: '3 mm', texte: 'environ à la naissance pour une blatte germanique. Trois millimètres, c’est moins que deux pièces d’un euro empilées : aucune kitchenette n’est trop petite pour elle.', source: WIKI_GERMANIQUE },
    { valeur: '30 jours', texte: 'à peu près d’incubation pour un étui d’œufs de blatte germanique. Voilà pourquoi un placard vide d’insectes aujourd’hui mérite encore un piège le mois prochain.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Cafards à Champs-sur-Marne : cinq quartiers, du plus petit logement au plus grand terrain',
    intro: 'Le bois de Grâce, la ligne du RER A et l’autoroute A199 découpent la ville, au point que l’on s’y perd facilement. Nous avons donc classé les secteurs autrement : par type d’espace à inspecter, de la chambre meublée à la maison avec jardin.',
    zones: [
      {
        nom: 'La Cité Descartes : une pièce pour tout faire',
        texte: 'Université, grandes écoles, lycée, gare de **Noisy-Champs** : ce quartier récent vit au rythme des cours. Dans une chambre ou un studio meublé, la plaque, le réfrigérateur et le lit partagent la même pièce. Nous examinons d’abord le moteur du petit réfrigérateur, puis le dessous du meuble évier, enfin le bas de la gaine. Trois endroits, parfois à portée de bras. L’avantage du petit format : une fois les affaires rassemblées, le technicien peut tout voir sans rien supposer.',
        photo: photoVille('champs-sur-marne', 'cite-descartes.jpg', 'Les bâtiments universitaires de la Cité Descartes à Champs-sur-Marne', 'La **Cité Descartes** : près du campus, le petit réfrigérateur d’un studio est le premier appareil que nous éclairons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Descartes_-_Champs-sur-Marne_(FR77)_-_2025-01-15_-_1.jpg'),
      },
      {
        nom: 'Le Nesles et les Pyramides : des étages en gradins',
        texte: 'La résidence des **Pyramides**, bâtie de 1973 à 1975, doit son nom à la forme de ses immeubles. Une silhouette pareille interdit les raisonnements automatiques : le logement du dessous n’a pas forcément sa cuisine à l’aplomb de la vôtre. Avant de désigner un appartement voisin, nous demandons au syndic ou au gardien où passent les descentes d’eau. Le plan décide, pas l’habitude. Quand il manque, des pièges posés de part et d’autre du mur technique le remplacent assez bien.',
        photo: photoVille('champs-sur-marne', 'pyramides.jpg', 'Le rond-point des Pyramides à Champs-sur-Marne', 'Le **rond-point des Pyramides** : dans une résidence en gradins, on vérifie le tracé des conduites avant de sonner chez le voisin.', 'Thibault.taillandier', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Quartier_des_Pyramides,_Champs-sur-Marne,_France.jpg'),
      },
      {
        nom: 'Le Bois de Grâce : le trois-pièces de la ville nouvelle',
        texte: 'Ce fut l’un des tout premiers quartiers créés avec Marne-la-Vallée, vers 1980 à 1985. À l’échelle de la commune, **5 774 résidences principales** datent de 1971 à 1990, soit 52,4 % de celles construites avant 2021. Des cuisines de cet âge ont pu être refaites une fois, deux fois, ou jamais. Nous regardons si un ancien perçage est resté ouvert derrière un caisson neuf. Les étangs et les arbres, eux, ne sont pas en cause : la blatte des cuisines ne vit pas dehors.',
        photo: photoVille('champs-sur-marne', 'bois-grace.jpg', 'Un chemin de terre entre les arbres du bois de Grâce à Champs-sur-Marne', 'Le **bois de Grâce** : la promenade n’y est pour rien, l’enquête se mène derrière les meubles de cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bois_Gr%C3%A2ce_-_Champs-sur-Marne_%28FR77%29_-_2023-09-18_-_1.jpg'),
      },
      {
        nom: 'Le Luzard et Pablo-Picasso : l’immeuble compte plus que l’appartement',
        texte: 'Entre Noisiel, le centre et la Cité Descartes, le **Luzard** réunit surtout des immeubles collectifs ; sa plus grande partie se trouve d’ailleurs sur Noisiel. À côté, la vie de **Pablo-Picasso** tourne autour de sa place. Ici, la bonne unité de mesure n’est plus la pièce, c’est la cage d’escalier. Un traitement isolé pendant que trois autres foyers se taisent, et la colonie garde ses réserves. Nous conseillons un relevé par étage, transmis au bailleur en une seule fois.',
        photo: photoVille('champs-sur-marne', 'bois-luzard.jpg', 'Une allée sous une voûte de feuillage dans le bois du Luzard à Champs-sur-Marne', 'Le **bois du Luzard** : au pied des immeubles voisins, un relevé commun par étage vaut mieux que dix appels séparés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bois_Luzard_-_Champs-sur-Marne_%28FR77%29_-_2025-09-02_-_1.jpg'),
      },
      {
        nom: 'Les Bords de Marne et le Vieux Champs : une maison entière à trier',
        texte: 'La zone pavillonnaire des **Bords de Marne** a été bâtie surtout entre les deux guerres ; le **Vieux Champs** entoure l’église, la mairie et le château. La commune totalise **3 286 maisons**. Dans une maison, on ne traite pas tout : on élimine des pistes. Cuisine, buanderie, garage, dessous d’escalier reçoivent chacun un piège numéroté. Au bout de quelques nuits, deux numéros suffisent en général à raconter le parcours de l’insecte, et le reste de la maison est laissé tranquille.',
        photo: photoVille('champs-sur-marne', 'promenade-platanes.jpg', 'Route étroite sous une double rangée de grands platanes, entre une berge boisée et des maisons, à Champs-sur-Marne', 'Les **platanes du bord de Marne** : dans un pavillon, des pièges numérotés évitent de traiter des pièces pour rien.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_P%C3%A2tis_-_Champs-sur-Marne_(FR77)_-_2023-03-30_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle taille fait votre cafard ? Une règle graduée pour identifier les blattes à Champs-sur-Marne',
    intro: 'Posez une pièce de monnaie à côté de l’insecte et prenez la photo. La longueur, la couleur et la présence d’ailes suffisent déjà à écarter bien des erreurs. Voici les quatre repères, du plus courant dans une cuisine au plus minuscule.',
    items: [
      {
        nom: 'De 13 à 16 mm, brun clair : la blatte germanique adulte',
        texte: 'Deux traits sombres parallèles juste derrière la tête, des ailes couchées sur le dos, une course rapide dès que la lumière s’allume. Elle reste à l’intérieur, dans la cuisine, la salle de bains et l’électroménager. C’est elle que l’on retrouve dans une kitchenette, où tout ce qu’elle aime est réuni dans un seul meuble ([fiche du petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte : un centimètre et demi au plus, deux traits sombres, et une préférence pour les moteurs tièdes.' },
      },
      {
        nom: 'De 18 à 29 mm, presque noire : la blatte orientale',
        texte: 'Plus large, plus lourde, vernie comme une chaussure, elle marche au lieu de filer et ne sait pas voler. Elle vient des caves, des égouts, des canalisations. Dans une maison des Bords de Marne, on la surprendra en bas ; dans un immeuble, près d’un local technique ou d’une bonde. Sa présence ne dit rien de l’état de votre cuisine.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale**, presque deux fois plus longue : son terrain est le niveau bas, rarement le plan de travail.' },
      },
      {
        nom: 'Environ 6 mm, immobile : l’oothèque',
        texte: 'On dirait un haricot sec miniature. À l’intérieur, une trentaine d’œufs en moyenne, de 18 à 50 selon les cas. La femelle germanique garde cet étui accroché à elle presque jusqu’à l’éclosion ; en trouver un isolé signifie donc que les jeunes sont sortis, ou vont sortir. Glissez-le sous un ruban adhésif transparent, collez le tout sur une feuille et notez l’endroit.',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** encore portée par sa mère : dans un studio, on la cherche dans la rainure des joints de réfrigérateur.' },
      },
      {
        nom: 'Environ 3 mm, sombre, sans ailes : la toute jeune blatte',
        texte: 'À cette taille, on la confond avec une miette de café. Elle va pourtant grandir et muer plusieurs fois. En voir plusieurs au même endroit indique une naissance récente à très courte distance, information précieuse quand on hésite entre votre logement et celui d’à côté. Le déroulé complet figure dans notre article sur le [cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : une miette qui se déplace mérite une photo, même floue.' },
      },
    ],
  },
  local: {
    titre: 'Studio, colocation, famille, pavillon : ce que la surface change vraiment face aux cafards à Champs-sur-Marne',
    paras: [
      '**Dans une pièce unique**, l’insecte n’a pas à voyager. Il boit à l’évier, mange sous la plaque et dort derrière le réfrigérateur, le tout sur un mètre linéaire. L’occupant, lui, n’a pas de pièce de repli. D’où deux priorités : un traitement au gel, qui permet de rester chez soi, et une protection de la nourriture avant même notre arrivée. Une boîte à clapets et un sac fermé valent ici une armoire entière.',
      '**À plusieurs sous le même toit**, la difficulté n’est plus la place, c’est la parole. Champs-sur-Marne compte **323 ménages** de personnes sans lien de famille (Insee, 2023), sans parler des cuisines communes de résidences. Chacun a vu quelque chose et chacun pense que l’autre a prévenu. Une feuille sur le réfrigérateur, trois colonnes, date, heure, endroit : au bout d’une semaine, le doute a disparu et le propriétaire reçoit un message clair, signé de tous.',
      '**En famille**, l’enjeu est le stock. Goûters, céréales, croquettes, bouteilles en réserve : plus la cuisine nourrit de monde, plus elle offre de recoins. **3 188 couples avec enfants** et **1 678 familles monoparentales** vivent dans la commune. Nous ne demandons pas de vider l’appartement. Nous désignons les deux ou trois meubles à libérer, nous disons où poser leur contenu et combien de temps le laisser là.',
      '**Dans une maison**, l’espace joue contre vous. On voit une blatte dans la buanderie, on traite la buanderie, et le vrai refuge se trouve sous le lave-vaisselle, à l’autre bout du couloir. Prenez une semaine d’avance : un piège par point d’eau, un numéro sur chacun, une photo chaque dimanche. Quand le technicien arrive, il lit votre maison comme une carte et consacre son temps aux bonnes pièces.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Champs-sur-Marne (77420) : quatre étapes, dosées selon le nombre de pièces',
    etapes: [
      { t: 'Mesurer', x: 'Nombre de pièces, étage, emplacement des points d’eau, photo de l’insecte : un message WhatsApp suffit. Un T1 ou un T2 se traite **dès 120 € TTC** ; à partir de trois pièces, pour une maison, une résidence ou un restaurant, nous établissons un devis gratuit ([voir les tarifs cafards](/tarifs/cafards)).' },
      { t: 'Délimiter', x: 'Sur place, le technicien trace le périmètre habité par la colonie. Il ouvre, éclaire, soulève, et vous montre les points noirs, les mues, les étuis. Un studio se lit d’un seul regard ; un appartement familial demande de comparer cuisine et salle de bains ; un pavillon, de relire vos pièges.' },
      { t: 'Traiter', x: 'Le **gel appât** forme la base, déposé en gouttes minuscules au bord des cachettes. Selon les cas s’y ajoutent la **vapeur sèche** sur les joints et les charnières, ou une pulvérisation d’**insecticide professionnel** limitée à un vide précis, réalisée par un applicateur titulaire du **Certibiocide**.' },
      { t: 'Refermer', x: 'Les contrôles se font aux dates portées sur le devis. Lorsque les pièges ne prennent plus rien, nous colmatons le tour des tuyaux et les fentes utiles. L’attestation vous est remise pour le propriétaire, la résidence ou l’employeur, avec une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Champs-sur-Marne (77420) : cinq situations types, du plus petit au plus grand',
    cas: [
      { t: 'Situation type, une pièce : l’étudiante et le réfrigérateur de table', x: 'Imaginons un studio meublé. Des petits points bruns apparaissent sur la porte du réfrigérateur, posé sur une étagère. Le moteur est tiède, l’arrière poussiéreux, l’insecte ravi. Gel dans le caisson, vapeur sur les joints, provisions en boîtes. Le propriétaire, prévenu par écrit, valide le devis à distance.' },
      { t: 'Situation type, deux pièces : le couple qui travaille de nuit', x: 'Rentrant à cinq heures, il allume et surprend toujours trois blattes près de la cafetière. Le jour, personne ne voit rien. Leurs horaires sont une aide : ils savent exactement par quelle fente les insectes s’enfuient. Le technicien traite cette fente, puis la plinthe voisine, et laisse deux pièges témoins.' },
      { t: 'Situation type, quatre pièces : la colocation', x: 'Quatre étagères, quatre paquets de pâtes, une seule poubelle. L’infestation tient au meuble commun que personne ne vide. Une date est fixée, chacun range sa part, le meuble est traité en entier. La règle qui reste ensuite : un placard chacun, des bocaux partout, et la vaisselle avant minuit.' },
      { t: 'Situation type, un étage : trois voisins sur le même palier', x: 'Deux locataires signalent des cafards, le troisième assure n’avoir rien. Un piège posé chez lui, avec son accord, en capture un dès la première semaine. Le bailleur reçoit un seul document pour les trois logements et commande un traitement groupé, plus cohérent que trois passages à trois mois d’écart.' },
      { t: 'Situation type, un pavillon : la bête de la buanderie', x: 'Une grande blatte noire sort de sous le sèche-linge un soir de pluie. Six pièges numérotés sont posés ; seul celui de la bonde de sol se remplit. Remise en eau du siphon, traitement du bas des murs, grille ajustée. Les cinq autres pièces ne reçoivent aucun produit.' },
    ],
  },
  quiPaie: {
    titre: 'Logement étudiant, HLM, copropriété à Champs-sur-Marne : à qui revient le traitement des cafards ?',
    paras: [
      'La commune est davantage louée que possédée : **6 557 ménages locataires**, dont 3 049 dans un logement HLM loué vide, pour 4 832 propriétaires (Insee, 2023). La règle de départ ne dépend ni du loyer ni du nombre de pièces. Selon l’article 6 de la loi du 6 juillet 1989, le bailleur remet un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites**. Un occupant qui aurait laissé la situation se dégrader sans rien signaler s’expose toutefois à une discussion.',
      'Pour une chambre ou un studio, ouvrez d’abord votre contrat : bail, convention avec une résidence, colocation, le gestionnaire à prévenir n’est pas toujours le même. Écrivez-lui, datez, joignez les photos, gardez une copie. Si rien ne bouge, l’**ADIL** renseigne gratuitement sur le logement et un **conciliateur de justice** peut réunir les deux parties. Il aide à trouver un accord, il n’impose rien.',
      'En immeuble, la frontière est le mur technique. Chez vous, votre logement ; derrière, les parties communes, donc le **syndic** ou l’organisme gestionnaire. La désinsectisation de ces parties communes figure parmi les charges qu’un bailleur peut récupérer, précise service-public.fr. Un relevé par étage aide à montrer de quel côté se trouve le problème. Notre article sur les [cafards en appartement](/blog/cafards-appartement-causes-solutions) détaille ces échanges entre logements.',
    ],
  },
  faq: [
    { q: 'Je loge dans un studio près de la Cité Descartes : où chercher les cafards en premier ?', a: 'Derrière et sous le réfrigérateur, puis dans le meuble évier, puis autour de la plaque. Dans une pièce unique, ces trois points concentrent chaleur, eau et miettes. Faites le tour avec la lampe de votre téléphone, lumière éteinte depuis une heure. Si un insecte s’échappe, suivez-le des yeux : sa fente compte plus que lui.' },
    { q: 'Peut-on dormir dans son studio le soir du traitement ?', a: 'Oui, quand le traitement repose sur un gel posé hors de portée. Si une pulvérisation est nécessaire, le technicien vous indique combien de temps rester dehors et comment aérer ensuite. Nous choisissons la technique en sachant que vous n’avez pas d’autre pièce : dites-le-nous dès le premier message.' },
    { q: 'Les blattes grimpent-elles dans le lit quand il est à deux mètres de la cuisine ?', a: 'Cela peut arriver, car la distance est courte, mais le lit n’est pas leur refuge. Elles cherchent de l’eau et de la nourriture. Ne mangez pas sous la couette, éloignez le sommier du mur technique et lisez nos conseils sur le [cafard dans la chambre](/blog/cafard-dans-la-chambre). Des piqûres au réveil orientent plutôt vers une punaise de lit.' },
    { q: 'Combien coûte un traitement contre les cafards à Champs-sur-Marne ?', a: 'Nos interventions commencent à **120 € TTC pour un T1 ou un T2**. Au-delà, le nombre de points d’eau, l’accès aux gaines et l’ampleur de la colonie jouent sur le devis, toujours gratuit et remis avant l’intervention. Les explications sont rassemblées sur notre [page de tarifs](/tarifs/cafards).' },
    { q: 'Ma résidence a une cuisine commune par étage : qui doit réagir ?', a: 'Le gestionnaire de la résidence, puisque l’espace est partagé. Signalez-lui l’insecte par écrit, avec l’étage et une photo, idéalement à plusieurs. En attendant, ne laissez aucun aliment dans les placards collectifs et ne vaporisez rien : un aérosol enverrait les blattes vers les chambres.' },
    { q: 'La forme des immeubles des Pyramides complique-t-elle la recherche des cafards ?', a: 'Elle demande de vérifier au lieu de supposer. Dans un bâtiment en gradins, deux cuisines proches sur le plan peuvent dépendre de descentes d’eau différentes. Nous nous appuyons sur le plan du syndic quand il existe, sur des pièges dans le cas contraire. Le traitement lui-même reste identique.' },
    { q: 'Le ru de Nesles a été busé : peut-il amener des blattes dans les caves ?', a: 'Rien ne permet de l’affirmer. Ce ruisseau, invisible depuis l’urbanisation du quartier, ne dit rien de la présence d’insectes chez vous. La blatte orientale profite de n’importe quelle évacuation mal fermée. Contrôlez votre siphon, votre bonde et votre regard : voilà des points sur lesquels vous pouvez agir.' },
    { q: 'Je quitte mon studio fin juin : dois-je signaler des cafards vus une seule fois ?', a: 'Oui, et de préférence avant l’état des lieux. Un écrit daté montre votre bonne foi et laisse au propriétaire l’été pour faire contrôler. Inspectez aussi vos affaires : bouilloire, micro-ondes, multiprise, cartons de cours. Une blatte qui déménage avec vous repart à zéro dans la cuisine suivante.' },
    { q: 'Un micro-ondes acheté d’occasion à un autre étudiant peut-il en contenir ?', a: 'Oui. Un appareil qui chauffe, avec des grilles et des miettes, réunit de bonnes conditions. Regardez les fentes avec une lampe avant de payer, cherchez des grains noirs et une odeur grasse. En cas de doute, laissez-le sur le palier dans un sac fermé et envoyez-nous une image.' },
    { q: 'Dans mon trois-pièces du Bois de Grâce, seule la salle de bains est touchée : est-ce normal ?', a: 'Oui, c’est possible. Une salle de bains offre de l’eau, de la chaleur et un coffrage de baignoire que l’on n’ouvre jamais. L’insecte y trouve moins à manger, il rend donc visite à la cuisine la nuit. Nous inspectons les deux pièces ensemble. Voir aussi [salle de bains et canalisations](/blog/cafards-salle-de-bain-canalisations).' },
    { q: 'Le Luzard est à cheval sur Champs et Noisiel : intervenez-vous des deux côtés ?', a: 'Oui, la limite communale ne change rien pour nous. Donnez simplement l’adresse exacte et le nom du gestionnaire figurant sur vos quittances. Pour un bâtiment, nous proposons un relevé par cage d’escalier afin que le bailleur dispose d’une vue complète avant de décider.' },
    { q: 'J’ai un jardin près de la Marne : les cafards peuvent-ils venir de l’extérieur ?', a: 'La blatte germanique, non : elle vit dans les bâtiments. La blatte orientale, elle, se confond facilement avec un gros coléoptère du jardin, d’où l’intérêt d’une photo. Si c’est bien elle, nous vérifions les évacuations, le seuil du garage et la porte de cave avant d’envisager un traitement.' },
    { q: 'Combien de temps faut-il pour vider un petit logement de ses cafards ?', a: 'Comptez au moins sept jours avant une baisse nette avec le gel, d’après l’université de Californie, puis plusieurs semaines de surveillance. La surface réduite accélère l’inspection, pas le métabolisme de l’insecte. Les étuis présents doivent éclore et les jeunes rencontrer l’appât à leur tour.' },
    { q: 'Pourquoi le gel plutôt qu’une bombe dans neuf mètres carrés ?', a: 'Parce qu’une bombe répand son produit là où vous mangez et dormez, tout en chassant les insectes vers les fentes. L’appât, lui, est consommé par les blattes dans leur cachette, puis affecte la colonie. Il doit rester propre : aucun aérosol ni produit ménager à son contact.' },
    { q: 'Je suis allergique et je vis dans une seule pièce : que prévoir ?', a: 'Prévenez-nous avant la visite. Les blattes produisent des allergènes qui peuvent aggraver un asthme, et une surface réduite n’offre pas de zone de retrait. Nous donnerons la priorité au gel et à la vapeur, puis vous passerez l’aspirateur et un chiffon humide. Pour les symptômes, votre médecin reste le bon interlocuteur.' },
    { q: 'Un chat ou un hamster peut-il rester pendant l’intervention ?', a: 'Prévenez-nous à l’avance pour que nous adaptions l’emplacement des appâts. Le chat peut patienter dans une autre pièce ou chez un proche ; la cage du hamster s’éloigne de la cuisine. Un biocide se place toujours hors de portée des animaux, et le technicien vous montre chaque point posé.' },
    { q: 'Nous avons un local associatif avec un coin café : est-ce concerné ?', a: 'Oui, dès qu’il y a une cafetière, du sucre et une poubelle. Ces lieux ferment plusieurs jours de suite, ce qui laisse l’insecte tranquille. Un piège daté sous le meuble et une poubelle vidée avant chaque fermeture suffisent à surveiller. Au premier insecte, prévenez le gestionnaire du bâtiment.' },
    { q: 'Que faire en urgence si j’en vois dix d’un coup dans ma kitchenette ?', a: 'Éteignez la plaque, fermez la nourriture dans un sac noué, notez vers quelle fente les insectes partent, puis appelez le **07 68 07 72 19**. Ne déplacez pas le réfrigérateur : le refuge se disperserait. Précisez que vous vivez dans une pièce unique, nous en tiendrons compte pour classer l’**urgence**.' },
    { q: 'Quelles villes voisines de Champs-sur-Marne couvrez-vous pour les cafards ?', a: 'Sur l’autre rive de la Marne, [Chelles](/cafards/chelles) dispose de sa propre page. Plus au sud, sans être limitrophe, [Pontault-Combault](/cafards/pontault-combault) aussi. Pour Noisiel, Émerainville, Gournay-sur-Marne ou Noisy-le-Grand, un message suffit. La liste départementale se trouve sur [cafards en Seine-et-Marne](/cafards/seine-et-marne).' },
    { q: 'Quelles informations envoyer pour recevoir un devis sans visite ?', a: 'Le nombre de pièces, l’étage, une photo de l’insecte posé à côté d’une pièce de monnaie et une vue de la cuisine en entier. Indiquez aussi ce que vous avez déjà essayé. Tout passe par WhatsApp au **07 68 07 72 19**. La réponse est gratuite, y compris si l’insecte n’est pas un cafard.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_CHAMPS,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Champs-sur-Marne (77420) : l’essentiel, pièce par pièce comptée',
      points: [
        '**Une pièce** : réfrigérateur, évier, plaque, tout se contrôle en un quart d’heure avec une lampe.',
        '**Deux pièces** : même budget de départ, dès 120 € TTC ([barème cafards](/tarifs/cafards)).',
        '**Trois ou quatre pièces** : on compare cuisine et salle de bains, puis devis gratuit.',
        '**Une maison** : un piège numéroté par point d’eau avant de traiter quoi que ce soit.',
        '**Un étage entier** : un relevé commun, un seul courrier au bailleur ou au syndic.',
        '**Partout** : pas d’aérosol, du gel appât, une semaine au moins avant de juger.',
        '**À la fin du traitement** : passages refermés, attestation remise, garantie d’un an.',
      ],
    },
    barometre: 'Combien de studios infestés à Champs-sur-Marne ? À notre connaissance, personne ne publie ce chiffre, et nous ne l’inventerons pas. Les données ci-dessus viennent de l’Insee et décrivent la taille des logements ou la date d’arrivée des ménages. Pour la biologie de l’insecte, nos sources sont citées en bas de page.',
    interventionNote: 'Un appareil retourné, une charnière démontée, un joint soulevé : les images qui suivent, prises pendant nos interventions franciliennes, montrent ce qu’un occupant voit rarement. Pour le protocole complet, consultez [notre page cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Quel traitement anti-cafards pour quelle surface à Champs-sur-Marne ?',
      intro: 'Une technique efficace dans une chaufferie peut être une mauvaise idée au pied d’un lit. Voici nos cinq outils et l’échelle à laquelle chacun rend le meilleur service.',
      items: [
        { t: 'Le gel, du studio à l’immeuble', x: 'Il convient à toutes les tailles parce qu’il se dose goutte par goutte. L’UC IPM relève de meilleurs résultats qu’avec les pulvérisations. Seule condition : le poser contre le refuge, et non au milieu du plan de travail.' },
        { t: 'La vapeur, pour quelques mètres très occupés', x: 'Joints de réfrigérateur, rails de tiroirs, dessous de plaque. Elle tue ce qu’elle touche, œufs compris, sans laisser de protection derrière elle. Idéale dans une kitchenette, elle devient longue et peu rentable sur une maison entière.' },
        { t: 'La pulvérisation, pour un vide fermé', x: 'Gaine, soubassement, coffrage inaccessible. Dans une pièce où l’on dort, nous la réservons aux cas où le gel et la vapeur n’atteignent pas la colonie, et nous vous donnons par écrit l’heure de retour.' },
        { t: 'Les pièges, pour les grands volumes', x: 'Plus il y a de pièces, plus ils font gagner du temps. Un numéro, une date, un croquis : trois lignes au crayon qui évitent de traiter un salon où aucun insecte n’a jamais marché.' },
        { t: 'Le colmatage, dès que deux logements se touchent', x: 'Tour de tuyau, prise, passage de câble. Il intervient en dernier, une fois la colonie éteinte. Dans une location, nous décrivons le trou au propriétaire avant de le fermer.' },
      ],
    },
    pourquoi: {
      titre: 'Notre manière de traiter les cafards à Champs-sur-Marne, en six engagements concrets',
      items: [
        { t: 'Un prix lié à la taille', x: 'Le T1 et le T2 ont un tarif de départ connu. Les autres surfaces ont un devis, remis avant toute pose de produit.' },
        { t: 'Des horaires d’étudiant et de famille', x: 'Fin de journée, samedi, dimanche : le créneau se choisit après les cours ou après l’école, au même tarif.' },
        { t: 'Un sac, pas un déménagement', x: 'Nous listons les meubles à vider. Dans un petit logement, ce que le traitement oblige à déplacer tient dans une caisse posée sur le lit, protégé d’un drap.' },
        { t: 'Un document pour chaque interlocuteur', x: 'Attestation pour le bailleur, relevé par étage pour le syndic, consignes simples pour l’occupant.' },
        { t: 'Des applicateurs certifiés', x: 'Tous détiennent le **Certibiocide**. Ils savent aussi quand un produit n’a rien à faire dans une pièce.' },
        { t: 'Une réponse par écrit', x: 'Photo reçue, avis rendu sur WhatsApp. Pratique pour montrer la proposition de traitement à un parent garant ou à un propriétaire éloigné.' },
      ],
    },
    attente: {
      titre: 'Un petit logement, des cafards, un rendez-vous : que faire d’ici là à Champs-sur-Marne ?',
      faire: [
        'Rassembler toute la **nourriture ouverte** dans une seule boîte étanche.',
        'Prendre une photo du **dos du réfrigérateur**, avec le flash.',
        'Dégager **un mètre** devant l’évier et la plaque.',
        'Demander aux **colocataires** ce qu’ils ont vu, et quand.',
        'Retrouver le **nom du gestionnaire** sur la quittance ou le contrat.',
      ],
      eviter: [
        'Dormir avec une **assiette** au pied du lit.',
        'Changer le **réfrigérateur** de place.',
        'Vaporiser un **aérosol** dans une pièce sans aération.',
        'Prêter une **multiprise** ou une bouilloire à un voisin.',
        'Attendre les **vacances** en espérant que le froid règle tout.',
      ],
      note: 'Votre chambre est collée à la cuisine ? Quelques habitudes simples limitent les visites nocturnes, elles sont dans l’article [cafard dans la chambre](/blog/cafard-dans-la-chambre).',
    },
    tarifsIntro: 'On nous demande parfois un prix au mètre carré. Il n’aurait pas de sens : un studio très infesté demande plus de travail qu’un grand séjour intact. Nous comptons les points d’eau, les meubles à ouvrir et les logements concernés. Le premier niveau est connu, le reste fait l’objet d’un devis gratuit que vous pouvez montrer à votre propriétaire.',
    garantie: {
      titre: 'Un an de garantie cafards à Champs-sur-Marne, y compris si vous changez de colocataire',
      paras: [
        'La garantie porte sur les pièces traitées et sur l’espèce traitée, pendant **douze mois**. Si une blatte réapparaît, envoyez-nous sa photo et sa date. Nous comparons avec le croquis de la première visite, puis nous revenons chercher ce qui a pu subsister. L’attestation reste valable pour le logement, même si le nom sur la boîte aux lettres change.',
        'Si vous n’occupez un studio que quelques mois, transmettez ce document à votre successeur. Il saura quels passages ont été fermés et où un piège mérite d’être laissé. Un nouvel appareil, un meuble récupéré ou un studio voisin libéré peuvent expliquer une arrivée ultérieure : signalez-le-nous, la réponse sera plus rapide.',
      ],
    },
    pros: {
      titre: 'Restaurants, résidences et bureaux de Champs-sur-Marne : des cafards à surveiller à grande échelle',
      intro: 'Près d’un campus, une cuisine peut tourner à plein régime un midi de novembre et s’arrêter complètement en août. Le règlement (CE) 852/2004 demande aux exploitants alimentaires des procédures de maîtrise des nuisibles : elles doivent tenir compte de ces à-coups.',
      items: [
        { t: 'Restauration collective et cafétérias', x: 'Relevé des pièges avant chaque reprise, contrôle des chariots, de la plonge et des distributeurs. Un classeur unique pour les dates et les plans ([modèle de plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Résidences avec services', x: 'Visite des chambres entre deux occupants, cuisine commune suivie toute l’année, compte rendu par étage. La période creuse sert au traitement de fond et au rebouchage.' },
        { t: 'Hôtels', x: 'Contrôle discret de l’office et du local bagages, puis des chambres reliées à la même colonne lorsqu’un signalement le justifie.' },
        { t: 'Bureaux, foyers et Ehpad', x: 'Tisaneries, salles de réunion, cuisines d’unité : nous convenons des horaires avec le responsable et adaptons la technique aux personnes présentes.' },
      ],
    },
    prevention: {
      titre: 'Cinq habitudes contre les cafards qui ne prennent aucune place',
      items: [
        { t: 'Le bocal plutôt que le paquet', x: 'Pâtes, riz, céréales : trois bocaux empilés occupent moins d’espace que six sachets entamés, et aucun insecte n’y entre.' },
        { t: 'La lampe du dimanche', x: 'Dos du réfrigérateur, charnière du bas, siphon. Trente secondes par semaine, téléphone en main.' },
        { t: 'La poubelle à petite contenance', x: 'Dans un studio, un sac de dix litres se descend tous les jours. Un grand sac attend, et l’odeur attire.' },
        { t: 'L’appareil d’occasion en quarantaine', x: 'Deux nuits dans un sac fermé avec un piège collant. Si rien n’est pris, il peut rejoindre le plan de travail.' },
        { t: 'Le mot au voisin de palier', x: 'Prévenir n’accuse personne. Dans un immeuble, l’information voyage moins vite qu’une blatte, à vous d’inverser l’ordre.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Champs-sur-Marne (77420) : quand il n’y a pas d’autre pièce où aller',
      paras: [
        'Une chambre unique, un nourrisson dans un deux-pièces, une cantine qui rouvre lundi : l’**urgence** ne se mesure pas au nombre d’insectes, mais à l’absence de solution de repli. Protégez la nourriture, écartez le lit ou le berceau du mur de la cuisine, gardez une blatte sous un verre, puis appelez le **07 68 07 72 19**.',
        'L’**exterminateur** traite d’abord le mètre de meuble qui pose problème, afin que vous puissiez cuisiner et dormir dans de bonnes conditions. La recherche côté voisins, le courrier au gestionnaire et le rebouchage suivent dans un second temps. Nous répondons chaque jour, et l’appel du dimanche ne modifie pas le prix.',
      ],
    },
    mairieNote: 'Une blatte dans un logement privé ne relève pas des services de la commune : la demande part au **propriétaire**, à la **résidence** ou au **syndic**. Si un bâtiment se dégrade et que vos écrits restent sans réponse, la mairie de Champs-sur-Marne peut être informée d’un problème d’hygiène persistant.',
  },
}

export default fiche
