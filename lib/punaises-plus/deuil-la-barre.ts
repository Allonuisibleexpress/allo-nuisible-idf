import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95197',
  signes: {
    titre: 'Deuil-la-Barre : l’alphabet des punaises de lit en six photos',
    intro: 'Un indice seul ne prouve pas grand-chose. Deux indices au même endroit commencent à parler. Regardez les images, puis cherchez-en au moins deux autour du même lit avant de conclure.',
    items: [
      'Elle marche vite sur le bois, mal sur le carrelage. Dans une maison étroite du **vieux bourg**, vérifiez le mur mitoyen à hauteur du matelas, puis le dos de la table de nuit.',
      'Jeune, elle a déjà besoin de sang pour grandir d’un stade à l’autre. On la repère sur une taie blanche, au petit jour, quand elle rentre moins vite que les adultes.',
      'Collés les uns aux autres dans un angle, à la manière de petits grains de riz trop cuits. Le dessous d’un **tiroir-lit** est un endroit où personne ne pense à les chercher.',
      'Un feutre qui aurait fui : c’est l’impression que donnent ces taches sur un sommier clair. Passez un coton mouillé, une trace récente rougit ou brunit.',
      'Une marque sur le visage d’un enfant, deux sur la main d’un adulte, aucune chez le troisième. Cette loterie est normale. Inspectez aussi le lit de celui qui n’a rien.',
      'Tous les âges, toutes les traces, dans le même repli. Si le couchage est celui d’une **chambre d’amis**, demandez-vous qui y a dormi au cours des derniers mois.',
    ],
  },
  chiffres: {
    titre: 'Deuil-la-Barre et ses logements : dix lignes pour comprendre le terrain des punaises de lit',
    intro: 'Plus de mille logements vides, des trois-pièces en plein essor, des maisons qui se transmettent : la commune est petite, mais ses situations sont contrastées. Chaque valeur est suivie de ce qu’elle change pour vous.',
    lignes: [
      { i: 'Logements vacants', v: '1 048, contre 694 en 2012', x: 'Près d’un sur dix. Quand le voisin de palier est un appartement vide, personne ne remarque rien et personne n’ouvre.' },
      { i: 'Trois-pièces', v: '3 057, contre 2 480 en 2012', x: 'Le type de logement qui a le plus progressé. Une chambre pour les parents, une pour les enfants, un couloir d’un mètre entre les deux.' },
      { i: 'Maisons', v: '4 008, soit 36,1 % du parc', x: 'Elles sont trois cents de plus qu’en 2012. Dans le bourg, elles se touchent ; sur le coteau, elles respirent.' },
      { i: 'Achevés entre 1919 et 1945', v: '1 151, soit 11,6 %', x: 'Escaliers tournants, planchers à clous, placards d’angle : des intérieurs charmants, lents à inspecter.' },
      { i: 'Achevés de 2006 à 2020', v: '1 606, soit 16,2 %', x: 'Un logement sur six est récent. Le mobilier y raconte plus de choses que les murs.' },
      { i: 'Propriétaires', v: '5 828 ménages, ancienneté moyenne 18,3 ans', x: 'Ils connaissent chaque latte de leur parquet, sauf celles qui se trouvent sous le lit.' },
      { i: 'Locataires', v: '3 990 ménages, soit 40,1 %', x: 'Leur part grandit depuis 2012. Leur durée moyenne d’occupation est de 9,6 ans, soit près de la moitié de celle des propriétaires.' },
      { i: 'Personnes logées gratuitement', v: '137 ménages', x: 'Un studio prêté à un fils, un rez-de-chaussée laissé à une tante. Qui prévient, qui paie ? Mieux vaut en parler avant.' },
      { i: 'Femmes vivant seules', v: '2 223 ménages, soit 22,3 %', x: 'Plus d’un foyer sur cinq. Demandez que le technicien vous appelle en arrivant et vous montre sa certification à la porte.' },
      { i: 'Hôtels au 1er janvier 2026', v: '0', x: 'À Noël ou pour un mariage, les invités dorment donc dans les familles : canapés dépliés, matelas empruntés, valises dans le couloir.' },
    ],
    note: 'Données Insee : recensement de 2023, hébergement touristique au 1er janvier 2026. Une statistique du logement n’est pas une statistique de l’infestation ; elle aide seulement à poser les bonnes questions. Le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) donne les résultats des études nationales.',
  },
  logements: {
    titre: 'Votre adresse à Deuil-la-Barre et le traitement des punaises de lit qui lui convient',
    intro: 'De la rue Haute aux Mortefontaines, les portes n’ont pas la même largeur ni les murs la même épaisseur. Voici six situations et la manière dont nous les abordons.',
    lignes: [
      { l: 'Maison mitoyenne rue Haute', risque: 'Mur commun, escalier tournant, chambre basse de plafond', methode: '**Vapeur sèche** au pied du mur et dans les marches', preparer: 'Laisser les gros meubles en place, ils passeraient mal l’escalier' },
      { l: 'Trois-pièces familial aux Mortefontaines', risque: 'Chambre partagée, couloir étroit, canapé du séjour', methode: 'Froid sur les trois couchages, vapeur en bas des murs', preparer: 'Dégager le couloir, regrouper les cartables' },
      { l: 'Pavillon du coteau avec grenier', risque: 'Chambre d’amis, malles, lit de grand-mère', methode: 'Vapeur et **neige carbonique**, du haut vers le bas', preparer: 'Descendre l’échelle du grenier, sans vider les malles' },
      { l: 'Résidence récente près d’une gare', risque: 'Tête de lit en tissu, placards sur mesure, voisin absent', methode: '**Cryogénie** ou protocole mixte selon l’ancienneté', preparer: 'Signaler au syndic le logement inoccupé' },
      { l: 'Logement prêté à un proche', risque: 'Meubles de plusieurs origines, literie de récupération', methode: 'Inspection de chaque meuble, traitement des seuls suspects', preparer: 'Décider qui reçoit le devis et qui ouvre la porte' },
      { l: 'Deux-pièces vacant, avant relocation', risque: 'Fissures, prises, placards muraux', methode: 'Vapeur dans les fentes, second passage avant l’entrée', preparer: 'Remettre l’électricité et l’eau pour la séance' },
    ],
    fin: 'Votre situation tient en une phrase, une photo et un étage. C’est assez pour un devis gratuit, avec un prix connu avant la visite. Les explications sur le calcul se trouvent dans les [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Deuil-la-Barre : huit chapitres de la vie de quartier',
    intro: 'Rien d’extraordinaire dans ce qui suit. Une école, un palier silencieux, un réveillon, un canapé trop large. C’est dans ces moments banals que l’on peut prendre de l’avance sur l’insecte.',
    blocs: [
      { t: 'Le palier où personne ne répond', paras: [
        'Vous avez sonné trois fois. L’appartement d’en face est vide depuis le printemps, la boîte aux lettres déborde. Deuil-la-Barre compte **1 048** logements vacants, et l’un d’eux se trouve peut-être derrière votre cloison. Quand on cherche l’origine d’une infestation, cette porte close devient un vrai sujet.',
        'Un logement inoccupé n’attire pas les punaises : il n’y a personne à piquer. Celles qui s’y trouvaient peuvent en revanche y jeûner plusieurs mois, puis explorer les passages vers un endroit habité. Le schéma inverse existe aussi. Après une séance chez vous, un vide non contrôlé juste à côté laisse une question en suspens.',
        'Demandez au syndic ou à la mairie comment joindre le propriétaire, sans entrer dans les détails sur votre voisinage. Un courrier neutre fait l’affaire : une présence a été signalée dans l’immeuble, une visite est prévue à telle date, merci de permettre l’accès. En attendant sa réponse, repérez les traversées communes, comme le tuyau de la salle de bains ou la gaine du tableau électrique. Nous les examinerons **de votre côté**, ce qui suffit parfois à savoir si quelque chose circule.',
      ] },
      { t: 'Maternelle, sieste et classe découverte', paras: [
        'La ville a sept écoles maternelles. Dans le dortoir, les couchettes s’alignent, chaque enfant retrouve son drap et son doudou. Une sieste d’une heure sur une couchette basse n’est pas la situation la plus propice à l’insecte. Les parents s’en inquiètent pourtant, surtout quand un mot arrive dans le cahier.',
        'Lisez ce mot calmement. S’il annonce une découverte dans un dortoir, récupérez le drap et la peluche le vendredi, lavez à 60 °C, rendez-les propres le lundi. Vérifiez une fois le lit de la maison, puis encore la semaine d’après. Rien de plus. Si c’est chez vous que l’insecte a été trouvé, prévenez la directrice en tête à tête. Elle a reçu des nouvelles bien plus graves, et elle saura quoi faire de celle-ci.',
        'Le séjour avec nuitées change l’échelle. Une semaine en montagne, c’est cinq ou six nuits dans un lit collectif et une valise ouverte au pied d’un autre enfant. Glissez deux grands sacs plastiques dans le bagage, un pour le propre, un pour le sale, et **montrez à votre enfant comment les fermer**. Au retour, la valise s’arrête avant les chambres. Ce tri préalable est plus efficace que n’importe quel spray acheté à la hâte.',
      ] },
      { t: 'Le canapé qui ne passe pas dans l’escalier', paras: [
        'Dans les maisons serrées de la rue Haute, les escaliers tournent court. Imaginons un canapé entré par la fenêtre en 2005, avec trois voisins et une corde. Le jour où l’on y trouve des punaises, la première idée est de s’en débarrasser. La deuxième est de se demander comment. C’est l’escalier qui, pour une fois, rend service.',
        'Car sortir un meuble infesté est la dernière chose à faire dans la précipitation. On le bascule, on le cogne, on le traîne sur les marches, et chaque secousse sème ce qu’il contient. Mieux vaut l’ouvrir là où il est. Décrochez le voile du dessous, écartez les coussins, retournez-le sur le dossier. La **neige carbonique**, à environ −78 °C, agit au contact des coutures ; la vapeur traite la carcasse de bois.',
        'Si le meuble est vraiment en fin de vie, attendez la seconde visite pour l’évacuer. Il sortira traité, emballé, étiqueté, et personne ne risquera de le récupérer pour meubler sa cave. Vous éviterez aussi l’erreur classique : acheter un canapé neuf un samedi et le poser à l’endroit exact où l’ancien laissait encore quelques hôtes dans la plinthe.',
      ] },
      { t: 'Réveillon : dix à table, six à coucher', paras: [
        'Sans hôtel dans la commune, les fêtes remplissent les maisons. On gonfle un matelas dans le bureau, on ouvre le convertible, on emprunte un lit pliant à la voisine. À minuit, les manteaux forment une montagne sur le lit des parents. Le lendemain, tout le monde repart avec une écharpe qui n’est pas la sienne.',
        'Un peu de méthode ne gâche pas la soirée. Préparez un portant ou une tringle dans l’entrée. Donnez à chaque famille un coin pour ses valises, sur une bâche ou un carrelage, hors des chambres. Faites les lits la veille, à la lumière du jour : c’est le moment où l’on voit une tache sur un matelas que l’on n’avait pas déplié depuis un an.',
        'Au départ des invités, ne pliez pas le linge en vitesse pour récupérer le salon. Retirez les draps un par un, regardez les coutures du convertible, passez la lampe sous le lit pliant avant de le rendre. **Le matelas gonflable mérite aussi son contrôle**, surtout dans le revers floqué et la housse de rangement. Et si un cousin vous annonce en janvier qu’il a des punaises chez lui, ne paniquez pas : vous savez exactement quel couchage inspecter.',
      ] },
      { t: 'Prêter un toit à un proche, sans contrat mais pas sans règles', paras: [
        'Le studio du bas est occupé par votre fils depuis deux ans. Il ne paie pas de loyer, il tond la pelouse. L’Insee recense **137** ménages logés gratuitement à Deuil-la-Barre, et vous vous reconnaissez dans cette ligne. Tout va bien jusqu’au jour où il parle de boutons, et où chacun attend que l’autre prenne le téléphone.',
        'Écrivez une demi-page, même entre gens qui s’aiment. Qui prévient en cas de problème, qui choisit l’entreprise, comment on partage la dépense. Ces trois lignes évitent un mois d’hésitation. Ajoutez une visite du studio une fois l’an, annoncée, avec une lampe et du café. Un jeune homme de vingt-quatre ans n’inspecte pas son sommier de lui-même, c’est une loi de la physique.',
        'Attention aussi à ce que vous lui donnez. Le vieux matelas du premier, la table de nuit du grenier, les rideaux de l’ancienne maison : le logement prêté devient facilement le musée du mobilier familial. Triez avant de descendre. S’il faut un traitement des punaises de lit, nous regarderons les deux logements, car **un panier de linge commun** relie très bien deux étages.',
      ] },
      { t: 'Le groupe de messagerie du quartier', paras: [
        'Vous postez une photo floue à vingt-deux heures. À vingt-deux heures cinq, douze personnes vous ont répondu. L’une voit une puce, l’autre un cafard, une troisième conseille de brûler le matelas. Votre voisin de la Galathée jure par l’alcool ménager. À minuit, vous savez moins de choses qu’au départ et toute la rue connaît votre histoire.',
        'Gardez du groupe ce qu’il fait bien : signaler, prêter une lampe, trouver quelqu’un pour garder les enfants. Pour l’identification, il faut une image nette et une personne dont c’est le travail. Prenez l’insecte sur fond blanc, par-dessus, puis de côté, avec un objet pour la taille. **Ne vaporisez pas d’alcool ni d’essence** sur un lit : ces produits s’enflamment, et l’œuf, à l’abri dans une fente, s’en moque.',
        'Méfiez-vous également des [fumigènes](/blog/fumigene-punaises-de-lit) recommandés par un inconnu très sûr de lui. Ils chassent les adultes vers les pièces voisines et compliquent la visite suivante. Si quelqu’un du groupe découvre à son tour des traces, invitez-le à écrire en privé. Un message public qui cite une adresse blesse plus durablement qu’une piqûre, et il reste consultable des années après le dernier insecte. Pour comparer les insectes en famille, gardez plutôt notre article [acariens ou punaises de lit](/blog/acariens-ou-punaises-de-lit).',
      ] },
      { t: 'Tapis, moquettes et descentes de lit', paras: [
        'Le tapis berbère d’un voyage, la descente de lit cousue main, la moquette beige que l’on remplacera un jour. Au pied d’un couchage, ces surfaces douces servent de relais. L’insecte n’y habite pas volontairement, il s’arrête au bord, contre la barre de seuil ou sous la frange, là où l’aspirateur dérape.',
        'Relevez un angle et regardez l’envers. Sur une moquette tendue, décollez du bout des doigts la bordure proche du lit : si elle résiste, laissez-la, nous avons les outils pour vérifier. Un petit tapis se lave si son étiquette l’autorise. Un grand se roule **dans la chambre**, face vers l’intérieur, et se ferme dans une bâche ; il ne part ni au pressing ni au garage avant contrôle.',
        'Lors d’un traitement des punaises de lit, un sol lisse avance vite et un sol textile demande de la patience. Signalez la nature du revêtement au moment du devis, et l’éventuel parquet qui se cache dessous. Une fois le suivi achevé, laissez trente centimètres nus autour du lit. L’effet est net, le ménage plus rapide, et la prochaine inspection se fera d’un seul regard.',
      ] },
      { t: 'Quand la fatigue prend toute la place', paras: [
        'On dort mal, on s’énerve, on lave tout chaque soir. Les punaises ne transmettent pas de maladie connue, d’après l’Anses, mais elles usent les nerfs. Dans un couple, l’un voudrait déménager, l’autre trouve que l’on exagère. Les deux ont une part de raison et aucun ne dort.',
        'Répartissez les rôles. L’un s’occupe du linge, l’autre des échanges avec nous et avec le bailleur. Fixez une heure après laquelle on n’en parle plus. Arrêtez les fouilles nocturnes : une vérification le matin suffit. Et si les démangeaisons ou l’anxiété persistent, voyez votre médecin, ce que nous ne remplaçons pas. **Une date posée sur le calendrier** soulage déjà, parce qu’elle transforme une menace en rendez-vous. Notre article sur le [temps nécessaire pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser) vous aidera à savoir où vous en êtes.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Deuil-la-Barre : raconter un traitement type, du doute à l’attestation',
    intro: 'Cas type : une retraitée vit dans une maison du bourg, mitoyenne des deux côtés. Sa petite-fille a dormi là pendant les vacances d’automne et s’est réveillée avec quatre boutons.',
    etapes: [
      { t: 'Vérifier avant de s’inquiéter', x: 'La grand-mère retire les draps de la petite chambre et trouve deux points noirs sur le sommier. Sa fille prend la photo et nous l’envoie au 07 68 07 72 19.' },
      { t: 'Parler au téléphone', x: 'Nous rappelons la dame directement. Combien de lits, quel escalier, a-t-elle des soucis de mobilité ? Le devis gratuit part ensuite par courriel et par courrier si elle préfère le papier.' },
      { t: 'Préparer à deux', x: 'La fille vient un après-midi. Elles lavent les draps à 60 °C, ferment les sacs, libèrent la petite chambre. Les armoires de l’autre pièce restent closes.' },
      { t: 'Intervenir sans bousculer', x: 'Le technicien commence par la chambre d’amis, puis inspecte le grand lit et le mur commun. La maîtresse de maison est installée en bas, elle voit tout ce qui sort et tout ce qui reste.' },
      { t: 'Informer les voisins', x: 'Un mot glissé de part et d’autre propose un contrôle de leur mur. L’un accepte, l’autre dit n’avoir rien vu ; on note la réponse et la date.' },
      { t: 'Revenir et conclure', x: 'La seconde visite, 10 à 15 jours après, est déjà payée. Sans nouvelle trace, l’attestation est remise. La petite-fille pourra revenir, et la garantie d’un an veille.' },
    ],
  },
  choisir: {
    titre: 'Deuil-la-Barre : six réflexes avant de confier vos punaises de lit à une entreprise',
    intro: 'Vous allez laisser entrer quelqu’un dans la pièce la plus intime de la maison. Prenez le temps de ces vérifications, même en situation d’urgence.',
    criteres: [
      { t: 'Faites reformuler', x: 'Demandez à votre interlocuteur de résumer votre situation. S’il a retenu l’étage, les lits et la présence de l’enfant, vous partez du bon pied.' },
      { t: 'Relisez le prix à voix haute', x: 'Tout y est, ou non ? Notre devis indique une somme connue avant notre venue ; elle commence à **290 € TTC** pour un studio ou un T1, et les deux passages compris n’y ajoutent rien.' },
      { t: 'Demandez ce qui ne sera pas fait', x: 'Une société de désinsectisation franche vous dira quelles pièces elle ne traitera pas et pourquoi. Cette réponse en dit long sur le reste.' },
      { t: 'Vérifiez la personne, pas la camionnette', x: 'Le Certibiocide appartient au technicien. Un exterminateur vous le présente avant d’ouvrir sa mallette. Si vous préférez la discrétion, demandez un véhicule sans signe apparent.' },
      { t: 'Interrogez sur le froid et la vapeur', x: 'Où l’un, où l’autre, et dans quel cas un insecticide ? La réponse doit évoquer votre parquet, votre canapé et votre petit-fils, pas une brochure.' },
      { t: 'Gardez une trace de la garantie', x: 'Douze mois chez nous, sur papier, avec l’attestation. Rangez-la dans le dossier de la maison : elle intéressera un locataire, un notaire ou vos enfants.' },
    ],
  },
  faq: [
    { q: 'Comment faire contrôler un appartement voisin inoccupé ?', a: 'Passez par le syndic, qui connaît les coordonnées du propriétaire. Demandez un accès écrit pour une date précise, en même temps que votre propre visite. Si personne ne répond, conservez une copie du courrier. Nous examinons alors les passages communs depuis votre logement et nous surveillons ce mur lors du second passage.' },
    { q: 'L’école peut-elle refuser mon enfant parce que nous avons des punaises ?', a: 'Un enfant dont le logement est en cours de traitement peut suivre la classe : l’insecte ne vit pas sur lui. Prévenez la direction avec discrétion, évitez d’apporter des affaires de couchage de la maison et habillez-le de vêtements lavés. Pour une sieste, un drap propre transporté dans un sachet fermé suffit.' },
    { q: 'Peut-on emprunter un lit pliant pour les fêtes sans ramener des punaises ?', a: 'Oui, si vous l’ouvrez avant le jour J. Déployez-le dans l’entrée, regardez les coutures de la toile, les ressorts et les extrémités des tubes. Lavez ou remplacez la housse. Après usage, refaites le même examen avant de le rendre. Votre voisine appréciera, et vous saurez dans quel état il est reparti.' },
    { q: 'L’alcool ménager tue-t-il les punaises de lit ?', a: 'Il peut atteindre un insecte touché directement, mais il ne règle ni les œufs ni les cachettes, et il présente un vrai danger d’incendie sur une literie. Laissez-le à la salle de bains. Lavez les textiles à 60 °C, photographiez ce que vous voyez et faites établir un devis. Un bon traitement des punaises de lit vise toute la colonie, pas l’individu visible.' },
    { q: 'Un canapé infesté peut-il être déposé sur le trottoir ?', a: 'Pas sans précaution. Un meuble abandonné à découvert sera peut-être ramassé par quelqu’un qui ignore tout de son état. Attendez la fin du traitement, emballez-le hermétiquement et inscrivez « punaises » dessus, puis suivez les règles d’enlèvement des encombrants. Dans bien des cas, [le canapé](/blog/punaises-de-lit-canape) peut être traité et gardé.' },
    { q: 'Ma mère vit seule : pouvez-vous nous tenir au courant tous les deux ?', a: 'Oui, si elle est d’accord. Nous convenons d’un contact principal et d’un proche en copie pour le devis, les dates et l’attestation. Le jour de la visite, vous pouvez être présent ou joignable par téléphone. Elle garde la main sur les décisions ; vous l’aidez pour le linge, les sacs et la surveillance entre les deux passages.' },
  ],
}
export default plus
