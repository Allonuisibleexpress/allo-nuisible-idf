// Fourmis à Montigny-le-Bretonneux (78180), refonte du 23/12/2026. Fil de la page : l’âge de la reine face à la durée d’occupation du
// logement (la colonie était-elle là avant vous ?). La page souris de la ville suit un autre fil (une ville nouvelle qui vieillit).
// Faits sur la ville : geo.api (78423 : 32 465 habitants, 10,70 km²), Insee RP 2023 (15 677 logements, 10 990 appartements, 4 407 maisons,
// ancienneté moyenne d’emménagement 14,0 ans, 17,9 pour les propriétaires et 8,9 pour les locataires, 1 571 ménages installés depuis
// moins de 2 ans, 55,6 % de propriétaires, 7 hôtels et 565 chambres) et article Wikipédia du dossier derat-blocs (quartiers, étang creusé
// en 1677-1678, Village, Manet, Sourderie, Plan de l’Église, terres marécageuses, climat, communes limitrophes).
// Limitrophe avec page fourmis : Trappes. Versailles est citée comme ville proche, pas comme voisine. Page /fourmis/yvelines absente.
// Écartés : sociétés installées au Pas du Lac, établissements scolaires nommés, « huit ou neuf quartiers » (l’article en annonce neuf et
// en décrit huit), part de logements sociaux (sources divergentes), fourmis dans un lieu nommé.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('78423', 'Montigny-le-Bretonneux')
const INSEE_MLB = { label: 'Insee, dossier complet, Montigny-le-Bretonneux (78423) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78423' }
const WIKI_VILLE = wiki('Montigny-le-Bretonneux', 'quartiers, gare et centre d’affaires, Village, Sourderie, Plan de l’Église, Manet, toponymie, climat, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Qui habite chez vous depuis le plus longtemps ? À Montigny-le-Bretonneux, un locataire est dans ses murs depuis neuf ans en moyenne, un propriétaire depuis dix-huit. Une reine de fourmi noire peut en vivre vingt. Il se peut donc qu’elle ait vu passer les anciens occupants avant vous. Notre travail consiste à mettre fin à son bail, sans démolir la terrasse.',
  societe: {
    titre: 'Société de désinsectisation à Montigny-le-Bretonneux (78180) : la reine était-elle là avant vous ?',
    paras: [
      'Les fourmis que vous voyez sont de passage. Celle qui compte ne se montre pas : elle pond, et tant qu’elle pond, la colonie remplace ses pertes. Dans la nature, une reine de fourmi noire des jardins vit environ vingt ans ; en laboratoire, le record atteint 28 ans et 8 mois. Tuer des ouvrières, c’est donc prendre rendez-vous pour le printemps suivant, puis pour celui d’après. Une **société de désinsectisation** sert à atteindre celle qui les remplace.',
      'Comparons avec les habitants. Montigny compte **32 465 habitants** et **15 677 logements** : **10 990 appartements** et **4 407 maisons**. Les ménages y sont installés depuis **14 ans** en moyenne (Insee, 2023). Cela signifie qu’un problème de fourmis peut être plus ancien que votre emménagement. Interroger le voisin, l’ancien occupant ou le gardien nous en apprend parfois davantage qu’une heure de recherche.',
      'Notre base se trouve à Saint-Maurice. Nos techniciens **Certibiocide** en partent tous les jours, y compris le soir et le week-end. Pour des insectes arrivés dans des cartons de déménagement, voyez aussi nos pages [cafards à Montigny-le-Bretonneux](/cafards/montigny-le-bretonneux) et [punaises de lit à Montigny-le-Bretonneux](/punaises-de-lit/montigny-le-bretonneux). Un logement que l’on découvre réserve quelques surprises, et toutes ne sont pas des fourmis.',
    ],
  },
  chiffres: [
    { valeur: '17,9 ans', texte: 'd’ancienneté moyenne pour un propriétaire de Montigny dans son logement, contre 8,9 ans pour un locataire (Insee, 2023). Une reine de fourmi noire, avec ses vingt ans environ, joue dans la même cour que les plus fidèles.', source: INSEE_MLB },
    { valeur: '1 571 ménages', texte: 'sont installés depuis moins de deux ans (Insee, 2023). Si vous en faites partie et que les fourmis étaient là au premier printemps, notez-le : la date a son importance vis-à-vis du bailleur ou du vendeur.', source: INSEE_MLB },
    { valeur: '28 ans et 8 mois', texte: 'pour la reine la plus âgée observée en laboratoire chez la fourmi noire des jardins. Attendre qu’elle meure de vieillesse n’est pas une stratégie.', source: WIKI_LASIUS },
    { valeur: 'Environ 19 mm', texte: 'pour une reine de fourmi charpentière. Si vous en croisez une, ailée ou non, à l’intérieur de la maison, photographiez-la : peu d’indices sont aussi utiles.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Montigny-le-Bretonneux : depuis quand, et sous quoi ? Cinq lieux pour enquêter',
    intro: 'Un village ancien à l’ouest, un centre de ville nouvelle au nord-est, des pavillons au sud : à Montigny, la date de construction change en quelques minutes de marche. Le sol, lui, était là avant tout le monde. Ces cinq lieux montrent quelles questions nous posons selon l’endroit. Ils ne disent rien d’une quelconque infestation.',
    zones: [
      {
        nom: 'La gare et ses immeubles de bureaux',
        texte: 'Le quartier Saint-Quentin rassemble la **gare**, des commerces et un centre d’affaires (Wikipédia). Dans un bureau, on sait rarement depuis quand une file circule : les équipes changent, les cloisons aussi. Nous demandons donc la mémoire du bâtiment au responsable technique. Une cuisine d’étage déplacée, une plante d’accueil arrivée au printemps, une gaine rouverte pendant des travaux : l’histoire des lieux oriente la recherche mieux qu’un plan.',
        photo: photoVille('montigny-le-bretonneux', 'gare.jpg', 'Les voies et les immeubles de bureaux de la gare de Saint-Quentin-en-Yvelines', 'La **gare** et ses bureaux : quand les occupants changent, c’est la mémoire du bâtiment qui aide à dater un problème de fourmis.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Saint-Quentin-en-Yvelines_2013_-_08.jpg'),
      },
      {
        nom: 'La Sourderie, autour de l’hôtel de ville',
        texte: 'C’est le quartier résidentiel **le plus peuplé** de la commune, et l’hôtel de ville s’y trouve (Wikipédia). Dans un collectif, une même gaine dessert des logements dont les occupants ne sont pas arrivés la même année. Le plus ancien du palier est un témoin précieux. S’il parle de « ces petites jaunes qu’on avait déjà vues », nous pensons à la fourmi pharaon et nous élargissons la visite au-delà de votre cuisine.',
        photo: photoVille('montigny-le-bretonneux', 'hotel-de-ville.jpg', 'L’hôtel de ville de Montigny-le-Bretonneux, sa façade de brique à piliers clairs, un mât et une large pelouse', 'L’**hôtel de ville**, à la Sourderie : dans un immeuble, le voisin installé depuis le plus longtemps aide à dater la colonie.', 'Egbpl', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montigny_le_Bx_Mairie.jpg'),
      },
      {
        nom: 'Le Village et le château de la Couldre',
        texte: 'Le plus vieux quartier de la ville garde l’église Saint-Martin, l’ancienne mairie et le **château de la Couldre** (Wikipédia). Une maison ancienne a connu plusieurs générations d’habitants, et peut-être plusieurs colonies. Nous regardons les réparations successives : un linteau remplacé, un seuil rehaussé, un enduit posé sur un joint creux. Là où deux époques se rencontrent, il reste parfois un vide, et une fourmi charpentière peut y trouver un bois que l’on croyait sain.',
        photo: photoVille('montigny-le-bretonneux', 'couldre.jpg', 'Le château de la Couldre à Montigny-le-Bretonneux, façade claire et toit d’ardoise derrière une grande pelouse bordée d’arbres', 'Le **château de la Couldre**, dans le plus vieux quartier : sur un bâti ancien, chaque réparation raconte une époque et laisse un joint à vérifier.', 'Egbpl', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montigny_le_Bx_Chateau.jpg'),
      },
      {
        nom: 'Le Manet, entre domaine et pavillons',
        texte: 'Au sud-ouest, le **Manet** associe un domaine ancien et un habitat surtout pavillonnaire (Wikipédia). Dans un jardin planté depuis longtemps, un nid peut occuper le pied d’une haie, le dessous d’une bordure, une vieille souche. Il a parfois l’âge de la terrasse. Nous ne cherchons pas à tout recenser. Une seule question nous intéresse : y en a-t-il un qui envoie ses ouvrières dans la maison, et par quelle ouverture ?',
        photo: photoVille('montigny-le-bretonneux', 'chateau-manet.jpg', 'Le château du Manet à Montigny-le-Bretonneux, sa façade rose et blanche, son toit d’ardoise à lucarnes et une pelouse', 'Le **château du Manet** : autour d’une maison, une fourmilière de jardin reste à sa place ; seule celle qui entre nous occupe.', 'LeLatiniste', 'CC0', 'https://commons.wikimedia.org/wiki/File:Domaine_du_Manet,_Montigny-le-Bretonneux.jpg'),
      },
      {
        nom: 'Haies et bordures, du côté du château d’eau',
        texte: 'Une haie de laurier au cordeau, une bande d’herbe, une bordure de béton : ce paysage se retrouve devant bien des pavillons. Au sud, le **Plan de l’Église** est un quartier exclusivement pavillonnaire (Wikipédia). Une haie plantée à la livraison d’une maison a grandi avec elle, et ses branches touchent peut-être le mur aujourd’hui. Reculez-la, conseille l’université de Californie. Vous retrouverez au passage le pied de façade, ses fissures, et la date à laquelle vous l’aviez regardé pour la dernière fois.',
        photo: photoVille('montigny-le-bretonneux', 'route-haies.jpg', 'Route courbe bordée d’une haie de laurier taillée et d’une pelouse, à Montigny-le-Bretonneux', 'Une **haie de laurier** près du château d’eau : chez vous, si elle touche le mur, elle peut servir de passerelle.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Route_devant_le_ch%C3%A2teau_d%27eau_R%C3%A9servoir_4500_de_Montigny-le-Bretonneux_le_19_avril_2015.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre reines possibles à Montigny-le-Bretonneux : portrait de famille',
    intro: 'Vous ne verrez sans doute jamais la reine, mais ses ouvrières vous renseignent sur elle. Leur taille, leur couleur et leur saison indiquent où elle loge et par quel moyen l’atteindre. Voici les quatre familles que nous cherchons à distinguer avant tout traitement.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'La longévité, c’est elle : environ vingt ans pour la reine, entourée de **5 000 à 15 000 individus** selon la saison. Ses ouvrières, brun noir, mesurent **3 à 5 mm**. La loge royale se trouve dans la terre, sous une dalle ou un muret, rarement dans la maison. Inutile de creuser pour la trouver. Les ouvrières connaissent le chemin, et l’appât qu’elles emportent finit dans la bonne chambre.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Montigny, sa reine peut être plus ancienne dans le quartier que vos voisins.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Une famille d’intérieur, jaune pâle, dont les ouvrières font **1,5 à 2,5 mm**. Elle vit toute l’année dans les bâtiments chauffés : immeubles, hôpitaux, résidences. Pour elle, la date de votre arrivée compte peu : c’est l’histoire de l’immeuble qu’il faut regarder. Le traitement se fait par appât, sans pulvérisation, et il concerne tous les logements où elle circule. Une photo en gros plan, avec une règle à côté, nous évite de la confondre avec un autre petit insecte clair.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une résidence de Montigny, son ancienneté se demande aux voisins de gaine.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La reine approche **19 mm**, les ouvrières vont de **7 à 15 mm**. Les ailées sortent surtout en mai et juin, parfois jusqu’en août. Une jeune reine a besoin d’un abri, et un bois humide ou déjà abîmé lui en offre un. De la sciure au pied d’un encadrement indique que des galeries se creusent. Agir tôt a ici un intérêt évident : on remplace une lame plutôt qu’un pan de bardage.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans un pavillon de Montigny, elle choisit un bois humide que le temps a déjà fatigué.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Celle-ci loge sous les pelouses, les dalles et les pavés. Petite et brun foncé, elle se fait oublier, sauf quand un peu de terre remonte entre deux carreaux de terrasse. Elle était probablement là avant le salon de jardin. Rien ne presse, tant qu’elle reste au sol dehors. Si elle franchit une porte-fenêtre, on traite le passage, puis on refait le joint.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : elle occupait la pelouse avant la terrasse, et peut y rester.' },
      },
    ],
  },
  local: {
    titre: 'Une ville récente sur un sol ancien : quatre repères pour dater vos fourmis à Montigny-le-Bretonneux',
    paras: [
      '**Le bâtiment a un âge, le sol aussi.** Les deux tiers des résidences principales, soit **9 755**, ont été achevés entre 1971 et 1990 (Insee, 2023). Des quartiers entiers sont sortis de terre en peu d’années. Les fourmis de jardin, elles, n’ont pas attendu les plans d’urbanisme. Un joint de seuil posé à cette époque a en revanche pu vieillir, et c’est ce genre de passage que nous cherchons, plutôt qu’un défaut de la ville nouvelle.',
      '**Le nom rappelle l’humidité.** « Bretonneux » dériverait d’un mot désignant un marécage, selon l’explication jugée la plus vraisemblable par l’article de Wikipédia. N’en concluez pas que votre charpente est en danger. Une terre fraîche ne creuse pas le bois. Ce qui compte se vérifie chez vous : un poteau planté sans protection, une gouttière qui déborde, une évacuation bouchée derrière la jardinière.',
      '**Le climat donne le signal.** Climat océanique altéré, hiver froid, printemps peu arrosé : la description vient de Météo-France, reprise par Wikipédia. Si la première file est apparue un printemps, l’extérieur est suspect. Si vous l’avez toujours vue, même à Noël, cherchons du côté du chauffage. Un simple calendrier annoté pendant quelques semaines remplace bien des hypothèses.',
      '**On arrive, on repart, elles restent.** Selon l’Insee, **4 733 ménages** étaient installés depuis moins de cinq ans en 2023. À chaque changement, la mémoire du logement se perd un peu. Un état des lieux qui mentionne « présence de fourmis dans la cuisine » vaut de l’or deux ans plus tard. On y pense rarement, et c’est dommage.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Montigny-le-Bretonneux (78180) : quatre temps pour atteindre la reine',
    etapes: [
      { t: 'Le passé', x: 'Depuis quand les voyez-vous ? Étaient-elles là à votre arrivée ? Qu’a-t-on déjà essayé ? Ces questions accompagnent la photo envoyée par WhatsApp ou l’appel au **07 68 07 72 19**. Vous recevez ensuite le prix : **dès 120 € TTC** en appartement, devis gratuit pour une maison, un bureau ou un hôtel. Voir la page [tarifs contre les fourmis](/tarifs/fourmis).' },
      { t: 'Le présent', x: 'Le technicien identifie l’espèce et suit les ouvrières jusqu’à l’endroit où elles quittent la pièce. Plinthe, baie, gaine, bardage : il cherche le passage actuel et les anciens, reconnaissables à un joint repris ou à une traînée de terre. Il vous montre ce qu’il trouve au fur et à mesure.' },
      { t: 'La reine', x: 'Il dépose un **gel appât professionnel** choisi pour cette fourmi. Les ouvrières le portent au nid et le partagent avec la reine : quand la ponte s’arrête, l’élimination de la colonie devient possible. Si la loge est accessible, dans un bois ou sous une dalle libre, un traitement ciblé s’y ajoute.' },
      { t: 'L’avenir', x: 'La baisse est en général visible sous **48 h**, et la fin de la colonie peut demander plusieurs semaines. Nous contrôlons, avec un nouveau passage si besoin, puis les accès sont calfeutrés. L’attestation datée rejoint les papiers du logement. Les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Montigny-le-Bretonneux (78180) : cinq situations types, cinq dates d’arrivée',
    cas: [
      { t: 'Arrivé en septembre, envahi en avril', x: 'Le logement semblait parfait à la visite, un jour d’automne. Au printemps, une file noire sort de sous la baie. La colonie vivait sans doute déjà dehors. Le traitement commence au rail de la baie, avec l’appât. Le joint usé est photographié, et vous joignez l’attestation à un courrier au propriétaire.' },
      { t: 'Vingt ans dans la maison, et chaque année la même file', x: 'Le couple connaît la date par cœur : les premières douceurs, entre l’évier et la porte du jardin. Chaque année, une bombe, puis l’oubli. Le même trajet et la même époque font penser à une colonie qui n’a jamais été atteinte. Cette fois, on laisse le traitement aller jusqu’au bout.' },
      { t: 'Le studio que l’on reloue tous les ans', x: 'Trois occupants successifs ont signalé des « bestioles claires » près du lavabo, sans se connaître. Mis bout à bout, leurs messages racontent une présence en toute saison. L’hypothèse de la fourmi pharaon s’impose, et la vérification s’étend aux logements de la même colonne, avec l’accord du gestionnaire.' },
      { t: 'La pergola du premier propriétaire', x: 'Elle était là avant l’achat, un peu grise, jamais entretenue. De la sciure tombe au pied d’un poteau planté dans la terre. Les galeries sont traitées, le poteau est remplacé sur un support métallique. Le nouveau propriétaire repart avec une pergola dont il connaît enfin l’état.' },
      { t: 'Le bureau réaménagé pendant l’été', x: 'On a déplacé la cuisine de l’étage, et les fourmis ont suivi en trois jours. En réalité, l’ancienne arrivée d’eau est restée ouverte derrière une cloison. L’appât est posé des deux côtés, la gaine refermée ensuite. Le plan mis à jour servira au prochain dépannage.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Montigny-le-Bretonneux : la date d’arrivée change-t-elle la facture ?',
    paras: [
      'Elle aide à y voir clair. La **loi du 6 juillet 1989** oblige le bailleur à remettre un logement décent, et service-public.fr cite l’absence de nuisibles et de parasites parmi les conditions. Une file visible dès l’entrée dans les lieux se signale donc tout de suite, par écrit, avec photos. Plus vous attendez, plus la discussion devient floue. L’état des lieux, un message daté et notre attestation forment un dossier simple.',
      'Si les fourmis arrivent en cours de bail, on regarde leur origine. Un défaut du bâti, une gaine, un bois pourri relèvent du **propriétaire**. Des aliments ouverts ou une fuite non signalée ramènent la question vers l’occupant. Aucun texte ne règle chaque cas à la fourmi près. L’ADIL peut vous aider à formuler votre demande, et un conciliateur de justice à trouver un accord.',
      'Vous venez d’acheter ? Vous êtes propriétaire, comme **55,6 %** des ménages de la ville (Insee, 2023), et la dépense est pour vous dans vos murs. Dans les parties communes, c’est au **syndic** d’organiser le traitement. Ces frais comptent parmi les charges récupérables auprès des locataires, selon service-public.fr. Le détail se trouve dans notre article [nuisibles : qui paie en location et en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment savoir si les fourmis étaient là avant mon emménagement ?', a: 'En demandant et en regardant. Interrogez l’ancien occupant, le voisin ou le gardien. Cherchez un vieux joint de silicone au bas d’une plinthe, une boîte à fourmis oubliée sous l’évier, une trace de poudre dans un placard. Ces restes ne prouvent pas tout, mais ils racontent des essais passés.' },
    { q: 'Une reine peut-elle vraiment vivre plus longtemps que mon bail ?', a: 'Oui, une reine de fourmi noire des jardins vit environ vingt ans, et le record en laboratoire dépasse 28 ans. À Montigny, un locataire occupe son logement depuis 8,9 ans en moyenne (Insee, 2023). Cela explique qu’une file revienne année après année si seules les ouvrières ont été visées.' },
    { q: 'Une fois la colonie éliminée, une autre peut-elle prendre sa place ?', a: 'Oui, un jour, si elle trouve une ouverture ou un bois abîmé. Voilà pourquoi nous terminons par les joints et l’humidité. Pour comprendre la fondation d’un nid, lisez notre article [reproduction et mode de vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).' },
    { q: 'Combien faut-il prévoir pour un appartement à Montigny-le-Bretonneux ?', a: 'Le tarif commence à **120 € TTC**. Vous le connaissez avant la visite, une fois les photos reçues. Un pavillon du Plan de l’Église, un bureau ou un hôtel demandent un devis, gratuit lui aussi. Rendez-vous sur la page [tarif d’un traitement des fourmis](/tarifs/fourmis) pour les critères.' },
    { q: 'J’achète une maison au Plan de l’Église : que vérifier avant de signer ?', a: 'Les bois extérieurs, les seuils et le dessous des éviers. Demandez au vendeur s’il a déjà traité des insectes, et quand. Une visite au printemps en montre davantage qu’en décembre. Si vous trouvez de la sciure au pied d’une poutre, faites examiner le bois avant de vous engager.' },
    { q: 'Je suis étudiant et je loue un studio près de la gare : à qui m’adresser ?', a: 'À votre bailleur ou au gestionnaire de la résidence, par écrit et avec une photo. N’achetez pas d’aérosol pour un studio de quelques mètres carrés, vous dormiriez dedans. Fermez le sucre, videz la poubelle et notez les heures de passage. Le propriétaire peut ensuite nous transmettre votre message.' },
    { q: 'Mon immeuble donne sur le bassin de la Sourderie : l’eau attire-t-elle les fourmis ?', a: 'Nous n’avons aucune donnée qui le montre. Un bassin n’explique pas une file au deuxième étage. Regardez plutôt le balcon, les bacs à plantes et la gaine technique. Si l’insecte est grand et sombre, cherchez un bois mouillé dans le logement ou en façade, pas du côté du plan d’eau.' },
    { q: 'Les immeubles à colonnes des Arcades du Lac ont-ils des passages particuliers ?', a: 'Tout assemblage comporte des joints, et tout joint se surveille. Nous ne pouvons rien affirmer sur un immeuble précis sans le voir. Pour ne pas abîmer une façade, nous intervenons depuis l’intérieur, là où la file entre, et nous signalons au syndic ce qui relève de l’extérieur.' },
    { q: 'Ma terrasse a été refaite, les fourmis ont-elles pu survivre dessous ?', a: 'C’est possible si le nid se trouvait plus bas ou sur le côté. Des travaux dérangent une colonie sans forcément l’éliminer. Regardez les bords de la nouvelle dalle au printemps suivant. Un cône de terre fine contre le mur indique une sortie, à photographier avant tout nettoyage.' },
    { q: 'Peut-on traiter une maison du Village sans toucher aux pierres anciennes ?', a: 'Oui, notre méthode ne demande ni perçage ni décapage. Le gel se dépose dans une fente existante ou dans une boîte. Si un joint de pierre doit être repris ensuite, choisissez un mortier compatible avec le mur et faites appel à un maçon habitué au bâti ancien.' },
    { q: 'Quelle est la preuve qu’il faut garder pour la revente ou la fin du bail ?', a: 'L’attestation que nous remettons après l’intervention. Elle porte la date et les zones traitées. Ajoutez les photos et, le cas échéant, la facture de réparation du bois. Un acheteur ou un bailleur préfère un problème réglé et documenté à un silence gêné.' },
    { q: 'Le nid semble être sous la dalle du garage : faut-il la casser ?', a: 'Non, l’appât permet justement de s’en passer. Les ouvrières le font descendre jusqu’à la reine par leurs propres galeries. Nous posons les gouttes près de la fissure ou du joint par lequel elles sortent. La réparation de la fissure vient après, quand plus rien ne bouge.' },
    { q: 'Pourquoi les fourmis reviennent-elles alors que j’en ai tué des centaines ?', a: 'Parce que la colonie en compte des milliers et que la reine continue de pondre. L’université de Californie rappelle que les sprays touchent les ouvrières visibles sans atteindre le nid. Changez de cible : laissez vivre la file quelques jours et faites-lui porter un appât.' },
    { q: 'Une grosse fourmi ailée est entrée dans la chambre en juin : est-ce une reine ?', a: 'Peut-être, ou un mâle, et une photo nous aidera à le dire. Seule, fenêtre ouverte, elle vient sans doute du dehors. Plusieurs ailées le même soir, volets fermés, font penser à un nid intérieur. Voyez les différences dans notre article sur les [fourmis volantes à la maison](/blog/fourmis-volantes-maison).' },
    { q: 'Avec un bébé et un chat, où mettez-vous les appâts ?', a: 'Dans des endroits qu’ils ne peuvent atteindre : derrière un meuble fixé, dans une fente, dans une boîte fermée. Nous faisons le tour avec vous pour les choisir. Laissez les boîtes en place jusqu’à la fin du traitement. Prévenez aussi la personne qui garde l’enfant ou nourrit l’animal.' },
    { q: 'Un hôtel ou une résidence de services peut-il être traité étage par étage ?', a: 'Oui, et c’est même la bonne façon de garder des chambres ouvertes. Montigny compte sept hôtels et 565 chambres (Insee, 2023). Nous partons du signalement, nous contrôlons les pièces reliées, puis nous convenons d’un ordre avec la direction. Aucun brouillard n’est diffusé dans les couloirs.' },
    { q: 'Intervenez-vous en urgence à Montigny-le-Bretonneux le soir ?', a: 'Oui, nous travaillons aussi en soirée, tous les jours de la semaine. Une file dans un lit d’enfant, des ailées au plafond ou une cuisine professionnelle touchée passent pour une urgence. Appelez le **07 68 07 72 19**, décrivez la pièce et l’insecte, nous chercherons un horaire avec vous.' },
    { q: 'Traitez-vous un local vide avant l’arrivée d’un nouvel occupant ?', a: 'Oui, et c’est un bon moment, puisque les meubles ne gênent pas. Il faut toutefois que des fourmis circulent encore, sinon l’appât n’est pas emporté. Laissez-nous un accès, une photo de la file et la date d’entrée prévue. L’attestation pourra rejoindre l’état des lieux.' },
    { q: 'Quelles communes desservez-vous autour de Montigny-le-Bretonneux ?', a: 'Bois-d’Arcy et Saint-Cyr-l’École au nord, Guyancourt et Voisins-le-Bretonneux à l’est, Magny-les-Hameaux au sud. À l’ouest, la page [fourmis à Trappes](/fourmis/trappes) complète celle-ci. Plus loin, voyez [fourmis à Versailles](/fourmis/versailles). Le protocole commun est présenté sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Que vaut la garantie d’un an face à une reine qui peut en vivre vingt ?', a: 'Elle couvre un retour sur les zones traitées pendant les douze mois qui suivent. Une colonie mal atteinte se signale en général quand la saison reprend, et ce délai comprend un printemps entier. Si une file repasse au même endroit, nous contrôlons et complétons le traitement si nécessaire.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_MLB, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Montigny-le-Bretonneux (78180) : sept lignes pour mettre fin au bail de la reine',
      points: [
        '**Datez** : première apparition, saison, travaux récents.',
        '**Interrogez** : voisin, gardien, ancien occupant.',
        '**Photographiez** : l’insecte, puis l’endroit où il disparaît.',
        '**N’aspergez pas** : la reine n’en saura rien et l’appât en souffrira.',
        '**Chiffrez** : dès 120 € TTC en appartement, devis gratuit pour une maison ou un bureau ([tarifs](/tarifs/fourmis)).',
        '**Classez** : attestation et photos avec les papiers du logement.',
        '**Comptez sur nous** : un an de garantie sur les zones traitées, 07 68 07 72 19.',
      ],
    },
    barometre: 'La durée de vie d’une reine vient d’une encyclopédie, celle de votre installation de l’Insee, et les délais d’un appât d’une université. Nous avons rapproché ces nombres pour illustrer une idée ; ils ne mesurent en rien la présence de fourmis à Montigny-le-Bretonneux.',
    interventionNote: 'Avant d’accuser une vieille colonie, assurez-vous qu’il s’agit bien d’une fourmi. L’outil [identifier un nuisible](/identifier-nuisible) écarte les erreurs courantes, et la page [quelle fourmi avez-vous vue ?](/fourmis) présente les espèces une par une.',
    methodes: {
      titre: 'Traitement anti-fourmis à Montigny-le-Bretonneux : atteindre une reine que personne ne voit',
      intro: 'On n’entre pas dans une fourmilière par la force. Il faut y être invité, et les ouvrières s’en chargent. Tout le reste sert à leur faciliter la tâche, ou à empêcher la suivante de s’installer.',
      items: [
        { t: 'Le messager : l’ouvrière', x: 'Elle quitte le nid, trouve l’appât et le rapporte. La tuer revient à renvoyer le facteur. Nous lui laissons donc son chemin pendant toute la durée utile.' },
        { t: 'Le message : le gel', x: 'Il est choisi pour l’espèce et déposé en faible quantité. L’université de Californie observe un recul net en 5 à 10 jours avec les appâts.' },
        { t: 'La loge : le nid accessible', x: 'Un poteau creusé, une jardinière, une dalle posée sur sable s’ouvrent sans dégât. Le traitement y est direct. Ailleurs, le traitement passe par le gel et nous ne démontons rien.' },
        { t: 'Les fausses clés', x: 'Un diffuseur automatique remplit la pièce, pas le nid : les insectes cachés lui échappent, note l’université du Kentucky. La reine est la mieux cachée de tous.' },
        { t: 'La serrure : le calfeutrage', x: 'Seuils, fenêtres, tuyaux, câbles. On les ferme une fois la file éteinte, pour que la prochaine éclaireuse trouve porte close.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation change pour un logement de Montigny-le-Bretonneux',
      items: [
        { t: 'Une enquête, pas un coup de spray', x: 'L’ancienneté du problème, les essais passés et les travaux récents entrent dans le diagnostic.' },
        { t: 'La bonne cible', x: 'Le traitement vise la ponte. Le reste de la colonie suit.' },
        { t: 'Rien de cassé', x: 'Dalle, façade et cloisons restent en place pendant tout le traitement : c’est l’appât qui voyage.' },
        { t: 'Un tarif posé d’avance', x: 'Le devis est gratuit, et vous le recevez avant de nous ouvrir la porte.' },
        { t: 'Un document qui reste', x: 'L’attestation datée se garde avec les papiers du logement et se retrouve en deux minutes.' },
        { t: 'Une présence tous les jours', x: 'Semaine, soirée, samedi ou dimanche : dites-nous quand vous êtes chez vous.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite à Montigny-le-Bretonneux : reconstituer l’histoire de vos fourmis',
      faire: [
        'Relire l’**état des lieux** ou l’acte de vente.',
        'Noter l’**année** des derniers travaux dans la cuisine ou la terrasse.',
        'Demander au **plus ancien voisin** ce qu’il a remarqué.',
        'Garder un **spécimen** dans un petit pot fermé.',
        'Rassembler les **photos** déjà prises, même floues.',
      ],
      eviter: [
        'Jeter la **boîte** du produit déjà utilisé.',
        'Creuser la **pelouse** à la recherche de la reine.',
        'Démonter un **coffrage** de salle de bains sans avis.',
        'Repeindre par-dessus une **traînée de terre** ou de sciure.',
        'Rapporter du **terreau** suspect dans un autre logement.',
      ],
      note: 'La file court déjà entre les assiettes ? Appliquez les gestes de l’article [des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser), puis reprenez l’enquête au calme.',
    },
    tarifsIntro: 'À Montigny-le-Bretonneux, un appartement est traité à partir de 120 € TTC. Pour une maison, un bureau ou un hôtel, le devis dépend de l’espèce, du nombre de pièces, de l’accès au nid et des bois à contrôler. Ajoutez à vos photos une date, celle de la première fourmi : elle nous aide à calibrer la visite.',
    garantie: {
      titre: 'Un an de garantie à Montigny-le-Bretonneux, le temps de revoir un printemps',
      paras: [
        'La garantie s’applique un an aux zones traitées. Elle traverse donc les quatre saisons, dont celle où les colonies du jardin reprennent leurs sorties. Si la file réapparaît là où nous avons travaillé, prévenez-nous avec une photo. Nous contrôlons et, si besoin, nous complétons.',
        'Conservez l’attestation avec la date bien visible. Notez dessus ce que vous observez au fil des mois : une ouvrière en mars, rien en juin, un joint refait en juillet. Ce petit journal paraît excessif. Il vous évitera cependant de recommencer l’enquête depuis le début si une autre colonie se présente un jour ailleurs dans le logement.',
      ],
    },
    pros: {
      titre: 'Bureaux, hôtels, restaurants et résidences de Montigny-le-Bretonneux : quand personne ne sait depuis quand',
      intro: 'Dans un local professionnel, l’information se perd entre deux équipes de ménage. Nous commençons par la reconstituer avec vous. Les interventions se font hors présence du public, avec un véhicule sans marquage si vous le demandez.',
      items: [
        { t: 'Immeubles de bureaux', x: 'Un carnet au point d’accueil, une ligne par signalement : étage, heure, taille de l’insecte. En quelques jours, la carte se dessine et la visite vise juste.' },
        { t: 'Hôtels', x: 'Les remarques des clients et du personnel d’étage se complètent. Nous croisons les deux, puis nous contrôlons les chambres placées sur la même gaine.' },
        { t: 'Restaurants et commerces alimentaires', x: 'Le règlement (CE) 852/2004 attend une maîtrise des nuisibles. Notre exterminateur pose des appâts protégés, loin des denrées, et vous remet l’attestation à classer.' },
        { t: 'Bailleurs, foyers et Ehpad', x: 'Un historique par logement ou par chambre évite de traiter trois fois la même pièce. La fourmi pharaon y est recherchée en toute saison, à cause du chauffage.' },
      ],
    },
    prevention: {
      titre: 'Ne pas offrir de trône : cinq précautions contre les fourmis à Montigny-le-Bretonneux',
      items: [
        { t: 'À l’emménagement', x: 'Faites le tour des plinthes et des tuyaux tant que les pièces sont vides. Un cordon de mastic posé ce jour-là prend dix minutes.' },
        { t: 'À chaque printemps', x: 'Contrôlez la baie, le garage et la porte du jardin. Une première éclaireuse vaut un avertissement, pas une panique.' },
        { t: 'En mai et juin', x: 'Quand les ailées sortent, vérifiez les moustiquaires et le bas des volets. Un bois sain et sec leur offre peu d’abri.' },
        { t: 'Lors de travaux', x: 'Demandez que les gaines soient refermées et que l’ancienne arrivée d’eau soit bouchée. Prenez une photo avant la pose de la cloison.' },
        { t: 'Au jardin', x: 'Éloignez paillis, bûches et feuillage de la façade, comme le conseille l’université de Californie. Laissez le reste des colonies travailler.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Montigny-le-Bretonneux (78180) : arrivées ce matin ou installées depuis des mois ?',
      paras: [
        'L’ancienneté ne fait pas l’**urgence**. Une colonie de dix ans sous un massif peut attendre la semaine prochaine. Une file apparue il y a une heure dans le lit d’un nourrisson, un buffet d’hôtel visité à l’aube, des ailées qui jaillissent d’un doublage, non. C’est la personne ou l’activité touchée qui fait la différence.',
        'Joignez-nous au **07 68 07 72 19** ou par WhatsApp, n’importe quel jour. Donnez la pièce, l’étage et l’heure de la première observation. Notre **exterminateur** prépare les appâts correspondants. En l’attendant, protégez l’enfant ou les denrées, laissez la file en paix et ne remuez aucun meuble lourd.',
      ],
    },
    mairieNote: 'Les parcs, les rues et les bâtiments publics de Montigny-le-Bretonneux sont gérés par les collectivités. Une colonie installée dans une pelouse publique n’a pas à être signalée. Chez vous, contactez le propriétaire, le bailleur ou le syndic ; gardez une copie datée de votre message.',
  },
}

export default fiche
