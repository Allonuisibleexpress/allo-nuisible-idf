import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94075',
  signes: {
    titre: 'Punaises de lit à Villecresnes : le portrait-robot en six clichés',
    intro: 'Un enquêteur ne regarde pas seulement le suspect, il relève ses traces. Procédez de la même façon : le lit d’abord, puis tout ce qui le touche, puis tout ce qui le surplombe.',
    items: [
      'Adulte, elle porte une ébauche d’ailes qui ne lui sert à rien et des rayures sombres sur l’abdomen. Dans un **meuble en kit**, elle s’aplatit entre le panneau de fond et la structure.',
      'La plus jeune mesure 1,5 mm. Elle se faufile dans la perforation d’une étagère réglable ou sous le chant de mélaminé qui se décolle au pied d’un lit d’enfant.',
      'Imaginez des grains de riz réduits vingt fois. La femelle en dépose de 200 à 500 au cours de sa vie, de préférence dans un angle où **le chiffon ne descend pas**.',
      'Un nuage de points près d’une vis, d’une agrafe ou d’une étiquette. Sur un matelas gris anthracite, éclairez de côté : la tache est mate, le tissu brille un peu.',
      'Des boutons qui apparaissent après une nuit chez soi, jamais après une nuit ailleurs. Cette simple comparaison vaut déjà un début de réponse.',
      'La présence simultanée de petits, de grands et de peaux vides signe une reproduction en cours. Un tel foyer ne se balaie pas, il se traite là où il se trouve.',
    ],
  },
  chiffres: {
    titre: 'Une ville qui grandit : Villecresnes et ses logements face aux punaises de lit',
    intro: 'Peu de communes du plateau ont changé aussi vite. Entre 2012 et 2023, Villecresnes a gagné plus de huit cents logements. Des cartons, des berceaux et des armoires ont suivi.',
    lignes: [
      { i: 'Ensemble des logements', v: '4 721, contre 3 860 en 2012', x: 'Chaque clé remise s’accompagne d’un camion. C’est au déchargement que se joue la suite.' },
      { i: 'Logements bâtis de 2006 à 2020', v: '1 085, soit 24,0 %', x: 'Un quart des résidences principales. Leurs premiers occupants en connaissent maintenant les petits défauts : joints ouverts, plinthes qui bâillent.' },
      { i: 'Emménagés depuis cinq à neuf ans', v: '1 050 ménages, soit 23,2 %', x: 'Une génération entière d’arrivants, dont les meubles achetés neufs commencent à être remplacés ou donnés.' },
      { i: 'Appartements', v: '1 621, contre 1 081 en 2012', x: 'La moitié de plus en onze ans. Autour d’eux se créent des habitudes de voisinage, y compris face à un insecte.' },
      { i: 'Deux-pièces', v: '556, contre 312 en 2012', x: 'Un petit logement s’inspecte en une seule visite, du lit au canapé, sans pièce oubliée.' },
      { i: 'Couples avec enfants', v: '1 596, soit 35,0 % des ménages', x: 'Des vêtements qui rapetissent chaque saison, des lits qui s’allongent, des affaires qui circulent entre familles.' },
      { i: 'Familles monoparentales', v: '500, contre 334 en 2012', x: 'La préparation se pense en petites tranches, avec un relais pour les enfants le jour du passage.' },
      { i: 'Femmes vivant seules', v: '784, soit 17,2 % des ménages', x: 'De tous les âges. Un fils ou une amie qui suit le dossier à distance soulage plus qu’on ne croit.' },
      { i: 'Propriétaires', v: '3 336, soit 73,7 %', x: 'Trois foyers sur quatre environ décident seuls de la date et de l’étendue du traitement.' },
    ],
    note: 'Comparaisons établies sur les recensements de 2012 et de 2023. Une ville qui construit n’attire pas les punaises ; elle multiplie simplement les déménagements, et avec eux les occasions de vérifier.',
  },
  logements: {
    titre: 'Quel traitement des punaises de lit pour votre logement à Villecresnes ?',
    intro: 'De la résidence récente au pavillon du baby-boom, chaque construction a ses matières. Le tableau relie ce que vous voyez chez vous à ce que nous y ferons.',
    lignes: [
      { l: 'Appartement du Bois d’Auteuil', risque: 'Meubles en kit, joints de plinthe, cloison mitoyenne', methode: '**Cryogénie** sur le lit, vapeur dans les joints ouverts', preparer: 'Repérer les plinthes qui bâillent avec un adhésif' },
      { l: 'Pavillon du Réveillon avec enfants', risque: 'Chambres, caisses de vêtements, couloir', methode: 'Froid sur les couchages, contrôle des caisses', preparer: 'Regrouper les vêtements à donner et ne rien sortir' },
      { l: 'Pavillon agrandi de Cerçay ou de Justice', risque: 'Raccords entre ancien et neuf, combles', methode: '**Vapeur sèche** sur les raccords, literie au froid', preparer: 'Indiquer où passe l’ancienne façade' },
      { l: 'Maison ancienne du centre', risque: 'Escalier, lames usées, buffet contre un lit', methode: 'Traitement patient du bois, sans démontage inutile', preparer: 'Alléger les meubles sans les déplacer' },
      { l: 'Deux-pièces en location', risque: 'Lit, canapé, placard d’entrée', methode: 'Neige carbonique et inspection de la totalité du logement', preparer: 'Transmettre le devis au propriétaire' },
      { l: 'Logement déjà traité sans succès', risque: 'Foyer déplacé, résidus de produits, pièce omise', methode: 'Nouvelle inspection complète, protocole **mixte** si besoin', preparer: 'Retrouver les produits et les dates' },
    ],
    fin: 'Une ligne décrit rarement toute une vie de famille. Ajoutez vos particularités au message, elles affinent le chiffrage. La logique des prix est exposée sur la page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Villecresnes, ville de familles : sept habitudes qui compliquent la vie des punaises de lit',
    intro: 'Monter une armoire, trier des bodies, garer une poussette, aller au cinéma. Rien de tout cela n’est risqué en soi. Mais bien faites, ces choses simples ferment des portes à l’insecte.',
    blocs: [
      {
        t: 'Meubles en kit : penser aux trous avant de penser aux vis',
        paras: [
          'Une ville récente se meuble vite. Lit, commode, bibliothèque arrivent à plat, et l’on suit une notice sans parole. Une fois debout, chaque meuble garde des dizaines de perçages inutilisés, un fond de carton glissé dans une rainure et des chants qui se décolleront un jour. Neuf, il ne transporte aucune punaise. Placé contre un lit infesté, il devient un immeuble de studios ([les cachettes habituelles](/blog/ou-se-cachent-les-punaises-de-lit)).',
          'Au montage, bouchez les perforations avec les caches fournis dans le sachet que l’on jette toujours. Passez **un trait de colle ou de ruban le long du panneau de fond**. Laissez deux doigts entre le lit et la commode. Pour les enfants, préférez un sommier à lattes maintenues par une sangle : on le roule, on le regarde, on le remet, le tout en moins de cinq minutes.',
          'Au démontage, prudence. Une armoire en kit supporte mal d’être ouverte deux fois, et ses panneaux posés contre le mur du couloir peuvent semer ce qu’ils contiennent. Avant un traitement des punaises de lit, laissez-la debout. Le technicien indique quels éléments retirer, parfois aucun. Les chevilles que vous conserverez iront dans un sachet fermé, daté, au congélateur si vous avez le moindre doute.',
        ],
      },
      {
        t: 'Bodies, manteaux, déguisements : la seconde vie des vêtements d’enfants',
        paras: [
          'Avec 2 345 habitants de moins de quinze ans, les tailles changent plus vite que les saisons. On achète en bourse, on revend, on reçoit un sac de la cousine. Cette économie est maligne, et le vêtement est l’un des objets les plus faciles à rendre sûrs : il passe en machine. Encore faut-il le faire avant de le poser sur le lit pour l’admirer, devant une petite fille qui veut déjà l’essayer.',
          'Ouvrez le sac dans la salle de bains ou près du lave-linge. **Triez en trois piles** : ce qui supporte 60 °C, ce qui ira au congélateur à −20 °C pendant 72 heures au moins, ce que vous ne gardez pas ([les bons gestes pour les vêtements](/blog/traiter-vetements-punaises-de-lit)). Le sac d’origine sort de la maison aussitôt. Examinez les doublures, les capuches et les ourlets des manteaux. Les déguisements, avec leurs volants cousus en série, méritent une minute supplémentaire.',
          'Vous donnez à votre tour ? Appliquez la même politesse. Lavez, séchez, enfermez dans un sac neuf. En cas d’infestation chez vous, suspendez les dons jusqu’à la fin du second passage et gardez les caisses dans la chambre où elles se trouvent. Les parents qui reçoivent vos affaires n’imagineront jamais votre délicatesse. Ils en profiteront malgré tout, et c’est bien ainsi.',
        ],
      },
      {
        t: 'Local à poussettes, hall et ascenseur : partager sans échanger',
        paras: [
          'Dans une résidence peuplée de jeunes ménages, le local du rez-de-chaussée déborde. Poussettes, trottinettes, sièges coques, cartons en attente. Rien n’y dort vraiment. Une punaise peut néanmoins y faire étape si l’on y dépose un matelas à langer ou un sommier destiné aux encombrants. Le risque ne vient pas du local, il vient de ce que l’on y abandonne.',
          'Proposez au gestionnaire une affichette positive : ce lieu accueille ce qui roule, et **rien de ce qui a servi à dormir**. Pour une poussette, retirez la nacelle et rangez-la chez vous, à l’écart des lits. Lavez régulièrement son habillage. Après un prêt entre voisines, ouvrez les plis de la capote et regardez les coutures du hamac, deux zones que l’on ne nettoie qu’à la revente.',
          'Si un foyer se déclare dans l’immeuble, le hall devient un point de passage à soigner. Transportez les textiles dans des sacs clos, sans les poser dans l’ascenseur. Indiquez au syndic l’appartement concerné et ceux qui le touchent, pas davantage. Une société de désinsectisation n’a aucune raison de traiter tout un hall par principe : elle vérifie, elle constate, elle limite son action à ce qui est réellement atteint. Quand l’affaire est close, retirez l’affichette et dites merci aux voisins qui ont joué le jeu.',
        ],
      },
      {
        t: 'Reprendre un dossier après un traitement raté',
        paras: [
          'Vous avez emménagé en croyant laisser le problème derrière vous. Ou bien quelqu’un est déjà passé, une fois, et les piqûres reprennent. La déception est légitime. Elle ne doit pas conduire à tout recommencer à l’identique. Un échec a presque à coup sûr une cause que l’on peut nommer : une visite unique, une pièce oubliée, un meuble déplacé, un voisin non contrôlé, un produit inadapté.',
          'Reconstituez l’histoire sur une page. Dates, pièces, méthode, nom des produits, personnes qui ont changé de lit. Joignez les papiers que l’on vous a remis, même minces. **Les œufs éclosent en 7 à 15 jours** : si personne n’est revenu après ce délai, l’explication est peut-être toute trouvée. Ce résumé nous évite de répéter ce qui n’a pas marché.',
          'Nous repartons alors d’une inspection complète. Les résidus laissés par des bombes peuvent avoir poussé la colonie vers une chambre inattendue, un couloir, un canapé. Le protocole est choisi ensuite, avec ses deux passages compris et sa garantie d’un an. Avant de nous écrire, lisez [pourquoi elles reviennent](/blog/punaises-de-lit-reviennent-apres-traitement). Vous reconnaîtrez sûrement un épisode, et vous saurez quelle question nous poser en premier le jour de l’appel.',
        ],
      },
      {
        t: 'Suivre de loin la maison d’une mère ou d’une tante',
        paras: [
          'La commune compte 784 femmes vivant seules. Certaines ont une famille à l’autre bout de la région, qui s’inquiète par téléphone. « Tout va bien » ne renseigne guère. Demandez plutôt une image du drap, ou passez par une voisine équipée d’un téléphone. Une photo de la taie et une autre du coin du matelas suffisent à savoir s’il faut prendre la route, ou nous signaler une urgence.',
          'Si un traitement s’impose, répartissez les rôles. L’une ouvre la porte et fait visiter, l’autre reçoit le devis et répond aux questions. **Écrivez en gros caractères la date et le nom du technicien**, collez la feuille près de la porte. Convenez d’un appel au début et à la fin de l’intervention. Personne ne doit se sentir dépossédé de sa maison ni laissé seul avec un inconnu.',
          'Pensez au confort du soir. Un lit refait avec des draps propres, un passage dégagé jusqu’aux toilettes, une lampe accessible : ces détails comptent plus que l’ordre des armoires. Le [traitement sans insecticide](/blog/punaises-de-lit-sans-insecticide), au froid et à la vapeur, évite de déposer un produit sur la literie, ce qui simplifie le retour au lit. Fixez la seconde date avant de raccrocher et inscrivez-la sur la même feuille, en rouge. Une petite prime de courage, un repas ou une promenade ce jour-là, n’est jamais de trop.',
        ],
      },
      {
        t: 'Faut-il arrêter de sortir ? Cinéma, bibliothèque, salle d’attente',
        paras: [
          'Après une mauvaise expérience, on regarde chaque fauteuil avec suspicion. Certains renoncent au cinéma, d’autres restent debout chez le médecin. Cette prudence coûte cher en plaisirs et rapporte peu. L’insecte vit surtout là où l’on dort, nuit après nuit. Le temps d’un film, une salle obscure expose bien moins qu’une nuit dans un lit que l’on n’a pas inspecté.',
          'Gardez deux réflexes. Tenez votre manteau sur les genoux, et **posez votre sac sur le sol dur** plutôt que sur l’assise voisine. En rentrant, suspendez l’ensemble dans l’entrée. C’est tout. Notre article sur les [punaises au cinéma](/blog/punaises-de-lit-cinema) remet le risque à sa juste place, sans le nier ni le dramatiser.',
          'Si vous êtes vous-même infesté, pensez aux autres. Sortez avec des vêtements tirés d’un sac propre, sans le coussin ou le plaid de la maison. Inutile de vous isoler pour autant. Les amis, le sport, l’école continuent. Prévenir vos proches avant une nuit chez eux est la vraie précaution, et elle se passe de discours. Dans quelques semaines, vous n’aurez plus à y penser, et le film d’hier soir redeviendra le seul sujet de conversation.',
        ],
      },
      {
        t: 'Cinq ans après la livraison : refaire le tour d’un logement encore jeune',
        paras: [
          'Dans les résidences sorties de terre depuis 2016, les murs ont fini de sécher. Un joint s’est ouvert en haut d’une cloison, une plinthe a reculé d’un millimètre, un cache-tuyau a disparu lors du passage du plombier. Ce sont des signes de vie, pas des défauts graves. Ils suffisent pourtant à créer autour du lit des abris qui n’existaient pas le premier jour.',
          'Bloquez une matinée par an. Marchez le long des murs de la chambre avec un tube de mastic, **après avoir vérifié à la lampe que rien n’y loge**. Resserrez les vis du lit. Revissez les prises qui bougent. Vous entretenez votre bien et réduisez du même coup le nombre de refuges. Si une fente livre des points sombres, rangez le mastic et envoyez une photo : cette fois, le travail commence par nous.',
          'L’anniversaire du logement est aussi celui des meubles. Le premier canapé fatigue, le lit de bébé cède la place, une étagère part chez un collègue. Tenez la liste de ce qui entre et de ce qui sort, avec le mois. Elle paraît maniaque, elle se révèle précieuse le jour où l’on cherche l’origine d’une tache. Pour ce qui sort, un contrôle rapide protège le suivant. Pour ce qui entre d’occasion, la lampe passe avant le tournevis. Et si le doute porte sur un objet encombrant déjà installé, laissez-le où il est : un traitement des punaises de lit part toujours du lieu où elles se trouvent, jamais de celui où l’on aurait préféré les voir.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Villecresnes : du carton suspect à l’attestation',
    intro: 'Imaginons un trois-pièces récent, deux parents, une petite fille, un sac de vêtements reçu en cadeau et une commode en kit au pied du lit.',
    etapes: [
      { t: 'La découverte', x: 'Une peau vide dans le tiroir à pyjamas. La mère la dépose dans un verre retourné, la photographie, puis pense au sac reçu le mois précédent.' },
      { t: 'L’échange', x: 'Nous confirmons, demandons si la commode a été déplacée et qui partage le mur. Le devis gratuit part dans la foulée, écrit.' },
      { t: 'Le relais', x: 'La petite passera la journée chez une tante, avec des vêtements propres. Le linge de lit et le contenu du tiroir passent à 60 °C.' },
      { t: 'Le travail sur place', x: 'Lit, commode, plinthes. La neige carbonique traite les tissus, la vapeur les rainures du meuble. Le salon est inspecté, sans plus.' },
      { t: 'La vérification', x: 'Dix à quinze jours après, second passage. La commode est réexaminée tiroir par tiroir, le voisin a donné de ses nouvelles.' },
      { t: 'La suite', x: 'Un trait de colle au dos du meuble, une housse sur le matelas, l’attestation dans le dossier. La garantie court pendant un an.' },
    ],
  },
  choisir: {
    titre: 'Villecresnes : confier ses punaises de lit à la bonne entreprise, six indices rassurants',
    intro: 'Une ville qui s’agrandit reçoit des prospectus en tout genre. Gardez cette liste près du téléphone pour trier les réponses d’une société de désinsectisation à l’autre.',
    criteres: [
      { t: 'On vous demande votre histoire', x: 'Déménagement récent, dons reçus, précédent traitement : un exterminateur attentif s’y intéresse avant de parler de matériel.' },
      { t: 'On vous annonce un ordre de prix', x: 'Le nôtre commence à **290 € TTC** pour un studio ou un T1. Tout le reste passe par un devis gratuit et écrit.' },
      { t: 'On vous parle des œufs', x: 'C’est la clé du second passage. Il est compris et fixé dix à quinze jours après le premier.' },
      { t: 'On respecte votre mobilier', x: 'Démonter un meuble en kit pour rien l’abîme. Demandez ce qui sera ouvert, ce qui restera en place, et pourquoi.' },
      { t: 'On vous présente une certification', x: 'Le **Certibiocide** de la personne qui intervient, valide et nominatif. Un simple logo sur un tract ne prouve rien.' },
      { t: 'On vous laisse des écrits', x: 'Attestation, pièces traitées, garantie d’un an. Des feuilles utiles si vous louez, vendez ou changez de syndic.' },
    ],
  },
  faq: [
    { q: 'Un meuble neuf en kit peut-il contenir des punaises de lit ?', a: 'C’est très improbable s’il sort de son emballage d’origine, car l’insecte vit près des dormeurs. Un modèle d’exposition ou de retour mérite davantage d’attention. Une fois monté, bouchez les perforations inutiles et collez le panneau de fond. Vous supprimerez ainsi des abris, au cas où des punaises arriveraient un jour par un autre chemin.' },
    { q: 'Comment laver des vêtements d’enfants d’occasion contre les punaises ?', a: 'À 60 °C si l’étiquette le permet, juste après l’achat et sans les poser dans la chambre. Pour les pièces fragiles, utilisez un sac fermé au congélateur, à −20 °C, pendant 72 heures au moins. Jetez le sac d’origine. Regardez les capuches, les doublures et les ourlets avant de ranger l’ensemble dans la commode.' },
    { q: 'Peut-on attraper des punaises de lit dans une salle d’attente ?', a: 'Le risque existe, mais il reste limité par rapport à une nuit passée dans un lit infesté. Gardez votre manteau sur vous ou sur les genoux, et votre sac sur un sol dur. De retour à la maison, suspendez vos affaires dans l’entrée. Il n’y a pas lieu de reporter un rendez-vous médical pour cette raison.' },
    { q: 'Un premier traitement a échoué à Villecresnes : que faut-il préparer ?', a: 'Rassemblez les dates, la liste des pièces traitées, le nom des produits et les documents reçus. Notez si quelqu’un a changé de lit ou si un meuble a été déplacé. Ne pulvérisez plus rien. Avec ces informations, nous reprenons l’inspection depuis le début et choisissons une méthode différente si la précédente n’était pas adaptée.' },
    { q: 'Comment aider à distance un parent qui a des punaises de lit ?', a: 'Demandez-lui, ou à une voisine, une photo du drap et une autre de la couture du matelas. Vous pouvez recevoir le devis et répondre à nos questions à sa place. Prévoyez une personne présente le jour du passage. Notez la date des deux visites en grandes lettres, près de sa porte, avec un numéro à appeler.' },
    { q: 'Faut-il vider une commode avant l’intervention ?', a: 'Videz les tiroirs proches du lit, un à un, dans des sacs fermés, et lavez leur contenu à 60 °C si possible. Laissez le meuble à sa place. Pour une commode éloignée du couchage, attendez notre avis : l’inspection montre dans bien des cas qu’elle n’est pas concernée. Vous gagnerez une soirée et quelques lessives.' },
  ],
}
export default plus
