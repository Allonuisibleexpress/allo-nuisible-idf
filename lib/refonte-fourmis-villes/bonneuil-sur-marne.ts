// Fourmis à Bonneuil-sur-Marne (94380) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94011). L’extrait Wikipédia du dossier maquettes/outils/derat-blocs/dossiers/bonneuil-sur-marne.txt
// porte sur le port, pas sur la commune : les faits communaux (limitrophes, quartiers, logement 2018, desserte, églises) viennent donc
// de l’article Wikipédia « Bonneuil-sur-Marne », ceux du port de l’article « Port de Bonneuil-sur-Marne ». Le Morbras : photos Commons.
// Voisines retenues : Créteil, Saint-Maur-des-Fossés, Sucy-en-Brie, Limeil-Brévannes, Boissy-Saint-Léger (« Communes limitrophes »).
// Photos : cinq jamais utilisées sur la page cafards de Bonneuil (château du Rancy, cités Fabien et jaune, darse nord, rue de
// l’Espérance écartés) ; le parc du Rancy est laissé de côté pour ne pas doubler le secteur du château.
// Écartés par prudence : rang du port parmi les plateformes franciliennes et « plus fort taux » de logements sociaux (formules
// comparatives), noms des exploitants, entreprises et usines du port, noms des barres démolies, noms des maires et personnalités,
// assemblée mérovingienne (personne nommée), bâtiments vétustes (« référence nécessaire »), liaison routière de 2027 (projet), climat.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94011', 'Bonneuil-sur-Marne')
const WIKI_VILLE = wiki('Bonneuil-sur-Marne', 'Marne au nord, communes limitrophes, cinq quartiers, quartier prioritaire, logement en 2018, logements sociaux, rénovation de la cité Fabien, desserte, églises')
const WIKI_PORT = wiki('Port de Bonneuil-sur-Marne', 'port fluvial sur la boucle de la Marne, deux darses, plus de 200 hectares, voies ferrées, mise en service en 1916')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Bonneuil-sur-Marne, c’est la Marne au nord, un port à deux darses entre la rivière et les rues, des immeubles qui logent quatre ménages sur cinq, et quelques maisons à pignons derrière leurs haies. Une piste de fourmis n’appelle pas la même réponse au sixième étage d’une résidence chauffée et dans un jardinet. Nous identifions d’abord l’insecte, puis nous cherchons d’où il part.',
  societe: {
    titre: 'Fourmis à Bonneuil-sur-Marne (94380) : notre société de désinsectisation, des cités au bord de Marne',
    paras: [
      'Selon geo.api.gouv.fr, **18 270 Bonneuillois** vivent sur **5,49 km²**, à raison de **3 328 habitants au km²**. Wikipédia précise que la Marne borde la commune au nord et qu’entre la rivière et la ville s’étend le **port de Bonneuil**, port fluvial doté de deux darses. Ses limitrophes se nomment Saint-Maur-des-Fossés, Créteil, Boissy-Saint-Léger, Limeil-Brévannes et Sucy-en-Brie. La commune se divise en cinq quartiers : le Vieux-Bonneuil, République, la place des Libertés, la cité Verdun, dite cité jaune, et la cité Fabien.',
      'L’habitat est avant tout collectif : en 2018, d’après l’encyclopédie, **79,5 %** des logements étaient des appartements, et les logements sociaux représentaient **76,9 %** du parc en 2015. Or un immeuble chauffé toute l’année et parcouru de gaines peut abriter une fourmi qui ne sort jamais, quand la fourmi des jardinets vient, elle, du dehors. Notre **société de désinsectisation** commence donc par cette question simple : à quelle fourmi avez-vous affaire ?',
      'Nous intervenons depuis **Saint-Maurice**, chaque jour, y compris tard le soir. À Bonneuil, nos techniciens traitent aussi les [souris](/souris/bonneuil-sur-marne), les [acariens](/acariens/bonneuil-sur-marne), les [anthrènes](/anthrenes/bonneuil-sur-marne), les [nids de frelons](/destruction-nid-frelon/bonneuil-sur-marne), les logements saturés d’objets ([nettoyage Diogène](/nettoyage-diogene/bonneuil-sur-marne)) ; pour les rats, voyez la [dératisation à Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '79,5 %', texte: 'd’appartements dans les logements bonneuillois en 2018, selon Wikipédia. Quand une colonie s’installe dans les cloisons d’un immeuble, elle ignore les portes palières : traiter un seul logement revient à lui laisser les autres.', source: WIKI_VILLE },
    { valeur: '3 328 hab/km²', texte: 'à Bonneuil-sur-Marne (source geo.api.gouv.fr) : un chiffre modéré, sachant que le port couvre à lui seul plus de 200 hectares. Côté habitations, immeubles et pavillons restent serrés autour des cinq quartiers.', source: GEO },
    { valeur: '200 hectares', texte: 'et davantage : l’emprise du port de Bonneuil, qui accueille environ 180 entreprises, d’après Wikipédia. Bureaux, réfectoires et locaux chauffés y forment un parc professionnel à part entière.', source: WIKI_PORT },
    { valeur: '1,5 à 2,5 mm', texte: 'c’est tout ce que mesure l’ouvrière pharaon, de teinte jaune pâle, qui ne vit que dans les bâtiments chauffés (Wikipédia). Son trait de file, mince comme un cheveu, se repère d’abord le long d’un joint de carrelage ou d’une plinthe.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Bonneuil-sur-Marne : du port au square Laïka, cinq paysages en photo',
    intro: 'Wikipédia réunit la cité Verdun-Saint-Exupéry et la cité Fabien dans un quartier prioritaire d’environ 4 800 habitants en 2020, soit le quart de la population. Autour, le Vieux-Bonneuil, République et la place des Libertés, le port au bord de la Marne, des rivières, des squares et des rues de maisons. Cinq photos pour voir où les fourmis trouvent à se loger.',
    zones: [
      {
        nom: 'L’entrée du port, sur la Marne',
        texte: 'Mis en service le **15 octobre 1916**, le **port de Bonneuil** occupe le sud de la boucle que forme la Marne, rappelle Wikipédia ; les bateaux y gagnent ses **deux darses** par le barrage-écluse de Créteil. Quais, voies ferrées, terrains d’activité : là où subsistent des bandes d’herbe, les fourmis de plein air vivent leur vie. Dans les bâtiments d’activité, la question change : un réfectoire, une kitchenette ou un bureau chauffé attirent les ouvrières par leurs miettes, quelle que soit l’espèce.',
        photo: photoVille('bonneuil-sur-marne', 'port-de-bonneuil-marne.jpg', 'L’entrée du port de Bonneuil sur la Marne', 'L’**entrée du port**, sur la Marne : dans les locaux du port, ce sont les coins repas et les pièces chauffées qu’une piste de fourmis vient chercher.', 'Akiry', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Entree_port_de_bonneuil_(2).jpg'),
      },
      {
        nom: 'Le chemin qui longe le Morbras',
        texte: 'La photo suit un sentier tracé parallèlement au **Morbras**, rivière photographiée ici sur le territoire de Bonneuil. Sur ce genre de berge, les colonies de plein air ameublissent la terre et recyclent feuilles et brindilles, comme le rappelle l’université du Kentucky. Aucun traitement n’y a sa place. Pour les riverains, le point à surveiller se trouve chez eux : un bois de clôture, un abri ou une terrasse en lames qui garde l’eau peut tenter la charpentière.',
        photo: photoVille('bonneuil-sur-marne', 'chemin-morbras.jpg', 'Le chemin qui longe le Morbras à Bonneuil-sur-Marne', 'Le **chemin du Morbras** : sur les berges, les fourmis restent dans leur élément ; un bois de jardin gorgé d’eau, chez un riverain, est une autre affaire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Parall%C3%A8le_Rivi%C3%A8re_Morbras_-_Bonneuil-sur-Marne_(FR94)_-_2025-04-13_-_1.jpg'),
      },
      {
        nom: 'Rue de l’Église : Saint-Martin et ses pierres du XIIIe siècle',
        texte: 'L’**église Saint-Martin**, rue de l’Église, remonte au **XIIIe siècle** d’après Wikipédia ; du palais mérovingien qui l’a précédée, il ne reste rien. Une maçonnerie aussi ancienne ne craint pas les fourmis. Elle illustre pourtant un principe utile pour toute maison de pierre : c’est au pied des murs, là où le mortier s’effrite et où la terre touche la façade, que les colonnes d’ouvrières trouvent leur chemin vers l’intérieur.',
        photo: photoVille('bonneuil-sur-marne', 'eglise-saint-martin.jpg', 'L’église Saint-Martin de Bonneuil-sur-Marne', 'L’**église Saint-Martin** : sur les vieilles pierres comme sur une façade de maison, les fourmis passent par le mortier usé au ras du sol.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Martin_-_Bonneuil-sur-Marne_(FR94)_-_2025-04-01_-_1.jpg'),
      },
      {
        nom: 'Le square Laïka, gravier, massifs et haies',
        texte: 'Allées de gravier, massifs plantés, haies taillées : le **square Laïka** présente en petit tout ce qui plaît aux fourmis des espaces verts. Dans ce type de décor, la petite fourmi des gazons peut s’installer sous les bordures et les surfaces gravillonnées, la fourmi noire creuser sous les massifs. Ces colonies ne réclament rien. En revanche, un immeuble dont le rez-de-chaussée donne sur un massif identique, avec une jardinière plaquée contre la façade, offre aux ouvrières un pont tout trouvé vers une fenêtre.',
        photo: photoVille('bonneuil-sur-marne', 'square-laika.jpg', 'Allées de gravier, massifs et haies du square Laïka à Bonneuil-sur-Marne', 'Le **square Laïka** : sous le gravier et les massifs, les fourmis nichent sans gêne ; elles ne posent problème qu’au pied d’un logement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_La%C3%AFka_-_Bonneuil-sur-Marne_(FR94)_-_2025-12-18_-_1.jpg'),
      },
      {
        nom: 'Les maisons à pignons de la rue Anatole-France',
        texte: 'Pignons, tuiles et haies vives : la **rue Anatole-France** montre l’autre visage de Bonneuil, celui des maisons individuelles, qui pesaient **18,6 %** des logements en 2018 selon Wikipédia. Haie, jardinet, seuils de porte à hauteur du sol : la configuration où une fourmi noire d’un massif voisin peut finir par repérer la cuisine. Ici, le traitement englobe jardinet, façade et cuisine.',
        photo: photoVille('bonneuil-sur-marne', 'maisons-rue-anatole-france.jpg', 'Maisons à pignons et toits de tuiles derrière des haies, rue Anatole-France à Bonneuil-sur-Marne', 'Les **maisons de la rue Anatole-France** : haie, jardinet et seuil au ras du sol, le parcours classique d’une file de fourmis noires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_16-18-20_Rue_Anatole_France_-_Bonneuil-sur-Marne_(FR94)_-_2022-05-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Bonneuil-sur-Marne : identifier la fourmi pour adapter le traitement',
    intro: 'Les quatre fourmis présentées ici ont chacune leur signature : sa taille, sa teinte, l’endroit d’où elle surgit. Un cliché de l’ouvrière avec une pièce en guise d’étalon, un second de son itinéraire, et nous savons si la colonie vit dans la terre, dans les murs chauffés d’un immeuble ou dans une pièce de bois humide.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Brun très sombre et longue de **3 à 5 mm**, l’ouvrière appartient à une société dont l’effectif oscille entre **5 000 et 15 000** individus au fil de l’année. Sa reine peut vivre une vingtaine d’années ; en élevage, on en a suivi une jusqu’à **28 ans et 8 mois**. Le nid est enterré : sous un massif, un dallage, une bordure, un pot. À Bonneuil, elle concerne d’abord les maisons à jardinet et les rez-de-chaussée bordés de plates-bandes.',
        photo: { ...PH_LASIUS, legende: 'Lasius niger : arrivée par le massif ou la haie, cette fourmi noire finit par trouver la porte du rez-de-chaussée.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Une ouvrière de **1,5 à 2,5 mm**, couleur paille : la pharaon est une fourmi d’intérieur qui ne quitte pas les **bâtiments chauffés**, immeubles, hôpitaux, résidences. Elle se déplace par les doublages, les gaines techniques et le long des tuyauteries, d’un appartement à l’autre. Dans une ville d’habitat collectif, une file claire et très fine observée en janvier oriente vers elle, et interdit l’aérosol, qui laisserait le nid intact.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : minuscule et claire, elle voyage dans les gaines des immeubles chauffés ; un spray n’atteint jamais son nid.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Impossible de la rater : son ouvrière atteint **7 à 15 mm**, sa reine environ **19 mm**. Le bois lui sert de logis, pas de nourriture, et elle ne choisit qu’un bois **humide ou abîmé**. C’est entre **mai et juin** que les ailés s’envolent en majeure partie, avec des sorties tardives jusqu’en août. Une sciure fraîche sous une huisserie, une clôture ou un abri doit éveiller l’attention.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : un bois mouillé, abri de jardin ou menuiserie, voilà ce qui la fait venir, pas la rivière voisine.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Discrète et brun foncé, elle creuse son nid sous l’**herbe**, sous les **dalles**, entre **pavés** et graviers. De minuscules cônes de sable dans une allée signalent sa colonie. Elle n’abîme rien ; elle ne nous concerne que si son dallage touche une porte de rez-de-chaussée mal jointe.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : graviers, dalles et pelouses lui suffisent ; elle reste dehors tant que les seuils sont étanches.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Bonneuil-sur-Marne : ce que changent les cités, le port et la rénovation urbaine',
    paras: [
      'Le visage résidentiel de Bonneuil tient en quelques chiffres de Wikipédia : **7 310 logements** en 2018, dont **96,3 %** de résidences principales et seulement **3,6 %** de logements vacants ; **26,6 %** des habitants propriétaires de leur logement (27,1 % en 2013). Autrement dit, près de trois habitants sur quatre ne sont pas propriétaires, et plus des trois quarts du parc relevaient du logement social en 2015. Pour une infestation de fourmis, cela signifie un interlocuteur clé : le bailleur, qui seul peut organiser un traitement cage d’escalier par cage d’escalier.',
      'La rénovation urbaine transforme la cité Fabien. L’encyclopédie mentionne la démolition de longues barres représentant 268 logements sociaux, ainsi que de deux autres immeubles au nord de la rue Malez, parmi les sept dits des « Chanteurs » ; ils laissent place à des constructions neuves pour 667 logements, dont 103 sociaux. Un immeuble neuf a ses propres faiblesses : gaines pas encore calfeutrées, joints de menuiserie récents, espaces verts fraîchement plantés où des colonies cherchent à s’établir.',
      'Le port, de son côté, structure l’économie locale. D’après Wikipédia, il accueille des convois poussés jusqu’à 2 500 tonnes, et **22 km** de voies ferrées desservent la quasi-totalité de ses terrains ; la ligne de la grande ceinture, réservée au fret, traverse la commune et s’y raccorde. Le RER A passe à quelques mètres du port sans s’arrêter à Bonneuil : les habitants rejoignent les gares voisines en bus, et la RN 19 dessert la ville. Entrepôts, bureaux et ateliers ont leurs propres besoins, détaillés plus bas.',
      'La population est jeune : en 2023, 55,2 % des habitants avaient moins de 40 ans, d’après Wikipédia. Familles avec enfants, écoles qui disposent chacune d’un gymnase, piscine municipale, collège : dans chacun de ces lieux, un traitement doit se faire sans pulvérisation et hors de portée des plus petits. Une file sur l’évier ? Les premiers gestes se trouvent dans notre guide [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Bonneuil-sur-Marne (94380) : quatre étapes, de la photo à la garantie',
    etapes: [
      { t: 'Un diagnostic sur image', x: 'Photographiez une fourmi de près, une pièce de monnaie à côté, puis la file qu’elle suit, et adressez ces images par WhatsApp. Vous préférez parler ? Composez le **07 68 07 72 19**. Sur ces éléments, nous nommons en général l’espèce et chiffrons l’intervention : **120 € TTC** au minimum pour un appartement, devis offert pour une maison, une boutique, des bureaux ou un immeuble ([nos tarifs](/tarifs/fourmis)).' },
      { t: 'Une enquête jusqu’à l’entrée', x: 'Le technicien prend la file à son point d’apparition et la remonte pas à pas : joint de crédence, gaine électrique, coffrage de canalisation, seuil de porte-fenêtre, bouche de ventilation. Au jardin, il examine massifs, bordures, dallages et jonction entre sol et façade.' },
      { t: 'Le gel qui atteint la reine', x: 'De fines gouttes d’un **gel appât professionnel**, choisi selon l’espèce, jalonnent ensuite le passage. Rapporté par les ouvrières, partagé avec le couvain puis la reine, il provoque l’élimination de la colonie de l’intérieur. Lorsque la fourmilière est accessible (massif, dallage, bois), notre technicien **Certibiocide** ajoute un traitement ciblé.' },
      { t: 'Calfeutrage, contrôle et garantie', x: 'Une fois l’appât emporté, les accès sont rebouchés, ou signalés au propriétaire ou au bailleur quand les travaux lui reviennent. Les fourmis se font rares en général sous **48 h** ; le nid peut mettre plusieurs semaines à disparaître. Nous revenons vérifier (second passage si besoin) et le résultat est garanti **un an**, attestation fournie sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Bonneuil-sur-Marne (94380) : cinq situations types',
    cas: [
      { t: 'Une file pâle qui revient dans plusieurs appartements', x: 'Dans un immeuble collectif, des locataires signalent de minuscules fourmis claires autour des éviers, même en janvier. Le portrait correspond à la pharaon : pas de spray, gel uniquement, et un rapport adressé au bailleur pour traiter toute la cage d’escalier sur la même période.' },
      { t: 'Des fourmis noires dans la cuisine d’une maison à jardinet', x: 'Sortie d’une plate-bande, la colonne suit le soubassement puis se glisse sous la porte d’entrée. Gel déposé sur son trajet, seuil rejointoyé, et conseil de déplacer la jardinière qui touche le mur.' },
      { t: 'Un réfectoire d’entreprise envahi, côté port', x: 'Une piste vers le réfrigérateur et la machine à café d’un bâtiment d’activité. Intervention hors des heures de travail, gel placé loin des denrées, rapport écrit pour le responsable du site.' },
      { t: 'Une piste dans un logement neuf après la rénovation', x: 'Premier printemps dans un immeuble récent : des fourmis sortent d’un passage de gaine. Traitement au gel, inventaire des ouvertures oubliées par les finitions, note au bailleur si besoin, puis colmatage.' },
      { t: 'De la sciure sous l’abri de jardin d’un pavillon', x: 'Grosses fourmis noires, poussière de bois au pied d’une planche posée sur la terre : une charpentière. Traitement des galeries, et conseil de remplacer la pièce pourrie et de surélever l’abri.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Bonneuil-sur-Marne : locataire, bailleur social ou propriétaire, qui doit payer ?',
    paras: [
      'Dans une commune où près des trois quarts des habitants ne sont pas propriétaires, la loi du 6 juillet 1989 sert de repère. Son article 6, que service-public.fr explique, impose au bailleur de fournir un logement **décent**, débarrassé des nuisibles et des parasites. Une colonie déjà là à votre arrivée, ou entretenue par un défaut du bâtiment (gaine ouverte, menuiserie pourrie, joint disjoint), relève de lui. Signalez-la par écrit, avec photos et dates.',
      'Une colonie arrivée après vous, limitée à votre logement bien entretenu, se traite plutôt à vos frais. Mais dès que plusieurs foyers d’une cage d’escalier sont touchés, ou que la piste sort des caves et des gaines communes, l’initiative revient au **bailleur** ou au **syndic** ; le coût du traitement des espaces communs peut être répercuté dans les charges récupérables.',
      'En maison individuelle, le propriétaire règle sa propre intervention ; un commerce de bouche, lui, doit justifier de sa lutte contre les nuisibles. Sur notre attestation figurent la fourmi identifiée, les locaux inspectés et les ouvertures refermées. Tous les cas sont repris dans [notre article sur la prise en charge des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À Bonneuil-sur-Marne, combien faut-il compter pour traiter les fourmis d’un appartement ?', a: 'Le traitement anti-fourmis d’un appartement démarre à **120 € TTC**. Maison avec jardin, commerce, bureaux ou immeuble : nous vous adressons un devis gratuit sur la base de vos photos ([le détail](/tarifs/fourmis)).' },
    { q: 'À la cité jaune ou à la cité Fabien, plusieurs voisins voient de minuscules fourmis claires : que faire ?', a: 'Ce signalement évoque une fourmi de bâtiment chauffé comme la pharaon, qui circule par les gaines et les cloisons. Aucun aérosol, et une démarche collective : écrivez au bailleur en listant les logements touchés. L’intervention doit viser ces appartements ensemble, sur quelques jours, puis s’étendre aux parties communes si nécessaire.' },
    { q: 'Nous venons d’emménager dans un immeuble neuf issu de la rénovation de la cité Fabien : pourquoi des fourmis ?', a: 'Les abords fraîchement plantés et la terre remuée par le chantier déplacent des colonies, qui explorent les façades neuves. Les gaines et les menuiseries récentes laissent parfois des jours. Nous traitons au gel, repérons ces passages et vous aidons à les signaler au bailleur.' },
    { q: 'Ma maison de la rue Anatole-France a un jardinet et une haie : par où entrent les fourmis ?', a: 'Par le bas : seuil de porte, joint entre terrasse et façade, soupirail, passage d’une évacuation. Une haie ou une jardinière qui touche le mur leur sert aussi de pont. Nous remontons la colonne jusqu’à sa brèche, posons le gel, puis bouchons l’accès une fois l’appât emporté.' },
    { q: 'Notre entreprise est installée au port de Bonneuil : intervenez-vous dans les locaux d’activité ?', a: 'Oui : bureaux, salles de pause, vestiaires, locaux chauffés. Nous passons en dehors des horaires, identifions l’espèce, plaçons le gel loin des denrées et des postes de travail, et remettons un rapport écrit au responsable du site.' },
    { q: 'J’habite près du Morbras : la rivière fait-elle venir les fourmis ?', a: 'L’eau ne les attire pas en elle-même. Les berges hébergent des colonies qui restent dehors et rendent service au sol. Chez vous, regardez plutôt les bois qui restent humides (clôture, abri, terrasse en lames) : c’est là qu’une charpentière pourrait s’installer.' },
    { q: 'Je suis locataire d’un logement social : qui paie le traitement des fourmis ?', a: 'Si la colonie précède votre arrivée, si un défaut du bâtiment l’entretient ou si plusieurs logements sont touchés, la démarche incombe au bailleur, au titre de la loi de 1989 et du logement décent. Écrivez-lui avec photos et dates. Une infestation isolée, apparue après votre arrivée, reste plutôt à votre charge.' },
    { q: 'Je tiens une boutique dans le quartier République : pouvez-vous intervenir hors ouverture ?', a: 'Oui, tôt le matin, en soirée ou pendant votre jour de fermeture. Tout commerce alimentaire doit maîtriser les nuisibles (règlement (CE) 852/2004) : nous tenons les appâts à l’écart des denrées et laissons un document pour votre dossier d’hygiène.' },
    { q: 'Des fourmis dans une école, un gymnase ou à la piscine municipale : comment cela se passe-t-il ?', a: 'La commune, gestionnaire de ces équipements, commande l’intervention. Nous venons quand les lieux sont vides, sans rien pulvériser, en glissant le gel dans des interstices hors de portée, et transmettons un compte rendu.' },
    { q: 'J’ai un appartement en rez-de-chaussée avec jardinet : les fourmis du massif vont-elles entrer ?', a: 'Pas forcément. Lasius et Tetramorium vivent très bien dehors. Elles entrent quand un seuil est fendu ou qu’une plante touche la fenêtre. Laissez un espace libre au pied du mur, recommandation de l’université de Californie, et appelez-nous si une file franchit la porte.' },
    { q: 'Des fourmis ailées sortent d’une cloison au printemps : faut-il s’inquiéter ?', a: 'Si l’essaim jaillit d’un mur ou d’une plinthe, la colonie vit dans le bâtiment. N’arrosez rien, prenez une photo. Pour trancher entre essaim intérieur et ailées venues du dehors, lisez [fourmis volantes : que faire à la maison](/blog/fourmis-volantes-maison).' },
    { q: 'Un spray du supermarché peut-il venir à bout de la colonie ?', a: 'Non : l’université de Californie précise que la pulvérisation abat les ouvrières touchées et épargne le nid. Quant aux fumigènes, ils n’atteignent pas les insectes abrités, note l’université du Kentucky. Enfin, le produit laissé au sol détourne les ouvrières du gel qui, lui, serait arrivé jusqu’à la reine.' },
    { q: 'Au bout de combien de temps la cuisine sera-t-elle tranquille ?', a: 'Les passages diminuent en général sous **48 h**. Selon l’université de Californie, il faut cinq à dix jours pour un recul franc, et quelques semaines pour éteindre toute la colonie. Au début, quelques fourmis attroupées autour du gel montrent qu’elles s’en nourrissent.' },
    { q: 'Que faut-il éviter juste après la pose du gel ?', a: 'Le nettoyer, passer la serpillière sur les points de pose, pulvériser quoi que ce soit. Rangez sucre, biscuits, fruits et croquettes : sans autre buffet, la colonie se rabat sur l’appât.' },
    { q: 'Le gel est-il adapté à un foyer avec de jeunes enfants ou un animal ?', a: 'Chaque dépôt est minuscule et glissé dans un recoin inaccessible : fente, dessous d’appareil, boîtier technique. Précisez lors de la prise de rendez-vous la présence d’un bébé, d’un chien ou d’un chat : nous adaptons les points de pose et vous les indiquons avant de partir.' },
    { q: 'Les fourmis peuvent-elles revenir après votre intervention ?', a: 'Oui, si une autre colonie découvre un nouvel accès. Pendant **un an**, notre garantie couvre l’espèce traitée : nous revenons, cherchons le passage et complétons le traitement. Prévenez-nous dès les premiers signes, sans spray en attendant.' },
    { q: 'Un dimanche soir, une invasion en cuisine : pouvez-vous venir en urgence à Bonneuil ?', a: 'Oui, nous intervenons tous les jours, soirées comprises. Cuisine de restaurant, crèche et chambre de nourrisson sont traitées en priorité. Il suffit d’une image sur WhatsApp ou d’un appel au **07 68 07 72 19** pour qu’un horaire vous soit proposé.' },
    { q: 'Dois-je mastiquer tout de suite la fissure par où sortent les fourmis ?', a: 'Non. Bloquées, les ouvrières perceraient un autre passage, parfois impossible à retrouver. L’appât doit d’abord circuler ; ensuite viennent seuils, appuis de fenêtre, passages de tuyaux et de câbles à calfeutrer, ordre conseillé par l’université du Kentucky.' },
    { q: 'Couvrez-vous les villes qui touchent Bonneuil-sur-Marne ?', a: 'Oui, dans toutes ses limitrophes : [Créteil](/fourmis/creteil) au nord-ouest et à l’ouest, [Saint-Maur-des-Fossés](/fourmis/saint-maur-des-fosses) au nord, [Sucy-en-Brie](/fourmis/sucy-en-brie) à l’est, [Limeil-Brévannes](/fourmis/limeil-brevannes) au sud et [Boissy-Saint-Léger](/fourmis/boissy-saint-leger) au sud-est.' },
    { q: 'Quelle démarche pour un devis fourmis à Bonneuil-sur-Marne ?', a: 'Adressez-nous deux images (l’insecte, son parcours) sur WhatsApp, ou téléphonez au **07 68 07 72 19**. Réponse : l’espèce supposée, l’importance de l’infestation et un chiffrage écrit, offert et sans obligation.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    WIKI_PORT,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Bonneuil-sur-Marne (94380) : sept repères essentiels',
      points: [
        '**Budget** : 120 € TTC minimum en appartement ; maison, commerce, bureaux ou immeuble sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Quatre espèces** : la noire des massifs, la pharaon des immeubles chauffés, la charpentière du bois humide, la petite fourmi des allées.',
        '**L’entrée d’abord** : on remonte la file avant de traiter.',
        '**La reine pour cible** : le gel rapporté au nid conduit à l’élimination de la colonie.',
        '**Aérosols et fumigènes au placard** jusqu’à notre passage : ils tuent des ouvrières sans rien régler.',
        '**Un an de garantie**, avec une attestation à remettre au bailleur ou au syndic.',
        '**Chaque jour**, soirées incluses, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Tout ce que cette page avance sur les ouvrières, les reines et la rapidité des appâts s’appuie sur des universités et des articles encyclopédiques, référencés à la fin. Envie de savoir comment s’organise une fourmilière ? Lisez notre dossier [mode de vie et reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'L’insecte reste un mystère ? Faites le test avec notre [aide à l’identification](/identifier-nuisible), feuilletez [nos portraits d’espèces de fourmis](/fourmis) ou découvrez [notre méthode de traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'À Bonneuil-sur-Marne, nos méthodes de traitement contre les fourmis',
      intro: 'Résidence chauffée des cités, maison à jardinet, logement neuf, local d’activité du port : chaque lieu appelle sa réponse, parce que la fourmi n’y est pas la même.',
      items: [
        { t: 'Un gel adapté à l’espèce', x: 'Sucre ou protéines : selon la colonie et la saison, les préférences changent. Nous retenons la formule qui correspond, en gouttelettes que les ouvrières relaient jusqu’à la chambre royale.' },
        { t: 'Frapper la fourmilière', x: 'Logé sous un dallage, dans un massif ou au creux d’un bois, le nid est atteint directement par notre technicien **Certibiocide**, en complément de l’appât. Chez la charpentière, le traitement est injecté dans les galeries.' },
        { t: 'Les passages refermés', x: 'La file remontée, son entrée est bouchée : seuil, gaine, coffrage, traversée de tuyau. L’université du Kentucky décrit cette méthode pas à pas.' },
        { t: 'L’immeuble pris dans son ensemble', x: 'Face à une fourmi de bâtiment chauffé, nous proposons au bailleur un plan couvrant chaque logement signalé et les espaces communs en une même série de visites, sans laisser de refuge.' },
        { t: 'Pas de faux-semblant', x: 'Aucune bombe sur les files tant que l’appât opère, aucun fumigène : quelques cadavres ne prouvent rien si la pondeuse survit.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Bonneuil-sur-Marne : pourquoi appeler notre société de désinsectisation, en six points',
      items: [
        { t: 'Un prix clair', x: 'Appartement à partir de 120 € TTC ; ailleurs, devis écrit et gratuit avant toute intervention.' },
        { t: 'Une espèce identifiée', x: 'Le gel correspond à la fourmi en cause, sans quoi il reste intact.' },
        { t: 'La colonie visée', x: 'Les ouvrières visibles ne sont qu’une petite part du problème ; la reine en est le cœur.' },
        { t: 'Des produits professionnels', x: 'Techniciens Certibiocide, gels autorisés, doses infimes hors de portée.' },
        { t: 'Un dialogue avec le bailleur', x: 'Rapport écrit pour organiser un traitement par cage d’escalier quand plusieurs foyers sont touchés.' },
        { t: 'Un suivi assuré', x: 'Visite de contrôle et retour sous garantie, du Vieux-Bonneuil à la place des Libertés.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Bonneuil-sur-Marne : les bons réflexes et les erreurs avant notre visite',
      faire: [
        'Placer **sucre, confiture, biscuits et céréales** sous couvercle.',
        'Vider la **gamelle** du chat ou du chien entre les repas.',
        'Repérer d’où vient la **file** et où elle disparaît.',
        'Faire une **photo rapprochée** d’une ouvrière, pièce à l’appui.',
        'Prévenir le **bailleur** si vos voisins voient les mêmes fourmis.',
      ],
      eviter: [
        'Vaporiser une **bombe insecticide** sur la colonne.',
        'Allumer un **diffuseur fumigène** dans la pièce.',
        'Frotter le trajet à la **Javel** ou au vinaigre.',
        'Éparpiller des **pièges du supermarché**.',
        'Colmater le **trou** d’arrivée avant notre visite.',
      ],
      note: 'Des fourmis qui longent le plan de travail jusqu’au sucrier ? Notre article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous dit quoi faire en attendant le technicien.',
    },
    tarifsIntro: 'À Bonneuil-sur-Marne, trois critères fixent le prix du traitement anti-fourmis : la fourmi en cause, la surface, les extérieurs ou parties communes à inclure. Vous le recevez sur simple envoi de photos.',
    garantie: {
      titre: 'Bonneuil-sur-Marne : des fourmis de retour dans l’année, que se passe-t-il ?',
      paras: [
        'Trois causes possibles : une colonie voisine (logement mitoyen, massif, gaine commune) qui trouve un nouvel accès, un bois resté humide qui attire une autre charpentière, ou une pulvérisation trop précoce, fatale aux porteuses de gel avant leur retour au nid.',
        'Douze mois durant, le retour de l’espèce traitée dans les pièces couvertes déclenche une nouvelle visite : constat, puis reprise du traitement. Si l’origine se trouve dans les espaces communs ou chez un voisin, notre compte rendu vous aide à obtenir l’intervention du bailleur ou du syndic.',
      ],
    },
    pros: {
      titre: 'Bailleurs, entreprises du port, commerces, écoles de Bonneuil-sur-Marne : la lutte contre les fourmis',
      intro: 'Quatre logements sur cinq en appartement, un port qui accueille environ 180 entreprises, des équipements publics accueillant des enfants : chaque intervention professionnelle donne lieu à un rapport.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Visite de tous les appartements déclarés, puis des halls, caves et gaines ; contre une fourmi de bâtiment chauffé, traiter à moitié revient à ne pas traiter.' },
        { t: 'Entreprises du port', x: 'Bureaux, salles de pause, vestiaires : un exterminateur identifie l’espèce, pose le gel loin des postes et des denrées, hors des horaires de travail.' },
        { t: 'Commerces alimentaires', x: 'Intervention rideau baissé, appâts éloignés des produits, rapport pour l’inspection (règlement (CE) 852/2004).' },
        { t: 'Écoles, gymnases et piscine', x: 'Passage quand les lieux sont fermés, gel placé hors d’atteinte des enfants, rapport remis à la commune.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement des fourmis à Bonneuil-sur-Marne : empêcher leur retour',
      items: [
        { t: 'Calfeutrer', x: 'Joint de seuil, tour de tuyau, gaine ouverte, plinthe décollée : un peu de mastic ferme la route.' },
        { t: 'Dégager les façades', x: 'Jardinières, paillis et haies à un pas du mur, pour supprimer les passerelles.' },
        { t: 'Garder le bois au sec', x: 'Abri surélevé, planche pourrie remplacée, gouttière réparée.' },
        { t: 'Ne pas nourrir les fourmis', x: 'Miettes ramassées, aliments fermés, poubelle vidée chaque soir.' },
        { t: 'Surveiller le printemps', x: 'Aux premiers jours doux, regardez seuils, rebords de fenêtre et bas des baies.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Bonneuil-sur-Marne (94380) : notre société de désinsectisation joignable tous les jours',
      paras: [
        'Restaurant envahi avant un contrôle, crèche colonisée, chambre de bébé, essaim d’ailées sorti d’un mur : ces **urgences** passent devant les autres demandes, soirées et week-ends compris.',
        'Une image sur WhatsApp, un appel au **07 68 07 72 19** : vous recevez le prix et l’heure de passage. Chaque **exterminateur** de notre équipe part de Saint-Maurice avec des gels pour les quatre fourmis de cette page.',
      ],
    },
    mairieNote: 'À Bonneuil-sur-Marne, des fourmis venues des caves, des gaines ou des couloirs d’un immeuble relèvent d’abord du bailleur ou du syndic : écrivez-lui. Sans réaction de sa part, et si la salubrité du bâtiment se dégrade, informez les services de la mairie.',
  },
}

export default fiche
