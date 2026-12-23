import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77285',
  signes: {
    titre: 'Punaises de lit au Mée-sur-Seine : apprendre à les voir en six gros plans',
    intro: 'Un œil averti trouve en cinq minutes ce qu’un œil inquiet cherche toute la soirée. Avancez du matelas vers le mur, sans vous presser, et comparez avec ces six gros plans.',
    items: [
      'Trois paires de pattes, une tête étroite, un abdomen large et rayé : l’adulte ne ressemble à aucune puce. Aux **Courtilleraies**, visez le coin de la chambre où descend la colonne de chauffage.',
      'Un éclat de paille qui bouge, voilà la larve. Elle passe par cinq stades et abandonne sa peau à chacun d’eux, au fond d’un pli de housse.',
      'Il faut presque une loupe pour voir l’œuf, 1 mm à peine. Dans une maison du **Vieux Mée**, promenez-la sur la tranche des lames de parquet.',
      'Des éclaboussures sombres en bas du papier peint, juste au-dessus de la plinthe : elles trahissent un passage régulier entre le mur et le lit.',
      'Des marques en ligne, qui démangent au petit matin puis s’estompent. À **Plein-Ciel**, demandez au voisin du même angle s’il en a aussi.',
      'Le repaire principal mélange tous les âges, des œufs aux adultes, sur quelques centimètres. Ne grattez pas, n’aspirez pas : une photo nette vaut un long récit.',
    ],
  },
  chiffres: {
    titre: 'Le Mée-sur-Seine : lire les chiffres du logement avec l’œil d’un chasseur de punaises de lit',
    intro: 'Des appartements familiaux où l’on vit désormais seul, des locataires devenus propriétaires, une ville bâtie presque d’un trait : les données de l’Insee dessinent un territoire particulier. Voici ce qu’on peut en tirer.',
    lignes: [
      { i: 'Personnes vivant seules', v: '3 269, soit 40,1 % des ménages', x: 'La part était de 27,5 % en 2012. Un seul dormeur dans trois pièces : l’insecte se concentre autour d’un unique lit.' },
      { i: 'Appartements', v: '6 466, soit 73,5 %', x: 'La recherche déborde forcément du logement signalé et remonte la colonne.' },
      { i: 'Bâti entre 1971 et 1990', v: '4 358, soit 54,7 %', x: 'Plus de la moitié du parc partage les mêmes plans, donc les mêmes endroits à éclairer.' },
      { i: 'Bâti entre 1946 et 1970', v: '2 201, soit 27,6 %', x: 'Les premières résidences du plateau : plinthes repeintes maintes fois, tuyaux apparents, coffrages rapportés.' },
      { i: 'Propriétaires', v: '3 834, contre 3 288 en 2012', x: 'Davantage d’occupants décident eux-mêmes du traitement, mais les murs restent communs.' },
      { i: 'Logements HLM loués vides', v: '2 934, soit 36,8 %', x: 'Un interlocuteur unique pour plusieurs portes : une chance lorsqu’il faut les ouvrir le même matin.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 174 places', x: 'La commune n’a aucun hôtel. Les séjours longs s’y concentrent, avec des bagages complets.' },
      { i: 'Habitants de 65 à 79 ans', v: '2 434, contre 1 565 en 2012', x: 'Une génération active, qui voyage, garde les petits-enfants et reçoit : trois occasions de contrôler un lit.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '19,0 ans', x: 'Un chez-soi ancien se connaît par cœur, et c’est justement pourquoi on ne le regarde plus.' },
    ],
    note: 'Données : Insee, recensement 2023 et hébergements touristiques au 1er janvier 2026. Un pourcentage élevé d’appartements ne signifie pas un pourcentage élevé d’infestations. Pour des ordres de grandeur sur l’insecte, le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) cite ses sources.',
  },
  logements: {
    titre: 'Votre logement au Mée-sur-Seine et le traitement des punaises de lit qui lui convient',
    intro: 'Entre une tour et une maison de village, deux rues suffisent ici pour changer de monde. Six situations types, et le premier geste à faire pour chacune.',
    lignes: [
      { l: 'Grand appartement occupé par une seule personne', risque: 'Chambre principale, fauteuil du soir, pièces fermées', methode: '**Cryogénie** du lit et du fauteuil, contrôle des pièces inutilisées', preparer: 'Ouvrir toutes les portes, même celle du débarras' },
      { l: 'Logement en étage élevé à Plein-Ciel', risque: 'Gaine, bas de porte palière, cloison de chambre', methode: 'Inspection du dessus et du dessous, **vapeur** aux jonctions', preparer: 'Donner au bailleur le numéro des portes concernées' },
      { l: 'Appartement racheté par son locataire', risque: 'Mobilier ancien, placards maçonnés, voisins restés locataires', methode: 'Froid, vapeur, produit dans les fentes si la colonie est vieille', preparer: 'Prévenir le syndic en plus des voisins' },
      { l: 'Maison accolée du Vieux Mée', risque: 'Bois de l’escalier, cloison partagée, lit clos', methode: '**Vapeur sèche** marche par marche, froid sur la literie', preparer: 'Laisser les tableaux au mur, ils seront examinés' },
      { l: 'Studio meublé près du RER D', risque: 'Banquette, rideau, sac posé à terre', methode: 'Neige carbonique sur le tissu, vapeur au ras du sol', preparer: 'Regrouper les objets sur la table, vider la banquette' },
      { l: 'Appartement de résidence de tourisme', risque: 'Canapé convertible, tête de lit vissée, placard à valises', methode: 'Froid sans produit, puis contrôle des unités voisines', preparer: 'Conserver la fiche des dernières arrivées' },
    ],
    fin: 'Un cas particulier, une chambre médicalisée chez vous, une collection fragile ? Décrivez-le avant le devis, nous choisirons l’ordre des opérations avec vous. Les principes de prix figurent sur la page [tarif punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit au Mée-sur-Seine : guide pour vivre seul, acheter, trier et voyager tranquille',
    intro: 'Les villes changent sans bruit : on se sépare, on rachète son appartement, on part à la retraite. À chacun de ces tournants, des meubles bougent. C’est par là que commence ce guide.',
    blocs: [
      {
        t: 'Se séparer, partager les meubles, dormir à deux adresses',
        paras: [
          'En 2012, 2 116 ménages méens se composaient d’une seule personne. Ils sont 3 269 en 2023. Derrière ce mouvement, il y a des enfants partis, des veuvages, et des couples qui coupent un salon en deux. L’un garde le lit, l’autre emporte le canapé, on achète à la hâte ce qui manque. Ce n’est guère le moment où l’on pense à inspecter des coutures.',
          'Faites-le pourtant **avant le partage**, quand tout est encore réuni. Un tour des couchages à deux, ou avec un ami commun si la discussion est difficile, prend moins d’une heure. Chacun repart avec la même information. Découvrir une colonie trois semaines après le départ d’un canapé, c’est devoir écrire à son ex-conjoint un message que personne n’a envie d’écrire.',
          'Vient ensuite l’équipement du nouveau logement. Les premiers soirs, un matelas posé au sol suffit, à condition qu’il soit neuf ou contrôlé. Résistez aux dons groupés : une collègue offre un sommier, un cousin une banquette, et l’on se retrouve avec trois histoires inconnues dans la même pièce. Acceptez la vaisselle, les étagères, la lampe ; prenez le temps pour ce qui touche au sommeil. Si des enfants passent d’une adresse à l’autre, laissez un pyjama et une couette dans chacune. Moins il y a d’allers-retours de textile, moins un problème voyage.',
        ],
      },
      {
        t: 'Devenir propriétaire dans l’immeuble où l’on était locataire',
        paras: [
          'Le nombre de propriétaires augmente au Mée, celui des locataires HLM recule. Acheter l’appartement que l’on connaît, dans l’immeuble que l’on aime, paraît sans surprise. Une chose change cependant, et d’un seul coup : en cas de punaises, plus aucun bailleur ne reçoit votre courrier. **C’est à vous d’appeler**, de choisir et de décider.',
          'La géographie de l’immeuble, elle, reste la même. Votre voisin du dessous loue peut-être encore, celui d’en face vient d’acheter, un troisième appartement est vide. Trois statuts, trois interlocuteurs, une seule gaine. Prévenez le syndic pour les parties communes, puis chaque occupant directement. Proposez à tous la même demi-journée. Un devis distinct par logement évite les calculs interminables sur le palier.',
          'Profitez de l’achat pour remettre à plat ce que vous possédez. On a tendance à repeindre autour des meubles, à les pousser d’un mur à l’autre, sans les ouvrir. Videz-les une fois, regardez derrière, notez ce qui n’a pas bougé depuis l’emménagement. Le canapé du premier jour mérite un examen complet, coussins retirés, toile de fond éclairée. Notre page sur [l’insecticide en appartement](/blog/punaises-de-lit-traitement-insecticide-appartement) explique dans quels cas nous y avons recours, et pourquoi le froid et la vapeur passent d’abord.',
        ],
      },
      {
        t: 'Le tas du trottoir, un soir d’encombrants',
        paras: [
          'Une chaise d’école, une commode à laquelle il manque un bouton, un matelas appuyé contre un platane. En rentrant de la gare, on ralentit. La chaise ferait un bon chevet. Avant de tendre la main, observez le tas dans son ensemble : **un matelas dans le lot condamne le lot**. Les objets sortis de la même chambre ont partagé la même vie, et la même nuit sur le bitume.',
          'S’il n’y a ni literie ni fauteuil, examinez l’objet sur place, pas dans l’ascenseur. Retournez-le, éclairez les trous de vis, passez l’ongle sous les patins en feutre. Du métal soudé ou du plastique moulé se jugent d’un regard. Le bois assemblé demande cinq minutes. Le tissu ne se juge pas dans la pénombre : laissez-le.',
          'De l’autre côté, il y a celui qui jette. Si vous vous débarrassez d’un meuble infesté, faites-le voyager entièrement emballé, puis signalez-le par une inscription lisible : le mot « punaises » au marqueur, en grandes lettres. Le voisin du dessous vous remerciera sans le savoir. Et avant de descendre quoi que ce soit, posez-vous la question : ce meuble doit-il vraiment partir ? Un sommier se récupère bien plus qu’on ne le croit, comme le montre notre article sur le [traitement d’un sommier par le froid](/blog/cryogenie-punaises-de-lit-sommier).',
        ],
      },
      {
        t: 'Un mois en résidence de tourisme : ni hôtel, ni maison',
        paras: [
          'La commune ne possède aucun hôtel, mais une résidence de tourisme de 174 places. On y vient pour une mission, entre deux logements, pour suivre un proche. Le séjour dure, on défait complètement sa valise, on range ses pulls dans l’armoire. Du point de vue de l’insecte, vous êtes un habitant. Du point de vue du ménage, vous restez un client de passage. Il manque quelqu’un pour regarder sous le matelas, et ce quelqu’un, c’est vous.',
          'Le premier soir, faites votre **propre état des lieux** : canapé ouvert, housse soulevée, tête de lit éclairée par le côté. Le dernier matin, recommencez avant de fermer vos bagages. Entre ces deux moments, gardez la valise vide et refermée en haut du placard, et n’empilez pas vos vêtements sur la banquette. Si vous voyez une trace, descendez à l’accueil avec une photo plutôt qu’avec un insecte dans un mouchoir.',
          'Pour l’exploitant, la durée du séjour est un piège et une ressource. Un piège, car une ponte a le temps d’éclore avant le départ. Une ressource, car un résident de longue durée connaît sa chambre et signale ce qui cloche dès qu’on l’y invite. Glissez une ligne à ce sujet dans le livret d’accueil. En cas d’alerte, nous contrôlons aussi les logements qui touchent celui du client, et chacun reçoit une attestation datée.',
        ],
      },
      {
        t: 'Radiateurs tièdes, janvier dehors : pourquoi l’hiver n’arrête rien',
        paras: [
          'On associe les insectes à l’été. Les guêpes disparaissent, les moustiques aussi, alors on range la question des punaises avec le parasol. Or une chambre chauffée ne connaît pas de saison. Entre 21 et 27 °C, il faut environ un mois pour passer de l’œuf à l’adulte, que l’on soit en février ou en août. L’insecte vit à **l’heure de votre thermostat**, pas à celle du jardin.',
          'Baisser le chauffage pour « le ralentir » ne le chassera pas ; un adulte peut rester plusieurs mois sans manger et attendre. Ouvrir les fenêtres par grand froid refroidit surtout les occupants. Et pousser les radiateurs à fond en croyant cuire la colonie ne donne rien non plus : elle se tient dans l’épaisseur d’un sommier, bien à l’abri. Les vraies armes thermiques sont plus brutales et plus précises, neige carbonique à environ −78 °C d’un côté, vapeur sèche de l’autre.',
          'L’hiver a tout de même une particularité : on vit davantage dedans. Les couettes sont lourdes, les plaids s’accumulent, les invités de Noël dorment dans le salon. Programmez une inspection début janvier, le jour où l’on range les décorations. Dix minutes par lit, un sac pour le linge de réserve, un regard sur la caisse des couvertures sorties de la cave. Vous commencerez l’année avec une certitude de plus.',
        ],
      },
      {
        t: 'Costumes, coussins et instruments : la vie des associations',
        paras: [
          'Théâtre, danse, musique, peinture : au Mée, la vie associative remplit les soirées, du Mas aux salles de quartier. Elle remplit aussi des malles. Une robe d’époque prêtée par une troupe, un tapis de scène, des coussins de velours, une housse de contrebasse passent d’une maison à l’autre au rythme des répétitions. Aucun de ces objets n’est un lit, mais plusieurs ont dormi **à côté d’un lit**.',
          'Tenez un registre minimal : qui garde quoi, et dans quelle pièce. Un costume rangé dans un placard d’entrée pose peu de questions ; le même, suspendu derrière la porte d’une chambre pendant six mois, en pose davantage. À la reprise des répétitions, ouvrez les housses à la lumière et regardez les ourlets, les doublures, les fermetures. Ce qui se lave passe à 60 °C. Ce qui ne se lave pas s’examine, puis se range dans une caisse à couvercle.',
          'Un membre de la troupe annonce des punaises chez lui ? Félicitez-le d’avoir parlé. On récupère le matériel qu’il stockait, on l’isole dans un sac fermé, on le contrôle avant la prochaine séance. Le local de répétition, vide la nuit, n’est pas un terrain favorable. La gêne, elle, circule vite dans un groupe : une phrase du président, dite sans plaisanterie, protège celui qui a eu le courage de prévenir.',
        ],
      },
      {
        t: 'Retraités en voyage : l’autocar, la cure, les petits-enfants',
        paras: [
          'Les Méens de 65 à 79 ans étaient 1 565 en 2012 ; ils sont 2 434 aujourd’hui, selon le recensement de 2023. À cet âge, on voyage hors saison, on part en groupe, on change d’hôtel tous les deux soirs. Puis on rentre le vendredi pour garder les petits le samedi. En une semaine, la même valise a connu cinq chambres et un lit d’enfant.',
          'Adoptez **la règle du vendredi** : rien ne monte sur un lit avant d’avoir été vidé. Une chaise de cuisine, un sac à linge, la machine à 60 °C, et la valise file au débarras. Pour un circuit, emportez une petite lampe et une paire de lunettes de lecture : la première sert à éclairer la tête de lit, la seconde à voir ce que la première éclaire. Vos compagnons de route riront un soir, puis vous l’emprunteront.',
          'La peau change avec les années, et des piqûres passent inaperçues ou ressemblent à autre chose. Fiez-vous donc au linge davantage qu’aux boutons. Un petit point brun sur un drap clair ne ment pas. Si vous avez un doute, montrez-le à vos enfants par téléphone, ou envoyez-nous directement la photo. Nous vous dirons simplement ce que nous voyons. Et si un traitement s’impose, le technicien déplace les meubles lourds avec vous à ses côtés, sans que vous ayez à forcer.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Le Mée-sur-Seine : un traitement des punaises de lit raconté sur un exemple type',
    intro: 'Imaginons un trois-pièces des Courtilleraies, quatrième étage, une habitante seule depuis peu, un canapé reçu en cadeau il y a deux mois.',
    etapes: [
      { t: 'Une tache qui revient', x: 'Elle lave la taie, la tache réapparaît. Le troisième matin, elle photographie. Nous confirmons par message et demandons d’où vient le canapé.' },
      { t: 'Deux feuilles de papier', x: 'D’un côté le devis gratuit, de l’autre un courrier au bailleur avec les images. Le prix est connu avant toute visite, et rien ne presse sa décision.' },
      { t: 'Les pièces fermées s’ouvrent', x: 'La chambre du fond sert de réserve. Elle dégage un passage, met le linge propre en sacs, laisse les cartons là où ils sont.' },
      { t: 'Le technicien enquête', x: 'Canapé retourné, lit démonté, plinthes éclairées. Le foyer est dans la banquette. Froid sur le tissu et le matelas, vapeur autour, contrôle chez le voisin de cloison.' },
      { t: 'Le rendez-vous numéro deux', x: 'Dix à quinze jours ont passé. Le technicien reprend le salon puis la chambre, à la recherche de jeunes larves. Cette visite fait partie du devis.' },
      { t: 'Le canapé reste', x: 'Il a été traité, il sert de nouveau. L’attestation est rangée, la garantie d’un an commence, et le prochain cadeau sera inspecté sur le palier.' },
    ],
  },
  choisir: {
    titre: 'Contre les punaises de lit au Mée-sur-Seine, comment reconnaître une bonne entreprise ?',
    intro: 'Un appel suffit pour se faire une idée. Voici six moments de la conversation où une réponse floue doit vous faire lever le sourcil.',
    criteres: [
      { t: 'Quand vous donnez votre étage', x: 'On doit vous demander qui habite au-dessus et au-dessous. Sans cette question, le professionnel n’a pas compris qu’il s’agit d’un immeuble.' },
      { t: 'Quand vous parlez du prix', x: 'Un studio ou un T1 se traite chez nous dès **290 € TTC**. Pour trois pièces ou plus, attendez un devis gratuit, jamais une fourchette à la volée.' },
      { t: 'Quand vous évoquez les œufs', x: 'Ils éclosent après la première visite. Une société de désinsectisation sérieuse vous annonce aussitôt la seconde, comprise dans le prix.' },
      { t: 'Quand vous mentionnez un bébé ou un animal', x: 'La méthode doit s’adapter. On vous propose le froid et la vapeur, et l’on vous explique où un insecticide n’a pas sa place.' },
      { t: 'Quand vous demandez qui vient', x: 'Un exterminateur certifié, titulaire du **Certibiocide**, dans un véhicule discret si vous le souhaitez.' },
      { t: 'Quand vous demandez « et après ? »', x: 'Garantie d’un an sur les pièces traitées, attestation datée, numéro joignable. Trois réponses courtes, sans hésitation.' },
    ],
  },
  faq: [
    { q: 'Quand on vit seul au Mée-sur-Seine, faut-il traiter les pièces vides ?', a: 'On les inspecte toujours, on ne les traite que si l’on y trouve des indices. L’insecte se tient près de l’endroit où vous dormez, mais une ancienne chambre d’enfant avec un lit peut avoir servi à un invité. Ouvrez donc toutes les portes avant la visite, et dites si quelqu’un a dormi là récemment.' },
    { q: 'Monter le chauffage à fond tue-t-il les punaises de lit ?', a: 'Non, un radiateur domestique n’y parvient pas. L’insecte se réfugie dans l’épaisseur du sommier ou derrière une plinthe, où la chaleur de la pièce ne l’atteint guère. Pour le linge, une lessive à 60 °C est efficace. Pour le mobilier, c’est la vapeur sèche ou la neige carbonique appliquée par un professionnel qui agit au contact.' },
    { q: 'Comment jeter un matelas infesté sans contaminer l’immeuble ?', a: 'Enveloppez-le entièrement dans la chambre, avec un film ou une housse fermée au ruban adhésif, avant de franchir la porte. Écrivez dessus qu’il est infesté, pour que personne ne le récupère. Renseignez-vous sur le jour de collecte afin qu’il ne reste pas dans le hall. Mais demandez d’abord un avis : un matelas en bon état se traite par le froid et retrouve son sommier.' },
    { q: 'Les punaises peuvent-elles venir d’un appartement inoccupé ?', a: 'Oui. Un adulte peut jeûner plusieurs mois et rejoindre un dormeur voisin en suivant une gaine ou une fissure. Si vous soupçonnez le logement vide d’à côté, écrivez à son propriétaire, au bailleur ou au syndic en demandant un contrôle. Lors de notre visite, nous examinons chez vous le mur commun et les passages de tuyaux.' },
    { q: 'Est-ce grave si je vois une punaise après le premier passage ?', a: 'Non, cela peut arriver. Des œufs pondus avant l’intervention éclosent en 7 à 15 jours, et la seconde visite est prévue pour ces retardataires. Notez la date, la pièce, prenez une photo si possible. Continuez à dormir dans votre lit. Si vous en voyez plusieurs, appelez-nous sans attendre le rendez-vous fixé.' },
    { q: 'Faut-il déclarer des punaises de lit à la mairie du Mée ?', a: 'Pour un logement privé, votre premier interlocuteur est le propriétaire, le bailleur ou le syndic, pas la mairie. Écrivez-lui avec des photos et des dates. Pour toute question sur vos droits, le 0806 706 806 renseigne les locataires. Si vous êtes propriétaire occupant, vous pouvez nous contacter directement pour un devis gratuit.' },
  ],
}
export default plus
