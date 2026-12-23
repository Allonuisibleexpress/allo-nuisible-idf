import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93014',
  signes: {
    titre: 'Clichy-sous-Bois : les indices d’une présence de punaises de lit',
    intro: 'Dans un appartement où l’on dort à cinq ou six, tout le monde ne se plaint pas en même temps. Ces photos permettent de vérifier chaque couchage, y compris ceux que l’on range le matin. Si la peau d’un enfant vous inquiète davantage que le lit, lisez aussi [gale ou punaises de lit](/blog/gale-ou-punaises-de-lit-difference) avant de voir le médecin.',
    items: [
      'À jeun elle est plate comme une lentille coupée en deux ; rassasiée, elle s’allonge et fonce. Dans une tour du **Haut-Clichy**, regardez derrière le coffre du volet roulant, juste au-dessus du lit.',
      'Leur taille va de 1,5 à 4,5 mm. Roulez doucement le matelas posé contre le mur dans la journée : elles restent dans le creux du boudin, là où la mousse garde la chaleur.',
      'Chaque femelle en dépose de 200 à 500 au cours de sa vie. On les trouve sur les sangles d’un sommier, dans le ruban d’un rideau, sous le rebord d’une étagère vissée au-dessus de l’oreiller.',
      'Regroupées, elles dessinent une ombre sale qui revient après le ménage. Un coup de coton mouillé, une trace brun-rouge : ce n’est ni de la moisissure ni du feutre.',
      'Chez un enfant, elles peuvent passer pour un eczéma ou une varicelle qui commence. Montrez la peau à un médecin et le lit à une lampe : les deux avis se complètent.',
      'Quand la colonie est installée, elle déborde du lit. Dans les copropriétés du **Bas-Clichy**, suivez la plinthe jusqu’au passage du tuyau de chauffage avant de refermer la pièce.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Clichy-sous-Bois : neuf chiffres sur une ville de familles',
    intro: 'Ici, peu de studios et peu de personnes seules. Les données de l’Insee dessinent des foyers pleins, dans des immeubles d’après-guerre. Elles ne comptent aucun insecte ; elles disent en revanche combien de lits il faudra regarder.',
    lignes: [
      { i: 'Couples avec enfants', v: '3 885, soit 44,0 % des ménages', x: 'Le profil le plus répandu de la ville. Une visite commence donc par une question : combien de personnes dorment ici, et où ?' },
      { i: 'Familles monoparentales', v: '1 804, soit 20,4 %', x: 'Un ménage sur cinq avec un seul adulte pour porter, laver et attendre le technicien. La préparation doit en tenir compte.' },
      { i: 'Moins de 15 ans', v: '7 723 habitants, soit 26,3 %', x: 'Des chambres partagées, des lits bas, des cartables posés partout : l’inspection se fait à genoux.' },
      { i: 'Logements d’une seule pièce', v: '190, soit 2,1 %', x: 'Presque absents du paysage. Le tarif de départ d’un studio ne concerne donc que peu de foyers ; les autres reçoivent un devis.' },
      { i: 'Trois-pièces', v: '3 389, soit 38,1 %', x: 'Deux chambres pour toute une fratrie : le séjour devient dortoir le soir et doit figurer dans le traitement.' },
      { i: 'Logements achevés de 1946 à 1970', v: '3 288, soit 37,2 %', x: 'La génération des grandes copropriétés. Les colonnes de chauffage y traversent les étages, avec un jour autour de chaque tube.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '4 705, soit 52,8 %', x: 'Des voisins de longue date, donc un réseau précieux pour faire circuler une information juste.' },
      { i: 'Propriétaires occupants', v: '3 022, soit 33,9 %', x: 'Ils paient le traitement de leur lot, mais dépendent des portes voisines pour qu’il tienne.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 90 chambres', x: 'Un visiteur sur place dort plus probablement dans la famille. Son matelas d’appoint se contrôle après son départ.' },
    ],
    note: 'Provenance : Insee, recensement 2023 ; hôtellerie au 1er janvier 2026. Nous citons ces valeurs pour décrire les logements, sans en déduire un nombre de cas. Les repères nationaux sur les punaises sont dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Clichy-sous-Bois : le bon plan pour chaque logement',
    intro: 'Tour, barre, petite copropriété ou pavillon près des bois : la surface compte moins que le nombre de dormeurs. Repérez votre cas, puis notez la dernière colonne.',
    lignes: [
      { l: 'Trois-pièces familial en grande copropriété', risque: 'Lits superposés, matelas roulé, banquette du séjour', methode: '**Froid** sur tous les couchages, vapeur près des tuyaux', preparer: 'Ranger chaque matelas dans la pièce où il sert' },
      { l: 'Appartement en tour du Haut-Clichy', risque: 'Coffres de volets, gaine technique, plinthes', methode: 'Protocole **mixte**, coordonné avec le bailleur', preparer: 'Relever les étages où l’on parle de piqûres' },
      { l: 'Petite copropriété, deux portes par palier', risque: 'Mur commun, paillasson, placard d’entrée', methode: 'Contrôle des deux logements le même matin', preparer: 'Frapper chez le voisin avant de fixer la date' },
      { l: 'Pavillon proche de la forêt', risque: 'Chambres d’étage, canapé, lit d’invité', methode: 'Cryogénie et **vapeur sèche**, pièce après pièce', preparer: 'Fermer les portes des chambres non touchées' },
      { l: 'Logement neuf après travaux ou relogement', risque: 'Meubles anciens, cartons encore clos', methode: 'Neige carbonique sur la literie, inspection des cartons de linge', preparer: 'Laisser les cartons dans une seule pièce' },
      { l: 'Chambre louée dans un appartement', risque: 'Lit unique, armoire commune, salle de bains partagée', methode: 'Toutes les chambres vérifiées, traitement des pièces atteintes', preparer: 'Prévenir chaque occupant avec la même photo' },
    ],
    fin: 'Vous dormez à plusieurs dans la même pièce ? Dites-le sans gêne : cette information change la durée de la visite, pas notre regard. Pour préparer les questions d’argent avec votre bailleur, lisez [qui paie le traitement](/blog/nuisibles-location-copropriete-qui-paie).',
  },
  guide: {
    titre: 'Clichy-sous-Bois : protéger une grande famille et un grand immeuble des punaises de lit',
    intro: 'Des matelas qu’on range le matin, des lessives pour six, une cage d’escalier entière à convaincre : ce guide part de la vie telle qu’elle est, avec des solutions qui restent faisables un soir de semaine.',
    blocs: [
      {
        t: 'Cinq couchages, deux chambres : dresser la carte des nuits',
        paras: [
          'Le soir, la table basse se pousse, un matelas descend de derrière l’armoire, le canapé s’ouvre. Le matin, tout disparaît. Un visiteur jurerait qu’il y a trois lits ; il y en a cinq. C’est la première chose à raconter à un technicien, car un matelas rangé debout dans un placard peut héberger autant qu’un lit fixe.',
          'Prenez une feuille et dessinez l’appartement. Pour chaque pièce, inscrivez qui dort là, sur quoi, et depuis quand. Ajoutez **les échanges de la semaine** : le petit qui rejoint sa mère, l’aîné qui s’endort devant la télévision. Entourez en rouge l’endroit de la première piqûre. Cette carte des nuits nous apprend en une minute ce qu’une visite mettrait une demi-heure à reconstituer.',
          'Jusqu’au rendez-vous, chacun garde sa place et son matelas. Plus de rotation, même si cela provoque une dispute. Rangez les matelas d’appoint dans la pièce où ils servent, jamais dans le couloir ni chez la voisine. Une housse fermée par une glissière les protège dans la journée et montre les taches au premier coup d’œil. Si vous devez en acheter une seule, choisissez celle du couchage qui se déplace le plus : il relie toutes les pièces entre elles.',
        ],
      },
      {
        t: 'Laver pour six sans y passer la nuit',
        paras: [
          'Les conseils habituels supposent une machine, un sèche-linge et du temps. Dans un trois-pièces, avec quatre enfants, l’étendoir occupe déjà le séjour. Il faut donc trier par ordre d’utilité, et accepter que tout ne soit pas lavé avant la visite.',
          'Première tournée : ce qui touche la peau la nuit. Draps, taies, pyjamas, couvertures légères, à 60 °C. Deuxième tournée : les vêtements entassés près des lits. **Le contenu des armoires éloignées attend**, dans son meuble ou dans des sacs clos. Écrivez sur chaque sac « lavé » ou « à laver » au marqueur ; sans cette mention, quelqu’un mélangera tout le deuxième jour. Le linge propre ne retourne pas sur le matelas, il reste fermé jusqu’à ce qu’on le porte.',
          'Pour les couettes épaisses, une laverie équipée de grands tambours fait gagner une soirée. Transportez-les dans un sac noué, videz-le directement dans la machine, jetez le sac sur place. Une demi-heure au sèche-linge bien chaud complète le lavage si l’étiquette l’autorise. Les coussins et les jouets qui craignent l’eau passent au congélateur, −20 °C, 72 heures au moins, par petites quantités. Enfin, répartissez : un enfant de dix ans sait très bien nouer un sac et coller une étiquette.',
        ],
      },
      {
        t: 'Une cage d’escalier, des dizaines de portes : passer de la rumeur au relevé',
        paras: [
          'Selon Wikipédia, la copropriété du Chêne-Pointu compte 873 logements. À cette échelle, une punaise ne se règle pas entre deux voisins. Mais on ne traite pas non plus 873 appartements parce que quelqu’un s’est gratté. La bonne unité se trouve entre les deux : **la colonne**, c’est-à-dire les logements empilés le long des mêmes tuyaux.',
          'Partez du logement touché et relevez six portes : au-dessus, au-dessous, de chaque côté, en face et derrière la cloison de la chambre. Pour chacune, notez « rien vu », « doute » ou « pas de réponse ». Ce relevé, daté, se transmet au syndic ou au bailleur. S’il apparaît un doute à deux étages de distance, on étend la recherche ; sinon, on s’arrête là. Le traitement des punaises de lit suit ce tracé, porte après porte, au lieu de s’éparpiller. La décision repose sur des faits, pas sur ce qui se dit devant les boîtes aux lettres.',
          'Le « pas de réponse » est le plus important. Il s’agit parfois d’un logement vide, d’un occupant qui travaille tôt ou d’une personne qui a peur. Repassez à une autre heure, glissez un mot simple avec un numéro. Un appartement fermé au milieu de la colonne peut réinfester ses voisins après une intervention réussie. Mieux vaut décaler la date de trois jours que traiter autour d’un trou. Une fois la visite faite, refaites le même tour quinze jours plus tard, avec la même feuille : c’est la comparaison des deux relevés qui dit si la colonne est assainie, bien mieux qu’une impression.',
        ],
      },
      {
        t: 'L’été en famille, loin : trois valises pour cinq, et le retour en août',
        paras: [
          'Quelques semaines chez les grands-parents, des nuits sur des matelas alignés, des cadeaux dans les deux sens. Au retour, les bagages restent ouverts dans le couloir pendant des jours, car la rentrée arrive et le travail reprend. Rien n’est plus humain. C’est aussi le moment où un insecte passe du sac au canapé.',
          'Organisez l’arrivée avant le départ. Laissez dans l’entrée un rouleau de grands sacs et une bassine. En rentrant, **chacun vide sa part directement dans un sac**, sans la poser sur un lit : linge à laver d’un côté, tissus offerts et couvertures de l’autre. Les valises vides sont aspirées dans les coutures, puis rangées fermées. Si la fatigue l’emporte, nouez les sacs et remettez le tri au lendemain ; l’essentiel est qu’ils soient clos.',
          'Pendant votre absence, l’appartement n’est pas en pause. Un adulte déjà présent peut attendre votre retour sans se nourrir. Des piqûres dès la première nuit ne viennent donc pas forcément du voyage. Regardez les deux pistes : le lit que vous avez retrouvé et le bagage que vous rapportez. Un message avec deux photos, pris le lendemain, évite de passer septembre à chercher un responsable. Pour le trajet en voiture, pensez au coffre et aux sièges d’enfant : un simple contrôle des coutures suffit, comme l’explique notre page [punaises et voiture](/blog/punaises-de-lit-voiture).',
        ],
      },
      {
        t: 'À l’école : protéger l’enfant autant que la classe',
        paras: [
          'Plus d’un habitant sur quatre a moins de 15 ans, soit 26,3 % de la population. Dans une cour de récréation, le mot « punaise » se transforme vite en surnom. Des parents hésitent alors à prévenir, et l’enfant porte seul un secret trop lourd. Pourtant une salle de classe, sans dormeur ni literie, ne convient guère à cet insecte.',
          'À la maison, préparez **un départ propre** : vêtements sortis du sac fermé le matin, cartable vidé et regardé une fois par semaine, manteau suspendu loin du lit. À l’école, demandez un rendez-vous discret avec la directrice ou l’enseignant. Expliquez qu’un traitement est programmé et donnez la date. Nul besoin d’en dire plus, ni de garder l’enfant chez vous.',
          'À lui, dites la vérité avec des mots de son âge. Une petite bête a fait son nid dans le lit, comme d’autres en font dans un arbre ; quelqu’un sait la faire partir. Laissez-le choisir la peluche qui passera la première au congélateur et celle qui l’attendra à la sortie. S’il dort mal, une veilleuse vaut mieux qu’un déménagement au salon. Le sommeil des petits se remet vite quand les adultes cessent de chuchoter. Un tableau de gommettes peut même transformer la corvée des sacs en jeu : une pastille par sac fermé, une histoire en plus le soir du dernier. L’enfant garde alors le souvenir d’une aventure réglée en famille plutôt que d’une honte.',
        ],
      },
      {
        t: 'Dépenser une fois, pas quatre : les achats à éviter',
        paras: [
          'Une bombe ici, un diffuseur là, une poudre commandée sur Internet, un matelas racheté à crédit : l’addition grimpe sans que l’insecte recule. Ces achats se font le soir, sous le coup de la fatigue. Ils donnent l’impression d’agir. Certains compliquent la suite, parce qu’ils repoussent la colonie vers le séjour ou l’appartement d’à côté.',
          'Avant de sortir votre carte, posez une question : ce produit atteint-il les œufs, au fond d’une fente ? Le [fumigène](/blog/fumigene-punaises-de-lit) ne pénètre pas dans les coutures. Les [répulsifs](/blog/repulsif-punaises-de-lit) déplacent le problème. **Un matelas neuf posé dans une chambre infestée** ne reste pas neuf longtemps. Ce qui vaut la dépense tient en peu de lignes : des sacs solides, une housse intégrale, une lampe, et les lessives à 60 °C.',
          'Si vous êtes locataire, la question du paiement doit être posée avant toute commande. La loi du 6 juillet 1989 met à la charge du bailleur un logement exempt de nuisibles. Écrivez-lui, gardez la preuve de l’envoi, et transmettez notre devis gratuit. En cas de blocage, le 0806 706 806 renseigne les occupants. Vous n’avez pas à choisir entre le loyer et le traitement des punaises de lit sans avoir d’abord fait valoir ce droit. Gardez aussi les tickets de ce que vous avez déjà acheté et la liste des produits employés : le technicien doit savoir ce qui a été pulvérisé, où et quand, avant de choisir sa méthode.',
        ],
      },
      {
        t: 'Copropriétaire à Clichy-sous-Bois : votre lot, vos voisins, vos preuves',
        paras: [
          'Vous avez acheté votre appartement il y a longtemps : l’ancienneté moyenne des propriétaires est de 18,3 ans dans la commune. Le traitement de votre logement vous revient. Celui du voisin locataire dépend de son bailleur, que vous n’avez peut-être jamais rencontré. Entre les deux, le syndic détient les adresses que vous cherchez.',
          'Adressez-lui un courrier daté avec trois demandes précises : prévenir les propriétaires des lots mitoyens, donner accès aux gaines communes, inscrire la question à l’ordre du jour. **Joignez notre identification écrite et vos photos**, pas seulement un récit. Un syndic qui gère des centaines de lots traite plus facilement un dossier complet qu’un appel en fin de journée.',
          'N’attendez pas la réponse pour protéger votre famille. Faites traiter votre lot, même si l’immeuble tarde ; le technicien insistera sur la barrière côté mur commun et sur les passages de tuyaux. Conservez l’attestation. Si l’insecte revient depuis un logement resté sans soin, ce document montrera ce que vous avez fait, et quand. Il appuiera votre demande auprès de l’assemblée ou d’un conciliateur, sans que vous ayez à rejouer toute l’histoire. Et si vous louez vous-même un autre lot dans l’immeuble, faites-le contrôler à la même période : vous êtes alors à la fois le voisin inquiet et le bailleur responsable.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Clichy-sous-Bois : les étapes pour une famille de six',
    intro: 'Exemple type, sans lien avec un client réel : quatre enfants, un trois-pièces au sixième étage, cinq couchages dont un matelas rangé chaque matin.',
    etapes: [
      { t: 'La carte des nuits', x: 'Vous la dessinez, vous la photographiez avec l’insecte et vous envoyez le tout au 07 68 07 72 19. Elle nous sert de plan de travail.' },
      { t: 'Le devis transmis au bon payeur', x: 'Il est gratuit et détaillé. Locataire, vous l’adressez au bailleur ; propriétaire, vous décidez de la date avec nous.' },
      { t: 'Quatre lessives, dix sacs', x: 'La literie d’abord, les vêtements proches des lits ensuite. Les matelas d’appoint sortent du placard pour être examinés avec les autres.' },
      { t: 'La visite', x: 'Tous les couchages sont inspectés, puis traités au froid si nécessaire. La vapeur suit la plinthe jusqu’aux tuyaux. Les enfants rentrent de l’école dans leur chambre.' },
      { t: 'Le retour, après dix à quinze jours', x: 'Mêmes lits, mêmes plinthes, regard neuf. Le technicien vérifie aussi ce que vous avez noté entre-temps. Rien de plus à régler pour ce passage.' },
      { t: 'La veille d’un an', x: 'Un contrôle rapide au changement de draps, une photo en cas de doute. La garantie couvre les pièces traitées et l’attestation reste au dossier.' },
    ],
  },
  choisir: {
    titre: 'Choisir son entreprise contre les punaises de lit à Clichy-sous-Bois : la règle des six questions',
    intro: 'Quand le budget est compté, une mauvaise décision coûte double. Appelez, posez ces questions calmement, écrivez les réponses.',
    criteres: [
      { t: 'Combien de lits allez-vous traiter ?', x: 'Le chiffre doit correspondre à votre réalité, matelas roulé compris. Une réponse donnée sans demander combien vous êtes ne vaut rien.' },
      { t: 'Quel est le total ?', x: 'Chez nous, **290 € TTC** pour un studio ou un T1, second passage compris. Pour une surface familiale, le devis est gratuit et arrive avant le technicien.' },
      { t: 'Peut-on éviter l’insecticide ?', x: 'Avec des enfants, demandez ce qui peut être fait au froid et à la vapeur. Un exterminateur honnête dira aussi dans quel cas un produit reste utile.' },
      { t: 'Avez-vous le Certibiocide ?', x: 'Ce certificat est exigé pour manier des insecticides professionnels. Une société de désinsectisation le présente sans se faire prier.' },
      { t: 'Que ferez-vous pour les voisins ?', x: 'La réponse doit parler de bailleur, de syndic et de colonne d’immeuble. Traiter une porte sans se soucier des autres expose à une reprise.' },
      { t: 'Que se passe-t-il ensuite ?', x: 'Un an de garantie écrite, une attestation, un numéro à appeler le soir et le week-end sans majoration : exigez que ce soit noté.' },
    ],
  },
  faq: [
    { q: 'Comment traiter quand toute la famille dort dans deux pièces ?', a: 'On inspecte tous les couchages, puis on traite les pièces l’une après l’autre dans la même visite. Vous n’avez pas besoin de quitter le logement pour la nuit si nous utilisons le froid et la vapeur. Indiquez-nous à l’avance le nombre de dormeurs et de matelas d’appoint : la durée et le devis en dépendent.' },
    { q: 'Un matelas rangé debout la journée peut-il avoir des punaises ?', a: 'Oui. Le ranger ne dérange pas l’insecte, qui reste dans les coutures ou passe dans le placard. Gardez-le dans la pièce où il sert, protégez-le avec une housse à glissière et montrez-le au technicien. L’oublier le jour de la visite laisserait une partie de la colonie intacte malgré le traitement du reste. Un traitement des punaises de lit complet concerne tous les couchages de la maison.' },
    { q: 'Je n’ai pas de sèche-linge : est-ce un problème ?', a: 'Non. Un lavage à 60 °C suffit pour le linge qui supporte cette température. Étendez-le loin des lits, puis fermez-le dans un sac propre. Pour les pièces fragiles, utilisez un congélateur à −20 °C pendant 72 heures au moins. Une laverie peut dépanner pour les couettes, à condition de les transporter en sac noué.' },
    { q: 'Mon syndic ne réagit pas : puis-je faire traiter seulement chez moi ?', a: 'Oui, et mieux vaut ne pas attendre. Votre logement sera traité en portant une attention particulière aux murs mitoyens et aux passages de tuyaux. Continuez en parallèle vos démarches écrites, avec photos et attestation. Le risque de reprise existe tant qu’un logement voisin reste touché, d’où l’intérêt d’obtenir son contrôle.' },
    { q: 'Peut-on refuser d’accueillir mon enfant à l’école pour des punaises de lit ?', a: 'Rien ne justifie de le tenir à l’écart : l’insecte ne vit pas sur les personnes et n’est pas connu pour transmettre une maladie. Prévenez l’établissement discrètement, indiquez la date du traitement et envoyez l’enfant avec des vêtements propres sortis d’un sac fermé. En cas de difficulté, demandez à rencontrer la direction.' },
    { q: 'En urgence, quel couchage protéger en premier ?', a: 'Celui du bébé ou de la personne la plus fragile. Écartez-le du mur, retirez tout ce qui touche le sol, lavez la literie à 60 °C et inspectez la structure. N’y pulvérisez rien. Contrôlez ensuite les autres lits sans les déplacer, puis envoyez-nous vos photos pour organiser la visite de l’appartement entier.' },
  ],
}
export default plus
