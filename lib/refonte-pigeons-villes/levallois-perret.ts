// Dépigeonnage à Levallois-Perret (26/12/2026). Angle : la ville sans recul, tout se joue sur quelques centimètres d’appui de fenêtre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/levallois-perret.txt et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV } from '@/lib/refonte-pigeons-commun'

const GEO = geo('92044', 'Levallois-Perret')
const INSEE = { label: 'Insee, dossier complet, Levallois-Perret (92044) : nombre de pièces et statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92044' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Imaginez un appui de fenêtre profond de vingt centimètres : deux pigeons y tiennent à l’aise. À Levallois-Perret, où les immeubles bordent directement des rues étroites, le problème tient dans un mouchoir de poche. Sortez un mètre ruban, envoyez-nous la mesure : nous choisissons des pics, un fil ou un filet, posés proprement, et l’oiseau garde ses ailes.',
  societe: {
    titre: 'Dépigeonnage à Levallois-Perret (92300) : une société qui raisonne en centimètres',
    paras: [
      'Un pigeon n’a pas besoin d’une terrasse. Un bout de pierre, un caisson de store, le dessus d’un compteur font l’affaire s’il peut y poser les deux pattes et replier la queue. Voilà pourquoi une **société de dépigeonnage** sérieuse demande des dimensions avant de parler matériel : longueur, profondeur, pente, matière. Quatre chiffres griffonnés au dos d’une enveloppe nous en apprennent plus qu’un long récit.',
      'La commune la plus densément peuplée de France se prête bien à cet exercice. Ses rues se coupent à angle droit, ses bâtiments s’alignent **au ras du trottoir**, et la fenêtre d’en face n’est jamais loin. Conséquence : on manque de recul pour voir sa propre façade. Votre voisin de l’autre côté de la rue, lui, la voit très bien. Demandez-lui une photo, c’est la meilleure échelle de la ville.',
      'L’équipe réalise les petites poses depuis l’appartement, et prend aussi en charge les **cours, façades et toitures**, sur devis. Elle vient de Saint-Maurice chaque jour de la semaine, en soirée ou le dimanche s’il le faut, à prix constant. Si des insectes sortent d’un ancien nid, notre page [anthrènes à Levallois-Perret](/anthrenes/levallois-perret) vous dira lesquels abîment les lainages.',
    ],
  },
  chiffres: [
    { valeur: '47,3 %', texte: 'des résidences principales de Levallois comptent une ou deux pièces. Dans un petit logement, une seule fenêtre inutilisable pèse lourd.', source: INSEE },
    { valeur: '2,42 km²', texte: 'pour 68 092 habitants : la place est rare, les rebords se touchent, et un oiseau déplacé n’a que la rue à traverser.', source: GEO },
    { valeur: '35 à 37 jours', texte: 'environ entre l’éclosion et les premiers vols du jeune biset. Un appui occupé doit rester en l’état jusque-là.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes par an, au plus, pour un oiseau selon la Ville de Paris. Sur un rebord étroit, la moindre part finit chez le voisin du dessous.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Levallois-Perret : la mesure à prendre, quartier par quartier',
    intro: 'La ville tient dans un carré d’environ un kilomètre et demi de côté, île de la Jatte mise à part. Cinq arrêts suffisent pour rencontrer cinq types de support.',
    zones: [
      {
        nom: 'Le damier du centre : l’appui de fenêtre',
        texte: 'Rues à sens unique, façades continues, consoles et corniches au-dessus des portes : tout est à portée d’aile. Le support type est **étroit et long**, avec un volet qui réduit encore la place. Une seule rangée de pics peut couvrir un appui mince ; un appui profond en réclame davantage, sinon l’oiseau s’assoit derrière. Mesurez du dormant jusqu’au vide, volet ouvert puis fermé.',
        photo: photoVille('levallois-perret', 'rue-danton.jpg', 'La rue Danton à Levallois-Perret, étroite et bordée d’immeubles de pierre à consoles et garde-corps', 'La **rue Danton** : des consoles, des appuis et des garde-corps de part et d’autre, sans recul pour regarder chez soi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Danton_-_Levallois-Perret_(FR92)_-_2023-07-06_-_2.jpg'),
      },
      {
        nom: 'Front-de-Seine et le quartier de l’Europe : la loggia carrée',
        texte: 'Autour de la place Georges-Pompidou, d’anciennes usines ont cédé la place à des ensembles contemporains. Le support change : **loggias encastrées, balcons d’angle, terrasses en retrait**. La dimension utile n’est plus une profondeur mais un cadre, largeur par hauteur. Le filet se coupe là-dessus, avec un câble sur tout le pourtour. Prévoyez aussi l’encombrement des stores : une toile posée trop près les empêcherait de descendre.',
        photo: photoVille('levallois-perret', 'place-pompidou.jpg', 'La place Georges-Pompidou à Levallois-Perret, ses immeubles à loggias et balcons d’angle et une terrasse de café', 'La **place Georges-Pompidou** : loggias en creux et derniers étages en retrait, deux formes que l’on mesure différemment.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Georges_Pompidou_-_Levallois-Perret_(FR92)_-_2023-07-06_-_1.jpg'),
      },
      {
        nom: 'Autour de l’hôtel de ville : la corniche et ses sculptures',
        texte: 'La maison commune donne la leçon en grand : toit d’ardoise, horloge, balustrade, frises. Un immeuble de pierre peut en porter une version réduite. Le piège, ici, c’est le **décor en relief**, qui multiplie les petits plateaux. On ne hérisse pas une sculpture. On cherche la ligne horizontale qui la surplombe, on tend un fil, et l’on garde les pics pour les parties invisibles de la rue.',
        photo: photoVille('levallois-perret', 'hotel-de-ville-3.jpg', 'Le lanternon de cuivre vert, l’horloge sculptée et la corniche de l’hôtel de ville de Levallois-Perret', 'L’**hôtel de ville** : chaque relief crée un petit plateau, d’où l’intérêt d’une protection en ligne plutôt qu’au détail.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Levallois-Perret_(FR92)_-_2023-07-06_-_5.jpg'),
      },
      {
        nom: 'Front de Paris et Eiffel : le bandeau du rez-de-chaussée',
        texte: 'Vers le 17e arrondissement, bureaux, commerces et logements se partagent les mêmes immeubles. Le bandeau au-dessus de la vitrine, l’enseigne en caisson, le climatiseur : trois supports **à moins d’un étage du sol**, donc salissants pour qui entre. Ils se protègent vite, à condition de savoir à qui ils appartiennent. L’ancien octroi de la rue Baudin rappelle qu’un petit édifice possède lui aussi sa corniche.',
        photo: photoVille('levallois-perret', 'ancien-octroi-rue-baudin.jpg', 'L’ancien octroi de Levallois-Perret, petit pavillon de brique claire à corniche, rue Baudin', 'L’**ancien octroi de la rue Baudin** : un seul niveau, une corniche complète, et déjà de quoi faire une halte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Octroi_Levallois_Perret_Rue_Baudin_-_Levallois-Perret_(FR92)_-_2023-11-11_-_1.jpg'),
      },
      {
        nom: 'L’île de la Jatte : la branche et la jardinière',
        texte: 'Au nord-ouest, la partie levalloisienne de l’île aligne des arbres au bord de l’eau, un décor qui peut convenir au ramier. Si votre balcon donne sur ces feuillages, la cote à relever est celle du **bac à fleurs** : profondeur de terre, espace entre deux plants, distance au mur. Un filet tendu devant le balcon protège l’ensemble ; un grillage à plat sur la terre nue complique en plus la construction d’un nid.',
        photo: photoVille('levallois-perret', 'ile-jatte-2.jpg', 'La berge boisée de l’île de la Jatte et la Seine, avec des tours à l’horizon, vues de Levallois-Perret', 'L’**île de la Jatte** en hiver : de hautes branches au-dessus de l’eau, un décor fait pour un pigeon des arbres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Jatte_Levallois_Perret_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître son visiteur depuis une fenêtre de Levallois-Perret, à un mètre de distance',
    intro: 'La proximité a un avantage : on voit tout. Restez derrière le carreau, regardez le cou, la taille, puis ce que l’oiseau transporte.',
    items: [
      {
        nom: 'Le biset, spécialiste du petit rebord',
        texte: 'Il se tient de profil quand la place manque, comme son cousin sauvage sur une **vire de falaise**. Gris bleuté, le cou changeant, il n’a pas de tache claire sur les côtés de la nuque. Il revient à la même fenêtre avec une régularité de facteur. Le chasser d’un geste ne le trouble que le temps d’un vol autour de l’immeuble.',
        photo: { ...PH_BISET, legende: 'Deux **bisets** côte à côte : ils n’occupent pas plus de place qu’un journal plié.' },
      },
      {
        nom: 'Le ramier, trop large pour l’appui',
        texte: 'C’est le plus volumineux des deux, avec un poitrail **rose pâle** et du blanc de chaque côté du cou. Un rebord mince ne lui suffit guère ; une jardinière profonde, si. Les squares, le parc de la Planchette et l’île ont les arbres qu’il recherche. Pas de blanc visible ? Vérifiez l’âge avant de conclure à un biset : les jeunes ramiers n’ont pas encore leur marque.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** au nid : sa taille l’oriente vers une branche ou un bac, rarement vers un appui nu.' },
      },
      {
        nom: 'Le nid derrière le volet',
        texte: 'L’espace entre un volet rabattu et le mur mesure parfois une dizaine de centimètres. Quelques tiges y tiennent, deux œufs aussi. Une fois la ponte faite, on ne referme pas le volet, on ne pousse pas le nid : **détruire ou retirer est interdit** par le code de l’environnement. Baissez le store intérieur, et prenez votre mal en patience.',
        photo: { ...PH_NID, legende: 'Une **ponte de deux œufs** : quelques tiges ont suffi, aucun outil ne doit s’en approcher.' },
      },
      {
        nom: 'Les coulures sous l’appui',
        texte: 'Sur une façade en bord de rue, la trace descend. Elle passe du rebord à l’enduit, puis au rebord du dessous. Fraîche, elle s’efface avec un linge humide. Tassée derrière un volet depuis des mois, elle devient une **poudre à ne pas inhaler** : l’ornithose, qui touche les poumons, se transmet par cette voie.',
        photo: { ...PH_FIENTES, legende: 'Un **dépôt sec** : sur un appui étroit, il déborde et tache l’étage inférieur.' },
      },
    ],
  },
  local: {
    titre: 'Un rebord, trois voisins : pourquoi la densité de Levallois-Perret change la façon de protéger',
    paras: [
      'Dans une ville aérée, un nettoyage de rebord ne concerne que vous. Ici, il y a une personne au-dessous, une autre à gauche, et un trottoir où l’on marche. Un **nettoyage soigneux** compte donc autant que la pose. Nous travaillons par petites quantités, en humidifiant sans détremper, et nous ramassons au lieu de pousser. C’est plus lent. C’est surtout plus courtois.',
      'Autre effet du manque de place : on range dehors. Un vélo pliant, un séchoir, des bouteilles, un carton d’emballage. Sur un balcon de trois mètres de long, ces objets forment une **cabane toute faite**. Avant de demander un devis, videz et regardez ce qui reste. Il arrive que le problème se réduise à un angle, et que le traitement demande bien moins de matériel que prévu.',
      'Vient la question du trajet. Une rue large de dix mètres environ se franchit en un battement d’ailes. Équiper une fenêtre peut envoyer l’oiseau sur celle d’en face, d’où une évidence : en matière de dépigeonnage, **les deux côtés de la rue** ont intérêt à se parler. Rien n’oblige à faire les travaux ensemble. Mais savoir que le trottoir pair est déjà protégé explique pourquoi le côté impair voit arriver du monde.',
      'Enfin, la hauteur ne suit pas les mêmes règles que la largeur. Une corniche au dernier étage peut être fine et facile à équiper sur le papier, et pourtant exiger une vraie réflexion sur l’accès, dans une rue à sens unique où un véhicule bloque tout. Nous examinons ce point **au moment du devis**, nacelle comprise si elle s’impose. Le reste, c’est-à-dire les fenêtres et les balcons, se fait de l’intérieur.',
    ],
  },
  intervention: {
    titre: 'Notre dépigeonnage à Levallois-Perret (92300), du mètre ruban à la dernière attache',
    etapes: [
      { t: 'Mesurer', x: 'Placez un mètre ou un stylo sur le support et photographiez. Ajoutez une vue de la fenêtre entière. Pour un rebord ou un balcon, le premier prix est de **150 € TTC**, pose comprise. Pour une cour, une corniche ou un toit, nous établissons un devis gratuit, selon les principes exposés sur la page [prix du dépigeonnage](/tarifs/pigeons).' },
      { t: 'Retenir', x: 'Le dépôt est humidifié, soulevé à la spatule et mis en sac. Gants, combinaison et masque adapté pour le technicien, fenêtres closes pour les pièces voisines. Puis vient la **désinfection** du support.' },
      { t: 'Ajuster', x: 'Les bandes de pics sont coupées à la longueur, le filet à la forme, le fil réglé en tension. Un essai avec le volet, le store et la fenêtre précède la fixation : la protection ne doit rien bloquer.' },
      { t: 'Regarder d’en face', x: 'Quand c’est possible, le contrôle se fait depuis le trottoir opposé. Un vide de la largeur d’une main se repère mieux de là. La pose est **couverte un an** : un contournement, et nous revenons régler.' },
    ],
  },
  cas: {
    titre: 'L’exterminateur n’est pas le métier qu’il vous faut : cinq petits espaces de Levallois-Perret',
    cas: [
      { t: 'Le studio à fenêtre unique', x: 'Situation type : une seule ouverture, un appui sali, et l’on n’aère plus. Le nettoyage et les pics prennent peu de temps, car tout est accessible du salon. On laisse libre la course du volet. Ensuite, la fenêtre s’ouvre de nouveau sans arrière-pensée.' },
      { t: 'Le climatiseur sur cour', x: 'Imaginons un appareil posé sur deux équerres, avec un creux de quinze centimètres au-dessous. Des tiges en dépassent. Une fois l’absence d’œuf vérifiée, un petit grillage ferme les côtés, à distance de la grille d’air, et des pics couronnent le capot.' },
      { t: 'La courette du rez-de-chaussée', x: 'Cas imaginé : au fond, un logement reçoit ce que quatre étages laissent tomber. Protéger sa seule fenêtre ne changerait rien. Il faut remonter la colonne, compter les appuis occupés, et proposer au syndic soit des pics partout, soit un filet horizontal.' },
      { t: 'L’enseigne du salon de coiffure', x: 'Dans ce scénario, le caisson lumineux mesure un mètre quatre-vingts. Il chauffe un peu, il est plat, il domine la porte. Une double ligne de pics sur le dessus règle l’affaire. Le gérant doit seulement vérifier à qui appartient la façade derrière le caisson.' },
      { t: 'Le balcon des vélos', x: 'Exemple : deux bicyclettes sous une housse, un printemps passé sans sortir, et une nichée dessous. On ne déplace pas les vélos. On protège la porte-fenêtre d’un papier collé pour ne pas effrayer les parents, et l’on revient après l’envol pour tout reprendre.' },
    ],
  },
  quiPaie: {
    titre: 'Fenêtre, balcon, bandeau de boutique : à la charge de qui à Levallois-Perret ?',
    paras: [
      '**Une fenêtre de location.** Laver l’appui et tenir le balcon propre font partie de l’entretien attendu d’un occupant, d’après la liste officielle des réparations locatives. Fixer des pics modifie en revanche le bien loué. Plus d’un ménage levalloisien sur deux est locataire : prenez l’habitude de demander l’accord du bailleur par écrit, avec la mesure et le devis.',
      '**Une façade d’immeuble.** L’aspect extérieur se règle dans le règlement de copropriété, que l’on soit propriétaire ou non de l’appartement. Même un filet couleur pierre peut demander une autorisation. Interrogez le syndic avant, pas après : personne n’aime démonter ce qu’il vient de payer. Pour les cas litigieux, lisez [qui prend en charge les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
      '**Un pied d’immeuble commercial.** L’enseigne est au commerçant, le bandeau de pierre à la copropriété, le store à celui qui l’a installé. Trois lignes sur le devis, donc, et trois payeurs possibles. Nous séparons les postes pour que chacun signe le sien sans attendre les autres.',
    ],
  },
  faq: [
    { q: 'Quelle largeur minimale faut-il à un pigeon pour se poser ?', a: 'Il n’existe pas de seuil magique : quelques centimètres peuvent servir de halte, un peu plus de couchage. Voilà pourquoi nous couvrons la profondeur entière du support. Une bande libre à l’arrière, contre le mur, suffit à le faire revenir.' },
    { q: 'Quel est le prix d’une pose de pics sur une fenêtre à Levallois ?', a: 'À partir de **150 € TTC** pour un balcon ou un rebord, nettoyage courant et fixation inclus. Plusieurs fenêtres ou un support en mauvais état se chiffrent sur photo. Le devis est gratuit ; les exemples figurent dans [nos prix pigeons](/tarifs/pigeons).' },
    { q: 'Mon volet roulant pourra-t-il encore se fermer ?', a: 'Oui, si la profondeur est mesurée volet baissé. Les pics se placent alors devant le tablier, ou bien nous proposons un fil tendu, moins encombrant. Dites-nous aussi si une moustiquaire ou un store descend au même endroit.' },
    { q: 'Je n’ai pas de recul pour photographier ma façade, comment faire ?', a: 'Traversez la rue et prenez-la depuis le trottoir opposé, ou demandez à la personne d’en face. À défaut, filmez en vous penchant le moins possible : bras à l’intérieur, téléphone tenu derrière le garde-corps. Une vidéo de dix secondes convient.' },
    { q: 'La rue de Levallois où j’habite est à sens unique : est-ce un obstacle ?', a: 'Pas pour un balcon ou une fenêtre, que l’on traite de l’intérieur. Pour une corniche ou une toiture, l’accès est étudié au devis, nacelle si besoin. Une rue étroite peut alors demander une autorisation d’occuper la chaussée.' },
    { q: 'Les pigeons passent d’un côté à l’autre de la rue : est-ce ma pose qui les envoie en face ?', a: 'C’est possible, un oiseau dérangé essaie le support le plus proche. Prévenez l’immeuble opposé avant les travaux. Il saura retirer les premières brindilles à temps, et vous éviterez un ping-pong de façade à façade.' },
    { q: 'Je loue un deux-pièces à Levallois-Perret : puis-je installer des pics sans percer ?', a: 'Un collage est envisageable sur un support propre, sec et solide. Il reste une modification : parlez-en au propriétaire. Une pierre friable ou une peinture qui cloque ne retiendra rien, et nous vous le dirons avant de commencer.' },
    { q: 'Ma cour est minuscule : peut-on y tendre un filet ?', a: 'Oui, c’est même un cas favorable, car la portée est courte. Il faut l’accord de la copropriété, des murs capables de recevoir le câble et un passage prévu pour l’entretien. Le gardien doit garder l’accès aux descentes d’eau.' },
    { q: 'Le parc de la Planchette explique-t-il les pigeons sur mon balcon ?', a: 'Un espace vert offre des arbres et quelques restes de goûter. Il ne fournit pas l’abri bâti que cherche un biset. Si l’oiseau dort chez vous, la cause se trouve sur votre balcon : un creux, du calme, un objet qui le cache.' },
    { q: 'J’habite près du périphérique : le bruit ne fait donc pas fuir les pigeons ?', a: 'Ils s’accoutument à un bruit régulier. Le mouvement proche les dérange davantage qu’un ronronnement lointain. C’est aussi pour cela qu’une bande sonore ou un ultrason ne nous paraît pas une réponse sérieuse.' },
    { q: 'Mon appui est couvert de tiges mais sans œuf : ai-je le droit de nettoyer ?', a: 'Un nid en cours de construction mérite un contrôle attentif, à deux heures différentes. S’il est réellement vide et abandonné, il se retire à l’humide. Le moindre doute impose de s’abstenir : voir [ce que l’on peut faire d’un nid](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Des œufs sont coincés derrière mon volet : puis-je le fermer ?', a: 'Non, vous risqueriez de les écraser, ce que la loi interdit. Laissez le volet dans sa position actuelle et occultez de l’intérieur. Comptez environ cinq semaines entre l’éclosion et les premiers vols, puis appelez pour la suite.' },
    { q: 'Pourquoi ne pas simplement mettre de l’huile ou du gel collant ?', a: 'Parce que ces matières engluent le plumage, coulent en été et retiennent la saleté. Elles peuvent condamner l’animal. Aucune substance de ce genre ne figure parmi nos solutions : nous occupons la place ou nous la fermons.' },
    { q: 'L’odeur près de la fenêtre peut-elle venir des fientes ?', a: 'Oui, surtout quand le dépôt est humide et confiné derrière un volet. L’aération répartit l’odeur sans la supprimer. Il faut enlever la matière, désinfecter, puis empêcher le retour. Une odeur forte peut aussi signaler un oiseau mort : ne le manipulez pas.' },
    { q: 'Mon bébé dort dans la pièce au rebord sali : que faire ce soir ?', a: 'Changez-le de chambre ou gardez cette fenêtre fermée. Ne grattez rien en sa présence. Si la trace est petite et fraîche, un essuie-tout mouillé suffit ; si elle est ancienne et poudreuse, attendez un nettoyage protégé.' },
    { q: 'Une protection se nettoie-t-elle ?', a: 'Oui, avec un peu d’eau et une brosse souple, sans appuyer. Une plume prise entre deux pics se retire à la pince. L’objectif est qu’aucun débris ne reforme un plancher. Un coup d’œil à chaque changement de saison convient.' },
    { q: 'Le commerce du rez-de-chaussée laisse des déchets dehors : vers qui me tourner ?', a: 'Vers lui d’abord, puis vers le syndic. Déposer de la nourriture qui attire les pigeons est interdit par l’article 120 du règlement sanitaire départemental. Des sacs ouverts posent aussi la question des rongeurs, voyez la [dératisation à Levallois-Perret](/deratisation/levallois-perret).' },
    { q: 'Travaillez-vous aussi à Clichy, à Neuilly ou dans le 17e ?', a: 'Oui. Les limites communales n’arrêtent pas les oiseaux : nous allons à Clichy, à Neuilly-sur-Seine, à [Courbevoie](/depigeonnage/courbevoie), à [Asnières-sur-Seine](/depigeonnage/asnieres-sur-seine) et dans le [17e arrondissement de Paris](/depigeonnage/paris-17).' },
    { q: 'Faut-il que je sois présent pendant l’intervention ?', a: 'Pour une fenêtre ou un balcon, quelqu’un doit ouvrir et dégager l’accès. Une personne de confiance convient. Pour une façade ou une toiture, c’est le gestionnaire qui nous accueille et indique les parties communes à emprunter.' },
    { q: 'Comment signaler une urgence à Levallois-Perret ?', a: 'Un message au **07 68 07 72 19**, avec la photo, l’adresse et un mot sur le danger : chute de débris, sol gras, oiseau prisonnier. Nous répondons tous les jours. Aucune majoration n’est appliquée le soir ni le week-end.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Levallois-Perret', 'densité, rues étroites en quadrillage, quartiers, île de la Jatte'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons à Levallois-Perret (92300) : sept mesures à retenir',
      points: [
        '**Quatre cotes** à noter : longueur, profondeur, pente, matière du support.',
        '**Volet et store** : mesurez-les en position fermée.',
        '**Appui étroit** : des pics. **Loggia** : un filet. **Ferronnerie** : un fil.',
        '**Ponte derrière un volet** : on ne le manœuvre plus.',
        '**Dépôt poudreux** : pièce fermée, matière mouillée, masque adapté.',
        '**Corniche, cour, toiture** : nous intervenons, prix sur devis.',
        '**Une fenêtre ou un balcon** : dès 150 € TTC, avec un an de garantie sur la pose.',
      ],
    },
    barometre: 'La taille des logements et la surface de la ville viennent de l’Insee et du découpage officiel ; ce que nous disons des pigeons, de sources publiques. Tout est référencé plus bas. Envie de voir le résultat sur un balcon ? [Le chantier en images](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un appui de fenêtre peut aussi intéresser un moineau, et une façade ancienne un martinet. Ces espèces sont protégées, leurs nids également : aucune fermeture dans ce cas. Vérifiez d’abord avec [notre page d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Dimensions et traitement anti-pigeons : comment choisir à Levallois-Perret',
      intro: 'Le bon traitement part de la forme, pas du catalogue. Un support est mince, large, creux, ajouré ou percé.',
      items: [
        { t: 'Mince : une rangée de pics', x: 'Appui, dessus de coffre, bord d’enseigne. Les tiges d’inox dépassent légèrement vers le vide pour interdire aussi le bord extérieur. La base est collée ou vissée selon la matière.' },
        { t: 'Large : plusieurs rangées, sans couloir', x: 'Sur une tablette profonde, un espace oublié entre deux lignes devient une place protégée du vent. On garnit jusqu’au mur, ou l’on change de solution pour un filet.' },
        { t: 'Creux : un filet au ras du cadre', x: 'Loggia, balcon, courette. Le câble fait le tour, la toile s’y accroche maille après maille. Bien réglée, elle se fait oublier et laisse sécher le linge.' },
        { t: 'Ajouré : le fil', x: 'Un garde-corps en ferronnerie ne supporte pas une rangée de tiges sans perdre son allure. Un fil fin, juste au-dessus de la lisse, rend la position instable.' },
        { t: 'Percé : le grillage', x: 'Trou de façade, ouverture de combles, vide autour d’une gaine. On ferme lorsque l’intérieur est inoccupé, en respectant toujours les arrivées d’air.' },
      ],
    },
    pourquoi: {
      titre: 'Un dépigeonnage à Levallois-Perret sans déranger tout l’immeuble : notre manière de faire',
      items: [
        { t: 'Du sur mesure, au sens propre', x: 'Bandes et toiles sont coupées aux cotes du support. Pas de surplus qui dépasse, pas de manque dans les coins.' },
        { t: 'Un ramassage au fur et à mesure', x: 'Les débris sont mis en sac dès qu’ils sont décollés, au lieu d’être poussés vers le vide. Les voisins du dessous apprécient.' },
        { t: 'Des volets qui marchent encore', x: 'Chaque pose est essayée avec les éléments mobiles de la fenêtre avant d’être fixée pour de bon.' },
        { t: 'Un prix rattaché à un endroit', x: 'Le devis nomme la fenêtre, le balcon ou la corniche. Vous pouvez en retenir une partie et remettre le reste.' },
        { t: 'Une équipe pour tous les niveaux', x: 'De l’appui du premier étage à la toiture, la même entreprise étudie le dépigeonnage et le réalise.' },
        { t: 'Une limite claire', x: 'Aucun animal tué ou attrapé. Si une nichée est là, le chantier se décale, quelle que soit l’impatience.' },
      ],
    },
    attente: {
      titre: 'D’ici le dépigeonnage à Levallois-Perret : les bons gestes dans un petit logement',
      faire: [
        'Glisser un **mètre ruban** sur l’appui et prendre la photo.',
        'Aérer par **une autre fenêtre**, si le logement en a une.',
        'Rentrer **vélo, séchoir et cartons** pour supprimer les cachettes.',
        'Prévenir la personne du **dessous** qu’un nettoyage est prévu.',
        'Demander à l’immeuble **d’en face** ce qu’il voit.',
      ],
      eviter: [
        'Pousser les saletés **dans la rue** avec une raclette.',
        'Claquer un volet derrière lequel un **oiseau couve**.',
        'Coller du **ruban double face** ou étaler une graisse.',
        'Se tenir debout sur l’**appui**, même une seconde.',
        'Laisser un **sac-poubelle** passer la nuit sur le balcon.',
      ],
      note: 'Le bruit vient d’une gaine ou d’une cloison et non de la fenêtre ? Avant d’accuser l’oiseau, écoutez avec [ce guide des bruits suspects](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'À Levallois-Perret, une fenêtre suffit parfois à résoudre la gêne. Le dépigeonnage reste alors au premier niveau de prix. Il monte avec le nombre d’appuis, la profondeur à garnir et, pour les parties hautes, l’accès.',
    garantie: {
      titre: 'Pose garantie un an : tester la protection au millimètre',
      paras: [
        'Les pigeons sont d’excellents contrôleurs. Dans les jours qui suivent, ils essaient le bord, puis le coin, puis le dessous. Observez sans intervenir. Si l’un d’eux parvient à se caler, relevez **l’endroit précis** et prévenez-nous : quelques centimètres de plus, un angle resserré, et le jeu s’arrête. Cette reprise est comprise pendant un an.',
        'Ne suspendez rien à un filet, ni guirlande ni pot. Ne pliez pas les tiges pour laver une vitre. Si vous changez de volet ou de climatiseur, avertissez-nous avant : une protection taillée pour l’ancien équipement ne conviendra peut-être plus au nouveau.',
      ],
    },
    pros: {
      titre: 'Boutiques, bureaux, copropriétés levalloisiennes : des surfaces réduites, des enjeux visibles',
      intro: 'Sur un trottoir étroit, le client passe sous votre enseigne, pas à côté. Une façade propre commence donc à deux mètres cinquante du sol.',
      items: [
        { t: 'Commerces de rue', x: 'Caisson, store banne, bandeau : une intervention en dehors des heures d’ouverture, à convenir ensemble, sur les lignes qui dominent la vitrine.' },
        { t: 'Restaurants et traiteurs', x: 'La terrasse réduite se débarrasse vite, le local des poubelles se ferme. La protection prend le relais au-dessus des tables. Le reste est détaillé dans [nos solutions professionnelles](/professionnels).' },
        { t: 'Syndics d’immeubles mitoyens', x: 'Quand deux bâtiments se touchent, une corniche peut se poursuivre de l’un à l’autre. Un relevé commun évite de s’arrêter à la limite. Voir l’accompagnement des [copropriétés](/professionnels/coproprietes).' },
        { t: 'Bureaux et hôtels', x: 'Appuis en série, climatiseurs, cours intérieures : on commence par les fenêtres que l’on n’ouvre plus à cause de l’odeur, puis on élargit étage après étage.' },
      ],
    },
    prevention: {
      titre: 'Un rebord sans intérêt pour les pigeons : cinq idées pour les logements de Levallois-Perret',
      items: [
        { t: 'Bouger les volets', x: 'Un battant toujours rabattu crée une niche parfaite. Ouvrez-le et refermez-le régulièrement, y compris dans la pièce qui sert de débarras.' },
        { t: 'Garder l’appui nu', x: 'Pas de cendrier, pas de pot vide, pas d’éponge à sécher. Un rebord lisse et passant retient moins l’attention qu’un rebord meublé.' },
        { t: 'Choisir des bacs profonds et pleins', x: 'Des plantes denses occupent la terre. Si vous attendez le printemps pour planter, rentrez le bac ou couvrez-le d’un grillage plat.' },
        { t: 'Finir le pain à table', x: 'Secouer la nappe par la fenêtre arrose trois étages et rassemble les oiseaux du pâté de maisons. La poubelle est à deux pas.' },
        { t: 'Contrôler le dessous des appareils', x: 'Avant l’été, passez une lampe sous le climatiseur et derrière la parabole. Les premières tiges se remarquent mieux avec un faisceau rasant.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Levallois-Perret (92300) : quand la rue est juste en dessous',
      paras: [
        'Un paquet de brindilles et de fientes prêt à tomber sur les passants, un trottoir gras devant une boutique, un oiseau pris derrière un volet, une évacuation de balcon bouchée qui menace le voisin : là, on n’attend pas. Écartez les gens, laissez la fenêtre fermée et **ne poussez rien vers le vide**.',
        'Le numéro de notre **société de dépigeonnage**, le **07 68 07 72 19**, fonctionne sept jours sur sept. L’urgence est traitée au même tarif qu’un rendez-vous ordinaire. Nous vous dirons, photo en main, si l’on sécurise tout de suite ou si la présence de petits interdit de toucher au nid. Un oiseau blessé se confie à un centre de soins spécialisé.',
      ],
    },
    mairieNote: 'La **mairie de Levallois-Perret** veille sur la voie publique, pas sur les fenêtres privées. Pour poser quelque chose en façade, adressez-vous au **propriétaire** et au **syndic**. Un dépôt de nourriture répété dans une rue ou un square peut lui être signalé.',
  },
}

export default fiche
