import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92064',
  signes: {
    titre: 'Saint-Cloud : reconnaître les punaises de lit dans un grand appartement ou une villa du coteau',
    intro: 'Quand un logement compte cinq pièces et trois penderies, on ne peut pas tout examiner. Ces six signes disent où s’arrêter, et ceux qu’il ne faut pas confondre avec une simple usure du tissu.',
    items: [
      'D’un brun de cuir patiné, elle passe inaperçue sur une tête de lit en noyer. Éclairez par le côté, au niveau des clous tapissiers : la tranche de son corps projette une ombre.',
      'Aussi légères qu’un éclat de vernis. Dans la chambre du dernier étage, celle que l’on ouvre aux beaux jours, inspectez l’envers du dessus-de-lit avant de l’accuser d’avoir déteint.',
      'Alignés sous le passepoil d’un matelas épais, ou nichés dans le capiton. Un œuf vide garde sa forme et devient terne, un œuf plein reste nacré.',
      'Du brun au noir, sans relief, impossibles à épousseter. Sur une soie ou un velours clair, **ne frottez pas** : la photo suffira et le tissu vous remerciera.',
      'Une manche courte, un cou, une cheville : ce que le drap ne couvrait pas. Si seule la personne logée au troisième étage est marquée, commencez par sa chambre.',
      'Le cœur de la colonie ne bouge guère tant qu’on ne le dérange pas. Dans un immeuble du **centre**, il se trouve parfois à la jonction d’une plinthe creuse et du pied de lit, invisible debout.',
    ],
  },
  chiffres: {
    titre: 'Dix chiffres sur l’habitat de Saint-Cloud, utiles face aux punaises de lit',
    intro: 'Un quart des logements clodoaldiens comptent cinq pièces ou davantage, et plus d’un ménage sur deux possède le sien. Ici, l’enjeu tient moins à la promiscuité qu’au nombre de chambres, de placards et de visiteurs.',
    lignes: [
      { i: 'Logements de cinq pièces ou plus', v: '3 370, soit 25,5 %', x: 'Chaque chambre a son rythme : une occupée, une prêtée, une fermée. La recherche commence par la première.' },
      { i: 'Propriétaires', v: '7 559, soit 57,3 % des ménages', x: 'La part était de 53,5 % en 2012. Le client décide lui-même et attend qu’on lui explique le détail de l’intervention.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '17,8 ans', x: 'Le temps de constituer un vestiaire complet. Les penderies proches des lits demandent un tri par matière.' },
      { i: 'Hôtels au 1er janvier 2026', v: '4 hôtels, 192 chambres', x: 'Des maisons à taille humaine, où la gouvernante connaît chaque numéro et peut réagir dans l’heure.' },
      { i: 'Appartements', v: '12 634, soit 85,5 %', x: 'La villa fait l’image de la ville, l’immeuble en fait la réalité. On y pense au voisin avant de penser au jardin.' },
      { i: 'Maisons', v: '1 835, soit 12,4 %', x: 'Elles étaient 2 170 en 2012. Celles qui restent s’étagent sur la pente, avec un couchage à chaque niveau.' },
      { i: 'Résidences de 1946 à 1970', v: '5 063, soit 39,0 %', x: 'Des copropriétés avec gardien, ascenseur et cave numérotée : un interlocuteur existe toujours.' },
      { i: 'Résidences d’avant 1919', v: '899, soit 6,9 %', x: 'Plinthes creuses et parquets cloués. Leur nombre est limité, leur inspection est plus longue.' },
      { i: 'Couples avec enfants', v: '3 774, soit 28,3 % des ménages', x: 'Baby-sitters, jeunes au pair, cousins : davantage de personnes différentes dorment sous le même toit.' },
      { i: 'Logements vacants', v: '1 105', x: 'On en relevait 884 en 2012. Avant une location ou une vente, un contrôle des bas de murs lève le doute.' },
    ],
    note: 'Établi à partir du recensement de 2023 et du parc hôtelier au 1er janvier 2026, publiés par l’Insee. Aucune de ces lignes ne compte les logements infestés. Elles servent à comprendre pourquoi un même traitement n’a pas la même durée d’un étage à l’autre. Pour l’insecte et son ampleur en France, voyez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'De la chambre d’hôtel à la villa en pente : traiter les punaises de lit à Saint-Cloud',
    intro: 'Le mobilier prend ici une place particulière. Avant de choisir une méthode, le technicien demande ce qui est fragile et ce qui a de la valeur à vos yeux.',
    lignes: [
      { l: 'Grand appartement familial avec dressing', risque: 'Tête de lit capitonnée, penderie contre le lit, boîtes à chapeaux', methode: '**Neige carbonique** sur les garnitures, vapeur sur les bois', preparer: 'Trier le vestiaire par matière, laisser les cintres en place' },
      { l: 'Villa à étages', risque: 'Chambre du haut, canapé du palier, lit de repos', methode: 'Inspection de haut en bas, traitement des pièces touchées', preparer: 'Dresser la liste des dormeurs du dernier mois' },
      { l: 'Immeuble rebâti du centre', risque: 'Plinthes creuses, parquet cloué, alcôve', methode: '**Vapeur sèche** le long des joints', preparer: 'Dégager un mètre autour du lit' },
      { l: 'Résidence d’après-guerre avec gardien', risque: 'Placards d’angle, coffrage, cave numérotée', methode: 'Froid et vapeur, produit en fissure si le foyer est ancien', preparer: 'Prévenir le gardien de l’heure, pas du motif si vous préférez' },
      { l: 'Chambre d’hôtel', risque: 'Tête de lit fixe, banquette, porte-bagages', methode: 'Cryogénie, puis contrôle des chambres contiguës', preparer: 'Retirer la chambre du planning, garder la literie dedans' },
      { l: 'Logement social de la commune', risque: 'Chambre partagée, gaine, voisin accolé', methode: 'Protocole **mixte** convenu avec le bailleur', preparer: 'Écrire au bailleur, joindre photos et date de découverte' },
    ],
    fin: 'Vous souhaitez une venue sans signe distinctif ? Un véhicule discret est possible sur demande, à préciser au 07 68 07 72 19. Le devis reste gratuit et le tarif ne dépend pas de cette option. Les [repères de prix](/tarifs/punaises-de-lit) sont en ligne.',
  },
  guide: {
    titre: 'Saint-Cloud face aux punaises de lit : le guide des grandes maisons, des belles étoffes et des lits de passage',
    intro: 'Un jeune au pair arrive, un canapé sort du garde-meuble, un lit ancien est adjugé, une valise rentre de la campagne. Voici comment accueillir tout cela sans l’insecte.',
    blocs: [
      {
        t: 'Le jeune au pair et la chambre du haut : accueillir sans soupçonner',
        paras: [
          'Il ou elle arrive de loin, avec deux valises et un sac à dos, pour une année. Une chambre l’attend sous le toit. La famille a préparé des fleurs, un plan de la ville, les horaires du T2. Elle a rarement pensé à montrer comment on inspecte un matelas, et c’est dommage pour les deux parties.',
          'Faites-le ensemble, le premier jour. « Voici la chambre, voici le lit, regardons-le. » Vous établissez que le couchage est sain, et votre hôte apprend un geste qui lui servira partout. Proposez de laver les vêtements du voyage dans la foulée, à 60 °C pour ce qui le supporte, et indiquez où ranger les valises vides : pas sous le lit.',
          'Donnez ensuite la consigne la plus importante. Si des boutons apparaissent, on le dit tout de suite, et cela ne remet rien en cause. Un jeune loin de chez lui peut se taire pendant des semaines par peur de perdre sa place. Rappelez-lui que l’insecte n’a rien à voir avec l’hygiène. Pensez aussi au trajet inverse : ses week-ends dans des auberges, ses voyages en autocar. Un sac lavable et un retour par la buanderie forment une habitude raisonnable, que toute la maison peut adopter avec lui. Les gestes de contrôle dans une chambre inconnue sont décrits dans [punaises à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Cachemire, cuir, lin, fourrure : ouvrir la penderie avec méthode',
        paras: [
          'Une grande garde-robe collée à la chambre inquiète. Faut-il tout envoyer au nettoyage ? Non. Commencez par mesurer la distance. Ce qui pend à plus de deux ou trois mètres d’un lit, dans une pièce fermée, passe après le reste. Ce qui touche la tête de lit ou dort sur un fauteuil voisin passe en premier.',
          'Triez ensuite par matière. Le coton et le lin supportent 60 °C, l’affaire est entendue. Le cachemire, la laine fine et la soie craignent l’eau chaude : un sac étanche, le congélateur à −20 °C, 72 heures au moins, et ils ressortent intacts. Le cuir, la fourrure et les pièces structurées demandent un avis ; montrez-les au technicien avant toute tentative.',
          'Remettez chaque groupe dans une housse fermée, jusqu’à la fin du second passage. Les boîtes à chapeaux et à chaussures s’ouvrent une par une, au-dessus d’une surface claire. Profitez de ce tri pour alléger le bas de l’armoire, là où s’entassent les sacs que personne ne porte plus. Et ne vaporisez rien sur une étoffe précieuse : la tache serait durable et l’insecte, lui, s’en remettrait. Le détail par textile de notre article [traiter les vêtements](/blog/traiter-vetements-punaises-de-lit) vous évitera les hésitations.',
        ],
      },
      {
        t: 'Garde-meuble : huit mois plus tard, le canapé revient',
        paras: [
          'Des travaux, une mutation, une vente avant l’achat suivant, et le mobilier part dans un box. On referme le rideau métallique avec l’idée que tout y est en sommeil. Une literie contaminée à l’entrée le reste à la sortie, et l’insecte adulte résiste à plusieurs mois de jeûne.',
          'Agissez au départ plutôt qu’au retour. Inspectez les lits et les assises avant de les emballer, lavez les housses, photographiez les coutures. Fermez chaque élément rembourré dans un film complet, sans jour. Une étiquette « contrôlé le », avec la date, vous évitera de douter au retour. Si votre logement est en cours de traitement, attendez la fin du second passage pour appeler le transporteur, même si le box est déjà réservé.',
          'Le jour du retour, faites livrer dans une pièce sans lit, un salon vide ou un garage propre. Ouvrez les films un à un, à la lumière. Un meuble douteux reste emballé et vous nous envoyez l’image. Demandez aussi au garde-meuble si un voisin de box a signalé un problème : la question est légitime. Un canapé inspecté en un quart d’heure retrouve sa place le soir ; un canapé posé sans regard peut coûter un **traitement des punaises de lit** dans une maison qui n’en avait pas besoin.',
        ],
      },
      {
        t: 'Quarante-huit chambres, une alerte : la première heure d’un hôtelier',
        paras: [
          'Imaginons un établissement de taille moyenne, comme les quatre hôtels de la commune, qui totalisent 192 chambres. Neuf heures quinze : une cliente descend avec des boutons au bras. La réceptionniste doit savoir quoi dire sans appeler trois personnes. Une phrase suffit : « Merci de nous prévenir, nous vérifions tout de suite et nous vous changeons de chambre. »',
          'La nouvelle chambre ne touche pas l’ancienne, ni par le mur, ni par le plafond. Les vêtements de la cliente sont lavés, sa valise contrôlée avec son accord. La chambre signalée est fermée en l’état, lit fait ou défait : la literie ne descend pas à la lingerie en vrac et le chariot de ménage n’entre plus.',
          'L’inspection vient ensuite, puis le chiffrage, puis les deux passages. Relisez le planning des trente dernières nuits pour repérer une autre plainte passée inaperçue. Gardez l’attestation avec la date et le numéro. Les élèves du lycée hôtelier de la ville l’apprendront vite : un client pardonne un incident, pas un haussement d’épaules. Notre cas d’[insectes introuvables dans une goulotte](/blog/punaises-de-lit-introuvables-goulotte-hotel) rappelle où regarder quand le matelas paraît propre.',
        ],
      },
      {
        t: 'Adjugé ! Le lit de repos acheté aux enchères',
        paras: [
          'On lève la main, on l’emporte, on réfléchit ensuite au camion. Un lit Directoire, une méridienne ou un paravent tendu de toile ont connu dix demeures et presque le même nombre de réserves. Leur charme tient à leurs assemblages, à leurs crins, à leurs clous, tout ce qu’un insecte plat sait apprécier.',
          'Demandez à examiner l’objet avant la vente, avec une petite lampe. Regardez le sanglage par-dessous, le revers des garnitures, les entailles. Un marchand sérieux ne s’en étonnera pas. Interrogez aussi la provenance : une chambre habitée, un entrepôt, une maison vidée après des années de fermeture n’appellent pas la même vigilance. Des points noirs alignés ou des peaux translucides vous feront réviser votre enchère, ou y renoncer.',
          'Une fois acquis, le meuble ne file pas vers la chambre. Il séjourne dans une pièce sans dormeur, sur un drap blanc, une quinzaine de jours. Rien ne tombe, rien ne tache ? Il peut entrer. Au moindre doute, montrez-le : la vapeur sèche convient aux bois, le froid aux crins et aux étoffes, et un exterminateur habitué aux pièces anciennes vous dira ce qu’il accepte ou refuse de traiter. Restaurez après, jamais avant ; un tapissier qui ouvre un siège infesté expose tout son atelier. Un [exemple de tête de lit traitée au froid](/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16) illustre la démarche.',
        ],
      },
      {
        t: 'La maison de campagne, l’autre moitié du problème',
        paras: [
          'Vendredi soir, le coffre se remplit : panier de linge, duvets, jeux, chien. Dimanche soir, il se vide en désordre dans l’entrée. Entre les deux maisons, un va-et-vient de textiles que personne n’inspecte, puisque l’on reste en famille. Une chambre piquée à Saint-Cloud, une autre en Normandie ou ailleurs, et l’on ne fait pas le lien.',
          'Rompez la navette. Chaque maison garde ses oreillers, ses couettes, ses pyjamas. Ne circulent que les vêtements, dans un sac qui se lave. Le panier du chien, qui côtoie parfois un lit, se secoue dehors et se nettoie au même rythme que le reste, même si l’animal n’est pas l’hôte de la punaise.',
          'En cas de doute, regardez les deux adresses la même semaine. Notez pour chacune la date des premiers boutons et le nom des personnes concernées. Si la maison de campagne sort de notre secteur, faites-y appel à un professionnel local et coordonnez les calendriers ; nous traiterons l’appartement. Une date commune évite que le premier logement assaini soit repeuplé par le second. Entre-temps, suspendez les week-ends ou partez avec un bagage minimal, lavé à l’aller comme au retour.',
        ],
      },
      {
        t: 'Un gardien, un ascenseur, des voisins curieux : rester discret sans mentir',
        paras: [
          'Dans une résidence, tout visiteur se remarque. La gêne pousse certains habitants à repousser l’appel, et l’**urgence** réelle, un enfant qui ne dort plus, attend derrière une question d’image. Parlons-en simplement : un véhicule discret est possible, et le rendez-vous peut se placer en soirée ou le week-end sans majoration.',
          'Décidez de ce que vous direz. Au gardien, l’heure et le nom de l’entreprise suffisent. Au voisin mitoyen, dites la vérité, parce que son mur est aussi le vôtre et qu’il peut avoir besoin de regarder son lit. Aux autres, rien ne presse. Discrétion et dissimulation sont deux choses différentes : la première protège votre vie privée, la seconde protège l’insecte.',
          'Préparez aussi le passage du matériel. Un ascenseur étroit, un code changé, une cour où l’on ne stationne pas : un mot la veille évite dix minutes d’hésitation devant l’interphone, et ces dix minutes sont précisément celles où l’on se fait remarquer. Dans les rues en escaliers du centre, indiquez l’accès le plus court pour quelqu’un qui porte un appareil.',
          'Enfin, n’improvisez pas de sortie nocturne avec un matelas sur le dos. Un grand emballage marqué, descendu à l’heure des encombrants, passe pour ce qu’il est : un déchet bien géré. Un sommier nu abandonné contre une grille, un soir sans lune, fait parler tout le quartier, et peut finir dans une autre chambre avant l’aube.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Villa de Saint-Cloud, trois étages : calendrier type d’un traitement des punaises de lit',
    intro: 'Situation type : une famille avec trois enfants, une jeune au pair au dernier niveau. Les boutons sont apparus en haut, puis au deuxième.',
    etapes: [
      { t: 'La carte des dormeurs', x: 'Les parents notent qui dort où, depuis quand, et qui s’est gratté en premier. Ce feuillet accompagne les photos sur WhatsApp.' },
      { t: 'Le devis par pièce', x: 'Gratuit, il distingue ce qui est touché de ce qui sera seulement contrôlé. La famille connaît le prix avant notre venue.' },
      { t: 'Le vestiaire', x: 'Avant le traitement des punaises de lit, deux jours pour laver, congeler, mettre sous housse. Les pièces délicates sont posées à part, avec une étiquette.' },
      { t: 'La descente', x: 'Le technicien commence sous le toit et finit au salon. Bois à la vapeur, garnitures au froid, fissures traitées si nécessaire.' },
      { t: 'La reprise', x: 'Dix à quinze jours plus tard, il refait le parcours, contrôle les pièces restées saines et recherche les larves nées entre-temps.' },
      { t: 'La maison rendue', x: 'Attestation, garantie d’un an sur les pièces traitées, et une inspection mensuelle confiée au plus soigneux des enfants.' },
    ],
  },
  choisir: {
    titre: 'Choisir son entreprise contre les punaises de lit à Saint-Cloud : six exigences légitimes',
    intro: 'Une belle adresse ne protège pas des mauvaises surprises. Demandez ce que vous demanderiez à un artisan qui touche à vos meubles.',
    criteres: [
      { t: 'Un prix sans rapport avec le quartier', x: 'Studio ou T1 à partir de **290 € TTC**, partout pareil. Les surfaces plus grandes sont chiffrées gratuitement selon les pièces atteintes.' },
      { t: 'Une réponse sur les matières fragiles', x: 'Velours, vernis, cuir : une société de désinsectisation honnête reconnaît ce qu’elle ne traitera pas et propose une autre voie.' },
      { t: 'Deux passages, notés sur le devis', x: 'Le traitement des punaises de lit comporte un retour après dix à quinze jours. Il est compris chez nous, pas ajouté ensuite.' },
      { t: 'Un technicien identifié et certifié', x: 'Le **Certibiocide** est nominatif. Demandez à le voir, surtout si des enfants dorment dans les pièces traitées.' },
      { t: 'De la discrétion, si vous la souhaitez', x: 'Véhicule discret sur demande, horaires choisis, aucun commentaire dans le hall.' },
      { t: 'Une garantie qui se lit', x: 'Un an, les pièces nommées, une attestation datée. Si une phrase vous échappe, faites-la réécrire avant de signer.' },
    ],
  },
  faq: [
    { q: 'Faut-il faire nettoyer toute sa garde-robe à cause des punaises de lit ?', a: 'Non, seulement ce qui se trouve près du couchage ou présente une trace. Lavez à 60 °C ce qui le permet, placez laine et soie au congélateur à −20 °C pendant 72 heures au moins, et gardez le tout sous housse fermée jusqu’au second passage. Le reste de la penderie s’inspecte à la lampe, sans être déplacé.' },
    { q: 'Un sac en cuir ou une fourrure peuvent-ils être traités ?', a: 'Cela dépend de la pièce et de son état. Montrez-la au technicien avant de la mettre au froid ou de la passer à la vapeur. Dans l’attente, enfermez-la dans une housse étanche. Contrôlez les doublures, les poches et les coutures avec une lampe. Aucun insecticide du commerce ne doit être appliqué sur un cuir ou un poil.' },
    { q: 'Peut-on ramener des punaises de lit d’un garde-meuble ?', a: 'Oui, si un meuble contaminé y est entré, le vôtre ou celui d’un autre client. Inspectez literie et sièges avant de les stocker et emballez-les hermétiquement. Au retour, ouvrez les films dans une pièce sans lit. Un meuble rembourré suspect reste fermé jusqu’à notre avis, donné gratuitement sur photo.' },
    { q: 'La jeune au pair a des boutons : que doit faire la famille ?', a: 'La remercier d’en avoir parlé, puis inspecter son lit et ses bagages avec elle. Laissez-la dormir dans sa chambre, afin de ne pas disperser l’insecte, et envoyez-nous des photos. Contrôlez également les chambres du même étage. Un avis médical est utile si la peau s’infecte. La famille organise l’intervention ; si elle est locataire, elle prévient d’abord son propriétaire.' },
    { q: 'Un hôtel doit-il prévenir les clients suivants après des punaises de lit ?', a: 'Il doit surtout ne pas relouer la chambre avant la fin du traitement et du contrôle. Les personnes ayant dormi dans la pièce peu avant méritent un message, pour vérifier leurs bagages. L’attestation datée de l’intervention permet ensuite de répondre avec des faits. Un registre par chambre facilite toutes ces démarches.' },
    { q: 'Comment savoir si un lit ancien acheté aux enchères est infesté ?', a: 'Examinez les assemblages, le sanglage et le revers des garnitures avec une lampe, si possible avant la vente. Cherchez des points noirs, des peaux vides ou des œufs collés. Placez ensuite le meuble dans une pièce où personne ne dort, sur un drap blanc, pendant deux semaines. En cas de doute, une photo détaillée permet déjà un premier avis.' },
  ],
}
export default plus
