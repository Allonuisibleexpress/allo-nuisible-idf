// Puces à Paris 19e (75019) : page refondue le 24/12/2026. Angle : grands ensembles et parcs, plusieurs logements à coordonner.
// Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier paris-19.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('75119', 'Paris 19e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 19e Arrondissement (75119) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75119' }
const WIKI_P19 = wiki('19e arrondissement de Paris', 'quartiers administratifs, limites, parcs de la Villette et des Buttes-Chaumont, canal de l’Ourcq, squares')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Quatre familles, trois chiens, un même après-midi au parc. Le lendemain, tout le monde rentre dans sa tour, à des étages différents. Si des puces s’installent, faut-il traiter une chambre, un palier, un bâtiment ? Dans le 19e, la difficulté n’est pas toujours l’insecte. C’est de faire agir plusieurs foyers dans le bon ordre.',
  societe: {
    titre: 'Société de désinsectisation à Paris 19e (75019) : un chantier à plusieurs portes, sans traiter toute la tour',
    paras: [
      'Une résidence est un village vertical. On s’y prête une poussette, on garde le chat du dessus, on récupère un canapé annoncé dans l’ascenseur. Ces liens sont précieux, et ce sont eux que suivent les puces, bien plus que les murs ou les gaines. Voilà pourquoi notre **société de désinsectisation** ne raisonne pas seulement en étages. Elle demande qui voit qui, quel animal circule, quel meuble a changé de mains. Deux logements éloignés mais amis peuvent être plus concernés que deux voisins de palier.',
      'Le 19e compte **61 175 ménages locataires**, soit 70 % du total, dont **28 743** dans un logement HLM loué vide. Dans ces immeubles, l’occupant prévient, le bailleur décide pour les espaces communs, chacun ouvre sa porte. Une chaîne aussi longue casse facilement : une boîte vocale pleine, une clé absente, une famille en vacances. Un traitement bien préparé n’attend pas que le dernier maillon soit parfait. Il protège tout de suite les logements prêts et garde une place pour les autres.',
      'Nous intervenons depuis **Saint-Maurice**, sept jours sur sept, soirs et week-ends compris, avec des techniciens **Certibiocide**. Si votre résidence rencontre plusieurs difficultés à la fois, ne les mélangez pas dans un seul signalement : l’arrondissement a ses pages sur les [cafards](/cafards/paris-19), les [punaises de lit](/punaises-de-lit/paris-19) et les [rats et souris](/deratisation/paris-19), et chaque nuisible demande sa propre enquête.',
    ],
  },
  chiffres: [
    { valeur: '28 229', texte: 'résidences principales du 19e ont été achevées entre 1971 et 1990, soit 32,6 % de celles bâties avant 2021. C’est la période la plus représentée. Dans un immeuble collectif, le traitement d’un logement s’accompagne d’une question sur les locaux partagés.', source: INSEE },
    { valeur: '49,1 %', texte: 'des ménages occupent leur logement depuis dix ans ou plus. Des voisins qui se connaissent bien : un atout pour s’organiser, une occasion de plus de garder l’animal d’un autre.', source: INSEE },
    { valeur: '95 %', texte: 'environ des puces d’un foyer infesté se trouvent dans l’habitat, à l’état d’œufs, de larves et de cocons. Traiter le chien d’une famille sans regarder son salon laisse donc l’essentiel en place.', source: WIKI_FELIS },
    { valeur: '2 semaines', texte: 'environ : la période pendant laquelle des adultes peuvent encore émerger après un traitement avec régulateur de croissance. À annoncer à tous les foyers, dès le départ.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Paris 19e : cinq façons d’habiter, cinq chantiers à coordonner',
    intro: 'La Villette, Pont-de-Flandre, Amérique, Combat : l’arrondissement va des tours aux ruelles pavées, en passant par l’eau et de grands parcs. Le nombre de personnes à prévenir y change davantage que l’insecte.',
    zones: [
      {
        nom: 'Avenue de Flandre : les tours et la question du périmètre',
        texte: 'Dans une tour, dire « il y a des puces au 12e étage » ne suffit pas. De quel logement s’agit-il, et avec qui cette famille partage-t-elle un animal ? Nous partons du foyer connu et nous élargissons par relations : la personne qui garde le chien, celle qui a donné le tapis, celle qui est revenue de vacances en même temps. Les étages intermédiaires sans indice ne sont pas traités par principe. Une feuille avec trois noms choisis avec soin vaut mieux qu’une alerte envoyée à deux cents boîtes aux lettres.',
        photo: photoVille('paris-19', 'orgues-de-flandre.jpg', 'Les tours des Orgues de Flandre vues depuis les hauteurs des Buttes-Chaumont', 'Les tours des **Orgues de Flandre** à l’horizon : à cette échelle, on cherche des liens entre foyers avant de compter les étages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Orgues_Flandre_vus_depuis_Belv%C3%A9d%C3%A8re_Buttes_Chaumont_Paris_2.jpg'),
      },
      {
        nom: 'Place des Fêtes : la dalle, le parking et les sous-sols',
        texte: 'Autour de la place, des tours d’habitation voisinent avec un marché et des parkings. Quand le problème semble venir d’en bas, nous demandons à voir les locaux avec la personne qui en détient les clés. Un sol de béton éclairé et vide n’intéresse guère les larves. Un matelas appuyé contre un mur, une réserve de cartons ou un couchage de fortune, si. Si l’on y trouve des traces de rongeurs, la source peut être là. Le bailleur ou le syndic décide alors de deux actions, contre les rats ou les souris et contre les puces.',
        photo: photoVille('paris-19', 'place-des-fetes.jpg', 'Les tours d’habitation de la place des Fêtes', 'La **place des Fêtes** et ses tours : si l’indice vient du sous-sol, c’est le gestionnaire qui ouvre les locaux.', 'DXR', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_des_F%C3%AAtes,_Paris_19e_20140427_1.jpg'),
      },
      {
        nom: 'Canal de l’Ourcq : résidences sur les quais et logements sur l’eau',
        texte: 'Nous traitons aussi les péniches habitées. Un logement flottant ressemble à un petit appartement dont chaque mètre carré travaille : banquette-coffre, plancher démontable, couchette encastrée. Les occupants déplacent tout pour ouvrir un seul compartiment, d’où l’intérêt d’envoyer des photos avant la visite. Précisez où dort l’animal, comment on accède au bord et où vous passerez le temps de l’application. À terre, dans une résidence du quai, la démarche redevient celle d’un immeuble : logement, liens, puis locaux partagés.',
        photo: photoVille('paris-19', 'canal-de-l-ourcq.jpg', 'Le canal de l’Ourcq bordé d’arbres, de bateaux amarrés et d’immeubles', 'Le **canal de l’Ourcq** et ses bateaux amarrés : dans une péniche habitée, les coffres sous les banquettes s’inspectent un par un.', 'Heidi Meudt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_de_l%27Ourcq_Paris_July_2026_01.jpg'),
      },
      {
        nom: 'Buttes-Chaumont : le parc comme lieu de rencontre des chiens',
        texte: 'Ouvert en 1867 sur d’anciennes carrières, le parc réunit pentes, lac, rochers et sous-bois. Les maîtres s’y retrouvent, leurs animaux aussi. Un contact ou un recoin ombragé peut suffire à embarquer un passager. Cela ne fait pas du parc un lieu infesté, et sa gestion relève de la Ville. Ce que vous maîtrisez, c’est le retour : brosse, contrôle du pelage, protection conseillée par le vétérinaire. Si deux chiens du même groupe de promenade ont des puces, échangez vos dates de traitement. Cette simple phrase entre maîtres évite des mois de ping-pong.',
        photo: photoVille('paris-19', 'buttes-chaumont.jpg', 'Le lac et les pins du parc des Buttes-Chaumont vus depuis un point haut', 'Le **parc des Buttes-Chaumont** et son lac : entre maîtres de chiens, prévenir les autres fait partie de la solution.', 'FreCha', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_des_Buttes-Chaumont.jpg'),
      },
      {
        nom: 'La Mouzaïa : des maisons serrées et des jardins côte à côte',
        texte: 'Changement complet d’échelle dans le quartier d’Amérique, où des ruelles pavées desservent des maisons avec jardinet. L’Insee recense 1 339 maisons dans l’arrondissement. Ici, coordonner veut dire parler par-dessus la grille. Un chat peut avoir trois adresses, avec un coussin dans chacune. On vérifie le cabanon, le dessous du perron, la buanderie, puis les pièces du bas. Le traitement d’une maison se fait sur devis. Celui de la voisine n’est pas obligatoire, mais une information échangée à temps lui permettra de contrôler ses propres tapis.',
        photo: photoVille('paris-19', 'villa-du-progres.jpg', 'La ruelle pavée de la villa du Progrès, ses grilles, ses maisons et ses jardins, dans le quartier de la Mouzaïa', 'La **villa du Progrès** : quand les jardins se touchent, un même chat peut avoir un coussin chez plusieurs habitants.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1200540_Paris_XIX_villa_du_Progr%C3%A8s_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Parler de la même bête : l’affiche mentale des puces pour toute une résidence',
    intro: 'Quand dix personnes disent « j’ai des bêtes », elles ne parlent pas forcément du même insecte. Avant d’organiser quoi que ce soit, il faut une description commune. Celle-ci tient en quatre images que l’on peut montrer à un voisin.',
    items: [
      {
        nom: 'Ce qui saute : l’adulte',
        texte: 'Moins gros qu’un grain de riz, de **1 à 3 millimètres**, brun, sans ailes, aplati sur les flancs. Il jaillit du sol et se perd dans une chaussette. Un cafard court, une punaise marche, une puce saute : cette petite règle suffit pour un premier tri. Neuf fois sur dix au moins, sur un chien comme sur un chat, il s’agit de la puce du chat. Une famille avec un chien peut donc parfaitement être à l’origine du foyer sans avoir jamais eu de chat.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** : l’image à montrer aux voisins pour s’assurer que chacun parle du même insecte.' },
      },
      {
        nom: 'Ce qui rampe : la larve',
        texte: 'Personne ne la signale, parce que personne ne regarde sous les tapis. C’est dommage : trouver une larve dans un seul logement sur cinq indique lequel traiter d’abord. Elle a la couleur d’un fil de coton écru, sans pattes, et s’éloigne dès que l’on éclaire. Les larves forment environ **35 %** d’une population de puces, soit sept fois plus que les adultes. Celui qui ne voit « que deux puces » peut donc avoir un vrai chantier sous son canapé.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : le foyer où l’on en trouve passe en tête du programme.' },
      },
      {
        nom: 'Ce qui attend : le cocon',
        texte: 'Une famille part deux mois, une autre change d’appartement, un logement reste vide entre deux locataires. Pendant ce temps, l’insecte enfermé dans sa soie poussiéreuse ne bouge pas. Il peut tenir **une année** au frais. Le retour des habitants le réveille. Dans une organisation à plusieurs portes, un appartement silencieux n’est donc pas un appartement écarté. On note son numéro, on cherche à joindre l’occupant ou le bailleur.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** posés le long d’une plinthe : un logement fermé pour l’été peut en garder jusqu’à la rentrée.' },
      },
      {
        nom: 'Ce qui démange : la piqûre',
        texte: 'Des boutons groupés sur les mollets, plusieurs membres de la famille atteints, un tapis en commun : la puce est plausible. Les enfants qui jouent par terre peuvent être piqués au ventre ou aux bras. Une photo de peau ne doit pas circuler dans la messagerie de l’immeuble. Gardez-la pour un soignant. Pour le reste, notre comparatif [reconnaître la piqûre d’une puce, d’une punaise ou d’un moustique](/blog/piqures-punaise-puce-ou-moustique-difference) s’envoie sans gêner personne.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : une affaire privée, à montrer à un soignant plutôt qu’au groupe de discussion du bâtiment.' },
      },
    ],
  },
  local: {
    titre: 'Quatre foyers, une même résidence du 19e : comment caler les dates sans perdre personne',
    paras: [
      'Prenons un exemple type. Dans un ensemble de 80 logements, quatre familles signalent des piqûres en dix jours. **Première tâche : désigner une personne-relais.** Ce peut être le gardien, un membre de l’amicale de locataires ou l’agent du bailleur. Elle ne juge pas et ne diagnostique pas. Elle recueille un numéro d’appartement, une date, la présence d’un animal, un téléphone. Sans elle, chaque famille raconte son histoire à un interlocuteur différent, et l’information se dilue dans l’ascenseur.',
      '**Deuxième tâche : relier les points.** Sur les quatre foyers, deux partagent la même nourrice, le troisième a pris un fauteuil chez le premier. Le quatrième n’a aucun lien, ses piqûres datent de son retour de voyage. On obtient donc un groupe de trois et un cas isolé. L’inspection vérifie ce schéma, elle ne le recopie pas. Si un logement ne montre aucun signe, il sort de la liste. Si un cinquième apparaît, il y entre, et l’on sait pourquoi.',
      '**Troisième tâche : choisir des dates rapprochées.** Le même jour serait idéal, la même période suffit. L’objectif est d’éviter que le chien, sorti d’un salon traité, aille dormir dans un salon qui ne l’est pas encore. En attendant, chacun garde ses animaux et ses textiles chez soi. Une famille absente ne bloque pas les autres : on traite les foyers disponibles, on organise l’accès au dernier. Les vétérinaires sont consultés en parallèle, puisque chaque animal du groupe est concerné.',
      '**Quatrième tâche : garder le contact deux semaines de plus.** C’est là que le découragement s’installe. Une puce ressort au huitième jour, la famille annonce que « rien n’a marché », les autres cessent d’aspirer. La personne-relais rappelle alors l’essentiel : l’émergence se poursuit pendant un temps, l’aspirateur reste sorti, la situation se juge sur la tendance. Quand trois foyers sur quatre n’ont plus rien, le regard se porte sur le dernier et sur ce qu’il n’a pas pu préparer.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris 19e (75019) : le déroulé, d’un logement à plusieurs',
    etapes: [
      { t: 'Premier contact : combien de portes ?', x: 'Dites-nous si vous appelez pour vous seul ou pour un groupe. Pour un appartement, photos et description suffisent au devis gratuit, **dès 120 € TTC**. Pour une résidence, une péniche ou une maison, nous établissons un devis d’après les lieux et les accès. Le contenu de la prestation est présenté avec [les prix de nos traitements anti-puces](/tarifs/puces).' },
      { t: 'Inspection : qui est vraiment touché ?', x: 'Dans chaque logement ouvert, nous examinons couchages, tapis, plinthes, joints et dessous de meubles. Les locaux communs sont ajoutés si un indice y conduit et si le gestionnaire l’autorise. À la fin de la visite, on sait où se trouvent les larves et où il n’y a que des traces de passage.' },
      { t: 'Application : foyer après foyer', x: 'Les sols et textiles concernés reçoivent un **insecticide professionnel** et un **régulateur de croissance**. Sur les assises, matelas et tissus compatibles, la vapeur sèche complète l’action. Chaque famille s’absente avec ses animaux et reçoit son propre horaire de retour.' },
      { t: 'Après : les mêmes gestes partout', x: 'Aspirer tous les jours ou un jour sur deux, vider dehors, garder les couchages propres. La consigne ne varie pas d’un étage à l’autre. Un passage supplémentaire est prévu **si besoin**, là où il se justifie. Une attestation est remise et la **garantie d’un an** s’applique.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris 19e (75019) : cinq scénarios types, d’une porte à dix',
    cas: [
      { t: 'Une porte : la famille du 7e étage', x: 'Scénario type : deux enfants, un chaton arrivé il y a un mois, un tapis de jeu. Les voisins interrogés n’ont rien. On traite un seul appartement, on informe la personne chez qui le chaton est né. Pas d’affiche, pas de réunion. La plus grande qualité d’un petit problème est de le rester.' },
      { t: 'Deux portes : l’échange de clés', x: 'Scénario type : deux amies arrosent leurs plantes et nourrissent leurs chats à tour de rôle. Chacune pense que l’autre lui a transmis les puces. L’ordre d’arrivée ne change rien au travail. Les deux salons sont inspectés puis traités dans la même période, et les échanges de coussins s’arrêtent quelque temps.' },
      { t: 'Trois portes : le canapé voyageur', x: 'Scénario type : un canapé a été donné, puis revendu, sans quitter la résidence. Il a dormi une nuit dans un couloir. L’enquête suit le meuble, pas les étages. Son propriétaire actuel le fait emballer. Les deux premiers logements sont contrôlés, un seul présente des larves. Un message résume le tout, sans prix ni nom.' },
      { t: 'Une péniche : tout sortir, puis tout ranger', x: 'Scénario type : un couple et son chien vivent à bord. Les coffres contiennent des couvertures, le plancher possède des trappes. Les textiles sont lavés à terre, les compartiments aspirés puis inspectés. Le chien passe la journée ailleurs. À son retour, un seul panier l’attend, lavable et facile à soulever.' },
      { t: 'Dix portes : le bas de l’immeuble', x: 'Scénario type : les premiers niveaux signalent des piqûres, sans animal commun. Au sous-sol, des souris nichent près d’un local d’encombrants. Le gestionnaire fait vider la pièce. La [dératisation du 19e](/deratisation/paris-19) et le traitement des puces sont organisés ensemble, et les appartements sont vérifiés à la demande de leurs occupants.' },
    ],
  },
  quiPaie: {
    titre: 'Bailleur social, copropriété, locataire : le règlement des frais de puces dans une résidence du 19e',
    paras: [
      'En HLM comme dans le parc privé, le point de départ est identique : le logement remis au locataire doit être décent et exempt d’infestation d’espèces nuisibles et parasites, selon la loi du 6 juillet 1989. Si vous découvrez des puces en arrivant, signalez-le à votre agence par écrit, photos à l’appui, et gardez la preuve de l’envoi. Demandez ce que prévoit le bailleur avant de commander une intervention à vos frais. Il peut avoir ses propres prestataires et ses propres délais.',
      'Si votre animal est la cause du foyer, l’intervention dans l’appartement vous incombe en principe. Dans un groupe de quatre logements, les situations peuvent différer : l’un paie parce que son chien est en cause, l’autre fait valoir que les puces étaient là avant lui. N’essayez pas de trouver une règle unique dans l’escalier. Chaque foyer constitue son dossier avec ses dates. L’ADIL de Paris renseigne gratuitement chacun sur sa situation.',
      'Les halls, parkings, caves et jardins de résidence suivent un autre circuit. Le bailleur ou le **syndic** commande, l’entreprise intervient, et la désinsectisation des parties communes peut figurer dans les charges récupérables. Une amicale de locataires peut porter la demande au nom de plusieurs occupants, ce qui la rend plus lisible. Pour rédiger ce courrier commun, appuyez-vous sur [le guide des frais en location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Tout mon immeuble doit-il être traité si trois logements ont des puces ?', a: 'Non, pas sur ce seul motif. On cherche ce que ces trois foyers ont en commun : animal, garde d’enfants, meuble, cave. Les logements qui n’ont ni indice ni lien peuvent simplement surveiller. Traiter sans discernement un bâtiment entier coûte cher et ne remplace pas la recherche de la source.' },
    { q: 'Comment organiser un traitement avec des voisins qui n’ont pas les mêmes horaires ?', a: 'Notez d’abord les impossibilités de chacun, pas ses préférences. Il reste en général une soirée ou un samedi. Si tout le monde ne peut pas le même jour, rapprochez les rendez-vous et gardez chaque animal chez lui entre les deux. Nous travaillons sept jours sur sept, ce qui élargit le choix.' },
    { q: 'Je suis locataire HLM dans le 19e : dois-je passer par mon bailleur ?', a: 'Prévenez-le, oui, par écrit et sans attendre. Demandez s’il organise l’intervention et à quelles conditions. Pour un foyer lié à votre animal, vous pouvez faire appel à l’entreprise de votre choix dans votre appartement. Pour un hall ou une cave, seul le gestionnaire peut commander le travail.' },
    { q: 'Quel est le prix pour quatre appartements touchés dans la même résidence ?', a: 'Le repère individuel reste **120 € TTC au minimum pour un appartement**. Pour un groupe, le prix du traitement varie selon les surfaces, les sols, les accès et l’état de préparation. Nous établissons un devis gratuit à partir des informations de chaque logement, sans avancer de remise ou de forfait que nous n’aurions pas calculé.' },
    { q: 'Une voisine refuse d’ouvrir : le traitement des autres sert-il à quelque chose ?', a: 'Oui. Un logement traité, dont l’animal est protégé et les textiles propres, se porte mieux, quelle que soit la porte d’à côté. Évitez les échanges de tapis et d’animaux avec le foyer non inspecté. Proposez à cette voisine une information simple, sans pression ; la gêne se cache parfois derrière un refus.' },
    { q: 'Peut-on attraper des puces sur les pelouses de la Villette ?', a: 'C’est possible au contact d’un animal ou dans un endroit frais et ombragé, mais une grande pelouse en plein soleil n’est pas leur milieu favori. Étendez une couverture claire, secouez-la avant de partir et lavez-la. Pour un chien qui y joue régulièrement, la prévention se décide avec le vétérinaire.' },
    { q: 'Les aires de jeux peuvent-elles transmettre des puces aux enfants ?', a: 'Un enfant n’y est pas plus exposé qu’ailleurs du seul fait de jouer. Regardez plutôt les animaux qu’il caresse, les plaids sur lesquels il s’assoit et le sol de sa chambre. S’il a des boutons, demandez conseil à un soignant. Si vous pensez qu’un site public est concerné, signalez-le avec DansMaRue.' },
    { q: 'Nous vivons sur une péniche du canal : le traitement est-il différent ?', a: 'La démarche est la même, l’espace est plus dense. Il faut ouvrir les coffres, relever les planchers qui le permettent et protéger ce qui touche à l’eau. Nous avons besoin de connaître les ventilations et les accès avant de venir. Vous quittez le bord pendant l’application, avec vos animaux. Le prix est fixé sur devis.' },
    { q: 'Intervenez-vous en urgence place des Fêtes ou avenue de Flandre ?', a: 'Oui, comme dans l’ensemble du 19e, y compris le soir et le week-end. Appelez le **07 68 07 72 19** en donnant le bâtiment, l’escalier, l’étage et le code. Dans une grande résidence, l’adresse postale ne suffit pas : un point de rendez-vous et un numéro joignable nous font gagner du temps.' },
    { q: 'Les puces passent-elles par les gaines et les vide-ordures ?', a: 'Ce n’est pas leur façon habituelle de se propager. Un rongeur qui emprunte ces conduits peut en revanche en transporter. Avant d’accuser la gaine, cherchez les signes de souris : crottes, bruits, emballages percés. Leur présence justifie d’alerter le bailleur, car un seul appartement ne peut pas régler ce passage.' },
    { q: 'Que dire à la nourrice qui garde les enfants de plusieurs familles ?', a: 'La vérité, avec tact. Dites-lui que des puces ont été trouvées, demandez si elle a un animal ou des piqûres, conseillez-lui de laver ses vêtements de travail et de regarder ses tapis. Elle est peut-être la première gênée. Prévenez les autres parents ensemble, au lieu de laisser circuler trois versions.' },
    { q: 'Le linge peut-il infester une laverie collective ?', a: 'Transportez-le dans un sac fermé et videz-le directement dans la machine. Un cycle à 60 °C, si les étiquettes l’acceptent, traite le textile. Ne posez rien sur les tables avant lavage et jetez le sac ou lavez-le aussi. Le linge lavé repart dans un sac propre, pas dans celui de l’aller.' },
    { q: 'Mon sol est en lino : ai-je moins de raisons de m’inquiéter ?', a: 'Un sol lisse se nettoie mieux et abrite moins de larves qu’une moquette. Restent les bords décollés, le dessous d’un tapis, la barre de seuil et le canapé. Passez le suceur sur ces lignes. Un studio en lino avec trois grands tapis se comporte, pour une puce, comme un studio moquetté.' },
    { q: 'Quelqu’un a jeté un matelas infesté près des poubelles : que faire ?', a: 'Ne le déplacez pas à mains nues dans l’ascenseur. Photographiez-le, prévenez le gardien ou le gestionnaire et demandez un enlèvement. Un film plastique et une affiche « ne pas récupérer » évitent une adoption malheureuse. Vérifiez vos chaussettes si vous êtes resté à côté, puis lavez vos vêtements.' },
    { q: 'Combien de temps faut-il pour que plusieurs logements redeviennent calmes ?', a: 'Comptez en semaines, pas en heures. Des puces peuvent encore apparaître pendant deux semaines environ après chaque application, et leur présence résiduelle reste possible un peu plus longtemps. Quatre semaines servent de repère pour réexaminer la situation. Un foyer traité plus tard que les autres aura son propre calendrier.' },
    { q: 'Puis-je emmener mon chat chez ma sœur pendant le traitement ?', a: 'Oui, si elle en est informée et si un vétérinaire a vu l’animal. Sinon, vous risquez d’ouvrir un nouveau foyer chez elle. Prévoyez une caisse propre, un couchage lavé et une seule pièce sans moquette. Ne transportez pas son vieux coussin pour lui faire plaisir : c’est l’objet le plus à surveiller.' },
    { q: 'Le balcon peut-il servir à stocker les tapis en attendant ?', a: 'Mieux vaut éviter. La pluie, la poussière et le vent n’arrangent rien, et des œufs peuvent tomber à l’étage inférieur. Laissez les tapis dans la pièce, roulés dans une housse fermée si le technicien vous le demande. Ce qui est contenu reste maîtrisé, ce qui est secoué change d’adresse.' },
    { q: 'Mon petit frère a avalé quelque chose en jouant avec le chien : une puce peut-elle rendre malade ?', a: 'Une puce avalée peut transmettre un ténia, **Dipylidium caninum**, surtout au chien et au chat, plus rarement à un enfant. Parlez-en à un médecin, qui dira s’il faut agir. S’il s’agit peut-être d’un produit antiparasitaire et non d’un insecte, contactez immédiatement les secours ou un centre antipoison.' },
    { q: 'Comment savoir si l’on peut arrêter la surveillance dans la résidence ?', a: 'Quand plusieurs contrôles en chaussettes claires, faits à quelques jours d’écart dans les pièces concernées, ne ramènent plus rien. Chaque foyer vérifie chez lui et le dit au relais. Le premier silence ne suffit pas, à cause des cocons. Une fois le calme installé, l’entretien ordinaire et le suivi vétérinaire prennent le relais.' },
    { q: 'Travaillez-vous aussi dans les communes et arrondissements autour du 19e ?', a: 'Oui : le [18e](/puces/paris-18), le [10e](/puces/paris-10) et le [20e](/puces/paris-20) côté Paris, [Les Lilas](/puces/les-lilas) à l’est. Pour Pantin, Aubervilliers et Le Pré-Saint-Gervais, consultez [puces en Seine-Saint-Denis](/puces/seine-saint-denis). La page [puces à Paris](/puces/paris) présente l’ensemble de la capitale.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_P19, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, NPIC_PUCES, UC_IPM_PUCES, KENTUCKY_602, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris 19e (75019) : les règles du jeu quand plusieurs foyers sont touchés',
      points: [
        '**Un relais** : une seule personne rassemble les étages, les dates et les numéros.',
        '**Des liens** : animal gardé, meuble donné, nourrice commune passent avant la proximité.',
        '**Un tri** : seuls les logements avec indices entrent dans le programme de traitement.',
        '**Des dates proches** : on évite les allers-retours d’animaux entre deux salons.',
        '**Un prix clair** : dès 120 € TTC l’appartement, devis gratuit pour un groupe ([tarifs détaillés](/tarifs/puces)).',
        '**La même consigne** : aspirateur quotidien ou un jour sur deux, dans chaque foyer.',
        '**Une protection** : garantie d’un an et attestation après l’intervention.',
      ],
    },
    barometre: 'Un grand ensemble n’est pas « plus infesté » parce qu’il est grand. Les effectifs tirés du recensement décrivent des logements et leurs habitants, sans rien dire des insectes. Ceux sur la biologie de la puce viennent d’organismes scientifiques et sont valables partout. Pour préparer une réunion de résidents, partagez [notre dossier général sur les puces](/blog/puces-tout-savoir).',
    interventionNote: 'Un voisin pense à un autre insecte ? Faites-lui ouvrir l’outil [identifier un nuisible](/identifier-nuisible) avant d’élargir la liste. La méthode de base, logement par logement, est expliquée sur la page [désinsectisation des puces](/services/puces).',
    methodes: {
      titre: 'Élimination des puces dans une résidence du 19e : cinq actions, cinq responsables',
      intro: 'Dans un logement isolé, une même personne peut tout suivre. À plusieurs, mieux vaut savoir qui tient quel rôle. Voici la répartition la plus simple.',
      items: [
        { t: 'L’occupant aspire', x: 'Avant, pour dégager œufs et débris. Après, pour faire sortir les retardataires. Bords, dessous de lit et tapis passent en premier.' },
        { t: 'Le technicien traite', x: 'Insecticide et régulateur de croissance sur les surfaces retenues, vapeur sèche sur les textiles adaptés. Chaque notice de produit est respectée.' },
        { t: 'Le vétérinaire protège', x: 'Tous les animaux du groupe doivent être vus, y compris celui qui « n’a rien ». Le choix et la fréquence des soins lui appartiennent.' },
        { t: 'Le gestionnaire ouvre', x: 'Sous-sol, local d’encombrants, jardin : sans accès, pas d’inspection. Il fait aussi enlever ce qui sert d’abri.' },
        { t: 'Le relais transmet', x: 'Il répète la même information à tout le monde et signale un nouveau cas. Un rôle modeste, décisif sur la durée.' },
      ],
    },
    pourquoi: {
      titre: 'Notre manière de travailler avec les résidences du 19e, en six points',
      items: [
        { t: 'Chaque foyer compte', x: 'Une famille reçoit ses consignes à elle, selon ses enfants, ses animaux et ses meubles. Pas de feuille passe-partout.' },
        { t: 'Aucun nom sur une affiche', x: 'Nous parlons de logements et d’indices. Ce qui se dit pendant l’inspection n’a pas à circuler dans le hall.' },
        { t: 'Des compétences vérifiables', x: 'Le **Certibiocide** autorise nos techniciens à utiliser des produits réservés aux professionnels.' },
        { t: 'Des créneaux larges', x: 'Soirs, samedis et dimanches rendent possible une visite quand les parents sont rentrés.' },
        { t: 'Un devis avant l’action', x: 'Il est gratuit, pour un appartement comme pour une demande de gestionnaire. Rien ne commence sans accord.' },
        { t: 'Une garantie d’un an', x: 'Elle vous permet de nous rappeler si le problème persiste. L’attestation aide à informer un bailleur ou un futur occupant.' },
      ],
    },
    attente: {
      titre: 'Avant la date du traitement dans le 19e : le mémo commun à tous les étages',
      faire: [
        'Donner au relais un **numéro joignable** et les heures où l’on peut ouvrir.',
        'Dégager le **sol de chaque pièce**, surtout sous les lits et autour du canapé.',
        'Passer les **tapis de jeu** et les couvertures au lavage, à 60 °C si c’est possible.',
        'Prévoir la **garde des animaux** dans un lieu informé de la situation.',
        'Sortir le **sac d’aspirateur**, bien fermé, dès qu’il a servi.',
      ],
      eviter: [
        'Lancer une **alerte générale** avec la photo de la porte d’un voisin.',
        'Donner un **canapé** à un autre étage pour s’en débarrasser vite.',
        'Traiter **seul dans son coin** avec un fumigène, que l’université du Kentucky ne recommande pas contre les puces.',
        'Attendre que **tout le monde soit prêt** avant de soulager le premier foyer.',
        'Rassembler les **sacs de linge** de plusieurs familles dans un même local.',
      ],
      note: 'Un appartement de la résidence est resté fermé longtemps ? Lisez [puces dans un logement vide ou au retour de vacances](/blog/puces-retour-de-vacances-logement-vide) avant de le rouvrir.',
    },
    tarifsIntro: 'Une seule question en plus de l’habituelle : êtes-vous seul à demander ? Pour un appartement, le devis se prépare avec des photos. Pour un groupe, donnez la liste des logements et leurs sols. Dans les deux cas, il est gratuit.',
    garantie: {
      titre: 'Garantie anti-puces à Paris 19e : distinguer un retard, un oubli et un nouvel arrivant',
      paras: [
        'Un **retard** : quelques puces, de moins en moins, dans un logement qui aspire bien. Les cocons finissent de se vider, il faut tenir. Un **oubli** : un seul coin reste actif, un placard non dégagé ou un coussin rapporté de la cave. On corrige ce point. Un **nouvel arrivant** : tout était calme depuis des semaines, un chien vient dormir et les piqûres reprennent. L’histoire recommence, avec une autre origine.',
        'Ces trois situations ne se règlent pas de la même façon, et la **garantie d’un an** permet de les examiner. Appelez-nous si la présence se maintient, sachant qu’au bout de quatre semaines un nouveau traitement peut s’avérer nécessaire. Indiquez quel logement est concerné et ce qui a changé. Les foyers restés calmes n’ont pas à tout recommencer parce qu’un seul rencontre une difficulté.',
      ],
    },
    pros: {
      titre: 'Bailleurs, foyers, hôtels et entreprises du 19e : coordonner sans tout fermer',
      intro: 'Un site collectif a besoin d’un plan qui respecte ceux qui y vivent ou y travaillent. Nous étudions chaque demande sur devis, avec les contraintes d’accès du lieu.',
      items: [
        { t: 'Bailleurs et gestionnaires', x: 'Regroupez les signalements par bâtiment et par date. Précisez si des logements vacants se trouvent au milieu des foyers touchés, car leur ouverture demande une clé et un accord.' },
        { t: 'Foyers et résidences', x: 'Chambre après chambre, l’organisation suit la vie des résidents. Un espace commun reste disponible pendant que l’autre est inspecté.' },
        { t: 'Hôtels', x: 'L’Insee compte 25 hôtels et 2 463 chambres dans le 19e. Une chambre signalée et celles qui partagent son linge ou son mobilier forment le premier périmètre à examiner.' },
        { t: 'Bureaux et commerces', x: 'Près des parcs, un salarié ou un client peut venir avec son chien. Banquettes, tapis d’accueil et salle de pause se contrôlent en dehors de l’ouverture au public.' },
      ],
    },
    prevention: {
      titre: 'Résidences et parcs du 19e : cinq habitudes collectives contre les puces',
      items: [
        { t: 'Le groupe de promenade', x: 'Entre maîtres, on se dit quand un chien a des puces. L’information arrive avant l’insecte.' },
        { t: 'La bourse aux meubles', x: 'Un objet donné entre voisins se regarde à la lumière, coutures comprises. Le donneur mentionne ses animaux sans que cela soit gênant.' },
        { t: 'Le sac de sortie', x: 'Couverture de pique-nique, laisse, plaid : un sac lavable les garde ensemble au retour du parc, au lieu de les poser sur le lit.' },
        { t: 'Le local vidé', x: 'Les encombrants ne s’installent pas. Une date d’enlèvement affichée dans le hall évite le provisoire qui dure.' },
        { t: 'La garde bien préparée', x: 'Avant de confier un animal, on échange la date de son antiparasitaire et l’on fournit son couchage, fraîchement lavé.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris 19e (75019) : agir chez soi pendant que la résidence s’organise',
      paras: [
        'Ne laissez pas un calendrier collectif décider de votre prochaine nuit. Faites dormir la famille dans la pièce la plus calme, avec des draps propres et des lits écartés des tapis. Aspirez le trajet jusqu’à la porte. Puis appelez, sept jours sur sept, au **07 68 07 72 19** : votre appartement peut être traité avant que les autres aient répondu. Le mot **urgence** prend tout son sens si un nourrisson ou une personne fragile vit avec vous.',
        'Laissez au relais votre numéro et vos dates, cela suffit pour rester dans le mouvement. Un **exterminateur** s’occupe des insectes, pas des personnes. Une réaction qui s’étend, une gêne pour respirer ou un malaise demandent un appel aux secours. Un simple bouton qui démange se montre au pharmacien, sans attendre la fin du chantier.',
      ],
    },
    mairieNote: 'Les Buttes-Chaumont, les squares et les rues du 19e relèvent de la Ville, joignable par DansMaRue. Le parc de la Villette a son propre gestionnaire. Quant au jardin intérieur d’une résidence, il dépend du bailleur ou de la copropriété, même quand tout le quartier le traverse.',
  },
}

export default fiche
