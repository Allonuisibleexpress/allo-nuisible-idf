import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77251',
  signes: {
    titre: 'Punaises de lit à Lieusaint : les six traces à photographier avant de défaire la chambre',
    intro: 'Un logement récent, clair et bien rangé peut abriter l’insecte aussi bien qu’une vieille bâtisse. Voici, photo par photo, l’endroit où braquer la lumière dans un appartement de Carré Sénart ou une maison de la Pépinière.',
    items: [
      'Plate, brune, sans ailes, longue de 5 à 7 mm. Dans un logement neuf, elle se loge là où le meuble a été vissé : angle du cadre, dessous du tiroir de lit, charnière du coffre.',
      'Pâles, à peine plus grosses qu’une graine de sésame pour les plus jeunes. Dépliez entièrement le clic-clac d’un studio et regardez le pli central, côté mécanisme.',
      'Blancs, ovales, 1 mm, collés au support. Un grain de poussière s’envole quand on souffle dessus ; celui-ci reste en place, au fond d’un trou de vis ou d’une latte.',
      'Une rangée de points sombres, comme un feutre fin posé au hasard. Inspectez le lit superposé des enfants : l’échelle, puis le dessous de la couchette du haut.',
      'Bras, cou, chevilles : la peau restée hors de la couette. Deux dormeurs du même lit peuvent réagir très différemment, l’un marqué, l’autre intact.',
      'Dans une maison du **vieux bourg**, le foyer peut se nicher entre le pied du lit et une lame de parquet disjointe. Photographiez l’ensemble, refermez, appelez.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit et logement à Lieusaint : ce que disent dix lignes de l’Insee',
    intro: 'Aucune statistique communale ne recense les punaises. Mais l’âge des immeubles, la durée des séjours et la taille des appartements disent par où elles peuvent entrer et où il faudra chercher. À Lieusaint, tout parle de mouvement.',
    lignes: [
      { i: 'Lits en résidence de tourisme et hébergements assimilés', v: '688 places dans 2 établissements', x: 'Un matelas qui voit passer un inconnu chaque semaine n’a pas la même vie que le vôtre : il se contrôle à chaque départ.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '288, contre 18 en 2012', x: 'Des pieds-à-terre de semaine, occupés puis fermés. Une piqûre du jeudi soir y est vite oubliée le vendredi.' },
      { i: 'Logements achevés entre 2006 et 2020', v: '1 851, soit 34,0 %', x: 'Béton lisse, peu de fissures : la recherche se concentre alors sur le lit, les meubles vissés et les gaines.' },
      { i: 'Logements d’avant 1919', v: '63, soit 1,2 %', x: 'Une poignée de maisons, mais des planchers et des poutres qui réclament une inspection plus lente.' },
      { i: 'Deux-pièces', v: '1 099, contre 653 en 2012', x: 'Une cloison sépare la chambre du canapé où l’on s’assoupit : les deux se contrôlent, même si l’on n’a été piqué qu’au lit.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '807, soit 14,7 %', x: 'Des cartons à peine ouverts, un lit remonté à la hâte : le contrôle se fait avant de visser le sommier.' },
      { i: 'Locataires', v: '2 900, soit 53,0 % des ménages', x: 'Leur premier réflexe utile est un écrit daté au bailleur, qui doit un logement exempt de nuisibles.' },
      { i: 'Couples avec enfants', v: '1 868, soit 34,0 % des ménages', x: 'Trois ou quatre lits sous le même toit : on note qui a été piqué, et quel soir, avant notre venue.' },
      { i: 'Habitants de 15 à 24 ans', v: '2 375, soit 16,9 %', x: 'Internats, stages, colocations, nuits chez les amis : l’âge où l’on dort le moins dans son propre lit.' },
      { i: 'Maisons', v: '2 336, soit 39,2 % des logements', x: 'La chambre d’appoint et le bureau à l’étage y passent sous le radar ; l’inspection les inclut.' },
    ],
    note: 'Recensement de 2023 et capacité touristique au 1er janvier 2026. Ces valeurs parlent de murs, de lits et de séjours : aucune ne mesure une infestation. Pour situer le problème à l’échelle du pays, ouvrez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Six logements de Lieusaint, six façons de traiter les punaises de lit',
    intro: 'Cherchez la ligne la plus proche de chez vous. La dernière colonne ne contient que des gestes réalisables le soir même, sans acheter quoi que ce soit.',
    lignes: [
      { l: 'Studio meublé, séjour de quelques mois à Carré Sénart', risque: 'Canapé convertible fourni avec le bail, valise rangée dessous', methode: '**Neige carbonique** sur le couchage, la valise et les coutures', preparer: 'Retrouver l’inventaire du mobilier et photographier le canapé ouvert' },
      { l: 'Deux-pièces récent près de la gare', risque: 'Lit coffre, tête de lit vissée, cloison du voisin', methode: 'Froid sur la literie, vapeur au pied des murs', preparer: 'Vider le coffre dans des sacs fermés, sans rien passer au salon' },
      { l: 'T4 familial au bord d’un canal', risque: 'Lits superposés, peluches, fauteuil d’allaitement', methode: 'Froid et vapeur, sans insecticide dans les chambres d’enfant', preparer: 'Congeler les peluches 72 h à −20 °C, laver les draps à 60 °C' },
      { l: 'Maison de lotissement à Servigny ou à Villepècle', risque: 'Chambre parentale, bureau avec lit d’appoint, dressing', methode: 'Tour complet de l’étage, traitement groupé des pièces touchées', preparer: 'Laisser chaque sac dans la pièce où il a été rempli' },
      { l: 'Maison ancienne de la rue de Paris', risque: 'Lames disjointes, poutres basses, armoire de famille', methode: '**Vapeur sèche** dans les joints, puis froid sur les matelas', preparer: 'Écarter l’armoire si elle se déplace sans effort, rouler les tapis' },
      { l: 'Chambre en colocation d’étudiants', risque: 'Lit d’une place, bureau, canapé commun', methode: 'Inspection de toutes les chambres, protocole **mixte** si la colonie est ancienne', preparer: 'Réunir les colocataires et choisir une date où chacun ouvre sa porte' },
    ],
    fin: 'Votre cas mélange deux lignes ? C’est courant dans une ville où un même immeuble loge des familles et des stagiaires. Une vue du lit et le nombre de pièces suffisent pour un chiffrage ; la page [tarifs punaises de lit](/tarifs/punaises-de-lit) explique ce qui le fait bouger.',
  },
  guide: {
    titre: 'Punaises de lit à Lieusaint : sept situations d’une ville qui bouge, et la bonne réaction',
    intro: 'Studios de passage, premiers achats, navettes en RER, soirées pyjama : à chaque habitude, sa petite faille. Les exemples qui suivent sont des situations types, choisies pour ressembler à la vie d’ici.',
    blocs: [
      {
        t: '« Mais l’immeuble est neuf ! » : pourquoi l’argument ne tient pas',
        paras: [
          'C’est la phrase que l’on se répète devant un premier bouton. Plus d’un tiers des résidences principales de Lieusaint datent des années 2006 à 2020 : peinture nette, joints propres, sol sans interstice. On imagine mal un parasite là-dedans. Seulement, la punaise de lit ne juge pas le bâtiment, elle suit une personne endormie. **Elle est arrivée dans un bagage ou un meuble**, le même jour que vous peut-être, et l’année du permis de construire n’y change rien.',
          'Le neuf a tout de même un avantage : il offre moins de cachettes dans les murs. L’insecte se rabat donc sur le mobilier. Commencez par ce qui a été assemblé avec une clé hexagonale, car chaque perçage laisse un tunnel de la bonne taille. Cadre de lit, tiroir coulissant, chevet, lattes emboîtées dans leur embout de plastique : tirez, tournez, éclairez.',
          'Regardez ensuite les points de contact avec l’immeuble. Une prise derrière l’oreiller, le passage d’un tuyau de chauffage, la gaine de l’entrée. Si des traces s’y concentrent alors que le lit reste propre, la piste mène peut-être chez un voisin, et il faut le dire au syndic sans attendre. Hors de ce cas, un traitement des punaises de lit en immeuble récent demande moins de vapeur dans les murs et plus de minutie sur les meubles. Notre article sur les [cachettes préférées de l’insecte](/blog/ou-se-cachent-les-punaises-de-lit) vous donnera un ordre de recherche complet.',
        ],
      },
      {
        t: 'Un studio pour un semestre : arriver, vérifier, repartir l’esprit tranquille',
        paras: [
          'Une école d’ingénieurs, un IUT, des bureaux : Carré Sénart attire des gens qui restent quatre mois, six mois, le temps d’un stage ou d’une mission. Ils dorment dans un lit qu’ils n’ont pas choisi. Le bon moment pour le contrôler dure un quart d’heure, juste après avoir reçu le badge et **avant d’ouvrir la valise**. Posez-la dans la douche, porte fermée, et occupez-vous du couchage.',
          'Soulevez le matelas par la tête, puis par les pieds. Passez la lumière le long du galon, dans les plis du soufflet, sur l’arête du sommier. Trois clichés bien cadrés, envoyés par message au gestionnaire dans l’heure, datent l’état des lieux mieux qu’un souvenir. Si tout est net, tant mieux : vous aurez un point de comparaison en cas de doute au printemps. Si une tache vous gêne, demandez une autre chambre avant de déballer, plutôt qu’un traitement des punaises de lit au beau milieu de votre stage.',
          'Au départ, le trajet s’inverse et la prudence aussi. Vous rentrez peut-être chez vos parents, dans une chambre où personne n’a été piqué. Lavez à 60 °C ce qui le supporte, dès l’arrivée, sans étape sur le lit. Les pièces fragiles attendent en sac fermé. Pour le reste, le [guide du linge](/blog/traiter-vetements-punaises-de-lit) vous dit quel vêtement passe où.',
        ],
      },
      {
        t: 'Premier achat à deux : quand deux appartements se versent dans un seul',
        paras: [
          'Imaginons un couple qui quitte deux locations pour un trois-pièces à la Pépinière. Deux canapés, trois sommiers, une cave entière de cartons. L’un des deux a eu « des boutons bizarres » l’hiver dernier, puis plus rien. Ce détail, lâché en riant le jour du camion, mérite cinq minutes de sérieux. Un adulte peut jeûner plusieurs mois ; quelques semaines de peau intacte ne valent pas quittance.',
          'Avant de réunir les meubles, contrôlez ceux de chaque logement **là où ils se trouvent encore**. Gardez le lit qui n’a jamais posé question. L’autre passe à l’inspection, latte après latte, avant de monter dans le camion, et non après. Vous saurez ainsi d’où vient le problème s’il y en a un, au lieu de le découvrir à deux dans un appartement tout juste repeint.',
          'Le tri a une vertu inattendue : il évite les chargements inutiles. Un sommier tapissé fatigué, dont le dessous est agrafé sur toute sa longueur, se vérifie mal. S’il doit être jeté pour une autre raison, emballez-le sous film avant de le sortir. En revanche, ne vous débarrassez pas d’un bon matelas par peur : [faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas) détaille les cas, rares, où cela se justifie.',
        ],
      },
      {
        t: 'Soirées pyjama, week-ends chez les cousins : la tournée des petits lits',
        paras: [
          'Avec 3 250 enfants de moins de 15 ans, Lieusaint est une ville d’anniversaires et de matelas gonflables. Un duvet prêté, un oreiller oublié, un sac roulé en boule au pied du lit superposé : le lendemain, plus personne ne sait à qui appartient quoi. Donnez à votre enfant **un sac dédié aux nuits dehors**, et un seul. Il revient, il se vide au-dessus du tambour, il retourne au crochet.',
          'Côté invités, la méthode est la même en miroir. Leurs affaires restent dans l’entrée ou sur une chaise, pas sur les lits. Après leur départ, secouez le duvet au-dessus d’un drap clair et regardez ce qui tombe. Il ne s’agit pas de soupçonner les copains : une punaise ne dit rien de la tenue d’une maison, et la famille d’en face peut l’avoir rapportée d’un hôtel très correct.',
          'Si un enfant se gratte, retenez l’ordre des événements plutôt que le nombre de boutons. Quel lit ? Quel matin ? Quelle nuit précédente ailleurs ? Notez-le sur le calendrier de la cuisine, avec le prénom de l’enfant et le lieu de la nuit. Les moustiques, les puces et les acariens ont leurs propres habitudes, et notre [comparatif punaise, puce, moustique](/blog/piqures-punaise-puce-ou-moustique-difference) vous aidera à ne pas accuser le mauvais coupable.',
        ],
      },
      {
        t: 'Quarante minutes de RER D : ce que le trajet peut faire, ce qu’il ne fait pas',
        paras: [
          'Lieusaint-Moissy, Gare de Lyon, et retour : le sac à dos voyage plus que son propriétaire ne dort. On l’accuse donc de tout. Remettons les choses dans l’ordre. Une rame n’offre ni nuit ni dormeur immobile ; elle n’est pas un lieu où l’insecte s’installe. Le risque tient au **contact entre deux affaires**, la vôtre et celle d’une personne qui vit avec une infestation sans le savoir.',
          'Inutile, dès lors, de désinfecter votre manteau chaque soir. Une présence de quelques heures dans un wagon n’a rien à voir avec dix nuits dans un lit infesté. Trouvez seulement à ce manteau une place fixe, loin des chambres : patère de l’entrée, dossier d’une chaise de cuisine. Le sac d’ordinateur ne monte pas sur la couette, même cinq minutes, même pour répondre à un dernier message. Une housse de rechange à laver à 60 °C règle le cas du coussin de voyage.',
          'Un déplacement professionnel avec nuitée change la donne, parce qu’il y a eu un lit. À votre retour, la valise s’ouvre sur du carrelage, le linge part directement à la machine et la coque reçoit un coup de lampe dans les angles et le long des roulettes. Si vous travaillez dans un open space où l’on parle de piqûres, lisez aussi [punaises de lit au travail](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'Dans les lotissements : l’étage, les combles et la fausse bonne idée du canapé',
        paras: [
          'Servigny, Villepècle, Varatre : des maisons où chacun a sa chambre, plus une pièce sans nom précis. On y pose le lit d’appoint, la planche à repasser, l’ordinateur du télétravail. C’est la pièce que l’on oublie de citer au téléphone. Mentionnez-la, même si elle sert deux fois par an et que son lit reste plié le reste du temps. Une grand-mère y a dormi en octobre ? Un cousin en août ? Voilà deux informations plus précieuses que la superficie.',
          'Quand un des parents est piqué, il migre vers le salon « pour être tranquille ». **C’est la fausse bonne idée par excellence.** L’insecte cherche le dormeur ; il finira par descendre l’escalier ou se laissera transporter dans le plaid. Restez à l’étage. La même logique vaut pour les combles : un matelas monté sous les tuiles n’est pas traité, il est seulement hors de vue, et l’on perd la trace du foyer.',
          'Pour une maison, le traitement des punaises de lit se décide après avoir lu l’étage entier. Une chambre peut être infestée et sa voisine intacte, alors que deux mètres de palier les séparent. Nous traitons ce qui doit l’être, nous expliquons ce que nous laissons, et le devis porte la liste des pièces. Le reste se contrôle au second passage.',
        ],
      },
      {
        t: 'Vivre seul et douter : trois soirs pour en avoir le cœur net',
        paras: [
          'Lieusaint compte 2 004 ménages d’une seule personne, contre 1 237 en 2012. Quand personne d’autre ne partage le lit, il n’y a pas de second avis au petit déjeuner. Alors on hésite, on lit trop de forums, on change de lessive. Donnez-vous une méthode courte. **Premier soir** : drap blanc, inspection des quatre coins du matelas. **Deuxième soir** : la tête de lit et les prises. **Troisième soir** : le canapé.',
          'Chaque matin, une photo du drap, à la même heure et sous le même éclairage. Un point noir apparu entre deux images se repère immédiatement, alors que la mémoire triche. Si vous trouvez un insecte, enfermez-le dans un petit bocal ou sous un ruban adhésif transparent : la confirmation se fait sur cliché, sans déplacement inutile.',
          'Et si les trois soirs ne donnent rien ? Le doute peut subsister, surtout après un séjour chez quelqu’un de touché. Une détection canine est possible sur devis. Elle sert à localiser une activité que l’œil ne voit pas encore, ce qui évite de traiter à l’aveugle. Voyez [comment savoir si l’on a des punaises de lit](/blog/comment-savoir-si-on-a-des-punaises-de-lit) avant de vous décider.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Lieusaint : un traitement des punaises de lit raconté pour une colocation de trois',
    intro: 'Exemple type : un T4 loué par trois étudiants à deux pas de Carré Sénart. Une seule chambre a donné l’alerte, mais le canapé est à tout le monde.',
    etapes: [
      { t: 'Dimanche soir, la photo', x: 'L’un des trois trouve un insecte sous son matelas et nous l’envoie. Nous répondons par une question que l’on n’attend pas : qui s’est endormi sur le canapé ce mois-ci ?' },
      { t: 'Le chiffrage et le bailleur', x: 'Le devis arrive par écrit. Les locataires le joignent au courrier destiné au propriétaire, avec les images et la date des premières piqûres.' },
      { t: 'La veille au soir', x: 'Chacun lave ses draps à 60 °C et ferme ses sacs dans sa propre chambre. Rien ne traverse le couloir. Les bureaux sont dégagés, les câbles restent branchés.' },
      { t: 'Le premier passage', x: 'Trois chambres et le salon sont inspectés. Une seule chambre et le canapé sont touchés : froid sur les textiles, vapeur sur le cadre et les plinthes.' },
      { t: 'Le retour, 10 à 15 jours après', x: 'Les œufs épargnés par leur cachette ont eu le temps d’éclore. Le technicien reprend les mêmes points et contrôle de nouveau les chambres saines.' },
      { t: 'Jusqu’à l’été suivant', x: 'L’attestation va dans le dossier du logement. Si un colocataire change, le nouveau venu la lit, et la garantie d’un an continue de courir sur les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Choisir son entreprise contre les punaises de lit à Lieusaint : six preuves à demander',
    intro: 'Une promesse s’envole, un papier reste. Voici ce que toute société de désinsectisation devrait pouvoir vous montrer ou vous écrire avant de sonner chez vous.',
    criteres: [
      { t: 'Un tarif par écrit', x: 'Chez nous, un studio ou un T1 démarre à **290 € TTC**. Pour un T4 ou une maison, le devis est gratuit et vous le lisez avant tout déplacement.' },
      { t: 'Deux visites sur la même ligne', x: 'Une seule intervention laisse passer l’éclosion. Vérifiez que la seconde, 10 à 15 jours plus tard, ne fait pas l’objet d’un supplément.' },
      { t: 'La carte Certibiocide', x: 'Elle est exigée pour employer un insecticide professionnel. Demandez à la voir le jour du rendez-vous : c’est une question normale, et la réponse prend trois secondes.' },
      { t: 'Un « pourquoi » pour chaque méthode', x: 'Le froid pour un canapé de studio, la vapeur pour un parquet, un produit dans les fentes d’une colonie ancienne : l’exterminateur doit relier son choix à votre logement.' },
      { t: 'Une liste de préparation lisible', x: 'Une page, des gestes classés, rien d’héroïque. Si l’on vous demande de vider entièrement un T5 en une nuit, faites préciser ce qui est vraiment nécessaire.' },
      { t: 'La garantie et l’attestation', x: 'Durée, pièces couvertes, date : un an dans notre cas. Le document servira au bailleur, au futur colocataire ou au gestionnaire d’une résidence.' },
    ],
  },
  faq: [
    { q: 'Un appartement neuf à Lieusaint peut-il avoir des punaises de lit dès la première année ?', a: 'Oui. L’insecte ne naît pas dans les murs : il arrive avec une valise, un canapé d’occasion ou un visiteur. Un bâtiment récent lui laisse moins de fissures, ce qui concentre la recherche sur la literie et les meubles vissés. Faites le contrôle avant de monter les lits, puis une nouvelle fois après avoir reçu quelqu’un pour plusieurs nuits.' },
    { q: 'Je quitte une résidence meublée de Carré Sénart : que faire de mes bagages ?', a: 'Videz-les dès votre arrivée dans une pièce carrelée, jamais sur un lit. Le linge part à 60 °C, les textiles délicats au congélateur à −20 °C pendant 72 heures au moins s’ils y tiennent. Éclairez les coutures et les roulettes de la valise. Si vous avez vu des traces là-bas, signalez-les au gestionnaire : le prochain occupant vous en saura gré.' },
    { q: 'En colocation, faut-il traiter la chambre de celui qui n’a aucune piqûre ?', a: 'Pas forcément, mais il faut l’inspecter. Certaines personnes ne réagissent pas aux piqûres et leur lit peut être touché sans qu’elles le sachent. Le technicien contrôle donc toutes les chambres ainsi que le canapé commun, puis traite seulement ce qui présente des indices. Vous saurez quelles pièces figurent sur le devis et pourquoi.' },
    { q: 'Le matelas gonflable d’un invité peut-il transporter des punaises ?', a: 'Oui, surtout son sac et ses plis, où quelques insectes peuvent rester accrochés après une nuit dans un lieu infesté. Dépliez-le en pleine lumière avant de le gonfler, vérifiez les soudures et le compartiment de la pompe. Le duvet qui l’accompagne passe à la machine à 60 °C avant et après le séjour, si son étiquette le permet.' },
    { q: 'Peut-on faire traiter un logement de Lieusaint occupé seulement en semaine ?', a: 'Oui, nous intervenons 7j/7, y compris le soir, au même tarif. Choisissez deux dates à 10 ou 15 jours d’écart où quelqu’un peut ouvrir. Entre les deux, dormez-y normalement : un logement laissé vide n’affame pas l’insecte avant plusieurs mois. En cas d’urgence, appelez, nous cherchons un créneau compatible avec vos jours de présence.' },
    { q: 'Comment reconnaître une punaise de lit d’un petit insecte venu des champs ?', a: 'Regardez la forme et l’endroit. La punaise de lit est plate, brun-rouge, sans ailes, et se tient près du couchage. Un insecte trouvé au bord d’une fenêtre, capable de voler, appartient sans doute à une autre espèce. Envoyez-nous une photo nette avec une pièce de monnaie à côté : nous vous dirons si c’en est une, ce qui évite un traitement pour rien.' },
  ],
}
export default plus
