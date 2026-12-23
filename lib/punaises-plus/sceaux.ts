import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92071',
  signes: {
    titre: 'Reconnaître les punaises de lit à Sceaux, entre lit de famille et chambre d’étudiant',
    intro: 'Un lit d’acajou, un sommier de studio, un canapé de bibliothèque : à Sceaux, les couchages n’ont ni le même âge ni les mêmes secrets. Les six preuves, elles, ne changent pas.',
    items: [
      'Elle ressemble à une lentille brune que l’on aurait écrasée. Dans une maison de meulière, glissez la lampe entre le cadre du lit et le mur, là où le bois ne touche pas tout à fait le plâtre.',
      'De la couleur du miel clair, elles grandissent en cinq mues et laissent à chaque fois une enveloppe vide. Ces peaux légères s’envolent au moindre souffle : retenez le vôtre.',
      'Sur un bois verni, ils accrochent la lumière comme des gouttes de colle séchée. Regardez dans les chevilles, les moulures tournées et le revers des ferrures.',
      'Un pointillé noir au bas d’un rideau de lit ou au dos d’un cadre. Les tentures lourdes proches de l’oreiller en gardent la marque des mois durant.',
      'Votre fils rentre du campus avec les chevilles rouges ? Avant d’accuser le gazon du **parc de Sceaux**, faites-lui photographier les coutures de son matelas.',
      'Quand les cinq indices précédents se superposent au même endroit, ne cherchez plus. Dans un studio, c’est en général la tête du lit ; dans une grande maison, **cherchez encore dans la chambre voisine**.',
    ],
  },
  chiffres: {
    titre: 'Sceaux en neuf mesures : la place du logement dans une histoire de punaises de lit',
    intro: 'Peu de communes offrent un tel écart. D’un côté, 1 227 logements d’une seule pièce ; de l’autre, 2 507 qui en ont cinq ou davantage. L’inspection dure parfois vingt minutes, parfois toute une matinée.',
    lignes: [
      { i: 'Logements de cinq pièces ou plus', v: '2 507, soit 27,5 %', x: 'La catégorie la plus fournie de la ville. Chambres, bureau, salle de jeux : chaque pièce où l’on s’allonge entre dans la ronde.' },
      { i: 'Logements d’une pièce', v: '1 227, soit 13,5 %', x: 'Le royaume des étudiants. Le sommier est fourni, l’occupant change, et personne ne connaît l’histoire du matelas.' },
      { i: 'Habitants de 15 à 24 ans', v: '3 183, soit 15,2 %', x: 'Stages, colocations, week-ends chez les parents : un public qui dort dans plusieurs lits au cours d’une même année.' },
      { i: 'Maisons', v: '1 996, soit 20,2 %', x: 'Un logement sur cinq. Les insectes y suivent l’escalier et les habitudes de la famille plutôt que les tuyaux.' },
      { i: 'Propriétaires', v: '4 500, soit 49,4 % des ménages', x: 'Aucun bailleur à prévenir : vous décidez de la date, et vous conservez l’attestation avec les papiers de la maison.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '20,1 ans', x: 'Deux décennies de meubles gardés, reçus, hérités. Les plus anciens sont les plus riches en assemblages.' },
      { i: 'Ancienneté moyenne des locataires', v: '10,0 ans', x: 'La moitié. Ces logements voient passer davantage de sommiers, et l’inspection d’entrée y prend tout son sens.' },
      { i: 'Résidences de 1946 à 1970', v: '3 608, soit 40,3 %', x: 'Derrière l’image de la meulière, la ville est d’abord celle des immeubles d’après-guerre, aux chambres superposées.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 49 chambres', x: 'Une offre réduite : parents et visiteurs logent plutôt chez l’habitant ou sur le canapé d’un proche.' },
    ],
    note: 'Chiffres de l’Insee : recensement de 2023 et parc hôtelier au 1er janvier 2026. Ils aident à imaginer les logements, sans rien dire du nombre de foyers touchés dans la commune. Pour identifier l’insecte, comparez avec [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
  },
  logements: {
    titre: 'Punaises de lit à Sceaux : quel soin pour une meulière, une chambre louée ou un trois-pièces ?',
    intro: 'Matériaux anciens d’un côté, mobilier standard de l’autre. Le technicien règle son geste sur la matière avant de le régler sur la surface.',
    lignes: [
      { l: 'Maison de meulière à trois niveaux', risque: 'Lits anciens, escalier, tapis et tentures', methode: '**Vapeur sèche** sur les bois, froid sur les garnitures', preparer: 'Décrocher les rideaux proches des lits, garder les tapis en place' },
      { l: 'Studio d’élève de classe préparatoire', risque: 'Sommier du bailleur, chaise, étagère murale', methode: '**Neige carbonique** sur l’ensemble du couchage', preparer: 'Prévenir le loueur, mettre les pulls en sacs fermés' },
      { l: 'Appartement d’après-guerre aux Blagis', risque: 'Chambres superposées, coffrage de chauffage', methode: 'Protocole **mixte** quand l’infestation est ancienne', preparer: 'Demander aux voisins du dessus et du dessous de regarder leurs lits' },
      { l: 'Logement ancien près de la rue Houdan', risque: 'Parquet disjoint, alcôve, portes de placard moulurées', methode: 'Vapeur à petite vitesse, joint après joint', preparer: 'Libérer l’alcôve et le mur derrière la tête de lit' },
      { l: 'Dépendance ou chambre indépendante', risque: 'Literie de récupération, chauffage coupé, passages rares', methode: 'Contrôle même en l’absence de piqûre, traitement si trace', preparer: 'Ne rien rapporter de la dépendance vers la maison' },
      { l: 'Villa d’architecte aux meubles intégrés', risque: 'Lit encastré, niches, banquettes fixes', methode: 'Froid dans les vides, inspection par les trappes', preparer: 'Retrouver les plans ou les photos du chantier' },
    ],
    fin: 'Le prix dépend du nombre de pièces réellement touchées, pas du prestige de l’adresse. Une photo suffit pour ouvrir un devis gratuit ; les bases du calcul sont sur la page [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Sceaux, ses maisons et ses étudiants : guide pour garder les punaises de lit hors de la chambre',
    intro: 'Hériter d’une armoire, échanger sa maison en août, poncer un parquet, loger un adolescent peu bavard : sept occasions d’avoir le bon réflexe.',
    blocs: [
      {
        t: 'La succession : vider une maison sans transporter ses hôtes',
        paras: [
          'On vient chercher le secrétaire de la grand-mère, la commode du palier, deux lits jumeaux « encore très bons ». La maison est restée fermée six mois. On la croit endormie, elle peut ne pas l’être : une punaise adulte tient plusieurs mois sans repas, et elle a eu tout le temps de se retirer dans les assemblages.',
          'Avant de répartir les meubles, inspectez les chambres. Une personne tient la lampe, une autre note. Les lits se démontent sur place, planche par planche, au-dessus d’un drap blanc. Un meuble de salon éloigné des couchages présente peu de motifs d’inquiétude ; un chevet, une table de nuit, une banquette d’alcôve en présentent davantage. Ouvrez chaque tiroir, retournez-le, regardez le fond par-dessous : c’est là que le bois brut garde les traces.',
          'Si une trace apparaît, suspendez le partage. Faire voyager trois meubles vers trois adresses, c’est offrir trois départs à la même colonie. Il est bien plus simple de mener le traitement des punaises de lit dans la chambre d’origine, puis d’organiser le camion. Les cousins comprendront ce report, surtout si vous leur envoyez l’image. Quant au matelas de laine que plus personne ne réclame, il part aux encombrants, filmé et étiqueté, jamais dans le grenier de celui qui n’ose pas dire non.',
        ],
      },
      {
        t: 'Août, on échange sa maison : le contrat des deux familles',
        paras: [
          'Une maison avec jardin près d’un grand parc et d’une gare du RER B trouve facilement preneur pour un échange de vacances. Deux familles se croisent sans se voir, chacune dort dans les lits de l’autre. La confiance fait le reste, et un court message la renforce.',
          'Écrivez ce que vous avez fait avant de partir : matelas contrôlés tel jour, housses propres, chambre d’amis aérée. Demandez la même chose en retour. Personne ne s’en offusque quand la question vaut dans les deux sens. Laissez une panière vide dans l’entrée, avec un mot : « pour vos sacs, le temps d’arriver ». Vos hôtes sauront qu’ils n’ont pas à jeter leurs valises sur les couettes. Fermez à clé la chambre qui ne sert pas, plutôt que d’ouvrir huit couchages pour quatre voyageurs.',
          'À votre retour, faites le tour des lits le premier soir, avant de remettre vos propres draps. Défaites vos bagages dans la buanderie ou la salle d’eau. Si vous trouvez quelque chose, écrivez sans attendre à l’autre famille, photo à l’appui et sans reproche : l’insecte a pu venir de chez eux, de chez vous, ou de l’hôtel où ils ont fait étape. Ce qui compte à ce moment-là est que les deux maisons soient vérifiées.',
        ],
      },
      {
        t: 'L’adolescent qui ne dit rien',
        paras: [
          'Il a seize ans, une chambre à l’étage et une porte close. Il a remarqué les boutons il y a trois semaines. Il pense à l’acné, à une allergie, il a honte, il a cherché sur son téléphone et il a pris peur. Vous l’apprendrez au moment de changer les draps, ou quand sa petite sœur se grattera à son tour.',
          'Ouvrez la porte autrement. Racontez l’histoire d’un ami, laissez traîner une image de l’insecte sur le réfrigérateur, dites que cela arrive dans les maisons les mieux tenues. Une phrase aide plus que les autres : « Si tu en vois une, tu ne seras pas privé de ta chambre. » Un jeune redoute moins la punaise que le grand déménagement de ses affaires. Ajoutez que l’insecte ne transmet pas de maladie connue, ce que dit l’Anses, et que ses camarades n’en sauront rien sans son accord.',
          'Faites-en un allié. Il connaît l’heure des piqûres, il sait où son lit touche le mur, il manie la lampe et l’appareil photo mieux que vous. Donnez-lui une mission précise, la tête de lit et le dessous du bureau, puis validez ensemble le message à nous envoyer. Et ne videz pas la pièce en son absence. Il a besoin de savoir ce qui est lavé, ce qui passe au congélateur et ce qui revient à sa place le soir. Les premiers signes sont résumés dans [comment savoir si on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Poncer le parquet : avant, pendant ou après ?',
        paras: [
          'Vous aviez réservé le ponceur pour la semaine prochaine, et voilà qu’une larve sort d’entre deux lames. Reportez le ponçage. La machine soulève la poussière, chasse les insectes vers les plinthes et laisse intacts les œufs descendus au fond du joint. Vous auriez un beau sol et un problème élargi.',
          'L’ordre logique tient en quatre temps : inspection, premier traitement, second passage dix à quinze jours plus tard, puis chantier. Prévenez l’artisan de la raison du décalage. Il préférera cela à une découverte sur ses vêtements de travail. S’il a déjà livré ses bandes abrasives et ses pots de vitrificateur, stockez-les dans la cuisine, loin des chambres. Demandez-lui, le moment venu, de reboucher les joints les plus larges autour des lits et de reposer les plinthes sans laisser de vide.',
          'Et si les travaux ont déjà commencé ? Arrêtez dans la chambre, poursuivez dans les pièces où personne ne dort, gardez les gravats en sacs fermés. Le technicien profitera des plinthes ouvertes, qui lui donnent un accès inespéré. Dans une vieille meulière comme dans un appartement réhabilité du centre, ce croisement entre rénovation et **traitement des punaises de lit** peut même faire gagner une étape, à condition que chacun connaisse le planning de l’autre. La technique employée sur les bois est décrite dans [vapeur sèche et punaises de lit](/blog/vapeur-seche-punaises-de-lit).',
        ],
      },
      {
        t: 'Un studio, quatre étudiants en quatre ans : la mémoire du logement',
        paras: [
          'Les bailleurs scéens louent à des élèves de passage. Un locataire arrive en septembre, un autre lui succède, et le matelas reste. Quand les piqûres surviennent, chacun regarde le précédent. Or il existe un moyen très simple de rendre la mémoire à ces vingt mètres carrés : une fiche dans le tiroir de la cuisine.',
          'Le propriétaire y inscrit l’année du sommier, la date du dernier contrôle, le nom de l’entreprise passée le cas échéant. L’étudiant ajoute les siennes : jour d’arrivée, photo du matelas nu envoyée, housse posée. Deux minutes, deux signatures. Un colocataire de passage, un canapé ajouté en cours d’année ? On l’écrit aussi, avec la provenance du meuble. En cas de doute, on ne discute plus de responsabilités dans le vide, on relit la fiche.',
          'Au changement d’occupant, prévoyez une demi-journée entre les deux. Matelas debout contre la fenêtre, cadre dévissé, chaise retournée. Si l’investissement vous semble élevé, comparez-le à un bail interrompu en octobre. Et pour l’étudiant qui repart, un conseil : lavez et fermez vos sacs avant de descendre chez vos parents, car la voiture familiale fait un excellent trait d’union. Notre article sur la [voiture](/blog/punaises-de-lit-voiture) dit comment l’inspecter.',
        ],
      },
      {
        t: 'Aspirateur, chiffons, tablier : quand la même personne nettoie plusieurs maisons',
        paras: [
          'Dans une grande maison, l’entretien est parfois confié à quelqu’un qui travaille aussi chez deux ou trois familles du quartier. Cette personne n’est pas un danger, elle est votre meilleure observatrice. Elle soulève les couettes, elle passe derrière les lits, elle voit ce que vous ne regardez plus. Elle remarquera un point noir sur une alèse bien avant qu’un invité ne se plaigne.',
          'Dites-lui franchement si un foyer est découvert. Convenez de trois choses : l’aspirateur reste chez vous et ne sort pas ; les chiffons vont en machine à 60 °C ; la blouse se change avant la maison suivante. Le sac de l’aspirateur, lui, se retire à la fin de chaque séance, se ferme et part à l’extérieur.',
          'Le traitement des punaises de lit n’est pas son affaire. Aucune bombe, aucun mélange, aucune literie traînée au jardin. Son rôle consiste à signaler, pas à combattre. En retour, prévenez les autres familles si elle vous le demande : c’est à elle de choisir comment l’annoncer. Une fois le second passage terminé, invitez-la à la visite de contrôle ; elle posera les questions auxquelles vous n’aviez pas pensé.',
        ],
      },
      {
        t: 'Tapis d’Orient, tableaux, rideaux doublés : ce qui se laisse en place',
        paras: [
          'La première envie est de tout décrocher. Retenez-la. Un tapis roulé et porté au garage peut semer trois insectes dans l’escalier. Un tableau appuyé contre un canapé offre son dos à un nouvel occupant. Dans une pièce touchée, chaque objet déplacé brouille la carte dont le technicien a besoin.',
          'Contentez-vous de dégager un passage autour du lit et de photographier les murs. Signalez les pièces fragiles : peinture ancienne, cuir, soie, marqueterie. Le froid et la vapeur ne s’emploient pas à la même distance ni au même endroit, et le professionnel doit savoir ce qu’il a devant lui. Pour un objet de grande valeur, dites votre limite avant la visite ; mieux vaut un refus clair qu’un regret.',
          'Reste la question des livres d’art, des partitions et des albums rangés au chevet. Sortez du périmètre du lit ceux que vous ne lisez pas, dans une boîte fermée qui ne quitte pas la chambre. Les volumes de petit format supportent le congélateur, à −20 °C pendant 72 heures au moins, dans un sachet bien clos ; laissez-les revenir à température avant de l’ouvrir. Pour un ouvrage rare, abstenez-vous et montrez-le au technicien.',
          'Le soir venu, replacez les choses une par une. Vous découvrirez que certaines n’ont aucune raison de revenir si près de l’oreiller. Une chambre un peu plus nue se surveille mieux, et l’on y dort plus tranquille.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'De la chambre d’étudiant à la maison des parents : un traitement type des punaises de lit à Sceaux',
    intro: 'Situation type : un étudiant en droit rentre chaque week-end avec son linge. Des piqûres apparaissent dans son studio, puis dans sa chambre d’enfance.',
    etapes: [
      { t: 'Un appel, deux adresses', x: 'Il téléphone, sa mère complète. Nous demandons des photos des deux lits et la date des premiers boutons à chaque endroit.' },
      { t: 'Deux devis distincts', x: 'Le studio relève du tarif dès 290 € TTC et du bailleur ; la maison est chiffrée à part, gratuitement, selon les chambres atteintes.' },
      { t: 'La pause des trajets', x: 'Jusqu’au premier passage, le linge ne voyage plus. Chaque logement lave le sien à 60 °C et garde ses sacs.' },
      { t: 'Les deux interventions rapprochées', x: 'Neige carbonique dans le studio, vapeur sur le lit ancien et le palier de la maison. Les dates sont fixées pour éviter un nouvel échange d’insectes.' },
      { t: 'Le contrôle, dix à quinze jours après', x: 'Les deux adresses sont revues. Le technicien recherche les larves récentes et répond aux questions de la famille.' },
      { t: 'Une année pour vérifier', x: 'Deux attestations, une par logement. La garantie d’un an vaut pour les pièces traitées ici et là.' },
    ],
  },
  choisir: {
    titre: 'Sceaux : six preuves de confiance avant d’ouvrir sa porte à une entreprise contre les punaises de lit',
    intro: 'Dans une maison où chaque meuble a son histoire, on ne confie pas les clés au hasard. Ces vérifications prennent moins de temps qu’un café.',
    criteres: [
      { t: 'La connaissance des matières', x: 'Interrogez l’entreprise sur un bois verni, un tapis, un cuir. Une réponse nuancée vaut mieux qu’un « aucun problème » lancé trop vite.' },
      { t: 'La transparence du prix', x: 'Le montant est écrit et communiqué avant le déplacement. Pour un studio ou un T1, il part de **290 € TTC**, les deux passages étant compris.' },
      { t: 'La capacité à traiter deux adresses', x: 'Étudiant et parents, maison et dépendance : demandez à votre société de désinsectisation si elle peut coordonner les dates.' },
      { t: 'Le certificat de la personne qui vient', x: 'Pas celui du siège, celui du technicien. Le **Certibiocide** encadre l’emploi des insecticides professionnels.' },
      { t: 'La disponibilité', x: 'Un exterminateur qui se déplace le soir et le week-end, sans majoration, respecte les examens de l’un et le travail de l’autre. En cas d’**urgence**, il propose le premier créneau libre.' },
      { t: 'L’engagement après la visite', x: 'Un an de garantie écrite et une attestation datée. Relisez-les devant le technicien, posez vos questions, puis rangez-les.' },
    ],
  },
  faq: [
    { q: 'Peut-on garder un meuble hérité qui a contenu des punaises de lit ?', a: 'Oui, en général, à condition de le faire traiter avant de l’installer chez vous. La vapeur sèche atteint les assemblages du bois, le froid convient aux parties rembourrées. Laissez-le dans la maison d’origine jusqu’à la fin des deux passages. Le principe est expliqué dans [cryogénie et tête de lit](/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16). Seuls les sommiers tapissiers très atteints ou en mauvais état méritent d’être remplacés.' },
    { q: 'Faut-il signaler des punaises de lit lors d’un échange de maison ?', a: 'Oui, même si vous n’êtes pas certain de votre découverte. Un message simple, une photo et la date suffisent. L’autre famille pourra vérifier ses bagages et ses lits. Si vous avez un doute avant de partir, faites contrôler la maison ou reportez l’échange : recevoir des dormeurs dans une chambre touchée étend le problème aux deux foyers.' },
    { q: 'Le ponçage d’un parquet élimine-t-il les punaises de lit ?', a: 'Non. La machine travaille en surface et n’atteint pas le fond des joints, où se trouvent les œufs. Elle déplace aussi les insectes vers les plinthes et les pièces voisines. Faites d’abord traiter, attendez le second passage, puis lancez le chantier. Le rebouchage des joints réalisé ensuite supprime de bonnes cachettes près du lit.' },
    { q: 'Un chèvrefeuille ou un rosier peut-il apporter des punaises dans la chambre ?', a: 'Pas des punaises de lit. Celles que l’on trouve sur les plantes sont d’autres espèces, qui se nourrissent de sève et entrent parfois par hasard. Elles sont plus grandes, en forme de bouclier, et volent. Relâchez-les dehors. Une punaise de lit, elle, ne vole pas, vit près d’un couchage et laisse des points noirs sur les tissus.' },
    { q: 'Mon enfant étudie à Sceaux et rentre le week-end : que faire de son linge ?', a: 'Tant qu’aucun doute n’existe, un sac fermé vidé directement dans la machine suffit. Si des piqûres sont apparues dans son studio, suspendez les allers-retours de linge et de coussins jusqu’au traitement des punaises de lit. Lavez à 60 °C sur place, contrôlez son lit chez vous et signalez-nous les deux adresses, afin que les interventions soient rapprochées.' },
    { q: 'Les punaises de lit abîment-elles les meubles anciens ?', a: 'Elles ne mangent ni le bois ni le tissu, mais leurs déjections tachent les garnitures claires et le revers des boiseries. De petits trous ronds dans le bois trahissent un tout autre insecte. Nettoyez les taches après le traitement, avec un linge à peine humide, et faites un essai discret avant de frotter un vernis.' },
  ],
}
export default plus
