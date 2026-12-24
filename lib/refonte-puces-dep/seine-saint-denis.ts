// Puces en Seine-Saint-Denis (93) : page département écrite le 24/12/2026. Fil conducteur : qui fait quoi, entre locataire, bailleur social, syndic et propriétaire de pavillon.
// Faits : Insee RP 2023 (département et communes), service-public.fr et loi du 6 juillet 1989, universités du Kentucky et de Californie, NPIC, Wikipédia.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('93', 'Seine-Saint-Denis')
const INSEE_AUB = { label: 'Insee, dossiers complets, Aubervilliers (93001) et Coubron (93015) : statut d’occupation des logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93001' }
const COMMUNES = { label: 'Insee, dossiers complets par commune : logements, statut d’occupation et hôtels des villes de Seine-Saint-Denis citées ici', url: 'https://www.insee.fr/fr/statistiques/2011101' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Locataire du parc social, copropriétaire, propriétaire d’un pavillon ou bailleur : en Seine-Saint-Denis, la première difficulté n’est pas toujours la puce, c’est de savoir qui doit bouger. Cette page répartit les rôles, du premier courrier au dernier coup d’aspirateur, puis explique notre traitement.',
  societe: {
    titre: 'Société de désinsectisation en Seine-Saint-Denis (93) : à chacun son rôle face aux puces',
    paras: [
      'La Seine-Saint-Denis compte **1 704 316 habitants** et **39 communes**. Six ménages sur dix y sont locataires, et près d’un sur trois occupe un logement HLM loué vide (Insee, 2023). Une infestation de puces met donc plusieurs personnes autour de la table : celui qui est piqué, celui qui possède les murs, celui qui gère les couloirs et, s’il y a un animal, son **vétérinaire**. Quand chacun attend l’autre, les cocons, eux, continuent leur vie sous le canapé.',
      'Notre **société de désinsectisation** tient une place précise dans cette équipe : le logement. Nous recherchons les foyers, traitons sols et textiles, donnons les consignes d’avant et d’après. Nous ne soignons pas l’animal et ne tranchons pas les litiges. Mais nous savons quelles informations font avancer un échange : une date, des photos, l’identité de l’insecte et la liste des pièces concernées.',
      'L’équipe part de Saint-Maurice, dans le département voisin du [Val-de-Marne](/puces/val-de-marne). Vous pouvez la joindre chaque jour, soir et week-end compris. Si ce sont plutôt des cafards, des rongeurs ou des guêpes qui vous occupent, la page [tous nos services en Seine-Saint-Denis](/zones/seine-saint-denis) vous mettra sur la bonne voie. Pour la puce, commencez par la situation qui ressemble à la vôtre.',
    ],
  },
  chiffres: [
    { valeur: '407 483', texte: 'ménages locataires en Seine-Saint-Denis, soit 60,5 % de l’ensemble. Pour eux, prévenir le bailleur par écrit accompagne la recherche de l’insecte.', source: INSEE },
    { valeur: '209 032', texte: 'ménages dans un logement HLM loué vide. Dans ce cas, le gardien ou l’agence de l’organisme est l’interlocuteur à joindre en premier.', source: INSEE },
    { valeur: '77,9 % et 15,4 %', texte: 'de locataires : le premier taux est celui d’Aubervilliers, le second celui de Coubron. D’une ville à l’autre, la question « qui décide ? » change de réponse.', source: INSEE_AUB },
    { valeur: '4 semaines', texte: 'de présence persistante après un traitement : au-delà, l’université du Kentucky estime qu’une nouvelle application peut devenir nécessaire.', source: KENTUCKY_602 },
  ],
  quartiers: {
    titre: 'Puces en Seine-Saint-Denis : sept secteurs, et la personne à prévenir dans chacun',
    intro: 'Nous avons rapproché les villes selon leurs logements et leur statut d’occupation, d’après l’Insee. Ce découpage n’est pas une carte des infestations. Il aide à deviner quel interlocuteur vous aurez en face, et ce qu’il vous demandera.',
    zones: [
      {
        nom: 'De Saint-Denis à Pantin : le locataire, le propriétaire et la date des faits',
        texte: 'Aux portes du nord de Paris, sept ménages sur dix ou davantage louent leur logement : **74,9 %** à Saint-Denis, **77,9 %** à Aubervilliers, **71,3 %** à Saint-Ouen-sur-Seine, **70,4 %** à Pantin. On y entre et on en sort toute l’année. À Saint-Ouen, 15,2 % des ménages ont emménagé depuis moins de deux ans. Votre alliée est donc la chronologie : jour de remise des clés, première piqûre, premier message. Rassemblez ces trois dates sur une seule page. Elles permettent à votre propriétaire de comprendre, et à notre technicien de deviner si les cocons étaient là avant vous.',
        photo: photoVille('pantin', 'canal-ourcq-quai.jpg', 'Un petit bateau rouge sur le canal de l’Ourcq à Pantin et de grands bâtiments le long du quai', 'Le **canal de l’Ourcq à Pantin** : dans une ville de locataires, la date d’entrée dans les lieux est le premier indice à retrouver.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Canal_de_l%27Ourcq_@_Pantin_(28957801435).jpg'),
      },
      {
        nom: 'Les Lilas, Montreuil et les hauteurs : petites copropriétés, propriétaires dispersés',
        texte: 'Un immeuble de quelques étages réunit parfois un propriétaire occupant, deux bailleurs privés et un commerce en bas. Aux [Lilas](/puces/les-lilas), dont la page décrit les quartiers et les logements, 58,2 % des ménages sont locataires. Le Pré-Saint-Gervais, Bagnolet, Romainville et Montreuil présentent aussi plus de 80 % d’appartements. Ici, le syndic s’occupe de l’escalier et de la cave, pas du salon de chacun. Avant tout traitement, affichez une information simple dans le hall, sans désigner personne : nature de l’insecte, étages où l’on a été piqué, contact à joindre. C’est plus utile qu’une dispute sur le chat du second.',
        photo: photoVille('les-lilas', 'cite-saint-germain.jpg', 'Escalier de briques, voie pavée, fontaine en fonte et maison blanche dans la cité Saint-Germain aux Lilas', 'La **cité Saint-Germain**, aux Lilas : des adresses serrées les unes contre les autres, où prévenir ses voisins prend deux minutes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Saint_Germain_-_Les_Lilas_(FR93)_-_2021-04-27_-_1.jpg'),
      },
      {
        nom: 'Bobigny, La Courneuve, Stains : l’habitat locatif et ses gestionnaires',
        texte: 'Bobigny (74,2 %), La Courneuve (72,0 %), Stains (72,6 %), Villetaneuse (77,6 %) et Dugny (76,8 %) ont toutes une large part de locataires. Quand un même gestionnaire suit une cage d’escalier entière, un signalement isolé renseigne peu ; trois signalements datés, avec les étages, dessinent une piste. Passez par le gardien, puis confirmez par écrit à l’agence. Indiquez si vous avez un animal, sans craindre que cette réponse vous condamne : elle sert d’abord à orienter la recherche. Demandez enfin qui commande l’intervention et qui ouvre les caves, afin que le jour venu personne ne reste devant une porte close.',
        photo: photoVille('la-courneuve', 'centre.jpg', 'Vue des immeubles du centre-ville de La Courneuve', 'Le **centre de La Courneuve**, vu d’une terrasse : dans un ensemble locatif, un courrier par logement renseigne mieux qu’une rumeur de palier.', 'Hegor', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Centre_Ville_LC.jpg'),
      },
      {
        nom: 'Drancy, Aulnay, Bondy et la plaine : un pavillon ici, une résidence en face',
        texte: 'Drancy compte 35,3 % de maisons, Le Blanc-Mesnil 34,3 %, Aulnay-sous-Bois 39,4 %, Sevran 33,3 %, Villepinte 42,3 % et Bondy 26,9 %. Au Bourget, la maison se fait plus rare, à 15,1 %. Deux voisins peuvent alors avoir le même chat errant dans la rue et des démarches opposées : le premier appelle lui-même et règle son devis, le second passe par un bailleur ou un syndic. Si votre maison est louée, prévenez le propriétaire avant de lancer des travaux ou de jeter une moquette qui lui appartient. Gardez-en au moins une photo.',
        photo: photoVille('drancy', 'cite-jardin-maisons-2.jpg', 'Maisons accolées de l’ancienne cité-jardin de Drancy, toits de tuiles orangées, rond-point fleuri et colonne de pots suspendus', 'Des maisons de **l’ancienne cité-jardin de Drancy** : une maison peut aussi être louée, et le propriétaire doit alors être informé.', 'Ykmyks', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maisons_de_l%27ancienne_cit%C3%A9-jardin_2.jpg'),
      },
      {
        nom: 'De Noisy-le-Sec à Noisy-le-Grand : résidences, pavillons et propriétaires éloignés',
        texte: 'Noisy-le-Sec, Rosny-sous-Bois, Villemomble, Neuilly-Plaisance, Neuilly-sur-Marne et Noisy-le-Grand mêlent résidences de plusieurs époques et rues de pavillons. À Noisy-le-Grand, 48,6 % des ménages louent ; à Neuilly-Plaisance, 42,6 %. Le copropriétaire bailleur vit parfois loin et découvre le problème par un message. Aidez-le avec du concret : quel sol, combien de pièces, quel étage, quel animal. Côté immeuble neuf, ne vous croyez pas protégé par l’âge du bâtiment. Une puce n’a pas besoin d’un vieux plancher : le tapis du salon ou un coussin épais lui conviennent très bien.',
        photo: photoVille('noisy-le-sec', 'allee-des-cerisiers.jpg', 'Chemin piéton entre une résidence à balcons sombres et volets roulants et un mur de béton couvert de lierre, allée des Cerisiers à Noisy-le-Sec', 'L’**allée des Cerisiers**, à Noisy-le-Sec : la façade récente ne dit rien des tapis, des coussins ni de l’animal du foyer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Cerisiers_-_Noisy-le-Sec_(FR93)_-_2021-04-18_-_1.jpg'),
      },
      {
        nom: 'Gagny, Livry-Gargan, Montfermeil : en pavillon, l’habitant peut être aussi le décideur',
        texte: 'À l’est, le propriétaire occupant retrouve les commandes. Coubron compte 66,5 % de maisons, Gournay-sur-Marne 58,9 %, Montfermeil 56,3 %, Tremblay-en-France 50,4 %, Gagny 43,9 %. Livry-Gargan, Les Pavillons-sous-Bois, Vaujours et Le Raincy ont eux aussi leurs rues pavillonnaires, et à Clichy-sous-Bois, plus collective, un logement sur cinq environ est une maison. Si la maison est à vous, aucun bailleur à convaincre, mais une surface plus étendue à préparer : étage, sous-sol, garage, terrasse. Répartissez les tâches dans la famille. L’un prend rendez-vous pour le chien, l’autre lave les couchages, le troisième passe l’aspirateur en commençant par les bords.',
        photo: photoVille('gagny', 'avenue-sapins.jpg', 'Trottoir le long d’une haie épaisse et d’une clôture verte, pavillon à toit de tuiles avec fenêtre de toit, avenue des Sapins à Gagny', 'L’**avenue des Sapins**, à Gagny : dans sa propre maison, on décide seul, et l’on prépare chaque niveau avant le traitement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Sapins_-_Gagny_(FR93)_-_2021-04-06_-_1.jpg'),
      },
      {
        nom: 'Épinay et L’Île-Saint-Denis : la Seine, ses résidences et la vie à bord',
        texte: 'Épinay-sur-Seine réunit 83,0 % d’appartements et des rues de maisons ; L’Île-Saint-Denis en compte 91,9 %, sur une bande de terre entourée par le fleuve. La promenade du chien s’y fait au bord de l’eau, sans que l’eau y soit pour quelque chose. Pensez aux personnes qui partagent la garde de l’animal : une grand-mère, un ami, une voisine. S’il passe deux jours par semaine ailleurs, cet autre logement doit être informé. Les occupants d’une **péniche habitée** suivent la même règle et ajoutent deux renseignements, l’accès depuis la berge et la façon d’aérer.',
        photo: photoVille('epinay-sur-seine', 'berges.jpg', 'La promenade des berges de Seine à Épinay-sur-Seine', 'La **promenade des berges**, à Épinay-sur-Seine : si le chien a deux maisons, les deux foyers doivent se parler.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_d%27Epinay_en_amont_du_pont_d%27Epinay.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Avant d’écrire au bailleur : quatre indices pour reconnaître des puces',
    intro: 'Un courrier qui parle de « bestioles » se perd facilement. Un message accompagné d’une photo nette et d’un mot juste reçoit une réponse plus précise. Voici ce que l’on peut montrer, du plus parlant au plus discret.',
    items: [
      {
        nom: 'Une puce attrapée',
        texte: 'Collez-la avec un morceau de ruban adhésif, puis posez-la sur une feuille blanche à côté d’une règle. Elle fait entre **1 et 3 mm**. Foncée, sans ailes, étroite vue de dessus, elle ne ressemble ni à un moucheron ni à un jeune cafard. L’espèce compte peu pour votre lettre : chez les chats et les chiens, la puce du chat représente plus de **neuf cas sur dix**.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** vue de près : une photo de ce genre vaut mieux que trois paragraphes dans un courrier au bailleur.' },
      },
      {
        nom: 'Une larve dans la poussière',
        texte: 'Secouez doucement le tapis du couchage au-dessus d’un drap clair. Les petits fils pâles qui se tortillent peuvent être des larves. Elles se tiennent loin de la lumière, dans les fibres et les fentes. Ne les confondez pas avec celles des mites ou des anthrènes, plus velues ou installées dans un fourreau. Dans le doute, une image rapprochée nous suffit pour vous répondre.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : pas de pattes, un corps clair. Elle montre que l’insecte se reproduit dans le logement.' },
      },
      {
        nom: 'Des cocons au bord du sol',
        texte: 'Ils prennent la couleur de la poussière qui les recouvre, d’où leur discrétion. Éclairez la plinthe de côté plutôt que de face : les reliefs ressortent mieux. Leur présence change la lecture du dossier, car une puce peut y patienter jusqu’à **un an** au frais (université de Californie). Un logement inoccupé avant votre arrivée pouvait donc en contenir sans que personne s’en plaigne.',
        photo: { ...PH_COCONS, legende: 'Des **cocons sur le bord d’une plinthe** : photographiez-les avant d’aspirer, surtout si vous venez d’entrer dans les lieux.' },
      },
      {
        nom: 'Des piqûres, à titre d’indice',
        texte: 'Des boutons serrés sur les chevilles rendent la puce plausible, sans la désigner à coup sûr. Moustiques, punaises et allergies peuvent tromper. Photographiez-les si vous le souhaitez, mais ne bâtissez pas toute votre démarche dessus. Notre comparatif [piqûre de punaise, de puce ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) aide à trier. Une fièvre ou une peau qui gonfle se montrent à un médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **boutons groupés sur la peau** : ils font chercher, ils ne concluent pas.' },
      },
    ],
  },
  local: {
    titre: 'Qui fait quoi contre les puces dans le 93 : quatre acteurs, quatre missions',
    paras: [
      '**L’habitant observe et prépare.** Personne d’autre ne sait où dort le chat, quelle chambre pique le plus et quand tout a commencé. Il dégage les sols, passe l’aspirateur et lave les textiles. Il n’a pas à choisir le produit ni à démonter les plinthes. En Seine-Saint-Denis, **104 153 familles monoparentales** (Insee) comptent sur un seul adulte pour tout organiser : une liste courte, pièce par pièce, vaut mieux qu’un grand ménage impossible à finir avant le traitement.',
      '**Le propriétaire ou le bailleur répond et décide.** Dès qu’il a reçu votre message, il peut demander des précisions, donner son accord ou organiser lui-même le passage. Un refus ou un long silence se traite par écrit, avec un relevé des dates. Il n’est pas utile d’accuser : décrivez, joignez les images, posez une question claire. « Qui prend rendez-vous, et pour quel jour ? » obtient plus qu’un long reproche.',
      '**Le syndic ou le gestionnaire ouvre ce qui est commun.** La cave, le local à poussettes et les couloirs lui reviennent. Un chat qui s’y réfugie ou des souris qui y nichent peuvent entretenir une source hors des appartements. Dans ce cas, le problème des rongeurs doit être pris au sérieux en même temps ; voyez notre page [souris en Seine-Saint-Denis](/souris/seine-saint-denis). Sans indice de ce genre, inutile de réclamer que l’on pulvérise tout le bâtiment.',
      '**Le vétérinaire protège l’animal, notre équipe traite le logement.** Ces deux gestes se complètent et aucun ne remplace l’autre. L’animal porte environ 5 % des puces d’un foyer ; les 95 % qui restent se trouvent autour de lui, dans l’habitat. Rapprochez les deux rendez-vous autant que possible. Et si vous vivez sans chien ni chat, ne vous arrêtez pas là : l’article [des puces dans une maison sans animal](/blog/puces-maison-sans-animal) passe en revue les autres origines.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces en Seine-Saint-Denis (93) : le déroulé, avec la part de chacun',
    etapes: [
      { t: 'Vous signalez, nous questionnons', x: 'Par téléphone au **07 68 07 72 19** ou sur WhatsApp, décrivez le logement et envoyez vos clichés. Dites si vous êtes locataire, propriétaire ou gestionnaire : cela évite d’établir un devis au mauvais nom. Il est gratuit. Pour un appartement, le prix démarre à **120 € TTC** ; pour une maison, il dépend du devis ([voir la page des prix](/tarifs/puces)).' },
      { t: 'Vous libérez les sols', x: 'Jouets, chaussures, sacs et couvertures quittent le passage. L’aspirateur atteint les coins, puis son sac part à la poubelle extérieure. Le couchage de l’animal est lavé à **60 °C**. Si une personne âgée ou un parent seul ne peut pas déplacer un meuble, prévenez-nous au moment de l’appel afin que l’on sache quoi prévoir.' },
      { t: 'Nous inspectons et nous appliquons', x: 'Le repérage va du panier vers les bords de la pièce, puis vers les autres pièces. L’insecticide professionnel est associé à un régulateur de croissance, qui vise les stades jeunes. Il est destiné aux sols et aux textiles retenus. Certains tissus reçoivent de la vapeur sèche. Le technicien vous indique ensuite quand revenir dans les pièces.' },
      { t: 'Vous entretenez, nous restons joignables', x: 'Un aspirateur passé tous les jours ou tous les deux jours aide les dernières puces à quitter leur cocon et retire une partie des autres stades. Notez les pièces où il en reste. Un second passage peut être programmé si besoin. L’attestation remise après l’intervention rejoint vos échanges avec le bailleur ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces en Seine-Saint-Denis (93) : cinq cas types, et le premier appel à passer',
    cas: [
      { t: 'Cas type : le locataire du parc social', x: 'Il est piqué depuis une semaine et n’a pas d’animal. Son premier appel va au gardien, son premier écrit à l’agence. Il cite l’étage, la date et la présence de crottes dans la cave, s’il en a vu. Pendant qu’il attend la réponse, il évite de déposer ses tapis au local commun, où ils pourraient déplacer le problème.' },
      { t: 'Cas type : la propriétaire d’un pavillon', x: 'Son chien se gratte depuis la fin de l’été. Elle appelle le vétérinaire, puis nous, dans la même journée. Personne d’autre n’a son mot à dire, mais tout le monde a une tâche : les enfants rangent, la buanderie tourne, le garage est vidé des vieilles couvertures. Le devis tient compte des deux niveaux et de l’escalier moquetté.' },
      { t: 'Cas type : le bailleur qui relouait', x: 'Entre deux occupants, l’appartement est resté fermé. Le nouveau locataire signale des sauts sur ses chaussettes dès la remise des clés. Le bailleur retrouve la date de départ, demande s’il y avait un chat, puis fait traiter les sols avant l’arrivée des meubles. Une pièce vide facilite le travail, à condition de s’y prendre à temps.' },
      { t: 'Cas type : la copropriété partagée', x: 'Deux appartements se plaignent, un troisième possède trois chats. Le raccourci est tentant. Le conseil syndical préfère recueillir les faits, sans nommer personne dans le hall. Une visite de la cave, un mot au propriétaire des chats et des dates comparées évitent une querelle, et permettent de savoir dans quels logements le traitement est utile.' },
      { t: 'Cas type : le chien en garde alternée', x: 'Il passe la semaine à Bondy et le week-end chez un parent, dans une autre ville. L’élimination réussit d’abord, puis les piqûres reviennent chaque lundi. Les deux foyers comparent leurs observations. Un traitement unique ne suffisait pas : il fallait laver les deux paniers et regarder ce qui se passait dans l’autre salon.' },
    ],
  },
  quiPaie: {
    titre: 'Puces dans un logement du 93 : loyer, charges, parties communes, qui règle ?',
    paras: [
      'La loi du 6 juillet 1989 demande au bailleur de remettre un logement décent, exempt de toute infestation d’espèces nuisibles et parasites. Quand les puces sont là dès l’entrée dans les lieux, ce texte est votre point d’appui. Quand elles apparaissent des mois plus tard, avec un animal dans le foyer, l’origine se discute. Nous ne pouvons pas vous dire à l’avance qui prendra la dépense à sa charge.',
      'Pour les parties communes, service-public.fr range la désinsectisation parmi les charges que le bailleur peut récupérer auprès des locataires. Demandez le détail si une ligne de votre décompte vous surprend. Ne confondez pas avec l’intérieur du logement, dont le coût dépend de l’origine et de votre accord avec le propriétaire. Notre dossier [location, copropriété : qui paie contre les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie) détaille ces cas.',
      'Un désaccord ne se règle pas en cessant de payer son loyer. Conservez vos courriers datés, puis sollicitez l’**ADIL de Seine-Saint-Denis**, qui informe gratuitement sur le logement, ou un **conciliateur de justice**. Une attestation d’intervention peut compléter votre dossier. Elle indique qu’un traitement a eu lieu ; elle ne juge pas le propriétaire, ni le locataire.',
    ],
  },
  faq: [
    { q: 'Votre équipe vient-elle dans toute la Seine-Saint-Denis pour des puces ?', a: 'Oui, dans les 39 communes, de Saint-Ouen-sur-Seine à Coubron et d’Épinay-sur-Seine à Gournay-sur-Marne. Indiquez le code postal, l’étage et les conditions d’accès dès l’appel. Pour Les Lilas, une [page puces consacrée à la ville](/puces/les-lilas) donne en plus des repères locaux.' },
    { q: 'Je suis locataire HLM dans le 93 : à qui écrire pour des puces ?', a: 'À votre organisme bailleur, en prévenant aussi le gardien s’il y en a un. Donnez votre numéro de logement, l’étage, la date des premiers signes et joignez deux ou trois photos. Demandez une réponse écrite avec la marche à suivre. Gardez une copie de tout ce que vous envoyez.' },
    { q: 'Puis-je appeler une entreprise moi-même sans attendre mon bailleur ?', a: 'Vous pouvez nous appeler pour un avis et un devis, mais mieux vaut écrire au bailleur avant d’engager la dépense. Autrement, le remboursement peut devenir un sujet de désaccord. Si la situation touche un enfant ou une personne fragile, dites-le clairement dans votre message et conservez l’heure d’envoi.' },
    { q: 'Mon bailleur affirme que mon chat est responsable : que répondre ?', a: 'Répondez par des faits, pas par une supposition. Quand le chat est-il arrivé, sort-il, depuis quand avez-vous des piqûres, l’ancien occupant avait-il un animal ? L’avis du vétérinaire et la date d’entrée dans le logement peuvent éclairer l’échange. L’ADIL vous aidera si vous ne trouvez pas d’accord.' },
    { q: 'Combien coûte un traitement anti-puces pour un appartement en Seine-Saint-Denis ?', a: 'À partir de 120 € TTC, avec un devis gratuit. La surface, l’encombrement et les sols jouent sur l’estimation. Pour un pavillon, une cave commune ou un local professionnel, le prix est établi sur devis. Préparez une photo de chaque pièce, elle remplace avantageusement une longue description.' },
    { q: 'Les puces peuvent-elles venir de la cave d’un immeuble de Bobigny ou de Bondy ?', a: 'C’est possible si un chat, des souris ou des rats y vivent, dans ces villes comme ailleurs. La cave n’est pas coupable par nature. Cherchez des crottes, une couverture, un passage d’animal, puis signalez-le au gestionnaire. Des piqûres reçues uniquement au salon orientent plutôt vers le logement.' },
    { q: 'Un animal est-il obligatoire pour avoir des puces chez soi ?', a: 'Non, des cocons peuvent subsister après le départ de l’animal d’un autre. Un visiteur, un tapis d’occasion ou des rongeurs sont d’autres explications. Notez ce qui a changé dans le mois qui précède les premières piqûres : meuble, invité, emménagement, travaux en cave. La réponse se trouve parfois dans cette liste.' },
    { q: 'Dois-je informer mes voisins de palier à Montreuil ou à Saint-Denis ?', a: 'Oui, c’est un bon réflexe si vous le faites sans accuser. Demandez simplement s’ils ont remarqué des piqûres ou un animal errant. Leur réponse peut éviter de chercher la source au mauvais endroit. Ils restent libres de faire contrôler leur appartement : votre propre rendez-vous n’en dépend pas.' },
    { q: 'Que se passe-t-il si la moitié du logement n’est pas prête ?', a: 'Le traitement perd en efficacité, car un sol couvert ne peut pas être atteint. Prévenez-nous plutôt que de tout pousser au dernier moment dans une autre chambre. Nous pouvons vous dire par quoi commencer : la pièce où dort l’animal, puis le salon, puis les chambres et les couloirs.' },
    { q: 'Comment préparer un petit appartement où vivent plusieurs enfants ?', a: 'Travaillez avec des sacs fermés : un pour les peluches, un pour le linge, un pour ce qui n’a pas besoin d’être lavé. Libérez d’abord les bords des pièces. Prévoyez un endroit où attendre avec les enfants. Le technicien vous précisera quand rentrer, une fois l’application terminée.' },
    { q: 'Faut-il jeter son matelas ou son canapé quand on a des puces ?', a: 'Non, pas par principe. Un meuble abandonné dans le hall risque même de créer un souci pour un autre foyer. Aspirez les coutures et les replis, lavez les housses qui peuvent l’être et montrez-nous l’état du tissu. La vapeur sèche convient à certains textiles, après vérification de la matière.' },
    { q: 'Est-ce utile de traiter une maison entière si une seule chambre pique ?', a: 'Il faut au moins contrôler les autres pièces, car l’animal et les occupants circulent. Une chambre isolée peut suffire à expliquer la plainte, mais le canapé ou l’escalier peuvent cacher la réserve. Notre devis part des indices relevés, pas d’une règle automatique valable pour tous les pavillons.' },
    { q: 'Les hôtels proches de l’aéroport sont-ils concernés par les puces ?', a: 'Un hôtel peut l’être comme tout lieu qui accueille des voyageurs et parfois des animaux. Tremblay-en-France compte neuf hôtels et 2 197 chambres selon l’Insee. Un signalement dans l’un d’eux ne dit rien des autres. Isolez la chambre, gardez l’insecte et demandez un devis pour les pièces à examiner.' },
    { q: 'Peut-on emménager dans un logement où l’ancien locataire avait des puces ?', a: 'Oui, mais demandez d’abord ce qui a été fait et à quelle date. Une aspiration soignée avant les cartons est utile, sans prouver que tous les cocons ont disparu. Entrez avec des chaussettes claires et regardez pièce par pièce. Si des puces sautent, prévenez aussitôt le propriétaire par écrit.' },
    { q: 'Le gardien peut-il pulvériser un produit dans mon appartement ?', a: 'Demandez-lui d’abord qui l’a mandaté et quel professionnel suit l’intervention. L’emploi de produits biocides professionnels suppose un certificat, le **Certibiocide**, que possèdent nos techniciens. Un traitement isolé, sans préparation ni prise en compte de l’animal, laisse de côté les stades cachés.' },
    { q: 'Les bombes et fumigènes vendus en magasin peuvent-ils suffire ?', a: 'Non, et l’université du Kentucky déconseille les fumigènes contre les puces. Le problème se loge au ras du sol et dans les fibres, à des endroits qu’il faut traiter précisément. Avant de dépenser de l’argent en essais, faites identifier l’insecte et demandez un devis gratuit.' },
    { q: 'Après le traitement, est-il normal de voir sauter une puce ?', a: 'Oui, pendant quelques semaines. Les cocons s’ouvrent à leur rythme et les adultes rencontrent alors le produit appliqué. Continuez à passer l’aspirateur. Si vous en voyez toujours après un mois, ou si leur nombre augmente, recontactez-nous avec la date et la pièce, plutôt que d’ajouter un produit de votre côté.' },
    { q: 'Puces ou punaises de lit : l’erreur change-t-elle quelque chose pour le bailleur ?', a: 'Oui, car l’inspection et la méthode ne sont pas les mêmes. La punaise se cherche autour du lit, la puce au sol et près des animaux. Vérifiez l’insecte avant d’envoyer votre courrier. Notre page [punaises de lit en Seine-Saint-Denis](/punaises-de-lit/seine-saint-denis) vous aide si les indices se concentrent sur le sommier.' },
    { q: 'Pouvez-vous intervenir sans que tout l’immeuble soit au courant ?', a: 'Oui, un véhicule banalisé peut être demandé. Précisez-le au moment de prendre rendez-vous. En revanche, si la source se trouve dans une partie commune, il faudra bien prévenir le gestionnaire. Vous pouvez le faire sans mentionner autre chose que les faits.' },
    { q: 'Quels départements desservez-vous autour de la Seine-Saint-Denis ?', a: 'Tous ceux d’Île-de-France. Pour les plus proches, consultez [les puces à Paris](/puces/paris), dans les [Hauts-de-Seine](/puces/hauts-de-seine), dans le [Val-d’Oise](/puces/val-d-oise) ou en [Seine-et-Marne](/puces/seine-et-marne). Un animal partagé entre deux départements mérite que les deux adresses soient mentionnées dès l’appel.' },
  ],
  faqComplete: true,
  sources: [INSEE, INSEE_AUB, COMMUNES, LOI_89, SP_DECENT, CHARGES_F947, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY],
  blocs: {
    essentiel: {
      titre: 'Puces en Seine-Saint-Denis (93) : sept réponses avant de décrocher le téléphone',
      points: [
        '**Locataire ?** Écrivez au bailleur dès les premiers signes, photos à l’appui.',
        '**Copropriétaire ?** Prévenez le syndic si la cave ou les couloirs sont en cause.',
        '**En pavillon ?** Préparez tous les niveaux, pas uniquement le salon.',
        '**Un chien, un chat ?** Le vétérinaire s’en charge, au même moment que nous le logement.',
        '**Aucun animal ?** Cherchez du côté de l’ancien occupant, des rongeurs ou d’un meuble récupéré.',
        '**Le prix ?** À partir de 120 € TTC en appartement, sur devis gratuit ailleurs.',
        '**Et ensuite ?** Aspirateur régulier, garantie d’un an et second passage si besoin.',
      ],
    },
    barometre: 'Locataires, maisons, HLM : ces proportions décrivent la façon d’habiter la Seine-Saint-Denis, pas la présence de puces. Une famille d’Aubervilliers n’est pas plus exposée parce qu’elle loue, ni un foyer de Coubron épargné parce qu’il possède sa maison. Le statut éclaire les démarches, l’inspection éclaire le reste.',
    interventionNote: 'Vous devez expliquer à un voisin ou à un bailleur pourquoi tout ne disparaît pas en un soir ? Partagez-lui [les étapes de vie d’une puce](/blog/cycle-de-vie-puce). Notre méthode est décrite sur la page [service puces](/services/puces).',
    methodes: {
      titre: 'Traitement anti-puces dans le 93 : cinq moyens, et qui les met en œuvre',
      intro: 'Aucun outil ne fait tout. Certains reviennent à l’occupant, d’autres au professionnel. Les confondre conduit à recommencer.',
      items: [
        { t: 'L’aspirateur, entre vos mains', x: 'Il retire environ 90 % des œufs d’une moquette, mais seulement 15 à 27 % des larves (Wikipédia, puce du chat). C’est donc un allié sérieux et un remède incomplet. Insistez sous le canapé et le long des murs.' },
        { t: 'Le lavage, pour ce qui passe en machine', x: 'Housses, plaids et coussins de l’animal partent à 60 °C si leur étiquette le permet. Transportez-les dans un sac fermé jusqu’à la machine ou la laverie, sans les secouer dans l’escalier.' },
        { t: 'L’insecticide professionnel, par le technicien', x: 'Il est appliqué sur les sols et les textiles repérés, jamais au hasard. Le régulateur de croissance associé agit sur le développement des jeunes puces, que l’occupant ne voit pas.' },
        { t: 'La vapeur sèche, sur les tissus adaptés', x: 'Elle traite des replis de fauteuil ou de canapé que l’on ne peut pas mettre en machine. Le tissu est regardé avant, car toutes les matières ne supportent pas la chaleur.' },
        { t: 'La recherche de la source, à plusieurs', x: 'Occupant, voisin, gardien et technicien détiennent chacun un morceau de l’histoire. Un ancien locataire, une cave visitée par des souris ou un chat nourri dans la cour apparaissent rarement au premier appel.' },
      ],
    },
    pourquoi: {
      titre: 'Élimination des puces en Seine-Saint-Denis : ce qu’un professionnel apporte à un dossier',
      items: [
        { t: 'Un insecte nommé', x: 'Puce, punaise, moustique : le mot juste évite de demander au bailleur une intervention qui ne correspond pas.' },
        { t: 'Un devis à présenter', x: 'Il est gratuit et peut être transmis au propriétaire ou au syndic avant toute décision. Vérifiez que l’adresse et les pièces y figurent bien.' },
        { t: 'Des techniciens certifiés', x: 'Ils possèdent le Certibiocide et appliquent des produits réservés à cet usage. Posez vos questions sur place, y compris sur le retour des enfants.' },
        { t: 'Des consignes réalisables', x: 'Un studio encombré et une maison de trois niveaux ne se préparent pas de la même façon. Dites ce qui vous est impossible, nous adaptons l’ordre des tâches.' },
        { t: 'Une attestation', x: 'Elle rappelle qu’un traitement a eu lieu et peut servir à un bailleur, à un syndic ou à un futur échange sur le logement.' },
        { t: 'Une garantie d’un an', x: 'Les symptômes peuvent persister un temps, mais vous avez un interlocuteur à rappeler si l’infestation repart ou ne diminue pas.' },
      ],
    },
    attente: {
      titre: 'Se débarrasser des puces dans le 93 : quoi faire pendant que le bailleur répond ?',
      faire: [
        'Tenir **un journal** : date, pièce, nombre de piqûres, puce vue ou non.',
        'Envoyer **un seul message complet**, plutôt que six photos sans explication.',
        'Passer **l’aspirateur** sous les lits et vider l’appareil hors de l’immeuble.',
        'Réserver **un couchage unique** à l’animal, avec une housse que l’on peut laver.',
        'Demander à l’ancien occupant ou au gardien **si un chat ou un chien vivait là**.',
      ],
      eviter: [
        'Accuser **un voisin** sur le groupe de messagerie de l’immeuble.',
        'Laisser **un tapis infesté** dans la cage d’escalier ou au local à encombrants.',
        'Déplacer **les enfants et leurs matelas** d’une chambre à l’autre chaque soir.',
        'Faire signer **un devis par la mauvaise personne**, sans avoir prévenu le propriétaire.',
        'Vaporiser **un parfum ou du vinaigre** partout et croire le sujet clos.',
      ],
      note: 'Vous revenez d’un long séjour et la question du bailleur se mêle à celle des vacances ? Lisez [les puces dans un logement resté vide](/blog/puces-retour-de-vacances-logement-vide) avant de rédiger votre message.',
    },
    tarifsIntro: 'Le traitement d’un appartement de Seine-Saint-Denis débute à 120 € TTC. Le devis, gratuit, peut être adressé au locataire, au propriétaire ou au gestionnaire : précisez le bon destinataire. Une maison, une cave commune ou des locaux professionnels font l’objet d’un chiffrage distinct selon leur surface et leurs sols.',
    garantie: {
      titre: 'Garantie d’un an contre les puces : ce que chacun doit surveiller',
      paras: [
        'Après notre passage, la garantie court pendant **un an**. L’occupant garde l’œil sur les chevilles, le panier et le canapé. Si des puces persistent au-delà du premier mois, il nous rappelle avec des éléments simples : pièce, date, photo. Un second passage est alors étudié si besoin, sans repartir de zéro dans les explications.',
        'Le bailleur ou le syndic peut aider en signalant ce qui bouge autour du logement : cave rouverte, chat errant installé, souris repérées. Une source nouvelle dans les parties communes ne se règle pas sur un tapis de salon. Conservez l’attestation avec le bail ou les papiers de la copropriété, elle rappelle la date exacte du traitement.',
      ],
    },
    pros: {
      titre: 'Bailleurs, hôteliers, restaurateurs du 93 : organiser une désinsectisation contre les puces',
      intro: 'La réussite dépend du premier tri : un signalement confirmé, un lieu délimité, une personne qui a les clés. Notre page [solutions pour les professionnels](/professionnels) présente les secteurs que nous accompagnons.',
      items: [
        { t: 'Pour un organisme ou un bailleur privé', x: 'Notez logement, étage, présence d’animal et date d’entrée. Avant un relogement, une pièce vide et accessible simplifie l’application. Prévenez les occupants de la préparation attendue, dans un message court.' },
        { t: 'Pour un hôtel', x: 'La Seine-Saint-Denis réunit 107 hôtels et 12 634 chambres au 1er janvier 2026 (Insee). Une chambre où un chien a séjourné se retire de la vente le temps du contrôle, avec ses rideaux et ses plaids.' },
        { t: 'Pour un restaurant, un commerce ou un bureau', x: 'Regardez le vestiaire, la réserve et le coin de repos, sans oublier un éventuel animal de garde. Les tissus et les tapis de l’accueil sont plus parlants que le carrelage de la salle.' },
        { t: 'Pour un foyer ou un Ehpad', x: 'Désignez une seule personne pour recueillir les observations et ouvrir les chambres. Elle précise les horaires possibles, les résidents à déplacer et les fauteuils partagés à examiner.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des puces en Seine-Saint-Denis : une habitude par acteur',
      items: [
        { t: 'Le locataire', x: 'À l’entrée dans les lieux, il inspecte les sols nus et demande si un animal y a vécu. Trois photos datées valent un long débat plusieurs mois après.' },
        { t: 'Le propriétaire occupant', x: 'Il suit la protection de son animal avec le vétérinaire et nettoie les abris du dehors. L’ombre humide sous une terrasse mérite davantage d’attention qu’un gazon au soleil.' },
        { t: 'Le bailleur', x: 'Entre deux occupants, il fait aspirer les sols et pose la question des animaux. Un logement fermé longtemps se vérifie avant la remise des clés, pas après la première plainte.' },
        { t: 'Le syndic', x: 'Il garde les caves fermées, propres et sans matelas abandonné. Toute trace de rongeurs est prise au sérieux, puisqu’ils peuvent transporter des puces (NPIC).' },
        { t: 'Le voisin', x: 'S’il nourrit un chat sans maître, il en parle au lieu de le cacher. Une solution trouvée avec la mairie ou une association coûte moins de disputes qu’une cave encombrée de vieilles couvertures.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces en Seine-Saint-Denis (93) : agir vite sans brûler les étapes',
      paras: [
        'L’**urgence**, c’est un bébé couvert de boutons, une personne qui ne peut plus dormir chez elle, un animal affaibli par ses parasites. Voyez d’abord un médecin ou le vétérinaire. Ensuite, prévenez le bailleur par écrit et appelez-nous dans la foulée : l’un n’empêche pas l’autre. Un message envoyé à 21 heures garde sa valeur, même si l’agence n’ouvre que le lendemain.',
        'Au **07 68 07 72 19**, sept jours sur sept, dites en une phrase votre statut, votre ville et ce que vous voyez. Notre exterminateur vous demandera des photos, vous donnera les gestes utiles et cherchera un rendez-vous. Même dans l’**urgence**, gardez une puce et une photo du sol avant de nettoyer : dix minutes plus tard, l’indice aura disparu.',
      ],
    },
    mairieNote: 'Votre mairie peut être contactée pour un chat errant, des rongeurs dans la rue ou un problème d’hygiène qui dure dans un immeuble, après une démarche écrite restée sans résultat. Elle ne remplace ni le bailleur, ni le syndic, ni le vétérinaire. Présentez les faits, les dates et les réponses déjà reçues.',
  },
}

export default fiche
