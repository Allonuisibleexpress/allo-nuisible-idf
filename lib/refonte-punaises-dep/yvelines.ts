// Punaises de lit dans les Yvelines (23/12/2026) : page département, texte écrit à la main
import type { RefontePun } from '@/lib/refonte-punaises'
import { ANSES_AVIS, STOP_PUNAISES, EPA, KENTUCKY, LOI_89, inseeDep, photo } from './commun'

const INSEE = inseeDep('78', 'Yvelines')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un hôtel près du château, une grande maison à Houilles, une tour du Val Fourré, une chambre d’étudiant à Guyancourt : dans les Yvelines, les punaises de lit changent de décor tous les dix kilomètres. Nous les traitons au froid, à la vapeur sèche ou avec un insecticide professionnel, en deux passages, avec un prix écrit et un an de garantie.',
  societe: {
    titre: 'Société de désinsectisation dans les Yvelines (78) : de Versailles à Mantes, un traitement pensé pour chaque logement',
    paras: [
      'Le département compte **620 141 résidences principales** (Insee, 2023) et il ne ressemble à aucun de ses voisins. Quatre logements sur dix y sont des maisons, un tiers des ménages dispose de cinq pièces ou davantage, et, malgré cela, **246 543 foyers** louent leur toit. Une punaise de lit peut donc se trouver au deuxième étage d’un pavillon comme au dixième d’une tour : le travail n’a rien à voir.',
      'Notre **société de désinsectisation** part de Saint-Maurice, dans le Val-de-Marne, et traverse l’Île-de-France pour vous **7 jours sur 7**. Le tarif du samedi soir est celui du mardi matin. Avant la route, vous recevez un montant écrit, établi d’après vos photos et le nombre de couchages ; personne ne découvre le prix sur le pas de la porte.',
      'Un **traitement des punaises de lit** réussi tient à trois choses : savoir où elles dorment, choisir l’outil qui atteint cette cachette, puis revenir. C’est pourquoi nos techniciens **Certibiocide** transportent le froid (neige carbonique à environ −78 °C), la vapeur sèche et les insecticides réservés aux professionnels, et décident sur place, avec vous.',
      'Le premier prix est de **290 € TTC** pour un studio ou un T1, second passage compris. Au-delà, le devis est gratuit. Si l’insecte trouvé n’est pas celui que vous pensiez, nous avons aussi une page pour les [puces dans les Yvelines](/puces/yvelines), une autre pour les [cafards](/cafards/yvelines), et la liste de [tous nos services dans le 78](/zones/yvelines).',
    ],
  },
  chiffres: [
    { valeur: '274 240', texte: 'maisons dans les Yvelines, soit 40,4 % des logements (Insee, 2023) : davantage de chambres, de greniers et de lits d’appoint à passer en revue.', source: INSEE },
    { valeur: '116 828', texte: 'ménages locataires d’un HLM loué vide, soit 18,8 % (Insee, 2023) : pour eux, le premier courrier part chez le bailleur.', source: INSEE },
    { valeur: '7 637', texte: 'chambres réparties dans 123 hôtels au 1er janvier 2026 (Insee), auxquelles s’ajoutent 17 résidences de tourisme.', source: INSEE },
    { valeur: '11 %', texte: 'des foyers français ont eu affaire aux punaises de lit entre 2017 et 2022, d’après l’enquête de l’Anses. Tous les milieux sont concernés.', source: ANSES_AVIS },
  ],
  quartiers: {
    titre: 'Où intervenons-nous contre les punaises de lit dans les Yvelines ? Huit secteurs, trente villes',
    intro: 'Le 78 va des portes de Saint-Cloud aux boucles normandes de la Seine. Nous l’avons découpé selon le bâti, car c’est lui qui commande la méthode. Cherchez votre secteur, puis ouvrez la page de votre commune.',
    zones: [
      {
        nom: 'Versailles, Le Chesnay-Rocquencourt et Saint-Cyr-l’École',
        texte: 'Autour du château se croisent des visiteurs, des élèves de classes préparatoires, des familles et des militaires. À [Versailles](/punaises-de-lit/versailles), les immeubles de Notre-Dame et les carrés Saint-Louis gardent des planchers anciens : on y travaille à la vapeur, lame après lame. [Le Chesnay-Rocquencourt](/punaises-de-lit/le-chesnay-rocquencourt) abrite les trente-sept résidences de Parly 2, où le gardien devient notre meilleur allié. À [Saint-Cyr-l’École](/punaises-de-lit/saint-cyr-l-ecole), 57,3 % des ménages sont locataires et la gare brasse plusieurs lignes.',
        photo: photo('versailles', 'carre-saint-louis.jpg', 'Les maisons basses d’un carré du quartier Saint-Louis à Versailles', 'Les **carrés Saint-Louis** : sous ces toits bas, le plancher se traite joint par joint, à la vapeur.', 'Henry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Versailles_Vue_du_carr%C3%A9_Saint-Louis.JPG'),
      },
      {
        nom: 'Vélizy, Viroflay et La Celle-Saint-Cloud, entre bois et bureaux',
        texte: '[Vélizy-Villacoublay](/punaises-de-lit/velizy-villacoublay) réunit 788 chambres d’hôtel et 14,0 % de logements d’une pièce. Des salariés y dorment trois nuits, puis repartent, et leur valise avec eux. Plus calme, [Viroflay](/punaises-de-lit/viroflay) aligne maisons et petites copropriétés de part et d’autre de son viaduc. À [La Celle-Saint-Cloud](/punaises-de-lit/la-celle-saint-cloud), les grandes résidences comme Élysée 2 demandent de raisonner par cage d’escalier, jamais appartement par appartement.',
        photo: photo('velizy-villacoublay', 'rue-boyer.jpg', 'Des immeubles résidentiels de Vélizy-Villacoublay', '**Vélizy** : petits logements et chambres d’hôtel, donc des valises qui se succèdent.', 'Akiry', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Velizy_-_Rue_Boyer_-_Mars_2012.jpg'),
      },
      {
        nom: 'Saint-Quentin-en-Yvelines : Montigny, Guyancourt, Trappes, Élancourt',
        texte: 'L’ancienne ville nouvelle mélange campus, sièges d’entreprises, îlots piétonniers et pavillons. [Montigny-le-Bretonneux](/punaises-de-lit/montigny-le-bretonneux) possède sept hôtels pour 565 chambres. [Guyancourt](/punaises-de-lit/guyancourt) loge une partie des étudiants de l’université : une chambre signalée se traite vite, à condition de regarder aussi la voisine. À [Trappes](/punaises-de-lit/trappes), plus de huit logements sur dix sont des appartements. [Élancourt](/punaises-de-lit/elancourt), où l’on est plutôt propriétaire, réclame surtout des visites de maisons mitoyennes.',
        photo: photo('montigny-le-bretonneux', 'gare.jpg', 'Les voies et les immeubles de bureaux de la gare de Saint-Quentin-en-Yvelines', 'La **gare de Saint-Quentin-en-Yvelines** : hôtels, campus et résidences à quelques minutes les uns des autres.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Saint-Quentin-en-Yvelines_2013_-_08.jpg'),
      },
      {
        nom: 'De Plaisir à Rambouillet : lotissements, plaine et forêt',
        texte: 'Ici, la chambre d’amis donne sur le jardin et le canapé du sous-sol a déjà vécu trois vies. [Plaisir](/punaises-de-lit/plaisir) et ses hameaux, [Les Clayes-sous-Bois](/punaises-de-lit/les-clayes-sous-bois) avec 57,2 % d’appartements seulement, [Bois-d’Arcy](/punaises-de-lit/bois-d-arcy) et ses résidences du plateau, [Maurepas](/punaises-de-lit/maurepas) et ses sentes ombragées : nous y inspectons chaque niveau de la maison. À [Rambouillet](/punaises-de-lit/rambouillet), les séjours autour du château ajoutent quatre hôtels et des meublés à surveiller.',
        photo: photo('rambouillet', 'chateau.jpg', 'Le château de Rambouillet et ses jardins', 'Le **château de Rambouillet** : après un week-end en forêt, le sac se vide loin des lits.', 'Trougnouf (Benoit Brummer)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Rambouillet_(DSC_7006).jpg'),
      },
      {
        nom: 'Saint-Germain-en-Laye, Marly-le-Roi et Chatou',
        texte: 'Moulures, tentures, lits anciens : les beaux intérieurs offrent à l’insecte des cachettes que l’on n’ose pas toucher. À [Saint-Germain-en-Laye](/punaises-de-lit/saint-germain-en-laye), où un lycée international attire des familles venues de loin, 13,2 % des ménages ont emménagé depuis moins de deux ans. [Marly-le-Roi](/punaises-de-lit/marly-le-roi) réunit hôtels particuliers et résidences des Grandes Terres. À [Chatou](/punaises-de-lit/chatou), les villas voisinent avec les immeubles du quartier de l’Europe. Le froid y rend service : ni tache, ni auréole sur un tissu fragile.',
        photo: photo('saint-germain-en-laye', 'rue-saint-louis.jpg', 'Une rue du centre ancien de Saint-Germain-en-Laye et ses façades', 'Le **centre de Saint-Germain** : literies anciennes et boiseries, traitées sans une goutte d’eau de trop.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Saint_Louis_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_2.jpg'),
      },
      {
        nom: 'Sartrouville, Houilles et Maisons-Laffitte : la boucle pavillonnaire',
        texte: 'Meulières, jardins étroits, escaliers en bois : à [Houilles](/punaises-de-lit/houilles), la maison de famille domine et la punaise y circule d’une chambre d’enfant à l’autre. [Sartrouville](/punaises-de-lit/sartrouville) possède à la fois un immense tissu de pavillons et les tours du Plateau, donc deux façons de travailler dans une même commune. [Maisons-Laffitte](/punaises-de-lit/maisons-laffitte) surprend davantage : derrière les villas du Parc, 12,6 % des logements n’ont qu’une pièce et 13,8 % des ménages viennent d’arriver.',
        photo: photo('sartrouville', 'gare.jpg', 'Le bâtiment de la gare de Sartrouville', 'La **gare de Sartrouville** : le trajet quotidien inquiète, c’est pourtant la chambre qu’il faut regarder.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Sartrouville_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Le confluent : Conflans, Achères, Poissy, Carrières-sous-Poissy',
        texte: 'La Seine reçoit l’Oise, les trains se croisent et le bâti change d’une rive à l’autre. [Conflans-Sainte-Honorine](/punaises-de-lit/conflans-sainte-honorine) a même des péniches habitées : une couchette encastrée se démonte et se traite comme un lit. À [Poissy](/punaises-de-lit/poissy), les immeubles de Beauregard imposent de visiter les étages voisins. [Achères](/punaises-de-lit/acheres) compte 59,2 % de locataires. [Carrières-sous-Poissy](/punaises-de-lit/carrieres-sous-poissy) accueille un flux d’arrivants : 13,7 % des ménages y vivent depuis moins de deux ans.',
        photo: photo('conflans-sainte-honorine', 'confluence.jpg', 'Le centre ancien de Conflans-Sainte-Honorine vu depuis la passerelle Saint-Nicolas', '**Conflans** : à bord d’une péniche, la punaise se cache dans les boiseries de la cabine.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_(78),_vue_depuis_la_passerelle_Saint-Nicolas_4.jpg'),
      },
      {
        nom: 'La vallée de la Seine, des Mureaux à Mantes et Limay',
        texte: 'Tours, bourgs de pierre et lotissements se succèdent au fil de l’eau. À [Mantes-la-Jolie](/punaises-de-lit/mantes-la-jolie), 67,5 % des ménages louent et 81,2 % des logements sont en immeuble. [Mantes-la-Ville](/punaises-de-lit/mantes-la-ville) partage ses quartiers entre barres des années 1960 et maisons. [Limay](/punaises-de-lit/limay) garde un vieux bourg de pierre sur l’autre rive. Aux [Mureaux](/punaises-de-lit/les-mureaux), le bailleur coordonne les visites. [Verneuil-sur-Seine](/punaises-de-lit/verneuil-sur-seine), enfin, reste une commune de maisons.',
        photo: photo('mantes-la-jolie', 'collegiale.jpg', 'La collégiale Notre-Dame de Mantes-la-Jolie vue depuis le nord', 'La **collégiale de Mantes** : du centre ancien au Val Fourré, deux bâtis, deux méthodes.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_(78),_coll%C3%A9giale_Notre-Dame,_vue_g%C3%A9n%C3%A9rale_depuis_le_nord_7.jpg'),
      },
    ],
  },
  local: {
    titre: 'Ce que le logement yvelinois change pour les punaises de lit : dix constats utiles',
    paras: [
      '**Un département bâti en vingt ans.** L’Insee attribue **214 682 résidences principales** à la période 1971 à 1990, soit 35,2 % du total. Ce sont les résidences de la ville nouvelle, les lotissements de la plaine, les immeubles sur dalle. Dans ce bâti, l’espace derrière une plinthe décollée ou un cadre de porte suffit à cacher une ponte. Nous le sondons à chaque visite.',
      '**Des maisons où l’on a de la place.** Avec **214 195 logements de cinq pièces ou plus**, les Yvelines offrent des chambres vides une partie de l’année. Un lit que personne n’occupe depuis Noël ne prévient pas : aucune piqûre, donc aucune alerte. Au retour des cousins, les insectes affamés se manifestent d’un coup. Une visite trimestrielle à la lampe évite cette mauvaise surprise.',
      '**Des petits logements en hausse.** Les résidences principales d’une seule pièce sont passées de 33 306 en 2012 à **43 159** en 2023. Dans vingt mètres carrés, le lit touche tout : bureau, rideau, sac de sport. C’est pourquoi un studio se traite en entier, et non sur le seul matelas. Bonne nouvelle, il est aussi le plus rapide à remettre en ordre ([le délai réel](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser)).',
      '**Un ménage sur dix vient d’arriver.** 65 180 foyers étaient installés depuis moins de deux ans lors du recensement de 2023, ce qui représente 138 019 personnes. Entre l’ancien appartement et le nouveau, la literie passe par un camion, un garde-meuble, le garage d’un ami. À chaque étape, un passager peut monter. Demandez des housses propres au loueur et ne prêtez pas les vôtres.',
      '**Des tours, et des voisins.** Au Val Fourré comme à Beauregard ou aux Merisiers, les appartements communiquent par les colonnes techniques. La punaise n’y voyage pas par plaisir : elle bouge quand on l’a dérangée, après une bombe insecticide ou un déménagement hâtif. Le bon réflexe consiste à garder la chambre en l’état et à prévenir le bailleur ([punaises en logement social](/blog/punaises-de-lit-hlm-logement-social)).',
      '**Le château, et tout ce qui dort autour.** Versailles reçoit des visiteurs du monde entier, dont une partie couche sur place, en hôtel ou dans un meublé. L’Anses classe les voyages et le logement partagé parmi les facteurs de risque. Pour un hôte, la parade tient en deux gestes : contrôler la tête de lit à chaque ménage, et ne jamais attendre un second commentaire de client.',
      '**Étudiants et jeunes actifs.** Le 78 recense **180 786 habitants de 15 à 24 ans**. Entre Guyancourt, Versailles et Vélizy, ils occupent des chambres meublées dont le matelas a déjà servi. Le jour de l’entrée, dix minutes suffisent pour photographier le lit, dessus et dessous. Ces images feront la différence si une infestation ancienne apparaît la semaine suivante.',
      '**La résidence secondaire et le logement vide.** Le recensement dénombre 18 096 résidences secondaires ou occasionnelles et **40 022 logements vacants** dans le département. Une punaise adulte résiste plusieurs mois sans manger. Avant de rouvrir une maison près de Rambouillet, ou d’habiter un appartement resté fermé, passez la chambre au crible ([où elles se cachent](/blog/ou-se-cachent-les-punaises-de-lit)).',
      '**Le RER et les trains de banlieue.** Une grande peur pour un risque limité : une rame n’héberge pas de colonie, car personne n’y passe ses nuits. Ce qui voyage, c’est l’insecte isolé accroché à un bagage. Une valise de retour de vacances mérite votre attention, un sac à main posé dix minutes entre Poissy et Paris, bien moins ([notre article](/blog/punaises-de-lit-transports-en-commun)).',
      '**Des aînés à épauler.** 73 929 Yvelinois ont 80 ans ou plus. Leur peau réagit peu, et ils parlent rarement de démangeaisons à leurs enfants. Lors de votre prochaine visite, changez les draps avec eux et regardez l’envers du matelas. Un point noir photographié vaut mieux qu’une longue explication, et nous nous chargeons de déplacer les meubles.',
    ],
  },
  intervention: {
    titre: 'Traitement des punaises de lit dans les Yvelines : les quatre temps de notre intervention',
    etapes: [
      { t: '1. Vous montrez, nous chiffrons', x: 'Une image de l’insecte ou du matelas, le nombre de chambres, l’étage, la commune. Avec ces éléments, nous rédigeons un devis gratuit. Studio et T1 commencent à **290 € TTC** ; vous acceptez, ou non, sans relance.' },
      { t: '2. Nous cherchons le point de départ', x: 'Le technicien part du lit de la personne piquée et s’éloigne en cercle : cadre, chevet, prise, plinthe, porte. Dans une maison, il refait ce trajet à chaque étage et note ce qu’il trouve sur un plan.' },
      { t: '3. Nous traitons ce qui est atteint', x: 'Le froid pour les tissus et les objets fragiles, la vapeur pour les fentes, l’insecticide en appoint dans les bas de murs si l’infestation est installée. Vous savez où, pourquoi et avec quoi.' },
      { t: '4. Nous revenons, puis nous garantissons', x: 'Dix à quinze jours plus tard, second passage pour les larves écloses entre-temps. Vous recevez l’attestation, et la garantie d’**un an** protège les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de punaises de lit dans le 78 : six situations types et ce que nous ferions',
    cas: [
      { t: 'Le pavillon à deux étages', x: 'Les parents sont piqués, les enfants non. Nous inspectons tout de même leurs chambres, le bureau et le clic-clac du sous-sol, puis nous ne traitons et ne facturons que les pièces où l’insecte est présent.' },
      { t: 'La colocation proche du campus', x: 'Quatre chambres, un canapé commun, des week-ends chez les parents. Tout le monde lave son linge la même semaine, chaque chambre est contrôlée, et le sac qui rentre dans la famille est vidé dans la salle de bains.' },
      { t: 'L’appartement versaillais meublé d’ancien', x: 'Lit à rouleaux, commode marquetée, tapis. Aucun produit sur les vernis : la vapeur est dosée sur les assemblages, la neige carbonique couvre matelas et garnitures ([exemple sur une tête de lit](/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16)).' },
      { t: 'La chambre d’hôtel d’un quartier d’affaires', x: 'Un client s’est plaint au petit déjeuner. La chambre est condamnée, les cinq qui la touchent sont vérifiées, murs latéraux, plafond et sol compris. Le directeur garde une trace écrite de chaque contrôle.' },
      { t: 'Le quatre-pièces en résidence sociale', x: 'Trois enfants, deux lits superposés, un bailleur à prévenir. Nous démontons les échelles et les lattes, traitons toutes les chambres dans la foulée et signalons les paliers à visiter.' },
      { t: 'La maison de vacances rouverte au printemps', x: 'Personne n’y a dormi depuis octobre, puis tout le monde se gratte en une nuit. Nous commençons par les couchages les plus proches de l’escalier et recherchons le bagage qui a pu apporter la première femelle.' },
    ],
  },
  quiPaie: {
    titre: 'Punaises de lit dans les Yvelines : locataire, propriétaire, copropriété, qui règle la facture ?',
    paras: [
      '**Chez un locataire du privé.** Depuis la **loi du 6 juillet 1989**, article 6, le bailleur doit livrer et maintenir un logement décent, sans nuisibles ni parasites. Envoyez-lui un courrier daté avec trois photos. Notre devis, joint au dossier, lui permet de décider vite.',
      '**Chez un locataire du parc social.** Les 116 828 ménages concernés dans le 78 s’adressent d’abord au gardien ou à l’agence. Demandez une confirmation écrite de votre signalement, et proposez que les logements mitoyens soient visités en même temps que le vôtre.',
      '**Chez un propriétaire occupant.** Six ménages sur dix, ou presque, possèdent leur logement dans les Yvelines (58,1 % en 2023). Ils commandent et paient eux-mêmes, avec un avantage : aucune autorisation à attendre, le rendez-vous se fixe directement.',
      '**En copropriété.** L’intérieur d’un lot relève de son occupant ou de son bailleur. Quand plusieurs lots sont atteints, le syndic peut proposer une visite groupée ; nous lui remettons un relevé par appartement, sans publier le moindre nom dans le hall.',
      '**En cas de blocage.** Le **0806 706 806** renseigne les particuliers sur leurs droits et les démarches possibles. Une infestation signalée tôt, par écrit, se discute toujours mieux qu’une facture présentée après coup.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement des punaises de lit dans les Yvelines ?', a: 'Il démarre à **290 € TTC** pour un studio ou un T1, avec les deux passages. À partir du T2 et pour toutes les maisons, nous établissons un devis gratuit selon le nombre de chambres atteintes ([ce qui fait varier le prix](/tarifs/punaises-de-lit)).' },
    { q: 'Vous déplacez-vous jusqu’à Mantes-la-Jolie ou Rambouillet ?', a: 'Oui. Nous couvrons tout le département, y compris les communes les plus éloignées de Paris et les villages sans page dédiée. Le déplacement figure dans le devis : il n’est jamais ajouté après.' },
    { q: 'Peut-on vous appeler un dimanche ou un soir ?', a: 'Oui, nous travaillons 7 jours sur 7, sans majoration en soirée ni le week-end. En urgence, commencez par la photo sur WhatsApp : elle fait gagner un aller-retour de questions.' },
    { q: 'Ma maison a cinq chambres, faut-il toutes les traiter ?', a: 'Non, il faut toutes les **inspecter**. Le traitement des punaises de lit ne concerne que celles où nous trouvons des insectes, des œufs ou des taches. Le plan remis après la visite indique ce qui a été vu, pièce par pièce.' },
    { q: 'Comment vérifier que ce sont bien des punaises de lit ?', a: 'Regardez les coutures du matelas et les angles du sommier : insectes plats et bruns de 5 à 7 mm, points noirs, enveloppes vides. Les boutons seuls ne suffisent pas ([les signes à connaître](/blog/comment-savoir-si-on-a-des-punaises-de-lit)).' },
    { q: 'La cryogénie convient-elle à un matelas à mémoire de forme ?', a: 'Oui. La neige carbonique agit en surface, dans les coutures et sous l’étiquette, sans mouiller la mousse. Le matelas reste utilisable le soir. Voir [notre page cryogénie](/services/cryogenie-punaises-de-lit).' },
    { q: 'Un poêle ou un radiateur poussé à fond peut-il en venir à bout ?', a: 'Non. L’air d’une chambre ne devient jamais assez chaud au cœur d’un sommier, et l’insecte se réfugie dans la partie fraîche du mur. La chaleur fonctionne au contact direct, avec une [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) appliquée lentement.' },
    { q: 'Que risque ma santé ?', a: 'Selon l’Anses, la punaise de lit ne transmet pas de maladie connue. Les conséquences sont ailleurs : démangeaisons, sommeil haché, anxiété. En cas de réaction forte ou de plaie grattée, consultez un médecin ou un pharmacien.' },
    { q: 'Mon chien ou mon chat peut-il les transporter ?', a: 'Pas comme il transporte des puces. La punaise ne vit pas dans le pelage, elle repart se cacher après son repas. Un panier installé au pied du lit peut en revanche servir d’abri : lavez sa housse à 60 °C.' },
    { q: 'Faut-il vider la chambre avant votre venue ?', a: 'Surtout pas. Laissez les meubles en place et contentez-vous de dégager le pourtour du lit, puis de mettre le linge propre en sacs fermés. Tout déplacement vers une autre pièce risque d’y installer l’insecte ([la préparation détaillée](/blog/preparer-logement-traitement-punaises-de-lit)).' },
    { q: 'Que faire des livres, des jouets et des cadres ?', a: 'Rien avant l’inspection. Ce qui supporte le froid peut passer au congélateur à −20 °C pendant 72 heures au moins, en sachet étanche. Le reste est contrôlé sur place et, si nécessaire, traité à la neige carbonique.' },
    { q: 'Combien d’œufs pond une femelle ?', a: 'Entre 200 et 500 au cours de sa vie. Chaque œuf mesure 1 mm et éclôt en 7 à 15 jours. Voilà pourquoi une seule visite ne suffit pas et pourquoi la seconde est programmée dès le départ.' },
    { q: 'Pourquoi suis-je seul à être piqué dans le couple ?', a: 'Vous êtes sans doute deux à l’être. Certaines peaux ne marquent pas, d’autres réagissent plusieurs jours après. Inspectez les deux côtés du lit, sans vous fier au nombre de boutons ([piqûres : ce qu’elles disent](/blog/piqures-de-punaises-de-lit)).' },
    { q: 'La poudre blanche conseillée sur internet est-elle utile ?', a: 'La terre de diatomée agit lentement et seulement sur l’insecte qui la traverse. Répandue partout, elle irrite les voies respiratoires et complique le nettoyage. Nous déconseillons d’en saupoudrer un lit ([le détail](/blog/terre-de-diatomee-punaises-de-lit)).' },
    { q: 'Une housse intégrale protège-t-elle le matelas ?', a: 'Elle enferme les insectes restés à l’intérieur et facilite les contrôles, mais elle n’empêche pas les autres de vivre dans le cadre ou la plinthe. C’est un bon complément après le traitement ([bien la choisir](/blog/housse-anti-punaises-de-lit)).' },
    { q: 'Traitez-vous les péniches et les logements atypiques ?', a: 'Oui. Une cabine de bateau à Conflans, une loge de gardien ou une ancienne ferme transformée en logements se traitent avec les mêmes outils. Envoyez une photo du couchage et des rangements qui l’entourent : le devis s’adapte.' },
    { q: 'J’achète une maison : comment écarter le doute ?', a: 'Demandez à revoir les chambres vides et contrôlez les plinthes, les prises et les placards. Une [détection canine](/blog/detection-canine-punaises-de-lit) est possible sur devis si le vendeur évoque un épisode passé.' },
    { q: 'Mon enfant part en classe de découverte, que prévoir ?', a: 'Un sac facile à laver et une pochette pour le linge porté. Au retour, tout passe à 60 °C, y compris le sac de couchage si son étiquette le permet, et la valise reste une nuit dans la baignoire.' },
    { q: 'Fournissez-vous un document pour mon bailleur ?', a: 'Oui, une attestation datée qui indique le logement, les pièces traitées et les deux dates de passage. Elle sert aussi auprès d’un syndic, d’un futur locataire ou d’une plateforme de location.' },
    { q: 'Votre camionnette attirera-t-elle l’attention dans mon lotissement ?', a: 'Pas si vous le demandez à la réservation : nous venons alors avec un véhicule discret. Le technicien peut aussi vous appeler depuis la rue plutôt que de sonner.' },
    { q: 'Que se passe-t-il si une punaise réapparaît au bout de six mois ?', a: 'Vous nous envoyez une photo et la garantie d’**un an** s’applique aux pièces traitées. Nous revenons, nous cherchons si elle vient d’un œuf oublié, d’un voisin ou d’un bagage récent, et nous reprenons le traitement.' },
  ],
  faqComplete: true,
  sources: [INSEE, ANSES_AVIS, STOP_PUNAISES, LOI_89, EPA, KENTUCKY],
  blocs: {
    essentiel: {
      titre: 'Punaises de lit dans les Yvelines (78) : ce qu’il faut retenir',
      points: [
        '**Tarif** : dès 290 € TTC en studio ou T1, le reste sur [devis gratuit](/tarifs/punaises-de-lit).',
        '**Contenu** : deux passages compris, à dix ou quinze jours d’écart.',
        '**Secteur** : les Yvelines entières, de Viroflay à Limay, 7 jours sur 7.',
        '**Outils** : neige carbonique, vapeur sèche, insecticide professionnel ou protocole mixte.',
        '**Après** : attestation datée et garantie d’un an sur les pièces traitées.',
        '**Premier geste** : photographier, ne rien déplacer, écrire au bailleur si vous louez.',
      ],
    },
    barometre: 'Combien de foyers touchés, quelles dépenses, quels produits retirés du marché ? Les données publiques sont rassemblées et datées dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026#punaises-ampleur).',
    interventionNote: 'Envie de voir le geste avant de décider ? Regardez [nos vidéos de chantier](/nos-interventions), puis lisez la présentation complète du [service punaises de lit](/services/punaises-de-lit).',
    methodes: {
      titre: 'Froid, vapeur ou insecticide dans les Yvelines : comment nous choisissons',
      intro: 'Aucune méthode n’est la meilleure partout. Le matériau, l’ancienneté de l’infestation et les personnes qui dorment là orientent la décision. Voici notre raisonnement, tel que nous l’expliquons sur place.',
      items: [
        { t: 'Neige carbonique : pour le lit et les tissus', x: 'Projetée à environ −78 °C, elle saisit l’insecte et sa ponte sans laisser de dépôt. Nous la préférons sur les matelas, les fauteuils de famille, les peluches et les prises coupées du courant.' },
        { t: 'Vapeur sèche : pour ce qui a des fentes', x: 'Parquets de Versailles, escaliers de meulière, lits en pin : la buse avance à la vitesse d’un escargot, car la chaleur doit traverser le joint. Presque pas d’eau, donc pas de bois gonflé.' },
        { t: 'Insecticide professionnel : pour les colonies anciennes', x: 'Appliqué par un technicien certifié dans les fissures et les bas de murs, il continue d’agir après notre départ. Il impose de sortir quelques heures, puis d’aérer. Nous ne le posons jamais par habitude.' },
        { t: 'Protocole mixte : pour les grands volumes', x: 'Une maison de sept pièces ou plusieurs lots d’une même cage combinent les trois outils. L’ordre compte : la literie d’abord, les murs ensuite, les circulations pour finir.' },
      ],
      note: 'Un nouveau-né, un aquarium, un oiseau, une personne asthmatique ? Signalez-le dès le premier message : nous construisons alors un [traitement sans insecticide](/blog/punaises-de-lit-sans-insecticide).',
    },
    pourquoi: {
      titre: 'Pourquoi nous confier vos punaises de lit dans les Yvelines ?',
      items: [
        { t: 'Vous payez la pièce atteinte, pas la surface', x: 'Dans un département de grandes maisons, facturer au mètre carré n’a pas de sens. Notre devis énumère les chambres concernées et laisse les autres de côté.' },
        { t: 'Vous comprenez ce qui est fait', x: 'Le technicien montre la cachette, nomme la méthode et note l’emplacement. Au second passage, il repart de ce relevé et non de zéro.' },
        { t: 'Vous gardez vos meubles', x: 'Jeter le lit ne supprime pas l’insecte logé derrière la plinthe. Nous traitons l’existant, et nous ne conseillons de nous en séparer que si un meuble est déjà hors d’usage.' },
        { t: 'Vous avez un recours', x: 'Entreprise du Val-de-Marne, adresse connue, garantie écrite de douze mois : en cas de doute, vous savez qui appeler, et votre dossier contient déjà l’historique.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue dans les Yvelines : les bons gestes, et ceux qui aggravent tout',
      faire: [
        'Notez sur un papier **qui** est piqué, **dans quelle chambre** et depuis quand.',
        'Emprisonnez un spécimen sous un ruban adhésif transparent, collé sur une feuille.',
        'Passez pyjamas, draps et taies à **60 °C**, puis rangez-les en sac noué.',
        'Tirez le lit à vingt centimètres du mur et relevez les couvre-lits.',
        'Prévenez les proches qui ont dormi chez vous ces dernières semaines.',
      ],
      eviter: [
        'Installer un matelas gonflable au salon : l’insecte vous suivra.',
        'Remiser le sommier au garage ou dans l’abri de jardin.',
        'Mélanger plusieurs produits du commerce dans une pièce fermée.',
        'Prêter une valise, un lit pliant ou une couette pendant l’infestation.',
        'Repeindre ou reboucher les plinthes avant l’inspection.',
      ],
      note: 'Pas d’inquiétude si l’insecte vous échappe : une photo nette des points noirs sur la couture nous renseigne presque aussi bien.',
    },
    tarifsIntro: 'Même grille à Vélizy, à Plaisir et à Mantes : le prix suit les pièces atteintes, jamais l’adresse. Les deux passages y figurent.',
    garantie: {
      titre: 'Un an de garantie dans les Yvelines : comment elle fonctionne',
      paras: [
        'Elle prend effet une fois le second passage réalisé, et couvre chaque pièce inscrite sur l’attestation. Un nouvel insecte y apparaît dans les douze mois ? Une photo suffit pour rouvrir le dossier, et la reprise ne vous coûte rien.',
        'Nous vous demandons deux choses en échange : suivre la préparation convenue, et nous signaler les literies d’occasion ou les longs séjours survenus depuis. Dans une grande maison, conservez aussi le plan des chambres remis ce jour-là ; il permet de savoir aussitôt si l’on parle d’un retour ou d’une arrivée nouvelle ([comprendre un retour](/blog/punaises-de-lit-reviennent-apres-traitement)).',
      ],
    },
    pros: {
      titre: 'Hôtels, résidences, internats, bureaux : désinsectisation des professionnels dans le 78',
      items: [
        { t: 'Hôtellerie et résidences de tourisme', x: 'Le département réunit 123 hôtels et 17 résidences de tourisme. Nous planifions la visite aux heures creuses, couloir par couloir, et nous apprenons au personnel à lire une couture de matelas.' },
        { t: 'Internats et foyers de jeunes', x: 'Dortoirs, armoires métalliques, sacs du dimanche soir : le traitement au froid permet de rendre les lits pour la nuit. Un relevé par chambre facilite le suivi des familles ([un exemple en foyer](/blog/cryogenie-punaises-de-lit-foyer-enfants)).' },
        { t: 'Syndics et bailleurs', x: 'Un seul devis pour plusieurs lots, une feuille de route par cage, un compte rendu exploitable en assemblée. Les occupants reçoivent la même consigne de préparation, rédigée simplement.' },
        { t: 'Entreprises et salariés en déplacement', x: 'Un vestiaire ou une salle de repos se contrôle hors des horaires de travail. Nous expliquons aussi aux équipes comment vider une valise au retour d’une mission ([au travail](/blog/punaises-de-lit-au-travail)).' },
      ],
    },
    prevention: {
      titre: 'Prévenir les punaises de lit dans les Yvelines : les habitudes d’une maison tranquille',
      liste: [
        '**La chambre d’amis** : draps ôtés après chaque visiteur, lampe sur le sommier, porte ouverte.',
        '**La brocante du dimanche** : du bois, du métal, du verre, mais ni matelas ni pouf.',
        '**Le lit pliant** : rangé dans une housse fermée, contrôlé avant de servir.',
        '**La valise** : stockée au garage dans un sac étanche, jamais sous un lit.',
        '**Le bas des murs** : joints refaits et plinthes recollées à la fin du traitement.',
        '**Le linge de séjour** : porté directement du bagage au tambour de la machine.',
      ],
    },
    urgence: {
      titre: 'Urgence punaises de lit dans les Yvelines : joindre un technicien',
      paras: [
        'Un nuage de points noirs sur l’oreiller d’un enfant, une chambre d’hôtes louée pour le lendemain, un insecte écrasé sur le drap : appelez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp, photo à l’appui. Nous identifions l’insecte, donnons un prix et cherchons avec vous le premier créneau libre, week-ends compris.',
        'Toutes les alertes ne se valent pas, et nous vous le dirons. Une punaise isolée trouvée dans une valise ne réclame parfois qu’un lavage et une surveillance. À l’inverse, plusieurs tailles d’insectes au même endroit prouvent qu’ils se reproduisent chez vous : dans ce cas, chaque semaine d’attente ajoute une chambre à la liste.',
      ],
    },
    mairieNote: '**Où se renseigner dans les Yvelines ?** Le **0806 706 806** répond aux questions sur les droits et les recours, stop-punaises.gouv.fr publie les démarches, et votre gardien ou votre agence reste le bon guichet pour un logement social. Avant de déposer un meuble atteint, appelez le service des encombrants de votre commune et emballez-le entièrement.',
  },
}

export default fiche
