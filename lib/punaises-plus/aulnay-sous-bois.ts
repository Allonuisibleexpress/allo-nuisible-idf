import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93005',
  signes: {
    titre: 'Chercher les punaises de lit à Aulnay-sous-Bois : pavillon ou appartement, les bons endroits',
    intro: 'De part et d’autre de la voie ferrée, on ne dort pas dans les mêmes murs. L’insecte, lui, laisse les mêmes signatures. Voici comment les lire dans une maison du sud comme dans un appartement du nord.',
    items: [
      'Six pattes, un corps plat comme une paillette de son, aucune aile. Dans une chambre de **Chanteloup**, dévissez la boule qui coiffe le pied de lit ancien : le creux en dessous est sa cachette rêvée.',
      'Les plus jeunes mesurent 1,5 mm et passent dans la maille d’un tissu lâche. Étirez le bord du matelas entre deux doigts et cherchez un point clair qui avance.',
      'Une femelle en dépose 200 à 500 au cours de sa vie, toujours à l’abri. Dans un pavillon des années 1920, inspectez le **revers des lames** d’un lit en bois et l’escalier qui y conduit.',
      'Comme du poivre humide tombé sur la couture. À la **Rose-des-Vents**, regardez la tranche du sommier côté radiateur, puis la grille d’aération de la chambre.',
      'Trois boutons rapprochés, un poignet gonflé : l’allure varie d’un enfant à l’autre. Un frère indemne ne prouve pas que son lit est sain, il réagit peut-être moins.',
      'Insectes de toutes tailles, peaux, grains noirs : le cœur du problème. Dans un sous-sol aménagé, pensez au clic-clac des soirées pyjama, ouvert en grand et retourné.',
    ],
  },
  chiffres: {
    titre: 'Ce que le recensement dit d’Aulnay à qui cherche des punaises de lit',
    intro: 'Grandes maisons, familles, habitants installés de longue date : peu de villes du département ont ce profil. Neuf chiffres de l’Insee suffisent à le montrer. Aucun ne mesure la présence de l’insecte, tous aident à deviner son trajet.',
    lignes: [
      { i: 'Maisons', v: '13 095, soit 39,4 %', x: 'Ici, l’escalier compte autant que le palier : l’insecte monte à l’étage avec le linge, la couette ou un dormeur qui change de chambre.' },
      { i: 'Logements de cinq pièces ou plus', v: '6 790, soit 21,5 %', x: 'Un sur cinq. Chaque pièce supplémentaire est un lit possible, donc une ligne de plus sur la feuille d’inspection.' },
      { i: 'Ménages en place depuis dix ans ou plus', v: '16 642, soit 52,8 %', x: 'Un ménage sur deux n’a pas déménagé récemment : l’insecte arrive alors avec un visiteur, un meuble ou un voyage.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '19,7 ans', x: 'Assez pour qu’une chambre d’enfant devienne un débarras, puis une chambre d’amis. C’est la pièce que l’on oublie de citer.' },
      { i: 'Couples avec enfants', v: '11 234, soit 35,4 % des ménages', x: 'Lits à tiroir, lits en hauteur, matelas de cousins : le nombre de couchages dépasse celui des habitants.' },
      { i: 'Enfants de moins de 15 ans', v: '19 705, soit 22,5 % de la population', x: 'Peluches et cartables circulent. Le froid et la vapeur évitent de mettre un produit près d’eux.' },
      { i: 'Logements achevés de 1946 à 1970', v: '11 304, soit 36,2 %', x: 'La première génération du parc. Maison ou immeuble, commencez par les plinthes d’époque : celles qui se décollent méritent un coup de lampe.' },
      { i: 'Ancienneté moyenne en HLM', v: '16,0 ans', x: 'Au nord, on reste. Une visite d’étage s’organise mieux entre voisins qui se tutoient depuis l’école des enfants.' },
      { i: 'Chambres d’hôtel au 1er janvier 2026', v: '380, dans 5 hôtels', x: 'La clientèle de passage dort une nuit et repart tôt. Un contrôle entre deux clients vaut mieux qu’une fermeture en haute saison.' },
    ],
    note: 'Origine des chiffres : Insee, recensement de la population 2023, et hôtels ouverts au 1er janvier 2026. Les études sur les punaises de lit en France figurent, elles, dans notre [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Aulnay : du F5 au nord au pavillon du sud',
    intro: 'Un **traitement des punaises de lit** commence par deux questions : où dorment les gens, et par où passent-ils ? Ce tableau résume ce que les réponses changent.',
    lignes: [
      { l: 'Pavillon des lotissements du sud', risque: 'Chambres à l’étage, rampe d’escalier, lit d’appoint', methode: '**Vapeur sèche** sur le bois, froid sur chaque couchage', preparer: 'Lister tous les lits, y compris pliants' },
      { l: 'Maison ancienne du Vieux Pays', risque: 'Poutres, alcôve, volets intérieurs', methode: 'Chaleur dans les fissures, avancée lente', preparer: 'Dépoussiérer les poutres accessibles, à sec' },
      { l: 'Grand appartement à la Rose-des-Vents ou aux Étangs', risque: 'Deux chambres d’enfants, cloison commune, gaine', methode: 'Protocole **mixte** le même matin dans toutes les chambres', preparer: 'Un sac de linge par enfant, à son nom' },
      { l: 'Pavillon social des Perrières ou des Ormes', risque: 'Mitoyenneté, étage, cellier', methode: 'Contrôle de la maison accolée avec le bailleur', preparer: 'Informer les voisins de part et d’autre' },
      { l: 'Studio du Centre-Gare', risque: 'Canapé-lit, valise sous le meuble', methode: '**Cryogénie** en une séance, plinthes comprises', preparer: 'Sortir la valise du dessous, l’ouvrir dans la douche' },
      { l: 'Sous-sol transformé en chambre d’ado', risque: 'Moquette, banquette, fauteuil de jeu', methode: 'Froid sur les assises, vapeur au bord de la moquette', preparer: 'Débrancher et dégager l’arrière du bureau' },
    ],
    fin: 'Pour une maison, le devis dépend du nombre de pièces où l’on dort, pas de la surface du jardin. Il est gratuit. Studio et T1 commencent à **290 € TTC** ; [le détail des tarifs](/tarifs/punaises-de-lit) est en ligne.',
  },
  guide: {
    titre: 'Aulnay-sous-Bois et les punaises de lit : le guide des familles, étage par étage',
    intro: 'Une grande maison ou un grand appartement donne à l’insecte de l’espace. Elle vous en donne aussi, à condition de savoir l’utiliser.',
    blocs: [
      {
        t: 'Dessiner la maison avant de la fouiller',
        paras: [
          'Prenez une feuille et tracez chaque niveau, même grossièrement. Placez les lits, les canapés, les fauteuils où l’on s’endort devant un film. Ajoutez une croix là où quelqu’un a été piqué, avec la date. Ce dessin de cinq minutes évite l’erreur classique, celle de vider l’armoire du haut alors que la colonie se tient dans le salon. **Les croix se regroupent**, et leur centre désigne la première pièce à inspecter.',
          'Cherchez ensuite les liens. La chambre du bas et celle du haut n’ont peut-être rien en commun, sinon une couette qu’on se prête. Le canapé où le père fait la sieste reçoit aussi le chat, le plaid et le sac de sport. Tirez un trait entre les pièces qui échangent du textile. Une punaise marche peu ; elle préfère qu’on la porte.',
          'Envoyez-nous la photo de ce plan avec celle de l’insecte. Il remplace dix minutes de questions et permet de préparer un devis juste. Le jour venu, le technicien le complète et vous le rend, avec les foyers trouvés et les zones traitées. Conservez-le contre la porte du placard : si un bouton apparaît au printemps suivant, vous saurez en un coup d’œil ce qui a été fait. Nos conseils pour [repérer une infestation](/blog/comment-savoir-si-on-a-des-punaises-de-lit) complètent l’exercice.',
        ],
      },
      {
        t: 'Travailler à Roissy : le badge, l’uniforme et le vestiaire',
        paras: [
          'Aulnay se trouve à quelques kilomètres de l’aéroport, et certains foyers y ont un parent en horaires décalés. Bagagerie, nettoyage de cabine, hôtellerie, accueil : ces métiers approchent chaque jour des centaines de bagages. Le risque reste modeste, mais il se gère en rentrant, dans les **trois premiers mètres** du logement. Un portemanteau près de la porte, un panier fermé, une paire de chaussures qui ne franchit pas le couloir.',
          'L’uniforme va directement en machine, à 60 °C si l’étiquette l’autorise. S’il ne supporte que l’eau tiède, demandez à votre employeur un second jeu pour laisser au premier le temps d’un passage au froid. Le sac de travail se vide sur une table claire, pas sur le lit pendant que l’on raconte sa journée. Une fois par mois, retournez-le et regardez ses coutures.',
          'Vous dormez le matin ? Prévenez la famille de ne pas faire la chambre à votre place : vous êtes le mieux placé pour voir un insecte sur le drap. Et si un collègue vous confie qu’il a des punaises chez lui, remerciez-le. Il n’est pas dangereux de travailler à ses côtés, comme l’explique notre page sur les [punaises au travail](/blog/punaises-de-lit-au-travail). Espacez simplement vos manteaux et parlez-en au responsable du vestiaire, qui pourra faire vérifier les bancs et les casiers.',
        ],
      },
      {
        t: 'La chambre de l’adolescent : négocier l’accès, regarder sans juger',
        paras: [
          'La porte est fermée, le linge forme une dune, le fauteuil de jeu n’a pas bougé depuis Noël. À quinze ans, on préfère se gratter que d’ouvrir sa chambre à ses parents. Commencez donc par la vérité : les punaises s’installent aussi bien dans une chambre rangée. **Il ne s’agit pas de ménage, il s’agit de sommeil.** Montrez-lui une photo de l’insecte et confiez-lui la lampe.',
          'Laissez-le mener la fouille. Il connaît ses cachettes : le tiroir sous le lit, la housse de guitare, le tapis de sport roulé, le repose-tête du fauteuil. Les coussins de jeu ont une mousse épaisse et des coutures larges ; c’est le premier endroit à examiner après le matelas. Une affiche fixée au mur au-dessus de l’oreiller mérite d’être décrochée d’un coin.',
          'Convenez ensuite d’un contrat limité. Le linge du sol part à la machine, les vêtements propres vont en sac, la console reste branchée. Pas question de jeter ses affaires ni d’en parler au collège. Pour les nuits chez les copains, une règle provisoire : on reçoit, on ne va pas dormir ailleurs, jusqu’au second passage. Si un ami a déjà dormi là, un message aux parents, simple et factuel, lui rendra service.',
        ],
      },
      {
        t: 'Les Perrières, les Ormes : une maison mitoyenne n’est pas une île',
        paras: [
          'Au cœur des quartiers nord, on trouve aussi des pavillons. Accolés par le garage ou par la chambre, ils ont l’air indépendants, mais partagent un mur, parfois un vide sous toiture. Une punaise ne traverse pas une brique pleine ; elle profite en revanche d’un fourreau électrique, d’une fissure ou d’une réparation inachevée. Demandez à votre voisin si le lit de sa fille touche le même mur que le vôtre. **Cette question vaut une visite.**',
          'Le bailleur gère ces maisons comme ses immeubles, mais les signalements y arrivent plus tard, car on se croit seul concerné. Écrivez-lui en citant les deux adresses, avec l’accord du voisin. Proposez deux dates. Une demande déjà organisée se traite plus vite qu’une plainte.',
          'Restent les annexes, qui font le charme de ces logements : le cellier, l’abri, la véranda bricolée. Les punaises n’y vivent pas, faute de dormeur, sauf si un matelas y patiente. Sortez-les de l’équation en y laissant ce qui s’y trouve déjà, sans rien ajouter depuis la chambre. Un va-et-vient d’affaires entre la maison et l’abri transforme un problème de couchage en puzzle, et rallonge d’autant la recherche.',
        ],
      },
      {
        t: 'Vendre, hériter, vider la maison des parents',
        paras: [
          'Dans une ville où les propriétaires sont chez eux depuis 19,7 ans en moyenne, chaque succession ouvre une maison pleine. On partage la commode, on emporte le fauteuil de la grand-mère, on dort sur place le temps de trier. Trois générations de meubles partent alors vers trois adresses. Prenez une heure, avant le partage, pour inspecter **ce qui se trouvait dans les chambres**.',
          'Commencez par le lit du parent, surtout s’il vivait seul. Il n’avait peut-être rien dit, rien vu, ou cru à une allergie. Soulevez le matelas, écartez la table de nuit, regardez derrière le crucifix ou le cadre de mariage. Un meuble suspect ne part ni chez un cousin, ni chez une association. Photographiez-le, laissez-le en place et demandez-nous un avis.',
          'Si la maison est mise en vente, traitez avant les visites. Un acheteur qui découvre des points noirs dans une chambre s’imagine le pire ; une attestation datée ramène la question à sa juste taille. L’inspection d’une maison vide demande aussi de la méthode, car l’insecte, privé de repas, peut attendre plusieurs mois dans une fente. Dites-nous depuis quand personne n’y dort : le traitement des punaises de lit dans une maison vide ne se conduit pas comme dans une maison habitée. Nous adapterons la recherche, et vous rendrez les clés l’esprit tranquille.',
        ],
      },
      {
        t: 'Anniversaire, mariage, fête : quinze personnes à coucher',
        paras: [
          'Les grandes maisons servent à cela : on pousse la table, on aligne les matelas gonflables, on retrouve les cousins de Lille et de Marseille. Personne n’ira demander aux invités l’état de leur chambre. Mieux vaut préparer la pièce. Un drap clair sur chaque couchage, une corbeille pour les affaires, un portant près de la porte. Les sacs restent au sol sur le carrelage de l’entrée, **pas empilés sur votre lit** comme on le fait pour les manteaux.',
          'Le lendemain, une demi-heure suffit. Retirez les draps en les roulant vers l’intérieur, regardez-les à la fenêtre ([à quoi ressemblent les taches](/blog/taches-noires-draps-punaises-de-lit)), lavez le tout à 60 °C. Dégonflez les matelas et inspectez les soudures, puis rangez-les secs dans leur sac. Notez quelle famille a dormi où ; si des piqûres apparaissent la semaine suivante, un simple appel fera gagner du temps à tout le monde.',
          'L’inverse arrive aussi. Vous avez des punaises et le mariage est dans dix jours. Ne cachez rien à ceux que vous logez : ils préféreront un canapé ailleurs. Appelez-nous vite, car une urgence de ce genre se planifie mieux avec quelques jours d’avance, et sachez qu’un traitement des punaises de lit demande ses deux passages avant de rouvrir la chambre. La fête, elle, peut se tenir au jardin sans la moindre inquiétude.',
        ],
      },
      {
        t: 'Au nord comme au sud, bien vieillir dans son lit',
        paras: [
          'L’Insee recense 3 062 Aulnaysiens de 80 ans ou plus. Beaux couchages lourds, sommiers tapissiers, couvre-lits cousus main : leur chambre a été équipée pour durer. Elle a aussi des recoins que l’on n’atteint plus quand le dos proteste. L’aide à domicile change les draps mais ne retourne pas le matelas ; la famille passe le dimanche, au salon. **Personne n’est en tort, et personne ne regarde.**',
          'Fixez une date dans l’année, le changement d’heure par exemple. Ce jour-là, un enfant ou un voisin éclaire les quatre coins du lit, le fauteuil de lecture et le dessous du chevet. Dix minutes, puis le café. Si des traces apparaissent, ne parlez pas d’invasion : décrivez ce que vous voyez, dites qu’un technicien peut s’en occuper et que rien ne sera jeté.',
          'Pour l’intervention, signalez une oxygénothérapie, une canne, un lit réglable ou un animal. Nous choisissons alors la technique et l’ordre des pièces en conséquence, le plus simplement possible. Le [froid](/services/cryogenie-punaises-de-lit) convient bien à une chambre où l’on souhaite éviter tout produit. Notre exterminateur déplace les meubles, les remet à leur place exacte et explique à voix haute ce qu’il fait. Un proche peut assister à la visite ou la suivre au téléphone.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un pavillon aulnaysien traité contre les punaises de lit : six dates sur le calendrier',
    intro: 'Situation type : une maison à étage, quatre chambres, un couple, deux adolescents et un grand-père. Deux personnes piquées sur cinq.',
    etapes: [
      { t: 'Le plan', x: 'La mère dessine les deux niveaux et photographie un insecte trouvé sur le palier. Les deux images arrivent sur notre WhatsApp en même temps.' },
      { t: 'Le chiffrage', x: 'Quatre chambres, un canapé, un fauteuil de grand-père : le devis gratuit précise les pièces inspectées et celles que l’on traite. Le montant est connu avant la route.' },
      { t: 'La semaine du linge', x: 'Un cycle à 60 °C par soir, un membre de la famille à la fois. Les couettes trop grandes attendent en sac fermé notre passage.' },
      { t: 'La matinée du traitement', x: 'Le technicien monte l’escalier marche après marche, puis ouvre les chambres dans l’ordre des piqûres. Froid pour les lits, vapeur pour le bois.' },
      { t: 'La vérification', x: 'Dix à quinze jours plus tard, il revoit toutes les chambres, même celles restées saines. Les larves nées entre-temps sont visées à ce moment.' },
      { t: 'Le reste de l’année', x: 'Chacun inspecte son propre lit le premier du mois. La garantie d’un an couvre les pièces traitées, attestation à l’appui.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Aulnay : six questions à poser à l’entreprise avant de choisir',
    intro: 'Confier un traitement des punaises de lit mérite quelques notes sur un papier. Une société de désinsectisation qui connaît les maisons comme les immeubles n’aura aucun mal à y répondre.',
    criteres: [
      { t: '« Combien de pièces regardez-vous ? »', x: 'Dans une maison, la bonne réponse est : toutes celles où l’on dort, même une fois par an. Le traitement, lui, se limite à ce qui est atteint.' },
      { t: '« Le prix peut-il changer chez moi ? »', x: 'Demandez que le total soit écrit avant la visite. Pour un studio ou un T1, nous partons de **290 € TTC** ; une maison reçoit son propre devis.' },
      { t: '« Quand revenez-vous ? »', x: 'Dix à quinze jours après, parce que les œufs ont besoin de 7 à 15 jours pour éclore. Ce rendez-vous est compris chez nous.' },
      { t: '« Que mettez-vous dans la chambre du bébé ? »', x: 'Le froid et la vapeur suffisent dans bien des cas. Si un insecticide est envisagé ailleurs, le technicien doit dire où, et pourquoi.' },
      { t: '« Qui vient, exactement ? »', x: 'Une personne titulaire du **Certibiocide**, dont le nom figure sur le certificat. Vous pouvez le vérifier sur le pas de la porte.' },
      { t: '« Et si elles reviennent en mai ? »', x: 'La réponse doit être écrite. Notre garantie dure un an sur les pièces traitées, avec une attestation que vous gardez.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles s’installer dans un garage ou un abri de jardin ?', a: 'Elles n’y restent pas d’elles-mêmes, car elles ont besoin d’un dormeur à proximité. Elles peuvent en revanche y survivre plusieurs mois dans un matelas ou un canapé stocké. Ne transférez donc aucun meuble suspect au garage. Laissez-le dans la chambre jusqu’à la visite, et faites contrôler ce qui y dort déjà depuis longtemps.' },
    { q: 'Combien de chambres faut-il traiter dans un pavillon d’Aulnay ?', a: 'Seulement celles où l’insecte est présent, mais il faut toutes les inspecter. Une punaise suit les dormeurs et peut avoir changé d’étage. Le technicien examine chaque couchage, puis vous montre ce qu’il a trouvé. Le devis tient compte des pièces annoncées ; signalez aussi le canapé, le sous-sol et la chambre d’amis dès le premier message.' },
    { q: 'Mon enfant peut-il dormir chez un ami pendant le traitement ?', a: 'Mieux vaut patienter jusqu’au second passage. Son sac ou son pyjama pourrait transporter un insecte dans une autre famille. S’il doit absolument partir, donnez-lui des vêtements sortis directement du sèche-linge et un sac neuf. À la maison, il garde son propre lit : changer de chambre étend le problème au lieu de le réduire.' },
    { q: 'La vapeur d’un nettoyeur domestique suffit-elle contre les punaises ?', a: 'Non, pas de manière fiable. Le jet refroidit vite, mouille le tissu et peut projeter les insectes plus loin. Une vapeur sèche professionnelle garde sa chaleur au contact et avance lentement le long des coutures. Utilisez plutôt votre temps à laver le linge à 60 °C et à dégager les murs avant notre arrivée.' },
    { q: 'Faut-il prévenir l’acheteur d’une maison qui a eu des punaises de lit ?', a: 'La transparence est la meilleure option. Remettez l’attestation de traitement avec les autres documents de la maison et indiquez la date des deux passages. Un problème réglé, prouvé par écrit, inquiète peu. Un problème caché puis découvert peut ouvrir un conflit. Pour la portée juridique exacte, interrogez le notaire chargé de la vente.' },
    { q: 'Peut-on traiter un fauteuil ancien sans abîmer le tissu ?', a: 'Oui, le froid convient bien aux tissus délicats, car la neige carbonique passe de l’état solide à l’état gazeux sans mouiller. Un essai sur une partie cachée permet de vérifier la tenue des couleurs. Les bois sculptés reçoivent une vapeur dosée. Signalez-nous la valeur du meuble, même sentimentale, avant de commencer.' },
  ],
}
export default plus
