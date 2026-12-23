import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92033',
  signes: {
    titre: 'Repérer des punaises de lit à Garches, y compris autour d’un fauteuil ou d’un lit électrique',
    intro: 'Dans une ville où l’on vieillit chez soi, la chambre n’est plus le seul endroit où l’on dort. Le fauteuil du salon, la méridienne et le lit à commande comptent tout autant. Voici ce que montrent les images et où le chercher.',
    items: [
      'Sa silhouette rappelle une petite pastille brune posée sur six pattes. Sur un **fauteuil releveur**, écartez l’assise du dossier et regardez le pli du fond avec une lampe.',
      'Elles sortent de l’œuf presque blanches et foncent à chaque mue. Un ruban adhésif pressé le long d’une couture en rapporte parfois une : collez-le sur une feuille et photographiez.',
      'L’œil les prend pour du sel. Dans un lit à lattes articulées, ils se logent à la base des embouts en caoutchouc, là où le bois reste brut.',
      'Des points serrés, brun sombre, qui traversent parfois le tissu. Regardez les accoudoirs par-dessous et l’envers du **protège-matelas**, plus parlant que le drap.',
      'Une peau âgée ou un traitement en cours peuvent atténuer la réaction. L’absence de bouton chez votre parent ne rassure donc pas, si son voisin de chambre se gratte.',
      'Coques vides, taches, insectes de toutes tailles : à ce stade, chaque objet posé près du lit est suspect. Laissez-le là et appelez, au lieu de ranger.',
    ],
  },
  chiffres: {
    titre: 'Garches selon l’Insee : de l’espace, de l’ancienneté et aucun hôtel, ce que les punaises de lit y gagnent',
    intro: 'La dernière ligne est la plus parlante. Sans hôtel sur la commune, celui qui vient vous voir dort chez vous ou dans une ville voisine. La chambre d’amis devient le lieu à surveiller.',
    lignes: [
      { i: 'Logements de cinq pièces ou plus', v: '2 193, soit 27,7 %', x: 'La catégorie la plus représentée. Des chambres en réserve, dont certaines ne voient un dormeur que trois fois par an.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '3 986, soit 50,3 %', x: 'Ils disposent en moyenne de 4,2 pièces, et de deux pièces par personne. La place invite à tout garder, literie comprise.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,6 ans', x: 'Presque deux décennies au même endroit : on connaît sa maison par cœur, et l’on ne la regarde plus.' },
      { i: 'Habitants de 80 ans ou plus', v: '1 418, soit 8,0 %', x: 'Ils étaient 1 099 en 2012. Aidants, soignants et voisins forment le premier réseau de surveillance.' },
      { i: 'Femmes vivant seules', v: '1 904, soit 23,9 % des ménages', x: 'Pensez à désigner quelqu’un qui sera présent le jour de la visite, si vous préférez ne pas être seule.' },
      { i: 'Locataires d’un logement HLM', v: '1 492, soit 18,8 %', x: 'Leur nombre a progressé depuis 2012, où l’on en comptait 927 : des installations récentes, à équiper parfois en urgence.' },
      { i: 'Familles monoparentales', v: '903, soit 11,4 % des ménages', x: 'Deux foyers pour un enfant, donc deux chambres à regarder quand il revient avec des boutons.' },
      { i: 'Logements achevés avant 1919', v: '661, soit 8,4 %', x: 'Une minorité du parc, mais la plus longue à inspecter : chaque marche et chaque lame compte.' },
      { i: 'Logements vacants', v: '624 en 2023', x: 'Une maison fermée depuis un décès ou un départ peut abriter des insectes qui attendent. Contrôlez-la avant d’y dormir.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun', x: 'Ni chambre d’hôtel, ni résidence de tourisme : vos visiteurs dorment sur votre canapé ou dans votre bureau.' },
    ],
    note: 'Recensement Insee de 2023, comparé à 2012 ; tourisme au 1er janvier 2026. Ce sont des données sur les logements garchois et leurs habitants. Elles n’indiquent pas combien de foyers sont touchés.',
  },
  logements: {
    titre: 'Punaises de lit à Garches : la méthode adaptée à chaque intérieur, du pavillon à la cité Poincaré',
    intro: 'Âge des occupants, mobilité, présence d’une aide la nuit : ces informations pèsent autant que la surface dans le choix du traitement.',
    lignes: [
      { l: 'Pavillon occupé par une seule personne', risque: 'Chambre utilisée, chambres fermées, fauteuil', methode: 'Inspection totale, traitement des couchages actifs', preparer: 'Dire quelles pièces ont servi depuis deux mois' },
      { l: 'Appartement avec lit électrique', risque: 'Moteur, barres, matelas à mémoire de forme', methode: '**Neige carbonique** sur le cadre, sans mouiller les commandes', preparer: 'Prévoir où installer la personne pendant la séance' },
      { l: 'Logement social récemment attribué', risque: 'Meubles donnés, matelas de provenance inconnue', methode: 'Froid sur les tissus, vapeur sur les cadres', preparer: 'Prévenir le bailleur, garder la liste des dons' },
      { l: 'Maison des lotissements anciens', risque: 'Escalier de bois, soupente, placard sous les marches', methode: '**Vapeur sèche**, lame après lame', preparer: 'Vider le placard sous l’escalier, sans le laver' },
      { l: 'Bureau transformé en chambre d’amis', risque: 'Convertible, bibliothèque, valises des visiteurs', methode: 'Protocole **mixte** si l’infestation est ancienne', preparer: 'Laisser le convertible ouvert' },
      { l: 'Maison inoccupée avant une vente', risque: 'Lits restés montés, tapis roulés', methode: 'Contrôle complet, détection canine sur devis', preparer: 'Rétablir l’électricité et le chauffage' },
    ],
    fin: 'Un T1 ou un studio commence à 290 € TTC, passage de contrôle compris. Pour un pavillon, envoyez une photo par chambre : le devis est gratuit et suit [ces règles de prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Garches : conseils pour recevoir, vieillir et soigner à la maison',
    intro: 'Beaux volumes, visiteurs de passage, présence de nuit au chevet d’un parent : ces sept fiches partent de la vie garchoise et vont droit à l’action.',
    blocs: [
      {
        t: 'Pas d’hôtel en ville : tenir sa chambre d’amis comme un petit établissement',
        paras: [
          'La commune ne compte aucun hôtel. La cousine de province, l’ami en transit, la belle-sœur venue pour une naissance posent donc leur sac chez vous. Un hôtelier inspecte ses lits entre deux clients ; un particulier change les draps et referme la porte. Empruntez-lui sa méthode : drap clair, matelas visible sur ses quatre côtés, table de chevet vide, et surtout un support pour la valise.',
          'Tenez une fiche au dos de la porte, avec trois colonnes : le nom du visiteur, les dates, le contrôle fait au départ. L’idée fait sourire, puis elle rend service. Quand des boutons apparaissent en mars, retrouver qui a dormi là en février **évite de soupçonner toute la famille**. Le contrôle lui-même dure le temps de défaire le lit, et l’on peut le confier à un petit-enfant doté de bons yeux.',
          'Si un visiteur vous signale une piqûre, ne l’installez pas dans la chambre voisine. Regardez le couchage avec lui, prenez vos photos, et proposez-lui de laver ses vêtements à 60 °C avant de repartir. Il protégera ainsi sa propre maison. Envoyez-nous les images le jour où vous les prenez : entre une tache de café et une déjection d’insecte, nous vous répondrons sans vous déplacer.',
        ],
      },
      {
        t: 'Deux pièces par personne : résister à l’envie de changer de chambre',
        paras: [
          'La maison est grande, les enfants sont partis, un lit fait vous attend de l’autre côté du palier. À la première nuit agitée, on y passe avec son oreiller. C’est le geste le plus spontané, et celui qui complique le plus la suite. En quelques nuits, l’insecte attiré par votre respiration trouve le nouveau lit, tandis que les œufs éclosent dans l’ancien.',
          'Restez dans la chambre d’origine et rendez-la plus difficile d’accès. Tirez le lit à vingt centimètres du mur, bordez la couette, ôtez le tapis de descente. Posez chaque pied dans une coupelle lisse si le lit s’y prête. Vous n’arrêterez pas l’infestation, vous la **garderez au même endroit**, ce qui réduit d’avance le travail à faire.',
          'Les chambres inoccupées demandent un simple état des lieux. Une porte fermée depuis des mois, un matelas nu, aucune trace : photographiez et refermez. Le technicien le vérifiera, mais il n’y aura probablement rien à traiter. C’est l’avantage des grandes maisons quand on agit tôt : une pièce sur six peut suffire, et le devis le reflète. À l’inverse, trois changements de lit en font trois à traiter.',
        ],
      },
      {
        t: 'Fauteuil roulant, béquilles, fatigue : adapter la préparation au corps',
        paras: [
          'Garches est connue pour la rééducation, et des habitants vivent avec un handicap, durable ou passager. Or les listes de consignes supposent toutes que l’on peut se baisser, porter, tirer un sommier. Dites-nous dès l’appel ce qui n’est pas possible. Nous ne vous demanderons pas de soulever un matelas pour prouver l’infestation : une photo prise par un proche ou un soignant suffit.',
          'Établissons ensuite les priorités. Le linge de lit et les vêtements de nuit doivent être lavés ; un service de linge à domicile ou un voisin peut s’en charger, sacs fermés à l’aller, sacs neufs au retour. Le reste se fait avec nous. **Le lit n’a pas à être déplacé la veille** : le technicien le bougera et le remettra à sa place, à la bonne hauteur, dans le bon sens.',
          'Le fauteuil roulant mérite un regard, surtout son coussin et la toile du dossier, car il accompagne la personne partout dans le logement. Une housse lavable à 60 °C simplifie la suite. Côté procédé, le froid et la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) évitent d’avoir à quitter l’appartement. Si un transfert est nécessaire, choisissez avec l’auxiliaire de vie l’heure qui dérange le moins les soins.',
        ],
      },
      {
        t: 'Une présence de nuit au chevet d’un parent',
        paras: [
          'Quand un père ou une mère ne peut plus rester seul le soir, quelqu’un dort dans la pièce d’à côté. Tantôt un enfant, tantôt une auxiliaire, parfois deux personnes qui alternent. Un lit d’appoint s’installe, une couverture reste pliée sur une chaise, un sac traverse la ville deux fois par jour. La vigilance doit porter sur ce petit campement autant que sur le lit du parent.',
          'Donnez à chaque veilleur son propre drap et sa propre taie, étiquetés, rangés à part. Prévoyez un casier fermé dans l’entrée pour les affaires personnelles. Le cahier de liaison, qui sert déjà aux repas et aux médicaments, peut accueillir une ligne de plus : « rien vu sur le lit », avec la date. **Écrire l’absence de trace** a de la valeur, car on saura quand la situation a changé.',
          'Si une punaise est découverte, prévenez tout le monde ensemble, y compris le service d’aide. Les intervenants se rendent chez d’autres personnes fragiles et doivent pouvoir protéger leurs affaires. Pas de reproche, pas de recherche du premier porteur. L’exemple d’une [personne âgée traitée à Ivry-sur-Seine](/blog/punaises-de-lit-ivry-sur-seine-personne-agee) montre jusqu’où une infestation peut aller autour d’un lit médicalisé.',
        ],
      },
      {
        t: 'S’équiper avec des dons sans meubler aussi l’insecte',
        paras: [
          'Le nombre de locataires HLM est passé de 927 à 1 492 en onze ans. Une nouvelle attribution, c’est un appartement vide et un budget serré. Les propositions affluent : une armoire par ici, un matelas par là, un canapé que l’on vient chercher le soir même. Acceptez avec plaisir ce qui se nettoie. Refusez poliment ce qui a servi de lit et dont personne ne connaît l’histoire.',
          'Faites de l’entrée une zone d’examen. Un drap clair au sol, une bonne lampe, un tournevis. Retirez les tiroirs, vissez, dévissez, regardez l’intérieur des angles. Un meuble en bois plein laisse voir ses secrets ; un sommier recouvert de tissu les garde. Si vous n’avez pas d’autre solution que ce sommier, appelez-nous **avant de le monter**, et non trois semaines plus tard.',
          'Conservez les noms et les dates des dons. Ce n’est pas pour réclamer quoi que ce soit, mais pour prévenir la personne si une trace apparaît : elle aussi est peut-être concernée. Enfin, signalez tout problème au bailleur dès le premier mois. Un logement remis à un nouveau locataire doit être exempt de nuisibles, et des photos prises à l’arrivée appuieront votre demande.',
        ],
      },
      {
        t: 'Le tiroir des solutions miracles',
        paras: [
          'Imaginons le placard d’un foyer touché depuis deux mois : un boîtier à ultrasons, deux aérosols entamés, un sachet de poudre, un flacon parfumé. Chacun a coûté peu, l’ensemble a coûté des semaines. Pendant que l’on essaie, les œufs éclosent en sept à quinze jours et la chambre voisine se peuple. Avant tout nouvel achat, demandez-vous ce que le produit fait aux **œufs**. La notice répond rarement.',
          'Quelques objets restent utiles, à leur juste place. Une [housse intégrale](/blog/housse-anti-punaises-de-lit) enferme ce qui se trouve dans le matelas et rend la surface lisible. Une lampe de poche puissante vaut mieux que trois sprays. Des coupelles sous les pieds du lit renseignent sur les passages. Aucun de ces accessoires ne remplace un traitement des punaises de lit, mais ils aident à mesurer l’avancée.',
          'Les poudres méritent une prudence particulière, surtout chez une personne qui respire mal ou près d’un jeune enfant : soulevées par un courant d’air, elles finissent dans les bronches. Lisez notre page sur la [terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit) avant d’en étaler. Et n’appliquez rien dans les jours qui précèdent notre visite, afin que le technicien observe la situation telle qu’elle est.',
        ],
      },
      {
        t: 'Partir trois semaines pour affamer la colonie : une fausse bonne idée',
        paras: [
          'Le raisonnement paraît solide : sans dormeur, plus de repas. On ferme les volets, on part chez sa sœur, on revient confiant. Mais une punaise adulte peut jeûner plusieurs mois. Au retour, elle a faim, et vous êtes là. Entre-temps, votre valise a voyagé, et la sœur se demande d’où viennent ses boutons.',
          'Si le départ est prévu depuis longtemps, ne l’annulez pas. Organisez-le. Préparez les bagages dans la salle de bains, avec du linge sorti de la machine à 60 °C. Laissez le lit en l’état, sans le vider ni le démonter. Confiez une clé à un voisin et convenez d’un créneau avec nous : la première séance se déroule avant votre départ, la seconde pendant votre absence, porte ouverte par ce voisin, **pour respecter l’intervalle de dix à quinze jours**. Vous rentrez dans une chambre déjà revue, avec l’attestation sur la table.',
          'Une maison fermée pour d’autres raisons, une vente ou un séjour prolongé en établissement, suit la même logique. Le calme n’est pas une preuve. Avant de réoccuper une chambre, inspectez le sommier, les prises et la plinthe, puis dormez-y avec un drap clair. Gardez la valise fermée dans l’entrée cette première nuit. Le [délai pour en venir à bout](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser) dépend du traitement, jamais du temps pendant lequel la porte est restée close.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Garches : comment se déroule un traitement des punaises de lit chez une personne âgée',
    intro: 'Exemple type : une dame de quatre-vingt-deux ans, un trois-pièces, une auxiliaire du soir et un fils qui dort sur le convertible le vendredi.',
    etapes: [
      { t: 'La remarque', x: 'L’auxiliaire signale des points sombres au revers du protège-matelas. Le fils demande une photo et nous la transmet par WhatsApp.' },
      { t: 'L’échange', x: 'Nous confirmons et posons des questions pratiques : mobilité, oxygène, animaux, heures de soins. Le prix est donné par écrit avant toute venue.' },
      { t: 'La préparation à trois', x: 'Le fils lave le linge à 60 °C, l’auxiliaire prépare des vêtements propres, la dame ne porte rien. Le convertible reste ouvert.' },
      { t: 'La première séance', x: 'Elle s’installe dans la cuisine avec un livre. Le technicien traite le lit et le fauteuil au froid, les plinthes à la vapeur, et explique ce qu’il a trouvé.' },
      { t: 'L’intervalle', x: 'Dix à quinze jours sans changer de chambre. Une ligne par jour dans le cahier. Le second passage vise les larves écloses et vérifie le convertible.' },
      { t: 'Les mois suivants', x: 'L’attestation rejoint le classeur des papiers importants. Pendant un an, le fils peut nous appeler si une trace réapparaît dans une pièce traitée.' },
    ],
  },
  choisir: {
    titre: 'Choisir qui traitera les punaises de lit à Garches : six critères quand un proche est fragile',
    intro: 'Pour un parent, un enfant ou soi-même, la compétence technique ne suffit pas. Vérifiez aussi la façon dont la société de désinsectisation s’adresse à vous.',
    criteres: [
      { t: 'Le temps de l’explication', x: 'Un exterminateur patient répète, montre, répond à la personne concernée et pas seulement à son enfant. C’est un bon indice pour la suite.' },
      { t: 'Le prix communiqué à la famille', x: 'Demandez que le devis vous soit envoyé aussi, par écrit. Aucun règlement ni signature ne devrait se décider sur le pas de la porte.' },
      { t: 'Un procédé compatible avec la santé', x: 'Asthme, oxygène, peau fragile : exigez une réponse claire sur l’emploi du **froid**, de la vapeur ou d’un insecticide, et sur l’aération.' },
      { t: 'Le Certibiocide', x: 'Il est requis pour appliquer un insecticide professionnel. Notez le nom du technicien et la date de validité sur le devis ou sur l’attestation.' },
      { t: 'Le retour déjà planifié', x: 'Un traitement des punaises de lit se joue en deux temps : la seconde visite doit être inscrite au calendrier dès la première. Chez nous, elle fait partie du prix, un samedi comme un mardi.' },
      { t: 'Un interlocuteur après coup', x: 'Pendant **douze mois**, qui décroche ? Gardez le numéro sur le réfrigérateur : 07 68 07 72 19. La garantie écrite désigne les pièces couvertes.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles abîmer un lit électrique ou se loger dans le moteur ?', a: 'Elles n’abîment pas le mécanisme, mais peuvent s’abriter autour du boîtier, des vérins et des embouts de lattes. Débranchez l’appareil seulement à la demande du technicien, surtout si la personne dépend du réglage. N’y pulvérisez rien. Si le lit est loué, prévenez le fournisseur et demandez-lui comment il contrôle le matériel repris.' },
    { q: 'Faut-il un accord écrit pour un traitement des punaises de lit chez un parent sous tutelle ?', a: 'Contactez d’abord la personne chargée de la mesure, car elle peut devoir valider la dépense. Transmettez-lui les photos et notre devis, gratuit et détaillé. Si le parent est locataire, le propriétaire doit aussi être prévenu par écrit : le traitement lui incombe. En cas de doute sur vos démarches, le 0806 706 806 oriente les occupants.' },
    { q: 'Le jardinier ou la femme de ménage risquent-ils de rapporter des punaises chez eux ?', a: 'Le risque est faible pour quelqu’un qui ne dort pas sur place. Il augmente si un sac ou un manteau reste près du lit. Informez-les, proposez une patère dans l’entrée et demandez de ne pas déplacer la literie. La personne qui fait le ménage peut poursuivre dans les autres pièces, en évitant la chambre jusqu’au traitement.' },
    { q: 'Peut-on emporter son oreiller et sa couverture lors d’un séjour en rééducation ?', a: 'Oui, si l’établissement l’accepte et si votre chambre est saine. Lavez-les à 60 °C la veille et transportez-les dans un sac fermé. Si votre logement est infesté, laissez-les sur place et prévenez l’équipe d’accueil avec simplicité. À la sortie, faites la même lessive avant de les reposer sur votre lit.' },
    { q: 'À Garches, un pavillon mitoyen touché met-il le voisin en danger ?', a: 'Le voisin peut être concerné, car un mur commun, un grenier partagé ou une gaine offrent parfois un passage. Prévenez-le et proposez-lui de regarder ses lits le même soir. Rien n’indique d’avance que l’insecte est passé. Si des traces existent des deux côtés, deux traitements menés à des dates proches évitent les allers-retours.' },
    { q: 'Que considérez-vous comme une urgence chez une personne âgée ?', a: 'Des insectes vivants sur le lit ou le fauteuil, des nuits sans repos, une peau blessée à force de se gratter. Appelez-nous tous les jours, soir et dimanche compris, sans majoration. Décrivez l’état de santé en quelques mots et envoyez une photo. Pour les lésions, consultez aussi le médecin, qui jugera du traitement de la peau.' },
  ],
}
export default plus
