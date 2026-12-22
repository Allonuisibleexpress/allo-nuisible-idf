// Puces à Pontault-Combault : page refondue sur le modèle de Créteil (22/12/2026).
// Faits sur la ville : infos.py (Insee : 39 096 habitants, 13,57 km², 2 880 hab/km²) ; extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/pontault-combault.txt et article complet (maquettes/outils/villes/pontault-combault/wiki.txt) :
// sud-est de Paris, 11 km du bois de Vincennes, communes limitrophes, Morbras (17,28 km, affluent de la Marne), ru de la Longuiolle,
// 4,31 km de cours d’eau, ZNIEFF (mares, bois), occupation des sols 2018 (46,6 % urbanisé, 25,4 % de forêts, 10,9 % de terres arables),
// forêt Notre-Dame au sud et bout du bois Saint-Martin au nord-ouest, logements 2020 (15 549 ; 50,9 % de maisons, 48,6 %
// d’appartements, 4,7 % de vacants ; 60 % de propriétaires), gare d’Émerainville - Pontault-Combault (RER E), Francilienne,
// toponymie (Pontault : petit pont sur le ru de Morbras ; Combault : « vallée »), fusion de 1839, premiers lotissements en 1904
// face à la gare, Val du Muguet et Bouquet de Pontault, viabilisation dans les années 1950, immeubles de la fin des années 1960
// le long de l’avenue du Pré-Saint-Martin, château de Combault devenu hôtel de ville, église Saint-Denis.
// Gare, Morbras, lac du Coq, avenue à haute haie de laurier, ancien réservoir de Combault : descriptions des photos.
// Limitrophes (article de la commune) : La Queue-en-Brie et Le Plessis-Trévise (pages puces) ; Émerainville, Roissy-en-Brie,
// Ozoir-la-Ferrière, Lésigny, Noisy-le-Grand (sans page puces). Page département : /puces/seine-et-marne (infos.py).
// Écartés : rang de population dans le département (palmarès), personnes, association et bailleur nommés, fête et chiffres de
// affluence, liste des quartiers marquée « référence nécessaire » (seuls Val du Muguet et Bouquet de Pontault, cités dans
// l’histoire sourcée, sont repris), revenus, temps de trajet en RER, établissements nommés, période d’après-guerre.
// Photos : 5 jamais utilisées sur la page chenilles de la ville ; aucun doublon de fichier Commons (saint-denis et
// saint-denis-clocher, vue-2024 et vue-aerienne partagent un fichier et sont écartées).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('77373', 'Pontault-Combault')
const WIKI = wiki('Pontault-Combault', 'Morbras et ru de la Longuiolle, espaces protégés, part des forêts, parc de logements en 2020, desserte ferroviaire, étymologie, fusion de 1839, lotissements du XXe siècle')

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Pavillon des années de lotissement avec chien et jardin, appartement d’une résidence où l’on vient d’emménager, maison près des bois où le chat chasse la nuit : à Pontault-Combault, ville partagée presque à parts égales entre maisons et immeubles, les puces ne prennent jamais le même chemin. Nous partons de votre situation pour bâtir le traitement, pièce par pièce.',
  societe: {
    titre: 'Société de désinsectisation à Pontault-Combault (77340) : des puces entre lotissements, immeubles et forêts',
    paras: [
      'Pipette appliquée sur la nuque du chat, accalmie d’une semaine, puis retour des démangeaisons : l’histoire se répète chez bien des foyers. Ce scénario a une explication arithmétique : le pelage ne loge qu’une infime minorité de l’infestation, autour de **5 %**, quand les **95 %** restants occupent planchers et étoffes, encore à l’état d’œuf, de larve ou de nymphe. C’est ce stock dissimulé que traque notre **société de désinsectisation**, le vétérinaire restant seul juge du soin de l’animal.',
      'Pontault-Combault rassemble **39 096 habitants** sur **13,57 km²** (Insee), en Seine-et-Marne, à 11 km du bois de Vincennes. L’article Wikipédia de la commune y décrit une ville presque entièrement urbanisée, mais encore couverte de forêt pour un quart de sa surface, arrosée par le **Morbras** et son affluent le ru de la Longuiolle. En 2020, ses logements se partageaient entre **50,9 % de maisons** et **48,6 % d’appartements** : deux mondes, deux manières d’attraper des puces.',
      'Nos techniciens **Certibiocide** font la route depuis **Saint-Maurice**, dans le Val-de-Marne voisin, pour un traitement en semaine, le week-end ou après le travail. Si une souris ou un rat a introduit les puces, le relais passe par la [dératisation à Pontault-Combault](/deratisation/pontault-combault) ou par la page [souris à Pontault-Combault](/souris/pontault-combault). Des boutons rangés en ligne sur les avant-bras ou le cou orientent plutôt vers les [punaises de lit à Pontault-Combault](/punaises-de-lit/pontault-combault).',
    ],
  },
  chiffres: [
    { valeur: '25,4 %', texte: 'du territoire de Pontault-Combault était couvert de forêts en 2018 (Wikipédia) : lisières, mares et sous-bois hébergent la petite faune qui transporte des puces.', source: WIKI },
    { valeur: '48,6 %', texte: 'd’appartements dans le parc pontellois de 2020, face à 50,9 % de maisons (Wikipédia, données Insee) : caves et parties communes d’un côté, jardins et abris de l’autre.', source: WIKI },
    { valeur: '2 880 hab/km²', texte: 'en moyenne sur la commune (39 096 habitants pour 13,57 km², Insee), une moyenne qui mêle quartiers denses et grands espaces boisés.', source: GEO },
    { valeur: '35 %', texte: 'd’une colonie de puces se compose de larves, sans pattes, qui vivent au sol et jamais sur l’animal : ce sont elles que vise d’abord un traitement des revêtements.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Pontault-Combault : gare, avenues de pavillons, Morbras, Combault et lac du Coq',
    intro: 'Deux villages, Pontault et Combault, fusionnés en **1839**, puis gagnés par les lotissements dès le début du XXe siècle : voilà, selon Wikipédia, l’origine de la ville actuelle. Entre la gare, les quartiers pavillonnaires, le ruisseau et les espaces boisés, les situations d’infestation diffèrent. Cinq lieux photographiés, cinq façons pour les puces de s’inviter.',
    zones: [
      {
        nom: 'Autour de la gare d’Émerainville - Pontault-Combault',
        texte: 'Les tout premiers lotissements de la commune datent de **1904**, sur des terrains vendus face à la gare, rapporte Wikipédia. Aujourd’hui desservie par le **RER E**, cette gare relie la ville à Nanterre d’un côté, à Tournan de l’autre. Dans les logements proches, les occupants se succèdent : un ancien occupant part avec son chat, l’appartement ou la maison reste vide quelques semaines, et les cocons patientent dans la moquette jusqu’à ce que le nouvel arrivant franchisse le seuil.',
        photo: photoVille('pontault-combault', 'gare.jpg', 'Le bâtiment voyageurs de la gare d’Émerainville-Pontault-Combault', 'La **gare d’Émerainville - Pontault-Combault** : dans un logement qui change d’occupant, les puces de l’ancien chat peuvent attendre le suivant.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_%C3%89merainville_Pontault_Combault_-_Pontault-Combault_(FR77)_-_2025-04-10_-_1.jpg'),
      },
      {
        nom: 'Les avenues pavillonnaires et leurs haies de laurier',
        texte: 'Entre les deux guerres, des lotissements comme le **Val du Muguet** ou le **Bouquet de Pontault** ont donné à la commune son visage de banlieue pavillonnaire ; Wikipédia précise qu’il a fallu attendre les années 1950 pour qu’ils soient vraiment raccordés à l’eau et aux égouts. Sur cette avenue, une haie de laurier haute comme un mur longe le trottoir. Derrière ces écrans persistants, l’ombre est permanente : les chats y dorment, les œufs y tombent, et le chien de la famille les rapporte sur le canapé.',
        photo: photoVille('pontault-combault', 'avenue-haies.jpg', 'Avenue à terre-plein planté, longée par une très haute haie de laurier, à Pontault-Combault', 'Une **avenue bordée de lauriers** : sous ces écrans persistants, l’ombre ne se lève jamais, et les larves de puces y prospèrent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Caminha_-_Pontault-Combault_(FR77)_-_2023-08-10_-_3.jpg'),
      },
      {
        nom: 'Le Morbras, le ruisseau qui a nommé Pontault',
        texte: 'Le nom de Pontault viendrait d’un dérivé roman de « pont », un petit ouvrage qui enjambait sans doute le **ru de Morbras**, explique Wikipédia. Long de 17,28 km, ce cours d’eau rejoint la Marne ; lui, le ru de la Longuiolle et deux fossés totalisent 4,31 km de lits sur le territoire. Sur ses berges, la végétation garde l’ombre et l’humidité. Rongeurs et petits mammifères y circulent, et la faune sauvage fait partie des porteurs de puces reconnus par le NPIC : une raison de brosser le chien après la balade.',
        photo: photoVille('pontault-combault', 'morbras-berges.jpg', 'Le Morbras ombragé par la végétation de ses berges à Pontault-Combault', 'Le **Morbras** à l’ombre de ses berges : fraîcheur et humidité gardent en vie les larves de puces laissées par la petite faune.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Morbras_-_Pontault-Combault_%28FR77%29_-_2023-09-30_-_2.jpg'),
      },
      {
        nom: 'Côté Combault : réservoir de pierre et maisons d’autrefois',
        texte: 'Combault tirerait son nom du gaulois latinisé « cumba », la vallée. Son **château** sert aujourd’hui d’hôtel de ville, et l’**ancien réservoir**, tour ronde de pierre coiffée de bois, rappelle le passé de Combault. Dans les maisons anciennes de la commune, on peut encore trouver planchers, escaliers de bois et caves ; des lattes disjointes retiennent la poussière dont se nourrissent les larves, et un sous-sol où passe un rongeur peut alimenter tout le rez-de-chaussée.',
        photo: photoVille('pontault-combault', 'reservoir.jpg', 'L’ancien réservoir de Combault, tour ronde en pierre coiffée de bois, à Pontault-Combault', 'L’**ancien réservoir de Combault**, vestige du village : planchers et sous-sols des vieilles maisons conviennent aux larves de puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancien_R%C3%A9servoir_Combault_-_Pontault-Combault_%28FR77%29_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Le lac du Coq, les mares et les bois',
        texte: 'Un quart de la commune est boisé, d’après Wikipédia : une partie de la **forêt Notre-Dame** au sud, un morceau du **bois Saint-Martin** au nord-ouest, et plusieurs espaces inventoriés pour leur intérêt faunistique et floristique, dont des mares. Le **lac du Coq**, entouré de prairies, appartient à ce paysage. Sur les prés fauchés, en pleine lumière, les jeunes puces se dessèchent ; lisières, fourrés et talus humides, eux, les abritent. La petite faune s’y réfugie, et les chats qui chassent en bordure ramènent leurs parasites au logis.',
        photo: photoVille('pontault-combault', 'lac-du-coq.jpg', 'Le lac du Coq et ses prairies à Pontault-Combault', 'Le **lac du Coq** et ses prairies : la prairie ensoleillée gêne les puces, les lisières ombragées un peu plus loin les abritent.', 'Romain.D.C', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Lac_du_coq_-_panoramio.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Pontault-Combault : les quatre visages de l’infestation',
    intro: 'Les démangeaisons arrivent les premières, l’insecte se cache. Ces quatre images servent de grille de lecture ; un cliché transmis sur WhatsApp lèvera ensuite le dernier doute, sans frais, avant tout traitement.',
    items: [
      {
        nom: 'L’adulte, sauteur couleur châtaigne',
        texte: 'Un à trois millimètres, teinte marron foncé, pas d’ailes : la puce adulte a un corps **compressé latéralement** qui se glisse dans la fourrure comme une écharde. Ses pattes arrière la catapultent à **18 cm** en hauteur, **33 cm** en longueur. Chiens et chats confondus, la puce du chat représente plus de **90 %** des individus récoltés sur l’animal. Comme ces adultes ne comptent que pour **5 %** de l’ensemble, deux ou trois aperçues sur la couette laissent supposer une réserve bien plus vaste au sol.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** adulte : la même espèce saute dans un pavillon du Val du Muguet et dans un deux-pièces près de la gare.' },
      },
      {
        nom: 'La larve, asticot pâle du tapis',
        texte: 'Blanchâtre, fine, **dépourvue de pattes**, la larve rampe à l’écart de la lumière et ne s’aventure jamais dans le pelage. Elle se nourrit de débris là où ils s’accumulent : fibres de moquette, joints du plancher, fond de corbeille. Elle représente **35 %** de la colonie et tient tête à l’aspirateur : l’appareil ramasse à peu près **90 % des œufs** d’une moquette, mais **15 à 27 %** des larves au mieux. Notre traitement des revêtements comble cette lacune.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce**, hôte discret des moquettes pontelloises et du dessous des corbeilles.' },
      },
      {
        nom: 'Le cocon, coque camouflée',
        texte: 'Parvenue au terme de sa croissance, la larve tisse une enveloppe gluante qui se pare aussitôt de poussière ; impossible de la distinguer d’une saleté au pied d’un meuble ou dans l’angle d’un placard. À l’intérieur, l’adulte déjà formé peut temporiser une année (**12 mois**) quand la pièce reste fraîche, puis surgir dès qu’une présence se manifeste. Résultat : des puces se montrent encore environ **deux semaines** après une pulvérisation associant régulateur de croissance et insecticide.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** contre la plinthe : dans un logement pontellois vacant, ils guettent le prochain locataire.' },
      },
      {
        nom: 'Les boutons, au niveau des chevilles',
        texte: 'Trois ou quatre papules rouges serrées, qui démangent à n’en plus finir, aux chevilles, parfois au mollet : l’insecte frappe depuis le sol, dans la limite de son bond. La piqûre de moustique, isolée et gonflée, se place n’importe où ; celle de la punaise de lit s’aligne sur le haut du corps. Notre article [puce, punaise ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) aide à faire la différence. Peau qui s’infecte ou réaction vive : direction le pharmacien ou le médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en petit groupe : la portée du saut les cantonne au bas des jambes.' },
      },
    ],
  },
  local: {
    titre: 'Pontault-Combault au quotidien : emménagements, jardins, bois et caves',
    paras: [
      'Premier scénario, l’emménagement. Plus de quinze mille logements recensés en 2020, une gare de RER : la commune voit circuler des cartons toute l’année. Un précédent locataire avait un chien, le logement est resté vacant (c’était le cas de 4,7 % des logements en 2020, selon Wikipédia), et les cocons ont patienté dans la moquette : d’après l’université du Kentucky, sans occupants, l’émergence des adultes peut être reportée jusqu’à l’arrivée de quelqu’un. Gardez des photos datées des boutons et écrivez au propriétaire dans la semaine.',
      'Deuxième scénario, le jardin pavillonnaire. Haies persistantes, abris, terrasses sur plots : voilà des coins d’ombre où les chats du voisinage viennent dormir. Le soleil grille les jeunes puces, l’ombre humide les conserve. Le chien qui s’allonge sous la haie rentre avec des passagers clandestins, et le salon se peuple en quelques semaines. Tailler bas, dégager les dessous de terrasse, rentrer les coussins de jardin : ces gestes ferment les nurseries.',
      'Troisième scénario, la lisière. Une maison qui touche la forêt Notre-Dame, un chemin le long du Morbras, une rue proche d’une mare : la petite faune y vit, et les animaux sauvages figure parmi les porteurs de puces (NPIC). Le chat chasseur en rapporte, la souris installée au garage aussi. Dans ce cas, le traitement anti-puces ne tient que si la [dératisation à Pontault-Combault](/deratisation/pontault-combault) supprime la source.',
      'Quatrième scénario, l’immeuble. Les résidences, comme celles élevées à la fin des années 1960 le long de l’avenue du Pré-Saint-Martin, ont leurs caves, leurs locaux à vélos, leurs cours. Un chat errant sous l’escalier de secours, une famille de souris au sous-sol, et les appartements bas se font piquer sans aucun animal domestique. Notre dossier [des puces à la maison sans animal](/blog/puces-maison-sans-animal) explore ces hypothèses ; pour les espaces partagés, c’est au gestionnaire d’agir.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Pontault-Combault (77340) : quatre étapes, du coup de fil au contrôle',
    etapes: [
      { t: 'L’enquête au téléphone', x: 'Un chien, un chat ou un lapin vit-il chez vous ? Êtes-vous arrivé récemment ? Revenez-vous de congés ? Un sofa ou un tapis de seconde main a-t-il franchi la porte ? Vos réponses dessinent le plan d’action. Une image de l’insecte ou des marques confirme la puce et fixe le budget avant tout trajet : **dès 120 € TTC** en appartement ; un pavillon ou une vaste surface donne lieu à un devis sans frais ([tarifs du traitement](/tarifs/puces)).' },
      { t: 'La visite des cachettes', x: 'Notre technicien démarre là où l’animal se couche, puis refait son itinéraire : sofa, tapis, chambres, lattes, plinthes, dessous de lit. Côté pavillon, la visite inclut sous-sol, garage, abri ; côté résidence, l’œil se porte sur les indices de rongeurs près des caves. Sans animal domestique, cette tournée révèle la vraie source, et dans tous les cas les pièces à traiter.' },
      { t: 'La pulvérisation et la vapeur', x: 'Le traitement repose sur un **insecticide professionnel allié à un régulateur de croissance**, appliqué sur les revêtements, les plinthes et le mobilier textile : il tue les puces formées et bloque les plus jeunes en chemin. La **vapeur sèche** assainit sofa, coussins et couchage sans les tremper. Votre vétérinaire, lui, soigne l’animal la même semaine : ce n’est jamais notre rôle.' },
      { t: 'Le suivi de quinzaine', x: 'Deux semaines environ, des puces tardives quittent leurs coques : un passage d’aspirateur quotidien, ou au pire tous les deux jours, les élimine ; rangez la serpillière et videz le réservoir dans la poubelle extérieure. Si l’infestation tient **plus de 4 semaines**, notre **garantie 1 an** prévoit un retour au besoin. Une attestation vous est laissée pour le propriétaire ou la copropriété.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Pontault-Combault (77340) : cinq histoires de la ville',
    cas: [
      { t: 'Les clés à peine remises, des boutons aux chevilles', x: 'Un jeune couple s’installe dans un deux-pièces impeccable à deux pas de la gare, sans animal. Dès la deuxième nuit, les chevilles piquent. Leur prédécesseur vivait avec un chat. Après notre traitement des sols et des textiles, attestation en main, le couple adresse un courrier au bailleur, qui devait livrer un logement indemne de parasites.' },
      { t: 'Le chien qui dort sous les lauriers', x: 'Le chien d’un pavillon passe l’après-midi au frais sous la haie. Sa pipette n’empêche pas les puces de revenir. Le vétérinaire change de protection ; de notre côté, nous traitons la maison et recommandons d’éclaircir le pied de la haie.' },
      { t: 'Le chat qui chasse en bordure du bois', x: 'Une maison adossée aux arbres, un chat qui rôde chaque nuit : ses proies lui transmettent leurs puces. La maison est désinsectisée en lien avec le vétérinaire, et nous vérifions qu’aucun mulot n’a pris ses quartiers au garage ou sous le toit.' },
      { t: 'Un appartement du bas, pas d’animal', x: 'Au rez-de-chaussée d’une résidence, des puces sans chien ni chat. Des crottes de souris près des caves expliquent l’énigme. L’appartement est désinsectisé, et le syndic reçoit nos constats écrits, pour qu’une action contre les [souris à Pontault-Combault](/souris/pontault-combault) suive dans les sous-sols.' },
      { t: 'Retour de vacances au pavillon', x: 'Juillet et août sans personne, le chien chez les grands-parents : le pavillon semble net. Le soir du retour, les boutons s’enchaînent au salon. Les cocons ont senti les pas. Nous traitons chaque pièce que le chien occupait avant le départ, pas seulement la pièce des piqûres.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Pontault-Combault : qui règle la note, du locataire à la copropriété ?',
    paras: [
      'Six habitants sur dix possédaient leur logement en 2020 (Wikipédia) : pour eux, la facture est vite attribuée. Pour les autres, le texte de référence est la loi du 6 juillet 1989 : son article 6 veut un logement **exempt de toute infestation d’espèces nuisibles et parasites**, et la fiche de service-public.fr sur la décence écarte tout animal nuisible. Une infestation qui apparaît dès les premiers jours du bail incombe donc, en principe, au **propriétaire**.',
      'En revanche, des puces venues plus tard avec l’animal du locataire restent d’ordinaire à sa charge. Le cas bascule si l’origine est collective : souris au sous-sol, chats nichés dans un local commun. C’est alors au **syndic** ou au **bailleur** de commander la désinsectisation des parties communes, qui entre dans les **charges récupérables**.',
      'Ne laissez pas traîner : un courrier, des photos datées, une copie conservée. L’attestation que nous laissons précise les pièces traitées et la cause retenue ; pour le détail, lisez notre guide [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel coût pour un traitement des puces à Pontault-Combault ?', a: 'En appartement, le tarif débute à **120 € TTC**. Pour un pavillon, une infestation ancienne ou un local, un devis gratuit vous parvient avant le déplacement ([grille tarifaire](/tarifs/puces)).' },
    { q: 'Un passage en urgence à Pontault-Combault, un soir de semaine ou un dimanche ?', a: 'C’est possible 7j/7, soirées comprises. Bébé piqué, parent fragile, déménagement suspendu : signalez-le d’emblée, l’horaire s’adapte.' },
    { q: 'Emménagement près de la gare, et des piqûres dès la première semaine : coupable, l’ancien locataire ?', a: 'Faute d’animal chez vous, la piste tient la corde : dans un logement inoccupé, l’adulte peut rester dans sa coque tant que personne n’entre (université du Kentucky). Écrivez au bailleur en joignant des photos.' },
    { q: 'Le chien fait la sieste sous la haie de laurier : est-ce de là que viennent ses puces ?', a: 'Très probablement : l’ombre constante d’une haie persistante préserve les jeunes puces, et les chats du quartier s’y reposent. Éclaircissez le pied de la haie, demandez au vétérinaire une protection adaptée, et faites traiter la maison si les puces y sont passées.' },
    { q: 'Maison en bordure de la forêt Notre-Dame : la faune des bois peut-elle nous infester ?', a: 'Rongeurs et animaux sauvages peuvent porter des puces, rappelle le NPIC ; votre chat ou votre chien sert alors de passerelle. Fermez garage et combles aux rongeurs, et maintenez la protection antiparasitaire de votre animal.' },
    { q: 'Rez-de-chaussée en résidence, aucun animal, des puces : quelle démarche ?', a: 'Les suspects habituels sont les souris des caves et les chats errants des cours. Un courrier au gestionnaire s’impose. Nous traitons votre logement et décrivons les indices relevés ; une [dératisation à Pontault-Combault](/deratisation/pontault-combault) des parties communes peut s’imposer.' },
    { q: 'Promenade autour du lac du Coq : le chien en revient-il avec des puces ?', a: 'Les prés en plein soleil leur conviennent mal, puisque la lumière dessèche les jeunes stades ; les lisières, les fourrés et les talus humides sont plus risqués. Brossez le chien au retour pour vérifier.' },
    { q: 'Pavillon ancien du Val du Muguet, parquet d’origine : les larves s’y installent-elles ?', a: 'Oui : les lattes disjointes logent larves et cocons hors de portée de la brosse. Notre traitement suit chaque joint et le bas des plinthes ; après quoi l’embout étroit de l’aspirateur doit parcourir les fentes deux semaines durant.' },
    { q: 'Le sous-sol du pavillon doit-il entrer dans le devis ?', a: 'Pas systématiquement : seulement quand le chien y dort ou que des rongeurs l’occupent. Le technicien le visite et vous conseille. Un sous-sol où logent des souris peut ravitailler en puces tout le rez-de-chaussée.' },
    { q: 'Chat et appartement : soins le même jour ?', a: 'Le mieux est de les rapprocher, à vingt-quatre ou quarante-huit heures près. Le vétérinaire soigne l’animal, nous le logement ; décalés, l’un recontamine l’autre.' },
    { q: 'Avec un bébé, combien de temps rester dehors après la pulvérisation ?', a: 'Quelques heures, jusqu’au séchage complet : l’horaire de retour vous est indiqué sur place. Emmenez l’animal, bâchez l’aquarium, pompe coupée, et ne posez le bébé au sol qu’une fois celui-ci parfaitement sec.' },
    { q: 'Encore des puces dix jours après votre visite : est-ce normal ?', a: 'Oui. D’après l’université de Californie, les coques constituées avant le traitement continuent d’éclore deux semaines environ. Persévérez ; au-delà d’un mois, notre garantie entre en jeu.' },
    { q: 'Une bombe fumigène peut-elle suffire contre les puces ?', a: 'Non : l’université du Kentucky ne la recommande pas, son nuage n’atteignant ni les fentes du plancher, ni le dessous des meubles, ni la trame des tapis, où se développent larves et cocons.' },
    { q: 'Le froid de l’hiver règle-t-il le problème ?', a: 'Pas à l’intérieur. Au jardin, l’hiver ralentit les puces ; dans un logement chauffé, le cycle continue, de 12 à 174 jours suivant chaleur et hygrométrie. Mieux vaut agir dès janvier.' },
    { q: 'Les puces transmettent-elles des parasites intestinaux ?', a: 'Elles peuvent véhiculer le ténia **Dipylidium caninum**, que l’on contracte en avalant une puce porteuse : l’animal en premier lieu, l’enfant plus rarement. Le vétérinaire ou le médecin vous renseignera ; désinsectiser le logement coupe la chaîne.' },
    { q: 'Un canapé de seconde main peut-il cacher des puces ?', a: 'S’il provient d’un foyer avec animal, oui : œufs et cocons se logent dans l’assise et la garniture. Un passage à la vapeur avant de l’installer, puis une surveillance de vos chevilles quelques jours, limitent le risque.' },
    { q: 'Quelles photos joindre à la demande de devis ?', a: 'Un insecte capturé, vos boutons, le panier, le type de sol, la surface : avec ces éléments envoyés sur WhatsApp, ou dictés au **07 68 07 72 19**, le chiffrage arrive vite et gratuitement.' },
    { q: 'Puce ou autre insecte : comment être certain ?', a: 'Marron, plate sur les flancs, de 1 à 3 mm, et capable de bondir : il s’agit bien d’une puce. Pour un autre cas, testez [identifier un nuisible](/identifier-nuisible) ou adressez une image à votre **exterminateur**.' },
    { q: 'Venez-vous aussi dans les villes qui bordent Pontault-Combault ?', a: 'Oui. Parmi les voisines directes, deux disposent d’une page dédiée : [La Queue-en-Brie](/puces/la-queue-en-brie) et [Le Plessis-Trévise](/puces/le-plessis-trevise) ; Émerainville, Roissy-en-Brie, Ozoir-la-Ferrière, Lésigny et Noisy-le-Grand sont desservies sur demande. Pour le département, voyez [puces en Seine-et-Marne](/puces/seine-et-marne).' },
    { q: 'Propriétaire, dois-je faire traiter un logement vacant avant de le relouer ?', a: 'Si le précédent occupant vivait avec un animal, c’est une sage précaution : les coques peuvent attendre l’arrivant suivant. Une intervention avant l’état des lieux d’entrée, justificatif à l’appui, prévient tout litige.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Puces à Pontault-Combault (77340) : sept repères avant d’agir',
      points: [
        '**Prix** : 120 € TTC minimum en appartement ; pavillon sur devis sans frais ([tarifs](/tarifs/puces)).',
        '**Cibler l’habitat** : sols et tissus abritent environ 95 % de la colonie.',
        '**Remonter à la cause** : précédent locataire, haies du jardin, lisière des bois, souris des caves, chats errants.',
        '**Traitement ciblé** au sol et sur les textiles (insecticide et régulateur), vapeur pour le couchage.',
        '**Chien ou chat** pris en charge par son vétérinaire la même semaine.',
        '**Après le traitement**, deux semaines d’aspiration, puis retour si besoin sous garantie d’un an.',
        '**Urgence** : intervention possible chaque jour de la semaine, en soirée aussi, discrètement.',
      ],
    },
    barometre: 'Dimensions, bond, ponte, durée du développement : toutes les valeurs de cette page s’appuient sur des sources publiques listées tout en bas. À lire ensuite : l’article [les puces, tout savoir](/blog/puces-tout-savoir) et notre page [désinsectisation contre les puces](/services/puces).',
    interventionNote: 'Pourquoi certaines puces survivent-elles quelques jours à notre visite ? [Le cycle de vie de la puce](/blog/cycle-de-vie-puce) répond stade après stade. Et pour vérifier l’insecte, [identifier un nuisible](/identifier-nuisible) vous pose quelques questions.',
    methodes: {
      titre: 'Élimination des puces à Pontault-Combault : notre trousse',
      intro: 'Chaque stade a son refuge, et aucun outil n’atteint les quatre. Voici comment nous les marions, en pavillon comme en appartement.',
      items: [
        { t: 'Le duo insecticide et régulateur', x: 'Socle du traitement, appliqué par un technicien Certibiocide : mort des adultes, arrêt du développement des jeunes.' },
        { t: 'La vapeur sèche', x: 'Elle chauffe à cœur sofa, coussins et literie de l’animal, sans les mouiller.' },
        { t: 'L’aspirateur', x: 'Fort contre les œufs, faible contre les larves : il prépare puis prolonge le traitement.' },
        { t: 'La machine chaude', x: 'La veille, plaids, housses, draps et coussin du chien tournent à 60 °C.' },
        { t: 'Ce que nous laissons de côté', x: 'Les fumigènes grand public : l’université du Kentucky les déconseille contre les puces.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir notre société de désinsectisation contre les puces à Pontault-Combault : six raisons',
      items: [
        { t: 'Un tarif fixé d’avance', x: 'Le prix de l’intervention est connu avant que nous ne prenions la voiture.' },
        { t: 'La cause traquée', x: 'Ancien occupant, jardin, bois, souris, chats errants : sans origine trouvée, l’infestation renaît.' },
        { t: 'Un périmètre complet', x: 'Chaque pièce où va l’animal, ses tissus, et le sous-sol quand c’est utile.' },
        { t: 'Des applicateurs certifiés', x: 'Le Certibiocide en poche, nos techniciens détaillent les consignes de sécurité.' },
        { t: 'De la discrétion', x: 'Voiture banalisée sur simple demande.' },
        { t: 'Un engagement écrit', x: 'Garantie d’un an et attestation de traitement remise au client.' },
      ],
    },
    attente: {
      titre: 'Préparer votre logement de Pontault-Combault avant notre visite',
      faire: [
        'Aspirer de la cuisine aux chambres, recoins compris, et jeter le **sac** hors du logement.',
        'Laver à **60 °C** draps, plaids et coussin du compagnon.',
        'Prévenir le **vétérinaire** de la date retenue.',
        'Libérer le **sol** : jouets, chaussures, cartons.',
        'Envoyer un **cliché** de l’insecte pour le devis.',
      ],
      eviter: [
        'Utiliser un **fumigène** avant notre venue.',
        'Laver les sols **à l’eau** juste avant.',
        'Déménager la **corbeille** vers une autre pièce.',
        'Compter sur le seul logement sans **soigner le chien**.',
        'Stocker des coussins infestés au **sous-sol**.',
      ],
      note: 'Piqué alors que la maison est restée vide ? L’article [puces au retour de vacances ou dans un logement vide](/blog/puces-retour-de-vacances-logement-vide) explique le phénomène.',
    },
    tarifsIntro: 'Pour un traitement anti-puces à Pontault-Combault, trois éléments font le prix : la superficie, le type de logement (appartement ou pavillon) et les pièces parcourues par l’animal. Il vous est donné par écrit, avant toute visite.',
    garantie: {
      titre: 'Après le traitement à Pontault-Combault, des puces encore ? Notre garantie',
      paras: [
        'Les premiers jours, apercevoir quelques puces n’a rien d’inquiétant : des coques s’ouvrent jusqu’à deux semaines après le traitement, et des individus isolés peuvent traîner encore, note l’université du Kentucky. Continuez l’aspiration.',
        'Passé **4 semaines**, une présence persistante justifie un second traitement. Sur toute l’année de garantie, nous revenons voir, cherchons la faille (animal sans protection, rongeurs, chat des voisins, pièce oubliée) puis intervenons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs et professionnels de Pontault-Combault : gérer les puces au-delà d’un foyer',
      intro: 'Dans une ville où appartements et maisons se partagent le parc à parts presque égales, une source commune atteint vite plusieurs ménages. Un compte rendu écrit accompagne chaque passage.',
      items: [
        { t: 'Copropriétés et organismes bailleurs', x: 'Diagnostic des sous-sols et des locaux, traitement des parties communes, lien avec la dératisation.' },
        { t: 'Propriétaires qui louent', x: 'Intervention dans un logement libre avant le prochain bail, attestation fournie.' },
        { t: 'Agences immobilières', x: 'Passage rapide avant une entrée dans les lieux quand l’ancien occupant avait un animal.' },
        { t: 'Métiers animaliers', x: 'Salon de toilettage, pension, garderie : un calendrier de passages, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : garder votre logement pontellois sans puces',
      items: [
        { t: 'Un compagnon protégé', x: 'Une protection antiparasitaire choisie avec le vétérinaire et appliquée à date.' },
        { t: 'L’aspirateur en routine', x: 'Chaque semaine, plinthes et dessous du canapé, pour retirer les œufs récents.' },
        { t: 'Un couchage propre', x: 'Corbeille et plaids lavés chaud au moins une fois par mois.' },
        { t: 'Un jardin plus clair', x: 'Pied des haies dégagé, abri fermé, terrasse sans coussins oubliés.' },
        { t: 'Des accès fermés aux rongeurs', x: 'Soupiraux, portes de cave et de garage contrôlés avant l’automne.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Pontault-Combault (77340) : une société de désinsectisation mobilisable 7j/7',
      paras: [
        'Nourrisson criblé de boutons, emménagement bloqué, parent âgé privé de sommeil : ce sont des **urgences**, et notre planning leur fait de la place, soirées et dimanches compris.',
        'Par WhatsApp, avec une photo, ou au **07 68 07 72 19**, vous obtenez prix et rendez-vous dans la foulée. L’**exterminateur de puces** qui arrive de Saint-Maurice transporte pulvérisateur et générateur de vapeur, pour traiter le logement entier en une seule visite.',
      ],
    },
    mairieNote: 'À Pontault-Combault, quand l’origine des puces se trouve dans un espace commun (souris au sous-sol, chats dans une cour), le premier interlocuteur est le gestionnaire de l’immeuble. En cas d’inertie et de risque pour la salubrité, la mairie peut être saisie.',
  },
}

export default fiche
