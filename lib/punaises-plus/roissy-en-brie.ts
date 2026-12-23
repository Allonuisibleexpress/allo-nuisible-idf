import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77390',
  signes: {
    titre: 'Roissy-en-Brie : comment reconnaître les punaises de lit chambre après chambre',
    intro: 'Une maison roisséenne compte plusieurs chambres, donc plusieurs suspects. Emportez ces six images d’une pièce à l’autre et comparez avant de conclure.',
    items: [
      'Un disque ovale à six pattes, brun, de 5 à 7 mm, qui file dès qu’on l’éclaire. Dans un pavillon, vérifiez le lit de la chambre d’**angle**, puis celui de la pièce voisine.',
      'Le premier stade mesure 1,5 mm et passe pour un grain de poussière. S’il se déplace, ce n’en est pas un : collez-le sous un ruban adhésif et photographiez.',
      'Une femelle en pond de 200 à 500 au cours de sa vie. Cherchez de minuscules capsules blanches dans la couture d’un matelas d’enfant ou sous le ruban d’un lit tapissier.',
      'De fines gouttes sèches, presque noires, groupées près des lattes. Les lits de **résidence** poussés contre une cloison en portent aussi sur le papier peint.',
      'Des boutons sur la peau découverte, au réveil, plusieurs matins de suite. Ils posent une question ; le sommier donne la réponse.',
      'Regroupées dans l’angle d’un caisson, les punaises laissent un décor reconnaissable de peaux et de taches. Ce point doit rester intact jusqu’à notre arrivée.',
    ],
  },
  chiffres: {
    titre: 'Roissy-en-Brie : le logement en chiffres, et ce qu’il change pour les punaises de lit',
    intro: 'On déménage peu, on vit au large, et une maison ou un appartement libre se fait rare. Cette stabilité protège d’un côté et endort la vigilance de l’autre.',
    lignes: [
      { i: 'Construction entre 1971 et 1990', v: '4 867, soit 57,1 %', x: 'Plus d’une résidence principale sur deux. Les lotissements ont pris la place des champs de blé, avec des plans qui se répètent d’une rue à l’autre.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '4 735, soit 54,7 %', x: 'Un foyer sur deux connaît sa rue par cœur. C’est un réseau d’alerte tout trouvé.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '669, soit 7,7 %', x: 'Peu d’arrivées : l’insecte entre ici par les séjours, les invités et les objets, davantage que par les emménagements.' },
      { i: 'Logements de cinq pièces ou plus', v: '3 291, soit 38,1 %', x: 'Trois ou quatre chambres à visiter. Un plan griffonné avant notre venue fait gagner un bon quart d’heure.' },
      { i: 'Maisons', v: '4 694, soit 52,5 %', x: 'L’équilibre se rapproche : les appartements sont passés de 3 355 en 2012 à 4 178.' },
      { i: 'Logements de deux pièces', v: '1 138, soit 13,2 %', x: 'Ils étaient 852 en 2012. Le premier logement des jeunes, ou le dernier déménagement de leurs parents.' },
      { i: 'Ancienneté moyenne en logement HLM', v: '14,4 ans', x: 'Des voisins de longue date, que l’on peut prévenir sans détour quand un appartement est touché.' },
      { i: 'Familles monoparentales', v: '1 335, soit 15,3 % des ménages', x: 'Une préparation courte, répartie sur deux soirs, vaut mieux qu’une liste interminable.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'Aucun', x: 'Les visiteurs dorment donc chez l’habitant : canapés-lits et chambres d’amis sont à surveiller en priorité.' },
    ],
    note: 'Sources : Insee, recensement 2023, et capacité hôtelière au 1er janvier 2026. Aucune de ces statistiques ne dit combien de logements abritent l’insecte. Les études disponibles sont résumées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Pavillon, résidence, maison du bourg : le traitement des punaises de lit à Roissy-en-Brie',
    intro: 'Six configurations types, avec leur zone sensible et notre approche. Rien n’est figé : l’inspection peut déplacer le curseur d’une ligne à l’autre.',
    lignes: [
      { l: 'Pavillon de lotissement à étage', risque: 'Palier desservant toutes les chambres', methode: '**Froid** sur les lits, vapeur sur le palier et les seuils', preparer: 'Dessiner l’étage, situer chaque couchage' },
      { l: 'Appartement de la Renardière', risque: 'Chambres empilées d’un étage à l’autre, gaines', methode: 'Protocole **mixte**, logements voisins contrôlés', preparer: 'Informer le bailleur, réunir photos et dates' },
      { l: 'Maison de village près de Saint-Germain', risque: 'Plancher ancien, lit en bois, vieilles portes', methode: '**Vapeur sèche** sur les bois, sans ponçage', preparer: 'Signaler les vernis et peintures fragiles' },
      { l: 'Salon équipé en salle de cinéma', risque: 'Fauteuils inclinables, tapis épais, rideaux', methode: 'Neige carbonique dans les mécanismes et les plis', preparer: 'Laisser les fauteuils inclinés, débrancher les moteurs' },
      { l: 'Deux-pièces proche du RER E', risque: 'Lit, penderie, canapé du même mur', methode: 'Cryogénie, suivie d’un contrôle de la cloison', preparer: 'Décaler lit et canapé de vingt centimètres' },
      { l: 'Chambre d’amis occupée plusieurs fois par an', risque: 'Matelas roulé, couette de réserve', methode: 'Traitement de la pièce, visite des chambres voisines', preparer: 'Retrouver les dates des derniers séjours' },
    ],
    fin: 'Envoyez-nous votre plan griffonné et deux photos : la bonne ligne se dessine toute seule. Si vous préférez une méthode sans produit, lisez d’abord ce que permet un [traitement sans insecticide](/blog/punaises-de-lit-sans-insecticide), puis parlons-en ensemble.',
  },
  guide: {
    titre: 'Punaises de lit à Roissy-en-Brie : le guide d’une ville en clairière',
    intro: 'Deux forêts autour, des lotissements au milieu, un château devenu mairie. On vit ici un peu à l’abri, mais l’insecte arrive par la porte, dans nos bagages. Voici comment l’accueillir fraîchement.',
    blocs: [
      {
        t: 'L’autre Roissy, celui des avions, et la valise qui en revient',
        paras: [
          'Combien de fois avez-vous dû préciser « en Brie, pas l’aéroport » ? La confusion prête à sourire, elle a pourtant un fond de vérité : c’est de l’autre Roissy que reviennent vos valises. Dix jours de vacances, trois hôtels, un vol de nuit. La fatigue pousse à tout monter dans la chambre. **Arrêtez la valise au rez-de-chaussée.**',
          'Un carrelage, une buanderie, une salle d’eau : n’importe quel sol lisse convient. Videz-la d’un côté, contrôlez-la de l’autre. Le linge propre qui a voyagé suit le même chemin que le linge porté, à 60 °C. Restent les objets : trousse, livre, chaussures, souvenirs en tissu. Ils se regardent à la lampe avant de rejoindre leur place, et un petit textile délicat peut passer 72 heures au moins à −20 °C.',
          'Notez enfin la date du retour sur le calendrier de la cuisine. Entre 21 et 27 °C, il faut à peu près un mois à un œuf pour donner un adulte : ce repère vous indique jusqu’à quand rester attentif. Un coup d’œil au lit en changeant les draps, rien de plus. Pour les cas particuliers, comme un vol retardé ou une nuit de transit, notre fiche [que faire après l’hôtel](/blog/punaises-de-lit-hotel-que-faire) complète la routine.',
        ],
      },
      {
        t: 'Séance du soir dans le salon : le fauteuil dont on ne se méfie pas',
        paras: [
          'Un grand industriel du cinéma recevait jadis des vedettes au château de Roissy, devenu l’hôtel de ville. Les séances se passent désormais dans les salons, sur des fauteuils profonds où l’on s’endort avant le générique. Or l’insecte ne lit pas les étiquettes. Un canapé où **quelqu’un dort chaque soir** compte, pour lui, comme un lit.',
          'Si vous avez des piqûres et que la chambre semble nette, descendez. Retirez les coussins, ouvrez les fermetures éclair, inclinez les dossiers. Éclairez les rails, la jupe de tissu, l’espace entre l’assise et l’accoudoir où s’accumulent les télécommandes. Le plaid mérite sa machine à 60 °C. Le tapis épais sous les pieds se soulève et se regarde par-dessous.',
          'Et la vraie salle, celle où l’on achète du pop-corn ? La question revient à chaque article alarmant. Une salle voit passer des spectateurs qui changent à chaque séance et qui, si le film est bon, restent éveillés ; votre salon, lui, reçoit chaque soir la même personne immobile. Gardez votre manteau sur vos genoux si cela vous rassure, puis portez votre attention là où elle sert. Nous avons détaillé ce sujet dans [punaises de lit au cinéma](/blog/punaises-de-lit-cinema).',
        ],
      },
      {
        t: 'À la Renardière : la mémoire des anciens, atout de l’immeuble',
        paras: [
          'Le grand ensemble de la Renardière est né pendant les années où la ville grandissait à toute allure. Certains locataires y habitent depuis si longtemps qu’ils pourraient en dessiner les colonnes les yeux fermés. **Interrogez-les.** Ils savent quel appartement a été rénové, quelle gaine a été ouverte, quel logement est resté vide un hiver.',
          'Ces souvenirs orientent une inspection mieux qu’un organigramme. Un technicien qui apprend qu’un coffrage relie les salles de bains du deuxième et du troisième va le regarder en premier. Notez ces indications, ajoutez vos photos et transmettez l’ensemble au bailleur. Il dispose de la liste des occupants, vous avez celle des habitudes. Mises ensemble, elles donnent une vue complète.',
          'Le jour prévu, laissez les paliers libres : ni poussette, ni sac, ni meuble en attente. Les logements touchés sont traités, ceux d’à côté contrôlés, et l’on revient dans la même configuration dix à quinze jours plus tard. Si votre voisine du dessus ne comprend pas pourquoi l’on veut entrer chez elle alors qu’elle n’a rien vu, proposez-lui d’assister à la visite chez vous. Voir la lampe suivre une plinthe suffit généralement à convaincre.',
        ],
      },
      {
        t: 'Le trajet du linge dans une maison à étage',
        paras: [
          'Une chaussette descend, une serviette monte, un drap attend sur la rampe. Dans une maison, le linge est l’objet qui voyage le plus, et personne ne surveille ses itinéraires. Quand une chambre est touchée, dessinez **un sens unique** : de la chambre au sac, du sac à la machine, de la machine à un contenant propre.',
          'Le sac se ferme dans la chambre, pas sur le palier. On le porte, on ne le traîne pas. Arrivé en bas, on vide tout dans le tambour d’un seul geste, à 60 °C, et le sac suit s’il est lavable. S’il est en plastique, il se noue vide et part à la poubelle. Le linge propre ne remonte pas dans la chambre touchée : il attend dans une housse fermée, au salon ou dans le couloir du bas, jusqu’au second passage.',
          'Vous n’avez pas à laver toute la maison. Ce qui dort dans une armoire éloignée du lit peut rester en place, en attendant l’avis du technicien. Occupez-vous d’abord de la literie, des pyjamas, des vêtements posés sur une chaise et des rideaux qui frôlent le sommier. Cette sobriété économise vos forces, la machine et l’eau chaude. Les matières qui craignent la chaleur ont leur mode d’emploi dans l’article sur le [traitement des vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Accueillir un correspondant, un filleul, un cousin de passage',
        paras: [
          'Pas un seul hôtel dans la commune : à Roissy, on reçoit chez soi. Un collégien étranger pour une semaine, un neveu en stage, une amie entre deux logements. La chambre d’amis devient une petite gare, avec ses arrivées et ses départs. Autant l’équiper pour cela, une bonne fois, **comme le ferait un hôtelier consciencieux**.',
          'Un lit simple aux lattes visibles, un matelas sous housse claire, une chaise pour la valise, une patère derrière la porte. Rien sous le lit. Aucun rideau qui traîne. Cette sobriété donne une chambre accueillante et lisible : si quelque chose apparaît, vous le verrez dès le premier changement de draps. Glissez deux grands sacs dans le placard, ils serviront au linge de votre invité.',
          'À son départ, prenez dix minutes avant de refermer la porte. Le drap de dessous s’examine à la fenêtre, les quatre coins du matelas à la lampe. Si l’invité vous a parlé de démangeaisons, n’attendez pas le suivant : photographiez, écrivez-nous. Et inversement, si vous découvrez des punaises après son passage, prévenez-le avec tact. Il pourra contrôler ses affaires et éviter d’en laisser chez quelqu’un d’autre.',
        ],
      },
      {
        t: 'Une rue de pavillons, vingt jardins et une rumeur',
        paras: [
          'Les plans se ressemblent, les haies ont la même hauteur, et tout se sait. Une camionnette stationnée le mardi devient, le mercredi, l’objet de trois versions. Si cette idée vous retient d’appeler, retenez deux choses : notre véhicule peut être discret, sur demande, et **vous avez le droit de ne rien expliquer**.',
          'Dans des maisons séparées, l’insecte ne traverse pas la pelouse pour rendre visite au voisin. Il se déplace avec les personnes et les objets. Cherchez donc du côté des échanges : le lit d’appoint emprunté pour un baptême, la poussette qui a fait trois familles, la soirée où les enfants ont dormi en face. Seuls ces voisins-là gagnent à être prévenus.',
          'Si vos maisons partagent un mur, la situation change un peu. Une infestation ancienne peut justifier un regard de l’autre côté. Présentez-le comme un service : « Le technicien est là mardi, voulez-vous qu’il jette un œil chez vous ? » L’offre se refuse sans vexer et s’accepte sans rougir. Et si c’est votre voisin qui vous l’annonce, remerciez-le. Il vient de vous donner une longueur d’avance, celle qui permet de traiter une chambre plutôt qu’un étage.',
        ],
      },
      {
        t: 'Un logement se libère : visiter vite, regarder quand même',
        paras: [
          'L’Insee ne recense que 247 logements vacants à Roissy-en-Brie. Quand une annonce paraît, on accourt, on se tient droit devant l’agence, on n’ose pas soulever un matelas de peur de perdre la place. Vous pouvez pourtant observer sans bruit. En entrant dans une chambre, regardez **le bas des murs et l’angle du lit** pendant que l’on vous parle de l’exposition.',
          'Trois indices se repèrent debout : des points sombres alignés au-dessus d’une plinthe, un lit placé au milieu de la pièce sans raison apparente, une odeur de bombe insecticide mal dissipée. Aucun ne constitue une preuve. Chacun autorise une question posée avec le sourire : « Le logement a-t-il été traité récemment ? » Une réponse franche vaut mieux qu’un silence, et une attestation vaut mieux que les deux.',
          'Le vrai contrôle se fait à la remise des clés, avec du temps et une lampe. Si vous trouvez quelque chose ce jour-là, notez-le sur l’état des lieux et prévenez le propriétaire avant d’apporter vos meubles. Le bailleur doit vous remettre un logement exempt de nuisibles. Traiter une chambre nue, c’est l’affaire de deux visites ; traiter la même chambre remplie de cartons demande bien davantage d’efforts à tout le monde.',
        ],
      },
      {
        t: 'Refaire la chambre, oui, mais après',
        paras: [
          'Quand on a mal dormi pendant un mois, on veut tout changer : arracher la moquette, repeindre, commander un lit neuf. Ce besoin est sain, son calendrier l’est moins. Des travaux entrepris au mauvais moment dérangent la colonie et la poussent vers les pièces voisines. Gardez vos nuanciers, **notez vos envies**, et attendez la fin du traitement des punaises de lit.',
          'Une fois le second passage effectué et quelques semaines calmes écoulées, la voie est libre. Profitez de la rénovation pour rendre la pièce facile à surveiller. Des plinthes jointives, des prises bien fixées, un papier peint qui ne se décolle pas : chaque fente supprimée simplifie la suite. Un lit sur pieds, dégagé du mur, se contrôle en trente secondes. Un mur clair derrière la tête de lit montre la moindre tache.',
          'Et gardez un souvenir utile de l’épisode : la date du traitement des punaises de lit au dos de la porte du placard, l’attestation dans le dossier de la maison. Si vous vendez un jour, ces papiers parleront pour vous. Si un doute revient, la garantie d’un an s’applique aux pièces traitées. Pour choisir une protection de matelas adaptée, voyez notre page sur la [housse anti-punaises](/blog/housse-anti-punaises-de-lit).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement des punaises de lit à Roissy-en-Brie raconté jour par jour (exemple type)',
    intro: 'Imaginons un pavillon à étage, deux parents, deux collégiens, et un retour de vacances suivi de piqûres dans la chambre des parents.',
    etapes: [
      { t: 'Samedi matin, on regarde', x: 'Matelas relevé, lampe en main. Vous trouvez trois taches et une peau vide, vous les photographiez et vous nous les envoyez avec le nombre de chambres.' },
      { t: 'Le même week-end, on décide', x: 'Un devis gratuit vous parvient par écrit. Il nomme la chambre à traiter, prévoit le contrôle des trois autres pièces de nuit et indique les deux passages.' },
      { t: 'Avant la visite, on range peu', x: 'Literie à 60 °C, sens unique pour le linge, abords du lit dégagés. Les collégiens vident le sol de leur chambre, ce qui constitue en soi un événement.' },
      { t: 'Le jour venu, on traite', x: 'Le technicien inspecte les couchages, passe le lit et les chevets au froid, les plinthes et le seuil à la vapeur. Un insecticide n’est ajouté que si le foyer est ancien.' },
      { t: 'Deux semaines s’écoulent', x: 'Vous dormez dans votre lit et notez ce que vous voyez. Entre le dixième et le quinzième jour, nous repassons pour atteindre ce qui a éclos.' },
      { t: 'Et l’année suivante', x: 'La garantie court pendant douze mois sur la chambre traitée. À la prochaine valise, l’arrêt au rez-de-chaussée est devenu un réflexe de famille.' },
    ],
  },
  choisir: {
    titre: 'Avant de confier vos punaises de lit à une entreprise à Roissy-en-Brie : six points à éclaircir',
    intro: 'Vous choisissez quelqu’un qui entrera deux fois dans votre chambre. Ces questions prennent moins de temps que de lire les avis.',
    criteres: [
      { t: 'Sait-elle dire non ?', x: 'Si la photo montre un autre insecte, la bonne réponse est de ne pas intervenir pour des punaises. Demandez une identification avant tout.' },
      { t: 'Combien, précisément ?', x: 'Un studio ou un T1 se traite chez nous dès **290 € TTC**. Pour un pavillon, le devis gratuit fixe le montant avant le déplacement.' },
      { t: 'Que comprend ce montant ?', x: 'Les deux passages, l’attestation, le contrôle des pièces voisines : faites énumérer ce qui est dedans, et ce qui n’y est pas.' },
      { t: 'Qui applique le traitement ?', x: 'Un exterminateur muni du **Certibiocide**. Le document se consulte en une minute, avant que la première valise de matériel soit ouverte.' },
      { t: 'Que faudra-t-il faire vous-même ?', x: 'Une société de désinsectisation claire remet une liste réaliste, adaptée à votre âge, à votre emploi du temps et à la taille du logement.' },
      { t: 'Que se passera-t-il ensuite ?', x: 'Garantie d’un an, écrite, sur les pièces traitées, avec un numéro direct. Demandez comment signaler un doute, et ce qui est vérifié alors.' },
    ],
  },
  faq: [
    { q: 'Doit-on annuler l’accueil d’un correspondant si l’on a des punaises ?', a: 'Oui, mieux vaut reporter ou trouver une autre famille d’accueil jusqu’au second passage. S’il y a urgence, parce que l’avion atterrit dans trois jours, appelez-nous. Prévenez l’établissement avec simplicité : un problème domestique en cours de traitement. Si le séjour a déjà commencé, isolez la valise du jeune, lavez son linge à 60 °C et informez ses parents, afin qu’ils contrôlent ses affaires au retour.' },
    { q: 'Un fauteuil électrique peut-il être traité contre les punaises ?', a: 'Oui, la neige carbonique ne mouille pas et convient aux mécanismes, à condition que l’appareil soit débranché. Laissez-le en position inclinée pour que les plis et les rails soient accessibles. Envoyez-nous une photo du dessous avant la visite. Si le fauteuil est récent ou loué, signalez-le également, nous en tiendrons compte.' },
    { q: 'Les livres d’une boîte à livres transportent-ils des punaises ?', a: 'Le risque est faible, car ces ouvrages ne passent pas leurs nuits près d’un dormeur. Feuilletez-les au grand jour, regardez la tranche et la reliure, puis profitez-en. La prudence concerne plutôt les livres gardés longtemps au chevet d’un lit infesté : ceux-là se rangent dans une caisse fermée et se montrent au technicien.' },
    { q: 'Combien de temps attendre avant de repeindre une chambre traitée ?', a: 'Attendez au minimum le second passage, puis plusieurs semaines sans trace nouvelle. Repeindre trop tôt masque les points noirs, qui sont nos meilleurs repères, et peut gêner un contrôle. Demandez l’avis du technicien lors de sa dernière visite. Quand tout est calme, profitez des travaux pour reboucher les fentes et refixer les plinthes.' },
    { q: 'Une maison isolée peut-elle être infestée par les voisins ?', a: 'Pas directement, puisqu’il n’y a ni mur commun ni gaine partagée. L’insecte arrive par un objet ou une personne : lit prêté, sac d’enfant, meuble donné. Demandez-vous ce qui est entré chez vous depuis deux mois. En maison mitoyenne, un contrôle du mur partagé reste utile lorsque l’infestation dure depuis longtemps.' },
    { q: 'Que faire si l’on découvre des punaises juste avant de partir en vacances ?', a: 'Envoyez-nous une photo le jour où vous les trouvez et précisez votre date de départ. Selon les délais, la première visite peut avoir lieu avant ou à votre retour. Dans tous les cas, partez avec du linge lavé à 60 °C et une valise contrôlée. La maison vide ne règle rien : l’insecte sait patienter.' },
  ],
}
export default plus
