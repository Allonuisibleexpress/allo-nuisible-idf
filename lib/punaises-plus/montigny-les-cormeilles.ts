import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95424',
  signes: {
    titre: 'Repérer des punaises de lit à Montigny-lès-Cormeilles : la chasse aux petits détails',
    intro: 'Fermez la porte, éteignez la télévision, prenez un pinceau d’écolier. Il délogera la poussière des angles mieux que vos doigts. Les six photos vous serviront de modèle, pièce après pièce.',
    items: [
      'Son dos rayé rappelle un minuscule bouclier de cuir. Dans une copropriété des années 1970, regardez derrière le **réveil et la multiprise** posés au ras du lit, coins tièdes et rarement déplacés.',
      'Elles sortent du bois comme de la sciure animée. Dans un **lit cabane**, examinez les assemblages du toit et les découpes en forme de fenêtre.',
      'La femelle les cache là où rien ne frotte. Un lit mezzanine en offre l’embarras du choix : dessous de marche, équerre, chant de la planche.',
      'Semées en traînée, elles descendent parfois du matelas vers la prise la plus proche. Ne lavez pas le mur tout de suite, prenez la photo d’abord.',
      'Une piqûre sur la paupière ou l’oreille impressionne davantage qu’une autre, sans être plus grave en soi. Un médecin tranchera si la marque gonfle ou suinte.',
      'C’est la photo que l’on aimerait ne jamais prendre. Dans une maison en **demi-niveaux**, vérifiez ensuite la chambre située juste au-dessus de celle-ci.',
    ],
  },
  chiffres: {
    titre: 'Montigny-lès-Cormeilles : familles, chambres et punaises de lit, les chiffres qui comptent',
    intro: 'Une ville d’enfants, de quatre-pièces et de lits en hauteur. Moins d’un ménage sur quatre s’y compose d’une seule personne. Le recensement donne ainsi une idée du nombre de matelas qui nous attendent derrière chaque porte.',
    lignes: [
      { i: 'Couples avec enfant(s)', v: '3 041, soit 38,2 % des ménages', x: 'Le premier type de foyer de la ville. Une séance se prépare à plusieurs, et se raconte aux petits avant de commencer.' },
      { i: 'Enfants de moins de 15 ans', v: '5 292, soit 23,6 % des habitants', x: 'Près d’un habitant sur quatre. Lits cabane, superposés, à tiroir : chaque modèle a ses vis et ses angles morts.' },
      { i: 'Cinq pièces ou plus', v: '2 312, contre 1 824 en 2012', x: 'Des logements qui s’agrandissent, avec une chambre par enfant. Toutes s’inspectent, une partie seulement se traite.' },
      { i: 'Achevés entre 1971 et 1990', v: '3 406, soit 44,1 %', x: 'Le cœur du parc ignymontain. Mêmes plans, mêmes placards : ce que l’on trouve chez l’un aide à chercher chez l’autre.' },
      { i: 'Achevés avant 1919', v: '112, soit 1,5 %', x: 'Quelques maisons du vieux village. Pour elles, la vapeur prend le temps de suivre les veines du bois.' },
      { i: 'Appartements', v: '4 641, contre 3 809 en 2012', x: 'Ils ont creusé l’écart avec les 3 526 maisons. Un palier de quatre portes vaut quatre questions à poser.' },
      { i: 'Familles monoparentales', v: '1 263, soit 15,8 %', x: 'Un adulte pour plusieurs lits. Le devis peut prévoir une préparation allégée, il suffit de le demander.' },
      { i: 'Habitants de 65 à 79 ans', v: '2 217, contre 1 246 en 2012', x: 'De jeunes grands-parents, qui gardent et qui voyagent. Leur chambre d’amis travaille plus qu’elle n’en a l’air.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '591, soit 7,5 %', x: 'Peu de renouvellement chaque année. Un nouveau voisin se remarque, et l’on peut se parler avant qu’un souci n’apparaisse.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun', x: 'La clientèle de passage dort ailleurs. L’insecte arrive ici par les familles, leurs meubles et leurs vacances.' },
    ],
    note: 'Tableaux de l’Insee : recensement de 2023, comparaisons avec 2012, hôtellerie au 1er janvier 2026. Ils photographient la population et ses murs, jamais l’insecte. Les enquêtes françaises consacrées aux punaises sont présentées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Copropriété, maison de village, pavillon : le traitement des punaises de lit à Montigny-lès-Cormeilles',
    intro: 'La pente, l’âge de l’immeuble et le nombre d’enfants changent la donne. Repérez votre profil et ce que nous vous demanderons.',
    lignes: [
      { l: 'Quatre-pièces en copropriété privée', risque: 'Cloisons entre chambres, placards identiques d’un étage à l’autre', methode: 'Protocole **mixte** ou froid seul selon l’étendue', preparer: 'Prévenir le conseil syndical, noter le numéro du bâtiment' },
      { l: 'Maison étroite du vieux village', risque: 'Escalier raide, soupente, mur de pierre enduit', methode: '**Vapeur sèche** marche par marche', preparer: 'Dégager l’escalier, enlever les cadres du mur' },
      { l: 'Pavillon à demi-niveaux', risque: 'Chambres décalées, mezzanine, garage aménagé', methode: 'Froid et vapeur, demi-étage après demi-étage', preparer: 'Dessiner la coupe de la maison et y placer les lits' },
      { l: 'Chambre d’enfants avec lit cabane', risque: 'Assemblages, tissus tendus, guirlande, tiroir', methode: '**Cryogénie** sans démontage complet', preparer: 'Retirer voiles et guirlandes, les laver si possible' },
      { l: 'Appartement neuf d’une jeune famille', risque: 'Canapé d’exposition, lit coffre, tapis d’éveil', methode: 'Froid sur les assises, vapeur légère en plinthe', preparer: 'Retrouver la date d’achat des meubles rembourrés' },
      { l: 'Maison de grands-parents', risque: 'Chambre des petits-enfants, valises, lit d’appoint', methode: 'Inspection générale, traitement ciblé', preparer: 'Noter les dernières nuits d’accueil et les derniers voyages' },
    ],
    fin: 'Un cas particulier, comme un garage devenu studio ou un lit fabriqué par un oncle menuisier ? Montrez-le-nous en photo. Le devis est gratuit et les éléments du prix sont expliqués dans les [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit et vie de famille à Montigny-lès-Cormeilles : le guide pièce par pièce',
    intro: 'Entrons dans la maison. La chambre des petits, le panier du chien, la prise derrière la table de nuit, le canapé acheté en promotion. À chaque étape, une seule question : qu’est-ce que je fais, concrètement ?',
    blocs: [
      { t: 'Lit cabane, mezzanine, tiroir : le mobilier préféré des enfants', paras: [
        'Dans une ville où **5 292** habitants ont moins de quinze ans, le lit est aussi un bateau, un château ou une épicerie. On grimpe dessus, on accroche des voiles, on range des trésors dessous. Pour nous, c’est un meuble à soixante vis, avec des découpes, des échelles et un tiroir qui frotte contre le mur.',
        'Une fois par saison, faites-en le tour avec votre enfant. Il connaît chaque recoin mieux que vous. Donnez-lui la lampe et demandez-lui où il se cacherait s’il mesurait cinq millimètres. Les réponses rejoignent [nos propres listes de cachettes](/blog/ou-se-cachent-les-punaises-de-lit) : derrière l’échelle, dans le trou du boulon, sous l’autocollant qui se décolle. Pendant qu’il éclaire, vous passez un pinceau sec dans l’assemblage et vous regardez ce qui tombe **sur une feuille blanche**.',
        'Si vous trouvez quelque chose, gardez le sourire et arrêtez le jeu. Le lit reste monté. Les voiles et la guirlande partent dans un sac fermé, les peluches aussi. Les petits objets en tissu qui craignent la machine peuvent passer 72 heures au moins à −20 °C. L’enfant continue de dormir là, avec des draps propres et le lit écarté du mur. Nous traiterons le bois et le matelas au froid, sans rien laisser sur ce qu’il touche.',
      ] },
      { t: 'Le chien, son panier et la place au pied du lit', paras: [
        'Il ronfle sur la couette depuis des années et l’on n’a jamais réussi à l’en empêcher. Quand des boutons apparaissent, c’est donc lui que l’on soupçonne. La puce vit sur l’animal et saute ; la punaise ne saute pas, n’habite pas dans son poil et lui préfère de loin un dormeur à peau nue.',
        'Le panier mérite quand même un examen. Il est rembourré, immobile, et il se trouve à un mètre de votre oreiller. Ouvrez la housse, regardez la mousse, les coutures, le dessous antidérapant. Lavez ce qui se lave à 60 °C. Puis passez un peigne fin dans le pelage : des grains noirs qui rougissent sur un papier humide orientent vers des puces. L’enquête change alors de direction, et notre article [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) prend le relais.',
        'Pour la séance, prévoyez une promenade ou une matinée chez un ami. Dites-nous **quels animaux vivent chez vous**, poissons et cochon d’Inde compris, car le choix de la méthode en tient compte. Le panier attendra sous une bâche, avec le reste des textiles, et le chien retrouvera sa place quand le technicien vous l’indiquera. Au pied du lit, puisque personne n’y peut rien.',
      ] },
      { t: 'Derrière la table de nuit : multiprise, réveil, console', paras: [
        'Regardez ce qui est branché près de votre tête. Un chargeur, une lampe, un réveil, une enceinte, la console de l’aîné. Tout cela chauffe un peu, ne bouge jamais et collectionne les fentes. Une punaise n’est pas attirée par l’électricité ; elle apprécie simplement un abri sombre, sec, à portée du dormeur.',
        'Débranchez avant de toucher. Soulevez la multiprise, inspectez les encoches de fixation et la gaine du câble. Retournez le réveil, regardez les grilles. S’il y a des points noirs, posez l’objet dans un sac transparent, sans le secouer. **Aucun aérosol dans un appareil électrique**, aucune vapeur maison non plus : vous risqueriez un court-circuit pour un résultat médiocre.',
        'Signalez-nous ces appareils au moment de la visite. Une prise murale se contrôle après coupure du courant, un boîtier s’ouvre s’il est prévu pour cela, et le froid localisé rend service là où l’humidité est interdite. Pour l’avenir, décrochez la multiprise du sol et fixez-la à un endroit visible, à trente centimètres du sommier. Vous gagnerez une surface facile à surveiller, et votre table de nuit perdra son nid de câbles.',
      ] },
      { t: 'Le canapé d’exposition de la zone commerciale', paras: [
        'La départementale 14 traverse une importante zone commerciale. On y passe un samedi, on repart avec un canapé d’exposition à moitié prix. Des centaines de visiteurs s’y sont assis, quelques enfants y ont sauté. Le risque lié aux punaises y est faible, car personne n’y dort la nuit ; le modèle de seconde main ou repris à un client est un autre sujet.',
        'Posez la bonne question au vendeur : ce meuble a-t-il été livré chez quelqu’un avant de revenir ? Un retour après livraison a connu un salon, peut-être un dormeur. Demandez à le retourner. Un voile de fond intact, des agrafes d’origine et des coutures propres rassurent. Un voile recousu ou découpé appelle une explication. Notez la réponse **sur le bon de commande**, avec la mention du modèle.',
        'À la maison, laissez-le un moment dans l’entrée ou au garage, retourné sur une bâche claire. Dix minutes de lumière sur les dessous, puis il gagne le séjour. Si vous avez deux canapés à la suite, ne posez pas le nouveau à la place de l’ancien sans avoir nettoyé et regardé la plinthe. Le premier part, ses habitants éventuels restent, et le meuble neuf se fait contaminer en une semaine par l’adresse qu’on lui a donnée.',
      ] },
      { t: 'Hameau du Parisis, Arcades, Hauts de Bruyères : la copropriété bien organisée', paras: [
        'Montigny compte plusieurs copropriétés et lotissements privés, chacun avec ses allées, son règlement et ses habitudes. On s’y connaît par la haie ou le parking. Cette proximité est une chance si elle sert à prévenir, un poison si elle sert à commenter. Le jour où des punaises s’installent, tout dépend du premier message envoyé.',
        'Écrivez au syndic avec des éléments vérifiables : numéro du logement, photo, date. Proposez qu’il interroge les occupants des lots attenants par un questionnaire d’une ligne : « avez-vous vu des piqûres ou des taches ? » La réponse arrive plus vite qu’on ne le croit. Quand deux ou trois foyers sont concernés, une date commune pour le traitement des punaises de lit évite des trajets, et **chacun garde son devis et son attestation**.',
        'Dans une rangée de maisons mitoyennes, le raisonnement est horizontal. On contrôle à droite et à gauche, pas au-dessus. Les plans se répètent d’une maison à l’autre, ce qui fait gagner du temps : si la chambre côté jardin est touchée au 12, celle du 14 lui est probablement adossée. Le conseil syndical trouvera sur la page [professionnels](/professionnels) comment organiser ces visites sans mobiliser une assemblée entière.',
      ] },
      { t: 'Une maison en pente, des demi-étages, un plan à dessiner', paras: [
        'Certaines rues du vieux village descendent si fort que les maisons ont dû s’adapter. On entre par la cuisine, on monte quatre marches vers le salon, on en redescend six vers une chambre qui donne sur le jardin. Charmant pour vivre, déroutant pour chercher. Où est « l’étage du dessous » dans une maison pareille ?',
        'Prenez une feuille et dessinez la coupe, comme si vous tranchiez la maison en deux. Placez les lits, puis reliez les pièces qui partagent un mur ou un plancher. On découvre des voisinages inattendus : la tête de lit de la chambre basse se trouve derrière le canapé du salon. Ce croquis de cinq minutes nous évite des allers-retours et **vous évite d’oublier une pièce** au moment du devis.',
        'Les escaliers comptent aussi. Dans ces maisons, ils sont en bois, courts et très empruntés, avec un placard dessous. Regardez l’arrière des contremarches quand elles sont ajourées. Pour la séance, nous partons de la chambre atteinte et suivons le dessin, vapeur en main. Le **traitement des punaises de lit** avance pièce par pièce, sans refermer une porte avant d’en avoir fini avec elle.',
      ] },
      { t: 'Les trois jours qui suivent la séance', paras: [
        'Le technicien est reparti, la chambre sent le propre et vous avez envie de tout nettoyer. C’est le moment de vous asseoir. Selon la méthode employée, il peut vous demander de ne pas laver certaines plinthes ou de ne pas déplacer un meuble. Relisez ses consignes avant de sortir le seau.',
        'Le premier soir, vous dormez dans votre lit. Vous verrez peut-être un insecte le lendemain ou trois jours après. Cela arrive : tous ne sont pas sortis de leur cachette, et des œufs intacts vont encore éclore. Notez l’heure et l’endroit, prenez la photo, transmettez-la si vous avez un doute. **Ne complétez pas avec un produit du commerce**, il brouillerait ce qui a été mis en place.',
        'Gardez les sacs de linge propre fermés jusqu’au second passage et sortez les vêtements au fur et à mesure. Reportez l’invitation du samedi et le baby-sitting avec nuitée. En revanche, vivez : cuisinez, recevez pour le goûter, travaillez à votre bureau. Le second passage, 10 à 15 jours plus tard, vise les larves de l’intervalle. Notre article [pourquoi elles reviennent](/blog/punaises-de-lit-reviennent-apres-traitement) explique la différence entre une éclosion attendue et une vraie rechute.',
      ] },
      { t: 'Grands-parents en pleine forme, chambre d’amis très occupée', paras: [
        'Entre 2012 et 2023, les Ignymontains de 65 à 79 ans sont passés de 1 246 à **2 217**. Ils partent en groupe au printemps, gardent les petits en juillet, hébergent un neveu à la rentrée. Leur chambre d’amis reçoit parfois plus de dormeurs différents que n’importe quelle autre pièce de la famille.',
        'Accrochez un carnet derrière la porte. Date, nom du dormeur, date du contrôle. Le geste amuse les enfants, qui adorent signer comme à l’hôtel. Il vous permet surtout de remonter le fil sans vous tromper d’une semaine. Entre deux séjours, laissez le lit nu, avec sa housse claire, et la couverture pliée dans l’armoire. Au retour d’un voyage, la valise n’entre pas dans cette chambre : **elle a sa place au garage**, ouverte, jusqu’à ce que quelqu’un l’ait regardée.',
        'Partagez aussi l’information dans les deux sens. Si votre petite-fille se plaint après un séjour, on vérifie sa chambre et la vôtre sans chercher de coupable. Si c’est vous qui trouvez une tache, prévenez les parents avant les prochaines vacances, pas après. Un grand-père qui annonce « j’ai fait venir quelqu’un, tout est en ordre, voici l’attestation » rassure mieux qu’un grand-père qui se tait. Et si la visite dépasse vos forces, nous pouvons caler le rendez-vous un jour où l’un de vos enfants est présent, soir ou samedi compris.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Montigny-lès-Cormeilles : le calendrier type d’une famille face aux punaises de lit',
    intro: 'Supposons un couple, trois enfants et un chien, dans un quatre-pièces en copropriété. La cadette de six ans dort dans un lit cabane. Son père trouve une mue dans l’échelle un samedi matin.',
    etapes: [
      { t: 'Samedi, 10 h', x: 'La mue est glissée dans un sachet, le lit photographié. Personne ne démonte la cabane. Un message avec les images part au 07 68 07 72 19.' },
      { t: 'Samedi après-midi', x: 'Nous répondons, week-end compris. Nombre de chambres, animaux, voisins : le devis gratuit se construit sur ces éléments, et le prix est arrêté avant tout déplacement.' },
      { t: 'La semaine de préparation', x: 'Une chambre par soir. Linge à 60 °C, sacs numérotés, dessous de lits vidés. Le syndic reçoit un courriel de trois lignes.' },
      { t: 'La matinée de la séance', x: 'Les enfants sont en classe, le chien en promenade. Le lit cabane passe au froid, les plinthes à la vapeur. Les deux autres chambres sont inspectées de près.' },
      { t: 'L’intervalle de 10 à 15 jours', x: 'La cadette retrouve son lit, sans ses voiles. Chaque dimanche, elle tient la lampe pendant que son père regarde l’échelle.' },
      { t: 'Le retour du technicien', x: 'Il reprend chaque assemblage. Aucune trace nouvelle : la famille reçoit l’attestation, et l’année de garantie s’ouvre. Les voiles reviennent, lavés.' },
    ],
  },
  choisir: {
    titre: 'Montigny-lès-Cormeilles : l’entreprise à retenir pour vos punaises de lit, critère par critère',
    intro: 'Deux devis sur la table, des enfants qui se grattent, une décision à prendre avant ce soir. Voici de quoi trancher sans regretter.',
    criteres: [
      { t: 'La rapidité de la réponse, pas la précipitation', x: 'Une urgence appelle un conseil immédiat, puis un rendez-vous réfléchi. Méfiez-vous de qui veut encaisser avant d’avoir vu une seule photo.' },
      { t: 'Le coût pour toute la famille', x: 'Le nombre de pièces détermine la somme. Repère : un studio ou un T1 commence à **290 € TTC** chez nous. Pour un logement familial, demandez un devis, il est gratuit.' },
      { t: 'La prise en compte des enfants et des animaux', x: 'On doit vous interroger sur leur âge, leurs allergies, le chien. Le froid et la vapeur évitent l’insecticide sur les couchages.' },
      { t: 'La qualification', x: 'Le Certibiocide autorise un technicien à utiliser des insecticides professionnels. Une société de désinsectisation en règle le produit dès qu’on le demande.' },
      { t: 'Le suivi', x: 'Deux passages compris, un numéro qui répond, une réaction claire si une trace apparaît entre-temps. Un exterminateur qui disparaît après la première visite n’a fait que la moitié du chemin.' },
      { t: 'Les engagements écrits', x: 'Un an de garantie et une attestation datée. Demandez-les au même moment que le prix : ils font partie de ce que vous achetez.' },
    ],
  },
  faq: [
    { q: 'Le chien peut-il être piqué par des punaises de lit ?', a: 'Oui, cela peut arriver, mais l’insecte cherche d’abord les humains et ne vit pas dans un pelage. Si votre chien se gratte, pensez en premier aux puces et passez-lui un peigne fin. Contrôlez tout de même son panier, surtout s’il se trouve à côté de votre lit, et lavez la housse à 60 °C.' },
    { q: 'Faut-il démonter le lit cabane avant votre arrivée ?', a: 'Non, laissez-le monté. Chaque pièce déplacée peut emporter un insecte vers une autre chambre. Retirez seulement les tissus, la guirlande et les jouets. Le technicien vous dira, après inspection, quels éléments doivent être ouverts. Prévoyez la clé fournie avec le meuble, si vous l’avez encore.' },
    { q: 'Je vois encore une punaise trois jours après le premier passage : est-ce un échec ?', a: 'Pas forcément. Certains insectes sortent plus tard, et des œufs peuvent éclore pendant l’intervalle. C’est la raison d’être de la seconde visite. Photographiez, notez l’endroit et envoyez-nous l’information. Évitez les bombes du commerce et gardez vos habitudes de sommeil, afin que le contrôle suivant reste fiable.' },
    { q: 'Un ordinateur ou une console peuvent-ils abriter des punaises ?', a: 'C’est possible lorsqu’ils restent près d’un lit ou d’un canapé touché, mais ce n’est pas leur cachette habituelle. Débranchez, regardez les grilles et les pieds avec une lampe, sans ouvrir l’appareil. N’y projetez ni vapeur ni spray. Montrez-le au technicien, qui choisira une technique compatible avec l’électronique.' },
    { q: 'Peut-on inviter des enfants à goûter pendant le traitement des punaises de lit ?', a: 'Oui, dans le séjour ou au jardin, sans passage par les chambres traitées. Accrochez les manteaux dans l’entrée et évitez que les sacs traînent sur les lits. Pour une nuit complète, attendez la fin du suivi. Un mot aux parents relève de votre choix ; s’ils posent la question, une réponse franche rassure plus qu’un silence.' },
    { q: 'Comment parler des punaises de lit à un enfant de six ans ?', a: 'Avec des mots simples et des faits. Dites qu’un petit insecte s’est installé dans le lit, qu’il ne reste pas sur la peau et qu’un professionnel va s’en occuper. Confiez-lui une mission, comme tenir la lampe ou numéroter les sacs. Évitez les photos agrandies le soir, et gardez le rituel du coucher tel qu’il est.' },
  ],
}
export default plus
