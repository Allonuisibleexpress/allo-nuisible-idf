import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92063',
  signes: {
    titre: 'Punaises de lit à Rueil-Malmaison : inspecter une chambre de maison ou d’appartement en six arrêts',
    intro: 'Une grande maison donne l’impression qu’il faut tout retourner. Non : l’insecte vit à portée d’un dormeur. Choisissez la chambre où quelqu’un se gratte, fermez la porte et avancez dans l’ordre de ces six images.',
    items: [
      'On la compare à une lentille, à un confetti brun. Retenez surtout sa forme : plus large à l’arrière, une petite tête, des antennes visibles. Premier arrêt, le dessous de la barre qui soutient les lattes.',
      'Elles ont la démarche des adultes et la couleur d’un grain de riz complet. Dans une villa de la **Jonchère**, regardez sous la passementerie d’un fauteuil placé près du lit.',
      'Un millimètre, un peu courbes, soudés au support. L’ongle ne les enlève pas facilement. Deuxième regard aux trous de vis laissés vides par un ancien réglage du lit.',
      'Autour d’une fente, elles forment une auréole ; le long d’un drap, des pointillés. Une housse à motifs les masque : retournez-la avant de juger.',
      'Le bras, le cou, la cheville sortie de la couette. Notez aussi qui ne se plaint pas : dans une fratrie, le silence de l’un n’innocente pas sa chambre.',
      'Vous le trouverez là où personne ne nettoie parce que personne ne démonte. Refermez, sortez de la pièce sans rien emporter et envoyez-nous l’image.',
    ],
  },
  chiffres: {
    titre: 'Des pavillons, des tours et des propriétaires : Rueil-Malmaison chiffrée pour comprendre le traitement des punaises de lit',
    intro: 'La plus vaste commune du département cumule grands logements et longue occupation. Ces dix lignes de l’Insee expliquent pourquoi nous passons ici plus de temps à écouter avant d’ouvrir la première valise de matériel.',
    lignes: [
      { i: 'Propriétaires', v: '18 900 ménages, soit 51,4 %', x: 'Un foyer sur deux environ commande lui-même l’intervention. Le devis doit donc parler clair, sans intermédiaire.' },
      { i: 'Logements de cinq pièces ou plus', v: '8 242, soit 22,4 %', x: 'La taille n’est pas un problème, l’oubli d’une pièce en est un. Faites la liste des lits avant l’appel.' },
      { i: 'Maisons', v: '8 415, soit 20,8 %', x: 'Leur nombre a légèrement augmenté depuis 2017, où l’on en comptait 8 166.' },
      { i: 'Présents depuis dix ans ou plus', v: '16 797 ménages, soit 45,7 %', x: 'Avec quatre pièces par logement en moyenne, ils ont eu le temps d’aménager, d’agrandir et de stocker.' },
      { i: 'Constructions de 1971 à 1990', v: '11 768 résidences principales, soit 33,7 %', x: 'La période la mieux représentée : lits encastrés, placards sur mesure, chambres en entresol.' },
      { i: 'Constructions de 1946 à 1970', v: '10 221, soit 29,3 %', x: 'Des résidences et des barres dont les conduits relient les étages, un point que nous abordons avec le gestionnaire.' },
      { i: 'Logements HLM loués vides', v: '7 489, soit 20,4 %', x: 'Occupés depuis 15,1 ans en moyenne. Le bailleur connaît l’historique des appartements mitoyens, demandez-le-lui.' },
      { i: 'Habitants de 80 ans ou plus', v: '4 450, soit 5,4 %', x: 'Pour eux, l’horaire, le port des charges et le choix de la méthode se discutent avant la date.' },
      { i: 'Couples sans enfant à la maison', v: '8 126 ménages, soit 21,9 %', x: 'Des chambres libérées, des lits qui restent faits. Une vérification à chaque saison suffit à les garder sous contrôle.' },
      { i: 'Hôtels', v: '11 établissements, 890 chambres', x: 'Six sont classés 4 étoiles, pour 576 chambres. S’y ajoute une résidence de tourisme de 72 places.' },
    ],
    note: 'D’après l’Insee : recensement de la population 2023, parc hôtelier au 1er janvier 2026. Ces valeurs situent un habitat et ne permettent pas d’estimer des infestations. Les chiffres qui portent réellement sur l’insecte sont rassemblés dans notre [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit : le traitement adapté à votre village de Rueil-Malmaison',
    intro: 'Des bords de Seine à Buzenval, les intérieurs n’ont rien de commun. Voici comment nous organisons la visite dans six d’entre eux.',
    lignes: [
      { l: 'Pavillon des Coteaux ou du Plateau', risque: 'Chambres du haut, palier, lit d’appoint du bureau', methode: 'Froid et vapeur, étage traité dans la même journée', preparer: 'Afficher un plan des lits sur la porte d’entrée' },
      { l: 'Villa de la Malmaison', risque: 'Fauteuils garnis, boiseries, rideaux doublés', methode: '**Neige carbonique** sur les tissus, vapeur testée sur une partie cachée du bois', preparer: 'Rassembler les objets précieux dans une pièce non touchée' },
      { l: 'T4 au Clos des Terres Rouges', risque: 'Chambre d’enfants, canapé, conduits communs', methode: 'Protocole **mixte**, logements reliés vus à la même période', preparer: 'Donner au bailleur deux numéros de téléphone joignables' },
      { l: 'Appartement à Rueil-sur-Seine', risque: 'Canapé d’angle, lit coffre, panneaux de tête de lit', methode: '**Cryogénie** seule si l’infestation est récente', preparer: 'Séparer les modules du canapé sans les sortir du salon' },
      { l: 'Chambre médicalisée à domicile', risque: 'Lit articulé, matelas à air, fauteuil de repos', methode: 'Froid ou vapeur, horaire calé sur les soins', preparer: 'Appeler le loueur du matériel et l’équipe soignante' },
      { l: 'Studio au rez-de-jardin d’une maison', risque: 'Clic-clac, tapis, porte de communication', methode: 'Studio et couloir commun traités ensemble', preparer: 'Prévenir l’occupant une semaine avant, par écrit' },
    ],
    fin: 'À partir de 290 € TTC pour un studio ou un T1, avec les deux passages. Pour une maison, nous établissons un devis gratuit sur la base des pièces atteintes ; les règles de calcul se trouvent sur la page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Rueil-Malmaison, grandes maisons et petites habitudes : le guide anti-punaises de lit',
    intro: 'Un salon où l’on s’endort devant un film, une chambre prêtée, une buanderie en désordre : dans un logement spacieux, l’insecte profite moins de la place que des automatismes.',
    blocs: [
      {
        t: 'La buanderie : tracer un sens de circulation pour le linge',
        paras: [
          'Dans une maison, le linge marche plus que nous. Il descend en vrac, attend au pied de la machine, remonte plié dans la même panière. Cette panière est le vrai problème. Elle reçoit le sale le lundi, le propre le mardi et le chat le mercredi. En cas d’infestation, elle **recontamine ce que l’on vient de laver à 60 °C**, et l’on croit que la lessive ne marche pas.',
          'Séparez les deux trajets. Pour descendre, des sacs fermés, un par chambre, que l’on vide directement dans le tambour ; le sac suit s’il est lavable, sinon il part à la poubelle dans un second sachet. Pour remonter, une corbeille rigide et claire, qui ne touche jamais le sol de la buanderie. Un trait de ruban coloré suffit à distinguer les deux.',
          'Le sèche-linge est la meilleure machine de la pièce, à condition de laisser de l’air entre les draps. Un tambour bourré reste tiède en son centre. Quant aux oreillers, plaids et tapis de lit que l’on repousse « à plus tard », listez-les sur la porte : ce sont eux que l’on oublie. Une fois le traitement des punaises de lit terminé, gardez ce circuit pour les retours de vacances. Il ne demande aucun effort, seulement une place pour chaque contenant.',
        ],
      },
      {
        t: 'Le canapé d’angle : la plus grande cachette du rez-de-chaussée',
        paras: [
          'On y regarde un film, on s’y endort, on y couche un enfant fiévreux. Le grand canapé modulable remplit les conditions d’un lit, sans jamais en recevoir l’entretien. Ses éléments sont accrochés entre eux par des griffes métalliques, avec une fente de deux doigts où tombent les miettes, les télécommandes et, parfois, autre chose.',
          'Un dimanche, décrochez les modules sans les éloigner. Examinez les faces qui se touchent d’ordinaire : elles n’ont pas vu le jour depuis la livraison. **Retournez chaque élément sur un drap**, observez la toile de protection, les pieds vissés, les passages d’élastiques. Terminez par les coussins, fermeture ouverte, coin par coin.',
          'Si vous découvrez une trace, remettez les modules en place et bannissez les siestes jusqu’à notre venue. Un canapé en tissu passe à la neige carbonique, module après module ; un modèle en cuir demande de travailler surtout les coutures et la structure. Le remplacer d’abord serait une fausse économie : le nouveau arriverait dans une pièce où les plinthes et le tapis n’ont pas été contrôlés. Notre article sur [les punaises de lit dans un canapé](/blog/punaises-de-lit-canape) montre chaque point d’inspection. Comptez aussi les coussins décoratifs : ce sont les premiers à partir en promenade d’une pièce à l’autre, et les derniers que l’on pense à inspecter. Un passage en machine à 60 °C règle leur cas.',
        ],
      },
      {
        t: 'Échanger sa maison pour les vacances',
        paras: [
          'Vous partez à Lisbonne, une famille portugaise dort dans vos lits. Le principe est joli et repose sur la confiance. Ajoutez-y un document, un seul, joint aux explications sur la chaudière : l’état de la literie avant le départ, en quatre photos, et **la demande de faire la même chose** de l’autre côté. Présentée ainsi, elle n’offense personne.',
          'Préparez les chambres comme un hôte. Draps unis, dessous de lit dégagés, un support pour les bagages dans chaque pièce. Laissez deux sacs à linge et indiquez la température de lavage. Mentionnez aussi ce qu’il faut faire en cas de doute : vous prévenir tout de suite, ne rien pulvériser, garder l’insecte sous un ruban adhésif.',
          'Au retour, résistez à l’envie de vous écrouler. Faites d’abord le tour des lits où d’autres ont dormi, à l’aide de vos photos de départ. Vos propres valises restent dans l’entrée ou sous l’auvent. Si quelque chose cloche, écrivez à la famille sans accuser : chacun a pu être exposé, chez l’autre ou en route. Un message précis lui permettra de surveiller sa maison. Et si votre voyage comprenait une étape à l’hôtel, dites-le-nous également, car la chronologie nous aide à cibler les chambres. Le plaisir de l’échange reste intact, et la vérification complète d’une chambre prend moins de temps que l’arrosage du jardin. Les gestes à faire dans une chambre inconnue sont décrits dans [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Une jeune au pair arrive avec sa valise : bien l’accueillir, bien l’informer',
        paras: [
          'Elle vient pour un an, elle ne connaît personne et elle va occuper une chambre qui servait de débarras. Commencez par cette chambre. Videz-la, lavez les textiles, contrôlez le lit avec une lampe, puis montrez-lui le résultat à son arrivée. Vous lui prouvez que la pièce est saine et vous lui apprenez, sans discours, à quoi ressemble **un lit en ordre**.',
          'Prévoyez une étagère pour sa valise, vide ou pleine, plutôt qu’un coin sous le sommier. Offrez-lui une lessive le premier soir ; après un long trajet, c’est un vrai cadeau. Et dites-lui simplement, dans une langue qu’elle comprend, qu’un bouton au réveil se signale et que personne ne le lui reprochera.',
          'La honte et la peur de perdre sa place font taire plus sûrement que l’ignorance. Une employée logée peut se gratter un mois sans oser en parler. Si une trace apparaît, traitez sa chambre avec la même exigence que la vôtre, contrôlez les lits des enfants dont elle s’occupe et expliquez-lui le déroulement des deux passages. Elle ne prend rien en charge, bien entendu. Dites-lui aussi que ses vêtements lui seront rendus : la crainte de tout voir partir à la poubelle est courante, et sans fondement. Le traitement des punaises de lit épargne les objets, il ne les condamne pas.',
        ],
      },
      {
        t: 'Un lit médicalisé entre dans la maison',
        paras: [
          'Après une chute ou une opération, un technicien livre un lit articulé, un matelas à air, une potence. Le matériel est loué ; il a servi ailleurs et doit vous être remis nettoyé. Demandez-le sans gêne, puis jetez un œil au châssis, sous le relève-buste et autour du boîtier électrique. Ces quelques minutes évitent bien des questions ensuite.',
          'L’autre précaution concerne l’ancien lit. On le pousse contre le mur pour libérer la place, ou on le monte dans la chambre voisine. S’il était atteint sans que personne ne le sache, vous venez de **placer un foyer à un mètre d’un malade**. Vérifiez-le avant le déménagement, et laissez un espace libre autour du nouveau.',
          'En cas d’infestation, la priorité va au confort et à la sécurité du patient. Appelez avec le nom du matériel et les heures de passage des soignants. Le froid et la vapeur n’exposent pas la literie à un insecticide, mais certains équipements électriques ou gonflables réclament des précautions : nous voyons ce point avec le loueur. Pendant l’intervention, installez la personne dans une autre pièce, sur un fauteuil contrôlé, avec une couverture sortie de la machine. Elle retrouve son lit dès que tout est sec. Prévenez aussi la personne chargée de la toilette : elle verra la peau et les draps chaque jour, et pourra vous alerter au premier signe nouveau.',
        ],
      },
      {
        t: 'Se séparer : partager les meubles sans doubler le problème',
        paras: [
          'On compte les chaises, on se répartit les lits des enfants, on cherche vite un appartement. Dans cette période, personne ne regarde sous les lattes. Or une séparation coupe un logement en deux, et peut donc aussi couper une infestation en deux. Le moment le plus favorable pour vérifier est **la semaine où tout se trouve encore au même endroit**.',
          'Entendez-vous sur une chose au moins : un contrôle commun de chaque couchage avant le premier carton. S’il révèle une trace, un seul traitement, dans une seule maison, coûte moins cher que deux interventions dans deux logements. Le devis peut porter vos deux noms. L’attestation aussi, ce qui évitera de rejouer la scène six mois plus tard.',
          'Si le partage est déjà fait, prévenez l’autre dès le premier indice, par un message neutre et une photo. Les enfants n’ont pas à porter cette information d’un parent à l’autre, ni à entendre d’où vient l’insecte. Nous pouvons recevoir vos deux appels séparément et proposer des dates proches, afin que les deux chambres soient traitées sur la même quinzaine. Pour comprendre pourquoi un seul logement oublié relance tout, lisez [quand les punaises reviennent après traitement](/blog/punaises-de-lit-reviennent-apres-traitement). Un dernier conseil, très matériel : photographiez les lits au moment du partage, étiquettes visibles. Chacun saura plus tard lequel avait été contrôlé.',
        ],
      },
      {
        t: 'Aux Terres Rouges : trois portes fermées et tout recommence',
        paras: [
          'Une intervention groupée dans une tour ou une barre se joue sur la liste des présents. Prenons dix logements à contrôler. Sept s’ouvrent, trois restent clos : une personne au travail, une en vacances, une qui a peur de la facture. Si l’un de ces trois abrite le foyer de départ, les sept autres seront revisités avant la fin du mois.',
          'La solution n’est pas de menacer, mais de lever la bonne objection. Au travailleur, on propose le soir ou le samedi. À la personne absente, un dépôt de clés contre signature. À celle qui craint de payer, une phrase du bailleur : dans un logement loué, **la désinsectisation n’est pas à sa charge**. L’affichette du hall gagnerait à commencer par là.',
          'Vous pouvez aider à votre échelle. Demandez à vos voisins s’ils ont bien reçu la date, proposez d’ouvrir pour quelqu’un, traduisez la consigne pour une dame du troisième. Le jour de la visite, laissez l’accès au tableau et aux trappes. Et si un logement n’a pas pu être vu, exigez que cela soit écrit dans le compte rendu, avec une nouvelle date. Un oubli reconnu se rattrape, un oubli passé sous silence s’installe. Le traitement des punaises de lit d’une cage d’escalier réussit quand chacun connaît la date, la durée et la raison de la visite. Nos explications sur le [parc social](/blog/punaises-de-lit-hlm-logement-social) peuvent être imprimées et affichées.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Une maison des Coteaux, un canapé suspect : l’intervention contre les punaises de lit racontée du salon à l’étage',
    intro: 'Situation type d’un couple dont les enfants sont partis. Monsieur s’endort chaque soir devant la télévision ; Madame n’a jamais eu de bouton. Le point de départ n’est pas celui que l’on croit.',
    etapes: [
      { t: 'La surprise', x: 'Le lit conjugal est intact, le canapé d’angle ne l’est pas. Une photo de la jonction des modules nous suffit pour confirmer.' },
      { t: 'La proposition', x: 'Devis pour le salon et la chambre, contrôle du reste de la maison. Le couple compare, pose ses questions, puis valide par message.' },
      { t: 'Les gestes d’attente', x: 'Plus de sieste sur le canapé, plaids à 60 °C, jeux de société écartés. Le tapis n’est pas secoué au jardin, il reste sur place.' },
      { t: 'La grande visite', x: 'Modules séparés et traités par le froid, plinthes et tapis à la vapeur. La chambre reçoit une inspection complète et une housse de matelas est conseillée.' },
      { t: 'La petite visite', x: 'Dix à quinze jours plus tard. Moins longue, tout aussi importante : elle recherche les larves que l’on ne pouvait pas voir la première fois.' },
      { t: 'La liberté retrouvée', x: 'Le canapé reprend du service, l’attestation est classée. Pendant douze mois, une nouvelle trace dans les pièces traitées déclenche la garantie.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Rueil-Malmaison : choisir une entreprise quand on est propriétaire',
    intro: 'Personne ne valide le devis à votre place. Prenez dix minutes pour vérifier ces six points, ils pèsent plus que la date la plus proche.',
    criteres: [
      { t: 'Le prix par pièce atteinte', x: 'Une maison de six pièces dont une seule est touchée ne se facture pas comme une maison entière. Demandez cette précision par écrit.' },
      { t: 'La recherche du point de départ', x: 'Lit, canapé, fauteuil ? Une société de désinsectisation sérieuse cherche où tout a commencé avant de choisir ses outils.' },
      { t: 'Le respect des matières', x: 'Cuir, soie, bois verni : la question doit être posée avant, avec un essai discret si nécessaire. Exigez des réponses, pas des sourires.' },
      { t: 'La certification', x: 'Le **Certibiocide** est obligatoire pour l’usage des insecticides professionnels. Son titulaire doit être présent, pas seulement cité.' },
      { t: 'La disponibilité réelle', x: 'Un exterminateur qui annonce la date du second passage en même temps que celle du premier a organisé son travail. Prenez-la en note.' },
      { t: 'La couverture après travaux', x: 'Garantie d’un an, conditions lisibles, attestation remise : cela se relit au calme, le soir, avant de signer.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles infester un canapé sans toucher le lit ?', a: 'Oui, si quelqu’un s’y endort régulièrement. L’insecte s’installe à côté de son repas, quel que soit le meuble. Contrôlez les jonctions, la toile du dessous et les coussins. Inspectez ensuite le lit par prudence, car le dormeur fait le lien entre les deux. Cessez les siestes sur ce canapé jusqu’au traitement.' },
    { q: 'Nous échangeons notre maison cet été : comment éviter les mauvaises surprises ?', a: 'Photographiez les lits avant de partir et demandez à l’autre famille d’en faire autant. Au retour, contrôlez les couchages utilisés et videz vos valises loin des chambres. Lavez à 60 °C les textiles qui le supportent. Un doute après le séjour se partage tout de suite, avec une photo, afin que les deux maisons soient vérifiées.' },
    { q: 'Peut-on traiter la chambre d’une personne qui a un lit médicalisé ?', a: 'Oui, en préparant la visite avec les soignants et le loueur du matériel. Le froid et la vapeur évitent d’appliquer un insecticide sur la literie, mais les parties électriques et le matelas à air demandent des précautions. La personne attend dans une autre pièce. Indiquez-nous les heures de soins dès le premier appel.' },
    { q: 'Le sèche-linge tue-t-il les punaises de lit ?', a: 'Oui, si la chaleur est maximale et atteint tout le tissu. Comptez une bonne demi-heure et ne remplissez pas trop le tambour. C’est une solution utile pour des vêtements secs que l’on ne veut pas laver. Rapportez-les ensuite dans un contenant propre : la panière du sale annulerait votre effort.' },
    { q: 'Qui paie si mon employée logée a des punaises de lit dans sa chambre ?', a: 'C’est à vous d’organiser et de régler le traitement, puisque vous mettez la chambre à disposition. Ne lui demandez pas d’avance. Faites inspecter également les autres chambres, en particulier celles des enfants qu’elle garde. Rassurez-la sur ses affaires : le linge se lave, le reste se contrôle, rien n’est jeté d’office.' },
    { q: 'Que demander en priorité lors d’un appel d’urgence pour une maison ?', a: 'Demandez comment protéger les pièces encore saines en attendant la visite. Nous vous dirons quels passages limiter, quoi laver, où dormir. Préparez le nombre de niveaux, la liste des lits et la date du premier bouton. Nous intervenons chaque jour de la semaine, dimanche compris, au même tarif, et le prix est donné avant le départ.' },
  ],
}
export default plus
