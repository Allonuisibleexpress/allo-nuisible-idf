// Chenilles processionnaires à Nogent-sur-Marne : refonte des pages chenilles par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94052 : 32 455 habitants, 2,80 km², 11 597 hab/km²), dossier
// maquettes/outils/derat-blocs/dossiers/nogent-sur-marne.txt (Wikipédia : sous-préfecture, label « Commune touristique »,
// limitrophe du 12e arrondissement de Paris par le bois de Vincennes, coteau dominant une boucle de la Marne au sud et à l’est,
// rues en pente dont le bas de la rue Bauyn-de-Perreuse, point culminant au nord-est près du fort de Nogent (Maréchaux),
// bordée au sud par la Marne, île des Loups partagée avec Le Perreux-sur-Marne, six conseils de quartier depuis 2008,
// 14,7 % de maisons et 84,6 % d’appartements en 2009, 52,7 % de propriétaires occupants, 11,6 % de HLM, port de plaisance
// deuxième d’Île-de-France, bords de Marne réaménagés (bras mort comblé, centre nautique, port), guinguettes, viaduc de 1854,
// bois de Vincennes réaménagé entre 1855 et 1866, lac des Minimes près de la porte Jaune, pistes cyclables en bordure du bois,
// vestiges du château de Plaisance, château de Beauté rasé en 1626), OpenStreetMap via infos.py (parc des Artistes, parc
// Watteau, square d’Yverdon), photos de infos.py, IGN BD Forêt V2 (0 ha de forêt de pins). Saint-Maurice : 3,5 km (dossier).
// Limitrophes confirmées par un dossier : Paris 12e (dossier de Nogent, pas de page chenilles), Le Perreux-sur-Marne (dossier du
// Perreux : gare « en limite avec Nogent » ; île des Loups partagée), Champigny-sur-Marne (dossier de Champigny : la Marne marque
// la limite), Fontenay-sous-Bois (dossier de Fontenay, sans page chenilles). Vincennes, Joinville-le-Pont, Bry-sur-Marne : non
// confirmées, non citées comme voisines.
// Les cinq photos de quartier ne figurent sur aucune autre page refondue de la ville.
// Écarté : capacité du port et altitudes (absentes de l’extrait), personnes de l’histoire (rois, peintre, imprimeurs, industriel,
// écrivain), étymologie « dervo, chêne » (elle concerne une autre commune), emplacement des parcs et squares dans un quartier
// (non donné par le dossier), données scolaires (absentes du dossier).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94052', 'Nogent-sur-Marne')
const WIKI_NO = wiki('Nogent-sur-Marne', 'coteau, bois de Vincennes, Marne, quartiers, logement, port, histoire')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Un coteau qui descend vers la Marne, le bois de Vincennes pour voisin à l’ouest, des squares où les jeux d’enfants s’abritent sous les pins : à Nogent-sur-Marne, les deux processionnaires urticantes trouvent leurs arbres à quelques rues l’une de l’autre. Nous identifions l’espèce, retirons les nids et les détruisons, posons des écopièges sur les troncs. Méthodes mécaniques uniquement.',
  societe: {
    titre: 'Nogent-sur-Marne (94130) : votre société de lutte contre les chenilles processionnaires, entre bois et rivière',
    paras: [
      'Sur **2,80 km²** seulement vivent **32 455 Nogentais**, soit **11 597 habitants au km²** (geo.api.gouv.fr). Sous-préfecture du Val-de-Marne, la ville s’étage sur une pente tournée vers la **Marne**, dont une boucle la borde au sud et à l’est, d’où des rues très raides. À l’ouest, l’ancienne forêt devenue **bois de Vincennes**, rattaché à Paris, la sépare du 12e arrondissement ; au nord-est, le point le plus haut se trouve près du fort de Nogent, dans le secteur des Maréchaux (Wikipédia).',
      'D’après la Ville de Paris, l’espèce du chêne n’est présente que dans deux bois, Boulogne et Vincennes, ce dernier abritant aussi celle du pin. Nogent touche donc l’un des deux sites parisiens où la processionnaire du chêne est connue. Côté pins, l’inventaire forestier de l’IGN (BD Forêt) donne zéro hectare pour Nogent-sur-Marne : les nids du pin s’y cherchent sur des arbres isolés, jardins, résidences, squares et alignements. Le ministère de l’Agriculture rappelle que la femelle repère les silhouettes nettes sur fond clair ; un pin seul en haut d’une rue en pente fait parfaitement l’affaire.',
      'Saint-Maurice, d’où part notre équipe, n’est qu’à **3,5 kilomètres**. Avant chaque visite, notre **société de lutte contre les chenilles processionnaires** pose une seule question : pin ou chêne ? Deux saisons, deux gestes. Comptez **89 € TTC** au minimum pour le traitement d’un nid que l’on atteint sans perche ([le service chenilles en détail](/services/chenilles-processionnaires)). Pour un nid de guêpes ou de frelons dans un arbre du coteau, voyez aussi nos pages [guêpes à Nogent](/destruction-nid-guepes/nogent-sur-marne) et [frelons nogentais](/destruction-nid-frelon/nogent-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '11 597 hab/km²', texte: 'à Nogent selon geo.api.gouv.fr. Dans un tissu aussi serré, un arbre infesté a vite des dizaines de fenêtres pour voisines.', source: GEO },
    { valeur: '2 bois', texte: 'parisiens seulement abritent la processionnaire du chêne d’après la Ville de Paris : Boulogne et Vincennes. Le second borde Nogent à l’ouest.', source: PARIS_CHENILLES },
    { valeur: '84,6 %', texte: 'de résidences en appartement à Nogent au recensement de 2009 (Wikipédia) : l’arbre d’une cour dépend alors d’un syndic ou d’un bailleur, et son traitement aussi.', source: WIKI_NO },
    { valeur: '0 ha', texte: 'recensé en forêt de pins par l’IGN à Nogent. Le pin porteur de nids y pousse seul, en square, en cour ou dans un jardin en pente.', source: IGN_BDFORET },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Nogent-sur-Marne : berges, squares et parcs, cinq lieux à regarder de près',
    intro: 'Six conseils de quartier découpent la ville depuis 2008 (Wikipédia), parmi lesquels Les Viselets, Nogent Village ou Beauté Baltard. OpenStreetMap y recense aussi le parc des Artistes, le parc Watteau et le square d’Yverdon. Voici cinq lieux où l’on repère tôt un nid, avant le traitement.',
    zones: [
      {
        nom: 'Les bords de Marne, vus depuis l’île de Beauté',
        texte: 'La Marne borde Nogent au sud. Après la guerre, ses rives ont été remodelées : bras mort comblé, centre nautique, puis un port devenu le second port de plaisance francilien, derrière l’Arsenal (Wikipédia). Guinguettes, quais et promenades attirent du monde aux beaux jours, en pleine saison du chêne. Un nid accroché à un grand arbre de berge libère des poils qu’un coup de vent emmène loin, parfois à des centaines de mètres : la terrasse d’à côté n’est pas à l’abri.',
        photo: photoVille('nogent-sur-marne', 'bords-de-marne-ile-de-beaute.jpg', 'La Marne et ses berges arborées, photographiées depuis l’île de Beauté, à Nogent-sur-Marne', 'Les **bords de Marne** depuis l’île de Beauté : d’avril à juillet, les grands arbres des rives se regardent avant d’y poser sa nappe.', 'Contributeur Wikimedia Commons', 'CC BY-SA 1.0', 'https://commons.wikimedia.org/wiki/File:Marne_Nogent.JPG'),
      },
      {
        nom: 'Le square Leclerc et ses jeux sous les pins',
        texte: 'Au **square Leclerc**, l’aire de jeux est installée sous des pins. C’est le décor exact que redoute l’ARS, qui place sous les pins la période dangereuse, de janvier à mai ; la colonie qui descend au printemps cherche un sol meuble, parfois celui d’un bac à jeux. Le square est un espace public : un nid aperçu en hiver dans ces pins se signale à la mairie, qui fait intervenir ses agents formés et équipés.',
        photo: photoVille('nogent-sur-marne', 'square-leclerc.jpg', 'Des jeux pour enfants installés à l’ombre des pins du square Leclerc, à Nogent-sur-Marne', 'L’**aire de jeux du square Leclerc**, sous les pins : les poches de soie se repèrent dans les cimes dès l’hiver.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Leclerc_-_Nogent-sur-Marne_(FR94)_-_2023-02-25_-_1.jpg'),
      },
      {
        nom: 'Sous les arbres du parc Watteau',
        texte: 'OpenStreetMap recense le **parc Watteau**, dont l’aire de jeux s’abrite sous les arbres. Pour les parents, le réflexe tient en deux temps : sous un pin entre janvier et mai, sous un chêne entre avril et juillet, on lève les yeux avant de s’asseoir. Une plaque soyeuse sur un tronc ou une file au sol se signale aussitôt, et l’on éloigne les enfants sans écraser les chenilles.',
        photo: photoVille('nogent-sur-marne', 'parc-watteau-jeux.jpg', 'Toboggan et jeux d’enfants à l’ombre des arbres du parc Watteau, à Nogent-sur-Marne', 'L’**aire de jeux du parc Watteau** sous les arbres : au printemps, les parents vérifient troncs et branches avant la première glissade.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Watteau_-_Nogent-sur-Marne_(FR94)_-_2023-03-03_-_4.jpg'),
      },
      {
        nom: 'Le parc Dagobert, allée et pelouse',
        texte: 'Une allée qui longe une pelouse dégagée : le **parc Dagobert** offre le genre d’espace où un arbre isolé se détache nettement sur le ciel, ce qui suffit à guider une femelle du pin en été. À la fin de l’hiver, une colonie peut traverser la pelouse vers une bordure ensoleillée pour s’enterrer. Une procession ne se balaie pas, ne se tond pas, ne se déplace pas, rappelle l’ARS Auvergne-Rhône-Alpes : chaque geste répand des poils.',
        photo: photoVille('nogent-sur-marne', 'parc-dagobert.jpg', 'Une allée bordée de pelouse au parc Dagobert de Nogent-sur-Marne', 'L’**allée du parc Dagobert** : une procession du pin traversant la pelouse au printemps se contourne, sans tondeuse ni balai.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Dagobert_-_Nogent-sur-Marne_(FR94)_-_2021-02-13_-_2.jpg'),
      },
      {
        nom: 'Le square d’Yverdon, bancs et arbres taillés',
        texte: 'Bancs alignés, corbeille, arbres taillés : le **square d’Yverdon** ressemble aux petits jardins publics glissés entre les immeubles d’une ville où les appartements dominent. Avant de s’asseoir sous ses branches au printemps, un coup d’œil vers l’écorce et les fourches ne coûte rien. Pour les arbres d’une cour d’immeuble voisine, ce n’est plus la mairie mais le **syndic** ou le bailleur qui commande l’échenillage.',
        photo: photoVille('nogent-sur-marne', 'square-yverdon.jpg', 'Des bancs en ligne et des arbres taillés au square d’Yverdon, à Nogent-sur-Marne', 'Les **bancs du square d’Yverdon** : avant de s’y installer entre avril et juillet, on vérifie qu’aucune plaque de soie ne tapisse les troncs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Yverdon_-_Nogent-sur-Marne_(FR94)_-_2021-02-14_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pin ou chêne ? Quatre photos pour reconnaître les chenilles processionnaires à Nogent-sur-Marne',
    intro: 'À deux pas du bois de Vincennes, les deux espèces peuvent se croiser dans le même quartier, mais jamais sur le même arbre. Aiguilles : processionnaire du pin. Feuilles : processionnaire du chêne. Le calendrier et le traitement suivent. Pour d’autres insectes, consultez notre [page d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'La file indienne qui descend du pin au printemps',
        texte: 'Brunâtre, marquée de taches rougeâtres, très velue, elle ne dépasse pas **40 mm** (ARS Île-de-France). La Ville de Paris observe ses processions de la fin de l’hiver jusqu’à fin avril ou début mai. Elle part s’enfouir dans une terre meuble et chaude ; sur un coteau, une pente exposée au sud lui convient. À regarder de loin, sans jamais la toucher.',
        photo: { ...PH_PROCESSION, legende: 'Une **file indienne de processionnaires du pin** : à Nogent, elle peut dévaler une rue en pente vers un massif ensoleillé.' },
      },
      {
        nom: 'Le nid d’hiver blanc, orienté vers le soleil',
        texte: 'Tissé dès les premiers froids de **novembre**, au bout d’une branche bien exposée, il sert de chauffage à toute la colonie (ministère de l’Agriculture). Ordre de préférence des papillons : pin noir, pin maritime, pin sylvestre, pin d’Alep, et le cèdre en tout dernier. Vide au printemps, il reste dangereux à manipuler (Wikipédia).',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver dans un pin** : au square Leclerc comme dans un jardin du coteau, on le repère sans peine une fois l’hiver venu.' },
      },
      {
        nom: 'Le groupe du chêne, serré sur sa nappe de soie',
        texte: 'Jaunâtre, une ligne sombre sur le dos, elle atteint **50 mm** au plus (ARS Île-de-France). Elle ne quitte jamais les chênes et vit en groupe de **centaines** de chenilles, dans un nid plaqué sur le tronc ou une grosse branche. Ses poils, environ 200 microns, sont réunis en touffes urticantes (Wikipédia). Sa biologie en détail : [notre article sur l’espèce du chêne](/blog/chenille-processionnaire-du-chene).',
        photo: { ...PH_CHENE_NID, legende: 'Une **colonie de chenilles du chêne** sur son nid : près du bois de Vincennes, les chênes des jardins nogentais se surveillent d’avril à juillet.' },
      },
      {
        nom: 'Les rangs du chêne en marche sur l’écorce',
        texte: 'Selon la Ville de Paris, les premières processions du chêne ont lieu entre mai et mi-juillet ; on les voit rarement au sol, et le danger vient surtout du vent et des nids. D’après l’ARS Auvergne-Rhône-Alpes, ces chenilles restent hors du sol : la chrysalide se forme dans le nid, en juin.',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **rangs de chenilles du chêne sur un tronc** : au bord de la Marne, le vent peut porter leurs poils jusqu’aux terrasses.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Nogent-sur-Marne : saisons, bois de Vincennes, chiens et voisinage parisien',
    paras: [
      'Appliqué à Nogent, le découpage de l’ARS Île-de-France donne ceci. En **novembre**, le nid d’hiver du pin se construit. De **janvier à mai**, les pins sont à éviter ; les processions, d’après la Ville de Paris, durent jusqu’à fin avril ou début mai. D’**avril à juillet**, ce sont les chênes. De **fin juin à mi-août**, le papillon du pin vole et dépose ses œufs (ministère de l’Agriculture). Nos traitements s’y calent : on échenille les pins en hiver, on pose les colliers avant que les colonies descendent, on retire les nids de chêne entre printemps et été.',
      'Le bois de Vincennes, réaménagé entre 1855 et 1866, offre aux Nogentais un lieu de loisirs tout proche : on le rejoint pour gagner le lac des Minimes, du côté de la porte Jaune, à pied ou à vélo par les pistes qui le bordent (Wikipédia). Ce bois fait partie de Paris : un nid aperçu sur un de ses arbres se signale à la Ville de Paris, pas à la mairie de Nogent. Pour ses jardins et ses bois, la Ville de Paris décrit un échenillage chaque hiver, des pièges à gouttière sur les troncs et la destruction des nids du chêne en fin de printemps dans les lieux ouverts au public.',
      'Chiens et chats nogentais partagent les mêmes allées. L’ARS Île-de-France signale chez les animaux des lésions sévères, la langue et les muqueuses pouvant aller jusqu’à se nécroser. Une bave soudaine, une langue qui enfle, une respiration gênée : on enfile des gants, on ne frotte pas, on file chez le vétérinaire. Deux centres antipoison vétérinaires répondent chaque jour entre 8 h 30 et minuit, le 02 40 68 77 40 ou le 04 78 87 10 40. Près des troncs infestés, la laisse reste courte de janvier à juillet.',
      'D’un hiver à l’autre, la pression change : pour le pin, le ministère de l’Agriculture décrit des pullulations d’un à trois ans séparées par cinq à huit ans de calme ; pour le chêne, Wikipédia évoque des pullulations qui peuvent s’enchaîner quatre ou cinq années. Fin mai 2026, dans les Yvelines, le préfet a fermé au public une partie de la forêt de Rambouillet en raison de la processionnaire du chêne. Aucune méthode ne garantit qu’un arbre restera indemne : l’inspection d’hiver décide, chaque année, du traitement à mener.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Nogent-sur-Marne (94130) : quatre étapes, de la photo au suivi',
    etapes: [
      { t: 'La photo, depuis le trottoir ou le balcon', x: 'Une vue de l’arbre entier, une vue rapprochée du nid, prises à distance, puis un envoi par WhatsApp. À partir de ces images, nous reconnaissons l’espèce, dénombrons les poches, estimons la hauteur et l’accès (cour, jardin en pente, rue). Le tarif tombe avant tout déplacement : **89 € TTC** pour un nid à portée de main, **149 € TTC** quand il faut sortir la perche télescopique ; nacelle ou copropriété : **sur devis**.' },
      { t: 'Le retrait, protégé de la tête aux pieds', x: 'Combinaison, gants, masque et lunettes : le technicien sectionne la branche porteuse ou détache la poche, qui est ensuite détruite de manière sécurisée, sans laisser les poils s’échapper. L’échenillage du pin se fait de préférence en hiver ; les nids du chêne se retirent au printemps et en été.' },
      { t: 'Collier sur le tronc, leurres l’été', x: 'Quand un nid de pin dépasse la portée de la perche, un **écopiège** encercle le tronc avant la descente ; sa collerette guide les chenilles jusqu’à un sac rempli de terre. En été, des **pièges à phéromones** attirent et retiennent les papillons mâles, ce qui fait baisser les pontes.' },
      { t: 'Après le passage : calendrier et garantie', x: 'Nous laissons un planning pour la saison suivante, des conseils sur les **nichoirs à mésanges** et sur les arbres à planter. Notre **traitement** est couvert **1 an** ; sur demande, le syndic ou le bailleur reçoit une attestation du traitement réalisé.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Nogent-sur-Marne (94130) : cinq situations nogentaises',
    cas: [
      { t: 'Deux poches blanches dans le pin d’un jardin du coteau', x: 'Décembre : deux nids au sommet d’un pin qui surplombe la rue en contrebas. Toute la colonie est rassemblée dans la poche : moment idéal. Retrait à la perche, destruction sécurisée et, si une branche échappe à la perche, un collier posé avant la descente. **149 € TTC** pour un nid perché, devis dès qu’il y en a plusieurs.' },
      { t: 'Une file qui dévale un trottoir en pente', x: 'Mars : une procession descend le long d’un muret vers un massif exposé au sud. Rentrez enfants et chien, ne la piétinez pas, ne la balayez pas, photographiez-la de loin. Ensuite, le traitement remonte au pin d’où vient la file, dans votre jardin ou plus haut dans la rue : poches restantes enlevées, tronc ceinturé pour la saison prochaine.' },
      { t: 'Un nid de chêne dans la cour d’une copropriété', x: 'Juin : une plaque de soie sur le tronc du grand arbre de la cour, sous les fenêtres. Un copropriétaire envoie au syndic une photo datée ; celui-ci nous confie l’**élimination des nids**, puis archive l’attestation. Un arbre très haut entre deux immeubles peut demander une nacelle, sur devis.' },
      { t: 'Le chien rentré du bois de Vincennes, la gueule gonflée', x: 'Priorité à l’**urgence** vétérinaire : gants, aucun frottement, vétérinaire sans attendre. Si les chenilles étaient dans le bois, prévenez la Ville de Paris ; si elles sont dans votre jardin, nous intervenons.' },
      { t: 'Un vieux nid oublié dans un cèdre de Nogent Village', x: 'Sec, gris, il semble abandonné. Il l’est, mais ses poils gardent leur pouvoir urticant pendant des années, rappelle l’ARS Île-de-France. Le cèdre n’est choisi par la processionnaire du pin qu’en dernier recours. Retrait sous protection complète, exactement comme pour une poche habitée.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Nogent-sur-Marne : préfet, mairie, Ville de Paris, syndic, à chacun son rôle',
    paras: [
      'Le décret n° 2022-686 du 25 avril 2022 a classé les deux processionnaires, celle du pin et celle du chêne, parmi les espèces dont la prolifération nuit à la santé humaine (code de la santé publique, article D. 1338-1). Là où elles sont présentes, c’est le **préfet** qui fixe par arrêté les mesures à prendre (article R. 1338-4) ; le **maire** en contrôle l’exécution sur sa commune (article R. 1338-8) et peut nommer des référents. L’ARS Île-de-France précise que l’objectif est de réduire le risque sanitaire, ces espèces étant indigènes.',
      'À Nogent, trois cas se présentent. Arbre de rue, de square ou d’école publique : la commune. Arbre du bois de Vincennes : c’est Paris qui gère, le bois lui appartenant. Arbre privé : le propriétaire fait appel à une entreprise spécialisée, comme le recommande l’ARS, et règle le **traitement** ; en 2009, Wikipédia comptait 52,7 % de propriétaires parmi les occupants des résidences principales.',
      'Avec 84,6 % d’appartements, l’arbre de cour est l’affaire du **syndic** en copropriété, du bailleur dans un immeuble social (11,6 % de HLM en 2009, selon Wikipédia). À titre d’exemple, l’arrêté n° 2026-206 signé à Fresnes le 30 juin 2026 oblige propriétaires, syndics et bailleurs à contrôler leurs arbres et, si l’infestation présente un risque, à mandater une entreprise spécialisée. Nogent-sur-Marne a-t-elle un texte comparable ? La mairie vous renseignera.',
    ],
  },
  faq: [
    { q: 'Quel prix pour enlever un nid de chenilles processionnaires à Nogent-sur-Marne (94130) ?', a: 'Le tarif démarre à **89 € TTC** quand le nid s’attrape du sol et passe à **149 € TTC** s’il faut la perche télescopique. Nacelle, arbres multiples ou copropriété : **sur devis** gratuit ([tous les tarifs chenilles](/tarifs/chenilles-processionnaires)).' },
    { q: 'Ma maison touche le bois de Vincennes : risque-t-on de voir arriver la processionnaire du chêne ?', a: 'Le bois de Vincennes figure parmi les deux sites parisiens où la Ville de Paris a repéré l’espèce du chêne. Le vent transporte ses poils loin de l’arbre, à des centaines de mètres parfois (Wikipédia), et l’espèce peut coloniser un chêne de jardin. Inspectez vos chênes d’avril à juillet, vos pins en décembre.' },
    { q: 'Un nid sur un arbre du bois de Vincennes : à qui le signaler ?', a: 'Le bois fait partie de Paris : c’est la Ville de Paris qui gère ses arbres. Signalez aussi le nid à la mairie de Nogent si l’arbre borde une rue de la commune. Ne tentez rien vous-même.' },
    { q: 'Des nids dans les pins au-dessus de l’aire de jeux du square Leclerc : que faire ?', a: 'Éloignez les enfants et prévenez la mairie de Nogent-sur-Marne, responsable des squares publics, avec une photo. Parmi les exemples donnés par le ministère de la Santé figure le parc municipal : la destruction des nids peut y être rendue obligatoire si l’impact sanitaire est manifeste.' },
    { q: 'Promenade du chien vers le lac des Minimes : comment le protéger entre janvier et juillet ?', a: 'Gardez-le en laisse courte au pied des arbres, sans le laisser renifler sous les pins et les chênes, et contournez toute file au sol. Au retour, regardez sa gueule. Salivation, langue gonflée ou gêne respiratoire : gants et vétérinaire immédiatement.' },
    { q: 'Je roule sur la piste cyclable en bordure du bois : un risque pour moi ?', a: 'Surtout à l’arrêt : ne faites pas de pause sous un arbre porteur de nids et gardez des manches longues au printemps. En cas de démangeaisons, retirez les poils avec un ruban adhésif, douchez-vous et lavez vos habits à plus de 60 °C, conseille l’ARS Auvergne-Rhône-Alpes.' },
    { q: 'Je vis en appartement, comme la grande part des Nogentais : qui s’occupe de l’arbre de la cour ?', a: 'Le syndic en copropriété, le bailleur en logement social. Écrivez-lui avec une photo datée. Après notre intervention, il reçoit l’attestation, utile pour informer les résidents.' },
    { q: 'Mon jardin est en pente sur le coteau : où les chenilles du pin vont-elles s’enterrer ?', a: 'Dans un sol chaud et meuble, au soleil, à quelques centimètres de profondeur (ministère de l’Agriculture) : talus exposé, massif, potager. Ces endroits restent urticants des années durant (ARS Île-de-France) : gants obligatoires pour y jardiner.' },
    { q: 'Je déjeune en terrasse au bord de la Marne au printemps : dois-je m’inquiéter ?', a: 'Choisissez une table loin d’un tronc tapissé de soie : d’avril à juillet, les poils du chêne partent avec le vent. Si vous voyez un nid au-dessus d’une terrasse, prévenez l’établissement, qui fera traiter l’arbre s’il lui appartient.' },
    { q: 'Qui faut-il prévenir pour un nid au parc Watteau ou au parc Dagobert ?', a: 'La mairie de Nogent-sur-Marne, qui gère les espaces verts publics de la commune ou saura vous orienter. Précisez quel arbre, ajoutez une photo, et gardez les enfants loin du tronc d’ici là.' },
    { q: 'Pourquoi la Ville de Paris ne plante-t-elle plus de pins partout ?', a: 'D’après sa page sur les chenilles, elle ne plante plus de pins que là où le public passe peu. Une piste à retenir pour un jardin nogentais : à côté d’un bac à sable ou d’une terrasse, choisissez une autre essence.' },
    { q: 'Gouttière ou collerette : quelle différence entre les pièges sur tronc ?', a: 'La Ville de Paris parle de pièges à gouttière posés sur les troncs ; Wikipédia décrit une collerette qui guide les chenilles vers un sac de terre. Le principe est le même : intercepter la colonie qui descend, en complément du retrait des nids.' },
    { q: 'Après un contact, combien de jours dure l’éruption ?', a: 'L’ARS Auvergne-Rhône-Alpes indique un délai d’apparition d’une à douze heures et une durée de 10 à 18 jours. Gêne respiratoire ou allergie sévère : 15 ou 112. Pour le reste, un médecin, ou le 01 40 05 48 48 du centre antipoison.' },
    { q: 'Un vieux nid vide présente-t-il encore un danger ?', a: 'Oui. Wikipédia rappelle qu’un nid du pin est dangereux à manipuler, même vide, et l’ARS Île-de-France que les poils y restent irritants plusieurs années. Il se retire donc sous protection complète, comme s’il était habité.' },
    { q: 'Combien de chenilles vivent dans un nid ?', a: 'Pour le pin, le ministère de l’Agriculture évoque des colonies de 200 individus en moyenne à l’éclosion ; pour le chêne, Wikipédia parle de centaines de chenilles par nid. Chacune porte des centaines de milliers de poils, selon l’ARS Auvergne-Rhône-Alpes.' },
    { q: 'Pulvérisez-vous un produit contre les chenilles ?', a: 'Non. Il existe un produit phytosanitaire, le Bacillus thuringiensis, épandu sur les jeunes chenilles avant qu’elles ne processionnent ; nous ne le proposons pas. Notre approche se passe d’insecticide : nids retirés, colliers écopièges, leurres à phéromones, nichoirs.' },
    { q: 'Les mésanges peuvent-elles nous aider dans un jardin de ville ?', a: 'En appoint. Jusqu’à 500 chenilles avalées chaque jour par une mésange, selon la Ville de Paris ; Wikipédia mentionne un essai mené en Belgique, avec un nichoir posé tous les 30 mètres. Les mésanges charbonnières visent les chenilles âgées ; l’échenillage reste indispensable.' },
    { q: 'Faut-il craindre que les chenilles du chêne s’enfouissent dans la pelouse ?', a: 'Non, l’arbre leur suffit : elles se transforment en chrysalide dans le nid, en juin (Wikipédia), et l’ARS Auvergne-Rhône-Alpes confirme qu’elles ne descendent pas s’enterrer. Le danger, ce sont les nids et les poils que le vent arrache.' },
    { q: 'Quelles communes limitrophes de Nogent-sur-Marne desservez-vous ?', a: 'Toutes, et deux d’entre elles ont leur page : [Le Perreux-sur-Marne](/chenilles-processionnaires/le-perreux-sur-marne), qui partage avec Nogent l’île des Loups, et [Champigny-sur-Marne](/chenilles-processionnaires/champigny-sur-marne), sur l’autre rive de la Marne. Fontenay-sous-Bois et le 12e arrondissement de Paris, limitrophes aussi, sont desservis depuis Saint-Maurice.' },
    { q: 'Un dimanche soir, une urgence chenilles à Nogent-sur-Marne : venez-vous ?', a: 'Oui, nous travaillons 7j/7, y compris en soirée et le week-end. Poche de soie au-dessus d’un toboggan, procession devant une école ou une crèche : il y a **urgence**. Envoyez une photo sur WhatsApp ou composez le 07 68 07 72 19 ; vous connaissez le tarif avant notre départ.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_NO,
    IGN_BDFORET,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    SANTE_FR,
    ARS_ARA,
    PARIS_CHENILLES,
    SENAT_DECRET,
    PREF78_RAMBOUILLET,
    FRESNES_ARRETE,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Nogent-sur-Marne (94130) : l’essentiel en sept lignes',
      points: [
        '**Sous les pins, janvier à mai ; sous les chênes, avril à juillet** : périodes à risque selon l’ARS.',
        '**Le bois de Vincennes en voisin** : la Ville de Paris y signale les deux processionnaires.',
        '**Aucune pinède** d’après l’IGN : on cherche les nids du pin dans les squares, cours et jardins.',
        '**Combien ?** 89 € TTC le nid à portée, 149 € TTC s’il faut la perche, devis pour le reste ([tarifs](/tarifs/chenilles-processionnaires)).',
        '**Zéro insecticide** : nids enlevés, colliers sur les troncs, leurres, nichoirs.',
        '**Qui s’en charge ?** La mairie, ou Paris pour le bois ; pour un arbre privé, propriétaire, syndic ou bailleur.',
        '**Un an de garantie**, une attestation si besoin, une équipe à 3,5 km (Saint-Maurice).',
      ],
    },
    barometre: 'Nos sources sur les chenilles : agences régionales de santé (Île-de-France, Auvergne-Rhône-Alpes), Santé.fr, ministère de l’Agriculture, Ville de Paris, Wikipédia. Sur Nogent : Wikipédia, OpenStreetMap, l’inventaire forestier de l’IGN et geo.api.gouv.fr. Le cycle complet est expliqué dans [notre article sur le cycle et les dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'À Versailles, nous avons filmé un retrait à la perche télescopique : un pin d’abord, des cèdres ensuite, sans nacelle. La biologie de l’espèce est détaillée dans [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    methodes: {
      titre: 'Échenillage, colliers et leurres : comment nous traitons les chenilles processionnaires à Nogent-sur-Marne',
      intro: 'Pin d’un square, chêne d’une cour d’immeuble, cèdre d’une maison ancienne de Nogent Village : on choisit l’outil selon l’espèce, la période et la hauteur de la poche.',
      items: [
        { t: 'Enlever et détruire les nids', x: 'Chaque poche est coupée, à la main ou à la perche télescopique, puis détruite sans que ses poils se dispersent. Pour le pin, l’hiver convient, idéalement après une nuit froide (Wikipédia) ; pour le chêne, la fin du printemps ou le début de l’été ([retrait manuel d’un nid de chêne](/blog/nid-processionnaire-du-chene-retrait-manuel)).' },
        { t: 'L’écopiège', x: 'Posé sur le fût en fin d’hiver, il arrête la colonie dans sa descente et la dirige vers un sac de terre. Solution de repli quand la perche ne suffit pas.' },
        { t: 'Les pièges à phéromones', x: 'Installés l’été à proximité des arbres, ils retiennent les mâles : moins d’accouplements, moins d’œufs l’an suivant.' },
        { t: 'Nichoirs et gîtes', x: 'Les mésanges mangent les grosses chenilles, les chauves-souris chassent les papillons : une aide en ville, pas un remplaçant de l’échenillage.' },
        { t: 'Ce que nous écartons', x: 'La pulvérisation de Bacillus thuringiensis, produit phytosanitaire que nous ne proposons pas. Et toute manipulation qui ferait tomber un nid entier dans une cour.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier vos arbres nogentais à notre société de lutte contre les chenilles processionnaires',
      items: [
        { t: 'Un prix annoncé sur photo', x: 'Prix communiqué sur photo : 89 € TTC minimum, 149 € TTC avec perche, devis gratuit sinon.' },
        { t: 'Pin ou chêne, sans erreur', x: 'Chaque espèce a sa saison de traitement : nous la respectons.' },
        { t: 'Des poils maîtrisés', x: 'Nids détruits de façon sécurisée, jamais lâchés dans une cour.' },
        { t: 'Des techniciens protégés', x: 'Combinaison, gants, masque, lunettes à chaque intervention.' },
        { t: 'Un suivi annuel', x: 'Pour l’hiver d’après : planning, colliers, leurres et nichoirs.' },
        { t: 'Saint-Maurice, à 3,5 km', x: 'Depuis notre base, nous rejoignons Nogent rapidement, 7j/7.' },
      ],
    },
    attente: {
      titre: 'Chenilles à Nogent-sur-Marne : que faire avant notre arrivée ?',
      faire: [
        'Photographier l’arbre **depuis la rue ou le balcon**, sans s’en approcher.',
        'Écarter **enfants, chiens et chats** du tronc.',
        'Rentrer le **linge** étendu sur le balcon ou dans la cour.',
        'Bien laver **fruits et légumes** du jardin.',
        'Passer en machine, à plus de 60 °C, les **habits** portés sous l’arbre.',
      ],
      eviter: [
        '**Balayer ou tondre** une procession.',
        'Décrocher le nid au **bâton** ou au jet.',
        'Toucher une chenille ou un cocon, **même mort**.',
        'Toucher ses **yeux** sans s’être lavé les mains.',
        'Lâcher le chien au **pied du tronc**.',
      ],
      note: 'Éviter que les nids reviennent : [traitement et prévention des chenilles processionnaires](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Nogent-sur-Marne, quatre éléments fixent le coût du traitement : l’espèce, le nombre de poches, leur hauteur et l’accès. Un pin au fond d’une cour enclavée ne s’aborde pas comme un arbre de jardin. Le montant est donné sur photo.',
    garantie: {
      titre: 'Garantie d’un an sur nos traitements des chenilles à Nogent-sur-Marne',
      paras: [
        'Voir un nid réapparaître sur un arbre traité ne prouve pas un échec : pour pondre, la femelle du pin parcourt parfois quelques kilomètres, et le bois de Vincennes est à côté. Premier réflexe : remonter à la source de la colonie.',
        'Jusqu’à **un an** après notre passage, tout nouveau nid sur les arbres traités entraîne notre retour : constat sur place, puis intervention selon le devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, commerces : le traitement des chenilles processionnaires dans les cours et jardins de Nogent-sur-Marne',
      intro: 'Dans une ville d’appartements, l’arbre d’une cour se gère à plusieurs : un planning annuel simplifie tout.',
      items: [
        { t: 'Copropriétés', x: 'Relevé des arbres de cour, devis arbre par arbre, attestation pour l’assemblée générale.' },
        { t: 'Organismes HLM', x: 'Calendrier d’interventions sur les espaces verts des résidences, une attestation par site.' },
        { t: 'Restaurants et guinguettes des bords de Marne', x: 'Terrasses sous les arbres : contrôle au printemps, retrait des nids avant l’ouverture.' },
        { t: 'Crèches et écoles privées', x: 'Intervention planifiée avant la saison à risque, quand les enfants sont absents.' },
      ],
    },
    prevention: {
      titre: 'Nogent-sur-Marne : quatre saisons pour que les chenilles processionnaires ne reviennent pas après le traitement',
      items: [
        { t: 'Décembre : on compte les poches', x: 'Les nids d’hiver sont tissés et se voient de la rue.' },
        { t: 'Fin d’hiver : l’écopiège', x: 'Il retient les colonies que la perche n’a pas atteintes.' },
        { t: 'Été : les phéromones', x: 'Moins de mâles, moins de pontes pour l’hiver suivant.' },
        { t: 'Automne : des nichoirs', x: 'Installés tôt, ils attirent les mésanges au printemps.' },
        { t: 'Plantation : la bonne essence', x: 'Ni pin ni chêne à côté des jeux ou de la terrasse.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Nogent-sur-Marne (94130) : réponse rapide, 7j/7',
      paras: [
        'Un nid dans les pins d’une aire de jeux, une procession devant une école, un chien qui a léché une chenille : chacune de ces scènes est une **urgence**. Si une personne respire mal, appelez d’abord le 15 ou le 112.',
        'Côté arbre, une photo sur WhatsApp ou un appel au **07 68 07 72 19** suffit : notre **société de lutte contre les chenilles processionnaires** vous donne le prix du traitement à distance, et l’**exterminateur de chenilles processionnaires** quitte Saint-Maurice (3,5 km) avec sa perche et sa tenue de protection.',
      ],
    },
    mairieNote: 'Arbre de rue, de square ou d’école publique à Nogent-sur-Marne : le nid se signale à la **mairie**, qui veille à l’application des règles sur la commune. Pour un arbre du bois de Vincennes, adressez-vous à la Ville de Paris, qui gère ses arbres.',
  },
}
export default fiche
