import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '91521',
  signes: {
    titre: 'Punaises de lit à Ris-Orangis : mener sa petite enquête en six indices',
    intro: 'Un enquêteur ne déplace rien avant d’avoir regardé. Faites comme lui : une lampe, un carnet, des photos, et la chambre dans l’état exact où vous l’avez trouvée au réveil.',
    items: [
      'Le suspect principal : brun, plat, 5 à 7 mm, incapable de sauter. Dans une chambre du **Plateau**, il se tient près du radiateur ou de la plinthe qui longe la tête de lit.',
      'Les complices : jusqu’à cinq tailles, de 1,5 à 4,5 mm. Leur couleur dépend de leur dernier repas, ce qui trompe ceux qui cherchent « une bête marron ».',
      'Les preuves dormantes : des ovales blancs d’un millimètre, fixés dans une rainure. Une carte à jouer passée dans la fente du lit en décroche parfois un, qui reste collé au bord.',
      'La signature : de petits points noirs qui boivent le tissu. Sur une plinthe peinte des années soixante, ils forment une ligne irrégulière, comme un morse effacé.',
      'Le témoin peu fiable : la peau. Elle exagère, elle oublie, elle confond avec une puce ou un moustique. Recoupez toujours son récit avec l’état du sommier.',
      'La scène complète : insectes, peaux et taches réunis sous une latte. Refermez, ne nettoyez pas, notez l’heure. Nous avons besoin de la voir telle quelle, au moins en photo.',
    ],
  },
  chiffres: {
    titre: 'Ce que dit l’Insee de Ris-Orangis, et ce que les punaises de lit en feraient',
    intro: 'Plus de la moitié des résidences principales sont nées en vingt-cinq ans, entre l’après-guerre et 1970. Les familles y sont grandes, les baux longs. Voici neuf repères, avec leur traduction concrète dans une chambre.',
    lignes: [
      { i: 'Logements de 1946 à 1970', v: '6 076, soit 52,4 %', x: 'La marque de fabrique rissoise. Même épaisseur de dalle, mêmes plinthes, mêmes passages de tuyaux : ce que l’on apprend dans l’un sert dans l’autre.' },
      { i: 'Logements d’avant 1919', v: '176, soit 1,5 %', x: 'Quelques maisons de la vallée, où l’escalier et le plancher prennent le plus clair du temps d’inspection.' },
      { i: 'Propriétaires et locataires', v: '50,1 % et 49,0 %', x: 'Un partage presque parfait. Dans une même cage, l’un décide seul, l’autre doit écrire à son bailleur : il faut accorder les deux.' },
      { i: 'Enfants de moins de 15 ans', v: '7 519, soit 24,1 %', x: 'Près d’un Rissois sur quatre. Le lit d’enfant est ici un sujet de tous les jours, pas une ligne au bas du devis.' },
      { i: 'Habitants de 15 à 24 ans', v: '4 242, contre 3 114 en 2012', x: 'Plus de mille jeunes en supplément, qui partent, reviennent et prêtent leurs affaires.' },
      { i: 'Quatre pièces', v: '3 385, soit 28,9 %', x: 'Trois chambres au bout d’un couloir : l’ordre dans lequel on les ouvre compte autant que l’appareil.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '5 848, soit 50,0 %', x: 'Un sur deux. Ils connaissent les bruits de la maison, et remarquent tôt ce qui change.' },
      { i: 'Arrivés depuis moins de deux ans', v: '1 081, soit 9,2 %', x: 'Un ménage sur onze environ : peu de camions, mais chacun mérite un coup d’œil avant le déchargement.' },
      { i: 'Hôtel', v: '1 établissement, 52 chambres', x: 'Une offre réduite, donc des chambres très demandées. Bloquer celle qui pose question reste le meilleur calcul.' },
    ],
    note: 'Références : recensement Insee de 2023, valeurs de 2012 pour comparaison, hôtellerie au 1er janvier 2026. Ce sont des chiffres sur l’habitat ; ils ne permettent de classer ni les rues ni les immeubles selon leur exposition.',
  },
  logements: {
    titre: 'Six logements de Ris-Orangis, six plans d’action contre les punaises de lit',
    intro: 'Du bas de la ville au plateau, le décor change et les priorités aussi. Repérez ce qui vous correspond, puis regardez surtout la dernière colonne : c’est là que vous gagnez du temps.',
    lignes: [
      { l: 'Tour du Plateau, trois ou quatre pièces', risque: 'Couloir, radiateurs, boîtiers électriques', methode: 'Protocole **mixte**, du fond du couloir vers l’entrée', preparer: 'Libérer le couloir, laisser les portes ouvertes le matin' },
      { l: 'Immeuble du Moulin à Vent', risque: 'Chambre d’enfants, mur commun, tapis', methode: 'Froid sur les lits, contrôle des logements qui touchent le vôtre', preparer: 'Rouler le tapis dans la chambre, ne pas le descendre' },
      { l: 'Maison serrée des Hameaux de la Roche', risque: 'Plancher, soupente, mitoyenneté', methode: '**Vapeur sèche** au sol et sous les marches', preparer: 'Ranger ce qui traîne sous l’escalier, prévenir à côté' },
      { l: 'Pavillon du Domaine de l’Aunette', risque: 'Deuxième salon, lit d’invité, literie ancienne', methode: '**Cryogénie** pièce par pièce selon les traces', preparer: 'Dire quelles chambres ont servi depuis l’été' },
      { l: 'Premier logement d’un jeune couple', risque: 'Deux literies réunies, meubles d’origines diverses', methode: 'Froid sur le lit conservé, inspection de l’autre avant départ', preparer: 'Ne rien jeter ni donner avant notre avis' },
      { l: 'Ancien appartement au grand parquet, dans la vallée', risque: 'Lames, plinthes hautes, tête de lit en tissu', methode: 'Vapeur le long des lames, neige carbonique sur le tissu', preparer: 'Décrocher les doubles rideaux si le technicien le demande' },
    ],
    fin: 'Ce tableau n’est pas une ordonnance. L’inspection peut confirmer ou corriger le plan, et nous vous l’expliquons sur place. Avant cela, le devis est gratuit et le mode de calcul se trouve sur la page [prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Ris dans la vallée, Orangis sur le plateau : partout les mêmes gestes contre les punaises de lit',
    intro: 'Voici huit situations rarement abordées, tirées de la vie d’une ville de familles : un couple qui s’installe, un enfant qui a peur, un métier qui conduit chez les autres.',
    blocs: [
      {
        t: 'Vivre à deux, c’est aussi réunir deux matelas',
        paras: [
          'Il a un futon, elle a un sommier à lattes. Chacun tient au sien, chacun assure que l’autre grince. Avant de trancher sur le confort, comparez les biographies. Lequel a été acheté neuf ? Lequel a connu une colocation, un meublé, une cave humide ? La réponse vaut mieux qu’un coup de cœur.',
          'Organisez une inspection croisée : chacun examine la literie de l’autre. On est toujours plus attentif avec ce qui ne nous appartient pas. Regardez les bords, les poignées cousues, la fermeture de la housse. Le futon se déplie entièrement, y compris le pli central qui ne voit jamais la lumière. Si tout est propre, gardez le meilleur et faites partir l’autre **directement vers sa destination**, sans étape de trois mois dans la chambre d’ami.',
          'Les cartons de linge suivent la même logique. Vous avez deux fois trop de serviettes ; lavez tout à 60 °C, triez ensuite. Faites enfin un point honnête sur les logements quittés. Si l’un de vous a eu des piqûres inexpliquées l’hiver dernier, c’est le moment de le dire. Un aveu tardif coûte plus cher à un couple qu’un traitement des punaises de lit, et l’on en rit très bien une fois le problème réglé.',
        ],
      },
      {
        t: 'Dix minutes, trois points : lire un appartement des années soixante',
        paras: [
          'Dans un immeuble de cette génération, inutile de tout soupçonner. Trois endroits relient votre chambre au reste du bâtiment. Le premier est le tuyau de chauffage, là où il traverse le plancher. Le deuxième, la plinthe du mur partagé avec un autre logement. Le troisième, le boîtier électrique, dont le conduit monte parfois d’un étage à l’autre.',
          'Accordez trois minutes à chacun, avec une lampe et sans rien démonter. Autour du tuyau, cherchez un collier décollé. Le long de la plinthe, des points noirs plus serrés dans un angle. Au boîtier, une trace en éventail sur le papier peint. Si ces trois zones sont nettes, l’origine se trouve probablement **dans la chambre elle-même**, et l’affaire est moins étendue que vous ne l’imaginez.',
          'Si l’une d’elles est marquée, prévenez le gestionnaire en précisant laquelle : un traitement des punaises de lit bien orienté commence par ce détail. « Taches autour de la colonne de chauffage, chambre côté parking » lui permet de savoir immédiatement quels appartements visiter. Laissez les trous ouverts jusqu’au second passage, puis demandez qu’ils soient refermés proprement. C’est une petite réparation, à faire quand la chambre est calme, qui sert aussi contre le froid et le bruit.',
        ],
      },
      {
        t: 'Votre métier vous conduit chez les autres : protéger les deux portes',
        paras: [
          'Aide à domicile, plombière, livreur de meubles, infirmier, garde d’enfants : on entre dans quatre ou cinq logements par jour, on pose son sac où l’on peut. Vous n’avez ni à vous inquiéter chaque soir, ni à prendre un air méfiant chez vos clients. Il vous faut une organisation, rien d’autre.',
          'Limitez ce que vous emportez. Une pochette fermée plutôt qu’un cabas ouvert, un crochet ou une anse que l’on suspend, une veste réservée aux tournées. Ne posez **rien sur un lit ou un fauteuil**, même quand on vous y invite gentiment. Le soir, la veste reste à l’entrée, la tenue part à la machine, et les chaussures sont essuyées sur le paillasson. Quelques gestes, toujours les mêmes, qui finissent par ne plus coûter d’effort.',
          'Si vous remarquez des traces chez quelqu’un, parlez-en avec douceur et, le cas échéant, à votre employeur. Vous n’accusez personne ; vous êtes peut-être la première paire d’yeux à voir ce matelas en plein jour. Quand les traces sont chez vous, faites traiter sans attendre et dites que l’intervention est en cours. Votre sérieux ne s’en trouvera pas diminué, au contraire.',
        ],
      },
      {
        t: 'Il a peur de son lit : rassurer un enfant sans lui mentir',
        paras: [
          'Pendant deux semaines, on a parlé de bêtes à voix basse derrière la porte. L’enfant a tout entendu, sauf la fin. Désormais, il réclame la lumière, vérifie son oreiller, se relève trois fois. Le problème est en voie de règlement, mais dans sa tête, il commence.',
          'Donnez-lui une image juste. L’insecte est petit, lent en comparaison de lui, et il ne transmet pas de maladie connue. Montrez-lui un dessin, au besoin celui du [cycle de vie](/blog/cycle-de-vie-punaise-de-lit), laissez-le poser ses questions, même celles qui font sourire. Confiez-lui ensuite la fonction d’inspecteur : une petite lampe, une feuille, une case à cocher le samedi matin. **Un enfant qui contrôle a moins peur qu’un enfant que l’on rassure.** Et ne promettez pas « il n’y en aura plus jamais » ; dites plutôt « s’il en revient une, nous savons quoi faire ».',
          'Gardez les rituels. Même histoire, même veilleuse, même doudou, revenu du congélateur avec un parfum d’exploration polaire. Évitez de le faire dormir au salon, ce qui confirmerait que la chambre est dangereuse et pourrait compliquer le traitement des punaises de lit. Si l’angoisse persiste après la fin des visites, parlez-en à son médecin. Le sommeil d’un enfant mérite la même attention que son matelas.',
        ],
      },
      {
        t: 'Chaise cannée, cadre doré, réveil à cloches : chiner avec méthode',
        paras: [
          'Un samedi de marché, une bonne affaire, et l’on rentre avec un objet sous le bras. Tous ne présentent pas le même intérêt pour l’insecte. Un vase, une casserole, une lampe en métal : aucun souci. Une chaise cannée, un cadre ancien, un coffret à bijoux doublé de velours : regardez-les avant de payer, le vendeur comprendra.',
          'Pour la chaise, retournez-la. Le cannage passe dans des trous minuscules le long du châssis ; ils doivent être propres. Pour le cadre, ôtez le carton du dos, fixé par quelques pointes, et secouez-le au-dessus d’une feuille blanche. Pour le coffret, soulevez la doublure du bout de l’ongle. Un réveil se secoue à l’oreille : ce qui tinte est un ressort, **ce qui tombe en poudre brune** demande une loupe.',
          'À la maison, laissez l’objet quelques jours sur un plateau blanc, dans l’entrée ou la salle de bains. S’il est petit et supporte le froid, offrez-lui 72 heures au congélateur, à −20 °C, dans un sac bien fermé ; évitez-le pour les bois plaqués et les verres anciens. Après quoi il pourra rejoindre la table de nuit, qui est justement l’endroit où il ne fallait pas le poser le premier soir.',
        ],
      },
      {
        t: 'Retour de l’hôpital ou d’un centre de soins : le petit sac dont personne ne s’occupe',
        paras: [
          'On rentre après quelques semaines de rééducation. La famille prépare la chambre, le pilulier, le repas préféré. Le sac de séjour, lui, attend au pied du lit que quelqu’un ait le temps. Pantoufles, robe de chambre, tricot en cours, revues : il a passé tout ce temps sous un lit, dans une chambre peut-être partagée.',
          'Confiez-le à une seule personne, le jour du retour. Le textile part au lave-linge, à 60 °C lorsque l’étiquette l’autorise. Les pantoufles, dont la semelle est cousue, passent au congélateur ou à la poubelle si elles ont fait leur temps. Les revues sont lues puis jetées. Le sac se vide **dans la salle d’eau et non sur la couette**, un point que l’on oublie dans la joie des retrouvailles.',
          'Regardez aussi la peau, avec tact. Après une hospitalisation, les rougeurs ont dix causes possibles, dont les pansements et les médicaments. L’infirmier ou le médecin saura faire la part des choses. De votre côté, contentez-vous de l’examen du lit, une fois par semaine pendant un mois. Si une trace apparaît, avertissez l’établissement : il vérifiera la chambre, et d’autres patients vous devront une nuit tranquille. Pour ne pas confondre, voyez [gale ou punaises de lit](/blog/gale-ou-punaises-de-lit-difference).',
        ],
      },
      {
        t: 'En copropriété, mettre le sujet à l’ordre du jour avant d’en avoir besoin',
        paras: [
          'Entre la réfection du parking et le contrat d’ascenseur, une ligne de plus ne choque personne, et l’on décide mieux à froid. Proposez une résolution simple, par exemple une conduite commune en cas de signalement. Qui prévient-on ? Sous quel délai le syndic informe-t-il le palier ? Qui conserve les attestations ?',
          'Dans un immeuble où la moitié des logements sont loués, cette règle évite un dialogue de sourds. Le copropriétaire occupant agit de son côté, le bailleur attend le devis, le locataire n’ose rien dire. Un modèle de message rédigé à l’avance, neutre, sans nom ni numéro de porte, **fait gagner la semaine qui compte**. Les parties communes ne sont pas un lieu de vie pour l’insecte, mais les caves et les locaux à encombrants reçoivent des matelas ; prévoyez aussi ce cas.',
          'Joignez au dossier les coordonnées d’une société de désinsectisation déjà choisie, avec son tarif de départ et ses délais d’organisation habituels. Le jour venu, personne ne cherchera un numéro dans la panique. Nous travaillons avec des syndics et des gestionnaires, avec un compte rendu par logement visité. La page [professionnels](/professionnels) précise le fonctionnement.',
        ],
      },
      {
        t: 'Au lendemain du premier passage : ce que l’on voit, ce que l’on fait',
        paras: [
          'Vous avez dormi, mal peut-être, et au matin un insecte gît sur le parquet. Un autre avance lentement le long du mur. Faut-il rappeler ? Pas nécessairement. Après une première intervention, les punaises touchées se montrent davantage, et les œufs qui restaient n’ont pas dit leur dernier mot. C’est même la raison d’être du second rendez-vous.',
          'Ramassez les insectes morts avec un papier, comptez-les, notez la pièce. **Ne lavez pas le sol à grande eau** si un produit a été appliqué : le technicien vous a laissé une consigne, suivez-la à la lettre. L’aspirateur reste possible au milieu des pièces, pas dans les angles traités. Les draps, eux, se changent comme d’habitude et passent à 60 °C.',
          'Résistez à trois envies. Ajouter un spray, qui perturberait le travail déjà fait. Réaménager la chambre, ce qui effacerait les repères. Annuler le retour parce que « tout va bien » : dix à quinze jours plus tard, de jeunes larves peuvent être sorties ([combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser)), invisibles pour vous et à portée de traitement pour nous. Notre article sur [les punaises mortes](/blog/punaises-de-lit-vincennes-punaises-mortes) explique comment interpréter ce que vous trouvez au sol.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Ris-Orangis : un exemple type au Plateau, vu depuis le couloir',
    intro: 'Situation type : quatre pièces en copropriété, un couple propriétaire, deux enfants, un voisin locataire. Tout part de la chambre du fond.',
    etapes: [
      { t: 'La feuille blanche', x: 'Glissée sous le bord du matelas pendant une nuit, elle récolte trois points et une mue. La photo part au 07 68 07 72 19 avant l’école.' },
      { t: 'Le chiffrage et l’accord', x: 'Trois chambres, un canapé, un étage : le devis arrive, gratuit et détaillé. Étant propriétaires, ils décident le soir même et préviennent le syndic.' },
      { t: 'La porte d’à côté', x: 'Le voisin locataire regarde son lit, ne voit rien, écrit tout de même à son bailleur. Le contrôle de sa chambre est prévu à la même date.' },
      { t: 'Le fond du couloir d’abord', x: 'Le technicien ouvre la chambre atteinte, traite les lits au froid et les bas de murs à la vapeur, puis avance vers l’entrée pièce après pièce.' },
      { t: 'La quinzaine des cases', x: 'Une feuille sur le frigo, une case par matin. Les enfants cochent. Entre dix et quinze jours, seules deux piqûres sont notées, la première semaine.' },
      { t: 'Le dernier tour de couloir', x: 'Le second passage vise les larves tardives. Attestation pour la famille, compte rendu pour le syndic, et un an de garantie sur les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Ris-Orangis : ce qu’un bon devis contre les punaises de lit doit contenir',
    intro: 'Prenez le document en main, un stylo dans l’autre. Six lignes doivent s’y trouver. S’il en manque une, réclamez-la avant de signer, pas après.',
    criteres: [
      { t: 'La ligne des pièces', x: 'Chambre du fond, salon, couloir : chacune citée, avec ses couchages. C’est elle qui explique le montant.' },
      { t: 'La ligne du montant', x: 'Toutes taxes comprises, connue avant la visite. Pour un studio ou un T1, nous partons de **290 € TTC** ; ailleurs, le devis est gratuit.' },
      { t: 'La ligne des passages', x: 'Deux, compris, séparés de dix à quinze jours. Une mention « si nécessaire » laisse la porte ouverte à une seconde facture.' },
      { t: 'La ligne de la méthode', x: 'Neige carbonique, vapeur sèche, insecticide appliqué par un technicien **Certibiocide**. Un exterminateur compétent écrit ce qu’il utilisera, et pourquoi.' },
      { t: 'La ligne des consignes', x: 'Ce que vous préparez, ce que vous laissez, quand vous pouvez revenir dans la pièce. Un devis sans consigne annonce une visite confuse.' },
      { t: 'La ligne de la garantie', x: 'Un an, écrit, avec la marche à suivre si l’insecte reparaît. En cas d’urgence, y compris un dimanche, vous saurez quel numéro composer.' },
    ],
  },
  faq: [
    { q: 'Est-il normal de voir encore des punaises de lit après le premier passage ?', a: 'Oui, cela arrive. Des insectes affaiblis sortent de leur cachette et des œufs peuvent éclore dans les jours suivants. Notez la date, la pièce et le nombre, sans ajouter de produit. Le second passage, dix à quinze jours après, est prévu pour cette raison. Si leur nombre augmente au lieu de baisser, appelez-nous avant cette date.' },
    { q: 'Comment laver un futon ou un surmatelas infesté ?', a: 'Un futon épais n’entre pas dans une machine et sèche mal, ne le trempez pas. Retirez la housse, lavez-la à 60 °C, et laissez le futon à plat dans la chambre en attendant la visite. Le froid de la cryogénie peut en traiter la surface et les coutures. Un surmatelas mince peut parfois passer au lavage, selon son étiquette.' },
    { q: 'Un professionnel de santé peut-il refuser de venir chez moi ?', a: 'Prévenez-le simplement, il adaptera sa visite. Proposez-lui une chaise en bois ou en plastique, un crochet pour sa veste et une surface dégagée pour sa mallette, loin du lit et du canapé. Indiquez la date de l’intervention prévue. La continuité des soins reste la priorité, et votre franchise lui permet de protéger ses autres patients.' },
    { q: 'Les punaises de lit se cachent-elles dans les prises électriques ?', a: 'Oui, quand la prise est proche du lit et que l’infestation est installée. Le boîtier offre un vide sombre et protégé. N’y vaporisez jamais de produit et n’y glissez aucun objet : il y a un danger électrique. Coupez le courant si le cache est abîmé et montrez l’endroit au technicien, qui l’examinera dans de bonnes conditions.' },
    { q: 'Mon syndic doit-il traiter les parties communes à Ris-Orangis ?', a: 'Pas de façon automatique. L’insecte vit dans les logements ; une inspection doit d’abord montrer si les couloirs ou les caves servent de passage ou de dépôt à une literie contaminée. Signalez le problème par écrit au syndic, qui coordonnera les contrôles entre appartements. Les frais des parties privatives restent à la charge du propriétaire de chaque lot.' },
    { q: 'Une veilleuse allumée empêche-t-elle les punaises de lit de piquer ?', a: 'Non. L’insecte préfère l’obscurité, mais un dormeur immobile l’attire davantage qu’une petite lampe ne le gêne. Laisser la lumière allumée ne fait que perturber votre sommeil. Si elle rassure un enfant, gardez-la sans hésiter, elle ne nuit pas au traitement. Pour limiter les visites nocturnes, écartez plutôt le lit du mur et bordez les draps.' },
  ],
}
export default plus
