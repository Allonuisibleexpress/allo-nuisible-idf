// Puces à Corbeil-Essonnes (91100), refonte du 24/12/2026. Fil de la page : des puces sans animal à la maison (rongeurs, chats errants,
// caves, vieux bâti, logement resté vide). Faits : geo.api (91174), Insee RP 2023 (24 905 logements, 5 253 maisons, 2 562 vacants soit
// 10,3 %, (1 419 + 1 535) / 21 663 = 13,6 % de résidences principales d’avant 1946, 60,7 % de locataires, 2 hôtels et 127 chambres),
// article Wikipédia (dossier derat-blocs). Seule limitrophe avec page puces : Évry-Courcouronnes.
// Écartés : entreprises et usines, Grands Moulins comme site infesté, hôpital, nombre de logements sociaux de 2009 (chiffre incomplet),
// présence de rats ou de chats errants dans un lieu nommé, caves d’immeubles précis.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('91174', 'Corbeil-Essonnes')
const WIKI_VILLE = wiki('Corbeil-Essonnes', 'fusion de 1951, Seine et Essonne, îles, relief, dix-neuf quartiers, gares, communes limitrophes')
const INSEE_COR = { label: 'Insee, dossier complet, Corbeil-Essonnes (91174) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91174' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: '« Mais nous n’avons pas de chat ! » À Corbeil-Essonnes, bien des histoires de puces peuvent commencer par cette phrase. L’hôte existe pourtant : une souris derrière un doublage, un matou qui dort dans la courette, un locataire parti avec son chien. Nous cherchons cet invité discret, puis nous traitons le logement et les endroits où il a dormi.',
  societe: {
    titre: 'Société de désinsectisation à Corbeil-Essonnes (91100) : trouver l’hôte caché, puis éliminer ses puces',
    paras: [
      'Une puce ne naît pas de la poussière ni d’un ménage négligé. Il lui faut, à un moment ou à un autre, un animal à sang chaud. Quand la famille n’en possède pas, le raisonnement s’inverse : au lieu de suivre le chien, on cherche qui est passé. Les rongeurs et les animaux sauvages peuvent introduire des puces dans un bâtiment, rappelle le NPIC, un centre d’information rattaché à l’université d’État de l’Oregon.',
      'Le cadre local se prête à l’enquête. Corbeil et Essonnes, réunies en **1951**, gardent deux centres, une rivière partagée en bras, des maisons de ville, des tours et des pavillons. Sur les résidences principales recensées par l’Insee, **2 954** datent d’avant 1946. Un mur qui a traversé un siècle a pu connaître des percements, des caves transformées, des portes condamnées. Ce sont des indices à relire, sans jamais conclure avant d’avoir vu.',
      'Notre métier tient en deux volets. La **société de désinsectisation** traite sols, plinthes et textiles ; si des rats ou des souris sont en cause, notre équipe prend aussi en charge la [dératisation à Corbeil-Essonnes](/deratisation/corbeil-essonnes). Les techniciens sont **Certibiocide** et viennent de Saint-Maurice chaque jour, week-end et soirée compris. Un seul interlocuteur pour l’insecte et pour son transporteur : c’est ce qui évite de recommencer.',
    ],
  },
  chiffres: [
    { valeur: '95 %', texte: 'environ des puces d’un foyer infesté se trouvent dans l’habitat, sous forme d’œufs, de larves et de cocons. Que l’animal soit reparti, chassé ou inconnu ne change rien à ce stock.', source: WIKI_FELIS },
    { valeur: '13,6 %', texte: 'des résidences principales de la commune ont été achevées avant 1946 (2 954 logements). C’est une indication sur l’âge des murs, pas sur leur état : beaux planchers et caves saines existent aussi.', source: INSEE_COR },
    { valeur: '2 562', texte: 'logements étaient vacants à Corbeil-Essonnes au recensement de 2023, soit 10,3 % du parc. Dans un logement inoccupé, la sortie des puces peut être retardée jusqu’à l’arrivée de nouveaux habitants.', source: INSEE_COR },
    { valeur: '25 œufs', texte: 'par jour, à peu près, pour une seule femelle de puce du chat. Un animal de passage qui choisit votre cave pour dormir une semaine peut donc laisser derrière lui de quoi vous occuper longtemps.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Corbeil-Essonnes (91100) : cinq décors, cinq pistes quand il n’y a pas d’animal',
    intro: 'L’hôte invisible ne se cache pas au même endroit dans une maison au bord de l’eau et en haut d’une tour. Ces cinq secteurs servent d’exemples de recherche. Nous n’affirmons pas que des puces s’y trouvent, seulement ce que nous y vérifierions chez vous.',
    zones: [
      {
        nom: 'Le vieux Corbeil, autour de Saint-Spire',
        texte: 'Le centre historique de Corbeil occupe le bas de la ville, à la même altitude que la Seine. Dans une maison de bourg, les pièces ont pu être divisées, réunies, redivisées. Un escalier de cave peut déboucher dans une cuisine, une gaine filer derrière un placard. Nous regardons si ces passages laissent entrer une souris, si un plancher ancien garde des débris, et si le rez-de-chaussée a été longtemps fermé. Trois questions, trois hôtes possibles, et une seule bonne réponse pour bâtir le traitement.',
        photo: photoVille('corbeil-essonnes', 'porche-cloitre.jpg', 'Grand arc gothique en pierre flanqué de deux tourelles à toit pointu, maisons claires visibles à travers le passage', 'Le **porche du cloître Saint-Spire** : dans les maisons de bourg, on remonte la piste des puces de la cave au plancher.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_Porche_Clo%C3%AEtre.JPG'),
      },
      {
        nom: 'Au bord de l’Essonne, murs de pierre et jardins',
        texte: 'La rivière se divise et se rejoint, dessinant **six îles** dans la plaine, selon Wikipédia. Une maison proche de l’eau n’attire pas les puces à cause de l’eau : elle peut simplement offrir à des rongeurs une berge, un muret, un soupirail. Côté jardin, l’ombre humide sous une remise convient mieux aux jeunes puces qu’un gazon ensoleillé. Notre visite commence alors par le pied de mur, la grille d’aération et le tas de bois, avant même le salon.',
        photo: photoVille('corbeil-essonnes', 'essonne-rue-paris.jpg', 'Eau calme au pied d’un haut mur de moellons percé d’une arche sombre, fenêtres au-dessus et arbustes sur la rive', 'Un bras de l’**Essonne** contre un mur de pierre : chez un riverain, nous contrôlons grilles, soupiraux et pieds de mur.', 'poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_-_2020-08-26_-_IMG_1030.jpg'),
      },
      {
        nom: 'Les Tarterêts et les logements en étage',
        texte: 'Au nord de la voie ferrée, les **Tarterêts** font partie des grands ensembles construits après la guerre. En hauteur, sans chien ni chat, trois pistes restent ouvertes : l’occupant précédent, un canapé récupéré, un rongeur monté par une gaine. Demandez au gardien si le logement est resté vide et si d’autres locataires se plaignent. Une plainte isolée oriente vers l’appartement ; plusieurs, à des étages voisins, vers les parties communes.',
        photo: photoVille('corbeil-essonnes', 'tarterets.jpg', 'Tours d’habitation claires derrière un terrain de sport grillagé, butte herbeuse et lampadaires boules', 'Les tours des **Tarterêts** : en étage, l’ancien occupant et le meuble récupéré passent avant l’hypothèse du jardin.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_Les_Tarter%C3%AAts.JPG'),
      },
      {
        nom: 'Moulin-Galant et les pavillons du sud-ouest',
        texte: 'La petite gare de **Moulin-Galant**, sur le RER D, dessert le sud-ouest de la commune, vers Villabé. En pavillon, l’hôte inconnu a l’embarras du choix : vide sanitaire, garage, dessous d’escalier extérieur, niche inutilisée. Un chat sans maître n’a besoin que d’un coin sec et tranquille. Si vous trouvez un creux garni de poils ou une odeur tenace, ne touchez à rien, photographiez et envoyez-nous l’image.',
        photo: photoVille('corbeil-essonnes', 'gare-moulin-galant.jpg', 'Petite gare claire à volets verts au sommet d’un talus herbeux, escalier à rampe et arbres alignés', 'La **gare de Moulin-Galant** : dans une maison avec garage et vide sanitaire, l’animal de passage laisse des traces à chercher.', 'Poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Moulin-Galant_-_20131111_134705.jpg'),
      },
      {
        nom: 'Brique, meulière et petites activités le long de la rivière',
        texte: 'Tourelles de brique, façades de meulière, anciens bâtiments de travail : le passé industriel de la ville a laissé des volumes que l’on habite, que l’on loue ou que l’on utilise comme réserve. Un local fermé de longue date mérite une visite préalable. On y entre en chaussures fermées, on regarde ses chevilles, on repère crottes, nids ou couvertures abandonnées. Mieux vaut découvrir des puces avant de livrer les cartons qu’après.',
        photo: photoVille('corbeil-essonnes', 'tour-bord-essonne.jpg', 'Tourelle carrée en brique claire à frise rouge, maison de meulière mitoyenne et rivière sombre à leur pied', 'Tourelle de brique et **maison de meulière** au bord de l’Essonne : un volume longtemps fermé s’inspecte avant d’y entreposer quoi que ce soit.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bâtiment_près_Rivière_Essonne_-_Corbeil-Essonnes_(FR91)_-_2023-10-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Est-ce bien une puce ? Les preuves à réunir dans un logement de Corbeil-Essonnes sans animal',
    intro: 'Sans chien qui se gratte, le doute dure plus longtemps, et l’on accuse les moustiques, le matelas, la lessive. Il faut des preuves. Le ruban adhésif, la lampe de poche et l’appareil photo du téléphone suffisent pour les réunir.',
    items: [
      {
        nom: 'La preuve qui saute',
        texte: 'Capturez-la avec un ruban adhésif au bas d’une chaussette claire. Vous devez voir un corps brun foncé de **1 à 3 mm**, comprimé comme un pépin posé sur la tranche, et aucune aile. Dans plus de **90 %** des cas relevés sur des chiens et des chats, il s’agit de la puce du chat. L’espèce exacte ne se lit pas à l’œil nu : une photo nette nous permet au moins de confirmer que c’est une puce.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** : même sans chat au foyer, c’est la première espèce envisagée à Corbeil-Essonnes.' },
      },
      {
        nom: 'La preuve qui rampe',
        texte: 'Dans les débris d’un aspirateur ou au fond d’une couverture oubliée à la cave, un petit ver blanc sans pattes peut être une larve. Elle représente **35 %** d’une population et signe un point important : des œufs ont été déposés ici même. En trouver dans un cellier, c’est savoir où l’hôte dormait. Gardez un échantillon dans un pot fermé et évitez de vider le reste sur le palier.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : trouvée dans une cave ou un cellier, elle indique que l’animal inconnu y a séjourné.' },
      },
      {
        nom: 'La preuve qui attend',
        texte: 'Un grumeau de la taille d’un grain, couvert de poussière, accroché au bas d’un mur : le **cocon** passe pour un déchet. Son occupante peut y rester **jusqu’à un an** au frais (université de Californie). C’est ce qui rend plausible la piste d’un locataire parti depuis des mois, ou celle d’un chat qui ne vient plus. L’absence actuelle de l’hôte n’innocente personne.',
        photo: { ...PH_COCONS, legende: 'Des **cocons au bas d’un mur** : le témoin silencieux d’un animal qui n’est peut-être plus là.' },
      },
      {
        nom: 'La preuve sur votre peau',
        texte: 'La marque la plus banale est un petit groupe de boutons rouges sous le genou. Elle ne suffit pas à accuser, mais sa géographie parle : piqûres après être descendu à la cave, après avoir jardiné, ou au saut du lit ? Notez l’endroit et l’heure pendant trois jours. Notre comparatif des [piqûres de punaise, puce et moustique](/blog/piqures-punaise-puce-ou-moustique-difference) vous aidera, et un médecin ou un pharmacien répondra pour la santé.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres groupées** : relevez où vous étiez juste avant, la cave et le salon ne racontent pas la même histoire.' },
      },
    ],
  },
  local: {
    titre: 'Puces sans animal à Corbeil-Essonnes : l’enquête, suspect par suspect',
    paras: [
      '**Premier suspect, le rongeur.** Des crottes sombres derrière la cuisinière, un sac de graines grignoté, un grattement au plafond : si ces signes accompagnent les piqûres, la piste est sérieuse. Attention à l’ordre des opérations. Faire partir les souris sans s’occuper du sol laisse en place œufs, larves et cocons ; traiter le sol sans fermer le passage laisse entrer les suivantes. Nous organisons les deux ensemble, et notre page [souris à Corbeil-Essonnes](/souris/corbeil-essonnes) explique comment repérer les accès.',
      '**Deuxième suspect, le chat errant.** Il a ses habitudes : une bâche, un soupirail, la tiédeur d’une chaufferie. Ne cherchez pas à l’attraper et ne l’empoisonnez jamais. La mairie peut vous dire à qui signaler un animal sans maître. Notre part consiste à traiter l’endroit où il couchait et les pièces où ses puces ont suivi quelqu’un, puis à vous montrer l’ouverture à fermer, une fois certain qu’aucun animal n’est resté derrière.',
      '**Troisième suspect, l’ancien occupant.** Un logement sur dix environ était vacant au dernier recensement. Entre le départ d’un locataire et l’arrivée du suivant, une puce peut patienter. Interrogez le propriétaire, le gardien, la voisine : y avait-il un chien ? Un paillasson usé, un rebord griffé, des poils dans une grille de ventilation répondent parfois mieux qu’eux. L’histoire de ce logement qui se réveille est racontée dans [puces et logement vide](/blog/puces-retour-de-vacances-logement-vide).',
      '**Dernier suspect, l’objet.** Un fauteuil descendu d’un grenier, un tapis trouvé sur un trottoir, une caisse de couvertures donnée par un ami qui a trois chats. Les puces ne se nourrissent pas du velours, mais leurs cocons s’y accrochent. Reprenez la liste de ce qui est entré chez vous depuis deux mois. Si un objet correspond au début des piqûres, isolez-le sans le secouer et parlez-nous-en ; l’article [puces à la maison sans animal](/blog/puces-maison-sans-animal) complète cette liste.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Corbeil-Essonnes (91100) : une enquête, puis une action coordonnée',
    etapes: [
      { t: 'L’interrogatoire, au téléphone', x: 'Depuis quand ? Dans quelle pièce ? Qui habitait là ? Entendez-vous du bruit la nuit ? Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp, avec vos photos. Un appartement se traite **dès 120 € TTC**, une maison avec cave ou un local professionnel fait l’objet d’un devis gratuit ([prix d’un traitement des puces](/tarifs/puces)).' },
      { t: 'La visite, de bas en haut', x: 'Nous commençons par le point le plus bas : cave, vide sanitaire si l’accès existe, soupirail, garage. Crottes, poils, nids, couvertures abandonnées sont relevés. Puis viennent le rez-de-chaussée, les gaines, les plinthes, les fentes du plancher et les textiles. Les combles ferment la marche si un bruit ou une trace les désigne.' },
      { t: 'Le traitement, au bon endroit', x: 'Un **insecticide professionnel associé à un régulateur de croissance** est appliqué sur les sols et les textiles des pièces concernées, ainsi qu’au lieu de couchage de l’hôte lorsqu’il est accessible. La **vapeur sèche** traite fauteuils, coussins et literie. Si des rongeurs sont confirmés, nous vous proposons une dératisation et nous accordons les deux interventions.' },
      { t: 'La fermeture du dossier', x: 'Vous aspirez tous les jours ou un jour sur deux pendant deux semaines et, si une dératisation a lieu, vous laissez les postes en place. Nous vous remettons une attestation, qui peut être jointe à un courrier au bailleur. Si l’activité persiste, un second passage est possible au titre de la **garantie 1 an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Corbeil-Essonnes (91100) : cinq scénarios types, cinq hôtes différents',
    cas: [
      { t: 'La cave et le chat de personne', x: 'Scénario type : une cave à la porte disjointe, un vieux matelas debout contre le mur. Chaque descente se solde par deux boutons. L’occupant, sans animal, remonte des puces sur son pantalon. On traite la cave et l’entrée du logement, on évacue le matelas emballé, on ferme la porte quand la place est libre.' },
      { t: 'La souris du doublage', x: 'Scénario type : cuisine d’une maison ancienne, bruits derrière la cloison, piqûres devant l’évier. Les pièges seuls n’y suffiraient pas, l’insecticide seul non plus. Nous menons les deux de front, puis nous rebouchons ou faisons reboucher le passage du tuyau par lequel tout est arrivé.' },
      { t: 'L’appartement resté vide six mois', x: 'Scénario type : peinture fraîche, sol nettoyé, clés remises. Trois jours plus tard, les chevilles brûlent. Le ménage de remise en location n’a pas délogé les cocons collés aux plinthes. Le locataire écrit au bailleur, joint ses photos, et le traitement couvre tout l’appartement, y compris les pièces encore sans meubles.' },
      { t: 'La remise du jardin', x: 'Scénario type : on y range tondeuse, transats et sacs de tissu. Quelqu’un y a dormi, à quatre pattes. En rapportant les transats sur la terrasse au printemps, la famille rapporte aussi des puces. Tri, lavage à 60 °C, mise en lumière, traitement ciblé de la remise si l’inspection le justifie, et contrôle du séjour.' },
      { t: 'Le local repris pour une activité', x: 'Scénario type : une réserve fermée depuis longtemps, reprise pour stocker du textile. Avant d’y poser les cartons, on inspecte, on traite si besoin et on prévoit une dératisation si des rongeurs ont laissé des traces. L’attestation accompagne l’état des lieux professionnel, et les cartons restent surélevés les premières semaines.' },
    ],
  },
  quiPaie: {
    titre: 'Sans animal, qui paie le traitement des puces à Corbeil-Essonnes ?',
    paras: [
      'C’est la situation où la réponse se discute le moins facilement à l’oral et le mieux par écrit. Un locataire sans animal, piqué peu après son arrivée, peut s’appuyer sur la loi du 6 juillet 1989 : le bailleur doit remettre un logement exempt de toute infestation d’espèces nuisibles et parasites. Le site service-public.fr mentionne lui aussi l’absence d’animaux nuisibles parmi les critères de décence. Précisez dans votre courrier que vous ne possédez ni chien ni chat, et datez les premières piqûres.',
      'Si l’enquête désigne une cave commune, une cour ou une gaine, l’affaire dépasse votre porte. Le **syndic** ou le **bailleur** doit être informé, car traiter un appartement au-dessus d’un gîte intact ne tient pas. Les frais de désinsectisation des parties communes peuvent ensuite entrer dans les charges récupérables. À Corbeil-Essonnes, **60,7 %** des résidences principales sont occupées par des locataires (Insee) : garder une copie de chaque échange est une précaution simple.',
      'Et chez un propriétaire occupant ? Il règle le traitement de son logement, mais peut demander que les communs soient traités en parallèle lors d’une assemblée ou par courrier au syndic. Quand l’origine reste incertaine, un constat vaut mieux qu’une accusation : notre attestation précise la date et le lieu de l’intervention. En cas de blocage, tournez-vous vers l’ADIL ou un conciliateur. À lire aussi : [nuisibles, qui paie quoi ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment peut-on avoir des puces sans chien ni chat ?', a: 'Par un rongeur, un animal errant, l’ancien occupant du logement ou un objet qui a servi de couchage. À Corbeil-Essonnes, nous examinons ces quatre pistes dans cet ordre, sauf si votre récit en désigne une d’emblée. La maison peut être parfaitement tenue, cela n’entre pas en ligne de compte.' },
    { q: 'Je suis piqué chaque fois que je descends à la cave : que dois-je faire ?', a: 'Limitez les descentes, portez des chaussures montantes et des chaussettes claires, puis regardez-les en remontant. Ne rapportez aucun textile. Prenez une photo du sol, des angles et d’éventuelles crottes. Si la cave est commune, avertissez par écrit le syndic ou le bailleur.' },
    { q: 'Les puces des souris piquent-elles l’homme ?', a: 'Une puce apportée par un rongeur peut piquer les personnes du logement. Pour l’occupant, la distinction change peu de choses : le logement se traite et l’accès des rongeurs se ferme. Ce qui compte est de ne pas oublier l’un des deux.' },
    { q: 'Faut-il d’abord éliminer les rongeurs ou d’abord les puces ?', a: 'Les deux se préparent en même temps. Retirer les rongeurs en laissant les cocons au sol n’arrête pas les piqûres ; traiter le sol en laissant les rongeurs circuler peut ramener des puces. Nous fixons l’enchaînement après l’inspection, selon les lieux accessibles.' },
    { q: 'Un chat errant vit dans notre cour à Corbeil-Essonnes : qui contacter ?', a: 'La mairie, qui vous orientera vers le service ou l’association compétente. Évitez de le capturer vous-même. Pour les puces qu’il aurait laissées dans une cave, un abri ou un logement, c’est à une **société de désinsectisation** d’intervenir.' },
    { q: 'Combien faut-il prévoir pour traiter des puces dans la commune ?', a: 'Un appartement est traité à partir de **120 € TTC**. S’il faut ajouter une cave, une remise ou une dératisation, nous l’écrivons dans un devis gratuit, avant toute intervention. Les repères figurent sur notre page [tarifs puces](/tarifs/puces).' },
    { q: 'Notre maison du vieux Corbeil a des murs épais et des caves : est-elle plus exposée ?', a: 'Pas forcément. L’âge ne crée pas de puces. Il peut multiplier les fentes, les passages et les recoins à inspecter, donc allonger la visite. Une maison ancienne bien fermée et une cave rangée posent moins de difficultés qu’un appartement neuf où dort un chat infesté.' },
    { q: 'La proximité de l’Essonne ou de la Seine attire-t-elle les puces ?', a: 'Non, pas l’eau elle-même. Elle peut favoriser la présence de rongeurs sur certaines berges, et des recoins ombragés et humides conviennent aux jeunes puces. Concentrez-vous sur votre bâtiment : soupirail, grille, remise, pied de haie.' },
    { q: 'J’habite aux Tarterêts, plusieurs voisins sont piqués : comment s’organiser ?', a: 'Dressez une liste simple avec l’étage, la date et la présence ou non d’un animal, puis remettez-la au gardien ou au bailleur avec un courrier. Si un seul logement est touché, la source s’y trouve probablement. Si toute une colonne l’est, demandez une recherche dans les communs.' },
    { q: 'Le logement que je viens de louer était inoccupé : les puces ont-elles pu m’attendre ?', a: 'Oui. L’université du Kentucky décrit ce phénomène : dans un logement vide, la sortie des adultes peut être retardée jusqu’à l’arrivée d’occupants. Conservez l’état des lieux, photographiez vos piqûres et prévenez le bailleur sans tarder.' },
    { q: 'Peut-on garder un vieux fauteuil trouvé dans un grenier ?', a: 'Oui, si l’inspection est rassurante ou après traitement. Ne le tapez pas pour en faire sortir la poussière. Emballez-le, isolez-le dans une pièce au sol lisse et envoyez-nous des photos de l’assise, du dessous et des coutures. La vapeur sèche peut convenir à son tissu.' },
    { q: 'Est-ce que ce ne seraient pas plutôt des punaises de lit ?', a: 'Regardez où et quand. La puce saute depuis le sol et pique plutôt le bas des jambes, à toute heure. La punaise de lit ne saute pas et vit près du couchage. Si vous trouvez des traces noires sur le matelas, consultez notre page [punaises de lit à Corbeil-Essonnes](/punaises-de-lit/corbeil-essonnes).' },
    { q: 'Comment vérifier une cave avant d’y ranger des affaires ?', a: 'Éclairez les angles, cherchez crottes, poils, nids et tissus abandonnés, puis restez quelques minutes en chaussettes blanches montées sur le pantalon. Rien ne saute ? Rangez tout de même en caisses fermées, posées sur des étagères plutôt qu’au sol.' },
    { q: 'Venez-vous en urgence à Corbeil-Essonnes le soir ou le dimanche ?', a: 'Oui, nous intervenons tous les jours, soirées et week-ends compris. Dites-nous d’emblée si un bébé, une personne fragile ou une remise de clés est concerné : cela nous aide à choisir le créneau avec vous.' },
    { q: 'Que se passe-t-il si vous ne trouvez pas l’animal responsable ?', a: 'Le traitement du logement reste utile, puisque l’essentiel des puces vit dans l’habitat. Nous vous indiquons les points à surveiller, comme les bruits, les crottes ou les passages. Si de nouveaux indices apparaissent, ils orientent la suite, dans le cadre de la garantie.' },
    { q: 'Une bombe insecticide dans la cave peut-elle régler le problème ?', a: 'Non. L’université du Kentucky ne recommande pas les fumigènes contre les puces. Dans une cave encombrée, le produit se dépose sur ce qui est exposé, alors que larves et cocons sont dessous ou derrière. Mieux vaut vider, inspecter et traiter les bons endroits.' },
    { q: 'Les puces peuvent-elles rendre malade ?', a: 'Elles provoquent surtout des démangeaisons. Une puce avalée peut aussi transmettre un ténia, Dipylidium caninum, à un animal et, plus rarement, à un enfant. En cas de fièvre, de réaction étendue ou d’inquiétude, consultez un médecin et mentionnez la présence de rongeurs si vous en avez vu.' },
    { q: 'Combien de temps faut-il pour être tranquille ?', a: 'Comptez environ deux semaines pendant lesquelles des puces sortent encore, puis une baisse nette. Au-delà de quatre semaines, un nouveau traitement peut être nécessaire. Dans une affaire sans animal, le vrai délai est aussi celui de la fermeture des accès.' },
    { q: 'Et si je décide d’adopter un chat contre les souris ?', a: 'Attendez que le logement soit débarrassé de ses puces, sinon il leur offrirait un nouvel hôte. Demandez ensuite au vétérinaire une protection adaptée. Un chat peut dissuader quelques souris, mais il ne rebouche aucun trou.' },
    { q: 'Allez-vous dans les villes autour de Corbeil-Essonnes ?', a: 'Oui. [Évry-Courcouronnes](/puces/evry-courcouronnes), au nord-ouest, possède sa propre page. Nous nous déplaçons aussi à Villabé, Lisses, Ormoy, au Coudray-Montceaux, à Étiolles et à Saint-Germain-lès-Corbeil. L’ensemble du secteur est présenté dans [puces en Essonne](/puces/essonne).' },
  ],
  faqComplete: true,
  sources: [NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, INSEE_COR, GEO, WIKI_VILLE, UC_IPM_PUCES, KENTUCKY_602, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Corbeil-Essonnes (91100) quand on n’a pas d’animal : le mémo',
      points: [
        '**Pas d’animal ne veut pas dire pas d’hôte** : rongeur, chat errant, ancien occupant ou meuble récupéré.',
        '**Le lieu des piqûres** est l’indice numéro un : cave, jardin, entrée, chambre.',
        '**Deux actions liées** si des souris ou des rats sont en cause : traitement du sol et dératisation.',
        '**À partir de 120 € TTC** en appartement ; cave, maison et local sur devis gratuit.',
        '**Insecticide avec régulateur de croissance** au sol, vapeur sèche sur les textiles.',
        '**Attestation remise**, utile pour écrire au bailleur ou au syndic, et garantie d’un an.',
        '**7 jours sur 7**, soir et week-end, avec un véhicule banalisé si vous le demandez.',
      ],
    },
    barometre: 'Une enquête sérieuse sépare ce que l’on sait de ce que l’on suppose. Les nombres de logements viennent de l’Insee, les faits sur l’insecte d’universités, du NPIC et de Wikipédia ; aucun ne prouve que votre immeuble est touché. Seule l’inspection le peut. Pour préparer vos questions, parcourez [puces, tout savoir](/blog/puces-tout-savoir).',
    interventionNote: 'Vous avez l’insecte sous un ruban adhésif, mais pas son nom ? Passez par [identifier un nuisible](/identifier-nuisible), puis envoyez-nous la photo. La page [lutte contre les puces](/services/puces) décrit notre méthode pour les foyers avec ou sans animal.',
    methodes: {
      titre: 'Élimination des puces à Corbeil-Essonnes : cinq moyens, chacun contre une partie du problème',
      intro: 'Dans une infestation sans animal, le danger est de ne traiter que la pièce où l’on souffre. L’ordre ci-dessous remonte de la cause vers la conséquence.',
      items: [
        { t: 'Fermer la route', x: 'Grille de soupirail, passage de tuyau, bas de porte, trappe : l’ouverture qui a servi à l’hôte est repérée, puis obturée lorsque plus aucun animal ne se trouve à l’intérieur.' },
        { t: 'Traiter les rongeurs', x: 'Seulement si des traces le justifient. Pièges ou postes sécurisés sont choisis selon les lieux, puis contrôlés, dans le cadre d’une dératisation distincte du traitement anti-puces.' },
        { t: 'Vider le gîte', x: 'Vieux textiles, cartons et litières de fortune partent en sacs fermés. Portez des gants, ne balayez pas à sec des crottes de rongeurs et aérez la pièce.' },
        { t: 'Traiter les surfaces', x: 'L’insecticide professionnel et son régulateur de croissance s’appliquent sur le sol, les bas de murs et les textiles concernés, du lieu de couchage aux pièces de vie.' },
        { t: 'Finir à l’aspirateur et à la vapeur', x: 'La vapeur sèche pour les tissus, l’aspirateur pour les œufs et les derniers adultes, pendant deux semaines. Le sac quitte l’immeuble après chaque séance.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi demander à notre société de désinsectisation d’enquêter à Corbeil-Essonnes',
      items: [
        { t: 'Nous croyons les gens sans chat', x: 'Avoir des puces sans animal n’a rien d’absurde. Nous partons de votre récit, sans vous renvoyer à un ménage que vous avez déjà fait trois fois.' },
        { t: 'Deux savoir-faire réunis', x: 'Insectes et rongeurs relèvent du même appel. Vous n’avez qu’une histoire à raconter et qu’un planning à suivre.' },
        { t: 'Une visite qui descend', x: 'Cave, garage, remise, vide sanitaire accessible : nous allons voir où personne ne regarde, avant de traiter là où tout le monde se plaint.' },
        { t: 'Un tarif annoncé avant', x: 'Appartement dès 120 € TTC, devis gratuit pour le reste, établi à partir de vos réponses et de vos images.' },
        { t: 'Des produits en mains formées', x: 'Le Certibiocide est requis pour cet usage. Vous recevez les consignes de retour dans les pièces et de protection des enfants.' },
        { t: 'Un écrit pour vos démarches', x: 'L’attestation d’intervention donne une base claire à vos échanges avec un propriétaire, un syndic ou un assureur.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite à Corbeil-Essonnes : préserver les indices, protéger la famille',
      faire: [
        '**Photographier** crottes, poils, nids et passages avant de nettoyer quoi que ce soit.',
        '**Tenir un carnet** de trois jours : heure, pièce, personne piquée.',
        '**Aspirer les pièces de vie**, puis descendre le sac au conteneur sans attendre.',
        '**Laver à 60 °C** draps, plaids et vêtements portés à la cave.',
        '**Retrouver le contact** de l’ancien occupant, du gardien ou du syndic.',
      ],
      eviter: [
        '**Condamner un soupirail** alors qu’un animal se trouve peut-être à l’intérieur.',
        '**Remonter de la cave** couvertures, coussins et tapis.',
        '**Balayer à sec** des crottes de rongeurs.',
        '**Miser sur une bombe** du commerce : vous perdriez des indices et du temps.',
        '**Accuser le voisin** avant l’inspection, surtout par affiche dans le hall.',
      ],
      note: 'Laissez-nous un accès aux caves, au garage et aux trappes, clés comprises. Si vous attendez des invités avec un chien, reportez leur visite : il servirait d’hôte à des puces qui n’en avaient plus.',
    },
    tarifsIntro: 'À Corbeil-Essonnes, le prix d’un traitement des puces commence à 120 € TTC pour un appartement. L’existence d’une cave ou d’une remise à traiter, l’encombrement et la présence éventuelle de rongeurs expliquent les écarts. Tout est écrit dans un devis gratuit, remis avant l’intervention.',
    garantie: {
      titre: 'Garantie anti-puces à Corbeil-Essonnes : et si l’hôte revient ?',
      paras: [
        'Des puces peuvent encore apparaître durant les premières semaines, sans qu’il faille s’alarmer : elles étaient à l’abri le jour du traitement. L’aspirateur les ramasse au fur et à mesure. Ce que nous vous demandons de guetter est différent : un bruit nouveau, une crotte fraîche, un grillage déplacé.',
        'La **garantie d’un an** couvre un nouveau passage si besoin. Avant de retraiter, nous reprenons l’enquête là où elle s’était arrêtée : l’accès est-il resté fermé, la cave a-t-elle été vidée, un autre logement est-il touché ? Après quatre semaines d’activité continue, un second traitement peut se justifier, et il sera d’autant plus utile que la source aura été réglée.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs et commerçants de Corbeil-Essonnes : les puces qui viennent des communs',
      intro: 'Ici, l’animal n’appartient à personne et le sous-sol appartient à tout le monde. C’est la configuration qui traîne le plus si aucun gestionnaire ne prend la main. Une visite commune, porte par porte dans les caves, remplace avantageusement dix signalements dispersés.',
      items: [
        { t: 'Copropriétés', x: 'Demandez à chacun d’ouvrir sa cave à la même date. Nous inspectons, traitons les zones retenues et remettons une attestation au syndic.' },
        { t: 'Bailleurs', x: 'Logement vide, cave encombrée, locataire suivant déjà choisi : faites vérifier avant la remise des clés, tant que les pièces sont accessibles.' },
        { t: 'Commerces et réserves', x: 'Un local à textiles ou à cartons se contrôle au sol et derrière les palettes. L’intervention, sur devis, se cale sur vos heures de fermeture.' },
        { t: 'Hôtels', x: 'L’Insee en compte deux dans la commune, pour 127 chambres. En cas de piqûres, isolez la chambre, gardez l’insecte et vérifiez si un local voisin abrite des rongeurs.' },
      ],
    },
    prevention: {
      titre: 'Après les puces, garder l’hôte dehors : cinq réflexes pour une maison de Corbeil-Essonnes',
      items: [
        { t: 'Grillager sans étouffer', x: 'Une grille à mailles fines sur les soupiraux laisse passer l’air et arrête les animaux. Ne bouchez jamais une ventilation.' },
        { t: 'Alléger la cave', x: 'Des étagères, des caisses rigides, un sol visible. Un matelas ou une pile de couvertures est une invitation à dormir.' },
        { t: 'Ne rien laisser à manger', x: 'Croquettes dehors, graines en sac ouvert, poubelle qui déborde nourrissent aussi bien les rongeurs que les chats sans maître.' },
        { t: 'Ouvrir le jardin à la lumière', x: 'Remise rangée, dessous de terrasse dégagé, haie éclaircie à sa base : le soleil dessèche les jeunes puces.' },
        { t: 'Contrôler ce qui entre', x: 'Meuble de grenier, tapis donné, carton de vêtements : une inspection à la lampe avant de franchir la porte, et un lavage à 60 °C quand la matière le permet.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Corbeil-Essonnes (91100) : des piqûres, pas d’animal, et personne pour vous croire',
      paras: [
        'Les nuits sont mauvaises, les enfants se grattent, et l’entourage répète que c’est impossible sans chat. Appelez-nous. Une **urgence** se juge aux conséquences, pas à la présence d’une gamelle : un nourrisson piqué, un emménagement bloqué, une réserve inutilisable justifient que l’on cherche vite un créneau, y compris le soir ou le dimanche.',
        'Au **07 68 07 72 19**, commencez par l’endroit où l’on vous pique et par ce que vous avez entendu dans les murs. L’**exterminateur** arrive de Saint-Maurice avec de quoi inspecter, traiter les sols et passer la vapeur sur les tissus. S’il découvre des rongeurs, il vous explique la suite avant de repartir.',
      ],
    },
    mairieNote: 'À Corbeil-Essonnes, un chat errant installé sur la voie publique ou un terrain à l’abandon qui abrite des rongeurs se signale à la mairie. Pour la cave d’un immeuble, adressez-vous au syndic ou au bailleur ; pour votre logement, au propriétaire si vous êtes locataire.',
  },
}

export default fiche
