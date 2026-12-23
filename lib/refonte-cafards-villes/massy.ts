// Cafards à Massy (91300) : page écrite pour la ville le 23/12/2026 (angle : les heures de la journée et de la nuit).
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/massy.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, RUTGERS_1322, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('91377', 'Massy')
const INSEE = { label: 'Insee, dossier complet, Massy (91377) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91377' }
const WIKI_VILLE = wiki('Massy', 'géographie, gares, grand ensemble, Bièvre, opéra')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'On quitte Massy à 7 heures par le RER, on y rentre à 20 heures, et entre les deux la cuisine reste seule. Enfin, presque seule. Les cafards vivent à contretemps : c’est à minuit, quand la maison dort, qu’ils sortent chercher à boire et à manger. Pour les traiter, il faut donc penser à la montre, celle de vos journées comme celle de leurs nuits.',
  societe: {
    titre: 'Société de désinsectisation à Massy (91300) : un traitement des cafards qui tient dans votre emploi du temps',
    paras: [
      'Quatre gares, deux lignes de RER, le TGV, le tramway T12 : Massy est l’un des grands nœuds ferroviaires d’Île-de-France, et ses **51 729 habitants** (Insee) vivent en partie au rythme des quais. Les 25 à 39 ans y sont **14 327**, soit 27,7 % de la population. Ces chiffres ne disent pas à quelle heure vous êtes chez vous, alors nous posons la question avant de fixer un rendez-vous.',
      'L’horaire n’est pas un détail de confort. Il décide de ce que vous pouvez observer, du moment où l’appât est consommé et de la personne qui surveillera les pièges. Une **société de désinsectisation** qui passe à midi dans une cuisine vide doit savoir lire ce qui s’y est déroulé pendant la nuit : traces, mues, étuis, odeur, sens de circulation.',
      'L’équipe part de **Saint-Maurice** et rejoint Massy par l’A86 et l’A6. Le créneau de 19 heures coûte le même prix que celui de 10 heures, samedi et dimanche inclus. D’autres visiteurs nocturnes vous réveillent ? Regardez du côté des [punaises de lit à Massy](/punaises-de-lit/massy), des [souris à Massy](/souris/massy) ou de la [dératisation à Massy](/deratisation/massy).',
    ],
  },
  chiffres: [
    { valeur: '27,7 %', texte: 'des Massicois ont entre 25 et 39 ans, soit 14 327 habitants. À l’âge des trajets quotidiens et des dîners tardifs, un rendez-vous en soirée rend service.', source: INSEE },
    { valeur: '575', texte: 'chambres dans les 5 hôtels de la commune. Un signalement y arrive à toute heure, et la chambre doit pouvoir être contrôlée entre deux clients.', source: INSEE },
    { valeur: '7 jours', texte: 'au moins avant une baisse nette avec un appât. L’effet se mesure en semaines, pas en heures, même si l’impatience est compréhensible.', source: UC_IPM },
    { valeur: '3 mm', texte: 'la taille d’une jeune blatte germanique. À minuit, sous une ampoule faible, on la prend aisément pour une poussière qui bouge.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Massy heure par heure : cinq adresses où surprendre les cafards au bon moment',
    intro: 'Du vieux clocher à la gare, chaque lieu a ses heures de pointe. Le quartier ne dit pas si votre logement est touché, mais il aide à choisir quand regarder et quand nous recevoir.',
    zones: [
      {
        nom: '7 heures, la gare de Massy-Verrières',
        texte: 'Un café debout, un sac attrapé, la porte qui claque. Près de la gare du **RER C**, comme partout où l’on part tôt, la vaisselle du matin peut attendre le soir. Rincez au moins la tasse et videz l’eau de l’évier : ce sont deux ressources de moins pour douze heures. Nous pouvons passer avant votre train si la cuisine a été laissée intacte depuis la veille.',
        photo: photoVille('massy', 'gare-massy-verrieres.jpg', 'Quai de la gare de Massy-Verrières sur la ligne C du RER', 'La **gare de Massy-Verrières** : avant de courir vers le quai, un évier vide et sec change la journée d’une blatte.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Massy_-_Verri%C3%A8res_Ligne_C-02.jpg'),
      },
      {
        nom: '11 heures, le centre et son vieux clocher',
        texte: 'Autour du clocher de Sainte-Marie-Madeleine, le bourg ancien, en partie détruit pendant la Seconde Guerre mondiale, côtoie des constructions plus récentes. La matinée est propice à l’examen d’une cave ou d’une cour, avec la lumière du jour. Commerçant, réservez-nous ce créneau creux avant le service : la réserve et les évacuations se contrôlent sans gêner un client.',
        photo: photoVille('massy', 'clocher-pierre.jpg', 'Le clocher de Sainte-Marie-Madeleine de Massy vu en contre-plongée, ses contreforts et son horloge', 'Le **clocher de Sainte-Marie-Madeleine** : dans le centre, la fin de matinée convient bien à l’inspection d’une cave.', 'X-Javier', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Clocher_de_l%27%C3%A9glise_Sainte_Marie_Madeleine%2C_Massy_%28Essonne%29%2C_France_-_010.JPG'),
      },
      {
        nom: '16 heures, le mail de Vilmorin',
        texte: 'Une allée plantée entre des immeubles, l’heure du goûter. Dans un appartement, les biscuits passent du sac au canapé et du canapé au tapis. Ce sont de petits repas laissés pour la nuit. Un coup d’aspirateur avant le dîner vaut mieux qu’un grand ménage le dimanche. Lorsque nous venons, nous incluons le salon si l’on y mange, et pas seulement la cuisine.',
        photo: photoVille('massy', 'mail-vilmorin.jpg', 'Allée bordée d’une haie taillée, de massifs et d’arbres en fleurs entre des immeubles, mail de Vilmorin à Massy', 'Le **mail de Vilmorin** : après le goûter, trois minutes d’aspirateur retirent un repas aux blattes.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vilmorin_mail_Vilmorin_3.jpg'),
      },
      {
        nom: '20 heures, Massy-Opéra',
        texte: 'Massy possède le seul opéra de la banlieue parisienne, d’après Wikipédia, et le quartier Massy-Opéra est un **grand ensemble** du début des années 1960. Le soir, les cuisines s’allument étage après étage. Pour un immeuble collectif, c’est aussi l’heure où l’on trouve plus facilement les occupants chez eux, donc un bon moment pour contrôler plusieurs logements reliés par une même descente d’eau et répondre aux questions de chacun.',
        photo: photoVille('massy', 'massy-opera.jpg', 'Immeubles de grande hauteur rue des États-Unis à Massy-Opéra', '**Massy-Opéra** : en soirée, plusieurs voisins peuvent ouvrir leur porte pour un contrôle groupé.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_des_Etats-Unis_Massy.jpg'),
      },
      {
        nom: 'Minuit, les hauteurs du Pileu',
        texte: 'Au sud-ouest, vers Palaiseau, le square descend en escalier entre les massifs. Dans une maison calme, minuit est l’heure de vérité : entrez dans la cuisine sans allumer le plafonnier, puis braquez une lampe vers l’évier. Notez où l’insecte fuit. Cette unique observation vaut un long interrogatoire et nous dira s’il faut commencer par la plinthe, le four ou l’évacuation.',
        photo: photoVille('massy', 'square-pileu-escalier.jpg', 'Escalier à rampe métallique descendant entre des massifs vers une esplanade sablée entourée d’arbres, square du Pileu à Massy', 'Le **square du Pileu** : la nuit venue, une lampe braquée sur l’évier renseigne mieux qu’une heure de recherche en journée.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_Pileu_square_vu_d%27en_haut.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Rencontre nocturne à Massy : mettre un nom sur le cafard aperçu entre deux portes',
    intro: 'Vous l’avez vu deux secondes, à moitié réveillé. C’est peu, mais c’est parfois assez. Fiez-vous à l’allure et au lieu, puis cherchez confirmation avec un piège.',
    items: [
      {
        nom: 'Celle qui sprinte : blatte germanique',
        texte: 'À peine la lumière allumée, elle a disparu sous le four. Brun clair, longue de **13 à 16 mm**, elle porte deux bandes foncées derrière la tête. La cuisine et la salle de bains lui suffisent, avec leurs appareils tièdes. Une apparition à midi, en pleine lumière, peut signaler que les cachettes sont déjà bien occupées.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : rapide, brun clair, elle rejoint sa fente en un instant.' },
      },
      {
        nom: 'Celle qui traîne : blatte orientale',
        texte: 'Vous avez eu le temps de la regarder : elle marche. Presque noire, brillante, de **18 à 29 mm**, elle reste au sol et ne vole pas. On l’associe aux caves, aux conduites et aux égouts. La croiser en sortant les poubelles le soir n’a pas le même sens que la trouver près du micro-ondes. Dites-nous donc où vous étiez.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : lente et sombre, on a le temps de noter d’où elle vient.' },
      },
      {
        nom: 'L’horloge de la colonie : l’oothèque',
        texte: 'Cet étui brun d’environ **6 mm** est un compte à rebours. Il renferme une trentaine d’œufs chez l’espèce germanique, et l’incubation dure à peu près trente jours. La femelle le transporte jusqu’aux derniers moments. En découvrir un vide indique que les jeunes sont déjà sortis ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** : environ trente jours séparent sa formation de la sortie des jeunes.' },
      },
      {
        nom: 'Les plus petites : jeunes blattes',
        texte: 'Elles sont sombres, plates et dépourvues d’ailes. Voir ces points de **3 mm** toujours au même endroit, soir après soir, donne une bonne idée du refuge et du lieu où placer le traitement. Posez le piège à moins d’un mètre, le long du bord. Le lendemain matin, photographiez-le avant de partir au travail, puis remettez-le exactement en place.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : si elles reviennent au même coin chaque soir, le refuge est tout près.' },
      },
    ],
  },
  local: {
    titre: 'Matin, midi, soir, nuit : vingt-quatre heures avec un cafard dans une cuisine de Massy',
    paras: [
      '**Le matin, il s’est déjà caché.** Vous préparez le café, tout paraît normal. Regardez pourtant le bord du plan de travail : de petites taches sombres peuvent trahir le passage de la nuit. À Massy, **9 563** ménages ne comptent qu’une personne (40,3 %, Insee). Personne ne vous confirmera ce que vous avez cru voir, d’où l’intérêt d’un piège daté, relevé avant de fermer la porte.',
      '**À midi, la cuisine lui appartient.** Le réfrigérateur tourne, l’évier goutte, aucun pas ne vibre sur le sol. Si vous travaillez à domicile, votre déjeuner devant l’écran crée une seconde salle à manger : miettes dans le clavier, tasse sur le radiateur. Un bureau dans la chambre mérite alors les mêmes attentions que la cuisine, y compris un piège derrière la multiprise.',
      '**Le soir, il attend.** Cuisson, vaisselle, sac d’école : l’activité le retient dans sa fente. C’est le bon moment pour lui retirer ses provisions. Poubelle fermée, plaque essuyée, eau du bac vidée. Un repas livré laisse un emballage gras ; pliez-le, sortez-le. Quelques gestes à 21 heures, répétés chaque soir, soutiennent mieux le traitement qu’un grand nettoyage dix jours plus tard.',
      '**La nuit, il travaille, l’appât aussi.** Quand les lumières s’éteignent, les blattes explorent les bords et les angles. Elles longent la plinthe, montent le long d’un tuyau, s’arrêtent sous une goutte. Le gel posé sur leur trajet est consommé sans que vous entendiez rien. Voilà pourquoi un insecticide vaporisé avant de se coucher dessert tout le monde : il interrompt la seule plage horaire pendant laquelle le traitement fait son œuvre.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Massy (91300) : quatre rendez-vous calés sur vos horaires',
    etapes: [
      { t: 'Un message entre deux trains', x: 'Photo, numéro d’étage, heure de l’observation : trente secondes suffisent. Nous répondons avec une identification et une première estimation. **Studio, T1 ou T2 : dès 120 € TTC.** Les logements plus vastes et les locaux professionnels reçoivent un devis gratuit ([voir les tarifs](/tarifs/cafards)).' },
      { t: 'Une visite quand vous êtes là', x: 'Tôt, tard, le samedi : vous choisissez parmi les créneaux libres. Le technicien inspecte les moteurs, l’évier, la salle de bains et chaque lieu où l’on grignote. Il vous demande de raconter votre dernière nuit d’observation.' },
      { t: 'Un traitement avant la nuit', x: 'Le **gel appât** peut être posé en fin de journée, juste avant l’heure de sortie des blattes. La **vapeur sèche** traite les joints et les bords accessibles. Une pulvérisation ciblée, confiée à un technicien **Certibiocide**, se programme lorsque vous pouvez laisser la pièce vide le temps indiqué.' },
      { t: 'Un relevé qui ne vous retient pas', x: 'Vous photographiez les pièges à date fixe et nous les commentons. Le devis fixe la visite de contrôle. Une fois l’activité terminée, nous remettons l’attestation, conseillons les rebouchages et activons la **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Massy (91300) : cinq situations types, de l’aube à minuit',
    cas: [
      { t: '6 h 40, exemple type : la cafetière habitée', x: 'Imaginons une habitante qui voit une antenne sortir du bandeau de sa machine à café. Elle a un train dans vingt minutes. Conseil : débrancher, enfermer l’appareil dans un sac, partir. Le soir, nous examinerions la prise, le meuble et le dessous du plan de travail.' },
      { t: '10 h, exemple type : la chambre libérée', x: 'Un hôtel reçoit un signalement au départ d’un client. La chambre est retirée de la vente, la salle d’eau et le minibar sont démontés, les chambres attenantes vérifiées. L’équipe d’étage connaît la conclusion avant l’arrivée des voyageurs du soir.' },
      { t: '14 h, exemple type : le déjeuner devant l’écran', x: 'Un salarié à domicile mange à son bureau. Deux petites blattes filent sous le caisson. Le traitement viserait la chambre et la cuisine, reliées par une même cloison. Le bureau serait décalé de vingt centimètres pour laisser voir la plinthe.' },
      { t: '19 h 30, exemple type : quatre portes sur le même palier', x: 'Rentrés du travail, quatre foyers ouvrent chacun une demi-heure. Deux cuisines montrent des traces, deux n’ont rien. Le gel serait posé dans les premières, des pièges dans les autres, et un relevé transmis au gestionnaire avant la fin de semaine.' },
      { t: 'Minuit, exemple type : le bruit dans le placard', x: 'Un locataire entend gratter et imagine des dizaines de cafards. Ce bruit fait plutôt penser à un rongeur. La photo d’une crotte allongée confirmerait la piste d’une souris. Nous changerions de piste, donc de méthode, sans vendre un traitement inutile.' },
    ],
  },
  quiPaie: {
    titre: 'Bailleur, syndic, locataire : qui s’occupe des cafards à Massy, et sous quel délai le signaler ?',
    paras: [
      '**Dès la première observation, écrivez.** La loi du 6 juillet 1989, article 6, fait obligation au bailleur de remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Les locataires de Massy sont **14 036** ménages, soit 59,7 % (Insee). Un courriel daté, deux photos, l’heure et la pièce : ce message prend cinq minutes et donne à tous le même point de repère. Précisez si un traitement a déjà eu lieu et à quelle date.',
      '**Avant la réunion de copropriété, prévenez.** Pour une cave, un vide-ordures ou une gaine, le **syndic** est votre interlocuteur ; inutile d’attendre l’assemblée annuelle pour lui signaler un fait. La désinsectisation des parties communes compte parmi les **charges récupérables**, d’après service-public.fr. Les **9 220** ménages propriétaires gèrent, eux, l’intérieur de leur logement.',
      '**Quand les réponses tardent, faites-vous aider.** L’**ADIL** donne un avis gratuit sur votre bail. Le **conciliateur de justice** réunit les parties et cherche un accord, sans trancher. Continuez à régler le loyer et à répondre aux propositions de rendez-vous. De notre part, vous aurez un compte rendu horodaté qui décrit les pièces visitées, sans avis sur les responsabilités.',
    ],
  },
  faq: [
    { q: 'Je travaille à Paris et je rentre tard : pouvez-vous traiter mes cafards à Massy en soirée ?', a: 'Oui, nous proposons des créneaux en soirée et le week-end au tarif habituel. Le soir convient même bien au gel, posé peu avant que les blattes ne sortent. Indiquez l’heure de votre train et le code d’entrée. Si vous avez du retard, un message suffit pour nous prévenir.' },
    { q: 'À quelle heure voit-on le plus les cafards ?', a: 'La nuit, dans le noir et le calme. Pour observer, attendez une heure après l’extinction, entrez doucement et éclairez l’évier de côté. En voir plusieurs au milieu de la journée peut traduire une présence importante. Notez l’heure : elle fait partie des indices que nous exploitons.' },
    { q: 'Combien coûte l’élimination des cafards dans un T2 de Massy ?', a: 'Elle est proposée **à partir de 120 € TTC**, comme pour un studio ou un T1. Les 6 663 résidences principales d’une ou deux pièces de la commune relèvent donc du tarif de départ. Au-dessus, le devis est gratuit et se fait sur photos. La page [tarifs cafards](/tarifs/cafards) explique les écarts.' },
    { q: 'Les gares de Massy apportent-elles des cafards dans les immeubles voisins ?', a: 'Aucune donnée ne le montre, et la proximité d’un quai n’explique pas une colonie dans une cuisine. Un insecte peut voyager dans un bagage, à Massy comme ailleurs. Il ne s’installe que s’il trouve eau, nourriture et abri. Ouvrez votre valise sur un sol clair, puis rangez-la fermée.' },
    { q: 'Je rentre de voyage : comment éviter de ramener une blatte ?', a: 'Secouez le sac au-dessus de la baignoire, inspectez les poches et passez la trousse de toilette en revue. Un appareil emporté, sèche-cheveux ou bouilloire de voyage, se vérifie aussi. En cas de doute, laissez la valise dans un grand sac fermé et surveillez avec un piège. Mieux vaut cinq minutes maintenant.' },
    { q: 'Mon appartement d’Atlantis est récent : par où des cafards peuvent-ils entrer ?', a: 'Par un carton, un appareil d’occasion ou un passage technique mal fermé. L’Insee compte 6 833 résidences principales achevées entre 2006 et 2020 à Massy ; aucune date de construction ne protège à elle seule. Nous vérifions l’électroménager encastré, la gaine et le parking lorsque la résidence en possède un.' },
    { q: 'Dans une tour de Massy-Opéra, combien de logements faut-il contrôler ?', a: 'Commencez par le vôtre et par ceux qui partagent ses arrivées d’eau. Les pièges disent ensuite s’il faut poursuivre vers le haut ou vers le bas. Le bailleur ou le syndic organise l’accès. Un contrôle en fin de journée trouve plus de portes ouvertes qu’un passage à 11 heures.' },
    { q: 'La Bièvre peut-elle attirer des cafards à Villaine ?', a: 'Une rivière n’attire pas la blatte des cuisines. Près du cours d’eau, un insecte de jardin peut entrer par une fenêtre et semer le doute. S’il est noir, grand et lent, regardez la cave et les siphons. Envoyez une photo avec l’heure et le lieu, nous ferons le tri.' },
    { q: 'Quand dois-je partir de chez moi pour un traitement anti-cafards ?', a: 'Pour un gel, vous restez. Pour une pulvérisation ciblée, il faut quitter la pièce, voire le logement, pendant la durée précisée par le technicien, puis aérer. Prévenez-nous si un enfant fait la sieste ou si vous travaillez de nuit : le programme s’organise autour de vos heures de sommeil.' },
    { q: 'Le gel agit-il pendant que je suis au bureau ?', a: 'Oui, il reste en place jour et nuit, mais les blattes le consomment surtout dans l’obscurité. Une cuisine calme et sombre en journée peut y contribuer. Votre rôle consiste à ne pas laver les points posés et à ne rien vaporiser. La baisse devient nette après sept jours ou plus.' },
    { q: 'Est-ce utile de laisser la lumière allumée toute la nuit ?', a: 'Non. Les blattes se replient dans leurs fentes et changent de trajet, sans disparaître. Vous perdez en outre le meilleur moment d’observation. Gardez plutôt une lampe de poche près de la porte et un piège au pied du meuble. L’obscurité fait venir l’insecte jusqu’à l’appât.' },
    { q: 'Je télétravaille dans la chambre et j’y ai vu un cafard : que faire ?', a: 'Retirez la vaisselle et les aliments, tirez le bureau de quelques centimètres et posez un piège derrière. Vérifiez la même nuit la cuisine et la salle de bains. Si elles capturent aussi, la source s’y trouve sans doute. Consultez [cafard dans la chambre](/blog/cafard-dans-la-chambre) pour les étapes suivantes.' },
    { q: 'Un hôtel de Massy peut-il obtenir une intervention entre deux clients ?', a: 'Oui, selon les créneaux disponibles. L’Insee recense 5 hôtels et trois résidences de tourisme dans la commune. Donnez l’heure à laquelle vous souhaitez rendre la chambre à un nouveau client. Nous dirons si le contrôle suffit ou si la chambre doit rester fermée plus longtemps, sans promettre une remise en vente prématurée.' },
    { q: 'Notre restaurant sert midi et soir : à quel moment traiter ?', a: 'Après le service du soir, ou le jour de fermeture, quand les surfaces sont nettoyées et sèches. Les denrées sont couvertes et les appâts placés hors des zones de préparation. Le règlement (CE) 852/2004 prévoit des procédures contre les nuisibles ; notre registre indique la date et l’heure de chaque passage.' },
    { q: 'Combien de nuits sans cafard faut-il avant d’être tranquille ?', a: 'Une nuit calme ne suffit pas, une semaine non plus. Les œufs peuvent éclore après une trentaine de jours, alors nous regardons les pièges sur plusieurs semaines. Gardez le même emplacement et la même heure de relevé. Une série de pièges vides a bien plus de valeur qu’une impression, et c’est elle qui permet d’arrêter le traitement.' },
    { q: 'Le froid de décembre tue-t-il les blattes si j’ouvre les fenêtres en partant ?', a: 'Non. En dessous de **15 °C**, les jeunes de l’espèce germanique ne parviennent plus à l’état adulte (université Rutgers), mais les insectes restent dans les moteurs et les murs. Vous refroidiriez surtout la maison. Aérez dix minutes pour l’humidité et laissez l’appât faire le reste.' },
    { q: 'Peut-on demander une intervention en urgence à Massy avant 8 heures ?', a: 'Oui, vous pouvez la demander. Appelez le **07 68 07 72 19**, décrivez l’**urgence**, et nous vous indiquerons le premier passage possible. Un horaire matinal dépend du planning. En attendant, mettez la nourriture à l’abri et prenez une image de l’insecte. Le prix ne change pas selon l’heure.' },
    { q: 'Mon fils est asthmatique et dort près de la cuisine : les cafards sont-ils un problème ?', a: 'Oui, ils peuvent le devenir : leurs allergènes peuvent aggraver l’asthme. Parlez-en à son médecin. Fermez la porte la nuit, dépoussiérez au chiffon humide et bannissez les aérosols. Signalez-le-nous dès l’appel pour que la chambre soit contrôlée en premier et que les appâts soient placés loin du lit.' },
    { q: 'Intervenez-vous à Palaiseau, Antony ou Verrières-le-Buisson ?', a: 'Oui, ces communes touchent Massy. Pour la première, lisez [cafards à Palaiseau](/cafards/palaiseau). Antony se trouve dans [les Hauts-de-Seine](/cafards/hauts-de-seine). Pour Verrières-le-Buisson, Igny, Wissous, Champlan et Chilly-Mazarin, la page [cafards en Essonne](/cafards/essonne) réunit les informations utiles.' },
    { q: 'Une entreprise de désinsectisation peut-elle s’engager sur une heure et un résultat ?', a: 'Sur un rendez-vous, oui ; sur un nombre d’heures pour tout éliminer, non. Méfiez-vous d’une telle promesse. Une réponse sérieuse donne des étapes, un contrôle, une garantie écrite et le nom des produits. Demandez aussi le Certibiocide du technicien, il doit pouvoir vous renseigner sans gêne.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_VILLE,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Massy (91300) : votre feuille de route en sept horaires',
      points: [
        '**Au réveil** : regarder le piège et le bord de l’évier.',
        '**Avant de partir** : vider l’eau, rincer la tasse, fermer la poubelle.',
        '**Pause de midi** : envoyer la photo, demander un devis gratuit.',
        '**Fin de journée** : recevoir le technicien, soir et week-end au même prix.',
        '**Budget** : dès 120 € TTC en T1 ou T2 ([tarifs](/tarifs/cafards)).',
        '**La nuit** : laisser l’appât agir, sans bombe ni lumière allumée.',
        '**Sur un an** : garantie écrite et attestation à conserver.',
      ],
    },
    barometre: 'Nous citons l’Insee pour l’âge des habitants, les logements et les hôtels de Massy, jamais pour compter des cafards. Les heures mentionnées sur cette page sont des repères de lecture, pas des mesures faites dans des logements massicois. Les informations sur les gares, le grand ensemble et la Bièvre sont tirées de Wikipédia. Les durées de développement et l’effet des appâts proviennent des sources universitaires et encyclopédiques citées en fin de page.',
    interventionNote: 'Nos photos ont été prises pendant de vrais passages en Île-de-France, à des heures variées. Vous y verrez des moteurs ouverts, des plinthes et des points d’appât. La page [cafards et blattes](/services/cafards-blattes) présente le protocole complet.',
    methodes: {
      titre: 'Quel traitement des cafards, et à quelle heure ? Le programme de nos techniciens à Massy',
      intro: 'Chaque technique a son moment. La bonne méthode à la mauvaise heure perd une partie de son intérêt.',
      items: [
        { t: 'En fin de journée : le gel appât', x: 'Posé avant la nuit, il se trouve sur le chemin des blattes lorsqu’elles sortent manger. Selon l’université de Californie, l’appât obtient de meilleurs résultats que la pulvérisation. Vous dînez, vous dormez, et la cuisine reste utilisable.' },
        { t: 'En milieu de journée : la vapeur sèche', x: 'Il faut dégager l’accès, protéger les prises et laisser sécher. La lumière du jour aide à voir les dépôts dans les joints. La chaleur agit au contact, sur les adultes comme sur les étuis, mais ne poursuit pas son effet le lendemain.' },
        { t: 'Pendant votre absence : la pulvérisation ciblée', x: 'Si la colonie est importante, un technicien titulaire du Certibiocide traite les fentes avec un insecticide professionnel. Une journée de bureau peut coïncider avec le temps d’évacuation. L’heure de retour et l’aération vous sont données par écrit.' },
        { t: 'Le week-end : le rebouchage', x: 'Vous avez le temps de vider un meuble et d’attendre qu’un joint prenne. Nous indiquons les passages à fermer et le matériau à employer. Une ventilation, en revanche, ne se condamne jamais.' },
        { t: 'Chaque semaine, même heure : le relevé', x: 'Un piège photographié le dimanche soir se compare facilement au précédent et montre si le traitement progresse. La régularité compte plus que la quantité. Trois images bien datées permettent déjà de voir si la courbe descend.' },
      ],
    },
    pourquoi: {
      titre: 'Votre temps compte : six engagements de notre société de désinsectisation à Massy',
      items: [
        { t: 'Répondre avec l’essentiel', x: 'L’espèce, le prix de départ, le premier créneau. Le reste peut attendre que vous soyez descendu du train.' },
        { t: 'Proposer des horaires de salariés', x: 'Le soir et le week-end font partie de nos journées ordinaires, pas d’une option payante.' },
        { t: 'Annoncer la durée de visite', x: 'Avant de venir, nous estimons le temps à bloquer selon la surface et le nombre de pièces d’eau.' },
        { t: 'Écrire des consignes courtes', x: 'Une page, des verbes, des horaires : ce qu’il faut faire avant, pendant et après le traitement. Votre conjoint ou votre colocataire peut les suivre sans avoir assisté à la visite.' },
        { t: 'Suivre à distance', x: 'Entre deux passages, une photo de piège évite un déplacement inutile et permet de réagir plus tôt.' },
        { t: 'Dire quand s’arrêter', x: 'Si les relevés sont vides et la situation stable, nous ne programmons pas de traitement supplémentaire.' },
      ],
    },
    attente: {
      titre: 'La soirée qui précède notre venue à Massy : le programme utile, en dix points',
      faire: [
        'Photographier l’**évier et les pièges** avant de dormir.',
        'Dégager le **pied du réfrigérateur** et l’accès au four.',
        'Réunir **badges, codes et clés** du sous-sol.',
        'Noter l’**heure des dernières observations**.',
        'Rassembler les **emballages de livraison** et les sortir.',
      ],
      eviter: [
        'Nettoyer les **traces** que nous devons examiner.',
        'Déclencher un **fumigène** en partant travailler.',
        'Laisser tremper la **vaisselle** toute la nuit.',
        'Installer le **matelas dans la cuisine** pour monter la garde.',
        'Poser votre **valise ouverte** contre la plinthe.',
      ],
      note: 'Vous avez déjà essayé un gel du commerce ? Notez sa marque et la date de pose sur votre téléphone, puis lisez [pourquoi un gel peut échouer](/blog/gel-anti-cafard-ne-marche-pas).',
    },
    tarifsIntro: 'À Massy, l’appartement de trois pièces arrive en tête : **7 881** résidences principales, soit 33,5 % (Insee). Il se chiffre sur devis, comme les surfaces supérieures. Envoyez vos photos pendant la pause déjeuner ; vous pourrez lire notre proposition le soir, ligne par ligne, sans avoir perdu une demi-journée. Elle précise le traitement retenu, les pièces concernées, la visite de contrôle et l’horaire convenu.',
    garantie: {
      titre: 'Douze mois de garantie à Massy : et si un cafard repasse à 23 heures ?',
      paras: [
        'Prenez la photo, même floue, et envoyez-la. Vous n’avez pas à attendre le lendemain ni à rassembler un dossier. Pendant un an, la **garantie** nous engage à examiner tout retour dans les pièces traitées et à reprendre le traitement si la même colonie est en cause.',
        'Nous vous demanderons aussi ce qui a changé : un voyage, une livraison, un nouveau colocataire, un chantier au-dessus. Une arrivée récente se traite d’autant plus facilement qu’elle est signalée tôt. L’attestation garde la date du dernier relevé vide ; elle permet de situer l’événement dans le temps au lieu de tout reprendre depuis le début.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants, bureaux et Ehpad de Massy : un plan contre les cafards qui suit vos plannings',
      intro: 'Un établissement ne s’arrête pas pour un insecte, mais il peut perdre une journée faute d’avoir prévu qui fait quoi. Nous écrivons le plan avec les horaires réels de l’équipe.',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Contrôle tournant des chambres vides, des offices et de la salle de petit-déjeuner. La réception dispose d’une réponse prête pour un client qui signale un insecte à 22 heures.' },
        { t: 'Restaurants et traiteurs', x: 'Un relevé avant l’ouverture, un autre après la plonge. Les obligations du règlement (CE) 852/2004 deviennent des gestes simples, inscrits au registre et présentables lors d’une inspection.' },
        { t: 'Bureaux', x: 'Machine à café, réfrigérateur partagé, réserve de fournitures : nous passons avant l’arrivée des équipes ou après leur départ. Un référent reçoit les photos des pièges.' },
        { t: 'Ehpad et foyers', x: 'Repas, soins et repos dictent le calendrier. La direction valide chaque créneau, les appâts restent hors de portée et la relève de nuit connaît les points de surveillance.' },
      ],
    },
    prevention: {
      titre: 'Moins de dix minutes par jour pour éloigner les cafards d’un logement de Massy',
      items: [
        { t: 'Une minute au petit-déjeuner', x: 'Brossez le grille-pain, rincez, essuyez l’évier. Une cuisine sèche au départ reste peu accueillante jusqu’au soir.' },
        { t: 'Deux minutes au retour des courses', x: 'Rangez les produits, pliez les cartons, sortez-les avec la poubelle suivante. Rien ne dort dans l’entrée.' },
        { t: 'Trois minutes après le dîner', x: 'Plaque, table, sol sous les chaises. Fermez le sac à déchets et rentrez la gamelle du chat pour la nuit.' },
        { t: 'Une minute devant le piège', x: 'Dimanche soir, même endroit, même angle. Vide ? Tant mieux. Occupé ? Vous demandez un avis avant que la colonie ne s’étende, et le traitement reste limité.' },
        { t: 'Un regard au retour de vacances', x: 'Avant de défaire les valises, éclairez l’évier et le compteur. Après une longue absence, faites couler l’eau dans chaque siphon.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Massy (91300) : l’insecte est là, le prochain train aussi',
      paras: [
        'Une **urgence** tombe rarement au bon moment. Si vous devez partir, enfermez les aliments, isolez l’appareil suspect dans un sac et laissez un piège. Composez le **07 68 07 72 19** depuis le quai : nous fixerons le passage pour votre retour, ou avec une personne présente chez vous.',
        'S’il y a des insectes en nombre, un nourrisson, un client attendu, dites-le dans la première phrase. L’**exterminateur** privilégie alors les pièces occupées et la zone des repas. Le premier traitement réduit la pression ; les relevés des semaines suivantes confirment la fin. Nous joignons les deux dans le même calendrier.',
      ],
    },
    mairieNote: 'L’hôtel de ville de Massy n’assure pas la désinsectisation des appartements ni des maisons privées. Pour une location, écrivez au **propriétaire** ; pour une cave ou une gaine collective, au **syndic**. Si l’état du logement devient préoccupant et que vos relances datées ne produisent rien, le service municipal chargé de l’hygiène ou du logement peut vous orienter.',
  },
}

export default fiche
