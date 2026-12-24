// Puces à Saint-Germain-en-Laye : refonte des pages puces par ville (24/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-germain-en-laye.txt, infos.py et Insee RP 2023 ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('78551', 'Saint-Germain-en-Laye')
const WIKI_SG = wiki('Saint-Germain-en-Laye', 'forêt domaniale, occupation du territoire, vallée du ru de Buzot, Fourqueux, cités isolées')
const INSEE = { label: 'Insee, dossier complet, Saint-Germain-en-Laye (78551) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78551' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'La clé tourne, les volets s’ouvrent, et les chevilles piquent avant que les valises soient défaites. À Saint-Germain-en-Laye, une maison restée close ou un chien qui revient de forêt racontent deux débuts différents pour une même invasion de puces. Nous remontons au bon, puis nous traitons le logement de fond en comble.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Germain-en-Laye (78100) : réveiller les puces pour mieux les éliminer',
    paras: [
      'Une puce sait attendre. Enfermée dans son cocon, au frais, elle peut tenir **jusqu’à un an** sans repas (université de Californie). Or la commune compte, selon l’Insee, **936** résidences secondaires et logements occasionnels, et **968** logements vacants. Rien ne dit que des puces s’y trouvent ; mais si un chat ou un chien y a vécu avant la fermeture, le premier pas d’un habitant peut servir de signal.',
      'L’autre particularité est verte. Avec sa forêt domaniale, Saint-Germain-en-Laye est la commune la plus étendue des Yvelines, et **73 %** de son territoire est rural (Wikipédia). Des animaux sortent, reniflent, se couchent sous les arbres, puis rentrent dormir sur un canapé. Entre la maison qui se tait et la forêt qui bouge, notre travail commence par une chronologie : quand l’animal est-il sorti, quand le logement a-t-il fermé, quand la première piqûre est-elle apparue ?',
      'Notre **société de désinsectisation** intervient ensuite sur le sol, les plinthes et les tissus, avec des techniciens **Certibiocide**, tous les jours de la semaine, soir et week-end inclus. Le traitement du chien ou du chat appartient au vétérinaire. Si les indices mènent à un rongeur du garage ou du grenier, nous relions le dossier à la page [dératisation à Saint-Germain-en-Laye](/deratisation/saint-germain-en-laye).',
    ],
  },
  chiffres: [
    { valeur: '936', texte: 'résidences secondaires et logements occasionnels à Saint-Germain-en-Laye en 2023. Des adresses où l’on arrive par intermittence, sans que cela dise quoi que ce soit de la présence de puces.', source: INSEE },
    { valeur: '968', texte: 'logements vacants la même année, contre 1 881 en 1999. Avant de rouvrir l’un d’eux, demander si un animal y a vécu coûte une minute.', source: INSEE },
    { valeur: '50 %', texte: 'd’une population de puces se trouve au stade de l’œuf, 35 % au stade de la larve, 10 % en cocon. Les adultes, seuls à piquer, ne pèsent que 5 %.', source: WIKI_FLEA },
    { valeur: '174 jours', texte: 'c’est la durée la plus longue du cycle de la puce du chat, selon la température et l’humidité ; la plus courte est de 12 jours. La même maison peut donc vite s’emballer ou longtemps se taire.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Saint-Germain-en-Laye : du plateau du château aux lisières, cinq façons de rouvrir une porte',
    intro: 'L’habitat occupe presque tout l’espace compris entre la forêt et la limite sud de la commune. Un noyau historique dense, des immeubles puis des lotissements dans la vallée du Buzot, l’ancien village de Fourqueux et quelques cités isolées au nord : la question des puces ne s’y présente pas de la même manière.',
    zones: [
      {
        nom: 'Le noyau ancien et la place du Marché-Neuf',
        texte: 'Rues étroites au tracé très ancien, façades serrées, logements au-dessus des commerces : le centre s’est formé à partir du château. Un appartement y passe d’un locataire à un autre, d’un héritier à un acquéreur, parfois avec plusieurs mois de silence entre les deux. À la réouverture, nous examinons d’abord les pièces où il y a de la moquette, un tapis ou un sommier resté sur place. Si l’immeuble abrite une réserve en bas, une recherche de rongeurs complète la visite.',
        photo: photoVille('saint-germain-en-laye', 'marche-neuf.jpg', 'Les immeubles à volets bleus et lucarnes de la place du Marché-Neuf à Saint-Germain-en-Laye', 'La **place du Marché-Neuf** : derrière des volets fermés longtemps, le sol mérite un regard avant l’arrivée des meubles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_March%C3%A9_Neuf_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_1.jpg'),
      },
      {
        nom: 'Les maisons de ville à toit mansardé',
        texte: 'Plusieurs niveaux, un escalier, parfois une chambre sous les toits qui ne sert qu’aux invités : ces maisons mitoyennes se ferment étage par étage autant que d’un seul coup. Une chambre d’amis où le chat a dormi tout l’hiver, puis dont on a tiré la porte, reproduit en petit le scénario du logement vide. Nous demandons donc le plan des habitudes : où l’animal va, où il n’a plus le droit d’aller, et depuis quand. Le traitement anti-puces suit cette carte-là, marches comprises.',
        photo: photoVille('saint-germain-en-laye', 'maisons-bourgeoises.jpg', 'Façades mitoyennes à toits mansardés, persiennes blanches et portes cintrées, à Saint-Germain-en-Laye', '**Maisons mitoyennes à persiennes** : une chambre d’amis fermée tout l’hiver peut se comporter comme un logement vide.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Saint-Germain-en-Laye_(78)_Cit%C3%A9_M%C3%A9dicis_763.jpg'),
      },
      {
        nom: 'La vallée du Buzot, ses immeubles et ses lotissements',
        texte: 'Le vallon du **ru de Buzot**, ruisseau en grande partie enterré, s’est bâti surtout depuis la Seconde Guerre mondiale : de grands immeubles collectifs, puis des lotissements. En étage, l’origine se cherche dans l’appartement et son passé récent. Au rez-de-jardin, on ajoute l’animal qui sort, la terrasse, le local à vélos. Les sols y sont plus récents qu’au centre, mais une moquette épaisse ou un tapis de couloir cache très bien des larves, et les conduits d’une cave peuvent servir à un rongeur.',
        photo: photoVille('saint-germain-en-laye', 'immeubles-avenue.jpg', 'Long immeuble à balcons face à une maison ancienne et à un mur, le long d’une avenue, à Saint-Germain-en-Laye', '**Immeuble d’un côté, maison derrière son mur de l’autre** : deux enquêtes différentes, une même règle, traiter sol et tissus.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Albert_Priolet_-_Saint-Germain-en-Laye_(FR78)_-_2024-06-08_-_1.jpg'),
      },
      {
        nom: 'La forêt, l’étang du Corra et les cités isolées du nord',
        texte: 'La forêt couvre l’essentiel de la boucle de la Seine. Au nord se trouvent des étangs nés d’anciennes sablières, dont celui du **Corra**, et quelques lieux habités à l’écart : le Grand-Cormier, la Garenne, Fromainville. Pour un chien, une allée sèche et lumineuse et un sous-bois humide n’ont pas le même intérêt, et pour une puce non plus : le soleil dessèche ses jeunes stades. Nous ne traitons pas la forêt. Nous traitons ce qui en revient : le tapis de l’entrée, la couverture, l’angle du salon.',
        photo: photoVille('saint-germain-en-laye', 'etang-du-corra.jpg', 'L’étang du Corra, ses rives sableuses et la lisière boisée, à Saint-Germain-en-Laye', 'L’**étang du Corra** : une rive au soleil convient mal aux jeunes puces, l’ombre d’un fourré leur est plus favorable.', 'Stefi123', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1030704_Etang_du_Corra.JPG'),
      },
      {
        nom: 'Fourqueux et la colline d’Hennemont',
        texte: 'Réuni à Saint-Germain-en-Laye en 2019, **Fourqueux** garde des maisons anciennes, des jardins et des murs de pierre. On y trouve ce que les appartements n’ont pas : un appentis, une cave de plain-pied, un abri où une chatte peut mettre bas sans prévenir. Un tel couchage, une fois l’animal parti, reste un réservoir. Quand des piqûres arrivent près de la porte du jardin ou de la buanderie, nous suivons ce fil, dehors puis dedans.',
        photo: photoVille('saint-germain-en-laye', 'fourqueux.jpg', 'L’église de Fourqueux, ses murs de pierre et son clocher de brique, à Saint-Germain-en-Laye', 'L’**église de Fourqueux** et ses vieux murs : dans les maisons alentour, pensez à l’appentis et à la cave autant qu’au salon.', 'Henrysalome', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fourqueux_%C3%89glise1.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les puces dans une maison saint-germanoise : le dormeur, le mangeur, le sauteur et sa trace',
    intro: 'Dans une pièce rouverte, tout peut paraître propre. Prenez une lampe, abaissez-la au niveau du sol et cherchez les formes ci-dessous. Une photo nette, ou un insecte pris sous un ruban adhésif, nous permet de vous répondre sur WhatsApp sans vous facturer l’avis.',
    items: [
      {
        nom: 'L’adulte : la partie visible, et la plus petite',
        texte: 'Corps brun, de 1 à 3 mm, plat comme s’il avait été serré entre deux doigts, pattes arrière puissantes : l’adulte bondit à 18 cm de hauteur et à 33 cm de distance. S’il saute quand vous approchez l’ongle, le doute s’envole. Il s’agit d’ordinaire de la puce du chat, très largement en tête chez les chats comme chez les chiens. En voir trois sur un tapis clair signifie que le reste de la famille est sous vos pieds.',
        photo: { ...PH_PUCE, legende: 'L’**adulte de la puce du chat** : après une absence, c’est lui qui accueille les habitants d’une maison de Saint-Germain-en-Laye.' },
      },
      {
        nom: 'La larve : celle qui mange dans l’ombre',
        texte: 'Elle ne pique personne. Pâle, mince, sans pattes, elle se nourrit de débris au fond d’une moquette ou contre un mur. Dans une maison tout juste rouverte, on peut ne plus en trouver aucune, parce qu’elles ont eu le temps de se changer en cocons. Dans un logement habité, avec un animal, elles sont au contraire en plein travail. Leur présence ou leur absence nous aide à dater le début de l’affaire.',
        photo: { ...PH_LARVE, legende: 'La **larve** : la trouver près du panier, dans un logement saint-germanois, signe une infestation active.' },
      },
      {
        nom: 'Le cocon : le dormeur des maisons closes',
        texte: 'Gris de poussière, gros comme un grain, il se confond avec un mouton oublié sous un radiateur. La puce qu’il renferme est déjà prête. Selon l’université du Kentucky, dans un logement inoccupé, la sortie des adultes peut être retenue jusqu’au retour d’occupants. D’où cette impression d’attaque soudaine, le premier soir, alors que l’histoire a commencé des mois plus tôt.',
        photo: { ...PH_COCONS, legende: 'Des **cocons alignés contre un mur** : l’endroit à éclairer avant de réinstaller lit et tapis dans une maison fermée.' },
      },
      {
        nom: 'La piqûre : la trace qui donne l’heure',
        texte: 'Notez le moment. Des boutons au bas des jambes, une heure après avoir ouvert la maison, orientent vers des cocons qui viennent d’éclore. Des boutons qui se multiplient de semaine en semaine, avec un chien qui se mordille, orientent vers l’animal. La peau ne suffit pas à conclure et certaines personnes ne réagissent pas du tout. Démangeaisons fortes, gonflement ou fièvre : prenez l’avis d’un médecin ou d’un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **boutons rapprochés** : dans quelle pièce, et combien de temps après votre arrivée ? Ces deux réponses nous aident.' },
      },
    ],
  },
  local: {
    titre: 'Maison fermée, forêt ouverte : les deux horloges de la puce à Saint-Germain-en-Laye',
    paras: [
      '**Première horloge, celle de la porte close.** Prenons un exemple type. La famille part début juillet avec le chat, qui avait quelques puces sans que personne s’en aperçoive. Les œufs tombés du pelage éclosent, les larves mangent, puis s’enferment. Fin août, le parquet cache des cocons mûrs et la maison n’a pas un bruit. Le vacarme des valises suffit. Ce que l’on prend pour une arrivée massive est une sortie groupée.',
      'Cette mécanique vaut pour un pied-à-terre, une succession, une maison mise en vente, un appartement entre deux baux. Avant de rouvrir, une visite d’un quart d’heure, en chaussettes claires montantes, donne une indication. Elle ne remplace pas un diagnostic, mais elle évite de faire entrer d’un coup les enfants, le chien et le camion de déménagement. Notre article sur [les puces dans un logement resté vide](/blog/puces-retour-de-vacances-logement-vide) décrit cette étape.',
      '**Seconde horloge, celle des promenades.** Elle tourne sans s’arrêter. Le chien sort chaque jour, croise d’autres chiens, traverse des endroits où passent des animaux sauvages, qui peuvent eux aussi porter des puces (NPIC). Une seule femelle ramenée au salon pond autour de **25 œufs par jour**. Le poil les retient mal : ils roulent sur le canapé, le tapis, la banquette de l’entrée. Quelques semaines d’oubli, et l’animal soigné se réinfeste sur son propre coussin.',
      'Les deux horloges peuvent se superposer : chien de forêt, maison de week-end, retour un vendredi sur deux. Le remède, lui, reste unique : protéger l’animal toute l’année avec le vétérinaire, traiter les surfaces où il se couche, et ne pas refermer la maison sans un passage d’aspirateur et un linge propre. Une maison aspirée avant l’absence offre bien moins à manger aux larves que la même laissée en l’état.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Saint-Germain-en-Laye (78100) : dater, inspecter, traiter, surveiller',
    etapes: [
      { t: 'Reconstituer le calendrier', x: 'Au téléphone, nous vous demandons des dates plus que des adjectifs : dernière occupation, départ de l’animal, travaux, première piqûre. Avec le type de logement et quelques photos, le devis s’établit gratuitement. Il démarre à **120 € TTC** pour un appartement ; maison, hôtel ou parties communes font l’objet d’un chiffrage à part ([voir nos tarifs](/tarifs/puces)).' },
      { t: 'Faire parler le logement', x: 'Marcher, éclairer, soulever : dans une maison close, nos pas suffisent parfois à faire sortir les premiers adultes. Le technicien relève les pièces actives, la qualité des sols, les couchages. Il ouvre aussi l’appentis, le garage, la trappe des combles, là où un chat errant, une fouine ou un rongeur a pu loger.' },
      { t: 'Traiter tout ce qui touche le sol', x: 'Le produit professionnel est réparti sur les sols, les bas de murs et l’envers des tapis : il combine un effet sur les puces sorties et un **régulateur de croissance** qui empêche la relève. La vapeur sèche vise fauteuils, matelas d’appoint et coussins. Tout est traité le même jour, étage inutilisé compris.' },
      { t: 'Habiter, aspirer, compter', x: 'Laisser la maison vide après le traitement serait contre-productif : les cocons attendraient encore. Si vous le pouvez, occupez-la, marchez, aspirez chaque jour ou tous les deux jours pendant deux semaines. Les adultes qui se réveillent rencontrent alors le produit. Une attestation d’intervention vous est remise pour le propriétaire, l’agence ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Saint-Germain-en-Laye (78100) : cas types d’une porte qui s’ouvre',
    cas: [
      { t: 'La maison de famille rouverte à Pâques', x: 'Personne depuis la Toussaint, un vieux tapis roulé, le panier du labrador resté dans l’office. Les cousins arrivent, les mollets démangent avant le dîner. Dans ce cas type, nous conseillons de regrouper tout le monde à l’étage non touché, sans y porter de plaid suspect, puis nous traitons la maison entière, tapis déroulé.' },
      { t: 'Le chien qui adore les fourrés', x: 'Il rentre trempé, se secoue dans le couloir et dort au pied du lit. Trois semaines plus tard, il se gratte la base de la queue. Le vétérinaire choisit la protection. Nous intervenons sur le couloir, la chambre, le salon et l’escalier, parce que ces œufs-là sont déjà tombés, quelle que soit l’efficacité du soin.' },
      { t: 'L’appartement acheté après une succession', x: 'Vide depuis des mois, moquette d’origine, une litière oubliée sur le balcon : l’acquéreur se fait piquer en mesurant la cuisine. Il traite avant d’arracher la moquette, sinon chaque rouleau descendu répand des œufs dans l’escalier. La dépose vient ensuite, dans des sacs fermés.' },
      { t: 'La portée née sous l’appentis à Fourqueux', x: 'Une chatte du voisinage a élevé ses petits entre deux planches, puis la famille a déménagé. Restent un vieux chiffon et des œufs tombés tout autour. Le nid se retire avec des gants, le recoin est traité, et la buanderie voisine vérifiée. Pour les chats eux-mêmes, un vétérinaire ou une association est le bon interlocuteur.' },
      { t: 'La location de courte durée entre deux séjours', x: 'Un voyageur signale des piqûres, le suivant arrive samedi. Mieux vaut décaler l’arrivée que parier sur un ménage : inspection, traitement, linge à 60 °C, délai de retour respecté. Le propriétaire garde l’attestation et ajoute à son annonce une question simple sur la venue d’animaux.' },
    ],
  },
  quiPaie: {
    titre: 'Vente, location, copropriété à Saint-Germain-en-Laye : à qui revient le traitement des puces ?',
    paras: [
      '**Vous louez.** Le logement doit vous être remis exempt d’infestation de nuisibles et de parasites : c’est l’article 6 de la loi du 6 juillet 1989, et la fiche officielle sur le logement décent va dans le même sens. Un appartement resté inoccupé qui pique dès la remise des clés doit donc être signalé tout de suite au bailleur, par lettre ou message conservé, avec la date d’entrée. Si les puces surviennent longtemps après avec votre propre animal, les frais vous reviennent en principe.',
      '**Vous achetez.** La discussion est différente, car elle dépend de l’acte et de ce que savait le vendeur. Le plus simple reste d’agir avant : visiter pièces et dépendances, demander si un animal vivait là, faire vérifier un sol douteux. Après la signature, le notaire est la première personne à consulter.',
      '**Vous êtes en copropriété.** Un sous-sol, un local à poussettes ou une cour ne se traitent pas à l’initiative d’un seul résident. Écrivez au syndic en décrivant le lieu et la date. La désinsectisation des parties communes entre dans la liste des charges qui peuvent être récupérées auprès des locataires. En cas de désaccord persistant, l’ADIL des Yvelines ou un conciliateur de justice peuvent vous orienter.',
    ],
  },
  faq: [
    { q: 'Pourquoi des puces dans une maison fermée depuis trois mois à Saint-Germain-en-Laye ?', a: 'Parce que les adultes ne sont pas arrivés pendant votre absence : ils se sont formés sur place et sont restés dans leur cocon. Votre retour leur annonce un repas. Il suffisait que quelques œufs soient tombés avant le départ, sur un tapis ou au pied d’un lit.' },
    { q: 'Combien de temps une puce peut-elle attendre dans un logement vide ?', a: 'Jusqu’à douze mois pour une puce formée, dans son cocon et au frais, d’après l’université de Californie. Une puce sortie du cocon n’a pas cette endurance. Une maison close un hiver entier peut donc encore piquer au printemps, sans pour autant que ce soit la règle.' },
    { q: 'Je rouvre une résidence secondaire : comment tester la présence de puces ?', a: 'Entrez à deux adultes, pantalon rentré dans des chaussettes blanches. Traversez chaque pièce, restez un moment près des tapis et des lits, puis regardez vos jambes. Rien ne saute ? Aspirez quand même avant d’installer les enfants. Quelque chose saute ? Refermez, photographiez et contactez-nous.' },
    { q: 'Faut-il chauffer ou aérer la maison pour faire partir les puces ?', a: 'Ni l’un ni l’autre ne les fait partir. La chaleur accélère leur développement, un courant d’air frais les laisse en attente dans leur cocon. Aérez pour votre confort, chauffez si vous habitez là, mais comptez sur l’aspirateur, le lavage et un traitement professionnel pour l’élimination.' },
    { q: 'Mon chien court chaque matin en forêt de Saint-Germain : doit-il être protégé toute l’année ?', a: 'C’est au vétérinaire d’en décider, selon son âge, son poids et sa santé. Posez-lui la question même en hiver : dans une maison chauffée, le cycle des puces continue. Entre deux visites, un peigne fin passé au-dessus d’une serviette blanche aide à repérer un début d’infestation.' },
    { q: 'Les animaux sauvages de la forêt peuvent-ils apporter des puces au jardin ?', a: 'Oui, c’est possible : rongeurs et faune sauvage peuvent en porter, selon le NPIC. Le risque concerne surtout un abri, un tas de bois ou le dessous d’une terrasse où ils s’installent. Une bête qui traverse une pelouse en plein soleil laisse peu de chances aux jeunes puces.' },
    { q: 'J’ai trouvé un hérisson sous ma terrasse à Fourqueux : dois-je m’inquiéter ?', a: 'Non, et il ne faut pas le déranger. Gardez votre chat ou votre chien à distance de son abri et surveillez l’animal domestique. Si des piqûres commencent dans la maison, dites-nous où se trouve ce refuge ; nous adapterons l’inspection sans toucher au hérisson.' },
    { q: 'Des travaux dans la rue peuvent-ils réveiller des puces dans mon immeuble ?', a: 'Des vibrations peuvent pousser des puces déjà en cocon à sortir, mais un chantier n’en crée pas. S’il y a eu un animal dans le logement, la coïncidence est plausible. Des travaux déplacent aussi parfois des rongeurs : si vous entendez gratter, parlez-en au syndic.' },
    { q: 'Quel est le prix d’un traitement des puces à Saint-Germain-en-Laye ?', a: 'À partir de **120 € TTC** en appartement. Une maison à étages, une dépendance ou un immeuble demandent un devis, gratuit, établi d’après vos photos et la surface. Vous savez ce qui sera traité, et à quel prix, avant de donner votre accord.' },
    { q: 'Pouvez-vous traiter une maison pendant que je suis encore en voyage ?', a: 'C’est envisageable si une personne de confiance ouvre, prépare et reste joignable. Le mieux est cependant de caler le passage peu avant votre retour : la présence d’habitants, ensuite, fait éclore les derniers cocons sur un sol traité. Vide trop longtemps, la maison garderait ses dormeurs.' },
    { q: 'La maison est en vente : traiter avant ou après les visites ?', a: 'Avant, dès que le doute existe. Des visiteurs piqués se rappellent mal des volumes. Une fois le sol traité, continuez à passer l’aspirateur deux fois par semaine, même si personne n’habite là, et gardez l’attestation avec les autres documents de la vente.' },
    { q: 'Intervenez-vous un dimanche, au retour de week-end ?', a: 'Oui, nous sommes joignables et mobiles sept jours sur sept, soirs compris. Une **urgence** se signale par une phrase : maison envahie, enfant en bas âge, départ prévu. Le créneau dépend de la tournée du jour ; nous vous le confirmons avant que vous n’organisiez la garde de l’animal.' },
    { q: 'Où mettre le chat pendant le traitement ?', a: 'Hors du logement, dans une caisse garnie d’un linge propre, et si possible juste après sa visite chez le vétérinaire. Évitez de le confier à un ami avant qu’il ait été soigné : vous lui prêteriez vos puces. Le technicien vous dira à partir de quand il peut rentrer.' },
    { q: 'Peut-on dormir dans une maison infestée en attendant ?', a: 'Oui, si vous n’avez pas d’autre choix. Choisissez une chambre sans moquette où l’animal n’entre pas, lit écarté du mur, draps propres et couverture qui ne touche pas le sol. Laissez les valises fermées, sur une table ou dans la baignoire, pour ne pas ramener de passagers.' },
    { q: 'Une bombe achetée en jardinerie avant notre arrivée peut-elle suffire ?', a: 'Non. Ce type de fumigène n’est pas recommandé contre les puces par l’université du Kentucky. Et utilisé dans une maison inhabitée, il vous donnerait une fausse assurance : les cocons, au bord des murs et sous les meubles, pourraient vous attendre encore au retour.' },
    { q: 'Comment distinguer des piqûres de puces et des aoûtats après une balade ?', a: 'Difficile à l’œil. Demandez-vous qui est touché et où : si une personne restée à la maison est piquée elle aussi, le logement est en cause. Si seuls les promeneurs le sont, une seule fois, la sortie est plus probable. Pour un avis sur la peau, voyez un pharmacien.' },
    { q: 'Mon chat de Saint-Germain ne sort pas : peut-il attraper des puces ?', a: 'Oui. Elles arrivent avec un chien de passage, un tapis d’occasion, un rongeur ou des occupants précédents. L’animal d’intérieur sert alors de révélateur : il se gratte avant que vous ne soyez piqué. Le logement et le chat se soignent dans la même période, d’autant qu’une puce avalée peut lui transmettre un ténia, Dipylidium caninum.' },
    { q: 'Des souris au grenier peuvent-elles expliquer des puces dans la chambre ?', a: 'C’est une piste, surtout en lisière et sans animal domestique. Un nid abandonné laisse ses parasites sans hôte. Nous cherchons crottes, isolant tassé et passages avant de conclure, puis nous coordonnons les deux interventions. Voir aussi [souris à Saint-Germain-en-Laye](/souris/saint-germain-en-laye).' },
    { q: 'Votre passage peut-il rester discret dans une petite copropriété ?', a: 'Oui. Précisez-le lors de la réservation : notre **exterminateur** viendra dans un véhicule sans marquage. Il ne sonne pas chez les voisins et ne laisse aucun mot dans le hall. L’attestation vous est donnée en main propre ou envoyée, comme vous le préférez.' },
    { q: 'Quelles communes proches de Saint-Germain-en-Laye couvrez-vous contre les puces ?', a: '[Poissy](/puces/poissy), limitrophe à l’ouest, et [Conflans-Sainte-Honorine](/puces/conflans-sainte-honorine), de l’autre côté de la Seine au nord. Nous allons aussi à [Sartrouville](/puces/sartrouville), un peu plus à l’est, et dans l’ensemble des [Yvelines](/puces/yvelines).' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_SG, INSEE, UC_IPM_PUCES, KENTUCKY_602, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Saint-Germain-en-Laye : sept réponses courtes pour s’en débarrasser',
      points: [
        '**Le piège** : une maison vide n’affame pas les puces en cocon, elle les met en pause.',
        '**Le premier geste** : visiter en chaussettes blanches avant d’installer enfants, animaux et bagages.',
        '**Le chien de forêt** : une protection et un rythme choisis avec le vétérinaire, hiver compris.',
        '**Notre part** : sols, plinthes, tapis, canapés et dépendances où un animal a logé.',
        '**Le prix** : dès 120 € TTC en appartement, devis gratuit pour une maison ou un immeuble.',
        '**La suite** : vivre dans les lieux et aspirer pendant deux semaines, pour vider les derniers cocons.',
        '**La couverture** : garantie d’un an, avec retour du technicien si besoin.',
      ],
    },
    barometre: 'Les nombres de logements proviennent du recensement ; ceux qui décrivent l’insecte, de sources universitaires et encyclopédiques listées en fin de page. Pour relier ces durées entre elles, consultez [les étapes du cycle de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Pour les démarches, les produits et la garantie en général, la page [désinsectisation des puces](/services/puces) complète celle-ci. Si l’insecte vous échappe, passez par l’[aide à l’identification](/identifier-nuisible) avant de laver quoi que ce soit : une trace vaut mieux qu’un souvenir.',
    methodes: {
      titre: 'Élimination des puces à Saint-Germain-en-Laye : faire sortir, atteindre, empêcher',
      intro: 'Une maison longtemps fermée et une maison où le chien rentre chaque jour ne demandent pas le même dosage d’efforts. Nous utilisons les mêmes outils, mais pas dans les mêmes proportions.',
      items: [
        { t: 'Réveiller les cocons', x: 'Pas, vibrations de l’aspirateur, chauffage remis en route : dans un logement inoccupé, cette étape précède le traitement et recommence après. Une puce éveillée est une puce que l’on peut atteindre.' },
        { t: 'Couvrir les sols', x: 'Le traitement professionnel associe un insecticide et un régulateur de croissance. Il est appliqué par un technicien certifié, à la dose prévue, sur les surfaces utiles et non dans l’air de la pièce.' },
        { t: 'Passer les assises à la vapeur sèche', x: 'Matelas d’appoint, banquette, fauteuil où le chien s’installe en rentrant : la chaleur traverse la trame et laisse le tissu presque sec. Elle ne protège pas pour la suite, d’où l’intérêt de la combiner.' },
        { t: 'Laver ce qui dort', x: 'Plaids, housses et couvertures rangés dans une maison fermée passent à **60 °C** avant de retrouver un lit. Ce qui craint l’eau chaude nous est montré, nous vous disons s’il se traite autrement.' },
        { t: 'Fermer les refuges', x: 'Retirer un vieux nid, condamner l’accès à un appentis, ranger le bois loin de la porte : ces gestes, faits après le traitement, évitent qu’un animal de passage ne recommence l’histoire.' },
      ],
    },
    pourquoi: {
      titre: 'Confier ses puces à notre société de désinsectisation à Saint-Germain-en-Laye : six raisons concrètes',
      items: [
        { t: 'Nous raisonnons en dates', x: 'Fermeture, retour, sorties : la chronologie explique l’infestation et décide des pièces à traiter.' },
        { t: 'Nous savons préparer une réouverture', x: 'Propriétaire absent, clés chez un proche, agence : l’accès s’organise à l’avance, avec une liste de préparation claire.' },
        { t: 'Nous regardons les dépendances', x: 'Garage, appentis, combles et cave entrent dans l’inspection dès qu’un animal a pu s’y installer.' },
        { t: 'Nous ne jouons pas au vétérinaire', x: 'Aucun conseil de produit pour l’animal : votre praticien choisit le soin, et nous calons notre date sur la sienne.' },
        { t: 'Nous écrivons ce qui a été fait', x: 'L’attestation nomme les lieux traités. Elle est utile à une agence, à un bailleur ou à un syndic.' },
        { t: 'Nous restons joignables', x: 'Un an de garantie, un numéro direct, et des techniciens **Certibiocide** qui savent ce qui a été traité chez vous.' },
      ],
    },
    attente: {
      titre: 'Avant le traitement à Saint-Germain-en-Laye : préparer une maison habitée ou tout juste rouverte',
      faire: [
        'Rétablir **électricité et chauffage** dans une maison close, pour travailler et aspirer correctement.',
        'Dérouler les **tapis** rangés et ouvrir les pièces condamnées, afin que rien n’échappe à l’inspection.',
        'Nettoyer la **banquette de l’entrée** et le coin où le chien se sèche au retour de promenade.',
        'Mettre en **sac fermé** le linge à laver, puis le porter directement à la machine.',
        'Noter sur une feuille les **pièces où l’on a été piqué**, avec le jour et l’heure approximative.',
      ],
      eviter: [
        'Repartir en **refermant la porte** : l’attente ne règle rien, elle prolonge le sommeil des cocons.',
        'Secouer couvertures et coussins **par la fenêtre** au-dessus d’une terrasse ou d’un balcon voisin.',
        'Faire garder un **animal non soigné** chez des amis.',
        'Laver les sols à grande eau **après** notre venue, tant que l’aspiration quotidienne n’est pas terminée.',
        'Arracher une **moquette infestée** avant le traitement, au risque de semer des œufs dans tout l’escalier.',
      ],
      note: 'Pas d’animal, pas de séjour récent, et malgré tout des piqûres ? Parcourez [les autres origines possibles des puces à la maison](/blog/puces-maison-sans-animal), puis parlez-nous des pièces concernées.',
    },
    tarifsIntro: 'Le devis dépend de ce qu’il faut réellement ouvrir et traiter : un appartement au centre, trois niveaux avec chambres d’amis, ou une maison et ses dépendances. Décrivez aussi les périodes d’inoccupation, elles changent la préparation. Le chiffrage est gratuit.',
    garantie: {
      titre: 'Puces revues après traitement à Saint-Germain-en-Laye : patience, puis garantie',
      paras: [
        'Dans une maison qui est restée longtemps close, le stock de cocons peut être important au moment du passage. Des adultes en sortiront encore durant une quinzaine de jours, et quelques retardataires sur les semaines suivantes. Ce qui compte est la tendance : de moins en moins de sauts, de moins en moins de boutons.',
        'Passé **un mois**, un nouveau traitement peut devenir nécessaire. Appelez-nous : la garantie d’un an prévoit notre retour si besoin. Nous reprendrons la chronologie, en cherchant la pièce qui n’a pas servi, le chien soigné en retard ou l’animal revenu sous l’appentis.',
      ],
    },
    pros: {
      titre: 'Agences, hôtels, syndics de Saint-Germain-en-Laye : des lieux qui s’ouvrent et se ferment',
      intro: 'Six hôtels et **300 chambres** sont recensés dans la commune (Insee). Chambres hors saison, biens en attente d’acquéreur, bureaux vidés l’été : une activité professionnelle peut elle aussi connaître des temps morts dont les cocons profitent.',
      items: [
        { t: 'Agences et gestionnaires de biens', x: 'Un logement qui se libère après la présence d’un animal gagne à être contrôlé avant la première visite. Nous convenons d’un accès aux clés et d’un interlocuteur unique.' },
        { t: 'Hôtels et locations meublées', x: 'Chambre bloquée, literie et moquette inspectées, traitement puis remise en service au moment indiqué par le technicien. L’échange avec l’équipe reste discret.' },
        { t: 'Syndics', x: 'Local à poussettes, sous-sol ou cour : nous localisons la source, traitons la partie commune et signalons les logements à vérifier, sans désigner de coupable.' },
        { t: 'Foyers et Ehpad', x: 'Un animal de compagnie, une visite, un fauteuil donné : l’enquête se fait avec l’encadrement, et l’organisation tient compte des résidents qui ne peuvent pas quitter leur chambre longtemps.' },
      ],
    },
    prevention: {
      titre: 'Partir, revenir, se promener : éviter les puces à Saint-Germain-en-Laye',
      items: [
        { t: 'La veille du départ', x: 'Aspirez sols et canapé, videz l’appareil dehors, lavez les couvertures de l’animal. Les larves privées de poussière ont moins de réserves, et les œufs aspirés n’écloront pas chez vous.' },
        { t: 'Pendant l’absence', x: 'Si un voisin passe arroser, demandez-lui de traverser les pièces et de vous dire si quelque chose saute. L’alerte arrive ainsi avant votre retour.' },
        { t: 'Le jour du retour', x: 'Entrez sans l’animal, faites le tour, puis seulement déchargez. Dix minutes de prudence valent mieux qu’un salon entier à reprendre.' },
        { t: 'Au retour de la forêt', x: 'Brossez le chien dehors, essuyez-le sur une serviette qui ira au lavage, et réservez-lui un tapis facile à nettoyer près de la porte.' },
        { t: 'Au jardin', x: 'Éclaircissez les coins toujours à l’ombre, fermez le dessous des abris, ne laissez pas de vieux textiles dehors. Le soleil fait le reste sur l’herbe rase.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Saint-Germain-en-Laye (78100) : la maison pique, vous venez d’arriver',
      paras: [
        'Ressortez, secouez vos vêtements sur le perron et gardez les bagages fermés. Un seul adulte retourne à l’intérieur, bien couvert, avec l’aspirateur : entrée, tour du lit, tapis principal. Cela ne règle pas une **urgence**, mais cela dégage de quoi passer la soirée. Si un enfant réagit fortement aux piqûres, demandez un avis médical.',
        'Puis écrivez-nous sur WhatsApp ou composez le **07 68 07 72 19**, à toute heure raisonnable, week-end compris. Précisez depuis quand la maison était fermée. Notre **exterminateur de puces** vous rejoint avec le matériel de traitement, et vous indique avant de partir comment vivre dans les lieux les quinze jours suivants.',
      ],
    },
    mairieNote: 'La forêt est domaniale : on ne la fait pas traiter contre les puces, on protège l’animal qui s’y promène. Pour un animal errant ou des rongeurs dans une rue de Saint-Germain-en-Laye ou de Fourqueux, adressez-vous à la commune. Pour une cave ou un hall, au syndic.',
  },
}

export default fiche
