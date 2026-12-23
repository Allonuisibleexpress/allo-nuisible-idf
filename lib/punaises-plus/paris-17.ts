import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75117',
  signes: {
    titre: 'Punaises de lit à Paris 17e : ce que montrent un lit superposé, une cloison neuve et un vieux canapé',
    intro: 'Des Ternes aux Épinettes, les murs n’ont pas le même âge et les cachettes non plus. Regardez d’abord où l’on dort, ensuite de quoi la pièce est faite. Ces six photos vous guident.',
    items: [
      'Vue de dessus, elle évoque un bouton de chemise brun. Sur un **lit superposé** en métal, contrôlez l’embout des tubes : le capuchon en plastique ne ferme jamais tout à fait.',
      'Elles ont déjà la silhouette de l’adulte, en miniature et en plus clair. Cinq stades se succèdent, et chacun réclame un repas.',
      'Une femelle en pond de 200 à 500 au cours de sa vie. Aux **Épinettes**, cherchez-les derrière la plinthe en bois ; dans le neuf, autour du boîtier de prise.',
      'Quand la tache traverse le drap et marque aussi le protège-matelas, elle vient d’un insecte qui revient au même endroit, nuit après nuit.',
      'Un seul enfant sur deux se gratte, dans la même chambre ? Cela oriente vers son lit, sans innocenter l’autre. Comparez les deux matelas avec la même lampe.',
      'Sous le tissu d’un canapé des **Batignolles**, une bande entière est occupée. L’assise paraissait nette ; le problème commençait dix centimètres plus bas.',
    ],
  },
  chiffres: {
    titre: 'Le 17e en chiffres : une grande ville dans Paris, et ses angles morts face aux punaises de lit',
    intro: 'Avec 107 526 logements, le 17e a le parc d’une grande ville. On y trouve de tout, y compris du récent, ce qui le distingue nettement des arrondissements du centre.',
    lignes: [
      { i: 'Logements achevés de 2006 à 2020', v: '3 576, soit 4,3 %', x: 'Une part que le centre de Paris n’atteint pas. Le béton neuf ne protège de rien : les lits, eux, viennent d’ailleurs.' },
      { i: 'Logements achevés de 1919 à 1945', v: '18 288, soit 21,8 %', x: 'Plus d’un sur cinq. L’entre-deux-guerres : quand l’immeuble a une cave ou un cellier, incluez-les dans la conversation, surtout s’ils abritent un matelas.' },
      { i: 'Logements achevés avant 1919', v: '32 260, soit 38,4 %', x: 'Le bâti ancien n’est pas la règle ici. Vérifiez l’année de votre immeuble avant de suivre un conseil général.' },
      { i: 'Familles monoparentales', v: '7 200, contre 6 503 en 2012', x: 'Des semaines coupées en deux, avec des sacs d’enfants qui connaissent le chemin mieux que les parents.' },
      { i: 'Enfants de moins de 15 ans', v: '22 589, soit 14,2 %', x: 'Crèches, nourrices, goûters, classes vertes : la vie sociale commence tôt, celle des couvertures aussi.' },
      { i: 'Appartements', v: '104 490, soit 97,2 % des logements', x: 'On habite les uns au-dessus des autres. Le plafond d’une chambre est le plancher d’une autre.' },
      { i: 'Logements de deux pièces', v: '25 697, soit 30,6 %', x: 'La taille la plus courante, celle où le canapé finit par devenir un vrai lit de semaine.' },
      { i: 'Résidences secondaires et occasionnelles', v: '10 696, contre 5 816 en 2012', x: 'Leur nombre a presque doublé en onze ans, et avec lui celui des couchages sans surveillance régulière.' },
      { i: 'Logements vacants', v: '12 790, contre 9 598 en 2017', x: 'Trois mille de plus en six ans. Un logement vide entre deux familles mérite un regard avant le camion.' },
      { i: 'Hôtels au 1er janvier 2026', v: '123 hôtels, 7 668 chambres', x: 'Des établissements d’une soixantaine de chambres en moyenne, dont l’activité suit le rythme des salons.' },
    ],
    note: 'Insee : recensement 2023 pour la population, les ménages et les logements ; hébergement touristique au 1er janvier 2026. Le classement par âge du bâti concerne les résidences principales construites avant 2021. Rien ici ne mesure les infestations : pour cela, notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) rassemble les études disponibles.',
  },
  logements: {
    titre: 'Neuf, ancien ou social : le traitement des punaises de lit adapté à votre immeuble du 17e',
    intro: 'Trouvez d’abord votre type d’immeuble, puis la pièce concernée. Dans un arrondissement aussi vaste, deux rues voisines peuvent demander deux approches.',
    lignes: [
      { l: 'Résidence récente à Clichy-Batignolles', risque: 'Prises encastrées, plaques de plâtre, placard coulissant', methode: '**Neige carbonique** sur le lit, contrôle des boîtiers', preparer: 'Signaler au gestionnaire, garder les plaques en place' },
      { l: 'Logement social aux Épinettes', risque: 'Lits superposés, canapé du séjour, gaine', methode: 'Protocole **mixte**, avec les logements atteints à la même date', preparer: 'Écrire au bailleur, dater chaque relance' },
      { l: 'Immeuble d’entre-deux-guerres', risque: 'Cellier, placard d’entrée, parquet à lames étroites', methode: '**Vapeur sèche** sur les lames, froid sur les literies', preparer: 'Ne pas descendre la literie à la cave' },
      { l: 'Appartement d’assistante maternelle', risque: 'Lits pliants, tapis d’éveil, matelas de sieste', methode: 'Froid et vapeur, un jour sans accueil', preparer: 'Laver les gigoteuses, prévenir les parents' },
      { l: 'Grand logement des Ternes', risque: 'Chambre de service rattachée, lits d’invités', methode: 'Inspection complète, traitement des pièces touchées', preparer: 'Rassembler les clés, y compris celle du sixième' },
      { l: 'Chambre d’hôtel près de la porte Maillot', risque: 'Tête de lit, bureau, repose-valise', methode: 'Cryogénie entre deux congrès, chambres mitoyennes vues', preparer: 'Anticiper les dates de forte occupation' },
    ],
    fin: 'Studio ou T1 : comptez 290 € TTC au minimum pour un traitement des punaises de lit, deux passages compris. Pour une famille en trois ou quatre-pièces, le chiffrage est gratuit et dépend des chambres atteintes. En logement social, transmettez notre devis au bailleur sans avancer les frais. Voir [les tarifs détaillés](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit dans le 17e : le guide des familles, des voisins et des nouveaux immeubles',
    intro: 'On vient au 17e pour une école, une place de crèche, un appartement neuf ou un salon professionnel. Sept situations du quotidien, dans l’ordre où elles se présentent au fil d’une année.',
    blocs: [
      {
        t: 'Entrer le premier dans un appartement neuf : l’illusion de la page blanche',
        paras: [
          'Les murs sentent encore l’enduit, les plastiques protègent les plinthes, personne n’a jamais dormi là. À Clichy-Batignolles, emménager dans du neuf donne le sentiment de repartir de zéro. Côté béton, c’est vrai. Côté meubles, on repart exactement [d’où l’on vient](/blog/comment-attrape-t-on-des-punaises-de-lit). Dans une tour livrée en une saison, cinquante familles apportent cinquante literies en quelques semaines, par le même ascenseur bâché.',
          'Votre avantage, c’est la visibilité. Sur une peinture blanche et un sol clair, la moindre tache ressort. **Photographiez les chambres vides**, puis une fois par mois l’angle derrière le lit. Repérez l’emplacement des prises et des boîtiers sur les cloisons de plâtre : l’espace derrière la plaque est continu, et l’insecte y passe sans rencontrer d’obstacle.',
          'Si un voisin signale un cas pendant les premiers mois, ne cherchez pas le responsable dans l’ordre d’arrivée des camions. Prévenez le gestionnaire, demandez un point sur les logements mitoyens, et surtout ne percez pas la cloison pour « voir ». Les réserves de fin de chantier se traitent avec le constructeur ; les punaises, elles, relèvent d’un professionnel. Ce sont deux courriers différents.',
        ],
      },
      {
        t: 'Quinze duvets dans le salon : l’anniversaire qui dure jusqu’au matin',
        paras: [
          'Neuf ans, quinze invités, une nuit de fous rires. Les sacs de couchage sortent des placards, certains n’ont pas vu l’air depuis la colonie de juillet. Ils passent douze heures côte à côte sur la moquette, puis repartent sous les bras. Aucun parent ne va réclamer un certificat à l’entrée, et heureusement. Il suffit d’organiser l’espace.',
          'Installez tout le monde au salon plutôt que dans la chambre de votre enfant. Tendez **un grand drap clair sous les duvets**, que vous roulerez le lendemain avec miettes et confettis. Les manteaux et les sacs restent dans l’entrée. Les peluches invitées dorment avec leur propriétaire, pas dans le coffre à jouets. Le drap part à 60 °C, l’aspirateur passe, son contenu descend dehors.',
          'Quand votre enfant revient d’une nuit ailleurs, videz son duvet avec lui dans la baignoire, en jeu plutôt qu’en alerte. Et si une famille vous écrit quelques jours plus tard, remerciez-la. Elle vient de faire ce que tout le monde redoute. Contrôlez les lits pendant quelques semaines, sans traiter par précaution : on ne traite que ce que l’on a trouvé.',
        ],
      },
      {
        t: 'Garder des enfants chez soi : lits pliants, siestes et confiance des parents',
        paras: [
          'Une assistante maternelle des Batignolles accueille trois petits. Chacun a son lit pliant, sa gigoteuse, son lapin. L’après-midi, le séjour devient dortoir. Le soir, tout se range derrière une porte, à côté des manteaux. La question des punaises l’inquiète davantage que d’autres, parce qu’elle engage son métier et la confiance de trois familles.',
          'Donnez à chaque enfant un sac de sommeil identifié, lavé à intervalles réguliers et **jamais empilé avec celui d’un autre**. Les lits pliants se contrôlent aux angles, dans l’ourlet du filet et sous la planche. Un tour chaque vendredi, noté sur le cahier de liaison, fait partie du soin au même titre que les ongles et les biberons. Il rassure, à condition d’en parler normalement.',
          'Si un insecte est trouvé, prévenez les parents dans la journée, avec les faits et la date de l’intervention. Demandez-leur de regarder chez eux, sans supposer d’où vient l’animal. Votre service de protection maternelle peut répondre à vos questions sur la reprise de l’accueil. De notre côté, la méthode est choisie en tenant compte de l’âge des enfants, et le traitement des punaises de lit se cale sur une journée sans garde.',
        ],
      },
      {
        t: 'Trois enfants, deux lits superposés : chercher en hauteur comme en bas',
        paras: [
          'Dans un trois-pièces familial, la chambre des enfants ressemble à une cabine de bateau. L’un dort en haut, l’autre dessous, le troisième sur un tiroir qui coulisse. Quand la cadette se plaint, on inspecte son matelas. On oublie que les punaises utilisent la structure entière : montants, échelle, vis, lattes du dessus qui forment le plafond de celui du dessous.',
          'Prenez-vous-y à deux, un samedi matin. L’un éclaire, l’autre regarde. Commencez par le lit du haut, vu d’en dessous. **Passez ensuite aux trous de réglage**, ces perçages inutilisés qui permettent de changer la hauteur de l’échelle : ils ont exactement le bon diamètre. Terminez par la barrière de sécurité et les stickers décollés. Les livres glissés entre le matelas et le mur complètent l’inventaire.',
          'Ne séparez pas les enfants pour la nuit suivante. En envoyer un sur le canapé et un autre chez vous ouvre deux nouveaux terrains. Changez les draps, éloignez la structure du mur, expliquez avec des mots simples. Un enfant de sept ans comprend très bien qu’un insecte dort le jour et se promène la nuit, et il préfère cette explication au silence des adultes.',
        ],
      },
      {
        t: 'Le matelas à la cave, la couette au cellier : ce que l’on descend sans y penser',
        paras: [
          'Les immeubles d’entre-deux-guerres ont de vraies caves, et l’on y range tout ce que l’on n’ose pas jeter. Après une nuit de piqûres, le premier mouvement consiste à y descendre le matelas. L’escalier est étroit, on frôle la rampe, on pose l’objet contre la porte du voisin pour chercher la clé. En dix minutes, le problème d’une chambre a visité six étages.',
          'Une cave n’est pas un lieu de vie pour la punaise : personne n’y dort. Un matelas infesté qui y attend peut toutefois rester occupé plusieurs mois, puis remonter lorsque la famille reçoit un cousin. **Inscrivez la date et la raison sur tout ce que vous descendez.** « Matelas, mars, taché » évite à votre conjoint une très mauvaise idée l’année suivante.',
          'Le bon réflexe est de laisser la literie dans la chambre et d’attendre l’avis d’un exterminateur. Un matelas en bon état [ne se jette pas](/blog/punaises-de-lit-faut-il-jeter-son-matelas), il se traite sur place, à condition d’y être encore. Si l’on décide de s’en séparer, il est emballé dans la pièce, fermé au ruban, marqué, puis confié au service des encombrants. Notre article sur [les traces dans les draps](/blog/taches-noires-draps-punaises-de-lit) vous aidera à vérifier que la tache venait bien d’un insecte.',
        ],
      },
      {
        t: 'Épinettes, logement social : comment être entendu sans attendre six mois',
        paras: [
          'Vous avez appelé le gardien, qui a transmis. Vous avez rappelé, on vous a noté. Entre-temps, le voisin du quatrième a acheté trois bombes et celui du deuxième dort chez sa sœur. Un signalement oral se perd, un dossier laisse une trace. Constituez le vôtre en une soirée : photos datées, nom de la pièce, date de la première piqûre, copie de chaque message.',
          'Envoyez ensuite **un seul courrier complet** au bailleur plutôt que dix relances incomplètes. Demandez une date d’inspection et la vérification des logements qui touchent le vôtre. La loi du 6 juillet 1989 l’oblige à fournir un logement exempt de nuisibles. Si le silence dure, le 0806 706 806 vous indique les recours. Joindre un devis gratuit aide à passer de la discussion à la décision.',
          'À plusieurs, on avance mieux. Une association de locataires peut recenser les étages concernés sans publier de noms et proposer une date unique. Le jour venu, chaque absence crée un trou dans le dispositif : organisez les clés, traduisez la consigne pour ceux qui lisent mal le français, aidez la voisine âgée à dégager son lit. Notre page sur [les punaises en HLM](/blog/punaises-de-lit-hlm-logement-social) complète ces démarches.',
        ],
      },
      {
        t: 'Semaine de salon porte Maillot : héberger un confrère, un exposant, un cousin',
        paras: [
          'Pendant un grand congrès, les chambres d’hôtel se remplissent et les canapés aussi. Un confrère de Toulouse demande s’il peut dormir chez vous trois nuits. Il a déjà passé deux nuits à Francfort et repart à Milan. Sa valise a vécu davantage que lui. Dites oui, bien sûr, et montrez-lui en même temps où la poser : un tabouret dans la salle d’eau, pas le pied du convertible.',
          'Préparez le couchage avec un drap uni, et gardez vos propres couvertures pour vous. Au départ de l’invité, laissez le canapé ouvert le temps du petit déjeuner. **Une minute par coussin**, une autre pour le mécanisme. Faites la même chose après la sous-location de quelques jours que l’on improvise à cette période. L’argent gagné ne couvre pas une semaine d’insomnie.',
          'Si vous êtes hôtelier, ces dates figurent déjà dans votre agenda. Programmez les contrôles avant l’affluence, pas après, et tenez une chambre vérifiée en réserve pour reloger quelqu’un sans improviser. En cas de découverte en pleine semaine de salon, bloquez la chambre et appelez : une société de désinsectisation disponible le soir et le week-end évite d’étendre la fermeture. Les autres chambres continuent de tourner, une fois vérifiées.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Paris 17e : comment se passe un traitement type en famille, aux Batignolles',
    intro: 'Imaginons un trois-pièces, deux enfants dans des lits superposés, des parents qui travaillent. Le plus jeune a trouvé « une bête » et l’a mise dans une boîte à dents de lait.',
    etapes: [
      { t: 'La boîte à dents de lait', x: 'La bête est photographiée de près. C’en est une. Les parents nous écrivent au 07 68 07 72 19 et décrivent la chambre.' },
      { t: 'Un devis lisible à deux', x: 'Gratuit, écrit, avec les pièces traitées et celles à contrôler. La famille connaît le prix avant de poser une demi-journée.' },
      { t: 'La mission des enfants', x: 'Chacun remplit un sac de peluches à laver et choisit celle qui restera. Les adultes lancent les draps à 60 °C et tirent la structure du mur.' },
      { t: 'Le premier passage, un samedi', x: 'Le technicien commence par les tubes, l’échelle et les lattes, puis traite les matelas au froid. Le canapé et le lit des parents sont examinés.' },
      { t: 'Le second, une quinzaine après', x: 'Dix à quinze jours laissent éclore les derniers œufs. Les mêmes trous, les mêmes vis sont repris. Aucun enfant n’a changé de lit entre-temps.' },
      { t: 'La vie normale', x: 'L’attestation rejoint le carnet de santé dans le tiroir. Un contrôle au changement des draps suffit, et la garantie veille pendant un an.' },
    ],
  },
  choisir: {
    titre: 'À qui s’adresser contre les punaises de lit dans le 17e ? Six repères pour décider en famille',
    intro: 'Le choix se fait à deux, entre le bain et le dîner. Six repères courts, faciles à vérifier un par un, pour ne pas décider sur la seule rapidité du rappel.',
    criteres: [
      { t: 'On vous a demandé qui dort où', x: 'Nombre d’enfants, âge, lits superposés : si ces questions ne viennent pas, le devis ne parle pas de votre logement.' },
      { t: 'Le prix tient dans une phrase', x: '« Dès **290 € TTC** pour un studio ou un T1, devis gratuit pour les autres. » Voilà la nôtre. Demandez la même netteté ailleurs.' },
      { t: 'La méthode change selon l’immeuble', x: 'Plaque de plâtre, parquet ancien ou moulures : trois réponses différentes. Une réponse unique doit vous alerter.' },
      { t: 'Le retour est prévu d’office', x: 'Un second passage compris, daté dès la première visite. Il ne dépend pas de votre insistance ni d’un nouveau paiement.' },
      { t: 'Le technicien est certifié', x: 'Le **Certibiocide** est la condition pour manipuler un insecticide professionnel. Il est nominatif et se présente sur demande.' },
      { t: 'La garantie parle de durée et de pièces', x: 'Un an, pièces nommées, attestation remise. En copropriété comme en location, ce papier évite de tout réexpliquer.' },
    ],
  },
  faq: [
    { q: 'Un immeuble neuf peut-il avoir des punaises de lit ?', a: 'Oui. Elles arrivent avec les meubles et les bagages, jamais avec le béton. Dans un immeuble récent, elles circulent derrière les plaques de plâtre et par les gaines. L’avantage est que les traces se voient mieux sur des murs clairs. Signalez le cas au gestionnaire, qui pourra faire vérifier les logements mitoyens sans attendre.' },
    { q: 'Peut-on maintenir une soirée pyjama si on a traité récemment ?', a: 'Attendez le second passage et quelques semaines sans trace avant de recevoir des enfants pour la nuit. D’ici là, un goûter dans le salon ne pose aucun souci. Quand vous reprendrez, installez les duvets sur un drap clair, hors de la chambre. Dites-le simplement aux autres parents, ils apprécieront votre sérieux plus que votre silence.' },
    { q: 'Une assistante maternelle doit-elle arrêter l’accueil en cas de punaises ?', a: 'Il n’y a pas de réponse automatique : contactez votre service de protection maternelle et informez les familles sans tarder. L’intervention se programme sur une journée sans enfants. Avec le froid et la vapeur, aucun insecticide n’est appliqué sur les couchages. Lavez gigoteuses et draps à 60 °C, et contrôlez chaque lit pliant avant la reprise.' },
    { q: 'Faut-il traiter les lits superposés entièrement, même si un seul est touché ?', a: 'Oui, car ils forment une seule structure. Les insectes passent par les montants, l’échelle et les vis sans distinguer le haut du bas. Les deux matelas, les tubes et les perçages sont donc traités pendant la même visite. Conservez les capuchons et la visserie dans un sachet fermé si vous en démontez une partie.' },
    { q: 'Mon bailleur social a envoyé quelqu’un une seule fois, est-ce suffisant ?', a: 'Rarement : un traitement des punaises de lit demande deux visites, car les œufs éclosent en 7 à 15 jours et peuvent survivre à la première. Demandez par écrit la date du second passage et le compte rendu du premier. Notez toute nouvelle trace avec une photo. Si rien n’est prévu, relancez votre interlocuteur et appelez le 0806 706 806 pour connaître vos recours.' },
    { q: 'Mon bébé est couvert de boutons ce matin : est-ce une urgence ?', a: 'Pour l’enfant, consultez d’abord un médecin, surtout s’il a de la fièvre, un gonflement ou s’il refuse de boire. Les boutons ont bien d’autres causes possibles. Pour le lit, prenez des photos du matelas et des angles, sans appliquer de produit. Si une punaise est confirmée, dites l’âge du bébé à l’appel : la méthode sera [adaptée au tout-petit](/blog/punaises-de-lit-bebe).' },
  ],
}
export default plus
