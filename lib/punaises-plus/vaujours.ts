import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93074',
  signes: {
    titre: 'Punaises de lit à Vaujours : six signes à vérifier avant d’accuser les moustiques',
    intro: 'Un bricoleur sait qu’un bon diagnostic précède la caisse à outils. Tournevis pour ouvrir le lit, lampe pour éclairer, téléphone pour garder une trace : voici ce qu’il faut chercher, dans un pavillon du coteau comme en résidence.',
    items: [
      'Son dos plat est strié en travers, sa couleur tire sur la rouille. Dans un lit à caisson fabriqué maison, elle s’abrite entre deux planches vissées : desserrez, regardez, resserrez.',
      'On les appelle larves, mais elles ont déjà la forme de l’adulte, en miniature. Dans un lit parapluie, cherchez-les dans le pli du fond et sous les bandes agrippantes.',
      'Un œuf seul ne se remarque pas ; une dizaine côte à côte forme une petite croûte blanche. Contrôlez la tête de vis enfoncée dans un panneau de lit, là où le bois fait un creux.',
      'Un feutre noir qui aurait goutté derrière le lit. Sur un lambris verni, elles restent en relief ; sur un papier intissé, elles pénètrent. Suivez-les jusqu’à la baguette d’angle.',
      'Une piqûre au jardin se remarque dans l’heure ; celles du lit se découvrent au réveil. Si toute la maison dort et que la même personne est marquée, inspectez son couchage en premier.',
      'Plusieurs générations réunies dans un joint : l’insecte a fait souche. Dans une résidence récente du **Vert-Galant**, soulevez la barre de seuil entre la chambre et le couloir.',
    ],
  },
  chiffres: {
    titre: 'Vaujours a changé en onze ans : ce que cela signifie face aux punaises de lit',
    intro: 'De 2 725 résidences principales en 2012 à 3 257 en 2023, la commune a grandi vite. Des immeubles sont sortis de terre, des locataires sont arrivés, et les pavillons ne sont plus seuls à donner le ton.',
    lignes: [
      { i: 'Logements achevés de 2006 à 2020', v: '955, soit 29,6 %', x: 'La tranche d’âge la plus représentée de la ville. Peu de fissures, mais des plinthes clipsées et des barres de seuil à soulever.' },
      { i: 'Locataires', v: '1 488, contre 1 058 en 2017', x: 'Ils forment désormais 45,7 % des ménages. Pour eux, le devis doit pouvoir être transmis à un tiers.' },
      { i: 'Ancienneté moyenne des locataires', v: '6,8 ans', x: 'Le renouvellement est rapide. Chaque entrée dans les lieux mérite son tour de lampe, chaque sortie aussi.' },
      { i: 'Ménages arrivés depuis 2 à 4 ans', v: '858, soit 26,3 %', x: 'Un quart de la commune a emménagé récemment. Les cartons jamais ouverts sont à regarder avant de les descendre au garage.' },
      { i: 'Maisons', v: '1 333, soit 37,9 %', x: 'Leur nombre ne bouge presque pas, mais leurs occupants les agrandissent : un comble aménagé devient une chambre de plus à contrôler.' },
      { i: 'Studios et logements d’une pièce', v: '376, soit 11,5 %', x: 'Ils étaient 254 en 2017. Une surface réduite, un traitement concentré, un tarif qui débute à 290 € TTC.' },
      { i: 'Habitants de moins de 15 ans', v: '1 903, soit 23,8 %', x: 'Siestes chez l’assistante maternelle, nuits chez les cousins : les enfants dorment à plusieurs adresses.' },
      { i: 'Familles monoparentales', v: '449, contre 276 en 2012', x: 'Deux logements, un même sac d’école. Les parents ont intérêt à partager l’information sans délai.' },
      { i: 'Logements vacants', v: '225, soit 65 de moins qu’en 2017', x: 'La ville se remplit. Un logement qui rouvre après une longue fermeture se visite avec la même exigence qu’un autre.' },
    ],
    note: 'Ces valeurs figurent au recensement 2023 de l’Insee, avec les années 2012 et 2017 pour comparaison. Elles renseignent sur les murs et sur les ménages, et sur rien d’autre. La réalité de l’insecte en France est documentée dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Pavillon, résidence, maison du centre : votre traitement des punaises de lit à Vaujours',
    intro: 'Nous adaptons l’outil au support. Un panneau aggloméré, un lambris de sapin et un matelas à mémoire de forme ne se travaillent pas de la même manière.',
    lignes: [
      { l: 'Pavillon des Marlières avec comble aménagé', risque: 'Lit sous pente, trappe, escalier escamotable', methode: '**Cryogénie** sur les lits, vapeur autour de la trappe', preparer: 'Dégager l’accès au comble et y laisser la lumière' },
      { l: 'Résidence récente du Vert-Galant', risque: 'Barres de seuil, plinthes clipsées, canapé', methode: 'Froid sur les tissus, **vapeur sèche** au ras du sol', preparer: 'Prévenir le syndic ou le gestionnaire de l’immeuble' },
      { l: 'Maison ancienne près de Saint-Nicolas', risque: 'Lambris, plancher, meubles de famille', methode: 'Chaleur sèche en plusieurs lignes, froid sur la literie', preparer: 'Retirer cadres et bibelots des murs de la chambre' },
      { l: 'Logement d’une assistante maternelle', risque: 'Lits d’appoint, tapis d’éveil, coin sieste', methode: 'Sans insecticide dans l’espace des enfants', preparer: 'Convenir d’une date hors accueil, le samedi par exemple' },
      { l: 'Studio loué près de la gare', risque: 'Couchage unique, penderie, cloison du voisin', methode: 'Pièce traitée en entier, mitoyens contrôlés', preparer: 'Alerter le bailleur par écrit avec deux photos' },
      { l: 'Chambre où l’on a déjà vaporisé une bombe', risque: 'Insectes dispersés, pièces voisines, couloir', methode: 'Protocole **mixte** après une recherche élargie', preparer: 'Garder l’emballage du produit et noter la date d’emploi' },
    ],
    fin: 'Vous avez déjà commencé quelque chose ? Dites-le sans gêne, y compris si le résultat vous déçoit. Le technicien a besoin de savoir ce qui a été bouché, démonté ou vaporisé. Notre dossier sur les [insecticides](/blog/insecticide-punaises-de-lit) explique ce qui sépare un produit de rayon d’un produit professionnel.',
  },
  guide: {
    titre: 'Le guide vaujourien des punaises de lit : maison, métier, enfants, voiture',
    intro: 'Vaujours est une commune où l’on bricole, où l’on garde des petits et où l’on prend le volant. Ces sept situations suivent ses habitants là où l’insecte pourrait les accompagner.',
    blocs: [
      {
        t: 'Bricoleur averti : ce que vos outils peuvent faire, et ce qu’ils ne feront pas',
        paras: [
          'Un propriétaire qui a posé son carrelage lui-même n’appelle pas quelqu’un pour un insecte de six millimètres. Il ouvre un forum, commande une poudre, sort le nettoyeur vapeur de la salle de bains. L’énergie est louable. Elle devient coûteuse quand trois week-ends passent pendant que la colonie, elle, gagne le palier.',
          'Faisons le tri. La **terre de diatomée** agit lentement et n’a pas d’effet sur les œufs ; elle ne règle pas à elle seule une infestation installée, et notre article sur [la poudre et ses limites](/blog/terre-de-diatomee-punaises-de-lit) le détaille. Les odeurs et les boîtiers à ultrasons vendus en ligne n’ont pas fait leurs preuves ([notre dossier](/blog/repulsif-punaises-de-lit)) : l’Anses demande de ne pas considérer les répulsifs comme une méthode de lutte. Quant à la bombe du commerce, elle déplace le problème.',
          'Vos outils servent ailleurs, et ils servent vraiment. Un tournevis pour ouvrir le sommier avant notre venue, une cartouche de joint pour fermer les fentes une fois le second passage terminé, une perceuse pour remplacer des vis par des boulons faciles à défaire. Voilà un partage des rôles intelligent. **Vous préparez et vous finissez ; entre les deux, vous nous laissez la place.** Gardez aussi une trace de ce que vous avez déjà fait, produit par produit. Un technicien qui sait où la poudre a été étalée ne perdra pas une matinée à comprendre pourquoi certaines cachettes sont vides et d’autres pleines.',
        ],
      },
      {
        t: 'Artisans du bâtiment : entrer chez dix clients par semaine sans rien en rapporter',
        paras: [
          'Le tissu artisanal vaujourien est tourné vers le bâtiment. Électriciens, peintres, plaquistes passent leurs journées dans des chambres qui ne sont pas les leurs. On déplace un lit pour atteindre une prise, on protège le parquet avec une couverture, on pose la veste sur le premier appui venu. Un métier de contact, donc un métier où l’on observe.',
          'Quelques habitudes suffisent. La veste reste au fourgon ou sur une poignée de porte. **Les couvertures de protection se rangent dans un bac fermé**, loin des vêtements de rechange, et passent à 60 °C à intervalle régulier. La caisse souple avec ses poches de toile se pose sur un sol nu, jamais sur un couchage. Le soir, la tenue de chantier va de l’entrée à la machine sans visiter la chambre.',
          'Que faire si, en déposant une plinthe, vous découvrez une rangée de points noirs ? Arrêtez, photographiez, prévenez le client. Refermer sans rien dire l’exposerait à un problème plus sérieux, et vous exposerait à y revenir. Proposez-lui de faire traiter la pièce, puis de reprendre votre travail après le contrôle final. Le chantier gagne à attendre deux semaines plutôt qu’à emporter des insectes dans les gravats. De retour au dépôt, videz la caisse, regardez les plis. Cinq minutes, puis l’esprit libre.',
        ],
      },
      {
        t: 'Assistante maternelle : la sieste de quatre enfants, chacun son matelas',
        paras: [
          'Treize heures, les volets se ferment, quatre petits s’endorment dans la même pièce. Le lendemain, une maman montre un bouton sur le bras de sa fille. En une phrase, la confiance de plusieurs familles est en jeu. Une professionnelle de la petite enfance ne peut ni dramatiser, ni balayer la question d’un revers de main.',
          'Votre meilleure protection, c’est un couchage attribué. Un lit par enfant, une étiquette, un drap de couleur propre à chacun, une housse rangée à part. Les doudous rentrent chez eux le vendredi ou restent toute la semaine, mais ne font pas la navette chaque soir. **Un relevé d’inspection affiché dans l’entrée**, avec une date par semaine, rassure davantage qu’un long discours. Il montre que vous regardez avant qu’on vous le demande.',
          'En cas de trace, avertissez les parents ensemble, avec le même message, et suspendez l’usage de la pièce de repos jusqu’à l’avis du technicien. Chaque famille vérifiera de son côté le lit de son enfant. Le traitement des punaises de lit peut se faire par le froid et la vapeur, sans insecticide là où les petits jouent et dorment ([punaises et bébé](/blog/punaises-de-lit-bebe)). Les deux passages s’organisent le soir ou le week-end, pour que l’accueil soit perturbé le moins longtemps possible. L’attestation, transmise aux parents, clôt l’épisode proprement. Vos propres chambres seront inspectées aussi, car la maison ne se divise pas en deux aux yeux de l’insecte.',
        ],
      },
      {
        t: 'La voiture, cette pièce de la maison que l’on oublie d’inspecter',
        paras: [
          'Entre la route de Meaux, la gare du Vert-Galant et l’école, on passe du temps sur la banquette. On y transporte aussi tout ce qui n’a pas de place : le lit d’enfant acheté à Sevran, le sac de sport, la valise du beau-frère, un tapis roulé en travers du coffre. Une voiture peut porter des punaises d’un endroit à l’autre et en garder quelques-unes un moment dans ses coutures.',
          'Elle n’est pourtant pas l’endroit où l’insecte prospère, puisque personne n’y dort chaque nuit. Si vous êtes piqué, commencez toujours par la chambre. L’habitacle vient ensuite : **jonction de l’assise et du dossier, dessous des tapis, vide-poches, housse du siège enfant**. Retirez ce qui traîne, lavez à 60 °C les tissus amovibles, puis regardez une deuxième fois quelques jours après.',
          'N’utilisez pas de fumigène dans un véhicule. Nous ne traitons pas les voitures, mais nous pouvons vous dire si l’insecte photographié sur le siège est bien celui que vous redoutez. Pour l’avenir, protégez le coffre avec une bâche lisse quand vous transportez un meuble, et inspectez ce meuble avant de le charger plutôt qu’à l’arrivée. Un trajet de dix minutes suffit pour qu’un passager change de couture. Les gestes utiles, sans produit, sont réunis dans [punaises de lit en voiture](/blog/punaises-de-lit-voiture).',
        ],
      },
      {
        t: 'Un beau-père, deux filles, trois commodes : réunir deux foyers sans réunir leurs soucis',
        paras: [
          'Elle arrive avec ses enfants dans le pavillon où il vit déjà. On pousse les murs, on aménage le comble, on additionne les meubles. Les familles recomposées ont le sens de la logistique et peu de temps devant elles. Ce qui complique la question des punaises, ce n’est pas la place, c’est la politesse : qui oserait inspecter la commode de l’autre ?',
          'Transformez l’examen en règle commune. **Tout ce qui entre passe par le garage, quel que soit son propriétaire**, y compris vos propres affaires remontées du sous-sol. Les enfants adorent tenir la lampe ; confiez-leur les tiroirs, gardez les matelas. Au bout de l’après-midi, on aura vidé trois commodes, retrouvé un bracelet et, espérons-le, pas le moindre insecte.',
          'Pensez également au logement d’avant. S’il reste loué ou partagé avec l’autre parent, les vêtements continueront à voyager le vendredi soir. Convenez d’un sac lavable et d’un message à envoyer en cas de doute, sans attendre la rentrée. Si le problème se déclare dans les premières semaines, gardez-vous de chercher par quelle famille il est entré. La colonie ne connaît pas les arbres généalogiques. Faites examiner toutes les chambres lors du même rendez-vous, laissez chacun à sa place et prévoyez une housse claire par lit. Une maison réunie autour d’un problème résolu en ressort plutôt soudée.',
        ],
      },
      {
        t: 'Accompagner un proche en résidence médicalisée : le fauteuil, la couverture, la commode',
        paras: [
          'Quitter son pavillon pour une chambre, c’est réduire une vie à quelques objets. Le fauteuil où l’on lisait, la couverture crochetée, une petite commode. Une personne qui change de cadre de vie a besoin de ces repères. L’établissement qui l’accueille, lui, a besoin que rien de vivant ne se glisse dans leurs plis.',
          'Prenez les devants, avec tact. Avant le déménagement, contrôlez le fauteuil sous l’assise et le long du passepoil, lavez la couverture à 60 °C si la laine le supporte, ou confiez-la à un congélateur réglé à −20 °C pendant 72 heures au moins. **Demandez à l’établissement ses consignes pour le mobilier personnel** et suivez-les. Votre parent n’a pas besoin de connaître tous les détails de ces vérifications ; il lui suffit de retrouver son fauteuil.',
          'Le pavillon laissé derrière mérite le même soin. Personne n’y dort, mais des membres de la famille viendront trier, dormir une nuit, emporter un matelas. Faites le tour des chambres avant le premier départ de meuble. En présence de traces, faites traiter sur place, en deux passages, puis reprenez le tri. C’est aussi une manière de rendre service au futur acheteur ou au futur locataire. Nous intervenons au domicile ; pour les établissements de soins, leur direction organise ses propres procédures. À vous, il revient surtout de ne pas laisser la fatigue décider de l’ordre des choses.',
        ],
      },
      {
        t: 'Premier trois-pièces en résidence : vingt voisins et un groupe de messagerie',
        paras: [
          'Près de trois logements vaujouriens sur dix ont été construits entre 2006 et 2020. Dans ces résidences, on se connaît d’abord par téléphone : un groupe pour les colis, les fuites, la place de parking mal garée. Un jour, quelqu’un écrit « personne ne se fait piquer en ce moment ? », et la conversation s’emballe.',
          'Le groupe peut aider s’il est tenu. Un administrateur recueille les réponses en privé, puis publie un résumé sans numéro de porte. **Oui, non, pas encore vérifié : trois réponses suffisent** pour savoir où regarder. Les photos d’insectes circulent, les commentaires sur les gens, non. Quand un cas est confirmé, le message va aussitôt au syndic ou au bailleur, seul capable d’organiser l’accès aux appartements.',
          'Profitez de la jeunesse du bâtiment. Une plinthe clipsée se retire sans dégât, un seuil se dévisse, un doublage percé se rebouche. Signalez ces points au technicien. Il travaille plus vite dans un logement dont on connaît les démontages possibles, et vous évitez une barrière posée au mauvais endroit. Une fois les deux passages réalisés, écrivez une dernière fois au groupe pour dire que c’est terminé. On oublie presque systématiquement ce message, et c’est dommage : il rend confiance à ceux qui n’osaient pas parler de leurs propres boutons, et il montre qu’un traitement des punaises de lit a un début et une fin.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'À Vaujours, les étapes d’un traitement des punaises de lit dans une famille recomposée',
    intro: 'Situation type : un pavillon des Marlières, quatre couchages, un comble aménagé pour l’aînée et des piqûres apparues un mois après l’arrivée des meubles.',
    etapes: [
      { t: 'Samedi matin, au garage', x: 'La lampe révèle des points noirs au dos d’une commode. Deux photos partent au 07 68 07 72 19. Personne ne monte les meubles restants.' },
      { t: 'Le même week-end', x: 'Nous confirmons, posons quelques questions sur le comble et les lits, puis envoyons un devis gratuit, calculé pour l’ensemble des chambres.' },
      { t: 'Trois soirées tranquilles', x: 'Un lit par soir, les draps à 60 °C, les tapis roulés sur place. Le beau-père ouvre les sommiers au tournevis et range les vis dans des pots.' },
      { t: 'Première visite', x: 'Le technicien commence par la commode, monte jusqu’au comble, redescend vers les chambres. Froid pour les matelas, vapeur au pied des lambris.' },
      { t: 'Seconde visite', x: 'Dix à quinze jours plus tard, la trappe et les barres de seuil sont ouvertes de nouveau. Les larves tardives sont éliminées.' },
      { t: 'Les finitions', x: 'Les joints sont refaits, les lits remontés, les housses posées. L’attestation est affichée au garage, à côté de la garantie d’un an.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Vaujours : ce qu’un bon professionnel accepte de vous montrer',
    intro: 'Dans une ville d’artisans, on sait juger un travail à la façon dont il est présenté. Appliquez les mêmes exigences à une société de désinsectisation.',
    criteres: [
      { t: 'Son devis', x: 'Lisible, daté, avec le nombre de pièces. Studio ou T1 à partir de **290 € TTC** ; pour un pavillon, une étude gratuite des photos précède le chiffre.' },
      { t: 'Son agenda', x: 'Deux visites, à dix ou quinze jours d’écart, toutes deux comprises. Les créneaux du soir et du week-end ne coûtent pas plus cher.' },
      { t: 'Ses outils', x: 'Appareil à neige carbonique, générateur de vapeur sèche, produit professionnel : demandez à les voir et à comprendre l’ordre dans lequel ils serviront.' },
      { t: 'Son certificat', x: 'Un exterminateur qui pulvérise sans **Certibiocide** n’a rien à faire dans une chambre. Le document porte un nom et une date.' },
      { t: 'Sa franchise', x: 'S’il pense qu’un matelas peut être gardé, il le dit. S’il ne trouve aucune punaise, il le dit aussi, au lieu de traiter pour rassurer.' },
      { t: 'Son engagement après coup', x: 'Garantie d’un an sur les pièces traitées et attestation remise à la fin. Prenez le temps d’en lire les conditions devant lui.' },
    ],
  },
  faq: [
    { q: 'La terre de diatomée suffit-elle contre les punaises de lit ?', a: 'Non. Elle agit lentement et n’a pas d’effet sur les œufs, ce qui laisse à la colonie le temps de grandir. Elle ne doit jamais être répandue sur un matelas, un oreiller ou des draps. Si vous en avez déjà utilisé, indiquez-nous les endroits concernés : cette information aide à organiser la recherche et le traitement.' },
    { q: 'Je suis assistante maternelle : dois-je arrêter l’accueil en cas de punaises ?', a: 'Suspendez au moins l’usage de la pièce de sieste et prévenez les parents tout de suite. Pour les règles propres à votre agrément, contactez le service qui vous suit. De notre côté, nous pouvons intervenir en dehors des heures d’accueil, par le froid et la vapeur, puis vous remettre une attestation à présenter aux familles.' },
    { q: 'Traitez-vous les voitures contre les punaises de lit ?', a: 'Non, nous intervenons dans les logements et les locaux où l’on dort. Pour un véhicule, videz l’habitacle, lavez les tissus amovibles à 60 °C et examinez les coutures des sièges sous une lampe. N’employez pas de fumigène. Vérifiez surtout votre lit : l’insecte se nourrit pendant la nuit et s’installe près du dormeur.' },
    { q: 'J’ai vaporisé une bombe insecticide hier : faut-il attendre avant de vous appeler ?', a: 'Appelez sans attendre et gardez l’emballage du produit. Aérez la pièce, cessez toute nouvelle pulvérisation et ne changez pas de chambre. Les adultes ont pu se disperser, il faudra donc inspecter aussi le couloir et les pièces voisines. Nous tiendrons compte du produit employé pour choisir entre le froid, la vapeur et un protocole mixte.' },
    { q: 'Un peintre a trouvé des traces derrière une plinthe : que faire du chantier ?', a: 'Mettez-le en pause dans la pièce concernée et photographiez les traces avant tout nettoyage. Les gravats et les bâches restent sur place, dans des sacs fermés. Après confirmation, le traitement comprend deux passages espacés de dix à quinze jours. Les travaux reprennent une fois le contrôle terminé, au moment idéal pour reboucher les fentes.' },
    { q: 'Est-ce une urgence si je n’ai vu qu’une seule punaise ?', a: 'Il faut agir vite, sans paniquer. Une seule femelle peut pondre de 200 à 500 œufs au cours de sa vie. Gardez l’insecte dans un sachet, inspectez le matelas et le sommier, puis envoyez-nous une photo. Une prise en charge précoce se limite plus facilement à une chambre et vous évite un grand chantier.' },
  ],
}
export default plus
