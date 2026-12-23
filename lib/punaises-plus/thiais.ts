import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94073',
  signes: {
    titre: 'Repérer des punaises de lit à Thiais : six visuels, six gestes de vérification',
    intro: 'Pas besoin de vider la maison. Prenez une chaise, une lampe frontale et un chiffon blanc, puis consacrez un geste à chaque image. Du plateau à la vallée, la méthode ne change pas.',
    items: [
      'L’adulte ressemble à une lentille écrasée. Geste : passez une vieille carte dans la gorge du sommier, à l’endroit où le tissu rejoint le bois, et regardez ce qui sort.',
      'Claires, petites, elles muent cinq fois avant l’âge adulte. Geste : secouez la housse du lit parapluie ou du matelas d’appoint au-dessus de la baignoire vide.',
      'On dirait des grains de sel longs, serrés les uns contre les autres. Geste : dévissez une latte dans un pavillon du **coteau**, et inspectez les embouts en caoutchouc.',
      'Le chiffon blanc sert ici. Humide, passé sur la plinthe d’un appartement des **Grands Champs**, il se teinte de rouille si les points viennent d’une punaise.',
      'Une ligne de trois boutons n’est pas une signature. Geste : comparez avec les autres dormeurs de la maison, puis consultez si la réaction s’étend ou s’infecte.',
      'Au cœur du foyer, tout se mélange : adultes, larves, œufs, enveloppes. Geste : aucun. On photographie, on repose doucement le matelas, on nous appelle.',
    ],
  },
  chiffres: {
    titre: 'Thiais grandit : dix repères de logement utiles contre les punaises de lit',
    intro: 'La ville a gagné des immeubles, des petits logements et des familles en quelques années. Des arrivées, des meubles neufs, des chambres d’enfants : le recensement montre où porter le regard quand on s’installe.',
    lignes: [
      { i: 'Résidences principales', v: '14 397 en 2023, contre 12 275 en 2017', x: 'Des cages d’escalier entières ont pris vie en six ans, avec des camions garés devant.' },
      { i: 'Logements achevés de 2006 à 2020', v: '2 228, soit 16,1 %', x: 'Le béton neuf n’attire ni ne repousse l’insecte : tout se joue dans ce que l’on y monte.' },
      { i: 'Studios et logements d’une pièce', v: '1 573, soit 10,9 %', x: 'Ils étaient 913 en 2017. La penderie et le lit se touchent, le contrôle réunit les deux.' },
      { i: 'Couples avec enfant(s)', v: '3 885, soit 27,0 % des ménages', x: 'Lits à barreaux, lits cabane, matelas au sol pour une soirée pyjama : comptez tous les couchages.' },
      { i: 'Habitants de moins de 15 ans', v: '6 414, soit 19,5 %', x: 'Presque un Thiaisien sur cinq dort avec une peluche, se rend au centre de loisirs et part en séjour.' },
      { i: 'Familles monoparentales', v: '1 938, soit 13,5 % des ménages', x: 'Elles étaient 1 160 en 2012 : la valise d’un week-end sur deux entre dans la routine.' },
      { i: 'Maisons', v: '3 016, soit 19,8 % des logements', x: 'Garage, buanderie, combles : des lieux utiles pour ranger, trompeurs pour un matelas suspect.' },
      { i: 'Appartements', v: '11 527, soit 75,5 %', x: 'Trois logements sur quatre. Le palier forme la première zone à interroger.' },
      { i: 'Propriétaires', v: '7 127 ménages, soit 49,5 %', x: 'Ils décident et règlent eux-mêmes ; un devis clair remplace le courrier au bailleur.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 58 chambres', x: 'Un quatre étoiles, assez petit pour tenir une fiche par chambre.' },
    ],
    note: 'Les tableaux de l’Insee utilisés ici datent du recensement de 2023, avec des rappels de 2012 et 2017 ; l’hôtellerie est donnée au 1er janvier 2026. Ils décrivent la ville et non ses insectes. Pour les estimations nationales, consultez le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Thiais, du plateau à la vallée : six cas pratiques',
    intro: 'Chaque étage de la ville a son décor, donc ses cachettes. Descendez la liste comme on descend la colline, des tours vers Grignon, et arrêtez-vous au logement qui ressemble au vôtre.',
    lignes: [
      { l: 'Appartement d’une tour des Grands Champs', risque: 'Gaine de cuisine, tête de lit, canapé familial', methode: 'Protocole **mixte** et examen des étages proches', preparer: 'Signaler à la gardienne les logements où l’on se gratte' },
      { l: 'Logement livré récemment, côté métro 14', risque: 'Dressing, lit coffre, meubles venus de l’ancien logement', methode: '**Neige carbonique** sur la literie, vapeur dans les rails', preparer: 'Garder les cartons fermés jusqu’à l’inspection' },
      { l: 'Maison de bourg du vieux village', risque: 'Poutres basses, plancher, alcôve', methode: '**Vapeur sèche** à passage lent, sans tremper le bois', preparer: 'Décrocher les cadres et les rideaux de l’alcôve' },
      { l: 'Pavillon de Green Valley', risque: 'Trois ou quatre chambres, salle de jeux au sous-sol', methode: 'Inspection pièce à pièce, froid sur les lits d’enfants', preparer: 'Rassembler les jeux en tissu dans un seul sac' },
      { l: 'Petite résidence du Pavé de Grignon', risque: 'Balcon encombré, matelas en attente, plinthes', methode: 'Froid et barrière ciblée le long des murs', preparer: 'Ne rien descendre aux ordures avant notre avis' },
      { l: 'Chambre d’un parent hébergé', risque: 'Lit d’appoint devenu permanent, fauteuil', methode: 'Cryogénie, sans produit près de la personne', preparer: 'Libérer un passage large autour du couchage' },
    ],
    fin: 'Une maison partagée entre deux générations, un commerce avec logement au-dessus : ces cas mixtes existent, et un seul rendez-vous suffit pour les examiner. Le prix d’une petite surface et la logique du devis se trouvent sur notre [page tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'S’équiper, s’agrandir, partir en vacances : éviter les punaises de lit à Thiais',
    intro: 'Dans une ville de commerces et de familles, l’insecte prend place parmi les achats, les départs et les bonnes intentions. Voici comment lui refuser l’entrée sans refuser le reste.',
    blocs: [
      {
        t: 'Un matelas neuf, une livraison, une reprise : ce qu’il faut regarder',
        paras: [
          'La literie sortie d’usine sous film ne vous apporte pas de punaise. Le trajet, lui, mérite une question. Certains livreurs reprennent l’ancien matelas du client précédent dans le même véhicule. Demandez que le vôtre arrive dans son emballage d’origine, sans déchirure, et déballez-le vous-même. Un modèle d’exposition ou reconditionné se contrôle comme un objet d’occasion : coutures, étiquettes, fermeture de la housse.',
          'Changer de matelas ne résout pas une infestation. Le sommier, la tête de lit et la plinthe garderont leurs occupantes, qui inspecteront votre achat dès la première nuit. Faites réaliser un traitement des punaises de lit, attendez la fin des deux passages, puis achetez si le confort l’exige vraiment. Une housse intégrale posée le jour de la livraison protégera la dépense.',
          'Et l’ancien ? Emballez-le entièrement avant qu’il franchisse la porte de la chambre, notez dessus la raison du rejet, convenez d’un enlèvement. Un matelas nu qui traverse un hall frotte l’ascenseur, le tapis, le manteau d’une voisine. Avant de vous en séparer, lisez [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas) : la réponse surprend.',
        ],
      },
      {
        t: 'Recevoir les clés d’un appartement neuf : l’insecte n’est pas dans les réserves',
        paras: [
          'Vous cochez une rayure sur un vitrage, une prise mal alignée. Aucun promoteur ne prévoit de case pour les punaises, et c’est logique : elles arrivent après, avec les occupants. Les premières semaines d’un immeuble enchaînent les déménagements dans le même ascenseur. Des sommiers patientent contre les murs, des canapés se frôlent sur le palier.',
          'Réservez votre créneau si la résidence en propose, protégez le matelas avec une vraie housse et ne laissez rien dormir dans le couloir. Montez les lits le premier soir, visez au passage les trous de fixation. Dressez une petite liste : meuble neuf, meuble venu de l’ancien logement, meuble donné. Les deux dernières colonnes sont les seules à surveiller.',
          'Gardez aussi le numéro de la personne qui emménage en face, il sert plus tôt qu’on ne le croit. Un voisin découvre l’insecte dans le mois ? Évitez la réunion improvisée dans le hall. Le conseil syndical ou le gestionnaire peut recenser les logements concernés et contacter une entreprise. Une construction récente facilite la recherche, puisque les plinthes sont droites et les murs sans fissure. Profitez de cet avantage : plus l’alerte part tôt, moins il y a de portes à ouvrir.',
        ],
      },
      {
        t: 'Colonie, camp, soirée pyjama : le trousseau passe par la baignoire',
        paras: [
          'Avec 6 414 enfants de moins de 15 ans, la ville connaît bien les départs en séjour. Au retour, l’enfant raconte, le sac s’ouvre sur le lit, le duvet se déroule. Inversez la scène. Le récit se fait à la cuisine, le sac va dans la baignoire. Retirez les vêtements un par un, secouez-les, jetez-les en machine. Le duvet suit, ou passe au congélateur s’il y tient, à plat dans un sac étanche plutôt que roulé serré.',
          'Une liste écrite dans le couvercle de la valise aide les plus jeunes : garder le pyjama dans une pochette, suspendre la serviette, ne pas ranger ses affaires sous le matelas. Demandez aussi à l’organisateur où dormaient les enfants. Le nom du centre et les dates de séjour suffisent, inutile d’accuser qui que ce soit. Une question posée calmement obtient une réponse ; elle permet de prévenir les autres familles si un problème est confirmé.',
          'Quant à la soirée pyjama, elle ne doit pas disparaître. Préparez un drap clair au sol, un couchage par enfant, et rangez l’ensemble après lavage. Vous avez vous-même un traitement des punaises de lit en cours ? Décalez simplement la fête après le second passage, en disant pourquoi. Les parents apprécient cette franchise bien davantage qu’une excuse de dernière minute.',
        ],
      },
      {
        t: 'Loger un proche quelques mois : faire place sans déplacer le problème',
        paras: [
          'Un frère entre deux appartements, une mère qui ne peut plus vivre seule, une nièce en stage : l’entraide prend ici des formes variées, et l’Insee dénombre par ailleurs 392 ménages logés sans loyer à Thiais. Quand la solidarité s’installe dans le salon, le canapé devient un lit à temps plein. Offrez-lui un vrai statut : un drap clair, un chevet, un endroit pour les sacs, un jour de lessive.',
          'Avant l’arrivée, parlez du logement quitté. S’il y avait des piqûres, tout ne doit pas entrer. Lavez à 60 °C ce qui peut l’être, faites examiner les meubles gardés, laissez les cartons douteux fermés et étiquetés. Vous protégez l’invité autant que votre famille : sans cette étape, il recommence chez vous ce qu’il voulait fuir.',
          'Si l’insecte apparaît malgré tout, la personne hébergée craint d’être mise dehors et peut se taire. Dites-lui d’avance que ce n’est pas une affaire de propreté ni de faute. Prévenez votre bailleur quand vous louez, car il doit savoir qu’un traitement est nécessaire, et regroupez la chambre, le salon et l’entrée dans une même demande. Une personne fragile ou un bébé sous le toit justifie de parler d’urgence, nous chercherons alors le premier créneau possible. L’Anses cite le logement partagé parmi les facteurs de risque.',
        ],
      },
      {
        t: 'La maison du coteau : raisonner par niveau, du sous-sol aux combles',
        paras: [
          'Dans un pavillon de la Vallée verte, on range en hauteur l’été, en bas l’hiver. Matelas de camping, couettes de réserve, lit bébé du cadet : ces textiles circulent sans que personne n’en tienne la carte. Dessinez-la. Un rectangle par étage, une croix par couchage, un point pour chaque rangement de literie. Dix minutes, et l’enquête a son plan.',
          'Le garage attire les mauvaises décisions. On y descend le sommier « pour voir », et l’on ajoute un étage à traiter. Le sous-sol aménagé, avec sa banquette et son tapis de jeux, compte lui comme une vraie pièce. À l’inverse, une remise au fond du jardin, froide et sans dormeur, ne demande qu’un coup d’œil si aucune literie n’y a séjourné.',
          'Le jour de la visite, laissez toutes les portes intérieures ouvertes et les meubles à leur place. Nous partons du lit où les piqûres ont commencé, nous suivons les murs, nous montons, nous descendons. Si une pièce est encombrée au point de cacher le lit, prévenez-nous avant : nous vous dirons quel mètre carré dégager, et lequel laisser tel quel. Le devis d’une maison précise les pièces traitées et celles qui sont seulement contrôlées. Vous savez donc ce que vous payez, et pourquoi la chambre du fond ne figure pas dans la première liste.',
        ],
      },
      {
        t: 'Magasins, retours, vêtements essayés : garder le sens des proportions',
        paras: [
          'Vivre près de grands centres commerciaux expose surtout aux tentations. Rassurez les enfants qui ont entendu une rumeur à l’école : la punaise de lit habite les lieux où l’on dort ; une cabine d’essayage n’offre ni nuit ni repas régulier. Un passage accidentel reste possible, par exemple un article rapporté après usage. Un simple coup d’œil aux coutures d’un manteau et un lavage avant la première mise suffisent.',
          'Soyez plus attentif aux achats entre particuliers. Un lot de vêtements d’enfant, une poussette, un sac de couchage : laissez le sac fermé jusqu’à la machine ou au congélateur. Une poussette se vérifie sous l’assise et dans les plis de la capote. Le prix d’un objet comprend aussi ces cinq minutes, qu’il ait coûté une pièce ou un billet.',
          'Vous tenez un commerce avec cabines, banquettes ou vestiaire du personnel ? Éclairez les assises une fois par semaine et notez ce contrôle. En cas de découverte, isolez le fauteuil, prévenez l’équipe du matin, n’installez pas de fumigène au milieu des rayons, demandez un diagnostic. Les effets de ce type de produit sont expliqués dans [fumigène et punaises de lit](/blog/fumigene-punaises-de-lit).',
        ],
      },
      {
        t: 'Voiture, van, tente : les vacances thiaisiennes ont un coffre',
        paras: [
          'Entre l’A86 et l’ancienne nationale 7, partir en voiture paraît évident. Le coffre avale tout : valises, oreillers, matelas gonflable, linge de la dernière étape. Au retour, prenez l’habitude de vider en trois piles. Ce qui a touché un lit, ce qui a touché le sable, ce qui n’a touché personne. Seule la première pile demande un lavage à 60 °C sans attendre.',
          'Un van aménagé cumule deux rôles, puisqu’on y dort et qu’il voyage. Inspectez la banquette dépliée, les rideaux et le dessous du plateau avant un prêt comme après. Ne comptez pas sur un parking au soleil pour régler un cas confirmé : la chaleur d’un habitacle varie d’un coin à l’autre et une mousse épaisse protège ce qui s’y cache.',
          'À la maison, rangez l’équipement dans des caisses fermées, avec la date du dernier voyage. Si des boutons surgissent trois semaines plus tard, vous saurez quelle caisse ouvrir en premier. Les bagages vides ne dorment pas sous le lit des enfants : une étagère du garage leur va mieux. Le contrôle d’un véhicule pas à pas se trouve dans [punaises de lit en voiture](/blog/punaises-de-lit-voiture).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement des punaises de lit à Thiais, semaine après semaine',
    intro: 'Exemple type : une famille de quatre personnes installée depuis un an dans un trois-pièces neuf. Les piqûres commencent chez l’aînée, dix jours après son retour de camp.',
    etapes: [
      { t: 'Semaine 1, le doute levé', x: 'Le duvet est rouvert dans la baignoire, un insecte tombe. Sa photo part sur WhatsApp ou l’appel se fait au 07 68 07 72 19.' },
      { t: 'Semaine 1, l’accord', x: 'Un devis gratuit détaille les deux chambres et le canapé. Les parents, propriétaires, le valident ; nous convenons d’un samedi sans supplément.' },
      { t: 'Avant le samedi', x: 'Linge des lits à 60 °C, peluches en sac, jouets rigides laissés sur l’étagère. L’aînée continue de dormir dans sa chambre.' },
      { t: 'Le samedi', x: 'Le lit de la fille est démonté sur place, traité au froid, remonté. Le reste de l’appartement est inspecté dans la foulée.' },
      { t: 'Deux semaines plus tard environ', x: 'Entre dix et quinze jours, retour prévu dans le prix : œufs éclos, coutures et tringles repassent sous la lampe.' },
      { t: 'Jusqu’aux prochaines vacances', x: 'La famille garde l’attestation et sa routine de la baignoire. La garantie d’un an couvre les pièces traitées si l’insecte y revient.' },
    ],
  },
  choisir: {
    titre: 'Choisir une société contre les punaises de lit à Thiais : la liste à cocher en famille',
    intro: 'On compare trois canapés avant d’en acheter un. Accordez la même attention à celui qui va le traiter : une société de désinsectisation se juge sur des éléments concrets.',
    criteres: [
      { t: 'Un devis pièce par pièce', x: 'Chambres traitées, pièces contrôlées, dates, total. Un studio ou un T1 commence à **290 € TTC**, une maison se chiffre sur devis gratuit.' },
      { t: 'Un technicien identifiable', x: 'Nom, entreprise, **Certibiocide**. L’exterminateur que vous recevez doit pouvoir montrer ces informations sans fouiller son camion.' },
      { t: 'Une méthode pour chaque matière', x: 'Bois, mousse, mur, tissu : demandez ce qui sera utilisé sur chacun. Le froid, la vapeur et l’insecticide ont chacun leur place.' },
      { t: 'Une liste de préparation raisonnable', x: 'Si l’on vous demande de vider toute la maison sans explication, faites préciser. Le tri utile concerne surtout les couchages.' },
      { t: 'Un samedi au prix du mardi', x: 'Nous intervenons sept jours sur sept, soirées incluses, sans majoration. Vérifiez que cette ligne apparaît avant de réserver.' },
      { t: 'Deux visites et une garantie', x: 'Les deux passages sont compris, la garantie dure un an, l’attestation porte votre adresse. Trois points, un seul document à classer.' },
    ],
  },
  faq: [
    { q: 'Un matelas neuf peut-il arriver avec des punaises de lit ?', a: 'C’est très improbable s’il sort d’usine sous un emballage intact. Le risque existe surtout pour un article d’exposition, un retour client ou un transport avec des literies reprises. Vérifiez le film avant de signer, ouvrez-le dans une pièce claire et contrôlez les coutures. Posez ensuite une housse intégrale, surtout si une infestation vient d’être traitée.' },
    { q: 'Un jardin ouvrier ou un cabanon peut-il devenir un foyer de punaises ?', a: 'Seulement si l’on y dort ou si l’on y stocke un couchage déjà touché. L’insecte ne vit pas dans la terre ni sur les légumes. Un vieux canapé installé pour la sieste mérite en revanche un contrôle. Ne rapportez jamais ses coussins à la maison sans les avoir examinés et lavés à 60 °C.' },
    { q: 'La colonie de vacances doit-elle prévenir les familles ?', a: 'C’est une bonne pratique dès qu’un cas est confirmé sur place. Une information rapide permet de laver les affaires avant qu’elles n’entrent dans les chambres. Si vous découvrez l’insecte au retour, prévenez vous-même l’organisateur avec une photo et la date. Restez factuel : la contamination peut aussi avoir eu lieu dans le car ou à la maison.' },
    { q: 'Peut-on garder un canapé neuf dans une pièce où l’on traite ?', a: 'Oui, dites-nous simplement qu’il vient d’être acheté et de quelle matière il est fait. Nous l’inspectons comme les autres meubles. S’il présente des traces, le froid agit en surface et dans les plis sans mouiller le tissu. S’il est propre, il reste en place, un peu écarté du mur, jusqu’à la fin de la surveillance.' },
    { q: 'Une housse plastique de déménagement protège-t-elle des punaises de lit ?', a: 'Elle limite les contacts pendant le trajet si elle est entière et bien fermée. Elle ne tue pas les insectes déjà présents et ne remplace pas une housse intégrale à fermeture sur le lit. Jetez-la dehors à l’arrivée. Un trou de quelques millimètres suffit à laisser passer une larve, d’où l’intérêt d’un ruban solide.' },
    { q: 'Combien de temps surveiller un enfant après une nuit chez un camarade ?', a: 'Un mois environ, avec un contrôle du lit une fois par semaine. Ce délai correspond à la durée approximative du passage de l’œuf à l’adulte entre 21 et 27 °C. Cherchez des points sombres et de petites peaux, pas seulement des boutons. Si rien ne paraît, oubliez l’épisode : [les signes à connaître](/blog/comment-savoir-si-on-a-des-punaises-de-lit) vous guideront une autre fois.' },
  ],
}
export default plus
