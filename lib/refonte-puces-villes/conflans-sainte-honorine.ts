// Puces à Conflans-Sainte-Honorine : refonte des pages puces par ville (24/12/2026). Angle : maisons du coteau, bords de Seine et péniches habitées.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/conflans-sainte-honorine.txt, infos.py et Insee RP 2023 ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('78172', 'Conflans-Sainte-Honorine')
const WIKI_C = wiki('Conflans-Sainte-Honorine', 'batellerie, confluent, relief, Fin-d’Oise, tour Montjoie, transports')
const INSEE = { label: 'Insee, dossier complet, Conflans-Sainte-Honorine (78172) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78172' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'À Conflans, on habite sur l’eau, au ras du quai, à mi-pente ou sur le plateau. Les puces s’accommodent des quatre, pourvu qu’un animal les y porte. Nous traitons les maisons, les appartements et les péniches habitées, avec une méthode qui tient compte des marches, des planchers et du fleuve.',
  societe: {
    titre: 'Société de désinsectisation à Conflans-Sainte-Honorine (78700) : du coteau aux péniches, les puces traitées à domicile',
    paras: [
      'La ville occupe un plateau calcaire qui domine la Seine et l’Oise d’une trentaine de mètres (Wikipédia). Une telle pente peut façonner un logement : entrée sur une rue, jardin un étage plus haut, réserve appuyée au terrain. En bas, une passerelle mène parfois à un bateau habité. Pour un chien ou un chat, c’est un terrain de jeu continu. Pour nous, c’est une question de méthode : à quel niveau dort-il, par où passe-t-il, qu’a-t-il laissé derrière lui ?',
      '**8 315 maisons** composent un peu plus de la moitié des logements conflanais (52,1 %, Insee 2023). S’y ajoutent 7 369 appartements, et des familles qui vivent à bord. Notre **société de désinsectisation** intervient dans ces trois cadres. Le produit, les outils et la garantie restent les nôtres ; l’ordre des pièces, le temps de séchage et la préparation changent du tout au tout.',
      'Basés à Saint-Maurice, nos techniciens **Certibiocide** arrivent par l’A86 et l’A15, chaque jour, soirées et week-ends compris. La proximité de l’eau amène aussi d’autres visiteurs : pour des traces sur le quai ou dans une réserve, voyez la [dératisation à Conflans-Sainte-Honorine](/deratisation/conflans-sainte-honorine).',
    ],
  },
  chiffres: [
    { valeur: '32,5 %', texte: 'des résidences principales ont cinq pièces ou plus. Dans une grande maison, l’enjeu consiste à trouver les pièces concernées, pas à tout traiter par principe.', source: INSEE },
    { valeur: '61,1 %', texte: 'des ménages possèdent leur logement, avec 18,3 ans d’ancienneté en moyenne. L’ancien occupant est alors une piste faible ; l’animal, le grenier et les visites passent devant.', source: INSEE },
    { valeur: '12 à 174 jours', texte: 'voilà l’étendue du cycle de la puce du chat, selon la chaleur et l’humidité. Une cabine chauffée et une réserve fraîche n’avancent pas à la même vitesse.', source: WIKI_FELIS },
    { valeur: '12 mois', texte: 'au maximum : c’est l’attente possible d’une puce formée dans son cocon quand il fait frais. Une pièce d’été rouverte au printemps peut donc réserver une surprise.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Conflans-Sainte-Honorine : quai, péniches, coteau, Fin-d’Oise et plateau, cinq façons d’habiter',
    intro: 'Entre la berge et le haut de la ville, il suffit parfois de grimper un escalier. Le type de logement, lui, change complètement. Voici ce que nous regardons à chaque altitude.',
    zones: [
      {
        nom: 'Le bord de l’eau et ses péniches habitées',
        texte: 'Conflans est la principale ville française de la batellerie, d’après Wikipédia. Quand une péniche sert de résidence, elle se traite comme un logement, avec les particularités que nous y cherchons : volume en longueur, couchettes encastrées, trappes, ouvertures réduites. Le chien ou le chat du bord partage tout l’espace. Au moment de la réservation, précisez le mode d’accès, la longueur habitable et la présence d’une passerelle. Nous vérifions avec vous où le matériel peut être posé.',
        photo: photoVille('conflans-sainte-honorine', 'village-quais.jpg', 'Péniches et bateaux amarrés le long des quais de Conflans-Sainte-Honorine, avec le bourg et le clocher sur la hauteur', 'Des **bateaux à quai devant le bourg** : une péniche habitée est un logement, et se traite avec la même exigence.', 'Stefi123', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1080817_Conflans_Saint_Honorine_village_et_quais.JPG'),
      },
      {
        nom: 'Les maisons du quai, au pied de la pente',
        texte: 'Des façades étroites, colorées, serrées les unes contre les autres : ici, le rez-de-chaussée donne sur la rue et le reste monte. La partie basse de la ville connaît des inondations périodiques. Après une crue, une pièce qui sèche lentement garde une humidité dont les larves de puces profitent si un animal y dort. Nous contrôlons ce niveau en détail, tapis levés, puis le palier du premier étage où le chat vient chercher la chaleur.',
        photo: photoVille('conflans-sainte-honorine', 'platanes-quai.jpg', 'Rangée de maisons colorées à volets blancs, rouges et bleus derrière trois arbres et une pelouse, à Conflans-Sainte-Honorine', '**Maisons colorées du bas de la ville** : un rez-de-chaussée frais et un étage chauffé n’offrent pas le même accueil aux puces.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_(78),_quai_des_Martyrs_de_la_R%C3%A9sistance_3.jpg'),
      },
      {
        nom: 'Autour de la tour Montjoie : le coteau',
        texte: 'Le vieux bourg s’étage sous le donjon et l’église Saint-Maclou. Un jardin peut s’ouvrir au niveau de la chambre, une cour au niveau du salon. L’animal dispose ainsi de deux ou trois sorties sans jamais prendre l’escalier principal. Montrez-les-nous toutes. Les pieds de mur ombragés et les abris sous une terrasse se regardent à la lampe ; une dalle exposée plein sud nous retient moins, puisque le soleil dessèche les jeunes puces.',
        photo: photoVille('conflans-sainte-honorine', 'tour-montjoie-1.jpg', 'La tour Montjoie, haut donjon de pierre, au-dessus des toits de tuiles et d’une haie taillée, à Conflans-Sainte-Honorine', 'La **tour Montjoie** et les toits du bourg : en maison de pente, l’animal sort par le jardin du haut comme par la rue du bas.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_%2878%29%2C_tour_Montjoie_1.jpg'),
      },
      {
        nom: 'Fin-d’Oise, près du confluent',
        texte: 'Ce hameau devenu quartier s’organise autour de sa gare, où se croisent le RER A et les lignes de Transilien. Résidences, pavillons et logements loués s’y côtoient. Pour un appartement récemment occupé, nous demandons la date du bail et l’histoire du logement : combien de temps est-il resté vide, le précédent locataire avait-il un animal ? Pour une maison, nous revenons aux couchages et au garage. Deux enquêtes différentes, à quelques rues de distance.',
        photo: photoVille('conflans-sainte-honorine', 'fin-d-oise.jpg', 'Le bâtiment de verre et de brique de la gare de Conflans-Fin-d’Oise, sous une toiture métallique en pointe', 'La **gare de Conflans-Fin-d’Oise** : pour une location, le passé du logement compte autant que l’animal présent.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Conflans_Gare_Fin_d%27Oise1.jpg'),
      },
      {
        nom: 'Le plateau et le haut du bourg',
        texte: 'En haut de la pente s’étendent les pavillons et les résidences. Les maisons y ont davantage de surface au sol et des dépendances : buanderie, véranda, atelier. Chaque annexe chauffée où l’animal fait halte devient un couchage possible. La bonne question n’est pas « où l’avez-vous vu dormir hier ? » mais « où retrouvez-vous ses poils ? ». L’aspirateur donne la réponse mieux que la mémoire.',
        photo: photoVille('conflans-sainte-honorine', 'vue-1.jpg', 'La Seine vue depuis le coteau de Conflans-Sainte-Honorine, par-dessus des toits de tuiles, avec une rive boisée en face', 'La **Seine depuis le haut du coteau** : du plateau au quai, une même commune et des logements que tout sépare.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Conflans_Sainte_Honorine_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Conflans-Sainte-Honorine : reconnaître adulte, larve, cocon et piqûre, à terre comme à bord',
    intro: 'Près de l’eau, on accuse vite le moustique, et dans une vieille maison, on accuse l’araignée. Quatre images suffisent en général à remettre les choses en ordre.',
    items: [
      {
        nom: 'La puce adulte : elle bondit, elle ne vole pas',
        texte: 'Un moustique s’éloigne en vol, une araignée court. La puce, dépourvue d’ailes, disparaît d’une détente et retombe à une trentaine de centimètres. Sa couleur va du brun au presque noir, sa taille ne dépasse guère **3 mm**. Plus de neuf fois sur dix, celle qu’on trouve sur un chien ou un chat est la puce du chat. Un chien de péniche n’échappe pas à la règle.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte** : sans ailes, étroite et sauteuse, elle ne ressemble en rien au moustique des soirs de berge.' },
      },
      {
        nom: 'La larve : elle aime ce qui reste frais et tranquille',
        texte: 'Blanchâtre, longue de quelques millimètres, elle vit de poussières et de déjections de puces adultes. Une réserve taillée dans la pente, un dessous de couchette, un placard à cordages où dort le chat lui offrent calme et fraîcheur. Elle redoute la sécheresse et la lumière. Soulevez les nattes, les caillebotis d’intérieur et les coussins plats : c’est à leur envers qu’elle se tient.',
        photo: { ...PH_LARVE, legende: 'La **larve** : à bord ou dans une pièce de pente, l’envers des nattes et des coussins est son territoire.' },
      },
      {
        nom: 'Le cocon : il profite de chaque joint',
        texte: 'Marche en bois, lame de plancher, bas de cloison, bord de trappe : la larve choisit un creux et s’y enferme. La soie se couvre de poussière et passe pour une saleté ordinaire. Rien n’en sort tant que tout est calme. Le retour des habitants après une absence, ou simplement un pas lourd sur le plancher, peut décider plusieurs puces à émerger le même après-midi.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces du chat** : ils tiennent au bois comme à la pierre, dans le moindre joint.' },
      },
      {
        nom: 'La piqûre : regardez où, et à quelle saison',
        texte: 'Le moustique pique toute peau découverte, y compris au front. La puce s’attaque d’abord aux chevilles, en grappes serrées, y compris en plein hiver dans une pièce chauffée. Assis sur une banquette basse, on peut être touché aux cuisses ou aux bras. Le pharmacien conseille pour calmer la démangeaison ; un médecin s’impose si la réaction s’étend ou si la fièvre apparaît.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres rapprochées** en décembre, à la cheville : le moustique de la berge n’y est pour rien.' },
      },
    ],
  },
  local: {
    titre: 'Des puces à bord ou à flanc de coteau : comment nous nous adaptons aux logements de Conflans',
    paras: [
      '**À bord, l’espace est compté.** Une péniche habitée aligne ses pièces : cuisine, salon, chambres se succèdent, et le chat les traverse toutes pour aller de sa gamelle à sa couchette. Une puce n’a donc pas de zone réservée. Nous traitons en général l’ensemble du volume habitable, depuis une extrémité jusqu’à la sortie. Les rangements bas, les banquettes à coffre et les pieds de cloison demandent une attention particulière, parce que la poussière s’y dépose.',
      '**À bord, l’eau est tout près.** Nous en tenons compte dès le choix des surfaces : le produit s’emploie à l’intérieur, sur des sols secs, et ne doit pas rejoindre le fleuve. Les trappes restent fermées pendant l’application, sauf si un indice oblige à regarder dessous. Le séchage peut demander davantage de patience dans un volume humide. Avant de réserver, prévoyez un endroit à terre pour les habitants, le chien et le chat, le temps que l’air soit renouvelé.',
      '**Dans la pente, la maison a plusieurs portes.** Une habitation du coteau peut toucher la terre sur deux côtés et à deux hauteurs. Plutôt que de raisonner par étage, nous traçons les sorties : porte de la rue, porte du jardin, fenêtre basse où le chat se faufile. Chacune possède son paillasson, son carrelage frais, sa première halte. Un étage sans sortie et sans poils se contente parfois d’une inspection.',
      '**Dans la roche ou contre elle, la fraîcheur dure.** Réserve, atelier, cellier appuyé à la pente : ces pièces changent peu de température. Une puce en cocon peut y attendre des mois. Si un animal y a dormi cet été, ne concluez pas trop vite que l’hiver a réglé la question. Retirez son ancien couchage, éclairez les angles et signalez la pièce, même si vous n’y mettez les pieds qu’une fois par saison.',
      '**Partout, l’animal fait le lien.** Un chat de péniche descend à quai, un chat du coteau se promène sur les murets, un chien fait le tour du confluent. Aucun ne lit les limites de propriété. Une protection régulière, choisie par le vétérinaire, vaut pour les uns comme pour les autres. Et sans animal du tout, il reste d’autres pistes, que nous avons rassemblées dans [puces à la maison sans chien ni chat](/blog/puces-maison-sans-animal).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Conflans-Sainte-Honorine (78700) : quatre temps, à quai comme en ville',
    etapes: [
      { t: 'Décrire le logement', x: 'Maison à demi-niveaux, appartement ou bateau-logement : joignez une photo de chaque espace et de l’accès. Le devis est gratuit. Il commence à **120 € TTC** pour un appartement et se fait sur mesure pour une maison ou une péniche. Les critères sont exposés dans [notre grille pour les puces](/tarifs/puces).' },
      { t: 'Chercher les haltes de l’animal', x: 'Poils, taches sombres, creux dans un coussin : nous relevons les couchages déclarés et les autres. L’inspection comprend les sorties secondaires, les réserves accessibles et le dessous des banquettes. Des crottes ou un nid de rongeur modifient le programme.' },
      { t: 'Traiter ce qui nourrit le foyer', x: 'Les sols, joints, plinthes et tapis concernés reçoivent un produit professionnel avec **régulateur de croissance**. Matelas de couchette, coussins et fauteuils passent à la vapeur sèche. Les habitants et les animaux attendent dehors ; le technicien aère avec vous avant le retour.' },
      { t: 'Accompagner la fin du cycle', x: 'Pendant deux semaines environ, des cocons s’ouvrent encore. Aspirez tous les jours ou tous les deux jours, marches comprises, et videz le bac hors du logement. Un second passage reste possible si besoin. L’attestation vous est remise à la fin de la visite.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Conflans-Sainte-Honorine (78700) : cinq cas types entre Seine et plateau',
    cas: [
      { t: 'La chienne du bord et la banquette à coffre', x: 'Situation type d’une péniche habitée : la chienne dort sur la banquette du salon, dont le coffre contient les plaids d’hiver. Les piqûres commencent quand on les ressort. Les plaids partent en machine, à 60 °C si possible, le coffre est vidé et aspiré, la banquette passe à la vapeur. Nous traitons ensuite toute la longueur habitable.' },
      { t: 'La maison à deux entrées', x: 'Le chat sort par le jardin du haut, le chien par la rue du bas. Chacun a son panier, et chaque habitant accuse l’animal de l’autre. Dans ce cas type, les deux sont peignés, les deux voient le vétérinaire, les deux niveaux sont inspectés. La querelle s’arrête en même temps que les piqûres.' },
      { t: 'L’atelier au pied du mur', x: 'On y bricole le samedi, un chat inconnu y dort le reste de la semaine. Rien n’entre dans la maison, sauf les bas de pantalon du bricoleur. L’atelier se traite pour lui-même après avoir retiré les chiffons et l’ancien carton. La chatière improvisée se ferme quand on s’est assuré que l’animal est dehors.' },
      { t: 'La maison de quai après une crue', x: 'Imaginons un rez-de-chaussée vidé, séché, puis remeublé avec des dons. Un canapé offert arrive avec ses passagères. L’eau n’a pas apporté les puces, le textile si. Nous inspectons les meubles reçus, traitons les assises et le sol, et conseillons d’attendre que les murs soient secs avant de reposer un tapis.' },
      { t: 'La location près de la gare', x: 'Studio loué meublé, libre depuis deux mois, piqûres dès le premier soir. Le locataire n’a ni animal ni tapis à lui. Tout oriente vers le mobilier et le passé du logement. Il écrit au propriétaire avant de déballer. Le traitement couvre le sommier, le fauteuil et l’ensemble du sol, puis l’on aspire pendant la quinzaine.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Conflans-Sainte-Honorine : propriétaire, locataire ou habitant à bord, à qui revient la dépense ?',
    paras: [
      'Avec **9 118** ménages propriétaires (Insee), la situation la plus simple est ici la plus répandue : celui qui possède sa maison organise et règle le traitement. Une dépendance ou une terrasse suit le même régime. Si la source se trouve chez un voisin, parlez-lui avant d’écrire : un chat errant nourri des deux côtés d’un muret n’appartient parfois à personne.',
      'Les **5 566** ménages locataires s’appuient sur l’article 6 de la loi du 6 juillet 1989, qui exige un logement exempt d’infestation d’espèces nuisibles et de parasites lors de la remise des clés. Datez vos constats, prenez des photos et demandez une réponse écrite. Un foyer né après l’arrivée de votre propre animal vous incombe en principe. Pour les parties communes d’un immeuble, adressez-vous au syndic ou au bailleur.',
      'À bord, tout dépend de votre titre d’occupation : propriétaire du bateau, vous commandez l’intervention ; occupant d’un bateau loué, relisez votre contrat et prévenez son propriétaire par écrit avant de décider. En cas de doute sur vos droits, l’ADIL vous renseigne gratuitement. L’article [location et copropriété : qui règle les nuisibles](/blog/nuisibles-location-copropriete-qui-paie) complète ces repères pour les logements à terre.',
    ],
  },
  faq: [
    { q: 'Traitez-vous les puces dans une péniche habitée à Conflans ?', a: 'Oui, les péniches habitées font partie des logements que nous traitons. Décrivez l’accès, la surface et les matériaux au sol. Nous adaptons la préparation, le choix des surfaces et le temps d’aération, puis nous établissons un devis gratuit.' },
    { q: 'Combien de temps faut-il quitter la péniche pendant le traitement ?', a: 'Le technicien fixe la durée sur place, selon le séchage et le renouvellement de l’air. Un volume long et peu ouvert peut réclamer davantage de temps qu’un appartement traversant. Organisez-vous pour passer ce moment à terre, avec les animaux, et gardez avec vous les affaires utiles.' },
    { q: 'L’humidité du fleuve attire-t-elle les puces ?', a: 'Non, elle ne les attire pas, mais elle peut aider les jeunes stades à survivre. Il faut d’abord un animal ou un objet pour les apporter. Aérez, chauffez régulièrement et ne laissez pas de tissu au contact d’un plancher humide : vous retirez ainsi une partie de leur confort.' },
    { q: 'Le chat du bateau d’à côté monte à bord : que faire ?', a: 'Parlez-en à vos voisins et demandez si l’animal est protégé. Retirez les coussins laissés sur le pont, où il aime se coucher. S’il n’a pas de maître connu, signalez-le à la mairie plutôt que de le nourrir. Votre propre animal doit rester à jour chez son vétérinaire.' },
    { q: 'Notre maison du coteau a trois niveaux : seront-ils tous traités ?', a: 'Seulement ceux que l’inspection désigne, avec les escaliers qui les relient. Un étage où l’animal ne va jamais peut se contenter d’un contrôle. À l’inverse, une petite réserve en bas de la pente compte pour un vrai couchage si le chien y passe ses étés.' },
    { q: 'La cave creusée dans le calcaire peut-elle garder des puces tout l’hiver ?', a: 'Oui, à condition qu’un animal ou un rongeur y ait séjourné. Une puce déjà formée peut rester jusqu’à douze mois dans son cocon quand il fait frais. Une cave vide de tout hôte et de tout textile n’a, en revanche, aucune raison d’en produire. Éclairez-la avant de vous inquiéter.' },
    { q: 'Après une crue, faut-il craindre une arrivée de puces ?', a: 'Pas du fait de l’eau. Surveillez plutôt les rongeurs déplacés, les meubles prêtés et les tapis remis trop tôt sur un sol encore humide. Si des piqûres apparaissent pendant le nettoyage, notez dans quelle pièce et photographiez les traces. Nous distinguerons les puces des autres nuisibles.' },
    { q: 'Mon chien court sur les berges de Seine et d’Oise : comment le protéger ?', a: 'En suivant toute l’année le programme de son vétérinaire. Après la promenade, séchez-le, brossez-le sur le quai ou dans la cour, et regardez la peau du ventre. Les herbes ombragées conviennent mieux aux jeunes puces que les pelouses rases. Le couchage reste ensuite le meilleur témoin : retournez-le une fois par semaine.' },
    { q: 'Les rats du quai peuvent-ils apporter des puces chez moi ?', a: 'Oui, les rongeurs font partie des porteurs possibles. Leur présence ne prouve pas pour autant l’origine de vos piqûres. Cherchez crottes, passages et bruits, et gardez les déchets dans des bacs fermés. Si les deux nuisibles sont là, nous traitons l’un et l’autre. Pour les plus petits, voir [souris à Conflans-Sainte-Honorine](/souris/conflans-sainte-honorine).' },
    { q: 'Comment différencier la puce du moustique quand on vit près de l’eau ?', a: 'Par la forme des marques et par le moment. Le moustique laisse des boutons isolés sur la peau découverte ; la puce, des groupes au bas des jambes, même l’hiver. Enfilez des chaussettes claires et marchez sur le tapis : une puce s’y verra. Le tableau [moustique, puce, punaise](/blog/piqures-punaise-puce-ou-moustique-difference) vous aide à trancher.' },
    { q: 'Quel est le prix d’un traitement anti-puces à Conflans-Sainte-Honorine ?', a: 'Pour un appartement, il débute à **120 € TTC**. Pour une maison à plusieurs niveaux ou une péniche habitée, nous établissons un devis gratuit après avoir vu les photos. Surface, textiles, accès et encombrement expliquent les écarts.' },
    { q: 'Le bois du plancher peut-il être abîmé par le traitement ?', a: 'Signalez-nous un bois brut, ciré, verni ou ancien, et nous adapterons l’application. Le traitement vise les joints et les bords, sans détremper les lames. La vapeur sèche, réservée aux textiles, n’est pas promenée sur un parquet fragile.' },
    { q: 'Que faire des cordages, bâches et coussins de pont ?', a: 'Triez-les selon l’usage qu’en fait l’animal. Un coussin où dort le chat se lave ou se jette ; un cordage suspendu, sans poils ni poussière, peut rester. Évitez de tout rentrer au salon pour la visite. Rassemblez les pièces douteuses à un même endroit, à montrer au technicien.' },
    { q: 'Un diffuseur ou un fumigène conviendrait-il à un petit volume comme un bateau ?', a: 'Non. Les fumigènes ne sont pas recommandés contre les puces, selon l’université du Kentucky, et un espace réduit ne change rien aux cocons abrités dans les joints. Vous respireriez un produit mal employé, dans un lieu qui s’aère peu. Aspirez et appelez-nous.' },
    { q: 'Un traitement en urgence est-il possible le week-end sur les quais ?', a: 'Oui, nous travaillons sept jours sur sept, et le soir. Pour une **urgence**, donnez le nom du quai, l’endroit où stationner et un numéro joignable. Précisez aussi s’il y a des enfants ou une personne à mobilité réduite, afin que la sortie du logement soit organisée avant notre arrivée.' },
    { q: 'Les puces peuvent-elles tomber avec les poils dans la machine à laver ?', a: 'Oui, et un lavage à 60 °C convient très bien au couchage de l’animal. Secouez le moins possible avant de remplir le tambour. Nettoyez ensuite le filtre et le joint, où les poils s’accumulent. Séchez complètement : un coussin rangé humide dans un coffre redevient accueillant.' },
    { q: 'Combien de semaines avant de retrouver un logement tranquille ?', a: 'Les deux premières voient encore sortir des puces, c’est attendu. Les suivantes doivent être de plus en plus calmes. Après quatre semaines d’activité persistante, un nouveau traitement peut être nécessaire. Dans une pièce très fraîche, passez régulièrement : le mouvement aide à épuiser les cocons.' },
    { q: 'Y a-t-il un danger pour la santé des animaux du bord ou du jardin ?', a: 'Les puces provoquent des démangeaisons et peuvent transmettre le ténia Dipylidium caninum à l’animal qui en avale une ; chez l’enfant, cela reste rare. Un poil terne, une plaie de grattage ou un chaton affaibli justifient une visite rapide chez le vétérinaire. Nous nous occupons, nous, de l’habitat.' },
    { q: 'Peut-on demander un exterminateur discret dans une petite rue du bourg ?', a: 'Oui, avec un véhicule banalisé, à signaler lors de la prise de rendez-vous. L’**exterminateur** se gare où la rue le permet et porte son matériel jusqu’à l’entrée choisie. L’attestation vous est remise directement ; libre à vous de prévenir les voisins.' },
    { q: 'Quels secteurs desservez-vous autour du confluent ?', a: 'Herblay-sur-Seine, Andrésy, Éragny-sur-Oise et les autres communes des deux rives. Conflans se trouve à la limite du Val-d’Oise : la page [puces dans le Val-d’Oise](/puces/val-d-oise) couvre ce côté, celle des [Yvelines](/puces/yvelines) couvre l’autre. En descendant la Seine, voyez aussi [puces à Poissy](/puces/poissy).' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_C, INSEE, WIKI_FELIS, UC_IPM_PUCES, NPIC_PUCES, KENTUCKY_602, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Conflans-Sainte-Honorine : maison, appartement ou péniche, les points communs',
      points: [
        '**Porteur** : le chien, le chat, un rongeur ou un textile venu d’ailleurs, jamais le fleuve lui-même.',
        '**Cachettes** : joints de plancher, envers des nattes, coffres de banquette, réserves fraîches.',
        '**Premier soin** : le vétérinaire pour l’animal, l’aspirateur et le lavage à 60 °C pour son couchage.',
        '**Notre part** : inspection, produit professionnel à régulateur de croissance, vapeur sèche.',
        '**À bord** : une préparation adaptée, et personne dans la péniche pendant le traitement.',
        '**Tarif** : appartement dès 120 € TTC ; maison et péniche habitée sur devis gratuit.',
        '**Garantie** : un an, après une quinzaine de jours où quelques puces peuvent encore émerger.',
      ],
    },
    barometre: 'Le recensement distingue maisons, appartements et « autres logements », sans dire lesquels ont un animal ou des puces. Nous l’utilisons pour décrire Conflans, pas pour mesurer un risque. Les données sur l’insecte viennent des publications citées sous l’article.',
    interventionNote: 'Le déroulé complet, valable dans toute l’Île-de-France, est présenté sur [éliminer les puces avec un professionnel](/services/puces). Un doute sur l’insecte trouvé sur le pont ou dans l’escalier ? Essayez [quel est ce nuisible ?](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Conflans-Sainte-Honorine : choisir l’outil selon le support',
      intro: 'Pierre, bois, toile, mousse : en quelques mètres, un logement conflanais peut réunir des supports très différents. Notre traitement s’ajuste à chacun.',
      items: [
        { t: 'Plancher et trappes', x: 'Aspiration des joints au suceur étroit, application le long des lames et du cadre des trappes. Rien n’est versé dessous. Un indice de rongeur sous le plancher se vérifie à part.' },
        { t: 'Pierre et carrelage froid', x: 'La surface lisse n’arrête pas les puces, elle déplace leurs œufs vers les bords. Nous insistons sur les pieds de mur, les seuils et les marches usées, après dépoussiérage.' },
        { t: 'Banquettes, couchettes, fauteuils', x: 'Vapeur sèche sur les coutures, coffres vidés, dessous de matelas aspiré. Laissez les assises relevées jusqu’à séchage complet.' },
        { t: 'Nattes et tapis', x: 'Envers d’abord, endroit ensuite. Un tapis de corde ou de coco usé garde la poussière ; s’il a servi de lit à l’animal, le remplacer est parfois plus raisonnable.' },
        { t: 'Le pelage', x: 'Il ne nous appartient pas. Le vétérinaire traite le chien, le chat ou le furet, au moment où nous traitons son environnement.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation habituée aux logements qui ne se ressemblent pas',
      items: [
        { t: 'La péniche n’est pas une exception', x: 'Nous la considérons comme une habitation, avec des questions d’accès et d’aération réglées avant le rendez-vous.' },
        { t: 'Des maisons lues par leurs sorties', x: 'Sur le coteau, compter les étages ne suffit pas. Nous regardons où l’animal entre, s’arrête et dort.' },
        { t: 'Un traitement mesuré', x: 'Les pièces sans indice sont contrôlées, le traitement va aux autres. Nous vous expliquons pourquoi une zone est traitée et pourquoi une autre ne l’est pas.' },
        { t: 'Des professionnels certifiés', x: 'Le Certibiocide de nos techniciens atteste leur formation à l’usage des biocides. Près de l’eau, cette rigueur a toute son importance.' },
        { t: 'Rongeurs et insectes, un seul appel', x: 'Quand les puces viennent d’un nid de rats ou de souris, la même équipe traite la cause et la conséquence.' },
        { t: 'Un devis avant la visite', x: 'Il est gratuit, détaillé, et vous le recevez à partir de vos photos. Aucun travail ne commence sans votre accord.' },
      ],
    },
    attente: {
      titre: 'Avant le rendez-vous à Conflans-Sainte-Honorine : préparer la maison ou le bateau',
      faire: [
        'Vérifier l’**accès** : code, portillon du jardin, passerelle stable, place pour décharger.',
        'Ouvrir et vider les **coffres bas** où l’animal pourrait s’être glissé.',
        'Aspirer les **marches une à une**, du haut vers le bas, puis les joints du plancher.',
        'Laver plaids et housses, puis les garder **au sec dans un sac propre**.',
        'Réserver un **lieu à terre ou chez un proche** pour les habitants et les animaux.',
      ],
      eviter: [
        'Secouer le **tapis du chat par-dessus le quai** ou le balcon.',
        'Rincer un **produit insecticide** vers la Seine, l’Oise ou un caniveau.',
        'Relever les **lames d’un plancher ancien** pour chercher des cocons.',
        'Chauffer à fond la réserve ou la péniche en espérant **dessécher les puces**.',
        'Attraper à mains nues un **chat inconnu** réfugié dans l’atelier.',
      ],
      note: 'Vous retrouvez un bateau ou une maison après une longue absence ? Lisez [puces et logement fermé](/blog/puces-retour-de-vacances-logement-vide) avant de défaire vos sacs, et marchez d’abord dans chaque pièce en chaussures fermées.',
    },
    tarifsIntro: 'Le devis dépend du logement réel : nombre de niveaux touchés, longueur habitable d’une péniche, tapis, banquettes, accès. Une grande maison dont seules deux pièces sont concernées ne se chiffre pas comme une maison entière. La demande est gratuite et se fait sur photos.',
    garantie: {
      titre: 'Puces de nouveau visibles à Conflans-Sainte-Honorine : attendre, vérifier ou nous rappeler',
      paras: [
        '**Attendre**, si le traitement date de moins de deux semaines et que les apparitions s’espacent. **Vérifier**, si elles se concentrent dans un seul endroit : un coffre oublié, un plaid non lavé, une chatière ouverte sur un animal étranger. Dans les pièces fraîches, passez l’aspirateur même si personne n’y vit, pour encourager les dernières sorties.',
        '**Nous rappeler**, si l’activité se maintient au bout de **quatre semaines** ou si elle gagne une autre pièce. La garantie d’un an couvre notre retour et, si besoin, un nouveau traitement. Ayez sous la main la date du dernier soin de l’animal et la liste des pièces concernées, nous gagnerons du temps ensemble.',
      ],
    },
    pros: {
      titre: 'Puces chez les professionnels de Conflans-Sainte-Honorine : copropriétés, hôtel, bureaux et foyers',
      intro: 'La commune compte des commerces dans le centre ancien, des zones d’activité au nord et un hôtel de **51 chambres** (Insee). Chaque site reçoit un devis établi d’après ses surfaces et ses horaires.',
      items: [
        { t: 'Copropriétés', x: 'Garages en pente, caves, locaux à vélos : nous vérifions si un animal y dort ou si des rongeurs y passent. L’intervention est demandée par le syndic, qui reçoit l’attestation.' },
        { t: 'Hôtel et restaurants', x: 'Moquettes, banquettes, terrasses où les chiens sont acceptés : la recherche commence là où ils se couchent. Le traitement a lieu hors de la présence des clients.' },
        { t: 'Bureaux et commerces', x: 'Un tapis d’entrée, un fauteuil d’attente et une réserve suffisent parfois à résumer le problème. Nous intervenons avant l’ouverture ou après la fermeture.' },
        { t: 'Foyers et Ehpad', x: 'Une chambre avec animal de compagnie ou une visite régulière peut expliquer des piqûres. L’équipe organise le déplacement du résident ; nous traitons la chambre et contrôlons les espaces proches.' },
      ],
    },
    prevention: {
      titre: 'Vivre au bord de l’eau ou sur le coteau sans puces : cinq réflexes conflanais',
      items: [
        { t: 'Une serviette à l’entrée, une brosse dehors', x: 'Le chien rentre sec et brossé. Sur un bateau, la brosse se range près de la passerelle ; en ville, près de la porte du jardin.' },
        { t: 'Des coffres aérés', x: 'Videz-les à chaque changement de saison. Un textile rangé propre et sec, dans une housse, n’abrite rien.' },
        { t: 'Des sorties connues', x: 'Vous savez par où passe votre chat ? Alors un inconnu qui emprunte le même chemin se remarque vite. Une chatière sélective peut aider.' },
        { t: 'Des pièces fraîches sans couchage', x: 'Atelier, réserve, cellier : retirez-en couvertures et cartons mous. Si le chien y passe l’été, choisissez un lit de camp lavable.' },
        { t: 'Un soin suivi toute l’année', x: 'Une cabine ou un salon chauffé permet aux puces de continuer en hiver. Demandez au vétérinaire comment couvrir aussi les mois froids.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Conflans-Sainte-Honorine (78700) : à terre ou à bord, les premiers gestes',
      paras: [
        'Choisissez un espace de repli, le plus lisse et le plus facile à aspirer : cuisine, salle d’eau, timonerie. Installez-y des chaises, pas des coussins. Aspirez les couchages avant la nuit, enfermez les plaids de l’animal dans un sac et gardez vos chaussures. Une gêne respiratoire ou un gonflement du visage après une piqûre impose d’appeler le 15.',
        'Joignez-nous au **07 68 07 72 19**, par téléphone ou sur WhatsApp, tous les jours. Dites « maison », « appartement » ou « péniche » dès la première phrase : l’exterminateur prépare le matériel et les consignes qui correspondent. Vous recevez un prix, un rendez-vous, et une courte liste de choses à faire en l’attendant.',
      ],
    },
    mairieNote: 'La mairie de Conflans-Sainte-Honorine reçoit les signalements d’animaux errants et de rongeurs sur les quais et les espaces publics. À l’intérieur d’une maison ou d’une péniche, la demande d’intervention revient au propriétaire ou à l’occupant.',
  },
}

export default fiche
