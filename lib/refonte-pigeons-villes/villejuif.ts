// Dépigeonnage à Villejuif (26/12/2026). Angle : le nettoyage d’abord, l’eau avant le filet, dans une ville d’hôpitaux et de grands ensembles.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villejuif.txt et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('94076', 'Villejuif')
const INSEE = { label: 'Insee, dossier complet, Villejuif (94076), RP 2023 : types de logement et statut d’occupation', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94076' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Avez-vous déjà vu quelqu’un balayer des fientes sèches sur un balcon ? Le nuage qui se lève est justement ce qu’il ne faut pas respirer. À Villejuif, notre dépigeonnage débute avec un pulvérisateur, pas avec une perceuse : on mouille, on retire, on désinfecte, et seulement alors on ferme la place aux pigeons.',
  societe: {
    titre: 'Société de dépigeonnage à Villejuif (94800) : l’eau d’abord, le filet ensuite',
    paras: [
      'Un traitement réduit à un filet tendu devant un balcon sale enferme la saleté avec vous. Voilà pourquoi notre **société de dépigeonnage** consacre la première partie de l’intervention au sol, aux murs et au garde-corps. Le dépôt est humidifié, ramassé, mis en sac, puis la surface est désinfectée. Cette moitié du dépigeonnage ne se voit pas sur une photo de filet, et c’est pourtant elle qui vous rend l’usage du balcon.',
      'La ville s’y prête particulièrement. Villejuif réunit des **hôpitaux**, de grands ensembles, des immeubles posés le long de la RD7 et des pavillons sur les coteaux. Dans chacun de ces lieux vivent ou passent des personnes que la poussière d’un vieux dépôt concerne plus que d’autres : un convalescent, un parent âgé, quelqu’un dont les défenses immunitaires sont diminuées. Le risque se maîtrise bien, à condition de ne pas travailler à sec.',
      'Notre base se trouve à **Saint-Maurice**, dans le même département. Nous nous déplaçons toute la semaine, samedi, dimanche et soirée compris, sans supplément. Le balcon n’est pas la seule adresse possible : l’équipe intervient aussi sur les cours, les façades et les toitures, sur devis. Et si des graines traînent au pied du bâtiment, jetez un œil à notre page [dératisation à Villejuif](/deratisation/villejuif), car elles nourrissent un autre public.',
    ],
  },
  chiffres: [
    { valeur: '81,4 %', texte: 'des logements de Villejuif étaient des appartements en 2023. Le balcon d’un voisin se trouve donc juste au-dessus ou juste au-dessous du dépôt.', source: INSEE },
    { valeur: '7 633', texte: 'ménages y louaient un logement HLM vide la même année : pour eux, une demande de protection commence par un message au bailleur.', source: INSEE },
    { valeur: '12 kg', texte: 'au plus de fientes par oiseau et par an, selon la Ville de Paris. Deux locataires ailés sur un balcon fermé, et le seau ne suffit plus.', source: PARIS_PIGEONS },
    { valeur: '16 à 19 jours', texte: 'de couvaison chez le pigeon biset. Si un parent reste posé sans bouger, il est probablement sur ses œufs : le nettoyage attendra.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'Pigeons à Villejuif : cinq endroits, cinq façons de nettoyer',
    intro: 'La brique poreuse, le béton brut, la tuile ou le carrelage d’un balcon ne se lavent pas de la même manière. Tour de la ville, en commençant par ce que l’on a sous les pieds.',
    zones: [
      {
        nom: 'La RD7, Louis-Aragon et les grands immeubles',
        texte: 'Le long de l’ancienne nationale, transformée en boulevard urbain, de hauts immeubles côtoient des bâtiments bas et des commerces. Une tour empile des balcons semblables : ce qui tombe du neuvième salit le huitième, puis le septième. Avant de laver le vôtre, regardez donc **au-dessus**. Si la source se trouve là-haut, un nettoyage isolé tiendra quelques jours, et la bonne démarche associe les deux logements.',
        photo: photoVille('villejuif', 'rd7-louis-aragon.jpg', 'La RD 7 vue depuis la station Louis-Aragon à Villejuif, entre immeubles et voies de tramway', 'La **RD7 vue de Louis-Aragon** : sur ces façades hautes, le dépôt d’un étage devient le problème du suivant.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_RD7_Aragon.jpg'),
      },
      {
        nom: 'Monsivry et les hôpitaux',
        texte: 'Le quartier abrite les hôpitaux Paul-Guiraud et **Paul-Brousse**. Murs de meulière, bandeaux de brique, avancées de toit et cheminées : un tel décor peut offrir une série de petits rebords à l’abri de la pluie. La pierre y est rugueuse et retient la matière. On l’imbibe longuement au lieu de frotter, et l’on travaille par petites surfaces pour que rien ne sèche avant d’être ramassé.',
        photo: photoVille('villejuif', 'hopital-paul-brousse.jpg', 'L’entrée principale de l’hôpital Paul-Brousse à Villejuif', 'L’entrée de l’**hôpital Paul-Brousse** : une pierre rugueuse se nettoie en patience, jamais à la brosse sèche.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Hopital_Paul-Brousse_Villejuif.jpg'),
      },
      {
        nom: 'Le parc Pablo-Neruda et les maisons du centre',
        texte: 'Derrière l’hôtel de ville, le parc donne sur une rangée de pavillons aux toits pentus. Des arbres d’un côté, des cheminées et des gouttières de l’autre : le **ramier** et le biset peuvent chacun y trouver leur compte. Sur une maison, le point sensible est la descente d’eau. Des brindilles et des plumes suffisent à la ralentir, et la salissure ruisselle alors sur l’enduit.',
        photo: photoVille('villejuif', 'parc-pablo-neruda-jardin.jpg', 'Un jardin clos de ganivelles face aux pavillons, dans le parc Pablo-Neruda', 'Les pavillons au bord du **parc Pablo-Neruda** : entre les branches et les toits, deux espèces de pigeons ont de quoi se poser.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_2023_-_parc_Pablo-Neruda_09.jpg'),
      },
      {
        nom: 'Le stade nautique et les équipements publics',
        texte: 'Façade vitrée, bas-relief en béton, poteaux métalliques, large dalle à l’abri du vent : cette architecture crée des **dessous**, c’est-à-dire des poutres et des retours où l’oiseau se tient au sec. Au sol, un dépôt mouillé glisse. Pour un dépigeonnage de ce genre, nous séparons deux postes dans le devis, le lavage de la zone de passage et la fermeture des appuis situés au-dessus.',
        photo: photoVille('villejuif', 'stade-nautique-gagarine.jpg', 'La façade vitrée, le bas-relief en béton et les arceaux à vélos du stade nautique Youri-Gagarine à Villejuif', 'Le parvis du **stade nautique** : sous une avancée de béton, le sol raconte ce qui se perche plus haut.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_2022_-_avenue_Karl_Marx_27.jpg'),
      },
      {
        nom: 'Les coteaux, les ruelles et les sentiers',
        texte: 'À l’est et à l’ouest, la ville quitte le plateau et descend. Les maisons y ont un jardin, un auvent, parfois un atelier au fond de la parcelle. Dans une **ruelle étroite** bordée de murs, un dépôt se voit moins vite que sur un trottoir passant. Prenez l’habitude de lever les yeux une fois par saison sur la rive du toit et sur le dessous de l’auvent : c’est là que le nettoyage reste facile s’il arrive tôt.',
        photo: photoVille('villejuif', 'sentier-du-trou-fary.jpg', 'Le sentier du Trou-Fary entre un mur blanc et des jardins à Villejuif', 'Le **sentier du Trou-Fary** : murs bas, jardins et petits toits, à inspecter avant que le dépôt ne durcisse.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_-_Sentier_du_Trou-Fary_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fientes, plumes, œufs : ce que l’on trouve sur un balcon de Villejuif',
    intro: 'Avant de sortir l’eau et les gants, vérifiez qui est passé et s’il compte revenir. La réponse décide de la date du ménage.',
    items: [
      {
        nom: 'Le biset, auteur probable du dépôt',
        texte: 'Plumage gris, cou aux reflets changeants, allure tranquille à deux mètres de vous. Il descend d’un oiseau qui **niche en falaise** à l’état sauvage, ce qui explique son goût pour le béton, les rebords et les recoins secs. Il peut réutiliser le même nid. Tant que la place reste ouverte, laver revient à lui faire le lit.',
        photo: { ...PH_BISET, legende: 'Deux **pigeons bisets** : s’ils reviennent chaque soir, nettoyez, puis fermez dans la foulée.' },
      },
      {
        nom: 'Le ramier, reconnaissable à son cou',
        texte: 'Il est plus massif, la poitrine tirant sur le rose, avec une marque blanche des deux côtés du cou à l’âge adulte. Les arbres restent son domicile, mais il adopte de plus en plus les jardinières. S’il s’est installé dans un bac face au parc, la terre salie se remplace **après son départ**, pas avant.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier** avec sa nichée : tant que la famille est là, le bac de fleurs lui appartient.' },
      },
      {
        nom: 'Le nid, qui interrompt le ménage',
        texte: 'Vous alliez passer l’éponge et vous découvrez deux œufs blancs sur quelques tiges. Posez tout. L’article L. 424-10 du code de l’environnement interdit d’enlever ou d’abîmer volontairement un nid et sa ponte. Vous pouvez en revanche **nettoyer à distance**, sans approcher du bac, et fermer la porte-fenêtre voisine.',
        photo: { ...PH_NID, legende: 'Des **œufs dans une jardinière** : le grand nettoyage est reporté, la photo part tout de suite.' },
      },
      {
        nom: 'Le dépôt, selon son âge',
        texte: 'Frais, il s’essuie avec un papier mouillé et des gants. Durci mais mince, il se détrempe et se décolle à la spatule. Épais, clair, friable, mêlé de plumes, il devient un vrai chantier : c’est sa **poussière** qui peut transporter l’ornithose, infection des poumons. À ce stade, on ferme la fenêtre et on fait appel à quelqu’un d’équipé.',
        photo: { ...PH_FIENTES, legende: 'Un **dépôt ancien** : friable, il ne se gratte pas, il se mouille en profondeur.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi le nettoyage décide de tout quand on chasse les pigeons à Villejuif',
    paras: [
      'Commençons par une affaire de colle. Un pic se fixe sur un appui avec un adhésif ou une vis ; un câble de filet s’accroche à des pitons. Posez cela sur une pellicule grasse et humide, et la fixation lâche au premier coup de vent. Le nettoyage n’est donc pas une politesse ajoutée au devis : c’est la **fondation de la pose**, au même titre qu’un mur sain avant la peinture.',
      'Vient la question du souffle. Villejuif occupe l’extrémité d’un plateau, et le parc des Hautes-Bruyères en est le point culminant, le plus élevé du Val-de-Marne. Sur un balcon exposé, un dépôt sec ne reste pas sagement à sa place dès que l’air bouge. Raison de plus pour ne jamais le remuer sans l’avoir **détrempé**, et pour ramasser au fur et à mesure plutôt que de tout décoller d’un coup.',
      'Il y a aussi ce que l’on ne voit pas. L’eau d’un balcon rejoint une évacuation ; celle d’un toit, une descente. Selon la Ville de Paris, fientes, plumes, nids et cadavres d’oiseaux bouchent gouttières et conduits. Pousser la saleté vers le siphon déplace le souci chez le voisin du dessous. Nous **retenons la matière en surface** et nous l’emportons en sacs fermés.',
      'Enfin, un balcon rendu propre redevient un balcon utilisé. C’est peut-être le plus utile. Une personne qui déjeune dehors, qui étend son linge et arrose ses plantes occupe le terrain ; un sol souillé, lui, tient les habitants à l’intérieur et laisse la place libre. Le lavage casse ce cercle, la **barrière** empêche qu’il ne recommence.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage à Villejuif (94800) : une demi-heure d’eau vaut mieux que deux heures de grattage',
    etapes: [
      { t: 'Évaluer le dépôt à distance', x: 'Une photo du sol, une autre du dessus, et l’étage. Nous estimons l’épaisseur, la présence d’un nid et le support. Balcon ou simple rebord : **à partir de 150 € TTC**, pose comprise. Cour, façade, combles ou toit : le chiffrage se fait sur devis, sans frais ([grille des prix pigeons](/tarifs/pigeons)).' },
      { t: 'Détremper et retirer', x: 'Fenêtres fermées, technicien en combinaison, gants et masque FFP2. L’eau est appliquée à **basse pression**, on laisse agir, on ramasse. L’opération se répète couche après couche. Les déchets quittent le balcon dans des sacs clos, sans passer par votre salon à découvert.' },
      { t: 'Désinfecter, puis laisser sécher', x: 'Une fois le support visible, il est désinfecté et essuyé. Ce temps de séchage permet de regarder l’état réel de l’appui : fissure, joint creusé, peinture qui s’écaille. Le choix entre collage et vissage se fait **à ce moment**, sur du concret.' },
      { t: 'Condamner la place', x: 'Pics en inox, filet ajusté sur câble, fil tendu ou grillage devant une ouverture de combles : la barrière correspond à la forme du lieu. Nous vérifions les angles depuis l’intérieur et depuis le bas. La pose est **garantie un an**, retouche comprise si un oiseau trouve un passage.' },
    ],
  },
  cas: {
    titre: 'Ni exterminateur ni piège : cinq nettoyages types à Villejuif',
    cas: [
      { t: 'La loggia fermée depuis un hiver', x: 'Imaginons un appartement du boulevard dont la loggia sert de débarras. Derrière les cartons, un dépôt épais et un nid désert. On vérifie d’abord qu’il l’est vraiment, à deux moments différents. Les cartons imprégnés sont mis en sacs, le sol est détrempé en trois passes, puis un filet ferme l’ouverture.' },
      { t: 'Le proche qui sort d’hospitalisation', x: 'Situation type : une chambre donne sur un balcon souillé et son occupant suit un traitement qui affaiblit ses défenses. Cette personne ne nettoie rien et ne reste pas dans la pièce. Fenêtre close, intervention avant son retour si possible, désinfection des surfaces. Pour toute question médicale, c’est son médecin qui répond.' },
      { t: 'La cour d’une résidence', x: 'Supposons des appuis de fenêtre occupés sur trois côtés et un local à vélos juste dessous. Laver uniquement le local ne sert à rien. Nous partirions du haut vers le bas : appuis nettoyés et protégés, façade reprise, sol en dernier. Un seul devis, adressé au bailleur ou au syndic.' },
      { t: 'L’auvent du pavillon', x: 'Exemple fictif sur les coteaux : le couple dort sous la rive du toit et salit la marche d’entrée. Un lavage de la marche tous les samedis ne règle rien. On installe des pics ou un grillage sous l’avancée, selon sa profondeur, après avoir débarrassé la poutre de ses restes de nid.' },
      { t: 'Le cabinet en rez-de-chaussée', x: 'Hypothèse : un professionnel de santé reçoit sous une corniche salie. Le passage est décalé hors des consultations, le sol est nettoyé à l’humide sans projection vers la porte, et la corniche est chiffrée à part. Les patients retrouvent une entrée nette, sans avoir croisé le chantier.' },
    ],
  },
  quiPaie: {
    titre: 'Nettoyage, filet, façade : qui règle quoi à Villejuif ?',
    paras: [
      '**L’entretien courant revient à l’occupant.** Service-public.fr range le nettoyage régulier des terrasses et des auvents, comme le dégorgement des gouttières, parmi les réparations locatives. Un locataire doit donc essuyer les petites salissures. Un amas laissé par l’ancien occupant est une autre histoire : signalez-le dès l’état des lieux, photo à l’appui.',
      '**La protection durable se discute avec le propriétaire.** Près de deux ménages de la ville sur trois sont locataires. En logement social, écrivez au bailleur avant de percer quoi que ce soit, et demandez à vos voisins s’ils ont le même souci : plusieurs signalements sur une même colonne pèsent plus qu’un seul. Le devis que nous établissons peut accompagner ce courrier.',
      '**Le toit, la cour et la façade** appartiennent au bailleur ou à la copropriété, qui commande et répartit la dépense. Quant aux distributions de pain au pied de l’immeuble, l’article 120 du règlement sanitaire départemental les interdit lorsqu’elles attirent les pigeons. Pour démêler un cas particulier, lisez [qui paie quand un nuisible s’invite en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Proposez-vous à Villejuif un nettoyage de fientes sans poser de filet ?', a: 'Oui, c’est possible, par exemple avant de rendre un logement. Nous vous dirons toutefois si l’endroit risque d’être réoccupé, car un balcon propre et ouvert reste accueillant. Le devis peut présenter les deux lignes, et vous choisissez.' },
    { q: 'Combien faut-il prévoir pour un balcon envahi à Villejuif ?', a: 'Un balcon ou un rebord démarre à **150 € TTC**, pose comprise. Un dépôt ancien, une loggia encombrée ou un accès compliqué changent le travail à fournir : dans ce cas, vos photos servent de base à un devis gratuit. [Voir les tarifs](/tarifs/pigeons).' },
    { q: 'Je sors de l’hôpital et mon balcon est couvert de fientes : que faire ?', a: 'Laissez la fenêtre fermée et ne nettoyez pas vous-même, surtout si vos défenses immunitaires sont diminuées. Confiez la tâche à une personne équipée. Demandez conseil à votre médecin pour votre santé ; pour le balcon, envoyez-nous une photo.' },
    { q: 'Le neuvième salit mon balcon du huitième, près de Louis-Aragon : à qui m’adresser ?', a: 'Commencez par une conversation avec l’occupant, qui ne s’en rend peut-être pas compte. Prévenez ensuite le gardien, le bailleur ou le syndic. Traiter les deux niveaux ensemble évite de recommencer le ménage la semaine suivante.' },
    { q: 'Comment nettoyer un mur en meulière taché par des pigeons ?', a: 'La meulière est creusée de petites cavités qui retiennent les fientes. Mouillez abondamment, patientez, décollez en douceur, recommencez. Un jet puissant projette des particules et peut fatiguer les joints. Faites un essai sur une zone peu visible.' },
    { q: 'Le vent du plateau suffit-il à éloigner les pigeons ?', a: 'Non. Il les pousse au contraire vers les coins protégés : fond de loggia, dessous d’auvent, angle de cour. Il agit surtout sur la poussière, qu’il disperse. Il faut aussi en tenir compte pour tendre correctement un filet.' },
    { q: 'Mon bailleur doit-il payer la protection anti-pigeons ?', a: 'Il n’existe pas de réponse unique : cela dépend de l’endroit touché et du bail. Une façade ou une cour relève de lui. Pour un balcon privatif, présentez une demande écrite avec photos et devis. Il peut accepter la pose, la financer ou en partager le coût.' },
    { q: 'Des pigeons entrent sous le toit de mon pavillon du Bas-Villejuif : comment réagir ?', a: 'Repérez l’ouverture depuis le jardin sans monter. Nous vérifions qu’aucun oiseau ni aucune couvée ne se trouve à l’intérieur, puis nous plaçons un grillage. Le nettoyage du plancher des combles est une opération séparée, chiffrée sur devis.' },
    { q: 'Quel produit utiliser contre les fientes de pigeon ?', a: 'Pour une trace récente, de l’eau, un peu de savon et un papier jetable. Pour une croûte épaisse, le choix du produit compte moins que la protection respiratoire et le mouillage complet. Notre méthode est décrite dans [fientes de pigeon : dangers et nettoyage](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Un aspirateur peut-il convenir pour ramasser les fientes sèches ?', a: 'Évitez : un appareil ménager remet une partie des poussières dans l’air. L’INRS conseille au contraire d’humidifier avant de retirer. Si vous avez déjà commencé, arrêtez-vous, aérez depuis l’autre côté du logement et quittez la pièce quelque temps.' },
    { q: 'Peut-on attraper l’ornithose en touchant une rambarde salie ?', a: 'La maladie passe surtout par l’inhalation de poussières contaminées. Une trace fraîche présente peu de risque ; lavez-vous simplement les mains. En cas de fièvre ou de toux après un gros nettoyage, consultez et mentionnez le contact avec des fientes.' },
    { q: 'Que deviennent les œufs lors de votre passage ?', a: 'Nous n’y touchons pas, la loi l’interdit. La pose est fixée après l’envol, les jeunes commençant à voler vers 35 à 37 jours. En attendant, le reste du balcon peut être nettoyé si cela ne dérange pas la couvée. Détails dans [un pigeon a niché chez moi](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Mes plantes du balcon ont été salies : faut-il les jeter ?', a: 'Rincez les feuilles à l’eau claire, avec des gants. Retirez la couche de terre souillée en la gardant humide, puis remettez du terreau. Pour des herbes ou des légumes destinés à la cuisine, mieux vaut ne pas garder ce qui a été touché.' },
    { q: 'Le filet empêche-t-il de laver la façade ou les vitres ?', a: 'Vous gardez l’accès à tout ce qui se trouve à l’intérieur du balcon. Pour un store ou des vitres fixes placées de l’autre côté, dites-le lors du devis : une ouverture peut être étudiée avant la pose, plus simplement qu’après.' },
    { q: 'Votre dépigeonnage passe-t-il par le poison ou les cages ?', a: 'Jamais. Nous nettoyons et nous fermons. L’animal repart de lui-même chercher un autre perchoir. Ce choix évite aussi de retrouver un cadavre dans une gouttière ou sur la terrasse d’un voisin.' },
    { q: 'Après la pose, combien de temps dois-je surveiller mon balcon ?', a: 'Regardez-le attentivement pendant deux ou trois semaines, puis à chaque changement de saison. Une plume isolée ne signifie rien. Des brindilles, oui. Envoyez une photo : la pose est garantie un an et nous revenons la régler.' },
    { q: 'Des insectes sont apparus après le départ des oiseaux : y a-t-il un lien ?', a: 'Un vieux nid peut en héberger, notamment des larves qui se nourrissent de plumes. Ne le secouez pas. Une fois retiré et le sol traité, comparez vos photos avec notre page [anthrènes à Villejuif](/anthrenes/villejuif).' },
    { q: 'Assurez-vous le dépigeonnage dans les communes autour de Villejuif ?', a: 'Oui : Arcueil, Cachan, [Ivry-sur-Seine](/depigeonnage/ivry-sur-seine), L’Haÿ-les-Roses, Le Kremlin-Bicêtre et [Vitry-sur-Seine](/depigeonnage/vitry-sur-seine) touchent la ville et nous nous y rendons aussi. Le fonctionnement général est expliqué sur [notre service pigeons](/services/pigeons).' },
    { q: 'Est-il interdit de donner du pain aux pigeons à Villejuif ?', a: 'Le règlement sanitaire départemental, à son article 120, interdit de déposer de la nourriture qui attire les pigeons. Cela vaut pour une place comme pour une cour. Un rappel courtois, puis un mot du gardien ou du syndic, règle bien des situations.' },
    { q: 'Que faut-il vous envoyer pour un devis à Villejuif ?', a: 'Trois éléments : une vue proche du dépôt, une vue large du balcon ou du toit, et votre étage. Adressez-les par WhatsApp au **07 68 07 72 19** ou racontez-nous la situation de vive voix. La réponse ne coûte rien et ne vous oblige à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Villejuif', 'relief, plateau, hôpitaux, parcs, RD 7'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Pigeons à Villejuif (94800) : sept règles avant de prendre le seau',
      points: [
        '**Mouiller avant de toucher** : c’est la règle qui commande les autres.',
        '**Un oiseau couve ?** Le ménage près du nid est suspendu.',
        '**Regarder au-dessus** : la source du dépôt peut être un étage plus haut.',
        '**Santé fragile** : on confie le nettoyage et on garde la fenêtre fermée.',
        '**Sacs clos**, rien dans le siphon ni par-dessus le balcon.',
        '**Laver sans fermer** la place, c’est laver deux fois.',
        '**150 € TTC** au départ pour un balcon ou un rebord, pose comprise ; toit, façade et cour sur devis ([tous les prix](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Les données de logement viennent de l’Insee, le poids des fientes de la Ville de Paris, les conseils de protection de l’INRS et du ministère de l’Agriculture. Vous trouverez chaque lien sous l’article. Pour suivre un nettoyage étape par étape, voici [un balcon repris de zéro, filet compris](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'De la boue séchée en forme de coupe sous un toit ? C’est l’ouvrage d’une hirondelle, espèce protégée, et l’on n’y touche pas. Martinets et moineaux ont droit au même respect. Dans le doute, passez par [notre aide à l’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Du lavage à la barrière : les outils anti-pigeons utilisés à Villejuif',
      intro: 'Un bon traitement associe toujours deux gestes : retirer ce qui est là, empêcher que cela revienne. Le premier est le même partout, le second dépend du support.',
      items: [
        { t: 'Le nettoyage humide', x: 'Pulvérisation douce, attente, ramassage, second passage. C’est l’étape la plus longue sur un dépôt ancien, et celle qui ménage vos poumons. Elle convient au carrelage, au béton, à la pierre, avec un essai préalable sur les matériaux fragiles.' },
        { t: 'La désinfection', x: 'Elle intervient sur une surface déjà propre, sinon elle ne touche que la croûte. Garde-corps, seuil de porte-fenêtre, sol et bas de mur sont repris avant de réinstaller les meubles.' },
        { t: 'Le filet sur câble', x: 'Pour une loggia ou une petite cour. Tendu bord à bord, il n’autorise ni l’entrée ni la pose. Sur un site venté, la régularité de la tension compte autant que la solidité des attaches.' },
        { t: 'Les pics en inox', x: 'Pour un appui, un bandeau, une avancée étroite. Ils couvrent la profondeur entière du support, faute de quoi l’oiseau se contente de la bande restante. L’inox est choisi pour tenir dehors, sous la pluie.' },
        { t: 'Le fil et le grillage', x: 'Le premier rend une rambarde inconfortable sans attirer l’œil. Le second bouche une ouverture de combles sans arrêter l’air. Dans les deux cas, le support est nettoyé au préalable.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage à Villejuif : six raisons de nous laisser le masque et les gants',
      items: [
        { t: 'Une méthode qui respecte vos bronches', x: 'Aucun balayage, aucun grattage à sec. L’air de votre logement reste à l’écart du chantier.' },
        { t: 'Deux métiers réunis', x: 'Le nettoyage et la pose sont faits par la même équipe. Personne ne renvoie la balle si une fixation tient mal.' },
        { t: 'Du balcon à la toiture', x: 'Nous traitons aussi les façades, les cours et les toits. L’accès est étudié au devis, avec une nacelle si besoin.' },
        { t: 'Des mots simples pour un bailleur', x: 'Le devis nomme l’endroit, le travail et le matériel. Un gardien ou un responsable de secteur le comprend sans nous rappeler.' },
        { t: 'Aucune majoration cachée', x: 'Un dimanche coûte le même prix qu’un mardi, et le montant est connu avant de commencer.' },
        { t: 'Des oiseaux indemnes', x: 'Ni appât, ni colle, ni capture. Nous reportons la pose lorsqu’une couvée est en cours.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Villejuif : ne pas aggraver le dépôt',
      faire: [
        'Garder la **porte-fenêtre close** du côté sali.',
        'Tenir **enfants et animaux** à l’écart du balcon.',
        'Noter **l’heure** à laquelle les oiseaux arrivent et repartent.',
        'Interroger **l’étage du dessus** sur ce qu’il observe.',
        'Mettre à part le **linge ou les coussins** déjà touchés.',
      ],
      eviter: [
        'Donner un coup de **balai rapide** « en attendant ».',
        'Arroser au **jet puissant** depuis l’intérieur.',
        'Rincer la saleté **vers le balcon inférieur**.',
        'Verser de la **javel** sur un dépôt épais en croyant le neutraliser.',
        'Tirer sur une **brindille** sans avoir vérifié le contenu du nid.',
      ],
      note: 'Si les bruits viennent du plafond et non du balcon, l’intrus n’est peut-être pas un oiseau : comparez avec [les animaux que l’on entend au-dessus d’un faux plafond](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'À Villejuif, l’épaisseur du dépôt pèse autant que la longueur à protéger. Un rebord sali depuis peu reste au prix de départ ; une loggia condamnée depuis longtemps demande un chiffrage, tout comme un toit ou une façade.',
    garantie: {
      titre: 'Balcon propre, pose garantie un an : ce que cela couvre à Villejuif',
      paras: [
        'La garantie porte sur la **barrière**. Un angle qui se détend, une rangée de pics contournée, un jour resté le long d’un poteau : vous nous prévenez et nous venons corriger. Elle court sur douze mois à partir de la pose, ce qui laisse passer toutes les saisons, y compris les périodes de vent.',
        'Le ménage courant, lui, redevient le vôtre. Une fiente tombée d’un oiseau de passage s’essuie avec un papier mouillé. Si vous en trouvez plusieurs au même endroit, n’y voyez pas une fatalité : elles indiquent un perchoir voisin. Photographiez l’ensemble, nous chercherons **d’où elles viennent**.',
      ],
    },
    pros: {
      titre: 'Santé, logement social, commerces, sport : le dépigeonnage professionnel à Villejuif',
      intro: 'Chaque lieu a sa contrainte de propreté. Nous adaptons l’heure et l’ordre des tâches à celle qui compte pour vous.',
      items: [
        { t: 'Établissements et cabinets de santé', x: 'Entrées, auvents, patios : nettoyage humide hors des heures de passage, en accord avec les services techniques, puis fermeture des perchoirs situés au-dessus des accès.' },
        { t: 'Bailleurs et gardiens', x: 'Loggias, appuis de cage d’escalier, cours et toitures. Nous distinguons sur le devis les logements des parties communes, pour que chaque dépense aille au bon budget.' },
        { t: 'Commerces de la RD7', x: 'Store, enseigne, seuil. Un sol taché devant une vitrine se reprend avant l’ouverture ou en soirée, sans supplément. D’autres activités sont présentées dans [notre rubrique professionnels](/professionnels).' },
        { t: 'Équipements sportifs et scolaires', x: 'Préaux, gradins couverts, parvis : on privilégie les périodes sans public, et l’on ferme les poutres avant de laver le sol.' },
      ],
    },
    prevention: {
      titre: 'Garder un balcon net à Villejuif : cinq gestes d’entretien',
      items: [
        { t: 'Essuyer dès la première trace', x: 'Une minute avec un papier humide évite une heure plus tard. Une surface suivie de près permet de repérer tout de suite un retour.' },
        { t: 'Dégager les coins', x: 'Un carton derrière une chaise crée un abri. Laissez les angles visibles depuis la porte-fenêtre, sans meuble collé au mur.' },
        { t: 'Contrôler l’évacuation', x: 'Versez un arrosoir d’eau au début de l’automne. Si elle stagne, des plumes ou des tiges gênent peut-être l’écoulement.' },
        { t: 'Fermer la mangeoire', x: 'Des graines pour petits oiseaux profitent aussi aux gros, puis aux rongeurs qui passent dessous. Pourquoi ? La réponse est dans [nourrir les pigeons attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
        { t: 'Prévenir avant de partir', x: 'Pendant une longue hospitalisation ou des vacances, demandez à un voisin d’ouvrir la porte du balcon chaque semaine. Un simple passage suffit à repérer un début de nid.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Villejuif (94800) : trois critères pour en juger',
      paras: [
        'Posez-vous trois questions. Quelqu’un risque-t-il de **glisser** ? Une personne fragile respire-t-elle près d’un dépôt sec ? De l’eau s’écoule-t-elle là où elle ne devrait pas ? Un seul oui, et vous pouvez parler d’**urgence** au téléphone. Trois non, et l’on prend un rendez-vous ordinaire, ce qui n’empêche pas d’agir vite.',
        'Le **07 68 07 72 19** répond tous les jours, soirs et week-ends compris, au même tarif. Précisez « urgence » dès le début du message. Condamnez l’accès au balcon en attendant et ne tentez rien depuis une chaise ou un escabeau. Pour un pigeon blessé, contactez un centre de sauvegarde de la faune, habilité à le soigner.',
      ],
    },
    mairieNote: 'La **mairie de Villejuif** a la charge des rues et des squares, pas des balcons ni des façades privées. Tournez-vous vers votre **bailleur** ou votre **syndic** pour l’immeuble. Si quelqu’un dépose régulièrement de la nourriture sur la voie publique, signalez le lieu aux services municipaux.',
  },
}

export default fiche
