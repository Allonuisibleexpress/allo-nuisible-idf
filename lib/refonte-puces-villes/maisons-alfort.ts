// Puces à Maisons-Alfort : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/maisons-alfort.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94046', 'Maisons-Alfort')
const WIKI_MA = wiki('Maisons-Alfort', 'triangle Marne et RER D, ancienne RN19, quartiers, Juilliottes, Vert-de-Maisons, transports')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Pavillon de Charentonneau avec jardin, résidence des Juilliottes bâtie sur d’anciennes carrières, appartement du Vieux Maisons, maison du Vert-de-Maisons dans un ancien quartier de maraîchers : à Maisons-Alfort, les puces ne s’installent pas partout de la même façon. Notre méthode tient en deux temps : trouver d’où elles viennent, puis traiter tout le logement.',
  societe: {
    titre: 'Société de désinsectisation à Maisons-Alfort (94700) : le vétérinaire soigne l’animal, nous traitons la maison',
    paras: [
      'À Maisons-Alfort, ville de l’**École vétérinaire**, chacun sait que le soin d’un chien ou d’un chat revient au vétérinaire. Contre les puces, c’est la moitié du travail. L’autre moitié se joue au sol : dans une maison infestée, les adultes visibles sur l’animal ne pèsent qu’environ **5 %** de la population, contre **95 %** d’œufs, de larves et de cocons cachés dans le logement (Wikipédia, puce du chat). C’est ce stock invisible que notre **société de désinsectisation** vient traiter.',
      '**56 799 habitants** vivent sur **5,35 km²** (Insee), entre trois limites nettes : la rivière (la **Marne**) au nord, la ligne ferrée du **RER D**, qui la sépare d’Alfortville, à l’ouest, et Créteil au sud-est. L’avenue du Général-Leclerc, ancienne RN19, la partage en deux : côté est, des rues de pavillons qui descendent vers la rivière ; côté ouest, le centre, l’École vétérinaire, le **fort de Charenton**, la mairie et des **grands ensembles**. Deux moitiés, deux manières d’attraper des puces.',
      'Notre base de **Saint-Maurice** est juste en face, sur l’autre rive : nos techniciens **Certibiocide** viennent tous les jours, y compris le soir et le week-end. Nous traitons aussi les rongeurs qui transportent des puces jusqu’aux logements ([dératisation à Maisons-Alfort](/deratisation/maisons-alfort), [souris à Maisons-Alfort](/souris/maisons-alfort)) et les [punaises de lit à Maisons-Alfort](/punaises-de-lit/maisons-alfort), autre cause de boutons nocturnes.',
    ],
  },
  chiffres: [
    { valeur: '10 621 hab/km²', texte: 'à Maisons-Alfort (56 799 habitants sur 5,35 km²) : pavillons serrés à l’est, immeubles à l’ouest, et dans les deux des animaux de compagnie qui vivent sur des sols où œufs et larves se cachent.', source: GEO },
    { valeur: '3 stations', texte: 'de la ligne 8 et deux gares du RER D, partagées avec Alfortville, desservent la ville selon Wikipédia : une commune où l’on emménage et déménage, et où un appartement repris peut garder les puces de l’animal d’un ancien occupant.', source: WIKI_MA },
    { valeur: '18 cm', texte: 'de hauteur et 33 cm de longueur : le saut d’une puce, qui explique que les piqûres se concentrent sur les chevilles et les mollets.', source: WIKI_FLEA },
    { valeur: '12 à 174 jours', texte: 'pour un cycle complet, de l’œuf à l’adulte, selon la température et l’humidité : dans une maison chauffée, il ne s’interrompt pas l’hiver.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Maisons-Alfort : de Charentonneau au Vert-de-Maisons, ce qui change d’un quartier à l’autre',
    intro: 'Sept quartiers composent la ville : **Alfort**, le **centre**, **Charentonneau**, les **Planètes**, **Hector-Berlioz**, les **Juilliottes** et **Liberté-Vert-de-Maisons**. Pavillons sur d’anciens domaines, résidences sur d’anciennes carrières, rues de maraîchers loties après la Première Guerre mondiale : l’histoire du bâti indique où chercher les puces.',
    zones: [
      {
        nom: 'Charentonneau, l’île et les berges de la Marne',
        texte: 'Dans l’angle nord-est de la ville, **Charentonneau** et les **Planètes** alignent des pavillons avec jardin, construits sur d’anciens domaines lotis. L’**île de Charentonneau** et les berges boisées offrent des coins d’ombre et d’humidité, que les jeunes puces supportent bien mieux que les pelouses en plein soleil (NPIC). Le chien qui flâne sous les arbres du parc du **Moulin Brûlé**, puis se couche sous la terrasse, peut ramener des puces adultes au salon ; elles pondent ensuite dans son couchage.',
        photo: photoVille('maisons-alfort', 'moulin-brule-ile-charentonneau.jpg', 'Le parc du Moulin Brûlé sur l’île de Charentonneau à Maisons-Alfort', 'Le **parc du Moulin Brûlé**, sur l’île de Charentonneau : sous les arbres de l’île, le chien qui furète peut se charger en puces.', 'thesupermat', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons-Alfort_France_Le_parc_du_Moulin_Br%C3%BBl%C3%A9_sur_l%27Ile_de_Charentonneau.jpg'),
      },
      {
        nom: 'Les rues de pavillons mitoyens',
        texte: 'Côté est de l’ancienne RN19, la ville est surtout faite de **pavillons**, parfois mitoyens, avec un jardin à l’arrière, un sous-sol ou un garage. Les puces y entrent par trois portes : le chat de la maison qui sort la nuit, les chats du voisinage qui passent d’un jardin à l’autre, et les rongeurs attirés par un composteur ou un abri encombré. Dans ces maisons, nous traitons les pièces de vie puis nous descendons au sous-sol, où l’animal dort parfois l’hiver et où les cocons, au frais, patientent longtemps.',
        photo: photoVille('maisons-alfort', 'pavillons-avenue-gambetta.jpg', 'Des pavillons mitoyens à toits de tuiles et volets roulants avenue Gambetta à Maisons-Alfort', 'Des **pavillons mitoyens avenue Gambetta** : d’un jardin à l’autre, les chats du voisinage peuvent laisser derrière eux des œufs de puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_48_Avenue_Gambetta_-_Maisons-Alfort_(FR94)_-_2021-02-25_-_1.jpg'),
      },
      {
        nom: 'Alfort, l’École vétérinaire et la ligne 8',
        texte: 'Autour de l’**École vétérinaire** et des trois stations de la **ligne 8** (École Vétérinaire de Maisons-Alfort, Maisons-Alfort Stade, Maisons-Alfort Les Juilliottes), Alfort réunit commerces, immeubles anciens et un nœud de bus où se terminent plusieurs lignes. Comme dans tout secteur bien desservi, on y emménage et on y déménage. Le chat parti avec ses maîtres, ses cocons peuvent rester dans la moquette ou les rainures du parquet ; si le logement reste vide, les puces attendent parfois les occupants suivants pour sortir (université du Kentucky).',
        photo: photoVille('maisons-alfort', 'rer-metro-pont-marne.jpg', 'Les ponts du RER D et de la ligne 8 au-dessus de la Marne à Maisons-Alfort', 'Les **ponts du RER D et de la ligne 8** sur la Marne : dans une ville aussi bien desservie, un appartement repris peut cacher les puces du locataire précédent.', 'R-0-m-a-ii-n', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:RER-M%C3%A9tro-Maisons-Alfort.png'),
      },
      {
        nom: 'Le centre, le Vieux Maisons et le fort de Charenton',
        texte: 'À l’ouest de l’ancienne RN19, le **Vieux Maisons**, ancien quartier industriel, rassemble des immeubles anciens à caves et cours intérieures, autour de la mairie et de l’église Saint-Rémi ; le **fort de Charenton** et ses talus occupent une large emprise voisine. Dans ces immeubles, la piste des **rongeurs** pèse lourd : une colonie de souris en cave porte des puces (NPIC), qui finissent par piquer au rez-de-chaussée. Des piqûres sans animal au premier niveau nous conduisent d’abord aux sous-sols.',
        photo: photoVille('maisons-alfort', 'fort-de-charenton-talus.jpg', 'Le mur de moellons et le talus herbeux du fort de Charenton à Maisons-Alfort au-dessus d’une pelouse', 'Le **mur et le talus du fort de Charenton** : au pied d’un mur à l’ombre, les jeunes puces survivent mieux que sur une pelouse au soleil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Charenton_Maisons_Alfort_1.jpg'),
      },
      {
        nom: 'Liberté-Vert-de-Maisons, entre rails et anciens potagers',
        texte: 'Côté ouest, contre la voie ferrée, les terres des **maraîchers** d’autrefois ont été loties au lendemain de la Première Guerre mondiale ; le quartier vit aujourd’hui autour de sa gare RER et d’un **parc** ouvert en 2005 à la place d’une imprimerie. Talus ferroviaires, haies et jardins y forment des abris pour les rongeurs et les chats sans maître, deux sources de puces possibles pour les maisons voisines. Si votre animal sort au jardin, son antiparasitaire doit être à jour, et les recoins ombragés dégagés.',
        photo: photoVille('maisons-alfort', 'pelouse-vert-de-maisons.jpg', 'Les grandes pelouses du parc du Vert-de-Maisons bordées d’arbres', 'Les **pelouses du parc du Vert-de-Maisons** : en plein soleil, les jeunes puces se dessèchent ; c’est sous les arbres du pourtour qu’un chien risque davantage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Vert_Maisons_-_Maisons-Alfort_(FR94)_-_2021-03-22_-_4.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les puces à Maisons-Alfort : adulte, larve, cocon, piqûres',
    intro: 'On voit rarement une puce avant d’avoir été piqué. Ces quatre photos font le lien entre ce que vous trouvez (un point noir qui saute, un petit ver blanc dans le panier, des boutons aux chevilles) et le stade en cause. Une photo de votre côté, sur WhatsApp, et nous identifions l’insecte gratuitement.',
    items: [
      {
        nom: 'L’adulte, ce point brun qui saute',
        texte: 'Long de **1 à 3 mm**, brun foncé, sans ailes, il a le corps **comprimé sur les côtés**, une forme qui lui permet de filer entre les poils. Ses bonds atteignent **18 cm** en hauteur et **33 cm** en longueur. Qu’on ait un chien ou un chat, l’espèce en cause est dans plus de **90 %** des cas la **puce du chat**. À peine **5 %** d’une population sont des adultes : quelques puces visibles signalent une infestation déjà installée au sol.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : sur un chien de Charentonneau comme sur un chat d’Alfort, c’est l’espèce la plus courante.' },
      },
      {
        nom: 'La larve, dans le couchage et la moquette',
        texte: 'Blanche, sans pattes, longue et fine, la larve vit au sol, à l’abri : panier, moquette, dessous des meubles, rainures du parquet. Elle représente **35 %** de la population. L’aspirateur n’en retire qu’environ **15 à 27 %** dans une moquette, alors qu’il emporte environ **90 %** des œufs. Pour l’atteindre, il faut un produit avec régulateur de croissance, déposé là où elle vit.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un pavillon maisonnais, elle vit dans le panier ou sous le canapé, pas sur l’animal.' },
      },
      {
        nom: 'Le cocon, au pied des plinthes',
        texte: 'Presque impossible à repérer, le **cocon** se forme contre les plinthes, au creux des angles, sous le mobilier. À l’intérieur, la puce adulte peut patienter **jusqu’à 12 mois** si la température reste fraîche (université de Californie). C’est le stade le plus difficile à atteindre, et celui qui explique les puces encore vues pendant environ **deux semaines** après notre passage : elles sortent de cocons formés avant.',
        photo: { ...PH_COCONS, legende: 'Cocons de puces alignés contre une plinthe : dans un logement maisonnais fermé pour l’été, ils patientent jusqu’au retour de la famille.' },
      },
      {
        nom: 'Les piqûres, sur les jambes',
        texte: 'Boutons rouges, petits, qui démangent, concentrés autour des chevilles et sur les mollets : la puce pique depuis le sol, à portée de saut. Sur un enfant qui joue par terre, ils peuvent apparaître plus haut. Les piqûres de punaises de lit ou de moustiques n’ont ni le même aspect ni la même répartition ([les différences entre piqûres](/blog/piqures-punaise-puce-ou-moustique-difference)). Un bouton qui s’infecte se montre à un pharmacien ou à un médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** groupées : à Maisons-Alfort comme partout, elles marquent surtout le bas des jambes.' },
      },
    ],
  },
  local: {
    titre: 'Maisons-Alfort au quotidien : carrières comblées, jardins d’anciens maraîchers et bords de Marne',
    paras: [
      'Sous les **Juilliottes**, il y avait des carrières et des **champignonnières** ; comblées au tout début des années 1970, elles ont laissé place à des logements, des bureaux et quelques commerces ; **Hector-Berlioz**, à côté, aligne aussi des résidences. Parkings souterrains, gaines et locaux à déchets y offrent des chemins aux rongeurs, et donc aux puces qu’ils portent (NPIC). Dans ces ensembles, un traitement isolé tient mal si la source est en sous-sol : nous traitons le logement et nous conseillons au syndic ou au bailleur de faire vérifier les parties communes.',
      'À l’est, maisons et jardins posent une autre question : celle des **chats du voisinage**. Un chat qui dort sous votre terrasse, dans votre abri ou sur le coussin du salon de jardin y laisse des œufs ; votre propre animal les ramène plus tard à l’intérieur, devenus puces adultes. Les coins secs et ensoleillés conviennent mal aux jeunes puces ; l’ombre humide d’une haie ou d’un dessous de terrasse leur va bien mieux (NPIC). D’où nos conseils : dégager, éclairer, rentrer les vieux coussins.',
      'Troisième source : la Marne. Promenade au bord de l’eau, île de Charentonneau, passerelles vers Saint-Maurice : les chiens maisonnais passent du temps sous les arbres, là où circulent d’autres animaux. Un antiparasitaire à jour, prescrit par le vétérinaire, reste la meilleure barrière ; pour se débarrasser des puces déjà installées, il ne suffit plus. Quand il a été oublié quelques semaines, la maison se charge en œufs, et il faut alors traiter l’animal et le logement ensemble ([les puces : tout savoir](/blog/puces-tout-savoir)).',
      'Reste le calendrier. Dehors, le cycle de la puce ralentit l’hiver, mais un appartement chauffé d’Alfort ou une maison de Charentonneau garde des sols tièdes. Autre piège : les longues absences. Une puce formée peut rester **12 mois** dans son cocon au frais, et attendre votre retour de congés pour sortir. Aspirez tout dès votre arrivée et appelez-nous si les piqûres continuent ([logement vide, retour de congés : le cas des puces](/blog/puces-retour-de-vacances-logement-vide)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Maisons-Alfort (94700) : les quatre temps de notre intervention',
    etapes: [
      { t: 'Comprendre avant de chiffrer', x: 'Au téléphone ou sur WhatsApp, nous posons les questions qui comptent : un animal vit-il chez vous, depuis quand habitez-vous là, rentrez-vous de voyage, avez-vous rapporté un meuble d’occasion ? Avec une photo, nous confirmons qu’il s’agit bien de puces, puis le tarif : il démarre à **120 € TTC** pour un appartement ; pavillon ou local, sur devis ([tarif d’un traitement anti-puces](/tarifs/puces)).' },
      { t: 'Chercher les foyers', x: 'Le technicien part du couchage de l’animal et suit ses habitudes : canapé, fauteuil préféré, tapis, chambre, rainures du parquet, plinthes. Dans un pavillon, il passe au sous-sol, au garage et sous la terrasse ; dans une résidence des Juilliottes ou du centre, il repère crottes et passages de rongeurs vers les caves. Sans animal à la maison, c’est là que l’origine se révèle.' },
      { t: 'Traiter sols et textiles', x: 'Pulvérisation d’un **insecticide professionnel couplé à un régulateur de croissance** sur le sol, le bas des murs et les tissus d’ameublement : les adultes meurent, les œufs et les larves n’atteignent pas l’âge adulte. La **vapeur sèche** s’ajoute sur canapé, coussins et panier. L’animal, lui, est confié à votre vétérinaire : nous calons notre venue sur son rendez-vous.' },
      { t: 'Suivre les semaines suivantes', x: 'Environ **deux semaines** durant, des puces sortent encore de leurs cocons. Passez l’aspirateur au moins un jour sur deux, sac jeté à l’extérieur, sans laver les sols à grande eau. Des piqûres **après 4 semaines** ? Un nouveau traitement peut alors s’imposer : nous repassons **si besoin**, au titre de la **garantie 1 an**. L’attestation remise sert au bailleur comme au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Maisons-Alfort (94700) : cinq situations typiques',
    cas: [
      { t: 'Le pavillon de Charentonneau et le chien des bords de Marne', x: 'Le chien passe ses après-midi entre le jardin et la berge ; un jour, les enfants se plaignent de boutons aux chevilles. Le vétérinaire traite l’animal, nous traitons la maison : panier, canapé, tapis, sous-sol où il dort quand il pleut. Le dessous de la terrasse, à l’ombre, se dégage ensuite pour ne plus servir d’abri aux larves.' },
      { t: 'L’appartement d’Alfort quitté par un propriétaire de chat', x: 'Les cartons sont à peine vidés que les boutons apparaissent, sans aucun animal dans le logement. Les cocons laissés dans le parquet attendaient un occupant. Nous traitons sols et textiles et remettons une attestation : le bailleur, tenu de livrer un logement sans parasites, est en principe concerné.' },
      { t: 'La résidence des Juilliottes et les souris du sous-sol', x: 'Des piqûres au rez-de-chaussée, chez des voisins qui n’ont pas d’animal. Nous traitons le logement et relevons les traces de rongeurs dans les caves : une [dératisation à Maisons-Alfort](/deratisation/maisons-alfort) des parties communes, demandée au syndic, ferme la source.' },
      { t: 'Le chat d’intérieur du Vert-de-Maisons', x: 'Il ne sort jamais, et il se gratte quand même. Les puces peuvent venir d’un meuble d’occasion, d’un ancien occupant ou des rongeurs de l’immeuble. Le chat est soigné chez le vétérinaire ; nous traitons ses lieux de vie, arbre à chat, panier et dessous des lits compris.' },
      { t: 'Le retour de congés dans une maison des Planètes', x: 'Après l’été, le chien encore en pension, la famille rentre et se fait piquer dès l’entrée. Les puces formées avant le départ attendaient dans leurs cocons. Nous traitons chaque pièce où vivait l’animal, et le chien revient chez lui une fois soigné par son vétérinaire.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Maisons-Alfort : qui règle le traitement, du pavillon à la copropriété ?',
    paras: [
      'Dans un pavillon dont vous êtes propriétaire, la question est vite réglée : le traitement est à votre charge. Locataire d’une maison ou d’un appartement, tout dépend de l’origine. La loi du 6 juillet 1989 (article 6) oblige le bailleur à fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites**, et le logement décent exclut les animaux nuisibles (service-public.fr) : des puces présentes dès votre entrée relèvent en principe du **propriétaire**.',
      'Si les puces viennent de votre animal, pendant le bail, le traitement anti-puces vous revient en règle générale. Si elles viennent de l’immeuble (rongeurs dans les caves d’une résidence, chat qui a élu domicile dans un local ou une cour), le **syndic** ou le **bailleur** doit faire traiter les parties communes ; cette désinsectisation compte parmi les **charges récupérables**.',
      'Un conseil pratique : envoyez votre signalement par écrit, avec photos et dates, et parlez-en aux voisins du même escalier, qui sont peut-être piqués eux aussi. Plusieurs signalements font avancer un dossier. Notre attestation décrit les pièces traitées et la source probable ([qui paie les nuisibles en location ou en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-puces dans un appartement de Maisons-Alfort ?', a: 'À partir de **120 € TTC** pour un appartement, avec devis gratuit avant le déplacement. Pavillon, logement très infesté ou local professionnel : prix sur devis ([tarifs puces](/tarifs/puces)).' },
    { q: 'Venez-vous en urgence à Maisons-Alfort le soir ou le week-end ?', a: 'Oui. Notre base de Saint-Maurice est sur l’autre rive de la Marne, et nous intervenons tous les jours, y compris le soir et le week-end. Bébé piqué, emménagement imminent : dites-le dès l’appel pour que le créneau en tienne compte.' },
    { q: 'J’habite un pavillon à Charentonneau : les chats du quartier peuvent-ils apporter des puces ?', a: 'Oui : le chat d’à côté qui fait la sieste sous votre terrasse, dans l’abri ou sur un coussin oublié dehors y laisse des œufs, que votre animal ramène ensuite. Dégagez ces recoins, rentrez les coussins, et gardez à jour le traitement de votre chien ou de votre chat.' },
    { q: 'Mon chien se promène sur l’île de Charentonneau : risque-t-il des puces ?', a: 'Le risque existe sous les arbres et dans les fourrés, à l’ombre et à l’humidité, là où passent d’autres animaux ; sur une pelouse exposée au soleil, les jeunes puces se dessèchent. Un antiparasitaire prescrit par le vétérinaire, renouvelé sans retard, est la meilleure protection.' },
    { q: 'Ma résidence des Juilliottes a des parkings souterrains : peuvent-ils être à l’origine de puces ?', a: 'Indirectement : si des rongeurs y vivent, ils portent des puces qui peuvent gagner les logements bas (NPIC). Signalez au syndic toute trace de souris ou de rat ; nous traitons votre logement, et une dératisation des sous-sols coupe la source.' },
    { q: 'Je viens d’emménager près de l’École vétérinaire et je suis piqué : que faire ?', a: 'Si vous n’avez pas d’animal, la piste de l’ancien occupant est la plus probable : si le logement est resté inoccupé, les puces peuvent attendre de nouveaux habitants pour sortir de leurs cocons (université du Kentucky). Photographiez les piqûres, notez la date d’entrée et prévenez le propriétaire par écrit.' },
    { q: 'Notre maison du Vert-de-Maisons a un sous-sol : faut-il le traiter ?', a: 'Si l’animal y dort ou y passe, ou si des rongeurs y laissent des traces, oui. Au frais, les puces peuvent rester longtemps au cocon : un sous-sol oublié relance l’infestation. Nous l’inspectons à chaque visite et l’intégrons au devis si nécessaire.' },
    { q: 'Des chats sans maître vivent près de la voie ferrée du RER D : les maisons voisines risquent-elles des puces ?', a: 'Leurs lieux de repos (talus, haies, dessous d’abri) peuvent se charger en œufs de puces. Les maisons qui bordent ces espaces sont les plus exposées, d’autant plus si leur propre animal sort. Gardez le jardin dégagé et signalez à la mairie un regroupement de chats sur la voie publique.' },
    { q: 'Dans un appartement ancien du Vieux Maisons, où les puces se cachent-elles ?', a: 'Dans les rainures du parquet, au pied des plinthes, sous les meubles bas et dans le couchage de l’animal ; parfois aussi à la cave, si des rongeurs ou un chat y passent. Nous traitons les pièces de vie et nous regardons la cave avec vous.' },
    { q: 'Je loue un meublé à Maisons-Alfort : comment éviter les puces entre deux locataires ?', a: 'Quand le locataire sortant avait un animal, faites inspecter le logement avant d’accueillir le suivant. Un traitement du logement vide, avec attestation, évite que les cocons restés dans le parquet ou la moquette ne piquent le nouvel arrivant, et vous protège en cas de litige.' },
    { q: 'Les puces de mon chien peuvent-elles piquer mes enfants ?', a: 'Oui, elles piquent aussi les humains, surtout aux jambes, puisque la puce saute depuis le sol. Les enfants qui jouent par terre sont exposés. Traiter le logement en plus du chien est le moyen d’arrêter ces piqûres.' },
    { q: 'Pourquoi le technicien demande-t-il de ne pas laver les sols après son passage ?', a: 'Parce que le produit déposé au sol doit rester en place pour atteindre les larves et les puces qui quittent leurs cocons. Un lavage à grande eau l’enlèverait. Contentez-vous de l’aspirateur, au moins un jour sur deux, une quinzaine de jours.' },
    { q: 'Faut-il jeter le panier de mon chien ?', a: 'Pas forcément. S’il passe en machine, lavez-le à 60 °C avant notre venue ; sinon, la vapeur sèche le traite sur place. Un vieux coussin très infesté, impossible à laver, peut être jeté dans un sac fermé, directement dans une poubelle extérieure.' },
    { q: 'Mon chat peut-il attraper le ténia à cause des puces ?', a: 'Oui : le ténia **Dipylidium caninum** passe à l’animal qui avale une puce, et bien plus rarement à un enfant. Consultez le vétérinaire ou le médecin en cas de doute. L’élimination des puces du logement supprime la source.' },
    { q: 'Des puces dans un local commercial du centre : intervenez-vous ?', a: 'Oui, sur devis : commerces, cabinets, locaux d’accueil. Nous intervenons en dehors des heures d’ouverture et remettons une attestation. Le principe ne change pas : trouver la source, traiter sols et textiles, suivre.' },
    { q: 'Que faire de l’aquarium, des oiseaux ou du lapin pendant le traitement ?', a: 'Sortez les petits animaux en cage et les oiseaux de la maison, posez un couvercle ou un linge sur l’aquarium et arrêtez la pompe. Vous les réinstallez une fois les sols secs, à l’heure indiquée par le technicien.' },
    { q: 'Notre appartement est resté vide trois mois pendant des travaux : peut-il y avoir des puces ?', a: 'Oui, si un animal y vivait avant : les puces formées peuvent rester au cocon jusqu’à un an quand il fait frais (université de Californie) et sortir quand quelqu’un revient. Aspirez toutes les pièces au retour et appelez-nous si les piqûres commencent.' },
    { q: 'J’ai attrapé un insecte qui saute sur le drap : comment être sûr que c’est une puce ?', a: 'Une puce saute très loin pour sa taille (jusqu’à 33 cm) et son corps est aplati sur les côtés ; une punaise de lit, elle, ne saute pas. Collez l’insecte sur un ruban adhésif et envoyez la photo : nous l’identifions gratuitement, ou essayez l’outil [identifier un nuisible](/identifier-nuisible).' },
    { q: 'Quel exterminateur choisir contre les puces à Maisons-Alfort ?', a: 'Un professionnel certifié Certibiocide, qui annonce son prix avant de venir, cherche l’origine des puces, traite tout le logement en coordination avec votre vétérinaire, et remet une attestation avec une garantie écrite.' },
    { q: 'Intervenez-vous contre les puces autour de Maisons-Alfort ?', a: 'Oui, dans chacune des six villes qui touchent Maisons-Alfort : [Charenton-le-Pont](/puces/charenton-le-pont), [Saint-Maurice](/puces/saint-maurice), [Joinville-le-Pont](/puces/joinville-le-pont), [Saint-Maur-des-Fossés](/puces/saint-maur-des-fosses), [Créteil](/puces/creteil) et [Alfortville](/puces/alfortville), et partout ailleurs dans le [Val-de-Marne](/puces/val-de-marne).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_MA,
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
      titre: 'Puces à Maisons-Alfort (94700) : 7 repères pour s’en débarrasser',
      points: [
        '**Prix** : dès 120 € TTC pour un appartement ; pavillon et local sur devis gratuit ([tarifs](/tarifs/puces)).',
        '**95 % des puces au sol** : œufs, larves et cocons sont dans la maison, pas sur l’animal.',
        '**Source identifiée** : chien des berges, chats des jardins, rongeurs des sous-sols, logement repris, retour de congés.',
        '**Traitement des sols et des textiles** par insecticide avec régulateur de croissance, vapeur sèche en complément.',
        '**L’animal chez le vétérinaire**, au moment de notre passage.',
        '**Aspiration** un jour sur deux pendant quinze jours ; nouveau passage si nécessaire, garantie d’un an.',
        '**Urgence** ? Tous les jours, soir et week-end compris, depuis Saint-Maurice, sur l’autre rive ; véhicule banalisé sur demande.',
      ],
    },
    barometre: 'Chaque chiffre de cette page (taille, saut, ponte, cycle) renvoie à une source publique listée en bas. Pour une vue d’ensemble, lisez [les puces : tout savoir](/blog/puces-tout-savoir) ou notre page [traitement des puces en Île-de-France](/services/puces).',
    interventionNote: 'L’article [cycle de vie de la puce](/blog/cycle-de-vie-puce) détaille le stade visé par chaque étape. L’insecte reste un mystère ? Alors, l’outil [identifier un nuisible](/identifier-nuisible) vous pose les bonnes questions.',
    methodes: {
      titre: 'Comment se fait l’élimination des puces à Maisons-Alfort : nos méthodes',
      intro: 'Chaque stade se cache ailleurs : l’adulte sur l’animal, l’œuf au sol, la larve dans les fentes, le cocon le long des murs. D’où plusieurs méthodes qui se complètent.',
      items: [
        { t: 'Pulvérisation avec régulateur de croissance', x: 'Sur sols, plinthes et textiles, par un technicien Certibiocide : elle tue les adultes et empêche les œufs et les larves d’arriver au stade adulte.' },
        { t: 'Vapeur sèche', x: 'Pour le canapé, les coussins, le matelas du chien ou du chat : une chaleur forte et peu d’humidité, sans produit.' },
        { t: 'Aspiration', x: 'Elle retire de la moquette environ 90 % des œufs, contre 15 à 27 % des larves : à faire avant et après, sans en attendre davantage.' },
        { t: 'Lavage à 60 °C', x: 'Panier, plaids, housses et draps passent en machine avant notre venue ; le reste reçoit la vapeur.' },
        { t: 'Ce que nous déconseillons', x: 'Les fumigènes du commerce, que l’université du Kentucky ne recommande pas contre les puces : viser directement les sols et les tissus atteint mieux les stades cachés.' },
      ],
    },
    pourquoi: {
      titre: 'Puces à Maisons-Alfort : ce que notre société de désinsectisation vous apporte, en six points',
      items: [
        { t: 'Juste de l’autre côté de la Marne', x: 'Notre base de Saint-Maurice fait face à la ville : rendez-vous simples à fixer, retour aisé pendant la garantie.' },
        { t: 'Un prix clair', x: 'À partir de 120 € TTC pour un appartement ; pavillon ou local, devis gratuit sur photo.' },
        { t: 'L’origine recherchée', x: 'Animal, voisinage, rongeurs, ancien occupant : sans elle, la rechute guette ; nous la cherchons systématiquement.' },
        { t: 'Pavillon entier ou appartement complet', x: 'Toutes les pièces où vit l’animal, plus le sous-sol ou le garage s’il y dort.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, produits professionnels autorisés, consignes claires pour les enfants et les animaux.' },
        { t: 'Discrétion, garantie, attestation', x: 'Véhicule banalisé sur demande, garantie 1 an, attestation pour le bailleur ou le syndic.' },
      ],
    },
    attente: {
      titre: 'Préparer votre logement à Maisons-Alfort avant notre arrivée',
      faire: [
        'Aspirer à fond sols, plinthes, canapé et dessous des lits, puis sortir le **sac fermé** dans la poubelle extérieure.',
        'Mettre la couverture de l’animal, les plaids, les draps et les housses en machine à **60 °C**.',
        'Réserver une consultation **vétérinaire** pour l’animal.',
        'Ranger ce qui traîne au **sol** : jouets, cartons, chaussures, linge.',
        'Laisser libre le passage vers le **sous-sol** ou le **garage** quand le chien ou le chat y dort.',
      ],
      eviter: [
        'Les **fumigènes** et sprays achetés en magasin.',
        'Laver les sols à **grande eau** la veille.',
        'Installer le panier dans une **autre pièce**.',
        'Compter sur le traitement du logement **sans soigner l’animal**.',
        'Stocker plaids et coussins au **sous-sol** : les puces y attendront.',
      ],
      note: 'Piqué sans avoir d’animal ? Lisez [des puces à la maison sans animal](/blog/puces-maison-sans-animal), qui passe en revue les pistes ; envoyez-nous ensuite une photo.',
    },
    tarifsIntro: 'À Maisons-Alfort, le prix d’un traitement anti-puces tient compte de la surface, du type de logement (appartement ou pavillon), des sols et des annexes comme le sous-sol. Le montant vous est communiqué avant le rendez-vous.',
    garantie: {
      titre: 'Puces revenues après le traitement à Maisons-Alfort ? Notre garantie',
      paras: [
        'Les premiers jours, croiser encore quelques puces est attendu : les cocons formés avant notre venue libèrent encore des adultes une quinzaine de jours, et selon l’université du Kentucky, quelques puces peuvent se montrer plusieurs semaines. Gardez le rythme de l’aspirateur.',
        'Passé **4 semaines**, des puces qui piquent encore justifient un nouveau traitement. La **garantie d’un an** couvre ce retour : le technicien revient, cherche ce qui a relancé l’infestation (animal pas encore soigné, souris en sous-sol, chat d’à côté, pièce oubliée), puis retraite.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs et professionnels de Maisons-Alfort : les puces à l’échelle d’un bâtiment',
      intro: 'Dans une résidence, un local ou un logement locatif, la source dépasse parfois le seul appartement piqué. Compte rendu et attestation à chaque visite.',
      items: [
        { t: 'Copropriétés et bailleurs', x: 'Parkings souterrains, caves, locaux poubelles : nous cherchons ce qui amène les puces (souris, rats, chats), traitons les logements piqués et les espaces communs, et dératisons quand il le faut.' },
        { t: 'Propriétaires de pavillons loués', x: 'Traitement entre deux locataires quand le précédent avait un animal, attestation pour le dossier.' },
        { t: 'Toilettage, garde d’animaux, pension', x: 'Visites programmées pour les sols et les tissus, sur devis.' },
        { t: 'Commerces et locaux d’accueil', x: 'Intervention hors des heures d’ouverture, attestation remise, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Garder une maison sans puces à Maisons-Alfort',
      items: [
        { t: 'Un animal protégé', x: 'L’antiparasitaire choisi avec le vétérinaire, renouvelé sans retard, protège l’animal et toute la maison.' },
        { t: 'L’aspirateur en routine', x: 'Sols, plinthes et canapé aspirés régulièrement : les œufs partent avant de devenir larves.' },
        { t: 'Le couchage lavé', x: 'Panier et plaids à 60 °C, à intervalles réguliers.' },
        { t: 'Le jardin dégagé', x: 'Sous la terrasse, au pied des haies, dans l’abri : faites entrer la lumière et chassez l’humidité, que les jeunes puces apprécient.' },
        { t: 'Les sous-sols surveillés', x: 'Toute trace de souris ou de rat se signale au syndic, ou se traite vite dans un pavillon : ce sont des porteurs de puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Maisons-Alfort (94700) : une société de désinsectisation joignable tous les jours',
      paras: [
        'Nourrisson piqué, emménagement compromis, personne âgée qui ne dort plus : nous traitons ces **urgences** en priorité, le soir et le week-end compris.',
        'Une photo sur WhatsApp ou un appel au **07 68 07 72 19** suffit : tarif et rendez-vous vous sont donnés tout de suite. Notre **exterminateur de puces** traverse la Marne depuis Saint-Maurice avec pulvérisateur et vapeur sèche, et traite tout le logement lors de sa visite.',
      ],
    },
    mairieNote: 'Dans une résidence maisonnaise, quand des souris, des rats ou des chats installés en sous-sol sont à l’origine des puces, le premier interlocuteur est le **syndic** ou le **bailleur**. Rongeurs visibles dans la rue, sur les berges ou dans un square, logement insalubre : la **mairie** de Maisons-Alfort peut alors être saisie.',
  },
}

export default fiche
