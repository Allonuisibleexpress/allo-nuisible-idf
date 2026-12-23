// Cafards à Bussy-Saint-Georges (77600) : page écrite le 23/12/2026 pour la ville. Fil conducteur : une ville récente, des clés qui changent de main, les idées reçues sur le neuf.
// Faits : geo.api.gouv.fr (77058), Insee RP 2023 et hôtels, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/bussy-saint-georges.txt).
// Écartés par prudence : lieux de culte et fêtes culturelles, entreprises nommées des parcs d’activités, parkings et caves supposés, chiffres de population de l’article.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('77058', 'Bussy-Saint-Georges')
const INSEE = { label: 'Insee, dossier complet, Bussy-Saint-Georges (77058) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77058' }
const WIKI_BUSSY = wiki('Bussy-Saint-Georges', 'ville nouvelle, parcs d’activités, ru de la Brosse, patrimoine')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: '« Mais l’immeuble est récent ! » La phrase revient dès que l’on parle de cafards à Bussy-Saint-Georges. Un bâtiment jeune n’a pas de passé, c’est vrai ; ses habitants, eux, arrivent avec leurs cartons, leur four et leur réfrigérateur. Nous cherchons donc moins l’âge des murs que la date des dernières clés remises.',
  societe: {
    titre: 'Société de désinsectisation à Bussy-Saint-Georges (77600) : les cafards d’une ville qui emménage',
    paras: [
      'En 1982, on comptait ici **163 résidences principales**. L’Insee en recense **11 504** en 2023, pour 27 498 habitants. Plus de neuf sur dix, parmi celles achevées avant 2021, l’ont été à partir de 1991 : 6 435 jusqu’en 2005, 3 534 ensuite. Une ville presque entière s’est donc meublée en une génération. Chaque porte neuve a vu passer un camion, puis un autre, et c’est cette circulation qui nous intéresse.',
      'Devant une blatte, notre **société de désinsectisation** remonte le calendrier : depuis quand habitez-vous là, qu’avez-vous apporté, qu’avez-vous acheté d’occasion, qui a quitté le palier récemment ? Trois dates bien placées réduisent la recherche à deux ou trois objets. Le **traitement** peut alors rester précis, sans arroser un appartement qui n’a rien demandé.',
      'Depuis notre base de **Saint-Maurice**, nous venons à Bussy tous les jours, soirs et week-ends compris, au même tarif. Les cartons transportent d’autres passagers : lisez au besoin nos pages [punaises de lit à Bussy-Saint-Georges](/punaises-de-lit/bussy-saint-georges), [acariens à Bussy-Saint-Georges](/acariens/bussy-saint-georges), [puces à Bussy-Saint-Georges](/puces/bussy-saint-georges) et [souris à Bussy-Saint-Georges](/souris/bussy-saint-georges).',
    ],
  },
  chiffres: [
    { valeur: '41,3 %', texte: 'des ménages buxangeorgiens vivent dans leur logement depuis moins de cinq ans. Un emménagement n’apporte pas forcément de cafards, mais il offre une date à partir de laquelle chercher.', source: INSEE },
    { valeur: '72,7 %', texte: 'des logements sont des appartements, soit 9 006. Quand une blatte apparaît, la question du voisin mitoyen se pose donc vite.', source: INSEE },
    { valeur: '434 chambres', texte: 'dans les 4 hôtels de la commune. Un hôtel voit passer des bagages chaque jour : la surveillance y vaut mieux que la réaction.', source: INSEE },
    { valeur: '30 000', texte: 'descendants et plus en un an, c’est le potentiel théorique d’une seule blatte germanique femelle. Un passager suffit, si personne ne regarde.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'De la gare au parc Gustave-Eiffel : cinq façons d’introduire un cafard à Bussy-Saint-Georges',
    intro: 'Nous n’avons pas découpé la ville selon ses frontières officielles, mais selon ce qui y entre : des voyageurs, des meubles, des courses, des palettes, des trouvailles de brocante. À chaque arrivée son contrôle.',
    zones: [
      {
        nom: 'La gare et le centre : ce qui arrive avec les voyageurs',
        texte: 'Le hall vitré du **RER A** déverse ses habitants entre commerces et résidences. Un sac de travail connaît un bureau, un restaurant, une salle de sport. Il finit sur une chaise de cuisine. Prenez l’habitude de le poser sur un crochet, loin du plan de travail, et de rincer la boîte du déjeuner en arrivant. Dans un immeuble avec boutique au pied, nous ajoutons un piège à l’endroit où les tuyaux traversent le plancher.',
        photo: photoVille('bussy-saint-georges', 'gare.jpg', 'Le hall vitré de la gare RER A de Bussy-Saint-Georges', 'La **gare du RER A** : un crochet pour le sac de travail vaut mieux qu’une chaise de cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Bussy_Saint_Georges_-_Bussy-Saint-Georges_(FR77)_-_2024-07-20_-_3.jpg'),
      },
      {
        nom: 'Les résidences de la ville nouvelle : ce qui arrive en camion',
        texte: 'Promenades dallées, balcons, façades claires : les résidences buxangeorgiennes se ressemblent, leurs occupants tournent. Le jour d’un emménagement, laissez l’électroménager dans l’entrée une dizaine de minutes. Appareil débranché, éclairez la grille arrière et le moteur, puis inspectez les joints. Des grains noirs ou une mue ? L’appareil ne va pas plus loin, et vous nous envoyez la photo.',
        photo: photoVille('bussy-saint-georges', 'promenade-oiseraie.jpg', 'Promenade dallée entre des arbres et une résidence blanche à balcons, à Bussy-Saint-Georges', 'Une **résidence à balcons** : le bon contrôle a lieu dans l’entrée, avant que le réfrigérateur ne trouve sa place.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Oiseraie_-_Bussy-Saint-Georges_(FR77)_-_2025-08-01_-_1.jpg'),
      },
      {
        nom: 'Les maisons de ville : ce qui arrive avec les courses',
        texte: 'Bussy compte **3 280 maisons**, un peu plus d’un quart des logements. Dans une allée où les façades se touchent, on se prête l’appareil à raclette, la glacière, la table pliante. On stocke aussi. Regardez le cellier comme un quai de réception : ce qui vient d’entrer reste à part jusqu’au déballage. Si deux maisons voisines voient des insectes la même semaine, l’objet partagé est un suspect plus sérieux que le mur.',
        photo: photoVille('bussy-saint-georges', 'allee-ifs.jpg', 'Allée entre deux maisons de ville beiges, bordée d’une haie de laurier et d’une haie fleurie, à Bussy-Saint-Georges', 'Des **maisons de ville** : l’appareil que l’on se prête mérite un coup de lampe au retour.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Ifs_-_Bussy-Saint-Georges_(FR77)_-_2025-07-31_-_1.jpg'),
      },
      {
        nom: 'Le vieux village : ce qui était là avant',
        texte: 'Autour de l’**église Saint-Georges**, de la tour et de la ferme de Roquemont subsiste le village d’avant la ville nouvelle. Les logements terminés avant 1919 sont rares, **105 résidences principales** dans toute la commune. Pour ces adresses-là, nous changeons de grille de lecture : évacuations reprises, cave éventuelle, mur épais percé pour une cuisine. Nous demandons à voir ce qui existe, sans supposer que tout soit resté d’époque.',
        photo: photoVille('bussy-saint-georges', 'eglise-saint-georges-flanc.jpg', 'L’église Saint-Georges de Bussy-Saint-Georges vue de la rue, avec son porche et les grands arbres le long de sa nef', 'L’**église Saint-Georges** : au vieux village, l’enquête porte sur les tuyaux ajoutés plutôt que sur le dernier déménagement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Georges_Bussy_St_Georges_1.jpg'),
      },
      {
        nom: 'Les parcs d’activités, au sud : ce qui arrive sur palette',
        texte: 'Les parcs **Gustave-Eiffel** et **Léonard-de-Vinci** bordent l’autoroute A4. Dans un bâtiment d’activité, la zone la plus exposée n’est pas toujours la plus grande : un coin repas de six chaises suffit à nourrir des blattes, quand des milliers de mètres carrés de rayonnages ne leur offrent rien. Nous partons donc du micro-ondes et des vestiaires, puis nous remontons vers le quai et la zone où l’on défait les emballages.',
        photo: photoVille('bussy-saint-georges', 'vue-aerienne-2006.jpg', 'Vue aérienne de Bussy-Saint-Georges en 2006, quartiers d’habitat, zones d’activités et champs', 'Bussy **vue du ciel en 2006** : entre habitat et zones d’activités, les palettes et les cartons circulent autant que les gens.', 'Vertounoir', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bussy-st-Georges_2006.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Passagers clandestins : les quatre visages du cafard à connaître avant d’ouvrir un carton à Bussy-Saint-Georges',
    intro: 'Un déballage est le meilleur moment pour repérer une blatte : la lumière est allumée, les objets sont en main. Encore faut-il savoir quoi chercher. Voici ce que vous pourriez trouver, et à quel endroit de l’objet.',
    items: [
      {
        nom: 'Dans le moteur : la germanique adulte',
        texte: 'Un insecte brun clair de **13 à 16 mm**, reconnaissable à ses deux bandes sombres derrière la tête. Elle adopte les appareils tièdes : réfrigérateur, cafetière, box, micro-ondes. Elle passe toute sa vie dans nos bâtiments chauffés. Un logement neuf lui convient aussi bien qu’un ancien, pourvu qu’elle y trouve à boire.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : elle voyage dans un moteur tiède et se moque de l’année de construction.' },
      },
      {
        nom: 'Près d’un tuyau : l’orientale',
        texte: 'Noire à marron foncé, **18 à 29 mm**, luisante. Elle n’arrive guère dans un carton de vaisselle ; elle est liée aux caves, aux égouts, aux canalisations. Si vous la trouvez dans un local technique ou un sous-sol, prévenez le syndic avant de nettoyer. Une seule photo avec le repère du local lui permettra de faire vérifier la bonne évacuation.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : elle désigne un local bas ou une évacuation, rarement un colis.' },
      },
      {
        nom: 'Dans un pli de carton : l’étui',
        texte: 'Une petite capsule brune, côtelée, d’environ **6 mm**. La femelle germanique la porte presque jusqu’à l’éclosion ; trouvée seule, elle peut donc être déjà vide. Ne la jetez pas trop vite : regardez si le bord est ouvert. Inspectez surtout les rabats et le dessous des caisses ([les oothèques en photos](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** encore accrochée à la femelle : isolée dans un rabat de carton, elle peut être vide.' },
      },
      {
        nom: 'Autour du colis : les nymphes',
        texte: 'Des points sombres de **3 mm** qui s’enfuient quand on soulève la caisse. Elles n’ont pas d’ailes et muent plusieurs fois avant d’être adultes ([du bébé à l’adulte](/blog/cycle-de-vie-cafard)). Plusieurs d’un coup ? Refermez, scotchez, sortez le colis sur le balcon ou dans un local fermé, puis passez l’aspirateur à l’endroit où il était posé.',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes** : si elles s’échappent d’un carton, on le referme avant de réfléchir.' },
      },
    ],
  },
  local: {
    titre: 'Immeuble récent et cafards : quatre idées reçues que l’on entend à Bussy-Saint-Georges',
    paras: [
      '**« C’est neuf, donc c’est étanche. »** À l’air peut-être, aux insectes non. Un bâtiment moderne est parcouru de fourreaux, de gaines et de colonnes, et l’on y perce encore pour la fibre, la hotte ou un lave-vaisselle. Un trou de la largeur d’un crayon derrière un meuble suffit. Bonne nouvelle, ces percements sont en général accessibles et se referment en quelques minutes, après le traitement.',
      '**« Si j’en ai, c’est que l’ancien locataire était sale. »** Rien ne permet de le dire. À Bussy, un locataire occupe son logement depuis **5,6 ans** en moyenne, un propriétaire depuis 11,8 ans (Insee, 2023). Les occupants se succèdent, chacun avec ses meubles. L’insecte a pu entrer avec vous, avec eux, ou avec le voisin du dessus. Cherchez la date, pas le coupable : le traitement est le même.',
      '**« Je vis seul, je cuisine peu, je ne risque rien. »** Un appartement calme peut très bien héberger une colonie. **4 033 ménages** de la commune ne comptent qu’une personne, soit 34,8 %. On y déjeune dehors, le sac-poubelle attend plusieurs jours, la machine à café reste branchée en permanence. Une blatte se contente de peu : quelques gouttes, un fond de tasse, un moteur chaud.',
      '**« Le logement était vide, il est forcément propre. »** Vide ne veut pas dire inhabité. La commune dénombre **570 logements vacants** et **321 résidences secondaires ou occasionnelles**, contre 68 en 2012 pour ces dernières. Avant d’installer vos affaires, posez deux pièges pendant deux nuits, un sous l’évier et un au pied de la gaine. Faites-le avant l’arrivée du camion, quand chaque recoin est encore visible.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Bussy-Saint-Georges (77600) : comme un état des lieux, mais pour les insectes',
    etapes: [
      { t: 'L’historique', x: 'Date d’entrée, travaux, appareils arrivés, première blatte vue. Nous remplissons cette ligne du temps avec vous, par téléphone ou par messages. Un **T1 ou un T2** se traite **dès 120 € TTC** ; les logements plus grands et les locaux professionnels reçoivent un devis gratuit ([consulter les tarifs](/tarifs/cafards)).' },
      { t: 'La visite pièce par pièce', x: 'Comme pour une remise de clés, nous avançons dans l’ordre et nous notons : sain, douteux, occupé. Cuisine, salle d’eau, placard technique, coin bureau. Nous éclairons devant vous, et vous voyez ce que nous voyons.' },
      { t: 'Le traitement des points occupés', x: '**Gel appât** dans les caissons et près des moteurs, **vapeur sèche** sur les joints et les socles. Une pulvérisation ciblée peut compléter, menée par un professionnel **Certibiocide**, si les insectes ont gagné un vide que l’appât n’atteint pas.' },
      { t: 'Le constat de sortie', x: 'Les pièges parlent. S’ils sont vides à la date prévue par le devis, nous fermons les percements et nous vous remettons une attestation. Elle précise les pièces traitées. Vous disposez ensuite d’une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Bussy-Saint-Georges (77600) : cinq histoires types de cartons et de clés',
    cas: [
      { t: 'Histoire type : le premier soir dans l’appartement', x: 'Imaginons un jeune couple, des caisses jusqu’au plafond et une blatte sur l’évier. Il est tard. Deux pièges, les cartons de vaisselle refermés, la nourriture au réfrigérateur. Le lendemain, nous trierions les caisses avec eux dans l’entrée. Si seul le four rapporté de l’ancien logement était touché, le traitement s’arrêterait à lui et la cuisine intégrée resterait intacte.' },
      { t: 'Histoire type : le propriétaire bailleur entre deux locataires', x: 'Le précédent occupant vient de rendre les clés, le suivant arrive dans quinze jours. L’appartement est vide, les plinthes sont accessibles : c’est la meilleure fenêtre possible. Nous inspecterions, traiterions si besoin, puis reviendrions selon le devis. L’attestation irait dans le dossier de location.' },
      { t: 'Histoire type : l’hôtel et le client matinal', x: 'Une cliente signale un insecte dans la salle d’eau à six heures. La réception la change de chambre et ferme la porte. On contrôlerait la pièce, ses deux voisines, puis celle qui se trouve au-dessous. Le chariot de ménage et l’office seraient ouverts eux aussi. À midi, la direction aurait un premier constat écrit.' },
      { t: 'Histoire type : la trouvaille de la brocante', x: 'Un petit meuble bar à prix d’ami, acheté en juin, installé au salon. Trois semaines après, des points noirs apparaissent sous le tiroir. Le meuble serait isolé et traité à la vapeur, le mur contrôlé. S’il n’y a rien ailleurs, l’affaire se terminerait là.' },
      { t: 'Histoire type : la salle de pause du parc d’activités', x: 'Huit personnes, un évier, deux micro-ondes, personne en charge du nettoyage du vendredi. Une salariée photographie une blatte sur la bouilloire. L’appât se placerait derrière les appareils, un samedi. Une règle affichée ferait le reste : rien d’ouvert dans les tiroirs, vaisselle lavée avant le week-end.' },
    ],
  },
  quiPaie: {
    titre: 'Entrée dans les lieux, bail en cours, copropriété : qui paie le traitement des cafards à Bussy-Saint-Georges ?',
    paras: [
      '**À l’entrée dans les lieux.** Si vous découvrez des blattes en vous installant, photographiez-les, datez, et faites compléter l’état des lieux ou envoyez un courrier sans attendre. La loi du 6 juillet 1989, à son article 6, prévoit que le bailleur remet un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Plus le signalement est proche de la remise des clés, plus la chronologie est claire.',
      '**En cours de bail.** L’obligation du bailleur demeure, mais l’origine peut se discuter. Bussy compte **5 333 ménages locataires**, 46,4 % du total (Insee, 2023), et chaque dossier a son histoire. Écrivez les faits, rien que les faits : où, quand, combien. L’**ADIL** vous indiquera gratuitement vos droits. En cas de blocage, un **conciliateur de justice** peut réunir les deux parties ; il facilite, il n’impose pas.',
      '**En copropriété.** Votre lot vous appartient, la gaine et les locaux partagés relèvent du **syndic**. Dans une résidence récente, demandez qu’il consulte les plans : ils montrent quels logements se partagent une même colonne. Les frais de désinsectisation des parties communes comptent parmi les charges que le bailleur peut récupérer sur son locataire, selon service-public.fr.',
    ],
  },
  faq: [
    { q: 'Un appartement neuf peut-il vraiment avoir des cafards ?', a: 'Oui. Une blatte germanique n’a besoin que de chaleur, d’eau et de quelques restes. Elle arrive dans un appareil, un colis ou par un logement voisin, et l’année du permis de construire n’y change rien. L’avantage d’un bâtiment récent se trouve ailleurs : les plans existent et les passages se repèrent plus facilement.' },
    { q: 'Comment éviter d’apporter des cafards en emménageant à Bussy-Saint-Georges ?', a: 'Commencez à l’ancien logement : laissez deux pièges près des appareils pendant la semaine des cartons. Utilisez des caisses neuves ou en plastique pour la vaisselle. À l’arrivée, ouvrez les cartons de cuisine en dernier et contrôlez réfrigérateur, four et cafetière dans l’entrée. Si un piège était positif, faites traiter avant le départ du camion.' },
    { q: 'Je visite un logement : quels indices de cafards regarder ?', a: 'Ouvrez le meuble sous l’évier, passez une lampe près du tuyau et regardez les charnières. Des grains noirs comme du poivre, une odeur lourde, des étuis bruns ou des boîtes d’appât oubliées doivent vous faire poser une question. Demandez simplement si un traitement a eu lieu et s’il existe une attestation.' },
    { q: 'Le constructeur est-il responsable si des cafards apparaissent dans une résidence récente ?', a: 'Non, pas automatiquement : une infestation vient d’insectes introduits, et rien ne prouve d’emblée un défaut du bâtiment. Si un percement a été mal refermé, montrez-le au syndic, qui dira vers qui se tourner. Pour une question de garantie de construction, prenez conseil auprès de l’ADIL plutôt que de vous fier à une entreprise de traitement.' },
    { q: 'Combien faut-il prévoir pour un studio près de la gare RER ?', a: 'À partir de **120 € TTC**, comme pour tout T1 ou T2. Le devis gratuit énumère ce qui est compris. Un coin cuisine se traite rapidement, mais la gaine et le palier doivent parfois être contrôlés aussi. Détails et exemples sur la page [tarifs cafards](/tarifs/cafards).' },
    { q: 'Je rends mon appartement le mois prochain et j’ai vu des blattes, dois-je le dire ?', a: 'Oui, prévenez votre bailleur par écrit dès maintenant. Un traitement engagé avant la remise des clés laisse le temps au gel d’agir et évite une découverte le jour de la sortie. Pensez aussi à votre prochain logement : inspectez l’électroménager avant de le charger.' },
    { q: 'Les hôtels de Bussy doivent-ils fermer après un signalement ?', a: 'Non, pas pour un cas isolé pris à temps. La chambre concernée est bloquée, les pièces contiguës sont contrôlées, l’office aussi. Si une pulvérisation s’impose, la zone reste fermée jusqu’à l’heure indiquée. Conservez le constat, la fiche d’intervention et le suivi des pièges : ils parlent mieux qu’un communiqué.' },
    { q: 'J’achète d’occasion : quels objets demandent une vraie inspection ?', a: 'Tout ce qui chauffe ou possède un double fond : micro-ondes, machine à café, console de jeux, buffet de cuisine, petit réfrigérateur. Un livre ou une chaise se vérifient en dix secondes. Démontez ce qui se démonte sans outil, frappez doucement au-dessus d’un drap clair et regardez ce qui tombe.' },
    { q: 'Les étangs, le golf ou les champs autour de Bussy attirent-ils les cafards ?', a: 'Non pour la blatte germanique, qui ne vit pas dans les roseaux ni sur un green. Vous pouvez voir d’autres insectes en été, en particulier le soir. Avant de traiter la cuisine à cause d’une bête trouvée sur la terrasse, envoyez une photo : la réponse est gratuite et peut vous épargner une dépense.' },
    { q: 'Ma résidence a une seule gaine pour quatre logements : faut-il tous les traiter ?', a: 'Pas forcément tous, mais tous devraient être contrôlés. Des pièges placés dans chaque cuisine, relevés le même jour, montrent qui est touché. Le syndic peut alors commander un traitement pour les logements actifs et la gaine, et un simple suivi pour les autres.' },
    { q: 'Je pars six semaines : comment laisser mon appartement ?', a: 'Sans nourriture ouverte, avec un évier sec et des siphons remplis. Videz le réfrigérateur ou laissez-le en marche avec des boîtes fermées. Débranchez la cafetière et posez deux pièges datés. Si un ami passe, demandez-lui une photo des plaques. Une absence ne fait pas mourir une colonie installée.' },
    { q: 'La blatte trouvée dans mon parking annonce-t-elle une invasion ?', a: 'Pas à elle seule. Repérez l’endroit, l’heure et la proximité d’un avaloir ou d’un local à déchets. Une grosse blatte sombre oriente vers les évacuations, une petite claire vers un objet jeté récemment. Informez le gestionnaire : un relevé sur plusieurs nuits dira s’il faut agir ou seulement surveiller.' },
    { q: 'Les blattes peuvent-elles abîmer une cuisine équipée ou une box internet ?', a: 'Elles salissent surtout : déjections, mues, odeur. Dans un appareil électronique, leur présence gêne et peut encrasser les circuits. N’y vaporisez rien, vous causeriez davantage de dégâts. Débranchez, isolez l’objet dans un sac transparent et montrez-le-nous. S’il s’agit d’une box louée, prévenez aussi l’opérateur avant de la rendre.' },
    { q: 'Au bout de combien de jours le gel agit-il ?', a: 'Comptez une semaine ou plus avant une baisse nette, d’après l’université de Californie. Certaines blattes meurent plus tôt, d’autres n’ont pas encore croisé l’appât. Si vous emménagez dans l’intervalle, ne nettoyez pas les points posés et gardez les aliments en boîte.' },
    { q: 'Puis-je installer mes meubles juste après un traitement ?', a: 'Oui après un gel, en laissant accès aux endroits marqués. Après une pulvérisation, attendez l’heure de retour et aérez comme indiqué. Dans les deux cas, gardez dix centimètres entre le mur et les gros appareils jusqu’au contrôle. Le technicien pourra regarder derrière sans rien déplacer.' },
    { q: 'Les cafards peuvent-ils provoquer des allergies ?', a: 'Oui, leurs allergènes peuvent gêner des personnes sensibles et aggraver l’asthme. Ils proviennent notamment des déjections et des restes de mues, d’où l’intérêt d’un nettoyage humide une fois la colonie éliminée. Une gêne respiratoire se discute avec un médecin, pas avec un désinsectiseur.' },
    { q: 'Avez-vous une solution pour un restaurant du centre de Bussy ?', a: 'Oui : visite hors service, appâts dans les moteurs et les plinthes, pièges numérotés, registre à jour. Le règlement (CE) 852/2004 demande des procédures adaptées contre les nuisibles, et nos comptes rendus viennent les documenter. Un premier traitement permet ensuite de fixer un rythme de contrôle réaliste ([le plan nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    { q: 'Pouvez-vous venir en urgence avant mon déménagement ?', a: 'Oui, dans la limite des créneaux libres, que nous vous donnons au téléphone, week-end inclus. Annoncez la date du camion : elle fait partie de l’**urgence**. Selon le temps disponible, nous traiterons l’appareil suspect, la cuisine de départ ou les deux, et nous vous dirons franchement ce qui ne pourra pas être fini.' },
    { q: 'Vous déplacez-vous aussi dans les communes autour de Bussy-Saint-Georges ?', a: 'Oui : Bussy-Saint-Martin, Guermantes, Collégien, Ferrières-en-Brie, Jossigny ou Chanteloup-en-Brie, toutes limitrophes, se renseignent sur la page [cafards en Seine-et-Marne](/cafards/seine-et-marne). Un peu plus loin, sans frontière commune, nous avons des pages pour [Champs-sur-Marne](/cafards/champs-sur-marne), [Chelles](/cafards/chelles) et [Meaux](/cafards/meaux).' },
    { q: 'Que contient l’attestation remise à la fin ?', a: 'La date, l’adresse, les pièces traitées, la méthode et le nom de l’entreprise. Elle sert à un bailleur, à un syndic, à un hôtelier ou au prochain occupant. Elle constate un travail effectué et ne promet pas qu’aucun insecte n’entrera jamais : la garantie d’un an prend le relais pour la suite.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_BUSSY,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Bussy-Saint-Georges (77600) : la liste à glisser avec les clés',
      points: [
        '**Avant le camion** : deux pièges, deux nuits, dans le logement vide.',
        '**Dans l’entrée** : contrôle du four, du réfrigérateur et de la cafetière.',
        '**Sur le palier** : si le voisin en voit aussi, prévenez le syndic ensemble.',
        '**Dans le bail** : signalement écrit, daté, illustré.',
        '**Au devis** : dès 120 € TTC pour un T1 ou un T2, étude gratuite pour le reste ([tarifs](/tarifs/cafards)).',
        '**Après la pose** : au moins une semaine de patience, aucun aérosol.',
        '**Au dossier** : l’attestation et la garantie d’un an.',
      ],
    },
    barometre: 'Que sait-on des cafards à Bussy-Saint-Georges ? Leur biologie, oui ; leur nombre, non. Les pourcentages de cette page viennent du recensement et concernent les logements et leurs occupants. Une ville où l’on emménage n’est pas une ville infestée, et nous ne tirons aucune conclusion de ce genre.',
    interventionNote: 'Pour savoir à quoi ressemblent des traces dans un appareil ou derrière un caisson, parcourez les photos de nos interventions en Île-de-France, juste après. Vous pourrez comparer avec votre propre cuisine. La page [lutte contre les cafards et blattes](/services/cafards-blattes) présente le service dans son ensemble.',
    methodes: {
      titre: 'Meuble, mur, gaine, appareil : où agit chaque méthode anti-cafards à Bussy-Saint-Georges',
      intro: 'Une cuisine intégrée récente laisse peu de prises : tout est lisse, coffré, aligné. Il faut viser. Nous associons donc chaque technique à une cible, et non à une surface en mètres carrés.',
      items: [
        { t: 'Cible : l’appareil tiède', x: 'Gel en points minuscules sur le châssis, jamais sur un circuit. Les blattes viennent manger l’appât et retournent se cacher. L’UC IPM juge cette approche plus efficace que les pulvérisations.' },
        { t: 'Cible : le caisson de cuisine', x: 'Nous retirons la plinthe clipsée, nous éclairons le vide et les pieds de meuble. Un appât dans les angles, un piège au centre. La plinthe reprend sa place, le plan de travail reste libre.' },
        { t: 'Cible : l’objet que l’on veut garder', x: 'Un buffet en bois massif ou une table à roulettes supporte une **vapeur sèche** bien conduite. La chaleur atteint adultes, jeunes et œufs qu’elle touche. Elle ne laisse aucun effet durable, l’objet doit donc être replacé loin du foyer.' },
        { t: 'Cible : la gaine et le local commun', x: 'Avec l’accord du gestionnaire, un **insecticide professionnel** peut traiter une ligne ou un pied de colonne. Accès fermé, affichage, aération. Ce travail complète celui des logements, il ne le remplace pas.' },
        { t: 'Cible : le percement', x: 'Fibre, hotte, arrivée d’eau : chaque trou oublié est comblé après le dernier relevé. Une réparation nette, sans abîmer vos meubles, et photographiée pour le dossier.' },
      ],
    },
    pourquoi: {
      titre: 'Nouveaux arrivants, bailleurs, syndics de Bussy : six engagements que nous prenons',
      items: [
        { t: 'Reconstituer les dates', x: 'Une chronologie simple évite les soupçons entre voisins et raccourcit la recherche.' },
        { t: 'Dire quand il n’y a rien à faire', x: 'Si la photo montre un autre insecte, vous le savez aussitôt et vous gardez votre argent.' },
        { t: 'Rendre un dossier lisible', x: 'Pièces, méthode, relevés, photos : le futur locataire comme le conseil syndical doivent pouvoir comprendre sans nous appeler.' },
        { t: 'Employer des techniciens certifiés', x: 'Le **Certibiocide** est requis pour appliquer les insecticides professionnels, et nos applicateurs l’ont obtenu.' },
        { t: 'S’adapter au camion', x: 'Un logement encore vide se traite mieux. Donnez-nous la date d’entrée, nous chercherons un créneau avant, dimanche compris.' },
        { t: 'Rester joignables ensuite', x: 'Une question sur un piège ou un carton douteux ? Le même numéro répond après l’intervention.' },
      ],
    },
    attente: {
      titre: 'Cartons ouverts, cafards aperçus : que faire à Bussy-Saint-Georges avant notre arrivée ?',
      faire: [
        'Regrouper les **cartons de cuisine** au même endroit et les refermer.',
        'Noter la **date d’entrée** et la date de la première observation.',
        'Photographier l’**étiquette de l’appareil** suspect et son dos.',
        'Garder les **clés du placard technique** à portée de main.',
        'Mettre à part les **objets d’occasion** acquis récemment.',
      ],
      eviter: [
        'Déballer la **vaisselle** dans une cuisine infestée.',
        'Laisser un **meuble douteux** dans le hall de la résidence.',
        'Fixer les **derniers meubles** avant le diagnostic.',
        'Percer un **mur mitoyen** pour regarder derrière.',
        'Arracher les **joints neufs** à la recherche d’insectes.',
      ],
      note: 'Le tube de gel acheté en ligne n’a rien donné ? L’explication se trouve peut-être dans notre article [pourquoi le gel anti-cafard ne marche pas](/blog/gel-anti-cafard-ne-marche-pas).',
    },
    tarifsIntro: 'Un studio que l’on vient de louer, un cinq-pièces en copropriété, une rangée de chambres d’hôtel : le nombre de visites et de points d’appât varie du simple au multiple. Nous préférons chiffrer après avoir vu des images. Le devis, gratuit, indique les pièces traitées, les contrôles et ce que nous attendons de vous.',
    garantie: {
      titre: 'Garantie un an contre les cafards à Bussy-Saint-Georges : et si je déménage entre-temps ?',
      paras: [
        'La garantie porte sur le logement et sur la zone traitée pendant **douze mois**. Un retour de blattes à cet endroit déclenche une vérification, puis un nouveau **traitement** si le foyer d’origine est en cause. Quand vous quittez les lieux, laissez une copie de l’attestation : le prochain occupant saura ce qui a été fait, et à quelle date.',
        'Votre nouvelle adresse, elle, demande un nouveau regard. Un appareil sain au départ ne protège pas d’un voisin infesté. Appliquez la méthode des deux nuits et des deux pièges avant de tout installer. Si vous avez un doute, une photo envoyée au bon moment coûte moins cher qu’une cuisine entière à vider.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, commerces et Ehpad de Bussy : filtrer les cafards à la réception',
      intro: 'Valises, livraisons, distributeurs, repas pris sur place : dans un établissement, l’insecte entre par un flux. Nous repérons ce flux, puis nous installons un point de contrôle à l’endroit où il se concentre.',
      items: [
        { t: 'Flux de voyageurs : hôtels', x: 'Porte-bagages éloigné du lit, chariot inspecté chaque semaine, office sous pièges. Le veilleur de nuit reçoit la marche à suivre en cas de signalement.' },
        { t: 'Flux de marchandises : commerces et restaurants', x: 'Table de déballage, cartons évacués, réserve sur étagères ajourées. Les relevés documentent les procédures prévues par le règlement 852/2004.' },
        { t: 'Flux de salariés : bureaux et parcs d’activités', x: 'Vestiaires, coin café, casiers. Une personne désignée regarde les plaques le premier lundi du mois et nous envoie une photo en cas de prise.' },
        { t: 'Flux de repas : Ehpad et foyers', x: 'Plateaux, chariots chauffants, offices d’étage. Nous fixons un itinéraire et des heures avec l’équipe, en gardant les produits loin des résidents.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement récent sans cafards à Bussy-Saint-Georges : cinq moments pour vérifier',
      items: [
        { t: 'Quand vous recevez les clés', x: 'Une photo de chaque dessous de meuble, vide. Ces images serviront de point de comparaison le jour où un trou apparaîtra.' },
        { t: 'Quand un artisan perce', x: 'Fibre, climatisation, hotte : demandez que le tour du câble soit refermé avant son départ, et regardez vous-même.' },
        { t: 'Quand un voisin s’en va', x: 'Un palier plein de cartons est une bonne occasion de changer vos plaques collantes et de fermer le bas de votre porte.' },
        { t: 'Quand vous revenez de brocante', x: 'Un drap clair sur le sol de l’entrée, une lampe, trois minutes. L’objet n’entre au salon qu’après cet examen.' },
        { t: 'Quand vous rentrez de voyage', x: 'Valise dans la baignoire, linge directement en machine, poches vidées. Le sac lui-même passe la nuit loin de la cuisine.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Bussy-Saint-Georges (77600) : le camion est en bas, que décider ?',
      paras: [
        'Déchargez les chambres et le salon, gardez la cuisine pour la fin. Les caisses de vaisselle peuvent attendre dans le séjour, fermées au ruban adhésif. Un repas froid, un sac-poubelle descendu le soir, et la première nuit se passe. Vaporiser un produit sur des meubles que vous n’avez pas encore déballés ne ferait que compliquer la suite.',
        'Puis composez le **07 68 07 72 19**, même un dimanche. Notre **exterminateur** vous demandera l’état exact du logement : vide, à moitié meublé, occupé. Hôtel avec clients présents ou cuisine professionnelle, dites-le d’emblée. Nous fixons d’abord ce qui doit redevenir utilisable en priorité, et nous planifions ensuite le reste du traitement.',
      ],
    },
    mairieNote: 'La mairie de Bussy-Saint-Georges ne désinsectise pas les logements privés. Pour un appartement loué, tournez-vous vers le **bailleur** ; pour une gaine ou un local partagé, vers le **syndic** ; pour votre maison, vers une entreprise certifiée. Les services communaux peuvent en revanche recevoir un signalement si l’hygiène d’un immeuble entier se dégrade.',
  },
}

export default fiche
