import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94080',
  signes: {
    titre: 'Punaises de lit : les traces à repérer dans un appartement ancien de Vincennes',
    intro: 'Le vieux bois brouille les pistes : une poussière sombre dans une rainure n’est pas forcément une trace. Comparez vos trouvailles avec ces six images, puis essuyez au coton humide pour trancher.',
    items: [
      'Six pattes, deux antennes, aucune aile. À jeun, elle est si mince qu’elle entre derrière une **baguette de moulure**. Dans un deux-pièces vincennois, commencez par celle qui passe au-dessus du lit.',
      'Elles franchissent cinq stades et laissent une peau vide à chacun. Ces enveloppes légères s’accumulent sous le bord du tapis de chambre, là où l’aspirateur bute.',
      'Une colle les fixe au support : ils ne roulent pas sous le doigt, contrairement à un grain de semoule. Regardez le dessous des lames décollées près du radiateur en fonte.',
      'Un semis brun foncé au bord d’un trou de cheville ou d’un clou de tableau. Sur une tapisserie à motifs, photographiez avec le flash pour les faire ressortir.',
      'Les épaules, le cou, les chevilles : tout ce qui dépasse de la couette. Attendez quelques jours avant de conclure, la réaction de la peau est parfois tardive.',
      'Un angle de sommier où se mêlent coquilles, taches et insectes de plusieurs tailles. Dans un petit logement de **Vincennes**, un deuxième foyer se trouve parfois dans le fauteuil voisin.',
    ],
  },
  chiffres: {
    titre: 'Vincennes vue par l’Insee : dix repères utiles contre les punaises de lit',
    intro: 'Petites surfaces, murs d’avant-guerre, habitants seuls ou à deux : la ville a un profil bien à elle. Ces dix lignes disent ce que ce profil modifie quand il faut chercher, préparer et traiter.',
    lignes: [
      { i: 'Logements bâtis de 1919 à 1945', v: '6 244, soit 25,3 %', x: 'Première période de construction de la commune. Planchers sur lambourdes et cloisons légères offrent des passages sous nos pieds.' },
      { i: 'Logements antérieurs à 1919', v: '3 641, soit 14,8 %', x: 'Corniches, plinthes hautes, portes à panneaux : comptez davantage de temps d’inspection, à surface égale, que dans du béton.' },
      { i: 'Deux-pièces', v: '7 845, soit 31,7 %', x: 'Le format le plus répandu ici. Une seule porte sépare le lit du canapé, et elle reste ouverte la nuit.' },
      { i: 'Une pièce', v: '3 972, soit 16,1 %', x: 'Le tarif d’entrée s’applique à ces surfaces, à condition de compter aussi la mezzanine et le coin rangement.' },
      { i: 'Ménages d’une personne', v: '12 033, soit 48,4 %', x: 'Près d’un foyer vincennois sur deux : il n’y a qu’un dormeur, donc un seul point d’attraction, plus facile à surveiller.' },
      { i: 'Propriétaires occupants', v: '12 060, soit 48,7 %', x: 'Chez soi, on décide vite. Prévenir le syndic reste nécessaire dès qu’une gaine ou un mur mitoyen est en jeu.' },
      { i: 'Ancienneté des locataires', v: '8,3 ans en moyenne', x: 'Contre 16,5 ans pour les propriétaires : les étages d’un même immeuble ne vivent pas au même rythme.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '1 530 en 2023, contre 857 en 2012', x: 'Des lits qui restent inoccupés des semaines, puis servent trois nuits de suite : un contrôle s’impose à chaque ouverture.' },
      { i: 'Hébergement touristique', v: '7 hôtels et 150 chambres, 3 résidences et 500 places', x: 'De petits établissements : une chambre fermée pèse lourd, mieux vaut un contrôle régulier qu’un chantier au printemps.' },
      { i: 'Familles avec enfants en couple', v: '5 268 ménages, soit 21,2 %', x: 'Deux enfants dans la même chambre, deux couchages à démonter le même jour.' },
    ],
    note: 'Source : Insee, recensement 2023 pour les logements et les ménages, 1er janvier 2026 pour l’hébergement touristique. Rien ici ne mesure la présence de l’insecte à Vincennes ; ces valeurs aident à prévoir le temps, les accès et les personnes à avertir. Pour les données de santé publique, consultez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Du studio de Bérault à la maison sur cour : traiter les punaises de lit selon le logement vincennois',
    intro: 'La surface compte moins que les matériaux. Un parquet cloué, un mur tapissé ou un lit encastré changent l’outil, la durée et la préparation.',
    lignes: [
      { l: 'Studio côté Bérault', risque: 'Banquette-lit, étagères au ras de l’oreiller', methode: '**Cryogénie** du couchage, vapeur le long des murs', preparer: 'Dégager un passage de cinquante centimètres autour du lit' },
      { l: 'Deux-pièces d’avant-guerre à République', risque: 'Rainures du parquet, portes de placard, cheminée fermée', methode: '**Vapeur sèche** au plancher, insecticide dans les fentes profondes', preparer: 'Rouler le tapis dans une housse, vider le bas du placard' },
      { l: 'Appartement familial à Saint-Louis', risque: 'Chambre d’enfants, coffre à jouets en tissu', methode: 'Froid sur les lits et les peluches, vapeur sur les sols', preparer: 'Mettre les jouets lavables en machine, garder les autres en sac' },
      { l: 'Mezzanine sous un haut plafond', risque: 'Assemblages du bois, dessous du plancher de couchage', methode: 'Démontage partiel et protocole **mixte**', preparer: 'Prévoir l’accès à l’échelle et libérer le dessous' },
      { l: 'Pied-à-terre au Domaine du bois', risque: 'Literie sous housse depuis des mois, valises rangées', methode: 'Inspection avant traitement, détection canine sur devis', preparer: 'Laisser les clés à une personne de confiance et l’eau ouverte' },
      { l: 'Petite maison sur cour', risque: 'Escalier en bois, chambre sous le toit', methode: 'Contrôle de chaque niveau, traitement des chambres touchées', preparer: 'Noter l’ordre dans lequel les dormeurs ont été piqués' },
    ],
    fin: 'Le prix part de 290 € TTC, deux passages compris, pour un studio ou un T1. Au-dessus, le devis gratuit se fait sur photos : le lit, les plinthes, la vue d’ensemble. Les éléments qui comptent sont listés sur la page [prix punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Petits espaces, vieux parquets : vivre à Vincennes sans offrir le gîte aux punaises de lit',
    intro: 'Acheter, partager quarante mètres carrés, recevoir des amis, quitter son pied-à-terre pour trois mois : la ville se vit serrée. Sept situations et, pour chacune, une habitude qui change la donne.',
    blocs: [
      {
        t: 'Acheter dans l’ancien : la visite que l’agent ne vous propose pas',
        paras: [
          'On regarde la hauteur sous plafond, l’exposition, l’état des fenêtres. On regarde rarement le lit du vendeur, par politesse. Osez une question : « Avez-vous fait traiter le logement contre un nuisible ces dernières années ? » Elle est banale, la réponse vous renseigne, et une ancienne **attestation de traitement** est plutôt un bon signe qu’un mauvais.',
          'Si l’appartement est vendu vide, venez à la contre-visite avec une lampe et un tournevis. Glissez un regard sous la première plinthe qui bouge, dans la chambre et non dans le séjour. Observez les trous laissés par les étagères au-dessus de l’emplacement du lit : le papier peint clair garde longtemps les petites auréoles brunes. Un vendeur de bonne foi ne s’en formalisera pas : vous vérifiez aussi le tableau électrique.',
          'Le bon créneau pour agir se situe entre la signature et l’arrivée du camion. Un plancher nu se traite vite et bien ; deux semaines plus tard, il portera un lit, une bibliothèque et des cartons. Si vous prévoyez de poncer, parlez-nous-en d’abord. La machine ouvre les joints et projette de la poussière, elle ne remplace pas un traitement des punaises de lit.',
        ],
      },
      {
        t: 'À deux dans quarante mètres carrés : donner de l’air au lit',
        paras: [
          'Dans un petit deux-pièces, le lit touche trois murs, frôle le rideau et cache les valises. C’est pratique, et c’est exactement ce que l’insecte recherche : un pont entre chaque cachette et le dormeur. Le rideau qui traîne sur la couette vaut un escalier. Gagner une largeur de main de chaque côté suffit à couper la moitié de ces ponts. Le lit devient alors une île, avec quatre pieds à surveiller au lieu d’un pourtour entier.',
          'Triez ensuite ce qui vit dessous. Des boîtes rigides à couvercle passent, des sacs en toile non. Les couettes d’hiver tiennent dans une housse fermée, posée en haut du placard. Évitez les **paniers en osier** au pied du lit : leur tressage est un immeuble miniature, impossible à inspecter. Même remarque pour le banc-coffre capitonné, joli au bout du lit mais truffé d’agrafes.',
          'Un couple a un avantage : quatre yeux. Changez les draps ensemble une fois par semaine, chacun d’un côté, et passez le regard le long de la couture avant de remettre le propre. Si l’un est piqué et l’autre non, ne cherchez pas l’erreur. Les peaux réagissent différemment et la punaise se sert parfois du dormeur le plus proche du mur. En cas d’hésitation, lisez [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference).',
        ],
      },
      {
        t: 'Copropriété d’avant-guerre : ce que l’on met à l’ordre du jour',
        paras: [
          'Dans un immeuble de six ou huit lots, chacun connaît le chien du deuxième et les travaux du quatrième. Cette proximité est une chance, à condition de parler d’un fait et non d’une personne. Un mot du conseil syndical peut dire : « un appartement va être traité, merci de vérifier votre literie avant dimanche ». Aucun étage, aucun nom, une date.',
          'Pensez aux lieux que personne ne visite. Un matelas remisé dans une cave, un fauteuil oublié sous l’escalier, une poussette descendue avec sa couverture : ces objets n’appartiennent plus vraiment à quelqu’un. Demandez que le syndic fasse étiqueter puis retirer ce qui n’est pas réclamé. **Rien de tout cela ne doit remonter dans un logement** sans avoir été contrôlé.',
          'En assemblée, une ligne suffit pour gagner du temps plus tard : qui appeler, sous quel délai avertir les voisins, comment donner accès aux gaines. Les copropriétés qui l’ont prévue discutent moins quand le cas se présente. Pour savoir qui règle quoi entre le lot privé et les parties communes, voyez [location et copropriété : qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'Le pied-à-terre : un lit qui attend n’est pas un lit protégé',
        paras: [
          'La commune compte 1 530 résidences secondaires et logements occasionnels. Un enfant qui travaille à l’étranger, des parents de province, un collègue en mission : plusieurs dormeurs se succèdent sans jamais se croiser. Le jour où l’un d’eux se plaint, personne ne sait qui est passé avant lui ni quand les draps ont été changés.',
          'Tenez un petit carnet dans le tiroir de l’entrée. Date d’arrivée, date de départ, linge lavé ou non : trois colonnes. À la fermeture, retirez toute la literie et laissez le matelas nu, sous une **housse intégrale zippée**. À l’ouverture, regardez d’abord la housse. Un insecte à jeun depuis des semaines se dirige vers le lit dès les premières nuits, c’est donc là qu’il se montrera.',
          'Ne comptez pas sur l’absence pour régler l’affaire. Un adulte peut patienter plusieurs mois, et le chauffage laissé au minimum lui convient encore. Si vous vivez loin, une personne munie des clés peut nous ouvrir : nous vous envoyons les photos des foyers, le devis et l’attestation à distance. Un guide pour choisir la bonne protection : [housse anti-punaises de lit](/blog/housse-anti-punaises-de-lit).',
        ],
      },
      {
        t: 'Le tas de manteaux : recevoir dans un petit appartement',
        paras: [
          'Douze amis, une seule chambre, pas de vestiaire. Les manteaux finissent en montagne sur la couette, les sacs s’appuient contre le sommier. Voilà le contact le plus banal et le moins surveillé d’une vie sociale. L’insecte ne voyage pas sur la peau, il voyage dans les plis, les doublures et le fond des sacs.',
          'Un portant pliant dans l’entrée règle la question pour toute la soirée. À défaut, étendez un vieux drap blanc sur le lit avant de déposer les vêtements, puis lavez-le à 60 °C le lendemain. Les sacs à dos, eux, s’alignent sur le carrelage de l’entrée, jamais contre la literie. Pour l’ami qui reste dormir, préparez un couchage **toujours le même** : un matelas d’appoint contrôlé avant et après vaut mieux qu’un canapé improvisé.',
          'La discrétion marche dans les deux sens. Si vous êtes l’hôte et que vous avez eu des punaises récemment, prévenez vos invités, proposez de laisser les sacs sur le carrelage de la cuisine et attendez la fin du traitement des punaises de lit pour les nuits sur place. Vous garderez vos amis plus sûrement qu’en vous taisant.',
        ],
      },
      {
        t: 'Livres, cadres, instruments : quand l’appartement déborde de belles choses',
        paras: [
          'Une bibliothèque qui encadre la tête de lit, des gravures chinées, une guitare dans son étui : ces objets ne passent ni en machine ni à l’eau. Rassurez-vous, l’insecte ne mange ni papier ni colle. Il s’abrite, et uniquement à portée d’un dormeur. Les rayonnages du couloir sont donc bien moins exposés que les dix volumes de la table de nuit.',
          'Procédez par distance. À moins d’un mètre de l’oreiller, sortez les livres un par un et regardez la **gouttière du dos** ainsi que les coins du plat. Les cadres se décrochent et se retournent, car le papier kraft du fond se décolle avec l’âge. Pour un étui, ouvrez la poche à accessoires : c’est elle qui possède le plus de coutures.',
          'Les petits formats supportent un séjour au congélateur à −20 °C, 72 heures au moins, dans un sachet fermé que l’on laisse revenir à température avant ouverture. Pour un objet de valeur, abstenez-vous et montrez-le au technicien. La neige carbonique agit à sec, mais elle n’a rien à faire sur un vernis ancien sans discussion préalable. Un instrument à cordes ou un pastel encadré relève du même cas par cas.',
        ],
      },
      {
        t: 'Un berceau dans la chambre des parents : anticiper avant la naissance',
        paras: [
          'À Vincennes, les deux-pièces et les trois-pièces sont les formats les plus courants. Le nourrisson dort donc les premiers mois près de ses parents, et le berceau arrive par un prêt familial ou une petite annonce. Contrôlez-le trois semaines avant le terme, pas la veille : vous aurez le temps de le laver, de le laisser sécher et de changer d’avis. Dévissez le fond, lavez la nacelle, vérifiez les ourlets de la voilure et les roulettes.',
          'Si une punaise est trouvée alors que le bébé est déjà là, gardez votre calme. L’insecte **ne transmet pas de maladie connue**, l’Anses le rappelle. Ne pulvérisez rien dans la pièce. Dites-nous l’âge de l’enfant au premier appel : nous privilégions le froid et la vapeur autour du couchage, et nous vous indiquons quand la chambre peut resservir.',
          'Préparez une petite réserve de linge propre dans deux sacs fermés, assez pour quelques jours. Vous évitez ainsi de courir après un body en plein protocole. Le reste des précautions est réuni dans notre article [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un deux-pièces de Vincennes : l’agenda complet',
    intro: 'Le décor de notre exemple : un immeuble de l’entre-deux-guerres, un couple, un parquet qui grince, une bibliothèque et des taches découvertes derrière la tête de lit.',
    etapes: [
      { t: 'On identifie', x: 'Trois photos partent vers le 07 68 07 72 19 : l’insecte, la tache, la pièce. Nous disons si c’est bien une punaise, ou un cousin sans conséquence.' },
      { t: 'On chiffre', x: 'Le parquet ancien et la bibliothèque entrent dans le calcul. Vous recevez un devis gratuit, avec la méthode proposée et le montant total des deux visites.' },
      { t: 'On avertit', x: 'Un message au syndic, un mot au voisin de chambre à chambre. Le couple lave la literie et dégage le bas des murs, sans toucher aux livres.' },
      { t: 'On traite', x: 'La tête de lit est déposée, les lames sont suivies à la vapeur, la literie reçoit la neige carbonique. Les fentes profondes reçoivent un insecticide si nécessaire.' },
      { t: 'On revient', x: 'Entre dix et quinze jours après, contrôle de tous les points notés au premier rendez-vous et traitement des larves récentes.' },
      { t: 'On garde un œil', x: 'Le lit reste écarté du mur, la housse en place. L’attestation rejoint le dossier de copropriété et la garantie court pendant un an.' },
    ],
  },
  choisir: {
    titre: 'Choisir une entreprise contre les punaises de lit à Vincennes : la grille de lecture',
    intro: 'Dans l’ancien, le savoir-faire se voit aux questions que l’on vous pose. Voici six éléments à réunir avant de confier vos clés.',
    criteres: [
      { t: 'Elle vous interroge sur le bâti', x: 'Type de sol, cheminée, cloisons, mitoyenneté : sans ces questions, le temps d’inspection ne peut pas être évalué correctement.' },
      { t: 'Elle chiffre avant de sonner', x: 'Le prix se lit sur un écrit, taxes comprises, avant que vous n’ouvriez la porte. Notre premier prix est de **290 € TTC** pour une pièce principale, quel que soit le jour.' },
      { t: 'Elle dispose de plusieurs outils', x: 'Froid, vapeur et insecticide se complètent. Une société de désinsectisation qui les maîtrise tous peut choisir selon le meuble, et non selon son stock.' },
      { t: 'Elle montre son habilitation', x: 'Le Certibiocide est nominatif. L’exterminateur qui se présente chez vous doit pouvoir le sortir de sa poche.' },
      { t: 'Elle programme le retour', x: 'Aucun traitement des punaises de lit ne règle tous les œufs en une fois. La seconde visite doit être datée, comprise et réalisée au même niveau de soin.' },
      { t: 'Elle laisse une trace écrite', x: 'Pièces vues, méthode, date, durée de garantie : cette feuille servira à un acheteur, à un locataire ou au conseil syndical.' },
    ],
  },
  faq: [
    { q: 'Poncer un parquet à Vincennes élimine-t-il les punaises de lit ?', a: 'Non. Le ponçage retire quelques dixièmes de bois en surface, alors que les insectes et les œufs se trouvent dans l’épaisseur des joints et sous les lames. Faites traiter d’abord, attendez le contrôle, puis poncez et rebouchez les fentes. Dans cet ordre, la rénovation devient une vraie prévention, car elle supprime des cachettes.' },
    { q: 'Les punaises de lit abîment-elles les livres et les tableaux ?', a: 'Non, elles ne se nourrissent que de sang. Elles peuvent seulement tacher un dos de livre ou le carton d’un cadre placé près du lit. Contrôlez ce qui se trouve à moins d’un mètre de l’oreiller et laissez le reste en place. Les objets précieux se montrent au technicien avant tout traitement.' },
    { q: 'Le vendeur d’un appartement doit-il parler d’une infestation passée ?', a: 'Le plus sage est de poser la question par écrit avant de signer et d’en garder la réponse. Un vendeur qui a fait intervenir une entreprise peut fournir la facture et l’attestation. Votre notaire vous dira quelle portée donner à cette déclaration. De votre côté, inspectez la chambre lors de la contre-visite, lampe en main.' },
    { q: 'Un lit mezzanine est-il plus exposé aux punaises ?', a: 'Il n’en attire pas davantage, mais il en cache mieux. Les assemblages, les vis et le panneau sous le matelas multiplient les interstices, tout près du dormeur et loin du regard. Contrôlez-le par-dessous, avec une lampe, une fois par mois. Pour un traitement des punaises de lit en hauteur, prévoyez un accès dégagé et signalez-nous s’il est fixé au mur.' },
    { q: 'Comment faire traiter un logement où je ne vis que quelques jours par mois ?', a: 'Confiez les clés à un proche ou au gardien et envoyez-nous des photos : le devis se prépare à distance. Nous organisons les deux rendez-vous à l’avance et vous adressons un compte rendu. Évitez de dormir ailleurs avec la même valise entre-temps, et laissez la literie sur place, sous housse fermée.' },
    { q: 'Que faire en urgence si des invités arrivent demain et que je découvre une punaise ?', a: 'Prévenez-les et proposez une autre solution pour dormir : c’est plus correct qu’un traitement improvisé. Capturez l’insecte, photographiez-le et appelez-nous, week-end compris. Laissez ensuite la chambre telle quelle. Une urgence sociale ne justifie jamais un fumigène, qui disperserait la colonie dans tout l’appartement ([fumigène et punaises](/blog/fumigene-punaises-de-lit)).' },
  ],
}
export default plus
