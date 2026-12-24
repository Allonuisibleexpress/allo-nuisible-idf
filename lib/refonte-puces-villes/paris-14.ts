// Puces à Paris 14e (75014) : page refondue le 24/12/2026. Angle : le chat d’intérieur qui ne sort jamais, et les chemins par
// lesquels les puces l’atteignent. Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier paris-14.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('75114', 'Paris 14e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 14e Arrondissement (75114) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75114' }
const WIKI_P14 = wiki('14e arrondissement de Paris', 'limites, quatre quartiers administratifs, espaces verts, marché aux puces de la porte de Vanves')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Il dort sur le radiateur, observe les pigeons derrière la vitre et n’a jamais posé une patte dehors. Pourtant il se gratte, et vous aussi. À Paris 14e, un chat d’appartement peut avoir des puces sans être sorti une seule fois. Nous cherchons par où elles sont passées, puis nous traitons les pièces où il vit.',
  societe: {
    titre: 'Société de désinsectisation à Paris 14e (75014) : le chat ne sort pas, les puces entrent quand même',
    paras: [
      '« C’est impossible, il ne sort jamais. » Cette phrase, tout propriétaire de chat d’intérieur l’a pensée devant sa première puce. Elle part d’une bonne intuition, car un chat qui reste chez lui croise effectivement moins de parasites. Mais un appartement n’est pas une boîte scellée. Vous sortez, vous recevez, vous achetez, vous adoptez, vous emménagez. L’arrondissement compte **136 455 habitants** sur **5,61 km²** : cela fait bien des semelles, des sacs et des paliers entre la rue et le coussin de votre animal.',
      'Une fois la puce dans la place, le chat casanier devient même un hôte parfait. Il ne quitte pas le territoire, dort aux mêmes endroits, et ses œufs de puces tombent toujours sur les trois ou quatre mêmes tissus. C’est une mauvaise nouvelle pour le canapé, et une bonne pour nous : la carte de ses siestes est aussi la carte du **traitement**. Notre **société de désinsectisation** part de là, pendant que le vétérinaire s’occupe de l’animal lui-même.',
      'Nos techniciens, certifiés **Certibiocide**, viennent de Saint-Maurice tous les jours, y compris en soirée et le week-end. Un chat qui se gratte n’a pas forcément des puces : allergie, acariens ou ennui existent, et c’est encore le vétérinaire qui tranche. Et si c’est vous seul qui êtes piqué, la nuit, dans votre lit, consultez aussi notre page [punaises de lit à Paris 14e](/punaises-de-lit/paris-14).',
    ],
  },
  chiffres: [
    { valeur: '96,0 %', texte: 'des logements du 14e sont des appartements, soit 83 096 sur 86 518. L’Insee ne compte pas les chats, mais ceux qui vivent là ont rarement une chatière.', source: INSEE },
    { valeur: '38 684', texte: 'ménages de l’arrondissement se composent d’une seule personne, c’est-à-dire 54,4 % d’entre eux. Quand on vit seul avec un chat, on est aussi seul à être piqué, et l’on doute plus longtemps.', source: INSEE },
    { valeur: '1 000 à 2 000', texte: 'œufs au cours de la vie d’une femelle de puce du chat. Une unique passagère clandestine, si elle est fécondée, suffit donc à lancer l’affaire.', source: WIKI_FELIS },
    { valeur: '4 semaines', texte: 'après un traitement : au-delà de ce repère, voir encore des puces peut justifier une nouvelle intervention. Avant, quelques retardataires sont attendues.', source: KENTUCKY_602 },
  ],
  quartiers: {
    titre: 'Puces à Paris 14e : cinq portes par lesquelles elles rejoignent un chat qui ne sort pas',
    intro: 'Montparnasse, Parc-de-Montsouris, Petit-Montrouge, Plaisance : l’arrondissement a ses quatre quartiers et mille façons de garder un chat à l’intérieur. Plutôt que d’attribuer des puces à une rue, nous associons ici à chaque décor une porte d’entrée possible. À vous de reconnaître la vôtre.',
    zones: [
      {
        nom: 'Rue des Thermopyles : la porte entrouverte',
        texte: 'Des pavés, des maisons basses, des pots de fleurs contre les murs : dans ce genre de voie, on laisse facilement la porte ouverte en rentrant les courses. Le chat de la maison reste sagement sur le seuil, celui d’en face vient le saluer. Ils se frottent le museau, s’allongent au même endroit, et l’affaire est faite. Si votre logement donne de plain-pied sur l’extérieur, le tapis d’entrée et le premier mètre de sol sont les premiers à inspecter.',
        photo: photoVille('paris-14', 'rue-des-thermopyles.jpg', 'La rue des Thermopyles pavée, ses plantes grimpantes, ses pots de fleurs et ses façades basses', 'La **rue des Thermopyles** : de plain-pied, le seuil devient un lieu de rencontre entre chats.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_des_Thermopyles,_Paris_14_June_2017_003.jpg'),
      },
      {
        nom: 'Rue Daguerre et ses cours : la caisse au fond du garage',
        texte: 'Derrière certaines façades se cachent une cour, des boxes, une remise en bois. On y range la caisse de transport du chat, sortie une fois par an pour le vaccin. Entre deux, elle a servi de lit à un visiteur ou de garde-manger à une souris. Votre animal y monte, revient, et le reste se devine. Avant chaque voyage, lavez la caisse, séchez-la et changez la serviette du fond. Rangez-la ensuite dans un placard, à l’abri des passages.',
        photo: photoVille('paris-14', 'cour-rue-daguerre.jpg', 'Une cour pavée, des garages en bois, un portail noir et des immeubles au fond, rue Daguerre', 'Une cour de la **rue Daguerre** : la caisse du chat rangée dans une remise se lave avant de resservir.', 'Mbzt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:CF6872_Paris_14e_rue_Daguerre_n79_cour_interieure_rwk.jpg'),
      },
      {
        nom: 'Rue Raymond-Losserand et Plaisance : les visiteurs du samedi',
        texte: 'Immeubles de brique, façades récentes, commerces au pied : Plaisance se visite entre amis. L’un arrive avec son chien, l’autre pose son manteau sur le lit où le chat fera sa nuit. Personne n’a rien fait de mal. Demandez-vous simplement qui est entré chez vous avec un animal, ou juste après avoir quitté quelqu’un qui en possède un. Cette liste tient généralement en trois noms, et l’un d’eux se gratte peut-être aussi.',
        photo: photoVille('paris-14', 'rue-raymond-losserand.jpg', 'La rue Raymond-Losserand, un bus, des voitures garées et des immeubles de brique et de pierre', 'La **rue Raymond-Losserand** à Plaisance : un invité et son chien font partie des origines à envisager.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Raymond_Losserand_-_Paris_XIV_(FR75)_-_2021-08-01_-_4.jpg'),
      },
      {
        nom: 'Square de Montsouris : le balcon, la terrasse, le jardinet',
        texte: 'Une rue pavée en pente, des rosiers, des maisons derrière leurs grilles. Le 14e conserve 1 072 maisons, et leurs chats dits « d’intérieur » disposent parfois d’une courette. Est-ce sortir ? Pour une puce, oui. Un matou inconnu y dort la nuit, votre animal s’y installe le matin. Les endroits ensoleillés ne sont guère favorables aux jeunes puces ; le dessous d’un banc ou d’une jardinière, à l’ombre et au frais, leur convient mieux.',
        photo: photoVille('paris-14', 'square-de-montsouris-pavee.jpg', 'La chaussée pavée en pente du square de Montsouris, ses rosiers blancs, ses arbustes et ses grilles noires', 'Le **square de Montsouris** : pour un chat, une courette partagée avec un matou inconnu compte comme une sortie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Montsouris_-_Paris_XIV_(FR75)_-_2021-07-31_-_1.jpg'),
      },
      {
        nom: 'Près de la Cité universitaire : le chat que l’on adopte ou que l’on confie',
        texte: 'Le sud de l’arrondissement vit au rythme des étudiants, des stages et des départs à l’étranger. On récupère le chat d’un ami qui change de pays, on garde celui d’une cousine le temps d’un semestre. L’animal arrive avec son coussin préféré, geste affectueux qui peut suffire à introduire des œufs. Accueillez-le dans une seule pièce au début, montrez-le au vétérinaire et lavez ses affaires avant de lui ouvrir le reste de l’appartement.',
        photo: photoVille('paris-14', 'cite-universitaire.jpg', 'La vaste pelouse, les arbustes taillés et le grand bâtiment à toits d’ardoise de la Cité internationale universitaire', 'La **Cité internationale universitaire** : un chat confié pour un semestre arrive avec son coussin, à laver en premier.', 'besopha', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:La_pelouse_de_la_cit%C3%A9_Universitaire_de_Paris.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Votre chat d’intérieur se gratte : quatre indices à chercher autour de lui dans le 14e',
    intro: 'Un chat se toilette si bien qu’il fait disparaître les preuves : il avale les puces en se léchant. On peut donc n’en voir aucune sur lui et en avoir chez soi. Cherchez plutôt sur ses lieux de repos, dans l’ordre où il les occupe.',
    items: [
      {
        nom: 'Sur le pelage : l’adulte, ou ses traces',
        texte: 'Passez un peigne fin le long du dos et à la base de la queue, au-dessus d’une feuille de papier absorbant mouillée. Des grains bruns qui diffusent une teinte rouille trahissent le passage de puces. L’insecte lui-même, mince et brun foncé, mesure **1 à 3 mm** et file entre les poils. N’appliquez rien de votre initiative : certains produits prévus pour les chiens sont dangereux pour les chats, et seul le vétérinaire peut choisir.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** : un animal qui se toilette avec soin peut en avoir sans que vous en voyiez une seule.' },
      },
      {
        nom: 'Sous le coussin du rebord : la larve',
        texte: 'Le poste d’observation du chat, devant la fenêtre, est chaud, moelleux et rarement lavé. Soulevez-le. Des filaments ivoire, **privés de pattes**, qui s’enfoncent dans le tissu dès que la lumière arrive : ce sont des larves. Elles sont nées d’œufs tombés du pelage à cet endroit précis. Refaites l’exercice sous l’arbre à chat, derrière le radiateur, sur le haut de l’armoire s’il y monte. Notez les emplacements positifs.',
        photo: { ...PH_LARVE, legende: 'La **larve de puce** : elle naît là où l’animal dort, et la fenêtre préférée du chat se vérifie en premier.' },
      },
      {
        nom: 'Le long du mur : le cocon',
        texte: 'Un chat longe les plinthes, et les larves s’y réfugient pour se transformer. Le cocon ressemble à une petite boule de feutre gris, solidement accrochée. Il contient une future puce qui choisira son moment. Pendant vos vacances, si le chat est en garde ailleurs, ce moment n’arrive pas. Puis tout le monde rentre, et la première soirée se termine en se grattant. Le [retour dans un logement vide](/blog/puces-retour-de-vacances-logement-vide) mérite d’être préparé.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** en bas d’un mur : ils peuvent attendre que le chat et sa famille soient rentrés.' },
      },
      {
        nom: 'Sur vos jambes : la piqûre',
        texte: 'Paradoxe connu : tant que le chat est là, il peut recevoir presque toutes les piqûres, et vous n’y prêtez pas attention. Le jour où il part chez vos parents, les puces se tournent vers vous. Des marques rouges, au ras des chaussettes, apparues juste après le départ de l’animal sont un indice de valeur. Elles ne remplacent pas un insecte capturé. Pour les soulager, voyez votre pharmacien, ou un médecin si la peau gonfle.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : elles se remarquent parfois quand le chat, cible habituelle, est en vacances sans vous.' },
      },
    ],
  },
  local: {
    titre: 'Un chat, un appartement du 14e et quatre complices involontaires',
    paras: [
      '**Vous, d’abord.** Une soirée chez une collègue qui a deux chats, un manteau jeté sur leur fauteuil, le métro jusqu’à Alésia, et le même manteau atterrit sur votre lit. Un adulte ou quelques œufs peuvent faire ce voyage. Ce n’est pas la voie la plus rapide, mais elle demande peu de choses. Suspendez vos vêtements dans l’entrée quand vous revenez d’un foyer où vivent des animaux, et mettez au sale ce qui a servi de couverture à l’un d’eux. Votre chat, lui, vous attend derrière la porte et n’y verra aucune offense.',
      '**L’ancien occupant, ensuite.** En 2023, **10 967** ménages du 14e avaient pris possession de leur logement depuis moins de deux ans. Vous emménagez avec un chat sain ; le parquet garde le souvenir de celui d’avant. Quelques semaines plus tard, l’animal a des puces et vous pensez les avoir apportées. Regardez les dates : si vous avez été piqué avant même que le chat ait exploré toutes les pièces, les cocons étaient probablement déjà là.',
      '**L’objet chiné, aussi.** L’arrondissement a son marché aux puces, porte de Vanves, dont le nom fait sourire quand on lit cette page. Rassurez-vous : un miroir ou une assiette n’amène aucun insecte. Un tapis, un pouf ou un édredon demandent un examen, car le chat adoptera dans l’heure tout tissu nouveau posé à sa portée. Il est votre détecteur le plus zélé, et le plus exposé.',
      '**La souris, enfin.** Un chat d’appartement chasse à domicile. Si une souris passe derrière la cuisinière, il la guettera, et peut-être l’attrapera. Or les rongeurs peuvent être porteurs de puces. Un félin soudain fasciné par un bas de placard vous signale donc deux choses à la fois. Notre page [dératisation à Paris 14e](/deratisation/paris-14) traite de la première ; pour la seconde, prévoyez une inspection du sol à cet endroit.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris 14e (75014) : une désinsectisation organisée autour du chat',
    etapes: [
      { t: 'La carte des siestes', x: 'Avant de nous appeler, observez votre chat une journée. Où dort-il le matin, l’après-midi, la nuit ? Où saute-t-il ? Envoyez-nous cette liste avec quelques photos : elle vaut un plan. Nous l’utilisons pour établir un devis gratuit, **dès 120 € TTC** pour un appartement. Les critères de calcul sont présentés dans nos [tarifs contre les puces](/tarifs/puces).' },
      { t: 'L’inspection à hauteur de moustache', x: 'Dessous de lit, tunnel de tissu, étagère, panière à linge, boîte en carton que personne n’ose jeter : le technicien suit l’itinéraire de l’animal. Il sonde aussi les bords des pièces où le chat ne va pas, parce que les puces ne lisent pas la carte. L’entrée, la cave et le balcon complètent le tour s’ils existent.' },
      { t: 'Le traitement, chat absent', x: 'L’animal quitte les lieux avant toute application, avec sa gamelle, son eau et sa litière. Le sol, les plinthes et les textiles désignés reçoivent un **insecticide professionnel avec régulateur de croissance**. Coussins et assises sont repris à la **vapeur sèche**. Le technicien vous donne l’heure à laquelle vous pourrez rentrer, puis les conditions du retour du chat.' },
      { t: 'La reprise de la vie commune', x: 'Vous aspirez tous les jours, y compris le griffoir et le dessous du radiateur, et vous sortez le sac. Des adultes peuvent encore quitter leur cocon pendant deux semaines environ. Le vétérinaire poursuit la protection de l’animal. Un second passage est prévu **si besoin**, et vous gardez l’attestation ainsi que la **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris 14e (75014) : cinq histoires types de chats qui n’avaient rien demandé',
    cas: [
      { t: 'Situation type : le chaton du refuge', x: 'Deux mois, une oreille tachée, adopté un vendredi. Il a été examiné, mais la couverture qui l’accompagnait n’a pas été lavée. Trois semaines après, il se gratte et l’enfant de la maison aussi. On reprend tout au départ : vétérinaire, machine à 60 °C, traitement de la chambre et du salon où il a dormi. Un chaton reste fragile, aucun produit ne se choisit sans avis.' },
      { t: 'Situation type : la vieille chatte du cinquième', x: 'Quinze ans sans quitter l’appartement, et des puces pour la première fois. Sa propriétaire, qui vit seule, pense n’avoir reçu personne. En parlant, un détail surgit : le petit-fils est passé avec son chien. Le traitement porte sur les deux pièces de repos, sans bousculer les habitudes de l’animal plus qu’il ne faut, et le petit-fils est invité à montrer son chien à un vétérinaire.' },
      { t: 'Situation type : deux chats, un seul se gratte', x: 'Le roux est couvert de croûtes, la noire dort tranquille. On ne soigne que le premier, et tout recommence. Les deux partagent le canapé, donc les mêmes œufs. La réaction varie d’un animal à l’autre, comme chez les humains. Les deux doivent être vus par le vétérinaire, et le canapé traité comme un seul grand couchage.' },
      { t: 'Situation type : la garde de l’été', x: 'Une voisine vous confie son chat pour trois semaines, en échange des plantes. Il dort sur votre lit, repart ravi, et laisse derrière lui un souvenir. Vous n’avez pas d’animal, donc personne ne pense aux puces. Prévenez la voisine : son appartement est peut-être concerné. Les deux logements gagnent à être traités dans la même période.' },
      { t: 'Situation type : le matou de la cour', x: 'Il s’invite par la fenêtre de la cuisine, mange les croquettes et s’en va. Le chat de la maison ne sort pas, mais le dehors vient à lui. Fermer la fenêtre avec une grille adaptée, chercher si le visiteur a un maître et traiter le sol de la cuisine et du couloir : il faut les trois, sinon la visite du lendemain annule le travail de la veille.' },
    ],
  },
  quiPaie: {
    titre: 'Un chat, un bail, des puces à Paris 14e : le propriétaire peut-il vous présenter la note ?',
    paras: [
      'Avoir un animal ne fait pas de vous le responsable d’office. Tout dépend de l’origine. L’article 6 de la loi du 6 juillet 1989 demande au bailleur de remettre un logement décent, exempt d’espèces nuisibles et de parasites. Si votre chat était sain à l’arrivée, si le vétérinaire peut en témoigner et si vous avez été piqué dès l’emménagement, la piste d’une infestation antérieure se défend. Réunissez ces éléments avant d’écrire, puis demandez une désinsectisation.',
      'Si l’animal a attrapé des puces en cours de bail, chez vous ou chez un ami, le traitement est en principe à votre charge. Prenez-le sereinement : agir vite coûte moins d’efforts que de rendre un appartement infesté le jour du départ. Avant l’état des lieux de sortie, un sol aspiré, des textiles retirés et une attestation d’intervention évitent bien des discussions. Pour un point de droit précis, l’ADIL de Paris renseigne les deux parties.',
      'Reste le chat libre qui dort dans la cave ou sous l’escalier. La copropriété doit alors s’en mêler, par l’intermédiaire du **syndic**, à la fois pour le lieu et pour l’animal. Les frais de désinsectisation des parties communes peuvent figurer dans les charges récupérables. Dans l’arrondissement, 31,7 % des ménages sont propriétaires de leur logement et 63,5 % locataires : la réponse concerne donc tout l’escalier. À lire aussi : [nuisibles, qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment un chat qui ne sort jamais peut-il attraper des puces ?', a: 'Par ce qui entre chez vous. Vos vêtements après une visite, un invité avec son chien, un meuble rembourré, une souris, ou des cocons laissés par le locataire précédent : cinq voies ordinaires. Reprenez les quatre dernières semaines avec un calendrier. Une date se détache généralement, et elle indique la pièce à inspecter en premier.' },
    { q: 'Puis-je avoir ramené une puce sur mes chaussures ?', a: 'C’est possible, sans être la piste la plus solide. Une puce adulte peut s’accrocher à un pantalon ou à une chaussette, et des œufs peuvent se trouver sur un tissu posé au sol. Une semelle, dure et lisse, retient peu de chose. Après une visite dans un foyer touché, changez-vous dès l’entrée et lavez la tenue.' },
    { q: 'Mon chat passe ses journées au balcon : est-ce une sortie ?', a: 'Oui, si un autre chat peut y accéder. Un balcon isolé, en étage, exposé au soleil, présente peu d’intérêt pour les puces. Une terrasse mitoyenne ou une coursive partagée change la situation. Regardez s’il y a des poils d’une autre couleur sur le coussin d’extérieur : voilà une preuve de visite très simple à obtenir.' },
    { q: 'Je ne trouve aucune puce sur mon chat, mais je suis piqué : comment est-ce possible ?', a: 'Votre chat les avale peut-être en se toilettant. Cherchez des grains sombres au peigne, puis inspectez ses couchages et le bas des murs. L’absence d’insecte sur le pelage ne prouve rien, car l’immense part de la population vit dans le logement. Pensez aussi à un autre nuisible si les piqûres montent vers les bras.' },
    { q: 'Faut-il traiter l’appartement avant ou après la visite chez le vétérinaire ?', a: 'L’idéal est de faire coïncider les deux, le même jour ou à peu d’intervalle. Un chat protégé qui revient dans un salon infesté sera de nouveau assailli ; un salon traité dans lequel rentre un chat porteur ne tiendra pas. Prenez d’abord le rendez-vous le plus difficile à obtenir, puis calez l’autre dessus.' },
    { q: 'Où mettre mon chat pendant la désinsectisation ?', a: 'Hors de l’appartement : chez un proche qui n’a pas d’animal, ou avec vous dans sa caisse le temps nécessaire. Profitez du moment pour la consultation, si l’horaire s’y prête. Ne l’enfermez pas dans la salle de bains, car il doit être absent pendant l’application, et le bruit l’affolerait. Il revient quand le technicien l’a autorisé, pas plus tôt.' },
    { q: 'Que faire des gamelles, de la fontaine à eau et de la litière ?', a: 'Sortez-les avant notre arrivée, sans exception. Croquettes et herbe à chat aussi. Lavez la gamelle, renouvelez l’eau et remettez une litière propre au retour. Les jouets en tissu passent en machine, les plumes et ficelles abîmées partent à la poubelle. L’aquarium ou la cage d’un autre animal doit nous être signalé au téléphone.' },
    { q: 'Combien coûte un traitement contre les puces à Paris 14e quand on a un chat ?', a: 'Comme pour tout appartement, **à partir de 120 € TTC**. Le nombre de couchages, les tapis et la surface comptent davantage que le chat lui-même. La consultation vétérinaire est à prévoir de votre côté. Demandez un devis gratuit par photo, et parcourez au besoin notre page [prix](/tarifs/puces).' },
    { q: 'L’arbre à chat doit-il partir à la poubelle ?', a: 'Pas forcément. S’il est récent et en bon état, retirez les coussins, aspirez longuement la corde et montrez-le au technicien, qui jugera si la vapeur ou le traitement convient. S’il s’effiloche depuis des années, le remplacer est raisonnable. Emballez l’ancien avant de traverser l’appartement et la cage d’escalier.' },
    { q: 'J’achète un tapis au marché de la porte de Vanves : comment protéger mon chat ?', a: 'Ne le déroulez pas dans le salon. Examinez-le dehors, sur ses deux faces, puis confiez-le au nettoyage si la matière le permet. Tant que ce n’est pas fait, gardez-le emballé et hors de portée. Votre chat s’y couchera à la première occasion, et c’est lui qui paierait un contrôle trop rapide.' },
    { q: 'Le parc Montsouris est-il dangereux pour mon chat d’intérieur ?', a: 'Il ne l’est pas si le chat reste chez vous. Les personnes et les chiens du foyer qui s’y promènent sont le seul lien entre les deux. Brossez le chien dans l’entrée au retour, lavez régulièrement sa couverture et demandez au vétérinaire une protection pour chaque animal de la maison, y compris celui qui ne met pas le nez dehors.' },
    { q: 'Mon chat est protégé toute l’année : puis-je quand même avoir des puces chez moi ?', a: 'Oui, si elles étaient dans le logement ou y sont apportées en nombre. La protection limite l’installation, elle ne désinfecte pas un tapis. Vérifiez la date du dernier renouvellement et la façon dont il a été fait avec le vétérinaire. Ensuite, nous inspectons le sol pour savoir si un foyer existe réellement.' },
    { q: 'Je vis seul avec mon chat et je ne sais plus si j’imagine ces piqûres : que faire ?', a: 'Cherchez un fait matériel. Chaussettes blanches, ruban adhésif, peigne sur papier humide : trois vérifications en dix minutes. Faites une photo par jour de la même jambe. Avec cela, nous pourrons vous répondre honnêtement, même si la réponse est non. Si la gêne persiste sans indice dans le logement, un médecin saura vous écouter.' },
    { q: 'Le stress du traitement peut-il rendre mon chat malade ?', a: 'Un changement de lieu et d’odeurs peut le perturber quelque temps. Préparez-le en laissant sa caisse ouverte plusieurs jours, avec un tissu familier lavé. Demandez conseil au vétérinaire pour un animal âgé, malade ou très anxieux. De notre côté, nous précisons les délais de retour pour que vous n’ayez pas à le ramener trop tôt.' },
    { q: 'Une femelle qui allaite ou un chaton changent-ils quelque chose à l’intervention ?', a: 'Oui, dites-le-nous dès le premier appel. L’organisation du départ et du retour demande plus de précautions, et le vétérinaire doit donner son avis avant toute date. Il peut être préférable d’attendre un moment plus favorable en renforçant l’aspiration et le lavage. Nous ne fixons rien sans cette information.' },
    { q: 'Pouvez-vous intervenir en urgence dans le 14e si mon chat souffre ?', a: 'Pour l’animal, appelez le vétérinaire sans attendre : c’est lui qui soulage. Pour l’appartement, contactez-nous au **07 68 07 72 19**, tous les jours, soir et week-end inclus. Un chat abattu, qui ne mange plus ou se blesse en se grattant ne doit pas patienter jusqu’à la date de désinsectisation.' },
    { q: 'Les colliers, sprays et diffuseurs peuvent-ils suffire à sauver mon salon ?', a: 'Non. Ils n’assainissent pas un logement où se trouvent déjà des œufs, des larves et des cocons. L’université du Kentucky écarte également les fumigènes. Ne superposez surtout pas plusieurs produits autour d’un chat. La combinaison qui fonctionne réunit un vétérinaire, une désinsectisation professionnelle et vos passages d’aspirateur.' },
    { q: 'Les puces de mon chat peuvent-elles rendre mon enfant malade ?', a: 'Le danger le plus cité est un ténia, **Dipylidium caninum**, qui passe par l’ingestion d’une puce. Le chat s’infeste en se léchant ; pour un enfant, le cas est rare. Lavez les jouets qui traînent au sol et parlez-en au médecin en cas de symptôme. Un animal suivi et un logement traité écartent l’essentiel du problème.' },
    { q: 'Au bout de combien de temps mon chat cessera-t-il de se gratter ?', a: 'Nous ne pouvons pas donner de date, car cela dépend de sa peau autant que des puces. Certains animaux réagissent encore alors qu’il n’y a plus d’insecte. Le vétérinaire suit cette partie. Dans le logement, observez la baisse des puces sur quatre semaines ; si elle ne vient pas, prévenez-nous.' },
    { q: 'Je déménage du 14e vers une commune voisine : pouvez-vous traiter les deux logements ?', a: 'Oui, nous intervenons dans Paris et dans toute l’Île-de-France. Nos pages [Montrouge](/puces/montrouge) et [Gentilly](/puces/gentilly) couvrent la limite sud, celles du [13e](/puces/paris-13) et du [15e](/puces/paris-15) les côtés est et ouest. Traitez avant le départ, afin de ne pas emporter les cocons. Toutes nos pages de la capitale : [puces à Paris](/puces/paris).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_P14, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris 14e (75014) : ce que le maître d’un chat d’appartement doit savoir',
      points: [
        '**Possible sans sortie** : vêtements, invités, objets, souris ou ancien occupant apportent des puces à domicile.',
        '**Invisible sur lui** : un chat qui se lèche supprime les preuves, cherchez sur ses coussins.',
        '**Deux rendez-vous** : le vétérinaire pour l’animal, nous pour l’appartement.',
        '**Le chat s’absente** : il part avant le traitement et revient quand le technicien l’a dit.',
        '**La maison d’abord** : seulement 5 % environ des puces se tiennent sur l’animal.',
        '**Le devis** : gratuit, à partir de 120 € TTC en appartement ([comprendre le prix](/tarifs/puces)).',
        '**Le numéro** : 07 68 07 72 19, chaque jour, pour une urgence ou une simple question.',
      ],
    },
    barometre: 'L’Insee renseigne sur les appartements et les ménages, jamais sur leurs chats ni sur leurs parasites. Les données sur l’insecte sont issues des références citées en fin de page. Pour comprendre pourquoi un œuf tombé aujourd’hui peut poser problème au printemps, lisez [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Le déroulement est le même si l’animal est un chien ou un simple invité de passage. Vous n’avez aucun animal ? Voyez [les puces dans une maison sans animal](/blog/puces-maison-sans-animal). Et pour le détail du service : [traitement des puces à domicile](/services/puces).',
    methodes: {
      titre: 'Se débarrasser des puces à Paris 14e quand un chat partage chaque mètre carré',
      intro: 'Avec un chat, la question n’est pas seulement « qu’est-ce qui marche ? », mais aussi « qu’est-ce qui convient à sa présence ? ». Voici notre façon de répartir les moyens.',
      items: [
        { t: 'Au sol : insecticide et régulateur', x: 'Appliqués par un technicien, en l’absence de l’animal, sur les bords, sous les meubles et le long de ses trajets. L’un agit sur les adultes, l’autre arrête la croissance des jeunes stades.' },
        { t: 'Sur ses coussins : la vapeur sèche', x: 'De la chaleur dans l’épaisseur du tissu, sur le fauteuil qu’il s’est attribué, le plaid du canapé ou le hamac du radiateur. La housse est ensuite lavée quand c’est possible.' },
        { t: 'En hauteur : l’aspiration patiente', x: 'Étagère, dessus d’armoire, plateforme du griffoir. Les œufs tombent aussi de là. Terminez par le sol, sinon il faudra recommencer.' },
        { t: 'À la machine : 60 °C et rotation', x: 'Prévoyez deux jeux de couvertures identiques. Pendant que l’un tourne, l’autre rassure l’animal, et vous n’avez plus d’excuse pour repousser la lessive.' },
        { t: 'Chez le vétérinaire : ce qui touche le chat', x: 'Choix de la protection, rythme des renouvellements, contrôle de la peau, recherche d’un ténia. Aucune entreprise de désinsectisation ne doit s’en charger à sa place.' },
      ],
    },
    pourquoi: {
      titre: 'Confier son appartement à une société de désinsectisation qui pense aussi à celui qui dort dessus',
      items: [
        { t: 'Des questions sur ses habitudes', x: 'Âge, santé, cachettes préférées : votre chat a droit à quelques lignes dans la préparation de l’intervention.' },
        { t: 'Des consignes de retour claires', x: 'Vous savez quand aérer, quand rentrer et quand rouvrir la caisse. En cas de doute, un appel suffit.' },
        { t: 'Des techniciens titulaires du Certibiocide', x: 'Le choix du produit et de son emplacement tient compte des lieux où l’animal vit et mange.' },
        { t: 'Un diagnostic sans jugement', x: 'Un chat bien soigné peut avoir des puces. Vous n’avez pas à vous en excuser, seulement à nous dire où il dort.' },
        { t: 'La possibilité de rester discret', x: 'Sur demande, le véhicule est banalisé. Vos voisins retiendront que vous avez eu de la visite, rien de plus.' },
        { t: 'Un an de garantie', x: 'Après le traitement, une attestation et un numéro à rappeler si l’animal recommence à se gratter.' },
      ],
    },
    attente: {
      titre: 'La veille du traitement à Paris 14e : préparer le logement et le chat',
      faire: [
        '**Installer** la caisse de transport ouverte dans le salon, propre, avec une serviette lavée.',
        '**Retirer** gamelles, croquettes, litière et jouets des pièces à traiter.',
        '**Aspirer** ses perchoirs, puis les sols et les plinthes, et jeter le sac à l’extérieur.',
        '**Laver** housses, plaids et tapis de bain à 60 °C, puis les enfermer jusqu’au retour.',
        '**Indiquer** au technicien toutes ses cachettes, même celle du tiroir à chaussettes.',
      ],
      eviter: [
        'Donner au chat un antiparasitaire prévu pour un **chien**.',
        'Le confier à un ami qui possède **un autre animal**, sans l’avoir prévenu.',
        'Le laisser choisir un **nouveau coin** la veille : fermez les chambres déjà aspirées.',
        'Vider un **insecticide de supermarché** dans la pièce : il ne remplace pas le traitement, et un chat se lèche.',
        'Annuler l’aspiration du lendemain parce qu’il a **peur du bruit** : isolez-le dans une autre pièce.',
      ],
      note: 'Le chat a tué une petite bête et vous ignorez ce que c’est ? Photographiez-la avant qu’il ne la mange, puis ouvrez [l’aide à l’identification](/identifier-nuisible).',
    },
    tarifsIntro: 'Un chat qui dort dans un seul panier et trois chats qui se partagent six fauteuils ne laissent pas la même empreinte. Le devis tient compte des textiles, de la surface, du nombre de pièces où ils circulent et de l’existence d’une cave ou d’une courette. Il est gratuit, et quelques images du logement suffisent généralement à le préparer.',
    garantie: {
      titre: 'Après l’élimination des puces à Paris 14e : le chat reprend son canapé, vous reprenez vos nuits',
      paras: [
        'Au retour, laissez-le circuler comme d’habitude : ses passages incitent les adultes encore enfermés à sortir et à traverser les zones traitées. Peignez-le une fois par semaine au-dessus d’un papier humide, et notez le résultat. Un peigne propre plusieurs semaines de suite en dit plus que la disparition d’un bouton sur votre cheville.',
        'La **garantie d’un an** couvre le logement traité ; la santé du chat reste suivie par son vétérinaire. Si des puces réapparaissent, nous reprenons la liste des portes d’entrée : nouvel ami à quatre pattes, objet déniché, visite d’un neveu et de son chien. Après examen, les endroits encore actifs sont traités de nouveau.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux et copropriétés du 14e : quand un animal de passage laisse des puces',
      intro: 'L’Insee dénombre **99 hôtels** et 7 048 chambres dans l’arrondissement. Certains lieux professionnels voient passer des animaux, d’autres en hébergent un sans l’avoir décidé. Le prix s’établit sur devis.',
      items: [
        { t: 'Hôtels qui reçoivent des animaux', x: 'Tenez un registre simple : chambre, date, espèce. Si une plainte survient, vous saurez quelle chambre inspecter et depuis quand. L’inspection, puis le traitement, commencent par le tapis et le fauteuil.' },
        { t: 'Bureaux avec mascotte', x: 'Le chat de l’agence est très aimé, surtout de la moquette. Nous intervenons lorsque l’équipe est partie, et la mascotte s’absente avec son panier.' },
        { t: 'Foyers et Ehpad', x: 'La présence d’un chat fait du bien aux résidents. Son suivi vétérinaire et le lavage de ses couchages doivent être confiés à une personne désignée ; nous traitons les pièces si des puces apparaissent.' },
        { t: 'Syndics', x: 'Un chat nourri dans la cour divise parfois une assemblée. Nous nous en tenons à l’insecte : inspection de la cave ou du local, traitement avec votre accord, attestation.' },
      ],
    },
    prevention: {
      titre: 'Garder un chat d’intérieur sans puces dans le 14e : cinq barrières discrètes',
      items: [
        { t: 'Le porte-manteau de l’entrée', x: 'Vêtements d’extérieur et sacs s’arrêtent là, hors de portée des siestes. Le lit cesse d’être un vestiaire.' },
        { t: 'La règle des invités', x: 'Un chien en visite apporte sa couverture et repart avec. Après son passage, l’aspirateur fait un tour dans le salon.' },
        { t: 'La quarantaine douce', x: 'Tout nouvel animal commence par une pièce, un panier lavé et une consultation. Une semaine de patience évite des mois de lessive.' },
        { t: 'La protection sans saison', x: 'Le chauffage efface l’hiver. Voyez avec le vétérinaire s’il faut protéger votre chat toute l’année, même au sixième sans balcon.' },
        { t: 'Le rituel du coussin', x: 'Un jour fixe, la housse du rebord de fenêtre passe en machine. C’est le meilleur poste de contrôle de tout l’appartement.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris 14e (75014) : le chat se gratte, vous aussi, et la nuit tombe',
      paras: [
        'Commencez par ce qui dépend de vous ce soir. Un peigne, une feuille humide, une photo. L’aspirateur dans la chambre, des draps propres, le chat dans une pièce facile à nettoyer. Puis appelez le **07 68 07 72 19** ou écrivez-nous sur WhatsApp : nous répondons aux demandes d’**urgence** tous les jours, soirées et week-ends compris.',
        'Un **exterminateur** ne remplace ni le vétérinaire, ni le médecin. Si votre animal va mal ou s’il a reçu un produit inadapté, appelez un vétérinaire avant de penser au salon. Si c’est vous qui réagissez violemment à une piqûre, demandez une aide médicale. L’appartement, lui, peut attendre que chacun soit en sécurité.',
      ],
    },
    mairieNote: 'La mairie du 14e n’intervient pas contre les puces d’un appartement. Adressez-vous à votre propriétaire si le logement était infesté à votre arrivée, ou au syndic pour une cave et une cour. Des rats dans un square ou près du parc Montsouris se signalent avec DansMaRue, l’application de la Ville de Paris.',
  },
}

export default fiche
