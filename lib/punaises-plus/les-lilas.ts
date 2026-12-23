import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93045',
  signes: {
    titre: 'Les Lilas : six preuves visuelles pour identifier des punaises de lit',
    intro: 'Dans un deux-pièces lilasien, le lit touche le bureau, qui touche l’armoire. Bonne nouvelle : le tour complet d’une chambre prend un quart d’heure. Voici ce que vos yeux doivent accrocher.',
    items: [
      'De 5 à 7 mm, sans ailes, plus épaisse après son repas. Dans un lit-coffre, soulevez le sommier sur ses vérins et regardez la charnière : c’est l’endroit le plus sombre et le plus stable.',
      'Un point pâle qui se déplace sur une couture sombre. Dans un ancien atelier devenu logement, fouillez d’abord les coussins du canapé : les grands murs nus les intéressent bien moins.',
      'De la taille d’un grain de semoule, par paquets inégaux. Autour de la **place du Général-de-Gaulle**, les lames des vieux planchers et les tasseaux d’alcôve méritent une lumière rasante.',
      'Elles ponctuent le bois comme une série de points de suspension. Cherchez-les sous la tablette de fenêtre quand le lit est poussé contre elle, faute de place.',
      'Une rougeur sous la bretelle, trois boutons à la cheville, rien chez votre compagnon : le dessin varie. C’est le lit qu’il faut interroger, pas seulement la peau.',
      'Des œufs, des mues, des adultes et des traces mêlés : voilà un nid établi. S’il se trouve contre un mur mitoyen, notez de quel côté, le voisin n’a peut-être pas la même adresse que vous.',
    ],
  },
  chiffres: {
    titre: 'Petits espaces, longues habitudes : Les Lilas et les punaises de lit vus par les chiffres',
    intro: 'Sur 1,26 km², la ville tient presque toute en hauteur. L’Insee y compte peu de maisons, une forte part de personnes seules et des locataires très fidèles. Rien sur les punaises, mais de quoi comprendre comment organiser une visite ici.',
    lignes: [
      { i: 'Personnes vivant seules', v: '4 775 ménages, soit 43,7 %', x: 'La situation la plus courante de la ville. Un tiers de confiance, voisin ou ami, vaut alors tous les guides.' },
      { i: 'Appartements', v: '10 680, soit 89,2 % des logements', x: 'Près de neuf logements sur dix ont une cloison commune. Il reste 1 133 maisons, parfois cachées en fond de passage.' },
      { i: 'Deux-pièces', v: '3 019, soit 27,7 %', x: 'Le séjour sert de bureau, de salle à manger et de chambre d’ami. Une inspection sérieuse ne s’arrête pas à la chambre.' },
      { i: 'Logements d’une pièce', v: '1 258, contre 1 634 en 2017', x: 'Moins de studios qu’avant, mais toujours un logement sur neuf ou presque : 11,5 % exactement. Le lit y est aussi le canapé.' },
      { i: 'Ancienneté moyenne des locataires HLM', v: '18,0 ans', x: 'Des appartements bien connus de leurs occupants, avec des meubles qui n’ont pas bougé et des recoins oubliés.' },
      { i: 'Logements achevés avant 1919', v: '809, soit 7,4 %', x: 'Escaliers étroits, portes à panneaux, cheminées : la vapeur y travaille à la main, joint après joint.' },
      { i: 'Logements achevés de 1971 à 1990', v: '3 344, soit 30,7 %', x: 'La période la plus représentée, avec ses halls à codes et ses gaines verticales à contrôler avec le syndic.' },
      { i: 'Résidences secondaires et occasionnelles', v: '228', x: 'Des lits prêtés, échangés, loués pour quelques nuits. Entre deux séjours, personne ne remarque les premières traces.' },
      { i: 'Hébergement de tourisme au 1er janvier 2026', v: '1 résidence, 58 places', x: 'Aucun hôtel, une seule résidence : chaque logement laissé à un ami de passage joue donc ce rôle à petite échelle.' },
    ],
    note: 'Les valeurs proviennent du recensement 2023 et du parc touristique de l’Insee au 1er janvier 2026. Elles servent à décrire les habitudes de logement, pas à compter des cas. Les enquêtes nationales sur l’insecte se trouvent dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit aux Lilas : du studio à la maison de passage',
    intro: 'Dans une ville aussi compacte, deux logements voisins peuvent avoir un siècle d’écart. La méthode se décide sur place ; voici notre point de départ pour les cas les plus typiques.',
    lignes: [
      { l: 'Deux-pièces avec lit-coffre', risque: 'Vérins, fond du coffre, affaires stockées', methode: '**Froid** à l’intérieur et à l’extérieur du coffre, vapeur au sol', preparer: 'Trier le coffre sur place, dans deux sacs à fermer' },
      { l: 'Studio avec banquette dépliée chaque soir', risque: 'Mécanisme, coussins, tapis', methode: '**Cryogénie** de la banquette ouverte puis fermée', preparer: 'Enlever la vaisselle et le linge posés autour' },
      { l: 'Petit immeuble de la rue de Paris', risque: 'Plinthes, tuyaux, mur de l’immeuble d’à côté', methode: 'Protocole **mixte**, recherche des deux côtés du mur', preparer: 'Se procurer les coordonnées des deux syndics' },
      { l: 'Maison au fond d’un passage', risque: 'Escalier, parquet, chambre basse sous toit', methode: '**Vapeur sèche** des bois, neige carbonique sur la literie', preparer: 'Nous dire si le passage est accessible avec du matériel' },
      { l: 'Ancien atelier réaménagé', risque: 'Mezzanine, canapé, tentures', methode: 'Froid ciblé autour des couchages, sans traiter tout le volume', preparer: 'Regrouper les tissus décoratifs' },
      { l: 'Appartement prêté ou échangé', risque: 'Lit d’invité, armoire laissée au visiteur', methode: 'Contrôle entre deux séjours, traitement si traces', preparer: 'Conserver les dates d’arrivée et de départ' },
    ],
    fin: 'Le stationnement, l’étage et l’absence d’ascenseur sont à signaler dès le premier message : ils n’effraient personne, mais permettent de préparer le matériel. Pour le reste, notre page [traitement punaises de lit](/services/punaises-de-lit) présente chaque étape.',
  },
  guide: {
    titre: 'Vivre serrés aux Lilas sans punaises de lit : le guide des petits espaces',
    intro: 'Choisir un lit facile à surveiller, trouver le voisin qui habite une autre rue, prêter son appartement, s’épauler quand on vit seul : la ville est petite, les solutions sont précises.',
    blocs: [
      {
        t: 'Trente mètres carrés : quand tout touche le lit',
        paras: [
          'Dans un petit logement, on range en hauteur, on glisse sous le sommier, on accroche derrière la porte. Le moindre vide sert. Pour l’insecte, cette ingéniosité ressemble à un escalier : la caisse de pulls touche le matelas, la housse à costume touche la caisse, le rideau touche la housse.',
          'Gagnez d’abord **un vide de quelques centimètres autour du couchage**. Il ne s’agit pas de vider la pièce, seulement de couper les ponts. La couette ne traîne plus, la lampe se fixe au mur plutôt que sur une pile de livres, la caisse passe de l’autre côté du bureau. Un lit isolé se surveille en deux minutes ; un lit encastré demande une demi-heure et une bonne lampe. Si vous dormez dans une alcôve, retirez au moins le tissu qui en tapisse le fond : un mur nu et clair laisse voir la moindre trace.',
          'Si votre lit possède un coffre, faites-en l’inventaire. On y trouve des couvertures d’hiver, un sac de voyage, des draps d’invités : exactement ce que recherche une punaise. Rangez-y des bacs à couvercle plutôt que du textile en vrac. Aux Lilas, 3 019 logements comptent deux pièces ; la seconde peut accueillir une armoire légère, et la chambre respire. Le jour de notre visite, laissez le coffre plein mais accessible. Le traitement au froid d’un [sommier](/blog/cryogenie-punaises-de-lit-sommier) se fait ouvert, puis fermé. Le vider dans le couloir la veille reviendrait à promener les passagers dans tout l’appartement.',
        ],
      },
      {
        t: 'Le voisin qui n’habite pas votre rue : deux immeubles, un seul mur',
        paras: [
          'Le long de la rue de Paris, les façades se touchent. Votre chambre peut avoir pour voisine celle d’un inconnu dont l’entrée se trouve dans la rue d’à côté, avec un autre digicode, un autre gardien, un autre syndic. Personne ne pense à le prévenir. On contrôle sagement le palier, et l’on oublie le seul logement qui compte.',
          'Pour l’identifier, sortez du bâtiment et regardez-le d’en face. Quel immeuble s’appuie contre votre pignon ? À quel étage correspond sa fenêtre la plus proche ? **Notez l’adresse et le nom du syndic**, affiché dans le hall. Un mot déposé dans la bonne boîte aux lettres suffit : ce que vous avez constaté, de quel côté du mur, et un numéro où vous joindre.',
          'Les murs entre deux bâtiments anciens ne sont pas toujours percés, loin de là ; le chemin passe plutôt par les planchers, les cheminées communes ou les réparations mal rebouchées. Le technicien vous dira si la piste est plausible avant que vous n’alertiez toute la rue. Si elle l’est, deux syndics doivent s’accorder. Proposez-leur la même date et le même document. Un traitement des punaises de lit mené des deux côtés à la fois ferme le passage au lieu de le déplacer. Cela paraît lourd ; c’est pourtant plus rapide que deux traitements successifs, chacun d’un côté du mur, sans que personne ne se parle.',
        ],
      },
      {
        t: 'Acheter un lit que l’on pourra surveiller : le guide d’achat à l’envers',
        paras: [
          'En magasin, on parle de fermeté, de ressorts et de livraison. Posez une autre question : pourrai-je voir dessous ? Un lit simple à inspecter vous protège des années, bien mieux qu’un produit étiqueté « anti-punaises ». Et il ne coûte pas forcément plus cher.',
          'Préférez **des pieds hauts et fins, un cadre en métal ou en bois lisse, des lattes que l’on retire à la main**. Méfiez-vous des sommiers entièrement tapissés, des têtes de lit capitonnées à boutons et des tiroirs en tissu tendu. La tête de lit, si vous y tenez, se pose sur deux crochets et se décroche seule. Une housse intégrale blanche, fermée par une glissière fine, complète l’ensemble ; notre article sur la [housse anti-punaises](/blog/housse-anti-punaises-de-lit) explique ce qu’elle fait, et ce qu’elle ne fait pas.',
          'Côté livraison, refusez que votre ancien matelas voyage plié contre le neuf dans l’escalier. S’il est repris, emballez-le vous-même avant l’arrivée du camion. Enfin, si votre chambre est en cours de traitement, patientez : l’achat vient après le second passage. Vous choisirez l’esprit clair, sans l’urgence qui pousse à prendre le premier modèle disponible. Le [sommier à lattes](/blog/punaises-de-lit-creteil-sommier-lattes) reste, de loin, le plus simple à contrôler.',
        ],
      },
      {
        t: 'Costumes, tentures, coupons : les ateliers et leurs tissus',
        paras: [
          'Un théâtre Belle Époque, une ancienne fabrique de boutons, des ateliers devenus logements : la ville se prête aux métiers du tissu. Imaginons une couturière qui travaille chez elle, ou un comédien qui rapporte ses malles entre deux tournées. Le tissu entreposé loin d’un lit n’intéresse guère la punaise. Posé dans la chambre, sur un portant qui frôle l’oreiller, il devient une extension de la literie.',
          'Séparez **l’endroit où l’on dort de l’endroit où l’on stocke**, même par un simple rideau lavable. Les costumes loués ou prêtés arrivent dans une housse que l’on ouvre au-dessus de la baignoire : cols, épaulettes, doublures, ourlets. À leur retour, un passage en machine à 60 °C pour ce qui le supporte, un séjour de 72 heures au moins au congélateur à −20 °C pour le reste, si la taille le permet.',
          'Pour les velours et les pièces brodées, n’improvisez pas. Isolez-les dans une housse fermée, étiquetée, et montrez-les au technicien avec la chambre. La neige carbonique ne mouille pas, mais chaque matière doit être regardée avant d’être traitée. Une chute de tissu, prélevée dans l’ourlet, permet au besoin un essai discret. Demandez aussi où dormaient les malles pendant la tournée : une chambre d’hôtel ne présente pas la même exposition qu’un local technique fermé à clé. Prévenez aussi la troupe ou la cliente : mieux vaut un message gêné qu’une loge entière qui se gratte trois semaines plus tard. Un carnet des sorties et des retours, avec les dates, permet de remonter le fil en cas de doute.',
        ],
      },
      {
        t: 'Vivre seul, agir à deux : trouver son binôme',
        paras: [
          'Aux Lilas, 4 775 ménages se composent d’une seule personne, dont 2 962 femmes seules. Quand on vit seul, on doute seul. On relit trois fois le même forum, on change les draps à minuit, on se dit que l’on exagère. Le lendemain, on n’en parle à personne.',
          'Choisissez quelqu’un. Une voisine de palier, un frère, une amie qui n’a pas peur des insectes. Son rôle tient en trois lignes : **regarder la photo que vous lui envoyez, vous aider à écarter le lit, être joignable le jour de la visite**. En échange, promettez-lui la même chose. Ce pacte ne coûte rien, et il fait gagner des jours entre le premier soupçon et la première décision.',
          'Si porter vous est difficile, dites-le au moment du devis. Nous établirons avec vous la liste de ce qui est indispensable, sans vous demander de déplacer une armoire. Pour les sacs de linge, une laverie qui livre ou un proche motorisé prend le relais. Et si vous n’avez vraiment personne sous la main, notre numéro sert aussi à cela : décrire ce que l’on voit, poser une question simple, savoir si l’on peut dormir là ce soir. La réponse est oui, dans votre lit, et nous vous expliquerons pourquoi. Les personnes seules repoussent parfois le traitement des punaises de lit parce qu’elles ne savent pas par quoi commencer. Commencez par une photo ; la suite s’enchaîne d’elle-même.',
        ],
      },
      {
        t: 'Prêter, échanger, louer pour une semaine : l’appartement qui voyage sans vous',
        paras: [
          'Une ligne de métro, deux stations dans la commune, Paris au bout de la rue : un appartement lilasien se prête facilement. Une cousine en août, un échange avec une famille étrangère, quelques nuits louées en ligne. Pendant que vous dormez ailleurs, d’autres dorment chez vous. Deux literies s’exposent au lieu d’une.',
          'Avant de partir, photographiez votre lit nu, matelas relevé. Laissez une feuille de bienvenue avec le code du wifi, l’emplacement des draps et **une ligne pour signaler tout insecte, sans crainte de vexer**. Réservez un espace pour les valises, loin du couchage. Au retour, avant de défaire vos propres bagages, refaites la même photo et comparez les deux.',
          'Si vous louez, bloquez deux heures entre un départ et une arrivée pour un vrai contrôle, pas seulement un coup de balai. Regardez le matelas, le canapé et l’armoire laissée aux visiteurs, toujours dans le même ordre, et cochez une liste. La routine repère mieux les anomalies que la bonne volonté. Un commentaire évoquant des boutons ne se conteste pas en ligne : on remercie, on suspend les réservations, on vérifie. Une attestation de traitement datée répond ensuite mieux qu’une longue explication. La marche à suivre complète est décrite dans [punaises et location courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree). Et pour un simple échange entre amis, la même franchise suffit, dans les deux sens.',
        ],
      },
      {
        t: 'Quand cela tombe au pire moment : naissance, examens, convalescence',
        paras: [
          'Il n’existe pas de bonne semaine pour découvrir une punaise. Mais certaines sont pires : une valise de maternité prête dans l’entrée, un concours dans dix jours, un retour d’opération. On hésite alors entre tout régler dans la panique et tout repousser d’un mois. Ni l’un ni l’autre ne convient.',
          'Dites-nous quel est l’événement et quand il a lieu. Nous partons de cette date pour **placer les deux passages autour**, avec dix à quinze jours entre eux. Un étudiant gardera sa table de travail dans le séjour ; une future mère n’aura ni sac à porter ni meuble à pousser ; un convalescent conservera un fauteuil accessible pendant la visite. Les soirs et les week-ends sont possibles, sans majoration.',
          'Pour une personne fragile, parlez de la situation à son médecin et signalez-la au technicien. Le traitement des punaises de lit par le froid et la vapeur évite de recourir à un insecticide lorsque l’état du logement le permet. Si un produit devient nécessaire, vous le saurez avant, avec le délai à respecter pour réoccuper la pièce. Rien ne vous sera imposé au dernier moment. Un dernier conseil : confiez la coordination à quelqu’un d’autre que la personne concernée. Elle a mieux à faire que compter des sacs.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit aux Lilas : du premier message au dernier jour de garantie',
    intro: 'Situation type, imaginée pour vous aider à vous projeter : une femme seule, un deux-pièces au troisième étage sans ascenseur, un lit-coffre et un échange d’appartement pendant l’été.',
    etapes: [
      { t: 'La photo comparée', x: 'Elle superpose le lit d’avant et le lit d’après : quatre points noirs en plus. Elle nous écrit au 07 68 07 72 19 et prévient ses hôtes de l’été.' },
      { t: 'Le chiffrage', x: 'Nous demandons la surface, l’étage, le type de lit. Le devis gratuit arrive par message ; elle le relit avec son binôme avant d’accepter.' },
      { t: 'La veille', x: 'Draps à 60 °C, coffre accessible, caisse de pulls refermée. Le rideau est décroché du lit. Rien ne descend à la cave.' },
      { t: 'La venue du technicien', x: 'Il ouvre le coffre, inspecte la chambre, puis le canapé du séjour. Neige carbonique, vapeur au ras du parquet, contrôle du mur mitoyen.' },
      { t: 'La deuxième venue', x: 'Entre dix et quinze jours se sont écoulés. Les œufs qui restaient ont donné des larves, encore petites : c’est le bon moment pour les atteindre.' },
      { t: 'L’année qui suit', x: 'Une photo du lit nu à chaque changement de saison, l’attestation dans un tiroir. Un signe dans une pièce traitée fait jouer la garantie d’un an.' },
    ],
  },
  choisir: {
    titre: 'Choisir une société contre les punaises de lit aux Lilas : six signes de sérieux',
    intro: 'Aux portes de Paris, les annonces ne manquent pas et les numéros se ressemblent. Fiez-vous à ce qui se vérifie, dans cet ordre.',
    criteres: [
      { t: 'Une adresse et un nom', x: 'Une société de désinsectisation identifiable indique où elle est basée et qui la dirige. Nous partons de Saint-Maurice, dans le Val-de-Marne.' },
      { t: 'Un prix de départ public', x: 'Il est de **290 € TTC** chez nous, pour un studio ou un T1. Au-delà, un devis gratuit vous est remis avant le moindre déplacement.' },
      { t: 'Un calendrier à deux dates', x: 'La seconde visite, dix à quinze jours après la première, est aussi importante. Nos deux passages sont compris dans le montant annoncé.' },
      { t: 'Une méthode adaptée aux petites surfaces', x: 'Quand la cuisine touche le lit, demandez ce qui sera fait au froid, à la vapeur, et ce qui restera sans insecticide.' },
      { t: 'Un technicien qualifié', x: 'Le **Certibiocide** est personnel et se présente à la demande. Un exterminateur en règle vous le tend avant même d’ouvrir sa mallette.' },
      { t: 'Une parole écrite', x: 'Garantie d’un an, pièces concernées, attestation remise en fin de traitement. Ce qui n’est pas sur le papier n’engage que votre mémoire.' },
    ],
  },
  faq: [
    { q: 'Comment inspecter un lit-coffre sans tout sortir ?', a: 'Ouvrez-le entièrement, éclairez les charnières, les vérins et les angles du fond. Sortez ensuite les affaires une à une au-dessus d’un grand sac, sans quitter la chambre. Regardez les coutures des couvertures et l’envers des bacs. Si vous voyez des taches, refermez, prenez une photo et laissez l’ensemble en place pour le technicien.' },
    { q: 'Mon mur donne sur un autre immeuble : qui faut-il prévenir ?', a: 'Votre syndic et celui du bâtiment voisin. Repérez l’adresse depuis la rue, notez les coordonnées affichées dans le hall et envoyez un court message avec vos photos. Le technicien dira si un passage par ce mur est plausible. Si c’est le cas, une date commune pour les deux logements évite les allers-retours de l’insecte.' },
    { q: 'Quel lit choisir pour limiter les punaises de lit ?', a: 'Un modèle simple, à pieds hauts, avec un cadre lisse et des lattes amovibles. Aucun lit n’empêche l’insecte d’arriver, mais celui-ci se contrôle vite et se traite facilement. Évitez les capitons, les tiroirs en tissu et les sommiers entièrement recouverts. Ajoutez une housse claire et laissez quelques centimètres entre le lit et le mur.' },
    { q: 'Puis-je maintenir un échange d’appartement si j’ai eu des punaises ?', a: 'Oui, une fois le second passage effectué et le contrôle terminé. Prévenez vos hôtes et montrez-leur l’attestation. Avant cette étape, reportez : vous risqueriez d’envoyer l’insecte dans leurs bagages et de le retrouver chez vous à leur départ. La même franchise est attendue de leur côté, avant que vous n’alliez dormir chez eux.' },
    { q: 'Faut-il un ascenseur pour l’intervention ?', a: 'Non. Signalez simplement l’étage, la largeur de l’escalier et les possibilités de stationnement lors du premier contact. Le technicien prépare son matériel en conséquence. Les meubles, eux, ne descendent pas : le lit et le canapé sont traités dans l’appartement, ce qui évite de semer des insectes dans la cage d’escalier.' },
    { q: 'J’ai un concours la semaine prochaine : est-ce une urgence ?', a: 'Oui, dans le sens où il faut nous prévenir vite, mais pas au point de tout bouleverser. Envoyez une photo, donnez la date de l’épreuve, et nous placerons les passages autour. D’ici là, dormez dans votre lit, lavez la literie à 60 °C et gardez vos affaires d’examen dans un sac fermé.' },
  ],
}
export default plus
